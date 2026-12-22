/** Helpers for looks that paint their scenery: matt materials with a pattern, cut-out pictures, painted skies, wooden or beaded slots. */
import { BufferAttribute, BufferGeometry, CanvasTexture, Color, DoubleSide, ExtrudeGeometry, Group, LatheGeometry, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace, Shape, ShaderMaterial, SphereGeometry, Vector2, type IUniform, type MeshStandardMaterialParameters } from 'three';
import { makeRng } from '../core/rng';
import { PAINTS, symbolPath } from '../game/textures';
import type { Backdrop } from '../gfx/backdrop';
import { FLASH, NOISE } from '../gfx/glsl';
import { Trace, merge, paint, ringSolid } from '../gfx/trace';
import type { CityInfo, RackCtx, ShellSet, TubeSkin } from './look';

export type C2 = CanvasRenderingContext2D;
export type Rng = () => number;
let serial = 0;
/** Matt paint. `code` may change diffuseColor.rgb and reads vP (model position, in shells) and the noise helpers. */
export function matt(o: MeshStandardMaterialParameters, code = '', light = 0.1, uniforms: Record<string, IUniform> = {}): MeshStandardMaterial {
  const m = new MeshStandardMaterial({ roughness: 1, metalness: 0, envMapIntensity: 0, ...o }), id = `matt${serial++}`, decl = Object.entries(uniforms).map(([k, u]) => `uniform ${typeof u.value === 'number' ? 'float' : (u.value as Vector2).isVector2 ? 'vec2' : 'vec3'} ${k};`).join('');
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = 'varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;');
    s.fragmentShader = `varying vec3 vP;${decl}\n${NOISE}\n` + s.fragmentShader.replace('#include <alphatest_fragment>', `${code}\n#include <alphatest_fragment>`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*${light.toFixed(3)};`);
  };
  m.customProgramCacheKey = () => id; return m;
}
export const mix = (a: string, b: string, t: number): string => `#${new Color(a).lerp(new Color(b), t).getHexString()}`;

// ---------- cut-out pictures ----------
export interface Cut { g: BufferGeometry; back: BufferGeometry; m: MeshStandardMaterial }
/** A picture w x h shells big, painted once. Origin of the drawing is its middle, y grows downwards, unit = one shell. `back` is the mirrored plane. */
export function cut(w: number, h: number, draw: (c: C2) => void, light = 0.16): Cut {
  const px = Math.min(150, 1000 / Math.max(w, h)), cv = document.createElement('canvas'); cv.width = Math.ceil(w * px); cv.height = Math.ceil(h * px);
  const c = cv.getContext('2d')!; c.scale(px, px); c.translate(w / 2, h / 2); c.lineCap = c.lineJoin = 'round'; draw(c);
  const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; t.anisotropy = 4;
  const g = new PlaneGeometry(w, h), back = new PlaneGeometry(w, h), uv = back.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
  return { g, back, m: matt({ map: t, alphaTest: 0.5, alphaToCoverage: true, side: DoubleSide }, '', light) };
}

// ---------- painted scenery ----------
export type Painter = (c: C2, w: number, h: number, k: number, rng: Rng) => void;
/**
 * Fills the screen with a painting. `draw` works in CSS pixels and is called for a sharp upper part (sky and city) and, for the front layer, a softer
 * lower part that only menus show. Layers with order < 0 lie behind the fireworks. `answer` is how strongly bursts light the paint.
 */
export function painting(back: Backdrop, q: CityInfo, order: number, answer: number, draw: Painter, whole = true): void {
  const { vw, vh } = q, k = Math.min(vw, vh * 0.62) / 390, cutAt = 0.53;
  for (const [y0, y1] of whole ? [[0, cutAt], [cutAt - 0.005, 1]] : [[0, cutAt]]) {
    const hh = (y1 - y0) * vh, R = Math.min(y0 ? 1.1 : 2.5, 1024 / Math.max(vw, hh)), cv = document.createElement('canvas'); cv.width = Math.round(vw * R); cv.height = Math.round(hh * R);
    const c = cv.getContext('2d')!; c.scale(R, R); c.translate(0, -y0 * vh); c.lineCap = c.lineJoin = 'round'; draw(c, vw, vh, k, makeRng(q.index * 977 + 5));
    const map = new CanvasTexture(cv); map.colorSpace = SRGBColorSpace; map.generateMipmaps = false; map.minFilter = map.magFilter;
    const g = new PlaneGeometry(2, 2 * (y1 - y0)); g.translate(0, 1 - y0 - y1, 0);
    // undoes the darkening of the last film pass, and answers bursts with a little light
    const m = new Mesh(g, new ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { map: { value: map }, k: { value: answer }, ...back.flash, asp: back.u.asp }, vertexShader: 'varying vec2 v;varying vec2 p;void main(){v=uv;p=position.xy*.5+.5;gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: `${FLASH}varying vec2 v;varying vec2 p;uniform sampler2D map;uniform float k,asp;void main(){vec4 c=texture2D(map,v);float y=min(c.r,min(c.g,c.b));c.rgb+=(y<.04?sqrt(max(y,0.)/6.25):y+.04)-y;vec3 fl=vec3(0.);for(int i=0;i<4;i++){vec2 d=(p-fp[i].xy)*vec2(asp,1.);fl+=fc[i]*exp(-length(d)*3.6);}fl/=1.+max(fl.r,max(fl.g,fl.b));c.rgb+=(c.rgb*1.6+.05)*fl*k;gl_FragColor=c;}` }));
    m.frustumCulled = false; m.renderOrder = order; back.extra.add(m);
  }
}
export function hideCity(back: Backdrop): void { for (const o of [back.sky, back.far, back.near, back.haze, back.lamps, back.mark]) if (o) o.visible = false; }
export const PICTURE = 'void main(){vec3 c=texture2D(bg,v).rgb;c+=vec3(1.,.55,.2)*aura*.05*smoothstep(wl,0.,v.y);gl_FragColor=vec4(c,1.);}';
export function gradient(c: C2, y0: number, y1: number, stops: [number, string][]): CanvasGradient { const g = c.createLinearGradient(0, y0, 0, y1); stops.forEach(([t, col]) => g.addColorStop(t, col)); return g; }
/** soft dry-brush strokes over an area */
export function strokes(c: C2, rng: Rng, n: number, x0: number, y0: number, x1: number, y1: number, len: number, wid: number, col: string, a: number): void {
  c.save(); c.strokeStyle = col; for (let i = 0; i < n; i++) { const x = x0 + rng() * (x1 - x0), y = y0 + rng() * (y1 - y0), l = len * (0.4 + rng()); c.globalAlpha = a * (0.3 + rng() * 0.7); c.lineWidth = wid * (0.4 + rng()); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + l / 2, y - wid * 0.7, x + l, y); c.stroke(); } c.restore();
}

// ---------- shells ----------
export const FACE = ['#f5303f', '#ffbd12', '#1fb865', '#1aa9ee', '#8450f0', '#ff5cb8', '#ff7410', '#f7f4ee', '#2b52ee'];
export const EDGE = ['#a01229', '#b87000', '#08713f', '#0862a0', '#4a1fa8', '#ad2874', '#a34000', '#5a6a96', '#122696'];
const symbol = (kind: string, r: number, z: number, d: number, col: string): BufferGeometry[] => {
  if (kind === 'ring') return [paint(ringSolid(r * 0.95, r * 0.45, d, 0.01).translate(0, 0, z), col)];
  const t = new Trace(); symbolPath(t as unknown as C2, kind, r); t.fill(); return t.solids(() => d, 0.01).map((q) => paint(q.g.translate(0, 0, z), col));
};
/** Nine shells and the mystery one. `body` makes the block for a colour, `z` is where its front face lies. */
export function shellsOf(body: (face: string, edge: string) => BufferGeometry[], z: number, r: number, white: string, mat: MeshStandardMaterial, rim = 0.04): ShellSet {
  const mark = () => { const t = new Trace(); t.strokeStyle = 'x'; t.lineWidth = 0.11; t.beginPath(); t.moveTo(-0.14, -0.13); t.bezierCurveTo(-0.12, -0.3, 0.17, -0.3, 0.16, -0.1); t.bezierCurveTo(0.15, 0.02, 0, 0, 0, 0.12); t.stroke(); return [...t.solids(() => 0.05).map((q) => paint(q.g.translate(0, 0, z + 0.02), '#ffd98a')), paint(new SphereGeometry(0.07, 14, 10).translate(0, -0.25, z + 0.02), '#ffd98a')]; };
  return {
    colors: PAINTS.map((p, i) => merge([...body(FACE[i], EDGE[i]), ...(p.symbol === 'ring' ? symbol('ring', r, z + 0.02, 0.05, '#2c3b78') : [...(rim ? symbol(p.symbol, r + rim, z + 0.005, 0.03, EDGE[i]) : []), ...symbol(p.symbol, r, z + 0.03, 0.05, white)])])),
    hidden: merge([...body('#454a7c', '#23274f'), ...mark()]), mat, hot: new MeshBasicMaterial({ color: new Color('#ffc65a').multiplyScalar(1.9) }),
  };
}
export function rounded(w: number, h: number, r: number): Shape {
  const s = new Shape(), a = w / 2, b = h / 2; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); return s;
}
export function solid(s: Shape, depth: number, bevel = 0.02, seg = 10): BufferGeometry { const g = new ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 3, curveSegments: seg }); g.translate(0, 0, -depth / 2); return g; }
/** Solid whose wall follows an outline: outer minus inner. */
export function band(outer: Shape, inner: Shape, depth: number, bevel = 0.02): BufferGeometry { const ring = (q: Shape) => { const p = q.getPoints(14).filter((v, i, l) => !i || v.distanceTo(l[i - 1]) > 1e-4); if (p[0].distanceTo(p[p.length - 1]) < 1e-4) p.pop(); return p; }, s = new Shape(ring(outer)); s.holes.push(new Shape(ring(inner).reverse())); return solid(s, depth, bevel); }
export const colored = (g: BufferGeometry, col: string): BufferGeometry => { const c = new Color(col), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3); g.setAttribute('color', new BufferAttribute(a, 3)); return g.index ? g.toNonIndexed() : g; };

// ---------- slots ----------
export interface SlotStyle { rim: BufferGeometry; rimZ: number; fill: BufferGeometry; fillZ: number; sheet: BufferGeometry; rest: string; inner: string; light?: number; vertex?: boolean; fillCode?: string; halo: [number, number, number]; drop: [number, number, number]; extra?: (g: Group) => void }
export function slots(o: SlotStyle): (wet: boolean) => TubeSkin {
  const p: Vector2[] = []; for (let i = 0; i <= 18; i++) { const a = (i / 18) * Math.PI; p.push(new Vector2(Math.max(0.0005, 0.34 * Math.sin(a) * Math.sin(a / 2) ** 1.4), 0.4 * Math.cos(a))); }
  const dropG = new LatheGeometry(p.reverse(), 24), dropM = matt({ color: '#3fb4f2', roughness: 0.6 }, 'diffuseColor.rgb*=.85+.5*smoothstep(.1,.0,length(vP.xy-vec2(-.1,-.06)));', 0.3), [hw, hh, hr] = o.halo, haloG = new PlaneGeometry(hw * 2 + 1.2, hh * 2 + 1.2);
  const rest = new Color(o.rest), inner = new Color(o.inner), sea = new Color('#3f9fe0'), amber = new Color('#ff9d1c'), ink = new Color('#9fb4ff');
  return (wet) => {
    const group = new Group(), rimM = matt({ color: rest, vertexColors: !!o.vertex }, '', o.light ?? 0.08), fillM = matt({ color: inner }, o.fillCode ?? 'diffuseColor.rgb*=mix(.72,1.,smoothstep(2.3,1.1,vP.y))*(.95+.1*fbm(vP.xy*5.));', 0.06);
    const rim = new Mesh(o.rim, rimM), fill = new Mesh(o.fill, fillM); rim.position.z = o.rimZ; fill.position.z = o.fillZ; rim.castShadow = rim.receiveShadow = fill.receiveShadow = true;
    const haloM = new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { tint: { value: new Color() }, g: { value: 0 } }, vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 p;uniform vec3 tint;uniform float g;void main(){vec2 d=abs(p)-vec2(${(hw - hr).toFixed(3)},${(hh - hr).toFixed(3)});float r=length(max(d,0.))-${hr.toFixed(3)};float a=smoothstep(.50,.0,r);gl_FragColor=vec4(tint*1.1,a*a*g*.85);}` });
    const halo = new Mesh(haloG, haloM); halo.position.z = o.fillZ - 0.02; halo.renderOrder = 1; halo.visible = false;
    const sheetM = new MeshBasicMaterial({ color: '#2f9df0', transparent: true, opacity: 0.27, depthWrite: false }), sheet = new Mesh(o.sheet, sheetM), drop = new Mesh(dropG, dropM); sheet.position.z = 0.55; sheet.renderOrder = 3; drop.position.set(...o.drop); drop.castShadow = true; sheet.visible = drop.visible = wet;
    group.add(halo, fill, rim, sheet, drop); o.extra?.(group); const tint = new Color();
    return { group, update(f) {
      // the shared hint colour is cream and the ring shell is white: both need a stronger colour to be seen on paint
      const hint = f.tint.g > 0.8 && f.tint.b < 0.75 && f.tint.r > 0.95, pale = f.tint.b > 0.95 && f.tint.g > 0.8; tint.copy(hint ? amber : pale ? ink : f.tint);
      const g = Math.min(1, f.glow * (hint ? 2 : 1)); rimM.color.copy(rest).lerp(sea, f.wet).lerp(tint, g); rimM.emissive.copy(tint).multiplyScalar(g * 0.5 + Math.max(0, f.glow - 1) * 0.7);
      halo.visible = g > 0.01; haloM.uniforms.g.value = g; haloM.uniforms.tint.value.copy(tint); fillM.color.copy(inner).lerp(tint, g * 0.2);
      sheet.visible = drop.visible = f.wet > 0.001; sheetM.opacity = 0.27 * f.wet; drop.scale.setScalar(Math.max(0.001, f.wet * (1 + 0.05 * Math.sin(f.time * 3 + f.index))));
    } };
  };
}
/** Water in front of the shells: straight sides, waves on top. */
export function sheetOf(w: number, y0: number, y1: number, r: number): BufferGeometry { const s = new Shape(), x = w / 2; s.moveTo(-x, y1); for (let i = 1; i <= 18; i++) s.lineTo(-x + (i / 18) * w, y1 + Math.sin((i / 18) * Math.PI * 4) * 0.07); s.lineTo(x, y0 + r); s.quadraticCurveTo(x, y0, x - r, y0); s.lineTo(-x + r, y0); s.quadraticCurveTo(-x, y0, -x, y0 + r); s.closePath(); return new ExtrudeGeometry(s, { depth: 0.01, bevelEnabled: false }); }

/** Free wall beside the shorter second row, in shells, measured from the board's edge. */
export const sideRoom = (c: RackCtx, w: number, slot: number): number => (c.perRow.length > 1 ? (w / 2 - (c.perRow[1] * c.pitch) / 2 + (c.pitch - slot * c.s) / 2) / c.s : 0);

// ---------- plants ----------
/** One leaf from its stem at 0,0 pointing along `a`. Units are whatever the canvas uses. */
export function leaf(c: C2, x: number, y: number, a: number, len: number, wid: number, col: string, dark: string, kind: 'plain' | 'split' | 'monstera' | 'palm' = 'plain', vein = 0.32): void {
  c.save(); c.translate(x, y); c.rotate(a);
  const half = (side: number, fill: string) => {
    c.fillStyle = fill; c.beginPath(); c.moveTo(0, 0);
    if (kind === 'palm') { const n = 9; for (let i = 1; i <= n; i++) { const t = i / (n + 1), px = len * t, r = wid * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.12)); c.moveTo(px - len * 0.05, 0); c.quadraticCurveTo(px + r * 0.2, side * r * 0.75, px + r * 0.75, side * r); c.quadraticCurveTo(px + r * 0.45, side * r * 0.35, px + len * 0.055, 0); } c.moveTo(len * 0.86, 0); c.lineTo(len * 0.9, side * wid * 0.12); c.lineTo(len * 1.05, 0); }
    else if (kind === 'split' || kind === 'monstera') { const n = kind === 'split' ? 7 : 5, deep = kind === 'split' ? 0.45 : 0.62; for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n, e = (t: number) => wid * Math.sin(Math.PI * Math.pow(t, kind === 'split' ? 0.75 : 0.62)) ; const tm = (t0 + t1) / 2; c.quadraticCurveTo(len * (t0 + 0.02), side * e(tm) * 1.05, len * (t0 + (t1 - t0) * 0.72), side * e(Math.min(1, tm + 0.02))); if (i < n - 1) { c.quadraticCurveTo(len * t1, side * e(t1), len * (t1 - 0.01), side * e(t1) * (1 - deep)); } } c.lineTo(len, 0); }
    else c.bezierCurveTo(len * 0.2, side * wid * 1.25, len * 0.68, side * wid * 1.05, len, 0);
    c.closePath(); c.fill();
  };
  half(-1, col); half(1, dark); c.strokeStyle = mix(col, '#fff6b8', vein); c.lineWidth = wid * 0.08; c.beginPath(); c.moveTo(-len * 0.04, 0); c.lineTo(len * 0.93, 0); c.stroke();
  c.restore();
}
export function hibiscus(c: C2, x: number, y: number, r: number, col: string, a = 0): void {
  const dark = mix(col, '#5a0028', 0.42), light = mix(col, '#ffffff', 0.32); c.save(); c.translate(x, y); c.rotate(a);
  for (let i = 0; i < 5; i++) { c.save(); c.rotate((i / 5) * Math.PI * 2); const g = c.createRadialGradient(0, 0, r * 0.1, 0, 0, r); g.addColorStop(0, dark); g.addColorStop(0.45, col); g.addColorStop(1, light); c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(r * 0.15, -r * 0.62, r * 0.75, -r * 0.6, r * 0.98, -r * 0.24); c.quadraticCurveTo(r * 1.04, -r * 0.02, r * 0.96, r * 0.16); c.bezierCurveTo(r * 0.85, r * 0.52, r * 0.4, r * 0.4, 0, 0); c.fill(); c.strokeStyle = dark; c.globalAlpha = 0.35; c.lineWidth = r * 0.03; c.beginPath(); c.moveTo(r * 0.2, 0); c.lineTo(r * 0.8, -r * 0.05); c.stroke(); c.globalAlpha = 1; c.restore(); }
  c.strokeStyle = '#ffd34d'; c.lineWidth = r * 0.12; c.beginPath(); c.moveTo(0, 0); c.lineTo(r * 0.52, -r * 0.4); c.stroke(); c.fillStyle = '#fff0a0'; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(r * (0.42 + 0.05 * i), -r * (0.3 + 0.05 * i) + (i % 2 ? r * 0.07 : -r * 0.07), r * 0.065, 0, 7); c.fill(); } c.restore();
}
export function marigold(c: C2, x: number, y: number, r: number, col = '#f7941d'): void {
  for (let ring = 0; ring < 4; ring++) { const q = r * (1 - ring * 0.24), n = 13 - ring * 2; c.fillStyle = mix(mix(col, '#a63c00', 0.35), '#ffc83d', ring / 3.4); c.beginPath(); for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + ring; c.moveTo(x + Math.cos(a) * q * 0.72 + q * 0.3, y + Math.sin(a) * q * 0.72); c.arc(x + Math.cos(a) * q * 0.72, y + Math.sin(a) * q * 0.72, q * 0.3, 0, 7); } c.moveTo(x + q * 0.75, y); c.arc(x, y, q * 0.75, 0, 7); c.fill(); }
}
