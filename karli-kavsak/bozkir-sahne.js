// Bozkırda bir dağ yamacı. u: ekranda sağa, v: ekranda yukarı (yamaç v yönünde yükselir).
const S2 = Math.SQRT1_2, XY = (u, v) => [(u + v) * S2, (v - u) * S2], UV = (x, y) => [(x - y) * S2, (x + y) * S2];
const KAR = rgb(206, 196, 168); // tozun rengi
const NO = (() => { const P = new Float32Array(65536), r = rng(1453); for (let i = 0; i < 65536; i++) P[i] = r(); const a = (x, y) => P[((y & 255) << 8) | (x & 255)]; return { h: a, n: (x, y) => { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); return lerp(lerp(a(i, j), a(i + 1, j), f), lerp(a(i, j + 1), a(i + 1, j + 1), f), g); } }; })();
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const yolV = u => -7 + 6.2 * Math.sin((u + 9) * .058) + 1.6 * Math.sin(u * .13), yolD = u => (yolV(u + .5) - yolV(u - .5)), YARI = 3.15;
const yolUzak = (u, v) => { const d = yolD(u); return Math.abs(v - yolV(u)) / Math.sqrt(1 + d * d); };
const DAM = [15, 15.5], PINAR = [-15, 5.5]; // kulübe ve pınar (u,v)
const patika = v => 6 + (v + 4) * .42 + Math.sin(v * .35) * 1.3; // yoldan kulübeye toprak yol: u(v)
const patUzak = (u, v) => v > yolV(u) && v < 13.5 ? Math.abs(u - patika(v)) : 99;
function ham(u, v) { const n = NO.n(u * .045 + 40, v * .05 + 11), n2 = NO.n(u * .12 + 7, v * .13 + 90); return v * .24 + smooth(15, 42, v) * 13 + (n - .5) * 8 + (n2 - .5) * 1.5 - smooth(-14, -40, v) * 3; }
const yolZ = u => ham(u, yolV(u)) * .55 + (ham(u - 9, yolV(u - 9)) + ham(u + 9, yolV(u + 9))) * .225;
const ZN = 257, ZG = (() => { // yarım metrelik yükseklik ızgarası: çizim ve fizik aynı araziyi kullanır
  const Z = new Float32Array(ZN * ZN), zd = ham(...DAM), zp = ham(...PINAR);
  for (let j = 0; j < ZN; j++) for (let i = 0; i < ZN; i++) { const x = i / 2 - 64, y = j / 2 - 64, [u, v] = UV(x, y); let z = ham(u, v); z = lerp(zd, z, smooth(5.5, 10, Math.hypot(u - DAM[0], (v - DAM[1]) * 1.1))); z = lerp(zp, z, smooth(2.4, 6, Math.hypot(u - PINAR[0], v - PINAR[1]))); const d = yolUzak(u, v); z = lerp(yolZ(u), z, smooth(YARI + .5, YARI + 5, d)); if (d > YARI + .3 && d < YARI + 1.7) z -= .12; z += (NO.n(x * .9, y * .9) - .5) * .13 * smooth(YARI, YARI + 1.5, d); Z[j * ZN + i] = z; } return Z; })();
function groundH(x, y) { const a = clamp((x + 64) * 2, 0, ZN - 1.01), b = clamp((y + 64) * 2, 0, ZN - 1.01), i = a | 0, j = b | 0, f = a - i, g = b - j, k = j * ZN + i; return lerp(lerp(ZG[k], ZG[k + 1], f), lerp(ZG[k + ZN], ZG[k + ZN + 1], f), g); }
const groundN = (x, y) => V.norm([(groundH(x - .6, y) - groundH(x + .6, y)) / 1.2, (groundH(x, y - .6) - groundH(x, y + .6)) / 1.2, 1]);
const onRoad = (x, y) => { const [u, v] = UV(x, y); return yolUzak(u, v) < YARI; };
const yes = (u, v) => clamp(1.15 - Math.hypot(u - PINAR[0] - 1, (v - PINAR[1] + 2) * .8) / 8, 0, 1); // pınar çevresinde yeşillik

function paintGround() { // kısa yatay fırça vuruşları, dört beş düz ton; geçişler asla yumuşak değil
  const N = HRES, px = new Uint8Array(N * N * 4), n = NO.n, h = NO.h;
  const OT = [[118, 108, 64], [138, 126, 74], [154, 140, 84], [168, 154, 95], [181, 168, 109]], YS = [[84, 92, 50], [100, 110, 58], [116, 124, 66], [130, 137, 78], [143, 149, 90]], TP = [[104, 84, 66], [120, 98, 78], [134, 111, 90], [146, 124, 101], [156, 135, 112]], AS = [[56, 54, 54], [63, 61, 60], [70, 68, 66], [77, 75, 72], [86, 83, 79]];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = (i + .5) / 8 - 64, y = (j + .5) / 8 - 64, [u, v] = UV(x, y), d = yolUzak(u, v), g = h(i, j), st = n(u * 1.1 + 200, v * 3.4 + 200), big = n(u * .14 + 60, v * .2 + 70), t = clamp((st * .62 + big * .55 + g * .12 - .16) * 5, 0, 4.99) | 0; let c;
    const kenar = (n(u * 1.3 + 9, v * 1.3) - .5) * .7;
    if (d < YARI + kenar * .5) { const s = v - yolV(u), a = Math.abs(s), ru = n(u * .9, s * 5 + 40), iz = Math.abs(a - .75) < .24 || Math.abs(a - 2.4) < .24; let k = ru * 2.6 + g * .8 + (iz ? -.5 : .55) + (n(u * .3, s * .8) > .66 ? -1 : 0); c = AS[clamp(k + .4, 0, 4) | 0]; if (a < .075 && ((u + 500) % 3.6) < 1.7) c = [176, 170, 156]; else if (n(u * 1.7 + 30, s * 2.4) > .86) c = [46, 45, 46]; }
    else { const p = patUzak(u, v), mey = smooth(6.5, 3.5, Math.hypot(u - DAM[0] + 1.5, (v - DAM[1] + 3) * 1.3)), top = n(u * .1 + 20, v * .16 + 150) + (st - .5) * .35 + mey * .5 + smooth(YARI + 1.8, YARI, d) * .45, ye = yes(u, v) + (st - .5) * .5 + (n(u * .07 + 90, v * .1 + 9) - .5) * .7;
      if (p < 1.25 + kenar) c = (Math.abs(p - .65) < .28 ? TP : top + g * .2 > .62 ? TP : OT)[clamp(t + 1, 0, 4)]; else if (top > .72) c = TP[t]; else if (ye > .42) c = YS[t]; else c = OT[t]; if (v > 24 && n(u * .3, v * .5) + (st - .5) * .4 > .66 - (v - 24) * .006) c = [[108, 104, 97], [122, 117, 108], [134, 129, 119]][t % 3]; }
    const o = (j * N + i) * 4; px[o] = c[0]; px[o + 1] = c[1]; px[o + 2] = c[2]; px[o + 3] = 255;
  } return px;
}

class Scene {
  constructor() { this.m = new Mesh(); this.leaves = []; this.boxes = []; this.posts = []; this.lights = []; this.halos = []; this.chimneys = []; this.fires = []; this.nid = 12; this.build(); }
  blob(c, R, squash, N, col, r, tur = 0, sal = .7) { // yaprak topağı: üstü aydınlık, dibi koyu
    for (let i = 0; i < N; i++) { const a = r() * 6.283, w = r() * 2 - 1, q = Math.cbrt(.25 + .75 * r()), s = Math.sqrt(1 - w * w), n = [Math.cos(a) * s, Math.sin(a) * s, w], p = [c[0] + n[0] * R * q, c[1] + n[1] * R * q, c[2] + n[2] * R * squash * q], k = (.74 + .3 * (w * .5 + .5)) * (.9 + r() * .2), sc = col[(r() * col.length) | 0]; leaf(this.leaves, p, V.norm([n[0], n[1], n[2] + .55]), shade(sc, k), tur, 8, sal); }
  }
  ahlat(x, y, h, seed, col) { // yalnız yaban armudu: çatallı gövde, ayrı yaprak kümeleri
    const m = this.m, r = rng(seed), z = groundH(x, y), G = rgb(84, 70, 60), D = shade(G, .72); m.id = 2; const f = [x, y, z + h * .3]; m.beam([x, y, z - .2], f, h * .042, h * .034, D); for (let i = 0; i < 4; i++) m.beam([x + Math.cos(i * 1.6) * .32, y + Math.sin(i * 1.6) * .32, z - .1], [x, y, z + .5], .09, .07, D);
    const n = 6 + (r() * 2 | 0); for (let i = 0; i < n; i++) { const a = i / n * 6.283 + r() * .6, e = h * (.17 + r() * .15), k = i === 0 ? .06 : 1, q = [x + Math.cos(a) * e * k, y + Math.sin(a) * e * k, z + h * (.52 + r() * .22 + (i === 0 ? .2 : 0))], o = [lerp(f[0], q[0], .5), lerp(f[1], q[1], .5), lerp(f[2], q[2], .62)]; m.beam(f, o, h * .026, h * .018, G); m.beam(o, q, h * .018, .03, G); this.blob(q, h * (.13 + r() * .05), .72, 42, col, r); }
    this.posts.push({ x, y, r: h * .05, h: z + h * .4, tree: { x, y, h, r: h * .3 } });
  }
  cam(x, y, h, seed) { // sarıçam: çıplak kızıl gövde, yassı iğne katları
    const m = this.m, r = rng(seed), z = groundH(x, y); m.id = 2; m.beam([x, y, z - .2], [x + .1, y, z + h * .42], .17, .13, rgb(66, 50, 46)); m.beam([x + .1, y, z + h * .42], [x + .2, y, z + h * .86], .13, .07, rgb(168, 88, 56));
    for (let i = 0; i < 7; i++) { const t = i / 6, a = r() * 6.283, e = i > 4 ? .25 : h * (.17 - t * .06), q = [x + .15 + Math.cos(a) * e, y + Math.sin(a) * e, z + h * (.55 + t * .42)]; m.beam([x + .15, y, q[2] - .15], q, .05, .03, rgb(158, 82, 54)); this.blob(q, h * .13, .42, 34, [rgb(74, 104, 82), rgb(86, 118, 94), rgb(62, 92, 70)], r, r() < .7 ? 3 : 0, .6); }
    this.posts.push({ x, y, r: .25, h: z + h * .5, tree: { x, y, h, r: h * .16 } });
  }
  kavak(x, y, h, seed) { const m = this.m, r = rng(seed), z = groundH(x, y); m.id = 2; m.beam([x, y, z - .2], [x, y, z + h * .9], .14, .05, rgb(150, 144, 130)); for (let i = 0; i < h * 17; i++) { const t = .16 + .84 * Math.pow(r(), .9), a = r() * 6.283, R = h * .085 * Math.sin(Math.min(1, t * 1.05) * Math.PI * .93 + .15) + .1, q = [x + Math.cos(a) * R, y + Math.sin(a) * R, z + h * t], k = .8 + r() * .35; leaf(this.leaves, q, V.norm([Math.cos(a), Math.sin(a), .6]), r() < .5 ? rgb(128 * k, 136 * k, 66 * k) : rgb(150 * k, 144 * k, 72 * k), 0, 8, .8 + t * .8); } this.posts.push({ x, y, r: .22, h: z + h * .5, tree: { x, y, h, r: h * .09 } }); }
  ardic(x, y, h, seed) { const r = rng(seed), z = groundH(x, y); for (let i = 0; i < h * h * 22 + 14; i++) { const t = Math.pow(r(), 1.2), a = r() * 6.283, R = h * .4 * Math.pow(1 - t, .7) * Math.sqrt(.3 + .7 * r()), k = .72 + t * .4 + r() * .12; leaf(this.leaves, [x + Math.cos(a) * R, y + Math.sin(a) * R, z + .15 + h * t * .9], V.norm([Math.cos(a), Math.sin(a), .8]), rgb(78 * k, 96 * k, 66 * k), r() < .6 ? 0 : 3, 8, .3); } if (h > 1.3) this.posts.push({ x, y, r: .3, h: z + h * .7, tree: { x, y, h, r: h * .3 } }); }
  tas(u, v, R, seed, o) { if (yolUzak(u, v) < YARI + R * 1.3 + .3) return; const [x, y] = XY(u, v); this.m.id = 8 + (this.nid++ % 110); rock(this.m, x, y, groundH(x, y), R, seed, o); if (R > .45) this.posts.push({ x, y, r: R * .85, h: groundH(x, y) + R * .75 }); }
  build() {
    const m = this.m, L = this.leaves, W = [1, 1, 1], r = rng(2024), g = { mat: MAT.ZEMIN + MAT.GOLGESIZ };
    for (let j = 0; j < 128; j++) for (let i = 0; i < 128; i++) { const x = i - 64, y = j - 64, p = [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]].map(q => [q[0], q[1], groundH(q[0], q[1])]), n = [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]].map(q => groundN(q[0], q[1])); for (const k of [0, 1, 2, 0, 2, 3]) m.vert(p[k], n[k], W, g.mat, 0, 0); }
    // kaya öbekleri: yamaçta üç büyük küme, yukarıda sarp kayalık
    const kume = (u, v, R, n, s) => { this.tas(u, v, R, s); for (let i = 1; i < n; i++) { const a = i * 2.4 + s, d = R * (1.05 + r() * .9), q = R * (.25 + r() * .5); if (yolUzak(u + Math.cos(a) * d, v + Math.sin(a) * d) > YARI + q + .4) this.tas(u + Math.cos(a) * d, v + Math.sin(a) * d * .8, q, s * 7 + i); } };
    kume(-1.5, 8.5, 1.7, 7, 3); kume(-22, -20, 1.5, 5, 5); kume(23.5, -9, 1.35, 6, 6); kume(-27, 12, 1.9, 6, 8); kume(29, 10, 1.6, 5, 9); kume(5, -18.5, 1.1, 4, 11); kume(-9, 19, 1.5, 6, 12); kume(33, 22, 2.2, 6, 14); kume(-38, 0, 1.8, 5, 15);
    // kayalık kuşak: yamacı bölen katman, pınarın üstünden sırta doğru
    for (let i = 0; i < 64; i++) { const u = -52 + i * 1.02 + r() * .8, v = 17.5 + Math.sin(u * .16) * 2.2 + (i % 3) * 1.25 + r() * .6 + smooth(0, 14, u) * 12; if (NO.n(u * .22 + 5, 3) < .3) continue; this.tas(u, v, .75 + r() * 1.25, 300 + i, { sz: .75 + r() * .4 }); }
    for (let i = 0; i < 60; i++) { const u = r() * 116 - 58, v = 25 + r() * 28; this.tas(u, v, 1 + r() * 2.3 * smooth(24, 40, v), 100 + i, { sz: .8 + r() * .4 }); }
    for (let i = 0; i < 230; i++) { const u = r() * 110 - 55, v = r() * 80 - 38; if (yolUzak(u, v) < YARI + .7 || patUzak(u, v) < 1.4 || Math.hypot(u - DAM[0], v - DAM[1]) < 6) continue; this.tas(u, v, .13 + r() * r() * .4, 400 + i); }
    // ağaçlar
    const guz = [rgb(150, 142, 62), rgb(132, 130, 58), rgb(112, 116, 54), rgb(168, 148, 66)], at = (u, v) => XY(u, v);
    this.ahlat(...at(-7.5, 1.6), 6.6, 21, guz); this.ahlat(...at(20.5, 4.5), 5.6, 23, [rgb(128, 126, 58), rgb(112, 114, 54), rgb(146, 136, 62)]); this.ahlat(...at(12, -17.5), 6, 24, guz); this.ahlat(...at(-31, -7), 6.2, 25, guz); this.ahlat(...at(38, 2), 6.4, 26, guz); this.ahlat(...at(-20, 21), 5.4, 27, guz); this.ahlat(...at(-14, -24), 6.2, 29, guz);
    for (const [u, v, h] of [[-13, 10.5, 8.6], [-17.6, 9.6, 9.6], [-19.6, 6.4, 8], [-11.2, 8.2, 7.2]]) this.kavak(...at(u, v), h, (u * 91 + v * 7 + 4000) | 0);
    for (const [u, v, h] of [[24, 19, 7.6], [27, 16.5, 8.4], [30.5, 27, 8], [-34, 22, 8.6], [-30, 26, 7.6], [2, 25, 7.8], [6, 28, 8.6], [-3, 30, 8], [42, 14, 8.2], [44, 20, 7.4], [-44, 14, 8], [18, 30, 8]]) this.cam(...at(u, v), h, (u * 17 + v * 41 + 6000) | 0);
    for (let i = 0; i < 74; i++) { const u = r() * 112 - 56, v = r() * 74 - 34; if (yolUzak(u, v) < YARI + 1.6 || patUzak(u, v) < 2 || Math.hypot(u - DAM[0], v - DAM[1]) < 7 || yes(u, v) > .3 || Math.hypot(u, v + 1) < 5 || this.posts.some(p => Math.hypot(p.x - XY(u, v)[0], p.y - XY(u, v)[1]) < p.r + 1.4)) continue; this.ardic(...at(u, v), .7 + r() * 1.5, 900 + i); }
    // ot, geven, sarı çiçek: binlerce damga. Yoğunluk öbek öbek değişir.
    for (let i = 0; i < 60000; i++) { const x = r() * 124 - 62, y = r() * 124 - 62, [u, v] = UV(x, y); if (Math.abs(u) > 50 || v < -40 || v > 46) continue; const d = yolUzak(u, v), den = NO.n(u * .16 + 31, v * .22 + 17), p = patUzak(u, v); if (d < YARI + .15 || p < 1 && Math.abs(p) < 1 || Math.hypot(u - DAM[0], (v - DAM[1]) * 1.2) < 4.6) continue; const top = NO.n(u * .1 + 20, v * .16 + 150); if (r() > smooth(.34, .74, den) * .95 + (d < YARI + 1.4 ? .5 : .06) - (top > .7 ? .5 : 0)) continue;
      const Y = yes(u, v) + (NO.n(u * .07 + 90, v * .1 + 9) - .5) * .7 > .42, k = .84 + r() * .3, z = groundH(x, y), n = groundN(x, y), q = r(); let c, t = 1, s = 8; if (Y) { c = q < .7 ? rgb(112 * k, 124 * k, 60 * k) : rgb(142 * k, 146 * k, 78 * k); t = q < .35 ? 2 : 1; } else if (den > .62 && q < .3) { c = q < .13 ? rgb(164 * k, 142 * k, 66 * k) : rgb(112 * k, 112 * k, 78 * k); t = 2; } else c = q < .62 ? rgb(148 * k, 134 * k, 80 * k) : q < .85 ? rgb(130 * k, 116 * k, 68 * k) : rgb(120 * k, 118 * k, 66 * k); leaf(L, [x, y, z], n, c, t, s, t === 1 ? .9 : .35, 1); }
    this.dam(); this.pinar(); this.agil();
    m.id = 0;
  }
  dam() { // taş kulübe
    const m = this.m, [cx, cy] = XY(...DAM), z = groundH(cx, cy), x0 = cx - 2.9, x1 = cx + 2.9, y0 = cy - 2.1, y1 = cy + 2.1, h = 2.5, T = rgb(150, 140, 124), A = rgb(74, 56, 44), n = [0, -1, 0]; m.id = 125; m.box(x0, y0, z - .6, x1, y1, z + h, T, { mat: MAT.TAS }); this.boxes.push([x0, y0, z - 1, x1, y1, z + h]);
    const q = (a, b, c, d, e, col, o) => m.quad([a, y0 - e, c], [b, y0 - e, c], [b, y0 - e, d], [a, y0 - e, d], col, { n, ...o }); q(cx + .5, cx + 1.7, z, z + 2.05, .04, A); q(cx + .62, cx + 1.58, z, z + 1.95, .07, rgb(104, 84, 62)); q(cx - 1.9, cx - .7, z + .85, z + 1.85, .04, A); q(cx - 1.78, cx - .82, z + .97, z + 1.73, .07, rgb(255, 206, 120), { emis: .8 }); q(cx - 1.35, cx - 1.25, z + .97, z + 1.73, .09, A); m.quad([x0 - .05, cy + .5, z + 1], [x0 - .05, cy - .4, z + 1], [x0 - .05, cy - .4, z + 1.7], [x0 - .05, cy + .5, z + 1.7], rgb(255, 196, 110), { n: [-1, 0, 0], emis: .8 });
    const e = .45, X0 = x0 - e, X1 = x1 + e, Y0 = y0 - e, Y1 = y1 + e, Z = z + h, H = 1.5, C = rgb(140, 84, 62); m.id = 126; m.box(X0, Y0, Z - .05, X1, Y1, Z + .16, A); const t = Z + .16; m.quad([X0, Y0, t], [X1, Y0, t], [X1, cy, t + H], [X0, cy, t + H], C, { mat: MAT.CATI }); m.quad([X1, Y1, t], [X0, Y1, t], [X0, cy, t + H], [X1, cy, t + H], C, { mat: MAT.CATI }); m.quad([X0 + e, Y1 - e, t], [X0 + e, Y0 + e, t], [X0 + e, cy, t + H - .2], [X0 + e, cy, t + H - .2], T, { mat: MAT.TAS, n: [-1, 0, 0] });
    m.id = 127; m.box(cx + 1.5, cy + .3, Z, cx + 2.1, cy + .9, Z + 2.2, shade(T, .9), { mat: MAT.TAS }); this.chimneys.push([cx + 1.8, cy + .6, Z + 2.4]);
    this.lights.push({ p: [cx - 1.3, y0 - .5, z + 1.4], d: V.norm([0, -.8, -.6]), o: 0, i: .8, c: [1, .68, .34], r: 6.5, near: .3 }, { p: [x0 - .5, cy, z + 1.4], d: V.norm([-.8, 0, -.6]), o: 0, i: .8, c: [.9, .6, .3], r: 5.5, near: .3 });
    m.id = 121; for (let i = 0; i < 5; i++) for (let j = 0; j < 4 - (i >> 1); j++) m.box(x1 + .1 + j * .02, y0 + .2 + j * .42, z + i * .24, x1 + 1, y0 + .56 + j * .42, z + .22 + i * .24, shade(rgb(136, 100, 66), .85 + ((i * 3 + j * 5) % 4) * .1)); // odun
    m.id = 122; const bx = cx - 3.6, by = cy - 3.4, bz = groundH(bx, by); m.box(bx - .8, by - .2, bz, bx + .8, by + .2, bz + .45, rgb(120, 92, 66)); this.ocak = [cx - 2.2, cy - 5.6]; const [ox, oy] = this.ocak, oz = groundH(ox, oy); this.ocakZ = oz; for (let i = 0; i < 8; i++) { m.id = 118; rock(m, ox + Math.cos(i * .785) * .62, oy + Math.sin(i * .785) * .62, oz, .2, 70 + i, { c: rgb(96, 90, 86) }); } m.beam([ox - .4, oy - .2, oz + .1], [ox + .35, oy + .2, oz + .22], .08, .07, rgb(60, 42, 34)); m.beam([ox - .3, oy + .3, oz + .1], [ox + .3, oy - .3, oz + .25], .08, .07, rgb(50, 36, 30)); this.fires.push({ p: [ox, oy, oz + .5], fire: .55 });
  }
  pinar() { // taş yalaklı pınar
    const m = this.m, [cx, cy] = XY(...PINAR), z = groundH(cx, cy), T = rgb(148, 142, 132); m.id = 123; m.box(cx - 1.6, cy, z - .3, cx + 1.6, cy + .5, z + 1.7, T, { mat: MAT.TAS }); m.box(cx - .1, cy - .4, z + .95, cx + .1, cy, z + 1.08, rgb(90, 76, 62)); m.id = 124; m.box(cx - 2.6, cy - 1.15, z - .3, cx + 2.6, cy - .2, z + .55, shade(T, .92), { mat: MAT.TAS }); m.quad([cx - 2.4, cy - .98, z + .56], [cx + 2.4, cy - .98, z + .56], [cx + 2.4, cy - .36, z + .56], [cx - 2.4, cy - .36, z + .56], rgb(96, 126, 136)); this.boxes.push([cx - 2.6, cy - 1.15, z - 1, cx + 2.6, cy + .5, z + 1.2]); this.oluk = [cx, cy - .4, z + 1];
  }
  agil() { // kuru taş ağıl
    const c = [24.5, 13]; for (let i = 0; i < 46; i++) { const a = -2.2 + i / 46 * 5.2, u = c[0] + Math.cos(a) * 4.4, v = c[1] + Math.sin(a) * 3.6; for (let k = 0; k < 2; k++) { const [x, y] = XY(u + (k ? .1 : 0), v); this.m.id = 110 + (i & 7); rock(this.m, x, y, groundH(x, y) + k * .36, .36 - k * .05, 2000 + i * 2 + k, { sz: .8 }); } if (i % 2 === 0) { const [x, y] = XY(u, v); this.posts.push({ x, y, r: .4, h: groundH(x, y) + .8 }); } }
  }
}
const ESYA = [], GECIT = [0, 0], KASIS = [], YOL = YARI, makeProp = null;
