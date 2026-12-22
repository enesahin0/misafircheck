// node build-levels.js  -> writes levels.js. Every level it keeps has a known solution.
const L = require('./logic.js'), fs = require('fs');
let seed = 7; const R = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const int = (a, b) => a + Math.floor(R() * (b - a + 1)), pick = (a) => a[int(0, a.length - 1)], shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = int(0, i);[a[i], a[j]] = [a[j], a[i]]; } return a; };

// 1. dough: how often does a random but legal player finish the order?
function playDough(l) {
  let s = L.sheet(l.w, l.h), o = l.order.slice(), kneads = 0; const log = [];
  while (o.length) {
    const can = o.map((k, i) => [i, L.spots(s, k)]).filter((q) => q[1].length);
    if (!can.length || (kneads < 4 && L.left(s) < s.w * s.h && R() < 0.06)) { if (L.left(s) === s.w * s.h) return null; s = L.knead(s); if (!s) return null; kneads++; log.push('knead'); continue; }
    const big = Math.max(...can.map((q) => L.CUT[o[q[0]]].length)), pool = R() < 0.6 ? can.filter((q) => L.CUT[o[q[0]]].length === big) : can;
    const [i, sp] = pick(pool), [x, y] = pick(sp); s = L.cut(s, o[i], x, y); log.push([o[i], x, y]); o.splice(i, 1);
  }
  return { kneads, log };
}
function dough(w, h, kinds, fill, lo, hi, wantKnead) {
  for (let n = 0; n < 4000; n++) {
    const order = []; let a = 0; while (a < w * h * fill) { const k = pick(kinds); order.push(k); a += L.CUT[k].length; }
    if (a > w * h || order.length > 9) continue;
    const l = { w, h, order: order.sort((p, q) => L.CUT[q].length - L.CUT[p].length) }; let win = 0, sol = null, noKnead = 0; const N = 500;
    for (let i = 0; i < N; i++) { const r = playDough(l); if (r) { win++; if (!r.kneads) noKnead++; if (!sol || r.log.length < sol.log.length) sol = r; } }
    if (sol && win / N >= lo && win / N <= hi && (!wantKnead || noKnead / N < 0.01)) return { ...l, sol: sol.log, rate: win / N };
  }
  throw new Error('dough');
}
// 2. gossip
function gossip(w, h, people, need, turns, extra) {
  for (let n = 0; n < 200000; n++) {
    const cells = Array(w * h).fill(null), pos = shuffle([...cells.keys()]).slice(0, people + 1 + extra.length);
    const kinds = ['t', ...extra]; pos.forEach((p, i) => { cells[p] = { k: kinds[i] || 'n', d: int(0, 3) }; });
    const start = pos[pos.length - 1], l = { w, h, cells, start, need }; const dirs = cells.map((c) => (c ? c.d : 0));
    if (L.gossip(l, dirs).win) continue; const s = L.solveGossip(l, turns, true);
    if (s && s.turns === turns && s.found.length <= 2) return { ...l, turns, sol: s.found[0] };
  }
  throw new Error('gossip');
}
// 3. sun
function sun(cats, ices, shades, maxSol) {
  let best = null;
  for (let n = 0; n < 6000; n++) {
    const xs = shuffle([...Array(L.COLS).keys()]), items = []; for (let i = 0; i < cats + ices; i++) items.push({ k: i < cats ? 'cat' : 'ice', x: xs.pop() });
    if (items.some((a) => a.x < 1 || a.x > 10 || items.some((b) => a !== b && Math.abs(a.x - b.x) < 2))) continue;
    const s = shades.map((k) => ({ k, x: xs.pop() })), l = { items, shades: s.map((q) => ({ k: q.k, x: 0 })) };
    items.forEach((t) => { t.n = L.day(t.x, s).filter(Boolean).length; });
    if (items.some((t) => (t.k === 'cat' ? t.n < 8 : t.n > 8))) continue;
    const start = xs.slice(0, shades.length); l.shades.forEach((q, i) => { q.x = start[i]; });
    if (items.every((t) => L.happy(t, l.shades))) continue;
    const sol = L.solveSun(l); if (!sol.length || sol.length > maxSol) continue; l.sol = sol[0]; l.count = sol.length; if (!best || l.count < best.count) best = l; if (best.count <= Math.max(1, maxSol / 3)) return best;
  }
  if (!best) throw new Error('sun'); return best;
}
// 5. copycat: choose the jumps first, then the obstacles that need them
function copy(delay, count, gapLo, gapHi, birds) {
  for (let n = 0; n < 5000; n++) {
    const jumps = [2.2]; while (jumps.length < count) jumps.push(+(jumps[jumps.length - 1] + gapLo + R() * (gapHi - gapLo)).toFixed(2));
    const mid = jumps.map((j) => j + L.AIR / 2), obs = [], kidMid = mid.map((m) => m + delay);
    mid.forEach((m, i) => { const r = R(), first = i === 0 && birds === 0; if (r < 0.4 || first) obs.push({ lane: 1, k: 'rock', t: m + delay }); else if (r < 0.72) obs.push({ lane: 0, k: 'rock', t: m }); else obs.push({ lane: 0, k: 'rock', t: m }, { lane: 1, k: 'rock', t: m + delay }); });
    const end = Math.max(...kidMid); let b = 0;
    for (let t = 2; t < end && b < birds; t += 0.35 + R()) { const lane = int(0, 1), ms = lane ? kidMid : mid; if (ms.every((m) => Math.abs(m - t) > 0.52) && obs.every((o) => o.lane !== lane || Math.abs(o.t - t) > 0.5)) { obs.push({ lane, k: 'bird', t: +t.toFixed(2) }); b++; } }
    if (b < birds || obs.filter((o) => o.lane).length < count * 0.4) continue;
    const l = { delay, obs: obs.map((o) => ({ ...o, t: +o.t.toFixed(2) })).sort((p, q) => p.t - q.t), len: +(end + 1.2).toFixed(2), sol: jumps };
    // must survive a tap that is 90 ms early or late, or it would feel unfair
    if ([-0.09, 0, 0.09].every((e) => L.runCopy(l, jumps.map((j) => j + e)).ok)) return l;
  }
  throw new Error('copy');
}
const levels = {
  dough: [dough(4, 3, ['heart', 'stick', 'moon'], 0.6, 0.5, 1), dough(4, 4, ['heart', 'tree', 'moon'], 0.72, 0.3, 0.6, true), dough(5, 4, ['star', 'heart', 'stick', 'tree'], 0.72, 0.12, 0.3, true), dough(5, 5, ['man', 'star', 'heart', 'moon'], 0.74, 0.05, 0.13, true), dough(6, 5, ['man', 'star', 'tree', 'heart'], 0.74, 0.02, 0.05, true), dough(6, 6, ['man', 'star', 'tree', 'moon'], 0.8, 0.004, 0.02, true)],
  gossip: [gossip(3, 3, 3, 3, 1, []), gossip(3, 4, 5, 4, 2, ['b']), gossip(4, 4, 7, 5, 3, ['b', 'x']), gossip(4, 4, 8, 5, 3, ['b', 'c']), gossip(4, 5, 9, 7, 4, ['b', 'x', 'c']), gossip(4, 5, 11, 8, 5, ['b', 'x', 'c'])],
  sun: [sun(0, 1, ['parasol'], 4), sun(1, 1, ['parasol'], 2), sun(1, 1, ['palm', 'parasol'], 9), sun(1, 2, ['palm', 'parasol'], 4), sun(2, 2, ['palm', 'parasol'], 3), sun(2, 2, ['palm', 'parasol', 'parasol'], 5)],
  copy: [copy(1, 5, 1.7, 2.3, 0), copy(1, 7, 1.4, 2, 0), copy(1, 8, 1.2, 1.9, 2), copy(0.8, 10, 1.05, 1.7, 3), copy(0.8, 12, 0.95, 1.5, 4), copy(1.2, 14, 0.85, 1.4, 5)],
  // 4. sync: seconds each thing needs to become whole again; every set can be won by starting the longest first
  sync: [{ tol: 0.4, items: [['cup', 3], ['vase', 1.6]] }, { tol: 0.35, items: [['vase', 2], ['cup', 3.4], ['plate', 1.1]] }, { tol: 0.3, items: [['plate', 2.6], ['cake', 3.6], ['cup', 1.8]] }, { tol: 0.3, items: [['cup', 1.2], ['cake', 4], ['vase', 3], ['plate', 2.1]] }, { tol: 0.28, fog: true, items: [['cake', 3.2], ['cup', 1.5], ['vase', 2.4]] }, { tol: 0.28, fog: true, items: [['plate', 1.4], ['vase', 4.2], ['cup', 2.2], ['cake', 3.3]] }],
};
for (const [i, l] of levels.gossip.entries()) if (!L.gossip(l, l.sol).win) throw new Error('gossip ' + i);
for (const l of levels.copy) if (!L.runCopy(l, l.sol).ok || L.runCopy(l, []).ok) throw new Error('copy');
for (const l of levels.sun) if (!l.items.every((t) => L.happy(t, l.shades.map((s, i) => ({ k: s.k, x: l.sol[i] }))))) throw new Error('sun');
for (const l of levels.dough) { let s = L.sheet(l.w, l.h), n = 0; for (const m of l.sol) { if (m === 'knead') s = L.knead(s); else { if (!L.fits(s, ...m)) throw new Error('dough'); s = L.cut(s, ...m); n++; } } if (n !== l.order.length) throw new Error('dough'); }
fs.writeFileSync(__dirname + '/levels.js', `// Generated by build-levels.js; "sol" is a proven solution.\nconst LEVELS = {\n${Object.entries(levels).map(([k, v]) => `${k}: [\n${v.map((x) => JSON.stringify(x)).join(',\n')}\n]`).join(',\n')}\n};\n`);
console.log('dough win rates', levels.dough.map((l) => l.rate + ' k' + l.sol.filter((m) => m === 'knead').length), '| sun solutions', levels.sun.map((l) => l.count), '| gossip', levels.gossip.map((l) => l.need + '/' + l.turns), '| copy', levels.copy.map((l) => l.len));
