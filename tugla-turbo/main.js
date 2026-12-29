/* Kayıt, kariyer, menüler, kontroller ve ana döngü */
'use strict';
const $ = id => document.getElementById(id);

/* ---------- Ekran ---------- */
const stage = $('stage'), canvas = $('game');
let stageW = 844, stageH = 390, ROTATED = false;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
makeStudio(renderer);
const post = makePost(renderer);
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  ROTATED = h > w;
  stageW = ROTATED ? h : w; stageH = ROTATED ? w : h;
  stage.style.width = stageW + 'px'; stage.style.height = stageH + 'px';
  stage.style.transform = ROTATED ? `translate(${w}px,0) rotate(90deg)` : 'none';
  const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
  renderer.setPixelRatio(dpr); renderer.setSize(stageW, stageH, false);
  post.setSize(Math.round(stageW * dpr), Math.round(stageH * dpr));
}
window.addEventListener('resize', resize);

/* ---------- Kariyer ---------- */
const SLOT_NAMES = ['Sokak', 'Ralli', 'Hiper'];
const REGIONS = [
  { theme: 'yayla', boss: 'Kale Bekçisi Morag', intro: '“Bu yollar benim atalarımın. Sis inince kimin önde olduğunu sadece ben bilirim.”', races: [
    ['Sisli Geçit', ['w_neon', 'e2x4', 'pencere']], ['Gölün Kıyısı', ['spoiler', 'izgara', 'y2', 'gt']], ['Kale Düellosu', ['koc', 's_usta', 'anten']]] },
  { theme: 'sokak', boss: 'Tabelacı Cemil', intro: '“Çarşıda herkesin bir fiyatı var evlat. Seninki dört plastik tekerlek.”', races: [
    ['Çarşı Turu', ['neon', 'w_yaris', 'bicak']], ['Gece Vardiyası', ['ikizegzoz', 's_punk', 'e4x4']], ['Cemil ile Hesap', ['turbo', 'fanus', 's_maske']]] },
  { theme: 'ralli', boss: 'Çamur Hanım', intro: '“Asfalt çocukları burada ağlar. Lastiğine bak, sonra konuş.”', races: [
    ['Kütük Yolu', ['w_canavar', 'projektor', 'yuk']], ['Dere Atlayışı', ['kepce', 'stepne', 'bayrak']], ['Bataklık Düellosu', ['v8', 's_robot']]] },
  { theme: 'okyanus', boss: 'Fenerci Aras', intro: '“Deniz söktüğünü geri vermez. Ben de vermem.”', races: [
    ['Uçurum Yolu', ['cene', 'yarasa', 'difuzor']], ['Med Cezir', ['cift', 'kubbe', 'siren']], ['Fener Düellosu', ['turbin', 'w_altin']]] },
  { theme: 'hiz', boss: 'Mimar', intro: '“Bu şehri ben diktim. Her gece beğenmediğim parçayı sökerim. Sıra sende.”', races: [
    ['Sıfır Hattı', ['yuzgec', 'boru']], ['Ufuk Çizgisi', ['roket']], ['Mimar', ['s_golge']]] }
];
const RACES = REGIONS.flatMap((r, ri) => r.races.map(([name, reward], i) => {
  const n = ri * 3 + i;
  return { n, name, reward, theme: r.theme, region: ri, boss: i === 2 ? r.boss : null, intro: i === 2 ? r.intro : null,
    seed: 11 + n * 7, radius: (r.theme === 'hiz' ? 215 : r.theme === 'sokak' ? 130 : 155) + i * 12,
    wiggle: r.theme === 'hiz' ? .07 : r.theme === 'ralli' ? .2 : .14 + i * .02, laps: r.theme === 'hiz' || i === 0 ? 2 : 3,
    skill: .935 + n * .0085 };
}));
const LOCKED = new Set(RACES.flatMap(r => r.reward));
const unlockRace = id => (RACES.find(r => r.reward.includes(id)) || {}).name;

/* ---------- Kayıt ---------- */
const SAVE_KEY = 'mozaik.v1';
let SAVE = { slot: 0, cars: [clonePreset(0), clonePreset(1), clonePreset(2)], places: {}, muted: false };
try {
  const raw = JSON.parse(localStorage.getItem(SAVE_KEY));
  if (raw && raw.cars) {
    SAVE = { ...SAVE, ...raw };
    SAVE.cars = SAVE.cars.map(bp => bp.filter(e => PIECES[e[0]]));
  }
} catch (e) { /* depolama yoksa kayıtsız oyna */ }
function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(SAVE)); } catch (e) {} }
const isUnlocked = id => !LOCKED.has(id) || RACES.some(r => SAVE.places[r.n] === 1 && r.reward.includes(id));
const isOpen = r => r.n === 0 || (SAVE.places[r.n - 1] && SAVE.places[r.n - 1] <= 3);

/* ---------- Ekranlar ---------- */
let mode = 'menu', current = null;
const SCREENS = ['menu', 'career', 'brief', 'garage', 'hud', 'pause', 'result'];
function show(...ids) { for (const s of SCREENS) $(s).classList.toggle('hidden', !ids.includes(s)); }
function toast(msg) {
  const el = $('toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2000);
}
function flash(msg) {
  const el = $('flash'); el.textContent = msg; el.classList.remove('go'); void el.offsetWidth; el.classList.add('go');
}

function goMenu() {
  disposeRace(); mode = 'menu'; Sound.engine(0, false); Sound.music('menu');
  Garage.showcase();
  const won = Object.values(SAVE.places).filter(p => p === 1).length;
  $('progress').textContent = `${won}/${RACES.length} yarış kazanıldı`;
  show('menu');
}
function goCareer() {
  disposeRace(); mode = 'menu'; Sound.engine(0, false); Sound.music('menu');
  Garage.showcase(); show('career');
  $('regions').innerHTML = '';
  REGIONS.forEach((reg, ri) => {
    const th = THEMES[reg.theme];
    const col = document.createElement('section');
    col.style.setProperty('--sky', th.sky[2]); col.style.setProperty('--deep', th.sky[1]);
    col.innerHTML = `<h3>${th.name}</h3><p>Patron: ${reg.boss}</p>`;
    for (const r of RACES.filter(r => r.region === ri)) {
      const place = SAVE.places[r.n], open = isOpen(r);
      const b = document.createElement('button');
      b.className = 'race' + (open ? '' : ' locked') + (place === 1 ? ' won' : '') + (r.boss ? ' boss' : '');
      b.innerHTML = `<b>${open ? '' : '🔒 '}${r.name}</b><small>${place === 1 ? '🏆 Kazanıldı' : place ? `En iyi: ${place}.` : `${r.laps} tur`}</small>`;
      b.onclick = () => { if (!open) return toast('Önce bir önceki yarışta ilk 3’e gir'); Sound.sfx('click'); goBrief(r); };
      col.appendChild(b);
    }
    $('regions').appendChild(col);
  });
  const next = RACES.find(r => isOpen(r) && SAVE.places[r.n] !== 1);
  if (next) { const el = $('regions').children[next.region]; $('regions').scrollLeft = el.offsetLeft - 20; }
}
function goBrief(r) {
  current = r; show('brief');
  const th = THEMES[r.theme];
  $('briefTitle').textContent = r.name;
  $('briefSub').textContent = `${th.name} · ${r.laps} tur · ${r.boss ? 'Patron: ' + r.boss : '5 rakip'}${th.dirt ? ' · TOPRAK ZEMİN' : ''}`;
  $('briefQuote').textContent = r.intro || '';
  $('briefReward').innerHTML = (SAVE.places[r.n] === 1 ? '<em>Ödüller alındı</em>' : '<em>Birinciye:</em>') + r.reward.map(id => `<span>${PIECES[id].name}</span>`).join('');
  pickCar(th.dirt ? 1 : r.theme === 'hiz' ? 2 : SAVE.slot);
}
function pickCar(i) {
  SAVE.slot = i; persist(); Garage.showcase();
  $('briefCars').innerHTML = '';
  SAVE.cars.forEach((bp, j) => {
    const s = carStats(bp), b = document.createElement('button');
    b.className = j === i ? 'sel' : '';
    b.innerHTML = `<b>${SLOT_NAMES[j]}</b><small>Hız ${Math.round(s.hiz)} · Tutuş ${Math.round(s.yol)} · Toprak %${Math.round(s.dirt * 100)}</small>`;
    b.onclick = () => { Sound.sfx('click'); pickCar(j); };
    $('briefCars').appendChild(b);
  });
}
function goGarage() { disposeRace(); mode = 'garage'; Sound.init(); Sound.engine(0, false); Sound.music('menu'); show('garage'); Garage.open(); }

function launch(r) {
  Sound.init();
  if (carStats(SAVE.cars[SAVE.slot]).wheels < 4) { toast('Bu arabanın 4 tekerleği yok! Atölyeye dön.'); return; }
  current = r; disposeRace();
  $('loading').classList.remove('hidden');
  setTimeout(() => {
    startRace(r, SAVE.cars[SAVE.slot], endRace);
    mode = 'race'; show('hud'); $('loading').classList.add('hidden');
    for (const k in input) input[k] = false;
    Sound.music(r.theme === 'sokak' || r.theme === 'hiz' ? 'fast' : 'race');
    drawMinimapBase();
  }, 60);
}
function endRace(place, time) {
  const r = current, first = place === 1 && SAVE.places[r.n] !== 1;
  SAVE.places[r.n] = Math.min(SAVE.places[r.n] || 9, place); persist();
  mode = 'result'; show('result'); Sound.music('menu');
  $('resultTitle').textContent = place === 1 ? 'BİRİNCİ!' : `${place}. SIRA`;
  const m = Math.floor(time / 60), s = (time % 60).toFixed(1).padStart(4, '0');
  $('resultText').textContent = `${r.name} · ${m}:${s}` + (place === 1 ? (r.n === RACES.length - 1 ? ' · Mozaik artık senin.' : '') : place <= 3 ? ' · Sıradaki yarış açıldı. Parça için birinci ol.' : ' · İlk 3’e girmelisin. Atölyede arabanı güçlendir.');
  $('resultParts').innerHTML = first ? '<em>Yeni parçalar:</em>' + r.reward.map(id => `<span>${PIECES[id].name}</span>`).join('') : '';
  const next = RACES[r.n + 1];
  $('nextBtn').classList.toggle('hidden', !(next && place <= 3));
  if (first) Sound.sfx('unlock');
}

/* ---------- HUD ---------- */
let mapPts = null;
function drawMinimapBase() {
  const S = race.track.S;
  const xs = S.map(q => q.p.x), zs = S.map(q => q.p.z);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minZ = Math.min(...zs), maxZ = Math.max(...zs);
  const k = 92 / Math.max(maxX - minX, maxZ - minZ);
  mapPts = p => [6 + (p.x - minX) * k, 6 + (p.z - minZ) * k];
}
const mapOut = frameOut();
function updateHud() {
  const R = race, p = R.player;
  $('pos').innerHTML = `${R.order.indexOf(p) + 1}<small>/${R.cars.length}</small>`;
  $('lap').textContent = `TUR ${clamp(Math.floor(p.total / R.L) + 1, 1, R.laps)}/${R.laps}`;
  const t = Math.max(0, p.done ? p.time : R.t);
  $('time').textContent = `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
  $('kmh').textContent = Math.round(p.v * 4.2);
  $('nitroBar').style.width = p.nitro * 100 + '%';
  $('itemBtn').textContent = p.item ? itemNames[p.item] : 'EŞYA';
  $('itemBtn').classList.toggle('ready', !!p.item);
  $('draft').classList.toggle('hidden', !R.draft);
  const c = $('map'), g = c.getContext('2d');
  g.clearRect(0, 0, c.width, c.height);
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 4; g.lineJoin = 'round'; g.beginPath();
  R.track.S.forEach((q, i) => { if (i % 4 === 0) { const [x, y] = mapPts(q.p); i ? g.lineTo(x, y) : g.moveTo(x, y); } });
  g.closePath(); g.stroke();
  for (const car of R.cars) {
    R.track.at(car.s, 0, mapOut); const [x, y] = mapPts(mapOut.pos);
    g.fillStyle = car.player ? '#ffb02a' : car.boss ? '#ff2a4d' : '#7fd0ff';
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
hold('leftBtn', 'left'); hold('rightBtn', 'right'); hold('driftBtn', 'drift'); hold('nitroBtn', 'nitro');
$('itemBtn').addEventListener('pointerdown', e => { e.preventDefault(); if (race) useItem(race.player); });
const KEYS = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowDown: 'drift', ShiftLeft: 'drift', ArrowUp: 'nitro', KeyW: 'nitro' };
window.addEventListener('keydown', e => {
  if (mode !== 'race') return;
  if (KEYS[e.code]) { e.preventDefault(); input[KEYS[e.code]] = true; }
  else if (e.code === 'Space') { e.preventDefault(); useItem(race.player); }
  else if (e.code === 'Escape') pause();
});
window.addEventListener('keyup', e => { if (KEYS[e.code]) input[KEYS[e.code]] = false; });
document.addEventListener('contextmenu', e => e.preventDefault());

/* atölye: sürükle = çevir, iki parmak = yakınlaştır, dokun = uygula */
const touches = new Map();
let moved = 0, pinch = 0;
const toStage = e => ROTATED ? { x: e.clientY, y: window.innerWidth - e.clientX } : { x: e.clientX, y: e.clientY };
canvas.addEventListener('pointerdown', e => {
  if (mode !== 'garage') return;
  e.preventDefault(); Sound.init(); try { canvas.setPointerCapture(e.pointerId); } catch (x) {}
  touches.set(e.pointerId, toStage(e));
  if (touches.size === 1) moved = 0; else { moved = 99; const [a, b] = [...touches.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); }
});
canvas.addEventListener('pointermove', e => {
  const prev = touches.get(e.pointerId);
  if (!prev || mode !== 'garage') return;
  const p = toStage(e); touches.set(e.pointerId, p);
  if (touches.size === 1) {
    const dx = p.x - prev.x, dy = p.y - prev.y; moved += Math.abs(dx) + Math.abs(dy);
    if (moved > 9) { Garage.view.yaw -= dx * .01; Garage.view.pitch = clamp(Garage.view.pitch + dy * .007, .02, 1.45); }
  } else {
    const [a, b] = [...touches.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d > 10) { Garage.view.dist = clamp(Garage.view.dist * pinch / d, 16, 55); pinch = d; }
  }
});
const release = e => {
  if (!touches.has(e.pointerId)) return;
  const p = touches.get(e.pointerId); touches.delete(e.pointerId);
  if (mode === 'garage' && e.type === 'pointerup' && !touches.size && moved <= 9) Garage.tap(p.x / stageW * 2 - 1, -(p.y / stageH) * 2 + 1);
};
canvas.addEventListener('pointerup', release); canvas.addEventListener('pointercancel', release);
canvas.addEventListener('wheel', e => { if (mode === 'garage') Garage.view.dist = clamp(Garage.view.dist + e.deltaY * .02, 16, 55); }, { passive: true });

function pause() { if (mode !== 'race') return; mode = 'pause'; for (const k in input) input[k] = false; Sound.engine(0, false); Sound.music(null); show('hud', 'pause'); }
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
$('garageRace').onclick = () => { if (carStats(SAVE.cars[SAVE.slot]).wheels < 4) return toast('Önce 4 tekerlek tak'); const slot = SAVE.slot; goCareer(); SAVE.slot = slot; };
for (const b of document.querySelectorAll('[data-tool]')) b.onclick = () => { Garage.setTool(b.dataset.tool); Sound.sfx('click'); };
$('rotBtn').onclick = () => Garage.rotate();
$('mirrorBtn').onclick = () => Garage.toggleMirror();
$('undoBtn').onclick = () => Garage.undo();
$('clearBtn').onclick = () => Garage.clear();
$('presetBtn').onclick = () => Garage.preset();
$('pauseBtn').onclick = pause;
$('resumeBtn').onclick = () => { mode = 'race'; show('hud'); Sound.music('race'); };
$('retryBtn').onclick = () => launch(current);
$('quitBtn').onclick = goCareer;
$('againBtn').onclick = () => launch(current);
$('nextBtn').onclick = () => { const n = RACES[current.n + 1]; goCareer(); goBrief(n); };
$('resultGarage').onclick = goGarage;
$('resultCareer').onclick = goCareer;

/* ---------- Döngü ---------- */
let last = 0, time = 0;
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; time += dt;
  if (race && (mode === 'race' || mode === 'pause' || mode === 'result')) {
    if (mode === 'race') {
      updateRace(dt);
      if (race && mode === 'race') { updateHud(); const p = race.player; Sound.engine(p.v / 70, p.boosting); }
    }
    const p = race.player;
    post.render(race.world.scene, race.camera, mode === 'race' ? clamp((p.v - 34) / 40 + (p.boosting ? .5 : 0), 0, 1) : 0, race.world.th.rain, time);
  } else {
    Garage.update(dt);
    post.render(Garage.scene, Garage.camera, 0, 0, time);
  }
  requestAnimationFrame(frame);
}
resize();
goMenu();
requestAnimationFrame(frame);
