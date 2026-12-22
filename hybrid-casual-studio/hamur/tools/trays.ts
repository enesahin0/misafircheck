// Splits every order of more than four cookies over two trays (four at most on each). The first tray has to be filled before the second one comes.
// Of all the ways to split, it keeps the fewest kneads as they were and takes the one that is neither won by careless play nor out of reach.
// npx tsx hamur/tools/trays.ts [levels|cocoa|colour]
import { readFileSync, writeFileSync } from 'node:fs';
import { type Level, area, canKnead, cut, knead, solve, spotsFor, start, toneOf, turn } from '../src/rules.ts';
let seed = 11; const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647, all = (l: Level) => l.order.map((_, i) => i);
/** share of plays without any thought that finish the order */
export function careless(l: Level, N = 400) { let win = 0; for (let r = 0; r < N; r++) { let s = start(l), o = all(l); for (;;) { if (!o.length) { win++; break; } const m = turn(l, o).flatMap((i) => spotsFor(s, l, i).map((p) => [i, ...p] as const)); if (m.length) { const [i, x, y] = m[Math.floor(rnd() * m.length)]!; s = cut(s, l.order[i]!, x, y); o = o.filter((j) => j !== i); } else { const n = canKnead(s, l, o) && knead(s); if (!n) break; s = n; } } } return win / N; }
const pick = (n: number, k: number): number[][] => { const o: number[][] = [], go = (i: number, a: number[]) => { if (a.length === k) { o.push(a); return; } for (let j = i; j < n; j++) go(j + 1, [...a, j]); }; go(0, []); return o; };
for (const f of process.argv[2] ? [process.argv[2]] : ['levels', 'cocoa', 'colour']) {
  const url = new URL(`../src/${f}.json`, import.meta.url), L = JSON.parse(readFileSync(url, 'utf8')) as Level[];
  const out = L.map((l, n) => {
    if (l.order.length < 5 || l.either || l.first) return l; const base = careless(l), want = Math.min(0.55, Math.max(0.06, base)), k = Math.ceil(l.order.length / 2), tag = (i: number) => l.order[i]! + toneOf(l, i) + !!l.choc?.includes(i), seen = new Set<string>(), by = (a: number, b: number) => 'wcyb-mg'.indexOf(toneOf(l, a) || '-') - 'wcyb-mg'.indexOf(toneOf(l, b) || '-') || area(l.order[b]!) - area(l.order[a]!);
    const make = (a: number[]): Level => { const ix = [...a.slice().sort(by), ...all(l).filter((i) => !a.includes(i)).sort(by)]; return { ...l, order: ix.map((i) => l.order[i]!), ...(l.choc ? { choc: ix.flatMap((i, j) => (l.choc!.includes(i) ? [j] : [])) } : {}), ...(l.tone ? { tone: ix.map((i) => l.tone![i]).join('') } : {}), first: k }; };
    const c = pick(l.order.length, k).filter((a) => { const t = a.map(tag).sort().join(); return !seen.has(t) && !!seen.add(t); }).map(make).map((q) => ({ q, r: careless(q, 250) })).sort((a, b) => Math.abs(a.r - want) - Math.abs(b.r - want));
    for (const { q, r } of c) { const s = solve(q, start(q), all(q), 400000); if (s?.kneads === l.par) { console.log(f, n + 1, `${l.w}x${l.h}`, q.order.slice(0, k).join(' '), '|', q.order.slice(k).join(' '), q.tone ?? '', 'par', l.par, `${Math.round(base * 100)}% -> ${Math.round(r * 100)}%`); return q; } }
    throw new Error(`${f} ${n + 1}: no split keeps ${l.par} kneads`);
  });
  writeFileSync(url, '[\n' + out.map((l) => JSON.stringify(l)).join(',\n') + '\n]\n');
}
