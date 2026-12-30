// Göl kıyısında kamp: ıssız orman açıklığı. Akşamüstü küçük minibüsle gelinir, ertesi sabaha kadar her iş oynanır (işler motor/kamp-is.js, eşyalar motor/kamp-esya.js).
{
  const OT = [[56, 62, 40], [66, 74, 46], [76, 85, 51], [87, 95, 57], [100, 105, 66]], IGNE = [[62, 48, 38], [74, 58, 44], [86, 68, 51], [98, 79, 58], [110, 90, 66]], TOP = [[80, 74, 54], [90, 82, 60], [100, 92, 67], [110, 101, 74], [122, 112, 84]], CAKIL = [[92, 88, 80], [106, 101, 91], [120, 114, 102], [134, 127, 113], [148, 140, 124]], DIP = [[52, 56, 50], [60, 64, 56], [68, 71, 61], [77, 79, 66], [86, 87, 72]];
  const n1 = (a, b) => NO.n(a, b), kiyiV = u => -8.6 + (n1(u * .11 + 4, 2) - .5) * 5.4 + (n1(u * .34, 9) - .5) * 1.6 + smooth(7, 30, u) * 17 - smooth(-9, -34, u) * 9, uz = (u, v) => (v - kiyiV(u)) * (1 - .34 * smooth(7, 16, u) * (1 - smooth(26, 34, u)));
  const acik = (u, v) => Math.hypot((u + 1) / 1.12, v - 3.4); // açıklığın ortasına uzaklık
  const ISK = [9.6, -6.2]; // küçük iskelenin kökü (u, v)
  const G = { ...YVS, roof: -1, vig: .34 }, SN_ = V.norm, anlar = [ // saat, ışık
    [16.2, { sun: [-.70, .42, .56], sunC: [.86, .70, .47], sky: [.45, .47, .54], gnd: [.31, .30, .26], lamp: .1, amb: .85, doy: 1.02, gok: [.55, .58, .58], suA: [.08, .18, .22], suB: [.21, .31, .27], sis: [.50, .48, .43, .34], sisA: [28, 78, -99, -98] }],
    [18.5, { sun: [-.84, .46, .30], sunC: [.96, .50, .28], sky: [.42, .39, .50], gnd: [.29, .26, .29], lamp: .5, amb: .62, doy: 1.05, gok: [.76, .47, .38], suA: [.07, .12, .22], suB: [.21, .22, .26], sis: [.38, .28, .30, .5], sisA: [24, 70, -99, -98] }],
    [19.6, { sun: [-.80, .44, .36], sunC: [.17, .12, .18], sky: [.29, .30, .44], gnd: [.18, .18, .25], lamp: .92, amb: .42, doy: 1, gok: [.34, .27, .38], suA: [.04, .07, .14], suB: [.11, .13, .19], sis: [.12, .11, .18, .8], sisA: [20, 62, -99, -98] }],
    [21.2, { sun: [-.42, .30, .85], sunC: [.10, .13, .21], sky: [.185, .22, .335], gnd: [.11, .127, .178], lamp: 1, amb: .32, doy: .98, gok: [.10, .13, .22], suA: [.025, .05, .10], suB: [.06, .09, .135], sis: [.045, .06, .10, .92], sisA: [18, 56, -99, -98] }],
    [28.3, { sun: [-.30, .22, .90], sunC: [.09, .12, .20], sky: [.185, .22, .335], gnd: [.11, .127, .178], lamp: 1, amb: .32, doy: .98, gok: [.10, .13, .22], suA: [.025, .05, .10], suB: [.06, .09, .135], sis: [.05, .065, .10, .92], sisA: [16, 54, -99, -98] }],
    [29.6, { sun: [.40, -.40, .60], sunC: [.06, .07, .10], sky: [.33, .37, .50], gnd: [.20, .22, .28], lamp: .82, amb: .5, doy: .86, gok: [.40, .42, .52], suA: [.08, .13, .19], suB: [.18, .23, .28], sis: [.30, .33, .41, .86], sisA: [4, 50, -99, -98] }],
    [30.8, { sun: [.52, -.72, .30], sunC: [.84, .53, .34], sky: [.45, .46, .56], gnd: [.30, .28, .29], lamp: .3, amb: .74, doy: .98, gok: [.70, .57, .51], suA: [.09, .17, .23], suB: [.24, .29, .29], sis: [.52, .45, .43, .62], sisA: [10, 58, -99, -98] }],
    [33, { sun: [.34, -.60, .62], sunC: [.80, .73, .60], sky: [.47, .51, .59], gnd: [.32, .32, .29], lamp: .06, amb: .9, doy: 1.03, gok: [.54, .62, .68], suA: [.09, .22, .28], suB: [.24, .35, .31], sis: [.54, .57, .60, .34], sisA: [26, 76, -99, -98] }],
    [37, { sun: [-.24, -.20, .90], sunC: [.82, .75, .60], sky: [.48, .51, .58], gnd: [.33, .32, .29], lamp: .05, amb: .92, doy: 1.04, gok: [.52, .61, .67], suA: [.09, .22, .28], suB: [.24, .35, .31], sis: [.54, .56, .58, .3], sisA: [28, 80, -99, -98] }],
    [40.2, null]]; anlar[9][1] = anlar[0][1];
  const karis = (a, b, f) => Array.isArray(a) ? a.map((q, i) => lerp(q, b[i], f)) : lerp(a, b, f);
  // Saatin ışığı: iki an arası yumuşak geçiş. Yazılan nesne g.ortam'daki nesnenin kendisidir
  const isik = (h, e) => { h = ((h - 16.2) % 24 + 24) % 24 + 16.2; let i = 0; while (i < anlar.length - 2 && h > anlar[i + 1][0]) i++; const A = anlar[i], B = anlar[i + 1], f = smooth(0, 1, (h - A[0]) / (B[0] - A[0])); for (const k in A[1]) e[k] = karis(A[1][k], B[1][k], f); e.sun = SN_(e.sun); return e; };
  const KAMP = {
    yogun: 2, yaprak: .62, zoom: 1, baslik: 'Göl kıyısında kamp', ipucu: 'Issız bir göl kıyısı. Yarın sabaha kadar burası senin.', mode: 'kamp', sinir: [-33, 33, -33, 33], kamS: [-21, 21, -21, 21], sigara: 0, soguk: 0, buz: 0, sertYol: 0, toz: rgb(120, 104, 84), esinti: .22, kamHiz: 2.2, su: 0, yari: 1.5, banket: .4, sev: 6,
    vakit: { kamp: { ad: 'Kamp', e: isik(16.6, { ...G }) } }, isik,
    yol: [[-74, 13, 3.6], [-56, 17, 3], [-42, 14, 2.4], [-31, 5, 1.9], [-22, 1.6, 1.4], [-14, 3.4, 1.15], [-9.6, 7, 1.05], [-5.4, 11.2, 1.05]],
    kiyi: uz, ISK, acik,
    ham(u, v) { const a = uz(u, v), c = acik(u, v); return a < 0 ? Math.max(-3.4, a * .36 - .06) : Math.min(.95, a * .34) + .1 * n1(u * .3, v * .3) * smooth(1, 4, a) + smooth(13, 44, c) * (sirt(u * .045, v * .045) * 7 + 1.6) * smooth(3, 16, a) + smooth(15, 26, c) * n1(u * .16, v * .16) * .8 * smooth(2, 6, a); },
    yer(u, v, x, y, d, s, g) {
      const z = groundH(x, y), a = uz(u, v); if (z < .02) return firca(DIP, u, v, g, .3, .8).map(c => c * lerp(1, .55, smooth(0, -1.6, z))); if (z < .42 + n1(u * .6, v * .6) * .3) return firca(CAKIL, u, v, g, .5, 1.1).map(c => c * (z < .1 ? .68 : .92));
      const q = Math.abs(d), c = acik(u, v), k = n1(u * .7, v * .7 + 8); if (q < 1.9) { const iz = Math.abs(q - .72) < .3 + k * .12; if (iz) return firca(TOP, u, v, g, .3, .9).map(e => e * .94); if (q < 1.5 && k > .3) return firca(OT, u, v, g, .3, .9); if (q < 1.5) return firca(TOP, u, v, g); }
      const or = smooth(9, 16, c + (k - .5) * 7), t = n1(u * .13 + 3, v * .13 + 60); if (n1(u * .22, v * .22 + 77) + (k - .5) * .22 + (g - .5) * .06 > .76 - or * .1 && c < 13) return firca(TOP, u, v, g, .3, .9).map(e => e * .9); return firca(or > .35 + t * .5 ? IGNE : OT, u, v, g, .22, .6);
    },
    kur(S) {
      const r = rng(23), m = S.m; S.dallar = []; S.kesilir = []; S.mantar = []; S.bogurtlen = [];
      const dolu = (x, y, q) => S.posts.some(p => Math.hypot(p.x - x, p.y - y) < q), kes = (f, u, v, h, sd, o) => { const a0 = m.a.length, l0 = S.leaves.length, [x, y] = XY(u, v); S.agac(f, u, v, h, sd, o); S.kesilir.push({ x, y, h, a: [a0, m.a.length], l: [l0, S.leaves.length], post: S.posts[S.posts.length - 1] }); };
      // kesilebilir ince ağaçlar: açıklığın kenarında, birbirinden ayrı
      for (const [u, v, h, t] of [[-13.4, -3.2, 5.4, 0], [-11.2, 12.8, 6, 1], [6.8, 11.8, 5.6, 0], [12.6, 9.4, 5.2, 1], [-15.6, 6.6, 5, 2], [1.4, 16.2, 5.8, 1], [-17.4, -7.4, 5.4, 0], [-4.4, 18.6, 5.2, 2], [10.4, 16.8, 5.8, 0], [-19.4, 13.2, 5.6, 1]]) kes(t === 2 ? ciplak : t ? kavak : saricam, u, v, h, 700 + Math.round(u * 7 + v), { r: .22, renk: t === 1 ? [rgb(104, 118, 58), rgb(126, 132, 62), rgb(84, 100, 50)] : undefined });
      for (const [u, v] of [[-9.8, -3.6], [-7.2, -5.2]]) S.agac(saricam, u, v, 8, 40 + (u | 0), { r: .3 }); // hamak ağaçları
      for (let i = 0, n = 0; i < 5200 && n < 210; i++) { const u = r() * 150 - 75, v = r() * 130 - 50, [x, y] = XY(u, v), a = uz(u, v), c = acik(u, v); if (Math.max(Math.abs(x), Math.abs(y)) > 61.5 || a < 3.4 || c < 13.4 + n1(u * .2, v * .2) * 4 || !S.bos(x, y, 2.1) || dolu(x, y, c < 26 ? 3.3 : 2.4) || n1(u * .06 + 5, v * .06) < .3 - smooth(18, 34, c) * .3) continue; n++; const k = r(), uzak = c > 30; S.agac(k < .62 ? saricam : k < (uzak ? .9 : .78) ? ladin : k < .93 ? mese : kavak, u, v, k < .62 ? 7.4 + r() * 3.2 : k < .9 ? 6.4 + r() * 3 : 6 + r() * 2, 900 + i, { r: .32 }); }
      for (let i = 0; i < 1500; i++) { const u = r() * 90 - 45, v = r() * 80 - 28, [x, y] = XY(u, v); if (Math.max(Math.abs(x), Math.abs(y)) > 60) continue; const z = groundH(x, y), a = uz(u, v), c = acik(u, v), q = r(); if (a > -2.4 && a < 1.2 && q < .22) S.kaya(u, v, .12 + q * q * 9 * r(), i, rgb(118, 114, 106), .7); else if (a > 3 && c > 11.4 && q > .86 && S.bos(x, y, .8)) S.cali(['bodur', 'surunen', 'geven', 'cal'][i & 3], u, v, .55 + r() * .4, i); }
      for (const [u, v, R] of [[5.6, -7, .8], [6.6, -7.7, .55], [4.7, -8, .42], [-15, -11.5, .9], [-13.6, -12.6, .6], [13.8, -1.6, .8], [15, -.6, .5], [-20, 4.6, 1], [3.4, 13.4, .7]]) S.kaya(u, v, R, 31 + Math.round(u * 3), rgb(124, 120, 112), .9);
      for (let i = 0; i < 3400; i++) { const u = r() * 100 - 50, v = r() * 90 - 60, a = uz(u, v), [x, y] = XY(u, v); if (Math.max(Math.abs(x), Math.abs(y)) > 62 || a > .3 || a < -1.9 || n1(u * .16 + 9, v * .16) < .57 || Math.hypot(u - ISK[0], v - ISK[1] + 2) < 3.4) continue; const z = Math.max(groundH(x, y), 0); for (let k = 0; k < 4; k++) leaf(S.leaves, [x + r() * .3, y + r() * .3, z + .12 + k * .3], [0, 0, 1], TON(k === 3 ? rgb(120, 92, 58) : rgb(86, 96, 54), .6 + k * .13), k === 3 ? 2 : 1, 8, .2 + k * .12); } // saz
      for (let i = 0; i < 26; i++) { const u = r() * 8 + 14, v = -r() * 12 - 4, a = uz(u, v), [x, y] = XY(u, v); if (a < -1 && a > -6) m.halka([[.015, x, y, .16 + r() * .1, .15 + r() * .08], [.03, x, y, .14, .13]], TON(rgb(70, 98, 58), .85 + r() * .3), { mat: MAT.GOLGESIZ }); }
      S.ot(9500, (u, v, d, q, x, y) => { const a = uz(u, v), c = acik(u, v); return d > 1.5 && a > 1.6 && (c < 10 ? q() < .38 : q() < .7) && [c > 14 && q() < .5 ? rgb(104, 86, 54) : q() < .22 ? rgb(122, 118, 68) : rgb(80, 92, 50), q() < .06 ? 2 : 1]; });
      for (let i = 0; i < 90; i++) { const u = r() * 34 - 18, v = r() * 26 - 6, [x, y] = XY(u, v); if (uz(u, v) < 2 || !S.bos(x, y, .5)) continue; leaf(S.leaves, [x, y, groundH(x, y) + .16], [0, 0, 1], [rgb(196, 178, 96), rgb(178, 164, 188), rgb(206, 198, 180)][i % 3], 2, 8, .3); }
      // küçük ahşap iskele ve bağlı kayık
      const [ix, iy] = XY(...ISK), A = KB.ahsap; m.at(ix, iy, 0, -Math.PI / 2, t => { for (let k = 0; k < 13; k++) { t.id = 0; t.box(k * .42 - .6, -.62, .5, k * .42 - .22, .62, .58, TON(A, .82 + r() * .3)); } for (const x of [-.4, 1.6, 3.2, 4.7]) for (const y of [-.58, .58]) t.beam([x, y, -2.4], [x, y, .92], .07, .06, TON(A, .6)); }); S.isk = [ix - .62, iy - 4.86, ix + .62, iy + .6];
      // devrilmiş kuru ağaç: kıyıda oturulacak gövde
      { const [x, y] = XY(-3.4, -5.6), z = groundH(x, y); m.id = 3; m.at(x, y, z, -.5, t => { const C = rgb(112, 98, 84); t.beam([-1.9, 0, .22], [1.8, .12, .26], .24, .15, C); t.beam([1.1, .1, .3], [1.9, .7, .8], .07, .04, C); t.beam([.4, .1, .3], [.7, -.7, .34], .06, .03, C); t.id = 0; t.box(-1.94, -.18, .06, -1.89, .18, .4, KB.ic); }); S.boxes.push([x - 1.5, y - .5, z - 1, x + 1.5, y + .7, z + .45]); S.yatik = [x, y, z]; }
      // yerdeki dallar, mantar, böğürtlen
      for (let i = 0; i < 900 && S.dallar.length < 34; i++) { const u = r() * 44 - 25, v = r() * 34 - 9, [x, y] = XY(u, v), c = acik(u, v); if (uz(u, v) < 1.5 || c < 6 || !S.bos(x, y, .7) || S.dallar.some(d => Math.hypot(d[0] - x, d[1] - y) < 1.9)) continue; S.dallar.push([x, y, r() * 6.28, .5 + r() * .4, i]); }
      for (let i = 0; i < 900 && S.mantar.length < 9; i++) { const u = r() * 46 - 26, v = r() * 30 - 4, [x, y] = XY(u, v), c = acik(u, v); if (uz(u, v) < 4 || c < 12 || !S.bos(x, y, .5) || !dolu(x, y, 1.9) || S.mantar.some(d => Math.hypot(d[0] - x, d[1] - y) < 4)) continue; S.mantar.push([x, y]); }
      for (const [u, v] of [[8.2, 6.8], [-14.6, 1.2], [5, 15.2], [-8.4, 16]]) { const [x, y] = XY(u, v); S.cali('bodur', u, v, 1.25, 60 + (u | 0)); S.bogurtlen.push([x, y]); S.posts.push({ x, y, r: .55, h: groundH(x, y) + .9 }); }
    },
    ust(x, y) { const k = SN.sahne && SN.sahne.isk; return k && x > k[0] && x < k[2] && y > k[1] && y < k[3] ? .58 : -99; }
  };
  window.KAMP_T = KAMP;
}
