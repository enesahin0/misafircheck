// Patlama: parlama, birbirine kaynayan ateş topu, yerde yürüyen toz halkası, dumanı peşinden sürükleyen parçalar, is ve yanan gölcükler.
// oyun.js'ten sonra yüklenir. g.patla([x, y, z], güç) çağrılır; güç 1 küçük varil, 2,4 tanker.
const ATES = [[118, 34, 26], [208, 74, 32], [250, 136, 40], [255, 202, 96], [255, 243, 212]], ATES_ESIK = [.05, .17, .34, .55, .76], ATES_BOY = [.94, .84, .70, .52, .36];
const gecis = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, serp = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
// Yanan gölcükler. s: alev boyu (m), duman: 0-1. o.govde verilirse alev o gövdenin o.l noktasına yapışır; o.isik 0 ise lamba yakmaz.
class Yangin {
  constructor(g) { this.g = g; this.havuz = []; }
  yak(p, s, sure, duman = 0, o = {}) { const h = { p: [p[0], p[1], groundH(p[0], p[1]) + .05], s, t: 0, sure, duman, fire: 1, guc: 3, isik: 1, ...o }; this.havuz.push(h); return h; }
  adim(dt) { this.yan(dt); if (!this.havuz.length && !this.bekle) this.bitti = 1; }
  yan(dt) { const g = this.g; for (const h of this.havuz) { h.t += dt; if (h.govde) h.p = h.govde.at(h.l); h.fire = Math.min(gecis(0, .4, h.t), gecis(0, h.sure * .35, h.sure - h.t)); if (h.fire > .03 && g.onScreen(h.p, 60)) g.burn(h.p, h.fire, dt * (h.yog || 1), h.s, h.duman * h.fire / (h.yog || 1)); } this.havuz = this.havuz.filter(h => h.t < h.sure); }
  ciz(g, m, L) { const E = g.env; for (const h of this.havuz) { if (!h.isik) continue; const f = h.fire * (.8 + .2 * Math.sin(g.t * 17 + h.p[0] * 3) * Math.sin(g.t * 29 + h.p[1])); L.push({ p: [h.p[0], h.p[1], h.p[2] + .9 + h.s * .5], c: V.mul([1.5, .82, .32], f * lerp(.3, 1, E.lamp)), r: 5 + h.s * 5.5, near: h.govde ? 2 : .9 }); } }
}
class Patlama extends Yangin {
  constructor(g, p, k) {
    super(g); const r = g.rnd, z0 = groundH(p[0], p[1]); Object.assign(this, { g, p: p.slice(), k, z0, t: 0, top: [], kor: [], halkaR: 0 });
    const R = 2.3 * k; // topun yarıçapı (m)
    const ekle = (d, hiz, s, o = {}) => this.top.push({ p: [p[0] + d[0] * R * .2, p[1] + d[1] * R * .2, Math.max(z0 + .4, p[2] + d[2] * R * .15)], v: V.mul(d, hiz), s: s * (.8 + r() * .4), h: 1, son: 1.25 + r() * .7, l: 3 + r() * 1.5, yas: 0, r: r() * 99 | 0, ...o });
    for (let i = 0; i < 34; i++) { const a = r() * 6.283, u = r() * r() * 1.05, c = Math.sqrt(Math.max(0, 1 - u * u)); ekle([Math.cos(a) * c, Math.sin(a) * c, u], R * (1.6 + r() * 2.6), .20 * R); }
    for (let i = 0; i < 18; i++) { const a = r() * 6.283, c = r() * .4; ekle([Math.cos(a) * c, Math.sin(a) * c, 1], R * (3.4 + r() * 2.2), .24 * R, { bas: 1, a, son: 1.9 + r() * .9, l: 5.6 + r() * 2 }); } // mantarın başı
    for (let i = 0; i < 8; i++) { const a = r() * 6.283, u = .45 + r() * .55, c = Math.sqrt(1 - u * u); ekle([Math.cos(a) * c, Math.sin(a) * c, u], R * (2.2 + r() * 2.4), .15 * R, { kara: 1, h: .7, son: .6 + r() * .4 }); } // öndeki siyah damarlar
    for (let i = 0; i < 4 + k * 5; i++) { const a = r() * 6.283, v = 6 + r() * 9; this.kor.push({ p: [p[0], p[1], p[2] + .5], v: [Math.cos(a) * v, Math.sin(a) * v, 8 + r() * 11], l: 5 + r() * 5, iz: 0, s: r() < .5 ? .4 : .26 }); }
    g.sac([p[0], p[1], p[2] + 1], [0, 0, 4], [rgb(255, 238, 196), rgb(255, 176, 66), rgb(250, 120, 34)], 26 * k | 0, 9, 1); g.sac([p[0], p[1], p[2] + 1], [0, 0, 5], [rgb(40, 38, 40), rgb(74, 70, 70), rgb(120, 116, 112)], 12 * k | 0, 8);
    g.flash = .13; g.shake = 1; this.leke(p, 2.6 * k); this.it(R); if (g.bum) g.bum(k);
  }
  // Basınç: gevşek ne varsa dışarı savrulur, kırılgan olan kırılır, yakın ağaçlar yaprak döker
  it(R) {
    const g = this.g, M = R * 4.2; for (const b of g.phys.bodies.slice()) { if (b.dead) continue; const q = V.sub(b.p, this.p), d = Math.hypot(...q); if (d > M || d < .8 && b.m > 4000) continue; const f = (1 - d / M) ** 2, dv = Math.min(17, f * 34 * Math.min(1, Math.pow(300 / b.m, .55))); if (b.pinned) { if (d < R * 3.2) { b.pinned = false; g.broke(b, { v: V.mul(V.norm(q), dv * 1.6), m: 5000 }, dv); } else continue; } if (b.kir && dv > 3) { b.kir = 0; g.kirildi(b, { v: V.mul(V.norm(q), dv) }, b.p); continue; }
      if (dv < .15) continue; b.wake(); const n = V.norm([q[0], q[1], Math.abs(q[2]) + d * .32]); b.v = V.add(b.v, V.mul(n, dv)); b.w = V.add(b.w, V.mul([-n[1] + g.rnd() - .5, n[0] + g.rnd() - .5, g.rnd() - .5], Math.min(5, dv * .5))); }
    for (const p of g.scene.posts) if (p.tree && Math.hypot(p.x - this.p[0], p.y - this.p[1]) < M) { p.tree.sal = g.t; g.shakeTree(p.tree, 9 * (1 - Math.hypot(p.x - this.p[0], p.y - this.p[1]) / M) + 1); }
  }
  leke(p, R) { isLekesi(this.g, p, R, [.045, .04, .045], .9); }
  adim(dt) {
    const g = this.g, r = g.rnd; this.t += dt; const R = 2.3 * this.k, z0 = this.z0;
    for (const b of this.top) { b.yas += dt; const q = Math.exp(-dt * (b.yas < .5 ? 4.2 : 1.5)); for (let i = 0; i < 3; i++) b.v[i] *= q; b.v[2] += (b.h * 13 + (b.bas ? 5 : 2.6)) * dt; if (b.bas) { const y = gecis(.5, 1.6, b.yas) * (1 - gecis(2.4, 4, b.yas)), c = Math.cos(b.a), s = Math.sin(b.a); b.v[0] += c * y * 3.4 * dt; b.v[1] += s * y * 3.4 * dt; } if (b.yas > .8) { b.v[0] += .55 * dt; b.v[1] -= .5 * dt; }
      for (let i = 0; i < 3; i++) b.p[i] += b.v[i] * dt; const z = groundH(b.p[0], b.p[1]) + b.s * .5; if (b.p[2] < z) { b.p[2] = z; b.v[2] = Math.abs(b.v[2]) * .2; } b.h = Math.max(0, b.h - dt / b.son * (b.kara ? .6 : 1)); b.s += dt * (b.yas < .35 ? R * .62 : b.yas < 1.6 ? R * .11 : R * .035); }
    this.top = this.top.filter(b => b.yas < b.l);
    for (const c of this.kor) { c.l -= dt; if (!c.dur) { c.v[2] -= 9.8 * dt; for (let i = 0; i < 3; i++) c.p[i] += c.v[i] * dt; const z = groundH(c.p[0], c.p[1]) + .1; if (c.p[2] < z) { c.p[2] = z; if (c.v[2] < -4) { c.v = [c.v[0] * .4, c.v[1] * .4, -c.v[2] * .25]; g.sac(c.p, [0, 0, 0], KIVILCIM, 4, 3, 1); } else c.dur = 1; } c.iz -= dt; if (c.iz < 0 && c.l > 0) { c.iz = .045; g.soft.push({ k: 0, t: 2, p: c.p.slice(), v: [.1, -.1, .5], s: .22, g: .3, l: 1.5, m: 1.5, r: r() * 99 | 0 }); } }
      if (r() < dt * 40) g.soft.push({ k: 1, p: [c.p[0] + (r() - .5) * .3, c.p[1] + (r() - .5) * .3, c.p[2] + .1], v: [0, 0, .8 + r()], s: r() < .5 ? .24 : .14, g: 0, l: .2 + r() * .2, m: .46, h: .6 + r() * .6, r: 0 }); }
    this.kor = this.kor.filter(c => c.l > 0);
    const h0 = this.halkaR; this.halkaR = R * 5 * (1 - Math.exp(-this.t * 3.2)); if (this.t < .9) for (let i = 0; i < 3; i++) { const a = r() * 6.283, x = this.p[0] + Math.cos(a) * h0, y = this.p[1] + Math.sin(a) * h0; if (Math.abs(groundH(x, y) - z0) < 4) g.puff([x, y, groundH(x, y) + .2], 1, TON(KAR, .8), .55, .5, .45 * (1 - this.t), 1); } // toz halkası
    this.yan(dt);
    if (!this.top.length && !this.kor.length && !this.havuz.length) this.bitti = 1;
  }
  get parlak() { const t = this.t; return t < .1 ? 1 : Math.exp(-(t - .1) * 1.5) * (.9 + .1 * Math.sin(t * 37)); }
  ciz(g, m, L, soft, halo) {
    const I = this.parlak, E = g.env, gun = lerp(.35, 1, E.lamp), k = this.k; if (I > .02) L.push({ p: [this.p[0], this.p[1], this.z0 + 5 + Math.min(9, this.t * 5)], c: V.mul(this.t < .1 ? [2.3, 2.1, 1.7] : [2.3, 1.3, .52], I * gun), r: 26 * k * (.45 + .55 * Math.sqrt(I)), near: 4.4 });
    super.ciz(g, m, L); let n = 0;
    for (const c of this.kor) if (n++ < 6) L.push({ p: [c.p[0], c.p[1], c.p[2] + .4], c: V.mul([1.1, .55, .2], lerp(.2, .8, E.lamp) * Math.min(1, c.l)), r: 4, near: .4 });
    // yerdeki basınç halkası: kırık, bir piksellik
    if (this.t < .42) { m.id = 0; const R = this.halkaR, N = 90; for (let i = 0; i < N; i++) { if (serp(i, this.t * 30 | 0) < .3 + this.t) continue; const a = i / N * 6.283, x = this.p[0] + Math.cos(a) * R, y = this.p[1] + Math.sin(a) * R, z = groundH(x, y) + .12; if (Math.abs(z - this.z0) > 5) continue; m.quad([x - .16, y - .16, z], [x + .16, y - .16, z], [x + .16, y + .16, z], [x - .16, y + .16, z], rgb(255, 226, 170), { n: [0, 0, 1], emis: 1, mat: MAT.GOLGESIZ }); } }
  }
  // Ateş topu tek kütledir: önce bütün topların is katı, sonra bütün kızılları, turuncuları, sarıları. Kat kat kaynaşır, sınırı düz tonla okunur.
  ust(g, soft) {
    const I = this.parlak, E = g.env, bas = (b, s, c, a, dz) => soft.push(b.p[0], b.p[1], b.p[2] + dz, c[0], c[1], c[2], a, Math.max(1, Math.round(s * 2 * g.R.ppm)), 0, b.r);
    const kat = (b, j) => { const f = (b.h - ATES_ESIK[j]) / (1 - ATES_ESIK[j]); if (f > 0) bas(b, b.s * ATES_BOY[j] * Math.min(1, Math.sqrt(f) * 1.25), ATES[j].map(v => v / 255), 1, -b.s * .12 * j); };
    const is = b => { const y = b.yas / b.l, a = y > .88 ? .3 : y > .72 ? .6 : .94, q = Math.max(0, 1 - (b.p[2] - this.z0) / 26), w = I * .9 + b.h * .5 + q * (this.havuz.length ? .28 : 0), T = y < .3 ? [52, 45, 43] : y < .55 ? [62, 56, 54] : [76, 71, 70], C = [T[0] / 255 * (E.amb + w * 1.5), T[1] / 255 * (E.amb + w), T[2] / 255 * (E.amb + w * .7)].map(v => Math.min(1, v)); bas(b, b.s, C.map(v => v * .7), a, 0); bas(b, b.s * .8, C, a, b.s * .13); if (y > .1) bas(b, b.s * .5, C.map(v => Math.min(1, v * 1.22)), a, b.s * .3); }; // her top: koyu etek, gövde, açık tepe
    for (const b of this.top) if (!b.kara) is(b); for (let j = 0; j < 5; j++) for (const b of this.top) if (!b.kara) kat(b, j); for (const b of this.top) if (b.kara) is(b); for (let j = 0; j < 3; j++) for (const b of this.top) if (b.kara) kat(b, j);
  }
}
// Zemine kalıcı leke: ortası dolu, kenarı dağınık kareler
function isLekesi(g, p, R, c, a) { const r = g.rnd; for (let i = 0, n = Math.min(900, R * R * 16 | 0); i < n; i++) { const q = r() * 6.283, d = Math.pow(r(), .7) * R * (.78 + .22 * Math.sin(q * 3 + p[0]) * Math.sin(q * 5 + p[1])), x = p[0] + Math.cos(q) * d, y = p[1] + Math.sin(q) * d, w = .12 + r() * .3; g.track([x - w, y], [x + w, y], w * .7, [...c, a * (1 - .75 * d / R) * (.3 + r() * .5)]); } }
Object.assign(Game.prototype, {
  patla(p, k = 1) { const e = new Patlama(this, p, k); (this.etki = this.etki || []).push(e); return e; },
  // Boğuk gümbürtü, ardından vadiden iki yankı
  bum(k) { const s = this.sound; if (!s) return; const A = s.a, t = A.currentTime; for (const [d, v] of [[0, 1], [.55, .3], [1.15, .16]]) { const n = A.createBufferSource(), f = A.createBiquadFilter(), g = A.createGain(), o = A.createOscillator(), h = A.createGain(), T = t + d; n.buffer = s.buf; n.loop = true; f.type = 'lowpass'; f.frequency.setValueAtTime(d ? 420 : 2600, T); f.frequency.exponentialRampToValueAtTime(60, T + 1.5); g.gain.setValueAtTime(.0001, T); g.gain.linearRampToValueAtTime(Math.min(1, .45 * k) * v, T + (d ? .12 : .008)); g.gain.exponentialRampToValueAtTime(.001, T + 2.4); n.connect(f).connect(g).connect(s.out); n.start(T); n.stop(T + 2.5); o.frequency.setValueAtTime(74, T); o.frequency.exponentialRampToValueAtTime(26, T + 1.2); h.gain.setValueAtTime(.8 * v, T); h.gain.exponentialRampToValueAtTime(.001, T + 1.6); o.connect(h).connect(s.out); o.start(T); o.stop(T + 1.7); } }
});
// Patlayan aracın kendisi: sac içeriden dışa açılır, camlar gider, tekerler kopar, gövde sıçrar ve kapkara kalır
function paramparca(g, b, zipla = 5.5) {
  const r = g.rnd, c = b.vehicle; b.lights = false; b.sinyal = 0; b.glass = 1; b.hp = 0; b.patladi = 1; b.fire = 0; b.soot = 1; b.ai = null; c.stalled = true; c.throttle = 0; c.wreck = 0; b.wake();
  for (let i = 0; i < b.sph.length; i++) { const s = b.sph0[i], arka = s[0] < 1.8, d = V.norm([s[0] * .15, s[1], s[2] + .15]); ezKure(b, i, V.mul(d, arka ? .3 + r() * .45 : -.3 * r())); }
  b.shape.q = b.shape.q.filter(q => q.tag !== 'yirt'); for (const v of b.shape.o) if (v[2] > .9 && v[0] < 1.4 && (Math.abs(v[0] + 1.8) < .1 || Math.abs(v[0] - .3) < .1)) { const k = 1.1 + r() * .45; v[1] *= k; v[2] *= k; v[0] += (v[0] < -1 ? -1 : 1) * r() * .5; } deri(b); // yırtık ağız dışa kıvrılır
  c.wheels.forEach((w, i) => { if (!w.off && i % 3 !== 1) g.dropWheel(b, w, b.p); }); b.v = V.add(b.v, [r() - .5, r() - .5, zipla]); b.w = V.add(b.w, [r() * 1.6 - .8, r() * 1.6 - .8, r() - .5]);
  for (let i = 0; i < 7; i++) { g.parca(b, [r() * 5 - 3.5, r() * 2 - 1, r()], [.35 + r() * .5, .3 + r() * .4, .05], i % 3 ? TON(b.shape.q[8].c, .4) : rgb(46, 44, 46)); const o = g.phys.bodies[g.phys.bodies.length - 1], a = r() * 6.283, v = 5 + r() * 9; o.v = [Math.cos(a) * v, Math.sin(a) * v, 7 + r() * 8]; }
}
