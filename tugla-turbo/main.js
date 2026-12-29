/* Kayıt, kariyer, menüler, kontroller ve ana döngü */
'use strict';
const $ = id => document.getElementById(id);

/* ---------- Ekran ---------- */
const stage = $('stage'), canvas = $('game');
let stageW = 844, stageH = 390, ROTATED = false, quality = 2;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
makeStudio(renderer);
const post = makePost(renderer);
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  ROTATED = h > w;
  stageW = ROTATED ? h : w; stageH = ROTATED ? w : h;
  stage.style.width = stageW + 'px'; stage.style.height = stageH + 'px';
  stage.style.transform = ROTATED ? `translate(${w}px,0) rotate(90deg)` : 'none';
  const dpr = Math.min(window.devicePixelRatio || 1, [1, 1.2, 1.6][quality]);
  renderer.setPixelRatio(dpr); renderer.setSize(stageW, stageH, false);
  post.setSize(Math.round(stageW * dpr), Math.round(stageH * dpr));
}
window.addEventListener('resize', resize);

/* ---------- Kariyer ---------- */
const REGIONS = [
  { theme: 'kir', races: [['Fundalık Turu', ['f_spor', 'e2x4']], ['Taş Duvarlar', ['w_kucuk', 'anten']], ['Kale Yolu', ['b_koc', 's_usta']]] },
  { theme: 'vadi', races: [['Vadi Tabanı', ['w_yaris', 'bicak']], ['Göl Kenarı', ['r_fast', 'turbo']], ['Büyük Glen', ['w_gt', 'v8']]] },
  { theme: 'orman', races: [['Çamur Patika', ['w_canavar', 'projektor']], ['Kütükçü Yolu', ['b_kepce', 'stepne', 'yuk']], ['Kara Orman', ['s_maske', 'bayrak']]] },
  { theme: 'kiyi', races: [['Sahil Yolu', ['s_punk', 'kubbe']], ['Uçurum Virajları', ['ikizegzoz', 'siren']], ['Deniz Feneri', ['w_cift', 's_robot']]] },
  { theme: 'gecit', races: [['İlk Tırmanış', ['yuzgec', 'y2']], ['Bulutların Altı', ['turbin', 'w_altin']], ['Zirve', ['s_golge']]] }
];
const RACES = REGIONS.flatMap((r, ri) => r.races.map(([name, reward], i) => {
  const n = ri * 3 + i;
  return { n, name, reward, theme: r.theme, region: ri, seed: 11 + n * 7, reverse: i === 1,
    laps: i === 2 ? 3 : 2, skill: .9 + n * .01 };
}));
const LOCKED = new Set(RACES.flatMap(r => r.reward));
const unlockRace = id => (RACES.find(r => r.reward.includes(id)) || {}).name;
const rewardName = id => (PIECES[id] || Object.values(MODS).find(m => m[id])[id]).name;

/* ---------- Kayıt ---------- */
const SAVE_KEY = 'kuzeyyolu.v1';
let SAVE = { slot: 0, cars: [clonePreset(0), clonePreset(1), clonePreset(2)], places: {} };
try {
  const raw = JSON.parse(localStorage.getItem(SAVE_KEY));
  if (raw && raw.cars) {
    SAVE = { ...SAVE, ...raw };
    SAVE.cars = SAVE.cars.map((c, i) => {
      const car = { ...clonePreset(i), ...c };
      for (const slot in MODS) if (!MODS[slot][car[slot]]) car[slot] = clonePreset(i)[slot];
      if (!WHEELS.includes(car.wheels)) car.wheels = 'w_std';
      car.extras = car.extras.filter(e => PIECES[e[0]]);
      return car;
    });
  }
} catch (e) { /* depolama yoksa kayıtsız oyna */ }
function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(SAVE)); } catch (e) {} }
const isUnlocked = id => !LOCKED.has(id) || RACES.some(r => SAVE.places[r.n] === 1 && r.reward.includes(id));
const isOpen = r => r.n === 0 || (SAVE.places[r.n - 1] && SAVE.places[r.n - 1] <= 3);

/* ---------- Menü arkası: gerçek bir manzarada duran araban ---------- */
let show0 = null, showLoading = false;
function showcase() {
  if (!show0) {
    if (showLoading) return;
    showLoading = true;
    loadRegion('vadi').then(region => {
      const track = makeTrack(region.data, false);
      show0 = { track, world: buildWorld(region, track), camera: new THREE.PerspectiveCamera(46, 1, .5, 16000), car: null, key: '' };
      showLoading = false; showcase();
    }).catch(e => { showLoading = false; toast(e.message); });
    return;
  }
  const key = JSON.stringify(SAVE.cars[SAVE.slot]);
  if (key !== show0.key) {
    if (show0.car) show0.world.scene.remove(show0.car.root);
    show0.key = key; show0.car = buildCar(SAVE.cars[SAVE.slot]);
    const p = show0.track.at(40, 2);
    show0.car.root.position.set(p.x, p.y + .03, p.z);
    show0.car.root.rotation.set(-Math.atan(p.slope), Math.atan2(p.tx, p.tz) - .5, 0, 'YXZ');
    show0.world.scene.add(show0.car.root);
    placeSun(show0.world, p.x, p.y, p.z);
  }
}
function updateShowcase(t) {
  const c = show0.camera, p = show0.car.root.position, q = show0.track.at(40, 0);
  const a = Math.atan2(q.tx, q.tz) + Math.PI + .5 + Math.sin(t * .07) * .3;
  c.position.set(p.x + Math.sin(a) * 10.5, p.y + 2.2, p.z + Math.cos(a) * 10.5);
  c.position.y = Math.max(c.position.y, show0.world.terr.height(c.position.x, c.position.z) + 1.4);
  c.lookAt(p.x - Math.sin(a) * 6, p.y + 2.3, p.z - Math.cos(a) * 6);
  c.aspect = stageW / stageH; c.setViewOffset(stageW, stageH, -stageW * .14, 0, stageW, stageH); c.updateProjectionMatrix();
  animateWorld(show0.world, t, c);
}

/* ---------- Ekranlar ---------- */
let mode = 'menu', current = null;
const SCREENS = ['menu', 'career', 'brief', 'garage', 'hud', 'pause', 'result'];
function show(...ids) { for (const s of SCREENS) $(s).classList.toggle('hidden', !ids.includes(s)); }
function toast(msg) {
  const el = $('toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2200);
}
function flash(msg) {
  const el = $('flash'); el.textContent = msg; el.classList.remove('go'); void el.offsetWidth; el.classList.add('go');
}
function quiet() { disposeRace(); Sound.engine(0, 0); Sound.music('menu'); }

function goMenu() {
  quiet(); mode = 'menu'; showcase(); show('menu');
  $('progress').textContent = `${Object.values(SAVE.places).filter(p => p === 1).length}/${RACES.length} yarış kazanıldı`;
}
function goCareer() {
  quiet(); mode = 'menu'; showcase(); show('career');
  $('regions').innerHTML = '';
  REGIONS.forEach((reg, ri) => {
    const col = document.createElement('section');
    col.innerHTML = `<h3>${THEMES[reg.theme].name}</h3>`;
    for (const r of RACES.filter(r => r.region === ri)) {
      const place = SAVE.places[r.n], open = isOpen(r);
      const b = document.createElement('button');
      b.className = 'race' + (open ? '' : ' locked') + (place === 1 ? ' won' : '');
      b.innerHTML = `<b>${open ? '' : '🔒 '}${r.name}</b><small>${place === 1 ? '★ Kazanıldı' : place ? `En iyi: ${place}.` : `${r.laps} tur`}</small>`;
      b.onclick = () => { if (!open) return toast('Önce bir önceki yarışta ilk 3’e gir'); Sound.sfx('click'); goBrief(r); };
      col.appendChild(b);
    }
    $('regions').appendChild(col);
  });
  const next = RACES.find(r => isOpen(r) && SAVE.places[r.n] !== 1);
  if (next) $('regions').scrollLeft = $('regions').children[next.region].offsetLeft - 20;
}
function goBrief(r) {
  current = r; show('brief');
  const th = THEMES[r.theme];
  $('briefTitle').textContent = r.name;
  $('briefSub').textContent = `${th.name} · ${r.laps} tur · 3 rakip${th.dirt ? ' · toprak yol: ralli tekeri iyi gider' : ''}`;
  $('briefReward').innerHTML = (SAVE.places[r.n] === 1 ? '<em>Ödüller alındı</em>' : '<em>Birinciye:</em>') + r.reward.map(id => `<span>${rewardName(id)}</span>`).join('');
  pickCar(SAVE.slot);
}
function pickCar(i) {
  SAVE.slot = i; persist(); showcase();
  $('briefCars').innerHTML = '';
  SAVE.cars.forEach((car, j) => {
    const s = carStats(car), b = document.createElement('button');
    b.className = j === i ? 'sel' : '';
    b.innerHTML = `<b>Araba ${j + 1}</b><small>Hız ${Math.round(s.hiz)} · Tutuş ${Math.round(s.yol)} · Toprak %${Math.round(s.dirt * 100)}</small>`;
    b.onclick = () => { Sound.sfx('click'); pickCar(j); };
    $('briefCars').appendChild(b);
  });
}
function goGarage() { quiet(); mode = 'garage'; Sound.init(); show('garage'); Garage.open(); }

let launching = false;
function launch(r) {
  if (launching) return;
  launching = true;
  Sound.init(); current = r; disposeRace();
  $('loading').classList.remove('hidden');
  loadRegion(r.theme).then(region => new Promise(ok => setTimeout(() => ok(region), 40))).then(region => {
    startRace(r, SAVE.cars[SAVE.slot], endRace, region);
    mode = 'race'; show('hud');
    for (const k in input) input[k] = false;
    Sound.music(null); drawMinimapBase(); updateCamera(0);
  }).catch(e => { console.error(e); toast('Harita yüklenemedi, tekrar dene'); goMenu(); })
    .finally(() => { launching = false; $('loading').classList.add('hidden'); });
}
function endRace(place, time) {
  const r = current, first = place === 1 && SAVE.places[r.n] !== 1;
  SAVE.places[r.n] = Math.min(SAVE.places[r.n] || 9, place); persist();
  mode = 'result'; show('result'); Sound.music('menu');
  $('resultTitle').textContent = place === 1 ? 'Birinci' : `${place}. sıra`;
  const m = Math.floor(time / 60), s = (time % 60).toFixed(1).padStart(4, '0');
  $('resultText').textContent = `${r.name} · ${m}:${s}` + (place === 1 ? '' : place <= 3 ? ' · Sıradaki yarış açıldı. Parça için birinci ol.' : ' · İlk 3’e girmelisin.');
  $('resultParts').innerHTML = first ? '<em>Yeni parçalar:</em>' + r.reward.map(id => `<span>${rewardName(id)}</span>`).join('') : '';
  $('nextBtn').classList.toggle('hidden', !(RACES[r.n + 1] && place <= 3));
  if (first) Sound.sfx('unlock');
}

/* ---------- HUD ---------- */
let mapPts = null;
function drawMinimapBase() {
  const S = race.track.S, xs = S.map(q => q.p.x), zs = S.map(q => q.p.z);
  const maxX = Math.max(...xs), minX = Math.min(...xs), maxZ = Math.max(...zs), minZ = Math.min(...zs);
  const k = 92 / Math.max(maxX - minX, maxZ - minZ);
  /* yukarıdan bakış: sağa dönüş haritada da sağa */
  mapPts = (x, z) => [6 + (maxX - x) * k, 6 + (maxZ - z) * k];
}
function updateHud() {
  const R = race, p = R.player, L = R.track.length;
  $('pos').innerHTML = `${R.order.indexOf(p) + 1}<small>/${R.cars.length}</small>`;
  $('lap').textContent = `TUR ${clamp(Math.floor(p.total / L) + 1, 1, R.laps)}/${R.laps}`;
  const t = Math.max(0, p.done ? p.time : R.t);
  $('time').textContent = `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
  $('kmh').textContent = Math.round(Math.abs(p.u) * 3.6);
  $('wrong').classList.toggle('hidden', R.wrong < 1);
  const c = $('map'), g = c.getContext('2d');
  g.clearRect(0, 0, c.width, c.height);
  g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 3; g.lineJoin = 'round'; g.beginPath();
  R.track.S.forEach((q, i) => { if (i % 5 === 0) { const [x, y] = mapPts(q.p.x, q.p.z); i ? g.lineTo(x, y) : g.moveTo(x, y); } });
  g.closePath(); g.stroke();
  for (const car of R.cars) {
    const [x, y] = mapPts(car.x, car.z);
    g.fillStyle = car.player ? '#e9a13b' : '#dfe6e8';
    g.beginPath(); g.arc(x, y, car.player ? 4.5 : 3, 0, 7); g.fill();
  }
}

/* ---------- Kontroller ---------- */
function hold(id, key) {
  const el = $(id), ids = new Set();
  const up = e => { ids.delete(e.pointerId); if (!ids.size) { input[key] = false; el.classList.remove('down'); } };
  el.addEventListener('pointerdown', e => { e.preventDefault(); Sound.init(); ids.add(e.pointerId); input[key] = true; el.classList.add('down'); try { el.setPointerCapture(e.pointerId); } catch (x) {} });
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', up);
}
hold('leftBtn', 'left'); hold('rightBtn', 'right'); hold('gasBtn', 'gas'); hold('brakeBtn', 'brake'); hold('handBtn', 'hand');
$('resetBtn').onclick = () => race && resetCar(race.player);
const KEYS = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'gas', KeyW: 'gas', ArrowDown: 'brake', KeyS: 'brake', Space: 'hand' };
window.addEventListener('keydown', e => {
  if (mode !== 'race') return;
  if (KEYS[e.code]) { e.preventDefault(); input[KEYS[e.code]] = true; }
  else if (e.code === 'Escape') pause();
  else if (e.code === 'KeyR') resetCar(race.player);
});
window.addEventListener('keyup', e => { if (KEYS[e.code]) input[KEYS[e.code]] = false; });
document.addEventListener('contextmenu', e => e.preventDefault());

/* atölye: tuğla seçiliyse arabada sürükle-bırak; boş yerde sürükle = çevir; iki parmak = yakınlaştır */
const touches = new Map();
let moved = 0, pinch = 0, placing = false;
const toStage = e => ROTATED ? { x: e.clientY, y: window.innerWidth - e.clientX } : { x: e.clientX, y: e.clientY };
const ndc = p => [p.x / stageW * 2 - 1, -(p.y / stageH) * 2 + 1];
canvas.addEventListener('pointerdown', e => {
  if (mode !== 'garage') return;
  e.preventDefault(); Sound.init(); try { canvas.setPointerCapture(e.pointerId); } catch (x) {}
  const p = toStage(e); touches.set(e.pointerId, p);
  if (touches.size === 1) { moved = 0; placing = Garage.preview(...ndc(p)); }
  else { moved = 99; placing = false; Garage.cancel(); const [a, b] = [...touches.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); }
});
canvas.addEventListener('pointermove', e => {
  const prev = touches.get(e.pointerId);
  if (!prev || mode !== 'garage') return;
  const p = toStage(e); touches.set(e.pointerId, p);
  if (touches.size === 1) {
    const dx = p.x - prev.x, dy = p.y - prev.y; moved += Math.abs(dx) + Math.abs(dy);
    if (placing) Garage.preview(...ndc(p));
    else if (moved > 9) { Garage.view.yaw -= dx * .01; Garage.view.pitch = clamp(Garage.view.pitch + dy * .007, .05, 1.5); }
  } else {
    const [a, b] = [...touches.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d > 10) { Garage.view.dist = clamp(Garage.view.dist * pinch / d, 24, 64); pinch = d; }
  }
});
const release = e => {
  if (!touches.has(e.pointerId)) return;
  const p = toStage(e); touches.delete(e.pointerId);
  if (mode !== 'garage') return;
  if (e.type === 'pointerup' && !touches.size && (placing || moved <= 9)) Garage.tap(...ndc(p)); else Garage.cancel();
  if (!touches.size) placing = false;
};
canvas.addEventListener('pointerup', release); canvas.addEventListener('pointercancel', release);
canvas.addEventListener('wheel', e => { if (mode === 'garage') Garage.view.dist = clamp(Garage.view.dist + e.deltaY * .02, 24, 64); }, { passive: true });

function pause() { if (mode !== 'race') return; mode = 'pause'; for (const k in input) input[k] = false; Sound.engine(0, 0); show('hud', 'pause'); }
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });

$('careerBtn').onclick = () => { Sound.init(); Sound.sfx('click'); goCareer(); };
$('garageBtn').onclick = goGarage;
$('soundBtn').onclick = () => { Sound.init(); $('soundBtn').textContent = Sound.toggle() ? '🔇' : '🔊'; };
$('careerBack').onclick = goMenu;
$('careerGarage').onclick = goGarage;
$('briefBack').onclick = goCareer;
$('briefGarage').onclick = goGarage;
$('startBtn').onclick = () => launch(current);
$('garageBack').onclick = goMenu;
$('garageRace').onclick = goCareer;
$('rotBtn').onclick = () => Garage.rotate();
$('mirrorBtn').onclick = () => Garage.toggleMirror();
$('eraseBtn').onclick = () => Garage.toggleErase();
$('undoBtn').onclick = () => Garage.undo();
$('resetCarBtn').onclick = () => Garage.reset();
$('pauseBtn').onclick = pause;
$('resumeBtn').onclick = () => { mode = 'race'; show('hud'); };
$('retryBtn').onclick = () => launch(current);
$('quitBtn').onclick = goCareer;
$('againBtn').onclick = () => launch(current);
$('nextBtn').onclick = () => { const n = RACES[current.n + 1]; goCareer(); goBrief(n); };
$('resultGarage').onclick = goGarage;
$('resultCareer').onclick = goCareer;

/* ---------- Kare hızına göre ayrıntı ---------- */
let slow = 0, frames = 0;
function adapt(raw) {
  if (mode !== 'race' || !race) { slow = frames = 0; return; }
  slow += raw; frames++;
  if (frames < 90) return;
  if (slow / frames > .029 && quality > 0) { quality--; resize(); }
  slow = frames = 0;
}

/* ---------- Döngü ---------- */
let last = 0, time = 0;
function frame(now) {
  const raw = (now - last) / 1000 || .016, dt = Math.min(.05, raw); last = now; time += dt;
  if (raw < .25) adapt(raw);
  if (race) {
    const [near, mid] = race.world.rings;
    mid.visible = quality > 0;
    near.geometry.instanceCount = quality > 0 ? 10000 : 6000;
  }
  if (race && (mode === 'race' || mode === 'pause' || mode === 'result')) {
    if (mode === 'race') {
      updateRace(dt);
      if (race && mode === 'race') { updateHud(); const p = race.player; Sound.engine(Math.abs(p.u), p.slip); }
    }
    post.render(race.world.scene, race.camera, race.world.th.rain, time, race.world.th);
  } else if (mode === 'garage') {
    Garage.update();
    post.render(Garage.scene, Garage.camera, 0, time);
  } else if (show0 && show0.car) {
    updateShowcase(time);
    post.render(show0.world.scene, show0.camera, show0.world.th.rain, time, show0.world.th);
  }
  requestAnimationFrame(frame);
}
resize();
goMenu();
requestAnimationFrame(frame);
