/** Look "Papirüs" (Cairo): a painted papyrus roll. Lapis, turquoise, red ochre and gold on woven reed; small shrines hold faience shells. */
import { BoxGeometry, CylinderGeometry, LatheGeometry, Shape, Vector2, type BufferGeometry } from 'three';
import { merge, paint } from '../gfx/trace';
import type { Look } from './look';
import { BoardPaint, carved, dropGeo, face, landmark, matt, mix, niche, polygon, reverse, scenery, sheet, solid, texture, washShape, type Ctx, type Scenery } from './tilework';
import './papyrus.css';

export function papyrusLook(): Look {
const LAPIS = '#24479b', TURQ = '#2f9f92', RED = '#b8432c', GOLD = '#e8b23f', INK = '#3a1f18', REED = '#e2cda6';
const at = (c: Ctx, x: number, y: number, k: number, f: () => void, r = 0) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, k); c.lineJoin = c.lineCap = 'round'; f(); c.restore(); };
const ink = (c: Ctx, col: string, w = 1.2, line = INK) => { c.fillStyle = col; c.fill(); if (w) { c.strokeStyle = line; c.lineWidth = w; c.stroke(); } };
/** open lotus, foot at 0,0, about 30 tall */
const lotus = (c: Ctx, x: number, y: number, k: number, a = LAPIS, b = TURQ, line = INK) => at(c, x, y, k, () => { for (const [r, h, col] of [[-0.95, 27, a], [0.95, 27, a], [-0.5, 30, '#f3e3bd'], [0.5, 30, '#f3e3bd'], [0, 31, a]] as const) { c.save(); c.rotate(r); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-7, -9, -5, -h * 0.7, 0, -h); c.bezierCurveTo(5, -h * 0.7, 7, -9, 0, 0); ink(c, col, 1.1, line); c.restore(); } c.beginPath(); c.arc(0, 1, 7, Math.PI, 0); ink(c, b, 1.1, line); });
const bud = (c: Ctx, x: number, y: number, k: number, a = RED, line = INK) => at(c, x, y, k, () => { c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-8, -6, -5, -17, 0, -25); c.bezierCurveTo(5, -17, 8, -6, 0, 0); ink(c, a, 1.1, line); c.beginPath(); c.moveTo(0, -3); c.lineTo(0, -16); c.strokeStyle = '#f3e3bd'; c.lineWidth = 1.5; c.stroke(); });
/** Invented little pictures in one flat colour, made only as ornament. They spell nothing. Box about 20 x 20 around 0,0. */
const PIC: ((c: Ctx) => void)[] = [
  (c) => { c.beginPath(); c.ellipse(1, 0, 8, 4.4, 0.25, 0, 7); c.fill(); c.beginPath(); c.moveTo(-6, -1); c.quadraticCurveTo(-9, -8, -5, -9); c.quadraticCurveTo(-2, -9, -2, -3); c.fill(); c.beginPath(); c.moveTo(-6, -8.5); c.lineTo(-11.5, -6); c.lineTo(-6, -6.5); c.fill(); c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, 4); c.lineTo(-1, 10); c.moveTo(4, 4); c.lineTo(4, 10); c.stroke(); },
  (c) => { c.lineWidth = 2; for (const y of [-5, 0.5, 6]) { c.beginPath(); for (let i = 0; i <= 8; i++) c.lineTo(-10 + i * 2.5, y + (i % 2 ? -2 : 2)); c.stroke(); } },
  (c) => { c.beginPath(); c.ellipse(-1, 0, 8, 4.8, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(6, 0); c.lineTo(11, -5); c.lineTo(11, 5); c.fill(); },
  (c) => { c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, 10); c.lineTo(0, -3); c.stroke(); c.beginPath(); c.moveTo(0, -1); c.bezierCurveTo(-5, -4, -4, -9, 1, -11); c.bezierCurveTo(5, -8, 4, -3, 0, -1); c.fill(); },
  (c) => { c.beginPath(); c.moveTo(-3, -10); c.lineTo(3, -10); c.lineTo(3, -6); c.bezierCurveTo(9, -3, 7, 8, 3, 10); c.lineTo(-3, 10); c.bezierCurveTo(-7, 8, -9, -3, -3, -6); c.fill(); },
  (c) => { c.beginPath(); c.ellipse(0, 1, 5.6, 7.4, 0, 0, 7); c.fill(); c.beginPath(); c.arc(0, -7, 3, 0, 7); c.fill(); c.lineWidth = 1.5; for (const q of [-1, 1]) for (const y of [-3, 1, 5]) { c.beginPath(); c.moveTo(q * 5, y); c.lineTo(q * 10, y + (y < 0 ? -3 : 3)); c.stroke(); } },
  (c) => { c.lineWidth = 2; c.beginPath(); c.arc(0, 0, 8, 0, 7); c.stroke(); c.beginPath(); c.arc(0, 0, 3, 0, 7); c.fill(); },
  (c) => { c.beginPath(); c.moveTo(-10, 3); c.quadraticCurveTo(0, 11, 10, 3); c.closePath(); c.fill(); c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, 3); c.lineTo(0, -10); c.stroke(); c.beginPath(); c.moveTo(1, -9); c.lineTo(8, 1); c.lineTo(1, 1); c.fill(); },
];
const pictures = (c: Ctx, x: number, y: number, k: number, i: number, col: string) => at(c, x, y, k, () => { c.fillStyle = c.strokeStyle = col; PIC[((i % PIC.length) + PIC.length) % PIC.length](c); });

const [fc, f] = sheet(512, 512); f.fillStyle = '#3a2130'; f.fillRect(0, 0, 512, 512);
for (let j = 0; j < 4; j++) { f.fillStyle = j % 2 ? '#3d2433' : '#371f2e'; const o = j % 2 ? 0 : 128; for (let i = -1; i < 3; i++) f.fillRect(i * 256 + o + 3, j * 128 + 3, 250, 122); for (let i = 0; i < 8; i++) pictures(f, i * 64 + 32, j * 128 + 64, 1.7, i * 3 + j * 5, '#4b2e3d'); }
const floor = texture(fc, true);

const sky = (c: Ctx, s: Scenery) => {
  const { W, H, k, base } = s, g = c.createLinearGradient(0, 0, 0, base); g.addColorStop(0, '#0f1a4c'); g.addColorStop(0.4, '#1d2a66'); g.addColorStop(0.66, '#4d2f63'); g.addColorStop(0.86, '#93424b'); g.addColorStop(1, '#c96a3f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // painted ceiling: five-armed stars in rows
  for (let j = 0, y = 12 * k; y < base * 0.62; y += 21 * k, j++) for (let x = (j % 2) * 15 * k; x < W + 9; x += 30 * k) { c.globalAlpha = 0.62 * (1 - y / (base * 0.66)); at(c, x, y, k, () => { c.strokeStyle = GOLD; c.lineWidth = 1.7; c.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i / 5) * Math.PI * 2; c.moveTo(0, 0); c.lineTo(Math.cos(a) * 4.6, Math.sin(a) * 4.6); } c.stroke(); }); } c.globalAlpha = 1;
  const x = W * 0.27, y = base - 74 * k; for (const [r, col] of [[56, 'rgba(226,120,66,.20)'], [48, 'rgba(226,120,66,.28)'], [39, INK], [37, '#d9582f'], [30, '#e2703a']] as const) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r * k, 0, 7); c.fill(); }
};
const palm = (c: Ctx, x: number, y: number, h: number, lean: number) => { const k = h / 60, tx = x + lean * k, ty = y - 60 * k; c.lineCap = 'round'; for (const [w, col] of [[6.4, INK], [4, '#9a5a34']] as const) { c.strokeStyle = col; c.lineWidth = w * k; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x, y - 34 * k, tx, ty); c.stroke(); }
  for (const a of [-2.95, -2.35, -1.75, -1.2, -0.65, -0.1, 0.35, -3.5]) at(c, tx, ty, k, () => { c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(13, -11, 29, 3); c.quadraticCurveTo(14, -2, 0, 0); ink(c, a > -1.5 ? '#3f8a5c' : '#2f7a5a', 1.3); }, a + 0.35); for (const q of [-3, 3]) { c.beginPath(); c.arc(tx + q * k, ty + 4 * k, 2.7 * k, 0, 7); ink(c, RED, k); } };
const land = (c: Ctx, s: Scenery) => {
  const { W, H, k, base, lit } = s;
  c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 6) c.lineTo(x, base - 9 * k - Math.sin(x / (60 * k) + 1) * 5 * k); c.lineTo(W, H); ink(c, '#a8603f', 1.3 * k);
  landmark(c, s, W * 0.47, base + 2 * k, 1.16 * k, INK, 1.6 * k, (m) => { m.fillStyle = '#edbf6e'; m.fillRect(-170, -150, 340, 170); m.fillStyle = '#b06c40'; polygonFill(m, [0, -88, 64, 0, 20, 0]); polygonFill(m, [82, -58, 128, 0, 98, 0]); m.strokeStyle = 'rgba(94,46,28,.55)'; m.lineWidth = 0.9; for (let y = -82; y < 0; y += 7) { m.beginPath(); m.moveTo(-64, y); m.lineTo(128, y); m.stroke(); } m.fillStyle = mix('#c98a4e', '#ffe9a8', lit); polygonFill(m, [0, -89, -9, -76, 3.4, -76]); m.fillStyle = '#8f4f33'; polygonFill(m, [0, -89, 9.5, -76, 3.4, -76]);
    m.fillStyle = '#e0a95c'; m.fillRect(-124, -50, 54, 50); m.strokeStyle = LAPIS; m.lineWidth = 2; for (let i = 0; i < 4; i++) { m.beginPath(); m.moveTo(-105, -39 + i * 5); m.lineTo(-81, -39 + i * 5); m.stroke(); } m.fillStyle = '#edbf6e'; m.fillRect(-98, -42, 11, 15); });
  palm(c, W * 0.93, base + 9 * k, 62 * k, -9); palm(c, W * 0.86, base + 11 * k, 44 * k, 7); palm(c, W * 0.045, base + 10 * k, 54 * k, 8);
  const y = base + 8 * k; c.fillStyle = LAPIS; c.fillRect(0, y, W, H - y); c.fillStyle = INK; c.fillRect(0, y - k, W, 2 * k); c.strokeStyle = '#4f77c4'; c.lineWidth = 1.5 * k; for (let r = 0; r < 7; r++) { c.globalAlpha = 0.6; c.beginPath(); for (let i = 0, x = 0; x <= W + 8; x += 7 * k, i++) c.lineTo(x, y + (9 + r * 11 + (i % 2 ? -2.4 : 2.4)) * k); c.stroke(); } c.globalAlpha = 1;
  at(c, W * 0.3, y + 42 * k, 1.1 * k, () => { c.beginPath(); c.moveTo(-30, -12); c.quadraticCurveTo(-24, 5, 0, 5); c.quadraticCurveTo(24, 5, 30, -12); c.quadraticCurveTo(18, -2, 0, -2); c.quadraticCurveTo(-18, -2, -30, -12); ink(c, GOLD, 1.3); c.beginPath(); c.moveTo(0, -2); c.lineTo(0, -40); c.strokeStyle = INK; c.lineWidth = 2; c.stroke(); c.beginPath(); c.moveTo(-15, -37); c.lineTo(15, -37); c.quadraticCurveTo(11, -22, 15, -9); c.lineTo(-15, -9); c.quadraticCurveTo(-11, -22, -15, -37); ink(c, '#f3e3bd', 1.3); c.fillStyle = RED; c.fillRect(-13, -26, 26, 4); });
  for (const [x0, n] of [[0.0, 5], [0.8, 6]]) for (let i = 0; i < n; i++) { const x = W * x0 + (6 + i * 14) * k, yy = H - 14 * k; c.strokeStyle = '#2f7a5a'; c.lineWidth = 2.2 * k; c.beginPath(); c.moveTo(x, H); c.lineTo(x, yy - (14 + (i % 3) * 9) * k); c.stroke(); if (i % 2) bud(c, x, yy - (12 + (i % 3) * 9) * k, 0.62 * k); else lotus(c, x, yy - (12 + (i % 3) * 9) * k, 0.6 * k, '#e9d3a2', TURQ); }
};
const polygonFill = (c: Ctx, p: number[]) => { c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); c.fill(); };

// ---------- the roll ----------
const board = new BoardPaint(0.08), back = matt({ color: '#a9793f' }), wood = matt({ color: '#7d4527', roughness: 0.6, envMapIntensity: 0.4 }, 0.05), gilt = matt({ vertexColors: true, roughness: 0.5, envMapIntensity: 0.5 }, 0.1), knob = matt({ color: GOLD, roughness: 0.45, metalness: 0.25, envMapIntensity: 0.6 }, 0.05);
const column = (c: Ctx, x: number, y: number, h: number, w: number) => { // papyrus-bundle column, foot at y
  c.save(); c.translate(x, y); c.scale(w, w); const H = h / w; c.lineWidth = 0.05; c.strokeStyle = '#6d4430'; const box = (a: number, b: number, d: number, e: number, col: string) => { c.beginPath(); c.moveTo(-a, b); c.lineTo(a, b); c.lineTo(d, e); c.lineTo(-d, e); c.closePath(); c.fillStyle = col; c.fill(); c.stroke(); };
  box(0.5, 0, 0.42, -0.2, '#c98f4d'); box(0.25, -0.2, 0.2, -H + 1.15, '#d8a65c'); for (let i = 0; i < 4; i++) box(0.23, -H + 1.6 - i * 0.11, 0.23, -H + 1.49 - i * 0.11, ['#5a74ad', '#c9705a', '#6fae9f', '#e4bd6a'][i]);
  c.beginPath(); c.moveTo(-0.2, -H + 1.15); c.bezierCurveTo(-0.22, -H + 0.7, -0.55, -H + 0.6, -0.6, -H + 0.25); c.lineTo(0.6, -H + 0.25); c.bezierCurveTo(0.55, -H + 0.6, 0.22, -H + 0.7, 0.2, -H + 1.15); c.closePath(); c.fillStyle = '#79ab96'; c.fill(); c.stroke(); for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 0.07, -H + 1.1); c.quadraticCurveTo(i * 0.1, -H + 0.7, i * 0.24, -H + 0.28); c.strokeStyle = '#4f7f78'; c.stroke(); } c.strokeStyle = '#6d4430'; box(0.64, -H + 0.25, 0.64, -H + 0.12, '#e4bd6a'); box(0.44, -H + 0.12, 0.44, -H - 0.06, '#5a74ad'); c.restore(); };
const paintSheet = (perRow: number[], pitch: number, rowTop: (r: number) => number, rowH: number, gap: number) => (c: Ctx, _u: number, w: number, h: number) => {
  let seed = 5; const r = () => (seed = (seed * 48271) % 2147483647) / 2147483647; c.fillStyle = REED; c.fillRect(0, 0, w, h);
  // reed strips laid across and along
  for (let y = 0; y < h;) { const d = 0.1 + r() * 0.16; c.fillStyle = r() < 0.5 ? '#c8a670' : '#f0dcb4'; c.globalAlpha = 0.05 + r() * 0.13; c.fillRect(0, y, w, d); y += d; } for (let x = 0; x < w;) { const d = 0.08 + r() * 0.2; c.fillStyle = r() < 0.5 ? '#b98a4c' : '#f3dcaa'; c.globalAlpha = 0.04 + r() * 0.1; c.fillRect(x, 0, d, h); x += d; }
  c.lineWidth = 0.008; for (let i = 0; i < 150; i++) { c.strokeStyle = r() < 0.6 ? '#94662f' : '#fbe9c0'; c.globalAlpha = 0.12 + r() * 0.16; const y = r() * h, x = r() * w, l = 0.4 + r() * 1.8; c.beginPath(); c.moveTo(x, y); c.lineTo(x + l, y + (r() - 0.5) * 0.03); c.stroke(); } c.globalAlpha = 1;
  const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(110,62,24,.38)'); g.addColorStop(0.06, 'rgba(110,62,24,0)'); g.addColorStop(0.94, 'rgba(110,62,24,0)'); g.addColorStop(1, 'rgba(110,62,24,.38)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  // block border down both sides
  const cols = [LAPIS, '#f3e3bd', RED, '#f3e3bd', TURQ, '#f3e3bd', GOLD, '#f3e3bd']; for (const q of [0, 1]) { const x = q ? w - 0.27 : 0.13, n = Math.round((h - 1.0) / 0.2 / 8) * 8, d = (h - 1.0) / n; c.fillStyle = INK; c.fillRect(x - 0.018, 0.48, 0.176, h - 0.96); for (let i = 0; i < n; i++) { c.fillStyle = cols[i % 8]; c.fillRect(x, 0.5 + i * d + 0.01, 0.14, d - 0.02); } }
  // lotus friezes under the upper roller and above the lower one
  const frieze = (y: number, up: number) => { c.save(); c.translate(0, y); c.scale(1, up); c.fillStyle = LAPIS; c.fillRect(0.1, -0.05, w - 0.2, 0.05); c.fillStyle = RED; c.fillRect(0.1, 0.02, w - 0.2, 0.025); const n = Math.round((w - 0.3) / 0.4) | 1, d = (w - 0.3) / n; for (let i = 0; i < n; i++) { const x = 0.15 + (i + 0.5) * d; if (i % 2) bud(c, x, -0.05, 0.0092); else lotus(c, x, -0.06, 0.0098); } c.restore(); };
  frieze(0.52, 1); frieze(h - 0.16, 1);
  perRow.forEach((n, i) => { const room = (w - 0.62 - n * pitch) / 2; if (room > 0.36) for (const q of [-1, 1]) column(c, w / 2 + q * (w / 2 - 0.31 - room / 2), rowTop(i) + rowH - 0.02, rowH * 0.9, Math.min(0.95, room * 0.72));
    if (i < perRow.length - 1) { const m = Math.round((w - 1) / 0.62), y = rowTop(i) + rowH + gap * 0.33; for (let j = 0; j < m; j++) { c.globalAlpha = 0.42; pictures(c, w / 2 + (j + 0.5 - m / 2) * 0.62, y, 0.0125, j * 3 + i, '#8a5230'); } c.globalAlpha = 1; } });
};
const ringed = (a: [number, number][], b: [number, number][], d: number, bevel: number) => { const s = polygon(new Shape(), a); s.holes.push(polygon(new Shape(), reverse(b))); return solid(s, d, bevel, 2); };
/** little shrine: walls lean in, a hollow cornice flares out on top */
const shrine = (o: number): [number, number][] => [[-0.655 - o, -2.33 - o], [0.655 + o, -2.33 - o], [0.62 + o, 1.95], [0.625 + o, 2.12], [0.71 + o, 2.4], [0.71 + o, 2.52 + o], [-0.71 - o, 2.52 + o], [-0.71 - o, 2.4], [-0.625 - o, 2.12], [-0.62 - o, 1.95]];
const door: [number, number][] = [[-0.545, -2.22], [0.545, -2.22], [0.525, 1.93], [-0.525, 1.93]];
const N = {
  rim: merge([paint(ringed(shrine(0), door, 0.3, 0.02), '#e3ad45'), ...[-1, 1].map((q) => paint(new BoxGeometry(0.05, 4.06, 0.05).rotateZ(q * 0.0075).translate(q * 0.588, -0.16, 0.16), '#2a55b0')), paint(new BoxGeometry(1.24, 0.06, 0.06).translate(0, 2.05, 0.16), '#a9563c'), ...Array.from({ length: 9 }, (_, i) => paint(new BoxGeometry(0.07, 0.26, 0.05).rotateZ(-(i - 4) * 0.055).translate((i - 4) * 0.142, 2.27, 0.16), i % 2 ? '#c98f3c' : '#335f9e')), paint(new BoxGeometry(1.42, 0.08, 0.08).translate(0, 2.47, 0.15), '#f0c763')]),
  fill: face(polygon(new Shape(), [[-0.6, -2.28], [0.6, -2.28], [0.57, 1.98], [-0.57, 1.98]]), 1, 1), pad: face(polygon(new Shape(), shrine(0.13)), 1, 1), wash: washShape(1.06, -2.2, 1.66, 0.06), inside: '#3b1d1e', drop: dropGeo('#ffffff', '#1f86e0'), dropMat: matt({ vertexColors: true }, 0.2), hint: '#ff8a00', pale: '#5a78d0', washColor: '#2b95ea',
};
const scallop = (R: number, d: number): Shape => { const s = new Shape(), n = 16; for (let i = 0; i <= n * 6; i++) { const a = (i / (n * 6)) * Math.PI * 2, r = R - d + d * Math.abs(Math.sin((a * n) / 2)) ** 0.7; if (i) s.lineTo(Math.cos(a) * r, Math.sin(a) * r); else s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } return s; };
const POST = [[0.001, 0], [0.14, 0], [0.14, 0.07], [0.07, 0.1], [0.06, 0.5], [0.09, 0.55], [0.16, 0.74], [0.13, 0.92], [0.05, 1.06], [0.001, 1.12]].map(([x, y]) => new Vector2(x, y));
const END = [[0.001, 0], [0.27, 0], [0.27, 0.07], [0.2, 0.1], [0.17, 0.16], [0.24, 0.24], [0.25, 0.32], [0.16, 0.4], [0.001, 0.42]].map(([x, y]) => new Vector2(x, y));

return {
  id: 'papyrus', burst: { shape: 'leaf', many: 1.3, wide: 0.95, light: 0.1, line: 0.35, ink: '#3a1a10', inner: '#f0c35a', tips: ['#f0c35a', '#2fa39a', '#2d56b8'] }, skin: true, bead: knob,
  shells: carved((a, b) => [paint(solid(scallop(0.48, 0.045), 0.66, 0.07, 1), a), paint(new CylinderGeometry(0.385, 0.395, 0.04, 40).rotateX(Math.PI / 2).translate(0, 0, 0.345), b), paint(new CylinderGeometry(0.35, 0.36, 0.05, 40).rotateX(Math.PI / 2).translate(0, 0, 0.36), a)], 0.395, '#ffffff', '#5b4048', '#2c1a22', '#ffd98a', 0.36),
  light: { key: ['#fff6e8', 1.9], hemi: ['#fff4e2', '#c4a88a', 1.05], rim: ['#ffd9a0', 0.25], env: 0.5, bloom: 0.16, flash: 0.22 },
  uniforms: { pat: { value: floor } },
  ground: `uniform sampler2D pat;void main(){vec3 c=texture2D(bg,v).rgb;if(v.y<wl){float d=wl-v.y;vec2 p=vec2((v.x-.5)*asp,d)*3.;c=texture2D(pat,p).rgb*(1.12-.5*d);float q=mod(floor((v.x-.5)*asp*52.),4.);vec3 b=q<1.?vec3(.022,.065,.33):q<2.?vec3(.78,.62,.36):q<3.?vec3(.45,.06,.025):vec3(.78,.62,.36);c=mix(c,b,step(d,.011));c=mix(c,vec3(.04,.012,.01),step(abs(d-.012),.0013)+step(d,.0014));c+=boom*.035*exp(-d*4.)+vec3(1.,.5,.2)*aura*.03;}gl_FragColor=vec4(c,1.);}`,
  dress: (b, q) => scenery(b, q, sky, land, floor),
  tube: (wet) => niche(N, wet),
  rack(c) {
    const { s, cx, top, rowH, gap } = c, rows = c.perRow.length, H = rows * rowH + (rows - 1) * gap, w = Math.min(c.vw - 20, c.wide + 0.7 * s), y0 = top - 0.98 * s, y1 = Math.min(c.vh - 94, top + H + 0.72 * s), W = w / s, h = (y1 - y0) / s, cy = (y0 + y1) / 2;
    const mat = board.get(W, h, `${c.perRow}|${(c.pitch / s).toFixed(3)}`, paintSheet(c.perRow, c.pitch / s, (r) => (top + r * (rowH + gap) - y0) / s, rowH / s, gap / s));
    const n = 34, edge = (i: number, q: number) => (W / 2) * q - q * (0.035 + 0.035 * Math.sin(i * 1.9 + q * 2) + (i % 11 === 5 ? 0.05 : 0) + 0.02 * Math.sin(i * 4.7)), pts: [number, number][] = []; for (let i = 0; i <= n; i++) pts.push([edge(i, 1), -h / 2 + (i / n) * h]); for (let i = n; i >= 0; i--) pts.push([edge(i, -1), -h / 2 + (i / n) * h]);
    c.add(solid(polygon(new Shape(), pts), 0.1, 0.02, 1), back, cx, cy, -0.78); c.add(face(polygon(new Shape(), pts), W, h), mat, cx, cy, -0.69).castShadow = false;
    const L = W + 0.16, roll: BufferGeometry[] = [paint(new CylinderGeometry(0.2, 0.2, L, 28).rotateZ(Math.PI / 2), '#d9b06a')]; for (const q of [-1, 1]) [[0.1, '#24479b'], [0.24, '#e8b23f'], [0.34, '#b8432c'], [0.44, '#e8b23f'], [0.54, '#2f9f92']].forEach(([d, col]) => roll.push(paint(new CylinderGeometry(0.212, 0.212, 0.09, 28).rotateZ(Math.PI / 2).translate(q * (L / 2 - (d as number)), 0, 0), col as string)));
    const rollGeo = merge(roll), ends: BufferGeometry[] = []; for (const q of [-1, 1]) ends.push(new LatheGeometry(END, 24).rotateZ(-q * Math.PI / 2).translate(q * (L / 2 - 0.02), 0, 0)); const endGeo = merge(ends);
    for (const y of [y0, y1]) { c.add(rollGeo, gilt, cx, y, -0.62); c.add(endGeo, wood, cx, y, -0.62); }
    const px = w / 2 - 0.35 * s, hang = y0 - 0.94 * s; for (const q of [-1, 1]) c.add(new LatheGeometry(POST, 20), knob, cx + q * px, y0 - 0.16 * s, -0.55);
    return { rope: { x0: cx - px, x1: cx + px, y: hang } };
  },
};
}
