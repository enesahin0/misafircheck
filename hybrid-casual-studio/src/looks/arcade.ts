/** Look "Tokyo": pixel art. A white candy cabinet with a matt screen, voxel shells, and a chunky pixel city that even the fireworks obey. */
import { BoxGeometry, BufferGeometry, Color, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, Shape, Vector2 } from 'three';
import { makeRng } from '../core/rng';
import { cityAt } from '../game/city';
import { PAINTS, TUBE_H, TUBE_W } from '../game/textures';
import { merge, paint } from '../gfx/trace';
import type { Look } from './look';
import { canvas, hideCity, sheet, type Ctx } from './painted';
import './arcade.css';

/** 8 x 8 symbols, one string per row */
const ART: Record<string, string[]> = {
  heart: ['.##..##.', '########', '########', '########', '.######.', '..####..', '...##...'],
  star: ['...##...', '...##...', '########', '.######.', '..####..', '.######.', '.##..##.', '##....##'],
  triangle: ['...##...', '...##...', '..####..', '..####..', '.######.', '.######.', '########', '########'],
  diamond: ['...##...', '..####..', '.######.', '########', '########', '.######.', '..####..', '...##...'],
  moon: ['..####..', '.####...', '####....', '####....', '####....', '####..##', '.######.', '..####..'],
  flower: ['..####..', '..####..', '########', '###..###', '###..###', '########', '..####..', '..####..'],
  bolt: ['....###.', '...###..', '..###...', '.######.', '...###..', '..###...', '.###....', '.#......'],
  ring: ['..####..', '.######.', '###..###', '##....##', '##....##', '###..###', '.######.', '..####..'],
  square: ['#######', '#######', '#######', '#######', '#######', '#######', '#######'],
  '?': ['.#####..', '##...##.', '.....##.', '...###..', '...##...', '...##...', '........', '...##...'],
  drop: ['...##...', '...##...', '..####..', '.######.', '.######.', '########', '########', '########', '.######.', '..####..'],
};
const U = 0.93 / 12; // one voxel of a shell
/** pixel picture as a flat relief; rows are merged into runs */
function relief(rows: string[], u: number, z: number, d: number, col: string, dx = 0, dy = 0): BufferGeometry[] {
  const out: BufferGeometry[] = [], w = rows[0].length, h = rows.length;
  rows.forEach((r, j) => { for (const m of r.matchAll(/#+/g)) out.push(paint(new BoxGeometry(m[0].length * u, u, d).translate((m.index + m[0].length / 2 - w / 2) * u + dx, (h / 2 - j - 0.5) * u + dy, z), col)); });
  return out;
}
/** plate with stair corners: n steps of size u */
function stairs(w: number, h: number, u: number, n: number): Shape {
  const p: Vector2[] = [], c: [number, number][] = []; for (let i = 0; i <= n; i++) { c.push([i * u, (n - i) * u]); if (i < n) c.push([(i + 1) * u, (n - i) * u]); }
  // c walks from (0, n·u) to (n·u, 0): inset from the side, inset from the end
  const a = w / 2, b = h / 2; c.forEach(([x, y]) => p.push(new Vector2(-a + x, b - y))); [...c].reverse().forEach(([x, y]) => p.push(new Vector2(a - x, b - y))); c.forEach(([x, y]) => p.push(new Vector2(a - x, -b + y))); [...c].reverse().forEach(([x, y]) => p.push(new Vector2(-a + x, -b + y)));
  return new Shape(p);
}
const slab = (w: number, h: number, u: number, n: number, d: number) => new ExtrudeGeometry(stairs(w, h, u, n), { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2);

const FACE = ['#ff3d55', '#ffc516', '#1fc465', '#1fb4f5', '#8a50f5', '#ff5fb8', '#ff7a12', '#eef0fa', '#2f55f2'];
const LIGHT = ['#ff8e98', '#ffe68a', '#7deba5', '#8be0ff', '#bb95ff', '#ffabdc', '#ffb673', '#ffffff', '#7f9aff'];
const DARK = ['#a3142f', '#b87400', '#0a7440', '#0c669f', '#4c1fa8', '#b0297c', '#a54300', '#8c95bd', '#142a96'];

export function arcadeLook(): Look {
  const flat = (o: object) => new MeshStandardMaterial({ roughness: 1, metalness: 0, envMapIntensity: 0, ...o });
  const block = (face: string, light: string, dark: string, sym: BufferGeometry[]): BufferGeometry => {
    const e = 0.93, z = 0.42;
    return merge([paint(slab(e, 0.92, U, 1, 0.84), dark), paint(slab(e - 2 * U, 0.92 - 2 * U, U, 1, 0.06).translate(0, 0, z + 0.03), face),
      paint(new BoxGeometry(e - 2 * U, U, 0.05).translate(0, 0.46 - U / 2, z + 0.02), light), paint(new BoxGeometry(U, 0.92 - 3 * U, 0.05).translate(-e / 2 + U / 2, U / 2, z + 0.02), light),
      paint(new BoxGeometry(U, U, 0.03).translate(-e / 2 + 2.5 * U, 0.46 - 2.5 * U, z + 0.06), '#ffffff'), ...sym]);
  };
  const shells = {
    colors: PAINTS.map((p, i) => { const r = p.symbol === 'ring', u = p.symbol === 'square' ? 0.074 : 0.071; return block(FACE[i], LIGHT[i], DARK[i], [...relief(ART[p.symbol], u, 0.49, 0.05, r ? '#8c95bd' : DARK[i], U * 0.5, -U * 0.75), ...relief(ART[p.symbol], u, 0.52, 0.05, r ? '#2b3a86' : '#ffffff', 0, -0.01)]); }),
    hidden: block('#3a3568', '#5d5794', '#1d1a40', relief(ART['?'], 0.071, 0.52, 0.05, '#ffd75e', U * 0.3)), mat: flat({ vertexColors: true }), hot: new MeshBasicMaterial({ color: new Color('#fff0b0').multiplyScalar(2.2) }),
  };
  const grid = { cell: { value: new Vector2(130, 281) } };

  const city = (back: Parameters<NonNullable<Look['dress']>>[0], q: Parameters<NonNullable<Look['dress']>>[1]): void => {
    hideCity(back);
    const { vw, vh, lit } = q, P = Math.max(2, vh / 281), W = Math.round(vw / P), H = Math.round(vh / P), k = Math.min(vw, vh * 0.62) / 390 / P, base = Math.round(H * 0.352), rng = makeRng(q.index * 977 + 5), I = Math.round;
    grid.cell.value.set(W, H);
    const s = canvas(W, H), px = (c: Ctx, x: number, y: number, w: number, h: number, col: string) => { c.fillStyle = col; c.fillRect(I(x), I(y), Math.max(1, I(w)), Math.max(1, I(h))); };
    // sky: seven flat colours, dithered where they meet
    const pal = ['#0c0a2c', '#130f42', '#1d1558', '#321b6e', '#54237c', '#86307f', '#bd4a78'].map((c) => parseInt(c.slice(1), 16)), B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], im = s.createImageData(W, H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const g = Math.min(5.999, Math.pow(Math.min(1, y / base), 1.7) * 6), f = g % 1, d = (B[(y & 3) * 4 + (x & 3)] + 0.5) / 16, i = Math.floor(g) + ((f - 0.5) * 2.2 + 0.5 > d ? 1 : 0), c = pal[Math.min(6, i)], o = (y * W + x) * 4; im.data[o] = c >> 16; im.data[o + 1] = (c >> 8) & 255; im.data[o + 2] = c & 255; im.data[o + 3] = 255; }
    s.putImageData(im, 0, 0);
    for (let i = 0; i < 26; i++) { const x = rng() * W, y = rng() * base * 0.7; px(s, x, y, 1, 1, rng() < 0.5 ? '#8f86d8' : '#fff3cf'); if (rng() < 0.16) { px(s, x - 1, y, 3, 1, '#c9c0ff'); px(s, x, y - 1, 1, 3, '#c9c0ff'); } }
    const disc = (c: Ctx, cx: number, cy: number, r: number, col: string) => { c.fillStyle = col; for (let y = -r; y <= r; y++) { const w = I(Math.sqrt(r * r + r * 0.6 - y * y)); c.fillRect(I(cx) - w, I(cy) + y, w * 2 + 1, 1); } };
    const mr = I(9 * k * 1.0 * (3 / 3)) + 3; disc(s, W * 0.15, base * 0.47, mr, '#ffe9a8'); disc(s, W * 0.15 + mr * 0.25, base * 0.47 + 1, mr - 2, '#fff6d0'); px(s, W * 0.15 - 4, base * 0.47 - 2, 3, 2, '#e6c57c'); px(s, W * 0.15 + 2, base * 0.47 + 3, 4, 2, '#ecd18d'); px(s, W * 0.15 + 3, base * 0.47 - 5, 2, 2, '#ecd18d');
    const cloud = (x: number, y: number, m: number, a: string, b: string) => { for (const [dx, dy, w, h] of [[0, 0, 26, 3], [4, -3, 17, 3], [8, -6, 8, 3]]) px(s, x + dx * m, y + dy, w * m, h, a); px(s, x + 2 * m, y + 2, 22 * m, 1, b); };
    cloud(W * 0.72, base * 0.5, 1, '#5b3a92', '#46297c'); cloud(W * 0.9, base * 0.66, 0.9, '#7d3f8d', '#5d2c7c'); cloud(-6, base * 0.72, 0.9, '#743b8d', '#5d2c7c');
    // the snowy mountain
    const fx = I(W * 0.79), fh = I(118 * k); for (let y = 0; y < fh; y++) { const w = I(4 + y * (0.45 + (0.85 * y) / fh)); px(s, fx - w, base - fh + y, w * 2, 1, '#3c2f7c'); px(s, fx + I(w * 0.25), base - fh + y, I(w * 0.75), 1, '#30256a'); const cap = fh * 0.34 + [0, 3, 1, 4, 2][((fx + y) >> 1) % 5]; if (y < cap) { px(s, fx - w, base - fh + y, w * 2, 1, '#e9e4ff'); px(s, fx + I(w * 0.3), base - fh + y, I(w * 0.7), 1, '#b4a9e6'); } else if (y < cap + 8) for (let x = -w; x < w; x += 6) px(s, fx + x, base - fh + y, 6 - (y - cap) * 0.8 > 1 ? 3 : 1, 1, x > w * 0.25 ? '#b4a9e6' : '#e9e4ff'); }
    sheet(back, s, -9, 0.5, true);

    // city in front of the bursts
    const c = canvas(W, H);
    const row = (lo: number, hi: number, body: string[], win: string[], dens: number, dip: boolean) => { for (let x = -3; x < W;) { const w = 9 + Math.floor(rng() * 4) * 2, mid = Math.abs(x + w / 2 - W / 2) < 23 * k * 3 / 3 * 1.1, h = I((lo + rng() * (hi - lo)) * k * (dip && mid ? 0.5 : 1)), b = body[Math.floor(rng() * body.length)]; px(c, x, base - h, w, h + 8, b); px(c, x, base - h, 1, h, '#5a4aa0'); if (rng() < 0.35) px(c, x + 3, base - h - 3, 3, 3, b); if (rng() < 0.25) px(c, x + w - 4, base - h - 6, 1, 6, b); if (dens) for (let yy = base - h + 3; yy < base - 2; yy += 4) for (let xx = x + 2; xx < x + w - 2; xx += 3) if (rng() < dens) px(c, xx, yy, 2, 2, win[Math.floor(rng() * win.length)]); x += w; } };
    row(26, 58, ['#2b2168', '#33267a'], ['#8a5fae'], 0.14, true); row(12, 36, ['#1c1650', '#211a5c', '#181244'], ['#ffd36b', '#ffb454', '#ff8fa0'], 0.2 + lit * 0.35, true);
    // tower: the game's own landmark, squeezed through the pixel grid
    const t = canvas(W, H); t.save(); t.translate(I(W / 2) + 0.5, base + 1); t.scale(k * 1.28, k * 1.28); if (cityAt(q.index).id === 'tokyo') { t.beginPath(); t.rect(-40, -140, 80, 142); t.clip(); } t.fillStyle = t.strokeStyle = '#fff'; cityAt(q.index).landmark(t, '#ffdf8a'); t.restore();
    const ti = t.getImageData(0, 0, W, H), top = base - I(154 * k), red = [255, 92, 74], dark = [190, 48, 66], white = [255, 236, 222];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const o = (y * W + x) * 4; if (ti.data[o + 3] < 105) { ti.data[o + 3] = 0; continue; } const band = Math.floor((y - top) / Math.max(4, 11 * k * 1.4)) % 2, col = band ? white : x > W / 2 ? dark : red; const hole = y > top + 60 * k && (x + y) % 4 === 0 && (x - y + 400) % 4 === 0; for (let j = 0; j < 3; j++) ti.data[o + j] = hole ? dark[j] : band && x > W / 2 ? col[j] * 0.82 : col[j]; ti.data[o + 3] = 255; }
    t.putImageData(ti, 0, 0); c.drawImage(t.canvas, 0, 0); px(c, W / 2, top - 2, 1, 3, '#fff3b0');
    // garden wall, blossom trees and lanterns at the foot of the picture
    px(c, 0, base, W, H - base, '#17123f'); px(c, 0, base, W, 1, '#3d2f86'); for (let y = base + 5; y < H; y += 6) for (let x = (y % 12 ? 0 : 6) - 2; x < W; x += 12) px(c, x, y, 10, 1, '#1d1750');
    const tree = (x: number, m: number) => { px(c, x - 1, base - 11 * m, 2, 12 * m, '#5a2f4e'); for (const [dx, dy, w, h, q2] of [[-9, -20, 18, 8, 0], [-6, -24, 13, 5, 1], [-11, -16, 9, 5, 1], [3, -15, 9, 5, 0]]) px(c, x + dx * m, base + dy * m, w * m, h * m, q2 ? '#ff9ccb' : '#f27db5'); for (let i = 0; i < 9; i++) px(c, x + (rng() * 18 - 9) * m, base - (13 + rng() * 10) * m, 1, 1, '#ffd3e8'); };
    tree(W * 0.05, 1.1); tree(W * 0.95, 0.8);
    sheet(back, c, 6, 0.3, true);
  };

  // ---------- cabinet ----------
  const white = flat({ color: '#e7e3f4' }), side = flat({ color: '#b9b0d8' }), screen = flat({ color: '#2d2859' }), bezel = flat({ color: '#1c1840' }), pink = flat({ color: '#ec5a94' }), pinkDark = flat({ color: '#a93169' }), teal = flat({ color: '#35b6ad' }), sun = flat({ color: '#f6bd3c' });
  const V = 0.105, hw = TUBE_W / 2, hh = TUBE_H / 2;
  const rimGeo = (() => { const p: [number, number][] = [[-hw, hh], [-hw, -hh + 2 * V], [-hw + V, -hh + 2 * V], [-hw + V, -hh + V], [-hw + 2 * V, -hh + V], [-hw + 2 * V, -hh], [hw - 2 * V, -hh], [hw - 2 * V, -hh + V], [hw - V, -hh + V], [hw - V, -hh + 2 * V], [hw, -hh + 2 * V], [hw, hh], [hw - V, hh], [hw - V, -hh + 3 * V], [hw - 2 * V, -hh + 3 * V], [hw - 2 * V, -hh + 2 * V], [hw - 3 * V, -hh + 2 * V], [hw - 3 * V, -hh + V], [-hw + 3 * V, -hh + V], [-hw + 3 * V, -hh + 2 * V], [-hw + 2 * V, -hh + 2 * V], [-hw + 2 * V, -hh + 3 * V], [-hw + V, -hh + 3 * V], [-hw + V, hh]]; return new ExtrudeGeometry(new Shape(p.map(([x, y]) => new Vector2(x, y))), { depth: 0.34, bevelEnabled: false }).translate(0, 0, -0.17); })();
  const fillGeo = slab(TUBE_W - 0.02, TUBE_H, V, 2, 0.02), haloGeo = slab(TUBE_W + 4 * V, TUBE_H + 4 * V, V, 2, 0.02);
  const waveGeo = (() => { const p = [new Vector2(-0.52, -2.18), new Vector2(0.52, -2.18)]; for (let i = 0; i < 8; i++) { const x = 0.52 - i * 0.13, y = 1.62 + (i % 4 < 2 ? 0 : 0.105); p.push(new Vector2(x, y), new Vector2(x - 0.13, y)); } return new ExtrudeGeometry(new Shape(p), { depth: 0.01, bevelEnabled: false }); })();
  const dropGeo = merge([...relief(ART.drop.map((r) => `.${r}.`), 0.095, 0, 0.05, '#ffffff', 0.095 * 0.9), ...relief(ART.drop, 0.095, 0, 0.05, '#ffffff', 0, 0.095), ...relief(ART.drop, 0.095, 0, 0.05, '#ffffff', -0.095), ...relief(ART.drop, 0.095, 0, 0.05, '#ffffff', 0, -0.095), ...relief(ART.drop, 0.095, 0.05, 0.05, '#1c86ea'), paint(new BoxGeometry(0.095, 0.19, 0.03).translate(-0.19, -0.14, 0.1), '#ffffff')]);
  const dropM = new MeshBasicMaterial({ vertexColors: true }), rest = new Color('#6a62ad'), inside = new Color('#110e2c'), sea = new Color('#3fa6f0'), amber = new Color('#ffc02e');

  return {
    id: 'arcade', burst: { grain: 'pixel', wide: 1.5, light: 0.45, inner: '#ffffff', tips: ['#ff5fc0', '#5fe8ff', '#ffe45f'] }, skin: true, shells, bead: sun, uniforms: grid,
    light: { key: ['#fff6f0', 2.35], hemi: ['#f3efff', '#8a80c0', 1.85], rim: ['#ffffff', 0], env: 0, bloom: 0.14, flash: 0.22 },
    // the whole picture, bursts included, is read through one coarse grid
    ground: 'uniform vec2 cell;void main(){vec2 i=floor(v*cell);vec3 c=vec3(0.),m=vec3(0.);for(int k=0;k<4;k++){vec2 o=vec2(k==1||k==3?.72:.28,k>1?.72:.28);vec3 q=textureLod(bg,(i+o)/cell,0.).rgb;c+=q*.25;m=max(m,q);}c=mix(c,m,.55);c+=vec3(1.,.45,.2)*aura*.05*smoothstep(wl,0.,v.y);gl_FragColor=vec4(c,1.);}',
    dress: city,
    tube(wet) {
      const group = new Group(), rimM = flat({ color: rest }), fillM = new MeshBasicMaterial({ color: inside }), haloM = new MeshBasicMaterial({ color: '#fff' });
      const rim = new Mesh(rimGeo, rimM), fill = new Mesh(fillGeo, fillM), halo = new Mesh(haloGeo, haloM); fill.position.z = -0.52; halo.position.z = -0.56; rim.position.z = -0.35; rim.castShadow = rim.receiveShadow = true;
      const waterM = new MeshBasicMaterial({ color: '#2a8cf0', transparent: true, opacity: 0.46, depthWrite: false }), water = new Mesh(waveGeo, waterM), drop = new Mesh(dropGeo, dropM); water.position.z = 0.6; water.renderOrder = 3; drop.position.set(0, 1.78, 0.75); drop.renderOrder = 4; water.visible = drop.visible = wet;
      group.add(halo, fill, rim, water, drop); const tint = new Color();
      return { group, update(f) {
        const pale = f.tint.r > 0.95 && f.tint.g > 0.8 && f.tint.b < 0.95; tint.copy(pale ? amber : f.tint);
        const g = Math.min(1, f.glow * (pale ? 1.9 : 1)), w = f.wet; rimM.color.copy(rest).lerp(sea, w).lerp(tint, g); rimM.emissive.copy(tint).multiplyScalar(g * 0.5).add(sea.clone().multiplyScalar(0.2 * w * (1 - g)));
        halo.visible = g > 0.02; haloM.color.copy(tint).multiplyScalar(pale ? 0.35 : 0.55 * g); fillM.color.copy(inside).lerp(tint, g * 0.2);
        water.visible = drop.visible = w > 0.001; waterM.opacity = 0.46 * w; drop.scale.setScalar(Math.max(0.001, w * 0.8)); drop.position.y = 2.02 + (Math.sin(f.time * 3 + f.index) > 0 ? 0.05 : 0);
      } };
    },
    rack(c) {
      const { s, cx, top, rowH, gap } = c, rows = c.perRow.length, h = rows * rowH + (rows - 1) * gap, W = Math.min(c.vw - 6, c.wide + 0.6 * s) / s, y0 = top - 0.42 * s, y1 = top + h + 0.42 * s, q = 0.13, end = c.vh + 0.8 * s;
      const put = (w: number, a: number, b: number, n: number, d: number, m: MeshStandardMaterial, z: number, x = cx) => c.add(slab(w, (b - a) / s, q, n, d), m, x, (a + b) / 2, z);
      const roof = y0 - 1.18 * s;
      put(W, roof + 0.5 * s, end, 3, 0.4, side, -1.2); put(W - 2 * q, roof + 0.5 * s, end, 2, 0.3, white, -1.0);
      put(W - 0.3, y0 - 0.04 * s, y1 + 0.02 * s, 3, 0.2, bezel, -0.86); put(W - 0.3 - 2 * q, y0 + 0.09 * s, y1 - 0.11 * s, 2, 0.1, screen, -0.76);
      // lit sign with the fuse in front
      put(W + 0.02, roof - 0.04 * s, roof + 1.0 * s, 2, 0.5, pinkDark, -0.95); put(W - 2 * q, roof + 0.07 * s, roof + 0.84 * s, 2, 0.4, pink, -0.8);
      for (const e of [-1, 1]) c.add(merge(relief(['.#.', '###', '.#.'], 0.12, 0, 0.12, '#ffffff')), sun, cx + e * (W / 2 - 0.52) * s, roof + 0.46 * s, -0.55);
      // three stripes on the control panel
      [teal, sun, pink].forEach((m, i) => c.add(new BoxGeometry(W - 2 * q, 0.13, 0.12), m, cx, y1 + (0.24 + i * 0.13) * s, -0.8));
      return { rope: { x0: cx - (W / 2 - 0.8) * s, x1: cx + (W / 2 - 0.8) * s, y: roof + 0.36 * s } };
    },
  };
}
