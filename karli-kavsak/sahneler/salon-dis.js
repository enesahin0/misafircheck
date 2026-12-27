// Salonun dışı: gece, tozlu kasaba sokağı. Arkada dükkânlar, yanda bakkal, önde nalbant, su kulesi, bağlı atlar. Işık az: birkaç pencere, iki fener, nalbantın közü
const SALON_DIS = (() => {
  const PI = Math.PI, GS = { mat: MAT.GOLGESIZ }, AH = rgb(120, 88, 66), AH2 = rgb(84, 62, 50), AH3 = rgb(150, 112, 80), KOYU = rgb(52, 42, 40), DEMIR = rgb(48, 48, 54), SARI = rgb(236, 168, 90), MAVI = rgb(44, 52, 78);
  const PA = 2 / (PPM * 2 * Math.SQRT1_2), PZ = 2 / (PPM * 2 * .866);
  const yaz = (K, o, zt, s, c) => { const L = [...s].map(h => HARF[h === 'İ' ? 'I' : h]), en = L.reduce((a, b) => a + (b.length / 5 + 1) * PA, -PA); let x = o - en / 2; for (const b of L) { const g = b.length / 5; for (let i = 0; i < b.length; i++) if (b[i] === '#') K(x + (i % g) * PA, x + (i % g + 1) * PA, zt - (((i / g) | 0) + 1) * PZ, zt - ((i / g) | 0) * PZ, .03, c); x += (g + 1) * PA; } return en; };
  const sandik = (m, x, y, z, a, h, c) => { m.box(x, y, z, x + a, y + a, z + h, c); duzOn(m, y)(x + .05, x + a - .05, z + h * .42, z + h * .58, .02, TON(c, .7)); duzYan(m, x)(y + .05, y + a - .05, z + h * .42, z + h * .58, .02, TON(c, .7)); };
  const fici = (m, x, y, k = 1) => { m.halka([[0, x, y, .24 * k, .24 * k], [.36 * k, x, y, .31 * k, .31 * k], [.76 * k, x, y, .24 * k, .24 * k]], AH, {}, 12); for (const z of [.12, .56]) m.halka([[z * k, x, y, .3 * k, .3 * k], [(z + .07) * k, x, y, .31 * k, .31 * k]], DEMIR, {}, 12); };
  const fener = (S, x, y, z, k = 1) => { const m = S.m; m.box(x - .07, y - .07, z, x + .07, y + .07, z + .2, rgb(255, 190, 106), { emis: .8, ...GS }); m.box(x - .09, y - .09, z + .2, x + .09, y + .09, z + .26, DEMIR); S.lights.push({ p: [x, y, z - .2], c: [.50 * k, .31 * k, .14 * k], r: 4.6, near: .6 }); fenerler.push([x, y, z + .1]); };
  const fenerler = [];

  // ahşap dükkân, yerelde -y yönüne bakar: önü yalancı cepheli, sundurmalı
  function dukkan(S, x, y, h, o) {
    const m = S.m, { w, d, z: H, c, ad, id, isik = [] } = o, C = rgb(...c), r = rng(id); m.at(x, y, 0, h, t => {
      t.id = id; t.box(-w / 2, .1, 0, w / 2, d, H - 1.1, TON(C, .8), { top: rgb(58, 50, 50) }); t.box(-w / 2 - .08, 0, 0, w / 2 + .08, .14, H, C, { top: KOYU }); t.box(-w / 2 - .16, -.08, H, w / 2 + .16, .2, H + .14, AH3); t.id = 0;
      const F = duzOn(t, 0), Y = duzYan(t, -w / 2); for (let z = .3; z < H - .1; z += .3) F(-w / 2, w / 2, z, z + .068, .02, TON(C, .8)); for (let z = .3; z < H - 1.2; z += .3) Y(.16, d, z, z + .068, .02, TON(C, .66));
      F(-.46, .46, .12, 2.2, .03, AH3); F(-.37, .37, .12, 2.1, .04, TON(AH2, .9)); F(-.26, .26, 1.2, 1.95, .05, isik[1] ? SARI : MAVI, isik[1] ? .5 : .22);
      [-1, 1].forEach((s, i) => { const a = s * (w / 4 + .3), q = isik[i * 2]; F(a - .56, a + .56, .82, 2.12, .03, AH3); F(a - .47, a + .47, .92, 2.02, .04, q ? SARI : MAVI, q ? .5 : .22); F(a - .03, a + .03, .92, 2.02, .05, AH3); F(a - .47, a + .47, 1.5, 1.56, .05, AH3); if (q) { F(a - .47, a - .28, .92, 2.02, .045, rgb(170, 84, 56), .3); F(a + .28, a + .47, .92, 2.02, .045, rgb(170, 84, 56), .3); } });
      t.box(-w / 2 - .1, -1.5, 0, w / 2 + .1, 0, .12, AH2, { top: TON(AH, .9) }); for (const a of [-w / 2 + .05, -w / 6, w / 6, w / 2 - .05]) t.box(a - .05, -1.42, .12, a + .05, -1.32, 2.5, AH3); t.id = id + 1; t.box(-w / 2 - .16, -1.56, 2.5, w / 2 + .16, 0, 2.6, AH2, { top: TON(AH, .72) }); t.id = 0;
      { const zt = H - .3, e = [...ad].reduce((a, q) => a + (HARF[q === 'İ' ? 'I' : q].length / 5 + 1) * PA, -PA); F(-e / 2 - .22, e / 2 + .22, zt - 5 * PZ - .16, zt + .16, .02, rgb(...(o.tab || [52, 44, 42]))); yaz(F, 0, zt, ad, rgb(...(o.yazi || [206, 178, 130]))); }
    });
    S.boxes.push(o.kutu); if (isik.some(Boolean)) { const s = [Math.sin(h), -Math.cos(h)]; S.lights.push({ p: [x + s[0] * 1.3, y + s[1] * 1.3, 1.5], c: [.40, .25, .12], r: 4.2, near: .7 }); }
  }
  function nalbant(S) { // önü açık ahır: ocakta köz, örs, saman, nal tabelası
    const m = S.m, x0 = -13.6, x1 = -8.2, y0 = -17.2, y1 = -13, H = 2.7, C = rgb(112, 80, 60), F = duzOn(m, y0), Y = duzYan(m, x0); m.id = 230; m.box(x0, y1 - .14, 0, x1, y1, H + .5, TON(C, .8)); m.box(x1 - .14, y0, 0, x1, y1, H, C); m.box(x0, y0 + 1.9, 0, x0 + .14, y1, H, C); m.id = 0;
    duzOn(m, y1 - .14)(x0 + .14, x1 - .14, 0, H, .01, rgb(78, 52, 40)); for (let u = x0 + .3; u < x1 - .2; u += .34) duzOn(m, y1 - .14)(u, u + .06, 0, H, .02, rgb(58, 40, 34)); for (let u = y0 + 2; u < y1; u += .34) Y(u, u + .06, 0, H, .01, TON(C, .72));
    for (const [x, y] of [[x0 + .07, y0 + .07], [x0 + 2.6, y0 + .07], [x1 - .07, y0 + .07], [x0 + .07, y0 + 1.95]]) m.box(x - .08, y - .08, 0, x + .08, y + .08, H, AH3); m.box(x0 - .1, y0 - .06, H - .1, x1 + .1, y0 + .14, H + .06, AH3);
    m.id = 231; { const e = .35, a = x0 - e, b = x1 + e, p = y0 - .5, q = y1 + e, o = (y0 + y1) / 2 + .6, R = rgb(92, 70, 60); m.quad([a, p, H], [b, p, H], [b, o, H + 1.15], [a, o, H + 1.15], R); m.quad([a, o, H + 1.15], [b, o, H + 1.15], [b, q, H], [a, q, H], TON(R, .9)); m.quad([a, q, H], [a, p, H], [a, o, H + 1.15], [a, o, H + 1.15], TON(R, .6), { n: [-1, 0, 0] }); m.id = 0; for (let i = 1; i < 6; i++) { const u = i / 6, y = lerp(p, o, u), z = lerp(H, H + 1.15, u); m.beam([a, y, z + .02], [b, y, z + .02], .03, .03, TON(R, .7), GS); } }
    m.box(x1 - 1.7, y1 - 1.2, 0, x1 - .3, y1 - .3, .85, rgb(110, 84, 76)); m.box(x1 - 1.5, y1 - 1.05, .85, x1 - .5, y1 - .5, .93, rgb(255, 120, 44), { emis: .9, ...GS }); m.box(x1 - 1.6, y1 - 1.1, 1.8, x1 - .4, y1 - .14, H, rgb(80, 62, 58)); // ocak ve davlumbaz
    { const x = -10.9, y = -15.6; m.halka([[0, x, y, .24, .24], [.5, x, y, .22, .22]], AH2, {}, 10); m.box(x - .12, y - .1, .5, x + .12, y + .1, .66, DEMIR); m.box(x - .34, y - .12, .66, x + .22, y + .12, .8, rgb(86, 88, 96)); } // örs
    for (const [x, y, z] of [[x0 + .4, y1 - 1.3, 0], [x0 + 1.3, y1 - 1.2, 0], [x0 + .8, y1 - 1.25, .55]]) m.yumru(x, y, z, x + .82, y + .6, z + .55, rgb(168, 134, 74)); for (const u of [0, .35, .7]) duzOn(m, y1 - .14)(x0 + 2.6 + u, x0 + 2.8 + u, 1.5, 1.76, .04, DEMIR);
    { const a = x0 + 2.5, zt = H - .06, y = y0 - .58; m.box(a - 1.95, y, zt - 5 * PZ - .14, a + 1.95, y + .08, zt + .14, rgb(48, 40, 40)); yaz(duzOn(m, y), a, zt, 'NALBANT', rgb(206, 178, 130)); }
    S.lights.push({ p: [x1 - 1.4, y1 - 1.7, 1.5], c: [.70, .33, .11], r: 4.6, near: .6 }, { p: [-11.2, -18, 1.2], c: [.28, .15, .07], r: 4, near: .8 }); S.boxes.push([x0, y0, -1, x1, y1, H]);
  }
  function kule(S, x, y) { // ahşap su kulesi
    const m = S.m, z = 2.5; for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) m.beam([x + a * .72, y + b * .72, z], [x + a * .95, y + b * .95, 0], .075, .085, AH); for (const s of [-1, 1]) { m.beam([x - .9, y + s * .9, .5], [x + .76, y + s * .76, 2.6], .035, .035, AH2); m.beam([x + s * .9, y - .9, .5], [x + s * .76, y + .76, 2.6], .035, .035, AH2); } m.box(x - .95, y - .95, z, x + .95, y + .95, z + .12, AH3);
    m.id = 240; m.halka([[z + .12, x, y, .86, .86], [z + 1.75, x, y, .8, .8]], AH, {}, 16); m.halka([[z + 1.75, x, y, .92, .92], [z + 2.35, x, y, .06, .06]], rgb(92, 72, 62), {}, 16); m.id = 0; for (const q of [.4, 1, 1.5]) m.halka([[z + q, x, y, .88, .88], [z + q + .07, x, y, .88, .88]], DEMIR, {}, 16); m.beam([x - .5, y - .6, z], [x - .7, y - 1.2, 1.7], .05, .05, DEMIR); S.boxes.push([x - .8, y - .8, -1, x + .8, y + .8, 4.5]);
  }
  function araba(S, x, y, h) { // üstü bezli yük arabası, koşumsuz
    S.m.at(x, y, 0, h, t => { t.id = 250; t.box(-1.5, -.62, .72, 1.5, .62, 1.25, AH, { top: AH2 }); t.id = 251; for (let i = 0; i < 8; i++) { const a0 = i / 8 * PI, a1 = (i + 1) / 8 * PI, P = (a, u) => [u, -Math.cos(a) * .72, 1.25 + Math.sin(a) * 1.05], n = [0, -Math.cos((a0 + a1) / 2), Math.sin((a0 + a1) / 2)]; t.quad(P(a0, -1.62), P(a0, 1.62), P(a1, 1.62), P(a1, -1.62), rgb(176, 162, 140), { n }); t.quad([-1.62, 0, 1.25], P(a0, -1.62), P(a1, -1.62), [-1.62, 0, 1.25], rgb(70, 58, 52), { n: [-1, 0, 0] }); } t.id = 0;
      for (const [a, R] of [[-1, .56], [1, .48]]) for (const s of [-1, 1]) for (let i = 0; i < 12; i++) { const p = i / 12 * 2 * PI, q = (i + 1) / 12 * 2 * PI, b = s * .74, P = v => [a + Math.cos(v) * R, b, R + Math.sin(v) * R]; t.beam(P(p), P(q), .04, .04, AH2); if (i % 2 === 0) t.beam([a, b, R], P(p), .022, .022, AH3); } t.beam([1.5, 0, .7], [3.1, 0, .12], .05, .04, AH3); }); S.boxes.push([x - 1.2, y - .8, -1, x + 1.2, y + .8, 2]);
  }
  const YOL = (x, y) => { const n = q => (NO.n(q * .25, 3) - .5) * .9, a = Math.abs(Math.abs(y - 11.2 - n(x)) - .62) < .1 && y > 8, b = Math.abs(Math.abs(y + 10.2 - n(x + 40)) - .62) < .1, c = Math.abs(Math.abs(x + 11.2 - n(y + 80)) - .62) < .1; return a || b || c; };
  return {
    fenerler,
    zemin(x, y, g) { // tozlu toprak, tekerlek izleri, salonun önünde tahta kaldırım
      const n = NO.n(x * .35 + 5, y * .35), k = NO.n(x * 1.3, y * 1.3 + 7), t = .8 + (n - .5) * .46 + (k > .62 ? .07 : k < .36 ? -.06 : 0) - (YOL(x, y) ? .16 : 0) + g * .03; if (x > -6.5 && x < 5 && y > -6.4 && y < 5.2) { const q = x < -4.95 ? y : x, w = ((q % .34) + .34) % .34, e = (w < .06 ? .62 : .88 + NOH(Math.floor(q / .34) & 255, 7) * .2); return [92 * e, 70 * e, 58 * e]; } return [112 * t, 92 * t, 82 * t];
    },
    kur(S) {
      const m = S.m, r = rng(404); fenerler.length = 0;
      dukkan(S, 7.2, 14, 0, { w: 5.2, d: 4, z: 4.3, c: [128, 98, 78], ad: 'BERBER', id: 210, isik: [1, 0, 0], kutu: [4.6, 14, -1, 9.8, 18, 4] }); dukkan(S, 13, 14.3, 0, { w: 5, d: 4, z: 3.9, c: [98, 106, 104], ad: 'TERZİ', id: 214, isik: [0, 0, 1], tab: [70, 40, 38], kutu: [10.5, 14.3, -1, 15.5, 18.3, 3.6] }); dukkan(S, 18.4, 14, 0, { w: 4.6, d: 4, z: 4.4, c: [120, 84, 66], ad: 'HAN', id: 218, isik: [0, 0, 0], kutu: [16.1, 14, -1, 20.7, 18, 4] });
      dukkan(S, 10.4, 3.7, -PI / 2, { w: 5.4, d: 4.4, z: 4, c: [116, 92, 82], ad: 'BAKKAL', id: 222, isik: [0, 1, 0], kutu: [10.4, 1, -1, 14.8, 6.4, 3.7] });
      nalbant(S); kule(S, -16, -8.7); araba(S, -1.2, -9.3, .12);
      // bağlama direği ve atlar
      m.beam([-7.5, -3.2, .95], [-7.5, .6, .95], .05, .05, AH3); for (const y of [-3.1, -1.3, .5]) m.box(-7.56, y - .06, 0, -7.44, y + .06, 1.02, AH3); m.at(-8.75, -2.3, 0, .06, t => at(t, { c: rgb(96, 62, 44), yele: rgb(40, 30, 30) })); m.at(-8.7, -.3, 0, -.08, t => at(t, { c: rgb(136, 124, 116), yele: rgb(74, 66, 66) }));
      m.box(-7.2, 1.3, 0, -6.7, 3, .5, AH2, { top: rgb(46, 60, 84) }); // yalak
      // fenerli iki direk
      for (const [x, y, s] of [[-9.3, -9, 1], [3.6, 9.4, -1]]) { m.box(x - .06, y - .06, 0, x + .06, y + .06, 2.7, AH2); m.beam([x, y, 2.6], [x + s * .45, y - .1, 2.6], .035, .035, AH2); fener(S, x + s * .45, y - .1, 2.28); S.posts && S.posts.push({ x, y, r: .12, h: 2.6 }); }
      // çit
      const cit = (a, b, c, d, n) => { for (let i = 0; i <= n; i++) { const x = lerp(a, c, i / n), y = lerp(b, d, i / n); m.box(x - .06, y - .06, 0, x + .06, y + .06, 1.05, AH); } for (const z of [.45, .85]) m.beam([a, b, z], [c, d, z], .04, .04, AH2); }; cit(-20.4, -12.2, -15.4, -12.2, 4); cit(-15.4, -12.2, -15.4, -18.8, 5); m.at(-17.6, -14.8, 0, 2.5, t => esek(t)); m.yumru(-16.9, -13.7, 0, -16, -12.9, .4, rgb(150, 122, 72));
      // fıçı, sandık, çuval; kaya, çalı, kaktüs
      for (const [x, y, k] of [[4.2, -6.9, 1], [3.5, -7.2, .9], [-14.4, -13.6, .95], [8.6, 7.6, 1]]) fici(m, x, y, k); sandik(m, 1.9, -7.4, 0, .62, .56, AH); sandik(m, 1.4, -8.1, 0, .5, .46, AH3); sandik(m, 2, -7.35, .56, .46, .42, TON(AH, 1.15)); for (const [x, y] of [[-7.7, -15.4], [-7.2, -15.9]]) m.yumru(x - .28, y - .22, 0, x + .28, y + .22, .46, rgb(150, 132, 104));
      let id = 260; for (const [x, y, R] of [[-13.6, -10.4, .4], [-5.2, -13.8, .42], [-3.6, -13.2, .26], [-16.6, -21.4, .7], [9.4, 9.9, .3], [17, 9.6, .4]]) { m.id = id++; rock(m, x, y, -.08, R, id, { c: rgb(122, 104, 98), sz: .8 }); } m.id = 0;
      for (const [x, y] of [[-12.9, -8.4], [-9.6, -11.8], [-18.4, -10.4], [-4, -12.2], [-12.6, -20.6], [8.2, -1.2], [11, 9.6]]) for (let i = 0; i < 9; i++) { const a = r() * 2 * PI, k = .16 + r() * .2; m.beam([x, y, 0], [x + Math.cos(a) * k, y + Math.sin(a) * k, .2 + r() * .24], .025, .015, TON(rgb(118, 104, 70), .8 + r() * .4), GS); }
      for (const [x, y, k] of [[-12.6, -5.2, .9], [-6.6, -12.6, .8]]) { const C = rgb(74, 98, 70); m.halka([[0, x, y, .15 * k, .15 * k], [1.3 * k, x, y, .16 * k, .16 * k], [1.5 * k, x, y, .06 * k, .06 * k]], C, {}, 8); for (const [s, z] of [[-1, .55], [1, .8]]) { m.beam([x, y, z * k], [x + s * .34 * k, y - s * .34 * k, z * k], .075 * k, .075 * k, C); m.beam([x + s * .34 * k, y - s * .34 * k, (z - .04) * k], [x + s * .34 * k, y - s * .34 * k, (z + .42) * k], .08 * k, .06 * k, C); } }
      // ay ışığı: çok hafif, soğuk
      for (const [x, y] of [[8, 11], [16, 11], [8.6, 1], [-10, -3], [-9, -11], [-17, -10], [-1, -10], [-13, -20]]) S.lights.push({ p: [x, y, 6.5], c: [.155, .185, .295], r: 10, near: 2 });
    }
  };
})();
