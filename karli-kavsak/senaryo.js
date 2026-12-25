// Senaryo iskeleti: her sahne SAHNE sözlüğüne bir tanım koyar. Arazi, yol, trafik, su ve kamera burada ortaktır.
const SAHNE = {}, ESYA = [], GECIT = [0, 0], KASIS = [], YOL = 99, makeProp = null;
let SN, ARZ, KAR = rgb(200, 190, 170);
const groundH = (x, y) => { const z = izgara(ARZ.Z, x, y); return SN.ust ? Math.max(z, SN.ust(x, y)) : z; };
const groundN = (x, y) => V.norm([(groundH(x - .6, y) - groundH(x + .6, y)) / 1.2, (groundH(x, y - .6) - groundH(x, y + .6)) / 1.2, 1]);
const onRoad = (x, y) => Math.abs(yolda(ARZ, x, y)[0]) < ARZ.w;
function paintGround() { // sahnenin boya(u, v, x, y, d, s, eğim, g) işlevi 0-255 renk döndürür
  if (SN.boyali) return SN.boyali; const N = HRES, px = new Uint8Array(N * N * 4); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = (i + .5) / 8 - 64, y = (j + .5) / 8 - 64, [d, s] = yolda(ARZ, x, y), c = SN.boya((x - y) * S2, (x + y) * S2, x, y, d, s, NO.h(i, j)), o = (j * N + i) * 4; px[o] = c[0]; px[o + 1] = c[1]; px[o + 2] = c[2]; px[o + 3] = 255; } return SN.boyali = px;
}
const EGIM = (x, y) => { const z = izgara(ARZ.Z, x, y); return Math.hypot(izgara(ARZ.Z, x + 1, y) - z, izgara(ARZ.Z, x, y + 1) - z); };
// Asfalt: boyuna çizikler, teker izi, koyu lekeler, 1 piksel kenar çizgisi. T: beş ton
const ASF = [[58, 57, 60], [66, 65, 67], [74, 73, 74], [82, 81, 81], [91, 89, 88]];
function asfaltla(d, s, g, w, o = {}) { const a = Math.abs(d), n = NO.n; if (o.kenar !== 0 && a > w - .42 && a < w - .2) return o.kenarR || [186, 182, 172]; if (o.orta !== 0 && a < .1 && s % 4.4 < 2) return o.ortaR || [196, 190, 176]; const iz = Math.abs(a - .8) < .26 || Math.abs(a - 2.35) < .26; let k = n(s * .8, d * 5 + 40) * 2.6 + g * .8 + (iz ? -.5 : .5) + (n(s * .28, d * .8 + 9) > .68 ? -1.1 : 0); if (g > .972) k += 2; return (o.T || ASF)[clamp(k + .4, 0, 4) | 0]; }

class Scene {
  constructor() { this.m = new Mesh(); Object.assign(this, { leaves: [], boxes: [], posts: [], lights: [], halos: [], chimneys: [], fires: [], nid: 10 }); this.zemin(); SN.kur(this); this.m.id = 0; }
  zemin() {
    const m = this.m, W = [1, 1, 1], M = MAT.ZEMIN + MAT.GOLGESIZ, k = SN.yuz || 1; for (let j = 0; j < 128; j += k) for (let i = 0; i < 128; i += k) { const x = i - 64, y = j - 64, q = [[x, y], [x + k, y], [x + k, y + k], [x, y + k]], p = q.map(a => [a[0], a[1], izgara(ARZ.Z, a[0], a[1])]), duz = SN.duz && SN.duz(x + k / 2, y + k / 2), n = q.map(a => { const e = duz ? 1 : .6; return V.norm([(izgara(ARZ.Z, a[0] - e, a[1]) - izgara(ARZ.Z, a[0] + e, a[1])) / (2 * e), (izgara(ARZ.Z, a[0], a[1] - e) - izgara(ARZ.Z, a[0], a[1] + e)) / (2 * e), 1]); }); for (const t of (i + j) / k & 1 ? [[0, 1, 2], [0, 2, 3]] : [[0, 1, 3], [1, 2, 3]]) { const F = duz ? V.norm(V.cross(V.sub(p[t[1]], p[t[0]]), V.sub(p[t[2]], p[t[0]]))) : 0; for (const c of t) m.vert(p[c], F ? V.norm(V.add(V.mul(F, duz), V.mul(n[c], 1 - duz))) : n[c], W, M, 0, 0); } }
    if (SN.su !== undefined) { m.id = 4; for (let i = -64; i < 64; i += 4) for (let j = -64; j < 64; j += 4) if ([0, 1, 2, 3, 4].some(a => [0, 1, 2, 3, 4].some(b => izgara(ARZ.Z, i + a, j + b) < SN.su + .1))) m.quad([i, j, SN.su], [i + 4, j, SN.su], [i + 4, j + 4, SN.su], [i, j + 4, SN.su], W, { n: [0, 0, 1], mat: MAT.SU + MAT.GOLGESIZ }); m.id = 0; }
  }
  bos(x, y, r) { const d = Math.abs(yolda(ARZ, x, y)[0]); return d > ARZ.w + r && !this.boxes.some(b => x > b[0] - r && x < b[3] + r && y > b[1] - r && y < b[4] + r) && !this.posts.some(p => Math.hypot(p.x - x, p.y - y) < p.r + r); }
  agac(f, u, v, h, seed, o = {}) { const [x, y] = XY(u, v), m = this.m, L = [], r = rng(seed), z = groundH(x, y) - .05, a = r() * 6.28; m.id = 2; m.at(x, y, z, a, t => f(t, L, h, r, o)); dik(this.leaves, L, x, y, z, a); this.posts.push({ x, y, r: o.r || .3, h: z + h * .4, tree: { x, y, h: z + h, r: h * .25 } }); }
  cali(tip, u, v, k, seed) { const [x, y] = XY(u, v), L = [], r = rng(seed); cali(L, tip, r, k); dik(this.leaves, L, x, y, groundH(x, y) - .05, r() * 6.28); }
  kaya(u, v, R, seed, c, sz = 1) { const [x, y] = XY(u, v); this.m.id = 8 + this.nid++ % 40; this.m.at(x, y, groundH(x, y) - R * .12, seed * 2.4, t => kaya(t, R, R * 1.3 * sz, seed, c)); if (R > .5) this.posts.push({ x, y, r: R * .8, h: groundH(x, y) + R }); }
  nesne(ad, u, v, a, r) { const [x, y] = XY(u, v); this.m.at(x, y, groundH(x, y), a, t => { t.id = 0; NESNE[ad](t, r || 1); }); }
  ot(n, f, seed = 5) { const r = rng(seed); for (let i = 0; i < n; i++) { const x = r() * 126 - 63, y = r() * 126 - 63, [u, v] = UV(x, y), d = yolda(ARZ, x, y)[0], q = f(u, v, Math.abs(d), r, x, y); if (!q) continue; const k = .84 + r() * .3; leaf(this.leaves, [x, y, groundH(x, y)], groundN(x, y), q[0].map(c => c * k), q[1] === undefined ? 1 : q[1], 8, q[1] === 2 ? .35 : .9, 1); } }
  ustte(x, y, z, a, f) { this.m.at(x, y, z, a, f); }
}

class Senaryo extends Game {
  constructor(c, ad) { SN = SAHNE[ad]; SN.ad = ad; KAR = SN.toz || KAR; ARZ = SN.arz || (SN.arz = araziKur(SN)); super(c); this.hazir = 1; this.kur(ad); }
  sec(ad) { SN = SAHNE[ad]; SN.ad = ad; KAR = SN.toz || KAR; ARZ = SN.arz || (SN.arz = araziKur(SN)); this.scene = SN.sahne || (SN.sahne = new Scene()); this.kur(ad); }
  kur(ad) { SN.sahne = this.scene; this.ad = ad; this.SN = SN; this.ortam = {}; for (const k in SN.vakit) this.ortam[k] = SN.vakit[k].e; this.mode = SN.mode; this.env = JSON.parse(JSON.stringify(this.ortam[this.mode])); this.R.setArazi(ARZ.Z, ZN); this.R.setGround(paintGround()); this.R.setStatic(this.scene.m); this.R.setLeaves(this.scene.leaves); this.toz = KAR; this.gust = SN.esinti === undefined ? .6 : SN.esinti; this.snow = !!SN.vakit[SN.mode].kar; this.lambaRenk = SN.lamba || KASABA; this.lambaAcik = 1; this.zoom = SN.zoom || 1; this.keys = {}; this.reset(); }
  reset() {
    const B = 63.6, P = this.phys = new Physics(groundH); P.boxes = this.scene.boxes.concat([[-70, -70, -40, -B, 70, 90], [B, -70, -40, 70, 70, 90], [-70, B, -40, 70, 70, 90], [-70, -70, -40, 70, -B, 90]]); P.posts = this.scene.posts; P.grip = (x, y) => onRoad(x, y) ? SN.tutus || .8 : SN.tutusDis || .5; P.onHit = c => this.hit(c); P.onBreak = (b, o, v) => this.broke(b, o, v);
    this.rnd = rng(42); Object.assign(this, { t: 0, yikik: [], parts: [], soft: [], tracks: [], halka: [], kure: null, yaprak: null, flash: 0, shake: 0, hold: 0, truckAt: 1e9, nid: 0, peds: [], auto: true, impact: 0, slow: 1, kt: null, dogAt: [2, 6], kisi: [], ek: null, player: { p: [0, 0, 0], v: [0, 0, 0], vehicle: {} } }); if (this.groundDirty) { this.R.setGround(paintGround()); this.groundDirty = false; }
    if (!this.hazir) return; SN.basla(this); const h = this.bakis(); this.kt = h.slice(); this.R.cam = h.slice(); this.camT = h.slice();
  }
  vakitSec(k) { if (SN.vakit[k]) { this.mode = k; this.snow = !!SN.vakit[k].kar; } }
  // Kişiyi [u, v, bekleme] noktaları arasında gezdirir
  gezdir(p, dt) { if (p.bek > 0) { p.bek -= dt; p.o.adim = 0; return; } const n = p.P[p.k = (p.k || 0) % p.P.length], [x, y] = XY(n[0], n[1]); if (this.yuru(p, x, y, p.hiz || 1, dt)) { p.bek = n[2] || 0; if (n[3] !== undefined) p.h = n[3]; p.k++; } }
  kisiEkle(u, v, o, ek = {}) { const [x, y] = XY(u, v), p = { x, y, h: 0, o, ...ek }; this.kisi.push(p); return p; }
  // Araba oyuncuya geçer: hikâye sürücüsü bırakır, suya batmış ya da çok ezilmişse yenisi yola konur
  devral() { this.auto = false; this.slow = 1; let b = this.player; if (b.suT !== undefined || b.hp < .4 || b.gone) { b = this.player = this.araba('dogan', ARZ.L * .3, 1, 6); } b.ai = null; b.gone = 0; b.vehicle.wreck = 0; b.sinyal = 0; b.vehicle.brake = 0; if (SN.devral) SN.devral(this); }
  truck() { } launchTruck() { }
  // s: yol boyu, dir: yön. Sağdan akar.
  araba(kind, s, dir, v, o = {}) { const b = makeVehicle(kind), e = o.serit === undefined ? -dir * (SN.serit || 1.62) : o.serit, q = yolP(ARZ, s, e); b.p = [q.x, q.y, groundH(q.x, q.y) + b.dim.com + .05]; b.yaw(q.h + (dir < 0 ? Math.PI : 0)); b.v = V.mul(b.dir([1, 0, 0]), v); b.ai = { dir, lane: e, cruise: o.hiz || v }; b.id = 200 + (this.nid++ % 50); this.phys.bodies.push(b); return b; }
  esya(kind, x, y, S, o) { S.o = S.v; const b = new Body({ kind, shape: S, prop: 1, ...o }); b.p = [x, y, groundH(x, y) + (o.yuk || 0)]; b.yaw(o.a || 0); this.phys.bodies.push(b); return b; }
  think(b, dt) {
    const c = b.vehicle, a = b.ai; if (a.f) return a.f(b, dt); const f = b.dir([1, 0, 0]), [d, s] = yolda(ARZ, b.p[0], b.p[1]); if (d > 90) { c.throttle = 0; c.brake = .4; return; } a.s = s;
    const T = yolP(ARZ, s + a.dir * (3.6 + b.dim.L * .32 + Math.abs(c.speed) * .32), a.lane * (b.m > 5000 && a.yan === undefined ? 1.12 : 1)); let e = Math.atan2(T.y - b.p[1], T.x - b.p[0]) - Math.atan2(f[1], f[0]); e = Math.atan2(Math.sin(e), Math.cos(e)); c.steer = clamp(e * 1.9, -1, 1);
    const K = yolP(ARZ, s + a.dir * (5 + c.speed * .9)), N = yolP(ARZ, s); let don = Math.abs(Math.atan2(K.ty * N.tx - K.tx * N.ty, K.tx * N.tx + K.ty * N.ty)) / (5 + c.speed * .9), want = Math.min(a.cruise, Math.sqrt((a.yan || (b.m > 5000 ? 1.25 : 3)) / Math.max(.004, don))); if (a.dur !== undefined) want = Math.min(want, Math.sqrt(2 * 2.2 * Math.max(0, (a.dur - s) * a.dir - .5)));
    const gor = (x, y, r) => { const [od, os] = yolda(ARZ, x, y); if (od > 90) return; const l = (os - s) * a.dir; if (l > .5 && l < 28 && Math.abs(od - a.lane) < r) want = Math.min(want, Math.sqrt(2 * 2.2 * Math.max(0, l - b.dim.L / 2 - 2.4 - r * .4))); };
    for (const o of this.phys.bodies) if (o !== b && o.m > 25 && !(o.prop && o.pinned)) gor(o.p[0], o.p[1], 1.5 + (o.vehicle ? .4 : 0)); for (const p of this.kisi) if (p.yolda) gor(p.x, p.y, 1.7);
    const q = want - c.speed; c.throttle = q > .15 ? clamp(q * .5 + .12, 0, 1) : 0; c.brake = q < -.3 ? clamp(-q * .3, .1, 1) : want < .2 ? .5 : 0;
  }
  traffic(dt) {
    const T = SN.trafik, { s0, s1 } = ARZ; if (T) [1, -1].forEach((dir, i) => { if ((this.dogAt[i] -= dt) > 0) return; const s = dir > 0 ? s0 : s1, V0 = this.phys.bodies.filter(b => b.vehicle); if (V0.length >= T.en || V0.some(b => b.ai && Math.abs((b.ai.s || 0) - s) < 14)) return; if (T.izin && !T.izin(this, dir)) return; this.araba(T.tur[(this.rnd() * T.tur.length) | 0], s, dir, T.hiz * .8, { hiz: T.hiz * (.88 + this.rnd() * .24) }); this.dogAt[i] = T.ara + this.rnd() * T.ara; });
    this.phys.bodies = this.phys.bodies.filter(b => { if (b.dead) return false; if (!b.vehicle) return b.prop || b.age < 60; if (b === this.player && !this.auto) return true; if (b.ai && b.ai.s !== undefined && (b.ai.dir > 0 ? b.ai.s > s1 + 2 : b.ai.s < s0 - 2)) { b.gone = 1; return false; } return true; });
    if (this.player.gone && this.auto && SN.yeniden) SN.yeniden(this);
  }
  step(dt) { super.step(dt); if (SN.su !== undefined) this.suda(dt); if (SN.adim) SN.adim(this, dt); }
  // Suya batma: her küre battığı kadar kaldırılır; araç su aldıkça burnundan ağırlaşır.
  suda(dt) {
    const W = SN.su; for (const b of this.phys.bodies) { if (b.pinned || b.p[2] - b.rad > W || groundH(b.p[0], b.p[1]) > W - .2) continue; let top = 0; const n = b.sph.length, t = b.suT || 0, k0 = b.vehicle ? lerp(1.75, .55, smooth(5, 21, t)) : b.kind === 'karpuz' ? 1.7 : .9;
      for (const s of b.sph) { const r = b.dir(s), z = b.p[2] + r[2], f = clamp((W - z + s[3]) / (2 * s[3]), 0, 1); if (!f) continue; top += f / n; const k = k0 * (b.vehicle ? 1 - .5 * smooth(1.5, 9, t) * clamp(s[0] / 2, -.5, 1) : 1); b.push([0, 0, b.m * 9.81 * k * f / n * dt], r); }
      if (!top) continue; if (b.suT === undefined) { b.suT = 0; this.sicra(b); } b.suT += dt; b.wake(); b.v = V.mul(b.v, Math.exp(-dt * 1.7 * top)); b.w = V.mul(b.w, Math.exp(-dt * 2.4 * top)); const c = b.vehicle; if (c) { c.stalled = true; c.throttle = 0; b.ai = null; b.sinyal = 0; b.fire = 0; b.heat = 0; if (t > 7 && b.lights && this.rnd() < dt * 3) b.lights = false; } }
  }
  sicra(b) { const v = Math.hypot(...b.v), W = SN.su, k = clamp(v / 14, .2, 1.4) * (b.vehicle ? 1 : .25), C = [rgb(206, 220, 226), rgb(164, 188, 200), rgb(236, 242, 244)], x = [b.p[0] + b.v[0] * .06, b.p[1] + b.v[1] * .06, W + .1]; this.burst(x, V.mul(b.v, .45), 120 * k | 0, C, 11.5 * Math.sqrt(k), 1); this.burst(x, V.mul(b.v, .15), 60 * k | 0, C, 6 * Math.sqrt(k), 1); this.puff(x, 9 * k | 0, rgb(196, 210, 218), .9, 3.4, .5, 1.1); for (let i = 0; i < (b.vehicle ? 3 : 1); i++) this.halka.push({ x: x[0], y: x[1], t: -i * .42, k }); this.crash(6 * k, x, 1); if (b.vehicle) this.shake = Math.min(1, k * .5); }
  hit(c) {
    for (const [b, o] of [[c.a, c.b], [c.b, c.a]]) if (b && b.kind === 'karpuz' && !b.dead) { const dv = c.jn * b.im; if (dv > 4.2) { b.dead = true; this.burst(b.p, V.mul(b.v, .5), 9, [rgb(214, 52, 48), rgb(232, 88, 72), rgb(48, 92, 44), rgb(176, 198, 130)], 3.6, 1); } }
    super.hit(c);
  }
  broke(b, o, v) { if (b.kind === 'bariyer') { b.v = V.add(V.mul(o.v, .5), [0, 0, 1.5 + this.rnd() * 2]); b.w = [this.rnd() * 4 - 2, this.rnd() * 4 - 2, this.rnd() * 6 - 3]; b.ghost = o; this.burst(b.at([0, 0, .5]), V.mul(o.v, .4), 6, KIVILCIM, 5, .5, 1); this.crash(1.2, b.p); return; } super.broke(b, o, v); }
  people(dt) { if (this.halka.length) { for (const h of this.halka) h.t += dt; this.halka = this.halka.filter(h => h.t < 3.4); } for (const b of this.phys.bodies) if (b.suT !== undefined && b.vehicle) { const k = b.suT; if (this.rnd() < dt * (k < 3 ? 3 : 1)) this.halka.push({ x: b.p[0], y: b.p[1], t: .3, k: .35 }); if (k > 2 && k < 30 && this.rnd() < dt * 16) { const p = b.at([1.2, (this.rnd() - .5) * 1.4, 0]); this.parts.push({ p: [p[0], p[1], SN.su + .1], v: [0, 0, 1 + this.rnd()], c: rgb(226, 236, 238), l: .25, s: .2, d: 1 }); } } if (SN.yasa) SN.yasa(this, dt); }
  get dar() { return Math.max(0, 32 - (this.R.W || 320) / 10); } // dar ekranda görünmeyen yarı genişlik (m): kamera o kadar daha yaklaşabilir
  bakis() { return SN.kamera && (SN.kamera(this)) || (() => { const p = this.player; if (!this.auto) return [p.p[0] + p.v[0] * .5, p.p[1] + p.v[1] * .5, p.p[2]]; const [u, v, z] = SN.bak, a = this.calm ? 0 : this.t; return [...XY(u + Math.sin(a * .06) * 2.5, v + Math.sin(a * .043) * 1.2), z]; })(); }
  effects(dt) { super.effects(dt); if (!this.kt) return; const h = this.bakis(), s = 1 - Math.exp(-dt * (this.auto ? SN.kamHiz || 1.6 : 2.6)), S = this.calm ? 0 : this.shake * .4; this.kt = this.kt.map((a, i) => lerp(a, h[i], s)); this.R.cam = [this.kt[0] + Math.sin(this.t * 71) * S, this.kt[1] + Math.sin(this.t * 57 + 1) * S, this.kt[2]]; if (this.auto && SN.sure && this.t > SN.sure) this.reset(); }
  folk(m, soft, L) {
    for (const h of this.halka) if (h.t > 0) { const R = .8 + h.t * 2.7 * (.5 + h.k * .7), n = 34, z = SN.su + .03, F = rgb(170, 184, 186); m.id = 0; for (let i = 0; i < n; i++) { if (NO.h(i * 3 + (R * 2 | 0), 7) < .25 + h.t * .2) continue; const a = halkaN(n, i), x = h.x + a[0] * R, y = h.y + a[1] * R; if (groundH(x, y) > SN.su - .1) continue; m.quad([x - .15, y - .15, z], [x + .15, y - .15, z], [x + .15, y + .15, z], [x - .15, y + .15, z], F, { n: [0, 0, 1], mat: MAT.GOLGESIZ }); } }
    for (const p of this.kisi) if (!p.gizli) m.at(p.x, p.y, p.z === undefined ? groundH(p.x, p.y) : p.z, p.h || 0, t => (p.f || insan)(t, p.o, p)); if (SN.folk) SN.folk(this, m, soft, L);
  }
  // Kişiyi (x, y) noktasına yürütür; varınca true
  yuru(p, x, y, hiz, dt) { const dx = x - p.x, dy = y - p.y, l = Math.hypot(dx, dy); if (l < hiz * dt + .03) { p.o.adim = 0; return true; } let d = Math.atan2(dy, dx) - (p.h || 0); d = Math.atan2(Math.sin(d), Math.cos(d)); p.h = (p.h || 0) + clamp(d, -7 * dt, 7 * dt); p.x += dx / l * hiz * dt; p.y += dy / l * hiz * dt; p.faz = (p.faz || 0) + hiz * dt * 4.2; p.o.adim = p.ham ? p.faz : Math.sin(p.faz); return false; }
  frame(now) { if (this.auto && SN.agir) this.slow = SN.agir(this) || 1; else this.slow = 1; super.frame(now); }
  resize() { super.resize(); const h = this.R.canvas.height, k = Math.ceil(h / 262); if (h > this.R.canvas.width && this.R.K < k) this.R.resize(k); } // dik ekranda haritanın köşesi görünmesin
  startSound() { super.startSound(); const s = this.sound; if (!s || s.ruzgar) return; const n = s.a.createBufferSource(), f = s.a.createBiquadFilter(), g = s.a.createGain(), l = s.a.createOscillator(), lg = s.a.createGain(); n.buffer = s.buf; n.loop = true; f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = .6; g.gain.value = .06; l.frequency.value = .11; lg.gain.value = .035; l.connect(lg).connect(g.gain); n.connect(f).connect(g).connect(s.out); n.start(); l.start(); s.ruzgar = 1; }
}
