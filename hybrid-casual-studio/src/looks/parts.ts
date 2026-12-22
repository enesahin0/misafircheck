/** Building blocks the looks share: open U-shaped slots and flat plates. Sizes in shells. */
import { ExtrudeGeometry, Path, Shape, ShapeGeometry, type BufferGeometry } from 'three';
import { TUBE_H, TUBE_W } from '../game/textures';

/** Outline of a slot, open at the top, round at the bottom. */
export function slotPath<T extends Path>(p: T, w = TUBE_W, h = TUBE_H, r = 0.42): T {
  const x = w / 2, y = h / 2; p.moveTo(-x, y); p.lineTo(-x, -y + r); p.quadraticCurveTo(-x, -y, -x + r, -y); p.lineTo(x - r, -y); p.quadraticCurveTo(x, -y, x, -y + r); p.lineTo(x, y); return p;
}
/** Solid U-shaped rim around a slot. `wall` is its thickness, `depth` how far it stands out; centred on z = 0. */
export function slotRim(wall: number, depth: number, bevel = 0.03, w = TUBE_W, h = TUBE_H, r = 0.42): BufferGeometry {
  const s = new Shape(), a = w / 2, b = h / 2, i = a - wall, q = Math.max(0.05, r - wall);
  s.moveTo(-a, b); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b); s.lineTo(i, b);
  s.lineTo(i, -b + wall + q); s.quadraticCurveTo(i, -b + wall, i - q, -b + wall); s.lineTo(-i + q, -b + wall); s.quadraticCurveTo(-i, -b + wall, -i, -b + wall + q); s.lineTo(-i, b); s.closePath();
  const g = new ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 3, curveSegments: 10 }); g.translate(0, 0, -depth / 2); return g;
}
/** Flat filled slot, for the back wall of a container or a sheet of water in front. */
export const slotFill = (w = TUBE_W, h = TUBE_H, r = 0.42): BufferGeometry => new ShapeGeometry(slotPath(new Shape(), w, h, r), 10);
