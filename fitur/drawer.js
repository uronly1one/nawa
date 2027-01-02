/* App drawer galaksi: tombol gelembung di tengah navigasi */
window.DRAWER = (() => {
  let box = null;
  const entry = { dismissable: true, close: () => shut() };
  const shut = () => {
    if (!box) return;
    const el = box; box = null;
    const i = NW.modals.indexOf(entry); if (i >= 0) NW.modals.splice(i, 1);
    el.classList.remove('on'); setTimeout(() => el.remove(), 280);
  };
  function open(btn) {
    if (box) return;
    box = document.createElement('div'); box.className = 'dw';
    const r = btn.getBoundingClientRect();
    box.style.transformOrigin = `${r.x + r.width / 2}px ${r.y + r.height / 2}px`;
    const f = document.createElement('iframe'); f.src = 'fitur/drawer.html'; f.title = 'Semua fitur';
    f.onload = () => box && box.classList.add('on');
    box.appendChild(f); document.body.appendChild(box); NW.modals.push(entry);
  }
  const ft = k => { const b = document.createElement('button'); b.dataset.ft = k; b.hidden = true; document.body.appendChild(b); b.click(); b.remove(); };
  const app = k => NW.open(k, document.querySelector('.bot .orb'));
  const ACT = {
    "Qur'an": () => ft('quran'), Tahlil: () => ft('tahlil'), Kalender: () => ft('kalender'), Amtsilati: () => ft('amtsilati'),
    Lantun: () => app('lantun'), Task: () => app('task'), Tasbih: () => app('tasbih'), Zakat: () => app('zakat'), 'Bobo Store': () => app('bobo'), HISABI: () => app('hisabi'),
    Komunitas: () => NW.go('komunitas'), Pustaka: () => NW.go('pustaka'), Agenda: () => NW.go('jadwal'), Support: () => NW.go('dukung'),
    Movie: () => { NW.go('beranda'); setTimeout(() => { const h = [...document.querySelectorAll('h2.sec')].find(x => x.textContent.trim() === 'Movie'); if (h) h.scrollIntoView({ behavior: 'smooth' }); }, 120); }
  };
  const go = name => { shut(); const x = document.querySelector('.aw-ov #awx'); if (x) x.click(); setTimeout(() => ACT[name] && ACT[name](), x ? 650 : 60); };
  return { open, go, close: shut };
})();
