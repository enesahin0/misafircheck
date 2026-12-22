import { describe, expect, it } from 'vitest';
import OUT from '../hamur/src/outlines.json';
import { Heap, PINS, type Poly, Spread, areaOf, best, cutOut, field, fill, polyArea, rollWord, sheet, wordOf } from '../hamur/src/free.ts';
const P = OUT as unknown as Record<string, Poly>, D = field(sheet(14, 1));
const pull = (s: Spread, x: number, p: { long: number; heft: number }) => { s.lift(); for (let t = -3.4; t < 3.4; t += 0.2) s.roll(x, t, x, t + 0.2, p.long, p.heft); };
describe('Cookie Mood: dough without squares', () => {
  it('a sheet has the size it is asked for', () => { expect(polyArea(sheet(14, 1))).toBeCloseTo(14, 1); expect(Math.abs(areaOf(D) - 14)).toBeLessThan(0.3); });
  it('a cutter in the middle is full, half over the edge it is not, beside the dough it is empty', () => { const x = Math.max(...sheet(14, 1).map((p) => p[0]!)); expect(fill(D, P.heart!, 0, 0)).toBe(1); const h = fill(D, P.heart!, x, 0); expect(h).toBeGreaterThan(0.3); expect(h).toBeLessThan(0.7); expect(fill(D, P.heart!, x + 2, 0)).toBe(0); expect(wordOf(1)).toBe('perfect'); expect(wordOf(0.9)).toBe('good'); expect(wordOf(h)).toBe('bad'); });
  it('a cut takes the cookie out of the dough, and the same place is empty afterwards', () => { const E = cutOut(D, P.star!, 0.5, 0); const lost = areaOf(D) - areaOf(E); expect(lost).toBeGreaterThan(polyArea(P.star!)); expect(lost).toBeLessThan(polyArea(P.star!) * 1.2); expect(fill(E, P.star!, 0.5, 0)).toBeLessThan(0.02); expect(best(E, P.heart!).f).toBeGreaterThan(0.95); });
  it('rolling over the same place again and again never opens the dough', () => { const s = new Spread(D, 0.6); for (let i = 0; i < 12; i++) pull(s, 0, PINS[0]); expect(s.closing).toBe(false); const d = s.done; pull(s, 0, PINS[0]); expect(s.done - d).toBeLessThan(0.001); });
  it('the small pin needs five good pulls, the middle one two, the big one a single pull', () => { const A = field(sheet(20, 1)), go = (p: (typeof PINS)[number], ways: number[]) => { const s = new Spread(A, 0.6); let n = 0; for (const x of ways) { if (s.closing) break; pull(s, x, p); n++; } return s.closing ? n : 99; }; expect(go(PINS[0], [-1.8, 0, 1.8, -0.9, 0.9])).toBe(5); expect(go(PINS[1], [-1.2, 1.2])).toBe(2); expect(go(PINS[2], [0])).toBe(1); expect(rollWord(5, 5)).toBe('perfect'); expect(rollWord(7, 5)).toBe('good'); expect(rollWord(8, 5)).toBe('bad'); });
  it('moving the pin only sideways opens nothing', () => { const s = new Spread(D, 0.6); for (let x = -3; x < 3; x += 0.2) s.roll(x, 0, x + 0.2, 0, 2.4, 0.5); expect(s.done).toBe(0); });
  it('the rest is torn into handfuls that keep their size, and becomes one lump only when all of it is brought to the middle', () => {
    const E = cutOut(cutOut(D, P.star!, 0.6, 0), P.heart!, -1.3, 0.8), h = new Heap(E, 1.3), n = h.P.length, run = (k: number) => { for (let i = 0; i < k; i++) h.step(0.03); }; expect(n).toBeGreaterThan(2); expect(Math.abs(h.P.reduce((a, p) => a + p.area, 0) - areaOf(E))).toBeLessThan(0.3);
    run(60); expect(h.done).toBe(false); expect(h.P.length).toBe(n - 1);
    for (let k = 0; k < 9 && !h.done; k++) { const p = h.P.find((q) => !q.eaten); if (!p) { run(20); continue; } h.touch(p.x + p.dx, p.y + p.dy); for (let t = 1; t >= 0; t -= 0.1) { h.touch(p.x * t, p.y * t); run(2); const all = h.vol + h.P.reduce((a, q) => a + q.vol, 0); expect(Math.abs(all - h.total)).toBeLessThan(0.1); } run(10); h.up(); } run(30); expect(h.done).toBe(true); expect(h.r).toBeGreaterThan(1.25);
  });
});
