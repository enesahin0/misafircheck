// What time of the year it really is. The shop, the street in the window, the weather, the guests and the menu dress for it.
// A new season = one line in SEASONS, one card in cards.ts (id 'f_' + id), one picture st_d_<deco>.webp (art/deco.py) and one ev_* icon. Nothing else has to change.
import type { Shape } from './sell.ts';
/** autumn, winter, spring, summer */ export type Time = 'a' | 'w' | 'p' | 'u';
export type Sky = 'rain' | 'snow' | 'petals' | 'leaves';
export type Hat = 'witch' | 'santa' | 'party' | 'bunny';
export interface Season {
  id: string; /** is it on that day? */ on: (d: Date) => boolean; /** what hangs in the shop, a picture st_d_* */ deco: string; /** another picture under it: what is different outside */ out?: string;
  /** what comes down in the street, and on how many of ten days */ sky?: Sky; often?: number; /** what many guests wear */ hat?: Hat; /** a cutter from the chef, so that everybody can bake for it */ give?: Shape; /** where it is celebrated; elsewhere `other` comes in its place */ only?: readonly string[]; other?: string;
}
const day = (y: number, m: number, d: number) => new Date(y, m - 1, d, 12), DAY = 864e5;
/** between two days of the year, both included; it may run over New Year */
const span = (m0: number, d0: number, m1: number, d1: number) => (d: Date) => { const n = (d.getMonth() + 1) * 100 + d.getDate(), a = m0 * 100 + d0, b = m1 * 100 + d1; return a <= b ? n >= a && n <= b : n >= a || n <= b; };
const around = (when: (y: number) => Date | null, before: number, after: number) => (d: Date) => { const w = when(d.getFullYear()); if (!w) return false; const n = Math.round((day(d.getFullYear(), d.getMonth() + 1, d.getDate()).getTime() - w.getTime()) / DAY); return n >= -before && n <= after; };
/** the nth weekday of a month: 0 = Sunday */ const nth = (y: number, m: number, wd: number, n: number) => { const f = day(y, m, 1).getDay(); return day(y, m, 1 + ((wd - f + 7) % 7) + (n - 1) * 7); };
export const easter = (y: number) => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, h = (19 * a + b - (b >> 2) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * (c >> 2) - h - (c % 4)) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114; return day(y, Math.floor(n / 31), (n % 31) + 1); };
/** the first day of the lunar year; it follows the moon, so it stands in a list */ const LUNAR: Record<number, [number, number]> = { 2026: [2, 17], 2027: [2, 6], 2028: [1, 26], 2029: [2, 13], 2030: [2, 3], 2031: [1, 23], 2032: [2, 11], 2033: [1, 31], 2034: [2, 19], 2035: [2, 8], 2036: [1, 28] };
/** the first one that fits is on, so the short ones stand before the long ones */
export const SEASONS: readonly Season[] = [
  { id: 'xmas', on: span(12, 1, 12, 26), deco: 'pine', out: 'snow', sky: 'snow', often: 6, hat: 'santa', give: 'man' },
  { id: 'year', on: span(12, 27, 1, 4), deco: 'party', out: 'snow', sky: 'snow', often: 4, hat: 'party' },
  { id: 'love', on: span(2, 9, 2, 14), deco: 'hearts' },
  { id: 'lunar', on: around((y) => (LUNAR[y] ? day(y, ...LUNAR[y]) : null), 3, 10), deco: 'lunar' },
  { id: 'egg', on: around(easter, 12, 1), deco: 'eggs', hat: 'bunny', give: 'carrot' },
  { id: 'blossom', on: span(3, 20, 4, 20), deco: 'sakura', sky: 'petals', often: 6, give: 'flower' },
  { id: 'mum', on: around((y) => nth(y, 5, 0, 2), 7, 0), deco: 'bloom', give: 'flower' },
  { id: 'sum', on: span(6, 20, 7, 14), deco: 'lanterns', give: 'fish' },
  { id: 'world', on: span(8, 1, 8, 14), deco: 'world', hat: 'party' },
  { id: 'school', on: span(8, 22, 9, 12), deco: 'base' },
  { id: 'hall', on: span(10, 8, 10, 31), deco: 'spooky', sky: 'leaves', often: 4, hat: 'witch', give: 'candy' },
  { id: 'thanks', on: (d) => { const f = nth(d.getFullYear(), 11, 4, 4); return d.getMonth() === 10 && d.getDate() >= 8 && d.getDate() <= f.getDate() + 1; }, deco: 'harvest', sky: 'leaves', often: 5, give: 'apple', only: ['US', 'CA'], other: 'harvest' },
  { id: 'harvest', on: () => false, deco: 'harvest', sky: 'leaves', often: 5, give: 'apple' },
];
export const seasonById = (id: string) => SEASONS.find((s) => s.id === id) ?? null;
/** the country out of the language of the phone: en-US -> US */ export const landOf = (l: string) => /-([A-Za-z]{2})\b/.exec(l)?.[1]?.toUpperCase() ?? '';
export function seasonOn(d: Date, land = 'US'): Season | null { const s = SEASONS.find((x) => x.on(d)) ?? null; return s?.only && !s.only.includes(land) ? seasonById(s.other ?? '') : s; }
export const timeOn = (d: Date): Time => (['w', 'w', 'p', 'p', 'p', 'u', 'u', 'u', 'a', 'a', 'a', 'w'] as const)[d.getMonth()]!;
/** everything the game needs to know about today */ export interface Now { time: Time; season: Season | null }
export const nowOn = (d: Date, land?: string): Now => ({ time: timeOn(d), season: seasonOn(d, land) });
/** the weather of a day in the shop: what the card says, otherwise what fits the season */
export const skyOn = (n: Now, dice: number, card?: Sky): Sky | null => card ?? (n.season?.sky && dice * 10 < (n.season.often ?? 0) ? n.season.sky : null);
