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
    for (const c of cs) this.prep(c, dt);
    for (let k = 0; k < 7; k++) for (const c of cs) this.solve(c);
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
    for (const b of B) { if (b.pinned || b.asleep) continue; b.ws = b.sph.map(s => b.at(s));
      b.ws.forEach((c, i) => { const r = b.sph[i][3];
        const h = this.ground(c[0], c[1]); if (c[2] - r < h) cs.push({ a: b, b: null, si: i, n: [0, 0, 1], x: [c[0], c[1], h], pen: h + r - c[2], mu: b.mu, floor: true });
        for (const s of this.boxes) { // x0 y0 z0 x1 y1 z1
          if (c[0] + r < s[0] || c[0] - r > s[3] || c[1] + r < s[1] || c[1] - r > s[4] || c[2] + r < s[2] || c[2] - r > s[5]) continue;
          const q = [clamp(c[0], s[0], s[3]), clamp(c[1], s[1], s[4]), clamp(c[2], s[2], s[5])]; let d = V.sub(c, q), l = V.len(d), n;
          if (l > 1e-5) { if (l > r) continue; n = V.mul(d, 1 / l); } else { const e = [c[0] - s[0], s[3] - c[0], c[1] - s[1], s[4] - c[1]], k = e.indexOf(Math.min(...e)); n = [[-1, 0, 0], [1, 0, 0], [0, -1, 0], [0, 1, 0]][k]; l = -e[k]; }
          cs.push({ a: b, b: null, si: i, n, x: q, pen: r - l, mu: .35, stat: s });
        }
        for (const t of this.posts) { const dx = c[0] - t.x, dy = c[1] - t.y, l = Math.hypot(dx, dy); if (l > r + t.r || c[2] - r > t.h || l < 1e-4) continue; const n = [dx / l, dy / l, 0]; cs.push({ a: b, b: null, si: i, n, x: [t.x + n[0] * t.r, t.y + n[1] * t.r, c[2]], pen: r + t.r - l, mu: .4, post: t }); }
      });
    }
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const a = B[i], b = B[j], ai = a.pinned || a.asleep, bi = b.pinned || b.asleep; if (ai && bi || a.ghost === b || b.ghost === a) continue;
      const R = a.rad + b.rad, dx = a.p[0] - b.p[0], dy = a.p[1] - b.p[1], dz = a.p[2] - b.p[2]; if (dx * dx + dy * dy + dz * dz > R * R) continue;
      const wa = ai || !a.ws ? a.ws = a.sph.map(s => a.at(s)) : a.ws, wb = bi || !b.ws ? b.ws = b.sph.map(s => b.at(s)) : b.ws; let hit = false; const found = [];
      for (let k = 0; k < wa.length; k++) for (let l = 0; l < wb.length; l++) {
        const ra = a.sph[k][3], rb = b.sph[l][3], d = V.sub(wa[k], wb[l]), q = d[0] * d[0] + d[1] * d[1] + d[2] * d[2]; if (q > (ra + rb) * (ra + rb) || q < 1e-8) continue;
        const s = Math.sqrt(q), n = V.mul(d, 1 / s); found.push({ a, b, si: k, sj: l, n, x: V.add(wb[l], V.mul(n, rb)), pen: ra + rb - s, mu: .35 }); hit = true;
      }
      if (!hit) continue;
      for (const [s, o] of [[a, b], [b, a]]) if (s.pinned || s.asleep) {
        const sp = V.len(V.sub(o.v, s.v)); if (s.asleep && !s.pinned) s.wake();
        // Sabit eşya yeterli momentumda yerinden kopar ve serbest cisme dönüşür.
        else if (s.pinned && s.breakV < 1e6 && sp * o.m > s.breakV) { s.pinned = false; s.asleep = false; if (this.onBreak) this.onBreak(s, o, sp); }
      }
      if (a.dead || b.dead) continue; found.sort((p, q) => q.pen - p.pen); cs.push(...found.slice(0, 6));
    }
  }
  prep(c, dt) {
    const { a, b, n } = c; c.ra = V.sub(c.x, a.p); c.rb = b ? V.sub(c.x, b.p) : null; c.jn = 0; c.jt = [0, 0, 0];
    c.k = 1 / ((a.invMassAt(c.ra, n) + (b ? b.invMassAt(c.rb, n) : 0)) || 1e9);
    const vn = V.dot(this.rel(c), n); c.vn0 = vn; c.bias = Math.min(3, .18 / dt * Math.max(0, c.pen - .015)) + (vn < -1.5 ? -vn * Math.min(a.rest, b ? b.rest : 1) : 0);
  }
  rel(c) { const v = c.a.velAt(c.ra); return c.b ? V.sub(v, c.b.velAt(c.rb)) : v; }
  solve(c) {
    const { a, b, n } = c; let v = this.rel(c); const j0 = c.jn; c.jn = Math.max(0, j0 + (c.bias - V.dot(v, n)) * c.k); let J = V.mul(n, c.jn - j0); a.push(J, c.ra); if (b) b.push(V.mul(J, -1), c.rb);
    v = this.rel(c); const t = V.sub(v, V.mul(n, V.dot(v, n))), nt = V.sub(c.jt, V.mul(t, c.k * .8)), l = V.len(nt), mx = c.mu * c.jn, k = l > mx ? mx / (l || 1) : 1, s = V.mul(nt, k); J = V.sub(s, c.jt); c.jt = s; a.push(J, c.ra); if (b) b.push(V.mul(J, -1), c.rb);
  }
  // Işınlı süspansiyon + sürtünme çemberi. Her tekerlek yaylanır, yük aktarır, tutunma bitince kayar.
  drive(b, dt) {
    const c = b.vehicle, up = b.dir([0, 0, 1]), g4 = b.m * this.G / c.wheels.length, k = g4 / c.sag, d = 2 * c.damp * Math.sqrt(k * b.m / c.wheels.length), vf = V.dot(b.v, b.dir([1, 0, 0]));
    c.speed = vf; c.steerNow += clamp(c.steer * c.maxSteer / (1 + Math.abs(vf) * .045) - c.steerNow, -2.6 * dt, 2.6 * dt); c.slip = 0; let on = 0;
    for (const w of c.wheels) {
      w.touch = false; if (w.off) continue; w.spin += vf / w.r * dt;
      const P = b.at([w.x, w.y, w.z]); if (up[2] < .35) { w.len += (c.rest - w.len) * .1; continue; }
      const gz = this.ground(P[0], P[1]), t = (P[2] - gz) / up[2], comp = c.rest + w.r - t; w.len = clamp(t - w.r, .03, c.rest); if (comp <= 0) continue; on++;
      const r = V.sub(P, b.p), N = clamp(k * comp - d * V.dot(b.velAt(r), up), 0, g4 * 7); const e = .12, nx = (gz - this.ground(P[0] + e, P[1])) / e, ny = (gz - this.ground(P[0], P[1] + e)) / e, n = V.norm([clamp(nx, -.5, .5), clamp(ny, -.5, .5), 1]);
      b.push(V.mul(n, N * dt), r);
      const C = [P[0] - up[0] * t, P[1] - up[1] * t, gz], rc = V.sub(C, b.p); const vC = b.velAt(rc); rc[2] *= .5;
      const st = w.steer ? c.steerNow : 0, f0 = b.dir([Math.cos(st), Math.sin(st), 0]), f = V.norm(V.sub(f0, V.mul(n, V.dot(f0, n)))), s = V.cross(n, f), vl = V.dot(vC, f), vs = V.dot(vC, s), m4 = b.m / c.wheels.length;
      const surf = this.grip(P[0], P[1]), lim = surf * c.grip * N * dt; let js = -vs * m4 * .55, jl = 0;
      const brake = Math.max(c.brake * 9.5, w.steer ? 0 : c.hand * 11) + (c.throttle === 0 ? .35 : 0) + c.wreck * 3;
      if (!c.stalled) jl += c.throttle * c.power * m4 * dt * clamp(1 - Math.abs(vl) / c.vmax, 0, 1); jl += clamp(-vl * m4 * .8, -brake * m4 * dt, brake * m4 * dt);
      const l = Math.hypot(js, jl); w.slip = 0; if (l > lim) { js *= lim / l; jl *= lim / l; w.slip = Math.min(1, Math.hypot(vs, c.hand || c.brake > .6 ? vl * .4 : 0) / 5); c.slip = Math.max(c.slip, w.slip); }
      b.push([f[0] * jl + s[0] * js, f[1] * jl + s[1] * js, f[2] * jl + s[2] * js], rc); w.touch = true; w.c = C; w.N = N / g4;
    }
    c.grounded = on;
  }
  grip() { return .8; }
}

// Çarpma noktasındaki köşeleri ve çarpışma kürelerini itme yönünde kalıcı olarak kaydırır.
function crush(b, x, dir, depth, R, rnd) {
  const l = b.inv(V.sub(x, b.p)), n = b.inv(dir), s = b.shape; if (l[2] < .4 && Math.abs(n[2]) < .5) n[2] += .3;
  s.v.forEach((v, i) => { const d = Math.hypot(v[0] - l[0], v[1] - l[1], (v[2] - l[2]) * .8); if (d > R) return; const o = s.o[i], k = (1 - d / R), a = depth * k * (1.15 + .5 * Math.sin(i * 12.9898));
    for (let j = 0; j < 3; j++) { const lim = (b.crushMax || .75) * (j === 2 ? .45 : 1); v[j] = clamp(v[j] + n[j] * a + (rnd() - .5) * a * .5, o[j] - lim, o[j] + lim); } });
  b.sph.forEach((v, i) => { const d = Math.hypot(v[0] - l[0], v[1] - l[1], v[2] - l[2]); if (d > R + .2) return; const k = depth * .7 * (1 - d / (R + .2)), o = b.sph0[i]; for (let j = 0; j < 2; j++) v[j] = clamp(v[j] + n[j] * k, o[j] - .55, o[j] + .55); });
}
