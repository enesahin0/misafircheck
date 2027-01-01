// Oyun döngüsü: trafik, yönetmen, parçacıklar, ışık listesi, girdi.
const KREM = [1.05, .72, .34], KASABA = [.38, .26, .11];
const KIVILCIM = [rgb(255, 176, 56), rgb(236, 118, 24), rgb(255, 238, 190), rgb(255, 150, 40)];
const ORTAM = {
  aksam: { sun: [-.62, .30, .72], sunC: [.05, .05, .06], sky: [.375, .365, .405], gnd: [.19, .18, .21], lamp: 1, roof: 1, tint: [1, 1, 1], amb: .42, doy: 1 },
  safak: { sun: [-.88, .22, .33], sunC: [.95, .52, .30], sky: [.44, .43, .52], gnd: [.26, .23, .27], lamp: .8, roof: .9, tint: [1.04, 1, .98], amb: .6 },
  gunduz: { sun: [-.6, .36, .68], sunC: [.52, .49, .43], sky: [.62, .62, .67], gnd: [.40, .39, .42], lamp: 0, roof: .8, tint: [1, 1, 1], amb: 1 }
};
const QCARP = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]]; // x y z w
class Game {
  constructor(canvas) {
    this.R = new Renderer(canvas); this.scene = new Scene(); if (typeof SN === 'undefined' || !SN.akis) this.R.setGround(paintGround()); this.R.setStatic(this.scene.m); if (this.scene.leaves) this.R.setLeaves(this.scene.leaves); this.toz = KAR; this.gust = 0;
    this.env = JSON.parse(JSON.stringify(ORTAM.aksam)); this.mode = 'aksam'; this.snow = true; this.zoom = 1; this.lambaAcik = 1; this.sertYol = 1; this.keys = {}; this.rnd = rng(42); this.slow = 1; this.sound = null; this.dynA = new Mesh(); this.reset();
  }
  reset() {
    const P = this.phys = new Physics(groundH); P.boxes = this.scene.boxes.concat([[-70, -64, -1, -63, 64, 20], [63, -64, -1, 70, 64, 20], [-64, 60, -1, 64, 66, 20], [-64, -56, -1, 64, -50, 20]]); P.posts = this.scene.posts;
    P.grip = (x, y) => !onRoad(x, y) ? .42 : y > YOL ? .24 : .72; this.t = 0; this.yikik = []; this.parts = []; this.soft = []; this.tracks = []; this.flash = 0; this.shake = 0; this.hold = 0; this.truckAt = 5.5; this.spawnAt = [0, 0]; this.nid = 0; this.peds = []; this.auto = true; this.impact = 0; if (this.groundDirty) { this.R.setGround(paintGround()); this.groundDirty = false; }
    for (const e of ESYA) P.bodies.push(makeProp(...e)); P.onHit = c => this.hit(c); P.onBreak = (b, o, v) => this.broke(b, o, v);
    this.player = this.addCar('dogan', -25, 1, 9); this.addCar('dolmus', 26, -1, 8); this.addCar('sedan', 38, -1, 8); this.addCar('steysin', -40, 1, 8); this.addCar('taksi', 14, -1, 8); this.target = null;
    this.R.cam = [2, 2, 1]; this.camT = [2, 2, 1];
    const c = [[rgb(190, 60, 60), rgb(40, 44, 66)], [rgb(214, 170, 70), rgb(60, 60, 70)], [rgb(80, 130, 150), rgb(50, 40, 40)], [rgb(120, 150, 90), rgb(40, 40, 60)], [rgb(170, 110, 150), rgb(36, 36, 44)], [rgb(200, 200, 206), rgb(70, 50, 40)]];
    [[.6, -8], [-16, 5.6], [18, 5.4], [-8, -5.6], [28, -6], [-1, 5.5]].forEach(([x, y], i) => this.peds.push({ x, y, hx: x, hy: y, c: c[i], a: 0, t: i * 3 + 2, s: 1.2, run: 0, i }));
  }
  addCar(kind, x, dir, speed, o) { const b = makeVehicle(kind, o); b.p = [x, dir > 0 ? -1.8 : 1.8, b.dim.com + groundH(x, 0) + .02]; b.yaw(dir > 0 ? 0 : Math.PI); b.v = [dir * speed, 0, 0]; b.ai = { dir, lane: dir > 0 ? -1.8 : 1.8, cruise: 7.5 + this.rnd() * 2.5 }; b.id = 200 + (this.nid++ % 50); this.phys.bodies.push(b); return b; }
  truck() { if (this.truckAt < 1e8) return; this.hold = 11; this.truckAt = this.t + 3; }
  launchTruck() {
    this.truckAt = 1e9; if (this.phys.bodies.filter(b => b.kind === 'kamyon').length > 2) return; const b = makeVehicle('kamyon'); b.p = [9, 55, b.dim.com + .02]; b.yaw(-Math.PI / 2); b.v = [0, -17, 0]; b.ai = { run: true }; b.id = 200 + (this.nid++ % 50); this.phys.bodies.push(b); this.beep(b, 190, 1.4);
  }
  // ---- yapay sürücü ----
  think(b, dt) {
    const c = b.vehicle, a = b.ai, f = b.dir([1, 0, 0]);
    if (a.run) { const e = b.p[1] > 5 ? (9 - b.p[0]) * .12 : 0, h = Math.atan2(f[1], f[0]) + Math.PI / 2; c.steer = clamp((e - h) * 1.6, -1, 1); c.throttle = b.p[1] > 14 ? clamp((17.5 - c.speed) * .6, 0, 1) : 0; c.brake = b.p[1] < 26 && b.p[1] > 10 ? .3 : b.p[1] < 2 ? .8 : 0; if (b.p[1] < 0 || b.hp < .7 && Math.abs(c.speed) < 3) { b.ai = null; c.wreck = 1; } return; }
    const tx = b.p[0] + a.dir * (5 + Math.abs(c.speed) * .5), ang = Math.atan2(a.lane - b.p[1], tx - b.p[0]); let e = ang - Math.atan2(f[1], f[0]); e = Math.atan2(Math.sin(e), Math.cos(e)); c.steer = clamp(e * 1.7, -1, 1);
    let want = a.cruise, block = false; const stop = g => { want = Math.min(want, Math.sqrt(2 * 2.6 * Math.max(0, g - 1.5))); };
    for (const o of this.phys.bodies) { if (o === b || (o.prop && o.pinned) || o.m < 25) continue; const dx = (o.p[0] - b.p[0]) * a.dir; if (dx < 0 || dx > 32) continue; const of = o.dir([1, 0, 0]), hy = (Math.abs(of[1]) * o.size[0] + Math.abs(of[0]) * o.size[1]) / 2, hx = (Math.abs(of[0]) * o.size[0] + Math.abs(of[1]) * o.size[1]) / 2; if (Math.abs(o.p[1] - a.lane) > hy + b.dim.W / 2 + .15) continue; stop(dx - hx - b.dim.L / 2); if (dx < 12) block = true; }
    const line = a.dir > 0 ? GECIT[0] - 1.2 : GECIT[1] + 1.2, g = (line - b.p[0]) * a.dir - b.dim.L / 2; const busy = this.hold > 0 || this.peds.some(p => p.cross); if (g > -.6 && g < 28 && busy) { stop(g + 1.3); if (g < .6) want = 0; }
    for (const k of KASIS) { const d = (k - b.p[0]) * a.dir; if (d > -3 && d < 9) want = Math.min(want, 4.6); }
    const d = want - c.speed; c.throttle = d > .2 ? clamp(d * .5, 0, 1) : 0; c.brake = d < -.3 ? clamp(-d * .32, .12, 1) : want < .2 ? .5 : 0; a.wait = Math.abs(c.speed) < .4 && block ? (a.wait || 0) + dt : 0; if (a.wait > 6 + this.rnd() * 90) { a.wait = 1; this.beep(b, 380, .35); }
  }
  traffic(dt) {
    const cars = this.phys.bodies.filter(b => b.vehicle);
    [1, -1].forEach((dir, i) => { this.spawnAt[i] -= dt; const x = -dir * 58; if (this.spawnAt[i] > 0 || cars.length > 11) return; if (cars.some(b => Math.abs(b.p[0] - x) < 13 && Math.abs(b.p[1]) < 5)) return; const k = ['taksi', 'sedan', 'lacivert', 'steysin', 'turuncu', 'dolmus', 'dogan', 'kutu', 'hac', 'suv', 'tosbaga', 'pikap', 'panelvan', 'kamyonet', 'murat', 'spor']; this.addCar(k[(this.rnd() * k.length) | 0], x, dir, 7, { no: this.trNo = (this.trNo || 3) + 7 }); this.spawnAt[i] = 3 + this.rnd() * 4; });
    this.phys.bodies = this.phys.bodies.filter(b => { if (b.dead) return false; if (!b.vehicle) return b.age < 60 || b.prop; if (b === this.player) return true; if (b.ai && !b.ai.run && b.p[0] * b.ai.dir > 57) return false; if (b.p[2] < -5) return false; if (!b.ai && !b.fire && (b.idle = (b.idle || 0) + dt) > 30 && !this.onScreen(b.p, 30)) return false; return true; });
  }
  onScreen(p, m = 0) { if (!this.R.snap) return true; m *= KAT; const [x, y] = this.R.screen(p); return x > -m && y > -m && x < this.R.W + m && y < this.R.H + m; }
  // ---- çarpışma sonuçları ----
  // Darbe bir an değil, 0,1-0,3 saniye süren bir olaydır. Aynı ikilinin itmeleri toplanır, eşikler geçildikçe sıra işler:
  // boya kırıntısı, kapak, far camı, ön cam, tampon. Cam ve kırıntı arabanın ÇARPMADAN ÖNCEKİ hızıyla ileri uçar.
  hit(c) {
    if (c.floor && c.jn * c.a.im < .3) return; let ses = 0;
    for (const [b, o, s] of [[c.a, c.b || c.post || c.stat || 0, 1], [c.b, c.a, -1]]) {
      if (!b || b.pinned) continue; const dv = c.jn * b.im; if (dv < .12) continue; const n = V.mul(c.n, s);
      let e = b.vur; if (!e || this.t - e.t > .3) e = b.vur = { dv: 0, k: 0, v0: V.add(b.v, V.mul(n, -dv)) }; const d0 = e.dv, gec = k => d0 < k && e.dv >= k; e.t = this.t; e.dv += dv; if (dv > .5 && Math.abs(n[2]) < .6) b.vurT = b.age;
      if (b.kir && e.dv > b.kir) { b.kir = 0; this.kirildi(b, o, c.x); ses = 2; } if (!b.vehicle) { ses = Math.max(ses, gec(1) && b.m > 40 ? .8 : 0); continue; }
      const l = b.inv(V.sub(c.x, b.p)), h = b.dim.L / 2, agir = o && o.m > 4000, boya = b.dim.paint || b.shape.q[(this.rnd() * 20) | 0].c, kagit = [boya, boya, TON(boya, .6), rgb(44, 44, 50), rgb(196, 200, 206)], r = this.rnd;
      this.impact = Math.max(this.impact, e.dv); if (b.ai && !b.ai.run && gec(.9)) { b.ai = null; b.vehicle.wreck = b === this.player ? 0 : 1; b.vehicle.throttle = 0; }
      if (b.is) { b.hp = Math.max(0, b.hp - b.is / (b.m * 155)); e.k += b.is / (b.m * (agir ? 3.4 : 9)); b.is = 0; } // hasar, ezilmenin harcadığı iştir
      while (e.k > 1) { e.k--; this.sac(c.x, e.v0, kagit, 1, 2.6); if (agir) { this.sac(c.x, e.v0, [rgb(255, 176, 56), rgb(255, 238, 190), rgb(236, 118, 24), rgb(255, 255, 250)], 1, 4.5, 1); } }
      if (gec(1)) { ses = 1; this.sac(c.x, e.v0, kagit, 3, 2); }
      if (b.pan && e.dv > 1.6 && !c.floor) { const k = l[0] > h * .45 ? 'kaput' : l[0] < -h * .45 ? 'bagaj' : l[1] < 0 ? 'sag' : 'sol', P = b.pan[k]; if (!P.acik) { P.acik = 1; P.v += 1.2 + e.dv * .3; } P.h = Math.max(P.h, Math.min(k === 'kaput' ? .5 : .95, .1 + e.dv * .07)); if (gec(13) && k === 'kaput' && !P.yok) { P.yok = 1; this.parca(b, [1.4, 0, .5], [.65, .7, .05], b.dim.paint); } }
      if (gec(2.4) && Math.abs(l[0]) > h * .5) { const on = l[0] > 0, i = l[1] > 0 ? 0 : 1; this.sac(c.x, e.v0, on ? [rgb(250, 248, 236), rgb(236, 240, 240), rgb(255, 196, 92), rgb(214, 226, 232)] : [rgb(206, 44, 38), rgb(150, 40, 36)], 4, 2.2); if (on && b.far[i]) b.far[i] = 0; }
      if (gec(5) && !c.floor && b.dim.L < 7) { b.glass = 1; for (let i = clamp((V.len(e.v0) - 4) * 1.7, 5, 26) | 0; i-- > 0;) { const p = b.at([.45 + r() * .3, (r() - .5) * 1.2, 1.2 - b.dim.com]), k = .45 + r() * .5; this.parts.push({ p, v: [e.v0[0] * k + (r() - .5) * 2.4, e.v0[1] * k + (r() - .5) * 2.4, .6 + r() * 2.2], c: [rgb(238, 244, 246), rgb(206, 218, 224), rgb(170, 190, 200)][r() * 3 | 0], l: 20 + r() * 14, s: .16, d: .35 }); } }
      if (gec(7.5) && Math.abs(l[0]) > h * .5 && b.dim.L < 7) this.parca(b, [Math.sign(l[0]) * (h - .1), 0, -.12], [.1, .62, .12], rgb(74, 76, 84));
      for (const w of b.vehicle.wheels) if (!w.off && w.ez > .62 && !w.sina) { w.sina = 1; if (r() < .45 && b.vehicle.wheels.filter(w => w.off).length < 1) this.dropWheel(b, w, c.x); }
      if (e.dv > 3 && c.post && c.post.tree && !(this.t - c.post.tree.sal < 4)) c.post.tree.sal = this.t, this.shakeTree(c.post.tree, e.v0[0] ** 2 + e.v0[1] ** 2 > 60 ? 9 : 4);
    }
    // sac sürtünmesi: hızlı kayan temas kıvılcım çıkarır
    if (c.a.vehicle && c.jn * c.a.im > .06 && !(c.b && c.b.m < 60)) { const v = this.phys.rel(c), q = V.len(V.sub(v, V.mul(c.n, V.dot(v, c.n)))); if (q > 5 && this.rnd() < .12) this.sac(c.x, V.mul(c.a.v, .8), KIVILCIM, 1, 2, .4); }
    if (ses) { const v = Math.min(9, c.a.vur ? V.len(c.a.vur.v0) * .5 : 2); this.shake = Math.min(1, this.shake + v * .03); this.crash(ses === 2 ? 3 : v * ses, c.x); }
  }
  sac(x, v, C, n, sp, em = 0) { const r = this.rnd; for (let i = 0; i < n && this.parts.length < 1800; i++) { const a = r() * 6.283, k = sp * (.3 + r()), u = .15 + r() * .6; this.parts.push({ p: [x[0], x[1], x[2] + .1], v: [v[0] * u + Math.cos(a) * k, v[1] * u + Math.sin(a) * k, 1 + r() * sp], c: C[(r() * C.length) | 0], l: em ? .35 + r() * .6 : 16 + r() * 16, s: .16, em: em ? 1 : 0, d: .3 }); } }
  // Kırılgan eşya: boyuna üç parçaya ayrılır, parçalar yuvarlanır
  kirildi(b, o, x) {
    if (b.dagil) return b.dagil(this, b, o, x); b.dead = true; const [L, W, H] = b.size, n = b.kirik || 3, C = b.shape.q[0].c, r = this.rnd; for (let i = 0; i < n; i++) { const S = new Shape(), k = L / n / 2 * .94, w = W / 2; S.grid([-k, k], [-1, 1], [0, .35, 1], (x, y, z) => [x + (r() - .5) * .12, y * w * (z > .9 ? .5 : 1), (z - .5) * H + (r() - .5) * .08], (f, i, j) => f === 'on' || f === 'arka' ? TON(C, .74) : TON(C, .94 + r() * .1)); S.o = S.v; const R = Math.min(k, H / 2, .3), q = new Body({ kind: 'parca', shape: S, sph: [[-k + R, 0, -H / 2 + R, R], [k - R, 0, -H / 2 + R, R], [0, 0, H / 2 - R * .8, R * .8]], m: b.m / n, size: [k * 2, W, H], mu: .55, rest: .05, cizgi: b.cizgi, prop: 1 }); const l = [(i - (n - 1) / 2) * L / n, 0, 0]; q.p = b.at(l); q.q = b.q.slice(); q.rot(); q.v = V.add(b.velAt(b.dir(l)), [(r() - .5) * 1.2, (r() - .5) * 1.2, .6 + r()]); q.w = [r() * 5 - 2.5, r() * 5 - 2.5, r() * 4 - 2]; this.phys.bodies.push(q); }
    this.sac(x, o && o.v || [0, 0, 0], [C, TON(C, .7), TON(C, 1.15)], 9, 2.4); this.puff(x, 2, TON(C, 1.05), .5, .4, .4, .8);
  }
  parca(b, l, s, c) { const S = new Shape(); S.box(-s[0], -s[1], -s[2], s[0], s[1], s[2], c); S.o = S.v; const o = new Body({ kind: 'parca', shape: S, sph: [[-s[0] * .7, 0, 0, .15], [s[0] * .7, 0, 0, .15], [0, s[1] * .7, 0, .15], [0, -s[1] * .7, 0, .15]], m: 14, size: [s[0] * 2, s[1] * 2, .2], mu: .4, rest: .2, id: b.id, cizgi: 3 }); o.p = b.at(l); o.q = b.q.slice(); o.rot(); o.v = V.add(V.mul(b.v, .7), [(this.rnd() - .5) * 3, (this.rnd() - .5) * 3, 4.5]); o.w = [this.rnd() * 8 - 4, this.rnd() * 8 - 4, 3]; o.ghost = b; this.phys.bodies.push(o); }
  dropWheel(b, w, x) { w.off = true; const s = new Shape().wheel(0, 0, 0, w.r, .24); s.o = s.v; const o = new Body({ kind: 'teker', shape: s, sph: [[0, 0, 0, w.r]], m: 22, size: [w.r * 2, .3, w.r * 2], mu: .25, rest: .45, id: b.id }); o.p = b.at([w.x, w.y * 1.25, w.z - w.len + .1]); o.q = b.q.slice(); o.rot(); o.v = V.add(V.mul(b.v, 1.1), V.add(V.mul(V.norm(V.sub(o.p, b.p)), 4.5), [0, 0, 3.5])); o.w = b.dir([0, 9, 2]); o.ghost = b; this.phys.bodies.push(o); }
  broke(b, o, v) {
    if (b.kind === 'kardan') { b.dead = true; this.burst([b.p[0], b.p[1], .8], V.mul(o.v, .7), 70, [KAR, shade(KAR, .9), shade(KAR, 1.08)], 4, 1); this.burst([b.p[0], b.p[1], 1.9], V.mul(o.v, .8), 9, [rgb(236, 130, 40), rgb(34, 34, 40), rgb(190, 48, 44)], 3, 1); this.puff(b.p, 9, KAR, 1.2); this.crash(1, b.p, 1); return; }
    if (b.kind === 'direk') { const s = this.rnd() < .5 ? -1 : 1, k = V.norm([-o.v[0] - s * o.v[1] * .5, -o.v[1] + s * o.v[0] * .5, 0]); b.on = 0; b.ark = 1.2; b.dead = true; b.home = b.p.slice(); b.yik = { eks: [-k[1], k[0], 0], q: b.q.slice(), a: .06, h: .7 }; (this.yikik = this.yikik || []).push(b); this.burst([b.p[0], b.p[1], .5], V.mul(o.v, .25), 26, KIVILCIM, 6, .5, 1); this.burst([b.p[0], b.p[1], b.h], [0, 0, 0], 12, [rgb(190, 200, 214), rgb(140, 152, 170)], 1.4, 1); this.crash(.8, b.p); return; }
    if (b.kind === 'lamba') { b.dying = 1.6; this.burst([b.p[0], b.p[1], 4.2], [0, 0, 0], 14, [rgb(255, 226, 150), rgb(255, 180, 80)], 4, .6, 1); } this.burst(b.p, V.mul(o.v, .4), 6, [b.shape.q[0].c, KAR], 3, 1); this.crash(.8, b.p);
  }
  shakeTree(t, dv) { const kar = this.snow, n = Math.min(kar ? 60 : 34, dv * (kar ? 7 : 4)) | 0, r = this.rnd; for (let i = 0; i < n; i++) { const a = r() * 6.28, q = Math.sqrt(r()) * Math.max(1.6, t.r * 1.2); this.parts.push({ p: [t.x + Math.cos(a) * q, t.y + Math.sin(a) * q, lerp(t.h, groundH(t.x, t.y), .25 + r() * .4)], v: [r() - .5, r() - .5, kar ? -r() : -.2], c: kar && r() < .8 ? KAR : [rgb(96, 120, 52), rgb(70, 92, 40), rgb(128, 140, 66)][r() * 3 | 0], l: 9 + r() * 10, s: .16, d: kar ? 2.2 : 5 + r() * 4 }); } }
  burst(x, v, n, cols, sp, l, em = 0) { if (this.parts.length > 1800) return; for (let i = 0; i < n; i++) { const a = this.rnd() * 6.283, u = this.rnd(), k = sp * (.25 + this.rnd()); this.parts.push({ p: [x[0], x[1], x[2] + .05], v: [v[0] * u + Math.cos(a) * k * .7, v[1] * u + Math.sin(a) * k * .7, k * (.35 + this.rnd() * .6)], c: cols[(this.rnd() * cols.length) | 0], l: em ? l * (.6 + this.rnd()) : l * (14 + this.rnd() * 18), s: this.rnd() < (em ? .5 : .4) ? .25 : .12, em, d: .2 }); } }
  puff(x, n, c, s, up = .5, a = .5, life = 1.1) { if (this.soft.length > 420) return; for (let i = 0; i < n; i++) this.soft.push({ k: 0, p: [x[0] + (this.rnd() - .5) * .5, x[1] + (this.rnd() - .5) * .5, Math.max(.15, x[2])], v: [(this.rnd() - .5) * 1.6, (this.rnd() - .5) * 1.6, up * (.6 + this.rnd())], c, s: s * (.6 + this.rnd() * .6), g: .9, a, l: life * (.7 + this.rnd() * .6), m: life * 1.3, r: this.rnd() * 99 }); }
  // ---- adım ----
  step(dt) {
    this.t += dt; if (this.hold > 0) this.hold -= dt; if (this.t > this.truckAt - 4.5 && this.hold <= 0 && this.truckAt < 1e8) this.hold = 11; if (this.t > this.truckAt) this.launchTruck();
    const P = this.phys, pl = this.player.vehicle, k = this.keys; if (!this.auto && !this.yurur) { this.player.ai = null; const u = (k.up ? 1 : 0) - (k.down ? 1 : 0), dead = this.player.hp <= .02; pl.steer = (k.left ? 1 : 0) - (k.right ? 1 : 0); pl.hand = k.hand ? 1 : 0; pl.throttle = 0; pl.brake = 0; pl.wreck = 0; if (!dead && u > 0) { if (pl.speed < -1) pl.brake = 1; else pl.throttle = 1; } if (!dead && u < 0) { if (pl.speed > 1) pl.brake = 1; else pl.throttle = -.6; } }
    for (const b of P.bodies) if (b.ai) this.think(b, dt);
    P.step(dt);
  }
  effects(dt) {
    for (const b of this.phys.bodies) if (b.vehicle && b.yas > 1 && !b.park && !b.soot && b.suT === undefined && b.hp > .5 && this.onScreen(b.p, 10)) { const e = this.egz = this.egz || rng(5), c = b.vehicle; if (e() < dt * (1.2 + Math.abs(c.throttle) * 7)) { const p = b.at([-b.dim.L / 2 - .1, -b.dim.W * .25, -.2]); this.soft.push({ k: 0, t: 0, c: [.33, .32, .34], a: .3, p, v: [b.v[0] * .3 + e() * .3, b.v[1] * .3 + e() * .3, .5 + e() * .3], s: .12, g: .3, l: 1.1, m: 1.1, r: e() * 99 | 0 }); } } // eski motor ince ince tüter
    this.traffic(dt); const e = (this.ortam || ORTAM)[this.mode], E = this.env, f = 1 - Math.exp(-dt * 1.3); for (const k in e) if (Array.isArray(e[k])) E[k] = (E[k] || e[k]).map((v, i) => lerp(v, e[k][i], f)); else E[k] = lerp(E[k] === undefined ? e[k] : E[k], e[k], f); E.sun = V.norm(E.sun);
    this.yikik = (this.yikik || []).filter(b => b.t0 === undefined || this.t - b.t0 < 60); for (const b of this.yikik) { const y = b.yik; if (b.t0 === undefined) b.t0 = this.t; y.h += 3.4 * Math.sin(y.a) * dt; y.a += y.h * dt; if (y.a > 1.53) { y.a = 1.53; if (y.h > .6) { y.h *= -.22; this.puff(b.at([0, 0, b.h * .8]), 2, this.toz, .4, .3, .3, .8); } else y.h = 0; } const s = Math.sin(y.a / 2), e = y.eks, p = [e[0] * s, e[1] * s, 0, Math.cos(y.a / 2)], q = y.q; b.q = QCARP(p, q); b.rot(); b.ark = Math.max(0, b.ark - dt); if (b.ark > 0 && this.rnd() < dt * 20) this.burst([b.p[0], b.p[1], b.p[2] + .2], [0, 0, 0], 3, KIVILCIM, 5, .45, 1); }
    this.shake *= Math.exp(-dt * 5); this.flash *= Math.exp(-dt * 9);
    for (const b of this.phys.bodies) {
      if (b.dying) { b.dying -= dt; b.on = b.dying <= 0 ? 0 : this.rnd() < .5 ? 1 : .15; if (b.dying <= 0) b.dying = 0; }
      if (!b.vehicle) continue; const c = b.vehicle, sp = Math.hypot(b.v[0], b.v[1]);
      for (const w of c.wheels) { if (!w.touch || w.off) { w.last = null; continue; } const road = onRoad(w.c[0], w.c[1]), p = w.c; if (w.last && sp > .6 && (!road || w.slip > .12)) { const L = Math.hypot(p[0] - w.last[0], p[1] - w.last[1]); if (L > .12) { this.track(w.last, p, road ? .13 : .16, road ? [.12, .12, .14, Math.min(.55, w.slip)] : [.40, .41, .47, .42]); w.last = p; } } else if (!w.last || sp > .6) w.last = p;
        if (sp > 3 && this.rnd() < dt * (road ? w.slip * 14 : 9 + w.slip * 22)) this.puff([p[0], p[1], p[2] + .1], 1, shade(this.toz, .95), .3 + w.slip * .3, .7, .5, .8); if (!road && sp > 4 && this.rnd() < dt * 30) this.parts.push({ p: [p[0], p[1], p[2] + .1], v: [b.v[0] * .4 + (this.rnd() - .5) * 2, b.v[1] * .4 + (this.rnd() - .5) * 2, 1 + this.rnd() * 2], c: this.toz, l: 1.2, s: .13, d: .5 }); }
      if (!b.ai || b.hp > .7) { if (this.rnd() < dt * 3 && c.throttle > 0) this.puff(b.at([-b.dim.L / 2 - .1, -.5, -.3]), 1, rgb(170, 172, 182), .35, .4, .28, .8); }
      if (b.pan) { const az = clamp((b.v[2] - (b.vz || 0)) / dt, -30, 30); b.vz = b.v[2]; for (const k in b.pan) { const P = b.pan[k]; if (!P.acik && P.a < .01) continue; P.v += ((P.acik ? P.h : 0) - P.a) * 70 * dt - P.v * 7 * dt - az * .05 * dt; P.a = clamp(P.a + P.v * dt, 0, k === 'kaput' && P.h < .55 ? .75 : 1.35); } }
      if (c.wreck && b.hp > .15 && !b.sinyal && (b.kazaT = (b.kazaT || 0) + dt) > 1.6) b.sinyal = 3;
      if (!b.patladi && (b.hp < .5 || b.hasar && b.hasar.on > .45)) { const eng = b.at([b.dim.L / 2 - .7, 0, .5]); b.heat += dt * (b.hp < .32 ? 1 : 0); if (b.heat > 3.2 && b.fire < 1) b.fire = Math.min(1, b.fire + dt * .35); if (b.heat > 46) b.fire = Math.max(0, b.fire - dt * .6); b.soot = Math.min(.8, b.soot + b.fire * dt * .06);
        b.buhar = (b.buhar || 0) + dt; if (b.buhar > 1.1) this.burn(eng, b.fire, dt, 1.55, Math.min(1, .3 + (b.buhar - 1.1) * .35)); }
    }
    for (const c of this.scene.chimneys) if (this.rnd() < dt * 5) this.soft.push({ k: 0, t: 0, p: c.slice(), v: [.45, -.35, .9], s: .2, g: .17, l: 4, m: 4, r: this.rnd() * 99 | 0 });
    for (const p of this.parts) { p.l -= dt; if (p.rest) continue; p.v[2] -= 9.8 * dt; const q = Math.exp(-dt * p.d); for (let i = 0; i < 3; i++) { p.v[i] *= q; p.p[i] += p.v[i] * dt; } const h = groundH(p.p[0], p.p[1]) + .05; if (p.p[2] < h) { p.p[2] = h; p.v[2] *= -.32; p.v[0] *= .55; p.v[1] *= .55; if (Math.hypot(...p.v) < .4) p.rest = 1; } }
    this.parts = this.parts.filter(p => p.l > 0); for (const p of this.soft) { p.l -= dt; for (let i = 0; i < 3; i++) p.p[i] += p.v[i] * dt; p.v[2] *= Math.exp(-dt * .35); p.s = Math.max(.08, p.s + p.g * dt); } this.soft = this.soft.filter(p => p.l > 0);
    if (this.etki && this.etki.length) { for (const e of this.etki) e.adim(dt); this.etki = this.etki.filter(e => !e.bitti); }
    this.people(dt); this.beeps = 0;
    const p = this.player, tgt = this.auto ? [3, 1.5, 1] : [p.p[0] + p.v[0] * .45, p.p[1] + p.v[1] * .45, 1]; const s = 1 - Math.exp(-dt * (this.auto ? 1 : 2.6)); for (let i = 0; i < 3; i++) this.camT[i] = lerp(this.camT[i], tgt[i], s); const S = this.calm ? 0 : this.shake * .45; this.R.cam = [this.camT[0] + Math.sin(this.t * 71) * S, this.camT[1] + Math.sin(this.t * 57 + 1) * S, this.camT[2]]; if (this.sound) this.sound.adim(dt);
  }
  // Yanma: önce beyaz buhar, tutuşunca 1-2 piksellik közler ve rüzgâr altında siyah damarlı tek kütle duman.
  burn(x, fire, dt, size, thick) {
    if (fire > .05) { this.atT = this.t; this.atX = x; this.atK = Math.min(.9, fire * .5 + size * .25); }
    const r = this.rnd; if (fire > .04) for (let n = dt * 130 * size * (.4 + fire); n > r(); n--) { const a = (r() + r() - 1) * .8 * size, c = 1 - Math.abs(a) / size; this.soft.push({ k: 1, p: V.add(x, [a * .7 + .1, -a * .7, r() * .25]), v: [.15, -.15, (.8 + r() * 1.9) * (.4 + c) * Math.sqrt(size)], s: r() < .35 ? .24 : .13, g: 0, l: .16 + r() * .3 * (.5 + c), m: .46, h: c + r() * .5, r: 0 }); }
    if (thick && r() < dt * (7 + fire * 13) * thick) { const lee = fire > .15 && r() < .5; this.soft.push({ k: 0, t: fire > .15 ? (lee ? 2 : 1) : 0, p: V.add(x, lee ? [.28 * size, -.28 * size, .5] : [(r() - .7) * .5 * size, (.7 - r()) * .5 * size, .5]), v: [(lee ? .5 : .12 + r() * .2), (lee ? -.45 : -.05 - r() * .1), 2.6 + fire * 2.1], s: (lee ? .3 : .34) * size, g: (lee ? .24 : .36) * size, l: 3.6 + fire * 2.4, m: 3.6 + fire * 2.4, r: r() * 99 | 0 }); }
  }
  people(dt) {
    for (const p of this.peds) {
      p.cross = Math.abs(p.y) < 3.9 && p.x > GECIT[0] - .5 && p.x < GECIT[1] + .5; let danger = null; for (const b of this.phys.bodies) if (b.vehicle || b.m > 100 && !b.pinned) { const dx = p.x - b.p[0], dy = p.y - b.p[1], v = Math.hypot(b.v[0], b.v[1]); if (v < 2.5) continue; const u = (dx * b.v[0] + dy * b.v[1]) / v, s = (dx * -b.v[1] + dy * b.v[0]) / v; if (u > -2 && u < 5 + v * .9 && Math.abs(s) < 2.8 && !(b.ai && !b.ai.run && Math.abs(p.y) > 3.9)) danger = [-b.v[1] / v * (Math.sign(s) || 1), b.v[0] / v * (Math.sign(s) || 1)]; }
      if (danger) { p.run = .7; p.d = danger; } let vx = 0, vy = 0, sp = p.s;
      if (p.run > 0) { p.run -= dt; vx = p.d[0]; vy = p.d[1]; sp = 5.6; } else if ((p.t -= dt) < 0) { if (!p.to) { if (p.i % 3 === 0) p.to = Math.abs(p.x) > 6 || this.hold <= 0 && this.rnd() < .6 ? [clamp(p.x, -1, 1.6) , p.y > 0 ? 5.4 : -5.4] : [p.x, p.y > 0 ? -5.6 : 5.4]; else p.to = [p.hx + (this.rnd() - .5) * 9, p.hy]; } const dx = p.to[0] - p.x, dy = p.to[1] - p.y, l = Math.hypot(dx, dy); if (l < .2) { p.to = null; p.t = 1 + this.rnd() * 5; } else { vx = dx / l; vy = dy / l; } }
      if (this.hold > 8 && p.i === 0 && p.y < -4) { p.t = -1; p.to = [.6, 5.5]; }
      const nx = p.x + vx * sp * dt, ny = p.y + vy * sp * dt; if (!this.scene.boxes.some(b => nx > b[0] - .3 && nx < b[3] + .3 && ny > b[1] - .3 && ny < b[4] + .3)) { p.x = nx; p.y = ny; } else p.to = null; p.mv = Math.hypot(vx, vy) * sp; p.a += p.mv * dt * 5; if (p.mv) p.h = Math.atan2(vy, vx);
    }
  }
  track(a, b, w, c) { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l * w, ny = dx / l * w; const v = (x, y) => this.tracks.push(x, y, 0, ...c, 0, 0, 0); v(a[0] + nx, a[1] + ny); v(b[0] + nx, b[1] + ny); v(b[0] - nx, b[1] - ny); v(a[0] + nx, a[1] + ny); v(b[0] - nx, b[1] - ny); v(a[0] - nx, a[1] - ny); this.groundDirty = true; }
  // ---- çizim listesi ----
  emit(b) {
    const m = this.dynA, W = b.shape.v.map(v => b.at(v)), c = b.vehicle; m.id = b.cizgi !== undefined ? b.cizgi : b.vehicle ? b.id : b.kind === 'lamba' ? 101 : b.kind === 'direk' ? 6 : b.kind === 'teker' ? 199 : 130;
    const day = this.env.lamp, isikli = b.kind === 'direk' && b.on > 0 && day > .1; // yanan lamba kendi havuzunu gölgelemez
    for (const q of b.shape.q) { const p = q.i.map(i => W[i]); let e = q.emis || 0, col = q.c; const t = q.tag;
      if (t === 'farL') e = b.far[0] && b.lights ? 1 : 0; else if (t === 'farR') e = b.far[1] && b.lights ? 1 : 0; else if (t === 'stop') e = !b.park && (c.brake > .05 || c.hand || c.wreck) ? 1 : .38 * (b.olu ? .1 : 1); else if ((t === 'cam' || t === 'yansi') && b.glass) col = rgb(26, 30, 38); else if (t === 'yansi') col = V.add(V.mul(CAM, day), V.mul([.70, .74, .76], 1 - day)); else if (t === 'tabela') e = b.hp > .4 && !b.sonuk ? .8 : 0; else if (t === 'ic' && b.icKapali) col = V.add(V.mul(CAM, .88), V.mul(col, .12)); else if (t === 'ic') { e = b.hp > .3 ? .15 + day * .7 : 0; if (b.icR) { e *= b.icR[3]; col = [col[0] * b.icR[0], col[1] * b.icR[1], col[2] * b.icR[2]]; } } else if (t === 'lamba') { e = b.on * day; if (!b.on) col = rgb(66, 70, 80); } else if (t === 'ikaz') e = b.pinned ? (Math.sin(this.t * 4 + b.p[1]) > 0 ? 1 : .15) * Math.max(.4, day) : 0;
      if (b.soot) col = shade(col, 1 - b.soot * .8); if (q.pan && b.pan && (b.pan[q.pan].a > .03 || b.pan[q.pan].yok)) { // açık parça: altındaki boşluk koyu, kapak menteşede döner
        const P = b.pan[q.pan], M = b.dim.mentese, kap = q.pan === 'sag' || q.pan === 'sol'; if (kap) { m.quad(p[0], p[1], p[2], p[3], rgb(20, 20, 30)); continue; }
        const L = q.i.map(i => b.shape.v[i]), hx = M[q.pan], hz = .92 - b.dim.com, s = q.pan === 'kaput' ? 1 : -1, A = Math.sin(P.a), C = Math.cos(P.a), B = L.map(v => b.at([v[0], v[1], v[2] - .22])); m.quad(B[0], B[1], B[2], B[3], rgb(26, 26, 34)); if (q.pan === 'kaput') { const e = b.at([1.3, 0, .28]), u = b.dir([.3, 0, 0]), w = b.dir([0, .35, 0]); m.quad(V.sub(V.sub(e, u), w), V.sub(V.add(e, u), w), V.add(V.add(e, u), w), V.add(V.sub(e, u), w), rgb(96, 92, 92)); }
        if (P.yok) continue; const D = L.map(v => { const dx = Math.abs(v[0] - hx), dz = v[2] - hz; return b.at([hx + s * (dx * C - dz * A), v[1], hz + dx * A + dz * C]); }); m.quad(D[0], D[1], D[2], D[3], col, q.uv && !(b.soot > .5) ? { uv: q.uv, mat: q.mat } : undefined); continue; }
      m.quad(p[0], p[1], p[2], p[3], col, q.uv ? b.soot > .5 ? undefined : q : { emis: e, mat: isikli ? MAT.GOLGESIZ : q.mat || 0 }); }
    if (b.pan) for (const [k, s] of [['sag', -1], ['sol', 1]]) { const P = b.pan[k]; if (P.a <= .03 || P.yok) continue; const hx = b.dim.mentese.kapi, y = s * b.dim.W / 2, c = b.dim.com, G = (t, z) => b.at([hx - Math.cos(P.a) * t, y + s * Math.sin(P.a) * t, z - c]); m.quad(G(0, .32), G(.95, .32), G(.95, .9), G(0, .9), b.dim.paint); m.quad(G(.25, .9), G(.95, .9), G(.8, 1.32), G(.45, 1.32), CAM); }
    if (c) for (const w of c.wheels) { if (w.off) continue; const N = 8, s = w.steer ? c.steerNow : 0, cs = Math.cos(s), sn = Math.sin(s), z = w.z - w.len, wd = w.r > .45 ? .17 : .12; const pt = (a, y) => { const u = Math.cos(a) * w.r, v = Math.sin(a) * w.r; return b.at([w.x + u * cs - y * sn, w.y + u * sn + y * cs, z + v]); }; const dk = rgb(26, 26, 30), hb = rgb(116, 118, 124), o = w.y > 0 ? 1 : -1; for (let i = 0; i < N; i++) { const a = i / N * 6.2832, d = (i + 1) / N * 6.2832; m.quad(pt(a, -wd), pt(d, -wd), pt(d, wd), pt(a, wd), dk); const e = pt(0, o * wd), g = b.at([w.x - o * wd * sn, w.y + o * wd * cs, z]); m.quad(g, pt(a, o * wd), pt(d, o * wd), g, ((i + Math.floor(w.spin * 1.27)) & 3) === 0 && !b.dim.jant ? hb : dk); if (b.dim.jant) { const j = (a, k) => { const u = Math.cos(a) * w.r * k, v = Math.sin(a) * w.r * k, y = o * (wd + .012); return b.at([w.x + u * cs - y * sn, w.y + u * sn + y * cs, z + v]); }; m.quad(j(0, 0), j(a, .62), j(d, .62), j(0, 0), ((i + Math.floor(w.spin * 1.27)) & 3) === 0 ? (b.dim.jant > 1 ? rgb(92, 62, 44) : rgb(112, 114, 122)) : b.dim.jant > 1 ? rgb(146, 134, 112) : rgb(196, 200, 208), { n: b.dir([-o * sn, o * cs, 0]) }); } } }
  }
  render() {
    const R = this.R, m = this.dynA, ppm = R.ppm, L = [], soft = [], parts = [], E = this.env; m.a.length = 0; m.id = 100;
    for (const p of this.peds) { const z = groundH(p.x, p.y), s = Math.sin(p.a) * .16 * (p.mv ? 1 : 0), hx = Math.cos(p.h || 0), hy = Math.sin(p.h || 0), bob = Math.abs(s) * .3; const bx = (x, y, r, a, b, c) => m.box(x - r, y - r, z + a, x + r, y + r, z + b, c); bx(p.x + hx * s - hy * .1, p.y + hy * s + hx * .1, .1, 0, .75, p.c[1]); bx(p.x - hx * s + hy * .1, p.y - hy * s - hx * .1, .1, 0, .75, p.c[1]); bx(p.x, p.y, .24, .7 + bob, 1.36 + bob, p.c[0]); bx(p.x, p.y, .16, 1.36 + bob, 1.62 + bob, rgb(222, 178, 146)); bx(p.x, p.y, .18, 1.6 + bob, 1.8 + bob, p.c[1]); }
    if (this.folk) this.folk(m, soft, L);
    const halo = (p, r, c, a) => soft.push(...p, ...c, a, Math.round(r * ppm) | 1, 2, 0);
    for (const l of this.scene.lights) L.push({ ...l, c: V.mul(l.c, E.lamp) }); for (const h of this.scene.halos) halo([h[0], h[1], h[2]], h[3], [1, .8, .5], h[4] * E.lamp);
    for (const b of this.yikik || []) { this.emit(b); if (b.ark > 0) L.push({ p: V.add(b.p, V.add(V.mul(this.R.away, -.6), [0, 0, 1.3])), c: V.mul([.9, 1.25, 1.7], b.ark * (.4 + this.rnd())), r: 6, near: 1.3 }); }
    for (const b of this.phys.bodies) {
      if (b.vehicle ? this.onScreen(b.p, 60) : this.onScreen(b.p, 40)) this.emit(b); const lit = Math.max(.22, E.lamp);
      if (b.kind === 'direk' && b.on > 0 && E.lamp > .02) { const k = b.on * E.lamp, u = this.lambaRenk || KASABA, one = V.mul(this.R.away, -.55); L.push({ p: V.add(b.at([0, 0, b.h - .9]), one), d: V.norm(V.add(b.dir([0, -.5, 0]), [0, 0, -1])), o: this.lambaAcik ? -.5 : .10, i: this.lambaAcik ? .2 : .34, c: V.mul(u, k), r: b.h * (this.lambaAcik ? 2.8 : 3.1), near: 1.1 }); halo(V.add(b.at([0, 0, b.h - .2]), one), 3, [1, .62, .26], .6 * k); }
      if (b.kind === 'lamba' && b.on > 0 && E.lamp > .02) { const p = b.at([0, 0, 2.2]), f = b.p[0] === 13.4 && Math.sin(this.t * 23) + Math.sin(this.t * 7.3) > 1.2 ? .4 : 1, k = b.on * f * E.lamp; L.push({ p, c: [1.5 * k, 1.12 * k, .68 * k], r: 11.5, near: .7 }); halo(V.add(p, this.R.front(.66)), 2.4, [1, .72, .38], .55 * k); }
      if (!b.vehicle) continue; const c = b.vehicle, n = b.far[0] + b.far[1], h = b.dim.L / 2, z = b.m > 5000 ? -.25 : b.m > 2000 ? -.1 : .1;
      if (b.lights && n) { const y = (b.far[0] - b.far[1]) * b.dim.W * .36, p = b.at([h - 1.2, y, z]), d = V.norm(b.dir([1, 0, -.13])); L.push({ p, d, o: .865, i: .905, c: V.mul([1.15, .84, .20], (n === 2 ? 1 : .6) * lit * (E.far || 1)), r: 19, near: 1.6 }); for (const s of [1, -1]) if (b.far[s > 0 ? 0 : 1] && d[0] + d[1] < .5) halo(b.at([h + .2, s * b.dim.W * .36, z]), 1.5, [1, .92, .7], .5 * lit); }
      if (b.lights) { const br = !b.park && (c.brake > .05 || c.hand || c.wreck); L.push({ p: b.at([-h - .05, 0, .12]), d: b.dir([-1, 0, -.35]), o: -.1, i: .55, c: V.mul([2.7, -.05, -.42], (br ? 1 : .45) * Math.max(E.lamp < .3 ? .16 : .3, lit * (E.lamp < .3 ? .6 : 1))), r: br ? lerp(3, 4.6, E.lamp) : 1.5, near: .3 });
        if (b.geri || c.speed < -.4 && c.throttle < 0) { L.push({ p: b.at([-h - .5, 0, .1]), d: b.dir([-1, 0, -.1]), o: .35, i: .8, c: V.mul([1.05, .9, .55], Math.max(.4, lit)), r: 4.2, near: .3 }); }
        if (b.sinyal && Math.sin(this.t * 8.5) > -.1) for (const s of [-1, 1]) if (b.sinyal === 3 || b.sinyal === (s > 0 ? 1 : 2)) for (const e of [-1, 1]) L.push({ p: b.at([e * (h + .35), s * b.dim.W * .42, .55]), c: V.mul([1.35, .62, -.34], E.lamp < .3 ? .2 : Math.max(.45, lit)), r: E.lamp < .3 ? 1.7 : 2.7, near: .5 }); }
      if (b.fire > .05) { const f = b.fire * (.75 + .25 * Math.sin(this.t * 19) * Math.sin(this.t * 31 + 1) + .15 * this.rnd()); L.push({ p: b.at([h - .7, 0, 1.6]), c: V.mul([1.5, .86, .36], f * lerp(.3, 1, E.lamp)), r: 11, near: 1 }); halo(b.at([h - .7, 0, 1]), 3, [1, .5, .2], .16 * f); }
    }
    if (this.ekIsik) this.ekIsik(L, halo); // film ışıkçısının elle koyduğu ışıklar
    const fires = this.phys.bodies.filter(b => b.fire > .1).concat(this.scene.fires || []), etki = this.etki || []; for (const e of etki) { e.ciz(this, m, L, soft, halo); if (e.havuz) fires.push(...e.havuz); }
    for (const p of this.parts) parts.push(...p.p, ...p.c, p.em ? 1 : 0, Math.max(1, Math.round(p.s * ppm)), 0, 0);
    // Düz tonlar: yaş basamaklı, duman kütlesi tek leke gibi birleşir. Açık tonlar önce, siyah damar en üstte.
    const DUMAN = [[[178, 184, 194], [166, 171, 181], [150, 154, 162], [138, 140, 146]], [[98, 95, 94], [112, 110, 111], [126, 125, 127], [138, 138, 141]], [[38, 37, 33], [50, 48, 42], [62, 60, 54], [92, 90, 86]]], ALEV = [[255, 238, 204], [252, 206, 98], [252, 160, 48], [252, 110, 28], [204, 60, 44], [132, 34, 24]];
    this.soft.sort((a, b) => (a.k * 9 + (a.t || 0)) - (b.k * 9 + (b.t || 0)));
    for (const p of this.soft) { const age = 1 - p.l / p.m; let c, a = 1; if (p.k === 1) c = ALEV[clamp(Math.floor(age * 3.4 + 2.6 - p.h * 1.9 + this.rnd() * .8), 0, 5)].map(v => v / 255); else { a = p.c ? p.a * (age > .75 ? .35 : age > .45 ? .7 : 1) : age > .88 ? .25 : age > .72 ? .55 : .93; c = p.c || DUMAN[p.t][Math.min(3, age * 4.4 | 0)].map(v => v / 255); const k = E.amb; let r = 0; for (const f of fires) { const q = V.sub(p.p, f.p), d = q[0] * q[0] + q[1] * q[1] + q[2] * q[2]; r += f.fire * .55 / (1 + d * .3 / (f.guc || 1)); } r = Math.min(r, .85); c = [Math.min(1, c[0] * (k + r)), Math.min(1, c[1] * (k + r * .66)), Math.min(1, c[2] * (k + r * .4))]; } soft.push(...p.p, ...c, a, Math.max(1, Math.round((p.k ? p.s : p.s * 2) * ppm)), p.k, p.r); }
    for (const e of etki) if (e.ust) e.ust(this, soft);
    R.frame({ yap: SN.yaprak, sal: SN.sallan, t: this.t, dyn: m.a, parts, soft, lights: L, tracks: this.tracks, snow: this.snow > 1 ? this.snow : this.snow ? 1000 : this.dokul ? this.dokul * (this.kutu ? 1.9 : 1) | 0 : 0, ust: !this.acikCati, buz: this.buz, yagmur: this.yagis || 0, karIz: this.karIz, karDol: this.karDol, esyaKar: this.esyaKar, don: this.donuk, onu: this.onu, gom: this.gom, ruzI: this.ruzI, islak: this.islak || 0, gust: this.gust, akinti: this.akinti, kure: this.kure, leaves: this.yaprak, mevsim: this.mevsim, ortu: this.ortu, tane: this.snow ? this.tane : this.dokul ? 1 : this.tane, karRuz: this.karRuz, karIri: this.karIri, karPar: this.karPar, kutu: this.kutu, env: E, ic: this.icK, flash: this.calm ? 0 : this.flash }); this.tracks = []; if (this.karIz) this.karIz = []; this.karDol = 0;
  }
  resize() {
    const c = this.R.canvas, d = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(1, Math.round(c.clientWidth * d)), h = Math.max(1, Math.round(c.clientHeight * d)); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    // PPM hiç değişmez; yakınlaşma yalnız büyütme katını artırır, piksel boyu tam sayı kalır. Görüş en çok yüzde 16 genişler, haritanın köşesi görünmez
    const k = Math.max(1, Math.ceil(Math.sqrt(w * h) / (235 * KAT) * this.zoom / 1.16)); this.R.resize(k);
  }
  advance(sec) { const n = Math.round(sec * 60); for (let i = 0; i < n; i++) { this.step(1 / 120); this.step(1 / 120); this.effects(1 / 60); } }
  frame(now) {
    const dt = Math.min(.05, (now - (this.last || now)) / 1000) * this.slow; this.last = now; this.acc = (this.acc || 0) + dt; let n = 0; while (this.acc > 1 / 120 && n++ < 7) { this.step(1 / 120); this.acc -= 1 / 120; } if (n > 7) this.acc = 0; if (dt > 0) this.effects(dt); this.resize(); this.render();
  }
  // ---- ses: motor/ses.js, hepsi gerçek kayıt ----
  sesler(S) { S.ort('ruzgar', .32); S.ort('kalabalik', .05); }
}
