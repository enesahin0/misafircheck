/** Look "Kâğıt Gece": a cut-paper night in a shadow box, and a light cream card with paper pockets in front of it. */
import { BufferGeometry, CanvasTexture, Color, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace, ShaderMaterial, Shape, SphereGeometry, type MeshStandardMaterialParameters, type Texture } from 'three';
import { makeRng } from '../core/rng';
import { cityAt } from '../game/city';
import { PAINTS, symbolPath } from '../game/textures';
import type { Backdrop } from '../gfx/backdrop';
import { FLASH, NOISE } from '../gfx/glsl';
import { Trace, merge, paint, ringSolid } from '../gfx/trace';
import type { CityInfo, Look } from './look';
import { slotFill, slotRim } from './parts';
import './paper.css';

export function paper(): Look {
/** Matt card with a little fibre in it. No reflections at all. */
function card(o: MeshStandardMaterialParameters, fibre = 0.05, freq = 9): MeshStandardMaterial {
  const m = new MeshStandardMaterial({ roughness: 1, metalness: 0, envMapIntensity: 0, ...o });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPap;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPap=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vPap;${NOISE}`).replace('#include <color_fragment>', `#include <color_fragment>\ndiffuseColor.rgb*=${(1 - fibre).toFixed(3)}+${(fibre * 2).toFixed(3)}*fbm((vPap.xy+vPap.z)*vec2(${(freq * 0.6).toFixed(2)},${freq.toFixed(2)}));`);
  };
  m.customProgramCacheKey = () => `paper${fibre}|${freq}`;
  return m;
}
function plate(w: number, h: number, r: number, depth: number, bevel = 0.015): BufferGeometry {
  const s = new Shape(), a = w / 2, b = h / 2;
  s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b);
  const g = new ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 2, curveSegments: 10 }); g.translate(0, 0, -depth / 2); return g;
}

// ---------- shells: thick board-game tiles ----------
const FACE = ['#f5404f', '#ffc21a', '#25bd6c', '#22b0f0', '#8a54f2', '#ff64bb', '#ff7a14', '#ffffff', '#2f57f5'];
const EDGE = ['#a5182e', '#b87400', '#0b7a48', '#0a6aa6', '#4f23b0', '#b52d7e', '#a94400', '#4a5b91', '#152a9a'];
function tile(face: string, edge: string, extra: BufferGeometry[]): BufferGeometry {
  return merge([paint(plate(0.92, 0.88, 0.24, 0.5, 0.04).translate(0, -0.015, 0), edge), paint(plate(0.86, 0.8, 0.21, 0.08, 0.02).translate(0, 0.022, 0.29), face), ...extra]);
}
const symbol = (kind: string, r: number, z: number, d: number, col: string) => {
  if (kind === 'ring') return [paint(ringSolid(r * 0.92, r * 0.42, d, 0.008).translate(0, 0.022, z), col)];
  const t = new Trace(); symbolPath(t as unknown as CanvasRenderingContext2D, kind, r); t.fill(); return t.solids(() => d, 0.008).map((q) => paint(q.g.translate(0, 0.022, z), col));
};
const mark = () => { const t = new Trace(); t.strokeStyle = 'x'; t.lineWidth = 0.1; t.beginPath(); t.moveTo(-0.14, -0.13); t.bezierCurveTo(-0.12, -0.3, 0.17, -0.3, 0.16, -0.1); t.bezierCurveTo(0.15, 0.02, 0, 0, 0, 0.12); t.stroke(); return t.solids(() => 0.05).map((q) => paint(q.g.translate(0, 0, 0.35), '#ffd98a')).concat(paint(new SphereGeometry(0.065, 14, 10).translate(0, -0.25, 0.35), '#ffd98a')); };
const shellSet = {
  colors: PAINTS.map((p, i) => tile(FACE[i], EDGE[i], p.symbol === 'ring' ? symbol('ring', 0.29, 0.35, 0.05, '#34457f') : [...symbol(p.symbol, 0.315, 0.335, 0.03, EDGE[i]), ...symbol(p.symbol, 0.27, 0.365, 0.05, '#ffffff')])),
  hidden: tile('#3d4377', '#1f2350', mark()),
  mat: card({ vertexColors: true }, 0.03, 14), hot: new MeshBasicMaterial({ color: new Color('#ffb02e').multiplyScalar(1.55) }),
};

// ---------- the paper night ----------
const mixHex = (a: string, b: string, t: number) => `#${new Color(a).lerpColors(new Color(a), new Color(b), t).getHexString()}`;
let textures: Texture[] = [];
function layerTexture(cv: HTMLCanvasElement): Texture { const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter; textures.push(t); return t; }
/** A painted sheet that fills the screen. It undoes the darkening of the last film pass, and answers bursts with a little light. */
const flashQuad = (map: Texture, back: Backdrop, order: number, answer: number) => {
  const m = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { map: { value: map }, k: { value: answer }, ...back.flash, asp: back.u.asp }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: `${FLASH}varying vec2 v;uniform sampler2D map;uniform float k,asp;void main(){vec4 c=texture2D(map,v);float y=min(c.r,min(c.g,c.b));c.rgb+=(y<.04?sqrt(y/6.25):y+.04)-y;vec3 fl=vec3(0.);for(int i=0;i<4;i++){vec2 d=(v-fp[i].xy)*vec2(asp,1.);fl+=fc[i]*exp(-length(d)*3.6);}fl/=1.+max(fl.r,max(fl.g,fl.b));c.rgb+=(c.rgb*1.6+.05)*fl*k;gl_FragColor=c;}` }));
  m.frustumCulled = false; m.renderOrder = order; return m;
};
function paperNight(back: Backdrop, q: CityInfo): void {
  textures.forEach((t) => t.dispose()); textures = [];
  for (const o of [back.sky, back.far, back.near, back.haze, back.lamps, back.mark]) if (o) o.visible = false;
  const { vw, vh, lit } = q, R = Math.min(2, Math.max(1, 1500 / vh)), W = Math.round(vw * R), H = Math.round(vh * R), card = vh < 260, k = (card ? vh / 235 : Math.min(vw, vh * 0.62) / 390) * R, city = cityAt(q.index), rng = makeRng(q.index * 977 + 5);
  const make = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')!] as const; };
  const lift = (c: CanvasRenderingContext2D, blur: number, dy: number, a: number) => { c.shadowColor = `rgba(8,4,38,${a})`; c.shadowBlur = blur * k; c.shadowOffsetY = dy * k; };
  const flat = (c: CanvasRenderingContext2D) => { c.shadowColor = 'transparent'; };
  const base = H * (card ? 0.82 : 0.374), night = mixHex(city.sky[0], '#151a5e', 0.55), dusk = mixHex(city.sky[1], '#3f2f92', 0.4), warm = mixHex(city.sky[2], '#8a4fa8', 0.42);
  // sky: stacked sheets, each cut along a soft wave and lying on the one behind it
  const [sc, s] = make(); s.fillStyle = night; s.fillRect(0, 0, W, H);
  const mx = W * (0.12 + rng() * 0.03), my = base * 0.5, mr = (card ? 17 : 25) * k;
  [[2.6, 0], [1.75, 0.22]].forEach(([r, t]) => { lift(s, 9, 3, 0.4); s.fillStyle = mixHex(night, dusk, t + 0.25); s.beginPath(); s.arc(mx, my, mr * r, 0, 7); s.fill(); });
  s.fillStyle = '#fff3d2';
  for (let i = 0; i < 20; i++) { const x = rng() * W, y = rng() * base * 0.62, r = (rng() < 0.3 ? 4.2 : 2.4) * k; if (Math.hypot(x - mx, y - my) < mr * 2.9) continue; lift(s, 2, 1.2, 0.5); s.save(); s.translate(x, y); s.rotate(rng()); s.beginPath(); for (let j = 0; j < 8; j++) { const a = (j / 8) * Math.PI * 2, d = j % 2 ? r * 0.36 : r; s.lineTo(Math.cos(a) * d, Math.sin(a) * d); } s.fill(); s.restore(); }
  lift(s, 10, 4, 0.5); s.fillStyle = '#ffeec4'; s.beginPath(); s.arc(mx, my, mr, 0, 7); s.fill(); flat(s); for (const [x, y, d] of [[-0.35, -0.28, 0.2], [0.3, 0.1, 0.27], [-0.18, 0.45, 0.15], [0.32, -0.5, 0.11]]) { s.fillStyle = '#d9bd86'; s.beginPath(); s.arc(mx + x * mr, my + y * mr, d * mr, 0, 7); s.fill(); s.fillStyle = '#f2dba4'; s.beginPath(); s.arc(mx + x * mr + 0.7 * k, my + y * mr + 1.3 * k, d * mr, 0, 7); s.fill(); }
  const wave = (y: number, amp: number, len: number, col: string) => { const o = rng() * 9; lift(s, 13, -4, 0.45); s.fillStyle = col; s.beginPath(); s.moveTo(-20, H); s.lineTo(-20, y); for (let x = -20; x <= W + 20; x += 6) s.lineTo(x, y + Math.sin(x / (len * k) + o) * amp * k + Math.sin(x / (len * 0.43 * k) + o * 2) * amp * 0.35 * k); s.lineTo(W + 20, H); s.fill(); };
  wave(base * 0.655, 11, 62, mixHex(night, dusk, 0.6)); wave(base * 0.757, 9, 48, mixHex(dusk, warm, 0.25)); wave(base * 0.856, 7, 56, mixHex(dusk, warm, 0.72));
  const cloud = (x: number, y: number, z: number, col: string) => { lift(s, 9, 4, 0.42); s.fillStyle = col; s.beginPath(); s.moveTo(x - 40 * z, y); s.arc(x - 27 * z, y - 9 * z, 13 * z, Math.PI * 0.75, Math.PI * 1.6); s.arc(x - 4 * z, y - 17 * z, 18 * z, Math.PI * 1.15, Math.PI * 1.85); s.arc(x + 22 * z, y - 10 * z, 13 * z, Math.PI * 1.35, Math.PI * 0.2); s.lineTo(x + 40 * z, y); s.closePath(); s.fill(); };
  cloud(W * 0.8, base * 0.46, 1.05 * k, mixHex(dusk, '#8d86dc', 0.4)); cloud(W * 0.95, base * 0.62, 0.8 * k, mixHex(dusk, '#a79be4', 0.42)); cloud(W * 0.06, base * 0.735, 0.95 * k, mixHex(dusk, '#a08fdc', 0.38));
  back.extra.add(flashQuad(layerTexture(sc), back, -9, 0.55));

  // city: silhouettes in front of the fireworks, so bursts happen inside the box
  const [cc, c] = make();
  const row = (lo: number, hi: number, col: string, win: number) => {
    const holes: [number, number, number, number][] = []; lift(c, 12, 3, 0.55); c.fillStyle = col; c.beginPath();
    for (let x = -14 * k; x < W + 10;) { const w = (20 + rng() * 22) * k, mid = Math.abs(x + w / 2 - W / 2) < 78 * k, h = (lo + rng() * (hi - lo)) * k * (win && mid ? 0.42 : 1), y = base - h, roof = rng(); c.moveTo(x, base + 60 * k); c.lineTo(x, y); if (roof < 0.22) c.lineTo(x + w / 2, y - 11 * k); else if (roof < 0.36) { c.lineTo(x + w * 0.42, y); c.lineTo(x + w * 0.42, y - 9 * k); c.lineTo(x + w * 0.58, y - 9 * k); c.lineTo(x + w * 0.58, y); } c.lineTo(x + w, y); c.lineTo(x + w, base + 60 * k);
      if (win) for (let yy = y + 8 * k; yy < base - 8 * k; yy += 13 * k) for (let xx = x + 6 * k; xx < x + w - 9 * k; xx += 10.5 * k) if (rng() < 0.12 + lit * 0.34) holes.push([xx, yy, 5 * k, 7 * k]); x += w; }
    c.fill(); flat(c); for (const [x, y, w, h] of holes) { c.fillStyle = 'rgba(8,4,38,.55)'; c.fillRect(x - 0.8 * k, y - 1.4 * k, w + 1.6 * k, h + 1.4 * k); c.fillStyle = rng() < 0.75 ? '#ffd27c' : '#ffb765'; c.fillRect(x, y, w, h); }
  };
  row(48, 100, mixHex(mixHex(dusk, night, 0.35), warm, 0.16), 0); row(24, 62, mixHex(night, '#1c1a58', 0.5), 1);
  c.save(); c.translate(W / 2, base + 2 * k); c.scale(k * 1.12, k * 1.12); lift(c, 13, 3, 0.6); const paperGold = mixHex('#8f7cc9', '#ffd98a', 0.25 + 0.75 * lit); c.fillStyle = c.strokeStyle = paperGold; c.lineJoin = 'round';
  // draw once with shadow per part, then again flat, so parts of one landmark do not shade each other
  city.landmark(c, 'rgba(30,20,80,.75)'); flat(c); c.fillStyle = c.strokeStyle = paperGold; city.landmark(c, '#4b3a86'); c.restore();
  // front sheet: the hill the card stands on
  const o = rng() * 6; lift(c, 16, -4, 0.6); c.fillStyle = '#23245f'; c.beginPath(); c.moveTo(-20, H + 20); c.lineTo(-20, base); for (let x = -20; x <= W + 20; x += 8) c.lineTo(x, base + 4 * k + Math.sin(x / (70 * k) + o) * 6 * k); c.lineTo(W + 20, H + 20); c.fill(); flat(c);
  // quiet garden sheets further down; the card covers them while playing, menus show them, postcards have no room for them
  if (!card) ['#2b2b6e', '#24245f', '#1d1d51'].forEach((col, i) => {
    const y = H * (0.49 + i * 0.125), hill = (x: number) => y + Math.sin(x / ((80 + i * 22) * k) + o * (i + 2)) * 15 * k; lift(c, 14, -3, 0.42); c.fillStyle = col; c.beginPath(); c.moveTo(-20, H + 20); c.lineTo(-20, hill(-20)); for (let x = -20; x <= W + 20; x += 8) c.lineTo(x, hill(x)); c.lineTo(W + 20, H + 20); c.closePath();
    for (let x = (14 + rng() * 30) * k; x < W; x += (34 + rng() * 62) * k) { const z = (0.7 + rng() * 0.6) * k, b = hill(x) + 6 * k; if (rng() < 0.5) { c.moveTo(x + 11 * z, b - 26 * z); c.ellipse(x, b - 26 * z, 11 * z, 17 * z, 0, 0, Math.PI * 2); c.rect(x - 1.6 * z, b - 12 * z, 3.2 * z, 14 * z); } else for (let j = 0; j < 3; j++) { c.moveTo(x, b - (44 - j * 11) * z); c.lineTo(x + (7 + j * 3) * z, b - (25 - j * 11) * z); c.lineTo(x - (7 + j * 3) * z, b - (25 - j * 11) * z); c.closePath(); } }
    c.fill();
  }); flat(c);
  back.extra.add(flashQuad(layerTexture(cc), back, 6, 0.32));
}

// ---------- pockets and card ----------
const cream = card({ color: '#f8e8c8', emissive: '#f3d9ac', emissiveIntensity: 0.17 }, 0.035, 2.4), under = card({ color: '#e7b27a' }, 0.05, 2.4), tape = card({ color: '#7fb3a8' }, 0.06, 5), pinM = card({ color: '#e8574f' }, 0.02);
const rimGeo = slotRim(0.11, 0.3, 0.02), fillGeo = slotFill(1.2, 4.58, 0.4), padGeo = slotFill(1.5, 4.86, 0.54), pinGeo = new SphereGeometry(0.17, 20, 14);
const washGeo = (() => { const s = new Shape(), x = 0.52, y = -2.2, r = 0.32, top = 1.62; s.moveTo(-x, top); s.lineTo(-x, y + r); s.quadraticCurveTo(-x, y, -x + r, y); s.lineTo(x - r, y); s.quadraticCurveTo(x, y, x, y + r); s.lineTo(x, top); for (let i = 0; i < 3; i++) { const a = x - (i * 2 * x) / 3, b = a - (2 * x) / 3; s.quadraticCurveTo((a + b) / 2, top - (i % 2 ? -0.16 : 0.16), b, top); } const g = new ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false, curveSegments: 10 }); return g; })();
const dropShape = (k: number) => { const s = new Shape(); s.moveTo(0, 0.42 * k); s.bezierCurveTo(0.05 * k, 0.25 * k, 0.29 * k, 0.06 * k, 0.29 * k, -0.14 * k); s.bezierCurveTo(0.29 * k, -0.5 * k, -0.29 * k, -0.5 * k, -0.29 * k, -0.14 * k); s.bezierCurveTo(-0.29 * k, 0.06 * k, -0.05 * k, 0.25 * k, 0, 0.42 * k); return s; };
const dropGeo = merge([paint(new ExtrudeGeometry(dropShape(1.28), { depth: 0.06, bevelEnabled: false, curveSegments: 14 }), '#ffffff'), paint(new ExtrudeGeometry(dropShape(1), { depth: 0.06, bevelEnabled: false, curveSegments: 14 }).translate(0, 0, 0.06), '#1f86e0')]);
const paperM = card({ vertexColors: true }, 0.03);
const rest = new Color('#ffffff'), inner = new Color('#a9aed2'), wetRim = new Color('#5fb0ea'), gold = new Color('#ff9d00'), ink = new Color('#5f74b8');

return {
  id: 'paper', burst: { shape: 'leaf', many: 0.9, wide: 1.25, light: 0, line: 0.5, ink: '#fff8ea', inner: '#ffe7b0', tips: ['#fff8ea', '#ffd98a', '#c9b8ff'] }, shells: shellSet, bead: pinM,
  light: { key: ['#fff6ea', 2.2], hemi: ['#ffffff', '#d8cdea', 1.4], rim: ['#ffffff', 0], env: 0, bloom: 0.16, flash: 0.22 },
  ground: 'void main(){vec3 c=texture2D(bg,v).rgb;c+=vec3(1.,.55,.2)*aura*.05*smoothstep(wl,0.,v.y);gl_FragColor=vec4(c,1.);}',
  dress: paperNight,
  tube(wet) {
    const group = new Group(), rimM = card({ color: rest }, 0.02), fillM = card({ color: inner }, 0.05, 6), padM = card({ color: '#fbefd6', emissive: '#f3d9ac', emissiveIntensity: 0.1 }, 0.02);
    const pad = new Mesh(padGeo, padM), fill = new Mesh(fillGeo, fillM), rim = new Mesh(rimGeo, rimM); pad.position.z = -0.6; fill.position.z = -0.56; rim.position.z = -0.42; pad.receiveShadow = fill.receiveShadow = rim.receiveShadow = rim.castShadow = true;
    const washM = new MeshBasicMaterial({ color: '#2b8be6', transparent: true, opacity: 0.5, depthWrite: false }), wash = new Mesh(washGeo, washM), drop = new Mesh(dropGeo, paperM); wash.position.z = 0.48; wash.renderOrder = 3; drop.position.set(0.02, 0.1, 0.56); drop.renderOrder = 4; drop.castShadow = true;
    group.add(pad, fill, rim, wash, drop); const tint = new Color();
    return { group, update(f) {
      // the pale hint colour and the white shell would vanish on cream, so they get a stronger paper colour
      const pale = f.tint.r > 0.95 && f.tint.g > 0.8, white = f.tint.b > 0.95 && f.tint.g > 0.8; tint.copy(pale ? gold : white ? ink : f.tint);
      const g = Math.min(1, f.glow * (pale ? 1.7 : 1)), w = f.wet;
      rimM.color.copy(rest).lerp(wetRim, w).lerp(tint, g); rimM.emissive.copy(rest).multiplyScalar(0.2 * (1 - g) * (1 - w)).add(tint.clone().multiplyScalar(g * 0.4 + Math.max(0, f.glow - 1) * 0.9));
      pad.visible = g > 0.01; padM.color.set('#fbefd6').lerp(tint, g * (pale ? 0.35 : 0.5)); fillM.color.copy(inner).lerp(tint, g * 0.22);
      wash.visible = drop.visible = w > 0.001; washM.opacity = 0.5 * w; drop.scale.setScalar(Math.max(0.001, w)); drop.rotation.z = Math.sin(f.time * 2 + f.index) * 0.06;
    } };
  },
  rack(c) {
    const { s, cx, top, rowH, gap } = c, rows = c.perRow.length, h = rows * rowH + (rows - 1) * gap, w = Math.min(c.vw - 14, c.wide + 0.62 * s), y0 = top - 1.08 * s, y1 = top + h + 0.4 * s, cy = (y0 + y1) / 2;
    c.add(plate(w / s + 0.1, (y1 - y0) / s + 0.06, 0.34, 0.1), under, cx, cy + 0.06 * s, -0.98).rotation.z = 0.008;
    c.add(plate(w / s, (y1 - y0) / s, 0.34, 0.1), cream, cx, cy, -0.76);
    for (const q of [-1, 1]) { const t = c.add(plate(1.5, 0.42, 0.02, 0.03, 0), tape, cx + q * (w / 2 - 0.42 * s), y0 + 0.08 * s, -0.66); t.rotation.z = -q * 0.62; }
    const rx = w / 2 - 0.95 * s, ry = y0 + 0.36 * s;
    for (const q of [-1, 1]) c.add(pinGeo, pinM, cx + q * rx, ry, -0.42).userData.own = false;
    return { rope: { x0: cx - rx, x1: cx + rx, y: ry } };
  },
};
}
