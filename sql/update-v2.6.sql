-- Nawa v2.6 — jalankan SATU KALI di Supabase → SQL Editor. Aman dijalankan ulang.
-- Tamu (belum daftar) boleh MEMBACA isi menu Support: Dukungan (QRIS), Infaq, Laporan.
-- Menulis tetap hanya admin.

drop policy if exists "tamu baca infaq" on public.donasi;
create policy "tamu baca infaq" on public.donasi for select to anon using (true);

drop policy if exists "tamu baca laporan" on public.laporan;
create policy "tamu baca laporan" on public.laporan for select to anon using (true);

drop policy if exists "tamu baca pengaturan" on public.app_settings;
create policy "tamu baca pengaturan" on public.app_settings for select to anon using (true);

notify pgrst, 'reload schema';
