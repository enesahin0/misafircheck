/**
 * "Average player" stand-in used to balance levels. It sees only what a player sees
 * (mystery shells are unknown), looks one move ahead and makes noisy choices.
 * It is a tuning instrument, NOT a measurement of real players.
 */
import { CAP, applyMove, cloneState, colorOf, isHidden, isWon, topGroup, usefulMoves, type State } from './rules';
import type { Rng } from './rng';

function rate(s: State, from: number, to: number): number {
  const a = s.tubes[from], b = s.tubes[to];
  const g = topGroup(a), color = colorOf(a[a.length - 1]);
  const moved = Math.min(g, CAP - b.length);
  let v = 0;
  if (b.length) {
    const pure = topGroup(b) === b.length;
    v += 2 + moved * 0.6 + (pure ? 1.6 : 0);
    if (pure && b.length + moved === CAP) v += 6 + Math.min(s.chain, 4) * 0.6;
    if (moved < g) v -= 2.5;
  } else {
    v -= 1.2; // spends an empty tube
    v += moved * 0.5;
  }
  const rest = a.length - moved;
  if (rest === 0) v += 2.4; // frees a tube
  else if (moved === g) {
    const under = a[rest - 1];
    if (isHidden(under)) v += 0.9; // curiosity
    else {
      const c = colorOf(under);
      for (let i = 0; i < s.tubes.length; i++) {
        const t = s.tubes[i];
        if (i !== from && !s.soaked[i] && t.length && t.length < CAP && !isHidden(t[t.length - 1]) && colorOf(t[t.length - 1]) === c) { v += 1.3; break; }
      }
    }
  }
  for (let i = 0; i < s.tubes.length; i++) if (i !== from && i !== to && !s.soaked[i]) {
    const t = s.tubes[i];
    if (t.length && colorOf(t[t.length - 1]) === color && !isHidden(t[t.length - 1])) v += 0.35;
  }
  return v;
}

export interface BotRun {
  won: boolean;
  /** smallest starting move budget with which this exact run would have succeeded */
  need: number;
  /** same, but to have only N rockets left: used for near-miss statistics */
  needBySetsLeft: number[];
  used: number; refunds: number; score: number; maxChain: number;
}

export function playOut(start: State, rng: Rng, noise = 1.5, cap = 160): BotRun {
  const s = cloneState(start);
  s.moves = 100000;
  let used = 0, refunds = 0, need = 0;
  const needBySetsLeft: number[] = [];
  let lastF = -1, lastT = -1;
  const visits = new Map<string, number>();
  while (used < cap) {
    const opts = usefulMoves(s);
    if (!opts.length) break;
    let best = opts[0], bv = -Infinity;
    for (const o of opts) {
      let v = rate(s, o[0], o[1]) + noise * -Math.log(-Math.log(rng() + 1e-9) + 1e-9);
      if (o[0] === lastT && o[1] === lastF) v -= 6;
      if (v > bv) { bv = v; best = o; }
    }
    used++;
    need = Math.max(need, used - refunds);
    const r = applyMove(s, best[0], best[1]);
    refunds += r.refund;
    [lastF, lastT] = best;
    if (r.launched) needBySetsLeft[s.total - s.launched] = need;
    if (isWon(s)) break;
    const k = s.tubes.map((t) => t.join()).sort().join('|');
    const c = (visits.get(k) ?? 0) + 1;
    visits.set(k, c);
    if (c > 4) break; // going in circles = gave up
  }
  return { won: isWon(s), need, needBySetsLeft, used, refunds, score: s.score, maxChain: s.maxChain };
}
