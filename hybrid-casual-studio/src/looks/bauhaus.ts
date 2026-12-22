/** Berlin as a Bauhaus poster: circles, squares, triangles, three colours and black on warm white, everything on one grid. */
import { Color, Group, Mesh, MeshBasicMaterial, PlaneGeometry, ShaderMaterial, Shape } from 'three';
import { makeRng } from '../core/rng';
import { cityAt } from '../game/city';
import { PAINTS } from '../game/textures';
import { merge, paint } from '../gfx/trace';
import { dropGeo, flatInk, flatShape, hang, hideCity, layer, mark, polygon, sheet, soak, solid, type Ctx } from './flat';
import type { Look } from './look';
import './bauhaus.css';

const CUT = 0.66, BLACK = '#17171c', WARM = '#efe5cf', RED = '#d8392b', YEL = '#efb01e', BLU = '#2350b0';
export function bauhausLook(): Look {
  // ---------- shells: two-tone discs ----------
  const FACE = ['#f23a3c', '#ffc20f', '#17b368', '#1fb0f5', '#8750ee', '#ff62b8', '#ff7a10', '#ffffff', '#3563ff'], DARK = ['#bd1a2b', '#e09200', '#0b8a4f', '#0c84cb', '#6430c4', '#da3b95', '#d65400', '#c9cfdf', '#1c40cf'];
  const disc = (r: number, a0 = 0, a1 = Math.PI * 2) => { const s = new Shape(); s.absarc(0, 0, r, a0, a1, false); return s; };
  const coin = (face: string, dark: string, edge: string, extra: ReturnType<typeof mark>) => merge([paint(solid(disc(0.465), 0.4, 0, 40), edge), paint(solid(disc(0.44), 0.05, 0, 40).translate(0, 0, 0.22), face), paint(solid(disc(0.44, -Math.PI * 0.75, Math.PI * 0.25), 0.02, 0, 30).translate(0, 0, 0.255), dark), ...extra]);
  const shells = {
    colors: PAINTS.map((p, i) => coin(FACE[i], DARK[i], p.symbol === 'ring' ? '#8b93a8' : DARK[i], p.symbol === 'ring' ? mark('ring', 0.25, 0.29, 0.03, BLACK) : mark(p.symbol, p.symbol === 'square' ? 0.25 : 0.265, 0.29, 0.03, '#ffffff', 0, p.symbol === 'triangle' ? -0.03 : 0))),
    hidden: coin('#565866', '#434552', '#8d8f9c', mark('q', 0.24, 0.3, 0.08, '#ffd75a', 0, 0.03)), mat: flatInk(), hot: new MeshBasicMaterial({ color: new Color('#fff0c4').multiplyScalar(1.4) }),
  };
  const black = new MeshBasicMaterial({ color: BLACK }), red = new MeshBasicMaterial({ color: RED }), yellow = new MeshBasicMaterial({ color: YEL }), blue = new MeshBasicMaterial({ color: BLU }), warm = new MeshBasicMaterial({ color: '#f4ead3' }), tone = new MeshBasicMaterial({ color: '#e4d8bd' }), tone2 = new MeshBasicMaterial({ color: '#d9ccae' });
  const slotGeo = new PlaneGeometry(1.8, 5.2), dropG = merge(dropGeo('#ffffff', '#2f9be8', '#ffffff'));
  const slot = () => new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { g: { value: 0 }, tint: { value: new Color() }, t: { value: 0 } }, vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 p;uniform float g,t;uniform vec3 tint;void main(){vec2 q=vec2(p.x,p.y-clamp(p.y,-1.62,1.70));float d=length(q)-.605,w=fwidth(d)*.8;vec3 k=vec3(.0085,.0085,.0115);
float o=.055+.125*g;vec4 c=vec4(tint,smoothstep(w,-w,d-o)*smoothstep(0.,.08,g));vec3 f=mix(k,tint,g*.30);float m=step(p.x,0.)*.35;f+=vec3(.010,.010,.013)*m;c=mix(c,vec4(f,1.),smoothstep(w,-w,d));c=mix(c,vec4(k,1.),smoothstep(w,-w,abs(d-.02)-.028)*g);if(c.a<.01)discard;gl_FragColor=c;}` });

  return {
    id: 'bauhaus', burst: { shape: 'bar', many: 0.85, wide: 1.5, light: 0, inner: '#f1e6cf', tips: ['#e23b2e', '#f2b41f', '#2a62d0'] }, skin: true, shells, bead: red,
    light: { key: ['#fff6ea', 2.2], hemi: ['#ffffff', '#cfcfe0', 1.4], rim: ['#ffffff', 0], env: 0.2, bloom: 0.14, flash: 0.15 },
    ground: 'void main(){vec3 c=texture2D(bg,v).rgb;c+=boom*.015;gl_FragColor=vec4(c,1.);}',
    dress(back, q) {
      hideCity(back); const s = sheet(q, CUT), { c, W, H, k, R } = s, rng = makeRng(q.index * 53 + 11), base = q.vh * 0.366 * R, u = W / Math.max(10, Math.round(W / (39 * k)));
      // night: one flat ink blue, a big moon and a few exact arcs
      c.fillStyle = '#171d3d'; c.fillRect(0, 0, W, H); const mx = u * 7.5, my = base - u * 3.9;
      for (const [r, col] of [[5.2, '#1c234a'], [3.9, '#212a57'], [2.7, '#283266']] as const) { c.fillStyle = col; c.beginPath(); c.arc(mx, my, u * r, 0, 7); c.fill(); }
      c.fillStyle = '#e9dfca'; c.beginPath(); c.arc(mx, my, u * 1.02, 0, 7); c.fill(); c.fillStyle = '#cbbf9f'; c.beginPath(); c.arc(mx, my, u * 1.02, -Math.PI / 4, Math.PI * 0.75); c.fill();
      c.strokeStyle = '#3a4580'; c.lineWidth = 1.4 * k; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-10, base - u * (2.2 + i * 0.28)); c.lineTo(u * 4.2, base - u * (6.4 + i * 0.28)); c.stroke(); }
      c.fillStyle = '#8c96c8'; for (let i = 0; i < 11; i++) { const x = (Math.floor(rng() * 10) + 0.5) * u, y = (Math.floor(rng() * 5) + 0.5) * u; if (Math.hypot(x - mx, y - my) < u * 2.2) continue; c.beginPath(); c.arc(x, y, 1.5 * k, 0, 7); c.fill(); }
      hang(back, s, CUT, -9, 0.55);

      // town made of grid blocks, each block one simple figure
      const f = sheet(q, CUT), z = f.c, P = ['#c33a2e', '#d9a021', '#2a4fa3', '#e0d5bd', '#3a3d55', '#101118', '#3a3d55', '#2a4fa3'];
      const cell = (x: number, y: number) => {
        const a = P[Math.floor(rng() * P.length)]; let b = P[Math.floor(rng() * P.length)]; if (a === b) b = a === '#101118' ? '#e0d5bd' : '#101118'; z.fillStyle = a; z.fillRect(x, y, u + 0.6, u + 0.6); z.fillStyle = b; z.beginPath(); const t = Math.floor(rng() * 7), n = Math.floor(rng() * 4), cx = x + (n % 2 ? u : 0), cy = y + (n > 1 ? u : 0);
        if (t === 0) { z.moveTo(cx, cy); z.arc(cx, cy, u, [0, Math.PI / 2, -Math.PI / 2, Math.PI][n], [Math.PI / 2, Math.PI, 0, Math.PI * 1.5][n]); } else if (t === 1) z.arc(x + u / 2, y + u / 2, u * 0.3, 0, 7); else if (t === 2) { z.moveTo(x, y + u); z.lineTo(x + u, y + u); z.lineTo(n % 2 ? x : x + u, y); } else if (t === 3) z.arc(x + u / 2, y + u, u / 2, Math.PI, 0); else if (t === 4) for (let i = 0; i < 3; i++) z.rect(x, y + u * (0.08 + i * 0.33), u, u * 0.17);
        else { z.fill(); for (let i = 0; i < 4; i++) { z.fillStyle = rng() < 0.35 + q.lit * 0.5 ? '#ffd873' : 'rgba(10,10,20,.38)'; z.fillRect(x + u * (0.17 + (i % 2) * 0.4), y + u * (0.17 + (i >> 1) * 0.4), u * 0.25, u * 0.25); } return; } z.fill();
      };
      const cols = Math.round(W / u), hts = Array.from({ length: cols }, (_, i) => { const d = Math.abs(i - (cols - 1) / 2); return d < 2.6 ? 0 : 1 + Math.floor(rng() * 2.3); }); hts.forEach((n, i) => { for (let j = 0; j < n; j++) cell(i * u, base - (j + 1) * u); if (n && rng() < 0.4) { z.fillStyle = P[Math.floor(rng() * 4)]; z.beginPath(); if (rng() < 0.5) z.arc((i + 0.5) * u, base - n * u + 1, u / 2, Math.PI, 0); else { z.moveTo(i * u, base - n * u + 1); z.lineTo((i + 1) * u, base - n * u + 1); z.lineTo((i + 0.5) * u, base - (n + 0.7) * u); } z.fill(); } });
      const S = 1.28 * k, X = W / 2 - 22 * k, city = cityAt(q.index);
      layer(f, (a) => { a.translate(X, base + k); a.scale(S, S); a.fillStyle = a.strokeStyle = WARM; city.landmark(a, WARM); }, BLACK, 1.6 * k, (a) => { a.fillStyle = RED; a.fillRect(X - 14 * S, base - 80 * S, 28 * S, 12 * S); a.fillStyle = YEL; a.fillRect(X + 30 * S, base - 41 * S, 66 * S, 9.4 * S); a.fillStyle = 'rgba(23,23,28,.24)'; a.fillRect(X, base - 130 * S, 14 * S, 130 * S); });
      // floor: black line, then a big quiet composition for the menu
      z.fillStyle = BLACK; z.fillRect(0, base, W, H); z.fillStyle = '#e0d5bd'; z.fillRect(0, base, W, 4 * k); const y1 = base + 4 * k + u * 0.6, fig = (col: string, d: (a: Ctx) => void) => { z.fillStyle = col; z.beginPath(); d(z); z.fill(); };
      z.fillStyle = '#1e2030'; for (let i = 0; i <= cols; i++) z.fillRect(i * u - 0.5 * k, base + 4 * k, k, H); for (let y = base + 4 * k; y < H; y += u) z.fillRect(0, y, W, k);
      const yy = base + 4 * k; fig(RED, (a) => a.arc(u * 2, yy + u * 2, u, 0, 7)); fig('#e0d5bd', (a) => a.arc(u * 2, yy + u * 2, u, Math.PI * 0.75, Math.PI * 1.75)); fig(BLU, (a) => a.rect(u * 4, yy + u, u * 2, u * 2)); fig(YEL, (a) => { a.moveTo(u * 4, yy + u * 3); a.arc(u * 4, yy + u * 3, u * 2, -Math.PI / 2, 0); }); fig(YEL, (a) => { a.moveTo(u * 7, yy + u * 3); a.lineTo(u * 9, yy + u * 3); a.lineTo(u * 8, yy + u); }); fig(RED, (a) => { a.moveTo(u * 8, yy + u * 3); a.lineTo(u * 9, yy + u * 3); a.lineTo(u * 8, yy + u); }); void y1;
      { const u = z.createLinearGradient(0, H * 0.8, 0, H - 3); u.addColorStop(0, 'rgba(23,23,28,0)'); u.addColorStop(1, 'rgb(23,23,28)'); z.fillStyle = u; z.fillRect(0, H * 0.8, W, H); } hang(back, f, CUT, 6, 0.25);
    },
    tube(wet) {
      const group = new Group(), m = slot(), body = new Mesh(slotGeo, m); body.position.z = -0.5; body.renderOrder = -1; group.add(body);
      const water = wet ? soak({ col: '#2a96f0', line: '#ffffff', waves: true, half: 0.52, low: -2.13, pill: true, high: 1.66, alpha: 0.55, y: 1.84, drop: dropG, dropMat: shells.mat }) : null; if (water) group.add(water.group);
      const hint = new Color('#ffb400'), ringT = new Color('#8fa3dd');
      return { group, update(f) {
        const pale = f.tint.r > 0.95 && f.tint.g > 0.6 && f.tint.b > 0.15, ring = f.tint.b > 0.95 && f.tint.g > 0.8, u = m.uniforms; u.g.value = Math.min(1.35, f.glow * (pale ? 1.7 : 1)); (u.tint.value as Color).copy(ring ? ringT : pale ? hint : f.tint); u.t.value = f.time; water?.set(f.wet, f.time, f.index);
      } };
    },
    rack(c) {
      const { s, cx, top, rowH, gap } = c, rows = c.perRow.length, h = rows * rowH + (rows - 1) * gap, w = Math.min(c.vw - 16, c.wide + 0.5 * s), W = w / s, y0 = top - 1.02 * s, y1 = top + h + 0.36 * s, cy = (y0 + y1) / 2, a = W / 2, b = (y1 - y0) / s / 2, r = 1.15;
      // sheet with one quarter-circle corner, black bar on top for the fuse
      const sheetShape = (e: number) => { const q = new Shape(); q.moveTo(-a - e, b + e); q.lineTo(a + e, b + e); q.lineTo(a + e, -b - e + r); q.absarc(a + e - r, -b - e + r, r, 0, -Math.PI / 2, true); q.lineTo(-a - e, -b - e); q.closePath(); return flatShape(q, 24); };
      const circle = (rad: number, m: MeshBasicMaterial, x: number, y: number, z: number, a0 = 0, a1 = Math.PI * 2) => c.add(flatShape(disc(rad, a0, a1), 40), m, x, y, z);
      circle(1.05, red, cx - w / 2 + 0.75 * s, y0 - 0.02 * s, -1.2); circle(1.05, yellow, cx - w / 2 + 0.75 * s, y0 - 0.02 * s, -1.18, Math.PI / 4, Math.PI * 1.25);
      c.add(flatShape(polygon([-0.95, 0, 0.95, 0, 0, 1.05])), blue, cx + w / 2 - 1.25 * s, y0 + 0.02 * s, -1.2);
      c.add(sheetShape(0.09), black, cx, cy, -1.02); c.add(sheetShape(0), warm, cx, cy, -1);
      // quiet figures printed tone in tone where the rows leave room
      circle(2.1, tone, cx - w / 2 + 0.02 * s, y1 - 0.02 * s, -0.98, 0, Math.PI / 2); circle(1.2, tone2, cx - w / 2 + 0.02 * s, y1 - 0.02 * s, -0.97, 0, Math.PI / 2);
      if (rows > 1) { const y = top + rowH + gap / 2; c.add(new PlaneGeometry(W, 0.05), tone2, cx, y, -0.96); c.add(flatShape(polygon([-1.7, 0, 0, 0, 0, -2.4])), tone, cx + w / 2, y, -0.98); }
      const bar = 0.62; c.add(new PlaneGeometry(W + 0.18, bar), black, cx, y0 + (bar / 2 - 0.09) * s, -0.94); for (const [q, m] of [[-1, yellow], [1, red]] as const) c.add(new PlaneGeometry(bar, bar), m, cx + q * (w / 2 + (0.09 - bar / 2) * s), y0 + (bar / 2 - 0.09) * s, -0.92);
      const rx = w / 2 - 0.22 * s, y = y0 + 0.08 * s; for (const q of [-1, 1]) circle(0.17, black, cx + q * rx, y + 0.13 * s, -0.4);
      return { rope: { x0: cx - rx, x1: cx + rx, y: y + 0.02 * s } };
    },
  };
}
