// Sahneye duran, ayrıntılı eski araçlar: beyaz Toros ve branda tavanlı cip. Yerel x ileri, y sol, z yukarı; tekerler z = 0'a basar.
const ESKI = (() => {
  const L3 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
  // gövde: kesit dizisi [x, alt z, bel z, üst z, alt yarı en, bel yarı en, üst yarı en]
  function govde(q, D, A, U, T) {
    for (let i = 0; i < D.length - 1; i++) {
      const a = D[i], b = D[i + 1]; for (const s of [-1, 1]) { const P = (d, k) => [d[0], s * d[4 + k], d[1 + k]], f = (k, c) => s < 0 ? q.quad(P(a, k), P(b, k), P(b, k + 1), P(a, k + 1), c) : q.quad(P(b, k), P(a, k), P(a, k + 1), P(b, k + 1), c); f(0, A); f(1, U); }
      q.quad([a[0], -a[6], a[3]], [b[0], -b[6], b[3]], [b[0], b[6], b[3]], [a[0], a[6], a[3]], T);
    }
    for (const [d, s] of [[D[0], -1], [D[D.length - 1], 1]]) for (const k of [0, 1]) { const y = [d[4 + k] * s, d[5 + k] * s], z = [d[1 + k], d[2 + k]]; q.quad([d[0], -y[0], z[0]], [d[0], y[0], z[0]], [d[0], y[1], z[1]], [d[0], -y[1], z[1]], k ? U : A); }
  }
  // dört köşeli bir yüzün üstüne oturan parça: s boyuna, t yukarı (0..1)
  const yuz = (q, a, b, c, d, n) => (s0, s1, t0, t1, k, col, em, e = 0) => { const P = (s, t) => L3(L3(a, b, s), L3(d, c, s), t).map((v, i) => v + n[i] * k); q.quad(P(s0, t0), P(s1, t0), P(s1 - e, t1), P(s0 + e, t1), col, { n, emis: em || 0 }); };
  function teker(q, x, y, r, en, jant, s, kapak) { // s: dışa bakan yan
    const N = 14, p = (i, R, yy) => [x + Math.cos(i / N * 6.2832) * R, yy, r + Math.sin(i / N * 6.2832) * R], n = [0, s, 0], K = rgb(38, 38, 38), y1 = y - s * en;
    for (let i = 0; i < N; i++) { const a = (i + .5) / N * 6.2832; q.quad(p(i, r, y), p(i + 1, r, y), p(i + 1, r, y1), p(i, r, y1), rgb(30, 30, 30), { n: [Math.cos(a), 0, Math.sin(a)] }); q.quad(p(i, r, y), p(i + 1, r, y), p(i + 1, r * .62, y + s * .01), p(i, r * .62, y + s * .01), K, { n }); q.quad(p(i, r * .6, y + s * .015), p(i + 1, r * .6, y + s * .015), p(i + 1, r * .18, y + s * .03), p(i, r * .18, y + s * .03), kapak || i % 2 ? jant : TON(jant, .78), { n, emis: kapak ? .1 : 0 }); q.quad(p(i, r * .18, y + s * .035), p(i + 1, r * .18, y + s * .035), [x, y + s * .035, r], [x, y + s * .035, r], TON(jant, kapak ? .92 : .55), { n, emis: kapak ? .1 : 0 }); }
  }
  const davlumbaz = (q, x, z, R, y, s, c) => { for (let i = 0; i < 9; i++) { const A = lerp(-.25, 3.39, i / 9), B = lerp(-.25, 3.39, (i + 1) / 9); q.quad([x, y, z], [x + Math.cos(A) * R, y, z + Math.sin(A) * R], [x + Math.cos(B) * R, y, z + Math.sin(B) * R], [x, y, z], c, { n: [0, s, 0] }); } };

  // dik yuvarlak (far gibi): x yüzeyinde, öne bakar
  const daire = (q, x, y, z, R, c, e = 0) => { for (let i = 0; i < 10; i++) { const a = i / 10 * 6.2832, b = (i + 1) / 10 * 6.2832; q.quad([x, y, z], [x, y + Math.cos(a) * R, z + Math.sin(a) * R], [x, y + Math.cos(b) * R, z + Math.sin(b) * R], [x, y, z], c, { n: V.norm([.5, 0, .86]), emis: e, mat: MAT.GOLGESIZ }); } };

  // Toros: uzun alçak kaput, eğik ön cam, arkaya dik inen cam ve alçalan bagaj; yanda belirgin kat çizgisi, siyah çepeçevre tampon, dört yuvarlak far
  function toros(q, o = {}) {
    const C = o.renk || rgb(214, 212, 200), SI = rgb(36, 36, 37), SIY = rgb(26, 26, 27), CAM = rgb(52, 62, 66), CAMA = rgb(132, 146, 148), TOZ = rgb(128, 118, 100), U = TON(C, 1.05), CZ = TON(C, .6), alt = C.map((v, i) => lerp(v, TOZ[i], .22) * .98), SB = SI.map((v, i) => lerp(v, TOZ[i], .16));
    govde(q, [[-2.10, .30, .71, .86, .70, .75, .66], [-2.0, .26, .73, .90, .76, .80, .69], [-1.5, .24, .74, 1.03, .77, .81, .71], [-1.1, .24, .745, 1.0, .77, .81, .71], [.9, .24, .735, .985, .77, .81, .71], [1.6, .25, .69, .875, .76, .80, .68], [2.03, .28, .665, .785, .73, .775, .63], [2.11, .32, .655, .755, .71, .75, .61]], alt, C, U);
    q.box(-1.9, -.62, .15, 1.9, .62, .28, SIY);
    const ZB = 1.0, YE = z => lerp(.712, .57, (z - ZB) / .43), TK = [[-1.03, 1.455], [.02, 1.47], [.40, 1.415]], TU = [[-.97, 1.495], [.0, 1.512], [.32, 1.458]]; // tavan kenarı ve tavan
    for (const s of [-1, 1]) {
      const n = V.norm([0, s, .33]), P = (x, z, k = 0) => [x, s * (YE(z) + k), z], W = (a, b, c, d, col, k = .012, em = 0) => q.quad(P(a[0], a[1], k), P(b[0], b[1], k), P(c[0], c[1], k), P(d[0], d[1], k), col, { n, emis: em });
      W([-1.5, 1.02], [.02, .98], [.02, 1.47], [-1.03, 1.455], C, 0); W([.02, .98], [.88, .97], [.40, 1.415], [.02, 1.47], C, 0);
      W([-1.02, 1.005], [-.25, 1.0], [-.25, 1.40], [-.79, 1.395], CAM, .012, .02); W([-.10, 1.0], [.69, .995], [.33, 1.36], [-.10, 1.40], CAM, .012, .02); // arka ve ön kapı camı
      W([-.74, 1.07], [-.60, 1.07], [-.60, 1.37], [-.68, 1.37], CAMA, .016, .03); W([-.02, 1.07], [.10, 1.07], [.10, 1.37], [-.02, 1.37], CAMA, .016, .03);
      W([-1.44, 1.06], [-1.12, 1.055], [-1.12, 1.12], [-1.38, 1.125], SIY, .014); // arka direkteki ızgara
      for (let i = 0; i < 2; i++) { const a = TK[i], b = TK[i + 1], c = TU[i + 1], d = TU[i]; q.quad(P(a[0], a[1]), P(b[0], b[1]), [c[0], s * .48, c[1]], [d[0], s * .48, d[1]], U, { n: V.norm([0, s * .6, .8]) }); q.quad(P(a[0], a[1] - .05, .014), P(b[0], b[1] - .05, .014), P(b[0], b[1] + .025, .014), P(a[0], a[1] + .025, .014), SI, { n }); } // tavan oluğu: ince siyah çizgi
      W([.80, .985], [.90, .985], [.43, 1.43], [.35, 1.43], SI, .014);
      // yan yüz: kapı araları, kolları, siyah çıta ve eşik
      const A = (x, z) => [x, s * (z < .74 ? lerp(.772, .818, (z - .24) / .5) : lerp(.818, .722, (z - .74) / .25)), z], G = (x0, x1, z0, z1, c) => q.quad(A(x0, z0), A(x1, z0), A(x1, z1), A(x0, z1), c, { n: [0, s, 0] });
      for (const x of [-1.11, -.175, .88]) { G(x, x + .025, .34, .74, TON(alt, .62)); G(x, x + .025, .74, .985, CZ); } G(-2.0, 2.0, .728, .75, TON(C, .86));
      for (const x of [-.86, .03]) { const y = [s * .755, s * .79]; q.box(x, Math.min(...y), .885, x + .2, Math.max(...y), .925, SI); q.box(x - .03, Math.min(...y), .89, x, Math.max(...y), .92, rgb(190, 190, 186)); }
      { const y = [s * .78, s * .825]; q.box(-.80, Math.min(...y), .455, 1.0, Math.max(...y), .515, SI); q.box(-.84, Math.min(...y), .19, 1.02, Math.max(...y), .325, SB); }
      { const y = [s * .74, s * .93]; q.box(.64, Math.min(...y), 1.0, .73, Math.max(...y), 1.11, SI); } // ayna
      for (const x of [-1.18, 1.36]) { davlumbaz(q, x, .31, .41, s * .822, s, TON(alt, 1.04)); davlumbaz(q, x, .31, .365, s * .828, s, SIY); teker(q, x, s * .84, .3, .2, rgb(250, 252, 250), s, 1); }
      // köşeleri saran tampon uçları
      for (const [x0, x1, z0, z1] of [[1.74, 2.14, .25, .55], [-2.14, -1.55, .33, .58]]) { const y = [s * .70, s * .832]; q.box(x0, Math.min(...y), z0, x1, Math.max(...y), z1, SB, { top: TON(SI, 1.35) }); }
    }
    for (let i = 0; i < 2; i++) { const a = TU[i], b = TU[i + 1]; q.quad([a[0], -.48, a[1]], [b[0], -.48, b[1]], [b[0], .48, b[1]], [a[0], .48, a[1]], TON(C, 1.08)); }
    q.quad([.40, -.57, 1.415], [.40, .57, 1.415], [.32, .48, 1.458], [.32, -.48, 1.458], U, { n: V.norm([.5, 0, .86]) }); q.quad([-1.03, .57, 1.455], [-1.03, -.57, 1.455], [-.97, -.48, 1.495], [-.97, .48, 1.495], U, { n: V.norm([-.6, 0, .8]) });
    for (const on of [1, 0]) { // ön ve arka cam: siyah fitil içinde cam
      const s = on ? 1 : -1, [x0, z0, x1, z1] = on ? [.90, .98, .40, 1.415] : [-1.52, 1.025, -1.03, 1.455], n = V.norm([s * (z1 - z0), 0, Math.abs(x0 - x1)]), a = [x0, -.69 * s, z0], b = [x0, .69 * s, z0], c = [x1, .57 * s, z1], d = [x1, -.57 * s, z1]; q.quad(a, b, c, d, C, { n }); const Y = yuz(q, a, b, c, d, n);
      Y(.03, .97, .05, .96, .01, SIY); Y(.07, .93, .12, .90, .014, CAM, .02, .004); Y(.20, .36, .34, .86, .018, CAMA, .03); Y(.40, .45, .34, .86, .018, CAMA, .03); if (on) { Y(.14, .46, .12, .17, .03, SIY); Y(.56, .88, .12, .17, .03, SIY); }
    }
    const kz = x => x < 1.6 ? lerp(.985, .875, (x - .9) / .7) : lerp(.875, .785, (x - 1.6) / .43); for (const s of [-1, 1]) for (const [x0, x1] of [[.95, 1.6], [1.6, 2.02]]) q.quad([x0, s * .6 - .012, kz(x0) + .006], [x1, s * .575 - .012, kz(x1) + .006], [x1, s * .575 + .012, kz(x1) + .006], [x0, s * .6 + .012, kz(x0) + .006], TON(C, .78), { n: [0, 0, 1] });
    // ön yüz: siyah ızgara, dört yuvarlak far, tampon, sinyaller, plaka
    q.box(2.08, -.73, .53, 2.14, .73, .725, SIY); q.box(2.13, -.40, .545, 2.15, .40, .71, rgb(20, 20, 21)); q.box(2.15, -.03, .59, 2.17, .03, .67, rgb(200, 202, 200));
    for (const s of [-1, 1]) for (const y of [.485, .655]) { daire(q, 2.155, s * y, .628, .088, rgb(120, 124, 124), .1); daire(q, 2.17, s * y, .628, .078, rgb(226, 230, 226), .12); }
    q.box(2.08, -.832, .24, 2.25, .832, .54, SB, { top: TON(SI, 1.35) }); for (const s of [-1, 1]) { q.box(2.24, Math.min(s * .52, s * .60), .40, 2.262, Math.max(s * .52, s * .60), .46, rgb(210, 210, 204)); q.box(2.24, Math.min(s * .60, s * .74), .40, 2.262, Math.max(s * .60, s * .74), .46, rgb(206, 104, 40)); }
    q.box(2.24, -.27, .31, 2.264, .27, .42, rgb(206, 206, 200));
    // arka yüz: siyah bagaj ağzı, stoplar, tampon, plaka
    q.box(-2.18, -.74, .58, -2.07, .74, .865, SI); for (const s of [-1, 1]) { const y = [s * .42, s * .72]; q.box(-2.2, Math.min(...y), .59, -2.17, Math.max(...y), .67, rgb(164, 36, 30)); q.box(-2.2, Math.min(...y), .675, -2.17, Math.max(...y), .74, rgb(196, 104, 44)); }
    q.box(-2.24, -.832, .33, -2.08, .832, .575, SB, { top: TON(SI, 1.35) }); q.box(-2.2, -.27, .61, -2.17, .27, .72, rgb(206, 206, 200));
  }

  function cip(q, o = {}) {
    const C = o.renk || rgb(56, 74, 70), BR = o.branda || rgb(62, 72, 72), SI = rgb(30, 31, 32), CAM = rgb(118, 136, 140), CK = rgb(72, 88, 92);
    q.box(-1.55, -.5, .34, 1.6, .5, .5, SI);
    govde(q, [[-1.66, .46, .70, .98, .70, .74, .73], [.55, .46, .70, .98, .70, .74, .73]], TON(C, .85), C, TON(C, 1.05));
    govde(q, [[.5, .52, .80, 1.02, .50, .52, .46], [1.35, .52, .80, 1.0, .46, .48, .42], [1.66, .52, .80, .96, .42, .44, .38]], TON(C, .8), C, TON(C, 1.12)); // motor kaputu
    for (const s of [-1, 1]) {
      const Yk = (a, b) => [Math.min(s * a, s * b), Math.max(s * a, s * b)], [y0, y1] = Yk(.44, .76);
      q.box(.86, y0, .76, 1.70, y1, .82, TON(C, 1.1)); q.quad([.56, y0, .52], [.86, y0, .79], [.86, y1, .79], [.56, y1, .52], TON(C, .9), { n: V.norm([-.6, 0, .8]) }); q.box(1.66, y0, .68, 1.71, y1, .8, TON(C, .9)); // çamurluk
      const [b0, b1] = Yk(.62, .84); q.box(-.55, b0, .40, .62, b1, .45, rgb(96, 84, 66)); // basamak
      for (const x of [-1.05, 1.22]) { davlumbaz(q, x, .38, .42, s * .752, s, SI); teker(q, x, s * .80, .36, .22, rgb(84, 92, 84), s); }
      // branda yan: kapı ve arka pencere şeffaf naylon
      const a = [-1.64, s * .73, .98], b = [.52, s * .73, .98], c = [.30, s * .64, 1.66], d = [-1.56, s * .64, 1.66], n = V.norm([0, s, .14]); q.quad(a, b, c, d, BR, { n }); const Y = yuz(q, a, b, c, d, n);
      Y(.10, .46, .20, .82, .012, CK, .02, .02); Y(.13, .24, .44, .80, .016, CAM, .03); Y(.60, .93, .12, .84, .012, CK, .02, .03); Y(.64, .76, .36, .80, .016, CAM, .03); Y(.515, .535, 0, .94, .014, TON(BR, .5));
      q.quad([-.48, s * .752, .52], [-.45, s * .752, .52], [-.45, s * .752, .97], [-.48, s * .752, .97], TON(C, .5), { n: [0, s, 0] }); q.quad([.47, s * .752, .52], [.5, s * .752, .52], [.5, s * .752, .97], [.47, s * .752, .97], TON(C, .5), { n: [0, s, 0] });
      for (let i = 0; i < 6; i++) q.quad([-.30 + i * .11, s * .755, .60], [-.225 + i * .11, s * .755, .60], [-.225 + i * .11, s * .755, .66], [-.30 + i * .11, s * .755, .66], rgb(176, 180, 172), { n: [0, s, 0] }); // kapı yazısı
      const [m0, m1] = Yk(.74, .92); q.box(.50, m0, 1.08, .56, m1, 1.24, SI);
      q.box(1.69, Math.min(s * .20, s * .40), .72, 1.74, Math.max(s * .20, s * .40), .90, rgb(206, 210, 200)); q.box(1.69, Math.min(s * .52, s * .64), .72, 1.735, Math.max(s * .52, s * .64), .78, rgb(186, 118, 50));
      q.box(-1.70, Math.min(s * .56, s * .70), .62, -1.65, Math.max(s * .56, s * .70), .74, rgb(146, 38, 32));
    }
    // ön cam: çerçeve, silecek, alt kenarda yazı
    { const a = [.56, -.73, .98], b = [.56, .73, .98], c = [.32, .64, 1.64], d = [.32, -.64, 1.64], n = V.norm([.94, 0, .34]); q.quad(a, b, c, d, C, { n }); const Y = yuz(q, a, b, c, d, n); Y(.06, .94, .24, .92, .012, CK, .02, .005); Y(.14, .30, .42, .88, .016, CAM, .03); Y(.36, .41, .42, .88, .016, CAM, .03); for (let i = 0; i < 8; i++) Y(.17 + i * .085, .235 + i * .085, .07, .18, .02, rgb(214, 216, 210), .02); }
    q.quad([-1.64, .73, .98], [-1.64, -.73, .98], [-1.56, -.64, 1.66], [-1.56, .64, 1.66], BR, { n: [-1, 0, .1] }); // arka branda
    for (let i = 0; i < 4; i++) { const f = k => [lerp(-1.56, .32, k), 1.66 + Math.sin(k * 3.1416) * .05 + (k > 0 && k < 1 ? .06 : 0)], a = f(i / 4), b = f((i + 1) / 4), w = k => k === 0 || k === 4 ? .64 : .56; q.quad([a[0], -w(i), a[1]], [b[0], -w(i + 1), b[1]], [b[0], w(i + 1), b[1]], [a[0], w(i), a[1]], TON(BR, 1.1 - (i % 2) * .06)); for (const s of [-1, 1]) q.quad([a[0], s * .64, 1.66], [b[0], s * .64, 1.66], [b[0], s * w(i + 1), b[1]], [a[0], s * w(i), a[1]], BR, { n: V.norm([0, s * .6, .8]) }); }
    for (let i = 0; i < 7; i++) q.box(1.655, -.18 + i * .055, .60, 1.69, -.155 + i * .055, .90, SI); q.box(1.70, -.72, .44, 1.84, .72, .56, rgb(50, 52, 52)); q.box(1.838, -.2, .44, 1.855, .2, .54, rgb(198, 200, 194)); // ızgara, tampon, plaka
    q.halka([[1.73, .12, -.38, .07, .07], [1.77, .12, -.38, .07, .07]], SI, {}, 8); q.halka([[1.77, .12, -.38, .065, .065], [1.90, .12, -.38, .06, .06], [1.95, .12, -.38, .03, .03]], rgb(58, 82, 176), { emis: .16 }, 8); // tepe lambası
  }
  return { toros, cip };
})();
