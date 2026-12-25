// The engine of Cookie Street: it remembers what happened and chooses what happens next. Pure rules, no pictures, so years can be played in a test.
import { dice } from './crowd.ts'; import { CARDS, type Card, type Want } from './cards.ts'; import { FOLK, type Folk, STEPS, person } from './folk.ts';
import type { Now } from './season.ts'; import { type Cookie, type Shape, type Wish, starsOf } from './sell.ts';
export interface Order { who: Folk; want: Want; n: number; got: number; /** what the cookies in the box are worth */ sum: number; card: string }
export interface Life {
  /** the joy of the street, from every cookie that made somebody happy */ joy: number; /** scenes of the story that were seen, and when the last one was */ scene: number; at: number;
  /** cards that were played: how often and when last */ seen: Record<string, [number, number]>; /** the card of today */ card: string; /** the day the card was drawn for */ day: number; last: string; order: Order | null; done: number; ordered: number;
  /** what each neighbour bought, how far their story is, and the last cookie */ folk: Partial<Record<Folk, { n: number; day: number; step: number; k?: Shape; dough?: Cookie['dough']; q?: number }>>;
  /** every kind of cookie that was made: shape + dough -> the most stars */ album: Record<string, number>; prize: number; /** what decorates the shop */ deco: string[];
}
export const newLife = (): Life => ({ joy: 0, scene: 0, at: 1, seen: {}, card: '', day: 0, last: '', order: null, done: 0, ordered: -9, folk: {}, album: {}, prize: 0, deco: [] });
/** the story of the street; the last three belong to the way to Rome (chapter.ts) */ export const STREET = 17, SCENES = 20;
/** so much joy is needed for the next picture of the story; a good day brings about fifteen */ export const needs = (scene: number) => (scene >= STREET ? 0 : Math.round(12 + 16 * scene + 0.7 * scene * scene));
/** 0 to 1: how near the next scene is */ export const near = (l: Life) => { if (l.scene >= STREET) return 1; const a = l.scene ? needs(l.scene - 1) : 0, b = needs(l.scene); return Math.max(0, Math.min(1, (l.joy - a) / (b - a))); };
/** is the next part of the story told this morning? never on two days running */ export const sceneDue = (l: Life, day: number, may = true) => may && l.scene < SCENES && l.joy >= needs(l.scene) && day >= l.at + 2 && day > 1;
/** what the player is able to bake */ export interface Can { shapes: readonly string[]; ices: readonly string[]; doughs: readonly string[] }
export const able = (w: Want | undefined, c: Can) => !w || ((!w.k || c.shapes.includes(w.k)) && (!w.ice || c.ices.includes(w.ice)) && (!w.dough || c.doughs.includes(w.dough)));
export const cardOf = (id: string): Card | undefined => CARDS.find((c) => c.id === id);
const COOL = 13; /** while a season lasts its card comes again after so many days */ export const FEAST = 7;
/** the cards that may come on this day */
export function choices(l: Life, day: number, can: Can, now: Now, bike = false): Card[] {
  const last = cardOf(l.last), t = now.time, busy = (last?.crowd ?? 0) >= 2; return CARDS.filter((c) => c.tag !== 'feast' && (!c.time || c.time === t) && (c.from ?? 0) <= l.scene && able(c.want, can) && !(c.id in l.seen && day - l.seen[c.id]![1] < (c.rest ?? COOL)) && c.tag !== last?.tag
    && /* after a full day a calm one */ !(busy && (c.crowd ?? 0) > 0) && (!c.order || (!l.order && day - l.ordered >= (bike ? 2 : 3) && day > 2)));
}
/** the card of a day: a season begins with its own card; otherwise something that has not been seen for long, and sometimes nothing at all */
export function dawn(l: Life, day: number, seed: number, can: Can, now: Now, quiet = false, bike = false): Card | null {
  if (l.day === day) return cardOf(l.card) ?? null; l.last = l.card; const r = dice(seed + day * 977 + 3); const f = now.season ? cardOf('f_' + now.season.id) : undefined, was = f && l.seen[f.id]; let c: Card | undefined = f && day > 2 && !quiet && (!was || day - was[1] >= FEAST) ? f : undefined; if (c && !able(c.want, can)) c = { ...c, want: undefined };
  if (!c && day > 1 && !quiet) { const L = choices(l, day, can, now, bike), W = L.map((x) => (x.order ? (day - l.ordered > 5 ? 5 : 2.5) : 1) / (1 + 2 * (l.seen[x.id]?.[0] ?? 0))), sum = W.reduce((a, b) => a + b, 0); if (L.length && (r() > 0.22 || day === 2)) { let s = r() * sum; c = L[L.length - 1]; for (let i = 0; i < L.length; i++) if ((s -= W[i]!) < 0) { c = L[i]; break; } } }
  l.day = day; l.card = c?.id ?? ''; if (!c) return null; const o = l.seen[c.id] ?? [0, 0]; l.seen[c.id] = [o[0] + 1, day]; if (c.order) { l.order = { who: c.order.who, want: { ...c.want }, n: c.order.n, got: 0, sum: 0, card: c.id }; l.ordered = day; } return c;
}
/** what a feast card asks for counts only when it can be baked */ export const wanted = (c: Card | null | undefined, can: Can) => (c?.want && !c.order && able(c.want, can) ? c.want : null);
export const fits = (w: Want, c: Pick<Cookie, 'k' | 'ice' | 'dough'>) => (!w.k || w.k === c.k) && (!w.ice || w.ice === c.ice) && (!w.dough || w.dough === c.dough);
/** a cookie for somebody's order must be a decent one */ export const good = (c: Pick<Cookie, 'q'>) => c.q >= 0.55;
/** puts what fits into the box of the order; returns which ones went there */
export function box<C extends Cookie>(l: Life, out: readonly C[], worth: (c: C) => number): C[] { const o = l.order; if (!o) return []; const t: C[] = []; for (const c of out) if (o.got < o.n && fits(o.want, c) && good(c)) { o.got++; o.sum += worth(c); t.push(c); } return t; }
/** a full box pays better than single cookies, a big one most of all */ export const price = (o: Order, bike = false) => Math.round(o.sum * ((o.n >= 6 ? 1.5 : 1.35) + (bike ? 0.35 : 0)));
export function deliver(l: Life) { const o = l.order!; l.joy += 4 + o.n * 2; l.done++; l.order = null; return o; }
/** which neighbours come today, and as which guest of the day; the one who was away longest comes first */
export function visits(l: Life, day: number, seed: number, crowd: number): (Folk | null)[] {
  const r = dice(seed + day * 613 + 11), P = FOLK.filter((p) => p.from <= l.scene && day - (l.folk[p.id]?.day ?? -99) >= 2).map((p) => ({ id: p.id, w: Math.min(12, day - (l.folk[p.id]?.day ?? -6)) + r() * 6 })).sort((a, b) => b.w - a.w), n = day < 2 ? 0 : day < 9 ? 1 : 2, o: (Folk | null)[] = Array.from({ length: Math.max(1, crowd) }, () => null);
  for (const p of P.slice(0, n)) { let i = Math.floor(r() * o.length); while (o[i]) i = (i + 1) % o.length; o[i] = p.id; } return o;
}
/** what a neighbour asks for: something they love, if it lies in the case; otherwise what they love and can be baked, or anything */
export function longing(id: Folk, r: () => number, stock: readonly Cookie[], can: Can): Wish { const L = person(id).love.filter((w) => able(w, can)), here = L.filter((w) => stock.some((c) => fits(w, c))); if (here.length) return { ...here[Math.floor(r() * here.length)]! }; if (!stock.length || (L.length && r() < 0.25)) return { ...(L[Math.floor(r() * L.length)] ?? {}) }; return {}; }
/** after they bought something: the next step of their story, or -1 */
export function bought(l: Life, id: Folk, day: number, c: Cookie): number { const f = (l.folk[id] ??= { n: 0, day, step: 0 }); f.n++; f.day = day; f.k = c.k; f.dough = c.dough; f.q = c.q; if (f.step < STEPS.length && f.n >= STEPS[f.step]!) { l.joy += 2; return f.step++; } return -1; }
export function came(l: Life, id: Folk, day: number) { (l.folk[id] ??= { n: 0, day, step: 0 }).day = day; }
/** a cookie made somebody happy */ export const cheer = (l: Life, c: Pick<Cookie, 'q'>) => { const n = starsOf(c.q); l.joy += n; return n; };
/** writes new kinds into the album; every ten kinds bring a present */ export const PRIZE = 30;
export function note(l: Life, out: readonly Cookie[]) { const fresh: string[] = []; for (const c of out) { const k = c.dough + c.k, s = starsOf(c.q); if (!(k in l.album)) fresh.push(k); l.album[k] = Math.max(l.album[k] ?? 0, s); } const p = Math.floor(Object.keys(l.album).length / 10), won = (p - l.prize) * PRIZE; l.prize = p; return { fresh, won }; }
/** what makes the shop nicer: every piece brings one joy a day */
export const DECO = [['lights', 90, 1], ['plant', 150, 1], ['rug', 330, 2], ['teddy', 420, 2], ['neon', 600, 3], ['clock', 700, 3], ['aqua', 1000, 4], ['train', 1200, 4]] as const;
export const decoSale = (l: Life, star = 5) => DECO.filter(([k, , t]) => t <= star && !l.deco.includes(k)).slice(0, 3);
