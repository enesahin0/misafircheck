// Yaşayan dünya: insanların ve hayvanların ortak aklı. senaryo.js kullanır; oyun.js ve anadolu.js'ten sonra yüklenir.
// Sahne bir kişiyi yalnız yerleştirir ya da gezdirir. Bakmak, irkilmek, kaçmak, yardıma koşmak, konuşmak, selam vermek buradan gelir.
//   g.yasam.duy(tür, [x, y, z], güç, {b})  olay bildirir: tak, korna, fren, su, kaza, patlama, bagir
//   kişi alanları: rol (senaryolu, yalnız bakar), cocuk, urkek/cesur/merakli/sakin (miz), esya, sus (sohbet etmez), ham (hayvan)
//   g.yasam.kuslar(u, v, n, {c, z}), g.yasam.kopek(u, v), g.yasam.indir(araba, n)
const ACI = a => Math.atan2(Math.sin(a), Math.cos(a));
// El duruşları. s: -1 sağ, 1 sol; T: süre; dönen: kalçaya göre el (x, y, z) ve istenirse dirsek (x, y, z)
const POZ = {
  sarkik: s => [.03, s * .35, .03], diz: s => [.32, s * .2, .1],
  arkada: s => [-.24, s * .07, .14, -.16, s * .4, .26], kucak: s => [.24, s * -.05, .32, .06, s * .4, .28], bel: s => [.04, s * .27, .1, -.06, s * .56, .32],
  bas: s => [.02, s * .2, 1.04, .06, s * .56, .84], ort: s => [.12, s * .16, 1.06, .3, s * .4, .8], agiz: s => s < 0 ? [.22, -.05, .74, .22, -.34, .4] : [.03, .35, .03],
  telefon: s => s < 0 ? [.06, -.22, .82, .1, -.52, .46] : [.2, .02, .2, .02, .42, .26], yaz: s => [.3, s * .07, .42, .04, s * .38, .24],
  sigara: (s, T) => s < 0 ? (T % 6 < 1.3 ? [.24, -.1, .76, .2, -.4, .42] : [.12, -.4, .16]) : [.02, .34, .05],
  cay: (s, T) => s < 0 ? (T % 7 < 1.2 ? [.24, -.08, .74, .22, -.38, .42] : [.34, -.16, .22]) : [.32, .2, .1],
  el: (s, T) => s < 0 ? [.08, -.42 + Math.sin(T * 9) * .16, 1.14, .06, -.44, .8] : [.03, .35, .03], iki: (s, T) => [.1, s * (.34 + Math.sin(T * 10) * .12), 1.18, .06, s * .46, .84],
  goster: s => s < 0 ? [.72, -.24, .66] : [.03, .35, .03], dur: s => s < 0 ? [.62, -.22, .72, .3, -.36, .5] : [.03, .35, .03],
  yumruk: (s, T) => s < 0 ? [.3 + Math.sin(T * 11) * .12, -.3, .98 + Math.sin(T * 11) * .1, .24, -.42, .62] : [.04, .28, .1, -.06, .56, .32],
  irkil: s => [.3, s * .24, .6, .06, s * .46, .4], alkis: (s, T) => [.34, s * (.05 + Math.max(0, Math.sin(T * 13)) * .14), .5, .06, s * .42, .3],
  k1: s => s < 0 ? [.4, -.26, .42, .06, -.44, .26] : [.03, .35, .03], k2: s => [.34, s * .34, .36, .04, s * .44, .24], k3: s => s < 0 ? [.38, -.4, .58, .12, -.48, .34] : [.2, .3, .24, .02, .42, .26],
  it: s => [.56, s * .2, .5], egil: s => [.42, s * .18, .1], omuz: s => s < 0 ? [.58, -.08, .52] : [.03, .35, .03], su: (s, T) => T % 3 < 1.5 ? [.4, s * .07, .02] : [.24, s * .08, .74, .26, s * .34, .36], yasla: s => [.18, s * .05, .36, .02, s * .4, .3]
};
const YURURKEN = ['el', 'telefon', 'iki', 'yumruk', 'irkil', 'bas', 'ort']; // yürürken de geçerli el duruşları
const KONUS = ['k1', 'k2', 'k3', 'k1', 'goster', 'sarkik', 'k2', 'bel'];
// Kumaş renkleri: soluk, koyu, Anadolu kasabası
const KUMAS = [[136, 104, 84], [84, 98, 124], [116, 122, 104], [164, 86, 68], [98, 88, 84], [172, 146, 106], [76, 104, 110], [146, 132, 134], [190, 116, 66], [122, 72, 84]], PANT = [[56, 56, 70], [78, 70, 64], [48, 54, 72], [92, 84, 74], [66, 74, 92]], SACLAR = [[42, 34, 32], [62, 48, 42], [92, 86, 84], [34, 30, 34], [134, 128, 124]];
const RENK = (T, r) => rgb(...T[(r() * T.length) | 0]);
const kucukF = k => (t, o, p) => { const q = t.T, n = t.a.length; insan(t, o); for (let j = n; j < t.a.length; j += STRIDE) for (let i = 0; i < 3; i++) t.a[j + i] = q[i] + (t.a[j + i] - q[i]) * k; }; // çocuk: aynı gövde, küçük ölçek

class Yasam {
  constructor(g) { this.g = g; this.r = rng(911); this.olay = []; this.kus = []; this.no = 0; this.susT = 0; this.kapiT = 6; this.cift = null; }
  // ---- olaylar ----
  duy(tur, x, guc = 1, o = {}) {
    const t = this.g.t, R = { tak: 9 + guc * 3, korna: 15, fren: 13, bagir: 10, su: 60, kaza: 14 + guc * 5, patlama: 95 }[tur] || 12, on = { tak: 1, korna: 1, fren: 1, bagir: 1, su: 3, kaza: 3, patlama: 5 }[tur];
    for (const e of this.olay) if (t - e.t < 2.4 && Math.hypot(e.p[0] - x[0], e.p[1] - x[1]) < 7) { if (e.tur === tur) { e.guc = Math.max(e.guc, guc); e.R = Math.max(e.R, R); if (o.b) e.b = o.b; return e; } if (e.on > on) return e; }
    const e = { tur, p: [x[0], x[1], x[2] || 0], guc, R, on, t, no: ++this.no, kim: new Set(), yer: [], ...o }; this.olay.push(e); if (on >= 3) { this.evden(e); for (const k of this.kus) k.urk(x, 45); } return e;
  }
  dogur(p) {
    const r = this.r, miz = p.miz || (p.cocuk ? 'merakli' : ['sakin', 'merakli', 'merakli', 'urkek', 'cesur'][(r() * 5) | 0]);
    return p.ak = { miz, hal: '', t: 0, sure: 0, on: 0, ev: null, son: '', vx: 0, vy: 0, gec: .1 + r() * .32, ara: r() * 4, bt: 0, bakis: null, hobi: '', hobiT: r() * 3, no: r() * 99, sel: r() * 10, c: { x: p.x, y: p.y, v: 0, h: p.h || 0, faz: r() * 6, bas: 0, cok: 0, egil: 0, yat: 0, el: [POZ.sarkik(-1), POZ.sarkik(1)].map(q => [...q, 0, 0, 0]) } };
  }
  gir(p, hal, sure = 0, sonra = '') { const a = p.ak; a.hal = hal; a.t = 0; a.sure = sure; a.sonra = sonra; a.vx = a.vy = 0; a.tak = 0; a.yon = undefined; a.varT = 0; a.bakB = null; }
  yer(p) { return [p.x + (p.sap ? p.sap[0] : 0), p.y + (p.sap ? p.sap[1] : 0)]; }
  // Yer uygun mu: duvar, ağaç, araç, su, sarp yamaç, ateş
  gecer(x, y, z, haric) {
    const g = this.g; if (Math.abs(x) > 61 || Math.abs(y) > 61) return 0; for (const b of g.scene.boxes) if (x > b[0] - .4 && x < b[3] + .4 && y > b[1] - .4 && y < b[4] + .4 && b[5] > z + .4) return 0;
    for (const p of g.scene.posts) if (Math.abs(p.x - x) < p.r + .4 && Math.abs(p.y - y) < p.r + .4) return 0; const q = groundH(x, y); if (Math.abs(q - z) > 1.1 || SN.su !== undefined && q < SN.su + .12) return 0;
    for (const b of g.phys.bodies) { if (b === haric || b.m < 60) continue; const dx = x - b.p[0], dy = y - b.p[1]; if (Math.abs(dx) > 7 || Math.abs(dy) > 7) continue; const l = b.inv([dx, dy, 0]); if (Math.abs(l[0]) < b.size[0] / 2 + .4 && Math.abs(l[1]) < b.size[1] / 2 + .4) return 0; if (b.fire > .3 && dx * dx + dy * dy < 16) return 0; }
    for (const e of g.etki) if (e.havuz) for (const h of e.havuz) if (h.fire > .1 && Math.hypot(h.p[0] - x, h.p[1] - y) < 2 + (h.s || 1) * 1.6) return 0; return 1;
  }
  // (x, y) noktasına engelleri dolanarak yürür; varınca ya da takılınca 1
  git(p, x, y, hiz, dt, yakin = .35) {
    const a = p.ak, [px, py] = this.yer(p), dx = x - px, dy = y - py, l = Math.hypot(dx, dy); if (l < yakin) { a.vx = a.vy = 0; return 1; }
    if (a.yon === undefined || (a.yonT -= dt) < 0) { a.yonT = .12; const th = Math.atan2(dy, dx), z = groundH(px, py), s = a.yan || (a.yan = this.r() < .5 ? -1 : 1), d = Math.min(1, l); a.yon = null; for (const k of [0, .45, -.45, .9, -.9, 1.4, -1.4, 2, -2]) { const q = th + k * s; if (this.gecer(px + Math.cos(q) * d, py + Math.sin(q) * d, z)) { a.yon = q; if (Math.abs(k) > 1) a.yonT = .5; break; } } }
    if (a.son0 === undefined || (a.varT += dt) > 1.2) { if (a.son0 !== undefined && a.son0 - l < .25) { a.son0 = undefined; a.varT = 0; a.vx = a.vy = 0; return 1; } a.son0 = l; a.varT = 0; }
    if (a.yon === null) { a.vx = a.vy = 0; return 0; } const q = Math.min(hiz, .6 + l * 3); a.vx = Math.cos(a.yon) * q; a.vy = Math.sin(a.yon) * q; return 0;
  }
  // Olayın çevresinde halka: geldiği yöne en yakın boş açı, yolun dışında
  slot(p, e, R) {
    const [x, y] = this.yer(p); if (e.tur === 'su') { const q = Math.atan2(e.p[1] - y, e.p[0] - x) + (this.r() - .5) * .5, u = Math.hypot(e.p[0] - x, e.p[1] - y); let d = 0; while (d < Math.min(20, u - 2) && this.gecer(x + Math.cos(q) * (d + .8), y + Math.sin(q) * (d + .8), groundH(x + Math.cos(q) * d, y + Math.sin(q) * d))) d += .4; return [x + Math.cos(q) * d, y + Math.sin(q) * d]; } // kıyıya kadar
    const th = Math.atan2(y - e.p[1], x - e.p[0]), z = groundH(e.p[0], e.p[1]); let iyi = null; for (let i = 0; i < 24; i++) { const a = th + (i & 1 ? 1 : -1) * ((i + 1) >> 1) * .27, k = R + (i % 3) * .5, X = e.p[0] + Math.cos(a) * k, Y = e.p[1] + Math.sin(a) * k; if (e.yer.some(q => Math.hypot(q[0] - X, q[1] - Y) < 1.15)) continue; const h = groundH(X, Y); if (Math.abs(h - z) > R * .55 || !this.gecer(X, Y, h)) continue; if (Math.abs(yolda(ARZ, X, Y)[0]) < SN.yari * .9) { iyi = iyi || [X, Y]; continue; } e.yer.push([X, Y]); return [X, Y]; }
    if (iyi) e.yer.push(iyi); return iyi || [x, y];
  }
  uzak(p, x, n) { const [a, b] = this.yer(p), th = Math.atan2(b - x[1], a - x[0]); for (const k of [0, .5, -.5, 1, -1, 1.5, -1.5]) { const X = a + Math.cos(th + k) * n, Y = b + Math.sin(th + k) * n, h = groundH(X, Y); if (this.gecer(X, Y, h) && Math.abs(h - groundH(a, b)) < n * .8) return [X, Y]; } return [a + Math.cos(th) * n * .5, b + Math.sin(th) * n * .5]; }
  // Duyulan olaya karşılık: mizaç, uzaklık ve güç belirler
  tepki(p, e, d) {
    const a = p.ak, r = this.r; if (p.ham) { if (p.rol) return; if (a.tur === 'kopek' ? e.on >= 3 && d < 30 : e.on >= 3 ? d < 26 : d < 6) { a.git = this.uzak(p, e.p, 6 + r() * 5); this.gir(p, 'kac', 5); a.ev = e; } return; }
    if (e.on > 2 && !p.haber) p.haber = { e, t: this.g.t }; a.bakis = e.p; a.bakB = null; a.bt = 1.4 + r() * 1.6 + e.on; if (p.rol || p.z !== undefined || e.on < 3) { if (e.tur === 'bagir' && p.cocuk) a.bt = 3; return; }
    if (a.hal && a.hal !== 'selam' && a.on >= e.on) return; a.ev = e; a.on = e.on; a.R = 0; const b = e.b;
    if (e.tur === 'patlama') { a.bt = 9; if (d < 13) { this.gir(p, 'yat', 1.6 + r() * 1.2, 'kalk'); const q = [this.yer(p)[0] - e.p[0], this.yer(p)[1] - e.p[1]], l = Math.hypot(...q) || 1; a.sav = [q[0] / l * 5, q[1] / l * 5]; } else if (d < 40) this.gir(p, 'cok', .9 + r() * 1.3, 'kacis'); else this.gir(p, 'irkil', .5, a.miz === 'cesur' || a.miz === 'merakli' ? 'gel' : 'bak'); a.R = 15 + r() * 4; return; }
    let son = 'bak'; if (e.tur === 'su') son = a.miz === 'urkek' ? 'bak' : 'gel'; else if (d < 4.5) son = 'kacis'; else if (a.miz === 'cesur' || e.guc > 4 && a.miz === 'merakli' && !p.cocuk && r() < .35) son = 'yardim'; else if (a.miz === 'merakli') son = 'gel'; else if (a.miz === 'sakin') son = r() < .5 ? 'gel' : 'bak'; this.gir(p, 'irkil', .3 + r() * .2, son); a.R = 4.6 + e.guc * .25 + r() * 1.2;
  }
  // ---- düşünme: her adımda, kişinin tabanı (sahnenin verdiği yer) üstüne ----
  dusun(p, dt) {
    const g = this.g, a = p.ak || this.dogur(p), [x, y] = this.yer(p), r = this.r; a.t += dt; a.vx = a.vy = 0; a.poz = ''; a.cok = 0; a.egil = 0; a.yat = 0; a.hop = 0; a.esya = p.esya || ''; a.h = undefined;
    for (const e of this.olay) if (!e.kim.has(p)) { const d = Math.hypot(e.p[0] - x, e.p[1] - y); if (d > e.R) { e.kim.add(p); continue; } if (g.t > e.t + a.gec + d / 160) { e.kim.add(p); this.tepki(p, e, d); } }
    if (a.bt > 0) { a.bt -= dt; if (a.bakB) a.bakis = a.bakB.p; if (a.bt <= 0) { a.bakis = null; a.bakB = null; } }
    if (a.tur === 'kopek') return this.kopekDusun(p, dt, x, y); if (a.tur === 'kedi') return this.kediDusun(p, dt, x, y); if (p.ham) { if (a.hal === 'kac' && (this.git(p, ...a.git, p.hizli || 4, dt) || a.t > a.sure)) { a.hal = ''; a.on = 0; p.bekle = 3 + r() * 4; } return; }
    if (a.hal) this.hal(p, a, dt, x, y); else this.bosta(p, a, dt, x, y);
  }
  hal(p, a, dt, x, y) {
    const e = a.ev, r = this.r, t = a.t, E = e && (e.b && !e.b.dead && e.tur !== 'patlama' ? e.b.p : e.p), don = E && Math.atan2(E[1] - y, E[0] - x), biter = t > a.sure, bakE = () => { if (E) { a.h = don; a.bakis = E; a.bt = 1; } };
    switch (a.hal) {
      case 'irkil': if (t < dt * 1.5 && a.no % 1 < .4 && !p.ham) this.ses([x, y], 'irkil', a.no, p); a.poz = 'irkil'; a.egil = -.12; a.hop = t < .16 ? Math.sin(t / .16 * Math.PI) * .16 : 0; a.bakis = E; if (biter) this.gec(p, a.sonra); break;
      case 'cok': a.poz = 'ort'; a.cok = 1; a.egil = .22; if (biter) this.gec(p, a.sonra); break;
      case 'yat': a.yat = 1; if (a.sav && t < .45) { a.vx = a.sav[0]; a.vy = a.sav[1]; a.hop = Math.sin(t / .45 * Math.PI) * .5; } if (biter) { a.sav = null; this.gec(p, a.sonra); } break;
      case 'kalk': a.cok = 1 - t / .9; a.poz = t < .5 ? 'egil' : 'bas'; a.egil = .2 * (1 - t); if (t > .9) this.gec(p, a.kizB ? 'kiz' : 'kacis'); break;
      case 'kac': a.poz = ''; a.bakis = null; if (this.git(p, ...a.git, a.hiz || 5.2, dt) || t > 7) this.gec(p, 'bak'); break;
      case 'gel': { bakE(); a.h = undefined; if (!a.git) a.git = this.slot(p, e, a.R || 5); if (this.git(p, ...a.git, p.cocuk ? 4.2 : a.miz === 'cesur' ? 3.8 : 2, dt) || t > 22) { a.git = null; this.gec(p, 'bak'); } break; }
      case 'yardim': { const b = e.b, k = b && b.surucu && b.surucu[0], q = k ? this.yer(k) : null; bakE(); a.h = undefined; if (!a.git || q && !a.kis) { a.kis = k || null; a.git = q ? [q[0] + (x - q[0]) / (Math.hypot(x - q[0], y - q[1]) || 1) * 1.15, q[1] + (y - q[1]) / (Math.hypot(x - q[0], y - q[1]) || 1) * 1.15] : b && b.vehicle && !(b.fire > .2) ? this.kapi(b, x, y, 1.35) : this.slot(p, e, a.R); a.yon = undefined; } if (this.git(p, ...a.git, 4.4, dt) || t > 20) { a.git = null; this.gir(p, 'ilgi', 3 + r() * 3); } break; }
      case 'ilgi': { const k = a.kis, q = k ? this.yer(k) : E; a.h = Math.atan2(q[1] - y, q[0] - x); a.bakis = q; a.bt = 1; a.poz = k ? (t % 3 < 1.6 ? 'omuz' : 'k2') : t < 1.6 ? 'it' : 'egil'; a.egil = k ? .06 : .24; a.cok = k ? 0 : t < 1.6 ? 0 : .5; if (biter) { a.kis = null; this.gec(p, 'bak'); } break; }
      case 'bak': { bakE(); if (a.pozT === undefined || (a.pozT -= dt) < 0) { a.pozT = 1.6 + r() * 2.6; const L = e.tur === 'su' ? ['iki', 'goster', 'bas', 'el', 'agiz'] : e.tur === 'patlama' ? ['bas', 'agiz', 'goster', 'telefon', 'bas'] : ['bel', 'goster', 'bas', 'kucak', 'telefon', 'agiz', 'k2']; a.bp = p.cocuk ? ['goster', 'iki', 'sarkik'][(r() * 3) | 0] : L[(r() * L.length) | 0]; if (a.bp === 'telefon') a.pozT = 6; } a.poz = a.bp; a.esya = a.bp === 'telefon' ? 'telefon' : a.esya; if (p.cocuk && a.bp === 'iki') a.hop = Math.abs(Math.sin(t * 8)) * .16; if (biter) this.birak(p); break; }
      case 'kiz': { const b = a.kizB; if (b) { a.h = Math.atan2(b.p[1] - y, b.p[0] - x); a.bakis = b.p; a.bt = 1; } a.poz = t < 2 ? 'yumruk' : 'k2'; a.egil = .08; if (t < dt * 1.5) this.ses([x, y], 'kiz', a.no, p); if (t > 2.8) { a.kizB = null; this.birak(p); } break; }
      case 'selam': { const q = a.es && this.yer(a.es); if (q) { a.h = Math.atan2(q[1] - y, q[0] - x); a.bakis = q; a.bt = .5; } a.poz = t < 1 ? 'el' : 'k1'; if (biter) this.birak(p); break; }
      case 'git': if (this.git(p, ...a.git, a.hiz || 1.2, dt) || t > 40) { if (a.sil) p.sil = 1; this.birak(p); } break;
      // kazadan inen sürücü
      case 'sersem': a.poz = t < 2.4 ? 'bas' : 'bel'; a.egil = t < 1.2 ? .22 : .08; a.cok = t < 1 ? .4 : 0; if (biter) { const b = p.araba; if (b.fire > .12 || b.hp < .32 || b.patladi) { a.ev = { p: b.p, b, tur: 'kaza', yer: [], on: 3 }; a.git = this.uzak(p, b.p, 12); this.gir(p, 'kac', 0); a.sure2 = 60; } else { a.git = this.kapi(b, ...b.at([b.dim.L / 2 + 1.5, 0, 0]), 1.2, 1); this.gir(p, 'incele', 5 + r() * 2); } } break;
      case 'incele': { const b = p.araba; if (!a.var) { a.var = this.git(p, ...a.git, 1.5, dt, .5); if (a.var) a.t = 0; else if (t > 9) a.var = 1; break; } a.h = Math.atan2(b.p[1] - y, b.p[0] - x); a.bakis = b.p; a.bt = 1; a.poz = t < 2.2 ? 'bas' : t < 3.8 ? 'bel' : 'k2'; a.egil = t > 3.8 ? .16 : 0; if (biter) { a.var = 0; if (SN.gunluk && this.ucgen && !b.ucg) { b.ucg = 1; const q = b.at([-b.dim.L / 2 - 4, 0, 0]); this.ucgen.push([q[0], q[1], Math.atan2(q[1] - b.p[1], q[0] - b.p[0])]); } const es = this.g.kisi.find(q => q !== p && q.araba && q.bas0 && q.ak && Math.hypot(this.yer(q)[0] - x, this.yer(q)[1] - y) < 16 && ['incele', 'arac', 'tartis'].includes(q.ak.hal)); if (es && p.bas0) { a.es = es; this.gir(p, 'tartis', 11 + r() * 5); } else this.gir(p, 'arac', 0); } break; }
      case 'tartis': { const q = this.yer(a.es), l = Math.hypot(q[0] - x, q[1] - y); if (l > 1.7 && t < 12 && !a.var) { if (this.git(p, ...q, 2, dt, 1.5)) a.var = 1; a.bakis = q; a.bt = .5; break; } if (a.es.ak.hal === 'arac' || a.es.ak.hal === 'incele') { a.es.ak.es = p; this.gir(a.es, 'tartis', a.sure - t); } a.h = Math.atan2(q[1] - y, q[0] - x); a.bakis = q; a.bt = .5; const sira = Math.floor(this.g.t / 2.3) % 2 === (a.no > a.es.ak.no ? 1 : 0); a.poz = sira ? ['k2', 'k3', 'goster', 'bas', 'k2'][Math.floor(this.g.t / .8 + a.no) % 5] : ['bel', 'kucak'][Math.floor(a.no) & 1]; a.egil = sira ? .08 : 0; if (biter) { a.var = 0; this.gir(p, 'arac', 0); } break; }
      case 'arac': { const b = p.araba; a.h = b.dead ? 0 : Math.atan2(b.p[1] - y, b.p[0] - x) + (t % 14 > 7 ? 2.2 : 0); a.poz = t % 26 < 13 ? 'telefon' : 'bel'; if (a.poz === 'telefon') a.esya = 'telefon'; if (b.fire > .25 && t > .5 && Math.hypot(b.p[0] - x, b.p[1] - y) < 9) { a.ev = { p: b.p, b, tur: 'kaza', yer: [], on: 3 }; a.git = this.uzak(p, b.p, 11); this.gir(p, 'kac', 0); } break; }
    }
  }
  gec(p, h) { const a = p.ak, e = a.ev; if (h === 'kacis') { const u = e ? (e.tur === 'patlama' ? 16 + this.r() * 8 : 7) : 5; a.git = this.uzak(p, e ? e.p : this.yer(p), u); a.hiz = p.cocuk ? 4.6 : 4.6 + this.r(); return this.gir(p, 'kac'); } if (h === 'bak') { a.pozT = undefined; return this.gir(p, 'bak', p.araba ? 60 : (e && e.on > 3 ? 20 : 11) + this.r() * 9); } if (h === 'gel') a.git = null; if (h === 'yardim') { a.git = null; a.kis = null; } this.gir(p, h || 'bak', 0); }
  birak(p) { const a = p.ak; if (p.araba) return this.gir(p, 'arac', 0); a.hal = ''; a.on = 0; a.ev = null; a.git = null; a.es = null; a.poz = ''; if (p.sap && Math.hypot(...p.sap) > .3) p.bekle = .2; }
  // Araca en yakın yan: kapı hizasında durulacak nokta
  kapi(b, x, y, k = 1.35, on) { if (on) { for (const l of [[b.dim.L / 2 + k, 0], [b.dim.L / 2 + .6, b.dim.W / 2 + .8], [b.dim.L / 2 + .6, -b.dim.W / 2 - .8], [0, b.dim.W / 2 + k]]) { const q = b.at([...l, 0]), z = groundH(q[0], q[1]); if (this.gecer(q[0], q[1], z)) return [q[0], q[1]]; } } const l = b.inv([x - b.p[0], y - b.p[1], 0]), s = l[1] < 0 ? -1 : 1, q = b.at([clamp(l[0], -1, 1), s * (b.dim.W / 2 + k - .5), 0]); return [q[0], q[1]]; }
  // ---- olay yokken: bakmak, konuşmak, oyalanmak ----
  bosta(p, a, dt, x, y) {
    if (p.gn && this.gunBosta(p, a, dt, x, y)) return; if (p.poz0 !== undefined) { a.poz = p.poz0; a.cok = p.pcok || 0; a.egil = p.pegil || 0; a.hop = p.phop || 0; }
    const g = this.g, r = this.r, dur = a.c.v < .12, ser = (p.o.kol || 0) > .3 || p.tan || p.dirgen; a.sel += dt; if (p.rol || p.z !== undefined) { if (!a.bakis && (a.ara -= dt) < 0) { a.ara = 3 + r() * 5; const b = this.aracYakin(x, y, 18); if (b) { a.bakB = b; a.bt = 2.5; } } return; }
    if ((a.ara -= dt) < 0) {
      a.ara = 2 + r() * 4; const b = this.aracYakin(x, y, 17); if (b && r() < .75) { a.bakB = b; a.bt = 1.8 + r() * 2; if (dur && (p.cocuk ? r() < .75 : r() < .22) && a.sel > 9) { a.sel = 0; a.hobi = p.cocuk ? 'iki' : 'el'; a.hobiT = 1.6; } }
      else if (!a.bakis && r() < .5) { const h = (p.h || 0) + (r() - .5) * 2.6; a.bakis = [x + Math.cos(h) * 9, y + Math.sin(h) * 9]; a.bt = .8 + r() * 1.6; }
      if (!p.sus && !ser) for (const q of g.kisi) { if (q === p || q.ham || q.rol || q.tav || q.sus || q.z !== undefined || !q.ak || q.ak.hal || (q.o.kol || 0) > .3) continue; const [X, Y] = this.yer(q), l = Math.hypot(X - x, Y - y); if (l > 3.2) continue; const qd = q.ak.c.v < .12; if (dur && qd && l < 2.8 && !a.es && !q.ak.es && !p.cocuk && !q.cocuk) { a.es = q; q.ak.es = p; a.sz = q.ak.sz = { t: g.t, son: g.t + 7 + r() * 10, d: 1.7 + r() * 1.4 }; } else if ((!dur || !qd) && a.sel > 24 && q.ak.sel > 24) { a.sel = q.ak.sel = 0; for (const [k, m] of [[p, q], [q, p]]) { if (k.o.otur) { k.ak.hobi = 'el'; k.ak.hobiT = 1.3; k.ak.bakis = this.yer(m); k.ak.bt = 2; } else { k.ak.es = m; this.gir(k, 'selam', 1.5); } } return; } }
    }
    if (a.es) { const q = a.es, z = a.sz; if (!z || g.t > z.son || !q.ak || q.ak.es !== p || q.ak.hal || !dur || Math.hypot(this.yer(q)[0] - x, this.yer(q)[1] - y) > 3.4) { if (q.ak && q.ak.es === p) q.ak.es = null; a.es = null; } else { const [X, Y] = this.yer(q); if (!a.bakB) { a.bakis = [X, Y]; a.bt = .5; } if (!p.o.otur) a.h = Math.atan2(Y - y, X - x); const sira = Math.floor((g.t - z.t) / z.d) % 2 === (a.no > q.ak.no ? 1 : 0); if (sira) a.poz = KONUS[Math.floor(g.t / .9 + a.no) % KONUS.length]; else if (!p.o.otur) a.poz = ['bel', 'kucak', 'arkada', 'sarkik'][Math.floor(a.no) & 3]; if (ser) a.poz = ''; return; } }
    if (p.pz && dur) { a.poz = p.pz; a.cok = p.pcok || 0; a.egil = p.pegil || 0; if (p.pz === 'sigara') { a.esya = 'sigara'; this.duman(p, a, dt, x, y); } return; }
    if (ser) return; if ((a.hobiT -= dt) < 0) { a.hobiT = 6 + r() * 9; const L = p.cocuk ? ['', '', 'el'] : p.o.otur ? ['', 'cay', ''] : p.o.etek ? ['kucak', 'bel', '', 'kucak'] : ['arkada', 'sigara', 'bel', 'kucak', '', 'yaz']; a.hobi = L[(r() * L.length) | 0]; if (a.hobi === 'cay' && p.cay === undefined) a.hobi = ''; }
    if (a.hobi && (dur || a.hobi === 'el' || a.hobi === 'iki')) { a.poz = a.hobi; if (a.hobi === 'iki') a.hop = Math.abs(Math.sin(a.t * 8)) * .15; if (a.hobi === 'sigara') { a.esya = 'sigara'; this.duman(p, a, dt, x, y); } else if (a.hobi === 'yaz') a.esya = 'telefon'; else if (a.hobi === 'cay') a.esya = 'bardak'; }
  }
  duman(p, a, dt, x, y) { if (this.r() < dt * 1.6) this.g.soft.push({ k: 0, p: [x + Math.cos(a.c.h) * .3, y + Math.sin(a.c.h) * .3, groundH(x, y) + (a.cok ? 1.1 : 1.5)], v: [.2, -.16, .34], c: rgb(188, 190, 198), s: .1, g: .05, a: .4, l: 1.3, m: 1.6, r: 0 }); }
  aracYakin(x, y, R) { let k = null, m = R; for (const b of this.g.phys.bodies) if (b.vehicle && Math.hypot(b.v[0], b.v[1]) > 1.6) { const d = Math.hypot(b.p[0] - x, b.p[1] - y); if (d < m) { m = d; k = b; } } return k; }
  // ---- köpek: yatar, dolaşır, geçen arabanın yanında havlayarak koşar, yorulunca döner ----
  kopek(u, v, o = {}) { const p = this.g.kisiEkle(u, v, { c: o.c, maske: o.maske }, { ham: 1, r: .45, hizli: 6, f: kopek, ...o }); this.dogur(p).tur = 'kopek'; p.ak.gun = this.r() * 9; return p; }
  kopekDusun(p, dt, x, y) {
    const g = this.g, a = p.ak, r = this.r, ev = Math.hypot(x - p.x, y - p.y); p.o.yat = 0; if (a.hal === 'kac') { if (this.git(p, ...a.git, 6, dt) || a.t > 5) { a.hal = ''; a.on = 0; p.bekle = 2; this.ses([x, y], 'hav', a.no); } return; }
    if (a.hal === 'kovala') { const b = a.arac, v = Math.hypot(b.v[0], b.v[1]), s = a.yanS, q = b.at([.6, s * (b.dim.W / 2 + 1.5 + (p.yanEk || 0)), 0]); a.bakis = b.p; a.bt = .4; if ((a.hav = (a.hav || 0) - dt) < 0) { a.hav = .28 + r() * .5; this.ses([x, y], 'hav', a.no); a.hop = .06; } this.git(p, q[0], q[1], Math.min(7.4, v + 1.6), dt, .4); if (a.t > 5.5 || ev > (p.alan || 24) || v < 1 || Math.hypot(b.p[0] - x, b.p[1] - y) > 13 || b.dead) { a.hal = ''; a.on = 0; a.dinT = 9 + r() * 14; p.bekle = 1.6; } return; }
    a.dinT = (a.dinT || 0) - dt; if (a.dinT < 0 && p.kovar !== 0) { const b = this.aracYakin(x, y, 12); if (b) { const v = Math.hypot(b.v[0], b.v[1]), l = b.inv([x - b.p[0], y - b.p[1], 0]); if (v < 15 && l[0] > -3) { a.arac = b; a.yanS = l[1] < 0 ? -1 : 1; this.gir(p, 'kovala'); return; } } }
    if (ev > .5) return; if (p.takip && !p.takip.sil) { const [X, Y] = this.yer(p.takip), l = Math.hypot(X - x, Y - y); if (l > 3.4) this.taban(p, X, Y, 1.6 + Math.min(3.4, l - 3), dt); return; }
    a.gun -= dt; if (a.gun < 0) { a.gun = 7 + r() * 16; a.is = r() < .5 ? 'yat' : 'gez'; if (!a.ev0) a.ev0 = [p.x, p.y]; const t = r() * 6.28, d = 2 + r() * 5, q = [a.ev0[0] + Math.cos(t) * d, a.ev0[1] + Math.sin(t) * d]; a.gz = this.gecer(q[0], q[1], groundH(q[0], q[1])) && Math.abs(yolda(ARZ, ...q)[0]) > SN.yari + .6 ? q : null; } if (a.is === 'yat') p.o.yat = 1; else if (a.gz && this.taban(p, ...a.gz, 1.3, dt)) a.gz = null;
  }
  // Kişinin kendi tabanını yürütür (tepki değil, gündelik gezinti)
  taban(p, x, y, hiz, dt) { const a = p.ak, dx = x - p.x, dy = y - p.y, l = Math.hypot(dx, dy); if (l < .4) { a.sik = 0; return 1; } const th = Math.atan2(dy, dx), z = groundH(p.x, p.y); for (const k of [0, .6, -.6, 1.2, -1.2, 1.9, -1.9]) { const q = th + k * (a.no % 2 < 1 ? 1 : -1), X = p.x + Math.cos(q) * .7, Y = p.y + Math.sin(q) * .7; if (this.gecer(X, Y, z)) { p.h = (p.h || 0) + clamp(ACI(q - (p.h || 0)), -6 * dt, 6 * dt); p.x += Math.cos(q) * hiz * dt; p.y += Math.sin(q) * hiz * dt; return (a.sik = (a.sik || 0) + dt) > 30; } } return 1; }
  // ---- kapılar: ev halkı olayı duyunca çıkar, sakin zamanda bir kapıdan ötekine gider ----
  yeniKisi(x, y, o = {}) { const r = this.r, kadin = r() < .45, cocuk = !kadin && r() < .2, p = { x, y, h: -Math.PI / 2, o: kadin ? { etek: 1, yazma: 1, ust: RENK(KUMAS, r), alt: RENK(PANT, r), bas: rgb(...[[226, 216, 200], [206, 176, 104], [176, 96, 84], [150, 160, 176]][(r() * 4) | 0]) } : { ust: RENK(KUMAS, r), alt: RENK(PANT, r), bas: RENK(SACLAR, r), kasket: r() < .4 ? 1 : 0 }, ...(cocuk ? { cocuk: 1, f: kucukF(.76) } : {}), ...o }; this.g.kisi.push(p); this.dogur(p); return p; }
  evden(e) { const K = this.g.scene.kapilar; if (!K || SN.kapali) return; const n = this.g.kisi.filter(p => p.evden).length, L = K.map(k => [Math.hypot(k[0] - e.p[0], k[1] - e.p[1]), k]).filter(k => k[0] < Math.min(42, e.R) && k[0] > 5).sort((a, b) => a[0] - b[0]).slice(0, Math.max(0, (e.on > 3 ? 7 : 5) - n)); L.forEach(([d, k], i) => { (this.cikacak = this.cikacak || []).push({ t: this.g.t + .8 + i * .7 + this.r() * 1.6, k, e }); }); }
  kapilar(dt) {
    const g = this.g, r = this.r, K = g.scene.kapilar; if (this.cikacak) { for (const c of this.cikacak) if (g.t > c.t) { c.ok = 1; const p = this.yeniKisi(c.k[0], c.k[1], { evden: 1, donus: 1 }), a = p.ak; a.ev = c.e; a.on = c.e.on; c.e.kim.add(p); a.R = (c.e.tur === 'patlama' ? 16 : 6) + r() * 2; this.gec(p, r() < .8 ? 'gel' : 'bak'); } this.cikacak = this.cikacak.filter(c => !c.ok); }
    if (!K || SN.kapali) return; if (!this.cift) { this.cift = []; for (const a of K) for (const b of K) { const l = Math.hypot(a[0] - b[0], a[1] - b[1]); if (a === b || l < 8 || l > 32) continue; let ok = 1; for (let i = 1; i < l * 1.5 && ok; i++) { const t = i / l / 1.5, x = lerp(a[0], b[0], t), y = lerp(a[1], b[1], t); ok = !g.scene.boxes.some(q => x > q[0] - .5 && x < q[3] + .5 && y > q[1] - .5 && y < q[4] + .5) && !g.scene.posts.some(q => Math.hypot(q.x - x, q.y - y) < q.r + .4) && Math.abs(groundH(x, y) - groundH(lerp(a[0], b[0], Math.max(0, t - 1 / l)), lerp(a[1], b[1], Math.max(0, t - 1 / l)))) < 1; } if (ok) this.cift.push([a, b]); } }
    if ((this.kapiT -= dt) < 0 && this.cift.length) { this.kapiT = 9 + r() * 14; if (g.kisi.filter(p => p.evden).length < (SN.gezen === undefined ? 3 : SN.gezen) && !this.olay.some(e => e.on > 2)) { const [a, b] = this.cift[(r() * this.cift.length) | 0], p = this.yeniKisi(a[0], a[1], { evden: 1 }); p.gz = b; p.hz = .95 + r() * .4; } }
    for (const p of g.kisi) if (p.evden && !p.ak.hal) { if (p.gz) { if (this.taban(p, ...p.gz, p.hz, dt)) p.sil = 1; } else if (p.donus && Math.hypot(...(p.sap || [0, 0])) < .3) p.sil = 1; } if (g.kisi.some(p => p.sil)) g.kisi = g.kisi.filter(p => !p.sil);
  }
  // ---- araç içindekiler ----
  // Duran arabadan n kişi iner. Kapı açılır, kapanır.
  indir(b, n = 1, o = [], bas = 0) {
    const L = b.surucu || []; for (let j = 0; j < n; j++) { const i = j + bas; const s0 = o[j] && o[j].inis || (i === 0 ? 1 : i === 1 ? -1 : i % 2 ? -1 : 1), x0 = b.dim.L > 5 ? b.dim.L * .25 : i < 2 ? .35 : -.75; let q = null; for (const s of [s0, -s0]) for (const e of [.62, 1]) { const k = b.at([x0, s * (b.dim.W / 2 + e), 0]), z = groundH(k[0], k[1]); if (!q && this.gecer(k[0], k[1], z)) { q = [k[0], k[1], s]; } } if (!q) { const k = b.at([-b.dim.L / 2 - .8, 0, 0]); q = [k[0], k[1], 0]; }
      const p = o[j] ? Object.assign(o[j], { x: q[0], y: q[1] }) : this.yeniKisi(q[0], q[1]); if (o[j]) { this.g.kisi.push(p); this.dogur(p); } p.sap = [0, 0]; p.h = Math.atan2(b.M[3], b.M[0]) + q[2] * 1.57; p.ak.c.h = p.h; if (b.pan && q[2]) { const P = b.pan[q[2] > 0 ? 'sol' : 'sag']; P.acik = 1; P.h = 1.05; (this.kapat = this.kapat || []).push([this.g.t + 1.9 + j * .3, P]); } L.push(p); } b.surucu = L; return L;
  }
  surucu(dt) {
    const g = this.g; if (this.kapat) { for (const k of this.kapat) if (g.t > k[0]) { k[1].acik = 0; k[1].v -= 3; k.ok = 1; } this.kapat = this.kapat.filter(k => !k.ok); }
    for (const b of g.phys.bodies) { const c = b.vehicle; if (!c) continue; const v = Math.hypot(b.v[0], b.v[1]); if (v > 6 && b.suT === undefined && c.grounded > 2) { let s = 0; for (const w of c.wheels) s = Math.max(s, w.slip); if (s > .55 && !(b.frT > g.t)) { b.frT = g.t + 2.5; this.duy('fren', b.p, 1, { b }); } }
      const T = b.ai; if (T && !T.f && T.dur === undefined && Math.abs(c.speed) < .3) { b.bekT = (b.bekT || 0) + dt; if (b.bekT > 3.5) { b.bekT = -2 - this.r() * 5; if (g.auto || this.r() < .8) g.beep(b, 380, .3); } } else if (T && v > 1) b.bekT = 0;
      const oyn = b === g.player && !g.auto, tus = oyn && Object.values(g.keys).some(Boolean); if (oyn && tus && (b.yaya && g.t > b.yaya + 2.5 || b.suT > 5)) { b.hp = Math.min(b.hp, .3); b.yaya = 0; g.devral(); return; } // arabadan inildi: tuşa basınca yeni araba gelir
      if (b.indi || !(c.wreck || b.terk || oyn && !tus && b.hp < .32) || b.suT !== undefined || b.patladi) continue; if (v > .5 || !b.vur && !b.terk) { b.durT = 0; continue; } if ((b.durT = (b.durT || 0) + dt) < 1.2) continue; b.indi = 1; if (oyn) { b.yaya = g.t; c.stalled = true; } const n = b.dim.L > 9 ? 4 : b.dim.L > 7 ? 1 : b.dim.L > 5 ? 3 : 1 + (this.r() < .4 ? 1 : 0);
      this.indir(b, n).forEach((p, i) => { p.araba = b; p.bas0 = i === 0; p.ak.miz = 'sakin'; this.gir(p, 'sersem', 2.6 + i * .5 + this.r()); }); }
  }
  // ---- her adım ----
  once() { for (const p of this.g.kisi) { const a = p.ak; if (a) { a.bx = p.x; a.by = p.y; a.bh = p.h; } } }
  adim(dt) {
    const g = this.g; if (this.gunluk) this.gunluk(dt); this.olay = this.olay.filter(e => g.t - e.t < 6); this.kapilar(dt); this.surucu(dt); for (const k of this.kus) k.adim(dt);
    for (const p of g.kisi) { const a = p.ak; if (a && a.hal && a.bx !== undefined && !p.rol) { p.x = a.bx; p.y = a.by; if (a.bh !== undefined) p.h = a.bh; } if (!p.gizli) this.dusun(p, dt); } // tepki verirken sahnenin yürüyüşü durur
    for (let i = 0; i < g.kisi.length; i++) for (let j = 0; j < i; j++) { const p = g.kisi[i], q = g.kisi[j]; if (!p.sap || !q.sap || p.ham || q.ham || !p.ak || !q.ak || !(p.ak.hal || q.ak.hal)) continue; const [x, y] = this.yer(p), [X, Y] = this.yer(q), l = Math.hypot(x - X, y - Y); if (l > .72 || l < .01) continue; const k = (.72 - l) / l * Math.min(1, dt * 6), m = p.ak.hal ? p : q, s = m === p ? 1 : -1; m.sap[0] += (x - X) * k * s; m.sap[1] += (y - Y) * k * s; }
  }
  // Görünen duruş: hız gerçek yer değişiminden ölçülür, adım ona uyar; ayak kaymaz
  canlandir(p, dt) {
    const a = p.ak; if (!a) return; const c = a.c, v = Math.min(9, Math.hypot(p.x - c.x, p.y - c.y) / dt), S = p.sap || [0, 0]; if (Math.hypot(p.x - c.x, p.y - c.y) < 2) c.v += (v - c.v) * Math.min(1, dt * 9); c.x = p.x; c.y = p.y; if (p.ham) { a.fz = (a.fz || 0) + c.v * dt * 4.2; return; } const yur = c.v > .16 && !(p.o.otur && !a.hal && !p.ayak), kos = clamp((c.v - 2) / 1.6, 0, 1), kac = p.kacis > 0, otur = p.o.otur && !a.hal && !p.ayak;
    let h = (a.hal || p.ayak) && v > .3 && p.hk !== undefined && !(a.hal === 'kiz') ? p.hk : a.h !== undefined ? a.h : p.ayak && p.hk !== undefined ? p.hk : p.h || 0; if (p.rol && !p.ayak) h = p.h || 0; c.h += clamp(ACI(h - c.h), -9 * dt, 9 * dt); if (yur) c.faz += c.v * dt * 4.4 / (1 + c.v * .2);
    let b = 0; if (a.bakis && !otur || a.bakis && otur) { b = ACI(Math.atan2(a.bakis[1] - p.y, a.bakis[0] - p.x) - c.h); if (Math.abs(b) > 1.9 && !yur && !otur && !a.hal && !p.rol && p.P === undefined) { p.h = (p.h || 0) + ACI(b) * dt * 2; } b = clamp(b, -1.2, 1.2); } c.bas += (b - c.bas) * Math.min(1, dt * 8);
    const k = p.o.kol || 0, sw = Math.sin(c.faz), gen = Math.min(1, c.v / 1.1); let P = a.poz, F; if (kac && !a.yat) P = 'irkil'; if (P && POZ[P] && !(yur && !YURURKEN.includes(P))) F = s => POZ[P](s, this.g.t + a.no); else if (k > .3 && !a.hal) F = s => [.03, s * .34, .5 + k * .66]; else if (yur && kos > .4) F = s => [.2 + sw * s * .34, s * .28, .34 + sw * s * .14, -.12 + sw * s * .16, s * .4, .26]; else if (yur) F = s => [sw * s * .22 * gen, s * .35, .04 + Math.abs(sw) * .05]; else if (otur) F = POZ.diz; else F = POZ.sarkik;
    const q = 1 - Math.exp(-dt * (P === 'el' || P === 'iki' || kos > .4 ? 24 : 11)); [-1, 1].forEach((s, i) => { const H = F(s), E = c.el[i], e = (a.egil || 0) * .4; if (H.length < 6) H.push((H[0]) / 2 - .06 - e, (s * .31 + H[1]) / 2 + s * .05, (.55 + H[2]) / 2); for (let j = 0; j < 6; j++) E[j] += (H[j] - E[j]) * q; });
    c.cok += ((a.cok || 0) - c.cok) * Math.min(1, dt * 9); c.egil += ((a.egil || 0) + (yur ? kos * .2 : 0) - c.egil) * Math.min(1, dt * 8); c.yat += ((a.yat || kac && p.dal ? 1 : 0) - c.yat) * Math.min(1, dt * 9); c.adim = yur ? sw * gen : 0; c.kos = kos; c.gen = gen; c.otur = otur; c.hop = (a.hop || 0) + (yur ? kos * Math.abs(Math.cos(c.faz)) * .08 : 0);
  }
  oku(p) { const a = p.ak, c = a && a.c; if (!c) return p.o; if (p.ham) { const o = { ...p.o, kos: p.o.kos || c.v > 2.4 ? 1 : 0, bak: c.bas }; if (a.tur === 'kopek' || a.tur === 'kedi' || p.ayak && c.v > .25) { o.adim = a.fz; o.dur = c.v < .12; } if (a.hop) o.hop = a.hop; return o; } return { ...p.o, kol: 0, otur: c.otur ? 1 : 0, adim: c.adim, faz: c.faz, gen: c.gen, kos: c.kos, el: c.el, bak: c.bas, cok: c.cok, egil: c.egil, yat: c.yat > .5 ? c.yat : 0, hop: c.hop > .01 ? c.hop : 0, esya: a.esya, icim: a.esya === 'sigara' && a.poz === 'sigara' && (this.g.t + a.no) % 6 < 1.3 }; }
  yon(p) { return p.ak && !p.ham ? p.ak.c.h : p.ayak && p.hk !== undefined ? p.hk : p.h || 0; }
  ciz(m, soft, L) { for (const k of this.kus) k.ciz(m); if (this.gunCiz) this.gunCiz(m, soft, L); }
  // ---- sesler: hav havlama, kiz bağırış, irkil şaşkınlık; çocuk, kadın ve erkek ayrı kayıttan ----
  ses(x, tur, no = 0, p = null) {
    const g = this.g, s = g.sound; if (tur === 'kiz') this.duy('bagir', x, 1); if (!s || g.t < this.susT) return; this.susT = g.t + (tur === 'irkil' ? 1.1 : .2); const h = .9 + (no % 1) * .2;
    if (tur === 'hav') s.cal(['kopek1', 'kopek2', 'kopek3'], { x, v: .42, hiz: h }); else s.cal(p && p.cocuk ? 'cocuk' : p && p.o.etek ? 'saskin' : tur === 'kiz' ? ['adam1', 'adam3'] : ['adam2', 'adam3'], { x, v: p && p.cocuk ? .22 : .34, hiz: h });
  }
  kuslar(u, v, n, o = {}) { const k = new Kuslar(this.g, u, v, n, o, this.r); this.kus.push(k); return k; }
}
// Yerde ya da damda yemlenen küçük sürü: araba, koşan insan ya da gürültü yaklaşınca havalanır, döner, geri konar
class Kuslar {
  constructor(g, u, v, n, o, r) { const [x, y] = XY(u, v); Object.assign(this, { g, x, y, r, karga: o.karga, c: o.c || rgb(70, 66, 74), hal: 0, t: 0, R: o.R || 8, h: o.h || 8, z: o.z }); this.b = Array.from({ length: n }, (_, i) => { const a = r() * 6.28, d = Math.sqrt(r()) * (o.yay || 2.6), X = x + Math.cos(a) * d, Y = y + Math.sin(a) * d; return { x: X, y: Y, a, z: 0, k: 0, f: r() * 6, g: i * .06 + r() * .12, h: r() * 6.28, s: r() }; }); }
  urk(x, R = 9) { if (!this.hal && Math.hypot(x[0] - this.x, x[1] - this.y) < R) { this.hal = 1; this.t = 0; this.sure = 9 + this.r() * 8; const s = this.g.sound; if (s) { s.cal('kanat', { x: [this.x, this.y], v: .5 }); if (this.karga) s.cal(['karga1', 'karga2'], { x: [this.x, this.y], v: .5, gec: .25 }); } } }
  adim(dt) {
    const g = this.g; this.t += dt; if (!this.hal) { for (const b of g.phys.bodies) if (b.vehicle && Math.hypot(b.v[0], b.v[1]) > 2) this.urk(b.p, 8.5); for (const p of g.kisi) if (p.ak && !p.tav && p.ak.c.v > 1.7) this.urk([p.x, p.y], 4); } else if (this.t > this.sure && this.t > this.sure + 2.6) { this.hal = 0; }
    for (const b of this.b) { const k = this.hal ? smooth(b.g, b.g + 1.5, this.t) * (1 - smooth(this.sure + b.g, this.sure + 2.3 + b.g, this.t)) : 0; b.a += dt * (this.hal ? .85 : 0); b.k = k; const X = this.x + Math.cos(b.a) * (this.R + b.s * 2.4), Y = this.y + Math.sin(b.a) * (this.R + b.s * 2.4) * .8, z = this.z !== undefined ? this.z : groundH(b.x, b.y); b.X = lerp(b.x, X, k); b.Y = lerp(b.y, Y, k); b.Z = lerp(z, z + this.h + b.s * 2, k); if (k > 0 && b.px !== undefined && Math.hypot(b.X - b.px, b.Y - b.py) > 1e-4) b.h = Math.atan2(b.Y - b.py, b.X - b.px); else if (!k && this.r() < dt * .5) b.h += (this.r() - .5) * 2; b.px = b.X; b.py = b.Y; b.f += dt * 19; }
  }
  ciz(m) { m.id = 0; for (const b of this.b) if (b.X !== undefined) m.at(b.X, b.Y, b.Z, b.h, t => { const c = this.c; if (!b.k) { const e = Math.sin(this.g.t * 2.2 + b.s * 40) > .3; t.box(-.16, -.08, .06, .14, .08, .26, c); t.box(.1, -.06, e ? .02 : .22, .24, .06, e ? .16 : .36, TON(c, .8)); return; } const w = Math.sin(b.f) * .3; t.box(-.24, -.08, 0, .24, .08, .16, c); for (const s of [-1, 1]) t.quad([-.14, 0, .12], [.14, 0, .12], [.06, s * .62, .12 + w], [-.14, s * .62, .12 + w], c, { n: [0, 0, 1] }); }); }
}
