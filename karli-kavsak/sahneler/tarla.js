// Tarla: kapalı, soğuk bir sonbahar sabahı. Ortada ekini seyrelmiş çıplak toprak, arkada geniş asfalt; yolun bu yakasında solda alçak taş duvarlı çeşme, sağında burunları adamlara dönük iki beyaz Toros ile cip; yolun ötesi açık renk yamaç.
// Çizim bizim; film sahnesi yapım şirketinin izniyle yorumlanır. Kişiler film/olay/tarla.js içinde.
{
  const PI = Math.PI, GS = { mat: MAT.GOLGESIZ }, T5 = (a, b) => [0, 1, 2, 3, 4].map(i => a.map((v, j) => lerp(v, b[j], i / 4)));
  const EKIN = T5([74, 84, 58], [104, 114, 78]), EKIN2 = T5([88, 90, 62], [118, 118, 82]), TOPR = T5([104, 92, 74], [140, 126, 102]), YAS = T5([78, 104, 48], [122, 148, 74]), KOYU = T5([72, 60, 50], [104, 88, 72]), SAP = T5([132, 120, 86], [172, 158, 116]), KURU = T5([104, 88, 60], [142, 122, 84]), ASFT = [[112, 110, 104], [117, 115, 109], [122, 120, 113], [127, 125, 118], [132, 129, 122]];
  const YV = u => 14.15 - u * .34 + .004 * u * u, UST = (u, v) => v - YV(u); // yolun ortası: soldan sağa iner
  // Çeşme: alçak, harçsız taş duvar; oluktan akan su önünde geniş bir gölcük olur, çevresi yaş ve yeşil.
  const YARI = 2.3, ARAC = [['toros', .12, 9.6, -1.44, rgb(206, 206, 196)], ['toros', 2.9, 10.15, -1.53, rgb(222, 219, 204)], ['cip', 5.68, 9.25, -1.63]]; // [tür, u, v, yön, renk]
  const DV = u => 9.65 - .5 * (u + 4.8), duvA = Math.atan2(-.5, 1) - PI / 4, SU = [-4.8, 7.2], GOLET = (u, v) => Math.hypot((u - SU[0]) / 1.95, (v - SU[1]) / 1.9), OLUK = -4.65, DUS = [-5.05, 8.86]; // duvar çizgisi, gölcük, oluk, suyun düştüğü yer
  function cesmeTas(S) {
    const m = S.m, r = rng(61), T = [[104, 110, 118], [122, 126, 130], [88, 94, 104], [136, 134, 128]].map(c => rgb(...c));
    const h = u => 1.06 * smooth(-6.9, -6.3, u) * (1 - smooth(-3.1, -2.45, u) * .8) * (.9 + .16 * NO.n(u * .9, 4)); let id = 24;
    for (let k = 0; k < 6; k++) for (let u = -6.75 + (k & 1) * .14; u < -2.5;) { const w = .24 + r() * .24, c = u + w / 2, z0 = k * .18; if (z0 < h(c)) { const v = DV(c), [x, y] = XY(c, v), g = groundH(x, y) - .06, C = TON(T[(r() * 4) | 0], .7 + r() * .45 + k * .04), e = .17 - k * .012; m.id = id + (k * 5 + (u * 9 | 0) & 15); m.at(x, y, g + z0, duvA + (r() - .5) * .3, q => q.yumru(-w * .56, -e - r() * .05, 0, w * .56, e + r() * .05, .2 + r() * .07, C)); } u += w; } m.id = 0;
    for (const [u, v, R] of [[-2.35, 8.35, .17], [-2.1, 8.0, .11], [-2.75, 7.95, .13], ...[[.15, .12], [.62, .1], [2.75, .15], [3.2, .1], [4.05, .14], [4.5, .09], [5.5, .13]].map(([a, R]) => [SU[0] + Math.cos(a) * 2.2, SU[1] + Math.sin(a) * 2.12, R])]) { const [x, y] = XY(u, v), g = groundH(x, y); m.id = 40 + (Math.abs(u * 7) & 7); m.yumru(x - R, y - R, g - R * .4, x + R, y + R, g + R, TON(T[(r() * 4) | 0], .8 + r() * .35)); } m.id = 0;
    const N = 34, O = { n: [0, 0, 1], ...GS }, kn = (i, k) => { const a = i / N * 6.2832, q = k * (1 + .13 * Math.sin(a * 3 + 1) + .07 * Math.sin(a * 5)), [x, y] = XY(SU[0] + Math.cos(a) * 1.95 * q, SU[1] + Math.sin(a) * 1.9 * q); return [x, y, SUZ + k * -.004]; }, SUZ = .155;
    for (let i = 0; i < N; i++) for (const [a, b, c] of [[1, .9, [70, 80, 78]], [.9, .68, [112, 126, 128]], [.68, .4, [140, 154, 156]], [.4, 0, [160, 172, 173]]]) m.quad(kn(i, a), kn(i + 1, a), kn(i + 1, b), kn(i, b), rgb(...c), O); // gök yansır
    { const [x, y] = XY(OLUK, DV(OLUK)), g = groundH(x, y); m.at(x, y, g, duvA, q => { q.box(-.24, -.25, .2, .24, .1, .98, rgb(150, 148, 140), { top: rgb(176, 174, 164) }); q.beam([0, -.2, .74], [0, -.56, .70], .045, .04, rgb(70, 68, 66)); }); }
    S.posts.push({ x: XY(-4.8, DV(-4.8))[0], y: XY(-4.8, DV(-4.8))[1], r: 1, h: 2 });
  }
  const aracIz = (u, v) => { let k = 9; for (const [, cu, cv] of ARAC) k = Math.min(k, Math.hypot((u - cu) / 1.6, (v - cv) / 3)); return k; }; // aracın bastığı, çiğnenmiş yer
  function aracKoy(S) { ARAC.forEach(([tur, u, v, yon, renk], i) => { const [x, y] = XY(u, v); S.m.id = 201 + i; S.m.at(x, y, groundH(x, y), yon - PI / 4, q => ESKI[tur](q, { renk })); S.m.id = 0; S.posts.push({ x, y, r: 1.2, h: 2 }); }); }
  YAYA.tarla = { YV };
  yayaSahne('tarla', {
    yogun: 2, yaprak: .42, sallan: .6, baslik: 'Tarla', ipucu: 'Sabah. Rüzgâr var, kimse konuşmuyor.', mode: 'gun', sinir: [-12, 12, -12, 12], kamS: [-6, 6, -6, 6], toz: rgb(150, 140, 120), esinti: .5, soguk: 0, buz: 0, yari: 2.5, banket: .4, sev: 5, serit: .7,
    yol: [-60, -40, -24, -12, 0, 12, 24, 40, 60].map(u => [u, YV(u), .7]),
    vakit: { gun: { ad: 'Kapalı sabah', e: { ...YVS, roof: -1, sun: V.norm([-.52, .22, .82]), sunC: [.33, .375, .385], sky: [.56, .66, .71], gnd: [.25, .28, .275], lamp: 0, amb: .5, doy: .86, cloud: .5, sis: [.33, .375, .38, .86], sisA: [13, 40, -99, -98], vig: .6 } } },
    ham(u, v) { const d = UST(u, v), n = NO.n(u * .05 + 3, v * .05); return .12 * NO.n(u * .3, v * .3) + smooth(2.5, 46, d) * 9 * (.8 + .4 * n) + smooth(4, 22, d) * 1.1 * (NO.n(u * .09 + 7, v * .07) - .2) - smooth(-8, -26, v) * .5; },
    son(z, u, v) { const q = GOLET(u, v); return q > 1.9 ? z : lerp(z, .2 - .1 * (1 - smooth(.75, 1.1, q)), 1 - smooth(1.15, 1.9, q)); }, // su düz yerde birikir
    boya(u, v, x, y, d, s, g) {
      const n = NO.n(u * .3 + 5, v * .3), n2 = NO.n(u * 1.1, v * 1.1 + 7), a = Math.abs(d) + (n2 - .5) * .16, D = UST(u, v), F = (T, p = .2, q = .7) => firca(T, u, v, g, p, q), K = (A, B, k) => A.map((c, i) => lerp(c, B[i], k)), gl = GOLET(u, v) + (n2 - .5) * .28;
      const islak = c => K(K(c, F(YAS, .5, 1.3), smooth(1.5, 1.12, gl) * .85), KOYU[0].map(q => q * .7), smooth(1.16, 1.0, gl) * .7);
      if (a < YARI) { const iz = Math.abs(Math.abs(Math.abs(d) - 1.1) - .62) < .2, k = clamp(n2 * 2.4 + g * 1.6 + (iz ? -.6 : .5), 0, 4) | 0; return ASFT[k].map(c => c * (NO.n(s * .7, d * 3) > .78 ? .94 : 1)); }
      if (a < YARI + .45) return F(TOPR, .3, 1);
      if (D > 0) { // yamaç: birbirine karışan ekin, anız ve nadas şeritleri, aralarında ince sınır çizgileri
        const e = D + u * .22 + (n - .5) * 1.1, e2 = D - u * .34 + (n - .5) * .9, yk = smooth(4.2, 5.4, e), sp = smooth(6.6, 7.8, e) * (1 - smooth(15.2, 17, e2)), k3 = smooth(11, 17, D + (n - .5) * 3), sinir = Math.abs(e - 7.1) < .16 || Math.abs(e2 - 16) < .18, ad = smooth(.62, .7, NO.n(u * .13 + 20, v * .2 + 4)) * (1 - sp);
        let c = K(F(KURU, .3, 1), F(EKIN), yk); c = K(c, F(SAP), Math.max(sp, ad * .6, k3 * .8)); if (sinir) c = K(c, [166, 152, 112], .6); const uz = smooth(2.5, 10, D); return K(c, [168, 166, 132], uz * .3).map(q => q * (1 + .24 * uz)); } // yamaç göğe yaklaştıkça açılır, solar
      // aşağısı: seyrek ekin, aralarda çıplak toprak, öne doğru kuru anız
      const dag = (n - .5), cev = Math.hypot((u - .2) / 5.6, (v + 1.6) / 3.4) + dag * .8, ack = smooth(.56, .7, NO.n(u * .17 + 11, v * .24 + 3)), on = smooth(-7, -17, v + dag * 7), kaz = 1 - smooth(.6, 1.15, Math.hypot((u - .3) / 2.5, (v + 2.55) / 1.05) + (n2 - .5) * .7 + dag * .3), sr = .94 + .1 * smooth(.3, .7, NO.n(u * .12, (v + u * .2) * 1.5));
      let c = K(F(EKIN, .3, .9), F(EKIN2, .3, .9), smooth(.4, .65, NO.n(u * .22 + 2, v * .3))); c = K(c, F(KURU, .4, 1.2), on * .75); c = K(c, F(TOPR, .5, 1.4), Math.max(1 - smooth(.75, 1.25, cev), ack * .7, smooth(.64, .74, n2) * .5)); c = K(c, F(TOPR, .4, 1.2), Math.max(smooth(1.3, .8, aracIz(u, v) + (n2 - .5) * .6) * .85, smooth(-4.2, -3, D + (n2 - .5) * 1.2) * .7)); return islak(K(c, F(KOYU, .6, 1.6), kaz * .7)).map(q => q * sr);
    },
    kur(S) {
      const m = S.m, r = rng(77); cesmeTas(S); aracKoy(S);
      // yol kenarındaki kızıl kahve kuru ot şeridi: öbek öbek, aralıklı
      const P = []; for (let i = 0; i < 620; i++) { const u = lerp(-15, 15, r()), ust = r() < .6, v = YV(u) + (ust ? 2.9 + r() * 1.7 : -2.8 - r() * .8), [x, y] = XY(u, v), n = NO.n(u * .45 + (ust ? 3 : 17), ust ? 2 : 8); if (r() > smooth(.34, .62, n) * (ust ? 1 : .5) || aracIz(u, v) < 1.25 || GOLET(u, v) < 1.5) continue; P.push([x, y, (ust ? .55 : .34) + r() * .5 * n, 7]); } KIRHURDA.ot(S, P, 3);
      // ön planda kısa kuru ot öbekleri, aralıklı
      const Q = []; for (let i = 0; i < 420; i++) { const u = lerp(-10, 10, r()), v = lerp(-29, -6.5, r()), n = NO.n(u * .36 + 9, v * .4); if (r() > smooth(.5, .74, n) * smooth(-6, -13, v)) continue; const [x, y] = XY(u, v); Q.push([x, y, .2 + n * .36 * (.5 + r() * .7), 7]); } KIRHURDA.ot(S, Q, 9);
      const EK = [[88, 102, 66], [98, 110, 72], [78, 92, 60], [112, 114, 78]].map(c => rgb(...c)), SM = [[132, 124, 88], [122, 114, 80], [144, 134, 98]].map(c => rgb(...c));
      S.ot(34000, (u, v, d, r) => { if (Math.abs(u) > 13 || v < -30 || v > 46 || d < 2.9 || GOLET(u, v) < 1.12 || Math.abs(v - DV(u)) < .3 && u > -7 && u < -2.4 || aracIz(u, v) < .85) return 0; const D = UST(u, v), n = NO.n(u * .32 + 2, v * .34); if (GOLET(u, v) < 1.45 && v < DV(u) + .3) return r() < .8 ? [SEC(r, [rgb(96, 124, 58), rgb(114, 138, 68), rgb(82, 108, 52)]), 2] : 0; if (D < 0 && Math.hypot((u - .2) / 5, (v + 1.4) / 2.6) < 1) return r() < .12 ? [SEC(r, SM), 1] : 0; return r() < .14 + smooth(.36, .66, n) * .6 ? [SEC(r, r() < (D > 0 ? .5 : .2 + smooth(-6, -16, v) * .5) ? SM : EK), r() < .7 ? 1 : 2] : 0; }, 9);
      // anız sapları ve saman kırığı: kişilerin durduğu yerde
      for (let i = 0; i < 520; i++) { const w = r() * 6.28, q = Math.sqrt(r()), u = .2 + Math.cos(w) * q * 6, v = -1.4 + Math.sin(w) * q * 3.6; if (Math.abs(u - .2) < 1.5 && Math.abs(v + 2.5) < .75) continue; const [x, y] = XY(u, v), z = groundH(x, y), a = r() * 6.28, l = .1 + r() * .26; m.beam([x, y, z + .015], [x + Math.cos(a) * l, y + Math.sin(a) * l, z + .03 + r() * .05], .014, .012, TON(rgb(178, 160, 118), .6 + r() * .55), GS); }
      // kazılan yerin gevşek toprağı ve kesekleri
      for (let i = 0; i < 420; i++) { const w = r() * 6.28, q = Math.pow(r(), .7), u = .3 + Math.cos(w) * q * 2.7, v = -2.55 + Math.sin(w) * q * 1.3; if (Math.abs(u - .2) < 1.35 && Math.abs(v + 2.5) < .42) continue; const [x, y] = XY(u, v), z = groundH(x, y), k = .02 + r() * r() * .075; m.yumru(x - k, y - k, z - k * .5, x + k * (1 + r() * .5), y + k, z + k, TON(rgb(104, 86, 70), .6 + r() * .6), GS); }
      // yatık mısır sapları: birkaç kırık parça, öbek öbek
      for (let i = 0; i < 260; i++) { const u = lerp(-8, 8, r()), v = lerp(-26, 8, r()), n = NO.n(u * .4 + 31, v * .4); if (n < .56 || Math.abs(u - .2) < 1.6 && Math.abs(v + 2.5) < .8) continue; const [x, y] = XY(u, v), z = groundH(x, y), a = r() * 6.28, l = .25 + r() * .5; m.beam([x, y, z + .02], [x + Math.cos(a) * l, y + Math.sin(a) * l, z + .04 + r() * .08], .022, .014, TON(rgb(184, 164, 122), .6 + r() * .5), GS); }
      // taşlar
      let id = 60; for (const [u, v, R] of [[-5.6, -10.4, .2], [4.8, -14.6, .26], [5.3, -14.9, .14], [-2.2, -19.5, .3], [6.1, 5.2, .18], [-6.3, 3.4, .16]]) { const [x, y] = XY(u, v); m.id = id++; rock(m, x, y, groundH(x, y) - .08, R, id, { c: rgb(112, 114, 112), sz: .8 }); } m.id = 0;
      for (let i = 0; i < 70; i++) { const u = lerp(-12, 12, r()), v = YV(u) - 2.7 - r() * .8, [x, y] = XY(u, v), q = .03 + r() * r() * .07; m.box(x - q, y - q, groundH(x, y) - .02, x + q, y + q, groundH(x, y) + q, TON(rgb(140, 138, 130), .6 + r() * .6), GS); }
      // yamaçta tek tük çalı
      for (let i = 0, n = 0; i < 300 && n < 26; i++) { const u = lerp(-13, 13, r()), v = YV(u) + 7 + r() * 24; if (NO.n(u * .2, v * .2 + 9) < .48) continue; S.cali(SEC(r, ['geven', 'yavsan', 'bodur', 'cal']), u, v, .28 + r() * .34, 400 + i); n++; }
      S.lights.push({ p: [...XY(.1, -.6), 5.2], c: [.36, .38, .37], r: 9.5, near: 2.4 });
    },
    oyuncu: () => ({ x: 0, y: -6, h: 0 }), kurD(g, D) { D.ben.gizli = 1; }, olay() { }, kam: () => [0, 0, 1], sesler() { },
    ciz(g, m, soft, L) {
      const t = g.t;
      { const [x, y] = XY(OLUK, DV(OLUK)), z = groundH(x, y), sz = .17 - z, O = { ...GS, emis: .05 }, k = Math.sin(t * 5.3) * .008 + Math.sin(t * 8.9) * .006; m.at(x, y, z, duvA, q => { q.id = 0; q.beam([0, -.56, .70], [k, -.72, .42], .024, .022, rgb(186, 200, 202), O); q.beam([k, -.72, .42], [k * 2, -.8, sz], .022, .026, rgb(196, 208, 210), O); }); // oluktan akan su ve suda yayılan halkalar
        for (let i = 0; i < 3; i++) { const u = (t * .45 + i / 3) % 1, R = .1 + u * .8, w = 1 - u; for (let j = 0; j < 10; j++) { const a = j / 10 * 6.2832 + i, p = [DUS[0] + Math.cos(a) * R, DUS[1] + Math.sin(a) * R * .9]; if (GOLET(...p) > .86) continue; const [px, py] = XY(...p); m.box(px - .035, py - .035, sz + z, px + .035, py + .035, sz + z + .006, TON(rgb(196, 206, 206), .82 + w * .3), GS); } } }
      const F = typeof FILM !== 'undefined' && FILM.OLAY[FILM.olay]; if (F && F.sahne === 'tarla') F.ciz(g, m, soft, L);
    }
  });
}
