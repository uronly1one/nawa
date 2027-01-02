-- Nawa v8.2: admin wilayah (satu aplikasi, banyak kota/organisasi).
-- Jalankan SEKALI di Supabase > SQL Editor SEBELUM mengunggah v8.2. Aman diulang.

-- 1) Wilayah (kota + radius) dan daftar admin tiap wilayah
create table if not exists public.wilayah (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  lat double precision not null,
  lng double precision not null,
  rad_km int not null default 25 check (rad_km between 1 and 500),
  created_at timestamptz not null default now()
);
create table if not exists public.wilayah_admin (
  id uuid primary key default gen_random_uuid(),
  wilayah_id uuid not null references public.wilayah(id) on delete cascade,
  email text not null check (email = lower(email)),
  user_id uuid,
  aktif boolean not null default true,
  created_at timestamptz not null default now(),
  unique (email)
);
alter table public.wilayah enable row level security;
alter table public.wilayah_admin enable row level security;

-- 2) Konten yang bisa dimiliki sebuah wilayah (kosong = milik master, tampil di semua wilayah)
alter table public.pengumuman add column if not exists wilayah_id uuid references public.wilayah(id) on delete cascade;
alter table public.agenda     add column if not exists wilayah_id uuid references public.wilayah(id) on delete cascade;
alter table public.posts      add column if not exists wilayah_id uuid references public.wilayah(id) on delete cascade;
alter table public.chat       add column if not exists wilayah_id uuid references public.wilayah(id) on delete cascade;
create index if not exists chat_wilayah_idx on public.chat (wilayah_id, created_at);

-- 3) Fungsi bantu
-- Email yang didaftarkan master otomatis terhubung ke akun Google yang sama saat masuk
create or replace function public.klaim_wilayah() returns void
language plpgsql security definer set search_path = public as $$
declare em text;
begin
  select lower(email) into em from auth.users where id = auth.uid() and email_confirmed_at is not null;
  if em is null then return; end if;
  update public.wilayah_admin set user_id = auth.uid() where email = em and (user_id is null or user_id = auth.uid());
end $$;

create or replace function public.my_wilayah() returns uuid
language sql stable security definer set search_path = public as $$
  select wa.wilayah_id from public.wilayah_admin wa where wa.user_id = auth.uid() and wa.aktif limit 1
$$;

create or replace function public.wilayah_saya() returns setof public.wilayah
language sql stable security definer set search_path = public as $$
  select w.* from public.wilayah w where w.id = public.my_wilayah()
$$;
grant execute on function public.klaim_wilayah() to authenticated;
grant execute on function public.my_wilayah() to authenticated;
grant execute on function public.wilayah_saya() to authenticated;

-- 4) Hak akses
-- Daftar wilayah boleh dibaca semua (tanpa email); hanya master yang mengelola
drop policy if exists "baca wilayah" on public.wilayah;
create policy "baca wilayah" on public.wilayah for select to anon, authenticated using (true);
drop policy if exists "master kelola wilayah" on public.wilayah;
create policy "master kelola wilayah" on public.wilayah for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Email admin hanya terlihat oleh master dan pemilik barisnya
drop policy if exists "master kelola admin wilayah" on public.wilayah_admin;
create policy "master kelola admin wilayah" on public.wilayah_admin for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin wilayah lihat diri" on public.wilayah_admin;
create policy "admin wilayah lihat diri" on public.wilayah_admin for select to authenticated using (user_id = auth.uid());

-- Admin wilayah hanya boleh mengelola konten wilayahnya sendiri
drop policy if exists "wadmin kelola kabar" on public.pengumuman;
create policy "wadmin kelola kabar" on public.pengumuman for all to authenticated
  using (wilayah_id is not null and wilayah_id = public.my_wilayah())
  with check (wilayah_id is not null and wilayah_id = public.my_wilayah());

drop policy if exists "wadmin kelola agenda" on public.agenda;
create policy "wadmin kelola agenda" on public.agenda for all to authenticated
  using (umum and wilayah_id is not null and wilayah_id = public.my_wilayah())
  with check (umum and wilayah_id is not null and wilayah_id = public.my_wilayah());

drop policy if exists "wadmin kelola postingan" on public.posts;
create policy "wadmin kelola postingan" on public.posts for all to authenticated
  using (wilayah_id is not null and wilayah_id = public.my_wilayah())
  with check (wilayah_id is not null and wilayah_id = public.my_wilayah());

drop policy if exists "wadmin hapus chat" on public.chat;
create policy "wadmin hapus chat" on public.chat for delete to authenticated
  using (wilayah_id is not null and wilayah_id = public.my_wilayah());

-- Banner wilayah memakai kunci "w:<id wilayah>:banner_url", dst.
drop policy if exists "wadmin kelola banner" on public.app_settings;
create policy "wadmin kelola banner" on public.app_settings for all to authenticated
  using (public.my_wilayah() is not null and key like ('w:' || public.my_wilayah()::text || ':%'))
  with check (public.my_wilayah() is not null and key like ('w:' || public.my_wilayah()::text || ':%'));
