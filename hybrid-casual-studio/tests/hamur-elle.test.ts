import { describe, expect, it } from 'vitest';
import OUT from '../hamur/src/outlines.json' with { type: 'json' };
import RAW from '../hamur/src/hand.json' with { type: 'json' };
import { existsSync } from 'node:fs';
import { type Poly, Spread, areas, best, blend, field, fill, pinFor, polyArea, sheet, splitAt } from '../hamur/src/free.ts';
type Lv = { t: string[][]; a: number; p: number; n: number; k: number; c?: string[]; d?: { ax: 0 | 1; at: number; a: string; b: string } }; const HL = RAW as unknown as Lv[], ONE = HL.filter((l) => !l.d), TWO = HL.filter((l) => l.d);
const P = OUT as unknown as Record<string, Poly>;
describe('levels played by hand', () => {
  it('has 58 levels and the order box, 18 of them with two colours, never more than four cookies on a tray', () => { expect(HL.length).toBe(59); expect(TWO.length).toBe(18); for (const l of HL) { expect(l.t.length).toBeLessThanOrEqual(2); for (const t of l.t) { expect(t.length).toBeGreaterThan(0); expect(t.length).toBeLessThanOrEqual(4); for (const k of t) expect(P[k]).toBeTruthy(); } } });
  it('has more dough than cookies, but never plenty after the first levels', () => { ONE.forEach((l, i) => { const need = l.t.flat().reduce((a, k) => a + polyArea(P[k]!), 0); expect(l.a / need).toBeGreaterThan(1.19); if (i > 3) expect(l.a / need).toBeLessThan(2.2); expect(l.a).toBeLessThanOrEqual(29.6); }); });
  it('rolls out in about five, two and one pulls as the pin grows', () => { const n = [0, 1, 2].map((p) => HL.filter((l) => l.p === p).map((l) => l.n)); expect(Math.min(...n[0]!)).toBe(5); expect(Math.max(...n[0]!)).toBeLessThanOrEqual(6); expect(new Set(n[1])).toEqual(new Set([2])); expect(new Set(n[2])).toEqual(new Set([1])); });
  it('does not open with fewer pulls than promised when only the middle is rolled', () => { const p = pinFor(0, 14), s = new Spread(field(sheet(14, 1)), 0.6); for (let i = 0; i < 4; i++) { s.lift(); for (let t = -4; t < 4; t += 0.18) s.roll(0, t, 0, t + 0.18, p.long, p.heft); } expect(s.closing).toBeFalsy(); });
  it('the pin never gets smaller again', () => { for (let i = 1; i < HL.length - 1; i++) expect(HL[i]!.p).toBeGreaterThanOrEqual(HL[i - 1]!.p); });
});
describe('dough of two colours', () => {
  it('has a picture for every cookie, raw, baked, iced and in its cutter', () => { for (const l of TWO) l.t.forEach((t, i) => t.forEach((k, j) => { const n = l.c![i]![j]!, f = n === 'w' ? '' : n; for (const s of ['raw', 'plain', 'done', 'full']) expect(existsSync(new URL(`../hamur/src/art/${f}${s}_${k}.webp`, import.meta.url)), f + s + '_' + k).toBe(true); })); });
  it('plain colours come first, blended ones last, and a level with blended ones allows a kneading', () => { for (const l of TWO) { const c = l.c!.join(''), m = blend(l.d!.a, l.d!.b); expect(c).toMatch(new RegExp(`^[${l.d!.a}${l.d!.b}]+${m}*$`)); expect(l.k).toBe(c.includes(m) ? 1 : 0); for (const x of [l.d!.a, l.d!.b]) expect(c).toContain(x); } });
  it('has room for the biggest cookie of each half at the start', () => { for (const l of TWO) { const D = field(sheet(l.a, 1)), d = l.d!; for (const [n, s] of [[d.a, -1], [d.b, 1]] as const) for (const [j, k] of l.t.flat().entries()) if (l.c!.join('')[j] === n) expect(best(D, P[k]!, 0.2, { ax: d.ax, at: d.at, s }).f).toBeGreaterThan(0.96); } });
  it('counts only the right colour', () => { const D = field(sheet(16, 1)); expect(fill(D, P.heart!, 0, 0)).toBe(1); const f = fill(D, P.heart!, 0, 0, { ax: 0, at: 0, s: 1 }); expect(f).toBeGreaterThan(0.45); expect(f).toBeLessThan(0.62); expect(fill(D, P.heart!, -1.2, 0, { ax: 0, at: 0, s: 1 })).toBeLessThan(0.1); });
  it('splits the dough where it should', () => { const D = field(sheet(20, 1)), x = splitAt(D, 1, 0.35), [a, b] = areas(D, 1, x); expect(a / (a + b)).toBeGreaterThan(0.32); expect(a / (a + b)).toBeLessThan(0.38); expect([blend('w', 'c'), blend('c', 'w'), blend('y', 'b'), blend('b', 'y')]).toEqual(['m', 'm', 'g', 'g']); });
});
