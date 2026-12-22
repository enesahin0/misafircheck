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
export const PINS = [{ long: 2.4, heft: 0.5, ideal: 5 }, { long: 3.6, heft: 1, ideal: 2 }, { long: 6, heft: 1, ideal: 1 }] as const;
const M = 61, BINS = 72, REACH = 0.42, DONE = 0.93;
/** The lump on its way to the sheet. Every spot of the final sheet knows how flat it is; one pull presses it by `heft` at most, and a spot that is flat gains nothing from more pulls.
 *  The outline grows only in the directions where the dough under the pin was still thick. */
export class Spread {
  flat = new Float32Array(M * M); private was = this.flat.slice(); private on: number[] = []; size: number; s = new Float32Array(BINS).fill(1); closing = false; done = 0;
  /** `D` = the finished sheet, `from` = how small the lump starts (1 = as big as the sheet) */
  constructor(public D: Float32Array, public from: number) { let m = 0; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (D[j * N + i]! > 0) m = Math.max(m, Math.abs(at(i)), Math.abs(at(j))); this.size = m + 0.1; for (let q = 0; q < M * M; q++) if (sample(D, this.u(q % M), this.u((q / M) | 0)) > -0.05) { this.on.push(q); this.has[q] = 1; } this.grow(); }
  private u(i: number) { return (i / (M - 1) - 0.5) * 2 * this.size; }
  /** how far the outline has come in the direction of x,y */
  scale(x: number, y: number) { const a = (Math.atan2(y, x) / (Math.PI * 2) + 1) * BINS, i = Math.floor(a), f = a - i; return lerp(this.s[i % BINS]!, this.s[(i + 1) % BINS]!, f); }
  /** the same as `flat` without hard steps, so the edge the pin leaves is a round slope */
  soft = new Float32Array(M * M);
  smooth() { const A = this.flat, t = new Float32Array(M * M), w = new Float32Array(M * M), K = 9, g = Array.from({ length: 2 * K + 1 }, (_, i) => Math.exp(-((i - K) ** 2) / 26)); const has = this.has; for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) { let a = 0, n = 0; for (let k = -K; k <= K; k++) { const x = i + k; if (x < 0 || x >= M) continue; const q = j * M + x, c = g[k + K]! * has[q]!; a += A[q]! * c; n += c; } t[j * M + i] = a; w[j * M + i] = n; } for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) { let a = 0, n = 0; for (let k = -K; k <= K; k++) { const y = j + k; if (y < 0 || y >= M) continue; const q = y * M + i, c = g[k + K]!; a += t[q]! * c; n += w[q]! * c; } this.soft[j * M + i] = n > 1e-4 ? a / n : 0; } }
  private has = new Float32Array(M * M);
  /** how flat the finished sheet is at one of its own points */
  flatAt(x: number, y: number) { const u = clamp((x / this.size / 2 + 0.5) * (M - 1), 0, M - 1.001), v = clamp((y / this.size / 2 + 0.5) * (M - 1), 0, M - 1.001), i = u | 0, j = v | 0, q = j * M + i, A = this.soft, fx = u - i, fy = v - j; return lerp(lerp(A[q]!, A[q + 1]!, fx), lerp(A[q + M]!, A[q + M + 1]!, fx), fy); }
  /** the pin is put down for a new pull */
  lift() { this.was = this.flat.slice(); }
  /** the pin always lies from left to right: it follows the finger anywhere, but only its way up and down presses the dough */
  roll(x0: number, y0: number, x1: number, y1: number, long: number, heft = 1) {
    const a = Math.min(y0, y1), b = Math.max(y0, y1), mx = (x0 + x1) / 2; if (b - a < 1e-5) return;
    for (const q of this.on) { const top = Math.min(1, this.was[q]! + heft); if (this.flat[q]! >= top) continue; const u = this.u(q % M), v = this.u((q / M) | 0), s = this.scale(u, v), y = v * s, side = clamp((long / 2 + 0.14 - Math.abs(u * s - mx)) / 0.28); if (side <= 0) continue; const o = Math.min(b, y + REACH) - Math.max(a, y - REACH); if (o > 0) this.flat[q] = Math.min(top, this.flat[q]! + (o / (2 * REACH)) * 1.35 * side); }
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

// ---------- what is left after cutting ----------
/** the outline a little rounder, as soft dough is, and without threads thinner than a finger could hold: only for the picture */
export function round(D: Float32Array, times = 2) {
  const o = D.slice(), t = new Float32Array(N * N), c = (v: number) => clamp(v, 0, N - 1), K = 3, m = new Float32Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let v = -9; for (let k = -K; k <= K; k++) v = Math.max(v, D[j * N + c(i + k)]!); t[j * N + i] = v; } for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let v = -9; for (let k = -K; k <= K; k++) v = Math.max(v, t[c(j + k) * N + i]!); m[j * N + i] = v; } for (let q = 0; q < N * N; q++) if (m[q]! < 0.1) o[q] = Math.min(o[q]!, m[q]! - 0.1);
  for (let p = 0; p < times; p++) { for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let v = 0; for (let k = -2; k <= 2; k++) v += o[j * N + c(i + k)]!; t[j * N + i] = v / 5; } for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let v = 0; for (let k = -2; k <= 2; k++) v += t[c(j + k) * N + i]!; o[j * N + i] = v / 5; } } return o; }
/** one loose piece: its own small grid of distances, where it lies and how much of it is still there (1 = all, 0 = in the lump) */
export type Piece = { i0: number; j0: number; w: number; h: number; D: Float32Array; x: number; y: number; dx: number; dy: number; s: number; area: number; held: boolean; eaten: boolean; hx: number; hy: number };
/** middles of the handfuls the dough is torn into: far from each other, each in the middle of its part */
function handfuls(D: Float32Array) {
  const pts: number[][] = []; for (let j = 0; j < N; j += 3) for (let i = 0; i < N; i += 3) if (D[j * N + i]! > 0) pts.push([at(i), at(j)]); if (!pts.length) return []; const k = Math.round(clamp((pts.length * 9 * STEP * STEP) / 2.6, 2, 6)), S = [pts.reduce((a, b) => (Math.hypot(b[0]!, b[1]!) > Math.hypot(a[0]!, a[1]!) ? b : a))], near = (p: number[]) => { let b = 0, m = 1e9; S.forEach((s, i) => { const d = Math.hypot(p[0]! - s[0]!, p[1]! - s[1]!); if (d < m) { m = d; b = i; } }); return [b, m] as const; };
  while (S.length < k) S.push(pts.reduce((a, b) => (near(b)[1] > near(a)[1] ? b : a))); for (let r = 0; r < 6; r++) { const c = S.map(() => [0, 0, 0]); for (const p of pts) { const q = c[near(p)[0]]!; q[0]! += p[0]!; q[1]! += p[1]!; q[2]!++; } c.forEach((q, i) => { if (q[2]) S[i] = [q[0]! / q[2]!, q[1]! / q[2]!]; }); } return S;
}
export function pieces(D: Float32Array): Piece[] {
  const S = handfuls(D), lab = new Int8Array(N * N).fill(-1), id = new Int32Array(N * N), out: Piece[] = []; let n = 0;
  for (let q = 0; q < N * N; q++) if (D[q]! > 0) { let m = 1e9; S.forEach((s, i) => { const d = Math.hypot(at(q % N) - s[0]!, at((q / N) | 0) - s[1]!); if (d < m) { m = d; lab[q] = i; } }); }
  for (let q0 = 0; q0 < N * N; q0++) {
    if (lab[q0]! < 0 || id[q0]) continue; n++; const st = [q0], all: number[] = []; id[q0] = n; let a = N, b = 0, c = N, d = 0; while (st.length) { const q = st.pop()!, i = q % N, j = (q / N) | 0; all.push(q); a = Math.min(a, i); b = Math.max(b, i); c = Math.min(c, j); d = Math.max(d, j); for (const k of [i ? q - 1 : -1, i < N - 1 ? q + 1 : -1, q - N, q + N]) if (k >= 0 && k < N * N && !id[k] && lab[k] === lab[q0]) { id[k] = n; st.push(k); } }
    if (all.length < 14) continue; const P = 8, i0 = Math.max(0, a - P), j0 = Math.max(0, c - P), w = Math.min(N - 1, b + P) - i0 + 1, h = Math.min(N - 1, d + P) - j0 + 1, on = new Uint8Array(w * h); let sx = 0, sy = 0; for (const q of all) { const i = q % N, j = (q / N) | 0; on[(j - j0) * w + i - i0] = 1; sx += at(i); sy += at(j); }
    // distance to the piece from outside, and to its edge (outline or tear) from inside
    const far = (goal: number) => { const V = Float32Array.from(on, (v) => (v === goal ? 0 : 99)); for (const g of [-1, 1]) for (let k0 = 0; k0 < w * h; k0++) { const k = g > 0 ? w * h - 1 - k0 : k0, i = k % w, j = (k / w) | 0; let v = V[k]!; for (const [x, y, e] of [[i + g, j, 1], [i, j + g, 1], [i + g, j + g, 1.414], [i - g, j + g, 1.414]] as const) if (x >= 0 && y >= 0 && x < w && y < h) v = Math.min(v, V[y * w + x]! + e); V[k] = v; } return V; }, O = far(1), I = far(0), V = new Float32Array(w * h), t = new Float32Array(w * h); for (let k = 0; k < w * h; k++) V[k] = on[k] ? Math.min(D[(j0 + ((k / w) | 0)) * N + i0 + (k % w)]!, (I[k]! - 0.5) * STEP) : (0.5 - O[k]!) * STEP;
    for (let r = 0; r < 2; r++) { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let v = 0; for (let k = -2; k <= 2; k++) v += V[y * w + clamp(x + k, 0, w - 1)]!; t[y * w + x] = v / 5; } for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let v = 0; for (let k = -2; k <= 2; k++) v += t[clamp(y + k, 0, h - 1) * w + x]!; V[y * w + x] = v / 5; } }
    out.push({ i0, j0, w, h, D: V, x: sx / all.length, y: sy / all.length, dx: 0, dy: 0, s: 1, area: all.length * STEP * STEP, held: false, eaten: false, hx: 0, hy: 0 });
  } return out;
}
/** distance to the edge of a loose piece at x,y on the table */
export function pieceAt(p: Piece, x: number, y: number) { const s = Math.max(p.s, 0.05), u = ((x - p.x - p.dx) / s + p.x) / STEP + (N - 1) / 2 - p.i0, v = ((y - p.y - p.dy) / s + p.y) / STEP + (N - 1) / 2 - p.j0, i = Math.floor(u), j = Math.floor(v); if (i < 0 || j < 0 || i >= p.w - 1 || j >= p.h - 1) { const a = Math.max(-u, u - p.w + 1, 0), b = Math.max(-v, v - p.h + 1, 0); return -(Math.hypot(a, b) + 6) * STEP * s; } const q = j * p.w + i, fx = u - i, fy = v - j, A = p.D; return lerp(lerp(A[q]!, A[q + 1]!, fx), lerp(A[q + p.w]!, A[q + p.w + 1]!, fx), fy) * s; }
/** The rest of the dough is brought together by hand: whatever the finger touches sticks to it and comes along, and in the middle it becomes one lump. */
export class Heap {
  P: Piece[]; f = 0; to = 0; t = 0; finger: { x: number; y: number } | null = null; private total: number;
  /** `R` = how big the lump is when everything is in it */
  constructor(public from: Float32Array, public R: number) { this.P = pieces(from); this.total = this.P.reduce((a, p) => a + p.area, 0) || 1; const m = [...this.P].sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y))[0]; if (m) this.eat(m); }
  get r() { return this.R * Math.cbrt(Math.max(0, this.f)); }
  get done() { return !this.P.length && this.f > 0.98; }
  private eat(p: Piece) { p.eaten = true; p.held = false; this.to += p.area / this.total; }
  private take(p: Piece, x: number, y: number) { p.held = true; p.hx = p.x + p.dx - x; p.hy = p.y + p.dy - y; }
  touch(x: number, y: number) { this.finger = { x, y }; let n = 0; for (const p of this.P) if (!p.held && !p.eaten && pieceAt(p, x, y) > -0.32) { this.take(p, x, y); n++; } return n; }
  up() { this.finger = null; for (const p of this.P) p.held = false; }
  /** returns how many pieces have just gone into the lump */
  step(dt: number) {
    this.t += dt; let n = 0; this.f += (this.to - this.f) * (1 - Math.exp(-10 * dt)); const F = this.finger, k = 1 - Math.exp(-20 * dt), e = 1 - Math.exp(-12 * dt);
    for (const p of this.P) {
      if (p.eaten) { p.dx += (-p.x - p.dx) * e; p.dy += (-p.y - p.dy) * e; p.s += (0 - p.s) * e; continue; }
      if (p.held && F) { p.hx *= 1 - Math.min(1, dt * 2.5); p.hy *= 1 - Math.min(1, dt * 2.5); p.dx += (F.x + p.hx - p.x - p.dx) * k; p.dy += (F.y + p.hy - p.y - p.dy) * k; const x = p.x + p.dx, y = p.y + p.dy; for (const o of this.P) if (!o.held && !o.eaten && pieceAt(o, x, y) > 0.02) this.take(o, F.x, F.y); }
      if (Math.hypot(p.x + p.dx, p.y + p.dy) < this.r + 0.42 && (p.held || p.dx || p.dy)) { this.eat(p); n++; }
    }
    if (this.to > 0.95) for (const p of this.P) if (!p.eaten) { this.eat(p); n++; } this.P = this.P.filter((p) => p.s > 0.07); return n;
  }
}
