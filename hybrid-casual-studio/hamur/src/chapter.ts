// Chapter one, London: how the shop grows from one star to five, what every star opens, and how the coins for the next city come together. Pure rules, no pictures.
import type { Life } from './life.ts'; import { BASE, FREE_SHAPES } from './sell.ts';
/** what is counted: cutters, kinds in the album, orders delivered, friends who told three parts of their story, decorations, scenes of the story */
export type Goal = 'cut' | 'album' | 'order' | 'friend' | 'deco' | 'scene';
/** the next star: what has to be reached first, then what the work costs, and the one thing it opens */
export interface Star { price: number; opens: 'tea' | 'noon' | 'bike' | 'fame'; goals: readonly (readonly [Goal, number])[] }
export const STARS: readonly Star[] = [
  { price: 250, opens: 'tea', goals: [['cut', 5], ['order', 1], ['scene', 3]] },
  { price: 900, opens: 'noon', goals: [['album', 24], ['deco', 3], ['scene', 7]] },
  { price: 1900, opens: 'bike', goals: [['order', 6], ['friend', 3], ['scene', 11]] },
  { price: 3000, opens: 'fame', goals: [['album', 60], ['deco', 7], ['scene', 15]] },
];
export const TOP_STAR = STARS.length + 1;
/** Rome is paid in five parts; each one is something one can point at */
export const ROME = [['ticket', 800], ['rent', 1000], ['oven', 1300], ['tables', 1500], ['key', 1900]] as const;
export interface Shop { star?: number; rome?: number }
export const starOf = (s: Shop) => s.star ?? 1, romeOf = (s: Shop) => s.rome ?? 0;
export const count = (g: Goal, own: readonly string[], l: Life): number => g === 'cut' ? FREE_SHAPES.length + own.filter((k) => k in BASE).length : g === 'album' ? Object.keys(l.album).length : g === 'order' ? l.done : g === 'friend' ? Object.values(l.folk).filter((f) => f.step >= 3).length : g === 'deco' ? l.deco.length : l.scene;
export const nextStar = (s: Shop): Star | null => STARS[starOf(s) - 1] ?? null;
export const goalsMet = (s: Shop, own: readonly string[], l: Life) => { const n = nextStar(s); return !!n && n.goals.every(([g, v]) => count(g, own, l) >= v); };
/** the way to Rome is open when the shop has all its stars and the postcard has come */ export const POSTCARD = 17;
export const romeOpen = (s: Shop, l: Life) => starOf(s) >= TOP_STAR && l.scene > POSTCARD;
/** what a star of the shop changes in a day */
export const tea = (s: Shop) => starOf(s) >= 2, noon = (s: Shop) => starOf(s) >= 3, bike = (s: Shop) => starOf(s) >= 4, fame = (s: Shop) => starOf(s) >= 5;
export const more = (s: Shop) => (tea(s) ? 1 : 0) + (fame(s) ? 1 : 0); /** guests who come after the afternoon tray */ export const NOON = 4;
/** percent on every offer: people pay more in a place they have heard of */ export const known = (s: Shop) => [0, 0, 5, 10, 15, 25][starOf(s)]!;
/** somebody who liked a fresh cookie stays for tea; the nicer the shop, the bigger the tip */ export const tip = (s: Shop, l: Life, r: number, q: number, age: number) => (tea(s) && q >= 0.5 && age === 0 && r < 0.45 ? 3 + l.deco.length : 0);
/** which chapter of the story may be told at this star; the scenes after the feast belong to the way to Rome */
export const mayTell = (s: Shop, l: Life) => l.scene < 17 ? starOf(s) > (l.scene < 4 ? 0 : l.scene < 8 ? 1 : l.scene < 12 ? 2 : l.scene < 16 ? 3 : 4) : l.scene === POSTCARD ? fame(s) : l.scene === 18 ? romeOf(s) >= 3 : romeOf(s) >= ROME.length;
