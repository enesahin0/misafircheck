/** Look "Kil Kasabası": a hand-made clay town at dusk. Everything is matt, soft and opaque; the board is a slab with pressed-in slots. */
import { BoxGeometry, CapsuleGeometry, Color, ConeGeometry, CylinderGeometry, ExtrudeGeometry, Group, LatheGeometry, Mesh, MeshBasicMaterial, MeshStandardMaterial, Path, PlaneGeometry, Shape, ShapeGeometry, SphereGeometry, Vector2, Vector3, type BufferGeometry, ShaderMaterial, CatmullRomCurve3, TubeGeometry } from 'three';
import { makeRng } from '../core/rng';
import { cityAt } from '../game/city';
import { PAINTS, TUBE_H, TUBE_W, symbolPath } from '../game/textures';
import { FLASH, NOISE } from '../gfx/glsl';
import { Trace, merge, paint, ringSolid } from '../gfx/trace';
import type { Look } from './look';
import './clay.css';

export function clayTown(): Look {
/* ---------- material: matt clay with thumb dents, made in the shader so no texture is needed ---------- */
function clay(color: string, o: { vertex?: boolean; scale?: number; bump?: number; light?: number } = {}): MeshStandardMaterial {
  const m = new MeshStandardMaterial({ color, vertexColors: !!o.vertex, roughness: 0.88, envMapIntensity: 0.35 }), f = (n: number) => n.toFixed(3);
  m.onBeforeCompile = (s) => {
    s.vertexShader = 'varying vec3 vCl;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvCl=position;');
    s.fragmentShader = `varying vec3 vCl;\n${NOISE}\nfloat dent(vec3 p){vec2 q=p.xy*${f(o.scale ?? 2.2)}+p.z*1.7;return vn(q)*.62+vn(q*2.3+4.)*.26+vn(vec2(q.x*3.+q.y*2.,q.y*7.-q.x*3.))*.06;}\n` + s.fragmentShader
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n{float h=dent(vCl);vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 g=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2);normal=normalize(abs(dt)*normal-g*${f(o.bump ?? 5)});}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\ndiffuseColor.rgb*=.93+.14*dent(vCl*1.3+9.);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\nfloat rimv=pow(1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.),2.5);totalEmissiveRadiance+=diffuseColor.rgb*(${f(o.light ?? 0.1)}+.22*rimv);`);
  };
  m.customProgramCacheKey = () => `clay${o.vertex}${o.scale}${o.bump}${o.light}`;
  return m;
}
/** soft lumps, so nothing looks machine made */
function lump(g: BufferGeometry, a: number, f = 2.3, seed = 0): BufferGeometry {
  const p = g.attributes.position, v = new Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = Math.sin(v.x * f + seed) * Math.cos(v.y * f * 1.2 + seed * 2) + Math.sin(v.z * f * 1.1 + v.x * f * 0.6 + seed * 3); v.multiplyScalar(1 + a * n * 0.5); p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals(); return g;
}
/** pillow: a cube blown up like a ball of clay pressed between two fingers */
function pillow(size: number, n: number, seg: number, seed: number): BufferGeometry {
  const g = new BoxGeometry(2, 2, 2, seg, seg, seg), p = g.attributes.position, nn = g.attributes.normal, v = new Vector3(), a = new Vector3(), at = (q: Vector3) => { const w = Math.pow(Math.abs(q.x) ** n + Math.abs(q.y) ** n + Math.abs(q.z) ** n, 1 / n); q.divideScalar(w); return w; };
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); at(v); a.set(Math.sign(v.x) * Math.abs(v.x) ** (n - 1), Math.sign(v.y) * Math.abs(v.y) ** (n - 1), Math.sign(v.z) * Math.abs(v.z) ** (n - 1)).normalize();
    const w = 1 + 0.018 * (Math.sin(v.x * 3 + seed) + Math.cos(v.y * 3.4 + seed * 1.7)); p.setXYZ(i, v.x * size * w, v.y * size * w, v.z * size * w); nn.setXYZ(i, a.x, a.y, a.z);
  }
  return g;
}

/* ---------- shells ---------- */
const candy = (css: string) => new Color(css).offsetHSL(0, 0.1, -0.055);
function pellet(i: number): BufferGeometry {
  const p = PAINTS[i], ring = p.symbol === 'ring', body = ring ? new Color('#e9e2f2') : candy(p.css), parts = [paint(pillow(0.465, 4.6, 12, i), body)];
  const dent = body.clone().lerp(new Color(p.dark), ring ? 0.25 : 0.55), front = 0.445;
  parts.push(paint(new CylinderGeometry(0.335, 0.32, 0.03, 32).rotateX(Math.PI / 2).translate(0, 0, front + 0.012), dent));
  if (ring) parts.push(paint(ringSolid(0.21, 0.095, 0.06, 0.028), '#3a4784').translate(0, 0, front + 0.06));
  else { const t = new Trace(); symbolPath(t as unknown as CanvasRenderingContext2D, p.symbol, 0.262); t.fill(); parts.push(...t.solids(() => 0.05, 0.03).map((q) => paint(q.g, '#fffaf0').translate(0, 0, front + 0.055))); }
  return merge(parts);
}
function secret(): BufferGeometry {
  const hook = new CatmullRomCurve3([[-0.14, 0.12], [-0.09, 0.22], [0.03, 0.245], [0.14, 0.17], [0.11, 0.055], [0.02, 0], [0, -0.07]].map(([x, y]) => new Vector3(x, y, 0)));
  return merge([paint(pillow(0.465, 4.6, 12, 3), '#5b5470'), paint(new TubeGeometry(hook, 22, 0.055, 8).translate(0, 0, 0.475), '#ffd98a'), paint(new SphereGeometry(0.068, 12, 8).translate(0, -0.19, 0.48), '#ffd98a')]);
}
const shells = { colors: PAINTS.map((_, i) => pellet(i)), hidden: secret(), mat: clay('#ffffff', { vertex: true, scale: 2.6, bump: 2, light: 0.17 }), hot: new MeshBasicMaterial({ color: new Color('#ffe2a0').multiplyScalar(2.6) }) };

/* ---------- slab and slots ---------- */
function rounded<T extends Path>(p: T, w: number, h: number, r: number): T { const x = w / 2, y = h / 2; p.moveTo(-x + r, -y); p.lineTo(x - r, -y); p.quadraticCurveTo(x, -y, x, -y + r); p.lineTo(x, y - r); p.quadraticCurveTo(x, y, x - r, y); p.lineTo(-x + r, y); p.quadraticCurveTo(-x, y, -x, y - r); p.lineTo(-x, -y + r); p.quadraticCurveTo(-x, -y, -x + r, -y); return p; }
const SW = TUBE_W + 0.02, SH = TUBE_H + 0.02;
/** a hand-rolled sausage of clay laid around the slot */
function sausage(): BufferGeometry {
  const pts = rounded(new Shape(), SW - 0.12, SH - 0.12, 0.46).getSpacedPoints(96).slice(0, -1).map((q) => new Vector3(q.x, q.y, 0));
  const g = new TubeGeometry(new CatmullRomCurve3(pts, true), 150, 0.115, 9, true), p = g.attributes.position, n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) { const k = 0.014 * (Math.sin(p.getX(i) * 7 + p.getY(i) * 5.3) + Math.sin(p.getY(i) * 11)); p.setXYZ(i, p.getX(i) + n.getX(i) * k, p.getY(i) + n.getY(i) * k, p.getZ(i) * 1.25 + n.getZ(i) * k); }
  g.computeVertexNormals(); return g;
}
const rimGeo = sausage(), hollowGeo = new ShapeGeometry(rounded(new Shape(), SW - 0.1, SH - 0.1, 0.46), 12), wetGeo = new ShapeGeometry(rounded(new Shape(), SW - 0.26, SH - 0.62, 0.34), 12), padGeo = new PlaneGeometry(SW + 1.2, SH + 1.2);
const AMBER = new Color('#ff9d1c'), RIM = new Color('#ecd6bf'), SLAB = '#d8bca4', dropG = (() => { const p: Vector2[] = []; for (let i = 0; i <= 18; i++) { const a = (i / 18) * Math.PI; p.push(new Vector2(Math.max(0.0005, 0.34 * Math.sin(a) * Math.sin(a / 2) ** 1.4), 0.4 * Math.cos(a))); } return new LatheGeometry(p.reverse(), 24); })();
const slabM = clay(SLAB, { scale: 0.62, bump: 4.5, light: 0.05 }), postM = clay('#c98363', { scale: 2, bump: 6 }), beadM = clay('#f3cf7a', { scale: 2, bump: 4 }), dropM = clay('#4bb4ea', { scale: 2, bump: 2, light: 0.25 }), leafM = clay('#7fae7c', { scale: 2, bump: 5 }), petalM = clay('#f5e3cf', { scale: 2, bump: 4 }), buttonM = clay('#e9b04f', { scale: 2, bump: 4 });

/* ---------- town ---------- */
const TOWN = `uniform vec3 a,b,c;uniform float lit,asp,k;varying vec3 vK;varying vec3 vN;varying vec3 vP;varying vec4 vC;`;
const townMat = (u: Record<string, { value: unknown }>) => new ShaderMaterial({ uniforms: u, vertexShader: 'attribute vec3 color;varying vec3 vK;varying vec3 vN;varying vec3 vP;varying vec4 vC;void main(){vK=color;vN=normalize(normalMatrix*normal);vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);vC=gl_Position;}',
  fragmentShader: `${NOISE}${FLASH}${TOWN}
void main(){vec3 q=vP/k;vec2 e=q.xy*.055+q.z*.031;float h=vn(e)*.6+vn(e*2.7+3.)*.4;vec3 N=normalize(vN);vec3 sx=dFdx(vP),sy=dFdy(vP),r1=cross(sy,N),r2=cross(N,sx);float dt=dot(sx,r1);N=normalize(abs(dt)*N-sign(dt)*(dFdx(h)*r1+dFdy(h)*r2)*9.*k);
if(vK.r>1.5){gl_FragColor=vec4(mix(vec3(.16,.13,.22),vec3(1.05,.62,.22),smoothstep(0.,1.,.25+lit)),1.);return;}
float key=clamp(dot(N,normalize(vec3(-.55,.62,.56)))*.62+.38,0.,1.),up=.5+.5*N.y;vec3 col=vK*(vec3(1.,.80,.66)*key*.92+vec3(.34,.33,.62)*up*.42)*(.94+.12*h);
col+=vK*vec3(1.,.5,.2)*lit*.12*max(0.,-N.y+.4);vec2 v=vC.xy/vC.w*.5+.5;for(int i=0;i<4;i++){vec2 d=fp[i].xy-v;d.x*=asp;float r=length(d);col+=vK*fc[i]*(.25+.75*max(0.,dot(normalize(vec3(d,.3)),N)))*exp(-r*2.1)*.9;}
gl_FragColor=vec4(col,1.);}` });
const HOUSE = ['#c9826a', '#d3b58e', '#8d9cc4', '#c99a5c', '#b98aa6', '#94ad95'], ROOF = ['#7f4a58', '#5f5a8a', '#8f5545', '#4f6f7f'];
const MARK: Record<string, string> = { cappadocia: '#e0b48c', newyork: '#d9b98a', london: '#d8a765', paris: '#c98a5a', sanfrancisco: '#d9694f', rome: '#dcb98c', istanbul: '#cfc4d6', berlin: '#c9c6d2', barcelona: '#d8a66a', tokyo: '#dd6a52', rio: '#8fae86', sydney: '#e8e0d6', dubai: '#c4b6d4' };

return {
  id: 'clay', burst: { wide: 1.35, many: 0.85, puff: 1, light: 0, inner: '#f6dcb8', tips: ['#f3c9a0', '#e98b62', '#fff0d8'] }, shells, bead: beadM,
  light: { key: ['#ffe9cf', 2.15], hemi: ['#d5cdf5', '#8a5c5a', 1.05], rim: ['#b9a6ff', 0.5], env: 0.45, bloom: 0.16, flash: 0.3 },
  ground: `void main(){vec3 c;if(v.y>wl){c=texture2D(bg,v).rgb;}else{float d=(wl-v.y)/wl;vec2 p=vec2(v.x*asp*7.,v.y*7.);float h=vn(p)*.6+vn(p*2.6+3.)*.4,h2=vn(p+vec2(.05,-.07))*.6+vn(p*2.6+3.+vec2(.13,-.18))*.4;vec3 g=mix(vec3(.115,.190,.165),vec3(.050,.085,.105),smoothstep(0.,.95,d));c=g*(1.+(h-h2)*1.7)+boom*.035*exp(-d*3.);float e=smoothstep(.36,.0,d+(h-.5)*.10);c=mix(c,texture2D(bg,v).rgb*mix(.6,1.,e),e);}gl_FragColor=vec4(c,1.);}`,
  dress(back, { index, vw, vh, camZ, eye }) {
    for (const o of [back.sky, back.far, back.near, back.haze, back.lamps, back.mark]) if (o) o.visible = false;
    const city = cityAt(index), rng = makeRng(index * 331 + 11), pastel = (css: string, to: string, t: number) => new Color(css).lerp(new Color(to), t), u = back.u;
    u.a.value.copy(pastel(city.sky[0], '#3b3c7c', 0.8)); u.b.value.copy(pastel(city.sky[1], '#8a68a6', 0.78)); u.c.value.copy(pastel(city.sky[2], '#f0a184', 0.6)).multiplyScalar(0.86);
    const Z = camZ * 1.55, s = camZ / (camZ + Z), k = Math.min(vw, vh * 0.62) / 390, K = k / s, uni = { ...u, ...back.flash, k: { value: K } };
    const sky = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: uni, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: `${NOISE}${FLASH}varying vec2 v;uniform float asp,hor;uniform vec3 a,b,c;
float hgt(vec2 p){float w=vn(vec2(p.x*1.1,p.y*2.))*1.6;return vn(vec2(p.x*1.5+w,p.y*9.+w*2.))*.7+vn(vec2(p.x*4.,p.y*26.+w*5.))*.3;}
void main(){float y=clamp((v.y-hor)/(1.-hor),0.,1.);vec2 p=vec2(v.x*asp*2.2,v.y*2.2);float h=hgt(p),h2=hgt(p+vec2(-.012,.02));float yy=clamp(y+(h-.5)*.10,0.,1.);
vec3 col=mix(c,b,smoothstep(.02,.45,yy));col=mix(col,a,smoothstep(.36,.95,yy));col*=1.+(h-h2)*.75;vec3 fl=vec3(0.);for(int i=0;i<4;i++){vec2 d=(v-fp[i].xy)*vec2(asp,1.);float r=length(d);fl+=fc[i]*(exp(-r*7.)*.42+exp(-r*3.)*.13);}col+=fl/(1.+1.6*max(fl.r,max(fl.g,fl.b)));gl_FragColor=vec4(col,1.);}` }));
    sky.frustumCulled = false; sky.renderOrder = -10; back.extra.add(sky);
    const parts: BufferGeometry[] = [], put = (g: BufferGeometry, col: string | Color, x: number, y: number, z: number) => { parts.push(paint(g.scale(K, K, K).translate(x * K, (y + 9) * K - eye, z * K - Z), col)); };
    const half = vw / 2 / k + 60, hill = (x: number, w: number, h: number, z: number, col: string, sink = 0) => put(lump(new SphereGeometry(1, 48, 28), 0.02, 3, x).scale(w, h + sink, w * 0.42), col, x, -sink, z);
    put(new PlaneGeometry(half * 4, 400), '#5f8f7c', 0, -178, -72); // the meadow behind the hills, so no sky shows between them
    // far hills, then two rows of near hills; the board hides everything below about 52
    for (let x = -half; x < half; x += 95 + rng() * 40) hill(x, 95 + rng() * 45, 78 + rng() * 26, -190, rng() < 0.5 ? '#7c6fa0' : '#8a769f');
    const tops: [number, number, number][] = [];
    for (let x = -half; x < half; x += 70 + rng() * 25) { const h = 52 + rng() * 14; hill(x, 84 + rng() * 24, h, -70, ['#6f9a80', '#7aa27a', '#64907f'][Math.floor(rng() * 3)], 90); tops.push([x, h, -70]); }
    hill(0, 175, 60, -30, '#83a878', 130);
    const house = (x: number, y: number, z: number, m: number) => {
      const w = (18 + rng() * 7) * m, h = (22 + rng() * 14) * m, col = HOUSE[Math.floor(rng() * 6)], roof = ROOF[Math.floor(rng() * 4)];
      put(pillow(0.5, 7, 6, x).scale(w, h, w * 0.9), col, x, y + h / 2 - 2, z);
      if (rng() < 0.7) put(lump(new ConeGeometry(w * 0.82, w * 0.75, 18, 3), 0.03, 0.3, x), roof, x, y + h + w * 0.3, z); else put(new SphereGeometry(w * 0.6, 18, 10).scale(1, 0.8, 1), roof, x, y + h - 2, z);
      const win = new Color(2, 2, 2); for (const q of h > 24 * m ? [0.36, 0.72] : [0.52]) for (const e of [-1, 1]) if (rng() < 0.85) put(pillow(0.5, 4, 3, 1).scale(3.6 * m, 4.6 * m, 2), win, x + e * w * 0.22, y + h * q, z + w * 0.45);
    };
    tops.forEach(([x, h]) => { for (let q = 0; q < 2 + Math.floor(rng() * 2); q++) { const px = x + (q - 0.8) * (26 + rng() * 6); if (Math.abs(px) > 62) house(px, h - 4 - Math.abs(px - x) * 0.18, -44 + q * 5, 1); } });
    for (let x = -half; x < half; x += 34 + rng() * 40) if (Math.abs(x) > 58) { const y = 44 + rng() * 6; put(new CylinderGeometry(1.8, 2.4, 14, 8), '#7a5548', x, y + 5, -18); put(lump(new SphereGeometry(8 + rng() * 3, 16, 12), 0.08, 0.5, x).scale(1, 1.15, 1), rng() < 0.6 ? '#5d8f74' : '#c98a72', x, y + 17, -18); }
    // the landmark, kneaded from the same drawing the game already has
    const t = new Trace(); t.fillStyle = t.strokeStyle = 'stone'; city.landmark(t as unknown as CanvasRenderingContext2D, 'lit'); t.parts.forEach((p) => { if (!p.fill) p.width = Math.max(3.4, p.width * 1.6); });
    const main = new Color(MARK[city.id] ?? '#d9b98a'), S = 0.94;
    t.solids((w, st) => (st === 'lit' ? 24 : Math.max(5, Math.min(22, w * 0.7))), 1.5).forEach((p, i) => put(p.g.rotateY(-0.28).scale(S, S, S), p.style === 'lit' ? new Color(2, 2, 2) : main.clone().offsetHSL(0, 0, (i % 3 - 1) * 0.035), 0, 52, 4));
    // clouds and moon
    const puff = (x: number, y: number, m: number, col: string) => { for (const [dx, dy, r] of [[-15, -1, 9], [-4, 4, 13], [10, 2, 10.5], [20, -2, 7]]) put(lump(new SphereGeometry(r * m, 18, 12), 0.05, 0.4, dx).scale(1.12, 0.86, 0.7), col, x + dx * m, y + dy * m, -260); };
    const sideX = Math.min(half - 70, 175); puff(-sideX * 1.3, 176, 1.2, '#c79bb4'); puff(sideX * 1.35, 238, 1.05, '#b08db8');
    const moon = new Shape(); moon.absarc(0, 0, 15, 0.6, Math.PI * 2 - 0.6, false); moon.absarc(9.5, 0, 9.4, Math.PI * 2 - 1.15, 1.15, true); put(new ExtrudeGeometry(moon, { depth: 5, bevelSize: 1.6, bevelThickness: 1.6, bevelSegments: 3, curveSegments: 20 }).rotateZ(-0.45), '#f3dda6', -sideX * 1.0, 236, -260);
    const town = new Mesh(merge(parts), townMat(uni)); town.frustumCulled = false; back.extra.add(town);
  },
  tube(wet) {
    const group = new Group(), rimM = clay('#ffffff', { scale: 1.6, bump: 2.6, light: 0.08 }), rim = new Mesh(rimGeo, rimM);
    const holeM = new ShaderMaterial({ uniforms: { tint: { value: new Color() }, g: { value: 0 }, boom: { value: new Color() } }, vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `${NOISE}varying vec2 p;uniform vec3 tint,boom;uniform float g;void main(){vec2 d=vec2(${(SW / 2 - 0.1).toFixed(3)}-abs(p.x),${(SH / 2 - 0.1).toFixed(3)}-abs(p.y));float sh=smoothstep(.0,.42,min(d.x+max(0.,p.x)*.5,${(SH / 2 - 0.1).toFixed(3)}-p.y));vec3 c=mix(vec3(.105,.048,.075),vec3(.185,.090,.120),sh)*(.92+.16*vn(p*3.));gl_FragColor=vec4(mix(c,tint*.42,g*.45)+boom*.02,1.);}` });
    const hole = new Mesh(hollowGeo, holeM); hole.position.z = -0.52; rim.position.z = -0.4; rim.castShadow = rim.receiveShadow = true;
    const padM = new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { tint: { value: new Color() }, g: { value: 0 } }, vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 p;uniform vec3 tint;uniform float g;void main(){vec2 d=abs(p)-vec2(${(SW / 2 - 0.46).toFixed(3)},${(SH / 2 - 0.46).toFixed(3)});float r=length(max(d,0.))-.46;float a=smoothstep(.56,.02,r);gl_FragColor=vec4(tint*1.1,a*a*g*.85);}` });
    const pad = new Mesh(padGeo, padM); pad.position.z = -0.53; pad.renderOrder = 1;
    const sheetM = new MeshBasicMaterial({ color: '#3f95d8', transparent: true, opacity: 0.42, depthWrite: false }), sheet = new Mesh(wetGeo, sheetM), drop = new Mesh(dropG, dropM), tide = new Color('#5aa9dc');
    sheet.position.set(0, -0.2, 0.53); sheet.renderOrder = 3; drop.position.set(0, SH / 2 - 0.2, 0.35); drop.castShadow = true; sheet.visible = drop.visible = wet; group.add(pad, hole, rim, sheet, drop);
    return { group, update(v) {
      // the shared hint colour is cream and would vanish on a cream rim: show it as strong amber here
      const hint = v.tint.g > 0.8 && v.tint.b < 0.7, f = hint ? { ...v, tint: AMBER } : v, g = Math.min(1, v.glow * (hint ? 2.1 : 1)); rimM.color.copy(RIM).lerp(tide, f.wet).lerp(f.tint, g); rimM.emissive.copy(f.tint).multiplyScalar(g * 0.55); padM.uniforms.g.value = g; padM.uniforms.tint.value.copy(f.tint); pad.visible = g > 0.01; holeM.uniforms.g.value = g; holeM.uniforms.tint.value.copy(f.tint); holeM.uniforms.boom.value.copy(f.boom);
      sheet.visible = drop.visible = f.wet > 0.001; sheetM.opacity = 0.42 * f.wet; drop.scale.setScalar(Math.max(0.001, f.wet * (1 + 0.05 * Math.sin(f.time * 3 + f.index))));
    } };
  },
  rack(c) {
    const { s, cx, top, rowH, gap } = c, rows = c.perRow.length, w = Math.min(c.vw - 10, c.wide + 0.55 * s), y0 = top - 0.5 * s, y1 = top + rows * rowH + (rows - 1) * gap + 0.48 * s, W = w / s, H = (y1 - y0) / s;
    // wobbly outline: cut with a thumb, not with a ruler
    const out = rounded(new Shape(), W, H, 0.62).getSpacedPoints(120), sh = new Shape(out.map((p, i) => { const q = 1 + 0.0045 * Math.sin(i * 0.9) + 0.004 * Math.cos(i * 0.37); return new Vector2(p.x * q, p.y * q); }));
    c.add(new ExtrudeGeometry(sh, { depth: 0.5, bevelSize: 0.16, bevelThickness: 0.16, bevelOffset: -0.16, bevelSegments: 5, curveSegments: 8 }), slabM, cx, (y0 + y1) / 2, -1.22);
    const x0 = cx - w / 2 + 0.34 * s, x1 = cx + w / 2 - 0.34 * s;
    for (const x of [x0, x1]) { c.add(new CapsuleGeometry(0.15, 0.85, 6, 16), postM, x, y0 - 0.2 * s, -0.85); c.add(lump(new SphereGeometry(0.25, 20, 14), 0.06, 6, x), buttonM, x, y0 - 0.74 * s, -0.85); }
    // small decoration in the free corners only
    const flower = (x: number, y: number, m: number) => { for (let i = 0; i < 5; i++) { const a = i * 1.257 + 0.3; c.add(new SphereGeometry(0.1 * m, 12, 8).scale(1, 1, 0.5), petalM, x + Math.cos(a) * 0.12 * m * s, y + Math.sin(a) * 0.12 * m * s, -0.54); } c.add(new SphereGeometry(0.08 * m, 12, 8).scale(1, 1, 0.8), buttonM, x, y, -0.48); };
    if (rows > 1 && c.perRow[1] < c.perRow[0]) { const y = y1 - 0.5 * s; for (const [q, x] of [[1, cx - w / 2 + 0.52 * s], [-1, cx + w / 2 - 0.52 * s]]) { for (const e of [0.35, -0.75]) c.add(new SphereGeometry(0.17, 14, 8).scale(1.5, 0.62, 0.4).rotateZ(e * q), leafM, x + q * 0.12 * s * (e > 0 ? 1.7 : -0.4), y + (e > 0 ? -0.02 : 0.2) * s, -0.55); flower(x, y - 0.08 * s, 1.15); } }
    return { rope: { x0, x1, y: y0 - 0.5 * s } };
  },
};
}
