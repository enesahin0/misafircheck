// Saf simülasyon: DOM veya three.js bilmez, Node'da test edilebilir.
import { TURLER, MODULLER, AKSESUARLAR, YEMLER, UNKURDU, SLOT_SAYISI } from './veri.js';

export const KAZI_W = 72, KAZI_H = 44;

function rng(tohum) {
  let a = tohum >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Toprakta kazılacak hücrelerin sırası: ana şaft, yan galeriler, odalar.
const planOnbellek = new Map();
export function kaziPlani(tohum) {
  if (planOnbellek.has(tohum)) return planOnbellek.get(tohum);
  const r = rng(tohum), sira = [], var_ = new Set();
  const ekle = (x, y) => {
    x = Math.round(x); y = Math.round(y);
    if (x < 2 || x >= KAZI_W - 2 || y < 0 || y >= KAZI_H - 2) return;
    const i = y * KAZI_W + x;
    if (!var_.has(i)) { var_.add(i); sira.push(i); }
  };
  const firca = (x, y) => { ekle(x, y); ekle(x + 1, y); ekle(x, y + 1); ekle(x + 1, y + 1); };
  const tunel = (x, y, hx, hy, uzun) => {
    for (let k = 0; k < uzun; k++) {
      x += hx * 0.7 + (r() - 0.5) * 0.7; y += hy * 0.7 + (r() - 0.5) * 0.45;
      x = Math.max(3, Math.min(KAZI_W - 5, x)); y = Math.max(0, Math.min(KAZI_H - 5, y));
      firca(x, y);
    }
    return [x, y];
  };
  const oda = (cx, cy, rx, ry) => {
    const h = [];
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++)
      for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
        const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
        if (d <= 1) h.push([d, x, y]);
      }
    h.sort((a, b) => a[0] - b[0]).forEach(([, x, y]) => ekle(x, y));
  };
  let uc = [KAZI_W / 2, 0];
  for (let y = 0; y < 4; y++) firca(uc[0], y);
  uc = [uc[0], 3];
  let yon = r() < 0.5 ? -1 : 1;
  const dallar = [];
  for (let kat = 0; kat < 4; kat++) {
    uc = tunel(uc[0], uc[1], (r() - 0.5) * 0.6, 0.9, 10);
    const u = tunel(uc[0], uc[1], yon, 0.12, 10 + r() * 7);
    oda(u[0] + yon * 3, u[1], 6 + r() * 3, 2.8 + r());
    dallar.push([u[0] + yon * 6, u[1], yon]);
    yon = -yon;
  }
  for (const [x, y, h] of dallar) {
    const u = tunel(x, y, h, 0.25, 9 + r() * 8);
    oda(u[0] + h * 2, u[1], 5 + r() * 3, 2.6 + r());
  }
  for (const [x, y, h] of dallar) {
    const u = tunel(x - h * 14, y, -h, 0.15, 14 + r() * 8);
    oda(u[0], u[1], 5 + r() * 3, 2.8 + r());
  }
  planOnbellek.set(tohum, sira);
  return sira;
}

// ---------- durum ----------
export function yeniOyun(turId, baslangic = 'koloni', tohum = Date.now() % 100000) {
  const s = {
    surum: 1, tur: turId, t: 0, puan: 60, tohum, sonId: 0,
    moduller: [], baglantilar: [], yemler: [], defter: [], rozet: {},
    koloni: {
      kralice: true, rezerv: 40, isciler: [], yumurta: [], larva: [], pupa: [],
      karb: 20, prot: 12, ev: null, yumurtaBirikim: 0, olumBirikim: 0, aclik: 0, susuz: 0, dogan: 0, olen: 0
    },
    ciftlik: {
      kepek: 100, havuc: 6, yumurta: [{ n: 8, p: 0.4 }],
      larva: [{ n: 8, p: 0.9 }, { n: 10, p: 0.6 }, { n: 12, p: 0.3 }],
      pupa: [{ n: 3, p: 0.5 }], bocek: [{ n: 6, p: 0.2 }], birikim: 0
    }
  };
  const k = s.koloni;
  const tup = modulEkle(s, 'tup', 4, true);
  k.ev = tup.id;
  if (baslangic === 'koloni') {
    const yasam = modulEkle(s, 'yasam', 5, true);
    const toprak = modulEkle(s, 'toprak', 2, true);
    yasam.aksesuar = ['sekerKabi', 'suKabi', 'yemTabagi'];
    baglan(s, tup.id, yasam.id);
    baglan(s, yasam.id, toprak.id);
    k.isciler = [{ n: 8, yas: 40 }, { n: 10, yas: 15 }, { n: 6, yas: 2 }];
    k.yumurta = [{ n: 12, p: 0.3 }, { n: 8, p: 0.8 }];
    k.larva = [{ n: 7, p: 0.3 }, { n: 6, p: 0.7 }];
    k.pupa = [{ n: 6, p: 0.6 }];
    k.rezerv = 0; k.karb = 60; k.prot = 30;
    yemKoy(s, yasam.id, 'seker', true);
    yemKoy(s, yasam.id, 'su', true);
    yaz(s, 'Genç koloni masaya geldi: bir kraliçe ve 24 işçi.');
  } else {
    yaz(s, 'Çiftleşmiş bir kraliçe tüpe yerleşti. İlk işçiler çıkana kadar kendi yedeğiyle yaşayacak; onu beslemene gerek yok.');
  }
  return s;
}

export function yaz(s, metin) {
  s.defter.unshift({ gun: Math.floor(s.t), metin });
  if (s.defter.length > 80) s.defter.length = 80;
}

export const modul = (s, id) => s.moduller.find(m => m.id === id);
export const toplam = dizi => dizi.reduce((a, c) => a + c.n, 0);
export const isciSayisi = s => toplam(s.koloni.isciler);

export function modulEkle(s, tip, slot, bedava = false) {
  if (slot < 0 || slot >= SLOT_SAYISI || s.moduller.some(m => m.slot === slot)) return null;
  if (!bedava) { if (s.puan < MODULLER[tip].fiyat) return null; s.puan -= MODULLER[tip].fiyat; }
  const m = { id: ++s.sonId, tip, slot, nem: 1, aksesuar: [], kazi: 0, kaziBirikim: 0 };
  if (tip === 'toprak') m.kazi = 14; // giriş deliği hazır
  s.moduller.push(m);
  return m;
}

export function modulKaldir(s, id) {
  const m = modul(s, id);
  if (!m || s.koloni.ev === id) return false;
  s.moduller = s.moduller.filter(x => x !== m);
  s.baglantilar = s.baglantilar.filter(b => b[0] !== id && b[1] !== id);
  s.yemler = s.yemler.filter(y => y.modul !== id);
  s.puan += Math.floor(MODULLER[m.tip].fiyat / 2);
  return true;
}

export function modulTasi(s, id, slot) {
  if (slot < 0 || slot >= SLOT_SAYISI || s.moduller.some(m => m.slot === slot)) return false;
  modul(s, id).slot = slot; return true;
}

export const bagliMi = (s, a, b) => s.baglantilar.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
export function baglan(s, a, b) {
  if (a === b || bagliMi(s, a, b) || !modul(s, a) || !modul(s, b)) return false;
  s.baglantilar.push([a, b]); return true;
}
export function ayir(s, a, b) {
  s.baglantilar = s.baglantilar.filter(([x, y]) => !((x === a && y === b) || (x === b && y === a)));
}

// Bir modülden hortumlarla ulaşılan modüller; yol(id) modül zincirini verir.
export function erisim(s, baslangic) {
  const onceki = new Map([[baslangic, null]]), kuyruk = [baslangic];
  while (kuyruk.length) {
    const u = kuyruk.shift();
    for (const [a, b] of s.baglantilar) {
      const v = a === u ? b : b === u ? a : null;
      if (v !== null && !onceki.has(v)) { onceki.set(v, u); kuyruk.push(v); }
    }
  }
  return onceki;
}
export function modulYolu(s, a, b) {
  const o = erisim(s, a);
  if (!o.has(b)) return null;
  const yol = [];
  for (let u = b; u !== null; u = o.get(u)) yol.unshift(u);
  return yol;
}

export function aksesuarEkle(s, modulId, tip) {
  const m = modul(s, modulId), f = AKSESUARLAR[tip].fiyat;
  if (!m || m.aksesuar.includes(tip) || s.puan < f) return false;
  if (tip === 'isitici' ? !MODULLER[m.tip].yuva : m.tip !== 'yasam') return false;
  s.puan -= f; m.aksesuar.push(tip); return true;
}

export function yemKoy(s, modulId, tip, bedava = false) {
  const m = modul(s, modulId), Y = YEMLER[tip];
  if (!m || m.tip !== 'yasam' || !m.aksesuar.includes(Y.kap)) return 'Bunun için önce uygun kap gerekiyor.';
  if (Y.sadeceTohumcu && !TURLER[s.tur].tohum) return 'Bu tür tohum yemez.';
  const ayni = s.yemler.find(y => y.modul === modulId && y.tip === tip && !y.kuf);
  if (ayni && Y.kap !== 'yemTabagi') { // sıvı kaplar tazelenir
    if (!bedava) { if (s.puan < Y.fiyat) return 'Puan yetmiyor.'; s.puan -= Y.fiyat; }
    ayni.kalan = 1; ayni.yas = 0; return null;
  }
  if (s.yemler.filter(y => y.modul === modulId && YEMLER[y.tip].kap === Y.kap).length >= (Y.kap === 'yemTabagi' ? 5 : 1))
    return 'Kap dolu. Önce temizle.';
  if (Y.ciftlik) {
    if (!hasat(s)) return 'Hazır un kurdu yok. Larvaların büyümesini bekle.';
  } else if (!bedava) {
    if (s.puan < Y.fiyat) return 'Puan yetmiyor.';
    s.puan -= Y.fiyat;
  }
  s.yemler.push({ id: ++s.sonId, modul: modulId, tip, kalan: 1, yas: 0, kuf: false });
  return null;
}

export function temizle(s, modulId) {
  s.yemler = s.yemler.filter(y => !(y.modul === modulId && (y.kuf || y.kalan <= 0.01 || YEMLER[y.tip].kap === 'yemTabagi')));
}

export function sula(s, modulId) { const m = modul(s, modulId); if (m) m.nem = 1; }

export const olgunKurt = s => s.ciftlik.larva.filter(c => c.p >= 0.5).reduce((a, c) => a + c.n, 0);
function hasat(s) {
  const c = s.ciftlik.larva.filter(c => c.p >= 0.5).sort((a, b) => b.p - a.p)[0];
  if (!c) return false;
  c.n--; if (c.n <= 0) s.ciftlik.larva.splice(s.ciftlik.larva.indexOf(c), 1);
  return true;
}
export function ciftlikBesle(s, ne) {
  if (ne === 'kepek') { if (s.puan < 3) return false; s.puan -= 3; s.ciftlik.kepek = Math.min(200, s.ciftlik.kepek + 80); }
  else { if (s.puan < 1) return false; s.puan -= 1; s.ciftlik.havuc = Math.min(12, s.ciftlik.havuc + 4); }
  return true;
}

export function sicaklik(s, modulId) {
  return 22 + (modul(s, modulId)?.aksesuar.includes('isitici') ? 5 : 0);
}
export const sicaklikCarpani = c => Math.max(0, Math.min(1.35, (c - 12) / 12));

export function yuvaKapasitesi(m) {
  if (m.tip === 'toprak') return Math.floor(m.kazi / 1.5);
  return MODULLER[m.tip].kapasite;
}

// ---------- ilerletme ----------
export function ilerlet(s, gun) {
  while (gun > 1e-9) {
    const dt = Math.min(0.25, gun);
    adim(s, dt); gun -= dt;
  }
}

function adim(s, dt) {
  const gunOnce = Math.floor(s.t);
  s.t += dt;
  ciftlikAdim(s, dt);
  koloniAdim(s, dt);

  for (const m of s.moduller) {
    if (MODULLER[m.tip].yuva) m.nem = Math.max(0, m.nem - dt * (m.tip === 'tup' ? 0.012 : 0.025) * (m.aksesuar.includes('isitici') ? 1.6 : 1));
  }
  for (const y of s.yemler) {
    y.yas += dt;
    const Y = YEMLER[y.tip];
    if (y.tip === 'su') y.kalan = Math.max(0, y.kalan - dt * 0.05);
    if (!y.kuf && y.yas > Y.bozulma && y.kalan > 0.01) { y.kuf = true; yaz(s, `${Y.ad} küflendi. Yaşam alanını temizle.`); }
  }
  s.yemler = s.yemler.filter(y => y.kalan > 0.01);
  if (Math.floor(s.t) !== gunOnce) rozetler(s);
}

function yaslandir(dizi, artis) {
  let gecen = 0;
  for (let i = dizi.length - 1; i >= 0; i--) {
    dizi[i].p += artis;
    if (dizi[i].p >= 1) { gecen += dizi[i].n; dizi.splice(i, 1); }
  }
  return gecen;
}
// Aynı yaştaki grupları birleştirerek listeyi küçük tutar.
function kohortEkle(dizi, n, alan = 'p', esik = 0.03) {
  if (n <= 0) return;
  const son = dizi[dizi.length - 1];
  if (son && son[alan] < esik) son.n += n; else dizi.push({ n, [alan]: 0 });
}
function azalt(dizi, n) {
  for (let i = 0; i < dizi.length && n > 0; i++) {
    const d = Math.min(n, dizi[i].n); dizi[i].n -= d; n -= d;
  }
  for (let i = dizi.length - 1; i >= 0; i--) if (dizi[i].n <= 0) dizi.splice(i, 1);
}

function koloniAdim(s, dt) {
  const k = s.koloni, T = TURLER[s.tur];
  const isci = toplam(k.isciler), larva = toplam(k.larva);
  const ulasilan = erisim(s, k.ev);
  const f = sicaklikCarpani(sicaklik(s, k.ev));

  // Toplayıcılar bağlı yaşam alanlarından yem taşır.
  const yemler = s.yemler.filter(y => ulasilan.has(y.modul) && !y.kuf);
  if (isci > 0) {
    const karbKap = 30 + isci * (T.tohum ? 10 : 5), protKap = 30 + isci * 2.5;
    let guc = Math.max(1, isci * 0.3) * 3 * dt;
    for (const y of yemler) {
      const Y = YEMLER[y.tip];
      if (Y.su || guc <= 0) continue;
      const deger = Y.karb + Y.prot;
      const ihtiyac = Math.max(Y.karb > Y.prot ? karbKap - k.karb : protKap - k.prot, 0);
      if (ihtiyac <= 0) continue;
      const al = Math.min(guc, y.kalan * deger, ihtiyac * deger / Math.max(Y.karb, Y.prot));
      y.kalan -= al / deger; guc -= al;
      k.karb = Math.min(karbKap, k.karb + al * Y.karb / deger);
      k.prot = Math.min(protKap, k.prot + al * Y.prot / deger);
    }
  }

  // Tüketim ve açlık
  const karbIhtiyac = isci * 0.35 * dt;
  if (k.karb >= karbIhtiyac) { k.karb -= karbIhtiyac; k.aclik = Math.max(0, k.aclik - dt); }
  else { k.karb = 0; k.aclik += dt; }
  const suVar = modul(s, k.ev).nem > 0.05 || yemler.some(y => y.tip === 'su');
  k.susuz = suVar ? Math.max(0, k.susuz - dt) : k.susuz + dt;

  let olum = isci * 0.0006 * dt;
  if (k.aclik > 3) olum += isci * 0.06 * dt;
  if (k.susuz > 2) olum += isci * 0.12 * dt;
  k.olumBirikim += olum;

  // Yaşlılık
  for (const c of k.isciler) c.yas += dt;
  const yasli = k.isciler.filter(c => c.yas > T.omur).reduce((a, c) => a + c.n, 0);
  k.isciler = k.isciler.filter(c => c.yas <= T.omur);
  k.olen += yasli;
  const ol = Math.min(Math.floor(k.olumBirikim), toplam(k.isciler));
  if (ol > 0) {
    azalt(k.isciler, ol); k.olumBirikim -= ol; k.olen += ol;
    if (k.aclik > 3 && !s.rozet.aclikUyari) { s.rozet.aclikUyari = true; yaz(s, 'İşçiler açlıktan ölüyor! Şekerli su koy.'); }
    if (k.susuz > 2 && !s.rozet.susuzUyari) { s.rozet.susuzUyari = true; yaz(s, 'Koloni susuz kaldı! Yuvayı sula veya su kabı koy.'); }
  }
  if (k.aclik === 0) s.rozet.aclikUyari = false;
  if (k.susuz === 0) s.rozet.susuzUyari = false;

  // Pupadan işçi çıkışı
  const yeni = yaslandir(k.pupa, dt * f / T.pupa);
  if (yeni) {
    if (k.dogan === 0 && isci === 0) yaz(s, 'İlk işçiler kozadan çıktı! Artık dışarıdan yem gerekecek.');
    kohortEkle(k.isciler, yeni, 'yas', 1);
    k.dogan += yeni; s.puan += yeni * 0.5;
  }

  // Larvalar protein olmadan büyümez. Kurucu kraliçe kendi yedeğini kullanır.
  if (larva > 0) {
    const gerek = larva * dt * f * 1.2 / T.larva;
    const stok = k.prot + (isci === 0 ? k.rezerv : 0);
    const oran = gerek > 0 ? Math.min(1, stok / gerek) : 0;
    harca(k, gerek * oran, isci === 0);
    kohortEkle(k.pupa, yaslandir(k.larva, dt * f * oran / T.larva));
  }
  kohortEkle(k.larva, yaslandir(k.yumurta, dt * f / T.yumurta));

  // Yumurtlama
  if (k.kralice) {
    const yavru = toplam(k.yumurta) + larva + toplam(k.pupa);
    const yer = yuvaKapasitesi(modul(s, k.ev)) - (isci + yavru) * 0.6;
    let hizY = Math.min(T.maksYumurta, 0.6 + isci * 0.06) * f;
    if (isci === 0) hizY = yavru >= 16 ? 0 : 2 * f;
    if (yer <= 0 || (isci > 0 && k.aclik > 1)) hizY = 0;
    k.yumurtaBirikim += hizY * dt;
    let n = Math.floor(k.yumurtaBirikim);
    const stok = k.prot + (isci === 0 ? k.rezerv : 0);
    n = Math.min(n, Math.floor(stok / 0.5));
    k.yumurtaBirikim -= Math.floor(k.yumurtaBirikim);
    if (n > 0) {
      if (s.t > 0.5 && !s.rozet.ilkYumurta) { s.rozet.ilkYumurta = true; yaz(s, 'Kraliçe yumurtladı.'); }
      harca(k, n * 0.5, isci === 0);
      kohortEkle(k.yumurta, n);
    }
  }

  // Toprak kazısı: koloniye bağlı her toprak modülünde
  for (const m of s.moduller) {
    if (m.tip !== 'toprak' || !ulasilan.has(m.id) || isci === 0) continue;
    const plan = kaziPlani(s.tohum + m.id);
    const nufus = isci + toplam(k.larva) + toplam(k.pupa);
    const hedef = Math.min(plan.length, 180 + nufus * 2.5);
    if (m.kazi < hedef) {
      m.kaziBirikim += Math.min(isci, 80) * 1.6 * dt * (m.nem > 0.15 ? 1 : 0.3);
      const d = Math.min(Math.floor(m.kaziBirikim), hedef - m.kazi);
      m.kazi += d; m.kaziBirikim -= Math.floor(m.kaziBirikim);
    }
  }

  tasinma(s, ulasilan);
}

function harca(k, miktar, kurucu) {
  if (kurucu) {
    const r = Math.min(k.rezerv, miktar); k.rezerv -= r; miktar -= r;
  }
  k.prot = Math.max(0, k.prot - miktar);
}

// Koloni kalabalıklaşınca veya yuvası kuruyunca daha iyi yuvaya göç eder.
function tasinma(s, ulasilan) {
  const k = s.koloni, isci = toplam(k.isciler);
  if (isci < 5) return;
  const puanla = m => yuvaKapasitesi(m) * (m.nem > 0.2 ? 1 : 0.2);
  const simdi = modul(s, k.ev);
  const nufus = isci + toplam(k.larva) + toplam(k.pupa);
  if (simdi.nem > 0.2 && nufus < yuvaKapasitesi(simdi) * 0.9) return;
  const aday = s.moduller.filter(m => m.id !== k.ev && MODULLER[m.tip].yuva && ulasilan.has(m.id))
    .sort((a, b) => puanla(b) - puanla(a))[0];
  if (aday && puanla(aday) > puanla(simdi) * 1.15 && puanla(aday) > 40) {
    k.ev = aday.id;
    yaz(s, `Koloni göç ediyor: yeni yuva ${MODULLER[aday.tip].ad.toLowerCase()}.`);
  }
}

function ciftlikAdim(s, dt) {
  const c = s.ciftlik;
  const n = toplam(c.larva) + toplam(c.bocek);
  const yemek = n * 0.04 * dt;
  const tok = c.kepek > 0, nemli = c.havuc > 0;
  c.kepek = Math.max(0, c.kepek - yemek);
  c.havuc = Math.max(0, c.havuc - dt * 0.25);
  const hizC = tok ? (nemli ? 1 : 0.5) : 0;
  kohortEkle(c.bocek, yaslandir(c.pupa, dt * hizC / UNKURDU.pupa));
  kohortEkle(c.pupa, yaslandir(c.larva, dt * hizC / UNKURDU.larva));
  kohortEkle(c.larva, yaslandir(c.yumurta, dt * hizC / UNKURDU.yumurta));
  yaslandir(c.bocek, dt / UNKURDU.bocek);
  if (tok && toplam(c.larva) + toplam(c.yumurta) < 220) {
    c.birikim += toplam(c.bocek) * 0.5 * 1.5 * dt * hizC;
    const y = Math.floor(c.birikim);
    c.birikim -= y; kohortEkle(c.yumurta, y);
  }
}

const ROZETLER = [
  ['i1', s => s.koloni.dogan >= 1, 'İlk doğum', 10],
  ['i50', s => isciSayisi(s) >= 50, '50 işçilik koloni', 30],
  ['i150', s => isciSayisi(s) >= 150, '150 işçilik koloni', 60],
  ['i500', s => isciSayisi(s) >= 500, '500 işçilik koloni', 150],
  ['g30', s => s.t >= 30, 'Bir aylık gözlem', 20],
  ['g180', s => s.t >= 180, 'Altı aylık gözlem', 80],
  ['kazi', s => s.moduller.some(m => m.kazi >= 500), 'Derin galeriler', 30]
];
function rozetler(s) {
  for (const [id, kosul, ad, odul] of ROZETLER) {
    if (!s.rozet[id] && kosul(s)) { s.rozet[id] = true; s.puan += odul; yaz(s, `Rozet: ${ad} (+${odul} puan)`); }
  }
  s.puan += 1; // günlük gözlem puanı
}
