/** Look "Papel Picado" (Mexico City): a cobalt courtyard wall with stepped shoulders, arched niches with stitched borders, paper bunting and marigolds. */
import { BufferGeometry, CanvasTexture, CylinderGeometry, PlaneGeometry, SRGBColorSpace, Shape } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { cityAt } from '../game/city';
import { merge, paint } from '../gfx/trace';
import type { Look } from './look';
import { PICTURE, band, colored, cut, gradient, hideCity, leaf, marigold, matt, mix, painting, sheetOf, shellsOf, sideRoom, slots, solid, strokes, type C2 } from './fiesta';
import './papel.css';

export function papelLook(): Look {
  // ---------- shells: a cut paper flower on a painted block ----------
  const flower = (r: number, n: number, dip: number) => { const s = new Shape(); for (let i = 0; i < n * 8; i++) { const a = (i / (n * 8)) * Math.PI * 2, q = r * (1 - dip + dip * Math.abs(Math.sin((a * n) / 2))); s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } s.closePath(); return s; };
  const shells = shellsOf((face, edge) => [paint(new RoundedBoxGeometry(0.93, 0.9, 0.9, 4, 0.18), face), paint(solid(flower(0.415, 12, 0.13), 0.03, 0.008, 1).translate(0, 0, 0.455), mix(face, edge, 0.4))], 0.47, 0.268, '#fff8ea', matt({ vertexColors: true, roughness: 0.9 }, 'diffuseColor.rgb*=.95+.09*fbm(vP.xy*6.+vP.z);', 0.2), 0);

  // ---------- slots: arched niches with a stitched border ----------
  const arch = (a: number, y0: number, y1: number, r = 0.12) => { const s = new Shape(); s.moveTo(-a + r, y0); s.lineTo(a - r, y0); s.quadraticCurveTo(a, y0, a, y0 + r); s.lineTo(a, y1 - a); s.absarc(0, y1 - a, a, 0, Math.PI, false); s.lineTo(-a, y0 + r); s.quadraticCurveTo(-a, y0, -a + r, y0); return s; };
  const Y0 = -2.3, Y1 = 2.5, border = (() => {
    const parts = [colored(band(arch(0.68, Y0 - 0.06, Y1 + 0.06), arch(0.55, Y0 + 0.08, Y1 - 0.08), 0.2, 0.02), '#ffffff')], stitch = ['#e8447e', '#f39a1f', '#1fa08a', '#e8447e', '#f2c230', '#7a55c8'], pts = arch(0.615, Y0 + 0.01, Y1 - 0.01).getSpacedPoints(44).slice(0, -1);
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], a = Math.atan2(q.y - p.y, q.x - p.x); parts.push(colored(new CylinderGeometry(0.052, 0.052, 0.03, 4).rotateX(Math.PI / 2).scale(1.25, 0.72, 1).rotateZ(a).translate(p.x, p.y, 0.125), stitch[i % 6])); });
    parts.forEach((g) => g.deleteAttribute('uv')); return merge(parts);
  })();
  const tube = slots({ rim: border, rimZ: -0.42, fill: solid(arch(0.6, Y0, Y1), 0.02, 0), fillZ: -0.5, sheet: sheetOf(1.04, -2.18, 1.5, 0.1), rest: '#fbe9cf', inner: '#2a1a4e', light: 0.1, vertex: true, halo: [0.66, 2.42, 0.62], drop: [0, 2.2, 0.3] });

  // ---------- wall ----------
  const plaster = matt({ color: '#2653a2' }, 'float pl=fbm(vP.xy*.9);float br=vn(vec2(vP.x*3.+vP.y*1.5,vP.y*11.-vP.x*2.));diffuseColor.rgb*=.86+.24*pl+.07*br;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.26,.55),smoothstep(.62,.8,fbm(vP.xy*1.7+9.))*.35);', 0.07);
  const cap = matt({ color: '#d9663a' }, 'diffuseColor.rgb*=.84+.22*fbm(vP.xy*4.);', 0.08), foot = matt({ color: '#b93a63' }, 'diffuseColor.rgb*=.86+.22*fbm(vP.xy*2.);', 0.06), knob = matt({ color: '#ffb52e' }, '', 0.2);

  // invented birds, deer and flowers in one row of embroidery, tone on tone so the wall stays quiet
  const thread = ['#4f86dc', '#6a9ae4'], frieze = cut(8, 0.62, (c) => {
    const fl = (x: number, r: number) => { c.fillStyle = thread[0]; for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.2832; c.beginPath(); c.ellipse(x + Math.cos(a) * r * 0.6, Math.sin(a) * r * 0.6, r * 0.42, r * 0.24, a, 0, 7); c.fill(); } c.fillStyle = thread[1]; c.beginPath(); c.arc(x, 0, r * 0.26, 0, 7); c.fill(); };
    const bird = (x: number, m: number) => { c.save(); c.translate(x, 0.02); c.scale(m * 0.9, 0.9); c.fillStyle = thread[1]; c.beginPath(); c.moveTo(-0.42, 0.1); c.quadraticCurveTo(-0.1, -0.28, 0.16, -0.06); c.quadraticCurveTo(0.18, -0.28, 0.32, -0.24); c.lineTo(0.44, -0.18); c.lineTo(0.33, -0.13); c.quadraticCurveTo(0.32, 0.22, -0.02, 0.2); c.quadraticCurveTo(-0.24, 0.2, -0.42, 0.1); c.fill(); c.fillStyle = '#2b5fb8'; c.beginPath(); c.ellipse(-0.02, 0.04, 0.13, 0.055, -0.3, 0, 7); c.fill(); for (let i = 0; i < 3; i++) { c.fillStyle = thread[0]; c.beginPath(); c.ellipse(-0.46, 0.02 - i * 0.09, 0.13, 0.035, 0.25 + i * 0.35, 0, 7); c.fill(); } c.restore(); };
    for (let i = -4; i <= 4; i++) { if (i % 2) bird(i * 0.95, i > 0 ? -1 : 1); else fl(i * 0.95, 0.27); if (i < 4) leaf(c, (i + 0.42) * 0.95, 0.12, -0.9, 0.28, 0.07, thread[0], thread[0], 'plain', 0); }
  }, 0.05);
  // ---------- paper flags: one white sheet with cut-out holes, tinted per flag ----------
  const FW = 0.98, FH = 0.9, tissue = (() => {
    const cv = document.createElement('canvas'); cv.width = 220; cv.height = 202; const c = cv.getContext('2d')!; c.scale(220, 220); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(0.01, 0); c.lineTo(0.99, 0); c.lineTo(0.99, 0.8); for (let i = 0; i < 7; i++) { const x = 0.99 - (i + 1) * 0.14; c.quadraticCurveTo(x + 0.07, 0.99, x, 0.8); } c.closePath(); c.fill();
    c.globalCompositeOperation = 'destination-out'; const hole = (x: number, y: number, rx: number, ry: number, a = 0) => { c.beginPath(); c.ellipse(x, y, rx, ry, a, 0, 7); c.fill(); };
    for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.2832; hole(0.5 + Math.cos(a) * 0.155, 0.41 + Math.sin(a) * 0.155, 0.078, 0.036, a); } hole(0.5, 0.41, 0.042, 0.042); for (const x of [0.12, 0.88]) for (const y of [0.18, 0.41, 0.64]) { c.save(); c.translate(x, y); c.rotate(0.785); c.fillRect(-0.036, -0.036, 0.072, 0.072); c.restore(); } for (const x of [0.27, 0.42, 0.58, 0.73]) { hole(x, 0.715, 0.034, 0.034); hole(x, 0.12, 0.034, 0.024); } for (const [x, a] of [[0.26, 0.8], [0.74, -0.8]]) { hole(x, 0.24, 0.05, 0.022, -a); hole(x, 0.58, 0.05, 0.022, a); }
    const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return matt({ map: t, vertexColors: true, alphaTest: 0.5, alphaToCoverage: true, side: 2 }, '', 0.22);
  })();
  const flag = (col: string, x: number, y: number, a: number, m = 1) => { const g = new PlaneGeometry(FW * m, FH * m, 4, 4), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 5 + x) * 0.05 * (0.5 - p.getY(i) / FH / m)); g.translate(0, (-FH / 2) * m, 0); g.rotateZ(a); g.translate(x, y, 0); g.computeVertexNormals(); return colored(g, col); };
  const FLAGS = ['#ff2f86', '#ff8a1c', '#19b3a0', '#ffc91f', '#a24be0'];

  // ---------- marigolds ----------
  const bouquet = cut(4, 3.2, (c) => {
    for (const [x, y, a, l] of [[-0.4, 0.8, -2.7, 1.3], [0.4, 0.8, -0.45, 1.3], [-0.2, 0.6, -2.1, 1.45], [0.2, 0.6, -1.05, 1.45], [0, 0.6, -1.57, 1.5], [-0.9, 0.9, 3.0, 0.9], [0.9, 0.9, 0.1, 0.9]]) leaf(c, x, y, a, l, 0.27, '#2f8f5a', '#1c6a48', 'plain', 0.2);
    for (const [x, y, r, col] of [[-0.95, 0.3, 0.46, '#f58a1a'], [0.95, 0.32, 0.46, '#ffb01f'], [-0.42, -0.28, 0.46, '#ffb01f'], [0.5, -0.32, 0.46, '#f26a1b'], [0.02, 0.36, 0.62, '#f7941d'], [-1.4, 0.92, 0.36, '#ffb01f'], [1.42, 0.92, 0.36, '#f26a1b'], [-0.62, 0.98, 0.42, '#f26a1b'], [0.66, 1.0, 0.42, '#f58a1a']] as const) marigold(c, x, y, r, col);
  });
  // a free-standing Otomi-like deer and hummingbird for the empty corners
  const fancy = (c: C2, col: string, second: string) => { c.lineWidth = 0.05; c.strokeStyle = second; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(-0.45 + i * 0.12, -0.18); c.lineTo(-0.5 + i * 0.12, 0.2); c.stroke(); } c.fillStyle = col; };
  const deer = cut(2.4, 2.6, (c) => { c.fillStyle = '#ff5c98'; c.beginPath(); c.moveTo(-0.75, 1.15); c.lineTo(-0.62, 0.3); c.quadraticCurveTo(-0.95, 0.0, -0.72, -0.18); c.quadraticCurveTo(-0.2, -0.42, 0.36, -0.2); c.lineTo(0.5, -0.78); c.quadraticCurveTo(0.62, -1.0, 0.86, -0.8); c.lineTo(1.1, -0.62); c.quadraticCurveTo(1.05, -0.45, 0.8, -0.5); c.quadraticCurveTo(0.86, 0.05, 0.62, 0.3); c.lineTo(0.72, 1.15); c.lineTo(0.5, 1.15); c.lineTo(0.38, 0.42); c.lineTo(-0.32, 0.42); c.lineTo(-0.5, 1.15); c.closePath(); c.fill(); fancy(c, '#fff', '#ffd23f'); c.fillStyle = '#22b8a6'; for (const x of [-0.42, -0.02, 0.36]) { c.beginPath(); c.arc(x, 0.02, 0.12, 0, 7); c.fill(); } c.fillStyle = '#fff3dc'; for (const x of [-0.42, -0.02, 0.36]) { c.beginPath(); c.arc(x, 0.02, 0.05, 0, 7); c.fill(); } c.beginPath(); c.arc(0.72, -0.72, 0.05, 0, 7); c.fill(); c.strokeStyle = '#ffb01f'; c.lineWidth = 0.085; c.beginPath(); c.moveTo(0.6, -0.92); c.quadraticCurveTo(0.5, -1.2, 0.2, -1.12); c.moveTo(0.5, -1.1); c.lineTo(0.48, -1.24); c.moveTo(0.66, -0.92); c.quadraticCurveTo(0.72, -1.2, 1.0, -1.16); c.stroke(); }, 0.12);

  return {
    id: 'papel', burst: { shape: 'leaf', many: 1, wide: 1.35, light: 0, inner: '#ffb02e', tips: ['#ff3f8e', '#22c0a8', '#ffb02e'] }, skin: true, shells, bead: knob,
    light: { key: ['#fff0da', 2.2], hemi: ['#fff2ea', '#c99adf', 1.2], rim: ['#ffffff', 0], env: 0, bloom: 0.16, flash: 0.24 },
    ground: PICTURE, tube,
    dress(back, q) {
      hideCity(back); const city = cityAt(q.index), lit = q.lit;
      painting(back, q, -9, 0.6, (c, W, H, k, rng) => {
        const base = H * 0.372; c.fillStyle = gradient(c, 0, base, [[0, '#1a1147'], [0.36, '#3c1c68'], [0.62, '#7a2a6c'], [0.82, '#cf5247'], [1, '#f59a3c']]); c.fillRect(0, 0, W, H);
        // rows of chalk strokes, brighter towards the sun
        for (let i = 0; i < 9; i++) strokes(c, rng, 16, -50, base * (0.12 + i * 0.1), W, base * (0.17 + i * 0.1), 70 * k, 3.4 * k, i < 4 ? '#8a4fb8' : '#ffb765', i < 4 ? 0.16 : 0.2);
        c.fillStyle = '#ffe3ae'; for (let i = 0; i < 30; i++) { const x = rng() * W, y = rng() * base * 0.5, r = (0.7 + rng() * 1.1) * k; c.globalAlpha = 0.4 + rng() * 0.5; c.beginPath(); for (let j = 0; j < 8; j++) { const a = (j / 8) * 6.2832, d = j % 2 ? r * 0.5 : r * 1.7; c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } c.fill(); } c.globalAlpha = 1;
      }, false);
      painting(back, q, 6, 0.4, (c, W, H, k, rng) => {
        const base = H * 0.372, mid = W / 2;
        // the snow-topped volcano
        const vx = W * 0.2, vy = base - 88 * k; c.fillStyle = gradient(c, vy, base, [[0, '#6a3a7c'], [1, '#a34a68']]); c.beginPath(); c.moveTo(vx - 150 * k, base + 9); c.quadraticCurveTo(vx - 50 * k, base - 20 * k, vx - 13 * k, vy); c.lineTo(vx + 13 * k, vy); c.quadraticCurveTo(vx + 50 * k, base - 20 * k, vx + 160 * k, base + 9); c.fill();
        c.fillStyle = '#f4d6d2'; c.beginPath(); c.moveTo(vx - 13 * k, vy); c.lineTo(vx + 13 * k, vy); c.lineTo(vx + 27 * k, vy + 25 * k); c.lineTo(vx + 17 * k, vy + 20 * k); c.lineTo(vx + 10 * k, vy + 31 * k); c.lineTo(vx, vy + 18 * k); c.lineTo(vx - 9 * k, vy + 29 * k); c.lineTo(vx - 16 * k, vy + 19 * k); c.lineTo(vx - 27 * k, vy + 25 * k); c.closePath(); c.fill();
        c.fillStyle = '#8a3f63'; c.beginPath(); c.moveTo(-9, base + 9); for (let x = -9; x <= W + 9; x += 5) c.lineTo(x, base - (17 + 8 * Math.sin((x / k) / 41 + 2) + 4 * Math.sin((x / k) / 15)) * k); c.lineTo(W + 9, base + 9); c.fill();
        // step pyramid and column
        c.save(); c.translate(mid, base + 3 * k); c.scale(k * 1.16, k * 1.16); const stone = mix('#b8604a', '#f0a04e', 0.35 + 0.65 * lit); c.fillStyle = gradient(c, -90, 0, [[0, mix(stone, '#ffe0a0', 0.35)], [1, mix(stone, '#8a2f4c', 0.35)]]); city.landmark(c, '#ffe7a0');
        for (let i = 0; i < 5; i++) { c.fillStyle = 'rgba(90,24,60,.42)'; c.fillRect(-66 + i * 11, -(i + 1) * 13 + 9.6, 132 - i * 22, 3.4); c.fillStyle = 'rgba(255,226,160,.4)'; c.fillRect(-66 + i * 11, -(i + 1) * 13, 132 - i * 22, 1.6); if (i < 4) for (let x = -58 + i * 11; x < 60 - i * 11; x += 11) if (Math.abs(x + 2) > 15) { c.fillStyle = 'rgba(120,36,66,.45)'; c.fillRect(x, -(i + 1) * 13 + 3.4, 4.4, 4.4); } }
        c.fillStyle = mix(stone, '#7a2a50', 0.35); c.fillRect(-15, -65, 4, 65); c.fillRect(11, -65, 4, 65); c.fillStyle = mix('#c98a4a', '#ffd25e', 0.3 + 0.7 * lit); c.beginPath(); c.moveTo(100, -90); c.lineTo(104, -104); c.lineTo(114, -108); c.lineTo(106, -98); c.lineTo(103, -90); c.moveTo(100, -90); c.lineTo(96, -104); c.lineTo(86, -108); c.lineTo(94, -98); c.lineTo(97, -90); c.fill(); c.beginPath(); c.arc(100, -107, 3, 0, 7); c.fill(); c.restore();
        // painted houses with flat roofs
        const cols = ['#e2447a', '#2f9f98', '#f0a02c', '#3f66c4', '#e8653a', '#8a55b8'];
        for (let i = -9; i <= 9; i++) { const x = mid + (i * 27 + rng() * 8) * k, away = Math.abs(x + 11 * k - mid) / k; if (away < 92) continue; const w1 = 25 * k, h1 = (17 + rng() * 17) * k, col = mix(cols[Math.floor(rng() * 6)], '#4a1a5a', 0.28); c.fillStyle = col; c.fillRect(x, base - h1, w1, h1 + 20 * k); c.fillStyle = mix(col, '#ffe9c0', 0.55); c.fillRect(x - 1 * k, base - h1 - 2.6 * k, w1 + 2 * k, 3 * k); for (const e of [0.16, 0.6]) { c.fillStyle = rng() < 0.35 + lit * 0.6 ? '#ffe08a' : '#3f1c56'; c.beginPath(); c.arc(x + w1 * (e + 0.12), base - h1 * 0.55, 3 * k, Math.PI, 0); c.rect(x + w1 * (e + 0.12) - 3 * k, base - h1 * 0.55, 6 * k, 6 * k); c.fill(); } }
        // cactus and agave
        const cactus = (x: number, y: number, z: number) => { c.strokeStyle = '#1f6d56'; c.lineWidth = 9 * z; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 46 * z); c.stroke(); c.lineWidth = 6.4 * z; c.beginPath(); c.moveTo(x, y - 18 * z); c.quadraticCurveTo(x - 16 * z, y - 17 * z, x - 15 * z, y - 34 * z); c.moveTo(x, y - 12 * z); c.quadraticCurveTo(x + 15 * z, y - 11 * z, x + 15 * z, y - 28 * z); c.stroke(); c.fillStyle = '#ff5c98'; c.beginPath(); c.arc(x, y - 51 * z, 3.4 * z, 0, 7); c.arc(x - 15 * z, y - 38 * z, 2.7 * z, 0, 7); c.fill(); };
        cactus(W * 0.045, base + 6 * k, 1.05 * k); cactus(W * 0.955, base + 8 * k, 0.85 * k);
        // marigold fields for the menus
        c.fillStyle = gradient(c, base, H, [[0, '#2c5a50'], [0.25, '#254a4e'], [1, '#1a2148']]); c.fillRect(0, base + 6 * k, W, H);
        for (let row = 0; row < 15; row++) { const t = row / 14, y = base + (15 + row * 15 + row * row * 1.75) * k; if (y > H + 20) break; const r = (2.4 + row * 0.75) * k, dx = r * 3.1; for (let x = (row % 2) * dx * 0.5 - 6; x < W + dx; x += dx) { const col = mix(mix(row % 3 === 1 ? '#f2b22a' : '#ef7a22', '#5a2a5e', 0.3), '#1d2450', 0.28 + t * 0.5); if (r < 5 * k) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } else { leaf(c, x, y, 2.6, r * 1.9, r * 0.4, mix('#2f7a58', '#1a2148', t * 0.6), mix('#1f5a4a', '#1a2148', t * 0.6), 'plain', 0); leaf(c, x, y, 0.5, r * 1.9, r * 0.4, mix('#2f7a58', '#1a2148', t * 0.6), mix('#1f5a4a', '#1a2148', t * 0.6), 'plain', 0); c.fillStyle = col; c.beginPath(); for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.2832; c.moveTo(x + Math.cos(a) * r * 0.7 + r * 0.36, y + Math.sin(a) * r * 0.7); c.arc(x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7, r * 0.36, 0, 7); } c.moveTo(x + r * 0.7, y); c.arc(x, y, r * 0.7, 0, 7); c.fill(); c.fillStyle = mix(col, '#4a1a4a', 0.3); c.beginPath(); c.arc(x, y, r * 0.42, 0, 7); c.fill(); } } }
      });
    },
    rack(c) {
      const { s, cx, top, rowH, gap } = c, rows = c.perRow.length, w = Math.min(c.vw - 8, c.wide + 0.5 * s), y0 = top - 1.12 * s, y1 = top + rows * rowH + (rows - 1) * gap + 0.62 * s, W = w / s, H = (y1 - y0) / s, cy = (y0 + y1) / 2, X = W / 2, Y = H / 2, L = cx - w / 2, R = cx + w / 2;
      // stepped shoulders, like the temple steps
      const st = 0.26, steps = (o: number) => { const sh = new Shape(); sh.moveTo(-X - o, -Y); sh.lineTo(X + o, -Y); sh.lineTo(X + o, Y - 3 * st + o); for (let i = 1; i <= 3; i++) { sh.lineTo(X - i * st + o, Y - (4 - i) * st + o); sh.lineTo(X - i * st + o, Y - (3 - i) * st + o); } for (let i = 3; i >= 1; i--) { sh.lineTo(-X + i * st - o, Y - (3 - i) * st + o); sh.lineTo(-X + i * st - o, Y - (4 - i) * st + o); } sh.lineTo(-X - o, Y - 3 * st + o); sh.closePath(); return sh; };
      c.add(solid(steps(0.1), 0.34, 0.03, 1), cap, cx, cy, -0.92); c.add(solid(steps(0), 0.3, 0.02, 1), plaster, cx, cy, -0.78).castShadow = false;
      c.add(new RoundedBoxGeometry(W + 0.24, 0.3, 0.62, 2, 0.07), foot, cx, y1 + 0.05 * s, -0.66);
      if (rows > 1) for (const q of [-1, 1]) { const fs = ((W - 0.5) / 16) * s, o = c.add(q < 0 ? frieze.g : frieze.back, frieze.m, cx + q * 4 * fs, top + rowH + gap * 0.36, -0.59, fs); o.scale.y = fs * Math.max(1, Math.min(1.25, (0.36 * s) / (0.62 * fs))); o.userData.own = false; o.castShadow = false; }
      // bunting on its own thread; the fuse hangs above it
      const n = Math.max(4, Math.floor((W - 1.5) / 0.82)), step = (W - 1.5) / n, m = Math.min(0.84, step / 1.0), flags: BufferGeometry[] = []; for (let i = 0; i < n; i++) flags.push(flag(FLAGS[i % 5], (i - (n - 1) / 2) * step, -0.1 * Math.sin(((i + 0.5) / n) * Math.PI), Math.sin(i * 2.3) * 0.045, m)); const bunting = c.add(merge(flags), tissue, cx, y0 + 0.17 * s, -0.5);
      const free = sideRoom(c, w, 1.36);
      for (const q of [0, 1]) {
        const big = free > 0.7, k = big ? Math.min(0.75, free * 0.44) : 0.3, at = (big ? free * 0.46 : 0.18) * s, o = c.add(q ? bouquet.back : bouquet.g, bouquet.m, q ? R - at : L + at, y1 - (big ? 0.95 * k : 0.12) * s, -0.3, s * k); o.userData.own = false;
        if (big) { const m2 = Math.min(0.8, (free - 0.2) / 2.35), d = c.add(q ? deer.back : deer.g, deer.m, q ? R - free * 0.5 * s : L + free * 0.5 * s, y1 - 2.9 * s, -0.59, s * m2); d.userData.own = false; d.castShadow = false; }
      }
      return { rope: { x0: L + 0.82 * s, x1: R - 0.82 * s, y: y0 - 0.62 * s }, update(time) { bunting.rotation.x = Math.sin(time * 1.3) * 0.05; } };
    },
  };
}
