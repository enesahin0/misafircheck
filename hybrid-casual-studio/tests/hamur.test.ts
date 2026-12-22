import { describe, expect, it } from 'vitest';
import LV from '../hamur/src/levels.json';
import CO from '../hamur/src/cocoa.json';
import { COCOA_AT, LEVELS } from '../hamur/src/plan.ts';
import { PEOPLE, visitor } from '../hamur/src/people.ts';
import { SOUND } from '../hamur/src/dsp.ts';
import { type Level, KINDS, alive, area, canKnead, cut, fits, handful, knead, left, mixed, roll, solve, spotsFor, start, toneOf } from '../hamur/src/rules.ts';
import { Roller } from '../hamur/src/roller.ts';
const levels = LV as Level[], cocoa = CO as Level[];
describe('Son Hamur', () => {
  it('rolls n squares into a sheet of exactly n squares', () => { for (let n = 1; n <= 36; n++) { const s = roll(n)!; expect(left(s)).toBe(n); expect(s.w).toBeLessThanOrEqual(6); expect(s.h).toBeLessThanOrEqual(6); } });
  it('kneading costs one square and cutting costs the cookie', () => { for (const l of levels) { const s = start(l), n = left(s); expect(left(knead(s)!)).toBe(n - 1); for (const k of KINDS) if (fits(s, k, 0, 0)) expect(left(cut(s, k, 0, 0))).toBe(n - area(k)); } });
  it('has 40 levels and each can be finished with its par', () => { expect(levels).toHaveLength(40); for (const l of levels) { const r = solve(l, start(l), l.order.map((_, i) => i), 400000)!; expect(r.kneads).toBe(l.par); let s = start(l), open = l.order.map((_, i) => i); for (const q of r.steps) { if (q === 'knead') { expect(canKnead(s, l, open)).toBe(true); s = knead(s)!; } else { expect(fits(s, l.order[q.k]!, q.x, q.y, l.choc?.includes(q.k))).toBe(true); s = cut(s, l.order[q.k]!, q.x, q.y); open = open.filter((i) => i !== q.k); } } expect(open).toHaveLength(0); expect(left(s)).toBe(l.spare - l.par); } });
  it('chocolate orders lock kneading until they are cut', () => { const l = levels.find((q) => q.choc)!, all = l.order.map((_, i) => i); expect(canKnead(start(l), l, all)).toBe(false); });
  it('has 16 two-dough levels: colours are cut before kneading, marble after, and each can be finished with its par', () => { expect(cocoa).toHaveLength(16); for (const l of cocoa) { const r = solve(l, start(l), l.order.map((_, i) => i), 400000)!; expect(r.kneads).toBe(l.par); let s = start(l), open = l.order.map((_, i) => i); for (const q of r.steps) { if (q === 'knead') { expect(canKnead(s, l, open)).toBe(true); s = knead(s)!; continue; } const tn = toneOf(l, q.k); expect(fits(s, l.order[q.k]!, q.x, q.y, false, tn)).toBe(true); expect(s.c.includes(4)).toBe(tn === 'm'); s = cut(s, l.order[q.k]!, q.x, q.y); open = open.filter((i) => i !== q.k); } expect(open).toHaveLength(0); } });
  it('two doughs knead into marble, one dough stays as it is', () => { const l = cocoa[1]!, s = start(l), k = knead(s)!; expect(mixed(s)).toBe(4); expect(new Set(k.c.filter((v) => v))).toEqual(new Set([4])); expect(canKnead(s, l, [0, 1, 2])).toBe(false); expect(canKnead(s, l, [2])).toBe(true); expect(mixed({ w: 1, h: 2, c: [3, 3] })).toBe(3); expect(mixed({ w: 1, h: 2, c: [1, 2] })).toBe(1); });
  it('weaves both kinds of levels together and greets every order', () => { expect(LEVELS).toHaveLength(56); LEVELS.forEach((l, i) => expect(!!l.tone).toBe(COCOA_AT.includes(i + 1))); for (const p of Object.values(PEOPLE)) { expect(p.talk.tr).toHaveLength(7); expect(p.talk.en).toHaveLength(7); } for (let i = 0; i < 130; i++) { const v = visitor(i); expect(v.ask.length).toBeGreaterThan(5); expect(v.thanks.length).toBeGreaterThan(5); if (i) expect(visitor(i - 1).id).not.toBe(v.id); } expect(visitor(7).id).toBe('sevgi'); expect(visitor(8).id).toBe('kemal'); });
  it('a careless player never gets stuck: there is always a cut, a knead or the handful of dough', () => {
    let seed = 5; const R = () => (seed = (seed * 48271) % 2147483647) / 2147483647; let worst = 0;
    LEVELS.forEach((l, n) => { for (let t = 0; t < 60; t++) { let s = start(l), open = l.order.map((_, i) => i), help = 0, turns = 0; while (open.length) { if (++turns > 200) throw new Error('endless ' + (n + 1)); if (!alive(l, s, open)) { help++; s = handful(s, l, open); expect(alive(l, s, open)).toBe(true); continue; } const can = open.flatMap((i) => spotsFor(s, l, i).map((p) => [i, ...p] as const)), kn = canKnead(s, l, open) && knead(s); if (kn && (!can.length || R() < 0.15)) { s = kn; continue; } if (!can.length) throw new Error(`stuck ${n + 1} ${JSON.stringify(s)} ${open}`); const [i, x, y] = can[Math.floor(R() * can.length)]!; s = cut(s, l.order[i]!, x, y); open = open.filter((j) => j !== i); } worst = Math.max(worst, help); } });
    expect(worst).toBeLessThan(9);
  });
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
