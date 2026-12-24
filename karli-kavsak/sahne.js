// Örnek sahne: karlı bir Anadolu kasabasında kavşak. Yapılar, zemin, sokak eşyası.
const KAR = rgb(206, 214, 232), AHSAP = rgb(58, 42, 36), rnd = rng(1907);
const YOL = 3.6, YAN = [6, 12], GECIT = [-1.4, 2.4], KASIS = [-13, 21];
const onRoad = (x, y) => Math.abs(y) < YOL || (x > YAN[0] && x < YAN[1] && y > 0);
function groundH(x, y) {
  const ay = Math.abs(y); let d = ay - YOL; // yola uzaklık
  if (y > 0 && d > 0) { const e = Math.max(YAN[0] - x, x - YAN[1]); d = Math.min(d, e); }
  let h = .14 * clamp(d / .3 + .5, 0, 1);
  if (ay < YOL) for (const k of KASIS) { const t = Math.abs(x - k); if (t < .8) h += .13 * Math.cos(t / .8 * Math.PI / 2) ** 2; }
  return h;
}

function paintGround() { // 1 doku pikseli = 12,5 cm; en yakın örnekleme tırtıklı karo kenarını verir
  const N = HRES, px = new Uint8Array(N * N * 4), P = new Float32Array(65536), r = rng(7); for (let i = 0; i < 65536; i++) P[i] = r();
  const at = (x, y) => P[((y & 255) << 8) | (x & 255)], vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); return lerp(lerp(at(i, j), at(i + 1, j), f), lerp(at(i, j + 1), at(i + 1, j + 1), f), g); };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = (i + .5) / 8 - 64, y = (j + .5) / 8 - 64, ay = Math.abs(y), n = vn(x * .45 + 90, y * .45 + 40) * .62 + vn(x * 1.5, y * 1.5) * .38, g = at(i, j), side = y > 0 && x > YAN[0] && x < YAN[1]; let c;
    if (ay < YOL || side) {
      const t = ay < YOL ? y : x - 9, u = ay < YOL ? x : y, at_ = Math.abs(t), rut = Math.abs(at_ - 1.0) < .28 || Math.abs(at_ - 2.55) < .28;
      const v = 58 + g * 9 + vn(x * 2, y * 2) * 9; c = [v, v + 3, v + 12];
      const slush = (rut ? -.13 : .05) + (at_ > 3 ? .16 : 0) + (side && ay > YOL ? .15 : 0); if (n + slush > .69) c = [142 + g * 18, 148 + g * 18, 164 + g * 18];
      const wob = Math.round(Math.sin(u * .5) * .6) / 8;
      if (ay < YOL) {
        const zebra = x > GECIT[0] && x < GECIT[1] && ay < 3.2, junc = x > YAN[0] - .4 && x < YAN[1] + .4 && y > 0;
        if (zebra) { if (((y + 3.2) % 1.05) < .55) c = [214, 216, 222]; }
        else if (Math.abs(x - GECIT[0] + 1.1) < .16 && y < 0 || Math.abs(x - GECIT[1] - 1.1) < .16 && y > 0) c = [206, 208, 214];
        else if (Math.abs(ay - 3.25 - wob) < .085 && !junc) c = [196, 200, 210];
        else if (ay < .085 && ((x + 640) % 3.4) < 1.9 && !(x > -3 && x < 4)) c = [206, 208, 216];
      } else if (Math.abs(t) < .085 && ((y + 640) % 3.4) < 1.7) c = [186, 190, 200];
      for (const k of KASIS) if (ay < 3.3 && Math.abs(x - k) < .7) c = ((y + 10) % 1.1) < .55 ? [206, 160, 50] : [44, 44, 50];
      if (g > .985 && at(i >> 1, j >> 2) > .5) c = c.map(q => q * .7);
    } else {
      const near = ay < 6.4 && Math.abs(y) >= YOL, walk = near || (y > 0 && (Math.abs(x - 9) < 5.2)); const s = 196 + (n > .5 ? 10 : 0) + g * 7; c = [s, s + 7, s + 24];
      if (walk) { if (n > .60) { const e = ((Math.floor(x * 1.2) + Math.floor(y * 1.2)) & 1) * 8; c = [104 + e, 104 + e, 114 + e]; } else if (n > .56) c = [150, 156, 172]; }
      else if (n > .66) c = g > .5 ? [86, 88, 74] : [74, 78, 70]; else if (n > .625) c = [142, 146, 150];
      // park yolu
      const path = Math.abs(y + 17 + Math.sin(x * .12) * 3) < 1.1 && y < -8 || Math.abs(x + 4 + Math.sin(y * .2) * 1.2) < 1 && y < -6 && y > -17; if (path) { const v = 128 + g * 14 + (n > .5 ? 30 : 0); c = [v, v + 3, v + 14]; }
    }
    const o = (j * N + i) * 4; px[o] = c[0]; px[o + 1] = c[1]; px[o + 2] = c[2]; px[o + 3] = 255;
  }
  return px;
}

const HARF = { 'Ç': ['111', '100', '100', '111', '010'], 'A': ['010', '101', '111', '101', '101'], 'Y': ['101', '101', '010', '010', '010'], 'F': ['111', '100', '110', '100', '100'], 'I': ['1', '1', '1', '1', '1'], 'R': ['110', '101', '110', '101', '101'], 'N': ['101', '111', '111', '111', '101'], 'B': ['110', '101', '110', '101', '110'], 'K': ['101', '101', '110', '101', '101'], 'L': ['100', '100', '100', '100', '111'], ' ': ['0', '0', '0', '0', '0'] };

class Scene {
  constructor() { this.m = new Mesh(); this.boxes = []; this.posts = []; this.lights = []; this.chimneys = []; this.halos = []; this.nid = 10; this.build(); }
  // Dış cepheler -y ve -x yönünde görünür; pencere, hatıl ve kapı bu iki yüze konur.
  house(o) {
    const { x0, y0, x1, y1 } = o, m = this.m, fl = o.floors || 2, fh = o.fh || 2.7, h = fl * fh, mat = o.mat ?? MAT.SIVA, base = .14, r = rng(o.seed || 1); m.id = this.nid++;
    const c = o.c || rgb(212, 204, 190), over = o.cumba ? .55 : 0, tim = o.timber ? AHSAP : null;
    m.box(x0, y0, 0, x1, y1, base + fh, o.c0 || c, { mat: o.mat0 ?? mat }); if (fl > 1) m.box(x0 - over, y0 - over, base + fh, x1, y1, base + h, c, { mat });
    this.boxes.push([x0, y0, -1, x1, y1, base + h]);
    if (over) for (let x = x0 + .3; x < x1; x += 2.2) m.beam([x, y0, base + fh - .8], [x, y0 - over, base + fh], .09, .09, AHSAP);
    const lit = [rgb(255, 206, 112), rgb(255, 188, 92), rgb(255, 222, 150)], off = rgb(46, 58, 82);
    const face = (axis, a0, a1, at, f, out) => { // axis 0: -y yüzü, 1: -x yüzü
      const z = base + f * fh, pt = (a, zz, d) => axis ? [at - d, a, zz] : [a, at - d, zz], n = axis ? [-1, 0, 0] : [0, -1, 0];
      const rect = (a, b, z0, z1, d, col, op = {}) => axis ? m.quad(pt(b, z0, d), pt(a, z0, d), pt(a, z1, d), pt(b, z1, d), col, { n, ...op }) : m.quad(pt(a, z0, d), pt(b, z0, d), pt(b, z1, d), pt(a, z1, d), col, { n, ...op });
      const W = a1 - a0, k = Math.max(1, Math.round(W / 2.3)), step = W / k;
      if (tim && (f > 0 || o.timber0)) { for (let i = 0; i <= k * 2; i++) { const a = clamp(a0 + i * step / 2, a0 + .08, a1 - .08); if (i % 2 === 0 || r() < .35) rect(a - .08, a + .08, z, z + fh, .03, tim); } for (const zz of [z + .08, z + fh - .1, z + fh * .32]) rect(a0, a1, zz - .08, zz + .08, .035, tim); }
      if (f === 0 && o.shop && !axis) { // ışıklı dükkân cephesi
        rect(a0 + .4, a1 - .4, z + .5, z + 2.05, .05, AHSAP); const n = Math.round((W - 1) / 1.3), s = (W - 1) / n;
        for (let i = 0; i < n; i++) { const a = a0 + .5 + i * s; if (i === (n >> 1)) { rect(a + .1, a + s - .1, z + .05, z + 2, .08, rgb(120, 52, 40)); rect(a + .3, a + s - .3, z + 1.1, z + 1.8, .1, lit[0], { emis: .8 }); } else { rect(a + .1, a + s - .1, z + .7, z + 1.95, .08, lit[i % 3], { emis: .75 }); rect(a + .3, a + .75, z + .7, z + 1.05 + r() * .3, .1, rgb(140, 74, 40), { emis: .25 }); } }
        const tw = o.shop.length * .77 + .4, ta = (a0 + a1) / 2 - tw / 2; rect(ta - .1, ta + tw + .1, z + 2.36, z + 3.52, .62, rgb(36, 44, 52)); let u = ta + .3;
        for (const ch of o.shop) { const g = HARF[ch]; for (let i = 0; i < 5; i++) for (let j = 0; j < g[0].length; j++) if (g[i][j] === '1') rect(u + j * .19, u + (j + 1) * .19, z + 3.36 - (i + 1) * .17, z + 3.36 - i * .17, .66, rgb(255, 226, 150), { emis: 1 }); u += g[0].length * .19 + .2; }
        const s2 = o.tente || rgb(150, 44, 40); for (let i = 0; i < W * 2; i++) { const a = a0 + i / 2, d = i % 2 ? rgb(214, 208, 196) : s2; m.quad([a, at - .06, z + 2.35], [a, at - .95, z + 2.0], [a + .5, at - .95, z + 2.0], [a + .5, at - .06, z + 2.35], d, { n: [0, -.35, .94], mat: MAT.GOLGESIZ }); }
        for (let i = 0; i < 3; i++) this.lights.push({ p: [a0 + W * (i + .5) / 3, at - 1.0, z + 1.5], d: V.norm([0, -.75, -.66]), o: -.1, i: .75, c: [1.25, .78, .36], r: 9, near: .3 });
        return;
      }
      for (let i = 0; i < k; i++) {
        const a = a0 + (i + .5) * step; if (f === 0 && i === (o.door ?? 0) && !axis) { rect(a - .55, a + .55, z, z + 2.05, .04, AHSAP); rect(a - .42, a + .42, z, z + 1.95, .06, o.kapi || rgb(70, 98, 92)); continue; }
        const on = r() < (o.lit ?? .5), w = .42; rect(a - w - .14, a + w + .14, z + .82, z + 2.12, .045, o.cerceve || rgb(226, 222, 214)); rect(a - w, a + w, z + .95, z + 2, .06, on ? lit[(r() * 3) | 0] : off, { emis: on ? .72 : 0 }); rect(a - .05, a + .05, z + .95, z + 2, .07, o.cerceve || rgb(226, 222, 214)); rect(a - w - .2, a + w + .2, z + .74, z + .86, .12, KAR);
        if (on && r() < .8 && f < 2) this.lights.push({ p: axis ? [at - .5, a, z + 1.4] : [a, at - .5, z + 1.4], d: axis ? V.norm([-.8, 0, -.6]) : V.norm([0, -.8, -.6]), o: 0, i: .8, c: [.62, .38, .17], r: 5.5, near: .3 });
      }
    };
    for (let f = 0; f < fl; f++) { const v = f ? over : 0; face(0, x0 - v, x1, y0 - v, f); face(1, y0 - v, y1, x0 - v, f); }
    // çatı
    const e = .5, X0 = x0 - over - e, Y0 = y0 - over - e, X1 = x1 + e, Y1 = y1 + e, z = base + h, H = o.roof || 2.4, C = o.roofC || rgb(132, 66, 52), mr = { mat: MAT.CATI }, t = .22; m.id = this.nid++;
    m.box(X0, Y0, z - .02, X1, Y1, z + t, rgb(74, 48, 42)); const zz = z + t;
    if (o.hip) { const cy = (Y0 + Y1) / 2, cx = (X0 + X1) / 2, s = Math.min(X1 - X0, Y1 - Y0) / 2, lx = X1 - X0 > Y1 - Y0, a = lx ? [X0 + s, cy, zz + H] : [cx, Y0 + s, zz + H], b = lx ? [X1 - s, cy, zz + H] : [cx, Y1 - s, zz + H];
      const p = [[X0, Y0, zz], [X1, Y0, zz], [X1, Y1, zz], [X0, Y1, zz]]; if (lx) { m.quad(p[0], p[1], b, a, C, mr); m.quad(p[2], p[3], a, b, C, mr); m.quad(p[3], p[0], a, a, C, { ...mr, n: V.norm([-H, 0, s]) }); m.quad(p[1], p[2], b, b, C, { ...mr, n: V.norm([H, 0, s]) }); } else { m.quad(p[3], p[0], a, b, C, mr); m.quad(p[1], p[2], b, a, C, mr); m.quad(p[0], p[1], a, a, C, { ...mr, n: V.norm([0, -H, s]) }); m.quad(p[2], p[3], b, b, C, { ...mr, n: V.norm([0, H, s]) }); } }
    else if (o.axis === 'y') { const cx = (X0 + X1) / 2; m.quad([X0, Y1, zz], [X0, Y0, zz], [cx, Y0, zz + H], [cx, Y1, zz + H], C, mr); m.quad([X1, Y0, zz], [X1, Y1, zz], [cx, Y1, zz + H], [cx, Y0, zz + H], C, mr); m.quad([X0 + e, Y0 + e, zz], [X1 - e, Y0 + e, zz], [cx, Y0 + e, zz + H - .3], [cx, Y0 + e, zz + H - .3], c, { mat, n: [0, -1, 0] }); if (tim) { m.beam([cx, Y0 + e - .04, zz], [cx, Y0 + e - .04, zz + H - .3], .08, .08, tim); m.beam([X0, Y0 + .05, zz], [cx, Y0 + .05, zz + H], .1, .1, AHSAP); m.beam([X1, Y0 + .05, zz], [cx, Y0 + .05, zz + H], .1, .1, AHSAP); } }
    else { const cy = (Y0 + Y1) / 2; m.quad([X0, Y0, zz], [X1, Y0, zz], [X1, cy, zz + H], [X0, cy, zz + H], C, mr); m.quad([X1, Y1, zz], [X0, Y1, zz], [X0, cy, zz + H], [X1, cy, zz + H], C, mr); m.quad([X0 + e, Y1 - e, zz], [X0 + e, Y0 + e, zz], [X0 + e, cy, zz + H - .3], [X0 + e, cy, zz + H - .3], c, { mat, n: [-1, 0, 0] }); m.beam([X0 + .05, Y0, zz], [X0 + .05, cy, zz + H], .1, .1, AHSAP); m.beam([X0 + .05, Y1, zz], [X0 + .05, cy, zz + H], .1, .1, AHSAP); if (tim) m.beam([X0 + e - .04, cy, zz], [X0 + e - .04, cy, zz + H - .3], .08, .08, tim); }
    if (o.baca !== 0) { const bx = lerp(x0, x1, o.bx ?? .75), by = (y0 + y1) / 2 + .6, bz = zz + H + .7; m.id = this.nid++; m.box(bx - .38, by - .38, z, bx + .38, by + .38, bz, rgb(120, 60, 50), { mat: MAT.TUGLA }); m.box(bx - .46, by - .46, bz, bx + .46, by + .46, bz + .16, KAR); if (o.duman) this.chimneys.push([bx, by, bz + .3]); }
  }
  pine(x, y, h, seed, amp) {
    const m = this.m, r = rng(seed); m.id = 1; m.beam([x, y, 0], [x, y, h * .5], .17, .1, rgb(72, 48, 40)); const N = Math.round(h * h * 13 + 90), R = [.7071, -.7071, 0], U = [.35355, .35355, .866];
    for (let i = 0; i < N; i++) { const t = Math.pow(r(), 1.35), tier = 1 - .15 * ((t * 7) % 1), rad = h * .27 * (1 - t) * tier + .08, a = r() * 6.283, k = Math.sqrt(.35 + .65 * r()), p = [x + Math.cos(a) * rad * k, y + Math.sin(a) * rad * k, h * (.1 + .9 * t) - k * rad * .28], n = V.norm([Math.cos(a), Math.sin(a), .55]), s = .09 + r() * .11;
      const g = .7 + r() * .6, col = r() < .34 && n[2] > .3 ? shade(KAR, .8 + r() * .2) : r() < .5 ? rgb(34 * g, 74 * g, 62 * g) : rgb(44 * g, 86 * g, 58 * g), w = s * (1 + r() * .8);
      const q = (u, v) => [p[0] + R[0] * u + U[0] * v, p[1] + R[1] * u + U[1] * v, p[2] + U[2] * v]; m.quad(q(-w, -s), q(w, -s), q(w * .8, s), q(-w * .8, s), col, { n, mat: MAT.YAPRAK, sway: .3 + t * 1.4 });
      if (amp && r() < .16) { const c = [rgb(255, 196, 80), rgb(255, 90, 70), rgb(110, 190, 255), rgb(130, 230, 130)][(r() * 4) | 0], f = V.mul([.612, .612, -.5], -.35), z = (u, v) => V.add(q(u, v), f); m.quad(z(-.08, -.08), z(.08, -.08), z(.08, .08), z(-.08, .08), c, { n, mat: MAT.AMPUL + MAT.GOLGESIZ, emis: 1, sway: .3 + t * 1.4 }); } }
    this.posts.push({ x, y, r: .32, h: h * .8, tree: { x, y, h, r: h * .24 } });
  }
  bare(x, y, h, seed) {
    const m = this.m, r = rng(seed), C = rgb(62, 52, 52); m.id = 2;
    const br = (p, d, l, w, k) => { const q = V.add(p, V.mul(d, l)); m.beam(p, q, w, w * .68, k > 2 ? C : shade(C, .85), { sway: 0 }); if (w > .035 && d[2] < .8) m.beam(V.add(p, [0, 0, w]), V.add(q, [0, 0, w * .7]), w * .5, w * .4, KAR, { mat: MAT.GOLGESIZ }); if (!k) return;
      const n = k > 3 ? 3 : 2 + (r() < .4); for (let i = 0; i < n; i++) { const a = r() * 6.283, s = .45 + r() * .4; br(q, V.norm([d[0] + Math.cos(a) * s, d[1] + Math.sin(a) * s, d[2] * .8 + .22]), l * (.62 + r() * .22), w * .66, k - 1); } };
    br([x, y, 0], V.norm([.05, .03, 1]), h * .32, h * .036, 5); this.posts.push({ x, y, r: h * .045, h: h * .4, tree: { x, y, h, r: h * .3 } });
  }
  build() {
    const m = this.m, B = this.boxes, g = { mat: MAT.ZEMIN + MAT.GOLGESIZ }, W = [1, 1, 1]; m.id = 0;
    m.quad([-64, -YOL, 0], [64, -YOL, 0], [64, YOL, 0], [-64, YOL, 0], W, g); m.quad([YAN[0], YOL, 0], [YAN[1], YOL, 0], [YAN[1], 64, 0], [YAN[0], 64, 0], W, g);
    for (const [a, b, c, d] of [[-64, YOL, YAN[0], 64], [YAN[1], YOL, 64, 64], [-64, -64, 64, -YOL]]) m.box(a, b, -.1, c, d, .14, W, g);
    for (const k of KASIS) for (let i = 0; i < 6; i++) { const a = k - .8 + i * .2667, b = a + .2667, z = x => .13 * Math.cos(clamp(Math.abs(x - k) / .8, 0, 1) * Math.PI / 2) ** 2; m.quad([a, -YOL, z(a)], [b, -YOL, z(b)], [b, YOL, z(b)], [a, YOL, z(a)], W, g); }
    for (let i = 0; i < 230; i++) { const x = rnd() * 124 - 62, s = rnd() < .5 ? -1 : 1, y = s * (3.75 + rnd() * .5); if (s > 0 && x > 4.6 && x < 13.4 || x > -3 && x < 4) continue; const w = .3 + rnd() * .7, h = .16 + rnd() * .2; m.box(x - w, y - .22, .1, x + w, y + .24, h + .1, shade(KAR, .9 + rnd() * .1), { mat: MAT.GOLGESIZ }); }
    const krem = rgb(222, 212, 192), pembe = rgb(196, 140, 122), mavi = rgb(150, 168, 178), hardal = rgb(206, 170, 104), tug = rgb(142, 70, 56), tas = rgb(140, 134, 130);
    const H = (x0, y0, x1, y1, o) => this.house({ x0, y0, x1, y1, ...o });
    H(-15, 8, -4.6, 14.5, { seed: 3, timber: 1, cumba: 1, c: krem, shop: 'ÇAY', roof: 2.9, duman: 1, lit: .75, bx: .8 });
    H(-27.5, 8.4, -18.5, 14.8, { seed: 5, mat: MAT.TUGLA, c: tug, lit: .45, roof: 2.6, bx: .25, door: 2 });
    H(-41, 8, -31, 15, { seed: 8, timber: 1, cumba: 1, c: hardal, lit: .6, axis: 'y', roof: 3.4, duman: 1 });
    H(-54, 8.6, -45, 15, { seed: 9, c: mavi, lit: .4, hip: 1 });
    H(15.4, 8.2, 24.5, 15.6, { seed: 12, timber: 1, cumba: 1, c: rgb(226, 220, 208), mat0: MAT.TAS, c0: tas, shop: 'FIRIN', tente: rgb(52, 92, 120), lit: .8, hip: 1, roof: 2.6, duman: 1 });
    H(28, 8.4, 36, 14.6, { seed: 15, c: pembe, floors: 3, fh: 2.6, lit: .5, axis: 'y', roof: 2.8 }); H(40, 8, 51, 15, { seed: 16, timber: 1, c: krem, lit: .5, roof: 2.8 });
    H(-3, 20, 3.4, 27, { seed: 21, timber: 1, cumba: 1, c: pembe, lit: .6, axis: 'y', roof: 3 }); H(-15, 22, -6, 28.6, { seed: 22, c: krem, mat: MAT.TUGLA, c: rgb(158, 92, 70), lit: .5 }); H(-30, 22, -20, 29, { seed: 23, timber: 1, c: krem, lit: .4, hip: 1, duman: 1 });
    H(15.4, 20.5, 23, 28, { seed: 25, timber: 1, c: hardal, lit: .5, roof: 3, axis: 'y' }); H(27, 21, 37, 28, { seed: 26, c: krem, lit: .4, roof: 2.6 }); H(-3, 33, 3.6, 40, { seed: 27, c: mavi, lit: .5, hip: 1 }); H(15.4, 32, 25, 39, { seed: 28, timber: 1, c: krem, lit: .5 }); H(-17, 34, -7, 41, { seed: 29, c: tug, mat: MAT.TUGLA, lit: .5 }); H(-3, 46, 3.6, 54, { seed: 31, c: krem, timber: 1, lit: .5 }); H(15.4, 45, 24, 52, { seed: 32, c: pembe, lit: .5, hip: 1 }); H(30, 33, 40, 40, { seed: 33, c: hardal, lit: .4 });
    H(13, -33, 22, -26, { seed: 41, c: rgb(158, 150, 142), mat: MAT.TAS, floors: 1, fh: 3, lit: .9, roof: 2.8, duman: 1 }); H(30, -22, 38, -15.5, { seed: 42, timber: 1, c: krem, floors: 1, fh: 3, lit: .8, roof: 2.6, axis: 'y' });
    // saat kulesi
    m.id = this.nid++; m.box(-1.6, 9.6, 0, 1.4, 12.6, 1, shade(tas, .85), { mat: MAT.TAS }); m.box(-1.2, 10, 1, 1, 12.2, 8.6, rgb(172, 160, 142), { mat: MAT.TAS }); m.box(-1.5, 9.7, 8.6, 1.3, 12.5, 9, rgb(120, 110, 100)); m.box(-1.1, 10.1, 9, .9, 12.1, 10.6, rgb(172, 160, 142), { mat: MAT.TAS }); m.quad([-1.4, 9.8, 10.6], [1.2, 9.8, 10.6], [-.1, 11.1, 12.8], [-.1, 11.1, 12.8], rgb(80, 96, 100), { mat: MAT.CATI, n: V.norm([0, -1, .6]) }); m.quad([-1.4, 12.4, 10.6], [-1.4, 9.8, 10.6], [-.1, 11.1, 12.8], [-.1, 11.1, 12.8], rgb(80, 96, 100), { mat: MAT.CATI, n: V.norm([-1, 0, .6]) }); m.quad([1.2, 9.8, 10.6], [1.2, 12.4, 10.6], [-.1, 11.1, 12.8], [-.1, 11.1, 12.8], rgb(80, 96, 100), { mat: MAT.CATI, n: V.norm([1, 0, .6]) });
    for (const ax of [0, 1]) for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const d = Math.hypot(i - 3.5, j - 3.5); if (d > 4) continue; const hand = (i === 3 && j >= 3 && j < 7) || (j === 3 && i > 3 && i < 6), c = hand || d > 3.4 ? rgb(40, 36, 40) : rgb(255, 236, 184), u = -.9 + i * .2, z = 6.7 + j * .2, op = { emis: hand || d > 3.4 ? 0 : .85, n: ax ? [-1, 0, 0] : [0, -1, 0] }; if (ax) m.quad([-1.24, 11 + u, z], [-1.24, 11.2 + u, z], [-1.24, 11.2 + u, z + .2], [-1.24, 11 + u, z + .2], c, op); else m.quad([u, 9.96, z], [u + .2, 9.96, z], [u + .2, 9.96, z + .2], [u, 9.96, z + .2], c, op); }
    B.push([-1.6, 9.6, -1, 1.4, 12.6, 12]); this.halos.push([-.1, 9.6, 7.5, 2.2, .5]); this.lights.push({ p: [-.1, 8.9, 7.4], d: [0, -.6, -.8], o: -.2, i: .8, c: [.8, .66, .42], r: 11, near: .3 });
    // çeşme ve park duvarı
    m.id = this.nid++; m.box(-13, -12.6, 0, -9, -11, .9, tas, { mat: MAT.TAS, top: rgb(150, 180, 205) }); m.box(-12.7, -11, 0, -9.3, -10.3, 3, shade(tas, 1.1), { mat: MAT.TAS }); m.box(-13, -11.2, 3, -9, -10.1, 3.25, KAR); m.box(-11.6, -11.06, .9, -10.4, -10.9, 2.4, rgb(70, 104, 116)); B.push([-13, -12.6, -1, -9, -10.3, 3]);
    for (let x = -58; x < 60; x += 4) if (x < -20 || x > 14) { m.id = 60; m.box(x, -9.2, 0, x + 3.9, -8.8, .75, shade(tas, .9), { mat: MAT.TAS, top: KAR }); B.push([x, -9.2, -1, x + 3.9, -8.8, .75]); }
    // ağaçlar
    this.pine(-1, -12, 6.2, 11, true); for (const [x, y, h] of [[-24, -14, 7], [-28, -18, 8.5], [-20, -21, 7.5], [-33, -13, 7], [-37, -20, 9], [-26, -26, 8], [-15, -27, 8.4], [-8, -31, 8], [-19, -34, 9], [2, -30, 7.4], [7, -36, 8], [-4, -40, 9], [28, -29, 8], [26, -12.5, 6.4], [42, -14, 7.4], [45, -22, 8.4], [-44, -13, 8], [-47, -22, 8], [-33, -30, 9], [12, -42, 9], [-12, -45, 9], [-17, 18.5, 6], [-34, 20, 7.5], [-39, 26, 8], [41, 21, 8], [46, 28, 8], [26.5, 31, 7], [-6, 31, 6.5], [-22, 34, 8], [-29, 38, 9], [28, 44, 8], [-10, 47, 8]]) this.pine(x, y, h, (x * 31 + y * 17 + 5000) | 0);
    for (const [x, y, h] of [[-16.5, -9.8, 7], [8.5, -11.5, 7.6], [15, -17, 7], [-29.6, 10.4, 6], [38, 11, 6], [4.4, 17.2, 5.4], [-42.8, 11, 5.6], [50, -12, 7]]) this.bare(x, y, h, (x * 13 + y * 7 + 900) | 0);
    // ışık dizisi: çay evinden kuleye
    m.id = 0; const cols = [rgb(255, 196, 90), rgb(255, 104, 84), rgb(120, 200, 255), rgb(150, 235, 140)];
    for (const [a, b] of [[[-15.8, 6.9, 6], [-4.4, 6.9, 6]], [[-4.4, 6.9, 6], [-.2, 9.8, 6.4]], [[14.4, 7.1, 6], [25, 7.1, 6]], [[4.5, 14, 6.4], [13.5, 14, 6.4]], [[4.5, 24, 6.4], [13.5, 24, 6.4]]]) { const n = Math.round(V.len(V.sub(b, a)) / .75); for (let i = 0; i <= n; i++) { const t = i / n, p = [0, 1, 2].map(k => lerp(a[k], b[k], t)); p[2] -= Math.sin(t * Math.PI) * .8; m.box(p[0] - .08, p[1] - .08, p[2] - .08, p[0] + .08, p[1] + .08, p[2] + .1, cols[i % 4], { emis: 1, mat: MAT.AMPUL + MAT.GOLGESIZ }); } }
  }
}

// Kopabilen sokak eşyası
function makeProp(kind, x, y, yaw = 0) {
  const s = new Shape(), o = { kind, prop: true, pinned: true, breakV: 900, mu: .5, rest: .2 }, C = {};
  if (kind === 'lamba') { const k = rgb(38, 40, 48), g = { mat: MAT.GOLGESIZ }; s.box(-.13, -.13, 0, .13, .13, .9, k, g); s.box(-.08, -.08, .9, .08, .08, 4, k, g); s.box(-.26, -.26, 4, .26, .26, 4.42, rgb(255, 226, 160), { tag: 'lamba', ...g }); s.box(-.34, -.34, 4.42, .34, .34, 4.56, k, { ...g, top: KAR }); Object.assign(o, { m: 170, size: [.5, .5, 4.4], com: 2, breakV: 3600, sph: [.25, 1.1, 2, 2.9, 3.7, 4.3].map(z => [0, 0, z, .24]) }); }
  if (kind === 'kardan') { const w = shade(KAR, 1.06), k = rgb(34, 34, 40); s.box(-.45, -.45, 0, .45, .45, .8, w); s.box(-.33, -.33, .8, .33, .33, 1.38, w); s.box(-.24, -.24, 1.38, .24, .24, 1.82, w); s.box(-.34, -.34, 1.36, .34, .34, 1.5, rgb(190, 48, 44)); s.box(-.27, -.27, 1.82, .27, .27, 2.12, k); s.box(-.1, -.5, 1.55, .02, -.24, 1.65, rgb(236, 130, 40)); s.box(-.5, -.1, 1.55, -.24, .02, 1.65, rgb(236, 130, 40)); Object.assign(o, { m: 90, size: [.9, .9, 2], com: .8, breakV: 160, sph: [[0, 0, .45, .45], [0, 0, 1.2, .35]] }); }
  if (kind === 'bank') { const w = rgb(122, 78, 50); s.box(-.9, -.25, .4, .9, .25, .52, w, { top: KAR }); s.box(-.9, .2, .52, .9, .3, 1, w); s.box(-.75, -.2, 0, -.6, .2, .4, rgb(44, 44, 52)); s.box(.6, -.2, 0, .75, .2, .4, rgb(44, 44, 52)); Object.assign(o, { m: 45, size: [1.8, .5, .9], com: .45, breakV: 220, sph: [[-.65, 0, .3, .3], [0, 0, .45, .28], [.65, 0, .3, .3]] }); }
  if (kind === 'masa') { s.box(-.4, -.4, .68, .4, .4, .76, rgb(178, 60, 48), { top: rgb(206, 200, 190) }); s.box(-.06, -.06, 0, .06, .06, .68, rgb(50, 50, 58)); Object.assign(o, { m: 14, size: [.8, .8, .7], com: .5, breakV: 60, sph: [[0, 0, .25, .25], [-.25, 0, .6, .2], [.25, 0, .6, .2]] }); }
  if (kind === 'tabure') { s.box(-.2, -.2, .36, .2, .2, .46, rgb(160, 106, 62)); s.box(-.16, -.16, 0, .16, .16, .36, rgb(104, 68, 44)); Object.assign(o, { m: 5, size: [.4, .4, .4], com: .25, breakV: 25, sph: [[0, 0, .23, .23]] }); }
  if (kind === 'cit') { const w = rgb(96, 70, 54); for (let i = 0; i < 6; i++) s.box(-1.2 + i * .42, -.05, 0, -1.02 + i * .42, .05, 1.0 + (i % 2) * .08, w, { top: KAR }); s.box(-1.25, .05, .35, 1.25, .1, .5, w); s.box(-1.25, .05, .75, 1.25, .1, .88, w); Object.assign(o, { m: 28, size: [2.5, .2, 1], com: .5, breakV: 130, sph: [[-.95, 0, .3, .24], [0, 0, .3, .24], [.95, 0, .3, .24], [-.5, 0, .8, .22], [.5, 0, .8, .22]] }); }
  if (kind === 'kasa') { const w = rgb(150, 104, 62); s.box(-.32, -.32, 0, .32, .32, .56, w, { top: rgb(222, 116, 38) }); Object.assign(o, { m: 16, size: [.64, .64, .56], com: .28, breakV: 60, sph: [[0, 0, .3, .3]] }); }
  if (kind === 'durak') { for (let i = 0; i < 6; i++) s.box(-.06, -.06, i * .4, .06, .06, i * .4 + .4, i % 2 ? rgb(34, 34, 40) : rgb(222, 222, 226)); s.box(-.24, -.24, 2.4, .24, .24, 2.86, rgb(255, 178, 40), { tag: 'ikaz' }); Object.assign(o, { m: 40, size: [.3, .3, 2.6], com: 1.2, breakV: 500, sph: [[0, 0, .2, .2], [0, 0, 1.2, .2], [0, 0, 2.6, .24]] }); }
  for (const v of s.v) v[2] -= o.com; s.o = s.v.map(v => v.slice()); for (const a of o.sph) a[2] -= o.com; const b = new Body({ ...o, shape: s }).yaw(yaw); b.p = [x, y, groundH(x, y) + o.com]; b.home = b.p.slice(); b.on = 1; b.sph0 = b.sph.map(a => a.slice()); b.noShadow = kind === 'lamba'; return b;
}
const ESYA = [['lamba', -3.4, 5], ['lamba', -17, 5], ['lamba', -31, 5], ['lamba', 4.6, 5.4], ['lamba', 13.6, 5.2], ['lamba', 27, 5], ['lamba', 41, 5], ['lamba', 4.8, 18], ['lamba', 13.4, 29], ['lamba', 4.8, 42], ['lamba', -9, -5.2], ['lamba', 6.5, -5.6], ['lamba', 20, -5.2], ['lamba', 34, -5.2], ['lamba', -24, -5.2], ['lamba', -40, -5.2], ['lamba', -7, -17.5],
  ['durak', -2, 4.3], ['durak', 3, -4.3], ['kardan', 9.6, -8], ['kardan', -6.2, -8.6], ['bank', -7.6, -13.4, 1.57], ['bank', 2.4, -7.2], ['bank', 12.6, -9.6, .4], ['masa', -13, 5.9], ['tabure', -13.8, 5.9], ['tabure', -12.2, 5.8], ['masa', -10.4, 6.1], ['tabure', -11.1, 5.8], ['tabure', -9.6, 6.1], ['masa', -7.6, 5.9], ['tabure', -8.3, 6], ['tabure', -6.8, 5.7],
  ['kasa', 16.4, 6.4], ['kasa', 17.2, 6.5], ['kasa', 16.8, 5.8], ['kasa', 23.6, 6.4], ['cit', 26, -10.6], ['cit', 28.7, -10.6], ['cit', 31.4, -10.6], ['cit', 34.1, -10.6], ['cit', -17.6, 16.2], ['cit', -20.3, 16.2], ['cit', -23, 16.2], ['cit', 4.5, 30, 1.57], ['cit', 13.8, 17.6, 1.57], ['cit', 14.4, -11, .2], ['cit', 17.2, -10.6, .1]];
