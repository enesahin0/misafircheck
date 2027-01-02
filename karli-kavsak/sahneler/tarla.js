// Tarla: kapalı, soğuk bir sonbahar sabahı. Ortada ekini seyrelmiş çıplak toprak, arkada kuru ot şeridi, dar asfalt ve açık renk yamaç. Başka hiçbir şey yok.
// Çizim bizim; film sahnesi yapım şirketinin izniyle yorumlanır. Kişiler film/olay/tarla.js içinde.
{
  const PI = Math.PI, GS = { mat: MAT.GOLGESIZ }, T5 = (a, b) => [0, 1, 2, 3, 4].map(i => a.map((v, j) => lerp(v, b[j], i / 4)));
  const EKIN = T5([74, 84, 58], [104, 114, 78]), EKIN2 = T5([88, 90, 62], [118, 118, 82]), TOPR = T5([104, 92, 74], [140, 126, 102]), KOYU = T5([72, 60, 50], [104, 88, 72]), SAP = T5([132, 120, 86], [172, 158, 116]), KURU = T5([104, 88, 60], [142, 122, 84]), ASFT = [[112, 110, 104], [117, 115, 109], [122, 120, 113], [127, 125, 118], [132, 129, 122]];
  const YV = u => 16.4 - u * .2 - .003 * u * u, UST = (u, v) => v - YV(u); // yolun ortası: soldan sağa iner
  YAYA.tarla = { YV };
  yayaSahne('tarla', {
    yogun: 2, yaprak: .42, sallan: .6, baslik: 'Tarla', ipucu: 'Sabah. Rüzgâr var, kimse konuşmuyor.', mode: 'gun', sinir: [-12, 12, -12, 12], kamS: [-6, 6, -6, 6], toz: rgb(150, 140, 120), esinti: .5, soguk: 0, buz: 0, yari: 1.4, banket: .4, sev: 5, serit: .7,
    yol: [-60, -40, -24, -12, 0, 12, 24, 40, 60].map(u => [u, YV(u), .7]),
    vakit: { gun: { ad: 'Kapalı sabah', e: { ...YVS, roof: -1, sun: V.norm([-.52, .22, .82]), sunC: [.30, .32, .33], sky: [.55, .60, .63], gnd: [.25, .26, .25], lamp: 0, amb: .5, doy: .86, cloud: .5, sis: [.33, .375, .38, .86], sisA: [13, 40, -99, -98], vig: .6 } } },
    ham(u, v) { const d = UST(u, v), n = NO.n(u * .05 + 3, v * .05); return .12 * NO.n(u * .3, v * .3) + smooth(1, 46, d) * 9 * (.8 + .4 * n) + smooth(4, 22, d) * 1.1 * (NO.n(u * .09 + 7, v * .07) - .2) - smooth(-8, -26, v) * .5; },
    boya(u, v, x, y, d, s, g) {
      const n = NO.n(u * .3 + 5, v * .3), n2 = NO.n(u * 1.1, v * 1.1 + 7), a = Math.abs(d) + (n2 - .5) * .16, D = UST(u, v), F = (T, p = .2, q = .7) => firca(T, u, v, g, p, q), K = (A, B, k) => A.map((c, i) => lerp(c, B[i], k));
      if (a < 1.15) { const iz = Math.abs(Math.abs(d) - .6) < .2, k = clamp(n2 * 2.4 + g * 1.6 + (iz ? -.6 : .5), 0, 4) | 0; return ASFT[k].map(c => c * (NO.n(s * .7, d * 3) > .78 ? .94 : 1)); }
      if (a < 1.6) return F(TOPR, .3, 1);
      if (D > 0) { // yamaç: birbirine karışan ekin, anız ve nadas şeritleri, aralarında ince sınır çizgileri
        const e = D + u * .22 + (n - .5) * 1.1, e2 = D - u * .34 + (n - .5) * .9, yk = smooth(3.4, 4.6, e), sp = smooth(6.6, 7.8, e) * (1 - smooth(15.2, 17, e2)), k3 = smooth(11, 17, D + (n - .5) * 3), sinir = Math.abs(e - 7.1) < .16 || Math.abs(e2 - 16) < .18, ad = smooth(.62, .7, NO.n(u * .13 + 20, v * .2 + 4)) * (1 - sp);
        let c = K(F(KURU, .3, 1), F(EKIN), yk); c = K(c, F(SAP), Math.max(sp, ad * .6, k3 * .8)); if (sinir) c = K(c, [166, 152, 112], .6); return c; }
      // aşağısı: seyrek ekin, aralarda çıplak toprak, öne doğru kuru anız
      const dag = (n - .5), cev = Math.hypot((u - .2) / 5.6, (v + 1.6) / 3.4) + dag * .8, ack = smooth(.56, .7, NO.n(u * .17 + 11, v * .24 + 3)), on = smooth(-7, -17, v + dag * 7), kaz = 1 - smooth(.6, 1.15, Math.hypot((u - .3) / 2.5, (v + 2.55) / 1.05) + (n2 - .5) * .7 + dag * .3), sr = .94 + .1 * smooth(.3, .7, NO.n(u * .12, (v + u * .2) * 1.5));
      let c = K(F(EKIN, .3, .9), F(EKIN2, .3, .9), smooth(.4, .65, NO.n(u * .22 + 2, v * .3))); c = K(c, F(KURU, .4, 1.2), on * .75); c = K(c, F(TOPR, .5, 1.4), Math.max(1 - smooth(.75, 1.25, cev), ack * .7, smooth(.64, .74, n2) * .5)); return K(c, F(KOYU, .6, 1.6), kaz * .7).map(q => q * sr);
    },
    kur(S) {
      const m = S.m, r = rng(77);
      // yol kenarındaki kızıl kahve kuru ot şeridi: öbek öbek, aralıklı
      const P = []; for (let i = 0; i < 620; i++) { const u = lerp(-15, 15, r()), ust = r() < .6, v = YV(u) + (ust ? 1.9 + r() * 1.7 : -2 - r() * .9), [x, y] = XY(u, v), n = NO.n(u * .45 + (ust ? 3 : 17), ust ? 2 : 8); if (r() > smooth(.34, .62, n) * (ust ? 1 : .35)) continue; P.push([x, y, (ust ? .55 : .34) + r() * .5 * n, 7]); } KIRHURDA.ot(S, P, 3);
      // ön planda kısa kuru ot öbekleri, aralıklı
      const Q = []; for (let i = 0; i < 420; i++) { const u = lerp(-10, 10, r()), v = lerp(-29, -6.5, r()), n = NO.n(u * .36 + 9, v * .4); if (r() > smooth(.5, .74, n) * smooth(-6, -13, v)) continue; const [x, y] = XY(u, v); Q.push([x, y, .2 + n * .36 * (.5 + r() * .7), 7]); } KIRHURDA.ot(S, Q, 9);
      const EK = [[88, 102, 66], [98, 110, 72], [78, 92, 60], [112, 114, 78]].map(c => rgb(...c)), SM = [[132, 124, 88], [122, 114, 80], [144, 134, 98]].map(c => rgb(...c));
      S.ot(34000, (u, v, d, r) => { if (Math.abs(u) > 13 || v < -30 || v > 46 || d < 1.8) return 0; const D = UST(u, v), n = NO.n(u * .32 + 2, v * .34); if (D < 0 && Math.hypot((u - .2) / 5, (v + 1.4) / 2.6) < 1) return r() < .12 ? [SEC(r, SM), 1] : 0; return r() < .14 + smooth(.36, .66, n) * .6 ? [SEC(r, r() < (D > 0 ? .5 : .2 + smooth(-6, -16, v) * .5) ? SM : EK), r() < .7 ? 1 : 2] : 0; }, 9);
      // anız sapları ve saman kırığı: kişilerin durduğu yerde
      for (let i = 0; i < 520; i++) { const w = r() * 6.28, q = Math.sqrt(r()), u = .2 + Math.cos(w) * q * 6, v = -1.4 + Math.sin(w) * q * 3.6; if (Math.abs(u - .2) < 1.5 && Math.abs(v + 2.5) < .75) continue; const [x, y] = XY(u, v), z = groundH(x, y), a = r() * 6.28, l = .1 + r() * .26; m.beam([x, y, z + .015], [x + Math.cos(a) * l, y + Math.sin(a) * l, z + .03 + r() * .05], .014, .012, TON(rgb(178, 160, 118), .6 + r() * .55), GS); }
      // kazılan yerin gevşek toprağı ve kesekleri
      for (let i = 0; i < 420; i++) { const w = r() * 6.28, q = Math.pow(r(), .7), u = .3 + Math.cos(w) * q * 2.7, v = -2.55 + Math.sin(w) * q * 1.3; if (Math.abs(u - .2) < 1.35 && Math.abs(v + 2.5) < .42) continue; const [x, y] = XY(u, v), z = groundH(x, y), k = .02 + r() * r() * .075; m.yumru(x - k, y - k, z - k * .5, x + k * (1 + r() * .5), y + k, z + k, TON(rgb(104, 86, 70), .6 + r() * .6), GS); }
      // yatık mısır sapları: birkaç kırık parça, öbek öbek
      for (let i = 0; i < 260; i++) { const u = lerp(-8, 8, r()), v = lerp(-26, 8, r()), n = NO.n(u * .4 + 31, v * .4); if (n < .56 || Math.abs(u - .2) < 1.6 && Math.abs(v + 2.5) < .8) continue; const [x, y] = XY(u, v), z = groundH(x, y), a = r() * 6.28, l = .25 + r() * .5; m.beam([x, y, z + .02], [x + Math.cos(a) * l, y + Math.sin(a) * l, z + .04 + r() * .08], .022, .014, TON(rgb(184, 164, 122), .6 + r() * .5), GS); }
      // taşlar
      let id = 60; for (const [u, v, R] of [[-5.6, -10.4, .2], [4.8, -14.6, .26], [5.3, -14.9, .14], [-2.2, -19.5, .3], [6.1, 5.2, .18], [-6.3, 3.4, .16]]) { const [x, y] = XY(u, v); m.id = id++; rock(m, x, y, groundH(x, y) - .08, R, id, { c: rgb(112, 114, 112), sz: .8 }); } m.id = 0;
      for (let i = 0; i < 70; i++) { const u = lerp(-12, 12, r()), v = YV(u) - 1.6 - r() * .8, [x, y] = XY(u, v), q = .03 + r() * r() * .07; m.box(x - q, y - q, groundH(x, y) - .02, x + q, y + q, groundH(x, y) + q, TON(rgb(140, 138, 130), .6 + r() * .6), GS); }
      // yamaçta tek tük çalı
      for (let i = 0, n = 0; i < 300 && n < 26; i++) { const u = lerp(-13, 13, r()), v = YV(u) + 7 + r() * 24; if (NO.n(u * .2, v * .2 + 9) < .48) continue; S.cali(SEC(r, ['geven', 'yavsan', 'bodur', 'cal']), u, v, .28 + r() * .34, 400 + i); n++; }
      S.lights.push({ p: [...XY(.1, -.6), 5.2], c: [.36, .38, .37], r: 9.5, near: 2.4 });
    },
    oyuncu: () => ({ x: 0, y: -6, h: 0 }), kurD(g, D) { D.ben.gizli = 1;}, olay() { }, kam: () => [0, 0, 1], sesler() { },
    ciz(g, m, soft, L) {
      const F = typeof FILM !== 'undefined' && FILM.OLAY[FILM.olay]; if (F && F.sahne === 'tarla') F.ciz(g, m, soft, L);
    }
  });
}
