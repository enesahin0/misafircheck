// Kır köşesi: çok eski traktör hurdası, uzun kuru ot, sık yapraklı büyük ağaç. Küçük mekân (yogun 2) sahneleri için.
const KIRHURDA = (() => {
  const PI = Math.PI, GS = { mat: MAT.GOLGESIZ }, PAS = rgb(112, 64, 42), KPAS = rgb(72, 44, 34), DEMIR = rgb(66, 58, 54), LAS = rgb(48, 46, 48), SAC = { mat: MAT.BOYA + 3 };
  // f'nin çizdiğini öne (p) ve yana (y) yatırır; boyalı sacın doku yerini de yatmadan önceki ölçüden verir
  function egik(m, f, p, y, z) {
    const q = new Mesh(); f(q); const a = q.a, cp = Math.cos(p), sp = Math.sin(p), cy = Math.cos(y), sy = Math.sin(y), don = (x, Y, Z) => { const X = x * cp + Z * sp, W = -x * sp + Z * cp; return [X, Y * cy - W * sy, Y * sy + W * cy]; };
    for (let i = 0; i < a.length; i += STRIDE) { const b = a.slice(i, i + STRIDE), P = don(b[0], b[1], b[2]), N = don(b[3], b[4], b[5]); if (b[9] >= 20 && b[9] < 40) { const ust = b[5] > .8; b[10] = 42.5 + (Math.abs(b[3]) > .8 ? b[1] + 3 : b[0]); b[11] = ust ? 10 + b[1] : b[2]; } m.id = b[12]; m.vert([P[0], P[1], P[2] + z], N, [b[6], b[7], b[8]], b[9], b[10], b[11]); }
  }
  // Lastik: eksen yanda. Altı yere oturunca yassılır, dişleri aralıklı koyu
  function teker(m, [x, y, z], r, w, o = {}) {
    const N = o.n || 20, yas = o.yas === undefined ? -9 : o.yas, hal = (s, k) => Array.from({ length: N }, (_, i) => { const t = i / N * 2 * PI, Z = z + Math.sin(t) * r * k, d = Math.max(0, yas - Z); return [x + Math.cos(t) * r * k * (1 + d * .5), y + s * (w / 2 + d * .35), Math.max(Z, yas)]; });
    const H = [[-.72, .52], [-1, .66], [-1, .92], [-.6, 1], [.6, 1], [1, .92], [1, .66], [.72, .52]].map(([s, k]) => hal(s, k)); for (let k = 1; k < H.length; k++) for (let i = 0; i < N; i++) { const j = (i + 1) % N; m.quad(H[k - 1][i], H[k - 1][j], H[k][j], H[k][i], k === 4 ? (i & 1 ? LAS : TON(LAS, .6)) : TON(LAS, k === 2 || k === 6 ? 1.18 : .9)); }
    for (const s of [-1, 1]) { const e = y + s * w * .3, R = hal(s, .52).map(p => [p[0], e, p[2]]), G = hal(s, .2).map(p => [p[0], e + s * .03, p[2]]), c = o.jant || PAS; for (let i = 0; i < N; i++) { const j = (i + 1) % N; if (o.delik && i % 5 === 2) continue; m.quad(R[i], R[j], G[j], G[i], TON(c, i % 5 === 0 ? .74 : 1), { n: [0, s, 0] }); } for (let i = 1; i < N - 1; i += 2) m.quad(G[0], G[i], G[i + 1], G[Math.min(i + 2, N - 1)], KPAS, { n: [0, s, 0] }); }
  }
  // Traktör: dar burunlu, üstü açık. Ön sol tekeri çıkmış, burnu o yana çökmüş; kaputun o yanı sökük, motoru görünüyor
  function traktor(m, renk = rgb(96, 116, 120)) {
    const B = renk, r = rng(9);
    egik(m, q => {
      q.id = 40; q.box(-1.05, -.2, .5, 1.5, .2, .9, DEMIR); q.box(-1.05, -.62, .56, -.5, .62, .86, KPAS); q.box(.2, -.24, .78, 1.3, .24, 1.2, TON(DEMIR, .8)); // gövde, aks, motor
      for (let i = 0; i < 4; i++) { q.box(.34 + i * .22, -.3, .96, .44 + i * .22, -.22, 1.16, i === 2 ? PAS : TON(DEMIR, 1.35)); } q.beam([.3, -.31, 1.0], [1.2, -.31, .96], .035, .035, PAS); q.box(.5, -.34, .62, .86, -.2, .8, PAS);
      const K = [[.3, .84], [.31, 1.24], [.22, 1.4], [0, 1.45], [-.22, 1.4], [-.31, 1.24]], x0 = -.02, x1 = 1.62; q.id = 41; for (let i = 1; i < K.length; i++) { const [a, b] = K[i - 1], [c, d] = K[i], s = i === 5 ? .42 : 1; for (const [u, v] of [[x0, .8], [.8, x1]]) { const k = (u, e) => e; q.quad([u, a, b], [v, a, b], [v, c, lerp(b, d, i === 5 && u < .5 ? .7 : 1)], [u, c, lerp(b, d, i === 5 && u < .5 ? .4 : 1)], TON(B, i > 1 && i < 5 ? 1.12 : .92), { ...SAC, n: V.norm([0, (a + c) / 2, i > 1 && i < 5 ? .7 : .1]) }); } }
      q.quad([x0, -.31, .84], [x0, .31, .84], [x0, .22, 1.4], [x0, -.22, 1.4], TON(B, .6), SAC); q.id = 42; q.box(1.6, -.3, .72, 1.72, .3, 1.42, B, SAC); q.box(1.715, -.22, .8, 1.74, .22, 1.34, rgb(34, 30, 30)); for (const z of [.9, 1.02, 1.14, 1.26]) q.box(1.735, -.22, z, 1.75, .22, z + .035, PAS); q.box(1.735, -.02, .8, 1.76, .02, 1.34, TON(B, .9)); // burun, ızgara
      for (const y of [-.4, .4]) { q.beam([1.42, y * .7, 1.14], [1.42, y, 1.2], .03, .03, KPAS); q.beam([1.36, y, 1.2], [1.54, y, 1.2], .1, .11, TON(B, .8)); q.box(1.54, y - .07, 1.13, 1.56, y + .07, 1.27, y < 0 ? rgb(26, 24, 26) : rgb(150, 146, 130)); } // bir farı kör
      q.beam([.72, .1, 1.4], [.72, .1, 1.86], .04, .04, PAS); q.beam([.72, .1, 1.86], [.62, .16, 2.14], .04, .045, KPAS); // eğri egzoz
      q.beam([.0, 0, 1.3], [-.42, 0, 1.52], .025, .022, KPAS); { const c = [-.44, 0, 1.53], n = V.norm([-.42, 0, .22]), a = [0, 1, 0], b = V.cross(n, a); for (let i = 0; i < 12; i++) { const P = k => { const t = k / 12 * 2 * PI; return [0, 1, 2].map(j => c[j] + (a[j] * Math.cos(t) + b[j] * Math.sin(t)) * .23); }; q.beam(P(i), P(i + 1), .018, .018, rgb(44, 40, 40)); if (i % 4 === 0) q.beam(c, P(i), .012, .012, KPAS); } } // direksiyon
      q.beam([-.6, 0, .86], [-1.0, 0, 1.06], .04, .03, PAS); q.halka([[1.04, -1.0, 0, .12, .14], [1.08, -1.0, 0, .21, .23], [1.15, -1.02, 0, .22, .24]], PAS, {}, 12); q.halka([[1.151, -1.0, 0, .16, .18], [1.152, -1.0, 0, .16, .18]], KPAS, {}, 12); q.beam([-1.2, -.14, 1.14], [-1.28, -.12, 1.34], .03, .03, PAS); q.beam([-1.2, .14, 1.14], [-1.28, .12, 1.34], .03, .03, PAS); q.beam([-1.28, -.16, 1.34], [-1.28, .16, 1.34], .035, .035, PAS); // demir oturak
      q.box(-.5, -.52, .62, .1, -.2, .66, PAS); q.box(-.5, .2, .62, .1, .52, .66, PAS); for (const [a, b] of [[-.2, -.3], [-.1, .3]]) q.beam([a, b, .7], [a + .1, b, 1.2], .02, .02, KPAS); // basamak, kollar
      for (const s of [-1, 1]) { const y = s * .74, R = .84, N = 9; for (let i = 0; i < N; i++) { if (s < 0 && i > 6) continue; const P = (k, e) => { const t = lerp(.16, .84, k / N) * PI; return [-.78 + Math.cos(t) * R, y + e, .72 + Math.sin(t) * R]; }; const A = P(i, -.19), C = P(i + 1, -.19), D = P(i + 1, .19), E = P(i, .19), c = TON(B, i % 3 ? 1 : .86); q.id = 43; q.quad(A, E, D, C, c, { mat: MAT.BOYA + 3, n: V.norm([A[0] + .78, 0, A[2] - .72]) }); q.quad(P(i, s * .19), P(i + 1, s * .19), [P(i + 1, 0)[0], y + s * .19, P(i + 1, 0)[2] - .1], [P(i, 0)[0], y + s * .19, P(i, 0)[2] - .1], TON(c, .7), { n: [0, s, 0] }); } } // çamurluklar, biri kopuk
      q.id = 44; teker(q, [-.78, -.74, .72], .74, .32, { yas: .13, jant: PAS }); teker(q, [-.78, .74, .72], .74, .32, { yas: .1, jant: KPAS }); q.id = 45; q.beam([1.3, -.6, .5], [1.3, .6, .46], .05, .05, KPAS); teker(q, [1.3, .64, .4], .36, .17, { n: 14, yas: .1, jant: PAS }); q.beam([1.3, -.6, .5], [1.3, -.7, .44], .05, .03, PAS); q.beam([-1.05, 0, .56], [-1.5, .04, .5], .045, .035, PAS);
    }, .075, .085, -.16);
    m.id = 46; m.at(1.7, -1.35, -.05, .5, q => egik(q, w => teker(w, [0, 0, 0], .36, .17, { n: 14, jant: KPAS }), 0, PI / 2 + .45, .17)); m.id = 0; // çıkan ön teker yanında, otun içinde yatıyor
    for (let i = 0; i < 5; i++) { const a = r() * 6.28, d = 1.5 + r() * .7; m.beam([Math.cos(a) * d, Math.sin(a) * d * .8, .03], [Math.cos(a) * d + .3, Math.sin(a) * d * .8 + .1 - r() * .3, .06], .03, .02, i & 1 ? PAS : KPAS); }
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
  return { traktor, ot, agac, teker, egik };
})();
