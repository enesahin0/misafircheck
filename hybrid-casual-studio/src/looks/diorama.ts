/** Tools shared by the diorama looks (pastry, marble, trencadis): patterned matt materials, a slot that knows all game states, and a small 3D scenery box. */
import { CatmullRomCurve3, Color, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, PlaneGeometry, ShaderMaterial, Shape, ShapeGeometry, SphereGeometry, TubeGeometry, Vector3, type BufferGeometry, type MeshPhysicalMaterialParameters, type Path } from 'three';
import { makeRng } from '../core/rng';
import { cityAt } from '../game/city';
import { PAINTS, symbolPath } from '../game/textures';
import type { Backdrop } from '../gfx/backdrop';
import { FLASH, NOISE } from '../gfx/glsl';
import { dropGeometry, dropMaterial } from '../gfx/props';
import { Trace, merge, paint, ringSolid } from '../gfx/trace';
import type { CityInfo, ShellSet, TubeSkin } from './look';

export const VORO = `
vec3 voro(vec2 p){vec2 n=floor(p),f=fract(p),mg=vec2(0.),mr=vec2(0.);float md=8.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j)),o=.12+.76*vec2(h21(n+g),h21(n+g+31.7)),r=g+o-f;float d=dot(r,r);if(d<md){md=d;mr=r;mg=g;}}
md=8.;for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){vec2 g=mg+vec2(float(i),float(j)),o=.12+.76*vec2(h21(n+g),h21(n+g+31.7)),r=g+o-f;if(dot(mr-r,mr-r)>.0001)md=min(md,dot(.5*(mr+r),normalize(r-mr)));}return vec3(md,h21(n+mg+7.3),h21(n+mg+91.));}`;

/** Lit material with an optional pattern: `skin` is the body of `vec3 skin(vec3 p,vec3 c)`, `relief` the body of `float relief(vec3 p)`. */
export function stuff(key: string, o: MeshPhysicalMaterialParameters & { skin?: string; relief?: string; depth?: number; glow?: number; voro?: boolean }): MeshPhysicalMaterial {
  const { skin, relief, depth = 1, glow = 0.08, voro, ...rest } = o, m = new MeshPhysicalMaterial({ roughness: 0.85, metalness: 0, envMapIntensity: 0.3, ...rest });
  m.onBeforeCompile = (s) => {
    s.vertexShader = 'varying vec3 vObj;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj=position;');
    s.fragmentShader = `varying vec3 vObj;\n${NOISE}${voro ? VORO : ''}\n${relief ? `float relief(vec3 p){${relief}}` : ''}\n${skin ? `vec3 skin(vec3 p,vec3 c){${skin}}` : ''}\n` + s.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>\n${skin ? 'diffuseColor.rgb=skin(vObj,diffuseColor.rgb);' : ''}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${relief ? `{float h=relief(vObj);vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 g=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2);normal=normalize(abs(dt)*normal-g*${depth.toFixed(3)});}` : ''}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*(${glow.toFixed(3)}+.16*pow(1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.),2.5));`);
  };
  m.customProgramCacheKey = () => key; return m;
}

/** The nine symbols as raised icing, stone or glaze. */
export function symbolSolid(i: number, r: number, z: number, depth: number, bevel: number, color: string, ringColor: string): BufferGeometry[] {
  const kind = PAINTS[i].symbol; if (kind === 'ring') return [paint(ringSolid(r * 0.9, r * 0.46, depth, Math.min(bevel, 0.012)), ringColor).translate(0, 0, z)];
  const t = new Trace(); symbolPath(t as unknown as CanvasRenderingContext2D, kind, r); t.fill(); return t.solids(() => depth, bevel).map((q) => paint(q.g, color).translate(0, 0, z));
}
export function question(z: number, color: string, w = 0.055): BufferGeometry[] {
  const hook = new CatmullRomCurve3([[-0.15, 0.12], [-0.1, 0.225], [0.03, 0.25], [0.15, 0.175], [0.115, 0.055], [0.02, 0], [0, -0.07]].map(([x, y]) => new Vector3(x, y, 0)));
  return [paint(new TubeGeometry(hook, 22, w, 8).translate(0, 0, z), color), paint(new SphereGeometry(w * 1.25, 12, 8).translate(0, -0.2, z), color)];
}
export const shellSet = (one: (i: number) => BufferGeometry[], hidden: BufferGeometry[], mat: ShellSet['mat']): ShellSet => ({ colors: PAINTS.map((_, i) => merge(one(i))), hidden: merge(hidden), mat, hot: new MeshBasicMaterial({ color: new Color('#ffe2a0').multiplyScalar(2.6) }) });

export function roundRect<T extends Path>(p: T, w: number, h: number, r: number): T { const x = w / 2, y = h / 2; p.moveTo(-x + r, -y); p.lineTo(x - r, -y); p.quadraticCurveTo(x, -y, x, -y + r); p.lineTo(x, y - r); p.quadraticCurveTo(x, y, x - r, y); p.lineTo(-x + r, y); p.quadraticCurveTo(-x, y, -x, y - r); p.lineTo(-x, -y + r); p.quadraticCurveTo(-x, -y, -x + r, -y); return p; }
export const extrude = (s: Shape, depth: number, bevel: number, seg = 3, curve = 14): BufferGeometry => { const g = new ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: seg, curveSegments: curve }); g.translate(0, 0, -depth / 2); return g; };

const AMBER = new Color('#ff9d1c');
export interface SlotOptions { rim: BufferGeometry; rimMat: () => MeshPhysicalMaterial; rest: string; rimZ: number; hole: Shape; /** body of vec3 inner(vec2 p), linear colour of the back wall */ inner: string; wet: Shape; dropY: number; /** half size and corner of the light around a chosen slot */ halo: [number, number, number]; light?: number }
/** One container for every state of the game: chosen, possible target, soaked, launching. */
export function slotSkin(o: SlotOptions): (wet: boolean) => TubeSkin {
  const holeGeo = new ShapeGeometry(o.hole, 16), wetGeo = new ShapeGeometry(o.wet, 16), [hx, hy, hr] = o.halo, padGeo = new PlaneGeometry(hx * 2 + 1.3, hy * 2 + 1.3), rest = new Color(o.rest), tide = new Color('#4aa6e6'), n = (v: number) => v.toFixed(3);
  return (wet) => {
    const group = new Group(), rimM = o.rimMat(), rim = new Mesh(o.rim, rimM), vs = 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
    const holeM = new ShaderMaterial({ uniforms: { tint: { value: new Color() }, g: { value: 0 }, boom: { value: new Color() } }, vertexShader: vs, fragmentShader: `${NOISE}varying vec2 p;uniform vec3 tint,boom;uniform float g;vec3 inner(vec2 p){${o.inner}}void main(){gl_FragColor=vec4(mix(inner(p),tint*.5,g*.42)+boom*.02,1.);}` });
    const padM = new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { tint: { value: new Color() }, g: { value: 0 } }, vertexShader: vs, fragmentShader: `varying vec2 p;uniform vec3 tint;uniform float g;void main(){vec2 d=abs(p)-vec2(${n(hx - hr)},${n(hy - hr)});float a=smoothstep(.5,.0,length(max(d,0.))-${n(hr)});gl_FragColor=vec4(tint*1.1,a*a*g*.85);}` });
    const hole = new Mesh(holeGeo, holeM), pad = new Mesh(padGeo, padM); hole.position.z = -0.54; rim.position.z = o.rimZ; rim.castShadow = rim.receiveShadow = true; pad.position.z = -0.55; pad.renderOrder = 1;
    const sheetM = new MeshBasicMaterial({ color: '#2f8fdc', transparent: true, opacity: 0.32, depthWrite: false }), sheet = new Mesh(wetGeo, sheetM), drop = new Mesh(dropGeometry, dropMaterial);
    sheet.position.z = 0.56; sheet.renderOrder = 3; drop.position.set(0, o.dropY, 0.4); sheet.visible = drop.visible = wet; group.add(pad, hole, rim, sheet, drop);
    return { group, update(v) {
      const hint = v.tint.g > 0.8 && v.tint.b < 0.7, tint = hint ? AMBER : v.tint, g = Math.min(1, v.glow * (hint ? 2.1 : 1)); // the cream hint would vanish on light walls
      rimM.color.copy(rest).lerp(tide, v.wet * 0.9).lerp(tint, g); rimM.emissive.copy(tint).multiplyScalar(g * (o.light ?? 0.5)); padM.uniforms.g.value = g; padM.uniforms.tint.value.copy(tint); pad.visible = g > 0.01; holeM.uniforms.g.value = g; holeM.uniforms.tint.value.copy(tint); holeM.uniforms.boom.value.copy(v.boom);
      sheet.visible = drop.visible = v.wet > 0.001; sheetM.opacity = 0.32 * v.wet; drop.scale.setScalar(Math.max(0.001, v.wet * (1.15 + 0.05 * Math.sin(v.time * 3 + v.index))));
    } };
  };
}

/** A small 3D stage set above the board. Units are CSS px of a 390 px wide phone; y = 0 is the shore line. Vertex colours above 1.5 are lit windows. */
export class Scenery {
  readonly K: number; readonly half: number; readonly rng: () => number; readonly side: number; private Z: number; private parts: BufferGeometry[] = [];
  constructor(private back: Backdrop, private i: CityInfo) {
    for (const o of [back.sky, back.far, back.near, back.haze, back.lamps, back.mark]) if (o) o.visible = false;
    this.Z = i.camZ * 1.55; const s = i.camZ / (i.camZ + this.Z), k = Math.min(i.vw, i.vh * 0.62) / 390; this.K = k / s; this.half = i.vw / 2 / k + 60; this.side = Math.min(this.half - 70, 175); this.rng = makeRng(i.index * 331 + 11);
  }
  put(g: BufferGeometry, col: string | Color, x: number, y: number, z: number): void { const K = this.K; this.parts.push(paint(g.scale(K, K, K).translate(x * K, (y + 9) * K - this.i.eye, z * K - this.Z), col)); }
  /** the city's own drawing as solid parts, about 110 high */
  landmark(depth: (w: number, lit: boolean) => number, bevel: number, thick = 1.6): { g: BufferGeometry; lit: boolean; i: number }[] {
    const t = this.trace(thick); return t.solids((w, st) => depth(w, st === 'lit'), bevel).map((p, i) => ({ g: p.g, lit: p.style === 'lit', i }));
  }
  trace(thick = 1.6): Trace { const t = new Trace(); t.fillStyle = t.strokeStyle = 'stone'; cityAt(this.i.index).landmark(t as unknown as CanvasRenderingContext2D, 'lit'); t.parts.forEach((p) => { if (!p.fill) p.width = Math.max(3.2, p.width * thick); }); return t; }
  /** `sky`: body of vec3 sky(vec2 v,float y) with y = 0 at the shore, 1 at the top. `skin`: body of vec3 skin(vec3 p,vec3 c,vec3 n), p in scenery units. */
  /** Nearer rows of hills below the town, seen on the home screen and beside the board. Returns the ridge of each row. */
  foreground(base: number, cols: string[], drop = 25): [number, number, number][][] {
    return Array.from({ length: 6 }, (_, r) => { const col = new Color(cols[Math.min(r, cols.length - 1)]).multiplyScalar(r < cols.length ? 1 : 0.84 ** (r - cols.length + 1)), y = base - (r + 1) * drop, z = 14 + r * 17, row: [number, number, number][] = [];
      for (let x = -this.half - 60 + ((r * 41) % 96); x < this.half + 70; x += 96) { const h = y + 6 * Math.sin(x * 0.05 + r * 2); this.put(mound(92, 34, 22), col, x, h - 34, z); row.push([x, h, z]); } return row; });
  }
  build(sky: string, skin: string, o: { warm?: string; cool?: string; shine?: number; extra?: string } = {}): void {
    const back = this.back, uni = { ...back.u, ...back.flash, k: { value: this.K }, base: { value: new Vector3(0, -this.i.eye, -this.Z) } };
    const dome = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: uni, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: `${NOISE}${FLASH}varying vec2 v;uniform float asp,hor,t;${o.extra ?? ''}vec3 sky(vec2 v,float y){${sky}}
void main(){vec3 col=sky(v,clamp((v.y-hor)/(1.-hor),0.,1.));vec3 fl=vec3(0.);for(int i=0;i<4;i++){vec2 d=(v-fp[i].xy)*vec2(asp,1.);float r=length(d);fl+=fc[i]*(exp(-r*7.)*.42+exp(-r*3.)*.12);}col+=fl/(1.+1.7*max(fl.r,max(fl.g,fl.b)));gl_FragColor=vec4(col,1.);}` }));
    dome.frustumCulled = false; dome.renderOrder = -10; back.extra.add(dome);
    const mat = new ShaderMaterial({ uniforms: uni, vertexShader: 'attribute vec3 color;varying vec3 vK;varying vec3 vN;varying vec3 vP;varying vec4 vC;void main(){vK=color;vN=normalize(normalMatrix*normal);vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);vC=gl_Position;}',
      fragmentShader: `${NOISE}${VORO}${FLASH}uniform float lit,asp,k;uniform vec3 base;varying vec3 vK;varying vec3 vN;varying vec3 vP;varying vec4 vC;vec3 skin(vec3 p,vec3 c,vec3 n){${skin}}
void main(){if(vK.r>1.5){gl_FragColor=vec4(mix(vec3(.20,.12,.18),vec3(1.05,.62,.22),smoothstep(0.,1.,.3+lit)),1.);return;}vec3 N=normalize(vN),c=skin((vP-base)/k,vK,N);
float key=clamp(dot(N,normalize(vec3(-.55,.62,.56)))*.62+.38,0.,1.),up=.5+.5*N.y;vec3 col=c*(${o.warm ?? 'vec3(1.,.80,.68)'}*key*.95+${o.cool ?? 'vec3(.36,.33,.62)'}*up*.42);col+=vec3(1.,.9,.85)*${(o.shine ?? 0).toFixed(2)}*pow(max(0.,dot(N,normalize(vec3(-.35,.5,.85)))),24.);
col+=c*vec3(1.,.5,.2)*lit*.12*max(0.,.4-N.y);vec2 v=vC.xy/vC.w*.5+.5;for(int i=0;i<4;i++){vec2 d=fp[i].xy-v;d.x*=asp;float r=length(d);col+=c*fc[i]*(.25+.75*max(0.,dot(normalize(vec3(d,.3)),N)))*exp(-r*2.1)*.8;}gl_FragColor=vec4(col,1.);}` });
    const town = new Mesh(merge(this.parts), mat); town.frustumCulled = false; back.extra.add(town); this.parts = [];
  }
}
/** Hill with a round top and a straight skirt, so its underside never shows on the home screen. */
export function mound(w: number, h: number, d: number): BufferGeometry {
  const g = new SphereGeometry(1, 28, 14), p = g.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), z = p.getZ(i); const y = p.getY(i); if (y < 0) { const l = Math.hypot(x, z) || 1; if (y > -0.99) { x /= l; z /= l; } } p.setXYZ(i, x * w, y < 0 ? y * 420 : y * h, z * d); }
  g.computeVertexNormals(); return g;
}
export const WINDOW = new Color(2, 2, 2);
