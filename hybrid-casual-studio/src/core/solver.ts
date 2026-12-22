/** Beam-search solver. Proves a level can be finished and gives a short (near-optimal) solution. */
import { applyMove, cloneState, colorOf, isWon, usefulMoves, type State } from './rules';

/** Lower is closer to done: counts colour changes inside tubes plus same colours split across tubes. */
export function disorder(s: State): number {
  let h = 0;
  const bottoms = new Array<number>(16).fill(0);
  for (let i = 0; i < s.tubes.length; i++) {
    const t = s.tubes[i];
    if (!t.length) continue;
    for (let k = 1; k < t.length; k++) if (colorOf(t[k]) !== colorOf(t[k - 1])) h++;
    bottoms[colorOf(t[0])]++;
    if (s.soaked[i]) h += 1;
  }
  for (const b of bottoms) if (b > 1) h += b - 1;
  return h;
}

function key(s: State, positional: boolean): string {
  const parts = s.tubes.map((t, i) => String.fromCharCode(...t.map((x) => 65 + colorOf(x))) + (s.soaked[i] ? '!' : ''));
  if (!positional) parts.sort();
  return parts.join('|');
}

export interface Solution { moves: [number, number][] }

export function solve(start: State, width = 400, maxDepth = 120): Solution | null {
  interface Node { s: State; h: number; prev: Node | null; mv: [number, number] | null }
  const root = cloneState(start);
  root.moves = 9999;
  if (isWon(root)) return { moves: [] };
  const seen = new Set<string>([key(root, root.soaked.some(Boolean))]);
  let beam: Node[] = [{ s: root, h: disorder(root), prev: null, mv: null }];
  for (let d = 0; d < maxDepth && beam.length; d++) {
    const next: Node[] = [];
    for (const node of beam) {
      for (const mv of usefulMoves(node.s)) {
        const s = cloneState(node.s);
        applyMove(s, mv[0], mv[1]);
        const child: Node = { s, h: disorder(s), prev: node, mv };
        if (isWon(s)) {
          const moves: [number, number][] = [];
          for (let n: Node | null = child; n && n.mv; n = n.prev) moves.push(n.mv);
          return { moves: moves.reverse() };
        }
        const k = key(s, s.soaked.some(Boolean));
        if (seen.has(k)) continue;
        seen.add(k);
        next.push(child);
      }
    }
    next.sort((a, b) => a.h - b.h);
    beam = next.length > width ? next.slice(0, width) : next;
  }
  return null;
}
