# Nawa

PWA untuk jama'ah dan umat Muslim. Fondasi: **Supabase** + **GitHub Pages**. Satu repo berisi Nawa dan fitur gabungan (Qur'an, Tahlil, Task, Kalender, Amtsilati, Tasbih, Zakat).

## Susunan repo
| Lokasi | Isi |
|---|---|
| `index.html`, `app.js`, `style.css`, `milky.css`, `fn.css`, `lang-en.js` | Aplikasi Nawa |
| `config.js` | URL dan kunci publik Supabase, serta nomor `VERSION` |
| `changelog.js` | Isi popup Info Versi (!). Entri baru ditaruh paling atas |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Agar bisa di-install dan jalan offline |
| `fitur/` | Fitur gabungan: `fitur.js` + `fitur.css` (tombol di Beranda), `q/` (Qur'an dan Tahlil), `sukaku/` (Task dan Kalender), `amtsilati/`, `mini.html` (Tasbih dan Zakat), `bobo/` (Bobo Store, SQL `update-v8.8.sql`), `lantun.html` (pemutar lagu, data di Supabase, SQL `update-v8.5.4.sql`) |
| `sql/` | Semua file SQL Supabase (dijalankan berurutan sesuai versi, sekali saja) |
| `.github/workflows/` | Penjaga proyek Supabase gratis agar tidak dijeda |
| `adzan.mp3`, `og.jpg`, `logo.png`, `tile.png`, `tutorial.*`, `retrobit.woff` | Aset |

## Setiap revisi
1. Tambahkan entri baru di paling atas `changelog.js` (teks singkat saja).
2. Naikkan `VERSION` di `config.js` dan nama `CACHE` di `sw.js` (`nawa-vX.Y`).
3. Bila ada file baru yang perlu jalan offline, tambahkan ke daftar `SHELL` di `sw.js`.
4. Jalankan file SQL baru (kalau ada) di Supabase SQL Editor, lalu unggah ke GitHub.

## Catatan
- File server (`send-push.ts`, `adzan-tick.ts`, `agenda-ai.ts`, `otp-request.ts`, `bayar-*.ts`) dan file bernama `*RAHASIA*` **tidak boleh** diunggah ke GitHub.
- `HIJRI_OFFSET` di `config.js` menggeser tanggal Hijriyah (-1, 0, atau 1).

## v8.10
Sistem voucher untuk konten berbayar (Amtsilati selain Jilid 1). Jalankan `sql/update-v8.10.sql` lalu `sql/update-v8.10-konten.sql` di Supabase.

## v8.11
Produk digital & voucher dijual di Bobo Store (bayar Midtrans, kode otomatis setelah lunas). Jalankan `sql/update-v8.11.sql`. Fungsi server `vc-beli` dan `bayar-notif` (versi baru) dipasang di Supabase, tidak ada di repo.

## v8.15
HISABI: pembukuan keuangan organisasi (iuran Rp5.000/bulan + donasi, bayar Midtrans, biaya ditanggung anggota). Dibuka lewat tombol galaksi. Jalankan `sql/update-v8.15.sql`. Fungsi server `hisabi-bayar` (baru) dan `bayar-notif` (versi baru) dipasang di Supabase, tidak ada di repo.

## v8.18
HISABI: header profil (Assalamu'alaikum + nama) jadi sticky, tombol kembali dihapus; tombol "Buka di Google Drive" hanya untuk ebook Drive.
