/** Look "Kadife Kutu": the board is an open lacquer box lined with emerald velvet; shells lie in it like bonbons. */
import { BufferGeometry, Color, ExtrudeGeometry, Group, LatheGeometry, Mesh, MeshBasicMaterial, MeshStandardMaterial, Path, PlaneGeometry, Points, ShaderMaterial, Shape, ShapeGeometry, TubeGeometry, CatmullRomCurve3, Vector2, Vector3, AdditiveBlending } from 'three';
import { TUBE_H, TUBE_W } from '../game/textures';
import { dropGeometry, dropMaterial, shells } from '../gfx/props';
import type { Look } from './look';
import './velvet.css';

export function velvetBox(): Look {
/** Rectangle with art-deco stepped corners. */
function deco<T extends Path>(p: T, w: number, h: number, k: number): T {
  const x = w / 2, y = h / 2, c: [number, number][] = [[-x + 2 * k, y], [x - 2 * k, y], [x - 2 * k, y - k], [x - k, y - k], [x - k, y - 2 * k], [x, y - 2 * k], [x, -y + 2 * k], [x - k, -y + 2 * k], [x - k, -y + k], [x - 2 * k, -y + k], [x - 2 * k, -y], [-x + 2 * k, -y], [-x + 2 * k, -y + k], [-x + k, -y + k], [-x + k, -y + 2 * k], [-x, -y + 2 * k], [-x, y - 2 * k], [-x + k, y - 2 * k], [-x + k, y - k], [-x + 2 * k, y - k]];
  c.forEach(([a, b], i) => (i ? p.lineTo(a, b) : p.moveTo(a, b))); p.closePath(); return p;
}
/** Flat frame between two stepped rectangles. */
function band(w: number, h: number, k: number, t: number, depth: number, bevel: number): BufferGeometry {
  const s = deco(new Shape(), w, h, k); s.holes.push(deco(new Path(), w - 2 * t, h - 2 * t, k));
  const g = new ExtrudeGeometry(s, { depth, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 2 }); g.translate(0, 0, -depth / 2); return g;
}
/** Velvet has no gloss: colour, a soft lighter nap where it turns away, and stuffing drawn into the normal. */
function velvet(color: string, kind: 'quilt' | 'roll' | 'groove'): MeshStandardMaterial {
  const m = new MeshStandardMaterial({ color, roughness: 1, envMapIntensity: 0.12 });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;\nfloat nap(vec2 p){return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453);}');
    if (kind === 'quilt') s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
vec2 qd=vec2(vO.x+vO.y,vO.x-vO.y)/1.05,qf=fract(qd)-.5;vec2 qt=sign(qf)*pow(abs(qf)*2.,vec2(4.));normal=normalize(normal+vec3((qt.x+qt.y),(qt.x-qt.y),0.)*.42);
float seam=min(.5-abs(qf.x),.5-abs(qf.y));diffuseColor.rgb*=.62+.38*smoothstep(.0,.07,seam);`);
    if (kind === 'groove') s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
vec2 gd=abs(vO.xy)-vec2(${(GW / 2 - 0.4).toFixed(3)},${(GH / 2 - 0.4).toFixed(3)});float sd=length(max(gd,0.))+min(max(gd.x,gd.y),0.)-.4;diffuseColor.rgb*=mix(.35,1.,smoothstep(0.,.42,-sd))*mix(.72,1.,smoothstep(${(GH / 2).toFixed(2)},${(GH / 2 - 1).toFixed(2)},vO.y));`);
    s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float vv=clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.);totalEmissiveRadiance+=diffuseColor.rgb*(1.1*pow(1.-vv,1.6)+.10*nap(vO.xy*46.));`);
  };
  m.customProgramCacheKey = () => `velvet-${kind}`; return m;
}
/** the groove is a little narrower than the slot and closed all round, like the bed of a praline */
const GW = TUBE_W - 0.1, GH = TUBE_H - 0.42, GY = -0.13;
const oval = (w: number, h: number, r: number): [number, number][] => { const o: [number, number][] = []; for (const [cx, cy, a] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let i = 0; i <= 6; i++) { const t = ((a + i / 6) * Math.PI) / 2; o.push([cx * (w / 2 - r) + Math.cos(t) * r, cy * (h / 2 - r) + Math.sin(t) * r]); } return o; };
const fillOf = (w: number, h: number, r: number) => new ShapeGeometry(new Shape(oval(w, h, r).map(([x, y]) => new Vector2(x, y))), 1);
const ringOf = (w: number, h: number, r: number, t: number) => new TubeGeometry(new CatmullRomCurve3(oval(w, h, r).map(([x, y]) => new Vector3(x, y, 0)), true, 'catmullrom', 0.1), 150, t, 10, true);
const rollGeo = ringOf(GW, GH, 0.42, 0.115), pipeGeo = ringOf(GW - 0.2, GH - 0.2, 0.34, 0.022), fillGeo = fillOf(GW, GH, 0.4), waterGeo = fillOf(GW - 0.16, GH - 0.55, 0.32), padGeo = new PlaneGeometry(GW + 1.2, GH + 1.2);

const gold = new MeshStandardMaterial({ color: '#ecc463', metalness: 0.6, roughness: 0.4, envMapIntensity: 0.9 });
const lacquer = new MeshStandardMaterial({ color: '#07130f', roughness: 0.34, envMapIntensity: 0.35 });
const lining = velvet('#0c4134', 'quilt');
const rollRest = new Color('#14604c'), pipeRest = new Color('#8a6a30');
const lampMat = new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { px: { value: 3 } }, vertexShader: 'uniform float px;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=px;}', fragmentShader: 'void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.,.72,.36)*1.1*smoothstep(1.,.2,d),1.);}' });

/** little turned finial that holds the fuse */
const POST = [[0.001, 0], [0.15, 0], [0.15, 0.06], [0.09, 0.1], [0.055, 0.2], [0.05, 0.42], [0.09, 0.47], [0.05, 0.5], [0.13, 0.6], [0.15, 0.69], [0.12, 0.78], [0.05, 0.85], [0.001, 0.87]].map(([x, y]) => new Vector2(x, y));

return {
  id: 'velvet', burst: { shape: 'ray', many: 2.4, wide: 1.15, light: 0.7, inner: '#ffd98a', tips: ['#ffe9b0', '#ffd070', '#fff6dc'] }, shells, bead: gold,
  light: { key: ['#fff1dc', 2.4], hemi: ['#d5e6ff', '#3a3020', 0.75], rim: ['#ffe2b0', 0.5], env: 1, bloom: 0.2, flash: 0.3 },
  // below the shore: a quiet art-deco paper of fans, almost the colour of the ground itself
  ground: `vec3 fan(vec2 p){float w=.115,h=w*.5,row=floor(p.y/h),best=0.;for(int k=0;k<3;k++){float r=row+1.-float(k);vec2 c=vec2((floor(p.x/w+.5*mod(r,2.))+.5-.5*mod(r,2.))*w,r*h+h);float d=length(vec2(p.x-c.x,p.y-c.y))/(w*.5);if(d<1.&&p.y<=c.y){best=max(smoothstep(.93,.97,d),.55*smoothstep(.90,.97,cos(d*21.)));}if(d<1.&&p.y<=c.y)break;}return vec3(.75,.55,.24)*best*.035+vec3(1.,.72,.34)*.35*smoothstep(.0022,.0008,abs(p.y-.004));}
void main(){vec3 c=texture2D(bg,v).rgb;float d=max(0.,(wl-v.y)/wl);
vec2 q=vec2((v.x-.5)*asp,v.y-wl);float a=atan(q.x,max(q.y,.001));float ray=smoothstep(.90,.99,abs(fract(a*5.2)-.5)*2.);c+=vec3(.9,.62,.28)*.012*ray*smoothstep(.05,.2,length(q))*step(wl,v.y)*smoothstep(.62,.2,q.y);
c*=mix(.42,1.,smoothstep(wl-.01,wl+.15,v.y));c*=1.-.55*smoothstep(.34,.5,abs(v.x-.5))*smoothstep(wl+.06,wl,v.y);if(v.y<wl+.004)c=mix(vec3(.010,.022,.020),vec3(.004,.009,.009),smoothstep(0.,.9,d))+fan(vec2((v.x-.5)*asp,wl-v.y))*smoothstep(1.,.05,d)+boom*.03*exp(-d*3.);gl_FragColor=vec4(c,1.);}`,
  dress(back) {
    const { u } = back, tint = u.c.value.clone();
    u.a.value.set('#02040c'); u.b.value.set('#061022'); u.c.value.set('#0c2030').lerp(tint, 0.3);
    back.near.visible = back.lamps.visible = false; lampMat.uniforms.px.value = Math.max(2, back.target.height / 420);
    const dots = new Points(back.lamps.geometry, lampMat); dots.frustumCulled = false; back.extra.add(dots);
  },
  tube(wet) {
    const group = new Group(), rollM = velvet('#fff', 'roll'), pipeM = gold.clone(), fillM = velvet('#0a3029', 'groove');
    const padM = new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { tint: { value: new Color() }, a: { value: 0 } }, vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 p;uniform vec3 tint;uniform float a;void main(){vec2 d=abs(p)-vec2(${(GW / 2 - 0.4).toFixed(3)},${(GH / 2 - 0.4).toFixed(3)});float r=length(max(d,0.))-.42;gl_FragColor=vec4(tint,a*max(0.,exp(-max(r,0.)*4.5)-.06));}` });
    const pad = new Mesh(padGeo, padM), fill = new Mesh(fillGeo, fillM), roll = new Mesh(rollGeo, rollM), pipe = new Mesh(pipeGeo, pipeM);
    pad.position.set(0, GY, -0.5); fill.position.set(0, GY, -0.46); roll.position.set(0, GY, -0.44); pipe.position.set(0, GY, -0.38); roll.scale.z = 1.7; pad.renderOrder = 1;
    fill.receiveShadow = roll.receiveShadow = true;
    const waterM = new MeshBasicMaterial({ color: '#2b8fe6', transparent: true, opacity: 0.6, depthWrite: false }), water = new Mesh(waterGeo, waterM), drop = new Mesh(dropGeometry, dropMaterial); water.position.set(0, GY - 0.2, 0.55); water.renderOrder = 3; drop.position.set(0, 0.1, 0.8);
    group.add(pad, fill, roll, pipe, water, drop);
    return { group, update(f) {
      const g = Math.min(1, f.glow); rollM.color.copy(rollRest).lerp(f.tint, g * 0.75); rollM.emissive.copy(f.tint).multiplyScalar(g * 0.35);
      pipeM.color.copy(pipeRest).lerp(f.tint, g); pipeM.emissive.copy(f.tint).multiplyScalar(g * 1.1); padM.uniforms.a.value = g * 0.8; (padM.uniforms.tint.value as Color).copy(f.tint);
      water.visible = drop.visible = wet && f.wet > 0.001; waterM.opacity = 0.6 * f.wet; drop.scale.setScalar(Math.max(0.001, f.wet));
    } };
  },
  rack(c) {
    const { s, cx, top, rowH, gap } = c, h = c.perRow.length * rowH + (c.perRow.length - 1) * gap, y0 = top - 0.12 * s, y1 = top + h + 0.42 * s, w = Math.min(c.vw - 6, c.wide + 0.74 * s) / s, H = (y1 - y0) / s, cy = (y0 + y1) / 2, k = 0.13;
    c.add(new ShapeGeometry(deco(new Shape(), w - 0.2, H - 0.2, k)), lining, cx, cy, -0.56);
    c.add(band(w, H, k, 0.26, 0.7, 0.05), lacquer, cx, cy, -0.5);
    c.add(band(w - 0.02, H - 0.02, k, 0.11, 0.16, 0.035), gold, cx, cy, -0.12);
    c.add(band(w - 0.42, H - 0.42, k, 0.055, 0.7, 0.02), gold, cx, cy, -0.46);
    const px = (w / 2 - 0.42) * s, y = y0 - 0.62 * s;
    for (const q of [-1, 1]) { c.add(new LatheGeometry(POST, 24), gold, cx + q * px, y0, -0.4); }
    return { rope: { x0: cx - px, x1: cx + px, y } };
  },
};
}
