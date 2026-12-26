// Film çekirdeği: aynı oyun, aynı motor; kamera, ışık, mevsim ve kurgu yönetmende.
// Aynı dosya hem masada (yonetmen.html) hem kayıtta (cek.js) çalışır: masada ne görünüyorsa videoda o çıkar.
const FILM = { OLAY: {}, olay: '' };
FILM.K = 4.5; // değişmeyen stil: dikey karede 240 piksel genişlik. Küçük mekân için bu değil, sahnenin `yogun` değeri artar
FILM.BOY = { '9:16': [1080, 1920], '4:5': [1080, 1350], '1:1': [1080, 1080], '16:9': [1920, 1080], '21:9': [2560, 1080] };
// Açı tektir ve değişmez: 30 derece yukarıdan, -45 yönünden. Yönetmen yalnız kadrajı, kaymayı ve ışığı seçer.
// Kadraj: bir oyun pikselinin videoda kaç piksel kapladığı. Büyüdükçe yaklaşır, detay artmaz.
FILM.KADRAJ = { cokgenis: ['Çok geniş', 5], genis: ['Geniş', 7], orta: ['Orta', 10], yakin: ['Yakın', 14], detay: ['Detay', 20] };
FILM.HIZ = [[.25, 'Çok ağır'], [.5, 'Ağır'], [1, 'Normal'], [2, 'Hızlı'], [4, 'Zaman atlar']];
// Mevsimler: bitki rengi + kar örtüsü + uçuşan yaprak
FILM.MEVSIM = {
  '': ['Sahnenin kendisi', {}], taze: ['Taze yeşil', { mevsim: 5 }], cicek: ['Çiçek zamanı', { mevsim: 1 }], yaz: ['Yaz', { mevsim: 2 }], kurak: ['Kurak yaz', { mevsim: 6 }], guz: ['Sonbahar', { mevsim: 3, yaprak: .35 }], dokum: ['Yaprak dökümü', { mevsim: 7, yaprak: .8 }],
  ilkkar: ['İlk kar', { mevsim: 7, ortu: .36 }], kis: ['Kış', { mevsim: 4, ortu: .66 }], karakis: ['Kara kış', { mevsim: 4, ortu: .96 }], erime: ['Karlar erirken', { mevsim: 4, ortu: .43, islak: .8 }]
};
// Hava: günün saatinin ve mevsimin üstüne biner. kap: göğün kapalılığı, güneşi keser ve rengi griye çeker
FILM.HAVA = {
  '': ['Sahnenin kendisi', {}], acik: ['Açık', { kar: 0, yagmur: 0, islak: 0, sis: .04, ruzgar: .4 }], bulutlu: ['Parçalı bulut', { bulut: 1, kap: .12, kar: 0, yagmur: 0, ruzgar: .7 }], kapali: ['Kapalı', { kap: .85, sis: .20, kar: 0, yagmur: 0 }], pus: ['Pus', { kap: .40, sis: .62, kar: 0, yagmur: 0 }], sisli: ['Yoğun sis', { kap: .70, sis: .92, yerSis: .4, kar: 0, yagmur: 0, ruzgar: .1 }], yersis: ['Yere çökmüş sis', { yerSis: .85, sis: .25, kar: 0, yagmur: 0, ruzgar: .1 }],
  cise: ['Çisenti', { yagmur: .35, islak: .7, kap: .70, sis: .30, kar: 0 }], saganak: ['Sağanak', { yagmur: 1.5, islak: 1, kap: .95, sis: .45, ruzgar: 1.1, kar: 0 }], firtina: ['Gök gürültülü', { yagmur: 1.6, islak: 1, kap: 1, sis: .40, ruzgar: 1.9, simsek: .7, los: .18, kar: 0 }], sonrasi: ['Yağmur sonrası', { islak: 1, kap: .20, bulut: 1, sis: .12, yagmur: 0, kar: 0 }],
  ayaz: ['Ayaz', { ortu: .20, ton: -.18, sis: .16, doy: .88, kar: 0, yagmur: 0, ruzgar: .1 }], serpin: ['Kar serpiştiriyor', { kar: .22, kap: .60, sis: .22, ruzgar: .5, yagmur: 0 }], lapa: ['Lapa lapa kar', { kar: .75, iri: 1, ortu: .70, kap: .80, sis: .36, ruzgar: .3, yagmur: 0 }], tipi: ['Tipi', { kar: 1, ruzgar: 2, ortu: .88, kap: 1, sis: .74, yagmur: 0 }],
  toz: ['Toz bulutu', { toz: 1, sis: .80, kap: .35, ruzgar: 1.7, kar: 0, yagmur: 0 }], sicak: ['Sıcak basması', { toz: .4, sis: .22, ton: .20, poz: 1.06, ruzgar: .1, kar: 0, yagmur: 0 }], ruzgarli: ['Rüzgârlı', { ruzgar: 2, bulut: 1, yaprak: .22, kap: .10, kar: 0, yagmur: 0 }]
};
FILM.GOLGE = { yok: ['Yok', [0, 0, 0]], mavi: ['Gece mavisi', [-.012, .010, .055]], petrol: ['Petrol', [-.020, .030, .034]], yesil: ['Floresan yeşili', [-.012, .034, .004]], mor: ['Mor', [.026, -.006, .046]], kahve: ['Sıcak kahve', [.040, .016, -.012]] };

// Işık reçeteleri. gunYon ekrana göre: 0 sağdan, 90 arkadan, 180 soldan, 270 önden. Boş bırakılan değer sahnenin kendisinde kalır.
FILM.RECETE = {
  asil: ['Sahnenin kendisi', {}],
  safak: ['Şafak', { gunYon: 35, gunYuk: 14, gun: .55, gunSicak: .75, gok: .50, gokSicak: -.35, lamba: .7, sis: .35, yerSis: .4, doy: 1.02, kon: 1.02, golge: 'mavi' }],
  sabah: ['Sabah', { gunYon: 25, gunYuk: 34, gun: .85, gunSicak: .35, gok: .55, gokSicak: -.10, lamba: 0, sis: .12, doy: 1.05, kon: 1.04, golge: 'yok' }],
  ogle: ['Öğle', { gunYon: 150, gunYuk: 66, gun: .84, gunSicak: .10, gok: .52, gokSicak: 0, lamba: 0, sis: .04, doy: 1.05, kon: 1.08, golge: 'yok' }],
  altin: ['Altın saat', { gunYon: 160, gunYuk: 17, gun: 1.15, gunSicak: .72, gok: .40, gokSicak: -.05, lamba: .15, sis: .18, doy: 1.08, kon: 1.06, golge: 'kahve' }],
  kizil: ['Kızıllık', { gunYon: 158, gunYuk: 14, gun: 1.3, gunSicak: 1, gok: .44, gokSicak: -.42, lamba: .8, sis: .30, doy: 1.10, kon: 1.06, golge: 'mor' }],
  mavi: ['Mavi saat', { gunYon: 90, gunYuk: 25, gun: .10, gunSicak: -.6, gok: .47, gokSicak: -.75, lamba: .95, sis: .22, doy: 1.04, kon: 1.04, golge: 'mavi' }],
  gece: ['Gece', { gunYon: 60, gunYuk: 48, gun: .16, gunSicak: -.7, gok: .30, gokSicak: -.6, lamba: 1, sis: .25, doy: 1, kon: 1.05, golge: 'yok' }],
  ay: ['Ay ışığı', { gunYon: 70, gunYuk: 38, gun: .58, gunSicak: -.85, gok: .24, gokSicak: -.7, lamba: .5, sis: .12, doy: .82, kon: 1.12, golge: 'mavi' }],
  tek: ['Tek lamba', { gunYon: 60, gunYuk: 50, gun: 0, gunSicak: 0, gok: .16, gokSicak: -.4, lamba: 1.15, sis: .35, doy: .95, kon: 1.10, vig: .7, golge: 'yok' }],
  kapali: ['Kapalı hava', { gunYon: 60, gunYuk: 60, gun: .06, gunSicak: 0, gok: .54, gokSicak: -.12, lamba: .1, sis: .30, doy: .74, kon: .98, golge: 'petrol' }],
  sisli: ['Yoğun sis', { gunYon: 60, gunYuk: 60, gun: .04, gunSicak: 0, gok: .44, gokSicak: -.12, lamba: .85, sis: .95, doy: .66, kon: .95, golge: 'yok' }],
  floresan: ['Floresan gecesi', { gunYon: 60, gunYuk: 60, gun: .04, gunSicak: 0, gok: .32, gokSicak: -.2, lamba: 1, sis: .2, doy: .86, kon: 1.08, golge: 'yesil' }],
  bozkir: ['Ankara sarısı', { gunYon: 170, gunYuk: 24, gun: .8, gunSicak: .45, gok: .42, gokSicak: .18, lamba: .1, sis: .25, doy: .80, kon: 1.04, golge: 'kahve' }],
  firtina: ['Fırtına', { gunYon: 200, gunYuk: 20, gun: .34, gunSicak: .30, gok: .37, gokSicak: -.35, lamba: .7, sis: .45, doy: .80, kon: 1.12, bulut: 1, yagmur: 1.2, islak: 1, ruzgar: 1.6, simsek: .5, golge: 'petrol' }],
  siluet: ['Siluet', { gunYon: 78, gunYuk: 12, gun: 2.0, gunSicak: .85, gok: .20, gokSicak: -.2, lamba: .6, sis: .40, doy: 1.05, kon: 1.18, golge: 'yok' }]
};
FILM.AMPUL = {
  ampul: ['Sarı ampul', [1.30, .88, .42]], mum: ['Mum', [1.40, .66, .22], 'mum'], floresan: ['Floresan', [.86, 1.12, .96], 'florasan'], beyaz: ['Beyaz', [1.05, 1.05, 1.05]], ay: ['Soğuk mavi', [.46, .72, 1.40]],
  neon: ['Neon pembe', [1.50, .28, .80]], kirmizi: ['Kırmızı', [1.70, .16, .10]], yesil: ['Yeşil', [.26, 1.30, .50]], ates: ['Ateş', [1.55, .72, .20], 'ates'], siren: ['Siren', [.20, .42, 1.90], 'siren'], tv: ['Televizyon', [.55, .80, 1.30], 'tv']
};
FILM.HAREKET = { sabit: 'Sabit dur', yaklas: 'Yavaşça yaklaş', uzaklas: 'Yavaşça uzaklaş', sagsuz: 'Sağa süzül', solsuz: 'Sola süzül', yukari: 'Yukarı aç', asagi: 'Aşağı in' };

// ---- ışık: sahnenin ortamını alır, yönetmenin istediklerini üstüne yazar
{
  const isi = k => k >= 0 ? [1 + .34 * k, 1 - .16 * k, 1 - .56 * k] : [1 + .60 * k, 1 + .22 * k, 1 - .46 * k], luma = c => c[0] * .3 + c[1] * .59 + c[2] * .11;
  FILM.karis = (a, b, u) => { if (!b) return a || {}; const o = { ...a }; if (b.saat !== undefined && (a || {}).saat !== undefined && b.saat < a.saat) b = { ...b, saat: b.saat + 24 }; for (const k in b) { const x = (a || {})[k]; o[k] = typeof b[k] === 'number' && typeof x === 'number' && k !== 'mevsim' ? lerp(x, b[k], u) : u < .5 && x !== undefined ? x : b[k]; } return o; };
  FILM.isikKur = (E0, I, R) => {
    if (I.saat !== undefined) { const S = FILM.saatKur(I.saat, I.mevsim); I = { ...S, ...I, sis: Math.max(I.sis || 0, S.sis) }; }
    const E = { ...E0 }, V_ = (k, d) => I[k] === undefined ? d : I[k];
    if (I.gunYon !== undefined || I.gunYuk !== undefined) { const a = V_('gunYon', 60) * Math.PI / 180, h = clamp(V_('gunYuk', 40), 4, 88) * Math.PI / 180, c = Math.cos(h); E.sun = [0, 1, 2].map(i => i === 2 ? Math.sin(h) : (R.right[i] * Math.cos(a) + R.away[i] * Math.sin(a)) * c); }
    if (I.gun !== undefined || I.gunSicak !== undefined) { const g = V_('gun', luma(E0.sunC)); E.sunC = V.mul(isi(V_('gunSicak', 0)), g); }
    if (I.gok !== undefined || I.gokSicak !== undefined) { const g = V_('gok', luma(E0.sky)), c = isi(V_('gokSicak', 0)); E.sky = V.mul(c, g); E.gnd = c.map((v, i) => (v * .60 + E.sunC[i] * .10) * g); E.amb = clamp(g * 1.35 + luma(E.sunC) * .35, .22, 1); E.gok = E.sky.map((v, i) => Math.min(1, v * 1.05 + E.sunC[i] * .22)); const su = Math.min(1.2, g * 1.7); E.suA = V.mul([.12, .19, .24], su); E.suB = V.mul([.28, .35, .34], su); }
    if (I.lamba !== undefined) E.lamp = I.lamba;
    if (I.kap) { const k = I.kap, L = luma(E.sky) + luma(E.sunC) * .16; E.sunC = V.mul(E.sunC, 1 - .95 * k); E.sky = E.sky.map((v, i) => lerp(v, L * [.97, 1, 1.05][i], k * .75)); E.gnd = E.gnd.map(v => lerp(v, L * .60, k * .75)); if (E.gok) E.gok = E.gok.map(v => lerp(v, L * 1.05, k * .8)); }
    if (I.sis !== undefined) { const s = I.sis, tz = I.toz || 0, q = E.sky.map((v, i) => Math.min(.92, (v * .62 + E.sunC[i] * .30) * (1 + tz * [.42, .06, -.36][i]))); E.sis = [...q, Math.min(.97, s * 1.5)]; E.sisA = [46 - 125 * s, 96 - 92 * s, -99, -98]; E.sisD = Math.min(.7, s * .9); }
    if (I.ufuk) { const [r, g, b, k, v0, v1] = I.ufuk; E.sis = [r, g, b, k]; E.sisA = [v0, v1, -99, -98]; E.sisD = .35; } // batan günün uzak yamaçta kalan rengi: renk, güç, başladığı ve dolduğu uzaklık
    if (I.yerSis) { const z = I.yerSis; if (I.sis === undefined) E.sis = [...E.sky.map((v, i) => Math.min(.92, v * .62 + E.sunC[i] * .30)), .8]; E.sis[3] = Math.max(E.sis[3], .35 + z * .5); const y0 = R.cam[2] - 1.2; E.sisA = [(E.sisA || [46])[0], (E.sisA || [0, 96])[1], y0 - 3.5, y0 + .3 + z * 5]; E.sisD = .75; }
    if (I.los) { const k = 1 - .8 * I.los; for (const n of ['sunC', 'sky', 'gnd']) E[n] = V.mul(E[n], k); if (E.sis) E.sis = [...V.mul(E.sis.slice(0, 3), k), E.sis[3]]; if (E.gok) E.gok = V.mul(E.gok, k); E.amb = (E.amb || .5) * (1 - .6 * I.los); }
    if (I.doy !== undefined || I.kap) E.doy = V_('doy', 1) * (1 - .22 * (I.kap || 0)) * (E0.doy || 1); if (I.vig !== undefined) E.vig = I.vig; if (I.bulut !== undefined) E.cloud = I.bulut; if (I.ton) E.tint = isi(I.ton).map((v, i) => v * E0.tint[i]);
    if (I.poz !== undefined || I.kon !== undefined || I.siyah) E.poz = [V_('poz', 1), V_('kon', 1), V_('siyah', 0)]; if (I.golge && FILM.GOLGE[I.golge]) E.gol = FILM.GOLGE[I.golge][1]; else if (I.gol) E.gol = I.gol; if (I.ortu !== undefined) E.roof = I.ortu > .02 ? I.ortu * 1.15 : -1; return E;
  };
  // Günün saati: güneş mevsime göre doğar, yükselir, batar; ardından alacakaranlık, ay ve lambalar. Her değer kesintisiz kayar.
  FILM.saatKur = (saat, mev) => {
    const kis = mev === 4 || mev === 7, yaz = mev === 2 || mev === 6, D = kis ? 8 : yaz ? 5.4 : 6.6, B = kis ? 17.4 : yaz ? 20.6 : 19.2, tepe = kis ? 30 : yaz ? 70 : 54, s = ((saat % 24) + 24) % 24, t = (s - D) / (B - D), gun = t > 0 && t < 1, h = gun ? Math.sin(Math.PI * t) * tepe : 0, q = gun ? 0 : Math.min((D - s + 24) % 24, (s - B + 24) % 24), al = 1 - smooth(0, 1.5, q), ay = smooth(.4, 1.6, q), alt = smooth(-.8, 6, h), kiz = (gun ? 1 - smooth(4, 24, h) : al);
    return { gunYon: gun ? (20 - 222 * t + 360) % 360 : 62, gunYuk: gun ? Math.max(5, h) : 46, gun: gun ? alt * lerp(1.22, .88, smooth(14, 60, h)) : ay * .17, gunSicak: gun ? lerp(1, .10, smooth(3, 40, h)) : -.7, gok: .27 + .20 * al + .06 * smooth(0, 30, h), gokSicak: gun ? lerp(-.42, -.03, smooth(2, 34, h)) : lerp(-.85, -.60, al), lamba: gun ? 1 - smooth(1, 11, h) : 1, sis: .10 + .16 * kiz + (kis ? .06 : 0), doy: 1 + .07 * kiz, kon: 1.04, gol: [.046 * kiz - .010 * (1 - al), -.004 * kiz + .006 * (1 - al), .044 * kiz + .040 * (1 - al)] };
  };
  // Sahnenin kendi ortamını yaklaşık sürgü değerlerine çevirir: "çekim boyunca değişsin" buradan başlar
  FILM.isikOku = (E, R) => { const s = V.norm(E.sun), a = Math.atan2(V.dot(s, R.away), V.dot(s, R.right)) * 180 / Math.PI, sic = c => { const k = (c[0] - c[2]) / Math.max(.02, luma(c)); return clamp(k > 0 ? k / .9 : k / .68, -1, 1); }; return { gunYon: Math.round((a + 360) % 360), gunYuk: Math.round(Math.asin(s[2]) * 180 / Math.PI), gun: +luma(E.sunC).toFixed(2), gunSicak: +sic(E.sunC).toFixed(2), gok: +luma(E.sky).toFixed(2), gokSicak: +sic(E.sky).toFixed(2), lamba: +E.lamp.toFixed(2), sis: +clamp(((E.sis || [0, 0, 0, 0])[3]) / 1.5, 0, 1).toFixed(2), kon: 1, poz: 1, doy: 1 }; };
  // Elle konan ışıklar: {x, y, z, r, guc, renk, spot}
  const h1 = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
  FILM.lambaKur = (I, t) => (L, halo) => (I.isiklar || []).forEach((l, i) => {
    const A = FILM.AMPUL[l.renk] || FILM.AMPUL.ampul, tur = A[2]; let c = A[1], f = 1;
    if (tur === 'mum') f = .84 + .10 * Math.sin(t * 9 + i) * Math.sin(t * 14.3 + i * 2) + .08 * h1(Math.floor(t * 11) + i); else if (tur === 'ates') f = .72 + .22 * Math.sin(t * 12 + i) * Math.sin(t * 19.7) + .20 * h1(Math.floor(t * 13) + i); else if (tur === 'florasan') f = h1(Math.floor(t * 1.3) + i * 7) > .86 && Math.sin(t * 61) > .1 ? .35 : 1; else if (tur === 'tv') f = .55 + .6 * h1(Math.floor(t * 3.1) + i); else if (tur === 'siren' && Math.floor(t * 3.4) % 2) c = [1.9, .16, .14];
    const p = [l.x, l.y, groundH(l.x, l.y) + (l.z === undefined ? 2.4 : l.z)], g = (l.guc === undefined ? 1 : l.guc) * f, o = { p, c: V.mul(c, g), r: l.r || 9, near: .7 }; if (l.spot) { const a = (l.yon || 270) * Math.PI / 180; o.d = V.norm([Math.cos(a) * .7, Math.sin(a) * .7, -1]); o.o = .62; o.i = .84; } L.push(o); if (l.isilti !== 0) halo(p, 1.6, c.map(v => Math.min(1, v)), .34 * Math.min(1.2, g));
  });
}

// ---- oynatıcı
class Film {
  constructor(g, cv) { this.g = g; this.cv = cv; this.x = cv.getContext('2d'); this.plan = null; this.i = -1; this.t = 0; this.rnd2 = rng(99); g.calm = false; g.resize = () => { }; g.arayuz = null; this.no = 0; }
  get c() { return this.plan.cekimler[this.i]; }
  boyut(s = 1) { const [w, h] = FILM.BOY[this.plan.boy] || FILM.BOY['9:16']; this.s = s; this.w = w; this.h = h; for (const c of [this.cv, this.g.R.canvas]) { const W = Math.round(w * s), H = Math.round(h * s); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } } }
  // Benzetimin bir adımı. Kamera nereye bakarsa baksın olaylar aynı akar.
  adim(dt) {
    const g = this.g, P = Senaryo.prototype, s = SN.sure; g.onScreen = () => true; SN.sure = 0; for (let k = Math.round(dt * 120); k > 0; k--) g.step(1 / 120); g.effects(dt); SN.sure = s; delete g.onScreen; g.auto = true;
    for (const L of [g.kisi, g.phys.bodies]) for (const b of L) if (!b.filmNo) b.filmNo = ++this.no;
  }
  // i. çekime geçer; sahne anına sarmak uzun sürebilir, bu yüzden parça parça ilerler
  *git(i, t = 0) {
    const g = this.g, c = this.plan.cekimler[i], once = this.i; this.i = i; const olay = c.olay || '', yeni = g.ad !== c.sahne || FILM.olay !== olay; FILM.olay = olay; if (FILM.OLAY[olay] && FILM.OLAY[olay].kur) FILM.OLAY[olay].kur();
    const ses = g.sound; g.sound = null; const vk = c.vakit && SAHNE[c.sahne].vakit[c.vakit] ? c.vakit : SAHNE[c.sahne].mode, basla = () => { this.no = 0; g.reset(); this.vakit(vk); };
    if (g.ad !== c.sahne) { g.sec(c.sahne); g.vakitSec(vk); basla(); } else if (yeni || g.mode !== vk && SN.yurur) { g.vakitSec(vk); basla(); }
    const hedef = (c.an === undefined ? (once === i - 1 && !yeni ? g.t : 0) : c.an) + t * (c.hiz || 1); if (g.t > hedef + .03) basla(); if (g.mode !== vk) this.vakit(vk);
    let n = 0; const T = Math.round((hedef - g.t) * 60); for (let k = 0; k < T; k++) { this.adim(1 / 60); if (++n % 60 === 0) yield k / T; }
    g.sound = ses; this.t = t; this.tak = null; this.kal = 0; this.elT = 0;
  }
  vakit(k) { const g = this.g, v = SN.vakit[k]; g.vakitSec(k); g.env = JSON.parse(JSON.stringify(g.ortam[k])); if (SN.yurur) { g.islak = v.islak || 0; g.yagis = v.yagmur || 0; } }
  bas(i, t) { for (const _ of this.git(i, t)); }
  // Video zamanını dt kadar yürütür; çekim biterse true
  yuru(dt) { const h = this.c.hiz || 1; this.kal += dt * h; const b = h < 1 ? 1 / 120 : 1 / 60; while (this.kal > b - 1e-6) { this.adim(b); this.kal -= b; } this.t += dt; this.dt = dt; return this.t >= this.c.sure - 1e-6; }
  hedef(k) { if (!k) return null; const L = k.tur === 'arac' ? this.g.phys.bodies : this.g.kisi, b = L.find(b => b.filmNo === k.no && !b.dead); if (!b) return null; if (k.tur === 'arac') return [b.p[0], b.p[1], b.p[2] - (b.dim ? b.dim.com : 0) + 1]; const [x, y] = b.ak ? this.g.yasam.yer(b) : [b.x, b.y]; return [x, y, (b.z === undefined ? groundH(x, y) : b.z) + 1.1]; }
  // u: çekimin neresi (0 baş, 1 son). Verilmezse zamandan okunur.
  kamera(u) {
    const g = this.g, R = g.R, c = this.c, t = this.t, sab = u !== undefined; let q = sab ? u : clamp(t / c.sure, 0, 1); if (!sab && c.eg !== 'duz') q = q * q * (3 - 2 * q); this.u = q;
    const k0 = (c.k || [7])[0], k1 = (c.k || [7])[1] || k0, K = this.K = k0 * Math.pow(k1 / k0, q), el = c.el || 0, e = f => Math.sin(t * f) + .6 * Math.sin(t * f * 2.3 + 1.7), h = this.hedef(c.takip); if (h) { if (!this.tak || sab) this.tak = h.slice(); else this.tak = this.tak.map((v, i) => lerp(v, h[i], 1 - Math.exp(-(this.dt || 0) * 4))); }
    const taban = Math.min(k0, k1) * this.s; R.K = taban; const W = Math.ceil(this.w / Math.min(k0, k1)) + 3, H = Math.ceil(this.h / Math.min(k0, k1)) + 3; if (R.W !== W || R.H !== H) { const cw = R.canvas; R.W = R.H = 0; R.canvas = { width: (W - 3) * taban - .01, height: (H - 3) * taban - .01 }; R.resize(taban); R.canvas = cw; } R.filmK = K * this.s; g.icK = null; g.icer = 0;
    R.setYaw(-Math.PI / 4);
    const a = c.bak || [0, 0], b = c.bak2 || a, y = this.tak ? [this.tak[0] + (c.kay || [0, 0])[0], this.tak[1] + (c.kay || [0, 0])[1]] : [lerp(a[0], b[0], q), lerp(a[1], b[1], q)], sx = Math.sin(t * 71) * g.shake * .4 + e(.8) * .16 * el, sy = Math.sin(t * 57 + 1) * g.shake * .4 + e(1.1) * .16 * el; R.cam = [y[0] + sx, y[1] + sy, (this.tak && c.takip ? this.tak[2] : groundH(y[0], y[1]) + 1.2)];
  }
  ciz(u) {
    const g = this.g, c = this.c, R = g.R; this.kamera(u); const I = this.I = FILM.karis(c.isik || {}, c.isik2, this.u), eski = { env: g.env, snow: g.snow, yagis: g.yagis, islak: g.islak, gust: g.gust, rnd: g.rnd, flash: g.flash }; const E = FILM.isikKur(g.env, I, R), K0 = (c.k || [7])[0], bol = R.H / R.ppm > 24 ? 1.9 : 1; g.kutu = bol > 1 ? [...V.mul(R.away, 13).slice(0, 2), 30] : null; // dik karede yağış kutusu büyür, karenin dibi boş kalmaz
   
    g.env = E; if (I.kar !== undefined) g.snow = Math.round(I.kar * 3200 * (1 + (I.ruzgar > 1.4 ? 1.8 : 0)) * bol); if (I.yagmur !== undefined) g.yagis = I.yagmur; if (g.yagis) g.yagis *= bol; if (I.islak !== undefined) g.islak = I.islak; if (I.ruzgar !== undefined) g.gust = I.ruzgar; g.mevsim = I.mevsim || 0; g.ortu = I.ortu || 0; g.tane = 0; g.karRuz = I.ruzgar > .8 ? (I.ruzgar - .8) / 1.2 : 0; g.karIri = K0 < 9 ? I.iri || 0 : 0; g.karPar = .22; if (I.yaprak && !I.kar) { g.snow = Math.round(I.yaprak * 420); g.tane = 1; }
    if (I.simsek) { const T = g.t, s = Math.floor(T / 4.2), h = Math.sin(s * 91.7) * .5 + .5, f = T - s * 4.2 - h * 2.6; if (h < I.simsek * 1.2 && f > 0 && f < .42) { const p = (f < .07 ? 1 : f < .13 ? .15 : f < .2 ? .8 : (.42 - f) * 2) * .9; E.sky = E.sky.map((v, i) => v + [.55, .62, .85][i] * p); E.sunC = V.add(E.sunC, V.mul([.7, .8, 1.1], p)); } }
    g.ekIsik = I.isiklar && I.isiklar.length ? FILM.lambaKur(I, g.t) : null; g.rnd = this.rnd2; const f = R.frame, hs = 1 + (I.sis || 0) * 1.3 + (I.yagmur || 0) * .25 + (I.yerSis || 0) * .5;
    R.frame = s => { if (hs > 1.02) for (let i = 0; i < s.soft.length; i += 10) if (s.soft[i + 8] === 2) { s.soft[i + 7] = Math.round(s.soft[i + 7] * hs) | 1; s.soft[i + 6] *= 1 + (hs - 1) * .25; } f.call(R, s); }; // pusta ve yağmurda lambanın hâlesi büyür
    try { Senaryo.prototype.render.call(g); } finally { delete R.frame; } Object.assign(g, eski); g.ekIsik = null;
    this.birlestir();
  }
  // Oyun karesi + geçiş + yazılar; kaydedilen kare budur
  birlestir() {
    const x = this.x, w = this.cv.width, h = this.cv.height, c = this.c, P = this.plan, t = this.t; x.globalAlpha = 1; x.imageSmoothingEnabled = false; x.drawImage(this.g.R.canvas, 0, 0, w, h);
    const son = c.sure - t, D = P.cekimler, a = c.gir === 'karart' ? clamp(t / .7, 0, 1) : 1, b = c.cik === 'karart' ? clamp(son / .9, 0, 1) : 1, k = Math.pow(a * b, 1.3); if (k < 1 && !this.duz) { x.globalAlpha = 1 - k; x.fillStyle = '#000'; x.fillRect(0, 0, w, h); x.globalAlpha = 1; }
    if (P.bant) { const b = Math.max(0, Math.round((h - w / 2.39) / 2)); x.fillStyle = '#000'; x.fillRect(0, 0, w, b); x.fillRect(0, h - b, w, b); }
    for (const y of c.yazi || []) { const f = t - (y.t || 0), s = y.s || 3; if (!this.duz && (f < 0 || f > s)) continue; this.yaz(y.m, y.yer || 'orta', y.boy || 'orta', this.duz ? 1 : Math.min(1, f / .35, (s - f) / .35)); }
    if (P.altyazi !== false && this.g.sozM && k > .3) this.yaz(this.g.sozM.t, 'alt', 'soz', 1);
  }
  yaz(m, yer, boy, a) {
    const x = this.x, s = this.s, dik = this.h > this.w * 1.1, px = Math.round({ soz: dik ? 58 : 54, kucuk: 64, orta: 104, buyuk: 168 }[boy] * s), en = this.cv.width * (dik ? .84 : .7), satir = []; if (!m || a <= 0) return; x.font = `${px}px FilmYazi, FilmYaziEk, "Pixelify Sans", sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (const p of String(m).split('\n')) { let l = ''; for (const k of p.split(' ')) { const d = l ? l + ' ' + k : k; if (l && x.measureText(d).width > en) { satir.push(l); l = k; } else l = d; } satir.push(l); }
    const ara = px * .95, H = this.cv.height, y0 = (yer === 'ust' ? H * (dik ? .19 : .16) : yer === 'alt' ? H * (dik ? .72 : .87) : H * .46) - (satir.length - 1) * ara / 2, g = Math.max(1, Math.round(px / 15)); x.globalAlpha = Math.round(a * 5) / 5;
    satir.forEach((l, i) => { const X = Math.round(this.cv.width / 2), Y = Math.round(y0 + i * ara); x.fillStyle = 'rgba(10,9,14,.86)'; for (const [dx, dy] of [[g, g], [-g, 0], [g, 0], [0, -g], [0, g]]) x.fillText(l, X + dx, Y + dy); x.fillStyle = boy === 'soz' ? '#f0e8da' : '#f6efe2'; x.fillText(l, X, Y); }); x.globalAlpha = 1;
  }
  // Ekrandaki nokta (0..1) -> yerdeki dünya noktası
  yer(px, py) { const g = this.g, R = g.R, w = this.w, h = this.h; const a = (px - .5) * w / this.K / R.ppm, b = (.5 - py) * h / this.K / R.ppm / .5; return [R.cam[0] + R.right[0] * a + R.away[0] * b, R.cam[1] + R.right[1] * a + R.away[1] * b]; }
  // Dokunulan yere en yakın insan, hayvan ya da araç
  bul(px, py) { const [x, y] = this.yer(px, py), g = this.g; let e = null, m = 2.4; for (const p of g.kisi) { if (p.gizli) continue; const q = p.ak ? g.yasam.yer(p) : [p.x, p.y], d = Math.hypot(q[0] - x, q[1] - y); if (d < m) { m = d; e = { tur: 'kisi', no: p.filmNo }; } } for (const b of g.phys.bodies) { if (!b.vehicle || b.dead) continue; const d = Math.hypot(b.p[0] - x, b.p[1] - y) - b.dim.L * .3; if (d < m) { m = d; e = { tur: 'arac', no: b.filmNo }; } } return e; }
  sureler() { let a = 0; return this.plan.cekimler.map(c => { const b = a; a += c.sure; return [b, a]; }); }
}
FILM.bosPlan = (sahne = 'tesis') => ({ ad: 'Yeni film', boy: '9:16', altyazi: true, cekimler: [FILM.bosCekim(sahne)] });
FILM.bosCekim = sahne => { const S = SAHNE[sahne], b = XY(...(S.bak || [0, 0]).slice(0, 2)); return { sahne, vakit: S.mode, an: 0, sure: 15, k: [FILM.K], bak: b.map(v => +v.toFixed(1)), hiz: 1, isik: {} }; };
// Hazır kamera hareketi: başlangıç durur, bitiş hesaplanır
FILM.hareketKur = (c, ad, R) => { delete c.bak2; const k = (c.k || [7])[0]; c.k = [k];
  if (ad === 'yaklas') c.k = [k, +(k * 1.35).toFixed(2)]; else if (ad === 'uzaklas') c.k = [k, +Math.max(4.5, k / 1.35).toFixed(2)]; else if (ad !== 'sabit') { const m = 60 / k, v = { sagsuz: V.mul(R.right, m * .8), solsuz: V.mul(R.right, -m * .8), yukari: V.mul(R.away, m * 1.3), asagi: V.mul(R.away, -m * 1.3) }[ad]; c.bak2 = [+(c.bak[0] + v[0]).toFixed(1), +(c.bak[1] + v[1]).toFixed(1)]; } };
// Dışarıdan gelen planı denetler: bilinmeyen sahne ya da sayı olmayan ölçü masayı bozmasın
FILM.denetle = p => {
  if (!p || !Array.isArray(p.cekimler) || !p.cekimler.length) throw new Error('içinde çekim yok'); const o = { ad: String(p.ad || 'Film').slice(0, 60), boy: FILM.BOY[p.boy] ? p.boy : '9:16', altyazi: p.altyazi !== false }; if (p.bant) o.bant = 1;
  o.cekimler = p.cekimler.map((c, i) => { if (!SAHNE[c.sahne]) throw new Error(`${i + 1}. çekimin sahnesi yok: ${c.sahne}`); const b = { ...FILM.bosCekim(c.sahne), ...c }; b.sure = clamp(+b.sure || 5, .5, 180); if (b.an !== undefined) b.an = clamp(+b.an || 0, 0, 600); b.k = (Array.isArray(b.k) ? b.k : [7]).slice(0, 2).map(v => clamp(+v || 7, 4.5, 26)); for (const n of ['bak', 'bak2', 'kay']) if (b[n]) b[n] = [0, 1].map(j => clamp(+b[n][j] || 0, -58, 58)); if (!FILM.HIZ.some(h => h[0] === b.hiz)) b.hiz = 1; if (b.vakit && !SAHNE[b.sahne].vakit[b.vakit]) delete b.vakit; if (b.olay && !FILM.OLAY[b.olay]) delete b.olay; for (const n of ['isik', 'isik2']) if (b[n]) b[n] = { ...((FILM.RECETE[b[n].recete] || [])[1]), ...((FILM.MEVSIM[b[n].mevsimAd] || [])[1]), ...((FILM.HAVA[b[n].hava] || [])[1]), ...b[n] }; return b; }); return o;
};
FILM.ORNEK = () => FILM.denetle({
  ad: 'Saat dört', boy: '9:16', cekimler: [
    { sahne: 'tesis', an: 3, sure: 6, k: [6.5, 7.4], bak: [1, -9], isik: { recete: 'asil' }, gir: 'karart', yazi: [{ m: 'Saat dört.', t: 1, s: 3, yer: 'ust', boy: 'orta' }] },
    { sahne: 'tesis', an: 17, sure: 6, k: [12, 13.5], bak: [6, -14], isik: { recete: 'asil', kar: .35 } },
    { sahne: 'koy', an: 10, sure: 5, k: [7], bak: [-3, -4], bak2: [3, -1], har: 'sagsuz', isik: { mevsimAd: 'guz', saat: 17.4 }, isik2: { mevsimAd: 'guz', saat: 20.2 }, cik: 'karart' }]
});
