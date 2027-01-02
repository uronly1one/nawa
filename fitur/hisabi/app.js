/* HISABI — pembukuan keuangan organisasi (iuran & donasi). Login otomatis dari Nawa. */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rp = n => 'Rp' + Math.round(+n || 0).toLocaleString('id-ID');
const NWc = (() => { try { return top !== self && parent.NW && parent.NW.sb; } catch { return null; } })();
const db = NWc || supabase.createClient(NAWA_CONFIG.SUPABASE_URL, NAWA_CONFIG.SUPABASE_ANON_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } });
const P = {
  wallet: '<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M16 15h2"/>',
  home: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>',
  swap: '<path d="M7 4v14M3 14l4 4 4-4M17 20V6M13 10l4-4 4 4"/>',
  book: '<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3z"/><path d="M8 8h7M8 12h7"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0M16 4.6a3.5 3.5 0 010 6.8M18 14.2a6.5 6.5 0 013.5 5.8"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  gal: '<circle cx="12" cy="12" r="2"/><path d="M12 3c5 0 9 4 9 9M12 21c-5 0-9-4-9-9"/><path d="M12 6.5c3 0 5.5 2.5 5.5 5.5M12 17.5c-3 0-5.5-2.5-5.5-5.5"/><circle cx="19" cy="5" r=".8"/><circle cx="5" cy="19" r=".8"/>',
  dl: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', share: '<circle cx="6" cy="12" r="2.5"/><circle cx="17" cy="6" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="M8.2 10.8l6.6-3.6M8.2 13.2l6.6 3.6"/>',
  arr: '<path d="M5 12h14M13 6l6 6-6 6"/>', up: '<path d="M7 17L17 7M9 7h8v8"/>', down: '<path d="M17 7L7 17M15 17H7V9"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  chk: '<path d="M5 12.5l4.5 4.5L19 7"/>'
};
const ic = (k, c = 'ic') => `<svg class="${c}" viewBox="0 0 24 24">${P[k]}</svg>`;
const S = { user: null, admin: false, me: null, r: null, ang: [], rw: [], tab: 'home', filt: 'all', q: '', loading: true, pord: { home: [0, 1], buku: [0, 1] } };
const QRIS_MODE = true; // true = bayar lewat QRIS + konfirmasi admin; false = Midtrans otomatis
let tm = null, tmr = null;
const toast = t => { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tm); tm = setTimeout(() => e.classList.remove('on'), 2800); };
const sheet = (html, mini) => { const s = $('#sheet'); s.classList.toggle('mini', !!mini); s.innerHTML = `<div class="sh${mini ? ' mini' : ''}">${html}</div>`; s.classList.add('on'); s.onclick = e => { if (e.target === s) closeSheet(); }; const x = $('.x', s); if (x) x.onclick = closeSheet; return s; };
const closeSheet = () => { const s = $('#sheet'); s.classList.remove('on'); s.innerHTML = ''; };
const bulan = p => { const [y, m] = p.split('-'); return ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'][+m - 1] + (y ? '' : ''); };
const tglid = d => { try { return new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Jakarta' }); } catch { return ''; } };
const fee = n => { const r = S.r || {}; return Math.ceil(n * (+r.biaya_persen || 0) / 100) + (+r.biaya_tetap || 0); };

async function load() {
  const { data: u } = await db.auth.getUser();
  S.user = u && u.user;
  if (!S.user) { $('#app').innerHTML = '<div class="empty" style="padding-top:40vh">Silakan masuk ke Nawa dulu.</div>'; return; }
  const a = await db.rpc('hisabi_is_admin'); S.admin = a.data === true;
  const m = await db.from('hisabi_members').select('*').eq('user_id', S.user.id).maybeSingle();
  S.me = m.data || null;
  if (!S.me && !S.admin) { S.loading = false; return regForm(); }
  await refresh();
}
async function refresh() {
  const [r, a, w] = await Promise.all([db.rpc('hisabi_ringkas'), db.rpc('hisabi_anggota'), db.rpc('hisabi_riwayat', { p_limit: 200 })]);
  if (r.error) { $('#app').innerHTML = `<div class="empty" style="padding-top:30vh">Belum bisa memuat HISABI.<br><small>${esc(r.error.message)}</small><br><br><button class="cta" style="width:auto;display:inline-flex;padding:14px 26px" id="rt">Coba lagi</button></div>`; $('#rt').onclick = () => { $('#app').innerHTML = '<div class="spin"><i></i></div>'; load(); }; return; }
  try { const m = await db.rpc('hisabi_menunggu_info'); S.mn = (m && m.data) || { saya_iuran: false, saya_donasi: 0, semua: 0 }; } catch { S.mn = { saya_iuran: false, saya_donasi: 0, semua: 0 }; }
  S.r = r.data; S.ang = a.data || []; S.rw = w.data || []; S.loading = false; draw();
}
const nama = () => (S.me && S.me.nama) || (S.user.user_metadata && (S.user.user_metadata.full_name || S.user.user_metadata.name)) || 'Admin';
const avatar = () => { const m = S.user.user_metadata || {}, u = m.avatar_url || m.picture; return u ? `<img src="${esc(u)}" alt="" referrerpolicy="no-referrer">` : esc(nama().trim().charAt(0).toUpperCase()); };

/* ---------- Header menempel ---------- */
const head = (kanan = '') => `<header class="shd"><div class="av">${avatar()}</div><div class="hn"><small>Assalamu'alaikum,</small><b>${esc(nama())}</b></div>${S.admin ? '<span class="tag">Admin</span>' : ''}${kanan}</header>`;
const bindHead = () => {};
try { const v = parent.getComputedStyle(parent.document.documentElement).getPropertyValue('--sat').trim(); if (v) document.documentElement.style.setProperty('--sat', v); } catch {}
const THN = new Date().getFullYear();
const opsiTahun = awal => `<option value="">${awal}</option>` + Array.from({ length: THN - 1979 }, (_, i) => `<option>${THN - i}</option>`).join('');

/* ---------- Pendaftaran anggota ---------- */
function regForm() {
  const f = { asal: '', gender: '' };
  $('#app').innerHTML = `${head()}<div class="reg"><div class="logo">H</div><h1 class="h1">Selamat datang di HISABI</h1><p class="lbl" style="margin-bottom:18px">Isi data diri sekali saja. Setelah itu kamu bisa bayar iuran dan donasi.</p>
  <label class="fld"><span>Nama Lengkap</span><input id="rn" maxlength="80" autocomplete="name" value="${esc((S.user.user_metadata || {}).full_name || '')}"></label>
  <label class="fld"><span>Domisili</span><input id="rd" maxlength="120" placeholder="Kota / desa tempat tinggal sekarang"></label>
  <label class="fld"><span>No. WhatsApp</span><input id="rw" inputmode="tel" maxlength="20" placeholder="08xxxxxxxxxx"></label>
  <div class="fld"><span>Posisi</span><div class="seg" id="sa"><button data-v="bawean">Bawean</button><button data-v="rantau">Rantau</button></div></div>
  <div class="fld"><span>Jenis</span><div class="seg" id="sg"><button data-v="putra">Putra</button><button data-v="putri">Putri</button></div></div>
  <div class="cek"><label><input type="checkbox" id="san"><span>Saya Santri/Alumni Amtsilati</span></label><button type="button" id="tanya" aria-label="Keterangan">?</button>
  <div class="tip" id="tip" hidden><b>Siapa saja boleh mendaftar.</b><br>Santri/alumni Amtsilati: centang, lalu isi tahun. Namamu tampil di data HISABI.<br>Selain santri: tidak perlu dicentang. Di pembukuan dan daftar anggota kamu tertulis <b>“Hamba Allah”</b> (anonim).<br><small>Admin tetap melihat data aslimu untuk pencatatan.</small></div></div>
  <div id="thbox" hidden><label class="fld"><span>Tahun masuk</span><select id="tm">${opsiTahun('Pilih tahun')}</select></label>
  <label class="fld"><span>Tahun keluar</span><select id="tk2">${opsiTahun('Masih aktif')}</select></label></div>
  <div class="err" id="re"></div><button class="cta" id="rs">Daftar</button></div>`;
  const seg = (id, k) => $(id).onclick = e => { const b = e.target.closest('button'); if (!b) return; f[k] = b.dataset.v; [...$(id).children].forEach(x => x.classList.toggle('on', x === b)); };
  seg('#sa', 'asal'); seg('#sg', 'gender'); bindHead();
  $('#san').onchange = e => $('#thbox').hidden = !e.target.checked;
  $('#tanya').onclick = e => { e.stopPropagation(); $('#tip').hidden = !$('#tip').hidden; };
  $('#app').onclick = e => { const t = $('#tip'); if (t && !e.target.closest('#tip')) t.hidden = true; };
  $('#rs').onclick = async () => {
    const nm = $('#rn').value.trim(), dm = $('#rd').value.trim(), wa = $('#rw').value.trim(), er = $('#re');
    if (nm.length < 2) return er.textContent = 'Nama lengkap belum diisi.';
    if (dm.length < 2) return er.textContent = 'Domisili belum diisi.';
    if (!/^[0-9+][0-9 +-]{7,19}$/.test(wa)) return er.textContent = 'Nomor WhatsApp tidak valid.';
    if (!f.asal) return er.textContent = 'Pilih Bawean atau Rantau.';
    if (!f.gender) return er.textContent = 'Pilih Putra atau Putri.';
    const santri = $('#san').checked, tm = santri && +$('#tm').value || null, tkl = santri && +$('#tk2').value || null;
    if (santri && !tm) return er.textContent = 'Pilih tahun masuk.';
    if (tkl && tkl < tm) return er.textContent = 'Tahun keluar tidak boleh sebelum tahun masuk.';
    er.textContent = ''; $('#rs').disabled = true;
    const { error } = await db.from('hisabi_members').insert({ user_id: S.user.id, nama: nm, domisili: dm, wa, asal: f.asal, gender: f.gender, santri, tahun_masuk: tm, tahun_keluar: tkl });
    if (error) { $('#rs').disabled = false; er.textContent = 'Gagal menyimpan: ' + error.message; return; }
    $('#app').innerHTML = '<div class="spin"><i></i></div>'; load();
  };
}

/* ---------- Kerangka + navigasi ---------- */
/* ---------- Tumpukan kartu (2 kartu per menu) ---------- */
const HEAD = 64, RATIO = 85.6 / 54;
function pile(items) { return `<div class="pile" id="pile">${items.join('')}</div>`; }
function layoutPile() {
  const P = $('#pile'); if (!P) return;
  const ord = S.pord[S.tab] || [0, 1];
  const fc = P.querySelector(`.pc[data-k="${ord[ord.length - 1]}"]`); if (!fc) return;
  fc.style.height = 'auto';
  const nat = Math.max(Math.round(P.offsetWidth / RATIO), fc.scrollHeight);
  ord.forEach((k, i) => { const c = P.querySelector(`.pc[data-k="${k}"]`); if (!c) return; c.style.top = (i * HEAD) + 'px'; c.style.zIndex = i + 1; c.style.height = nat + 'px'; });
  P.style.height = ((ord.length - 1) * HEAD + nat) + 'px';
}
function draw() {
  clearInterval(tmr);
  const v = { home, saldo, buku, ang }[S.tab]();
  const nv = (k, ico, l) => `<button class="ni ${S.tab === k ? 'on' : ''}" data-t="${k}">${ic(ico, '')}<span>${l}</span></button>`;
  const atur = S.tab === 'ang' && S.admin ? `<button class="hb" id="st" aria-label="Atur">${ic('gear')}</button>` : '';
  $('#app').innerHTML = `<div class="scr" id="scr">${head(atur)}${v}</div><nav class="nav">${nv('home', 'home', 'Beranda')}${nv('saldo', 'swap', 'Saldo')}<button class="orb" id="orb" aria-label="Semua fitur">${ic('gal', '')}</button>${nv('buku', 'book', 'Pembukuan')}${nv('ang', 'users', 'Anggota')}</nav>${S.tab === 'buku' ? `<button class="dl" id="dl" aria-label="Unduh">${ic('dl')}</button>` : ''}`;
  $('.nav').onclick = e => { const b = e.target.closest('.ni'); if (b) { S.tab = b.dataset.t; draw(); } };
  $('#orb').onclick = () => { try { parent.DRAWER.open(parent.document.querySelector('.bot .orb')); } catch { toast('Buka lewat tombol galaksi di Nawa'); } };
  bind(); bindHead();
  layoutPile();
}
function bind() {
  const on = (s, f) => { const e = $(s); if (e) e.onclick = f; };
  on('#pd', () => donasiSheet()); on('#pi', () => iuranSheet()); on('#ci', () => iuranSheet());
  on('#dl', csv); on('#sh', bagikan); on('#kf', () => { S.filt = S.filt === 'keluar' ? 'all' : 'keluar'; draw(); });
  on('#ad', () => catatSheet()); on('#kf2', konfirmasiSheet); on('#st', setSheet);
  const q = $('#sq'); if (q) q.oninput = () => { S.q = q.value; const p = q.selectionStart; draw(); const n = $('#sq'); n.focus(); n.setSelectionRange(p, p); };
  document.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { S.filt = b.dataset.f; draw(); });
  document.querySelectorAll('[data-m]').forEach(b => b.onclick = () => anggotaSheet(b.dataset.m));
  document.querySelectorAll('[data-del]').forEach(b => b.onclick = () => hapus(b.dataset.del));
  document.querySelectorAll('.pc').forEach(c => c.onclick = () => { const k = +c.dataset.k, o = S.pord[S.tab]; if (o[o.length - 1] === k) return; S.pord[S.tab] = o.filter(x => x !== k).concat(k); layoutPile(); });
  if ($('#tk')) { const t = () => { const e = $('#tk'); if (!e) return; S.r.sisa_detik = Math.max(0, S.r.sisa_detik - 1); let s = S.r.sisa_detik; const d = Math.floor(s / 86400); s %= 86400; const p = n => String(n).padStart(2, '0'); e.textContent = (d ? d + ' hari ' : '') + p(Math.floor(s / 3600)) + ':' + p(Math.floor(s % 3600 / 60)) + ':' + p(s % 60); }; t(); tmr = setInterval(t, 1000); }
}

/* ---------- Beranda ---------- */
function home() {
  const r = S.r, lunas = r.iuran_saya_lunas, mb = r.bulan.slice(-6), mx = Math.max(1, ...mb.map(b => Math.max(b.iuran, b.donasi)));
  const adm = S.admin && !S.me, mn = S.mn || {}, mnI = QRIS_MODE && mn.saya_iuran && !lunas;
  return `
  <div class="lbl">Total Kas ${esc(r.nama_org)}</div><div class="big">${rp(r.saldo_iuran + r.saldo_donasi)}</div>
  <div class="pays"><button class="pay" id="pd">Donasi ${ic('up')}</button><button class="pay" id="pi" ${lunas || adm || mnI ? 'disabled' : ''}>${lunas ? 'Iuran lunas ' + ic('chk') : mnI ? 'Menunggu konfirmasi' : 'Iuran ' + ic('down')}</button><div class="xc"><i>${ic('x')}</i></div></div>
  ${S.admin && QRIS_MODE && mn.semua ? `<button class="cta" id="kf2" style="margin:0 0 14px">${mn.semua} pembayaran menunggu konfirmasi ${ic('arr')}</button>` : ''}
  ${adm ? '<p class="lbl" style="margin:-6px 6px 14px;font-size:13px">Admin tidak membayar iuran. Kamu bisa mencatat iuran tunai dari menu Anggota.</p>' : ''}
  ${pile([
    `<div class="card pc mint" data-k="0"><h3>Pemasukan 6 bulan <span class="chip">${esc(r.periode)}</span></h3>
    <div class="bars">${mb.map(b => `<div class="bc"><div class="bp"><i class="a" style="height:${Math.round(b.iuran / mx * 100)}%"></i><i class="b" style="height:${Math.round(b.donasi / mx * 100)}%"></i></div><span>${bulan(b.p)}</span></div>`).join('')}</div>
    <div class="leg"><span><i style="background:#111"></i>Iuran</span><span><i style="background:#0000002e"></i>Donasi</span></div></div>`,
    `<div class="card pc blk" data-k="1"><h3>Bulan ini</h3>
    <div class="row"><div class="dot">${ic('users')}</div><div class="t"><b>Iuran lunas</b><small>${r.iuran_lunas} dari ${r.anggota_total} anggota</small></div><div class="n">${rp(r.iuran_nominal)}</div></div>
    <div class="row"><div class="dot">${ic('wallet')}</div><div class="t"><b>Saldo iuran</b><small>semua waktu</small></div><div class="n">${rp(r.saldo_iuran)}</div></div>
    <div class="row"><div class="dot">${ic('up')}</div><div class="t"><b>Saldo donasi</b><small>${r.donatur} donatur</small></div><div class="n">${rp(r.saldo_donasi)}</div></div></div>`
  ])}`;
}

/* ---------- Saldo (gaya swap) ---------- */
function saldo() {
  const r = S.r, lunas = r.iuran_saya_lunas;
  return `<div class="timer"><span id="tk">--</span><small>menuju iuran bulan berikutnya</small></div>
  <div class="sw"><div class="card blue"><small>Saldo Donasi</small><div class="amt">${rp(r.saldo_donasi)}</div><small>Masuk ${rp(r.masuk_donasi)} · Keluar ${rp(r.keluar_donasi)}</small></div>
  <div class="swb"><i>${ic('swap')}</i></div>
  <div class="card blk"><small>Saldo Iuran</small><div class="amt">${rp(r.saldo_iuran)}</div><small>Masuk ${rp(r.masuk_iuran)} · Keluar ${rp(r.keluar_iuran)}</small></div></div>
  <div class="drow"><span>Iuran per anggota / bulan</span><b>${rp(r.iuran_nominal)}</b></div>
  <div class="drow"><span>Biaya Midtrans (ditanggung anggota)</span><b>${r.biaya_persen}%${r.biaya_tetap ? ' + ' + rp(r.biaya_tetap) : ''}</b></div>
  <div class="drow"><span>Periode</span><b>${esc(r.periode)}</b></div>
  <div class="drow"><span>Iuran lunas bulan ini</span><b>${r.iuran_lunas} / ${r.anggota_total}</b></div>
  <button class="cta" id="ci" ${lunas || (S.admin && !S.me) ? 'disabled' : ''}>${lunas ? 'Iuran bulan ini lunas ' + ic('chk') : 'Bayar Iuran ' + ic('arr')}</button>`;
}

/* ---------- Pembukuan (gaya "For Dream") ---------- */
function rows() {
  return S.rw.filter(x => S.filt === 'all' ? true : S.filt === 'keluar' ? x.jenis === 'keluar' : x.dana === S.filt && x.jenis !== 'keluar');
}
function buku() {
  const r = S.r, tot = r.saldo_iuran + r.saldo_donasi, pi = tot > 0 ? Math.max(0, Math.min(100, Math.round(r.saldo_iuran / tot * 100))) : 50;
  const list = rows();
  return `<div class="btns"><button class="b-peach ${S.filt === 'keluar' ? 'on' : ''}" id="kf">Pengeluaran</button>${S.admin ? `<button class="b-blk" id="ad" aria-label="Catat">${ic('plus')}</button>` : ''}<button class="b-mint" id="sh">Bagikan ${ic('share')}</button></div>
  <div class="lbl">Total kas</div><div class="big" style="margin-bottom:10px">${rp(tot)}</div>
  <div class="prog"><i class="p1" style="flex:${Math.max(pi, 12)}">${pi}% iuran</i><i class="p2" style="flex:${Math.max(100 - pi, 12)}">${100 - pi}% donasi</i></div>
  ${pile([
    `<div class="card pc blk" data-k="0"><h3>Ringkasan</h3>
    <div class="row"><div class="dot">${ic('users')}</div><div class="t"><b>Iuran</b><small>${r.iuran_lunas} dari ${r.anggota_total} anggota lunas bulan ini</small></div><div class="n">${rp(r.saldo_iuran)}</div></div>
    <div class="row"><div class="dot">${ic('up')}</div><div class="t"><b>Donasi</b><small>${r.donatur} donatur</small></div><div class="n">${rp(r.saldo_donasi)}</div></div>
    <div class="row"><div class="dot">${ic('down')}</div><div class="t"><b>Pengeluaran</b><small>total</small></div><div class="n out">${rp(r.keluar_iuran + r.keluar_donasi)}</div></div></div>`,
    `<div class="card pc wht" data-k="1"><h3>Catatan</h3>
    <div class="fl">${[['all', 'Semua'], ['iuran', 'Iuran'], ['donasi', 'Donasi'], ['keluar', 'Pengeluaran']].map(([k, l]) => `<button data-f="${k}" class="${S.filt === k ? 'on' : ''}">${l}</button>`).join('')}</div>
    ${list.length ? list.map(x => {
      const out = x.jenis === 'keluar', t = x.ket || (x.nama || 'Anggota');
      const sub = x.metode === 'catatan' ? 'Dana ' + x.dana : (x.jenis === 'iuran' ? 'Iuran' : 'Donasi') + (x.metode === 'tunai' ? ' tunai' : '') + (x.asal ? ' · ' + (x.asal === 'bawean' ? 'Bawean' : 'Rantau') : '');
      return `<div class="row"><div class="dot">${ic(out ? 'down' : 'up')}</div><div class="t"><b>${esc(t)}</b><small>${tglid(x.tgl)} · ${esc(sub)}</small></div><div class="n ${out ? 'out' : 'in'}">${out ? '-' : '+'}${rp(x.nominal)}</div>${S.admin && /^L\d+$/.test(x.id) ? `<button data-del="${x.id.slice(1)}" aria-label="Hapus" style="opacity:.5">${ic('x')}</button>` : ''}</div>`;
    }).join('') : '<div class="empty">Belum ada catatan.</div>'}</div>`
  ])}`;
}

/* ---------- Anggota ---------- */
function ang() {
  const q = S.q.trim().toLowerCase(), l = S.ang.filter(a => !q || a.nama.toLowerCase().includes(q));
  return `<div class="lbl" style="margin-bottom:10px">${S.r.iuran_lunas} dari ${S.r.anggota_total} anggota sudah iuran bulan ini</div>
  <input class="search" id="sq" placeholder="Cari nama" value="${esc(S.q)}">
  <div class="card wht" style="padding:8px 18px">${l.length ? l.map(a => `<div class="row" ${S.admin ? `data-m="${a.user_id}" style="cursor:pointer"` : ''}><div class="av" style="width:42px;height:42px;font-size:16px">${esc(a.nama.charAt(0).toUpperCase())}</div><div class="t"><b>${esc(a.nama)}</b><span class="lb ${a.asal === 'bawean' ? 'l-bw' : 'l-rt'}">${a.asal === 'bawean' ? 'Bawean' : 'Rantau'}</span><span class="lb ${a.gender === 'putra' ? 'l-pa' : 'l-pi'}">${a.gender === 'putra' ? 'Putra' : 'Putri'}</span></div><span class="st ${a.lunas ? 'y' : 'n'}">${a.lunas ? 'Lunas' : 'Belum'}</span></div>`).join('') : '<div class="empty">Tidak ada anggota.</div>'}</div>`;
}

/* ---------- Pembayaran ---------- */
function ringkasBayar(n) {
  if (QRIS_MODE) return `<div class="sum"><div class="drow tot"><span>Total bayar</span><span>${rp(n)}</span></div><div class="drow"><span>Biaya tambahan</span><b>Tidak ada</b></div></div>`;
  const f = fee(n); return `<div class="sum"><div class="drow"><span>Nominal</span><b>${rp(n)}</b></div><div class="drow"><span>Biaya Midtrans</span><b>${rp(f)}</b></div><div class="drow tot"><span>Total bayar</span><span>${rp(n + f)}</span></div></div>`;
}
function iuranSheet() {
  if (S.r.iuran_saya_lunas) return toast('Iuran bulan ini sudah lunas.');
  const n = S.r.iuran_nominal;
  sheet(`<button class="x">${ic('x')}</button><h2>Bayar Iuran</h2><p class="mu">Iuran bulan ${esc(S.r.periode)}. Hanya bisa sekali per bulan.</p>${ringkasBayar(n)}<div class="err" id="pe"></div><button class="cta" id="go">${QRIS_MODE ? 'Bayar lewat QRIS' : 'Bayar lewat Midtrans'} ${ic('arr')}</button>`);
  $('#go').onclick = () => QRIS_MODE ? qrisPopup('iuran', n) : bayar('iuran', n);
}
function donasiSheet() {
  let n = 25000;
  sheet(`<button class="x">${ic('x')}</button><h2>Donasi</h2><p class="mu">Donasi bisa kapan saja dan berapa saja (minimal Rp10.000).</p>
  <div class="pre" id="pr">${[10000, 25000, 50000, 100000].map(v => `<button data-v="${v}" class="${v === n ? 'on' : ''}">${rp(v)}</button>`).join('')}</div>
  <label class="fld"><span>Nominal lain</span><input id="dn" inputmode="numeric" placeholder="Contoh: 75000"></label><div id="ds"></div><div class="err" id="pe"></div><button class="cta" id="go">${QRIS_MODE ? 'Bayar lewat QRIS' : 'Bayar lewat Midtrans'} ${ic('arr')}</button>`);
  const up = () => { $('#ds').innerHTML = n >= 10000 ? ringkasBayar(n) : ''; };
  $('#pr').onclick = e => { const b = e.target.closest('button'); if (!b) return; n = +b.dataset.v; $('#dn').value = ''; [...$('#pr').children].forEach(x => x.classList.toggle('on', x === b)); up(); };
  $('#dn').oninput = e => { n = parseInt(e.target.value.replace(/\D/g, '')) || 0; [...$('#pr').children].forEach(x => x.classList.remove('on')); up(); };
  $('#go').onclick = () => { if (n < 10000) return $('#pe').textContent = 'Minimal donasi Rp10.000.'; if (n > 50000000) return $('#pe').textContent = 'Maksimal Rp50.000.000.'; QRIS_MODE ? qrisPopup('donasi', n) : bayar('donasi', n); };
  up();
}
function qrisPopup(jenis, n) {
  sheet(`<button class="x">${ic('x')}</button><h2>Scan QRIS</h2><p class="mu">${jenis === 'iuran' ? 'Iuran ' + esc(S.r.periode) : 'Donasi'} · bayar tepat <b>${rp(n)}</b></p>
  <div class="qr"><img src="qris.jpg" alt="QRIS Eson Space"></div>
  <ol class="stp"><li>Buka e-wallet / m-banking, pilih <b>Scan</b>.</li><li>Scan kode di atas, isi nominal <b>${rp(n)}</b>.</li><li>Setelah berhasil, tekan <b>Saya sudah bayar</b>.</li></ol>
  <a class="lnk" href="qris.jpg" download="QRIS-Eson-Space.jpg">${ic('dl')} Simpan gambar QRIS</a>
  <div class="err" id="pe"></div><button class="cta" id="go">Saya sudah bayar ${ic('chk')}</button><button class="cta2" id="bt">Batal</button>`, true);
  $('#bt').onclick = closeSheet;
  $('#go').onclick = async () => {
    const b = $('#go'); b.disabled = true; $('#pe').textContent = '';
    const { error } = await db.rpc('hisabi_lapor', { p_jenis: jenis, p_nominal: n });
    if (error) { b.disabled = false; $('#pe').textContent = error.message || 'Belum bisa dikirim. Coba lagi.'; return; }
    closeSheet(); toast('Terima kasih. Menunggu konfirmasi admin.'); refresh();
  };
}
async function konfirmasiSheet() {
  sheet(`<button class="x">${ic('x')}</button><h2>Menunggu konfirmasi</h2><p class="mu">Cocokkan dengan mutasi QRIS, lalu konfirmasi.</p><div id="kl"><p class="mu">Memuat…</p></div>`, true);
  const { data, error } = await db.rpc('hisabi_menunggu'); const l = $('#kl'); if (!l) return;
  if (error) { l.innerHTML = `<div class="err">${esc(error.message)}</div>`; return; }
  if (!(data || []).length) { l.innerHTML = '<p class="mu">Tidak ada yang menunggu.</p>'; return; }
  l.innerHTML = data.map(x => `<div class="kr"><div><b>${esc(x.nama)}</b><small>${x.asal === 'bawean' ? 'Bawean' : 'Rantau'} · ${x.jenis === 'iuran' ? 'Iuran' : 'Donasi'} · ${tglid(x.created_at)}</small></div><strong>${rp(x.nominal)}</strong><div class="kb"><button data-o="${esc(x.order_id)}" data-y="1">Konfirmasi</button><button data-o="${esc(x.order_id)}" data-y="0" class="n">Tolak</button></div></div>`).join('');
  l.onclick = async e => { const b = e.target.closest('button[data-o]'); if (!b) return; b.parentNode.querySelectorAll('button').forEach(z => z.disabled = true);
    const r = await db.rpc('hisabi_konfirmasi', { p_order: b.dataset.o, p_terima: b.dataset.y === '1' });
    if (r.error) { toast(r.error.message); } else { toast(b.dataset.y === '1' ? 'Dikonfirmasi.' : 'Ditolak.'); }
    await refresh(); if ((S.mn || {}).semua) konfirmasiSheet(); else closeSheet(); };
}
async function bayar(jenis, nominal) {
  const b = $('#go'), er = $('#pe'); b.disabled = true; er.textContent = '';
  const { data, error } = await db.functions.invoke('hisabi-bayar', { body: { jenis, nominal } });
  if (error || !data || data.error || !data.redirect_url) { b.disabled = false; er.textContent = (data && data.error) || 'Pembayaran belum bisa dibuat. Coba lagi sebentar lagi.'; return; }
  closeSheet(); toast('Membuka halaman pembayaran…');
  const w = window.open(data.redirect_url, '_blank');
  if (!w) { try { top.location.assign(data.redirect_url); } catch { location.assign(data.redirect_url); } }
  pantau(jenis);
}
let pol = null;
function pantau(jenis) {
  clearInterval(pol); const t0 = Date.now(), awal = jenis === 'iuran' ? S.r.iuran_saya_lunas : S.r.saldo_donasi;
  pol = setInterval(async () => {
    if (Date.now() - t0 > 180000) return clearInterval(pol);
    const r = await db.rpc('hisabi_ringkas'); if (!r.data) return;
    const ok = jenis === 'iuran' ? r.data.iuran_saya_lunas && !awal : r.data.saldo_donasi > awal;
    if (ok) { clearInterval(pol); await refresh(); toast(jenis === 'iuran' ? 'Iuran lunas. Terima kasih!' : 'Donasi diterima. Jazakumullah khoiron!'); }
  }, 4000);
}

/* ---------- Admin ---------- */
function catatSheet() {
  const f = { jenis: 'keluar', dana: 'iuran' };
  sheet(`<button class="x">${ic('x')}</button><h2>Catat Pembukuan</h2><p class="mu">Pengeluaran atau pemasukan lain di luar Midtrans.</p>
  <div class="fld"><span>Jenis</span><div class="seg" id="cj"><button data-v="keluar" class="on">Pengeluaran</button><button data-v="masuk">Pemasukan</button></div></div>
  <div class="fld"><span>Dari dana</span><div class="seg" id="cd"><button data-v="iuran" class="on">Dana Iuran</button><button data-v="donasi">Dana Donasi</button></div></div>
  <label class="fld"><span>Nominal (Rp)</span><input id="cn" inputmode="numeric"></label><label class="fld"><span>Keterangan</span><input id="ck" maxlength="200" placeholder="Contoh: Beli konsumsi pengajian"></label>
  <div class="err" id="pe"></div><button class="cta" id="go">Simpan</button>`);
  const seg = (id, k) => $(id).onclick = e => { const b = e.target.closest('button'); if (!b) return; f[k] = b.dataset.v; [...$(id).children].forEach(x => x.classList.toggle('on', x === b)); };
  seg('#cj', 'jenis'); seg('#cd', 'dana');
  $('#go').onclick = async () => {
    const n = parseInt($('#cn').value.replace(/\D/g, '')) || 0, k = $('#ck').value.trim();
    if (n < 1) return $('#pe').textContent = 'Isi nominal.'; if (k.length < 2) return $('#pe').textContent = 'Isi keterangan.';
    $('#go').disabled = true;
    const { error } = await db.rpc('hisabi_catat', { p_jenis: f.jenis, p_dana: f.dana, p_nominal: n, p_ket: k });
    if (error) { $('#go').disabled = false; return $('#pe').textContent = error.message; }
    closeSheet(); await refresh(); toast('Tersimpan.');
  };
}
function hapus(id) {
  sheet(`<button class="x">${ic('x')}</button><h2>Hapus catatan?</h2><p class="mu">Catatan ini akan dihapus dari pembukuan dan saldo dihitung ulang.</p><button class="cta" id="go" style="background:#c0392b">Ya, hapus</button>`);
  $('#go').onclick = async () => { const { error } = await db.rpc('hisabi_hapus', { p_id: +id }); closeSheet(); if (error) return toast(error.message); await refresh(); toast('Dihapus.'); };
}
function anggotaSheet(id) {
  const a = S.ang.find(x => x.user_id === id); if (!a) return;
  sheet(`<button class="x">${ic('x')}</button><h2>${esc(a.nama)}</h2><p class="mu">Posisi: ${a.asal === 'bawean' ? 'Bawean' : 'Rantau'} · ${a.gender === 'putra' ? 'Putra' : 'Putri'}</p>
  <div class="drow"><span>Domisili</span><b>${esc(a.domisili || '-')}</b></div><div class="drow"><span>WhatsApp</span><b>${esc(a.wa || '-')}</b></div><div class="drow"><span>Iuran bulan ini</span><b>${a.lunas ? 'Lunas' : 'Belum'}</b></div>
  <div class="drow"><span>Tahun</span><b id="thn">-</b></div>
  <div class="err" id="pe"></div>${a.lunas ? '' : '<button class="cta" id="ti">Catat iuran tunai</button>'}<button class="cta" id="td" style="background:var(--blue);color:#111">Catat donasi tunai</button>${a.wa ? `<a class="cta" style="background:var(--mint);color:#111;text-decoration:none" target="_blank" rel="noopener" href="https://wa.me/${esc(a.wa.replace(/\D/g, '').replace(/^0/, '62'))}">Chat WhatsApp</a>` : ''}`);
  db.from('hisabi_members').select('santri,tahun_masuk,tahun_keluar').eq('user_id', id).maybeSingle().then(({ data }) => { const e = $('#thn'); if (e && data && data.santri === false) e.textContent = 'Bukan santri (tampil sebagai Hamba Allah)'; else if (e && data && data.tahun_masuk) e.textContent = data.tahun_masuk + ' – ' + (data.tahun_keluar || 'sekarang'); });
  if (S.admin) {
    const h = document.createElement('button'); h.className = 'cta'; h.style.cssText = 'background:#c0392b;color:#fff'; h.textContent = 'Hapus anggota';
    $('#pe').parentNode.appendChild(h);
    h.onclick = async () => {
      if (!h.dataset.ok) { h.dataset.ok = 1; h.textContent = 'Ketuk sekali lagi untuk menghapus'; return; }
      h.disabled = true;
      const { data, error } = await db.from('hisabi_members').delete().eq('user_id', id).select('user_id');
      if (error || !data || !data.length) { h.disabled = false; return $('#pe').textContent = 'Gagal menghapus anggota.'; }
      closeSheet(); await refresh(); toast('Anggota dihapus. Riwayat bayarnya tetap tersimpan.');
    };
  }
  const tunai = async (j, n) => { const { error } = await db.rpc('hisabi_tunai', { p_user: id, p_jenis: j, p_nominal: n }); if (error) return $('#pe').textContent = error.message; closeSheet(); await refresh(); toast('Tercatat lunas.'); };
  if ($('#ti')) $('#ti').onclick = () => tunai('iuran', S.r.iuran_nominal);
  $('#td').onclick = () => { const v = prompt('Nominal donasi tunai (Rp):'); const n = parseInt((v || '').replace(/\D/g, '')) || 0; if (n >= 10000) tunai('donasi', n); else if (v) $('#pe').textContent = 'Minimal donasi Rp10.000.'; };
}
function setSheet() {
  const r = S.r;
  sheet(`<button class="x">${ic('x')}</button><h2>Pengaturan</h2><p class="mu">Hanya admin yang bisa mengubah.</p>
  <label class="fld"><span>Iuran per anggota / bulan (Rp)</span><input id="s1" inputmode="numeric" value="${r.iuran_nominal}"></label>
  <label class="fld"><span>Biaya Midtrans (%)</span><input id="s2" inputmode="decimal" value="${r.biaya_persen}"></label>
  <label class="fld"><span>Biaya tetap (Rp)</span><input id="s3" inputmode="numeric" value="${r.biaya_tetap}"></label><div class="err" id="pe"></div><button class="cta" id="go">Simpan</button>`);
  $('#go').onclick = async () => {
    const a = parseInt($('#s1').value) || 0, b = parseFloat(String($('#s2').value).replace(',', '.')), c = parseInt($('#s3').value) || 0;
    if (a < 1000) return $('#pe').textContent = 'Iuran minimal Rp1.000.'; if (!(b >= 0 && b <= 10)) return $('#pe').textContent = 'Persen 0 sampai 10.';
    const { error } = await db.from('hisabi_settings').update({ iuran_nominal: a, biaya_persen: b, biaya_tetap: c }).eq('id', 1);
    if (error) return $('#pe').textContent = error.message; closeSheet(); await refresh(); toast('Tersimpan.');
  };
}

/* ---------- Ekspor & bagikan ---------- */
function csv() {
  const c = s => '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"';
  const t = ['Tanggal,Jenis,Dana,Nominal,Keterangan,Nama,Posisi,Metode'].concat(S.rw.map(x => [tglid(x.tgl), x.jenis, x.dana, (x.jenis === 'keluar' ? -1 : 1) * x.nominal, x.ket, x.nama, x.asal, x.metode].map(c).join(','))).join('\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + t], { type: 'text/csv' })); a.download = 'pembukuan-hisabi.csv'; document.body.appendChild(a); a.click(); a.remove(); toast('Mengunduh pembukuan…');
}
async function bagikan() {
  const r = S.r, t = `Rekap ${r.nama_org} (${r.periode})\nSaldo iuran: ${rp(r.saldo_iuran)}\nSaldo donasi: ${rp(r.saldo_donasi)}\nTotal kas: ${rp(r.saldo_iuran + r.saldo_donasi)}\nIuran bulan ini: ${r.iuran_lunas}/${r.anggota_total} anggota lunas`;
  try { if (navigator.share) return await navigator.share({ text: t }); } catch { return; }
  try { await navigator.clipboard.writeText(t); toast('Rekap disalin.'); } catch { toast('Tidak bisa menyalin.'); }
}

$('#app').innerHTML = '<div class="spin"><i></i></div>';
load();
addEventListener('focus', () => { if (S.r && !S.loading) refresh(); });
addEventListener('resize', () => layoutPile());
})();
