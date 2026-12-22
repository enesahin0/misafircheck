/** Look "San Francisco": the seventies. Supergraphic stripes run around a chocolate board, round plastic pucks, daisies, and a red bridge in flat bands of fog. */
import { BufferGeometry, CapsuleGeometry, Color, CylinderGeometry, ExtrudeGeometry, Group, LatheGeometry, Mesh, MeshBasicMaterial, MeshStandardMaterial, RepeatWrapping, Shape, SphereGeometry, TorusGeometry, Vector2 } from 'three';
import { makeRng } from '../core/rng';
import { cityAt } from '../game/city';
import { PAINTS, TUBE_H, TUBE_W, symbolPath } from '../game/textures';
import { Trace, merge, paint, ringSolid } from '../gfx/trace';
import type { Look } from './look';
import { canvas, hideCity, sheet, texture, type Ctx } from './painted';
import { slotFill, slotRim } from './parts';
import './groovy.css';

export function groovyLook(): Look {
  const matt = (o: object) => new MeshStandardMaterial({ roughness: 0.85, metalness: 0, envMapIntensity: 0.1, ...o });

  // ---------- shells: round plastic pucks ----------
  const FACE = ['#f23a41', '#fdb913', '#22b45f', '#1fabe8', '#8a4fe6', '#fb5fae', '#ff7612', '#f7f1e2', '#2c52e8'], DEEP = ['#9f1526', '#b56f00', '#0b6c3c', '#0a6198', '#4b20a0', '#ad2a74', '#a34100', '#a59a86', '#142a98'], PALE = ['#ff9a8f', '#ffe48c', '#8fe3a8', '#9be2ff', '#c6a3ff', '#ffb8dc', '#ffc07a', '#ffffff', '#8fa8ff'];
  const puck = (r: number, d: number, e: number, z: number, col: string): BufferGeometry => { const p = [new Vector2(0.0001, -d / 2), new Vector2(r - e, -d / 2)]; for (let i = 1; i <= 5; i++) { const a = (i / 5) * Math.PI / 2; p.push(new Vector2(r - e + Math.sin(a) * e, -d / 2 + e - Math.cos(a) * e)); } for (let i = 0; i <= 5; i++) { const a = (i / 5) * Math.PI / 2; p.push(new Vector2(r - e + Math.cos(a) * e, d / 2 - e + Math.sin(a) * e)); } p.push(new Vector2(0.0001, d / 2)); return paint(new LatheGeometry(p, 36).rotateX(Math.PI / 2).translate(0, 0, z), col); };
  const sign = (kind: string, r: number, z: number, d: number, col: string): BufferGeometry[] => { if (kind === 'ring') return [paint(ringSolid(r * 0.92, r * 0.42, d, 0.01).translate(0, 0, z), col)]; const t = new Trace(); symbolPath(t as unknown as Ctx, kind, r); t.fill(); return t.solids(() => d, 0.01).map((q) => paint(q.g.translate(0, 0, z), col)); };
  const hook = () => { const t = new Trace(); t.strokeStyle = 'x'; t.lineWidth = 0.1; t.beginPath(); t.moveTo(-0.14, -0.13); t.bezierCurveTo(-0.12, -0.3, 0.17, -0.3, 0.16, -0.1); t.bezierCurveTo(0.15, 0.02, 0, 0, 0, 0.12); t.stroke(); return t.solids(() => 0.05).map((q) => paint(q.g.translate(0, 0.01, 0.36), '#ffd077')).concat(paint(new SphereGeometry(0.066, 12, 8).translate(0, -0.23, 0.36), '#ffd077')); };
  // dark outer edge, light stripe, bright middle: a small target
  const disc = (face: string, deep: string, pale: string, extra: BufferGeometry[]) => merge([puck(0.468, 0.52, 0.13, 0, deep), puck(0.43, 0.1, 0.05, 0.245, pale), puck(0.385, 0.1, 0.045, 0.275, face), ...extra]);
  const shells = {
    colors: PAINTS.map((p, i) => { const r = p.symbol === 'ring', k = p.symbol === 'square' ? 0.27 : 0.29; return disc(FACE[i], DEEP[i], PALE[i], [...sign(p.symbol, k, 0.328, 0.03, r ? '#d9cfba' : DEEP[i]), ...sign(p.symbol, k - 0.036, 0.355, 0.05, r ? '#34457f' : '#fffaf0')]); }),
    hidden: disc('#4d3a4a', '#241826', '#7d6474', hook()), mat: new MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0, envMapIntensity: 0.22 }), hot: new MeshBasicMaterial({ color: new Color('#ffcf7a').multiplyScalar(2) }),
  };

  // ---------- sunset poster ----------
  const poster: NonNullable<Look['dress']> = (back, q) => {
    hideCity(back);
    const { vw, vh, lit } = q, R = Math.min(2, Math.max(1, 1300 / vh)), W = Math.round(vw * R), H = Math.round(vh * R), k = (Math.min(vw, vh * 0.62) / 390) * R, base = H * 0.338, rng = makeRng(q.index * 977 + 5);
    const s = canvas(W, H), g = s.createLinearGradient(0, 0, 0, base); g.addColorStop(0, '#1d0f33'); g.addColorStop(0.45, '#341640'); g.addColorStop(0.8, '#5a1f3c'); g.addColorStop(1, '#7d2f36'); s.fillStyle = g; s.fillRect(0, 0, W, H);
    // sun with its rainbow, darker towards the outside so that bursts stay the brightest thing
    const sx = W / 2, sy = base - 14 * k; [[142, '#23434f'], [125, '#3f2338'], [108, '#74292f'], [91, '#a63d2b'], [74, '#cf6229'], [57, '#e08f33'], [40, '#f0c064']].forEach(([r, c]) => { s.fillStyle = c as string; s.beginPath(); s.arc(sx, sy, (r as number) * k, 0, 7); s.fill(); });
    const twinkle = (x: number, y: number, r: number, col: string) => { s.fillStyle = col; s.beginPath(); for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2; s.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); s.quadraticCurveTo(x, y, x + Math.cos(a + Math.PI / 2) * r, y + Math.sin(a + Math.PI / 2) * r); } s.fill(); };
    for (let i = 0; i < 17; i++) { const x = rng() * W, y = rng() * base * 0.62; if (Math.hypot(x - sx, y - sy) > 150 * k) twinkle(x, y, (rng() < 0.3 ? 6 : 3.2) * k, rng() < 0.5 ? '#f3d9a0' : '#c98a7a'); }
    const pill = (c: Ctx, x: number, y: number, w: number, h: number, col: string) => { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, h / 2); c.fill(); };
    pill(s, -30 * k, base * 0.55, 96 * k, 13 * k, '#4b1f45'); pill(s, 8 * k, base * 0.55 + 13 * k, 84 * k, 11 * k, '#4b1f45'); pill(s, W - 78 * k, base * 0.42, 100 * k, 13 * k, '#46204a'); pill(s, W - 112 * k, base * 0.42 + 13 * k, 86 * k, 11 * k, '#46204a');
    const ridge = (c: Ctx, y: number, amp: number, len: number, col: string, o: number) => { c.fillStyle = col; c.beginPath(); c.moveTo(-5, H); for (let x = -5; x <= W + 5; x += 4) c.lineTo(x, y - (Math.sin(x / (len * k) + o) + 0.35 * Math.sin(x / (len * 0.45 * k) + o * 2)) * amp * k); c.lineTo(W + 5, H); c.fill(); };
    ridge(s, base - 26 * k, 17, 64, '#55244a', 0.3);
    sheet(back, s, -9, 0.45);

    const c = canvas(W, H); ridge(c, base - 13 * k, 9, 48, '#3f1b3f', 2.6);
    // rows of painted houses climbing the hills at both sides
    const COL = ['#c9566b', '#d98a3a', '#3b8d8a', '#c7b08c', '#8b5a96', '#b8482f']; let n = Math.floor(rng() * 6);
    const house = (x: number, y: number, m: number) => { const w = 19 * m, h = 33 * m; c.fillStyle = COL[n++ % 6]; c.fillRect(x, y - h, w, h + 40 * k); c.beginPath(); c.moveTo(x - 1.5 * m, y - h); c.lineTo(x + w / 2, y - h - 11 * m); c.lineTo(x + w + 1.5 * m, y - h); c.fill(); c.fillStyle = 'rgba(40,14,40,.3)'; c.fillRect(x + w - 4 * m, y - h, 4 * m, h + 40 * k); c.fillStyle = '#f6e6c4'; c.fillRect(x - 1.5 * m, y - h - 1, w + 3 * m, 2.4 * m); for (const yy of [7, 20]) for (const xx of [3, 9.5]) { c.fillStyle = rng() < 0.3 + lit * 0.7 ? '#ffd77e' : '#4a2348'; c.beginPath(); c.roundRect(x + xx * m, y - h + yy * m, 4.2 * m, 8 * m, [2.1 * m, 2.1 * m, 0, 0]); c.fill(); } };
    for (let i = 0; i < 4; i++) { house(i * 19.5 * k - 6 * k, base - (10 - i * 4) * k, k); house(W - (i + 1) * 19.5 * k + 6 * k, base - (12 - i * 4) * k, k); }
    // the bridge
    const L = canvas(W, H); L.save(); L.translate(W / 2, base + 2 * k); L.scale(k * 1.12, k * 1.12); L.fillStyle = L.strokeStyle = '#ee5a2c'; L.lineCap = 'round'; cityAt(q.index).landmark(L, '#ffd77e'); L.restore();
    c.save(); c.globalAlpha = 1; c.drawImage(L.canvas, 0, 0); L.globalCompositeOperation = 'source-in'; L.fillStyle = '#a8321f'; L.fillRect(0, 0, W, H); c.globalCompositeOperation = 'destination-over'; c.restore(); c.save(); c.globalCompositeOperation = 'source-over'; c.drawImage(L.canvas, 0, 0); c.restore(); L.globalCompositeOperation = 'source-atop'; L.fillStyle = '#ee5a2c'; L.fillRect(0, 0, W, H); c.drawImage(L.canvas, -1.7 * k, -0.4 * k);
    if (lit > 0.25) for (let i = -10; i <= 10; i++) { c.fillStyle = '#ffe3a0'; c.beginPath(); c.arc(W / 2 + i * 14 * k, base - 33 * k, 1.5 * k, 0, 7); c.fill(); }
    // fog: flat rounded bands, one colour each
    pill(c, W * 0.03, base - 24 * k, 118 * k, 14 * k, '#b98390'); pill(c, W * 0.2, base - 12 * k, 128 * k, 14 * k, '#d3a49c'); pill(c, W * 0.56, base - 20 * k, 132 * k, 14 * k, '#c08d93'); pill(c, W * 0.42, base - 8 * k, 124 * k, 13 * k, '#d3a49c'); pill(c, W * 0.8, base - 9 * k, 100 * k, 13 * k, '#b98390'); pill(c, -20 * k, base - 8 * k, 84 * k, 13 * k, '#a87285');
    // wall painting below the town, seen behind the menus: one broad stripe that swings from left to right
    c.fillStyle = '#371a22'; c.fillRect(0, base + 3 * k, W, H); const B = ['#2c3f41', '#5c4126', '#6b3520', '#5a2521', '#3f1c26'], bw = 24 * k; c.lineWidth = bw + 1;
    B.forEach((col, i) => { const o = i * bw, r = 150 * k; c.strokeStyle = col; c.beginPath(); c.moveTo(-40, base + 62 * k + o); c.lineTo(W * 0.34, base + 62 * k + o); c.arc(W * 0.34, base + 62 * k + r + 60 * k, r + 60 * k - o, -Math.PI / 2, 0); c.lineTo(W * 0.34 + r + 60 * k - o, H + 40); c.stroke(); });
    sheet(back, c, 6, 0.3);
  };

  // ---------- board ----------
  const STRIPES = ['#f0dcb2', '#2f8d88', '#e9ab36', '#e4702b', '#bd4229'].map((c) => matt({ color: c }));
  const wall = canvas(512, 512); wall.fillStyle = '#573529'; wall.fillRect(0, 0, 512, 512); wall.lineWidth = 27; ['#643c2d', '#704432', '#784935', '#6b4030'].forEach((col, i) => { wall.strokeStyle = col; for (const dy of [-512, 0, 512]) { wall.beginPath(); for (let x = -20; x <= 540; x += 6) wall.lineTo(x, dy + 150 + i * 27 + Math.sin((x / 512) * Math.PI * 2) * 82); wall.stroke(); } });
  const face = texture(wall); face.wrapS = face.wrapT = RepeatWrapping; face.repeat.set(0.13, 0.13); const board = matt({ map: face }), cream = matt({ color: '#fbeccb' }), yolk = matt({ color: '#f0a62d' }), stem = matt({ color: '#4f8a5b' }), rust = matt({ color: '#cf4f2b' });
  /** box with oval corners */
  const oval = (w: number, h: number, rx: number, ry: number, d: number) => { const s = new Shape(), a = w / 2, b = h / 2, c = 0.45; s.moveTo(-a + rx, -b); s.lineTo(a - rx, -b); s.bezierCurveTo(a - rx * c, -b, a, -b + ry * c, a, -b + ry); s.lineTo(a, b - ry); s.bezierCurveTo(a, b - ry * c, a - rx * c, b, a - rx, b); s.lineTo(-a + rx, b); s.bezierCurveTo(-a + rx * c, b, -a, b - ry * c, -a, b - ry); s.lineTo(-a, -b + ry); s.bezierCurveTo(-a, -b + ry * c, -a + rx * c, -b, -a + rx, -b); return new ExtrudeGeometry(s, { depth: d, bevelSize: 0.03, bevelThickness: 0.03, bevelOffset: -0.03, bevelSegments: 2, curveSegments: 18 }).translate(0, 0, -d); };
  const daisy = (r: number): [BufferGeometry, BufferGeometry] => { const p: BufferGeometry[] = []; for (let i = 0; i < 8; i++) p.push(new CapsuleGeometry(r * 0.27, r * 0.3, 6, 14).scale(1, 1, 0.4).translate(0, r * 0.6, 0).rotateZ((i / 8) * Math.PI * 2)); return [merge(p.map((g) => paint(g, '#fff'))), new SphereGeometry(r * 0.34, 18, 12).scale(1, 1, 0.6)]; };
  const rimGeo = slotRim(0.125, 0.3, 0.05, TUBE_W, TUBE_H, 0.62), fillGeo = slotFill(1.18, 4.56, 0.58), padGeo = slotFill(1.54, 4.9, 0.77), washGeo = (() => { const s = new Shape(); s.moveTo(-0.5, 1.6); s.bezierCurveTo(-0.25, 1.86, 0.2, 1.36, 0.5, 1.66); s.lineTo(0.5, -1.7); s.bezierCurveTo(0.5, -2.36, -0.5, -2.36, -0.5, -1.7); s.closePath(); return new ExtrudeGeometry(s, { depth: 0.01, bevelEnabled: false, curveSegments: 16 }); })();
  const dropShape = (m: number) => { const s = new Shape(); s.moveTo(0, 0.42 * m); s.bezierCurveTo(0.05 * m, 0.25 * m, 0.29 * m, 0.06 * m, 0.29 * m, -0.14 * m); s.bezierCurveTo(0.29 * m, -0.5 * m, -0.29 * m, -0.5 * m, -0.29 * m, -0.14 * m); s.bezierCurveTo(-0.29 * m, 0.06 * m, -0.05 * m, 0.25 * m, 0, 0.42 * m); return s; }, dropPart = (m: number, z: number, y: number, col: string) => paint(new ExtrudeGeometry(dropShape(m), { depth: 0.06, bevelEnabled: false, curveSegments: 14 }).translate(0, y, z), col);
  const dropGeo = merge([dropPart(1.3, 0, 0, '#fffaf0'), dropPart(1.02, 0.05, -0.01, '#1f7fd6'), dropPart(0.6, 0.1, -0.06, '#6cc0f5')]), dropM = matt({ vertexColors: true });
  const rest = new Color('#e6c08a'), inner = new Color('#1c0d10'), sea = new Color('#4aa9e6'), amber = new Color('#ffcf2e');

  return {
    id: 'groovy', burst: { shape: 'drop', many: 0.8, wide: 1.75, light: 0, inner: '#ffb23a', tips: ['#ff7a2e', '#ffd77a', '#3fb8a8'] }, skin: true, shells, bead: rust,
    light: { key: ['#fff1dc', 2.3], hemi: ['#fff4e6', '#a5786a', 1.6], rim: ['#ffffff', 0], env: 0.35, bloom: 0.14, flash: 0.22 },
    ground: 'void main(){vec3 c=texture2D(bg,v).rgb;c+=vec3(1.,.55,.2)*aura*.05*smoothstep(wl,0.,v.y);gl_FragColor=vec4(c,1.);}',
    dress: poster,
    tube(wet) {
      const group = new Group(), rimM = matt({ color: rest }), fillM = new MeshBasicMaterial({ color: inner }), padM = new MeshBasicMaterial({ color: '#fff' });
      const rim = new Mesh(rimGeo, rimM), fill = new Mesh(fillGeo, fillM), pad = new Mesh(padGeo, padM); pad.position.z = -0.6; fill.position.z = -0.56; rim.position.z = -0.42; rim.castShadow = rim.receiveShadow = true;
      const washM = new MeshBasicMaterial({ color: '#2f8fe0', transparent: true, opacity: 0.44, depthWrite: false }), wash = new Mesh(washGeo, washM), drop = new Mesh(dropGeo, dropM); wash.position.z = 0.44; wash.renderOrder = 3; drop.position.set(0, 2, 0.5); drop.renderOrder = 4; drop.castShadow = true;
      group.add(pad, fill, rim, wash, drop); const tint = new Color();
      return { group, update(f) {
        const pale = f.tint.r > 0.95 && f.tint.g > 0.8 && f.tint.b < 0.95; tint.copy(pale ? amber : f.tint);
        const g = Math.min(1, f.glow * (pale ? 1.9 : 1)), w = f.wet; rimM.color.copy(rest).lerp(sea, w).lerp(tint, g); rimM.emissive.copy(tint).multiplyScalar(g * (pale ? 0.35 : 0.5));
        pad.visible = g > 0.02; padM.color.copy(tint).multiplyScalar(pale ? 0.72 : 0.55 * g + 0.1); fillM.color.copy(inner).lerp(tint, g * (pale ? 0.16 : 0.2));
        wash.visible = drop.visible = w > 0.001; washM.opacity = 0.44 * w; drop.scale.setScalar(Math.max(0.001, w * 0.86)); drop.position.y = 2 + Math.sin(f.time * 2.2 + f.index) * 0.04;
      } };
    },
    rack(c) {
      const { s, cx, top, rowH, gap } = c, rows = c.perRow.length, h = rows * rowH + (rows - 1) * gap, W = Math.min(c.vw - 4, c.wide + 0.95 * s) / s, side = Math.max(0.05, (W - (c.wide / s - 0.02)) / 2 / 5), tall = 0.165, low = 0.085, y0 = top - 1.3 * s, y1 = top + h + 0.78 * s;
      STRIPES.forEach((m, i) => { const a = y0 + i * tall * s, b = y1 - i * low * s; c.add(oval(W - 2 * i * side, (b - a) / s, 1.35 - i * 0.13, 1.75 - i * 0.2, 0.3), m, cx, (a + b) / 2, -1.02 + i * 0.05); });
      const a = y0 + 5 * tall * s, b = y1 - 5 * low * s; c.add(oval(W - 10 * side, (b - a) / s, 0.72, 0.78, 0.3), board, cx, (a + b) / 2, -0.76);
      // two plastic daisies carry the fuse
      const px = W / 2 - 1.15, [petals, heart] = daisy(0.5); for (const e of [-1, 1]) { const y = y0 - 0.42 * s; c.add(new CylinderGeometry(0.06, 0.06, 0.9, 10), stem, cx + e * px * s, y0 - 0.1 * s, -0.98); c.add(e < 0 ? petals : petals.clone(), cream, cx + e * px * s, y, -0.85); c.add(e < 0 ? heart : heart.clone(), yolk, cx + e * px * s, y, -0.76); }
      // small records in the free corners
      const room = (c.wide / s - c.perRow[rows - 1] * (c.pitch / s)) / 2, r = Math.min(0.62, room * 0.62); if (rows > 1 && c.perRow[rows - 1] < c.perRow[0] && r > 0.3) for (const e of [-1, 1]) { const x = cx + e * (W / 2 - 5 * side - r * 0.98 - 0.06) * s, y = b - (r + 0.12) * s, black: BufferGeometry[] = [paint(new CylinderGeometry(r, r, 0.08, 40).rotateX(Math.PI / 2), '#2a1a1c')]; for (const q of [0.56, 0.72, 0.87]) black.push(paint(new TorusGeometry(r * q, 0.012, 5, 40).translate(0, 0, 0.045), '#5a4242')); black.push(paint(new CylinderGeometry(r * 0.38, r * 0.38, 0.04, 28).rotateX(Math.PI / 2).translate(0, 0, 0.05), e < 0 ? '#e4702b' : '#2f8d88'), paint(new CylinderGeometry(r * 0.07, r * 0.07, 0.03, 12).rotateX(Math.PI / 2).translate(0, 0, 0.075), '#2a1a1c')); c.add(merge(black), dropM, x, y, -0.7); }
      return { rope: { x0: cx - px * s, x1: cx + px * s, y: y0 - 0.42 * s } };
    },
  };
}
