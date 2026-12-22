/** The big fireworks are drawn into their own dark picture; game/stage.ts lays it over the painted sky. */
import { HalfFloatType, Scene, WebGLRenderTarget, type PerspectiveCamera, type WebGLRenderer } from 'three';

export class Sky {
  scene = new Scene();
  target = new WebGLRenderTarget(4, 4, { type: HalfFloatType });
  size(w: number, h: number, samples: number): void { this.target.samples = samples; this.target.setSize(Math.max(2, Math.round(w)), Math.max(2, Math.round(h))); }
  render(r: WebGLRenderer, cam: PerspectiveCamera): void { r.setRenderTarget(this.target); r.render(this.scene, cam); r.setRenderTarget(null); }
}
