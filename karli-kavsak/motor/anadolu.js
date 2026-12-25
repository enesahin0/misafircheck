// Anadolu kütüphanesi: insan, hayvan, çeşme, balon, peri bacası (yapılar mimari.js içinde). 1 piksel = 20 cm.
// Üreticiler yerel koordinatta çizer; m.at(x, y, z, açı, t => ...) ile yerleştirilir.
const TEN = rgb(212, 166, 134), AHSAP = rgb(92, 66, 48);
// İnsan: dirsekten bükülen kollar, kalçadan açılan bacaklar, ayrı dönen baş. Öne bakış +x.
// o: ust, alt, bas, kasket, yazma, etek, yuk (baş üstü) | adim (-1..1), kos (0..1), kol (0 sarkık, 1 havada), otur
// yaşam modülünün verdikleri: el [[sağ], [sol]] (kalçaya göre el x,y,z ve isteğe bağlı dirsek x,y,z), bak (baş açısı), cok (çömelme), egil (öne eğilme m), yat, hop
// esya: sigara, telefon, bardak, baston, tufek, fener
function insan(m, o = {}) {
  const U = o.ust || rgb(150, 70, 60), A = o.alt || rgb(48, 48, 60), B = o.bas || rgb(52, 44, 44), k = o.kol || 0, G = (o.adim || 0) * lerp(.2, .36, o.kos || 0), c = o.cok || 0, e = o.egil || 0, T = m.T; m.id = 0;
  if (o.yat) { const f = o.yat < 1 ? 1 - o.yat : 0; m.box(-.98, -.2, 0, -.2, -.02, .24, A); m.box(-.9, .04, 0, -.2, .22, .24, TON(A, .85)); m.box(-.22, -.27, .02, .42, .27, .36 + f * .3, U); m.box(.42, -.15, .08 + f * .3, .72, .15, .36 + f * .3, TEN); m.box(.56, -.18, .06 + f * .3, .8, .18, .4 + f * .3, B); m.box(.2, .27, 0, .72, .42, .16, U); m.box(.1, -.42, 0, .5, -.27, .16, U); return; }
  if (o.hop) m.T = T ? [T[0], T[1], T[2] + o.hop, T[3], T[4]] : [0, 0, o.hop, 1, 0];
  let z = .74 - c * .38;
  if (o.otur) { z = .45; m.box(-.14, -.22, 0, .16, .22, .46, A); m.box(.1, -.2, .28, .5, .2, .48, A); m.box(.4, -.2, 0, .55, .2, .4, TON(A, .8)); }
  else if (o.etek) { m.box(-.25 + G * .3, -.27, .06, .25 + G * .3, .27, z + .06, A); for (const s of [-1, 1]) m.box(-.08 + s * G, s * .12 - .08, 0, .14 + s * G, s * .12 + .08, .12, TON(A, .6)); }
  else for (const s of [-1, 1]) { const y = s * .12, kalk = o.faz === undefined ? 0 : Math.max(0, -Math.cos(o.faz) * s) * lerp(.07, .3, o.kos || 0) * Math.min(1, Math.abs(o.gen === undefined ? 1 : o.gen)); if (c > .3) { const d = .34 * c; m.beam([0, y, z + .02], [d, y, z * .62 + .08], .1, .1, A); m.beam([d, y, z * .62 + .1], [d * .5, y, 0], .1, .09, TON(A, .85)); } else m.beam([0, y, z + .03], [-s * G, y, kalk], .105, .095, s > 0 ? TON(A, .86) : A); }
  m.box(-.18 + e * .25, -.25, z, .18 + e * .25, .25, z + .34, U); m.box(-.19 + e * .75, -.26, z + .3, .19 + e * .75, .26, z + .62, U);
  const hz = z - Math.max(0, e) * .16; m.at(e * 1.25, 0, 0, o.bak || 0, m => { m.box(-.16, -.16, hz + .62, .18, .16, hz + .94, TEN); if (o.yazma) { m.box(-.22, -.2, hz + .56, .06, .2, hz + 1.06, B); m.box(-.2, -.2, hz + .9, .2, .2, hz + 1.06, B); } else m.box(-.2, -.19, hz + .86, .2 + (o.kasket ? .12 : 0), .19, hz + 1.06, B); if (o.yuk) m.box(-.2, -.24, hz + 1.06, .2, .24, hz + 1.42, o.yuk); if (o.esya === 'sigara' && o.icim) m.box(.18, -.06, hz + .68, .34, .06, hz + .78, rgb(255, 150, 60), { emis: .9 }); });
  for (const s of [-1, 1]) {
    const om = [e * .7, s * .31, z + .55], H = o.el ? o.el[s < 0 ? 0 : 1] : k > .3 ? [.02, s * .34, .52 + k * .66] : o.otur ? [.3, s * .24, .12] : [s * G * .9, s * .35, .03], el = [H[0] + e * .4, H[1], z + H[2]], d = H.length > 3 ? [H[3] + e * .5, H[4], z + H[5]] : [(om[0] + el[0]) / 2 - .05, (om[1] + el[1]) / 2 + s * .04, (om[2] + el[2]) / 2], acik = H[2] > .62;
    m.beam(om, d, .09, .085, U); m.beam(d, el, .08, .075, acik ? TEN : U); if (!acik) m.box(el[0] - .07, el[1] - .07, el[2] - .06, el[0] + .07, el[1] + .07, el[2] + .06, TEN);
    if (s < 0 && o.esya) { const [x, y, q] = el; if (o.esya === 'telefon') m.box(x - .04, y - .05, q - .04, x + .08, y + .05, q + .16, rgb(30, 32, 40)); else if (o.esya === 'bardak') m.box(x + .02, y - .07, q, x + .16, y + .07, q + .18, rgb(196, 96, 44)); else if (o.esya === 'sigara' && !o.icim) m.box(x + .02, y - .05, q - .05, x + .12, y + .05, q + .05, rgb(255, 140, 60), { emis: .8 }); else if (o.esya === 'baston') m.beam([x + .06, y, q + .06], [x + .16, y, 0], .045, .04, rgb(96, 66, 44)); else if (o.esya === 'fener') m.box(x, y - .09, q - .09, x + .28, y + .09, q + .09, rgb(255, 236, 180), { emis: 1 }); }
  }
  if (o.esya === 'tufek') m.beam([-.26 + e * .6, .2, z + .04], [-.26 + e * .9, -.2, z + .86], .05, .04, rgb(40, 34, 30));
  m.T = T;
}
function dortAyak(m, o) { // eşek ve at için ortak gövde. o: c, yele, k, adim (faz), kos, yuk, binici
  const C = o.c, k = o.k || 1, f = o.adim || 0, a = o.kos ? .34 : .16, D = TON(C, .62), b = o.kos ? Math.abs(Math.sin(f)) * .16 : 0, K = (x0, y0, z0, x1, y1, z1, c) => m.box(x0 * k, y0 * k, z0 * k, x1 * k, y1 * k, z1 * k, c), Y = o.yele || TON(C, .4); m.id = 0;
  [[-.62, -.17, 0], [-.62, .17, 2.4], [.55, -.17, 3.1], [.55, .17, .8]].forEach(([x, y, p]) => { const g = o.dur ? 0 : Math.sin(f + p) * a; K(x - .1 + g, y - .1, b, x + .1 + g, y + .1, b + .72, D); });
  K(-.8, -.26, .66 + b, .74, .26, 1.24 + b, C); K(-.98, -.08, .6 + b, -.8, .08, 1.16 + b, Y); const e = o.egik || 0; if (e > .5) { K(.66, -.13, .5, .96, .13, 1.1, C); K(.86, -.14, .1, 1.3, .14, .42, C); } else { K(.56, -.13, 1.05 + b, .9, .13, 1.72 + b, C); K(.74, -.14, 1.5 + b, 1.26, .14, 1.82 + b, C); K(.5, -.08, 1.2 + b, .66, .08, 1.88 + b, Y); K(1.12, -.14, 1.5 + b, 1.28, .14, 1.7 + b, o.burun || TON(C, .5)); K(.7, -.16, 1.8 + b, .84, .16, (o.kulak || 2) + b, C); }
  if (o.yuk) { for (const s of [-1, 1]) K(-.42, s > 0 ? .26 : -.6, .72 + b, .38, s > 0 ? .6 : -.26, 1.22 + b, o.yuk); K(-.4, -.3, 1.24 + b, .36, .3, 1.34 + b, rgb(160, 62, 54)); }
  if (o.binici) m.at(-.05, 0, .82 * k + b, 0, t => insan(t, { ...o.binici, otur: 1 }));
}
const esek = (m, o = {}) => dortAyak(m, { c: rgb(128, 118, 110), yele: rgb(64, 56, 54), burun: rgb(212, 204, 192), kulak: 2.16, k: .86, ...o }), at = (m, o = {}) => dortAyak(m, { c: rgb(126, 74, 48), k: 1.12, kulak: 1.98, ...o });
// Kangal: açık boz gövde, kara maske ve kulak, kıvrık kuyruk. o: adim (faz), kos, yat, bak
function kopek(m, o = {}) {
  const C = o.c || rgb(196, 168, 128), K = o.maske || rgb(58, 46, 42), f = o.adim || 0, a = o.kos ? .3 : .13, b = o.kos ? Math.abs(Math.sin(f)) * .12 : 0; m.id = 0;
  if (o.yat) { m.box(-.55, -.2, 0, .45, .2, .34, C); m.box(.36, -.14, .08, .74, .14, .4, C); m.box(.62, -.1, .1, .86, .1, .28, K); m.box(.38, -.18, .32, .52, .18, .44, K); m.box(-.75, -.24, 0, -.45, .02, .16, TON(C, .9)); return; }
  [[-.42, -.13, 0], [-.42, .13, 2.6], [.34, -.13, 3.1], [.34, .13, .6]].forEach(([x, y, p]) => { const g = o.dur ? 0 : Math.sin(f + p) * a; m.beam([x, y, .44 + b], [x + g, y, b * .5], .085, .07, TON(C, .8)); });
  m.box(-.55, -.17, .38 + b, .46, .17, .74 + b, C); m.box(-.62, -.06, .66 + b, -.48, .06, 1.02 + b, C); m.box(-.6, -.06, .96 + b, -.34, .06, 1.08 + b, TON(C, 1.1)); m.at(.42, 0, 0, o.bak || 0, m => { m.box(-.04, -.14, .62 + b, .3, .14, .98 + b, C); m.box(.24, -.1, .62 + b, .5, .1, .8 + b, K); m.box(-.04, -.18, .86 + b, .08, .18, 1.04 + b, K); });
}
function tavuk(m, egik, c = rgb(226, 216, 196)) { m.id = 0; m.box(-.2, -.12, .12, .16, .12, .4, c); m.box(-.32, -.06, .3, -.18, .06, .52, TON(c, .8)); const z = egik ? .02 : .38; m.box(.12, -.08, z, .3, .08, z + .2, c); m.box(.14, -.05, z + .2, .28, .05, z + .3, rgb(206, 46, 40)); }
function leylek(m, t) { m.id = 0; m.box(-.05, -.05, 0, .05, .05, .7, rgb(196, 66, 44)); m.box(-.5, -.18, .66, .3, .18, 1, rgb(236, 234, 226)); m.box(-.66, -.16, .7, -.34, .16, .92, KARA); m.box(.2, -.08, .9, .36, .08, 1.5, rgb(236, 234, 226)); m.box(.3, -.05, 1.36 + t * .2, .74, .05, 1.48 + t * .2, rgb(206, 74, 46)); }
// Toprak damlı ev: altı taş, üstü kerpiç, saçaktan çıkan mertek uçları, damda loğ taşı ve kurutmalık
const halkaN = (n, i) => { const a = i / n * 6.2832; return [Math.cos(a), Math.sin(a)]; };
function silindir(m, x, y, z0, z1, r0, r1, c, n = 8) { for (let i = 0; i < n; i++) { const a = halkaN(n, i), b = halkaN(n, i + 1), k = halkaN(n, i + .5); m.quad([x + a[0] * r0, y + a[1] * r0, z0], [x + b[0] * r0, y + b[1] * r0, z0], [x + b[0] * r1, y + b[1] * r1, z1], [x + a[0] * r1, y + a[1] * r1, z1], c, { n: V.norm([k[0], k[1], (r0 - r1) / (z1 - z0 || 1)]) }); } }
const disk = (m, x, y, z, r, c, n = 8, o = {}) => { for (let i = 0; i < n; i += 2) { const p = k => { const a = halkaN(n, k); return [x + a[0] * r, y + a[1] * r, z]; }; m.quad([x, y, z], p(i), p(i + 1), p(i + 2), c, { n: [0, 0, 1], ...o }); } };
function cesme(S, x, y, id) { // sivri kemerli taş çeşme, önünde yalak
  const m = S.m, z = groundH(x, y), T = rgb(178, 164, 142); m.id = id; m.box(x - 1.7, y, z - 1, x + 1.7, y + .9, z + 2.7, T, { mat: MAT.TAS }); m.box(x - 1.9, y - .15, z + 2.7, x + 1.9, y + 1.05, z + 3, TON(T, 1.12)); const q = (a, b, c, d, k, C) => m.quad([x + a, y - k, z + c], [x + b, y - k, z + c], [x + b, y - k, z + d], [x + a, y - k, z + d], C, { n: [0, -1, 0] }); q(-1, 1, .5, 1.7, .04, TON(T, .5)); q(-.7, .7, 1.7, 2, .04, TON(T, .5)); q(-.35, .35, 2, 2.25, .04, TON(T, .5)); q(-.5, .5, 1.45, 1.75, .06, rgb(74, 122, 126)); m.box(x - .1, y - .4, z + 1.05, x + .1, y, z + 1.2, rgb(160, 126, 70));
  m.id = id + 1; m.box(x - 1.5, y - 1.3, z - 1, x + 1.5, y - .1, z + .55, TON(T, .94), { mat: MAT.TAS }); m.quad([x - 1.3, y - 1.1, z + .56], [x + 1.3, y - 1.1, z + .56], [x + 1.3, y - .3, z + .56], [x - 1.3, y - .3, z + .56], rgb(96, 130, 138), { n: [0, 0, 1] }); S.boxes.push([x - 1.7, y - 1.3, z - 1, x + 1.7, y + .9, z + 2.7]); return [x, y - .45, z + 1.1];
}
function samanlik(m, r) { m.id = 0; for (let j = 0; j < 6; j++) { const a = j / 6, b = (j + 1) / 6, R = t => 1.5 * Math.sqrt(1 - t * t * .96); silindir(m, 0, 0, a * 2.5, b * 2.5, R(a), R(b), TON(rgb(206, 172, 96), .8 + j * .06), 9); } m.box(-.06, -.06, 2.3, .06, .06, 3.1, AHSAP); }
// Balon: 14 dilim, sepet yerelde z=0. y (0..1) brülör alevi: kumaş içten yanar
function balon(m, r0, r1, r2, y, id, kucuk = 1) {
  const R = 5.4 * kucuk, P = [[0, .13], [.1, .32], [.24, .62], [.4, .88], [.56, 1], [.7, .97], [.82, .8], [.92, .52], [1, .06]], H = 12.4 * kucuk, z0 = 3.4, n = 14; m.id = id;
  for (let j = 0; j < P.length - 1; j++) for (let i = 0; i < n; i++) { const a = halkaN(n, i), b = halkaN(n, i + 1), k = halkaN(n, i + .5), [t0, q0] = P[j], [t1, q1] = P[j + 1], c = j === 4 ? r2 : j === 0 ? TON(r1, .7) : (i >> 1) % 2 === (j > 4 ? 1 : 0) ? r0 : r1, e = y * clamp(.92 - t0 * .75, .12, .9); m.quad([a[0] * R * q0, a[1] * R * q0, z0 + H * t0], [b[0] * R * q0, b[1] * R * q0, z0 + H * t0], [b[0] * R * q1, b[1] * R * q1, z0 + H * t1], [a[0] * R * q1, a[1] * R * q1, z0 + H * t1], c, { n: V.norm([k[0], k[1], (q0 - q1) * R / (H * (t1 - t0)) * .9 + .12]), emis: e, mat: MAT.GOLGESIZ }); }
  m.id = 0; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.beam([a * .5, b * .5, 1.2], [a * .66, b * .66, z0], .07, .07, rgb(60, 50, 46)); m.id = id + 1; m.box(-.7, -.7, 0, .7, .7, 1.2, rgb(136, 94, 58)); m.box(-.76, -.76, 1.1, .76, .76, 1.3, rgb(84, 52, 40)); m.id = 0; m.box(-.2, -.2, 2.2, .2, .2, 2.5, rgb(110, 112, 118)); for (const [a, b, c] of [[-.35, -.3, rgb(190, 60, 52)], [.3, -.35, rgb(60, 96, 132)], [.1, .3, rgb(220, 190, 110)]]) { m.box(a - .18, b - .18, 1.2, a + .18, b + .18, 1.7, c); m.box(a - .14, b - .14, 1.7, a + .14, b + .14, 2, TEN); }
  if (y > .15) m.box(-.18, -.18, 2.5, .18, .18, 2.5 + 1.6 * y, rgb(255, 214, 120), { emis: 1 });
}
// Peri bacası: aşağısı etekli tüf koni, üstünde koyu bazalt şapka; oyma kapı ve pencere
function peri(m, h, R, seed, o = {}) {
  const r = rng(seed), n = 9, C = o.c || rgb(214, 186, 158), B = rgb(96, 78, 72), f = Array.from({ length: n }, () => .86 + r() * .28), ex = (r() - .5) * h * .1, ey = (r() - .5) * h * .1, P = [[-.12, 1.35], [.06, 1.08], [.2, .84], [.45, .62], [.66, .46], [.78, .34]], pt = (i, [t, q]) => { const a = halkaN(n, i), k = R * q * lerp(1, f[i % n], .9); return [a[0] * k + ex * t, a[1] * k + ey * t, h * t]; }; m.id = o.id;
  for (let j = 0; j < P.length - 1; j++) for (let i = 0; i < n; i++) m.quad(pt(i, P[j]), pt(i + 1, P[j]), pt(i + 1, P[j + 1]), pt(i, P[j + 1]), TON(C, (j === 2 ? .93 : j === 4 ? 1.04 : 1) * (.94 + f[(i * 3 + j) % n] * .06)));
  m.id = o.id + 1; const S = [[.77, .5], [.84, .62], [.92, .44], [1, .06]]; for (let j = 0; j < 3; j++) for (let i = 0; i < n; i++) m.quad(pt(i, S[j]), pt(i + 1, S[j]), pt(i + 1, S[j + 1]), pt(i, S[j + 1]), TON(B, j ? 1.1 : .8));
  if (o.oyma) { m.id = 0; for (const [x, z, w, g, e] of o.oyma) { const t = z / h, q = R * (t < .2 ? lerp(1.12, .86, t / .2) : lerp(.86, .5, (t - .2) / .46)) + .06, a = x - 2.356, k = halkaN(6.2832, a), s = [-k[1], k[0]], p = (d, zz) => [k[0] * q + s[0] * d + ex * t, k[1] * q + s[1] * d + ey * t, zz]; m.quad(p(-w / 2, z), p(w / 2, z), p(w / 2 * .8, z + g), p(-w / 2 * .8, z + g), e ? CAMI : rgb(58, 44, 44), { n: [k[0], k[1], .2], emis: e ? .95 : 0 }); } }
}
