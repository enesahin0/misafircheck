// Doğa kütüphanesi. Üreticiler yerel koordinatta damga listesi (L) ve gövde (m) kurar; dik() onları sahneye koyar.
// Işık üstten-soldan gelir: tepe damgaları açık, alt ve iç damgalar koyu. Dış çizgi YOK, silueti yapraklar bozar.
const TON = (c, k) => c.map(v => v * k), SEC = (r, a) => a[(r() * a.length) | 0];
const YAPRAK = {
  mese: [rgb(86, 100, 54), rgb(98, 112, 60), rgb(74, 88, 50), rgb(114, 126, 66)], cam: [rgb(66, 100, 84), rgb(78, 116, 96), rgb(56, 88, 72)], ladin: [rgb(58, 98, 76), rgb(68, 112, 86), rgb(50, 86, 68)],
  guz: [rgb(150, 130, 56), rgb(128, 118, 52), rgb(168, 142, 62), rgb(108, 104, 48)], kavak: [rgb(118, 124, 60), rgb(98, 108, 54), rgb(140, 140, 70)], ahlat: [rgb(104, 110, 62), rgb(122, 126, 72), rgb(88, 96, 54)]
};
function lob(L, r, c, R, basik, n, renk, tur, sal, taban) { // tek yaprak kütlesi
  for (let i = 0; i < n; i++) { const a = r() * 6.283, w = r() * 2 - 1, q = Math.cbrt(.2 + .8 * r()), s = Math.sqrt(1 - w * w), N = [Math.cos(a) * s, Math.sin(a) * s, w], p = [c[0] + N[0] * R * q, c[1] + N[1] * R * q, c[2] + N[2] * R * basik * q]; const isik = clamp((p[2] - taban[0]) / taban[1], 0, 1); leaf(L, p, V.norm([N[0], N[1], N[2] + .9]), TON(SEC(r, renk), (.62 + .5 * isik + .16 * w) * (.9 + r() * .2)), tur, 8, sal); }
}
function mese(m, L, h, r, o = {}) { // çatallı koyu gövde, dal uçlarında ayrı yaprak kütleleri, aralarda boşluk
  const G = o.govde || rgb(74, 62, 58), D = TON(G, .72), renk = o.renk || YAPRAK.mese, f = [0, 0, h * .27]; m.beam([0, 0, -.2], f, h * .036, h * .03, D); for (let i = 0; i < 4; i++) m.beam([Math.cos(i * 1.57) * h * .06, Math.sin(i * 1.57) * h * .06, -.05], [0, 0, h * .09], .1, .1, D);
  const n = 13 + (r() * 3 | 0), t = [h * .42, h * .56]; for (let i = 0; i < n; i++) { const ust = i < 4, a = i * 2.4 + r() * .5, e = h * (ust ? .06 + r() * .1 : .2 + r() * .16), z = h * (ust ? .8 + r() * .1 : .55 + r() * .24), q = [Math.cos(a) * e, Math.sin(a) * e, z], y = [q[0] * .55, q[1] * .55, lerp(f[2], z, .55)]; m.beam(f, y, h * .02, h * .015, G); m.beam(y, q, h * .015, .05, G); lob(L, r, q, h * (.085 + r() * .045), .75, Math.round(h * 2.9 * (o.sik || 1)), renk, 0, .9, t); lob(L, r, q, h * (.13 + r() * .05), .8, Math.round(h * 1.5), renk, 2, .9, t); }
}
function saricam(m, L, h, r, o = {}) { // altı koyu, üstü turuncu gövde; yassı iğne tabakaları
  const e = (r() - .5) * h * .06, at = t => [e * t, e * .5 * t, h * t]; m.beam([0, 0, -.2], at(.42), .2, .16, rgb(66, 54, 52)); m.beam(at(.42), at(.9), .15, .08, rgb(164, 88, 64));
  const n = 11; for (let i = 0; i < n; i++) { const t = .5 + i / n * .5, a = i * 2.4 + r(), u = i > n - 2 ? .1 : h * (.27 - (t - .5) * .34) * (.6 + r() * .6), c = at(t), q = [c[0] + Math.cos(a) * u, c[1] + Math.sin(a) * u, c[2] + .2]; m.beam(at(t - .05), q, .07, .04, rgb(150, 80, 58)); lob(L, r, q, h * (.075 + r() * .03), .42, Math.round(h * 1.7), o.renk || YAPRAK.cam, r() < .6 ? 3 : 0, .7, [h * .45, h * .55]); lob(L, r, q, h * .115, .5, Math.round(h * .9), o.renk || YAPRAK.cam, 2, .7, [h * .45, h * .55]); }
}
function ladin(m, L, h, r, o = {}) { // dolu koni, eteği yırtık, tepesi top
  m.beam([0, 0, -.2], [0, 0, h * .3], .22, .16, rgb(62, 50, 46)); const n = Math.round(h * h * 5.6 + 40), C = o.renk || YAPRAK.ladin; for (let i = 0; i < n; i++) { const t = 1 - Math.sqrt(r()) * .94, k = Math.sqrt(.45 + .55 * r()), R = h * .245 * Math.pow(1 - t, .82) * (1 + .16 * Math.sin(t * 34)) + .1, a = r() * 6.283, kar = o.kar && r() < o.kar, c = kar ? rgb(196, 200, 212) : SEC(r, C); leaf(L, [Math.cos(a) * R * k, Math.sin(a) * R * k, h * (.09 + t * .9) - k * R * .2], V.norm([Math.cos(a), Math.sin(a), 1]), TON(c, (.74 + .4 * t) * (.86 + r() * .28)), k > .93 ? 2 : r() < .5 ? 0 : 3, 8, .3 + t * .6); }
  for (let i = 0; i < 46; i++) { const t = r() * .8, a = r() * 6.28, R = h * .25 * Math.pow(1 - t, .82) * (1.05 + r() * .22) + .12; leaf(L, [Math.cos(a) * R, Math.sin(a) * R, h * (.05 + t * .88)], [0, 0, 1], TON(SEC(r, C), .8 + r() * .3), r() < .35 ? 3 : 2, 8, .4); }
}
function kavak(m, L, h, r, o = {}) { m.beam([0, 0, -.2], [0, 0, h * .9], .16, .05, rgb(128, 122, 110)); const C = o.renk || YAPRAK.kavak; for (let i = 0, n = Math.round(h * 24); i < n; i++) { const t = .14 + .86 * Math.pow(r(), .9), a = r() * 6.283, R = h * .082 * Math.sin(Math.min(1, t * 1.04) * 3 + .12) + .12, k = Math.sqrt(.3 + .7 * r()); leaf(L, [Math.cos(a) * R * k, Math.sin(a) * R * k, h * t], V.norm([Math.cos(a), Math.sin(a), .8]), TON(SEC(r, C), (.72 + .4 * t) * (.88 + r() * .24)), 0, 8, .5 + t * .9); } }
// Çalı kataloğu: en, boy, damga sayısı, renkler, uç rengi oranı. Hepsi 1-3 piksellik tek yapraklardan.
const CALI = {
  cali: { R: 1.25, h: 1.5, n: 150, c: [rgb(66, 88, 40), rgb(88, 116, 54), rgb(48, 68, 32)], uc: rgb(126, 150, 74), p: .22 }, surunen: { R: 1.35, h: .75, n: 120, c: [rgb(56, 74, 40), rgb(76, 98, 52), rgb(42, 56, 32)], uc: rgb(104, 128, 68), p: .14, d: 1 },
  bodur: { R: .7, h: .85, n: 62, c: [rgb(52, 70, 40), rgb(64, 86, 46), rgb(38, 52, 32)], uc: rgb(92, 112, 60), p: .12 }, geven: { R: .72, h: .5, n: 54, c: [rgb(58, 66, 42), rgb(76, 84, 50), rgb(44, 50, 34)], uc: rgb(100, 106, 62), p: .15 },
  yosun: { R: .75, h: .85, n: 34, c: [rgb(104, 136, 70), rgb(120, 152, 80), rgb(90, 120, 60)], uc: rgb(136, 168, 92), p: .2, t: 0 }, kuru: { R: 1, h: .45, n: 44, c: [rgb(150, 108, 58), rgb(126, 88, 48), rgb(170, 126, 72)], uc: rgb(188, 146, 88), p: .2, d: 1 },
  ot: { R: 1.35, h: .7, n: 112, c: [rgb(92, 116, 44), rgb(74, 94, 38), rgb(112, 136, 54)], uc: rgb(168, 192, 96), p: .3, d: 1 }, katirtirnagi: { R: 1.35, h: 1.3, n: 135, c: [rgb(86, 80, 46), rgb(70, 64, 38), rgb(104, 96, 54)], uc: rgb(214, 206, 130), p: .3 },
  yavsan: { R: 1.4, h: .8, n: 150, c: [rgb(86, 88, 70), rgb(66, 68, 54), rgb(108, 110, 90)], uc: rgb(188, 188, 160), p: .22, d: 1 }, cal: { R: .9, h: .6, n: 62, c: [rgb(80, 76, 66), rgb(60, 56, 52), rgb(98, 92, 80)], uc: rgb(120, 112, 98), p: .1 }
};
function cali(L, tip, r, k = 1) {
  const T = CALI[tip], ob = T.d ? Array.from({ length: 6 }, () => { const a = r() * 6.28, q = Math.sqrt(r()) * T.R; return [Math.cos(a) * q, Math.sin(a) * q]; }) : null;
  for (let i = 0; i < T.n * k; i++) { let a = r() * 6.283, w = r(), q = Math.cbrt(.25 + .75 * r()), x, y, z; if (ob) { const o = ob[i % 6]; x = o[0] + (r() - .5) * .6; y = o[1] + (r() - .5) * .6; z = r() * T.h * (.6 + .4 * (i % 6) / 5); } else { const s = Math.sqrt(1 - w * w); x = Math.cos(a) * s * T.R * q; y = Math.sin(a) * s * T.R * q; z = w * T.h * q; } const u = z / T.h; leaf(L, [x * k, y * k, z * k + .1], V.norm([x * .5, y * .5, .9]), r() < T.p * (.4 + u * 1.2) ? T.uc : TON(SEC(r, T.c), .72 + .42 * u), T.t === 0 ? 0 : 2, 8, .35); }
}
// Üretilmiş bitkiyi x,y,z noktasına a dönüşüyle ekler.
function dik(hedef, L, x, y, z, a = 0) { const c = Math.cos(a), s = Math.sin(a); for (let i = 0; i < L.length; i += STRIDE) hedef.push(x + L[i] * c - L[i + 1] * s, y + L[i] * s + L[i + 1] * c, z + L[i + 2], L[i + 3] * c - L[i + 4] * s, L[i + 3] * s + L[i + 4] * c, L[i + 5], L[i + 6], L[i + 7], L[i + 8], L[i + 9], L[i + 10], L[i + 11], L[i + 12]); }
