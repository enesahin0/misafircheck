/** Look "Mermer Revak" (Rome): a two-storey travertine arcade under a tiled roof. Every tube is an arched niche. */
import { CapsuleGeometry, Color, ConeGeometry, CylinderGeometry, Shape, SphereGeometry, TorusGeometry, BoxGeometry, type BufferGeometry } from 'three';
import { PAINTS, TUBE_H, TUBE_W } from '../game/textures';
import { merge, paint } from '../gfx/trace';
import { Scenery, WINDOW, extrude, mound, question, shellSet, slotSkin, stuff, symbolSolid } from './diorama';
import type { Look } from './look';
import './marble.css';

export function marbleLook(): Look {
  // ---------- shells: enamelled stone cubes with cut edges and a brass inlay ----------
  const cut = (w: number, h: number, c: number) => { const s = new Shape(), x = w / 2, y = h / 2; s.moveTo(-x + c, -y); s.lineTo(x - c, -y); s.lineTo(x, -y + c); s.lineTo(x, y - c); s.lineTo(x - c, y); s.lineTo(-x + c, y); s.lineTo(-x, y - c); s.lineTo(-x, -y + c); s.closePath(); return s; };
  const stone = stuff('m-shell', { vertexColors: true, roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.18, envMapIntensity: 0.4, glow: 0.17, skin: 'float w=vn(p.xy*3.1+p.z)*2.4;float v=smoothstep(.07,.0,abs(vn(p.xy*4.2+w+c.r*9.)-.5));return c*(.95+.08*vn(p.xy*7.))+v*.07;' });
  const block = (face: string | Color, edge: string | Color, line: string): BufferGeometry[] => {
    const inlay = cut(0.74, 0.72, 0.13); inlay.holes.push(cut(0.68, 0.66, 0.11)); const body = extrude(cut(0.92, 0.89, 0.14), 0.7, 0.085, 1); body.computeVertexNormals();
    return [paint(body, edge), paint(extrude(cut(0.8, 0.77, 0.13), 0.04, 0.01, 1).translate(0, 0, 0.44), face), paint(extrude(inlay, 0.03, 0.006, 1).translate(0, 0, 0.462), line)];
  };
  const shells = shellSet((i) => { const p = PAINTS[i], ring = p.symbol === 'ring', c = ring ? new Color('#efe8e4') : new Color(p.css).offsetHSL(0, 0.12, -0.085); return [...block(c, c.clone().lerp(new Color(p.dark), ring ? 0.25 : 0.35), ring ? '#c79a4a' : '#ffe0a0'), ...symbolSolid(i, 0.25, 0.485, 0.05, 0.02, '#fffaf0', '#5b3040')]; },
    [...block('#4a4050', '#352c3b', '#a98a56'), ...question(0.48, '#ffdc94')], stone);

  // ---------- niche with archivolt ----------
  const arch = (w: number, h: number): Shape => { const s = new Shape(), r = w / 2, y = h / 2; s.moveTo(-r, -y); s.lineTo(r, -y); s.lineTo(r, y - r); s.absarc(0, y - r, r, 0, Math.PI, false); s.lineTo(-r, -y); return s; };
  const W = TUBE_W, H = TUBE_H, top = H + 0.12, oy = 0.06, open = arch(W - 0.24, top - 0.24), band = arch(W, top); band.holes.push(open);
  const outline = (() => { const s = arch(W - 0.09, top - 0.09); s.holes.push(arch(W - 0.15, top - 0.15)); return s; })();
  const key = new Shape(); key.moveTo(-0.13, 0); key.lineTo(0.13, 0); key.lineTo(0.19, 0.36); key.lineTo(-0.19, 0.36); key.closePath();
  const rim = merge([paint(extrude(band, 0.34, 0.025, 2, 20).translate(0, oy, 0), '#ffffff'), paint(extrude(outline, 0.05, 0, 1, 20).translate(0, oy, 0.19), '#d8c3a6'), paint(extrude(key, 0.42, 0.03, 2).translate(0, H / 2 - 0.16, 0.05), '#fff6e6'), paint(new BoxGeometry(W + 0.1, 0.14, 0.5).translate(0, -H / 2, 0.06), '#f6e7d0')]);
  const travertine = (keyName: string, color: string, o: { vertex?: boolean; joints?: string } = {}) => stuff(keyName, { color, vertexColors: !!o.vertex, roughness: 0.9, glow: 0.05, envMapIntensity: 0.25, skin: `float b=vn(vec2(p.x*.9+p.z,p.y*7.))*.6+vn(vec2(p.x*2.6,p.y*19.))*.4;float pit=smoothstep(.80,.90,vn(vec2(p.x*5.,p.y*26.)));${o.joints ?? 'float j=0.;'}return c*(.93+.10*b)*(1.-.10*pit)*(1.-.13*j);`, relief: 'return vn(vec2(p.x*5.,p.y*26.))*.4+vn(p.xy*9.)*.3;', depth: 0.03 });
  const tube = slotSkin({ rim, rimMat: () => travertine('m-rim', '#ffffff', { vertex: true }), rest: '#f0dcc0', rimZ: -0.36, hole: arch(W - 0.14, top - 0.1), wet: arch(W - 0.27, H - 0.36), dropY: H / 2 - 0.3, halo: [W / 2 + 0.02, H / 2 + 0.05, 0.6],
    inner: `float r=${(W / 2 - 0.12).toFixed(3)},y0=${(H / 2 - 0.55).toFixed(3)};float e=p.y>y0?r-length(vec2(p.x,p.y-y0)):r-abs(p.x)+max(0.,-p.x)*.2;float sh=smoothstep(.0,.40,e);vec3 c=mix(vec3(.060,.020,.026),vec3(.170,.052,.046),sh)*(.9+.2*vn(p*vec2(5.,3.)));return c*mix(1.12,.86,smoothstep(-2.2,2.2,p.y));` });

  // ---------- arcade ----------
  const wall = travertine('m-wall', '#d9bd9a', { joints: 'vec2 q=vec2(p.x/1.55+.5*mod(floor(p.y/.62),2.),p.y/.62),f=abs(fract(q)-.5);float j=max(smoothstep(.488,.5,f.x),smoothstep(.470,.495,f.y));' });
  const light = travertine('m-light', '#f1ddc1', { vertex: true }), tiles = stuff('m-tiles', { vertexColors: true, roughness: 0.9, glow: 0.05, skin: 'return c*(.84+.30*h21(vec2(floor(p.x/.40),floor(p.y/.30+.3))))*(.93+.12*vn(p.xy*7.));' });
  const ridge = stuff('m-ridge', { color: '#b9603f', roughness: 0.9, glow: 0.05 }), plinth = travertine('m-plinth', '#f1ddc1');
  const mosaic = stuff('m-mosaic', { roughness: 0.6, clearcoat: 0.2, glow: 0.07, skin: `vec2 g=p.xy/.075,i=floor(g),f=abs(fract(g)-.5);float n=h21(i);float row=i.y+3.;float per=mod(i.x,10.);
bool k=row<.5||row>5.5||(per<1.&&row<5.)||(row>3.5&&row<4.5&&per<7.)||(per>5.5&&per<6.5&&row>1.5&&row<4.5)||(row>1.5&&row<2.5&&per>2.5&&per<6.5);vec3 t=k?vec3(.42,.135,.085):vec3(.80,.66,.47);t*=.86+.26*n;return mix(t,vec3(.44,.33,.25),max(smoothstep(.40,.47,f.x),smoothstep(.40,.47,f.y))*.8);` });
  const bronze = stuff('m-bronze', { color: '#dba24d', roughness: 0.42, metalness: 0.25, clearcoat: 0.3, glow: 0.08, envMapIntensity: 0.6 }), leaf = stuff('m-leaf', { color: '#7f9560', roughness: 0.85, glow: 0.05 });

  return {
    id: 'marble', burst: { shape: 'leaf', many: 1.1, wide: 0.95, puff: 0.6, light: 0.1, inner: '#e9d9b6', tips: ['#8fb35a', '#d8c07a', '#f6ead0'] }, skin: true, shells, bead: bronze,
    light: { key: ['#ffe9c8', 2.35], hemi: ['#d9cdf0', '#9a6248', 0.95], rim: ['#ffc58a', 0.5], env: 0.55, bloom: 0.15, flash: 0.28 },
    ground: `void main(){vec3 c;if(v.y>wl)c=texture2D(bg,v).rgb;else{float d=(wl-v.y)/wl;vec2 p=vec2((v.x-.5)*asp,v.y)*13.;p=mat2(.707,-.707,.707,.707)*p;vec2 q=p;bool h=mod(floor(q.x)+floor(q.y),2.)<.5;vec2 f=fract(h?q:q.yx);float j=max(smoothstep(.44,.5,abs(f.x-.5)),smoothstep(.44,.5,abs(fract(f.y*2.)-.5)*1.));c=mix(vec3(.150,.066,.058),vec3(.060,.026,.036),smoothstep(0.,.9,d))*(1.-.22*j)*(.92+.16*h21(floor(q)));c+=boom*.03*exp(-d*3.);c=mix(texture2D(bg,v).rgb,c,smoothstep(.06,.46,d));}gl_FragColor=vec4(c,1.);}`,
    dress(back, i) {
      const S = new Scenery(back, i), { rng, half, side } = S, B = 90, put = S.put.bind(S);
      for (let x = -half; x < half; x += 80 + rng() * 40) put(mound(100, B + 12 + rng() * 20, 30), rng() < 0.5 ? '#7d5a72' : '#8a6070', x, 0, -200);
      for (let x = -half; x < half; x += 60 + rng() * 20) put(mound(78, B - 6 + rng() * 9, 30), ['#8c8a55', '#97915c', '#7f8252'][Math.floor(rng() * 3)], x, 0, -70);
      put(mound(170, B + 1, 34), '#a29a62', 0, 0, -40);
      const pine = (x: number, y: number, z: number, m: number) => { put(new CylinderGeometry(1.5 * m, 2.4 * m, 34 * m, 9).rotateZ(0.05 * Math.sin(x)), '#6d4636', x, y + 17 * m, z); for (const e of [-1, 1]) put(new CylinderGeometry(0.8 * m, 1.2 * m, 15 * m, 7).rotateZ(e * -0.75), '#6d4636', x + e * 5 * m, y + 31 * m, z); for (const [dx, dy, r] of [[-11, 0, 9], [0, 3, 13], [12, 0.5, 9.5], [4, -1.5, 10]]) put(new SphereGeometry(r * m, 22, 14).scale(1.12, 0.52, 0.9), dy > 2 ? '#5f8052' : '#527348', x + dx * m, y + (38 + dy) * m, z); };
      const cypress = (x: number, y: number, z: number, m: number) => put(new CapsuleGeometry(4.2 * m, 25 * m, 8, 16).scale(1, 1, 0.9), '#456247', x, y + 16 * m, z);
      const house = (x: number, y: number, z: number, m: number) => { const w = (17 + rng() * 9) * m, h = (13 + rng() * 12) * m, col = ['#d9a878', '#cf8f6c', '#e0bd8e', '#c98a74'][Math.floor(rng() * 4)]; put(new BoxGeometry(w, h, w * 0.8), col, x, y + h / 2, z); put(new CylinderGeometry(w * 0.42, w * 0.78, 5 * m, 4).rotateY(Math.PI / 4).scale(1, 1, 0.8), '#b3603f', x, y + h + 2.4 * m, z); for (const e of [-0.24, 0.24]) put(new BoxGeometry(2.6 * m, 4.4 * m, 1), WINDOW, x + e * w, y + h * 0.55, z + w * 0.4); };
      const basilica = (x: number, y: number, z: number, m: number) => { put(new BoxGeometry(46 * m, 17 * m, 20), '#d8bd9a', x, y + 8 * m, z); put(new CylinderGeometry(12 * m, 12 * m, 10 * m, 26), '#dfc6a4', x, y + 21 * m, z); put(new SphereGeometry(12.4 * m, 28, 16).scale(1, 1.12, 1), '#94a59b', x, y + 26 * m, z); put(new CylinderGeometry(2.2 * m, 2.6 * m, 7 * m, 10), '#e6cfae', x, y + 42 * m, z); put(new ConeGeometry(2.6 * m, 5 * m, 10), '#94a59b', x, y + 48 * m, z); };
      basilica(-side * 0.74, B + 2, -110, 0.95);
      for (let x = 92; x < half; x += 25 + rng() * 7) for (const e of [-1, 1]) if (rng() < 0.8) house(e * x, B - 9, -36, 0.85 + rng() * 0.25);
      for (let x = 78; x < half; x += 62 + rng() * 18) for (const e of [-1, 1]) { if (rng() < 0.75) pine(e * (x + rng() * 12), B - 9, -14, 0.95 + rng() * 0.35); cypress(e * (x + 30 + rng() * 8), B - 10, -12, 0.8 + rng() * 0.4); }
      // the Colosseum: three curved storeys, the left half still wears its attic
      const R = 76, sy = 0.36; const ring = (r: number, h: number, y: number, a0: number, a1: number, col: string) => put(new CylinderGeometry(r, r, h, 72, 1, true, a0, a1 - a0).scale(1, 1, sy), col, 0, B + y, 0);
      put(new CylinderGeometry(R - 2, R - 2, 40, 64).scale(1, 1, sy), '#8d6a54', 0, B + 20, -4);
      const L = -1.6, Rr = 1.62; [[0, 20, L, Rr], [20, 20, L, 1.42], [40, 18, L, 0.62]].forEach(([y, h, a, b], n) => {
        ring(R, h, y + h / 2, a, b, ['#e2c49c', '#dcbc93', '#e2c49c'][n]); put(new TorusGeometry(R + 0.8, 1.5, 6, 72, b - a).rotateX(Math.PI / 2).rotateY(a - Math.PI / 2 + 0).scale(1, 1, sy), '#f0d9b6', 0, B + y + h, 0);
        for (let q = a + 0.1; q < b - 0.06; q += 0.182) { const x = Math.sin(q) * (R + 0.6), z = Math.cos(q) * (R + 0.6) * sy, f = Math.max(0.35, Math.cos(q)); if (n < 2) { const s = arch(8.2 * f, 13); put(extrude(s, 0.8, 0), q > 1.2 || n === 1 && q > 1.1 ? '#6d4a3d' : WINDOW, x, B + y + 7.6, z + 0.6); } else put(new BoxGeometry(4 * f, 5, 1), '#7d5945', x, B + y + 9, z + 0.6); const x2 = Math.sin(q + 0.091) * (R + 1), z2 = Math.cos(q + 0.091) * (R + 1) * sy; put(new CylinderGeometry(1.1, 1.3, h - 1, 7), '#efd8b4', x2, B + y + h / 2, z2 + 0.8); } });
      const rows = S.foreground(B, ['#a39a5e', '#8d8a52', '#737645']); rows.forEach((row, r) => row.forEach(([x, h, z], n) => { if ((n + r) % 2) { cypress(x + 30, h - 6, z + 4, 0.75 + r * 0.12); cypress(x + 42, h - 9, z + 6, 0.55 + r * 0.12); } else if (r === 1) pine(x + 8, h - 5, z + 4, 0.8); else if (r < 2 || (n + (r >> 1)) % 3 === 0) { for (const [dx, k] of [[-14, 20], [-2, 25], [10, 13]]) { put(new CylinderGeometry(2.6, 3, k, 14), '#e8cfa8', x + dx, h + k / 2 - 5, z + 8); if (k > 15) put(new BoxGeometry(8, 2.6, 8), '#f2dcb8', x + dx, h + k - 4, z + 8); } put(new BoxGeometry(21, 3.6, 8), '#e2c69c', x - 8, h + 18.2, z + 8); } }));
      const puff = (x: number, y: number, m: number, col: string) => { for (const [dx, r] of [[-26, 6], [-13, 10], [3, 13], [18, 9], [30, 5]]) put(new SphereGeometry(r * m, 18, 12).scale(1.35, 0.62, 0.5), col, x + dx * m, y + r * 0.35 * m, -260); }; puff(-side * 1.05, 236, 1.05, '#b8707a'); puff(side * 1.2, 206, 1.1, '#cf8672');
      S.build(`float w=vn(vec2(v.x*asp*2.4,v.y*10.));y+=(w-.5)*.05;vec3 c=mix(vec3(.60,.225,.070),vec3(.25,.070,.095),smoothstep(.04,.34,y));c=mix(c,vec3(.070,.028,.095),smoothstep(.28,.72,y));c=mix(c,vec3(.022,.014,.060),smoothstep(.62,1.,y));vec2 d=(v-vec2(.5,hor+.10))*vec2(asp,1.);c+=vec3(.42,.17,.03)*exp(-length(d)*6.);return c;`,
        'return c*(.90+.16*vn(vec2(p.x*.35,p.y*1.3)));', { warm: 'vec3(1.,.80,.56)', cool: 'vec3(.42,.30,.52)' });
    },
    tube,
    rack(c) {
      const { s, cx, top: t0, rowH, gap, pitch } = c, rows = c.perRow.length, w = Math.min(c.vw - 14, c.wide + 0.55 * s), bw = w / s, y0 = t0 - 0.36 * s, y1 = t0 + rows * rowH + (rows - 1) * gap + 0.34 * s, bh = (y1 - y0) / s;
      c.add(new BoxGeometry(bw, bh, 0.5), wall, cx, (y0 + y1) / 2, -0.86);
      const col = Math.max(0.15, Math.min(0.3, pitch / s - TUBE_W - 0.05)), fluted = (h: number) => { const g = new CylinderGeometry(col / 2 * 0.9, col / 2, h, 40, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), k = 1 - 0.09 * (0.5 + 0.5 * Math.cos(a * 10)); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } g.computeVertexNormals(); return g; };
      c.perRow.forEach((n, r) => {
        const y = t0 + r * (rowH + gap), mid = y + rowH / 2, parts: BufferGeometry[] = [], h = TUBE_H + 0.1;
        // columns stand between the niches and, as pilasters, at both ends of the storey
        for (let i = 0; i <= n; i++) { const x = ((i - n / 2) * pitch) / s; if (Math.abs(x) > bw / 2 - 0.05) continue; parts.push(paint(fluted(h - 0.3).translate(x, 0, 0), '#fff'), paint(new BoxGeometry(col + 0.1, 0.13, 0.42).translate(x, h / 2 - 0.06, 0), '#fff'), paint(new TorusGeometry(col / 2 + 0.01, 0.04, 8, 20).rotateX(Math.PI / 2).translate(x, h / 2 - 0.18, 0), '#e8cfa8'), paint(new BoxGeometry(col + 0.12, 0.16, 0.42).translate(x, -h / 2 + 0.08, 0), '#fff')); }
        for (const e of [-1, 1]) parts.push(paint(new BoxGeometry(0.2, h, 0.3).translate(e * (bw / 2 - 0.1), 0, 0), '#f7e8d0'));
        c.add(merge(parts), light, cx, mid, -0.42);
        if (r < rows - 1) { const g = gap / s, ym = y + rowH + gap / 2; c.add(new BoxGeometry(bw + 0.06, Math.min(0.45, g * 0.6), 0.1), mosaic, cx, ym, -0.52); const led = [-1, 1].map((e) => paint(new BoxGeometry(bw + 0.16, 0.09, 0.62).translate(0, e * (Math.min(0.45, g * 0.6) / 2 + 0.05), 0), '#fff')); c.add(merge(led), light, cx, ym, -0.5); }
      });
      // steps at the foot, cornice with dentils and a pantile roof on top
      c.add(merge([paint(new BoxGeometry(bw + 0.24, 0.24, 1.1), '#fff'), paint(new BoxGeometry(bw + 0.44, 0.2, 1.4).translate(0, -0.21, 0), '#efdcc0')]), light, cx, y1 + 0.02 * s, -0.4);
      const corn: BufferGeometry[] = [paint(new BoxGeometry(bw + 0.1, 0.16, 0.8), '#f7e8d0'), paint(new BoxGeometry(bw + 0.34, 0.12, 1.1).translate(0, 0.28, 0), '#fff')], dn = Math.round(bw / 0.3); for (let i = 0; i < dn; i++) corn.push(paint(new BoxGeometry(0.15, 0.14, 0.95).translate(-bw / 2 + (i + 0.5) * (bw / dn), 0.15, 0), '#fff')); c.add(merge(corn), light, cx, y0 - 0.02 * s, -0.6);
      const roof: BufferGeometry[] = [], tn = Math.round((bw + 0.4) / 0.4), tw = (bw + 0.4) / tn; for (let i = 0; i < tn; i++) { const x = -(bw + 0.4) / 2 + (i + 0.5) * tw; for (let q = 0; q < 2; q++) roof.push(paint(new CylinderGeometry(tw * 0.44, tw * 0.52, 0.42, 14).rotateX(0.5).translate(x, 0.14 + q * 0.28, 0.26 - q * 0.22), q ? '#b9603f' : '#c96f49')); roof.push(paint(new SphereGeometry(tw * 0.5, 14, 10).scale(1, 0.9, 0.5).translate(x, -0.07, 0.42), '#d98a60')); }
      c.add(merge(roof), tiles, cx, y0 - 0.42 * s, -0.5); c.add(new CylinderGeometry(0.13, 0.13, bw + 0.3, 16).rotateZ(Math.PI / 2), ridge, cx, y0 - 0.98 * s, -0.65);
      const x0 = cx - w / 2 + 0.1 * s, x1 = cx + w / 2 - 0.1 * s, yr = y0 - 1.35 * s; for (const x of [x0, x1]) { c.add(new CylinderGeometry(0.1, 0.16, 0.42, 14), plinth, x, y0 - 1.1 * s, -0.62); c.add(new SphereGeometry(0.21, 20, 14), bronze, x, yr, -0.62); }
      // laurel wreath in the free corners of the lower storey
      if (rows > 1 && (c.perRow[0] - c.perRow[1]) * pitch / 2 > 0.55 * s) for (const e of [-1, 1]) { const x = cx + e * (w / 2 - 0.42 * s - (c.perRow[0] - c.perRow[1] > 2 ? 0.3 * s : 0)), lv: BufferGeometry[] = []; for (let q = 0; q < 16; q++) { const a = 0.35 + (q / 15) * (Math.PI * 2 - 0.7) + Math.PI / 2; lv.push(paint(new SphereGeometry(0.1, 10, 6).scale(1.25, 0.5, 0.35).rotateZ(a + (q % 2 ? 0.95 : 2.2)).translate(Math.cos(a) * (q % 2 ? 0.27 : 0.21), Math.sin(a) * (q % 2 ? 0.27 : 0.21), 0), '#fff')); } c.add(merge(lv), leaf, x, y1 - 0.75 * s, -0.55); }
      return { rope: { x0, x1, y: yr } };
    },
  };
}
