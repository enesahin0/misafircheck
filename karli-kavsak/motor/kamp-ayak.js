// Dört ayaklıların yürüyüşü. Ayak yere basınca dünyada o noktaya çakılır, gövde üstünden geçer, sonra havadan öne atılır.
// Adım boyu ve sıklığı hızdan ve bacak boyundan çıkar (küçük hayvan sık, büyük hayvan seyrek adımlar). Kemik boyu hiç değişmez.
// Sıra: yürüyüşte tek tek (arka sol, ön sol, arka sağ, ön sağ), tırısta çapraz, dörtnalda önce arkalar sonra önler.
// Kullanım: const G = AYAK.oku(A, R, ölçek); çizimde AYAK.bacaklar(m, G, R, renkler, ek). R = { z omuz ve kalça boyu, on, ar, y, t ayak kalınlığı, r yarıçaplar (üst, eklem, bilek), tir tırnaklı mı }
const AYAK = (() => {
  const PI = Math.PI, IKI = PI * 2, SM = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, kes = u => u - Math.floor(u);
  const YUR = [.75, .25, .5, 0], TIR = [1, .5, .5, 0], DOR = [.62, .5, .12, 0]; // ön sağ, ön sol, arka sağ, arka sol: yere basma anı
  const TUR = { kopek: { z: .54, on: .22, ar: -.22, y: .085, t: .035, r: [.095, .062, .048] }, kurt: { z: .53, on: .28, ar: -.31, y: .09, t: .035, r: [.1, .064, .048] }, geyik: { z: .88, on: .43, ar: -.46, y: .11, t: .07, r: [.12, .062, .044], tir: 1 }, at: { z: 1.05, on: .5, ar: -.52, y: .14, t: .08, r: [.16, .086, .06], tir: 1 }, ayi: { z: .6, on: .42, ar: -.42, y: .165, t: .06, r: [.165, .125, .1], ayi: 1 }, domuz: { z: .38, on: .28, ar: -.34, y: .1, t: .04, r: [.085, .058, .045], tir: 1 }, koyun: { z: .4, on: .2, ar: -.22, y: .09, t: .03, r: [.06, .046, .04], tir: 1 } };

  function oku(A, R, sz = 1, dur = 0) {
    const t = OYUN.t, C = Math.cos(A.h), S = Math.sin(A.h), h = R.z * sz, kalca = i => { const x = (i < 2 ? R.on + .02 : R.ar - .03) * sz, y = R.y * sz * (i & 1 ? 1 : -1); return [A.x + C * x - S * y, A.y + S * x + C * y]; };
    let G = A.ayk; if (!G || t < G.t || t - G.t > .4 || Math.hypot(A.x - G.x, A.y - G.y) > 1.4 || dur) G = A.ayk = { t, x: A.x, y: A.y, h: A.h, f: G ? G.f : kes((A.no || 0) * .37), vx: 0, vy: 0, v: 0, k: 0, q: 0, g: 0, bo: 0, ba: 0, ks: 0, uz: 0, yal: 0, a: [0, 1, 2, 3].map(i => { const n = kalca(i); return { x: n[0], y: n[1], z: 0, sw: 0, s: 0, tk: 0 }; }) };
    const dt = t - G.t; if (dt > 0) {
      const w = Math.min(1, dt * 12); G.vx = lerp(G.vx, (A.x - G.x) / dt, w); G.vy = lerp(G.vy, (A.y - G.y) / dt, w); G.t = t; G.x = A.x; G.y = A.y; const v = G.v = Math.hypot(G.vx, G.vy), Fr = v * v / (9.8 * h), yolda = v > .1; const la = G.la = 2.15 * h * Math.pow(Math.max(Fr, .022), .3), e = dt * 3.2; if (Fr > .62) G.T = 1; else if (Fr < .4) G.T = 0; if (Fr > 2.5) G.D = 1; else if (Fr < 1.8) G.D = 0; G.k += clamp((G.T ? 1 : 0) - G.k, -e, e); G.q += clamp((G.D ? 1 : 0) - G.q, -e, e);
      const be = lerp(lerp(.66, .47, G.k), .32, G.q), dx = yolda ? G.vx / v : C, dy = yolda ? G.vy / v : S; G.be = be; G.g = lerp(G.g || 0, yolda ? 1 : 0, Math.min(1, dt * 7)); if (yolda) G.f += v * dt / la; const kalk = h * lerp(lerp(.1, .13, G.k), .24, G.q), hav = G.a.filter(a => a.tk).length;
      G.a.forEach((a, i) => { const [hx, hy] = kalca(i);
        if (yolda) { a.tk = 0; const p = kes(G.f - lerp(lerp(YUR[i], TIR[i], G.k), DOR[i], G.q));
          if (p >= be || a.sw && a.s0 < be && p >= a.s0) { if (!a.sw) { a.sw = 1; a.x0 = a.x; a.y0 = a.y; a.z0 = a.z; a.s0 = Math.min(p, .9); } const s = clamp((p - a.s0) / (1 - a.s0), 0, 1), u = SM(s), il = (1 - p) * la + be * la / 2; a.s = s; a.x = lerp(a.x0, hx + dx * il, u); a.y = lerp(a.y0, hy + dy * il, u); a.z = lerp(a.z0, 0, u) + Math.sin(PI * Math.pow(s, .8)) * kalk; }
          else { a.sw = 0; a.s = 0; a.z = Math.max(0, a.z - dt * 2.5 * h); } }
        else { const d = Math.hypot(a.x - hx, a.y - hy); if (!a.tk && (a.sw || a.z > .01 || d > .17 * h && !G.a.some((b, j) => b.tk && j !== 3 - i) && hav < 2)) { a.tk = .001; a.sw = 0; a.x0 = a.x; a.y0 = a.y; a.z0 = a.z; } if (a.tk) { a.tk = Math.min(1, a.tk + dt / .27); const u = SM(a.tk); a.s = a.tk; a.x = lerp(a.x0, hx, u); a.y = lerp(a.y0, hy, u); a.z = lerp(a.z0, 0, u) + Math.sin(PI * a.tk) * .09 * h * Math.min(1, d / (.1 * h)); if (a.tk >= 1) { a.tk = 0; a.z = 0; a.s = 0; } } }
        const X = a.x - hx, Y = a.y - hy, L = Math.hypot(X, Y), mx = h * lerp(.62, .86, G.q); if (L > mx) { if (yolda && !a.sw && X * dx + Y * dy < 0) { a.sw = 1; a.x0 = a.x; a.y0 = a.y; a.z0 = a.z; a.s0 = Math.min(.9, kes(G.f - lerp(lerp(YUR[i], TIR[i], G.k), DOR[i], G.q))); } a.x = hx + X / L * mx; a.y = hy + Y / L * mx; } });
      const f = G.f, k2 = (1 - G.k) * G.g, kt = G.k * (1 - G.q), q = G.q; G.bo = .014 * k2 * Math.cos(2 * IKI * (f - .58)) - .018 * kt * Math.cos(2 * IKI * (f - .235)) + .075 * R.z * q * Math.cos(IKI * (f - .2)); G.ba = .012 * k2 * Math.cos(2 * IKI * (f - .33)) - .018 * kt * Math.cos(2 * IKI * (f - .235)) - .085 * R.z * q * Math.cos(IKI * (f - .2)); G.ks = -.055 * k2 * Math.cos(2 * IKI * (f - .52)) - .05 * q * Math.cos(IKI * (f - .3)); G.uz = .05 * q * Math.cos(IKI * (f - .5)); G.yal = Math.sin(IKI * f) * .012 * G.g * (1 - q); }
    const z0 = groundH(A.x, A.y); G.P = G.a.map(a => { const X = a.x - A.x, Y = a.y - A.y; return [(X * C + Y * S) / sz, (Y * C - X * S) / sz, a.z / sz + (dur ? 0 : clamp(groundH(a.x, a.y) - z0, -.14, .14) / sz)]; }); G.sw = G.a.map(a => a.s); const r = OYUN.R && OYUN.R.right || [.7, -.7]; G.yk = clamp((-S * r[1] - C * r[0]) * 2, -1, 1); return G;
  }

  // H: omuz ya da kalça, F: ayağın yerdeki noktası. Bu boyda bacak düz ve dolgun okunmalı: iki parça, tek hafif büküm (önde bilek öne, arkada topuk geriye).
  // Boy farkını diz değil, gövdenin içinde kalan omuz/kalça kapatır (yukarı aşağı ve ileri geri kayar); böylece bacak kırılıp dalgalanmaz, kemik de uzamaz.
  function bacak(m, i, H, F, sw, R, c, alt, ta) {
    const z = R.z, B = KISI.boru, r = R.r, on = i < 2, kv = Math.sin(PI * sw), rel = clamp((F[0] - H[0]) / z, -.9, .9), P = [F[0], F[1], F[2] + R.t], N = z - R.t, l1 = N * (on ? .56 : .6), l2 = N * (on ? .47 : .44), L = l1 + l2;
    const h = [H[0] + rel * z * (on ? .34 : .22), H[1], H[2]], uz = L * ((on ? .998 : .985) - kv * (on ? .05 : .035)), d = Math.hypot(P[0] - h[0], P[1] - h[1]); h[2] = clamp(P[2] + Math.sqrt(Math.max(0, uz * uz - d * d)), H[2] - z * .14, H[2] + z * .13);
    const D = V.sub(P, h), l = Math.hypot(...D), mx = L * .999; if (l > mx) for (let j = 0; j < 3; j++) P[j] -= D[j] * (1 - mx / l);
    const J = KISI.eklem(h, P, l1, l2, on ? [1, 0, 0] : [-1, 0, 0]); const q = F[3] || 0;
    if (q > .02) { // çömelme: arkada uyluk öne katlanır, topuk ve pati yere yatar; önde kol yere uzanır
      const g = H[2] - F[4], X = (a, b) => a.map((e, j) => lerp(e, b[j], q)), orta = X(X(h, J).map((e, j) => (h[j] + J[j]) / 2), on ? [H[0] - z * .04, H[1], g + .06] : [H[0] + z * .36, H[1] * 1.15, g + z * .27]), top = X(J, on ? [H[0] + z * .26, H[1], g + .045] : [H[0] + z * .02, H[1] * 1.15, g + .05]), uc = X(P, on ? [H[0] + z * .56, H[1], g + .04] : [H[0] + z * .4, H[1] * 1.15, g + .04]);
      B(m, X(h, H), orta, r[0], r[1] * lerp(1, 1.25, q), c, 7); B(m, orta, top, r[1], r[2], alt, 7); B(m, top, uc, r[2], r[2] * .95, alt, 6); B(m, uc, [uc[0] + .04, uc[1], uc[2]], r[2], r[2] * .9, ta, 6); return; }
    if (bacak.kayit) bacak.kayit(i, h, J, P); B(m, h, J, r[0], r[1], c, 7); B(m, J, P, r[1], r[2], alt, 7);
    if (R.tir) B(m, P, [P[0] + .02 - kv * .04, P[1], P[2] - R.t * .8], r[2] * 1.05, r[2] * 1.2, ta, 6); else { const u = R.ayi ? .08 : .045; B(m, P, [P[0] + u, P[1], P[2] - R.t * .15 - kv * u * .4], r[2], r[2] * .9, ta, 6); }
  }
  // G.yk: +y tarafı bize yakınsa +1; uzaktaki bacak koyu çizilir
  // om, ar: gövdenin omuz ve kalça noktası; poz(i, F) oturma gibi hâllerde ayağı başka yere koyabilir; F[3] çömelme 0..1, F[4] eklemin yerden yüksekliği
  function bacaklar(m, G, R, om, ar, c, alt, ta, poz) { for (let i = 0; i < 4; i++) { const on = i < 2, q = on ? om : ar, s = i & 1 ? 1 : -1, H = [q[0] + (on ? .02 : -.03), q[1] + s * R.y, q[2]], k = .84 + .16 * s * G.yk; let F = [q[0] + G.P[i][0] - (on ? R.on : R.ar), G.P[i][1], G.P[i][2]]; if (poz) F = poz(i, F, s); bacak(m, i, H, F, G.sw[i], R, TON(c, k), TON(on ? alt[0] : alt[1], k), TON(ta, k)); } }
  return { TUR, oku, bacak, bacaklar };
})();
