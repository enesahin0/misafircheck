/** Firework shows: rockets, bursts (gfx/burst.ts) and small sparks. */
import { Color, Mesh, MeshStandardMaterial, type Scene, type ShaderMaterial } from 'three';
import type { Backdrop } from '../gfx/backdrop';
import { burstGeometry, burstLife, burstMaterial } from '../gfx/burst';
import type { Clock } from '../gfx/clock';
import { ease } from '../gfx/clock';
import { Dust } from '../gfx/dust';
import { rocketGeometry } from '../gfx/props';
import { PAINTS } from './textures';

/** radius of a burst of size 1 in CSS px */
const RADIUS = 150;
interface Burst { o: Mesh; m: ShaderMaterial; t: number; life: number }

export class Fireworks {
  private live: Burst[] = [];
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
  }
  get count() { return this.live.length; }
  set scale(v: number) { this.glow.scale = v; this.smoke.scale = v; }

  burst(x: number, y: number, color: number, scale = 1): void {
    if (this.live.length > 7) this.drop(this.live.shift()!);
    const col = PAINTS[color].symbol === 'ring' ? new Color('#a9c4ff') : new Color(PAINTS[color].hex), m = burstMaterial(color);
    m.uniforms.R.value = RADIUS * scale; m.uniforms.wide.value *= this.px * (0.8 + 0.2 * scale); this.view(m);
    const o = new Mesh(burstGeometry(color), m), [wx, wy] = this.toWorld(x, y); o.position.set(wx, wy, 0); o.rotation.set((Math.random() - 0.5) * 0.7, Math.random() * 6.28, 0); o.rotation.order = 'XYZ'; o.frustumCulled = false; o.renderOrder = 5;
    this.back.scene.add(o); this.live.push({ o, m, t: 0, life: burstLife(color) });
    const [u, v] = this.toUv(x, y), power = (this.calm ? 0.3 : 1) * scale; this.back.light(u, v, col.clone().lerp(new Color('#fff'), 0.18), power); this.onLight(x, y, col, power);
  }
  /** size of the sky picture in pixels */
  size: [number, number] = [390, 844];
  private view(m: ShaderMaterial): void { m.uniforms.view.value.set(this.size[0] / 2, this.size[1] / 2); }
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
    this.live = this.live.filter((b) => { b.t += dt; b.m.uniforms.t.value = b.t; if (b.t < b.life * 1.12) return true; this.drop(b); return false; });
    this.glow.step(dt); this.smoke.step(dt);
  }
  clear(): void { this.live.forEach((b) => this.drop(b)); this.live = []; this.glow.clear(); this.smoke.clear(); }
}
