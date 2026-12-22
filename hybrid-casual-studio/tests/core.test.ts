import { describe, expect, it } from 'vitest';
import levels from '../src/data/levels.json';
import { CAP, FUSE_MOVES, HIDDEN, addTube, applyMove, canPour, colorOf, createState, isWon, neighbours, starsFor, topGroup, type LevelDef } from '../src/core/rules';
import { solve } from '../src/core/solver';
import { generateLevel, needOf } from '../src/core/generator';
import { buildShow, shareText, showNumber } from '../src/core/show';

const def = (tubes: number[][], moves = 20, soaked: number[] = []): LevelDef => ({ id: 1, tubes, moves, soaked, stars: [100, 200], tag: 'normal' });
const all = levels as unknown as LevelDef[];

describe('rules', () => {
  it('pours the whole top group and respects capacity', () => {
    const s = createState(def([[1, 2, 2], [3, 2, 2], []]));
    expect(topGroup(s.tubes[0])).toBe(2);
    const r = applyMove(s, 0, 1);
    expect(r.count).toBe(1);
    expect(s.tubes).toEqual([[1, 2], [3, 2, 2, 2], []]);
    expect(s.moves).toBe(19);
  });
  it('rejects wrong colours, full tubes and soaked tubes', () => {
    const s = createState(def([[1], [2], [1, 1, 1, 2], [1]], 9, [3]));
    expect(canPour(s, 0, 1)).toBe(false);
    expect(canPour(s, 1, 2)).toBe(false);
    expect(canPour(s, 0, 3)).toBe(false);
    expect(canPour(s, 0, 0)).toBe(false);
  });
  it('launches four of a kind, frees the tube and lights the fuse', () => {
    const s = createState(def([[1, 1, 1], [1], [2, 2]]));
    const r = applyMove(s, 1, 0);
    expect(r.launched).toBe(true);
    expect(s.tubes[0]).toEqual([]);
    expect([s.chain, s.fuse, s.score]).toEqual([1, FUSE_MOVES, 100]);
  });
  it('gives moves back for chains and doubles points in the finale', () => {
    const s = createState(def([[1, 1, 1], [1], [2, 2, 2], [2], [3, 3, 3], [3], [4, 4, 4], [4]], 10));
    const refunds = [applyMove(s, 1, 0), applyMove(s, 3, 2), applyMove(s, 5, 4), applyMove(s, 7, 6)].map((r) => r.refund);
    expect(refunds).toEqual([0, 1, 1, 2]);
    expect(s.moves).toBe(10);
    expect(s.score).toBe(100 + 200 + 300 + 800);
    expect(isWon(s)).toBe(true);
  });
  it('breaks the chain after the fuse burns out', () => {
    const s = createState(def([[1, 1, 1], [1], [2, 3], [], [3]]));
    applyMove(s, 1, 0);
    expect(applyMove(s, 2, 3).chainBroken).toBe(false);
    expect(applyMove(s, 3, 1).chainBroken).toBe(false);
    expect(applyMove(s, 1, 3).chainBroken).toBe(true);
    expect(s.chain).toBe(0);
  });
  it('reveals a mystery shell when it reaches the top', () => {
    const s = createState(def([[1 | HIDDEN, 2], [2]]));
    expect(applyMove(s, 0, 1).revealed).toBe(true);
    expect(s.tubes[0]).toEqual([1]);
  });
  it('dries only direct neighbours', () => {
    const s = createState(def([[1, 1, 1], [2], [3], [1]], 9, [1, 2]));
    expect(neighbours(s, 0)).toEqual([1]);
    expect(applyMove(s, 3, 0).dried).toEqual([1]);
    expect(s.soaked).toEqual([false, false, true, false]);
  });
  it('keeps old neighbours when a tube is added', () => {
    const s = createState(def(Array.from({ length: 8 }, () => [1])));
    const before = neighbours(s, 2);
    const i = addTube(s);
    expect(neighbours(s, 2)).toEqual(before);
    expect(s.tubes[i]).toEqual([]);
  });
});

describe('shipped levels', () => {
  it('has 200 levels with correct ids', () => expect(all.map((l) => l.id)).toEqual(Array.from({ length: 200 }, (_, i) => i + 1)));
  it('every colour appears in complete sets of four and nothing starts finished', () => {
    for (const l of all) {
      const n = new Map<number, number>();
      l.tubes.flat().forEach((s) => n.set(colorOf(s), (n.get(colorOf(s)) ?? 0) + 1));
      for (const v of n.values()) expect(v % CAP).toBe(0);
      for (const t of l.tubes) expect(t.length === CAP && t.every((s) => colorOf(s) === colorOf(t[0]))).toBe(false);
    }
  });
  it('star thresholds are ordered', () => { for (const l of all) { expect(l.stars[1]).toBeGreaterThan(l.stars[0]); expect(starsFor(l, l.stars[1])).toBe(3); } });
});

describe('endless and daily', () => {
  it('generates levels beyond 200 that can be won', () => {
    for (const n of [201, 260, 500]) {
      const { def: d } = generateLevel(n, { runs: 24, width: 80, tries: 4 });
      const s = createState(d), sol = solve(s, 200)!;
      expect(needOf(s, sol.moves)).toBeLessThanOrEqual(d.moves);
    }
  });
  it('daily show is identical every time and solvable', () => {
    for (const n of [1, 2, 3, 40, 365]) {
      const a = buildShow(n), s = createState(a);
      expect(a).toEqual(buildShow(n));
      expect(needOf(s, solve(s, 200)!.moves)).toBeLessThanOrEqual(a.moves);
    }
  });
  it('numbers days and builds the share text', () => {
    expect(showNumber('2026-12-21')).toBe(1);
    expect(showNumber('2027-01-01')).toBe(12);
    expect(shareText(3, [{ color: 0, chain: 1 }, { color: 3, chain: 2 }, { color: 1, chain: 1 }], 900, true)).toContain('❤️💎·⭐ 🎆');
  });
});
