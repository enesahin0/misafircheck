// 3B katı cisim fiziği: küre kümeli çarpışma, ardışık itme çözücü, ışınlı süspansiyon, kalıcı ezilme.
const V = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: a => Math.hypot(a[0], a[1], a[2]), norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
};
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;

class Body {
  constructor(o) {
    this.p = [0, 0, 0]; this.v = [0, 0, 0]; this.w = [0, 0, 0]; this.q = [0, 0, 0, 1]; this.M = [1, 0, 0, 0, 1, 0, 0, 0, 1];
    this.m = 10; this.size = [1, 1, 1]; this.sph = []; this.mu = .5; this.rest = .15; this.pinned = false; this.breakV = 0; this.still = 0; this.asleep = false; this.age = 0;
    Object.assign(this, o); this.im = 1 / this.m; const [a, b, c] = this.size, k = 12 / this.m; this.ii = [k / (b * b + c * c), k / (a * a + c * c), k / (a * a + b * b)];
    this.rad = Math.max(.1, ...this.sph.map(s => Math.hypot(s[0], s[1], s[2]) + s[3])); this.rot();
  }
  yaw(a, pitch = 0) { this.q = [0, Math.sin(pitch / 2) * Math.cos(a / 2), Math.sin(a / 2), Math.cos(a / 2)]; const l = Math.hypot(...this.q); this.q = this.q.map(v => v / l); this.rot(); return this; }
  rot() { const [x, y, z, w] = this.q; this.M = [1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w), 2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w), 2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]; }
  dir(a) { const m = this.M; return [m[0] * a[0] + m[1] * a[1] + m[2] * a[2], m[3] * a[0] + m[4] * a[1] + m[5] * a[2], m[6] * a[0] + m[7] * a[1] + m[8] * a[2]]; }
  inv(a) { const m = this.M; return [m[0] * a[0] + m[3] * a[1] + m[6] * a[2], m[1] * a[0] + m[4] * a[1] + m[7] * a[2], m[2] * a[0] + m[5] * a[1] + m[8] * a[2]]; }
  at(l) { return V.add(this.p, this.dir(l)); }
  velAt(r) { return V.add(this.v, V.cross(this.w, r)); }
  iw(a) { const l = this.inv(a), i = this.ii; return this.dir([l[0] * i[0], l[1] * i[1], l[2] * i[2]]); }
  push(J, r) { if (this.pinned) return; const m = this.im; this.v[0] += J[0] * m; this.v[1] += J[1] * m; this.v[2] += J[2] * m; const d = this.iw(V.cross(r, J)); this.w[0] += d[0]; this.w[1] += d[1]; this.w[2] += d[2]; }
  invMassAt(r, n) { return this.pinned ? 0 : this.im + V.dot(V.cross(this.iw(V.cross(r, n)), r), n); }
  wake() { this.asleep = false; this.still = 0; }
}

class Physics {
  constructor(ground) { this.bodies = []; this.boxes = []; this.posts = []; this.ground = ground; this.onHit = null; this.onBreak = null; this.onPost = null; this.G = 9.81; }
  step(dt) {
    const cs = this.contacts = [];
    for (const b of this.bodies) { b.age += dt; if (b.pinned || b.asleep) continue; b.v[2] -= this.G * dt; if (b.vehicle) this.drive(b, dt); }
    this.collide(cs);
    const say = new Map(), anah = (a, o) => { let m = say.get(a); if (!m) say.set(a, m = new Map()); m.set(o, (m.get(o) || 0) + 1); }; for (const c of cs) anah(c.a, c.b || c.post || c.stat || 0);
    for (const c of cs) { c.pay = Math.pow(say.get(c.a).get(c.b || c.post || c.stat || 0), -.75); this.prep(c, dt); } // dar darbe (direk) derin, geniş darbe sığ ezer
    for (let k = 0; k < 7; k++) for (const c of cs) this.solve(c);
    for (const c of cs) if (c.cap < 1e8 && c.jn > c.cap * .97) this.ez(c, dt);
    for (const b of this.bodies) if (b.ezik) deri(b);
    // Aynı ikilinin temasları tek darbe olarak bildirilir: hasar toplam itmeye bağlıdır.
    if (this.onHit) { const g = new Map(); for (const c of cs) { if (c.jn <= 0) continue; const o = c.floor ? 'zemin' : c.b || c.post || c.stat; let m = g.get(c.a); if (!m) g.set(c.a, m = new Map()); let h = m.get(o); if (!h) m.set(o, h = { ...c, jn: 0, all: [] }); if (!h.all.length || c.jn > h.top) { h.top = c.jn; h.x = c.x; h.n = c.n; } h.jn += c.jn; h.all.push(c); } for (const m of g.values()) for (const h of m.values()) this.onHit(h); }
    for (const b of this.bodies) {
      if (b.pinned || b.asleep) continue;
      const wl = V.len(b.w); if (wl > 14) b.w = V.mul(b.w, 14 / wl);
      for (let i = 0; i < 3; i++) { b.p[i] += b.v[i] * dt; b.w[i] *= 1 - .35 * dt; b.v[i] *= 1 - .02 * dt; }
      const q = b.q, w = b.w, h = dt / 2, [x, y, z, s] = q;
      q[0] += h * (w[0] * s + w[1] * z - w[2] * y); q[1] += h * (w[1] * s + w[2] * x - w[0] * z); q[2] += h * (w[2] * s + w[0] * y - w[1] * x); q[3] -= h * (w[0] * x + w[1] * y + w[2] * z);
      const l = 1 / Math.hypot(q[0], q[1], q[2], q[3]); for (let i = 0; i < 4; i++) q[i] *= l; b.rot();
      if (!b.vehicle) { if (V.len(b.v) < .16 && V.len(b.w) < .3) { b.still += dt; if (b.still > .6) { b.asleep = true; b.v = [0, 0, 0]; b.w = [0, 0, 0]; } } else b.still = 0; }
    }
  }
  collide(cs) {
    const B = this.bodies;
    for (const b of B) { if (b.pinned || b.asleep) continue; b.ws = b.sph.map(s => b.at(s)); const R = b.rad + .1, [px, py] = b.p, KU = this.boxes.filter(s => px + R > s[0] && px - R < s[3] && py + R > s[1] && py - R < s[4]), DI = this.posts.filter(t => Math.abs(t.x - px) < R + t.r && Math.abs(t.y - py) < R + t.r);
      b.ws.forEach((c, i) => { const r = b.sph[i][3];
        const h = this.ground(c[0], c[1]); if (c[2] - r < h) cs.push({ a: b, b: null, si: i, n: [0, 0, 1], x: [c[0], c[1], h], pen: h + r - c[2], mu: b.mu, floor: true });
        for (const s of KU) { // x0 y0 z0 x1 y1 z1
          if (c[0] + r < s[0] || c[0] - r > s[3] || c[1] + r < s[1] || c[1] - r > s[4] || c[2] + r < s[2] || c[2] - r > s[5]) continue;
          const q = [clamp(c[0], s[0], s[3]), clamp(c[1], s[1], s[4]), clamp(c[2], s[2], s[5])]; let d = V.sub(c, q), l = V.len(d), n;
          if (l > 1e-5) { if (l > r) continue; n = V.mul(d, 1 / l); } else { const e = [c[0] - s[0], s[3] - c[0], c[1] - s[1], s[4] - c[1]], k = e.indexOf(Math.min(...e)); n = [[-1, 0, 0], [1, 0, 0], [0, -1, 0], [0, 1, 0]][k]; l = -e[k]; }
          cs.push({ a: b, b: null, si: i, n, x: q, pen: r - l, mu: .35, stat: s });
        }
        for (const t of DI) { const dx = c[0] - t.x, dy = c[1] - t.y, l = Math.hypot(dx, dy); if (l > r + t.r || c[2] - r > t.h || l < 1e-4) continue; const n = [dx / l, dy / l, 0]; cs.push({ a: b, b: null, si: i, n, x: [t.x + n[0] * t.r, t.y + n[1] * t.r, c[2]], pen: r + t.r - l, mu: .4, post: t }); }
      });
    }
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const a = B[i], b = B[j], ai = a.pinned || a.asleep, bi = b.pinned || b.asleep; if (ai && bi || a.ghost === b || b.ghost === a) continue;
      const R = a.rad + b.rad, dx = a.p[0] - b.p[0], dy = a.p[1] - b.p[1], dz = a.p[2] - b.p[2]; if (dx * dx + dy * dy + dz * dz > R * R) continue;
      const wa = ai || !a.ws ? a.ws = a.sph.map(s => a.at(s)) : a.ws, wb = bi || !b.ws ? b.ws = b.sph.map(s => b.at(s)) : b.ws; let hit = false; const found = [];
      for (let k = 0; k < wa.length; k++) for (let l = 0; l < wb.length; l++) {
        const ra = a.sph[k][3], rb = b.sph[l][3], d = V.sub(wa[k], wb[l]), q = d[0] * d[0] + d[1] * d[1] + d[2] * d[2]; if (q > (ra + rb) * (ra + rb) || q < 1e-8) continue;
        const s = Math.sqrt(q), n = V.mul(d, 1 / s); found.push({ a, b, si: k, sj: l, n, x: V.add(wb[l], V.mul(n, rb)), pen: ra + rb - s, mu: .22 }); hit = true;
      }
      if (!hit) continue;
      for (const [s, o] of [[a, b], [b, a]]) if (s.pinned || s.asleep) {
        const sp = V.len(V.sub(o.v, s.v)); if (s.asleep && !s.pinned) s.wake();
        // Sabit eşya yeterli momentumda yerinden kopar ve serbest cisme dönüşür.
        else if (s.pinned && s.breakV < 1e6 && sp * o.m > s.breakV) { s.pinned = false; s.asleep = false; if (this.onBreak) this.onBreak(s, o, sp); }
      }
      if (a.dead || b.dead) continue; found.sort((p, q) => q.pen - p.pen); cs.push(...found.slice(0, 8));
    }
  }
  // Akan temas: durdurulamayan yaklaşma hızı kadar metal ezilir, işi hasara yazılır
  ez(c, dt) {
    const { a, b, n } = c, v = -V.dot(this.rel(c), n), d = Math.min(.16, Math.max(0, v) * dt + Math.max(0, c.pen - .03) * .35); if (d < .0008) return;
    const ya = c.ya, yb = c.yb, pa = ya === Infinity ? 0 : yb === Infinity || !b ? 1 : yb * yb / (ya * ya + yb * yb); // zayıf olan çok ezilir
    if (pa > 0) { ezKure(a, c.si, a.inv(V.mul(n, d * pa))); a.is = (a.is || 0) + c.cap / dt * d * pa; } if (b && pa < 1) { ezKure(b, c.sj, b.inv(V.mul(n, -d * (1 - pa)))); b.is = (b.is || 0) + c.cap / dt * d * (1 - pa); } c.akti = d;
  }
  prep(c, dt) {
    const { a, b, n } = c; c.ra = V.sub(c.x, a.p); c.rb = b ? V.sub(c.x, b.p) : null; c.jn = 0; c.jt = [0, 0, 0];
    c.k = 1 / ((a.invMassAt(c.ra, n) + (b ? b.invMassAt(c.rb, n) : 0)) || 1e9);
    c.ya = akma(a, c.si); c.yb = b ? akma(b, c.sj) : Infinity; c.cap = Math.min(c.ya, c.yb) * dt * (c.floor ? 3 : c.pay);
    const vn = V.dot(this.rel(c), n); c.vn0 = vn; c.bias = Math.min(3, .18 / dt * Math.max(0, c.pen - .015)) + (vn < -1.5 ? -vn * Math.min(a.rest, b ? b.rest : 1) : 0);
  }
  rel(c) { const v = c.a.velAt(c.ra); return c.b ? V.sub(v, c.b.velAt(c.rb)) : v; }
  solve(c) {
    const { a, b, n } = c; let v = this.rel(c); const j0 = c.jn; c.jn = Math.min(c.cap, Math.max(0, j0 + (c.bias - V.dot(v, n)) * c.k)); let J = V.mul(n, c.jn - j0); a.push(J, c.ra); if (b) b.push(V.mul(J, -1), c.rb);
    v = this.rel(c); const t = V.sub(v, V.mul(n, V.dot(v, n))), nt = V.sub(c.jt, V.mul(t, c.k * .8)), l = V.len(nt), mx = c.mu * c.jn, k = l > mx ? mx / (l || 1) : 1, s = V.mul(nt, k); J = V.sub(s, c.jt); c.jt = s; a.push(J, c.ra); if (b) b.push(V.mul(J, -1), c.rb);
  }
  // Işınlı süspansiyon + sürtünme çemberi. Her tekerlek yaylanır, yük aktarır, tutunma bitince kayar.
  drive(b, dt) {
    const c = b.vehicle, up = b.dir([0, 0, 1]), g4 = b.m * this.G / c.wheels.length, k = g4 / c.sag, d = 2 * c.damp * Math.sqrt(k * b.m / c.wheels.length), vf = V.dot(b.v, b.dir([1, 0, 0]));
    c.speed = vf; c.steerNow += clamp(c.steer * c.maxSteer / (1 + Math.abs(vf) * .045) - c.steerNow, -2.6 * dt, 2.6 * dt); c.slip = 0; let on = 0;
    for (const w of c.wheels) {
      w.touch = false; if (w.off) continue; w.spin += vf / w.r * dt;
      const P = b.at([w.x, w.y, w.z]); if (up[2] < .35 || c.yatik) { w.len += (c.rest - w.len) * .1; continue; }
      const gz = this.ground(P[0], P[1]), t = (P[2] - gz) / up[2], comp = c.rest + w.r - t; w.len = clamp(t - w.r, .03, c.rest); if (comp <= 0) continue; on++;
      const r = V.sub(P, b.p), N = clamp(k * comp - d * V.dot(b.velAt(r), up), 0, g4 * 7); const e = .12, nx = (gz - this.ground(P[0] + e, P[1])) / e, ny = (gz - this.ground(P[0], P[1] + e)) / e, n = V.norm([clamp(nx, -.5, .5), clamp(ny, -.5, .5), 1]);
      b.push(V.mul(n, N * dt), r);
      const C = [P[0] - up[0] * t, P[1] - up[1] * t, gz], rc = V.sub(C, b.p); const vC = b.velAt(rc); rc[2] *= .5;
      const st = (w.steer ? c.steerNow : 0) + (w.egri || 0), f0 = b.dir([Math.cos(st), Math.sin(st), 0]), f = V.norm(V.sub(f0, V.mul(n, V.dot(f0, n)))), s = V.cross(n, f), vl = V.dot(vC, f), vs = V.dot(vC, s), m4 = b.m / c.wheels.length;
      const surf = this.grip(P[0], P[1]), lim = surf * c.grip * (b.vur && b.age - b.vurT < .7 ? .3 : 1) * N * dt; let js = -vs * m4 * .55, jl = 0;
      const brake = Math.max(c.brake * 9.5, w.steer ? 0 : c.hand * 11) + (c.throttle === 0 ? .35 : 0) + c.wreck * 3 + (w.kilit || 0) * 7;
      if (!c.stalled) jl += c.throttle * c.power * (c.guc === undefined ? 1 : c.guc) * m4 * dt * clamp(1 - Math.abs(vl) / c.vmax, 0, 1); jl += clamp(-vl * m4 * .8, -brake * m4 * dt, brake * m4 * dt);
      const l = Math.hypot(js, jl); w.slip = 0; if (l > lim) { js *= lim / l; jl *= lim / l; w.slip = Math.min(1, Math.hypot(vs, c.hand || c.brake > .6 ? vl * .4 : 0) / 5); c.slip = Math.max(c.slip, w.slip); }
      b.push([f[0] * jl + s[0] * js, f[1] * jl + s[1] * js, f[2] * jl + s[2] * js], rc); w.touch = true; w.c = C; w.N = N / g4;
    }
    c.grounded = on;
  }
  grip() { return .8; }
}

// ---- Ezilme bölgesi ----
// Her çarpışma küresinin bir akma kuvveti vardır. Temas bu kuvveti aşamaz: aşan hareket durdurulmaz, küreyi
// gövdenin İÇİNE iter. Araba ağaca böylece 0,2-0,3 saniyede gömülür ve ön, gövdenin biçimini alır.
const EZ_SINIR = 1.25;
function akma(b, i) { // küre i'nin o anki dayanımı (N). Ezildikçe sertleşir, sınırda kaskatı olur.
  if (!b.vehicle) return Infinity; const s = b.sph[i], o = b.sph0[i], e = Math.hypot(s[0] - o[0], s[1] - o[1], s[2] - o[2]), L = b.ezSinir || EZ_SINIR; if (e >= L) return Infinity;
  const uc = Math.abs(o[0]) > b.size[0] * .27 ? 1 : 2.1; return b.m * (b.sert || 44) * uc * (1 + 2.6 * Math.pow(e / L, 2)); // kabin, burun ve kuyruktan iki kat sağlam
}
function ezKure(b, i, d) { // d: gövde yerelinde kayma
  const S = b.sph, O = b.sph0, L = b.ezSinir || EZ_SINIR, it = (k, v, q) => { const s = S[k], o = O[k]; for (let j = 0; j < 3; j++) s[j] += v[j] * q; let x = s[0] - o[0], y = s[1] - o[1], z = s[2] - o[2]; const l = Math.hypot(x, y, z), m = Math.abs(o[0]) > b.size[0] * .27 ? L : L * .5; if (l > m) { s[0] = o[0] + x / l * m; s[1] = o[1] + y / l * m; s[2] = o[2] + z / l * m; } };
  it(i, d, 1); for (let k = 0; k < S.length; k++) { if (k === i) continue; const r0 = Math.hypot(O[k][0] - O[i][0], O[k][1] - O[i][1], O[k][2] - O[i][2]); if (r0 > 1.5) continue; it(k, d, .34 * Math.max(0, 1 - r0 / 1.2)); // komşuyu çeker
    const q = V.sub(S[k], S[i]), r = V.len(q) || 1e-4, en = r0 * .52; if (r < en) it(k, V.mul(q, 1 / r), en - r); } // sıkışan sac arkadakini iter
  b.ezik = 1;
}
// Sac, kürelerin kaymasını izler; üstüne kıvrılma eklenir: kaput kabarır, yanlar dışa açılır.
function deri(b) {
  const s = b.shape, S = b.sph, O = b.sph0; if (!s.bag) s.bag = s.o.map(v => { const w = O.map((o, i) => [Math.hypot(v[0] - o[0], (v[1] - o[1]) * 1.1, (v[2] - o[2]) * .6), i]).sort((a, c) => a[0] - c[0]).slice(0, 4).map(([d, i]) => [Math.exp(-d * d * 3.2) + 1e-5, i]), t = w.reduce((a, q) => a + q[0], 0); return w.map(q => [q[0] / t, q[1]]); });
  let on = 0, ar = 0, ya = 0; s.v.forEach((v, n) => { const o = s.o[n]; let x = 0, y = 0, z = 0; for (const [w, i] of s.bag[n]) { x += (S[i][0] - O[i][0]) * w; y += (S[i][1] - O[i][1]) * w; z += (S[i][2] - O[i][2]) * w; }
    const e = Math.hypot(x, y, z), h1 = Math.sin(n * 12.9898) * .5 + .5, h2 = Math.sin(n * 78.233), ust = o[2] > b.dim.kus - .12 ? 1 : 0, k = Math.min(e, .9);
    v[0] = o[0] + x + h2 * k * .16; v[1] = o[1] + y + Math.sign(o[1]) * k * .14 + Math.sin(n * 37.7) * k * .12; v[2] = o[2] + z + (ust ? k * (.42 * h1 - .06) : -k * .08 * h1); });
  O.forEach((o, i) => { const e = Math.hypot(S[i][0] - o[0], S[i][1] - o[1]), h = b.size[0] / 2; if (o[0] > h * .55) on = Math.max(on, e); else if (o[0] < -h * .55) ar = Math.max(ar, e); else ya = Math.max(ya, e); }); b.hasar = { on, ar, ya };
  for (const w of b.vehicle.wheels) { if (w.off) continue; if (!w.p0) w.p0 = [w.x, w.y]; let m = 9, q = 0; O.forEach((o, i) => { const d = Math.hypot(o[0] - w.p0[0], o[1] - w.p0[1]); if (d < m) { m = d; q = i; } }); const ex = (S[q][0] - O[q][0]) * .8, ey = (S[q][1] - O[q][1]) * .8; w.x = w.p0[0] + ex; w.y = w.p0[1] + ey; const e = Math.hypot(ex, ey); w.ez = e; w.egri = clamp(e * .55, 0, .5) * (w.p0[1] > 0 ? -1 : 1) * (ex < 0 ? 1 : -1); w.kilit = clamp((e - .22) * 1.8, 0, 1); }
  b.vehicle.guc = clamp(1.15 - on * .8, 0, 1); b.ezik = 0;
}
