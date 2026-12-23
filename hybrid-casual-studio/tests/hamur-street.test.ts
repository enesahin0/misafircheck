import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { FLOORS, PIECES, PRICE, SET, STARS, WALLS, bill, canBuy, known, offer, pay, stars, target, worth } from '../hamur/src/street.ts';
import { extra, order } from '../hamur/src/order.ts';
import HL from '../hamur/src/hand.json' with { type: 'json' };
const sizes = (HL as { t: unknown[] }[]).slice(0, -1).map((l) => l.t.length);
/** plays all levels in order, buys the cheapest piece whenever there is money; gives the level after which each star came */
function year(cut: number, ice: number, gold: (i: number) => boolean, all: (i: number) => boolean) { const own: string[] = [], at: number[] = [], buys: number[] = []; let coins = 0; sizes.forEach((n, i) => { coins += bill(Array(n).fill({ cut, ice }), gold(i) ? 1 : 0.7, all(i), own.length, false, extra(order(i), !all(i))).sum; let p = target(own); while (p && coins >= PRICE[p]) { coins -= PRICE[p]; own.push(p); buys.push(i + 1); if (stars(own) > at.length) at.push(i + 1); p = target(own); } }); return { at, buys, coins }; }
describe('money and the bakery', () => {
  it('better cookies are worth more', () => { expect(worth(1, 1, 1)).toBe(10); expect(worth(0, 0, 0)).toBe(1); expect(worth(0.9, 1, 0.9)).toBeGreaterThan(worth(0.6, 1, 0.6)); expect(worth(1, 1, 1)).toBeGreaterThan(worth(1, 0.5, 1)); expect(bill([{ cut: 1, ice: 1 }], 1, true, 5, false, 0, 1).sale).toBe(7); expect(bill([{ cut: 1, ice: 1 }], 1, true, 5, false, 0, 9).sale).toBe(1); expect(bill([{ cut: 1, ice: 1 }], 1, true, 5)).toEqual({ sale: 10, tip: 11, sum: 21 }); expect(bill([], 1, true, 5).sum).toBe(0); });
  it('the first piece can be bought after the first level, however badly it went', () => { const b = bill([{ cut: 0.55, ice: 0.3 }], 0.3, false, 0); expect(canBuy([], b.sum)).toBe(true); });
  it('three pieces are on offer, every full set is a star', () => { expect(STARS).toBe(5); expect(offer([])).toHaveLength(SET); const own: string[] = []; for (const [i, p] of PIECES.entries()) { expect(offer(own)).toContain(p); own.push(p); expect(stars(own)).toBe(Math.floor((i + 1) / SET)); } expect(offer(own)).toEqual([]); expect(target(own)).toBeUndefined(); expect(canBuy(own, 1e6)).toBe(false); });
  it('pieces of the first bakery, seen from the street, are changed for as many new ones', () => { expect(known(['cam', 'saksi', 'boya', 'tahta'])).toEqual(PIECES.slice(0, 4)); expect(known(['zemin', 'boya'])).toEqual(['zemin', 'boya']); expect(known([])).toEqual([]); });
  it('everything in the room has a model, a picture and a card, and no two things stand in each other', () => {
    const f = readFileSync('hamur/src/oda.bin'), H = JSON.parse(f.subarray(4, 4 + f.readUInt32LE(0)).toString()) as Record<string, { b: number[]; m: { v: number; c: number } }>, walls = ['B', 'L', 'R'], fixed = PIECES.filter((p) => p !== 'boya');
    for (const n of [...fixed, 'zemin0', 'cam0', 'masa0', 'firin0', 'vitrin0', 'levha', 'levha0', ...walls.flatMap((w) => ['duvar' + w, 'duvar0' + w]), ...Array.from({ length: 8 }, (_, i) => 'ek' + i)]) { expect(H[n], n).toBeDefined(); expect(H[n]!.m.c, n).toBeGreaterThan(90); expect(existsSync(`hamur/src/art/oda_${n}.webp`), n).toBe(true); }
    for (const p of PIECES) for (const c of p === 'zemin' ? Object.keys(FLOORS) : p === 'boya' ? Object.keys(WALLS) : ['']) expect(existsSync(`hamur/src/art/pi_${p}${c ? '_' + c : ''}.webp`), p + c).toBe(true);
    expect(Object.values(H).reduce((a, m) => a + m.m.c / 3, 0)).toBeLessThan(140000);
    const solid = [...fixed.filter((p) => p !== 'zemin' && p !== 'hali'), 'levha']; for (const [i, a] of solid.entries()) for (const b of solid.slice(i + 1)) { if (a === 'tezgah' && b === 'mikser') continue; /* it stands on the counter, next to the bowl */ const A = H[a]!.b, B = H[b]!.b, deep = [0, 1, 2].map((k) => Math.min(A[k + 3]!, B[k + 3]!) - Math.max(A[k]!, B[k]!)); expect(Math.min(...deep), `${a} and ${b}`).toBeLessThan(0.06); }
  });
  it('files are only read through bytes(): the page the game is shown in forbids fetch() of files that stand inside it', () => { for (const f of readdirSync('hamur/src').filter((n) => n.endsWith('.ts') && n !== 'bytes.ts')) expect(readFileSync('hamur/src/' + f, 'utf8'), f).not.toMatch(/\bfetch\(|FileLoader|GLTFLoader|ImageBitmapLoader/); });
  it('a level pays in full once', () => { expect(pay(40, undefined, 4)).toBe(40); expect(pay(50, 40, 4)).toBe(10); expect(pay(30, 40, 4)).toBe(4); });
  it('careful and normal players both finish the bakery within the levels, and never wait more than six levels for something new', () => {
    const good = year(0.97, 0.95, () => true, (i) => i % 4 !== 3), mid = year(0.85, 0.8, (i) => i % 3 !== 0, (i) => i % 3 === 1); console.log('careful', JSON.stringify(good), '\nnormal ', JSON.stringify(mid));
    for (const y of [good, mid]) { expect(y.at).toHaveLength(5); expect(y.buys[0]).toBe(1); for (let k = 1; k < y.buys.length; k++) expect(y.buys[k]! - y.buys[k - 1]!).toBeLessThanOrEqual(6); }
    expect(good.at[4]).toBeGreaterThan(30); expect(mid.at[4]).toBeLessThanOrEqual(56);
  });
});
