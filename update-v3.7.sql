-- =====================================================================
-- Nawa v3.7  (jalankan SEKALI di Supabase > SQL Editor)
-- 1) Postingan lewat tautan   2) Hapus akun   3) Batas kirim harian
-- 4) Tabel OTP (dipakai fungsi server; belum mengubah cara login)
-- =====================================================================

-- 1) Postingan: satu kolom tautan konten dari situs mana saja
alter table public.posts add column if not exists media_url text;
alter table public.posts drop constraint if exists posts_media_url_http;
alter table public.posts add constraint posts_media_url_http check (media_url is null or media_url ~* '^https?://');
alter table public.posts drop constraint if exists posts_isi_atau_gambar;
alter table public.posts add constraint posts_isi_atau_gambar
  check (coalesce(trim(isi), '') <> '' or gambar_url is not null or youtube_id is not null
         or video_url is not null or media_url is not null);

-- 2) Hapus akun sendiri (anggota). Admin tidak bisa memakainya.
create or replace function public.hapus_akun() returns void
language plpgsql security definer set search_path = public, auth as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'belum_masuk'; end if;
  if exists (select 1 from public.admins where user_id = uid) then raise exception 'admin_tidak_bisa_dihapus'; end if;
  delete from public.usulan    where user_id = uid;
  delete from public.push_subs where user_id = uid;
  delete from auth.users       where id = uid;   -- profil, suka, komentar ikut terhapus (cascade)
end $$;
revoke all on function public.hapus_akun() from public, anon;
grant execute on function public.hapus_akun() to authenticated;

-- Anggota boleh menghapus foto profilnya sendiri (dipakai saat hapus akun)
drop policy if exists "hapus foto sendiri" on storage.objects;
create policy "hapus foto sendiri" on storage.objects for delete to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

-- 3) Batas kirim per anggota per hari (hari mengikuti WIB). Admin tidak dibatasi.
--    Ubah angka kapan saja, contoh:  update public.rate_limits set maks = 5 where tabel = 'usulan';
create table if not exists public.rate_limits (tabel text primary key, maks int not null check (maks > 0));
alter table public.rate_limits enable row level security;
insert into public.rate_limits (tabel, maks) values ('usulan', 3), ('post_comments', 20) on conflict (tabel) do nothing;

create or replace function public.cek_batas() returns trigger
language plpgsql security definer set search_path = public as $$
declare lim int; n int; awal timestamptz;
begin
  if public.is_admin() then return new; end if;
  select maks into lim from public.rate_limits where tabel = tg_table_name;
  if lim is null then return new; end if;
  awal := date_trunc('day', now() at time zone 'Asia/Jakarta') at time zone 'Asia/Jakarta';
  execute format('select count(*) from public.%I where user_id = $1 and created_at >= $2', tg_table_name)
    into n using auth.uid(), awal;
  if n >= lim then raise exception 'batas_harian:%', lim; end if;
  return new;
end $$;

drop trigger if exists batas_usulan on public.usulan;
create trigger batas_usulan before insert on public.usulan for each row execute function public.cek_batas();
drop trigger if exists batas_komentar on public.post_comments;
create trigger batas_komentar before insert on public.post_comments for each row execute function public.cek_batas();

-- 4) Tabel kode OTP (hanya bisa diakses fungsi server; tanpa kebijakan = terkunci untuk publik)
create table if not exists public.otp_codes (
  wa         text primary key,
  code_hash  text not null,
  expires_at timestamptz not null,
  attempts   int not null default 0,
  sent_at    timestamptz not null default now(),
  win_start  timestamptz not null default now(),
  win_count  int not null default 1
);
alter table public.otp_codes enable row level security;

notify pgrst, 'reload schema';
