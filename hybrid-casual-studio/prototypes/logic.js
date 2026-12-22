// Rules of the five prototypes, free of any drawing code, so build-levels.js can prove that every level can be won.
(function (root) {
  // ---------- 1. Hamur: cut cookies, knead the scraps into a smaller sheet ----------
  const CUT = {
    dot: [[0, 0]], stick: [[0, 0], [1, 0]], moon: [[0, 0], [0, 1], [1, 1]], heart: [[0, 0], [1, 0], [0, 1], [1, 1]],
    tree: [[1, 0], [0, 1], [1, 1], [2, 1]], star: [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], man: [[1, 0], [0, 1], [1, 1], [2, 1], [0, 2], [2, 2]],
  };
  const sheet = (w, h) => ({ w, h, c: Array(w * h).fill(1) });
  const fits = (s, k, x, y) => CUT[k].every(([a, b]) => x + a >= 0 && y + b >= 0 && x + a < s.w && y + b < s.h && s.c[(y + b) * s.w + x + a]);
  const cut = (s, k, x, y) => { const c = s.c.slice(); CUT[k].forEach(([a, b]) => { c[(y + b) * s.w + x + a] = 0; }); return { w: s.w, h: s.h, c }; };
  const left = (s) => s.c.reduce((a, b) => a + b, 0);
  /** Kneading loses about one cell in seven, and the rest becomes the biggest neat rectangle. */
  function knead(s) {
    const n = left(s), m = n - Math.max(1, Math.round(n * 0.14)); let best = null;
    for (let w = 1; w <= 6; w++) for (let h = 1; h <= 6; h++) if (w >= h && w - h <= 2 && w * h <= m && (!best || w * h > best.w * best.h || (w * h === best.w * best.h && w - h < best.w - best.h))) best = { w, h };
    return best ? sheet(best.w, best.h) : null;
  }
  const spots = (s, k) => { const r = []; for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) if (fits(s, k, x, y)) r.push([x, y]); return r; };

  // ---------- 2. Balik Hikayesi: turn people so the story grows on its way ----------
  const DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  const facing = (l, i, d) => { let x = i % l.w, y = (i / l.w) | 0; for (;;) { x += DIR[d][0]; y += DIR[d][1]; if (x < 0 || y < 0 || x >= l.w || y >= l.h) return -1; const j = y * l.w + x; if (l.cells[j]) return j; } };
  /** kinds: n normal, c chatterbox (tells all four sides), x headphones (never hears), b boss, t grandpa */
  function gossip(l, dirs) {
    const hop = Array(l.cells.length).fill(-1), steps = []; hop[l.start] = 0; let q = [l.start];
    while (q.length) {
      const next = [];
      for (const i of q) {
        const k = l.cells[i].k; if (k === 't' || k === 'b') continue;
        for (const d of k === 'c' ? [0, 1, 2, 3] : [dirs[i]]) { const j = facing(l, i, d); if (j < 0) continue; const deaf = l.cells[j].k === 'x'; steps.push({ from: i, to: j, hop: hop[i] + 1, deaf }); if (deaf || hop[j] >= 0) continue; hop[j] = hop[i] + 1; next.push(j); }
      }
      q = next;
    }
    const at = (k) => l.cells.findIndex((c) => c && c.k === k), t = hop[at('t')], b = at('b') < 0 ? -1 : hop[at('b')];
    return { steps, hop, size: t, boss: b >= 0, win: b < 0 && t >= l.need };
  }
  function solveGossip(l, max, all) {
    const ids = l.cells.map((c, i) => (c && c.k === 'n' ? i : -1)).filter((i) => i >= 0), base = l.cells.map((c) => (c ? c.d : 0)), found = [];
    const go = (p, leftTurns, dirs) => {
      if (!all && found.length) return;
      if (p === ids.length) { if (!leftTurns && gossip(l, dirs).win) found.push(dirs.slice()); return; }
      for (let r = 0; r <= Math.min(3, leftTurns); r++) { const o = dirs[ids[p]]; dirs[ids[p]] = (o + r) % 4; go(p + 1, leftTurns - r, dirs); dirs[ids[p]] = o; }
    };
    for (let t = 0; t <= max; t++) { go(0, t, base.slice()); if (found.length) return { turns: t, found }; }
    return null;
  }

  // ---------- 3. Gunes: place the shades, then a whole day passes ----------
  const HOURS = 12, COLS = 12;
  const SHADE = { parasol: { hw: 1.4, y: 2.1 }, palm: { hw: 2.1, y: 3.9 } };
  const sunAngle = (h) => Math.PI * (1 - (0.1 + 0.8 * h / (HOURS - 1))); // left to right
  const litBy = (x, angle, shades) => !shades.some((s) => { const p = SHADE[s.k], at = x + (p.y - 0.45) * Math.cos(angle) / Math.sin(angle); return at > s.x - p.hw && at < s.x + p.hw; });
  const day = (x, shades) => Array.from({ length: HOURS }, (_, h) => litBy(x, sunAngle(h), shades));
  const happy = (it, shades) => { const n = day(it.x, shades).filter(Boolean).length; return it.k === 'cat' ? n >= it.n : n <= it.n; };
  const free = (l, shades, i, x) => x >= 0 && x < COLS && !l.items.some((t) => t.x === x) && !shades.some((s, j) => j !== i && s.x === x);
  function solveSun(l) {
    const out = [], s = l.shades.map((q) => ({ k: q.k, x: -9 }));
    const go = (i) => { if (i === s.length) { if (l.items.every((t) => happy(t, s))) out.push(s.map((q) => q.x)); return; } for (let x = 0; x < COLS; x++) if (free(l, s, i, x)) { s[i].x = x; go(i + 1); s[i].x = -9; } };
    go(0); return out;
  }

  // ---------- 5. Kopyaci: the kid repeats every jump a moment later ----------
  const AIR = 0.64, HALF = 0.08;
  const height = (t, jumps) => { for (const j of jumps) if (t >= j && t < j + AIR) { const p = (t - j) / AIR; return 4 * p * (1 - p); } return 0; };
  /** rock: be up; bird: stay low */
  const hits = (o, t, y) => Math.abs(t - o.t) < HALF && (o.k === 'rock' ? y < 0.42 : y > 0.5);
  function runCopy(l, jumps) {
    const kid = jumps.map((j) => j + l.delay);
    for (let t = 0; t < l.len; t += 1 / 120) for (const o of l.obs) if (hits(o, t, height(t, o.lane ? kid : jumps))) return { ok: false, t, o };
    return { ok: true };
  }

  const api = { CUT, sheet, fits, cut, left, knead, spots, DIR, facing, gossip, solveGossip, HOURS, COLS, SHADE, sunAngle, litBy, day, happy, free, solveSun, AIR, height, hits, runCopy };
  if (typeof module !== 'undefined') module.exports = api; else root.Logic = api;
})(this);
