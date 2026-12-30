// Kampın öteki çadırları: kar tüneli, otomatik kubbe, şişme aile çadırı, kabinli çardak, küp çadır.
// Hepsi aynı 3,7 x 3,3 tabana oturur, kapıları önde (-y) aynı yerdedir. on: önde uzanan gölgeliğin boyu (metre), kanat: gölgeliğin yan duvarı.
// Yeni çadır: CTUR'a bir satır, f(m, S, acik, yan, ka) çizimi. acik 1 iken kameraya bakan yüz ve çatı kalkar, içi görünür.
{
  const PI = Math.PI, W = CADIR.w / 2 + .1, DD = CADIR.d / 2 + .06, q0 = CADIR.kapi / 2, GS = { mat: MAT.GOLGESIZ }, E = .42;
  const yuz4 = (m, acik, yan, orta = [0, 0, .4]) => (a, b, c, d, C, o = {}) => {
    const u = V.sub(b, a), v = V.sub(d, a); let n = V.cross(u, v); if (V.len(n) < 1e-5) n = V.cross(V.sub(c, b), v); n = V.norm(n); const r = V.sub([0, 1, 2].map(i => (a[i] + b[i] + c[i] + d[i]) / 4), orta); if (V.dot(n, r) < 0) n = n.map(x => -x);
    if (acik && (o.cati || (n[0] * yan - n[1]) * .7071 > .2 || n[2] > .93)) { const z0 = Math.min(a[2], b[2], c[2], d[2]); if (o.cati || z0 > .1) return; const ks = (p, s) => p[2] > .2 ? lerp3(s, p, clamp((.2 - s[2]) / (p[2] - s[2] || 1), 0, 1)) : p; if (Math.abs((a[0] + b[0]) / 2) < q0 && r[1] < -1) return; m.quad(a, b, ks(c, b), ks(d, a), C, { n, emis: E }); return; }
    const e = o.emis === undefined ? E : o.emis; m.quad(a, b, c, d, C, { n, emis: e, ...(acik ? GS : {}) }); if (acik) { const k = p => p.map((x, i) => x - n[i] * .02); m.quad(k(a), k(b), k(c), k(d), TON(C, 1.05), { n: n.map(x => -x), emis: e, ...GS }); }
  };
  const lerp3 = (a, b, t) => a.map((x, i) => lerp(x, b[i], t)), HV0 = rgb(40, 34, 30);
  const taban = (m, C, w = W - .2, d = DD - .18) => { m.id = 0; m.box(-w, -d, .01, w, d, .05, C); };
  const ip = (m, a, b, C = rgb(206, 200, 184)) => { m.beam(a, b, .012, .012, C); m.box(b[0] - .03, b[1] - .03, b[2] - .1, b[0] + .03, b[1] + .03, b[2] + .1, KB.demir); };
  // Kapı: yüzeye oturan kemer. y(x, z) çadır yüzü; ka 1 kapalı. bez kapalıyken görünen kumaş, biye kenar şeridi
  const kapi = (m, y, zk, ka, bez, biye, duz) => { const P = (x, z, o = .03) => [x, y(x, z) - o, z], gen = z => duz || z < zk * .55 ? q0 : q0 * Math.sqrt(Math.max(0, 1 - Math.pow((z - zk * .55) / (zk * .45), 2))), Z = [.03, .16, .32, .48, .64, .78, .9, .98].map(k => k * zk), n = V.norm([0, -1, .3]); for (let j = 1; j < Z.length; j++) { const a = Z[j - 1], b = Z[j], kp = b <= zk * ka + .001, ga = gen(a), gb = gen(b); for (const s of [-1, 1]) { m.id = kp ? 1 : 0; m.quad(P(s * ga, a), P(0, a), P(0, b), P(s * gb, b), kp ? bez : HV0, { n, emis: kp ? E : .5 }); m.id = 0; m.beam(P(s * ga, a, .05), P(s * gb, b, .05), .024, .024, biye); } } { const b = Z[Z.length - 1], g = gen(b); m.beam(P(-g, b, .05), P(g, b, .05), .024, .024, biye); } };
  const kapIc = (m, ka, C) => { if (ka > 0) { m.id = 0; m.box(-q0, -DD - .02, .05, q0, -DD + .03, .05 + .2 * ka, C); } };
  const cubuk = (m, L, r, C) => { m.id = 0; for (let i = 1; i < L.length; i++) m.beam(L[i - 1], L[i], r, r, C); };

  // ---- kar tüneli: dışarıdan direkli, etekli, iki ucu yatık ----
  const KES = [[-1.78, .06, 1.2], [-1.45, .62, 1.42], [-1.05, 1.24, 1.66], [-.6, 1.78, 1.86], [-.1, 2.1, 1.95], [.4, 2.02, 1.92], [.85, 1.62, 1.8], [1.3, .98, 1.56], [1.75, .06, 1.2]], kes = y => { let i = 1; while (i < KES.length - 1 && KES[i][0] < y) i++; const a = KES[i - 1], b = KES[i], f = clamp((y - a[0]) / (b[0] - a[0]), 0, 1); return [y, lerp(a[1], b[1], f), lerp(a[2], b[2], f)]; }, yay = ([y, h, w], t, k = 1) => { const a = t * PI, c = Math.cos(a), s = Math.sin(a); return [-Math.sign(c) * Math.pow(Math.abs(c), .72) * w * k, y, Math.pow(s, .8) * h * k]; };
  const tunel = (m, S, acik, yan, ka) => {
    const Y = rgb(38, 78, 62), G = rgb(104, 112, 114), K = rgb(30, 34, 34), Q = yuz4(m, acik, yan), n = 12; taban(m, rgb(86, 92, 96), 1.6, 1.5);
    for (let j = 1; j < KES.length; j++) for (let i = 0; i < n; i++) { const a = KES[j - 1], b = KES[j]; m.id = 1; Q(yay(a, i / n), yay(b, i / n), yay(b, (i + 1) / n), yay(a, (i + 1) / n), j > 6 ? G : TON(Y, j === 4 ? 1.12 : 1)); }
    m.id = 0; const et = []; for (const k of KES) et.push([-k[2], k[0]]); for (const k of KES.slice().reverse()) et.push([k[2], k[0]]); et.forEach((a, i) => { const b = et[(i + 1) % et.length], d = ([x, y]) => [x * 1.2, y * 1.2 + (Math.abs(y) > 1.7 ? Math.sign(y) * .06 : 0), .02]; if (Math.abs(a[0] + b[0]) < .1 && a[1] < 0 || acik && a[1] + b[1] < -2.4) return; m.quad([a[0], a[1], .14], d(a), d(b), [b[0], b[1], .14], TON(Y, .7), { n: [0, 0, 1], emis: 0 }); });
    if (acik) return kapIc(m, ka, Y); const yz = (x, z) => { for (let y = -1.78; y < 0; y += .06) { const k = kes(y), r = Math.min(.999, Math.abs(x) / k[2]), a = Math.acos(Math.pow(r, 1 / .72)); if (Math.pow(Math.sin(a), .8) * k[1] >= z) return y; } return 0; }; kapi(m, yz, 1.46, ka, TON(Y, 1.1), K);
    for (const [y0, y1] of [[-1.5, .5], [.5, -1.5], [-.1, -.1], [.95, 1.35]]) { const L = []; for (let i = 0; i <= 12; i++) L.push(yay(kes(lerp(y0, y1, i / 12)), i / 12, 1.045)); cubuk(m, L, .026, rgb(176, 182, 184)); } for (const s of [-1, 1]) { ip(m, [s * 1.6, -.1, 1.1], [s * 2.6, -.2, .04]); ip(m, [s * 1.2, 1.2, .8], [s * 1.9, 2.3, .04]); }
  };

  // ---- otomatik kubbe: tepesi göbekli, turuncu kollu dış direkler, siyah etek, sinekli kapı ----
  const kubbe = (m, S, acik, yan, ka) => {
    const Y = rgb(42, 124, 78), K = rgb(36, 36, 40), T = rgb(206, 78, 40), H = 2, n = 8, Q = yuz4(m, acik, yan), g = t => Math.pow(Math.cos(t * PI / 2), .62), z = t => Math.sin(t * PI / 2) * H, kd = (i, t, k = 1) => { const e = (i / n) % 4, kn = Math.floor(e), f = (e - kn) * 2 - 1, yv = 1 + .1 * (1 - f * f), r = g(t) * k, [x, y] = [[f, -yv], [yv, f], [-f, yv], [-yv, -f]][kn]; return [x * W * r * .97, y * DD * r * .97, z(t)]; }, B = [0, .14, .3, .46, .62, .78, .9, .985]; taban(m, rgb(70, 74, 80));
    for (let j = 1; j < B.length; j++) for (let i = 0; i < n * 4; i++) { m.id = j === 1 ? 1 : 2; Q(kd(i, B[j - 1]), kd(i + 1 - 1e-6, B[j - 1]), kd(i + 1 - 1e-6, B[j]), kd(i, B[j]), j === 1 ? K : TON(Y, j > 5 ? 1.1 : 1)); }
    if (acik) return kapIc(m, ka, Y); const yz = (x, zz) => { const t = Math.asin(clamp(zz / H, 0, 1)) / (PI / 2), r = g(t), f = clamp(x / (W * r * .97), -1, 1); return -(1 + .1 * (1 - f * f)) * DD * r * .97; }; kapi(m, yz, 1.42, ka, rgb(58, 82, 74), T);
    for (let c = 0; c < 4; c++) { const L = []; for (let k = 0; k <= 8; k++) L.push(kd(c * n, k / 8 * .97, k ? 1.05 : 1.16)); cubuk(m, L, .024, K); for (const a of [2, 4, 6]) m.beam(L[a], lerp3(L[a], L[a + 1], .8), .05, .05, T); m.box(L[0][0] - .05, L[0][1] - .05, 0, L[0][0] + .05, L[0][1] + .05, .06, K); } m.id = 0; m.halka([[H + .02, 0, 0, .1, .1], [H + .13, 0, 0, .07, .07]], K, {}, 7);
    { const a = [-1.02, yz(-1.02, .9) - .04, .9], b = [0, yz(0, 1.6) - .05, 1.6], c = [1.02, yz(1.02, .9) - .04, .9]; m.beam(a, b, .03, .03, TON(Y, .72)); m.beam(b, c, .03, .03, TON(Y, .72)); }
  };

  // ---- şişme aile çadırı: hava kemerleri, beyaz sırt, bej etek, önde geniş saçak ----
  const kemer = (y, t, k = 1, H = 2.3) => { const a = t * PI, c = Math.cos(a), s = Math.sin(a); return [-Math.sign(c) * Math.pow(Math.abs(c), .5) * W * k, y, Math.pow(s, .74) * H * (k > 1 ? 1 + (k - 1) * .8 : k)]; };
  const sisme = (m, S, acik, yan, ka) => {
    const B = rgb(176, 150, 118), A = rgb(214, 212, 204), C = rgb(96, 110, 118), Q = yuz4(m, acik, yan), n = 14, YS = [-DD, -.75, .35, DD], on = -DD - S.on; taban(m, rgb(120, 118, 114));
    for (let j = 1; j < YS.length; j++) for (let i = 0; i < n; i++) { const yn = i < 3 || i > 10, P = (y, k) => kemer(y, k / n); m.id = yn ? 1 : 2; Q(P(YS[j - 1], i), P(YS[j], i), P(YS[j], i + 1), P(YS[j - 1], i + 1), i < 2 || i > 11 ? B : A); }
    for (const s of [-1, 1]) if (!(acik && s === yan)) for (const [a, b] of [[-.55, .15], [.55, 1.35]]) { m.id = 0; const x = z => s * W * (z > 1.4 ? .965 : .995) + s * (acik ? -.06 : .05); m.quad([x(.85), a, .85], [x(.85), b, .85], [x(1.45), b - .06, 1.45], [x(1.45), a + .06, 1.45], C, { n: [s * (acik ? -1 : 1), 0, .1], emis: .8 }); }
    m.id = 1; { const ar = (y, d) => { for (let i = 0; i < n; i++) { const a = kemer(y, i / n), b = kemer(y, (i + 1) / n); if (a[0] < -q0 - .05 && b[0] <= -q0 + .3 || b[0] > q0 + .05 && a[0] >= q0 - .3 || d > 0) Q([a[0], y, 0], [b[0], y, 0], b, a, d > 0 ? A : B); else { const u = Math.min(a[2], b[2]); if (u > 1.95) Q([a[0], y, 1.9], [b[0], y, 1.9], b, a, B); } } }; ar(DD, 1); ar(-DD, -1); }
    if (acik) kapIc(m, ka, B); else kapi(m, () => -DD - .02, 1.9, ka, rgb(78, 76, 76), rgb(150, 146, 138), 1);
    // saçak: sırtın öne uzantısı, uçları yere iner
    if (!acik) for (let i = 0; i < n; i++) { const a0 = kemer(-DD, i / n), b0 = kemer(-DD, (i + 1) / n), uc = (t, p) => { const s = Math.sin(t * PI); return [p[0] * 1.03, lerp(-DD - .35, on, Math.pow(s, .6)), p[2] * .96]; }, a1 = uc(i / n, a0), b1 = uc((i + 1) / n, b0); m.id = 2; m.quad(a0, b0, b1, a1, i < 2 || i > 11 ? B : A, { n: V.norm([(a0[0] + b0[0]) * .3, -.25, .5 + a0[2] * .3]), emis: .2 }); m.id = 0; m.beam(a1, b1, .035, .035, TON(B, .82)); }
    if (!acik) for (const y of [-DD + .1, -.62, .42, DD - .1]) { const L = []; for (let i = 0; i <= 14; i++) L.push(kemer(y, i / 14, 1.05)); m.id = 1; for (let i = 1; i < L.length; i++) KISI.boru(m, L[i - 1], L[i], .085, .085, rgb(222, 220, 212), 6); }
    m.id = 0; if (!acik) for (const s of [-1, 1]) { ip(m, [s * 1.2, on + .1, 1.86], [s * 1.7, on - .75, .04]); ip(m, [s * W, .9, 1.4], [s * 2.8, 1.1, .04]); }
  };

  // ---- kabinli çardak: gri kırma çatı, arka yarısı pencereli oda, ön yarısı açık gölgelik ----
  const cardak = (m, S, acik, yan, ka) => {
    const G = rgb(84, 88, 98), G2 = rgb(66, 70, 80), D = rgb(196, 198, 200), F = rgb(38, 42, 48), Q = yuz4(m, acik, yan), w = W - .05, y0 = -DD, y1 = DD - .05, yo = -DD - S.on, zs = 2.08; taban(m, rgb(104, 104, 108));
    const du = (a, b, kp) => { const n = 6; for (let i = 0; i < n; i++) { const p = lerp3(a, b, i / n), q = lerp3(a, b, (i + 1) / n), u = z => [p[0], p[1], z], v = z => [q[0], q[1], z]; if (kp && Math.abs((p[0] + q[0]) / 2) < q0 * .9) { m.id = 1; Q(u(1.86), v(1.86), v(zs), u(zs), G); continue; } m.id = 1; Q(u(0), v(0), v(zs), u(zs), G); } };
    du([-w, y0, 0], [w, y0, 0], 1); du([w, y0, 0], [w, y1, 0]); du([-w, y0, 0], [-w, y1, 0]); du([-w, y1, 0], [w, y1, 0]);
    // cam niyetine siyah tül, yukarı toplanmış perdesiyle
    const pen = (a, b, nr) => { m.id = 0; const k = nr.map(x => x * .035), u = (p, z) => [p[0] + k[0], p[1] + k[1], z]; m.quad(u(a, .85), u(b, .85), u(b, 1.7), u(a, 1.7), F, { n: nr, emis: .9 }); m.beam(u(a, 1.74), u(b, 1.74), .055, .045, rgb(150, 152, 156)); for (const p of [a, b]) m.beam(u(p, .85), u(p, 1.7), .02, .02, G2); };
    if (!acik) { pen([-1.7, y0], [-.86, y0], [0, -1, 0]); pen([.86, y0], [1.7, y0], [0, -1, 0]); for (const s of [-1, 1]) pen([s * w, -1.05], [s * w, .75], [s, 0, 0]); } else pen([-yan * (w - .06), -1.05], [-yan * (w - .06), .75], [yan, 0, 0]);
    if (acik) kapIc(m, ka, G); else { kapi(m, () => y0 - .02, 1.86, ka, G2, rgb(150, 152, 156), 1); if (ka < .5) for (const s of [-1, 1]) { m.id = 0; m.quad([s * q0, y0 - .07, 1.8], [s * .12, y0 - .07, 1.8], [s * .5, y0 - .07, .75], [s * q0, y0 - .07, .7], rgb(112, 116, 124), { n: [0, -1, .1] }); } }
    m.id = 0; for (const s of [-1, 1]) { for (const y of [y0, y1, yo + .06]) { if (acik && s === yan && y !== y1 && y !== yo + .06) { m.box(s * w - .04, y - .04, 0, s * w + .04, y + .04, .25, D); continue; } m.box(s * w - .035, y - .035, -.3, s * w + .035, y + .035, zs + .05, D); for (const z of [.4, .9, 1.4]) m.box(s * w - .045, y - .045, z, s * w + .045, y + .045, z + .06, F); } }
    if (acik) return; // çatı
    const r0 = yo + 1.35, r1 = y1 - 1.35, zt = 2.92, k = .12, a = [-w - k, yo - .05, zs + .16], b = [w + k, yo - .05, zs + .16], c = [w + k, y1 + k, zs + .16], d = [-w - k, y1 + k, zs + .16], t0 = [0, r0, zt], t1 = [0, r1, zt]; m.id = 2; const ct = (p, C) => { const n0 = V.norm(V.cross(V.sub(p[1], p[0]), V.sub(p[2], p[0]))), n = n0[2] < 0 ? n0.map(x => -x) : n0; for (let i = 0; i < 4; i++) { const f = i / 4, g = (i + 1) / 4, s = Math.sin(f * PI) * .1, s2 = Math.sin(g * PI) * .1, L = q => [lerp3(p[0], p[3], q), lerp3(p[1], p[2], q)], [u, v] = L(f), [u2, v2] = L(g); u[2] -= s; v[2] -= s; u2[2] -= s2; v2[2] -= s2; m.quad(u, v, v2, u2, C, { n, emis: .25 }); } }; ct([a, b, t0, t0], TON(G, 1.05)); ct([b, c, t1, t0], TON(G, 1.12)); ct([c, d, t1, t1], G); ct([d, a, t0, t1], TON(G, 1.1)); for (const [p, q, n] of [[a, b, [0, -1, 0]], [b, c, [1, 0, 0]], [c, d, [0, 1, 0]], [d, a, [-1, 0, 0]]]) m.quad([p[0], p[1], zs - .1], [q[0], q[1], zs - .1], q, p, TON(G2, 1.1), { n, emis: .1 });
    m.id = 0; for (const s of [-1, 1]) { m.beam([s * w, yo + .06, 1.7], [s * (w - .6), yo + .06, zs], .02, .02, D); m.beam([s * w, yo + .06, 1.6], [s * w, yo + .75, zs], .02, .02, D); }
  };

  // ---- küp çadır: içe yatık duvar, siyah tül, turuncu biye, gri etek, küçük kırma çatı, önünde iki direkli tente ----
  const kup = (m, S, acik, yan, ka) => {
    const Y = rgb(34, 84, 74), G = rgb(94, 98, 116), T = rgb(212, 104, 52), F = rgb(58, 66, 68), Q = yuz4(m, acik, yan), zt = 1.86, r = z => lerp(1, .74, z / zt), K4 = [[-1, -1], [1, -1], [1, 1], [-1, 1]], ko = (i, z, k = 1) => [K4[i % 4][0] * W * r(z) * k, K4[i % 4][1] * DD * r(z) * k, z]; taban(m, rgb(84, 88, 100));
    for (let i = 0; i < 4; i++) { const P = (f, z) => lerp3(ko(i, z), ko(i + 1, z), f); const D = i ? [0, .2, .8, 1] : [0, .13, .87, 1]; for (let j = 0; j < 3; j++) { m.id = 1; Q(P(D[j], 0), P(D[j + 1], 0), P(D[j + 1], .34), P(D[j], .34), G); m.id = j === 1 ? 0 : 1; const c = j === 1 && i < 4 ? F : Y; for (const [a, b] of j === 1 ? [[.34, .5], [.5, 1.62], [1.62, zt]] : [[.34, zt]]) { const cc = j === 1 && (a < .4 || b === zt) ? Y : c; Q(P(D[j], a), P(D[j + 1], a), P(D[j + 1], b), P(D[j], b), cc, { emis: cc === F ? .95 : E }); } }
      const nn = [[0, -1], [1, 0], [0, 1], [-1, 0]][i], gz = acik && (nn[0] * yan - nn[1]) * .7071 > .2; if (!gz) { m.id = 0; for (const f of [D[1], D[2]]) { const a = P(f, .34), b = P(f, zt), o = acik ? -.03 : .03; m.beam([a[0] + nn[0] * o, a[1] + nn[1] * o, a[2]], [b[0] + nn[0] * o, b[1] + nn[1] * o, b[2]], .035, .03, T); } } }
    m.id = 0; for (let i = 0; i < 4; i++) { if (acik && (K4[i][0] * yan - K4[i][1]) > 1) continue; m.beam(ko(i, 0, 1.06), ko(i, zt, 1.02), .026, .026, rgb(150, 154, 160)); m.beam(ko(i, .9, 1.05), ko(i, 1.3, 1.045), .05, .05, T); }
    if (acik) return kapIc(m, ka, G); kapi(m, (x, z) => -DD * r(z) - .015, 1.6, ka, rgb(64, 78, 76), rgb(34, 36, 40), 1);
    const u = 1.08, e = i => { const q = ko(i, zt, u); q[2] = zt - .06; return q; }, tp = [0, 0, 2.5]; for (let i = 0; i < 4; i++) { const a = e(i), b = e(i + 1), n0 = V.norm([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 1.9]); m.id = 2; m.quad(a, b, tp, tp, TON(Y, 1.12), { n: n0, emis: .3 }); m.id = 0; m.beam(a, b, .035, .035, T); m.beam(lerp3(a, tp, .02), tp, .02, .02, TON(Y, .8)); }
    const yo = -DD - S.on, x = W * .74, a = [-x, -DD * .78, zt - .04], b = [x, -DD * .78, zt - .04], c = [x * 1.25, yo, 1.98], d = [-x * 1.25, yo, 1.98]; m.id = 2; const o = [0, .5, 1]; for (let i = 0; i < 2; i++) { const s = [0, -.1, 0], p = (f, k) => { const q = lerp3(lerp3(a, d, f), lerp3(b, c, f), k); q[2] += s[f * 2]; return q; }; m.quad(p(o[i], 0), p(o[i], 1), p(o[i + 1], 1), p(o[i + 1], 0), rgb(168, 172, 180), { n: V.norm([0, .1, 1]), emis: .2 }); }
    m.id = 0; for (const q of [c, d]) { m.beam([q[0], q[1], -.2], [q[0], q[1], 2.04], .026, .022, rgb(34, 36, 40)); ip(m, [q[0], q[1], 1.96], [q[0] * 1.25, q[1] - .75, .04]); }
  };

  CTUR.push(
    { ad: 'Kar tüneli', bilgi: 'Direkleri dışarıda, eteği karla örtülür. Tipide en sağlamı.', paket: rgb(38, 78, 62), H: 2.1, c: [rgb(38, 78, 62)], f: tunel },
    { ad: 'Otomatik kubbe', bilgi: 'Tepesinden çek, açılsın. Kapısı sineklikli.', paket: rgb(42, 124, 78), H: 2, c: [rgb(42, 124, 78)], f: kubbe },
    { ad: 'Küp çadır', bilgi: 'Dört yanı tül, önünde küçük tentesi var. Yazlık.', paket: rgb(34, 84, 74), H: 2.5, c: [rgb(34, 84, 74)], on: 1.25, gen: 1.72, f: kup },
    { ad: 'Şişme aile çadırı', bilgi: 'Hava kemerli. Geniş saçağının altında oturulur.', paket: rgb(196, 184, 164), H: 2.3, c: [rgb(196, 184, 164)], on: 1.35, gen: 1.8, f: sisme },
    { ad: 'Kabinli çardak', bilgi: 'Yarısı oda, yarısı gölgelik. En genişi, düz yer ister.', paket: rgb(84, 88, 98), H: 2.9, c: [rgb(84, 88, 98)], on: 2.5, gen: 1.85, f: cardak }
  );
  // Çadırın önündeki gölgeliğin altında mı
  window.CADIR_ON = (D, x, y) => D.esya.find(o => { const S = o.k === 'cadir' && o.q >= 1 && CTUR[o.tur || 0]; if (!S || !S.on) return 0; const C = Math.cos(o.h), s = Math.sin(o.h), dx = x - o.x, dy = y - o.y, a = dx * C + dy * s, b = -dx * s + dy * C; return Math.abs(a) < S.gen && b < -DD && b > -DD - S.on; });
}
{
  // Gölgeliğin geleceği yer boş ve düz mü
  window.CADIR_YER = (g, D, x, y, h, tur) => { const S = CTUR[tur || 0]; if (!S.on) return 1; const C = Math.cos(h), s = Math.sin(h), z0 = groundH(x, y), Y0 = -CADIR.d / 2 - .06; for (let b = .3; b <= S.on + .01; b += (S.on - .3) / 3) for (let a = -1; a <= 1; a += .5) { const u = a * S.gen, v = Y0 - b, X = x + u * C - v * s, Q = y + u * s + v * C; if (!(Math.hypot(X - D.ben.x, Q - D.ben.y) < .1) && !YAYA.serbest(g, X, Q, .12) || Math.abs(groundH(X, Q) - z0) > .6) return 0; } return 1; };
}
