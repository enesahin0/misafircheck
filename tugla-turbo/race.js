/* Yarış: fizik, rakipler, eşyalar, kamera */
'use strict';
let race = null;
const input = { left: false, right: false, drift: false, nitro: false };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const rnd = (a, b) => a + Math.random() * (b - a);

/* Araçtan sürüş değerleri. surfaceDirt: toprak pist */
function driveValues(stats, dirtTrack) {
  const grip = dirtTrack ? .55 + stats.dirt * .5 : 1 - Math.max(0, stats.dirt - .5) * .18;
  return {
    top: (36 + stats.hiz * 2.1) * (dirtTrack ? .82 + stats.dirt * .2 : 1 - Math.max(0, stats.dirt - .5) * .14),
    acc: 13 + stats.ivme * 2.2,
    turn: (1.25 + stats.yol * .09) * grip,
    slide: clamp(1.15 - grip, 0, .6),
    boost: 1.28 + stats.nitro * .018,
    nitroGain: .75 + stats.nitro * .07,
    mass: stats.weight
  };
}

function makeRacer(name, bp, scene, extra) {
  const car = buildCar(bp), stats = carStats(bp);
  scene.add(car.root);
  return { name, bp, car, stats, s: 0, d: 0, v: 0, a: 0, total: 0, y: 0, vy: 0, air: false, drift: 0, driftT: 0, boost: 0, nitro: .35, spin: 0, shield: 0, item: null, itemT: 0, wreck: 0, inv: 0, done: false, time: 0, ...extra };
}

/* Rakip arabaları: hazır tasarımlar + bölgeye uygun rastgele parçalar */
function rivalBlueprint(theme, rand, color, trim) {
  const base = theme === 'ralli' ? 1 : theme === 'hiz' ? 2 : rand() < .5 ? 0 : 2;
  const swap = { 0: color, 12: trim, 9: color, 6: trim };
  const bp = clonePreset(base).map(e => { if (!PIECES[e[0]].wheel && swap[e[5]] !== undefined) e[5] = swap[e[5]]; return e; });
  const drivers = Object.keys(PIECES).filter(k => PIECES[k].cat === 'surucu');
  for (const e of bp) if (PIECES[e[0]].cat === 'surucu') e[0] = drivers[rand() * drivers.length | 0];
  return bp;
}

const itemNames = { roket: '🚀 Füze', tuzak: '🧱 Moloz', kalkan: '🛡️ Kalkan', takviye: '⚡ Takviye' };

function startRace(def, blueprint, onFinish) {
  const theme = THEMES[def.theme];
  const track = makeTrack(def.seed, def.radius, def.wiggle);
  const world = buildWorld(def.theme, track, def.seed);
  const rand = seeded(def.seed + 99);
  const L = track.length;
  const rivals = def.boss ? 3 : 5;
  const names = ['Saniye', 'Kurt Hasan', 'Misket', 'Pala', 'Fitil', 'Kara Leyla', 'Vida', 'Çivi'].sort(() => rand() - .5);
  const cars = [];
  for (let i = 0; i < rivals; i++) {
    const boss = def.boss && i === 0;
    cars.push(makeRacer(boss ? def.boss : names[i], rivalBlueprint(def.theme, rand, (i * 3 + 1 + def.seed) % 16, 12 + (i % 2)), world.scene,
      { skill: def.skill + (boss ? .045 : -i * .016 - .02), boss, lane: rnd(-6, 6), think: 0 }));
  }
  const player = makeRacer('Sen', blueprint, world.scene, { player: true });
  cars.push(player);
  cars.forEach((c, i) => { c.s = -6 - Math.floor(i / 2) * 7 - (i % 2) * 2; c.d = i % 2 ? 4.2 : -4.2; c.total = c.s; });
  player.s = player.total = -6 - Math.floor(rivals / 2) * 7; player.d = 3;

  /* pist üstü nesneler */
  const things = [], o = frameOut();
  const addThing = (type, s, d, mesh, extra) => {
    track.at(s, d, o);
    mesh.position.copy(o.pos); mesh.quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(-o.tan.x, -o.tan.z));
    world.scene.add(mesh);
    const t = { type, s: ((s % L) + L) % L, d, mesh, off: 0, ...extra }; things.push(t); return t;
  };
  const boxMesh = () => { const k = pieceBuilders(); k.g.brick('#7fd0ff', 0, 0, 0, 2, 4, 2, true); k.l.add(sphGeo(.45), '#ffc24a', 0, .9, 0); const g = meshGroup(k, false); g.scale.setScalar(.9); return g; };
  const nitroMesh = () => { const b = new Builder(); b.add(cylGeo(.55, .55, .22, 14), '#22d8ff', 0, 1, 0, Math.PI / 2); const g = new THREE.Group(); g.add(b.mesh(MAT.glow, false)); return g; };
  const padMesh = () => { const b = new Builder(), w = new Builder(); w.low('#1b1c26', 0, -.14, 0, 5, .5, 5, false); for (let i = 0; i < 3; i++) for (const s of [-1, 1]) b.add(boxGeo(2.2, .06, .5, .02), '#35ffb0', s * .85, .1, 1.5 - i * 1.5, 0, s * .6, 0); const g = new THREE.Group(); g.add(w.mesh(MAT.world, false), b.mesh(MAT.glow, false)); return g; };
  const rampMesh = () => { const b = new Builder(); b.add(slopeGeo(8, 1.6, 5), '#e8641a', 0, 0, 0, 0, Math.PI); for (let x = -3.5; x <= 3.5; x++) b.add(studGeo(), '#f2b705', x, 1.58, -2); const g = new THREE.Group(); g.add(b.mesh(MAT.world)); return g; };
  const pileMesh = () => { const b = new Builder(); const c = ['#c81f37', '#e9ac0c', '#0f9fc4', '#e9e1d2']; for (let i = 0; i < 8; i++) b.brick(c[i % 4], (i % 3) - 1, (i / 3 | 0) * .9, ((i * 7) % 3 - 1) * .5, 2, 2, 1, true); const g = new THREE.Group(); g.add(b.mesh(MAT.world)); return g; };
  for (let i = 1; i <= 3; i++) for (const d of [-6, -2, 2, 6]) addThing('box', L * (i / 3 - .1), d, boxMesh());
  for (let i = 0; i < 7; i++) { const s = L * ((i + .55) / 7), d = rnd(-6, 6); for (let j = 0; j < 4; j++) addThing('nitro', s + j * 3.5, d, nitroMesh()); }
  for (let i = 0; i < 3; i++) addThing('pad', L * (.18 + i * .31), rnd(-5, 5), padMesh());
  for (let i = 0; i < (theme.dirt ? 4 : 2); i++) addThing('ramp', L * (.12 + i * (theme.dirt ? .23 : .47)), rnd(-3, 3), rampMesh());
  for (let i = 0; i < 4; i++) addThing('pile', L * (.07 + i * .26), rnd(-7, 7), pileMesh());

  const camera = new THREE.PerspectiveCamera(62, stageW / stageH, .3, 1200);
  race = { def, track, world, cars, player, things, camera, L, laps: def.laps, t: -3.6, count: 4, order: cars.slice(), over: 0, onFinish, shake: 0, bits: [], shots: [], camPos: new THREE.Vector3(), camInit: false, finished: 0, rocketStart: 0, wrong: 0 };

  /* parçacıklar */
  const bitGeo = new THREE.BoxGeometry(.3, .18, .3);
  race.bitMesh = new THREE.InstancedMesh(bitGeo, new THREE.MeshBasicMaterial({ toneMapped: false }), 260);
  race.bitMesh.frustumCulled = false;
  for (let i = 0; i < 260; i++) { race.bitMesh.setColorAt(i, new THREE.Color(1, 1, 1)); }
  world.scene.add(race.bitMesh);
  return race;
}

function spray(pos, n, colors, up = 6, spread = 7, life = .9, size = 1) {
  for (let i = 0; i < n; i++) {
    if (race.bits.length >= 260) race.bits.shift();
    race.bits.push({ p: new THREE.Vector3(pos.x + rnd(-.6, .6), pos.y + rnd(0, .6), pos.z + rnd(-.6, .6)), v: new THREE.Vector3(rnd(-spread, spread), rnd(up * .3, up), rnd(-spread, spread)), c: colors[Math.random() * colors.length | 0], life: rnd(life * .5, life), size: rnd(.6, 1.2) * size });
  }
}

/* İsabet: araba parçalarına ayrılır, sonra yeniden kurulur */
function wreckCar(c) {
  if (c.inv > 0 || c.wreck > 0) return false;
  if (c.shield > 0) { c.shield = 0; c.inv = 1; if (c.player) flash('Kalkan tuttu'); return false; }
  c.wreck = 1.7; c.drift = 0; c.boost = 0;
  c.loose = buildLoose(c.bp); race.world.scene.add(c.loose.root);
  if (c.player) { race.shake = 1; Sound.sfx('crash'); flash('SÖKÜLDÜN!'); }
  return true;
}

function useItem(c) {
  if (!c.item || c.wreck > 0 || race.t < 0) return;
  const item = c.item; c.item = null;
  if (item === 'takviye') { c.boost = 2.2; if (c.player) Sound.sfx('boost'); }
  else if (item === 'kalkan') { c.shield = 8; if (c.player) Sound.sfx('pickup'); }
  else {
    const b = new Builder(), g = new THREE.Group();
    if (item === 'roket') { b.add(cylGeo(.35, .35, 1.6, 10), '#ff4a2a', 0, 0, 0, Math.PI / 2); b.add(sphGeo(.45), '#ffd04a', 0, 0, .9); g.add(b.mesh(MAT.glow, false)); }
    else { for (let i = 0; i < 6; i++) b.brick(['#c81f37', '#e9ac0c', '#e9e1d2'][i % 3], (i % 3 - 1) * .8, (i / 3 | 0) * .7, (i % 2) * .4, 1, 2, 2, true); g.add(b.mesh(MAT.world)); }
    race.world.scene.add(g);
    race.shots.push({ type: item, owner: c, mesh: g, s: c.total + (item === 'roket' ? 4 : -5), d: c.d, life: item === 'roket' ? 5 : 30, v: c.v + 38 });
    if (c.player) Sound.sfx('shot');
  }
}

const _o = frameOut();
function updateRacer(c, dt) {
  const R = race, L = R.L, tr = R.track;
  c.inv = Math.max(0, c.inv - dt); c.shield = Math.max(0, c.shield - dt); c.boost = Math.max(0, c.boost - dt);
  const dv = c.dv || (c.dv = driveValues(c.stats, R.world.th.dirt));
  if (c.wreck > 0) {
    c.wreck -= dt; c.v *= Math.pow(.25, dt); c.a *= Math.pow(.02, dt);
    if (c.wreck <= 0) { R.world.scene.remove(c.loose.root); c.loose = null; c.inv = 2; c.d = clamp(c.d, -7, 7); }
  }
  const stopped = c.wreck > 0;
  let steer = 0, wantDrift = false, nitroOn = false, top = dv.top, gas = R.t >= 0 && !c.done;

  if (c.player && !c.done) {
    steer = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    wantDrift = input.drift;
    nitroOn = input.nitro && c.nitro > 0 && gas && !stopped;
    if (nitroOn) c.nitro = Math.max(0, c.nitro - dt * .34);
  } else {
    /* rakip zekâsı: şerit seç, virajı hesapla, oyuncuya göre tempo ayarla */
    c.think -= dt;
    if (c.think <= 0) { c.think = rnd(.8, 2.2); c.lane = clamp(rnd(-7, 7) - tr.at(c.s + 25, 0, _o).k * 160, -7.5, 7.5); }
    let lane = c.lane;
    for (const t of R.things) if ((t.type === 'pile') && !t.off) { const ahead = ((t.s - c.s) % L + L) % L; if (ahead < 24 && Math.abs(t.d - lane) < 3.5) lane = t.d > 0 ? t.d - 5 : t.d + 5; }
    steer = clamp((lane - c.d) * .16 - c.a * 1.6, -1, 1);
    const gap = (R.player.total - c.total);
    const rubber = clamp(gap * .0016, -.06, c.boss ? .2 : .16);
    top *= c.skill + rubber;
    if (c.done) top *= .6;
    gas = R.t >= 0;
    if (c.item) { c.itemT -= dt; if (c.itemT <= 0) useItem(c); }
    if (c.boss && Math.random() < dt * .08) c.boost = 1.2;
  }
  if (stopped) { gas = false; steer = 0; }

  /* drift */
  if (wantDrift && steer && !c.drift && c.v > 16 && !c.air && !stopped) { c.drift = steer; c.driftT = 0; }
  if (c.drift) {
    if (!wantDrift || c.v < 12 || stopped) {
      if (c.driftT > 1.7) { c.boost = Math.max(c.boost, 1.7); if (c.player) { flash('MÜKEMMEL DRİFT'); Sound.sfx('boost'); } }
      else if (c.driftT > .7) { c.boost = Math.max(c.boost, .8); if (c.player) Sound.sfx('boost'); }
      c.drift = 0; c.driftT = 0;
    } else {
      c.driftT += dt * (steer === c.drift ? 1.25 : .8);
      c.nitro = Math.min(1, c.nitro + dt * .12 * dv.nitroGain);
    }
  }

  const boosting = (nitroOn || c.boost > 0) && !stopped;
  c.boosting = boosting;
  if (boosting) top *= dv.boost;
  const off = Math.abs(c.d) > ROAD_HALF + .3;
  if (off && !c.air) top *= .6;
  if (c.drift) top *= .97;
  const target = gas ? top : 0;
  if (c.v < target) c.v = Math.min(target, c.v + dv.acc * (boosting ? 2.6 : 1) * dt * (1 - .45 * c.v / (target + 1)));
  else c.v = Math.max(target, c.v - (c.done || R.t < 0 ? 20 : 14) * dt);

  /* yön: yol döndükçe araba dışa kayar; yardım bunun çoğunu karşılar */
  tr.at(c.s, 0, _o);
  const k = _o.k;
  if (!stopped) {
    const power = dv.turn * (c.drift ? 1.55 : 1) * clamp(c.v / 14, 0, 1) * (c.air ? .35 : 1);
    let st = steer;
    if (c.drift) st = c.drift * .55 + steer * .5;
    c.a += st * power * dt;
    if (!steer && !c.drift) c.a *= Math.pow(.015 + dv.slide * .2, dt);
    else c.a *= Math.pow(.3, dt);
    c.a = clamp(c.a, -.62, .62);
  }
  const assist = c.player ? (c.drift && Math.sign(k) === c.drift ? .93 : .78) - dv.slide * .2 : 1;
  c.a -= k * c.v * dt * (1 - assist);
  c.d += Math.sin(c.a) * c.v * dt - k * c.v * c.v * dt * dt * 0;
  if (c.player) c.d -= k * c.v * dt * (c.drift ? 1.2 : 2.6 + dv.slide * 3);
  const wall = ROAD_HALF + 2.2;
  if (Math.abs(c.d) > wall) {
    c.d = Math.sign(c.d) * wall; c.a = -Math.sign(c.d) * .08;
    if (c.v > 20) { c.v *= 1 - dt * 2.5; if (c.player) { R.shake = Math.max(R.shake, .25); tr.at(c.s, c.d, _o); spray(_o.pos, 2, ['#ffd04a', '#ff8a2a'], 4, 3, .4, .6); } }
  }
  const adv = c.v * Math.cos(c.a) * dt / clamp(1 - c.d * k, .7, 1.3);
  c.s = ((c.s + adv) % L + L) % L;
  c.total += adv;

  /* zıplama */
  if (c.air) {
    c.vy -= 24 * dt; c.y += c.vy * dt;
    if (c.player && input.drift && c.trick === 0) { c.trick = 1; flash('HAVA NUMARASI'); Sound.sfx('pickup'); }
    if (c.trick > 0) c.trick += dt;
    if (c.y <= 0) {
      c.y = 0; c.vy = 0; c.air = false;
      if (c.trick) { c.boost = Math.max(c.boost, 1.3); c.nitro = Math.min(1, c.nitro + .25); }
      if (c.player) { R.shake = .35; Sound.sfx('land'); }
      tr.at(c.s, c.d, _o); spray(_o.pos, 10, ['#888', '#bbb'], 3, 6, .5);
    }
  }

  if (!c.done && c.total >= R.laps * L) {
    c.done = true; c.time = R.t; c.place = ++R.finished;
    if (c.player) { R.over = 2.6; Sound.sfx('finish'); flash(c.place === 1 ? 'KAZANDIN!' : `${c.place}. oldun`); }
  }
  if (c.player && !c.done) {
    const lap = Math.floor(c.total / L) + 1;
    if (lap > (c.lap || 1)) { c.lap = lap; if (lap <= R.laps) { flash(lap === R.laps ? 'SON TUR' : `TUR ${lap}`); Sound.sfx('lap'); } }
  }
}

function touchThings(c) {
  const R = race, L = R.L;
  if (c.wreck > 0) return;
  for (const t of R.things) {
    if (t.off > 0) continue;
    let ds = ((t.s - c.s) % L + L) % L; if (ds > L / 2) ds -= L;
    if (Math.abs(ds) > 2.8 || Math.abs(t.d - c.d) > (t.type === 'ramp' ? 4.6 : t.type === 'pad' ? 3.4 : 2.4) || (c.y > 2 && t.type !== 'nitro')) continue;
    if (t.type === 'box') {
      t.off = 5;
      if (!c.item) {
        const place = R.order.indexOf(c);
        const pool = place === 0 ? ['tuzak', 'kalkan', 'tuzak', 'takviye'] : ['roket', 'takviye', 'roket', 'kalkan', 'tuzak'];
        c.item = pool[Math.random() * pool.length | 0]; c.itemT = rnd(1, 4);
        if (c.player) Sound.sfx('pickup');
      }
      spray(t.mesh.position, 8, ['#7fd0ff', '#ffc24a'], 7, 6, .7);
    } else if (t.type === 'nitro') {
      t.off = 6; c.nitro = Math.min(1, c.nitro + .07 * c.dv.nitroGain); if (c.player) Sound.sfx('coin');
    } else if (t.type === 'pad') {
      if (c.boost < .9) { c.boost = 1.1; if (c.player) Sound.sfx('boost'); }
    } else if (t.type === 'ramp') {
      if (!c.air && c.v > 14) { c.air = true; c.vy = 7 + c.v * .08; c.trick = 0; c.drift = 0; if (c.player) Sound.sfx('jump'); }
    } else if (t.type === 'pile') {
      t.off = 12; spray(t.mesh.position, 22, ['#c81f37', '#e9ac0c', '#0f9fc4', '#e9e1d2'], 11, 9, 1.2, 1.6);
      if (c.stats.ram || c.boosting) { c.nitro = Math.min(1, c.nitro + .12); if (c.player) { Sound.sfx('smash'); R.shake = .3; } }
      else { c.v *= .62; if (c.player) { Sound.sfx('smash'); R.shake = .6; } }
    }
  }
}

function collide(dt) {
  const R = race, cars = R.cars, L = R.L;
  for (let i = 0; i < cars.length; i++) for (let j = i + 1; j < cars.length; j++) {
    const a = cars[i], b = cars[j];
    if (a.wreck > 0 || b.wreck > 0 || a.done || b.done) continue;
    let ds = ((b.s - a.s) % L + L) % L; if (ds > L / 2) ds -= L;
    const dd = b.d - a.d;
    if (Math.abs(ds) < 5 && Math.abs(dd) < 3.2) {
      const push = (3.2 - Math.abs(dd)) * (Math.sign(dd) || 1);
      const wa = b.stats.weight / (a.stats.weight + b.stats.weight);
      a.d -= push * wa * Math.min(1, dt * 12); b.d += push * (1 - wa) * Math.min(1, dt * 12);
      const back = ds > 0 ? a : b, front = ds > 0 ? b : a;
      if (back.v > front.v && Math.abs(dd) < 2.4) { const m = (back.v - front.v) * .5; back.v -= m; front.v += m * .6; if (back.player || front.player) { R.shake = Math.max(R.shake, .2); Sound.sfx('bump'); } }
    } else if (a.player || b.player) {
      /* hava koridoru: öndekinin arkasında nitro dolar */
      const behind = a.player ? ds : -ds;
      if (behind > 5 && behind < 22 && Math.abs(dd) < 2.6 && R.player.v > 20) { R.player.nitro = Math.min(1, R.player.nitro + dt * .09); R.draft = .2; }
    }
  }
}

function updateShots(dt) {
  const R = race, L = R.L;
  for (const q of R.shots) {
    q.life -= dt;
    if (q.type === 'roket') {
      q.s += q.v * dt;
      let best = null, bd = 80;
      for (const c of R.cars) if (c !== q.owner && !c.done) { const g = c.total - q.s; if (g > -2 && g < bd) { bd = g; best = c; } }
      if (best) q.d += clamp(best.d - q.d, -14 * dt, 14 * dt);
    }
    R.track.at(q.s, q.d, _o);
    q.mesh.position.copy(_o.pos); q.mesh.position.y = q.type === 'roket' ? 1.1 : 0;
    q.mesh.rotation.y = Math.atan2(-_o.tan.x, -_o.tan.z);
    if (q.type === 'roket') spray(q.mesh.position, 1, ['#ffd04a', '#ff5a2a', '#999'], 1, 1, .35, .8);
    for (const c of R.cars) {
      if (c === q.owner && (q.type === 'roket' || q.life > 28)) continue;
      let ds = ((c.total - q.s) % L + L) % L; if (ds > L / 2) ds -= L;
      if (Math.abs(ds) < 3 && Math.abs(c.d - q.d) < 2.8 && c.y < 2 && c.wreck <= 0 && c.inv <= 0) {
        q.life = 0; spray(q.mesh.position, 26, ['#ff5a2a', '#ffd04a', '#fff'], 10, 10, .9, 1.3);
        if (wreckCar(c) && q.owner.player) flash(`${c.name} söküldü!`);
        break;
      }
    }
    if (q.life <= 0) R.world.scene.remove(q.mesh);
  }
  R.shots = R.shots.filter(q => q.life > 0);
}

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _col = new THREE.Color();
function updateRace(dt) {
  const R = race;
  const before = Math.ceil(R.t);
  R.t += dt;
  if (R.t < 0) {
    if (Math.ceil(R.t) !== before && Math.ceil(-R.t) <= 3) { flash(String(Math.ceil(-R.t))); Sound.sfx('count'); }
    if (input.nitro && !R.rocketStart) R.rocketStart = R.t;           // zamanlı çıkış
  } else if (before <= 0 && R.t - dt < 0) {
    flash('BAS!'); Sound.sfx('go');
    if (R.rocketStart > -.8 && R.rocketStart < 0) { R.player.boost = 1.6; flash('ROKET ÇIKIŞ!'); }
  }
  R.draft = Math.max(0, (R.draft || 0) - dt);
  for (const c of R.cars) updateRacer(c, dt);
  for (const c of R.cars) touchThings(c);
  collide(dt);
  updateShots(dt);
  R.order.sort((a, b) => (a.done && b.done) ? a.place - b.place : a.done ? -1 : b.done ? 1 : b.total - a.total);
  for (const t of R.things) {
    if (t.off > 0) { t.off -= dt; t.mesh.visible = t.off <= 0; }
    if (t.type === 'box') t.mesh.rotation.y += dt * 1.6;
    if (t.type === 'nitro') t.mesh.rotation.y += dt * 3;
  }
  for (const c of R.cars) poseCar(c, dt);
  updateBits(dt);
  updateCamera(dt);
  if (R.over > 0) { R.over -= dt; if (R.over <= 0) finishRace(); }
}

function poseCar(c, dt) {
  const R = race, car = c.car;
  R.track.at(c.s, c.d, _o);
  const yaw = Math.atan2(-_o.tan.x, -_o.tan.z) - c.a - c.drift * .34;
  car.root.position.set(_o.pos.x, c.y, _o.pos.z);
  car.root.rotation.set(c.air ? clamp(c.vy * .025, -.25, .25) : 0, yaw + (c.trick > 0 && c.air ? Math.min(1, (c.trick - 1) * 2.2) * Math.PI * 2 : 0), c.drift * .05 + (c.air ? 0 : Math.sin(R.t * 30 + c.s) * .004 * (R.world.th.dirt ? 3 : 1)), 'YXZ');
  car.root.visible = c.wreck <= 0 && !(c.inv > 0 && (R.t * 14 | 0) % 2);
  for (const w of car.wheels) { w.spin.rotation.x -= c.v * dt / (w.r * CAR_SCALE); if (w.front) w.pivot.rotation.y = -clamp(c.a * .9, -.4, .4) + c.drift * .2; }
  car.fire.visible = !!c.boosting;
  if (c.boosting) car.fire.scale.z = rnd(.8, 1.25);
  if (c.loose) { c.loose.root.position.copy(car.root.position); c.loose.root.rotation.y = yaw; poseLoose(c.loose, clamp(1 - c.wreck / 1.7, 0, 1)); }
  if (c.shield > 0 && !c.bubble) { c.bubble = new THREE.Mesh(new THREE.SphereGeometry(3.6, 20, 14), new THREE.MeshBasicMaterial({ color: 0x59c8ff, transparent: true, opacity: .2, blending: THREE.AdditiveBlending, depthWrite: false })); R.world.scene.add(c.bubble); }
  if (c.bubble) { c.bubble.visible = c.shield > 0; c.bubble.position.set(_o.pos.x, c.y + 1.2, _o.pos.z); }
  const near = c.player || Math.abs(c.total - R.player.total) < 60;
  if (near && c.v > 14 && !c.air && c.wreck <= 0) {
    const off = Math.abs(c.d) > ROAD_HALF + .3;
    const dust = R.world.th.dirt ? ['#5a3f28', '#6e5034', '#3f2d1e'] : off ? ['#3a5340', '#6b6b6b'] : R.world.th.rain > .4 ? ['#8fa6b8', '#5d7388'] : null;
    const smoke = c.drift ? (c.driftT > 1.7 ? ['#ff8a2a', '#ffd04a'] : c.driftT > .7 ? ['#2ad8ff', '#bff3ff'] : ['#c9c9d4']) : dust;
    if (smoke && Math.random() < (c.drift ? .9 : .5)) {
      _v.copy(_o.pos).addScaledVector(_o.tan, -2.2).addScaledVector(_o.right, rnd(-1.4, 1.4)); _v.y = .1;
      spray(_v, 1, smoke, R.world.th.dirt ? 5 : 2.5, 1.6, .5, c.drift ? .8 : .55);
    }
  }
}

function updateBits(dt) {
  const R = race, mesh = R.bitMesh;
  let n = 0;
  for (const b of R.bits) {
    b.life -= dt; b.v.y -= 20 * dt; b.p.addScaledVector(b.v, dt);
    if (b.p.y < .08) { b.p.y = .08; b.v.y *= -.35; b.v.x *= .8; b.v.z *= .8; }
    if (b.life <= 0) continue;
    _e.set(b.life * 7, b.life * 5, 0); _q.setFromEuler(_e);
    const s = b.size * Math.min(1, b.life * 3);
    _m.compose(b.p, _q, _v.set(s, s, s)); mesh.setMatrixAt(n, _m); mesh.setColorAt(n, _col.set(b.c).convertSRGBToLinear()); n++;
  }
  R.bits = R.bits.filter(b => b.life > 0);
  mesh.count = n; mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
}

function updateCamera(dt) {
  const R = race, p = R.player, cam = R.camera;
  R.track.at(p.s, p.d * .93, _o);
  const intro = clamp(-R.t / 3.6, 0, 1);
  const back = 9.4 + p.v * .018 + intro * 6;
  const yaw = p.a * .45 + p.drift * .1 + intro * 1.9;
  const fx = _o.tan.x * Math.cos(yaw) - _o.tan.z * Math.sin(yaw), fz = _o.tan.z * Math.cos(yaw) + _o.tan.x * Math.sin(yaw);
  _v.set(_o.pos.x - fx * back, 4.5 + p.y * .6 - intro * 1.2, _o.pos.z - fz * back);
  if (!R.camInit) { R.camPos.copy(_v); R.camInit = true; }
  R.camPos.lerp(_v, Math.min(1, dt * 14));
  cam.position.copy(R.camPos);
  R.shake *= Math.pow(.02, dt);
  cam.position.x += rnd(-1, 1) * R.shake * .5; cam.position.y += rnd(-1, 1) * R.shake * .5;
  cam.lookAt(_o.pos.x + fx * 9 * (1 - intro), 2.5 + p.y * .7, _o.pos.z + fz * 9 * (1 - intro));
  const fov = 62 + (p.boosting ? 14 : 0) + Math.max(0, p.v - 40) * .2;
  cam.fov += (fov - cam.fov) * Math.min(1, dt * 5); cam.aspect = stageW / stageH; cam.updateProjectionMatrix();
  const sun = R.world.sun;
  sun.target.position.set(_o.pos.x + fx * 14, 0, _o.pos.z + fz * 14);
  sun.position.set(sun.target.position.x - 30, 44, sun.target.position.z + 18);
  if (R.world.water) waveWater(R.world.water, R.t, cam);
}

function finishRace() {
  const R = race;
  const place = R.player.place || R.order.indexOf(R.player) + 1;
  Sound.engine(0, false);
  R.onFinish(place, R.player.time);
}
function disposeRace() {
  if (!race) return;
  race.world.scene.traverse(o => { if (o.geometry && !Object.values(GEO).includes(o.geometry)) o.geometry.dispose(); });
  if (race.world.scene.background && race.world.scene.background.dispose) race.world.scene.background.dispose();
  race = null;
}
