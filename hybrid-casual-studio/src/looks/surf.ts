/** Look "Sahil Kulübesi" (Sydney): a wall of sun-bleached boards on the beach, surfboards as containers, sails and a bridge at sunset. */
import { BufferGeometry, Mesh, Shape, TorusGeometry, CatmullRomCurve3, TubeGeometry, Vector3 } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { cityAt } from '../game/city';
import { merge, paint } from '../gfx/trace';
import type { Look } from './look';
import { PICTURE, band, cut, gradient, hideCity, matt, mix, painting, sheetOf, sideRoom, shellsOf, slots, solid, strokes, type C2 } from './fiesta';
import './surf.css';

export function surfLook(): Look {
  // ---------- shells: painted wooden toy blocks, a little worn along the edges ----------
  const shells = shellsOf((face, edge) => [paint(new RoundedBoxGeometry(0.92, 0.89, 0.86, 3, 0.13), edge), paint(new RoundedBoxGeometry(0.85, 0.82, 0.12, 3, 0.055).translate(0, 0, 0.4), face)], 0.455, 0.285, '#fffaf0',
    matt({ vertexColors: true, roughness: 0.85 }, 'float gr=vn(vec2(vP.x*2.+vn(vP.xy*2.)*1.5,vP.y*22.));diffuseColor.rgb*=.93+.12*gr;vec2 wq=abs(vP.xy)-vec2(.395,.38);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.58,.34),step(.44,vP.z)*step(vP.z,.468)*smoothstep(-.012,.02,max(wq.x,wq.y)+.02*vn(vP.xy*14.))*.55);', 0.2), 0.03);

  // ---------- slots: surfboards standing upright ----------
  const board = (a: number, b: number) => { const s = new Shape(), n = 80; for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2, y = Math.sin(t), x = Math.cos(t); s[i ? 'lineTo' : 'moveTo'](Math.sign(x) * a * Math.pow(Math.abs(1 - Math.pow(Math.abs(y), 4.6)), 0.62), b * y); } s.closePath(); return s; };
  const A = 0.665, B = 2.62, stripe = matt({ color: '#ffffff', vertexColors: true }, '', 0.08);
  const stringer = (() => { const parts: BufferGeometry[] = [paint(new RoundedBoxGeometry(0.075, 4.86, 0.02, 1, 0.008), '#f0dcb4')]; for (const [y, h, col] of [[1.98, 0.13, '#e8735c'], [2.14, 0.07, '#f0dcb4']] as const) { const hw = A * Math.pow(1 - Math.pow(y / B, 4.6), 0.62) - 0.1; parts.push(paint(new RoundedBoxGeometry(hw * 2, h, 0.024, 1, 0.008).translate(0, y, 0), col)); } parts.push(paint(new RoundedBoxGeometry(0.09, 0.34, 0.1, 2, 0.03).translate(0, -2.31, 0.03), '#e8735c')); return merge(parts); })();
  const tube = slots({ rim: band(board(A, B), board(A - 0.085, B - 0.1), 0.3, 0.03), rimZ: -0.4, fill: solid(board(A - 0.06, B - 0.07), 0.02, 0), fillZ: -0.5, sheet: sheetOf(1.0, -2.1, 1.5, 0.2), rest: '#f7e8c9', inner: '#2f6f7d', light: 0.1, fillCode: 'diffuseColor.rgb*=mix(.78,1.,smoothstep(2.5,1.0,vP.y))*(.96+.08*vn(vec2(vP.x*18.,vP.y*1.5)));', halo: [0.66, 2.55, 0.6], drop: [0, 2.24, 0.3],
    extra: (g) => { const m = new Mesh(stringer, stripe); m.position.z = -0.47; m.receiveShadow = true; g.add(m); } });

  // ---------- hut wall ----------
  const wall = matt({ vertexColors: true }, 'float wx=vn(vec2(vP.x*9.+vn(vP.xy*vec2(1.5,.5))*3.,vP.y*.55+floor(vP.x)*7.));float kn=smoothstep(.55,.95,vn(vec2(vP.x*26.,vP.y*1.1+3.)));diffuseColor.rgb*=.90+.13*wx-.07*kn;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.50,.50),smoothstep(.70,.92,fbm(vP.xy*vec2(2.4,.9)+4.))*.16);', 0.05);
  const beam = matt({ color: '#4c9aa0' }, 'diffuseColor.rgb*=.88+.16*vn(vec2(vP.x*.9,vP.y*24.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.64,.50),smoothstep(.72,.8,vn(vP.xy*vec2(2.,17.)+5.))*.6);', 0.06);
  const beamDark = matt({ color: '#5a4a3e' }), rope = matt({ color: '#d9b27a' }, 'diffuseColor.rgb*=.72+.4*sin(vP.x*46.+vP.y*60.);', 0.08), cork = matt({ color: '#f26d55' }, '', 0.15), flagsM = matt({ vertexColors: true, side: 2 }, '', 0.16), sandM = matt({ color: '#e6c48c' }, 'diffuseColor.rgb*=.90+.14*fbm(vP.xy*vec2(3.,6.))+.10*(h21(floor(vP.xy*34.))-.5);', 0.08);

  // ---------- things washed ashore ----------
  const shell = (c: C2, x: number, y: number, r: number, a: number, col: string) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = mix(col, '#6b2f3a', 0.35); c.beginPath(); c.moveTo(-0.24 * r, 0.52 * r); c.lineTo(0.24 * r, 0.52 * r); c.lineTo(0, 0.2 * r); c.fill(); const n = 7; for (let i = 0; i < n; i++) { const q = -Math.PI / 2 + (i - (n - 1) / 2) * 0.36; c.fillStyle = i % 2 ? col : mix(col, '#fff8ea', 0.45); c.beginPath(); c.moveTo(0, 0.42 * r); c.lineTo(Math.cos(q - 0.2) * r * 0.92, 0.42 * r + Math.sin(q - 0.2) * r * 1.15); c.quadraticCurveTo(Math.cos(q) * r * 1.12, 0.42 * r + Math.sin(q) * r * 1.38, Math.cos(q + 0.2) * r * 0.92, 0.42 * r + Math.sin(q + 0.2) * r * 1.15); c.fill(); } c.restore(); };
  const star = (c: C2, x: number, y: number, r: number, a: number, col: string) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; c.strokeStyle = col; c.lineWidth = r * 0.3; c.beginPath(); for (let i = 0; i < 10; i++) { const q = (i / 10) * Math.PI * 2 - Math.PI / 2, d = i % 2 ? r * 0.36 : r * 0.85; c.lineTo(Math.cos(q) * d, Math.sin(q) * d); } c.closePath(); c.fill(); c.stroke(); c.fillStyle = mix(col, '#fff4d8', 0.6); for (let i = 0; i < 5; i++) for (let j = 1; j < 4; j++) { const q = (i / 5) * Math.PI * 2 - Math.PI / 2; c.beginPath(); c.arc(Math.cos(q) * r * 0.24 * j, Math.sin(q) * r * 0.24 * j, r * 0.055, 0, 7); c.fill(); } c.restore(); };
  const heap = (c: C2, flip: number) => { c.fillStyle = '#e8c88f'; c.beginPath(); c.moveTo(-1.6, 1); c.quadraticCurveTo(-1.5 , -0.1, -0.6, -0.05); c.quadraticCurveTo(0.6, 0.1, 1.6, 1); c.fill(); c.fillStyle = 'rgba(150,100,50,.28)'; for (let i = 0; i < 40; i++) { const x = -1.4 + ((i * 0.618) % 1) * 2.7, y = 0.35 + ((i * 0.377) % 1) * 0.6; c.beginPath(); c.arc(x, y, 0.022, 0, 7); c.fill(); } if (flip) { star(c, -0.55, -0.12, 0.6, 0.25, '#f0764f'); shell(c, 0.42, 0.36, 0.42, 0.35, '#e79aa6'); } else { shell(c, -0.55, 0.0, 0.58, -0.25, '#ef9f86'); star(c, 0.4, 0.42, 0.36, 0.6, '#f2b04a'); shell(c, -1.05, 0.55, 0.3, 0.3, '#8fc3c0'); } };
  const heapL = cut(3.3, 2.1, (c) => heap(c, 0)), heapR = cut(3.3, 2.1, (c) => { c.scale(-1, 1); heap(c, 1); });
  const ring = merge(Array.from({ length: 8 }, (_, i) => paint(new TorusGeometry(0.46, 0.17, 12, 9, Math.PI / 4).rotateZ((i * Math.PI) / 4), i % 2 ? '#fff6e6' : '#e85a4a'))), ringM = matt({ vertexColors: true }, '', 0.14);

  return {
    id: 'surf', burst: { shape: 'drop', wide: 1.25, light: 0.15, puff: 0.25, inner: '#eafcff', tips: ['#eafcff', '#5fd6d8', '#ffd98a'] }, skin: true, shells, bead: cork,
    light: { key: ['#fff2dc', 2.25], hemi: ['#f3fbff', '#d8b48e', 1.2], rim: ['#ffffff', 0], env: 0, bloom: 0.16, flash: 0.24 },
    ground: PICTURE, tube,
    dress(back, q) {
      hideCity(back); const city = cityAt(q.index), lit = q.lit;
      painting(back, q, -9, 0.6, (c, W, H, k, rng) => {
        const base = H * 0.372; c.fillStyle = gradient(c, 0, base, [[0, '#0b3350'], [0.34, '#155a6c'], [0.6, '#4d7d7e'], [0.8, '#d1856c'], [1, '#f3a071']]); c.fillRect(0, 0, W, H);
        // wide flat bands of colour, like a screen-printed poster
        const bandAt = (y: number, a: number, col: string, o: number) => { c.globalAlpha = a; c.fillStyle = col; c.beginPath(); c.moveTo(-9, H); for (let x = -9; x <= W + 9; x += 5) c.lineTo(x, y + Math.sin((x / k) / 58 + o) * 7 * k + Math.sin((x / k) / 23 + o * 2) * 2.4 * k); c.lineTo(W + 9, H); c.fill(); c.globalAlpha = 1; };
        bandAt(base * 0.3, 0.30, '#1f6f7c', 1); bandAt(base * 0.52, 0.34, '#5f8f88', 2.6); bandAt(base * 0.67, 0.42, '#c98370', 4); bandAt(base * 0.82, 0.55, '#f0946a', 5.2);
        c.fillStyle = '#ffce8f'; c.beginPath(); c.arc(W * 0.15, base * 0.80, 25 * k, 0, 7); c.fill();
        c.fillStyle = '#eaf6f2'; for (let i = 0; i < 22; i++) { c.globalAlpha = 0.25 + rng() * 0.45; c.beginPath(); c.arc(rng() * W, rng() * base * 0.42, (0.5 + rng() * 0.8) * k, 0, 7); c.fill(); } c.globalAlpha = 1;
        const cloud = (x: number, y: number, z: number, col: string) => { c.fillStyle = col; for (const [dx, dy, l] of [[-34, 0, 62], [-18, -8, 54], [-46, 8, 44]]) { c.beginPath(); c.roundRect(x + dx * z, y + dy * z, l * z, 7.6 * z, 3.8 * z); c.fill(); } };
        cloud(W * 0.9, base * 0.47, 1.05 * k, '#3f8488'); cloud(W * 0.08, base * 0.6, 0.85 * k, '#a98e84');
      }, false);
      painting(back, q, 6, 0.4, (c, W, H, k, rng) => {
        const base = H * 0.372, mid = W / 2, sea = base - 13 * k;
        const hill = (y: number, amp: number, len: number, col: string, o: number) => { c.fillStyle = col; c.beginPath(); c.moveTo(-9, base + 9 * k); for (let x = -9; x <= W + 9; x += 4) { const u = (x - mid) / k / len; c.lineTo(x, y - amp * k * (0.5 + 0.5 * Math.sin(u + o)) * (0.7 + 0.3 * Math.sin(u * 2.7 + o))); } c.lineTo(W + 9, base + 9 * k); c.fill(); };
        hill(sea, 24, 40, '#7a6f82', 0.5);
        for (let i = -11; i <= 11; i++) { const x = mid + (i * 19 + rng() * 9) * k, away = Math.abs(x - mid) / k, h1 = (12 + rng() * 34) * k, w1 = (11 + rng() * 6) * k; if (away < 74 || (x > mid && away < 175)) continue; c.fillStyle = mix('#56647d', '#7a6f82', rng() * 0.6); c.fillRect(x, sea - h1, w1, h1 + 4 * k); for (let yy = 0; yy * 7 * k < h1 - 8 * k; yy++) for (const e of [0.22, 0.6]) if (rng() < 0.2 + lit * 0.5) { c.fillStyle = '#ffd898'; c.fillRect(x + w1 * e, sea - h1 + (4 + yy * 7) * k, 2.4 * k, 3 * k); } }
        // flat bay in three matt stripes
        c.fillStyle = '#2f7f88'; c.fillRect(0, sea, W, H); c.fillStyle = '#276e7b'; c.fillRect(0, sea + 9 * k, W, H); c.fillStyle = '#1f5e6e'; c.fillRect(0, sea + 21 * k, W, H); strokes(c, rng, 30, 0, sea + 3 * k, W, sea + 34 * k, 26 * k, 1.7 * k, '#a8d4c8', 0.5);
        // sails and bridge
        c.save(); c.translate(mid - 12 * k, sea + 6 * k); c.scale(k * 1.32, k * 1.32); const shade = mix('#c9b4b4', '#fff3da', 0.3 + 0.7 * lit); c.fillStyle = gradient(c, -66, 0, [[0, shade], [0.72, mix(shade, '#c98f7c', 0.32)], [0.83, '#b5806c'], [1, '#8f5d58']]); c.strokeStyle = '#4b5a70'; city.landmark(c, '#fff');
        c.strokeStyle = 'rgba(140,90,95,.55)'; c.lineWidth = 0.9; for (const [x, w1, h1] of [[-48, 24, 36], [-32, 34, 54], [-10, 38, 66], [18, 22, 38]]) for (const t of [0.35, 0.65]) { c.beginPath(); c.moveTo(x + w1 * t, -11); c.quadraticCurveTo(x + w1 * (0.35 + t * 0.4), -h1 * 0.62, x + w1, -h1); c.stroke(); }
        c.lineWidth = 1; c.strokeStyle = '#4b5a70'; for (let i = -4; i <= 4; i++) { const x = 108 + i * 10, y = -14 - 44 * Math.sqrt(Math.max(0, 1 - ((x - 108) / 46) ** 2)); c.beginPath(); c.moveTo(x, -16); c.lineTo(x, y); c.stroke(); } c.fillStyle = '#b5806c'; for (const x of [58, 150]) { c.fillRect(x, -32, 9, 32); } c.restore();
        // little sailing boats
        const boat = (x: number, y: number, z: number, col: string) => { c.fillStyle = '#fff3dc'; c.beginPath(); c.moveTo(x, y - 20 * z); c.lineTo(x + 11 * z, y - 3 * z); c.lineTo(x, y - 3 * z); c.fill(); c.fillStyle = col; c.beginPath(); c.moveTo(x - 1.6 * z, y - 17 * z); c.lineTo(x - 9 * z, y - 3 * z); c.lineTo(x - 1.6 * z, y - 3 * z); c.fill(); c.fillStyle = '#8a4f45'; c.beginPath(); c.moveTo(x - 11 * z, y - 1.6 * z); c.lineTo(x + 13 * z, y - 1.6 * z); c.lineTo(x + 9 * z, y + 3 * z); c.lineTo(x - 7 * z, y + 3 * z); c.fill(); };
        boat(W * 0.11, sea + 9 * k, 1.0 * k, '#f0764f'); boat(W * 0.245, sea + 1 * k, 0.62 * k, '#e8b04a');
        // shore and dunes, seen on the menus
        const shoreY = H * 0.515, shore = (y: number, col: string, amp: number, o: number) => { c.fillStyle = col; c.beginPath(); c.moveTo(-9, H + 9); for (let x = -9; x <= W + 9; x += 5) c.lineTo(x, y + Math.sin((x / k) / 52 + o) * amp * k); c.lineTo(W + 9, H + 9); c.fill(); };
        shore(shoreY - 34 * k, '#2f7f88', 5, 1); shore(shoreY - 12 * k, '#cfe6d6', 7, 2.2); shore(shoreY - 4 * k, '#b98d63', 7, 2.35); shore(shoreY + 12 * k, '#d0a472', 9, 2.7); shore(H * 0.66, '#c6976a', 12, 4.2); shore(H * 0.82, '#b88961', 10, 5.6);
        c.fillStyle = '#8d6244'; for (let i = 0; i < 260; i++) { c.globalAlpha = 0.12 + rng() * 0.2; const y = shoreY + 26 * k + rng() * (H - shoreY); c.beginPath(); c.ellipse(rng() * W, y, (0.8 + rng() * 1.5) * k, 0.8 * k, 0, 0, 7); c.fill(); } c.globalAlpha = 1;
      });
    },
    rack(c) {
      const { s, cx, top, rowH, gap } = c, rows = c.perRow.length, w = Math.min(c.vw - 8, c.wide + 0.55 * s), y0 = top - 0.62 * s, y1 = top + rows * rowH + (rows - 1) * gap + 0.62 * s, W = w / s, H = (y1 - y0) / s, cy = (y0 + y1) / 2;
      // upright boards of different length make the outline of a hand-built hut
      const n = Math.max(6, Math.round(W / 0.92)), pw = W / n, parts: BufferGeometry[] = [], tones = ['#f4e8cf', '#eee1c8', '#f7ecd6', '#e4dccb', '#f1e4c9'];
      for (let i = 0; i < n; i++) { const a = [0.16, -0.02, 0.1, 0.22, 0.04, 0.18, -0.04][(i * 3) % 7], b = [0.05, 0.2, 0.0, 0.14, 0.24, 0.08][(i * 5) % 6], h = H + a + b; parts.push(paint(new RoundedBoxGeometry(pw - 0.035, h, 0.3, 2, 0.05).translate(-W / 2 + (i + 0.5) * pw, (a - b) / 2, ((i * 7) % 3) * 0.012), tones[(i * 2) % 5])); }
      c.add(merge(parts), wall, cx, cy, -0.8).castShadow = false; const gapM = c.add(new RoundedBoxGeometry(W - 0.12, H - 0.1, 0.1, 1, 0.04), beamDark, cx, cy, -0.98); gapM.castShadow = gapM.receiveShadow = false;
      for (const y of [y0 - 0.34 * s]) c.add(new RoundedBoxGeometry(W + 0.12, 0.3, 0.34, 2, 0.07), beam, cx, y, -0.72);
      if (rows > 1) c.add(new RoundedBoxGeometry(W - 0.02, 0.17, 0.12, 2, 0.05), beam, cx, top + rowH + gap / 2, -0.63);
      // sand heaped against the foot of the wall
      { // a low dune: thin at both ends and rounded underneath, so it also looks right when the wall is narrow
        const sh = new Shape(), X = W / 2 + 1.1, top2 = (x: number) => (0.42 + 0.08 * Math.sin(x * 1.3 + 1) + 0.04 * Math.sin(x * 3.1)) * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(x) / X, 3)), 0.8);
        sh.moveTo(-X, 0); for (let i = 1; i <= 48; i++) { const x = -X + (i / 48) * 2 * X; sh.lineTo(x, top2(x)); } for (let i = 47; i > 0; i--) { const x = -X + (i / 48) * 2 * X; sh.lineTo(x, -0.62 * Math.pow(Math.max(0, 1 - (x / X) ** 2), 0.6)); } sh.closePath();
        c.add(solid(sh, 0.3, 0.05), sandM, cx, y1 + 0.42 * s, -0.52).castShadow = false; }
      const L = cx - w / 2, R = cx + w / 2, free = sideRoom(c, w, 1.42), m = Math.min(0.85, 0.42 + free * 0.3);
      for (const q of [0, 1]) { const o = c.add(q ? heapR.g : heapL.g, q ? heapR.m : heapL.m, q ? R - (free > 0.6 ? 0.62 : 0.35) * s : L + (free > 0.6 ? 0.62 : 0.35) * s, y1 - (free > 0.6 ? 0.3 : 0.02) * s, free > 0.6 ? -0.3 : -0.32, s * (free > 0.6 ? m : 0.45)); o.userData.own = false; }
      if (free > 0.85) { const o = c.add(ring, ringM, L + Math.min(1.3, free * 0.5 + 0.03) * s, y1 - 2.75 * s, -0.5, s * Math.min(0.95, (free - 0.16) / 1.28)); o.userData.own = false; o.rotation.z = 0.4; }
      // pennants under the beam
      const fy = y0 - 0.2 * s, fw = 0.52, fn = Math.floor((W - 0.2) / fw), flags: BufferGeometry[] = [], cols = ['#ef6a52', '#fff1d6', '#f2b544', '#2f8f98'];
      for (let i = 0; i < fn; i++) { const t = new Shape(); t.moveTo(-0.19, 0); t.lineTo(0.19, 0); t.lineTo(0, -0.42); t.closePath(); const x = (i - (fn - 1) / 2) * fw, u = ((i / (fn - 1)) * 3) % 1; flags.push(paint(solid(t, 0.02, 0, 1).rotateZ(Math.sin(i * 2.1) * 0.07).translate(x, -Math.sin((i === fn - 1 ? 1 : u) * Math.PI) * 0.12, 0), cols[i % 4])); }
      c.add(merge(flags), flagsM, cx, fy, -0.52);
      const pts = Array.from({ length: 31 }, (_, i) => new Vector3((i / 30 - 0.5) * (W - 0.1), -Math.abs(Math.sin((i / 30) * 3 * Math.PI)) * 0.12, 0)); c.add(new TubeGeometry(new CatmullRomCurve3(pts), 90, 0.035, 6), rope, cx, fy, -0.52);
      for (const q of [0, 1]) { const x = q ? R - 0.32 * s : L + 0.32 * s; c.add(new RoundedBoxGeometry(0.3, 1.15, 0.3, 2, 0.08), beam, x, y0 - 0.72 * s, -0.86); }
      return { rope: { x0: L + 0.32 * s, x1: R - 0.32 * s, y: y0 - 1.02 * s } };
    },
  };
}
