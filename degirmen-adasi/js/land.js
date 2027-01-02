// Arazi yüksekliği + sığ su simülasyonu (gerçek akış: kaynak -> dere -> çark -> gölet -> adadan aşağı)
const STREAM = [[1.5, -13.4, 2.3], [1.5, -11.6, 1.9], [1.0, -10.2, .75], [.45, -8.2, .34], [.4, -4, .12], [.7, -1, 0], [1.5, 2, -.3], [3, 5, -.8]];
const OUT = [[7.4, 6.6, -.5], [9, 6.1, -.1], [10.8, 5.5, -.13], [13.4, 5.8, -.18], [15.6, 7.1, -.22], [17.7, 9.6, -.28], [20.4, 10.4, -.34], [23.2, 8.8, -.42], [26.8, 9, -.52]], OUTZ = 9;
const POND = { x: 4.8, z: 6.8, rx: 4, rz: 3.3 };
const HOUSE = { x0: -8, x1: -1.2, z0: -7, z1: -1.6, floor: .82, eave: 3.45 };
const TREE = { x: 7.2, z: -5.6 };
// barınaklar: kapladığı yer. Ağaç ev AGEV: tabanın ortası, y ağaç kurulunca belli olur
const BARINAK = { ahır: { x0: 8.8, x1: 12.2, z0: -12.3, z1: -10.4 }, ağıl: { x0: 9.2, x1: 11.5, z0: 7.5, z1: 8.75 }, kümes: { x0: -4.5, x1: -2.95, z0: 5.8, z1: 7 }, ördek: { x0: 5.75, x1: 6.85, z0: 2.4, z1: 3.55 } };
const AGEV = { x: 9.6, z: -3.7, y: 5.6, mx: 11.3 };

function carve(h, x, z, line, w) {
  for (let i = 0; i < line.length - 1; i++) {
    const a = line[i], b = line[i + 1], R = w * 2.3; if (x < a[0] - R && x < b[0] - R || x > a[0] + R && x > b[0] + R || z < a[1] - R && z < b[1] - R || z > a[1] + R && z > b[1] + R) continue; const [d, t] = segDist(x, z, a[0], a[1], b[0], b[1]);
    if (d > w * 2.3) continue;
    const bed = lerp(a[2], b[2], t) + d * d * .12;
    h = Math.min(h, lerp(bed, Math.max(h, bed), sstep(w * .75, w * 2.1, d)));
  }
  return h;
}
// köyün dışındaki yeni toprak: tepeler, düzlük, derenin çıktığı sırt
const TEPE = [[1.5, -17.2, 4.6, 2.3], [-19.5, -19, 8.5, 3.1], [-23, -11, 5, 1.4], [18, -20, 8, 1.7], [22, -6, 5, 1], [-20.5, 17, 7, 1.2], [8, 21.5, 6, .9]];
function disari(h, x, z, m) { let e = (noise2(x * .13 + 31, z * .13 + 11) - .5) * .7 + (noise2(x * .45 + 3, z * .45 + 21) - .5) * .25; for (const [a, b, r, y] of TEPE) if (Math.hypot(x - a, z - b) < r + .8) e += y * (1 - sstep(r * .15, r, Math.hypot(x - a, z - b) + (noise2(x * .5 + a, z * .5) - .5) * 1.6)); return Math.max(.42, h + e * m); }
function landH(x, z) {
  let h = .62 + (noise2(x * .28 + 7, z * .28 + 3) - .5) * .42 + (noise2(x * .9, z * .9) - .5) * .08;
  const hs = 1 - sstep(0, 5.2, Math.hypot((x - 1.8) * .8, z + 13)); h += hs * 2.5;          // kaynak tepesi
  h += (1 - sstep(.5, 4.2, Math.hypot(x - TREE.x, z - TREE.z))) * .6;                        // ağacın höyüğü
  const px = Math.max(HOUSE.x0 - x, x - HOUSE.x1, 0), pz = Math.max(HOUSE.z0 - z, z - HOUSE.z1, 0);
  h = lerp(.62, h, sstep(.4, 2.2, Math.hypot(px, pz)));
  const dis = Math.max(Math.abs(x), Math.abs(z)) - KOY; if (dis > 0) h = disari(h, x, z, sstep(0, 5, dis));
  h = carve(h, x, z, STREAM, .95 + noise2(z, 4) * .1);
  h = carve(h, x, z, OUT, .8);
  const e = Math.hypot((x - POND.x) / POND.rx, (z - POND.z) / POND.rz) + (noise2(x * .7, z * .7) - .5) * .14;
  if (e < 1.25) h = Math.min(h, lerp(-1.05, h, sstep(.45, 1.22, e)));
  return h;
}

const streamD = (x, z) => { let d = 99; for (const L of [STREAM, OUT]) for (let i = 0; i < L.length - 1; i++) d = Math.min(d, segDist(x, z, L[i][0], L[i][1], L[i + 1][0], L[i + 1][1])[0]); return d; };
const water = {
  N: 260, S: .2, kay: 1, buz: 0, gate: 0, rain: 0, out: 0, outV: 0, outLevel: .2, flow: 0,
  init() {
    const n = this.N, c = n * n;
    for (const k of ['b', 'd', 'fx', 'fz', 'vx', 'vz', 'surf']) this[k] = new Float32Array(c);
    this.data = new Float32Array(c * 4);
    this.act = new Uint8Array(c); const act = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const k = j * n + i, x = this.wx(i), z = this.wx(j); this.b[k] = landH(x, z);
      const e = Math.hypot((x - POND.x) / POND.rx, (z - POND.z) / POND.rz);
      if (e < 1.35 || (z > -2 && x > 0 && x < 3.4 && z < 5) || (x > 8 && x < 14 && z > 4 && z < 8)) this.d[k] = Math.max(0, .3 - this.b[k]); else if (x > 13.5) for (let o = 3; o < OUT.length - 1; o++) { const [D, t] = segDist(x, z, OUT[o][0], OUT[o][1], OUT[o + 1][0], OUT[o + 1][1]); if (D < 1.3) this.d[k] = Math.max(this.d[k], lerp(OUT[o][2], OUT[o + 1][2], t) + .36 - this.b[k]); }
      if (e < 1.7 || streamD(x, z) < 2.9) act.push(k); this.act[k] = act.at(-1) === k ? 1 : 0;
    }
    this.ak = Int32Array.from(act); this.src = []; const j0 = Math.round((-12.7 + HALF) / this.S); // su yalnız yatağında hesaplanır
    for (let j = j0; j < j0 + 4; j++) for (let i = 0; i < n; i++) if (Math.abs(this.wx(i) - 1.5) < .55) this.src.push(j * n + i);
    this.tex = new THREE.DataTexture(this.data, n, n, THREE.RGBAFormat, THREE.FloatType);
    this.durul();
  },
  // suyun yatağına oturması uzun hesap ister; sonucu cihazda saklanır, arazi değişmedikçe yeniden hesaplanmaz
  durul() {
    const A = this.ak, m = A.length; let h = m; for (let c = 0; c < m; c += 3) h = (h * 31 + Math.round(this.b[A[c]] * 1e5)) | 0;
    try { const [k, o, v] = JSON.parse(localStorage.getItem('degirmen-su') || '[]'); if (k === h) { const s = atob(v), B = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) B[i] = s.charCodeAt(i); const F = new Float32Array(B.buffer); if (F.length === m * 5 && o.every(Number.isFinite) && F.every(Number.isFinite)) { ['d', 'fx', 'fz', 'vx', 'vz'].forEach((q, j) => { for (let c = 0; c < m; c++) this[q][A[c]] = F[j * m + c]; }); [this.out, this.outV, this.outLevel] = o; return; } } } catch { }
    for (let i = 0; i < 1500; i++) this.step(1 / 60);
    try { const F = new Float32Array(m * 5); ['d', 'fx', 'fz', 'vx', 'vz'].forEach((q, j) => { for (let c = 0; c < m; c++) F[j * m + c] = this[q][A[c]]; }); const B = new Uint8Array(F.buffer); let s = ''; for (let i = 0; i < B.length; i += 8192) s += String.fromCharCode(...B.subarray(i, i + 8192)); localStorage.setItem('degirmen-su', JSON.stringify([h, [this.out, this.outV, this.outLevel], btoa(s)])); } catch { }
  },
  wx(i) { return -HALF + (i + .5) * this.S; },
  gi(x) { return clamp((x + HALF) / this.S - .5, 0, this.N - 1.001); },
  step(dt) {
    const { N: n, S: s, b, d, fx, fz, vx, vz, ak, act } = this, g = 9.8, A = ak.length, s2 = s * s;
    const rate = lerp(.62, .02, this.gate) * this.kay + this.rain * .25;
    for (const k of this.src) d[k] += rate * dt / (this.src.length * s2);
    // yüzey eğimi akıyı hızlandırır, sürtünme yavaşlatır
    for (let c = 0; c < A; c++) {
      const k = ak[c], hk = b[k] + d[k];
      if (k % n < n - 1 && act[k + 1]) {
        const q = k + 1; if (d[k] < .002 && d[q] < .002) fx[k] = 0; else {
          const hq = b[q] + d[q], a = Math.max(hk, hq) - Math.max(b[k], b[q]);
          if (a <= 0) fx[k] = 0; else { const f = fx[k] + dt * g * a * (hk - hq), u = Math.abs(f) / (s * a); fx[k] = f / (1 + dt * (.12 + .11 * u / Math.pow(a, 1.1))); }
        }
      } else fx[k] = 0;
      const q = k + n; if (act[q]) {
        if (d[k] < .002 && d[q] < .002) fz[k] = 0; else {
          const hq = b[q] + d[q], a = Math.max(hk, hq) - Math.max(b[k], b[q]);
          if (a <= 0) fz[k] = 0; else { const f = fz[k] + dt * g * a * (hk - hq), u = Math.abs(f) / (s * a); fz[k] = f / (1 + dt * (.12 + .11 * u / Math.pow(a, 1.1))); }
        }
      } else fz[k] = 0;
    }
    // doğu kenarından taşma
    let out = 0, ow = 0, lev = 0;
    for (let j = 0; j < n; j++) { const k = j * n + n - 1, dd = d[k]; if (dd > .01) { const q = Math.min(dd * s2 * .5, dd * Math.sqrt(g * dd) * .8 * s * dt); d[k] -= q / s2; out += q / dt; ow += dd; lev += dd * (b[k] + dd); } }
    this.out = lerp(this.out, out, .05); if (ow) { this.outV = lerp(this.outV, out / (ow * s), .05); this.outLevel = lerp(this.outLevel, lev / ow, .05); }
    // hücreden var olandan fazla su çıkamaz
    const sc = this.surf;
    for (let c = 0; c < A; c++) {
      const k = ak[c]; let o = 0;
      if (fx[k] > 0) o += fx[k]; if (fz[k] > 0) o += fz[k];
      if (fx[k - 1] < 0) o -= fx[k - 1]; if (fz[k - n] < 0) o -= fz[k - n];
      sc[k] = o > 0 ? Math.min(1, d[k] * s2 / (o * dt)) : 1;
    }
    for (let c = 0; c < A; c++) { const k = ak[c]; if (fx[k]) fx[k] *= fx[k] > 0 ? sc[k] : sc[k + 1]; if (fz[k]) fz[k] *= fz[k] > 0 ? sc[k] : sc[k + n]; }
    for (let c = 0; c < A; c++) {
      const k = ak[c], l = fx[k - 1], t = fz[k - n];
      d[k] = Math.max(0, d[k] + dt * (l - fx[k] + t - fz[k]) / s2);
      const w = d[k] > .012 ? 1 / (s * Math.max(d[k], .05)) : 0;
      vx[k] = clamp((l + fx[k]) * .5 * w, -5, 5); vz[k] = clamp((t + fz[k]) * .5 * w, -5, 5);
    }
  },
  upload() {
    const { N: n, b, d, vx, vz, data, ak } = this;
    if (!this.yuk) { this.yuk = 1; for (let k = 0; k < n * n; k++) data[k * 4] = b[k] - .3; }
    for (let c = 0; c < ak.length; c++) {
      const k = ak[c]; let y = b[k] + d[k], dd = d[k];
      if (dd < .012) {                   // kuru hücre: kıyı çizgisi pürüzsüz çıksın diye komşu yüzeyi uzat
        let a = 0, m = 0;
        for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) { const q = k + v * n + u; if (d[q] >= .012) { a += b[q] + d[q]; m++; } }
        y = m ? Math.min(a / m, b[k] + .02) : b[k] - .3; dd = 0;
      }
      data[k * 4] = y; data[k * 4 + 1] = dd; data[k * 4 + 2] = vx[k]; data[k * 4 + 3] = vz[k];
    }
    this.tex.needsUpdate = true;
  },
  // çift doğrusal örnekleme; sonuç: W.y, W.d, W.vx, W.vz
  sample(x, z) {
    const n = this.N, a = this.gi(x), c = this.gi(z), i = a | 0, j = c | 0, f = a - i, g = c - j, k = j * n + i;
    const w0 = (1 - f) * (1 - g), w1 = f * (1 - g), w2 = (1 - f) * g, w3 = f * g, d = this.d, b = this.b;
    W.d = d[k] * w0 + d[k + 1] * w1 + d[k + n] * w2 + d[k + n + 1] * w3;
    W.y = W.d + b[k] * w0 + b[k + 1] * w1 + b[k + n] * w2 + b[k + n + 1] * w3;
    W.vx = this.vx[k]; W.vz = this.vz[k]; return W;
  },
  // hacmi koruyan halka: ortası çukur, çevresi kabarık
  splash(x, z, r, amt) {
    if (this.buz > .45 && Math.hypot(x - U.uDelik.value.x, z - U.uDelik.value.y) > .7) amt *= Math.max(0, 1 - this.buz * 1.3); if (amt <= 0) return;
    const n = this.N, s = this.S, R = Math.ceil(r * 2 / s), ci = Math.round((x + HALF) / s - .5), cj = Math.round((z + HALF) / s - .5);
    let sum = 0; const L = [];
    for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) {
      const u = ci + i, v = cj + j; if (u < 1 || v < 1 || u > n - 2 || v > n - 2) continue;
      const k = v * n + u; if (this.d[k] < .06) continue;
      const q = (i * i + j * j) * s * s / (r * r), w = (1 - q) * Math.exp(-q); L.push(k, w); sum += w;
    }
    const m = L.length / 2; if (!m) return; sum /= m;
    for (let i = 0; i < L.length; i += 2) { const k = L[i]; this.d[k] = Math.max(.01, this.d[k] - clamp((L[i + 1] - sum) * amt, -.15, this.d[k] * .5)); }
  },
  push(x, z, fx, fz) {
    const i = Math.round(this.gi(x)), j = Math.round(this.gi(z)), k = j * this.N + i; if (this.d[k] < .04) return;
    this.fx[k] += fx; this.fz[k] += fz; if (i) this.fx[k - 1] += fx; if (j) this.fz[k - this.N] += fz;
  }
};
const W = { y: 0, d: 0, vx: 0, vz: 0 };
