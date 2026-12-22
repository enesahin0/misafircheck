// npx tsx hamur/tools/levels.ts -> src/levels.json. Every level is solved, and `par` is the proven fewest kneads (or a search says so).
import { writeFileSync } from 'node:fs';
import { type Kind, type Level, type Sheet, area, start, cut, knead, canKnead, spots, solve, left } from '../src/rules.ts';
let seed = 20; const R = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const int = (a: number, b: number) => a + Math.floor(R() * (b - a + 1)), pick = <T>(a: T[]) => a[int(0, a.length - 1)]!;
/** a careless player: drops cookies anywhere they fit, kneads when nothing does */
function careless(l: Level) { let s: Sheet = start(l), o = l.order.map((_, i) => i), k = 0; while (o.length) { const can = o.map((i) => [i, spots(s, l.order[i]!, l.choc?.includes(i))] as const).filter((q) => q[1].length); if (!can.length) { if (!canKnead(s, l, o)) return 99; const n = knead(s); if (!n || left(n) < 1) return 99; s = n; k++; continue; } const [i, sp] = pick(can), [x, y] = pick(sp); s = cut(s, l.order[i]!, x, y); o = o.filter((j) => j !== i); } return k; }
function make(q: { w: number; h: number; kinds: Kind[]; must?: Kind; n: [number, number]; spare: [number, number]; par: number; hit: [number, number]; holes?: number; chips?: number }): Level {
  for (let t = 0; t < 6000; t++) {
    let c: number[] | undefined;
    if (q.holes || q.chips) { c = Array(q.w * q.h).fill(1); const corners = [0, q.w - 1, q.w * (q.h - 1), q.w * q.h - 1, 1, q.w - 2, q.w, q.w * 2 - 1, q.w * q.h - 2]; for (let i = 0; i < (q.holes ?? 0); i++) c[pick(corners)] = 0; for (let i = 0; i < (q.chips ?? 0); i++) { const p = int(0, c.length - 1); if (c[p] === 1) c[p] = 2; } }
    const total = c ? c.filter(Boolean).length : q.w * q.h, order: Kind[] = q.must ? [q.must] : []; let a = order.reduce((x, k) => x + area(k), 0); const want = int(...q.n);
    while (order.length < want) { const k = pick(q.kinds); order.push(k); a += area(k); }
    const spare = total - a; if (spare < q.spare[0] || spare > q.spare[1]) continue;
    order.sort((x, y) => area(y) - area(x)); const choc = q.chips ? [int(0, order.length - 1)] : undefined; if (choc && q.chips! > 1) { const e = int(0, order.length - 1); if (!choc.includes(e)) choc.push(e); }
    const l: Level = { w: q.w, h: q.h, ...(c ? { c } : {}), order, ...(choc ? { choc } : {}), par: 0, spare }; let ok = 0, best = 99; const N = 160; for (let i = 0; i < N && best >= q.par; i++) { const k = careless(l); best = Math.min(best, k); if (k <= q.par) ok++; if (i === 40 && !ok && q.hit[0] > .02) break; } if (best !== q.par) continue;
    if (ok / N < q.hit[0] || ok / N > q.hit[1]) continue; l.par = q.par; if (q.par) { const s = solve(l, start(l), order.map((_, i) => i), 20000); if (!s || s.kneads !== q.par) continue; } return Object.assign(l, { rate: +(ok / N).toFixed(3) });
  }
  throw new Error(JSON.stringify(q));
}
const M: Kind[] = ['heart', 'moon', 'tree', 'candy'], F: Kind[] = ['heart', 'moon', 'tree', 'star', 'candy', 'carrot'], A: Kind[] = ['heart', 'moon', 'tree', 'star', 'candy', 'carrot', 'crown', 'man'];
// the first eight are set by hand: where to cut, kneading, a tight fit, undoing, a rest, a notch, and the five squares that become the last heart
const out: Level[] = [
  { w: 2, h: 2, order: ['heart'], par: 0, spare: 0 },
  { w: 3, h: 3, order: ['heart', 'moon'], par: 0, spare: 2 },
  { w: 3, h: 3, order: ['heart', 'heart'], par: 1, spare: 1 },
  { w: 4, h: 3, order: ['carrot', 'carrot', 'heart', 'candy'], par: 0, spare: 0 },
  { w: 4, h: 3, order: ['heart', 'heart', 'candy', 'candy'], par: 0, spare: 0 },
  { w: 4, h: 3, order: ['carrot', 'carrot', 'heart'], par: 0, spare: 2 },
  { w: 4, h: 3, order: ['tree', 'heart', 'candy'], par: 0, spare: 2 },
  { w: 4, h: 4, order: ['star', 'heart', 'heart', 'candy'], par: 1, spare: 1 },
];
const P = (i: number) => { // difficulty rises, with an easy breath every fifth level
  const easy = i % 5 === 0, t = i / 40, hard = Math.max(.012, .32 - t * .34), hit: [number, number] = easy ? [.25, .85] : [hard * .25, hard + .16];
  if (i < 11) return { w: 4, h: 4, kinds: M, n: [3, 5], spare: [2, 4], par: easy ? 0 : 1, hit: [.08, .8] };
  if (i < 16) return { w: 5, h: 4, kinds: F, must: i === 11 ? 'carrot' as Kind : undefined, n: [4, 6], spare: [2, 5], par: easy ? 0 : 1, hit, chips: i >= 13 ? 1 + (i > 14 ? 1 : 0) : 0 };
  if (i < 22) return { w: 5, h: 5, kinds: A, must: i === 16 ? 'man' as Kind : i === 18 ? 'crown' as Kind : undefined, n: [4, 6], spare: [2, 5], par: easy ? 0 : 1, hit, holes: i % 3 === 0 ? 3 : 0 };
  if (i < 31) return { w: 5, h: 5, kinds: A, n: [5, 7], spare: [2, 5], par: easy ? 1 : i % 3 === 0 ? 2 : 1, hit, holes: i % 4 === 0 ? 3 : 0, chips: i % 3 === 1 ? 2 : 0 };
  return { w: 6, h: 5, kinds: A, n: [6, 8], spare: [2, 5], par: easy ? 1 : i % 3 === 0 ? 2 : 1, hit, holes: i % 4 === 1 ? 4 : 0, chips: i % 3 === 2 ? 3 : 0 };
};
for (let i = 9; i <= 40; i++) { const q = P(i) as Parameters<typeof make>[0]; let l: Level | undefined; for (let k = 0; k < 6 && !l; k++) try { l = make({ ...q, hit: [q.hit[0] / (1 + k), Math.min(.95, q.hit[1] * (1 + k * .5))] }); } catch { /* widen */ } if (!l) throw new Error('level ' + i); out.push(l); console.log(i, `${l.w}x${l.h}`, 'par', l.par, 'spare', l.spare, 'rate', (l as { rate?: number }).rate, l.order.join(','), l.choc ? 'choc ' + l.choc : '', l.c ? 'shape' : ''); }
for (const l of out) { const s = solve(l, start(l), l.order.map((_, i) => i), 400000); if (!s || s.kneads !== l.par) throw new Error('par ' + JSON.stringify(l)); }
writeFileSync(new URL('../src/levels.json', import.meta.url), '[\n' + out.map((l) => JSON.stringify(l)).join(',\n') + '\n]\n');
