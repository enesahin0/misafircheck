// Ortak yardımcılar, rastgelelik, rüzgâr ve geometri kurucu
THREE.ColorManagement.enabled = false;
const V3 = THREE.Vector3, Quat = THREE.Quaternion, M4 = THREE.Matrix4;
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const angDiff = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
let _seed = 20117;
const rnd = () => { _seed |= 0; _seed = _seed + 0x6D2B79F5 | 0; let t = Math.imul(_seed ^ _seed >>> 15, 1 | _seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const rr = (a, b) => a + rnd() * (b - a);
const pick = a => a[Math.random() * a.length | 0];
const hash2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise2 = (x, y) => {
  const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g);
  return lerp(lerp(hash2(i, j), hash2(i + 1, j), u), lerp(hash2(i, j + 1), hash2(i + 1, j + 1), u), v);
};
const segDist = (x, z, ax, az, bx, bz) => {
  const dx = bx - ax, dz = bz - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz));
  return [Math.hypot(x - ax - dx * t, z - az - dz * t), t];
};

const HALF = 13;                       // ada yarı genişliği
const time = { t: 0, gun: 1, hour: 16.4, speed: 1, night: 0 };

// Rüzgâr: adanın üstünden geçen gerçek bir alan. Ot, ağaç, kumaş, ip, duman hepsi bunu okur.
const wind = {
  power: .42, dir: .5, dx: 1, dz: 0, ph: 0, gust: 0,
  step(dt) {
    const s = clamp((this.power - .42) / .4); this.dir = .55 - s * 1.15 + Math.sin(time.t * .05) * .45 * (1 - s * .6);   // sert hava karadan değil yandan gelir
    this.dx = Math.cos(this.dir); this.dz = Math.sin(this.dir);
    this.ph += dt * (.7 + this.power * 2.6);
    this.gust = this.at(0, 0);
  },
  at(x, z) {                            // şiddet (u/s)
    const a = (x * this.dx + z * this.dz) * .42 - this.ph, c = (z * this.dx - x * this.dz) * .3;
    const g = .5 + .5 * Math.sin(a + 1.2 * Math.sin(c + a * .31));
    const s = Math.sin(x * 1.3 + this.ph * 2.1) * Math.sin(z * 1.1 - this.ph * 1.7);
    return this.power * (2.2 + 8.5 * g * g + 1.8 * s);
  }
};

// ---- Renkli, düz yüzeyli geometri biriktirici ----
const unit = {};
const ugeo = (k, f) => unit[k] || (unit[k] = (g => g.index ? g.toNonIndexed() : g)(f()));
const _m = new M4, _q = new Quat, _e = new THREE.Euler, _p = new V3, _s = new V3, _nm = new THREE.Matrix3, _c = new THREE.Color, _t = new V3;
class Geo {
  constructor() { this.P = []; this.N = []; this.C = []; this.H = []; this.J = []; this.base = null; }
  add(g, m, col, o = {}) {
    if (this.base) m = _m2.multiplyMatrices(this.base, m);
    const p = g.attributes.position, n = g.attributes.normal; _nm.getNormalMatrix(m); _c.set(col);
    const j = 1 + (rnd() - .5) * 2 * (o.jit ?? .07) * (tz.jit ?? 1), e = o.emi || 0;
    for (let i = 0; i < p.count; i += 3) {
      const fx = [];
      for (let k = 0; k < 3; k++) { _t.fromBufferAttribute(p, i + k).applyMatrix4(m); fx.push(_t.x, _t.y, _t.z); }
      this.P.push(...fx);
      if (o.smooth) for (let k = 0; k < 3; k++) { _t.fromBufferAttribute(n, i + k).applyMatrix3(_nm).normalize(); this.N.push(_t.x, _t.y, _t.z); }
      else {
        const ax = fx[3] - fx[0], ay = fx[4] - fx[1], az = fx[5] - fx[2], bx = fx[6] - fx[0], by = fx[7] - fx[1], bz = fx[8] - fx[2];
        _t.set(ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx).normalize();
        for (let k = 0; k < 3; k++) this.N.push(_t.x, _t.y, _t.z);
      }
      for (let k = 0; k < 3; k++) { this.C.push(_c.r * j, _c.g * j, _c.b * j, e); this.H.push(col); this.J.push(j); }
    }
    return this;
  }
  mat(x, y, z, sx, sy, sz, o) { return _m.compose(_p.set(x, y, z), o.q || _q.setFromEuler(_e.set(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ')), _s.set(sx, sy, sz)); }
  box(x, y, z, sx, sy, sz, col, o = {}) { const pr = tz.pah && Math.min(tz.pah, Math.min(sx, sy, sz) * .24); if (pr > .012) return this.add(pahKutu(sx, sy, sz, pr), this.mat(x, y, z, 1, 1, 1, o), col, { ...o, smooth: 1 }); return this.add(ugeo('b', () => new THREE.BoxGeometry(1, 1, 1)), this.mat(x, y, z, sx, sy, sz, o), col, o); }
  // dikey silindir / koni, merkez (x,y,z)
  cyl(x, y, z, r0, r1, h, col, o = {}) {
    const R = Math.max(r0, r1); if (tz.kup) return this.box(x, y, z, R * 1.7, h, R * 1.7 * (o.sz || 1), col, o); if (tz.puruz) o = { ...o, smooth: 1 };
    const s = tz.puruz ? Math.max(o.seg || 8, R > .09 ? 14 : 9) : o.seg || 8, k = 'c' + s + '_' + (r0 / R).toFixed(2) + '_' + (r1 / R).toFixed(2) + (o.open ? 'o' : '');
    return this.add(ugeo(k, () => new THREE.CylinderGeometry(r1 / R, r0 / R, 1, s, 1, !!o.open)), this.mat(x, y, z, R, h, R * (o.sz || 1), o), col, o);
  }
  ball(x, y, z, r, col, o = {}) { if (tz.kup) return this.box(x, y, z, r * 1.62 * (o.sx || 1), r * 1.62 * (o.sy || 1), r * 1.62 * (o.sz || 1), col, o); if (tz.puruz) o = { ...o, d: r > .22 ? 3 : r > .07 ? 2 : 1, smooth: 1 }; return this.add(ugeo('i' + (o.d ?? 1), () => new THREE.IcosahedronGeometry(1, o.d ?? 1)), this.mat(x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), o), col, o); }
  // iki nokta arasında kiriş ya da sırık
  beam(a, b, w, col, o = {}) {
    const d = new V3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(), q = new Quat().setFromUnitVectors(new V3(0, 1, 0), d.normalize());
    const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    return o.round ? this.cyl(...m, w / 2, (o.w1 ?? w) / 2, L, col, { ...o, q }) : this.box(...m, w, L, o.d || w, col, { ...o, q });
  }
  tri(a, b, c, col, o = {}) {
    if (this.base) [a, b, c] = [a, b, c].map(v => new V3(...v).applyMatrix4(this.base).toArray());
    _c.set(col); const j = 1 + (rnd() - .5) * 2 * (o.jit ?? .05);
    const n = new V3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).cross(new V3(c[0] - a[0], c[1] - a[1], c[2] - a[2])).normalize();
    for (const v of [a, b, c]) { this.P.push(...v); this.N.push(n.x, n.y, n.z); this.C.push(_c.r * j, _c.g * j, _c.b * j, o.emi || 0); this.H.push(col); this.J.push(j); }
    return this;
  }
  // görünen yüzleriyle tek küp: x ızgara sırası, yuz: [+x, -x, +y, -y, +z, -z]
  kup(x, s, col, o) { const [a, b, c] = x.map(v => v * s), d = a + s, e = b + s, f = c + s, Y = [[[d, b, f], [d, b, c], [d, e, c], [d, e, f]], [[a, b, c], [a, b, f], [a, e, f], [a, e, c]], [[a, e, f], [d, e, f], [d, e, c], [a, e, c]], [[a, b, c], [d, b, c], [d, b, f], [a, b, f]], [[a, b, f], [d, b, f], [d, e, f], [a, e, f]], [[d, b, c], [a, b, c], [a, e, c], [d, e, c]]]; o.yuz.forEach((v, i) => v && this.quad(...Y[i], col, { emi: o.emi, jit: .04 })); return this; }
  quad(a, b, c, d, col, o) { return this.tri(a, b, c, col, o).tri(a, c, d, col, o); }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.N, 3));
    g.setAttribute('aCol', new THREE.Float32BufferAttribute(this.C, 4)); boya.kaydet(g.attributes.aCol, this.H, this.J);
    return g;
  }
}
const _m2 = new M4;
