// The rules of the stall: what a cookie costs, what it is worth, how it goes stale, what a guest wants and offers. No pictures here, so it can be tested.
import { type Guest, type Mood } from './crowd.ts';
export type Shape = 'heart' | 'star' | 'moon' | 'candy' | 'tree' | 'carrot' | 'crown' | 'man' | 'flower' | 'cloud' | 'apple' | 'fish' | 'bear' | 'fly'; /** plain, cocoa, strawberry, lemon, pistachio, marbled */ export type Dough = 'w' | 'c' | 's' | 'l' | 'n' | 'm'; export type Ice = 'pink' | 'white' | 'yellow' | 'choco' | 'blue' | 'purple';
/** q = how well it was made, 0 to 1; day = the day it was baked; pic = its picture */
/** what is strewn on it; none = the sugar pearls that are always there */ export type Top = 'tstar' | 'theart' | 'tnut' | 'tchip';
export interface Cookie { k: Shape; dough: Dough; ice: Ice; q: number; day: number; pic: string; top?: Top; /** two cookies with cream between them */ two?: boolean }
/** what a perfect cookie with plain dough and free icing is worth */
export const BASE: Record<Shape, number> = { heart: 20, star: 22, moon: 25, flower: 26, candy: 27, cloud: 28, apple: 29, tree: 30, fish: 31, carrot: 32, bear: 34, crown: 36, fly: 38, man: 42 };
/** what one cookie costs more with this, and how much more it is worth then: always clearly more than it costs */
export const COST = { c: 2, s: 2, l: 2, n: 3, m: 3, yellow: 1, choco: 2, blue: 2, purple: 2, tstar: 1, theart: 1, tnut: 2, tchip: 2 } as const, MORE = { c: 6, s: 7, l: 6, n: 9, m: 10, yellow: 4, choco: 6, blue: 6, purple: 7, tstar: 4, theart: 4, tnut: 6, tchip: 6 } as const;
const at = (o: Readonly<Record<string, number>>, k: string) => o[k] ?? 0;
export const costOf = (k: string) => at(COST, k), full = (c: Pick<Cookie, 'k' | 'dough' | 'ice' | 'top' | 'two'>) => Math.round((BASE[c.k] + at(MORE, c.dough)) * (c.two ? 1.7 : 1)) + at(MORE, c.ice) + at(MORE, c.top ?? '');
/** fresh, one day old, stale; after that it is gone */
export const AGE = [1, 0.85, 0.5], ageOf = (c: Pick<Cookie, 'day'>, day: number) => Math.max(0, day - c.day), alive = (c: Pick<Cookie, 'day'>, day: number) => ageOf(c, day) < AGE.length;
/** cutting, baking and icing, each from 0 to 1 */ export const quality = (cut: number, bake: number, ice: number) => Math.max(0.1, Math.min(1, 0.35 * cut + 0.3 * bake + 0.35 * ice));
export const starsOf = (q: number) => (q >= 0.85 ? 3 : q >= 0.6 ? 2 : 1);
export const value = (c: Cookie, day: number) => Math.max(1, Math.round(full(c) * (0.3 + 0.7 * c.q) * (AGE[ageOf(c, day)] ?? 0.5)));
/** how likely somebody takes it at all */
export const likes = (q: number, age: number, mood: Mood = 'fair') => (q >= 0.9 ? 0.98 : q >= 0.7 ? 0.88 : q >= 0.5 ? 0.76 : 0.2) * [1, 0.92, 0.45][Math.min(2, age)]! * (mood === 'picky' && q < 0.85 ? 0.7 : 1);
/** what a guest came for; no k = any good cookie */ export interface Wish { k?: Shape; ice?: Ice; dough?: Dough }
export type R = () => number; const pick = <T>(r: R, l: readonly T[]) => l[Math.floor(r() * l.length)]!;
export function wish(r: R, stock: readonly Cookie[], shapes: readonly Shape[]): Wish { const p = r(); if (p < 0.2 || !stock.length) return p < 0.2 ? {} : { k: pick(r, shapes) }; if (p < 0.72) { const c = pick(r, stock); return r() < 0.4 ? { k: c.k, ice: c.ice } : c.dough !== 'w' && r() < 0.5 ? { k: c.k, dough: c.dough } : { k: c.k }; } return { k: pick(r, shapes) }; }
/** 2 = just what was asked for, 1 = the right shape, 0 = something else */
const asks = (w: Wish) => !!(w.k || w.ice || w.dough); export const match = (w: Wish, c: Cookie) => (!asks(w) ? 1 : !w.k ? ((w.ice && w.ice !== c.ice) || (w.dough && w.dough !== c.dough) ? 0 : 2) : c.k !== w.k ? 0 : (w.ice && w.ice !== c.ice) || (w.dough && w.dough !== c.dough) ? 1 : w.ice || w.dough ? 2 : 1);
/** the cookie the guest points at: the best match, then the better one; -1 = nothing for this guest */
export function choose(r: R, w: Wish, stock: readonly Cookie[], day: number) { if (!stock.length) return -1; let b = -1, m = -1; stock.forEach((c, i) => { const s = match(w, c) * 10 + c.q * AGE[Math.min(2, ageOf(c, day))]!; if (s > m) { m = s; b = i; } }); return asks(w) && match(w, stock[b]!) === 0 && r() > 0.6 ? -1 : b; }
const SPAN: Record<Mood, [number, number]> = { kind: [1.0, 1.25], fair: [0.9, 1.08], haggler: [0.65, 0.88], picky: [0.9, 1.12] }, STAY: Record<Mood, number> = { kind: 0.6, fair: 0.6, haggler: 0.88, picky: 0.4 };
export interface Offer { i: number; coins: number; worth: number; m: number }
/** what the day adds to an offer, in percent */ export const extra = (o: Offer | null, pay: number): Offer | null => (o && pay ? { ...o, coins: Math.round(o.coins * (1 + pay / 100)) + 1 } : o);
export function offer(r: R, g: Pick<Guest, 'mood'>, w: Wish, stock: readonly Cookie[], day: number): Offer | null { const i = choose(r, w, stock, day); if (i < 0) return null; const c = stock[i]!, m = match(w, c), v = value(c, day), [a, b] = SPAN[g.mood]; return { i, m, worth: v, coins: Math.max(1, Math.round(v * (a + (b - a) * r()) * (m === 2 ? 1.2 : 1))) }; }
/** after "no": some offer more, once; null = the guest leaves */
export const again = (r: R, g: Pick<Guest, 'mood'>, o: Offer): number | null => (r() < STAY[g.mood] ? Math.max(o.coins + 1, Math.round(o.coins + (o.worth * 1.08 - o.coins) * (0.55 + 0.45 * r()))) : null);
/** guests on one day */ export const crowd = (day: number) => (day === 1 ? 4 : day < 4 ? 5 : day < 8 ? 6 : 7);
/** places in the case and on one tray */ export const ROOM = 8, TRAY = 4;
/** what can be bought in the evening: cutters, doughs, then icings and the pin, cheap things first; the last number is the star of the shop that brings it (chapter.ts) */
export const GOODS = [['flower', 35, 1], ['candy', 40, 1], ['cloud', 70, 1], ['apple', 110, 1], ['tree', 240, 2], ['fish', 290, 2], ['carrot', 480, 3], ['bear', 520, 3], ['crown', 720, 4], ['fly', 820, 4], ['man', 950, 4], ['s', 50, 1], ['c', 90, 1], ['l', 260, 2], ['n', 560, 3], ['m', 880, 4], ['choco', 55, 1], ['yellow', 75, 1], ['pin', 130, 1], ['tstar', 100, 1], ['blue', 220, 2], ['theart', 200, 2], ['bell', 280, 2], ['dome', 320, 2], ['purple', 420, 3], ['tchip', 450, 3], ['sand', 620, 3], ['tnut', 650, 4]] as const; export type Good = (typeof GOODS)[number][0];
export const FREE_SHAPES: readonly Shape[] = ['heart', 'star', 'moon'], FREE_ICE: readonly Ice[] = ['pink', 'white'];
export const shapesOf = (own: readonly string[]): Shape[] => (Object.keys(BASE) as Shape[]).filter((k) => FREE_SHAPES.includes(k) || own.includes(k)), icesOf = (own: readonly string[]): Ice[] => (['pink', 'white', 'yellow', 'choco', 'blue', 'purple'] as const).filter((k) => FREE_ICE.includes(k) || own.includes(k));
export const DOUGHS: readonly Dough[] = ['w', 's', 'c', 'l', 'n', 'm'], doughsOf = (own: readonly string[]) => DOUGHS.filter((k) => k === 'w' || own.includes(k));
export const TOPS: readonly Top[] = ['tstar', 'theart', 'tchip', 'tnut'], topsOf = (own: readonly string[]) => TOPS.filter((k) => own.includes(k));
/** a present from the master on the second morning */ export const GIFT = ['flower', 's'] as const;
const sort = (g: string) => (g in BASE ? 0 : (DOUGHS as readonly string[]).includes(g) ? 1 : 2);
/** three things on offer: the next cutter, the next dough, the next icing; when one kind is sold out, more of the others */
export const onSale = (own: readonly string[], star = 5) => { const l = GOODS.filter(([g, , t]) => t <= star && !own.includes(g)), a = [0, 1, 2].flatMap((n) => l.filter(([g]) => sort(g) === n).slice(0, 1)); return [...a, ...l.filter((g) => !a.includes(g))].slice(0, 3); };
