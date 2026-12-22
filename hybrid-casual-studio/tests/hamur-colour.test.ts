import { describe, expect, it } from 'vitest';
import CL from '../hamur/src/colour.json';
import { existsSync } from 'node:fs';
import { BOXES, COCOA_AT, COLOUR_AT, LEVELS, level } from '../hamur/src/plan.ts';
import { type Level, type Tone, canKnead, cut, fits, handful, knead, left, lost, mixed, needs, rest, solve, spotsFor, start, toneAt, toneOf } from '../hamur/src/rules.ts';
const colour = CL as Level[], all = (l: Level) => l.order.map((_, i) => i);
/** plays the solver's moves with the real rules */
const play = (l: Level) => { const r = solve(l, start(l), all(l), 400000)!; let s = start(l), open = all(l), n = 0; for (const q of r.steps) { if (q === 'knead') { expect(canKnead(s, l, open)).toBe(true); s = knead(s)!; continue; } expect(fits(s, l.order[q.k]!, q.x, q.y, false, toneOf(l, q.k))).toBe(true); s = cut(s, l.order[q.k]!, q.x, q.y); open = rest(l, open, q.k); n++; } expect(open).toHaveLength(0); return { r, s, n }; };
describe('Cookie Mood: colours and order boxes', () => {
  it('has six yellow and blue levels, each can be finished with its par', () => { expect(colour).toHaveLength(6); for (const l of colour) { const { r, s } = play(l); expect(r.kneads).toBe(l.par); expect(left(s)).toBe(l.spare - l.par); } });
  it('yellow and blue knead into green; one colour alone stays as it is and gives no green', () => {
    const l = colour[1]!, s = start(l); expect(mixed(s)).toBe(7); expect(new Set(knead(s)!.c.filter((v) => v))).toEqual(new Set([7]));
    let y = cut(cut(s, 'heart', 0, 0), 'heart', 0, 2); expect(mixed(y)).toBe(6); expect(lost(y, l, [2, 3])).toEqual([2, 3]); expect(canKnead(y, l, [2, 3])).toBe(false); y = handful(y, l, [2, 3]); expect(solve(l, y, [2, 3])).not.toBeNull();
  });
  it('a free cookie is cut from one colour, never across the border, and the wrong colour loses something', () => {
    const s = start(colour[1]!); expect(fits(s, 'heart', 1, 0)).toBe(false); expect(toneAt(s, 'heart', 0, 0)).toBe('y'); expect(toneAt(s, 'heart', 2, 0)).toBe('b'); expect(toneAt(s, 'tree', 0, 0)).toBe('y');
    for (const l of colour.slice(1)) { const j = all(l).filter((i) => !toneOf(l, i)); expect(j).toHaveLength(1); const good = (['y', 'b', 'g'] as Tone[]).filter((t) => { const z = { ...l, tone: l.tone!.slice(0, j[0]) + t + l.tone!.slice(j[0]! + 1) }, r = solve(z, start(z), all(z), 100000); return !!r && r.kneads <= l.par; }); expect(good.length).toBeGreaterThan(0); expect(good.length).toBeLessThan(3); expect(good.some((t) => t !== 'g')).toBe(true); }
  });
  it('sits in the plan from level 22 on, and the last levels all come round again', () => { expect(LEVELS).toHaveLength(62); LEVELS.forEach((l, i) => { expect(/[ybg]/.test(l.tone ?? '')).toBe(COLOUR_AT.includes(i + 1)); expect(/[cm]/.test(l.tone ?? '')).toBe(COCOA_AT.includes(i + 1)); }); expect(new Set(Array.from({ length: 42 }, (_, i) => level(62 + i))).size).toBe(42); });
  it('the tea box: one of each pair is baked, every choice can be finished, only one of the four needs no kneading', () => {
    const l = BOXES[0]!; expect(needs(l, all(l)).n).toBe(4); const { r, n } = play(l); expect(r.kneads).toBe(0); expect(n).toBe(4); expect(rest(l, all(l), 1)).toEqual([0, 3, 4, 5]);
    const ks = l.either![0]!.flatMap((a) => l.either![1]!.map((b) => solve({ ...l, either: undefined }, start(l), all(l).filter((i) => !l.either!.flat().includes(i) || i === a || i === b), 100000)?.kneads)); expect(ks.filter((k) => k === 0)).toHaveLength(1); expect(ks.filter((k) => k === 1)).toHaveLength(3);
  });
  it('has a picture for every cookie of these levels', () => { for (const l of colour) l.order.forEach((k, i) => { for (const t of toneOf(l, i) ? [toneOf(l, i)] : ['y', 'b', 'g']) for (const s of ['full', 'raw', 'plain', 'done']) expect(existsSync(`hamur/src/art/${t}${s}_${k}.webp`), t + s + '_' + k).toBe(true); }); for (const l of LEVELS) if (l.tone && !/[ybg]/.test(l.tone)) l.order.forEach((k, i) => expect(existsSync(`hamur/src/art/${toneOf(l, i).replace('w', '')}full_${k}.webp`), l.tone + k).toBe(true)); for (const p of ['kutu', 'tabela0', 'tabela1', 'signg']) expect(existsSync(`hamur/src/art/${p}.webp`), p).toBe(true); });
  it('a careless player can always be rescued', () => { let seed = 9; const R = () => (seed = (seed * 48271) % 2147483647) / 2147483647; for (const l of [...colour, ...BOXES]) for (let t = 0; t < 150; t++) { let s = start(l), open = all(l), help = 0; for (let k = 0; open.length; k++) { expect(k).toBeLessThan(60); const can = open.flatMap((i) => spotsFor(s, l, i).map((p) => [i, ...p] as const)); if (can.length) { const q = can[Math.floor(R() * can.length)]!; s = cut(s, l.order[q[0]]!, q[1], q[2]); open = rest(l, open, q[0]); } else if (canKnead(s, l, open)) s = knead(s)!; else { s = handful(s, l, open); expect(++help).toBeLessThan(6); } } } });
});
