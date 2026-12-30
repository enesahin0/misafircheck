// Dört ayaklıların yürüyüşü. Ayak yere basınca dünyada o noktaya çakılır, gövde üstünden geçer, sonra havadan öne atılır.
// Adım boyu ve sıklığı hızdan ve bacak boyundan çıkar (küçük hayvan sık, büyük hayvan seyrek adımlar). Kemik boyu hiç değişmez.
// Sıra: yürüyüşte tek tek (arka sol, ön sol, arka sağ, ön sağ), tırısta çapraz, dörtnalda önce arkalar sonra önler.
// Kullanım: const G = AYAK.oku(A, R, ölçek); çizimde AYAK.bacaklar(m, G, R, renkler, ek). R = { z omuz ve kalça boyu, on, ar, y, t ayak kalınlığı, r yarıçaplar, tir tırnaklı mı }
const AYAK = (() => {
  const PI = Math.PI, IKI = PI * 2, SM = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, kes = u => u - Math.floor(u);
  const YUR = [.75, .25, .5, 0], TIR = [1, .5, .5, 0], DOR = [.62, .5, .12, 0]; // ön sağ, ön sol, arka sağ, arka sol: yere basma anı
  const TUR = { kopek: { z: .54, on: .27, ar: -.26, y: .085, t: .035, r: [.062, .046, .04, .034] }, kurt: { z: .53, on: .32, ar: -.4, y: .09, t: .035, r: [.072, .05, .043, .034] }, geyik: { z: .88, on: .43, ar: -.46, y: .11, t: .07, r: [.1, .052, .042, .034], tir: 1 }, at: { z: 1.05, on: .5, ar: -.52, y: .14, t: .08, r: [.135, .07, .056, .046], tir: 1 }, ayi: { z: .6, on: .42, ar: -.42, y: .165, t: .06, r: [.155, .115, .1, .085], ayi: 1 }, domuz: { z: .38, on: .28, ar: -.34, y: .1, t: .04, r: [.066, .046, .04, .034], tir: 1 }, koyun: { z: .4, on: .2, ar: -.22, y: .09, t: .03, r: [.045, .036, .032, .03], tir: 1 } };

  function oku(A, R, sz = 1, dur = 0) {
    const t = OYUN.t, C = Math.cos(A.h), S = Math.sin(A.h), h = R.z * sz, kalca = i => { const x = (i < 2 ? R.on + .02 : R.ar - .03) * sz, y = R.y * sz * (i & 1 ? 1 : -1); return [A.x + C * x - S * y, A.y + S * x + C * y]; };
    let G = A.ayk; if (!G || t < G.t || t - G.t > .4 || Math.hypot(A.x - G.x, A.y - G.y) > 1.4 || dur) G = A.ayk = { t, x: A.x, y: A.y, h: A.h, f: G ? G.f : kes((A.no || 0) * .37), vx: 0, vy: 0, v: 0, k: 0, q: 0, g: 0, bo: 0, ba: 0, ks: 0, uz: 0, yal: 0, a: [0, 1, 2, 3].map(i => { const n = kalca(i); return { x: n[0], y: n[1], z: 0, sw: 0, s: 0, tk: 0 }; }) };
    const dt = t - G.t; if (dt > 0) {
      const w = Math.min(1, dt * 12); G.vx = lerp(G.vx, (A.x - G.x) / dt, w); G.vy = lerp(G.vy, (A.y - G.y) / dt, w); G.t = t; G.x = A.x; G.y = A.y; const v = G.v = Math.hypot(G.vx, G.vy), Fr = v * v / (9.8 * h), yolda = v > .1; const la = G.la = 2.3 * h * Math.pow(Math.max(Fr, .022), .3), e = Math.min(1, dt * 4); G.k += (smooth(.35, .75, Fr) - G.k) * e; G.q += (smooth(1.7, 2.9, Fr) - G.q) * e;
      const be = lerp(lerp(.66, .47, G.k), .32, G.q), dx = yolda ? G.vx / v : C, dy = yolda ? G.vy / v : S; G.be = be; G.g = lerp(G.g || 0, yolda ? 1 : 0, Math.min(1, dt * 7)); if (yolda) G.f += v * dt / la; const kalk = h * lerp(lerp(.15, .2, G.k), .32, G.q), hav = G.a.filter(a => a.tk).length;
      G.a.forEach((a, i) => { const [hx, hy] = kalca(i);
        if (yolda) { a.tk = 0; const p = kes(G.f - lerp(lerp(YUR[i], TIR[i], G.k), DOR[i], G.q));
          if (p >= be || a.sw && a.s0 < be && p >= a.s0) { if (!a.sw) { a.sw = 1; a.x0 = a.x; a.y0 = a.y; a.z0 = a.z; a.s0 = Math.min(p, .9); } const s = clamp((p - a.s0) / (1 - a.s0), 0, 1), u = SM(s), il = (1 - p) * la + be * la / 2; a.s = s; a.x = lerp(a.x0, hx + dx * il, u); a.y = lerp(a.y0, hy + dy * il, u); a.z = lerp(a.z0, 0, u) + Math.sin(PI * Math.pow(s, .8)) * kalk; }
          else { a.sw = 0; a.s = 0; a.z = Math.max(0, a.z - dt * 2.5 * h); } }
        else { const d = Math.hypot(a.x - hx, a.y - hy); if (!a.tk && (a.sw || a.z > .01 || d > .17 * h && !G.a.some((b, j) => b.tk && j !== 3 - i) && hav < 2)) { a.tk = .001; a.sw = 0; a.x0 = a.x; a.y0 = a.y; a.z0 = a.z; } if (a.tk) { a.tk = Math.min(1, a.tk + dt / .27); const u = SM(a.tk); a.s = a.tk; a.x = lerp(a.x0, hx, u); a.y = lerp(a.y0, hy, u); a.z = lerp(a.z0, 0, u) + Math.sin(PI * a.tk) * .09 * h * Math.min(1, d / (.1 * h)); if (a.tk >= 1) { a.tk = 0; a.z = 0; a.s = 0; } } }
        const X = a.x - hx, Y = a.y - hy, L = Math.hypot(X, Y), mx = h * lerp(.62, .86, G.q); if (L > mx) { if (yolda && !a.sw && X * dx + Y * dy < 0) { a.sw = 1; a.x0 = a.x; a.y0 = a.y; a.z0 = a.z; a.s0 = Math.min(.9, kes(G.f - lerp(lerp(YUR[i], TIR[i], G.k), DOR[i], G.q))); } a.x = hx + X / L * mx; a.y = hy + Y / L * mx; } });
      const f = G.f, k2 = (1 - G.k) * G.g, kt = G.k * (1 - G.q), q = G.q; G.bo = .014 * k2 * Math.cos(2 * IKI * (f - .58)) - .028 * kt * Math.cos(2 * IKI * (f - .235)) + .085 * q * Math.cos(IKI * (f - .2)); G.ba = .012 * k2 * Math.cos(2 * IKI * (f - .33)) - .028 * kt * Math.cos(2 * IKI * (f - .235)) - .075 * q * Math.cos(IKI * (f - .2)); G.ks = -.055 * k2 * Math.cos(2 * IKI * (f - .52)) - .05 * q * Math.cos(IKI * (f - .3)); G.uz = .05 * q * Math.cos(IKI * (f - .5)); G.yal = Math.sin(IKI * f) * .012 * G.g * (1 - q); }
    const z0 = groundH(A.x, A.y); G.P = G.a.map(a => { const X = a.x - A.x, Y = a.y - A.y; return [(X * C + Y * S) / sz, (Y * C - X * S) / sz, a.z / sz + (dur ? 0 : clamp(groundH(a.x, a.y) - z0, -.14, .14) / sz)]; }); G.sw = G.a.map(a => a.s); return G;
  }

  // H: omuz ya da kalça, F: ayağın yerdeki noktası. Kürek kemiği kayar, gerekirse eklem alçalır; kemik uzamaz. Çizilen uzunluklar hep R.z ile orantılıdır.
  function bacak(m, i, H, F, sw, R, c, alt, ta) {
    const z = R.z, E = KISI.eklem, B = KISI.boru, r = R.r, on = i < 2, kv = Math.sin(PI * sw), rel = clamp((F[0] - H[0]) / z, -.9, .9), P = [F[0], F[1], F[2] + R.t]; let h = [H[0] + (on ? rel * z * .5 : rel * z * .14), H[1], H[2]];
    let T = P, l1 = (z - R.t) * .507, l2 = l1; if (!on) { const a = R.ayi ? .1 + rel * .5 - kv * .4 : .2 + rel * .95 - kv * .55, l3 = z * (R.ayi ? .14 : .29); T = [P[0] - Math.sin(a) * l3, P[1], P[2] + Math.cos(a) * l3]; l1 = z * (R.ayi ? .47 : .45); l2 = z * (R.ayi ? .47 : .42); }
    const mx = l1 + l2 - .002, d = Math.hypot(T[0] - h[0], T[1] - h[1]); if (Math.hypot(d, T[2] - h[2]) > mx) { if (d < mx) h[2] = Math.max(H[2] - z * .2, T[2] + Math.sqrt(mx * mx - d * d)); const D = V.sub(T, h), L = Math.hypot(...D); if (L > mx) { const k = D.map(q => q * (1 - mx / L)); T = T.map((q, j) => q - k[j]); if (on) P.splice(0, 3, ...T); else for (let j = 0; j < 3; j++) P[j] -= k[j]; } }
    const D = E(h, T, l1, l2, [1, 0, 0]); if (bacak.kayit) bacak.kayit(i, h, D, T, P); B(m, h, D, r[0] * (on ? 1 : 1.32), r[1], c, 7); B(m, D, T, r[1], on ? r[3] : r[2], alt, 6); if (!on) B(m, T, P, r[2], r[3], alt, 6);
    if (R.tir) B(m, P, [P[0] + .02 - kv * .05, P[1], P[2] - R.t * .8], r[3] * 1.12, r[3] * 1.35, ta, 6); else { const u = R.ayi ? .1 : .06; B(m, P, [P[0] + u * (1 - kv * .5), P[1], P[2] - R.t * .2 - kv * u * .7], r[3] * .98, r[3] * .85, ta, 6); }
  }
  // om, ar: gövdenin omuz ve kalça noktası; poz(i, F) oturma gibi hâllerde ayağı başka yere koyabilir
  function bacaklar(m, G, R, om, ar, c, alt, ta, poz) { for (let i = 0; i < 4; i++) { const on = i < 2, q = on ? om : ar, s = i & 1 ? 1 : -1, H = [q[0] + (on ? .02 : -.03), q[1] + s * R.y, q[2]], k = s < 0 ? .78 : 1; let F = [q[0] + G.P[i][0] - (on ? R.on : R.ar), G.P[i][1], G.P[i][2]]; if (poz) F = poz(i, F, s); bacak(m, i, H, F, G.sw[i], R, TON(c, k), TON(on ? alt[0] : alt[1], k), TON(ta, k)); } }
  return { TUR, oku, bacak, bacaklar };
})();
