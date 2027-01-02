// Araç kataloğu: gövdeler ezilebilir ızgaralardan kurulur; z=0 yer düzlemidir, sonra ağırlık merkezine kaydırılır.
const CAM = rgb(44, 66, 96), CAM2 = rgb(70, 100, 135), PLASTIK = rgb(34, 35, 42), ALTI = rgb(20, 20, 24);
const lerp = (a, b, t) => a + (b - a) * t, shade = (c, k) => c.map(v => clamp(v * k, 0, 1));
const prof = (pts, x) => { for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) return lerp(pts[i - 1][1], pts[i][1], (x - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0])); return pts[pts.length - 1][1]; };
const seq = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);

function saloon(paint, o = {}) {
  const L = o.L || 4.25, W = o.W || 1.72, h = L / 2, hw = W / 2, s = new Shape(), van = o.wagon;
  const top = o.top ? o.top(h) : [[-h, .86], [-h + .5, .93], [.6, .95], [1.1, .88], [h, .74]], TP = o.tampon || rgb(120, 122, 128);
  s.grid(seq(-h, h, 9), [-1, -.45, .45, 1], [0, .34, 1], (x, y, w) => { const e = Math.pow(Math.abs(x) / h, 6), half = hw * (1 - .1 * e) * (w ? 1 : .93); return [x + (w === 0 ? -Math.sign(x) * .1 * e : 0), y * half, lerp(.27, prof(top, x), w)]; },
    (f, i, j) => f === 'alt' ? ALTI : f === 'ust' ? { c: o.serit && j === 1 ? o.serit : paint, pan: i > 5 ? 'kaput' : i < 2 && !van ? 'bagaj' : 0 } : (f === 'sag' || f === 'sol') ? { c: j === 0 ? o.etek || shade(paint, .55) : paint, pan: i === 4 || i === 5 ? f : 0 }
      : f === 'on' ? (j === 0 ? { c: TP } : i === 1 ? PLASTIK : { c: rgb(255, 244, 214), tag: i ? 'farL' : 'farR' })
        : (j === 0 ? { c: TP } : i === 1 ? paint : { c: rgb(226, 40, 34), tag: 'stop' }));
  const [b0, b1, t0, t1] = o.cam || [van ? -h + .12 : -1.16, .8, van ? -h + .4 : -.88, .16], z1 = o.h || (van ? 1.42 : 1.33);
  s.grid([0, .1, .48, .56, .9, 1], [-1, -.3, .3, 1], [0, 1], (u, y, w) => [lerp(lerp(b0, b1, u), lerp(t0, t1, u), w), y * lerp(hw * .92, hw * .7, w), lerp(o.bel || .88, z1, w)],
    (f, i) => f === 'alt' ? null : f === 'ust' ? (o.roof || paint) : (f === 'sag' || f === 'sol') ? (i === 0 || i === 2 || i === 4 ? paint : CAM) : { c: CAM, tag: f === 'on' && i === 0 ? 'yansi' : 'cam' });
  if (o.taksi) s.box(-.35, -.32, z1, .0, .32, z1 + .2, rgb(255, 214, 92), { tag: 'tabela' });
  if (o.port) { for (const y of [-.5, .5]) s.box(-1.1, y - .05, z1, .15, y + .05, z1 + .09, PLASTIK); }
  return { s, L, W, H: z1, paint, mentese: { kaput: .71, bagaj: -1.18, kapi: .71 }, m: o.m || 1150, com: .52, wb: L * .305, track: hw - .1, r: o.r || .33, sag: .17, damp: .2, rest: .42, power: o.power || 6.2, vmax: 34 };
}
function minibus(paint, stripe, o = {}) {
  const L = 5.7, W = 2, h = L / 2, s = new Shape(), top = [[-h, 2.32], [1.6, 2.36], [2.15, 2.2], [h, 1.2]];
  s.grid([-h, -2.1, -1.3, -.5, .3, 1.1, 1.9, 2.35, h], [-1, -.4, .4, 1], [0, .22, .5, .82, 1], (x, y, w) => { const t = prof(top, x); return [x - (x === h ? w * .25 : 0), y * (w > .4 ? lerp(1, .88, (w - .4) / .6) : 1), lerp(.32, t, w)]; },
    (f, i, j) => f === 'alt' ? ALTI : f === 'ust' ? (i >= 6 ? { c: CAM2, tag: 'cam' } : paint) : (f === 'sag' || f === 'sol') ? (j === 2 && i > (o.panel ? 5 : 0) && i < 7 ? (i === 6 ? CAM2 : CAM) : j === 1 ? stripe : j === 0 ? shade(stripe, .7) : paint)
      : f === 'on' ? (j === 0 ? PLASTIK : j === 1 && i !== 1 ? { c: rgb(255, 244, 214), tag: i ? 'farL' : 'farR' } : paint) : (j === 2 ? { c: CAM, tag: 'cam' } : j === 1 && i !== 1 ? { c: rgb(226, 40, 34), tag: 'stop' } : j === 0 ? PLASTIK : paint));
  if (!o.panel) s.box(1.2, -.55, 2.34, 1.5, .55, 2.6, rgb(255, 224, 140), { tag: 'tabela' });
  return { s, L, W, H: 2.36, m: 2300, com: .85, wb: 1.75, track: .88, r: .38, sag: .19, damp: .17, rest: .46, power: 5, vmax: 28 };
}
function kamyon(cab, box, stripe) {
  const L = 8, W = 2.4, s = new Shape(), grey = rgb(52, 54, 62);
  s.box(-3.95, -.5, .62, 3.6, .5, .98, grey);
  s.grid(seq(-4, 1.75, 6), [-1.2, -.4, .4, 1.2], [0, .16, .3, 1], (x, y, w) => [x, y, lerp(1.02, 3.3, w)], (f, i, j) => f === 'alt' ? ALTI : f === 'ust' ? shade(box, 1.08) : (f === 'sag' || f === 'sol') ? (j === 1 ? stripe : box) : f === 'arka' ? (j === 0 ? (i !== 1 ? { c: rgb(226, 40, 34), tag: 'stop' } : grey) : shade(box, i === 1 ? .8 : .92)) : box);
  s.grid([1.95, 2.35, 3.1, 4], [-1.12, -.4, .4, 1.12], [0, .3, .52, .9, 1], (x, y, w) => [x - (x === 4 ? Math.max(0, w - .5) * .7 : 0), y * (w > .85 ? .93 : 1), lerp(.5, 2.7, w)],
    (f, i, j) => f === 'alt' ? ALTI : f === 'ust' ? cab : (f === 'sag' || f === 'sol') ? (j === 2 && i === 1 ? CAM2 : j === 0 ? shade(cab, .5) : cab) : f === 'on' ? (j === 0 ? (i === 1 ? PLASTIK : { c: rgb(255, 244, 214), tag: i ? 'farL' : 'farR' }) : j === 1 ? (i === 1 ? grey : cab) : j === 2 ? { c: CAM2, tag: 'cam' } : cab) : cab);
  for (const y of [-.75, 0, .75]) s.box(3.05, y - .09, 2.7, 3.2, y + .09, 2.82, rgb(255, 168, 60), { tag: 'tabela' });
  return { s, L, W, H: 3.3, m: 7800, com: 1.05, wb: [2.95, -2.1, -3.05], track: 1.02, r: .5, sag: .22, damp: .15, rest: .54, power: 3.6, vmax: 25 };
}
// Akaryakıt tankeri: kamyon şasisi üstünde oval tank. Kare kesit elipse yuvarlanır, bölme halkaları ve üst geçit okunur.
function cip(boya, branda) { // arazi cipi: açık çamurluk, dik ızgara, bez tente, arkada yedek teker
  const s = new Shape(), K = shade(boya, .72), C = rgb(120, 126, 118);
  s.grid([-1.72, -.7, .3, 1.7], [-.62, -.2, .2, .62], [.46, .72, 1.02], (x, y, w) => [x, y * (x > .3 ? .8 : 1.12), w], (f, i, j) => f === 'alt' ? ALTI : f === 'on' ? (j === 1 ? (i === 1 ? K : { c: rgb(255, 244, 214), tag: i ? 'farL' : 'farR' }) : PLASTIK) : f === 'arka' ? (j === 0 && i !== 1 ? { c: rgb(226, 40, 34), tag: 'stop' } : K) : f === 'ust' ? { c: shade(boya, 1.1), pan: i === 2 ? 'kaput' : 0 } : j ? boya : K);
  for (const y of [-1, 1]) { s.box(.62, y * .62 - .14, .84, 1.72, y * .62 + .14, .94, K); s.box(-1.6, y * .7 - .1, .84, -.6, y * .7 + .1, .94, K); }
  s.grid([-1.66, -.75, .1, .3], [-.68, 0, .68], [1.02, 1.12, 1.52, 1.72], (x, y, w) => [x + (x > .2 ? -(w - 1.02) * .2 : 0), y * (w > 1.6 ? .9 : 1), w], (f, i, j) => f === 'ust' ? shade(branda, 1.15) : f === 'alt' ? null : f === 'on' ? (j === 1 ? { c: CAM, tag: 'yansi' } : boya) : (f === 'sag' || f === 'sol') && j === 1 && i < 2 ? CAM : branda);
  s.box(-1.92, -.32, .66, -1.72, .32, 1.28, ALTI);
  return { s, L: 3.6, W: 1.6, H: 1.72, paint: boya, mentese: { kaput: .3, bagaj: -1.6, kapi: .3 }, m: 1200, com: .6, wb: 1.12, track: .64, r: .37, sag: .17, damp: .2, rest: .44, power: 6, vmax: 26 };
}
function tanker(cab, tank, serit) {
  const t = kamyon(cab, tank, serit), s = t.s, G = rgb(58, 60, 68), n = 10, X = [-4.05, -3.9, -3.2, -2.5, -1.8, -1.1, -.4, .3, 1, 1.5, 1.65]; s.v.length = s.q.length = 0; const tam = kamyon(cab, tank, serit).s;
  { const ilk = tam.q.findIndex(q => q.i.some(i => tam.v[i][0] > 1.9 && tam.v[i][2] > 1.5)), kab = tam.q.filter((q, k) => q.i.every(i => tam.v[i][0] > 1.9)), sas = tam.q.slice(0, 6), al = q => ({ ...q, i: q.i.map(i => s.v.push(tam.v[i].slice()) - 1) }); for (const q of sas.concat(kab)) s.q.push(al(q)); }
  s.grid(X, [-1, -.55, 0, .55, 1], [-1, -.55, 0, .55, 1], (x, y, w) => { const e = x < -4 || x > 1.6 ? .8 : 1; return [x, y * Math.sqrt(1 - w * w / 2) * 1.2 * e * 1.12, 2.02 + w * Math.sqrt(1 - y * y / 2) * 1.0 * e * 1.1]; },
    (f, i, j) => f === 'arka' || f === 'on' ? (f === 'arka' && j === 1 && (i === 1 || i === 2) ? rgb(244, 128, 30) : shade(tank, .84)) : f === 'alt' ? shade(tank, .5) : i === 3 || i === 6 ? shade(tank, .8) : i > 3 && i < 7 && (f === 'ust' || (f === 'sag' || f === 'sol') && j === 3) ? { c: tank, tag: 'yirt' } : (f === 'sag' || f === 'sol') && j === 2 ? serit : f === 'ust' && (j === 1 || j === 2) ? shade(tank, 1.05) : tank);
  for (const x of [-3, -1.2, .6]) s.box(x - .28, -.28, 3.05, x + .28, .28, 3.25, G); s.box(-3.8, .34, 3.02, 1.3, .46, 3.12, G); // kapaklar, geçit
  for (const y of [-1, 1]) { s.box(-4.12, y * .9 - .16, .8, -3.98, y * .9 + .16, 1.04, rgb(226, 40, 34), { tag: 'stop' }); s.box(-1.6, y * 1.02 - .1, .62, 1.4, y * 1.02 + .1, .98, G); } s.box(3.98, -.36, .62, 4.06, .36, .92, rgb(244, 128, 30));
  return { ...t, H: 3.25, m: 8600, com: 1.15 };
}
function itfaiye() { // kamyondan: yanlarda kepenkli dolaplar, üstte merdiven ve makara
  const K = rgb(196, 44, 38), G = rgb(196, 200, 204), t = kamyon(K, rgb(186, 40, 36), rgb(232, 230, 222)), s = t.s; for (const v of s.v) if (v[0] < 1.9 && v[2] > 1.05) v[2] = 1.02 + (v[2] - 1.02) * .82;
  for (const y of [-1, 1]) for (const x of [-3.3, -1.7, -.1]) { const a = y * 1.2, b = y * 1.24; s.box(x - .62, Math.min(a, b), 1.72, x + .62, Math.max(a, b), 2.6, rgb(150, 154, 160)); s.box(x - .62, Math.min(a, b) - .005, 1.72, x + .62, Math.max(a, b) + .005, 1.86, rgb(92, 96, 104)); }
  for (const y of [-.62, -.02]) s.box(-3.9, y, 3.02, 2.9, y + .14, 3.2, G); for (let x = -3.6; x < 2.8; x += .8) s.box(x, -.5, 3.04, x + .2, 0, 3.16, G); s.box(-3.4, .45, 2.9, -2.4, 1, 3.24, rgb(214, 176, 84)); return { ...t, m: 8200 };
}
// Çamurluk boşluğu: tekerin arkasında gövdeye açılmış koyu yarım daire; teker bunun önünde görünür
function camurluk(s, xs, W, r, alt) { const c = rgb(15, 15, 19), R = r + .09, N = 7; for (const y of [-1, 1]) for (const x of xs) { const A = Math.asin((r - alt) / R), P = i => { const a = -A + (Math.PI + 2 * A) * i / N; return s.v.push([x + Math.cos(a) * R, y * (W + .012), r + Math.sin(a) * R]) - 1; }, o = s.v.push([x, y * (W + .012), r]) - 1, K = [...Array(N + 1).keys()].map(P); for (let i = 0; i < N; i++) s.q.push({ i: y > 0 ? [o, K[i + 1], K[i], o] : [o, K[i], K[i + 1], o], c, temiz: 1 }); s.q.push({ i: y > 0 ? [o, K[0], K[N], o] : [o, K[N], K[0], o], c, temiz: 1 }); } }
function otobus(a, b) { // şehirler arası: camlar gece içeriden yanar
  const L = 10.6, W = 2.4, h = L / 2, s = new Shape(), n = 11;
  s.grid(seq(-h, h, n), [-1.2, -.45, .45, 1.2], [0, .2, .42, .74, 1], (x, y, w) => [x - (x === h ? Math.max(0, w - .3) * .5 : 0), y * (w > .8 ? .93 : 1), lerp(.42, 3.15, w)],
    (f, i, j) => f === 'alt' ? ALTI : f === 'ust' ? (i % 4 === 2 ? shade(a, .86) : a) : (f === 'sag' || f === 'sol') ? (j === 2 ? { c: i % 2 ? rgb(255, 214, 140) : rgb(238, 190, 118), tag: 'ic' } : j === 1 ? b : j === 0 ? shade(a, .62) : a)
      : f === 'on' ? (j === 0 ? (i === 1 ? PLASTIK : { c: rgb(255, 244, 214), tag: i ? 'farL' : 'farR' }) : j === 2 || j === 1 && i === 1 ? { c: CAM2, tag: 'cam' } : j === 3 && i === 1 ? { c: rgb(255, 206, 110), tag: 'tabela' } : b) : (j === 1 && i !== 1 ? { c: rgb(226, 40, 34), tag: 'stop' } : j === 2 ? { c: CAM, tag: 'cam' } : a));
  camurluk(s, [3.3, -2.6, -3.5], 1.2, .48, .42);
  return { s, L, W, H: 3.15, m: 9500, com: 1.05, wb: [3.3, -2.6, -3.5], track: 1.08, jant: 1, r: .48, sag: .2, damp: .17, rest: .5, power: 3.8, vmax: 27 };
}
// Yeni model yolcu otobüsü: beyaz gövde, boydan koyu cam, siyah kocaman ön cam, kulak gibi sarkan aynalar. Yazısını sahne koyar (yanYazi)
function yeniOtobus(a = rgb(224, 226, 230)) {
  const L = 12.2, W = 2.5, h = L / 2, s = new Shape(), KOYU = rgb(26, 32, 44), KOYU2 = rgb(34, 42, 58), SIYAH = rgb(20, 21, 27), G = TON(a, .8), xs = [-h, -5.3, -4.2, -3.1, -2, -.9, .2, 1.3, 2.4, 3.3, 3.95, 5.1, h];
  const zs = [0, .16, .30, .515, .875, 1];
  s.grid(xs, [-W / 2, -.5, .5, W / 2], zs, (x, y, w) => { const e = x === 3.3 || x === 3.95 ? -(w - .515) * 1.5 * (w > .3 ? 1 : 0) : 0, on = x === h ? Math.max(0, w - .3) * 1.05 : 0; return [x + e - on, y * (w > .9 ? .9 : 1) * (x === h && Math.abs(y) > 1 ? .93 : 1), lerp(.36, 3.5 - (x === h ? .12 : 0), w)]; },
    (f, i, j) => f === 'alt' ? ALTI : f === 'ust' ? (i > 10 ? SIYAH : i % 4 === 2 ? TON(a, .95) : a)
      : f === 'sag' || f === 'sol' ? (i === 11 ? (j > 1 ? SIYAH : a) : i === 10 ? (j > 3 ? a : j > (f === 'sag' ? 0 : 2) ? KOYU2 : a) : i === 9 ? a : j === 3 ? (i % 3 === 1 ? KOYU2 : KOYU) : j === 0 ? G : a)
        : f === 'on' ? (j === 0 ? (i === 1 ? PLASTIK : a) : j === 1 ? (i === 1 ? a : { c: rgb(255, 244, 214), tag: i ? 'farL' : 'farR' }) : j === 4 && i === 1 ? { c: rgb(255, 206, 110), tag: 'tabela' } : j === 2 ? SIYAH : KOYU)
          : (j === 0 ? PLASTIK : j === 1 ? (i === 1 ? G : { c: rgb(226, 40, 34), tag: 'stop' }) : j === 3 ? KOYU : a));
  s.box(-3.4, -.75, 3.48, -.8, .75, 3.72, TON(a, .82), { top: TON(a, .9) }); s.box(1, -.4, 3.48, 1.9, .4, 3.6, TON(a, .8));
  for (const y of [-1, 1]) { s.box(5.3, y > 0 ? 1.05 : -1.42, 3.0, 5.95, y > 0 ? 1.42 : -1.05, 3.12, a); s.box(5.9, y > 0 ? 1.2 : -1.44, 2.3, 6.12, y > 0 ? 1.44 : -1.2, 3.08, SIYAH); }
  camurluk(s, [3.05, -2.9, -3.95], W / 2, .47, .36); for (const q of s.q) q.temiz = 1;
  return { s, L, W, H: 3.5, m: 9500, com: 1.1, wb: [3.05, -2.9, -3.95], track: 1.13, jant: 1, r: .47, sag: .2, damp: .17, rest: .5, power: 3.8, vmax: 27, yeni: 1, kapi: 4.5 };
}
// Eski köy minibüsü: kısa kaput, köşeli yüksek kasa, yuvarlak farlar, geniş ızgara, tepede demir portbagaj
function burunlu(boya) {
  const L = 4.9, W = 2.02, h = L / 2, hw = W / 2, B = 1.5, T = 2.4, s = new Shape(), K = shade(boya, .74), A = shade(boya, 1.06), KR = rgb(156, 151, 140), DM = rgb(74, 62, 56), BY = rgb(255, 246, 220), TU = rgb(232, 112, 30), CM = rgb(52, 62, 76), CM2 = rgb(96, 116, 132), ust = [[-h, B], [1.36, B], [1.5, 1.52], [2.25, 1.5], [h, 1.44]];
  s.grid([-h, -2.28, -.72, .5, 1.36, 1.5, 2.25, h], [-1, -.66, .66, 1], [0, .1, .66, .7, 1], (x, y, w) => { const u = x === h ? 1 : x === 2.25 ? .2 : x === -h ? .8 : 0; return [x, y * hw * (1 - .04 * u) * (w < .05 ? .96 : w > .95 ? .98 : 1), lerp(.5, prof(ust, x), w)]; },
    (f, i, j) => f === 'alt' ? ALTI : f === 'ust' ? (i > 4 ? (j === 1 ? A : shade(boya, .96)) : boya) : f === 'sag' || f === 'sol' ? (j === 0 ? K : j === 2 ? shade(boya, .8) : boya) : j === 0 ? PLASTIK : boya);
  // kasa: camlar büyük, direkler ve tavan bandı ince; ön cam boydan boya
  s.grid([-2.42, -2.24, -1.52, -1.45, -.8, -.7, .4, .5, .78, .84, 1.3, 1.44], [-1, -.91, .91, 1], [0, .05, .73, .87, 1], (x, y, w) => [x - Math.max(0, x - .5) * .6 * Math.min(w, .9) + (x < -2.3 ? Math.max(0, w - .1) * .24 : 0), y * hw * (w > .95 ? .72 : lerp(.98, .89, w)), lerp(B - .02, T, w)],
    (f, i, j) => f === 'alt' ? null : f === 'ust' ? A : f === 'sag' || f === 'sol' ? (j === 1 && [1, 3, 5, 7, 9].includes(i) ? { c: i > 6 ? CM2 : CM, temiz: 1 } : j === 1 && i === 8 ? { c: KR, temiz: 1 } : j === 2 ? shade(boya, .88) : boya) : (j === 1 || j === 2 && f === 'on') && i === 1 ? { c: f === 'on' ? CM2 : CM, tag: 'cam' } : boya);
  // yüz: kaput ağzındaki kara şerit, boydan açık gri ızgara, köşelerde yuvarlak farlar, kalın tampon
  const o = { temiz: 1 }, N = h; s.box(N - .03, -.98, .62, N + .03, .98, 1.06, KR); for (const z of [.67, .785, .9]) s.box(N + .02, -.6, z, N + .045, .6, z + .055, rgb(70, 68, 68), o); s.box(N - .03, -.58, 1.15, N + .03, .58, 1.28, PLASTIK, o);
  for (const [y, t] of [[-.8, 'farR'], [.8, 'farL']]) { for (const [a, b] of [[.18, .1], [.1, .18]]) s.box(N - .1, y - a, 1.27 - b, N + .05, y + a, 1.27 + b, rgb(96, 92, 84), o); for (const [a, b] of [[.125, .065], [.065, .125]]) s.box(N + .03, y - a, 1.27 - b, N + .09, y + a, 1.27 + b, BY, { tag: t }); s.box(N, y - .09, .78, N + .07, y + .09, .95, TU, o); }
  s.box(N - .05, -1.03, .4, N + .17, 1.03, .56, KR); s.box(N + .16, -.26, .41, N + .19, .26, .54, rgb(232, 230, 222), o); s.box(-N - .12, -1, .42, -N + .03, 1, .54, KR); for (const y of [-.88, .88]) s.box(-N - .04, y - .07, .78, -N + .03, y + .07, 1.02, rgb(214, 40, 34), { tag: 'stop' });
  for (const y of [-1, 1]) { const e = (a, b) => [Math.min(y * a, y * b), Math.max(y * a, y * b)], [a, b] = e(.9, 1.06), [c, d] = e(.99, 1.022), [u, v] = e(.98, 1.14); s.box(1.66, a, 1.46, 1.69, b, 1.64, rgb(120, 118, 112), o); s.box(1.64, u, 1.61, 1.69, v, 1.72, KR, o); s.box(.58, c, 1.3, .74, d, 1.34, KR, o); for (const x of [.45, -.75]) s.box(x - .012, c, .5, x + .012, d, B, rgb(112, 92, 52), o); }
  // portbagaj: alçak iki ray, ayaklar, tabanda çıtalar
  const R0 = -2.05, R1 = .42, Z = [T + .05, T + .2]; for (const y of [-.66, .66]) { for (const z of Z) s.box(R0, y - .022, z, R1, y + .022, z + .04, DM, o); for (let x = R0; x <= R1 + .01; x += .617) s.box(x - .022, y - .022, T - .06, x + .022, y + .022, T + .22, DM, o); } for (const x of [R0, R1]) for (const z of Z) s.box(x - .022, -.66, z, x + .022, .66, z + .04, DM, o); for (let x = R0 + .41; x < R1 - .1; x += .41) s.box(x - .025, -.66, T + .04, x + .025, .66, T + .075, DM, o);
  camurluk(s, [1.68, -1.36], hw, .36, .5);
  return { s, L, W, H: T, paint: boya, m: 1900, com: .8, wb: [1.68, -1.36], track: .95, jant: 2, r: .37, sag: .17, damp: .18, rest: .44, power: 4.6, vmax: 25 };
}
const TAHTA = rgb(134, 100, 66), YUKLER = [null, [rgb(206, 172, 96), .62], [rgb(150, 106, 66), .4], [rgb(92, 104, 78), .5], [rgb(176, 78, 60), .34]]; // saman, kasa, branda, tuğla
function pikap(paint, o = {}) { // önde kabin, arkada açık kasa; kasada yük
  const t = saloon(paint, { L: 4.9, W: 1.76, h: 1.72, bel: .96, top: h => [[-h, .94], [.9, 1], [1.5, .96], [h, .86]], cam: [-.3, 1.02, -.22, .52], m: 1550, r: .38, power: 5.4, ...o }), s = t.s, K = TON(paint, .5);
  for (const q of s.q) if (q.pan === 'bagaj') { q.pan = 0; q.c = K; } s.box(-2.36, -.8, .92, -.4, .8, .97, K); for (const y of [-.86, .78]) s.box(-2.42, y, .9, -.36, y + .08, 1.24, paint); s.box(-2.44, -.86, .9, -2.36, .86, 1.22, paint); s.box(-.44, -.8, .96, -.36, .8, 1.72, K);
  const Y = YUKLER[o.yuk || 0]; if (Y) for (const [a, b] of [[-2.2, -1.36], [-1.28, -.52]]) s.box(a, -.68, .96, b, .66, 1.02 + Y[1] * (a < -2 ? 1 : .8), Y[0], { top: TON(Y[0], 1.12), temiz: 1 }); return { ...t, mentese: null, H: 1.72 };
}
function kamyonet(cab, o = {}) { // küçük eski kamyon: yuvarlak burun, tahta kasa
  const s = new Shape(), G = rgb(58, 56, 60), T = TAHTA; s.box(-2.9, -.42, .5, 2.4, .42, .74, G);
  s.grid([.95, 1.3, 2.0, 2.9], [-.92, -.34, .34, .92], [0, .3, .5, .88, 1], (x, y, w) => [x - (x > 2.5 ? Math.max(0, w - .45) * 1.5 : 0), y * (w > .85 ? .9 : 1), lerp(.42, 2.1, w)], (f, i, j) => f === 'alt' ? ALTI : f === 'sag' || f === 'sol' ? (j === 2 && i === 1 ? CAM2 : j === 0 ? shade(cab, .55) : cab) : f === 'on' ? (j === 0 ? (i === 1 ? PLASTIK : { c: rgb(255, 244, 214), tag: i ? 'farL' : 'farR' }) : j === 1 ? (i === 1 ? G : cab) : j === 2 ? { c: CAM2, tag: 'cam' } : cab) : cab);
  s.box(-2.95, -1, .86, .85, 1, .98, T); for (const y of [-1.02, .94]) for (const z of [1, 1.28]) s.box(-2.95, y, z, .85, y + .08, z + .2, TON(T, z > 1.1 ? 1.1 : .86)); for (const x of [-2.98, .78]) for (const z of [1, 1.28]) s.box(x, -1, z, x + .08, 1, z + .2, TON(T, z > 1.1 ? 1.06 : .82)); for (const y of [-.8, .66]) s.box(-3, y, .6, -2.92, y + .16, .82, rgb(226, 40, 34), { tag: 'stop' });
  const Y = YUKLER[o.yuk || 0]; if (Y) for (let i = 0; i < 3; i++) s.box(-2.75 + i * 1.18, -.86, .98, -1.68 + i * 1.18, .86, 1.36 + Y[1] * (i % 2 ? .9 : .6), TON(Y[0], .92 + i * .06), { top: TON(Y[0], 1.14), temiz: 1 });
  return { s, L: 5.9, W: 1.95, H: 2.1, m: 2500, com: .82, wb: 1.8, track: .84, r: .4, sag: .2, damp: .17, rest: .48, power: 4.4, vmax: 20 };
}
function traktor(c, o = {}) { // iri arka teker, çamurluklar, gölgelik, üstünde sürücüsü
  const s = new Shape(), G = rgb(60, 58, 60), F = rgb(214, 206, 190); s.box(-.95, -.3, .62, 1.5, .3, .86, G); s.box(.1, -.3, .84, 1.62, .3, 1.42, c); s.box(1.62, -.27, .8, 1.68, .27, 1.36, G); for (const [y, t] of [[-.27, 'farR'], [.13, 'farL']]) s.box(1.66, y, 1.12, 1.72, y + .14, 1.28, rgb(255, 244, 214), { tag: t });
  for (const y of [-.86, .5]) { s.box(-1.35, y, 1.34, -.15, y + .36, 1.44, c); s.box(-1.42, y, .92, -1.32, y + .36, 1.4, c); s.box(-1.48, y + .08, 1.1, -1.42, y + .26, 1.24, rgb(226, 40, 34), { tag: 'stop' }); } s.box(-1, -.26, 1, -.4, .26, 1.12, G); s.box(-1.05, -.26, 1.1, -.95, .26, 1.5, G); s.box(.02, -.04, 1.4, .1, .04, 2.05, G);
  const U = o.ust || rgb(92, 104, 126); if (!o.bos) { s.box(-.86, -.22, 1.12, -.5, .22, 1.66, U, { temiz: 1 }); s.box(-.78, -.14, 1.66, -.5, .14, 1.92, rgb(222, 178, 146), { temiz: 1 }); s.box(-.8, -.17, 1.84, -.42, .17, 1.98, rgb(58, 48, 46), { temiz: 1 }); s.box(-.5, -.3, 1.36, -.05, -.18, 1.48, U, { temiz: 1 }); s.box(-.5, .18, 1.36, -.05, .3, 1.48, U, { temiz: 1 }); }
  if (o.golge !== 0) { for (const x of [-1.28, .0]) for (const y of [-.5, .44]) s.box(x, y, 1.4, x + .06, y + .06, 2.36, G); s.box(-1.45, -.62, 2.34, .2, .62, 2.42, F, { temiz: 1 }); }
  return { s, L: 3.3, W: 1.8, H: 1.7, m: 1900, com: .72, wb: [1.15, -.75], track: .74, r: .62, tek: [.38, .66], sag: .12, damp: .22, rest: .34, power: 3.4, vmax: 8.5 };
}
// Renk ailesi: ESK soluk eski boyalar, YNI bugünün renkleri. YAS: 0 yeni, 1 kullanılmış, 2 boyası dökük, 3 hurda, 4 güneşte yanmış köy aracı; ilk sayı hikâye araçlarının yaşıdır.
const ESK = [[214, 204, 178], [172, 64, 50], [78, 112, 134], [94, 120, 86], [198, 152, 64], [222, 214, 200], [124, 78, 54], [66, 88, 122], [160, 164, 162], [202, 122, 70]].map(c => rgb(...c)), YNI = [[238, 238, 240], [40, 42, 50], [158, 162, 168], [184, 34, 36], [44, 78, 142], [96, 100, 110], [208, 212, 216], [150, 96, 44]].map(c => rgb(...c));
const YAS = { sedan: [0, 0, 1], lacivert: [0, 0, 1], beyaz: [0, 1], dolu: [0], suv: [0, 0, 1], spor: [0], hac: [0, 1, 1], sahin: [0, 1, 1, 2], dogan: [1, 1, 2], toros: [1, 1, 2, 2], murat: [1, 2, 2, 3], cip: [1, 2], steysin: [1, 2, 2], eski: [2, 2, 3], burunlu: [2, 1, 2], turuncu: [1, 1, 2], tosbaga: [2, 0, 1, 2], kutu: [2, 2, 3], pikap: [2, 1, 2, 3], kamyonet: [2, 2, 3], traktor: [2, 1, 2, 3], panelvan: [1, 0, 2], taksi: [0, 1], dolmus: [1, 1, 2], kamyon: [1, 1, 2], otobus: [0, 1], tanker: [1], itfaiye: [0], hurda: [3] }, YENI = new Set(['sedan', 'lacivert', 'beyaz', 'suv', 'spor', 'hac', 'panelvan']), SABIT = new Set(['taksi', 'dolu', 'tanker', 'itfaiye', 'cip', 'otobus', 'kamyon']);
const KATALOG = {
  sahin: (c = rgb(236, 234, 226)) => saloon(c, { roof: rgb(34, 36, 42) }), eski: (c = rgb(214, 204, 178), r) => minibus(c, r ? ESK[(r() * ESK.length) | 0] : rgb(64, 138, 142)), otobus: (c, r, o) => o && o.yeni ? yeniOtobus(o.a) : otobus(o && o.a || rgb(232, 228, 218), o && o.b || rgb(150, 44, 46)),
  burunlu: (c = rgb(232, 194, 50)) => burunlu(c),
  toros: (c = rgb(226, 224, 214)) => saloon(c, { L: 4.3, etek: rgb(64, 62, 64), tampon: rgb(70, 70, 74) }), murat: (c = rgb(206, 204, 196)) => saloon(c, { L: 4.15, h: 1.38, tampon: rgb(92, 92, 96) }), cip: (c) => c ? cip(c, TON(c, .8)) : cip(rgb(84, 92, 62), rgb(62, 68, 50)),
  beyaz: (c = rgb(246, 226, 202)) => saloon(c), dolu: () => saloon(rgb(238, 236, 230), { taksi: 1 }),
  dogan: (c = rgb(226, 82, 72)) => saloon(c), taksi: () => saloon(rgb(240, 180, 34), { taksi: 1 }), sedan: (c = rgb(206, 212, 220)) => saloon(c), lacivert: (c = rgb(58, 92, 138)) => saloon(c, { L: 4.4 }),
  steysin: (c = rgb(74, 116, 84)) => saloon(c, { wagon: 1, port: 1, L: 4.4, m: 1300 }), turuncu: (c = rgb(222, 104, 38)) => saloon(c, { L: 3.9, wagon: 1, m: 950, h: 1.46 }),
  tanker: () => tanker(rgb(196, 62, 44), rgb(222, 218, 206), rgb(206, 70, 44)), itfaiye: () => itfaiye(),
  dolmus: (c = rgb(228, 226, 214)) => minibus(c, rgb(52, 98, 160)), kamyon: () => kamyon(rgb(214, 150, 44), rgb(214, 216, 214), rgb(178, 44, 40)),
  kutu: (c = rgb(198, 152, 64)) => saloon(c, { L: 3.3, W: 1.5, h: 1.42, m: 720, power: 4.6, cam: [-1.5, .72, -1.3, .22], r: .3 }), hac: (c = rgb(184, 34, 36)) => saloon(c, { L: 3.95, h: 1.48, m: 1050, cam: [-1.84, .98, -1.42, .3], tampon: c }),
  tosbaga: (c = rgb(120, 158, 160)) => saloon(c, { L: 4.05, W: 1.62, h: 1.5, m: 860, top: h => [[-h, .5], [-h + .5, .86], [.5, .95], [1.2, .9], [h, .56]], cam: [-1.45, .72, -.82, .12], tampon: rgb(190, 192, 196), r: .35 }),
  spor: (c = rgb(184, 34, 36)) => saloon(c, { L: 4.35, W: 1.82, h: 1.16, bel: .8, top: h => [[-h, .84], [-h + .5, .86], [.6, .82], [1.2, .72], [h, .56]], cam: [-1.5, .95, -.75, -.05], serit: rgb(236, 236, 232), tampon: PLASTIK, power: 8.5 }),
  suv: (c = rgb(40, 42, 50)) => saloon(c, { L: 4.55, W: 1.88, h: 1.74, bel: 1.06, wagon: 1, port: 1, m: 1750, r: .4, top: h => [[-h, 1.08], [.7, 1.12], [1.2, 1.06], [h, .94]], tampon: PLASTIK, etek: rgb(52, 52, 56) }),
  pikap: (c = rgb(78, 112, 134), r) => pikap(c, { yuk: r ? (r() * 5) | 0 : 1 }), kamyonet: (c = rgb(94, 120, 86), r) => kamyonet(c, { yuk: r ? (r() * 5) | 0 : 4 }), traktor: (c = rgb(172, 64, 50), r, q = {}) => traktor(c, { bos: q.bos, golge: r && r() < .4 ? 0 : 1, ust: r && ESK[(r() * 10) | 0] }),
  panelvan: (c = rgb(238, 238, 240)) => minibus(c, TON(c, .9), { panel: 1 }), hurda: (c = rgb(124, 78, 54)) => saloon(c, { L: 4.1, h: 1.36 })
};
// Boya yaşı ve dokusu. Doku konumu gövdenin ezilmemiş ölçüsünden alınır, sac nereye giderse pas oraya gider.
const BOYASIZ = new Set([CAM, CAM2, ALTI, PLASTIK]);
function eskit(s, o, d, yas, no) {
  const r = rng(no * 131 + 7), K = 8.5 + (no % 60) * 17, bas = yas > 1 ? ['kaput', 'sag', 'sol', 'bagaj'].filter(() => r() < (yas > 2 ? .4 : .24)) : [], yama = {}; for (const k of bas) yama[k] = r() < .5 ? rgb(134, 130, 126) : ESK[(r() * ESK.length) | 0]; // başka araçtan sökülmüş kapı, kaput
  for (const q of s.q) { if (q.tag && q.tag !== 'yirt' || q.emis || q.temiz || BOYASIZ.has(q.c)) continue; if (q.pan && yama[q.pan]) q.c = shade(yama[q.pan], q.c[0] < .5 * (d.paint || [1])[0] ? .6 : 1); const P = q.i.map(i => o[i]), z = P.map(p => p[2] + d.com), x = P.map(p => p[0]), ust = Math.max(...z) - Math.min(...z) < .24, uc = Math.max(...x) - Math.min(...x) < .1; q.uv = P.map((p, i) => [K + (uc ? p[1] + 3 : p[0]), ust ? 10 + p[1] : z[i]]); q.mat = MAT.BOYA + yas; }
}
const PAN = () => ({ a: 0, v: 0, h: 0, acik: 0 }); // menteşeli parça: açı, hız, denge açısı
// o.no verilirse renk, yaş ve yük o sayıdan seçilir (trafik); o.yas yaşı zorlar
function makeVehicle(kind, o = {}) {
  const zar = o.no === undefined ? null : rng(o.no * 977 + 13), H = YAS[kind] || [1], yas = o.yas !== undefined ? o.yas : zar ? H[(zar() * H.length) | 0] : H[0], A = YENI.has(kind) ? YNI : ESK, renk = o.renk || (zar && !SABIT.has(kind) ? A[(zar() * A.length) | 0] : undefined);
  const d = KATALOG[kind](renk, zar, o), s = d.s; for (const v of s.v) v[2] -= d.com; s.o = s.v.map(v => v.slice()); let no = o.no; if (no === undefined) { no = 0; for (const c of kind) no = no * 7 + c.charCodeAt(0) & 1023; } eskit(s, s.o, d, yas, no);
  const big = d.L > 7, r = big ? .58 : d.L > 5 ? .5 : .43, nx = Math.max(4, Math.round(d.L / (r * 1.7))), sph = [];
  const zs = big ? [.95, 1.9, 2.72] : d.L > 5 ? [.75, 1.6] : [.68], hx = d.L / 2 - r + .06, hy = d.W / 2 - r + .03;
  if (!big) for (const z of zs) for (const s of [-1, 1]) for (const y of [-.36, -.12, .12, .36]) sph.push([s * (d.L / 2 - .3), y * d.W, z - d.com, .3]); // burun ve kuyruk: dört küre, direk aralarına gömülebilir
  for (const z of zs) for (let i = big ? 0 : 1; i < (big ? nx : nx - 1); i++) for (const y of big ? [-hy, 0, hy] : [-hy, hy]) { const x = lerp(-hx, hx, i / (nx - 1)); if (big && y === 0 && i > 0 && i < nx - 1) continue; if (big && z > 2.3 && x > 2.6) continue; sph.push([x, y, z - d.com, r]); }
  if (d.L < 5) for (const x of [-.75, .05]) for (const y of [-.36, .36]) sph.push([x, y, 1.05 - d.com, .36]);
  const xs = Array.isArray(d.wb) ? d.wb : [d.wb, -d.wb], wheels = [];
  xs.forEach((x, i) => { const R = d.tek ? d.tek[i] : d.r; for (const y of [-d.track, d.track]) wheels.push({ x, y, z: d.rest + R - d.sag - d.com, r: R, steer: i === 0, len: d.rest - d.sag, spin: 0, slip: 0, off: false }); });
  return new Body({ kind, yas, shape: s, sph, sph0: sph.map(a => a.slice()), m: d.m, size: [d.L, d.W, d.H * .75], mu: .34, rest: 0, dim: { ...d, kus: (d.L < 5 ? .86 : 1.6) - d.com }, sert: big ? 26 : 44, ezSinir: big ? .8 : 1.25,
    vehicle: { wheels, rest: d.rest, sag: d.sag, damp: d.damp, power: d.power, vmax: d.vmax, grip: 1, maxSteer: big ? .55 : .62, steer: 0, steerNow: 0, throttle: 0, brake: 0, hand: 0, wreck: 0, slip: 0, speed: 0 },
    pan: d.mentese ? { kaput: PAN(), bagaj: PAN(), sag: PAN(), sol: PAN() } : null, sinyal: 0, geri: 0, hp: 1, far: zar && yas > 1 && zar() < .22 ? [1, 0] : [1, 1], lights: true, fire: 0, heat: 0, soot: 0 });
}
