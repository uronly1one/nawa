-- =====================================================================
-- NAWA · UPDATE v7.0  (Agenda buatan user)
-- Jalankan sekali di Supabase > SQL Editor. Aman diulang.
--  * agenda buatan ADMIN  = umum  -> tampil untuk semua (admin, user, tamu)
--  * agenda buatan USER   = pribadi -> hanya tampil untuk pembuatnya
-- =====================================================================
alter table public.agenda add column if not exists user_id uuid default auth.uid();
alter table public.agenda add column if not exists pembuat text;
alter table public.agenda add column if not exists umum boolean not null default false;

-- Agenda lama (dibuat admin, belum punya user_id) dijadikan umum
update public.agenda set umum = true, pembuat = coalesce(pembuat, 'Administrator') where user_id is null;

-- Ganti kebijakan lama
drop policy if exists "anggota baca"        on public.agenda;
drop policy if exists "admin kelola"        on public.agenda;
drop policy if exists "tamu baca agenda"    on public.agenda;
drop policy if exists "baca agenda umum"    on public.agenda;
drop policy if exists "baca agenda sendiri" on public.agenda;
drop policy if exists "tambah agenda"       on public.agenda;
drop policy if exists "ubah agenda sendiri" on public.agenda;
drop policy if exists "hapus agenda sendiri" on public.agenda;
drop policy if exists "admin kelola agenda umum" on public.agenda;

-- Agenda umum: terbaca semua orang, termasuk tamu
create policy "baca agenda umum" on public.agenda for select to anon, authenticated using (umum);
-- Agenda pribadi: hanya pembuatnya
create policy "baca agenda sendiri" on public.agenda for select to authenticated using (user_id = auth.uid());
-- Tambah: user hanya boleh agenda pribadi, admin boleh umum
create policy "tambah agenda" on public.agenda for insert to authenticated
  with check (user_id = auth.uid() and (umum = false or public.is_admin()));
create policy "ubah agenda sendiri" on public.agenda for update to authenticated
  using (user_id = auth.uid() and not umum) with check (user_id = auth.uid() and not umum);
create policy "hapus agenda sendiri" on public.agenda for delete to authenticated
  using (user_id = auth.uid() and not umum);
-- Admin mengelola agenda umum saja (tidak bisa melihat agenda pribadi user lain)
create policy "admin kelola agenda umum" on public.agenda for all to authenticated
  using (public.is_admin() and umum) with check (public.is_admin() and umum);

-- Notifikasi "Agenda baru" hanya untuk agenda umum (agenda pribadi tidak menotifikasi siapa pun)
drop trigger if exists trg_push_agenda on public.agenda;
create trigger trg_push_agenda after insert on public.agenda
  for each row when (new.umum) execute function public.notify_push();
