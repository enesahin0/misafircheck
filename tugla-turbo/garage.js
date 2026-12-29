/* Atölye: hazır parça seç (hemen oturur) ya da tuğlayı sürükleyip bırak (hep en üste oturur) */
'use strict';
const Garage = (() => {
  let scene, camera, holder, ghost, built = false, model = null, info = null;
  const view = { yaw: 2.45, pitch: .42, dist: 40 };
  let tab = 'front', brickId = 't2x4', brickColor = 0, rot = 0, mirror = true, erase = false, history = [];
  const ray = new THREE.Raycaster();
  const TABS = [['front', 'Burun'], ['cabin', 'Kabin'], ['rear', 'Arka'], ['wing', 'Kanat'], ['bumper', 'Tampon'], ['wheels', 'Teker'], ['driver', 'Sürücü'], ['paint', 'Renk'], ['brick', 'Kendin Ekle']];
  const car = () => SAVE.cars[SAVE.slot];

  function setup() {
    if (built) return; built = true;
    scene = new THREE.Scene();
    scene.background = canvasTex(4, 256, g => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#59646d'); gr.addColorStop(.6, '#aab3b6'); gr.addColorStop(1, '#777f7c'); g.fillStyle = gr; g.fillRect(0, 0, 4, 256); }, false);
    const sun = addLights(scene, { hemiSky: 0xdde6ee, hemiGround: 0x5a5346, hemi: .95, sun: 0xfff1dc, sunPower: 1.15 });
    sun.position.set(-12, 24, -10);
    Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14 }); sun.shadow.camera.updateProjectionMatrix();
    const floor = new THREE.Mesh(new THREE.CircleGeometry(60, 48), new THREE.MeshStandardMaterial({ color: new THREE.Color('#5d625f').convertSRGBToLinear(), roughness: .35, metalness: .25, envMap: MAT.envMap }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = -.02; floor.receiveShadow = true; scene.add(floor);
    holder = new THREE.Group(); scene.add(holder);
    ghost = new THREE.Group(); ghost.visible = false; holder.add(ghost);
    camera = new THREE.PerspectiveCamera(32, 1, 1, 400);
  }

  /* arabayı yeniden kur */
  function rebuild() {
    if (model) { holder.remove(model); model.traverse(o => o.geometry && o.geometry.dispose()); }
    info = expandCar(car());
    const k = pieceBuilders();
    for (const e of info.list) buildPiece(k, e);
    model = meshGroup(k);
    model.position.y = holder.userData.lift = carLift(info.list);
    holder.add(model);
    ghost.position.y = model.position.y;
  }
  function change(fn) {
    history.push(JSON.stringify(car())); if (history.length > 40) history.shift();
    fn(); persist(); rebuild(); refresh();
  }
  function undo() {
    if (!history.length) return toast('Geri alınacak bir şey yok');
    SAVE.cars[SAVE.slot] = JSON.parse(history.pop()); persist(); rebuild(); refresh(); Sound.sfx('click');
  }

  /* ekran noktası → ızgara hücresi */
  function cellAt(nx, ny) {
    ray.setFromCamera({ x: nx, y: ny }, camera);
    const hit = ray.intersectObject(model, true)[0];
    let p = null;
    if (hit) { p = hit.point.clone(); if (hit.face) p.addScaledVector(hit.face.normal, .02); }
    else {
      const y = info.deck * PH + model.position.y, t = (y - ray.ray.origin.y) / ray.ray.direction.y;
      if (t > 0) p = ray.ray.origin.clone().addScaledVector(ray.ray.direction, t);
      if (p && (Math.abs(p.x) > 8 || Math.abs(p.z) > 11)) p = null;
    }
    return p ? [p.x + GRID_W / 2, p.z + GRID_D / 2] : null;
  }
  function candidate(cell) {
    const e = [brickId, 0, 0, 0, rot, brickColor], [w, d] = footprint(e);
    e[1] = clamp(Math.round(cell[0] - w / 2), 0, GRID_W - w); e[3] = clamp(Math.round(cell[1] - d / 2), 0, GRID_D - d);
    e[2] = info.dropY(e);
    const list = [e];
    if (mirror) {
      const m = e.slice(); m[1] = GRID_W - e[1] - w; if (m[4] % 2) m[4] = (m[4] + 2) % 4;
      if (Math.abs(m[1] - e[1]) >= w) { m[2] = info.dropY(m); list.push(m); }
    }
    return list;
  }
  function hideGhost() { ghost.visible = false; ghost.children.slice().forEach(c => { ghost.remove(c); c.traverse(o => o.geometry && o.geometry.dispose()); }); }
  /* parmak basılıyken gölge parça; true dönerse sürükleme kamerayı çevirmez */
  function preview(nx, ny) {
    hideGhost();
    if (tab !== 'brick' || erase) return false;
    const cell = cellAt(nx, ny);
    if (!cell) return false;
    for (const e of candidate(cell)) {
      const k = pieceBuilders(); buildPiece(k, e);
      const g = meshGroup(k, false);
      g.traverse(o => { if (o.isMesh) o.material = new THREE.MeshBasicMaterial({ color: 0x7dffb0, transparent: true, opacity: .55, depthWrite: false }); });
      ghost.add(g);
    }
    ghost.visible = true;
    return true;
  }
  function tap(nx, ny) {
    hideGhost();
    if (tab !== 'brick') return;
    const cell = cellAt(nx, ny);
    if (!cell) return;
    if (erase) {
      const cx = Math.floor(cell[0]), cz = Math.floor(cell[1]), list = car().extras;
      for (let i = list.length - 1; i >= 0; i--) {
        const [id, x, z, r] = list[i], [w, d] = footprint([id, x, 0, z, r, 0]);
        if (cx >= x && cx < x + w && cz >= z && cz < z + d) {
          const mx = GRID_W - x - w;
          change(() => { list.splice(i, 1); if (mirror) { const j = list.findIndex(q => q[0] === id && q[1] === mx && q[2] === z); if (j >= 0) list.splice(j, 1); } });
          return Sound.sfx('remove');
        }
      }
      return toast('Sadece kendi eklediğin tuğlalar silinir');
    }
    const add = candidate(cell);
    if (add.some(e => e[2] + PIECES[e[0]].h > GRID_H)) return toast('Daha yükseğe çıkamaz');
    if (car().extras.length + add.length > 60) return toast('En fazla 60 ek parça');
    change(() => { for (const e of add) car().extras.push([e[0], e[1], e[3], e[4], e[5]]); });
    Sound.sfx('snap');
  }

  /* ---------- küçük resimler ---------- */
  const thumbs = {};
  let T = null;
  function render(list, key, dir) {
    if (thumbs[key]) return thumbs[key];
    if (!T) {
      const sc = new THREE.Scene(); addLights(sc, { hemiSky: 0xe8eef6, hemiGround: 0x5a4a3a, hemi: 1.05, sun: 0xffffff, sunPower: 1 }).position.set(-6, 14, -4);
      T = { rt: new THREE.WebGLRenderTarget(160, 108), sc, cam: new THREE.PerspectiveCamera(30, 160 / 108, .5, 300), cv: document.createElement('canvas') };
      T.rt.texture.encoding = THREE.sRGBEncoding; T.cv.width = 160; T.cv.height = 108;
    }
    const k = pieceBuilders();
    for (const e of list) buildPiece(k, e);
    const g = meshGroup(k, false); T.sc.add(g);
    const box = new THREE.Box3().setFromObject(g), c = box.getCenter(new THREE.Vector3()), r = box.getSize(new THREE.Vector3()).length() / 2;
    const dist = r / Math.sin(15 * Math.PI / 180) * .9;
    T.cam.position.copy(new THREE.Vector3(...dir).normalize().multiplyScalar(dist).add(c)); T.cam.lookAt(c);
    renderer.setRenderTarget(T.rt); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(T.sc, T.cam);
    const px = new Uint8Array(160 * 108 * 4); renderer.readRenderTargetPixels(T.rt, 0, 0, 160, 108, px); renderer.setRenderTarget(null);
    const ctx = T.cv.getContext('2d'), img = ctx.createImageData(160, 108);
    for (let y = 0; y < 108; y++) img.data.set(px.subarray((107 - y) * 640, (108 - y) * 640), y * 640);
    ctx.putImageData(img, 0, 0);
    T.sc.remove(g); g.children.forEach(m => m.geometry.dispose());
    return (thumbs[key] = T.cv.toDataURL());
  }
  const single = (id, color) => { const p = PIECES[id]; return [[id, (GRID_W - p.w) / 2, 0, (GRID_D - p.d) / 2, 0, color]]; };
  function modThumb(slot, id) {
    const c = car(), D = 3;
    const list = MODS[slot][id].make(D, c.paint, c.trim).map(e => e[0] === 'driver' ? [c.driver, e[1], e[2], e[3], 0, e[5]] : e[0] === 'drop' ? [e[1], e[2], D, e[3], 0, e[4]] : e);
    return list.length ? render(list, `${slot}:${id}:${c.paint}:${c.trim}`, slot === 'rear' || slot === 'wing' ? [.8, .6, 1] : [-.8, .6, -1]) : '';
  }

  /* ---------- arayüz ---------- */
  const STAT = { hiz: 'Hız', ivme: 'İvme', yol: 'Tutuş' };
  function card(img, name, sel, locked, onClick) {
    const el = document.createElement('button');
    el.className = 'part' + (sel ? ' sel' : '') + (locked ? ' locked' : '');
    el.innerHTML = (img ? `<img src="${img}" alt="">` : '<i class="none"></i>') + `<span>${locked ? '🔒 ' : ''}${name}</span>`;
    el.onclick = onClick;
    return el;
  }
  const locked = id => toast(`“${unlockRace(id)}” yarışını kazanınca açılır`);
  function refresh() {
    const c = car(), list = $('parts'), scroll = list.scrollLeft;
    list.innerHTML = '';
    for (const b of $('tabs').children) b.classList.toggle('sel', b.dataset.tab === tab);
    $('colorRow').classList.toggle('hidden', tab !== 'paint' && tab !== 'brick');
    $('brickTools').classList.toggle('hidden', tab !== 'brick');
    $('parts').classList.toggle('hidden', tab === 'paint');
    $('trimRow').classList.toggle('hidden', tab !== 'paint');
    $('colorLabel').textContent = tab === 'paint' ? 'Gövde' : '';
    if (MODS[tab]) {
      for (const id in MODS[tab]) {
        const open = isUnlocked(id);
        list.appendChild(card(modThumb(tab, id), MODS[tab][id].name, c[tab] === id, !open, () => { if (!open) return locked(id); change(() => { car()[tab] = id; }); Sound.sfx('snap'); }));
      }
    } else if (tab === 'wheels' || tab === 'driver') {
      for (const id of tab === 'wheels' ? WHEELS : DRIVERS) {
        const open = isUnlocked(id), sel = c[tab] === id;
        list.appendChild(card(render(single(id, c.paint), `p:${id}:${c.paint}`, tab === 'wheels' ? [1, .3, -.55] : [-1, .5, -.7]), PIECES[id].name, sel, !open, () => { if (!open) return locked(id); change(() => { car()[tab] = id; }); Sound.sfx('snap'); }));
      }
    } else if (tab === 'brick') {
      for (const id of BRICKS) {
        const open = isUnlocked(id);
        list.appendChild(card(render(single(id, brickColor), `p:${id}:${brickColor}`, [-.62, .5, -.6]), PIECES[id].name, !erase && brickId === id, !open, () => { if (!open) return locked(id); brickId = id; erase = false; Sound.sfx('click'); refresh(); }));
      }
    }
    list.scrollLeft = scroll;
    colorButtons($('colors'), tab === 'paint' ? c.paint : brickColor, i => { if (tab === 'paint') change(() => { car().paint = i; }); else { brickColor = i; refresh(); } });
    colorButtons($('trims'), c.trim, i => change(() => { car().trim = i; }));
    const s = carStats(c);
    $('stats').innerHTML = Object.entries(STAT).map(([k, n]) => `<div class="stat"><span>${n}</span><div><i style="width:${s[k] * 10}%"></i></div></div>`).join('') +
      `<div class="stat"><span>Toprak</span><div><i style="width:${s.dirt * 100}%"></i></div></div>`;
    $('eraseBtn').classList.toggle('sel', erase);
    $('mirrorBtn').classList.toggle('sel', mirror);
    $('hint').textContent = tab !== 'brick' ? 'Dokun: hemen takılır · arabayı sürükleyip çevir' : erase ? 'Silmek istediğin tuğlaya dokun' : 'Arabanın üstüne bas, sürükle, bırak';
    for (const [i, b] of [...$('slots').children].entries()) b.classList.toggle('sel', i === SAVE.slot);
  }
  function colorButtons(box, current, pick) {
    box.innerHTML = '';
    COLORS.forEach((c, i) => { const b = document.createElement('button'); b.style.background = c; b.className = i === current ? 'sel' : ''; b.title = 'Renk ' + (i + 1); b.onclick = () => { Sound.sfx('click'); pick(i); }; box.appendChild(b); });
  }

  function open() {
    setup(); history = []; erase = false; rebuild();
    $('tabs').innerHTML = '';
    for (const [id, name] of TABS) {
      const b = document.createElement('button'); b.textContent = name; b.dataset.tab = id;
      b.onclick = () => { tab = id; erase = false; hideGhost(); Sound.sfx('click'); $('parts').scrollLeft = 0; refresh(); };
      $('tabs').appendChild(b);
    }
    $('slots').innerHTML = '';
    SAVE.cars.forEach((_, i) => {
      const b = document.createElement('button'); b.textContent = 'Araba ' + (i + 1);
      b.onclick = () => { SAVE.slot = i; persist(); history = []; rebuild(); refresh(); Sound.sfx('click'); };
      $('slots').appendChild(b);
    });
    refresh();
  }
  function update() {
    camera.position.set(Math.sin(view.yaw) * Math.cos(view.pitch) * view.dist, Math.sin(view.pitch) * view.dist + 2, -Math.cos(view.yaw) * Math.cos(view.pitch) * view.dist);
    camera.lookAt(0, 2, 0);
    camera.aspect = stageW / stageH;
    camera.setViewOffset(stageW, stageH, 0, stageH * .17, stageW, stageH);
    camera.updateProjectionMatrix();
  }

  return {
    open, update, undo, tap, preview, cancel: () => built && hideGhost(), view,
    rotate() { rot = (rot + 1) % 4; Sound.sfx('click'); toast(['Yön: ileri', 'Yön: sağa', 'Yön: geri', 'Yön: sola'][rot]); },
    toggleMirror() { mirror = !mirror; toast(mirror ? 'İki yana birden' : 'Tek tek'); refresh(); },
    toggleErase() { erase = !erase; hideGhost(); refresh(); },
    reset() { change(() => { SAVE.cars[SAVE.slot] = clonePreset(SAVE.slot); }); Sound.sfx('remove'); },
    get scene() { return scene; }, get camera() { return camera; }
  };
})();
