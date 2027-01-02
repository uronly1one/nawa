-- Nawa v2.7 — jalankan SATU KALI di Supabase → SQL Editor. Aman dijalankan ulang.
-- Pesan Acara: format baru + persetujuan admin.

alter table public.usulan add column if not exists pemohon  text;
alter table public.usulan add column if not exists tempat   text;
alter table public.usulan add column if not exists jenis    text;
alter table public.usulan add column if not exists foto_url text;

-- Pesanan lama dianggap sudah disetujui; pesanan baru mulai dari 'menunggu'
alter table public.usulan add column if not exists status text not null default 'disetujui';
alter table public.usulan alter column status set default 'menunggu';
alter table public.usulan drop constraint if exists usulan_status_check;
alter table public.usulan add constraint usulan_status_check check (status in ('menunggu', 'disetujui', 'ditolak'));

-- Yang boleh melihat: pesanan yang sudah disetujui, pesanan milik sendiri, dan admin (melihat semua)
drop policy if exists "baca usulan" on public.usulan;
create policy "baca usulan" on public.usulan for select to authenticated
  using (status = 'disetujui' or user_id = auth.uid() or public.is_admin());

-- Anggota hanya bisa mengirim pesanan berstatus 'menunggu'; admin bebas
drop policy if exists "kirim usulan" on public.usulan;
create policy "kirim usulan" on public.usulan for insert to authenticated
  with check (user_id = auth.uid() and (status = 'menunggu' or public.is_admin()));

notify pgrst, 'reload schema';
