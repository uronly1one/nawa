const CACHE = 'nawa-v8.22';
const QURAN = 'nawa-quran';   // font mushaf yang pernah dibuka, bertahan lintas versi
const IMG = 'nawa-img';     // gambar yang pernah dibuka (foto, avatar, thumbnail video)
const FILES = 'nawa-files'; // audio/ebook yang disimpan manual oleh pengguna
const SHELL = ['./', 'index.html', 'style.css', 'milky.css', 'fn.css', 'app.js', 'config.js', 'changelog.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'logo.png', 'tile.png', 'retrobit.woff', 'lang-en.js', 'fitur/fitur.js', 'fitur/mini.html', 'fitur/drawer.js', 'fitur/drawer.css', 'fitur/drawer.html', 'fitur/zakat.html', 'fitur/lantun.html', 'fitur/fitur.css', 'fitur/sukaku/index.html', 'fitur/sukaku/app.js', 'fitur/sukaku/style.css', 'fitur/amtsilati/index.html', 'fitur/amtsilati/config.js', 'fitur/q/quran.js', 'fitur/q/mushaf-data.js', 'fitur/q/page-flip.js', 'fitur/q/tahlil.js', 'fitur/q/tahlil-data.js'];
const CDN = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';

// Pasang: ambil file TERBARU langsung dari server (lewati cache browser), lalu aktif seketika
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(async c => {
        await Promise.all(SHELL.map(u =>
          fetch(new Request(u, { cache: 'reload' })).then(r => { if (!r.ok) throw new Error(u); return c.put(u, r); })
        ));
        // Pustaka Supabase ikut disimpan agar aplikasi bisa dibuka tanpa internet
        try { const r = await fetch(CDN); if (r.ok) await c.put(CDN, r); } catch { }
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== IMG && k !== FILES && k !== QURAN).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function trim(c, max) {
  const ks = await c.keys();
  if (ks.length > max) await Promise.all(ks.slice(0, ks.length - max).map(k => c.delete(k)));
}

// Gambar: tampilkan yang tersimpan dulu, perbarui di belakang layar
async function imgFetch(e, req) {
  const c = await caches.open(IMG);
  const hit = await c.match(req);
  const net = fetch(req).then(r => {
    if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()).then(() => trim(c, 150)).catch(() => { });
    return r;
  }).catch(() => null);
  if (hit) { e.waitUntil(net); return hit; }
  return (await net) || Response.error();
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (req.destination === 'image' && (url.hostname.endsWith('supabase.co') || url.hostname === 'i.ytimg.com')) {
    e.respondWith(imgFetch(e, req));
    return;
  }

  // Font halaman mushaf: simpan permanen (termasuk sumber cadangan)
  if (url.pathname.includes('/quran-qcf4@') || url.pathname.includes('/fitur/q/istighosah/')) {
    e.respondWith(caches.open(QURAN).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const r = await fetch(req);
      if (r && r.ok) c.put(req, r.clone()).catch(() => { });
      return r;
    }));
    return;
  }

  // Data & file Supabase lainnya: langsung ke jaringan
  if (url.hostname.endsWith('supabase.co')) return;

  // Pustaka CDN: dari cache dulu (jarang berubah)
  if (url.hostname === 'cdn.jsdelivr.net') {
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(req) || (url.pathname.includes('supabase-js') ? await c.match(CDN) : null);
      if (hit) return hit;
      const r = await fetch(req);
      if (r && r.ok) c.put(req, r.clone());
      return r;
    }));
    return;
  }

  if (url.origin !== location.origin) return;
  // Video panduan: langsung ke jaringan (mendukung putar sebagian, tidak disimpan di cache)
  if (url.pathname.endsWith('.mp4')) return;

  // File aplikasi: selalu cek versi terbaru dulu, cache hanya cadangan saat offline
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const net = (async () => {
      const r = await fetch(new Request(req, { cache: 'no-cache' }));
      if (r && r.ok) c.put(req, r.clone());
      return r;
    })();
    e.waitUntil(net.catch(() => { }));
    const saved = (await c.match(req, { ignoreSearch: true })) || (req.mode === 'navigate' ? await c.match('index.html') : undefined);
    if (!saved) return net.catch(() => Response.error());
    // Sinyal lemah: setelah 3,5 detik pakai simpanan offline, unduhan lanjut di belakang layar
    return Promise.race([net.catch(() => saved), new Promise(ok => setTimeout(() => ok(saved), 3500))]);
  })());
});

// Notifikasi push: muncul seperti WhatsApp, berbunyi sesuai nada notifikasi HP
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil((async () => {
    // Pengingat sholat: bila Nawa sedang terbuka, adzan dibunyikan di dalam aplikasi (tidak dobel)
    if (String(d.tag || '').startsWith('adzan')) {
      const cs = await clients.matchAll({ type: 'window' });
      if (cs.some(c => c.visibilityState === 'visible')) return;
    }
    return self.registration.showNotification(d.title || 'Nawa', {
      body: d.body || 'Ada kabar baru',
      icon: 'logo.png', badge: 'icon-192.png',
      tag: d.tag || 'nawa', renotify: true,
      vibrate: String(d.tag || '').startsWith('adzan') ? [300, 120, 300, 120, 300] : [160, 80, 160],
      data: { go: d.go || 'beranda' }
    });
  })());
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const go = (e.notification.data && e.notification.data.go) || 'beranda';
  e.waitUntil((async () => {
    const list = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of list) {
      if (c.url.startsWith(self.registration.scope)) { await c.focus(); c.postMessage({ type: 'go', r: go }); return; }
    }
    await clients.openWindow('./?go=' + go);
  })());
});

