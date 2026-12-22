/** Hand-painted sceneries: canvases that fill the screen behind and in front of the fireworks. Used by arcade, knit and groovy. */
import { CanvasTexture, Mesh, NearestFilter, PlaneGeometry, SRGBColorSpace, ShaderMaterial } from 'three';
import type { Backdrop } from '../gfx/backdrop';
import { FLASH } from '../gfx/glsl';

export type Ctx = CanvasRenderingContext2D;
export function canvas(w: number, h: number): Ctx { const c = document.createElement('canvas'); c.width = Math.max(2, Math.round(w)); c.height = Math.max(2, Math.round(h)); return c.getContext('2d', { willReadFrequently: true })!; }
export function texture(x: Ctx, nearest = false): CanvasTexture { const t = new CanvasTexture(x.canvas); t.colorSpace = SRGBColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter; if (nearest) t.magFilter = t.minFilter = NearestFilter; return t; }
export function hideCity(back: Backdrop): void { for (const o of [back.sky, back.far, back.near, back.haze, back.lamps, back.mark]) if (o) o.visible = false; }
/** Order below 0 lies behind the fireworks, above 0 in front. It undoes the darkening of the last film pass and answers bursts with a little light. */
export function sheet(back: Backdrop, x: Ctx, order: number, answer: number, nearest = false): void {
  const m = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { map: { value: texture(x, nearest) }, k: { value: answer }, ...back.flash, asp: back.u.asp }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: `${FLASH}varying vec2 v;uniform sampler2D map;uniform float k,asp;void main(){vec4 c=texture2D(map,v);float y=min(c.r,min(c.g,c.b));c.rgb+=(y<.04?sqrt(y/6.25):y+.04)-y;vec3 fl=vec3(0.);for(int i=0;i<4;i++){vec2 d=(v-fp[i].xy)*vec2(asp,1.);fl+=fc[i]*exp(-length(d)*3.6);}fl/=1.+max(fl.r,max(fl.g,fl.b));c.rgb+=(c.rgb*1.6+.05)*fl*k;gl_FragColor=c;}` }));
  m.frustumCulled = false; m.renderOrder = order; back.extra.add(m);
}
