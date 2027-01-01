// Tecer: hikâyenin ortak parçaları. Kişilerin kılığı her sahnede aynıdır, buradan okunur.
const TECER = {
  KIM: {
    ilyas: { ust: rgb(112, 82, 58), alt: rgb(52, 56, 72), bas: rgb(42, 34, 32), mont: 1 },
    imam: { ust: rgb(66, 68, 76), alt: rgb(50, 50, 56), bas: rgb(226, 222, 210), sakal: rgb(150, 146, 140), mont: 1 },
    yunus: { ust: rgb(66, 92, 84), alt: rgb(58, 60, 78), bas: rgb(38, 32, 32), mont: 1 },
    tahir: { ust: rgb(126, 102, 72), alt: rgb(72, 64, 58), bas: rgb(92, 84, 76), kasket: 1, sakal: rgb(172, 168, 160) },
    mahmut: { ust: rgb(102, 92, 104), alt: rgb(64, 60, 62), bas: rgb(70, 66, 68), kasket: 1, sakal: rgb(190, 186, 178) },
    fatma: { etek: 1, yazma: 1, ust: rgb(142, 62, 62), alt: rgb(72, 66, 92), bas: rgb(228, 220, 204) },
    cu: { ust: rgb(178, 48, 44), alt: rgb(70, 66, 78), bas: rgb(48, 40, 38) },
    kemal: { ust: rgb(46, 58, 104), alt: rgb(54, 54, 62), bas: rgb(40, 34, 32), sakal: rgb(70, 58, 52), mont: 1 },
    hasan: { ust: rgb(108, 108, 74), alt: rgb(60, 60, 58), bas: rgb(160, 156, 150), sakal: rgb(206, 202, 194), ten: rgb(222, 150, 124), mont: 1 }
  },
  // İlyas'ın minibüsü: bütün sahnelerde aynı sarı, eski köy minibüsü
  MINIBUS: { no: 11, yas: 4, renk: rgb(224, 190, 66) },
  // Ahşap elektrik direği: iki fincan, tel bir sonrakine sarkarak gider. P: [u, v] listesi
  direkler(S, P, h = 7) {
    const TEL = (SN.yogun || 1) < 1 ? .05 : .03;
    const m = S.m, A = rgb(104, 84, 66), T = []; P.forEach(([u, v], i) => { const [x, y] = XY(u, v), z = groundH(x, y), q = P[Math.min(i + 1, P.length - 1)], p = P[Math.max(0, i - 1)], a = Math.atan2(...(([X, Y]) => [Y, X])(XY(q[0] - p[0], q[1] - p[1]))) + Math.PI / 2, c = Math.cos(a), s = Math.sin(a); m.id = 0; m.beam([x, y, z - .5], [x, y, z + h], .11, .08, A); m.beam([x - c * .75, y - s * .75, z + h - .45], [x + c * .75, y + s * .75, z + h - .45], .06, .06, TON(A, 1.15)); const t = [-.65, .65].map(k => [x + c * k, y + s * k, z + h - .2]); for (const k of t) m.box(k[0] - .07, k[1] - .07, k[2] - .18, k[0] + .07, k[1] + .07, k[2] + .04, rgb(206, 204, 196)); T.push(t); S.posts.push({ x, y, r: .2, h: z + h }); });
    for (let i = 1; i < T.length; i++) for (const k of [0, 1]) { const a = T[i - 1][k], b = T[i][k], N = 10, q = t => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t) - 4 * t * (1 - t) * .9]; for (let j = 0; j < N; j++) m.beam(q(j / N), q((j + 1) / N), TEL, TEL, rgb(40, 38, 42), { mat: MAT.GOLGESIZ }); }
  },
  // Kara köpek. Duruşu yalnız gidilen yoldan hesaplanır: kare hangi sırayla çizilirse çizilsin aynı çıkar. Basan ayak yerinde durur.
  // o: { x, y, z, h yön, yol gidilen metre, v hız, t, bas baş dönüşü, eg koku alma 0..1, dur 0..1, goz gözünde ışık parlar }
  kopek(m, o) {
    const PI = Math.PI, U = AYAK.TUR.kopek, B = KISI.boru, C = rgb(30, 28, 32), C2 = rgb(40, 37, 41), K = rgb(20, 18, 22), LA = .74, be = .64, sz = 1.16, f = o.yol / sz / LA, yr = Math.min(1, o.v / .6), kes = u => u - Math.floor(u), SM = u => u * u * (3 - 2 * u), P = [], sw = [];
    [.75, .25, .5, 0].forEach((q, i) => { const p = kes(f - q), on = i < 2 ? U.on + .02 : U.ar - .03, y = U.y * (i & 1 ? 1 : -1); let x, z = 0, w = 0; if (p < be) x = on + (be / 2 - p) * LA; else { w = (p - be) / (1 - be); x = on + lerp(-be / 2, be / 2, SM(w)) * LA; z = Math.sin(PI * Math.pow(w, .8)) * .075 * yr; } P.push([lerp(on + (i < 2 ? .01 : -.01) * (i & 1 ? 3 : -3), x, yr), y, z]); sw.push(w * yr); });
    const G = { P, sw, yk: -1 }, bo = .014 * Math.cos(4 * PI * (f - .58)) * yr, ba = .012 * Math.cos(4 * PI * (f - .33)) * yr, ks = -.05 * Math.cos(4 * PI * (f - .52)) * yr, yal = Math.sin(2 * PI * f) * .012 * yr, ne = Math.sin(o.t * 2.6) * .006, eg = o.eg || 0;
    m.at(o.x, o.y, o.z, o.h, q => { m.id = 0; const S = a => a.map(e => e * sz), b = (p, r, r0, r1, c, N) => B(q, S(p), S(r), r0 * sz, r1 * sz, c, N), R = { ...U, z: U.z * sz, on: U.on * sz, ar: U.ar * sz, y: U.y * sz, t: U.t * sz, r: U.r.map(e => e * sz) }, GZ = { ...G, P: P.map(S) };
      const ar = [-.225, yal, .56 + ba], on = [.215, -yal, .59 + bo]; AYAK.bacaklar(q, GZ, R, S([on[0], on[1], on[2] - .05]), S([ar[0], ar[1], ar[2] - .03]), C, [C, C], K);
      const o1 = [lerp(ar[0], on[0], .3), 0, lerp(ar[2], on[2], .3) + .025]; b([ar[0] - .03, ar[1], ar[2] + .02], o1, .135, .122 + ne, C); b(o1, [on[0] - .02, on[1], on[2] - .035], .122 + ne, .19 + ne, C2); b([on[0] - .02, on[1], on[2] - .035], [on[0] + .09, on[1], on[2] - .01], .19 + ne, .13, C2);
      const bz = lerp(on[2] + .215 + ks + (o.dur || 0) * .05, .2, eg), bx = on[0] + lerp(.225, .33, eg); b([on[0] + .02, on[1], on[2] + .03], [bx, 0, bz], .14, .1, C2);
      q.at(bx * sz, 0, bz * sz, o.bas || 0, h => { const a = lerp(-.01, -.09, eg), g = (p, r, r0, r1, c, N) => B(h, S(p), S(r), r0 * sz, r1 * sz, c, N); g([-.02, 0, .02], [.09, 0, .02 + a * .4], .098, .086, C2); g([.1, 0, -.005 + a * .5], [.225, 0, -.015 + a], .056, .043, K, 7); if (o.goz) for (const s of [-1, 1]) h.box(.09 * sz, (s * .055 - .025) * sz, .02 * sz, .13 * sz, (s * .055 + .025) * sz, .065 * sz, rgb(224, 190, 110), { emis: .8, mat: MAT.GOLGESIZ }); for (const s of [-1, 1]) g([-.02, s * .075, .075], [-.03, s * .09, .17], .04, .018, K, 5); });
      const ky = Math.sin(o.t * 3.1) * .05 * (1 - (o.dur || 0) * .6), kz = ar[2] + .07; b([ar[0] - .11, 0, kz], [ar[0] - .27, ky, kz + .02 + (o.dur || 0) * .06], .05, .05, C, 6); b([ar[0] - .27, ky, kz + .02 + (o.dur || 0) * .06], [ar[0] - .38, ky * 1.8, kz + .12 + (o.dur || 0) * .08], .05, .028, C2, 6); });
  }
};
