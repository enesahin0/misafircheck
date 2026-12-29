/* Bölgeler, pist üretimi ve manzara */
'use strict';
const THEMES = {
  yayla: { name: 'Kuzey Yaylaları', sky: ['#1a2940', '#4a6075', '#b9c8c8', '#2a3a34'], fog: 0x66808a, near: 70, far: 430,
    hemiSky: 0x9db4c8, hemiGround: 0x1c2a20, hemi: 1.15, sun: 0xd9e4f0, sunPower: 1.35, ground: '#27503a', studs: ['#2f5e42', '#386b4a'],
    road: ['#1d2029', '#20242d'], kerb: ['#b9b2a0', '#3b4048'], rain: 1, dirt: false, scenery: ['pine', 'pine', 'pine', 'pine', 'rock', 'wall'], land: 'castle' },
  okyanus: { name: 'Fırtına Kıyısı', sky: ['#0a0f1e', '#2a3350', '#e08a62', '#14222e'], fog: 0x3d4a5e, near: 70, far: 420,
    hemiSky: 0x8fa6c8, hemiGround: 0x16242c, hemi: .95, sun: 0xffb27a, sunPower: 1.6, ground: '#22332c', studs: ['#294034', '#31493a'],
    road: ['#1b1e28', '#1f222d'], kerb: ['#d8cfbd', '#8f2a32'], rain: .45, dirt: false, scenery: ['rock', 'grass', 'grass', 'rock', 'wall', 'pine'], land: 'sea' },
  sokak: { name: 'Neon Çarşı', sky: ['#05040f', '#1a1236', '#6a2a66', '#0c0a18'], fog: 0x241a3c, near: 45, far: 260,
    hemiSky: 0x7a6ab0, hemiGround: 0x1a1426, hemi: .85, sun: 0x9fb0ff, sunPower: .8, ground: '#14131d', studs: ['#1a1926', '#211f30'],
    road: ['#121219', '#15151e'], kerb: ['#e9e1d2', '#2a2d3a'], rain: .8, dirt: false, scenery: ['tower', 'tower', 'shop', 'lamp', 'lamp', 'box'], land: 'city' },
  ralli: { name: 'Çamur Ormanı', sky: ['#10161a', '#3b4a45', '#a7a58a', '#2a2c1e'], fog: 0x5a604e, near: 40, far: 250,
    hemiSky: 0xb8c0a8, hemiGround: 0x2a2416, hemi: 1.05, sun: 0xf0d9a8, sunPower: 1.3, ground: '#1f3020', studs: ['#27391f', '#324524'],
    road: ['#4a3524', '#523b28'], kerb: ['#6b4f34', '#3f2d1e'], rain: .25, dirt: true, scenery: ['pine', 'pine', 'pine', 'log', 'rock', 'tape'], land: 'mountain' },
  hiz: { name: 'Sıfır Hattı', sky: ['#070b18', '#232a58', '#f0784a', '#1a1420'], fog: 0x4a3550, near: 90, far: 480,
    hemiSky: 0x93a4e0, hemiGround: 0x3a2030, hemi: .95, sun: 0xff9a5c, sunPower: 1.7, ground: '#2a1e2a', studs: ['#332434', '#3d2b3a'],
    road: ['#17171f', '#1a1a23'], kerb: ['#e9e1d2', '#c81f37'], rain: 0, dirt: false, scenery: ['pylon', 'lamp', 'rock', 'arch', 'turbine', 'lamp'], land: 'desert' }
};
const ROAD_HALF = 10;

function seeded(seed) { let s = seed % 2147483647 || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

/* Kapalı devre: merkez etrafında dalgalı yarıçap → kendini kesmez */
function makeTrack(seed, radius, wiggle) {
  const rand = seeded(seed * 977 + 13), pts = [];
  const k1 = 2 + (rand() * 2 | 0), k2 = 4 + (rand() * 3 | 0), p1 = rand() * 6.28, p2 = rand() * 6.28;
  for (let i = 0; i < 28; i++) {
    const a = i / 28 * Math.PI * 2;
    const r = radius * (1 + wiggle * (Math.sin(a * k1 + p1) * .65 + Math.sin(a * k2 + p2) * .35));
    pts.push(new THREE.Vector3(Math.cos(a) * r * 1.3, 0, Math.sin(a) * r));
  }
  const curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal');
  curve.arcLengthDivisions = 1200;
  const length = curve.getLength(), N = Math.round(length / 2.5), ds = length / N, S = [];
  for (let i = 0; i < N; i++) {
    const p = curve.getPointAt(i / N), t = curve.getTangentAt(i / N).normalize();
    S.push({ p, t, r: new THREE.Vector3(-t.z, 0, t.x) });
  }
  for (let i = 0; i < N; i++) {                  // + sağa dönüş
    const a = S[(i - 2 + N) % N].t, b = S[(i + 2) % N].t;
    S[i].k = ((b.x - a.x) * S[i].r.x + (b.z - a.z) * S[i].r.z) / (4 * ds);
  }
  return {
    length, N, ds, S,
    /* s: pist boyunca uzaklık, d: orta çizgiden sapma */
    at(s, d, out) {
      const u = (((s % length) + length) % length) / ds, i = u | 0, f = u - i;
      const A = S[i % N], B = S[(i + 1) % N];
      out.pos.set(A.p.x + (B.p.x - A.p.x) * f, 0, A.p.z + (B.p.z - A.p.z) * f);
      out.tan.set(A.t.x + (B.t.x - A.t.x) * f, 0, A.t.z + (B.t.z - A.t.z) * f).normalize();
      out.right.set(-out.tan.z, 0, out.tan.x);
      out.pos.addScaledVector(out.right, d);
      out.k = A.k + (B.k - A.k) * f;
      return out;
    }
  };
}
const frameOut = () => ({ pos: new THREE.Vector3(), tan: new THREE.Vector3(), right: new THREE.Vector3(), k: 0 });
/* yol yönüne dönük yerleştirme matrisi (yerel -z = ileri) */
function placeMatrix(pos, tan, scale = 1) {
  return new THREE.Matrix4().compose(pos, new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(-tan.x, -tan.z)), new THREE.Vector3(scale, scale, scale));
}
const linear = hex => new THREE.Color(hex).convertSRGBToLinear();

/* ---------- manzara öğeleri (yerel +x yola bakan taraftan uzağa) ---------- */
const PROPS = {
  pine(w, g, m, r) {
    const col = ['#1b4a36', '#245c42', '#2e704d', '#1f523d'][r() * 4 | 0], h = 3 + (r() * 3 | 0);
    w.low('#3d2a1c', 0, 0, 0, 1, 8, 1, false, m);
    for (let i = 0; i < h; i++) { const n = Math.max(2, (h - i) * 2); w.low(col, 0, 2.6 + i * 2, 0, n, 4, n, false, m); w.add(cylGeo(.3, .3, .2, 7), col, n / 2 - .5, 4.3 + i * 2, n / 2 - .5, 0, 0, 0, m); }
    w.low(col, 0, 2.6 + h * 2, 0, 1, 4, 1, true, m);
  },
  rock(w, g, m, r) {
    const col = ['#3d434c', '#4a515a', '#333942'][r() * 3 | 0];
    w.low(col, 0, 0, 0, 5, 5, 4, true, m); w.low(col, 1, 2, .5, 3, 5, 3, true, m); if (r() > .5) w.low('#2a3a30', .5, 4, 0, 2, 3, 2, true, m);
  },
  grass(w, g, m, r) { for (let i = 0; i < 7; i++) w.low(['#3a5340', '#556046', '#2f4636'][i % 3], r() * 8 - 4, 0, r() * 8 - 4, 1, 2 + (r() * 4 | 0), 1, true, m); },
  wall(w, g, m, r) { for (let i = -4; i <= 4; i += 2) { w.low('#575b60', 0, 0, i, 1, 3 + (r() * 2 | 0), 2, true, m); } },
  tower(w, g, m, r) {
    const h = 5 + (r() * 9 | 0), col = ['#1c1b2b', '#23213a', '#181a28'][r() * 3 | 0], neon = ['#ff2a8a', '#22e0ff', '#ffb02a', '#8a5cff'][r() * 4 | 0];
    w.low(col, 4, 0, 0, 7, h * 6, 7, true, m);
    for (let i = 1; i < h; i++) for (let j = -2; j <= 2; j += 2) if (r() > .45) g.add(boxGeo(.1, .9, 1.1, .03), r() > .8 ? neon : '#ffd98a', .42, i * 2.4, j, 0, 0, 0, m);
    g.add(boxGeo(.14, h * 1.8, .18, .04), neon, .4, h * 1.2, 3.3, 0, 0, 0, m);
  },
  shop(w, g, m, r) {
    const neon = ['#ff2a8a', '#22e0ff', '#ffb02a', '#4dff9a'][r() * 4 | 0];
    w.low('#2a2438', 3, 0, 0, 5, 10, 8, true, m); g.add(boxGeo(.12, 1.8, 6, .05), '#ffd9a0', .45, 1.3, 0, 0, 0, 0, m);
    w.low('#3a2f4a', .4, 3, 0, 2, 2, 8, true, m); g.add(boxGeo(.2, .7, 4.5, .08), neon, -.65, 4.5, 0, 0, 0, 0, m);
  },
  lamp(w, g, m) { w.low('#2b2e38', 0, 0, 0, 1, 20, 1, false, m); w.low('#2b2e38', -1.5, 8, 0, 4, 1, 1, false, m); g.add(boxGeo(1.4, .25, .7, .08), '#ffd28a', -2.8, 7.9, 0, 0, 0, 0, m); },
  box(w, g, m, r) { const c = ['#7a2b33', '#1f4a63', '#6b5a22'][r() * 3 | 0]; w.low(c, 1, 0, 0, 4, 7, 9, true, m); if (r() > .5) w.low('#3c3f4b', 1, 2.8, 0, 4, 7, 9, true, m); },
  log(w, g, m) { for (const [y, z] of [[.6, -.7], [.6, .7], [1.7, 0]]) w.add(cylGeo(.65, .65, 6, 10), '#4d331f', 0, y, z, 0, 0, Math.PI / 2, m); },
  tape(w, g, m) { for (let i = -3; i <= 3; i += 3) w.low('#d8cfbd', 0, 0, i, 1, 4, 1, true, m); g.add(boxGeo(.08, .25, 6.4, .03), '#e8641a', 0, 1.35, 0, 0, 0, 0, m); },
  pylon(w, g, m) { for (let i = 0; i < 7; i++) w.low('#3a2f3c', 0, i * 3.2, 0, 7 - i, 8, 1, false, m); w.low('#3a2f3c', 0, 20, 0, 12, 2, 1, false, m); g.add(sphGeo(.35), '#ff2a4d', 0, 23.4, 0, 0, 0, 0, m); },
  arch(w, g, m) { w.low('#2e2836', 1, 0, 0, 2, 22, 2, true, m); g.add(boxGeo(.2, 7, .3, .05), '#22e0ff', -.1, 4.4, 0, 0, 0, 0, m); },
  turbine(w, g, m, r) {
    w.add(cylGeo(.5, 1.1, 26, 10), '#8d8796', 14, 13, 0, 0, 0, 0, m); const a = r() * 2;
    for (let i = 0; i < 3; i++) { const t = a + i * 2.09; w.add(boxGeo(.3, 11, 1.1, .1), '#b9b2c0', 13, 26 + Math.cos(t) * 5.5, Math.sin(t) * 5.5, t, 0, 0, m); }
  }
};

/* uzak silüetler: kale, deniz, dağ, şehir */
function landmarks(theme, track, scene, rand) {
  const L = new Builder(), G = new Builder();
  const th = THEMES[theme];
  let cx = 0, cz = 0, maxR = 0;
  for (const s of track.S) { cx += s.p.x / track.N; cz += s.p.z / track.N; }
  for (const s of track.S) maxR = Math.max(maxR, Math.hypot(s.p.x - cx, s.p.z - cz));
  const haze = (col, h) => '#' + new THREE.Color(col).lerp(new THREE.Color(th.fog), h).getHexString();
  const peak = (x, z, n, col, cap) => { for (let k = 0; k < n; k++) L.low(haze(k > n - 3 && cap ? cap : col, .5 - k * .03), x, k * 9, z, (n - k) * 10 + 4, 23, (n - k) * 8 + 4, false); };
  const castle = (x, z, s) => {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, 0, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(cx - x, cz - z)), new THREE.Vector3(s, s, s));
    for (let i = 0; i < 4; i++) L.low(haze('#1f3027', .2), 0, i * 3, 0, 40 - i * 6, 8, 30 - i * 5, false, m);
    const tower = (tx, tz, h, w) => { L.low(haze('#4d525a', .2), tx, 12, tz, w, h, w, false, m); for (let a = -1; a <= 1; a += 2) for (let b = -1; b <= 1; b += 2) L.low(haze('#4d525a', .2), tx + a * (w / 2 - .5), 12 + h * PH, tz + b * (w / 2 - .5), 1, 4, 1, false, m); for (let i = 1; i < h / 9; i++) G.add(boxGeo(.7, 1.3, .2, .05), '#ffb860', tx, 12 + i * 3.4, tz + w / 2 + .05, 0, 0, 0, m); };
    L.low(haze('#41464e', .2), 0, 12, 0, 14, 22, 9, false, m); for (let i = -6; i <= 6; i += 2) L.low(haze('#41464e', .2), i, 20.8, 4, 1, 3, 1, false, m);
    for (let i = -5; i <= 5; i += 2.5) G.add(boxGeo(.6, 1.4, .2, .05), '#ffb860', i, 16, 4.6, 0, 0, 0, m);
    tower(-8, 3, 36, 5); tower(8, 3, 30, 5); tower(-3, -4, 52, 6); tower(10, -5, 24, 4);
  };
  if (th.land === 'castle' || th.land === 'mountain' || th.land === 'desert') {
    for (let i = 0; i < 22; i++) {
      const a = i / 22 * Math.PI * 2 + rand() * .2, r = maxR + 150 + rand() * 80;
      const col = th.land === 'desert' ? '#3a2436' : th.land === 'castle' ? '#1b2c33' : '#2c3a30';
      peak(cx + Math.cos(a) * r * 1.2, cz + Math.sin(a) * r, 5 + (rand() * 8 | 0), col, th.land === 'castle' && rand() > .5 ? '#7c8a92' : null);
    }
  }
  if (th.land === 'castle') for (let i = 0; i < 3; i++) { const a = i * 2.1 + .5; castle(cx + Math.cos(a) * (maxR + 65) * 1.2, cz + Math.sin(a) * (maxR + 65), 2.1 + rand() * .5); }
  if (th.land === 'castle') {
    /* start düzlüğünün tam karşısında ufka hakim bir kale */
    const st = track.S[0];
    for (let d = 90; d < 600; d += 15) {
      const x = st.p.x + st.t.x * d, z = st.p.z + st.t.z * d;
      if (track.S.every(q => Math.hypot(q.p.x - x, q.p.z - z) > 75)) { castle(x + st.r.x * 14, z + st.r.z * 14, 2.6); break; }
    }
  }
  if (th.land === 'sea') {
    /* pist bir yarımadada: çevresi açık okyanus, deniz fenerleri ve kayalıklar */
    for (let i = 0; i < 26; i++) { const a = rand() * 6.28, r = 1.45 + rand() * .9, x = cx + Math.cos(a) * maxR * r * 1.15, z = cz + Math.sin(a) * maxR * r; for (let k = 0; k < 2 + rand() * 4; k++) L.low('#20252e', x + rand() * 2, k * 5 - 6, z, 12 - k * 2, 13, 10 - k * 2, false); }
    for (let i = 0; i < 2; i++) { const a = i * 3.4 + 1, x = cx + Math.cos(a) * maxR * 1.75, z = cz + Math.sin(a) * maxR * 1.4; L.low('#2a2f38', x, -4, z, 14, 16, 14); for (let k = 0; k < 8; k++) L.low(k % 2 ? '#b33a42' : '#d8cfbd', x, 2 + k * 3.2, z, 6 - (k / 3 | 0), 8, 6 - (k / 3 | 0)); G.add(boxGeo(3, 2.4, 3, .3), '#ffe6a0', x, 29, z); L.low('#2b2e38', x, 30.4, z, 5, 3, 5); }
    castle(cx, cz, 1.3);
  }
  if (th.land === 'city') for (let i = 0; i < 70; i++) {
    const a = i / 70 * 6.28, r = maxR + 70 + rand() * 120, x = cx + Math.cos(a) * r * 1.2, z = cz + Math.sin(a) * r, h = 40 + rand() * 110 | 0;
    L.low('#171430', x, 0, z, 10 + (rand() * 8 | 0), h, 10);
    for (let k = 0; k < 6; k++) G.add(boxGeo(1.2, 1.6, 10.4, .1), ['#ff2a8a', '#22e0ff', '#ffd98a'][rand() * 3 | 0], x + rand() * 6 - 3, rand() * h * PH, z);
  }
  if (!L.empty) scene.add(L.mesh(MAT.far, false));
  if (!G.empty) scene.add(G.mesh(MAT.farGlow, false));
}

/* Bir yarış sahnesi kurar */
function buildWorld(themeKey, track, seed) {
  const th = THEMES[themeKey], scene = new THREE.Scene(), rand = seeded(seed * 31 + 7);
  scene.background = skyTexture(th.sky);
  scene.fog = new THREE.Fog(th.fog, th.near, th.far);
  const sun = addLights(scene, th);

  /* yer / deniz */
  const sea = th.land === 'sea';
  const gm = new THREE.MeshStandardMaterial({ color: linear(th.ground), roughness: .8, metalness: .05 });
  let water = null;
  if (sea) {
    const wg = new THREE.PlaneGeometry(1800, 1800, 90, 90); wg.rotateX(-Math.PI / 2);
    water = new THREE.Mesh(wg.toNonIndexed(), new THREE.MeshStandardMaterial({ color: linear('#0e3346'), roughness: .12, metalness: .65, envMap: MAT.road.envMap, envMapIntensity: 1.1, flatShading: true }));
    water.position.y = -5; scene.add(water);
  } else {
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400), gm);
    ground.rotation.x = -Math.PI / 2; ground.position.y = -.42; ground.receiveShadow = true; scene.add(ground);
  }

  /* pist parçaları: bölümlere ayrılır ki görünmeyenler çizilmesin */
  const CH = 16, chunks = Array.from({ length: CH }, () => ({ road: new Builder(), w: new Builder(), g: new Builder() }));
  const o = frameOut(), o2 = frameOut(), seg = 4, n = Math.ceil(track.length / seg), real = track.length / n;
  for (let i = 0; i < n; i++) {
    const c = chunks[i * CH / n | 0], s = (i + .5) * real;
    track.at(s, 0, o);
    const m = placeMatrix(o.pos, o.tan);
    const wide = ROAD_HALF * 2 + 1.2;
    c.road.add(cached(`road${real.toFixed(2)}`, () => new THREE.BoxGeometry(wide, .4, real + .5).toNonIndexed()), th.road[i % 2], 0, -.2 - (i % 2) * .004, 0, 0, 0, 0, m);
    if (sea) c.w.low('#1f2b2a', 0, -6, 0, 34, 14, Math.ceil(real) + 1, false, m);   // yarımada seti
    if (!th.dirt && i % 2 === 0) c.w.add(boxGeo(.28, .05, real * .55, .02), '#cfc8b4', 0, .015, 0, 0, 0, 0, m);
    if (th.dirt) for (const x of [-3.5, 3.5]) c.road.add(boxGeo(2.2, .03, real + .2, .01), '#38281a', x + Math.sin(i * .3) * 1.2, .01, 0, 0, 0, 0, m);
    for (const side of [-1, 1]) {
      c.w.low(th.kerb[i % 2], side * (ROAD_HALF + 1.1), -.4, 0, 1.2, 1.6, real + .1, false, m);
      for (let j = -1; j <= 1; j += 2) c.w.add(cylGeo(.3, .3, .2, 7), th.kerb[i % 2], side * (ROAD_HALF + 1.1), .32, j * real / 4, 0, 0, 0, m);
      if (themeKey === 'sokak') c.g.add(boxGeo(.1, .1, real * .9, .02), side < 0 ? '#ff2a8a' : '#22e0ff', side * (ROAD_HALF + .45), .08, 0, 0, 0, 0, m);
      if (themeKey === 'hiz' && i % 3 === 0) c.g.add(boxGeo(.16, .5, .9, .05), '#ffb02a', side * (ROAD_HALF + 1.8), .5, 0, 0, 0, 0, m);
      for (let k = 0; k < 6; k++) {                               // yer düğmeleri
        const x = side * (ROAD_HALF + 2.4 + rand() * (sea ? 4 : 16));
        c.w.add(cylGeo(.3, .3, .2, 7), th.studs[rand() * 2 | 0], x, sea ? -.35 : -.34, rand() * real - real / 2, 0, 0, 0, m);
      }
    }
    /* yol kenarı manzarası */
    if (i % 3 === 0) for (const side of [-1, 1]) {
      if (rand() < .18) continue;
      const kind = th.scenery[rand() * th.scenery.length | 0];
      const off = ROAD_HALF + 5.5 + rand() * (sea ? 1.5 : 5);
      const place = (d, kind2) => {
        track.at(s, side * d, o2);
        for (let j = 0; j < track.N; j += 4) { const q = track.S[j].p; if (Math.hypot(q.x - o2.pos.x, q.z - o2.pos.z) < ROAD_HALF + 4.5) return; }
        const pm = placeMatrix(o2.pos, o2.tan);
        pm.multiply(new THREE.Matrix4().makeRotationY(side < 0 ? Math.PI : 0));
        PROPS[kind2](c.w, c.g, pm, rand);
      };
      place(off, kind);
      if (!sea && themeKey !== 'sokak' && themeKey !== 'hiz' && rand() < .65) place(off + 12 + rand() * 24, 'pine');
    }
  }
  for (const c of chunks) {
    if (!c.road.empty) { const r = c.road.mesh(th.dirt ? MAT.dirt : MAT.road); r.castShadow = false; scene.add(r); }
    if (!c.w.empty) scene.add(c.w.mesh(MAT.world));
    if (!c.g.empty) scene.add(c.g.mesh(MAT.glow, false));
  }

  /* başlangıç kemeri */
  const A = new Builder(), AG = new Builder();
  track.at(0, 0, o);
  const am = placeMatrix(o.pos, o.tan);
  for (const side of [-1, 1]) for (let r = 0; r < 9; r++) A.brick(r % 3 ? '#3a3f4b' : '#565e6b', side * (ROAD_HALF + 2.6), r * 1.2, 0, 2, 3, 2, r === 8, am);
  A.brick('#262936', 0, 10.8, 0, ROAD_HALF * 2 + 8, 4, 2, true, am);
  for (let i = -ROAD_HALF; i < ROAD_HALF; i++) { AG.add(boxGeo(.85, .5, .1, .04), i % 2 ? '#ff2a4d' : '#e9e1d2', i + .5, 11.6, 1.05, 0, 0, 0, am); A.low(i % 2 ? '#e9e1d2' : '#15161d', i + .5, -.02, 0, 1, .2, 2, false, am); }
  scene.add(A.mesh(MAT.world), AG.mesh(MAT.glow, false));

  landmarks(themeKey, track, scene, rand);
  return { scene, sun, water, th };
}
function waveWater(water, t, cam) {
  water.position.x = Math.round(cam.position.x / 20) * 20;
  water.position.z = Math.round(cam.position.z / 20) * 20;
  const p = water.geometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) + water.position.x, z = p.getZ(i) + water.position.z;
    p.setY(i, Math.sin(x * .055 + t * 1.3) * .9 + Math.sin(z * .083 - t * 1.7) * .7 + Math.sin((x + z) * .17 + t * 2.4) * .3);
  }
  p.needsUpdate = true;
}
