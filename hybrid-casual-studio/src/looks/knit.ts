/** Look "Reykjavik": everything is wool. A Nordic panel hangs on a knitting needle, felt cushions sit in crocheted pockets, and the sky itself is knitted. */
import { BufferGeometry, CapsuleGeometry, Color, CylinderGeometry, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, NearestFilter, Shape, SphereGeometry, TorusGeometry, Vector2, type CanvasTexture } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { makeRng } from '../core/rng';
import { cityAt } from '../game/city';
import { PAINTS, TUBE_H, TUBE_W, symbolPath } from '../game/textures';
import { NOISE } from '../gfx/glsl';
import { Trace, merge, paint, ringSolid } from '../gfx/trace';
import type { Look } from './look';
import { canvas, hideCity, sheet, texture, type Ctx } from './painted';
import { slotFill, slotPath } from './parts';
import './knit.css';

/** One stockinette stitch: two leaning strands per cell. xy = cell the point belongs to, z = shade 0..1.15 */
const STITCH = `vec3 stitch(vec2 p){float x=fract(p.x)-.5,q=abs(x),yy=p.y-q*1.15,r=floor(yy),f=fract(yy);float a=pow(max(0.,sin(3.1416*clamp(q*2.,0.,1.))),.55),b=smoothstep(0.,.16,f)*smoothstep(1.,.80,f);float fib=.94+.06*sin((f*2.+q*7.)*9.);return vec3(floor(p.x),r,(.50+.60*a*(.45+.55*b))*(x<0.?1.04:.95)*fib);}`;

export function knitLook(): Look {
  /** wool cloth: `chart` holds one pixel per stitch; without it the material colour is used */
  function wool(o: object, cell: [number, number], chart?: CanvasTexture, size?: Vector2): MeshStandardMaterial {
    const m = new MeshStandardMaterial({ roughness: 1, metalness: 0, envMapIntensity: 0, ...o }); if (chart) m.userData.chart = chart;
    m.onBeforeCompile = (s) => {
      if (chart) { s.uniforms.chart = { value: chart }; s.uniforms.csize = { value: size }; }
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWo;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWo=position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWo;${chart ? 'uniform sampler2D chart;uniform vec2 csize;' : ''}${STITCH}`).replace('#include <color_fragment>', `#include <color_fragment>\nvec3 st=stitch(vWo.xy/vec2(${cell[0].toFixed(4)},${cell[1].toFixed(4)})+500.);${chart ? 'vec2 cc=(st.xy-500.+floor(csize*.5)+.5)/csize;diffuseColor.rgb*=texture2D(chart,clamp(cc,.001,.999)).rgb;' : ''}diffuseColor.rgb*=st.z;`);
    };
    m.customProgramCacheKey = () => `wool${cell}|${!!chart}`; return m;
  }
  /** felt: soft fibres and a fuzzy light edge */
  function felt(o: object, fuzz = 0.3): MeshStandardMaterial {
    const m = new MeshStandardMaterial({ roughness: 1, metalness: 0, envMapIntensity: 0, ...o });
    m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWo;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWo=position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWo;${NOISE}`).replace('#include <color_fragment>', '#include <color_fragment>\nvec2 fq=vWo.xy+vWo.z*.7;float fz=vn(fq*vec2(26.,9.)+vn(fq*6.)*5.)*.6+vn(fq*vec2(11.,34.))*.4;diffuseColor.rgb*=.86+.28*fz;')
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*${fuzz.toFixed(2)}*pow(1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.),1.6)*(.6+.8*fz);`);
    };
    m.customProgramCacheKey = () => `felt${fuzz}`; return m;
  }

  // ---------- shells: stuffed felt cushions ----------
  const FACE = ['#ef3a4c', '#fbbb17', '#23b263', '#23a9ea', '#8450e8', '#f760b2', '#f8751a', '#f1efe9', '#2d52e6'], DEEP = ['#a4162c', '#b67300', '#0b6e40', '#0b629a', '#4a22a2', '#ab2a76', '#a44300', '#8d95ad', '#15299a'], SEAM = ['#ffc0c4', '#fff0bd', '#b4f0cd', '#c4ecff', '#dccbff', '#ffd3ec', '#ffd6b3', '#7d8bb5', '#b9c7ff'];
  const cushion = (): BufferGeometry => { const g = new RoundedBoxGeometry(0.94, 0.9, 0.62, 8, 0.27), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / 0.47, y = p.getY(i) / 0.45, puff = Math.max(0, (1 - x * x * 0.9) * (1 - y * y * 0.9)); p.setZ(i, p.getZ(i) * (0.92 + 0.5 * puff)); } g.computeVertexNormals(); return g; };
  const top = (x: number, y: number) => 0.31 * (0.92 + 0.5 * Math.max(0, (1 - (x / 0.47) ** 2 * 0.9) * (1 - (y / 0.45) ** 2 * 0.9)));
  const seam = (col: string): BufferGeometry[] => Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), r = 0.335 / Math.pow(Math.abs(c) ** 4 + Math.abs(s) ** 4, 0.25), x = c * r, y = s * r * 0.96, tx = -s * Math.abs(s) ** 0.5, ty = c * Math.abs(c) ** 0.5; return paint(new CapsuleGeometry(0.016, 0.062, 2, 6).rotateZ(Math.atan2(ty, tx) - Math.PI / 2).translate(x, y, top(x, y) - 0.012), col); });
  const patch = (kind: string, r: number, z: number, d: number, col: string): BufferGeometry[] => { if (kind === 'ring') return [paint(ringSolid(r * 0.92, r * 0.4, d, 0.02).translate(0, 0, z), col)]; const t = new Trace(); symbolPath(t as unknown as Ctx, kind, r); t.fill(); return t.solids(() => d, 0.02).map((q) => paint(q.g.translate(0, 0, z), col)); };
  const hook = () => { const t = new Trace(); t.strokeStyle = 'x'; t.lineWidth = 0.1; t.beginPath(); t.moveTo(-0.14, -0.13); t.bezierCurveTo(-0.12, -0.3, 0.17, -0.3, 0.16, -0.1); t.bezierCurveTo(0.15, 0.02, 0, 0, 0, 0.12); t.stroke(); return t.solids(() => 0.05).map((q) => paint(q.g.translate(0, 0.01, 0.46), '#ffd98a')).concat(paint(new SphereGeometry(0.066, 12, 8).translate(0, -0.23, 0.45), '#ffd98a')); };
  const shells = {
    colors: PAINTS.map((p, i) => { const r = p.symbol === 'ring'; return merge([paint(cushion(), FACE[i]), ...seam(SEAM[i]), ...patch(p.symbol, 0.275, 0.425, 0.05, r ? '#c3c8d8' : DEEP[i]), ...patch(p.symbol, 0.245, 0.462, 0.05, r ? '#33437f' : '#fffdf6')]); }),
    hidden: merge([paint(cushion(), '#454a66'), ...seam('#8d93b5'), ...hook()]), mat: felt({ vertexColors: true }, 0.32), hot: new MeshBasicMaterial({ color: new Color('#ffdf9a').multiplyScalar(2) }),
  };

  // ---------- knitted night ----------
  const grid = { cell: { value: new Vector2(95, 240) } };
  const night: NonNullable<Look['dress']> = (back, q) => {
    hideCity(back);
    const { vw, vh, lit } = q, cw = Math.max(3.4, vw / 98), ch = cw * 0.84, W = Math.round(vw), H = Math.round(vh), k = Math.min(vw, vh * 0.62) / 390, base = H * 0.33, rng = makeRng(q.index * 977 + 5); grid.cell.value.set(vw / cw, vh / ch);
    const s = canvas(W, H), g = s.createLinearGradient(0, 0, 0, base); g.addColorStop(0, '#0a1a3a'); g.addColorStop(0.5, '#123257'); g.addColorStop(0.82, '#2a5a7c'); g.addColorStop(1, '#5f93a6'); s.fillStyle = g; s.fillRect(0, 0, W, H);
    // aurora: two calm ribbons, only near the top
    for (const [y0, amp, len, tall, col, al, o] of [[0.36, 0.05, 150, 0.32, '43,190,150', 0.4, 0.4], [0.5, 0.045, 118, 0.22, '70,205,190', 0.26, 2.4]] as const) for (let x = 0; x < W; x += 2) { const y = base * (y0 + amp * Math.sin(x / (len * k) + o) + amp * 0.5 * Math.sin(x / (len * 0.4 * k) + o * 2)), h = base * tall, e = 0.65 + 0.35 * Math.sin(x / (47 * k) + o), a = s.createLinearGradient(0, y - h, 0, y + h * 0.16); a.addColorStop(0, `rgba(${col},0)`); a.addColorStop(0.82, `rgba(${col},${al * e})`); a.addColorStop(1, `rgba(${col},0)`); s.fillStyle = a; s.fillRect(x, y - h, 2, h * 1.16); }
    for (let i = 0; i < 24; i++) { s.fillStyle = rng() < 0.5 ? '#dcebf5' : '#8fb4cf'; s.fillRect(Math.floor((rng() * W) / cw) * cw, Math.floor((rng() * base * 0.72) / ch) * ch, cw, ch); }
    const ridge = (y: number, amp: number, len: number, col: string, c: Ctx, o: number, sharp = false) => { c.fillStyle = col; c.beginPath(); c.moveTo(-5, H); for (let x = -5; x <= W + 5; x += 3) { const t = x / (len * k) + o, w = sharp ? Math.abs(((t % 2) + 2) % 2 - 1) * 2 - 1 + 0.25 * Math.sin(t * 5) : Math.sin(t) + 0.4 * Math.sin(t * 2.3 + o); c.lineTo(x, y - w * amp * k); } c.lineTo(W + 5, H); c.fill(); };
    ridge(base - 46 * k, 26, 74, '#3f6d8f', s, 0.5, true); ridge(base - 34 * k, 22, 58, '#6f9cb4', s, 1.9, true);
    sheet(back, s, -9, 0.5);

    const c = canvas(W, H), HILL = '#a9c8d8', px = (x: number, y: number, w: number, h: number, col: string) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
    ridge(base - 17 * k, 7, 62, HILL, c, 2.2);
    const tree = (x: number, y: number, m: number) => { c.fillStyle = '#1f5a55'; for (let j = 0; j < 3; j++) { c.beginPath(); c.moveTo(x, y - (34 - j * 8) * m); c.lineTo(x + (6 + j * 3.5) * m, y - (18 - j * 9) * m); c.lineTo(x - (6 + j * 3.5) * m, y - (18 - j * 9) * m); c.fill(); } c.fillStyle = '#e4f0f5'; c.beginPath(); c.moveTo(x, y - 36 * m); c.lineTo(x + 5 * m, y - 24 * m); c.lineTo(x - 5 * m, y - 24 * m); c.fill(); };
    const HOUSE = ['#c8443f', '#d99a2b', '#2f7f86', '#e9e2d2', '#7a4f8c', '#3f69a8'];
    let n = Math.floor(rng() * 6);
    const house = (x: number, y: number, m: number) => { const w = 25 * m, h = 21 * m, col = HOUSE[n++ % 6]; px(x, y - h, w, h + 14 * k, col); c.fillStyle = '#eef6f9'; c.beginPath(); c.moveTo(x - 3 * m, y - h + 1); c.lineTo(x + w / 2, y - h - 15 * m); c.lineTo(x + w + 3 * m, y - h + 1); c.fill(); for (const e of [5, 15]) px(x + e * m, y - h + 6 * m, 5.5 * m, 7 * m, rng() < 0.35 + lit * 0.65 ? '#ffd672' : '#24405f'); };
    for (const [a, y] of [[0.0, 10], [0.105, 15], [0.21, 11], [0.31, 15], [0.63, 15], [0.735, 10], [0.845, 14], [0.95, 9]]) house(W * a - 4 * k, base - y * k + 6 * k, 1.12 * k);
    for (const [a, m] of [[0.085, 0.8], [0.29, 0.9], [0.4, 0.7], [0.6, 0.72], [0.715, 0.9], [0.93, 0.85]]) tree(W * a, base - 2 * k, m * k);
    // the church, in pale wool with lit windows
    c.save(); c.translate(W / 2, base + 3 * k); c.scale(k * 1.2, k * Math.min(1.2, (base - 88) / (118 * k))); c.fillStyle = c.strokeStyle = '#e9e1cf'; const L = canvas(W, H); L.setTransform(c.getTransform()); L.fillStyle = L.strokeStyle = '#fff'; cityAt(q.index).landmark(L, '#fff'); cityAt(q.index).landmark(c, lit > 0.3 ? '#ffc95c' : '#46597c'); c.restore();
    L.setTransform(1, 0, 0, 1, 0, 0); L.globalCompositeOperation = 'source-in'; const sh = L.createLinearGradient(W / 2 - 60 * k, 0, W / 2 + 60 * k, 0); sh.addColorStop(0, 'rgba(60,70,110,0)'); sh.addColorStop(0.52, 'rgba(60,70,110,.04)'); sh.addColorStop(0.53, 'rgba(60,70,110,.42)'); sh.addColorStop(1, 'rgba(60,70,110,.5)'); L.fillStyle = sh; L.fillRect(0, 0, W, H); c.drawImage(L.canvas, 0, 0);
    // snow below the town: a wide Nordic scarf pattern, seen behind the menus
    const sn = c.createLinearGradient(0, base, 0, H); sn.addColorStop(0, '#a9c8d8'); sn.addColorStop(0.06, '#6d97b3'); sn.addColorStop(0.5, '#3f6787'); sn.addColorStop(1, '#294868'); c.fillStyle = sn; c.fillRect(0, base + 2 * k, W, H);
    const cols = Math.ceil(vw / cw), motif = (row0: number, rows: string[], col: string) => { c.fillStyle = col; rows.forEach((r, j) => { for (let i = 0; i < cols; i++) if (r[i % r.length] === '#') c.fillRect(i * cw, H - (row0 - j + 1) * ch, cw + 0.4, ch + 0.4); }); };
    const top0 = Math.round((H - base) / ch); motif(top0 - 14, YOKE, 'rgba(235,244,248,.34)'); motif(top0 - 46, FLAKE, 'rgba(235,244,248,.16)'); motif(top0 - 78, YOKE, 'rgba(235,244,248,.13)');
    sheet(back, c, 6, 0.3);
  };

  // ---------- panel, needle, pockets ----------
  const CW = 0.205, CH = 0.172, wood = new MeshStandardMaterial({ color: '#c98a4d', roughness: 0.75, envMapIntensity: 0.15 }), knob = felt({ color: '#d9503f' }), yarnRed = felt({ color: '#cf4a3c', vertexColors: true }, 0.4), yarnGold = felt({ color: '#e5a63a', vertexColors: true }, 0.4), knobGold = felt({ color: '#e5a63a' }), yarnCream = felt({ color: '#efe5d2' }, 0.3);
  // crocheted edge: a chain of small loops along the pocket
  const chainGeo = (() => { const pts = slotPath(new Shape(), TUBE_W - 0.1, TUBE_H - 0.06, 0.4).getSpacedPoints(58), out: BufferGeometry[] = []; pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], t = Math.atan2(b.y - a.y, b.x - a.x); for (const e of [-1, 1]) out.push(paint(new SphereGeometry(1, 8, 6).scale(0.125, 0.056, 0.1).rotateZ(t + e * 0.42).translate(p.x - Math.sin(t) * e * 0.045, p.y + Math.cos(t) * e * 0.045, 0), e > 0 ? '#ffffff' : '#ece6dc')); }); return merge(out); })();
  const fillGeo = slotFill(1.16, 4.56, 0.4), padGeo = slotFill(1.56, 4.92, 0.58), washGeo = (() => { const s = new Shape(); s.moveTo(-0.5, 1.62); for (let i = 1; i <= 16; i++) s.lineTo(-0.5 + i / 16, 1.62 + Math.abs(Math.sin((i / 16) * Math.PI * 4)) * 0.1); s.lineTo(0.5, -1.9); s.quadraticCurveTo(0.5, -2.2, 0.2, -2.2); s.lineTo(-0.2, -2.2); s.quadraticCurveTo(-0.5, -2.2, -0.5, -1.9); s.closePath(); return new ExtrudeGeometry(s, { depth: 0.01, bevelEnabled: false }); })();
  const dropShape = (m: number) => { const s = new Shape(); s.moveTo(0, 0.42 * m); s.bezierCurveTo(0.05 * m, 0.25 * m, 0.29 * m, 0.06 * m, 0.29 * m, -0.14 * m); s.bezierCurveTo(0.29 * m, -0.5 * m, -0.29 * m, -0.5 * m, -0.29 * m, -0.14 * m); s.bezierCurveTo(-0.29 * m, 0.06 * m, -0.05 * m, 0.25 * m, 0, 0.42 * m); return s; };
  const dropGeo = merge([paint(new ExtrudeGeometry(dropShape(1.2), { depth: 0.08, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 12 }), '#ffffff'), paint(new ExtrudeGeometry(dropShape(0.86), { depth: 0.08, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 12 }).translate(0, -0.01, 0.1), '#2a8fe6')]), dropM = felt({ vertexColors: true }, 0.2);
  const rest = new Color('#f3ead8'), inner = new Color('#22365c'), sea = new Color('#5cb6ee'), amber = new Color('#ff9c1a'), slate = new Color('#4d66b0');

  return {
    id: 'knit', burst: { grain: 'knit', wide: 1.75, light: 0.05, inner: '#fbf3e2', tips: ['#fbf3e2', '#e25a4a', '#8fc7e8'] }, skin: true, shells, bead: knob, uniforms: grid,
    light: { key: ['#fff3e2', 2.4], hemi: ['#f0f4ff', '#a08c94', 1.75], rim: ['#ffffff', 0], env: 0, bloom: 0.12, flash: 0.22 },
    ground: `uniform vec2 cell;${STITCH}void main(){vec3 s=stitch(v*cell);vec2 i=s.xy+.5;vec3 c=vec3(0.),m=vec3(0.);for(int k=0;k<4;k++){vec2 o=vec2(k==1||k==3?.24:-.24,(k>1?.24:-.24)+.3);vec3 q=textureLod(bg,(i+o)/cell,0.).rgb;c+=q*.25;m=max(m,q);}vec3 raw=textureLod(bg,v,0.).rgb;c=mix(c,m,.45);c=mix(c,raw,.18)*mix(1.,s.z*1.08,.62);c+=vec3(1.,.5,.2)*aura*.05*smoothstep(wl,0.,v.y);gl_FragColor=vec4(c,1.);}`,
    dress: night,
    tube(wet) {
      const group = new Group(), rimM = felt({ color: rest, vertexColors: true }, 0.12), fillM = wool({ color: inner }, [0.16, 0.136]), padM = new MeshStandardMaterial({ roughness: 1, envMapIntensity: 0, color: '#fff' });
      const rim = new Mesh(chainGeo, rimM), fill = new Mesh(fillGeo, fillM), pad = new Mesh(padGeo, padM); pad.position.z = -0.6; fill.position.z = -0.56; rim.position.z = -0.46; fill.receiveShadow = rim.receiveShadow = rim.castShadow = true;
      const washM = new MeshBasicMaterial({ color: '#3a9ae8', transparent: true, opacity: 0.42, depthWrite: false }), wash = new Mesh(washGeo, washM), drop = new Mesh(dropGeo, dropM); wash.position.z = 0.56; wash.renderOrder = 3; drop.position.set(0, 2, 0.3); drop.renderOrder = 4; drop.castShadow = true;
      group.add(pad, fill, rim, wash, drop); const tint = new Color();
      return { group, update(f) {
        const pale = f.tint.r > 0.95 && f.tint.g > 0.8 && f.tint.b < 0.95, white = f.tint.b > 0.95 && f.tint.g > 0.8; tint.copy(pale ? amber : white ? slate : f.tint);
        const g = Math.min(1, f.glow * (pale ? 1.9 : 1)), w = f.wet; rimM.color.copy(rest).lerp(sea, w).lerp(tint, g); rimM.emissive.copy(tint).multiplyScalar(g * 0.42);
        pad.visible = g > 0.02; padM.color.copy(tint); padM.emissive.copy(tint).multiplyScalar(g * (pale ? 0.1 : 0.35)); fillM.color.copy(inner).lerp(tint, g * 0.22);
        wash.visible = drop.visible = w > 0.001; washM.opacity = 0.42 * w; drop.scale.setScalar(Math.max(0.001, w * 0.9)); drop.rotation.z = Math.sin(f.time * 2 + f.index) * 0.08;
      } };
    },
    rack(c) {
      const { s, cx, top: t0, rowH, gap } = c, rows = c.perRow.length, h = rows * rowH + (rows - 1) * gap, y0 = t0 - 1.3 * s, y1 = t0 + h + 0.62 * s, nx = Math.floor((Math.min(c.vw - 10, c.wide + 0.6 * s) / s / CW - 1) / 2) * 2 + 1, W = nx * CW, ny = Math.ceil((y1 - y0) / s / CH), H = ny * CH, cy = y0 + (H / 2) * s;
      // chart: one pixel per stitch, row 0 at the top
      const ch = canvas(nx, ny), blue = ['#5d7fae', '#5a7ba9', '#6184b2'], rng = makeRng(77), dot = (x: number, y: number, col: string) => { ch.fillStyle = col; ch.fillRect(x, y, 1, 1); };
      for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) dot(x, y, blue[Math.floor(rng() * 3)]);
      const mid = (nx - 1) / 2, band = (y: number, rowsOf: string[], col: string, bg?: string) => rowsOf.forEach((r, j) => { const m = r.length >> 1; for (let x = 0; x < nx; x++) { const v = r[(((x - mid + m) % r.length) + r.length) % r.length]; if (v === '#') dot(x, y + j, col); else if (bg) dot(x, y + j, bg); } });
      band(0, ['#'], '#f1e8d6'); band(1, YOKE, '#f1e8d6'); band(1 + YOKE.length, ['#.'], '#dd6a50');
      for (let r = 0; r + 1 < rows; r++) band(Math.round(((t0 + (r + 1) * rowH + r * gap - y0) / s + 0.12) / CH), ['..#...', '.#.#..', '..#...'], '#86a5ca');
      for (let i = 1; i < 5; i++) for (let x = 0; x < nx; x++) dot(x, ny - i, i === 3 ? '#dd6a50' : x % 2 ? '#f1e8d6' : '#cfc3b0');
      const map = texture(ch, true); map.minFilter = map.magFilter = NearestFilter; const cloth = wool({}, [CW, CH], map, new Vector2(nx, ny));
      // the outline follows the stitches: little scallops left and right
      const sh = new Shape(), a = W / 2, b = H / 2; sh.moveTo(-a, b); for (let i = 0; i < ny; i++) { const y = b - i * CH; sh.quadraticCurveTo(-a - 0.09, y - CH / 2, -a, y - CH); } for (let i = 0; i < nx; i++) { const x = -a + i * CW; sh.quadraticCurveTo(x + CW / 2, -b - 0.07, x + CW, -b); } for (let i = 0; i < ny; i++) { const y = -b + i * CH; sh.quadraticCurveTo(a + 0.09, y + CH / 2, a, y + CH); } sh.lineTo(-a, b);
      c.add(new ExtrudeGeometry(sh, { depth: 0.22, bevelSize: 0.05, bevelThickness: 0.08, bevelOffset: -0.05, bevelSegments: 3, curveSegments: 3 }), cloth, cx, cy, -0.93);
      // needle with loops over it
      const loop = new TorusGeometry(0.15, 0.042, 6, 14), loops: BufferGeometry[] = []; for (let i = 0; i < nx; i++) loops.push(paint(loop.clone().rotateY(1.05).translate(-a + (i + 0.5) * CW, 0, 0), '#ffffff')); loop.dispose(); c.add(merge(loops), yarnCream, cx, y0 - 0.01 * s, -0.72);
      const over = Math.min(0.55, (c.vw / s - W) / 2 + 0.1), len = W + over * 2; c.add(new CylinderGeometry(0.105, 0.105, len, 16).rotateZ(Math.PI / 2), wood, cx, y0 - 0.02 * s, -0.72); c.add(new SphereGeometry(0.24, 18, 14), knob, cx - (len / 2 - 0.1) * s, y0 - 0.02 * s, -0.72); c.add(new SphereGeometry(0.24, 18, 14), knob, cx + (len / 2 - 0.1) * s, y0 - 0.02 * s, -0.72);
      // a second pair of needles leans on the corners and carries the fuse
      const px = W / 2 - 0.35, up = 1.15; for (const e of [-1, 1]) { c.add(new CylinderGeometry(0.075, 0.06, up, 12).rotateZ(-e * 0.3), wood, cx + e * px * s, y0 - 0.42 * s, -0.86); c.add(new SphereGeometry(0.17, 16, 12), e < 0 ? knobGold : knob, cx + e * (px + 0.17) * s, y0 - 0.97 * s, -0.84); }
      // yarn balls in the free corners
      if (rows > 1 && c.perRow[rows - 1] < c.perRow[0]) { const y = y1 - 1.05 * s, room = (c.wide / s - c.perRow[rows - 1] * (c.pitch / s)) / 2, r = Math.min(0.36, room * 0.42); if (r > 0.2) for (const [e, m] of [[-1, yarnRed], [1, yarnGold]] as const) { const p: BufferGeometry[] = [paint(new SphereGeometry(r * 0.94, 16, 12), '#d8d8d8')]; for (let i = 0; i < 9; i++) p.push(paint(new TorusGeometry(r * 0.96, r * 0.1, 5, 24).rotateX(i * 0.7).rotateY(i * 1.9 + e).rotateZ(i * 0.8), '#ffffff')); c.add(merge(p), m, cx + e * (W / 2 - r - 0.12) * s, y, -0.42); } }
      return { rope: { x0: cx - (px + 0.12) * s, x1: cx + (px + 0.12) * s, y: y0 - 0.8 * s }, dispose() { cloth.dispose(); map.dispose(); } };
    },
  };
}
const YOKE = ['#.......', '.#..#..#', '..#####.', '.#.###.#', '#...#...'], FLAKE = ['....#....#..', '..#.#.#..#..', '...###......', '..##.##.....', '...###......', '..#.#.#..#..', '....#....#..'];
