/** Shared models: shells, shelves, brass, the water drop, the rocket and the fuse rope. All sizes in shells. */
import { BoxGeometry, BufferGeometry, CanvasTexture, CapsuleGeometry, CatmullRomCurve3, Color, ConeGeometry, LatheGeometry, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, RepeatWrapping, SRGBColorSpace, ShaderMaterial, SphereGeometry, TorusGeometry, TubeGeometry, Vector2, Vector3 } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { PAINTS, symbolPath } from '../game/textures';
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

export const brass = new MeshStandardMaterial({ color: '#f0ad4c', metalness: 1, roughness: 0.27, envMapIntensity: 1.5 });

export const dropGeometry = (() => { const p: Vector2[] = []; for (let i = 0; i <= 20; i++) { const a = (i / 20) * Math.PI; p.push(new Vector2(Math.max(0.0005, 0.3 * Math.sin(a) * Math.sin(a / 2) ** 1.4), 0.34 * Math.cos(a))); } return new LatheGeometry(p.reverse(), 28); })();
export const dropMaterial = new MeshPhysicalMaterial({ color: '#8fdcff', roughness: 0.08, clearcoat: 1, emissive: '#1f7fd0', emissiveIntensity: 0.55 });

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
export const knobGeometry = new SphereGeometry(0.2, 20, 14);

export function ropeMaterial(): ShaderMaterial {
  return new ShaderMaterial({ uniforms: { lit: { value: 0 }, shown: { value: 0 }, t: { value: 0 } }, vertexShader: 'varying vec2 u;varying vec3 n;void main(){u=uv;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;varying vec3 n;uniform float shown,t,lit;void main(){float tw=.5+.5*sin(u.x*190.+u.y*6.283*1.);float l=.35+.75*max(0.,dot(n,normalize(vec3(-.4,.8,.5))));vec3 raw=mix(vec3(.50,.27,.09),vec3(1.,.72,.36),tw)*l,ash=mix(vec3(.028,.026,.045),vec3(.075,.065,.10),tw)*l;float k=smoothstep(.0,.004,shown-u.x);vec3 c=mix(raw*.5,mix(ash,raw*1.15,k),lit);c+=vec3(1.,.35,.06)*exp(-abs(u.x-shown)*60.)*2.4*step(.004,shown);gl_FragColor=vec4(c,1.);}' });
}
/** small rocket made of four shells */
export const rocketGeometry = merge([noUv(new CapsuleGeometry(0.2, 0.62, 6, 18), '#ffffff'), noUv(new ConeGeometry(0.235, 0.42, 20).translate(0, 0.62, 0), '#ffd98a'), noUv(new BoxGeometry(0.66, 0.24, 0.05).translate(0, -0.36, 0), '#ffd98a'), noUv(new BoxGeometry(0.05, 0.24, 0.66).translate(0, -0.36, 0), '#ffd98a')]);
