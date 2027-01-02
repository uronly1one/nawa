/* Bobo Store — Produk digital & voucher (bayar Midtrans, kode keluar otomatis setelah lunas).
   Memakai: db, $, esc, rp, check, admin, view dari app.js. Seluruh pembayaran lewat fungsi server "vc-beli". */
window.DG = (() => {
  const fmt = c => String(c || '').replace(/(.{4})(?=.)/g, '$1-');
  const S = { prods: [], owned: new Set(), orders: [], ok: null };
  let waiting = false, poll = 0;
  const NAMA = k => (S.prods.find(p => p.key === k) || {}).nama || k;
  const GRAD = ['#2f6f5e,#7fc8a9', '#6b4fa3,#b79ae6', '#b5532f,#f2b36b', '#2c5f8a,#7ec0ee'];
  const copy = (t, msg) => (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => alert(msg || 'Disalin'), () => prompt('Salin kode ini:', t));

  async function fetchAll() {
    try {
      const [p, o, w] = await Promise.all([
        db.from('vc_products').select('key,nama,harga,deskripsi,jual,urutan').order('urutan'),
        db.from('vc_orders').select('order_id,product,jumlah,status,code,created_at').order('created_at', { ascending: false }).limit(30),
        db.rpc('vc_my')]);
      if (p.error || o.error) { S.ok = false; return; }
      S.prods = p.data || []; S.orders = o.data || []; S.owned = new Set(w.data || []); S.ok = true;
    } catch { S.ok = false; }
  }

  /* ---------- Beranda: kartu produk digital ---------- */
  function homeHtml() {
    const l = S.prods.filter(p => p.jual && p.harga > 0);
    if (!l.length) return '';
    return `<h2>Produk Digital</h2><div class="dg-row">${l.map((p, i) => {
      const own = S.owned.has(p.key) && !admin;
      return `<article class="dg-card" style="background:linear-gradient(135deg,${GRAD[i % GRAD.length]})"><small>VOUCHER DIGITAL</small><b>${esc(p.nama)}</b><p>${esc(p.deskripsi || 'Buka konten selamanya di akun Nawa-mu.')}</p><div class="dg-b"><span>${own ? 'Sudah dimiliki' : rp(p.harga)}</span>${own ? '' : `<button class="dark" data-dg="beli" data-id="${esc(p.key)}">Beli</button>`}</div></article>`;
    }).join('')}</div>`;
  }

  /* ---------- Akun: pembelian digital ---------- */
  function ordersHtml() {
    if (!S.orders.length) return '';
    const st = o => o.status === 'settlement' ? 'Lunas' : o.status === 'pending' ? 'Menunggu pembayaran' : 'Kedaluwarsa / batal';
    return `<div class="box"><h2>Pembelian Digital</h2>${S.orders.map(o => {
      const ok = o.status === 'settlement';
      return `<div class="order"><b>${esc(NAMA(o.product))}</b><br><small>${rp(o.jumlah)} · ${st(o)} · ${new Date(o.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</small>${ok && o.code ? `<div class="dg-code">${fmt(o.code)}</div><div class="row"><button data-dg="salin" data-id="${esc(o.code)}">Salin kode</button>${S.owned.has(o.product) ? '<small>Sudah dibuka ✓</small>' : `<button class="dark" data-dg="pakai" data-id="${esc(o.code)}">Pakai sekarang</button>`}</div>` : ''}</div>`;
    }).join('')}</div>`;
  }

  /* ---------- Kelola toko (admin) ---------- */
  function adminHtml() {
    if (!S.prods.length) return '<h2>Produk digital</h2><p><small>Belum ada produk digital. Jalankan update-v8.11.sql dulu.</small></p>';
    return `<h2>Produk digital</h2>${S.prods.map(p => `<form class="box dg-ed" data-dg-form="${esc(p.key)}"><b>${esc(p.nama)}</b><input name="harga" type="number" min="0" inputmode="numeric" placeholder="Harga (Rp)" value="${p.harga || ''}"><input name="deskripsi" placeholder="Deskripsi singkat" value="${esc(p.deskripsi || '')}"><label class="row"><span>Dijual di toko</span><input style="width:24px" type="checkbox" name="jual" ${p.jual ? 'checked' : ''}></label><button class="dark full">Simpan</button></form>`).join('')}
      <form class="box" data-dg-form="__gen"><h2>Buat kode manual</h2><small>Untuk hadiah atau promo di luar pembelian.</small><select name="p">${S.prods.map(p => `<option value="${esc(p.key)}">${esc(p.nama)}</option>`).join('')}</select><input name="n" type="number" min="1" max="200" value="1" inputmode="numeric"><button class="dark full">Buat kode</button><textarea id="dg-new" readonly rows="3" hidden></textarea></form>`;
  }

  function paint() {
    const a = $('#dg'), b = $('#dgo'), c = $('#dga');
    if (a) a.innerHTML = S.ok ? homeHtml() : '';
    if (b) b.innerHTML = S.ok ? ordersHtml() : '';
    if (c) c.innerHTML = S.ok === false ? '<p><small>Produk digital belum aktif (jalankan update-v8.11.sql).</small></p>' : adminHtml();
  }
  async function after(v) {
    if (!['home', 'account', 'admin'].includes(v)) return;
    paint();                       // tampilkan data lama dulu agar tidak berkedip
    await fetchAll();
    const again = () => { if (view === v && !document.activeElement?.closest?.('.dg-ed')) paint(); };
    again(); setTimeout(again, 700);   // layar bisa digambar ulang oleh app.js; gambar bagian ini lagi
  }

  /* ---------- Pembayaran ---------- */
  async function beli(key) {
    const p = S.prods.find(x => x.key === key); if (!p) return;
    if (!confirm(`Beli "${p.nama}" seharga ${rp(p.harga)}?\nPembayaran lewat Midtrans (QRIS, e-wallet, transfer bank). Kode voucher langsung muncul setelah lunas.`)) return;
    try {
      const { data, error } = await db.functions.invoke('vc-beli', { body: { product: key } });
      if (error || !data || data.error || !data.redirect_url) {
        let m = data && data.error; if (!m && error && error.context && error.context.json) { try { m = (await error.context.json()).error; } catch { } }
        return alert(m || 'Pembayaran belum bisa dibuat. Coba lagi nanti');
      }
      waiting = true;
      const w = window.open(data.redirect_url, '_blank');
      if (!w) { try { top.location.assign(data.redirect_url); } catch { location.assign(data.redirect_url); } }
    } catch { alert('Tidak bisa terhubung. Cek internet lalu coba lagi.'); }
  }
  // Setelah kembali dari halaman Midtrans: cek status beberapa kali sampai lunas
  function watch() {
    if (!waiting) return; clearInterval(poll); let n = 0;
    poll = setInterval(async () => {
      n++; const had = new Set(S.orders.filter(o => o.status === 'settlement').map(o => o.order_id));
      await fetchAll();
      const fresh = S.orders.find(o => o.status === 'settlement' && !had.has(o.order_id) && o.code);
      if (fresh) { clearInterval(poll); waiting = false; paint(); showCode(fresh); }
      else if (n >= 15) { clearInterval(poll); waiting = false; }
    }, 4000);
  }
  function showCode(o) {
    document.body.insertAdjacentHTML('beforeend', `<div class="overlay" id="dgp"><div class="pop"><h2>Pembayaran berhasil 🎉</h2><p><small>${esc(NAMA(o.product))}</small></p><div class="dg-code">${fmt(o.code)}</div><div class="row"><button data-dg="salin" data-id="${esc(o.code)}">Salin kode</button><button class="dark" data-dg="pakai" data-id="${esc(o.code)}">Pakai sekarang</button></div><button class="full" data-dg="tutup">Nanti saja</button></div></div>`);
  }
  async function pakai(code) {
    try {
      const { data, error } = await db.rpc('vc_redeem', { p_code: code });
      if (error) throw error;
      alert(data && data.ok ? `${data.nama || 'Konten'} sudah terbuka. Buka lewat Nawa.` : ((data && data.msg) || 'Kode tidak bisa dipakai'));
    } catch { alert('Tidak bisa terhubung. Coba lagi.'); }
    $('#dgp')?.remove(); await fetchAll(); paint();
  }

  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-dg]'); if (!b) return;
    const { dg, id } = b.dataset;
    if (dg === 'beli') return beli(id);
    if (dg === 'salin') return copy(fmt(id), 'Kode disalin');
    if (dg === 'pakai') return pakai(id);
    if (dg === 'tutup') $('#dgp')?.remove();
  });
  document.addEventListener('submit', async e => {
    const f = e.target.closest('[data-dg-form]'); if (!f) return;
    e.preventDefault(); e.stopPropagation();
    const v = Object.fromEntries(new FormData(f)), btn = f.querySelector('button'); btn.disabled = true;
    try {
      if (f.dataset.dgForm === '__gen') {
        const r = check(await db.rpc('vc_generate', { p_product: v.p, p_count: Math.max(1, Math.min(200, +v.n || 1)), p_note: 'manual' }));
        const t = $('#dg-new'); t.hidden = false; t.value = r.map(fmt).join('\n'); t.rows = Math.min(8, r.length); t.select();
      } else {
        check(await db.from('vc_products').update({ harga: Math.max(0, parseInt(v.harga, 10) || 0), deskripsi: (v.deskripsi || '').trim() || null, jual: !!v.jual }).eq('key', f.dataset.dgForm));
        await fetchAll(); alert('Tersimpan');
      }
    } finally { btn.disabled = false; }
  }, true);
  addEventListener('focus', watch);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) watch(); });
  return { after };
})();
