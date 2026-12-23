// Icing by hand: a line of dots along the edge of the cookie, the icing that is piped over it, how well it was followed, and the picture of it.
// All places are in squares around the middle of the cookie, y towards the player, like the cutters.
import { type Poly, type Word, inside, polyArea } from './free.ts';
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = (t: number) => { t = clamp(t); return t * t * (3 - 2 * t); };
type Dist = (x: number, y: number) => number;
const G = 91, HALF = 2.1, S = (2 * HALF) / (G - 1);

/** closed lines where a field has the value `lv` */
function loops(F: Float32Array, lv: number): Poly[] {
  const next = new Map<number, number>(), pos = new Map<number, number[]>(), v = (i: number, j: number) => F[j * G + i]! - lv, cut = (i: number, j: number, d: 0 | 1) => { const k = (j * G + i) * 2 + d; if (!pos.has(k)) { const a = v(i, j), b = d ? v(i, j + 1) : v(i + 1, j), t = a / (a - b); pos.set(k, [(i + (d ? 0 : t)) * S - HALF, (j + (d ? t : 0)) * S - HALF]); } return k; };
  for (let j = 0; j < G - 1; j++) for (let i = 0; i < G - 1; i++) {
    const c = (v(i, j) > 0 ? 1 : 0) | (v(i + 1, j) > 0 ? 2 : 0) | (v(i + 1, j + 1) > 0 ? 4 : 0) | (v(i, j + 1) > 0 ? 8 : 0); if (!c || c === 15) continue; const T = () => cut(i, j, 0), R = () => cut(i + 1, j, 1), B = () => cut(i, j + 1, 0), L = () => cut(i, j, 1), go = (a: number, b: number) => next.set(a, b);
    // the dough is always on the right hand of the way
    if (c === 1) go(L(), T()); else if (c === 2) go(T(), R()); else if (c === 3) go(L(), R()); else if (c === 4) go(R(), B()); else if (c === 5) { go(L(), T()); go(R(), B()); } else if (c === 6) go(T(), B()); else if (c === 7) go(L(), B()); else if (c === 8) go(B(), L()); else if (c === 9) go(B(), T()); else if (c === 10) { go(T(), R()); go(B(), L()); } else if (c === 11) go(B(), R()); else if (c === 12) go(R(), L()); else if (c === 13) go(R(), T()); else go(T(), L());
  }
  const out: Poly[] = []; while (next.size) { const s = next.keys().next().value as number, P: Poly = []; let k: number | undefined = s; while (k !== undefined && next.has(k)) { P.push(pos.get(k)!); const n: number = next.get(k)!; next.delete(k); k = n; } if (P.length > 5) out.push(P); } return out;
}
/** the same closed line with points `step` apart */
export function even(P: Poly, step: number): Poly { const L = P.map((p, i) => { const q = P[(i + 1) % P.length]!; return Math.hypot(q[0]! - p[0]!, q[1]! - p[1]!); }), all = L.reduce((a, b) => a + b, 0), n = Math.max(6, Math.round(all / step)), o: Poly = []; let i = 0, at = 0; for (let k = 0; k < n; k++) { const w = (k / n) * all; while (at + L[i]! < w && i < P.length - 1) at += L[i++]!; const t = L[i] ? (w - at) / L[i]! : 0, p = P[i]!, q = P[(i + 1) % P.length]!; o.push([p[0]! + (q[0]! - p[0]!) * t, p[1]! + (q[1]! - p[1]!) * t]); } return o; }
const STEP = 0.07;
/** the way for the icing: a little inside the edge of the cookie, closer to it where the cookie is thin; null when hardly anything is left of the cookie */
export function track(d: Dist): Poly | null {
  const F = new Float32Array(G * G); let area = 0; for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) { const v = d(i * S - HALF, j * S - HALF); F[j * G + i] = v; if (v > 0) area += S * S; } if (area < 0.35) return null;
  let best: Poly | null = null, bs = 0; for (let lv = 0.23; lv > 0.09; lv -= 0.02) { const all = loops(F, lv).sort((a, b) => polyArea(b) - polyArea(a)), P = all[0]; if (!P) continue; const s = polyArea(P) / area, whole = all.reduce((a, p) => a + polyArea(p), 0); if (polyArea(P) > whole * 0.94 && s > 0.30) { best = P; break; } if (s > bs + 0.06) { bs = s; best = P; } } if (!best) return null;
  let P = even(best, STEP); for (let r = 0; r < 3; r++) P = P.map((p, i) => { const a = P[(i + P.length - 1) % P.length]!, b = P[(i + 1) % P.length]!; return [(a[0]! + 2 * p[0]! + b[0]!) / 4, (a[1]! + 2 * p[1]! + b[1]!) / 4]; }); P = even(P, STEP); /* begin at the lower right, next to the place where the piping bag waits */ let k = 0; P.forEach((p, i) => { if (p[1]! + p[0]! * 0.6 > P[k]![1]! + P[k]![0]! * 0.6) k = i; }); return [...P.slice(k), ...P.slice(0, k)];
}
/** how icing is called; a finger is never as exact as a cutter */
export const iceWord = (f: number): Word => (f >= 0.92 ? 'perfect' : f >= 0.75 ? 'good' : 'bad');

/** how far beside the line the finger may be (squares): to begin, and while the icing runs */ const CATCH = 0.34, LOSE = 0.46, /** the nozzle goes at most this fast (squares a second) */ TOP = 7, /** thinner than this the line looks poor */ THIN = 0.098;
/** The nozzle runs along the line like on a rail: the finger leads it, the icing always lies tidily on the line. A finger that wanders makes the line a little wavy, a hasty one makes it thin, and when it leaves the line the icing stops. */
export class Piping {
  /** where the icing lies: x, y, thickness */ bead: [number, number, number][] = []; who: Int32Array; /** how far the finger was from each dot, and how thick the icing is there */ private dev: Float32Array; private fat: Float32Array; private wet: Uint8Array; private wave = 0;
  /** the place of the nozzle on the line, counted in dots; null = it is in the air */ at: number | null = null; /** how often the icing stopped because the finger left the line */ breaks = 0; /** how fast the nozzle goes, and which way */ pace = 0; private dir = 0; r = 0.13;
  /** `big` = how large one square is on the screen (1 = 90 points): haste is about the finger, not about the size of the cookie */
  constructor(public way: Poly, private big = 1) { const n = way.length; this.who = new Int32Array(n).fill(-1); this.dev = new Float32Array(n).fill(9); this.fat = new Float32Array(n); this.wet = new Uint8Array(n); }
  seen(i: number) { return this.wet[i] === 1; }
  get part() { let n = 0; for (const v of this.wet) n += v; return n / this.wet.length; }
  get done() { return this.part >= 1; }
  /** nearest dot */
  to(x: number, y: number) { let b = 0, m = 1e9; this.way.forEach((p, i) => { const d = Math.hypot(p[0]! - x, p[1]! - y); if (d < m) { m = d; b = i; } }); return { i: b, d: m }; }
  /** where to go on: the open dot nearest to x,y that lies next to icing; the first dot when there is none yet */
  next(x: number, y: number) { const n = this.way.length; let b = 0, m = 1e9; if (this.bead.length) for (let i = 0; i < n; i++) if (!this.wet[i] && (this.wet[(i + 1) % n] || this.wet[(i + n - 1) % n])) { const d = Math.hypot(this.way[i]![0]! - x, this.way[i]![1]! - y); if (d < m) { m = d; b = i; } } return b; }
  /** the finger let go of the bag */ lift() { this.at = null; this.pace = this.dir = 0; }
  private spot(s: number) { const n = this.way.length, i = Math.floor(s), t = s - i, a = this.way[((i % n) + n) % n]!, b = this.way[(((i + 1) % n) + n) % n]!; return [a[0]! + (b[0]! - a[0]!) * t, a[1]! + (b[1]! - a[1]!) * t] as const; }
  /** The finger is at x,y for dt seconds. Gives the place of the nozzle while icing comes, null while it is in the air */
  run(x: number, y: number, dt: number): [number, number] | null {
    const n = this.way.length, W = this.way;
    if (this.at === null) { const q = this.to(x, y); if (q.d > CATCH) return null; let i = q.i; /* close to the end of the icing it goes on exactly there, so no holes are left */ if (this.bead.length && !this.wet[i]) for (let e = 1; e <= 6; e++) if (this.wet[(i + e) % n] || this.wet[(i - e + n) % n]) { i = (this.wet[(i + e) % n] ? i + e : i - e + n) % n; break; } this.at = i; this.wave = 0; this.r = 0.12; }
    // the dot nearest to the finger, but only a little further along: the line can't jump to the other side of a thin cookie
    const s0: number = this.at; let b = s0, d = 1e9, m = 1e9; for (let e = -13; e <= 13; e++) { const s = Math.round(s0) + e, q = W[((s % n) + n) % n]!, l = Math.hypot(q[0]! - x, q[1]! - y), c = l + Math.abs(e) * 0.016 + (e * this.dir < 0 ? 0.16 : 0); /* turning back needs a clear move */ if (c < m) { m = c; d = l; b = s; } } if (d > LOSE) { if (!this.done) this.breaks++; this.lift(); return null; }
    if (Math.abs(b - s0) < 0.75) b = s0; const go = Math.max(-1, Math.min(1, (b - s0) / Math.max(1e-6, (TOP / this.big * dt) / STEP))) * ((TOP / this.big * dt) / STEP), v = (Math.abs(go) * STEP * this.big) / Math.max(1e-4, dt); this.pace += (v - this.pace) * Math.min(1, dt * 14); if (Math.abs(go) > 0.05) this.dir = Math.sign(go);
    const [nx, ny] = this.spot(b), [ax, ay] = this.spot(b - 1), [bx, by] = this.spot(b + 1), tl = Math.hypot(bx - ax, by - ay) || 1, side = ((x - nx) * -(by - ay) + (y - ny) * (bx - ax)) / tl, want = Math.max(-0.075, Math.min(0.075, side * 0.26)), fat = clamp(0.158 - this.pace * 0.0165, 0.08, 0.148);
    const steps = Math.max(1, Math.ceil(Math.abs(go) / 0.5)); for (let k = 1; k <= steps; k++) {
      const s = s0 + (go * k) / steps, m = Math.abs(go) / steps; this.wave += (want - this.wave) * Math.min(1, m * 0.16); /* a bag that is held still goes on giving icing for a moment: a small drop */ this.r += (fat - this.r) * Math.min(1, m * 0.22 + dt * 1.5);
      const p = this.spot(s), a = this.spot(s - 1), c = this.spot(s + 1), l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, o: [number, number, number] = [p[0] - ((c[1] - a[1]) / l) * this.wave, p[1] + ((c[0] - a[0]) / l) * this.wave, this.r], id = this.bead.push(o) - 1, i = ((Math.round(s) % n) + n) % n; if (!this.wet[i] || this.who[i]! < 0) this.who[i] = id; if (!this.wet[i]) this.fat[i] = this.r; this.wet[i] = 1; this.dev[i] = Math.min(this.dev[i]!, d);
    }
    this.at = (((s0 + go) % n) + n) % n; const o = this.bead.at(-1)!; /* the ends run together when only a dot or two are missing */ let miss = 0; for (const v_ of this.wet) miss += v_ ? 0 : 1; if (miss && miss <= 3) for (let i = 0; i < n; i++) if (!this.wet[i]) { this.wet[i] = 1; this.dev[i] = d; this.fat[i] = this.r; this.bead.push([W[i]![0]!, W[i]![1]!, this.r]); this.who[i] = this.bead.length - 1; } return [o[0], o[1]];
  }
  /** 0 to 1: how closely and calmly the line was followed */
  score() { let off = 0, thin = 0, n = 0; this.wet.forEach((v, i) => { if (!v) return; n++; off += clamp((this.dev[i]! - 0.09) / 0.27); if (this.fat[i]! < THIN) thin++; }); return n ? clamp((n / this.wet.length) * (1 - 0.8 * (off / n) - 0.24 * (thin / n) - 0.05 * Math.min(6, this.breaks))) : 0; }
  /** the line that holds the icing: where it was really piped, and straight over the gaps */
  rim(): Poly { return this.way.map((p, i) => (this.who[i]! >= 0 ? this.bead[this.who[i]!]!.slice(0, 2) : p)); }
}

/** the icing as a height field, lit from the upper left like everything else */
export class Glaze {
  c = document.createElement('canvas'); w: number; h: number; private H: Float32Array; private bead: Float32Array; private fill: Float32Array | null = null; private im: ImageData; private g: CanvasRenderingContext2D; private rgb: number[]; front = -1; private raw: Float32Array | null = null; deep = 0;
  /** x0..y1 = the part of the table it covers; res = points for one square; tilt = how much the table is foreshortened */
  constructor(public x0: number, public y0: number, x1: number, y1: number, public res: number, public tilt: number, colour: string) { this.w = Math.ceil((x1 - x0) * res); this.h = Math.ceil((y1 - y0) * res * tilt); this.c.width = this.w; this.c.height = this.h; this.g = this.c.getContext('2d')!; this.H = new Float32Array(this.w * this.h); this.bead = new Float32Array(this.w * this.h); this.im = this.g.createImageData(this.w, this.h); const v = parseInt(colour.slice(1), 16); this.rgb = [v >> 16, (v >> 8) & 255, v & 255]; }
  /** lays down a piece of the line */
  lay(P: [number, number, number][]) { if (!P.length) return; const { w, h, res, tilt } = this; let a = w, b = 0, c = h, d = 0; for (const [x, y, r] of P) { const X = (x - this.x0) * res, Y = (y - this.y0) * res * tilt, R = r * res, i0 = Math.max(0, Math.floor(X - R)), i1 = Math.min(w - 1, Math.ceil(X + R)), j0 = Math.max(0, Math.floor(Y - R)), j1 = Math.min(h - 1, Math.ceil(Y + R)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const q = 1 - ((i - X) ** 2 + ((j - Y) / (0.5 + tilt / 2)) ** 2) / (R * R); if (q > 0) { const v = r * 1.05 * Math.sqrt(q), k = j * w + i; if (v > this.bead[k]!) this.bead[k] = this.H[k] = v; } } a = Math.min(a, i0); b = Math.max(b, i1); c = Math.min(c, j0); d = Math.max(d, j1); } this.paint(a - 4, c - 4, b + 4, d + 4); }
  /** the ring is closed: from now on the middle fills up */
  start(rim: Poly) { const { w, h, res, tilt } = this; this.fill = new Float32Array(w * h); const P = even(rim, 0.09); /* every second point is enough, the rest lies in between */ for (let j = 0; j < h; j += 2) for (let i = 0; i < w; i += 2) { const v = inside(P, i / res + this.x0, j / res / tilt + this.y0); this.deep = Math.max(this.deep, v); this.fill[j * w + i] = v; } const F = this.fill; for (let j = 0; j < h; j += 2) for (let i = 1; i < w; i += 2) F[j * w + i] = i + 1 < w ? (F[j * w + i - 1]! + F[j * w + i + 1]!) / 2 : F[j * w + i - 1]!; for (let j = 1; j < h; j += 2) for (let i = 0; i < w; i++) F[j * w + i] = j + 1 < h ? (F[(j - 1) * w + i]! + F[(j + 1) * w + i]!) / 2 : F[(j - 1) * w + i]!; this.front = 0; /* and the line itself loses its little steps */ const B = this.bead, T = new Float32Array(w * h), s = Math.max(1, Math.round(res * 0.03)); for (let r = 0; r < 2; r++) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = j * w + i; T[k] = i < s || i >= w - s ? 0 : (B[k - s]! + 2 * B[k]! + B[k + s]!) / 4; } for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = j * w + i; B[k] = j < s || j >= h - s ? 0 : (T[k - s * w]! + 2 * T[k]! + T[k + s * w]!) / 4; } } this.raw = this.H.slice(); }
  /** t = 0..1: the icing runs in from the ring and settles to one smooth, shiny face */
  flow(t: number) { const F = this.fill!, { w, h, H, bead } = this, f = ease(t * 1.25) * (this.deep + 0.14), sink = ease((t - 0.35) / 0.65); this.front = t * 2; for (let k = 0; k < w * h; k++) { const v = F[k]!, a = this.raw![k]!, b = (a + (bead[k]! - a) * Math.min(1, t * 2)) * (1 - 0.30 * sink); if (v <= -0.05 && !b) continue; const face = v > -0.03 && v < f ? 0.082 * ease((v + 0.03) / 0.10) * ease((f - v) / 0.12) : 0, e = Math.max(0, 0.05 - Math.abs(face - b)) / 0.05; H[k] = Math.max(face, b) + (face > 0 && b > 0 ? e * e * 0.0125 : 0); } this.paint(0, 0, w, h); }
  /** places all over the icing */
  face() { const o: number[][] = [], d = 0.12; for (let y = this.y0; y < this.y0 + this.h / this.res / this.tilt; y += d) for (let x = this.x0; x < this.x0 + this.w / this.res; x += d) if (this.on(x, y)) o.push([x, y]); return o; }
  /** is there icing at this place? */
  on(x: number, y: number) { const i = Math.round((x - this.x0) * this.res), j = Math.round((y - this.y0) * this.res * this.tilt); return i >= 0 && j >= 0 && i < this.w && j < this.h && this.H[j * this.w + i]! > 0.03; }
  private paint(a: number, c: number, b: number, d: number) {
    const { w, h, H, res, rgb } = this, D = this.im.data; a = Math.max(0, a); c = Math.max(0, c); b = Math.min(w, b); d = Math.min(h, d); if (b <= a || d <= c) return; const s = Math.max(1, Math.round(res * 0.022)), [R, V, B] = rgb as [number, number, number], lo = Math.round(res * 0.045), cut = this.raw ? 0.016 * Math.min(1, this.front) : 0;
    for (let j = c; j < d; j++) for (let i = a; i < b; i++) {
      const k = j * w + i, o = k * 4, v = H[k]! - cut; if (v <= 0) { /* its shadow on the cookie, softer further away */ let q = 0; for (let e = 1; e <= 4; e++) { const z = Math.round((lo * e) / 3); if (i >= z && j >= z) q += Math.min(1, H[k - z * w - z]! / 0.05); } D[o] = 96; D[o + 1] = 40; D[o + 2] = 10; D[o + 3] = q * 30; continue; }
      const l = i >= s ? H[k - s]! : 0, r = i < w - s ? H[k + s]! : 0, u = j >= s ? H[k - s * w]! : 0, n = j < h - s ? H[k + s * w]! : 0, nx = ((l - r) / (2 * s)) * res, ny = ((u - n) / (2 * s)) * res, m = 1 / Math.sqrt(nx * nx + ny * ny + 1), dif = (-0.50 * nx - 0.56 * ny + 0.66) * m, hal = Math.max(0, (-0.28 * nx - 0.31 * ny + 0.908) * m), h2 = hal * hal, h8 = h2 * h2 * h2 * h2, h32 = h8 * h8 * h8 * h8, sp = h32 * h32 * h32, tilted = 1 - m, spec = 255 * (sp * 0.85 * Math.min(1, tilted * 14) + h8 * 0.05), sh = 0.60 + 0.52 * Math.max(0, dif) + 0.10 * Math.min(1, v / 0.08);
      D[o] = R * sh + spec; D[o + 1] = V * sh + spec; D[o + 2] = B * sh + spec; D[o + 3] = 255 * Math.min(1, v / 0.016);
    } this.g.putImageData(this.im, 0, 0, a, c, b - a, d - c);
  }
}
/** places spread evenly over the icing, a little inside its edge: every one of them wants a sprinkle */
export function wants(face: number[][], on: Dist): number[][] { const o: number[][] = []; for (const p of face) { const [x, y] = p as [number, number]; if (![[0.07, 0], [-0.07, 0], [0, 0.07], [0, -0.07]].every(([a, b]) => on(x + a!, y + b!) > 0)) continue; if (o.every((q) => Math.hypot(q[0]! - x, q[1]! - y) > 0.28)) o.push(p); } return o; }
const NEAR = 0.25; export const had = (p: number[], hits: number[][]) => hits.some((h) => Math.hypot(h[0]! - p[0]!, h[1]! - p[1]!) < NEAR);
/** where the next sprinkle falls when the tin is over x,y: always on the icing, and only where there is still room, so nothing is wasted; null = the tin is beside it, or enough lies here */
export function drop(x: number, y: number, hits: number[][], on: Dist, rnd = Math.random, want: number[][] = []): [number, number] | null { /* a place that still has none comes first */ for (const p of want) if (Math.hypot(p[0]! - x, p[1]! - y) < 0.36 && !had(p, hits)) return [p[0]! + (rnd() - 0.5) * 0.1, p[1]! + (rnd() - 0.5) * 0.1]; let b: [number, number] | null = null, m = 0.15; for (let i = 0; i < 12; i++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 0.36, u = x + Math.cos(a) * r, v = y + Math.sin(a) * r; if (on(u, v) <= 0 || on(u + 0.06, v) <= 0 || on(u - 0.06, v) <= 0 || on(u, v + 0.06) <= 0 || on(u, v - 0.06) <= 0) continue; let d = 0.3; for (const h of hits) d = Math.min(d, Math.hypot(h[0]! - u, h[1]! - v)); if (d > m) { m = d; b = [u, v]; } } return b; }
/** how good the sprinkles are: the share of the places that got one */
export const strewn = (hits: number[][], want: number[][]) => (want.length ? want.filter((p) => had(p, hits)).length / want.length : 1);
