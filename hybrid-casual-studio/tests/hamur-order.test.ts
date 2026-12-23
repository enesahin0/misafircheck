import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { KINDS, RIDDLES, bakeScore, extra, kinds, order, slip } from '../hamur/src/order.ts';
import HL from '../hamur/src/hand.json' with { type: 'json' };
import type { HandLevel, Kind } from '../hamur/src/hand.ts';
const L = (HL as unknown as HandLevel[]).slice(0, -1);
describe('orders that differ from each other', () => {
  it('the first two levels are plain, then both kinds of slip come once on their own', () => { expect([0, 1, 2, 3, 4].map(order)).toEqual([{}, {}, { slip: 'riddle' }, {}, { slip: 'memory' }]); });
  it('slips and plain orders take turns: never two slips in a row, never more than three plain levels', () => { let plain = 0; for (let i = 2; i < 200; i++) { const o = order(i); if (o.slip) expect(order(i + 1).slip, `level ${i + 2}`).toBeUndefined(); plain = o.slip ? 0 : plain + 1; expect(plain, `level ${i + 1}`).toBeLessThan(4); } });
  it('levels with something new of their own stay plain', () => { const at = (f: (l: HandLevel, i: number) => boolean) => L.findIndex(f); for (const i of [at((l) => !!l.d && 'wc'.includes(l.d.a)), at((l) => !!l.d && 'yb'.includes(l.d.a)), at((l) => l.p === 1), at((l) => l.p === 2)]) expect(order(i), `level ${i + 1}`).toEqual({}); });
  it('every slip can be solved: the asked cutters are on the table once, with wrong ones between them, and what is drawn is not asked', () => {
    for (const [i, l] of L.entries()) for (const how of ['riddle', 'memory'] as const) for (let z = 0; z < 8; z++) { const s = slip(l.t, how, i), ask = s.lines.filter((v) => v.ask), shown = s.lines.filter((v) => !v.ask); expect(ask.length).toBeGreaterThan(0); if (how === 'riddle') expect(ask.length).toBeLessThanOrEqual(2); else expect(shown).toHaveLength(0); for (const v of ask) expect(s.choice.filter((k) => k === v.k)).toHaveLength(1); for (const v of shown) expect(s.choice).not.toContain(v.k); expect(new Set(s.choice).size).toBe(s.choice.length); expect(s.choice.length).toBeGreaterThan(ask.length + 1); expect(s.choice.length).toBeLessThanOrEqual(8); expect(s.lines.reduce((a, v) => a + v.n, 0)).toBe(l.t.flat().length); }
    expect(kinds([['heart', 'moon'], ['heart']] as Kind[][])).toEqual([{ k: 'heart', n: 2 }, { k: 'moon', n: 1 }]);
  });
  it('four riddles for each cutter in both languages, none twice, all short enough for two lines and none gives the name away', () => {
    const name: Record<'tr' | 'en', Record<Kind, string>> = { tr: { moon: 'ay ', star: 'yıldız', heart: 'kalp', tree: 'ağaç', carrot: 'havuç', crown: 'taç', candy: 'şeker', man: 'adam' }, en: { moon: 'moon', star: 'star', heart: 'heart', tree: 'tree', carrot: 'carrot', crown: 'crown', candy: 'candy', man: 'man' } };
    for (const l of ['tr', 'en'] as const) { const all = KINDS.flatMap((k) => RIDDLES[l][k]); expect(new Set(all).size).toBe(32); for (const k of KINDS) for (const r of RIDDLES[l][k]) { expect(r.length, r).toBeLessThanOrEqual(56); expect(` ${r} `.toLowerCase().split(/[^\p{L}]+/u), r).not.toContain(name[l][k].trim()); } }
  });
  it('the bigger tip is for a slip read without help', () => { expect(extra({ slip: 'riddle' }, false)).toBe(0.25); expect(extra({ slip: 'riddle' }, true)).toBe(0); expect(extra({}, false)).toBe(0); });
  it('a tray may be taken out at any time: the further from the green, the less it is worth', () => { const f = (at: number) => bakeScore(at, 3.2, 4.4, 6.1); expect(f(3.2)).toBe(1); expect(f(4.4)).toBe(1); expect(f(2.9)).toBeGreaterThan(0.8); expect(f(4.7)).toBeGreaterThan(0.8); for (let a = 0.2; a < 3.2; a += 0.1) expect(f(a)).toBeGreaterThanOrEqual(f(a - 0.1)); for (let a = 4.4; a < 6.2; a += 0.1) expect(f(a + 0.1)).toBeLessThanOrEqual(f(a)); expect(f(0)).toBe(0.1); expect(f(6.1)).toBe(0); });
  it('the mouth of the oven has its style: without it the tray is out of sight while it goes in', () => { const f = (n: string) => readFileSync('hamur/src/' + n, 'utf8'); expect(f('main.ts')).toContain("hole = el('div', 'hole', o)"); expect(f('style.css')).toMatch(/\.hole\{position:absolute/); expect(f('hand.css')).not.toMatch(/\.dn \.bg/); });
});
