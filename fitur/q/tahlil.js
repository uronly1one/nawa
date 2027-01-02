/*!
 * Qalbu App v2.1 — Tahlil & Istighosah (teks Arab, tanpa PDF)
 * Hak cipta © 2026 Qalbu App (uronly1one). Seluruh hak dilindungi.
 * Ayat Al-Qur'an dari tahlil-data.js (quran-json / Tanzil, CC-BY-4.0).
 */
(function () {
  'use strict';
  const A = window.QALBU_AYAT || {};
  const LS = { names: 'qalbu_tahlil_names', fs: 'qalbu_tahlil_fs' };
  const get = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (_) { return d; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- TEKS ---------- */
  const HADIAH = [
    'إِلَى حَضْرَةِ النَّبِيِّ الْمُصْطَفَى سَيِّدِنَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ وَعَلَى آلِهِ وَصَحْبِهِ وَأَزْوَاجِهِ وَذُرِّيَّاتِهِ وَأَهْلِ بَيْتِهِ أَجْمَعِينَ، شَيْءٌ لِلّٰهِ لَهُمُ الْفَاتِحَةُ',
    'ثُمَّ إِلَى أَرْوَاحِ إِخْوَانِهِمْ مِنَ الْأَنْبِيَاءِ وَالْمُرْسَلِينَ وَالْأَوْلِيَاءِ وَالشُّهَدَاءِ وَالصَّالِحِينَ وَالصَّحَابَةِ وَالتَّابِعِينَ وَالْعُلَمَاءِ الْعَامِلِينَ وَالْمُصَنِّفِينَ الْمُخْلِصِينَ وَجَمِيعِ الْمَلَائِكَةِ الْمُقَرَّبِينَ، شَيْءٌ لِلّٰهِ لَهُمُ الْفَاتِحَةُ',
    'ثُمَّ إِلَى أَرْوَاحِ جَمِيعِ أَهْلِ الْقُبُورِ مِنَ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ مِنْ مَشَارِقِ الْأَرْضِ إِلَى مَغَارِبِهَا بَرِّهَا وَبَحْرِهَا، خُصُوصًا آبَاءَنَا وَأُمَّهَاتِنَا وَأَجْدَادَنَا وَجَدَّاتِنَا وَمَشَايِخَنَا وَمَشَايِخَ مَشَايِخِنَا وَلِمَنِ اجْتَمَعْنَا هُنَا بِسَبَبِهِ، شَيْءٌ لِلّٰهِ لَهُمُ الْفَاتِحَةُ'
  ];
  const BISM = A.bismillah || 'بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ';
  const FATIHAH = BISM + ' ' + (A.fatihah || '');
  const SHOLAWAT = 'اللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ';
  const SHOLAWAT2 = 'اللّٰهُمَّ صَلِّ وَسَلِّمْ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ';
  // penanda akhir ayat: lingkaran bernomor (tidak bergantung glyph font)
  const fmt = (t) => String(t || '').replace(/\u06DD([\u0660-\u0669]+)/g, '<span class="th-n">$1</span>');
  const sura = (b, t) => ({ title: t, ar: BISM + ' ' + b });

  const BOOKS = {
    tahlil: {
      label: 'Tahlil',
      items: [
        { title: 'Hadiah Al-Fatihah', hadiah: true },
        { ...sura(A.ikhlas, 'Al-Ikhlas (3x)'), count: 3 },
        sura(A.falaq, 'Al-Falaq'),
        sura(A.nas, 'An-Nas'),
        { title: 'Al-Fatihah', ar: FATIHAH },
        { title: 'Al-Baqarah 1–5', ar: A.baqarah1 },
        { title: 'Al-Baqarah 163', ar: 'وَإِلَٰهُكُمْ إِلَٰهٌ وَاحِدٌ ۖ لَا إِلَٰهَ إِلَّا هُوَ الرَّحْمَٰنُ الرَّحِيمُ' },
        { title: 'Ayat Kursi', ar: A.kursi },
        { title: 'Al-Baqarah 284–286', ar: A.baqarah284.split('\u0648\u064E\u0671\u0639\u06E1')[0].trim() },
        { title: 'Wa’fu ‘anna (3x)', ar: ('\u0648\u064E\u0671\u0639\u06E1' + A.baqarah284.split('\u0648\u064E\u0671\u0639\u06E1')[1]).split(' \u0623\u064E\u0646\u062A')[0], count: 3 },
        { title: 'Anta Maulana', ar: 'أَنتَ مَوۡلَىٰنَا' + A.baqarah284.split('أَنتَ مَوۡلَىٰنَا')[1] },
        { title: 'Irhamna (3x)', ar: 'بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ ارْحَمْنَا', count: 3 },
        /* ---- Tahlil singkat (dari rekaman ustadz) ---- */
        { title: 'Doa Dijauhkan dari Keburukan (3x)', ar: 'اللّٰهُمَّ اصْرِفْ عَنَّا السُّوءَ بِمَا شِئْتَ وَكَيْفَ شِئْتَ، إِنَّكَ عَلَى مَا تَشَاءُ قَدِيرٌ', count: 3 },
        { title: 'Doa untuk Ahlul Bait', ar: A.hud73 + ' ' + A.ahzab33 },
        { title: 'Perintah Bershalawat', ar: A.ahzab56 },
        { title: 'Shalawat Afdhal (3x)', ar: 'اللّٰهُمَّ صَلِّ أَفْضَلَ صَلَاةٍ عَلَى أَسْعَدِ مَخْلُوقَاتِكَ سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّمْ عَدَدَ مَعْلُومَاتِكَ وَمِدَادَ كَلِمَاتِكَ كُلَّمَا ذَكَرَكَ الذَّاكِرُونَ وَغَفَلَ عَنْ ذِكْرِكَ الْغَافِلُونَ', count: 3 },
        { title: 'Wasallim & Doa untuk Para Sahabat', ar: 'وَسَلِّمْ وَرَضِيَ اللهُ تَبَارَكَ وَتَعَالَى عَنْ سَادَاتِنَا أَصْحَابِ رَسُولِ اللهِ أَجْمَعِينَ' },
        { title: 'Hasbalah', ar: 'حَسْبُنَا اللهُ وَنِعْمَ الْوَكِيلُ نِعْمَ الْمَوْلَى وَنِعْمَ النَّصِيرُ' },
        { title: 'Doa Memohon Ampun', ar: 'غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ' },
        { title: 'Hauqalah', ar: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ الْعَلِيِّ الْعَظِيمِ' },
        { title: 'Istighfar (3x)', ar: 'أَسْتَغْفِرُ اللهَ الْعَظِيمَ', count: 3 },
        { title: 'Istighfar', ar: 'أَسْتَغْفِرُ اللهَ الَّذِي لَا إِلٰهَ إِلَّا هُوَ الْحَيَّ الْقَيُّومَ وَأَتُوبُ إِلَيْهِ' },
        { title: 'Tahlil (100x)', ar: 'لَا إِلٰهَ إِلَّا اللهُ', count: 100 },
        { title: 'Kalimat Thayyibah', ar: 'لَا إِلٰهَ إِلَّا اللهُ سَيِّدُنَا مُحَمَّدٌ رَسُولُ اللهِ، لَا إِلٰهَ إِلَّا اللهُ سَيِّدُنَا مُحَمَّدٌ حَبِيبُ اللهِ' },
        { title: 'Shalawat', ar: 'صَلَّى اللهُ عَلَى مُحَمَّدٍ، صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ' },
        { title: 'Shalawat', ar: 'اللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ، يَا رَبِّ صَلِّ عَلَيْهِ وَسَلِّمْ' },
        { title: 'Tasbih', ar: 'سُبْحَانَ اللهِ وَبِحَمْدِهِ، سُبْحَانَ اللهِ الْعَظِيمِ' },
        { title: 'Shalawat Penutup (3x)', ar: 'اللّٰهُمَّ صَلِّ عَلَى حَبِيبِكَ سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَبَارِكْ وَسَلِّمْ أَجْمَعِينَ', count: 3 },
        { title: 'Doa Tahlil', ar: 'الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ، حَمْدًا يُوَافِي نِعَمَهُ وَيُكَافِئُ مَزِيدَهُ، يَا رَبَّنَا لَكَ الْحَمْدُ كَمَا يَنْبَغِي لِجَلَالِ وَجْهِكَ وَعَظِيمِ سُلْطَانِكَ. اللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ. اللّٰهُمَّ اجْعَلْ وَأَوْصِلْ وَتَقَبَّلْ ثَوَابَ مَا قَرَأْنَاهُ مِنَ الْقُرْآنِ الْعَظِيمِ، وَمَا هَلَّلْنَا وَمَا سَبَّحْنَا وَمَا اسْتَغْفَرْنَا وَمَا صَلَّيْنَا عَلَى سَيِّدِنَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ، هَدِيَّةً مِنَّا وَاصِلَةً وَرَحْمَةً نَازِلَةً وَبَرَكَةً شَامِلَةً إِلَى حَضْرَةِ حَبِيبِنَا وَشَفِيعِنَا وَقُرَّةِ أَعْيُنِنَا سَيِّدِنَا وَمَوْلَانَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ، وَإِلَى حَضَرَاتِ جَمِيعِ إِخْوَانِهِ مِنَ الْأَنْبِيَاءِ وَالْمُرْسَلِينَ وَالْأَوْلِيَاءِ وَالشُّهَدَاءِ وَالصَّالِحِينَ وَالصَّحَابَةِ وَالتَّابِعِينَ وَالْعُلَمَاءِ الْعَامِلِينَ وَالْمُصَنِّفِينَ الْمُخْلِصِينَ وَالْمَلَائِكَةِ الْمُقَرَّبِينَ. اللّٰهُمَّ اغْفِرْ لَهُمْ وَارْحَمْهُمْ وَعَافِهِمْ وَاعْفُ عَنْهُمْ، اللّٰهُمَّ اغْفِرْ لَهُنَّ وَارْحَمْهُنَّ وَعَافِهِنَّ وَاعْفُ عَنْهُنَّ. اللّٰهُمَّ اجْعَلْ قُبُورَهُمْ وَقُبُورَهُنَّ رَوْضَةً مِنْ رِيَاضِ الْجِنَانِ، وَلَا تَجْعَلْ قُبُورَهُمْ وَقُبُورَهُنَّ حُفْرَةً مِنْ حُفَرِ النِّيرَانِ. رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ. سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُونَ، وَسَلَامٌ عَلَى الْمُرْسَلِينَ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ.' },
        { title: 'Al-Fatihah Penutup', ar: 'شَيْءٌ لِلّٰهِ لَهُمُ الْفَاتِحَةُ. ' + FATIHAH }
      ]
    },
    istighosah: { pages: 40 },   // halaman asli kitab Istighosah (gambar), tidak diketik ulang
  };

  /* ---------- UI ---------- */
  let root = null, kind = 'tahlil', fs = Number(get(LS.fs, 28)) || 28, counts = {}, wake = null, immersive = false;

  function names() { return get(LS.names, '').split('\n').map((s) => s.trim()).filter(Boolean); }

  function build() {
    root = document.getElementById('tahlilReader');
    root.innerHTML = `
      <div class="th-top" id="thTop">
        <button class="th-ib" id="thClose" aria-label="Tutup">✕</button>
        <div class="th-seg" role="tablist">
          <button data-thkind="tahlil" role="tab">Tahlil</button>
          <button data-thkind="istighosah" role="tab">Istighosah</button>
        </div>
        <button class="th-ib" id="thNames" aria-label="Daftar nama" title="Daftar nama"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 5.2a3 3 0 010 5.6M18 14.4c1.7.8 3 2.5 3 5.6"/></svg></button>
        <button class="th-ib" id="thImm" aria-label="Layar penuh" title="Layar penuh">⛶</button>
      </div>
      <div class="th-tools" id="thTools">
        <button class="th-tb" id="thMinus" aria-label="Perkecil huruf">A−</button>
        <button class="th-tb" id="thPlus" aria-label="Perbesar huruf">A+</button>
        <button class="th-tb" id="thReset">↺ Ulang hitungan</button>
      </div>
      <div class="th-body" id="thBody"></div>
      <button class="th-restore" id="thRestore" aria-label="Tampilkan menu">⛶</button>
      <div class="th-sheet" id="thSheet">
        <div class="th-sheet-card">
          <h3>Daftar nama untuk dihadiahi</h3>
          <p>Satu nama per baris. Akan tampil di bagian Hadiah Al-Fatihah.</p>
          <textarea id="thNamesTxt" rows="6" placeholder="Contoh:&#10;Bapak Fulan bin Fulan&#10;Ibu Fulanah binti Fulan"></textarea>
          <div class="th-sheet-btns"><button class="th-tb" id="thNamesCancel">Batal</button><button class="th-tb th-prim" id="thNamesSave">Simpan</button></div>
        </div>
      </div>`;
    root.addEventListener('click', onClick);
  }

  function render() {
    const b = BOOKS[kind];
    root.querySelectorAll('[data-thkind]').forEach((x) => x.classList.toggle('on', x.dataset.thkind === kind));
    const ns = names();
    ['#thNames', '#thReset'].forEach((id) => { root.querySelector(id).style.display = b.pages ? 'none' : ''; });
    if (b.pages) return renderPages(b.pages);
    const html = b.items.map((it, i) => {
      if (it.hadiah) {
        const pre = ns.length ? (ns.length === 1 ? 'خُصُوصًا إِلَى رُوحِ' : 'خُصُوصًا إِلَى أَرْوَاحِ') : '';
        return `<section class="th-card"><h4>${esc(it.title)}</h4>
          ${HADIAH.map((t) => `<p class="th-ar">${t}</p>`).join('')}
          ${ns.length ? `<p class="th-ar">${pre}</p><ul class="th-names">${ns.map((n) => `<li>${esc(n)}</li>`).join('')}</ul><p class="th-ar">شَيْءٌ لِلّٰهِ لَهُمُ الْفَاتِحَةُ</p>` : `<button class="th-addnames" data-thaddnames>+ Tambah nama yang dihadiahi</button>`}
        </section>`;
      }
      const key = kind + i, c = counts[key] || 0, done = it.count && c >= it.count;
      return `<section class="th-card"><h4>${esc(it.title)}</h4><p class="th-ar">${fmt(it.ar)}</p>
        ${it.count ? `<button class="th-count${done ? ' done' : ''}" data-thcount="${key}" data-thmax="${it.count}">${done ? '✓ Selesai' : c + ' / ' + it.count}<small>${done ? it.count + 'x' : 'ketuk tiap bacaan'}</small></button>` : ''}
      </section>`;
    }).join('');
    const body = root.querySelector('#thBody');
    body.innerHTML = html + '<p class="th-foot">Teks ayat: quran-json (Tanzil). Dzikir & doa: versi umum — mohon dicek dengan guru/kitab Anda.</p>';
    body.style.setProperty('--thfs', fs + 'px');
    body.scrollTop = 0;
  }

  const pageUrl = (n) => `fitur/q/istighosah/${String(n).padStart(2, '0')}.webp`;
  function renderPages(total) {
    const body = root.querySelector('#thBody');
    const c = (getComputedStyle(body.closest('.th') || root).backgroundColor.match(/\d+/g) || [255, 255, 255]);
    const gelap = (+c[0] * 3 + +c[1] * 6 + +c[2]) / 10 < 128;
    body.innerHTML = Array.from({ length: total }, (_, i) => `<img class="th-pg" loading="lazy" width="756" height="1171" alt="Istighosah halaman ${i + 1}" src="${pageUrl(i + 1)}"${gelap ? ' style="filter:invert(1)"' : ''}>`).join('');
    zoomPages(); body.scrollTop = 0;
    for (let i = 1; i <= total; i++) fetch(pageUrl(i)).catch(() => { });   // simpan untuk dibaca offline
  }
  function zoomPages() { root.querySelector('#thBody').style.setProperty('--thz', Math.max(0.7, Math.min(1.8, fs / 28)).toFixed(2)); }

  function onClick(e) {
    const t = e.target;
    const k = t.closest('[data-thkind]');
    if (k) { kind = k.dataset.thkind; return render(); }
    const c = t.closest('[data-thcount]');
    if (c) {
      const key = c.dataset.thcount, max = Number(c.dataset.thmax);
      counts[key] = Math.min(max, (counts[key] || 0) + 1);
      const done = counts[key] >= max;
      c.classList.toggle('done', done);
      c.firstChild.textContent = done ? '✓ Selesai' : counts[key] + ' / ' + max;
      c.querySelector('small').textContent = done ? max + 'x' : 'ketuk tiap bacaan';
      try { if (navigator.vibrate) navigator.vibrate(done ? [30, 40, 30] : 12); } catch (_) {}
      return;
    }
    if (t.closest('[data-thaddnames]') || t.closest('#thNames')) return openSheet();
    if (t.closest('#thClose')) return close();
    if (t.closest('#thImm')) return setImmersive(true);
    if (t.closest('#thRestore')) return setImmersive(false);
    if (t.closest('#thPlus')) return setFs(fs + 3);
    if (t.closest('#thMinus')) return setFs(fs - 3);
    if (t.closest('#thReset')) { counts = {}; return render(); }
    if (t.closest('#thNamesCancel')) return closeSheet();
    if (t.closest('#thNamesSave')) { set(LS.names, root.querySelector('#thNamesTxt').value.slice(0, 2000)); closeSheet(); return render(); }
  }
  function setFs(v) { fs = Math.max(18, Math.min(56, v)); set(LS.fs, fs); root.querySelector('#thBody').style.setProperty('--thfs', fs + 'px'); zoomPages(); }
  function setImmersive(on) { immersive = on; root.classList.toggle('imm', on); }
  function openSheet() { root.querySelector('#thNamesTxt').value = names().join('\n'); root.classList.add('sheet'); }
  function closeSheet() { root.classList.remove('sheet'); }

  function lock() { if (window.QalbuWake) window.QalbuWake.on('tahlil'); }
  function unlock() { if (window.QalbuWake) window.QalbuWake.off('tahlil'); }

  function open(opts) {
    if (!root) build();
    kind = opts && BOOKS[opts.kind] ? opts.kind : 'tahlil';
    counts = {}; setImmersive(false); closeSheet(); render();
    root.classList.add('open'); root.setAttribute('aria-hidden', 'false');
    lock();
  }
  function close() {
    if (!root) return;
    closeSheet(); setImmersive(false); unlock();
    root.classList.remove('open'); root.setAttribute('aria-hidden', 'true');
  }
  function handleBack() {
    if (!root || !root.classList.contains('open')) return false;
    if (root.classList.contains('sheet')) closeSheet();
    else if (immersive) setImmersive(false);
    else close();
    return true;
  }
  window.QalbuTahlil = { open, close, handleBack };
})();
