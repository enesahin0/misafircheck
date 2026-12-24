import { describe, expect, it } from 'vitest';
import O from '../hamur/src/outlines.json';
import { inside, type Poly } from '../hamur/src/free';
import { Fill, Sow, area, cells, iceWord, outline, part } from '../hamur/src/ice';

const P = O as unknown as Record<string, Poly>, KINDS = ['heart', 'star', 'moon', 'candy', 'tree', 'carrot', 'crown', 'man', 'flower', 'cloud', 'apple', 'fish', 'bear', 'fly'], DT = 1 / 60;
type F = (x: number, y: number) => number;
const cookie = (k: string): F => (x, y) => inside(P[k]!, x, y), seen: Record<string, F> = {}, zone = (k: string) => (seen[k] ??= area(cookie(k))!);
/** a hand that goes to the nearest open place, `keep` away from the border, and is `off` beside it */
function hand(T: Fill | Sow, open: () => number[][], keep: number, off = 0, v = 2) {
  let p = open()[0]!.slice(), goal: number[] | null = null; for (let t = 0; t < 40 && !T.done; t += DT) {
    const o = open(); if (!o.length) break; if (!goal || Math.hypot(goal[0]! - p[0]!, goal[1]! - p[1]!) < 0.06) { goal = [...o].sort((a, b) => Math.hypot(a[0]! - p[0]!, a[1]! - p[1]!) - Math.hypot(b[0]! - p[0]!, b[1]! - p[1]!))[0]!.slice(); for (let i = 0; i < 12 && T.zone(goal[0]!, goal[1]!) < keep; i++) { const g = (a: number, b: number) => T.zone(goal![0]! + a, goal![1]! + b), gx = g(0.02, 0) - g(-0.02, 0), gy = g(0, 0.02) - g(0, -0.02), l = Math.hypot(gx, gy) || 1; goal = [goal[0]! + (gx / l) * 0.03, goal[1]! + (gy / l) * 0.03]; } }
    const d = Math.hypot(goal[0]! - p[0]!, goal[1]! - p[1]!) || 1, s = Math.min(d, v * DT); p = [p[0]! + ((goal[0]! - p[0]!) / d) * s, p[1]! + ((goal[1]! - p[1]!) / d) * s]; T.run(p[0]! + Math.sin(t * 5) * off, p[1]! + Math.cos(t * 6.3) * off, DT);
  }
}
const ice = (k: string, off = 0) => { const f = new Fill(zone(k)); hand(f, () => f.pts.filter((_, i) => !f.got[i]), f.brush * 0.75, off); return f; };
const sow = (k: string, off = 0) => { const s = new Sow(part(k, zone(k))); hand(s, () => s.want.filter((_, i) => !s.has(i)), 0.05, off); return s; };

describe('icing by hand', () => {
  it('marks an area inside every cookie, away from its edge', () => { for (const k of KINDS) { const c = cells(zone(k)); expect(c.p.length, k).toBeGreaterThan(150); for (const p of c.p) expect(cookie(k)(p[0]!, p[1]!), k).toBeGreaterThan(0.03); const o = outline(zone(k)); expect(o.length, k).toBeGreaterThan(0); for (const q of o[0]!) expect(Math.abs(zone(k)(q[0]!, q[1]!))).toBeLessThan(0.03); } });
  it('also on a cookie with a missing side, and none on a crumb', () => { for (const k of KINDS) { const d: F = (x, y) => Math.min(cookie(k)(x, y), 0.25 - x), z = area(d)!; for (const p of cells(z).p) expect(d(p[0]!, p[1]!), k).toBeGreaterThan(0); expect(cells(part(k, z), 0.1).p.length, k).toBeGreaterThan(5); } expect(area((x, y) => 0.2 - Math.hypot(x, y))).toBeNull(); });
  it('a careful hand is perfect, an untidy one is bad', () => { for (const k of KINDS) { const a = ice(k), c = ice(k, 0.34); expect(a.part, k).toBeGreaterThan(0.97); expect(iceWord(a.score()), k).toBe('perfect'); expect(a.left, k).toBeGreaterThan(0); expect(c.spill, k).toBeGreaterThan(a.spill); expect(iceWord(c.score()), k).toBe('bad'); } });
  it('the icing lies where the hand is, nothing leads it', () => { const f = new Fill(zone('heart')), o = f.run(0.9, -0.8, DT); expect(o.at(-1)!.slice(0, 2)).toEqual([0.9, -0.8]); expect(f.part).toBeLessThan(0.05); });
  it('held still it makes a puddle, fast it gets thin', () => { const a = new Fill(zone('heart')), b = new Fill(zone('heart')); for (let i = 0; i < 90; i++) { a.run(0, 0, DT); b.run((i * 5) / 60, 0, DT); } expect(a.r).toBeGreaterThan(a.brush * 1.5); expect(b.r).toBeLessThan(b.brush); });
  it('the bag gets empty, and then the icing is as good as the part that is filled', () => { const f = new Fill(zone('star')); for (let i = 0; i < 3000 && !f.done; i++) f.run(0, 0, DT); expect(f.left).toBeLessThanOrEqual(0); expect(f.part).toBeLessThan(0.5); expect(iceWord(f.score())).toBe('bad'); expect(f.run(0, 0, DT)).toEqual([]); });
  it('there is only so much icing: spreading it beside the cookie empties the bag soon, and a careful hand has some left', () => { for (const k of KINDS) { const f = new Fill(zone(k)); let t = 0; for (; t < 60 && !f.done; t += DT) f.run(1.6 + Math.sin(t * 2) * 0.8, 1.6, DT); expect(t, k).toBeLessThan(14); expect(f.score(), k).toBeLessThan(0.1); const a = ice(k); expect(a.left / a.all, k).toBeLessThan(0.45); } });
  it('letting go costs nothing', () => { const f = new Fill(zone('heart')); f.run(0, 0, DT); const l = f.left; f.lift(); expect(f.left).toBe(l); const o = f.run(0.5, 0, DT); expect(o).toHaveLength(1); });
  it('the sprinkles belong on a part of the icing', () => { for (const k of KINDS) { const z = zone(k), p = part(k, z), a = cells(z).p.length, b = cells(p).p.length; expect(b, k).toBeLessThan(a * 0.8); expect(b, k).toBeGreaterThan(a * 0.15); for (const q of cells(p).p) expect(z(q[0]!, q[1]!)).toBeGreaterThan(0); } });
  it('a careful hand strews well, strewing beside the area or in one place is bad', () => {
    for (const k of KINDS) { let a = 0; for (let i = 0; i < 8; i++) a += sow(k).score() / 8; expect(a, k).toBeGreaterThan(0.92); const s = new Sow(part(k, zone(k))); while (!s.done) s.run(1.7, 1.7, DT); expect(s.score(), k).toBe(0); }
    const h = new Sow(part('heart', zone('heart'))); while (!h.done) h.run(0.1, 0, DT); expect(iceWord(h.score())).toBe('bad');
  });
});
