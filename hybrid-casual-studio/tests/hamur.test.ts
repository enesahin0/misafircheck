import { describe, expect, it } from 'vitest';
import LV from '../hamur/src/levels.json';
import { SOUND } from '../hamur/src/dsp.ts';
import { type Level, KINDS, alive, area, canKnead, cut, fits, knead, left, roll, solve, start } from '../hamur/src/rules.ts';
import { Roller } from '../hamur/src/roller.ts';
const levels = LV as Level[];
describe('Son Hamur', () => {
  it('rolls n squares into a sheet of exactly n squares', () => { for (let n = 1; n <= 36; n++) { const s = roll(n)!; expect(left(s)).toBe(n); expect(s.w).toBeLessThanOrEqual(6); expect(s.h).toBeLessThanOrEqual(6); } });
  it('kneading costs one square and cutting costs the cookie', () => { for (const l of levels) { const s = start(l), n = left(s); expect(left(knead(s)!)).toBe(n - 1); for (const k of KINDS) if (fits(s, k, 0, 0)) expect(left(cut(s, k, 0, 0))).toBe(n - area(k)); } });
  it('has 40 levels and each can be finished with its par', () => { expect(levels).toHaveLength(40); for (const l of levels) { const r = solve(l, start(l), l.order.map((_, i) => i), 400000)!; expect(r.kneads).toBe(l.par); let s = start(l), open = l.order.map((_, i) => i); for (const q of r.steps) { if (q === 'knead') { expect(canKnead(s, l, open)).toBe(true); s = knead(s)!; } else { expect(fits(s, l.order[q.k]!, q.x, q.y, l.choc?.includes(q.k))).toBe(true); s = cut(s, l.order[q.k]!, q.x, q.y); open = open.filter((i) => i !== q.k); } } expect(open).toHaveLength(0); expect(left(s)).toBe(l.spare - l.par); } });
  it('chocolate orders lock kneading until they are cut', () => { const l = levels.find((q) => q.choc)!, all = l.order.map((_, i) => i); expect(canKnead(start(l), l, all)).toBe(false); });
  it('knows when the dough is not enough', () => { const l: Level = { w: 2, h: 2, order: ['star'], par: 0, spare: 0 }; expect(alive(l, start(l), [0])).toBe(false); });
  it('makes clean sounds', () => { for (const f of Object.values(SOUND) as ((s: number) => Float32Array)[]) { const b = f(11); let p = 0; for (const v of b) { if (!Number.isFinite(v)) p = 99; p = Math.max(p, Math.abs(v)); } expect(p).toBeGreaterThan(0.1); expect(p).toBeLessThan(1); expect(Math.abs(b[b.length - 1]!)).toBeLessThan(0.7); } });
  it('the rolling pin always finishes, at every frame rate and sheet size, alone or by hand', () => {
    const N = 184, at = (i: number) => (i / (N - 1) - 0.5) * 9.4;
    for (const fps of [9, 24, 30, 60, 90, 120, 144]) for (let h = 1; h <= 6; h++) for (const how of ['auto', 'idle', 'drag', 'tiny']) {
      const r = new Roller(N, at); r.start(h, how === 'auto'); let t = 0, g = 0; for (; t < 20 && g < 1; t += 1 / fps) { const held = how === 'drag' || how === 'tiny'; if (held) r.drag((Math.sin(t * 5) > 0 ? -1 : 1) * (how === 'drag' ? 11 : 1.5) / fps); g = r.step(1 / fps, held); }
      if (how !== 'tiny') expect(`${fps} ${h} ${how} ${t < (how === 'drag' ? 6.5 : 4.5)}`).toBe(`${fps} ${h} ${how} true`); else { for (; t < 40 && g < 1; t += 1 / fps) g = r.step(1 / fps, false); expect(g).toBe(1); }
    }
  });
});
