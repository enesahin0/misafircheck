// Film olayı "serif": şerif masasında, siyahlı kovboy masanın ucunda, elinde kâğıtla gelen üstü çıplak pehlivan, duvar dibinde kollarını bağlamış yardımcı.
// Zaman, dışarıdan verilen sesin saniyesidir. Her şey yalnız t'den hesaplanır; ses depoya girmez.
{
  const { D, cizK, c3 } = FILM.OLAY.salon.p, PI = Math.PI, SON = 86, Y = (x, y, h, L = []) => Yuruyus.kur([x, y], h, L, SON), GS = { mat: MAT.GOLGESIZ };
  Object.assign(D, { sMasa: [[.44, -.16, .38, .06, -.44, .3], [.44, .18, .38, .06, .44, .3]], sOku: [[.2, -.54, .28, .04, -.54, .5], [.44, .2, .1, .16, .46, .3]], sKucak: [[.3, -.2, .16, .04, -.46, .28], [.3, .2, .16, .04, .46, .28]] });
  const TEN = c3(206, 150, 112), KARA = c3(66, 62, 74), DERI = c3(52, 46, 50), GUMUS = c3(196, 196, 204);
  // geniş omuzlu, göbekli gövde: yağlı tende ışık, boynunda ince bağ, kemerde deri kuşak
  const pehlivan = (t, z, X, Y, o) => { t.halka([[-.02, .2, .25], [.12, .225, .275], [.26, .215, .285], [.4, .205, .31], [.5, .175, .29], [.57, .12, .2]].map(([v, a, b]) => [z + v, X(v) + .01, Y(v), a, b]), TEN, {}, 12); for (const s of [-1, 1]) { t.yumru(X(.5) - .1, Y(.5) + s * .3 - .09, z + .4, X(.5) + .1, Y(.5) + s * .3 + .09, z + .59, TON(TEN, 1.05)); t.box(X(.44) - .215, Y(.44) + s * .13 - .05, z + .36, X(.44) - .2, Y(.44) + s * .13 + .05, z + .5, TON(TEN, 1.18)); t.box(X(.4) + .2, Y(.4) + s * .12 - .07, z + .33, X(.4) + .225, Y(.4) + s * .12 + .07, z + .36, TON(TEN, .74)); } t.box(X(.3) - .22, Y(.3) - .018, z + .06, X(.3) - .205, Y(.3) + .018, z + .5, TON(TEN, .78)); t.halka([[z - .1, X(0), Y(0), .215, .265], [z + .03, X(0), Y(0), .22, .27]], DERI); t.halka([[z + .56, X(.58), Y(.58), .115, .13], [z + .59, X(.6), Y(.6), .105, .12]], c3(48, 40, 40)); t.box(X(.5) + .17, Y(.5) - .03, z + .46, X(.5) + .2, Y(.5) + .03, z + .52, c3(48, 40, 40)); };
  const pala = (q, h) => { const c = c3(38, 28, 26); q.box(.15, -.1, h + .71, .215, .1, h + .765, c); for (const s of [-1, 1]) q.box(.14, s * .125 - .03, h + .745, .2, s * .125 + .03, h + .8, c); };
  const dugme = (t, z, X, Y) => { for (const v of [.08, .2, .32]) for (const s of [-1, 1]) t.box(X(v) + .19, Y(v) + s * .085 - .018, z + v, X(v) + .23, Y(v) + s * .085 + .018, z + v + .04, GUMUS); t.halka([[z - .03, X(0), Y(0), .19, .24], [z + .04, X(0), Y(0), .19, .24]], c3(116, 112, 116)); };
  const KD = {
    S: { gomlek: c3(228, 222, 210), yelek: c3(40, 36, 42), alt: c3(52, 46, 48), bas: c3(150, 144, 138), sapka: ['kovboy', c3(42, 38, 42), 1.06], on: c3(228, 222, 210), bag: c3(34, 30, 34), rozet: 1 },
    K: { ceket: KARA, alt: c3(42, 38, 46), bas: c3(50, 42, 42), sakal: c3(86, 74, 70), sapka: ['kovboy', c3(54, 50, 58), 1.02], on: c3(46, 43, 52), ek: dugme },
    A: { gomlek: TEN, alt: DERI, bas: TEN, ten: TEN, sac: 'kel', on: TEN, ek: pehlivan, basEk: pala },
    Y: { gomlek: c3(214, 204, 186), yelek: c3(104, 62, 50), alt: c3(66, 54, 50), bas: c3(46, 36, 34), sapka: ['kovboy', c3(58, 46, 44), 1], biyik: c3(46, 34, 32), on: c3(214, 204, 186) },
    U: { gomlek: c3(112, 124, 146), alt: c3(92, 78, 66), bas: c3(60, 44, 38), sapka: ['kovboy', c3(140, 112, 82), .95] }, V: { gomlek: c3(178, 152, 116), yelek: c3(84, 64, 54), alt: c3(78, 74, 80), bas: c3(52, 40, 36), sapka: ['kovboy', c3(92, 72, 58), .95] }
  };
  const PZ = { S: [[0, 'sMasa']], K: [[0, 'sKucak']], A: [[0, 'sOku']], Y: [[0, 'bagla']], U: [[0, 'bel']], V: [[0, 'y']] };
  let A = null; const akis = () => A || (A = { S: Y(1.05, 2.4, -PI / 2), K: Y(2.6, 1.42, PI + .1), A: Y(.52, .66, PI / 2 - .25), Y: Y(-.5, 2.86, -PI / 2 + .1), U: Y(5.9, 8.0, .1), V: Y(6.75, 8.3, PI + .2) });
  const ciz = (g, m) => { const t = Math.min(g.t, SON - 1), R = akis(), O = { S: { otur: 1, egil: .12, bak: -.2 }, K: { otur: 1, bak: -.3, egil: .02 }, A: { egil: .1, bak: .1 }, Y: { bak: .1 } }; for (const k in R) cizK(m, R[k], KD[k], t, { P: PZ[k], ...(O[k] || {}) });
    m.at(R.A.x[0], R.A.y[0], 0, PI / 2 - .25, q => { q.quad([.2, -.5, .74], [.2, -.82, .8], [.24, -.84, 1.16], [.24, -.52, 1.1], c3(222, 208, 176), { n: [-1, 0, .2], emis: .16, ...GS }); for (const v of [.1, .18, .26]) q.quad([.19, -.56, .74 + v], [.19, -.76, .78 + v], [.19, -.76, .81 + v], [.19, -.56, .77 + v], c3(140, 118, 94), { n: [-1, 0, 0], ...GS }); }); };
  FILM.OLAY.serif = { sahne: 'serif', ad: 'Şerifin ofisi', not: 'Masanın önünde kâğıt, masanın ucunda kovboy', kur() { }, ciz, sesler() { }, akis };
}
