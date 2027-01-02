-- Nawa v5.3: tamu (belum login) hanya bisa melihat COVER film, bukan tautan filmnya
create or replace view public.movie_cover as
  select id, isi, created_at from public.pustaka where kategori = 'movie';
grant select on public.movie_cover to anon, authenticated;
