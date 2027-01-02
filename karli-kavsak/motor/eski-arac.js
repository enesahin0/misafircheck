// Sahneye duran, ayrıntılı eski araçlar: üç kutulu beyaz sedan ve branda tavanlı cip. Yerel x ileri, y sol, z yukarı; tekerler z = 0'a basar.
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
  function teker(q, x, y, r, en, jant, s) { // s: dışa bakan yan
    const N = 14, p = (i, R, yy) => [x + Math.cos(i / N * 6.2832) * R, yy, r + Math.sin(i / N * 6.2832) * R], n = [0, s, 0], K = rgb(38, 38, 38), y1 = y - s * en;
    for (let i = 0; i < N; i++) { const a = (i + .5) / N * 6.2832; q.quad(p(i, r, y), p(i + 1, r, y), p(i + 1, r, y1), p(i, r, y1), rgb(30, 30, 30), { n: [Math.cos(a), 0, Math.sin(a)] }); q.quad(p(i, r, y), p(i + 1, r, y), p(i + 1, r * .62, y + s * .01), p(i, r * .62, y + s * .01), K, { n }); q.quad(p(i, r * .6, y + s * .015), p(i + 1, r * .6, y + s * .015), p(i + 1, r * .18, y + s * .03), p(i, r * .18, y + s * .03), i % 2 ? jant : TON(jant, .78), { n }); q.quad(p(i, r * .18, y + s * .035), p(i + 1, r * .18, y + s * .035), [x, y + s * .035, r], [x, y + s * .035, r], TON(jant, .55), { n }); }
  }
  const davlumbaz = (q, x, z, R, y, s, c) => { for (let i = 0; i < 9; i++) { const A = lerp(-.25, 3.39, i / 9), B = lerp(-.25, 3.39, (i + 1) / 9); q.quad([x, y, z], [x + Math.cos(A) * R, y, z + Math.sin(A) * R], [x + Math.cos(B) * R, y, z + Math.sin(B) * R], [x, y, z], c, { n: [0, s, 0] }); } };

  function sedan(q, o = {}) {
    const C = o.renk || rgb(214, 212, 200), SI = rgb(34, 34, 34), CAM = rgb(58, 72, 78), CAMA = rgb(126, 142, 146), TOZ = TON(rgb(150, 138, 116), .86);
    const alt = C.map((v, i) => lerp(v, TOZ[i], .45) * .86);
    govde(q, [[-2.14, .34, .56, .76, .66, .72, .66], [-2.02, .26, .58, .80, .72, .79, .70], [-1.45, .24, .60, .92, .77, .81, .73], [-1.2, .24, .60, .94, .77, .81, .73], [.9, .24, .60, .92, .77, .81, .73], [1.75, .25, .58, .83, .75, .80, .70], [2.06, .28, .56, .76, .71, .76, .67], [2.14, .34, .54, .71, .68, .73, .64]], alt, C, TON(C, 1.05));
    q.box(-2.0, -.62, .17, 2.0, .62, .3, SI);
    // kabin: bel halkası, tavan kenarı, tavan
    const B = [-1.46, .84, .71, .925], K = [-1.02, .36, .61, 1.40], R = [-.90, .22, .51, 1.475], U = TON(C, 1.05);
    for (const s of [-1, 1]) {
      const a = [B[0], s * B[2], B[3]], b = [B[1], s * B[2], B[3]], c = [K[1], s * K[2], K[3]], d = [K[0], s * K[2], K[3]], e = [R[1], s * R[2], R[3]], f = [R[0], s * R[2], R[3]], n = V.norm([0, s, .28]);
      q.quad(a, b, c, d, C, { n }); q.quad(d, c, e, f, U, { n: V.norm([0, s * .7, .7]) });
      const Y = yuz(q, a, b, c, d, n); // yan camlar: arka çeyrek, arka kapı, ön kapı
      Y(.155, .30, .10, .84, .012, CAM, .02, .03); Y(.325, .585, .08, .90, .012, CAM, .02, .01); Y(.615, .90, .08, .90, .012, CAM, .02, .012); Y(.34, .40, .50, .88, .016, CAMA, .03); Y(.64, .72, .46, .88, .016, CAMA, .03);
      const D = (x0, x1, z0, z1, c2, k = .012) => { const y = s * (.81 + k); q.quad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], c2, { n: [0, s, 0] }); };
      D(-2.0, 1.95, .545, .585, TON(C, .5)); for (const x of [-.72, .02, .80]) D(x, x + .03, .28, .6, TON(C, .55)); for (const x of [-.72, .02, .80]) q.quad([x, s * .815, .6], [x + .03, s * .815, .6], [x + .03, s * .742, .92], [x, s * .742, .92], TON(C, .62), { n });
      for (const x of [-.18, .58]) q.box(x - .09, Math.min(s * .76, s * .795), .78, x + .07, Math.max(s * .76, s * .795), .81, rgb(70, 70, 70));
      q.box(.56, Math.min(s * .74, s * .90), .95, .68, Math.max(s * .74, s * .90), 1.06, s < 0 ? TON(C, .8) : SI); // ayna
      for (const x of [-1.12, 1.32]) { davlumbaz(q, x, .31, .39, s * .822, s, rgb(24, 24, 24)); teker(q, x, s * .835, .3, .2, rgb(176, 176, 170), s); }
    }
    q.quad([K[0], -K[2], K[3]], [R[0], -R[2], R[3]], [R[0], R[2], R[3]], [K[0], K[2], K[3]], U, { n: V.norm([-.6, 0, .8]) }); q.quad([R[1], -R[2], R[3]], [K[1], -K[2], K[3]], [K[1], K[2], K[3]], [R[1], R[2], R[3]], U, { n: V.norm([.6, 0, .8]) });
    q.quad([R[0], -R[2], R[3]], [R[1], -R[2], R[3]], [R[1], R[2], R[3]], [R[0], R[2], R[3]], TON(C, 1.08));
    for (const [x0, x1, s] of [[B[1], K[1], 1], [B[0], K[0], -1]]) { const n = V.norm([s * .62, 0, .78]), a = [x0, -B[2] * s, B[3]], b = [x0, B[2] * s, B[3]], c = [x1, K[2] * s, K[3]], d = [x1, -K[2] * s, K[3]]; q.quad(a, b, c, d, C, { n }); const Y = yuz(q, a, b, c, d, n); Y(.07, .93, .10, .92, .012, CAM, .02, .005); Y(.16, .30, .30, .90, .016, CAMA, .03); Y(.34, .38, .30, .90, .016, CAMA, .03); if (s > 0) { Y(.1, .46, .07, .11, .03, SI); Y(.52, .88, .07, .11, .03, SI); } }
    // kaput ve bagaj çizgileri
    const kz = x => x < 1.75 ? lerp(.92, .83, (x - .9) / .85) : lerp(.83, .76, (x - 1.75) / .31); for (const s of [-1, 1]) for (const [x0, x1] of [[.95, 1.75], [1.75, 2.04]]) q.quad([x0, s * .6 - .012, kz(x0) + .006], [x1, s * .58 - .012, kz(x1) + .006], [x1, s * .58 + .012, kz(x1) + .006], [x0, s * .6 + .012, kz(x0) + .006], TON(C, .74), { n: [0, 0, 1] });
    
    // ön: siyah ızgara, köşeli farlar, tampon, plaka
    q.box(2.10, -.67, .50, 2.155, .67, .70, SI); for (const s of [-1, 1]) { q.box(2.11, Math.min(s * .38, s * .66), .52, 2.2, Math.max(s * .38, s * .66), .69, rgb(226, 230, 224), { emis: .05 }); q.box(2.11, Math.min(s * .66, s * .72), .52, 2.165, Math.max(s * .66, s * .72), .66, rgb(190, 120, 52)); }
    q.box(2.08, -.76, .33, 2.25, .76, .45, o.tampon || rgb(58, 58, 58)); q.box(2.24, -.24, .33, 2.262, .24, .43, rgb(204, 204, 198));
    // arka: stoplar, tampon, plaka
    for (const s of [-1, 1]) q.box(-2.17, Math.min(s * .40, s * .68), .56, -2.1, Math.max(s * .40, s * .68), .72, rgb(150, 40, 34)); q.box(-2.24, -.75, .34, -2.08, .75, .46, o.tampon || rgb(58, 58, 58)); q.box(-2.175, -.24, .50, -2.13, .24, .62, rgb(200, 200, 194));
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
  return { sedan, cip };
})();
