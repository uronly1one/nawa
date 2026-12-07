-- =====================================================================
-- Nawa — AKTIFKAN OTP LOGIN  (jalankan HANYA setelah OTP terbukti terkirim)
-- Urutan: (1) update-v3.7.sql  (2) deploy fungsi otp-request & otp-verify + isi rahasia
--         (3) tes kirim OTP dari Nawa dengan OTP_ENABLED:true  (4) baru jalankan file ini
-- Kenapa perlu: sebelumnya kata sandi anggota = 'nawa'+No.WA+'tb' (bisa ditebak),
-- sehingga OTP bisa dilewati. File ini mengacak kata sandi semua anggota.
-- Admin TIDAK disentuh.
-- =====================================================================
update auth.users u
   set encrypted_password = extensions.crypt(replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''), extensions.gen_salt('bf')),
       updated_at = now()
  from public.profiles p
 where p.id = u.id
   and not exists (select 1 from public.admins a where a.user_id = u.id);

-- ---------------------------------------------------------------------
-- DARURAT (OTP bermasalah, mau kembali ke login tanpa OTP):
-- 1) di config.js ubah OTP_ENABLED menjadi false, 2) jalankan ini:
--   update auth.users u set encrypted_password = extensions.crypt('nawa' || p.wa || 'tb', extensions.gen_salt('bf')), updated_at = now()
--     from public.profiles p where p.id = u.id and not exists (select 1 from public.admins a where a.user_id = u.id);
-- ---------------------------------------------------------------------
