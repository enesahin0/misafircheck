/** Look "Kırık Çini" (Barcelona): a wavy sandstone wall with a broken-tile border, bone-shaped openings and organic towers over the sea. */
import { CapsuleGeometry, CatmullRomCurve3, Color, ConeGeometry, CylinderGeometry, LatheGeometry, PlaneGeometry, Shape, SphereGeometry, TorusGeometry, TubeGeometry, Vector2, Vector3, type BufferGeometry } from 'three';
import { PAINTS, TUBE_H, TUBE_W } from '../game/textures';
import { merge, paint } from '../gfx/trace';
import { Scenery, WINDOW, extrude, mound, question, shellSet, slotSkin, stuff, symbolSolid } from './diorama';
import type { Look } from './look';
import './trencadis.css';

export function trencadisLook(): Look {
  const smooth = (pts: [number, number][], n = 160): Shape => new Shape(new CatmullRomCurve3(pts.map(([x, y]) => new Vector3(x, y, 0)), true, 'centripetal').getSpacedPoints(n).slice(0, -1).map((p) => new Vector2(p.x, p.y)));

  // ---------- shells: six-sided pavement tiles with a thick glaze ----------
  const hex = (r: number, round: number) => { const s = new Shape(), p = Array.from({ length: 6 }, (_, i) => new Vector2(Math.cos((i * Math.PI) / 3) * r, Math.sin((i * Math.PI) / 3) * r * 1.03)); for (let i = 0; i < 6; i++) { const a = p[(i + 5) % 6], b = p[i], c = p[(i + 1) % 6], u = b.clone().lerp(a, round), v = b.clone().lerp(c, round); if (i) s.lineTo(u.x, u.y); else s.moveTo(u.x, u.y); s.quadraticCurveTo(b.x, b.y, v.x, v.y); } s.closePath(); return s; };
  const glaze = stuff('t-shell', { vertexColors: true, roughness: 0.3, clearcoat: 0.75, clearcoatRoughness: 0.16, envMapIntensity: 0.4, glow: 0.16, relief: 'return vn(p.xy*5.+p.z*3.)*.6;', depth: 0.05 });
  const tile = (face: Color | string, edge: Color | string, rimC: Color | string): BufferGeometry[] => [paint(extrude(hex(0.525, 0.2), 0.62, 0.09, 4, 5), edge), paint(extrude(hex(0.44, 0.2), 0.05, 0.03, 3, 5).translate(0, 0, 0.385), rimC), paint(extrude(hex(0.4, 0.2), 0.05, 0.03, 3, 5).translate(0, 0, 0.405), face)];
  const shells = shellSet((i) => { const p = PAINTS[i], ring = p.symbol === 'ring', c = ring ? new Color('#f1ede6') : new Color(p.css).offsetHSL(0, 0.12, -0.08); return [...tile(c, c.clone().lerp(new Color(p.dark), 0.45), ring ? new Color('#8ea3b8') : c.clone().lerp(new Color('#ffffff'), 0.3)), ...symbolSolid(i, 0.25, 0.462, 0.04, 0.022, '#fffdf6', '#26507a')]; },
    [...tile('#3d4258', '#2a2e42', '#75798f'), ...question(0.465, '#ffdc94')], glaze);

  // ---------- openings like the windows of Casa Batlló ----------
  const W = TUBE_W, H = TUBE_H, bone = (g: number): Shape => { const x = W / 2 - g, y = H / 2 - g; return smooth([[0, y + 0.03], [x * 0.62, y - 0.05], [x * 0.98, y - 0.42], [x * 0.94, y * 0.5], [x * 1.01, y * 0.12], [x * 0.94, -y * 0.38], [x * 0.99, -y + 0.5], [x * 0.68, -y + 0.07], [0, -y], [-x * 0.68, -y + 0.07], [-x * 0.99, -y + 0.5], [-x * 0.94, -y * 0.38], [-x * 1.01, y * 0.12], [-x * 0.94, y * 0.5], [-x * 0.98, y - 0.42], [-x * 0.62, y - 0.05]]); };
  const lip = (() => { const s = bone(-0.05); s.holes.push(bone(0.115)); const g = extrude(s, 0.2, 0.05, 4), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) * (1 + 0.18 * Math.sin(p.getY(i) * 2.2))); g.computeVertexNormals(); return paint(g, '#ffffff'); })();
  const sand = (key: string, color: string, o = {}) => stuff(key, { color, roughness: 0.95, glow: 0.06, envMapIntensity: 0.2, skin: 'return c*(.92+.14*fbm(p.xy*2.6))*(.985+.03*vn(p.xy*46.));', relief: 'return vn(p.xy*1.7+p.z)*1.0+vn(p.xy*30.)*.03;', depth: 0.12, ...o });
  const tube = slotSkin({ rim: lip, rimMat: () => sand('t-lip', '#ffffff', { vertexColors: true }), rest: '#f2dfbd', rimZ: -0.34, hole: bone(0.06), wet: bone(0.14), dropY: H / 2 - 0.36, halo: [W / 2 + 0.05, H / 2 + 0.05, 0.6],
    inner: `float e=min(${(W / 2 - 0.1).toFixed(3)}-abs(p.x)+max(0.,-p.x)*.25,${(H / 2 - 0.1).toFixed(3)}-p.y);float sh=smoothstep(.0,.40,e);vec3 c=mix(vec3(.010,.032,.066),vec3(.026,.092,.150),sh);return c*(.88+.24*vn(p*vec2(3.,2.)));` });

  // ---------- broken tiles ----------
  /** muted glaze shards in pale mortar; `u` size of a shard */
  const shards = (key: string, u: number, dim: number) => stuff(key, { roughness: 0.42, clearcoat: 0.25, clearcoatRoughness: 0.35, glow: 0.06, envMapIntensity: 0.3, voro: true,
    skin: `vec2 q=vec2(p.x+p.z*.7,p.y+p.z*.5)/${u.toFixed(3)};vec3 v=voro(q);float n=v.y;vec3 t=n<.30?vec3(.80,.73,.60):n<.48?vec3(.10,.30,.38):n<.62?vec3(.21,.45,.44):n<.74?vec3(.62,.36,.14):n<.84?vec3(.50,.17,.12):n<.93?vec3(.13,.20,.38):vec3(.40,.47,.23);t=mix(t,vec3(dot(t,vec3(.4))),.18)*(.82+.32*v.z);return mix(vec3(.62,.54,.43),t*${dim.toFixed(2)},smoothstep(.045,.085,v.x));`,
    relief: `vec2 q=vec2(p.x+p.z*.7,p.y+p.z*.5)/${u.toFixed(3)};vec3 v=voro(q);return smoothstep(.03,.14,v.x)*.09+v.z*.10*(q.x-floor(q.x));`, depth: 0.35 });
  const border = shards('t-border', 0.25, 0.92), small = shards('t-small', 0.15, 1.05), wall = sand('t-wall', '#e0cfac'), cap = sand('t-cap', '#f0dcb8'), bead = stuff('t-bead', { color: '#f3b64c', roughness: 0.4, clearcoat: 0.5, glow: 0.12 });

  return {
    id: 'trencadis', burst: { grain: 'chip', shape: 'leaf', wide: 1.7, light: 0.05, inner: '#fff4dc', tips: ['#ffd05a', '#3fbfc8', '#ff8a5a'] }, skin: true, shells, bead,
    light: { key: ['#fff0d2', 2.25], hemi: ['#cfe0f5', '#a8784e', 1.0], rim: ['#8fd0e0', 0.5], env: 0.55, bloom: 0.15, flash: 0.28 },
    ground: `void main(){vec3 c;if(v.y>wl)c=texture2D(bg,v).rgb;else{float d=(wl-v.y)/wl;vec2 p=vec2((v.x-.5)*asp,v.y)*7.;float w=sin(p.x*1.3+sin(p.y*1.1)*1.2+p.y*1.9);c=mix(vec3(.030,.105,.140),vec3(.012,.040,.070),smoothstep(0.,.9,d));c*=1.+.10*smoothstep(-.2,.2,w);c+=boom*.03*exp(-d*3.);c=mix(texture2D(bg,v).rgb,c,smoothstep(.06,.46,d));}gl_FragColor=vec4(c,1.);}`,
    dress(back, i) {
      const S = new Scenery(back, i), { rng, half, side } = S, B = 84, put = S.put.bind(S);
      put(new PlaneGeometry(half * 5, 200), '#2f7f95', 0, B - 62, -240); // the sea
      for (let x = 24; x < half; x += 46 + rng() * 14) for (const e of [-1, 1]) put(new CapsuleGeometry(1, 16 + rng() * 22, 4, 8).rotateZ(Math.PI / 2), '#7fc0c4', e * x, B + 12 + rng() * 20, -238);
      for (let x = -half; x < half; x += 58 + rng() * 20) put(mound(74, B - 5 + rng() * 8, 30), ['#8fa06a', '#a39a62', '#7f9a72'][Math.floor(rng() * 3)], x, 0, -70);
      put(mound(150, B + 1, 34), '#b9a874', 0, 0, -40);
      // Sagrada: tall sandcastle towers of stone rings, tile crowns, small windows
      const tower = (x: number, h: number, w: number, z: number, col: string, crown: string) => { const p: Vector2[] = []; for (let q = 0; q <= 30; q++) { const t = q / 30; p.push(new Vector2(w * (1 - t ** 2.6) ** 0.62 * (1 + 0.035 * Math.sin(q * 3.1)) + 0.9, h * t)); } put(new LatheGeometry(p, 26), col, x, B - 3, z);
        for (let r = 0; r < Math.floor(h / 13) - 1; r++) for (const e of [-0.42, 0.42]) { const t = (14 + r * 12) / h, rr = w * (1 - t ** 2.6) ** 0.62; put(new CapsuleGeometry(0.95, 4, 4, 8), WINDOW, x + Math.sin(e) * rr, B - 3 + 14 + r * 12, z + Math.cos(e) * rr + 0.4); }
        put(new CylinderGeometry(1.5, 2.3, 7, 10), '#e9d6a8', x, B + h - 2, z); put(new SphereGeometry(3.1, 14, 10), crown, x, B + h + 3.5, z); for (let q = 0; q < 5; q++) put(new SphereGeometry(1.3, 8, 6), '#f3e6c4', x + Math.cos(q * 1.257) * 3.2, B + h + 3.5 + Math.sin(q * 1.257) * 3.2, z + 1); };
      tower(-30, 82, 9, -4, '#c99d6a', '#c9573f'); tower(30, 82, 9, -4, '#c99d6a', '#2f8f98'); tower(-14, 98, 9.5, 4, '#d8ae78', '#e0a63a'); tower(14, 98, 9.5, 4, '#d8ae78', '#c9573f'); tower(0, 122, 11, -10, '#e2bd88', '#2f8f98');
      put(extrude(smooth([[-42, 0], [-40, 18], [-27, 27], [-14, 22], [0, 40], [14, 22], [27, 27], [40, 18], [42, 0]]), 12, 1.6), '#cfa471', 0, B - 6, 14); put(extrude(smooth([[-8, 0], [-7, 11], [0, 20], [7, 11], [8, 0]]), 2, 0.6), WINDOW, 0, B - 2, 21); for (const e of [-1, 1]) put(extrude(smooth([[-4.5, 0], [-4, 7], [0, 13], [4, 7], [4.5, 0]]), 2, 0.5), WINDOW, e * 24, B - 2, 21);
      // gingerbread gatehouses and their mushroom roofs
      const lodge = (x: number, m: number, z: number) => { const w = 15 * m, h = 20 * m, body = rng() < 0.5 ? '#c98f5e' : '#d9ab72'; put(new CylinderGeometry(w * 0.86, w, h, 20).scale(1, 1, 0.8), body, x, B - 8 + h / 2, z); put(new SphereGeometry(w * 1.06, 26, 14).scale(1, 0.62, 0.85), '#f1e2c2', x, B - 8 + h, z); put(new TorusGeometry(w * 1.0, 1.7 * m, 8, 30).rotateX(Math.PI / 2).scale(1, 1, 0.83), rng() < 0.5 ? '#3f8f96' : '#b9583f', x, B - 7 + h, z); put(new CylinderGeometry(1.6 * m, 2.8 * m, 15 * m, 12), '#e8d6b0', x + 3 * m, B - 8 + h + 14 * m, z); put(new SphereGeometry(4.6 * m, 16, 10).scale(1, 0.62, 1), '#c9573f', x + 3 * m, B - 8 + h + 22 * m, z); for (const e of [-0.45, 0.45]) put(new SphereGeometry(2.4 * m, 10, 8).scale(1, 1.4, 0.4), WINDOW, x + Math.sin(e) * w, B - 8 + h * 0.6, z + Math.cos(e) * w * 0.8); };
      for (const e of [-1, 1]) for (let x = 84; x < half; x += 66 + rng() * 16) { lodge(e * (x + (e > 0 ? 6 : 0)), 0.92 + rng() * 0.25, -30); const px = e * (x + 34), py = B - 8; put(new CylinderGeometry(1.3, 2, 27, 8).rotateZ(0.07 * e), '#8a6246', px, py + 13, -14); for (let q = 0; q < 8; q++) { const a = (q / 8) * Math.PI * 2; put(new ConeGeometry(2, 15, 6).scale(1, 1, 0.45).translate(0, 7, 0).rotateZ(-Math.cos(a) * 1.75), q % 2 ? '#5f8a55' : '#4e7a50', px - e * 1.5, py + 27, -14 + Math.sin(a) * 3); } }
      const rows = S.foreground(B, ['#c3b07c', '#a9a064', '#8a8f58']), gl = ['#4b98a0', '#efe0bb', '#d08a3c', '#b7523a', '#5a78a8', '#efe0bb']; rows.forEach((row, r) => row.forEach(([x, h, z], n) => { if (r % 2) { for (const [dx, m] of [[-20, 6], [-11, 8], [24, 7]]) put(new SphereGeometry(m, 16, 12).scale(1, 0.85, 0.8), (n + r) % 3 ? '#6f8a55' : '#86985a', x + dx, h + 2, z + 14); return; } for (let q = -4; q <= 4; q++) { const u = q * 10.4; put(new CapsuleGeometry(4.6, 5, 5, 12), gl[(q + n + r + 40) % 6], x + u, h - 34 + 34 * Math.sqrt(1 - (u / 92) ** 2) + 1, z + 19); } }));
      const puff = (x: number, y: number, m: number, col: string) => { for (const [dx, r] of [[-22, 6], [-10, 10], [5, 13], [19, 8]]) put(new SphereGeometry(r * m, 18, 12).scale(1.25, 0.66, 0.5), col, x + dx * m, y + r * 0.4 * m, -260); }; puff(-side * 1.02, 222, 1.05, '#7e9fb0'); puff(side * 1.15, 250, 0.95, '#6a8ca8');
      S.build(`float w=sin(v.x*asp*7.+sin(v.y*9.)*1.3)*.018;y+=w;vec3 c=mix(vec3(.85,.36,.13),vec3(.40,.21,.22),smoothstep(.06,.30,y));c=mix(c,vec3(.050,.125,.215),smoothstep(.22,.56,y));c=mix(c,vec3(.012,.036,.100),smoothstep(.48,1.,y));float band=abs(fract(y*7.)-.5);c*=1.-.05*smoothstep(.46,.5,band);return c;`,
        'vec2 q=vec2(p.x+p.z*.6,p.y+p.z*.3)/3.6;vec3 v=voro(q);float g=smoothstep(.02,.10,v.x);return c*mix(.80,.92+.16*v.z,g)*(.96+.06*vn(p.xy*.4));', { warm: 'vec3(1.,.84,.62)', cool: 'vec3(.30,.40,.60)', shine: 0.05 });
    },
    tube,
    rack(c) {
      const { s, cx, top, rowH, gap, pitch } = c, rows = c.perRow.length, w = Math.min(c.vw - 10, c.wide + 0.72 * s), bw = w / s, y0 = top - 0.5 * s, y1 = top + rows * rowH + (rows - 1) * gap + 0.46 * s, bh = (y1 - y0) / s, mid = (y0 + y1) / 2, hx = bw / 2, hy = bh / 2;
      /** wavy outline: three swells on top like a park bench, soft waists on the sides */
      const wavy = (g: number): Shape => { const x = hx - g, y = hy - g, p: [number, number][] = [], n = 12; for (let q = 0; q <= n; q++) { const t = q / n; p.push([-x * 0.93 + t * x * 1.86, y + 0.17 * Math.cos((t - 0.5) * Math.PI * 6) + 0.10]); } for (let q = 1; q < 8; q++) { const t = q / 8; p.push([x + 0.045 * Math.cos(t * Math.PI * 4) - 0.02, y - t * 2 * y]); } for (let q = 0; q <= 8; q++) { const t = q / 8; p.push([x * 0.95 - t * x * 1.9, -y - 0.07 * Math.cos((t - 0.5) * Math.PI * 4)]); } for (let q = 7; q > 0; q--) { const t = q / 8; p.push([-x - 0.045 * Math.cos(t * Math.PI * 4) + 0.02, y - t * 2 * y]); } return smooth(p, 260); };
      c.add(extrude(wavy(0), 0.5, 0.16, 5), border, cx, mid, -1.0);
      const ledge = wavy(0.3); ledge.holes.push(wavy(0.41)); c.add(extrude(ledge, 0.1, 0.045, 3), cap, cx, mid, -0.62); c.add(extrude(wavy(0.34), 0.1, 0.02, 2), wall, cx, mid, -0.66);
      // the famous lizard rests in the free corner of the lower shelf
      const free = rows > 1 ? ((c.perRow[0] - c.perRow[rows - 1]) * pitch) / 2 / s : 0;
      if (free > 0.5) { const m = Math.min(1, free / 0.95), L: BufferGeometry[] = [], X = (x: number, y: number) => new Vector3(x, y, 0), add = (g: BufferGeometry) => L.push(paint(g, '#fff')); const body = new CatmullRomCurve3([X(0.02, 0.95), X(0.05, 0.55), X(-0.08, 0.1), X(0.06, -0.38), X(0.2, -0.85), X(0.02, -1.25), X(-0.16, -1.1)]), g = new TubeGeometry(body, 70, 0.17, 14), p = g.attributes.position, v = new Vector3(); for (let q = 0; q <= 70; q++) { const t = q / 70, o = body.getPointAt(t), k = t < 0.14 ? 0.95 : t < 0.24 ? 0.72 : t < 0.55 ? 1.12 - Math.abs(t - 0.4) * 1.6 : Math.max(0.06, 1 - (t - 0.5) * 2); for (let e = 0; e <= 14; e++) { const j = q * 15 + e; v.fromBufferAttribute(p, j).sub(o).multiplyScalar(k).add(o); p.setXYZ(j, v.x, v.y, v.z); } } g.computeVertexNormals(); add(g); add(new SphereGeometry(0.18, 18, 12).scale(0.95, 1.2, 0.8).translate(0.02, 0.98, 0));
        for (const [x, y, e, u] of [[0.0, 0.42, -1, 1], [0.02, 0.42, 1, 1], [-0.02, -0.22, -1, -1], [0.04, -0.24, 1, -1]]) { add(new TubeGeometry(new CatmullRomCurve3([X(x, y), X(x + e * 0.27, y + u * 0.03), X(x + e * 0.34, y + u * 0.24)]), 14, 0.055, 8)); for (const q of [-1, 0, 1]) add(new SphereGeometry(0.045, 8, 6).translate(x + e * 0.34 + q * 0.06, y + u * 0.28, 0)); }
        const lz = c.add(merge(L), small, cx + (hx - 0.42 - 0.36 * m) * s, y1 - 1.75 * s * m - 0.2 * s, -0.46, m * s); lz.castShadow = true;
        for (const e of [-1, 1]) c.add(new SphereGeometry(0.05, 10, 8), bead, lz ? cx + (hx - 0.42 - 0.36 * m + e * 0.11 * m) * s : 0, y1 - 1.75 * s * m - 0.2 * s - 1.03 * m * s, -0.3); }
      // two little mushroom chimneys carry the fuse
      const x0 = cx - w / 2 + 0.3 * s, x1 = cx + w / 2 - 0.3 * s; for (const x of [x0, x1]) { c.add(new CylinderGeometry(0.09, 0.17, 0.62, 18), cap, x, y0 - 0.42 * s, -0.85); c.add(new SphereGeometry(0.3, 26, 16).scale(1, 0.66, 1), small, x, y0 - 0.78 * s, -0.85); c.add(new SphereGeometry(0.09, 12, 8), bead, x, y0 - 1.01 * s, -0.85); }
      return { rope: { x0, x1, y: y0 - 0.72 * s } };
    },
  };
}
