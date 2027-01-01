// Tecer, 1. bölüm: bozkırda tek başına eski bir minibüs. Gün batıyor, arkada Tecer dağı. Kar daha yağmamış.
{
  const TP = [[98, 78, 58], [110, 88, 65], [122, 98, 72], [133, 108, 80], [145, 119, 89]], AN = [[150, 124, 72], [164, 137, 80], [177, 149, 89], [189, 161, 99], [201, 173, 110]], SR = [[92, 70, 53], [101, 78, 59], [110, 86, 65], [119, 94, 72], [128, 102, 79]], YL = [[184, 156, 118], [194, 166, 127], [203, 175, 135], [211, 184, 144], [219, 192, 153]], YK = [[146, 121, 90], [155, 129, 97], [164, 138, 104], [173, 147, 112], [181, 155, 120]];
  const TAS = [[104, 98, 98], [122, 115, 112], [140, 132, 127], [157, 149, 142], [173, 165, 157]], ETEK = [[104, 90, 74], [116, 101, 83], [128, 112, 92], [139, 122, 101], [150, 133, 111]], KR = [[196, 200, 208], [208, 211, 216], [218, 220, 224], [226, 228, 230], [234, 235, 236]];
  // Tarlalar: [u, v, yarı en, yarı boy, eğim açısı, ekili mi (0 anız, 1 sürülmüş)]
  const TARLA = [[-19, 11, 9, 5.5, .22, 0], [17, -9, 10, 6, -.12, 0], [-15, -25, 11, 6, .1, 1], [15, -33, 12, 7, -.2, 0], [3, 21, 7.5, 4, .16, 0], [-33, -6, 8, 7, 0, 1], [34, 8, 9, 7, .1, 0]];
  const tarla = (u, v) => { for (const [a, b, w, h, q, t] of TARLA) { const c = Math.cos(q), s = Math.sin(q), x = (u - a) * c + (v - b) * s, y = -(u - a) * s + (v - b) * c, k = (NO.n(u * .35, v * .35) - .5) * 1.1; if (Math.abs(x) < w + k && Math.abs(y) < h + k * .6) return [t, x, y]; } return 0; };
  // Tecer: uzun, çıplak kireçtaşı sırt. Doruklar tek tek konur, aralarında sırt ve oluk çıkar.
  const DORUK = [[-5, 45, 31, 17], [7, 47, 25, 19], [-13, 46, 26, 14], [14, 46, 24, 15], [-20, 45, 23, 14], [21, 45, 21, 14], [-30, 43, 16, 13], [31, 42, 14, 12], [1, 39, 17, 8.5], [12, 39, 13, 8], [-12, 38.5, 12.5, 8], [24, 38, 8, 7]];
  const dag = (u, v) => { let z = 0; for (const [a, b, h, r] of DORUK) { const x = u - a, y = (v - b) * 1.25, t = Math.atan2(y, x), d = Math.hypot(x, y, 3) / (r * (1 + .30 * (NO.n(t * 2.6 + a, 3 + h) - .5) + .16 * (NO.n(t * 6.2 + a, 9) - .5))); if (d < 1.25) z = Math.max(z, h * .6 * Math.pow(Math.max(0, 1 - d / 1.25), 1.15)); } return z ? z + (sirt(u * .26 + NO.n(u * .1, v * .1) * 2, v * .11) - .5) * Math.min(5.2, z * .34) + (NO.n(u * .7, v * .7) - .5) * Math.min(1.3, z * .1) : 0; };
  SAHNE['tecer-yol'] = {
    baslik: 'Tecer yolu', ipucu: 'Bozkırın ortasında tek başına bir minibüs.', mode: 'batim', yogun: .7, toz: rgb(178, 150, 116), bak: [1, 6, 4], yari: 1.9, banket: .4, sev: 7, serit: .1, tutus: .8, tutusDis: .6, esinti: .6, lamba: [.4, .26, .1],
    vakit: { batim: { ad: 'Gün batımı', e: { sun: [-.86, .30, .30], sunC: [1.02, .56, .26], sky: [.36, .35, .44], gnd: [.25, .21, .21], lamp: .55, roof: -1, tint: [1, 1, 1], amb: .55, doy: 1, cloud: 0, sis: [.42, .33, .34, .30], sisA: [30, 84, -99, -98] } } },
    yol: [[-58, -52, 1.4], [-40, -41, 1.6], [-22, -33, 1.7], [-9, -24, 1.9], [-3.5, -12, 2.3], [-1.5, -2, 2.9], [4, 6, 3.6], [11, 12, 4.3], [20, 16.5, 5], [31, 19, 5.4], [46, 20, 5.4], [70, 18, 5]],
    ham(u, v) { const t = (a, b, w, d, h) => h * Math.exp(-(((u - a) / w) ** 2) - (((v - b) / d) ** 2)); return 2 + .085 * (v + 20) + (NO.n(u * .05, v * .05) - .5) * 3 + (NO.n(u * .16, v * .16) - .5) * .7 + t(-25, 22, 11, 7, 3.6) + t(15, 24, 10, 5, 2.4) + t(24, -22, 12, 7, 2.2) + t(-30, -14, 9, 8, 2.6) + dag(u, v) - smooth(47, 54, v + Math.sin(u * .2) * 1.5) * 70; },
    duz: (x, y) => { const [u, v] = UV(x, y); return smooth(1.5, 5, dag(u, v)) * .34; },
    boya(u, v, x, y, d, s, g) {
      const a = Math.abs(d), k = a + (NO.n(s * .6, 2) - .5) * .5 + (g - .5) * .3; if (k < 1.95) return (Math.abs(a - .82) < .2 + NO.n(s * .5, 8) * .18 ? NO.n(s * .35, d > 0 ? 4 : 14) > .3 : NO.n(s * .5, d * 2 + 30) > .8) ? firca(YK, u, v, g, .3, .8) : firca(YL, u, v, g, .3, .8); if (k < 2.5) return firca(YK, u, v, g, .3, .8);
      const D = dag(u, v), z = groundH(x, y), e = EGIM(x, y); if (D > 1.6 + NO.n(u * .3, v * .3) * 2.6) { const kat = NO.n(u * .07, z * .8 + NO.n(u * .18, v * .18) * 1.8); if (z > 17 + NO.n(u * .5, v * .5) * 7 + NO.n(u * 1.6, v * 1.6) * 2 && e < 1.7 + g * .5) return firca(KR, u, v, g, .3, .8); if (D < 6 + NO.n(u * .2, v * .2) * 5 && kat < .6) return firca(ETEK, u, v, g, .25, .7); return TAS[clamp(kat * 4.2 + NO.n(u * .9, z * 1.4) * 1.3 + g * .5 - .4, 0, 4.99) | 0]; }
      const t = tarla(u, v); if (t && a > 3.4) { const q = Math.abs((t[2] * 1.15) % 1); return t[0] ? firca(SR, u, v, g, .2, .5).map(c => c * (q < .45 ? .88 : 1.05)) : firca(AN, u, v, g, .2, .5).map(c => c * (q < .3 ? .9 : 1)); }
      return firca(NO.n(u * .07 + 9, v * .1) > .6 ? ETEK : TP, u, v, g, .16, .6);
    },
    kur(S) {
      const r = rng(23), m = S.m; TECER.direkler(S, [[-27, -43], [-16, -34], [-13, -19], [-8.5, -5], [-1, 8], [9, 17.5], [21, 22.5], [35, 25]], 7.2);
      const uy = (u, v, k) => { const [x, y] = XY(u, v); return Math.max(Math.abs(x), Math.abs(y)) < 61 && S.bos(x, y, k) && !tarla(u, v) && dag(u, v) < 3; };
      for (let i = 0, n = 0; i < 1600 && n < 120; i++) { const u = r() * 90 - 45, v = r() * 110 - 62; if (!uy(u, v, 1.6) || NO.n(u * .09 + 4, v * .09) < .5) continue; n++; S.cali(['geven', 'yavsan', 'kuru', 'cal', 'diken'][i % 5], u, v, .5 + r() * .45, i); }
      for (let i = 0; i < 90; i++) { const u = r() * 90 - 45, v = r() * 100 - 58; if (uy(u, v, .9)) S.kaya(u, v, .14 + r() * r() * .75, 30 + i, rgb(146, 130, 114)); }
      for (let i = 0; i < 60; i++) { const u = r() * 70 - 35, v = 24 + r() * 14, [x, y] = XY(u, v), D = dag(u, v); if (D > .6 && D < 7 && Math.max(Math.abs(x), Math.abs(y)) < 61) S.kaya(u, v, .16 + r() * r() * .42, 200 + i, rgb(150, 142, 134)); } // dağın dibine dökülen taşlar
      for (const [u, v, n] of [[-17.5, 3.4, 5], [10.6, -15.6, 4]]) for (let i = 0; i < n; i++) S.kaya(u + r() * 1.4, v + r() * .8, .3 + r() * .25, 300 + i * 7, rgb(158, 142, 124)); // tarla kenarına toplanmış taş
      S.agac(ciplak, -18.8, -2.4, 4.6, 12, { r: .25 }); // tek ağaç: ahlat
      S.ot(8500, (u, v, d, r) => { const t = tarla(u, v); if (d < 2.3 || dag(u, v) > 5) return 0; if (t) return !t[0] && r() < .5 && [r() < .5 ? rgb(196, 166, 104) : rgb(170, 140, 84)]; return NO.n(u * .14, v * .2) > .5 && [r() < .3 ? rgb(176, 150, 98) : r() < .6 ? rgb(146, 122, 82) : rgb(118, 98, 68)]; });
    },
    trafik: null, sesler(g, S) { S.ort('ruzgar', .3); },
    sBul(u, v) { const [x, y] = XY(u, v); return yolda(ARZ, x, y)[1]; },
    basla(g) { const b = g.player = g.araba('eski', this.sBul(-9, -24), 1, 5, { no: 11, yas: 2, hiz: 5.4, serit: 0, renk: rgb(222, 214, 192) }); b.lights = true; b.sonuk = 1; g.yasam.kuslar(9, 9, 9, { c: rgb(40, 38, 46), h: 10, R: 7 }); },
    yasa(g, dt) { const b = g.player; if (b.v && Math.hypot(b.v[0], b.v[1]) > 1.5 && g.rnd() < dt * 9) { const p = b.at([-2.7, g.rnd() * 1.6 - .8, 0]); g.puff([p[0], p[1], groundH(p[0], p[1]) + .15], 1, KAR, .5, .5, .5, 2.6); } },
    folk() { }
  };
}
