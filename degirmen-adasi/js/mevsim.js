// Mevsim ve hava. Ay ondalıklı ilerler (0 Ocak ... 11 Aralık); sıcaklık, yaprak, ot, kar, buz hepsi buradan sürülür.
const AY = {
  ad: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'],
  not: ['kara kış', 'dere buz tuttu', 'kar eriyor, çamur', 'elma çiçekte', 'her yer yemyeşil', 'başak sararıyor', 'hasat zamanı', 'otlar kavruldu', 'elmalar kızardı', 'yaprak döküyor', 'dallar çıplak', 'ilk kar'],
  T: [-5, -8, 5, 12, 17, 23, 28, 30, 21, 13, 5, -1],
  yap: [0, 0, .07, .42, 1, 1, 1, 1, .98, .74, .1, 0], cic: [0, 0, .04, 1, .1, 0, 0, 0, 0, 0, 0, 0],            // yaprak, elma çiçeği
  dok: [.2, .12, .08, .3, .16, 0, 0, .06, .22, .8, 1, .45], dus: [0, 0, 0, 2.4, .5, .15, .15, .3, 1, 3.4, 1.6, 0],   // yerdeki, düşen yaprak
  ot: [.55, .5, .58, .9, 1.2, 1.15, 1, .9, .88, .85, .7, .6], otc: [0, 0, .22, .75, 1, .85, .5, .3, .2, .06, 0, 0],
  bug: [.13, .13, .2, .45, .85, 1, 1, .24, .2, .07, .1, .13], bugy: [1, 1, 1, 1, 1, .4, 0, 0, 0, .5, 1, 1],     // buğday boyu, yeşili
  bah: [0, 0, 0, .35, .75, 1, 1, 1, 1, .75, .25, 0], nil: [0, 0, 0, .4, .9, 1, 1, 1, .8, .45, 0, 0], elma: [0, 0, 0, 0, .15, .35, .7, .95, 1, .8, 0, 0],
  debi: [.9, .8, 1.35, 1.3, 1.05, .95, .8, .68, .8, 1, 1.05, 1], camur: [0, 0, 1, .4, 0, 0, 0, 0, 0, .1, .35, .2],
  dog: [7.6, 7.1, 6.4, 5.9, 5.4, 5.1, 5.2, 5.6, 6.1, 6.6, 7.1, 7.6], bat: [16.9, 17.5, 18.2, 18.9, 19.5, 20, 19.9, 19.4, 18.7, 17.9, 17.1, 16.7],
  kar: [.2, .24, .055, 0, 0, 0, 0, 0, 0, 0, 0, .075],
  w: [[0, 0, 0, 1], [0, 0, 0, 1], [.45, 0, 0, .55], [1, 0, 0, 0], [1, 0, 0, 0], [.5, .5, 0, 0], [.1, .9, 0, 0], [0, 1, 0, 0], [0, .55, .45, 0], [0, 0, 1, 0], [0, 0, .5, .5], [0, 0, 0, 1]]   // ilkbahar, yaz, güz, kış
};
// T: sayıysa hava sıcaklığı oraya çeker; en: en çok bu kadar olabilir. tavan: karın ulaşacağı derinlik (birim)
const HAVA = [
  { id: 'acik', ad: 'Açık', kap: 0, ruz: .32 }, { id: 'sicak', ad: 'Kavurucu sıcak', kap: 0, ruz: .05, T: 39, isi: 1 }, { id: 'bulut', ad: 'Kapalı', kap: .8, ruz: .4 }, { id: 'sis', ad: 'Sis', kap: .55, ruz: .06, sis: 1 },
  { id: 'cise', ad: 'Çisenti', kap: .8, ruz: .22, yag: .22, sis: .2, alt: 2 }, { id: 'yagmur', ad: 'Yağmur', kap: 1, ruz: .42, yag: .6, alt: 3 }, { id: 'saganak', ad: 'Sağanak', kap: 1, kara: .4, ruz: .55, yag: 1.35, sis: .22, alt: 5 }, { id: 'firtina', ad: 'Fırtına', kap: 1, kara: .75, ruz: 1, yag: 1.2, sis: .12, sim: 1, alt: 6 },
  { id: 'dolu', ad: 'Dolu', kap: 1, kara: .45, ruz: .5, yag: .2, dolu: 1, alt: 14 }, { id: 'kiragi', ad: 'Kırağı', kap: 0, ruz: .05, T: -2, kir: 1, sis: .22 }, { id: 'ayaz', ad: 'Ayaz ve don', kap: 0, ruz: .14, T: -16, kir: .55 }, { id: 'kar', ad: 'Lapa lapa kar', kap: .85, ruz: .1, kar: .4, en: -2, tavan: .2 },
  { id: 'yogunkar', ad: 'Yoğun kar', kap: 1, ruz: .3, kar: .95, en: -4, tavan: .36, sis: .3 }, { id: 'tipi', ad: 'Tipi', kap: 1, kara: .12, ruz: .97, kar: 1.3, en: -9, tavan: .4, sis: .55, tipi: 1 }, { id: 'karbasti', ad: 'Kar bastı', kap: 1, ruz: .12, kar: 1.15, en: -6, tavan: .78, sis: .3 }
];
const H_ID = Object.fromEntries(HAVA.map(h => [h.id, h]));
const OLASI = [{ acik: 2, bulut: 2, kar: 3, yogunkar: 2, tipi: 1.2, ayaz: 2, sis: 1, kiragi: 1, karbasti: .6 }, { bulut: 2, yagmur: 2, cise: 2, sis: 2, kiragi: 2, acik: 2, kar: .5 }, { acik: 4, cise: 2, yagmur: 2, bulut: 1, saganak: .7, firtina: .5, dolu: .5 }, { acik: 6, sicak: 3, firtina: .7, saganak: .5, bulut: 1 }, { acik: 3, bulut: 2, yagmur: 3, sis: 2, cise: 2, saganak: 1, firtina: .8, kiragi: .7 }], OLASI_AY = [0, 0, 1, 2, 2, 3, 3, 3, 4, 4, 1, 0];

// Mevsimin değiştirdiği boyalar: [ilkbahar, yaz, güz, kış]; null olan takımın kendi boyasında kalır
const MEVSIM_BOYA = {
  otKoyu: [[.21, .45, .22], null, [.36, .33, .18], [.36, .34, .25]], otAcik: [[.47, .68, .28], [.55, .60, .28], [.62, .52, .26], [.54, .50, .36]], otKuru: [[.66, .76, .36], [.73, .66, .34], [.73, .59, .3], [.64, .58, .44]],
  saz1: [null, null, [.42, .34, .18], [.44, .38, .26]], saz2: [null, null, [.68, .55, .28], [.64, .55, .37]], cali1: [[.27, .47, .24], null, [.44, .24, .14], [.32, .26, .19]], cali2: [[.46, .64, .3], null, [.72, .42, .2], [.46, .38, .28]],
  ekin: [null, null, [.40, .48, .22], [.38, .44, .24]], yaprak1: [[.42, .6, .26], null, [.62, .25, .12], null], yaprak2: [[.68, .78, .36], null, [.88, .50, .17], null], yaprakSari: [[.76, .82, .4], [.62, .66, .26], [.95, .72, .24], null], golge: [null, null, null, [.80, .90, 1.2]]
};

for (const k in MEVSIM_BOYA) { if (k !== 'golge') { BOYA[k] = otla(k, karis(BOYA[k]), 1); MEVSIM_BOYA[k] = MEVSIM_BOYA[k].map((v, i) => v && otla(k, karis(v), i === 3 ? .35 : 1)); } }

// Karın derinliği adanın her hücresinde ayrı tutulur: birikir, savrulur, ezilir, erir
const kar = {
  N: HALF * 10, ort: 0, ust: 0, satir: 0, adam: 0, init() {
    const c = this.N ** 2; this.d = new Float32Array(c); this.iz = new Float32Array(c); this.pay = new Float32Array(c); this.sav = new Float32Array(c); this.data = new Float32Array(c * 4); this.tex = new THREE.DataTexture(this.data, this.N, this.N, THREE.RGBAFormat, THREE.FloatType);
    for (let j = 0; j < this.N; j++) for (let i = 0; i < this.N; i++) {
      const x = water.wx(i), z = water.wx(j), k = j * this.N + i, px = Math.max(HOUSE.x0 - x, x - HOUSE.x1, 0), pz = Math.max(HOUSE.z0 - z, z - HOUSE.z1, 0), ev = Math.hypot(px, pz);
      this.pay[k] = ev < .05 || Object.values(BARINAK).some(b => x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1) ? 0 : (ev < .75 ? .3 : 1) * (1 - pathW(x, z) * .3) * sstep(1.1, 2.3, Math.hypot(x - FIRE.x, z - FIRE.z)) * (.75 + noise2(x * .8 + 5, z * .8) * .5); this.sav[k] = noise2(x * .45 + 31, z * .3 + 8);
    }
    this.tex.needsUpdate = true; U.tKar.value = this.tex;
  },
  // ev taşınınca damın altı da taşınır: eski yerine kar yağar, yenisine yağmaz
  payla() { const eA = imar.asilVar('ev'), E = omur.S.imar.b.filter(b => !b.asil && !/^(tarla|bahçe|ateş|ip|dut)$/.test(b.tur) && b.hal !== 'kur' && b.hal !== 'harap'); for (let j = 0; j < this.N; j++) for (let i = 0; i < this.N; i++) { const x = water.wx(i), z = water.wx(j), k = j * this.N + i, px = Math.max(HOUSE.x0 - x, x - HOUSE.x1, 0), pz = Math.max(HOUSE.z0 - z, z - HOUSE.z1, 0), ev = eA ? Math.hypot(px, pz) : 9; this.pay[k] = ev < .05 || Object.values(BARINAK).some(b => x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1) ? 0 : (ev < .75 ? .3 : 1) * (1 - izW(x, z) * .3) * sstep(1.1, 2.3, Math.hypot(x - FIRE.x, z - FIRE.z)) * (.75 + noise2(x * .8 + 5, z * .8) * .5); } for (const b of E) { const R = Math.hypot(b.en, b.boy) / 2 + 1; for (let j = Math.max(0, (b.z - R + HALF) * 5 | 0); j < Math.min(this.N, (b.z + R + HALF) * 5); j++) for (let i = Math.max(0, (b.x - R + HALF) * 5 | 0); i < Math.min(this.N, (b.x + R + HALF) * 5); i++) { const x = water.wx(i), z = water.wx(j); if (imar.ic(b, x, z, 0)) this.pay[j * this.N + i] = 0; else if (imar.ic(b, x, z, .6)) this.pay[j * this.N + i] *= .3; } } },
  at(x, z) { return this.data[(clamp((z + HALF) * 5 | 0, 0, this.N - 1) * this.N + clamp((x + HALF) * 5 | 0, 0, this.N - 1)) * 4] || 0; },
  bas(x, z, r, k) { const R = Math.ceil(r * 5), i = (x + HALF) * 5 | 0, j = (z + HALF) * 5 | 0; for (let v = -R; v <= R; v++) for (let u = -R; u <= R; u++) { const a = i + u, b = j + v; if (a < 0 || b < 0 || a >= this.N || b >= this.N || Math.hypot(u, v) > r * 5) continue; const q = b * this.N + a; this.iz[q] = Math.min(1, this.iz[q] + k); } },
  kure(x, z, r, dt) { const R = Math.ceil(r * 5), i = (x + HALF) * 5 | 0, j = (z + HALF) * 5 | 0; for (let v = -R; v <= R; v++) for (let u = -R; u <= R; u++) { const a = i + u, b = j + v; if (a < 0 || b < 0 || a >= this.N || b >= this.N || Math.hypot(u, v) > r * 5) continue; this.d[b * this.N + a] *= Math.exp(-dt * .5); } },
  step(dt, I) {
    const n = this.N, S = 20, d = this.d, w = water.d, taban = iklim.v.kar, yag = I.kar * (I.hava.tavan > .5 ? .05 : .016) * I.hiz, eri = I.T > .5 ? Math.min(.035, .0026 * I.T) * (1 + I.yagmur) : 0, tip = I.tipi, tav = I.hava.tavan || 0, doldur = I.doldur > 0;
    for (let s = 0; s < S; s++) {
      const j = this.satir; this.satir = (j + 1) % n;
      for (let i = 0; i < n; i++) {
        const k = j * n + i, su = w[k] > .02, h = Math.abs(water.vx[k]) + Math.abs(water.vz[k]); let p = this.pay[k] * (1 + tip * (this.sav[k] - .45) * 2.4); if (su) p = sstep(.55, .85, I.buz - h * .25) * sstep(.4, .75, this.sav[k]) * .5;
        const D = dt * n / S, yama = clamp((this.sav[k] * .7 + this.pay[k] * .5 - .62 + taban * 4) * 3), alt = taban * p * yama; let v = d[k];
        if (doldur) v = damp(v, Math.max(alt, I.kar > .05 ? tav * p * I.bas : 0), 2.2, D); else { if (yag && v < tav * p) v += yag * p * D; if (v < alt && I.T < 1) v = Math.min(alt, v + .012 * I.hiz * D); if (eri && v > alt) v = Math.max(alt, v - eri * (.6 + this.sav[k] * .8) * D); if (su && I.buz < .5) v = damp(v, 0, 1.5, D); }
        d[k] = v; if (this.iz[k] > 0) this.iz[k] = Math.max(0, this.iz[k] - (I.kar * .045 + .0012 + (v < .01 ? .2 : 0)) * D); const g = v * (1 - this.iz[k] * .72); this.data[k * 4] = su ? 0 : g; this.data[k * 4 + 1] = su ? g : 0; this.data[k * 4 + 2] = this.iz[k]; this.data[k * 4 + 3] = v;
      }
      if (this.satir === 0) { let t = 0, m = 0; for (let k = 0; k < d.length; k += 37) if (w[k] < .02) { t += d[k]; m++; } this.ort = t / m; this.tex.needsUpdate = true; }
    }
    const hu = Math.max(clamp(this.ort / .07), I.kar > .05 ? Math.min(1, this.ust + dt * I.kar * .1 * I.hiz) : 0); this.ust = damp(this.ust, I.T > 2 && I.kar < .05 ? clamp(this.ort / .1) : hu, doldur ? 2.5 : .5, dt); if (I.T > 1 && this.adam > 0) this.adam = Math.max(0, this.adam - dt * .0016 * I.T * I.hiz);
  }
};

const iklim = {
  ay: 9, hedef: null, akis: 'gercek', kendi: true, hava: HAVA[0], hiz: 1, doldur: 0, bas: 1, v: {}, w: [0, 0, 1, 0],
  T: 13, kap: 0, kara: 0, yagmur: 0, kar: 0, dolu: 0, sis: 0, tipi: 0, kir: 0, buz: 0, isi: 0, islak: 0, sarkit: 0, gok: 0, kalan: 90, kt: 0, kx: 0, kz: 0, cakis: 0, sonra: 3, parla: 0, gurle: -1,
  oku() { const a = ((this.ay % 12) + 12) % 12, i = Math.floor(a), j = (i + 1) % 12, f = sstep(0, 1, a - i); for (const k in AY) if (typeof AY[k][0] === 'number') this.v[k] = lerp(AY[k][i], AY[k][j], f); for (let q = 0; q < 4; q++) this.w[q] = lerp(AY.w[i][q], AY.w[j][q], f); this.no = Math.round(a) % 12; },
  gercekAy() { return (9 + (omur.simdi() - this.bas0) / 864e5 / 30.44 * 12) % 12; },
  // ayı seç: yıl hızla oraya akar
  git(a) { this.akis = null; this.hedef = a; if (this.kendi || !OLASI[OLASI_AY[a]][this.hava.id]) { this.sec(['kar', 'ayaz', 'acik', 'acik', 'acik', 'acik', 'sicak', 'acik', 'acik', 'acik', 'bulut', 'kar'][a], true); this.kendi = true; } this.kalan = 60; this.doldur = 4.5; this.bas = .5; },
  sec(id, sessiz) { const h = H_ID[id], eski = this.hava; if (!h) return; if (eski.yag > .3 && !h.yag && this.T > 4 && time.night < .4) this.gok = 1; this.hava = h; this.sonra = 1.2; ui0.wind = h.ruz; ui0.yeni = true; if (!sessiz) { this.kendi = false; this.bas = h.id === 'karbasti' ? .62 : .3; if (h.kar) this.doldur = Math.max(this.doldur, 2.5); if (h.yag) konusma.oldu('yağmur'); else if (konusma.olay?.ad === 'yağmur') konusma.olay = null; } this.sigin(); },
  agir() { const h = this.hava; return !!((h.kar || 0) > .6 || (h.yag || 0) > 1 || h.dolu || h.T < -10); },
  ortada() { return this.agir() || aksamMi() && (this.hava.yag > .3 || this.hava.kar || this.T < 0); },
  // kötü hava bastırınca dışarıda kim varsa eve koşar
  sigin() { if (!this.ortada() || typeof folk === 'undefined' || !folk.length || camasir.ugrasan()) return; konusma.iptal(); for (const p of folk) if (!p.eq?.length && !p.inside && !(p.state === 'go' && icMi(...p.act.a)) && p.act?.p !== 'sleep') p.next(); },
  // kışın gün kısalır: gerçek saati güneşin saatine çevir
  gunes(h) { const { dog: a, bat: b } = this.v; if (h > a && h < b) return 5.6 + (h - a) / (b - a) * 13.8; const u = 24 - b + a, t = (h >= b ? h - b : h + 24 - b) / u; return (19.4 + t * 10.2) % 24; },
  step(dt) {
    const h = this.hava, son = this.hiz; this.hiz = this.akis === 'izle' ? 3.5 : 1; this.doldur = Math.max(0, this.doldur - dt);
    if (this.akis === 'izle') this.ay = (this.ay + dt / 11) % 12; else if (this.akis === 'gercek') this.ay = this.gercekAy(); else if (this.hedef !== null) { let d = (this.hedef - this.ay + 18) % 12 - 6; this.ay = (this.ay + Math.sign(d) * Math.min(Math.abs(d), dt * 2.2) + 12) % 12; if (Math.abs(d) < .001) this.hedef = null; }
    this.oku(); if (this.kendi) { this.kalan -= dt * (this.akis === 'izle' ? 18 : 1); if (this.kalan < 0) { this.kalan = 100 + Math.random() * 160; const o = OLASI[OLASI_AY[this.no]]; let t = 0; for (const k in o) t += o[k]; t *= Math.random(); for (const k in o) if ((t -= o[k]) < 0) { this.sec(k, true); break; } } }
    const gd = Math.cos((time.hour - 15) / 24 * 6.283) * (this.w[1] * 3 + 3.4), k = this.doldur || this.akis === 'izle' ? 1.6 : .45, TT = h.T !== undefined ? h.T + gd * .3 : Math.max(Math.min(this.v.T + gd - (h.alt || 0), h.en ?? 99), h.yag ? 2 : -99);
    this.T = damp(this.T, TT, k, dt); const g = (a, b, q = .6) => this[a] = damp(this[a], b || 0, q, dt);
    g('kap', h.kap, .8); g('kara', h.kara); g('yagmur', h.yag, .7); g('kar', h.kar, .7); g('dolu', h.dolu, .8); g('sis', h.sis, .5); g('tipi', h.tipi, .6); g('isi', h.isi, .5); g('gok', 0, .035);
    g('kir', Math.max(h.kir || 0, this.T < 0 && time.hour > 3 && time.hour < 9 && !h.kar ? .6 : 0) * (this.T < 1 ? 1 : 0) || (h.dolu ? .55 : 0), h.dolu ? .15 : .4); g('buz', clamp((-this.T - 1.5) / 6.5), this.doldur > 0 ? 1.1 : .16 * this.hiz); g('sarkit', this.T < -.5 ? clamp(kar.ust * .6 + this.buz * .7) : 0, .25 * this.hiz);
    g('islak', Math.min(1, this.yagmur * 1.5 + this.v.camur * .35 + (kar.ort > .01 && this.T > 1 ? .5 : 0)), this.yagmur > .1 ? .5 : .06 * this.hiz); if (!h.yag && this.yagmur < .02) this.yagmur = 0;
    water.rain = this.yagmur > .04 ? this.yagmur * 1.1 : 0; water.kay = this.v.debi * (1 - this.buz * .86); water.buz = this.buz;
    const R = wind.power * 5.5; this.kt += dt * (.075 + this.kar * .02 + wind.power * .1); this.kx += dt * wind.dx * R; this.kz += dt * wind.dz * R; kar.step(dt, this);
    // şimşek ve gök gürültüsü
    this.cakis = Math.max(0, this.cakis - dt); this.parla = Math.max(0, this.parla - dt * 3.2); if (h.sim && this.kap > .7) { this.sonra -= dt; if (this.sonra < 0) { this.sonra = 2.6 + Math.random() * 6; this.cakis = .3; this.parla = 1; this.cx = Math.random() < .5 ? .08 + Math.random() * .2 : .72 + Math.random() * .2; this.cs = Math.random() * 90; this.gurle = .25 + Math.random() * 1.1; if (dog) dog.scare = 1; } } if (this.gurle > 0 && (this.gurle -= dt) <= 0) snd.gok();
    if (this.dolu > .2) for (let i = 0; i < 4; i++) if (Math.random() < this.dolu) fx.spawn(10, R.target.x + rr2(14), 9 + Math.random() * 3, R.target.z + rr2(14), wind.dx * 1.5, -9, wind.dz * 1.5, 3.4, .05 + Math.random() * .06, 0xf2f6fa);
  },
  boyat() { const M = MEVSIM_BOYA, w = this.w, uB = boya.uni.uB.value; for (const k in M) { const b = BOYA[k], o = uB[B_ID[k]]; let x = 0, y = 0, z = 0; for (let i = 0; i < 4; i++) { const c = M[k][i] || b; x += c[0] * w[i]; y += c[1] * w[i]; z += c[2] * w[i]; } o.set(x, y, z); } },
  uygula() {
    const v = this.v, u = (k, ...a) => a.length > 1 ? U[k].value.set(...a) : U[k].value = a[0]; this.boyat(); u('uKar', kar.ust); u('uKarY', clamp(this.kar * .7) * .75); u('uKir', this.kir); u('uBuz', this.buz); u('uSarkit', this.sarkit); u('uCamur', v.camur * (1 - this.buz)); u('uKap', this.kap); u('uIsi', this.isi * (1 - time.night)); u('uGok', this.gok * (1 - time.night) * (1 - this.kap));
    u('uYap', v.yap, v.cic, this.w[2], this.w[0]); u('uOt', v.ot, v.otc, v.bug, v.bugy); const p = v.cic; u('uDok', lerp(.66, .92, p), lerp(.38, .80, p), lerp(.15, .78, p), v.dok); u('uSis', this.sis, this.tipi, this.kar, this.yagmur); u('uYagis', this.yagmur, this.kar, this.kt, this.tipi); u('uKay', this.kx % 52, this.kz % 52); u('uSimsek', this.cx || 0, this.cs || 0, this.cakis);
    const f = fishing.st !== 'off' && this.buz > .45; u('uDelik', f ? phys.x[fishing.b] : 0, f ? phys.z[fishing.b] : 0, f ? .55 : 0); R.final.uniforms.uFlash.value = this.parla * (.35 + .65 * Math.abs(Math.sin(time.t * 13))) * .6;
    fx.rain.visible = this.yagmur > .03; fx.kar.visible = this.kar > .03; house.bahce.position.y = -(1 - v.bah) * .55; house.bahce.visible = v.bah > .05 && asilar.ol.bahçe !== false; kar.adamM.visible = kar.adam > .04 && !zemin.adamDolu; kar.adamM.scale.setScalar(.35 + .65 * kar.adam);
  },
  yazi() { return `${AY.ad[this.no]}, ${this.hava.ad.toLocaleLowerCase('tr')}, ${Math.round(this.T)}°`.replace('-', '−'); }
};
const ui0 = { wind: .42 };
iklim.oku();
