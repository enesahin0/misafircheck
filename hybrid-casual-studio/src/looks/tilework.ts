/** Shared by the three painted worlds (İznik tile, mashrabiya, papyrus): canvas sheets behind the city, slabs with a painted face, closed niches and carved shells. */
import { CanvasTexture, Color, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, RepeatWrapping, SRGBColorSpace, ShaderMaterial, Shape, ShapeGeometry, SphereGeometry, type BufferGeometry, type MeshStandardMaterialParameters, type Path, type Texture } from 'three';
import { makeRng } from '../core/rng';
import { cityAt } from '../game/city';
import { PAINTS, symbolPath } from '../game/textures';
import type { Backdrop } from '../gfx/backdrop';
import { FLASH } from '../gfx/glsl';
import { Trace, merge, paint, ringSolid } from '../gfx/trace';
import type { CityInfo, ShellSet, TubeFrame, TubeSkin } from './look';

export type Ctx = CanvasRenderingContext2D;
export const mix = (a: string, b: string, t: number) => `#${new Color(a).lerp(new Color(b), t).getHexString()}`;
export function sheet(w: number, h: number): [HTMLCanvasElement, Ctx] { const c = document.createElement('canvas'); c.width = Math.max(2, Math.round(w)); c.height = Math.max(2, Math.round(h)); return [c, c.getContext('2d')!]; }
export function texture(cv: HTMLCanvasElement, repeat = false): Texture { const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; if (repeat) t.wrapS = t.wrapT = RepeatWrapping; return t; }
export function matt(o: MeshStandardMaterialParameters, lift = 0): MeshStandardMaterial {
  const m = new MeshStandardMaterial({ roughness: 0.85, metalness: 0, envMapIntensity: 0.25, ...o });
  if (lift) { m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*${lift.toFixed(3)};`); }; m.customProgramCacheKey = () => `lift${lift}`; }
  return m;
}

// ---------- scenery ----------
/** share of the screen, from the top, that the painted sky covers */
const COVER = 0.46;
export interface Scenery { W: number; H: number; k: number; base: number; lit: number; index: number; rng: () => number }
/** A sheet over the upper part of the screen. It undoes the darkening of the film pass and answers bursts with a little light. */
function hang(cv: HTMLCanvasElement, back: Backdrop, order: number, answer: number): Mesh {
  const map = texture(cv), m = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { map: { value: map }, k: { value: answer }, ...back.flash, asp: back.u.asp }, vertexShader: `varying vec2 v;varying vec2 q;void main(){q=uv;v=vec2(uv.x,1.-${COVER}*(1.-uv.y));gl_Position=vec4(v*2.-1.,1.,1.);}`, fragmentShader: `${FLASH}varying vec2 v;varying vec2 q;uniform sampler2D map;uniform float k,asp;void main(){vec4 c=texture2D(map,q);float y=min(c.r,min(c.g,c.b));c.rgb+=(y<.04?sqrt(max(y,0.)/6.25):y+.04)-y;vec3 fl=vec3(0.);for(int i=0;i<4;i++){vec2 d=(v-fp[i].xy)*vec2(asp,1.);fl+=fc[i]*exp(-length(d)*3.6);}fl/=1.+max(fl.r,max(fl.g,fl.b));c.rgb+=(c.rgb*1.6+.05)*fl*k;gl_FragColor=c;}` }));
  m.frustumCulled = false; m.renderOrder = order; return m;
}
/** Hides the usual city; `sky` lies behind the fireworks, `land` in front of them. `floor` is the pattern the ground shader repeats, kept here so it is freed with the rest. */
export function scenery(back: Backdrop, q: CityInfo, sky: (c: Ctx, s: Scenery) => void, land: (c: Ctx, s: Scenery) => void, floor: Texture, shore = 0.345): void {
  for (const o of [back.sky, back.far, back.near, back.haze, back.lamps, back.mark]) if (o) o.visible = false;
  const R = Math.min(2, 1024 / q.vw, 1024 / (q.vh * COVER)), W = q.vw * R, H = q.vh * COVER * R, k = (Math.min(q.vw, q.vh * 0.62) / 390) * R;
  const s = (): Scenery => ({ W, H, k, base: q.vh * shore * R, lit: q.lit, index: q.index, rng: makeRng(q.index * 977 + 5) });
  const [a, ac] = sheet(W, H); sky(ac, s()); back.extra.add(hang(a, back, -9, 0.5));
  const [b, bc] = sheet(W, H); land(bc, s()); back.extra.add(hang(b, back, 6, 0.3));
  const keep = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: floor })); keep.visible = false; back.extra.add(keep);
}
/** The city's landmark as a cut-out in any painted material: `fill` paints over the silhouette, `edge` is its outline. Origin = ground centre, units as in the drawing. */
export function landmark(c: Ctx, s: Scenery, x: number, y: number, size: number, edge: string, edgeW: number, fill: (c: Ctx) => void, lit = '#000'): void {
  const w = 330 * size, h = 170 * size, [m, mc] = sheet(w, h), city = cityAt(s.index);
  const draw = (g: Ctx, col: string, l: string) => { g.save(); g.translate(w / 2, h - 12 * size); g.scale(size, size); g.fillStyle = g.strokeStyle = col; g.lineJoin = 'round'; city.landmark(g, l); g.restore(); };
  draw(mc, '#fff', '#fff'); mc.globalCompositeOperation = 'source-atop'; mc.save(); mc.translate(w / 2, h - 12 * size); mc.scale(size, size); fill(mc); mc.restore(); mc.globalCompositeOperation = 'source-over';
  if (edgeW > 0) { const [o, oc] = sheet(w, h); draw(oc, edge, edge); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; c.drawImage(o, x - w / 2 + Math.cos(a) * edgeW, y - h + 12 * size + Math.sin(a) * edgeW); } }
  c.drawImage(m, x - w / 2, y - h + 12 * size);
  if (lit !== '#000') { c.save(); c.translate(x, y); c.scale(size, size); c.fillStyle = 'rgba(0,0,0,0)'; c.strokeStyle = 'rgba(0,0,0,0)'; city.landmark(c, lit); c.restore(); }
}

// ---------- boards ----------
/** Slab with a painted front: the texture is stretched over the shape's box (x right, y up, centred on 0). */
export function face(shape: Shape, w: number, h: number): BufferGeometry { const g = new ShapeGeometry(shape, 10), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5); return g; }
export function solid(shape: Shape, depth: number, bevel = 0.03, seg = 10): BufferGeometry { const g = new ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 2, curveSegments: seg }); g.translate(0, 0, -depth / 2); return g; }
export function polygon<T extends Path>(p: T, pts: [number, number][]): T { pts.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y))); p.closePath(); return p; }
export const reverse = (pts: [number, number][]) => [...pts].reverse();
/** Rectangle with cut corners. */
export const cut = (w: number, h: number, k: number): [number, number][] => { const x = w / 2, y = h / 2; return [[-x + k, -y], [x - k, -y], [x, -y + k], [x, y - k], [x - k, y], [-x + k, y], [-x, y - k], [-x, -y + k]]; };
/** One painted board texture that is only drawn again when its size or the row pattern changes. */
export class BoardPaint {
  private key = ''; private map: Texture | null = null; readonly mat: MeshStandardMaterial;
  constructor(private lift: number, private rough = 0.85) { this.mat = matt({ roughness: this.rough }, this.lift); }
  get(w: number, h: number, extra: string, draw: (c: Ctx, u: number, w: number, h: number) => void): MeshStandardMaterial {
    const key = `${w.toFixed(3)}|${h.toFixed(3)}|${extra}`; if (key === this.key) return this.mat;
    this.key = key; this.map?.dispose(); const u = Math.min(1024 / w, 1024 / h), [cv, c] = sheet(w * u, h * u); c.scale(u, u); draw(c, u, w, h);
    this.map = this.mat.map = texture(cv); this.mat.needsUpdate = true; return this.mat;
  }
}

// ---------- niches ----------
export interface NicheOpts {
  rim: BufferGeometry; fill: BufferGeometry; pad: BufferGeometry; wash: BufferGeometry;
  /** colours at rest: the rim multiplies its vertex colours */
  inside: string; rimZ?: number; lift?: number; washColor?: string; drop: BufferGeometry; dropMat: MeshStandardMaterial; padMax?: number;
  /** stronger colours for the pale hint and for the white shell, which would vanish on a light board */
  hint: string; pale: string;
}
export function niche(o: NicheOpts, wet: boolean): TubeSkin {
  const group = new Group(), rimM = matt({ vertexColors: true, roughness: 0.6 }, o.lift ?? 0.12), fillM = new MeshBasicMaterial({ color: o.inside }), padM = new MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
  const pad = new Mesh(o.pad, padM), fill = new Mesh(o.fill, fillM), rim = new Mesh(o.rim, rimM); pad.position.z = -0.62; pad.renderOrder = 1; fill.position.z = -0.56; rim.position.z = o.rimZ ?? -0.42; rim.castShadow = rim.receiveShadow = true;
  const washM = new MeshBasicMaterial({ color: o.washColor ?? '#2b8be6', transparent: true, opacity: 0, depthWrite: false }), wash = new Mesh(o.wash, washM), drop = new Mesh(o.drop, o.dropMat); wash.position.z = 0.56; wash.renderOrder = 3; drop.position.set(0, 0.1, 0.62); drop.renderOrder = 4; wash.visible = drop.visible = wet;
  group.add(pad, fill, rim, wash, drop);
  const white = new Color('#fff'), inside = new Color(o.inside), hint = new Color(o.hint), pale = new Color(o.pale), blue = new Color('#58b4ee'), tint = new Color();
  return { group, update(f: TubeFrame) {
    const isHint = f.tint.r > 0.95 && f.tint.g > 0.6 && f.tint.b > 0.15, isPale = f.tint.b > 0.95 && f.tint.g > 0.8; tint.copy(isHint ? hint : isPale ? pale : f.tint);
    const g = Math.min(1, f.glow * (isHint ? 1.7 : 1)), w = f.wet;
    rimM.color.copy(white).lerp(blue, w * 0.7).lerp(tint, g); rimM.emissive.copy(tint).multiplyScalar(g * 0.75 + Math.max(0, f.glow - 1) * 0.6); pad.visible = g > 0.01; padM.color.copy(tint); padM.opacity = g * (isHint ? 0.5 : o.padMax ?? 0.8); fillM.color.copy(inside).lerp(tint, g * 0.16);
    wash.visible = drop.visible = w > 0.001; washM.opacity = 0.46 * w; drop.scale.setScalar(Math.max(0.001, w)); drop.rotation.z = Math.sin(f.time * 2 + f.index) * 0.06;
  } };
}
/** Sheet of water with a wavy top, inside a niche `w` wide. */
export function washShape(w: number, bottom: number, top: number, r: number): BufferGeometry { const s = new Shape(), x = w / 2; s.moveTo(-x, top); s.lineTo(-x, bottom + r); s.quadraticCurveTo(-x, bottom, -x + r, bottom); s.lineTo(x - r, bottom); s.quadraticCurveTo(x, bottom, x, bottom + r); s.lineTo(x, top); for (let i = 0; i < 3; i++) { const a = x - (i * 2 * x) / 3, b = a - (2 * x) / 3; s.quadraticCurveTo((a + b) / 2, top + (i % 2 ? 0.16 : -0.16), b, top); } return new ShapeGeometry(s, 10); }
export function dropGeo(rim: string, body: string): BufferGeometry {
  const d = (k: number) => { const s = new Shape(); s.moveTo(0, 0.42 * k); s.bezierCurveTo(0.05 * k, 0.25 * k, 0.29 * k, 0.06 * k, 0.29 * k, -0.14 * k); s.bezierCurveTo(0.29 * k, -0.5 * k, -0.29 * k, -0.5 * k, -0.29 * k, -0.14 * k); s.bezierCurveTo(-0.29 * k, 0.06 * k, -0.05 * k, 0.25 * k, 0, 0.42 * k); return s; };
  return merge([paint(new ExtrudeGeometry(d(1.3), { depth: 0.06, bevelEnabled: false, curveSegments: 14 }), rim), paint(new ExtrudeGeometry(d(1), { depth: 0.06, bevelEnabled: false, curveSegments: 14 }).translate(0, 0, 0.06), body)]);
}

// ---------- shells ----------
export const FACE = ['#f0364a', '#ffbf14', '#1db866', '#1fb0ee', '#8650f0', '#ff5cb6', '#ff7410', '#f6f8ff', '#2c52f2'];
export const EDGE = ['#a5182e', '#b87400', '#0b7a48', '#0a6aa6', '#4f23b0', '#b52d7e', '#a94400', '#66749f', '#152a9a'];
/** `body` makes the coloured block (front at about z = 0.4); the raised symbol is the same everywhere. */
export function carved(body: (face: string, edge: string) => BufferGeometry[], z: number, ink: string, hiddenFace: string, hiddenEdge: string, hiddenInk: string, rough = 0.5): ShellSet {
  const solidOf = (kind: string, r: number, zz: number, d: number, col: string) => { if (kind === 'ring') return [paint(ringSolid(r * 0.92, r * 0.42, d, 0.008).translate(0, 0, zz), col)]; const t = new Trace(); symbolPath(t as unknown as Ctx, kind, r); t.fill(); return t.solids(() => d, 0.008).map((q) => paint(q.g.translate(0, 0, zz), col)); };
  const what = () => { const t = new Trace(); t.strokeStyle = 'x'; t.lineWidth = 0.1; t.beginPath(); t.moveTo(-0.14, -0.13); t.bezierCurveTo(-0.12, -0.3, 0.17, -0.3, 0.16, -0.1); t.bezierCurveTo(0.15, 0.02, 0, 0, 0, 0.12); t.stroke(); return t.solids(() => 0.05).map((q) => paint(q.g.translate(0, 0, z), hiddenInk)).concat(paint(new SphereGeometry(0.065, 14, 10).translate(0, -0.25, z), hiddenInk)); };
  return {
    colors: PAINTS.map((p, i) => merge([...body(FACE[i], EDGE[i]), ...(p.symbol === 'ring' ? solidOf('ring', 0.29, z, 0.05, '#2c3c78') : [...solidOf(p.symbol, 0.315, z, 0.03, EDGE[i]), ...solidOf(p.symbol, 0.27, z + 0.03, 0.05, ink)])])),
    hidden: merge([...body(hiddenFace, hiddenEdge), ...what()]),
    mat: matt({ vertexColors: true, roughness: rough, envMapIntensity: 0.35 }, 0.15), hot: new MeshBasicMaterial({ color: new Color('#ffb02e').multiplyScalar(1.6) }),
  };
}
