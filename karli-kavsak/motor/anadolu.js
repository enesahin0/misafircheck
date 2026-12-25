// Anadolu kütüphanesi: insan, hayvan, çeşme, balon, peri bacası (yapılar mimari.js içinde). 1 piksel = 20 cm.
// Üreticiler yerel koordinatta çizer; m.at(x, y, z, açı, t => ...) ile yerleştirilir.
const TEN = rgb(212, 166, 134), AHSAP = rgb(92, 66, 48);
function insan(m, o = {}) { // öne bakış +x. o: ust, alt, bas, adim (-1..1), kol (0 sarkık, 1 havada), otur, etek, yazma, yuk
  const U = o.ust || rgb(150, 70, 60), A = o.alt || rgb(48, 48, 60), g = (o.adim || 0) * .18, B = o.bas || rgb(52, 44, 44), k = o.kol || 0; let z = .74; m.id = 0;
  if (o.otur) { z = .45; m.box(-.14, -.22, 0, .16, .22, .46, A); m.box(.1, -.2, .28, .5, .2, .48, A); m.box(.4, -.2, 0, .55, .2, .4, TON(A, .8)); }
  else if (o.etek) m.box(-.25, -.27, 0, .25, .27, .8, A); else { m.box(-.1 + g, -.22, 0, .12 + g, -.02, .76, A); m.box(-.1 - g, .02, 0, .12 - g, .22, .76, A); }
  m.box(-.19, -.26, z, .19, .26, z + .62, U); m.box(-.16, -.16, z + .62, .18, .16, z + .94, TEN); if (o.yazma) { m.box(-.22, -.2, z + .56, .06, .2, z + 1.06, B); m.box(-.2, -.2, z + .9, .2, .2, z + 1.06, B); } else m.box(-.2, -.19, z + .86, .2 + (o.kasket ? .12 : 0), .19, z + 1.06, B);
  for (const s of [-1, 1]) { const y = s * .33; if (k > .3) m.box(-.08, y - .09, z + .5, .1, y + .09, z + .6 + k * .62, k > .7 ? TEN : U); else m.box(-.09 - g * s, y - .09, z + .04, .09 - g * s, y + .09, z + .58, U); }
  if (o.yuk) m.box(-.2, -.24, z + 1.06, .2, .24, z + 1.42, o.yuk);
}
function dortAyak(m, o) { // eşek ve at için ortak gövde. o: c, yele, k, adim (faz), kos, yuk, binici
  const C = o.c, k = o.k || 1, f = o.adim || 0, a = o.kos ? .34 : .16, D = TON(C, .62), b = o.kos ? Math.abs(Math.sin(f)) * .16 : 0, K = (x0, y0, z0, x1, y1, z1, c) => m.box(x0 * k, y0 * k, z0 * k, x1 * k, y1 * k, z1 * k, c), Y = o.yele || TON(C, .4); m.id = 0;
  [[-.62, -.17, 0], [-.62, .17, 2.4], [.55, -.17, 3.1], [.55, .17, .8]].forEach(([x, y, p]) => { const g = o.dur ? 0 : Math.sin(f + p) * a; K(x - .1 + g, y - .1, b, x + .1 + g, y + .1, b + .72, D); });
  K(-.8, -.26, .66 + b, .74, .26, 1.24 + b, C); K(-.98, -.08, .6 + b, -.8, .08, 1.16 + b, Y); const e = o.egik || 0; if (e > .5) { K(.66, -.13, .5, .96, .13, 1.1, C); K(.86, -.14, .1, 1.3, .14, .42, C); } else { K(.56, -.13, 1.05 + b, .9, .13, 1.72 + b, C); K(.74, -.14, 1.5 + b, 1.26, .14, 1.82 + b, C); K(.5, -.08, 1.2 + b, .66, .08, 1.88 + b, Y); K(1.12, -.14, 1.5 + b, 1.28, .14, 1.7 + b, o.burun || TON(C, .5)); K(.7, -.16, 1.8 + b, .84, .16, (o.kulak || 2) + b, C); }
  if (o.yuk) { for (const s of [-1, 1]) K(-.42, s > 0 ? .26 : -.6, .72 + b, .38, s > 0 ? .6 : -.26, 1.22 + b, o.yuk); K(-.4, -.3, 1.24 + b, .36, .3, 1.34 + b, rgb(160, 62, 54)); }
  if (o.binici) m.at(-.05, 0, .82 * k + b, 0, t => insan(t, { ...o.binici, otur: 1 }));
}
const esek = (m, o = {}) => dortAyak(m, { c: rgb(128, 118, 110), yele: rgb(64, 56, 54), burun: rgb(212, 204, 192), kulak: 2.16, k: .86, ...o }), at = (m, o = {}) => dortAyak(m, { c: rgb(126, 74, 48), k: 1.12, kulak: 1.98, ...o });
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
