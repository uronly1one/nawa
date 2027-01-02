// Konfigurasi Amtsilati. Semua nilai di sini bersifat publik.
// Amtsilati tidak memakai Supabase atau server lain: seluruh file ada di GitHub Pages.
window.AMTSILATI_CONFIG = {
  // Nomor WhatsApp Ustadz untuk tombol "Su'alun Ustadz". Tulis angka saja dengan kode negara, tanpa + atau spasi.
  // Contoh: '6281234567890'. Bila dikosongkan, WhatsApp membuka daftar kontak untuk dipilih santri.
  USTADZ_WA: '',

  // Amtsilati hanya mau dibuka dari dalam Nawa
  NAWA_ORIGIN: 'https://uronly1one.github.io',
  NAWA_URL: 'https://uronly1one.github.io/nawa/',
  // Nama penyimpanan sesi login Nawa di HP (jangan diubah kecuali project Supabase Nawa berganti)
  NAWA_STORAGE_KEY: 'sb-xtopjgxpcuzllzggnhny-auth-token',

  // Android: buka app Nawa bila terpasang, kalau belum langsung ke Play Store
  ANDROID_PACKAGE: 'io.github.uronly1one.nawa',
  PLAY_URL: 'https://play.google.com/store/apps/details?id=io.github.uronly1one.nawa'
};
