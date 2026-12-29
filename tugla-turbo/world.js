/* Arazi, yol, deniz, gökyüzü, dağlar ve bitki örtüsü. 1 birim = 1 metre */
'use strict';
const ROAD_HALF = 6.5, WALL = ROAD_HALF + 7;

const THEMES = {
  vadi: { name: 'Derin Vadi', rain: .35, dirt: false, hill: 13, sky: ['#5b6772', '#9aa7ae'], fog: '#93a0a6', fogNear: 130, fogFar: 1100,
    grass: ['#3f5230', '#566238', '#6d6439'], trees: 2600, heather: 1800, rocks: 420, walls: true, water: true, castle: true, snow: 150 },
  kir: { name: 'Yüksek Kırlar', rain: 0, dirt: false, hill: 11, sky: ['#6c7a88', '#c3cbcb'], fog: '#aab5b6', fogNear: 190, fogFar: 1500,
    grass: ['#56642f', '#7a6f3c', '#6e4a52'], trees: 500, heather: 4200, rocks: 500, walls: true, sheep: 90, water: false, castle: true, snow: 190 },
  kiyi: { name: 'Batı Kıyısı', rain: .15, dirt: false, hill: 9, sky: ['#536272', '#d9c9b2'], fog: '#9dabb3', fogNear: 190, fogFar: 1600,
    grass: ['#4d6034', '#767043', '#5d5a3a'], trees: 300, heather: 2600, rocks: 600, walls: false, sheep: 30, water: true, lighthouse: true, snow: 999 },
  orman: { name: 'Göl Ormanı', rain: .5, dirt: true, hill: 10, sky: ['#48555a', '#8d9a94'], fog: '#7d8b85', fogNear: 80, fogFar: 700,
    grass: ['#2f4428', '#46512c', '#5b4c30'], trees: 4200, heather: 1600, rocks: 300, walls: false, water: true, snow: 999 },
  gecit: { name: 'Dağ Geçidi', rain: .2, dirt: false, hill: 17, sky: ['#57687c', '#c7d0d6'], fog: '#a2afb9', fogNear: 150, fogFar: 1500,
    grass: ['#4b5636', '#6b6545', '#57534a'], trees: 900, heather: 2000, rocks: 1100, walls: true, water: false, snow: 75 }
};

function seeded(seed) { let s = seed % 2147483647 || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
const smooth = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
function hash2(x, y) { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); }
function noise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const fbm = (x, y, o = 4) => { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += noise(x, y) * a; x = x * 2.03 + 11.7; y = y * 2.03 + 5.3; a *= .5; } return s; };

/* ---------- pist: inişli çıkışlı kapalı devre ---------- */
function makeTrack(seed, radius, wiggle, hill) {
  const rand = seeded(seed * 977 + 13), pts = [];
  const k1 = 2 + (rand() * 2 | 0), k2 = 4 + (rand() * 2 | 0), p1 = rand() * 6.28, p2 = rand() * 6.28, q1 = rand() * 6.28, q2 = rand() * 6.28;
  for (let i = 0; i < 32; i++) {
    const a = i / 32 * Math.PI * 2;
    const r = radius * (1 + wiggle * (Math.sin(a * k1 + p1) * .65 + Math.sin(a * k2 + p2) * .35));
    const h = 6 + hill * 1.4 + hill * Math.sin(a * 2 + q1) + hill * Math.sin(a * 5 + q2) * .28;
    pts.push(new THREE.Vector3(Math.cos(a) * r * 1.3, h, Math.sin(a) * r));
  }
  const curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal');
  curve.arcLengthDivisions = 2000;
  const length = curve.getLength(), N = Math.round(length / 3), ds = length / N, S = [];
  for (let i = 0; i < N; i++) {
    const p = curve.getPointAt(i / N), t = curve.getTangentAt(i / N);
    const tl = Math.hypot(t.x, t.z), tx = t.x / tl, tz = t.z / tl;
    S.push({ p, tx, tz, rx: -tz, rz: tx, slope: t.y / tl });
  }
  for (let i = 0; i < N; i++) {                  // + sağa viraj
    const a = S[(i - 2 + N) % N], b = S[(i + 2) % N];
    S[i].k = ((b.tx - a.tx) * S[i].rx + (b.tz - a.tz) * S[i].rz) / (4 * ds);
  }
  return {
    length, N, ds, S,
    at(s, d = 0) {
      const u = (((s % length) + length) % length) / ds, i = u | 0, f = u - i, A = S[i % N], B = S[(i + 1) % N];
      const tx = A.tx + (B.tx - A.tx) * f, tz = A.tz + (B.tz - A.tz) * f, l = Math.hypot(tx, tz);
      return { x: A.p.x + (B.p.x - A.p.x) * f - tz / l * d, y: A.p.y + (B.p.y - A.p.y) * f, z: A.p.z + (B.p.z - A.p.z) * f + tx / l * d, tx: tx / l, tz: tz / l, k: A.k + (B.k - A.k) * f, slope: A.slope };
    },
    /* verilen noktanın pist üstündeki karşılığı; hint: önceki örnek */
    locate(x, z, hint) {
      let best = hint, bd = 1e18;
      for (let j = -12; j <= 12; j++) { const i = (hint + j + N) % N, q = S[i].p, d = (q.x - x) ** 2 + (q.z - z) ** 2; if (d < bd) { bd = d; best = i; } }
      const q = S[best], dx = x - q.p.x, dz = z - q.p.z, along = dx * q.tx + dz * q.tz;
      return { i: best, s: best * ds + along, d: dx * q.rx + dz * q.rz };
    }
  };
}

/* ---------- arazi ---------- */
function makeTerrain(themeKey, track, seed) {
  const th = THEMES[themeKey], S = track.S;
  let cx = 0, cz = 0, ext = 0;
  for (const q of S) { cx += q.p.x / S.length; cz += q.p.z / S.length; }
  for (const q of S) ext = Math.max(ext, Math.abs(q.p.x - cx), Math.abs(q.p.z - cz));
  const half = ext + 520, R = 230, cell = half * 2 / R, H = new Float32Array((R + 1) * (R + 1));
  const ox = seed * 13.7, oz = seed * 7.9;
  const waterY = th.water ? 1 : -200;
  for (let j = 0; j <= R; j++) for (let i = 0; i <= R; i++) {
    const x = cx - half + i * cell, z = cz - half + j * cell;
    let bd = 1e18, q = S[0];
    for (let n = 0; n < S.length; n += 3) { const p = S[n].p, d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < bd) { bd = d; q = S[n]; } }
    const dist = Math.sqrt(bd), outer = (x - q.p.x) * (q.p.x - cx) + (z - q.p.z) * (q.p.z - cz) > 0;
    const n1 = fbm(x * .0065 + ox, z * .0065 + oz), n2 = fbm(x * .025 + oz, z * .025 + ox, 3);
    const far = smooth(20, 260, dist);
    let h;
    if (themeKey === 'vadi') h = outer ? q.p.y + far * (50 + n1 * 190) + (n2 - .5) * 14 : q.p.y - smooth(10, 120, dist) * (q.p.y + 22) + (n2 - .5) * 8;
    else if (themeKey === 'kir') h = q.p.y + (n1 - .47) * 90 * far + (n2 - .5) * 9 + smooth(250, 520, dist) * 45 * n1;
    else if (themeKey === 'kiyi') h = outer ? q.p.y - smooth(14, 85, dist + (n2 - .5) * 36) * (q.p.y + 16) : q.p.y + far * (8 + n1 * 70) + (n2 - .5) * 8;
    else if (themeKey === 'orman') h = outer ? q.p.y + far * (n1 - .3) * 120 + (n2 - .5) * 9 : q.p.y - smooth(16, 130, dist) * (q.p.y + 14) + (n2 - .5) * 6;
    else h = q.p.y + (outer ? 1 : -.75) * smooth(14, 210, dist) * (40 + n1 * 120) + (n2 - .5) * 18 * far;
    const flat = 1 - smooth(ROAD_HALF + cell * 1.5, ROAD_HALF + cell * 1.5 + 30, dist);
    h = h * (1 - flat) + (q.p.y - .35) * flat;
    H[j * (R + 1) + i] = h;
  }
  return {
    cx, cz, half, cell, R, H, waterY, ext,
    height(x, z) {
      const u = Math.max(0, Math.min(R - .001, (x - cx + half) / cell)), v = Math.max(0, Math.min(R - .001, (z - cz + half) / cell));
      const i = u | 0, j = v | 0, fu = u - i, fv = v - j, w = R + 1;
      /* üçgenlemeyle aynı: köşegen (i,j+1)-(i+1,j) */
      const a = H[j * w + i], b = H[j * w + i + 1], c = H[(j + 1) * w + i], d = H[(j + 1) * w + i + 1];
      return fu + fv <= 1 ? a + (b - a) * fu + (c - a) * fv : d + (c - d) * (1 - fu) + (b - d) * (1 - fv);
    }
  };
}

function canvasTex(w, h, draw, repeat = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
const grain = (g, w, h, base, spread, n, rand) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { const v = rand() > .5 ? 255 : 0; g.fillStyle = `rgba(${v},${v},${v},${rand() * spread})`; g.fillRect(rand() * w, rand() * h, 1 + rand() * 2, 1 + rand() * 2); }
};
const TEX = {};
function textures() {
  if (TEX.ready) return TEX;
  const rand = seeded(5);
  TEX.asphalt = canvasTex(256, 512, (g, w, h) => {
    grain(g, w, h, '#3b3f44', .14, 9000, rand);
    for (const x of [70, 186]) { g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x - 18, 0, 36, h); }   // lastik izi
    g.fillStyle = '#cfd0c8'; g.fillRect(9, 0, 6, h); g.fillRect(w - 15, 0, 6, h);
    g.fillStyle = '#d6c99a'; g.fillRect(w / 2 - 3, 0, 6, h * .45);
  });
  TEX.mud = canvasTex(256, 512, (g, w, h) => {
    grain(g, w, h, '#5c4733', .2, 12000, rand);
    for (const x of [62, 100, 156, 194]) { g.fillStyle = 'rgba(30,18,8,.35)'; g.fillRect(x - 12, 0, 24, h); }
    for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(120,135,145,.25)'; g.beginPath(); g.ellipse(rand() * w, rand() * h, 8 + rand() * 18, 4 + rand() * 12, 0, 0, 7); g.fill(); }
  });
  TEX.ground = canvasTex(256, 256, (g, w, h) => grain(g, w, h, '#d9d9d9', .3, 14000, rand));
  TEX.ripple = canvasTex(256, 256, (g, w, h) => {
    const img = g.createImageData(w, h);
    const W = Array.from({ length: 26 }, () => { const fx = (rand() * 22 | 0) - 11, fy = (rand() * 22 | 0) - 11; return [fx, fy, rand() * 6.283, 1.6 / (2 + Math.hypot(fx, fy))]; });
    const wave = (x, y) => W.reduce((s, [fx, fy, p, a]) => s + Math.sin((x * fx + y * fy) / 256 * 6.283 + p) * a, 0);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; img.data[i] = 128 + (wave(x - 1, y) - wave(x + 1, y)) * 260; img.data[i + 1] = 128 + (wave(x, y - 1) - wave(x, y + 1)) * 260; img.data[i + 2] = 255; img.data[i + 3] = 255; }
    g.putImageData(img, 0, 0);
  });
  TEX.ripple.encoding = THREE.LinearEncoding;
  TEX.ready = true;
  return TEX;
}

function ribbon(track, width, yOff, uvLen, offset = 0) {
  const pos = [], uv = [], idx = [], N = track.N;
  for (let i = 0; i <= N; i++) {
    const q = track.S[i % N];
    for (const side of [-1, 1]) { const d = offset + side * width / 2; pos.push(q.p.x + q.rx * d, q.p.y + yOff, q.p.z + q.rz * d); uv.push((side + 1) / 2, i * track.ds / uvLen); }
    if (i < N) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

/* ---------- gökyüzü ve uzak dağlar ---------- */
function makeSky(th) {
  const tex = canvasTex(1024, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h * .52);
    gr.addColorStop(0, th.sky[0]); gr.addColorStop(.85, th.sky[1]); gr.addColorStop(1, th.fog);
    g.fillStyle = th.fog; g.fillRect(0, 0, w, h); g.fillStyle = gr; g.fillRect(0, 0, w, h * .52);
    /* katman katman bulut */
    const img = g.getImageData(0, 0, w, h * .5 | 0), d = img.data;
    for (let y = 0; y < img.height; y++) {
      const fade = smooth(0, .12, 1 - y / img.height);
      for (let x = 0; x < w; x++) {
        const a = x / w * 6.283, nx = Math.cos(a) * 3.4 + 7, nz = Math.sin(a) * 3.4 + 3;
        const n = fbm(nx + y * .006, y * .026 + nz, 5), n2 = fbm(nz * 1.7, y * .05 + nx * 1.7, 4);
        const light = (smooth(.46, .72, n) * 58 - smooth(.5, .74, n2) * 44) * fade, i = (y * w + x) * 4;
        d[i] += light; d[i + 1] += light; d[i + 2] += light * .97;
      }
    }
    g.putImageData(img, 0, 0);
  }, false);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(2600, 32, 20), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: false }));
  sky.renderOrder = -10;
  return sky;
}
function makeMountains(th, terr, seed) {
  const group = new THREE.Group(), haze = new THREE.Color(th.fog);
  const layers = [[terr.half + 120, 190, '#2f3d34', .42], [terr.half + 420, 300, '#3b4a52', .62], [terr.half + 800, 420, '#55656f', .78]];
  layers.forEach(([r, height, color, mix], li) => {
    const seg = 360, rows = 8, pos = [], col = [], idx = [], base = new THREE.Color(color), snow = new THREE.Color('#dfe6ea');
    for (let i = 0; i <= seg; i++) {
      const a = i / seg * Math.PI * 2, nx = Math.cos(a) * 4 + seed + li * 9, nz = Math.sin(a) * 4 + li * 5;
      const peak = height * (.18 + Math.pow(fbm(nx, nz, 5), 2.2) * 2.3);
      for (let j = 0; j <= rows; j++) {
        const f = j / rows, rr = r + (f - .5) * 260 + (fbm(nx * 3 + j, nz * 3, 3) - .5) * 90;
        const y = -30 + peak * Math.pow(f, 1.25) * (j === rows ? 1 : .86 + .28 * fbm(nx * 5 + j * 1.3, nz * 5, 3));
        pos.push(terr.cx + Math.cos(a) * rr, y, terr.cz + Math.sin(a) * rr);
        const c = base.clone().multiplyScalar(.75 + .6 * fbm(nx * 9 + j * .8, nz * 9 + j, 3));
        if (y > height * .62 && fbm(nx * 14 + j, nz * 14, 3) > .45) c.lerp(snow, .75);
        c.lerp(haze, mix + (1 - f) * .2).convertSRGBToLinear();
        col.push(c.r, c.g, c.b);
      }
    }
    for (let i = 0; i < seg; i++) for (let j = 0; j < rows; j++) { const a = i * (rows + 1) + j, b = a + rows + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx);
    group.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide, toneMapped: false })));
  });
  return group;
}

/* ---------- bitki örtüsü ve yapılar ---------- */
function mergeColored(parts) {
  const b = new Builder();
  for (const [geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0] of parts) b.add(geo, color, x, y, z, rx, ry, rz);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(b.nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(b.col, 3));
  return g;
}
function pineGeo(rand) {
  const parts = [[new THREE.CylinderGeometry(.16, .26, 2, 5).toNonIndexed(), '#3b2d22', 0, 1, 0]];
  for (let i = 0; i < 6; i++) {
    const r = 1.9 - i * .27, cone = new THREE.ConeGeometry(r, 1.7, 9, 1, true).toNonIndexed(), p = cone.attributes.position;
    for (let v = 0; v < p.count; v++) if (p.getY(v) < 0) { const k = .75 + hash2(p.getX(v) * 9 + i, p.getZ(v) * 9) * .5; p.setXYZ(v, p.getX(v) * k, p.getY(v) - (k - 1) * .5, p.getZ(v) * k); }
    cone.computeVertexNormals();
    parts.push([cone, ['#1d3526', '#234030', '#294a36'][i % 3], 0, 2 + i * .83, 0, 0, i * .7, 0]);
  }
  return mergeColored(parts);
}
function rockGeo() {
  const g = new THREE.DodecahedronGeometry(1, 1).toNonIndexed(), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const k = .72 + hash2(p.getX(i) * 4 + p.getY(i), p.getZ(i) * 4) * .55; p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * .7, p.getZ(i) * k); }
  g.computeVertexNormals();
  return mergeColored([[g, '#6c6f6c']]);
}
function tuftGeo() {
  const parts = [], blade = new THREE.ConeGeometry(.09, .75, 3).toNonIndexed();
  for (let i = 0; i < 9; i++) parts.push([blade, '#ffffff', (hash2(i, 1) - .5) * 1.1, .28, (hash2(i, 2) - .5) * 1.1, (hash2(i, 3) - .5) * .9, 0, (hash2(i, 4) - .5) * .9]);
  return mergeColored(parts);
}
function sheepGeo() {
  const wool = new THREE.IcosahedronGeometry(.55, 1).toNonIndexed(), head = new THREE.BoxGeometry(.28, .34, .4).toNonIndexed(), leg = new THREE.BoxGeometry(.11, .45, .11).toNonIndexed();
  const parts = [[wool, '#d8d5ca', 0, .75, 0], [wool, '#d8d5ca', 0, .76, -.35], [head, '#26231f', 0, .92, .68]];
  for (const x of [-.25, .25]) for (const z of [-.45, .2]) parts.push([leg, '#26231f', x, .22, z]);
  return mergeColored(parts);
}
function wallGeo() {
  const parts = [], b = new THREE.BoxGeometry(1, 1, 1).toNonIndexed();
  for (let row = 0; row < 3; row++) for (let i = 0; i < 4; i++) {
    const m = new THREE.Matrix4().makeScale(.72, .3, .5);
    const g = b.clone().applyMatrix4(m);
    parts.push([g, ['#77776f', '#66675f', '#85837a'][(i + row) % 3], 0, .17 + row * .3, -1.2 + i * .8 + (row % 2) * .2, 0, (hash2(i, row) - .5) * .25, 0]);
  }
  return mergeColored(parts);
}
function fenceGeo() {
  const post = new THREE.BoxGeometry(.14, 1.1, .14).toNonIndexed(), rail = new THREE.BoxGeometry(.06, .1, 3).toNonIndexed();
  return mergeColored([[post, '#5a4a38', 0, .55, -1.5], [rail, '#6b5a44', 0, .85, 0], [rail, '#6b5a44', 0, .45, 0]]);
}
const WHITE = new THREE.Color(1, 1, 1);
function instances(scene, geo, list, shadow) {
  if (!list.length) return;
  const mesh = new THREE.InstancedMesh(geo, MAT.world, list.length), m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  list.forEach((it, i) => {
    q.setFromAxisAngle(up, it.ry || 0);
    m.compose(p.set(it.x, it.y, it.z), q, s.set(it.s, it.s * (it.sy || 1), it.s));
    mesh.setMatrixAt(i, m);
    mesh.setColorAt(i, it.c || WHITE);          // r128: ortak malzemede her örneklemede renk olmalı
  });
  mesh.frustumCulled = false; mesh.castShadow = shadow; mesh.receiveShadow = true;
  scene.add(mesh);
}

function castleGeo() {
  const b = new Builder(), stone = ['#6e6d66', '#62625c', '#79766d'];
  const box = (w, h, d, c, x, y, z) => b.add(new THREE.BoxGeometry(w, h, d).toNonIndexed(), c, x, y + h / 2, z);
  const tower = (x, z, r, h, roof) => {
    b.add(new THREE.CylinderGeometry(r, r * 1.08, h, 14).toNonIndexed(), stone[0], x, h / 2, z);
    if (roof) b.add(new THREE.ConeGeometry(r * 1.2, r * 1.8, 14).toNonIndexed(), '#33404a', x, h + r * .9, z);
    else for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; box(1.1, 1.4, 1.1, stone[2], x + Math.cos(a) * r * .92, h, z + Math.sin(a) * r * .92); }
    for (let y = 5; y < h - 2; y += 6) box(.7, 1.8, .4, '#1b1d1f', x, y, z + r);
  };
  box(26, 14, 16, stone[1], 0, 0, 0); box(14, 26, 12, stone[0], -4, 0, -2);
  for (let x = -13; x <= 13; x += 3.2) box(1.6, 1.6, 1, stone[2], x, 14, 7.6);
  for (let x = -10; x <= 2; x += 3) box(1.5, 1.5, 1, stone[2], x, 26, 3.6);
  for (let x = -9; x <= 9; x += 4.5) for (const y of [4, 9]) box(.9, 2, .3, '#1b1d1f', x, y, 8.1);
  tower(-14, 7, 4.2, 22, true); tower(14, 7, 3.8, 18, false); tower(8, -8, 5, 34, true); tower(-13, -8, 3, 16, false);
  box(34, 6, 1.6, stone[1], 0, 0, 20); box(1.6, 5, 16, stone[2], -17, 0, 12);
  return b.mesh(MAT.world);
}
function lighthouseGroup() {
  const b = new Builder(), cyl = (rt, rb, h, c, y) => b.add(new THREE.CylinderGeometry(rt, rb, h, 16).toNonIndexed(), c, 0, y + h / 2, 0);
  cyl(2.4, 3.2, 8, '#d8d4c8', 0); cyl(2.1, 2.4, 5, '#8c3a34', 8); cyl(1.8, 2.1, 7, '#d8d4c8', 13); cyl(2.6, 2.6, .6, '#2c3034', 20); cyl(2.2, 0, 2.4, '#2c3034', 23);
  const g = new THREE.Group(); g.add(b.mesh(MAT.world));
  const lamp = new Builder(); lamp.add(new THREE.CylinderGeometry(1.4, 1.4, 2.4, 12).toNonIndexed(), '#ffe9b0', 0, 21.8, 0); g.add(lamp.mesh(MAT.glow, false));
  return g;
}

/* ---------- sahne ---------- */
function buildWorld(themeKey, track, seed) {
  const th = THEMES[themeKey], scene = new THREE.Scene(), rand = seeded(seed * 31 + 7), T = textures();
  scene.fog = new THREE.Fog(new THREE.Color(th.fog).convertSRGBToLinear(), th.fogNear, th.fogFar);
  const sun = addLights(scene, { hemiSky: 0xcfdbe6, hemiGround: 0x565a42, hemi: .95, sun: 0xfff0da, sunPower: 1.05 });
  const sky = makeSky(th); scene.add(sky);
  const terr = makeTerrain(themeKey, track, seed);
  scene.add(makeMountains(th, terr, seed));

  /* arazi ağı */
  const { R, H, cell, cx, cz, half } = terr, w = R + 1;
  const pos = new Float32Array(w * w * 3), col = new Float32Array(w * w * 3), uv = new Float32Array(w * w * 2), idx = [];
  const C = hex => new THREE.Color(hex), grass = th.grass.map(C), rock = C('#62645f'), sand = C('#b7a785'), snow = C('#e4eaee'), wet = C('#54503f'), tmp = new THREE.Color();
  for (let j = 0; j <= R; j++) for (let i = 0; i <= R; i++) {
    const n = j * w + i, x = cx - half + i * cell, z = cz - half + j * cell, h = H[n];
    pos.set([x, h, z], n * 3); uv.set([x / 9, z / 9], n * 2);
    const slope = Math.hypot(H[j * w + Math.min(R, i + 1)] - H[j * w + Math.max(0, i - 1)], H[Math.min(R, j + 1) * w + i] - H[Math.max(0, j - 1) * w + i]) / (2 * cell);
    tmp.copy(grass[0]).lerp(grass[1], smooth(.35, .65, fbm(x * .018, z * .018, 3))).lerp(grass[2], smooth(.52, .7, fbm(x * .011 + 40, z * .011, 4)));
    tmp.multiplyScalar(.82 + fbm(x * .07, z * .07, 2) * .42);
    tmp.lerp(rock, smooth(.55, 1.0, slope + (fbm(x * .09, z * .09, 2) - .5) * .5));
    if (h > th.snow) tmp.lerp(snow, smooth(th.snow, th.snow + 45, h + (fbm(x * .03, z * .03, 3) - .5) * 70) * (1 - smooth(1.1, 1.8, slope)));
    if (th.water) { if (themeKey === 'kiyi') tmp.lerp(sand, 1 - smooth(2.2, 5.5, h)); else tmp.lerp(wet, 1 - smooth(1.5, 4, h)); }
    tmp.convertSRGBToLinear(); col.set([tmp.r, tmp.g, tmp.b], n * 3);
  }
  for (let j = 0; j < R; j++) for (let i = 0; i < R; i++) { const a = j * w + i, b = a + 1, c = a + w, d = c + 1; idx.push(a, c, b, c, d, b); }
  const tg = new THREE.BufferGeometry();
  tg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); tg.setAttribute('color', new THREE.BufferAttribute(col, 3)); tg.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  tg.setIndex(idx); tg.computeVertexNormals();
  const ground = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ vertexColors: true, map: T.ground, roughness: .96, metalness: 0 }));
  ground.receiveShadow = true; scene.add(ground);

  /* yol: banket + asfalt/toprak */
  const road = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.receiveShadow = true; scene.add(m); };
  road(ribbon(track, ROAD_HALF * 2 + 3.4, -.06, 8), new THREE.MeshStandardMaterial({ color: C(th.dirt ? '#4c4030' : '#6a675c').convertSRGBToLinear(), map: T.ground, roughness: .95, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
  road(ribbon(track, ROAD_HALF * 2, .02, th.dirt ? 22 : 12), new THREE.MeshStandardMaterial({ map: th.dirt ? T.mud : T.asphalt, roughness: th.dirt ? .7 : th.rain > .1 ? .2 : .45, metalness: th.dirt ? .05 : .25, envMap: MAT.envMap, envMapIntensity: th.dirt ? .4 : .9, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }));

  /* deniz / göl */
  let water = null;
  if (th.water) {
    const map = T.ripple.clone(); map.needsUpdate = true; map.repeat.set(95, 95);
    water = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), new THREE.MeshStandardMaterial({ color: C(themeKey === 'kiyi' ? '#33505c' : '#263a40').convertSRGBToLinear(), roughness: .12, metalness: .55, normalMap: map, normalScale: new THREE.Vector2(.22, .22), envMap: MAT.envMap, envMapIntensity: 1.1 }));
    water.rotation.x = -Math.PI / 2; water.position.set(cx, terr.waterY, cz); scene.add(water);
  }

  /* yol çevresi */
  const clear = (x, z, min) => { for (let n = 0; n < track.N; n += 3) { const p = track.S[n].p; if ((p.x - x) ** 2 + (p.z - z) ** 2 < min * min) return false; } return true; };
  const scatter = (count, min, max, test, make) => {
    const out = [];
    for (let tries = 0; out.length < count && tries < count * 4; tries++) {
      const q = track.S[rand() * track.N | 0], side = rand() < .5 ? -1 : 1, d = min + Math.pow(rand(), 1.5) * (max - min);
      const x = q.p.x + q.rx * d * side + (rand() - .5) * 12, z = q.p.z + q.rz * d * side + (rand() - .5) * 12;
      const y = terr.height(x, z);
      if (y < terr.waterY + .8 || !test(x, z, y) || !clear(x, z, min)) continue;
      out.push(make(x, y, z));
    }
    return out;
  };
  const clump = (x, z) => fbm(x * .012 + 3, z * .012 + 9, 3) > (themeKey === 'orman' ? .38 : .52);
  const tint = a => new THREE.Color().setScalar(a);
  const pine = pineGeo(rand);
  instances(scene, pine, scatter(th.trees, WALL + 3, 260, (x, z, y) => clump(x, z) && y < 120, (x, y, z) => ({ x, y: y - .3, z, s: .9 + rand() * 1.3, sy: .9 + rand() * .5, ry: rand() * 6, c: tint(.7 + rand() * .6) })), false);
  instances(scene, rockGeo(), scatter(th.rocks, WALL + 1.5, 190, () => true, (x, y, z) => { const s = .4 + Math.pow(rand(), 3) * 3.6; return { x, y: y + s * .15, z, s, ry: rand() * 6, c: tint(.7 + rand() * .5) }; }), false);
  const tuftColors = th.grass.map(c => C(c).convertSRGBToLinear().multiplyScalar(1.5));
  instances(scene, tuftGeo(), scatter(th.heather + 1600, ROAD_HALF + 2.4, 70, () => true, (x, y, z) => ({ x, y: y - .1, z, s: .6 + rand() * .9, ry: rand() * 6, c: tuftColors[rand() * 3 | 0] })), false);
  if (th.sheep) instances(scene, sheepGeo(), scatter(th.sheep, WALL + 3, 90, () => true, (x, y, z) => ({ x, y, z, s: .9 + rand() * .3, ry: rand() * 6 })), true);
  /* sınır: taş duvar ya da tahta çit */
  const fence = [];
  for (let s = 0; s < track.length; s += 3) for (const side of [-1, 1]) {
    const p = track.at(s, side * (WALL + .6)), y = terr.height(p.x, p.z);
    if (y > terr.waterY + .3 && clear(p.x, p.z, WALL - 1)) fence.push({ x: p.x, y: Math.max(y, p.y - .6) - .05, z: p.z, s: 1, ry: Math.atan2(p.tx, p.tz) });
  }
  instances(scene, th.walls ? wallGeo() : fenceGeo(), fence, true);

  /* simge yapılar: start düzlüğünün karşısında */
  const st = track.S[0];
  const landmark = (obj, dists, offset, minRoad) => {
    for (const d of dists) for (const off of [offset, -offset, offset * 2.5, -offset * 2.5]) {
      const x = st.p.x + st.tx * d + st.rx * off, z = st.p.z + st.tz * d + st.rz * off;
      let y = terr.height(x, z);
      for (const [ax, az] of [[-18, -12], [18, -12], [-18, 20], [18, 20], [0, 20]]) y = Math.min(y, terr.height(x + ax, z + az));
      if (y > terr.waterY + 2 && y < 110 && clear(x, z, minRoad)) { obj.position.set(x, y - 1, z); obj.rotation.y = Math.atan2(st.p.x - x, st.p.z - z); scene.add(obj); return; }
    }
  };
  if (th.castle) landmark(castleGeo(), [150, 200, 260, 110, 320], 30, 55);
  if (th.lighthouse) landmark(lighthouseGroup(), [130, 190, 90, 250], 45, 30);

  /* start çizgisi: taş ayaklar ve ahşap kiriş */
  const a = new Builder(), yaw = new THREE.Matrix4().compose(new THREE.Vector3(st.p.x, st.p.y, st.p.z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(st.tx, st.tz)), new THREE.Vector3(1, 1, 1));
  for (const side of [-1, 1]) for (let i = 0; i < 7; i++) a.add(boxGeo(1.4 - i * .03, .86, 1.4 - i * .03, .08), i % 2 ? '#72716a' : '#64645d', side * (ROAD_HALF + 1.6), .43 + i * .86, 0, 0, i * .04, 0, yaw);
  a.add(boxGeo(ROAD_HALF * 2 + 6, .6, .7, .06), '#4a3a2a', 0, 6.3, 0, 0, 0, 0, yaw);
  a.add(boxGeo(7, 1.1, .2, .04), '#1f2a24', 0, 5.4, 0, 0, 0, 0, yaw);
  for (let i = -12; i < 12; i++) for (let j = 0; j < 2; j++) a.add(boxGeo(.55, .03, .55, .01), (i + j) % 2 ? '#ddd9cc' : '#17181a', i * .55 + .27, .06, j * .55 - .27, 0, 0, 0, yaw);
  scene.add(a.mesh(MAT.world));

  return { scene, sun, sky, water, terr, th };
}
function animateWorld(world, t, cam) {
  world.sky.position.copy(cam.position);
  if (world.water) world.water.material.normalMap.offset.set(t * .006, t * .011);
}
/* yoldaysa yol yüksekliği, dışındaysa arazi */
function surfaceAt(world, track, x, z, hint) {
  const loc = track.locate(x, z, hint), road = track.at(loc.s, 0).y, ad = Math.abs(loc.d);
  const t = smooth(ROAD_HALF + 1.4, ROAD_HALF + 5, ad);
  const h = t > 0 ? road * (1 - t) + Math.max(world.terr.height(x, z), world.terr.waterY) * t : road + .02;
  return { ...loc, h };
}
