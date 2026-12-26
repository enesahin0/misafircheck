// Köy okulu: kış günü loş bir sınıf. Işık yalnız soldaki iki karlı pencereden gelir. Kameraya bakan iki duvar kesiktir.
// x tahtaya doğru, y pencerelere doğru artar. Arka duvardaki askı ile yan duvardaki kırmızı pano, görünsün diye pencere duvarının arka ucundadır.
{
  const PI = Math.PI, W = { x0: -5.7, x1: 5, y0: -4, y1: 4, h: 3.2 }, BOY = .86, AX = W.x1, AY = W.y1;
  const UST_D = rgb(186, 164, 130), ALT_D = rgb(132, 97, 68), TEPE = rgb(74, 62, 52), PVC = rgb(178, 176, 172), AHS = rgb(140, 100, 64), AHS2 = rgb(170, 130, 88), DEMIR = rgb(30, 28, 30), KAGIT = rgb(184, 180, 172), PERDE = rgb(44, 40, 40);
  const CAM = [[-1.35, .45], [1.75, 3.55]], CZ = [.95, 2.6], KAPI = [3.35, 4.3];
  // Sıralar: [x, y] sıranın ortası; öğrenciler tahtaya bakar. Dolap önünde öğretmen masası durduğu için pencere sırası geriden başlar
  const SIRA = [[.75, 2.5], [-.72, 2.55], [-2.2, 2.48], [-3.7, 2.54], [1.95, -.02], [.48, .04], [-1, -.03], [-2.5, .03], [1.9, -2.5], [.42, -2.44], [-1.06, -2.52], [-2.56, -2.46]];
  const R3 = (...c) => rgb(...c), KOYU = R3(62, 50, 48), KES = R3(104, 72, 52);
  // Öğrenciler: [sıra, yan (1 pencere tarafı), üst, saç, tür]. tür: e erkek, u uzun saç, a at kuyruğu, t topuz, s eşarp
  const OGR = [
    [0, 1, [96, 94, 92], KOYU, 'a'], [0, -1, [34, 98, 78], KOYU, 't'], [1, 1, [56, 62, 74], KOYU, 'e'], [1, -1, [178, 168, 146], KOYU, 'e'], [2, 1, [48, 78, 92], KOYU, 'e'], [2, -1, [46, 48, 82], KOYU, 'e'], [3, -1, [150, 40, 54], KOYU, 'e'],
    [4, 1, [82, 54, 44], KOYU, 'e'], [4, -1, [58, 84, 116], KOYU, 'e'], [5, 1, [98, 62, 98], KES, 'u'], [5, -1, [120, 112, 72], KES, 'u'], [6, 1, [126, 98, 70], R3(142, 106, 74), 's'], [6, -1, [150, 36, 62], KES, 'a'], [7, 1, [168, 170, 172], KOYU, 'e'], [7, -1, [112, 138, 176], KOYU, 'e'],
    [8, 1, [150, 92, 118], KOYU, 'u'], [8, -1, [52, 48, 56], KOYU, 'u'], [9, 1, [46, 42, 50], KES, 'a'], [9, -1, [36, 122, 74], KOYU, 'a'], [10, 1, [140, 176, 136], KOYU, 'e'], [10, -1, [74, 60, 66], KOYU, 'a'], [11, 1, [70, 66, 74], R3(40, 38, 48), 's']
  ].map(([s, y, u, c, t], i) => { const r = rng(i * 37 + 5); return { x: SIRA[s][0] - .56 + (r() - .5) * .06, y: SIRA[s][1] + y * .31 + (r() - .5) * .06, ust: TON(rgb(...u), 1.3), alt: rgb(...PANT[(r() * 5) | 0]), bas: c, t, n: r() * 40, i, k: BOY * (.96 + r() * .08) }; });

  // ince tahta: yalnız kameraya bakan yüzü çizilir, üst kenarı noktalı parlamasın
  const levha = (t, x, a, b, z0, z1, c) => { t.quad([x, b, z0], [x, a, z0], [x, a, z1], [x, b, z1], c, { n: [-1, 0, 0] }); t.quad([x + .05, a, z0], [x + .05, b, z0], [x + .05, b, z1], [x + .05, a, z1], c, { n: [1, 0, 0] }); };
  const ogrenci = (m, K, z, h, o) => m.at(K.x, K.y, z, h, t => {
    const T = t.T, n = t.a.length, e = o.egil || 0, zz = .45, hz = zz - Math.max(0, e) * .16, B = K.bas; insan(t, { ust: K.ust, alt: K.alt, bas: B, otur: 1, yazma: K.t === 's', ...o });
    t.at(e * 1.25, 0, 0, o.bak || 0, q => {
      if (K.t === 's') { q.halka([[.36, -.16, .05, .06], [.44, -.13, .1, .16], [.54, -.07, .16, .215], [.66, -.06, .17, .22]].map(([t, x, a, b]) => [hz + t, x, 0, a, b]), TON(B, .92)); return; } q.yumru(-.215, -.185, hz + .74, -.06, .185, hz + 1, B); // ense
      if (K.t === 'u') { q.sac(-.28, hz + .22, hz + 1, .2, B); q.yumru(-.31, -.06, hz + .5, -.24, .07, hz + .86, TON(B, 1.25)); } if (K.t === 'a') { q.sac(-.36, hz + .32, hz + .94, .085, B); q.yumru(-.34, -.09, hz + .84, -.2, .09, hz + .95, rgb(196, 60, 66)); } if (K.t === 't') q.yumru(-.2, -.1, hz + 1.04, 0, .1, hz + 1.2, B); });
    for (let j = n; j < t.a.length; j += STRIDE) for (let i = 0; i < 3; i++) t.a[j + i] = T[i] + (t.a[j + i] - T[i]) * K.k; // çocuk boyu
  });
  // Öğretmen: haki kazak, içinden gömlek yakası, sakal, alnı açılmış saç
  const HOCA = { ust: rgb(98, 82, 54), alt: rgb(44, 40, 44), bas: rgb(44, 34, 30) };
  const hoca = (m, x, y, h, o) => m.at(x, y, 0, h, t => { insan(t, { ...HOCA, sakal: rgb(50, 38, 32), ...o }); const z = o.otur ? .45 : .74, e = o.egil || 0; t.at(e * 1.25, 0, 0, o.bak || 0, q => { q.yumru(-.215, -.19, z + .64, -.04, .19, z + 1.02, HOCA.bas); q.yumru(-.17, -.17, z + .58, .15, .17, z + .65, rgb(176, 172, 160)); q.yumru(.02, -.135, z + .74, .225, .135, z + .985, TEN); }); });

  // Tahtadaki el yazısı: harfler tek piksellik kalem çizgisi. Her harf dik durur, satır duvarla birlikte iner
  const EL = { P: '###.|#..#|#..#|###.|#...|#...', e: '...|...|.#.|###|#..|.##', r: '..|..|##|#.|#.|#.', s: '...|...|.##|#..|..#|##.', p: '...|...|##.|#.#|#.#|##.|#..|#..', k: '#..|#..|#.#|##.|##.|#.#', t: '...|.#.|###|.#.|.#.|.##', i: '#|.|#|#|#|#', f: '.#|#.|##|#.|#.|#.' };

  // küçük el yazısı: tahtanın alt satırları
  const EK = { K: '#.#|#.#|##.|#.#|#.#', N: '#.#|###|###|###|#.#', U: '#.#|#.#|#.#|#.#|###', a: '...|...|.##|#.#|###', 'ç': '...|...|###|#..|###|.#.', 'ı': '.|.|#|#|#', i: '#|.|#|#|#', 'ş': '...|...|.##|.#.|##.|.#.', o: '...|...|###|#.#|###', k: '#..|#..|#.#|##.|#.#', t: '#.|##|#.|#.|##', s: '...|...|.##|.#.|##.', f: '##|#.|##|#.|#.', u: '...|...|#.#|#.#|###', z: '...|...|##.|.#.|.##', g: '...|...|###|#.#|###|..#|##.' };
  // Yazı, kalemin gezdiği sırayla bir nokta dizisidir: [sütun, satır, eğim]. Tahta duvarla birlikte iner, harfler dik durur
  const TAH = { T1: 1.98, TN: -2.68, TZ: [.98, 2.68], Y0: 1.8, Z0: 2.52, YZ: 1 / (PPM * 2 * Math.SQRT1_2), ZZ: 1 / (PPM * 2 * .866025) };
  const yazi = (H, t, x, y) => { const P = []; for (const h of t) { if (h === ' ') { x += 1; continue; } const G = H[h].split('|'); for (let i = 0; i < G[0].length; i++) G.forEach((q, j) => { if (q[i] === '#') P.push([x + i, y + j, i]); }); x += G[0].length + 1; } return P; };
  const duz = (a, b, y) => Array.from({ length: b - a + 1 }, (_, i) => [a + i, y, -1e-9]);
  const kalem = ([x, y]) => [TAH.Y0 - (x + .5) * TAH.YZ, TAH.Z0 - (y + .5) * TAH.ZZ]; // noktanın duvardaki yeri: y, z
  const nokta = (m, P, n = P.length, c = rgb(96, 90, 92)) => { const { Y0, Z0, YZ, ZZ } = TAH; for (let j = 0; j < n; j++) { const [x, y, d0] = P[j], a = Y0 - x * YZ, b = a - YZ, q = Z0 - y * ZZ, k = d0 * ZZ / 2, l = d0 < 0 ? 0 : (d0 + 1) * ZZ / 2; m.quad([AX - .1, a, q - ZZ + k], [AX - .1, b, q - ZZ + l], [AX - .1, b, q + l], [AX - .1, a, q + k], c, { n: [-1, 0, 0], mat: MAT.GOLGESIZ }); } };
  const BASLIK = [...yazi(EL, 'Perspektif', 3, -1), ...duz(1, 40, 7)], KACIS = yazi(EK, 'Kaçış Noktası', 1, 9), UFUK = yazi(EK, 'Ufuk çizgisi', 1, 16);

  const oyun = () => typeof FILM !== 'undefined' && FILM.OLAY[FILM.olay] && FILM.OLAY[FILM.olay].sahne === 'okul' ? FILM.OLAY[FILM.olay] : null; // filmde hocanın ve sınıfın oynadığı olay
  yayaSahne('okul', {
    yogun: 2,
    baslik: 'Köy okulu', ipucu: 'Dışarısı kar, içerisi ders.', mode: 'kis', sinir: [W.x0 + .5, W.x1 - .5, W.y0 + .5, W.y1 - .5], kamS: [-6, 6, -6, 6], esinti: 0, soguk: 0, buz: 0,
    vakit: { kis: { ad: 'Kış günü', e: { ...YVS, sun: [-.66, -.34, .5], sunC: [.26, .25, .245], sky: [.335, .325, .325], gnd: [.30, .285, .28], lamp: 1, amb: 1, uzak: 0, doy: 1, sis: [0, 0, 0, 0], sisA: [60, 90, -99, -98], vig: .3 } } },
    ham: () => 0,
    yer(u, v, x, y, d, s, g) {
      if (x > W.x0 && x < AX && y > W.y0 && y < AY) { const n = NO.n(x * .8, y * .8 + 9), c = 96 + (n - .5) * 16; return [c, c * .87, c * .74]; } // kirli bej karo
      return OKUL_EV.zemin(x, y, g);
    },
    kur(S) {
      const m = S.m, F = duzOn(m, AY), G = duzYan(m, AX), r = rng(12), GS = { mat: MAT.GOLGESIZ };
      // görünen iki duvar: altı kahve yağlı boya, üstü krem; yer yer dökülmüş sıva
      m.id = 10; m.box(W.x0, AY, -.3, AX + .25, AY + .25, W.h, TEPE, GS); m.id = 11; m.box(AX, W.y0, -.3, AX + .25, AY, W.h, TEPE, GS); m.id = 0; S.boxes.push([W.x0, AY, -1, AX, AY + .3, W.h], [AX, W.y0, -1, AX + .3, AY, W.h]);
      const duvar = (K, a, b) => { K(a, b, 0, 1.3, .01, ALT_D, 0); K(a, b, 1.3, W.h, .01, UST_D, 0); K(a, b, 0, .12, .03, TON(ALT_D, .6), 0); };
      duvar(F, W.x0, AX); duvar(G, W.y0, AY); for (let i = 0; i < 46; i++) { const K = i % 5 < 2 ? G : F, L = K === G ? [W.y0, AY] : [W.x0, AX], a = lerp(L[0], L[1] - .3, r()), z = r() < .7 ? 1.32 + r() * .5 : .5 + r() * .7; K(a, a + .12 + r() * .16, z, z + .1, .02, z > 1.3 ? TON(UST_D, 1.18) : TON(UST_D, .8)); }
      // kesik duvarlar: alçak bir iz, kapının yerinde boşluk
      for (const [a, b, c, d] of [[W.x0 - .22, W.y0 - .22, W.x0, AY + .25], [W.x0 - .22, W.y0 - .22, KAPI[0] - .1, W.y0], [KAPI[1] + .1, W.y0 - .22, AX + .25, W.y0]]) { m.box(a, b, -.3, c, d, .3, TON(ALT_D, .5), { top: TEPE }); S.boxes.push([a, b, -1, c, d, 1]); }
      m.id = 13; { const [a, b] = KAPI, y = W.y0, K = rgb(104, 58, 34); m.box(a - .1, y - .2, 0, a, y, 2.3, TON(K, .8)); m.box(b, y - .2, 0, b + .1, y, 2.3, TON(K, .8)); m.box(a - .1, y - .2, 2.2, b + .1, y, 2.32, TON(K, .8)); m.id = 14; m.box(a, y - .14, 0, b, y - .06, 2.2, K); m.id = 0; const Q = duzOn(m, y - .14); for (const [z0, z1] of [[.25, .95], [1.15, 1.95]]) Q(a + .16, b - .16, z0, z1, .02, TON(K, .82)); Q(a + .08, a + .2, 1, 1.12, .05, rgb(190, 184, 170)); }
      // pencereler: beyaz çerçeve, üstte sabit cam, altta iki kanat. Camda kar, bahçe duvarı, demir parmaklık
      for (const [k, [a, b]] of CAM.entries()) {
        const [z0, z1] = CZ, zo = 1.98, o = (a + b) / 2, KR = rgb(226, 228, 232);
        F(a - .1, b + .1, z0 - .1, z1 + .1, .03, PVC); F(a, b, z0, z1, .05, KR, .9);
        F(a, b, zo + .14, zo + .3, .06, rgb(150, 148, 150), .7); for (let x = a + .1; x < b; x += .3) F(x, x + .1, zo + .3, z1 - .12, .06, rgb(120, 124, 134), .6); if (k) { F(a + .9, b - .1, zo + .28, zo + .42, .07, rgb(66, 108, 160), .6); } F(a, b, z0 + .42, z0 + .74, .06, rgb(172, 160, 146), .7);
        for (const z of [zo - .02]) F(a, b, z, z + .14, .09, PVC, .06); F(a - .02, a + .1, z0, z1, .09, PVC, .06); F(b - .1, b + .02, z0, z1, .09, PVC, .06); F(a, b, z0 - .02, z0 + .1, .09, PVC, .06); F(a, b, z1 - .08, z1 + .04, .09, PVC, .06); F(o - .1, o + .08, z0, zo, .09, PVC, .06); F(o + .14, o + .2, z0 + .4, z0 + .62, .12, rgb(120, 116, 110));
        m.id = 20 + k; m.box(a - .2, AY - .26, z0 - .16, b + .2, AY, z0 - .08, rgb(224, 218, 206), { emis: .1 }); m.id = 0; for (const [q, c] of [[.3, [170, 96, 48]], [.5, [60, 100, 80]], [1.5, [190, 170, 120]]]) m.box(a + q, AY - .18, z0 - .08, a + q + .1, AY - .08, z0 + .12, rgb(...c));
        m.id = 22 + k; m.box(a - .1, AY - .2, .16, b + .1, AY - .06, .74, rgb(190, 182, 166)); m.id = 0; for (let x = a - .04; x < b; x += .24) duzOn(m, AY - .2)(x, x + .1, .2, .7, .01, rgb(146, 138, 122)); // petek
        m.id = 24 + k; for (let i = 0; i < 3; i++) m.box(b + .12 + i * .15, AY - .16 - (i & 1) * .06, .3, b + .27 + i * .15, AY - .04, 3, TON(PERDE, i & 1 ? 1.25 : .9)); m.id = 0; F(a - .2, b + .66, 2.94, 3.08, .1, rgb(70, 62, 56));
      }
      // arka uçta askı ve montlar, yanında kırmızı pano
      F(-5.5, -3.5, 1.72, 1.98, .05, rgb(138, 78, 44)); [[60, 70, 92], [184, 32, 78], [196, 186, 172], [66, 74, 58], [44, 48, 62], [92, 78, 66], [196, 132, 146], [226, 156, 38], [50, 58, 74], [176, 28, 72]].forEach((c, i) => { const x = -5.42 + i * .19, C = rgb(...c), al = .62 + (i * 7 % 5) * .07; m.box(x, AY - .3 + (i & 1) * .08, al, x + .2, AY - .05, 1.72, C); m.box(x + .03, AY - .34 + (i & 1) * .08, al + .1, x + .1, AY - .29 + (i & 1) * .08, 1.56, TON(C, 1.25)); m.box(x + .07, AY - .14, 1.84, x + .13, AY - .06, 1.92, rgb(200, 200, 204)); });
      { const [a, b, z0, z1] = [-3.3, -1.62, 1.42, 2.62]; F(a - .1, b + .1, z0 - .1, z1 + .1, .04, rgb(112, 70, 42)); F(a, b, z0, z1, .06, rgb(118, 26, 40)); for (const [x, z, w, h, c] of [[.08, .66, .3, .42, [206, 200, 190]], [.44, .7, .26, .36, [70, 140, 170]], [.44, .7, .14, .2, [222, 150, 60]], [.78, .74, .26, .32, [206, 120, 84]], [1.16, .5, .36, .4, [212, 206, 198]], [.06, .12, .34, .36, [120, 170, 200]], [.1, .16, .14, .2, [90, 150, 80]], [.5, .1, .3, .42, [206, 200, 190]]]) F(a + x, a + x + w, z0 + z, z0 + z + h, .08, rgb(...c)); for (const [x, z, c] of [[.9, .5, [60, 90, 180]], [.9, .2, [230, 230, 226]], [1.06, .34, [70, 150, 90]], [1.2, .14, [230, 230, 226]], [1.36, .26, [226, 190, 60]]]) F(a + x, a + x + .13, z0 + z, z0 + z + .12, .09, rgb(...c)); }
      // iki pencere arası: sararmış kâğıt, yeşil kitap afişi, yaprak resmi
      F(1.02, 1.36, 1.55, 2.55, .03, rgb(178, 146, 78)); F(1.44, 1.66, 2.05, 2.55, .04, rgb(58, 104, 62)); F(1.48, 1.62, 2.2, 2.34, .05, rgb(120, 176, 200)); F(1.42, 1.66, 1.56, 1.88, .04, KAGIT); F(1.5, 1.6, 1.64, 1.78, .05, rgb(120, 118, 114));

      // ---- tahta duvarı (y azaldıkça sağa gider) ----
      const { T1, TN, TZ } = TAH; m.id = 30; m.box(AX - .07, TN, TZ[0], AX, T1, TZ[1], rgb(150, 148, 148)); m.id = 0; G(TN + .08, T1 - .08, TZ[0] + .07, TZ[1] - .07, .08, rgb(196, 188, 180)); G(TN + .5, TN + .62, .93, 1.01, .16, rgb(196, 180, 40)); m.box(AX - .16, TN + .1, .92, AX - .05, T1 - .1, .97, rgb(150, 148, 148));
      G(1.12, 1.3, TZ[0] + .1, TZ[1] - .1, .085, rgb(222, 214, 202)); // tahtanın üstündeki pencere parıltısı
      // üstünde renkli kartlar; ortada bayrak, Atatürk ve Gençliğe Hitabe çerçevesi
      const kart = (y, c) => { G(y - .36, y, 2.74, 3.1, .04, rgb(...c)); G(y - .27, y - .09, 2.84, 3.02, .05, TON(rgb(...c), 1.5)); }; [[214, 112, 40], [226, 138, 40], [186, 44, 36], [220, 134, 140]].forEach((c, i) => kart(1.98 - i * .4, c)); [[36, 124, 56], [168, 200, 140], [44, 140, 190]].forEach((c, i) => kart(-1.42 - i * .42, c));
      m.id = 32; m.box(AX - .06, -1.3, 2.74, AX, .3, 3.42, rgb(96, 90, 84)); m.id = 0; G(-.2, .22, 2.8, 3.36, .08, KAGIT); G(-.12, .16, 3.14, 3.34, .09, rgb(190, 26, 34)); G(-.02, .06, 3.2, 3.28, .1, rgb(236, 230, 224)); G(-.76, -.26, 2.8, 3.36, .08, rgb(120, 44, 38)); G(-.62, -.4, 2.8, 3.14, .09, rgb(34, 32, 40)); G(-.58, -.44, 3.12, 3.28, .1, rgb(206, 166, 136)); G(-1.24, -.82, 2.8, 3.36, .08, KAGIT); G(-1.24, -.82, 3.16, 3.36, .09, rgb(70, 140, 190)); for (const [a, b] of [[-.16, .18], [-1.2, -.86]]) for (const z of [2.84, 2.96, 3.06]) G(a, b, z, z + .05, .1, rgb(150, 146, 140));
      // pembe afiş, ders programı, dört renkli resim
      G(2.1, 2.52, 2.26, 2.72, .04, rgb(190, 34, 92)); for (const [z, w] of [[2.58, .28], [2.46, .2], [2.34, .3]]) G(2.46 - w, 2.46, z, z + .06, .05, rgb(230, 190, 200));
      G(2.08, 2.52, 1.28, 2.16, .04, rgb(206, 200, 180)); [[[214, 130, 40], [50, 140, 140], [150, 180, 60]], [[60, 60, 66], [50, 140, 140], [150, 180, 60]], [[214, 130, 40], [70, 150, 150], [206, 110, 110]]].forEach((q, j) => q.forEach((c, i) => G(2.35 - i * .13, 2.48 - i * .13, 1.86 - j * .26, 2.08 - j * .26, .05, rgb(...c))));
      [[0, 0, [186, 44, 36]], [1, 0, [60, 140, 70]], [0, 1, [48, 80, 160]], [1, 1, [214, 130, 40]]].forEach(([i, j, c]) => G(2.76 - i * .17, 2.93 - i * .17, 1.32 + j * .2, 1.5 + j * .2, .05, rgb(...c)));
      // harita: denizler, yeşil kıyı, kahverengi doğu; ipinden asılı
      { const a = -2.86, w = 1.06, z0 = 1.62, H = .92, P = (u0, u1, v0, v1, c, k = .06) => G(a - u1 * w, a - u0 * w, z0 + v0 * H, z0 + v1 * H, k, rgb(...c)); P(-.05, 1.05, -.06, 1.06, [206, 200, 188], .04); P(0, 1, 0, 1, [82, 150, 190]); P(.08, 1, .2, .8, [178, 150, 92], .065); P(.02, .3, .32, .84, [128, 150, 84], .07); P(.55, 1, .3, .7, [168, 104, 62], .07); P(.6, 1, 0, .22, [150, 160, 96], .07); P(.4, .52, .03, .13, [178, 160, 96], .07); m.beam([AX - .04, a - w * .5, z0 + H + .5], [AX - .04, a - .2, z0 + H], .02, .02, rgb(150, 110, 60)); m.beam([AX - .04, a - w * .5, z0 + H + .5], [AX - .04, a - w + .2, z0 + H], .02, .02, rgb(150, 110, 60)); }
      G(-2.62, -2.1, .52, .68, .04, rgb(214, 208, 196)); for (const y of [-2.54, -2.36, -2.2]) G(y - .03, y + .05, .57, .63, .05, rgb(70, 66, 62)); // prizler
      // köşede koyu kitaplık
      m.id = 34; m.box(4.66, 3, 0, AX, 3.94, 2.3, rgb(58, 46, 44)); m.id = 0; const K = duzYan(m, 4.66), kr = rng(5); for (const [z, h] of [[.16, .36], [.62, .36], [1.08, .34], [1.52, .3]]) { K(3.05, 3.9, z - .04, z + .4, .01, rgb(22, 18, 20)); for (let y = 3.08; y < 3.8; y += .125) if (kr() < .86) K(y, y + .11, z, z + h * (.7 + kr() * .3), .03, rgb(...[[190, 184, 170], [60, 110, 160], [170, 50, 46], [206, 170, 70], [70, 130, 90], [210, 204, 190], [130, 90, 60]][(kr() * 7) | 0])); } { const c = [[214, 60, 50], [240, 180, 50], [60, 130, 190], [90, 170, 90]]; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) K(3.42 + i * .16, 3.58 + i * .16, 1.86 + j * .11, 1.97 + j * .11, .05, rgb(...c[(i + j * 3 + (i * j)) % 4])); }
      m.box(4.68, 3.2, 2.3, 4.96, 3.5, 2.62, rgb(150, 110, 76)); m.box(4.68, 3.62, 2.3, 4.94, 3.86, 2.5, rgb(200, 196, 186)); m.box(4.7, 3.58, 2.3, 4.8, 3.66, 2.86, rgb(180, 40, 40)); S.boxes.push([4.6, 3, -1, AX, 4, 2.3]);

      // öğretmen masası: çizgili örtü yere kadar, üstünde mavi dosya, kırmızı kitap, kalemlik; arkasında siyah sandalye
      m.at(3.5, 2.35, 0, 0, t => { const O = rgb(160, 142, 112), Y = rgb(116, 64, 56); t.id = 36; t.box(-.4, -.78, .1, .4, .78, .78, O, { top: rgb(172, 156, 128) }); t.id = 0; const A = duzYan(t, -.4), B = duzOn(t, -.78); for (const [z, w, c] of [[.2, .08, Y], [.36, .06, rgb(148, 128, 96)], [.48, .1, Y], [.66, .06, rgb(148, 128, 96)]]) { A(-.78, .78, z, z + w, .01, c); B(-.4, .4, z, z + w, .01, c); } for (const y of [-.5, .3]) t.box(-.4, y, .78, .4, y + .1, .785, TON(O, .84)); t.box(-.26, -.12, .78, .06, .26, .82, rgb(40, 92, 150)); t.box(-.2, -.6, .78, .1, -.26, .82, rgb(160, 40, 44)); t.box(-.1, -.56, .82, .06, -.34, .84, KAGIT); t.box(-.16, .5, .78, 0, .64, .94, rgb(220, 214, 204)); for (const [y, c] of [[.5, [200, 50, 40]], [.56, [50, 90, 170]], [.62, [220, 180, 60]]]) t.box(-.1, y, .94, -.05, y + .05, 1.08, rgb(...c)); t.box(.1, .5, .78, .2, .6, .96, rgb(36, 32, 34)); });
      m.at(4.35, 2.2, 0, PI, t => { t.id = 37; t.box(-.24, -.26, .42, .26, .26, .52, DEMIR); t.box(-.32, -.26, .52, -.22, .26, 1.02, DEMIR); t.id = 0; t.box(-.04, -.04, 0, .04, .04, .42, DEMIR); }); S.boxes.push([3.05, 1.5, -1, 3.95, 3.2, .9], [4.05, 1.9, -1, 4.6, 2.5, 1]);

      OKUL_EV.kur(S); // malzeme odası, öğretmen odası, koridor, bahçe ve yol
      // yer karosu: her karo kendi tonunda, arası derz
      { const kr2 = rng(31), q = .5; for (let x = W.x0; x < AX - .01; x += q) for (let y = W.y0; y < AY - .01; y += q) { const n = NO.n(x * .8, y * .8 + 9), c = 118 + (n - .5) * 22 + kr2() * 9, e = .035; m.quad([x + e, y + e, .012], [Math.min(AX, x + q - e), y + e, .012], [Math.min(AX, x + q - e), y + q - e, .012], [x + e, y + q - e, .012], rgb(c, c * .87, c * .74), { n: [0, 0, 1], mat: MAT.GOLGESIZ }); } }
      // sıralar: ahşap tabla, önünde yükselen tahta, arkasında oturağı; siyah demir ayak
      SIRA.forEach(([x, y], i) => m.at(x, y, 0, 0, t => {
        const q = rng(i * 19 + 3), w = .64, C = TON(AHS, .94 + q() * .14); t.box(-.26, -w, .64, .28, w, .7, C, { top: TON(AHS2, .95 + q() * .12) }); levha(t, .3, -w, w, .3, .8, TON(C, .9)); t.box(-.8, -w, .32, -.44, w, .39, C, { top: TON(AHS2, .8) }); levha(t, -.9, -w, w, .5, .78, TON(C, 1.05)); t.id = 0;
        for (const s of [-1, 1]) { const b = s * (w - .06); t.box(-.2, b - .03, 0, -.14, b + .03, .64, DEMIR); t.box(.2, b - .03, 0, .26, b + .03, .64, DEMIR); t.box(-.9, b - .03, 0, -.84, b + .03, .72, DEMIR); t.box(-.86, b - .03, .06, .24, b + .03, .12, DEMIR); }
        for (const s of [-1, 1]) { const k = s * .32 + (q() - .5) * .1; t.box(-.2, k - .14, .7, .06, k + .14, .72, KAGIT); if (q() < .5) t.box(-.12, k - .06, .72, 0, k + .08, .73, rgb(150, 150, 156)); if (q() < .6) t.box(.12, k - .1, .7, .2, k + .1, .75, rgb(...[[214, 60, 110], [60, 130, 180], [226, 180, 60], [196, 60, 50], [90, 160, 110]][(q() * 5) | 0])); }
        if (q() < .5) { const s = q() < .5 ? -1 : 1, c = rgb(...[[40, 40, 48], [36, 44, 70], [110, 34, 44]][(q() * 3) | 0]); t.box(-.86, s * .76 - .1, 0, -.56, s * .76 + .14, .42, c); t.box(-.9, s * .76 - .04, .08, -.86, s * .76 + .1, .28, TON(c, 1.4)); }
        S.boxes.push([x - .92, y - w, -1, x + .33, y + w, .9]);
      }));
      m.at(-3.7, 2.24, 0, 0, t => { const B = rgb(64, 160, 176), M = rgb(122, 66, 130); t.yumru(-.17, -.17, .7, .11, .17, 1.14, B); t.box(-.2, -.12, .74, -.15, .12, .92, M); t.box(-.12, -.08, 1.12, .04, .08, 1.18, TON(B, .7)); }); // turkuaz mor çanta
    },
    oyuncu: () => ({ x: 3.4, y: -3, h: PI }), kurD(g, D) { D.ben.gizli = 1; }, olay() { },
    kam: () => [-.3, .2, 1],
    sesler(g, S) { const F = oyun(); if (F && F.sesler) F.sesler(g, S); },
    ciz(g, m, soft, L) {
      const t = g.t;
      // ışık: iki pencereden içeri düşen kar aydınlığı, camın önünde süzülen ince huzme
      for (const [a, b] of CAM) {
        const x = (a + b) / 2; L.push({ p: [x, AY + 1.5, 3.5], d: V.norm([.04, -1, -.62]), o: .6, i: .86, c: [.66, .64, .60], r: 11.5, near: 1.6 }, { p: [x, AY - .9, 1.9], c: [.17, .165, .16], r: 3.6, near: 1 });
        for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) { const u = i / 8, q = lerp(a + .2, b - .2, j / 3); soft.push(q + u * .1, AY - .15 - u * 3.3, lerp(2.2, .75, u), .95, .9, .8, .045 * (1 - u * .8), Math.round((.7 + u * .7) * g.R.ppm) | 1, 2, 0); }
      }
      // dışarının kapalı gök aydınlığı: ışıklar çatı hizasından öteye bakar, içeri girmez
      L.push({ p: [3, AY + 1, 15], d: V.norm([.12, .55, -.83]), o: .6, i: .88, c: [.25, .275, .33], r: 38, near: 3 }, { p: [14, AY + 2, 17], d: V.norm([.2, .62, -.76]), o: .6, i: .88, c: [.21, .23, .285], r: 40, near: 3 });
      // sınıf dışındaki odaların lambası sönük: yalnız pencerelerinden vuran kış ışığı ve onun sekmesi. Pencerelerin çoğu kadrajın dışında kalan duvardadır
      const cam = (p, d, k, r, c) => L.push({ p, d: V.norm(d), cam: k, r, c }), K1 = [.74, .76, .79], K2 = [.42, .44, .48], KT = [.84, .87, .92];
      cam([7.52, AY, 1.86], [.55, -.75, -.4], [1, .68, .92, 6, 1], 8, [.62, .62, .60]); // malzeme odası: jaluzi dilimleri
      cam([-11.7, AY, 1.95], [.28, -.87, -.33], [1, .8, .85, 2, 2], 12, K1); cam([-9.3, AY, 1.95], [.28, -.87, -.36], [1, .8, .85, 2, 2], 12, K1); // öğretmen odası
      cam([-19.4, -8.3, 1.95], [.95, .06, -.2], [0, 1.5, .9, 3, 2], 16, K2); // koridorun ucundaki pencere
      cam([-17.3, -20.8, 2.1], [.32, .88, -.13], [1, .9, .95, 2, 2], 14, KT); cam([-13.9, -20.8, 2.1], [.32, .88, -.13], [1, .9, .95, 2, 2], 14, KT); // kütüphane
      cam([-6, -17.4, 2.3], [.12, .9, -.16], [1, .8, .8, 2, 2], 9, K2); // yandaki oda
      L.push({ p: [7.7, AY - .6, 2.1], c: [.225, .225, .214], r: 4.6, near: .8 }, { p: [9.6, 1.2, 3.4], c: [.075, .075, .075], r: 5, near: 1 }, { p: [12.9, 2.6, 2.6], c: [.060, .064, .071], r: 3.4, near: .8 }, { p: [-8.8, -.4, 2.6], c: [.098, .101, .109], r: 6, near: 1 }, { p: [-10, -8.2, 2.6], c: [.068, .071, .083], r: 8, near: 1 }, { p: [-12, -16.2, 2.6], c: [.098, .101, .112], r: 7, near: 1 }, { p: [-5.4, -15.4, 3], c: [.045, .048, .054], r: 4.6, near: 1 });
      OKUL_EV.kopekler(m, t); const F = oyun(); if (F) return F.ciz(g, m, soft, L); nokta(m, BASLIK); nokta(m, KACIS); nokta(m, UFUK);
      // öğretmen: tahtaya yazar, sınıfa döner
      const e = t % 46, yaz = e < 24, w = Math.min(1, Math.max(0, e < 24 ? e / 1.2 : (e - 24) / 1.2)), don = w * w * (3 - 2 * w), h = yaz ? PI * (1 - don) : PI * don, kal = Math.sin(t * 5.2) * .5 + Math.sin(t * 8.7) * .5, sat = (e % 6) / 6;
      hoca(m, 4.3, -1.15, h, { el: yaz && w >= 1 ? [[.46, -.2 - sat * .22 + kal * .02, .84 + kal * .04, .22, -.46, .52], [.04, .33, .04]] : [[.3, -.16 + Math.sin(t * 1.3) * .05, .3 + Math.sin(t * 1.9) * .05, .02, -.44, .24], [.04, .33, .04]], bak: yaz ? .06 : Math.sin(t * .5) * .35, egil: .03 });
      // öğrenciler: kimi yazar, kimi dinler, biri parmak kaldırır
      for (const K of OGR) {
        const T = t + K.n, per = 8 + K.n * .17, s = Math.floor(T / per), u = (T % per) / per, H = NOH(s, K.i * 7 + 2), H0 = NOH(s - 1, K.i * 7 + 2), k = Math.min(1, u * per / .9), kk = k * k * (3 - 2 * k), yazar = q => q < .56 ? 1 : 0, y = lerp(yazar(H0), yazar(H), kk), bakis = q => q < .56 ? (q - .28) * .3 : (q - .78) * 2.4;
        const sag = [lerp(.34, .42, y), -.14 + (y > .5 ? Math.sin(T * 6) * .025 : 0), lerp(.36, .4, y), .06, -.42, .3], sol = H > .86 && y < .5 ? [.3, .1, .56, .2, .34, .3] : [.36, .2, .37, .04, .42, .28];
        ogrenci(m, K, 0, 0, { el: [sag, sol], bak: lerp(bakis(H0), bakis(H), kk) + Math.sin(T * .6) * .05, egil: lerp(.04, .15, y) });
      }
    }
  });
  YAYA.okul = { OGR, SIRA, hoca, ogrenci, TAH, EK, yazi, duz, kalem, nokta, BASLIK, KACIS, UFUK };
}
