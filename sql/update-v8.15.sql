-- =====================================================================
-- Nawa v8.15 — HISABI: pembukuan keuangan organisasi (iuran & donasi, bayar Midtrans)
-- Jalankan SEKALI di Supabase Nawa -> SQL Editor. Aman dijalankan ulang.
-- =====================================================================

-- Admin HISABI (admin utama Nawa otomatis ikut jadi admin)
create table if not exists public.hisabi_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create or replace function public.hisabi_is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select public.is_admin() or exists (select 1 from public.hisabi_admins where user_id = auth.uid())
$$;
-- Data anggota (diisi sekali saat pendaftaran pertama)
create table if not exists public.hisabi_members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  nama text not null check (char_length(btrim(nama)) between 2 and 80),
  domisili text not null check (char_length(btrim(domisili)) between 2 and 120),
  wa text not null check (wa ~ '^[0-9+][0-9 +-]{7,19}$'),
  asal text not null check (asal in ('bawean', 'rantau')),
  gender text not null check (gender in ('putra', 'putri')),
  created_at timestamptz not null default now()
);

create or replace function public.hisabi_is_member() returns boolean
language sql stable security definer set search_path = public as $$
  select public.hisabi_is_admin() or exists (select 1 from public.hisabi_members where user_id = auth.uid())
$$;

-- Pengaturan (satu baris)
create table if not exists public.hisabi_settings (
  id int primary key default 1 check (id = 1),
  nama_org text not null default 'HISABI',
  iuran_nominal int not null default 5000 check (iuran_nominal >= 1000),
  biaya_persen numeric not null default 0.7 check (biaya_persen >= 0 and biaya_persen <= 10),
  biaya_tetap int not null default 0 check (biaya_tetap >= 0)
);
insert into public.hisabi_settings(id) values (1) on conflict (id) do nothing;

-- Pembayaran anggota (iuran / donasi). Diisi server (Midtrans) atau admin (tunai).
create table if not exists public.hisabi_payments (
  order_id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  jenis text not null check (jenis in ('iuran', 'donasi')),
  periode text not null,
  nominal int not null check (nominal > 0),
  total_bayar int not null check (total_bayar > 0),
  metode text not null default 'midtrans',
  status text not null default 'pending',
  created_at timestamptz not null default now(),
  paid_at timestamptz
);
create index if not exists hisabi_payments_user_idx on public.hisabi_payments(user_id, jenis, periode);
create unique index if not exists hisabi_iuran_sekali on public.hisabi_payments(user_id, periode) where jenis = 'iuran' and status = 'settlement';

-- Catatan admin: pengeluaran & pemasukan lain, per dana (iuran = hitam, donasi = biru)
create table if not exists public.hisabi_ledger (
  id bigserial primary key,
  tgl date not null default ((now() at time zone 'Asia/Jakarta')::date),
  jenis text not null check (jenis in ('masuk', 'keluar')),
  dana text not null check (dana in ('iuran', 'donasi')),
  nominal int not null check (nominal > 0),
  ket text not null check (char_length(btrim(ket)) between 2 and 200),
  dibuat_oleh uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.hisabi_admins enable row level security;
alter table public.hisabi_members enable row level security;
alter table public.hisabi_settings enable row level security;
alter table public.hisabi_payments enable row level security;
alter table public.hisabi_ledger enable row level security;

drop policy if exists "hisabi_admins lihat" on public.hisabi_admins;
create policy "hisabi_admins lihat" on public.hisabi_admins for select to authenticated using (user_id = auth.uid() or public.is_admin());
drop policy if exists "hisabi_admins kelola" on public.hisabi_admins;
create policy "hisabi_admins kelola" on public.hisabi_admins for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "hisabi_members lihat" on public.hisabi_members;
create policy "hisabi_members lihat" on public.hisabi_members for select to authenticated using (user_id = auth.uid() or public.hisabi_is_admin());
drop policy if exists "hisabi_members daftar" on public.hisabi_members;
create policy "hisabi_members daftar" on public.hisabi_members for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "hisabi_members ubah" on public.hisabi_members;
create policy "hisabi_members ubah" on public.hisabi_members for update to authenticated using (user_id = auth.uid() or public.hisabi_is_admin()) with check (user_id = auth.uid() or public.hisabi_is_admin());
drop policy if exists "hisabi_members hapus" on public.hisabi_members;
create policy "hisabi_members hapus" on public.hisabi_members for delete to authenticated using (public.hisabi_is_admin());

drop policy if exists "hisabi_settings lihat" on public.hisabi_settings;
create policy "hisabi_settings lihat" on public.hisabi_settings for select to authenticated using (true);
drop policy if exists "hisabi_settings ubah" on public.hisabi_settings;
create policy "hisabi_settings ubah" on public.hisabi_settings for update to authenticated using (public.hisabi_is_admin()) with check (public.hisabi_is_admin());

drop policy if exists "hisabi_payments lihat" on public.hisabi_payments;
create policy "hisabi_payments lihat" on public.hisabi_payments for select to authenticated using (user_id = auth.uid() or public.hisabi_is_admin());

drop policy if exists "hisabi_ledger admin" on public.hisabi_ledger;
create policy "hisabi_ledger admin" on public.hisabi_ledger for all to authenticated using (public.hisabi_is_admin()) with check (public.hisabi_is_admin());

-- Periode berjalan (bulan, waktu WIB) dan sisa detik sampai bulan depan
create or replace function public.hisabi_periode() returns text
language sql stable as $$ select to_char(now() at time zone 'Asia/Jakarta', 'YYYY-MM') $$;

-- Ringkasan untuk beranda, saldo, dan pembukuan (semua anggota boleh lihat)
create or replace function public.hisabi_ringkas() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  per text := public.hisabi_periode();
  s public.hisabi_settings;
  wib timestamp := now() at time zone 'Asia/Jakarta';
  nxt timestamp := date_trunc('month', wib) + interval '1 month';
  mi int; md int; ki int; kd int;
  bulan jsonb;
begin
  if not public.hisabi_is_member() then return null; end if;
  select * into s from public.hisabi_settings where id = 1;
  select coalesce(sum(nominal), 0) into mi from public.hisabi_payments where jenis = 'iuran' and status = 'settlement';
  select coalesce(sum(nominal), 0) into md from public.hisabi_payments where jenis = 'donasi' and status = 'settlement';
  mi := mi + coalesce((select sum(nominal) from public.hisabi_ledger where jenis = 'masuk' and dana = 'iuran'), 0);
  md := md + coalesce((select sum(nominal) from public.hisabi_ledger where jenis = 'masuk' and dana = 'donasi'), 0);
  select coalesce(sum(nominal), 0) into ki from public.hisabi_ledger where jenis = 'keluar' and dana = 'iuran';
  select coalesce(sum(nominal), 0) into kd from public.hisabi_ledger where jenis = 'keluar' and dana = 'donasi';
  select coalesce(jsonb_agg(jsonb_build_object('p', m.p, 'iuran', coalesce(x.i, 0), 'donasi', coalesce(x.d, 0)) order by m.p), '[]'::jsonb) into bulan
  from (select to_char(date_trunc('month', wib) - (g || ' month')::interval, 'YYYY-MM') as p from generate_series(0, 11) g) m
  left join (
    select p, sum(case when j = 'iuran' then n else 0 end) i, sum(case when j = 'donasi' then n else 0 end) d from (
      select to_char(paid_at at time zone 'Asia/Jakarta', 'YYYY-MM') p, jenis j, nominal n from public.hisabi_payments where status = 'settlement'
      union all
      select to_char(tgl, 'YYYY-MM'), dana, nominal from public.hisabi_ledger where jenis = 'masuk'
    ) t group by p
  ) x on x.p = m.p;
  return jsonb_build_object(
    'periode', per,
    'sisa_detik', greatest(0, extract(epoch from (nxt - wib))::bigint),
    'nama_org', s.nama_org, 'iuran_nominal', s.iuran_nominal, 'biaya_persen', s.biaya_persen, 'biaya_tetap', s.biaya_tetap,
    'masuk_iuran', mi, 'masuk_donasi', md, 'keluar_iuran', ki, 'keluar_donasi', kd,
    'saldo_iuran', mi - ki, 'saldo_donasi', md - kd,
    'anggota_total', (select count(*) from public.hisabi_members),
    'iuran_lunas', (select count(distinct user_id) from public.hisabi_payments where jenis = 'iuran' and periode = per and status = 'settlement'),
    'iuran_saya_lunas', exists (select 1 from public.hisabi_payments where user_id = auth.uid() and jenis = 'iuran' and periode = per and status = 'settlement'),
    'donatur', (select count(distinct user_id) from public.hisabi_payments where jenis = 'donasi' and status = 'settlement'),
    'bulan', bulan
  );
end $$;

-- Daftar anggota + status iuran bulan ini (no.WA & domisili hanya untuk admin)
create or replace function public.hisabi_anggota() returns table (user_id uuid, nama text, asal text, gender text, domisili text, wa text, lunas boolean, paid_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
declare per text := public.hisabi_periode(); adm boolean := public.hisabi_is_admin();
begin
  if not public.hisabi_is_member() then return; end if;
  return query
    select m.user_id, m.nama, m.asal, m.gender,
           case when adm then m.domisili end, case when adm then m.wa end,
           (p.order_id is not null), p.paid_at
    from public.hisabi_members m
    left join public.hisabi_payments p on p.user_id = m.user_id and p.jenis = 'iuran' and p.periode = per and p.status = 'settlement'
    order by m.nama;
end $$;

-- Riwayat pembukuan (pembayaran lunas + catatan admin)
create or replace function public.hisabi_riwayat(p_limit int default 150) returns table (id text, tgl timestamptz, jenis text, dana text, nominal int, ket text, nama text, asal text, metode text)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.hisabi_is_member() then return; end if;
  return query
    select * from (
      select p.order_id, p.paid_at, p.jenis, p.jenis, p.nominal, null::text, m.nama, m.asal, p.metode
      from public.hisabi_payments p left join public.hisabi_members m on m.user_id = p.user_id where p.status = 'settlement'
      union all
      select 'L' || l.id, l.tgl::timestamptz, l.jenis, l.dana, l.nominal, l.ket, null::text, null::text, 'catatan'
      from public.hisabi_ledger l
    ) u(id, tgl, jenis, dana, nominal, ket, nama, asal, metode)
    order by u.tgl desc nulls last limit least(greatest(coalesce(p_limit, 150), 1), 500);
end $$;

-- Admin: catat pengeluaran / pemasukan lain
create or replace function public.hisabi_catat(p_jenis text, p_dana text, p_nominal int, p_ket text, p_tgl date default null) returns bigint
language plpgsql security definer set search_path = public as $$
declare r bigint;
begin
  if not public.hisabi_is_admin() then raise exception 'Hanya admin'; end if;
  insert into public.hisabi_ledger(jenis, dana, nominal, ket, tgl, dibuat_oleh)
  values (p_jenis, p_dana, p_nominal, p_ket, coalesce(p_tgl, (now() at time zone 'Asia/Jakarta')::date), auth.uid()) returning id into r;
  return r;
end $$;

create or replace function public.hisabi_hapus(p_id bigint) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.hisabi_is_admin() then raise exception 'Hanya admin'; end if;
  delete from public.hisabi_ledger where id = p_id;
end $$;

-- Admin: catat iuran/donasi tunai untuk seorang anggota
create or replace function public.hisabi_tunai(p_user uuid, p_jenis text, p_nominal int) returns void
language plpgsql security definer set search_path = public as $$
declare per text := public.hisabi_periode(); n int := p_nominal;
begin
  if not public.hisabi_is_admin() then raise exception 'Hanya admin'; end if;
  if not exists (select 1 from public.hisabi_members where user_id = p_user) then raise exception 'Anggota tidak ada'; end if;
  if p_jenis = 'iuran' then
    select iuran_nominal into n from public.hisabi_settings where id = 1;
    if exists (select 1 from public.hisabi_payments where user_id = p_user and jenis = 'iuran' and periode = per and status = 'settlement') then
      raise exception 'Iuran bulan ini sudah lunas';
    end if;
  elsif p_jenis <> 'donasi' or coalesce(n, 0) < 1000 then
    raise exception 'Data tidak valid';
  end if;
  insert into public.hisabi_payments(order_id, user_id, jenis, periode, nominal, total_bayar, metode, status, paid_at)
  values ('HT-' || replace(gen_random_uuid()::text, '-', ''), p_user, p_jenis, per, n, n, 'tunai', 'settlement', now());
end $$;

-- Dipanggil SERVER saat Midtrans menyatakan lunas (aman diulang)
create or replace function public.hisabi_fulfill(p_order text, p_gross int) returns void
language plpgsql security definer set search_path = public as $$
declare o public.hisabi_payments;
begin
  select * into o from public.hisabi_payments where order_id = p_order for update;
  if not found or o.status = 'settlement' then return; end if;
  if o.total_bayar <> p_gross then raise exception 'jumlah tidak cocok'; end if;
  begin
    update public.hisabi_payments set status = 'settlement', paid_at = now() where order_id = p_order;
  exception when unique_violation then
    -- iuran bulan ini ternyata sudah lunas lewat jalur lain: catat sebagai donasi agar uang tidak hilang
    update public.hisabi_payments set status = 'settlement', paid_at = now(), jenis = 'donasi' where order_id = p_order;
  end;
end $$;

revoke all on function public.hisabi_is_admin() from public, anon;
revoke all on function public.hisabi_is_member() from public, anon;
revoke all on function public.hisabi_periode() from public, anon;
revoke all on function public.hisabi_ringkas() from public, anon;
revoke all on function public.hisabi_anggota() from public, anon;
revoke all on function public.hisabi_riwayat(int) from public, anon;
revoke all on function public.hisabi_catat(text, text, int, text, date) from public, anon;
revoke all on function public.hisabi_hapus(bigint) from public, anon;
revoke all on function public.hisabi_tunai(uuid, text, int) from public, anon;
revoke all on function public.hisabi_fulfill(text, int) from public, anon, authenticated;
grant execute on function public.hisabi_is_admin() to authenticated;
grant execute on function public.hisabi_is_member() to authenticated;
grant execute on function public.hisabi_periode() to authenticated;
grant execute on function public.hisabi_ringkas() to authenticated;
grant execute on function public.hisabi_anggota() to authenticated;
grant execute on function public.hisabi_riwayat(int) to authenticated;
grant execute on function public.hisabi_catat(text, text, int, text, date) to authenticated;
grant execute on function public.hisabi_hapus(bigint) to authenticated;
grant execute on function public.hisabi_tunai(uuid, text, int) to authenticated;

-- Menjadikan seseorang admin HISABI (ganti emailnya, hapus tanda -- di depan, lalu Run):
insert into public.hisabi_admins(user_id) select id from auth.users where email = 'ichsan.gresik@gmail.com' on conflict do nothing;
