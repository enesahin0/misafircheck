// Tek çözücü: ip, kumaş, sandık, fıçı, elma, salıncak, kayık — hepsi aynı parçacık dünyasında (PBD, küçük adımlı)
const phys = {
  MAX: 1400, n: 0, sub: 5, cons: [], bodies: [], cloths: [], ropes: [], pins: [], boxes: [], posts: [], solids: [], actors: [], grab: null, splashes: [],
  init() {
    const M = this.MAX;
    for (const k of ['x', 'y', 'z', 'ox', 'oy', 'oz', 'vx', 'vy', 'vz', 'w', 'r', 'drag', 'buoy', 'ax', 'ay', 'az', 'cn', 'cx', 'cy', 'cz', 'wet', 'fr']) this[k] = new Float32Array(M);
    this.grp = new Int32Array(M).fill(-1); this.col = new Uint8Array(M); this.live = new Uint8Array(M);
  },
  add(x, y, z, o = {}) {
    const i = this.n++; this.x[i] = this.ox[i] = x; this.y[i] = this.oy[i] = y; this.z[i] = this.oz[i] = z;
    this.w[i] = o.m === 0 ? 0 : 1 / (o.m || 1); this.r[i] = o.r ?? .04; this.drag[i] = o.drag ?? .4; this.buoy[i] = o.buoy ?? 0; this.col[i] = o.col ?? 1; this.fr[i] = o.fr ?? .6;
    this.live[i] = 1; if (o.solid) this.solids.push(i); if (o.grp !== undefined) this.grp[i] = o.grp; return i;
  },
  dist(i, j, rest, comp = 0) {
    rest ??= Math.hypot(this.x[i] - this.x[j], this.y[i] - this.y[j], this.z[i] - this.z[j]);
    const c = { i, j, rest, comp, max: false }; this.cons.push(c); return c;
  },
  rope(a, b, n, o = {}) {              // a,b: uç noktaları; sarkma payı slack
    const ids = [], L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) * (1 + (o.slack || 0)), cs = [];
    for (let k = 0; k <= n; k++) { const t = k / n; ids.push(this.add(lerp(a[0], b[0], t), lerp(a[1], b[1], t) - Math.sin(t * Math.PI) * (o.slack || 0) * 2, lerp(a[2], b[2], t), { m: o.m || .15, drag: o.drag ?? .7, r: .03, col: o.col ?? 0, buoy: o.buoy })); }
    for (let k = 0; k < n; k++) cs.push(this.dist(ids[k], ids[k + 1], L / n, o.comp || 0));
    const r = { ids, cons: cs, col: o.color || 0x8a6b45, wd: o.wd || .05 }; if (!o.hidden) this.ropes.push(r); return r;
  },
  pin(i, fn) { this.w[i] = 0; const p = { i, fn }; this.pins.push(p); const v = fn(); this.x[i] = this.ox[i] = v.x; this.y[i] = this.oy[i] = v.y; this.z[i] = this.oz[i] = v.z; return p; },
  // Katı cisim = köşe küreleri + şekil eşleme
  body(cx, cy, cz, pts, o = {}) {
    const grp = this.bodies.length + 1000, ids = pts.map(p => this.add(cx + p[0], cy + p[1], cz + p[2], { m: (o.m || 4) / pts.length, r: p[3] ?? o.r ?? .12, buoy: o.buoy ?? 1.6, drag: o.drag ?? .1, solid: true, grp, fr: o.fr }));
    let mx = 0, my = 0, mz = 0; for (const p of pts) { mx += p[0]; my += p[1]; mz += p[2]; } mx /= pts.length; my /= pts.length; mz /= pts.length;
    const b = { ids, rest: pts.map(p => [p[0] - mx, p[1] - my, p[2] - mz]), c0: new V3(mx, my, mz), pos: new V3(cx, cy, cz), q: new Quat, home: [cx, cy, cz], name: o.name, stiff: 1 };
    this.bodies.push(b); return b;
  },
  cloth(nx, ny, fn, o = {}) {
    const ids = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const p = fn(i / (nx - 1), j / (ny - 1)); ids.push(this.add(p[0], p[1], p[2], { m: o.m || .05, drag: .25, r: .05, buoy: 1.1 })); }
    const at = (i, j) => ids[j * nx + i];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      if (i) this.dist(at(i - 1, j), at(i, j)); if (j) this.dist(at(i, j - 1), at(i, j));
      if (i && j) { this.dist(at(i - 1, j - 1), at(i, j), undefined, 2e-4); this.dist(at(i, j - 1), at(i - 1, j), undefined, 2e-4); }
      if (i > 1) this.dist(at(i - 2, j), at(i, j), undefined, 4e-3); if (j > 1) this.dist(at(i, j - 2), at(i, j), undefined, 4e-3);
    }
    const c = { ids, nx, ny, at, col: o.color, stripe: o.stripe, nrm: new Float32Array(ids.length * 3) }; this.cloths.push(c); return c;
  },
  place(b, x, y, z, vx = 0, vy = 0, vz = 0) {
    b.q.identity(); b.ids.forEach((i, k) => { const r = b.rest[k]; this.x[i] = this.ox[i] = x + r[0]; this.y[i] = this.oy[i] = y + r[1]; this.z[i] = this.oz[i] = z + r[2]; this.vx[i] = vx; this.vy[i] = vy; this.vz[i] = vz; });
  },
  clothForces() {                      // yelken etkisi: kuvvet yüzey normali boyunca
    const { x, y, z, vx, vy, vz, ax, ay, az } = this;
    for (const c of this.cloths) {
      const { ids, nx, ny, nrm } = c;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const k = j * nx + i, a = ids[j * nx + Math.max(i - 1, 0)], b = ids[j * nx + Math.min(i + 1, nx - 1)], d = ids[Math.max(j - 1, 0) * nx + i], e = ids[Math.min(j + 1, ny - 1) * nx + i], p = ids[k];
        const ux = x[b] - x[a], uy = y[b] - y[a], uz = z[b] - z[a], wx = x[e] - x[d], wy = y[e] - y[d], wz = z[e] - z[d];
        let X = uy * wz - uz * wy, Y = uz * wx - ux * wz, Z = ux * wy - uy * wx; const l = Math.hypot(X, Y, Z) || 1; X /= l; Y /= l; Z /= l;
        nrm[k * 3] = X; nrm[k * 3 + 1] = Y; nrm[k * 3 + 2] = Z;
        const s = wind.at(x[p], z[p]), f = ((s * wind.dx - vx[p]) * X + (Math.sin(time.t * 5 + x[p] * 3) * s * .15 - vy[p]) * Y + (s * wind.dz - vz[p]) * Z) * 5.5;
        ax[p] = X * f; ay[p] = Y * f; az[p] = Z * f;
      }
    }
  },
  step(dt) {
    const { x, y, z, ox, oy, oz, vx, vy, vz, w, r, drag, buoy, ax, ay, az, cn, cx, cy, cz, wet, fr, live, col } = this, S = this.sub, h = dt / S, n = this.n;
    this.clothForces();
    for (const p of this.pins) { const v = p.fn(); p.tx = v.x; p.ty = v.y; p.tz = v.z; p.sx = x[p.i]; p.sy = y[p.i]; p.sz = z[p.i]; }
    const wx = this.wxA ??= new Float32Array(this.MAX); this.yakin();
    for (let i = 0; i < n; i++) if (w[i] && live[i]) wx[i] = drag[i] ? wind.at(x[i], z[i]) : 0;
    const Cs = this.cs; Cs.length = 0; for (const c of this.cons) if (live[c.i] && live[c.j] && w[c.i] + w[c.j]) Cs.push(c); // saklanan ip ve kumaş hesaba girmez
    for (let s = 0; s < S; s++) {
      for (let i = 0; i < n; i++) {
        if (!live[i]) continue; ox[i] = x[i]; oy[i] = y[i]; oz[i] = z[i]; if (!w[i]) continue;
        let X = vx[i] + ax[i] * h, Y = vy[i] + (ay[i] - 9.8) * h, Z = vz[i] + az[i] * h;
        const k = Math.min(1, drag[i] * h); X += (wx[i] * wind.dx - X) * k; Y -= Y * k; Z += (wx[i] * wind.dz - Z) * k;
        if (buoy[i] && y[i] < 2.6) {     // Arşimet + suyun sürüklemesi + suya geri tepki
          const q = water.sample(x[i], z[i]);
          if (q.d > .05) {
            const sub = clamp((q.y - (y[i] - r[i])) / (2 * r[i]));
            if (sub > 0) {
              if (wet[i] < .1 && Y < -1.2) this.splashes.push(x[i], q.y, z[i], r[i], -Y);
              Y += sub * buoy[i] * 9.8 * h; const f = 1 - Math.exp(-sub * 3.2 * h);
              const dx = q.vx - X, dz = q.vz - Z; X += dx * f; Y -= Y * (1 - Math.exp(-sub * 5 * h)); Z += dz * f;
              const c = r[i] * r[i] * .035; water.push(x[i], z[i], -dx * c * .5, -dz * c * .5);
            }
            wet[i] = sub;
          } else wet[i] = 0;
        }
        const v2 = X * X + Y * Y + Z * Z; if (v2 > 324) { const t = 18 / Math.sqrt(v2); X *= t; Y *= t; Z *= t; }
        vx[i] = X; vy[i] = Y; vz[i] = Z; x[i] += X * h; y[i] += Y * h; z[i] += Z * h; cn[i] = 0;
      }
      const g = this.grab;
      if (g) for (const i of g.ids) { const k = .22; x[i] += (g.tx + g.off[i][0] - x[i]) * k * .25; y[i] += (g.ty + g.off[i][1] - y[i]) * k * .25; z[i] += (g.tz + g.off[i][2] - z[i]) * k * .25; }
      const f = (s + 1) / S; for (const p of this.pins) { x[p.i] = lerp(p.sx, p.tx, f); y[p.i] = lerp(p.sy, p.ty, f); z[p.i] = lerp(p.sz, p.tz, f); }
      for (let it = 0; it < 2; it++) for (let q = 0; q < Cs.length; q++) {
        const c = Cs[q], i = c.i, j = c.j, W = w[i] + w[j];
        const dx = x[j] - x[i], dy = y[j] - y[i], dz = z[j] - z[i], L = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6; if (c.max && L < c.rest) continue;
        const l = (L - c.rest) / (L * (W + c.comp / (h * h))); const a = l * w[i], b = l * w[j];
        x[i] += dx * a; y[i] += dy * a; z[i] += dz * a; x[j] -= dx * b; y[j] -= dy * b; z[j] -= dz * b;
      }
      this.collide();
      for (const b of this.bodies) if (live[b.ids[0]]) this.match(b);
      for (let i = 0; i < n; i++) {
        if (!live[i] || !w[i]) { if (!w[i]) { vx[i] = (x[i] - ox[i]) / h; vy[i] = (y[i] - oy[i]) / h; vz[i] = (z[i] - oz[i]) / h; } continue; }
        const pn = cn[i] ? vx[i] * cx[i] + vy[i] * cy[i] + vz[i] * cz[i] : 0;
        vx[i] = (x[i] - ox[i]) / h; vy[i] = (y[i] - oy[i]) / h; vz[i] = (z[i] - oz[i]) / h;
        if (pn < -1.1) { const e = -pn * .32; vx[i] += cx[i] * e; vy[i] += cy[i] * e; vz[i] += cz[i] * e; }
        if (cn[i]) { const q = vx[i] * cx[i] + vy[i] * cy[i] + vz[i] * cz[i], m = Math.max(2.5, -pn * .4); if (q > m) { vx[i] -= cx[i] * (q - m); vy[i] -= cy[i] * (q - m); vz[i] -= cz[i] * (q - m); } } // sıkışan şey fırlamasın, titremesin
      }
    }
  },
  hit(i, nx, ny, nz, d) {              // itme + Coulomb sürtünmesi
    const { x, y, z, ox, oy, oz } = this; x[i] += nx * d; y[i] += ny * d; z[i] += nz * d;
    let tx = x[i] - ox[i], ty = y[i] - oy[i], tz = z[i] - oz[i]; const dn = tx * nx + ty * ny + tz * nz; tx -= dn * nx; ty -= dn * ny; tz -= dn * nz;
    const t = Math.hypot(tx, ty, tz); if (t > 1e-7) { const k = Math.min(1, this.fr[i] * d / t); x[i] -= tx * k; y[i] -= ty * k; z[i] -= tz * k; }
    this.cn[i] = 1; this.cx[i] = nx; this.cy[i] = ny; this.cz[i] = nz;
  },
  cs: [], ya: [], cift: [],
  // adım başında bir kez: kim kime değebilir. Beş küçük adım yalnız bu kısa listeye bakar
  yakin() {
    const { x, y, z, r, w, live, col, solids, grp, n } = this, P = .4, A = this.ya, C = this.cift; A.length = C.length = 0;
    for (let i = 0; i < n; i++) { if (!live[i] || !w[i] || !col[i]) continue; const R = r[i] + P, B = [], D = []; for (const b of this.boxes) if (x[i] > b[0] - R && x[i] < b[3] + R && y[i] > b[1] - R && y[i] < b[4] + R && z[i] > b[2] - R && z[i] < b[5] + R) B.push(b); for (const L of [this.posts, this.actors]) for (const p of L) { const dx = x[i] - p.x, dz = z[i] - p.z, q = p.r + R; if (dx * dx + dz * dz < q * q && y[i] < p.y1 + P && y[i] > p.y0 - P) D.push(p); } A.push(i, B, D); }
    for (let a = 0; a < solids.length; a++) { const i = solids[a]; if (!live[i]) continue; for (let b = a + 1; b < solids.length; b++) { const j = solids[b]; if (!live[j] || (grp[i] === grp[j] && grp[i] >= 0)) continue; const R = r[i] + r[j] + P * 1.5; if (Math.abs(x[j] - x[i]) < R && Math.abs(y[j] - y[i]) < R && Math.abs(z[j] - z[i]) < R) C.push(i, j); } }
  },
  collide() {
    const { x, y, z, r, w } = this, A = this.ya, C = this.cift;
    for (let a = 0; a < A.length; a += 3) {
      const i = A[a], R = r[i];
      if (y[i] < 4 && Math.abs(x[i]) < HALF && Math.abs(z[i]) < HALF) {
        const g = landS(x[i], z[i]);
        if (y[i] - R < g && y[i] > g - 1.2) { const a = landS(x[i] + .1, z[i]) - g, b = landS(x[i], z[i] + .1) - g, l = Math.hypot(a, .1, b); this.hit(i, -a / l, .1 / l, -b / l, (g - y[i] + R) * .1 / l); }
      }
      for (const b of A[a + 1]) {
        if (x[i] < b[0] - R || x[i] > b[3] + R || y[i] < b[1] - R || y[i] > b[4] + R || z[i] < b[2] - R || z[i] > b[5] + R) continue;
        const px = clamp(x[i], b[0], b[3]), py = clamp(y[i], b[1], b[4]), pz = clamp(z[i], b[2], b[5]);
        const dx = x[i] - px, dy = y[i] - py, dz = z[i] - pz, d = Math.hypot(dx, dy, dz);
        if (d > 1e-5) { if (d < R) this.hit(i, dx / d, dy / d, dz / d, R - d); }
        else {
          const m = [x[i] - b[0], b[3] - x[i], y[i] - b[1], b[4] - y[i], z[i] - b[2], b[5] - z[i]]; let k = 0; for (let q = 1; q < 6; q++) if (m[q] < m[k]) k = q;
          this.hit(i, k === 0 ? -1 : k === 1 ? 1 : 0, k === 2 ? -1 : k === 3 ? 1 : 0, k === 4 ? -1 : k === 5 ? 1 : 0, m[k] + R);
        }
      }
      for (const p of A[a + 2]) {
        if (y[i] > p.y1 || y[i] < p.y0) continue; const dx = x[i] - p.x, dz = z[i] - p.z, q = p.r + R, d2 = dx * dx + dz * dz;
        if (d2 < q * q && d2 > 1e-8) { const d = Math.sqrt(d2); this.hit(i, dx / d, 0, dz / d, q - d); }
      }
    }
    { for (let a = 0; a < C.length; a += 2) { const i = C[a], j = C[a + 1];
        const dx = x[j] - x[i]; const R = r[i] + r[j]; if (dx > R || dx < -R) continue; const dy = y[j] - y[i]; if (dy > R || dy < -R) continue; const dz = z[j] - z[i], d2 = dx * dx + dy * dy + dz * dz;
        if (d2 >= R * R || d2 < 1e-9) continue; const d = Math.sqrt(d2), W = w[i] + w[j]; if (!W) continue; const p = (R - d) / W;
        if (w[i]) this.hit(i, -dx / d, -dy / d, -dz / d, p * w[i]); if (w[j]) this.hit(j, dx / d, dy / d, dz / d, p * w[j]);
      }
    }
  },
  match(b) {                           // en iyi dönmeyi bul, noktaları katı şekle geri çek
    const { x, y, z } = this, { ids, rest, q } = b, n = ids.length; let X = 0, Y = 0, Z = 0;
    for (const i of ids) { X += x[i]; Y += y[i]; Z += z[i]; } X /= n; Y /= n; Z /= n;
    let a = 0, bb = 0, c = 0, d = 0, e = 0, f = 0, g = 0, hh = 0, k = 0;
    for (let m = 0; m < n; m++) { const i = ids[m], t = rest[m], px = x[i] - X, py = y[i] - Y, pz = z[i] - Z; a += px * t[0]; bb += px * t[1]; c += px * t[2]; d += py * t[0]; e += py * t[1]; f += py * t[2]; g += pz * t[0]; hh += pz * t[1]; k += pz * t[2]; }
    let R;
    for (let it = 0; it < 3; it++) {
      R = qmat(q);
      const ox = (R[3] * g - R[6] * d) + (R[4] * hh - R[7] * e) + (R[5] * k - R[8] * f), oy = (R[6] * a - R[0] * g) + (R[7] * bb - R[1] * hh) + (R[8] * c - R[2] * k), oz = (R[0] * d - R[3] * a) + (R[1] * e - R[4] * bb) + (R[2] * f - R[5] * c);
      const s = 1 / (Math.abs(R[0] * a + R[3] * d + R[6] * g + R[1] * bb + R[4] * e + R[7] * hh + R[2] * c + R[5] * f + R[8] * k) + 1e-9), l = Math.hypot(ox, oy, oz) * s; if (l < 1e-7) break;
      _pq.setFromAxisAngle(_pv.set(ox * s / l, oy * s / l, oz * s / l), l); q.premultiply(_pq).normalize();
    }
    R = qmat(q);
    for (let m = 0; m < n; m++) { const i = ids[m], t = rest[m]; x[i] = X + R[0] * t[0] + R[1] * t[1] + R[2] * t[2]; y[i] = Y + R[3] * t[0] + R[4] * t[1] + R[5] * t[2]; z[i] = Z + R[6] * t[0] + R[7] * t[1] + R[8] * t[2]; }
    b.pos.set(X, Y, Z);
  }
};
const _pq = new Quat, _pv = new V3;
const qmat = q => { const { x, y, z, w } = q; return [1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y), 2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x), 2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)]; };
// hızlı arazi örneği (su ızgarasının yatağı)
const landS = (x, z) => { const n = water.N, a = water.gi(x), c = water.gi(z), i = a | 0, j = c | 0, f = a - i, g = c - j, k = j * n + i, b = water.b; return (b[k] * (1 - f) + b[k + 1] * f) * (1 - g) + (b[k + n] * (1 - f) + b[k + n + 1] * f) * g; };
