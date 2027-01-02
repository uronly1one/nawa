/* Nawa — © 2026 Nawa App, seluruh hak dilindungi. Dilarang menyalin atau memakai ulang tanpa izin tertulis. */
(() => {
'use strict';
const C = window.NAWA_CONFIG;
const sb = supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY, { auth: { persistSession: true, autoRefreshToken: true, flowType: 'pkce', detectSessionInUrl: true } });
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const CHANGELOG = window.NAWA_CHANGELOG || [];

/* ---------- Ikon ---------- */
const I = {
  send: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>',
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  book: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3c2 .6 3.5 2.4 3.5 5.7"/>',
  heart: '<path d="M12 20s-8-4.9-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.1 12 20 12 20z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.01"/>',
  spark: '<path d="M11 3l1.9 5.6L18.5 10.5 12.9 12.4 11 18l-1.9-5.6L3.5 10.5l5.6-1.9z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9S9.4 5.7 12 3z"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.2 1-1.2 1.8M12 16.8v.01"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  download: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  bag: '<path d="M6 8h12l1 12H5z"/><path d="M9 8a3 3 0 016 0"/>',
  tag: '<path d="M3 12V4a1 1 0 011-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.4"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16v4M17 18h4"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5"/><path d="M22 9v6"/>',
  max: '<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/>',
  restore: '<path d="M20 10h-6V4M4 14h6v6M14 10l7-7M3 21l7-7"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  palette: '<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 1.6-2.1-.4-1 .2-1.9 1.3-1.9H17a4 4 0 0 0 4-4c0-5-4-10-9-10z"/><circle cx="7.5" cy="11.5" r="1"/><circle cx="10" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
  beads: '<circle cx="12" cy="5" r="1.6"/><circle cx="17.6" cy="7.3" r="1.6"/><circle cx="19.4" cy="12.8" r="1.6"/><circle cx="16.3" cy="17.4" r="1.6"/><circle cx="7.7" cy="17.4" r="1.6"/><circle cx="4.6" cy="12.8" r="1.6"/><circle cx="6.4" cy="7.3" r="1.6"/><path d="M12 19v3"/>',
  coin: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/>',
  music: '<path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-8 9"/>',
  file: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  logout: '<path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13" r="3.5"/>',
  bell: '<path d="M6 17v-6a6 6 0 0 1 12 0v6l2 2H4z"/><path d="M10 21a2 2 0 0 0 4 0"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>',
  comment: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'
};
const ic = (n, s = 22) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || ''}</svg>`;

/* ---------- Anti-blok teks ---------- */
const inField = t => t && t.closest && t.closest('input,textarea');
document.addEventListener('contextmenu', e => { if (!inField(e.target)) e.preventDefault(); });
document.addEventListener('selectstart', e => { if (!inField(e.target)) e.preventDefault(); });
document.addEventListener('dragstart', e => e.preventDefault());
document.addEventListener('copy', e => { if (!inField(e.target)) e.preventDefault(); });

/* ---------- State ---------- */
const S = { user: null, profile: null, admin: false, wadmin: null, wsub: null, route: 'beranda', arg: null };
const cache = {}; const ROWS = {}; const modals = [];
const DEF = { pustaka: 'ebook', komunitas: 'chat', dukung: 'dukungan' };
const isWide = () => matchMedia('(min-width:768px) and (min-height:480px)').matches;
// Tautan lama (notifikasi/riwayat) diarahkan ke letak baru
const LEG = { 'pustaka:teks': ['pustaka', 'ebook'], 'komunitas:galeri': ['pustaka', 'galeri'], 'dukung:program': ['komunitas', 'program'], 'dukung:donasi': ['dukung', 'dukungan'] };
const ORDER = ['beranda', 'jadwal', 'pustaka', 'komunitas', 'dukung', 'profil'];
const NAV = [['beranda', 'Beranda', 'home'], ['jadwal', 'Agenda', 'calendar'], ['drawer', 'Menu', ''], ['komunitas', 'Komunitas', 'users'], ['dukung', 'Support', 'heart']];
const app = $('#app');

/* ---------- Offline: simpan data terakhir di HP ---------- */
const LSK = 'nawa_c_', ME = 'nawa_me';
const PERSIST = ['pengumuman', 'agenda', 'pustaka', 'kelompok', 'galeri', 'donasi', 'laporan'];
const lsRead = k => { try { return JSON.parse(localStorage.getItem(LSK + k)); } catch { return null; } };
const lsSave = (k, v) => { try { localStorage.setItem(LSK + k, JSON.stringify(v)); } catch { } };
const lsMe = () => { try { return JSON.parse(localStorage.getItem(ME)); } catch { return null; } };
// Hapus data khusus anggota dari HP (saat keluar); kabar & agenda bersifat umum
function lsWipe() { try { Object.keys(localStorage).filter(k => k.startsWith(LSK) && k.slice(LSK.length) !== 'pengumuman').forEach(k => localStorage.removeItem(k)); localStorage.removeItem(ME); } catch { } }
let OFF = !navigator.onLine;
const OFFB = document.createElement('div'); OFFB.className = 'offb'; OFFB.innerHTML = '<span></span>Offline · menampilkan data terakhir';
const isNet = e => !navigator.onLine || /Failed to fetch|NetworkError|Load failed|network/i.test((e && e.message) || String(e || ''));
function setOff(v) { OFF = !!v; OFFB.classList.toggle('on', OFF); }
const needNet = () => { if (navigator.onLine) return false; toast('Perlu internet untuk ini'); return true; };

/* ---------- Tema ---------- */
const TONES = {
  milky: { n: 'Milky', d: 'Putih keabuan lembut dengan tampilan timbul (soft UI).', sw: ['#e3e4e8', '#d4d6db', '#25272b'], bar: ['#e3e4e8', '#2b2e33'] },
  pastel: { n: 'Pastel', d: 'Hijau pastel segar dengan kartu putih bersih.', sw: ['#f3f7f4', '#ffffff', '#0f7a4f'], bar: ['#f3f7f4', '#0e1511'] },
  noir: { n: 'Noir', d: 'Merah anggur pekat berpadu mawar lembut.', sw: ['#240a12', '#a8243f', '#d98a9b'], bar: ['#3a0f1b', '#3a0f1b'] },
  retrobit: { n: 'Retrobit', d: 'Hitam, krem, biru baja, dan oranye dengan huruf titik ala papan LED.', sw: ['#161616', '#4b607f', '#f3701e'], bar: ['#1c1c1c', '#161616'] },
  circuit: { n: 'Circuit', d: 'Biru malam berefek kaca bening, tenang dan modern.', sw: ['#0a0f1e', '#24508a', '#9cc4e8'], bar: ['#9cc4e8', '#0a0f1e'] }
};
const getTone = () => { try { const t = localStorage.getItem('nawa_tone'); return t === 'pastel' || t === 'noir' || t === 'circuit' || t === 'retrobit' ? t : 'milky'; } catch { return 'milky'; } };
function applyTheme() {
  const t = localStorage.getItem('nawa_theme') || 'auto', tone = getTone();
  if (t === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', t);
  document.documentElement.dataset.tone = tone;
  const css = document.getElementById('tonecss'); if (css) css.media = tone === 'milky' ? 'all' : 'not all';
  const dark = t === 'dark' || (t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  $('meta[name=theme-color]').content = TONES[tone].bar[dark ? 1 : 0];
}
function tonePicker() {
  const cur = getTone();
  const m = modal(`<h3>Pilih Tema</h3><div class="tpick">${Object.entries(TONES).map(([k, t]) => `<button class="tcard${k === cur ? ' on' : ''}" data-t="${k}"><span class="tsw">${t.sw.map(c => `<i style="background:${c}"></i>`).join('')}</span><b>${t.n}</b><small>${t.d}</small>${k === cur ? `<span class="tck">${ic('check', 16)}</span>` : ''}</button>`).join('')}</div>`);
  $('.tpick', m.el).onclick = e => {
    const b = e.target.closest('.tcard'); if (!b) return;
    if (b.dataset.t !== cur) { try { localStorage.setItem('nawa_tone', b.dataset.t); } catch { } applyTheme(); if (S.route === 'profil') go('profil', undefined, true); toast('Tema ' + TONES[b.dataset.t].n); }
    m.close();
  };
}
applyTheme();
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);

/* ---------- Util ---------- */
function toast(m) {
  $$('.toast').forEach(t => t.remove());
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = m; document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add('on'));
  setTimeout(() => { t.classList.remove('on'); setTimeout(() => t.remove(), 300); }, Math.max(2600, Math.min(7000, m.length * 70)));
}
function modal(html, { close = true } = {}) {
  const o = document.createElement('div'); o.className = 'ov';
  o.innerHTML = `<div class="md" role="dialog">${close ? `<button class="x" aria-label="Tutup">${ic('x', 20)}</button>` : ''}${html}</div>`;
  document.body.appendChild(o);
  requestAnimationFrame(() => requestAnimationFrame(() => o.classList.add('on')));
  const entry = { close: () => end(), dismissable: close };
  modals.push(entry);
  const end = () => { const i = modals.indexOf(entry); if (i >= 0) modals.splice(i, 1); o.classList.remove('on'); setTimeout(() => o.remove(), 240); };
  if (close) { o.addEventListener('click', e => { if (e.target === o) end(); }); $('.x', o).onclick = end; }
  return { el: o, close: end, entry };
}
function confirmBox(text, ok, label = 'Hapus') {
  const m = modal(`<h3>${esc(text)}</h3><button class="btn dng" id="cy">${label}</button><button class="btn ghost" id="cn">Batal</button>`);
  $('#cn', m.el).onclick = m.close; $('#cy', m.el).onclick = () => { m.close(); ok(); };
}
const normWa = v => { let d = String(v).replace(/\D/g, ''); if (d.startsWith('0')) d = '62' + d.slice(1); else if (d.startsWith('8')) d = '62' + d; return d; };
const showWa = w => w ? '0' + w.replace(/^62/, '') : '';
const ident = p => (p && p.wa) ? showWa(p.wa) : ((p && p.email) || '');
const pw = wa => 'nawa' + wa + 'tb';
const sbar = ph => `<div class="sb">${ic('search', 18)}<input id="q" type="search" placeholder="${ph}" autocomplete="off" enterkeyhint="search"></div>`;
const qv = () => ($('#q')?.value || '').trim().toLowerCase();
const hit = (vals, q) => !q || vals.some(v => String(v || '').toLowerCase().includes(q));
const fmtDate = d => d ? new Date(d + 'T00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '';
const first = n => (n || '').trim().split(/\s+/)[0] || '';
function msg(e) {
  const m = (e && (e.message || e.error_description)) || String(e);
  if (/Invalid login/i.test(m)) return 'Akun dengan nomor ini tidak ditemukan. Silakan masuk dengan Google';
  if (/already registered|already been registered/i.test(m)) return 'Akun sudah terdaftar, silakan login!';
  if (/profiles_wa_key|duplicate key/i.test(m)) return 'Akun sudah terdaftar, silakan login!';
  if (/not confirmed/i.test(m)) return 'Akun belum aktif. Matikan "Confirm email" di Supabase';
  const bh = m.match(/batas_harian:(\d+)/); if (bh) return `Batas kirim hari ini (maks ${bh[1]}) sudah tercapai. Coba lagi besok`;
  if (/terlalu_banyak/.test(m)) return 'Terlalu banyak percobaan. Coba lagi 15 menit lagi';
  if (/Failed to fetch|NetworkError/i.test(m)) return 'Tidak ada koneksi internet';
  return m;
}
function stagger(el) { $$('.stg', el).forEach(p => [...p.children].slice(0, 10).forEach((c, i) => c.style.setProperty('--i', i))); }
const hideSplash = () => {
  const s = $('#splash'); if (!s || s._h) return; s._h = 1;
  const out = () => { if (s._o) return; s._o = 1; s.classList.add('off'); setTimeout(() => s.remove(), 600); };
  let t = null; window.__spGo = () => { clearTimeout(t); out(); };
  if (window.__spSkip) return out();
  t = setTimeout(out, Math.max(0, (window.__spTotal || 1400) - performance.now()));
};

/* ---------- Install ---------- */
let dip = null;
const UA = navigator.userAgent;
const IOS = /iphone|ipad|ipod/i.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const MOBILE_FF = /firefox/i.test(UA) && /android/i.test(UA);
const ANDROID = /android/i.test(UA);
// Android: tombol Install langsung membuka Nawa di Google Play (bukan memasang PWA). iPhone & komputer tetap seperti semula.
const PLAY_URL = 'https://play.google.com/store/apps/details?id=io.github.uronly1one.nawa';
const goPlay = () => { location.href = PLAY_URL; };
const INAPP = /FBAN|FBAV|FB_IAB|Instagram|Line\/|MicroMessenger|TikTok|musical_ly|Snapchat|WhatsApp|; wv\)/i.test(UA);
try { localStorage.removeItem('nawa_installed'); } catch { }   // catatan lama yang bikin popup tak muncul
const standalone = () => matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: minimal-ui)').matches || matchMedia('(display-mode: fullscreen)').matches || navigator.standalone === true;
const lsGet = k => { try { return localStorage.getItem(k); } catch { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch { } };
const ssGet = k => { try { return sessionStorage.getItem(k); } catch { return null; } };
const ssSet = (k, v) => { try { sessionStorage.setItem(k, v); } catch { } };

const T_PROMPT = 'Pasang di layar utama HP agar lebih mudah dibuka, seperti aplikasi biasa.';
addEventListener('beforeinstallprompt', e => {
  e.preventDefault(); if (ANDROID) return; dip = e;   // Android: tidak memakai pasang-PWA, diarahkan ke Google Play
  const t = $('#isheet small'); if (t) t.textContent = T_PROMPT;     // popup petunjuk sudah tampil: ubah jadi tombol install asli
  else setTimeout(() => installSheet('prompt'), 1500);
});
addEventListener('appinstalled', () => {
  dip = null; hideSheet();
  $$('#inst,[data-a="install"]').forEach(x => x.remove());
});

// Popup Instal: muncul di browser (bukan di aplikasi yang sudah terpasang), hilang setelah terpasang
function hideSheet() { const e = $('#isheet'); document.body.classList.remove('hasinst'); if (!e) return; e.classList.remove('on'); setTimeout(() => e.remove(), 400); }
function installSheet(kind) {
  if (standalone() || $('#isheet')) return;
  const prompt = kind === 'prompt' && dip;
  const e = document.createElement('div'); e.id = 'isheet'; e.className = 'isheet';
  const msg = ANDROID ? 'Pasang Nawa dari Google Play agar lebih mudah dibuka dan selalu terbaru.' : prompt ? T_PROMPT : INAPP ? 'Link ini terbuka di dalam aplikasi lain. Ketuk tombol di bawah untuk melihat cara membukanya di Chrome.' : 'Ketuk tombol di bawah untuk melihat cara memasangnya di layar utama HP.';
  e.innerHTML = `<img src="tile.png" alt=""><div class="tx"><b>Pasang Aplikasi Nawa</b><small>${msg}</small></div>
    <div class="acts"><button class="btn" id="is-go">${ANDROID ? 'Buka di Google Play' : 'Install Aplikasi'}</button></div>`;
  document.body.appendChild(e); document.body.classList.add('hasinst');
  requestAnimationFrame(() => requestAnimationFrame(() => e.classList.add('on')));
  $('#is-go', e).onclick = async () => {
    if (ANDROID) return goPlay();
    if (dip) {
      const d = dip; dip = null;
      try { d.prompt(); const r = await d.userChoice; if (r.outcome === 'accepted') hideSheet(); } catch { }
    } else installHelp();
  };
}
// Peramban yang tidak punya tombol instal otomatis (iPhone/iPad, Firefox Android): tampilkan petunjuk
addEventListener('load', () => {
  if (standalone() || !(IOS || ANDROID)) return;
  // iPhone, Firefox, dan browser mini: langsung. Chrome: tunggu sinyal install ±3 detik, bila tak datang tampilkan petunjuk.
  setTimeout(() => { if (!dip) installSheet('manual'); }, (IOS || MOBILE_FF || INAPP) ? 2200 : 3000);
});

function installHelp() {
  if (ANDROID && !standalone()) return goPlay();
  const steps = IOS
    ? '<div><b>iPhone / iPad (Safari)</b><ol><li>Ketuk tombol Bagikan (kotak dengan panah ke atas) di bagian bawah layar</li><li>Geser ke bawah, pilih "Tambah ke Layar Utama"</li><li>Ketuk Tambah</li></ol><small style="margin-top:8px">Jika bukan Safari, buka dulu link aplikasi ini di Safari.</small></div>'
    : '<div><b>Android</b><ol><li>Ketuk menu ⋮ (tiga titik) di pojok kanan atas browser</li><li>Pilih "Instal aplikasi" atau "Tambahkan ke layar utama"</li><li>Ketuk Instal</li></ol></div>';
  const inapp = INAPP ? '<div><b>Buka di Chrome dulu</b><ol><li>Ketuk menu ⋮ (tiga titik) di pojok layar</li><li>Pilih "Buka di Chrome" atau "Buka di browser"</li><li>Setelah terbuka, ketuk Install Aplikasi</li></ol></div>' : '';
  const m = modal(`<h3>Cara Install Aplikasi</h3>${standalone() ? '<p>Aplikasi sudah terpasang di perangkat ini.</p>' : `
    ${dip ? '<button class="btn" id="do-inst">Install Aplikasi</button>' : ''}
    <div class="steps">${inapp}${steps}</div><small class="mu" style="display:block;margin-top:10px">Sudah terpasang? Buka Nawa dari ikon di layar utama HP.</small>`}`);
  const b = $('#do-inst', m.el);
  if (b) b.onclick = async () => { const d = dip; dip = null; m.close(); try { d.prompt(); await d.userChoice; } catch { } };
}
function infoVersi() {
  const c = CHANGELOG[0]; if (!c) return;
  const ver = (window.NAWA_CONFIG || {}).VERSION || c.v;
  const m = modal(`<button class="qb" aria-label="Bantuan">${ic('help', 20)}</button><div class="inf">
    <img class="iai" src="icon-192.png" alt="" width="72" height="72">
    <h3>Nawa</h3><p class="iv">v.${esc(ver)}</p>
    <div class="cl">
    ${c.add?.length ? `<h4>Ditambahkan</h4><ul>${c.add.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
    ${c.fix?.length ? `<h4>Diperbaiki</h4><ul>${c.fix.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>
    <p class="idv">Developed by Eson Studio</p></div>`);
  $('.qb', m.el).onclick = () => { m.close(); bantuan(); };   // popup info otomatis tertutup saat bantuan dibuka
}
const HELP = [
  ['Nawa', [
    'Beranda: kartu yang bergeser (Agenda Terdekat, Jadwal Sholat, Kalender Hijriyah, Penghitung Sholawat), banner, kabar berjalan, dan Movie.',
    'Jadwal sholat mengikuti lokasi HP (GPS) atau kota pilihanmu. Ketuk ikon lokasi di kartu Jadwal Sholat.',
    'Adzan dan notifikasi waktu sholat: Profil > Adzan.',
    'Agenda: lihat agenda dari admin, dan catat agenda pribadimu sendiri (hanya kamu yang melihatnya). Tombol "Isi otomatis" menambahkan hari besar Islam dan saran acara di sekitarmu.',
    'Pustaka: Ebook, Audio, dan Galeri.',
    'Komunitas: Chat (pesan hilang otomatis setelah 24 jam) dan Buletin (kabar, foto, dan video dari admin).',
    'Support: Dukungan, Visible, dan Laporan kegiatan.',
    'Profil: pilih mode Otomatis/Terang/Gelap, 5 tema (Pastel, Milky, Noir, Circuit, Retrobit), dan bahasa.',
    'Ikon lonceng di Beranda mengaktifkan notifikasi. Nawa bisa dibuka tanpa internet, dan tampil rapi di tablet atau laptop.'
  ]],
  ['Qalbu', [
    'Pendamping ibadah: mutaba\'ah harian dan Ramadhan, Al-Qur\'an per halaman (bisa diunduh untuk offline), Tahlil, Istighosah, dan doa.',
    'Tanggal Hijriah dan progres bacaan tersimpan otomatis.'
  ]],
  ['Sukaku', [
    'Pencatat tugas harian dan bulanan dengan pengingat.',
    'Kalender bisa diganti Masehi atau Hijriyah. Bisa dipakai tanpa internet.'
  ]],
  ['Amtsilati', [
    'Belajar kitab kuning dengan metode Amtsilati: Rumus Qoidah, Jilid 1 dan 2, Tatimmah, dan Shorfiyah.',
    'Ada tombol untuk bertanya kepada Ustadz lewat WhatsApp.'
  ]],
  ['Bobo Store', [
    'Toko online untuk kebutuhan sehari-hari. Perlu internet untuk membukanya.'
  ]],
  ['HISABI', [
    'Pembukuan keuangan organisasi HISABI: bayar iuran bulanan dan donasi lewat Midtrans, lihat saldo dan pembukuan. Buka lewat tombol galaksi di tengah menu. Perlu internet.'
  ]],
  ['Cara membuka Qalbu, Sukaku, Amtsilati, dan Bobo Store', [
    'Di Beranda, ketuk tombol bulat di kanan bawah (di atas menu), lalu pilih app-nya. App terbuka di jendela kecil dan bisa diperbesar.'
  ]]
];
function bantuan() {
  modal(`<h3>Bantuan</h3><div class="tutv"><video controls playsinline preload="none" poster="tutorial.jpg" src="tutorial.mp4"></video><p class="mu">Video panduan memakai Nawa (±1,5 menit)</p></div><div class="hlp">${HELP.map(([t, l]) => `<h4>${esc(t)}</h4><ul>${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join('')}</div>`);
}

/* =====================================================================
   AUTH
   ===================================================================== */
let PENDING = null, authRef = null;
const LOCKED = ['jadwal', 'pustaka', 'komunitas', 'profil'];   // Beranda dan Support terbuka untuk tamu
function needLogin(target) { PENDING = target || null; authModal('start'); }
function closeAuth() { if (authRef) { authRef.close(); authRef = null; } }
function guestMode() { S.user = null; S.profile = null; S.admin = false; S.wadmin = null; S.wsub = null; try { localStorage.removeItem('nawa_pend'); } catch { } stopPresence(); window.LANTUN && LANTUN.stop(); shell(); }

// Masuk hanya dengan akun Google (tanpa daftar).
function authModal(mode = 'start') {
  if (!authRef || !modals.includes(authRef.entry)) authRef = modal('<div id="authbody"></div>');
  const body = $('#authbody', authRef.el);
  body.innerHTML = `<h3>Masuk ke Nawa</h3>
    <p class="mu" style="margin-bottom:16px">Cukup satu ketukan dengan akun Google. Tanpa daftar dan tanpa kata sandi.</p>
    <button class="btn gbtn" id="gg"><span class="gmk">G</span>Lanjutkan dengan Google</button>
    <p class="mu agr">Dengan melanjutkan, kamu menyetujui <button type="button" class="pl" data-pp>Kebijakan</button> <button type="button" class="pl" data-pp>Privasi</button> Nawa</p>
    <div class="mfoot">${standalone() ? '<span></span>' : `<button class="rb" id="inst" aria-label="Cara install">${ic('download', 20)}</button>`}<button class="rb" id="adm" aria-label="Login admin">${ic('shield', 20)}</button></div>`;
  $$('[data-pp]', body).forEach(b => b.onclick = privacyPop);
  if ($('#inst', body)) $('#inst', body).onclick = installHelp;
  $('#adm', body).onclick = adminLogin;
  $('#gg', body).onclick = async e => {
    if (needNet()) return;
    const b = e.currentTarget; b.disabled = true;
    try {
      if (PENDING) localStorage.setItem('nawa_pend', JSON.stringify(PENDING));
      const { data, error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname, queryParams: { prompt: 'select_account' }, skipBrowserRedirect: true } });
      if (error) throw error;
      // Laptop/PC di browser: pilih akun di jendela mini. HP dan aplikasi terpasang: halaman penuh (jendela mini tidak didukung)
      const mini = matchMedia('(pointer:fine)').matches && !standalone() && innerWidth >= 700;
      let w = null;
      if (mini) {
        try { localStorage.setItem('nawa_gpop', String(Date.now())); } catch { }
        const W = 480, H = 640, L = Math.max(0, Math.round(screenX + (outerWidth - W) / 2)), T = Math.max(0, Math.round(screenY + (outerHeight - H) / 2));
        try { w = window.open(data.url, 'nawa-google', `popup=yes,width=${W},height=${H},left=${L},top=${T},resizable=yes,scrollbars=yes`); } catch { }
      }
      if (!w) { try { localStorage.removeItem('nawa_gpop'); } catch { } location.assign(data.url); return; }
      gWait(w, b);
    } catch (err) { toast(msg(err)); b.disabled = false; }
  };
}
// Menunggu jendela mini Google selesai (sinyal: storage 'nawa_gdone' dari jendela mini; cadangan: cek sesi saat jendela utama kembali difokuskan)
let gStop = null;
function gWait(w, b) {
  if (gStop) gStop();
  let done = false;
  const fin = async () => {
    if (done) return; done = true; gStop = null;
    removeEventListener('storage', onSt); removeEventListener('focus', onFocus); clearTimeout(tm);
    try { w.close(); } catch { }
    await enter(); if (S.user) closeAuth();
  };
  const onSt = ev => { if (ev.key === 'nawa_gdone') fin(); };
  const onFocus = async () => {
    let ses = null; try { ({ data: { session: ses } } = await sb.auth.getSession()); } catch { }
    if (ses) fin();
  };
  const tm = setTimeout(() => { done = true; removeEventListener('storage', onSt); removeEventListener('focus', onFocus); gStop = null; }, 300000);
  gStop = () => { done = true; removeEventListener('storage', onSt); removeEventListener('focus', onFocus); clearTimeout(tm); gStop = null; };
  addEventListener('storage', onSt); addEventListener('focus', onFocus);
  if (b) b.disabled = false;
}
/* ---------- Aplikasi lain (Qalbu, Sukaku, Amtsilati) dalam jendela popup ala macOS ---------- */
const APPS = {
  task: { off: 1, need: 1, n: 'Task', u: 'fitur/sukaku/index.html#task' },
  kalender: { off: 1, need: 1, n: 'Kalender', u: 'fitur/sukaku/index.html' },
  kitab: { off: 1, need: 1, n: 'Amtsilati', u: 'fitur/amtsilati/index.html' },
  lantun: { off: 1, need: 1, n: 'Lantun', u: 'fitur/lantun.html' },
  tasbih: { off: 1, need: 1, n: 'Tasbih', u: 'fitur/mini.html?tasbih' },
  zakat: { off: 1, need: 1, n: 'Zakat', u: 'fitur/zakat.html' },
  qalbu: { off: 1, n: 'Qalbu', u: 'https://uronly1one.github.io/qalbu/index.html' },
  sukaku: { off: 1, n: 'Sukaku', u: 'https://uronly1one.github.io/sukaku/' },
  amtsilati: { off: 1, n: 'Amtsilati', u: 'https://uronly1one.github.io/amtsilati/' },
  bobo: { need: 1, n: 'Bobo Store', u: 'fitur/bobo/index.html' },
  hisabi: { need: 1, full: 1, n: 'HISABI', u: 'fitur/hisabi/index.html' },
  eson: { n: 'Eson Studio', u: 'https://uronly1one.github.io/esonstudio/' }
};
function openApp(key, src, opt) {
  const A = APPS[key]; if (!A || $('.aw-ov')) return;
  if (A.need && !(S.user || S.admin)) { needLogin(null); return; }
  if (!(A.off && !(opt && opt.max)) && needNet()) return;   // app mini yang punya mode offline sendiri tidak diblok
  const direct = !!(opt && opt.max) || !!A.full;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, SPRING = 'cubic-bezier(.2,.95,.3,1.12)';
  const ov = document.createElement('div'); ov.className = 'aw-ov';
  ov.innerHTML = `<div class="aw" role="dialog" aria-label="${A.n}"><div class="awh"><b>${A.n}</b><span><button id="awm" aria-label="Layar penuh">${ic('max', 18)}</button><button id="awx" aria-label="Tutup">${ic('x', 18)}</button></span></div><div class="awb"><div class="awl"><i></i><i></i><i></i><button id="awo" hidden>Tidak tampil? Buka langsung</button></div></div></div>`;
  if (direct) ov.classList.add('max');
  if (A.full) ov.classList.add('own');   // punya header sendiri
  document.body.appendChild(ov);
  const w = $('.aw', ov), body = $('.awb', ov), loader = $('.awl', ov);
  // Animasi dari kotak a ke kotak b: hanya transform & opacity (ringan untuk HP kentang)
  const tf = (a, b) => `translate(${a.left + a.width / 2 - (b.left + b.width / 2)}px,${a.top + a.height / 2 - (b.top + b.height / 2)}px) scale(${Math.max(.05, a.width / b.width)},${Math.max(.05, a.height / b.height)})`;
  const play = (frames, ms, ease) => calm ? null : w.animate(frames, { duration: ms, easing: ease, fill: 'both' });
  ov.animate([{ opacity: 0 }, { opacity: 1 }], { duration: calm ? 0 : 280, easing: 'ease-out', fill: 'both' });
  const to = w.getBoundingClientRect(), from = src && src.isConnected ? src.getBoundingClientRect() : null;
  const opening = from
    ? play([{ transform: tf(from, to), opacity: .4 }, { transform: 'none', opacity: 1 }], 520, SPRING)
    : play([{ transform: 'scale(.86)', opacity: 0 }, { transform: 'none', opacity: 1 }], 420, SPRING);
  let loaded = false, closing = false, fb = 0;
  const loadFrame = () => {
    const f = document.createElement('iframe');
    f.title = A.n; f.setAttribute('allow', 'clipboard-write; fullscreen; camera; microphone; geolocation; autoplay; encrypted-media; picture-in-picture');
    f.allowFullscreen = true; f.referrerPolicy = 'no-referrer-when-downgrade';
    f.onload = () => { loaded = true; clearTimeout(fb); setTimeout(() => loader.classList.add('off'), 250); };
    f.src = A.u; body.appendChild(f);
    if (direct) {   // ebook: Drive kadang lama/tidak memicu 'load' -> loader dilepas lebih awal + tombol cadangan selalu tersedia
      setTimeout(() => loader.classList.add('off'), 2500);
      if (key !== 'ebook' || A.bt || A.nb) return; // hanya ebook Drive; app lain (HISABI dll) tanpa tombol ini. flipbook/movie: tanpa tombol cadangan
      setTimeout(() => { if (!ov.isConnected) return; const b = document.createElement('button'); b.className = 'awo2'; b.textContent = A.bt || 'Buka di Google Drive'; b.onclick = () => window.open(A.x || A.u, '_blank', 'noopener'); body.appendChild(b); }, 3000);
    }
    fb = setTimeout(() => { if (!loaded) { const b = $('#awo', ov); b.hidden = false; b.onclick = () => window.open(A.u, '_blank', 'noopener'); } }, 7000);
  };
  if (opening) setTimeout(loadFrame, 260); else loadFrame();
  const entry = { dismissable: true, close: () => (!direct && ov.classList.contains('max') ? toggle() : close()) };
  modals.push(entry);
  function toggle() {
    if (closing) return;
    const a = w.getBoundingClientRect(); ov.classList.toggle('max'); const b = w.getBoundingClientRect(), mx = ov.classList.contains('max');
    $('#awm', ov).innerHTML = ic(mx ? 'restore' : 'max', 18); $('#awm', ov).setAttribute('aria-label', mx ? 'Perkecil' : 'Layar penuh');
    play([{ transform: tf(a, b) }, { transform: 'none' }], 480, SPRING);
  }
  function close() {
    if (closing) return; closing = true; clearTimeout(fb);
    const i = modals.indexOf(entry); if (i >= 0) modals.splice(i, 1);
    const a = w.getBoundingClientRect(), t = src && src.isConnected ? src.getBoundingClientRect() : null;
    const fin = () => ov.remove();
    if (calm) return fin();
    ov.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: 'ease-in', fill: 'both' });
    const an = t ? w.animate([{ transform: 'none', opacity: 1 }, { transform: tf(t, a), opacity: .2 }], { duration: 340, easing: 'cubic-bezier(.5,0,.8,.45)', fill: 'both' })
                 : w.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(.88)', opacity: 0 }], { duration: 260, easing: 'ease-in', fill: 'both' });
    an.finished.then(fin).catch(fin);
  }
  $('#awx', ov).onclick = close; $('#awm', ov).onclick = toggle;
  ov.addEventListener('click', e => { if (e.target === ov) close(); });
}

// Ringkasan Kebijakan Privasi (popup mini) + tautan ke halaman lengkap
function privacyPop() {
  const m = modal(`<h3>Kebijakan Privasi</h3><div class="pvl">
    <p><b>Data yang disimpan.</b> Nama, email, dan foto profil dari akun Google-mu (atau nomor WhatsApp untuk akun lama), serta aktivitasmu di aplikasi (suka dan komentar), dan agenda pribadi yang kamu buat (hanya terlihat olehmu). Perangkat untuk notifikasi hanya bila kamu mengaktifkannya. Lokasi HP hanya dipakai bila kamu memilihnya untuk jadwal sholat dan tersimpan di HP-mu; bila kamu mengaktifkan notifikasi waktu sholat, lokasi dibulatkan (sekitar 11 km) dan disimpan di server untuk mengirim pengingat.</p>
    <p><b>Untuk apa.</b> Mengenali anggota lewat akun Google dan menjalankan fitur komunitas. Kata sandi Google-mu tidak pernah kami terima.</p>
    <p><b>Siapa yang melihat.</b> Nama dan foto tampil pada komentar. Admin dapat melihat nama, email atau nomor WhatsApp, foto, dan tanggal daftar. Data tidak dijual dan tidak dipakai untuk iklan.</p>
    <p><b>Layanan pihak ketiga.</b> Masuk lewat Google, penyimpanan data di Supabase. Konten dari YouTube, TikTok, Instagram, atau Google Drive dimuat dari situs masing-masing saat kamu membukanya.</p>
    <p><b>Hapus kapan saja.</b> Menu Profil → Hapus Akun menghapus akun beserta komentar dan sukamu secara permanen.</p></div>
    <a class="btn" href="privasi.html" target="_blank" rel="noopener">Baca selengkapnya</a>`);
  return m;
}
function adminLogin() {
  const m = modal(`<h3>Login Admin</h3><form><label class="fld"><span>Email</span><input name="e" type="email" required autocomplete="username"></label><label class="fld"><span>Password</span><input name="p" type="password" required autocomplete="current-password"></label><button class="btn">Masuk</button></form>`);
  $('form', m.el).onsubmit = async e => {
    e.preventDefault(); const b = $('.btn', m.el); b.disabled = true;
    const f = Object.fromEntries(new FormData(e.target));
    try {
      const { data, error } = await sb.auth.signInWithPassword({ email: f.e.trim(), password: f.p });
      if (error) throw error;
      const { data: a } = await sb.from('admins').select('user_id').eq('user_id', data.user.id).maybeSingle();
      if (!a) { await sb.auth.signOut(); throw new Error('Akun ini bukan admin'); }
      m.close(); await enter();
      if (S.user) closeAuth();
    } catch (err) { toast(msg(err)); b.disabled = false; }
  };
}


/* ---------- Masuk ke aplikasi (tamu atau anggota) ---------- */
async function enter() {
  let session = null;
  try { ({ data: { session } } = await sb.auth.getSession()); } catch { }
  if (!session) {
    // Tanpa internet: anggota yang pernah masuk tetap dikenali dari data tersimpan
    const me = !navigator.onLine && lsMe();
    if (me) {
      S.user = { id: me.id, email: me.email }; S.profile = me.profile; S.admin = !!me.admin; wSet(lsRead('wadm')); S.offMember = true; S.recover = true;
      setOff(true); shell(); hideSplash(); return;
    }
    guestMode(); hideSplash(); return;
  }
  S.user = session.user; S.offMember = false;
  let p, a;
  try {
    [p, a] = await Promise.all([
      sb.from('profiles').select('*').eq('id', S.user.id).maybeSingle(),
      sb.from('admins').select('user_id').eq('user_id', S.user.id).maybeSingle()
    ]);
  } catch (e) { p = { error: e }; a = {}; }
  const err = p.error || a.error;
  if (err) {
    // Gagal mengambil data akun (jaringan): pakai data tersimpan, jangan dikeluarkan dari akun
    const me = lsMe();
    if (me && me.id === S.user.id) { S.profile = me.profile; S.admin = !!me.admin; wSet(lsRead('wadm')); S.recover = true; if (isNet(err)) setOff(true); }
    else { S.user = null; S.recover = true; guestMode(); hideSplash(); toast(msg(err)); return; }
  } else {
    S.profile = p.data; S.admin = !!a.data; S.recover = false; setOff(false);
    if (!S.profile && !S.admin) {
      await sb.auth.signOut(); guestMode(); hideSplash();
      toast('Data akun tidak ditemukan'); return;
    }
    try { localStorage.setItem(ME, JSON.stringify({ id: S.user.id, email: S.user.email, profile: S.profile, admin: S.admin })); } catch { }
    await wilMe();
  }
  shell(); startPresence(); hideSplash(); shFlush();
  if (!PENDING) { try { const x = localStorage.getItem('nawa_pend'); if (x) { localStorage.removeItem('nawa_pend'); PENDING = JSON.parse(x); } } catch { } }
  if (PENDING) { const t = PENDING; PENDING = null; if (t.r && t.r !== 'beranda') go(t.r, t.arg); }
  if (!S.admin && S.profile && !S.profile.foto_url && !S.offMember && !OFF) gate();
  setTimeout(locFirst, 1500);
}

/* =====================================================================
   CANGKANG APLIKASI
   ===================================================================== */
function avatarHtml() {
  if (!S.user) return `<b>${ic('user', 18)}</b>`;
  if (S.profile?.foto_url) return `<img src="${esc(S.profile.foto_url)}" alt="" referrerpolicy="no-referrer">`;
  return `<b>${esc((S.profile?.nama || 'A')[0].toUpperCase())}</b>`;
}
const updAv = () => { const a = $('#b-prof'); if (a) a.innerHTML = avatarHtml(); };

function shell() {
  visStart();
  app.innerHTML = `
    <header class="top">
      <button class="ib" id="b-info" aria-label="Info aplikasi">${ic('info', 24)}</button>
      <h1>Nawa</h1>
      <button class="ib av" id="b-prof" aria-label="${S.user ? 'Profil' : 'Masuk'}">${avatarHtml()}</button>
    </header>
    <main id="main"></main>
    <nav class="bot"><button class="rtg" id="rtg" type="button" aria-label="Lebarkan menu"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button><i class="ind"></i>${NAV.map(([r, l, i]) => r === 'drawer' ? '<button class="orb" type="button" aria-label="Semua fitur"><i></i></button>' : `<button data-r="${r}">${ic(i, 23)}<span>${l}</span></button>`).join('')}</nav>`;
  $('#b-info').onclick = infoVersi;
  $('#b-prof').onclick = () => go('profil');
  $('.bot').onclick = e => { const b = e.target.closest('button'); if (b && b.classList.contains('orb')) { window.DRAWER && DRAWER.open(b); return; } if (b && b.dataset.r && b.dataset.r !== S.route) go(b.dataset.r); };
  { // Tablet/laptop: menu jadi bilah kiri; tombol panah melebarkan/menyempitkan (tersimpan)
    let p = null; try { p = localStorage.getItem('nawa_rail'); } catch { }
    const set = x => { app.classList.toggle('rx', x); const g = $('#rtg'); if (g) g.setAttribute('aria-label', x ? 'Ciutkan menu' : 'Lebarkan menu'); };
    set(p === null ? innerWidth >= 1100 : p === '1');
    $('#rtg').onclick = () => { const x = !app.classList.contains('rx'); set(x); try { localStorage.setItem('nawa_rail', x ? '1' : '0'); } catch { } };
  }
  $('#main').onclick = onAction;
  OFFB.classList.toggle('on', OFF);
  S.route = 'beranda';
  go('beranda', undefined, false, true);
}

function go(r, arg, still, fromPop) {
  const main = $('#main'); if (!main) return;
  if (LEG[r + ':' + arg]) [r, arg] = LEG[r + ':' + arg];
  if (!S.user && LOCKED.includes(r)) { needLogin({ r, arg }); return; }
  const prev = ORDER.indexOf(S.route), st = main.scrollTop;
  const was = S.route;
  S.route = r; S.arg = arg ?? (r === 'komunitas' ? (isWide() ? 'program' : 'chat') : DEF[r]) ?? null;
  $$('.bot button').forEach(b => b.classList.toggle('on', b.dataset.r === r));
  const ix = NAV.findIndex(n => n[0] === r), ind = $('.ind');
  if (ind) { ind.style.opacity = ix < 0 ? 0 : 1; ind.style.transform = `translateX(${Math.max(ix, 0) * 100}%)`; const L = ix === 0, R = ix === NAV.length - 1; ind.style.setProperty('--sx', L ? '12px' : R ? '-12px' : '0px'); ind.style.setProperty('--cl', L ? '8px' : '0px'); ind.style.setProperty('--cr', R ? '8px' : '0px'); }
  const v = document.createElement('div');
  v.className = 'view' + (still ? ' still' : ''); v.dataset.v = r;
  v.style.setProperty('--dx', (ORDER.indexOf(r) >= prev ? 14 : -14) + 'px');
  main.replaceChildren(OFFB, v);
  V[r](v); stagger(v);
  main.scrollTop = still ? st : 0;
}
const refresh = () => go(S.route, S.arg, true);

/* ---------- Data ---------- */
function load(t, cb) {
  if (!cache[t] && PERSIST.includes(t)) { const c = lsRead(t); if (Array.isArray(c)) cache[t] = c; }
  if (cache[t]) cb(cache[t]);
  sb.from(t).select('*').order('created_at', { ascending: false }).then(({ data, error }) => {
    if (error) { if (isNet(error)) setOff(true); if (!cache[t]) cb(null, error); return; }
    if (navigator.onLine) setOff(false);
    if (!cache[t] || JSON.stringify(cache[t]) !== JSON.stringify(data)) { cache[t] = data; if (PERSIST.includes(t)) lsSave(t, data); cb(data); }
  }, err => { if (isNet(err)) setOff(true); if (!cache[t]) cb(null, err); });
}
const SK = '<div class="sk"></div><div class="sk"></div><div class="sk"></div>';
function fill(el, tb, rows, err, render, empty) {
  if (err) { el.innerHTML = `<div class="empty">Gagal memuat.<br>${esc(msg(err))}</div>`; return; }
  rows.forEach(r => ROWS[tb + ':' + r.id] = r);
  el.innerHTML = rows.length ? rows.map(render).join('') : `<div class="empty">${empty}</div>`;
  stagger(el.parentElement || el);
  [...el.children].slice(0, 10).forEach((c, i) => c.style.setProperty('--i', i));
}
// Agenda: buatan admin = umum (tampil untuk semua); buatan user = pribadi (hanya tampil untuk pembuatnya)
const agMine = r => !!(S.user && r.user_id && r.user_id === S.user.id);
const agVisible = rows => rows ? rows.filter(r => agMine(r) || ((r.umum || !r.user_id) && wOk(r))) : rows;
const agCan = r => S.admin ? (r.umum || !r.user_id || agMine(r)) : S.wadmin ? ((r.umum && r.wilayah_id === S.wadmin.id) || (agMine(r) && !r.umum)) : agMine(r) && !r.umum;
const wCan = (tb, r) => S.admin || (!!S.wadmin && (tb === 'pengumuman' || tb === 'posts') && r && r.wilayah_id === S.wadmin.id);
const admBtns = (tb, r) => (tb === 'agenda' ? agCan(r) : wCan(tb, r)) ? `<div class="adm"><button data-a="ed:${tb}:${r.id}" aria-label="Ubah">${ic('edit', 18)}</button><button class="dl" data-a="del:${tb}:${r.id}" aria-label="Hapus">${ic('trash', 18)}</button></div>` : '';
const fab = tb => (S.admin || (S.wadmin && tb === 'pengumuman') || (tb === 'agenda' && S.user)) ? `<button class="fab" data-a="add:${tb}" aria-label="Tambah">${ic('plus', 26)}</button>` : '';
const head = (t, s) => `<div class="head"><h2>${t}</h2><p>${s}</p></div>`;
const seg = (opts, cur) => `<div class="seg">${opts.map(([k, l]) => `<button data-a="arg:${k}" class="${k === cur ? 'on' : ''}">${l}</button>`).join('')}</div>`;

/* ---------- Konfigurasi form admin ---------- */
const T = {
  pengumuman: { label: 'Kabar', fields: [{ k: 'isi', l: 'Isi pengumuman', t: 'textarea', req: 1 }] },
  agenda: { label: 'Agenda', fields: [
    { k: 'judul', l: 'Nama kegiatan', req: 1 }, { k: 'jenis', l: 'Jenis', t: 'select', o: ['rutin', 'tahunan', 'khusus'] },
    { k: 'hari', l: 'Hari (untuk rutinan, mis. Malam Jumat)' }, { k: 'tanggal', l: 'Tanggal (untuk acara tertentu)', t: 'date' },
    { k: 'waktu', l: 'Jam' }, { k: 'lokasi', l: 'Lokasi' }, { k: 'keterangan', l: 'Keterangan', t: 'textarea' }] },
  pustaka: { label: 'Pustaka', fields: [
    { k: 'judul', l: 'Judul', req: 1 }, { k: 'kategori', l: 'Kategori', t: 'select', o: ['ebook', 'audio'] },
    { k: 'isi', l: 'Teks bacaan (mis. teks sholawat, boleh kosong bila ada tautan)', t: 'textarea' }, { k: 'url', l: 'Tautan ebook (PDF), dari situs mana saja', t: 'link' }] },
  audio: { label: 'Audio', fields: [{ k: 'judul', l: 'Judul', req: 1 }, { k: 'url', l: 'File audio dari HP (mp3, m4a, dll. maks. 50 MB)', t: 'audiofile' }] },
  kelompok: { label: 'Kelompok', fields: [{ k: 'nama', l: 'Nama kelompok', req: 1 }, { k: 'info', l: 'Info', t: 'textarea' }, { k: 'kontak', l: 'Kontak' }] },
  galeri: { label: 'Foto', fields: [{ k: 'judul', l: 'Keterangan' }, { k: 'foto_url', l: 'Tautan foto, atau kode embed Instagram', t: 'linkig', img: 1, req: 1 }] },
  donasi: { label: 'Kanal Infaq', fields: [{ k: 'nama_kanal', l: 'Nama kanal (mis. BRI, DANA)', req: 1 }, { k: 'nomor', l: 'Nomor rekening / HP' }, { k: 'atas_nama', l: 'Atas nama' }, { k: 'keterangan', l: 'Keterangan', t: 'textarea' }] },
  laporan: { label: 'Laporan', fields: [{ k: 'judul', l: 'Judul', req: 1 }, { k: 'tanggal', l: 'Tanggal', t: 'date' }, { k: 'isi', l: 'Isi laporan', t: 'textarea' }] }
};
const myName = () => S.admin ? 'Administrator' : S.wadmin ? ('Admin ' + String(S.wadmin.nama || '').split(',')[0]) : (S.profile?.nama || '');
function fld(f, v = '') {
  const r = f.req ? 'required' : '';
  if (f.t === 'audiofile') return `<label class="fld"><span>${f.l}</span><input type="file" name="${f.k}__file" accept="audio/*,.mp3,.m4a,.aac,.ogg,.wav,.opus" ${v ? '' : 'required'}>${v ? '<small class="mu">Kosongkan bila tidak ingin mengganti file.</small>' : ''}</label>`;
  if (f.t === 'textarea') return `<label class="fld"><span>${f.l}</span><textarea name="${f.k}" rows="4" ${r}>${esc(v)}</textarea></label>`;
  if (f.t === 'select') return `<label class="fld"><span>${f.l}</span><select name="${f.k}">${f.o.map(o => `<option ${o === v ? 'selected' : ''}>${o}</option>`).join('')}</select></label>`;
  if (f.t === 'linkig') return `<label class="fld"><span>${f.l}</span><textarea name="${f.k}" rows="4" autocomplete="off" placeholder="https://… (alamat foto) atau tempel kode embed dari Instagram" ${r}>${esc(v)}</textarea><small class="mu">Instagram: ketuk titik tiga di postingan, pilih Sematkan (Embed), lalu Salin kode.</small></label>`;
  if (f.t === 'link') return `<label class="fld"><span>${f.l}</span><input name="${f.k}" value="${esc(v)}" inputmode="url" autocomplete="off" placeholder="https://…" ${r}></label>`;
  return `<label class="fld"><span>${f.l}</span><input name="${f.k}" type="${f.t || 'text'}" value="${esc(v)}" ${r}${f.k === 'pemohon' ? ' readonly tabindex="-1"' : ''}></label>`;
}
/* ---------- Tautan (semua konten lewat link, dari situs mana saja) ---------- */
const normUrl = u => {
  u = (u || '').trim(); if (!u || /\s/.test(u)) return null;
  if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
  try { const x = new URL(u); return /\./.test(x.hostname) ? x.href : null; } catch { return null; }
};
const EXT = { img: /\.(jpe?g|png|gif|webp|avif|bmp|svg)$/i, vid: /\.(mp4|webm|m4v|mov|ogv)$/i, aud: /\.(mp3|m4a|aac|ogg|oga|opus|wav|flac|weba)$/i, pdf: /\.pdf$/i };
// Kenali jenis tautan: yt, tt (TikTok), drive, img, vid, aud, pdf, atau link biasa
function mediaKind(url) {
  let x; try { x = new URL(url); } catch { return { k: 'link', u: url }; }
  const h = x.hostname.replace(/^(www\.|m\.)/, '');
  const yt = ytId(url); if (yt) return { k: 'yt', id: yt, u: url, s: /^\/shorts\//.test(x.pathname) };
  if (h === 'tiktok.com') { const m = x.pathname.match(/\/video\/(\d{8,25})/); if (m) return { k: 'tt', id: m[1], u: url }; }
  if (h === 'drive.google.com') {
    const m = x.pathname.match(/\/file\/d\/([\w-]+)/), id = m ? m[1] : (/^\/(open|uc)$/.test(x.pathname) ? x.searchParams.get('id') : null);
    if (id && /^[\w-]+$/.test(id)) return { k: 'drive', id, u: url };
  }
  let u = url;
  if (/(^|\.)dropbox\.com$/.test(h) && /\.\w{2,5}$/.test(x.pathname)) { x.searchParams.delete('dl'); x.searchParams.set('raw', '1'); u = x.href; }
  const p = x.pathname;
  for (const k of ['img', 'vid', 'aud', 'pdf']) if (EXT[k].test(p)) return { k, u };
  return { k: 'link', u };
}
// Tautan gambar: tautan berbagi Google Drive diubah jadi tautan gambar langsung
const imgUrl = u => { const k = mediaKind(u); return k.k === 'drive' ? `https://lh3.googleusercontent.com/d/${k.id}` : k.u; };
// Instagram: terima tautan postingan ATAU kode embed (blockquote), simpan sebagai tautan tetap
const igOf = t => {
  const m = /instagram\.com\/(?:[\w.]+\/)?(p|reels?|tv)\/([\w-]{5,})/i.exec(t || ''); if (!m) return null;
  const ty = /^reel/i.test(m[1]) ? 'reel' : m[1].toLowerCase();
  return { code: m[2], link: `https://www.instagram.com/${ty}/${m[2]}/` };
};
const igHtml = r => { const g = igOf(r.foto_url); return `<figure class="ig"><iframe loading="lazy" src="${esc(g.link)}embed/" title="Instagram" scrolling="no" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>${r.judul ? `<figcaption>${esc(r.judul)}</figcaption>` : ''}${admBtns('galeri', r)}</figure>`; };
addEventListener('message', e => {
  if (e.origin !== 'https://www.instagram.com') return;
  let d = e.data; try { if (typeof d === 'string') d = JSON.parse(d); } catch { return; }
  const h = d && d.type === 'MEASURE' && d.details && +d.details.height; if (!h) return;
  for (const f of document.querySelectorAll('.gal figure.ig iframe')) if (f.contentWindow === e.source) f.style.height = Math.min(1400, Math.max(200, Math.ceil(h))) + 'px';
});
const hostOf = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };
// Popup kecil: tempel satu tautan gambar (banner, QRIS)
function askUrl(title, hint, cur, ok) {
  const m = modal(`<h3>${title}</h3><p class="mu">${hint}</p><form><label class="fld"><span>Tautan gambar</span><input name="u" inputmode="url" autocomplete="off" value="${esc(cur || '')}" placeholder="https://…"></label><button class="btn">Simpan</button></form>`);
  $('form', m.el).onsubmit = async e => {
    e.preventDefault(); const x = normUrl(new FormData(e.target).get('u'));
    if (!x) return toast('Tautan tidak valid');
    const b = $('.btn', m.el); b.disabled = true;
    try { await ok(imgUrl(x)); m.close(); } catch (err) { toast(msg(err)); b.disabled = false; }
  };
}
function editor(tb, row) {
  if (needNet()) return;
  const au = tb === 'pustaka' && (row ? row.kategori === 'audio' : S.arg === 'audio');
  const c = au ? T.audio : T[tb];
  const pre = f => tb === 'pustaka' && f.k === 'kategori' && S.arg === 'audio' ? 'audio' : '';
  const m = modal(`<h3>${c.title || (row ? 'Ubah' : 'Tambah') + ' ' + c.label}</h3><form>${c.fields.map(f => fld(f, row?.[f.k] ?? pre(f))).join('')}<button class="btn">${c.btn || 'Simpan'}</button></form>`);
  $('form', m.el).onsubmit = async e => {
    e.preventDefault(); const b = $('.btn', m.el); b.disabled = true;
    try {
      const fd = new FormData(e.target), o = {};
      for (const f of c.fields) {
        let v = (fd.get(f.k) || '').toString().trim() || null;
        if (f.t === 'audiofile') {
          const file = fd.get(f.k + '__file');
          if (file && file.size) {
            if (file.size > 50 * 1024 * 1024) throw new Error('File audio maksimal 50 MB');
            if (file.type && !/^audio\//.test(file.type)) throw new Error('Pilih file audio');
            b.textContent = 'Mengunggah…';
            const path = Date.now() + '_' + (file.name || 'audio').replace(/[^\w.]+/g, '_');
            const up = await sb.storage.from('media').upload(path, file, { contentType: file.type || 'audio/mpeg' });
            if (up.error) throw up.error;
            const nu = sb.storage.from('media').getPublicUrl(path).data.publicUrl;
            const old = row?.url && row.url.split('/media/')[1]; if (old) sb.storage.from('media').remove([decodeURIComponent(old.split('?')[0])]).catch(() => { });
            v = nu;
          } else v = row?.url || null;
          o.kategori = 'audio';
        }
        if (f.t === 'linkig' && v) { const g = igOf(v); if (g) v = g.link; else { const x = normUrl(v); if (!x) throw new Error('Tautan atau kode embed tidak valid'); v = imgUrl(x); } }
        if (f.t === 'link' && v) { const x = normUrl(v); if (!x) throw new Error('Tautan tidak valid'); v = f.img ? imgUrl(x) : x; }
        if (f.req && !v) throw new Error(`${f.l} wajib diisi`);
        o[f.k] = v;
      }
      if (tb === 'agenda' && !row) { o.user_id = S.user.id; o.pembuat = myName() || 'Pengguna'; o.umum = !!(S.admin || S.wadmin); }
      if (S.wadmin && !S.admin && !row && (tb === 'agenda' || tb === 'pengumuman')) o.wilayah_id = S.wadmin.id;
      const { error } = row ? await sb.from(tb).update(o).eq('id', row.id) : await sb.from(tb).insert(o);
      if (error) throw error;
      m.close(); toast(tb === 'agenda' && !row && !S.admin && !S.wadmin ? 'Agenda tersimpan. Hanya kamu yang melihatnya' : 'Tersimpan'); refresh();
    } catch (err) { toast(msg(err)); b.disabled = false; b.textContent = c.btn || 'Simpan'; }
  };
}


/* ---------- Aksi (event delegation) ---------- */
document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; const t = modals[modals.length - 1]; if (t && t.dismissable) t.close(); });
document.addEventListener('error', e => {
  const t = e.target; if (!t || t.tagName !== 'IMG' || !t.dataset.fb) return;
  if (t.dataset.fb === 'post') t.outerHTML = linkCard(t.getAttribute('src') || '', false);
  else t.classList.add('bad');
}, true);
function onAction(e) {
  const t = e.target.closest('[data-a]'); if (!t) return;
  const [a, x, y] = t.dataset.a.split(':');
  if (a === 'go') go(x, y || undefined);
  else if (a === 'arg') go(S.route, x);
  else if (a === 'add') editor(x);
  else if (a === 'ed') editor(x, ROWS[x + ':' + y]);
  else if (a === 'del') confirmBox('Hapus item ini?', async () => {
    if (needNet()) return;
    const { error } = await sb.from(x).delete().eq('id', y);
    if (error) return toast(msg(error));
    const dr = ROWS[x + ':' + y], dp = x === 'pustaka' && dr?.kategori === 'audio' && dr.url && dr.url.split('/media/')[1]; if (dp) sb.storage.from('media').remove([decodeURIComponent(dp.split('?')[0])]).catch(() => { });
    cache[x] = (cache[x] || []).filter(r => r.id !== y); toast('Dihapus'); refresh();
  });
  else if (a === 'usr') userInfo(ROWS['profiles:' + x]);
  else if (a === 'open') openItem(ROWS[x + ':' + y], t);
  else if (a === 'img') openImg(ROWS['galeri:' + x]);
  else if (a === 'copy') { navigator.clipboard?.writeText(t.dataset.v || '').then(() => toast('Nomor disalin'), () => toast('Gagal menyalin')); }
  else if (a === 'like') toggleLike(x);
  else if (a === 'yt') playYt(t, x);
  else if (a === 'coms') openComments(x);
  else if (a === 'post') composePost();
  else if (a === 'emb') playEmb(t, x);
  else if (a === 'delpost') confirmBox('Hapus postingan ini?', () => deletePost(x));
  else if (a === 'update') cekUpdate();
  else if (a === 'install') installHelp();
  else if (a === 'info') infoVersi();
  else if (a === 'notif') openNotif();
  else if (a === 'photo') changePhoto();
  else if (a === 'delacc') deleteAccount();
  else if (a === 'tone') tonePicker();
  else if (a === 'autofill') autoFill();
  else if (a === 'lang') langDialog();
  else if (a === 'adzan') adzDialog();
  else if (a === 'app') openApp(x, t);
  else if (a === 'theme') { localStorage.setItem('nawa_theme', x); applyTheme(); refresh(); }
  else if (a === 'logout') confirmBox('Keluar dari aplikasi?', async () => { S.user = null; stopPresence(); window.LANTUN && LANTUN.stop(); await sb.auth.signOut(); Object.keys(cache).forEach(k => delete cache[k]); FEED = null; lsWipe(); S.offMember = false; S.recover = false; guestMode(); }, 'Keluar');
}

/* =====================================================================
   HALAMAN
   ===================================================================== */
const V = {};
window.NW = { go: r => go(r), modals, sb, admin: () => !!S.admin, open: (k, b) => openApp(k, b), ok: () => !!(S.user || S.admin), toast: m => toast(m), login: () => needLogin(null), ic, more: () => { const b = document.getElementById('qfb'); if (b) b.click(); } };

/* ---------- Wilayah: admin wilayah + konten per kota (titik kota + radius) ---------- */
let WIL = lsRead('wil') || [];
/* Langganan: aktif sampai tanggal + masa tenggang 3 hari */
const GRACE = 3 * 864e5;
// Masa tenggang hanya untuk wilayah yang pernah membayar; uji coba 24 jam berhenti tepat waktunya
const wOn = w => !!w && !!w.langganan_sampai && Date.parse(w.langganan_sampai) + (w.berbayar ? GRACE : 0) > Date.now();
function wSet(row) { S.wsub = row || null; S.wadmin = row && wOn(row) ? row : null; }
const hav = (a, b, c, d) => { const r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
// Wilayah aktif: admin wilayah selalu di wilayahnya; user mengikuti lokasi jadwal sholat (GPS/kota pilihan)
function curWil() {
  if (S.wadmin) return WIL.find(w => w.id === S.wadmin.id) || S.wadmin;
  if (!WIL.length || !LOC || LOC.lat == null) return null;
  let best = null, bd = 1e9;
  for (const w of WIL) { if (!wOn(w)) continue; const d = hav(LOC.lat, LOC.lng, w.lat, w.lng); if (d <= w.rad_km && d < bd) { best = w; bd = d; } }
  return best;
}
const curW = () => { const w = curWil(); return w ? w.id : null; };
const wOk = r => !r.wilayah_id || r.wilayah_id === curW();
// Konten umum (master) + konten wilayah; chat: ruang obrolan per wilayah
const wQ = q => { if (!WIL.length) return q; const w = curW(); return w ? q.or(`wilayah_id.is.null,wilayah_id.eq.${w}`) : q.is('wilayah_id', null); };
const wQc = q => { if (!WIL.length) return q; const w = curW(); return w ? q.eq('wilayah_id', w) : q.is('wilayah_id', null); };
const canBn = () => S.admin || !!S.wadmin;
const bKey = B => (S.wadmin && !S.admin) ? `w:${S.wadmin.id}:${B.key}` : B.key;
let wLast = null;
function wReset() { const w = curW(); if (wLast === w) return; wLast = w; lsSave('feed', null); lsSave('chat', null); FEED = null; CHAT = []; try { refresh(); } catch { } }
async function wilFetch() {
  if (!navigator.onLine) { wReset(); return; }
  try {
    const { data, error } = await sb.from('wilayah').select('id,nama,lat,lng,rad_km,langganan_sampai,berbayar');
    if (!error && Array.isArray(data)) { WIL = data; lsSave('wil', data); }
  } catch { }
  wReset();
}
// Cek apakah akun ini admin wilayah (email didaftarkan master); dipanggil saat masuk
async function wilMe() {
  wSet(null);
  if (S.admin) return;
  if (!navigator.onLine) { wSet(lsRead('wadm')); return; }
  try {
    await sb.rpc('klaim_wilayah');
    const r = await sb.rpc('wilayah_saya');
    wSet((!r.error && r.data && r.data[0]) || null);
  } catch { wSet(lsRead('wadm')); }
  lsSave('wadm', S.wsub); wLast = curW();
}
async function wilPanel(el) {
  const box = $('#wl', el); if (!box) return;
  const [w, a] = await Promise.all([sb.from('wilayah').select('*').order('created_at'), sb.from('wilayah_admin').select('*').order('created_at')]);
  if (!$('#wl')) return;
  if (w.error || a.error) { box.innerHTML = `<div class="empty" style="padding:10px">Belum siap. Jalankan update-v8.2.sql di Supabase dulu.<br><small>${esc(msg(w.error || a.error))}</small></div>`; return; }
  WIL = w.data.map(x => ({ id: x.id, nama: x.nama, lat: x.lat, lng: x.lng, rad_km: x.rad_km, langganan_sampai: x.langganan_sampai, berbayar: x.berbayar }));
  const by = new Map(w.data.map(x => [x.id, x]));
  box.innerHTML = a.data.map(r => { const x = by.get(r.wilayah_id) || {}; return `<div class="kr wlr"><div style="flex:1;min-width:0"><b>${esc(x.nama || '?')}</b> <small>· radius ${esc(x.rad_km)} km</small><br><small>${esc(r.email)}${r.user_id ? '' : ' · belum masuk'}</small><br><small>${wOn(x) ? 'Langganan s/d ' + esc(fmtDate(String(x.langganan_sampai).slice(0, 10))) : '<b style="color:#c0392b">' + (x.berbayar ? 'Langganan habis' : 'Uji coba habis') + '</b>'}</small></div><label class="tgs" aria-label="Aktifkan admin"><input type="checkbox" data-wt="${r.id}" ${r.aktif ? 'checked' : ''}><i></i></label><div class="adm"><button class="dl" data-wd="${r.wilayah_id}" aria-label="Hapus">${ic('trash', 18)}</button></div></div>`; }).join('') || '<div class="empty" style="padding:10px">Belum ada admin wilayah</div>';
  box.onchange = async e => {
    const c = e.target.closest('[data-wt]'); if (!c) return;
    if (needNet()) { c.checked = !c.checked; return; }
    const { error } = await sb.from('wilayah_admin').update({ aktif: c.checked }).eq('id', c.dataset.wt);
    if (error) { c.checked = !c.checked; toast(msg(error)); } else toast(c.checked ? 'Admin diaktifkan' : 'Admin dimatikan');
  };
  box.onclick = async e => {
    const d = e.target.closest('[data-wd]'); if (!d) return;
    confirmBox('Hapus admin wilayah ini? Semua kabar, agenda, buletin, dan chat wilayahnya ikut terhapus.', async () => {
      if (needNet()) return;
      const { error } = await sb.from('wilayah').delete().eq('id', d.dataset.wd);
      if (error) return toast(msg(error));
      toast('Dihapus'); wilPanel(el);
    }, 'Hapus');
  };
}
/* Langganan admin wilayah (bayar lewat Midtrans, aktif otomatis lewat notifikasi) */
let PAYWAIT = false;
const rp = n => 'Rp ' + Number(n || 0).toLocaleString('id-ID');
async function lgDraw(el) {
  const box = $('#lg', el); if (!box || !S.wsub) return;
  const w = S.wsub, on = wOn(w), ms = Date.parse(w.langganan_sampai) || 0, left = Math.ceil((ms - Date.now()) / 864e5);
  const st = !ms ? 'Belum ada langganan' : (!w.berbayar && ms > Date.now()) ? `Masa uji coba sampai <b>${esc(new Date(ms).toLocaleString('id-ID', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }))}</b>. Pilih paket supaya fitur wilayah tidak berhenti` : (!w.berbayar) ? '<b style="color:#c0392b">Uji coba habis</b>. Pilih paket untuk mengaktifkan lagi fitur wilayah (datanya aman)' : left > 0 ? `Aktif sampai <b>${esc(fmtDate(new Date(ms).toISOString().slice(0, 10)))}</b> (${left} hari lagi)` : on ? `Masa aktif habis. <b>Masa tenggang</b> sampai ${esc(fmtDate(new Date(ms + GRACE).toISOString().slice(0, 10)))}` : '<b style="color:#c0392b">Langganan habis</b>. Konten wilayahmu disembunyikan sampai diperpanjang (datanya aman)';
  box.innerHTML = `<p class="mu" style="margin:0 0 10px">${st}</p><div id="lgp"><p class="mu">Memuat paket…</p></div><div id="lgh"></div>`;
  const [pk, hs] = await Promise.all([sb.from('paket').select('*').eq('aktif', true).order('urut'), sb.from('pembayaran').select('order_id,jumlah,status,created_at').order('created_at', { ascending: false }).limit(5)]);
  if (!$('#lgp', el)) return;
  $('#lgp', el).innerHTML = pk.error || !pk.data.length ? '<p class="mu">Paket belum tersedia.</p>' : pk.data.map(p => `<button class="btn ghost" style="display:flex;justify-content:space-between;margin-bottom:8px" data-pay="${esc(p.id)}"><span>${esc(p.nama)}</span><b>${rp(p.harga)}</b></button>`).join('');
  $('#lgh', el).innerHTML = hs.data && hs.data.length ? `<small class="mu" style="display:block;margin-top:6px">Riwayat: ${hs.data.map(h => esc(rp(h.jumlah)) + ' ' + (h.status === 'settlement' ? 'lunas' : h.status === 'pending' ? 'menunggu' : esc(h.status))).join(' · ')}</small>` : '';
  $('#lgp', el).onclick = async e => {
    const b = e.target.closest('[data-pay]'); if (!b || needNet()) return;
    b.disabled = true;
    try {
      const { data, error } = await sb.functions.invoke('bayar-buat', { body: { paket: b.dataset.pay } });
      if (error || !data || data.error || !data.redirect_url) throw new Error((data && data.error) || 'Pembayaran belum bisa dibuat. Coba lagi nanti');
      PAYWAIT = true; toast('Membuka halaman pembayaran…');
      const w2 = window.open(data.redirect_url, '_blank'); if (!w2) location.assign(data.redirect_url);
    } catch (err) { toast(msg(err)); }
    b.disabled = false;
  };
}
// Setelah kembali dari halaman pembayaran: muat ulang status langganan
addEventListener('focus', async () => {
  if (!PAYWAIT || !S.user) return; PAYWAIT = false;
  const before = S.wsub && S.wsub.langganan_sampai; await wilMe(); wilFetch();
  if (S.wsub && S.wsub.langganan_sampai !== before) toast('Langganan aktif. Terima kasih!');
  else toast('Pembayaran belum terdeteksi. Jika sudah membayar, tunggu sebentar lalu buka Profil lagi');
  if (S.route === 'profil') refresh();
});
function wilAdd(el, em0) {
  const m = modal(`<h3>Tambah Admin Wilayah</h3>
    <p class="mu" style="margin-bottom:12px">Orang ini otomatis jadi admin wilayahnya saat masuk dengan akun Google yang emailnya sama. Mendapat uji coba 24 jam, setelah itu fitur wilayah berhenti sampai berlangganan.</p>
    <form id="wf" autocomplete="off">
      <label class="fld"><span>Email Google admin</span><input name="em" type="email" required placeholder="nama@gmail.com" inputmode="email" value="${esc(em0 || '')}" ${em0 ? 'readonly' : ''}></label>
      <label class="fld"><span>Kota atau wilayah</span><input name="q" required placeholder="Contoh: Malang" enterkeyhint="search"></label>
      <div id="wr"></div>
      <label class="fld"><span>Radius</span><select name="rad"><option value="10">10 km</option><option value="25" selected>25 km</option><option value="50">50 km</option><option value="100">100 km</option></select></label>
      <button class="btn" disabled>Simpan</button></form>`);
  let pick = null; const R = $('#wr', m.el), btn = $('.btn', m.el), q = $('[name=q]', m.el);
  let tm = 0;
  q.addEventListener('input', () => {
    pick = null; btn.disabled = true; clearTimeout(tm);
    const v = q.value.trim(); if (v.length < 2) { R.innerHTML = ''; return; }
    tm = setTimeout(async () => {
      if (!navigator.onLine) return; R.innerHTML = '<p class="mu">Mencari…</p>';
      try {
        const r = await (await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(v)}&count=5&language=id`)).json();
        const L = r.results || [];
        R.innerHTML = L.length ? L.map((x, i) => `<button type="button" class="btn ghost" data-i="${i}" style="text-align:left;margin-bottom:6px">${esc(x.name)}<br><small>${esc([x.admin1, x.country].filter(Boolean).join(', '))}</small></button>`).join('') : '<p class="mu">Kota tidak ditemukan.</p>';
        $$('[data-i]', R).forEach(b => b.onclick = () => { const x = L[+b.dataset.i]; pick = { nama: [x.name, x.admin1].filter(Boolean).join(', '), lat: rnd(x.latitude), lng: rnd(x.longitude) }; R.innerHTML = `<p class="mu">Terpilih: <b>${esc(pick.nama)}</b></p>`; btn.disabled = false; });
      } catch { R.innerHTML = '<p class="mu">Gagal mencari. Periksa internet.</p>'; }
    }, 450);
  });
  $('#wf', m.el).onsubmit = async e => {
    e.preventDefault(); if (!pick || needNet()) return;
    const fd = new FormData(e.target), em = (fd.get('em') || '').toString().trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) return toast('Email tidak valid');
    btn.disabled = true;
    try {
      const w = await sb.from('wilayah').insert({ nama: pick.nama, lat: pick.lat, lng: pick.lng, rad_km: +fd.get('rad') || 25, langganan_sampai: new Date(Date.now() + 864e5).toISOString() }).select().single();
      if (w.error) throw w.error;
      const a = await sb.from('wilayah_admin').insert({ wilayah_id: w.data.id, email: em });
      if (a.error) { await sb.from('wilayah').delete().eq('id', w.data.id); throw a.error; }
      m.close(); toast('Admin wilayah ditambahkan'); wilFetch(); wilPanel(el);
    } catch (err) { toast(/duplicate|unique/i.test(msg(err)) ? 'Email ini sudah terdaftar sebagai admin' : msg(err)); btn.disabled = false; }
  };
}

/* ---------- Banner Beranda (3 kartu, hanya admin yang mengisi, lewat tautan gambar) ---------- */
const BNS = [{ ls: 'banner', key: 'banner_url' }, { ls: 'banner2', key: 'banner_url_2' }, { ls: 'banner3', key: 'banner_url_3' }];
async function bannerDraw(el, n) {
  const box = $('#bnc' + n, el); if (!box) return;
  const B = BNS[n - 1], url = lsRead(B.ls) || null;
  if (!url) {
    box.innerHTML = `<div class="bn-empty">${ic('image', 30)}<b>Banner ${n} belum dipasang</b>${canBn() ? `<button class="btn sm" id="bng${n}">Pasang Banner (tautan)</button>` : ''}</div>`;
  } else {
    let src = url; const c = await fileGet(url); if (c) src = URL.createObjectURL(c);
    if (!$('#bnc' + n, el)) return;
    box.innerHTML = `<img src="${esc(src)}" alt="Banner ${n}" data-fb="g">${canBn() ? `<div class="bna"><button id="bng${n}">Ganti</button><button id="bnh${n}">Hapus</button></div>` : ''}`;
    if (!c && navigator.onLine && /^https?:/i.test(url)) (async () => { try { const r = await fetch(url); if (r.ok) await (await caches.open(FILES)).put(url, r); } catch { } })();
  }
  const g = $('#bng' + n, box), h = $('#bnh' + n, box);
  if (g) g.onclick = () => { if (!needNet()) askUrl(`Banner ${n}`, 'Tempel tautan gambar banner dari situs mana saja (Google Drive, Imgur, dll).', url, async u => { await bannerSet(n, u); bannerDraw(el, n); }); };
  if (h) h.onclick = () => confirmBox('Hapus banner?', async () => {
    if (needNet()) return;
    const { error } = await sb.from('app_settings').delete().eq('key', bKey(B));
    if (error) return toast(msg(error));
    const o = lsRead(B.ls); lsSave(B.ls, null);
    const p = o && o.split('/media/')[1]; if (p) sb.storage.from('media').remove([decodeURIComponent(p.split('?')[0])]).catch(() => { });
    toast('Banner dihapus'); bannerDraw(el, n);
  });
}
async function bannerSet(n, url) {
  const B = BNS[n - 1], old = lsRead(B.ls);
  const { error } = await sb.from('app_settings').upsert({ key: bKey(B), value: url, updated_at: new Date().toISOString() });
  if (error) throw error;
  lsSave(B.ls, url);
  const o = old && old.split('/media/')[1]; if (o) sb.storage.from('media').remove([decodeURIComponent(o.split('?')[0])]).catch(() => { });
  toast('Banner tersimpan');
}

// ---------- Movie (widget carousel di Beranda) ----------
async function mvThumb(file) {
  const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('Gambar tidak bisa dibaca')); i.src = URL.createObjectURL(file); });
  const w = 440, h = 660, c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'), k = Math.max(w / img.width, h / img.height), dw = img.width * k, dh = img.height * k;
  x.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh); URL.revokeObjectURL(img.src);
  return new Promise(r => c.toBlob(r, 'image/jpeg', .82));
}
const isSeries = r => r && r.judul === 'Series';
const epList = r => { try { const a = JSON.parse(r.url); return Array.isArray(a) ? a.filter(x => Array.isArray(x) && x[0] > 0 && /^https?:/i.test(x[1])).sort((p, q) => p[0] - q[0]) : []; } catch { return []; } };
function movieAdd(done, rows) {
  if (needNet()) return;
  const ser = (rows || []).filter(isSeries).sort((a, b) => (a.created_at || '').localeCompare(b.created_at || ''));
  const m = modal(`<h3>Tambah film</h3><form>
    <label class="fld"><span>Jenis</span><select name="j"><option value="film">Film</option><option value="series">Series (berepisode)</option></select></label>
    <div id="sr" hidden>
      <label class="fld"><span>Series</span><select name="s"><option value="">Series baru</option>${ser.map((r, k) => `<option value="${esc(r.id)}">Series ke-${k + 1} (${epList(r).length} episode)</option>`).join('')}</select></label>
      <label class="fld"><span>Episode</span><select name="e"></select></label>
    </div>
    <label class="fld"><span>Tautan</span><input name="u" inputmode="url" autocomplete="off" placeholder="https://…"></label>
    <label class="fld" id="thw"><span>Thumbnail (dari galeri HP)</span><input name="f" type="file" accept="image/*"></label>
    <button class="btn">Simpan</button></form>`);
  const f = $('form', m.el), J = f.j, Sx = f.s, E = f.e, sr = $('#sr', m.el), thw = $('#thw', m.el);
  const sync = () => {
    const isS = J.value === 'series'; sr.hidden = !isS;
    const cur = ser.find(r => r.id === Sx.value), mx = cur ? Math.max(0, ...epList(cur).map(x => x[0])) : 0, top = cur ? mx + 1 : 50;
    E.innerHTML = Array.from({ length: top }, (_, k) => `<option value="${k + 1}">Episode ${k + 1}${cur && k + 1 === top ? ' (baru)' : ''}</option>`).join('');
    E.value = String(cur ? top : 1); thw.hidden = isS && !!cur;
  };
  J.onchange = sync; Sx.onchange = sync; sync();
  f.onsubmit = async e => {
    e.preventDefault(); const b = $('.btn', m.el); b.disabled = true; let path = null;
    try {
      const fd = new FormData(f), u = normUrl((fd.get('u') || '').toString().trim()), file = fd.get('f'), isS = J.value === 'series', cur = isS ? ser.find(r => r.id === Sx.value) : null, ep = +E.value || 1;
      if (!u) throw new Error('Tautan tidak valid');
      if (cur) {
        const l = epList(cur).filter(x => x[0] !== ep); l.push([ep, u]); l.sort((p, q) => p[0] - q[0]);
        const { error } = await sb.from('pustaka').update({ url: JSON.stringify(l) }).eq('id', cur.id); if (error) throw error;
      } else {
        if (!file || !file.size) throw new Error('Pilih thumbnail dari galeri HP');
        const blob = await mvThumb(file); path = 'movie/' + Date.now() + '.jpg';
        const up = await sb.storage.from('media').upload(path, blob, { contentType: 'image/jpeg' }); if (up.error) throw up.error;
        const th = sb.storage.from('media').getPublicUrl(path).data.publicUrl;
        const { error } = await sb.from('pustaka').insert({ judul: isS ? 'Series' : 'Movie', kategori: 'movie', url: isS ? JSON.stringify([[ep, u]]) : u, isi: th });
        if (error) throw error;
      }
      delete cache.pustaka; toast(cur ? 'Episode ditambahkan' : 'Film ditambahkan'); m.close(); done();
    } catch (err) { if (path) sb.storage.from('media').remove([path]).catch(() => { }); toast(msg(err)); b.disabled = false; }
  };
}
let mvCur = null;
function moviePop(html, src, wide) {   // popup dengan animasi nyembul dari tombol/cover yang diketuk
  const m = modal(html); m.el.classList.add('mvp'); if (wide) m.el.classList.add('mvm');
  m.el.style.pointerEvents = 'none'; setTimeout(() => { m.el.style.pointerEvents = ''; }, 450);   // 'klik' susulan dari ketukan yang sama jangan langsung menutup popup
  const md = $('.md', m.el), r = src && src.isConnected ? src.getBoundingClientRect() : null;
  if (r) md.style.transformOrigin = (r.left + r.width / 2 - md.offsetLeft) + 'px ' + (r.top + r.height / 2 - md.offsetTop) + 'px';
  if (wide) {   // ketukan pengguna -> langsung layar penuh + landscape
    mvCur = m; const rq = m.el.requestFullscreen || m.el.webkitRequestFullscreen;
    if (rq) try { const p = rq.call(m.el, { navigationUI: 'hide' }); if (p && p.catch) p.catch(() => { }); } catch { }
  }
  return m;
}
function playLink(url, src) {
  const k = mediaKind(url), ifr = u => `<iframe src="${esc(u)}" title="Movie" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>`;
  const vid = u => `<div class="mvf"><video controls autoplay playsinline src="${esc(u)}"></video></div>`;
  // pemutar bawaan HP (kontrol kecil); onFail dipanggil bila file tidak bisa diputar
  const wire = (m, onFail) => {
    const f = $('.mvf', m.el), v = $('video', f); let ok = false, t = 0;
    const fail = () => { if (ok || !f.isConnected) return; clearTimeout(t); if (onFail) onFail(f); };
    v.onloadedmetadata = () => { if (!v.videoWidth) return fail(); ok = true; clearTimeout(t); f.style.setProperty('--ar', Math.min(2.4, Math.max(.5, v.videoWidth / v.videoHeight)).toFixed(4)); };
    v.onerror = fail; if (onFail) t = setTimeout(() => { if (!ok) fail(); }, 12000);
  };
  if (k.k === 'yt') { const m = moviePop(ytHtml(k.id), src, true); const yv = $('.vid[data-a^="yt:"]', m.el); if (yv) playYt(yv, k.id); }
  else if (k.k === 'drive') {
    // 1) coba putar langsung (tanpa kontrol Drive); 2) bila gagal, pemutar Drive di dalam bingkai
    const m = moviePop(vid('https://drive.usercontent.google.com/download?id=' + encodeURIComponent(k.id) + '&export=download&confirm=t'), src, true);
    wire(m, f => {
      f.className = 'mvf drv'; f.style.removeProperty('--ar');
      f.innerHTML = ifr('https://drive.google.com/file/d/' + k.id + '/preview');
    });
  }
  else if (k.k === 'vid') wire(moviePop(vid(k.u), src, true));
  else window.open(k.u, '_blank', 'noopener');
}
// Layar penuh pemutar Movie -> otomatis landscape (lebar)
document.addEventListener('fullscreenchange', () => {
  const e = document.fullscreenElement, o = screen.orientation;
  if (e && e.classList && e.classList.contains('mvm')) { if (o && o.lock) o.lock('landscape').catch(() => { }); }
  else if (!e) {
    if (o && o.unlock) { try { o.unlock(); } catch { } }
    if (mvCur && mvCur.el.isConnected && mvCur.el.classList.contains('on')) mvCur.close();   // keluar layar penuh = tutup pemutar
    mvCur = null;
  }
});
function epPopup(r, src) {
  const eps = epList(r), wk = 'mvw_' + r.id, seen = new Set(lsRead(wk) || []);
  const m = moviePop(`<h3>Pilih episode</h3>${eps.length ? `<div class="eps">${eps.map(([n]) => `<button class="ep${seen.has(n) ? ' sn' : ''}" data-n="${n}">${n}</button>`).join('')}</div>` : '<p class="mu">Belum ada episode.</p>'}`, src);
  $$('.ep', m.el).forEach(b => b.onclick = () => {
    const n = +b.dataset.n, e = eps.find(x => x[0] === n); if (!e) return;
    seen.add(n); lsSave(wk, [...seen]); b.classList.add('sn'); playLink(e[1], b);
  });
}
function openMovie(r, src) {
  if (!S.user && !S.admin) { toast('Silakan masuk dulu untuk menonton'); needLogin(null); return; }
  if (!r.url) return toast('Film sedang dimuat, coba sebentar lagi');
  if (isSeries(r)) return epPopup(r, src);
  playLink(r.url, src);
}
function movieInit(el) {
  const box = $('#mv', el); if (!box) return;
  const st = $('.mvs', box), em = $('.mve', box), add = $('#mvadd', el);
  let rows = [], n = 0, cs = [], cols = [], pos = 0, tgt = 0, raf = 0, last = 0, drag = null, idle = Date.now(), tm = 0;
  const X = 108, act = () => ((Math.round(tgt) % n) + n) % n;
  const render = () => {
    for (let i = 0; i < n; i++) {
      let d = i - pos; d -= n * Math.round(d / n); const a = Math.abs(d), c = cs[i];
      const sc = a <= 1 ? 1 - a * .2 : Math.max(.5, .8 - (a - 1) * .18), x = Math.sign(d) * (a <= 1 ? a * X : X + (a - 1) * X * .62);
      c.style.transform = `translate3d(${x}px,0,0) scale(${sc})`;
      c.style.opacity = a <= 1 ? 1 : Math.max(0, 1 - (a - 1) * .8);
      c.style.setProperty('--dm', Math.min(a, 1) * .55);
      c.style.zIndex = 100 - Math.round(a * 10); c.style.visibility = a > 2.4 ? 'hidden' : 'visible';
    }
  };
  const glow = () => { if (n) box.style.setProperty('--gl', cols[act()] || '#a8243f'); };
  const tick = t => {
    raf = 0; if (!box.isConnected) return;
    const dt = Math.min(.05, (t - last) / 1000 || .016); last = t;
    pos += (tgt - pos) * (1 - Math.exp(-dt * 8));
    if (Math.abs(tgt - pos) < .002) pos = tgt; render();
    if (pos !== tgt) raf = requestAnimationFrame(tick);
  };
  const go = () => { glow(); if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const color = (u, i) => { try { const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => { try { const c = document.createElement('canvas'); c.width = c.height = 8; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 8, 8); const p = x.getImageData(0, 0, 8, 8).data; let r = 0, g = 0, b = 0; for (let j = 0; j < p.length; j += 4) { r += p[j]; g += p[j + 1]; b += p[j + 2]; } const q = p.length / 4, f = 1.25; cols[i] = `rgb(${Math.min(255, r / q * f | 0)},${Math.min(255, g / q * f | 0)},${Math.min(255, b / q * f | 0)})`; if (i === act()) glow(); } catch { } }; im.src = u; } catch { } };
  const build = () => {
    n = rows.length; cols = []; cs = [];
    st.innerHTML = rows.map(r => `<div class="mvc"><img src="${esc(r.isi)}" alt="" draggable="false" data-fb="g"></div>`).join('');
    cs = [...st.children]; em.hidden = n > 0;
    em.textContent = S.admin ? 'Belum ada film. Ketuk "+ Film" untuk menambah.' : 'Belum ada film';
    $('#mvdel', box)?.remove();
    if (S.admin && n) { const d = document.createElement('button'); d.id = 'mvdel'; d.className = 'mvd'; d.setAttribute('aria-label', 'Hapus film'); d.innerHTML = ic('trash', 18); d.onclick = () => { const r = rows[act()]; confirmBox(isSeries(r) ? 'Hapus series ini beserta semua episodenya?' : 'Hapus film ini?', async () => { if (needNet()) return; const { error } = await sb.from('pustaka').delete().eq('id', r.id); if (error) return toast(msg(error)); const p = r.isi && r.isi.split('/media/')[1]; if (p) sb.storage.from('media').remove([decodeURIComponent(p.split('?')[0])]).catch(() => { }); delete cache.pustaka; toast('Film dihapus'); fetchRows(); }); }; box.appendChild(d); }
    pos = tgt = Math.min(Math.round(tgt), n - 1) || 0; if (n) { render(); rows.forEach((r, i) => color(r.isi, i)); glow(); }
  };
  const fetchRows = () => { if (!navigator.onLine) return; (S.user || S.admin ? sb.from('pustaka').select('id,judul,url,isi,created_at').eq('kategori', 'movie') : sb.from('movie_cover').select('id,isi,created_at')).order('created_at', { ascending: false }).then(({ data, error }) => { if (error || !box.isConnected) return; if (JSON.stringify(data) !== JSON.stringify(rows)) { rows = data; lsSave(LK, data); build(); } }); };
  const LK = S.user || S.admin ? 'movie' : 'movie_g', cached = lsRead(LK); if (Array.isArray(cached) && cached.length) { rows = cached; build(); }
  fetchRows();
  if (add) add.onclick = () => movieAdd(fetchRows, rows);
  st.addEventListener('pointerdown', e => { if (n < 1) return; drag = { x: e.clientX, p: pos, t: e.timeStamp, vx: 0, lx: e.clientX, lt: e.timeStamp, mv: false, tg: e.target }; idle = Date.now(); });
  st.addEventListener('pointermove', e => {
    if (!drag) return; const dx = e.clientX - drag.x;
    if (!drag.mv && Math.abs(dx) > 6) { drag.mv = true; try { st.setPointerCapture(e.pointerId); } catch { } }
    if (!drag.mv) return;
    const dt = e.timeStamp - drag.lt; if (dt > 0) drag.vx = (e.clientX - drag.lx) / dt; drag.lx = e.clientX; drag.lt = e.timeStamp;
    pos = drag.p - dx / X; tgt = pos; render();
  });
  const up = e => {
    if (!drag) return; const d = drag; drag = null; idle = Date.now();
    if (d.mv) { tgt = Math.round(pos - Math.max(-1.2, Math.min(1.2, d.vx * 90 / X))); go(); return; }
    if (e.type === 'pointercancel') return;
    const c = d.tg.closest && d.tg.closest('.mvc'); if (!c) return;
    const i = cs.indexOf(c); let o = i - Math.round(tgt); o -= n * Math.round(o / n);
    if (o === 0) openMovie(rows[i], c); else { tgt = Math.round(tgt) + o; go(); }
  };
  st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
  tm = setInterval(() => { if (!box.isConnected) return clearInterval(tm); if (n > 1 && !drag && !document.hidden && !modals.length && Date.now() - idle > 5000) { tgt = Math.round(tgt) + 1; go(); } }, 3800);
}

V.beranda = el => {
  const name = S.admin ? 'Admin' : S.user ? first(S.profile?.nama) : 'Sahabat Nawa';
  const bn = BNS.map((B, i) => i + 1).filter(n => canBn() || lsRead(BNS[n - 1].ls));
  el.innerHTML = `<div class="tkw"><div class="ticker"><div class="tk-ic">📢</div><div class="tk-win st" id="tk">Memuat kabar…</div></div></div>
    <div class="pad stg">
      <div class="greet"><div class="gt"><small>Assalamu'alaikum,</small><h2>${esc(name)}</h2><small class="tg">Bersholawat bersama, hati jadi tenang</small></div>
        <button class="bell" data-a="notif" aria-label="Notifikasi">${ic('bell', 22)}<i class="nb" id="nb" hidden></i></button></div>
      <div class="stk-w"><div class="stack" id="stk">
        <div class="sc banner" id="bn"><span class="chip">Agenda Terdekat</span><h3>Memuat…</h3></div>
        <div class="sc c-sholat"></div><div class="sc c-hijri"></div><div class="sc c-sh"></div>${bn.map(n => `<div class="sc c-bn" id="bnc${n}"></div>`).join('')}<div class="sc c-np c-sh" id="npc"></div></div>
        <div class="sdots" id="sdots">${[0, 1, 2, 3, ...bn.map((_, i) => 4 + i), 4 + bn.length].map(i => `<button aria-label="Kartu ${i + 1}"></button>`).join('')}</div></div>
      ${fiturRow()}
      ${dzikirCard()}
      <div class="sec-row"><h2 class="sec">Movie</h2>${S.admin ? `<button class="mini" id="mvadd">${ic('plus', 14)} Film</button>` : ''}</div>
      <div class="mv" id="mv"><div class="mvg"></div><div class="mvs"></div><div class="mve" hidden></div></div>
    </div>
    `;
  stackInit(el); updNotif(); movieInit(el);
  bn.forEach(n => bannerDraw(el, n));
  if (navigator.onLine) BNS.forEach((B, i) => { const wk = curW(); sb.from('app_settings').select('key,value').in('key', wk ? [B.key, `w:${wk}:${B.key}`] : [B.key]).then(({ data, error }) => {
    if (error || !$('#stk')) return;
    const rows = data || [], reg = rows.find(r => r.key !== B.key), mas = rows.find(r => r.key === B.key);
    const u = (reg || mas)?.value || null, o = lsRead(B.ls) || null;
    if (u === o) return;
    lsSave(B.ls, u);
    if (!!u !== !!o && !canBn()) refresh(); else bannerDraw(el, i + 1);
  }); });
  loadFeed();
  load('pengumuman', (rows, err) => {
    const tk = $('#tk', el); if (!tk) return;
    if (rows) rows = rows.filter(wOk);
    // pengumuman berjalan + lagu yang sedang didengarkan
    const draw = () => {
      if (!tk.isConnected) return;
      const list = !err && rows ? rows.map(r => r.isi.replace(/\s+/g, ' ')) : [];
      const np = window.LANTUN && LANTUN.line(); if (np) list.unshift(np);
      if (list.length) {
        const txt = list.join('  ✦  '), rep = Math.max(1, Math.ceil(140 / txt.length));
        const half = `<span>${esc((txt + '  ✦  ').repeat(rep))}</span>`;
        if (tk.dataset.t === txt) return; tk.dataset.t = txt;
        tk.className = 'tk-win'; tk.innerHTML = `<div class="track" style="--d:${Math.max(18, txt.length * rep * 0.2)}s">${half}${half}</div>`;
      } else { delete tk.dataset.t; tk.className = 'tk-win st'; tk.textContent = err ? 'Kabar belum bisa dimuat' : 'Belum ada pengumuman'; }
    };
    window.NawaTicker = draw; draw();
    updNotif();
  });
  load('agenda', rows => {
    const bn = $('#bn', el); if (!bn) return;
    rows = agVisible(rows);
    const today = new Date().toISOString().slice(0, 10);
    const next = rows.filter(r => r.tanggal && r.tanggal >= today).sort((a, b) => a.tanggal.localeCompare(b.tanggal))[0] || rows.find(r => r.jenis === 'rutin') || rows[0];
    bn.innerHTML = next
      ? `<span class="chip">Agenda Terdekat</span><h3>${esc(next.judul)}</h3><div class="meta"><span>${ic('calendar', 14)} ${esc(next.tanggal ? fmtDate(next.tanggal) : next.hari || '')}${next.waktu ? ' · ' + esc(next.waktu) : ''}</span>${next.lokasi ? `<span>${ic('pin', 14)} ${esc(next.lokasi)}</span>` : ''}</div><button class="bpill" data-a="go:jadwal">Lihat Jadwal →</button>`
      : '<span class="chip">Agenda Terdekat</span><h3>Belum ada agenda</h3>';
    updNotif();
  });
};

V.jadwal = el => {
  el.innerHTML = `<div class="head hag"><div class="hagr"><h2>Agenda</h2><button class="aut" data-a="autofill">${ic('spark', 16)}<span>Isi otomatis</span></button></div><p>Rutinitas tertata, acara tak terlewat</p></div>` + sbar('Cari agenda…') + `<div class="pad stg" id="ls">${SK}</div>` + fab('agenda');
  let first = true, DATA = null, DERR = null;
  const draw = () => {
    const ls = $('#ls', el); if (!ls) return;
    const rows = agVisible(DATA), err = DERR, q = qv();
    const today = new Date().toISOString().slice(0, 10);
    const aut = autoRows(today); if (rows && aut.length) rows.push(...aut);
    const ord = r => (r.jenis === 'rutin' ? 0 : 1) + '' + (r.tanggal || '9999');
    let sorted = rows ? [...rows].sort((a, b) => ord(a).localeCompare(ord(b))) : rows;
    if (sorted && q) sorted = sorted.filter(r => hit([r.judul, r.lokasi, r.hari, r.jenis, r.keterangan, r.waktu, r.tanggal, fmtDate(r.tanggal)], q));
    if (!first) ls.classList.add('nostg'); first = false;
    fill(ls, 'agenda', sorted, err, r => {
      const d = r.tanggal ? new Date(r.tanggal + 'T00:00') : null;
      const badge = d ? `<div class="dt"><div>${d.getDate()}<span>${d.toLocaleDateString('id-ID', { month: 'short' })}</span></div></div>` : `<div class="dt">${ic('calendar', 24)}</div>`;
      const past = r.tanggal && r.tanggal < today ? ' style="opacity:.6"' : '';
      const src = r.auto === 'ai' && /^https?:\/\//.test(r.sumber || '') ? `<small class="aus"><a href="${esc(r.sumber)}" target="_blank" rel="noopener">Sumber</a> · belum terverifikasi</small>` : '';
      return `<div class="card row${r.auto ? ' auto' : ''}"${past}>${badge}<div class="bd"><div class="agt"><b>${esc(r.judul)}</b><span class="pmb">${r.auto === 'ai' ? 'Saran AI' : r.auto ? 'Otomatis' : esc(r.pembuat || 'Administrator')}</span></div><small>${esc(r.tanggal ? fmtDate(r.tanggal) : r.hari || '')}${r.waktu ? ' · ' + esc(r.waktu) : ''} · ${esc(r.jenis)}</small>${r.lokasi ? `<small>${ic('pin', 13)} ${esc(r.lokasi)}</small>` : ''}${r.keterangan ? `<small>${esc(r.keterangan)}</small>` : ''}${src}</div>${r.auto ? '' : admBtns('agenda', r)}</div>`;
    }, q ? 'Agenda tidak ditemukan' : 'Belum ada agenda');
  };
  $('#q', el).oninput = draw;
  const onAuto = () => { if (el.isConnected) draw(); else window.removeEventListener('nawa-auto', onAuto); };
  window.addEventListener('nawa-auto', onAuto);
  load('agenda', (rows, err) => { DATA = rows; DERR = err; draw(); });
};

V.pustaka = el => {
  const cur = S.arg;
  el.innerHTML = head('Pustaka', 'Ebook, audio, dan galeri jama\'ah') +
    seg([['ebook', 'Ebook'], ['audio', 'Audio'], ['galeri', 'Galeri']], cur) + sbar(cur === 'galeri' ? 'Cari foto…' : cur === 'audio' ? 'Cari audio…' : 'Cari ebook…') +
    `<div class="pad stg" id="ls">${SK}</div>` + (cur === 'galeri' ? fab('galeri') : fab('pustaka'));
  let first = true, DATA = null, DERR = null;
  const drawG = () => {
    const ls = $('#ls', el); if (!ls) return;
    const rows = DATA, err = DERR, q = qv();
    if (err) return fill(ls, 'galeri', rows, err, () => '', '');
    rows.forEach(r => ROWS['galeri:' + r.id] = r);
    const list = q ? rows.filter(r => hit([r.judul], q)) : rows;
    const d0 = first ? 45 : 0; first = false;
    ls.className = 'pad';
    ls.innerHTML = list.length ? `<div class="gal">${list.map((r, i) => igOf(r.foto_url) ? igHtml(r) : `<figure style="animation-delay:${Math.min(i, 8) * d0}ms"><img loading="lazy" src="${esc(r.foto_url)}" alt="" data-fb="g" data-a="img:${r.id}">${r.judul ? `<figcaption>${esc(r.judul)}</figcaption>` : ''}${admBtns('galeri', r)}</figure>`).join('')}</div>` : `<div class="empty">${q ? 'Foto tidak ditemukan' : 'Belum ada foto'}</div>`;
  };
  const drawP = () => {
    const ls = $('#ls', el); if (!ls) return;
    const rows = DATA, err = DERR, q = qv();
    // kategori lama "teks" ikut tampil di Ebook (sebelum data dipindah di database)
    let list = rows ? rows.filter(r => cur === 'ebook' ? (r.kategori === 'ebook' || r.kategori === 'teks') : r.kategori === cur) : rows;
    if (list && q) list = list.filter(r => hit([r.judul, r.isi], q));
    if (!first) ls.classList.add('nostg'); first = false;
    fill(ls, 'pustaka', list, err, r => {
      const icon = cur === 'audio' ? 'music' : (r.isi && !r.url ? 'book' : 'file');
      return `<div class="card row tap" data-a="open:pustaka:${r.id}"><div class="dt">${ic(icon, 24)}</div><div class="bd"><b>${esc(r.judul)}</b><small>${r.isi ? esc(r.isi.slice(0, 70)) + '…' : esc(r.kategori === 'teks' ? 'ebook' : r.kategori)}</small></div>${admBtns('pustaka', r)}</div>`;
    }, q ? 'Tidak ditemukan' : 'Belum ada isi pada kategori ini');
  };
  const draw = cur === 'galeri' ? drawG : drawP;
  $('#q', el).oninput = draw;
  load(cur === 'galeri' ? 'galeri' : 'pustaka', (rows, err) => { DATA = rows; DERR = err; draw(); });
};
// Ebook (PDF) langsung terbuka saat bukunya diketuk: Google Drive tampil di jendela dalam app, tautan lain dibuka langsung.
function openEbook(r, k, src) {
  if (k.k === 'drive') { APPS.ebook = { n: esc(r.judul), u: 'https://drive.google.com/file/d/' + k.id + '/preview', x: 'https://drive.google.com/file/d/' + k.id + '/view' }; openApp('ebook', src, { max: true }); }
  else if (/^https?:\/\/([\w-]+\.)*(anyflip\.com|fliphtml5\.com|pubhtml5\.com|heyzine\.com|flipsnack\.com)\//i.test(k.u)) { APPS.ebook = { n: esc(r.judul), u: k.u, x: k.u, bt: 'Buka di browser' }; openApp('ebook', src, { max: true }); }
  else window.open(k.u, '_blank', 'noopener');
}
function openItem(r, src) {
  if (!r) return;
  const u = /^https?:/i.test(r.url || '') ? r.url : null, k = u ? mediaKind(u) : null;
  if (u && (r.kategori === 'ebook' || r.kategori === 'teks') && k.k !== 'yt') return openEbook(r, k, src);
  const bacaan = r.kategori === 'teks' || (r.kategori === 'ebook' && r.isi && !u);
  let body = '';
  if (bacaan) body = `<div class="txt arab" dir="auto">${esc(r.isi || '')}</div>`;
  else if (r.isi) body = `<p class="txt">${esc(r.isi)}</p>`;
  if (!bacaan && u) {
    if (k.k === 'yt') body += ytHtml(k.id);
    else if (r.kategori === 'audio') body += `<audio controls preload="none" src="${esc(k.u)}"></audio>`;
    else body += `<a class="btn" href="${esc(u)}" target="_blank" rel="noopener noreferrer">Buka ${esc(r.kategori)}</a>`;
  }
  const m = modal(`<h3>${esc(r.judul)}</h3>${body || '<p class="mu">Belum ada isi.</p>'}`);
  const yv = $('.vid[data-a^="yt:"]', m.el); if (yv) yv.onclick = () => playYt(yv, k.id);
}

V.komunitas = el => {
  const wide = isWide(); let cur = S.arg;
  if (wide && cur === 'chat') cur = 'program';
  if (cur === 'user' && !S.admin) cur = wide ? 'program' : 'chat';
  if (cur === 'usulan') cur = wide ? 'program' : 'chat';
  const tabs = [...(wide ? [] : [['chat', 'Chat']]), ...(S.admin ? [['user', 'User']] : []), ['program', 'Buletin']];
  if (!wide && cur === 'chat') el.dataset.ct = 1;
  el.innerHTML = `<div class="kl">` + head('Komunitas', wide ? 'Buletin jama\'ah' : 'Chat dan buletin') + seg(tabs, cur) + (cur === 'user' && S.admin ? sbar('Cari user…') : '') +
    (cur === 'program'
      ? `<div class="pad"><div class="sec-row"><h2 class="sec">Kabar Jama'ah</h2>${(S.admin || S.wadmin) ? `<button class="mini" data-a="post">${ic('plus', 14)} Postingan</button>` : ''}</div><div class="feed" id="feed">${FSK}</div></div>`
      : '') +
    (cur === 'chat' || cur === 'program' ? '' : `<div class="pad stg" id="ls">${SK}</div>`) + `</div>` + chatHtml();
  chatInit(el);
  if (cur === 'chat') return;
  if (cur === 'program') { loadFeed(); return; }
  if (cur === 'user') {
    if (S.admin) $('#q', el).oninput = renderUsers;
    if (S.admin) { UFIL = 'all'; admLoad(); }
    if (S.admin) load('profiles', (rows, err) => { const ls = $('#ls', el); if (err && ls) ls.innerHTML = `<div class="empty">Gagal memuat.<br>${esc(msg(err))}</div>`; else renderUsers(); });
    else renderUsers();
    return;
  }
};

/* ---------- Chat jama'ah (v6.4): hanya foto bulat; ketuk foto = info singkat ---------- */
let CHC = null, CHT = 0; let CHAT = [];
const CH_TTL = 24 * 3600 * 1000, chFresh = m => Date.now() - new Date(m.created_at).getTime() < CH_TTL;
const chm = d => { const x = new Date(d); return String(x.getHours()).padStart(2, '0') + ':' + String(x.getMinutes()).padStart(2, '0'); };
const dayLbl = d => { const x = new Date(d), t = new Date(), y = new Date(Date.now() - 864e5); const same = (a, b) => a.toDateString() === b.toDateString(); return same(x, t) ? 'Hari ini' : same(x, y) ? 'Kemarin' : x.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }); };
const chatAv = m => m.foto_url ? `<img src="${esc(m.foto_url)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : esc((m.nama || '?')[0].toUpperCase());
function chatHtml() {
  return `<aside class="chatp" id="chat" aria-label="Chat"><div class="ch-h"><b>Chat</b></div><div class="ch-l" id="chl"><div class="empty">Memuat…</div></div>
    <form class="ch-f" id="chf" autocomplete="off"><input id="chi" maxlength="500" placeholder="Tulis pesan…" enterkeyhint="send" autocomplete="off"><button class="ch-s" type="submit" aria-label="Kirim">${ic('send', 20)}</button></form></aside>`;
}
function chatDraw(stick) {
  const l = $('#chl'); if (!l) return;
  CHAT = CHAT.filter(chFresh);
  const near = l.scrollHeight - l.scrollTop - l.clientHeight < 90;
  let html = '', pd = '';
  CHAT.forEach((m, i) => {
    const d = new Date(m.created_at).toDateString(); if (d !== pd) { html += `<div class="ch-d"><span>${dayLbl(m.created_at)}</span></div>`; pd = d; }
    const mine = m.user_id === S.user.id, nx = CHAT[i + 1], last = !nx || nx.user_id !== m.user_id || new Date(nx.created_at).toDateString() !== d;
    html += `<div class="cm${mine ? ' me' : ''}${last ? ' lst' : ''}" data-id="${m.id}">${mine ? '' : last ? `<button class="cav" data-i="${m.id}" aria-label="Lihat profil">${chatAv(m)}</button>` : '<i class="cav sp"></i>'}<div class="cb">${esc(m.isi)}<time>${chm(m.created_at)}</time></div></div>`;
  });
  l.innerHTML = html || '<div class="empty">Belum ada obrolan.<br>Ayo mulai dengan salam.</div>';
  if (stick || near) l.scrollTop = l.scrollHeight;
}
function chatPush(m) { if (!m || CHAT.some(x => x.id === m.id)) return; CHAT.push(m); CHAT.sort((a, b) => new Date(a.created_at) - new Date(b.created_at)); if (CHAT.length > 200) CHAT.shift(); chatDraw(m.user_id === S.user.id); lsSave('chat', CHAT.slice(-60)); }
function chatDel(id) { CHAT = CHAT.filter(x => x.id !== id); chatDraw(); lsSave('chat', CHAT.slice(-60)); }
function chatStop() { clearInterval(CHT); CHT = 0; if (CHC) { try { sb.removeChannel(CHC); } catch { } CHC = null; } }
function chatLive() {
  if (!CHT) CHT = setInterval(() => { if (!$('#chl')) { chatStop(); return; } if (CHAT.some(m => !chFresh(m))) chatDraw(); }, 30000);
  if (CHC) return;
  CHC = sb.channel('nawa-chat').on('postgres_changes', { event: '*', schema: 'public', table: 'chat' }, p => {
    if (!$('#chl')) { chatStop(); return; }
    if (p.eventType === 'INSERT') { if (!WIL.length || (p.new.wilayah_id || null) === curW()) chatPush(p.new); } else if (p.eventType === 'DELETE' && p.old) chatDel(p.old.id);
  }).subscribe(() => { });
}
async function chatLoad() {
  const { data, error } = await wQc(sb.from('chat').select('*')).gt('created_at', new Date(Date.now() - CH_TTL).toISOString()).order('created_at', { ascending: false }).limit(80);
  if (!$('#chl')) return;
  if (error) { if (!CHAT.length) $('#chl').innerHTML = `<div class="empty">${OFF ? 'Perlu internet untuk membuka chat' : 'Gagal memuat chat.<br>' + esc(msg(error))}</div>`; return; }
  CHAT = (data || []).sort((a, b) => new Date(a.created_at) - new Date(b.created_at)); lsSave('chat', CHAT.slice(-60)); chatDraw(true);
}
function chatInfo(m) {
  if (!m) return;
  const t = TONES[m.tema] ? TONES[m.tema].n : 'Milky';
  const mo = modal(`<div class="cpi"><div class="avbig">${chatAv(m)}</div><b>${esc(m.nama || 'Anggota')}</b><span>${esc(t)}</span></div>`); mo.el.classList.add('cpo');
}
function chatInit(el) {
  if (!$('#chat', el) || !S.user) return;
  CHAT = (lsRead('chat') || []).filter(chFresh); chatDraw(true); chatLoad(); chatLive();
  const l = $('#chl', el), f = $('#chf', el), inp = $('#chi', el);
  l.onclick = e => {
    const av = e.target.closest('.cav'); if (av && av.dataset.i) { chatInfo(CHAT.find(x => String(x.id) === av.dataset.i)); return; }
    const cb = e.target.closest('.cb'); if (!cb) return;
    const id = cb.parentElement.dataset.id, m = CHAT.find(x => String(x.id) === id); if (!m) return;
    if (S.admin || m.user_id === S.user.id || (S.wadmin && m.wilayah_id === S.wadmin.id)) confirmBox('Hapus pesan ini?', async () => { if (needNet()) return; const { error } = await sb.from('chat').delete().eq('id', m.id); if (error) toast('Gagal menghapus'); else chatDel(m.id); });
  };
  let busy = false;
  f.onsubmit = async e => {
    e.preventDefault(); const t = inp.value.trim(); if (!t || busy || needNet()) return;
    busy = true; inp.value = ''; inp.focus();
    const { data, error } = await sb.from('chat').insert({ isi: t.slice(0, 500), nama: (S.profile && S.profile.nama) || (S.admin ? 'Admin' : 'Anggota'), foto_url: (S.profile && S.profile.foto_url) || null, tema: getTone(), ...(WIL.length ? { wilayah_id: curW() } : {}) }).select().single();
    setTimeout(() => { busy = false; }, 500);
    if (error) { inp.value = t; toast('Pesan belum terkirim'); return; }
    if (data) chatPush(data);
  };
}
matchMedia('(min-width:768px) and (min-height:480px)').addEventListener?.('change', () => { if (S.route === 'komunitas') go('komunitas', undefined, true); });

/* ---------- Daftar User (hanya lihat) + status aktif ---------- */
let PCH = null; const ONLINE = new Map();
// Penanda admin (master dan admin wilayah) untuk daftar User; hanya dimuat untuk master
let ADMS = { ids: new Set(), em: new Set() }, UFIL = 'all';
document.addEventListener('click', e => { const t = e.target.closest('[data-uf]'); if (t) { UFIL = t.dataset.uf; renderUsers(); } });
const isAdm = p => !!p && (ADMS.ids.has(p.id) || (!!p.email && ADMS.em.has(String(p.email).toLowerCase())));
async function admLoad() {
  try {
    const [a, w] = await Promise.all([sb.from('admins').select('user_id'), sb.from('wilayah_admin').select('user_id,email,aktif')]);
    const wr = (w.data || []).filter(x => x.aktif);
    ADMS = { ids: new Set([...(a.data || []).map(x => x.user_id), ...wr.filter(x => x.user_id).map(x => x.user_id)]), em: new Set(wr.map(x => String(x.email || '').toLowerCase())) };
  } catch { }
  renderUsers();
}
function startPresence() {
  if (PCH || !S.user) return;
  const ch = sb.channel('nawa-online', { config: { presence: { key: S.user.id } } });
  ch.on('presence', { event: 'sync' }, () => {
    ONLINE.clear();
    for (const [k, arr] of Object.entries(ch.presenceState())) {
      const m = arr[arr.length - 1];
      if (m && m.nama) ONLINE.set(k, { nama: m.nama, foto: m.foto || null });
    }
    renderUsers();
  });
  ch.subscribe(st => { if (st === 'SUBSCRIBED') trackMe(); });
  PCH = ch;
}
function trackMe() { if (PCH && !S.admin && S.profile) PCH.track({ nama: S.profile.nama, foto: S.profile.foto_url || null }).catch(() => { }); }
function stopPresence() { chatStop(); if (PCH) { sb.removeChannel(PCH); PCH = null; } ONLINE.clear(); }
function userCard(p, online, admin, me) {
  const av = p.foto_url ? `<img src="${esc(p.foto_url)}" alt="" referrerpolicy="no-referrer">` : esc((p.nama || '?')[0].toUpperCase());
  return `<div class="card row urow${admin ? ' tap' : ''}"${admin ? ` data-a="usr:${p.id}"` : ''}><div class="uav">${av}${online ? '<i class="od"></i>' : ''}</div><div class="bd"><b>${esc(p.nama)}${me ? ' <span class="me">(Anda)</span>' : ''}${admin && isAdm(p) ? ' <span class="me">Admin</span>' : ''}</b>${admin ? `<small>${esc(ident(p))}</small>${p.alamat ? `<small>${esc(p.alamat)}</small>` : ''}` : '<small>Sedang aktif</small>'}</div></div>`;
}
function renderUsers() {
  const ls = $('#ls'); if (!ls || S.route !== 'komunitas' || S.arg !== 'user') return;
  let html; const q = qv();
  if (S.admin) {
    const rows = cache.profiles; if (!rows) return;
    rows.forEach(r => ROWS['profiles:' + r.id] = r);
    // Mengetik "admin" di pencarian menampilkan semua admin
    let fl = q ? rows.filter(r => hit([r.nama, r.wa, showWa(r.wa), r.email, r.alamat], q) || (q === 'admin' && isAdm(r))) : rows;
    const nOn = rows.filter(r => ONLINE.has(r.id)).length, nAd = rows.filter(isAdm).length;
    if (UFIL === 'on') fl = fl.filter(r => ONLINE.has(r.id)); else if (UFIL === 'adm') fl = fl.filter(isAdm);
    const chip = (k, n, t) => `<button type="button" class="sf${UFIL === k ? ' on' : ''}" data-uf="${k}"><b>${n}</b> ${t}</button>`;
    html = `<div class="sumline">${chip('all', rows.length, 'terdaftar')} · ${chip('on', nOn, 'aktif')} · ${chip('adm', nAd, 'admin')}</div>` +
      (fl.length ? fl.map(r => userCard(r, ONLINE.has(r.id), true)).join('') : `<div class="empty">${q ? 'User tidak ditemukan' : UFIL === 'on' ? 'Belum ada user yang sedang aktif' : UFIL === 'adm' ? 'Belum ada admin' : 'Belum ada user terdaftar'}</div>`);
  } else {
    const list = [...ONLINE.entries()].map(([id, m]) => ({ id, nama: m.nama, foto_url: m.foto })).filter(r => hit([r.nama], q)).sort((a, b) => (a.id === S.user.id ? -1 : b.id === S.user.id ? 1 : a.nama.localeCompare(b.nama)));
    html = `<div class="sumline"><b>${list.length}</b> user sedang aktif</div>` + (list.length ? list.map(r => userCard(r, true, false, r.id === S.user.id)).join('') : '<div class="empty">' + (q ? 'User tidak ditemukan' : OFF ? 'Perlu internet untuk melihat user aktif' : 'Memuat…') + '</div>');
  }
  const first = !ls.dataset.p; ls.dataset.p = 1;
  if (!first) ls.classList.add('nostg');
  ls.innerHTML = html;
  if (first) [...ls.children].slice(0, 10).forEach((c, i) => c.style.setProperty('--i', i));
}
function userInfo(p) {
  if (!S.admin || !p) return;
  const av = p.foto_url ? `<img src="${esc(p.foto_url)}" alt="" referrerpolicy="no-referrer">` : esc((p.nama || '?')[0].toUpperCase());
  const on = ONLINE.has(p.id);
  const tgl = p.created_at ? new Date(p.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '-';
  const row = (l, v) => `<div class="ir"><span>${l}</span><b>${esc(v || '-')}</b></div>`;
  const um = modal(`<div class="ui"><div class="avbig">${av}</div><h3>${esc(p.nama)}</h3>${p.email ? '<div style="margin:2px 0 8px"><button class="mini" data-addadm>Add as admin</button></div>' : ''}<span class="stc ${on ? 'g' : ''}">${on ? 'Sedang aktif' : 'Tidak aktif'}</span></div>` +
    row(p.wa ? 'No. WhatsApp' : 'Email', ident(p)) + (p.alamat ? row('Alamat', p.alamat) : '') + row('Terdaftar sejak', tgl));
  const ab = $('[data-addadm]', um.el); if (ab) ab.onclick = () => { um.close(); wilAdd(document, p.email); };
}
function openImg(r) { if (r) modal(`<div class="lb"><img src="${esc(r.foto_url)}" alt="">${r.judul ? `<p style="margin-top:10px">${esc(r.judul)}</p>` : ''}</div>`); }

/* ---------- Dukungan (QRIS untuk developer) ---------- */
async function showQris(box, url) {
  if (!url) { box.innerHTML = '<div class="empty" style="padding:26px 10px">QRIS belum dipasang</div>'; return; }
  let src = url; const cached = await fileGet(url);
  if (cached) src = URL.createObjectURL(cached);
  box.innerHTML = `<img src="${esc(src)}" alt="QRIS dukungan untuk pengembang Nawa" data-fb="g">`;
  if (!cached && navigator.onLine && /^https?:/i.test(url)) (async () => { try { const r = await fetch(url); if (r.ok) await (await caches.open(FILES)).put(url, r); } catch { } })();
}
async function qrisSave(url) {
  try {
    let b = await fileGet(url);
    if (!b) { const r = await fetch(url); if (!r.ok) throw 0; b = await r.blob(); }
    const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'QRIS-Nawa.' + ((b.type || '').split('/')[1] || 'png').replace('jpeg', 'jpg');
    document.body.appendChild(a); a.click(); a.remove(); toast('Gambar QRIS disimpan');
  } catch { window.open(url, '_blank'); }
}
async function qrisSet(url, done) {
  const old = lsRead('qris');
  const { error } = await sb.from('app_settings').upsert({ key: 'qris_url', value: url, updated_at: new Date().toISOString() });
  if (error) throw error;
  lsSave('qris', url);
  const o = old && old.split('/media/')[1]; if (o) sb.storage.from('media').remove([decodeURIComponent(o.split('?')[0])]).catch(() => { });
  toast('QRIS tersimpan'); done(url);
}
function dukunganView(ls) {
  ls.innerHTML = `<div class="card sup">
    <div class="sup-h"><button class="hbtn" data-a="app:eson" aria-label="Lihat portofolio pengembang">${ic('heart', 22)}</button><h3>Dukung Pengembang Nawa</h3></div>
    <p>Nawa dibuat dengan niat berbagi: gratis untuk seluruh jama'ah dan tanpa iklan. Kalau aplikasi ini terasa bermanfaat untuk sholawat dan kegiatan kita, dukunganmu jadi semangat besar bagi pengembang untuk terus merawat dan menambah fitur-fitur baru.</p>
    <p>Berapa pun nilainya sangat berarti, dan doa baikmu sudah lebih dari cukup. Jazakumullahu khairan.</p>
    <div class="qr" id="qr"><div class="empty" style="padding:26px 10px">Memuat QRIS…</div></div>
    <div id="qa" class="qbt"></div>
    <ol class="how"><li>Simpan gambar QRIS di atas</li><li>Buka aplikasi bank atau e-wallet, pilih Bayar atau Scan QRIS</li><li>Pilih gambar QRIS dari galeri, lalu isi nominal sukarela</li></ol></div>`;
  const qr = $('#qr', ls), qa = $('#qa', ls);
  const draw = url => {
    showQris(qr, url);
    qa.innerHTML = (url ? '<button class="btn" id="qs">Simpan Gambar QRIS</button>' : '') +
      (S.admin ? `<button class="btn ghost" id="qu">${url ? 'Ganti QRIS' : 'Pasang QRIS (tautan)'}</button>` : '');
    const qs = $('#qs', qa); if (qs) qs.onclick = () => qrisSave(url);
    const qu = $('#qu', qa);
    if (qu) qu.onclick = () => { if (!needNet()) askUrl('QRIS Dukungan', 'Tempel tautan gambar QRIS dari situs mana saja.', url, u => qrisSet(u, draw)); };
  };
  draw(lsRead('qris') || null);
  if (navigator.onLine) sb.from('app_settings').select('value').eq('key', 'qris_url').maybeSingle().then(({ data, error }) => {
    if (error || !$('#qr', ls)) return;
    const u = data?.value || null; if (u !== (lsRead('qris') || null)) { lsSave('qris', u); draw(u); }
  });
}

/* ---------- Visible: jumlah perangkat yang sedang membuka Nawa (langsung/live) ---------- */
const VID = Math.random().toString(36).slice(2) + Date.now().toString(36);
let VCH = null, VSUB = false; const VIS = { total: null, g: 0, m: 0, cb: null };
function visTrack() { if (VCH && VSUB) VCH.track({ k: S.user ? 'm' : 'g' }).catch(() => { }); }
function visStart() {
  if (VCH) return visTrack();
  if (!navigator.onLine) return;
  const ch = sb.channel('nawa-visible', { config: { presence: { key: VID } } });
  ch.on('presence', { event: 'sync' }, () => {
    let g = 0, m = 0;
    for (const arr of Object.values(ch.presenceState())) { const x = arr[arr.length - 1]; if (x && x.k === 'm') m++; else g++; }
    VIS.g = g; VIS.m = m; VIS.total = g + m; if (VIS.cb) VIS.cb();
  });
  ch.subscribe(st => { if (st === 'SUBSCRIBED') { VSUB = true; visTrack(); } });
  VCH = ch;
}
window.addEventListener('online', () => { if (typeof sb !== 'undefined') visStart(); });
function visibleView(ls) {
  ls.innerHTML = `<div class="card vz"><div class="vi">${ic('users', 26)}</div><div class="vn" id="vn">…</div>
    <b>perangkat sedang membuka Nawa</b>
    <div class="vrow"><span><b id="vg">0</b> tamu (tanpa login)</span><span><b id="vm">0</b> anggota</span></div>
    <small class="mu">Dihitung langsung. Satu HP atau tab terhitung satu perangkat, dan tidak ada data pribadi yang disimpan.</small></div>`;
  const upd = () => {
    if (!$('#vn', ls)) { VIS.cb = null; return; }
    if (VIS.total == null) { $('#vn', ls).textContent = navigator.onLine ? '…' : '–'; return; }
    $('#vn', ls).textContent = VIS.total; $('#vg', ls).textContent = VIS.g; $('#vm', ls).textContent = VIS.m;
  };
  VIS.cb = upd; upd(); visStart();
}

V.dukung = el => {
  const cur = S.arg;
  el.innerHTML = head('Support', 'Dukungan, visible, dan laporan kegiatan') + seg([['dukungan', 'Dukungan'], ['visible', 'Visible'], ['laporan', 'Laporan']], cur) +
    `<div class="pad stg" id="ls">${SK}</div>` + (cur === 'dukungan' || cur === 'visible' ? '' : fab(cur));
  if (cur === 'dukungan') return dukunganView($('#ls', el));
  if (cur === 'visible') return visibleView($('#ls', el));
  load(cur, (rows, err) => {
    const ls = $('#ls', el); if (!ls) return;
    if (cur === 'donasi') fill(ls, cur, rows, err, r => `<div class="card row"><div class="bd"><b>${esc(r.nama_kanal)}</b>${r.nomor ? `<b style="font-size:18px;letter-spacing:.5px;margin-top:2px">${esc(r.nomor)}</b>` : ''}${r.atas_nama ? `<small>a.n. ${esc(r.atas_nama)}</small>` : ''}${r.keterangan ? `<small>${esc(r.keterangan)}</small>` : ''}</div>${r.nomor ? `<div class="adm"><button data-a="copy" data-v="${esc(r.nomor)}" aria-label="Salin">${ic('copy', 18)}</button></div>` : ''}${admBtns(cur, r)}</div>`, 'Belum ada kanal infaq');
    else fill(ls, cur, rows, err, r => `<div class="card row"><div class="bd"><b>${esc(r.judul)}</b>${r.tanggal ? `<small>${esc(fmtDate(r.tanggal))}</small>` : ''}${r.isi ? `<small class="txt" style="margin-top:6px;white-space:pre-wrap">${esc(r.isi)}</small>` : ''}</div>${admBtns(cur, r)}</div>`, 'Belum ada laporan');
  });
};

V.profil = el => {
  const p = S.profile, th = localStorage.getItem('nawa_theme') || 'auto';
  const photo = p?.foto_url ? `<img src="${esc(p.foto_url)}" alt="" referrerpolicy="no-referrer">` : esc((p?.nama || 'A')[0].toUpperCase());
  el.innerHTML = `<div class="pad stg">
    <div class="card idcard"><div class="avwrap"><div class="avbig">${S.admin ? ic('shield', 40) : photo}</div>${S.admin ? '' : `<button class="camb" data-a="photo" aria-label="Ganti foto">${ic('camera', 17)}</button>`}</div>
      <b style="font-size:18px">${esc(S.admin ? 'Administrator' : p.nama)}</b><small>${esc(S.admin ? S.user.email : ident(p))}</small>${S.admin ? '<span class="badge">Admin</span>' : '<span class="badge">Anggota</span>'}</div>
    ${S.admin ? '' : `<div class="card"><h2 class="sec" style="margin:0 0 10px">Keanggotaan</h2>
      <form id="fp"><label class="fld"><span>Nama</span><input value="${esc(p.nama)}" disabled></label>
      <label class="fld"><span>${p.wa ? 'No. WhatsApp' : 'Email'}</span><input value="${esc(ident(p))}" disabled></label></form></div>`}
    ${S.wsub ? `<h2 class="sec">Admin Wilayah</h2><div class="card"><b>${esc(S.wsub.nama)}</b><small class="mu" style="display:block;margin-top:4px">Kabar, agenda, buletin, banner, dan chat yang kamu buat hanya tampil untuk user di wilayah ini (radius ${esc(S.wsub.rad_km)} km).</small></div><h2 class="sec">Langganan</h2><div class="card" id="lg"></div>` : ''}
    ${(S.admin || S.wadmin) ? `<h2 class="sec">Kelola Kabar Berjalan</h2><div class="card"><div id="kb"></div><button class="btn" style="margin-top:12px" data-a="add:pengumuman">+ Tambah Kabar</button></div>` : ''}
    ${S.admin ? `<h2 class="sec">Admin Wilayah</h2><div class="card"><div id="wl"></div><p class="mu" style="margin:10px 0 0">Untuk menambah admin: buka Komunitas, ketuk pengguna, lalu pilih "Add as admin". Admin baru mendapat uji coba 24 jam.</p></div>` : ''}
    <h2 class="sec">Tampilan</h2>
    <div class="card" style="padding:4px 0 10px">${seg([['auto', 'Otomatis'], ['light', 'Terang'], ['dark', 'Gelap']], th).replace(/data-a="arg:/g, 'data-a="theme:')}</div>
    <div class="card" style="padding:0 14px"><button class="lrow tonerow" data-a="tone" style="border-top:0">${ic('palette')}<span style="flex:1">Tema</span><small class="mu">${TONES[getTone()].n} ›</small></button></div>
    <div class="card" style="padding:0 14px"><button class="lrow" data-a="lang" style="border-top:0">${ic('globe')}<span style="flex:1">Bahasa</span><small class="mu">${NLANG === 'en' ? 'English' : GTON ? 'Google Terjemahan' : 'Indonesia'} ›</small></button></div>
    <div class="card" style="padding:0 14px"><button class="lrow" data-a="adzan" style="border-top:0">${ic('bell')}<span style="flex:1">Adzan</span><small class="mu">${adzGet().on || adzGet().bg ? 'Aktif' : 'Mati'} ›</small></button></div>
    <div class="card" style="padding:4px 14px">
      ${standalone() ? '' : `<button class="lrow" data-a="install">${ic('download')}Cara Install Aplikasi</button>`}
      <button class="lrow" data-a="update">${ic('refresh')}Periksa Pembaruan</button>
      <button class="lrow" data-a="go:dukung:dukungan">${ic('heart')}Support Developer</button>
      <button class="lrow out" data-a="logout">${ic('logout')}Keluar</button></div>
    ${S.admin ? '' : '<div class="dz-end"><button data-a="delacc">Hapus akun</button></div>'}
  </div>`;
  if (S.admin) wilPanel(el);
  if (S.wsub) lgDraw(el);
  if (S.admin || S.wadmin) load('pengumuman', rows => {
    const kb = $('#kb', el); if (!kb || !rows) return;
    rows = rows.filter(r => S.admin ? !r.wilayah_id : r.wilayah_id === S.wadmin.id);
    rows.forEach(r => ROWS['pengumuman:' + r.id] = r);
    kb.innerHTML = rows.map(r => `<div class="kr"><small>${esc(r.isi)}</small>${admBtns('pengumuman', r)}</div>`).join('') || '<div class="empty" style="padding:10px">Belum ada kabar</div>';
  });
};

/* ---------- Sholawat Hari Ini ---------- */
const DZ = [
  ['اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ', 'Ya Allah, limpahkanlah rahmat kepada junjungan kami Nabi Muhammad dan keluarganya.'],
  ['صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', 'Semoga rahmat dan keselamatan Allah tercurah kepada beliau.'],
  ['حَسْبُنَا اللهُ وَنِعْمَ الْوَكِيلُ', 'Cukuplah Allah bagi kami, dan Dia sebaik-baik pelindung.']
];
const dzikirCard = () => {
  const d = DZ[Math.floor(Date.now() / 864e5) % DZ.length];
  return `<div class="dz"><span class="chip2">Sholawat Hari Ini</span><p class="arab" dir="rtl" lang="ar">${d[0]}</p><small>${d[1]}</small></div>`;
};

/* ---------- Postingan Beranda ---------- */
let FEED = null;
const FSK = '<div class="sk" style="height:220px"></div>';
const busy = new Set();
const ago = t => {
  const s = (Date.now() - new Date(t)) / 1000;
  if (s < 60) return 'baru saja'; if (s < 3600) return Math.floor(s / 60) + ' mnt lalu';
  if (s < 86400) return Math.floor(s / 3600) + ' jam lalu'; if (s < 604800) return Math.floor(s / 86400) + ' hari lalu';
  return new Date(t).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
};
function ytId(u) {
  u = (u || '').trim(); if (!u) return null;
  try {
    const x = new URL(/^https?:\/\//i.test(u) ? u : 'https://' + u);
    const h = x.hostname.replace(/^(www\.|m\.|music\.)/, '');
    let id = null;
    if (h === 'youtu.be') id = x.pathname.slice(1).split('/')[0];
    else if (h === 'youtube.com' || h === 'youtube-nocookie.com') {
      if (x.pathname === '/watch') id = x.searchParams.get('v');
      else { const m = x.pathname.match(/^\/(?:shorts|embed|live|v)\/([^/?#]+)/); if (m) id = m[1]; }
    }
    return id && /^[\w-]{11}$/.test(id) ? id : null;
  } catch { return null; }
}
const ytThumb = id => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const ytHtml = (id, sh) => `<div class="vid${sh ? ' short' : ''}" data-a="yt:${esc(id)}" role="button" aria-label="Putar video"><img loading="lazy" src="${ytThumb(esc(id))}" alt=""><span class="play"><svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg></span></div>`;
function playYt(t, id) {
  if (!/^[\w-]{11}$/.test(id)) return;
  t.removeAttribute('data-a');
  t.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1" title="Video" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
}
const linkCard = (u, pdf) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer" class="lnk">${ic(pdf ? 'book' : 'link', 22)}<span><b>${esc(hostOf(u))}</b><small>${pdf ? 'Dokumen PDF' : 'Tautan'}</small></span><i>Buka</i></a>`;
function mediaHtml(p) {
  if (p.youtube_id) return ytHtml(p.youtube_id);
  if (p.video_url) return `<video class="pvid" controls preload="metadata" playsinline src="${esc(p.video_url)}"></video>`;
  const u = p.media_url;
  if (u && /^https?:/i.test(u)) {
    const k = mediaKind(u);
    if (k.k === 'yt') return ytHtml(k.id, k.s);
    if (k.k === 'img') return `<img class="pimg" loading="lazy" src="${esc(k.u)}" alt="" data-fb="post">`;
    if (k.k === 'vid') return `<video class="pvid" controls preload="metadata" playsinline src="${esc(k.u)}"></video>`;
    if (k.k === 'aud') return `<audio class="paud" controls preload="none" src="${esc(k.u)}"></audio>`;
    if (k.k === 'tt' || k.k === 'drive') return `<div class="vid emb ${k.k}" data-a="emb:${p.id}" role="button" aria-label="Tampilkan"><span class="embl">${k.k === 'tt' ? 'TikTok' : 'Google Drive'}</span><span class="play"><svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg></span></div>`;
    return linkCard(k.u, k.k === 'pdf');
  }
  return p.gambar_url ? `<img class="pimg" loading="lazy" src="${esc(p.gambar_url)}" alt="" data-fb="post">` : '';
}
function playEmb(t, id) {
  const p = FEED?.find(x => x.id === id), k = p?.media_url && mediaKind(p.media_url); if (!k) return;
  const src = k.k === 'tt' ? `https://www.tiktok.com/embed/v2/${k.id}` : k.k === 'drive' ? `https://drive.google.com/file/d/${k.id}/preview` : null; if (!src) return;
  t.removeAttribute('data-a'); t.removeAttribute('role');
  t.innerHTML = `<iframe src="${src}" title="Konten" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
}
function postHtml(p) {
  return `<article class="post" data-id="${p.id}">
    <div class="ph"><img src="tile.png" alt=""><div><b>Nawa</b><small>${ago(p.created_at)}</small></div>${wCan('posts', p) ? `<div class="adm"><button class="dl" data-a="delpost:${p.id}" aria-label="Hapus">${ic('trash', 18)}</button></div>` : ''}</div>
    ${mediaHtml(p)}
    ${p.isi ? `<p class="pt">${esc(p.isi)}</p>` : ''}
    <div class="pa"><button data-a="like:${p.id}" class="${p.liked ? 'liked' : ''}" aria-label="Suka">${ic('heart', 22)}<span>${p.likes}</span></button><button data-a="coms:${p.id}" aria-label="Komentar">${ic('comment', 22)}<span>${p.coms}</span></button></div>
  </article>`;
}
function renderFeed() {
  const box = $('#feed'); if (!box || !FEED) return;
  box.innerHTML = FEED.length ? FEED.map(postHtml).join('') : '<div class="empty">Belum ada postingan</div>';
}
function paintPost(p) {
  const a = $(`.post[data-id="${p.id}"]`); if (!a) return;
  const [lb, cb] = $$('.pa button', a);
  lb.classList.toggle('liked', p.liked); $('span', lb).textContent = p.likes; $('span', cb).textContent = p.coms;
}
async function fetchFeed() {
  const { data: posts, error } = await wQ(sb.from('posts').select('*')).order('created_at', { ascending: false }).limit(20);
  if (error) throw error;
  if (!posts.length) return [];
  const ids = posts.map(p => p.id);
  const r = await sb.rpc('post_stats', { p_ids: ids });
  if (!r.error && Array.isArray(r.data)) {
    const st = new Map(r.data.map(x => [x.post_id, x]));
    return posts.map(p => { const x = st.get(p.id) || {}; return { ...p, likes: Number(x.likes) || 0, coms: Number(x.coms) || 0, liked: !!x.liked }; });
  }
  if (!S.user) return posts.map(p => ({ ...p, likes: 0, coms: 0, liked: false }));
  const [la, ka] = await Promise.all([sb.from('post_likes').select('post_id,user_id').in('post_id', ids), sb.from('post_comments').select('post_id').in('post_id', ids)]);
  const L = la.data || [], K = ka.data || [];
  return posts.map(p => ({ ...p, likes: L.filter(x => x.post_id === p.id).length, liked: L.some(x => x.post_id === p.id && x.user_id === S.user.id), coms: K.filter(x => x.post_id === p.id).length }));
}
function loadFeed() {
  if (!FEED) { const c = lsRead('feed'); if (Array.isArray(c)) FEED = c; }
  if (FEED) { renderFeed(); updNotif(); }
  fetchFeed().then(f => { if (navigator.onLine) setOff(false); if (!FEED || JSON.stringify(FEED) !== JSON.stringify(f)) { FEED = f; lsSave('feed', f); renderFeed(); } updNotif(); })
    .catch(err => { if (isNet(err)) setOff(true); if (!FEED) { const b = $('#feed'); if (b) b.innerHTML = `<div class="empty">Gagal memuat postingan.<br>${esc(msg(err))}</div>`; } });
}
async function toggleLike(id) {
  if (!S.user) return needLogin();
  if (needNet()) return;
  const p = FEED?.find(x => x.id === id); if (!p || busy.has(id)) return;
  busy.add(id); const was = p.liked;
  p.liked = !was; p.likes += was ? -1 : 1; paintPost(p);
  const { error } = was ? await sb.from('post_likes').delete().eq('post_id', id).eq('user_id', S.user.id) : await sb.from('post_likes').insert({ post_id: id, user_id: S.user.id });
  busy.delete(id);
  if (error) { p.liked = was; p.likes += was ? 1 : -1; paintPost(p); toast(msg(error)); }
}
async function deletePost(id) {
  const p = FEED?.find(x => x.id === id);
  const { error } = await sb.from('posts').delete().eq('id', id);
  if (error) return toast(msg(error));
  if (p?.video_url) { const n = p.video_url.split('/videos/')[1]; if (n) sb.storage.from('videos').remove([decodeURIComponent(n.split('?')[0])]); }
  if (p?.gambar_url) { const n = p.gambar_url.split('/posts/')[1]; if (n) sb.storage.from('posts').remove([decodeURIComponent(n.split('?')[0])]); }
  FEED = FEED.filter(x => x.id !== id); renderFeed(); toast('Postingan dihapus');
}
function composePost() {
  if (needNet()) return;
  const m = modal(`<h3>Buat Postingan</h3><form>
    <label class="fld"><span>Tulisan</span><textarea name="isi" rows="4" maxlength="2000"></textarea></label>
    <label class="fld"><span>Tautan konten (opsional)</span><input name="u" inputmode="url" autocomplete="off" placeholder="https://… foto, video, YouTube, TikTok, Drive, dll."></label>
    <div class="pv" id="pv"></div><small class="mu" id="pvn" style="display:block;margin-bottom:10px"></small>
    <button class="btn">Posting</button></form>`);
  const NM = { yt: 'Video YouTube', ys: 'YouTube Short (tampil vertikal)', tt: 'Video TikTok', drive: 'Google Drive', img: 'Foto', vid: 'Video', aud: 'Audio', pdf: 'Dokumen PDF', link: 'Tautan biasa (tampil sebagai kartu)' };
  let tm = 0;
  const showPv = () => {
    const x = normUrl($('[name=u]', m.el).value), pv = $('#pv', m.el), nn = $('#pvn', m.el);
    if (!x) { pv.innerHTML = ''; nn.textContent = ''; return; }
    const k = mediaKind(x); nn.textContent = 'Terdeteksi: ' + NM[k.k === 'yt' && k.s ? 'ys' : k.k];
    pv.innerHTML = k.k === 'yt' ? `<img style="${k.s ? 'max-height:240px;width:auto;margin:0 auto;display:block' : ''}" src="${ytThumb(k.id)}" alt="">` : k.k === 'img' ? `<img src="${esc(k.u)}" alt="" data-fb="g">` : '';
  };
  $('[name=u]', m.el).addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(showPv, 350); });
  $('form', m.el).onsubmit = async e => {
    e.preventDefault();
    const fd = new FormData(e.target), isi = fd.get('isi').trim(), raw = (fd.get('u') || '').trim(), x = raw ? normUrl(raw) : null;
    if (raw && !x) return toast('Tautan tidak valid');
    if (!isi && !x) return toast('Tulis sesuatu atau tempel tautan konten');
    const btn = $('form>.btn', m.el); btn.disabled = true; btn.textContent = 'Memposting…';
    try {
      const row = { isi: isi || null };
      if (S.wadmin && !S.admin) row.wilayah_id = S.wadmin.id;
      if (x) { const k = mediaKind(x); if (k.k === 'yt' && !k.s) row.youtube_id = k.id; else row.media_url = k.u; }
      const { error } = await sb.from('posts').insert(row);
      if (error) throw error;
      m.close(); toast('Terposting');
      fetchFeed().then(f => { FEED = f; lsSave('feed', f); renderFeed(); updNotif(); });
    } catch (err) { toast(msg(err)); btn.disabled = false; btn.textContent = 'Posting'; }
  };
}
async function openComments(id) {
  if (!S.user) return needLogin();
  if (needNet()) return;
  const m = modal(`<h3>Komentar</h3><div class="cl2" id="cl"><small>Memuat…</small></div>
    <form class="cf" id="cf"><input name="t" maxlength="500" placeholder="Tulis komentar…" autocomplete="off" required><button class="btn" style="width:auto;padding:0 18px">Kirim</button></form>`);
  const draw = async () => {
    const { data, error } = await sb.from('post_comments').select('*').eq('post_id', id).order('created_at', { ascending: true });
    const cl = $('#cl', m.el); if (!cl) return;
    if (error) { cl.innerHTML = `<small>${esc(msg(error))}</small>`; return; }
    cl.innerHTML = data.length ? data.map(c => `<div class="cm"><div><b>${esc(c.nama)}</b> <small style="display:inline">· ${ago(c.created_at)}</small><p>${esc(c.isi)}</p></div>${S.admin || c.user_id === S.user.id ? `<div class="adm"><button class="dl" data-cd="${c.id}" aria-label="Hapus">${ic('trash', 16)}</button></div>` : ''}</div>`).join('') : '<small>Belum ada komentar. Jadi yang pertama!</small>';
    const p = FEED?.find(x => x.id === id); if (p) { p.coms = data.length; paintPost(p); }
    cl.scrollTop = cl.scrollHeight;
  };
  m.el.addEventListener('click', async e => {
    const b = e.target.closest('[data-cd]'); if (!b) return;
    const { error } = await sb.from('post_comments').delete().eq('id', b.dataset.cd);
    if (error) return toast(msg(error)); draw();
  });
  $('#cf', m.el).onsubmit = async e => {
    e.preventDefault(); const inp = e.target.t, t = inp.value.trim(); if (!t) return;
    inp.disabled = true;
    const { error } = await sb.from('post_comments').insert({ post_id: id, user_id: S.user.id, isi: t });
    inp.disabled = false;
    if (error) return toast(msg(error));
    inp.value = ''; draw();
  };
  draw();
}

/* ---------- Foto profil ---------- */
function pickBlob() {
  return new Promise(res => {
    const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*';
    i.onchange = async () => {
      const f = i.files[0]; if (!f) return res(null);
      try {
        const bm = await createImageBitmap(f), s = Math.min(bm.width, bm.height), z = 512;
        const c = document.createElement('canvas'); c.width = c.height = z;
        c.getContext('2d').drawImage(bm, (bm.width - s) / 2, (bm.height - s) / 2, s, s, 0, 0, z, z);
        c.toBlob(b => res(b), 'image/jpeg', .85);
      } catch { res(null); }
    };
    i.click();
  });
}
async function uploadAvatar(blob) {
  const path = `${S.user.id}/avatar.jpg`;
  const { error } = await sb.storage.from('avatars').upload(path, blob, { upsert: true, contentType: 'image/jpeg' });
  if (error) throw error;
  return sb.storage.from('avatars').getPublicUrl(path).data.publicUrl + '?v=' + Date.now();
}
async function changePhoto() {
  if (needNet()) return;
  const blob = await pickBlob(); if (!blob) return;
  try {
    toast('Mengunggah foto…');
    const url = await uploadAvatar(blob);
    const { error } = await sb.from('profiles').update({ foto_url: url }).eq('id', S.user.id);
    if (error) throw error;
    S.profile.foto_url = url; updAv(); trackMe(); refresh(); toast('Foto diperbarui');
  } catch (e) { toast(msg(e)); }
}
// Hapus akun: 3 langkah (peringatan → ketik nama akun persis → hapus permanen)
function deleteAccount() {
  if (needNet() || !S.profile) return;
  const nama = (S.profile.nama || '').trim();
  const m1 = modal(`<h3>Hapus akun?</h3><p>Akunmu akan dihapus <b>permanen</b>: profil, foto, komentar dan sukamu ikut terhapus. Tindakan ini tidak bisa dibatalkan.</p>
    <button class="btn dng" id="d1">Lanjutkan</button><button class="btn ghost" id="d0">Batal</button>`);
  $('#d0', m1.el).onclick = m1.close;
  $('#d1', m1.el).onclick = () => {
    m1.close();
    const m2 = modal(`<h3>Konfirmasi hapus akun</h3><p>Ketik nama akunmu persis seperti ini untuk melanjutkan:</p><p class="dnm">${esc(nama)}</p>
      <label class="fld"><span>Nama akun</span><input id="dn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ketik nama di atas"></label>
      <button class="btn dng" id="d2" disabled>Hapus akun saya selamanya</button><button class="btn ghost" id="d3">Batal</button>`);
    const inp = $('#dn', m2.el), gb = $('#d2', m2.el);
    inp.oninput = () => { gb.disabled = inp.value.trim() !== nama; };
    $('#d3', m2.el).onclick = m2.close;
    gb.onclick = async () => {
      if (inp.value.trim() !== nama || needNet()) return;
      gb.disabled = true; gb.textContent = 'Menghapus…';
      try {
        if (S.profile.foto_url) await sb.storage.from('avatars').remove([`${S.user.id}/avatar.jpg`]).catch(() => { });
        const { error } = await sb.rpc('hapus_akun');
        if (error) throw error;
        m2.close(); stopPresence(); try { await sb.auth.signOut(); } catch { }
        Object.keys(cache).forEach(k => delete cache[k]); FEED = null; lsWipe(); S.offMember = false; S.recover = false; guestMode();
        toast('Akun sudah dihapus');
      } catch (e) { toast(msg(e)); gb.disabled = false; gb.textContent = 'Hapus akun saya selamanya'; }
    };
  };
}
function gate() {
  let blob = null;
  const m = modal(`<h3>Lengkapi Keanggotaan</h3><p class="mu">Foto profil wajib diisi.</p>
    <div class="gp"><div class="avbig" id="gp">${ic('camera', 30)}</div><button class="btn ghost" id="gpick" style="width:auto;padding:10px 20px">Pilih Foto</button></div>
    <button class="btn" id="gsave" disabled>Simpan</button>`, { close: false });
  $('#gpick', m.el).onclick = async () => {
    const b = await pickBlob(); if (!b) return;
    blob = b; $('#gp', m.el).innerHTML = `<img src="${URL.createObjectURL(b)}" alt="">`; $('#gsave', m.el).disabled = false;
  };
  $('#gsave', m.el).onclick = async () => {
    const btn = $('#gsave', m.el); btn.disabled = true; btn.textContent = 'Menyimpan…';
    try {
      const url = await uploadAvatar(blob);
      const { error } = await sb.from('profiles').update({ foto_url: url }).eq('id', S.user.id);
      if (error) throw error;
      S.profile.foto_url = url; updAv(); trackMe(); m.close(); toast('Selamat datang!');
    } catch (e) { toast(msg(e)); btn.disabled = false; btn.textContent = 'Simpan'; }
  };
}

/* =====================================================================
   v2.0 — Jadwal sholat, Hijriyah, Penghitung, Kartu bertumpuk, Notifikasi, Offline
   ===================================================================== */

/* ---------- Jadwal sholat (dihitung di HP, tanpa internet) ---------- */
const BAWEAN = { lat: -5.85, lng: 112.65, name: 'Pulau Bawean', tz: 'Asia/Jakarta' };
const rad = x => x * Math.PI / 180, deg = x => x * 180 / Math.PI;
function sunAt(jd) {
  const D = jd - 2451545, g = rad(((357.529 + .98560028 * D) % 360 + 360) % 360), q = ((280.459 + .98564736 * D) % 360 + 360) % 360;
  const L = rad(((q + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) % 360 + 360) % 360), e = rad(23.439 - 3.6e-7 * D);
  let ra = deg(Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L))) / 15; ra = ((ra % 24) + 24) % 24;
  let eqt = q / 15 - ra; if (eqt > 12) eqt -= 24; if (eqt < -12) eqt += 24;
  return { dec: Math.asin(Math.sin(e) * Math.sin(L)), eqt };
}
/* Lokasi jadwal sholat: 'auto' (GPS HP), 'manual' (cari kota), atau 'bawean' (bawaan) */
const devTz = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Jakarta'; } catch { return 'Asia/Jakarta'; } };
let LOC = lsRead('loc') || { mode: 'bawean', ...BAWEAN };
const locSave = l => { LOC = l; lsSave('loc', l); wReset(); };
// selisih jam zona waktu (IANA) pada saat tertentu
function tzOff(tz, ms) {
  try {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }).formatToParts(new Date(ms)).map(x => [x.type, x.value]));
    return (Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000) / 36e5;
  } catch { return 7; }
}
// Metode: Indonesia = Kemenag RI (Subuh 20°, Isya 18°, ihtiyat +2 mnt); lainnya = Muslim World League (18° / 17°)
const inID = l => l.lat > -11.5 && l.lat < 6.5 && l.lng > 94.5 && l.lng < 141.5;
const methodName = l => inID(l) ? 'Kemenag RI' : 'Muslim World League';
// Hasil: jam desimal waktu setempat lokasi.
function prayerTimes(y, m, d) {
  const { lat, lng } = LOC, phi = rad(lat), tz = tzOff(LOC.tz || BAWEAN.tz, Date.UTC(y, m, d, 12) - lng / 15 * 36e5);
  const fa = inID(LOC) ? 20 : 18, ia = inID(LOC) ? 18 : 17, ih = inID(LOC) ? 2 / 60 : 0;
  const jd = Date.UTC(y, m, d) / 864e5 + 2440587.5 - lng / 360;
  const eqtAt = t => sunAt(jd + t / 24).eqt, decAt = t => sunAt(jd + t / 24).dec;
  const ang = (alt, t, after) => {
    const D = decAt(t), c = (Math.sin(rad(alt)) - Math.sin(D) * Math.sin(phi)) / (Math.cos(D) * Math.cos(phi));
    if (Math.abs(c) > 1) return NaN;
    const H = deg(Math.acos(c)) / 15;
    return 12 - eqtAt(t) + (after ? H : -H);
  };
  const calc = (alt, after, g) => { const a = ang(alt, g, after); return isNaN(a) ? NaN : ang(alt, a, after); };
  const off = tz - lng / 15;
  const dz = 12 - eqtAt(12), Dn = decAt(13), A = deg(Math.atan(1 / (1 + Math.tan(Math.abs(phi - Dn)))));
  let sr = calc(-.833, false, 6), ss = calc(-.833, true, 18), sb = calc(-fa, false, 5), is = calc(-ia, true, 19);
  if (isNaN(sr)) sr = dz - 6; if (isNaN(ss)) ss = dz + 6;                 // matahari tak terbit/terbenam (kutub): perkiraan
  const night = 24 - (ss - sr);                                            // lintang tinggi: sepertiga/ketujuh malam
  if (isNaN(sb)) sb = sr - night / 7; if (isNaN(is)) is = ss + night / 7;
  return {
    subuh: sb + off + ih, terbit: sr + off - ih, dzuhur: dz + off + ih,
    ashar: calc(A, true, 15) + off + ih, maghrib: ss + off + ih, isya: is + off + ih
  };
}
// Waktu setempat di lokasi terpilih (Bawean/WIB bila belum diatur)
const wibNow = () => { const o = tzOff(LOC.tz || BAWEAN.tz, Date.now()), w = new Date(Date.now() + o * 36e5); return { y: w.getUTCFullYear(), m: w.getUTCMonth(), d: w.getUTCDate(), h: w.getUTCHours() + w.getUTCMinutes() / 60 + w.getUTCSeconds() / 3600 }; };
const hm = h => { const m = Math.round(h * 60); return String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };


/* ---------- Lokasi: GPS HP / cari kota ---------- */
const locNotify = () => window.dispatchEvent(new Event('nawa-loc'));
const rnd = v => Math.round(v * 100) / 100;
const km = (a, b) => { const p = Math.PI / 180, x = Math.sin((b.lat - a.lat) * p / 2) ** 2 + Math.cos(a.lat * p) * Math.cos(b.lat * p) * Math.sin((b.lng - a.lng) * p / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
async function placeName(lat, lng) {
  try {
    const c = new AbortController(); setTimeout(() => c.abort(), 6000);
    const r = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=id`, { signal: c.signal });
    const j = await r.json(); return j.city || j.locality || j.principalSubdivision || '';
  } catch { return ''; }
}
function gps(opt) {
  return new Promise((ok, no) => {
    if (!navigator.geolocation) return no({ code: 0 });
    navigator.geolocation.getCurrentPosition(p => ok({ lat: p.coords.latitude, lng: p.coords.longitude }), no, Object.assign({ enableHighAccuracy: false, timeout: 15000, maximumAge: 600000 }, opt));
  });
}
async function locAuto(quiet) {
  const p = await gps();
  const prev = LOC.mode === 'auto' ? LOC : null;
  if (prev && km(prev, p) < 3 && prev.name) { locSave({ ...prev, tz: devTz(), at: Date.now() }); return; }
  const n = await placeName(rnd(p.lat), rnd(p.lng));
  locSave({ mode: 'auto', lat: rnd(p.lat), lng: rnd(p.lng), tz: devTz(), name: n || `${rnd(p.lat)}, ${rnd(p.lng)}`, at: Date.now() });
  locNotify();
}
let locT = 0;
function locRefresh() {   // dipanggil saat app dibuka / kembali aktif: perbarui GPS bila mode otomatis
  if (LOC.mode !== 'auto' || Date.now() - locT < 6e5) return; locT = Date.now();
  locAuto(true).catch(() => { });
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) locRefresh(); });
function locDialog() {
  const cur = LOC.mode === 'auto' ? 'GPS HP' : LOC.mode === 'manual' ? 'Pilihan sendiri' : 'Bawaan';
  const m = modal(`<h3>Lokasi Jadwal Sholat</h3>
    <p class="mu">Sekarang: <b>${esc(LOC.name)}</b> (${cur})<br><small>Metode hitung: ${methodName(LOC)}</small>${WIL.length ? `<br><small>Konten wilayah: <b>${curWil() ? esc(curWil().nama) : 'Umum'}</b></small>` : ''}</p>
    <button class="btn" id="lg">${ic('pin', 18)} Pakai lokasi HP (GPS)</button>
    <form id="lf"><label class="fld"><span>Atau cari kota</span><input name="q" autocomplete="off" placeholder="Contoh: Surabaya, Makkah, Kuala Lumpur" enterkeyhint="search"></label></form>
    <div id="lr"></div>
    <button class="btn ghost" id="lb">Kembali ke Pulau Bawean</button>`);
  const R = $('#lr', m.el), done = () => { locNotify(); m.close(); };
  $('#lg', m.el).onclick = async e => {
    const b = e.currentTarget; b.disabled = true; R.innerHTML = '<p class="mu">Mencari lokasi…</p>';
    try { LOC.mode = 'auto'; locT = Date.now(); await locAuto(); toast('Lokasi diperbarui'); done(); }
    catch (er) {
      LOC = lsRead('loc') || { mode: 'bawean', ...BAWEAN }; b.disabled = false;
      R.innerHTML = `<p class="mu">${er && er.code === 1 ? 'Izin lokasi belum diberikan. Aktifkan izin lokasi untuk Nawa di pengaturan HP, atau cari kota di bawah.' : 'Lokasi belum bisa dibaca. Coba lagi di tempat terbuka, atau cari kota di bawah.'}</p>`;
    }
  };
  $('#lb', m.el).onclick = () => { locSave({ mode: 'bawean', ...BAWEAN }); toast('Kembali ke Pulau Bawean'); done(); };
  $('#lf', m.el).onsubmit = async e => {
    e.preventDefault(); const q = new FormData(e.target).get('q').trim(); if (q.length < 2) return;
    if (needNet()) return; R.innerHTML = '<p class="mu">Mencari…</p>';
    try {
      const r = await (await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=6&language=id`)).json();
      const L = r.results || [];
      R.innerHTML = L.length ? L.map((x, i) => `<button class="btn ghost" data-i="${i}" style="text-align:left">${esc(x.name)}<br><small>${esc([x.admin1, x.country].filter(Boolean).join(', '))}</small></button>`).join('') : '<p class="mu">Kota tidak ditemukan.</p>';
      $$('[data-i]', R).forEach(b => b.onclick = () => { const x = L[+b.dataset.i]; locSave({ mode: 'manual', lat: rnd(x.latitude), lng: rnd(x.longitude), tz: x.timezone || devTz(), name: x.name }); toast('Lokasi diatur: ' + x.name); done(); });
    } catch { R.innerHTML = '<p class="mu">Gagal mencari. Periksa internet.</p>'; }
  };
}
// Sekali saja: tawarkan memakai lokasi HP
function locAsk() {
  if (S.user || lsRead('locask') || LOC.mode !== 'bawean') return; lsSave('locask', 1);   // anggota ditawari lewat locFirst
  const m = modal(`<h3>Jadwal sholat sesuai lokasimu?</h3><p class="mu">Nawa bisa memakai lokasi HP agar waktu sholat tepat di tempatmu berada, di mana pun. Lokasi hanya dipakai untuk menghitung jadwal.</p><button class="btn" id="ly">Ya, pakai lokasi HP</button><button class="btn ghost" id="ln">Nanti saja</button>`);
  $('#ln', m.el).onclick = m.close;
  $('#ly', m.el).onclick = async () => { m.close(); try { LOC.mode = 'auto'; locT = Date.now(); await locAuto(); toast('Jadwal mengikuti lokasimu'); } catch { LOC = lsRead('loc') || { mode: 'bawean', ...BAWEAN }; toast('Lokasi belum bisa dibaca. Atur lewat ikon lokasi di kartu Jadwal Sholat.'); } };
}

// Pertama kali masuk dengan Google di perangkat ini: tawarkan atur lokasi (otomatis atau pilih kota)
function locFirst(tries = 0) {
  if (!S.user || S.admin || S.offMember || OFF) return;
  const k = 'locfirst_' + S.user.id;
  if (lsRead(k)) return;
  if (LOC.mode !== 'bawean') { lsSave(k, 1); return; }
  if (modals.length) { if (tries < 4) setTimeout(() => locFirst(tries + 1), 3000); return; }
  lsSave(k, 1);
  const m = modal(`<h3>Atur lokasimu</h3><p class="mu">Supaya jadwal sholat, agenda, dan kabar sesuai tempatmu berada. Bisa diubah kapan saja lewat ikon lokasi di kartu Jadwal Sholat.</p>
    <button class="btn" id="lf1">${ic('pin', 18)} Otomatis (pakai lokasi HP)</button>
    <button class="btn ghost" id="lf2">Pilih kota sendiri</button>
    <button class="btn ghost" id="lf3">Nanti saja</button>`);
  $('#lf3', m.el).onclick = m.close;
  $('#lf2', m.el).onclick = () => { m.close(); setTimeout(locDialog, 260); };
  $('#lf1', m.el).onclick = async () => {
    m.close();
    try { LOC.mode = 'auto'; locT = Date.now(); await locAuto(); toast('Lokasi diatur: ' + (LOC.name || 'lokasimu')); }
    catch (er) { LOC = lsRead('loc') || { mode: 'bawean', ...BAWEAN }; toast(er && er.code === 1 ? 'Izin lokasi belum diberikan. Pilih kota sendiri lewat ikon lokasi di kartu Jadwal Sholat' : 'Lokasi belum bisa dibaca. Coba pilih kota sendiri'); setTimeout(locDialog, 400); }
  };
}

function sholatCard(card) {
  const N = [['subuh', 'Subuh'], ['terbit', 'Terbit'], ['dzuhur', 'Dzuhur'], ['ashar', 'Ashar'], ['maghrib', 'Maghrib'], ['isya', 'Isya']];
  function draw() {
    const n = wibNow(), t = prayerTimes(n.y, n.m, n.d);
    let nx = ['subuh', 'dzuhur', 'ashar', 'maghrib', 'isya'].find(k => t[k] > n.h), when;
    if (nx) when = t[nx]; else { nx = 'subuh'; when = prayerTimes(n.y, n.m, n.d + 1).subuh + 24; }
    const mins = Math.max(0, Math.ceil((when - n.h) * 60)), hh = Math.floor(mins / 60), mm = mins % 60;
    const left = mins < 1 ? 'sebentar lagi' : (hh ? hh + ' jam ' : '') + mm + ' menit lagi';
    const nm = N.find(x => x[0] === nx)[1];
    card.innerHTML = `<div class="sp-h"><span class="chip">Jadwal Sholat</span><button class="sp-loc" aria-label="Atur lokasi jadwal sholat">${ic('pin', 14)}<span>${esc(LOC.name || 'Lokasi')}</span></button></div>
      <div class="sp-n"><small>Menuju ${nm}</small><h3>${hm(when)}</h3><span>${left}</span></div>
      <div class="sp-r">${N.map(([k, l]) => `<div class="${k === nx ? 'on' : ''}"><small>${l}</small><b>${hm(t[k])}</b></div>`).join('')}</div>`;
  }
  draw();
  card.addEventListener('click', e => { if (e.target.closest('.sp-loc')) locDialog(); });
  window.addEventListener('nawa-loc', () => { if (card.isConnected) draw(); });
  return { show: draw, tick: draw };
}

/* ---------- Kalender Hijriyah + bulan yang bergeser ---------- */
const HB = ['Muharram', 'Safar', 'Rabiul Awal', 'Rabiul Akhir', 'Jumadil Awal', 'Jumadil Akhir', 'Rajab', "Sya'ban", 'Ramadhan', 'Syawal', "Dzulqa'dah", 'Dzulhijjah'];
const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
function hijri(dt) {
  const t = new Date(dt.getTime() + (C.HIJRI_OFFSET || 0) * 864e5);
  try {
    const f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' });
    const p = Object.fromEntries(f.formatToParts(t).map(x => [x.type, x.value]));
    const r = { d: +p.day, m: +p.month, y: parseInt(p.year, 10) };
    if (r.d >= 1 && r.d <= 30 && r.m >= 1 && r.m <= 12 && r.y > 1400) return r;
  } catch { }
  // Cadangan: kalender Hijriyah tabular
  let l = Math.floor(t.getTime() / 864e5) + 2440588 - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631); l = l - 10631 * n + 354;
  const j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) + Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
  l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
  const m = Math.floor(24 * l / 709);
  return { d: l - Math.floor(709 * m / 24), m, y: 30 * n + j - 30 };
}
function moonPath(f, R) {
  const c = Math.cos(2 * Math.PI * f), rx = (Math.abs(c) * R).toFixed(2);
  return f < .5 ? `M0 ${-R}A${R} ${R} 0 0 1 0 ${R}A${rx} ${R} 0 0 ${c > 0 ? 0 : 1} 0 ${-R}Z` : `M0 ${-R}A${R} ${R} 0 0 0 0 ${R}A${rx} ${R} 0 0 ${c > 0 ? 1 : 0} 0 ${-R}Z`;
}
const MOONARC = t => ({ x: .1 + .8 * t, y: 70 - 46 * Math.sin(Math.PI * t) });
function hijriCard(card) {
  let t = 0, W = 340;
  const pos = tt => { const a = MOONARC(tt); return `translate(${(a.x * W - 22).toFixed(1)}px,${(a.y - 22).toFixed(1)}px)`; };
  function draw() {
    const n = wibNow(), pt = prayerTimes(n.y, n.m, n.d), after = n.h >= pt.maghrib;
    const eff = new Date(Date.UTC(n.y, n.m, n.d + (after ? 1 : 0), 12)), today = new Date(Date.UTC(n.y, n.m, n.d, 12));
    const h = hijri(eff);
    t = Math.min(1, Math.max(0, (h.d - 1) / 29));
    const f = (h.d - .5) / 29.53, R = 19;
    W = card.clientWidth || 340;
    const arc = Array.from({ length: 31 }, (_, i) => { const a = MOONARC(i / 30); return (i ? 'L' : 'M') + (a.x * 100).toFixed(2) + ' ' + a.y.toFixed(2); }).join('');
    const stars = [[8, 12], [22, 52], [34, 8], [58, 6], [72, 40], [86, 14], [93, 56], [47, 38]].map(([x, y], i) => `<i class="hj-st" style="left:${x}%;top:${y}px;animation-delay:${i * .45}s"></i>`).join('');
    card.innerHTML = `<div class="hj-sky"><svg class="hj-arc" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${arc}"/></svg>${stars}
      <div class="hj-moon"><svg width="44" height="44" viewBox="-22 -22 44 44" aria-hidden="true"><defs><radialGradient id="mg"><stop offset=".55" stop-color="#f5e9c8" stop-opacity=".38"/><stop offset="1" stop-color="#f5e9c8" stop-opacity="0"/></radialGradient></defs><circle r="22" fill="url(#mg)"/><circle r="${R}" fill="#2b3957" stroke="rgba(245,233,200,.35)" stroke-width="1"/><path d="${moonPath(Math.min(.999, Math.max(.001, f)), R)}" fill="#f5e9c8"/></svg></div></div>
      <div class="hj-tx"><span class="chip">Kalender Hijriyah</span><h3>${h.d} ${HB[h.m - 1]} ${h.y} H</h3><small>${after ? 'Malam ' + HARI[eff.getUTCDay()] : HARI[today.getUTCDay()]} · ${today.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</small></div>`;
    const mo = $('.hj-moon', card); if (mo) mo.style.transform = pos(t);
  }
  window.addEventListener('nawa-loc', () => { if (card.isConnected) draw(); });
  function glide() {
    const mo = $('.hj-moon', card); if (!mo) return;
    mo.style.transform = pos(t);
    if (!mo.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fr = Array.from({ length: 25 }, (_, i) => ({ transform: pos(t * i / 24) }));
    mo.animate(fr, { duration: 1900, easing: 'cubic-bezier(.22,.8,.3,1)', fill: 'both' });
  }
  let ld = Date.now(); const draw0 = draw;
  draw0();
  return { show() { draw0(); ld = Date.now(); glide(); }, tick() { if (Date.now() - ld > 300000) { draw0(); ld = Date.now(); } } };
}

/* ---------- Penghitung sholawat bersama ---------- */
const shKey = () => 'nawa_sh_q_' + (S.user?.id || '');
const shQ = () => parseInt(lsGet(shKey()) || '0', 10) || 0;
const SH = { total: parseInt(lsGet('nawa_sh_t') || '', 10), mine: parseInt(lsGet('nawa_sh_m') || '', 10), busy: false, last: 0, timer: null };
const fmtN = n => Number(n || 0).toLocaleString('id-ID');
function shPaint(bump) {
  const n = $('#shn'); if (!n) return;
  const q = shQ();
  n.textContent = Number.isFinite(SH.total) ? fmtN(SH.total + q) : (q ? fmtN(q) : '—');
  const me = $('#shme');
  if (me) me.textContent = !S.user ? 'Masuk untuk ikut bersholawat' : (Number.isFinite(SH.mine) || q) ? 'Sholawat Anda: ' + fmtN((SH.mine || 0) + q) + (q && (OFF || S.offMember) ? ' · menunggu terkirim' : '') : '';
  if (bump) { n.classList.add('bump'); setTimeout(() => n.classList.remove('bump'), 160); }
}
async function shLoad() {
  SH.last = Date.now();
  try {
    const [a, b] = await Promise.all([
      sb.from('sholawat_total').select('total').eq('id', 1).maybeSingle(),
      S.user && !S.offMember ? sb.from('sholawat_user').select('total').eq('user_id', S.user.id).maybeSingle() : Promise.resolve({ data: null })
    ]);
    if (a.error) { if (isNet(a.error)) setOff(true); return; }
    if (a.data) { SH.total = Number(a.data.total); lsSet('nawa_sh_t', SH.total); }
    if (b.data) { SH.mine = Number(b.data.total); lsSet('nawa_sh_m', SH.mine); }
    shPaint();
  } catch { }
}
async function shFlush() {
  const q = shQ();
  if (SH.busy || !q || !S.user || S.offMember || !navigator.onLine) return;
  SH.busy = true;
  const n = Math.min(q, 200);
  try {
    const { data, error } = await sb.rpc('tambah_sholawat', { p_n: n });
    if (error) throw error;
    lsSet(shKey(), String(Math.max(0, shQ() - n)));
    if (data) { SH.total = Number(data.total); SH.mine = Number(data.mine); lsSet('nawa_sh_t', SH.total); lsSet('nawa_sh_m', SH.mine); }
    SH.busy = false; shPaint();
    if (shQ() > 0) setTimeout(shFlush, 400);
  } catch (e) {
    SH.busy = false;
    if (/terlalu_cepat/.test(e?.message || '')) setTimeout(shFlush, 60000);
  }
}
function shTap(btn) {
  if (!S.user) return needLogin();
  lsSet(shKey(), String(shQ() + 1));
  navigator.vibrate?.(6);
  const card = btn.closest('.sc'), fl = document.createElement('span');
  fl.className = 'sh-fl'; fl.textContent = '+1'; card.appendChild(fl); setTimeout(() => fl.remove(), 900);
  shPaint(true);
  clearTimeout(SH.timer); SH.timer = setTimeout(shFlush, 1200);
}
function shCard(card) {
  card.innerHTML = `<span class="chip">Sholawat Bersama</span>
    <div class="sh-w"><div><b class="sh-n" id="shn">—</b><small>kali jama'ah telah bersholawat</small><span class="sh-me" id="shme"></span></div>
    <button class="sh-btn" id="shb" data-noadv aria-label="Bersholawat">+1<small>Ketuk</small></button></div>`;
  $('#shb', card).onclick = e => shTap(e.currentTarget);
  shPaint();
  return { show() { shPaint(); shLoad(); shFlush(); }, tick() { if (Date.now() - SH.last > 25000 && navigator.onLine) shLoad(); } };
}

/* ---------- Kartu bertumpuk di Beranda ---------- */
let STK = null, STKCUR = 0;
function stackInit(el) {
  if (STK) STK.stop();
  const box = $('#stk', el); if (!box) return;
  window.LANTUN && LANTUN.card($('#npc', el));
  const cards = $$('.sc', box), dots = $$('#sdots button', el), n = cards.length;
  const mods = [null, sholatCard(cards[1]), hijriCard(cards[2]), shCard(cards[3])];
  locRefresh(); setTimeout(locAsk, 2500);
  let cur = Math.min(STKCUR, n - 1), tOut = null, pause = 0;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function paint(old, fresh) {
    cards.forEach((c, i) => { const p = (i - cur + n) % n; c.dataset.p = Math.min(p, 3); c.inert = p !== 0; });
    if (old != null && old !== cur) {
      cards[old].dataset.p = 'out';
      clearTimeout(tOut); tOut = setTimeout(() => { cards[old].dataset.p = Math.min((old - cur + n) % n, 3); }, 480);
    }
    dots.forEach((d, i) => d.classList.toggle('on', i === cur));
    STKCUR = cur;
    if (mods[cur]) mods[cur].show();
  }
  const go2 = (i, manual) => { if (i === cur) return; const old = cur; cur = i; if (manual) pause = Date.now() + 15000; paint(old); };
  box.onclick = e => { if (e.target.closest('button,a,[data-noadv]')) return; go2((cur + 1) % n, true); };
  dots.forEach((d, i) => d.onclick = () => go2(i, true));
  paint(null);
  const auto = setInterval(() => {
    if (!box.isConnected) return stop();
    if (document.hidden || modals.length || Date.now() < pause || reduce) return;
    go2((cur + 1) % n);
  }, 6000);
  const tick = setInterval(() => { if (!box.isConnected) return stop(); if (!document.hidden && mods[cur]) mods[cur].tick(); }, 20000);
  function stop() { clearInterval(auto); clearInterval(tick); clearTimeout(tOut); if (STK && STK.stop === stop) STK = null; }
  STK = { stop };
}

/* ---------- Notifikasi push (lonceng) ---------- */
const VAPID = (window.NAWA_CONFIG || {}).VAPID_PUBLIC_KEY || '';
const b64u = t => { const r = atob((t + '='.repeat((4 - t.length % 4) % 4)).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(r, c => c.charCodeAt(0)); };
const pushOK = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window && !!VAPID;
async function pushSub() { try { return await (await navigator.serviceWorker.ready).pushManager.getSubscription(); } catch { return null; } }
async function pushState() {
  if (!pushOK()) return IOS && !standalone() ? 'ios' : 'unsupported';
  if (Notification.permission === 'denied') return 'denied';
  return (Notification.permission === 'granted' && await pushSub()) ? 'on' : 'off';
}
const pushSave = sub => { const j = sub.toJSON(); return sb.rpc('save_push', { p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth }); };
const nwErr = (m, e) => { const x = new Error(m); x.nw = m; x.cause0 = e; return x; };
async function pushOn() {
  let perm = Notification.permission;
  if (perm !== 'granted') {
    perm = await Promise.race([
      Notification.requestPermission().catch(() => 'default'),
      new Promise(r => setTimeout(() => r('timeout'), 10000))
    ]);
  }
  if (perm === 'timeout') throw nwErr('Izin belum muncul. Buka Setelan HP > Aplikasi > Nawa (atau Chrome) > Notifikasi, lalu izinkan.');
  if (perm === 'denied') throw nwErr('Notifikasi diblokir. Izinkan lewat Setelan HP > Aplikasi > Nawa (atau Chrome) > Notifikasi.');
  if (perm !== 'granted') return false;
  let reg, sub;
  try { reg = await navigator.serviceWorker.ready; sub = await reg.pushManager.getSubscription(); } catch (e) { throw nwErr('Layanan Nawa di HP belum siap. Tutup lalu buka Nawa lagi.', e); }
  if (!sub) {
    try { sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(VAPID) }); }
    catch (e) { throw nwErr('HP tidak bisa terhubung ke layanan notifikasi (Google). Cek internet/VPN dan Google Play Services, lalu coba lagi.', e); }
  }
  const { error } = await pushSave(sub);
  if (error) { try { await sub.unsubscribe(); } catch { } throw nwErr('Server belum bisa menyimpan notifikasi. Coba lagi sebentar lagi.', error); }
  return true;
}
async function pushOff() {
  const s = await pushSub(); if (!s) return;
  try { await sb.rpc('del_push', { p_endpoint: s.endpoint }); } catch { }
  try { await s.unsubscribe(); } catch { }
}
let PUSHSYNC = false;
async function updNotif() {
  const b = $('#nb'); if (!b) return;
  const on = (await pushState()) === 'on';
  b.hidden = !on;
  // Simpan ulang langganan sekali per sesi agar tetap terdaftar di server
  if (on && !PUSHSYNC && navigator.onLine) { PUSHSYNC = true; const s = await pushSub(); if (s) pushSave(s).then(() => { if (ADZV.bg) adzSync(); }).catch(() => { }); }
}
function openNotif() {
  const m = modal('<h3>Notifikasi</h3><div id="pn"></div>');
  const draw = async () => {
    const box = $('#pn', m.el); if (!box) return;
    const st = await pushState();
    const P = {
      on: ['Notifikasi aktif. HP akan berbunyi saat ada kabar, agenda, atau postingan baru.', '<button class="btn" data-p="test">Coba Bunyi</button><button class="btn ghost" data-p="off">Matikan</button>'],
      off: ['Dapatkan pemberitahuan di HP, lengkap dengan bunyi, saat ada kabar, agenda, atau postingan baru.', '<button class="btn" data-p="on">Aktifkan Notifikasi</button>'],
      denied: ['Notifikasi sedang diblokir. Buka setelan situs di browser, izinkan Notifikasi, lalu buka aplikasi lagi.', ''],
      ios: ['Di iPhone, pasang aplikasi ke layar utama dulu, lalu buka dari layar utama dan aktifkan notifikasi di sini.', ''],
      unsupported: ['Browser ini belum mendukung notifikasi. Coba buka lewat Chrome.', '']
    }[st];
    box.innerHTML = `<p class="pnt">${P[0]}</p>${P[1]}<small class="pnh">Bunyinya mengikuti nada notifikasi di HP. Pastikan notifikasi Nawa tidak disenyapkan di setelan HP.</small>`;
  };
  m.el.addEventListener('click', async e => {
    const b = e.target.closest('[data-p]'); if (!b) return;
    const a = b.dataset.p; b.disabled = true;
    try {
      if (a === 'on') {
        if (!navigator.onLine) toast('Perlu internet untuk mengaktifkan');
        else if (await pushOn()) { toast('Notifikasi aktif'); PUSHSYNC = true; }
        else toast('Izin notifikasi belum diberikan');
      } else if (a === 'off') { await pushOff(); toast('Notifikasi dimatikan'); }
      else if (a === 'test') {
        if (Notification.permission !== 'granted') toast('Izin notifikasi belum aktif. Tekan Aktifkan dulu.');
        else {
          const r = await navigator.serviceWorker.ready;
          await r.showNotification('Nawa', { body: 'Notifikasi berhasil. Alhamdulillah.', icon: 'logo.png', badge: 'icon-192.png', tag: 'nawa-test', renotify: true, vibrate: [120, 60, 120] });
          toast('Notifikasi dikirim ke HP. Jika tidak muncul, cek Setelan HP > Aplikasi > Nawa > Notifikasi (jangan disenyapkan).');
        }
      }
    } catch (e) { toast((e && e.nw) || 'Belum berhasil. Coba lagi saat online.'); }
    await draw(); updNotif();
  });
  draw();
}



/* ---------- Bahasa: Indonesia (bawaan), English (bawaan app), bahasa lain lewat Google Terjemahan ---------- */
const NLANG = (() => { try { return localStorage.getItem('nawa_lang') === 'en' ? 'en' : 'id'; } catch { return 'id'; } })();
const GTON = /(?:^|;\s*)googtrans=\/id\/(?!id)/.test(document.cookie);
function gtInit(box) {
  window.nawaGT = () => { try { new google.translate.TranslateElement({ pageLanguage: 'id', autoDisplay: false, layout: google.translate.TranslateElement.InlineLayout.SIMPLE }, box.id); } catch { } };
  if (window.google && window.google.translate) return window.nawaGT();
  const sc = document.createElement('script'); sc.src = 'https://translate.google.com/translate_a/element.js?cb=nawaGT'; sc.async = true; sc.onerror = () => toast('Google Terjemahan belum bisa dimuat. Periksa internet'); document.head.appendChild(sc);
}
const gtReset = () => { const x = 'googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'; document.cookie = x; try { document.cookie = x + ';domain=' + location.hostname; } catch { } };
function langDialog() {
  const on = NLANG === 'en' ? 'en' : GTON ? 'gt' : 'id';
  const m = modal(`<h3>Bahasa</h3><div class="lgl">
    <button class="lgo${on === 'id' ? ' on' : ''}" data-l="id" data-notr>Bahasa Indonesia</button>
    <button class="lgo${on === 'en' ? ' on' : ''}" data-l="en" data-notr>English</button>
    <button class="lgo${on === 'gt' ? ' on' : ''}" data-l="gt">${ic('globe', 18)} Bahasa lain (Google Terjemahan)<small>Terjemahan otomatis, butuh internet</small></button></div>`);
  m.el.addEventListener('click', e => {
    const b = e.target.closest('[data-l]'); if (!b) return;
    const l = b.dataset.l;
    if (l === 'gt') { m.close(); gtDialog(); return; }
    try { localStorage.setItem('nawa_lang', l); } catch { }
    gtReset(); m.close(); location.reload();
  });
}
function gtDialog() {
  const m = modal(`<h3>Bahasa lain</h3><p class="mu" style="margin-bottom:10px">Diterjemahkan otomatis oleh Google. Butuh internet, dan hasilnya bisa kurang tepat, terutama istilah ibadah.</p><div id="gt_el" data-notr></div><button class="btn ghost" id="gtr" style="margin-top:12px">Kembalikan ke bahasa asli</button>`);
  $('#gtr', m.el).onclick = () => { gtReset(); try { localStorage.setItem('nawa_lang', 'id'); } catch { } location.reload(); };
  if (!navigator.onLine) { toast('Perlu internet untuk ini'); return; }
  gtInit($('#gt_el', m.el));
}
if (GTON && navigator.onLine) setTimeout(() => { const h = document.createElement('div'); h.id = 'gt_hid'; h.setAttribute('data-notr', ''); h.style.display = 'none'; document.body.appendChild(h); gtInit(h); }, 1500);

/* ---------- Agenda: Isi otomatis (hari besar Islam + saran acara sekitar) ---------- */
const AUTO_LS = 'nawa_auto';
const autoGet = () => { try { return JSON.parse(localStorage.getItem(AUTO_LS)) || {}; } catch { return {}; } };
const autoSet = a => { try { localStorage.setItem(AUTO_LS, JSON.stringify(a)); } catch { } };
const autoRows = today => {
  const A = autoGet(), out = [];
  (A.islam || []).forEach(r => { if (!r.tanggal || r.tanggal >= today) out.push(r); });
  if (A.ai && A.ai.items) A.ai.items.forEach(r => { if (!r.tanggal || r.tanggal >= today) out.push({ ...r, jenis: 'Saran AI', auto: 'ai' }); });
  return out;
};
function islamEvents() {
  const EV = {
    '1-1': ['Tahun Baru Islam', '1 Muharram'], '1-10': ['Hari Asyura', '10 Muharram · puasa sunnah Asyura'], '3-12': ['Maulid Nabi Muhammad SAW', '12 Rabiul Awal'],
    '7-27': ["Isra Mi'raj", '27 Rajab'], '8-15': ["Nisfu Sya'ban", "15 Sya'ban"], '9-1': ['Awal Ramadhan', '1 Ramadhan'], '9-17': ["Nuzulul Qur'an", '17 Ramadhan'],
    '10-1': ['Idul Fitri', '1 Syawal'], '12-9': ['Hari Arafah', '9 Dzulhijjah · puasa sunnah Arafah'], '12-10': ['Idul Adha', '10 Dzulhijjah']
  };
  const n = new Date(), base = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate(), 12), out = [], tip = 'perkiraan, bisa berbeda 1 hari mengikuti pengumuman setempat';
  for (let i = 0; i < 400; i++) {
    const dt = new Date(base + i * 864e5), h = hijri(dt), k = h.m + '-' + h.d, iso = dt.toISOString().slice(0, 10);
    if (EV[k]) out.push({ judul: EV[k][0], tanggal: iso, jenis: 'Hari Besar Islam', keterangan: EV[k][1] + ' · ' + tip, auto: 'islam' });
    else if (h.d === 13 && h.m !== 12) out.push({ judul: 'Puasa Ayyamul Bidh', tanggal: iso, jenis: 'Puasa Sunnah', keterangan: '13, 14, 15 ' + HB[h.m - 1] + ' · ' + tip, auto: 'islam' });
  }
  out.push({ judul: 'Puasa Senin dan Kamis', jenis: 'rutin', hari: 'Setiap Senin dan Kamis', keterangan: 'Puasa sunnah mingguan', auto: 'islam' });
  out.push({ judul: 'Jumat berkah', jenis: 'rutin', hari: 'Setiap hari Jumat', keterangan: "Sunnah: mandi, membaca Surat Al-Kahfi, dan memperbanyak sholawat", auto: 'islam' });
  return out;
}
async function placeInfo() {   // negara & provinsi untuk wilayah saat ini (disimpan sekali)
  if (LOC.country) return;
  try {
    const c = new AbortController(); setTimeout(() => c.abort(), 6000);
    const r = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${LOC.lat}&longitude=${LOC.lng}&localityLanguage=id`, { signal: c.signal });
    const j = await r.json(); locSave({ ...LOC, country: j.countryName || '', admin: j.principalSubdivision || '' });
  } catch { }
}
let autoBusy = false;
async function autoFill() {
  if (autoBusy) return; autoBusy = true;
  const btn = $('.aut'); if (btn) btn.disabled = true;
  const ping = () => window.dispatchEvent(new Event('nawa-auto'));
  try {
    const A = autoGet();
    if (!A.islam || Date.now() - (A.islamAt || 0) > 6048e5) { A.islam = islamEvents(); A.islamAt = Date.now(); autoSet(A); }
    ping();
    if (!navigator.onLine) return toast('Agenda Islami sudah diisi. Saran acara sekitar butuh internet');
    if (!S.user) return toast('Agenda Islami sudah diisi');
    if (!S.admin && !curWil()) return toast('Agenda Islami sudah diisi. Saran acara sekitar tersedia di wilayah yang berlangganan');
    const wil = String(LOC.name || '').trim();
    if (!wil) return toast('Agenda Islami sudah diisi');
    if (A.ai && A.ai.wil === wil && Date.now() - A.ai.at < 30 * 864e5) return toast('Data sudah diperbarui!');
    toast('Mencari acara di sekitarmu…');
    await placeInfo();
    const { data, error } = await sb.functions.invoke('agenda-ai', { body: { wilayah: wil, negara: LOC.country || '', provinsi: LOC.admin || '', lat: LOC.lat, lng: LOC.lng } });
    if (error || !data || data.error) return toast('Agenda Islami sudah diisi. Saran acara sekitar belum tersedia saat ini');
    const items = Array.isArray(data.items) ? data.items : [];
    if (data.limited && !items.length) return toast('Saran acara sekitar belum tersedia untuk wilayah ini. Coba lagi bulan depan');
    const B = autoGet(); B.ai = { wil, at: data.at ? Date.parse(data.at) || Date.now() : Date.now(), items }; autoSet(B); ping();
    toast(data.cached ? 'Data sudah diperbarui!' : items.length ? 'Agenda sekitar sudah diisi' : 'Belum ada acara yang ditemukan di sekitarmu');
  } catch { toast('Belum berhasil. Coba lagi saat online.'); }
  finally { autoBusy = false; const b = $('.aut'); if (b) b.disabled = false; }
}

/* ---------- Adzan & notifikasi waktu sholat ---------- */
const ADZ_N = [['subuh', 'Subuh'], ['dzuhur', 'Dzuhur'], ['ashar', 'Ashar'], ['maghrib', 'Maghrib'], ['isya', 'Isya']];
const adzGet = () => { const v = lsRead('adz') || {}; return { on: !!v.on, bg: !!v.bg, per: Object.assign({ subuh: 1, dzuhur: 1, ashar: 1, maghrib: 1, isya: 1 }, v.per || {}) }; };
let ADZV = adzGet(), adzUrl = null, adzEl = null, adzCtx = null;
const adzSet = v => { ADZV = v; lsSave('adz', v); adzSync(); };
// File adzan.mp3 (taruh di folder yang sama dengan index.html). Belum ada -> nada lonceng lembut.
async function adzLoad() {
  if (adzUrl !== null) return adzUrl;
  try { const r = await fetch('adzan.mp3'); const t = r.headers.get('content-type') || ''; adzUrl = r.ok && !/html/.test(t) ? URL.createObjectURL(await r.blob()) : ''; } catch { adzUrl = ''; }
  return adzUrl;
}
function adzChime() {
  try {
    const C = adzCtx || (adzCtx = new (window.AudioContext || window.webkitAudioContext)()); C.resume && C.resume();
    const t0 = C.currentTime;
    [[523.25, 0], [659.25, .4], [783.99, .8], [1046.5, 1.25], [783.99, 1.9], [1046.5, 2.4]].forEach(([f, d]) => {
      const o = C.createOscillator(), g = C.createGain(); o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0, t0 + d); g.gain.linearRampToValueAtTime(.28, t0 + d + .04); g.gain.exponentialRampToValueAtTime(.001, t0 + d + 1.8);
      o.connect(g); g.connect(C.destination); o.start(t0 + d); o.stop(t0 + d + 1.9);
    });
  } catch { }
}
function adzStop() { if (adzEl) { try { adzEl.pause(); } catch { } adzEl = null; } }
async function adzPlay() {
  adzStop();
  const u = await adzLoad();
  if (u) { adzEl = new Audio(u); adzEl.play().catch(adzChime); } else adzChime();
}
function adzRing(label) {
  adzPlay();
  const m = modal(`<h3>Waktu ${esc(label)} tiba</h3><p class="mu">Saatnya sholat ${esc(label)} untuk wilayah ${esc(LOC.name || '')}.</p><button class="btn" id="az">Hentikan suara</button>`);
  $('#az', m.el).onclick = () => { adzStop(); m.close(); };
  const mo = new MutationObserver(() => { if (!document.body.contains(m.el)) { adzStop(); mo.disconnect(); } }); mo.observe(document.body, { childList: true });
}
function adzTick() {
  if (!ADZV.on || document.hidden) return;
  const n = wibNow(), T = prayerTimes(n.y, n.m, n.d);
  for (const [k, lbl] of ADZ_N) {
    if (!ADZV.per[k]) continue;
    const diff = (n.h - T[k]) * 3600, id = `${n.y}-${n.m}-${n.d}-${k}`;
    if (diff >= 0 && diff < 120 && lsRead('adzlast') !== id) { lsSave('adzlast', id); adzRing(lbl); break; }
  }
}
setInterval(adzTick, 15000);

/* Pemanasan app pendamping: saat online, Qalbu/Sukaku/Amtsilati dimuat diam-diam sekali (maks. seminggu sekali)
   agar mode offline masing-masing tersimpan juga ketika dibuka dari dalam Nawa */
function warmApps() {
  try {
    const c = navigator.connection || {};
    if (!navigator.onLine || c.saveData || document.visibilityState !== 'visible' || $('.aw-ov')) return;
    const last = +localStorage.getItem('nawa_warm') || 0;
    if (Date.now() - last < 6048e5) return;
    localStorage.setItem('nawa_warm', String(Date.now()));
    const keys = ['qalbu', 'sukaku', 'amtsilati'];
    const next = () => {
      const k = keys.shift(); if (!k) return;
      const f = document.createElement('iframe');
      f.src = APPS[k].u; f.tabIndex = -1; f.setAttribute('aria-hidden', 'true'); f.title = '';
      f.style.cssText = 'position:fixed;left:-9999px;top:0;width:360px;height:640px;opacity:0;pointer-events:none;border:0';
      document.body.appendChild(f);
      setTimeout(() => { f.remove(); next(); }, 12000);
    };
    next();
  } catch { }
}
/* 8.6.1: app lama tidak dimuat lagi (service worker-nya bisa menghapus simpanan Nawa) */
document.addEventListener('visibilitychange', () => { if (!document.hidden) adzTick(); });
// Kirim lokasi (dibulatkan ~11 km) + pilihan sholat ke server, agar notifikasi tepat waktu walau Nawa ditutup
async function adzSync() {
  try {
    if (!navigator.onLine || !('serviceWorker' in navigator)) return;
    const s = await pushSub(); if (!s) return;
    const on = ADZV.bg && Notification.permission === 'granted';
    await sb.rpc('save_adzan', { p_endpoint: s.endpoint, p_lat: on ? LOC.lat : null, p_lng: on ? LOC.lng : null, p_tz: on ? (LOC.tz || BAWEAN.tz) : null, p_name: on ? (LOC.name || '') : null, p_per: on ? ADZV.per : null });
  } catch { }
}
window.addEventListener('nawa-loc', () => { if (ADZV.bg) adzSync(); });
function adzDialog() {
  const m = modal('<h3>Adzan</h3><div id="az"></div>');
  const draw = () => {
    const box = $('#az', m.el); if (!box) return;
    box.innerHTML = `<p class="mu">Waktu sholat mengikuti lokasi: <b>${esc(LOC.name || '')}</b>. Ubah lewat tombol lokasi di kartu Jadwal Sholat.</p>
      <label class="adr"><span>Bunyikan adzan saat Nawa terbuka<small>Suara dan popup tepat waktu</small></span><input type="checkbox" data-k="on" ${ADZV.on ? 'checked' : ''}></label>
      <label class="adr"><span>Notifikasi saat Nawa tertutup<small>Muncul di HP: "Waktu Dzuhur tiba". Bunyi mengikuti nada notifikasi HP</small></span><input type="checkbox" data-k="bg" ${ADZV.bg ? 'checked' : ''}></label>
      <p class="mu" style="margin:12px 0 4px">Waktu sholat yang diingatkan</p>
      <div class="adp">${ADZ_N.map(([k, l]) => `<button class="adc${ADZV.per[k] ? ' on' : ''}" data-p="${k}">${l}</button>`).join('')}</div>
      <button class="btn ghost" id="azt">${ic('music', 18)} Dengarkan contoh</button>`;
  };
  m.el.addEventListener('click', async e => {
    const p = e.target.closest('[data-p]');
    if (p) { const v = adzGet(); v.per[p.dataset.p] = v.per[p.dataset.p] ? 0 : 1; adzSet(v); return draw(); }
    if (e.target.closest('#azt')) { adzPlay(); toast('Memutar contoh'); }
  });
  m.el.addEventListener('change', async e => {
    const k = e.target.dataset.k; if (!k) return;
    const v = adzGet(), on = e.target.checked;
    if (k === 'bg' && on) {
      if (!navigator.onLine) { toast('Perlu internet untuk mengaktifkan'); return draw(); }
      try { if (await pushState() !== 'on' && !(await pushOn())) { toast('Izin notifikasi belum diberikan'); return draw(); } PUSHSYNC = true; }
      catch (er) { toast((er && er.nw) || 'Belum berhasil. Coba lagi saat online.'); return draw(); }
    }
    v[k] = on; adzSet(v);
    if (k === 'on' && on) { adzLoad(); adzPlay(); toast('Adzan aktif'); }
    if (S.route === 'profil') go('profil', undefined, true);
    draw();
  });
  const mo = new MutationObserver(() => { if (!document.body.contains(m.el)) { adzStop(); mo.disconnect(); } }); mo.observe(document.body, { childList: true });
  draw();
}

/* Buka halaman tertentu dari ketukan notifikasi */
const openGo = r => { if (r && ['beranda', 'jadwal'].includes(r) && $('#main')) go(r); };
if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => { if (e.data && e.data.type === 'go') openGo(e.data.r); });
const GO0 = new URLSearchParams(location.search).get('go');
if (GO0) { try { history.replaceState(null, '', location.pathname); } catch { } let n = 0; const t = setInterval(() => { if ($('#main') || ++n > 40) { clearInterval(t); openGo(GO0); } }, 250); }

/* ---------- Simpan file untuk offline (audio / ebook) ---------- */
const FILES = 'nawa-files';
async function fileGet(u) { try { const r = await (await caches.open(FILES)).match(u); return r ? await r.blob() : null; } catch { return null; } }

/* ---------- Offline: kembali online ---------- */
function onBack() {
  setOff(false); toast('Kembali online');
  shFlush();
  if (S.recover) { S.recover = false; enter(); } else if ($('#main')) refresh();
}
addEventListener('offline', () => setOff(true));
addEventListener('online', onBack);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { shFlush(); updNotif(); } });

/* ---------- Mulai ---------- */
// Tombol kembali (asli HP): tidak pernah keluar dari Nawa. Hanya menutup popup,
// atau mundur dari tab lain ke tab utama di menu yang sama (mis. Audio -> Ebook).
try { history.replaceState({ nawa: 0 }, ''); history.pushState({ nawa: 1 }, ''); } catch { }
addEventListener('popstate', () => {
  try { history.pushState({ nawa: 1 }, ''); } catch { }
  if (modals.length) { const m = modals[modals.length - 1]; if (m.dismissable) m.close(); return; }
  if (!S.user || !$('#main')) return;
  const d = DEF[S.route]; if (d && S.arg !== d) go(S.route, d);
});
sb.auth.onAuthStateChange(ev => { if (ev === 'SIGNED_OUT' && S.user) guestMode(); });
let swReg = null, swReloaded = false;
if ('serviceWorker' in navigator) {
  const hadCtl = !!navigator.serviceWorker.controller;
  // Versi baru aktif -> muat ulang otomatis sekali (hanya jika bukan pemasangan pertama)
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadCtl || swReloaded) return; swReloaded = true;
    if (modals.length) toast('Pembaruan siap. Tutup lalu buka ulang aplikasi'); else location.reload();
  });
  addEventListener('load', () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' })
    .then(r => { swReg = r; r.update().catch(() => {}); }).catch(() => {}));
  // Setiap aplikasi dibuka kembali dari latar belakang, cek pembaruan
  document.addEventListener('visibilitychange', () => { if (!document.hidden && swReg) swReg.update().catch(() => {}); });
}
async function cekUpdate() {
  if (!swReg) return toast('Pembaruan hanya tersedia saat online');
  toast('Memeriksa pembaruan…');
  try { await swReg.update(); } catch { return toast('Tidak ada koneksi internet'); }
  setTimeout(() => { if (!swReloaded) toast('Aplikasi sudah versi terbaru'); }, 2500);
}
wLast = curW(); wilFetch();
let gpop = false;
try { const q = new URLSearchParams(location.search), t = +localStorage.getItem('nawa_gpop') || 0; gpop = !!(q.get('code') || q.get('error')) && Date.now() - t < 180000; if (gpop) localStorage.removeItem('nawa_gpop'); } catch { }
if (!gpop) try { const q = new URLSearchParams(location.search); if (q.get('error_description') || q.get('error')) { history.replaceState({ nawa: 1 }, '', location.pathname); setTimeout(() => toast('Masuk dengan Google dibatalkan atau gagal. Coba lagi'), 1500); } } catch { }
if (gpop) {
  // Ini jendela mini Google: selesaikan masuk, beri tahu jendela utama, lalu tutup sendiri
  document.documentElement.innerHTML = '<body style="margin:0;display:grid;place-items:center;height:100vh;font:600 16px system-ui,sans-serif;background:#f4f5f7;color:#222">Menyelesaikan masuk…</body>';
  (async () => {
    try { await sb.auth.getSession(); } catch { }
    try { localStorage.setItem('nawa_gdone', String(Date.now())); } catch { }
    setTimeout(() => window.close(), 150);
  })();
} else enter().catch(() => { guestMode(); hideSplash(); });
})();

