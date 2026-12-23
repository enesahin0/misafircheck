import { describe, expect, it } from 'vitest';
import O from '../hamur/src/outlines.json';
import { inside, type Poly } from '../hamur/src/free';
import { Piping, iceWord, strewn, track } from '../hamur/src/ice';

const P = O as unknown as Record<string, Poly>, KINDS = ['heart', 'star', 'moon', 'candy', 'tree', 'carrot'];
const way = (k: string, d = (x: number, y: number) => inside(P[k]!, x, y)) => track(d)!;
const trace = (T: Poly, dx = 0, dy = 0, upTo = T.length) => { const p = new Piping(T); for (let i = 0; i <= upTo; i++) { const q = T[i % T.length]!; p.go(q[0]! + dx, q[1]! + dy); } return p; };

describe('icing by hand', () => {
  it('finds one closed way inside every shape', () => { for (const k of KINDS) { const T = way(k); expect(T.length).toBeGreaterThan(30); T.forEach((p, i) => { expect(inside(P[k]!, p[0]!, p[1]!)).toBeGreaterThan(0.05); const q = T[(i + 1) % T.length]!; expect(Math.hypot(p[0]! - q[0]!, p[1]! - q[1]!)).toBeLessThan(0.16); }); } });
  it('also finds it on a cookie with a missing side, and none on a crumb', () => { for (const k of KINDS) { const d = (x: number, y: number) => Math.min(inside(P[k]!, x, y), 0.25 - x), T = way(k, d); for (const p of T) expect(d(p[0]!, p[1]!)).toBeGreaterThan(0.04); } expect(track((x, y) => 0.2 - Math.hypot(x, y))).toBeNull(); });
  it('a careful line is perfect, a shifted one is not', () => { for (const k of KINDS) { const T = way(k), a = trace(T), b = trace(T, 0.13, 0.05), c = trace(T, 0.24, 0.1); expect(a.done).toBe(true); expect(iceWord(a.score())).toBe('perfect'); expect(b.score()).toBeLessThan(a.score()); expect(iceWord(c.score())).toBe('bad'); } });
  it('is only closed when the nozzle has gone all the way round', () => { for (const k of KINDS) { const T = way(k), half = trace(T, 0, 0, Math.floor(T.length / 2)); expect(half.done).toBe(false); expect(half.part).toBeLessThan(0.6); half.up(); for (let i = Math.floor(T.length / 2); i <= T.length; i++) half.go(T[i % T.length]![0]!, T[i % T.length]![1]!); expect(half.done).toBe(true); } });
  it('one stroke through the middle of the moon does not do both sides', () => { const T = way('moon'), n = T.length, p = new Piping(T); for (let i = 0; i < n / 2; i++) { const a = T[i]!, b = T[n - 1 - i]!; p.go((a[0]! + b[0]!) / 2, (a[1]! + b[1]!) / 2); } expect(p.done).toBe(false); });
  it('scribbling costs points', () => { const T = way('heart'), p = trace(T), one = p.score(); for (let r = 0; r < 2; r++) for (const q of T) p.go(q[0]!, q[1]!); expect(p.score()).toBeLessThan(one - 0.2); });
  it('sprinkles should be on the icing and everywhere', () => { const face: number[][] = []; for (let x = -1; x <= 1; x += 0.1) for (let y = -0.6; y <= 0.6; y += 0.1) face.push([x, y]); const all = Array.from({ length: 20 }, (_, i) => [((i % 5) - 2) * 0.42, (Math.floor(i / 5) - 1.5) * 0.36]), heap = all.map((p) => [p[0]! * 0.15 + 0.7, p[1]! * 0.15]); expect(strewn(all, 20, face)).toBeGreaterThan(0.95); expect(strewn(heap, 20, face)).toBeLessThan(0.65); expect(strewn([], 20, face)).toBe(0); expect(strewn(all.slice(0, 10), 20, face)).toBeLessThan(0.8); });
  it('gives icing only along the dots and over the cookie, and waving the bag about is a bad icing', () => {
    for (const k of KINDS) {
      const T = way(k), over = (x: number, y: number) => inside(P[k]!, x, y) > 0, good = new Piping(T); for (let i = 0; i <= T.length; i++) { const q = T[i % T.length]!; good.run(q[0]!, q[1]!, 0.115, over(q[0]!, q[1]!)); } expect(good.done, k).toBe(true); expect(good.dry, k).toBeLessThan(0.3); expect(iceWord(good.score()), k).toBe('perfect');
      const wild = new Piping(T); let x = -1.5, y = -1.5; for (let i = 0; i < 260 && !wild.done; i++) { const u = Math.sin(i * 0.21) * 1.5, v = i % 2 ? 1.5 : -1.5; for (let j = 1; j <= 60; j++) { const a = x + ((u - x) * j) / 60, b = y + ((v - y) * j) / 60; wild.run(a, b, 0.1, over(a, b)); } x = u; y = v; }
      for (const b of wild.bead) { expect(over(b[0], b[1]), k).toBe(true); expect(wild.to(b[0], b[1]).d, k).toBeLessThan(0.32); } expect(iceWord(wild.score()), k).toBe('bad');
    }
  });
  it('letting go of the bag and taking it again costs nothing', () => { const T = way('heart'), p = new Piping(T), h = T.length >> 1; for (let i = 0; i <= h; i++) p.run(T[i]![0]!, T[i]![1]!); p.lift(); for (let i = h; i <= T.length; i++) { const q = T[i % T.length]!; p.run(q[0]!, q[1]!); } expect(p.done).toBe(true); expect(p.dry).toBe(0); expect(iceWord(p.score())).toBe('perfect'); });
});
