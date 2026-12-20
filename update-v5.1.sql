-- Nawa v5.1 (opsional): izinkan tamu (belum login) melihat daftar film di Beranda
create policy "tamu baca movie" on public.pustaka for select to anon using (kategori = 'movie');
