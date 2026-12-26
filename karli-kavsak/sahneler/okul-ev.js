// Köy okulunun sınıf dışında kalan yeri: sağ üstte malzeme odası, solda öğretmen odası, altta koridor, sağ altta öteki odalar.
// Bahçede taş duvar, arkasında karlı köy yolu, iki ağaç, yol kenarında oynayan iki köpek. okul.js bunu çağırır.
const OKUL_EV = (() => {
  const PI = Math.PI, AY = 4, AX = 5, H = 3.2, GS = { mat: MAT.GOLGESIZ }, KAR = rgb(214, 224, 244), DEMIR = rgb(30, 28, 30), KAGIT = rgb(184, 180, 172), TEPE = rgb(74, 62, 52);
  const DEPO = { x1: 11.5, y0: -.5 }, KOR = [-13.4, -4.22], BOL = -8.8, SOL = -24, ALT = -26, DUV = AY + 4.9, KOPEK = [16.6, 18.3];
  const icte = (x, y) => y < AY; // bina iki yana da kadrajın dışına uzar
  const yolOrta = x => 14.7 + Math.sin(x * .21 + 1) * .3 + Math.sin(x * .53) * .12;
  // Dışarının zemini: kar, ortasından geçen çiğnenmiş toprak yol, iki teker izi
  const zemin = (x, y, g) => {
    if (icte(x, y)) return y < KOR[0] - .22 ? [56, 51, 46] : y < KOR[1] ? [51, 50, 47] : x > AX ? [38, 36, 33] : x < -5.7 ? [38, 32, 27] : [76, 54, 38]; // derz rengi, karonun az koyusu
    const n = NO.n(x * .35 + 4, y * .35), k = NO.n(x * 1.3, y * 1.3 + 7), f = clamp(1 - (y - 18.5) / 11, .3, 1), q = 226 + (n - .5) * 44 + (k > .62 ? 14 : 0) + g * 5; let c = [q * .88, q * .94, q * 1.06];
    const d = y - yolOrta(x), a = Math.abs(d) + (NO.n(x * .9 + 30, y * .9) - .5) * .5; if (a < 1.65) {
      const iz = Math.abs(Math.abs(d + (NO.n(x * .5, 3) - .5) * .16) - .72), u = NO.n(x * 1.7 + 9, y * 3.4), cam = [104, 88, 74], cig = [168, 166, 170]; let w = iz < .2 ? 1 : iz < .34 ? .6 : u > .6 ? .5 : .12; if (a > 1.35) w *= .4;
      const t = .9 + u * .2; c = cig.map((v, i) => lerp(v, cam[i], w) * t + g * 5);
    } else if (a < 2) c = c.map(v => v * 1.06);
    return c.map((v, i) => Math.min(250, v * lerp(1, f, [1, .97, .9][i])));
  };
  // karo döşeme: her karo kendi tonunda, arası derz
  const karo = (m, x0, y0, x1, y1, q, C, oyna, s, e = .035) => { const r = rng(s); for (let x = x0; x < x1 - .01; x += q) for (let y = y0; y < y1 - .01; y += q) { const k = 1 + (NO.n(x * .8, y * .8 + 9) - .5) * .22 + (r() - .5) * oyna, X = Math.min(x1, x + q - e), Y = Math.min(y1, y + q - e); m.quad([x + e, y + e, .012], [X, y + e, .012], [X, Y, .012], [x + e, Y, .012], TON(C, k), { n: [0, 0, 1], ...GS }); } };
  const kutu = (m, x, y, z, a, b, h, c, bant) => { m.box(x, y, z, x + a, y + b, z + h, c, { top: TON(c, 1.16) }); if (bant) m.box(x + a * .42, y - .005, z, x + a * .58, y + b + .005, z + h + .006, TON(c, 1.3)); };
  const raf = (m, x0, y0, x1, y1, Z, h, C) => { for (const x of [x0, x1 - .05]) for (const y of [y0, y1 - .05]) m.box(x, y, 0, x + .05, y + .05, h, C); for (const z of Z) m.box(x0, y0, z - .05, x1, y1, z, TON(C, .8), { top: C }); };
  const kapi = (m, a, b, y, id, K) => { m.id = id; for (const [p, q, z0, z1] of [[a - .1, a, 0, 2.3], [b, b + .1, 0, 2.3], [a - .1, b + .1, 2.2, 2.32]]) m.box(p, y - .2, z0, q, y, z1, TON(K, .8)); m.id = id + 1; m.box(a, y - .14, 0, b, y - .06, 2.2, K); m.id = 0; const Q = duzOn(m, y - .14); for (const [z0, z1] of [[.25, .95], [1.15, 1.95]]) Q(a + .16, b - .16, z0, z1, .02, TON(K, .82)); Q(a + .08, a + .2, 1, 1.12, .05, rgb(190, 184, 170)); };
  const sandalye = (m, x, y, h, C, id) => m.at(x, y, 0, h, t => { t.id = id; t.box(-.22, -.22, .42, .22, .22, .48, C, { top: TON(C, 1.2) }); t.box(-.24, -.21, .5, -.18, .21, .94, C); t.id = 0; for (const a of [-.2, .16]) for (const b of [-.2, .16]) t.box(a, b, 0, a + .04, b + .04, .42, DEMIR); });

  // Dış duvar iki yana sürer: solda öğretmen odasının, sağda bir sonraki odanın duvarı. Oda bölmesi duvara değdiği yerde kesik görünür
  function yanDuvar(S) {
    const m = S.m, F = duzOn(m, AY), X = DEPO.x1 + .25, A = rgb(104, 74, 50), U = rgb(150, 130, 102);
    for (const [a, b, i] of [[-24, -5.7, 87], [X, 30, 88]]) { m.id = i; m.box(a, AY, -.3, b, AY + .25, H, TEPE, GS); m.id = 0; S.boxes.push([a, AY, -1, b, AY + .3, H]); F(a, b, 0, 1.3, .01, A); F(a, b, 1.3, H, .01, U); F(a, b, 0, .12, .03, TON(A, .6)); }
    F(-5.95, -5.7, .3, H, .05, TEPE);
  }
  // Sınıf dışındaki odalar geri plandadır: renkleri soluk ve koyu. k parlaklık, g griye çekilme payı. Duvarın üst kesiti olduğu gibi kalır
  const soldur = (a, i, k, g) => { for (; i < a.length; i += STRIDE) { if (a[i + 5] > .5 && a[i + 2] > H - .01) continue; const y = a[i + 6] * .3 + a[i + 7] * .59 + a[i + 8] * .11; for (let j = 6; j < 9; j++) a[i + j] = lerp(a[i + j], y, g) * k; a[i + 10] *= .7; } };
  // ---- malzeme odası: jaluziden sızan ışık, tıkış tıkış raflar. Sınıf duvarı önünü örttüğünden eşya sağa ve yukarı dizilir ----
  function depo(S) {
    const m = S.m, F = duzOn(m, AY), X = DEPO.x1, G = duzYan(m, X), r = rng(77), SIVA = rgb(120, 104, 84), MET = rgb(128, 130, 128), KRT = rgb(136, 104, 72);
    m.id = 40; m.box(AX + .25, AY, -.3, X + .25, AY + .25, H, TEPE, GS); m.id = 41; m.box(X, DEPO.y0, -.3, X + .25, AY, H, TEPE, GS); m.id = 0; S.boxes.push([AX, AY, -1, X + .3, AY + .3, H], [X, DEPO.y0, -1, X + .3, AY, H]);
    F(AX + .25, X, 0, H, .01, SIVA); F(AX + .25, X, 0, 1.2, .015, TON(SIVA, .72)); G(DEPO.y0, AY, 0, H, .01, SIVA); G(DEPO.y0, AY, 0, 1.2, .015, TON(SIVA, .72));
    for (let i = 0; i < 26; i++) { const a = lerp(5.4, 10.8, r()), z = 1.5 + r() * 1.5; F(a, a + .1 + r() * .22, z, z + .06 + r() * .1, .02, TON(SIVA, r() < .5 ? .84 : 1.14)); }
    karo(m, AX + .25, DEPO.y0, X, AY, .6, rgb(84, 76, 66), .16, 5);
    // pencere: dik jaluzi, arkası kar aydınlığı
    { const [a, b, z0, z1] = [6.85, 8.2, .95, 2.78]; F(a - .12, b + .12, z0 - .12, z1 + .1, .03, rgb(74, 58, 44)); F(a, b, z0, z1, .05, rgb(150, 146, 136), .4); for (let x = a + .02, i = 0; x < b - .05; x += .118, i++) { F(x, x + .07, z0 + .04, z1 - .04, .07, rgb(244, 240, 226), .92 - (i % 3) * .08); } F(a, b, 2.2, 2.26, .08, rgb(168, 160, 146), .3); }
    // mavi bidon rafta, üstünde sarı yelek
    m.box(5.75, 3.35, 1.72, 6.7, AY, 1.8, TON(MET, .7)); m.id = 43; silindir(m, 6.22, 3.66, 1.8, 2.62, .29, .29, rgb(66, 84, 104), 12); silindir(m, 6.22, 3.66, 2.62, 2.7, .29, .2, rgb(74, 94, 116), 12); disk(m, 6.22, 3.66, 2.7, .2, rgb(84, 104, 126), 12); m.id = 0; m.box(6.42, 3.82, 2.56, 6.66, 3.96, 3.06, rgb(176, 170, 40)); m.box(6.5, 3.8, 2.7, 6.58, 3.83, 3, rgb(206, 206, 190)); m.box(5.35, 3.4, 2.5, 5.7, AY, 3, KRT);
    // metal raf: karton, telsiz, kablo yumağı, boya kovası
    raf(m, 8.36, 3.4, 9.42, 3.97, [.42, 1.06, 1.72, 2.36], 2.95, MET);
    kutu(m, 8.44, 3.5, 2.36, .42, .4, .3, KRT, 1); kutu(m, 8.92, 3.48, 2.36, .4, .4, .2, rgb(110, 84, 62), 1); kutu(m, 8.96, 3.52, 2.56, .3, .34, .2, rgb(170, 160, 146)); m.box(8.44, 3.46, 1.72, 8.8, 3.8, 1.98, rgb(170, 168, 160)); m.box(8.48, 3.45, 1.78, 8.62, 3.46, 1.92, DEMIR); kutu(m, 8.86, 3.5, 1.72, .5, .4, .34, KRT, 1);
    [[rgb(196, 104, 34), 0], [rgb(70, 120, 74), .09], [rgb(28, 28, 30), .18], [rgb(206, 140, 44), .27]].forEach(([c, z], j) => { let p; for (let i = 0; i <= 10; i++) { const a = i / 10 * 6.283, q = [8.9 + Math.cos(a) * (.42 - j * .03), 3.6 + Math.sin(a) * .2, 1.12 + z + Math.sin(a * 2 + j) * .03]; if (p) m.beam(p, q, .035, .035, c); p = q; } });
    m.id = 44; silindir(m, 8.68, 3.62, .42, .84, .18, .21, rgb(196, 188, 178), 10); m.id = 0; m.box(8.54, 3.4, .5, 8.82, 3.43, .72, rgb(150, 40, 38)); m.box(8.5, 3.42, .84, 8.8, 3.7, .89, rgb(206, 176, 40)); kutu(m, 9, 3.5, .42, .36, .36, .3, rgb(60, 84, 110));
    for (let i = 0; i < 6; i++) m.yumru(9.43, 3.36, 2.3 - i * .16, 9.56, 3.49, 2.43 - i * .16, rgb(...[[206, 60, 44], [226, 150, 40], [50, 100, 170], [214, 176, 50], [60, 130, 80], [214, 90, 40]][i])); // renkli toplar ipte
    // iki merdiven, süpürge sapları
    const merdiven = (x, w, y0, y1, h, C) => { for (const s of [0, w]) m.beam([x + s, y0, 0], [x + s, y1, h], .035, .03, C); for (let i = 1; i < 8; i++) { const u = i / 8; m.beam([x, lerp(y0, y1, u), h * u], [x + w, lerp(y0, y1, u), h * u], .025, .025, TON(C, 1.15)); } };
    merdiven(9.62, .42, 3.05, 3.92, 2.9, rgb(84, 102, 98)); merdiven(10.16, .36, 3.25, 3.94, 2.35, rgb(176, 172, 162)); m.beam([8.3, 3.2, 0], [8.27, 3.9, 2.5], .025, .025, rgb(150, 84, 70)); m.beam([10.62, 3.4, 0], [10.6, 3.92, 2], .025, .025, rgb(160, 120, 76)); m.beam([10.72, 3.3, 0], [10.7, 3.92, 1.8], .025, .025, rgb(60, 90, 130));
    // tel sepette toplar
    { const [a, b, c, d] = [9.75, 2.35, 10.55, 3]; for (const [x, y] of [[a, b], [c, b], [a, d], [c, d]]) m.box(x - .02, y - .02, 0, x + .02, y + .02, 1.02, MET); for (const z of [.2, .48, .76, 1]) { m.box(a, b - .012, z, c, b + .012, z + .025, TON(MET, 1.2)); m.box(a - .012, b, z, a + .012, d, z + .025, TON(MET, 1.1)); m.box(a, d, z, c, d + .02, z + .025, MET); }
      const T = [[196, 60, 34], [208, 104, 36], [120, 40, 72], [206, 176, 52], [50, 96, 150], [200, 196, 186], [190, 46, 40], [70, 130, 90]]; let i = 0; for (const z of [.24, .5, .76, .96]) for (const x of z > .9 ? [.28, .55] : [.15, .4, .66]) for (const y of z > .9 ? [.3] : [.16, .48]) { const C = rgb(...T[(i * 5 + (z * 10 | 0)) % 8]), k = .14; m.id = 45; m.yumru(a + x - k, b + y - k, z - .1, a + x + k, b + y + k, z + .18, C); if (i++ % 3 === 0) m.box(a + x - .05, b + y - k - .012, z, a + x + .04, b + y - k + .02, z + .08, rgb(226, 206, 90)); } m.id = 0; }
    // sac dolaplar ve önünde çerçeveler, çizgili koltuk
    { const x = 10.92, C = rgb(142, 134, 118), K = duzYan(m, x); m.id = 46; m.box(x, 2.02, 0, X, 3.96, 2.3, C, { top: TON(C, .8) }); m.id = 0; for (const y of [2.5, 2.98, 3.46]) K(y - .015, y + .015, .06, 2.24, .01, TON(C, .55)); for (const y of [2.9, 3.86]) K(y - .32, y - .24, 1.08, 1.16, .05, rgb(196, 192, 180)); S.boxes.push([x, 2, -1, X, 4, 2.3]); }
    { const w = [2.05, 3.5], Z = [2.42, 3.1]; G(w[0] - .04, w[1] + .04, Z[0], Z[1] + .03, .03, rgb(176, 168, 150)); G(...w, Z[0] + .04, Z[1], .04, rgb(56, 92, 116)); const T = [[196, 70, 48], [214, 150, 56], [96, 140, 74], [168, 104, 62], [206, 176, 84], [130, 70, 96]]; for (let i = 0; i < 15; i++) { const y = w[1] - .14 - (i % 5) * .23, z = Z[0] + .14 + ((i / 5) | 0) * .15; G(y - .2, y, z, z + .13, .05, rgb(...T[(i * 5 + ((i / 5) | 0)) % 6])); } G(w[0] - .06, w[1] + .06, Z[1] + .02, Z[1] + .06, .07, rgb(40, 34, 32)); } // Türkiye haritası
    m.box(10.35, 3.6, 2.5, X, AY, 2.55, rgb(110, 84, 58), { top: rgb(140, 108, 74) }); [[10.42, .26, .34, KRT], [10.7, .1, .3, rgb(44, 84, 130)], [10.81, .1, .32, rgb(150, 44, 42)], [10.92, .1, .28, rgb(60, 110, 74)], [11.04, .36, .22, rgb(170, 158, 136)]].forEach(([x, w, h, C]) => m.box(x, 3.66, 2.55, x + w, 3.94, 2.55 + h, C, { top: TON(C, 1.15) })); // duvar rafı
    m.box(11.02, 2.5, 2.3, 11.44, 2.9, 2.52, rgb(120, 92, 64), { top: rgb(150, 116, 80) }); m.box(11, 3.3, 2.3, 11.4, 3.58, 2.46, rgb(150, 44, 42)); for (const [y, c] of [[2.12, [196, 188, 170]], [2.24, [176, 150, 110]], [2.36, [206, 200, 186]]]) m.beam([10.96, y, 2.35], [11.46, y + .04, 2.35], .045, .045, rgb(...c)); // rulo haritalar
    for (const [x, y, w, h, c] of [[10.82, 2.92, .5, .62, [58, 46, 38]], [10.74, 2.66, .44, .5, [150, 116, 70]], [10.68, 2.5, .36, .4, [46, 44, 46]]]) { m.box(x, y - w, 0, x + .05, y, h, rgb(...c)); duzYan(m, x)(y - w + .06, y - .06, .06, h - .06, .01, rgb(176, 164, 140)); }
    m.at(10.3, 1.55, 0, 2.6, t => { const C = rgb(82, 92, 98); t.id = 47; t.yumru(-.3, -.34, .28, .32, .34, .52, C); t.yumru(-.42, -.34, .4, -.24, .34, 1.1, C); t.id = 0; for (const y of [-.22, -.04, .14]) t.box(-.23, y, .5, -.215, y + .08, 1.02, rgb(146, 146, 138)); for (const s of [-1, 1]) t.beam([-.34, s * .4, .6], [.32, s * .4, .6], .035, .035, rgb(110, 84, 58)); });
    // masa: kalemlikler, kırmızı kupa, kâğıtlar; arkasında bej koltuk, önünde tabure ve açık karton
    m.id = 48; m.box(8, 2, 0, 9.55, 2.7, .7, rgb(58, 46, 38)); m.box(7.95, 1.94, .7, 9.6, 2.76, .77, rgb(150, 142, 128), { top: rgb(86, 62, 48) }); m.id = 0;
    const kalem = (x, y, C) => { m.box(x, y, .77, x + .13, y + .13, .95, C); for (const [q, c] of [[.01, [206, 60, 60]], [.05, [70, 130, 180]], [.09, [220, 210, 190]]]) m.box(x + q, y + .05, .95, x + q + .03, y + .08, 1.07, rgb(...c)); }; kalem(8.14, 2.42, rgb(184, 40, 36)); kalem(8.4, 2.46, rgb(28, 26, 28)); m.id = 49; silindir(m, 8.72, 2.5, .77, .98, .08, .08, rgb(170, 28, 32), 8); m.id = 0; m.box(8.66, 2.2, .77, 9.02, 2.44, .79, KAGIT); m.box(9.1, 2.16, .77, 9.42, 2.44, .81, rgb(206, 200, 186)); m.box(9.14, 2.5, .77, 9.44, 2.7, .85, rgb(150, 110, 80));
    m.at(8.85, 3.02, 0, -PI / 2, t => { const C = rgb(152, 144, 128); t.id = 50; t.yumru(-.26, -.26, .4, .26, .26, .54, C); t.yumru(-.32, -.27, .5, -.17, .27, 1.16, C); t.id = 0; });
    m.id = 51; m.box(8.05, 1.2, .4, 8.5, 1.62, .47, rgb(150, 148, 144)); m.id = 0; for (const [x, y] of [[8.08, 1.23], [8.43, 1.23], [8.08, 1.55], [8.43, 1.55]]) m.box(x, y, 0, x + .04, y + .04, .4, MET);
    { const [a, b, c, d, h] = [9.05, .75, 9.95, 1.45, .66], C = KRT; m.box(a, b, 0, c, b + .03, h, C); m.box(a, d - .03, 0, c, d, h, TON(C, .8)); m.box(a, b, 0, a + .03, d, h, TON(C, 1.1)); m.box(c - .03, b, 0, c, d, h, TON(C, .8)); m.quad([a, b, .2], [c, b, .2], [c, d, .2], [a, d, .2], TON(C, .35), { n: [0, 0, 1] }); m.beam([a + .3, b + .2, .2], [a + .4, b + .3, .95], .03, .03, rgb(190, 184, 170)); m.box(a + .5, b + .2, .2, a + .8, b + .24, .86, rgb(196, 190, 176)); }
    kutu(m, 10.1, .3, 0, .7, .6, .5, TON(KRT, .85), 1); kutu(m, 10.2, .36, .5, .5, .46, .36, rgb(120, 92, 66), 1); kutu(m, 9.1, .02, 0, .6, .5, .42, rgb(112, 84, 58), 1); kutu(m, 8.35, .1, 0, .55, .6, .9, KRT, 1); S.boxes.push([7.9, 1.9, -1, 9.6, 2.8, .8]);
  }

  // ---- öğretmen odası: uzun masa, örtüsü, çay bardakları, sınıf defterleri; koltuk ve çaylık ----
  function ogretmen(S) {
    const m = S.m, x1 = -5.92, r = rng(41); karo(m, -16, -4, x1, AY, .5, rgb(88, 63, 44), .14, 8, .02);
    for (const [a, b, c, d, C] of [[-10.7, -2.9, -6.9, .7, rgb(96, 34, 34)], [-10.5, -2.7, -7.1, .5, rgb(130, 52, 44)], [-10.2, -2.4, -7.4, .2, rgb(74, 30, 34)]]) m.quad([a, b, .015 + (a + 11) * .008], [c, b, .015 + (a + 11) * .008], [c, d, .015 + (a + 11) * .008], [a, d, .015 + (a + 11) * .008], C, { n: [0, 0, 1], ...GS }); // halı
    m.id = 52; m.box(-10.1, -1.7, .7, -7.5, -.5, .77, rgb(96, 64, 42), { top: rgb(46, 84, 66) }); m.box(-10.1, -1.71, .52, -7.5, -1.7, .74, rgb(40, 72, 58)); m.box(-10.11, -1.7, .52, -10.1, -.5, .74, rgb(48, 86, 68)); m.id = 0; for (const x of [-9.95, -7.7]) for (const y of [-1.6, -.66]) m.box(x, y, 0, x + .07, y + .07, .7, rgb(70, 48, 34)); S.boxes.push([-10.1, -1.7, -1, -7.5, -.5, .8]);
    for (const x of [-9.5, -8.8, -8.1]) { sandalye(m, x + r() * .1, -2.05 - r() * .15, PI / 2 + (r() - .5) * .3, rgb(104, 74, 48), 53); sandalye(m, x + r() * .1, -.12 + r() * .15, -PI / 2 + (r() - .5) * .3, rgb(104, 74, 48), 54); } sandalye(m, -10.55, -1.05, .1, rgb(104, 74, 48), 55);
    const cay = (x, y) => { m.box(x - .05, y - .05, .77, x + .05, y + .05, .785, rgb(214, 210, 200)); m.box(x - .025, y - .025, .785, x + .03, y + .03, .87, rgb(170, 60, 26)); }; cay(-9.6, -1.4); cay(-8.5, -1.46); cay(-8.0, -.7); cay(-9.1, -.72);
    m.box(-9.2, -1.5, .77, -8.9, -1.2, .8, rgb(170, 36, 40)); m.box(-9.16, -1.46, .8, -8.88, -1.18, .83, rgb(40, 74, 130)); m.box(-8.4, -1.2, .77, -8.05, -.96, .785, KAGIT); m.box(-9.7, -1.05, .77, -9.38, -.8, .785, KAGIT); m.box(-7.9, -1.4, .77, -7.62, -1.1, .82, rgb(196, 150, 60)); m.box(-8.86, -.96, .77, -8.6, -.78, .93, rgb(196, 190, 176)); m.id = 56; m.yumru(-8.84, -.95, .92, -8.62, -.75, 1.12, rgb(70, 116, 66)); m.id = 0; // masadaki çiçek
    m.at(-6.42, -2.1, 0, PI, t => { const C = rgb(94, 60, 44); t.id = 57; t.yumru(-.38, -1, .12, .42, 1, .46, C); t.yumru(-.52, -1, .3, -.24, 1, .84, TON(C, .9)); for (const s of [-1, 1]) t.yumru(-.4, s * 1.02 - .13, .16, .42, s * 1.02 + .13, .62, TON(C, 1.08)); t.id = 0; }); // koltuk
    m.id = 58; m.box(-6.65, .3, 0, -6, 1.5, .8, rgb(112, 80, 54), { top: rgb(150, 142, 128) }); m.id = 59; silindir(m, -6.3, .62, .8, 1.02, .13, .13, rgb(168, 168, 170), 10); silindir(m, -6.3, .62, 1.02, 1.18, .1, .07, rgb(188, 188, 190), 10); m.id = 0; m.beam([-6.42, .62, .94], [-6.56, .62, 1.02], .025, .02, rgb(168, 168, 170)); for (let i = 0; i < 6; i++) m.box(-6.55 + (i % 2) * .12, .95 + (i >> 1) * .13, .8, -6.49 + (i % 2) * .12, 1.01 + (i >> 1) * .13, .89, rgb(206, 214, 216)); S.boxes.push([-7, -3.3, -1, -5.9, 1.5, .9]);
    // sınıf duvarının dibinde su sebili, yedek damacanalar, küçük çöp kutusu
    const damla = (x, y, z, k) => { const C = rgb(74, 128, 176); m.halka([[0, .1], [.02, .15], [.12, .155], [.15, .14], [.19, .155], [.29, .155], [.36, .11], [.41, .05], [.46, .045]].map(([q, w]) => [z + (k ? .46 - q : q), x, y, w, w]).sort((a, b) => a[0] - b[0]), C); m.halka([[.16, .162], [.185, .162]].map(([q, w]) => [z + (k ? .46 - q : q), x, y, w, w]).sort((a, b) => a[0] - b[0]), rgb(150, 194, 222)); };
    m.id = 60; m.box(-6.62, 2.62, 0, -6.28, 2.98, .92, rgb(204, 204, 200), { top: rgb(224, 224, 220) }); m.id = 0; { const A = duzYan(m, -6.62), B = duzOn(m, 2.62); A(2.68, 2.92, .5, .76, .01, rgb(92, 96, 102)); A(2.72, 2.77, .64, .7, .04, rgb(200, 50, 44)); A(2.83, 2.88, .64, .7, .04, rgb(50, 96, 176)); A(2.68, 2.92, .48, .51, .05, rgb(150, 152, 154)); B(-6.56, -6.34, .08, .42, .01, rgb(176, 176, 172)); } damla(-6.45, 2.8, .92, 1);
    m.id = 69; damla(-6.42, 3.32, 0); damla(-6.8, 3.5, 0); m.id = 70; silindir(m, -6.42, 2.2, 0, .36, .1, .14, rgb(58, 62, 70), 10); disk(m, -6.42, 2.2, .361, .12, rgb(26, 26, 30), 10); m.id = 0; m.box(-6.48, 2.14, .34, -6.38, 2.24, .41, rgb(196, 192, 182)); S.boxes.push([-6.9, 2, -1, -5.95, 3.7, 1]);
  }

  // ---- kütüphane: gerçek boyda oda; kare yalnız köşesini alır, raflar ve masalar kadrajdan taşar. İçinde kimse yok ----
  function kutuphane(S, Y) {
    const m = S.m, r = rng(61), F = duzOn(m, Y), G = duzYan(m, BOL), D = rgb(104, 70, 45), H2 = 2.36, d = .38, P1 = .0825, Z = [.14, .56, .98, 1.4, 1.82], T = [[150, 142, 126], [58, 84, 110], [128, 46, 42], [160, 126, 62], [62, 98, 74], [120, 80, 52], [86, 62, 92], [168, 160, 142], [44, 52, 70], [142, 92, 54]];
    // u boyunca bir metrelik gözler; K rafın yüzüne çizer. Kitaplar öbek öbek, arada boşluk ve yatık yığın
    const gozler = (K, a, b) => { for (let q = a; q < b - .5; q += 1) for (const z of Z) { K(q + .05, q + .95, z, z + .37, .01, rgb(30, 22, 20)); const son = r() < .22 ? .45 + r() * .3 : .93; let C = T[(r() * 10) | 0], h = .24 + r() * .06; for (let x = q + .07; x < q + son - .06;) { if (r() < .3) { C = T[(r() * 10) | 0]; h = .2 + r() * .12; } const w = r() < .3 ? 2 : 1, c = TON(rgb(...C), .82 + r() * .36); K(x, x + w * P1, z, z + h, .03, c); if (r() < .3) K(x, x + w * P1, z + h * .62, z + h * .62 + .05, .04, TON(c, 1.5)); x += w * P1; if (r() < .05) x += P1 * 1.5; } if (son < .9 && r() < .6) for (let i = 0; i < 3; i++) K(q + son + .02, q + .9, z + i * .055, z + .05 + i * .055, .03, TON(rgb(...T[(r() * 10) | 0]), 1)); } };
    const ust = { top: rgb(134, 94, 60) }; let id = 71;
    for (const [a, b] of [[-14.18, BOL - d], [-21.4, -17.4]]) { m.id = id++; m.box(a, Y - d, 0, b, Y, H2, D, ust); m.id = 0; gozler(duzOn(m, Y - d), a, b); S.boxes.push([a, Y - d, -1, b, Y, H2]); }
    { const a = Y - 9, b = Y; m.id = id++; m.box(BOL - d, a, 0, BOL, b, H2, D, ust); m.id = 0; gozler(duzYan(m, BOL - d), a - d, b - d - .02); S.boxes.push([BOL - d, a, -1, BOL, b, H2]); }
    kapi(m, -16.95, -16.05, Y, 78, rgb(116, 66, 40)); F(-15.5, -14.6, 1.5, 2.2, .04, rgb(96, 66, 42)); F(-15.42, -14.68, 1.58, 2.12, .06, rgb(150, 142, 122)); F(-15.34, -14.76, 1.64, 1.84, .07, rgb(84, 100, 70)); F(-15.34, -14.9, 1.84, 1.94, .07, rgb(110, 124, 130)); // kapı, yanında küçük manzara tablosu
    // rafların üstü: kutu, birkaç cilt
    kutu(m, -13.2, Y - .34, H2, .5, .28, .24, rgb(112, 84, 58), 1); m.box(-10.5, Y - .32, H2, -10.1, Y - .06, H2 + .07, rgb(110, 44, 40)); m.box(-10.46, Y - .3, H2 + .07, -10.12, Y - .08, H2 + .13, rgb(52, 74, 98));
    // rafa dayalı merdiven
    { const x = -12.2, C = rgb(140, 98, 60), y0 = Y - 1.05, y1 = Y - d - .03; for (const s of [0, .44]) m.beam([x + s, y0, 0], [x + s, y1, 2.3], .035, .03, C); for (let i = 1; i < 7; i++) { const u = i / 7; m.beam([x, lerp(y0, y1, u), 2.3 * u], [x + .44, lerp(y0, y1, u), 2.3 * u], .028, .028, TON(C, 1.15)); } }
    // uzun okuma masaları, ikişer yeşil lamba, içeri itilmiş sandalyeler
    [[-12.5, -16.5], [-12.4, -19.2]].forEach(([x, y], n) => {
      const L = 1.5, w = .5, C = rgb(108, 72, 46); m.id = 80 + n; m.box(x - L, y - w, .7, x + L, y + w, .77, C, { top: rgb(112, 82, 58) }); m.id = 0; m.box(x - L + .1, y - w + .06, .6, x + L - .1, y + w - .06, .7, TON(C, .7)); for (const a of [-L + .08, L - .16]) for (const b of [-w + .06, w - .14]) m.box(x + a, y + b, 0, x + a + .08, y + b + .08, .7, TON(C, .8));
      for (const q of [-1, 0, 1]) { sandalye(m, x + q * .95 + (r() - .5) * .12, y + .62 + r() * .1, -PI / 2 + (r() - .5) * .16, rgb(112, 76, 48), 84); sandalye(m, x + q * .95 + (r() - .5) * .12, y - .62 - r() * .1, PI / 2 + (r() - .5) * .16, rgb(112, 76, 48), 85); }
      const lx = x - .1; m.box(lx - .09, y - .07, .77, lx + .09, y + .07, .8, rgb(150, 116, 56)); m.beam([lx, y, .8], [lx, y, 1.08], .02, .02, rgb(170, 134, 66)); m.id = 86; m.yumru(lx - .24, y - .1, 1.06, lx + .24, y + .1, 1.2, rgb(48, 104, 74)); m.id = 0; m.box(lx - .2, y - .115, 1.05, lx + .2, y - .095, 1.08, rgb(120, 108, 84));
      m.box(x + .5, y - .22, .77, x + .8, y + .04, .83, rgb(120, 44, 40)); m.box(x + .53, y - .2, .83, x + .79, y + .02, .88, rgb(54, 78, 104)); if (!n) { m.box(x - .92, y - .3, .77, x - .7, y + .02, .79, KAGIT); m.box(x - .69, y - .3, .77, x - .47, y + .02, .79, KAGIT); } S.boxes.push([x - L, y - w, -1, x + L, y + w, .8]);
    });
  }

  // ---- koridor ve sağ alttaki öteki odalar ----
  function koridor(S) {
    const m = S.m, [y0, y1] = KOR, D = rgb(104, 82, 60), TP = { top: TEPE }, ALT_D = rgb(96, 72, 52), UST_D = rgb(138, 122, 98), KP = rgb(104, 58, 34);
    karo(m, SOL, y0, DEPO.x1, y1, .75, rgb(90, 86, 78), .12, 13); { const r = rng(6); for (let i = 0; i < 420; i++) { const x = lerp(-19, 6, r()), y = lerp(-10.5, y1 - .1, r()); m.quad([x, y, .016], [x + .07, y, .016], [x + .07, y + .07, .016], [x, y + .07, .016], r() < .5 ? rgb(106, 101, 92) : rgb(74, 70, 64), { n: [0, 0, 1], ...GS }); } } // mozaik karo benekleri
    // öğretmen odasının koridora bakan kesik duvarı, sağda malzeme odasının önü
    for (const [a, b] of [[-16, -8.5], [-7.4, -5.9]]) { m.box(a, y1, -.3, b, y1 + .22, .3, TON(ALT_D, .7), TP); S.boxes.push([a, y1, -1, b, y1 + .22, 1]); } m.box(-16.2, y1, -.3, -16, AY, .3, TON(ALT_D, .7), TP); m.box(AX + .25, DEPO.y0 - .2, -.3, DEPO.x1, DEPO.y0, .3, D, TP); kapi(m, -8.4, -7.5, -4, 61, KP);
    // koridorun karşı duvarı: arkasında kalan yer görünmez, yüzü öteki odalara bakar
    m.id = 66; m.box(SOL, y0 - .22, -.3, DEPO.x1, y0, H, TEPE, GS); m.id = 67; m.box(BOL, ALT, -.3, BOL + .22, y0 - .22, H, TEPE, GS); m.id = 0; S.boxes.push([SOL, y0 - .22, -1, DEPO.x1, y0, H], [BOL, ALT, -1, BOL + .22, y0, H]);
    const F = duzOn(m, y0 - .22), G = duzYan(m, BOL); for (const [K, a, b] of [[F, SOL, BOL], [F, BOL + .22, DEPO.x1], [G, ALT, y0 - .22]]) { K(a, b, 0, 1.3, .01, rgb(132, 97, 68)); K(a, b, 1.3, H, .01, rgb(186, 164, 130)); K(a, b, 0, .12, .03, rgb(80, 58, 40)); }
    karo(m, -20, -25, BOL, y0 - .22, .5, rgb(118, 103, 87), .1, 17); karo(m, BOL + .22, -25, 2, y0 - .22, .5, rgb(110, 96, 80), .1, 18); kutuphane(S, y0 - .22);
    F(-7.35, -6.5, 1.85, 2.55, .04, rgb(96, 70, 48)); F(-7.27, -6.58, 1.93, 2.47, .06, rgb(150, 142, 122)); F(-7.2, -6.65, 1.99, 2.2, .07, rgb(96, 84, 64)); // yandaki odada tek tablo
  }

  // ---- bahçe: moloz taştan örülmüş köy duvarı, tepesinde yer yer kar ----
  function bahce(S) {
    const m = S.m, r = rng(23), y = DUV, X0 = -16, X1 = 30, h = 1.12, T = [[176, 165, 148], [156, 148, 137], [194, 181, 160], [168, 152, 130], [144, 139, 134], [198, 190, 174]], TR = [];
    m.id = 110; m.box(X0, y + .04, -.2, X1, y + .5, h - .06, rgb(88, 80, 72)); m.id = 0; S.boxes.push([X0, y, -1, X1, y + .5, h]);
    const Q = duzOn(m, y + .04), PX = 1 / (PPM * 2 * .7071), PZ = 1 / (PPM * 2 * .866), sira = [5, 4, 4, 3]; let z = 0; // taş boyu piksele oturur: 5-10 en, 3-5 boy; derz tek piksel
    for (let s = 0; s < 4; s++) { const k = sira[s] * PZ; for (let x = X0 - (r() * 8 | 0) * PX; x < X1;) { const l = (5 + (r() * 7 | 0)) * PX, C = TON(rgb(...T[(r() * 6) | 0]), .84 + r() * .34); Q(x, x + l - PX, z + PZ, z + k, .02 + r() * .02, C); if (r() < .5) Q(x, x + l - PX, z + k - PZ, z + k, .05, TON(C, 1.18)); x += l; } z += k; }
    for (let x = X0; x < X1;) { const l = .3 + r() * .5, c = TON(rgb(...T[(r() * 6) | 0]), .95 + r() * .2); m.box(x, y - .02, h - .06, x + l - .03, y + .48, h + r() * .05, c); if (r() < .8) { const q = r() * .1; m.box(x - .03, y + .03 + q, h + .02, x + l + .02, y + .5, h + .08 + r() * .07, KAR); } x += l; }
    for (let i = 0; i < 60; i++) { const x = lerp(X0, X1, r()), a = .3 + r() * .6; m.yumru(x - a, y - .16 - r() * .12, -.1, x + a, y + .12, .07 + r() * .1, KAR, GS); m.yumru(x - a, y + .42, -.1, x + a + .2, y + .8 + r() * .2, .1 + r() * .14, KAR, GS); }
    // ağaçlar: biri yolun ötesinde solda, biri duvarla yol arasında sağda. Dalların üstünde kar
    const agac = (x, y, h, s, kar = .034) => m.at(x, y, 0, 0, t => {
      const q = rng(s), Gv = rgb(78, 66, 60), dal = (a, d, u, R, n) => { const b = [a[0] + d[0] * u, a[1] + d[1] * u, a[2] + d[2] * u]; t.beam(a, b, R, R * .66, TON(Gv, n > 2 ? 1 : 1.2)); if (d[2] < .84 && R > kar) t.beam([a[0], a[1], a[2] + R * .9], [b[0], b[1], b[2] + R * .7], R * .7, R * .55, KAR); if (!n) return; const k = n > 3 ? 4 : n > 1 ? 3 : 2, a0 = q() * 6.283; for (let i = 0; i < k; i++) { const e = a0 + i / k * 6.283 + (q() - .5) * .8, w = .5 + q() * .42; dal(b, V.norm([d[0] * .8 + Math.cos(e) * w, d[1] * .8 + Math.sin(e) * w, d[2] * .8 + .16]), u * (.62 + q() * .2), Math.max(.017, R * .58), n - 1); } if (n < 4 && kar > .02) dal([lerp(a[0], b[0], .55), lerp(a[1], b[1], .55), lerp(a[2], b[2], .55)], V.norm([d[0] + q() - .5, d[1] + q() - .5, d[2] * .7 + .1]), u * .5, Math.max(.015, R * .4), 0); };
      dal([0, 0, -.1], V.norm([(q() - .5) * .14, (q() - .5) * .14, 1]), h * .33, h * .032, 4); for (let i = 0; i < 5; i++) { const e = i * 1.257; t.beam([Math.cos(e) * h * .07, Math.sin(e) * h * .07, -.05], [0, 0, h * .09], h * .012, h * .024, TON(Gv, .85)); } t.yumru(-.5, -.45, -.12, .5, .45, .12, KAR, GS);
    }); agac(9, 17.3, 4.9, 7); agac(17, 11.6, 4.8, 12); S.boxes.push([8.8, 17.1, -1, 9.2, 17.5, 3], [16.8, 11.4, -1, 17.2, 11.8, 3]);
    // yol boyunca kuru ot, karlı çalı, taş
    for (let i = 0; i < 22; i++) { const x = lerp(-4, 27, r()), yn = r() < .5 ? -1 : 1, Y = yolOrta(x) + yn * (1.9 + r() * 1.5); if (Math.hypot(x - KOPEK[0], Y - KOPEK[1]) < 2.4) continue; const C = r() < .5 ? rgb(112, 96, 74) : rgb(92, 78, 62); for (let j = 0; j < 6; j++) { const a = r() * 6.283, k = .06 + r() * .14; m.beam([x + Math.cos(a) * .05, Y + Math.sin(a) * .05, 0], [x + Math.cos(a) * k, Y + Math.sin(a) * k, .2 + r() * .3], .018, .012, C, GS); } }
    for (const [x, Y, k, q] of [[4.4, 18.1, 2.1, 31], [21.4, 17.8, 2.4, 44], [6, 11.3, 1.7, 52], [22.6, 11.6, 2, 63]]) agac(x, Y, k, q); // yol kenarında fidanlar
  }

  // ---- iki köpek: kovalaşır, karşı karşıya eğilir, ayağa kalkıp güreşir ----
  // o: kos (adım açıklığı), f (adım fazı), egil (ön yere iner), dik (arka ayak üstü), kuy (kuyruk), bas
  function kopek(m, o) {
    const C = o.c, K = o.maske, e = o.egil || 0, d = o.dik || 0, b = Math.abs(Math.sin(o.f)) * .07 * o.kos, A = [-.34 + d * .06, 0, .5 + b + e * .03 - d * .1], B = [.3 - d * .3, 0, .52 + b - e * .27 + d * .5], N = [B[0] + .17 - d * .02, 0, B[2] + .2 - e * .02 + d * .06], sal = Math.sin(o.kuy) * .16; m.id = 0;
    m.beam(A, B, .13, .15, C); m.yumru(A[0] - .17, -.155, A[2] - .16, A[0] + .15, .155, A[2] + .15, C); m.yumru(B[0] - .17, -.17, B[2] - .19, B[0] + .18, .17, B[2] + .17, C); if (o.gogus) m.yumru(B[0] - .02, -.1, B[2] - .2, B[0] + .2, .1, B[2] + .04, o.gogus);
    for (const [s, p] of [[-1, 0], [1, 2.6]]) { const g = Math.sin(o.f + p) * .24 * o.kos; m.beam([A[0] - .02, s * .1, A[2] - .06], [A[0] - .1 + g * .5, s * .11, A[2] * .5], .07, .05, TON(C, .86)); m.beam([A[0] - .1 + g * .5, s * .11, A[2] * .5], [A[0] - .03 + g, s * .11, Math.max(0, Math.cos(o.f + p)) * .1 * o.kos], .045, .04, TON(C, .8)); }
    for (const [s, p] of [[-1, 3.1], [1, .7]]) { const g = Math.sin(o.f + p) * .26 * o.kos, u = d > .05 ? [B[0] + .3 + Math.sin(o.kuy * .7 + p) * .07, s * .1, B[2] - .02 + Math.sin(o.kuy * .9 + p) * .1] : [B[0] + g + e * .26, s * .11, Math.max(0, Math.cos(o.f + p)) * .1 * o.kos], q = [lerp(B[0], u[0], .5) - .04 + d * .06, s * .11, lerp(B[2] - .08, u[2], d > .05 ? .7 : .5)]; const W = d > .05 ? u.map((v, i) => lerp([B[0], s * .11, 0][i], v, Math.min(1, d * 2))) : u; m.beam([B[0], s * .1, B[2] - .06], q, .06, .045, TON(C, .92)); m.beam(q, W, .043, .038, o.pati || TON(C, .86)); }
    m.beam([A[0] - .12, 0, A[2] + .06], [A[0] - .3, sal * .6, A[2] + .24], .045, .04, C); m.beam([A[0] - .3, sal * .6, A[2] + .24], [A[0] - .26, sal * 1.2, A[2] + .42], .045, .03, TON(C, 1.1));
    m.beam([B[0] + .06, 0, B[2] + .06], N, .1, .09, C); m.at(N[0], 0, 0, o.bas || 0, t => { const z = N[2]; t.yumru(-.12, -.13, z - .1, .16, .13, z + .15, C); t.beam([.1, 0, z], [.29, 0, z - .03], .065, .05, K); for (const s of [-1, 1]) t.beam([-.03, s * .1, z + .1], [-.07, s * .17, z + .02], .045, .03, K); });
  }
  const yum = u => { const q = clamp(u, 0, 1); return q * q * (3 - 2 * q); }, arasi = (a, b, g, t) => yum((t - a) / g) * (1 - yum((t - b) / g));
  function kopekler(m, t) {
    const P = 19, T = t % P, tur = Math.floor(t / P), kos = arasi(.2, 6.4, 1.1, T) + arasi(13.2, 17.6, 1, T), hizI = (a, b, g) => { const u = clamp((T - a) / g, 0, 1), v = clamp((T - b) / g, 0, 1), I = q => q * q * q - q * q * q * q / 2; return g * I(u) + Math.max(0, T - a - g) - (g * I(v) + Math.max(0, T - b - g)); }; // açının integrali: hız yumuşak artar, azalır
    const yol = 1.75 * (hizI(.2, 6.4, 1.1) - .9 * hizI(13.2, 17.6, 1)), tam = 1.75 * ((6.2) - .9 * 4.4), a = yol + tur * tam, yon = T < 10 ? 1 : -1, R = lerp(.6, 1.2, kos), fark = PI - kos * 1.5 * yon;
    const eg1 = arasi(7.2, 9.2, .45, T), eg2 = arasi(11.4, 12.7, .4, T), dik = arasi(9.7, 11.1, .4, T), kuy = t * 13, hop = arasi(7.6, 8.8, .3, T) * Math.abs(Math.sin(t * 7)) * .16;
    [[a, { c: rgb(196, 164, 118), maske: rgb(60, 48, 42), gogus: rgb(214, 190, 150) }, eg1, 0], [a + fark, { c: rgb(70, 58, 54), maske: rgb(46, 38, 38), gogus: rgb(206, 200, 192), pati: rgb(196, 190, 182) }, eg2, 1.4]].forEach(([q, C, eg, n], i) => {
      const r = R + (i ? .04 : 0) - dik * .06 + (i ? hop * .5 : 0), h = q + PI - kos * yon * PI / 2, f = t * 11.5 + n; m.at(KOPEK[0] + Math.cos(q) * r, KOPEK[1] + Math.sin(q) * r, i ? hop : 0, h, w => kopek(w, { ...C, kos: Math.max(kos, .0), f, egil: eg * (1 - dik), dik, kuy: kuy + n, bas: kos * yon * (i ? .35 : -.2) + Math.sin(t * 2.3 + n) * .12 * (1 - kos) }));
    });
  }
  return { zemin, icte, yolOrta, kur(S) { const i = S.m.a.length; yanDuvar(S); depo(S); ogretmen(S); koridor(S); soldur(S.m.a, i, .7, .48); bahce(S); }, kopekler, DEPO, KOPEK, KOR };
})();
