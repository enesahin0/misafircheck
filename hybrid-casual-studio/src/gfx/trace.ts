/** Records 2D canvas drawing calls and turns them into solid 3D geometry, so one drawing serves menus and scene. */
import { BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, ExtrudeGeometry, Path, Shape, TubeGeometry, Vector2, Vector3 } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

type Pt = [number, number];
export function paint(g: BufferGeometry, color: string | Color, k = 1): BufferGeometry {
  const c = new Color(color).multiplyScalar(k), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
  g.setAttribute('color', new BufferAttribute(a, 3));
  if (g.attributes.uv) g.deleteAttribute('uv');
  return g.index ? g.toNonIndexed() : g;
}
export const merge = (list: BufferGeometry[]): BufferGeometry => { const g = mergeGeometries(list); list.forEach((q) => q.dispose()); return g; };

export class Trace {
  fillStyle = ''; strokeStyle = ''; lineWidth = 1;
  parts: { pts: Pt[]; fill: boolean; style: string; width: number }[] = [];
  private subs: Pt[][] = [];
  private get cur(): Pt[] { if (!this.subs.length) this.subs.push([]); return this.subs[this.subs.length - 1]; }
  beginPath(): void { this.subs = []; }
  closePath(): void { /* fills close themselves */ }
  moveTo(x: number, y: number): void { this.subs.push([[x, y]]); }
  lineTo(x: number, y: number): void { this.cur.push([x, y]); }
  quadraticCurveTo(ax: number, ay: number, x: number, y: number): void { const [px, py] = this.cur.at(-1)!; for (let i = 1; i <= 12; i++) { const t = i / 12, u = 1 - t; this.cur.push([u * u * px + 2 * u * t * ax + t * t * x, u * u * py + 2 * u * t * ay + t * t * y]); } }
  bezierCurveTo(ax: number, ay: number, bx: number, by: number, x: number, y: number): void { const [px, py] = this.cur.at(-1)!; for (let i = 1; i <= 14; i++) { const t = i / 14, u = 1 - t; this.cur.push([u ** 3 * px + 3 * u * u * t * ax + 3 * u * t * t * bx + t ** 3 * x, u ** 3 * py + 3 * u * u * t * ay + 3 * u * t * t * by + t ** 3 * y]); } }
  ellipse(x: number, y: number, rx: number, ry: number, _rot: number, a: number, b: number): void { let d = b - a; while (d <= 0) d += Math.PI * 2; d = Math.min(d, Math.PI * 2 - 1e-3); const n = 26; for (let i = 0; i <= n; i++) this.cur.push([x + Math.cos(a + (d * i) / n) * rx, y + Math.sin(a + (d * i) / n) * ry]); }
  arc(x: number, y: number, r: number, a: number, b: number): void { this.ellipse(x, y, r, r, 0, a, b); }
  rect(x: number, y: number, w: number, h: number): void { this.subs.push([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]); }
  roundRect(x: number, y: number, w: number, h: number, r: number): void { this.moveTo(x + r, y); this.lineTo(x + w - r, y); this.quadraticCurveTo(x + w, y, x + w, y + r); this.lineTo(x + w, y + h - r); this.quadraticCurveTo(x + w, y + h, x + w - r, y + h); this.lineTo(x + r, y + h); this.quadraticCurveTo(x, y + h, x, y + h - r); this.lineTo(x, y + r); this.quadraticCurveTo(x, y, x + r, y); }
  fillRect(x: number, y: number, w: number, h: number): void { this.parts.push({ pts: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill: true, style: this.fillStyle, width: 0 }); }
  fill(): void { for (const s of this.subs) if (s.length > 2) this.parts.push({ pts: s, fill: true, style: this.fillStyle, width: 0 }); }
  stroke(): void { for (const s of this.subs) if (s.length > 1) this.parts.push({ pts: s, fill: false, style: this.strokeStyle, width: this.lineWidth }); }

  /** Points along every outline, for strings of light bulbs. */
  dots(gap: number): [number, number, number][] {
    const out: [number, number, number][] = [];
    for (const p of this.parts) {
      if (p.style === 'lit') continue;
      const xs = p.pts.map((q) => q[0]), w = p.fill ? Math.max(...xs) - Math.min(...xs) : 0, z = p.fill ? Math.max(3, Math.min(24, w * 0.75)) / 2 + 1 : p.width / 2 + 1; let left = 0;
      const line = p.fill ? [...p.pts, p.pts[0]] : p.pts;
      for (let i = 1; i < line.length; i++) { const [ax, ay] = line[i - 1], [bx, by] = line[i], d = Math.hypot(bx - ax, by - ay); let t = left; for (; t < d; t += gap) { const y = -(ay + ((by - ay) * t) / d); if (y > 3) out.push([ax + ((bx - ax) * t) / d, y, z]); } left = t - d; }
    }
    return out;
  }
  /** Up is +y in the result. `depth(width)` decides how thick each filled part becomes. */
  solids(depth: (w: number, style: string) => number, bevel = 0): { g: BufferGeometry; style: string }[] {
    return this.parts.map((p) => {
      const pts = p.pts.filter((q, i) => !i || Math.hypot(q[0] - p.pts[i - 1][0], q[1] - p.pts[i - 1][1]) > 1e-4).map(([x, y]) => new Vector2(x, -y));
      if (!p.fill) return { style: p.style, g: new TubeGeometry(new CatmullRomCurve3(pts.map((q) => new Vector3(q.x, q.y, 0)), false, 'catmullrom', pts.length > 3 ? 0.5 : 0), Math.max(1, pts.length * 2), p.width / 2, 6) as BufferGeometry };
      const xs = pts.map((q) => q.x), d = depth(Math.max(...xs) - Math.min(...xs), p.style);
      const g = new ExtrudeGeometry(new Shape(pts), { depth: d, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 2, curveSegments: 8 });
      g.translate(0, 0, -d / 2);
      return { style: p.style, g: g as BufferGeometry };
    });
  }
}
/** Flat ring, the one symbol that needs a real hole. */
export function ringSolid(r: number, inner: number, depth: number, bevel: number): BufferGeometry {
  const s = new Shape(); s.absarc(0, 0, r, 0, Math.PI * 2, false);
  const h = new Path(); h.absarc(0, 0, inner, 0, Math.PI * 2, true); s.holes.push(h);
  const g = new ExtrudeGeometry(s, { depth, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 20 });
  g.translate(0, 0, -depth / 2);
  return g;
}
