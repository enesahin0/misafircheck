// Kır köşesi: moloz yığını, uzun kuru ot, sık yapraklı büyük ağaç. Küçük mekân (yogun 2) sahneleri için.
const KIRHURDA = (() => {
  const PI = Math.PI, PAS = rgb(112, 64, 42);
  // f'nin çizdiğini öne (p) ve yana (y) yatırır
  function egik(m, f, p, y, z) {
    const q = new Mesh(); f(q); const a = q.a, cp = Math.cos(p), sp = Math.sin(p), cy = Math.cos(y), sy = Math.sin(y), don = (x, Y, Z) => { const X = x * cp + Z * sp, W = -x * sp + Z * cp; return [X, Y * cy - W * sy, Y * sy + W * cy]; };
    for (let i = 0; i < a.length; i += STRIDE) { const b = a.slice(i, i + STRIDE), P = don(b[0], b[1], b[2]), N = don(b[3], b[4], b[5]); m.id = b[12]; m.vert([P[0], P[1], P[2] + z], N, [b[6], b[7], b[8]], b[9], b[10], b[11]); }
  }
  // Moloz yığını: toprak tümsek, üstünde kırık tuğla, kiremit, sıva ve beton parçası, birkaç kalas. R yarıçap, h tepe
  const TUG = [[142, 78, 56], [124, 66, 50], [158, 94, 68]].map(c => rgb(...c)), SIVA = [[150, 142, 128], [128, 122, 112], [170, 160, 142]].map(c => rgb(...c)), TAS = [[112, 106, 98], [92, 88, 84]].map(c => rgb(...c)), TOP = rgb(108, 90, 72);
  function moloz(m, R = 1.7, h = .95, seed = 4) {
    const r = rng(seed), sec = a => a[(r() * a.length) | 0], N = 18, k = Array.from({ length: N }, () => .84 + r() * .3), tepe = [.25, .1], z = q => h * Math.pow(Math.max(0, 1 - q), .95);
    const P = (q, i) => { const t = i / N * 2 * PI, d = R * q * (q > .2 ? k[i % N] : 1); return [Math.cos(t) * d * 1.25 + tepe[0] * (1 - q), Math.sin(t) * d * .85 + tepe[1] * (1 - q), z(q) * (.68 + k[(i * 5) % N] * .1) - (q === 1 ? .12 : 0)]; };
    m.id = 46; for (const [a, b] of [[1, .72], [.72, .42], [.42, .16], [.16, 0]]) for (let i = 0; i < N; i++) m.quad(P(a, i), P(a, i + 1), P(b, i + 1), P(b, i), TON(TOP, .84 + k[(i * 7) % N] * .22)); // tümsek
    for (let i = 0; i < 260; i++) { const t = r() * 2 * PI, q = Math.pow(r(), .55) * 1.1, x = Math.cos(t) * R * q * 1.25 + tepe[0] * (1 - q), y = Math.sin(t) * R * q * .85 + tepe[1] * (1 - q), T = r(), b = 1.5 - q * .6;
      const [a, e, c, C] = T < .42 ? [.13, .065, .05, sec(TUG)] : T < .6 ? [.15, .1, .018, TON(sec(TUG), 1.12)] : T < .84 ? [.1 + r() * .14, .08 + r() * .1, .04 + r() * .05, sec(SIVA)] : [.09 + r() * .1, .09 + r() * .07, .08 + r() * .06, sec(TAS)];
      m.id = i % 6 ? 0 : 47; m.at(x, y, 0, r() * 2 * PI, w => egik(w, u => u.box(-a * b, -e * b, -c, a * b, e * b, c, TON(C, 1.05 + r() * .5)), (r() - .5) * 1.1, (r() - .5) * 1.1, z(Math.min(1, q)) + c * .7 + .05)); }
    m.id = 48; for (const [x, y, a, l, p, zz] of [[-.5, -.5, .7, 1.15, -.5, .95], [-.75, .3, 2.2, 1.0, .42, .9], [.7, -.35, -.35, 1.1, .38, .85]]) m.at(x, y, 0, a, w => egik(w, u => { u.box(-l, -.07, -.03, l, .07, .03, rgb(158, 124, 88)); u.box(-l * .4, -.072, .03, -l * .3, .072, .034, rgb(66, 52, 42)); }, p, .2, zz)); // kalaslar
    for (const [x, y, e, f] of [[.1, .2, .35, -.2], [.28, .05, -.1, -.45]]) { m.beam([x, y, h * .8], [x + e * .5, y + f * .4, h + .28], .014, .013, PAS); m.beam([x + e * .5, y + f * .4, h + .28], [x + e, y + f, h + .2], .013, .012, PAS); } m.id = 0; // demir filizi
  }
  // Uzun kuru ot: kökü sabit, ucu rüzgârda. P: [x, y, boy, tel sayısı]
  const SAMAN = [[146, 126, 82], [126, 108, 72], [164, 144, 96], [108, 100, 66], [118, 92, 58]].map(c => rgb(...c));
  function ot(S, P, seed = 3) {
    const m = S.m, r = rng(seed), b0 = m.id; m.id = 0;
    for (const [x, y, h, n = 9] of P) { const g = groundH(x, y) - .04, C = SAMAN[(r() * SAMAN.length) | 0], yat = r() * 6.28; for (let i = 0; i < n; i++) {
      const a = r() * 6.28, d = Math.sqrt(r()) * (.1 + h * .17), e = h * (.1 + r() * .34), H = h * (.55 + r() * .5), k = .78 + r() * .44, c = TON(r() < .8 ? C : SAMAN[(r() * 5) | 0], k), bx = x + Math.cos(a) * d, by = y + Math.sin(a) * d, ex = Math.cos(a) * e * .7 + Math.cos(yat) * e * .5, ey = Math.sin(a) * e * .7 + Math.sin(yat) * e * .5, w = .026, X = [w * S2, -w * S2], p = (t, s, q = 1) => [bx + ex * t * t + X[0] * s * q, by + ey * t * t + X[1] * s * q, g + H * t * (1 - .12 * t * t)], sl = t => [0, t * t * h * .55];
      for (const [a0, a1] of [[0, .55], [.55, 1]]) m.quad(p(a0, -1), p(a0, 1), p(a1, 1, .8), p(a1, -1, .8), TON(c, a0 ? 1.08 : .74), { n: [0, 0, 1], mat: MAT.GOLGESIZ, uv: [sl(a0), sl(a0), sl(a1), sl(a1)] });
      if (i % 3 === 0 && h > .6) m.quad(p(.84, -1.9), p(.84, 1.9), p(1.04, 1.4), p(1.04, -1.4), TON(c, 1.28), { n: [0, 0, 1], mat: MAT.GOLGESIZ, uv: [sl(.84), sl(.84), sl(1), sl(1)] }); } } // başağı
    m.id = b0;
  }
  // Büyük ağaç: motorun ağacı, yaprağı k kat sık (küçük damgayla birlikte)
  function agac(S, f, x, y, h, seed, k = 3, o = {}) {
    const m = S.m, r = rng(seed), L = [], z = groundH(x, y) - .05, a = r() * 6.28, d = o.sac || .3; m.id = 2 + seed % 5; m.at(x, y, z, a, t => f(t, L, h, r, o)); m.id = 0; const n = L.length; for (let j = 1; j < k; j++) for (let i = 0; i < n; i += STRIDE) { const q = L.slice(i, i + STRIDE), t = .86 + r() * .28; for (const e of [0, 1, 2]) q[e] += (r() - .5) * 2 * d; for (const e of [6, 7, 8]) q[e] *= t; L.push(...q); }
    dik(S.leaves, L, x, y, z, a); if (!o.bos) S.posts.push({ x, y, r: .35, h: z + h * .4 });
  }
  return { moloz, ot, agac, egik };
})();
