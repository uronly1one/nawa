/* Fitur tambahan Nawa: 5 tombol di Beranda (Qur'an, Tahlil, Kalender, Amtsilati, Lainnya) */
const FT = [['quran', 'Qur’an', 'book'], ['tahlil', 'Tahlil', 'moon'], ['kalender', 'Kalender', 'calendar'], ['amtsilati', 'Amtsilati', 'cap'], ['lain', 'Lainnya', 'plus']];
function fiturRow() {
  return `<div class="ft-row">${FT.map(([k, l, i]) => `<button class="ft-b" data-ft="${k}"${k === 'lain' ? ' disabled' : ''}><i>${NW.ic(i, 22)}</i><span>${l}</span></button>`).join('')}</div>`;
}
(() => {
  const loaded = {};
  const js = src => loaded[src] || (loaded[src] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { delete loaded[src]; s.remove(); no(); }; document.head.appendChild(s); }));
  const host = id => { if (!document.getElementById(id)) { const d = document.createElement('div'); d.id = id; d.setAttribute('aria-hidden', 'true'); document.body.appendChild(d); } };
  // Warna app luar mengikuti tema Nawa yang sedang aktif
  function paint(f) {
    const cs = getComputedStyle(document.body), v = n => cs.getPropertyValue(n).trim();
    const [bg, sf, sf2, tx, mu, pr, pr2, on, bd] = ['--bg', '--sf', '--sf2', '--tx', '--mu', '--pr', '--pr2', '--on', '--bd'].map(v);
    const map = { '--sf': sf, '--tx': tx, '--mu': mu, '--pr': pr, '--on': on, '--bd': bd, '--top': bg, '--topink': tx, '--topmute': mu, '--topline': bd, '--sheet': sf, '--ink': tx, '--mute': mu, '--line': bd, '--soft': sf2, '--pill': pr, '--pillink': on, '--peach': sf2,
      '--emerald-deep': pr, '--emerald-mid': pr, '--teal-lux': pr2, '--gold-lux': pr2, '--gold-bright': pr2, '--gold-soft': sf2, '--card': sf, '--bg': bg, '--b': bg, '--n': tx, '--m': mu, '--r': pr, '--ro': on };
    const d = f.contentDocument; if (!d) return;
    const st = d.createElement('style');
    st.textContent = ':root,:root[data-theme],body,body.night-mode{' + Object.entries(map).filter(x => x[1]).map(([k, x]) => k + ':' + x + ' !important').join(';') + '}';
    d.head.appendChild(st);
  }
  // Jendela mini Nawa memuat halaman lokal: samakan warna, sembunyikan merek Sukaku
  document.addEventListener('load', e => {
    const fr = e.target;
    if (fr.tagName !== 'IFRAME' || !fr.closest('.aw')) return;
    const u = fr.getAttribute('src') || ''; if (!/^fitur\/(sukaku|amtsilati|mini|lantun|zakat)/.test(u)) return;
    paint(fr);
    const d = fr.contentDocument; if (!d || !u.startsWith('fitur/sukaku')) return;
    const st = d.createElement('style'); st.textContent = '#hdr,#splash{display:none!important}#view{padding-top:8px}'; d.head.appendChild(st);
  }, true);
  // Qur'an & Tahlil: membesar dari tombol yang diketuk (gaya iOS)
  function zoom(id, btn) {
    const el = document.getElementById(id), r = btn.getBoundingClientRect();
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.animate([{ transformOrigin: `${r.x + r.width / 2}px ${r.y + r.height / 2}px`, transform: 'scale(.12)', opacity: 0 }, { transformOrigin: `${r.x + r.width / 2}px ${r.y + r.height / 2}px`, transform: 'none', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.2,.95,.3,1.08)' });
  }
  // Pembaca masuk tumpukan "kembali" milik Nawa, jadi tidak ada riwayat sisa
  function track(id, api) {
    const el = document.getElementById(id), M = NW.modals;
    const entry = { dismissable: true, close: () => { api().handleBack(); if (el.classList.contains('open')) M.push(entry); } };
    const drop = () => { const i = M.indexOf(entry); if (i >= 0) M.splice(i, 1); };
    // close() Nawa dipanggil tanpa melepas entri, jadi lepas dulu
    const inner = entry.close; entry.close = () => { drop(); inner(); };
    M.push(entry);
    const mo = new MutationObserver(() => { if (!el.classList.contains('open')) { drop(); mo.disconnect(); } });
    mo.observe(el, { attributes: true, attributeFilter: ['class'] });
  }
  let busy = false;
  // Pemuat tetap tampil di wadah sampai halaman mushaf siap (maks. 8 detik)
  const pageReady = () => new Promise(ok => {
    const t0 = Date.now();
    const tick = () => {
      const n = document.querySelector('#quranReader #qrRange')?.value;
      const l = document.querySelector(`#quranReader .mp[data-p="${n}"] .mp-load`);
      if ((l && (l.style.display === 'none' || l.textContent.trim())) || Date.now() - t0 > 8000 || !document.querySelector('#quranReader.open')) return ok();
      setTimeout(tick, 100);
    };
    setTimeout(tick, 200);
  });
  async function reader(kind, btn) {
    const q = kind === 'quran', id = q ? 'quranReader' : 'tahlilReader';
    if (busy || document.getElementById(id)?.classList.contains('open')) return;
    busy = true;
    const ld = document.createElement('div'); ld.className = 'ft-load'; ld.innerHTML = '<i></i>';
    document.body.appendChild(ld);
    try {
      host(id);
      if (q) { await js('fitur/q/page-flip.js'); await js('fitur/q/mushaf-data.js'); await js('fitur/q/quran.js'); window.QalbuQuran.open({}); }
      else { await js('fitur/q/tahlil-data.js'); await js('fitur/q/tahlil.js'); window.QalbuTahlil.open({ kind: 'tahlil' }); }
      zoom(id, btn); track(id, () => (q ? window.QalbuQuran : window.QalbuTahlil));
      if (q) await pageReady();
    } catch (_) { NW.toast('Gagal memuat. Periksa internet.'); }
    ld.remove(); busy = false;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-ft]'); if (!b) return;
    const k = b.dataset.ft;
    if (k === 'lain') return NW.more();
    if (!(window.NW && NW.ok())) return NW.login();
    if (k === 'quran' || k === 'tahlil') reader(k, b); else NW.open(k === 'amtsilati' ? 'kitab' : k, b);
  });
})();
/* Mesin Lantun: hidup di halaman induk agar lagu tetap berjalan saat popup ditutup.
   Lagu & cover di Supabase; hanya admin yang bisa mengubah (dijaga juga oleh RLS). */
window.LANTUN = (() => {
  const au = new Audio(), L = { au, list: [], i: -1, ui: null, err: '' };
  const draw = () => { try { L.ui && L.ui(); } catch (_) {} };
  const favs = () => { try { return JSON.parse(localStorage.getItem('nawa_lantun_fav')) || []; } catch (_) { return []; } };
  const url = p => (p ? NW.sb.storage.from('lantun').getPublicUrl(p).data.publicUrl : '');
  L.admin = () => NW.admin();
  L.load = async () => {
    const cur = L.list[L.i];
    const { data, error } = await NW.sb.from('lantun').select('*').order('created_at');
    L.err = error ? 'Daftar lagu belum bisa dimuat' : '';
    if (!error) { const fv = favs(); L.list = (data || []).map(x => ({ ...x, cover: url(x.cover_path), fav: fv.includes(x.id) })); L.i = cur ? L.list.findIndex(x => x.id === cur.id) : -1; }
    draw();
  };
  L.play = k => { const c = L.list[k]; if (!c) return; L.i = k; au.src = url(c.audio_path); au.play().catch(() => {}); draw(); };
  L.step = d => { if (L.list.length) L.play((L.i + d + L.list.length) % L.list.length); };
  L.toggle = () => { if (L.i < 0) return L.play(0); if (au.paused) au.play().catch(() => {}); else au.pause(); };
  L.fav = () => { const c = L.list[L.i]; if (!c) return; c.fav = !c.fav; localStorage.setItem('nawa_lantun_fav', JSON.stringify(L.list.filter(x => x.fav).map(x => x.id))); draw(); };
  const upload = async f => {
    const path = Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.' + (f.name.split('.').pop() || 'bin').toLowerCase().replace(/[^a-z0-9]/g, '');
    const { error } = await NW.sb.storage.from('lantun').upload(path, f, { contentType: f.type });
    if (error) throw error; return path;
  };
  const drop = paths => NW.sb.storage.from('lantun').remove(paths.filter(Boolean));
  const run = async fn => { if (!L.admin()) return; try { await fn(); } catch (_) { NW.toast('Gagal menyimpan. Cek internet, ukuran file (maks 20 MB), dan SQL v8.5.4.'); } L.busy = ''; await L.load(); };
  L.add = files => L.busy ? null : run(async () => {
    let n = 0;
    for (const f of files) {
      L.busy = `Mengunggah ${++n}/${files.length}…`; draw();
      NW.toast('Mengunggah ' + f.name);
      const path = await upload(f);
      const { error } = await NW.sb.from('lantun').insert({ title: f.name.replace(/\.[^.]+$/, '').slice(0, 150), audio_path: path });
      if (error) { await drop([path]); throw error; }
    }
  });
  L.save = (k, title, cover, artist) => run(async () => {
    const c = L.list[k], v = { title: title.trim().slice(0, 150) || c.title };
    if (artist != null && artist.trim() !== (c.artist || '')) v.artist = artist.trim().slice(0, 100);
    if (cover) v.cover_path = await upload(cover);
    const { error } = await NW.sb.from('lantun').update(v).eq('id', c.id);
    if (error) { await drop([v.cover_path]); throw error; }
    if (cover) await drop([c.cover_path]);
  });
  L.del = k => run(async () => {
    const c = L.list[k];
    const { error } = await NW.sb.from('lantun').delete().eq('id', c.id);
    if (error) throw error;
    if (k === L.i) { au.pause(); au.removeAttribute('src'); L.i = -1; }
    await drop([c.audio_path, c.cover_path]);
  });
  L.stop = () => { au.pause(); au.removeAttribute('src'); au.load(); L.i = -1; if (navigator.mediaSession) navigator.mediaSession.metadata = null; draw(); };
  // Kontrol di layar kunci; lagu tetap jalan saat layar mati
  const ms = navigator.mediaSession;
  if (ms) [['play', () => au.play()], ['pause', () => au.pause()], ['nexttrack', () => L.step(1)], ['previoustrack', () => L.step(-1)]].forEach(([k, fn]) => { try { ms.setActionHandler(k, fn); } catch (_) {} });
  au.addEventListener('play', () => { const c = L.list[L.i]; if (ms && c && window.MediaMetadata) ms.metadata = new MediaMetadata({ title: c.title, artist: c.artist || 'Lantun · Nawa', artwork: [{ src: c.cover || 'icon-512.png' }] }); });
  au.onended = () => L.step(1); au.onplay = au.onpause = draw;
  // Kartu "sedang mendengarkan" di Beranda
  L.card = el => {
    el = el || document.getElementById('npc'); if (!el) return;
    const c = L.list[L.i], box = document.createElement('div'); box.className = 'np';
    const img = document.createElement(c && c.cover ? 'img' : 'div');
    if (c && c.cover) { img.src = c.cover; img.alt = ''; } else { img.className = 'npi'; img.textContent = '♪'; }
    const tx = document.createElement('div');
    tx.innerHTML = '<span class="chip"></span><h3></h3><small></small>';
    tx.children[0].textContent = c && au.paused ? 'Dijeda' : 'Sedang mendengarkan';
    tx.children[1].textContent = c ? c.title : 'Belum ada lagu';
    tx.children[2].textContent = c ? (c.artist || 'Artis belum diisi') : 'Putar dari Lantun';
    box.append(img, tx); el.replaceChildren(box); window.NawaTicker && NawaTicker();
  };
  ['play', 'pause', 'emptied'].forEach(n => au.addEventListener(n, () => { L.card(); window.NawaTicker && NawaTicker(); }));
  // Teks untuk pengumuman berjalan (sama dengan kartu, tanpa cover)
  L.line = () => { const c = L.list[L.i]; return c ? `${au.paused ? 'Dijeda' : 'Sedang mendengarkan'}: ${c.title} – ${c.artist || 'Artis belum diisi'}` : ''; };
  return L;
})();

/* Layar tetap menyala selama membaca Qur'an, Tahlil, Istighosah */
(() => {
  const on = new Set(); let lock = null;
  const sync = async () => {
    try {
      if (on.size && !lock && !document.hidden && navigator.wakeLock) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); }
      if (!on.size && lock) { const l = lock; lock = null; await l.release(); }
    } catch (_) {}
  };
  window.QalbuWake = { on: k => { on.add(k); sync(); }, off: k => { on.delete(k); sync(); } };
  document.addEventListener('visibilitychange', sync);
})();
/* Pengingat Task tetap jalan walau popup ditutup (aturan ulang sama dengan Task) */
(() => {
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (_) { return d; } };
  const ds = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const pd = s => new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10), 12);
  const occurs = (t, d) => !t.deleted && d >= t.date && (t.repeat === 'daily' || (t.repeat === 'none' && d === t.date) || (t.repeat === 'weekly' && pd(d).getDay() === pd(t.date).getDay()) ||
    (t.repeat === 'monthly' && +d.slice(8) === Math.min(+t.date.slice(8), new Date(+d.slice(0, 4), +d.slice(5, 7), 0).getDate())));
  function check() {
    if (!(window.NW && NW.ok()) || document.querySelector('.aw iframe[src^="fitur/sukaku"]')) return;
    const fired = get('sk_fired', {}), now = Date.now(), tm = new Date(); tm.setDate(tm.getDate() + 1);
    let changed = false;
    [ds(new Date()), ds(tm)].forEach(d => get('sk_tasks', []).forEach(t => {
      if (!occurs(t, d) || !(t.remind >= 0) || (t.done_dates || []).includes(d)) return;
      const at = new Date(`${d}T${t.start || '08:00'}:00`).getTime() - t.remind * 60000, key = `${t.id}|${d}|${t.remind}`;
      if (at > now || now - at >= 216e5 || fired[key]) return;
      fired[key] = now; changed = true;
      const body = t.start ? 'Pukul ' + t.start : 'Hari ini';
      if (!document.hidden) { NW.toast('Pengingat: ' + t.title); navigator.vibrate && navigator.vibrate([200, 100, 200]); }
      if (window.Notification && Notification.permission === 'granted' && navigator.serviceWorker)
        navigator.serviceWorker.ready.then(r => r.showNotification(t.title, { body, tag: key, icon: 'icon-192.png', badge: 'icon-192.png', vibrate: [200, 100, 200] })).catch(() => {});
    }));
    if (changed) localStorage.setItem('sk_fired', JSON.stringify(fired));
  }
  setInterval(check, 20000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  window.NawaTaskCheck = check;
})();

