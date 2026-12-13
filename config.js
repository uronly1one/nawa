// Isi dua nilai ini dari Supabase → Project Settings → API
window.NAWA_CONFIG = {
  SUPABASE_URL: "https://xtopjgxpcuzllzggnhny.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh0b3BqZ3hwY3V6bGx6Z2duaG55Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3MTMwNjYsImV4cCI6MjExMTI4OTA2Nn0.M-l4JppxPgOfN7uYprjgElsz5eCt6sxode_jbMKYJhs",
  VERSION: "1.0.0",
  // Login dengan OTP WhatsApp. Login memakai OTP WhatsApp. Darurat: ubah ke false (lihat komentar di aktifkan-otp.sql)
  OTP_ENABLED: true,
  // Kunci publik notifikasi push (boleh publik). Kunci privatnya hanya di fungsi server Supabase
  VAPID_PUBLIC_KEY: "BOmE2frCe1UOYA0xbZ088Gi-ua0tLnd8B8u1y_AWR8a8nUuVwR1HqHiEmRdNZMcmBabRm25Ep34Sr2NQCbJWwTo",
  // Geser tanggal Hijriyah jika berbeda dengan penetapan Kemenag: -1, 0 (biasa), atau 1
  HIJRI_OFFSET: 0
};
