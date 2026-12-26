# Nawa

PWA nirlaba untuk jama'ah sholawat. Fondasi: **Supabase** + **GitHub Pages**.

## Isi paket
| File | Fungsi |
|---|---|
| `index.html`, `style.css`, `app.js` | Aplikasi |
| `config.js` | URL & kunci Supabase, serta nomor `VERSION` |
| `changelog.js` | **Isi popup Info Versi (!)**. Ini yang diganti setiap revisi |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Agar bisa di-install |
| `supabase.sql` | Database awal v1.0 (cukup dijalankan sekali, sudah dilakukan) |
| `update-v1.1.sql` | Tambahan database v1.1 (postingan, like, komentar) |
| `update-v1.8.sql` | Tambahan database v1.8 (video YouTube di postingan) |
| `update-v1.9.sql` | Tambahan database v1.9 (mode tamu) |
| `update-v2.0.sql` | Tambahan database v2.0 (Penghitung Sholawat) |
| `icon-maskable-512.png` | Ikon layar utama Android |
| `og.jpg` | Gambar pratinjau saat tautan dibagikan ke WhatsApp (1200x630) |
| `logo.png`, `tile.png` | Logo di dalam aplikasi. `icon-maskable-512.png` dan `icon-180.png` berlatar krem agar layar pembuka Android tidak berkotak |

## Catatan update aplikasi yang sudah terpasang
Mulai v1.2, aplikasi yang sudah terinstal memperbarui diri otomatis (muat ulang sendiri sekali saat ada versi baru). Tombol **Periksa Pembaruan** ada di Profil. Untuk perangkat yang masih tersangkut versi lama: unggah v1.2 ke GitHub, lalu buka aplikasi, tutup penuh, dan buka lagi satu kali.

## Memasang revisi v1.1
1. Di Supabase → SQL Editor, hapus isi lama, tempel isi `update-v1.1.sql`, Run **sekali**.
2. Di GitHub repo, unggah/timpa semua file dari zip (Add file → Upload files → Commit).
3. Buka aplikasi dua kali agar versi baru termuat. Cek lewat ikon (!) harus tertulis Ver. 1.1.

## Setiap revisi berikutnya (update info versi)
1. Buka `changelog.js`, tambahkan entri baru di **paling atas** (`v`, `t`, `add`, `fix`).
2. Naikkan `VERSION` di `config.js` dan nama `CACHE` di `sw.js` (mis. `nawa-v1.2`).
3. Unggah file yang berubah ke GitHub.

## Catatan
- Lupa PIN menampilkan PIN lama (sesuai permintaan). PIN disimpan di schema `private`, dibatasi 5 percobaan / 15 menit per nomor WA.
- Gambar postingan dikecilkan otomatis di HP admin hingga maks. 1 MB, dan database juga menolak file di atas 1 MB.

- `HIJRI_OFFSET` di `config.js` menggeser tanggal Hijriyah (-1, 0, atau 1) bila berbeda dengan penetapan Kemenag.
- Jadwal sholat dihitung di HP (Pulau Bawean, standar Kemenag RI), bisa selisih 1-2 menit dari jadwal resmi.


## Notifikasi push (v2.3)
Dua berkas ini **tidak ada di zip dan tidak boleh diunggah ke GitHub** karena berisi rahasia: `update-v2.3.sql` (jalankan di Supabase SQL Editor) dan `send-push.ts` (tempel di Supabase Edge Functions, nama fungsi `send-push`, matikan Verify JWT).


## v2.5
Jalankan `update-v2.5.sql` satu kali di Supabase SQL Editor (memindahkan isi Teks Sholawat ke Ebook dan membuat tempat penyimpanan QRIS).


## v2.6
Jalankan `update-v2.6.sql` satu kali di Supabase SQL Editor (tamu boleh membaca menu Support). Menu Jadwal kini khusus anggota.


## v2.7
Jalankan `update-v2.7.sql` satu kali di Supabase SQL Editor (format Pesan Acara baru dan persetujuan admin).

## v2.8
- Kolom pencarian: Jadwal, Pustaka (Ebook/Audio/Galeri), dan User (Komunitas).
- Admin: ketuk kartu user → popup info lengkap.
- Pesan Acara: hanya admin yang bisa menghapus; Nama Pemohon otomatis & terkunci.
- Profil: alamat tidak bisa diubah (tombol Simpan Alamat dihapus).
- Registrasi dengan akun yang sudah ada → popup "Akun sudah terdaftar, silakan login!".
- Jalankan `update-v2.8.sql` di Supabase SQL Editor (hapus Pesan Acara hanya admin, juga di database).

## v2.9
- Beranda: kartu ke-5 "Banner" (PNG, hanya admin yang bisa unggah/ganti/hapus; tamu & anggota hanya melihat).
- Pencarian User di Komunitas hanya tampil untuk admin.
- Isi Info Versi dibuat ringkas seperti v2.7 (peningkatan fitur / perbaikan bug dan performa) dan dijaga konsisten tiap revisi.
- Tidak ada SQL baru (memakai tabel app_settings yang sudah ada).

## v3.0
- Banner Beranda kini 3 kartu (Banner 1-3), format JPG, maksimal 1 MB, hanya admin yang mengisi. Tidak ada SQL baru.

## v3.1
- Registrasi hanya Nama + No. WhatsApp; login hanya No. WhatsApp (tanpa PIN, tanpa alamat). Profil tidak lagi menampilkan alamat.
- Postingan Beranda: admin bisa unggah video MP4 (maks. 10 MB).
- Support: tab "Infaq" diganti "Visible" (jumlah perangkat yang sedang membuka Nawa, live). Tile "Infaq" di Beranda menjadi "Dukungan".
- WAJIB jalankan `update-v3.1.sql` SEBELUM memakai versi ini (mengubah kata sandi anggota lama agar bisa login hanya dengan No. WhatsApp).

## v3.2 (SEO)
- Judul "Nawa App - Jama'ah Nariyah Bawean", deskripsi/keywords "aplikasi sholawat Bawean", canonical, JSON-LD, noscript, robots.txt, sitemap.xml.
- Nama di layar utama HP tetap "Nawa". Tidak ada SQL baru.
- Langkah manual: daftarkan https://uronly1one.github.io/nawa/ di Google Search Console, kirim sitemap.xml, lalu "Minta pengindeksan".

## v3.3
- Tag verifikasi Google Search Console ditambahkan di index.html.

## v3.4
- Tampilan Soft UI (neumorphic) abu-abu monokrom, terang & gelap. Hanya warna dan tekstur; menu, fitur, isi, ikon, dan layar pembuka Android tidak berubah. Tidak ada SQL baru.

## v3.5
- manifest theme_color & background_color jadi abu-abu #e3e4e8 (bilah sistem Android & layar pembuka). Mode gelap dilunakkan (kontras lebih rendah). Ikon tidak diubah.

## v3.6
- Layar pembuka: sapaan tulisan tangan berganti bahasa (Hello, Bonjour, こんにちは, مرحبا, Assalamu'alaikum) tiap Nawa dibuka (~3,4 dtk, ketuk untuk lewati); logo jadi watermark samar di belakang.

## v3.7
**Wajib:** jalankan `update-v3.7.sql` di Supabase SQL Editor (kolom tautan postingan, hapus akun, batas kirim harian, tabel OTP).

- **Konten lewat tautan.** Semua "pilih file" untuk konten dihapus (postingan, ebook, audio, galeri, banner 1-3, QRIS). Admin cukup menempel tautan dari situs mana saja. Postingan mengenali otomatis: YouTube, TikTok (tautan lengkap `/video/angka`), Google Drive, foto, video (.mp4/.webm), audio, PDF, dan tautan lain (tampil sebagai kartu "Buka"). Postingan lama tetap tampil. Foto profil anggota tetap dipilih dari HP.
- (Pembaca PDF bawaan v3.7 dicabut di v3.8, lihat di bawah.)
- **Kebijakan Privasi:** halaman `privasi.html`, popup ringkas (kata "Kebijakan" dan "Privasi" bisa diklik), dan ceklis wajib di form daftar.
- **Hapus akun:** Profil, paling bawah ("Hapus akun" kecil). Peringatan, lalu ketik nama akun persis, baru tombol hapus menyala. Tidak tersedia untuk admin.
- **Batas kirim harian** (per anggota, hari WIB, admin bebas): Pesan Acara 3/hari, komentar 20/hari. Ubah dengan `update public.rate_limits set maks = 5 where tabel = 'usulan';`
- Baris "Info Versi" di Profil dihapus (tombol (!) di header tetap).
- **Tablet/laptop:** tampilan otomatis menyesuaikan lebar layar (isi dipusatkan, daftar berkolom, Beranda dua kolom di laptop). Header dan dock tetap.
- **Keepalive Supabase:** `.github/workflows/keepalive.yml` menyentuh API tiap 3 hari agar proyek gratis tidak dijeda. Ini pencegahan; proyek yang sudah terjeda harus di-Resume manual di dashboard Supabase.

### OTP WhatsApp saat login (bertahap, sakelar `OTP_ENABLED` di config.js, bawaan `false`)
Daftar tetap tanpa OTP; hanya login yang meminta kode. Butuh layanan pengirim WhatsApp (contoh: Fonnte) yang berbayar/berkuota.
1. Jalankan `update-v3.7.sql`.
2. Di Supabase > Edge Functions buat `otp-request` dan `otp-verify` (isi dari folder `edge-functions/`), lalu isi Secrets: `FONNTE_TOKEN`, `OTP_PEPPER` (teks acak panjang).
3. Ubah `OTP_ENABLED: true`, coba login memakai nomor sendiri sampai kode WhatsApp masuk dan berhasil.
4. BARU SETELAH ITU jalankan `aktifkan-otp.sql` (mengacak kata sandi anggota; sebelumnya OTP bisa dilewati karena kata sandi dapat ditebak). Cara kembali ada di komentar file tersebut.

## v3.8
- **PDF/ebook** kembali seperti v3.6: popup berisi satu tombol "Buka ebook" (tanpa pembaca bawaan, tanpa tombol tab baru tambahan, tanpa "Simpan untuk offline"). PDF.js dan CSS pembacanya dihapus.
- **Audio:** popup hanya berisi pemutar (tanpa "Buka di tab baru" dan "Simpan untuk offline"). Audio dari tautan YouTube tetap diputar.
- **Tombol kembali (asli HP):** tidak pernah keluar dari Nawa. Fungsinya hanya: menutup popup, atau dari tab lain kembali ke tab utama menu itu (Pustaka: Audio/Galeri -> Ebook; Komunitas: Pesan Acara/Program -> User; Support: Visible/Laporan -> Dukungan). Di tab utama, Beranda, Jadwal, dan Profil, tombol kembali tidak melakukan apa-apa. Tidak ada SQL baru.

## v3.9
- **OTP WhatsApp langsung aktif:** `OTP_ENABLED: true` di config.js. Syarat: fungsi `otp-request` & `otp-verify` terpasang dan rahasia `FONNTE_TOKEN`, `OTP_PEPPER` terisi. Setelah login OTP terbukti berhasil, jalankan `aktifkan-otp.sql` agar OTP tidak bisa dilewati. Darurat: ubah ke `false` dan lihat komentar di aktifkan-otp.sql.
- **Tema** (Profil, kartu sendiri di bawah saklar Otomatis/Terang/Gelap; ketuk untuk memilih lewat popup): **Milky** (tampilan sekarang, bawaan) dan **Pastel** (hijau pastel sebelum v3.4). Pilihan tersimpan di HP masing-masing dan berlaku juga untuk mode gelap. CSS dipisah: `style.css` (Pastel/dasar), `milky.css` (hanya dimuat saat Milky), `fn.css` (fitur v3.6+). Warna bilah sistem Android dari manifest tetap abu-abu. Tidak ada SQL baru.

## v4.0
- **Akses Cepat:** pintasan Jadwal diganti **Qalbu** (https://uronly1one.github.io/qalbu/index.html) dan Pesan Acara diganti **Amtsilati** (https://uronly1one.github.io/amtsilati/). Tab Jadwal & Komunitas tetap ada di dock/menu.
- **Jendela aplikasi ala macOS:** ketuk Qalbu/Sinau -> jendela popup membesar dari kotak pintasan (animasi spring, hanya transform/opacity jadi ringan). Alamat tidak ditampilkan. Pojok kanan atas: ikon 2 panah = layar penuh (animasi spring), ketuk lagi untuk memperkecil; X atau ketuk luar jendela = tutup (menyusut balik ke kotak). Tombol kembali HP menutup/memperkecil jendela. Menghormati pengaturan "kurangi animasi".
- **Catatan:** jendela memakai iframe. Situs yang mengirim header `X-Frame-Options`/`frame-ancestors` akan menolak tampil. Untuk Sinau, minta partner mengizinkan `frame-ancestors https://uronly1one.github.io`. Jika tidak tampil dalam 7 detik muncul tombol kecil "Tidak tampil? Buka langsung". Daftar aplikasi ada di `APPS` dalam app.js. Tidak ada SQL baru.

## v4.1
- Pintasan **Sinau** diganti **Amtsilati** (https://uronly1one.github.io/amtsilati/), karena sinau.app menolak tampil di iframe. Cara kerja jendela sama seperti Qalbu. Tidak ada SQL baru.

## v4.2
- Akses Cepat: **Dukungan** diganti **Sukaku** (https://uronly1one.github.io/sukaku/). Urutan baru: Ebook, Audio, Galeri / Qalbu, Sukaku, Amtsilati. Dukungan tetap ada di dock Support. Tidak ada SQL baru.

## v4.3
- Menambah file `LICENSE` (hak cipta, dilarang menyalin/memakai ulang tanpa izin) dan keterangan hak cipta di baris atas `index.html` dan `app.js`. Tidak ada perubahan fitur atau tampilan. Tidak ada SQL baru.

## v4.4 (13 Des 2026)
- Tampilan versi kembali ke deret 4.x.
- Tema ke-3 "Noir" (hitam + hijau) di Profil → Tema.
- Dock bawah bergaya gelombang: lingkaran aktif bergeser dengan animasi pegas. Posisi dock dan header tidak berubah.

## v4.5 (16 Des 2026)
- Android: tombol Install / Cara Install langsung membuka Nawa di Google Play (bukan pasang PWA). iPhone tetap memakai petunjuk pasang manual; komputer tetap seperti semula.

## v4.6 (17 Des 2026)
- Tema Noir diganti palet merah anggur + mawar (referensi #240A12 #4A1020 #7A1F3D #A83D5A #D98A9B #4A3A40). Tanpa latar putih di mode terang maupun gelap. Tidak ada perubahan fitur lain.

## v4.7 (19 Des 2026)
- Ebook langsung terbuka saat bukunya diketuk (tanpa tombol "Buka ebook"): tautan Google Drive tampil layar penuh di dalam app, tautan lain dibuka langsung.
- "Kabar Jama'ah" dipindah permanen dari Beranda ke Komunitas; tab "Program" diganti nama "Buletin" (berisi Kabar Jama'ah dan Program).

## v4.8 (19 Des 2026)
- Ebook Drive: loader dilepas setelah 2,5 dtk walau Drive tidak memicu event load; tombol "Buka di Google Drive" muncul setelah 3 dtk sebagai cadangan.

## v4.9 (20 Des 2026)
- Ebook flipbook (AnyFlip, FlipHTML5, PubHTML5, Heyzine, Flipsnack) terbuka di jendela dalam Nawa, tanpa bilah browser/alamat.

## v5.0 (20 Des 2026)
- Flipbook: tombol "Buka di browser" dihapus.

## v5.1 (20 Des 2026)
- Beranda: "Akses Cepat" diganti widget **Movie** (carousel cover film, geser/ketuk, glow mengikuti warna cover). Admin menambah film (tautan + thumbnail dari galeri HP) lewat tombol + Film; disimpan di tabel pustaka (kategori movie), thumbnail di bucket media. 

## v5.2 (21 Des 2026)
- Beranda: tombol mengambang kanan bawah (di atas dock) berisi Qalbu, Sukaku, Amtsilati; menu naik ke atas saat diketuk. Widget Movie hanya untuk yang sudah login (tamu tidak melihatnya).

## v5.3 (21 Des 2026)
- Movie tampil untuk semua (tamu juga); menonton wajib login. Tamu hanya membaca cover lewat view `movie_cover` (jalankan `update-v5.3.sql`), tautan film tidak terbuka untuk tamu.

## v5.4 (21 Des 2026)
- Movie: jenis Film/Series. Series = satu cover dengan banyak episode (disimpan sebagai JSON di kolom url, judul 'Series'); user yang login melihat popup pilihan episode (grid angka). Tanpa SQL tambahan.

## v5.5 (21 Des 2026)
- Movie: semua pemutar (YouTube, Drive, mp4) memakai popup lebar 16:9 (pas kanan-kiri, tanpa zoom); animasi nyembul dari cover/tombol episode saat buka-tutup (juga popup episode); layar penuh otomatis landscape.

## v5.6 (21 Des 2026)
- Perbaikan: popup Movie/episode langsung menutup sendiri di HP (klik susulan dari ketukan cover mengenai overlay). Overlay mengabaikan sentuhan 450 ms pertama.

## v5.7 (21 Des 2026)
- Movie: wadah pemutar menyesuaikan rasio asli video (dari thumbnail Drive / metadata mp4, 1:2 s.d. 2,4:1) agar isi tidak terpotong/zoom.

## v5.8 (21 Des 2026)
- Movie Drive: wadah pemutar dibuat lebih tinggi (lebar x 9/16 + 60px) karena pemutar Drive menggambar video selebar wadah plus bilah atas; sebelumnya bagian bawah terpotong. Penyesuaian rasio otomatis (v5.7) dicabut untuk Drive.

## v5.9 (21 Des 2026)
- Movie Drive: tombol layar penuh buatan Nawa (pojok kiri atas pemutar). Di layar penuh, iframe Drive diperbesar 161% lalu diskalakan 0,62 sehingga bilah kontrol Drive (pause, seek, volume, dll.) tampil lebih kecil dan tidak menutupi film.

## v6.0 (21 Des 2026)
- Movie Drive: diputar langsung lewat pemutar video bawaan HP (drive.usercontent.google.com/download?...&confirm=t) agar tanpa kontrol/latar gelap Drive; bila gagal (galat, codec tidak didukung, >12 dtk tanpa metadata) otomatis kembali ke pemutar Drive di bingkai (v5.9).

## v6.1 (21 Des 2026)
- Movie: ketuk film/episode langsung layar penuh + landscape otomatis (overlay jadi elemen fullscreen); keluar layar penuh menutup pemutar; tombol layar penuh manual dihapus.

## v6.2 (22 Des 2026)
- Tata letak tablet/laptop (>=768px lebar & >=480px tinggi): menu bawah jadi bilah kiri (tombol panah melebarkan/menyempitkan, tersimpan), Beranda = sapaan + Movie lebar + dua panel (Agenda, Sholawat), halaman daftar = judul kiri + pencarian kanan + tab + rak kartu, Profil dua kolom. HP tidak berubah. Manifest orientation: natural.

## v6.3 (22 Des 2026)
- Tema baru "Circuit" (biru malam, efek kaca ala iOS; palet #0A0F1E #14264A #24508A #4C86C6 #9CC4E8 #EEF4FA). Terang = langit biru berkaca, gelap = biru malam dengan bokeh. Blur hanya di header, dock, popup, toast (ringan untuk HP kentang). Pilih lewat Profil > Tema.

## v6.4 (22 Des 2026)
- Menu tablet menyempit = ikon saja. Chat jama'ah di Komunitas (menggantikan tab User untuk anggota; admin tetap punya tab User): tablet = panel kanan permanen, HP = tab Chat. Gelembung hanya foto bulat; ketuk foto = info mini (foto, nama, tema). Realtime. SQL: update-v6.4.sql (tabel chat + RLS + realtime).

## v6.5 (22 Des 2026)
- Chat: judul ganda 'Chat' di HP dihapus (tab tetap); pesan otomatis hilang setelah 24 jam (policy select + trigger + pg_cron opsional, update-v6.5.sql; juga disaring di aplikasi). Dukungan: kata 'pengembang' (judul & narasi) bisa diketuk -> jendela mini portofolio https://uronly1one.github.io/esonstudio/.

## v6.6 (22 Des 2026)
- Dukungan: teks kembali normal; ikon hati di judul jadi tombol bulat yang membuka jendela mini portofolio.

## v6.7 (23 Des 2026)
- Qalbu, Sukaku, Amtsilati di jendela mini tidak lagi diblok notifikasi "Perlu internet" saat offline (memakai cache offline masing-masing aplikasi). Ebook & Eson Studio tetap perlu internet.

## v6.8 (23 Des 2026)
- Jadwal sholat sesuai lokasi: GPS HP (otomatis, tersimpan untuk offline), atau cari kota manual (Open-Meteo geocoding), atau kembali ke Pulau Bawean. Zona waktu mengikuti lokasi. Metode: Kemenag RI untuk Indonesia, Muslim World League di luar Indonesia; lintang tinggi memakai 1/7 malam. Kalender Hijriyah ikut waktu Maghrib lokasi. Popup tawaran lokasi muncul sekali.

## v6.9 (23 Des 2026)
- Tema ke-5 "Retrobit": hitam #161616, krem #e8d8c9, biru baja #4b607f, oranye #f3701e. Mode gelap dari referensi, mode terang krem hangat (improvisasi). Judul/angka besar memakai huruf titik ala papan LED (retrobit.woff, font buatan sendiri, ~2,5 KB). Pilih lewat Profil > Tema.

## v7.0 (23 Des 2026)
- Menu "Jadwal" jadi "Agenda": user login bisa menambah agenda sendiri (pribadi, hanya tampil untuk pembuatnya, termasuk di kartu Agenda Terdekat Beranda); agenda admin = umum, tampil untuk semua termasuk tamu. Nama pembuat di pojok kanan atas kartu. Butuh update-v7.0.sql (kolom user_id/pembuat/umum, RLS baru, trigger notifikasi hanya untuk agenda umum).

## v7.1 (23 Des 2026)
- Nama toko/web: "Nawa - Teman Ibadahmu" (judul tab, meta description, og, JSON-LD, noscript, manifest, privasi.html + penjelasan lokasi & agenda pribadi). Nama app tetap "Nawa". Tidak ada SQL.

## v7.2 (24 Des 2026)
- Adzan: Profil > Adzan. Saat Nawa terbuka: suara adzan (adzan.mp3 buatan sendiri; bila belum ada = nada lonceng lembut) + popup tepat waktu sesuai lokasi. Saat Nawa tertutup: notifikasi push "Waktu Dzuhur tiba" dari edge function adzan-tick (pg_cron tiap menit). Butuh: adzan-tick.ts (Edge Function) + update-v7.2-RAHASIA.sql (JANGAN diunggah ke GitHub). Letakkan adzan.mp3 di folder yang sama dengan index.html.

## v7.3 (24 Des 2026)
- Notifikasi (lonceng): pesan gagal kini spesifik (izin belum muncul/diblokir, layanan notifikasi HP tidak terjangkau, server gagal simpan); izin yang tidak dijawab tidak membuat tombol macet; "Coba Bunyi" memberi tahu bila izin belum aktif / arahkan cek setelan HP. Tidak ada SQL.

## v7.4 (25 Des 2026)
- Info Aplikasi (!) bergaya baru: ikon, nama, versi, info update, Developed by Eson Studio; tombol (?) di kiri atas membuka Bantuan (daftar fitur Nawa + Qalbu/Sukaku/Amtsilati) dan menutup popup info. Pemanasan diam-diam 3 app pendamping saat online (seminggu sekali) agar mode offlinenya tersimpan. Tidak ada SQL.

## v7.5 (25 Des 2026)
- Agenda: tombol "Isi otomatis" (kanan judul). Mengisi hari besar Islam (dihitung di HP, gratis) + saran acara sekitar lewat edge function agenda-ai (Tavily + Gemini, simpanan 30 hari per wilayah, batas kuota). Hasil otomatis hanya tampil di HP pemakai, tidak masuk database agenda.
- Bahasa: Profil > Bahasa. Indonesia (bawaan), English (lang-en.js, dimuat hanya bila dipilih), dan bahasa lain lewat widget Google Terjemahan.
- Butuh: update-v7.5.sql dan fungsi agenda-ai (agenda-ai.ts) dengan secret TAVILY_API_KEY dan GEMINI_API_KEY. Tanpa itu, tombol tetap jalan untuk hari besar Islam.

## v7.6 (26 Des 2026)
- Dihapus: fitur Pesan Acara dan Program (tab Komunitas kini Chat, User (admin), Buletin). Tabel database lama dibiarkan, tidak perlu SQL.
- YouTube Short (tautan /shorts/) di Buletin tampil vertikal 9:16 dan bisa diputar langsung. Postingan Short yang lama: hapus lalu posting ulang dengan tautan Short.
- Galeri: kolom foto menerima tautan foto (alamat gambar langsung / Google Drive) ATAU kode embed Instagram (atau tautan postingan Instagram). Instagram tampil lewat embed resmi.
- Tanpa SQL.

## v7.7 (26 Des 2026)
- Audio dari Google Drive diputar langsung di popup Nawa (pemutar bawaan); jika Drive menolak, otomatis memakai pemutar Drive di dalam popup. Tanpa SQL.

## v7.8 (26 Des 2026)
- Audio Google Drive: mencoba 3 alamat unduhan langsung agar tampil dengan pemutar bawaan yang simpel; pemutar Drive hanya cadangan terakhir. Tanpa SQL.

## v7.9 (26 Des 2026)
- Audio kembali diunggah dari HP langsung ke Supabase (bucket media, maks. 50 MB), tanpa tautan; pemutar bawaan. Pemutar khusus Google Drive dicabut. Audio lama berbasis tautan Drive tetap tampil sebagai tombol buka; unggah ulang agar diputar di Nawa. Tanpa SQL.
