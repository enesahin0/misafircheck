// Film olayı "ders": hoca tahtaya yazar, sınıf uğuldar, tebeşir cama gider, sınıf donar, hoca konuşur. O sessizlikte dışarıdan bir Toros geçer.
// Zaman dışarıdan verilen sesin saniyesidir; kelime başları sesten okundu. Her şey yalnız g.t'ye bakar: aynı an her zaman aynı karedir.
{
  const PI = Math.PI, O = YAYA.okul, { OGR, TAH, kalem, nokta, yazi, EK, duz } = O, AY = 4, yum = q => { q = clamp(q, 0, 1); return q * q * (3 - 2 * q); }, ara = (a, b, t) => yum((t - a) / (b - a)), tepe = (a, b, g, t) => ara(a, a + g, t) * (1 - ara(b, b + g, t));
  // Anahtarlar arasında yumuşak geçiş: [[saniye, ...değerler]]
  const iz = (K, t) => { if (t <= K[0][0]) return K[0].slice(1); for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const a = K[i - 1], b = K[i], u = yum((t - a[0]) / (b[0] - a[0])); return a.slice(1).map((v, j) => lerp(v, b[j + 1], u)); } return K[K.length - 1].slice(1); };

  // ---- tahta: ne zaman ne yazılır. [başlar, biter, noktalar] ----
  const UF = O.UFUK, N0 = UF.filter(p => p[0] < 12).length, N1 = N0 + Math.round((UF.length - N0) * .46); // film başlarken "Ufu" yazılmış
  const cizgi = (...L) => L.map(([x, y]) => [x, y, -1e-9]), NOT1 = cizgi([49, 11], [49, 12], [49, 13], [49, 14], [50, 11], [51, 12], [50, 13], [51, 14], [52, 13], [52, 14], [53, 14], [54, 13], [54, 14]), NOT2 = cizgi([48, 17], [48, 18], [48, 19], [49, 17], [50, 18], [51, 18], [51, 19], [52, 18]);
  const YAZ = [[-1, -.5, O.BASLIK], [-1, -.5, O.KACIS], [-1, -.5, UF.slice(0, N0)], [.15, 2.75, UF.slice(N0, N1)], [4.7, 7.7, UF.slice(N1)], [8.8, 9.3, cizgi([45, 10], [46, 11], [46, 12], [47, 13])], [9.7, 10.3, cizgi([42, 18], [43, 18], [44, 17], [45, 16], [46, 15], [47, 14])], [11.7, 13.4, NOT1], [13.9, 15.5, NOT2]];
  const uc = t => { let son = null; for (const [a, b, P] of YAZ) { if (t < a) { const q = kalem(P[0]); if (!son) return q; const u = yum((t - son[0]) / Math.max(.2, a - son[0])); return [lerp(son[1][0], q[0], u), lerp(son[1][1], q[1], u)]; } if (t < b) { const f = (t - a) / (b - a) * P.length, i = Math.min(P.length - 1, f | 0), A = kalem(P[i]), B = kalem(P[Math.min(P.length - 1, i + 1)]), u = f - i; return [lerp(A[0], B[0], u), lerp(A[1], B[1], u)]; } son = [b, kalem(P[P.length - 1])]; } return son[1]; };

  // ---- hoca ----
  const DUR = [.06, -.37, .04, -.06, -.42, .3], DUL = [.06, .37, .04, -.06, .42, .3], hiza = (t, P) => [t, ...P];
  // yer (x, y): tahta boyunca yaza yaza adım adım gelir, 9. saniyede sağ köşededir. Konuşurken orta ön sıranın önüne yürür
  const YER = [[0, 4.42, 1.24], [.5, 4.42, 1.22], [1.5, 4.42, .72], [1.9, 4.42, .66], [2.8, 4.42, .24], [4.6, 4.42, .22], [5.4, 4.42, -.1], [6, 4.42, -.16], [7.3, 4.42, -.82], [7.8, 4.42, -.88], [9.1, 4.42, -1.56], [10.2, 4.42, -1.62], [11.6, 4.42, -1.78], [13.3, 4.42, -2.12], [14, 4.42, -1.76], [15.6, 4.42, -1.98], [15.78, 4.42, -1.98], [15.95, 4.4, -1.98], [16.06, 4.36, -1.96], [16.18, 4.28, -1.86], [16.34, 4.22, -1.82], [16.6, 4.2, -1.84], [26.3, 4.2, -1.84], [30, 2.98, -.06], [42.6, 2.98, -.06], [43.4, 2.88, .04], [46.2, 2.88, .04], [47.2, 2.94, -.14], [51.4, 2.94, -.14], [53, 3, -.06], [59.9, 3, -.06], [62.8, 4.2, .62]];
  // yön: 0 tahtaya, PI/2 pencereye, PI sınıfa
  const YON = [[0, 0], [15.6, 0], [15.78, .06], [15.95, .75], [16.06, 1.35], [16.18, 1.95], [16.34, 2.3], [16.55, 3.02], [17, PI], [26.1, PI], [26.9, 2.42], [28.7, 2.5], [29.9, PI + .06], [42.6, PI + .06], [43.4, PI - .14], [46.2, PI - .14], [47.2, PI + .16], [51.4, PI + .16], [53, PI], [59.8, PI], [60.9, .75], [62.6, .6]];
  const EGIL = [[0, .03], [13.4, .03], [13.9, .1], [15.6, .1], [15.9, 0], [16.05, -.1], [16.2, .3], [16.34, .26], [16.6, .1], [17.3, .03], [25.8, .03], [26.2, .09], [28.9, .05], [31.6, .04], [32, .11], [33, .05], [40.4, .05], [41, .1], [42.8, .12], [43.4, .19], [46.4, .18], [47.4, .15], [51, .13], [53, .04], [54.6, .05], [55.4, .11], [58.6, .08], [59.6, .04], [62.5, .07]];
  // baş: artı kendi solu (tahtanın sağı), eksi pencere yanı
  const BAK = [[0, -.12], [2.7, -.1], [3.1, .5], [4.1, .46], [4.7, -.1], [10.3, -.12], [10.6, .3], [11.4, .26], [11.9, -.1], [15.7, -.1], [15.9, .5], [16.1, .4], [16.4, .3], [16.6, .1], [18.4, .14], [20.4, .12], [21.4, .26], [22.8, .16], [25.8, .12], [26.8, .42], [28.6, .36], [29.8, .2], [34.5, .22], [35, -.42], [36.8, -.36], [37.6, .3], [38.2, .46], [41, .44], [41.8, .1], [42.7, .1], [43.3, -.46], [46.3, -.42], [47.2, .4], [51.2, .4], [51.8, -.36], [52.8, -.3], [53.6, .28], [55.6, .26], [56, -.26], [57, -.2], [57.6, .3], [59.6, .2], [60.4, -.2], [61.4, .1], [62.5, .04]];
  const SAG = [[15.55, .42, -.26, .5, .16, -.5, .3], [15.76, .26, -.32, .4, .02, -.5, .34], [15.9, -.06, -.6, .66, -.1, -.54, .5], [16, -.3, -.42, 1.12, -.26, -.58, .74], [16.07, -.16, -.34, 1.3, -.2, -.52, .86], [16.13, .44, -.2, 1.06, .2, -.42, .84], [16.21, .56, .02, .46, .3, -.28, .56], [16.32, .34, .1, .12, .2, -.26, .34], [16.6, .1, -.42, .05, -.04, -.45, .3], [17.2, ...DUR],
    [25.8, ...DUR], [26.15, .54, -.24, .62, .22, -.46, .4], [26.6, .5, -.24, .56, .2, -.46, .38], [26.95, .18, -.3, .92, .2, -.56, .6], [27.45, .18, -.3, .9, .2, -.56, .6], [27.95, .46, -.28, .5, .18, -.48, .36], [28.6, .44, -.26, .3, .16, -.46, .28], [29.3, ...DUR], [29.9, ...DUR], [30.2, .44, -.34, .5, .14, -.5, .34], [30.6, .46, -.34, .34, .14, -.48, .28], [31.2, ...DUR], [34.6, ...DUR], [35, .36, -.44, .44, .08, -.52, .3], [35.4, .4, -.36, .38, .1, -.5, .28], [35.8, .36, -.48, .46, .08, -.54, .3], [36.6, .38, -.4, .34, .1, -.5, .28], [37.4, ...DUR],
    [40.6, ...DUR], [41.4, .46, -.36, .52, .16, -.5, .34], [41.8, .46, -.34, .36, .16, -.48, .28], [42.3, .48, -.22, .5, .18, -.46, .34], [42.8, .48, -.24, .32, .18, -.46, .26], [43.2, .5, -.3, .54, .2, -.48, .36], [43.6, .5, -.28, .28, .18, -.46, .24], [44.2, .36, -.54, .5, .1, -.56, .32], [45.1, .34, -.52, .42, .08, -.54, .3], [45.7, .3, -.46, .34, .06, -.52, .28], [46.2, .26, -.74, .66, .1, -.56, .46], [46.9, .24, -.7, .58, .08, -.54, .42], [47.8, ...DUR], [48.9, ...DUR], [49.4, .3, -.54, .4, .06, -.52, .28], [50, .28, -.5, .34, .06, -.5, .26], [51.4, .28, -.48, .32, .06, -.5, .26], [51.8, .3, -.58, .46, .06, -.54, .3], [52.4, .24, -.52, .3, .02, -.5, .26], [53.2, ...DUR], [54.8, ...DUR], [55.5, .44, -.28, .5, .16, -.48, .34], [56.1, .46, -.24, .26, .18, -.46, .24], [56.5, .46, -.24, .34, .18, -.46, .26], [56.9, .42, -.26, .24, .16, -.46, .24], [57.5, .48, -.22, .7, .22, -.46, .46], [57.9, .46, -.2, .5, .2, -.46, .36], [58.5, .42, -.24, .42, .16, -.46, .32], [59.4, ...DUR]];
  const SOL = [[0, .1, .33, .06, -.06, .44, .3], [13.4, .1, .33, .06, -.06, .44, .3], [13.9, .28, .16, .3, .06, .44, .26], [15.7, .28, .16, .3, .06, .44, .26], [15.92, .24, .44, .26, .06, .46, .34], [16.05, .56, .34, .48, .26, .44, .4], [16.16, .42, .26, .62, .22, .46, .42], [17.2, ...DUL], [40.9, ...DUL], [43.9, ...DUL], [44.3, .32, .5, .42, .08, .54, .3], [45.2, .3, .46, .34, .06, .52, .28], [46, ...DUL], [48.9, ...DUL], [49.4, .3, .54, .4, .06, .52, .28], [50, .28, .5, .34, .06, .5, .26], [51.4, .28, .48, .32, .06, .5, .26], [51.8, .3, .58, .46, .06, .54, .3], [52.4, .24, .52, .3, .02, .5, .26], [53.2, ...DUL]];
  // kelime başları: her kelimede baş ve gövde küçücük vurur
  const KEL = [2.94, 3.66, 4.22, 4.68, 10.54, 11.18, 25.9, 26.42, 26.74, 26.9, 27.5, 27.92, 28.26, 28.64, 30, 30.22, 30.42, 31.84, 32.48, 34.72, 35.36, 35.66, 35.94, 36.22, 36.5, 37.74, 38.38, 40.7, 41.34, 42.18, 42.6, 43.08, 43.76, 44.06, 44.94, 45.86, 46.5, 46.7, 47.78, 48.26, 49.08, 49.72, 50.64, 51.28, 51.64, 51.96, 52.06, 54.76, 55.4, 55.54, 55.88, 56.12, 56.52, 57.06, 57.3, 57.52, 57.92, 58.16, 60.7, 61.4, 62.1];
  const vur = t => { let v = 0; for (const k of KEL) { const u = t - k; if (u > 0 && u < .34) v = Math.max(v, Math.sin(u / .34 * PI)); } return v; };
  const yol = t => { let s = 0; const n = 60, a = Math.max(0, t - 6); let p = iz(YER, a); for (let i = 1; i <= n; i++) { const q = iz(YER, a + (t - a) * i / n); s += Math.hypot(q[0] - p[0], q[1] - p[1]); p = q; } return s; };
  function hoca(m, t) {
    const [x, y] = iz(YER, t), [h] = iz(YON, t), q = iz(YER, t + .05), p = iz(YER, t - .05), hiz = Math.hypot(q[0] - p[0], q[1] - p[1]) / .1, v = vur(t), nefes = Math.sin(t * 1.7) * .006, faz = yol(t) * 5.4, yuru = Math.min(1, hiz * 1.6), e = iz(EGIL, t)[0] + v * .03 + nefes, titre = YAZ.reduce((v, [a, b]) => Math.max(v, tepe(a - .1, b, .15, t)), 0);
    let el = iz(SAG, t); if (t < 15.76) { // el kalemin ucunda
      const [hy, hz] = uc(t), dy = Math.sin(t * 17) * .012 * titre, dz = Math.sin(t * 23 + 1) * .014 * titre, lx = 4.86 - x - e * .4, ly = hy - y + dy, lz = hz - .74 + dz - .03, k = ara(15.5, 15.76, t), Y = [lx, ly, lz, lx * .4, Math.min(-.46, ly - .16), Math.max(.24, lz - .34)]; el = el.map((w, i) => lerp(Y[i], w, k)); }
    const sol = iz(SOL, t); if (t > 18.8) for (const w of [el, sol]) w[2] += v * .03 * clamp((w[2] - .2) * 6, 0, 1);
    O.hoca(m, x, y, h, { el: [el, sol], bak: iz(BAK, t)[0] + Math.sin(t * .9) * .015, egil: e, adim: Math.sin(faz) * yuru * .8, faz: yuru > .05 ? faz : undefined, gen: yuru });
    if (t < 16.1) m.at(x, y, 0, h, w => { const [a, b, c] = el, X = a + e * .4; w.box(X + .03, b - .025, .74 + c + .0, X + .13, b + .025, .74 + c + .05, rgb(236, 232, 222)); }); // parmak ucunda tebeşir
    return [x, y];
  }

  // ---- tebeşir: elden çıkar, camda patlar, kırıkları denizliğe ve yere düşer ----
  const T0 = 16.1, T1 = 16.27, CAMDA = [2.42, AY - .12, 1.92], ELDE = [4.1, -1.44, 1.92], BEYAZ = rgb(240, 236, 226);
  const KIRIK = [[-.5, -1.5, 1.2, 0], [.35, -2.1, .8, 0], [.1, -.9, 1.5, 0], [-.2, -2.7, .3, 0]].map(([vx, vy, vz]) => { let z = CAMDA[2], w = vz, t = 0; const N = [[0, ...CAMDA]]; let x = CAMDA[0], y = CAMDA[1], X = vx, Y = vy; for (let i = 0; i < 100; i++) { w -= 9.8 / 60; x += X / 60; y += Y / 60; z += w / 60; t += 1 / 60; if (z < .03) { z = .03; w = w < -1 ? -w * .28 : 0; X *= .5; Y *= .5; if (!w) X = Y = 0; } N.push([t, x, y, z]); } return N; });
  function tebesir(m, soft, t, ppm) {
    if (t < T0) return; if (t < T1) { for (let i = 0; i < 4; i++) { const u = (t - T0) / (T1 - T0) - i * .05; if (u < 0) continue; const p = ELDE.map((a, k) => lerp(a, CAMDA[k], u)); p[2] += Math.sin(u * PI) * .16; const r = .062 - i * .011; m.box(p[0] - r, p[1] - r, p[2] - r, p[0] + r, p[1] + r, p[2] + r, BEYAZ, { emis: .5 - i * .1, mat: MAT.GOLGESIZ }); } return; }
    const u = t - T1; for (const N of KIRIK) { const [, x, y, z] = N[Math.min(N.length - 1, Math.round(u * 60))]; m.box(x - .035, y - .035, z - .03, x + .035, y + .035, z + .03, BEYAZ, { mat: MAT.GOLGESIZ }); }
    if (u < .9) for (let i = 0; i < 7; i++) { const a = i * 2.4, r = .05 + yum(u / .7) * (.1 + (i % 3) * .06); soft.push(CAMDA[0] + Math.cos(a) * r, CAMDA[1] - .05 - u * .16, CAMDA[2] + Math.sin(a) * r - u * u * .3, .62, .6, .58, .5 * (1 - u / .9), Math.round((.1 + u * .16) * ppm) | 1, 2, 0); }
    m.box(CAMDA[0] - .05, AY - .1, CAMDA[2] - .05, CAMDA[0] + .05, AY - .095, CAMDA[2] + .04, rgb(150, 146, 140), { mat: MAT.GOLGESIZ }); // camda kalan iz
  }

  // ---- sınıf ----
  const CIFT = [[2, 3], [7, 8], [13, 14], [19, 20], [4, 5]], ES = {}; CIFT.forEach(([a, b], i) => { ES[a] = [b, i, 0]; ES[b] = [a, i, 1]; });
  const UTAN = { 8: [17.7, 25.6], 3: [17.3, 21], 13: [18, 24.2], 20: [17.5, 27], 4: [18.2, 23], 16: [17.9, 22.4], 10: [44, 49.5], 21: [46.5, 53.4], 6: [49.4, 55], 12: [36.2, 40.4], 15: [38.8, 45], 2: [50.8, 56] }; // başını öne eğenler
  const CENE = { 14: [17.1, 39], 11: [18.6, 31], 9: [33.6, 57.8], 18: [42, 58] }, PENC = { 1: [20.6, 22.2], 5: [21.3, 23.1], 6: [22.4, 23.6] }; // eli çenesinde olanlar; Toros'un sesine bakanlar
  function sinif(m, t, HP) {
    for (const K of OGR) {
      const i = K.i, r = k => NOH(i * 13 + k, 7), s = K.y > O.SIRA[OGR_S[i]][1] ? 1 : -1, C = ES[i], irk = T1 + .05 + r(1) * .14, u = t - irk, don = ara(irk, irk + .3 + r(2) * .35, t), geri = ara(58.5 + r(3) * 1.7, 59.4 + r(3) * 1.7, t), T = t + K.n;
      const sus = Math.max(tepe(3.2 + r(4) * .5, 5.4 + r(5) * 1.4, .4, t), tepe(10.9 + r(4) * .4, 12.4 + r(5) * 1.2, .4, t)); // "konuşma" deyince kısa süre susarlar
      let kon = C ? (1 - sus * .92) * (1 - (i === 8 ? ara(17, 17.6, t) : don)) : 0, yaz = (1 - don) * (C ? sus * .7 : 1) + geri; yaz = Math.min(1, yaz);
      // yazan: baş önde, kalem oynar; arada tahtaya bakıp geri döner
      const per = 3.4 + r(6) * 2.6, f = (T % per) / per, kal = yaz * tepe(.0, .72, .1, f), tah = yaz * (1 - tepe(.0, .72, .1, f));
      let sag = [lerp(.34, .42, kal), -.14 + kal * Math.sin(T * 9) * .02 + kal * (f - .4) * .1, lerp(.36, .4, kal), .06, -.42, .3], sol = [.36, .2, .37, .04, .42, .28], egil = .03 + kal * .2, bak = -s * .04 * kal + tah * clamp(Math.atan2(-.6 - K.y, 4.9 - K.x), -.6, .6);
      let govde = 0; if (C && kon > 0) { // yanındakiyle konuşur: sıra ikisi arasında gidip gelir
        const [, no, yan] = C, q = t * .42 + no * 1.7, soz = Math.sin(q * PI + yan * PI + Math.sin(q * 2.1) * .8), k = yum(soz * 1.6 + .5), bakE = -s * (.95 - .3 * tepe(.55, .8, .12, (T * .19) % 1)), el = k * (.5 + .5 * Math.sin(T * 3.1) * Math.sin(T * 1.3));
        bak = lerp(bak, bakE, kon); egil = lerp(egil, .05 + (1 - k) * .05 + k * .035 * Math.sin(T * 5), kon); govde = -s * .42 * kon; const G = [.36 + el * .08, -.16 + Math.sin(T * 4.1) * .1 * k, .4 + el * .4, .1, -.46, .32 + el * .1]; sag = sag.map((v, j) => lerp(v, G[j], kon)); sol = sol.map((v, j) => lerp(v, [.34, .16, .37, .04, .4, .28][j], kon)); }
      // irkilme, cama bakış, sonra hocaya dönüş
      const hopla = u > 0 && u < .3 ? Math.sin(u / .3 * PI) : 0, hocaB = clamp(Math.atan2(HP[1] - K.y, HP[0] - K.x) + (r(7) - .5) * .1, -.95, .95), camB = clamp(Math.atan2(CAMDA[1] - K.y, CAMDA[0] - K.x), -.2, 1.05), cam = r(8) < .62 ? tepe(irk + .02, irk + .55 + r(9) * .5, .18, t) : 0, dik = don * (1 - geri);
      bak = lerp(bak, hocaB, dik * (kon > .5 ? 0 : 1)); bak = lerp(bak, camB, cam * (1 - kon * .5)); egil = egil * (1 - dik) - dik * .01 - hopla * .12;
      const ut = UTAN[i] ? tepe(UTAN[i][0], UTAN[i][1], .8, t) * dik : 0; egil += ut * .22; bak = lerp(bak, -s * .06, ut * .85); const pn = PENC[i] ? tepe(PENC[i][0], PENC[i][1], .45, t) : 0; bak = lerp(bak, .85, pn);
      const cn = CENE[i] ? tepe(CENE[i][0], CENE[i][1], .7, t) * (1 - geri) : 0; if (cn) { const Q = [.24, .06, .62, .34, .3, .3]; sol = sol.map((v, j) => lerp(v, Q[j], cn)); egil += cn * .05; }
      if (dik > 0) { const Q = r(10) < .5 ? [.36, -.06, .37, .06, -.4, .28] : [.3, -.2, .36, .04, -.42, .26]; sag = sag.map((v, j) => lerp(v, Q[j], dik * (1 - kon))); } // eller sırada durur
      for (const a of [32.35, 48.45]) if (r(a | 0) < .45) egil += .09 * Math.max(0, Math.sin((t - a - r(11) * .3) * 7)) * tepe(a + r(11) * .3, a + .8 + r(11) * .3, .1, t); // hafifçe baş sallarlar
      const kip = (r(12) - .5) * .12 * Math.sin(t * (.18 + r(13) * .14) + r(14) * 6) * dik; O.ogrenci(m, K, hopla * .08, govde + bak * .28 * dik, { el: [sag, sol], bak: bak + kip + Math.sin(T * .6) * .015, egil: egil + Math.sin(T * 1.5) * .004 });
    }
  }
  const OGR_S = OGR.map(K => { let b = 0, d = 9; O.SIRA.forEach(([x, y], i) => { const q = Math.hypot(x - .56 - K.x, y - K.y); if (q < d) { d = q; b = i; } }); return b; });

  // ---- Toros: fotoğraftaki açık mavi araba. Burun +x. Kesit kesit gövde, üstüne cam ve nikel ----
  const MAVI = rgb(120, 143, 168), KOYU = rgb(26, 30, 38), NIKEL = rgb(196, 200, 206), LAST = rgb(24, 24, 28), JANT = rgb(176, 180, 186), ARKA = rgb(48, 62, 80);
  // [x, omuz yüksekliği, orta yükseklik, yarı en]
  const KES = [[-2.17, .74, .76, .7], [-2.1, .8, .83, .76], [-1.7, .86, .9, .8], [-1.3, .91, .96, .81], [-.7, .91, .95, .82], [.1, .9, .94, .82], [.78, .88, .94, .82], [1.3, .85, .9, .81], [1.8, .8, .85, .79], [2.08, .75, .8, .76], [2.17, .7, .74, .73]];
  function toros(m, don, yayla) {
    const q = (a, b, c, d, C, o) => m.quad(a, b, c, d, C, o), P = ([x, zo, zt, w]) => [[x, -w * .93, .27], [x, -w, .46], [x, -w * 1.01, .64], [x, -w * .97, zo - .03], [x, -w * .8, zt - .01], [x, 0, zt + .02], [x, w * .8, zt - .01], [x, w * .97, zo - .03], [x, w * 1.01, .64], [x, w, .46], [x, w * .93, .27]]; const n0 = m.a.length;
    m.id = 140; for (let i = 1; i < KES.length; i++) { const A = P(KES[i - 1]), B = P(KES[i]); for (let j = 1; j < A.length; j++) q(A[j - 1], B[j - 1], B[j], A[j], j === 1 || j === 10 ? TON(MAVI, .72) : MAVI); }
    for (const [k, y] of [[KES[0], -1], [KES[10], 1]]) { const A = P(k), c = [k[0], 0, .5]; for (let j = 1; j < A.length; j++) q(c, A[j - 1], A[j], c, MAVI, { n: [y, 0, 0] }); }
    // üst gövde: dik ön direk, arkaya uzayan tavan, yatık arka cam
    const X = (z, k) => lerp([[-1.52, .86], [-1.52, .86]][0][k], [-.82, .16][k], z), Y = z => lerp(.755, .6, z), Z = z => lerp(.9, 1.38, z), V3 = (x, y, z) => [x, y, z];
    for (const s of [-1, 1]) { const a = V3(X(0, 0), s * Y(0), Z(0)), b = V3(X(0, 1), s * Y(0), Z(0)), c = V3(X(1, 1), s * Y(1), Z(1)), d = V3(X(1, 0), s * Y(1), Z(1)); s < 0 ? q(a, b, c, d, MAVI) : q(b, a, d, c, MAVI); }
    q(V3(X(0, 1), -Y(0), Z(0)), V3(X(0, 1), Y(0), Z(0)), V3(X(1, 1), Y(1), Z(1)), V3(X(1, 1), -Y(1), Z(1)), MAVI); q(V3(X(0, 0), Y(0), Z(0)), V3(X(0, 0), -Y(0), Z(0)), V3(X(1, 0), -Y(1), Z(1)), V3(X(1, 0), Y(1), Z(1)), MAVI);
    const TV = [[-.86, .56, 1.385], [-.6, .52, 1.43], [-.1, .52, 1.43], [.16, .56, 1.385]]; for (let i = 1; i < 4; i++) { const [a, b, c] = TV[i - 1], [d, e, f] = TV[i]; q([a, -b, c], [d, -e, f], [d, e, f], [a, b, c], TON(MAVI, 1.08)); } for (const s of [-1, 1]) for (let i = 1; i < 4; i++) { const [a, , c] = TV[i - 1], [d, , f] = TV[i], A = [a, s * .52, c], B = [d, s * .52, f], C = [d, s * .605, 1.375], D = [a, s * .605, 1.375]; s < 0 ? q(D, C, B, A, MAVI) : q(A, B, C, D, MAVI); }
    // camlar, gövdenin hemen dışında
    m.id = 0; const G = { mat: MAT.GOLGESIZ }, yn = (s, x0, x1, x2, x3, z0, z1, c, e = .012) => { const a = [x0, s * (Y(z0) + e), Z(z0)], b = [x1, s * (Y(z0) + e), Z(z0)], C = [x2, s * (Y(z1) + e), Z(z1)], d = [x3, s * (Y(z1) + e), Z(z1)]; s < 0 ? q(a, b, C, d, c) : q(b, a, d, C, c); };
    for (const s of [-1, 1]) { yn(s, -.12, .7, .16, -.12, .12, .9, ARKA); yn(s, -.98, -.2, -.2, -.72, .12, .9, ARKA); yn(s, .1, .34, .12, -.08, .12, .9, TON(ARKA, 1.5), .016); yn(s, -.7, -.5, -.42, -.58, .12, .9, TON(ARKA, 1.4), .016); yn(s, -1.28, -1.14, -1.08, -1.18, .22, .4, KOYU); }
    const on = (z0, z1, w0, w1, c, e = .012) => q([X(z0, 1) + e, -w0, Z(z0)], [X(z0, 1) + e, w0, Z(z0)], [X(z1, 1) + e, w1, Z(z1)], [X(z1, 1) + e, -w1, Z(z1)], c), ar = (z0, z1, w0, w1, c, e = .012) => q([X(z0, 0) - e, w0, Z(z0)], [X(z0, 0) - e, -w0, Z(z0)], [X(z1, 0) - e, -w1, Z(z1)], [X(z1, 0) - e, w1, Z(z1)], c);
    on(.02, .96, .7, .57, NIKEL); on(.08, .9, .66, .54, ARKA, .02); on(.3, .82, .14, .1, TON(ARKA, 1.55), .026); on(.2, .66, .5, .5, TON(ARKA, .7), .024); ar(.08, .92, .66, .52, ARKA, .02);
    q([X(.12, 1) + .03, .2, Z(.12)], [X(.12, 1) + .03, .5, Z(.12)], [X(.6, 1) + .03, .46, Z(.6)], [X(.6, 1) + .03, .24, Z(.6)], rgb(30, 32, 40)); // sürücünün karaltısı
    // ön yüz: siyah ızgara, nikel çerçeve, köşeli farlar, parlak tampon, koyu plaka
    const bx = (x, a, b, z0, z1, c, o) => q([x, a, z0], [x, b, z0], [x, b, z1], [x, a, z1], c, { n: [1, 0, 0], ...o }); bx(2.182, -.7, .7, .5, .7, NIKEL); bx(2.188, -.42, .42, .53, .67, KOYU); for (const z of [.565, .62]) bx(2.192, -.4, .4, z, z + .018, rgb(62, 66, 74)); for (const s of [-1, 1]) { bx(2.188, Math.min(s * .46, s * .67), Math.max(s * .46, s * .67), .53, .67, rgb(226, 230, 232), { emis: .22 }); bx(2.192, Math.min(s * .5, s * .58), Math.max(s * .5, s * .58), .57, .64, rgb(250, 250, 244), { emis: .35 }); }
    m.id = 141; m.box(2.14, -.78, .35, 2.28, .78, .45, NIKEL, { top: rgb(226, 230, 234) }); for (const s of [-1, 1]) { m.box(1.78, s * .8 - .035, .35, 2.2, s * .8 + .035, .45, NIKEL); m.box(-2.2, s * .8 - .035, .37, -1.82, s * .8 + .035, .47, NIKEL); } m.box(-2.28, -.78, .37, -2.14, .78, .47, NIKEL); m.id = 0; for (const s of [-1, 1]) bx(2.292, s * .36 - .06, s * .36 + .06, .35, .47, KOYU); bx(2.294, -.2, .2, .25, .36, rgb(30, 30, 34)); for (let i = 0; i < 4; i++) bx(2.298, -.15 + i * .085, -.1 + i * .085, .28, .33, rgb(206, 206, 200)); m.box(1.9, -.7, .22, 2.16, .7, .35, TON(MAVI, .5));
    for (const s of [-1, 1]) { const u = (a, b, z0, z1, c) => { const x = -2.192, A = Math.min(s * a, s * b), B = Math.max(s * a, s * b); q([x, B, z0], [x, A, z0], [x, A, z1], [x, B, z1], c, { n: [-1, 0, 0] }); }; u(.42, .68, .54, .68, rgb(170, 36, 30)); }
    // yan: boydan koyu çizgi, nikel eşik, kapı araları, kollar
    for (const s of [-1, 1]) {
      const y = s * .842, yb = (a, b, z0, z1, c, e = 0) => { const Q = y + s * e; s < 0 ? q([a, Q, z0], [b, Q, z0], [b, Q, z1], [a, Q, z1], c, { n: [0, -1, 0] }) : q([b, Q, z0], [a, Q, z0], [a, Q, z1], [b, Q, z1], c, { n: [0, 1, 0] }); };
      yb(-1.96, 1.92, .64, .705, TON(MAVI, .46)); yb(-.66, .92, .27, .335, NIKEL); for (const [x, z0, z1] of [[.82, .34, .88], [-.16, .34, .88], [-.92, .6, .88]]) yb(x, x + .03, z0, z1, TON(MAVI, .55)); for (const x of [-.02, -.8]) yb(x, x + .12, .76, .8, NIKEL, .01);
      // tekerler: çamurluk boşluğu, lastik, dönen jant
      for (const x of [1.38, -1.06]) { const daire = (r, e, c, z = .3, N = 14, faz = 0) => { const Q = y + s * e, p = i => { const a = faz + i / N * 2 * PI; return [x + Math.cos(a) * r, Q, z + Math.sin(a) * r]; }; for (let i = 0; i < N; i++) { const a = p(i), b = p(i + 1), o = [x, Q, z]; s < 0 ? q(o, a, b, o, c, { n: [0, -1, 0] }) : q(o, b, a, o, c, { n: [0, 1, 0] }); } }; daire(.37, .004, rgb(16, 17, 22), .33); m.id = 142; daire(.3, .02, LAST); m.id = 0; daire(.19, .03, JANT); daire(.06, .045, KOYU, .3, 8); for (let k = 0; k < 4; k++) { const a = don + k * PI / 2, X0 = x + Math.cos(a) * .13, Z0 = .3 + Math.sin(a) * .13, Q = y + s * .045; const h = .034; s < 0 ? q([X0 - h, Q, Z0 - h], [X0 + h, Q, Z0 - h], [X0 + h, Q, Z0 + h], [X0 - h, Q, Z0 + h], KOYU, { n: [0, -1, 0] }) : q([X0 + h, Q, Z0 - h], [X0 - h, Q, Z0 - h], [X0 - h, Q, Z0 + h], [X0 + h, Q, Z0 + h], KOYU, { n: [0, 1, 0] }); }
        m.beam([x, s * .56, .3], [x, s * .84, .3], .2, .2, LAST); } }
    m.box(-1.9, -.6, .2, 1.9, .6, .3, rgb(24, 25, 30)); m.beam([.7, -.7, .92], [.5, -.72, 1.75], .012, .01, KOYU, G); m.beam([.78, -.82, .96], [.74, -.94, 1], .03, .035, NIKEL); // alt, anten, ayna
    return n0;
  }
  // Köy yolunda ağır ağır gelir: sağ üstten girer, sol alttan çıkar. Tekerler karda açılmış izin üstünde
  const TS = 18.7, HZ = 5, X0 = 27.4, arabaX = t => X0 - HZ * (t - TS);
  function araba(m, soft, t, ppm) {
    const x = arabaX(t); if (x > 28 || x < -2) return; const y = OKUL_EV.yolOrta(x), yn = OKUL_EV.yolOrta(x - .5) - OKUL_EV.yolOrta(x + .5), h = Math.atan2(yn, -1), S = [t * 9.3, t * 6.1], z = Math.sin(S[0]) * .009 + Math.sin(S[1] + 1) * .012, yat = Math.sin(t * 5.2) * .008 + Math.sin(t * 8.9 + 2) * .005, bur = Math.sin(t * 4.3 + 1) * .007;
    for (const a of [-1.6, -.8, 0, .8, 1.6]) for (const b of [-.5, .1]) soft.push(x + a, y + b - .2, .05, .10, .10, .14, .34, Math.round(1.1 * ppm) | 1, 2, 0); // altındaki gölge
    m.at(x, y, .02, h, w => { const n = toros(w, -(X0 - x) / .3); const T = w.T, c = T[3], s = T[4]; for (let i = n; i < w.a.length; i += STRIDE) { const dx = w.a[i] - T[0], dy = w.a[i + 1] - T[1], a = dx * c + dy * s, b = -dx * s + dy * c, dz = w.a[i + 2]; if (dz > .34 || Math.abs(b) < .55) w.a[i + 2] += z + a * bur + b * yat; } }); // gövde yaylanır, teker yolda kalır
    for (let i = 0; i < 7; i++) { const T = t - i * .17 - (t % .17), yas = t - T; if (yas < 0 || yas > 1.15) continue; const ax = arabaX(T) + 2.35, k = NOH(Math.round(T / .17), 5); soft.push(ax + yas * .5 + k * .1, OKUL_EV.yolOrta(ax) + .45 + (k - .5) * .16, .28 + yas * .42, .74, .76, .82, .3 * (1 - yas / 1.15), Math.round((.12 + yas * .34) * ppm) | 1, 2, 0); } // egzoz buharı
  }

  FILM.OLAY.ders = {
    sahne: 'okul', ad: 'Perspektif dersi', not: '0 tahtaya yazar, 9 köşeye varır, 16 tebeşiri atar, 17 kıpırdamadan bakar, 19 geçen Toros, 26 sıraların önüne yürüyüp konuşur, 58 sınıf yeniden yazar',
    kur() { },
    ciz(g, m, soft, L) {
      const t = g.t; for (const [a, b, P] of YAZ) nokta(m, P, t >= b ? P.length : t < a ? 0 : Math.ceil((t - a) / (b - a) * P.length)); const HP = hoca(m, t); L.push({ p: [HP[0] - 1.5, HP[1] - 1.1, 2], c: [.23, .21, .18], r: 2.9, near: .9 }); // yüzü okunsun diye çok kısık dolgu
      sinif(m, t, HP); tebesir(m, soft, t, g.R.ppm); araba(m, soft, t, g.R.ppm);
    },
    // Tek ses Toros'un: çok alçaktan gelir, sessizliğin ortasında en yüksek yerine varır, söner. Konuşma başlamadan biter
    sesler(g, S) { const t = g.t, u = clamp((t - 17.9) / 7.4, 0, 1), v = Math.sin(u * PI) ** 2, pan = lerp(.6, -.6, u); if (v < .002) return; S.don('toros', 'motor_benzin', .1 * v, { pan, hiz: .9 - .05 * u, boga: 900 + 900 * v }); S.don('toros_yol', 'yol_toprak', .035 * v, { pan, hiz: .72, boga: 1400 }); }
  };
}
