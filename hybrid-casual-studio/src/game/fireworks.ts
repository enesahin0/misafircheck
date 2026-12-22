/** Firework shows: a shape per colour, long glowing trails, crackle at the end. The GPU moves every star. */
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, Mesh, MeshStandardMaterial, Points, ShaderMaterial, type Scene } from 'three';
import type { Backdrop } from '../gfx/backdrop';
import type { Clock } from '../gfx/clock';
import { ease } from '../gfx/clock';
import { Dust } from '../gfx/dust';
import { rocketGeometry } from '../gfx/props';
import { PAINTS } from './textures';

type V = [number, number];

/** Velocity patterns, unit scale. */
function pattern(i: number): V[] {
  const out: V[] = [], T = Math.PI * 2, r = Math.random;
  const ring = (n: number, q: number, rot = 0) => { for (let k = 0; k < n; k++) { const a = rot + (k / n) * T; out.push([Math.cos(a) * q, Math.sin(a) * q]); } };
  switch (PAINTS[i].symbol) {
    case 'heart': for (let k = 0; k < 46; k++) { const t = (k / 46) * T; out.push([(16 * Math.sin(t) ** 3) / 17, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 17]); } break;
    case 'star': for (let k = 0; k < 10; k++) { const p = (j: number): V => { const a = -T / 4 + (j / 10) * T, q = j % 2 ? 0.44 : 1.08; return [Math.cos(a) * q, Math.sin(a) * q]; }; const a = p(k), b = p(k + 1); for (let m = 0; m < 5; m++) out.push([a[0] + ((b[0] - a[0]) * m) / 5, a[1] + ((b[1] - a[1]) * m) / 5]); } break;
    case 'triangle': for (let arm = 0; arm < 3; arm++) for (let k = 0; k < 16; k++) { const a = (arm / 3) * T + k * 0.13, q = 0.15 + k * 0.062; out.push([Math.cos(a) * q, Math.sin(a) * q]); } break;
    case 'diamond': for (let k = 0; k < 8; k++) { const a = (k / 8) * T; for (let m = 1; m <= 6; m++) out.push([Math.cos(a) * m * 0.18, Math.sin(a) * m * 0.18]); } break;
    case 'moon': for (let k = 0; k < 30; k++) { const a = 0.75 + (k / 29) * (T - 1.5); out.push([Math.cos(a), Math.sin(a)]); } for (let k = 0; k < 20; k++) { const a = 1.0 + (k / 19) * (T - 2); out.push([0.42 + Math.cos(a) * 0.72, Math.sin(a) * 0.78]); } break;
    case 'flower': for (let k = 0; k < 54; k++) { const a = (k / 54) * T, q = 0.45 + 0.6 * Math.abs(Math.cos(2.5 * a)); out.push([Math.cos(a) * q, Math.sin(a) * q]); } break;
    case 'bolt': for (let k = 0; k < 46; k++) { const a = -r() * Math.PI, q = 0.5 + r() * 0.6; out.push([Math.cos(a) * q, Math.sin(a) * q * 0.9 - 0.15]); } break;
    case 'ring': ring(30, 1); ring(18, 0.52, 0.1); break;
    default: for (let k = 0; k < 52; k++) { const a = r() * T, q = Math.sqrt(r()) * 1.05; out.push([Math.cos(a) * q, Math.sin(a) * q]); }
  }
  return out;
}

const TRAIL = 15;
const vert = `attribute vec4 a;attribute float s;uniform float t,scale,px,drag,grav,life,willow;uniform vec3 col;varying vec4 c;
void main(){float k=a.w,tt=max(0.,t-k*(.17+.20*willow)*(.6+.4*scale)),e=(1.-exp(-drag*tt))/drag;vec3 p=vec3(a.xy*e,a.z*e)*300.*scale;p.y-=grav*(tt-e)/drag*scale;
vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;float q=t/(life*(.78+.4*s)),fade=smoothstep(1.,.55,q);float crack=step(.62,q)*step(.55,fract(sin(s*91.+floor(t*24.)*7.3)*437.5));
vec3 h=mix(vec3(1.,.93,.80),col,smoothstep(.0,.20,t+k*.12));h=mix(h,vec3(1.,.55,.22),smoothstep(.75,1.,q)*.6);float w=(1.-k);w*=w;c=vec4(h*(3.4*w+.10)*(1.+crack*2.4*step(k,.01)),fade*step(k*.17,t));
gl_PointSize=max(1.2,px*(.45+.55*w)*(1.-.35*q)*(1.+crack*.8*step(k,.01))*(.55+.45*scale));}`;
const frag = 'varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.05,d)*c.a;if(a<.01)discard;gl_FragColor=vec4(c.rgb*a,1.);}';
interface Burst { o: Points; m: ShaderMaterial; t: number; life: number }

export class Fireworks {
  private live: Burst[] = [];
  private shapes: BufferGeometry[];
  private glow: Dust; private smoke: Dust;
  private rockets = new Set<Mesh>();
  /** softer flashes and no shake, for photosensitive players */
  calm = false;
  /** device pixels per CSS pixel in the sky picture */
  px = 1;
  toWorld: (x: number, y: number) => [number, number] = (x, y) => [x, y];
  toUv: (x: number, y: number) => [number, number] = () => [0.5, 0.5];
  /** the light that falls on the rack */
  onLight: (x: number, y: number, c: Color, power: number) => void = () => {};
  constructor(private front: Scene, private back: Backdrop, private clock: Clock) {
    this.glow = new Dust(front, 520, true); this.smoke = new Dust(front, 140, false);
    this.shapes = PAINTS.map((_, i) => {
      const v = pattern(i).map(([x, y]) => [x, -y, (Math.random() - 0.5) * 0.7]);
      for (let k = 0; k < 14; k++) { const a = Math.random() * 6.28, q = Math.random() * 0.62; v.push([Math.cos(a) * q, Math.sin(a) * q, Math.random() - 0.5]); }
      const n = v.length * TRAIL, a = new Float32Array(n * 4), s = new Float32Array(n);
      v.forEach((p, j) => { const jit = 0.97 + Math.random() * 0.06, seed = Math.random(); for (let k = 0; k < TRAIL; k++) { a.set([p[0] * jit, p[1] * jit, p[2] * jit, k / TRAIL], (j * TRAIL + k) * 4); s[j * TRAIL + k] = seed; } });
      const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('a', new BufferAttribute(a, 4)); g.setAttribute('s', new BufferAttribute(s, 1)); return g;
    });
  }
  get count() { return this.live.length; }
  set scale(v: number) { this.glow.scale = v; this.smoke.scale = v; }

  burst(x: number, y: number, color: number, scale = 1): void {
    if (this.live.length > 11) this.drop(this.live.shift()!);
    const willow = PAINTS[color].symbol === 'bolt', col = PAINTS[color].symbol === 'ring' ? new Color('#a9c4ff') : new Color(PAINTS[color].hex), life = willow ? 2.3 : 1.55;
    const m = new ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: AdditiveBlending, vertexShader: vert, fragmentShader: frag, uniforms: { t: { value: 0 }, scale: { value: scale }, px: { value: 6.2 * this.px }, drag: { value: 2.3 }, grav: { value: willow ? 230 : 120 }, life: { value: life }, willow: { value: willow ? 1 : 0 }, col: { value: col.clone() } } });
    const o = new Points(this.shapes[color], m), [wx, wy] = this.toWorld(x, y); o.position.set(wx, wy, 0); o.rotation.z = (Math.random() - 0.5) * 0.3; o.frustumCulled = false; o.renderOrder = 5;
    this.back.scene.add(o); this.live.push({ o, m, t: 0, life: life * 1.2 });
    const [u, v] = this.toUv(x, y), power = (this.calm ? 0.3 : 1) * scale; this.back.light(u, v, col.clone().lerp(new Color('#fff'), 0.18), power); this.onLight(x, y, col, power);
  }
  /** small sparks: landing dust, tap feedback, fuse */
  sparks(x: number, y: number, tint: number, n = 8, speed = 90, size = 0.14, up = false): void {
    const c = new Color(tint), [wx, wy] = this.toWorld(x, y);
    for (let i = 0; i < n; i++) { const a = up ? Math.PI / 2 + (Math.random() - 0.5) * 1.5 : Math.random() * 6.28, q = speed * (0.4 + Math.random() * 0.9); this.glow.add(wx, wy, 28 + Math.random() * 14, { vx: Math.cos(a) * q, vy: Math.sin(a) * q, vz: Math.random() * 40, life: 0.35 + Math.random() * 0.4, size: size * 52, color: c, power: 2.2, g: 230, drag: 2.4 }); }
  }
  puff(x: number, y: number, n: number, tint = 0xb9a6c8): void {
    const c = new Color(tint), [wx, wy] = this.toWorld(x, y);
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, q = 14 + Math.random() * 46; this.smoke.add(wx + (Math.random() - 0.5) * 16, wy, 6, { vx: Math.cos(a) * q, vy: 16 + Math.random() * 40, life: 0.7 + Math.random() * 0.7, size: 20 + Math.random() * 16, grow: 1.6, color: c, power: 0.5, alpha: 0.2, g: -14, drag: 1.7 }); }
  }
  /** rocket flies up with a trail, then calls `done` at the top */
  rocket(x: number, y: number, tx: number, ty: number, color: number, ms: number, done: () => void, size = 26): void {
    const c = new Color(PAINTS[color].hex), gold = new Color('#ffc46b'), o = new Mesh(rocketGeometry, new MeshStandardMaterial({ color: c, vertexColors: true, emissive: c, emissiveIntensity: 1.1, roughness: 0.3 }));
    const st = { p: 0 }, y0 = y; this.front.add(o); this.rockets.add(o); this.puff(x, y, 7);
    this.clock.to(st, { p: 1 }, { ms, ease: ease.inCubic, step: () => {
      const e = st.p, cx = x + (tx - x) * e * e, cy = y0 + (ty - y0) * e, [wx, wy] = this.toWorld(cx, cy);
      o.position.set(wx, wy, 30 * (1 - e)); o.scale.setScalar(size * (1 - 0.45 * e)); o.rotation.set(0, e * 9, -Math.atan2(tx - x, y0 - ty) * e);
      for (let k = 0; k < 3; k++) this.glow.add(wx + (Math.random() - 0.5) * 5, wy - size * 0.6 - Math.random() * 8, 20 * (1 - e), { vx: (Math.random() - 0.5) * 34, vy: -50 - Math.random() * 90, life: 0.3 + Math.random() * 0.4, size: 9 + Math.random() * 5, color: k ? gold : c, power: 2.6, g: 90, drag: 1.4 });
    }, done: () => { this.front.remove(o); this.rockets.delete(o); (o.material as MeshStandardMaterial).dispose(); done(); } });
  }
  private drop(b: Burst): void { this.back.scene.remove(b.o); b.m.dispose(); }
  update(dt: number): void {
    this.live = this.live.filter((b) => { b.t += dt; b.m.uniforms.t.value = b.t; if (b.t < b.life) return true; this.drop(b); return false; });
    this.glow.step(dt); this.smoke.step(dt);
  }
  clear(): void { this.live.forEach((b) => this.drop(b)); this.live = []; this.glow.clear(); this.smoke.clear(); }
}
