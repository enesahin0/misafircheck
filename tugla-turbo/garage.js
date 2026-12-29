/* Atölye: arabayı parça parça diz */
'use strict';
const Garage = (() => {
  let scene, camera, carGroup, floor, arrow, built = false;
  const meshes = [];                       // {e, mesh}
  const view = { yaw: .7, pitch: .5, dist: 30 };
  let piece = 't2x4', color = 0, rot = 0, tool = 'koy', mirror = true, cat = 'tugla', history = [], spinIdle = false;
  const ray = new THREE.Raycaster();

  function setup() {
    if (built) return; built = true;
    scene = new THREE.Scene();
    scene.background = skyTexture(['#05070d', '#131b29', '#34465a', '#0a0e14']);
    scene.fog = new THREE.Fog(0x1b2634, 45, 130);
    const sun = addLights(scene, { hemiSky: 0xaec4dd, hemiGround: 0x1a1612, hemi: .7, sun: 0xffe2bd, sunPower: 1.25 });
    sun.position.set(-14, 26, 12);
    Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14 }); sun.shadow.camera.updateProjectionMatrix();
    const rim = new THREE.DirectionalLight(0x4fc4ff, .7); rim.position.set(12, 8, -16); scene.add(rim);
    const wet = new THREE.Mesh(new THREE.CircleGeometry(70, 48), new THREE.MeshStandardMaterial({ color: linear('#10141c'), roughness: .14, metalness: .7, envMap: MAT.road.envMap }));
    wet.rotation.x = -Math.PI / 2; wet.position.y = -1.9; wet.receiveShadow = true; scene.add(wet);
    /* yapım tablası */
    const b = new Builder(), g = new Builder();
    b.brick('#2a2f3b', 0, -1.6, 0, 14, 3, 20, false);
    for (let x = 0; x < GRID_W; x++) for (let z = 0; z < GRID_D; z++) b.add(cylGeo(.3, .3, .1, 12), '#3b4252', x - 4.5, -.36, z - 7.5);
    for (const x of [-6.9, 6.9]) g.add(boxGeo(.14, .14, 19.4, .04), '#4fc4ff', x, -.4, 0);
    floor = b.mesh(MAT.world); scene.add(floor, g.mesh(MAT.glow, false));
    const a = new Builder();
    a.add(slopeGeo(.2, .1, .1), '#ffb02a', 0, 0, 0);
    a.add(boxGeo(.7, .1, 1.6, .04), '#ffb02a', 0, -.35, -8.5); for (const s of [-1, 1]) a.add(boxGeo(.5, .1, 1.6, .04), '#ffb02a', s * .55, -.35, -9, 0, s * .8, 0);
    arrow = a.mesh(MAT.glow, false); scene.add(arrow);
    carGroup = new THREE.Group(); scene.add(carGroup);
    camera = new THREE.PerspectiveCamera(40, 1, .5, 400);
  }

  const bp = () => SAVE.cars[SAVE.slot];
  function cellsOf(e) {
    const p = PIECES[e[0]], [w, d] = footprint(e), out = [];
    /* tekerlekler plaka altına da taşabilir, ızgara hücreleri yine taban yüksekliğinden sayılır */
    for (let x = 0; x < w; x++) for (let z = 0; z < d; z++) for (let y = 0; y < p.h; y++) out.push((e[1] + x) + ',' + (e[2] + y) + ',' + (e[3] + z));
    return out;
  }
  function occupied() { const s = new Set(); for (const e of bp()) for (const c of cellsOf(e)) s.add(c); return s; }

  function addMesh(e) {
    const k = pieceBuilders(); buildPiece(k, e);
    const mesh = meshGroup(k); carGroup.add(mesh); meshes.push({ e, mesh });
  }
  function reload() {
    for (const m of meshes) { carGroup.remove(m.mesh); m.mesh.children.forEach(c => c.geometry.dispose()); }
    meshes.length = 0;
    for (const e of bp()) addMesh(e);
  }

  function snapshot() { history.push(JSON.stringify(bp())); if (history.length > 40) history.shift(); }
  function undo() {
    if (!history.length) return toast('Geri alınacak bir şey yok');
    SAVE.cars[SAVE.slot] = JSON.parse(history.pop()); persist(); reload(); Sound.sfx('click'); onChange();
  }

  /* dokunulan yeri ızgaraya çevir */
  function pick(ndcX, ndcY) {
    ray.setFromCamera({ x: ndcX, y: ndcY }, camera);
    let best = null;
    const box = new THREE.Box3(), hit = new THREE.Vector3();
    for (const m of meshes) {
      const e = m.e, p = PIECES[e[0]], [w, d] = footprint(e);
      box.min.set(e[1] - GRID_W / 2, e[2] * PH, e[3] - GRID_D / 2);
      box.max.set(e[1] + w - GRID_W / 2, (e[2] + p.h) * PH, e[3] + d - GRID_D / 2);
      if (ray.ray.intersectBox(box, hit)) {
        const dist = hit.distanceTo(ray.ray.origin);
        if (!best || dist < best.dist) {
          const n = new THREE.Vector3();
          const faces = [[Math.abs(hit.x - box.min.x), -1, 0, 0], [Math.abs(hit.x - box.max.x), 1, 0, 0], [Math.abs(hit.y - box.max.y), 0, 1, 0], [Math.abs(hit.z - box.min.z), 0, 0, -1], [Math.abs(hit.z - box.max.z), 0, 0, 1], [Math.abs(hit.y - box.min.y), 0, -1, 0]];
          faces.sort((a, b) => a[0] - b[0]); n.set(faces[0][1], faces[0][2], faces[0][3]);
          best = { dist, point: hit.clone(), normal: n, target: m };
        }
      }
    }
    if (!best) {
      const t = -ray.ray.origin.y / ray.ray.direction.y;
      if (t > 0) {
        const point = ray.ray.origin.clone().addScaledVector(ray.ray.direction, t);
        if (Math.abs(point.x) <= GRID_W / 2 && Math.abs(point.z) <= GRID_D / 2) best = { dist: t, point, normal: new THREE.Vector3(0, 1, 0), target: null };
      }
    }
    return best;
  }

  function place(hit) {
    const p = PIECES[piece];
    const e = [piece, 0, 0, 0, p.wheel ? 0 : rot, color];
    const [w, d] = footprint(e);
    const n = hit.normal;
    const cx = Math.floor(hit.point.x + n.x * .05 + GRID_W / 2), cz = Math.floor(hit.point.z + n.z * .05 + GRID_D / 2);
    let x = n.x > .5 ? cx : n.x < -.5 ? cx - w + 1 : cx - ((w - 1) >> 1);
    let z = n.z > .5 ? cz : n.z < -.5 ? cz - d + 1 : cz - ((d - 1) >> 1);
    let y = 0;
    if (hit.target) {
      const t = hit.target.e;
      y = n.y > .5 ? t[2] + PIECES[t[0]].h : n.y < -.5 ? Math.max(0, t[2] - p.h) : t[2];
    }
    e[1] = clamp(x, 0, GRID_W - w); e[3] = clamp(z, 0, GRID_D - d); e[2] = y;
    const used = occupied();
    while (cellsOf(e).some(c => used.has(c)) && e[2] <= GRID_H - p.h) e[2]++;
    if (e[2] > GRID_H - p.h) return toast('Burada yer kalmadı');
    const list = [e];
    if (mirror) {
      const m = e.slice(); m[1] = GRID_W - e[1] - w; if (m[4] % 2) m[4] = (m[4] + 2) % 4;
      for (const c of cellsOf(e)) used.add(c);
      if (m[1] !== e[1] && !cellsOf(m).some(c => used.has(c))) list.push(m);
    }
    if (bp().length + list.length > 200) return toast('En fazla 200 parça');
    snapshot();
    for (const q of list) { bp().push(q); addMesh(q); meshes[meshes.length - 1].pop = 1; }
    Sound.sfx('snap'); persist(); onChange();
  }

  function mirrorOf(t) {
    const [w] = footprint(t), mx = GRID_W - t[1] - w;
    return meshes.find(m => m.e !== t && m.e[0] === t[0] && m.e[1] === mx && m.e[2] === t[2] && m.e[3] === t[3]);
  }
  function tap(ndcX, ndcY) {
    const hit = pick(ndcX, ndcY);
    if (!hit) return;
    if (tool === 'koy') return place(hit);
    if (!hit.target) return;
    const targets = [hit.target];
    if (mirror) { const m = mirrorOf(hit.target.e); if (m) targets.push(m); }
    snapshot();
    if (tool === 'sil') {
      for (const t of targets) { bp().splice(bp().indexOf(t.e), 1); meshes.splice(meshes.indexOf(t), 1); carGroup.remove(t.mesh); }
      Sound.sfx('remove');
    } else {
      for (const t of targets) { t.e[5] = color; const i = meshes.indexOf(t); meshes.splice(i, 1); carGroup.remove(t.mesh); addMesh(t.e); }
      Sound.sfx('snap');
    }
    persist(); onChange();
  }

  function onChange() {
    const s = carStats(bp());
    const names = { hiz: 'Hız', ivme: 'İvme', yol: 'Yol tutuş', nitro: 'Nitro' };
    $('stats').innerHTML = Object.entries(names).map(([k, n]) => `<div class="stat"><span>${n}</span><div><i style="width:${s[k] * 10}%"></i></div></div>`).join('') +
      `<div class="stat"><span>Toprak</span><div><i class="dirt" style="width:${s.dirt * 100}%"></i></div></div>` +
      `<small class="${s.wheels < 4 ? 'warn' : ''}">${s.wheels < 4 ? `Yarış için 4 tekerlek gerek (${s.wheels}/4)` : `${bp().length} parça · ağırlık ${Math.round(s.weight)}`}</small>`;
    for (const [i, b] of [...$('slots').children].entries()) b.classList.toggle('sel', i === SAVE.slot);
  }

  /* ---------- arayüz ---------- */
  const thumbs = {};
  let thumbGL = null;
  function thumb(id) {
    const key = id + ':' + color;
    if (thumbs[key]) return thumbs[key];
    if (!thumbGL) {
      const sc = new THREE.Scene(); addLights(sc, { hemiSky: 0xdfe8ff, hemiGround: 0x4a3a30, hemi: .9, sun: 0xffffff, sunPower: 1.1 }).position.set(-6, 14, -4);
      thumbGL = { rt: new THREE.WebGLRenderTarget(132, 96), sc, cam: new THREE.PerspectiveCamera(30, 132 / 96, .5, 200), cv: document.createElement('canvas') };
      thumbGL.rt.texture.encoding = THREE.sRGBEncoding; thumbGL.cv.width = 132; thumbGL.cv.height = 96;
    }
    const T = thumbGL, p = PIECES[id], k = pieceBuilders();
    buildPiece(k, [id, (GRID_W - p.w) / 2, 0, (GRID_D - p.d) / 2, 0, color]);
    const g = meshGroup(k, false); T.sc.add(g);
    const box = new THREE.Box3().setFromObject(g), c = box.getCenter(new THREE.Vector3()), r = box.getSize(new THREE.Vector3()).length() / 2;
    const dist = r / Math.sin(15 * Math.PI / 180) * .95;
    T.cam.position.set(c.x - dist * .62, c.y + dist * .5, c.z - dist * .6); T.cam.lookAt(c);
    renderer.setRenderTarget(T.rt); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(T.sc, T.cam);
    const px = new Uint8Array(132 * 96 * 4); renderer.readRenderTargetPixels(T.rt, 0, 0, 132, 96, px); renderer.setRenderTarget(null);
    const ctx = T.cv.getContext('2d'), img = ctx.createImageData(132, 96);
    for (let y = 0; y < 96; y++) img.data.set(px.subarray((95 - y) * 528, (96 - y) * 528), y * 528);
    ctx.putImageData(img, 0, 0);
    T.sc.remove(g); g.children.forEach(m => m.geometry.dispose());
    return (thumbs[key] = T.cv.toDataURL());
  }

  function buildPalette() {
    $('cats').innerHTML = '';
    for (const [id, name] of CATS) {
      const b = document.createElement('button'); b.textContent = name; b.className = id === cat ? 'sel' : '';
      b.onclick = () => { cat = id; Sound.sfx('click'); buildPalette(); $('pieces').scrollLeft = 0; };
      $('cats').appendChild(b);
    }
    const list = $('pieces'), scroll = list.scrollLeft; list.innerHTML = '';
    const ids = Object.keys(PIECES).filter(k => PIECES[k].cat === cat).sort((a, b) => isUnlocked(b) - isUnlocked(a));
    for (const id of ids) {
      const p = PIECES[id], open = isUnlocked(id);
      const el = document.createElement('button');
      el.className = 'piece' + (id === piece ? ' sel' : '') + (open ? '' : ' locked');
      el.innerHTML = `<img src="${thumb(id)}" alt=""><span>${open ? p.name : '🔒 ' + p.name}</span>`;
      el.onclick = () => {
        if (!open) return toast(`Kilitli: “${unlockRace(id)}” yarışını kazan`);
        piece = id; setTool('koy'); Sound.sfx('click'); buildPalette(); describe(id);
      };
      list.appendChild(el);
    }
    list.scrollLeft = scroll;
  }
  function describe(id) {
    const p = PIECES[id], n = { hiz: 'hız', ivme: 'ivme', yol: 'yol tutuş', nitro: 'nitro' };
    const s = Object.entries(p.stat).map(([k, v]) => `${v > 0 ? '+' : ''}${v} ${n[k]}`);
    if (p.ram) s.push('molozu ezip geçer');
    if (p.wheel) s.push(`toprak tutuşu %${Math.round(p.wheel.dirt * 100)}`);
    $('pieceInfo').textContent = `${p.name}${s.length ? ' · ' + s.join(', ') : ''}`;
  }
  function setTool(t) {
    tool = t;
    for (const b of document.querySelectorAll('[data-tool]')) b.classList.toggle('sel', b.dataset.tool === t);
  }
  function buildColors() {
    $('colors').innerHTML = '';
    COLORS.forEach((c, i) => {
      const b = document.createElement('button'); b.style.background = c; b.className = i === color ? 'sel' : ''; b.title = 'Renk ' + (i + 1);
      b.onclick = () => { color = i; Sound.sfx('click'); buildColors(); buildPalette(); };
      $('colors').appendChild(b);
    });
  }

  function open() {
    setup(); history = []; reload(); setTool('koy');
    $('slots').innerHTML = '';
    SAVE.cars.forEach((_, i) => {
      const b = document.createElement('button'); b.textContent = SLOT_NAMES[i];
      b.onclick = () => { SAVE.slot = i; persist(); history = []; reload(); onChange(); Sound.sfx('click'); };
      $('slots').appendChild(b);
    });
    buildColors(); buildPalette(); describe(piece); onChange();
    arrow.visible = true; spinIdle = false;
  }

  function update(dt) {
    for (const m of meshes) if (m.pop > 0) { m.pop = Math.max(0, m.pop - dt * 5); m.mesh.position.y = m.pop * m.pop * 2.5; }
    if (spinIdle) view.yaw += dt * .22;
    const d = spinIdle ? 27 : view.dist, pitch = spinIdle ? .3 : view.pitch;
    camera.position.set(Math.sin(view.yaw) * Math.cos(pitch) * d, Math.sin(pitch) * d + 1, Math.cos(view.yaw) * Math.cos(pitch) * d);
    camera.lookAt(0, spinIdle ? 2.6 : .6, 0);
    camera.aspect = stageW / stageH;
    /* paneller ekranı kapladığı için görüntüyü boş alana kaydır */
    if (spinIdle) camera.setViewOffset(stageW, stageH, -stageW * .17, 0, stageW, stageH);
    else camera.setViewOffset(stageW, stageH, stageW * .02, stageH * .12, stageW, stageH);
    camera.updateProjectionMatrix();
  }
  /* menü arka planı: arabayı döner tablada göster */
  function showcase() { setup(); reload(); spinIdle = true; arrow.visible = false; }

  return {
    open, showcase, update, undo, tap, setTool, view,
    rotate() { rot = (rot + 1) % 4; Sound.sfx('click'); toast(['Yön: ileri', 'Yön: sağa', 'Yön: geri', 'Yön: sola'][rot]); },
    toggleMirror() { mirror = !mirror; $('mirrorBtn').classList.toggle('sel', mirror); toast(mirror ? 'Ayna açık: iki yana birden' : 'Ayna kapalı'); },
    clear() { snapshot(); SAVE.cars[SAVE.slot] = []; persist(); reload(); onChange(); Sound.sfx('remove'); },
    preset() { snapshot(); SAVE.cars[SAVE.slot] = clonePreset(SAVE.slot); persist(); reload(); onChange(); Sound.sfx('snap'); },
    get scene() { return scene; }, get camera() { return camera; }
  };
})();
