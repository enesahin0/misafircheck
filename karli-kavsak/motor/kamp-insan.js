// Kampın insanı: yuvarlak hatlı gövde ve gerçek zamanlı yürüyüş. Ayak bastığı yerde kalır, gövde üstünden geçer; hız ve dönüş yumuşak kurulur.
// p.gv = görünen beden. Oyunun hesabı p.x, p.y üstünde sürer; çizerken görünen konum ona yaylı olarak uyar (KISI.gor ile sarılır).
const KISI = (() => {
  const PI = Math.PI, SM = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, L1 = .37, L2 = .37, KALCA = .805;
  // iki nokta arasında yuvarlak kesitli, incelen uzuv; uçları kapalı
  function boru(m, a, b, r0, r1, c, N = 8) {
    let d = V.sub(b, a); const l = Math.hypot(...d) || 1; d = d.map(q => q / l); const h = Math.abs(d[2]) > .9 ? [1, 0, 0] : [0, 0, 1], u = V.norm(V.cross(d, h)), v = V.cross(u, d), H = [[-r0 * .62, .62], [0, 1], [.5 * l, 1], [l, 1], [l + r1 * .62, .62]], R = f => lerp(r0, r1, clamp(f / l, 0, 1));
    const P = H.map(([f, k]) => Array.from({ length: N }, (_, i) => { const t = i / N * 2 * PI, C = Math.cos(t) * R(f) * k, S = Math.sin(t) * R(f) * k; return [0, 1, 2].map(q => a[q] + d[q] * f + u[q] * C + v[q] * S); }));
    for (let k = 1; k < P.length; k++) for (let i = 0; i < N; i++) { const j = (i + 1) % N, t = (i + .5) / N * 2 * PI, e = k === 1 ? -.6 : k === P.length - 1 ? .6 : 0, n = V.norm([0, 1, 2].map(q => u[q] * Math.cos(t) + v[q] * Math.sin(t) + d[q] * e)); m.quad(P[k - 1][i], P[k - 1][j], P[k][j], P[k][i], c, { n }); }
    for (const [K, n] of [[P[4], d], [P[0], d.map(q => -q)]]) for (let i = 1; i < N - 1; i += 2) m.quad(K[0], K[i], K[i + 1], K[Math.min(i + 2, N - 1)], c, { n });
  }
  // üst üste, dönebilen oval kesitler: [z, x, y, ön yarıçap, yan yarıçap, dönüş]
  function govdeK(m, H, c, N = 14) {
    const P = H.map(([z, x, y, a, b, r = 0]) => { const C = Math.cos(r), S = Math.sin(r); return Array.from({ length: N }, (_, i) => { const t = i / N * 2 * PI, X = a * Math.cos(t), Y = b * Math.sin(t); return [x + X * C - Y * S, y + X * S + Y * C, z]; }); });
    for (let k = 1; k < P.length; k++) { const A = H[k - 1], B = H[k], dz = B[0] - A[0] || .001, eg = clamp(((A[3] + A[4]) - (B[3] + B[4])) / 2 / dz, -1.4, 1.4); for (let i = 0; i < N; i++) { const j = (i + 1) % N, t = (i + .5) / N * 2 * PI + (B[5] || 0); m.quad(P[k - 1][i], P[k - 1][j], P[k][j], P[k][i], Array.isArray(c[0]) ? c[Math.min(k - 1, c.length - 1)] : c, { n: V.norm([Math.cos(t), Math.sin(t), eg]) }); } }
    const u = P[P.length - 1]; for (let i = 1; i < N - 1; i += 2) m.quad(u[0], u[i], u[i + 1], u[Math.min(i + 2, N - 1)], Array.isArray(c[0]) ? c[c.length - 1] : c, { n: [0, 0, 1] });
  }
  // iki kemikli uzuv: a'dan b'ye, dirsek ya da diz "yön"e doğru bükülür
  const eklem = (a, b, l1, l2, yon) => { const d = V.sub(b, a), L = Math.hypot(...d) || .001, u = d.map(q => q / L); if (L >= l1 + l2 - .003) return a.map((q, i) => q + d[i] * l1 / (l1 + l2)); const g = clamp((l1 * l1 - l2 * l2 + L * L) / (2 * L), -l1, l1), f = Math.sqrt(Math.max(0, l1 * l1 - g * g)), k = V.dot(yon, u), o = V.norm(yon.map((q, i) => q - u[i] * k)); return a.map((q, i) => q + u[i] * g + o[i] * f); };

  function kur(p) { const c = p.ak.c; return p.gv = { x: p.x, y: p.y, h: c.h, vx: 0, vy: 0, w: 0, v: 0, ax: 0, F: null, sw: null, son: 1, bek: 0, n: 2, z: 0, k: 0, sal: 0, ot: p.o.otur ? 1 : 0, cok: 0, t: 0, el: c.el.map(e => e.slice()), yur: 0, bas: 0, basY: 0, bakT: 2, bakH: 0, yon: 0, dur: 0, durT: 6, omz: 0, don: 0, eg: 0, kay: 0, kayH: 0 }; }
  const yer = (G, s, x, y, h) => { const q = s * lerp(.125, .085, G.yur); return [x - Math.sin(h) * q, y + Math.cos(h) * q, h + s * .16 * (1 - G.yur)]; };

  // Durduğu yerde kollar: sarkık, tek el cepte, iki el cepte, eller belde
  const DUR = [s => [.04, s * .25, .0], s => s < 0 ? [.1, -.19, .06] : [.04, .25, .0], s => [.1, s * .19, .06], s => [.04, s * .25, .0], s => s > 0 ? [.02, .2, .13, -.12, .44, .3] : [.04, -.25, .0]];
  function adim(g, p, dt) {
    const a = p.ak; if (!a) return; const c = a.c, D = SN.D; let G = p.gv; if (!G || Math.hypot(G.x - p.x, G.y - p.y) > 1.3) { G = kur(p); }
    const suda = !!(D && D.yuz), kay = !!(D && D.kay), yatik = !!(D && D.yat); G.t += dt; const hd = p.x, he = p.y;
    // konum: kritik sönümlü yay. Kalkarken ve dururken kendi ağırlığını taşır
    if (suda || kay || yatik) { G.x = p.x; G.y = p.y; G.vx = G.vy = 0; G.h = c.h; G.w = 0; }
    else { const K = 95, B = 2 * Math.sqrt(K), px = G.px === undefined ? hd : G.px, py = G.py === undefined ? he : G.py, lx = (hd - px) / dt, ly = (he - py) / dt, V0 = Math.hypot(lx, ly) < 6 ? 1 : 0, f = Math.min(1, dt * 7); G.lx = lerp(G.lx || 0, lx * V0, f); G.ly = lerp(G.ly || 0, ly * V0, f); const dk = lerp(1, .3, smooth(1, 2, Math.abs(ACI(p.h - G.h)))) , ax = (K * (hd - G.x) + B * (G.lx - G.vx)) * dk, ay = (K * (he - G.y) + B * (G.ly - G.vy)) * dk; G.vx += ax * dt; G.vy += ay * dt; G.x += G.vx * dt; G.y += G.vy * dt; }
    G.px = hd; G.py = he; const v = Math.hypot(G.vx, G.vy), yur = v > .22 && !p.o.otur && !suda && !kay && !yatik; { const o = G.v; G.v += (v - G.v) * Math.min(1, dt * 12); G.ax += (clamp((G.v - o) / dt, -5, 5) - G.ax) * Math.min(1, dt * 7); }
    // yön: gövde yaylı döner, baş ondan önce bakar
    if (!(suda || kay || yatik)) { const e = ACI(p.h - G.h), K = yur ? 62 : 40; G.w = clamp(G.w + (K * e - 2 * Math.sqrt(K) * G.w) * dt, -5.4, 5.4); G.h += G.w * dt; } const h = G.h;
    G.ot += ((p.o.otur ? 1 : 0) - G.ot) * Math.min(1, dt * (kay ? 60 : 6.5)); G.cok += (c.cok - G.cok) * Math.min(1, dt * 7);
    // adımlar
    const hedef = (s, ileri, dn = 0) => { const H = h + clamp(G.w * dn, -.7, .7), f = G.ot * .42, q = yer(G, s, G.x + G.vx * ileri + Math.cos(H) * f, G.y + G.vy * ileri + Math.sin(H) * f, H); if (G.cok > .35 && !yur && !p.o.otur) { const o = (s > 0 ? .13 : -.13) * G.cok; q[0] += Math.cos(H) * o - Math.sin(H) * s * .03; q[1] += Math.sin(H) * o + Math.cos(H) * s * .03; } return q; };
    if (!G.F || suda || kay || yatik) { G.F = { '-1': hedef(-1, 0), 1: hedef(1, 0) }; G.sw = null; } G.bek -= dt;
    if (!G.sw && G.bek <= 0) { const hata = s => { const q = hedef(s, .1, .1); return Math.hypot(q[0] - G.F[s][0], q[1] - G.F[s][1]) + .12 * Math.abs(ACI(q[2] - G.F[s][2])); }; const s = yur ? -G.son : hata(-1) > hata(1) ? -1 : 1, e = hata(s); if (e > (yur ? .05 : .07)) { const Ts = clamp(.64 - .13 * v - .02 * Math.abs(G.w), .27, yur ? .6 : .42); G.sw = { s, t: 0, T: Ts * (v > 2.2 ? .94 : .8), Ts, a: G.F[s].slice(), b: null, l: 0 }; G.son = s; } }
    let zT = 0, kT = 0; const S = G.sw; if (S) { S.t += dt; const u = S.t / S.T, b = hedef(S.s, Math.max(0, S.T - S.t) + (yur ? S.Ts * .56 : .03), Math.max(0, S.T - S.t) + .05); { const X = G.x + G.vx * Math.max(0, S.T - S.t) + Math.cos(h) * G.ot * .42, Y = G.y + G.vy * Math.max(0, S.T - S.t) + Math.sin(h) * G.ot * .42, l = Math.hypot(b[0] - X, b[1] - Y); if (l > .4) { b[0] = X + (b[0] - X) * .4 / l; b[1] = Y + (b[1] - Y) * .4 / l; } } if (!S.b || u < .8) S.b = b; S.l = Math.min(1, Math.hypot(S.b[0] - S.a[0], S.b[1] - S.a[1]) / .62); const w = SM(u); S.q = [lerp(S.a[0], S.b[0], w), lerp(S.a[1], S.b[1], w), S.a[2] + ACI(S.b[2] - S.a[2]) * w]; S.u = clamp(u, 0, 1); const sn = Math.sin(PI * S.u); zT = -.055 * S.l * (1 - sn); kT = -S.s * .05 * sn * (.4 + .6 * S.l); if (v > 2.2) zT = -.05 + .09 * sn; if (u >= 1) { G.F[S.s] = S.q; G.n += (G.n + 1 & 1) === (S.s > 0 ? 1 : 0) ? 1 : 2; G.sw = null; G.bek = Math.max(0, S.Ts - S.t); G.basF = G.F[S.s]; } } else if (yur) zT = -.05;
    if (c.v > .3) c.faz = G.n * PI + .1; G.z += (zT - G.z) * Math.min(1, dt * 20); // ses ve iz gerçek basışla çıkar
    { const zk = kalcaH(G); G.zk = G.zk === undefined || suda || kay ? zk : G.zk + (zk - G.zk) * Math.min(1, dt * 24); } G.yur += ((yur ? 1 : 0) - G.yur) * Math.min(1, dt * 7);
    // duruş: ağırlık bir bacaktan öbürüne geçer, arada bakınır, ellerinin yerini değiştirir
    if (!yur && G.ot < .3 && G.cok < .2) kT = Math.sin(G.t * .43 + Math.sin(G.t * .17) * 2) * .034; G.k += (kT - G.k) * Math.min(1, dt * (yur ? 14 : 2.4));
    if ((G.bakT -= dt) < 0) { G.bakT = 1.4 + g.rnd2() * 4.5; G.bakH = g.rnd2() < .4 ? 0 : (g.rnd2() - .5) * 1.5; } if ((G.durT -= dt) < 0) { G.durT = 7 + g.rnd2() * 9; G.dur = g.rnd2() * DUR.length | 0; }
    const A = ayaklar(G, 0); G.sal += (clamp((A[1].x - A[0].x) / 2, -.36, .36) * G.yur - G.sal) * Math.min(1, dt * 16);
    const bT = c.bas ? c.bas : G.goz && G.ot < .5 ? clamp(ACI(Math.atan2(G.goz[1] - G.y, G.goz[0] - G.x) - G.h), -1.15, 1.15) : yur ? clamp(ACI(p.h - G.h) * .7 + G.w * .12, -.7, .7) : p.o.otur || a.poz === 'cep' || a.poz === 'sarkik' ? G.bakH * (D && D.oku ? 0 : 1) : 0; G.bas += (bT - G.bas) * Math.min(1, dt * 4.5);
    // kollar: yürürken bacağın tersine salınır, işte verilen poza gider
    const P = a.poz, serbest = (!P || P === 'cep' || P === 'sarkik' || !POZ[P]) && G.ot < .5, tas = yur && P && POZ[P] && !YURURKEN.includes(P) && G.ot < .5, benim = serbest || tas, kos = smooth(2, 2.6, v);
    G.ben = (G.ben === undefined ? 1 : G.ben) + ((benim ? 1 : 0) - (G.ben === undefined ? 1 : G.ben)) * Math.min(1, dt * 7);
    [-1, 1].forEach((s, i) => { const E = c.el[i], q = G.sal * -s, ile = Math.max(0, q), Y = [.03 + q * lerp(1.02, 1.1, kos), s * lerp(.235 - ile * .2, .18, kos), lerp(.0 + ile * .34 + Math.max(0, -q) * .1, .24 + q * .4, kos)], d = DUR[G.dur](s), H = [0, 1, 2].map(j => lerp(d[j], Y[j], G.yur)), dr = d.length > 3 && G.yur < .5 ? d.slice(3) : null; G.hd = G.hd || [H.slice(), H.slice()]; const hz = Math.min(1, dt * (yur ? 18 : 3.4)); for (let j = 0; j < 3; j++) G.hd[i][j] += (H[j] - G.hd[i][j]) * hz; const B = SM(G.ben), o = G.hd[i]; for (let j = 0; j < 3; j++) G.el[i][j] = lerp(E[j], o[j], B); const bel = dr || [o[0] / 2 - .1, s * lerp(.29, .255, G.yur), .27]; for (let j = 0; j < 3; j++) G.el[i][3 + j] = lerp(E[3 + j], bel[j], B); });
    // işte gövde de çalışır: eller yukarıdayken geriye, aşağı öne giderken öne; öndeki elin omzu da öne gelir
    const R = G.el[0], Q = G.el[1], ort = (R[2] + Q[2]) / 2, on = (R[0] + Q[0]) / 2, is = (1 - SM(G.ben)) * (1 - G.ot * .6); const dT = clamp((Q[0] - R[0]) * -.9, -.5, .5) * is + G.sal * 1.05 * G.yur, eT = is * clamp((on - .3) * .3 - (ort - .3) * .16, -.12, .16) + clamp(G.ax * .028, -.07, .1) + G.v * .018; G.omz += (dT - G.omz) * Math.min(1, dt * 16); G.eg += (eT - G.eg) * Math.min(1, dt * 9);
  }
  function ayaklar(G, z0) { const C = Math.cos(G.h), S = Math.sin(G.h), g0 = groundH(G.x, G.y); return [-1, 1].map(s => { const w = G.sw && G.sw.s === s ? G.sw : null, q = w ? w.q || w.a : G.F[s], dx = q[0] - G.x, dy = q[1] - G.y, X = dx * C + dy * S, Y = -dx * S + dy * C; let z = clamp(groundH(q[0], q[1]) - g0, -.3, .3) - z0, k = 0; if (w) { const u = w.u || 0, l = w.l; z += Math.sin(PI * Math.pow(u, .8)) * (.03 + .075 * l) * (G.v > 2.2 ? 1.7 : 1); k = lerp(.7, -.4, SM(u)) * l; } else k = clamp((-X - .12) * 2.1, 0, .8) * (G.ot > .5 ? 0 : 1); return { x: X, y: Y, z, h: ACI(q[2] - G.h), p: k }; }); }

  // ---- çizim: m zaten kişinin yerinde ve yönünde ----
  function ciz(m, o, p) {
    const G = p.gv; if (!G) return insan(m, o); m.id = 0; const D = SN.D, su = D && D.yuz, U = o.ust, A = o.alt, Tn = o.ten || TEN, mt = o.mont ? 1 : 0, nef = Math.sin(G.t * 1.9) * .006, e = (o.egil || 0) + G.eg, ayk = ayaklar(G, 0), en = Math.max(...ayk.map(a => Math.hypot(a.x, a.y))), z = kalcaZ(G, o) + (su ? 0 : 0), kx = G.k, om = G.omz, kd = -om * .45;
    // bacaklar
    const BOT = rgb(64, 48, 38), don = (x, y, r) => [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)];
    ayk.forEach((a, i) => { const s = i ? 1 : -1, [hx, hy] = don(0, s * .085, kd), H = [hx, hy + kx, z + .02], top = Math.max(0, a.p), B = su ? [-.05 + Math.sin(G.t * 3 + s) * .12, s * .1, z - .66] : [a.x - top * .05, a.y, .1 + a.z + top * .13], yn = [Math.cos(a.h * .5), Math.sin(a.h * .5) + (G.cok > .3 ? s * .35 * G.cok : G.ot > .5 ? s * .12 : 0), .12], Kn = eklem(H, B, L1, L2, yn), c = i ? A : TON(A, .82);
      boru(m, H, Kn, .098, .076, c); boru(m, Kn, B, .072, .056, c); if (su) return; const x = Math.cos(a.h), y = Math.sin(a.h), t = B[2] - .035, uc = Math.max(a.z + .04, t - a.p * .17); boru(m, [B[0], B[1], B[2] + .02], [B[0], B[1], t], .06, .062, BOT, 8); boru(m, [B[0] - x * .035, B[1] - y * .035, t - .012], [B[0] + x * .15, B[1] + y * .15, uc], .056, .05, i ? BOT : TON(BOT, .85), 8); });
    // gövde: kalça, bel, göğüs, omuz ayrı ayrı döner
    const ek = 1 + mt * .16, oy = kx * .35, gx = f => e * f, ex = -G.k * .5; const hal = [[-.05, 0, .105, .135, kd], [.04, .03, .118, .148, kd], [.14, .13, .104, .132, kd * .3], [.27, .36, .118, .15, om * .5], [.4, .62, .128, .176 + nef, om], [.49, .8, .116, .182 + nef, om], [.55, .9, .092, .15, om], [.59, .96, .06, .07, om]].map(([t, f, a, b, r]) => [z + t - Math.max(0, e) * f * .12, gx(f), kx * (1 - f) + ex * f * .6, a * ek + mt * .012, b * (1 + mt * .1), r]);
    govdeK(m, hal.slice(0, 3), A); govdeK(m, hal.slice(1).map((q, i) => i ? q : [q[0] - .02, q[1], q[2], q[3] * 1.04, q[4] * 1.04, q[5]]), [TON(U, .8), TON(U, .9), U, U, U, TON(U, 1.08), TON(U, 1.08)]);
    const T1 = hal[7], hz = T1[0] + .02, hx = T1[1] + .012, hy = T1[2], bx = e * .28;
    // kollar
    const kol = [-1, 1].map((s, i) => { const E = G.el[i], [ox, oy2] = don(0, s * (.196 + mt * .02), om), O = [hal[5][1] + ox, hal[5][2] + oy2, hal[5][0] + .012 + s * om * 0], q = [E[0] + e * .4, E[1], z + E[2]], yn = V.norm(V.sub([E[3] + e * .5, E[4], z + E[5]], O.map((v, j) => (v + q[j]) / 2)).map((v, j) => v + [-.03, s * .05, -.03][j])), L = Math.hypot(...V.sub(q, O)), k = Math.max(1, L / .53), De = eklem(O, q, .27 * k, .265 * k, yn), acik = o.uzunkol ? 0 : 1, c = i ? U : TON(U, .84), r = 1 + mt * .22;
      boru(m, O, De, .066 * r, .054 * r, c); const bl = [0, 1, 2].map(j => lerp(De[j], q[j], acik ? .5 : .84)); boru(m, De, bl, .053 * r, .046 * r, c); if (acik) boru(m, bl, [0, 1, 2].map(j => lerp(De[j], q[j], .9)), .038, .034, Tn); const u = V.norm(V.sub(q, De)); boru(m, [0, 1, 2].map(j => q[j] - u[j] * .02), [0, 1, 2].map(j => q[j] + u[j] * .035), .042, .038, Tn); return q; });
    // boyun ve baş
    boru(m, [hx - .01, hy, hz - .05], [hx + bx * .2, hy, hz + .06], .055, .052, TON(Tn, .82));
    m.at(hx + bx * .3, hy, 0, (o.bak || 0) * .0 + G.bas - om * .2, m => { const n = Math.max(0, e) * .25, Z = q => hz + q, K = (H, c) => govdeK(m, H.map(([t, x, a, b]) => [Z(t), x + n * .1, 0, a, b]), c);
      K([[.03, .025, .055, .06], [.07, .03, .098, .092], [.14, .02, .124, .116], [.22, .01, .13, .122], [.3, 0, .11, .108]], Tn);
      if (o.yazma) K([[-.04, -.03, .13, .15], [.06, -.045, .135, .15], [.18, -.04, .15, .148], [.28, -.03, .145, .138], [.35, -.03, .105, .1], [.385, -.035, .04, .04]], o.bas); else { K([[.09, -.075, .058, .1], [.16, -.055, .09, .126], [.215, -.03, .116, .134], [.25, -.012, .136, .137], [.31, -.01, .128, .128], [.355, -.018, .092, .092], [.38, -.025, .04, .04]], o.bas); if (o.bere) { K([[.2, -.012, .143, .143], [.265, -.012, .147, .147], [.268, -.012, .137, .137], [.33, -.02, .124, .124], [.385, -.03, .084, .084], [.41, -.035, .035, .035]], o.bere); boru(m, [-.035, 0, Z(.42)], [-.035, 0, Z(.44)], .038, .036, TON(o.bere, 1.3), 6); } } });
    if (o.esya === 'bardak') { const [x, y, q] = kol[0]; boru(m, [x + .07, y, q + .02], [x + .07, y, q + .12], .045, .05, rgb(196, 96, 44)); }
  }
  // kalça yüksekliği: basan ayak yetişemeyecekse gövde kendiliğinden alçalır
  const kalcaZ = G => G.zk === undefined ? KALCA : G.zk, kalcaH = G => { const D = SN.D; if (D && D.yuz) return .74; let z = lerp(KALCA - G.cok * .46, .47, G.ot) + G.z; if (G.F && G.ot < .4 && !(D && D.kay)) for (const a of ayaklar(G, 0)) { if (G.sw && a.z > .06) continue; const d = Math.hypot(a.x, a.y - G.k), t = Math.sqrt(Math.max(.05, .735 * .735 - d * d)) + .08 + a.z + Math.max(0, a.p) * .1; z = Math.max(z - .17, Math.min(z, t)); } return z; };
  // elin dünyadaki yeri; tuttuğu şey buraya çizilir
  const el = (p, i, dx = 0, dz = 0) => { const G = p.gv, E = G.el[i], e = p.ak.c.egil + G.eg, x = E[0] + e * .4 + dx, y = E[1], z = (p.z === undefined ? groundH(p.x, p.y) : p.z) + kalcaZ(G, p.o) + E[2] + dz, C = Math.cos(G.h), S = Math.sin(G.h); return [G.x + C * x - S * y, G.y + S * x + C * y, z]; };
  // çizim süresince kişinin yeri, yönü ve elleri görünen bedeninkidir
  const gor = f => { const p = SN.D && SN.D.ben, G = p && p.gv; if (!G || p.gizli) return f(); const c = p.ak.c, o = [p.x, p.y, c.h]; p.x = G.x; p.y = G.y; c.h = G.h; try { return f(); } finally { [p.x, p.y, c.h] = o; } };
  const bagla = g => { if (g.kisiBag) return; g.kisiBag = 1; const f0 = g.folk.bind(g); g.folk = (m, s, L) => gor(() => f0(m, s, L)); const e0 = YAYA.elden; YAYA.elden = (p, ...a) => p.gv ? el(p, ...a) : e0(p, ...a); }, canla = g => { const Y = g.yasam, c0 = Y.canlandir.bind(Y); Y.canlandir = (p, dt) => { c0(p, dt); if (SN.D && p === SN.D.ben && !p.gizli) adim(g, p, dt); }; };
  return { boru, govdeK, eklem, adim, ciz, el, bagla, canla, ayaklar };
})();
