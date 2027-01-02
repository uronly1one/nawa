-- =====================================================================
-- Nawa v3.1  (jalankan SEKALI di Supabase > SQL Editor)
-- Login & registrasi tanpa PIN: hanya Nama + No. WhatsApp
-- =====================================================================

-- 1) Alamat tidak lagi wajib
alter table public.profiles alter column alamat drop not null;

-- 2) Trigger registrasi tanpa PIN
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.raw_user_meta_data ? 'nama' then
    insert into public.profiles (id, nama, wa, alamat)
    values (new.id,
            trim(new.raw_user_meta_data->>'nama'),
            new.raw_user_meta_data->>'wa',
            nullif(trim(coalesce(new.raw_user_meta_data->>'alamat', '')), ''));
  end if;
  return new;
end $$;

-- 3) Anggota lama: kata sandi disamakan dengan aturan baru (dari No. WhatsApp),
--    supaya mereka bisa masuk hanya dengan No. WhatsApp. Akun admin TIDAK disentuh.
update auth.users u
   set encrypted_password = extensions.crypt('nawa' || p.wa || 'tb', extensions.gen_salt('bf')),
       updated_at = now()
  from public.profiles p
 where p.id = u.id
   and not exists (select 1 from public.admins a where a.user_id = u.id);

-- 4) "Lupa PIN" sudah tidak dipakai
drop function if exists public.lupa_pin(text, text, text);

-- 5) Postingan video MP4 (maks. 10 MB), hanya admin yang boleh mengunggah
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('videos', 'videos', true, 10485760, array['video/mp4'])
on conflict (id) do update
  set file_size_limit = 10485760, allowed_mime_types = array['video/mp4'], public = true;

drop policy if exists "baca video postingan" on storage.objects;
create policy "baca video postingan" on storage.objects for select using (bucket_id = 'videos');
drop policy if exists "admin kelola video postingan" on storage.objects;
create policy "admin kelola video postingan" on storage.objects for all to authenticated
  using (bucket_id = 'videos' and public.is_admin())
  with check (bucket_id = 'videos' and public.is_admin());

alter table public.posts add column if not exists video_url text;
alter table public.posts drop constraint if exists posts_isi_atau_gambar;
alter table public.posts add constraint posts_isi_atau_gambar
  check (coalesce(trim(isi), '') <> '' or gambar_url is not null or youtube_id is not null or video_url is not null);

notify pgrst, 'reload schema';
