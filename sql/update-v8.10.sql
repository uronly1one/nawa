-- =====================================================================
-- Nawa v8.10 — Sistem voucher untuk konten berbayar (dipakai semua fitur berbayar)
-- Jalankan SEKALI di Supabase Nawa: SQL Editor -> New query -> tempel -> Run.
-- Aman dijalankan ulang. Setelah ini jalankan juga update-v8.10-konten.sql
-- =====================================================================

-- Daftar produk (1 produk = 1 konten berbayar)
create table if not exists public.vc_products (
  key text primary key,
  nama text not null,
  urutan int not null default 100
);

-- Kode voucher (sekali pakai)
create table if not exists public.vc_vouchers (
  code text primary key,
  product text not null references public.vc_products(key) on update cascade,
  created_at timestamptz not null default now(),
  note text,
  sold_at timestamptz,
  used_by uuid references auth.users(id) on delete set null,
  used_at timestamptz
);
create index if not exists vc_vouchers_product_idx on public.vc_vouchers(product, used_at);

-- Hak akses permanen milik akun
create table if not exists public.vc_access (
  user_id uuid not null references auth.users(id) on delete cascade,
  product text not null references public.vc_products(key) on update cascade,
  code text,
  granted_at timestamptz not null default now(),
  primary key (user_id, product)
);

-- Catatan percobaan memasukkan kode (pembatas tebak-tebakan)
create table if not exists public.vc_attempts (
  id bigserial primary key,
  user_id uuid not null,
  ok boolean not null,
  at timestamptz not null default now()
);
create index if not exists vc_attempts_idx on public.vc_attempts(user_id, at);

-- Isi konten berbayar (disimpan di server, bukan di GitHub)
create table if not exists public.vc_content (
  id text primary key,
  feature text not null,
  product text not null references public.vc_products(key) on update cascade,
  kind text not null,
  urutan int not null default 0,
  data jsonb not null
);
create index if not exists vc_content_feature_idx on public.vc_content(feature, product);

alter table public.vc_products enable row level security;
alter table public.vc_vouchers enable row level security;
alter table public.vc_access enable row level security;
alter table public.vc_attempts enable row level security;
alter table public.vc_content enable row level security;

-- Pemeriksa hak akses (admin utama selalu punya akses)
create or replace function public.vc_has(p text) returns boolean
language sql stable security definer set search_path = public as $$
  select public.is_admin() or exists (select 1 from public.vc_access where user_id = auth.uid() and product = p)
$$;

drop policy if exists "vc_products baca" on public.vc_products;
create policy "vc_products baca" on public.vc_products for select to authenticated using (true);
drop policy if exists "vc_products admin" on public.vc_products;
create policy "vc_products admin" on public.vc_products for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "vc_vouchers admin" on public.vc_vouchers;
create policy "vc_vouchers admin" on public.vc_vouchers for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "vc_access milik sendiri" on public.vc_access;
create policy "vc_access milik sendiri" on public.vc_access for select to authenticated using (user_id = auth.uid() or public.is_admin());

drop policy if exists "vc_content terbuka bila punya akses" on public.vc_content;
create policy "vc_content terbuka bila punya akses" on public.vc_content for select to authenticated using (public.vc_has(product));
drop policy if exists "vc_content admin" on public.vc_content;
create policy "vc_content admin" on public.vc_content for all to authenticated using (public.is_admin()) with check (public.is_admin());
-- vc_attempts: tanpa policy = tidak bisa diakses langsung (hanya lewat fungsi)

-- Produk yang dimiliki akun ini (admin utama: semua produk)
create or replace function public.vc_my() returns text[]
language sql stable security definer set search_path = public as $$
  select case when public.is_admin()
    then coalesce((select array_agg(key) from public.vc_products), '{}')
    else coalesce((select array_agg(product) from public.vc_access where user_id = auth.uid()), '{}') end
$$;

-- Tukar kode voucher (sekali pakai, atomik, dibatasi 8 salah per 15 menit)
create or replace function public.vc_redeem(p_code text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  c text;
  v public.vc_vouchers%rowtype;
  fails int;
  nm text;
begin
  if uid is null then return jsonb_build_object('ok', false, 'msg', 'Masuk ke Nawa dulu ya.'); end if;
  select count(*) into fails from public.vc_attempts where user_id = uid and ok = false and at > now() - interval '15 minutes';
  if fails >= 8 then return jsonb_build_object('ok', false, 'msg', 'Terlalu banyak kode salah. Coba lagi 15 menit lagi.'); end if;
  c := upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g'));
  update public.vc_vouchers set used_by = uid, used_at = now() where code = c and used_by is null returning * into v;
  if not found then
    insert into public.vc_attempts(user_id, ok) values (uid, false);
    return jsonb_build_object('ok', false, 'msg', 'Kode tidak dikenal atau sudah dipakai.');
  end if;
  insert into public.vc_access(user_id, product, code) values (uid, v.product, c) on conflict (user_id, product) do nothing;
  insert into public.vc_attempts(user_id, ok) values (uid, true);
  select nama into nm from public.vc_products where key = v.product;
  return jsonb_build_object('ok', true, 'product', v.product, 'nama', nm);
end $$;

-- Buat kode baru (khusus admin utama). Mengembalikan daftar kode.
create or replace function public.vc_generate(p_product text, p_count int, p_note text default null) returns setof text
language plpgsql security definer set search_path = public as $$
declare
  alpha constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  n int := least(greatest(coalesce(p_count, 1), 1), 200);
  i int; j int; c text; b bytea;
begin
  if not public.is_admin() then raise exception 'Hanya admin'; end if;
  if not exists (select 1 from public.vc_products where key = p_product) then raise exception 'Produk tidak dikenal'; end if;
  for i in 1..n loop
    loop
      b := decode(replace(gen_random_uuid()::text, '-', ''), 'hex');
      c := '';
      for j in 0..11 loop c := c || substr(alpha, (get_byte(b, j) % 32) + 1, 1); end loop;
      begin
        insert into public.vc_vouchers(code, product, note) values (c, p_product, p_note);
        exit;
      exception when unique_violation then null;
      end;
    end loop;
    return next c;
  end loop;
end $$;

revoke all on function public.vc_has(text) from public, anon;
revoke all on function public.vc_my() from public, anon;
revoke all on function public.vc_redeem(text) from public, anon;
revoke all on function public.vc_generate(text, int, text) from public, anon;
grant execute on function public.vc_has(text) to authenticated;
grant execute on function public.vc_my() to authenticated;
grant execute on function public.vc_redeem(text) to authenticated;
grant execute on function public.vc_generate(text, int, text) to authenticated;

-- Katalog awal: semua materi Amtsilati selain Jilid 1
insert into public.vc_products(key, nama, urutan) values
  ('amtsilati_rumus_qoidah', 'Amtsilati: Rumus Qoidah', 10),
  ('amtsilati_jilid_2', 'Amtsilati: Jilid 2', 20),
  ('amtsilati_tatimmah', 'Amtsilati: Tatimmah', 30),
  ('amtsilati_shorfiyah', 'Amtsilati: Shorfiyah', 40)
on conflict (key) do nothing;
