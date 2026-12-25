// Kurulum, döngü, girdi, arayüz
{
  const $ = id => document.getElementById(id), canvas = $('c');
  const ui = { sel: null, wind: .42, rain: false, cloud: 0, roof: false, auto: true };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { const s = JSON.parse(localStorage.getItem('degirmen') || '{}'); if (s.px) R.px = s.px; renk.sec(s.v === 2 ? Math.max(0, RENK.findIndex(r => r.id === s.renk)) : 0, true); } catch { renk.sec(0, true); }
  const sakla = () => { try { localStorage.setItem('degirmen', JSON.stringify({ px: R.px, renk: RENK[renk.secili].id, v: 2 })); } catch { } };

  const boot = () => {
    R.init(canvas); R.resize(); phys.init();
    const std = mat({}); water.init(); U.tWater.value = water.tex;
    buildLand(R.scene); buildHouse(R.scene, std); wheel.build(R.scene, std); buildProps(R.scene, std); tree.build(R.scene); buildGrass(R.scene);
    const g = new THREE.BufferGeometry, P = [], I = [], n = water.N; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) P.push(i, j, 0); for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { let w = false; for (const q of [0, 1, n, n + 1]) if (water.b[j * n + i + q] < .7 || water.d[j * n + i + q] > .012) w = true; if (!w) continue; const k = j * n + i; I.push(k, k + n, k + 1, k + 1, k + n, k + n + 1); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); const wm = new THREE.Mesh(g, waterMat()); wm.frustumCulled = false; buildFall(R.wet); R.wet.add(wm);
    fx.init(R.fx); halo.init(R.fx); dyn.build(R.scene, std); konusma.kur(ui); buildFolk(R.scene, std); buildUI(); buildRenk(); konusma.arayuz();
    wheel.w = .5; for (let i = 0; i < 90; i++) sim(1 / 60); addEventListener('resize', () => R.resize());
    $('load').remove(); let last = performance.now(), acc = 0, slow = 0;
    const frame = now => {
      requestAnimationFrame(frame); const real = Math.min(.1, (now - last) / 1000); last = now; acc += real; let k = 0; while (acc >= 1 / 60 && k < 3) { sim(1 / 60); acc -= 1 / 60; k++; } if (acc > .05) acc = 0;
      present(real); slow = lerp(slow, real, .02); if (R.reflect !== false && now > 9000 && slow > .045) R.reflect = false; // zayıf cihazda yansımayı kapat
    };
    window.__game = { goal, sim, present, ui, select, setHour: h => { time.hour = h; } }; requestAnimationFrame(frame);
  };

  let smoke = 0, drip = 0, fly = 0, leafT = 0, uiT = 0;
  const flick = (i, a = .12) => 1 - a + a * Math.sin(time.t * 11 + i * 7) * Math.sin(time.t * 6.3 + i * 3);
  function sim(dt) {
    time.t += dt; { const a = time.hour; time.hour = (a + dt * time.speed * (time.hour > 1.5 && time.hour < 5.6 ? .16 : time.night > .9 && time.hour > 22.4 | time.hour < 1.5 ? .036 : .024) * (konusma.simdi ? .5 : 1)) % 24; if (time.hour < a) time.gun++; }
    wind.power = damp(wind.power, ui.wind + ui.cloud * .22, .8, dt); wind.step(dt); ui.cloud = damp(ui.cloud, ui.rain ? 1 : 0, .7, dt); water.rain = ui.cloud > .4 ? (ui.cloud - .4) * 1.6 : 0;
    // su kapağı yatağı yükseltir
    const G = damp(water.gate, ui.gate ? 1 : 0, 1.6, dt); if (Math.abs(G - water.gate) > 1e-4) { water.gate = G; const n = water.N, j = Math.round((-9 + HALF) / .2 - .5); for (let i = 0; i < n; i++) if (Math.abs(water.wx(i) - .55) < 1.15) for (const q of [j, j + 1]) { const k = q * n + i; water.b0 ??= {}; water.b0[k] ??= water.b[k]; water.b[k] = water.b0[k] + G * .62; } } wheel.gate.position.y = .95 - water.gate * .62;
    if (water.rain) for (let i = 0; i < 5; i++) { const x = rr2(12.8), z = rr2(12.8), q = water.sample(x, z); if (q.d > .1) { water.splash(x, z, .16, .022); fx.spawn(1, x, q.y + .03, z, rr2(.3), 1 + Math.random() * .5, rr2(.3), .4, .04); } else if (Math.random() < .5) { const y = inR(HOUSE, x, z, .6) ? 0 : q.y; if (y) fx.spawn(1, x, y + .05, z, rr2(.5), .8, rr2(.5), .25, .035); } }
    water.step(dt); wheel.step(dt); tree.step(dt); field.step(dt);
    const L = dyn.swTop; tree.pull(tree.swing[4], 0, -5 - (folk[4]?.mount ? 7 + Math.abs(phys.vx[dyn.swing.b.ids[0]]) * 2 : 0), 0);
    phys.step(dt); for (let i = 0; i < phys.splashes.length; i += 5) { const [x, y, z, r, v] = phys.splashes.slice(i, i + 5); water.splash(x, z, Math.max(.22, r * 1.8), Math.min(.16, r * v * .28)); fx.splash(x, y, z, Math.min(5, v * r * 6)); } phys.splashes.length = 0;
    konusma.step(dt); for (const p of folk) p.step(dt); for (const c of critters) { c.ph += dt; c.tick(dt); c.put(); } for (const it of dyn.items) if (it.b && !it.keep || it.name === 'top') { const i = it.b ? it.b.ids[0] : it.p; if (Math.abs(phys.vx[i]) + Math.abs(phys.vz[i]) > .4) field.press(phys.x[i], phys.z[i], .45, 60); }
    // duman, ateş, köpük, böcek, yaprak
    smoke -= dt; if (smoke < 0) { smoke = .13; fx.spawn(2, -6.2 + rr2(.1), 8.5, HOUSE.z0 - .02 + rr2(.1), 0, 1, 0, 5.5, .2 + Math.random() * .1); }
    fire.fuel = damp(fire.fuel, time.night > .3 ? 1 : .35, .2, dt); const fy = landH(FIRE.x, FIRE.z); if (!water.rain || time.night > .3) { for (let i = 0; i < 2; i++) if (Math.random() < dt * 48 * fire.fuel) fx.spawn(3, FIRE.x + rr2(.22), fy + .12 + Math.random() * .3, FIRE.z + rr2(.22), 0, 1 + Math.random() * 1, 0, .25 + Math.random() * .5, .05 + Math.random() * .1, pick([0xffd34d, 0xff9a35, 0xff6a2a, 0xfff0a8])); if (Math.random() < dt * 4 * fire.fuel) fx.spawn(3, FIRE.x, fy + .5, FIRE.z, rr2(.4), 1.6 + Math.random(), rr2(.4), 1.6, .05); if (Math.random() < dt * 5) fx.spawn(2, FIRE.x, fy + .8, FIRE.z, 0, .8, 0, 2.6, .12, 0xb8b0ae); }
    if (house.cut > .3 && Math.random() < dt * 16) fx.spawn(3, -6.2 + rr2(.2), HOUSE.floor + .3, HOUSE.z0 + 1 + rr2(.12), 0, .9, 0, .35, .11, pick([0xffd34d, 0xff9a35, 0xff6a2a]));
    drip += dt * water.out * 46; while (drip > 1) { drip--; const s = rr2(.75); fx.spawn(Math.random() < .55 ? 1 : 8, 13.05, water.outLevel - Math.random() * .6, 5.8 + s, water.outV * 1.1 + Math.random() * .6, -Math.random(), rr2(.3), 1.1 + Math.random() * .7, .05 + Math.random() * .1); }
    if (Math.random() < dt * 10) { const z = -11.4 + Math.random() * 1.4, q = water.sample(1.3, z); if (q.d > .05) fx.spawn(1, 1.3 + rr2(.5), q.y + .05, z, rr2(.4), .9, .6 + Math.random(), .4, .05); }
    leafT -= dt * (.35 + wind.power * 3.4 + tree.shake * 26); while (leafT < 0) { leafT += .5; const c = pick(tree.clusters), p = tree.nodes[c[0]].pos; fx.spawn(4, p.x + rr2(c[1]), p.y - .3 + rr2(c[1] * .6), p.z + rr2(c[1]), 0, -.3, 0, 14, .1, pick([0x9db04a, 0x7f9a42, 0xc9b04a, 0xd59a3e])); }
    fly -= dt; if (fly < 0) { fly = .35; if (time.night > .55 && !water.rain) { const p = pick([[POND.x, POND.z, 4.4], [TREE.x, TREE.z, 4], [-9, 9, 3.4]]), x = p[0] + rr2(p[2]), z = p[1] + rr2(p[2]); fx.spawn(6, clamp(x, -12.5, 12.5), Math.max(water.sample(clamp(x, -12, 12), clamp(z, -12, 12)).y, 0) + .5 + Math.random() * 1.1, clamp(z, -12.5, 12.5), 0, 0, 0, 9, .07); } else if (!water.rain && Math.random() < .3) fx.spawn(6, rr2(11), 1.4 + Math.random() * .8, rr2(11), 0, 0, 0, 8, .1, pick([0xfff6d8, 0xffc24d, 0xb7d7ff])); }
    fx.step(dt); if (Math.random() < dt * 4) water.splash(.45, -5.4, .2, .015);
    // kapı ve kesit
    let near = 0; for (const p of folk) if (Math.hypot(p.x + 4.6, p.z - HOUSE.z1) < 1.3 && p.state === 'go') near = 1; house.door.rotation.y = damp(house.door.rotation.y, near ? 1.75 : 0, 7, dt); snd.step(dt);
  }

  const _v = new V3;
  function lights() {
    const L = U.uPL.value, C = U.uPC.value, N = time.night, set = (i, x, y, z, r, c, k) => { L[i].set(x, y, z, r); _c1.set(c); C[i].set(_c1.r * k, _c1.g * k, _c1.b * k); };
    set(0, -6.2, HOUSE.floor + .9, HOUSE.z0 + 1.3, 7, 0xff9a4a, (house.cut > .05 ? .95 : 0) * flick(0)); const f = fire.fuel * flick(1, .2); set(1, FIRE.x, landH(FIRE.x, FIRE.z) + .9, FIRE.z, 8, 0xff8a3c, f * (.3 + N * 1.9)); halo.set(1, _v.set(FIRE.x, landH(FIRE.x, FIRE.z) + .5, FIRE.z), 3.4, 0xff8a3c, f * (.1 + N * .28));
    let h = 2; for (const l of dyn.lanterns) { const i = l.p; _v.set(phys.x[i], phys.y[i], phys.z[i]); if (l.pl) set(l.pl, _v.x, _v.y, _v.z, l.pl === 5 || l.pl === 6 ? 5.5 : 4.6, 0xffb458, N * .85 * flick(l.pl)); if (h < 13) halo.set(h++, _v, 1.5, 0xffa94d, N * .42 * flick(h)); } while (h < 13) halo.set(h++, _v, .1, 0, 0);
    halo.set(0, _v.set(-6.2, HOUSE.floor + .5, HOUSE.z0 + 1), 2.2, 0xff8a3c, house.cut > .5 ? .3 : 0); halo.flush();
  }

  const goal = { yaw: R.yaw, pitch: R.pitch, zoom: R.zoom, x: 0, y: 1.7, z: 0 };
  function present(dt) {
    const s = ui.sel; if (s) { goal.x = s.x; goal.y = s.y + 1; goal.z = s.z; } if (ui.auto && !calm) goal.yaw += dt * .035;
    R.yaw = damp(R.yaw, goal.yaw, 9, dt); R.pitch = damp(R.pitch, goal.pitch, 9, dt); R.zoom = damp(R.zoom, goal.zoom, 7, dt); const k = s ? 4 : 8; R.target.set(damp(R.target.x, goal.x, k, dt), damp(R.target.y, goal.y, k, dt), damp(R.target.z, goal.z, k, dt));
    U.uTime.value = time.t; U.uWind.value.set(wind.dx, wind.dz, clamp(wind.power), clamp(wind.power * 1.1 + .08)); U.uCloud.value = lerp(1, .5, time.night); U.uWet.value = ui.cloud; const p = water.sample(POND.x, POND.z); U.uWaterY.value = damp(U.uWaterY.value, p.y, 2, dt); sky(time.hour, ui.cloud);
    this_fall.set(water.outV * 1.25 + .25, water.outLevel, 5.8, clamp(water.out / .62, 0, 1.3)); fx.rain.visible = ui.cloud > .35;
    // çatı kalkar, kameraya bakan duvarlar kesilir
    const want = ui.roof || (s && s.inside); house.cut = damp(house.cut, want ? 1 : 0, 4, dt); const c = sstep(0, 1, house.cut); house.roof.position.y = c * 9; house.roof.visible = c < .93; const dx = Math.sin(R.yaw), dz = Math.cos(R.yaw), F = HOUSE.floor + .55; for (const [k2, v] of [['S', dz], ['N', -dz], ['E', dx], ['W', -dx]]) { const u = house.walls[k2].material.uniforms.uCut, t = c > .3 && v > .12 ? F : c > .02 ? HOUSE.eave + .1 : 99; u.value = t === 99 ? 99 : damp(Math.min(u.value, 9), t, 7, dt); } house.door.visible = !(c > .3 && dz > .12);
    for (const p of folk) p.root.visible = !(p.inside && house.cut < .05);
    renk.adim(dt); R.view(); if (s) { const [x, y, z] = R.toScreen(_v.set(s.x, s.y + 1, s.z)), q = devicePixelRatio || 1; U.uFocus.value.set((x * q) / R.rp + 1, R.H - 2 - (y * q) / R.rp, z + 51, 1); } else U.uFocus.value.w = 0;
    water.upload(); dyn.sync(dt); lights(); R.draw(); uiT -= dt; if (uiT < 0) { uiT = .25; refreshUI(); } tag(); konusma.ciz();
  }

  // ---- arayüz ----
  const FACE = { rustem: ['#e8c66f', '#e9b48c', '#a79c92', '#5b7fa0'], halime: ['#c2503f', '#f0be98', null, '#4f7d86'], temel: ['#37607c', '#dca07a', '#e5e0d6', '#d9a848'], bekir: ['#5d7a45', '#e2a47c', '#b24e2c', '#b8443a'], elif: ['#7a4526', '#f4c49e', null, '#e0a63c'] };
  function portrait(cv, id) { const g = cv.getContext('2d'), [h, s, b, t] = FACE[id], f = (c, ...r) => { g.fillStyle = '#' + boya.hex(parseInt(c.slice(1), 16)).toString(16).padStart(6, '0'); g.fillRect(...r); }; f('#7fa7a3', 0, 0, 14, 14); f(t, 2, 11, 10, 3); f(s, 3, 4, 8, 7); f(h, 3, 2, 8, 3); if (id === 'rustem') f(h, 1, 4, 12, 1); if (id === 'halime') { f(h, 2, 3, 2, 8); f(h, 10, 3, 2, 8); } if (id === 'elif') { f(h, 1, 5, 2, 6); f(h, 11, 5, 2, 6); f('#d1503f', 1, 11, 2, 1); f('#d1503f', 11, 11, 2, 1); } if (b) id === 'rustem' ? f(b, 4, 8, 6, 1) : f(b, 3, 8, 8, 3); f('#2a1c22', 5, 6, 1, 2); f('#2a1c22', 8, 6, 1, 2); }
  function select(p) { ui.sel = ui.sel === p ? null : p; ui.auto = false; if (ui.sel) goal.zoom = Math.min(goal.zoom, 13); else { goal.x = goal.z = 0; goal.y = 1.7; goal.zoom = 27; } refreshUI(); }
  function buildUI() {
    for (const p of folk) { const b = document.createElement('button'); b.type = 'button'; b.className = 'who'; const c = document.createElement('canvas'); c.width = c.height = 14; portrait(c, p.id); const d = document.createElement('span'), n = document.createElement('b'), l = document.createElement('i'); n.textContent = p.name; d.append(n, l); b.append(c, d); b.onclick = () => select(p); $('folk').append(b); p.el = b; p.lab = l; }
    const tog = (id, f) => { const b = $(id); b.onclick = async () => { const v = await f(); b.setAttribute('aria-pressed', !!v); }; };
    tog('rain', () => { ui.rain = !ui.rain; if (ui.rain) konusma.oldu('yağmur'); return ui.rain; }); tog('gate', () => { ui.gate = !ui.gate; if (ui.gate) konusma.oldu('kapak'); return ui.gate; }); tog('roof', () => { ui.roof = !ui.roof; if (ui.roof) konusma.oldu('çatı'); return ui.roof; }); tog('sound', () => snd.toggle()); tog('pause', () => { time.speed = time.speed ? 0 : 1; return !time.speed; });
    $('wind').oninput = e => ui.wind = +e.target.value; const part = () => isDay() ? 0 : isEve() ? 1 : 2; $('hour').oninput = e => { const a = part(); time.hour = +e.target.value % 24; konusma.oldu('saat'); if (part() !== a) { konusma.iptal(); for (const p of folk) p.next(); } }; $('px').onclick = () => { R.px = R.px >= 5 ? 2 : R.px + 1; sakla(); R.resize(); refreshUI(); };
    $('left').onclick = () => turn(1); $('right').onclick = () => turn(-1); $('home').onclick = () => { ui.sel = null; Object.assign(goal, { x: 0, y: 1.7, z: 0, zoom: 27, pitch: .56 }); refreshUI(); };
  }
  // renk seçici
  function buildRenk() {
    const k = $('renkler'), b = $('renk'), ac = v => { k.hidden = !v; if (v) $('hint').classList.add('off'); b.setAttribute('aria-expanded', v); }, yaz = () => { b.lastElementChild.textContent = RENK[renk.secili].ad; [...k.children].forEach((e, i) => e.setAttribute('aria-pressed', i === renk.secili)); };
    const sec = i => { renk.sec((i + RENK.length) % RENK.length); sakla(); yaz(); document.querySelectorAll('#folk canvas').forEach((c, k) => portrait(c, folk[k].id)); };
    RENK.forEach((r, i) => { const e = document.createElement('button'); e.type = 'button'; const s = document.createElement('i'); for (const c of ORNEK[r.id]) { const q = document.createElement('u'); q.style.background = c; s.append(q); } e.append(s, r.ad); e.onclick = () => sec(i); k.append(e); });
    b.onclick = () => ac(k.hidden); addEventListener('keydown', e => { if (e.key === 'Escape') ac(false); else if (e.key.toLowerCase() === 't' && !e.target.matches?.('input')) sec(renk.secili + 1); }); canvas.addEventListener('pointerdown', () => ac(false)); yaz();
  }
  const ORNEK = { bozkir: ['#77736b', '#a07a48', '#80492a', '#3a3516'], asil: ['#62b4d8', '#7f9a42', '#a9472f', '#f3dfb4'], canli: ['#2fb4ea', '#74c22e', '#e2482a', '#ffe27a'], karanlik: ['#27435a', '#2f4a3e', '#6b2a22', '#d99a4c'], soluk: ['#a9c3c9', '#a5a883', '#b98a7a', '#efe6d4'], guz: ['#86b0b4', '#c9772a', '#8f3a22', '#f2c46c'], masal: ['#c3a4e8', '#8fd8c0', '#f08aa0', '#ffe6ea'] };
  const turn = s => { ui.auto = false; const q = Math.PI / 4; goal.yaw = (Math.round(goal.yaw / q) + s) * q; };
  const PART = [[5, 'gece'], [7, 'şafak'], [11, 'sabah'], [14, 'öğle'], [17, 'ikindi'], [19, 'akşamüstü'], [21.8, 'akşam'], [25, 'gece']];
  function refreshUI() { const h = time.hour, m = Math.floor(h * 60 / 5) * 5; $('clock').textContent = `${String(m / 60 | 0).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}, ${PART.find(p => h < p[0])[1]}`; if (document.activeElement !== $('hour')) $('hour').value = h; $('px').lastElementChild.textContent = R.px + '×'; for (const p of folk) { const t = p.label; if (p.lab.textContent !== t) p.lab.textContent = t; p.el.setAttribute('aria-pressed', ui.sel === p); } }
  function tag() { const s = ui.sel, t = $('tag'); if (!s || konusma.konusan === s) { t.hidden = true; return; } t.hidden = false; const [x, y] = R.toScreen(_v.set(s.x, s.y + (s.lie ? .7 : 1.95 * s.s), s.z)); t.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`; const l = s.name + ': ' + s.label; if (t.firstElementChild.textContent !== l) t.firstElementChild.textContent = l; }

  // ---- fare / dokunma ----
  const ptr = new Map; let mode = null, moved = 0, pinch = 0, hx = 0, hy = 0;
  const O = new V3, Q = new V3;
  function ground(cx, cy) { R.ray(cx, cy, O); const f = U.uFwd.value; for (let t = 20; t < 90; t += .12) { Q.copy(O).addScaledVector(f, t); if (Math.abs(Q.x) > 13 || Math.abs(Q.z) > 13) continue; if (house.cut < .4 && inR(HOUSE, Q.x, Q.z, .2) && Q.y < HOUSE.eave + 3.6 * (1 - Math.abs(Q.z + 4.3) / 3)) return { t, x: Q.x, y: Q.y, z: Q.z, house: true }; const w = water.sample(Q.x, Q.z); if (Q.y < w.y) return { t, x: Q.x, y: w.y, z: Q.z, wet: w.d > .06 }; } return null; }
  const ortho = (x, y, z) => { _v.set(x, y, z).sub(O); const f = U.uFwd.value, t = _v.dot(f); return [_v.addScaledVector(f, -t).length(), t]; };
  function pickAt(cx, cy, touch) {
    const g = ground(cx, cy), far = (g ? g.t : 200) + .9, pad = touch ? .22 : .08; let best = null, bd = 1e9; const tryIt = (d, t, r, o) => { if (d < r + pad && t < far && d / (r + pad) + t * .02 < bd) { bd = d / (r + pad) + t * .02; best = o; } };
    for (const p of folk) if (p.root.visible) { const [d, t] = ortho(p.x, p.y + .85 * p.s, p.z); tryIt(d, t, .5 * p.s, { person: p }); } for (const c of critters) if (c.kind !== 'balık') { const [d, t] = ortho(c.x, c.y + .3, c.z); tryIt(d, t, .3, { critter: c }); }
    for (const it of dyn.items) { const p = it.m.position, [d, t] = ortho(p.x, p.y, p.z); tryIt(d, t, it.r, { item: it }); } for (const c of phys.cloths) for (const i of c.ids) { const [d, t] = ortho(phys.x[i], phys.y[i], phys.z[i]); tryIt(d, t, .14, { part: i }); }
    if (!best) { const [d, t] = ortho(wheel.x, wheel.y, wheel.z); if (d < 1.5 && t < far + 1) best = { wheel: true }; } if (!best || best.wheel) for (const [id, r] of tree.clusters) { const p = tree.nodes[id].pos, [d, t] = ortho(p.x, p.y, p.z); if (d < r && t < far) { best = { tree: true }; break; } } return { hit: best, g };
  }
  const grabMove = (cx, cy) => { const G = phys.grab; R.ray(cx, cy, O); Q.copy(O).addScaledVector(U.uFwd.value, G.t); G.tx = Q.x; G.ty = Math.max(Q.y, Math.abs(Q.x) < 13 && Math.abs(Q.z) < 13 ? landS(Q.x, Q.z) + .1 : -9); G.tz = Q.z; };
  canvas.addEventListener('pointerdown', e => {
    canvas.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; $('hint').classList.add('off'); if (ptr.size === 2) { mode = 'pinch'; phys.grab = null; const [a, b] = [...ptr.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); return; }
    if (e.button === 2 || e.shiftKey) { mode = 'pan'; return; } const { hit } = pickAt(e.clientX, e.clientY, e.pointerType !== 'mouse'); mode = 'orbit';
    if (hit && (hit.item || hit.part !== undefined)) { const it = hit.item; if (it?.apple) dyn.release(it); const ids = it?.b ? it.b.ids : [it ? it.p : hit.part], c = it ? it.m.position : { x: phys.x[ids[0]], y: phys.y[ids[0]], z: phys.z[ids[0]] }, [, t] = ortho(c.x, c.y, c.z), off = {}; for (const i of ids) off[i] = [phys.x[i] - c.x, phys.y[i] - c.y, phys.z[i] - c.z]; phys.grab = { ids, off, ad: it?.name, t: t - .15, tx: c.x, ty: c.y, tz: c.z }; mode = 'grab'; ui.auto = false; canvas.style.cursor = 'grabbing'; grabMove(e.clientX, e.clientY); }
  });
  canvas.addEventListener('pointermove', e => {
    const p = ptr.get(e.pointerId), x = e.clientX, y = e.clientY;
    if (!p) { if (e.pointerType === 'mouse') { const g = ground(x, y); if (g && !g.house) { const r = U.uRight.value, u = U.uFwd.value, mx = x - hx, my = y - hy, dx = r.x * mx - u.x * my, dz = r.z * mx - u.z * my, l = Math.hypot(dx, dz); if (g.wet) { if (l > 3) water.splash(g.x, g.z, .22, Math.min(.03, l * .0016)); } else if (l > 1) field.press(g.x, g.z, .7, Math.min(150, l * 9), dx / l, dz / l); } hx = x; hy = y; const h = pickAt(x, y).hit; canvas.style.cursor = h ? (h.item || h.part !== undefined ? 'grab' : 'pointer') : 'default'; } return; }
    const dx = x - p[0], dy = y - p[1]; ptr.set(e.pointerId, [x, y]); moved += Math.abs(dx) + Math.abs(dy);
    if (mode === 'grab') grabMove(x, y); else if (mode === 'orbit' && moved > 5) { ui.auto = false; goal.yaw -= dx * .0075; goal.pitch = clamp(goal.pitch + dy * .004, .24, 1.1); } else if (mode === 'pan') pan(dx, dy); else if (mode === 'pinch' && ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); goal.zoom = clamp(goal.zoom * pinch / d, 7, 42); pinch = d; pan(dx / 2, dy / 2); ui.auto = false; }
  });
  function pan(dx, dy) { if (ui.sel) { ui.sel = null; refreshUI(); } ui.auto = false; const s = R.upp / R.cssPx, r = U.uRight.value, f = U.uFwd.value, k = dy * s / Math.sin(R.pitch), l = Math.hypot(f.x, f.z); goal.x = clamp(goal.x - r.x * dx * s + f.x / l * k, -13, 13); goal.z = clamp(goal.z - r.z * dx * s + f.z / l * k, -13, 13); }
  const up = e => {
    if (!ptr.has(e.pointerId)) return; ptr.delete(e.pointerId); if (mode === 'grab') { konusma.birakildi(phys.grab); phys.grab = null; canvas.style.cursor = 'grab'; }
    if (mode === 'orbit' && moved < 6 && e.type === 'pointerup') { const { hit, g } = pickAt(e.clientX, e.clientY, e.pointerType !== 'mouse'); if (hit?.person) select(hit.person); else if (hit?.critter) hit.critter.scare = 1; else if (hit?.tree) { konusma.oldu('ağaç'); tree.shake = .9; const a = dyn.apples.filter(a => a.hang && a.grow > .8); for (let i = 0; i < 3 && a.length; i++) dyn.release(a.splice(Math.random() * a.length | 0, 1)[0]); snd.tone(300, .3, .05, 'sawtooth', 120); } else if (hit?.wheel) wheel.w += 2.4; else if (g?.wet) { water.splash(g.x, g.z, .5, .16); fx.splash(g.x, g.y, g.z, 4); } else if (g && !g.house) field.press(g.x, g.z, 1.6, 700); else if (!g && ui.sel) select(ui.sel); else if (g?.house) { ui.roof = !ui.roof; $('roof').setAttribute('aria-pressed', ui.roof); } }
    if (!ptr.size) mode = null; else mode = 'orbit';
  };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('contextmenu', e => e.preventDefault());
  canvas.addEventListener('wheel', e => { e.preventDefault(); goal.zoom = clamp(goal.zoom * Math.exp(clamp(e.deltaY, -120, 120) * .0016), 7, 42); }, { passive: false });
  addEventListener('keydown', e => { if (e.target.matches?.('input')) return; const k = e.key.toLowerCase(); if (k === 'd') $('defterb').click(); else if (k === 'q') turn(1); else if (k === 'e') turn(-1); else if (k === 'escape' && ui.sel) select(ui.sel); else if (k === 'r') $('rain').click(); else if (k === 'c') $('roof').click(); });

  if (matchMedia('(pointer: coarse)').matches) $('hint').textContent = 'Sürükle: döndür. İki parmak: yaklaş. Sandığı, elmayı, çamaşırı tut ve fırlat. Suya, ağaca dokun.';
  const fail = m => { const l = $('load'); if (l) l.textContent = m; };
  setTimeout(() => { try { boot(); } catch (e) { console.error(e); fail('Sahne açılamadı: tarayıcında WebGL 2 kapalı olabilir. Donanım hızlandırmayı açıp sayfayı yenile.'); } }, 30);
}
