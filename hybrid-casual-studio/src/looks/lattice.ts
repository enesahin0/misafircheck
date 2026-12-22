/** Look "Kafes" (Dubai): a pearl screen in a sandstone frame with pierced star lattice, wind towers, dunes and a crescent. */
import { BoxGeometry, Shape, type BufferGeometry } from 'three';
import { merge, paint } from '../gfx/trace';
import type { Look } from './look';
import { BoardPaint, carved, cut, dropGeo, face, landmark, matt, mix, niche, polygon, reverse, scenery, sheet, solid, texture, washShape, type Ctx, type Scenery } from './tilework';
import './lattice.css';

export function latticeLook(): Look {
const ROSE = '#d8917a', PLUM = '#231a4c';
/** corner points of the eight-pointed star made of two squares */
const star = (R: number, turn = 0): [number, number][] => Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2 + turn, r = i % 2 ? R * 0.7654 : R; return [Math.cos(a) * r, Math.sin(a) * r]; });
const trace = (c: Ctx, p: [number, number][], x: number, y: number) => { c.beginPath(); p.forEach(([a, b]) => c.lineTo(x + a, y + b)); c.closePath(); };
/** star-and-cross pattern lines over a cell grid */
const girih = (c: Ctx, w: number, h: number, d: number, x0: number, y0: number) => { for (let y = y0; y < h + d; y += d) for (let x = x0; x < w + d; x += d) { trace(c, star(d / 2), x, y); c.stroke(); trace(c, star(d * 0.27, Math.PI / 8), x, y); c.stroke(); } };

const [fc, f] = sheet(512, 512); f.fillStyle = '#1c1540'; f.fillRect(0, 0, 512, 512); f.fillStyle = '#221a4b'; for (let j = 0; j <= 2; j++) for (let i = 0; i <= 2; i++) { trace(f, star(128), i * 256, j * 256); f.fill(); } f.fillStyle = '#2a2057'; for (let j = 0; j <= 2; j++) for (let i = 0; i <= 2; i++) { trace(f, star(66, Math.PI / 8), i * 256, j * 256); f.fill(); }
f.strokeStyle = '#3d2f6d'; f.lineWidth = 3; girih(f, 512, 512, 256, 0, 0); const floor = texture(fc, true);

const sky = (c: Ctx, s: Scenery) => {
  const { W, H, k, base, rng } = s, g = c.createLinearGradient(0, 0, 0, base); g.addColorStop(0, '#0b0928'); g.addColorStop(0.45, '#2b1c55'); g.addColorStop(0.76, '#7a3f74'); g.addColorStop(0.93, '#d07a76'); g.addColorStop(1, '#efb08a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#ffe9d6'; for (let i = 0; i < 40; i++) { const x = rng() * W, y = rng() * base * 0.66, r = (0.9 + rng() ** 3 * 2.6) * k; c.globalAlpha = 0.3 + rng() * 0.6; trace(c, star(r), x, y); c.fill(); } c.globalAlpha = 1;
  const x = W * 0.17, y = base * 0.56, r = 27 * k, glow = c.createRadialGradient(x, y, r * 0.6, x, y, r * 2.6); glow.addColorStop(0, 'rgba(255,214,190,.22)'); glow.addColorStop(1, 'rgba(255,214,190,0)'); c.fillStyle = glow; c.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
  c.save(); c.translate(x, y); c.rotate(-0.5); c.beginPath(); c.arc(0, 0, r, 0.62, Math.PI * 2 - 0.62); c.arc(r * 0.42, 0, r * 0.72, Math.PI * 2 - 0.93, 0.93, true); c.closePath(); c.fillStyle = '#f8e6d6'; c.fill(); c.restore();
};
const camel = (c: Ctx, x: number, y: number, k: number, col: string, cloth: string) => { c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = c.strokeStyle = col; c.lineCap = c.lineJoin = 'round';
  c.lineWidth = 1.9; for (const [a, b] of [[-6.5, -7.5], [-4, -3.2], [5, 4], [7.4, 8.4]]) { c.beginPath(); c.moveTo(a, -11); c.lineTo((a + b) / 2 + 0.5, -5.5); c.lineTo(b, 0); c.stroke(); }
  c.beginPath(); c.moveTo(-9, -12); c.bezierCurveTo(-8, -17, -4, -17, -2.4, -17); c.bezierCurveTo(-1, -24, 3.6, -24, 4.6, -17); c.bezierCurveTo(9, -17, 10.5, -13, 9, -9.4); c.quadraticCurveTo(0, -7.2, -8, -9.4); c.closePath(); c.fill();
  c.lineWidth = 3; c.beginPath(); c.moveTo(-8, -12); c.quadraticCurveTo(-13.5, -10, -13, -19.5); c.stroke(); c.beginPath(); c.ellipse(-15.2, -20.4, 3.9, 2, -0.16, 0, 7); c.fill(); c.lineWidth = 0.9; c.beginPath(); c.moveTo(9.4, -13.5); c.quadraticCurveTo(12, -11, 11, -8); c.stroke();
  c.fillStyle = cloth; c.beginPath(); c.moveTo(-1.8, -18.6); c.quadraticCurveTo(1.2, -25.4, 4.2, -18.2); c.lineTo(4.8, -11.4); c.lineTo(-2.6, -11.4); c.closePath(); c.fill(); c.restore(); };
const land = (c: Ctx, s: Scenery) => {
  const { W, H, k, base, lit, rng } = s;
  for (let i = 0; i < 17; i++) { const x = (i / 16) * W + (rng() - 0.5) * 12 * k, d = Math.abs(x - W / 2) / k, w = (9 + rng() * 10) * k, h = (d < 74 ? 16 : 34 + rng() * 52) * k, t = rng(); const g = c.createLinearGradient(0, base - h, 0, base); g.addColorStop(0, '#5a3a78'); g.addColorStop(1, '#a8627c'); c.fillStyle = g; c.beginPath(); c.moveTo(x - w / 2, base + 8 * k); if (t < 0.35) { c.lineTo(x - w / 2, base - h); c.lineTo(x + w / 2, base - h - w * 0.8); } else if (t < 0.6) { c.lineTo(x - w * 0.42, base - h); c.quadraticCurveTo(x, base - h - w * 1.3, x + w * 0.42, base - h); } else { c.lineTo(x - w / 2, base - h); c.lineTo(x - w * 0.12, base - h); c.lineTo(x - w * 0.12, base - h - 7 * k); c.lineTo(x + w * 0.12, base - h - 7 * k); c.lineTo(x + w * 0.12, base - h); c.lineTo(x + w / 2, base - h); } c.lineTo(x + w / 2, base + 8 * k); c.fill();
    c.fillStyle = '#ffd9a6'; for (let y = base - h + 7 * k; y < base - 8 * k; y += 8 * k) if (rng() < 0.12 + lit * 0.4) { c.globalAlpha = 0.75; c.fillRect(x - w * 0.28, y, w * 0.56, 1.7 * k); } c.globalAlpha = 1; }
  landmark(c, s, W / 2 - 6 * k, base + 1 * k, 1.12 * k, '#38225a', 1.4 * k, (m) => { const g = m.createLinearGradient(-16, 0, 90, 0); g.addColorStop(0, '#f9ebe2'); g.addColorStop(0.16, '#e9c5b8'); g.addColorStop(0.17, '#b98298'); g.addColorStop(0.5, '#b98298'); g.addColorStop(0.66, '#fbf0e8'); g.addColorStop(1, '#dcb0ae'); m.fillStyle = g; m.fillRect(-170, -160, 340, 170);
    m.strokeStyle = mix('#a7748c', '#ffdf9e', lit); m.lineWidth = 0.9; for (let y = -132; y < 0; y += 6.2) { m.beginPath(); m.moveTo(-17, y); m.lineTo(17, y); m.stroke(); } m.strokeStyle = '#8f5f80'; m.lineWidth = 0.8; for (const y of [-34, -50, -62, -78, -88, -112]) { m.beginPath(); m.moveTo(-18, y); m.lineTo(18, y); m.stroke(); } for (let i = 1; i < 6; i++) { m.beginPath(); m.moveTo(52, -i * 12); m.quadraticCurveTo(74, -i * 12 - 7, 92, -i * 9 + 6); m.stroke(); } m.lineWidth = 1.5; m.strokeStyle = ROSE; m.beginPath(); m.moveTo(60, 0); m.quadraticCurveTo(66, -40, 52, -74); m.stroke(); });
  // dunes: a lit side and a shaded side meet along one sharp crest
  const dune = (y: number, px: number, h: number, a: string, b: string, o: number) => { const p = W * px, pt = (x: number) => y - h * k * Math.exp(-(((x - p) / (W * 0.33)) ** 2)) + Math.sin(x / (46 * k) + o) * 2.6 * k; c.beginPath(); c.moveTo(-5, H); for (let x = -5; x <= W + 5; x += 5) c.lineTo(x, pt(x)); c.lineTo(W + 5, H); c.closePath(); const g = c.createLinearGradient(0, y - h * k, 0, y + 70 * k); g.addColorStop(0, a); g.addColorStop(1, mix(a, b, 0.7)); c.fillStyle = g; c.fill();
    c.beginPath(); c.moveTo(p, pt(p)); for (let x = p; x <= W + 5; x += 5) c.lineTo(x, pt(x)); c.lineTo(W + 5, H); c.lineTo(p - W * 0.2, H); c.bezierCurveTo(p + W * 0.12, y + 60 * k, p - W * 0.1, y + 22 * k, p, pt(p)); c.fillStyle = b; c.globalAlpha = 0.75; c.fill(); c.globalAlpha = 1; };
  dune(base - 3 * k, 0.24, 17, '#e2a07f', '#a45f70', 1);
  for (let i = 0; i < 3; i++) camel(c, W * (0.15 + i * 0.096), base - (18 - Math.abs(i - 1) * 1.6) * k, 0.98 * k, '#3a2350', ['#e06a5a', '#f0b25e', '#59b0ac'][i]);
  dune(base + 22 * k, 0.86, 17, '#cf8a74', '#814a68', 3); dune(base + 52 * k, 0.3, 20, '#a9657060'.slice(0, 7), '#5a3560', 5); dune(base + 88 * k, 0.75, 16, '#6d4066', '#38234f', 2);
};

// ---------- the screen ----------
const board = new BoardPaint(0.1), sand = matt({ color: '#dcb08d', roughness: 0.95 }, 0.06), rose = matt({ color: ROSE, roughness: 0.42, metalness: 0.4, envMapIntensity: 0.8 }), night = matt({ color: '#2a1f59' });
const lantern = (c: Ctx, x: number, y0: number, y: number, k: number) => { c.save(); c.strokeStyle = '#b98a8c'; c.lineWidth = 0.022; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y); c.stroke(); c.translate(x, y); c.scale(k, k); c.lineWidth = 0.05; c.lineJoin = 'round'; c.strokeStyle = '#a56a72'; const poly = (p: number[], col: string) => { c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); c.fillStyle = col; c.fill(); c.stroke(); };
  poly([-0.1, 0, 0.1, 0, 0.36, 0.4, -0.36, 0.4], '#dfa593'); poly([-0.42, 0.4, 0.42, 0.4, 0.42, 0.52, -0.42, 0.52], '#eec2ac'); poly([-0.36, 0.52, 0.36, 0.52, 0.28, 1.36, -0.28, 1.36], '#f6d9b0'); c.lineWidth = 0.035; for (const yy of [0.76, 1.1]) { trace(c, star(0.17), 0, yy); c.fillStyle = '#efb98f'; c.fill(); c.stroke(); } c.lineWidth = 0.05; poly([-0.36, 1.36, 0.36, 1.36, 0.36, 1.47, -0.36, 1.47], '#eec2ac'); poly([-0.22, 1.47, 0.22, 1.47, 0, 1.8], '#dfa593'); c.restore(); };
const paintFace = (perRow: number[], pitch: number, rowTop: (r: number) => number) => (c: Ctx, _u: number, w: number, h: number) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#e6eaf3'); g.addColorStop(1, '#cbcee4'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  const d = 1.46; c.lineWidth = 0.035; c.strokeStyle = 'rgba(255,255,255,.55)'; girih(c, w, h, d, (w / 2) % d, 0.2); c.lineWidth = 0.014; c.strokeStyle = 'rgba(186,132,150,.32)'; girih(c, w, h, d, (w / 2) % d, 0.2);
  perRow.forEach((n, i) => { const room = (w - 0.36 - n * pitch) / 2; if (room < 0.42) return; const k = Math.min(1.05, room * 1.02); for (const q of [-1, 1]) lantern(c, w / 2 + q * (w / 2 - 0.18 - room / 2), rowTop(i) - 0.36, rowTop(i) + 0.95, k); });
};
const ringed = (a: [number, number][], b: [number, number][], d: number, bevel: number) => { const s = polygon(new Shape(), a); s.holes.push(polygon(new Shape(), reverse(b))); return solid(s, d, bevel, 2); };
const oct = (x: number, b: number, t: number, k: number): [number, number][] => cut(2 * x, t - b, k).map(([p, q]) => [p, q + (t + b) / 2]);
const N = {
  rim: merge([paint(ringed(oct(0.66, -2.33, 2.42, 0.34), oct(0.595, -2.265, 2.355, 0.315), 0.36, 0.015), ROSE), paint(ringed(oct(0.6, -2.27, 2.36, 0.317), oct(0.525, -2.195, 2.285, 0.285), 0.26, 0.015), '#f6e6e2')]),
  fill: face(polygon(new Shape(), oct(0.6, -2.27, 2.36, 0.31)), 1, 1), pad: face(polygon(new Shape(), oct(0.78, -2.45, 2.54, 0.39)), 1, 1), wash: washShape(1.05, -2.2, 1.7, 0.2), inside: PLUM, drop: dropGeo('#ffffff', '#1f86e0'), dropMat: matt({ vertexColors: true }, 0.2), hint: '#f58a12', pale: '#7468c8',
};
/** one line of pierced stars, `len` long and `t` high */
const pierced = (len: number, t: number): BufferGeometry => { const n = Math.max(3, Math.round(len / t)), d = len / n, parts: BufferGeometry[] = []; for (let i = 0; i < n; i++) { const x = (i + 0.5 - n / 2) * d, w = 0.055; parts.push(paint(ringed(star(d * 0.5), star(d * 0.36), 0.14, 0.01).translate(x, 0, 0), '#ffffff')); const e = d * 0.36; for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const L = Math.hypot(d / 2 - e * 0.72, t / 2 - e * 0.72); parts.push(paint(new BoxGeometry(L, w, 0.12).rotateZ(Math.atan2(b * (t / 2 - e * 0.72), a * (d / 2 - e * 0.72))).translate(x + a * (d / 2 + e * 0.72) / 2, b * (t / 2 + e * 0.72) / 2, 0), '#ffffff')); } } return merge(parts); };
/** wind tower with open slits */
const tower = merge([paint(new BoxGeometry(0.44, 0.62, 0.4).translate(0, 0.31, 0), '#dcb08d'), paint(new BoxGeometry(0.52, 0.07, 0.48).translate(0, 0.62, 0), '#c9967a'), paint(new BoxGeometry(0.4, 0.42, 0.36).translate(0, 0.85, 0), '#e6bd9b'), ...[-0.1, 0.03, 0.16].map((x) => paint(new BoxGeometry(0.065, 0.3, 0.02).translate(x - 0.03, 0.85, 0.185), '#4a2c5a')), paint(new BoxGeometry(0.5, 0.08, 0.46).translate(0, 1.08, 0), '#c9967a'), ...[-0.17, 0, 0.17].map((x) => paint(new BoxGeometry(0.1, 0.1, 0.4).translate(x, 1.16, 0), '#e6bd9b'))]), clay = matt({ vertexColors: true }, 0.08);

return {
  id: 'lattice', burst: { shape: 'ray', many: 1.8, wide: 1.6, light: 0.5, inner: '#ffd8a0', tips: ['#ffe2b0', '#ffc6d8', '#fff3dc'] }, skin: true, bead: rose,
  shells: carved((a, b) => [paint(solid(polygon(new Shape(), cut(0.94, 0.91, 0.235)), 0.74, 0.06, 2), a), paint(solid(polygon(new Shape(), cut(0.79, 0.77, 0.2)), 0.04, 0.008, 2).translate(0, 0, 0.375), b), paint(solid(polygon(new Shape(), cut(0.72, 0.7, 0.18)), 0.04, 0.008, 2).translate(0, 0, 0.395), a)], 0.42, '#ffffff', '#4a3f7c', '#251c4c', '#ffd9a6', 0.42),
  light: { key: ['#fff8f2', 1.85], hemi: ['#f3ecff', '#bdb6cc', 1.05], rim: ['#ffd2c0', 0.25], env: 0.5, bloom: 0.16, flash: 0.22 },
  uniforms: { pat: { value: floor } },
  ground: `uniform sampler2D pat;void main(){vec3 c=texture2D(bg,v).rgb;if(v.y<wl){float d=wl-v.y;vec2 p=vec2((v.x-.5)*asp,d)*3.4;c=texture2D(pat,p).rgb*(1.1-.5*d);c=mix(c,vec3(.62,.36,.24),step(d,.012));c=mix(c,vec3(.50,.20,.14),step(abs(d-.0145),.0018));c+=boom*.035*exp(-d*4.)+vec3(1.,.5,.2)*aura*.03;}gl_FragColor=vec4(c,1.);}`,
  dress: (back, q) => scenery(back, q, sky, land, floor),
  tube: (wet) => niche(N, wet),
  rack(c) {
    const { s, cx, top, rowH, gap } = c, rows = c.perRow.length, H = rows * rowH + (rows - 1) * gap, w = Math.min(c.vw - 8, c.wide + 0.66 * s), y0 = top - 0.94 * s, y1 = Math.min(c.vh - 90, top + H + 0.86 * s), W = w / s, h = (y1 - y0) / s, cy = (y0 + y1) / 2, k = 0.52, hd = 0.54, ft = Math.min(0.5, (y1 - top - H) / s - 0.26);
    c.add(solid(polygon(new Shape(), cut(W, h, k)), 0.3, 0.05, 2), night, cx, cy, -1.0);
    c.add(ringed(cut(W, h, k), cut(W - 0.26, h - 0.26, k - 0.05), 0.5, 0.04), sand, cx, cy, -0.68);
    const fh = h - hd - ft - 0.16, fy = y0 + (hd + 0.08) * s + (fh * s) / 2, mat = board.get(W - 0.24, fh, `${c.perRow}|${(c.pitch / s).toFixed(3)}`, paintFace(c.perRow, c.pitch / s, (r) => (top + r * (rowH + gap) - (fy - (fh * s) / 2)) / s));
    const q = new Shape(); polygon(q, [[-(W - 0.24) / 2, -fh / 2], [(W - 0.24) / 2, -fh / 2], [(W - 0.24) / 2, fh / 2], [-(W - 0.24) / 2, fh / 2]]); c.add(face(q, W - 0.24, fh), mat, cx, fy, -0.68).castShadow = false;
    for (const [y, t] of [[y0 + (0.12 + (hd - 0.06) / 2) * s, hd - 0.06], [y1 - (0.12 + (ft - 0.06) / 2) * s, ft - 0.06]]) if (t > 0.2) c.add(pierced(W - 2 * k - 0.08, t), sand, cx, y, -0.62);
    for (const y of [fy - (fh * s) / 2, fy + (fh * s) / 2]) c.add(new BoxGeometry(W - 0.2, 0.07, 0.2), rose, cx, y, -0.6);
    const px = w / 2 - 0.62 * s; for (const e of [-1, 1]) c.add(tower, clay, cx + e * px, y0 - 0.01 * s, -0.7).userData.own = false;
    return { rope: { x0: cx - px + 0.16 * s, x1: cx + px - 0.16 * s, y: y0 - 0.66 * s } };
  },
};
}
