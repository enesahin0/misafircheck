// Yıldız Çay Ocağı: uzak bir gezegende gece. Uzay kamyoncusunun mola verdiği kubbeli çay ocağı, önünde yuvarlak masa ve dört kişi.
// Kişiler bize ait: Rıfat Kaptan (nakliyeci), Zühre Nine (örgü ören), Demlik (semaverden robot), Çoban (gezegenin yerlisi, uzun boyunlu, kepenekli)
{
  const PI = Math.PI, GS = { mat: MAT.GOLGESIZ }, KU = [3.6, 4.4], KR = 2.7, GE = [11.2, 11.6], MA = [-1.5, -1.1], OC = [-4.4, .5], PIR = rgb(196, 146, 74), BAK = rgb(168, 98, 58), DEM = rgb(58, 54, 60), CAY = rgb(190, 62, 26), CAM_ = rgb(206, 214, 214);
  const KRT = [[-10.5, -7.6, 2.5], [9.4, -3.4, 1.5], [-3.6, 11.6, 1.7], [-6.4, -14.6, 1.5], [21, 9, 3], [8, 22, 2.6], [2.6, -9.8, .8]];
  const daire = (n, f) => Array.from({ length: n }, (_, i) => f(i / n * 2 * PI, i));
  const halo = (g, soft, p, r, c, a) => soft.push(...p, ...c, a, Math.round(r * g.R.ppm) | 1, 2, 0);
  const KOYUN = [[-6.6, 1.3, .5, 1], [-7.7, 2.9, -.7, 0], [-5.6, 3.9, 2.2, 1], [-8.4, .2, 1.4, 1], [-4.5, 6.2, -.4, 0]];

  // ---- sabit yapı ----
  function kubbe(S) {
    const m = S.m, r = rng(9), [cx, cy] = KU, N = 22, HL = [[0, 1], [.5, .995], [1, .95], [1.5, .86], [1.95, .73], [2.32, .55], [2.6, .33], [2.72, .16]], SV = [[206, 160, 128], [216, 172, 136], [196, 148, 120], [186, 142, 126]];
    m.id = 20; for (let k = 1; k < HL.length; k++) for (let i = 0; i < N; i++) { const P = (j, [z, R]) => [cx + Math.cos(j / N * 2 * PI) * (R * KR - .06), cy + Math.sin(j / N * 2 * PI) * (R * KR - .06), z]; m.quad(P(i, HL[k - 1]), P(i + 1, HL[k - 1]), P(i + 1, HL[k]), P(i, HL[k]), rgb(110, 78, 70)); }
    m.halka([[2.6, cx, cy, .8, .8], [2.74, cx, cy, .5, .5], [2.8, cx, cy, .1, .1]], rgb(150, 110, 96), {}, 14);
    for (let k = 1; k < HL.length; k++) for (let i = 0; i < N; i++) { // kerpiç ve sac levhalar, arası derz
      const [z0, a] = HL[k - 1], [z1, b] = HL[k], e = .018, t0 = (i + (k & 1) * .5) / N * 2 * PI + e, t1 = (i + 1 + (k & 1) * .5) / N * 2 * PI - e, sac = r() < .1, C = sac ? rgb(112, 138, 140) : TON(rgb(...SV[(r() * 4) | 0]), .9 + r() * .16), P = (t, R, z) => [cx + Math.cos(t) * R * KR, cy + Math.sin(t) * R * KR, z];
      m.id = 20; m.quad(P(t0, a, z0 + .03), P(t1, a, z0 + .03), P(t1, b, z1 - .02), P(t0, b, z1 - .02), C); m.id = 0; }
    m.box(cx + .5, cy + .7, 2, cx + .86, cy + 1.06, 3.5, rgb(86, 74, 72)); m.box(cx + .42, cy + .62, 3.42, cx + .94, cy + 1.14, 3.56, rgb(60, 52, 54)); S.boxes.push([cx - 2, cy - 2, -1, cx + 2, cy + 2, 2.3]);
    // tepedeki çanak anten ile direği
    m.beam([cx - 1.5, cy + .9, 1.9], [cx - 1.5, cy + .9, 4], .05, .04, DEM); for (let i = 0; i < 12; i++) { const n = V.norm([-.55, -.55, .62]), a = V.norm([1, -1, 0]), b = V.cross(n, a), o = [cx - 1.55, cy + .85, 4.05], P = (q, R, k) => [0, 1, 2].map(e => o[e] + (a[e] * Math.cos(q) + b[e] * Math.sin(q)) * R + n[e] * k), q0 = i / 12 * 2 * PI, q1 = (i + 1) / 12 * 2 * PI; m.quad(P(q0, .1, 0), P(q1, .1, 0), P(q1, .62, .2), P(q0, .62, .2), TON(rgb(176, 182, 184), i % 2 ? 1 : .9), { n }); m.quad(P(q0, .62, .2), P(q1, .62, .2), P(q1, .1, 0), P(q0, .1, 0), rgb(96, 100, 106), { n: n.map(v => -v) }); } m.beam([cx - 1.55, cy + .85, 4.05], [cx - 1.9, cy + .5, 4.45], .025, .02, DEM);
    // giriş: alçak tonoz, sıcak ağzı; solunda servis penceresi
    m.at(cx, cy - KR + .5, 0, 0, t => {
      t.id = 21; t.box(-.92, -.95, 0, .92, .5, 2.1, rgb(150, 106, 90), { top: rgb(126, 90, 80) }); t.id = 0; const F = duzOn(t, -.95), Y = duzYan(t, -.92);
      F(-.92, .92, 0, .22, .02, rgb(96, 68, 64)); F(-.62, .62, 0, 1.86, .03, rgb(74, 52, 50)); F(-.52, .52, 0, 1.76, .04, rgb(214, 128, 60), .5); F(-.52, .52, 0, .7, .045, rgb(120, 66, 44), .2); F(-.44, -.1, .72, 1.2, .05, rgb(120, 60, 40), .15); // içerinin sıcağı
      for (let i = 0; i < 9; i++) F(-.5 + i * .112, -.45 + i * .112, 1.0 + (i % 2) * .1, 1.76, .06, [rgb(170, 52, 44), rgb(196, 150, 70), rgb(56, 104, 110)][i % 3]); // boncuklu kapı ipleri
      Y(-.7, .3, .9, 1.6, .02, rgb(74, 52, 50)); Y(-.6, .2, .98, 1.52, .03, rgb(226, 150, 78), .55); Y(-.22, -.17, .98, 1.52, .04, rgb(74, 52, 50));
      const H = 'ÇAY', PX = 3 / (PPM * 2 * Math.SQRT1_2), PZ = 2.5 / (PPM * 2 * .866), W = 11 * PX, zt = 3.42; t.id = 22; t.box(-W / 2 - .16, -1.06, 2.16, W / 2 + .16, -.9, 3.6, rgb(38, 34, 46)); t.id = 0; const K = duzOn(t, -1.06), IS = rgb(255, 170, 84); let x = -W / 2; for (const h of H) { const b = HARF[h === 'Ç' ? 'C' : h], g = b.length / 5; for (let i = 0; i < b.length; i++) if (b[i] === '#') K(x + (i % g) * PX, x + (i % g + 1) * PX, zt - (((i / g) | 0) + 1) * PZ, zt - ((i / g) | 0) * PZ, .02, IS, .8); if (h === 'Ç') K(x + PX, x + 2 * PX, zt - 6.2 * PZ, zt - 5.2 * PZ, .02, IS, .8); x += (g + 1) * PX; }
    });
  }
  // Nakliye gemisi: kamyon gibi. Burnunda yuvarlak kabin, arkasında ahşap kasa; kasada boyalı motifler. Burun -y yönünde
  function gemi(S) {
    const m = S.m, r = rng(41), T = rgb(46, 104, 108), B = rgb(206, 190, 158);
    m.at(...GE, 0, 0, t => {
      for (const [x, y] of [[-1.3, -1.9], [1.3, -1.9], [-1.3, 2.7], [1.3, 2.7]]) { t.beam([x * .8, y, 1.1], [x * 1.25, y, .12], .1, .08, DEM); t.halka([[0, x * 1.25, y, .34, .34], [.14, x * 1.25, y, .3, .3]], rgb(92, 88, 92)); }
      t.id = 30; t.box(-1.5, -.9, .9, 1.5, 3.8, 2.7, rgb(150, 74, 48), { top: rgb(112, 70, 56) }); t.id = 0; // kasa
      const Y = duzYan(t, -1.5), F = duzOn(t, -.9); for (const z of [.9, 1.5, 2.1, 2.62]) Y(-.9, 3.8, z, z + .07, .03, rgb(196, 150, 78)); for (let i = 0; i < 6; i++) Y(-.9 + i * .925, -.83 + i * .925, .9, 2.7, .035, rgb(196, 150, 78));
      for (let i = 0; i < 5; i++) { const a = -.44 + i * .925, C = [[56, 110, 116], [186, 146, 66], [56, 110, 116], [186, 146, 66], [56, 110, 116]][i]; for (const [z, k] of [[1.8, .24], [1.2, .15], [2.4, .15]]) for (let q = -2; q <= 2; q++) { const w = k * (1 - Math.abs(q) / 3); Y(a - w, a + w, z + q * k * .36 - k * .18, z + q * k * .36 + k * .18, .04, rgb(...C)); } Y(a - .05, a + .05, 1.75, 1.85, .05, rgb(226, 206, 160)); }
      for (let i = 0; i < 5; i++) t.box(-1.2 + r() * .3, -.5 + i * .82, 2.7, .9 + r() * .4, .1 + i * .82, 3 + r() * .4, [rgb(120, 104, 86), rgb(94, 104, 96), rgb(134, 98, 70)][i % 3]); // yük
      for (const y of [-.2, .62, 1.44, 2.26, 3.08]) { t.beam([-1.5, y, 2.7], [-1.16, y, 3.36], .02, .02, rgb(170, 150, 110)); t.beam([-1.16, y, 3.36], [1, y, 3.4], .02, .02, rgb(170, 150, 110)); }
      t.id = 31; t.halka([[.95, 0, -2.3, .7, .9], [1.2, 0, -2.35, 1.2, 1.4], [1.7, 0, -2.35, 1.38, 1.6], [2.3, 0, -2.2, 1.34, 1.5], [2.8, 0, -2, 1.1, 1.2], [3.1, 0, -1.85, .7, .75]], T, {}, 16); t.id = 0; // kabin
      const KB = [[.95, -2.3, .7, .9], [1.2, -2.35, 1.2, 1.4], [1.7, -2.35, 1.38, 1.6], [2.3, -2.2, 1.34, 1.5], [2.8, -2, 1.1, 1.2], [3.1, -1.85, .7, .75]], yz = (a, z, k) => { let i = 1; while (i < 5 && KB[i][0] < z) i++; const A = KB[i - 1], Q = KB[i], u = (z - A[0]) / (Q[0] - A[0]), [, y, rx, ry] = A.map((v, j) => lerp(v, Q[j], u)), C = Math.cos(a), S = Math.sin(a); return [(rx + k) * Math.sign(C) * Math.abs(C) ** .86, y + (ry + k) * Math.sign(S) * Math.abs(S) ** .86, z]; };
      const cam = (a0, a1, z0, z1, c, em, k = .05, n = 12) => { for (let i = 0; i < n; i++) { const p = lerp(a0, a1, i / n), q = lerp(a0, a1, (i + 1) / n), zm = z0 < 2.3 && z1 > 2.3 ? [z0, 2.3, z1] : [z0, z1]; for (let j = 1; j < zm.length; j++) t.quad(yz(p, zm[j - 1], k), yz(q, zm[j - 1], k), yz(q, zm[j], k), yz(p, zm[j], k), c, { emis: em }); } };
      cam(3.36, 5.86, 1.84, 2.62, rgb(38, 44, 58), 0, .045); for (const [a, b] of [[3.44, 4.02], [4.1, 5.12], [5.2, 5.78]]) cam(a, b, 1.94, 2.52, rgb(226, 166, 96), .32, .07, 6); cam(3.2, 5.95, 1.5, 1.6, B, 0); cam(3.2, 5.95, 1.32, 1.38, rgb(186, 146, 66), 0);
      for (const a of [4.05, 5.1]) { const x = Math.cos(a) * 1.34, y = -2.35 + Math.sin(a) * 1.56; t.yumru(x - .15, y - .15, 1.08, x + .15, y + .15, 1.36, rgb(236, 214, 160), { emis: .35 }); }
      for (const x of [-.8, .8]) { t.halka([[1.1, x, 4, .3, .2], [1.4, x, 4.05, .48, .3], [1.9, x, 4.05, .48, .3], [2.2, x, 4, .3, .2]], rgb(96, 92, 98)); }
      t.box(-1.2, -2.6, 3.0, 1.2, -2.4, 3.36, rgb(196, 62, 48)); const Q = duzOn(t, -2.6); for (let i = 0; i < 7; i++) Q(-1.1 + i * .32, -.94 + i * .32, 3.1, 3.27, .02, rgb(244, 222, 170), .2); t.beam([.9, -1.6, 3], [1.1, -1.2, 4.4], .025, .015, DEM);
    });
    S.boxes.push([GE[0] - 1.5, GE[1] - 3.9, .9, GE[0] + 1.5, GE[1] + 3.9, 2.8]);
  }
  function cevre(S) {
    const m = S.m, r = rng(77), TS = rgb(126, 88, 88);
    for (const [x, y, R] of KRT) for (let i = 0; i < 26 * Math.sqrt(R); i++) { const a = r() * 6.283, k = R * (1 + (r() - .5) * .22), q = .08 + r() * .2; m.id = 0; m.yumru(x + Math.cos(a) * k - q, y + Math.sin(a) * k - q, -.08, x + Math.cos(a) * k + q, y + Math.sin(a) * k + q, q * 1.1, TON(TS, .8 + r() * .5)); }
    let id = 60; for (const [x, y, R, s] of [[-9.6, 6.8, 1.1, 3], [-11, 8.2, 1.7, 5], [9.6, 1.4, .8, 8], [15.6, 3.8, 1.8, 11], [17.6, 6, 1.1, 12], [1.4, 15.4, 1.6, 14], [-1.4, 17.4, 2.2, 15], [19, 19.6, 2.6, 17], [23, 14, 2.2, 21], [12, 24, 2.4, 22], [-13.4, -2.6, .9, 25], [-1.6, -13.6, 1, 26], [-17.4, -9, 1.6, 27], [-9, -18.8, 1.5, 28], [5.6, -6.8, .6, 29]]) { m.id = id++; rock(m, x, y, -.1, R, s, { c: TON(rgb(140, 98, 100), .85 + r() * .3), sz: .9 }); S.boxes.push([x - R * .7, y - R * .7, -1, x + R * .7, y + R * .7, R * .8]); } m.id = 0;
    for (let i = 0; i < 150; i++) { const x = lerp(-20, 26, r()), y = lerp(-20, 26, r()); if (Math.hypot(x - MA[0], y - MA[1]) < 3.4 || Math.hypot(x - KU[0], y - KU[1]) < 3.6 || Math.hypot(x - GE[0], y - GE[1]) < 4.6) continue; const q = .05 + r() * .12; m.yumru(x - q, y - q * .8, -.03, x + q, y + q * .8, q * 1.1, TON(TS, .8 + r() * .5)); }
    // fenerotu: ucu parlayan ince saplı bitkiler, öbek öbek
    for (const [x, y, n, s] of [[-8.6, 5.2, 7, 1], [7.2, -1.2, 6, 2], [-7.4, -4.6, 8, 3], [2.8, -11.4, 6, 4], [-2.2, 9.4, 6, 5], [14.2, 4.8, 6, 6], [-13, -12, 7, 7], [16.6, 16.8, 6, 8]]) { const q = rng(s * 13); for (let i = 0; i < n; i++) { const a = q() * 6.283, k = q() * .8, X = x + Math.cos(a) * k, Y = y + Math.sin(a) * k, h = .35 + q() * .55, eg = (q() - .5) * .3; m.beam([X, Y, 0], [X + eg * .5, Y - eg * .4, h * .7], .03, .025, rgb(70, 92, 84), GS); m.beam([X + eg * .5, Y - eg * .4, h * .7], [X + eg * 1.4, Y - eg, h], .025, .02, rgb(80, 110, 98), GS); m.yumru(X + eg * 1.4 - .055, Y - eg - .055, h - .02, X + eg * 1.4 + .055, Y - eg + .055, h + .1, rgb(92, 178, 150), { emis: .4, ...GS }); } S.lights.push({ p: [x, y, .7], c: [.05, .13, .10], r: 2.4, near: .5 }); }
    // krater gölü: durgun su, içinde halkalı gezegenin ve yıldızların aksi. Aks ekranda yuvarlak dursun diye bakış yönünde iki kat uzar
    { const [cx, cy, R] = KRT[0], q = Math.SQRT1_2, P = (u, v, z) => [cx + (u + 2 * v) * q, cy + (-u + 2 * v) * q, z], O = { n: [0, 0, 1], ...GS }, su = (n, f, z, c, em) => { for (let i = 0; i < n; i++) m.quad(P(...f(0, 0), z), P(...f(i / n * 2 * PI, 1), z), P(...f((i + 1) / n * 2 * PI, 1), z), P(...f(0, 0), z), c, { ...O, emis: em }); }, PL = [.35, .12], rp = .62;
      su(28, (a, k) => [Math.cos(a) * R * .84 * k, Math.sin(a) * R * .42 * k], .012, rgb(40, 46, 82), .1); su(28, (a, k) => [Math.cos(a) * R * .7 * k + .05, Math.sin(a) * R * .34 * k - .04], .014, rgb(30, 34, 66), .1);
      for (let i = 0; i < 26; i++) { const a = r() * 6.283, k = Math.sqrt(r()) * R * .76, u = Math.cos(a) * k, v = Math.sin(a) * k * .5; if (Math.hypot(u - PL[0], v - PL[1]) < 1.05) continue; const e = .03; m.quad(P(u - e, v - e, .016), P(u + e, v - e, .016), P(u + e, v + e, .016), P(u - e, v + e, .016), rgb(200, 206, 226), { ...O, emis: .25 + r() * .45 }); }
      const hl = (a, k) => { const C = Math.cos(a) * k, S = Math.sin(a) * k * .24; return [PL[0] + C * .94 - S * .34, PL[1] + C * .34 + S * .94]; }, halka = (a0, a1, z) => { for (let i = 0; i < 24; i++) { const p = lerp(a0, a1, i / 24), s = lerp(a0, a1, (i + 1) / 24); m.quad(P(...hl(p, .82), z), P(...hl(p, 1.16), z), P(...hl(s, 1.16), z), P(...hl(s, .82), z), rgb(190, 164, 130), { ...O, emis: .3 }); } };
      halka(0, PI, .018); for (let i = 0; i < 24; i++) { const v0 = -rp + i / 24 * 2 * rp, v1 = v0 + rp / 12, w = v => Math.sqrt(Math.max(0, rp * rp - v * v)), c = [[206, 142, 92], [184, 112, 80], [220, 166, 112], [196, 126, 86]][((i / 3) | 0) % 4]; for (let j = 0; j < 6; j++) { const f = (v, e) => PL[0] - w(v) + 2 * w(v) * e; m.quad(P(f(v0, j / 6), PL[1] + v0, .02), P(f(v0, (j + 1) / 6), PL[1] + v0, .02), P(f(v1, (j + 1) / 6), PL[1] + v1, .02), P(f(v1, j / 6), PL[1] + v1, .02), TON(rgb(...c), 1 - j * .13), { ...O, emis: .34 - j * .05 }); } } halka(PI, 2 * PI, .022);
      S.lights.push({ p: [cx, cy, 1.2], c: [.12, .12, .19], r: 4, near: .8 }); }
    // odun yerine kurumuş mercan yığını, su bidonları, tamir takımı
    for (let i = 0; i < 9; i++) m.beam([6.1 + (i % 3) * .24, 1.5, .1 + ((i / 3) | 0) * .2], [6.2 + (i % 3) * .24, 2.7, .1 + ((i / 3) | 0) * .2], .09, .07, TON(rgb(170, 128, 112), .8 + r() * .4)); for (const [x, y, c] of [[.4, 3.4, [58, 104, 128]], [.05, 3.9, [58, 104, 128]], [.6, 4.1, [168, 120, 54]]]) { m.halka([[0, x, y, .2, .2], [.5, x, y, .21, .21], [.6, x, y, .1, .1], [.7, x, y, .09, .09]], rgb(...c)); }
  }
  function sofra(S) {
    const m = S.m, [x, y] = MA; m.id = 40; m.halka([[.62, x, y, .84, .84], [.7, x, y, .86, .86]], rgb(142, 98, 66), {}, 18); m.id = 0; m.halka([[0, x, y, .52, .52], [.1, x, y, .5, .5], [.12, x, y, .2, .2], [.62, x, y, .2, .2]], rgb(98, 70, 54), {}, 12);
    m.halka([[.702, x, y, .68, .68], [.71, x, y, .67, .67]], rgb(168, 56, 46), {}, 16); m.halka([[.712, x, y, .54, .54], [.716, x, y, .53, .53]], rgb(214, 190, 146), {}, 16); // örtü
    const K = (a, k) => [x + Math.cos(a) * k, y + Math.sin(a) * k], tabak = (p, R = .17) => m.halka([[.72, ...p, R * .7, R * .7], [.75, ...p, R, R]], rgb(214, 212, 204), {}, 10);
    { const p = K(.6, .3); tabak(p, .24); for (let i = 0; i < 3; i++) { const q = [p[0] + (i - 1) * .11, p[1] + (i % 2) * .08]; daire(8, a => m.box(q[0] + Math.cos(a) * .09 - .035, q[1] + Math.sin(a) * .09 - .035, .76 + i * .05, q[0] + Math.cos(a) * .09 + .035, q[1] + Math.sin(a) * .09 + .035, .81 + i * .05, rgb(188, 118, 52))); } } // simit
    { const p = K(3.4, .42); tabak(p); for (let i = 0; i < 5; i++) m.box(p[0] - .1 + (i % 3) * .08, p[1] - .07 + ((i / 3) | 0) * .09, .75, p[0] - .04 + (i % 3) * .08, p[1] + ((i / 3) | 0) * .09, .81, rgb(240, 236, 222)); } { const p = K(5, .3); tabak(p, .14); for (let i = 0; i < 6; i++) m.yumru(p[0] - .08 + (i % 3) * .06, p[1] - .06 + ((i / 3) | 0) * .07, .75, p[0] - .02 + (i % 3) * .06, p[1] + ((i / 3) | 0) * .07, .81, rgb(52, 60, 44)); }
    for (const [a, k] of [[2.2, .56], [5.6, .56], [.9, .62]]) bardak(m, ...K(a, k), .71);
    m.at(...K(3.9, .62), .71, -2.2, t => { t.yumru(-.17, -.17, 0, .17, .17, .32, rgb(214, 206, 190)); t.yumru(.03, -.13, .07, .2, .13, .24, rgb(60, 84, 96)); }); // kaptanın başlığı
    S.boxes.push([x - .7, y - .7, -1, x + .7, y + .7, .7]);
    // ocak: yerde yassı taşların arasında kor, üstünde ızgara ve çaydanlık
    const [ox, oy] = OC; for (let i = 0; i < 9; i++) { const a = i * .698; m.yumru(ox + Math.cos(a) * .46 - .14, oy + Math.sin(a) * .46 - .14, -.03, ox + Math.cos(a) * .46 + .14, oy + Math.sin(a) * .46 + .14, .2, rgb(104, 80, 80)); } m.halka([[.03, ox, oy, .34, .34], [.09, ox, oy, .22, .22]], rgb(255, 118, 40), { emis: .8 }); for (const s of [-1, 1]) m.beam([ox - .5, oy + s * .16, .26], [ox + .5, oy + s * .16, .26], .025, .025, DEM); m.yumru(ox - .2, oy - .2, .28, ox + .2, oy + .2, .62, rgb(70, 70, 82)); m.beam([ox - .15, oy, .42], [ox - .36, oy, .58], .05, .035, rgb(70, 70, 82)); m.yumru(ox - .05, oy - .05, .6, ox + .05, oy + .05, .7, PIR);
  }
  const bardak = (m, x, y, z) => { m.halka([[z, x, y, .075, .075], [z + .012, x, y, .1, .1]], rgb(206, 196, 180), {}, 8); m.box(x - .038, y - .038, z + .02, x + .038, y + .038, z + .12, CAY, { emis: .12 }); m.box(x - .04, y - .04, z + .12, x + .04, y + .04, z + .155, CAM_); };
  const tabure = (m, x, y, c) => { m.id = 0; m.halka([[.38, x, y, .2, .2], [.45, x, y, .22, .22]], c, {}, 10); for (const a of [.8, 2.4, 3.9, 5.5]) m.beam([x + Math.cos(a) * .15, y + Math.sin(a) * .15, .38], [x + Math.cos(a) * .21, y + Math.sin(a) * .21, 0], .025, .025, DEM); };

  // ---- kişiler ----
  // Rıfat Kaptan: turuncu tulum, lacivert kasket, kır sakal, sırtında küçük hava tüpü
  function kaptan(m, x, y, h, o) {
    const U = rgb(204, 104, 42), B = rgb(150, 146, 142); m.at(x, y, 0, h, t => { insan(t, { ust: U, alt: TON(U, .82), bas: B, otur: 1, bassiz: 1, uzunkol: 1, ...o }); const z = .45, e = o.egil || 0;
      t.halka([[z + .3, e * .35, 0, .19, .265], [z + .37, e * .4, 0, .195, .27]], rgb(222, 212, 184)); for (const s of [-1, 1]) t.yumru(-.33, s * .1 - .08, z + .16, -.17, s * .1 + .08, z + .6, rgb(120, 128, 132)); t.box(.16 + e * .4, .04, z + .42, .2 + e * .4, .14, z + .5, rgb(60, 104, 112));
      t.at(e * 1.25, 0, 0, o.bak || 0, q => { const b = z - Math.max(0, e) * .16; q.halka([[.6, .02, 0, .1, .11], [.68, .02, 0, .165, .17], [.8, .02, 0, .185, .18], [.92, .01, 0, .18, .175]].map(([a, ...p]) => [b + a, ...p]), TEN); q.halka([[.68, -.09, 0, .1, .175], [.8, -.1, 0, .11, .19], [.9, -.08, 0, .13, .19]].map(([a, ...p]) => [b + a, ...p]), B); q.halka([[.57, .09, 0, .08, .11], [.64, .1, 0, .12, .165], [.735, .1, 0, .115, .17]].map(([a, ...p]) => [b + a, ...p]), B); q.box(.19, -.09, b + .725, .225, .09, b + .765, TON(B, 1.2)); for (const s of [-1, 1]) q.box(.17, s * .085 - .024, b + .81, .212, s * .085 + .024, b + .85, rgb(34, 28, 30));
        q.halka([[.9, .01, 0, .2, .2], [.97, 0, 0, .23, .225], [1.03, -.01, 0, .19, .19]].map(([a, ...p]) => [b + a, ...p]), rgb(48, 60, 88)); q.box(.12, -.14, b + .89, .33, .14, b + .925, rgb(36, 44, 66)); }); });
  }
  // Zühre Nine: beyaz oyalı yazma, yeşil hırka, mor çiçekli şalvar; dizinde örgü, ayağının dibinde yumak
  function nine(m, x, y, h, o, t0) {
    m.at(x, y, 0, h, t => { const A = rgb(120, 66, 116); insan(t, { ust: rgb(62, 116, 84), alt: A, bas: rgb(228, 222, 208), otur: 1, yazma: 1, ten: rgb(204, 158, 128), ...o }); t.yumru(-.1, -.3, .28, .52, .3, .52, A); for (let i = 0; i < 12; i++) { const a = NOH(i, 4), b = NOH(i, 9); t.box(.02 + a * .42, -.24 + b * .46, .515, .07 + a * .42, -.19 + b * .46, .535, i % 2 ? rgb(226, 170, 80) : rgb(206, 120, 150), GS); }
      const e = o.egil || 0; t.at(e * 1.25, 0, 0, o.bak || 0, q => { const b = .45 - Math.max(0, e) * .16; for (const s of [-1, 1]) q.box(.17, s * .075 - .022, b + .8, .2, s * .075 + .022, b + .835, rgb(40, 32, 32)); q.halka([[.53, .02, 0, .13, .15], [.6, .03, 0, .13, .16]].map(([a, ...p]) => [b + a, ...p]), rgb(206, 196, 180)); });
      const el = o.el[0], q = Math.sin(t0 * 5.2) * .04; t.box(.3, -.13, .52, .44, .13, .74, rgb(196, 62, 58)); t.beam([.36, -.2, .74 + q], [.42, .16, .82], .014, .012, rgb(222, 222, 226), GS); t.beam([.36, .2, .74 - q], [.42, -.16, .82], .014, .012, rgb(222, 222, 226), GS); t.yumru(.5, .3, 0, .74, .54, .22, rgb(196, 62, 58)); t.beam([.62, .42, .18], [.44, .1, .56], .012, .012, rgb(196, 62, 58), GS); });
  }
  // Demlik: üç ayaklı semaver robot. Karnında kor, tepesinde demliği, tek gözü yeşilimsi; elinde tepsi
  function demlik(m, x, y, h, t0, g, soft) {
    const z = Math.sin(t0 * 1.6) * .015, sal = Math.sin(t0 * .8) * .05; m.at(x, y, z, h, t => { t.id = 50;
      for (const a of [.0, 2.1, 4.2]) { t.beam([Math.cos(a) * .16, Math.sin(a) * .16, .42], [Math.cos(a) * .32, Math.sin(a) * .32, .2], .05, .04, DEM); t.beam([Math.cos(a) * .32, Math.sin(a) * .32, .2], [Math.cos(a) * .3, Math.sin(a) * .3, -z], .04, .06, DEM); }
      t.halka([[.36, 0, 0, .2, .2], [.42, 0, 0, .3, .3], [.52, 0, 0, .24, .24], [.6, 0, 0, .3, .3], [.8, 0, 0, .37, .37], [1.04, 0, 0, .35, .35], [1.18, 0, 0, .24, .24], [1.24, 0, 0, .27, .27], [1.29, 0, 0, .2, .2]], PIR, {}, 14); t.halka([[.84, 0, 0, .385, .385], [.89, 0, 0, .385, .385]], BAK, {}, 14); t.halka([[1.1, 0, 0, .33, .33], [1.13, 0, 0, .315, .315]], BAK, {}, 14); t.id = 0;
      const F = duzYan(t, .24); for (let i = 0; i < 3; i++) t.box(.2, -.12 + i * .09, .46, .285, -.07 + i * .09, .54, rgb(255, 126, 44), { emis: .9 }); t.beam([.34, 0, .72], [.47, 0, .7], .035, .03, BAK); t.box(.42, -.045, .73, .46, .045, .77, BAK); // musluk
      t.at(0, 0, 0, sal * 3, q => { q.id = 51; q.halka([[1.3, 0, 0, .14, .14], [1.38, 0, 0, .23, .23], [1.54, 0, 0, .24, .24], [1.64, 0, 0, .15, .15], [1.68, 0, 0, .06, .06]], rgb(196, 200, 198), {}, 12); q.id = 0; q.yumru(-.045, -.045, 1.67, .045, .045, 1.76, BAK); q.beam([-.2, 0, 1.44], [-.4, 0, 1.6], .045, .03, rgb(176, 180, 180)); q.box(.2, -.1, 1.42, .25, .1, 1.53, rgb(40, 44, 50)); q.box(.24, -.05 + sal * .4, 1.44, .262, .05 + sal * .4, 1.51, rgb(150, 240, 206), { emis: .95 }); }); // baş: demlik, tek göz
      const TP = [.62, -.18, .98]; t.beam([.1, -.33, 1.02], [.36, -.42, .84], .035, .03, DEM); t.beam([.36, -.42, .84], [TP[0] - .1, TP[1], TP[2]], .03, .03, DEM); t.halka([[TP[2], TP[0], TP[1], .22, .22], [TP[2] + .03, TP[0], TP[1], .25, .25]], rgb(186, 190, 194), {}, 12); for (const [a, b] of [[-.08, .06], [.1, .02], [-.02, -.11]]) bardak(t, TP[0] + a, TP[1] + b, TP[2] + .03);
      t.beam([.08, .33, 1.02], [.2, .5, .82], .035, .03, DEM); t.beam([.2, .5, .82], [.42, .44, .86 + Math.sin(t0 * 1.1) * .05], .03, .03, DEM); t.box(.38, .32, .56, .44, .56, .9, rgb(214, 208, 192)); // kolunda havlu
    });
    for (let i = 0; i < 5; i++) { const u = (t0 * .35 + i / 5) % 1; halo(g, soft, [x + Math.sin(t0 + i) * .05 - u * .12, y + u * .12, 1.8 + u * .8], .1 + u * .22, [.62, .6, .64], .2 * (1 - u)); }
  }
  // Çoban: gezegenin yerlisi. Lacivert-leylak ten, uzun boyun, iri kara gözler, tepede iki ışıklı duyarga; keçe kepenek, elinde ucu kıvrık değnek
  function coban(m, x, y, h, t0, o) {
    const D = rgb(126, 116, 186), D2 = TON(D, .78), K = rgb(206, 190, 160), e = o.egil, ba = o.bak; m.at(x, y, 0, h, t => { t.id = 0;
      for (const s of [-1, 1]) { t.beam([0, s * .11, .6], [.02, s * .12, .04], .06, .05, D2); t.yumru(-.08, s * .12 - .08, 0, .2, s * .12 + .08, .09, rgb(74, 52, 46)); }
      t.id = 52; t.halka([[.26, -.02, 0, .32, .42], [.6, 0, 0, .28, .4], [1.1, e * .4, 0, .23, .4], [1.4, e * .7, 0, .21, .44], [1.52, e * .8, 0, .16, .3], [1.58, e * .85, 0, .1, .13]], K, {}, 14); t.id = 0; // kepenek: omuzları geniş
      t.halka([[.36, -.015, 0, .325, .425], [.42, -.012, 0, .322, .422]], rgb(150, 58, 48), {}, 14); t.halka([[.47, -.01, 0, .318, .42], [.5, -.01, 0, .316, .418]], rgb(52, 60, 84), {}, 14); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) t.box(.23 + e * (.3 + i * .1), s * .2 - .035, .74 + i * .18, .275 + e * (.3 + i * .1), s * .2 + .035, .81 + i * .18, [rgb(150, 58, 48), rgb(196, 146, 60), rgb(52, 60, 84)][i]);
      t.box(.2, -.03, .3, .3, .03, 1.38, TON(K, .7));
      const om = s => [e * .7, s * .4, 1.38]; for (const [s, H] of [[-1, o.sag], [1, o.sol]]) { const a = om(s), d = [(a[0] + H[0]) / 2 - .06, (a[1] + H[1]) / 2 + s * .1, (a[2] + H[2]) / 2 - .06]; t.beam(a, d, .085, .07, K); t.beam(d, H, .055, .045, D); t.yumru(H[0] - .06, H[1] - .06, H[2] - .06, H[0] + .08, H[1] + .06, H[2] + .08, D); for (let i = -1; i < 2; i++) t.beam([H[0] + .04, H[1] + i * .03, H[2] + .02], [H[0] + .15, H[1] + i * .06, H[2] + .09], .018, .014, D); }
      { const H = o.sol; t.beam([H[0] + .04, H[1] + .02, 0], [H[0] + .02, H[1] + .02, 1.95], .03, .026, rgb(118, 84, 58)); t.beam([H[0] + .02, H[1] + .02, 1.95], [H[0] + .2, H[1] + .02, 2.08], .026, .024, rgb(118, 84, 58)); t.beam([H[0] + .2, H[1] + .02, 2.08], [H[0] + .28, H[1] + .02, 1.92], .024, .02, rgb(118, 84, 58)); }
      t.beam([e * .85, 0, 1.5], [e * 1.2 + .04, 0, 1.98], .075, .06, D); t.halka([[1.6, e * .9, 0, .1, .1], [1.66, e * .95, 0, .1, .1]], rgb(196, 146, 60)); // boyunda halka
      t.at(e * 1.2 + .04, 0, 0, ba, q => { q.id = 53; q.halka([[1.92, .04, 0, .07, .08], [2, .05, 0, .13, .15], [2.12, .02, 0, .2, .24], [2.26, -.03, 0, .23, .27], [2.38, -.06, 0, .19, .22], [2.46, -.08, 0, .1, .12]], D, {}, 14); q.id = 0; for (const s of [-1, 1]) { q.yumru(.13, s * .12 - .05, 2.09, .24, s * .12 + .055, 2.22, rgb(18, 16, 30)); q.box(.225, s * .12 - .035, 2.17, .25, s * .12 - .005, 2.2, rgb(220, 230, 240), { emis: .3 }); const w = Math.sin(t0 * 1.3 + s) * .04; q.beam([-.06, s * .1, 2.42], [-.04 + w, s * .2, 2.72], .022, .016, D2); q.yumru(-.09 + w, s * .2 - .05, 2.7, .01 + w, s * .2 + .05, 2.8, rgb(150, 240, 206), { emis: .85 }); } q.box(.15, -.045, 1.985, .19, .045, 2.01, rgb(70, 56, 96)); }); });
  }
  // Yıldız koyunu: top gibi yün, altı kısa bacak, alnında ışıklı tek boynuz
  function koyunY(m, x, y, h, t0, k) {
    const ot = Math.max(0, Math.sin(t0 * .5 + k * 2.3)) > .55 && k % 2 ? 1 : 0, b = Math.sin(t0 * 1.4 + k) * .012, Y = TON(rgb(170, 176, 190), .9 + NOH(k, 3) * .2), D = rgb(70, 62, 92); m.at(x, y, 0, h, t => { t.id = 54; for (const [i, j] of [[-.24, -1], [0, -1], [.24, -1], [-.24, 1], [0, 1], [.24, 1]]) t.beam([i, j * .16, .3], [i, j * .18, 0], .045, .04, D); t.yumru(-.46, -.32, .2, .4, .32, .78 + b, Y); t.yumru(-.3, -.22, .6, .24, .22, .88 + b, TON(Y, 1.1)); t.id = 0; t.at(.36, 0, 0, Math.sin(t0 * .4 + k * 1.7) * .4, q => { const z = ot ? .12 : .46; q.yumru(0, -.13, z, .3, .13, z + .28, D); q.yumru(-.04, -.14, z + .18, .16, .14, z + .34, Y); for (const s of [-1, 1]) q.box(.26, s * .08 - .025, z + .15, .3, s * .08 + .025, z + .2, rgb(220, 226, 236)); q.beam([.12, 0, z + .3], [.2, 0, z + .5], .035, .015, rgb(255, 206, 130), { emis: .8 }); }); });
  }

  yayaSahne('yildiz', {
    yogun: 2, baslik: 'Yıldız Çay Ocağı', ipucu: 'Uzak yolda mola.', mode: 'gece', sinir: [-12, 12, -12, 12], kamS: [-9, 9, -9, 9], esinti: 0, soguk: 0, buz: 0,
    vakit: { gece: { ad: 'Yıldız gecesi', e: { ...YVS, sun: [-.5, .34, .8], sunC: [.10, .11, .20], sky: [.20, .21, .36], gnd: [.13, .11, .18], lamp: 1, amb: .4, doy: 1.05, sis: [0, 0, 0, 0], sisA: [60, 90, -99, -98], dip: .22, vig: .36 } } },
    ham: () => 0,
    yer(u, v, x, y, d, s, g) {
      const n = NO.n(x * .3 + 4, y * .3), k = NO.n(x * 1.1 + 9, y * 1.1), q = NO.n((x + y) * .5, (x - y) * 2.6 + Math.sin(x * .6) * 1.2); let t = .82 + (n - .5) * .5 + (k > .62 ? .07 : 0) + (q > .64 ? -.07 : 0) + g * .03, c = [150, 104, 100];
      for (const [a, b, R] of KRT) { const r = Math.hypot(x - a, y - b) / R + (k - .5) * .12; if (r < .82) t *= .7 + r * .12 + ((x - a + y - b) / R > .1 ? .12 : 0); else if (r < 1.12) t *= 1.16; else if (r < 1.5) t *= 1.05; }
      const M = Math.hypot(x - MA[0] - .6, y - MA[1] - .8), z = Math.hypot(x - KU[0], y - KU[1]); if (M < 3.4 + (k - .5) * .9 || z < 3.4) { t *= .9; c = [152, 110, 96]; } // çiğnenmiş yer
      const yl = Math.abs(x - 11.2 + (NO.n(y * .4, 3) - .5) * .6); if (y < 8 && y > -20 && Math.abs(yl - .9) < .22 && k > .3) t *= .8; // geminin kızak izi
      return c.map(w => w * t);
    },
    kur(S) {
      kubbe(S); gemi(S); cevre(S); sofra(S); const m = S.m;
      // masanın üstünden geçen ampul ipi: kubbeden direğe
      const A = [KU[0] - 1.1, KU[1] - 3.1, 3.3], B = [-4.9, 3.7, 2.7], A2 = [KU[0] + 1.1, KU[1] - 3.1, 3.3], C = [8.2, -.3, 2.7]; for (const q of [B, C]) m.beam([q[0], q[1], 0], q, .055, .045, rgb(110, 84, 66));
      for (const [P, Q, n] of [[A, B, 10], [A2, C, 6]]) { let o = P; for (let i = 1; i <= n; i++) { const u = i / n, p = [0, 1, 2].map(j => lerp(P[j], Q[j], u)); p[2] -= Math.sin(u * PI) * .5; m.beam(o, p, .012, .012, rgb(40, 36, 44), GS); if (i < n) m.yumru(p[0] - .055, p[1] - .055, p[2] - .15, p[0] + .055, p[1] + .055, p[2] - .02, rgb(255, 190, 112), { emis: .8, ...GS }); o = p; } }
      S.lights.push({ p: [KU[0], KU[1] - KR - 1.2, 1.5], c: [.62, .42, .23], r: 5, near: .7 }, { p: [KU[0] - .2, KU[1] - KR - 1.4, 2.7], c: [.32, .22, .12], r: 4.2, near: .6 }, { p: [GE[0] - .4, GE[1] - 5, 1.6], c: [.34, .25, .15], r: 5.5, near: 1 }, { p: [GE[0] - 3.4, GE[1] + 1, 3.4], c: [.30, .25, .23], r: 7, near: 1 }, { p: [KU[0] - 4.6, KU[1] - .8, 3.6], c: [.46, .34, .22], r: 6, near: 1 }, { p: [KU[0] - 1.6, KU[1] - 4.8, 4], c: [.26, .19, .13], r: 5, near: 1 });
    },
    oyuncu: () => ({ x: 2, y: -5, h: PI }), kurD(g, D) { D.ben.gizli = 1; }, olay() { }, kam: () => [0, 0, 1],
    sesler(g, S) { S.ort('ruzgar', .12); S.nokta('ates', .2, OC); },
    ciz(g, m, soft, L) {
      const t = g.t, [x, y] = MA, al = .9 + .06 * Math.sin(t * 7.3) + .04 * Math.sin(t * 11.9);
      L.push({ p: [x - .9, y - .7, 2.9], c: [.62, .47, .30], r: 5.4, near: .8 }, { p: [...OC, .6], c: [.56 * al, .31 * al, .14 * al], r: 3.4, near: .5 }); halo(g, soft, [...OC, .2], .5, [1, .45, .15], .12 * al); halo(g, soft, [KU[0], KU[1] - KR - .8, 2.7], 1.1, [1, .6, .25], .07);
      for (let i = 0; i < 6; i++) { const u = (t * .16 + i / 6) % 1; halo(g, soft, [KU[0] + .7 - u * .9, KU[1] + .9 + u * .8, 3.6 + u * 2.2], .18 + u * .5, [.46, .44, .52], .22 * (1 - u)); } // baca
      const KA = 2.05, NA = -.42, ON = 4.35; for (const [a, c] of [[KA, rgb(170, 60, 50)], [NA, rgb(60, 104, 112)], [ON, rgb(186, 146, 66)]]) tabure(m, x + Math.cos(a) * 1.36, y + Math.sin(a) * 1.36, c);
      const yer = (a, k) => [x + Math.cos(a) * k, y + Math.sin(a) * k, a + PI], ic = Math.max(0, Math.sin(t * .42)) ** 3;
      { const [a, b, h] = yer(KA, 1.36); kaptan(m, a, b, h, { egil: .05 + ic * .02, bak: .3 + Math.sin(t * .5) * .14, el: [[lerp(.4, .26, ic), -.16, lerp(.42, .72, ic), .14, -.42, .34], [.42, .22, .38, .1, .42, .3]] }); m.at(a, b, 0, h, w => bardak(w, lerp(.46, .32, ic), -.16, .45 + lerp(.42, .72, ic))); }
      { const [a, b, h] = yer(NA, 1.36), q = Math.sin(t * 5.2) * .03; nine(m, a, b, h, { egil: .08, bak: -.18 + Math.sin(t * .37 + 1) * .16, el: [[.36, -.17, .3 + q, .08, -.4, .24], [.36, .17, .3 - q, .08, .4, .24]] }, t); }
      demlik(m, x + 3.1, y - .1, PI + .2, t, g, soft);
      { const s = Math.sin(t * .9), u = Math.sin(t * .55 + 1); coban(m, x + 1.25, y + 1.6, -PI * .73, t, { egil: .06 + u * .02, bak: s * .22, sag: [.42 + s * .05, -.44 + u * .06, 1.5 + s * .1], sol: [.34, .5, 1.12] }); }
      KOYUN.forEach(([a, b, h], i) => koyunY(m, a, b, h, t, i));
    }
  });
}
