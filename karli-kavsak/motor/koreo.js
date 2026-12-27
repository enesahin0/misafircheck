// Koreografi: kalabalık bir salonda kimin ne zaman nereden yürüyeceği baştan hesaplanır, sahne yalnız zamana bakar. Aynı an her zaman aynı karedir.
class Koreo {
  // uzak(x, y): en yakın engelin kenarına uzaklık, içerideyse eksi
  constructor([x0, y0, x1, y1], uzak, q = .2) { const W = Math.ceil((x1 - x0) / q), H = Math.ceil((y1 - y0) / q); Object.assign(this, { x0, y0, q, W, H, uzak }); this.d = Float32Array.from({ length: W * H }, (_, i) => uzak(x0 + (i % W + .5) * q, y0 + (((i / W) | 0) + .5) * q)); }
  nok(i) { return [this.x0 + (i % this.W + .5) * this.q, this.y0 + (((i / this.W) | 0) + .5) * this.q]; }
  yakin(x, y, r) { let e = -1, m = 1e9; for (let i = 0; i < this.d.length; i++) if (this.d[i] >= r) { const p = this.nok(i), u = Math.hypot(p[0] - x, p[1] - y) - Math.min(.3, this.d[i] - r) * .5; if (u < m) { m = u; e = i; } } return e; }
  // a'dan b'ye, engellerden r kadar uzak duran yumuşak yol
  // ek: yalnız bu yol için engeller [x, y, yarıçap], ayakta duran insanlar gibi
  yol(a, b, r = .3, ek = 0) {
    if (ek) { const u0 = this.uzak, K = Object.assign(Object.create(Koreo.prototype), this, { uzak: (x, y) => Math.min(u0(x, y), ...ek.map(e => Math.hypot(e[0] - x, e[1] - y) - e[2])) }); K.d = this.d.map((v, i) => { const p = this.nok(i); return Math.min(v, K.uzak(...p)); }); return K.yol(a, b, r); }
    const { W, H, d, q } = this, A = this.yakin(...a, r), B = this.yakin(...b, r), G = new Float32Array(W * H).fill(1e9), O = new Int32Array(W * H).fill(-1), Y = [[0, A]], hb = this.nok(B); G[A] = 0;
    const it = (f, i) => { let k = Y.length; Y.push([f, i]); while (k) { const p = (k - 1) >> 1; if (Y[p][0] <= Y[k][0]) break; [Y[p], Y[k]] = [Y[k], Y[p]]; k = p; } }, cek = () => { const t = Y[0], s = Y.pop(); if (Y.length) { Y[0] = s; let k = 0; for (;;) { let c = 2 * k + 1; if (c >= Y.length) break; if (c + 1 < Y.length && Y[c + 1][0] < Y[c][0]) c++; if (Y[k][0] <= Y[c][0]) break; [Y[k], Y[c]] = [Y[c], Y[k]]; k = c; } } return t; };
    while (Y.length) { const [, i] = cek(); if (i === B) break; const x = i % W, y = (i / W) | 0; for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) { const X = x + dx, V = y + dy, j = V * W + X; if ((!dx && !dy) || X < 0 || V < 0 || X >= W || V >= H || d[j] < r) continue; const g = G[i] + Math.hypot(dx, dy) * q * (1 + 3 * Math.max(0, r + .3 - d[j])); if (g < G[j] - 1e-6) { G[j] = g; O[j] = i; const p = this.nok(j); it(g + Math.hypot(p[0] - hb[0], p[1] - hb[1]), j); } } }
    let P = [b]; if (A !== B && O[B] < 0) return null; for (let i = B; i >= 0; i = O[i]) P.push(this.nok(i)); P.push(a); P.reverse(); P = Koreo.bol(P, .15);
    for (let k = 0; k < 60; k++) for (let i = 1; i < P.length - 1; i++) { const n = [(P[i - 1][0] + P[i + 1][0]) / 2, (P[i - 1][1] + P[i + 1][1]) / 2], u = this.uzak(...n); if (u >= r || u >= this.uzak(...P[i])) P[i] = n; } return P;
  }
  static bol(P, a) { const O = [P[0]]; for (let i = 1; i < P.length; i++) { const p = P[i - 1], s = P[i], L = Math.hypot(s[0] - p[0], s[1] - p[1]), n = Math.max(1, Math.round(L / a)); if (L > 1e-4) for (let k = 1; k <= n; k++) O.push([lerp(p[0], s[0], k / n), lerp(p[1], s[1], k / n)]); } return O; }
  // Parçalardan iz: {ad, dur, h} durur, {ad, bit, h} o ana kadar durur, {ad, yol, hiz} yürür; yola h yazılırsa yüzü hep o yana dönük, küçük adımlarla kayar. Saniyede 30 örnek
  static iz([x, y], h, L) {
    const D = 1 / 30, R = { x: [], y: [], h: [], f: [], g: [], s: [], b: [], P: L, bas: {} }, ac = a => Math.atan2(Math.sin(a), Math.cos(a)); let f = 0, g = 0;
    const yaz = (i, b) => { R.x.push(x); R.y.push(y); R.h.push(h); R.f.push(f); R.g.push(g); R.s.push(i); R.b.push(b); };
    L.forEach((p, i) => { const b = R.x.length * D; p.t0 = b; if (p.ad && R.bas[p.ad] === undefined) R.bas[p.ad] = b;
      if (p.yol) { const Q = Koreo.bol([[x, y], ...p.yol], .08), U = [0]; for (let k = 1; k < Q.length; k++) U.push(U[k - 1] + Math.hypot(Q[k][0] - Q[k - 1][0], Q[k][1] - Q[k - 1][1])); const T = U[U.length - 1], yer = s => { let k = 1; while (k < U.length - 1 && U[k] < s) k++; const w = clamp((s - U[k - 1]) / Math.max(1e-6, U[k] - U[k - 1]), 0, 1); return [lerp(Q[k - 1][0], Q[k][0], w), lerp(Q[k - 1][1], Q[k][1], w)]; }, hz = p.hiz || .9; let s = 0, n = 0, v = 0;
        while (s < T - .01 && n++ < 9000) { const i2 = yer(Math.min(T, s + .3)), yan = p.h !== undefined, dh = yan ? ac(p.h - h) : Math.hypot(i2[0] - x, i2[1] - y) > .03 ? ac(Math.atan2(i2[1] - y, i2[0] - x) - h) : 0; h += clamp(dh * 7 * D, -4 * D, 4 * D); const he = Math.min(hz, Math.sqrt(1.6 * (T - s)) + .06) * (yan ? 1 : Math.max(.12, Math.cos(clamp(dh, -1.5, 1.5)))); v += clamp(he - v, -2.4 * D, 1.5 * D); s = Math.min(T, s + v * D); [x, y] = yer(s); f += v * D * 4.4; g += (clamp(v / .8, 0, 1) * (yan ? .55 : 1) - g) * .25; yaz(i, b); } }
      else { const n = Math.max(0, Math.round((p.bit !== undefined ? p.bit - b : p.dur) / D)); for (let k = 0; k < n; k++) { if (p.h !== undefined) h += clamp(ac(p.h - h) * 4 * D, -2.4 * D, 2.4 * D); g *= .8; yaz(i, b); } } p.t1 = R.x.length * D; });
    R.sure = R.x.length * D; return R;
  }
  static an(R, t) { const n = R.x.length, q = clamp(t * 30, 0, n - 1.001), i = q | 0, j = Math.min(n - 1, i + 1), w = q - i, L = k => lerp(R[k][i], R[k][j], w); return { x: L('x'), y: L('y'), h: L('h'), f: L('f'), g: L('g'), p: R.P[R.s[i]], st: t - R.b[i] }; }
}
