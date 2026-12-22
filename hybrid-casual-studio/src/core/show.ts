/**
 * Daily show: one shared level per calendar day. Uses only integer maths from the seeded
 * random generator and the solver, so every phone builds exactly the same level.
 */
import { CAP, HIDDEN, createState, type LevelDef } from './rules';
import { makeRng, shuffle } from './rng';
import { solve } from './solver';
import { needOf } from './generator';

const EPOCH = Date.UTC(2026, 11, 21);
/** Show number for a local calendar date ("2026-12-21" = 1). */
export function showNumber(date: string): number {
  const [y, m, d] = date.split('-').map(Number);
  return Math.max(1, Math.round((Date.UTC(y, m - 1, d) - EPOCH) / 86400000) + 1);
}

export function buildShow(n: number): LevelDef {
  const rng = makeRng(n * 7919 + 17);
  const colors = 6 + (n % 3);
  for (let attempt = 0; attempt < 400; attempt++) {
    const palette = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8], rng).slice(0, colors);
    const bag = shuffle(palette.flatMap((c) => [c, c, c, c]), rng);
    const tubes: number[][] = [];
    for (let i = 0; i < colors; i++) tubes.push(bag.slice(i * CAP, (i + 1) * CAP));
    if (tubes.some((t) => t[0] === t[1] && t[1] === t[2] || t[1] === t[2] && t[2] === t[3])) continue;
    if (n % 2) tubes.forEach((t) => { t[0] |= HIDDEN; });
    tubes.push([], []);
    const def: LevelDef = { id: -n, tubes, soaked: [], moves: 0, stars: [0, 0], tag: 'normal' };
    const state = createState(def);
    const sol = solve(state, 120);
    if (!sol) continue;
    def.moves = needOf(state, sol.moves) + 5;
    return def;
  }
  throw new Error('show: no layout');
}
const EMOJI = ['❤️', '⭐', '💚', '💎', '💜', '🌸', '🧡', '🤍', '💙'];
/** Spoiler-free result: rockets in launch order, a dot where the chain broke. */
export function shareText(n: number, launches: { color: number; chain: number }[], score: number, won: boolean): string {
  const row = launches.map((l, i) => (i && l.chain === 1 ? '·' : '') + EMOJI[l.color]).join('');
  const best = Math.max(0, ...launches.map((l) => l.chain));
  return `Sortacular Daily Show #${n}\n${row}${won ? ' 🎆' : ' 💨'}\n🔗x${best}  ${score}`;
}
