// Icing by hand: a marked area on the cookie, the icing that is squeezed into it freely, how well it was filled, and the picture of it.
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

/** the outlines of the places where a field is above 0 */
export const outline = (f: Dist): Poly[] => { const F = new Float32Array(G * G); for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) F[j * G + i] = f(i * S - HALF, j * S - HALF); return loops(F, 0).filter((P) => polyArea(P) > 0.01); };
/** the area for the icing: positive inside it (squares to its edge), a hand's breadth away from the edge of the cookie; null on a crumb */
export function area(d: Dist): Dist | null { const T = track(d); if (!T) return null; const F = new Float32Array(G * G); for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) F[j * G + i] = inside(T, i * S - HALF, j * S - HALF) + 0.05; return (x, y) => { const a = (x + HALF) / S, b = (y + HALF) / S, i = Math.floor(a), j = Math.floor(b); if (i < 0 || j < 0 || i >= G - 1 || j >= G - 1) return -1; const o = j * G + i, u = a - i, v = b - j; return (F[o]! * (1 - u) + F[o + 1]! * u) * (1 - v) + (F[o + G]! * (1 - u) + F[o + G + 1]! * u) * v; }; }
const CELL = 0.05;
/** places all over an area, and how deep it is */
export function cells(f: Dist, step = CELL) { const p: number[][] = []; let deep = 0, sum = 0; for (let y = -HALF; y < HALF; y += step) for (let x = -HALF; x < HALF; x += step) { const v = f(x, y); if (v > 0) { p.push([x, y]); deep = Math.max(deep, v); sum += v; } } return { p, deep, mean: sum / Math.max(1, p.length) }; }
/** Icing that runs out of the bag as long as it is held: slow = thick, fast = thin, held still = a puddle that grows. It lies where the hand is, also beside the area. */
export class Fill {
  pts: number[][]; got: Uint8Array; private n = 0; private spots = new Set<number>(); /** size of the area, thickness of a normal line, what is in the bag (squares it can cover, once) */ size: number; brush: number; all: number; left: number; r: number; pace = 0; private last: [number, number] | null = null;
  constructor(public zone: Dist) { const c = cells(zone); this.pts = c.p; this.got = new Uint8Array(c.p.length); this.size = c.p.length * CELL * CELL; this.brush = /* thin arms want a thin line */ clamp(Math.min(c.deep * 0.56, c.mean * 1.12), 0.13, 0.205); this.r = this.brush * 0.6; this.all = this.left = 0.18 + this.size * 1.14 + /* narrow places need more strokes */ 1.52 * this.brush * outline(zone).reduce((n, l) => n + l.reduce((m, p, i) => m + (i ? Math.hypot(p[0]! - l[i - 1]![0]!, p[1]! - l[i - 1]![1]!) : 0), 0), 0); }
  get part() { return this.n / Math.max(1, this.pts.length); }
  /** icing beside the area, compared with the area */ get spill() { return (this.spots.size * CELL * CELL) / Math.max(0.1, this.size); }
  get done() { return this.part >= 0.975 || this.left <= 0; }
  lift() { this.last = null; this.r = this.brush * 0.6; this.pace = 0; }
  /** the nozzle is at x,y for dt seconds; gives the new icing: x, y, half width */
  run(x: number, y: number, dt: number): [number, number, number][] {
    if (this.left <= 0) return []; const a = this.last ?? [x, y], l = Math.hypot(x - a[0], y - a[1]), k = Math.max(1, Math.ceil(l / 0.05)), o: [number, number, number][] = []; this.pace += (l / Math.max(1e-3, dt) - this.pace) * Math.min(1, dt * 12);
    const b = this.brush, want = b * clamp(1.62 - this.pace * 0.21, 0.62, 1.62); for (let i = 1; i <= k; i++) { /* it swells slowly and gets thin at once */ const t = i / k; this.r += (want - this.r) * Math.min(1, want > this.r ? (dt / k) * 2.6 : (l / k) * 5 + (dt / k) * 6); this.left -= (2 * this.r * l) / k + (0.16 * dt) / k; this.put(a[0] + (x - a[0]) * t, a[1] + (y - a[1]) * t, this.r); o.push([a[0] + (x - a[0]) * t, a[1] + (y - a[1]) * t, this.r]); } this.last = [x, y]; return o;
  }
  private put(x: number, y: number, r: number) { const q = (r + 0.02) ** 2; this.pts.forEach((p, i) => { if (!this.got[i] && (p[0]! - x) ** 2 + (p[1]! - y) ** 2 < q) { this.got[i] = 1; this.n++; } }); /* a little over the line does not matter */ const m = Math.ceil(r / CELL), X = Math.round(x / CELL), Y = Math.round(y / CELL); for (let j = -m; j <= m; j++) for (let i = -m; i <= m; i++) { const u = (X + i) * CELL, v = (Y + j) * CELL; if ((u - x) ** 2 + (v - y) ** 2 < r * r && this.zone(u, v) < -0.09) this.spots.add((Y + j + 200) * 1000 + X + i + 200); } }
  /** 0 to 1: how much of the area is filled, less what went over its edge */
  score() { return clamp(Math.min(1, this.part / 0.97) - 1.25 * Math.max(0, this.spill - 0.04)); }
}

/** the area for the sprinkles on every shape, a part of the icing; hw, hh = half its size, u, v = from -1 to 1 across it */
const PART: Record<string, (x: number, y: number, u: number, v: number, z: number, hw: number, hh: number) => number> = {
  heart: (_x, _y, _u, _v, z) => z - 0.15, star: (x, y, _u, _v, _z, hw) => hw * 0.56 - Math.hypot(x, y), moon: (_x, _y, _u, v, _z, _w, hh) => (v + 0.15) * hh, candy: (_x, _y, u, _v, _z, hw) => (0.5 - Math.abs(u)) * hw,
  tree: (_x, _y, u, v, _z, _w, hh) => 0.17 - Math.min(Math.abs(v - 0.66 - 0.1 * u), Math.abs(v + 0.12 - 0.1 * u)) * hh, carrot: (_x, _y, _u, v, _z, _w, hh) => (0.12 - v) * hh, crown: (_x, _y, _u, v, _z, _w, hh) => (v - 0.02) * hh, flower: (x, y, _u, _v, _z, hw) => Math.hypot(x, y) - 0.46 * hw, cloud: (_x, _y, _u, v, _z, _w, hh) => v * hh, apple: (_x, _y, _u, v, _z, _w, hh) => (v - 0.1) * hh, fish: (_x, _y, u, _v, _z, hw) => (u + 0.1) * hw, bear: (_x, _y, _u, v, _z, _w, hh) => (-0.22 - v) * hh, fly: (_x, _y, u, _v, _z, hw) => (Math.abs(u) - 0.4) * hw,
  man: (x, y, _u, _v, _z, hw, hh) => 0.46 * hw - Math.hypot(x, (y - 0.02 * hh) * 0.7),
};
export function part(k: string, zone: Dist): Dist { const { p } = cells(zone, 0.1); if (!p.length) return zone; const X = p.map((q) => q[0]!), Y = p.map((q) => q[1]!), a = Math.min(...X), b = Math.max(...X), c = Math.min(...Y), e = Math.max(...Y), cx = (a + b) / 2, cy = (c + e) / 2, hw = Math.max(0.1, (b - a) / 2), hh = Math.max(0.1, (e - c) / 2), g = PART[k]; if (!g) return zone; const f: Dist = (x, y) => { const z = zone(x, y); return Math.min(z, g(x - cx, y - cy, (x - cx) / hw, (y - cy) / hh, z, hw, hh)); }; /* a cookie with a missing piece may have lost that part */ return cells(f, 0.1).p.length < 12 ? zone : f; }
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) * 1.15;
/** Sprinkles that run out of the tin as long as it is held; they fall where they fall. */
export class Sow {
  want: number[][]; private got: Uint8Array; private n = 0; thrown = 0; stray = 0; all: number; private acc = 0;
  constructor(public zone: Dist) { this.want = cells(zone, 0.14).p; this.got = new Uint8Array(this.want.length); this.all = Math.round(8 + this.want.length * 1.6); }
  get left() { return this.all - this.thrown; } get part() { return this.n / Math.max(1, this.want.length); } get done() { return this.part >= 0.95 || this.left <= 0; }
  has(i: number) { return this.got[i] === 1; }
  /** the tin is over x,y for dt seconds; gives the sprinkles that begin to fall */
  run(x: number, y: number, dt: number): [number, number][] { const o: [number, number][] = []; this.acc += dt * 19; while (this.acc >= 1 && !this.done) { this.acc--; this.thrown++; const a = x + gauss() * 0.16, b = y + gauss() * 0.16; o.push([a, b]); if (this.zone(a, b) < -0.09) this.stray++; this.want.forEach((p, i) => { if (!this.got[i] && Math.hypot(p[0]! - a, p[1]! - b) < 0.135) { this.got[i] = 1; this.n++; } }); } return o; }
  /** 0 to 1: how much of the area has got some, less what fell beside it */
  score() { return clamp(Math.min(1, this.part / 0.94) - 0.9 * Math.max(0, this.stray / Math.max(1, this.thrown) - 0.06)); }
}

/** the icing as a height field, lit from the upper left like everything else */
export class Glaze {
  c = document.createElement('canvas'); w: number; h: number; private H: Float32Array; private im: ImageData; private g: CanvasRenderingContext2D; private rgb: number[]; private raw: Float32Array | null = null; private flat: Float32Array | null = null;
  /** x0..y1 = the part of the table it covers; res = points for one square; tilt = how much the table is foreshortened */
  constructor(public x0: number, public y0: number, x1: number, y1: number, public res: number, public tilt: number, colour: string) { this.w = Math.ceil((x1 - x0) * res); this.h = Math.ceil((y1 - y0) * res * tilt); this.c.width = this.w; this.c.height = this.h; this.g = this.c.getContext('2d')!; this.H = new Float32Array(this.w * this.h); this.im = this.g.createImageData(this.w, this.h); const v = parseInt(colour.slice(1), 16); this.rgb = [v >> 16, (v >> 8) & 255, v & 255]; }
  /** lays down a piece of icing: round at the edge, flat in the middle with a soft back where the nozzle went */
  lay(P: [number, number, number][]) { if (!P.length) return; const { w, h, res, tilt } = this; let a = w, b = 0, c = h, d = 0; for (const [x, y, r] of P) { const X = (x - this.x0) * res, Y = (y - this.y0) * res * tilt, R = r * res, i0 = Math.max(0, Math.floor(X - R)), i1 = Math.min(w - 1, Math.ceil(X + R)), j0 = Math.max(0, Math.floor(Y - R)), j1 = Math.min(h - 1, Math.ceil(Y + R)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const q = Math.sqrt((i - X) ** 2 + ((j - Y) / (0.5 + tilt / 2)) ** 2) / R; if (q < 1) { const e = Math.min(1, ((1 - q) * r) / 0.11), v = 0.078 * Math.sqrt(1 - (1 - e) ** 2) + 0.03 * (1 - q * q), k = j * w + i; if (v > this.H[k]!) this.H[k] = v; } } a = Math.min(a, i0); b = Math.max(b, i1); c = Math.min(c, j0); d = Math.max(d, j1); } this.paint(a - 4, c - 4, b + 4, d + 4); }
  /** another colour, before anything is on the cookie */ tint(colour: string) { const v = parseInt(colour.slice(1), 16); this.rgb = [v >> 16, (v >> 8) & 255, v & 255]; }
  /** t = 0..1: the icing runs together to one smooth, shiny face; narrow gaps close */
  settle(t: number) { const { w, h, H } = this; if (!this.raw) { this.raw = H.slice(); let A = H.slice(), B = new Float32Array(w * h); const s = Math.max(1, Math.round(this.res * 0.05)); for (let n = 0; n < 3; n++) { for (const m of [1, w]) { const q = s * m; for (let k = 0; k < w * h; k++) B[k] = k < q || k >= w * h - q ? 0 : (A[k - q]! + A[k]! + A[k + q]!) / 3; [A, B] = [B, A]; } } this.flat = A.map((v) => 0.088 * ease((v - 0.022) / 0.045)); } const e = ease(t), R = this.raw, S_ = this.flat!; for (let k = 0; k < w * h; k++) H[k] = R[k]! + (S_[k]! - R[k]!) * e; this.paint(0, 0, w, h); }
  private paint(a: number, c: number, b: number, d: number) {
    const { w, h, H, res, rgb } = this, D = this.im.data; a = Math.max(0, a); c = Math.max(0, c); b = Math.min(w, b); d = Math.min(h, d); if (b <= a || d <= c) return; const s = Math.max(1, Math.round(res * 0.022)), [R, V, B] = rgb as [number, number, number], lo = Math.round(res * 0.045);
    for (let j = c; j < d; j++) for (let i = a; i < b; i++) {
      const k = j * w + i, o = k * 4, v = H[k]!; if (v <= 0) { /* its shadow on the cookie, softer further away */ let q = 0; for (let e = 1; e <= 4; e++) { const z = Math.round((lo * e) / 3); if (i >= z && j >= z) q += Math.min(1, H[k - z * w - z]! / 0.05); } D[o] = 96; D[o + 1] = 40; D[o + 2] = 10; D[o + 3] = q * 30; continue; }
      const l = i >= s ? H[k - s]! : 0, r = i < w - s ? H[k + s]! : 0, u = j >= s ? H[k - s * w]! : 0, n = j < h - s ? H[k + s * w]! : 0, nx = ((l - r) / (2 * s)) * res, ny = ((u - n) / (2 * s)) * res, m = 1 / Math.sqrt(nx * nx + ny * ny + 1), dif = (-0.50 * nx - 0.56 * ny + 0.66) * m, hal = Math.max(0, (-0.28 * nx - 0.31 * ny + 0.908) * m), h2 = hal * hal, h8 = h2 * h2 * h2 * h2, h32 = h8 * h8 * h8 * h8, sp = h32 * h32 * h32, tilted = 1 - m, spec = 255 * (sp * 0.85 * Math.min(1, tilted * 14) + h8 * 0.05), sh = 0.60 + 0.52 * Math.max(0, dif) + 0.10 * Math.min(1, v / 0.08);
      D[o] = R * sh + spec; D[o + 1] = V * sh + spec; D[o + 2] = B * sh + spec; D[o + 3] = 255 * Math.min(1, v / 0.016);
    } this.g.putImageData(this.im, 0, 0, a, c, b - a, d - c);
  }
}
