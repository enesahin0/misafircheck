// Dough without squares: any outline, cut anywhere, and a pin that only opens what it really rolls over. Plain numbers, no drawing.
/** the grid the dough is kept on: N x N points over SPAN x SPAN squares */
export const N = 184, SPAN = 9.4, STEP = SPAN / (N - 1);
export const at = (i: number) => (i / (N - 1) - 0.5) * SPAN;
export type Poly = number[][];
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** distance to the outline, positive inside */
export function inside(P: Poly, x: number, y: number) {
  let d = 1e9, c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const [ax, ay] = P[i] as [number, number], [bx, by] = P[j] as [number, number], ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay, t = clamp((wx * ex + wy * ey) / (ex * ex + ey * ey || 1)), qx = wx - ex * t, qy = wy - ey * t; d = Math.min(d, qx * qx + qy * qy); if (ay > y !== by > y && x < (ex * (y - ay)) / (by - ay) + ax) c = !c;
  } return c ? Math.sqrt(d) : -Math.sqrt(d);
}
export const polyArea = (P: Poly) => Math.abs(P.reduce((s, [x, y], i) => { const [u, v] = P[(i + 1) % P.length]!; return s + x! * v! - u! * y!; }, 0)) / 2;
/** a rolled sheet of `area` squares: a soft, slightly uneven rounded shape, a bit wider than high */
export function sheet(area: number, seed: number, wide = 1.12): Poly {
  const P: Poly = []; for (let i = 0; i < 96; i++) { const a = (i / 96) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), p = 3.1, r = 1 / (Math.abs(c / wide) ** p + Math.abs(s * wide) ** p) ** (1 / p), k = r * (1 + 0.018 * Math.sin(3 * a + seed) + 0.012 * Math.sin(5 * a + seed * 2.7)); P.push([c * k, s * k]); }
  const z = Math.sqrt(area / polyArea(P)); return P.map(([x, y]) => [x! * z, y! * z]);
}
export function field(P: Poly) { const D = new Float32Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) D[j * N + i] = inside(P, at(i), at(j)); return D; }
export function sample(D: Float32Array, x: number, y: number) { const u = x / STEP + (N - 1) / 2, v = y / STEP + (N - 1) / 2, i = Math.floor(u), j = Math.floor(v); if (i < 0 || j < 0 || i >= N - 1 || j >= N - 1) return -2; const q = j * N + i, fx = u - i, fy = v - j; return lerp(lerp(D[q]!, D[q + 1]!, fx), lerp(D[q + N]!, D[q + N + 1]!, fx), fy); }
export const areaOf = (D: Float32Array) => { let n = 0; for (const v of D) if (v > 0) n++; return n * STEP * STEP; };
/** the dough that is left when a cutter is pressed down with its middle at x,y; the metal takes a thin line around it */
export function cutOut(D: Float32Array, P: Poly, x: number, y: number, wall = 0.03) { const o = D.slice(); for (let j = 0; j < N; j++) { const v = at(j) - y; if (Math.abs(v) > 3.2) continue; for (let i = 0; i < N; i++) { const u = at(i) - x; if (Math.abs(u) > 3.2) continue; const d = -inside(P, u, v) - wall, k = j * N + i; if (d < o[k]!) o[k] = d; } } return o; }
const DOTS = new WeakMap<Poly, number[][]>();
/** points spread evenly over a cutter */
const dots = (P: Poly, s = 0.09) => { let o = DOTS.get(P); if (!o) { o = []; for (let y = -1.7; y <= 1.7; y += s) for (let x = -1.7; x <= 1.7; x += s) if (inside(P, x, y) > 0.015) o.push([x, y]); DOTS.set(P, o); } return o; };
/** how much of the cutter is over dough, 0 to 1 */
export function fill(D: Float32Array, P: Poly, x: number, y: number) { const o = dots(P); let n = 0; for (const [a, b] of o) if (sample(D, x + a!, y + b!) > -0.015) n++; return n / o.length; }
/** the best place left for a cutter; of equally full ones the one nearest to an edge, so the rest stays in one piece */
export function best(D: Float32Array, P: Poly, step = 0.16) { let b = { x: 0, y: 0, f: 0, s: -9 }; const R = SPAN / 2 - 1.2, go = (x: number, y: number) => { const f = fill(D, P, x, y); if (f + 0.02 < b.f) return; const s = f * 10 - Math.max(0, sample(D, x, y)) * 0.25 + Math.hypot(x, y) * 0.02; if (s > b.s) b = { x, y, f, s }; }; for (let y = -R; y <= R; y += step) for (let x = -R; x <= R; x += step) if (sample(D, x, y) > 0.2) go(x, y); const { x, y } = b; for (let v = -0.12; v <= 0.121; v += 0.04) for (let u = -0.12; u <= 0.121; u += 0.04) go(x + u, y + v); return b; }

export type Word = 'perfect' | 'good' | 'bad';
/** how a cut is called: a full cookie, a small nick, or a real bite missing */
export const wordOf = (f: number): Word => (f >= 0.965 ? 'perfect' : f >= 0.86 ? 'good' : 'bad');
/** the same for rolling out: as few pulls as the pin allows, one or two more, or many */
export const rollWord = (n: number, ideal: number): Word => (n <= ideal ? 'perfect' : n <= ideal + 2 ? 'good' : 'bad');

// ---------- rolling out ----------
/** the pins, from the first small one to the big one: length in squares, how much one pull presses, and the pulls a careful player needs */
export const PINS = [{ long: 1.6, heft: 0.5, ideal: 5 }, { long: 3.2, heft: 0.7, ideal: 2 }, { long: 5.2, heft: 1, ideal: 1 }] as const;
const M = 45, BINS = 72, REACH = 0.42, DONE = 0.93;
/** The lump on its way to the sheet. Every spot of the final sheet knows how flat it is; one pull presses it by `heft` at most, and a spot that is flat gains nothing from more pulls.
 *  The outline grows only in the directions where the dough under the pin was still thick. */
export class Spread {
  flat = new Float32Array(M * M); private was = this.flat.slice(); private on: number[] = []; size: number; s = new Float32Array(BINS).fill(1); closing = false; done = 0;
  /** `D` = the finished sheet, `from` = how small the lump starts (1 = as big as the sheet) */
  constructor(public D: Float32Array, public from: number) { let m = 0; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (D[j * N + i]! > 0) m = Math.max(m, Math.abs(at(i)), Math.abs(at(j))); this.size = m + 0.1; for (let q = 0; q < M * M; q++) if (sample(D, this.u(q % M), this.u((q / M) | 0)) > -0.05) this.on.push(q); this.grow(); }
  private u(i: number) { return (i / (M - 1) - 0.5) * 2 * this.size; }
  /** how far the outline has come in the direction of x,y */
  scale(x: number, y: number) { const a = (Math.atan2(y, x) / (Math.PI * 2) + 1) * BINS, i = Math.floor(a), f = a - i; return lerp(this.s[i % BINS]!, this.s[(i + 1) % BINS]!, f); }
  /** how flat the finished sheet is at one of its own points */
  flatAt(x: number, y: number) { const u = clamp((x / this.size / 2 + 0.5) * (M - 1), 0, M - 1.001), v = clamp((y / this.size / 2 + 0.5) * (M - 1), 0, M - 1.001), i = u | 0, j = v | 0, q = j * M + i, A = this.flat, fx = u - i, fy = v - j; return lerp(lerp(A[q]!, A[q + 1]!, fx), lerp(A[q + M]!, A[q + M + 1]!, fx), fy); }
  /** the pin is put down for a new pull */
  lift() { this.was = this.flat.slice(); }
  /** the pin rolls from one point to another; its axis stands across the way */
  roll(x0: number, y0: number, x1: number, y1: number, long: number, heft = 1) {
    const L = Math.hypot(x1 - x0, y1 - y0); if (L < 1e-5) return; const dx = (x1 - x0) / L, dy = (y1 - y0) / L;
    for (const q of this.on) { const top = Math.min(1, this.was[q]! + heft); if (this.flat[q]! >= top) continue; const u = this.u(q % M), v = this.u((q / M) | 0), s = this.scale(u, v), rx = u * s - x0, ry = v * s - y0, z = rx * dx + ry * dy, w = Math.abs(rx * -dy + ry * dx), side = clamp((long / 2 + 0.06 - w) / 0.16); if (side <= 0) continue; const o = Math.min(L, z + REACH) - Math.max(0, z - REACH); if (o > 0) this.flat[q] = Math.min(top, this.flat[q]! + (o / (2 * REACH)) * 1.35 * side); }
    this.grow();
  }
  private grow() {
    const a = new Float32Array(BINS), n = new Float32Array(BINS); let sum = 0; for (const q of this.on) { const u = this.u(q % M), v = this.u((q / M) | 0), f = this.flat[q]!, r = Math.hypot(u, v), b = Math.floor((Math.atan2(v, u) / (Math.PI * 2) + 1) * BINS) % BINS; sum += f; a[b]! += f * r; n[b]! += r; }
    for (let b = 0; b < BINS; b++) { let x = 0, y = 0; for (let k = -7; k <= 7; k++) { const i = (b + k + BINS) % BINS, w = Math.exp(-(k * k) / 14); x += a[i]! * w; y += n[i]! * w; } this.s[b] = lerp(this.from, 1, y ? x / y : 1); }
    this.done = sum / this.on.length; if (this.done >= DONE) this.closing = true;
  }
  /** once nearly all is flat, the last rims settle by themselves; true when the sheet is finished */
  settle(dt: number) { if (!this.closing) return false; let low = 1; for (const q of this.on) low = Math.min(low, (this.flat[q] = Math.min(1, this.flat[q]! + dt * 4))); this.grow(); return low >= 1; }
}
