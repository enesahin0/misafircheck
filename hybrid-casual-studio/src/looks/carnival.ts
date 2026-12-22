/** Look "Karnaval" (Rio): a sunny board with the wave pavement as its frame, jungle leaves and flowers growing around it, green hills at dusk. */
import { BufferGeometry, SphereGeometry, Vector2 } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { cityAt } from '../game/city';
import { paint, merge } from '../gfx/trace';
import type { Look } from './look';
import { PICTURE, colored, cut, gradient, hibiscus, hideCity, leaf, matt, mix, painting, rounded, sheetOf, shellsOf, slots, solid, strokes, type C2 } from './fiesta';
import './carnival.css';

export function carnivalLook(): Look {
  // ---------- shells: rounded drums with a string of golden beads ----------
  const beads = (r: number, n: number, z: number) => Array.from({ length: n }, (_, i) => new SphereGeometry(0.034, 7, 5).translate(Math.cos((i / n) * 6.2832) * r, Math.sin((i / n) * 6.2832) * r, z));
  const shells = shellsOf((face) => [paint(new RoundedBoxGeometry(0.93, 0.9, 0.93, 5, 0.27), face), ...beads(0.385, 18, 0.462).map((g) => paint(g, mix(face, '#fff2c0', 0.55)))], 0.455, 0.275, '#fffdf4', matt({ vertexColors: true, roughness: 0.75 }, 'diffuseColor.rgb*=.96+.08*vn(vP.xy*4.+vP.z);', 0.2), 0.035);

  // ---------- slots: a string of carnival beads around a deep green groove ----------
  const w = 1.2, h = 4.6, r = 0.58, beadsRim = (() => {
    const pts = rounded(w - 0.02, h - 0.02, r).getSpacedPoints(62).slice(0, -1), parts: BufferGeometry[] = [];
    pts.forEach((p, i) => parts.push(colored(new SphereGeometry(i % 4 === 0 ? 0.105 : 0.078, 9, 7).translate(p.x, p.y, 0), i % 4 === 0 ? '#ffffff' : '#e9b95c'))); parts.forEach((g) => g.deleteAttribute('uv')); return merge(parts);
  })();
  const tube = slots({ rim: beadsRim, rimZ: -0.42, fill: solid(rounded(w, h, r), 0.02, 0), fillZ: -0.5, sheet: sheetOf(1.02, -2.16, 1.5, 0.45), rest: '#fff3d6', inner: '#1d4a3a', light: 0.16, vertex: true, halo: [0.63, 2.33, 0.6], drop: [0, 2.12, 0.3] });

  // ---------- board ----------
  const size = { value: new Vector2(4, 5) }, field = matt({ color: '#ffffff' }, `{vec2 q=abs(vP.xy)-size+.85;float d=.85-length(max(q,0.))-min(max(q.x,q.y),0.);float al=q.x>q.y?vP.y:vP.x;float t=(d-.04)/.34;float wv=sin(al*3.7);float blk=smoothstep(-.03,.03,.20+.13*sin(al*3.7+1.57)-abs(t-.5-.24*wv));vec3 stone=mix(vec3(.86,.80,.66),vec3(.030,.028,.045),blk);stone*=.9+.2*vn(vP.xy*vec2(9.,9.));
vec3 sand=vec3(.83,.52,.215)*(.95+.10*fbm(vP.xy*1.3))*(1.+.05*sin(vP.y*1.4+sin(vP.x*.8)*.8));vec3 gold=vec3(.62,.28,.05);diffuseColor.rgb=mix(sand,stone,smoothstep(1.13,1.11,t));diffuseColor.rgb=mix(diffuseColor.rgb,gold,smoothstep(.06,.03,abs(t-1.16)));diffuseColor.rgb*=1.-.22*smoothstep(1.7,1.15,t)*step(1.12,t);}`, 0.08, { size });
  const side = matt({ color: '#8c4a1f' }), beadM = matt({ color: '#ff5d8f' }, '', 0.2);

  // ---------- plants and the toucan ----------
  const G = ['#2f9a55', '#1d7a4c', '#3fae5a', '#14634a'], D = ['#1b7446', '#0f5a3d', '#24843f', '#0b4a3a'];
  const feather = (c: C2, x: number, y: number, a: number, len: number, wid: number, col: string) => { leaf(c, x, y, a, len, wid, col, mix(col, '#3a0050', 0.28)); c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#ffd34d'; c.beginPath(); c.ellipse(len * 0.72, 0, wid * 0.42, wid * 0.42, 0, 0, 7); c.fill(); c.fillStyle = '#12607a'; c.beginPath(); c.ellipse(len * 0.72, 0, wid * 0.24, wid * 0.24, 0, 0, 7); c.fill(); c.restore(); };
  // grows from the lower left corner of the picture up and to the right
  const corner = cut(5.2, 4.4, (c) => {
    const x = -1.3, y = 1.1;
    for (const [a, l, wd, i, k] of [[-2.85, 1.35, 0.42, 3, 'split'], [0.12, 2.9, 0.42, 3, 'split'], [-1.95, 2.2, 0.5, 1, 'split'], [-0.3, 2.9, 0.48, 1, 'palm'], [-1.45, 2.9, 0.52, 3, 'palm'], [-0.72, 2.7, 0.55, 0, 'split'], [-1.12, 2.5, 0.5, 2, 'split'], [0.7, 1.4, 0.4, 0, 'split'], [1.6, 1.0, 0.4, 1, 'split'], [2.5, 1.2, 0.4, 0, 'split']] as const) leaf(c, x, y, a, l, wd, G[i], D[i], k);
    feather(c, x, y, -1.68, 2.35, 0.24, '#f0386b'); feather(c, x, y, -0.5, 2.3, 0.24, '#ff8a2a'); feather(c, x, y, -0.92, 2.45, 0.24, '#22a7c9');
    leaf(c, x + 0.1, y + 0.1, -0.05, 1.6, 0.72, G[2], D[2], 'monstera'); leaf(c, x, y, -2.3, 1.35, 0.62, G[0], D[0], 'monstera');
    hibiscus(c, x + 0.15, y - 0.05, 0.66, '#f0335f', 0.3); hibiscus(c, x + 1.0, y - 0.55, 0.42, '#ffb31f', 1.1); hibiscus(c, x - 0.62, y - 0.5, 0.36, '#ff7ab4', 2);
  });
  const sprig = cut(3.4, 2.6, (c) => {
    const x = 0, y = 0.75; for (const [a, l, wd, i, k] of [[-2.75, 1.6, 0.36, 1, 'split'], [-0.4, 1.6, 0.36, 1, 'split'], [-2.2, 1.75, 0.4, 3, 'palm'], [-0.95, 1.75, 0.4, 3, 'palm'], [-1.57, 1.8, 0.42, 0, 'split'], [-3.05, 1.1, 0.42, 2, 'monstera'], [-0.08, 1.1, 0.42, 2, 'monstera']] as const) leaf(c, x, y, a, l, wd, G[i], D[i], k);
    hibiscus(c, 0, 0.55, 0.56, '#f0335f', 0.2); hibiscus(c, 0.62, 0.42, 0.33, '#ffb31f', 1);
  });
  const toucan = cut(3.4, 3.2, (c) => {
    c.save(); c.translate(0.45, 0.1); leaf(c, 0.42, 0.75, 1.15, 1.0, 0.2, '#2a2a40', '#181828'); leaf(c, 0.3, 0.8, 1.35, 0.95, 0.17, '#d8344c', '#9c1f3c');
    c.fillStyle = '#1f2033'; c.beginPath(); c.moveTo(-0.5, -0.95); c.bezierCurveTo(-0.15, -1.5, 0.6, -1.2, 0.58, -0.45); c.bezierCurveTo(0.95, 0.1, 0.9, 0.85, 0.35, 1.08); c.bezierCurveTo(-0.45, 1.15, -0.72, 0.5, -0.52, -0.1); c.closePath(); c.fill();
    c.fillStyle = '#fff1c4'; c.beginPath(); c.moveTo(-0.46, -0.98); c.bezierCurveTo(0.0, -1.15, 0.28, -0.8, 0.14, -0.35); c.bezierCurveTo(0.02, 0.02, -0.38, 0.12, -0.55, -0.12); c.closePath(); c.fill(); c.fillStyle = '#f0463c'; c.beginPath(); c.ellipse(-0.36, 0.0, 0.25, 0.09, 0.15, 0, 7); c.fill();
    c.fillStyle = '#33375a'; c.beginPath(); c.moveTo(0.22, -0.2); c.bezierCurveTo(0.8, -0.1, 0.88, 0.6, 0.62, 1.0); c.bezierCurveTo(0.25, 0.75, 0.1, 0.3, 0.22, -0.2); c.fill();
    c.fillStyle = gradient(c, -1.15, -0.2, [[0, '#ffc02e'], [0.55, '#ff8a1f'], [1, '#f0592a']]); c.beginPath(); c.moveTo(-0.42, -1.05); c.bezierCurveTo(-1.1, -1.3, -1.95, -1.05, -2.0, -0.3); c.bezierCurveTo(-1.75, -0.55, -1.2, -0.42, -0.5, -0.4); c.closePath(); c.fill(); c.fillStyle = '#1f2033'; c.beginPath(); c.moveTo(-1.8, -0.84); c.quadraticCurveTo(-2.02, -0.6, -2.0, -0.3); c.quadraticCurveTo(-1.86, -0.45, -1.68, -0.47); c.closePath(); c.fill(); c.strokeStyle = '#b8460f'; c.lineWidth = 0.035; c.beginPath(); c.moveTo(-0.5, -0.68); c.quadraticCurveTo(-1.3, -0.82, -1.8, -0.56); c.stroke();
    c.fillStyle = '#2fa7d8'; c.beginPath(); c.arc(-0.16, -0.86, 0.17, 0, 7); c.fill(); c.fillStyle = '#14141f'; c.beginPath(); c.arc(-0.17, -0.86, 0.1, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(-0.2, -0.9, 0.035, 0, 7); c.fill();
    c.strokeStyle = '#4b88b0'; c.lineWidth = 0.09; for (const q of [-0.12, 0.12]) { c.beginPath(); c.moveTo(q, 1.02); c.lineTo(q, 1.25); c.lineTo(q - 0.14, 1.27); c.stroke(); } c.restore();
  }, 0.24);

  return {
    id: 'carnival', burst: { shape: 'leaf', many: 1.5, wide: 1.1, light: 0.25, inner: '#ffd43a', tips: ['#2fe08a', '#ff4fa3', '#3fd0ff'] }, skin: true, shells, bead: beadM,
    light: { key: ['#fff0d6', 2.15], hemi: ['#fff4e6', '#9fd0b0', 1.25], rim: ['#ffffff', 0], env: 0, bloom: 0.16, flash: 0.24 },
    ground: PICTURE, tube,
    dress(back, q) {
      hideCity(back); const city = cityAt(q.index), lit = q.lit;
      painting(back, q, -9, 0.6, (c, W, H, k, rng) => {
        const base = H * 0.375; c.fillStyle = gradient(c, 0, base, [[0, '#1c1149'], [0.32, '#4a1767'], [0.62, '#9a2471'], [0.84, '#d14a62'], [1, '#ee8a4e']]); c.fillRect(0, 0, W, H);
        strokes(c, rng, 90, -60, base * 0.2, W, base * 0.98, 120 * k, 9 * k, '#ff9d73', 0.09); strokes(c, rng, 60, -60, 0, W, base * 0.55, 140 * k, 12 * k, '#7a2a96', 0.16);
        c.fillStyle = '#ffe9c8'; for (let i = 0; i < 34; i++) { c.globalAlpha = 0.25 + rng() * 0.5; c.beginPath(); c.arc(rng() * W, rng() * base * 0.5, (0.5 + rng()) * k, 0, 7); c.fill(); } c.globalAlpha = 1;
        const cloud = (x: number, y: number, z: number, a: string, b: string) => { c.fillStyle = gradient(c, y - 26 * z, y, [[0, a], [1, b]]); c.beginPath(); for (const [dx, r] of [[-46, 9], [-26, 16], [0, 22], [26, 15], [48, 8]]) { c.moveTo(x + (dx + r) * z, y - r * 0.55 * z); c.arc(x + dx * z, y - r * 0.55 * z, r * z, 0, 7); } c.fill(); };
        cloud(W * 0.1, base * 0.70, 0.9 * k, '#c2477f', '#8f2a72'); cloud(W * 0.93, base * 0.60, 1.0 * k, '#b83f7f', '#86256f');
      }, false);
      painting(back, q, 6, 0.4, (c, W, H, k, rng) => {
        const base = H * 0.375, mid = W / 2;
        const ridge = (y: number, amp: number, len: number, top: string, bot: string, o: number) => { c.fillStyle = gradient(c, y - amp * k, y + 90 * k, [[0, top], [1, bot]]); c.beginPath(); c.moveTo(-9, H); for (let x = -9; x <= W + 9; x += 4) { const u = (x - mid) / k / len; c.lineTo(x, y - amp * k * (0.5 + 0.5 * Math.sin(u + o)) * (0.72 + 0.28 * Math.sin(u * 2.3 + o * 2))); } c.lineTo(W + 9, H); c.fill(); };
        ridge(base - 16 * k, 66, 34, '#6d2f7c', '#8a3a74', 2.4); // far mountains in the evening haze
        // the bay
        c.fillStyle = gradient(c, base - 22 * k, base + 30 * k, [[0, '#f0955c'], [0.4, '#a9486e'], [1, '#43306e']]); c.fillRect(0, base - 20 * k, W, 60 * k); strokes(c, rng, 46, -20, base - 17 * k, W, base, 30 * k, 1.6 * k, '#ffd8a0', 0.5);
        // statue hill and sugar loaf: green below, pale stone for the statue
        c.save(); c.translate(mid, base + 5 * k); c.scale(k * 1.3, k * 1.3); const stone = mix('#cdb4c8', '#fff0cf', 0.35 + 0.65 * lit); const g = c.createLinearGradient(0, 0, 0, -104); g.addColorStop(0, '#17654a'); g.addColorStop(0.44, '#2c8a55'); g.addColorStop(0.655, '#6fb35c'); g.addColorStop(0.656, stone); g.addColorStop(1, stone); c.fillStyle = c.strokeStyle = g; city.landmark(c, '#fff');
        c.globalAlpha = 0.5; c.fillStyle = '#12573f'; for (const [x, y, r] of [[-34, -10, 9], [-20, -22, 8], [-12, -40, 6], [18, -14, 11], [30, -8, 9], [8, -30, 8], [4, -52, 5], [92, -20, 7], [86, -36, 5], [-2, -12, 12]]) { c.beginPath(); c.arc(x, y, r * 0.55, 0, 7); c.arc(x + r * 0.6, y + 2, r * 0.45, 0, 7); c.fill(); } c.globalAlpha = 1;
        // a robe with wide sleeves over the plain cross of the drawing
        const cloth = c.createLinearGradient(-9, 0, 10, 0); cloth.addColorStop(0, mix(stone, '#ffffff', 0.35)); cloth.addColorStop(1, mix(stone, '#7a4a78', 0.45)); c.fillStyle = cloth; c.beginPath(); c.moveTo(-7.5, -62); c.lineTo(-4.2, -84); c.lineTo(-15, -84.5); c.lineTo(-15, -92.4); c.quadraticCurveTo(-6, -94.5, 0, -94.6); c.quadraticCurveTo(6, -94.5, 15, -92.4); c.lineTo(15, -84.5); c.lineTo(4.2, -84); c.lineTo(7.5, -62); c.closePath(); c.fill(); c.fillStyle = stone; c.fillRect(-19, -91.4, 4.4, 3.6); c.fillRect(14.6, -91.4, 4.4, 3.6); c.beginPath(); c.ellipse(0, -98.4, 3.3, 4.2, 0, 0, 7); c.fill(); c.fillStyle = mix(stone, '#7a4a78', 0.35); c.fillRect(-9.5, -64, 19, 5); c.strokeStyle = mix(stone, '#7a4a78', 0.5); c.lineWidth = 0.7; for (const x of [-2.6, 0.4, 3]) { c.beginPath(); c.moveTo(x * 0.6, -83); c.lineTo(x * 1.5, -64); c.stroke(); }
        c.restore();
        // painted houses climbing the slopes
        const cols = ['#f2b13c', '#e85d6a', '#3aa6b5', '#f4e2c0', '#ef7f3a', '#7fb95a', '#c95a9a'];
        for (let row = 0; row < 4; row++) for (let i = -9; i <= 9; i++) { const x = mid + (i * 24 + (row % 2) * 11 + (rng() - 0.5) * 6) * k, away = Math.abs(x - mid) / k; if (away < 88) continue; const up = Math.min(1, (away - 80) / 70), y = base + 14 * k - (3 - row) * 13 * k * up, w1 = (17 + rng() * 7) * k, h1 = (13 + rng() * 7) * k, col = cols[Math.floor(rng() * 7)]; c.fillStyle = mix(col, '#5a2a6a', 0.3 - row * 0.05); c.fillRect(x, y - h1, w1, h1 + 20 * k); c.fillStyle = mix(col, '#5a2a6a', 0.55); c.fillRect(x + w1 * 0.74, y - h1, w1 * 0.26, h1 + 20 * k); c.fillStyle = '#7a3245'; c.fillRect(x - k, y - h1 - 2 * k, w1 + 2 * k, 2.6 * k); for (const e of [0.18, 0.46]) { c.fillStyle = rng() < 0.3 + lit * 0.6 ? '#ffdf8f' : '#4b2a5c'; c.fillRect(x + w1 * e, y - h1 * 0.68, 3.2 * k, 4.4 * k); } }
        // palms on both sides
        const palm = (x: number, y: number, z: number, lean: number) => { c.strokeStyle = '#5a3148'; c.lineWidth = 4.4 * z; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + lean * 6 * z, y - 34 * z, x + lean * 18 * z, y - 62 * z); c.stroke(); for (const a of [-3.0, -2.45, -1.9, -1.25, -0.7, -0.15, 0.35, 2.8]) leaf(c, x + lean * 18 * z, y - 62 * z, a, 34 * z, 9 * z, '#2f8a57', '#17604a', 'palm'); };
        palm(W * 0.055, base + 10 * k, 1.12 * k, 1); palm(W * 0.955, base + 12 * k, 0.92 * k, -1);
        // the jungle floor: calm, dark leaves for the menus
        c.fillStyle = gradient(c, base, H, [[0, '#17573f'], [0.35, '#0f4438'], [1, '#08302e']]); c.fillRect(0, base + 11 * k, W, H);
        for (let row = 0; row < 9; row++) { const y = base + (44 + row * 62) * k; if (y > H + 60 * k) break; for (let x = -20 * k; x < W + 30 * k; x += 46 * k) { const t = Math.min(1, row / 8), a = mix('#1f6b48', '#0d3b36', t), kind = (['split', 'palm', 'monstera'] as const)[Math.floor(rng() * 3)]; leaf(c, x + rng() * 30 * k, y + rng() * 20 * k, -1.57 + (rng() - 0.5) * 1.7, (50 + rng() * 26) * k, 15 * k, a, mix(a, '#06282a', 0.35), kind, 0.05); } }
      });
    },
    rack(c) {
      const { s, cx, top, rowH, gap } = c, rows = c.perRow.length, w2 = Math.min(c.vw - 8, c.wide + 0.62 * s), y0 = top - 0.55 * s, y1 = top + rows * rowH + (rows - 1) * gap + 0.52 * s, W = w2 / s, H = (y1 - y0) / s, cy = (y0 + y1) / 2;
      const L = cx - w2 / 2, R = cx + w2 / 2; size.value.set(W / 2, H / 2);
      c.add(solid(rounded(W, H, 0.85), 0.4, 0.05), side, cx, cy + 0.07 * s, -0.95); const f = c.add(solid(rounded(W, H, 0.85), 0.3, 0.03), field, cx, cy, -0.76); f.castShadow = false;
      const put = (k: typeof corner, x: number, y: number, z: number, mirror: boolean, turn = 0, m = 1) => { const o = c.add(mirror ? k.back : k.g, k.m, x, y, z, s * m); o.rotation.z = turn; o.userData.own = false; return o; };
      put(corner, L + 0.75 * s, y0 - 0.1 * s, -1.25, false, 0.35, 0.62); put(corner, R - 0.75 * s, y0 - 0.1 * s, -1.25, true, -0.35, 0.62);
      const free = rows > 1 ? ((c.perRow[0] - c.perRow[1]) * c.pitch) / 2 / s : 0;
      if (free > 0.6) { const m = Math.min(0.66, 0.38 + free * 0.24); put(corner, L + 0.95 * m * s, y1 - 1.35 * m * s, -0.54, false, 0.42, m); put(corner, R - 0.95 * m * s, y1 - 1.35 * m * s, -0.54, true, -0.42, m); }
      else for (const q of [0, 1]) put(corner, q ? R - 0.7 * s : L + 0.7 * s, y1 - 0.1 * s, -1.3, !!q, q ? -1.2 : 1.2, 0.5);
      put(sprig, cx, y1 + 0.25 * s, -1.3, false, Math.PI, 0.6);
      const by = y0 - 1.12 * s; put(toucan, R - 1.15 * s, by, -0.62, false, 0, 0.72);
      return { rope: { x0: L + 0.5 * s, x1: R - 0.5 * s, y: y0 - 0.32 * s }, dispose() { /* pictures belong to the look */ } };
    },
  };
}
