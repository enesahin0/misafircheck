import { describe, expect, it } from 'vitest';
import O from '../hamur/src/outlines.json';
import { inside, type Poly } from '../hamur/src/free';
import { Piping, drop, iceWord, strewn, track, wants } from '../hamur/src/ice';

const P = O as unknown as Record<string, Poly>, KINDS = ['heart', 'star', 'moon', 'candy', 'tree', 'carrot', 'crown', 'man'], DT = 1 / 60;
const way = (k: string, d = (x: number, y: number) => inside(P[k]!, x, y)) => track(d)!;
/** a finger that goes along the line at `v` squares a second, `off(t)` beside it (t = seconds) */
const lead = (T: Poly, v = 2.5, off: (t: number) => number = () => 0, share = 1.1, p = new Piping(T)) => { const n = T.length, step = (v * DT) / 0.07; for (let s = 0, t = 0; s <= n * share && !p.done; s += step, t += DT) { const i = Math.floor(s) % n, a = T[i]!, b = T[(i + 1) % n]!, l = Math.hypot(b[0]! - a[0]!, b[1]! - a[1]!) || 1, o = off(t); p.run(a[0]! - ((b[1]! - a[1]!) / l) * o, a[1]! + ((b[0]! - a[0]!) / l) * o, DT); } return p; };
const beside = (p: Piping) => Math.max(...p.bead.map((b) => p.to(b[0], b[1]).d));

describe('icing by hand', () => {
  it('finds one closed way inside every shape', () => { for (const k of KINDS) { const T = way(k); expect(T.length).toBeGreaterThan(30); T.forEach((p, i) => { expect(inside(P[k]!, p[0]!, p[1]!)).toBeGreaterThan(0.05); const q = T[(i + 1) % T.length]!; expect(Math.hypot(p[0]! - q[0]!, p[1]! - q[1]!)).toBeLessThan(0.16); }); } });
  it('also finds it on a cookie with a missing side, and none on a crumb', () => { for (const k of KINDS) { const d = (x: number, y: number) => Math.min(inside(P[k]!, x, y), 0.25 - x), T = way(k, d); for (const p of T) expect(d(p[0]!, p[1]!)).toBeGreaterThan(0.04); } expect(track((x, y) => 0.2 - Math.hypot(x, y))).toBeNull(); });
  it('a careful finger is perfect, one a little beside the line is still good, a wild one is bad', () => { for (const k of KINDS) { const T = way(k), a = lead(T), b = lead(T, 2.5, (t) => 0.12 * Math.sin(t * 5), 2.6), c = lead(T, 2.5, (t) => 0.40 * Math.sin(t * 9), 3); expect(a.done, k).toBe(true); expect(iceWord(a.score()), k).toBe('perfect'); expect(b.done, k).toBe(true); expect(b.score(), k).toBeLessThan(a.score()); expect(b.score(), k).toBeGreaterThan(0.75); expect(iceWord(c.score()), k).toBe('bad'); } });
  it('whatever the finger does, the icing lies tidily on the line', () => {
    for (const k of KINDS) { const T = way(k); expect(beside(lead(T, 2.5, (t) => 0.40 * Math.sin(t * 9), 3)), k).toBeLessThan(0.12); const wild = new Piping(T); let x = -1.5, y = -1.5; for (let i = 0; i < 200 && !wild.done; i++) { const u = Math.sin(i * 0.21) * 1.5, v = i % 2 ? 1.5 : -1.5; for (let j = 1; j <= 24; j++) wild.run(x + ((u - x) * j) / 24, y + ((v - y) * j) / 24, DT); x = u; y = v; } if (wild.bead.length) { expect(beside(wild), k).toBeLessThan(0.12); expect(iceWord(wild.score()), k).toBe('bad'); } }
  });
  it('the line has no holes: every bit of icing touches the next one', () => { for (const k of KINDS) { const p = lead(way(k), 3); for (let i = 1; i < p.bead.length; i++) expect(Math.hypot(p.bead[i]![0] - p.bead[i - 1]![0], p.bead[i]![1] - p.bead[i - 1]![1]), k).toBeLessThan(0.16); } });
  it('is only closed when the nozzle has gone all the way round, in either direction', () => { for (const k of KINDS) { const T = way(k), half = lead(T, 2.5, undefined, 0.5); expect(half.done).toBe(false); expect(half.part).toBeLessThan(0.62); expect(lead([...T].reverse()).done).toBe(true); } });
  it('one stroke through the middle of the moon does not do both sides', () => { const T = way('moon'), n = T.length, p = new Piping(T); for (let i = 0; i < n / 2; i++) { const a = T[i]!, b = T[n - 1 - i]!; for (let z = 0; z < 3; z++) p.run((a[0]! + b[0]!) / 2, (a[1]! + b[1]!) / 2, DT); } expect(p.done).toBe(false); });
  it('haste makes the line thin and costs points', () => { const T = way('heart'), a = lead(T, 2.5), b = lead(T, 6.5, undefined, 1.6); expect(b.bead.at(-1)![2]).toBeLessThan(a.bead.at(-1)![2] - 0.02); expect(b.score()).toBeLessThan(a.score() - 0.1); });
  it('letting go and going on costs nothing, leaving the line a little', () => { const T = way('heart'), n = T.length, p = lead(T, 2.5, undefined, 0.5); p.lift(); const e = T[p.next(0, 0)]!; expect(p.to(e[0]!, e[1]!).i).toBe(p.next(0, 0)); for (let i = Math.floor(n * 0.45); i <= n + 3 && !p.done; i++) for (let z = 0; z < 2; z++) p.run(T[i % n]![0]!, T[i % n]![1]!, DT); expect(p.done).toBe(true); expect(p.breaks).toBe(0); expect(iceWord(p.score())).toBe('perfect'); const q = lead(T, 2.5, undefined, 0.4); q.run(4, 4, DT); expect(q.breaks).toBe(1); expect(q.at).toBeNull(); });
  it('every sprinkle lands on the icing, nothing falls beside the cookie', () => {
    for (const k of KINDS) { const on = (x: number, y: number) => (inside(P[k]!, x, y) > 0.1 ? 1 : 0), face: number[][] = []; for (let x = -2; x <= 2; x += 0.12) for (let y = -2; y <= 2; y += 0.12) if (on(x, y)) face.push([x, y]); const w = wants(face, on); expect(w.length, k).toBeGreaterThan(4); expect(drop(3, 3, [], on)).toBeNull();
      const all: number[][] = []; for (let i = 0; i < 900; i++) { const c = w[i % w.length]!, p = drop(c[0]!, c[1]!, all, on); if (p) all.push(p); } for (const h of all) expect(on(h[0]!, h[1]!)).toBe(1); expect(strewn(all, w), k).toBeGreaterThan(0.99); expect(all.length, k).toBeLessThan(115);
      const led: number[][] = []; for (const c of w) { const p = drop(c[0]!, c[1]!, led, on, Math.random, w); if (p) led.push(p); } for (const h of led) expect(on(h[0]!, h[1]!)).toBe(1); expect(strewn(led, w), k + ': once over every bright dot is enough').toBe(1);
      const heap: number[][] = []; for (let i = 0; i < 900; i++) { const p = drop(w[0]![0]!, w[0]![1]!, heap, on); if (p) heap.push(p); } expect(heap.length, 'held still, the tin stops when the place is full').toBeLessThan(22); if (w.length > 12) expect(strewn(heap, w), k).toBeLessThan(0.6);
    }
  });
});
