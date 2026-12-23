import { describe, expect, it } from 'vitest';
import LV from '../hamur/src/levels.json';
import CO from '../hamur/src/cocoa.json';
import { COCOA_AT, COLOUR_OK, FEW, LEVELS, NEED, ORDER, goals, guest, level, sealsIn } from '../hamur/src/plan.ts';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { LOOPS, snd, tidy } from '../hamur/src/sound.ts';
import { type Level, KINDS, alive, area, canKnead, cut, fits, handful, knead, left, mixed, roll, solve, spotsFor, start, toneOf } from '../hamur/src/rules.ts';
import { Roller } from '../hamur/src/roller.ts';
const levels = LV as Level[], cocoa = CO as Level[];
describe('Cookie Mood', () => {
  it('rolls n squares into a sheet of exactly n squares', () => { for (let n = 1; n <= 36; n++) { const s = roll(n)!; expect(left(s)).toBe(n); expect(s.w).toBeLessThanOrEqual(6); expect(s.h).toBeLessThanOrEqual(6); } });
  it('kneading costs one square and cutting costs the cookie', () => { for (const l of levels) { const s = start(l), n = left(s); expect(left(knead(s)!)).toBe(n - 1); for (const k of KINDS) if (fits(s, k, 0, 0)) expect(left(cut(s, k, 0, 0))).toBe(n - area(k)); } });
  it('has 40 levels and each can be finished with its par', () => { expect(levels).toHaveLength(40); for (const l of levels) { const r = solve(l, start(l), l.order.map((_, i) => i), 400000)!; expect(r.kneads).toBe(l.par); let s = start(l), open = l.order.map((_, i) => i); for (const q of r.steps) { if (q === 'knead') { expect(canKnead(s, l, open)).toBe(true); s = knead(s)!; } else { expect(fits(s, l.order[q.k]!, q.x, q.y, l.choc?.includes(q.k))).toBe(true); s = cut(s, l.order[q.k]!, q.x, q.y); open = open.filter((i) => i !== q.k); } } expect(open).toHaveLength(0); expect(left(s)).toBe(l.spare - l.par); } });
  it('chocolate orders lock kneading until they are cut', () => { const l = levels.find((q) => q.choc)!, all = l.order.map((_, i) => i); expect(canKnead(start(l), l, all)).toBe(false); });
  it('has 16 two-dough levels: colours are cut before kneading, marble after, and each can be finished with its par', () => { expect(cocoa).toHaveLength(16); for (const l of cocoa) { const r = solve(l, start(l), l.order.map((_, i) => i), 400000)!; expect(r.kneads).toBe(l.par); let s = start(l), open = l.order.map((_, i) => i); for (const q of r.steps) { if (q === 'knead') { expect(canKnead(s, l, open)).toBe(true); s = knead(s)!; continue; } const tn = toneOf(l, q.k); expect(fits(s, l.order[q.k]!, q.x, q.y, false, tn)).toBe(true); expect(s.c.includes(4)).toBe(tn === 'm'); s = cut(s, l.order[q.k]!, q.x, q.y); open = open.filter((i) => i !== q.k); } expect(open).toHaveLength(0); } });
  it('two doughs knead into marble, one dough stays as it is', () => { const l = cocoa[1]!, s = start(l), k = knead(s)!; expect(mixed(s)).toBe(4); expect(new Set(k.c.filter((v) => v))).toEqual(new Set([4])); expect(canKnead(s, l, [0, 1, 2, 3])).toBe(false); expect(canKnead(s, l, [3])).toBe(true); expect(mixed({ w: 1, h: 2, c: [3, 3] })).toBe(3); expect(mixed({ w: 1, h: 2, c: [1, 2] })).toBe(1); });
  it('weaves the cocoa levels in from the eighth', () => { expect(COCOA_AT.slice(0, 6)).toEqual([8, 9, 11, 14, 17, 20]); expect(COCOA_AT).toHaveLength(16); });
  it('every level has goals that can be reached and a guest, also after the last one', () => { for (let i = 0; i < 200; i++) { const g = goals(i), l = level(i); expect(['golden', 'light', 'dark']).toContain(g.bake); expect(l.par).toBeGreaterThanOrEqual(0); if (i) expect(guest(i)).not.toBe(guest(i - 1)); } expect(new Set(Array.from({ length: 21 }, (_, i) => guest(i))).size).toBe(7); });
  it('counts seals, and two a level fill the window by the last level', () => { expect(sealsIn([ORDER, ORDER | FEW, ORDER | FEW | COLOUR_OK, 0])).toBe(6); expect(NEED).toHaveLength(8); NEED.forEach((n, i) => { if (i) expect(n).toBeGreaterThan(NEED[i - 1]!); }); expect(NEED.at(-1)!).toBeLessThanOrEqual(LEVELS.length * 2); });
  it('a tray holds four cookies: every bigger order comes on two trays, and the first one is filled first', () => {
    for (const l of LEVELS) { const n = l.order.length; if (n < 5) { expect(l.first).toBeUndefined(); continue; } expect(l.first).toBeGreaterThan(0); expect(l.first).toBeLessThanOrEqual(4); expect(n - l.first!).toBeLessThanOrEqual(4); const r = solve(l, start(l), l.order.map((_, i) => i), 400000)!, k = r.steps.flatMap((s) => (s === 'knead' ? [] : [s.k])); expect(r.kneads).toBe(l.par); expect(k.slice(0, l.first).every((i) => i < l.first!)).toBe(true); }
  });
  it('one pull from edge to edge rolls the dough out, half a pull does not', () => {
    const N = 184, at = (i: number) => (i / (N - 1) - 0.5) * 9.4; for (const part of [1, 0.5]) for (let h = 2; h <= 6; h++) { const r = new Roller(N, at); r.start(h); let g = 0; for (let t = 0; t < 0.4; t += 1 / 60) r.step(1 / 60); const way = 2 * r.lim * part; for (let t = 0; t < 1.6 && g < 1; t += 1 / 60) { if (t < 0.6) r.drag((-way / 0.6) / 60); g = r.step(1 / 60); } expect(`${part} ${h} ${g >= 1}`).toBe(`${part} ${h} ${part === 1}`); }
  });
  it('a careless player never gets stuck: there is always a cut, a knead or the handful of dough', () => {
    let seed = 5; const R = () => (seed = (seed * 48271) % 2147483647) / 2147483647; let worst = 0;
    LEVELS.forEach((l, n) => { for (let t = 0; t < 60; t++) { let s = start(l), open = l.order.map((_, i) => i), help = 0, turns = 0; while (open.length) { if (++turns > 200) throw new Error('endless ' + (n + 1)); if (!alive(l, s, open)) { help++; s = handful(s, l, open); expect(alive(l, s, open)).toBe(true); continue; } const can = open.flatMap((i) => spotsFor(s, l, i).map((p) => [i, ...p] as const)), kn = canKnead(s, l, open) && knead(s); if (kn && (!can.length || R() < 0.15)) { s = kn; continue; } if (!can.length) throw new Error(`stuck ${n + 1} ${JSON.stringify(s)} ${open}`); const [i, x, y] = can[Math.floor(R() * can.length)]!; s = cut(s, l.order[i]!, x, y); open = open.filter((j) => j !== i); } worst = Math.max(worst, help); } });
    expect(worst).toBeLessThan(9);
  });
  it('knows when the dough is not enough', () => { const l: Level = { w: 2, h: 2, order: ['star'], par: 0, spare: 0 }; expect(alive(l, start(l), [0])).toBe(false); });
  it('has a recording for every sound the game plays, and says where each one is from', () => {
    const dir = 'hamur/src/snd/', main = readFileSync('hamur/src/main.ts', 'utf8') + readFileSync('hamur/src/front.ts', 'utf8'), names = new Set([...main.matchAll(/snd\.(?:play|loop)\((?:k % 2 \? )?'([a-z]+)'(?: : '([a-z]+)')?/g)].flatMap((m) => [m[1]!, m[2]].filter(Boolean) as string[]).concat('note', 'tick', 'tock')), files = readdirSync(dir).filter((f) => f.endsWith('.mp3')), credits = readFileSync(dir + 'CREDITS.md', 'utf8');
    expect(names.size).toBeGreaterThan(15); for (const n of names) expect(files.some((f) => f.replace(/\d*\.mp3$/, '') === n), n).toBe(true); for (const f of files) { const n = f.replace(/\d*\.mp3$/, ''); expect(names.has(n), n + ' is never played').toBe(true); expect(credits).toContain(n); } expect(existsSync('hamur/art/sounds.py')).toBe(true);
  });
  it('cuts the silence before a hit and joins a loop without a jump', () => {
    const sr = 44100, hit = new Float32Array(4000); for (let i = 1500; i < 4000; i++) hit[i] = Math.sin(i); expect(tidy(hit, sr, false).findIndex((v) => Math.abs(v) > 0.1)).toBeLessThan(60);
    const q = tidy(Float32Array.from({ length: sr * 2 }, (_, i) => Math.sin(i * 0.02)), sr, true); expect(Math.abs(q[0]! - q[q.length - 1]!)).toBeLessThan(0.05);
  });
  it('a loop that is told to be quiet really stops, so nothing hums on', () => {
    const stopped: number[] = [], par = () => ({ value: 0, setTargetAtTime() {}, cancelScheduledValues() {} }), node = () => ({ connect() {}, gain: par() }); snd.ac = { currentTime: 1, createGain: node, createBufferSource: () => ({ ...node(), playbackRate: par(), start() {}, stop: (t: number) => stopped.push(t) }) } as unknown as AudioContext; for (const k of LOOPS) snd.bank.set(k, [{ duration: 2 } as AudioBuffer]);
    for (const k of LOOPS) snd.loop(k, 0.5); expect(snd.loops.size).toBe(3); snd.loop('stretch', 0); expect(snd.loops.size).toBe(2); snd.hush(); expect(snd.loops.size).toBe(0); expect(stopped).toEqual([1.5, 1.5, 1.5]); snd.ac = null;
  });
  it('the rolling pin finishes at every frame rate and sheet size, but only when the player moves it', () => {
    const N = 184, at = (i: number) => (i / (N - 1) - 0.5) * 9.4;
    for (const fps of [9, 24, 30, 60, 90, 120, 144]) for (let h = 1; h <= 6; h++) for (const how of ['idle', 'drag', 'tiny']) {
      const r = new Roller(N, at); r.start(h); let t = 0, g = 0; for (; t < 20 && g < 1; t += 1 / fps) { if (how !== 'idle') r.drag((Math.sin(t * 5) > 0 ? -1 : 1) * (how === 'drag' ? 11 : 1.5) / fps); g = r.step(1 / fps); }
      if (how === 'idle') expect(g).toBeLessThan(0.7); else expect(`${fps} ${h} ${how} ${t < (how === 'drag' ? 6.5 : 20)}`).toBe(`${fps} ${h} ${how} true`);
    }
  });
});
