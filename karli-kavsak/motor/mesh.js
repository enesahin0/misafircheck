// Geometri üretimi. Dünya birimi metre, z yukarı.
// Köşe düzeni: konum3 normal3 renk3 malzeme ışıma salınım kimlik
const STRIDE = 13;
const MAT = { DUZ: 0, ZEMIN: 1, TUGLA: 2, CATI: 3, SIVA: 4, TAS: 5, YAPRAK: 6, AHSAP: 7, AMPUL: 8, GOLGESIZ: 50 };

function rng(seed) { // tohumlu rastgele: aynı sahne her açılışta aynı kurulur
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const rgb = (r, g, b) => [r / 255, g / 255, b / 255];

class Mesh {
  constructor() { this.a = []; this.id = 0; }
  get count() { return this.a.length / STRIDE; }
  vert(p, n, c, m, e, s) { this.a.push(p[0], p[1], p[2], n[0], n[1], n[2], c[0], c[1], c[2], m, e, s, this.id); }
  quad(a, b, c, d, col, o = {}) {
    let n = o.n;
    if (!n) {
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
      n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
      const l = Math.hypot(n[0], n[1], n[2]) || 1; n = [n[0] / l, n[1] / l, n[2] / l];
    }
    const m = o.mat || 0, e = o.emis || 0, s = o.sway || 0;
    for (const p of [a, b, c, a, c, d]) this.vert(p, n, col, m, e, s);
  }
  box(x0, y0, z0, x1, y1, z1, c, o) {
    const p = (x, y, z) => [x ? x1 : x0, y ? y1 : y0, z ? z1 : z0], top = (o && o.top) || c;
    this.quad(p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1), top, o);
    this.quad(p(0, 1, 0), p(1, 1, 0), p(1, 0, 0), p(0, 0, 0), c, o);
    this.quad(p(0, 0, 0), p(1, 0, 0), p(1, 0, 1), p(0, 0, 1), c, o);
    this.quad(p(1, 1, 0), p(0, 1, 0), p(0, 1, 1), p(1, 1, 1), c, o);
    this.quad(p(0, 1, 0), p(0, 0, 0), p(0, 0, 1), p(0, 1, 1), c, o);
    this.quad(p(1, 0, 0), p(1, 1, 0), p(1, 1, 1), p(1, 0, 1), c, o);
  }
  beam(a, b, r0, r1, c, o) { // iki nokta arasında incelen dört köşeli çubuk (dallar)
    let d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; const l = Math.hypot(...d) || 1; d = d.map(v => v / l);
    const h = Math.abs(d[2]) > .9 ? [1, 0, 0] : [0, 0, 1];
    const cr = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    let s = cr(d, h); const sl = Math.hypot(...s); s = s.map(v => v / sl); const t = cr(s, d);
    const at = (p, r, i) => { const x = [1, 1, -1, -1][i], y = [1, -1, -1, 1][i]; return [0, 1, 2].map(k => p[k] + (s[k] * x + t[k] * y) * r); };
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; this.quad(at(a, r0, i), at(a, r0, j), at(b, r1, j), at(b, r1, i), c, o); }
    this.quad(at(b, r1, 0), at(b, r1, 1), at(b, r1, 2), at(b, r1, 3), c, o);
  }
}

// Ezilebilir gövde: ortak köşeli ızgara kutu. f(u,v,w) biçim verir, col(yüz,i,j) yüz karesinin görünüşünü döndürür.
class Shape {
  constructor() { this.v = []; this.q = []; }
  grid(us, vs, ws, f, col) {
    const map = new Map(), nu = us.length - 1, nv = vs.length - 1, nw = ws.length - 1;
    const id = (i, j, k) => { const key = i * 10000 + j * 100 + k; if (!map.has(key)) { map.set(key, this.v.length); this.v.push(f(us[i], vs[j], ws[k])); } return map.get(key); };
    const put = (face, i, j, a) => { const c = col(face, i, j); if (c) this.q.push({ i: a, ...(Array.isArray(c) ? { c } : c) }); };
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      put('ust', i, j, [id(i, j, nw), id(i + 1, j, nw), id(i + 1, j + 1, nw), id(i, j + 1, nw)]);
      put('alt', i, j, [id(i, j + 1, 0), id(i + 1, j + 1, 0), id(i + 1, j, 0), id(i, j, 0)]);
    }
    for (let i = 0; i < nu; i++) for (let k = 0; k < nw; k++) {
      put('sag', i, k, [id(i, 0, k), id(i + 1, 0, k), id(i + 1, 0, k + 1), id(i, 0, k + 1)]);
      put('sol', i, k, [id(i + 1, nv, k), id(i, nv, k), id(i, nv, k + 1), id(i + 1, nv, k + 1)]);
    }
    for (let j = 0; j < nv; j++) for (let k = 0; k < nw; k++) {
      put('arka', j, k, [id(0, j + 1, k), id(0, j, k), id(0, j, k + 1), id(0, j + 1, k + 1)]);
      put('on', j, k, [id(nu, j, k), id(nu, j + 1, k), id(nu, j + 1, k + 1), id(nu, j, k + 1)]);
    }
    return this;
  }
  box(x0, y0, z0, x1, y1, z1, c, o = {}) {
    return this.grid([x0, x1], [y0, y1], [z0, z1], (x, y, z) => [x, y, z], f => ({ c: f === 'ust' && o.top ? o.top : c, ...o }));
  }
  wheel(x, y, z, r, w) {
    const N = 8, ring = s => Array.from({ length: N }, (_, i) => { const a = (i + .5) / N * Math.PI * 2; this.v.push([x + Math.cos(a) * r, y + s * w / 2, z + Math.sin(a) * r]); return this.v.length - 1; });
    const A = ring(-1), B = ring(1), dark = rgb(30, 30, 34), hub = rgb(128, 130, 136);
    for (let i = 0; i < N; i++) { const j = (i + 1) % N; this.q.push({ i: [A[i], A[j], B[j], B[i]], c: dark }); }
    for (const [s, R] of [[-1, A], [1, B]]) for (let i = 0; i < N; i += 2) {
      this.v.push([x, y + s * w / 2, z]); const c = this.v.length - 1, a = R[i], b = R[(i + 1) % N], d = R[(i + 2) % N];
      this.q.push({ i: s < 0 ? [c, a, b, d] : [c, d, b, a], c: i % 4 ? dark : hub });
    }
    return this;
  }
}
