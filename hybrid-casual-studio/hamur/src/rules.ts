// Son Hamur: cut cookies, knead the scraps into a new sheet, cut again. No drawing code here.
import S from './shapes.json' with { type: 'json' };
export type Kind = keyof typeof S;
export const KINDS = Object.keys(S) as Kind[];
export const CELLS = Object.fromEntries(KINDS.map((k) => [k, S[k].cells])) as Record<Kind, number[][]>;
export const area = (k: Kind) => CELLS[k].length;
export const dims = (k: Kind) => [Math.max(...CELLS[k].map((c) => c[0]!)) + 1, Math.max(...CELLS[k].map((c) => c[1]!)) + 1] as const;
/** 1 = dough, 2 = dough with a chocolate chip, 0 = nothing */
export interface Sheet { w: number; h: number; c: number[] }
/** `choc` marks the orders that need a chip; `par` is the fewest kneads possible */
export interface Level { w: number; h: number; c?: number[]; order: Kind[]; choc?: number[]; par: number; spare: number }
export type Step = { k: number; x: number; y: number } | 'knead';

export const left = (s: Sheet) => s.c.reduce((a, b) => a + (b ? 1 : 0), 0);
export const start = (l: Level): Sheet => ({ w: l.w, h: l.h, c: l.c ? l.c.slice() : Array(l.w * l.h).fill(1) });
export function fits(s: Sheet, k: Kind, x: number, y: number, choc = false) {
  let chip = false;
  for (const [a, b] of CELLS[k]) { const u = x + a!, v = y + b!; if (u < 0 || v < 0 || u >= s.w || v >= s.h) return false; const q = s.c[v * s.w + u]; if (!q) return false; if (q === 2) chip = true; }
  return !choc || chip;
}
export function cut(s: Sheet, k: Kind, x: number, y: number): Sheet { const c = s.c.slice(); for (const [a, b] of CELLS[k]) c[(y + b!) * s.w + x + a!] = 0; return { w: s.w, h: s.h, c }; }
/** The new sheet after kneading `n` squares together: as square as possible, a short last row in the middle. */
export function roll(n: number): Sheet | null {
  if (n < 1) return null; const w = Math.min(6, Math.ceil(Math.sqrt(n))), h = Math.ceil(n / w), r = n - w * (h - 1), o = Math.floor((w - r) / 2);
  return { w, h, c: Array.from({ length: w * h }, (_, i) => { const y = Math.floor(i / w), x = i % w; return y < h - 1 || (x >= o && x < o + r) ? 1 : 0; }) };
}
/** Every kneading costs exactly one square: it sticks to the hands. */
export const knead = (s: Sheet) => roll(left(s) - 1);
export const canKnead = (s: Sheet, l: Level, open: number[]) => !open.some((i) => l.choc?.includes(i)) && left(s) > 1 && s.c.some((v) => !v || v === 2);
export function spots(s: Sheet, k: Kind, choc = false) { const r: [number, number][] = []; for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) if (fits(s, k, x, y, choc)) r.push([x, y]); return r; }

/** Fewest kneads that still finish the order from here, with the moves; null if it cannot be done. `budget` caps the search. */
export function solve(l: Level, sheet: Sheet, open: number[], budget = 60000): { kneads: number; steps: Step[] } | null {
  let work = budget; const seen = new Map<string, Step[] | null>();
  const key = (s: Sheet, o: number[]) => s.w + ':' + s.c.join('') + '|' + o.map((i) => l.order[i]! + (l.choc?.includes(i) ? '*' : '')).sort().join();
  function go(s: Sheet, o: number[], k: number): Step[] | null {
    if (!o.length) return []; if (work-- < 0) return null;
    const need = o.reduce((a, i) => a + area(l.order[i]!), 0); if (left(s) - k < need) return null;
    const id = k + '/' + key(s, o); const hit = seen.get(id); if (hit !== undefined) return hit; seen.set(id, null);
    const kinds = new Set<string>(); const list = o.slice().sort((a, b) => area(l.order[b]!) - area(l.order[a]!));
    let res: Step[] | null = null;
    for (const i of list) {
      const choc = !!l.choc?.includes(i), kd = l.order[i]!, tag = kd + choc; if (kinds.has(tag)) continue; kinds.add(tag);
      for (const [x, y] of spots(s, kd, choc)) { const r = go(cut(s, kd, x, y), o.filter((j) => j !== i), k); if (r) { res = [{ k: i, x, y }, ...r]; break; } if (work < 0) break; }
      if (res || work < 0) break;
    }
    if (!res && k > 0 && canKnead(s, l, o)) { const n = knead(s); if (n) { const r = go(n, o, k - 1); if (r) res = ['knead', ...r]; } }
    seen.set(id, res); return res;
  }
  for (let k = 0; k <= 5; k++) { seen.clear(); const r = go(sheet, open, k); if (r) return { kneads: r.filter((q) => q === 'knead').length, steps: r }; if (work < 0) return null; }
  return null;
}
/** Is there any cookie that can still be cut, now or after kneading? */
export function alive(l: Level, s: Sheet, open: number[]) {
  if (open.some((i) => spots(s, l.order[i]!, l.choc?.includes(i)).length)) return true;
  for (let n = canKnead(s, l, open) ? knead(s) : null; n; n = knead(n)) if (open.some((i) => spots(n!, l.order[i]!).length)) return true;
  return false;
}
