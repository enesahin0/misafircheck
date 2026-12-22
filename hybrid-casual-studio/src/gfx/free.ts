/** Collects everything a model keeps on the graphics chip, so that it can be given back. three.js uploads it again if it is still needed. */
import type { Material, Mesh, Object3D, Texture } from 'three';

export interface Freeable { dispose(): void }
export function resources(o: Object3D, into: Set<Freeable> = new Set()): Set<Freeable> {
  o.traverse((q) => {
    const m = q as Mesh; if (!m.geometry) return; into.add(m.geometry);
    for (const mat of [m.material].flat() as (Material & { uniforms?: Record<string, { value: unknown }> })[]) {
      into.add(mat);
      for (const v of [...Object.values(mat), ...Object.values(mat.uniforms ?? {}).map((u) => u?.value)]) if ((v as Texture | null)?.isTexture && !(v as { isRenderTargetTexture?: boolean }).isRenderTargetTexture) into.add(v as Texture);
    }
  });
  return into;
}
