-- Nawa v8.3: langganan admin wilayah (bayar lewat Midtrans). Jalankan SEKALI di Supabase > SQL Editor, SEBELUM upload v8.3. Aman diulang.
-- Syarat: update-v8.2.sql sudah dijalankan.

-- 1) Masa langganan per wilayah. Wilayah yang sudah ada diberi 30 hari gratis; wilayah baru otomatis uji coba 7 hari
alter table public.wilayah add column if not exists langganan_sampai timestamptz;
update public.wilayah set langganan_sampai = now() + interval '30 days' where langganan_sampai is null;
alter table public.wilayah alter column langganan_sampai set default (now() + interval '7 days');

-- 2) Daftar paket (ubah harga/hari di Table Editor > paket kapan saja)
create table if not exists public.paket (
  id text primary key,
  nama text not null,
  hari int not null check (hari > 0),
  harga int not null check (harga >= 1000),
  urut int not null default 1,
  aktif boolean not null default true
);
insert into public.paket (id, nama, hari, harga, urut) values
  ('bulan', '1 Bulan', 30, 50000, 1),
  ('tri',   '3 Bulan', 90, 135000, 2),
  ('tahun', '1 Tahun', 365, 480000, 3)
on conflict (id) do nothing;
alter table public.paket enable row level security;
drop policy if exists "baca paket" on public.paket;
create policy "baca paket" on public.paket for select to authenticated using (aktif);
drop policy if exists "master kelola paket" on public.paket;
create policy "master kelola paket" on public.paket for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- 3) Catatan pembayaran (diisi oleh server, bukan oleh aplikasi)
create table if not exists public.pembayaran (
  id uuid primary key default gen_random_uuid(),
  order_id text not null unique,
  wilayah_id uuid references public.wilayah(id) on delete set null,
  paket_id text,
  hari int not null,
  jumlah int not null,
  email text,
  status text not null default 'pending',
  created_at timestamptz not null default now(),
  paid_at timestamptz
);
alter table public.pembayaran enable row level security;
drop policy if exists "master lihat pembayaran" on public.pembayaran;
create policy "master lihat pembayaran" on public.pembayaran for select to authenticated using (public.is_admin());
drop policy if exists "admin wilayah lihat pembayaran" on public.pembayaran;
create policy "admin wilayah lihat pembayaran" on public.pembayaran for select to authenticated
  using (wilayah_id in (select wa.wilayah_id from public.wilayah_admin wa where wa.user_id = auth.uid()));

-- 4) Fungsi: wilayah aktif = langganan belum lewat masa tenggang 3 hari
create or replace function public.wilayah_aktif(p_id uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select w.langganan_sampai + interval '3 days' > now() from public.wilayah w where w.id = p_id), false)
$$;

-- Hak admin wilayah (kelola konten) hanya berlaku bila langganan aktif
create or replace function public.my_wilayah() returns uuid
language sql stable security definer set search_path = public as $$
  select wa.wilayah_id from public.wilayah_admin wa
  where wa.user_id = auth.uid() and wa.aktif and public.wilayah_aktif(wa.wilayah_id) limit 1
$$;

-- Data wilayah milik admin (tetap terbaca walau langganan habis, supaya bisa memperpanjang)
create or replace function public.wilayah_saya() returns setof public.wilayah
language sql stable security definer set search_path = public as $$
  select w.* from public.wilayah w join public.wilayah_admin wa on wa.wilayah_id = w.id
  where wa.user_id = auth.uid() and wa.aktif limit 1
$$;

-- 5) Dipanggil server saat Midtrans memberi tahu pembayaran lunas (tidak bisa dipanggil dari aplikasi)
create or replace function public.aktifkan_langganan(p_order text, p_jumlah int) returns void
language plpgsql security definer set search_path = public as $$
declare p public.pembayaran;
begin
  select * into p from public.pembayaran where order_id = p_order for update;
  if not found or p.status = 'settlement' then return; end if;
  if p.jumlah <> p_jumlah then raise exception 'jumlah tidak cocok'; end if;
  update public.pembayaran set status = 'settlement', paid_at = now() where id = p.id;
  update public.wilayah
     set langganan_sampai = greatest(coalesce(langganan_sampai, now()), now()) + make_interval(days => p.hari)
   where id = p.wilayah_id;
end $$;
revoke all on function public.aktifkan_langganan(text, int) from public, anon, authenticated;
