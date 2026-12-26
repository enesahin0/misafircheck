// Geometri üretimi. Dünya birimi metre, z yukarı.
// Köşe düzeni: konum3 normal3 renk3 malzeme ışıma salınım kimlik
const STRIDE = 13;
const MAT = { DUZ: 0, ZEMIN: 1, TUGLA: 2, CATI: 3, SIVA: 4, TAS: 5, YAPRAK: 6, AHSAP: 7, AMPUL: 8, KAYA: 9, SU: 10, BOYA: 20, ALTKAT: 40, GOLGESIZ: 50, GOLGE: 100 };

function rng(seed) { // tohumlu rastgele: aynı sahne her açılışta aynı kurulur
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const rgb = (r, g, b) => [r / 255, g / 255, b / 255];

class Mesh {
  constructor() { this.a = []; this.id = 0; this.T = null; }
  // f içinde çizilen her şeyi x,y,z noktasına taşır ve a kadar döndürür
  at(x, y, z, a, f) { const o = this.T, c = Math.cos(a), s = Math.sin(a); this.T = o ? [o[0] + x * o[3] - y * o[4], o[1] + x * o[4] + y * o[3], o[2] + z, c * o[3] - s * o[4], s * o[3] + c * o[4]] : [x, y, z, c, s]; f(this); this.T = o; }
  get count() { return this.a.length / STRIDE; }
  vert(p, n, c, m, e, s) { const T = this.T; if (T) { p = [T[0] + p[0] * T[3] - p[1] * T[4], T[1] + p[0] * T[4] + p[1] * T[3], T[2] + p[2]]; n = [n[0] * T[3] - n[1] * T[4], n[0] * T[4] + n[1] * T[3], n[2]]; } this.a.push(p[0], p[1], p[2], n[0], n[1], n[2], c[0], c[1], c[2], m, e, s, this.id); }
  quad(a, b, c, d, col, o = {}) {
    let n = o.n;
    if (!n) {
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
      n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
      const l = Math.hypot(n[0], n[1], n[2]) || 1; n = [n[0] / l, n[1] / l, n[2] / l];
    }
    const m = o.mat || 0, e = o.emis || 0, s = o.sway || 0, u = o.uv; if (u) { const P = [a, b, c, d]; for (const i of [0, 1, 2, 0, 2, 3]) this.vert(P[i], n, col, m, u[i][0], u[i][1]); return; } // boyalı sac: doku konumu ışıma ve salınımın yerine gider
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
  // Üst üste oval halkalardan yuvarlak gövde. H: [z, x ortası, y ortası, x yarıçapı, y yarıçapı] aşağıdan yukarı
  halka(H, c, o = {}, N = 10) {
    const P = H.map(([z, x, y, a, b]) => Array.from({ length: N }, (_, i) => { const t = (i + .5) / N * 2 * Math.PI, C = Math.cos(t), S = Math.sin(t); return [x + a * Math.sign(C) * Math.abs(C) ** .86, y + b * Math.sign(S) * Math.abs(S) ** .86, z]; }));
    for (let k = 1; k < P.length; k++) for (let i = 0; i < N; i++) { const j = (i + 1) % N; this.quad(P[k - 1][i], P[k - 1][j], P[k][j], P[k][i], c, o); }
    const e = P.length - 1, u = P[e]; for (let i = 1; i < N - 1; i += 2) this.quad(u[0], u[i], u[i + 1], u[Math.min(i + 2, N - 1)], c, { ...o, n: [0, 0, 1] });
  }
  // Omuza dökülen saç: tepede başa oturur, uçta incelir. x0 ense, z0 ucu, z1 tepesi
  sac(x0, z0, z1, g, c) { const h = z1 - z0; this.halka([[0, .05, .035, .45], [.12, .06, .06, .74], [.4, .07, .08, .96], [.66, .1, .1, 1], [.84, .13, .1, .84], [1, .17, .05, .4]].map(([t, x, a, b]) => [z0 + h * t, x0 + x, 0, a, g * b]), c); }
  // Kutuyla aynı ölçüde ama köşesiz: sık pikselli sahnede oval, ötekinde bildiğimiz kutu
  yumru(x0, y0, z0, x1, y1, z1, c, o) {
    if (!Mesh.sik) return this.box(x0, y0, z0, x1, y1, z1, c, o);
    const x = (x0 + x1) / 2, y = (y0 + y1) / 2, a = (x1 - x0) / 2 * 1.06, b = (y1 - y0) / 2 * 1.06, h = z1 - z0; this.halka([[0, .62], [.14, .9], [.34, 1], [.64, 1], [.86, .84], [1, .5]].map(([t, r]) => [z0 + h * t, x, y, a * r, b * r]), c, o);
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

// Bitki damgaları, 5 piksel/metre için bire bir çizildi. Kural: üst piksel açık, orta düz, ALT piksel neredeyse siyah.
// 0 yaprak kümesi, 1 ot demeti, 2 tek yaprak, 3 iğne kümesi. Değer 1 koyu ... 4 parlak.
function leafAtlas() {
  const A = new Uint8Array(64 * 32), r = rng(77), put = (c, row, x, y, t) => { if (x >= 0 && x < 8 && y >= 0 && y < 8) A[(row * 8 + y) * 64 + c * 8 + x] = t; };
  const leke = (c, row, w, h, delik) => { for (let y = 0; y < h; y++) { const pay = (y === 0 || y === h - 1) ? (r() * 2 | 0) + 1 : r() < .4 ? 1 : 0, x0 = 4 - (w >> 1) + (r() < .5 ? pay : 0), n = w - pay; for (let i = 0; i < n; i++) { if (r() < delik) continue; const q = r(); put(c, row, x0 + i, 4 - (h >> 1) + y, y === h - 1 ? (q < .72 ? 1 : 2) : y === 0 ? (q < .42 ? 4 : 3) : q < .14 ? 4 : q < .62 ? 3 : 2); } } };
  for (let c = 0; c < 8; c++) {
    leke(c, 0, 3 + (r() * 3 | 0), 3 + (r() < .5 ? 1 : 0), .06); leke(c, 3, 4 + (r() * 2 | 0), 2 + (r() < .6 ? 1 : 0), .12);
    leke(c, 2, 1 + (r() * 3 | 0), 2, 0); // tek yaprak: bir açık, altında bir koyu
    const n = 2 + (r() * 3 | 0); for (let i = 0; i < n; i++) { let x = 2 + (r() * 4 | 0); const h = 1 + (r() * 3 | 0); for (let k = 0; k < h; k++) { if (k && r() < .5) x += r() < .5 ? 1 : -1; put(c, 1, x, 7 - k, k === 0 ? 1 : k === h - 1 ? (r() < .6 ? 4 : 3) : 2); } if (h === 1) put(c, 1, x, 6, 3); }
  }
  return A;
}
// Bitki noktası ekler. tür: 0 yaprak, 1 ot, 2 çalı, 3 iğne. kok: tabanı yere basar, gölge düşürmez.
function leaf(L, p, n, c, tur, boy, sal, kok = 0) { L.push(p[0], p[1], p[2], n[0], n[1], n[2], c[0], c[1], c[2], tur * 8, boy, sal, kok); }
// Düzlemlerle yontulmuş kaya: yüzler keskin, dip yosunlu.
function rock(m, x, y, z, R, seed, o = {}) {
  const r = rng(seed), t = 1.618; let v = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map(p => { const l = Math.hypot(...p); return p.map(q => q / l); }), f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  for (let k = R > .7 ? 2 : 1; k--;) { const g = [], mid = new Map(), h = (a, b) => { const key = Math.min(a, b) + '_' + Math.max(a, b); if (!mid.has(key)) { const q = [0, 1, 2].map(i => v[a][i] + v[b][i]), l = Math.hypot(...q); mid.set(key, v.push(q.map(i => i / l)) - 1); } return mid.get(key); }; for (const [a, b, c] of f) { const d = h(a, b), e = h(b, c), w = h(c, a); g.push([a, d, w], [d, b, e], [w, e, c], [d, e, w]); } f = g; }
  const pl = Array.from({ length: 9 }, () => { const a = r() * 6.283, u = r() * 1.5 - .45, s = Math.sqrt(Math.max(0, 1 - u * u)); return [Math.cos(a) * s, Math.sin(a) * s, u, .6 + r() * .22]; }), a = r() * 6.283, ca = Math.cos(a), sa = Math.sin(a), sx = 1.05 + r() * .4, sy = .8 + r() * .2, sz = o.sz || .62 + r() * .22;
  v = v.map(p => { let k = 1; for (const q of pl) { const d = p[0] * q[0] + p[1] * q[1] + p[2] * q[2]; if (d > .001) k = Math.min(k, q[3] / d); } const X = p[0] * k * sx, Y = p[1] * k * sy; return [x + (X * ca - Y * sa) * R, y + (X * sa + Y * ca) * R, z + (p[2] * k * sz + .22) * R]; });
  const g = .88 + r() * .2, C = o.c || rgb(172 * g, 167 * g, 158 * g), yos = rgb(96, 94, 60); for (const [i, j, k] of f) { const h = (v[i][2] + v[j][2] + v[k][2]) / 3 - z, mo = clamp(1 - h / (R * .34), 0, 1) * .8, c = C.map((q, n) => lerp(q, yos[n], mo)); m.quad(v[i], v[j], v[k], v[k], c, { mat: MAT.KAYA, n: (() => { const n = V.norm(V.cross(V.sub(v[j], v[i]), V.sub(v[k], v[i]))); return n; })() }); }
}
