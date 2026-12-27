// Yürüyüş: önceden bilinen bir yolda doğal adım. Ayak yere bastığı yerde kalır, gövde üstünden geçer; dizler bükülür, dönüşler kavislidir ve olduğu yerde dönerken de adım atılır.
// Her şey baştan hesaplanır, çizim yalnız zamana bakar: aynı an her zaman aynı karedir. İnsanı çizerken insan(m, { ayak: 1 }) kendi bacağını çizmez, bacak() çizer.
//   R = Yuruyus.kur([x, y], yön, [{ t, h }, { t, t1, yol: [[x, y], ...], h? }], bitiş)   {t, h} durduğu yerde döner; yol iki saniye arasında yürünür, h yazılırsa yüzü hep o yana
//   R = Yuruyus.izle(t => ({ x, y, h }), bitiş)   hareketi başka yerden gelen biri (savrulan, itilen) için yalnız adımları kurar
//   p = Yuruyus.an(R, t) -> { x, y, h, v, w, hiz: ivme, z: gövdenin inip çıkması, k: ağırlığın kaydığı yan, sal: kol salınımı, on: başın baktığı yön farkı, ayak }
const Yuruyus = (() => {
  const D = 1 / 60, PI = Math.PI, ac = a => Math.atan2(Math.sin(a), Math.cos(a)), SM = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  const yay = (A, r, kez = 2) => { for (let q = 0; q < kez; q++) { const B = Float64Array.from(A), n = A.length; let s = 0; for (let i = -r; i <= r; i++) s += B[clamp(i, 0, n - 1)]; for (let i = 0; i < n; i++) { A[i] = s / (2 * r + 1); s += B[Math.min(n - 1, i + r + 1)] - B[Math.max(0, i - r)]; } } return A; };
  // Noktalardan geçen kavis; tb ve ts baştaki ve sondaki yön. Zamanı hız eğrisinden çıkar: yavaş kalkar, dönüşte yavaşlar, yavaş durur
  const kavis = (P, tb, ts, T) => {
    const n = P.length, U = P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; }); if (tb !== undefined) U[0] = [Math.cos(tb), Math.sin(tb)]; if (ts !== undefined) U[n - 1] = [Math.cos(ts), Math.sin(ts)];
    const O = [P[0]]; for (let i = 1; i < n; i++) { const a = P[i - 1], b = P[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), m0 = i === 1 && tb !== undefined ? Math.min(L, .8) : L, m1 = i === n - 1 && ts !== undefined ? Math.min(L, .8) : L, N = Math.max(2, Math.ceil(L / .03)); for (let k = 1; k <= N; k++) { const u = k / N, u2 = u * u, u3 = u2 * u, A = 2 * u3 - 3 * u2 + 1, B = u3 - 2 * u2 + u, C = -2 * u3 + 3 * u2, E = u3 - u2; O.push([0, 1].map(q => A * a[q] + B * m0 * U[i - 1][q] + C * b[q] + E * m1 * U[i][q])); } }
    const S = [0]; for (let i = 1; i < O.length; i++) S.push(S[i - 1] + Math.hypot(O[i][0] - O[i - 1][0], O[i][1] - O[i - 1][1])); const L = S.at(-1), r = Math.min(.42, L * .4), aci = i => { const a = O[Math.max(0, i - 3)], b = O[Math.min(O.length - 1, i + 3)]; return Math.atan2(b[1] - a[1], b[0] - a[0]); }, Z = [0], H = O.map((_, i) => aci(i));
    for (let i = 1; i < O.length; i++) { const s = (S[i] + S[i - 1]) / 2, k = Math.abs(ac(H[Math.min(O.length - 1, i + 4)] - H[Math.max(0, i - 4)])) / Math.max(.05, S[Math.min(O.length - 1, i + 4)] - S[Math.max(0, i - 4)]); Z.push(Z[i - 1] + (S[i] - S[i - 1]) * (1 + .3 * Math.min(k, 5)) / clamp(Math.min(Math.sqrt(s / r), Math.sqrt((L - s) / r)), .16, 1)); }
    const g = T / Z.at(-1); return t => { const z = clamp(t, 0, T) / g; let a = 0, b = O.length - 1; while (b - a > 1) { const c = (a + b) >> 1; Z[c] <= z ? a = c : b = c; } const w = clamp((z - Z[a]) / Math.max(1e-9, Z[b] - Z[a]), 0, 1); return [lerp(O[a][0], O[b][0], w), lerp(O[a][1], O[b][1], w), H[a] + ac(H[b] - H[a]) * w]; };
  };
  function kur([x, y], h, L, son = 62) {
    const N = Math.ceil(son / D), R = { x: [], y: [], h: [] }, S = L.map(p => ({ ...p })); let w = 0, X = x, Y = y;
    for (let n = 0; n <= N; n++) {
      const t = n * D, tt = t + .16; let he, yur = 0;
      for (let i = 0; i < S.length; i++) { const p = S[i]; if (p.t > tt) break; if (p.yol) {
        if (!p.f && t >= p.t - 1e-6) { const q = p.yol[0], d = Math.atan2(q[1] - Y, q[0] - X), e = ac(d - h); let tb, ts; if (p.h === undefined) { tb = Math.abs(e) < 1.9 ? h + e * .4 : d - Math.sign(e) * 1.1; const a = p.yol.at(-2) || [X, Y], b = p.yol.at(-1), db = Math.atan2(b[1] - a[1], b[0] - a[0]), s = S[i + 1]; if (s && !s.yol && s.h !== undefined && s.t - p.t1 < .7) ts = db + clamp(ac(s.h - db), -1.2, 1.2) * .55; } p.f = kavis([[X, Y], ...p.yol], tb, ts, p.t1 - p.t); }
        if (p.f && t <= p.t1 + D) { const q = p.f(t - p.t); X = q[0]; Y = q[1]; yur = 1; } he = p.h !== undefined ? p.h : p.f ? p.f(tt - p.t)[2] : Math.atan2(p.yol[0][1] - Y, p.yol[0][0] - X); } else if (p.h !== undefined) he = p.h; }
      if (he === undefined) he = h; const K = yur ? 60 : 27; w += (K * ac(he - h) - 2 * Math.sqrt(K) * w) * D; w = clamp(w, -4.6, 4.6); h += w * D; R.x.push(X); R.y.push(Y); R.h.push(h);
    }
    return planla(R);
  }
  const izle = (f, son) => { const R = { x: [], y: [], h: [] }; let h; for (let n = 0; n <= son / D; n++) { const p = f(n * D); h = h === undefined ? p.h : h + ac(p.h - h); R.x.push(p.x); R.y.push(p.y); R.h.push(h); } return planla(R); };
  // Adımlar: gövde ayağın üstünden geçip uzaklaşınca öbür ayak, gövdenin birazdan olacağı yere atılır
  function planla(R) {
    const n = R.x.length, P = (s, i) => { i = clamp(Math.round(i), 0, n - 1); const h = R.h[i]; return [R.x[i] - Math.sin(h) * s * .105, R.y[i] + Math.cos(h) * s * .105, h]; }, F = { '-1': P(-1, 0), 1: P(1, 0) }, E = { '-1': [], 1: [] }, T = []; R.ilk = { '-1': F[-1], 1: F[1] }; let i = 0, son = 1;
    while (i < n - 20) {
      const j = Math.min(n - 1, i + 14), v = Math.hypot(R.x[j] - R.x[i], R.y[j] - R.y[i]) / ((j - i) * D), w = Math.abs(R.h[j] - R.h[i]) / ((j - i) * D), yur = v > .24, hata = s => { const q = P(s, i + 9); return Math.hypot(q[0] - F[s][0], q[1] - F[s][1]) + .13 * Math.abs(ac(q[2] - F[s][2])); };
      const s = yur ? -son : hata(-1) > hata(1) ? -1 : 1; if (hata(s) < (yur ? .035 : .075)) { i += 2; continue; }
      const Ts = clamp(.58 - .1 * v - .03 * w, .2, yur ? .58 : .44), u = Ts * .76, b = P(s, i + (u + (yur ? Ts * .6 : .14)) / D), e = { s, t0: i * D, t1: i * D + u, a: F[s], b, L: Math.hypot(b[0] - F[s][0], b[1] - F[s][1]) }; E[s].push(e); T.push(e); F[s] = b; son = s; i += Math.max(4, Math.round(Ts / D));
    }
    R.E = E; R.z = new Float64Array(n); R.k = new Float64Array(n); R.sal = new Float64Array(n); R.v = new Float64Array(n); R.w = new Float64Array(n); R.i = new Float64Array(n);
    T.forEach((e, q) => { const l = Math.min(1, e.L / .5), a = Math.round(e.t0 / D), b = Math.round(e.t1 / D), c = T[q + 1] && T[q + 1].t0 - e.t1 < .25 ? Math.round(T[q + 1].t0 / D) : b; for (let i = a; i < Math.min(n, c); i++) { const u = clamp((i - a) / (b - a), 0, 1), s = Math.sin(PI * u); R.z[i] = -.062 * l * (1 - s); R.k[i] = -e.s * .045 * s * (.45 + .55 * l); } }); yay(R.z, 3); yay(R.k, 5);
    for (let i = 0; i < n; i++) { const A = ayak(R, i * D, R.x[i], R.y[i], R.h[i]), a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1); R.sal[i] = clamp((A[1].x - A[0].x) / 2, -.34, .34); R.v[i] = Math.hypot(R.x[b] - R.x[a], R.y[b] - R.y[a]) / ((b - a) * D); R.w[i] = (R.h[b] - R.h[a]) / ((b - a) * D); } yay(R.sal, 4); yay(R.v, 6); yay(R.w, 5); for (let i = 1; i < n - 1; i++) R.i[i] = (R.v[i + 1] - R.v[i - 1]) / (2 * D); yay(R.i, 6); return R;
  }
  // [sağ, sol] ayak, verilen gövdeye göre: x ileri, y yan, z yerden, h yön, p topuk kalkması (+) ya da burun kalkması (-)
  function ayak(R, t, x, y, h, k = 1) {
    return [-1, 1].map(s => { const E = R.E[s]; let a = -1, b = E.length; while (b - a > 1) { const c = (a + b) >> 1; E[c].t0 <= t ? a = c : b = c; } const e = E[a]; let q = R.ilk[s], z = 0, p = 0, hava = 0; if (e) { const u = clamp((t - e.t0) / (e.t1 - e.t0), 0, 1), w = SM(u), l = Math.min(1, e.L / .5); q = [lerp(e.a[0], e.b[0], w), lerp(e.a[1], e.b[1], w), e.a[2] + ac(e.b[2] - e.a[2]) * w]; if (u < 1) { hava = 1; z = Math.sin(PI * Math.pow(u, .85)) * (.045 + .1 * l); p = lerp(.42, -.3, u) * l; } }
      const dx = (q[0] - x) / k, dy = (q[1] - y) / k, C = Math.cos(h), S = Math.sin(h), X = dx * C + dy * S; if (!hava) p = Math.max(0, -X - .1) * 1.7; return { x: X, y: -dx * S + dy * C, z, h: ac(q[2] - h), p }; });
  }
  const an = (R, t) => { const n = R.x.length, q = clamp(t / D, 0, n - 1.001), i = q | 0, w = q - i, l = k => lerp(R[k][i], R[k][i + 1], w), ile = s => { const j = clamp(q + s / D, 0, n - 1.001), a = j | 0; return lerp(R.h[a], R.h[a + 1], j - a); }, p = { x: l('x'), y: l('y'), h: l('h'), v: l('v'), w: l('w'), ivme: l('i'), z: l('z'), k: l('k'), sal: l('sal') }; p.on = clamp(ile(.34) - p.h, -.85, .85); p.gov = clamp(ile(.13) - p.h, -.4, .4); p.ayak = ayak(R, t, p.x, p.y, p.h); return p; };
  // İki parçalı bacak ve ayakkabı. z: kalça yüksekliği, kal: kalçanın yana kayması, in: gövdenin inişi (ayaklar yerde kalsın)
  const bacak = (m, C, A, z, kal = 0, iniş = 0) => { A.forEach((a, i) => { const s = i ? 1 : -1, H = [0, s * .095 + kal, z + .03], topuk = Math.max(0, a.p) * .16, B = [a.x - Math.max(0, a.p) * .03, a.y, .085 + a.z + topuk - iniş], d = V.sub(B, H), L = Math.hypot(...d) || 1, u = V.mul(d, 1 / L), l1 = .365, l2 = .355, c = i ? TON(C, .84) : C; let K; if (L >= l1 + l2 - .004) K = V.add(H, V.mul(d, .5)); else { const g = (l1 * l1 - l2 * l2 + L * L) / (2 * L), f = Math.sqrt(Math.max(0, l1 * l1 - g * g)), y = [Math.cos(a.h * .5), Math.sin(a.h * .5), 0], k = V.dot ? V.dot(y, u) : y[0] * u[0] + y[1] * u[1], o = V.norm(V.sub(y, V.mul(u, k))); K = V.add(V.add(H, V.mul(u, g)), V.mul(o, f)); }
    m.beam(H, K, .115, .095, c); m.beam(K, B, .092, .072, TON(c, .92)); const x = Math.cos(a.h), y = Math.sin(a.h), yer = .05 - iniş, uc = Math.max(yer, B[2] - .035 - a.p * .3); m.beam([B[0] - x * .05, B[1] - y * .05, Math.max(yer, B[2] - .03)], [B[0] + x * .16, B[1] + y * .16, uc], .062, .052, TON(C, .5)); }); };
  return { kur, izle, an, ayak, bacak, SM, ac };
})();
