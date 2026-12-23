import { describe, expect, it } from 'vitest';
import { PIECES, PRICE, SET, STARS, bill, canBuy, offer, pay, stars, target, worth } from '../hamur/src/street.ts';
import HL from '../hamur/src/hand.json' with { type: 'json' };
const sizes = (HL as { t: unknown[] }[]).slice(0, -1).map((l) => l.t.length);
/** plays all levels in order, buys the cheapest piece whenever there is money; gives the level after which each star came */
function year(cut: number, ice: number, gold: (i: number) => boolean, all: (i: number) => boolean) { const own: string[] = [], at: number[] = [], buys: number[] = []; let coins = 0; sizes.forEach((n, i) => { coins += bill(Array(n).fill({ cut, ice }), gold(i), all(i), own.length).sum; let p = target(own); while (p && coins >= PRICE[p]) { coins -= PRICE[p]; own.push(p); buys.push(i + 1); if (stars(own) > at.length) at.push(i + 1); p = target(own); } }); return { at, buys, coins }; }
describe('money and the bakery', () => {
  it('better cookies are worth more', () => { expect(worth(1, true, 1)).toBe(10); expect(worth(0, false, 0)).toBe(1); expect(worth(0.9, true, 0.9)).toBeGreaterThan(worth(0.6, true, 0.6)); expect(bill([{ cut: 1, ice: 1 }], true, true, 5)).toEqual({ sale: 10, tip: 11, sum: 21 }); expect(bill([], true, true, 5).sum).toBe(0); });
  it('the first piece can be bought after the first level, however badly it went', () => { const b = bill([{ cut: 0.55, ice: 0.3 }], false, false, 0); expect(canBuy([], b.sum)).toBe(true); });
  it('three pieces are on offer, every full set is a star', () => { expect(STARS).toBe(5); expect(offer([])).toHaveLength(SET); const own: string[] = []; for (const [i, p] of PIECES.entries()) { expect(offer(own)).toContain(p); own.push(p); expect(stars(own)).toBe(Math.floor((i + 1) / SET)); } expect(offer(own)).toEqual([]); expect(target(own)).toBeUndefined(); expect(canBuy(own, 1e6)).toBe(false); });
  it('a level pays in full once', () => { expect(pay(40, undefined, 4)).toBe(40); expect(pay(50, 40, 4)).toBe(10); expect(pay(30, 40, 4)).toBe(4); });
  it('careful and normal players both finish the bakery within the levels, and never wait more than six levels for something new', () => {
    const good = year(0.97, 0.95, () => true, (i) => i % 4 !== 3), mid = year(0.85, 0.8, (i) => i % 3 !== 0, (i) => i % 3 === 1); console.log('careful', JSON.stringify(good), '\nnormal ', JSON.stringify(mid));
    for (const y of [good, mid]) { expect(y.at).toHaveLength(5); expect(y.buys[0]).toBe(1); for (let k = 1; k < y.buys.length; k++) expect(y.buys[k]! - y.buys[k - 1]!).toBeLessThanOrEqual(6); }
    expect(good.at[4]).toBeGreaterThan(30); expect(mid.at[4]).toBeLessThanOrEqual(56);
  });
});
