/* Oyun döngüsü: fizik, dünya üretimi, engeller, patron, çizim. */
'use strict';
const VH = 420;                       // mantıksal ekran yüksekliği
const stage = document.getElementById('stage');
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
let VW = 900, SCALE = 1, DPR = 1, ROTATED = false;

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  ROTATED = h > w;                    // dik tutulursa sahneyi yan çevir
  const sw = ROTATED ? h : w, sh = ROTATED ? w : h;
  stage.style.width = sw + 'px'; stage.style.height = sh + 'px';
  stage.style.transform = ROTATED ? `translate(${w}px,0) rotate(90deg)` : 'none';
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = sw * DPR; canvas.height = sh * DPR;
  SCALE = sh / VH; VW = sw / SCALE;
  if (VW < 620) { SCALE = sw / 620; VW = 620; }
}
window.addEventListener('resize', resize);

/* ---------- Kayıt ---------- */
const SAVE_KEY = 'tuglaTurbo.v1';
const freshSave = () => ({
  coins: 150, best: 0, slot: 0,
  cars: [{ ...DEFAULT_CAR }, { ...DEFAULT_CAR, body: 'klasik', color: 2, accent: 4, driver: 'kurbaga' }, { ...DEFAULT_CAR, color: 3, accent: 1 }],
  owned: {}, missions: [], mDone: 0
});
let SAVE = freshSave();
try {
  const raw = JSON.parse(localStorage.getItem(SAVE_KEY));
  if (raw && raw.cars) {
    SAVE = { ...SAVE, ...raw };
    SAVE.cars = SAVE.cars.map(car => {
      const c = { ...DEFAULT_CAR, ...car };
      for (const k in PART) if (!PART[k][c[k]]) c[k] = DEFAULT_CAR[k];
      return c;
    });
  }
} catch (e) { /* depolama yoksa kayıtsız oyna */ }
function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(SAVE)); } catch (e) {} }
const currentCar = () => SAVE.cars[SAVE.slot];

/* ---------- Görevler ---------- */
const MISSION_POOL = [
  ['flips', 'Takla ustası', n => `Tek turda ${n} takla`, [3, 6, 10, 15], false],
  ['coins', 'Düğme avcısı', n => `${n} düğme topla`, [100, 250, 500, 900], true],
  ['smash', 'Yıkım ekibi', n => `${n} şey parçala`, [15, 40, 80, 150], true],
  ['dist', 'Uzun yol', n => `Tek turda ${n} m git`, [500, 1000, 2000, 3500], false],
  ['perfect', 'Kedi gibi', n => `Tek turda ${n} süper iniş`, [2, 5, 8, 12], false],
  ['boss', 'Dev avcısı', n => `${n} dev kamyon yen`, [1, 2, 4, 7], true],
  ['stomp', 'Tepeden bakış', n => `${n} arabanın üstüne zıpla`, [3, 10, 20, 35], true],
  ['fever', 'Çıldırdık', n => `${n} kez çılgın mod`, [1, 4, 8, 15], true]
];
function fillMissions() {
  while (SAVE.missions.length < 3) {
    const tier = Math.min(3, SAVE.mDone / 3 | 0);
    const free = MISSION_POOL.filter(m => !SAVE.missions.some(x => x.id === m[0]));
    const m = free[Math.random() * free.length | 0];
    SAVE.missions.push({ id: m[0], goal: m[3][tier], prog: 0, reward: 100 + tier * 100 });
  }
}
const missionDef = id => MISSION_POOL.find(m => m[0] === id);
function mission(id, amount = 1, absolute = false) {
  for (const m of SAVE.missions) {
    if (m.id !== id || m.done) continue;
    m.prog = absolute ? Math.max(m.prog, amount) : m.prog + amount;
    if (m.prog >= m.goal) {
      m.done = true; SAVE.coins += m.reward; SAVE.mDone++;
      toast(`✅ Görev: ${missionDef(id)[1]}  +${m.reward}`); Sound.sfx('power');
    }
  }
}

/* ---------- Dünyalar ---------- */
const BIOMES = [
  { name: 'Şeker Vadisi', sky: ['#8fdcff', '#e8fbff'], hill: ['#b4ecc0', '#8fdc9e'], top: '#5fd36f', dirt: ['#c98a5b', '#b0754a'], deco: 'tree', amp: 1, grav: 1 },
  { name: 'Karamel Çölü', sky: ['#ffb98a', '#fff0c9'], hill: ['#f7cf8c', '#eab56c'], top: '#ffd469', dirt: ['#e3a04f', '#c9843a'], deco: 'cactus', amp: 1.35, grav: 1 },
  { name: 'Dondurma Buzulu', sky: ['#a9c8ff', '#f4f7ff'], hill: ['#dbe9ff', '#bcd4f7'], top: '#f8fbff', dirt: ['#8fc4ee', '#72aadb'], deco: 'snow', amp: 1.15, grav: 1 },
  { name: 'Neon Gece', sky: ['#1b1650', '#6a3f9e'], hill: ['#3a2d78', '#2d2360'], top: '#ff6fc0', dirt: ['#5747a3', '#473a89'], deco: 'city', amp: .7, grav: 1, night: true },
  { name: 'Ay Üssü', sky: ['#0d0b2b', '#33305e'], hill: ['#6d6a90', '#55527a'], top: '#d5d2ea', dirt: ['#9794b4', '#7f7c9e'], deco: 'moon', amp: 1.3, grav: .65, night: true }
];
const BIOME_LEN = 700;                // metre
const PPM = 30;                       // piksel / metre

/* ---------- Durum ---------- */
let state = 'menu', R = null, last = 0, menuT = 0;
const input = { jump: false, boost: false };
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

function newRun() {
  const car = { ...currentCar() }, s = carStats(car);
  R = {
    car, s, t: 0, camX: 0, x: 300, y: 300, vy: 0, ang: 0, rot: 0, ground: true, coyote: 0, buffer: 0, jumps: 0,
    maxJumps: 2 + (PART.wheels[car.wheels].jump || 0), slam: false, spin: 0, bounce: 0,
    speed: 300, turbo: 60, boosting: false, fever: 0, feverT: 0,
    maxHp: 3 + Math.floor(s.saglam / 3), hp: 0, inv: 0, hidden: {},
    score: 0, coins: 0, combo: 0, comboT: 0, coinStreak: 0, coinStreakT: 0,
    flips: 0, perfect: 0, smashed: 0, bosses: 0,
    magnet: 0, shield: 0, rocket: 0,
    objs: [], coinsL: [], bits: [], texts: [], gaps: [], ramps: [],
    nextAt: 1100, nextBoss: 650, boss: null, biome: 0, shake: 0, rebuilt: false, slowmo: 0
  };
  R.hp = R.maxHp; R.y = groundY(R.x);
  fillMissions();
}

/* ---------- Zemin ---------- */
function biomeAt(x) { return BIOMES[Math.floor(Math.max(0, x / PPM) / BIOME_LEN) % BIOMES.length]; }
function hills(x) {
  const m = x / PPM, i = Math.floor(m / BIOME_LEN), f = clamp((m - i * BIOME_LEN) / 40, 0, 1);
  const prev = i > 0 ? BIOMES[(i - 1) % 5].amp : 1, amp = prev + (BIOMES[i % 5].amp - prev) * f;
  const ease = clamp((x - 700) / 900, 0, 1);
  return (Math.sin(x * .0041) * 30 + Math.sin(x * .0097 + 2) * 13 + Math.sin(x * .0019 + 1) * 24) * amp * ease;
}
function inGap(x) { for (const g of R.gaps) if (x > g.a && x < g.b) return g; return null; }
function groundY(x) {
  let y = 338 - hills(x);
  if (R) for (const r of R.ramps) if (x >= r.x && x <= r.x + r.w) y -= (x - r.x) / r.w * r.h;
  return y;
}

/* ---------- Dünya üretimi ---------- */
function coinArc(x, n, lift, arch) {
  for (let i = 0; i < n; i++) {
    const cx = x + i * 34;
    R.coinsL.push({ x: cx, y: 338 - hills(cx) - lift - Math.sin(i / (n - 1) * Math.PI) * arch, vx: 0, vy: 0 });
  }
}
function obj(type, x, extra = {}) { const o = { type, x, t: rnd(0, 9), dead: false, ...extra }; R.objs.push(o); return o; }
function spawn() {
  const x = R.nextAt, d = x / PPM, hard = clamp(d / 2500, 0, 1);
  const kinds = [['coins', 3], ['wall', 3], ['cones', 2.4], ['crates', 2.6], ['traffic', 2.2], ['ramp', 2], ['pad', 1], ['gift', .9]];
  if (d > 120) kinds.push(['gap', 1.6]);
  if (d > 250) kinds.push(['drone', 1.6]);
  if (R.boss) kinds.splice(1, kinds.length - 1, ['pad', .6], ['gift', .3]);
  let roll = Math.random() * kinds.reduce((s, k) => s + k[1], 0), kind = 'coins';
  for (const [k, w] of kinds) { roll -= w; if (roll <= 0) { kind = k; break; } }
  let len = 200;
  if (d < 40) kind = 'coins';
  switch (kind) {
    case 'coins': coinArc(x, 8, 34, Math.random() < .5 ? 90 : 0); len = 320; break;
    case 'wall': obj('wall', x, { w: 34, h: 24 * (2 + (Math.random() * (1 + hard * 2) | 0)), c: COLORS[Math.random() * 4 | 0][1] }); coinArc(x + 90, 4, 40, 0); len = 260; break;
    case 'cones': { const n = 1 + (Math.random() * (1 + hard * 2) | 0); for (let i = 0; i < n; i++) obj('cone', x + i * 30, { w: 24, h: 30 }); coinArc(x - 60, 6, 40, 90); len = 220 + n * 30; break; }
    case 'crates': for (let i = 0; i < 3; i++) obj('crate', x + i * 33, { w: 30, h: 30 }); obj('crate', x + 16, { w: 30, h: 30, up: 30 }); len = 280; break;
    case 'traffic': obj('traffic', x + 150, { w: 100, h: 52, v: rnd(60, 130), car: randomCar() }); coinArc(x + 120, 5, 120, 20); len = 380; break;
    case 'ramp': R.ramps.push({ x, w: 150, h: 62 }); coinArc(x + 190, 9, 90, 80); if (Math.random() < .6) obj('wall', x + 330, { w: 34, h: 48, c: '#9b6dff' }); len = 560; break;
    case 'pad': obj('pad', x, { w: 60, h: 8 }); len = 220; break;
    case 'gift': obj('gift', x, { w: 34, h: 34, up: rnd(20, 100), power: ['magnet', 'shield', 'rocket', 'repair', 'fever'][Math.random() * 5 | 0] }); len = 220; break;
    case 'gap': { const w = rnd(130, 170 + hard * 110); R.gaps.push({ a: x + 60, b: x + 60 + w }); coinArc(x + 50, 7, 70, 80); len = w + 260; break; }
    case 'drone': obj('drone', x, { w: 42, h: 30, up: rnd(95, 150) }); coinArc(x - 60, 6, 30, 0); len = 260; break;
  }
  R.nextAt += len + rnd(130, 300) * (1.15 - hard * .5);
}
function randomCar() {
  const c = {};
  for (const k in PART) { const ids = Object.keys(PART[k]); c[k] = ids[Math.random() * ids.length | 0]; }
  c.color = Math.random() * COLORS.length | 0; c.accent = Math.random() * COLORS.length | 0;
  return c;
}

/* ---------- Efektler ---------- */
function burst(x, y, n, colors, power = 1) {
  for (let i = 0; i < n && R.bits.length < 260; i++) R.bits.push({
    x: x + rnd(-14, 14), y: y + rnd(-18, 10), vx: rnd(-160, 420) * power, vy: rnd(-460, -60) * power,
    w: rnd(7, 16), h: rnd(6, 10), a: rnd(0, 6), va: rnd(-9, 9), c: colors[Math.random() * colors.length | 0], life: rnd(.8, 1.6)
  });
}
function float(text, x, y, color = '#fff', size = 20) { R.texts.push({ text, x, y, color, size, life: 1.1 }); }
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 1800);
}
function buzz(ms) { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} }

/* Hareket → puan + combo + çılgın mod dolumu */
function trick(label, points, feverGain, x = R.x, y = R.y - 110) {
  R.combo++; R.comboT = 3.5;
  const mult = Math.min(8, 1 + Math.floor(R.combo / 3));
  R.score += points * mult;
  float(`${label} +${points * mult}`, x, y, '#ffd54a');
  if (!R.feverT) R.fever = Math.min(100, R.fever + feverGain);
  if (R.fever >= 100) startFever();
}
function startFever() {
  R.fever = 100; R.feverT = 7; R.turbo = 100;
  Sound.sfx('fever'); Sound.fast = true; buzz([40, 40, 80]);
  toast('🌈 ÇILGIN MOD! Her şeyi ez geç!'); mission('fever');
}

function smash(o, label = 'ÇAT!') {
  o.dead = true; R.smashed++; R.shake = 9; R.slowmo = .05;
  const oy = groundY(o.x) - (o.up || 0) - o.h / 2;
  burst(o.x, oy, 8 + o.h / 4, o.type === 'crate' ? ['#d9a05b', '#b9783d', '#f0c27a'] : [o.c || '#ff5d7a', '#ffd23f', '#45b7ff', '#fff']);
  for (let i = 0; i < 4; i++) R.coinsL.push({ x: o.x + rnd(0, 40), y: oy, vx: rnd(150, 420), vy: rnd(-420, -200), free: true });
  Sound.sfx('smash'); buzz(30);
  trick(label, 40, 9, o.x, oy - 30); mission('smash');
}

function hurt() {
  if (R.inv > 0 || R.feverT > 0 || R.rocket > 0) return;
  if (R.shield > 0) { R.shield = 0; R.inv = 1.2; float('KALKAN!', R.x, R.y - 100, '#8ed3ff', 24); Sound.sfx('smash'); return; }
  R.hp--; R.inv = 1.6; R.shake = 14; R.combo = 0; R.speed *= .65;
  Sound.sfx('hit'); buzz(90);
  burst(R.x, R.y - 40, 12, [COLORS[R.car.color][1], COLORS[R.car.accent][1]]);
  if (R.hp <= 0) return wreck();
  /* Bir parça kopar; yakalarsan geri takılır */
  const loose = ['wing', 'top', 'front', 'rear', 'exhaust'].filter(k => R.car[k] !== 'yok' && !R.hidden[k]);
  const part = loose.length ? loose[Math.random() * loose.length | 0] : null;
  if (part) R.hidden[part] = true;
  obj('part', R.x + 20, { part, y: R.y - 80, vx: R.speed + 150, vy: -520, w: 46, h: 46 });
  float(part ? 'Parçan koptu, YAKALA!' : 'Tuğlan düştü, YAKALA!', R.x + 60, R.y - 130, '#fff', 18);
}
function wreck() {
  burst(R.x, R.y - 40, 70, [COLORS[R.car.color][1], COLORS[R.car.accent][1], '#3b3652', '#fff'], 1.2);
  input.jump = input.boost = false;
  state = 'dying'; R.dieT = 1.1;
}

/* ---------- Girdi ---------- */
function press(side) {
  if (state !== 'play') return;
  if (side === 'jump') { input.jump = true; R.buffer = .13; }
  else {
    input.boost = true;
    if (!R.ground && !R.slam && R.rocket <= 0 && R.y < groundY(R.x) - 45) { R.slam = true; R.vy = Math.max(R.vy, 750); Sound.sfx('slam'); }
  }
}
function release(side) { input[side] = false; }
function doJump() {
  const power = 560 + R.s.zipla * 14;
  R.vy = -power * (R.jumps ? .86 : 1);
  R.jumps++; R.ground = false; R.coyote = 0; R.buffer = 0; R.slam = false; R.bounce = 5;
  Sound.sfx('jump');
  burst(R.x - 30, R.y, 4, ['#fff'], .4);
}

/* ---------- Güncelleme ---------- */
function update(dt) {
  const s = R.s, biome = biomeAt(R.x);
  R.t += dt; R.inv = Math.max(0, R.inv - dt);
  R.magnet = Math.max(0, R.magnet - dt); R.shield = Math.max(0, R.shield - dt);
  if (R.comboT > 0 && (R.comboT -= dt) <= 0) R.combo = 0;
  if (R.coinStreakT > 0 && (R.coinStreakT -= dt) <= 0) R.coinStreak = 0;
  if (R.feverT > 0) { R.feverT -= dt; R.fever = Math.max(0, R.feverT / 7 * 100); if (R.feverT <= 0) { R.feverT = 0; R.fever = 0; R.inv = 1.2; Sound.fast = false; } }

  /* hız */
  const m = R.x / PPM;
  const base = 300 + Math.min(260, m * .13) + s.hiz * 10;
  R.boosting = (input.boost && R.turbo > 0 && !R.slam) || R.feverT > 0 || R.rocket > 0;
  if (input.boost && R.turbo > 0 && !R.feverT && !R.rocket && !R.slam) R.turbo = Math.max(0, R.turbo - dt * (34 - Math.min(18, s.turbo * 2)));
  if (!input.boost) R.turbo = Math.min(100, R.turbo + dt * (5 + s.turbo));
  const target = base * (R.boosting ? 1.55 : 1);
  R.speed += (target - R.speed) * Math.min(1, dt * 3.5);

  const oldX = R.x;
  R.x += R.speed * dt;
  R.spin += R.speed * dt / PART.wheels[R.car.wheels].r;
  R.bounce *= Math.pow(.001, dt);
  R.score += (R.x - oldX) / PPM * (R.boosting ? 3 : 1.5);
  mission('dist', Math.floor(R.x / PPM), true);

  const b = Math.floor(R.x / PPM / BIOME_LEN);
  if (b !== R.biome) { R.biome = b; toast('🗺️ ' + BIOMES[b % 5].name); R.coins += 25; Sound.sfx('power'); }

  /* dikey fizik */
  R.coyote -= dt; R.buffer -= dt;
  if (R.buffer > 0 && R.rocket <= 0) {
    if (R.ground || R.coyote > 0) { R.jumps = 0; doJump(); }
    else if (R.jumps < R.maxJumps) { R.jumps = Math.max(1, R.jumps); doJump(); }
  }
  const gap = inGap(R.x);
  const gy = gap ? 9999 : groundY(R.x);
  if (R.rocket > 0) {
    R.rocket -= dt; R.ground = false; R.slam = false;
    R.y += (130 - R.y) * Math.min(1, dt * 4); R.vy = 0; R.ang += wrap(-R.ang) * dt * 8;
    if (R.rocket <= 0) { R.inv = 1.5; R.jumps = 1; }
  } else if (R.ground) {
    const prevY = R.y, predicted = R.y + R.vy * dt + 1500 * biome.grav * dt * dt;
    if (gap || gy > predicted + 2.5) { R.ground = false; R.coyote = .1; R.jumps = 0; R.y = predicted; R.rot = 0; }
    else {
      R.y = gy; R.vy = clamp((gy - prevY) / dt, -420, 500);
      const slopeA = Math.atan2(groundY(R.x + 30) - groundY(R.x - 30), 60);
      R.ang += wrap(slopeA - R.ang) * Math.min(1, dt * 14);
    }
  } else {
    let g = 1500 * biome.grav;
    if (R.vy > 0 && !R.slam) g *= Math.max(.42, 1 - s.suzul * .085);
    R.vy += g * dt;
    if (R.slam) R.vy = Math.max(R.vy, 750);
    if (R.vy > 0 && !R.slam) R.vy = Math.min(R.vy, 900 - s.suzul * 70);
    R.y += R.vy * dt;
    if (input.jump && !R.slam && R.buffer <= 0) {
      const d = 8.5 * dt; R.ang -= d; R.rot += d;
      if (R.rot >= Math.PI * 1.8) { R.rot -= Math.PI * 2; R.flips++; R.turbo = Math.min(100, R.turbo + 30); trick('TAKLA!', 100, 16); mission('flips', R.flips, true); Sound.sfx('perfect'); R.flipped = true; }
    } else R.ang += wrap(-R.ang) * Math.min(1, dt * (R.slam ? 12 : 6.5));
    if (gap) {
      if (R.y > 470) fellIn(gap);
    } else if (R.y >= gy) {
      if (R.y - gy > 46 && R.vy >= 0 && inGap(R.x - R.speed * .09)) fellIn(null);
      else land(gy);
    }
  }
  if (state !== 'play') return;

  updateObjects(dt, oldX);
  if (state !== 'play') return;
  updateCoins(dt);
  updateBoss(dt);

  if (R.boosting && Math.random() < .9) {
    const rainbow = R.car.exhaust === 'gokkusagi' || R.feverT > 0;
    R.bits.push({ x: R.x - 66, y: R.y - 26 + rnd(-6, 6), vx: rnd(-40, 60), vy: rnd(-30, 30), w: 9, h: 9, a: rnd(0, 6), va: 4,
      c: rainbow ? `hsl(${(R.t * 500) % 360 | 0},90%,65%)` : R.car.exhaust === 'kopuk' ? '#bfefff' : ['#ffd23f', '#ff9933', '#fff'][Math.random() * 3 | 0], life: .35, soft: true });
  }
  while (R.nextAt < R.x + VW + 300) spawn();
  R.gaps = R.gaps.filter(g => g.b > R.x - VW);
  R.ramps = R.ramps.filter(r => r.x + r.w > R.x - VW);
  R.objs = R.objs.filter(o => !o.dead && o.x > R.x - 420);
  R.coinsL = R.coinsL.filter(c => !c.dead && c.x > R.x - 300 && c.y < 600);
}

function fellIn(gap) {
  const g = gap || R.gaps.filter(q => q.a < R.x).pop();
  R.inv = 0; hurt();
  if (state !== 'play') return;
  if (g) R.x = Math.max(R.x, g.b + 90);
  R.y = groundY(R.x) - 190; R.vy = -100; R.ang = 0; R.slam = false; R.jumps = 1; R.ground = false; R.inv = 2;
  float('🎈 Kurtarıldın!', R.x, R.y - 60, '#fff');
}

function land(gy) {
  const slopeA = Math.atan2(groundY(R.x + 30) - groundY(R.x - 30), 60);
  const diff = Math.abs(wrap(R.ang - slopeA));
  const impact = R.vy;
  R.y = gy; R.ground = true; R.vy = 0; R.jumps = 0; R.bounce = Math.min(9, impact / 90);
  if (R.slam) {
    R.slam = false; R.shake = 12; Sound.sfx('smash'); buzz(40);
    burst(R.x, R.y, 16, [biomeAt(R.x).top, '#fff'], .8);
    for (const o of R.objs) if (!o.dead && ['wall', 'crate', 'cone'].includes(o.type) && Math.abs(o.x - R.x) < 180) smash(o, 'ÇAKIL!');
    if (R.boss && Math.abs(R.boss.x - R.x) < 130) hitBoss();
  } else if (diff > 1.25 && R.inv <= 0) { float('TEPETAKLAK!', R.x, R.y - 110, '#ff8aa0', 24); hurt(); }
  else if (impact > 250) {
    Sound.sfx('land');
    if (R.flipped && diff < .45) { R.perfect++; R.turbo = Math.min(100, R.turbo + 25); R.speed += 130; trick('SÜPER İNİŞ!', 80, 12); mission('perfect', R.perfect, true); Sound.sfx('perfect'); }
  }
  R.ang = slopeA; R.flipped = false; R.rot = 0;
}

function updateObjects(dt) {
  const lift = PART.wheels[R.car.wheels].r - 17;
  const big = R.feverT > 0 ? 1.35 : 1;
  const car = { l: R.x - 58 * big, r: R.x + 66 * big, t: R.y - (68 + lift) * big, b: R.y - 4 };
  const front = PART.front[R.hidden.front ? 'yok' : R.car.front];
  const crush = front.crush || PART.wheels[R.car.wheels].crush;
  for (const o of R.objs) {
    if (o.dead) continue;
    o.t += dt;
    if (o.type === 'traffic') o.x += o.v * dt;
    if (o.type === 'part') {
      o.vy += 1100 * dt; o.y += o.vy * dt;
      o.vx += (R.speed - 45 - o.vx) * Math.min(1, dt * 1.3); o.x += o.vx * dt;
      const floor = (inGap(o.x) ? 338 : groundY(o.x)) - 22;
      if (o.y > floor) { o.y = floor; o.vy = -Math.abs(o.vy) * .72; if (o.vy > -220) o.vy = -330; }
      if (o.x > car.l - 20 && o.x < car.r + 20 && o.y > car.t - 30 && o.y < car.b + 20 && o.t > .4) {
        o.dead = true; R.hp = Math.min(R.maxHp, R.hp + 1); if (o.part) delete R.hidden[o.part];
        Sound.sfx('power'); trick('GERİ TAKILDI!', 60, 8);
      }
      if (o.t > 7) o.dead = true;
      continue;
    }
    const base = groundY(o.x) - (o.up || 0);
    if (o.type === 'drone') o.y = base + Math.sin(o.t * 3) * 18; else o.y = base;
    const hit = car.r > o.x - o.w / 2 && car.l < o.x + o.w / 2 && car.b > o.y - o.h && car.t < o.y;
    if (!hit) {
      if (!o.passed && o.x < car.l && (o.type === 'cone' || o.type === 'drone')) {
        o.passed = true;
        const d = o.type === 'cone' ? o.y - o.h - R.y : car.t - o.y;
        if (d > -6 && d < 30) trick('KIL PAYI!', 30, 7);
      }
      continue;
    }
    if (o.type === 'gift') { o.dead = true; power(o.power); }
    else if (o.type === 'pad') {
      if (R.ground && !o.used) { o.used = true; R.speed += 380; R.turbo = Math.min(100, R.turbo + 40); Sound.sfx('power'); trick('HIZLAN!', 20, 4); }
    } else if (o.type === 'traffic') {
      if (R.feverT > 0 || R.rocket > 0) { smash(o, 'VIIN!'); continue; }
      if (!R.ground && R.vy > 0 && R.y < o.y - o.h * .45) {
        R.vy = R.slam ? -760 : -620; R.slam = false; R.jumps = 1; mission('stomp');
        trick('BOİNG!', 70, 10); Sound.sfx('jump'); R.bounce = 8;
        burst(o.x, o.y - o.h, 8, [COLORS[o.car.color][1], '#fff'], .6);
        o.squash = .35;
      } else if (R.boosting || front.ram) smash(o, 'GÜM!');
      else if (R.inv <= 0) { hurt(); smash(o, 'AH!'); }
    } else if (R.feverT > 0 || R.boosting || R.slam) {
      smash(o, o.type === 'drone' ? 'VIZZ!' : 'ÇAT!');
    } else if (o.type === 'crate' && crush) smash(o, 'HAM!');
    else if (o.type === 'wall' && front.ram) smash(o, 'KOÇ!');
    else if (R.inv <= 0) { hurt(); o.dead = true; burst(o.x, o.y - o.h / 2, 8, ['#ff9933', '#fff', o.c || '#b9783d']); }
    if (state !== 'play') return;
  }
}

function power(p) {
  Sound.sfx('power');
  if (p === 'magnet') { R.magnet = 9; toast('🧲 Mıknatıs!'); }
  else if (p === 'shield') { R.shield = 12; toast('🫧 Kalkan balonu!'); }
  else if (p === 'rocket') { R.rocket = 4.5; toast('🚀 ROKET! Uçuyorsun!'); coinArc(R.x + 300, 36, 190, 0); for (const c of R.coinsL.slice(-36)) c.y = 90 + Math.sin(c.x * .012) * 40; }
  else if (p === 'repair') { R.hp = R.maxHp; R.hidden = {}; toast('🔧 Tam tamir!'); }
  else startFever();
}

function updateCoins(dt) {
  const magnet = R.magnet > 0 || R.feverT > 0 ? 260 : R.s.miknatis * 24;
  const cy = R.y - 40;
  for (const c of R.coinsL) {
    if (c.free) {
      c.vy += 900 * dt; c.x += c.vx * dt; c.y += c.vy * dt;
      const floor = groundY(c.x) - 12;
      if (c.y > floor && !inGap(c.x)) { c.y = floor; c.vy = -c.vy * .45; c.vx *= .7; }
    }
    const dx = R.x - c.x, dy = cy - c.y, d = Math.hypot(dx, dy);
    if (d < magnet) { c.free = false; const pull = Math.min(1, dt * 12); c.x += dx * pull + R.speed * dt; c.y += dy * pull; }
    if (Math.abs(dx) < 62 && Math.abs(dy) < 52) {
      c.dead = true;
      const gain = 1 + (Math.random() < R.s.para * .12 ? 1 : 0) + (R.feverT > 0 ? 1 : 0);
      R.coins += gain; R.score += 5 * gain; R.coinStreakT = .6;
      Sound.sfx('coin', R.coinStreak++);
      R.turbo = Math.min(100, R.turbo + 1.4);
      if (!R.feverT) { R.fever = Math.min(100, R.fever + .7); if (R.fever >= 100) startFever(); }
      mission('coins', gain);
    }
  }
}

/* ---------- Patron: Dev Kamyon ---------- */
function updateBoss(dt) {
  const m = R.x / PPM;
  if (!R.boss) {
    if (m >= R.nextBoss) {
      R.boss = { x: R.x + VW, hp: 3, t: 0, cd: 2.5, inv: 0, gone: 0 };
      toast('⚠️ DEV KAMYON! Turbo ile çarp ya da üstüne çakıl!'); Sound.sfx('boss');
    }
    return;
  }
  const B = R.boss;
  B.t += dt; B.inv -= dt; B.cd -= dt;
  if (B.gone) {
    B.x += 100 * dt; B.gone += dt;
    if (B.gone > .9) { R.boss = null; R.nextBoss = m + 700; }
    return;
  }
  /* yaklaşır–uzaklaşır: turbo ile yakalanabilir */
  const want = R.x + 250 + Math.sin(B.t * .9) * 90 - (R.boosting ? 260 : 0);
  B.x += R.speed * dt + clamp(want - B.x, -260, 200) * dt;
  B.y = inGap(B.x) ? 338 - hills(B.x) : groundY(B.x);
  if (B.cd <= 0 && B.x > R.x + 170) {
    B.cd = rnd(1.5, 2.3);
    obj('shot', B.x - 60, { y: B.y - 120, vx: R.speed - rnd(230, 330), vy: rnd(-240, -80), w: 26, h: 26, c: COLORS[Math.random() * 4 | 0][1] });
  }
  for (const o of R.objs) if (o.type === 'shot' && !o.dead) {
    o.vy += 900 * dt; o.x += o.vx * dt; o.y += o.vy * dt;
    const floor = groundY(o.x);
    if (o.y > floor) { o.y = floor; o.vy = -300; }
    if (Math.abs(o.x - R.x) < 66 && o.y > R.y - 74 && o.y - o.h < R.y - 8) {
      o.dead = true;
      if (R.boosting || R.slam) { burst(o.x, o.y, 8, [o.c, '#fff']); trick('SAVURDUN!', 30, 6); }
      else { hurt(); burst(o.x, o.y, 8, [o.c, '#fff']); if (state !== 'play') return; }
    }
  }
  if (B.inv <= 0 && Math.abs(B.x - R.x) < 135) {
    const above = R.y < B.y - 92;
    if (R.slam && above) { R.vy = -650; R.slam = false; R.jumps = 1; hitBoss(); }
    else if (!above && R.y > B.y - 110) {
      if (R.boosting) hitBoss();
      else if (R.inv <= 0) { B.inv = 1; hurt(); }
    }
  }
}
function hitBoss() {
  const B = R.boss;
  if (!B || B.inv > 0 || B.gone) return;
  B.hp--; B.inv = 1.3; B.x += 120; R.shake = 16; R.slowmo = .18;
  burst(B.x - 50, B.y - 80, 30, ['#6b5bd2', '#ffd23f', '#ff5d7a', '#fff']);
  Sound.sfx('smash'); buzz(60); trick('DEV VURUŞ!', 250, 20);
  if (B.hp <= 0) {
    B.gone = .01; R.bosses++; mission('boss'); R.score += 2000;
    burst(B.x, B.y - 70, 90, ['#6b5bd2', '#ffd23f', '#ff5d7a', '#45b7ff', '#fff'], 1.3);
    for (let i = 0; i < 40; i++) R.coinsL.push({ x: B.x + rnd(-60, 60), y: B.y - 100, vx: rnd(200, 520), vy: rnd(-600, -150), free: true });
    toast('🏆 DEVİ PARÇALADIN! +2000');
  }
}

/* ---------- Çizim ---------- */
function drawBackground(camX, biome, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, VH);
  sky.addColorStop(0, biome.sky[0]); sky.addColorStop(1, biome.sky[1]);
  ctx.fillStyle = sky; ctx.fillRect(0, 0, VW, VH);
  if (biome.night) {
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 50; i++) { const s = 1.5 + Math.sin(t * 2 + i) ; ctx.fillRect(((i * 197 - camX * .02) % VW + VW) % VW, (i * 83) % 220, s, s); }
    circle(ctx, VW * .78, 70, 30, biome.deco === 'moon' ? '#5fb6ff' : '#fff3c4');
  } else {
    circle(ctx, VW * .8, 74, 34, '#ffe66b', 0);
    eyes(ctx, VW * .8, 70, 10, (t % 4) < .15, 4);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(VW * .8, 80, 8, .2, 2.9); ctx.stroke();
    for (let i = 0; i < 5; i++) {
      const x = ((i * 290 - camX * .08) % (VW + 200) + VW + 200) % (VW + 200) - 100, y = 50 + (i * 47) % 90;
      ctx.fillStyle = 'rgba(255,255,255,.95)';
      rrect(ctx, x, y, 80, 24, 12); ctx.fill(); rrect(ctx, x + 14, y - 14, 44, 30, 14); ctx.fill();
    }
  }
  /* iki katman tuğla tepeler */
  biome.hill.forEach((col, layer) => {
    const par = .18 + layer * .22, bw = 36, off = camX * par;
    ctx.fillStyle = col;
    for (let i = Math.floor(off / bw); i * bw - off < VW + bw; i++) {
      const h = Math.round((Math.sin(i * .31 + layer * 2) * 40 + Math.sin(i * .13) * 30 + 150 - layer * 38) / 14) * 14;
      const x = i * bw - off;
      ctx.fillRect(x, VH - h - 40, bw + 1, h + 40);
      ctx.fillRect(x + 5, VH - h - 45, 10, 6); ctx.fillRect(x + 22, VH - h - 45, 10, 6);
      if (layer === 1 && i % 7 === 0) drawDeco(biome.deco, x + 18, VH - h - 45, i, t);
    }
  });
}
function drawDeco(kind, x, y, i, t) {
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha = .9;
  if (kind === 'tree') { brick(ctx, -5, -30, 10, 30, '#a9714b', false); brick(ctx, -24, -46, 48, 16, '#4cc264'); brick(ctx, -16, -62, 32, 16, '#62d479'); brick(ctx, -8, -76, 16, 14, '#7ee08a'); }
  else if (kind === 'cactus') { brick(ctx, -8, -56, 16, 56, '#4fb873'); brick(ctx, -24, -42, 16, 10, '#4fb873'); brick(ctx, -24, -54, 10, 12, '#4fb873'); brick(ctx, 8, -30, 18, 10, '#4fb873'); }
  else if (kind === 'snow') { circle(ctx, 0, -14, 16, '#fff'); circle(ctx, 0, -40, 12, '#fff'); eyes(ctx, 0, -43, 4, false, 2); poly(ctx, [[0, -39], [14, -36], [0, -35]], '#ff9933'); brick(ctx, -9, -60, 18, 9, '#ff5d7a'); }
  else if (kind === 'city') { brick(ctx, -18, -90 - (i % 3) * 20, 36, 90 + (i % 3) * 20, '#4b3d94'); for (let j = 0; j < 5; j++) { ctx.fillStyle = (i + j + (t | 0)) % 3 ? '#ffe66b' : '#6ff'; ctx.fillRect(-11, -80 + j * 15, 8, 8); ctx.fillRect(4, -80 + j * 15, 8, 8); } }
  else { brick(ctx, -20, -18, 40, 18, '#c9d2e8'); circle(ctx, 0, -22, 14, '#8ed3ff'); }
  ctx.restore();
}

function drawGround(camX, biome) {
  const bw = 40;
  const gaps = R ? R.gaps : [];
  /* su / boşluk */
  for (const g of gaps) {
    ctx.fillStyle = biome.night ? '#ff6fc0' : '#45b7ff';
    ctx.fillRect(g.a - camX - 2, 372, g.b - g.a + 4, VH);
    ctx.fillStyle = 'rgba(255,255,255,.6)';
    for (let x = g.a; x < g.b - 14; x += 34) ctx.fillRect(x - camX + 6, 376 + Math.sin(menuT * 5 + x) * 4, 14, 4);
  }
  for (let i = Math.floor(camX / bw); i * bw - camX < VW; i++) {
    let a = i * bw, b = a + bw;
    let skip = false;
    for (const g of gaps) {
      if (a >= g.a && b <= g.b) skip = true;
      else if (a < g.a && b > g.a) b = g.a;
      else if (a < g.b && b > g.b) a = g.b;
    }
    if (skip || b - a < 3) continue;
    const ya = 338 - hills(a), yb = 338 - hills(b), x = a - camX, w = b - a;
    poly(ctx, [[x, ya + 14], [x + w, yb + 14], [x + w, VH + 5], [x, VH + 5]], biome.dirt[i & 1], 1.5);
    for (let row = 1; row < 4; row++) {
      const yy = (ya + yb) / 2 + 14 + row * 24;
      ctx.fillStyle = 'rgba(0,0,0,.13)'; ctx.fillRect(x, yy, w, 2);
      ctx.fillRect(x + ((row + i) % 2 ? w * .5 : 0), yy - 22, 2, 22);
    }
    ctx.save(); ctx.translate(x, ya); ctx.rotate(Math.atan2(yb - ya, w));
    brick(ctx, 0, 0, Math.hypot(w, yb - ya) + .5, 15, biome.top);
    ctx.restore();
  }
  if (!R) return;
  for (const r of R.ramps) {
    const x = r.x - camX, y0 = 338 - hills(r.x), y1 = 338 - hills(r.x + r.w);
    poly(ctx, [[x, y0], [x + r.w, y1 - r.h], [x + r.w, y1], [x + r.w * .5, 338 - hills(r.x + r.w * .5)]], '#ff9933');
    ctx.save(); ctx.translate(x, y0); ctx.rotate(Math.atan2(y1 - r.h - y0, r.w));
    for (let k = 0; k < 4; k++) brick(ctx, k * Math.hypot(r.w, r.h) / 4, 0, Math.hypot(r.w, r.h) / 4, 8, k % 2 ? '#ffd23f' : '#ff5d7a');
    ctx.restore();
  }
}

function drawObj(o, camX) {
  const x = o.x - camX;
  if (x < -150 || x > VW + 150) return;
  ctx.save(); ctx.translate(x, o.y);
  switch (o.type) {
    case 'wall': {
      const rows = Math.round(o.h / 24);
      for (let r = 0; r < rows; r++) brick(ctx, -17, -24 * (r + 1), 34, 24, r % 2 ? shade(o.c, .25) : o.c, r === rows - 1);
      eyes(ctx, 0, -o.h + 13, 7, (o.t % 3) < .15, 3);
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, -o.h + 25, 5, 3.5, 5.9); ctx.stroke();
      break;
    }
    case 'crate': brick(ctx, -15, -30, 30, 30, '#d9a05b'); ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-11, -26); ctx.lineTo(11, -4); ctx.moveTo(11, -26); ctx.lineTo(-11, -4); ctx.stroke(); break;
    case 'cone': brick(ctx, -13, -6, 26, 6, '#ff7a1a', false); poly(ctx, [[-9, -6], [-3, -30], [3, -30], [9, -6]], '#ff9933'); ctx.fillStyle = '#fff'; ctx.fillRect(-6, -18, 12, 5); break;
    case 'traffic': { const sq = Math.max(0, o.squash || 0); o.squash = sq - .02; ctx.scale(-.82 * (1 + sq * .5), .82 * (1 - sq)); drawCar(ctx, o.car, { t: o.t, spin: o.t * 6 }); break; }
    case 'pad': rrect(ctx, -30, -9, 60, 9, 3); paint(ctx, '#3b3652'); for (let i = 0; i < 3; i++) { const p = (i * 18 + o.t * 60) % 54 - 27; poly(ctx, [[p - 6, -8], [p + 6, -4.5], [p - 6, -1]], '#6ff06a', 0); } break;
    case 'gift': {
      const b = Math.sin(o.t * 4) * 5; ctx.translate(0, b);
      brick(ctx, -17, -34, 34, 34, `hsl(${(o.t * 120) % 360 | 0},85%,66%)`);
      ctx.font = '700 20px sans-serif'; ctx.textAlign = 'center';
      ctx.fillStyle = '#fff'; ctx.fillText({ magnet: '🧲', shield: '🫧', rocket: '🚀', repair: '🔧', fever: '⭐' }[o.power], 0, -10);
      break;
    }
    case 'drone': brick(ctx, -20, -24, 40, 22, '#6b5bd2'); eyes(ctx, -3, -13, 7, false, 3.5); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-10, -18); ctx.lineTo(-2, -15); ctx.moveTo(8, -18); ctx.lineTo(0, -15); ctx.stroke(); { const w = Math.abs(Math.cos(o.t * 30)) * 18 + 3; rrect(ctx, -w, -36, w * 2, 5, 2); paint(ctx, '#ff5d7a'); } break;
    case 'part': {
      circle(ctx, 0, 0, 25, '#ffffff'); ctx.save(); ctx.translate(-22, -13); ctx.scale(.52, .52);
      if (o.part) drawPartIcon(ctx, o.part, R.car[o.part], R.car); else brick(ctx, 22, 12, 40, 26, COLORS[R.car.color][1]);
      ctx.restore();
      ctx.strokeStyle = '#ff5d7a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 28 + Math.sin(o.t * 10) * 2, 0, 7); ctx.stroke();
      break;
    }
    case 'shot': ctx.translate(0, -13); ctx.rotate(o.t * 7); brick(ctx, -13, -9, 26, 20, o.c); break;
  }
  ctx.restore();
}

function drawBoss(camX) {
  const B = R.boss; if (!B || B.y === undefined) return;
  ctx.save(); ctx.translate(B.x - camX, B.y);
  if (B.inv > 0 && (B.t * 14 | 0) % 2) ctx.globalAlpha = .45;
  if (B.gone) { ctx.rotate(B.gone * 2); ctx.globalAlpha = Math.max(0, 1 - B.gone); }
  brick(ctx, -86, -58, 172, 30, '#6b5bd2', false);
  brick(ctx, -20, -124, 108, 68, '#8473e6');
  for (let i = 0; i < 3; i++) brick(ctx, -86 + i * 2, -80 - i * 20, 62 - i * 8, 20, ['#ffd23f', '#ff5d7a', '#45b7ff'][i], i === 2);
  glass(ctx, [[-10, -112], [40, -112], [40, -84], [-10, -84]]);
  circle(ctx, 4, -98, 9, '#fff'); circle(ctx, 28, -98, 9, '#fff'); circle(ctx, 1, -97, 4, INK, 0); circle(ctx, 25, -97, 4, INK, 0);
  ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-6, -112); ctx.lineTo(14, -105); ctx.moveTo(38, -112); ctx.lineTo(18, -105); ctx.stroke();
  for (let x = 46; x < 84; x += 10) poly(ctx, [[x, -74], [x + 5, -64], [x + 10, -74]], '#fff', 1);
  for (const x of [-56, 4, 60]) drawWheel(ctx, 'canavar', x, -24, -B.t * 8);
  ctx.globalAlpha = 1;
  for (let i = 0; i < 3; i++) brick(ctx, -30 + i * 22, -148, 18, 11, i < B.hp ? '#ff5d7a' : '#b9b2cc');
  ctx.restore();
}

function drawCoin(x, y, t) {
  const w = 8 * Math.abs(Math.cos(t * 4 + x * .02)) + 2.5;
  ctx.beginPath(); ctx.ellipse(x, y, w, 10, 0, 0, 7); paint(ctx, '#ffcc22');
  ctx.beginPath(); ctx.ellipse(x, y, w * .5, 5, 0, 0, 7); paint(ctx, '#ffe77a', 1);
}

function render() {
  ctx.setTransform(SCALE * DPR, 0, 0, SCALE * DPR, 0, 0);
  if (state === 'menu' || !R) return renderMenu();
  const camX = R.x - VW * .24;
  const biome = biomeAt(R.x);
  const offY = VH * SCALE < canvas.height / DPR ? (canvas.height / DPR / SCALE - VH) : 0;
  if (offY) { ctx.fillStyle = biome.sky[0]; ctx.fillRect(0, 0, VW, offY + 2); ctx.translate(0, offY); }
  ctx.save();
  if (R.shake > .5) ctx.translate(rnd(-R.shake, R.shake) * .5, rnd(-R.shake, R.shake) * .5);
  drawBackground(camX, biome, R.t);
  drawGround(camX, biome);
  for (const c of R.coinsL) { const x = c.x - camX; if (x > -20 && x < VW + 20) drawCoin(x, c.y, R.t); }
  for (const o of R.objs) if (!o.dead) drawObj(o, camX);
  drawBoss(camX);

  if (state === 'play') {
    const cx = R.x - camX;
    if (!inGap(R.x) && R.rocket <= 0) {
      const h = clamp((groundY(R.x) - R.y) / 200, 0, 1);
      ctx.fillStyle = 'rgba(30,20,60,.22)'; ctx.beginPath(); ctx.ellipse(cx, groundY(R.x) + 1, 62 * (1 - h * .5), 6, R.ang * (1 - h), 0, 7); ctx.fill();
    }
    ctx.save();
    ctx.translate(cx, R.y - 34); ctx.rotate(R.ang);
    const k = R.feverT > 0 ? 1.35 : 1; ctx.scale(k, k);
    ctx.translate(0, 34 / k);
    if (R.inv > 0 && (R.t * 16 | 0) % 2) ctx.globalAlpha = .4;
    if (R.feverT > 0) { ctx.shadowColor = `hsl(${(R.t * 400) % 360 | 0},100%,60%)`; ctx.shadowBlur = 16; }
    drawCar(ctx, R.car, { t: R.t, spin: R.spin, hidden: R.hidden, bounce: R.bounce + (R.ground ? Math.sin(R.t * 28) * .6 : 0) });
    ctx.shadowBlur = 0;
    if (R.rocket > 0) { brick(ctx, -46, -12, 70, 14, '#f6f4ff'); poly(ctx, [[-46, -12], [-78 - Math.random() * 20, -5], [-46, 2]], '#ff9933'); }
    ctx.restore();
    if (R.shield > 0) { ctx.strokeStyle = '#bff3ff'; ctx.lineWidth = 3; ctx.fillStyle = 'rgba(140,220,255,.2)'; ctx.beginPath(); ctx.arc(cx, R.y - 42, 82 + Math.sin(R.t * 6) * 2, 0, 7); ctx.fill(); ctx.stroke(); }
    if (R.boosting) { ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 3; for (let i = 0; i < 7; i++) { const y = 40 + (i * 61) % 300, x = VW - ((R.t * 1400 + i * 233) % (VW + 100)); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 60, y); ctx.stroke(); } }
  }

  for (const p of R.bits) {
    ctx.save(); ctx.translate(p.x - camX, p.y); ctx.rotate(p.a); ctx.globalAlpha = clamp(p.life * 2, 0, 1);
    if (p.soft) { ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); }
    else { ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.fillRect(-p.w / 4, -p.h / 2 - 3, p.w / 2, 3); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h); }
    ctx.restore();
  }
  ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  for (const f of R.texts) {
    ctx.globalAlpha = clamp(f.life * 2, 0, 1); ctx.font = `700 ${f.size}px Fredoka,system-ui,sans-serif`;
    ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.strokeText(f.text, f.x - camX, f.y); ctx.fillStyle = f.color; ctx.fillText(f.text, f.x - camX, f.y);
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

function renderMenu() {
  const camX = menuT * 120, h = canvas.height / DPR / SCALE;
  const biome = BIOMES[0];
  if (h > VH) { ctx.fillStyle = biome.sky[0]; ctx.fillRect(0, 0, VW, h - VH + 2); ctx.translate(0, h - VH); }
  drawBackground(camX, biome, menuT);
  drawGround(camX, biome);
  const x = VW / 2, y = 338 - hills(camX + x);
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(hills(camX + x - 30) - hills(camX + x + 30), 60)); ctx.scale(1.15, 1.15);
  drawCar(ctx, currentCar(), { t: menuT, spin: menuT * 8, bounce: Math.sin(menuT * 20) * .8 });
  ctx.restore();
}

/* Parçacıklar oyun bittikten sonra da aksın */
function updateFx(dt) {
  for (const p of R.bits) { if (!p.soft) p.vy += 1300 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt; p.life -= dt; if (!p.soft && p.y > 345 && p.vy > 0 && !inGap(p.x)) { p.vy *= -.4; p.vx *= .7; p.y = 345; } }
  R.bits = R.bits.filter(p => p.life > 0);
  for (const f of R.texts) { f.y -= 40 * dt; f.x += R.speed * dt * (state === 'play' ? .8 : 0); f.life -= dt; }
  R.texts = R.texts.filter(f => f.life > 0);
  R.shake *= Math.pow(.002, dt);
}

function frame(now) {
  let dt = Math.min(.033, (now - last) / 1000 || .016);
  last = now; menuT += dt;
  if (R && state === 'play') {
    if (R.slowmo > 0) { R.slowmo -= dt; dt *= .35; }
    update(dt); updateFx(dt); updateHud();
  } else if (R && state === 'dying') {
    updateFx(dt); R.dieT -= dt;
    if (R.dieT <= 0) afterWreck();
  }
  render();
  requestAnimationFrame(frame);
}
