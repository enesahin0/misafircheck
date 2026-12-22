/**
 * Pure game rules. No rendering, no DOM: the game, the solver, the balance bot and
 * the unit tests all run on exactly this code.
 *
 * A shell is a small int: low 4 bits = colour, bit 16 = "mystery" (hidden until exposed).
 */
export const CAP = 4;
export const HIDDEN = 16;
export const FUSE_MOVES = 3;
export const FINALE_CHAIN = 4;
export const LAUNCH_POINTS = 100;
export const LEFTOVER_POINTS = 50;

export const colorOf = (s: number) => s & 15;
export const isHidden = (s: number) => (s & HIDDEN) !== 0;

export interface LevelDef {
  id: number;
  /** bottom -> top */
  tubes: number[][];
  /** indices of soaked tubes: unusable until a neighbour launches */
  soaked: number[];
  moves: number;
  /** score needed for 2 and 3 stars */
  stars: [number, number];
  tag: 'easy' | 'normal' | 'hard' | 'finale';
}

export interface Slot { row: number; col: number }

export interface State {
  tubes: number[][];
  soaked: boolean[];
  slots: Slot[];
  moves: number;
  chain: number;
  fuse: number;
  maxChain: number;
  score: number;
  launched: number;
  total: number;
}

export interface MoveResult {
  count: number;
  color: number;
  launched: boolean;
  /** chain length after this move */
  chain: number;
  refund: number;
  finale: boolean;
  points: number;
  /** tube indices dried by the shockwave */
  dried: number[];
  /** true when a running chain just died on this move */
  chainBroken: boolean;
  /** source tube's new top shell was revealed */
  revealed: boolean;
}

export function layoutSlots(n: number): Slot[] {
  const slots: Slot[] = [];
  const first = n <= 5 ? n : Math.ceil(n / 2);
  for (let i = 0; i < n; i++) slots.push(i < first ? { row: 0, col: i } : { row: 1, col: i - first });
  return slots;
}

export function createState(def: LevelDef): State {
  const shells = def.tubes.reduce((a, t) => a + t.length, 0);
  return {
    tubes: def.tubes.map((t) => t.slice()),
    soaked: def.tubes.map((_, i) => def.soaked.includes(i)),
    slots: layoutSlots(def.tubes.length),
    moves: def.moves,
    chain: 0, fuse: 0, maxChain: 0, score: 0, launched: 0,
    total: shells / CAP,
  };
}

export function cloneState(s: State): State {
  return { ...s, tubes: s.tubes.map((t) => t.slice()), soaked: s.soaked.slice(), slots: s.slots.slice() };
}

/** How many shells move together from the top of a tube. */
export function topGroup(tube: number[]): number {
  const n = tube.length;
  if (!n) return 0;
  const top = tube[n - 1];
  let k = 1;
  while (k < n && tube[n - 1 - k] === top) k++; // a hidden shell never equals a visible one
  return k;
}

export function canPour(s: State, from: number, to: number): boolean {
  if (from === to || s.soaked[from] || s.soaked[to]) return false;
  const a = s.tubes[from], b = s.tubes[to];
  if (!a.length || b.length >= CAP) return false;
  return !b.length || colorOf(b[b.length - 1]) === colorOf(a[a.length - 1]);
}

/** Legal but useless: moving a single-colour tube into an empty one. */
export function isPointless(s: State, from: number, to: number): boolean {
  return s.tubes[to].length === 0 && topGroup(s.tubes[from]) === s.tubes[from].length;
}

export function usefulMoves(s: State): [number, number][] {
  const out: [number, number][] = [];
  let emptySeen = false;
  const n = s.tubes.length;
  for (let f = 0; f < n; f++) {
    if (!s.tubes[f].length || s.soaked[f]) continue;
    emptySeen = false;
    for (let t = 0; t < n; t++) {
      if (!canPour(s, f, t) || isPointless(s, f, t)) continue;
      if (!s.tubes[t].length) { if (emptySeen) continue; emptySeen = true; }
      out.push([f, t]);
    }
  }
  return out;
}

export const isWon = (s: State) => s.tubes.every((t) => t.length === 0);
export const isStuck = (s: State) => !isWon(s) && usefulMoves(s).length === 0;

export function neighbours(s: State, i: number): number[] {
  const a = s.slots[i];
  const out: number[] = [];
  s.slots.forEach((b, j) => {
    if (Math.abs(a.row - b.row) + Math.abs(a.col - b.col) === 1) out.push(j);
  });
  return out;
}

export const refundFor = (chain: number) => (chain >= FINALE_CHAIN ? 2 : chain >= 2 ? 1 : 0);

/** Applies a legal move in place. */
export function applyMove(s: State, from: number, to: number): MoveResult {
  const a = s.tubes[from], b = s.tubes[to];
  const color = colorOf(a[a.length - 1]);
  const count = Math.min(topGroup(a), CAP - b.length);
  for (let i = 0; i < count; i++) b.push(a.pop()!);
  s.moves--;

  let revealed = false;
  if (a.length && isHidden(a[a.length - 1])) { a[a.length - 1] &= 15; revealed = true; }

  const launched = b.length === CAP && b.every((x) => colorOf(x) === color);
  const dried: number[] = [];
  let refund = 0, points = 0, chainBroken = false;
  if (launched) {
    b.length = 0;
    s.launched++;
    s.chain++;
    s.fuse = FUSE_MOVES;
    s.maxChain = Math.max(s.maxChain, s.chain);
    refund = refundFor(s.chain);
    s.moves += refund;
    points = LAUNCH_POINTS * s.chain * (s.chain >= FINALE_CHAIN ? 2 : 1);
    s.score += points;
    for (const j of neighbours(s, to)) if (s.soaked[j]) { s.soaked[j] = false; dried.push(j); }
  } else if (s.chain > 0 && --s.fuse <= 0) {
    s.chain = 0; s.fuse = 0; chainBroken = true;
  }
  return { count, color, launched, chain: s.chain, refund, finale: s.chain >= FINALE_CHAIN, points, dried, chainBroken, revealed };
}

export function addTube(s: State): number {
  const r0 = s.slots.filter((x) => x.row === 0).length;
  const r1 = s.slots.length - r0;
  s.slots.push(r1 === 0 && r0 < 5 ? { row: 0, col: r0 } : r1 <= r0 ? { row: 1, col: r1 } : { row: 0, col: r0 });
  s.tubes.push([]);
  s.soaked.push(false);
  return s.tubes.length - 1;
}

export function starsFor(def: LevelDef, score: number): number {
  return score >= def.stars[1] ? 3 : score >= def.stars[0] ? 2 : 1;
}
