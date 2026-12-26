// Doğa kütüphanesi. Üreticiler yerel koordinatta damga listesi (L) ve gövde (m) kurar; dik() onları sahneye koyar.
// Işık üstten-soldan gelir: tepe damgaları açık, alt ve iç damgalar koyu. Dış çizgi YOK, silueti yapraklar bozar.
const TON = (c, k) => c.map(v => v * k), SEC = (r, a) => a[(r() * a.length) | 0];
const YAPRAK = {
  mese: [rgb(74, 102, 56), rgb(86, 114, 60), rgb(62, 88, 52), rgb(106, 128, 66)], cam: [rgb(66, 100, 84), rgb(78, 116, 96), rgb(56, 88, 72)], ladin: [rgb(58, 98, 76), rgb(68, 112, 86), rgb(50, 86, 68)],
  guz: [rgb(150, 130, 56), rgb(128, 118, 52), rgb(168, 142, 62), rgb(108, 104, 48)], kavak: [rgb(118, 124, 60), rgb(98, 108, 54), rgb(140, 140, 70)], ahlat: [rgb(104, 110, 62), rgb(122, 126, 72), rgb(88, 96, 54)]
};
function lob(L, r, c, R, basik, n, renk, tur, sal, taban) { // tek yaprak kütlesi
  for (let i = 0; i < n; i++) { const a = r() * 6.283, w = r() * 2 - 1, q = Math.cbrt(.2 + .8 * r()), s = Math.sqrt(1 - w * w), N = [Math.cos(a) * s, Math.sin(a) * s, w], p = [c[0] + N[0] * R * q, c[1] + N[1] * R * q, c[2] + N[2] * R * basik * q]; const isik = clamp((p[2] - taban[0]) / taban[1], 0, 1); leaf(L, p, V.norm([N[0], N[1], N[2] + .9]), TON(SEC(r, renk), (.62 + .5 * isik + .16 * w) * (.9 + r() * .2)), tur, 8, sal); }
}
function mese(m, L, h, r, o = {}) { // kalın gövde, dörtte birde üç dört kalın dala ayrılır; tacın ORTASI açık, dalların arasından arka görünür
  const G = o.govde || rgb(92, 76, 70), D = TON(G, .78), renk = o.renk || YAPRAK.mese, a0 = r() * 6.283, t = [h * .5, h * .5], f = [0, 0, h * .24], P = (a, e, z) => [Math.cos(a) * h * e, Math.sin(a) * h * e, h * z];
  m.beam([0, 0, -.2], f, h * .042, h * .034, D); for (let i = 0; i < 5; i++) m.beam(P(a0 + i * 1.257, .075, -.01), [0, 0, h * .1], h * .014, h * .022, D);
  const kume = (q, k) => { lob(L, r, q, h * .088 * k, .72, Math.round(h * 2.7 * k * (o.sik || 1)), renk, 0, .9, t); lob(L, r, q, h * .135 * k, .75, Math.round(h * 1.9 * k), renk, 2, .9, t); };
  const n = 3 + (r() < .5 ? 1 : 0); for (let i = 0; i < n; i++) { // ana dal, dirsek, iki üç ince dal; yaprak yalnız uçlarda
    const a = a0 + i / n * 6.283 + (r() - .5) * .5, d = P(a, .17 + r() * .03, .47 + r() * .04), u = P(a + (r() - .5) * .3, .27 + r() * .05, .66 + r() * .06); m.beam(V.sub(f, [0, 0, h * .02]), d, h * .028, h * .021, G); m.beam(d, u, h * .02, h * .009, G); kume(u, 1.05);
    for (const s of [-1, 1]) { const q = P(a + s * (.42 + r() * .2), .28 + r() * .07, .62 + r() * .12); m.beam(d, q, h * .012, h * .006, G); kume(q, .78 + r() * .2); } const y = P(a + (r() - .5) * .6, .18 + r() * .05, .77 + r() * .06); m.beam(d, y, h * .013, h * .006, G); kume(y, .95); }
  const b = P(r() * 6.283, .03, .55); m.beam(f, b, h * .022, h * .015, G); for (let i = 0; i < 4; i++) { const q = P(a0 + i * 1.57 + r(), i ? .09 + r() * .04 : .01, i ? .83 + r() * .05 : .97); m.beam(b, q, h * .012, h * .005, G); kume(q, i ? 1.05 : .9); }
}
function saricam(m, L, h, r, o = {}) { // altı koyu, üstü turuncu gövde; yassı iğne tabakaları
  const e = (r() - .5) * h * .06, at = t => [e * t, e * .5 * t, h * t]; m.beam([0, 0, -.2], at(.42), .2, .16, rgb(66, 54, 52)); m.beam(at(.42), at(.9), .15, .08, rgb(164, 88, 64));
  const n = 11; for (let i = 0; i < n; i++) { const t = .5 + i / n * .5, a = i * 2.4 + r(), u = i > n - 2 ? .1 : h * (.27 - (t - .5) * .34) * (.6 + r() * .6), c = at(t), q = [c[0] + Math.cos(a) * u, c[1] + Math.sin(a) * u, c[2] + .2]; m.beam(at(t - .05), q, .07, .04, rgb(150, 80, 58)); lob(L, r, q, h * (.075 + r() * .03), .42, Math.round(h * 1.7), o.renk || YAPRAK.cam, r() < .6 ? 3 : 0, .7, [h * .45, h * .55]); lob(L, r, q, h * .115, .5, Math.round(h * .9), o.renk || YAPRAK.cam, 2, .7, [h * .45, h * .55]); }
}
function ladin(m, L, h, r, o = {}) { // dolu koni, eteği yırtık, tepesi top
  m.beam([0, 0, -.2], [0, 0, h * .3], .22, .16, rgb(62, 50, 46)); const n = Math.round(h * h * 5.6 + 40), C = o.renk || YAPRAK.ladin; for (let i = 0; i < n; i++) { const t = 1 - Math.sqrt(r()) * .94, k = Math.sqrt(.45 + .55 * r()), R = h * .245 * Math.pow(1 - t, .82) * (1 + .16 * Math.sin(t * 34)) + .1, a = r() * 6.283, kar = o.kar && r() < o.kar, c = kar ? rgb(196, 200, 212) : SEC(r, C); leaf(L, [Math.cos(a) * R * k, Math.sin(a) * R * k, h * (.09 + t * .9) - k * R * .2], V.norm([Math.cos(a), Math.sin(a), 1]), TON(c, (.74 + .4 * t) * (.86 + r() * .28)), k > .93 ? 2 : r() < .5 ? 0 : 3, 8, .3 + t * .6); }
  for (let i = 0; i < 46; i++) { const t = r() * .8, a = r() * 6.28, R = h * .25 * Math.pow(1 - t, .82) * (1.05 + r() * .22) + .12; leaf(L, [Math.cos(a) * R, Math.sin(a) * R, h * (.05 + t * .88)], [0, 0, 1], TON(SEC(r, C), .8 + r() * .3), r() < .35 ? 3 : 2, 8, .4); }
}
function kavak(m, L, h, r, o = {}) { m.beam([0, 0, -.2], [0, 0, h * .9], .16, .05, rgb(128, 122, 110)); const C = o.renk || YAPRAK.kavak; const sy = o.seyrek || 0; for (let i = 0, n = Math.round(h * 24 * (1 - sy * .4)); i < n; i++) { let t = .14 + .86 * Math.pow(r(), .9); const a = r() * 6.283; if (sy) { t = .3 + t * .7; if (Math.sin(t * 21 + a * 2) + Math.sin(t * 9 - a) < -1.1 + sy * .5) continue; } const R = h * (.082 + sy * .042 * (.6 + .8 * Math.sin(t * 13 + a * 3))) * Math.sin(Math.min(1, t * 1.04) * 3 + .12) + .12, k = Math.sqrt(.3 + .7 * r()); leaf(L, [Math.cos(a) * R * k, Math.sin(a) * R * k, h * t], V.norm([Math.cos(a), Math.sin(a), .8]), TON(SEC(r, C), (.72 + .4 * t) * (.88 + r() * .24)), 0, 8, .5 + t * .9); } }
// İki ince gövde, tek ortak taç: tepesi seyrek, ortası dolgun, yaprağın arasından gök görünür. Yerel x ekranın sağıdır.
function ikizKavak(m, L, h, r, o = {}) {
  const G = rgb(206, 190, 160), C = o.renk || YAPRAK.kavak, R = h * .155; m.beam([-.3, 0, -.2], [-.46, 0, h * .8], .13, .06, G, { emis: .34 }); m.beam([.34, -.1, -.2], [.46, 0, h * .84], .13, .06, TON(G, .92), { emis: .34 }); m.beam([.34, 0, h * .3], [.95, .1, h * .44], .05, .03, G); m.beam([-.36, 0, h * .32], [-1, .1, h * .46], .05, .03, G);
  for (let i = 0, n = Math.round(h * 25); i < n; i++) { const t = Math.pow(r(), .86), a = r() * 6.283, k = Math.sqrt(.1 + .9 * r()), en = R * (t < .3 ? lerp(.62, 1, t / .3) : Math.pow(Math.max(0, 1 - Math.pow((t - .3) / .72, 2.1)), .62)) + .1, x = Math.cos(a) * en * k, y = Math.sin(a) * en * k, z = h * lerp(.41, 1, t); if (r() < smooth(.45, 1, t) * .42) continue; const dis = V.norm([Math.cos(a), Math.sin(a), .75]); leaf(L, [x - .25 * t, y, z], dis, r() < (o.uc ? .13 : 0) ? o.uc : TON(SEC(r, C), (.62 + .42 * t) * (.86 + r() * .28)), 0, 8, .3 + t * .7); }
  for (let i = 0; i < 9; i++) leaf(L, [.45 + r() * .7, r() * .4 - .2, h * (.2 + r() * .09)], [0, 0, 1], TON(SEC(r, C), 1.1), 0, 8, .2); // sağ gövdenin alçak sürgünü
}
// Çalı kataloğu: en, boy, damga sayısı, renkler, uç rengi oranı. Hepsi 1-3 piksellik tek yapraklardan.
const CALI = {
  cali: { R: 1.25, h: 1.5, n: 150, c: [rgb(66, 88, 40), rgb(88, 116, 54), rgb(48, 68, 32)], uc: rgb(126, 150, 74), p: .22 }, surunen: { R: 1.35, h: .75, n: 120, c: [rgb(56, 74, 40), rgb(76, 98, 52), rgb(42, 56, 32)], uc: rgb(104, 128, 68), p: .14, d: 1 },
  bodur: { R: .7, h: .85, n: 62, c: [rgb(52, 70, 40), rgb(64, 86, 46), rgb(38, 52, 32)], uc: rgb(92, 112, 60), p: .12 }, geven: { R: .72, h: .5, n: 54, c: [rgb(58, 66, 42), rgb(76, 84, 50), rgb(44, 50, 34)], uc: rgb(100, 106, 62), p: .15 },
  yosun: { R: .75, h: .85, n: 34, c: [rgb(104, 136, 70), rgb(120, 152, 80), rgb(90, 120, 60)], uc: rgb(136, 168, 92), p: .2, t: 0 }, kuru: { R: 1, h: .45, n: 44, c: [rgb(150, 108, 58), rgb(126, 88, 48), rgb(170, 126, 72)], uc: rgb(188, 146, 88), p: .2, d: 1 },
  ot: { R: 1.35, h: .7, n: 112, c: [rgb(92, 116, 44), rgb(74, 94, 38), rgb(112, 136, 54)], uc: rgb(168, 192, 96), p: .3, d: 1 }, katirtirnagi: { R: 1.35, h: 1.3, n: 135, c: [rgb(86, 80, 46), rgb(70, 64, 38), rgb(104, 96, 54)], uc: rgb(214, 206, 130), p: .3 },
  cimen: { R: 1.3, h: .62, n: 96, c: [rgb(74, 92, 44), rgb(66, 84, 42), rgb(84, 102, 50)], uc: rgb(104, 120, 62), p: .22, d: 1 },
  diken: { R: .42, h: 1.7, n: 46, c: [rgb(186, 150, 92), rgb(158, 124, 74), rgb(206, 174, 112)], uc: rgb(224, 196, 134), p: .24 }, yavsan: { R: 1.4, h: .8, n: 150, c: [rgb(86, 88, 70), rgb(66, 68, 54), rgb(108, 110, 90)], uc: rgb(188, 188, 160), p: .22, d: 1 }, cal: { R: .9, h: .6, n: 62, c: [rgb(80, 76, 66), rgb(60, 56, 52), rgb(98, 92, 80)], uc: rgb(120, 112, 98), p: .1 }
};
function cali(L, tip, r, k = 1) {
  const T = CALI[tip], ob = T.d ? Array.from({ length: 6 }, () => { const a = r() * 6.28, q = Math.sqrt(r()) * T.R; return [Math.cos(a) * q, Math.sin(a) * q]; }) : null;
  for (let i = 0; i < T.n * k; i++) { let a = r() * 6.283, w = r(), q = Math.cbrt(.25 + .75 * r()), x, y, z; if (ob) { const o = ob[i % 6]; x = o[0] + (r() - .5) * .6; y = o[1] + (r() - .5) * .6; z = r() * T.h * (.6 + .4 * (i % 6) / 5); } else { const s = Math.sqrt(1 - w * w); x = Math.cos(a) * s * T.R * q; y = Math.sin(a) * s * T.R * q; z = w * T.h * q; } const u = z / T.h; leaf(L, [x * k, y * k, z * k + .1], V.norm([x * .5, y * .5, .9]), r() < T.p * (.4 + u * 1.2) ? T.uc : TON(SEC(r, T.c), .72 + .42 * u), T.t === 0 ? 0 : 2, 8, .35); }
}
// Üretilmiş bitkiyi x,y,z noktasına a dönüşüyle ekler.
function dik(hedef, L, x, y, z, a = 0) { const c = Math.cos(a), s = Math.sin(a); for (let i = 0; i < L.length; i += STRIDE) hedef.push(x + L[i] * c - L[i + 1] * s, y + L[i] * s + L[i + 1] * c, z + L[i + 2], L[i + 3] * c - L[i + 4] * s, L[i + 3] * s + L[i + 4] * c, L[i + 5], L[i + 6], L[i + 7], L[i + 8], L[i + 9], L[i + 10], L[i + 11], L[i + 12]); }
// Yapraksız ağaç: gövde üçe dörde ayrılır, uçlar ince ince dağılır; yağmurda gövde koyu
function ciplak(m, L, h, r, o = {}) {
    const G = o.govde || rgb(70, 62, 58), dal = (a, y, u, R, n) => { const b = [a[0] + y[0] * u, a[1] + y[1] * u, a[2] + y[2] * u]; m.beam(a, b, R, R * .62, TON(G, n > 1 ? 1 : 1.18)); if (!n) return; const k = n > 1 ? 3 : 2 + (r() < .5 ? 1 : 0); for (let i = 0; i < k; i++) { const q = r() * 6.283, s = .42 + r() * .5; dal(b, V.norm([y[0] + Math.cos(q) * s, y[1] + Math.sin(q) * s, y[2] * .9 + .12]), u * (.6 + r() * .22), R * .56, n - 1); } };
    if (o.kavak) { m.beam([0, 0, -.2], [0, 0, h], .15, .04, TON(G, 1.35)); for (let i = 0; i < 26; i++) { const z = h * (.18 + .78 * i / 26), q = i * 2.4 + r(), u = h * .11 * (1.15 - z / h) + .25; m.beam([0, 0, z], [Math.cos(q) * u * .55, Math.sin(q) * u * .55, z + u * 1.7], .05, .03, TON(G, 1.25)); } return; }
    dal([0, 0, -.2], V.norm([(r() - .5) * .2, (r() - .5) * .2, 1]), h * .36, h * .034, 3); }
