// Every sound of the kitchen, computed as plain numbers so it can be measured without a browser.
export const SR = 44100;
type Buf = Float32Array<ArrayBuffer>;
const TAU = Math.PI * 2;
export function rnd(seed: number) { let s = seed | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const make = (d: number) => new Float32Array(Math.round(d * SR));
/** two-pole filter whose centre may move: kind 0 low, 1 band, 2 high */
function svf(x: Buf, kind: 0 | 1 | 2, f: (t: number) => number, q: number) { let lo = 0, ba = 0; const o = new Float32Array(x.length); for (let i = 0; i < x.length; i++) { const g = Math.tan(Math.PI * Math.min(0.45, f(i / SR) / SR)), k = 1 / q, a = 1 / (1 + g * (g + k)), v3 = x[i]! - lo, v1 = a * ba + a * g * v3, v2 = lo + g * v1; ba = 2 * v1 - ba; lo = 2 * v2 - lo; o[i] = kind === 0 ? v2 : kind === 1 ? v1 * k : x[i]! - k * v1 - v2; } return o; }
const noise = (n: number, r: () => number) => Float32Array.from({ length: n }, () => r() * 2 - 1);
function brown(n: number, r: () => number) { let v = 0; return Float32Array.from({ length: n }, () => (v = (v + (r() * 2 - 1) * 0.05) * 0.996)); }
const mix = (o: Buf, x: Buf, g: number | ((t: number) => number), at = 0) => { const s = Math.round(at * SR); for (let i = 0; i < x.length && i + s < o.length; i++) o[i + s]! += x[i]! * (typeof g === 'number' ? g : g(i / SR)); };
/** a sine that slides from f0 to f1 and dies away */
function tone(o: Buf, at: number, d: number, f0: number, f1: number, g: number, atk = 0.002, pow = 3) { const s = Math.round(at * SR), n = Math.round(d * SR); let p = 0; for (let i = 0; i < n && i + s < o.length; i++) { const u = i / n; p += (TAU * (f0 + (f1 - f0) * u)) / SR; o[i + s]! += Math.sin(p) * g * Math.min(1, i / (atk * SR)) * (1 - u) ** pow; } }
function finish(o: Buf, peak: number) { let m = 0, dc = 0; for (const v of o) dc += v; dc /= o.length; for (let i = 0; i < o.length; i++) m = Math.max(m, Math.abs((o[i]! -= dc))); const g = peak / (m || 1), f = Math.min(400, o.length >> 2); for (let i = 0; i < o.length; i++) { o[i] = Math.tanh(o[i]! * g * 1.15); if (i > o.length - f) o[i]! *= (o.length - i) / f; if (i < 32) o[i]! *= i / 32; } return o; }
/** wet air pockets: many tiny rising blips */
function pockets(o: Buf, r: () => number, from: number, to: number, n: number, lo: number, hi: number, g: number) { for (let i = 0; i < n; i++) { const t = from + (to - from) * r() ** 1.5, f = lo * (hi / lo) ** r(); tone(o, t, 0.012 + r() * 0.045, f, f * (1.25 + r() * 0.9), g * (0.3 + r() * 0.7), 0.0015, 2.4); } }
export const SOUND = {
  /** finger sinks into the dough */
  squish: (s: number) => { const r = rnd(s), o = make(0.42), n = noise(o.length, r), a = 420 + r() * 260, b = 1500 + r() * 900; mix(o, svf(n, 1, (t) => a + (b - a) * Math.sin(Math.min(1, t / 0.26) * 3.1) , 2.6), (t) => 0.9 * Math.min(1, t / 0.035) * Math.exp(-t * 11)); mix(o, svf(noise(o.length, r), 0, () => 340, 1), (t) => 1.5 * Math.min(1, t / 0.012) * Math.exp(-t * 17)); pockets(o, r, 0.015, 0.30, 26, 190, 900, 0.34); tone(o, 0, 0.17, 105, 52, 0.95, 0.004); return finish(o, 0.8); },
  /** sticky dough lets go of the finger */
  peel: (s: number) => { const r = rnd(s), o = make(0.36), n = noise(o.length, r); let gate = 0, hold = 0; const g = Float32Array.from({ length: o.length }, () => { if (hold-- <= 0) { gate = r() < 0.55 ? r() : 0; hold = 60 + r() * 420; } return gate; }); for (let i = 0; i < n.length; i++) n[i]! *= g[i]!; mix(o, svf(n, 1, (t) => 900 + 2600 * t * 3, 1.8), (t) => 1.1 * Math.sin(Math.min(1, t / 0.30) * 3.14) ** 0.8); pockets(o, r, 0.03, 0.28, 12, 320, 1250, 0.25); tone(o, 0.24, 0.07, 260, 720, 0.5); return finish(o, 0.55); },
  /** dough thrown on the wood */
  slap: (s: number) => { const r = rnd(s), o = make(0.45), n = noise(o.length, r); mix(o, svf(n, 0, (t) => 2600 * Math.exp(-t * 22) + 250, 0.8), (t) => 1.5 * Math.exp(-t * 30)); tone(o, 0, 0.24, 128, 58, 1.25, 0.002); tone(o, 0.004, 0.16, 214, 196, 0.42); tone(o, 0.004, 0.10, 437, 415, 0.16); mix(o, svf(noise(o.length, r), 1, () => 1150, 1.4), (t) => 0.4 * Math.exp(-t * 42), 0.018); return finish(o, 0.92); },
  /** moving inside the dough; loops, the game sets loudness and speed */
  stretch: (s: number) => { const r = rnd(s), d = 1.6, o = make(d), n = noise(o.length, r); mix(o, svf(n, 1, (t) => 620 + 260 * Math.sin(t * TAU * 1.25) + 140 * Math.sin(t * TAU * 3.75), 2.2), (t) => 0.75 + 0.25 * Math.sin(t * TAU * 2.5)); mix(o, svf(noise(o.length, r), 0, () => 240, 1), 1.6); pockets(o, r, 0, d - 0.06, 95, 170, 980, 0.32); return loop(o, 0.55); },
  /** rolling pin on dough and wood; loops */
  rolling: (s: number) => { const r = rnd(s), d = 1.6, o = make(d); mix(o, svf(brown(o.length, r), 0, () => 420, 0.9), (t) => 3.2 * (0.72 + 0.28 * Math.sin(t * TAU * 2.5))); mix(o, svf(noise(o.length, r), 1, () => 260, 3), 0.22); for (let i = 0; i < 4; i++) { tone(o, i * 0.4 + 0.02 * r(), 0.09, 176, 150, 0.30); tone(o, i * 0.4 + 0.2 + 0.02 * r(), 0.05, 392, 360, 0.09); } mix(o, svf(noise(o.length, r), 2, () => 4200, 0.7), 0.035); return loop(o, 0.6); },
  /** copper cutter goes through and touches the wood */
  cutter: (s: number) => { const r = rnd(s), o = make(0.6), n = noise(o.length, r); mix(o, svf(n, 0, () => 900, 0.9), (t) => 1.1 * Math.min(1, t / 0.01) * Math.exp(-t * 26)); tone(o, 0, 0.12, 150, 70, 0.8); const at = 0.045, k = 1 + (r() - 0.5) * 0.08; [[1960, 0.30, 0.34], [3170, 0.24, 0.22], [4720, 0.17, 0.15], [6480, 0.1, 0.1]].forEach(([f, d, g]) => tone(o, at, d! * 1.5, f! * k, f! * k * 0.998, g!, 0.0006, 4)); tone(o, at, 0.06, 230, 190, 0.55); return finish(o, 0.82); },
  /** the cookie comes loose */
  pop: (s: number) => { const r = rnd(s), o = make(0.2), f = 270 + r() * 60; tone(o, 0, 0.09, f, f * 3.1, 1, 0.001, 1.6); mix(o, svf(noise(o.length, r), 1, () => 1700, 1.6), (t) => 0.5 * Math.exp(-t * 90)); return finish(o, 0.7); },
  /** cookie on the tray */
  tray: (s: number) => { const r = rnd(s), o = make(0.45), k = 1 + (r() - 0.5) * 0.1; tone(o, 0, 0.07, 190, 120, 0.8); [[742, 0.26, 0.3], [1190, 0.22, 0.22], [1985, 0.16, 0.13], [2870, 0.1, 0.07]].forEach(([f, d, g]) => tone(o, 0.002, d!, f! * k, f! * k, g!, 0.0008, 3.4)); mix(o, svf(noise(o.length, r), 1, () => 1400, 1), (t) => 0.35 * Math.exp(-t * 85)); return finish(o, 0.55); },
  /** no room here */
  no: () => { const o = make(0.26); tone(o, 0, 0.11, 168, 120, 1); tone(o, 0.10, 0.14, 140, 92, 1); return finish(o, 0.5); },
  tick: () => { const o = make(0.05), r = rnd(5); mix(o, svf(noise(o.length, r), 1, () => 3100, 5), (t) => 2 * Math.exp(-t * 230)); tone(o, 0, 0.02, 2300, 1900, 0.5); return finish(o, 0.22); },
  tock: () => { const o = make(0.05), r = rnd(6); mix(o, svf(noise(o.length, r), 1, () => 2200, 5), (t) => 2 * Math.exp(-t * 200)); tone(o, 0, 0.02, 1600, 1300, 0.5); return finish(o, 0.2); },
  /** the bell of the oven timer */
  /** the two bells of the kitchen timer: a fast hammer, then they ring out */
  ring: () => { const o = make(2.1); for (let i = 0; i < 9; i++) { const last = i === 8, t0 = i * 0.062, f = i % 2 ? 2093 : 1976; [[1, last ? 1.5 : 0.22, 0.34], [2.01, last ? 1.0 : 0.16, 0.16], [2.76, last ? 0.7 : 0.1, 0.12], [4.2, last ? 0.35 : 0.06, 0.06]].forEach(([k, d, g]) => tone(o, t0, d!, f * k!, f * k!, g!, 0.0008, 3.2)); } return finish(o, 0.62); },
  ding: () => { const o = make(1.9); [[1568, 1.8, 0.5], [3136.8, 1.3, 0.2], [4327, 0.9, 0.16], [6680, 0.5, 0.08], [1576, 1.7, 0.3]].forEach(([f, d, g]) => tone(o, 0, d!, f!, f!, g!, 0.0008, 3.2)); return finish(o, 0.6); },
  door: (s: number) => { const r = rnd(s), o = make(0.6); mix(o, svf(noise(o.length, r), 0, (t) => 900 * Math.exp(-t * 14) + 120, 1), (t) => 1.3 * Math.exp(-t * 18)); tone(o, 0, 0.32, 92, 48, 1.1); [[318, 0.3, 0.32], [505, 0.24, 0.2], [893, 0.15, 0.13]].forEach(([f, d, g]) => tone(o, 0.012, d!, f!, f! * 0.99, g!)); return finish(o, 0.85); },
  /** the oven breathes; loops */
  oven: () => { const r = rnd(12), d = 2.4, o = make(d); mix(o, svf(brown(o.length, r), 0, () => 190, 0.9), 3); mix(o, svf(noise(o.length, r), 1, (t) => 420 + 60 * Math.sin((t / d) * TAU * 2), 0.8), 0.10); for (let i = 0; i < 30; i++) { const t = r() * (d - 0.05); tone(o, t, 0.008 + r() * 0.012, 1500 + r() * 2600, 1200, 0.10 + r() * 0.18, 0.0005, 2); } return loop(o, 0.4); },
  /** a drop of icing; the game changes the pitch */
  icing: (s: number) => { const r = rnd(s), o = make(0.3); mix(o, svf(noise(o.length, r), 1, (t) => 700 + 2400 * t * 4, 2.4), (t) => 0.55 * Math.sin(Math.min(1, t / 0.13) * 3.14)); tone(o, 0.10, 0.12, 392, 784, 0.8, 0.003, 2); tone(o, 0.10, 0.18, 1174, 1568, 0.18, 0.003, 3); return finish(o, 0.55); },
  /** a lump of dough lands in the bowl */
  plop: (s: number) => { const r = rnd(s), o = make(0.3); tone(o, 0, 0.13, 210, 96, 1, 0.002, 2); tone(o, 0.03, 0.09, 330, 560, 0.35, 0.002, 2); pockets(o, r, 0.02, 0.16, 7, 240, 700, 0.2); [[1040, 0.16, 0.1], [1660, 0.12, 0.07]].forEach(([f, d, g]) => tone(o, 0, d!, f!, f!, g!)); return finish(o, 0.65); },
  paper: (s: number) => { const r = rnd(s), o = make(0.28); mix(o, svf(noise(o.length, r), 1, (t) => 3200 + 2600 * Math.sin(t * 22), 0.9), (t) => Math.sin(Math.min(1, t / 0.26) * 3.14) * (0.55 + 0.45 * Math.sin(t * 190))); return finish(o, 0.22); },
  wood: () => { const o = make(0.2), r = rnd(3); tone(o, 0, 0.09, 330, 290, 0.9, 0.001); tone(o, 0, 0.06, 810, 770, 0.35, 0.001); mix(o, svf(noise(o.length, r), 1, () => 1500, 1), (t) => 0.5 * Math.exp(-t * 130)); return finish(o, 0.5); },
  /** kalimba note, C5; the game changes the pitch for little tunes */
  note: () => { const o = make(1.1); [[523.25, 1.05, 0.7], [1046.9, 0.6, 0.22], [2830, 0.12, 0.14], [3290, 0.07, 0.08]].forEach(([f, d, g]) => tone(o, 0, d!, f!, f!, g!, 0.0015, 3)); return finish(o, 0.5); },
} satisfies Record<string, (s: number) => Buf>;
/** folds the tail over the head so a loop has no seam */
function loop(o: Buf, peak: number) { const f = Math.round(0.12 * SR), n = o.length - f, q = new Float32Array(n); for (let i = 0; i < n; i++) { const k = i / f; q[i] = i < f ? o[i]! * Math.sqrt(k) + o[n + i]! * Math.sqrt(1 - k) : o[i]!; } let m = 0; for (const v of q) m = Math.max(m, Math.abs(v)); for (let i = 0; i < n; i++) q[i]! *= peak / m; return q; }
export type Name = keyof typeof SOUND;
