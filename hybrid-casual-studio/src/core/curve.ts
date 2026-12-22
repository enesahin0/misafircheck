/** Difficulty curve: a 10-level sawtooth per city, slowly rising, with relief after each peak. */
export interface LevelParams {
  colors: number;
  /** rockets to launch; a colour can appear twice when sets > colors */
  sets: number;
  empties: number;
  /** share of non-top shells that start as mystery shells */
  hidden: number;
  soaked: number;
  /** target win rate for the balance bot */
  target: number;
  tag: 'easy' | 'normal' | 'hard' | 'finale';
}

const TOOTH = [0.95, 0.9, 0.85, 0.78, 0.6, 0.94, 0.86, 0.78, 0.68, 0.5];
const TAGS = ['easy', 'normal', 'normal', 'normal', 'hard', 'easy', 'normal', 'normal', 'normal', 'finale'] as const;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** Levels 1-12 are written by hand because they teach the game. */
const INTRO: LevelParams[] = [
  { colors: 2, sets: 2, empties: 1, hidden: 0, soaked: 0, target: 1, tag: 'easy' },
  { colors: 3, sets: 3, empties: 2, hidden: 0, soaked: 0, target: 1, tag: 'easy' },
  { colors: 3, sets: 4, empties: 2, hidden: 0, soaked: 0, target: 1, tag: 'easy' },
  { colors: 4, sets: 4, empties: 2, hidden: 0, soaked: 0, target: 0.98, tag: 'normal' },
  { colors: 4, sets: 5, empties: 2, hidden: 0, soaked: 0, target: 0.92, tag: 'normal' },
  { colors: 4, sets: 4, empties: 2, hidden: 0.35, soaked: 0, target: 0.98, tag: 'easy' },
  { colors: 5, sets: 5, empties: 2, hidden: 0, soaked: 0, target: 0.9, tag: 'normal' },
  { colors: 5, sets: 5, empties: 2, hidden: 0.3, soaked: 0, target: 0.86, tag: 'normal' },
  { colors: 5, sets: 6, empties: 2, hidden: 0, soaked: 0, target: 0.8, tag: 'normal' },
  { colors: 6, sets: 6, empties: 2, hidden: 0.2, soaked: 0, target: 0.65, tag: 'finale' },
  { colors: 4, sets: 5, empties: 2, hidden: 0, soaked: 1, target: 0.96, tag: 'easy' },
  { colors: 5, sets: 6, empties: 2, hidden: 0, soaked: 1, target: 0.9, tag: 'normal' },
];

export function paramsFor(level: number): LevelParams {
  if (level <= INTRO.length) return INTRO[level - 1];
  const p = (level - 1) % 10;
  const city = Math.floor((level - 1) / 10); // 1, 2, 3...
  const tag = TAGS[p];
  const bump = tag === 'finale' ? 2 : tag === 'hard' ? 1 : tag === 'easy' ? -1 : p >= 7 ? 1 : 0;
  const sets = clamp(5 + Math.min(3, Math.floor(city * 0.6)) + bump, 5, 10);
  const colors = clamp(sets - (level % 3 === 0 ? 1 : 0) - (sets > 9 ? 1 : 0), 4, 9);
  const mode = (level + city) % 4; // rotates which obstacle is on stage
  const hidden = tag === 'easy' ? 0 : mode === 0 || mode === 3 ? clamp(0.2 + city * 0.03, 0, 0.5) : 0;
  const soaked = tag === 'easy' ? 0 : mode === 1 || mode === 3 ? clamp(1 + Math.floor(city / 4), 1, 2) : 0;
  const ease = city <= 2 ? 0.05 : 0;
  // A soaked tube takes space away; on big boards a third empty tube keeps dead ends rare.
  const empties = soaked && sets >= 7 ? 3 : 2;
  return { colors, sets, empties, hidden, soaked, target: clamp(TOOTH[p] + ease, 0, 0.97), tag };
}
