-- =====================================================================
-- Nawa v8.11 — Produk digital & voucher dijual di Bobo Store (bayar Midtrans)
-- Jalankan SEKALI di Supabase Nawa -> SQL Editor, SETELAH update-v8.10.sql. Aman diulang.
-- =====================================================================

-- Admin toko (Bobo) atau admin utama Nawa boleh mengelola produk digital
create or replace function public.vc_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select public.is_admin() or public.bobo_is_admin()
$$;
revoke all on function public.vc_admin() from public, anon;
grant execute on function public.vc_admin() to authenticated;

-- Etalase: harga, deskripsi, status jual
alter table public.vc_products add column if not exists harga int not null default 0;
alter table public.vc_products add column if not exists deskripsi text;
alter table public.vc_products add column if not exists jual boolean not null default false;

drop policy if exists "vc_products admin" on public.vc_products;
create policy "vc_products admin" on public.vc_products for all to authenticated using (public.vc_admin()) with check (public.vc_admin());
drop policy if exists "vc_vouchers admin" on public.vc_vouchers;
create policy "vc_vouchers admin" on public.vc_vouchers for all to authenticated using (public.vc_admin()) with check (public.vc_admin());
drop policy if exists "vc_content admin" on public.vc_content;
create policy "vc_content admin" on public.vc_content for all to authenticated using (public.vc_admin()) with check (public.vc_admin());
drop policy if exists "vc_access milik sendiri" on public.vc_access;
create policy "vc_access milik sendiri" on public.vc_access for select to authenticated using (user_id = auth.uid() or public.vc_admin());

-- Pesanan produk digital (diisi server, bukan aplikasi)
create table if not exists public.vc_orders (
  order_id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  product text not null references public.vc_products(key) on update cascade,
  jumlah int not null,
  status text not null default 'pending',
  code text,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);
create index if not exists vc_orders_user_idx on public.vc_orders(user_id, created_at desc);
alter table public.vc_orders enable row level security;
drop policy if exists "vc_orders lihat" on public.vc_orders;
create policy "vc_orders lihat" on public.vc_orders for select to authenticated using (user_id = auth.uid() or public.vc_admin());

-- Pembuat kode (dipakai bersama oleh admin & pembayaran)
create or replace function public.vc_newcode(p_product text, p_note text) returns text
language plpgsql security definer set search_path = public as $$
declare
  alpha constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  j int; c text; b bytea;
begin
  loop
    b := decode(replace(gen_random_uuid()::text, '-', ''), 'hex');
    c := '';
    for j in 0..11 loop c := c || substr(alpha, (get_byte(b, j) % 32) + 1, 1); end loop;
    begin
      insert into public.vc_vouchers(code, product, note) values (c, p_product, p_note);
      return c;
    exception when unique_violation then null;
    end;
  end loop;
end $$;
revoke all on function public.vc_newcode(text, text) from public, anon, authenticated;

-- Admin buat kode manual (hadiah/promo)
create or replace function public.vc_generate(p_product text, p_count int, p_note text default null) returns setof text
language plpgsql security definer set search_path = public as $$
declare n int := least(greatest(coalesce(p_count, 1), 1), 200); i int;
begin
  if not public.vc_admin() then raise exception 'Hanya admin'; end if;
  if not exists (select 1 from public.vc_products where key = p_product) then raise exception 'Produk tidak dikenal'; end if;
  for i in 1..n loop return next public.vc_newcode(p_product, p_note); end loop;
end $$;
revoke all on function public.vc_generate(text, int, text) from public, anon;
grant execute on function public.vc_generate(text, int, text) to authenticated;

-- Dipanggil SERVER saat Midtrans menyatakan lunas: buat kode untuk pembeli (aman diulang)
create or replace function public.vc_fulfill(p_order text, p_jumlah int) returns void
language plpgsql security definer set search_path = public as $$
declare o public.vc_orders; c text;
begin
  select * into o from public.vc_orders where order_id = p_order for update;
  if not found or o.status = 'settlement' then return; end if;
  if o.jumlah <> p_jumlah then raise exception 'jumlah tidak cocok'; end if;
  c := public.vc_newcode(o.product, 'order ' || p_order);
  update public.vc_vouchers set sold_at = now() where code = c;
  update public.vc_orders set status = 'settlement', code = c, paid_at = now() where order_id = p_order;
end $$;
revoke all on function public.vc_fulfill(text, int) from public, anon, authenticated;
