/** Tools for looks that are drawn: painted sheets behind the board, outlined drawings, flat solids and the water of a soaked tube. */
import { BufferGeometry, CanvasTexture, Color, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial, PlaneGeometry, SRGBColorSpace, ShaderMaterial, Shape, ShapeGeometry, SphereGeometry, type Material } from 'three';
import { symbolPath } from '../game/textures';
import type { Backdrop } from '../gfx/backdrop';
import { FLASH } from '../gfx/glsl';
import { Trace, paint, ringSolid } from '../gfx/trace';
import type { CityInfo } from './look';

export type Ctx = CanvasRenderingContext2D;
export interface Sheet { c: Ctx; W: number; H: number; /** canvas px per design px (a 390 px wide phone) */ k: number; /** canvas px per CSS px */ R: number }
/** A drawing board for the upper `cut` part of the screen, never larger than 1024 px. */
export function sheet(q: CityInfo, cut: number): Sheet {
  const R = Math.min(2, 1024 / (q.vh * cut), 1024 / q.vw), cv = document.createElement('canvas'); cv.width = Math.round(q.vw * R); cv.height = Math.round(q.vh * cut * R);
  return { c: cv.getContext('2d')!, W: cv.width, H: cv.height, k: (Math.min(q.vw, q.vh * 0.62) / 390) * R, R };
}
export const hideCity = (b: Backdrop): void => { for (const o of [b.sky, b.far, b.near, b.haze, b.lamps, b.mark]) if (o) o.visible = false; };
/** Hangs a sheet on the sky. order < 0: behind the fireworks, > 5: in front. `answer`: how much bursts light it up. Its last row continues downwards. */
export function hang(back: Backdrop, s: Sheet, cut: number, order: number, answer: number): void {
  const map = new CanvasTexture(s.c.canvas); map.colorSpace = SRGBColorSpace; map.generateMipmaps = false; map.minFilter = map.magFilter;
  const m = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { map: { value: map }, k: { value: answer }, cut: { value: cut }, ...back.flash, asp: back.u.asp }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}',
    fragmentShader: `${FLASH}varying vec2 v;uniform sampler2D map;uniform float k,asp,cut;void main(){vec4 c=texture2D(map,vec2(v.x,max((v.y-1.+cut)/cut,.002)));float y=min(c.r,min(c.g,c.b));c.rgb+=(y<.04?sqrt(y/6.25):y+.04)-y;vec3 fl=vec3(0.);for(int i=0;i<4;i++){vec2 d=(v-fp[i].xy)*vec2(asp,1.);fl+=fc[i]*exp(-length(d)*3.6);}fl/=1.+max(fl.r,max(fl.g,fl.b));c.rgb+=(c.rgb*1.6+.05)*fl*k;gl_FragColor=c;}` }));
  m.frustumCulled = false; m.renderOrder = order; back.extra.add(m);
}
/** Draws something on its own layer first; `after` may paint only inside it. Then it is copied with an outline. */
export function layer(s: Sheet, draw: (c: Ctx) => void, line: string, width: number, after?: (c: Ctx) => void, box: [number, number, number, number] = [0, 0, s.W, s.H]): void {
  const x = Math.max(0, Math.floor(box[0])), y = Math.max(0, Math.floor(box[1])), w = Math.min(s.W, Math.ceil(box[0] + box[2])) - x, h = Math.min(s.H, Math.ceil(box[1] + box[3])) - y; if (w < 1 || h < 1) return;
  const mk = () => { const q = document.createElement('canvas'); q.width = w; q.height = h; return q.getContext('2d')!; }, a = mk(); a.translate(-x, -y); a.lineJoin = 'round'; a.save(); draw(a); a.restore();
  if (after) { a.save(); a.globalCompositeOperation = 'source-atop'; after(a); a.restore(); }
  if (width > 0) { const b = mk(); b.drawImage(a.canvas, 0, 0); b.globalCompositeOperation = 'source-in'; b.fillStyle = line; b.fillRect(0, 0, w, h); const n = 12; for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2; s.c.drawImage(b.canvas, x + Math.cos(t) * width, y + Math.sin(t) * width); } }
  s.c.drawImage(a.canvas, x, y);
}
/** Rows of dots; size(x, y) 0..1. */
export function dots(c: Ctx, W: number, H: number, step: number, col: string, size: (x: number, y: number) => number): void {
  c.fillStyle = col; c.beginPath(); const h = step * 0.866;
  for (let j = 0; j * h < H + step; j++) for (let i = 0; i * step < W + step; i++) { const x = (i + (j % 2) / 2) * step, y = j * h, r = Math.min(1, size(x, y)) * step * 0.6; if (r > step * 0.06) { c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); } }
  c.fill();
}
/** Makes every filled part of a landmark drawing get its own thin line. */
export function lined(c: Ctx, line: string, width: number, draw: (c: Ctx) => void): void {
  const P = CanvasRenderingContext2D.prototype, edge = () => { const w = c.lineWidth, s = c.strokeStyle; c.lineWidth = width; c.strokeStyle = line; (P.stroke as () => void).call(c); c.lineWidth = w; c.strokeStyle = s; };
  c.fill = function (this: Ctx) { (P.fill as () => void).call(this); edge(); } as Ctx['fill']; c.fillRect = (x, y, w, h) => { P.fillRect.call(c, x, y, w, h); const lw = c.lineWidth, s = c.strokeStyle; c.lineWidth = width; c.strokeStyle = line; P.strokeRect.call(c, x, y, w, h); c.lineWidth = lw; c.strokeStyle = s; };
  draw(c); delete (c as Partial<Ctx>).fill; delete (c as Partial<Ctx>).fillRect;
}

// ---------- solids ----------
export function round(w: number, h: number, r: number): Shape {
  const s = new Shape(), a = w / 2, b = h / 2; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); return s;
}
export function solid(s: Shape | Shape[], depth: number, bevel = 0, seg = 10): BufferGeometry { const g = new ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 3, curveSegments: seg }); g.translate(0, 0, -depth / 2); return g; }
export const plate = (w: number, h: number, r: number, depth: number, bevel = 0): BufferGeometry => solid(round(w, h, r), depth, bevel);
export const polygon = (p: number[]): Shape => { const s = new Shape(); for (let i = 0; i < p.length; i += 2) if (i) s.lineTo(p[i], p[i + 1]); else s.moveTo(p[i], p[i + 1]); s.closePath(); return s; };
export const flatShape = (s: Shape | Shape[], seg = 12): BufferGeometry => new ShapeGeometry(s, seg);
/** One of the nine symbols (or 'q' for the mystery shell) as thin solids at height z. */
export function mark(kind: string, r: number, z: number, d: number, col: string, x = 0, y = 0): BufferGeometry[] {
  if (kind === 'ring') return [paint(ringSolid(r * 0.95, r * 0.45, d, 0.006).translate(x, y, z), col)];
  const t = new Trace();
  if (kind === 'q') { t.strokeStyle = 'x'; t.lineWidth = r * 0.42; t.beginPath(); t.moveTo(-0.55 * r, -0.45 * r); t.bezierCurveTo(-0.5 * r, -1.15 * r, 0.68 * r, -1.15 * r, 0.62 * r, -0.4 * r); t.bezierCurveTo(0.58 * r, 0.05 * r, 0, 0, 0, 0.42 * r); t.stroke(); return [...t.solids(() => d).map((p) => paint(p.g.scale(1, 1, 0.35).translate(x, y, z), col)), paint(new SphereGeometry(r * 0.26, 14, 10).scale(1, 1, 0.35).translate(x, y - 0.92 * r, z), col)]; }
  symbolPath(t as unknown as Ctx, kind, r); t.fill(); return t.solids(() => d, 0.006).map((p) => paint(p.g.translate(x, y, z), col));
}

// ---------- soaked tube ----------
const dropShape = (k: number): Shape => { const s = new Shape(); s.moveTo(0, 0.46 * k); s.bezierCurveTo(0.05 * k, 0.27 * k, 0.29 * k, 0.06 * k, 0.29 * k, -0.14 * k); s.bezierCurveTo(0.29 * k, -0.5 * k, -0.29 * k, -0.5 * k, -0.29 * k, -0.14 * k); s.bezierCurveTo(-0.29 * k, 0.06 * k, -0.05 * k, 0.27 * k, 0, 0.46 * k); return s; };
export function dropGeo(line: string, fill: string, shine: string): BufferGeometry[] { return [paint(solid(dropShape(1.3), 0.05), line), paint(solid(dropShape(1), 0.05).translate(0, 0, 0.05), fill), paint(solid(dropShape(0.3), 0.03).translate(-0.1, -0.13, 0.1), shine)]; }
export interface Soak { group: Group; set(wet: number, time: number, index: number): void }
/** Water as a printed pattern: dots or waves with clear gaps, so the shell colours below stay readable. */
export function soak(o: { col: string; line: string; waves: boolean; half: number; low: number; high: number; alpha: number; drop: BufferGeometry; dropMat: Material; y?: number; /** round bottom */ pill?: boolean }): Soak {
  const m = new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: new Color(o.col) }, e: { value: new Color(o.line) }, w: { value: 1 }, t: { value: 0 } }, vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 p;uniform vec3 c,e;uniform float w,t;void main(){float top=${o.high.toFixed(2)}+sin(p.x*6.5+t*1.6)*.07,d=top-p.y,a=smoothstep(0.,.02,d)*step(abs(p.x),${o.half.toFixed(3)});${o.pill ? `if(length(vec2(p.x,min(0.,p.y-(${(o.low + o.half).toFixed(3)}))))>${o.half.toFixed(3)})discard;` : ''}if(a<.01)discard;${o.waves ? 'float g=fract(p.y/.31+sin(p.x*6.+t)*.16);float n=smoothstep(.0,.05,g)*smoothstep(.40,.35,g);' : 'vec2 q=p/.19;q.x+=mod(floor(q.y),2.)*.5;float n=smoothstep(.40,.34,length(fract(q)-.5));'}
float l=smoothstep(.12,.10,d);gl_FragColor=vec4(mix(c,e,l),a*w*mix(${(o.alpha * 0.5).toFixed(3)}+n*${(o.alpha * 0.8).toFixed(3)},1.,l));}` });
  const wash = new Mesh(new PlaneGeometry(2 * o.half, o.high - o.low + 0.2).translate(0, (o.high + o.low) / 2 + 0.1, 0), m), drop = new Mesh(o.drop, o.dropMat), group = new Group(); wash.position.z = 0.5; wash.renderOrder = 3; drop.position.set(0, o.y ?? 0.12, 0.6); drop.renderOrder = 4; group.add(wash, drop);
  return { group, set(wet, time, index) { group.visible = wet > 0.001; m.uniforms.w.value = wet; m.uniforms.t.value = time + index; drop.scale.setScalar(Math.max(0.001, wet)); drop.rotation.z = Math.sin(time * 2 + index) * 0.07; } };
}
export const flatInk = (): MeshBasicMaterial => new MeshBasicMaterial({ vertexColors: true });
