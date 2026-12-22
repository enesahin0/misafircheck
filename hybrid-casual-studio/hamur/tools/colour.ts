// npx tsx hamur/tools/colour.ts -> src/colour.json. Yellow and blue dough that turns green, with one cookie whose colour is free: the colour you give it decides whether there is still enough for green.
import { writeFileSync } from 'node:fs';
import { type Kind, type Level, type Sheet, type Tone, area, canKnead, cut, knead, left, rest, solve, spotsFor, start } from '../src/rules.ts';
let seed = 41; const R = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const int = (a: number, b: number) => a + Math.floor(R() * (b - a + 1)), pick = <T>(a: T[]) => a[int(0, a.length - 1)]!;
/** a player who never plans: cuts anything anywhere, kneads when nothing fits; 99 = stuck */
export function careless(l: Level) { let s: Sheet = start(l), o = l.order.map((_, i) => i), k = 0; while (o.length) { const can = o.map((i) => [i, spotsFor(s, l, i)] as const).filter((q) => q[1].length); if (!can.length) { if (k > 4 || !canKnead(s, l, o)) return 99; const n = knead(s); if (!n || left(n) < 1) return 99; s = n; k++; continue; } const [i, sp] = pick(can), [x, y] = pick(sp); s = cut(s, l.order[i]!, x, y); o = rest(l, o, i); } return k; }
const all = (l: Level) => l.order.map((_, i) => i), LAY: Record<string, (x: number, y: number, w: number, h: number) => boolean> = { half: (x, _, w) => x >= w / 2, low: (_, y, __, h) => y >= h / 2, stairs: (x, y, w, h) => x / w + y / h >= 0.95, stripe: (x, _, w) => x >= Math.floor(w / 2) - 1 && x <= Math.floor(w / 2) };
const sheet = (w: number, h: number, f: string) => Array.from({ length: w * h }, (_, i) => (LAY[f]!(i % w, Math.floor(i / w), w, h) ? 6 : 5));
/** which colours the free cookie may get without losing the level (with one knead to spare) */
const open = (l: Level) => { const j = [...l.tone!.padEnd(l.order.length, ' ')].indexOf(' '); return (['y', 'b', 'g'] as Tone[]).filter((t) => { const z = { ...l, tone: l.tone!.slice(0, j) + t + l.tone!.slice(j + 1) }, r = solve(z, start(z), all(z), 80000); return !!r && r.kneads <= l.par; }); };
const out: Level[] = [{ w: 4, h: 3, c: sheet(4, 3, 'half'), order: ['candy', 'candy', 'heart'], tone: 'ybg', par: 1, spare: 4 }, { w: 4, h: 4, c: sheet(4, 4, 'half'), order: ['heart', 'heart', 'star', 'dot'], tone: 'y gg', par: 1, spare: 2 }];
const K: Kind[] = ['heart', 'moon', 'tree', 'candy', 'star', 'dot'];
const spec: [number, number, string, [number, number], number, [number, number]][] = [[4, 4, 'low', [4, 5], 1, [0.1, 0.5]], [5, 4, 'stripe', [5, 5], 1, [0.08, 0.5]], [5, 4, 'stairs', [5, 6], 1, [0.05, 0.4]], [5, 5, 'half', [6, 7], 1, [0.03, 0.35]]];
for (const [w, h, lay, n, par, hit] of spec) {
  const c = sheet(w, h, lay), nb = c.filter((v) => v === 6).length, na = c.length - nb; let done = false;
  for (let t = 0; t < 80000 && !done; t++) {
    const want = int(...n), order: Kind[] = [], tn: string[] = []; for (let i = 0; i < want; i++) { order.push(i === 2 ? pick(['heart', 'moon', 'tree'] as Kind[]) : pick(K)); tn.push(['y', 'b', ' ', 'g'][i] ?? pick(['y', 'b', 'g', 'g'])); }
    const sum = (q: string) => order.reduce((a, k, i) => a + (tn[i] === q ? area(k) : 0), 0), spare = c.length - order.reduce((a, k) => a + area(k), 0); if (sum('y') >= na || sum('b') >= nb || spare < par || spare > 3 || order.filter((k) => k === 'dot').length > 1) continue;
    const ix = order.map((_, i) => i).sort((a, b) => 'yb g'.indexOf(tn[a]!) - 'yb g'.indexOf(tn[b]!) || area(order[b]!) - area(order[a]!)), l: Level = { w, h, c, order: ix.map((i) => order[i]!), tone: ix.map((i) => tn[i]!).join(''), par, spare };
    let ok = 0; const N = 200; for (let i = 0; i < N; i++) if (careless(l) <= par) ok++; if (ok / N < hit[0] || ok / N > hit[1]) continue;
    const r = solve(l, start(l), all(l), 80000); if (!r || r.kneads !== par) continue; const f = open(l); if (!f.length || f.length === 3 || (f.length === 1 && f[0] === 'g')) continue; // one wrong colour at least, and the right one can be cut at once
    out.push(l); done = true;
  }
  if (!done) throw new Error(`no level for ${w}x${h} ${lay}`);
}
// the free cookie is written with '-' in the file, so an empty place cannot get lost
for (const l of out) { const r = solve(l, start(l), all(l), 400000); if (!r || r.kneads !== l.par) throw new Error('par ' + JSON.stringify(l)); let f = 0; for (let i = 0; i < 1000; i++) if (careless(l) < 99) f++; console.log(`${l.w}x${l.h}`, l.order.map((k, i) => k + ':' + (l.tone![i] === ' ' ? 'free' : l.tone![i])).join(' '), 'spare', l.spare, '| careless finishes', f / 10 + '%', '| good colours', l.tone!.includes(' ') ? open(l).join('') : '-'); }
writeFileSync(new URL('../src/colour.json', import.meta.url), '[\n' + out.map((l) => JSON.stringify({ ...l, tone: l.tone!.replaceAll(' ', '-') })).join(',\n') + '\n]\n');
