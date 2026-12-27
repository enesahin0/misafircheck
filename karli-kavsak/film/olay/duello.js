// Film olayı "duello": sokağın iki ucunda karşı karşıya duran kadın silahşor ile şerif. Her şey yalnız t'den hesaplanır.
{
  const { D, cizK, c3 } = FILM.OLAY.salon.p;
  // eller açık, tabancanın hemen üstünde bekler
  Object.assign(D, { cek0: [[.1, -.44, .06, -.1, -.6, .4], [.06, .46, .1, -.1, .58, .4]], cek1: [[.12, -.5, .1, -.1, -.62, .42], [.1, .5, .08, -.1, .62, .42]] });
  const KD = {
    K: { gomlek: c3(226, 220, 206), yelek: c3(96, 64, 44), alt: c3(92, 66, 48), bas: c3(96, 48, 34), sac: 'kuyruk', sapka: ['kovboy', c3(44, 38, 40), 1.08], on: c3(226, 220, 206) },
    S: { ceket: c3(44, 42, 50), yelek: c3(58, 54, 62), alt: c3(40, 38, 46), bas: c3(92, 84, 80), sapka: ['kovboy', c3(36, 34, 40), 1.16], bag: c3(24, 22, 28), rozet: 1 }
  };
  let A = null; const akis = () => A || (A = { K: Yuruyus.kur([-2.9, -.5], 0, []), S: Yuruyus.kur([6.6, -.5], Math.PI, []) });
  const ciz = (g, m, soft, L) => { const t = g.t, R = akis(); cizK(m, R.K, KD.K, t, { P: [[0, 'cek0']], egil: .03 }); cizK(m, R.S, KD.S, t, { P: [[0, 'cek1']], egil: .02 }); for (const [x, y] of [[-3.4, -1.3], [6.1, -1.3]]) L.push({ p: [x, y, 2.4], c: [.26, .20, .15], r: 3.2, near: .9 }); };
  FILM.OLAY.duello = { sahne: 'duello', ad: 'Düello', not: 'karşılıklı bekleyiş', kur() { }, ciz, sesler() { }, akis };
}
