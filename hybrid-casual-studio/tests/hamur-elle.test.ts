import { describe, expect, it } from 'vitest';
import OUT from '../hamur/src/outlines.json' with { type: 'json' };
import HL from '../hamur/src/hand.json' with { type: 'json' };
import { type Poly, Spread, field, pinFor, polyArea, sheet } from '../hamur/src/free.ts';
const P = OUT as unknown as Record<string, Poly>;
describe('levels played by hand', () => {
  it('has 40 levels and the order box, never more than four cookies on a tray', () => { expect(HL.length).toBe(41); for (const l of HL) { expect(l.t.length).toBeLessThanOrEqual(2); for (const t of l.t) { expect(t.length).toBeGreaterThan(0); expect(t.length).toBeLessThanOrEqual(4); for (const k of t) expect(P[k]).toBeTruthy(); } } });
  it('has more dough than cookies, but never plenty after the first levels', () => { HL.forEach((l, i) => { const need = l.t.flat().reduce((a, k) => a + polyArea(P[k]!), 0); expect(l.a / need).toBeGreaterThan(1.19); if (i > 3) expect(l.a / need).toBeLessThan(2.2); expect(l.a).toBeLessThanOrEqual(29.6); }); });
  it('rolls out in about five, two and one pulls as the pin grows', () => { const n = [0, 1, 2].map((p) => HL.filter((l) => l.p === p).map((l) => l.n)); expect(Math.min(...n[0]!)).toBe(5); expect(Math.max(...n[0]!)).toBeLessThanOrEqual(6); expect(new Set(n[1])).toEqual(new Set([2])); expect(new Set(n[2])).toEqual(new Set([1])); });
  it('does not open with fewer pulls than promised when only the middle is rolled', () => { const p = pinFor(0, 14), s = new Spread(field(sheet(14, 1)), 0.6); for (let i = 0; i < 4; i++) { s.lift(); for (let t = -4; t < 4; t += 0.18) s.roll(0, t, 0, t + 0.18, p.long, p.heft); } expect(s.closing).toBeFalsy(); });
});
