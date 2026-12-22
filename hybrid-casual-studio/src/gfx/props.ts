/** Models of the launch rack: shells, glass mortars, brass fittings, wooden shelves, bulbs and the fuse rope. All sizes in shells. */
import { AdditiveBlending, BoxGeometry, BufferGeometry, CanvasTexture, CapsuleGeometry, CatmullRomCurve3, Color, ConeGeometry, CylinderGeometry, DoubleSide, LatheGeometry, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, RepeatWrapping, SRGBColorSpace, ShaderMaterial, SphereGeometry, TorusGeometry, TubeGeometry, Vector2, Vector3 } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { PAINTS, TUBE_H, TUBE_W, symbolPath } from '../game/textures';
import { NOISE } from './glsl';
import { Trace, merge, paint, ringSolid } from './trace';

const noUv = (g: BufferGeometry, c: string | Color, k = 1) => paint(g, c, k);
/** Screen lights bleach colours, so the 3D candy starts a little deeper than the flat palette. */
const rich = (css: string, white: boolean) => { const c = new Color(css); return white ? c.multiplyScalar(0.8) : c.offsetHSL(0, 0.12, -0.07); };
/** A glossy bonbon-like firework shell with its symbol raised on the front and the back. */
function shellGeometry(i: number): BufferGeometry {
  const p = PAINTS[i], parts = [noUv(new RoundedBoxGeometry(0.93, 0.9, 0.93, 5, 0.25), rich(p.css, p.symbol === 'ring'))];
  const sym = (): BufferGeometry[] => {
    const col = p.symbol === 'ring' ? '#33457f' : '#ffffff';
    if (p.symbol === 'ring') return [noUv(ringSolid(0.235, 0.115, 0.05, 0.015), col)];
    const t = new Trace(); symbolPath(t as unknown as CanvasRenderingContext2D, p.symbol, 0.27); t.fill();
    return t.solids(() => 0.05, 0.015).map((q) => noUv(q.g, col));
  };
  const band = new TorusGeometry(0.33, 0.012, 6, 40).translate(0, 0, 0.455);
  parts.push(noUv(band, p.dark), ...sym().map((g) => g.translate(0, 0, 0.465)));
  return merge(parts);
}
function mysteryGeometry(): BufferGeometry {
  const hook = new CatmullRomCurve3([[-0.13, 0.12], [-0.08, 0.21], [0.03, 0.235], [0.13, 0.17], [0.11, 0.06], [0.02, 0], [0, -0.07]].map(([x, y]) => new Vector3(x, y, 0)));
  return merge([noUv(new RoundedBoxGeometry(0.93, 0.9, 0.93, 5, 0.25), '#3a4274'), noUv(new TubeGeometry(hook, 24, 0.045, 8).translate(0, 0, 0.47), '#ffe2a0'), noUv(new SphereGeometry(0.055, 12, 8).translate(0, -0.18, 0.475), '#ffe2a0')]);
}
export const shells = { colors: PAINTS.map((_, i) => shellGeometry(i)), hidden: mysteryGeometry(), mat: new MeshPhysicalMaterial({ vertexColors: true, roughness: 0.38, clearcoat: 1, clearcoatRoughness: 0.07, envMapIntensity: 0.42 }), hot: new MeshBasicMaterial({ color: new Color('#ffe9b8').multiplyScalar(3.2) }) };
// lit from inside, like boiled sugar
shells.mat.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', 'float vv=clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.);totalEmissiveRadiance+=diffuseColor.rgb*(.16+.34*pow(1.-vv,2.))+vec3(.10,.22,.26)*step(.95,diffuseColor.g)*step(.95,diffuseColor.b);'); };

const R = TUBE_W / 2, H = TUBE_H, bottom = -H / 2 + 0.1;
const profile = (r: number) => { const p: Vector2[] = [new Vector2(0.001, bottom)]; for (let i = 1; i <= 8; i++) { const a = (i / 8) * Math.PI / 2; p.push(new Vector2(r - 0.34 + Math.sin(a) * 0.34, bottom + 0.34 - Math.cos(a) * 0.34)); } p.push(new Vector2(r, H / 2 - 0.12)); return p; };
export const glassGeometry = new LatheGeometry(profile(R), 40);
export const waterGeometry = new LatheGeometry([...profile(R - 0.05).slice(0, -1), new Vector2(R - 0.05, H / 2 - 0.55), new Vector2(0.001, H / 2 - 0.5)], 32);
export function glassMaterial(): ShaderMaterial {
  return new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { glow: { value: new Color(0) }, boom: { value: new Color(0) }, wet: { value: 0 } },
    vertexShader: 'varying vec3 n;varying vec3 v;varying float y;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);y=position.y;gl_Position=projectionMatrix*m;}',
    fragmentShader: `varying vec3 n;varying vec3 v;varying float y;uniform vec3 glow,boom;void main(){vec3 N=normalize(n);float f=pow(1.-abs(dot(N,normalize(v))),2.4);float s=smoothstep(.13,.0,abs(N.x+.60))*smoothstep(-2.1,-1.6,y)*smoothstep(2.2,1.7,y)+.45*smoothstep(.05,.0,abs(N.x-.70))*smoothstep(-1.2,.4,y);
vec3 col=mix(vec3(.45,.62,1.),vec3(.86,.94,1.),f)*(.18+f*1.0)+vec3(1.,.97,.9)*s*.85;float a=.045+f*.58+s*.42;col+=glow*(.25+f*1.6)+boom*(f*1.3+s*.6);a=clamp(a+max(glow.r,max(glow.g,glow.b))*(.10+f*.4),0.,.96);gl_FragColor=vec4(col,a);}` });
}
export const brass = new MeshStandardMaterial({ color: '#f0ad4c', metalness: 1, roughness: 0.27, envMapIntensity: 1.5 });
export const brassGeometry = merge([new TorusGeometry(R + 0.015, 0.075, 12, 44).rotateX(Math.PI / 2).translate(0, H / 2 - 0.1, 0), new TorusGeometry(R + 0.005, 0.035, 8, 44).rotateX(Math.PI / 2).translate(0, H / 2 - 0.3, 0), new CylinderGeometry(0.42, 0.56, 0.2, 40).translate(0, -H / 2 + 0.08, 0), new TorusGeometry(0.55, 0.05, 10, 40).rotateX(Math.PI / 2).translate(0, -H / 2 + 0.03, 0)].map((g) => noUv(g, '#fff')));

export function waterMaterial(): ShaderMaterial {
  return new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, alpha: { value: 1 } }, vertexShader: 'varying vec3 p;varying vec3 n;varying vec3 v;void main(){p=position;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
    fragmentShader: `${NOISE}varying vec3 p;varying vec3 n;varying vec3 v;uniform float t,alpha;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),1.6);vec2 q=vec2(n.x*2.2,p.y*1.6-t*.25);float w=fbm(q*1.7+fbm(q+t*.15));float b=smoothstep(.93,.97,vn(vec2(n.x*9.,p.y*7.-t*1.3)));vec3 c=mix(vec3(.02,.16,.42),vec3(.10,.50,.85),smoothstep(.3,.75,w));c+=vec3(.5,.85,1.)*(f*.55+b*.7+smoothstep(1.7,1.82,p.y)*.55);gl_FragColor=vec4(c,(.66+f*.3)*alpha);}` });
}
export const dropGeometry = (() => { const p: Vector2[] = []; for (let i = 0; i <= 20; i++) { const a = (i / 20) * Math.PI; p.push(new Vector2(Math.max(0.0005, 0.3 * Math.sin(a) * Math.sin(a / 2) ** 1.4), 0.34 * Math.cos(a))); } return new LatheGeometry(p.reverse(), 28); })();
export const dropMaterial = new MeshPhysicalMaterial({ color: '#8fdcff', roughness: 0.08, clearcoat: 1, emissive: '#1f7fd0', emissiveIntensity: 0.55 });

/** soft halo behind a tube */
export function haloMaterial(): ShaderMaterial {
  return new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { tint: { value: new Color('#fff') }, alpha: { value: 0 } }, vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 p;uniform vec3 tint;uniform float alpha;void main(){vec2 d=abs(p)-vec2(${(R - 0.28).toFixed(2)},${(H / 2 - 0.42).toFixed(2)});float r=length(max(d,0.))+min(max(d.x,d.y),0.)-.34;float a=r>0.?max(0.,exp(-r*4.2)-.012):.5;gl_FragColor=vec4(tint*a*alpha*1.25,1.);}` });
}
export const HALO: [number, number] = [TUBE_W + 2.6, TUBE_H + 2.6];

let grainTex: CanvasTexture | null = null;
/** warm planks for the shelves */
function woodTexture(): CanvasTexture {
  if (grainTex) return grainTex;
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d')!; x.fillStyle = '#a5622f'; x.fillRect(0, 0, 512, 256);
  let s = 7; const r = () => (s = (s * 48271) % 2147483647) / 2147483647;
  for (let i = 0; i < 260; i++) { const y = r() * 256, a = 2 + r() * 5, f = 0.006 + r() * 0.01, o = r() * 9; x.strokeStyle = r() < 0.7 ? '#5a2c10' : '#dc9a5c'; x.globalAlpha = 0.07 + r() * 0.2; x.lineWidth = 0.6 + r() * 2.2; x.beginPath(); for (let q = 0; q <= 512; q += 16) x.lineTo(q, y + Math.sin(q * f + o) * a); x.stroke(); }
  x.globalAlpha = 1; grainTex = new CanvasTexture(c); grainTex.colorSpace = SRGBColorSpace; grainTex.wrapS = grainTex.wrapT = RepeatWrapping; grainTex.repeat.set(0.5, 0.5); return grainTex;
}
export const wood = () => new MeshPhysicalMaterial({ map: woodTexture(), roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.35 });
export const plank = (w: number, h: number, d: number, r = 0.06) => { const g = new RoundedBoxGeometry(w, h, d, 3, r), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, 1 + (w > h ? p.getX(i) * 0.16 : p.getY(i) * 0.1), (w > h ? p.getY(i) + p.getZ(i) : p.getX(i) + p.getZ(i)) * 0.7); return g; };
export const bulbGeometry = new SphereGeometry(0.1, 14, 10), socketGeometry = new CylinderGeometry(0.055, 0.07, 0.1, 12);
export const BULBS = ['#ffb347', '#ffd27a', '#ff8f6b', '#ffd27a'].map((c) => new Color(c));
export const knobGeometry = new SphereGeometry(0.2, 20, 14);

export function ropeMaterial(): ShaderMaterial {
  return new ShaderMaterial({ uniforms: { lit: { value: 0 }, shown: { value: 0 }, t: { value: 0 } }, vertexShader: 'varying vec2 u;varying vec3 n;void main(){u=uv;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;varying vec3 n;uniform float shown,t,lit;void main(){float tw=.5+.5*sin(u.x*190.+u.y*6.283*1.);float l=.35+.75*max(0.,dot(n,normalize(vec3(-.4,.8,.5))));vec3 raw=mix(vec3(.50,.27,.09),vec3(1.,.72,.36),tw)*l,ash=mix(vec3(.028,.026,.045),vec3(.075,.065,.10),tw)*l;float k=smoothstep(.0,.004,shown-u.x);vec3 c=mix(raw*.5,mix(ash,raw*1.15,k),lit);c+=vec3(1.,.35,.06)*exp(-abs(u.x-shown)*60.)*2.4*step(.004,shown);gl_FragColor=vec4(c,1.);}' });
}
/** small rocket made of four shells */
export const rocketGeometry = merge([noUv(new CapsuleGeometry(0.2, 0.62, 6, 18), '#ffffff'), noUv(new ConeGeometry(0.235, 0.42, 20).translate(0, 0.62, 0), '#ffd98a'), noUv(new BoxGeometry(0.66, 0.24, 0.05).translate(0, -0.36, 0), '#ffd98a'), noUv(new BoxGeometry(0.05, 0.24, 0.66).translate(0, -0.36, 0), '#ffd98a')]);
export const doubleSided = DoubleSide;
