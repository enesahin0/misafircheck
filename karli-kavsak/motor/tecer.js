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
  MINIBUS: { no: 11, yas: 1, renk: rgb(232, 194, 50) },
  // Ahşap elektrik direği: iki fincan, tel bir sonrakine sarkarak gider. P: [u, v] listesi
  direkler(S, P, h = 7) {
    const TEL = (SN.yogun || 1) < 1 ? .05 : .03;
    const m = S.m, A = rgb(104, 84, 66), T = []; P.forEach(([u, v], i) => { const [x, y] = XY(u, v), z = groundH(x, y), q = P[Math.min(i + 1, P.length - 1)], p = P[Math.max(0, i - 1)], a = Math.atan2(...(([X, Y]) => [Y, X])(XY(q[0] - p[0], q[1] - p[1]))) + Math.PI / 2, c = Math.cos(a), s = Math.sin(a); m.id = 0; m.beam([x, y, z - .5], [x, y, z + h], .11, .08, A); m.beam([x - c * .75, y - s * .75, z + h - .45], [x + c * .75, y + s * .75, z + h - .45], .06, .06, TON(A, 1.15)); const t = [-.65, .65].map(k => [x + c * k, y + s * k, z + h - .2]); for (const k of t) m.box(k[0] - .07, k[1] - .07, k[2] - .18, k[0] + .07, k[1] + .07, k[2] + .04, rgb(206, 204, 196)); T.push(t); S.posts.push({ x, y, r: .2, h: z + h }); });
    for (let i = 1; i < T.length; i++) for (const k of [0, 1]) { const a = T[i - 1][k], b = T[i][k], N = 10, q = t => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t) - 4 * t * (1 - t) * .9]; for (let j = 0; j < N; j++) m.beam(q(j / N), q((j + 1) / N), TEL, TEL, rgb(40, 38, 42), { mat: MAT.GOLGESIZ }); }
  }
};
