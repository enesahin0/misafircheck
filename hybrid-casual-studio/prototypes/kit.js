// Shared drawing, sound and particle helpers. All coordinates are in a 390 x 600 stage.
const W = 390, H = 600, TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, ease = (t) => 1 - (1 - t) ** 3;
const disc = (c, x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const oval = (c, x, y, a, b, f, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, a, b, rot, 0, TAU); c.fill(); };
const box = (c, x, y, w, h, r, f) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const poly = (c, p, f) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
const line = (c, p, w, s, dash) => { c.strokeStyle = s; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.setLineDash(dash || []); c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]); };
const word = (c, s, x, y, size, f, al = 'center') => { c.font = `700 ${size}px "Baloo 2",system-ui,sans-serif`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = f; c.fillText(s, x, y); };
/** mood: 1 smiling, 0 plain, -1 upset; dx,dy shift the features to show where someone looks */
function face(c, x, y, r, mood = 1, dx = 0, dy = 0, ink = '#2a1c33') {
  const ex = x + dx * r * 0.34, ey = y + dy * r * 0.3 - r * 0.06;
  for (const s of [-1, 1]) { disc(c, ex + s * r * 0.32, ey, r * 0.13, ink); disc(c, ex + s * r * 0.32 + r * 0.04, ey - r * 0.05, r * 0.045, '#fff'); }
  c.strokeStyle = ink; c.lineWidth = Math.max(1.6, r * 0.1); c.lineCap = 'round'; c.beginPath();
  if (mood > 0) c.arc(ex, ey + r * 0.2, r * 0.24, 0.25, Math.PI - 0.25); else if (mood < 0) c.arc(ex, ey + r * 0.62, r * 0.24, Math.PI + 0.35, TAU - 0.35); else { c.moveTo(ex - r * 0.16, ey + r * 0.36); c.lineTo(ex + r * 0.16, ey + r * 0.36); }
  c.stroke();
}
/** Cells drawn as one soft blob: corners are rounded only where there is no neighbour. */
function blob(c, cells, ox, oy, s, fill, grow = 0) {
  const has = new Set(cells.map(([a, b]) => a + ',' + b)), n = (a, b) => has.has(a + ',' + b), R = s * 0.36; c.fillStyle = fill;
  for (const [a, b] of cells) { const q = (dx, dy) => (n(a + dx, b) || n(a, b + dy) ? 0 : R); c.beginPath(); c.roundRect(ox + a * s - grow - 0.4, oy + b * s - grow - 0.4, s + 2 * grow + 0.8, s + 2 * grow + 0.8, [q(-1, -1), q(1, -1), q(1, 1), q(-1, 1)]); c.fill(); }
}
const Sound = { on: true, ac: null,
  note(f, d = 0.16, type = 'triangle', v = 0.16, at = 0) { if (!this.on) return; try { this.ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (this.ac.state === 'suspended') this.ac.resume(); const t = this.ac.currentTime + at, o = this.ac.createOscillator(), g = this.ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + d); o.connect(g).connect(this.ac.destination); o.start(t); o.stop(t + d); } catch { /* no audio here */ } },
  win() { [523, 659, 784, 1047].forEach((f, i) => this.note(f, 0.3, 'triangle', 0.15, i * 0.09)); }, bad() { this.note(196, 0.25, 'sawtooth', 0.07); this.note(147, 0.35, 'sawtooth', 0.07, 0.14); },
};
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const Bits = { a: [], pop(x, y, col, n = 14, sp = 170) { if (calm) return; for (let i = 0; i < n; i++) { const t = Math.random() * TAU, v = sp * (0.4 + Math.random() * 0.7); this.a.push({ x, y, vx: Math.cos(t) * v, vy: Math.sin(t) * v - 60, r: 2 + Math.random() * 4, l: 0.7, col }); } }, step(dt) { this.a = this.a.filter((b) => (b.l -= dt) > 0); for (const b of this.a) { b.vy += 420 * dt; b.x += b.vx * dt; b.y += b.vy * dt; } }, draw(c) { for (const b of this.a) disc(c, b.x, b.y, b.r * Math.min(1, b.l * 3), b.col); } };
