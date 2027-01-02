-- Nawa v2.8: hanya admin yang boleh menghapus Pesan Acara
drop policy if exists "hapus usulan" on public.usulan;
create policy "hapus usulan" on public.usulan for delete to authenticated
  using (public.is_admin());
