/** Fireworks made of light: a globe of thin burning threads that slow down, sink and die out as embers. The GPU moves every thread. */
import { BufferAttribute, BufferGeometry, Color, CustomBlending, DoubleSide, OneFactor, OneMinusSrcAlphaFactor, ShaderMaterial, Vector2 } from 'three';
import { PAINTS } from '../game/textures';

interface Kind { /** threads */ n: number; /** seconds of light behind each head */ trail: number; life: number; drag: number; fall: number; /** thickness of the head */ wide: number; /** second colour of the inner globe */ core?: string; coreN?: number; gold?: number; shape: 'globe' | 'palm' | 'ring' | 'split' }
/** Every shell colour opens in its own way, like the shells of a real show. */
const KINDS: Record<string, Kind> = {
  heart: { n: 128, trail: 0.68, life: 2.3, drag: 2.3, fall: 78, wide: 1.6, core: '#ffd9a0', coreN: 34, gold: 0.05, shape: 'globe' },
  star: { n: 112, trail: 1.1, life: 2.8, drag: 2.1, fall: 120, wide: 1.35, gold: 1, shape: 'globe' },
  triangle: { n: 34, trail: 0.95, life: 2.5, drag: 2.0, fall: 125, wide: 2.6, gold: 0.25, core: '#eaffd0', coreN: 26, shape: 'palm' },
  diamond: { n: 140, trail: 0.62, life: 2.2, drag: 2.4, fall: 70, wide: 1.5, core: '#ffffff', coreN: 38, shape: 'globe' },
  moon: { n: 58, trail: 0.24, life: 2.2, drag: 2.3, fall: 72, wide: 2.1, core: '#ffc4f2', coreN: 74, shape: 'ring' },
  flower: { n: 134, trail: 0.72, life: 2.3, drag: 2.3, fall: 82, wide: 1.5, core: '#fff0b8', coreN: 44, shape: 'globe' },
  bolt: { n: 100, trail: 1.3, life: 3.0, drag: 1.95, fall: 150, wide: 1.3, gold: 0.75, shape: 'globe' },
  ring: { n: 128, trail: 0.75, life: 2.4, drag: 2.3, fall: 85, wide: 1.45, core: '#9ec2ff', coreN: 44, gold: 0.15, shape: 'globe' },
  square: { n: 20, trail: 0.6, life: 2.3, drag: 2.2, fall: 78, wide: 1.9, core: '#bfe4ff', coreN: 34, shape: 'split' },
};
const kindOf = (color: number): Kind => KINDS[PAINTS[color].symbol] ?? KINDS.heart;
export const burstLife = (color: number): number => kindOf(color).life;
/** steps along a thread */
const SEG = 16;

/** One thread: where it flies, when it splits, and how it differs from its neighbours. */
function threads(kind: Kind): { v: [number, number, number]; w: [number, number, number]; core: number }[] {
  const out: { v: [number, number, number]; w: [number, number, number]; core: number }[] = [], r = Math.random, golden = Math.PI * (3 - Math.sqrt(5));
  const globe = (n: number, q: number, core: number, spread: number) => { const spin = r() * 6.28; for (let i = 0; i < n; i++) { const y = 1 - (2 * (i + 0.5)) / n, s = Math.sqrt(1 - y * y), a = i * golden + spin, k = q * (1 - spread * r()); out.push({ v: [Math.cos(a) * s * k, y * k, Math.sin(a) * s * k], w: [0, 0, 0], core }); } };
  if (kind.shape === 'globe') globe(kind.n, 1, 0, 0.16);
  if (kind.shape === 'palm') for (let i = 0; i < kind.n; i++) { const a = (i / kind.n) * 6.283 + r() * 0.2, up = 0.15 + r() * 0.95, s = Math.sqrt(Math.max(0.1, 1.15 - up * up)); out.push({ v: [Math.cos(a) * s, up, Math.sin(a) * s], w: [0, 0, 0], core: 0 }); }
  if (kind.shape === 'ring') { const t = 0.35 + r() * 0.35; for (let i = 0; i < kind.n; i++) { const a = (i / kind.n) * 6.283, x = Math.cos(a), z = Math.sin(a), k = 1.08 + r() * 0.05; out.push({ v: [x * k, z * Math.sin(t) * k + x * 0.22, z * Math.cos(t) * k], w: [0, 0, 0], core: 0 }); } }
  if (kind.shape === 'split') for (let i = 0; i < kind.n; i++) { const y = 1 - (2 * (i + 0.5)) / kind.n, s = Math.sqrt(1 - y * y), a = i * golden, v: [number, number, number] = [Math.cos(a) * s, y, Math.sin(a) * s]; for (let j = 0; j < 5; j++) { const b = (j / 5) * 6.283 + r() * 0.6, q = 0.52; out.push({ v, w: [Math.cos(b) * q, Math.sin(b) * q, (r() - 0.5) * q], core: 0 }); } }
  if (kind.coreN) globe(kind.coreN, 0.46, 1, 0.3);
  return out;
}
const shapes = new Map<number, BufferGeometry>();
export function burstGeometry(color: number): BufferGeometry {
  const had = shapes.get(color); if (had) return had;
  const list = threads(kindOf(color)), n = list.length * (SEG + 1) * 2, v = new Float32Array(n * 3), w = new Float32Array(n * 3), q = new Float32Array(n * 4), idx: number[] = [];
  list.forEach((s, i) => { const seed = Math.random(); for (let k = 0; k <= SEG; k++) for (let e = 0; e < 2; e++) { const o = (i * (SEG + 1) + k) * 2 + e; v.set(s.v, o * 3); w.set(s.w, o * 3); q.set([(k / SEG) ** 1.35, e ? 1 : -1, seed, s.core], o * 4); if (k < SEG && !e) idx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); } });
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(v, 3)); g.setAttribute('w', new BufferAttribute(w, 3)); g.setAttribute('q', new BufferAttribute(q, 4)); g.setIndex(idx); shapes.set(color, g); return g;
}

const vert = `attribute vec3 w;attribute vec4 q;uniform float t,R,drag,fall,life,trail,wide,split,gold;uniform vec2 view;uniform vec3 col,core;varying vec3 c;varying float s,a;
vec3 at(float x){float e=(1.-exp(-drag*x))/drag;vec3 p=position*e*drag;float z=max(0.,x-split);p+=w*(1.-exp(-drag*1.2*z));p*=R;p.y-=fall*(x-e)/drag*(R/120.);return p;}
void main(){float k=q.x,seed=q.z,old=t/(life*(.80+.32*seed)),len=trail*(.8+.4*seed)*(1.-.35*q.w),x=max(0.,t-k*len),d=max(.004,len*.06);
vec4 p=projectionMatrix*modelViewMatrix*vec4(at(x),1.),n=projectionMatrix*modelViewMatrix*vec4(at(x+d),1.);vec2 dir=(n.xy/n.w-p.xy/p.w)*view;float l=length(dir);dir=l>1e-4?dir/l:vec2(0.,1.);
float head=1.-k,near=.80+.28*(position.z+w.z),thick=wide*near*(.30+.70*head*head)*(1.-.45*old)+.35;p.xy+=vec2(-dir.y,dir.x)*q.y*thick/view*p.w;gl_Position=p;
vec3 hot=vec3(1.,.93,.80),ember=vec3(1.,.50,.16),own=q.w>.5?core:mix(col,vec3(1.,.70,.28),gold);
c=mix(own,hot,max(smoothstep(.16,0.,t),smoothstep(.10,0.,k)*.65*(1.-smoothstep(.35,.8,old))));c=mix(c,ember,smoothstep(.25,1.,k)*(.25+.45*gold)+smoothstep(.62,1.,old)*.45);
float twinkle=mix(1.,.35+1.1*step(.45,fract(sin(seed*91.7+floor(t*22.)*3.1)*437.5)),smoothstep(.55,.78,old));
float light=(.30+2.3*pow(head,1.9)+1.8*smoothstep(.07,0.,k))*(1.-smoothstep(.68,1.,old))*near*twinkle*(1.+1.6*exp(-t*7.));
a=light*step(k*len,t+.0001);s=q.y;}`;
const frag = 'varying vec3 c;varying float s,a;void main(){float f=1.-s*s;f*=f;vec3 l=c*a*f;if(max(l.r,max(l.g,l.b))<.004)discard;gl_FragColor=vec4(l,min(.55,a*f*.45));}';
export function burstMaterial(color: number): ShaderMaterial {
  const k = kindOf(color), p = PAINTS[color], col = new Color(p.symbol === 'ring' ? '#dfe9ff' : p.css); col.offsetHSL(0, 0.1, 0);
  return new ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false, side: DoubleSide, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, vertexShader: vert, fragmentShader: frag,
    uniforms: { t: { value: 0 }, R: { value: 120 }, drag: { value: k.drag }, fall: { value: k.fall }, life: { value: k.life }, trail: { value: k.trail }, wide: { value: k.wide }, split: { value: k.shape === 'split' ? 0.34 : 9 }, gold: { value: k.gold ?? 0 }, view: { value: new Vector2(390, 844) }, col: { value: col }, core: { value: new Color(k.core ?? p.light) } },
  });
}
