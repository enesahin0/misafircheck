// Three kinds of players cut a level many times: what do they get, and how often do they knead?
// LEVEL="star heart moon candy|heart tree carrot moon" AREA=24,26 KEEP=0.85 RUNS=12
import OUT from '../src/outlines.json' with { type: 'json' };
import { type Poly, areaOf, best, cutOut, field, fill, polyArea, sample, sheet, wordOf } from '../src/free.ts';
const P = OUT as unknown as Record<string, Poly>, trays = process.env.LEVEL!.split('|').map((t) => t.trim().split(' ')), need = trays.flat().reduce((a, k) => a + polyArea(P[k]!), 0), RUNS = +(process.env.RUNS ?? 10);
type Hand = { name: string; tries: number; slip: number };
const HANDS: Hand[] = [{ name: 'careful', tries: 0, slip: 0.03 }, { name: 'normal', tries: 70, slip: 0.09 }, { name: 'sloppy', tries: 16, slip: 0.16 }], g = () => (Math.random() + Math.random() + Math.random() - 1.5) * 1.15;
function play(h: Hand, area: number, keep: number) {
  let D = field(sheet(area, 1)), kneads = 0, fresh = true; const w: string[] = [], look = (k: string) => { if (!h.tries) return best(D, P[k]!, 0.2); let b = { x: 0, y: 0, f: 0 }, n = 0; const R = Math.sqrt(area) * 0.62; for (let q = 0; q < h.tries * 6 && n < h.tries; q++) { const x = (Math.random() - 0.5) * 2 * R, y = (Math.random() - 0.5) * 2 * R; if (sample(D, x, y) < 0.15) continue; n++; const f = fill(D, P[k]!, x, y); if (f > b.f) b = { x, y, f }; if (f > 0.985) break; } return b; };
  for (const t of trays) { const left = [...t].sort((a, b) => polyArea(P[b]!) - polyArea(P[a]!)); while (left.length) {
    let c = left.map((k) => ({ k, ...look(k) })); const ok = c.find((q) => q.f >= (h.tries ? 0.93 : 0.975)); let pick = ok;
    if (!pick) { const rest = areaOf(D) * keep; if (!fresh && rest > polyArea(P[left.at(-1)!]!) * 0.75) { kneads++; D = field(sheet(rest, kneads * 5 + 1)); fresh = true; continue; } c = c.sort((a, b) => b.f - a.f); pick = c[0]!; }
    const x = pick.x + g() * h.slip, y = pick.y + g() * h.slip, f = fill(D, P[pick.k]!, x, y); w.push(f < 0.3 ? 'none' : wordOf(f)); D = cutOut(D, P[pick.k]!, x, y); left.splice(left.indexOf(pick.k), 1); fresh = false;
  } } const n = (s: string) => w.filter((v) => v === s).length; return { p: n('perfect'), g: n('good'), b: n('bad') + n('none'), kneads, rest: areaOf(D) };
}
for (const keep of (process.env.KEEP ?? '0.88').split(',').map(Number)) for (const area of process.env.AREA!.split(',').map(Number)) { const o = [`keep ${keep} area ${area} x${(area / need).toFixed(2)}`]; for (const h of HANDS) { const r = Array.from({ length: h.tries ? RUNS : 4 }, () => play(h, area, keep)), m = (k: 'p' | 'g' | 'b' | 'kneads' | 'rest') => (r.reduce((a, v) => a + v[k], 0) / r.length).toFixed(1), all = r.filter((v) => !v.b && !v.g).length / r.length; o.push(`${h.name}: full ${m('p')} good ${m('g')} bad ${m('b')} kneads ${m('kneads')} all full ${Math.round(all * 100)}%`); } console.log(o.join(' | ')); }
