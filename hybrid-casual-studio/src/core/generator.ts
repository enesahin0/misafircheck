import { CAP, HIDDEN, applyMove, cloneState, createState, type LevelDef, type State } from './rules';
import { makeRng, shuffle, type Rng } from './rng';
import { solve } from './solver';
import { playOut, type BotRun } from './bot';
import { paramsFor, type LevelParams } from './curve';

function layout(p: LevelParams, rng: Rng): { tubes: number[][]; soaked: number[] } | null {
  const palette = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8], rng).slice(0, p.colors);
  const bag: number[] = [];
  for (let i = 0; i < p.sets; i++) for (let k = 0; k < CAP; k++) bag.push(palette[i % p.colors]);
  shuffle(bag, rng);
  const tubes: number[][] = [];
  for (let i = 0; i < p.sets; i++) tubes.push(bag.slice(i * CAP, (i + 1) * CAP));
  for (const t of tubes) {
    let run = 1;
    for (let k = 1; k < CAP; k++) { run = t[k] === t[k - 1] ? run + 1 : 1; if (run > 2) return null; }
    for (let k = 0; k < CAP - 1; k++) if (rng() < p.hidden) t[k] |= HIDDEN;
  }
  for (let i = 0; i < p.empties; i++) tubes.push([]);
  const soaked = shuffle(Array.from({ length: p.sets }, (_, i) => i), rng).slice(0, p.soaked).sort((a, b) => a - b);
  return { tubes, soaked };
}

export interface Generated { def: LevelDef; par: number; runs: BotRun[]; stuckRate: number }

/** Smallest starting budget with which this exact solution succeeds, counting chain refunds. */
export function needOf(start: State, path: [number, number][]): number {
  const s = cloneState(start);
  let refunds = 0, need = 0;
  path.forEach(([f, t], i) => {
    need = Math.max(need, i + 1 - refunds);
    refunds += applyMove(s, f, t).refund;
  });
  return need;
}

const quantile = (sorted: number[], q: number) => sorted[Math.min(sorted.length - 1, Math.max(0, Math.ceil(q * sorted.length) - 1))];

/**
 * Builds level N: random layout -> prove solvable -> let the bot play it many times ->
 * set the move budget so that the bot's win rate lands on the curve's target.
 */
export function generateLevel(level: number, opts: { runs?: number; width?: number; tries?: number; seed?: number } = {}): Generated {
  const { runs = 60, width = 200, tries = 40, seed = 7919 } = opts;
  const p = paramsFor(level);
  const rng = makeRng(seed * 100003 + level * 7907);
  let best: Generated | null = null;
  for (let t = 0; t < tries * 20 && (!best || t < tries); t++) {
    const l = layout(p, rng);
    if (!l) continue;
    const draft: LevelDef = { id: level, tubes: l.tubes, soaked: l.soaked, moves: 999, stars: [0, 0], tag: p.tag };
    const state = createState(draft);
    const sol = solve(state, width);
    if (!sol) continue;
    const all = Array.from({ length: runs }, () => playOut(state, rng));
    const won = all.filter((r) => r.won);
    const stuckRate = 1 - won.length / runs;
    if (!won.length) continue;
    const needs = all.map((r) => (r.won ? r.need : 9999)).sort((a, b) => a - b);
    let moves = quantile(needs, p.target);
    if (moves >= 9999) moves = won.map((r) => r.need).sort((a, b) => a - b)[won.length - 1] + 1;
    // Never below what a careful player who uses chain refunds needs (plus one spare move).
    moves = Math.max(moves, needOf(state, sol.moves) + 1);
    const scores = won.filter((r) => r.need <= moves).map((r) => r.score + 50 * Math.max(0, moves + r.refunds - r.used)).sort((a, b) => a - b);
    const round = (v: number) => Math.round(v / 50) * 50;
    // 3 stars must always be reachable: never above the best score the bot actually got.
    const top = scores[scores.length - 1] ?? 200;
    const s3 = Math.min(top, round(quantile(scores, 0.75) ?? 200));
    const s2 = Math.min(s3 - 50, round(quantile(scores, 0.3) ?? 100));
    const g: Generated = { def: { ...draft, moves, stars: [s2, s3] }, par: sol.moves.length, runs: all, stuckRate };
    // Dead ends feel unfair; running out of moves feels fair. Prefer the layout with the fewest dead ends.
    if (!best || stuckRate < best.stuckRate) best = g;
    if (best.stuckRate <= 0.04) break;
  }
  if (!best) throw new Error(`Level ${level}: no solvable layout found`);
  return best;
}
