/** Soft round particles in one draw call. Positions are world pixels. */
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, DynamicDrawUsage, NormalBlending, Points, ShaderMaterial, type Scene } from 'three';
export interface Speck { vx: number; vy: number; vz?: number; g?: number; drag?: number; life: number; size: number; color: Color; power?: number; alpha?: number; grow?: number }
interface P extends Speck { x: number; y: number; z: number; max: number }
export class Dust {
  o: Points; private list: P[] = []; private g = new BufferGeometry(); private m: ShaderMaterial;
  constructor(scene: Scene, private max: number, glow: boolean) {
    for (const [k, n] of [['position', 3], ['col', 4], ['size', 1]] as const) this.g.setAttribute(k, new BufferAttribute(new Float32Array(max * n), n).setUsage(DynamicDrawUsage));
    this.m = new ShaderMaterial({ transparent: true, depthWrite: false, blending: glow ? AdditiveBlending : NormalBlending, uniforms: { k: { value: 1 } }, vertexShader: 'attribute vec4 col;attribute float size;varying vec4 c;uniform float k;void main(){c=col;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=size*k/-m.z;}', fragmentShader: 'varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.0,d);gl_FragColor=vec4(c.rgb,a*a*c.a);}' });
    this.o = new Points(this.g, this.m); this.o.frustumCulled = false; this.o.renderOrder = 8; scene.add(this.o);
  }
  get count() { return this.list.length; }
  set scale(v: number) { this.m.uniforms.k.value = v; }
  add(x: number, y: number, z: number, s: Speck): void { if (this.list.length < this.max) this.list.push({ ...s, x, y, z, max: s.life }); }
  clear(): void { this.list = []; }
  step(dt: number): void {
    const p = this.g.attributes.position as BufferAttribute, c = this.g.attributes.col as BufferAttribute, z = this.g.attributes.size as BufferAttribute;
    this.list = this.list.filter((q) => (q.life -= dt) > 0);
    this.list.forEach((q, i) => {
      const d = Math.exp(-(q.drag ?? 2) * dt), k = q.life / q.max; q.vx *= d; q.vz = (q.vz ?? 0) * d; q.vy = q.vy * d - (q.g ?? 160) * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt;
      const w = q.power ?? 1; p.setXYZ(i, q.x, q.y, q.z); c.setXYZW(i, q.color.r * w, q.color.g * w, q.color.b * w, (q.alpha ?? 1) * Math.min(1, k * 2.2)); z.setX(i, q.size * (1 + (q.grow ?? 0) * (1 - k)));
    });
    this.g.setDrawRange(0, this.list.length); p.needsUpdate = c.needsUpdate = z.needsUpdate = true;
  }
}
