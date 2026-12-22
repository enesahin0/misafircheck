/** London: a red cast-iron telephone box in a foggy blue evening. One painted door, deep blue windows, cream trim, a small gold crown. */
import { Color, CylinderGeometry, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, Path, PlaneGeometry, Shape, SphereGeometry, type MeshStandardMaterialParameters } from 'three';
import { makeRng } from '../core/rng';
import { PAINTS } from '../game/textures';
import { merge, paint } from '../gfx/trace';
import { dropGeo, flatInk, hang, hideCity, mark, plate, polygon, round, sheet, soak, solid, type Ctx } from './flat';
import type { Look } from './look';
import './booth.css';

const CUT = 0.66;
export function boothLook(): Look {
  const enamel = (o: MeshStandardMaterialParameters) => new MeshStandardMaterial({ roughness: 0.62, metalness: 0, envMapIntensity: 0.3, ...o });
  // ---------- shells: enamel pins with a cream edge ----------
  const FACE = ['#f03246', '#ffbe14', '#1fb565', '#22a9f2', '#8450ea', '#fb5cb4', '#fb7613', '#f4f6ff', '#2c58f2'], DARK = ['#a3122c', '#b87400', '#0a7a46', '#0c6cab', '#4d23ad', '#b32c7c', '#a84400', '#4c5d90', '#142b9c'];
  const pin = (face: string, edge: string, extra: ReturnType<typeof mark>) => merge([paint(plate(0.94, 0.9, 0.3, 0.52, 0.07), edge), paint(plate(0.82, 0.78, 0.25, 0.16, 0.055).translate(0, 0, 0.27), face), ...extra]);
  const shells = {
    colors: PAINTS.map((p, i) => pin(FACE[i], p.symbol === 'ring' ? '#8b9ac4' : '#f6e7c4', p.symbol === 'ring' ? mark('ring', 0.27, 0.42, 0.04, '#22346c') : [...mark(p.symbol, 0.305, 0.405, 0.02, DARK[i]), ...mark(p.symbol, 0.255, 0.425, 0.04, '#ffffff')])),
    hidden: pin('#39477e', '#7c89b8', mark('q', 0.26, 0.42, 0.1, '#ffd070', 0, 0.03)), mat: enamel({ vertexColors: true, color: '#e2e2e2', roughness: 0.5, envMapIntensity: 0.3 }), hot: new MeshBasicMaterial({ color: new Color('#ffe2a0').multiplyScalar(1.7) }),
  };
  shells.mat.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*.10;'); };

  const red = enamel({ color: '#a61a26' }), deepRed = enamel({ color: '#7a111c' }), cream = enamel({ color: '#f1e0ba' }), gold = enamel({ color: '#eab04a', roughness: 0.45, metalness: 0.35, envMapIntensity: 0.7 }), iron = enamel({ color: '#1b2036' }), night = new MeshBasicMaterial({ color: '#101a3a' });
  // ---------- windows ----------
  const OW = 1.36, OH = 4.76, frame = (w: number, h: number, t: number, r: number, d: number, bevel: number) => { const s = round(w, h, r), o = new Path(), a = w / 2 - t, b = h / 2 - t; o.moveTo(-a, -b); o.lineTo(-a, b); o.lineTo(a, b); o.lineTo(a, -b); o.closePath(); s.holes.push(o); return solid(s, d, bevel); };
  const outer = frame(OW, OH, 0.1, 0.08, 0.34, 0.035), inner = frame(OW - 0.17, OH - 0.17, 0.05, 0.04, 0.2, 0.015), well = new PlaneGeometry(OW - 0.1, OH - 0.1), halo = plate(OW + 0.34, OH + 0.34, 0.2, 0.02), bars = merge([-1.12, 0, 1.12].map((y) => paint(new PlaneGeometry(1.1, 0.035).translate(0, y, 0), '#ffffff')).concat([paint(new PlaneGeometry(0.035, 4.5), '#ffffff')])), dropG = merge(dropGeo('#ffffff', '#2f9be8', '#dff3ff'));
  const flat = flatInk(), goldTint = new Color('#ffc21a'), steel = new Color('#a9bdf5');

  return {
    id: 'booth', skin: true, shells, bead: gold,
    light: { key: ['#fff1de', 2.2], hemi: ['#cfdcff', '#7a4a52', 1.25], rim: ['#9db8ff', 0.5], env: 0.7, bloom: 0.16, flash: 0.22 },
    ground: 'void main(){vec3 c=texture2D(bg,v).rgb;c+=boom*.03*smoothstep(0.,wl,v.y);gl_FragColor=vec4(c,1.);}',
    dress(back, q) {
      hideCity(back); const s = sheet(q, CUT), { c, W, H, k, R } = s, rng = makeRng(q.index * 71 + 3), base = q.vh * 0.352 * R;
      const g = c.createLinearGradient(0, 0, 0, base); g.addColorStop(0, '#0a1433'); g.addColorStop(0.45, '#1b315f'); g.addColorStop(0.8, '#47648f'); g.addColorStop(1, '#8b99ab'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      const soft = (z: Ctx, x: number, y: number, rx: number, ry: number, col: string, a: number) => { z.save(); z.translate(x, y); z.scale(rx, ry); const f = z.createRadialGradient(0, 0, 0, 0, 0, 1); f.addColorStop(0, col); f.addColorStop(0.45, col + '88'); f.addColorStop(1, col + '00'); z.globalAlpha = a; z.fillStyle = f; z.fillRect(-1, -1, 2, 2); z.restore(); };
      const mx = W * 0.84, my = base * 0.45; soft(c, mx, my, 92 * k, 92 * k, '#cfdcff', 0.4); c.fillStyle = '#eef0ea'; c.beginPath(); c.arc(mx, my, 17 * k, 0, 7); c.fill();
      for (let i = 0; i < 9; i++) soft(c, rng() * W, base * (0.45 + rng() * 0.45), (90 + rng() * 90) * k, (9 + rng() * 12) * k, '#a9bcd6', 0.24);
      hang(back, s, CUT, -9, 0.5);

      const f = sheet(q, CUT), z = f.c;
      for (const [y, a, l, o, col] of [[30, 11, 70, 0.4, '#4c648c'], [13, 8, 50, 2.6, '#25365f']] as [number, number, number, number, string][]) { z.fillStyle = col; z.beginPath(); z.moveTo(-9, H); for (let x = -9; x <= W + 9; x += 4) z.lineTo(x, base - (y + a * Math.sin(x / (l * k) + o)) * k); z.lineTo(W + 9, H); z.fill(); for (let i = 0; i < 6; i++) soft(z, W * (i / 5), base - (y - 12) * k, 84 * k, 17 * k, '#a9bcd6', 0.36); }
      // pavement and cobbles; the box stands on them, the menu shows them
      const y0 = base + 8 * k; z.fillStyle = '#3b4c74'; z.fillRect(0, y0, W, 7 * k); z.fillStyle = '#17213f'; z.fillRect(0, y0 + 7 * k, W, H);
      for (let y = y0 + 9 * k, j = 0; y < H; j++) { const h = (7 + j * 0.8) * k, w = h * 1.85; for (let x = -w * (j % 2 ? 0.5 : 0); x < W; x += w) { const v = 0.9 + rng() * 0.35; z.fillStyle = `rgb(${34 * v | 0},${47 * v | 0},${84 * v | 0})`; z.beginPath(); z.roundRect(x + 1 * k, y + 1 * k, w - 2 * k, h - 2 * k, h * 0.35); z.fill(); z.fillStyle = `rgba(150,176,226,${0.1 * v})`; z.beginPath(); z.roundRect(x + 3 * k, y + 1.6 * k, w - 6 * k, h * 0.24, h * 0.1); z.fill(); } y += h; }
      soft(z, W * 0.5, y0 + 60 * k, 210 * k, 46 * k, '#ffbf6a', 0.16);
      // a double-decker rolls past on the menu
      z.save(); z.translate(W * 0.5, y0 + 152 * k); z.scale(k * 0.96, k * 0.96); soft(z, 0, 6, 86, 12, '#060b1c', 0.75); z.fillStyle = '#c3202d'; z.beginPath(); z.roundRect(-70, -84, 140, 84, 10); z.fill(); z.fillStyle = '#8d1420'; z.fillRect(-70, -13, 140, 9); z.fillStyle = '#f1e0ba'; z.fillRect(-70, -44, 140, 4); z.fillRect(-64, -86, 128, 3.5);
      z.fillStyle = '#ffdf9d'; for (let i = 0; i < 6; i++) { z.beginPath(); z.roundRect(-64 + i * 21.6, -77, 18, 22, 3); z.fill(); if (i < 5) { z.beginPath(); z.roundRect(-64 + i * 21.6, -38, 18, 19, 3); z.fill(); } } z.fillStyle = '#22315c'; z.fillRect(45, -38, 17, 31); z.fillStyle = '#10162c'; for (const x of [-42, 32]) { z.beginPath(); z.arc(x, 0, 11.5, 0, 7); z.fill(); } z.fillStyle = '#d5dbe8'; for (const x of [-42, 32]) { z.beginPath(); z.arc(x, 0, 5, 0, 7); z.fill(); } z.restore();
      // gas lamps
      for (const x of [W * 0.085, W * 0.915]) {
        const top = base - 58 * k; soft(z, x, top, 62 * k, 62 * k, '#ffc36b', 0.6); z.fillStyle = '#0f1630'; z.fillRect(x - 1.8 * k, top + 8 * k, 3.6 * k, 78 * k); z.fillRect(x - 9 * k, top + 21 * k, 18 * k, 2.2 * k); z.fillRect(x - 4 * k, top + 9 * k, 8 * k, 3 * k);
        z.fillStyle = '#ffe3a3'; z.beginPath(); z.moveTo(x - 5 * k, top + 9 * k); z.lineTo(x - 8.5 * k, top - 8 * k); z.lineTo(x + 8.5 * k, top - 8 * k); z.lineTo(x + 5 * k, top + 9 * k); z.fill(); z.fillStyle = '#0f1630'; z.beginPath(); z.moveTo(x - 10.5 * k, top - 8 * k); z.lineTo(x - 4 * k, top - 16 * k); z.lineTo(x + 4 * k, top - 16 * k); z.lineTo(x + 10.5 * k, top - 8 * k); z.fill(); z.beginPath(); z.arc(x, top - 18 * k, 2.4 * k, 0, 7); z.fill(); z.fillRect(x - 0.7 * k, top - 8 * k, 1.4 * k, 17 * k);
      }
      { const u = z.createLinearGradient(0, H * 0.8, 0, H - 3); u.addColorStop(0, 'rgba(20,29,57,0)'); u.addColorStop(1, 'rgb(20,29,57)'); z.fillStyle = u; z.fillRect(0, H * 0.8, W, H); } hang(back, f, CUT, 6, 0.3);
    },
    tube(wet) {
      const group = new Group(), trimM = enamel({ color: '#f1e0ba' }), wellM = new MeshBasicMaterial({ color: '#111b3d' }), barM = new MeshBasicMaterial({ color: '#1b2850' }), haloM = new MeshBasicMaterial({ color: '#fff' }), rimM = red;
      const o = new Mesh(outer, rimM), i = new Mesh(inner, trimM), w = new Mesh(well, wellM), b = new Mesh(bars, barM), h = new Mesh(halo, haloM); o.position.z = -0.36; i.position.z = -0.38; w.position.z = -0.56; b.position.z = -0.55; h.position.z = -0.6; o.castShadow = o.receiveShadow = i.receiveShadow = true; group.add(h, w, b, i, o);
      const water = wet ? soak({ col: '#2a90ea', line: '#d8efff', waves: true, half: 0.52, low: -2.13, high: 1.66, alpha: 0.52, y: 1.86, drop: dropG, dropMat: flat }) : null; if (water) group.add(water.group);
      const rest = new Color('#f1e0ba'), deep = new Color('#111b3d'), bar = new Color('#1b2850'), tint = new Color();
      return { group, update(f) {
        const pale = f.tint.r > 0.95 && f.tint.g > 0.6 && f.tint.b > 0.15, ring = f.tint.b > 0.95 && f.tint.g > 0.8, g = Math.min(1, f.glow * (pale ? 1.7 : 1)); tint.copy(pale ? goldTint : ring ? steel : f.tint);
        trimM.color.copy(rest).lerp(tint, g); trimM.emissive.copy(tint).multiplyScalar(g * 0.7 + Math.max(0, f.glow - 1) * 0.6); wellM.color.copy(deep).lerp(tint, g * 0.3); barM.color.copy(bar).lerp(tint, g * 0.45); h.visible = g > 0.01; haloM.color.copy(tint); h.scale.set(0.9 + 0.1 * g, 0.97 + 0.03 * g, 1); water?.set(f.wet, f.time, f.index);
      } };
    },
    rack(c) {
      const { s, cx, top, rowH, gap } = c, rows = c.perRow.length, h = rows * rowH + (rows - 1) * gap, w = Math.min(c.vw - 10, c.wide + 0.6 * s), W = w / s, a = W / 2, y1 = top + h + 0.36 * s, yT = top - 0.4 * s, B = (y1 - yT) / s;
      const world = (y: number) => yT + y * s, HEAD = 0.72, RISE = 0.62; // the header strip holds the fuse, the arch the crown
      const body = new Shape(); body.moveTo(-a, -B); body.lineTo(a, -B); body.lineTo(a, HEAD); body.lineTo(-a, HEAD); body.closePath();
      c.add(solid(body, 0.3, 0.05), red, cx, yT, -0.86); c.add(plate(W - 0.42, HEAD - 0.1, 0.07, 0.03, 0.01), cream, cx, world(-HEAD / 2 + 0.01), -0.645); c.add(plate(W - 0.52, HEAD - 0.2, 0.05, 0.02), night, cx, world(-HEAD / 2 + 0.01), -0.615);
      const arch = new Shape(); arch.moveTo(-a + 0.12, 0); arch.quadraticCurveTo(0, RISE * 2, a - 0.12, 0); arch.closePath(); c.add(solid(arch, 0.4, 0.06, 24), red, cx, world(-HEAD - 0.12), -0.84); const lip = new Shape(); lip.moveTo(-a + 0.75, 0.1); lip.quadraticCurveTo(0, RISE * 1.72, a - 0.75, 0.1); lip.closePath(); c.add(solid(lip, 0.06, 0.02, 24), deepRed, cx, world(-HEAD - 0.12), -0.6);
      for (const [y, e, t, z] of [[-HEAD - 0.06, 0.1, 0.17, 0.62], [B, 0.14, 0.24, 0.72]] as const) c.add(plate(W + e * 2, t, 0.06, z, 0.04), y > 0 ? iron : cream, cx, world(y), -0.78);
      // crown
      const crown = merge([paint(solid(polygon([-0.27, -0.13, 0.27, -0.13, 0.33, 0.17, 0.15, 0.03, 0, 0.23, -0.15, 0.03, -0.33, 0.17]), 0.1, 0.02), '#fff'), paint(plate(0.6, 0.09, 0.03, 0.14, 0.02).translate(0, -0.17, 0), '#fff'), ...[[-0.33, 0.2], [0, 0.27], [0.33, 0.2]].map(([x, y]) => paint(new SphereGeometry(0.055, 12, 8).translate(x, y, 0.02), '#fff'))]); c.add(crown, gold, cx, world(-HEAD - 0.12 - 0.31), -0.5);
      // fluted posts, rails and rivets
      const rail = (y: number) => { c.add(plate(W - 0.5, 0.05, 0.02, 0.05, 0.01), deepRed, cx, world(y), -0.68); };
      for (const q of [-1, 1]) { c.add(plate(0.05, B - 0.5, 0.02, 0.05, 0.01), deepRed, cx + q * (w / 2 - 0.14 * s), world(B / 2), -0.68); for (const y of [0.05, B - 0.2]) c.add(new CylinderGeometry(0.075, 0.09, 0.06, 14).rotateX(Math.PI / 2), gold, cx + q * (w / 2 - 0.14 * s), world(y), -0.66); }
      for (let r = 1; r < rows; r++) rail((r * (rowH + gap) - gap / 2) / s + 0.4);
      const rx = w / 2 - 0.42 * s, y = world(-HEAD + 0.22), knob = new SphereGeometry(0.16, 18, 12); for (const q of [-1, 1]) c.add(knob.clone(), gold, cx + q * rx, y, -0.46); knob.dispose();
      return { rope: { x0: cx - rx, x1: cx + rx, y } };
    },
  };
}
