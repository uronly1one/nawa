-- Nawa v8.5: master dapat melihat daftar admin (untuk penanda dan hitungan admin di Komunitas > User)
drop policy if exists "master lihat semua admin" on public.admins;
create policy "master lihat semua admin" on public.admins for select to authenticated using (public.is_admin());
