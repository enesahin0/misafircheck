/** Look "Çini" (Istanbul): an İznik tile panel. White glaze, cobalt and turquoise, a little coral red; pointed niches hold the shells. */
import { CylinderGeometry, LatheGeometry, Shape, SphereGeometry, Vector2, type BufferGeometry, type Path } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { merge, paint } from '../gfx/trace';
import type { Look } from './look';
import { BoardPaint, carved, dropGeo, face, landmark, matt, mix, niche, scenery, sheet, solid, texture, washShape, type Ctx, type Scenery } from './tilework';
import './cini.css';

export function ciniLook(): Look {
const WHITE = '#eef3f1', COBALT = '#1d3f9c', DEEP = '#14255f', TURQ = '#1c9ea6', CORAL = '#d9412c', LEAF = '#2a8764';

// ---------- the brush: classic flowers, about 30 units tall, foot at 0,0 ----------
const at = (c: Ctx, x: number, y: number, k: number, r: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, k); c.lineJoin = c.lineCap = 'round'; f(); c.restore(); };
const ink = (c: Ctx, fill: string, line: string, w: number) => { c.fillStyle = fill; c.fill(); if (w) { c.strokeStyle = line; c.lineWidth = w; c.stroke(); } };
const tulip = (c: Ctx, x: number, y: number, k: number, r: number, col = CORAL, line = DEEP) => at(c, x, y, k, r, () => {
  for (const q of [-1, 1]) { c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(q * 15, -2, q * 11, -17, q * 11, -29); c.bezierCurveTo(q * 7, -22, q * 2, -16, 0, -6); c.closePath(); ink(c, col, line, 1.3); }
  c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-8, -5, -7, -19, 0, -33); c.bezierCurveTo(7, -19, 8, -5, 0, 0); c.closePath(); ink(c, col, line, 1.3);
  c.beginPath(); c.moveTo(0, -7); c.quadraticCurveTo(-1.6, -14, 0, -22); c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.stroke();
});
const carnation = (c: Ctx, x: number, y: number, k: number, r: number, col = CORAL, line = DEEP) => at(c, x, y, k, r, () => {
  c.beginPath(); c.moveTo(0, -6); const n = 7; for (let i = 0; i <= n * 2; i++) { const a = -Math.PI / 2 + (i / (n * 2) - 0.5) * 2.5, d = i % 2 ? 26 : 20.5; c.lineTo(Math.cos(a) * d, -6 + Math.sin(a) * d); } c.closePath(); ink(c, col, line, 1.3);
  c.beginPath(); for (let i = 0; i <= n * 2; i++) { const a = -Math.PI / 2 + (i / (n * 2) - 0.5) * 2.1, d = i % 2 ? 16 : 12; c.lineTo(Math.cos(a) * d, -6 + Math.sin(a) * d); } c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.stroke();
  c.beginPath(); c.moveTo(-4, -10); c.lineTo(4, -10); c.quadraticCurveTo(4, 0, 0, 1); c.quadraticCurveTo(-4, 0, -4, -10); ink(c, LEAF, line, 1.1);
});
const rosette = (c: Ctx, x: number, y: number, k: number, a: string, b: string, line = DEEP, n = 8) => at(c, x, y, k, 0, () => {
  for (let i = 0; i < n; i++) { c.save(); c.rotate((i / n) * Math.PI * 2); c.beginPath(); c.moveTo(0, -3); c.bezierCurveTo(-7, -7, -5, -14, 0, -16); c.bezierCurveTo(5, -14, 7, -7, 0, -3); ink(c, a, line, 1.1); c.restore(); }
  c.beginPath(); c.arc(0, 0, 5, 0, 7); ink(c, b, line, 1.1); c.beginPath(); c.arc(0, 0, 1.8, 0, 7); ink(c, '#fff', line, 0);
});
/** the long feathered saz leaf */
const saz = (c: Ctx, x: number, y: number, k: number, r: number, flip: number, col = TURQ, line = DEEP) => at(c, x, y, k, r, () => {
  c.scale(flip, 1); c.beginPath(); c.moveTo(0, 0); const P = (t: number, o: number): [number, number] => { const px = 46 * t, py = -26 * t * t - 6 * Math.sin(t * 3), nx = 0.5, ny = -0.87; return [px + nx * o, py + ny * o]; };
  for (let i = 1; i <= 7; i++) { const t = i / 8, w = 10 * Math.sin(t * Math.PI) ** 0.8; const [ax, ay] = P(t - 0.05, w + 2.4), [bx, by] = P(t, w - 1.2); c.lineTo(ax, ay); c.lineTo(bx, by); } c.lineTo(...P(1, 0)); for (let i = 7; i > 0; i--) c.lineTo(...P(i / 8, -5.5 * Math.sin((i / 8) * Math.PI))); c.closePath(); ink(c, col, line, 1.2);
  c.beginPath(); c.moveTo(3, -1); for (let i = 1; i < 8; i++) c.lineTo(...P(i / 8, 1)); c.strokeStyle = '#fff'; c.lineWidth = 1.3; c.stroke();
});
const stem = (c: Ctx, pts: number[], w: number, col: string) => { c.beginPath(); c.moveTo(pts[0], pts[1]); if (pts.length === 6) c.quadraticCurveTo(pts[2], pts[3], pts[4], pts[5]); else c.bezierCurveTo(pts[2], pts[3], pts[4], pts[5], pts[6], pts[7]); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke(); };
const cypress = (c: Ctx, x: number, y: number, h: number, col: string, line: string, vein: string) => at(c, x, y, h / 60, 0, () => { c.beginPath(); c.rect(-1.6, -8, 3.2, 8); ink(c, '#7a4a2c', line, 0.8); c.beginPath(); c.moveTo(0, -60); c.bezierCurveTo(7, -42, 12, -20, 5, -7); c.quadraticCurveTo(0, -4, -5, -7); c.bezierCurveTo(-12, -20, -7, -42, 0, -60); ink(c, col, line, 1.4); c.beginPath(); for (let i = 0; i < 4; i++) { const yy = -14 - i * 9, w = 5.5 - i * 1.1; c.moveTo(-w, yy - 4); c.quadraticCurveTo(0, yy + 3, w, yy - 4); } c.strokeStyle = vein; c.lineWidth = 1.1; c.stroke(); });
/** a round vase with tulips and carnations, `h` tall */
const vase = (c: Ctx, x: number, y: number, h: number) => at(c, x, y, h / 150, 0, () => {
  stem(c, [0, -34, -4, -70, -2, -112], 2.4, LEAF); stem(c, [0, -34, -20, -56, -17, -84], 2.2, LEAF); stem(c, [0, -34, 20, -52, 16, -74], 2.2, LEAF);
  saz(c, -2, -44, 0.5, -1.5, -1); saz(c, 2, -48, 0.5, 1.4, 1, COBALT);
  tulip(c, -2, -112, 1.05, 0); carnation(c, -17, -82, 0.72, -0.28, COBALT); tulip(c, 16, -73, 0.78, 0.24);
  c.beginPath(); c.moveTo(-5, -38); c.lineTo(5, -38); c.bezierCurveTo(4, -28, 17, -26, 16, -13); c.bezierCurveTo(15, -4, 7, -4, 8, 0); c.lineTo(-8, 0); c.bezierCurveTo(-7, -4, -15, -4, -16, -13); c.bezierCurveTo(-17, -26, -4, -28, -5, -38); ink(c, WHITE, DEEP, 1.6); rosette(c, 0, -14, 0.5, COBALT, CORAL);
});

// ---------- floor: a quiet field of dark tiles ----------
const [fc, f] = sheet(512, 512); f.fillStyle = '#152a63'; f.fillRect(0, 0, 512, 512);
for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
  const x = i * 256, y = j * 256; f.fillStyle = (i + j) % 2 ? '#162d69' : '#142860'; f.fillRect(x + 3, y + 3, 250, 250); f.save(); f.translate(x + 128, y + 128); f.globalAlpha = 0.55;
  const L = '#1f3f86'; for (let q = 0; q < 4; q++) { f.save(); f.rotate((q * Math.PI) / 2); stem(f, [0, -26, 26, -60, 84, -84], 4, L); tulip(f, 0, -44, 1.7, 0, '#20458f', L); f.save(); f.rotate(Math.PI / 4); tulip(f, 0, -120, 1.2, 0, '#1f5b86', L); f.restore(); f.restore(); } rosette(f, 0, 0, 2.2, '#24509c', '#1f6f8c', L); f.restore();
}
const floor = texture(fc, true);

// ---------- Istanbul at dusk, painted like a tile picture ----------
const cloud = (c: Ctx, x: number, y: number, k: number, flip: number, a: number) => at(c, x, y, k, 0, () => { // the curled cloud band of court painters
  c.scale(flip, 1); c.globalAlpha = a; const curl = () => { c.beginPath(); c.moveTo(-62, 4); c.bezierCurveTo(-40, 8, -34, -4, -22, -4); c.bezierCurveTo(-26, -20, -2, -24, 0, -9); c.bezierCurveTo(4, -25, 28, -22, 24, -5); c.bezierCurveTo(34, -9, 44, -1, 38, 6); c.bezierCurveTo(52, 8, 62, 2, 78, 5); c.bezierCurveTo(56, 15, 20, 13, 0, 11); c.bezierCurveTo(-22, 13, -46, 14, -62, 4); c.closePath(); };
  curl(); ink(c, '#4f74bd', '#c9dcf0', 2); c.strokeStyle = '#c9dcf0'; c.lineWidth = 1.7; for (const [px, py, r] of [[-12, -8, 6], [12, -8, 6.5], [30, 1, 4.5]]) { c.beginPath(); c.arc(px, py, r, 0.4, 5.2); c.arc(px + 0.6, py, r * 0.45, 5.2, 9); c.stroke(); }
});
const gull = (c: Ctx, x: number, y: number, k: number, r: number) => at(c, x, y, k, r, () => { c.beginPath(); c.moveTo(-15, -4); c.quadraticCurveTo(-8, -11, 0, 0); c.quadraticCurveTo(8, -11, 15, -4); c.quadraticCurveTo(8, -5.5, 1.6, 3.4); c.lineTo(-1.6, 3.4); c.quadraticCurveTo(-8, -5.5, -15, -4); ink(c, '#f2f6f6', DEEP, 0.9); });
const sky = (c: Ctx, s: Scenery) => {
  const { W, H, k, base, rng } = s, g = c.createLinearGradient(0, 0, 0, base); g.addColorStop(0, '#0c1746'); g.addColorStop(0.42, '#1b2f7a'); g.addColorStop(0.74, '#5a4a92'); g.addColorStop(0.92, '#c9698a'); g.addColorStop(1, '#f0a07c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#dfe9f5'; for (let i = 0; i < 34; i++) { const x = rng() * W, y = rng() * base * 0.6, r = (0.8 + rng() * 1.3) * k; c.globalAlpha = 0.35 + rng() * 0.5; c.beginPath(); for (let j = 0; j < 8; j++) { const a = (j / 8) * Math.PI * 2, d = j % 2 ? r * 0.5 : r * 1.7; c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } c.fill(); } c.globalAlpha = 1;
  cloud(c, W * 0.13, base * 0.44, 0.84 * k, 1, 0.75); cloud(c, W * 0.88, base * 0.56, 0.98 * k, -1, 0.75); cloud(c, W * 0.16, base * 0.76, 0.62 * k, -1, 0.5);
};
const land = (c: Ctx, s: Scenery) => {
  const { W, H, k, base, lit, rng } = s, gold = '#ffcf7a';
  // far shore: houses, small domes and slim towers as one glazed layer
  const row = (y: number, lo: number, hi: number, col: string, line: string, win: number, gap: number) => { for (let x = -10 * k; x < W + 10;) { const w = (15 + rng() * 17) * k, mid = Math.abs(x + w / 2 - W / 2) < gap * k, h = (lo + rng() * (hi - lo)) * k * (mid ? 0.4 : 1), t = rng(); c.beginPath(); c.moveTo(x, y + 6 * k); c.lineTo(x, y - h);
      if (t < 0.28) c.ellipse(x + w / 2, y - h, w * 0.46, w * 0.42, 0, Math.PI, 0); else if (t < 0.72) c.lineTo(x + w / 2, y - h - 8 * k); c.lineTo(x + w, y - h); c.lineTo(x + w, y + 6 * k); ink(c, col, line, 1.3 * k);
      if (t > 0.9 && !mid) { c.beginPath(); c.rect(x + w * 0.35, y - h - 22 * k, 5 * k, 24 * k); ink(c, col, line, 1.1 * k); c.beginPath(); c.moveTo(x + w * 0.35 - 1.5 * k, y - h - 22 * k); c.lineTo(x + w * 0.35 + 2.5 * k, y - h - 34 * k); c.lineTo(x + w * 0.35 + 6.5 * k, y - h - 22 * k); ink(c, TURQ, line, 1.1 * k); }
      for (let yy = y - h + 6 * k; yy < y - 6 * k; yy += 10 * k) for (let xx = x + 4 * k; xx < x + w - 5 * k; xx += 7.5 * k) if (rng() < win) { c.fillStyle = gold; c.beginPath(); c.arc(xx + 1.6 * k, yy, 1.6 * k, Math.PI, 0); c.rect(xx, yy, 3.2 * k, 3.6 * k); c.fill(); } x += w; } };
  row(base - 6 * k, 22, 50, '#4a4b96', '#8c86c4', 0.1 + lit * 0.25, 66); 
  // the big domes, white glaze with cobalt lines
  const M = 1.13 * k; landmark(c, s, W / 2, base - 2 * k, M, DEEP, 1.7 * k, (m) => {
    const g = m.createLinearGradient(0, -100, 0, 0); g.addColorStop(0, '#dfe9ee'); g.addColorStop(1, '#b8cbe0'); m.fillStyle = g; m.fillRect(-170, -150, 340, 160);
    m.fillStyle = '#3f77b8'; m.beginPath(); m.ellipse(0, -36, 28, 26, 0, Math.PI, 0); m.fill(); for (const q of [-30, 30]) { m.beginPath(); m.ellipse(q, -26, 14, 13, 0, Math.PI, 0); m.fill(); } m.strokeStyle = '#a9cbe6'; m.lineWidth = 1.1; for (let i = -3; i <= 3; i++) { m.beginPath(); m.moveTo(i * 1, -61); m.quadraticCurveTo(i * 8.4, -52, i * 8.6, -36); m.stroke(); }
    m.fillStyle = TURQ; for (const x of [-62, -48, 48, 62]) { m.fillRect(x - 5, -104, 10, 20); m.fillRect(x - 5, -63, 10, 5); } m.fillStyle = COBALT; m.fillRect(-60, -37, 120, 3); m.fillRect(-60, -27, 120, 2.2);
    m.fillStyle = mix('#53619c', gold, 0.25 + 0.75 * lit); for (let i = -4; i <= 4; i++) { m.beginPath(); m.arc(i * 8.6, -13, 2.7, Math.PI, 0); m.rect(i * 8.6 - 2.7, -13, 5.4, 10); m.fill(); } for (let i = -3; i <= 3; i++) { m.beginPath(); m.arc(i * 6.6, -31, 1.5, 0, 7); m.fill(); }
  });
  for (const [x, h] of [[0.07, 40], [0.115, 30], [0.245, 34], [0.755, 34], [0.89, 42], [0.94, 30]]) cypress(c, W * x, base + 5 * k, h * k, '#1f6f63', DEEP, '#7cc2ae');
  // the strait: one flat matt band with painted wave scales, no reflections
  const y = base + 2 * k; c.fillStyle = '#1f7f9c'; c.fillRect(0, y, W, H - y); c.strokeStyle = '#58adbd'; c.lineWidth = 1.2 * k; for (let r = 0; r < 5; r++) for (let x = -12 * k + (r % 2) * 9 * k; x < W + 20; x += 18 * k) { c.globalAlpha = 0.55; c.beginPath(); c.arc(x, y + (11 + r * 8) * k, 7.5 * k, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } c.globalAlpha = 1; c.fillStyle = WHITE; c.fillRect(0, y - 1.2 * k, W, 2 * k);
  at(c, W * 0.2, y + 46 * k, 0.95 * k, 0, () => { c.beginPath(); c.moveTo(-26, -5); c.quadraticCurveTo(0, 2, 27, -7); c.quadraticCurveTo(20, 5, 6, 5); c.lineTo(-10, 5); c.quadraticCurveTo(-20, 4, -26, -5); ink(c, CORAL, DEEP, 1.3); c.beginPath(); c.moveTo(-3, -4); c.lineTo(-3, -34); c.quadraticCurveTo(20, -20, 17, -7); c.closePath(); ink(c, WHITE, DEEP, 1.3); });
  gull(c, W * 0.235, base * 0.6, 0.78 * k, -0.15); gull(c, W * 0.49, base * 0.5, 0.6 * k, 0.1); gull(c, W * 0.79, base * 0.72, 0.62 * k, 0.12);
};

// ---------- panel ----------
const board = new BoardPaint(0.1, 0.7), copper = matt({ color: '#c97a4a', roughness: 0.45, metalness: 0.35, envMapIntensity: 0.7 }), glaze = matt({ vertexColors: true, roughness: 0.5, envMapIntensity: 0.4 }, 0.1);
const SIDE = 0.3, HEAD = 0.42, FOOT = 0.46;
const panel = (perRow: number[], pitch: number, rowTop: (r: number) => number, rowH: number) => (c: Ctx, _u: number, w: number, h: number) => {
  c.fillStyle = COBALT; c.fillRect(0, 0, w, h); const x0 = SIDE, y0 = HEAD, fw = w - 2 * SIDE, fh = h - HEAD - FOOT;
  // the field: plain white tiles, each fired a little differently
  const nx = Math.round(fw / 1.15), ny = Math.round(fh / 1.15), tw = fw / nx, th = fh / ny; let seed = 11; const r = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  c.fillStyle = '#c3d3d8'; c.fillRect(x0, y0, fw, fh); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const X = x0 + i * tw, Y = y0 + j * th, g = c.createRadialGradient(X + tw * 0.4, Y + th * 0.35, 0, X + tw / 2, Y + th / 2, tw * 0.8); const t = r() * 0.3; g.addColorStop(0, mix('#eef3f0', '#e3edee', t)); g.addColorStop(1, mix('#e2ebec', '#d6e3e8', t)); c.fillStyle = g; c.fillRect(X + 0.012, Y + 0.012, tw - 0.024, th - 0.024); }
  // flower vases stand where a shorter row leaves room
  perRow.forEach((n, i) => { const room = (fw - n * pitch) / 2; if (room < 0.42) return; const hgt = Math.min(rowH * 0.8, room * 3.0); for (const q of [-1, 1]) { c.save(); c.globalAlpha = 0.8; vase(c, w / 2 + q * (fw / 2 - room / 2 - 0.02), rowTop(i) + rowH - 0.02, hgt); c.restore(); } });
  // border: flowers on cobalt between two turquoise lines
  const line = (x: number, y: number, a: number, b: number, col: string, lw: number) => { c.strokeStyle = col; c.lineWidth = lw; c.strokeRect(x, y, a, b); }; line(x0, y0, fw, fh, TURQ, 0.075); line(x0 + 0.075, y0 + 0.075, fw - 0.15, fh - 0.15, COBALT, 0.018); line(x0 - 0.05, y0 - 0.05, fw + 0.1, fh + 0.1, WHITE, 0.022); line(0.05, 0.05, w - 0.1, h - 0.1, WHITE, 0.022);
  const strip = (len: number, thick: number, put: (d: number, i: number, k: number) => void) => { const n = Math.round(len / (thick * 1.5)) | 1, d = len / n; for (let i = 0; i < n; i++) put((i + 0.5) * d, i, thick); };
  const garland = (len: number, th2: number) => { c.strokeStyle = '#7fc6d6'; c.lineWidth = 0.024; const n = Math.round(len / (th2 * 1.5)) | 1, d = len / n; c.beginPath(); for (let i = 0; i <= n * 12; i++) { const t = i / 12; c.lineTo((t - n / 2) * d, Math.sin(t * Math.PI) * th2 * 0.24); } c.stroke();
    strip(len, th2, (p, i) => { const X = p - len / 2, up = i % 2 ? 1 : -1; if (i % 2) rosette(c, X, up * th2 * 0.02, th2 / 46, WHITE, CORAL, DEEP, 8); else { tulip(c, X, th2 * 0.3, th2 / 58, 0, CORAL, WHITE); saz(c, X - 0.02, th2 * 0.12, th2 / 120, -2.6, 1, TURQ, WHITE); saz(c, X + 0.02, th2 * 0.12, th2 / 120, 2.6, -1, TURQ, WHITE); } }); };
  const place = (x: number, y: number, a: number, len: number, t: number) => { c.save(); c.translate(x, y); c.rotate(a); garland(len, t); c.restore(); };
  place(w / 2, HEAD / 2, 0, w - 0.8, HEAD - 0.1); place(w / 2, h - FOOT / 2, 0, w - 0.8, FOOT - 0.1); place(SIDE / 2, h / 2, -Math.PI / 2, h - 1.3, SIDE - 0.05); place(w - SIDE / 2, h / 2, Math.PI / 2, h - 1.3, SIDE - 0.05);
};
/** Ottoman pointed arch, open below nothing: closed shape. */
const arch = <T extends Path>(p: T, x: number, bottom: number, spring: number, apex: number, r: number): T => { p.moveTo(-x + r, bottom); p.lineTo(x - r, bottom); p.quadraticCurveTo(x, bottom, x, bottom + r); p.lineTo(x, spring); p.bezierCurveTo(x, spring + (apex - spring) * 0.55, x * 0.42, spring + (apex - spring) * 0.72, 0, apex); p.bezierCurveTo(-x * 0.42, spring + (apex - spring) * 0.72, -x, spring + (apex - spring) * 0.55, -x, spring); p.lineTo(-x, bottom + r); p.quadraticCurveTo(-x, bottom, -x + r, bottom); return p; };
const ring = (o: Shape, i: Shape, d: number, b: number) => { o.holes.push(i); return solid(o, d, b, 12); };
const rim = merge([paint(ring(arch(new Shape(), 0.66, -2.33, 1.62, 2.56, 0.16), arch(new Shape(), 0.6, -2.27, 1.62, 2.47, 0.13), 0.34, 0.012), '#c57e50'), paint(ring(arch(new Shape(), 0.605, -2.275, 1.62, 2.48, 0.13), arch(new Shape(), 0.525, -2.195, 1.62, 2.35, 0.08), 0.26, 0.02), '#1fa0a8')]);
const N = { rim, fill: solidFlat(arch(new Shape(), 0.6, -2.27, 1.62, 2.47, 0.13)), pad: solidFlat(arch(new Shape(), 0.78, -2.45, 1.62, 2.74, 0.24)), wash: washShape(1.05, -2.2, 1.7, 0.08), inside: '#16255e', drop: dropGeo('#ffffff', '#1f86e0'), dropMat: matt({ vertexColors: true }, 0.2), hint: '#ff9d00', pale: '#5f7fd8' };
function solidFlat(s: Shape): BufferGeometry { return face(s, 1, 1); }
/** palmettes along the top edge, like the cresting of a pavilion */
const palmette = (k: number): BufferGeometry[] => { const o = (q: number) => { const s = new Shape(); s.moveTo(-0.24 * q, 0); s.bezierCurveTo(-0.3 * q, 0.16 * q, -0.17 * q, 0.2 * q, -0.15 * q, 0.24 * q); s.bezierCurveTo(-0.13 * q, 0.34 * q, -0.03 * q, 0.38 * q, 0, 0.5 * q); s.bezierCurveTo(0.03 * q, 0.38 * q, 0.13 * q, 0.34 * q, 0.15 * q, 0.24 * q); s.bezierCurveTo(0.17 * q, 0.2 * q, 0.3 * q, 0.16 * q, 0.24 * q, 0); s.closePath(); return s; }; return [paint(solid(o(k), 0.22, 0.02), '#1b8f9b'), paint(solid(o(k * 0.62), 0.05, 0.01).translate(0, 0.03, 0.13), '#e9f0ee'), paint(solid(o(k * 0.34), 0.05, 0.01).translate(0, 0.07, 0.17), '#1d5fae')]; };
const POST = [[0.001, 0], [0.17, 0], [0.17, 0.06], [0.1, 0.1], [0.06, 0.2], [0.06, 0.5], [0.12, 0.55], [0.07, 0.6], [0.15, 0.74], [0.16, 0.86], [0.1, 1.0], [0.03, 1.1], [0.001, 1.22]].map(([x, y]) => new Vector2(x, y));

return {
  id: 'cini', burst: { shape: 'leaf', wide: 1.05, line: 0.55, ink: '#f4f8ff', light: 0.15, inner: '#25c2c0', tips: ['#ffffff', '#e8432e', '#2f6fe0'] }, skin: true, bead: copper,
  shells: carved((a, b) => [paint(new RoundedBoxGeometry(0.93, 0.9, 0.8, 4, 0.2), a), paint(new CylinderGeometry(0.385, 0.4, 0.05, 40).rotateX(Math.PI / 2).translate(0, 0, 0.405), b), paint(new CylinderGeometry(0.355, 0.36, 0.05, 40).rotateX(Math.PI / 2).translate(0, 0, 0.42), a)], 0.45, '#ffffff', '#33437f', '#1b2657', '#ffd98a', 0.32),
  light: { key: ['#fff6ea', 1.85], hemi: ['#eef4ff', '#b9c4da', 1.05], rim: ['#ffffff', 0.2], env: 0.5, bloom: 0.16, flash: 0.22 },
  uniforms: { pat: { value: floor } },
  ground: `uniform sampler2D pat;void main(){vec3 c=texture2D(bg,v).rgb;if(v.y<wl){float d=wl-v.y;vec2 p=vec2((v.x-.5)*asp,d)*3.1;c=texture2D(pat,p).rgb*(1.08-.55*d);c=mix(c,vec3(.80,.86,.84),smoothstep(.0012,.0,abs(d-.004)-.0022));c=mix(c,vec3(.018,.36,.40),step(abs(d-.0145),.0055));c=mix(c,vec3(.55,.20,.08),smoothstep(.001,.0,abs(d-.024)-.0014));c+=boom*.035*exp(-d*4.)+vec3(1.,.5,.2)*aura*.03;}gl_FragColor=vec4(c,1.);}`,
  dress: (back, q) => scenery(back, q, sky, land, floor),
  tube: (wet) => niche(N, wet),
  rack(c) {
    const { s, cx, top, rowH, gap } = c, rows = c.perRow.length, H = rows * rowH + (rows - 1) * gap, w = Math.min(c.vw - 8, c.wide + 0.72 * s), y0 = top - 0.74 * s, y1 = Math.min(c.vh - 92, top + H + 0.66 * s), W = w / s, h = (y1 - y0) / s, cy = (y0 + y1) / 2;
    const mat = board.get(W, h, `${c.perRow}|${(c.pitch / s).toFixed(3)}`, panel(c.perRow, c.pitch / s, (r) => (top + r * (rowH + gap) - y0) / s, rowH / s));
    const rect = (a: number, b: number) => { const q = new Shape(); q.moveTo(-a / 2, -b / 2); q.lineTo(a / 2, -b / 2); q.lineTo(a / 2, b / 2); q.lineTo(-a / 2, b / 2); q.closePath(); return q; };
    c.add(solid(rect(W + 0.1, h + 0.1), 0.4, 0.05), copper, cx, cy, -1.0); const f = c.add(face(rect(W, h), W, h), mat, cx, cy, -0.68); f.castShadow = false;
    c.add(new RoundedBoxGeometry(W + 0.2, 0.14, 0.62, 3, 0.05), copper, cx, y0, -0.72); c.add(new RoundedBoxGeometry(W + 0.2, 0.16, 0.7, 3, 0.05), copper, cx, y1, -0.7);
    const n = Math.round(W / 0.62), d = (W - 0.1) / n, crest: BufferGeometry[] = []; for (let i = 0; i < n; i++) crest.push(...palmette(d / 0.55).map((g) => g.translate((i + 0.5 - n / 2) * d, 0, 0))); c.add(merge(crest), glaze, cx, y0 - 0.06 * s, -0.72);
    const px = w / 2 - 0.1 * s, hang = y0 - 0.92 * s; for (const q of [-1, 1]) { c.add(new LatheGeometry(POST, 24), copper, cx + q * px, y0 - 0.04 * s, -0.5); c.add(new SphereGeometry(0.1, 14, 10), copper, cx + q * px, hang, -0.4); }
    return { rope: { x0: cx - px, x1: cx + px, y: hang } };
  },
};
}

