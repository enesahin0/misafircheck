// Five prototypes. Each make(level, api) returns { goal, act?, down, move, up, step, draw, solve }.
const G = Logic;

// ------------------------------------------------------------------ 1. Son Hamur
function makeDough(l, api) {
  let s = G.sheet(l.w, l.h), order = l.order.map((k) => ({ k, done: false })), drag = null, anim = 0, old = null, auto = null, wait = 0, over = false;
  const CK = { dot: '#b5651d', stick: '#c97b3a', moon: '#d8973c', heart: '#c8553d', tree: '#6a994e', star: '#e09f3e', man: '#9c5a2e' };
  const geo = () => { const c = Math.min(54, 318 / s.w, 318 / s.h); return { c, x: (W - c * s.w) / 2, y: 178 - c * s.h / 2 }; };
  const n = order.length, per = Math.min(n, 5), rows = Math.ceil(n / per);
  const slot = (i) => { const r = (i / per) | 0, k = r === rows - 1 ? n - r * per : per; return { x: W / 2 + ((i % per) - (k - 1) / 2) * (W - 24) / per, y: rows > 1 ? 440 + r * 96 : 480 }; };
  const size = (k) => { const c = G.CUT[k]; return [Math.max(...c.map((q) => q[0])) + 1, Math.max(...c.map((q) => q[1])) + 1]; };
  const cookie = (c, k, x, y, u, done) => { const [a, b] = size(k), ox = x - a * u / 2, oy = y - b * u / 2; blob(c, G.CUT[k], ox, oy + u * 0.09, u, '#0003'); blob(c, G.CUT[k], ox, oy, u, done ? CK[k] : '#fff3d6'); for (const [p, q] of G.CUT[k]) disc(c, ox + (p + 0.5) * u, oy + (q + 0.5) * u, u * 0.13, done ? '#fff' : CK[k]); };
  const at = (d) => { const g = geo(), [a, b] = size(order[d.i].k); return [Math.round((d.x - g.x) / g.c - a / 2), Math.round((d.y - 54 - g.y) / g.c - b / 2)]; };
  const check = () => {
    const rest = order.filter((o) => !o.done);
    if (!rest.length) { over = true; return setTimeout(() => api.win(`Artan hamur: ${G.left(s)} kare`), 500); }
    const can = rest.some((o) => G.spots(s, o.k).length), nx = G.knead(s), full = G.left(s) === s.w * s.h;
    if (!can && (full || !nx)) { over = true; setTimeout(() => api.lose('Kalan hamur sıradaki kurabiyeye yetmiyor. Büyükleri önce kesmeyi dene.'), 500); }
    api.button();
  };
  const put = (i, x, y) => { const k = order[i].k; if (order[i].done || !G.fits(s, k, x, y)) return false; const g = geo(), [a, b] = size(k); s = G.cut(s, k, x, y); order[i].done = true; Bits.pop(g.x + (x + a / 2) * g.c, g.y + (y + b / 2) * g.c, '#fff3d6', 18); Sound.note(330 + 60 * order.filter((o) => o.done).length, 0.18); check(); return true; };
  const knead = () => { const nx = G.knead(s); if (!nx || over) return; old = s; s = nx; anim = 0.7; Sound.note(150, 0.3, 'sine', 0.3); check(); };
  return {
    goal: 'Kurabiyeleri hamurdan kes. Yer kalmayınca artanı yoğur: yeni, daha küçük bir hamur olur.',
    act: () => { const f = G.left(s) === s.w * s.h, nx = f ? null : G.knead(s); return { t: nx ? `Yoğur → ${nx.w}×${nx.h}` : 'Yoğur', on: !!nx && !over && !anim, f: knead }; },
    down(x, y) { if (over || anim || auto) return; const i = order.findIndex((o, j) => !o.done && Math.hypot(slot(j).x - x, slot(j).y - y) < 44); if (i >= 0) { drag = { i, x, y }; Sound.note(420, 0.06); } },
    move(x, y) { if (drag) Object.assign(drag, { x, y }); }, up() { if (!drag) return; const d = drag; drag = null; if (!put(d.i, ...at(d)) && d.y < 380) Sound.note(180, 0.1, 'square', 0.05); },
    solve() { s = G.sheet(l.w, l.h); order.forEach((o) => { o.done = false; }); over = false; auto = l.sol.slice(); wait = 0.5; api.button(); },
    step(dt) { if (anim) { anim = Math.max(0, anim - dt); if (!anim) api.button(); } if (auto && !anim && !over && (wait -= dt) < 0) { const m = auto.shift(); wait = 0.75; if (!m) return; if (m === 'knead') knead(); else put(order.findIndex((o) => !o.done && o.k === m[0]), m[1], m[2]); } },
    draw(c) {
      for (let i = 0; i < 9; i++) box(c, -10, i * 70, 420, 34, 0, '#ffffff0b');
      const g = geo(), all = []; s.c.forEach((v, i) => v && all.push([i % s.w, (i / s.w) | 0]));
      if (anim) { const t = 1 - anim / 0.7, r = 74; if (t < 0.5) { const g0 = { c: Math.min(54, 318 / old.w, 318 / old.h) }, k = 1 - ease(t * 2); old.c.forEach((v, i) => { if (v) { const x = (i % old.w + 0.5 - old.w / 2) * g0.c * k, y = (((i / old.w) | 0) + 0.5 - old.h / 2) * g0.c * k; disc(c, W / 2 + x, 178 + y, g0.c * 0.6, '#f3cf8e'); } }); disc(c, W / 2, 178, r * ease(t * 2) * 0.8, '#f3cf8e'); } else { const k = ease((t - 0.5) * 2); c.save(); c.translate(W / 2, 178); c.scale(lerp(0.45, 1, k), lerp(0.45, 1, k)); c.translate(-W / 2, -178); blob(c, all, g.x, g.y, g.c, '#f3cf8e'); c.restore(); } }
      else {
        blob(c, all, g.x, g.y + 7, g.c, '#0d4a48'); blob(c, all, g.x, g.y, g.c, '#f3cf8e'); for (const [a, b] of all) disc(c, g.x + (a + 0.5) * g.c, g.y + (b + 0.5) * g.c, 2.2, '#d9ab5f');
        if (drag) { const [x, y] = at(drag), k = order[drag.i].k; if (G.fits(s, k, x, y)) blob(c, G.CUT[k], g.x + x * g.c, g.y + y * g.c, g.c, CK[k] + 'cc', -2); }
      }
      order.forEach((o, i) => { const p = slot(i); disc(c, p.x, p.y, 40, o.done ? '#ffffff2b' : '#ffffff18'); if (!drag || drag.i !== i) cookie(c, o.k, p.x, p.y, 18, o.done); });
      if (drag) cookie(c, order[drag.i].k, drag.x, drag.y - 54, g.c * 0.94, false);
    },
  };
}

// ------------------------------------------------------------------ 2. Balık Hikâyesi
const CM = ['5 cm', '10 cm', '20 cm', '40 cm', '80 cm', '1,5 m', '3 m', '6 m', '12 m', '25 m', '50 m', '100 m', '200 m'];
function fish(c, x, y, r, f = '#1b7fcc') { poly(c, [[x - r * 0.7, y], [x - r * 1.45, y - r * 0.6], [x - r * 1.45, y + r * 0.6]], f); oval(c, x, y, r, r * 0.62, f); oval(c, x + r * 0.1, y + r * 0.2, r * 0.7, r * 0.3, '#ffffff40'); disc(c, x + r * 0.5, y - r * 0.14, r * 0.15, '#fff'); disc(c, x + r * 0.54, y - r * 0.14, r * 0.08, '#1a1030'); }
function makeGossip(l, api) {
  const base = l.cells.map((c) => (c ? c.d : 0)); let dirs = base.slice(), run = null, t = 0, seen = -1, shake = -1, sh = 0, auto = 0;
  const cs = Math.min(92, 370 / l.w, 540 / l.h), ox = (W - cs * l.w) / 2, oy = (H - cs * l.h) / 2 - 4, P = (i) => [ox + (i % l.w + 0.5) * cs, oy + (((i / l.w) | 0) + 0.5) * cs], r = cs * 0.29;
  const used = () => dirs.reduce((a, d, i) => a + (d - base[i] + 4) % 4, 0), SKIN = ['#ffd9b3', '#e8b088', '#c98a5e', '#8d5a3a', '#ffe3c7'], TOP = ['#e8336d', '#7b4bd6', '#0e9aa7', '#f0642f', '#3f9142'];
  const goal = () => api.goal(`Dede en az ${CM[l.need]} balık duysun, patron duymasın. Çevirme hakkın: ${l.turns - used()}`);
  const STEP = 0.62;
  const start = () => { if (run) return; run = G.gossip(l, dirs); t = 0; seen = -1; api.button(); };
  return {
    goal: `Dede en az ${CM[l.need]} balık duysun, patron duymasın. Çevirme hakkın: ${l.turns}`,
    act: () => ({ t: 'Hikâyeyi anlat', on: !run, f: start }), again() { run = null; api.button(); goal(); },
    down(x, y) { if (run) return; l.cells.forEach((q, i) => { if (!q) return; const [px, py] = P(i); if (Math.hypot(px - x, py - y) > cs * 0.46) return; if (q.k !== 'n') { shake = i; sh = 0.3; return; } const o = dirs[i]; dirs[i] = (o + 1) % 4; if (used() > l.turns) { if ((o - base[i] + 4) % 4) dirs[i] = base[i]; else { dirs[i] = o; shake = i; sh = 0.3; Sound.note(170, 0.12, 'square', 0.05); return; } } Sound.note(500 + 50 * dirs[i], 0.08); goal(); }); }, move() {}, up() {},
    solve() { dirs = l.sol.slice(); run = null; goal(); auto = 0.8; },
    step(dt) { sh = Math.max(0, sh - dt); if (auto && (auto -= dt) <= 0) { auto = 0; start(); } if (!run) return; t += dt; const h = Math.floor(t / STEP); if (h !== seen) { seen = h; const now = run.steps.filter((q) => q.hop === h); now.forEach((q) => { const [x, y] = P(q.to); Bits.pop(x, y, q.deaf ? '#fff' : '#1b7fcc', 8); }); if (now.length) Sound.note(262 * 2 ** (h / 6), 0.16); if (h > Math.max(0, ...run.steps.map((q) => q.hop)) && !run.end) { run.end = true; if (run.win) api.win(`Dedenin duyduğu balık: ${CM[run.size]}!`); else api.lose(run.boss ? 'Patron da duydu! Balığa gittiğin ortaya çıktı.' : run.size > 0 ? `Dede ${CM[run.size]} balığa şaşırmadı. Hikâye daha çok kişiden geçmeli.` : 'Hikâye dedeye hiç ulaşmadı.'); } } },
    draw(c) {
      const T = run ? t / STEP : -1;
      for (let i = 0; i < l.cells.length; i++) { const x = i % l.w, y = (i / l.w) | 0; if ((x + y) % 2) box(c, ox + x * cs, oy + y * cs, cs, cs, 14, '#ffffff38'); }
      l.cells.forEach((q, i) => { if (!q || q.k === 't' || q.k === 'b' || q.k === 'x') return; for (const d of q.k === 'c' ? [0, 1, 2, 3] : [dirs[i]]) { const [x, y] = P(i), j = G.facing(l, i, d), v = G.DIR[d]; if (j >= 0) { const [a, b] = P(j); line(c, [[x + v[0] * r * 1.5, y + v[1] * r * 1.5], [a - v[0] * r * 1.5, b - v[1] * r * 1.5]], 3, '#7a4a0066', [1, 8]); } const bx = x + v[0] * r * 1.42, by = y + v[1] * r * 1.42, n = [-v[1], v[0]], z = r * 0.36; poly(c, [[bx + v[0] * z, by + v[1] * z], [bx + n[0] * z, by + n[1] * z], [bx - n[0] * z, by - n[1] * z]], '#7a3d00'); } });
      l.cells.forEach((q, i) => {
        if (!q) return; let [x, y] = P(i); if (shake === i && sh) x += Math.sin(sh * 60) * 4; const heard = run && run.hop[i] >= 0 && run.hop[i] <= T, v = q.k === 'c' || q.k === 't' || q.k === 'b' || q.k === 'x' ? [0, 0] : G.DIR[dirs[i]], b = heard && !calm ? Math.abs(Math.sin(t * 9)) * 3 : 0; y -= b;
        const skin = q.k === 'b' ? '#e8a98a' : SKIN[i % 5], top = q.k === 'b' ? '#2b2b3a' : q.k === 't' ? '#5b7f95' : TOP[(i * 3) % 5];
        oval(c, x, y + r * 0.95 + b, r * 0.95, r * 0.3, '#7a4a0040'); c.fillStyle = top; c.beginPath(); c.roundRect(x - r * 0.9, y + r * 0.35, r * 1.8, r * 0.72, [r * 0.5, r * 0.5, 6, 6]); c.fill(); disc(c, x, y, r * 0.86, skin);
        if (q.k === 't') { disc(c, x - r * 0.45, y + r * 0.5, r * 0.34, '#fff'); disc(c, x + r * 0.45, y + r * 0.5, r * 0.34, '#fff'); disc(c, x, y + r * 0.68, r * 0.42, '#fff'); box(c, x - r * 0.95, y - r * 0.72, r * 1.9, r * 0.22, 5, '#33505f'); box(c, x - r * 0.6, y - r * 1.16, r * 1.2, r * 0.5, 7, '#33505f'); face(c, x, y - r * 0.02, r * 0.8, heard ? 1 : 0); }
        else if (q.k === 'b') { box(c, x - r * 0.8, y - r * 0.92, r * 1.6, r * 0.36, 9, '#2b2b3a'); poly(c, [[x - 4, y + r * 0.72], [x + 4, y + r * 0.72], [x, y + r * 1.08]], '#e8336d'); face(c, x, y, r * 0.86, -1); line(c, [[x - r * 0.5, y - r * 0.42], [x - r * 0.12, y - r * 0.24]], 3, '#2b2b3a'); line(c, [[x + r * 0.5, y - r * 0.42], [x + r * 0.12, y - r * 0.24]], 3, '#2b2b3a'); }
        else { c.fillStyle = ['#4a2c17', '#1f1a24', '#a8491f', '#5e3b7d', '#d8a431'][(i * 7) % 5]; c.beginPath(); c.arc(x, y - r * 0.12, r * 0.88, Math.PI * 1.02, Math.PI * 1.98); c.fill(); face(c, x, y + r * 0.1, r * 0.8, q.k === 'x' ? 0 : 1, v[0], v[1]); if (q.k === 'x') { c.strokeStyle = '#1a1030'; c.lineWidth = 4; c.beginPath(); c.arc(x, y, r * 0.98, Math.PI, TAU); c.stroke(); box(c, x - r * 1.15, y - 6, r * 0.36, r * 0.62, 5, '#1a1030'); box(c, x + r * 0.8, y - 6, r * 0.36, r * 0.62, 5, '#1a1030'); } if (q.k === 'c') { poly(c, [[x + r * 0.2, y + r * 0.5], [x + r * 1.05, y + r * 0.1], [x + r * 1.05, y + r * 1]], '#fff'); poly(c, [[x + r * 0.2, y + r * 0.5], [x + r * 0.55, y + r * 0.32], [x + r * 0.55, y + r * 0.7]], '#e8336d'); } }
        if (i === l.start && !run) { disc(c, x + r * 0.95, y - r * 0.95, r * 0.62, '#fff'); fish(c, x + r * 1.02, y - r * 0.95, r * 0.3); }
        const lab = q.k === 'b' ? 'Patron' : q.k === 't' ? 'Dede' : i === l.start ? 'Balıkçı' : ''; if (lab) { c.font = '700 13px "Baloo 2",sans-serif'; const w = c.measureText(lab).width + 14; box(c, x - w / 2, y + r * 1.06 + b, w, 19, 9, '#2a1c05'); word(c, lab, x, y + r * 1.06 + b + 10.5, 13, '#fff'); }
      });
      if (run) run.steps.forEach((q) => { const k = T - (q.hop - 1); if (k < 0 || k > 1.25) return; const [x0, y0] = P(q.from), [x1, y1] = P(q.to), e = ease(clamp(k, 0, 1)), x = lerp(x0, x1, e), y = lerp(y0, y1, e) - Math.sin(e * Math.PI) * 26 - r, z = 9 + q.hop * 3.4; c.globalAlpha = q.deaf && k > 0.8 ? 0.3 : 1; oval(c, x, y, z * 1.9 + 8, z * 1.05 + 12, '#fff'); fish(c, x + z * 0.2, y - 5, z); word(c, CM[q.hop], x, y + z * 0.62 + 4, 14, '#1a1030'); c.globalAlpha = 1; });
    },
  };
}

// ------------------------------------------------------------------ 3. Öğle Uykusu
function makeSun(l, api) {
  let sh = l.shades.map((s) => ({ ...s })), hour = 2, drag = null, run = false, ended = false, auto = 0; const GY = 400, U = 350 / G.COLS, X = (x) => 20 + (x + 0.5) * U;
  const start = () => { if (run) return; run = true; ended = false; hour = 0; api.button(); };
  const cat = (c, x, y, s, mood) => { const f = '#f08a3c'; oval(c, x, y - 9 * s, 21 * s, 12 * s, f); c.strokeStyle = f; c.lineWidth = 6 * s; c.lineCap = 'round'; c.beginPath(); c.arc(x - 20 * s, y - 14 * s, 9 * s, Math.PI * 0.6, Math.PI * 1.7); c.stroke(); disc(c, x + 13 * s, y - 20 * s, 12 * s, f); poly(c, [[x + 3 * s, y - 25 * s], [x + 5 * s, y - 38 * s], [x + 13 * s, y - 30 * s]], f); poly(c, [[x + 23 * s, y - 25 * s], [x + 22 * s, y - 38 * s], [x + 14 * s, y - 30 * s]], f); face(c, x + 13 * s, y - 20 * s, 12 * s, mood); };
  const ice = (c, x, y, s, melt) => { const m = clamp(melt, 0, 1); oval(c, x, y, (8 + 16 * m) * s, 3.5 * s, '#ff8fb8'); poly(c, [[x - 10 * s, y - 24 * s], [x + 10 * s, y - 24 * s], [x, y]], '#d9964a'); disc(c, x, y - (31 - 5 * m) * s, (13 - 4 * m) * s, '#ff8fb8'); if (m < 0.5) disc(c, x, y - 45 * s, 9 * s * (1 - m), '#fff3d6'); face(c, x, y - (31 - 5 * m) * s, 11 * s, m > 0.95 ? -1 : 1); };
  return {
    goal: 'Şemsiyeleri sürükle. Kediler güneş, dondurmalar gölge ister. Gökyüzünde parmağını kaydırıp saati değiştir.',
    act: () => ({ t: 'Günü başlat', on: !run, f: start }), again() { run = false; ended = false; hour = 2; api.button(); },
    down(x, y) { if (run) return; let b = 34; sh.forEach((s, i) => { const d = Math.abs(X(s.x) - x); if (d < b && y > GY - G.SHADE[s.k].y * U - 40 && y < GY + 30) { b = d; drag = i; } }); if (drag === null && y < GY) drag = 'sun'; this.move(x, y); },
    move(x) { if (drag === null) return; if (drag === 'sun') { hour = clamp((x - 25) / 340 * (G.HOURS - 1), 0, G.HOURS - 1); return; } const v = clamp(Math.round((x - 20) / U - 0.5), 0, G.COLS - 1); if (sh[drag].x !== v && G.free(l, sh, drag, v)) { sh[drag].x = v; Sound.note(300 + v * 25, 0.05); } }, up() { drag = null; },
    solve() { sh.forEach((s, i) => { s.x = l.sol[i]; }); run = false; ended = false; auto = 0.7; },
    step(dt) { if (auto && (auto -= dt) <= 0) { auto = 0; start(); } if (!run || ended) return; const o = Math.floor(hour); hour += dt * 2.6; if (Math.floor(hour) !== o) Sound.note(392 + 30 * o, 0.1, 'sine', 0.12); if (hour >= G.HOURS - 1) { hour = G.HOURS - 1; ended = true; const bad = l.items.filter((t) => !G.happy(t, sh)); setTimeout(() => (bad.length ? api.lose(bad.some((t) => t.k === 'ice') ? 'Bir dondurma eridi. Altındaki çubukta sarı saatleri azalt.' : 'Bir kedi üşüdü. Gölgesini azalt.') : api.win('Kediler uyudu, dondurmalar sağlam.')), 450); } },
    draw(c) {
      const a = G.sunAngle(hour), n = Math.abs(hour / (G.HOURS - 1) - 0.5) * 2, g = c.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, `hsl(${lerp(205, 262, n ** 2)} 78% ${lerp(62, 52, n)}%)`); g.addColorStop(1, `hsl(${lerp(196, 372, n ** 1.6)} 85% ${lerp(82, 72, n)}%)`); c.fillStyle = g; c.fillRect(-300, -300, 1000, GY + 300);
      const sx = W / 2 + Math.cos(a) * 172, sy = GY - 20 - Math.sin(a) * 340; for (let i = 0; i < 12; i++) { const q = i / 12 * TAU + hour * 0.3; line(c, [[sx + Math.cos(q) * 36, sy + Math.sin(q) * 36], [sx + Math.cos(q) * 47, sy + Math.sin(q) * 47]], 5, '#fff2a8'); } disc(c, sx, sy, 29, '#ffd23f'); face(c, sx, sy, 24, 1, 0, 0, '#a85b00');
      box(c, -300, GY - 26, 1000, 40, 0, '#1a9fb5'); box(c, -300, GY - 4, 1000, 400, 0, '#ffd98a');
      const k = Math.cos(a) / Math.sin(a); c.save(); c.beginPath(); c.rect(0, 0, W, GY + 10); c.clip(); for (const s of sh) { const p = G.SHADE[s.k], x = X(s.x), t = GY - p.y * U, w = p.hw * U, o = -k * p.y * U; poly(c, [[x - w, t], [x + w, t], [x + w + o, GY], [x - w + o, GY]], '#1b2a6b26'); oval(c, x + o, GY + 1, w, 6, '#1b2a6b66'); } c.restore();
      const H2 = Math.round(hour);
      l.items.forEach((t, i) => { const d = G.day(t.x, sh), past = d.filter((v, h) => v && h <= hour).length, total = d.filter(Boolean).length, x = X(t.x), y = GY + 4; if (t.k === 'cat') cat(c, x, y, 1, run ? (d[H2] ? 1 : -1) : 1); else ice(c, x, y, 1, run ? past / (t.n + 1) : 0); const ry = GY + 36 + i * 40, ok = G.happy(t, sh); box(c, 14, ry - 17, W - 28, 35, 12, '#ffffffb8'); if (t.k === 'cat') cat(c, 38, ry + 13, 0.62, 1); else ice(c, 38, ry + 13, 0.52, 0); for (let h = 0; h < G.HOURS; h++) box(c, 64 + h * 15, ry - 9, 13, 18, 4, d[h] ? '#ffb703' : '#4361a8'); if (run || drag === 'sun') box(c, 64 + H2 * 15 - 1.5, ry + 11, 16, 3, 1, '#241a33'); word(c, `${total} / ${t.k === 'cat' ? 'en az' : 'en çok'} ${t.n}`, W - 24, ry + 1, 15, ok ? '#1f7a3a' : '#b3213f', 'right'); line(c, [[x, y + 6], [x, ry - 17]], 1, '#00000014'); });
      sh.forEach((s, i) => { const p = G.SHADE[s.k], x = X(s.x), t = GY - p.y * U, w = p.hw * U, col = s.k === 'palm' ? ['#1f6fd1', '#fff'] : ['#e8336d', '#fff']; line(c, [[x, GY + 4], [x, t - 6]], 4, '#7a4a1c'); c.save(); c.beginPath(); c.ellipse(x, t + 3, w, w * 0.62, 0, Math.PI, TAU); c.closePath(); c.fillStyle = col[0]; c.fill(); c.clip(); for (const q of [-0.55, 0.55]) oval(c, x + q * w, t + 3, w * 0.2, w * 0.7, col[1]); c.restore(); disc(c, x, t - w * 0.6, 3.5, col[0]); if (drag === i) disc(c, x, GY + 12, 7, '#241a33'); });
    },
  };
}

// ------------------------------------------------------------------ 4. Aynı Anda
const Things = {
  cup(c) { c.strokeStyle = '#ffd23f'; c.lineWidth = 9; c.beginPath(); c.arc(70, 48, 13, -1.4, 1.5); c.stroke(); c.fillStyle = '#ffd23f'; c.beginPath(); c.roundRect(20, 22, 50, 58, [6, 6, 20, 20]); c.fill(); box(c, 20, 40, 50, 9, 0, '#fff'); face(c, 45, 62, 17, 1); },
  vase(c) { line(c, [[45, 34], [38, 12]], 3, '#4caf6d'); line(c, [[46, 34], [57, 14]], 3, '#4caf6d'); disc(c, 38, 11, 8, '#ff5d8f'); disc(c, 58, 13, 8, '#ff9f1c'); c.fillStyle = '#35c2d6'; c.beginPath(); c.moveTo(34, 28); c.lineTo(56, 28); c.quadraticCurveTo(54, 40, 66, 54); c.quadraticCurveTo(70, 80, 45, 82); c.quadraticCurveTo(20, 80, 24, 54); c.quadraticCurveTo(36, 40, 34, 28); c.fill(); face(c, 45, 60, 17, 1); },
  plate(c) { disc(c, 45, 48, 35, '#fff'); disc(c, 45, 48, 25, '#ffb3c9'); disc(c, 45, 48, 22, '#fff'); face(c, 45, 48, 18, 1); },
  cake(c) { box(c, 14, 46, 62, 36, 7, '#c0703a'); box(c, 14, 60, 62, 7, 0, '#ffe3c7'); c.fillStyle = '#ff8fb8'; c.beginPath(); c.roundRect(12, 38, 66, 16, 8); c.fill(); for (const x of [22, 38, 54, 68]) disc(c, x, 54, 6, '#ff8fb8'); box(c, 42, 18, 7, 21, 3, '#35c2d6'); oval(c, 45.5, 12, 4, 7, '#ffd23f'); },
};
function makeSync(l, api) {
  const n = l.items.length, items = l.items.map(([k, d], i) => { const pic = document.createElement('canvas'); pic.width = pic.height = 180; const pc = pic.getContext('2d'); pc.scale(2, 2); Things[k](pc); const parts = [], q = 4, z = 90 / q; let sd = i * 97 + 13; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647; for (let a = 0; a < q; a++) for (let b = 0; b < q; b++) for (const u of [0, 1]) { const x = a * z, y = b * z, p = u ? [[x, y], [x + z, y], [x + z, y + z]] : [[x, y], [x + z, y + z], [x, y + z]]; parts.push({ p, cx: (p[0][0] + p[1][0] + p[2][0]) / 3, cy: (p[0][1] + p[1][1] + p[2][1]) / 3, dx: (rnd() - 0.5) * 130, dy: -rnd() * 190 + 45, r: (rnd() - 0.5) * 9 }); } return { k, d, left: d, on: false, end: 0, pic, parts, x: (i + 1) * W / (n + 1) + (n === 2 ? (i ? 14 : -14) : 0) }; });
  let time = 0, over = false, auto = false, broke = 0; const SHELF = 545, PX = 46, TOP = 262;
  const start = (it) => { if (it.on || over) return; it.on = true; Sound.note(220 + 55 * items.indexOf(it), 0.25, 'sine', 0.2); };
  return {
    goal: l.fog ? 'Bu kez çubuklar dokununca gizleniyor. Hepsi yine aynı anda bütünleşsin.' : 'Eşyaya dokun, kendini onarmaya başlasın. Hepsi aynı anda bütünleşmeli!',
    down(x) { if (over || auto) return; let b = null; for (const it of items) if (!b || Math.abs(it.x - x) < Math.abs(b.x - x)) b = it; start(b); }, move() {}, up() {},
    solve() { items.forEach((i) => Object.assign(i, { left: i.d, on: false, end: 0 })); time = 0; over = false; auto = true; broke = 0; },
    step(dt) {
      if (broke) { broke = Math.min(1, broke + dt * 2.5); } if (over) return; time += dt;
      if (auto) { const m = Math.max(...items.map((i) => i.d)); items.forEach((i) => { if (time > 0.8 + m - i.d) start(i); }); }
      for (const i of items) if (i.on && i.left > 0) { i.left -= dt; if (i.left <= 0) { i.end = time + i.left; i.left = 0; Bits.pop(i.x, SHELF - 45, '#fff', 20); Sound.note(523 * [1, 1.26, 1.5, 2][items.filter((q) => q.end).length - 1], 0.5); } }
      const done = items.filter((i) => i.end), first = Math.min(...done.map((i) => i.end)); if (!done.length) return;
      if (done.length === n) { over = true; const d = Math.max(...done.map((i) => i.end)) - first; if (d <= l.tol) setTimeout(() => api.win(d < 0.1 ? `Kusursuz! Fark ${d.toFixed(2).replace('.', ',')} saniye` : `Aradaki fark ${d.toFixed(2).replace('.', ',')} saniye`), 700); else fail(); } else if (time - first > l.tol) fail();
      function fail() { over = true; broke = 0.01; done.forEach((i) => Bits.pop(i.x, SHELF - 45, '#ff8fb8', 26, 240)); Sound.bad(); setTimeout(() => api.lose('Erken biten bekleyemedi ve yine kırıldı. Uzun çubuktan başla, çubuklar eşitlenince diğerine dokun.'), 900); }
    },
    draw(c) {
      box(c, 24, 24, W - 48, TOP + 8, 26, '#00000026'); for (let i = 1; i < 5; i++) line(c, [[38, 28 + TOP - i * PX], [W - 38, 28 + TOP - i * PX]], 1, '#ffffff1f'); line(c, [[38, 28 + TOP], [W - 38, 28 + TOP]], 3, '#ffffff66'); word(c, 'kalan süre', 44, 44, 14, '#ffffffaa', 'left');
      box(c, -300, SHELF, 1000, 14, 0, '#d98e4a'); box(c, -300, SHELF + 14, 1000, 300, 0, '#2a1136');
      for (const it of items) {
        const y = 28 + TOP, h = it.left * PX, hide = l.fog && it.on && it.left > 0; box(c, it.x - 17, y - (hide ? 62 : h), 34, hide ? 62 : h, 9, hide ? '#ffffff30' : it.on ? '#ffd23f' : '#ff5d8f'); if (hide) word(c, '?', it.x, y - 30, 26, '#fff'); if (!it.on && !calm) disc(c, it.x, SHELF + 34 + Math.sin(time * 5) * 3, 6, '#ff5d8f');
        const s = broke && it.end ? broke * 0.8 : it.left / 4.2, z = n > 3 ? 0.92 : 1.12, e = s <= 0 ? 0 : 0.18 + s * 0.82; oval(c, it.x, SHELF + 2, 40 * z, 6, '#0004');
        if (!e) { const bounce = it.end ? Math.max(0, 1 - (time - it.end) * 4) : 0; c.save(); c.translate(it.x, SHELF); c.scale(z * (1 + bounce * 0.16), z * (1 - bounce * 0.12)); c.drawImage(it.pic, -45, -83, 90, 90); c.restore(); continue; }
        for (const p of it.parts) { c.save(); const px = it.x + (p.cx - 45) * z + p.dx * e * (n > 3 ? 0.55 : 0.85), py = Math.min(SHELF - 4, SHELF + (p.cy - 83) * z + p.dy * e); c.translate(px, py); c.rotate(p.r * e); c.scale(z, z); c.translate(-p.cx, -p.cy); c.beginPath(); p.p.forEach(([x, q], i) => (i ? c.lineTo(x, q) : c.moveTo(x, q))); c.closePath(); c.clip(); c.drawImage(it.pic, 0, 0, 90, 90); c.restore(); }
      }
    },
  };
}

// ------------------------------------------------------------------ 5. Kopyacı
function makeCopy(l, api) {
  let t = 0, jumps = [], over = false, auto = null, want = 0, hit = null; const V = 150, PXX = 92, LANE = [{ y: 272, h: 82, s: 1 }, { y: 520, h: 62, s: 0.72 }], HZ = 1 / 120; let acc = 0;
  const kid = () => jumps.map((j) => j + l.delay), air = () => jumps.length && t - jumps[jumps.length - 1] < G.AIR;
  const jump = () => { if (over) return; if (air()) { want = t; return; } jumps.push(t); Sound.note(440, 0.12); };
  const human = (c, x, y, s, col, mood, leg, up) => { oval(c, x, y + 3, 20 * s, 5 * s, '#0002'); y -= up; const a = up ? 0.7 : Math.sin(leg) * 0.7; for (const q of [-1, 1]) line(c, [[x, y - 24 * s], [x + Math.sin(a * q) * 17 * s, y - 2 * s]], 8 * s, '#2a3a6b'); line(c, [[x, y - 46 * s], [x + (up ? 17 : Math.sin(-a) * 16) * s, y - (up ? 62 : 32) * s]], 6 * s, col); box(c, x - 11 * s, y - 52 * s, 22 * s, 32 * s, 9 * s, col); line(c, [[x, y - 46 * s], [x - (up ? 17 : Math.sin(-a) * 16) * s, y - (up ? 62 : 32) * s]], 6 * s, col); disc(c, x + 2 * s, y - 66 * s, 16 * s, '#ffd9b3'); c.fillStyle = s < 0.9 ? '#e07a1f' : '#4a2c17'; c.beginPath(); c.arc(x + 1 * s, y - 69 * s, 16.5 * s, Math.PI * 0.95, Math.PI * 1.9); c.fill(); if (s < 0.9) { disc(c, x - 2 * s, y - 87 * s, 5 * s, '#e07a1f'); } else line(c, [[x + 3 * s, y - 58 * s], [x + 13 * s, y - 58 * s]], 4, '#4a2c17'); face(c, x + 5 * s, y - 67 * s, 13 * s, mood, 0.4, 0); };
  return {
    goal: `Zıplamak için dokun. Çocuk aynısını ${String(l.delay).replace('.', ',')} saniye sonra yapar. İkisini de koru!`,
    down() { if (!auto) jump(); }, move() {}, up() {}, solve() { t = 0; jumps = []; over = false; hit = null; auto = l.sol.slice(); },
    step(dt) { if (over) return; acc += dt; while (acc > HZ && !over) { acc -= HZ; t += HZ; if (auto && auto.length && t >= auto[0]) { auto.shift(); jump(); } if (want && !air()) { if (t - want < 0.16) { want = 0; jump(); } else want = 0; } const k = kid(); for (const j of k) if (t >= j && t - HZ < j) Sound.note(660, 0.1); for (const o of l.obs) if (G.hits(o, t, G.height(t, o.lane ? k : jumps))) { over = true; hit = o; Bits.pop(PXX, LANE[o.lane].y - 30, '#fff', 20); Sound.bad(); setTimeout(() => api.lose(o.k === 'bird' ? (o.lane ? 'Çocuk zıplayınca kuşa çarptı.' : 'Baba kuşa çarptı. Kuş gelirken yerde kal.') : o.lane ? `Çocuk takıldı. Onun engeli soluk çocuğa gelince zıpla.` : 'Baba takıldı.'), 700); return; } if (t >= l.len) { over = true; api.win('Baba da çocuk da eve sağ salim vardı.'); return; } } },
    draw(c) {
      const k = kid(); [['#8fdcf5', '#5bbf5f', '#3f9a4a'], ['#ffd0a6', '#f0a04b', '#cf7a2a']].forEach((q, i) => { const L0 = LANE[i], y0 = i ? 300 : -300; c.save(); c.beginPath(); c.rect(-300, y0, 1000, i ? 700 : 600); c.clip(); c.fillStyle = q[0]; c.fillRect(-300, y0, 1000, 900); for (let j = -2; j < 6; j++) { const x = ((j * 170 - t * 30) % 1360 + 1360) % 1360 - 300; disc(c, x, L0.y + 40, 95, i ? '#ffb97a' : '#b6ecc0'); } for (let j = 0; j < 8; j++) { const x = ((j * 190 - t * 70) % 1520 + 1520) % 1520 - 300; if (i) { box(c, x, L0.y - 74, 58, 74, 5, '#fff1df'); poly(c, [[x - 7, L0.y - 74], [x + 65, L0.y - 74], [x + 29, L0.y - 104]], '#d9534f'); box(c, x + 21, L0.y - 34, 17, 34, 3, '#8a5a34'); } else { box(c, x + 16, L0.y - 40, 9, 40, 2, '#8a5a34'); disc(c, x + 20, L0.y - 60, 28, '#4fae62'); } } box(c, -300, L0.y, 1000, 900, 0, q[1]); for (let j = 0; j < 24; j++) { const x = ((j * 60 - t * V) % 1440 + 1440) % 1440 - 300; box(c, x, L0.y + 9, 28, 5, 2, q[2]); } c.restore(); });
      box(c, -300, 296, 1000, 8, 0, '#fff');
      const gx = PXX + V * (l.delay + G.AIR / 2); c.globalAlpha = 0.33; human(c, gx, LANE[1].y, 0.72, '#241a33', 1, 0, 58); c.globalAlpha = 1; line(c, [[gx, LANE[1].y + 6], [gx, LANE[1].y + 20]], 4, '#241a33'); word(c, 'engel buradayken zıpla', gx, LANE[1].y + 34, 14, '#241a33');
      for (const o of l.obs) { const x = PXX + (o.t - t) * V, a = LANE[o.lane]; if (x < -300 || x > 700) continue; if (o.k === 'rock') { const h = 34 * a.s; if (o.lane) { box(c, x - 13, a.y - h, 26, h, 5, '#4361a8'); box(c, x - 13, a.y - h * 0.55, 26, 5, 0, '#ffd23f'); } else { box(c, x - 15, a.y - h, 30, h, 4, '#b5651d'); line(c, [[x - 11, a.y - h + 5], [x + 11, a.y - 5]], 4, '#8a4612'); line(c, [[x + 11, a.y - h + 5], [x - 11, a.y - 5]], 4, '#8a4612'); } } else { const y = a.y - 84 * a.s - a.h * 0.62, f = Math.sin(t * 16) * 9; poly(c, [[x + 4, y], [x + 16, y - 13 - f], [x + 17, y + 1]], '#241a33'); oval(c, x, y, 16, 10, '#241a33'); poly(c, [[x - 14, y - 4], [x - 25, y + 1], [x - 14, y + 4]], '#ffb703'); disc(c, x - 8, y - 3, 2.6, '#fff'); } }
      LANE.forEach((a, i) => { const up = G.height(t, i ? k : jumps) * a.h, bad = hit && hit.lane === i; c.save(); if (bad) { c.translate(PXX, a.y); c.rotate(-0.5); c.translate(-PXX, -a.y); } human(c, PXX, a.y, a.s, i ? '#7b4bd6' : '#e8336d', bad ? -1 : 1, t * 11 + i, up); c.restore(); });
      box(c, 24, 16, W - 48, 9, 5, '#ffffff80'); box(c, 24, 16, (W - 48) * clamp(t / l.len, 0.02, 1), 9, 5, '#e8336d');
    },
  };
}

const GAMES = [
  { id: 'hamur', name: 'Son Hamur', bg: '#136f6c', make: makeDough, key: 'dough', view: [0, 62, 250], poster: (g) => { g.down(58, 480); g.move(215, 235); }, lv: 2, say: 'Kurabiyeleri kes, artan hamuru yoğurup daha küçük bir tepsi yap.', near: 'En yakını Cookie-Cutters: hamura kurabiye sığdırıyorsun ama artanı yoğurma yok.' },
  { id: 'balik', name: 'Balık Hikâyesi', bg: '#ffc02e', dark: true, make: makeGossip, key: 'gossip', lv: 1, view: [0, 130, 250], poster: () => {}, say: 'Hikâye her kulakta büyür. Dede kocaman balık duysun, patron hiç duymasın.', near: 'En yakını “I heard a rumor”: dedikodu yayıyorsun ama hikâye büyümüyor.' },
  { id: 'uyku', name: 'Öğle Uykusu', bg: '#ffd98a', dark: true, make: makeSun, key: 'sun', lv: 3, view: [0, 160, 262], poster: () => {}, say: 'Şemsiyeleri yerleştir, sonra bütün gün geçsin: kediler güneşte, dondurmalar gölgede.', near: 'Gölge oyunları var (Shade Dogs, Ka Ge). Fark, bütün günü önceden planlamak.' },
  { id: 'ayni', name: 'Aynı Anda', bg: '#4b1f63', make: makeSync, key: 'sync', lv: 3, view: [0, 312, 256], poster: () => {}, say: 'Kırık eşyalar zamanı geri sarıp onarılıyor. Hepsi tam aynı anda bitmeli.', near: 'Zamanı geri saran çok oyun var; “hepsi aynı anda bitsin” olanına rastlamadım.' },
  { id: 'kopya', name: 'Kopyacı', bg: '#e8336d', make: makeCopy, key: 'copy', lv: 0, view: [0, 165, 400], poster: (g) => { g.solve(); for (let i = 0; i < 208; i++) g.step(1 / 60); }, say: 'Çocuk babasının her zıplayışını bir saniye sonra taklit eder. Tek parmak, iki kişi.', near: 'En yakını Copy Runner. Gecikmeli taklit fikri küçük denemelerde görülmüş.' },
];
