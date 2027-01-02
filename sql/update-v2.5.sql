-- Nawa v2.5 — jalankan SATU KALI di Supabase → SQL Editor. Aman dijalankan ulang.

-- 1) Pindahkan seluruh isi "Teks Sholawat" ke "Ebook" (isi, judul, dan urutan tetap)
update public.pustaka set kategori = 'ebook' where kategori = 'teks';

-- 2) Pengaturan aplikasi (dipakai untuk menyimpan alamat gambar QRIS Dukungan)
create table if not exists public.app_settings (
  key text primary key,
  value text,
  updated_at timestamptz not null default now()
);
alter table public.app_settings enable row level security;

drop policy if exists "anggota baca pengaturan" on public.app_settings;
create policy "anggota baca pengaturan" on public.app_settings
  for select to authenticated using (true);

drop policy if exists "admin kelola pengaturan" on public.app_settings;
create policy "admin kelola pengaturan" on public.app_settings
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

notify pgrst, 'reload schema';
