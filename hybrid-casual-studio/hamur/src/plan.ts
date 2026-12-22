// The order of the levels: the one-dough levels with the two-dough ones woven in from the eighth, and yellow and blue dough from the 22nd.
import type { Level } from './rules.ts';
import PLAIN from './levels.json' with { type: 'json' };
import COCOA from './cocoa.json' with { type: 'json' };
import COLOUR from './colour.json' with { type: 'json' };
import BOX from './boxes.json' with { type: 'json' };
const WEAVE = [8, 9, 11, 14, 17, 20, 23, 26, 29, 32, 36, 40, 43, 47, 51, 55];
export const COLOUR_AT = [22, 23, 25, 28, 31, 34];
export const LEVELS: Level[] = (() => { const a = (PLAIN as Level[]).slice(), b = (COCOA as Level[]).slice(), o: Level[] = []; while (a.length || b.length) o.push(b.length && (WEAVE.includes(o.length + 1) || !a.length) ? b.shift()! : a.shift()!); (COLOUR as Level[]).forEach((l, i) => o.splice(COLOUR_AT[i]! - 1, 0, l)); return o; })();
export const COCOA_AT = LEVELS.flatMap((l, i) => (/[cm]/.test(l.tone ?? '') ? [i + 1] : []));
/** the orders that wait behind a bread in the shop window: some cutters come as a pair, and only one of the two is baked */
export const BOXES = BOX as Level[];
/** after the last level the later ones come round again */
export const level = (i: number): Level => LEVELS[i < LEVELS.length ? i : 20 + ((i * 11) % (LEVELS.length - 20))]!;
export type Bake = 'golden' | 'light' | 'dark';
/** The colour a level is baked to. Every level gives up to three seals: the order, few kneads, the right colour. Missing one costs nothing. */
export const goals = (i: number): { bake: Bake } => ({ bake: i < 3 ? 'golden' : i % 6 === 3 ? 'light' : i % 6 === 5 ? 'dark' : 'golden' });
/** the three seals as bits, and how many of them there are in a list of levels */
export const ORDER = 1, FEW = 2, COLOUR_OK = 4, sealsIn = (a: number[]) => a.reduce((n, m) => n + (m & 1) + ((m >> 1) & 1) + ((m >> 2) & 1), 0);
/** how many seals open each bread of the window: two a level are enough to fill it with the last level */
export const NEED = [5, 12, 20, 32, 48, 68, 92, 120];
const GUESTS = ['nermin', 'can', 'elif', 'hasan', 'riza', 'defne', 'sevgi'];
/** the neighbour who picks the cookies up at the end */
export const guest = (i: number) => GUESTS[(i + Math.floor(i / 7) * 3) % 7]!;
