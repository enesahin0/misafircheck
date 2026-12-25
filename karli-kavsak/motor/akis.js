// Akan dünya: bitmeyen yol. Pencere hep ±64 metredir; araç ilerledikçe 16 metrelik dilimler hâlinde altından kayar.
// Arkadaki dilim silinir, önde yenisi örülür. Yeni dilim kare aralarında azar azar hazırlanır, kayma tek karede olur.
// Sahne tanımı: SN.akis = { merkez(X), kot(X), ham(X, y, d), boya(X, y, d, s, g, z), *dilim(S, X, r) }. X dünyadaki yer (m), hep artar.
const DILIM = 16, DSUT = DILIM * 2, DPX = DILIM * 8;
class Akis {
  constructor(R, sn, bas = 0) {
    this.R = R; this.sn = sn; this.T = sn.akis; this.sc = { boxes: [], posts: [] }; this.D = []; this.X0 = bas - 144; this.uc = this.X0 + 30; this.is = null; this.ms = 0; R.dilim = []; const N = ZN * ZN;
    R.setGround(new Uint8Array(HRES * HRES * 4)); ARZ = sn.arz = { Z: new Float32Array(N), D: new Float32Array(N).fill(99), S: new Float32Array(N), Y: new Float32Array(N), w: sn.yari, P: [], sB: 0, L: 1e9, s0: 0, s1: 0 };
    for (let i = 0; i < 9; i++) this.kay(null); }
  // Yolun yarım metrelik örnekleri; x pencereye göredir
  ornek(P, X0, son) { const m = this.T.merkez, e = .25; while (this.uc - X0 < son) { const X = this.uc, k = (m(X + e) - m(X - e)) / (2 * e), l = Math.hypot(1, k), x = X - X0, y = m(X), [u, v] = UV(x, y); P.push({ x, y, z: this.T.kot(X), tx: 1 / l, ty: k / l, u, v }); this.uc += .5 / l; } }
  *hazirla() {
    const E = this.sn.arz, X0 = this.X0 + DILIM, T = this.T, sn = this.sn, A = { ...E, Z: new Float32Array(ZN * ZN), D: new Float32Array(ZN * ZN).fill(99), S: new Float32Array(ZN * ZN), Y: new Float32Array(ZN * ZN) }, a = ZN - DSUT;
    let at = 0; while (at < E.P.length - 1 && E.P[at].x - DILIM < -84) at++; A.P = E.P.slice(at).map(p => { const x = p.x - DILIM, [u, v] = UV(x, p.y); return { ...p, x, u, v }; }); A.sB = E.sB + at / 2; this.ornek(A.P, X0, 82);
    for (const k of ['Z', 'D', 'S', 'Y']) for (let j = 0; j < ZN; j++) A[k].set(E[k].subarray(j * ZN + DSUT, j * ZN + ZN), j * ZN);
    A.P.forEach((p, k) => { if (p.x < 32) return; const ci = Math.round((p.x + 64) * 2), cj = Math.round((p.y + 64) * 2), R = 30, s = A.sB + k / 2; for (let j = Math.max(0, cj - R); j <= Math.min(ZN - 1, cj + R); j++) for (let i = Math.max(a, ci - R); i <= Math.min(ZN - 1, ci + R); i++) { const dx = i / 2 - 64 - p.x, dy = j / 2 - 64 - p.y, d = Math.hypot(dx, dy), o = j * ZN + i; if (d < Math.abs(A.D[o])) { A.D[o] = p.tx * dy - p.ty * dx < 0 ? -d : d; A.S[o] = s + dx * p.tx + dy * p.ty; A.Y[o] = p.z; } } });
    yield; const b0 = sn.banket || .6, b1 = sn.sev || 7; for (let j = 0; j < ZN; j++) { for (let i = a; i < ZN; i++) { const o = j * ZN + i, X = X0 + i / 2 - 64, y = j / 2 - 64, d = Math.abs(A.D[o]); let z = T.ham(X, y, y - T.merkez(X)); if (d < 15) z = lerp(A.Y[o], z, smooth(A.w + b0, Math.min(14.5, A.w + b1), d)); if (T.son) z = T.son(z, X, y, A.D[o], A.S[o]); A.Z[o] = z; } if (j % 64 === 63) yield; }
    const ic = A.P.findIndex(p => p.x > -57.5); let son = A.P.length - 1; while (son > 0 && A.P[son].x > 57.5) son--; A.s0 = A.sB + Math.max(0, ic) / 2; A.s1 = A.sB + son / 2; this.A = A; yield;
    // zemin dokusu: 8 texel/m
    const px = this.px = new Uint8Array(DPX * HRES * 4), gi = Math.round((X0 + 48) * 8); for (let j = 0; j < HRES; j++) { const y = (j + .5) / 8 - 64; for (let i = 0; i < DPX; i++) { const x = 48 + (i + .5) / 8, [d, s] = yolda(ARZ, x, y), c = T.boya(X0 + x, y, d, s, NO.h(gi + i, j), x), o = (j * DPX + i) * 4; px[o] = c[0]; px[o + 1] = c[1]; px[o + 2] = c[2]; px[o + 3] = 255; } if (j % 24 === 23) yield; }
    const S = this.S = Object.assign(Object.create(Scene.prototype), { m: new Mesh(), leaves: [], boxes: [], posts: [], lights: [], halos: [], chimneys: [], fires: [], esyaL: [], nid: 10 + Math.abs(X0 / DILIM * 7 | 0) % 30, X0 });
    const m = S.m, W = [1, 1, 1], M = MAT.ZEMIN + MAT.GOLGESIZ, Z = A.Z, e = .6; for (let i = 112; i < 128; i++) { for (let j = 0; j < 128; j++) { const x = i - 64, y = j - 64, q = [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]], p = q.map(b => [b[0], b[1], izgara(Z, b[0], b[1])]), n = q.map(b => b[0] > 63 ? [-(T.ham ? (izgara(Z, b[0], b[1]) - izgara(Z, b[0] - e, b[1])) / e : 0), (izgara(Z, b[0], b[1] - e) - izgara(Z, b[0], b[1] + e)) / (2 * e), 1] : [(izgara(Z, b[0] - e, b[1]) - izgara(Z, b[0] + e, b[1])) / (2 * e), (izgara(Z, b[0], b[1] - e) - izgara(Z, b[0], b[1] + e)) / (2 * e), 1]).map(V.norm); for (const c of (i + j) & 1 ? [0, 1, 2, 0, 2, 3] : [0, 1, 3, 1, 2, 3]) m.vert(p[c], n[c], W, M, 0, 0); } if (i & 1) yield; }
    yield* T.dilim(S, X0 + 48, rng((X0 / DILIM * 7919) >>> 0)); yield; m.id = 0; katila(S, (x, y) => Math.abs(yolda(ARZ, x, y)[0]) < sn.yari * .8); yield; this.fm = new Float32Array(m.a); this.fy = new Float32Array(S.leaves); S.m = null; S.leaves = null; }
  // ms kadar iş yapar; bitince true
  calis(ms) { if (!this.is) { this.is = this.hazirla(); this.bitti = 0; this.A = null; } if (this.bitti) return true; const E = ARZ, t = performance.now(); do { if (this.A) ARZ = this.A; const r = this.is.next(); ARZ = E; if (r.done) return this.bitti = true; } while (performance.now() - t < ms); return false; }
  kay(g) { // pencere 16 m ileri
    this.calis(1e9); const R = this.R, S = this.S; ARZ = this.sn.arz = this.A; this.X0 += DILIM; R.kok = [this.X0, 0, 0];
    R.zeminKaydir(DPX, this.px); R.setArazi(ARZ.Z, ZN); R.dag = 0; for (const d of R.dilim) d.x -= DILIM; for (const s of this.D) { for (const b of s.boxes) { b[0] -= DILIM; b[3] -= DILIM; } for (const p of s.posts) { p.x -= DILIM; if (p.tree) p.tree.x -= DILIM; } for (const c of s.chimneys) c[0] -= DILIM; for (const h of s.halos) h[0] -= DILIM; for (const l of s.lights) l.p[0] -= DILIM; }
    R.dilim.push(R.dilimYap(this.fm, this.fy)); this.D.push(S); if (this.D.length > 8) { this.D.shift(); R.dilimSil(R.dilim.shift()); } if (this.D.length === 8) R.dilimGolge(); this.is = null; this.px = this.fm = this.fy = null; this.sn.yeniS = ARZ.s0 + 48;
    if (g) { this.tasi(g); this.canla(g, S, 0); } }
  // Oyundaki her şey pencereyle birlikte geri alınır
  tasi(g) {
    const k = DILIM, u = new Set(), a = p => { if (p && !u.has(p)) { u.add(p); p[0] -= k; } };
    for (const b of g.phys.bodies) { a(b.p); a(b.cak); a(b.home); for (const w of b.vehicle ? b.vehicle.wheels : []) { a(w.c); a(w.last); } } for (const b of g.yikik || []) { a(b.p); a(b.home); } for (const p of g.parts) a(p.p); for (const p of g.soft) a(p.p); for (let i = 0; i < g.tracks.length; i += 10) g.tracks[i] -= k; a(g.kt); a(g.camT); a(g.R.cam); a(g.atX); for (const h of g.halka) h.x -= k; for (const p of g.kisi) { p.x -= k; if (p.hx !== undefined) p.hx -= k; }
    if (g.yasam) for (const s of g.yasam.kus) { s.x -= k; for (const b of s.b) { b.x -= k; if (b.X !== undefined) { b.X -= k; b.px -= k; } } }
    this.esle(g); }
  canla(g, s, x) { for (const f of s.canli || []) f(g, x); }
  esle(g) { const c = g.scene; for (const k of ['boxes', 'posts', 'lights', 'halos', 'chimneys']) c[k] = this.D.flatMap(s => s[k]); g.phys.boxes = c.boxes.concat([[-70, -70, -60, -63.6, 70, 90], [63.6, -70, -60, 70, 70, 90], [-70, 63.6, -60, 70, 70, 90], [-70, -70, -60, 70, -63.6, 90]]); g.phys.posts = c.posts; g.phys.bodies = g.phys.bodies.filter(b => b.p[0] > -55 || b === g.player); g.kisi = g.kisi.filter(p => p.x > -61); if (g.yasam) g.yasam.kus = g.yasam.kus.filter(s => s.x > -61); }
  // Kare başına: odak pencerenin ortasını geçince kaydır; arada yeni dilimi hazırla
  adim(g) { const x = g.icer ? g.player.p[0] : g.auto || g.player.gone ? g.kt[0] : g.player.p[0]; if (x > (g.icer ? -20 : 8)) this.kay(g); else this.calis(g.dilimMs || 2.2); }
}
