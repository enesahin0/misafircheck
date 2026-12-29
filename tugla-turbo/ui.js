/* Menü, HUD, garaj ve dokunmatik kontroller. */
'use strict';
const $ = id => document.getElementById(id);
const screens = ['menu', 'garage', 'pause', 'rebuild', 'over', 'hud'];
function show(...ids) { for (const s of screens) $(s).classList.toggle('hidden', !ids.includes(s)); }

function goMenu() {
  state = 'menu'; R = null;
  input.jump = input.boost = false;
  Sound.fast = false; Sound.music(false);
  SAVE.missions = SAVE.missions.filter(m => !m.done);
  fillMissions(); persist();
  $('menuCoins').textContent = SAVE.coins; $('best').textContent = SAVE.best;
  $('missions').innerHTML = SAVE.missions.map(m => {
    const d = missionDef(m.id);
    return `<div class="mission"><b>${d[1]} <span style="float:right">+${m.reward}</span></b>${d[2](m.goal)}<div class="bar"><i style="width:${Math.min(100, m.prog / m.goal * 100)}%"></i></div></div>`;
  }).join('');
  show('menu');
}

let hudCache = '';
function startGame() {
  Sound.init(); Sound.fast = false; Sound.music(true);
  SAVE.missions = SAVE.missions.filter(m => !m.done);
  newRun(); state = 'play'; hudCache = '';
  show('hud');
  $('hintL').style.opacity = $('hintR').style.opacity = 1;
}

function updateHud() {
  $('turboBar').style.width = R.turbo + '%';
  $('feverBar').style.width = R.fever + '%';
  $('score').textContent = Math.floor(R.score);
  $('dist').textContent = Math.floor(R.x / PPM) + ' m';
  $('coins').textContent = R.coins;
  const mult = Math.min(8, 1 + Math.floor(R.combo / 3));
  $('combo').textContent = R.combo > 1 ? `COMBO ${R.combo}  ×${mult}` : '';
  const key = R.hp + '/' + R.maxHp;
  if (key !== hudCache) {
    hudCache = key;
    $('hearts').innerHTML = Array.from({ length: R.maxHp }, (_, i) => `<i class="${i < R.hp ? '' : 'off'}"></i>`).join('');
  }
  if (R.t > 6) $('hintL').style.opacity = $('hintR').style.opacity = 0;
}

/* ---------- Dağılınca: yeniden kur ---------- */
let build = 0, buildTimer = null;
function afterWreck() {
  if (R.rebuilt) return gameOver();
  state = 'rebuild'; build = 0;
  show('hud', 'rebuild');
  $('buildBar').style.width = '0%';
  let left = 4.5;
  clearInterval(buildTimer);
  buildTimer = setInterval(() => {
    left -= .1; build = Math.max(0, build - .8);
    $('buildBar').style.width = build + '%';
    if (left <= 0) { clearInterval(buildTimer); gameOver(); }
  }, 100);
}
function tapBuild() {
  if (state !== 'rebuild') return;
  build += 8; Sound.sfx('coin', build / 8 | 0);
  $('buildBar').style.width = Math.min(100, build) + '%';
  if (build >= 100) {
    clearInterval(buildTimer);
    R.rebuilt = true; R.hp = Math.max(2, R.maxHp - 1); R.hidden = {}; R.inv = 3;
    R.objs = R.objs.filter(o => o.x > R.x + 500); R.gaps = R.gaps.filter(g => g.a > R.x + 300 || g.b < R.x - 100);
    R.y = groundY(R.x) - 160; R.vy = -200; R.ang = 0; R.ground = false; R.jumps = 1; R.slam = false;
    state = 'play'; show('hud'); Sound.sfx('fever'); toast('🧱 Yeniden kuruldu!');
  }
}

function gameOver() {
  state = 'over'; Sound.music(false);
  const score = Math.floor(R.score), record = score > SAVE.best;
  if (record) SAVE.best = score;
  SAVE.coins += R.coins; persist();
  $('overTitle').textContent = record ? '🎉 YENİ REKOR! 🎉' : 'Tur Bitti!';
  $('overScore').textContent = score;
  $('overStats').innerHTML = [`📏 ${Math.floor(R.x / PPM)} m`, `🪙 +${R.coins} düğme`, `🌀 ${R.flips} takla`, `💥 ${R.smashed} parçalama`, `🚚 ${R.bosses} dev`].map(x => `<div>${x}</div>`).join('');
  show('over');
}

/* ---------- Garaj ---------- */
let cat = 'body', garageRAF = 0;
const owned = (c, id) => {
  const cost = c === 'color' || c === 'accent' ? COLORS[id][2] : PART[c][id].cost;
  const key = (c === 'accent' ? 'color' : c) + ':' + id;
  return cost === 0 || !!SAVE.owned[key];
};
function openGarage() {
  Sound.init(); state = 'menu'; R = null; Sound.music(false);
  show('garage'); buildGarage();
  cancelAnimationFrame(garageRAF); previewLoop();
}
function previewLoop() {
  if ($('garage').classList.contains('hidden')) return;
  const p = $('preview'), w = p.clientWidth, h = p.clientHeight, d = Math.min(window.devicePixelRatio || 1, 2);
  if (p.width !== Math.round(w * d) || p.height !== Math.round(h * d)) { p.width = w * d; p.height = h * d; }
  const g = p.getContext('2d');
  g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h);
  const s = Math.min(w / 210, h / 150);
  g.translate(w / 2, h - 16 * s);
  for (let i = -7; i < 7; i++) brick(g, i * 30, 0, 30, 40, i % 2 ? '#b8c4d6' : '#cfd8ea');
  g.scale(s, s);
  drawCar(g, currentCar(), { t: menuT, spin: menuT * 2, bounce: Math.sin(menuT * 3) * 1.5 });
  garageRAF = requestAnimationFrame(previewLoop);
}
function buildGarage() {
  const car = currentCar();
  $('gCoins').textContent = SAVE.coins;
  $('tabs').innerHTML = '';
  for (const [id, name] of CATS) {
    const b = document.createElement('button');
    b.textContent = name; b.className = id === cat ? 'sel' : '';
    b.onclick = () => { cat = id; Sound.sfx('click'); buildGarage(); $('parts').scrollTop = 0; };
    $('tabs').appendChild(b);
  }
  const isColor = cat === 'color' || cat === 'accent';
  const ids = isColor ? COLORS.map((_, i) => i) : Object.keys(PART[cat]);
  const list = $('parts'); const scroll = list.scrollTop; list.innerHTML = '';
  for (const id of ids) {
    const item = isColor ? { name: COLORS[id][0], cost: COLORS[id][2] } : PART[cat][id];
    const has = owned(cat, id), sel = car[cat] === id;
    const el = document.createElement('button');
    el.className = 'card' + (sel ? ' sel' : has ? '' : ' locked');
    if (isColor) el.innerHTML = `<div class="swatch" style="background:${COLORS[id][1]}"></div>`;
    else {
      const c = document.createElement('canvas'); c.width = 172; c.height = 104;
      const g = c.getContext('2d'); g.scale(2, 2); drawPartIcon(g, cat, id, car); el.appendChild(c);
    }
    el.insertAdjacentHTML('beforeend', `<div>${item.name}</div><div class="price">${sel ? '✔ Takılı' : has ? 'Senin' : `<em class="stud"></em>${item.cost}`}</div>`);
    el.onclick = () => choose(id, item);
    list.appendChild(el);
  }
  list.scrollTop = scroll;
  describe(isColor ? null : PART[cat][car[cat]]);
  const st = carStats(car);
  const labels = { hiz: 'Hız', zipla: 'Zıplama', saglam: 'Sağlamlık', turbo: 'Turbo', suzul: 'Süzülme', miknatis: 'Mıknatıs', para: 'Kazanç' };
  $('stats').innerHTML = Object.entries(labels).map(([k, n]) => `<div class="stat"><span>${n}</span><div>${Array.from({ length: 8 }, (_, i) => `<i class="${i < st[k] ? 'on' : ''}"></i>`).join('')}</div></div>`).join('')
    + `<div class="stat"><span>Can</span>🧱 × ${3 + Math.floor(st.saglam / 3)}</div>`;
  $('slots').innerHTML = '';
  SAVE.cars.forEach((_, i) => {
    const b = document.createElement('button');
    b.className = 'icon' + (i === SAVE.slot ? ' sel' : ''); b.textContent = i + 1; b.title = 'Araba ' + (i + 1);
    b.onclick = () => { SAVE.slot = i; persist(); Sound.sfx('click'); buildGarage(); };
    $('slots').appendChild(b);
  });
}
const STAT_NAMES = { hiz: 'hız', zipla: 'zıplama', saglam: 'sağlamlık', turbo: 'turbo', suzul: 'süzülme', miknatis: 'mıknatıs', para: 'kazanç' };
function describe(item) {
  $('partInfo').textContent = item ? `${item.name}: ${[item.desc, Object.entries(item.stat).map(([k, v]) => `+${v} ${STAT_NAMES[k]}`).join(' ')].filter(Boolean).join(' · ') || 'sadece süs'}` : 'Rengini seç!';
}
function choose(id, item) {
  if (!owned(cat, id)) {
    if (SAVE.coins < item.cost) { Sound.sfx('hit'); toast(`${item.cost - SAVE.coins} düğme daha lazım`); return; }
    SAVE.coins -= item.cost;
    SAVE.owned[(cat === 'accent' ? 'color' : cat) + ':' + id] = 1;
    Sound.sfx('power'); toast(`🎁 ${item.name} senin!`);
  } else Sound.sfx('click');
  currentCar()[cat] = id; persist(); buildGarage();
}
/* Sahip olunan parçalardan rastgele tasarım */
function randomize() {
  const car = currentCar();
  for (const [c] of CATS) {
    const ids = (PART[c] ? Object.keys(PART[c]) : COLORS.map((_, i) => i)).filter(id => owned(c, id));
    car[c] = ids[Math.random() * ids.length | 0];
  }
  persist(); Sound.sfx('power'); buildGarage();
}

/* ---------- Kontroller ---------- */
const pointers = new Map();
canvas.addEventListener('pointerdown', e => {
  e.preventDefault(); Sound.init();
  const x = ROTATED ? e.clientY / window.innerHeight : e.clientX / window.innerWidth;
  const side = x < .42 ? 'boost' : 'jump';
  pointers.set(e.pointerId, side); press(side);
});
for (const ev of ['pointerup', 'pointercancel']) window.addEventListener(ev, e => {
  const side = pointers.get(e.pointerId);
  if (!side) return;
  pointers.delete(e.pointerId);
  if (![...pointers.values()].includes(side)) release(side);
});
const KEYS = { Space: 'jump', ArrowUp: 'jump', ArrowRight: 'boost', ArrowDown: 'boost', ShiftLeft: 'boost' };
window.addEventListener('keydown', e => {
  if (e.code === 'Escape' && state === 'play') return pause();
  const s = KEYS[e.code];
  if (s && state === 'play') { e.preventDefault(); if (!e.repeat) press(s); }
});
window.addEventListener('keyup', e => { const s = KEYS[e.code]; if (s) release(s); });
document.addEventListener('contextmenu', e => e.preventDefault());

function pause() { if (state !== 'play') return; state = 'pause'; input.jump = input.boost = false; pointers.clear(); Sound.music(false); show('hud', 'pause'); }
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });

$('playBtn').onclick = startGame;
$('againBtn').onclick = startGame;
$('driveBtn').onclick = startGame;
$('garageBtn').onclick = openGarage;
$('overGarageBtn').onclick = openGarage;
$('backBtn').onclick = goMenu;
$('overMenuBtn').onclick = goMenu;
$('pauseBtn').onclick = pause;
$('resumeBtn').onclick = () => { state = 'play'; Sound.music(true); show('hud'); };
$('quitBtn').onclick = () => { SAVE.coins += R.coins; SAVE.best = Math.max(SAVE.best, Math.floor(R.score)); goMenu(); };
$('randomBtn').onclick = randomize;
$('buildBtn').addEventListener('pointerdown', e => { e.preventDefault(); tapBuild(); });
$('soundBtn').onclick = () => { Sound.init(); $('soundBtn').textContent = Sound.toggle() ? '🔇' : '🔊'; };

resize();
goMenu();
requestAnimationFrame(frame);
