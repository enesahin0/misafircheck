// The money and the bakery, seen from inside: what a tray of cookies earns, what can be bought with it, how many stars the bakery has. No pictures here, so it can be tested.
export const PIECES = ['zemin', 'cam', 'boya', 'masa', 'firin', 'vitrin', 'cuval', 'raf', 'tezgah', 'mikser', 'kasa', 'hali', 'cicek', 'kafe', 'dev'] as const; export type Piece = (typeof PIECES)[number];
export const PRICE: Record<Piece, number> = { zemin: 6, cam: 20, boya: 35, masa: 45, firin: 60, vitrin: 75, cuval: 85, raf: 95, tezgah: 105, mikser: 120, kasa: 135, hali: 150, cicek: 165, kafe: 180, dev: 220 };
/** three pieces make a star; the next three are only offered when the star is there, so there is always a small choice */
export const SET = 3, STARS = PIECES.length / SET;
export const WALLS = { mavi: '#9edbff', sari: '#ffdf86', pembe: '#ffbccb', nane: '#a4ecd0' }, FLOORS = { pembe: '#f6b9a0', mavi: '#9ecbea', nane: '#97d8c4', sari: '#ffd27a' }; export type Wall = keyof typeof WALLS; export type Floor = keyof typeof FLOORS;
/** the first bakery had its pieces on the street; whoever had some of those gets as many of the new ones */
export const known = (own: readonly string[]): string[] => (own.every((p) => (PIECES as readonly string[]).includes(p)) ? [...own] : PIECES.slice(0, own.length));
export const stars = (own: readonly string[]) => { let n = 0; while (n < STARS && PIECES.slice(n * SET, n * SET + SET).every((p) => own.includes(p))) n++; return n; };
/** the three pieces on offer now; empty = the bakery is finished */
export const offer = (own: readonly string[]): Piece[] => { const n = stars(own); return PIECES.slice(n * SET, n * SET + SET); };
/** the cheapest piece that is still missing: the next goal */
export const target = (own: readonly string[]): Piece | undefined => offer(own).filter((p) => !own.includes(p)).sort((a, b) => PRICE[a] - PRICE[b])[0];
export const canBuy = (own: readonly string[], coins: number) => { const p = target(own); return !!p && coins >= PRICE[p]; };
/** One cookie is worth up to 10: the cutting 3.5, the baking 3, the icing 3.5; every part from 0 to 1 */
export const worth = (cut: number, bake: number, ice: number) => Math.max(1, Math.round(3.5 * cut + 3 * bake + 3.5 * ice));
/** what the flour for one kneading more than the order allows costs */ export const FLOUR = 3;
export interface Bill { sale: number; tip: number; sum: number }
/** The guests pay for every cookie and leave a tip: a little always, a quarter more when all three seals were won in this go, and one coin for every piece of the bakery. An order box pays double. `more` = the extra share for an order on a slip (order.ts), `extra` = kneadings beyond the order. Every tray pays at least one coin for each cookie. */
export function bill(cookies: readonly { cut: number; ice: number }[], bake: number, all: boolean, pieces: number, box = false, more = 0, extra = 0): Bill { const full = (box ? 2 : 1) * cookies.reduce((a, c) => a + worth(c.cut, bake, c.ice), 0), sale = Math.max(cookies.length, full - FLOUR * extra), tip = cookies.length ? 3 + pieces + (all ? Math.round(sale / 4) : 0) + Math.round(sale * more) : 0; return { sale, tip, sum: sale + tip }; }
/** A level pays in full once. Played again it pays what is better than the best go so far, but always at least one coin for each cookie, so nobody works for nothing and nobody has to play the same level over and over. */
export const pay = (sum: number, best: number | undefined, cookies: number) => (best === undefined ? sum : Math.max(sum - best, cookies));
/** players who finished levels before there was money get it afterwards */
export const back_ = (sizes: readonly number[]) => sizes.map((n) => n * 8);
