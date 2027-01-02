// Tarla: kapalı, soğuk bir sonbahar sabahı. Üstte yamaç ve dar asfalt, yol kenarında iki beyaz araba ile cip; ortada ekin; altta sürülmüş toprak, kesik ağaçlar ve bir köpek.
// Çizim bizim; film sahnesi yapım şirketinin izniyle yorumlanır. Kişiler film/olay/tarla.js içinde.
{
  const PI = Math.PI, GS = { mat: MAT.GOLGESIZ }, T5 = (a, b) => [0, 1, 2, 3, 4].map(i => a.map((v, j) => lerp(v, b[j], i / 4)));
  const EKIN = T5([74, 84, 58], [104, 114, 78]), EKIN2 = T5([88, 90, 62], [118, 118, 82]), TOPR = T5([104, 92, 74], [140, 126, 102]), SURUK = T5([44, 38, 36], [98, 84, 72]), SAP = T5([132, 120, 86], [172, 158, 116]), KURU = T5([104, 88, 60], [142, 122, 84]), ASFT = [[80, 82, 84], [87, 89, 90], [94, 96, 97], [101, 103, 103], [108, 109, 109]];
  const YV = u => 14.2 - u * .36 - .004 * u * u, UST = (u, v) => v - YV(u); // yolun ortası: soldan sağa iner
  const SUR = (u, v) => smooth(-5.9, -6.9, v + u * .10 + (NO.n(u * .5, v * .5) - .5) * 1.3) * (1 - smooth(-15.6, -16.8, v - u * .06 + (NO.n(u * .4 + 9, v * .4) - .5) * 1.6)); // sürülmüş bant
  const GOV = [[-2.2, -18.2, .6, 3.3, 3], [5.6, -17.2, .5, 4.4, 8]], KUT = [-4.9, -17.6, .44, 1.75, 5], KOPEK = [2.7, -18.1], ARAC = [['cip', -4.75, .25, rgb(66, 80, 70)], ['dogan', -.35, -.1, rgb(226, 226, 220)], ['toros', 4.55, .15, rgb(222, 222, 214)]];
  // Yarıklı kalın gövde: [oran, genişlik] dizisiyle şişer, daralır; kabuk sütunları bir koyu bir açık
  function govde(m, x, y, R, H, sd, P, kirik = 0) {
    const r = rng(sd), N = 22, K = 9, g = groundH(x, y), a0 = r() * 6, C = rgb(132, 121, 107), W = t => { let i = 1; while (i < P.length - 1 && P[i][0] < t) i++; const [a, b] = [P[i - 1], P[i]]; return lerp(a[1], b[1], clamp((t - a[0]) / (b[0] - a[0]), 0, 1)); }, h = Array.from({ length: N }, () => H * (1 - kirik * r() * .55)), o = Array.from({ length: N }, (_, i) => (i & 1 ? 1.05 : .93) + (r() - .5) * .1), eg = [(r() - .5) * .16, (r() - .5) * .16];
    const q = (i, k) => { i = (i + N) % N; const t = k / K, z = h[i] * t, d = R * W(t) * o[i] * (1 + .05 * Math.sin(i * 1.7 + t * 9 + sd)), a = a0 + (i + .35 * Math.sin(t * 5 + i + sd)) / N * 6.2832; return [x + Math.cos(a) * d + eg[0] * z, y + Math.sin(a) * d + eg[1] * z, g - .1 + z]; };
    m.id = 20 + sd; for (let k = 0; k < K; k++) for (let i = 0; i < N; i++) m.quad(q(i, k), q(i + 1, k), q(i + 1, k + 1), q(i, k + 1), TON(C, (i & 1 ? 1.16 : .66) * (.86 + r() * .28)));
    const T = [x + eg[0] * H, y + eg[1] * H, g - .12 + H * (kirik ? .62 : .985)]; for (let i = 0; i < N; i++) m.quad(q(i, K), q(i + 1, K), T, T, TON(kirik ? rgb(150, 122, 92) : rgb(146, 130, 108), .72 + r() * .34), { n: [0, 0, 1] });
    for (let i = 0; i < 7; i++) { const a = a0 + i * .9 + r() * .3, d = R * P[0][1]; m.beam([x + Math.cos(a) * d * .8, y + Math.sin(a) * d * .8, g + .26], [x + Math.cos(a) * d * 1.5, y + Math.sin(a) * d * 1.5, g - .06], .13, .05, TON(C, .7 + r() * .3)); } m.id = 0; S0.posts.push({ x, y, r: R * 1.3, h: g + H }); return T;
  }
  let S0 = null;
  function agaclar(S) {
    S0 = S; const m = S.m; for (const [u, v, R, H, sd] of GOV) {
      const [x, y] = XY(u, v), r = rng(sd * 7), T = govde(m, x, y, R, H, sd, [[0, 1.3], [.14, 1.02], [.5, .94], [.78, 1.04], [1, 1.28]]), C = rgb(104, 94, 84);
      for (let i = 0; i < 5; i++) { const a = i * 1.3 + sd, d = R * .8, b = [T[0] + Math.cos(a) * d, T[1] + Math.sin(a) * d, T[2] - .2], k = .42 + r() * .4, e = [b[0] + Math.cos(a) * k * .7, b[1] + Math.sin(a) * k * .7, b[2] + k]; m.beam(b, e, .15, .11, TON(C, .8 + r() * .4)); // budanmış kollar, ucundan ince sürgün
        for (let j = 0; j < 4; j++) { const w = a + (r() - .5) * 1.8, l = .8 + r() * 1.1, c = [e[0] + Math.cos(w) * l * .32, e[1] + Math.sin(w) * l * .32, e[2] + l * .9]; m.beam(e, c, .03, .012, TON(C, .8)); for (let s = 0; s < 2; s++) { const t = .45 + r() * .5, k = .035 + r() * .03, p = [0, 1, 2].map(i => lerp(e[i], c[i], t) + (r() - .5) * .08); m.box(p[0] - k, p[1] - k, p[2] - k, p[0] + k, p[1] + k, p[2] + k, TON(SEC(r, [rgb(168, 150, 76), rgb(138, 126, 70), rgb(172, 134, 66)]), .8 + r() * .3), GS); } } }
    }
    const [x, y] = XY(KUT[0], KUT[1]); govde(m, x, y, KUT[2], KUT[3], KUT[4], [[0, 1.3], [.2, 1.02], [1, .9]], 1);
    { const r = rng(4), g = groundH(x, y); for (let i = 0; i < 7; i++) { const a = r() * 6.28, d = KUT[2] * .72, h = 1.1 + r() * .95; m.beam([x + Math.cos(a) * d, y + Math.sin(a) * d, g + .7], [x + Math.cos(a) * d * .9, y + Math.sin(a) * d * .9, g + h], .09, .03, TON(rgb(156, 134, 108), .7 + r() * .5)); } }
  }
  YAYA.tarla = { KOPEK, ARAC, YV };
  yayaSahne('tarla', {
    yogun: 2, yaprak: .42, sallan: .6, baslik: 'Tarla', ipucu: 'Sabah. Rüzgâr var, kimse konuşmuyor.', mode: 'gun', sinir: [-12, 12, -12, 12], kamS: [-6, 6, -6, 6], toz: rgb(150, 140, 120), esinti: .5, soguk: 0, buz: 0, yari: 2.3, banket: .5, sev: 5, serit: 1.1,
    yol: [-60, -40, -24, -12, 0, 12, 24, 40, 60].map(u => [u, YV(u), .7]),
    vakit: { gun: { ad: 'Kapalı sabah', e: { ...YVS, roof: -1, sun: V.norm([-.52, .22, .82]), sunC: [.30, .32, .33], sky: [.55, .60, .63], gnd: [.25, .26, .25], lamp: 0, amb: .5, doy: .86, cloud: .5, sis: [.33, .375, .38, .86], sisA: [13, 40, -99, -98], vig: .6 } } },
    ham(u, v) { const d = UST(u, v), n = NO.n(u * .05 + 3, v * .05); return .12 * NO.n(u * .3, v * .3) + smooth(1, 46, d) * 9 * (.8 + .4 * n) + smooth(4, 22, d) * 1.1 * (NO.n(u * .09 + 7, v * .07) - .2) - smooth(-6, -15, v) * .5 + smooth(-15.4, -17, v) * .45; },
    boya(u, v, x, y, d, s, g) {
      const n = NO.n(u * .3 + 5, v * .3), n2 = NO.n(u * 1.1, v * 1.1 + 7), a = Math.abs(d) + (n2 - .5) * .5, D = UST(u, v), F = (T, p = .2, q = .7) => firca(T, u, v, g, p, q), K = (A, B, k) => A.map((c, i) => lerp(c, B[i], k));
      if (a < 1.95) { const iz = Math.abs(Math.abs(d) - .85) < .3, k = clamp(n2 * 2.4 + g * 1.6 + (iz ? -.6 : .5), 0, 4) | 0; return ASFT[k].map(c => c * (NO.n(s * .7, d * 3) > .74 ? .88 : 1)); }
      if (a < 2.7) return F(TOPR, .3, 1);
      if (D > 0) { // yamaç: birbirine karışan ekin, anız ve nadas şeritleri, aralarında ince sınır çizgileri
        const e = D + u * .22 + (n - .5) * 1.1, e2 = D - u * .34 + (n - .5) * .9, yk = smooth(4.2, 5.6, e), sp = smooth(10.8, 12.4, e) * (1 - smooth(15.2, 17, e2)), k3 = smooth(11, 17, D + (n - .5) * 3), sinir = Math.abs(e - 5) < .2 || Math.abs(e - 11.3) < .22 || Math.abs(e2 - 16) < .18, ad = smooth(.62, .7, NO.n(u * .13 + 20, v * .2 + 4)) * (1 - sp);
        let c = K(F(KURU, .3, 1), F(EKIN), yk); c = K(c, F(SAP), Math.max(sp, ad * .6, k3 * .8)); if (sinir) c = K(c, [166, 152, 112], .6); return c; }
      const sr = SUR(u, v), cev = Math.hypot((u - .2) / 5.4, (v + 1.5) / 3.1) + (n - .5) * .8, cip = 1 - smooth(3.3, 6.2, -D + (n - .5) * 2), bant = smooth(-15.6, -16.8, v - u * .06 + (NO.n(u * .4 + 9, v * .4) - .5) * 1.6);
      let c = K(F(EKIN, .3, .9), F(EKIN2, .3, .9), smooth(.4, .65, NO.n(u * .22 + 2, v * .3))); c = K(c, F(TOPR, .5, 1.4), Math.max(1 - smooth(.75, 1.25, cev), cip * .7, smooth(.64, .74, n2) * .5));
      if (sr > 0) { const k = (v + u * .22) / .86 + (NO.n(u * .3, v * .3) - .5) * .5, f = k - Math.floor(k), t = clamp((f < .5 ? f * 8 : (1 - f) * 8) + (n2 - .5) * 2 + g * 1.1 - .4, 0, 4) | 0; c = K(c, SURUK[t], sr); }
      return bant > 0 ? K(c, K(F(KURU, .5, 1.3), SURUK[2], smooth(.45, .7, n2) * .6), bant) : c;
    },
    kur(S) {
      const m = S.m, r = rng(77); agaclar(S); const agY = [...GOV, KUT].map(([u, v, R]) => [u, v, R + .25]), bosA = (u, v, e = 0) => !agY.some(a => Math.hypot(u - a[0], v - a[1]) < a[2] + e), kisiY = (u, v) => Math.hypot((u - .2) / 5, (v + 1.2) / 3) < 1 || Math.abs(UST(u, v) + 3.6) < 2.1;
      // yol kenarındaki kızıl kahve kuru ot şeridi: öbek öbek, aralıklı
      const P = []; for (let i = 0; i < 620; i++) { const u = lerp(-15, 15, r()), ust = r() < .6, v = YV(u) + (ust ? 2.9 + r() * 1.5 : -2.9 - r() * 1), [x, y] = XY(u, v), n = NO.n(u * .45 + (ust ? 3 : 17), ust ? 2 : 8); if (r() > smooth(.34, .62, n) * (ust ? 1 : .35)) continue; if (!ust && kisiY(u, v)) continue; P.push([x, y, (ust ? .55 : .34) + r() * .5 * n, 7]); } KIRHURDA.ot(S, P, 3);
      // ön plan: ağaç diplerinde uzun kuru ot
      const Q = []; for (let i = 0; i < 520; i++) { const u = lerp(-12, 12, r()), v = lerp(-30, -16.4, r()), n = NO.n(u * .5 + 9, v * .5); if (!bosA(u, v) || Math.hypot(u - KOPEK[0], v - KOPEK[1]) < 1.25 || r() > smooth(.3, .62, n)) continue; const [x, y] = XY(u, v); Q.push([x, y, .35 + n * .6 * (.6 + r() * .7), 8]); } KIRHURDA.ot(S, Q, 9);
      const EK = [[88, 102, 66], [98, 110, 72], [78, 92, 60], [112, 114, 78]].map(c => rgb(...c)), SM = [[132, 124, 88], [122, 114, 80], [144, 134, 98]].map(c => rgb(...c));
      S.ot(34000, (u, v, d, r) => { if (Math.abs(u) > 13 || v < -6.2 || v > 46 || d < 2.8) return 0; const D = UST(u, v), n = NO.n(u * .32 + 2, v * .34); if (D < 0 && Math.hypot((u - .2) / 5, (v + 1.4) / 2.6) < 1) return r() < .12 ? [SEC(r, SM), 1] : 0; return r() < .14 + smooth(.36, .66, n) * .6 ? [SEC(r, r() < (D > 0 ? .5 : .2) ? SM : EK), r() < .7 ? 1 : 2] : 0; }, 9);
      // anız sapları ve saman kırığı: kişilerin durduğu yerde
      for (let i = 0; i < 520; i++) { const w = r() * 6.28, q = Math.sqrt(r()), u = .2 + Math.cos(w) * q * 6, v = -1.4 + Math.sin(w) * q * 3.6; if (Math.abs(u - .2) < 1.5 && Math.abs(v + 2.5) < .75) continue; const [x, y] = XY(u, v), z = groundH(x, y), a = r() * 6.28, l = .1 + r() * .26; m.beam([x, y, z + .015], [x + Math.cos(a) * l, y + Math.sin(a) * l, z + .03 + r() * .05], .014, .012, TON(rgb(178, 160, 118), .6 + r() * .55), GS); }
      // sürülmüş tarlada kesek
      for (let i = 0; i < 900; i++) { const u = lerp(-12, 12, r()), v = lerp(-17, -5.6, r()); if (SUR(u, v) < .5 || !bosA(u, v)) continue; const [x, y] = XY(u, v), z = groundH(x, y), q = .035 + r() * r() * .12; m.yumru(x - q, y - q, z - q * .5, x + q * (1 + r() * .5), y + q, z + q * 1.1, TON(rgb(88, 76, 66), .55 + r() * .8), GS); }
      // dökülmüş sarı yapraklar: gövdelerden tarlaya doğru seyrelir
      for (let i = 0; i < 900; i++) { const A = agY[(r() * 3) | 0], w = r() * 6.28, q = Math.pow(r(), .7) * 5.4, u = A[0] + Math.cos(w) * q * 1.2, v = A[1] + Math.sin(w) * q * .9 + 1.6; if (!bosA(u, v, -.15) || Math.abs(u) > 11) continue; const [x, y] = XY(u, v), z = groundH(x, y), k = .045 + r() * .035; m.box(x - k, y - k, z, x + k, y + k, z + .025, TON(SEC(r, [rgb(186, 164, 92), rgb(160, 132, 70), rgb(196, 178, 118), rgb(128, 104, 62)]), .75 + r() * .4), GS); }
      // taşlar
      let id = 60; for (const [u, v, R] of [[.4, -18.6, .4], [1.0, -18.9, .24], [1.3, -20.2, .3], [-6.3, -19.6, .44], [-3.7, -19.4, .22], [6.9, -19.6, .36], [4.3, -20, .2], [-.3, -17.1, .18], [6.1, 4.2, .2], [-6.3, 2.4, .18]]) { const [x, y] = XY(u, v); m.id = id++; rock(m, x, y, groundH(x, y) - .08, R, id, { c: rgb(112, 114, 112), sz: .8 }); } m.id = 0;
      for (let i = 0; i < 200; i++) { const u = lerp(-12, 12, r()), v = YV(u) - 2.5 - r() * 1.8, [x, y] = XY(u, v), q = .03 + r() * r() * .07; m.box(x - q, y - q, groundH(x, y) - .02, x + q, y + q, groundH(x, y) + q, TON(rgb(140, 138, 130), .6 + r() * .6), GS); }
      // çalılar: solda böğürtlen, yamaçta tek tük
      for (const [u, v, t, k] of [[-6.7, -17.2, 'cali', .8], [-7, -19, 'katirtirnagi', .7], [-5.9, -22, 'bodur', .7], [7.1, -18.6, 'katirtirnagi', .6], [1.8, -22.4, 'kuru', .7], [-2.4, -22.8, 'kuru', .7]]) for (const q of [0, 1]) S.cali(t, u + q * .3, v + q * .2, k, 90 + (u * 7 | 0) + q * 31);
      for (let i = 0, n = 0; i < 300 && n < 26; i++) { const u = lerp(-13, 13, r()), v = YV(u) + 7 + r() * 24; if (NO.n(u * .2, v * .2 + 9) < .48) continue; S.cali(SEC(r, ['geven', 'yavsan', 'bodur', 'cal']), u, v, .28 + r() * .34, 400 + i); n++; }
      S.lights.push({ p: [...XY(.1, -.6), 5.2], c: [.34, .36, .35], r: 9.5, near: 2.4 }, { p: [...XY(1.2, -16.4), 4], c: [.24, .25, .24], r: 7, near: 2 });
    },
    oyuncu: () => ({ x: 0, y: -6, h: 0 }), kurD(g, D) { D.ben.gizli = 1; D.arac = ARAC.map(([k, u, e, renk]) => { const v = YV(u) - 3.5 + e, [x, y] = XY(u, v), [a, b] = [XY(u - 1, YV(u - 1)), XY(u + 1, YV(u + 1))], q = YAYA.arac(g, k, x, y, Math.atan2(b[1] - a[1], b[0] - a[0]) + e * .3, { renk, yas: k === 'cip' ? 1 : 1, no: 3 }); return q; }); }, olay() { }, kam: () => [0, 0, 1], sesler() { },
    ciz(g, m, soft, L) {
      const c = SN.D && SN.D.arac && SN.D.arac[0]; if (c) { const b = c.b || c, f = b.dir([1, 0, 0]), Z = b.p[2] - b.dim.com; m.at(b.p[0], b.p[1], Z, Math.atan2(f[1], f[0]), q => { q.id = 0; q.halka([[1.72, -.1, 0, .09, .09], [1.82, -.1, 0, .09, .09], [1.9, -.1, 0, .05, .05]], rgb(54, 74, 150), { emis: .12 }, 8); for (const s of [-1, 1]) { const y = s * .715; q.box(-.95, Math.min(y, y + s * .015), .84, -.1, Math.max(y, y + s * .015), .93, rgb(206, 208, 200)); } }); }
      const F = typeof FILM !== 'undefined' && FILM.OLAY[FILM.olay]; if (F && F.sahne === 'tarla') F.ciz(g, m, soft, L);
    }
  });
}
