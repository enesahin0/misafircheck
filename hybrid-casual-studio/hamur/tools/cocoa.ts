// npx tsx hamur/tools/cocoa.ts -> src/cocoa.json. Two-dough levels: plain and cocoa first, then marbled ones after kneading. Each is solved and its `par` proven.
import { writeFileSync } from 'node:fs';
import { type Kind, type Level, type Sheet, area, canKnead, cut, knead, left, solve, spotsFor, start } from '../src/rules.ts';
let seed = 77; const R = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const int = (a: number, b: number) => a + Math.floor(R() * (b - a + 1)), pick = <T>(a: T[]) => a[int(0, a.length - 1)]!;
/** a player who never plans: cuts anything anywhere, kneads when nothing fits */
function careless(l: Level) { let s: Sheet = start(l), o = l.order.map((_, i) => i), k = 0; while (o.length) { const can = o.map((i) => [i, spotsFor(s, l, i)] as const).filter((q) => q[1].length); if (!can.length) { if (k > 4 || !canKnead(s, l, o)) return 99; const n = knead(s); if (!n || left(n) < 1) return 99; s = n; k++; continue; } const [i, sp] = pick(can), [x, y] = pick(sp); s = cut(s, l.order[i]!, x, y); o = o.filter((j) => j !== i); } return k; }
type Lay = (x: number, y: number, w: number, h: number) => boolean;
const LAY: Record<string, Lay> = { half: (x, _, w) => x >= w / 2, low: (_, y, __, h) => y >= h / 2, corner: (x, y, w, h) => x >= w - 3 && y >= h - 2, stairs: (x, y, w, h) => x / w + y / h >= 0.95, stripe: (x, _, w) => x >= Math.floor(w / 2) - 1 && x <= Math.floor(w / 2), frame: (x, y, w, h) => !(x > 0 && y > 0 && x < w - 1 && y < h - 1) && y !== 0 };
const sheet = (w: number, h: number, f: Lay) => Array.from({ length: w * h }, (_, i) => (f(i % w, Math.floor(i / w), w, h) ? 3 : 1));
const out: Level[] = [
  { w: 4, h: 3, c: sheet(4, 3, LAY.half!), order: ['heart', 'candy', 'heart', 'candy'], tone: 'wwcc', par: 0, spare: 0 },
  { w: 4, h: 4, c: sheet(4, 4, LAY.half!), order: ['heart', 'moon', 'heart', 'heart'], tone: 'wwcm', par: 1, spare: 1 },
];
const E: Kind[] = ['heart', 'moon', 'candy', 'dot', 'tree'], M: Kind[] = ['heart', 'moon', 'tree', 'candy', 'carrot', 'star'], A: Kind[] = [...M, 'crown', 'man'];
const spec: [number, number, string, Kind[], [number, number], number, [number, number]][] = [
  [4, 4, 'low', E, [3, 4], 1, [0.3, 0.95]], [4, 4, 'corner', E, [4, 5], 1, [0.2, 0.7]], [5, 4, 'half', M, [4, 5], 1, [0.15, 0.6]], [5, 4, 'stairs', M, [4, 6], 1, [0.08, 0.4]], [5, 4, 'stripe', M, [4, 6], 1, [0.1, 0.5]],
  [5, 5, 'low', A, [5, 6], 1, [0.06, 0.3]], [5, 5, 'corner', A, [5, 6], 1, [0.05, 0.25]], [5, 5, 'stairs', A, [5, 7], 2, [0.02, 0.3]], [5, 5, 'half', A, [5, 7], 1, [0.2, 0.6]], [5, 5, 'frame', A, [5, 7], 1, [0.02, 0.2]],
  [6, 5, 'stripe', A, [5, 7], 1, [0.03, 0.2]], [6, 5, 'half', A, [6, 8], 1, [0.02, 0.15]], [6, 5, 'stairs', A, [6, 8], 2, [0.01, 0.2]], [6, 5, 'low', A, [6, 8], 1, [0.01, 0.12]],
];
for (const [w, h, lay, kinds, n, par, hit] of spec) {
  const c = sheet(w, h, LAY[lay]!), nb = c.filter((v) => v === 3).length, na = c.length - nb; let done = false;
  for (let t = 0; t < 60000 && !done; t++) {
    const order: Kind[] = [], tn: string[] = [], want = int(...n); for (let i = 0; i < want; i++) { order.push(pick(kinds)); tn.push(i === 0 ? 'w' : i === 1 ? 'c' : i === 2 ? 'm' : pick(['w', 'c', 'm', 'm'])); }
    const sum = (q: string) => order.reduce((a, k, i) => a + (tn[i] === q ? area(k) : 0), 0), spare = c.length - sum('w') - sum('c') - sum('m'); if (sum('w') > na || sum('c') > nb || spare < par + 1 || spare > 5) continue;
    const ix = order.map((_, i) => i).sort((a, b) => 'wcm'.indexOf(tn[a]!) - 'wcm'.indexOf(tn[b]!) || area(order[b]!) - area(order[a]!)), l: Level = { w, h, c, order: ix.map((i) => order[i]!), tone: ix.map((i) => tn[i]!).join(''), par, spare };
    let ok = 0, best = 99; const N = 200; for (let i = 0; i < N && best >= par; i++) { const k = careless(l); best = Math.min(best, k); if (k <= par) ok++; if (i === 60 && !ok) break; } if (best !== par || ok / N < hit[0] || ok / N > hit[1]) continue;
    const r = solve(l, start(l), l.order.map((_, i) => i), 60000); if (!r || r.kneads !== par) continue; out.push(Object.assign(l, { rate: +(ok / N).toFixed(3) })); done = true; console.log(out.length, `${w}x${h} ${lay}`, 'par', par, 'spare', spare, 'rate', ok / N, l.order.join(','), l.tone);
  }
  if (!done) throw new Error(`no level for ${w}x${h} ${lay}`);
}
for (const l of out) { const r = solve(l, start(l), l.order.map((_, i) => i), 400000); if (!r || r.kneads !== l.par) throw new Error('par ' + JSON.stringify(l)); }
writeFileSync(new URL('../src/cocoa.json', import.meta.url), '[\n' + out.map((l) => JSON.stringify(l)).join(',\n') + '\n]\n');
