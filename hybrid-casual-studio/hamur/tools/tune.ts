// Makes src/hand.json: the levels of the game with cutting by hand. How much dough each one gets is found by letting a careful and a normal player cut it many times.
// npx tsx hamur/tools/tune.ts PART OF OUTFILE   (parts can run side by side; `join` puts them together)
import { readFileSync, writeFileSync } from 'node:fs';
import OUT from '../src/outlines.json' with { type: 'json' };
import PLAIN from '../src/levels.json' with { type: 'json' };
import { type Poly, Spread, areaOf, best, cutOut, field, fill, pinFor, polyArea, sample, sheet, wordOf } from '../src/free.ts';
const P = OUT as unknown as Record<string, Poly>, KEEP = 0.85, BIG = 29.5, [part, of, file] = process.argv.slice(2);
type Src = { order: string[]; first?: number }; const ALL: Src[] = [...(PLAIN as Src[]), /* the order box */ { order: ['heart', 'star', 'moon', 'tree', 'candy', 'crown'], first: 3 }];
const g = () => (Math.random() + Math.random() + Math.random() - 1.5) * 1.15;
/** like tools/balance.ts */
function play(trays: string[][], area: number, tries: number, slip: number) {
  let D = field(sheet(area, 1)), kneads = 0, fresh = true, bad = 0, good = 0; const look = (k: string) => { if (!tries) return best(D, P[k]!, 0.2); let b = { x: 0, y: 0, f: 0 }, n = 0; const R = Math.sqrt(area) * 0.62; for (let z = 0; z < tries * 6 && n < tries; z++) { const x = (Math.random() - 0.5) * 2 * R, y = (Math.random() - 0.5) * 2 * R; if (sample(D, x, y) < 0.15) continue; n++; const f = fill(D, P[k]!, x, y); if (f > b.f) b = { x, y, f }; if (f > 0.985) break; } return b; };
  for (const t of trays) { const left = [...t].sort((a, b) => polyArea(P[b]!) - polyArea(P[a]!)); while (left.length) { let c = left.map((k) => ({ k, ...look(k) })), pick = c.find((v) => v.f >= (tries ? 0.93 : 0.975)); if (!pick) { const rest = areaOf(D) * KEEP; if (!fresh && rest > polyArea(P[left.at(-1)!]!) * 0.75) { kneads++; D = field(sheet(rest, kneads * 5 + 1)); fresh = true; continue; } c = c.sort((a, b) => b.f - a.f); pick = c[0]!; } const x = pick.x + g() * slip, y = pick.y + g() * slip, w = wordOf(fill(D, P[pick.k]!, x, y)); if (w === 'bad') bad++; else if (w === 'good') good++; D = cutOut(D, P[pick.k]!, x, y); left.splice(left.indexOf(pick.k), 1); fresh = false; } }
  return { bad, good, kneads };
}
/** how many pulls a careful hand needs with this pin */
function pulls(area: number, p: number) { const pin = pinFor(p, area), s = new Spread(field(sheet(area, 1)), 0.6), pull = (o: Spread, x: number) => { o.lift(); for (let t = -4; t < 4; t += 0.18) o.roll(x, t, x, t + 0.18, pin.long, pin.heft); }; let n = 0; for (; !s.closing && n < 9; n++) { let b = -1, m = 0; for (let x = -2.6; x <= 2.61; x += 0.2) { const c = Object.assign(Object.create(Object.getPrototypeOf(s)) as Spread, s); c.flat = s.flat.slice(); c.s = s.s.slice(); pull(c, x); if (c.done > b) { b = c.done; m = x; } } pull(s, m); } return n; }
if (part === 'join') { const a = Array.from({ length: +of! }, (_, i) => JSON.parse(readFileSync(`${file}.${i}`, 'utf8')) as { i: number; a: number; p: number; n: number }[]).flat().sort((x, y) => x.i - y.i); writeFileSync(new URL('../src/hand.json', import.meta.url), '[\n' + a.map((l) => JSON.stringify({ ...l, n: pulls(l.a, l.p), i: undefined })).join(',\n') + '\n]\n'); console.log(a.length, 'levels'); process.exit(); }
const res: object[] = [];
ALL.forEach((l, i) => {
  if (i % +of! !== +part!) return; const first = l.first ?? (l.order.length > 4 ? Math.ceil(l.order.length / 2) : l.order.length), t = [l.order.slice(0, first), l.order.slice(first)].filter((v) => v.length), need = l.order.reduce((a, k) => a + polyArea(P[k]!), 0), pin = i === 40 ? 1 : i < 9 ? 0 : i < 21 ? 1 : 2;
  // the seal for cutting: no bad cookie and at most `k` kneadings. The share of normal players that wins it goes down slowly, every fifth level is a rest; a careful player always can
  const goal = i === 40 ? 0.55 : Math.max(0.30, 0.92 - i * 0.024) + (i % 5 === 4 ? 0.12 : 0), k = i % 4 === 3 && l.order.length < 5 ? 0 : 1, floor = Math.max(7.5 / need, 1.2); let more = Math.min(BIG / need, Math.max(floor, 2.9)), ok = more, st = 'the most dough';
  for (const m of [2.9, 2.6, 2.35, 2.15, 1.95, 1.8, 1.68, 1.58, 1.5, 1.42, 1.35, 1.28, 1.22]) { if (m > BIG / need) continue; if (m < floor) break; const A = need * m, n = Array.from({ length: 24 }, () => play(t, A, 70, 0.09)), won = n.filter((v) => !v.bad && v.kneads <= k).length / n.length; if (won < goal) break; if (Array.from({ length: 2 }, () => play(t, A, 0, 0.03)).some((v) => v.bad || v.kneads > k)) break; ok = m; st = `normal ${Math.round(won * 100)}% kneads ${(n.reduce((a, v) => a + v.kneads, 0) / n.length).toFixed(1)}`; }
  more = ok; const a = +(need * more).toFixed(1); res.push({ i, t, a, p: pin, n: pulls(a, pin), k }); console.log(i + 1, l.order.length, 'need', need.toFixed(1), 'x' + more.toFixed(2), 'area', a, 'pulls', (res.at(-1) as { n: number }).n, 'k', k, 'goal', goal.toFixed(2), st);
}); writeFileSync(`${file}.${part}`, JSON.stringify(res));
