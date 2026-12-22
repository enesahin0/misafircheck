/** Look "Pastane" (Paris): a cake box with piped cream, paper macaron trays, and a town made of cakes under a rose sky. */
import { BufferGeometry, Color, CylinderGeometry, Float32BufferAttribute, LatheGeometry, Shape, SphereGeometry, TorusGeometry, TubeGeometry, CatmullRomCurve3, Vector2, Vector3 } from 'three';
import { PAINTS, TUBE_H, TUBE_W } from '../game/textures';
import { merge, paint } from '../gfx/trace';
import { Scenery, WINDOW, extrude, mound, question, roundRect, shellSet, slotSkin, stuff, symbolSolid } from './diorama';
import type { Look } from './look';
import './pastry.css';

export function pastryLook(): Look {
  // ---------- macarons, seen from above ----------
  const crumb = stuff('p-crumb', { vertexColors: true, roughness: 0.6, clearcoat: 0.35, clearcoatRoughness: 0.4, envMapIntensity: 0.35, glow: 0.15, relief: 'return vn(p.xy*26.+p.z*9.)*.5+vn(p.xy*9.)*.5;', depth: 0.02 });
  const dome = (r: number, h: number, z: number) => { const p: Vector2[] = []; for (let i = 0; i <= 14; i++) { const a = (i / 14) * Math.PI / 2; p.push(new Vector2(Math.max(0.0005, r * Math.sin(a) ** 0.55), h * Math.cos(a) ** 0.8)); } p.push(new Vector2(r * 0.97, -0.1)); return new LatheGeometry(p.reverse(), 44).rotateX(Math.PI / 2).translate(0, 0, z); };
  const feet = (r: number, z: number, seed: number) => { const g = new TorusGeometry(r, 0.052, 9, 90), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), a = Math.atan2(y, x), k = 1 + 0.026 * Math.sin(a * 21 + seed) + 0.018 * Math.sin(a * 34 + seed * 2.3); p.setXYZ(i, x * k, y * k, p.getZ(i) * 1.5); } g.computeVertexNormals(); return g.translate(0, 0, z); };
  const tone = (css: string, l: number, s = 0.08) => new Color(css).offsetHSL(0, s, l);
  const cookie = (body: Color, foot: Color, cream: string, i: number): BufferGeometry[] => [paint(dome(0.448, 0.15, 0.29), body), paint(feet(0.424, 0.2, i), foot), paint(new CylinderGeometry(0.4, 0.4, 0.2, 40).rotateX(Math.PI / 2).translate(0, 0, 0.06), cream), paint(feet(0.424, -0.06, i + 2), foot)];
  const shells = shellSet((i) => {
    const p = PAINTS[i], ring = p.symbol === 'ring', body = ring ? new Color('#f3ecf0') : tone(p.css, i === 1 ? -0.05 : -0.075, 0.12);
    return [...cookie(body, ring ? new Color('#cdbfd0') : tone(p.css, 0.03, 0.05), '#fff3e4', i), ...symbolSolid(i, 0.29, 0.445, 0.035, 0.022, '#fffaf4', '#7c3560')];
  }, [...cookie(new Color('#5d3a35'), new Color('#7a5148'), '#e8cfae', 4), ...question(0.46, '#ffdf9a')], crumb);

  // ---------- paper trays ----------
  const W = TUBE_W, H = TUBE_H, crimp = (w: number, h: number, r: number, a: number) => { const base = roundRect(new Shape(), w, h, r).getSpacedPoints(236).slice(0, -1); return base.map((q, i) => { const m = base.length, b = base[(i + 1) % m], c = base[(i + m - 1) % m], n = new Vector2(b.y - c.y, c.x - b.x).normalize(); return new Vector2(q.x + n.x * a * (i % 4 < 2 ? 1 : -1), q.y + n.y * a * (i % 4 < 2 ? 1 : -1)); }); };
  const tray = new Shape(crimp(W + 0.02, H + 0.02, 0.5, 0.022)); tray.holes.push(roundRect(new Shape(), W - 0.2, H - 0.2, 0.42) as Shape);
  const rim = extrude(tray, 0.26, 0.03, 2, 14), paperM = () => stuff('p-paper', { roughness: 0.95, glow: 0.1, skin: 'return c*(.95+.07*vn(p.xy*8.));' });
  const tube = slotSkin({ rim, rimMat: paperM, rest: '#fbeee6', rimZ: -0.34, hole: roundRect(new Shape(), W - 0.16, H - 0.16, 0.44) as Shape, wet: roundRect(new Shape(), W - 0.28, H - 0.3, 0.36) as Shape, dropY: H / 2 - 0.36, halo: [W / 2, H / 2, 0.5],
    inner: `float e=min(${(W / 2 - 0.1).toFixed(3)}-abs(p.x)+max(0.,-p.x)*.25,${(H / 2 - 0.1).toFixed(3)}-p.y);float sh=smoothstep(.0,.38,e);float r=.5+.5*sin(p.y*20.);return mix(vec3(.105,.215,.185),vec3(.225,.415,.345),sh)*(.965+.05*r);` });

  // ---------- box, cream, stand ----------
  const icing = stuff('p-ice', { color: '#fff4ea', roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.5, glow: 0.16 }), rosy = stuff('p-rose', { color: '#e6bcbb', roughness: 0.92, glow: 0.04, skin: 'float s=smoothstep(.46,.54,abs(fract(p.x*.62+.25)-.5)*2.);return c*mix(vec3(1.),vec3(1.03,1.09,1.08),s);' });
  const mint = stuff('p-mint', { color: '#a9dcc8', roughness: 0.6, clearcoat: 0.25, clearcoatRoughness: 0.45, glow: 0.07 }), cherry = stuff('p-cherry', { vertexColors: true, roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.2, glow: 0.1 }), bead = stuff('p-bead', { color: '#ffd36b', roughness: 0.35, clearcoat: 0.6, glow: 0.12 });
  /** one swirl of whipped cream */
  const swirl = (r: number, h: number, A = 48, B = 12): BufferGeometry => {
    const pos: number[] = [], idx: number[] = []; for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const t = j / B, a = (i / A) * Math.PI * 2, f = r * (1 - t) ** 0.72 * (1 + 0.15 * Math.sin(a * 7 + t * 5.5)) * (j ? 1 : 0.85); pos.push(Math.cos(a) * f, Math.sin(a) * f, h * t ** 0.9); if (j < B && i < A) { const q = j * (A + 1) + i; idx.push(q, q + 1, q + A + 1, q + 1, q + A + 2, q + A + 1); } }
    const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  };
  const cherryGeo = () => merge([paint(new SphereGeometry(0.17, 20, 14).scale(1.05, 0.95, 1), '#c9213f'), paint(new TubeGeometry(new CatmullRomCurve3([new Vector3(0, 0.13, 0), new Vector3(0.04, 0.3, 0), new Vector3(0.15, 0.42, 0.02)]), 10, 0.018, 6), '#5b7a3c')]);

  return {
    id: 'pastry', burst: { shape: 'bar', wide: 1.25, many: 1.25, puff: 0.7, light: 0.12, inner: '#fff1e4', tips: ['#ffb3cf', '#a8e6cf', '#fff3b8'] }, skin: true, shells, bead,
    light: { key: ['#fff0e4', 2.15], hemi: ['#ead9ff', '#a5687a', 1.0], rim: ['#ffb9d6', 0.5], env: 0.5, bloom: 0.15, flash: 0.28 },
    ground: `void main(){vec3 c;if(v.y>wl)c=texture2D(bg,v).rgb;else{float d=(wl-v.y)/wl;vec2 p=vec2((v.x-.5)*asp,v.y)*9.;vec2 q=fract(vec2(p.x+p.y,p.x-p.y))-.5;c=mix(vec3(.180,.060,.120),vec3(.085,.026,.066),smoothstep(0.,.9,d));c*=1.+.16*smoothstep(.16,.13,length(q));c+=boom*.03*exp(-d*3.);c=mix(texture2D(bg,v).rgb,c,smoothstep(.06,.46,d));}gl_FragColor=vec4(c,1.);}`,
    dress(back, i) {
      const S = new Scenery(back, i), { rng, half, side } = S, B = 74, put = S.put.bind(S);
      const drip = (r: number, y: number, col: string, x: number, z: number, n: number) => { put(new CylinderGeometry(r * 1.03, r * 1.05, 4.5, 32), col, x, y, z); for (let q = 0; q < n; q++) { const a = (q / n) * Math.PI * 2 + x, l = 3 + ((q * 7) % 5); put(new SphereGeometry(1, 8, 6).scale(r * 2.4 / n, l, r * 2.4 / n), col, x + Math.sin(a) * r * 0.98, y - 2 - l * 0.4, z + Math.cos(a) * r * 0.98); } };
      const cake = (x: number, y: number, z: number, m: number, cols: string[], top: boolean) => { let r = 15 * m, h = y; cols.forEach((c, q) => { const t = (15 - q * 2) * m; put(new CylinderGeometry(r, r, t, 36), c, x, h + t / 2, z); drip(r, h + t, q % 2 ? '#f7d9e2' : '#fff2e6', x, z, 13); for (const e of [-0.4, 0.4]) put(new SphereGeometry(2 * m, 8, 6).scale(1, 1.35, 0.5), WINDOW, x + Math.sin(e) * r, h + t * 0.4, z + Math.cos(e) * r); h += t; r *= 0.7; }); if (top) { put(swirl(4.6 * m, 7 * m, 21, 5).rotateX(-Math.PI / 2), '#fff4ea', x, h + 1, z); put(new SphereGeometry(2.6 * m, 12, 8), '#c9213f', x, h + 8 * m, z); } };
      const cup = (x: number, y: number, z: number, m: number, col: string, cream: string) => { put(new CylinderGeometry(9 * m, 6.4 * m, 12 * m, 26), col, x, y + 6 * m, z); [[9.6, 12.5], [7.4, 17], [4.6, 21.5]].forEach(([r, h]) => put(new SphereGeometry(r * m, 22, 12).scale(1, 0.46, 1), cream, x, y + h * m, z)); put(new SphereGeometry(2.3 * m, 10, 8), '#c9213f', x, y + 26 * m, z); };
      const roof = ['#c78aa0', '#a9c7b9', '#d7b48f', '#a89acb'];
      for (let x = -half; x < half; x += 62 + rng() * 26) put(mound(62 + rng() * 26, B + 8 + rng() * 26, 30), rng() < 0.5 ? '#80588f' : '#916099', x, 0, -190); // meringue hills far away
      for (let x = -half; x < half; x += 48 + rng() * 14) put(mound(56, B - 3 + rng() * 9, 30), rng() < 0.5 ? '#d995a8' : '#cf879f', x, 0, -66);
      put(mound(135, B + 1, 34), '#e6a9b6', 0, 0, -40);
      for (let x = 68; x < half; x += 32 + rng() * 6) for (const e of [-1, 1]) { const m = 0.86 + rng() * 0.3, c = roof[Math.floor(rng() * 4)], d = roof[Math.floor(rng() * 4)]; if (rng() < 0.62) cake(e * x, B - 8, -34, m, rng() < 0.55 ? [c, d] : [c, d, c], rng() < 0.8); else cup(e * x, B - 6, -30, m * 1.1, c, rng() < 0.5 ? '#ffe9ee' : '#e9f6ec'); }
      for (let x = -half; x < half; x += 13) put(swirl(8, 10, 21, 5).rotateX(-Math.PI / 2), '#f7dfe0', x, B - 13 + 2 * Math.sin(x), -8);
      // the tower: sugar paste with piped icing pearls along its edges
      const m = 1.02, dots = S.trace().dots(5.2); S.landmark((w) => Math.max(6, Math.min(16, w * 0.5)), 1.2).forEach((p) => put(p.g.scale(m, m, m), '#f3cdd5', 0, B - 2, 4));
      dots.forEach(([x, y]) => { if (y > 1) put(new SphereGeometry(1.75, 7, 5), '#fffaf2', x * m, B - 2 + y * m, 13); }); put(new SphereGeometry(4, 14, 10), '#c9213f', 0, B + 121 * m, 4);
      const rows = S.foreground(B, ['#eab3bd', '#d68fa3', '#bd6f8a']); for (const row of rows) for (const [x, h, z] of row) for (let q = -3; q <= 3; q++) put(swirl(6, 7, 21, 5).rotateX(-Math.PI / 2), '#fbe6e2', x + q * 13.6, h - 34 + 34 * Math.sqrt(1 - (q * 13.6 / 92) ** 2) - 3, z + 21);
      const sweet = ['#e77f9c', '#8fcdb4', '#f0c06a', '#a992d6', '#e8a07c', '#8cbfe0']; rows.forEach((row, r) => row.forEach(([x, h, z], n) => { const X = x + 34 - r * 9, Y = h - 1 - r, col = sweet[(n + r * 2) % 6], m = 8 + r * 1.5; for (const e of [-1, 1]) put(new SphereGeometry(m, 22, 12).scale(1, 0.44, 0.8), col, X, Y + m * 0.6 + e * m * 0.4, z + 12); put(new CylinderGeometry(m * 0.9, m * 0.9, m * 0.4, 22).scale(1, 1, 0.8), '#fff2e2', X, Y + m * 0.6, z + 12); }));
      const puff = (x: number, y: number, q: number, col: string) => { for (const [dx, dy, r] of [[-17, -2, 8], [-6, 3, 13], [8, 2, 11], [19, -2, 7]]) put(new SphereGeometry(r * q, 20, 14).scale(1.1, 0.8, 0.6), col, x + dx * q, y + dy * q, -260); }; puff(-side * 1.12, 214, 1.3, '#c98bb0'); puff(side * 1.3, 252, 1.2, '#b278a8');
      S.build(`float w=vn(vec2(v.x*asp*3.+vn(v*4.)*1.4,v.y*13.));vec3 c=mix(vec3(.62,.20,.24),vec3(.30,.085,.22),smoothstep(.05,.42,y+(w-.5)*.09));c=mix(c,vec3(.060,.024,.125),smoothstep(.36,.92,y+(w-.5)*.07));vec2 g=v*vec2(asp,1.)*19.,id=floor(g);float h=h21(id);c+=vec3(1.,.85,.8)*step(.93,h)*smoothstep(.055,.02,length(fract(g)-.5+(h-.96)*4.))*.6*smoothstep(.3,.6,y);return c;`,
        'return c*(.95+.08*vn(p.xy*.5));', { warm: 'vec3(1.,.84,.80)', cool: 'vec3(.42,.32,.62)', shine: 0.1 });
    },
    tube,
    rack(c) {
      const { s, cx, top, rowH, gap } = c, rows = c.perRow.length, w = Math.min(c.vw - 20, c.wide + 0.5 * s), y0 = top - 0.55 * s, y1 = top + rows * rowH + (rows - 1) * gap + 0.42 * s, bw = w / s, bh = (y1 - y0) / s, mid = (y0 + y1) / 2;
      // doily: a paper lace scallop that peeks out all around the box
      const n = Math.round(bh / 0.62), lx = bw / 2, balls: BufferGeometry[] = []; for (let i = 0; i <= n; i++) for (const e of [-1, 1]) { const y = -bh / 2 + (i / n) * bh; balls.push(paint(new CylinderGeometry(0.3, 0.3, 0.1, 22).rotateX(Math.PI / 2).translate(e * (lx + 0.02), y, 0), '#fff')); balls.push(paint(new CylinderGeometry(0.075, 0.075, 0.12, 12).rotateX(Math.PI / 2).translate(e * (lx + 0.16), y, 0), '#d99aac')); }
      const laceV = stuff('p-lacev', { color: '#fff1ea', vertexColors: true, roughness: 1, glow: 0.08 }); c.add(merge(balls), laceV, cx, mid, -1.12);
      c.add(extrude(roundRect(new Shape(), bw, bh, 0.42) as Shape, 0.5, 0.12, 4), rosy, cx, mid, -0.98);
      const frame = roundRect(new Shape(), bw - 0.14, bh - 0.14, 0.36) as Shape; frame.holes.push(roundRect(new Shape(), bw - 0.26, bh - 0.26, 0.32) as Shape); c.add(extrude(frame, 0.06, 0.02, 2), icing, cx, mid, -0.6);
      // piped cream along the top, a cherry on every third swirl; the plate of a cake stand below
      const k = Math.max(7, Math.round(bw / 0.68)) | 1, st = (bw + 0.1) / k, blobs: BufferGeometry[] = [], fruit: BufferGeometry[] = []; for (let i = 0; i < k; i++) { const x = -(bw + 0.1) / 2 + (i + 0.5) * st; blobs.push(swirl(st * 0.62, 0.5).rotateX(-0.42).translate(x, 0.04 + (i % 2 ? 0 : 0.05), 0.02)); if (i % 4 === ((k - 1) / 2) % 4) fruit.push(cherryGeo().scale(1.15, 1.15, 1.15).translate(x, 0.42, 0.18)); }
      const white = (g: BufferGeometry) => paint(g, '#fff'); c.add(merge(blobs.map(white)), icing, cx, y0, -0.62); c.add(merge(fruit), cherry, cx, y0, -0.55);
      const pw = Math.min((c.vw - 4) / s, bw + 0.55); c.add(extrude(roundRect(new Shape(), pw, 0.3, 0.15) as Shape, 1.2, 0.08, 4), mint, cx, y1 + 0.12 * s, -0.55);
      const m = Math.round(pw / 0.42), hang: BufferGeometry[] = []; for (let i = 0; i < m; i++) hang.push(white(new SphereGeometry(0.5, 16, 10).scale(pw / m * 0.98, 0.42, 0.2).translate(-pw / 2 + (i + 0.5) * (pw / m), 0, 0))); c.add(merge(hang), mint, cx, y1 + 0.27 * s, 0.02);

      const x0 = cx - w / 2 + 0.14 * s, x1 = cx + w / 2 - 0.14 * s; for (const x of [x0, x1]) { c.add(new CylinderGeometry(0.085, 0.085, 0.9, 16), icing, x, y0 - 0.72 * s, -0.75); c.add(new SphereGeometry(0.2, 20, 14), bead, x, y0 - 1.2 * s, -0.75); }
      return { rope: { x0, x1, y: y0 - 1.05 * s }, dispose() { laceV.dispose(); } };
    },
  };
}
