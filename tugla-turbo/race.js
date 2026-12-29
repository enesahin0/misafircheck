/* Yarış: araç fiziği (lastik tutuşu, ağırlık, yokuş, süspansiyon), rakipler, kamera */
'use strict';
let race = null;
const input = { left: false, right: false, gas: false, brake: false, hand: false };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const G = 9.81, AXLE = 1.35, STEP = 1 / 120;

function tuning(car) {
  const s = carStats(car);
  return {
    vmax: 32 + s.hiz * 2.1,                        // m/s (≈ 130–190 km/s)
    accel: 4.2 + s.ivme * .42,
    grip: 1.05 + s.yol * .045,
    dirt: s.dirt, mass: 1 + (s.weight - 1100) / 2500
  };
}

function makeRacer(name, car, scene, extra) {
  const model = buildCar(car);
  scene.add(model.root);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4, 5.6), new THREE.MeshBasicMaterial({ map: blobTexture(), transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
  shadow.rotation.x = -Math.PI / 2; model.root.add(shadow); shadow.position.y = .05;
  return { name, model, t: tuning(car), x: 0, y: 0, z: 0, h: 0, u: 0, v: 0, w: 0, vy: 0, air: false, steer: 0, idx: 0, s: 0, d: 0, total: 0, pitch: 0, roll: 0, ax: 0, ay: 0, slip: 0, stuck: 0, done: false, time: 0, ...extra };
}

let blob = null;
function blobTexture() {
  return blob || (blob = canvasTex(64, 96, (g, w, h) => {
    g.translate(w / 2, h / 2); g.scale(1, h / w);
    const r = g.createRadialGradient(0, 0, 4, 0, 0, w / 2); r.addColorStop(0, 'rgba(0,0,0,.72)'); r.addColorStop(.6, 'rgba(0,0,0,.45)'); r.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = r; g.fillRect(-w / 2, -w / 2, w, w);
  }, false));
}

/* Rakipler: farklı hazır gövde ve renkler */
function rivalCar(theme, rand, n) {
  const c = clonePreset(theme === 'orman' || theme === 'gecit' ? 1 : [0, 2, 0][n % 3]);
  c.paint = [6, 2, 9, 11, 14, 1, 7][(n + (rand() * 7 | 0)) % 7]; c.trim = 12;
  c.front = ['f_klasik', 'f_spor', 'f_arazi'][rand() * 3 | 0]; c.rear = ['r_klasik', 'r_kasa', 'r_fast'][rand() * 3 | 0];
  c.driver = DRIVERS[rand() * DRIVERS.length | 0]; c.extras = [];
  if (theme === 'orman') c.wheels = 'w_ralli';
  return c;
}

function startRace(def, playerCar, onFinish, region) {
  const track = makeTrack(region.data, def.reverse);
  const world = buildWorld(region, track);
  const rand = seeded(def.seed + 99);
  const names = ['Ewan', 'Isla', 'Callum', 'Morag', 'Fraser', 'Skye', 'Rory'].sort(() => rand() - .5);
  const rivals = 3, cars = [];
  for (let i = 0; i < rivals; i++) cars.push(makeRacer(names[i], rivalCar(def.theme, rand, i), world.scene, { skill: def.skill - i * .025, lane: [-2.2, 2.2, -.8][i], home: [-2.2, 2.2, -.8][i] }));
  const player = makeRacer('Sen', playerCar, world.scene, { player: true, skill: .8, lane: 0, home: 0 });
  cars.push(player);
  cars.forEach((c, i) => {
    const s = -8 - Math.floor(i / 2) * 7 - (i % 2) * 2.5, d = i % 2 ? 2.8 : -2.8, p = track.at(s, d);
    c.x = p.x; c.z = p.z; c.y = p.y; c.h = Math.atan2(p.tx, p.tz); c.idx = Math.round((((s % track.length) + track.length) % track.length) / track.ds) % track.N;
    c.total = c.s = s; c.d = d;
  });
  const camera = new THREE.PerspectiveCamera(56, stageW / stageH, .5, 16000);
  race = { def, track, world, cars, player, camera, laps: def.laps, t: -3.6, acc: 0, finished: 0, over: 0, onFinish, order: cars.slice(), camInit: false, camH: 0, wrong: 0, parts: [] };

  /* toz / su serpintisi */
  const dustTex = canvasTex(64, 64, g => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }, false);
  for (let i = 0; i < 90; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: dustTex, transparent: true, depthWrite: false, opacity: 0 }));
    sp.visible = false; world.scene.add(sp); race.parts.push({ sp, life: 0, vx: 0, vy: 0, vz: 0, a: 0 });
  }
  race.partNext = 0;
  for (const c of cars) poseCar(c, 0);
  return race;
}

function puff(x, y, z, color, size, alpha) {
  const p = race.parts[race.partNext = (race.partNext + 1) % race.parts.length];
  p.sp.position.set(x, y, z); p.sp.material.color.set(color).convertSRGBToLinear(); p.sp.scale.setScalar(size);
  p.life = 1; p.a = alpha; p.vx = (Math.random() - .5) * 1.5; p.vy = .6 + Math.random(); p.vz = (Math.random() - .5) * 1.5; p.sp.visible = true;
}

/* rakip sürücüsü: ileriye bak, viraja göre fren */
function driveAI(c) {
  const R = race, tr = R.track;
  const look = 8 + c.u * .42, p = tr.at(c.s + look, c.lane * clamp(1 - Math.abs(tr.at(c.s + look).k) * 60, .2, 1));
  const want = Math.atan2(p.x - c.x, p.z - c.z), err = Math.atan2(Math.sin(want - c.h), Math.cos(want - c.h));
  const steer = clamp(-err * 4 - (c.d - c.lane) * .03, -1, 1);
  const surf = R.world.th.dirt ? .62 + c.t.dirt * .28 : R.world.th.rain > .3 ? .93 : 1;
  const gap = R.player.total - c.total, pace = c.skill * (1 + clamp(gap * .0009, -.09, .05));
  let vt = c.t.vmax * pace;
  for (let ahead = 6; ahead < 100; ahead += 9) {
    const k = Math.abs(tr.at(c.s + ahead).k);
    if (k > .002) { const corner = Math.sqrt(c.t.grip * surf * G * .82 / k) * pace; vt = Math.min(vt, Math.sqrt(corner * corner + 2 * 7.5 * ahead)); }
  }
  c.lane += (c.home - c.lane) * .004;
  /* önünde araba varsa yanından geç */
  for (const o of R.cars) if (o !== c) { const ds = o.total - c.total; if (ds > 0 && ds < 12 && Math.abs(o.d - c.d) < 2.4) c.lane = clamp(o.d + (o.d > 0 ? -3.4 : 3.4), -3.5, 3.5); }
  return { steer, gas: c.u < vt, brake: c.u > vt + 1.2, hand: false };
}

function physics(c, dt) {
  const R = race, W = R.world, go = R.t >= 0;
  let ctl;
  if (c.player && !c.done) ctl = { steer: (input.right ? 1 : 0) - (input.left ? 1 : 0), gas: input.gas, brake: input.brake, hand: input.hand };
  else ctl = driveAI(c);
  if (!go) ctl = { steer: ctl.steer, gas: false, brake: false, hand: true };
  if (c.done) { ctl.gas = c.u < 14; ctl.brake = c.u > 17; }

  /* direksiyon yumuşak döner; hız arttıkça açı daralır */
  const rate = ctl.steer && Math.sign(ctl.steer) === Math.sign(c.steer || ctl.steer) ? 3.2 : 6;
  c.steer += clamp(ctl.steer - c.steer, -rate * dt, rate * dt);

  const surf = surfaceAt(W, R.track, c.x, c.z, c.idx);
  const prevS = c.s; c.idx = surf.i; c.d = surf.d; c.s = surf.s;
  let ds = surf.s - prevS; const L = R.track.length;
  if (ds > L / 2) ds -= L; else if (ds < -L / 2) ds += L;
  c.total += ds;

  const offRoad = Math.abs(c.d) > ROAD_HALF + .8;
  let mu = c.t.grip * (W.th.dirt ? .62 + c.t.dirt * .28 : W.th.rain > .3 ? .93 : 1);
  if (offRoad) mu *= .6 + c.t.dirt * .25;

  const fx = Math.sin(c.h), fz = Math.cos(c.h), rx = -fz, rz = fx;
  const hF = surfaceAt(W, R.track, c.x + fx * AXLE, c.z + fz * AXLE, c.idx).h, hB = surfaceAt(W, R.track, c.x - fx * AXLE, c.z - fz * AXLE, c.idx).h;
  const hR = surfaceAt(W, R.track, c.x + rx, c.z + rz, c.idx).h, hL = surfaceAt(W, R.track, c.x - rx, c.z - rz, c.idx).h;
  const gradF = clamp((hF - hB) / (2 * AXLE), -.5, .5), gradR = clamp((hR - hL) / 2, -.4, .4);

  let du = 0, dv = 0, dw = 0;
  const uAbs = Math.abs(c.u);
  const dmax = Math.min(.55, Math.atan(2 * AXLE * mu * G * 1.05 / Math.max(1, c.u * c.u)) + .025);
  const delta = c.steer * dmax;
  if (!c.air) {
    /* bisiklet modeli: ön ve arka lastikte kayma açısı → yanal kuvvet (doyuma ulaşır) */
    const base = Math.max(3.5, uAbs);
    const af = Math.atan2(c.v + AXLE * c.w, base) - delta * Math.sign(c.u || 1) * Math.min(1, uAbs / 3.5);
    const ar = Math.atan2(c.v - AXLE * c.w, base);
    const load = clamp(c.ax / G * .18, -.14, .14);       // ağırlık aktarımı
    const muR = mu * 1.08 * (ctl.hand && go ? .46 : 1) * (1 + load), muF = mu * (1 - load);
    const Ff = -muF * G * .5 * Math.tanh(af * 7), Fr = -muR * G * .5 * Math.tanh(ar * 7.5);
    du += -Ff * Math.sin(delta) * .4;
    dv += Ff * Math.cos(delta) + Fr;
    dw += (AXLE * Ff * Math.cos(delta) - AXLE * Fr) / 1.9;
    /* motor, fren, direnç */
    const roll = offRoad ? 1.6 + c.u * c.u * .004 : .25;
    const drag = (c.t.accel * 13 / c.t.vmax - .25) / (c.t.vmax * c.t.vmax);
    if (ctl.gas) du += Math.min(c.t.accel, c.t.accel * 13 / Math.max(1, c.u)) * (offRoad ? .65 + c.t.dirt * .3 : 1);
    if (ctl.brake) { if (c.u > .8) du -= 11 * Math.min(1, mu); else if (c.u > -7) du -= 3.5; }
    if (ctl.hand && go && c.u > 1) du -= 2.2;
    du -= Math.sign(c.u) * (drag * c.u * c.u + (uAbs > .3 ? roll : 0));
    du -= G * gradF;                                     // yokuş
    dv -= G * gradR * .35;
    /* sürüş yardımı: el freni çekili değilken arabayı toplar */
    if (!ctl.hand && uAbs > 4) {
      const wk = clamp(c.u * Math.tan(delta) / (2 * AXLE), -mu * G / uAbs, mu * G / uAbs);
      dw += (wk - c.w) * 3.2;
    }
  }
  c.ax += (du - c.ax) * Math.min(1, dt * 8); c.ay += (dv + c.u * c.w - c.ay) * Math.min(1, dt * 8);
  const nu = c.u + (du + c.v * c.w) * dt, nv = c.v + (dv - c.u * c.w) * dt;
  c.u = nu; c.v = nv; c.w += dw * dt;
  if (!c.air && uAbs < 3.5) {                            // düşük hızda kinematik
    const k = 1 - uAbs / 3.5;
    c.v *= 1 - k * Math.min(1, dt * 12);
    c.w += (c.u * Math.tan(delta) / (2 * AXLE) - c.w) * k * Math.min(1, dt * 14);
  }
  if (!ctl.gas && !ctl.brake && uAbs < .5 && Math.abs(gradF) < .03) c.u = 0;
  if (!go) { c.u = c.v = c.w = 0; }
  c.slip = !c.air && uAbs > 6 ? Math.abs(Math.atan2(c.v, uAbs)) : 0;

  c.h -= c.w * dt;
  const nfx = Math.sin(c.h), nfz = Math.cos(c.h);
  c.x += (nfx * c.u - nfz * c.v) * dt;
  c.z += (nfz * c.u + nfx * c.v) * dt;

  /* dikey: süspansiyon yeri izler, tepede havalanır */
  const ground = surfaceAt(W, R.track, c.x, c.z, c.idx);
  c.vy -= G * dt;
  let ny = c.y + c.vy * dt;
  if (ny <= ground.h) {
    const rise = (ground.h - c.y) / dt;
    if (c.air && c.vy < -3) c.bump = Math.min(.35, -c.vy * .03);
    ny = ground.h; c.vy = clamp(rise, -12, 9); c.air = false;
  } else if (ny - ground.h < .12 && !c.air) { ny = ground.h; }
  else c.air = ny - ground.h > .18;
  c.y = ny;

  /* sınır duvarı */
  if (Math.abs(ground.d) > WALL) {
    const q = R.track.S[ground.i], side = Math.sign(ground.d), over = Math.abs(ground.d) - WALL;
    c.x -= q.rx * side * over; c.z -= q.rz * side * over;
    let vx = nfx * c.u - nfz * c.v, vz = nfz * c.u + nfx * c.v;
    const out = (vx * q.rx + vz * q.rz) * side;
    if (out > 0) {
      vx -= q.rx * side * out * 1.25; vz -= q.rz * side * out * 1.25; vx *= .96; vz *= .96;
      c.u = vx * nfx + vz * nfz; c.v = -vx * nfz + vz * nfx;
      if (out > 4) { c.w *= .3; if (c.player) { c.hit = .4; Sound.sfx('bump'); } }
    }
  }
  /* sıkışırsa yola geri al */
  c.stuck = go && !c.done && Math.abs(c.u) < 1.5 && (ctl.gas || !c.player) ? c.stuck + dt : 0;
  if (c.stuck > 3) resetCar(c);

  c.pitchT = Math.atan(gradF) + clamp(c.ax * .006, -.05, .05);
  c.rollT = Math.atan(gradR) + clamp(c.ay * .007, -.07, .07);
  c.delta = delta; c.braking = ctl.brake && c.u > .5;

  if (!c.done && c.total >= R.laps * L) {
    c.done = true; c.time = R.t; c.place = ++R.finished;
    if (c.player) { R.over = 2.6; Sound.sfx('finish'); flash(c.place === 1 ? 'BİRİNCİ!' : `${c.place}. oldun`); }
  }
  if (c.player && !c.done) {
    const lap = Math.floor(c.total / L) + 1;
    if (lap > (c.lap || 1)) { c.lap = lap; flash(lap === R.laps ? 'SON TUR' : `TUR ${lap}`); Sound.sfx('lap'); }
  }
}

function resetCar(c) {
  const p = race.track.at(c.s, clamp(c.d, -3, 3));
  c.x = p.x; c.z = p.z; c.y = p.y + .3; c.h = Math.atan2(p.tx, p.tz); c.u = 3; c.v = c.w = c.vy = 0; c.stuck = 0;
}

/* araba-araba teması: iki daire, yumuşak itme */
function collide() {
  const cars = race.cars;
  for (let i = 0; i < cars.length; i++) for (let j = i + 1; j < cars.length; j++) {
    const a = cars[i], b = cars[j];
    if ((a.x - b.x) ** 2 + (a.z - b.z) ** 2 > 36 || Math.abs(a.y - b.y) > 2) continue;
    for (const ka of [-1.1, 1.1]) for (const kb of [-1.1, 1.1]) {
      const dx = b.x + Math.sin(b.h) * kb - a.x - Math.sin(a.h) * ka, dz = b.z + Math.cos(b.h) * kb - a.z - Math.cos(a.h) * ka;
      const d = Math.hypot(dx, dz);
      if (d >= 2.1 || d < .01) continue;
      const nx = dx / d, nz = dz / d, wa = b.t.mass / (a.t.mass + b.t.mass), push = (2.1 - d) * .5;
      a.x -= nx * push * wa; a.z -= nz * push * wa; b.x += nx * push * (1 - wa); b.z += nz * push * (1 - wa);
      const vel = c => [Math.sin(c.h) * c.u - Math.cos(c.h) * c.v, Math.cos(c.h) * c.u + Math.sin(c.h) * c.v];
      const set = (c, x, z) => { c.u = x * Math.sin(c.h) + z * Math.cos(c.h); c.v = -x * Math.cos(c.h) + z * Math.sin(c.h); };
      const va = vel(a), vb = vel(b), rel = (va[0] - vb[0]) * nx + (va[1] - vb[1]) * nz;
      if (rel > 0) {
        const imp = rel * .6;
        set(a, va[0] - nx * imp * wa, va[1] - nz * imp * wa); set(b, vb[0] + nx * imp * (1 - wa), vb[1] + nz * imp * (1 - wa));
        if (rel > 2.5 && (a.player || b.player)) Sound.sfx('bump');
      }
    }
  }
}

function poseCar(c, dt) {
  const m = c.model, k = dt ? Math.min(1, dt * 10) : 1;
  c.pitch += ((c.pitchT || 0) - c.pitch) * k; c.roll += ((c.rollT || 0) - c.roll) * k;
  c.bump = (c.bump || 0) * Math.pow(.003, dt);
  m.root.position.set(c.x, c.y - (c.bump || 0) * .5, c.z);
  m.root.rotation.set(-c.pitch, c.h, c.roll, 'YXZ');
  for (const w of m.wheels) {
    w.spin.rotation.x -= c.u * dt / (w.r * CAR_SCALE);
    if (w.front) w.pivot.rotation.y = -(c.delta || 0);
  }
}

function effects(c, dt) {
  const R = race, th = R.world.th;
  if (c.air || Math.abs(c.u) < 8 || (c.x - R.camera.position.x) ** 2 + (c.z - R.camera.position.z) ** 2 > 3600) return;
  const off = Math.abs(c.d) > ROAD_HALF + .8, smoke = c.slip > .12;
  const kind = th.dirt ? ['#8a735a', .5] : off ? ['#7d7358', .45] : smoke ? ['#d0d3d6', .35] : th.rain > .1 ? ['#c4ced6', .16] : null;
  if (!kind || Math.random() > dt * (smoke || off ? 40 : 18)) return;
  const fx = Math.sin(c.h), fz = Math.cos(c.h), side = Math.random() < .5 ? -.9 : .9;
  puff(c.x - fx * 1.9 - fz * side, c.y + .3, c.z - fz * 1.9 + fx * side, kind[0], 1.2 + Math.random(), kind[1]);
}

function updateRace(dt) {
  const R = race;
  const before = Math.ceil(R.t);
  R.t += dt;
  if (R.t < 0) { if (Math.ceil(R.t) !== before && Math.ceil(-R.t) <= 3) { flash(String(Math.ceil(-R.t))); Sound.sfx('count'); } }
  else if (before <= 0 && R.t - dt < 0) { flash('BAŞLA'); Sound.sfx('go'); }
  R.acc += dt;
  while (R.acc >= STEP) { R.acc -= STEP; for (const c of R.cars) physics(c, STEP); collide(); }
  R.order.sort((a, b) => (a.done && b.done) ? a.place - b.place : a.done ? -1 : b.done ? 1 : b.total - a.total);
  for (const c of R.cars) { poseCar(c, dt); effects(c, dt); }
  for (const p of R.parts) {
    if (p.life <= 0) continue;
    p.life -= dt * 1.4; p.sp.position.x += p.vx * dt; p.sp.position.y += p.vy * dt; p.sp.position.z += p.vz * dt;
    p.sp.scale.multiplyScalar(1 + dt * 1.8); p.sp.material.opacity = Math.max(0, p.life) * p.a; p.sp.visible = p.life > 0;
  }
  const p = R.player, q = R.track.S[p.idx];
  R.wrong = Math.sin(p.h) * q.tx + Math.cos(p.h) * q.tz < -.4 && p.u > 3 ? R.wrong + dt : 0;
  updateCamera(dt);
  if (R.over > 0) { R.over -= dt; if (R.over <= 0) finishRace(); }
}

function updateCamera(dt) {
  const R = race, p = R.player, cam = R.camera;
  /* kamera gidiş yönünü yumuşak izler: kayınca araba yana döner, ufuk sabit kalır */
  const travel = Math.abs(p.u) > 4 ? p.h - Math.atan2(p.v, Math.abs(p.u)) * .6 : p.h;
  if (!R.camInit) R.camH = travel;
  R.camH += Math.atan2(Math.sin(travel - R.camH), Math.cos(travel - R.camH)) * Math.min(1, dt * 3.6);
  const intro = clamp(-R.t / 3.6, 0, 1), yaw = R.camH + intro * 2.2;
  const back = 7.8 + intro * 5, fx = Math.sin(yaw), fz = Math.cos(yaw);
  const x = p.x - fx * back, z = p.z - fz * back;
  const ground = Math.max(R.world.terr.height(x, z), R.world.terr.waterY) + 1.2;
  const y = Math.max(p.y + 3.0 - p.pitch * 1.6 + intro, ground);
  if (!R.camInit) { cam.position.set(x, y, z); R.camY = y; R.camInit = true; }
  R.camY += (y - R.camY) * Math.min(1, dt * 7);
  const shake = p.hit > 0 ? (p.hit -= dt, p.hit * .2) : 0;
  cam.position.set(x + (Math.random() - .5) * shake, R.camY, z);
  cam.lookAt(p.x + fx * 6 * (1 - intro), p.y + 1.5 + p.pitch * 2, p.z + fz * 6 * (1 - intro));
  const fov = 56 + Math.max(0, p.u - 15) * .28;
  cam.fov += (fov - cam.fov) * Math.min(1, dt * 3); cam.aspect = stageW / stageH; cam.updateProjectionMatrix();
  placeSun(R.world, p.x, p.y, p.z);
  animateWorld(R.world, R.t, cam);
}

function finishRace() {
  const R = race, place = R.player.place || R.order.indexOf(R.player) + 1;
  Sound.engine(0, 0);
  R.onFinish(place, R.player.time);
}
function disposeRace() { if (race) { disposeWorld(race.world); race = null; } }
