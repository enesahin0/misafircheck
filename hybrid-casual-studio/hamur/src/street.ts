// The money and the bakery: what a tray of cookies earns, what can be bought with it, how many stars the bakery has. No pictures here, so it can be tested.
export const PIECES = ['cam', 'saksi', 'boya', 'tahta', 'kapi', 'tente', 'isik', 'cicek', 'bank', 'lamba', 'cati', 'masa', 'bisiklet', 'balon', 'dev'] as const; export type Piece = (typeof PIECES)[number];
export const PRICE: Record<Piece, number> = { cam: 6, saksi: 20, boya: 35, tahta: 45, kapi: 60, tente: 75, isik: 85, cicek: 95, bank: 105, lamba: 120, cati: 135, masa: 150, bisiklet: 165, balon: 180, dev: 220 };
/** three pieces make a star; the next three are only offered when the star is there, so there is always a small choice */
export const SET = 3, STARS = PIECES.length / SET;
export const WALLS = { sari: '#ffd672', pembe: '#ffb3bf', nane: '#a6e3cd', mavi: '#a5cdf6' }, CLOTHS = { kirmizi: '#e8262b', nane: '#2fae95', mavi: '#3b86dd', mor: '#9a5fd0' }; export type Wall = keyof typeof WALLS; export type Cloth = keyof typeof CLOTHS;
export const stars = (own: readonly string[]) => { let n = 0; while (n < STARS && PIECES.slice(n * SET, n * SET + SET).every((p) => own.includes(p))) n++; return n; };
/** the three pieces on offer now; empty = the bakery is finished */
export const offer = (own: readonly string[]): Piece[] => { const n = stars(own); return PIECES.slice(n * SET, n * SET + SET); };
/** the cheapest piece that is still missing: the next goal */
export const target = (own: readonly string[]): Piece | undefined => offer(own).filter((p) => !own.includes(p)).sort((a, b) => PRICE[a] - PRICE[b])[0];
export const canBuy = (own: readonly string[], coins: number) => { const p = target(own); return !!p && coins >= PRICE[p]; };
/** One cookie is worth up to 10: the cutting 4, the baking 2, the icing 4. `gold` = the colour was right the first time. */
export const worth = (cut: number, gold: boolean, ice: number) => Math.max(1, Math.round(4 * cut + (gold ? 2 : 1) + 4 * ice));
export interface Bill { sale: number; tip: number; sum: number }
/** The guests pay for every cookie and leave a tip: a little always, a quarter more when all three seals were won in this go, and one coin for every piece of the bakery. An order box pays double. */
export function bill(cookies: readonly { cut: number; ice: number }[], gold: boolean, all: boolean, pieces: number, box = false): Bill { const k = box ? 2 : 1, sale = k * cookies.reduce((a, c) => a + worth(c.cut, gold, c.ice), 0), tip = cookies.length ? 3 + pieces + (all ? Math.round(sale / 4) : 0) : 0; return { sale, tip, sum: sale + tip }; }
/** A level pays in full once. Played again it pays what is better than the best go so far, but always at least one coin for each cookie, so nobody works for nothing and nobody has to play the same level over and over. */
export const pay = (sum: number, best: number | undefined, cookies: number) => (best === undefined ? sum : Math.max(sum - best, cookies));
/** players who finished levels before there was money get it afterwards */
export const back_ = (sizes: readonly number[]) => sizes.map((n) => n * 8);
