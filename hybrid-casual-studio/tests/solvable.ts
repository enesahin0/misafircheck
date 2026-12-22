import { expect, it } from 'vitest';
import levels from '../src/data/levels.json';
import { applyMove, canPour, createState, isPointless, isWon, type LevelDef } from '../src/core/rules';
import { needOf } from '../src/core/generator';
import { solve } from '../src/core/solver';

/** The 200 levels are checked in four files so the test runner can use every CPU core. */
export function checkLevels(part: number): void {
  const mine = (levels as unknown as LevelDef[]).filter((l) => l.id % 4 === part);
  it(`levels with id % 4 = ${part} can be finished inside the move budget, without boosters`, { timeout: 90000 }, () => {
    expect(mine.length).toBe(50);
    for (const l of mine) {
      const s = createState(l), sol = solve(s, 200);
      expect(sol, `level ${l.id}`).not.toBeNull();
      expect(needOf(s, sol!.moves), `level ${l.id}`).toBeLessThanOrEqual(l.moves);
      for (const [f, t] of sol!.moves) {
        expect(canPour(s, f, t) && !isPointless(s, f, t)).toBe(true);
        applyMove(s, f, t);
        expect(s.moves).toBeGreaterThanOrEqual(0);
      }
      expect(isWon(s)).toBe(true);
    }
  });
}
