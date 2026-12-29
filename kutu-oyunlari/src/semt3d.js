'use strict';
// Semt Kapışması'nın gerçek 3D sahnesi: tahta, deniz, binalar, piyonlar, zarlar (three.js).
const S3D = (() => {
  if (!window.THREE) return null;
  THREE.ColorManagement.legacyMode = false; // renkler yazıldığı gibi canlı çıksın
  const T = THREE, V = (x, y, z) => new T.Vector3(x, y, z);
  let renderer, scene, camera, canvas, root, water, ferry, gulls = [], pawns = [], diceM = [], tileM = [], labels = [], marks = [], extras, onPick = () => { };
  let yaw = Math.PI / 4, zoom = 1, last = 0, attract = false, lastRoll = null, tweens = [];
  const mats = {};
  const mat = (c, o = {}) => mats[c + JSON.stringify(o)] || (mats[c + JSON.stringify(o)] = new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .75 }, o)));
  function mesh(geo, m, x = 0, y = 0, z = 0, parent = root) {
    const o = new T.Mesh(geo, typeof m === 'string' ? mat(m) : m);
    o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; parent.add(o); return o;
  }
  const boxG = (w, ht, d) => new T.BoxGeometry(w, ht, d);
  const cyl = (a, b, ht, n = 20) => new T.CylinderGeometry(a, b, ht, n);
  const group = (x, y, z, parent = root) => { const g = new T.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  function tex(w, ht, draw) {
    const c = document.createElement('canvas'); c.width = w; c.height = ht; draw(c.getContext('2d'), w, ht);
    const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4; return t;
  }

  // ---- yapılar ----
  function roof(w, d, ht, color, parent, y) { // beşik çatı
    const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(0, ht); s.lineTo(w / 2, 0); s.closePath();
    const geo = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); geo.translate(0, 0, -d / 2);
    return mesh(geo, color, 0, y, 0, parent);
  }
  function houseM(x, z, color, sc = 1, ry = 0, parent = root, y = .2) {
    const g = group(x, y, z, parent); g.scale.setScalar(sc); g.rotation.y = ry;
    mesh(boxG(.5, .55, .42), color, 0, .275, 0, g);
    mesh(boxG(.34, .22, .1), '#f3e6c8', 0, .38, .24, g);            // cumba
    roof(.58, .5, .24, '#b5492f', g, .55);
    const win = mat('#274b66', { roughness: .2, metalness: .3 });
    for (const wx of [-.16, 0, .16]) mesh(boxG(.08, .12, .02), win, wx === 0 ? 0 : wx, .39, wx === 0 ? .295 : .215, g);
    for (const wx of [-.15, .15]) mesh(boxG(.09, .12, .02), win, wx, .16, .215, g);
    mesh(boxG(.1, .2, .02), '#6b4328', 0, .1, .215, g);
    mesh(boxG(.06, .14, .06), '#8d6450', .15, .76, -.08, g);
    return g;
  }
  function tree(x, z, sc = 1, parent = root, y = .2) {
    const g = group(x, y, z, parent); g.scale.setScalar(sc);
    mesh(cyl(.03, .045, .2, 6), '#6b4a2a', 0, .1, 0, g);
    mesh(new T.IcosahedronGeometry(.17, 1), '#4f8f3a', 0, .32, 0, g);
    mesh(new T.IcosahedronGeometry(.12, 1), '#66a545', .06, .43, .03, g);
  }
  function galata(x, z) {
    const g = group(x, .2, z); g.scale.setScalar(1.05);
    mesh(cyl(.4, .46, 1.35, 24), '#d8c29a', 0, .67, 0, g);
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; for (const y of [.35, .75, 1.1]) mesh(boxG(.07, .13, .04), '#4b3a28', Math.sin(a) * .42, y, Math.cos(a) * .42, g).rotation.y = a; }
    mesh(cyl(.5, .42, .1, 24), '#b99f72', 0, 1.38, 0, g);
    for (let k = 0; k < 20; k++) { const a = k * Math.PI / 10; mesh(boxG(.03, .14, .03), '#8a7455', Math.sin(a) * .47, 1.5, Math.cos(a) * .47, g); }
    mesh(cyl(.34, .34, .34, 24), '#e2cda4', 0, 1.6, 0, g);
    mesh(new T.ConeGeometry(.42, .7, 24), '#5f6f7a', 0, 2.12, 0, g);
    mesh(cyl(.012, .012, .25, 6), '#d8a526', 0, 2.55, 0, g);
  }
  function dome(r, parent, x, y, z) {
    mesh(new T.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat('#8c9db0', { metalness: .35, roughness: .4 }), x, y, z, parent);
    mesh(cyl(.01, .01, r * .6, 5), '#e0b030', x, y + r * 1.2, z, parent);
  }
  function mosque(x, z, sc) {
    const g = group(x, .2, z); g.scale.setScalar(sc);
    mesh(boxG(1.15, .5, 1), '#e8e0cd', 0, .25, 0, g);
    mesh(cyl(.42, .45, .22, 16), '#ded4bd', 0, .6, 0, g); dome(.42, g, 0, .71, 0);
    for (const [dx, dz] of [[-.38, -.33], [.38, -.33], [-.38, .33], [.38, .33]]) { mesh(cyl(.17, .18, .1), '#ded4bd', dx, .55, dz, g); dome(.17, g, dx, .6, dz); }
    for (const [dx, dz] of [[-.7, -.58], [.7, -.58], [-.7, .58], [.7, .58]]) {
      mesh(cyl(.045, .06, 1.45, 10), '#f2ebda', dx, .72, dz, g);
      mesh(cyl(.085, .085, .05, 10), '#cfc4a8', dx, 1.05, dz, g);
      mesh(new T.ConeGeometry(.065, .34, 10), '#667788', dx, 1.62, dz, g);
    }
    for (const dx of [-.33, 0, .33]) mesh(boxG(.13, .24, .02), '#5a4636', dx, .14, .51, g);
  }
  function bridge(x, z, ry, len) {
    const g = group(x, .2, z); g.rotation.y = ry;
    mesh(boxG(len, .08, .34), '#d9cdb0', 0, .08, 0, g);
    for (let i = -len / 2 + .2; i < len / 2; i += .35) for (const s of [-.16, .16]) mesh(boxG(.03, .14, .03), '#8a7a5a', i, .18, s, g);
    for (const s of [-.16, .16]) mesh(boxG(len, .03, .03), '#8a7a5a', 0, .25, s, g);
  }
  function island(x, z, w, d) {
    mesh(boxG(w, .3, d), '#c9b48c', x, .05, z);
    mesh(boxG(w - .14, .04, d - .14), '#d8cba6', x, .2, z);
  }
  function makeFerry() {
    const g = group(0, .12, 0);
    const hull = new T.Shape(); hull.moveTo(-.55, -.2); hull.lineTo(.35, -.2); hull.quadraticCurveTo(.7, 0, .35, .2); hull.lineTo(-.55, .2); hull.closePath();
    const hg = new T.ExtrudeGeometry(hull, { depth: .16, bevelEnabled: false }); hg.rotateX(-Math.PI / 2);
    mesh(hg, '#b5352a', 0, 0, 0, g);
    mesh(boxG(.8, .16, .32), '#f7f3ea', -.1, .24, 0, g);
    mesh(boxG(.5, .12, .28), '#f7f3ea', -.12, .38, 0, g);
    for (let i = -.42; i < .25; i += .12) mesh(boxG(.06, .07, .33), '#2d5f82', i, .25, 0, g);
    mesh(cyl(.07, .08, .26, 12), '#e8a020', -.15, .56, 0, g); mesh(cyl(.072, .072, .06, 12), '#222', -.15, .7, 0, g);
    return g;
  }

  // ---- karo yüzü ----
  const ICON = { start: '🏁', jam: '🚦', sq: '⛲', pier: '⛴️', tax: '🏛️', haber: '❓', util: '🏪' };
  function tileTex(q, band) {
    return tex(256, 256, (c, w) => {
      c.fillStyle = q.t === 'semt' ? '#fdf5e0' : '#dff0ec'; c.fillRect(0, 0, w, w);
      c.strokeStyle = '#b99a62'; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, w - 10);
      if (band) { c.fillStyle = band; c.fillRect(14, 14, w - 28, 62); }
      if (q.t !== 'semt') { c.font = '110px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(ICON[q.t], w / 2, w / 2 - 10); }
      else { c.fillStyle = '#7a6a50'; c.font = '700 40px system-ui'; c.textAlign = 'center'; c.fillText(q.price + ' ₳', w / 2, 222); }
    });
  }
  function labelSprite(text) {
    const t = tex(512, 128, (c, w, ht) => {
      c.font = '800 66px "Baloo 2",system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.lineJoin = 'round'; c.lineWidth = 16; c.strokeStyle = '#fffaf0'; c.strokeText(text, w / 2, ht / 2); c.fillStyle = '#35230f'; c.fillText(text, w / 2, ht / 2);
    });
    const s = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false }));
    s.scale.set(1.45, .36, 1); return s;
  }

  // ---- kurulum ----
  function lights(sc) {
    sc.add(new T.HemisphereLight('#fff0d8', '#7a5a78', .85));
    const sun = new T.DirectionalLight('#ffcf8a', 1.25); sun.position.set(-6, 11, 5); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 30 }); sun.shadow.bias = -.0008; sc.add(sun);
  }
  function build(SQ, pos, bands) {
    canvas = document.createElement('canvas'); canvas.className = 'c3d';
    renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.outputEncoding = T.sRGBEncoding; renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
    scene = new T.Scene(); camera = new T.PerspectiveCamera(28, 780 / 375, 1, 100); root = group(0, 0, 0, scene); lights(scene);
    // ahşap masa ve tahta
    const wood = tex(512, 512, (c, w) => { c.fillStyle = '#8a5a34'; c.fillRect(0, 0, w, w); for (let i = 0; i < 260; i++) { c.strokeStyle = i % 2 ? 'rgba(60,30,10,.22)' : 'rgba(255,220,170,.10)'; c.lineWidth = 1 + Math.random() * 3; const y = Math.random() * w; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(w / 3, y + Math.random() * 14 - 7, w * .66, y + Math.random() * 14 - 7, w, y); c.stroke(); } });
    wood.wrapS = wood.wrapT = T.RepeatWrapping; wood.repeat.set(3, 3);
    mesh(new T.PlaneGeometry(60, 60), new T.MeshStandardMaterial({ map: wood, roughness: .6 }), 0, -.36, 0).rotation.x = -Math.PI / 2;
    mesh(boxG(9.5, .28, 9.5), '#5a3618', 0, -.22, 0);
    // karolar
    SQ.forEach((q, i) => {
      const [x, z] = pos(i), top = new T.MeshStandardMaterial({ map: tileTex(q, q.g !== undefined ? bands[q.g] : null), roughness: .7 }), side = mat('#c9ab74');
      const m = mesh(boxG(.96, .24, .96), [side, side, top, side, side, side], x, .04, z);
      // karo yazısı her kenarda dışarıdan okunur
      m.rotation.y = i > 0 && i < 8 ? 0 : i > 8 && i < 16 ? -Math.PI / 2 : i > 16 && i < 24 ? Math.PI : i > 24 ? Math.PI / 2 : 0;
      m.userData.sq = i; tileM[i] = m;
      if (q.t === 'semt') { const s = labelSprite(q.n); s.position.set(x, .46, z); root.add(s); labels[i] = s; }
    });
    // deniz
    const wg = new T.PlaneGeometry(7, 7, 40, 40); wg.rotateX(-Math.PI / 2);
    water = mesh(wg, new T.MeshStandardMaterial({ color: '#2f8fb8', roughness: .18, metalness: .25, flatShading: true }), 0, .08, 0); water.castShadow = false;
    // kuzey: Galata
    island(-.4, -2.35, 3.6, 2); galata(-.5, -2.45);
    [['#e3a35a', -1.7, -2.9], ['#f0d9a0', -1.45, -2.05], ['#d9786a', .5, -2.85], ['#8fb6c9', .85, -2.2], ['#e8c070', .25, -1.7], ['#c96f4a', -1.95, -2.35]].forEach(([c, x, z], i) => houseM(x, z, c, .85, (i % 3 - 1) * .2));
    tree(1.15, -2.85); tree(-1.1, -1.6, .8);
    // doğu: cami
    island(2.45, -.1, 1.95, 2.4); mosque(2.45, -.15, .95); tree(1.75, .85); tree(3.1, .85, .9); tree(1.75, -1.05, .8);
    // batı: cumbalı evler
    island(-2.5, .35, 1.85, 2.7);
    ['#b9553a', '#e6b25c', '#7fa7a0', '#c97f9a', '#8f6a4a', '#e8d09a'].forEach((c, i) => houseM(-2.95 + (i % 2) * .75, -.5 + ((i / 2) | 0) * .8, c, 1, Math.PI / 2 * (i % 2 ? 1 : -1) * .12 + .0));
    tree(-1.8, 1.5, .8);
    // güney: küçük cami ve mahalle
    island(.25, 2.45, 3.3, 1.8); mosque(-.45, 2.45, .62);
    [['#e8b96a', .8, 2.05], ['#d8705a', 1.45, 2.5], ['#9cc0d0', .75, 2.95]].forEach(([c, x, z]) => houseM(x, z, c, .8)); tree(1.55, 3.05, .8); tree(-1.25, 3, .8);
    bridge(1.25, -1.45, -.85, 1.5); bridge(-2.05, -1.35, 1.2, 1.3); bridge(-1.55, 1.85, .7, 1.3);
    ferry = makeFerry();
    // martılar
    for (let i = 0; i < 4; i++) { const g = group(0, 0, 0); for (const s of [-1, 1]) { const w = mesh(boxG(.2, .015, .06), '#ffffff', s * .1, 0, 0, g); w.userData.s = s; } gulls.push(g); }
    // piyonlar
    const prof = [[0, 0], [.24, 0], [.25, .05], [.14, .14], [.09, .34], [.14, .38], [.08, .42], [0, .43]].map(([x, y]) => new T.Vector2(x, y));
    PCOL.forEach((c, i) => {
      const g = group(0, .16, 0), m = new T.MeshStandardMaterial({ color: c, roughness: .18, metalness: .25 });
      mesh(new T.LatheGeometry(prof, 28), m, 0, 0, 0, g); mesh(new T.SphereGeometry(.16, 28, 18), m, 0, .53, 0, g);
      g.userData.sq = null; pawns[i] = g;
    });
    // zarlar
    const face = n => new T.MeshStandardMaterial({ roughness: .3, map: tex(128, 128, c => { c.fillStyle = '#fffdf6'; c.fillRect(0, 0, 128, 128); c.fillStyle = n === 1 ? '#c0392b' : '#20180f'; for (const k of PIPS[n]) { c.beginPath(); c.arc(30 + (k % 3) * 34, 30 + ((k / 3) | 0) * 34, n === 1 ? 17 : 12, 0, 7); c.fill(); } }) });
    for (let i = 0; i < 2; i++) { const d = mesh(boxG(.5, .5, .5), [3, 4, 1, 6, 2, 5].map(face), 1.55 - i * .65, .45, 1.05 + i * .5); d.rotation.order = 'YXZ'; d.visible = false; diceM[i] = d; }
    extras = group(0, 0, 0);
    bindInput();
    requestAnimationFrame(loop);
  }
  const UP = { 1: [0, 0], 6: [Math.PI, 0], 3: [0, Math.PI / 2], 4: [0, -Math.PI / 2], 2: [-Math.PI / 2, 0], 5: [Math.PI / 2, 0] };
  const tween = (ms, fn, delay = 0) => tweens.push({ t0: performance.now() + delay, ms, fn });

  function bindInput() {
    let down = null;
    const at = e => { const r = canvas.getBoundingClientRect(), [x, y] = local(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)); return [x, y]; };
    canvas.addEventListener('pointerdown', e => { down = { p: at(e), yaw, moved: false }; try { canvas.setPointerCapture(e.pointerId); } catch (x) { } });
    canvas.addEventListener('pointermove', e => { if (!down) return; const dx = at(e)[0] - down.p[0]; if (Math.abs(dx) > 8) down.moved = true; if (down.moved) yaw = down.yaw - dx * .008; });
    canvas.addEventListener('pointerup', e => {
      if (down && !down.moved) {
        const [x, y] = at(e), ray = new T.Raycaster();
        ray.setFromCamera(new T.Vector2(x / (canvas.offsetWidth / 2), -y / (canvas.offsetHeight / 2)), camera);
        const hit = ray.intersectObjects(tileM)[0];
        if (hit) onPick(hit.object.userData.sq);
      }
      down = null;
    });
    canvas.addEventListener('wheel', e => { e.preventDefault(); zoom = Math.min(1.7, Math.max(.8, zoom - e.deltaY * .001)); }, { passive: false });
  }
  function loop(now) {
    requestAnimationFrame(loop);
    if (!canvas.isConnected) return;
    const t = now / 1000, dt = Math.min(.05, t - last); last = t;
    const pr = Math.min(2.2, (window.devicePixelRatio || 1) * view.k);
    if (canvas.width !== Math.round(780 * pr)) { renderer.setPixelRatio(pr); renderer.setSize(780, 375, false); }
    if (attract) yaw += dt * .12;
    const d = 21 / zoom;
    camera.position.set(Math.sin(yaw) * d * .66, d * .75, Math.cos(yaw) * d * .66);
    camera.lookAt(0, -.25, 0);
    camera.setViewOffset(780, 375, attract ? 150 : 0, 0, 780, 375);
    tweens = tweens.filter(w => { const k = (now - w.t0) / w.ms; if (k < 0) return true; w.fn(Math.min(1, k)); return k < 1; });
    if (!still) {
      const p = water.geometry.attributes.position;
      for (let i = 0; i < p.count; i++) p.setY(i, Math.sin(p.getX(i) * 3 + t * 1.6) * .025 + Math.cos(p.getZ(i) * 2.6 + t * 1.2) * .025);
      p.needsUpdate = true;
      const a = t * .22; ferry.position.set(Math.cos(a) * 1.05, .1 + Math.sin(t * 2) * .012, Math.sin(a) * .75); ferry.rotation.y = -Math.atan2(Math.cos(a) * .75, -Math.sin(a) * 1.05);
      gulls.forEach((g, i) => { const b = t * (.4 + i * .06) + i * 1.7; g.position.set(Math.cos(b) * (1.4 + i * .4), 2.1 + Math.sin(t + i) * .2, Math.sin(b) * (1.2 + i * .3)); g.rotation.y = -b; g.children.forEach(w => w.rotation.z = w.userData.s * Math.sin(t * 7 + i) * .5); });
    }
    marks.forEach(m => { m.scale.setScalar(1 + Math.sin(t * 6) * .07); });
    renderer.render(scene, camera);
  }

  // oyun durumunu sahneye işle
  function sync(s, pos, opts) {
    attract = false; onPick = opts.pick;
    const fast = still || window.SPEED !== undefined;
    s.p.forEach((p, j) => {
      const g = pawns[j]; g.visible = !p.out;
      const spot = sq => { const [x, z] = pos(sq); return V(x + [-.2, .2, 0][j], .16, z + [-.14, -.14, .22][j]); };
      const from = g.userData.sq; g.userData.sq = p.pos;
      if (from === p.pos) return;
      if (from === null || fast) { g.position.copy(spot(p.pos)); return; }
      const fwd = (p.pos - from + 32) % 32, path = fwd <= 14 ? range(fwd + 1).map(k => spot((from + k) % 32)) : [spot(from), spot(p.pos)];
      const ms = 190 * (path.length - 1);
      tween(ms, k => { const f = k * (path.length - 1), i = Math.min(path.length - 2, f | 0), u = f - i; g.position.lerpVectors(path[i], path[i + 1], u); g.position.y += Math.sin(u * Math.PI) * .55; });
      busy(ms);
    });
    if (s.dice.length && s.rollId !== lastRoll) {
      lastRoll = s.rollId;
      diceM.forEach((d, i) => {
        d.visible = s.dice[i] !== undefined; if (!d.visible) return;
        const [rx, rz] = UP[s.dice[i]], ry = -.35 + i * .7, x = 1.55 - i * .65, z = 1.05 + i * .5;
        const land = () => { d.rotation.set(rx, ry, rz); d.position.set(x, .45, z); };
        if (fast) return land();
        tween(850, k => { if (k >= 1) return land(); const e = 1 - (1 - k) ** 3, spin = (1 - e) * 9; d.rotation.set(rx + spin, ry + spin * .6, rz + spin * .8); d.position.set(x - (1 - e) * 1.6, .45 + Math.abs(Math.sin(k * Math.PI * 2.5)) * 2.2 * (1 - k), z + (1 - e) * 1.4); });
        busy(900);
      });
    }
    // sahiplik bayrakları, dükkânlar, parlayan kareler
    root.remove(extras); extras = group(0, 0, 0); marks = [];
    Object.keys(s.own).map(Number).forEach(i => {
      const [x, z] = pos(i), c = PCOL[s.own[i]], out = [x * 1.0, z * 1.0];
      const rim = mesh(new T.TorusGeometry(.62, .035, 4, 4), mat(c, { roughness: .3 }), x, .18, z, extras); rim.rotation.set(-Math.PI / 2, 0, Math.PI / 4);
      mesh(cyl(.018, .018, .7, 6), '#e8e0d0', out[0] + .36, .5, out[1] + .36, extras);
      mesh(boxG(.26, .17, .02), mat(c), out[0] + .49, .76, out[1] + .36, extras);
      range(s.lv[i] || 0).forEach(k => houseM(x - .3 + k * .3, z - .24, c, .42, 0, extras, .16));
    });
    opts.glow.forEach(i => { const [x, z] = pos(i), m = mesh(new T.TorusGeometry(.56, .07, 8, 32), new T.MeshBasicMaterial({ color: '#ffd21f' }), x, .26, z, extras); m.rotation.x = -Math.PI / 2; marks.push(m); });
  }

  // kart ve portre resimleri: aynı 3D modellerden fotoğraf
  let studio = null; const shots = {};
  function shot(key, make, cam, look) {
    if (shots[key]) return shots[key];
    if (!studio) { studio = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); studio.outputEncoding = T.sRGBEncoding; studio.setSize(276, 184); }
    const sc = new T.Scene(); lights(sc); const keep = root; root = group(0, 0, 0, sc); make(); root = keep;
    const c = new T.PerspectiveCamera(30, 1.5, .1, 50); c.position.set(...cam); c.lookAt(...look); studio.render(sc, c);
    return shots[key] = studio.domElement.toDataURL();
  }
  const HOUSEC = ['#c96f4a', '#e0b15a', '#d96f8e', '#6fa8c9', '#c95b52', '#8c74b8'];
  function card(q) {
    const k = q.g ?? q.t;
    return shot('c' + k, () => {
      island(0, 0, 3, 2.4);
      if (q.g !== undefined) { houseM(-.6, 0, HOUSEC[q.g], 1.3, .2); houseM(.2, -.2, '#f0dcae', 1.55, -.1); houseM(.85, .2, HOUSEC[(q.g + 3) % 6], 1.05, -.3); tree(-1.15, .5); tree(1.2, -.5, .9); }
      else if (q.t === 'pier') galata(0, 0);
      else if (q.t === 'start') { const f = makeFerry(); f.scale.setScalar(2); f.position.y = .2; f.rotation.y = -.4; }
      else { mosque(0, 0, .95); tree(-1.1, .7); tree(1.1, .7); }
    }, q.t === 'pier' ? [3.6, 3, 6.4] : [2.2, 2.2, 3.9], q.t === 'pier' ? [0, 1.4, 0] : [0, .7, 0]);
  }
  function portrait(i) {
    return shot('p' + i, () => {
      const skin = ['#f0c098', '#eab08c', '#cf9468'][i];
      mesh(new T.SphereGeometry(.62, 32, 20), PCOL[i], 0, -.35, 0).scale.set(1.15, .8, .8);
      mesh(new T.SphereGeometry(.56, 32, 24), skin, 0, .55, 0);
      for (const x of [-.2, .2]) { mesh(new T.SphereGeometry(.085, 16, 12), '#fff', x, .62, .48); mesh(new T.SphereGeometry(.048, 12, 10), '#2b1a10', x, .62, .555); }
      mesh(new T.SphereGeometry(.085, 12, 10), skin, 0, .46, .56);
      mesh(new T.TorusGeometry(.14, .026, 8, 20, Math.PI), '#8a3b2a', 0, .35, .5).rotation.z = Math.PI;
      if (i === 0) { mesh(new T.SphereGeometry(.6, 32, 16, 0, Math.PI * 2, 0, Math.PI * .34), '#2f6f86', 0, .62, 0); mesh(new T.TorusGeometry(.52, .08, 10, 32), '#245a6e', 0, .9, 0).rotation.x = Math.PI / 2; }
      if (i === 1) { mesh(new T.SphereGeometry(.64, 32, 20, 0, Math.PI * 2, 0, Math.PI * .42), '#6b3a1e', 0, .58, -.04); for (const x of [-.5, .5]) mesh(new T.SphereGeometry(.25, 20, 14), '#6b3a1e', x, .32, -.12).scale.set(.8, 1.7, 1); }
      if (i === 2) { mesh(new T.SphereGeometry(.59, 32, 16, 0, Math.PI * 2, 0, Math.PI * .33), '#2a1c14', 0, .62, -.02); for (const s of [-1, 1]) { const m = mesh(new T.SphereGeometry(.1, 16, 10), '#2a1c14', s * .11, .4, .55); m.scale.set(1.7, .7, .7); m.rotation.z = -s * .25; } }
    }, [0, .7, 3.5], [0, .34, 0]);
  }
  return {
    mount(SQ, pos, bands) { if (!canvas) build(SQ, pos, bands); return canvas; }, sync, card, portrait,
    attract(on) { attract = on; }, reset() { yaw = Math.PI / 4; zoom = 1; lastRoll = null; pawns.forEach(p => p.userData.sq = null); diceM.forEach(d => d.visible = false); },
    zoom(k) { zoom = Math.min(1.7, Math.max(.8, zoom * k)); }, turn() { yaw += Math.PI / 2; }
  };
})();
