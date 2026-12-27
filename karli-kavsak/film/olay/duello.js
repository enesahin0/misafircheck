// Film olayı "duello": sokağın iki ucunda karşı karşıya duran kadın silahşor ile şerif, çevrede sahnenin öbür kişileri. Her şey yalnız t'den hesaplanır.
{
  const { D, cizK, c3 } = FILM.OLAY.salon.p, PI = Math.PI, GS = { mat: MAT.GOLGESIZ };
  // eller açık, tabancanın hemen üstünde bekler
  Object.assign(D, { cek0: [[.1, -.44, .06, -.1, -.6, .4], [.06, .46, .1, -.1, .58, .4]], cek1: [[.12, -.5, .1, -.1, -.62, .42], [.1, .5, .08, -.1, .62, .42]],
    nisan: [[.3, -.16, .46, .06, -.46, .34], [.6, .06, .5, .3, .3, .34]], comel: [[.34, -.2, .3, .1, -.42, .3], [.3, .26, .22, .1, .44, .3]], kolbag: [[.24, .1, .36, .1, -.4, .3], [.26, -.1, .4, .1, .4, .3]], kolda: [[.12, -.52, .34, -.02, -.42, .3], [.18, .16, .22, .04, .4, .3]], cep: [[.1, -.27, .02, -.06, -.46, .32], [.1, .27, .02, -.06, .46, .32]] });
  // ---- kıyafet parçaları ----
  const kusak = (c, iki) => (t, z, X, Y) => { t.halka([[z - .06, X(0), Y(0), .2, .25], [z + .02, X(0), Y(0), .2, .25]], c); t.box(X(0) + .17, Y(0) - .05, z - .06, X(0) + .215, Y(0) + .05, z + .02, c3(196, 156, 74)); for (const s of iki ? [-1, 1] : [-1]) { t.box(-.07, s * .27 - .035, z - .3, .08, s * .27 + .035, z - .03, TON(c, .7)); t.box(-.06, s * .28 - .03, z - .04, .02, s * .28 + .03, z + .09, c3(150, 112, 78)); } };
  const atki = c => (t, z, X, Y) => { t.halka([[z + .5, X(.5), Y(.5), .15, .18], [z + .6, X(.6), Y(.6), .12, .13]], c); for (const s of [-1, 1]) t.box(X(.3) + .15, Y(.3) + s * .1 - .035, z + .06, X(.3) + .215, Y(.3) + s * .1 + .035, z + .54, TON(c, s < 0 ? .9 : 1.06)); };
  const orgu = c => (q, h) => { q.yumru(-.22, -.18, h + .68, .06, .18, h + 1.06, c); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) q.yumru(-.01 + i * .012, s * .19 - .045, h + .72 - i * .1, .09 + i * .012, s * .19 + .045, h + .84 - i * .1, TON(c, i & 1 ? 1.5 : 1)); };
  const bone = c => (q, h) => { q.halka([[h + .74, -.08, 0, .15, .19], [h + .88, -.05, 0, .215, .225], [h + 1.02, -.04, 0, .2, .2], [h + 1.13, -.03, 0, .11, .11]], c, {}, 12); };
  const onluk = c => (t, z, X, Y, o) => { const a = o.ayak || [], f = a.length ? (a[0].x + a[1].x) * .15 : 0; t.box(X(.2) + .15, -.11, z + .02, X(.2) + .205, .11, z + .42, c); t.quad([.215, -.17, z + .03], [.215, .17, z + .03], [.36 + f, .24, .12], [.36 + f, -.24, .12], c, { n: [.9, 0, .3] }); for (const s of [-1, 1]) t.box(X(.4) - .02, s * .13 - .025, z + .4, X(.4) + .19, s * .13 + .025, z + .56, c); };
  const tufek = (t, z) => { t.beam([.02, -.2, z + .5], [.36, -.12, z + .54], .05, .04, c3(116, 74, 48)); t.beam([.34, -.12, z + .57], [1.4, .1, z + .6], .05, .042, c3(46, 48, 60), GS); };
  const gozluk = (q, h) => { for (const s of [-1, 1]) q.box(.17, s * .075 - .045, h + .815, .2, s * .075 + .045, h + .87, c3(196, 204, 214), { emis: .1 }); };
  const SIYAH = c3(44, 42, 50), KIR = c3(208, 200, 184);
  const KD = {
    K: { gomlek: c3(226, 220, 206), yelek: c3(96, 64, 44), alt: c3(92, 66, 48), bas: c3(126, 52, 34), sac: 'kuyruk', sapka: ['kovboy', c3(44, 38, 40), 1.08], on: c3(226, 220, 206), ek: kusak(c3(52, 38, 34), 1) },
    S: { ceket: SIYAH, yelek: c3(58, 54, 62), alt: c3(40, 38, 46), bas: c3(92, 84, 80), sapka: ['kovboy', c3(36, 34, 40), 1.16], bag: c3(24, 22, 28), ek: (t, z, X, Y, o) => { kusak(c3(66, 48, 40))(t, z, X, Y, o); t.box(X(.4) + .18, Y(.4) + .07, z + .34, X(.4) + .24, Y(.4) + .17, z + .44, c3(236, 206, 104), { emis: .3, ...GS }); } },
    // üç arkadaş
    A: { ceket: c3(52, 50, 58), alt: c3(48, 46, 54), bas: c3(204, 158, 126), sac: 'kel', biyik: c3(40, 30, 28), on: c3(40, 38, 46), ek: atki(c3(98, 114, 134)), basEk: (q, h) => q.box(.13, -.11, h + .69, .225, .11, h + .775, c3(36, 28, 28)) },
    B: { gomlek: c3(66, 54, 50), yelek: c3(150, 88, 52), alt: c3(82, 74, 70), bas: c3(40, 32, 32), sakal: c3(92, 70, 58), on: c3(66, 54, 50), ek: atki(c3(174, 118, 72)), basEk: gozluk },
    C: { ceket: c3(74, 90, 124), alt: c3(72, 68, 74), bas: c3(30, 26, 30), on: c3(204, 196, 178), basEk: orgu(c3(30, 26, 30)), ek: (t, z, X, Y) => { for (const v of [.12, .26, .4]) for (const s of [-1, 1]) t.box(X(v) + .16, Y(v) + s * .13 - .05, z + v, X(v) + .205, Y(v) + s * .13 + .05, z + v + .04, c3(204, 168, 92)); } },
    // kırmızı ceketli
    R: { ceket: c3(158, 46, 40), alt: c3(186, 172, 148), bas: c3(222, 210, 178), sac: 'uzun', sapka: ['silindir', c3(118, 82, 56)], dantel: 1, basEk: (q, h) => { for (const s of [-1, 1]) q.yumru(-.16, s * .2 - .06, h + .6, .02, s * .2 + .05, h + .9, c3(206, 194, 164)); } },
    // şerifin yanındaki çift
    E: { gomlek: c3(134, 134, 150), yelek: c3(128, 128, 144), alt: c3(122, 122, 140), bas: c3(120, 84, 58), etekli: 1, on: c3(226, 220, 210), ek: onluk(c3(226, 220, 208)), basEk: bone(c3(222, 216, 206)) },
    Y: { gomlek: c3(216, 204, 176), yelek: c3(88, 66, 50), alt: c3(120, 100, 78), bas: c3(74, 50, 36), sapka: ['kovboy', c3(120, 88, 62), .98] },
    // fotoğrafçı ve yanındakiler
    F: { ceket: SIYAH, yelek: c3(66, 62, 70), alt: c3(48, 46, 54), bas: c3(38, 30, 30), biyik: c3(34, 26, 26), bag: c3(26, 24, 30) },
    F2: { gomlek: KIR, yelek: c3(98, 70, 54), alt: c3(146, 124, 98), bas: c3(110, 88, 70), sapka: ['kovboy', c3(178, 152, 112), .98], biyik: c3(120, 100, 84) },
    F3: { ceket: c3(120, 122, 112), yelek: c3(86, 78, 72), alt: c3(88, 84, 82), bas: c3(66, 48, 38), sapka: ['melon', c3(64, 54, 52)], bag: c3(110, 46, 40) },
    // kuledeki tüfekli
    T: { gomlek: KIR, yelek: c3(92, 56, 42), alt: c3(66, 58, 58), bas: c3(44, 34, 32), biyik: c3(38, 30, 28), sapka: ['kovboy', c3(150, 110, 76), .86], ek: tufek }
  };
  // [ad, x, y, yön, duruş, öbür ayarlar]
  const YERI = [['K', -3.1, .4, 0, 'cek0', { egil: .03 }], ['S', 6, .4, PI, 'cek1', { egil: .02 }],
    ['A', -.75, 3.2, -PI / 2 - .5, 'cep', { bak: .1 }], ['B', .3, 3.35, -PI / 2 - .5, 'kolbag', { bak: -.3 }], ['C', 1.3, 3.15, -PI / 2 - .55, 'cep', { bak: -.35 }],
    ['R', 6.1, 4.25, -PI / 2 - .75, 'comel', { cok: .8, egil: .2, bak: -.3 }], ['E', 6.55, -.95, PI - .15, 'kolda', { bak: -.1 }], ['Y', 6.95, -1.95, PI - .3, 'cep', { bak: -.2 }],
    ['F', -3.75, -2.85, PI / 2 + .35, 'kolbag', { bak: -.5 }], ['F2', -4.85, -2.95, PI / 2 + .1, 'cep', { bak: -.5 }], ['F3', -5.8, -3.35, PI / 2 + .5, 'cep', { bak: -.9 }],
    ['T', 16.98, 8.7, -2.72, 'nisan', { z: 6.6, cok: .3, egil: .16 }]];
  let A = null; const akis = () => A || (A = Object.fromEntries(YERI.map(([k, x, y, h]) => [k, Yuruyus.kur([x, y], h, [])])));
  const ciz = (g, m, soft, L) => { const t = g.t, R = akis(); for (const [k, , , , d, o] of YERI) cizK(m, R[k], KD[k], t, { P: [[0, d]], ...o }); for (const [x, y] of [[-3.6, -.4], [5.5, -.4]]) L.push({ p: [x, y, 2.4], c: [.26, .20, .15], r: 3.2, near: .9 }); L.push({ p: [-5.2, -4.1, 2.5], c: [.40, .29, .19], r: 3.2, near: .8 }, { p: [16.2, 7.9, 8.1], c: [.95, .68, .46], r: 2.4, near: .6 }); };
  FILM.OLAY.duello = { sahne: 'duello', ad: 'Düello', not: 'karşılıklı bekleyiş', kur() { }, ciz, sesler() { }, akis };
}
