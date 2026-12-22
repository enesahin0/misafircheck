// How many pulls each pin really needs: a careful bot, a sloppy one, and one that always rolls over the same place.
import { PINS, Spread, field, sheet } from '../src/free.ts';
const D = new Map<number, Float32Array>(), F = (a: number) => { let d = D.get(a); if (!d) D.set(a, (d = field(sheet(a, 1)))); return d; };
const pull = (s: Spread, ang: number, off: number, long: number) => { s.lift(); const c = Math.cos(ang), n = Math.sin(ang), R = 3.6; for (let t = -R; t < R; t += 0.18) s.roll(-n * off + c * t, c * off + n * t, -n * off + c * (t + 0.18), c * off + n * (t + 0.18), long, heft); };
let heft = 1;
const copy = (s: Spread) => { const o = Object.assign(Object.create(Object.getPrototypeOf(s)) as Spread, s); o.flat = s.flat.slice(); o.s = s.s.slice(); o.lift(); return o; };
for (const area of (process.env.AREAS ?? '13,15,18').split(',').map(Number)) for (const p of process.env.PIN ? [{ long: +process.env.PIN, heft: +process.env.HEFT! }] : PINS) { const w = p.long; heft = p.heft;
  const run = (mode: 'best' | 'sloppy' | 'same') => { const s = new Spread(F(area), 0.6); let n = 0; for (; !s.closing && n < 14; n++) { if (mode === 'same') pull(s, Math.PI / 2, 0, w); else if (mode === 'sloppy') pull(s, Math.random() * Math.PI, (Math.random() - 0.5) * 3, w); else { let b = -1, m = [0, 0]; for (const a of [0, Math.PI / 2, Math.PI / 4, -Math.PI / 4]) for (let o = -2.2; o <= 2.21; o += 0.2) { const c = copy(s); pull(c, a, o, w); if (c.done > b) { b = c.done; m = [a, o]; } } pull(s, m[0]!, m[1]!, w); } } return `${n}${s.closing ? '' : '+'}`; };
  console.log('heft', heft, 'area', area, 'pin', w, 'careful', run('best'), 'sloppy', [1, 2, 3, 4].map(() => run('sloppy')).join(' '), 'same place', run('same'));
}
