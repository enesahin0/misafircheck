// Araç kataloğu: gövdeler ezilebilir ızgaralardan kurulur; z=0 yer düzlemidir, sonra ağırlık merkezine kaydırılır.
const CAM = rgb(44, 66, 96), CAM2 = rgb(70, 100, 135), PLASTIK = rgb(34, 35, 42), ALTI = rgb(20, 20, 24);
const lerp = (a, b, t) => a + (b - a) * t, shade = (c, k) => c.map(v => clamp(v * k, 0, 1));
const prof = (pts, x) => { for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) return lerp(pts[i - 1][1], pts[i][1], (x - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0])); return pts[pts.length - 1][1]; };
const seq = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);

function saloon(paint, o = {}) {
  const L = o.L || 4.25, W = o.W || 1.72, h = L / 2, hw = W / 2, s = new Shape(), van = o.wagon;
  const top = [[-h, .86], [-h + .5, .93], [.6, .95], [1.1, .88], [h, .74]];
  s.grid(seq(-h, h, 9), [-1, -.45, .45, 1], [0, .34, 1], (x, y, w) => { const e = Math.pow(Math.abs(x) / h, 6), half = hw * (1 - .1 * e) * (w ? 1 : .93); return [x + (w === 0 ? -Math.sign(x) * .1 * e : 0), y * half, lerp(.27, prof(top, x), w)]; },
    (f, i, j) => f === 'alt' ? ALTI : f === 'ust' ? { c: paint, pan: i > 5 ? 'kaput' : i < 2 && !van ? 'bagaj' : 0 } : (f === 'sag' || f === 'sol') ? { c: j === 0 ? shade(paint, .55) : paint, pan: i === 4 || i === 5 ? f : 0 }
      : f === 'on' ? (j === 0 ? { c: rgb(120, 122, 128) } : i === 1 ? PLASTIK : { c: rgb(255, 244, 214), tag: i ? 'farL' : 'farR' })
        : (j === 0 ? { c: rgb(120, 122, 128) } : i === 1 ? paint : { c: rgb(226, 40, 34), tag: 'stop' }));
  const b0 = van ? -h + .12 : -1.16, b1 = .8, t0 = van ? -h + .4 : -.88, t1 = .16, z1 = o.h || (van ? 1.42 : 1.33);
  s.grid([0, .1, .48, .56, .9, 1], [-1, -.3, .3, 1], [0, 1], (u, y, w) => [lerp(lerp(b0, b1, u), lerp(t0, t1, u), w), y * lerp(hw * .92, hw * .7, w), lerp(.88, z1, w)],
    (f, i) => f === 'alt' ? null : f === 'ust' ? (o.roof || paint) : (f === 'sag' || f === 'sol') ? (i === 0 || i === 2 || i === 4 ? paint : CAM) : { c: CAM, tag: f === 'on' && i === 0 ? 'yansi' : 'cam' });
  if (o.taksi) s.box(-.35, -.32, z1, .0, .32, z1 + .2, rgb(255, 214, 92), { tag: 'tabela' });
  if (o.port) { for (const y of [-.5, .5]) s.box(-1.1, y - .05, z1, .15, y + .05, z1 + .09, PLASTIK); }
  return { s, L, W, H: z1, paint, mentese: { kaput: .71, bagaj: -1.18, kapi: .71 }, m: o.m || 1150, com: .52, wb: L * .305, track: hw - .1, r: .33, sag: .17, damp: .2, rest: .42, power: 6.2, vmax: 34 };
}
function minibus(paint, stripe) {
  const L = 5.7, W = 2, h = L / 2, s = new Shape(), top = [[-h, 2.32], [1.6, 2.36], [2.15, 2.2], [h, 1.2]];
  s.grid([-h, -2.1, -1.3, -.5, .3, 1.1, 1.9, 2.35, h], [-1, -.4, .4, 1], [0, .22, .5, .82, 1], (x, y, w) => { const t = prof(top, x); return [x - (x === h ? w * .25 : 0), y * (w > .4 ? lerp(1, .88, (w - .4) / .6) : 1), lerp(.32, t, w)]; },
    (f, i, j) => f === 'alt' ? ALTI : f === 'ust' ? (i >= 6 ? { c: CAM2, tag: 'cam' } : paint) : (f === 'sag' || f === 'sol') ? (j === 2 && i > 0 && i < 7 ? (i === 6 ? CAM2 : CAM) : j === 1 ? stripe : j === 0 ? shade(stripe, .7) : paint)
      : f === 'on' ? (j === 0 ? PLASTIK : j === 1 && i !== 1 ? { c: rgb(255, 244, 214), tag: i ? 'farL' : 'farR' } : paint) : (j === 2 ? { c: CAM, tag: 'cam' } : j === 1 && i !== 1 ? { c: rgb(226, 40, 34), tag: 'stop' } : j === 0 ? PLASTIK : paint));
  s.box(1.2, -.55, 2.34, 1.5, .55, 2.6, rgb(255, 224, 140), { tag: 'tabela' });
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
function otobus(a, b) { // şehirler arası: camlar gece içeriden yanar
  const L = 10.6, W = 2.4, h = L / 2, s = new Shape(), n = 11;
  s.grid(seq(-h, h, n), [-1.2, -.45, .45, 1.2], [0, .2, .42, .74, 1], (x, y, w) => [x - (x === h ? Math.max(0, w - .3) * .5 : 0), y * (w > .8 ? .93 : 1), lerp(.42, 3.15, w)],
    (f, i, j) => f === 'alt' ? ALTI : f === 'ust' ? (i % 4 === 2 ? shade(a, .86) : a) : (f === 'sag' || f === 'sol') ? (j === 2 ? { c: i % 2 ? rgb(255, 214, 140) : rgb(238, 190, 118), tag: 'ic' } : j === 1 ? b : j === 0 ? shade(a, .62) : a)
      : f === 'on' ? (j === 0 ? (i === 1 ? PLASTIK : { c: rgb(255, 244, 214), tag: i ? 'farL' : 'farR' }) : j === 2 || j === 1 && i === 1 ? { c: CAM2, tag: 'cam' } : j === 3 && i === 1 ? { c: rgb(255, 206, 110), tag: 'tabela' } : b) : (j === 1 && i !== 1 ? { c: rgb(226, 40, 34), tag: 'stop' } : j === 2 ? { c: CAM, tag: 'cam' } : a));
  return { s, L, W, H: 3.15, m: 9500, com: 1.05, wb: [3.3, -2.6, -3.5], track: 1.02, r: .48, sag: .2, damp: .17, rest: .5, power: 3.8, vmax: 27 };
}
const KATALOG = {
  sahin: () => saloon(rgb(236, 234, 226), { roof: rgb(34, 36, 42) }), eski: () => minibus(rgb(214, 204, 178), rgb(64, 138, 142)), otobus: () => otobus(rgb(232, 228, 218), rgb(150, 44, 46)),
  toros: () => saloon(rgb(226, 224, 214), { L: 4.3 }), murat: () => saloon(rgb(206, 204, 196), { L: 4.15, h: 1.38 }), cip: () => cip(rgb(84, 92, 62), rgb(62, 68, 50)),
  beyaz: () => saloon(rgb(246, 226, 202)), dolu: () => saloon(rgb(238, 236, 230), { taksi: 1 }),
  dogan: () => saloon(rgb(226, 82, 72)), taksi: () => saloon(rgb(240, 180, 34), { taksi: 1 }), sedan: () => saloon(rgb(206, 212, 220)), lacivert: () => saloon(rgb(58, 92, 138), { L: 4.4 }),
  steysin: () => saloon(rgb(74, 116, 84), { wagon: 1, port: 1, L: 4.4, m: 1300 }), turuncu: () => saloon(rgb(222, 104, 38), { L: 3.9, wagon: 1, m: 950, h: 1.46 }),
  tanker: () => tanker(rgb(196, 62, 44), rgb(222, 218, 206), rgb(206, 70, 44)), itfaiye: () => itfaiye(),
  dolmus: () => minibus(rgb(228, 226, 214), rgb(52, 98, 160)), kamyon: () => kamyon(rgb(214, 150, 44), rgb(214, 216, 214), rgb(178, 44, 40))
};
const PAN = () => ({ a: 0, v: 0, h: 0, acik: 0 }); // menteşeli parça: açı, hız, denge açısı
function makeVehicle(kind) {
  const d = KATALOG[kind](), s = d.s; for (const v of s.v) v[2] -= d.com; s.o = s.v.map(v => v.slice());
  const big = d.L > 7, r = big ? .58 : d.L > 5 ? .5 : .43, nx = Math.max(4, Math.round(d.L / (r * 1.7))), sph = [];
  const zs = big ? [.95, 1.9, 2.72] : d.L > 5 ? [.75, 1.6] : [.68], hx = d.L / 2 - r + .06, hy = d.W / 2 - r + .03;
  if (!big) for (const z of zs) for (const s of [-1, 1]) for (const y of [-.36, -.12, .12, .36]) sph.push([s * (d.L / 2 - .3), y * d.W, z - d.com, .3]); // burun ve kuyruk: dört küre, direk aralarına gömülebilir
  for (const z of zs) for (let i = big ? 0 : 1; i < (big ? nx : nx - 1); i++) for (const y of big ? [-hy, 0, hy] : [-hy, hy]) { const x = lerp(-hx, hx, i / (nx - 1)); if (big && y === 0 && i > 0 && i < nx - 1) continue; if (big && z > 2.3 && x > 2.6) continue; sph.push([x, y, z - d.com, r]); }
  if (d.L < 5) for (const x of [-.75, .05]) for (const y of [-.36, .36]) sph.push([x, y, 1.05 - d.com, .36]);
  const xs = Array.isArray(d.wb) ? d.wb : [d.wb, -d.wb], wheels = [];
  xs.forEach((x, i) => { for (const y of [-d.track, d.track]) wheels.push({ x, y, z: d.rest + d.r - d.sag - d.com, r: d.r, steer: i === 0, len: d.rest - d.sag, spin: 0, slip: 0, off: false }); });
  return new Body({ kind, shape: s, sph, sph0: sph.map(a => a.slice()), m: d.m, size: [d.L, d.W, d.H * .75], mu: .34, rest: 0, dim: { ...d, kus: (d.L < 5 ? .86 : 1.6) - d.com }, sert: big ? 26 : 44, ezSinir: big ? .8 : 1.25,
    vehicle: { wheels, rest: d.rest, sag: d.sag, damp: d.damp, power: d.power, vmax: d.vmax, grip: 1, maxSteer: big ? .55 : .62, steer: 0, steerNow: 0, throttle: 0, brake: 0, hand: 0, wreck: 0, slip: 0, speed: 0 },
    pan: d.mentese ? { kaput: PAN(), bagaj: PAN(), sag: PAN(), sol: PAN() } : null, sinyal: 0, geri: 0, hp: 1, far: [1, 1], lights: true, fire: 0, heat: 0, soot: 0 });
}
