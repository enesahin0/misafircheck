// Arazi kütüphanesi: yükseklik ızgarası, eğri yol, zemin boyama yardımcıları. u ekranda sağa, v uzağa.
const S2 = Math.SQRT1_2, XY = (u, v) => [(u + v) * S2, (v - u) * S2], UV = (x, y) => [(x - y) * S2, (x + y) * S2];
const NO = (() => { const P = new Float32Array(65536), r = rng(1453); for (let i = 0; i < 65536; i++) P[i] = r(); const a = (x, y) => P[((y & 255) << 8) | (x & 255)]; return { h: a, n: (x, y) => { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); return lerp(lerp(a(i, j), a(i + 1, j), f), lerp(a(i, j + 1), a(i + 1, j + 1), f), g); } }; })();
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const sirt = (u, v) => 1 - Math.abs(2 * NO.n(u, v) - 1); // keskin sırtlı gürültü (dağ)
const ZN = 257;
// Denetim noktalarından [u, v, z] yarım metre aralıklı yol örnekleri
function egri(P) {
  const q = [], n = P.length, at = i => P[clamp(i, 0, n - 1)]; for (let i = 0; i < n - 1; i++) { const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2); for (let k = 0; k < 40; k++) { const t = k / 40, t2 = t * t, t3 = t2 * t; q.push([0, 1, 2].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3))); } } q.push(at(n - 1).slice());
  const o = [q[0]]; let kal = .5; for (let i = 1; i < q.length; i++) { let a = q[i - 1]; const b = q[i]; for (;;) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < kal) { kal -= l; break; } const t = kal / l; a = a.map((v, j) => lerp(v, b[j], t)); o.push(a); kal = .5; } }
  return o.map(([u, v, z], i) => { const a = o[Math.max(0, i - 1)], b = o[Math.min(o.length - 1, i + 1)], [x, y] = XY(u, v), t = V.norm([(b[0] - a[0] + b[1] - a[1]) * S2, (b[1] - a[1] - b[0] + a[0]) * S2, 0]); return { x, y, z, tx: t[0], ty: t[1], u, v }; });
}
function araziKur(sn) {
  const N = ZN * ZN, A = { Z: new Float32Array(N), D: new Float32Array(N).fill(99), S: new Float32Array(N), Y: new Float32Array(N), w: sn.yari || 3.15, P: egri(sn.yol) };
  A.L = (A.P.length - 1) / 2; const ic = A.P.map(p => Math.max(Math.abs(p.x), Math.abs(p.y)) < 57.5); A.s0 = ic.indexOf(true) / 2; A.s1 = ic.lastIndexOf(true) / 2; // yolun haritada kalan kısmı
  A.P.forEach((p, k) => { const ci = Math.round((p.x + 64) * 2), cj = Math.round((p.y + 64) * 2), R = 30; for (let j = Math.max(0, cj - R); j <= Math.min(ZN - 1, cj + R); j++) for (let i = Math.max(0, ci - R); i <= Math.min(ZN - 1, ci + R); i++) { const dx = i / 2 - 64 - p.x, dy = j / 2 - 64 - p.y, d = Math.hypot(dx, dy), o = j * ZN + i; if (d < Math.abs(A.D[o])) { const c = p.tx * dy - p.ty * dx; A.D[o] = c < 0 ? -d : d; A.S[o] = k / 2 + dx * p.tx + dy * p.ty; A.Y[o] = p.z; } } });
  const b0 = sn.banket || .6, b1 = sn.sev || 7; for (let j = 0; j < ZN; j++) for (let i = 0; i < ZN; i++) { const o = j * ZN + i, x = i / 2 - 64, y = j / 2 - 64, [u, v] = UV(x, y), d = Math.abs(A.D[o]); let z = sn.ham(u, v, x, y); if (d < 15) z = lerp(A.Y[o], z, smooth(A.w + b0, Math.min(14.5, A.w + b1), d)); if (sn.son) z = sn.son(z, u, v, d, A.S[o], A.D[o]); A.Z[o] = z; }
  return A;
}
const izgara = (G, x, y) => { const a = clamp((x + 64) * 2, 0, ZN - 1.01), b = clamp((y + 64) * 2, 0, ZN - 1.01), i = a | 0, j = b | 0, f = a - i, g = b - j, k = j * ZN + i; return lerp(lerp(G[k], G[k + 1], f), lerp(G[k + ZN], G[k + ZN + 1], f), g); };
// Yola işaretli uzaklık (sola artı) ve yol boyu; uzaksa [99, 0]
const yolda = (A, x, y) => { const i = clamp(Math.round((x + 64) * 2), 0, ZN - 1), j = clamp(Math.round((y + 64) * 2), 0, ZN - 1); if (Math.abs(A.D[j * ZN + i]) > 13) return [99, 0]; return [izgara(A.D, x, y), izgara(A.S, x, y)]; };
const yolP = (A, s, e = 0) => { const k = clamp((s - (A.sB || 0)) * 2, 0, A.P.length - 1.01), i = k | 0, f = k - i, a = A.P[i], b = A.P[i + 1], tx = lerp(a.tx, b.tx, f), ty = lerp(a.ty, b.ty, f); return { x: lerp(a.x, b.x, f) - ty * e, y: lerp(a.y, b.y, f) + tx * e, tx, ty, h: Math.atan2(ty, tx) }; };
// Beş tonluk fırça: geniş leke + kısa yatay vuruş + az tanecik
const firca = (T, u, v, g, a = .16, b = .42) => T[clamp(NO.n(u * a + 31, v * b + 7) * 3.1 + NO.n(u * .8, v * 2.6) * 1.9 + g * .5 - .35, 0, 4.99) | 0];
