// Kurulum, döngü, girdi, arayüz
{
  const $ = id => document.getElementById(id), canvas = $('c');
  const ui = { sel: null, wind: .42, roof: false };
  try { const s = JSON.parse(localStorage.getItem('degirmen') || '{}'); if (s.px) R.px = s.px; renk.sec(Math.max(0, RENK.findIndex(r => r.id === s.renk))); iklim.bas0 = s.bas0 || Date.now(); if (s.ay !== undefined && s.ay !== null) { iklim.akis = null; iklim.ay = s.ay; } } catch { renk.sec(0); iklim.bas0 = Date.now(); }
  { let s = null; try { s = JSON.parse(localStorage.getItem('degirmen-omur') || 'null'); } catch { } omur.kur(s, iklim.bas0); }
  const sakla = () => { try { localStorage.setItem('degirmen', JSON.stringify({ px: R.px, renk: RENK[renk.secili].id, bas0: iklim.bas0, ay: iklim.akis ? null : iklim.hedef ?? iklim.no })); } catch { } };

  const saatNe = () => { const d = new Date; return d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600; }; time.canli = true; time.hour = saatNe(); let geldi = null;

  const boot = () => {
    R.init(canvas); R.resize(); phys.init();
    const std = mat({}); water.init(); U.tWater.value = water.tex; kar.init(); if (iklim.akis) iklim.ay = iklim.gercekAy(); iklim.oku(); iklim.T = iklim.v.T; iklim.doldur = 1.2; iklim.bas = 0;
    buildLand(R.scene); buildHouse(R.scene, std); wheel.build(R.scene, std); buildProps(R.scene, std); tree.build(R.scene); buildBarinak(R.scene, std); buildGrass(R.scene);
    const g = new THREE.BufferGeometry, P = [], I = [], n = water.N; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) P.push(i, j, 0); for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { let w = false; for (const q of [0, 1, n, n + 1]) if (water.b[j * n + i + q] < .7 || water.d[j * n + i + q] > .012) w = true; if (!w) continue; const k = j * n + i; I.push(k, k + n, k + 1, k + 1, k + n, k + n + 1); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); const wm = new THREE.Mesh(g, waterMat()); wm.frustumCulled = false; buildFall(R.wet); R.wet.add(wm);
    fx.init(R.fx); halo.init(R.fx); dyn.build(R.scene, std); konusma.kur(ui); geldi = donus(); buildFolk(R.scene, mat({ kar: 'uKarY' })); camasir.kur(R.scene, std); buildUI(); buildSecici(); sakla(); konusma.arayuz(); halk.ui = ui; halk.degis = kartlar; omur.canli = canliHaber; el.bekleyen(); sakliyor.ömür(); if (geldi) kart(geldi);
    wheel.w = .5; for (let i = 0; i < 90; i++) sim(1 / 60); addEventListener('resize', () => R.resize());
    $('load').remove(); let last = performance.now(), acc = 0;
    const frame = now => {
      requestAnimationFrame(frame); const real = Math.min(.1, (now - last) / 1000); last = now; acc += real; let k = 0; while (acc >= 1 / 60 && k < 3) { sim(1 / 60); acc -= 1 / 60; k++; } if (acc > .05) acc = 0;
      present(real); kalite.adim(real);
    };
    window.__game = { goal, sim, present, ui, select, kart, pickAt, setHour: h => { time.canli = false; time.hour = h; } }; requestAnimationFrame(frame);
  };

  let omurT = 2, omurK = 20, smoke = 0, drip = 0, fly = 0, leafT = 0, uiT = 0;
  const flick = (i, a = .12) => 1 - a + a * Math.sin(time.t * 11 + i * 7) * Math.sin(time.t * 6.3 + i * 3);
  function sim(dt) {
    time.t += dt; if (time.canli) { time.hour = saatNe(); time.gun = omur.gun(); } else { const a = time.hour; time.hour = (a + dt * time.speed * (time.hour > 1.5 && time.hour < 5.6 ? .16 : time.night > .9 && time.hour > 22.4 | time.hour < 1.5 ? .036 : .024) * (konusma.simdi ? .5 : 1)) % 24; if (time.hour < a) time.gun++; }
    iklim.step(dt); if (ui0.yeni) { ui0.yeni = false; ui.wind = ui0.wind; $('wind').value = ui.wind; } wind.power = damp(wind.power, ui.wind, .8, dt); wind.step(dt);
    // su kapağı yatağı yükseltir
    const G = damp(water.gate, ui.gate ? 1 : 0, 1.6, dt); if (Math.abs(G - water.gate) > 1e-4) { water.gate = G; const n = water.N, j = Math.round((-9 + HALF) / .2 - .5); for (let i = 0; i < n; i++) if (Math.abs(water.wx(i) - .55) < 1.15) for (const q of [j, j + 1]) { const k = q * n + i; water.b0 ??= {}; water.b0[k] ??= water.b[k]; water.b[k] = water.b0[k] + G * .62; } } wheel.gate.position.y = .95 - water.gate * .62;
    if (water.rain) for (let i = 0; i < 2 + water.rain * 6; i++) { const x = rr2(12.8), z = rr2(12.8), q = water.sample(x, z); if (q.d > .1) { water.splash(x, z, .16, .022 * Math.min(1, .3 + water.rain)); fx.spawn(1, x, q.y + .03, z, rr2(.3), 1 + Math.random() * .5, rr2(.3), .4, .04); } else if (Math.random() < .5) { const y = inR(HOUSE, x, z, .6) ? 0 : q.y; if (y) fx.spawn(1, x, y + .05, z, rr2(.5), .8, rr2(.5), .25, .035); } }
    water.step(dt); wheel.step(dt); tree.step(dt); field.step(dt);
    const L = dyn.swTop; tree.pull(tree.swing[4], 0, -5 - (folk.some(p => p.mount === dyn.swing) ? 7 + Math.abs(phys.vx[dyn.swing.b.ids[0]]) * 2 : 0), 0);
    phys.step(dt); for (let i = 0; i < phys.splashes.length; i += 5) { const [x, y, z, r, v] = phys.splashes.slice(i, i + 5); water.splash(x, z, Math.max(.22, r * 1.8), Math.min(.16, r * v * .28)); fx.splash(x, y, z, Math.min(5, v * r * 6)); } phys.splashes.length = 0;
    if ((omurT -= dt) < 0) { omurT = 3; const S = omur.S, t = omur.simdi(); if (t - S.t > 36e5) { const d = donus(); if (d) kart(d); } else omur.yetis(t); if (S.yapi && yapi.imza['ev' + S.yapi.no] !== Math.min(3, Math.floor(yapi.asama() * 4))) yapi.esle(); if ((omurK -= 3) < 0) { omurK = 20; sakliyor.ömür(); } } halk.step(dt); kayikci.step(dt); el.step(dt); yapi.step(dt); konusma.step(dt); camasir.step(dt); for (const p of folk.slice()) p.step(dt); eylem.dunya(dt); for (const c of critters) { c.ph += dt; c.tick(dt); if (!c.gizli) c.put(); } suru.yaz(); for (const it of dyn.items) if (it.b && !it.keep || it.name === 'top') { const i = it.b ? it.b.ids[0] : it.p; if (Math.abs(phys.vx[i]) + Math.abs(phys.vz[i]) > .4) field.press(phys.x[i], phys.z[i], .45, 60); }
    // duman, ateş, köpük, böcek, yaprak
    smoke -= dt; if (smoke < 0) { smoke = .13; fx.spawn(2, -6.2 + rr2(.1), 8.5, HOUSE.z0 - .02 + rr2(.1), 0, 1, 0, 5.5, .2 + Math.random() * .1); }
    fire.fuel = damp(fire.fuel, iklim.ortada() || water.rain ? 0 : time.night > .3 ? 1 : .35, .25, dt); const fy = landH(FIRE.x, FIRE.z); if (!water.rain && !iklim.ortada()) { for (let i = 0; i < 2; i++) if (Math.random() < dt * 48 * fire.fuel) fx.spawn(3, FIRE.x + rr2(.22), fy + .12 + Math.random() * .3, FIRE.z + rr2(.22), 0, 1 + Math.random() * 1, 0, .25 + Math.random() * .5, .05 + Math.random() * .1, pick([0xffd34d, 0xff9a35, 0xff6a2a, 0xfff0a8])); if (Math.random() < dt * 4 * fire.fuel) fx.spawn(3, FIRE.x, fy + .5, FIRE.z, rr2(.4), 1.6 + Math.random(), rr2(.4), 1.6, .05); if (Math.random() < dt * 5) fx.spawn(2, FIRE.x, fy + .8, FIRE.z, 0, .8, 0, 2.6, .12, 0xb8b0ae); }
    if (house.cut > .3 && Math.random() < dt * 16) fx.spawn(3, -6.2 + rr2(.2), HOUSE.floor + .3, HOUSE.z0 + 1 + rr2(.12), 0, .9, 0, .35, .11, pick([0xffd34d, 0xff9a35, 0xff6a2a]));
    drip += dt * water.out * 46; while (drip > 1) { drip--; const s = rr2(.75); fx.spawn(Math.random() < .55 ? 1 : 8, 13.05, water.outLevel - Math.random() * .6, 5.8 + s, water.outV * 1.1 + Math.random() * .6, -Math.random(), rr2(.3), 1.1 + Math.random() * .7, .05 + Math.random() * .1); }
    if (Math.random() < dt * 10) { const z = -11.4 + Math.random() * 1.4, q = water.sample(1.3, z); if (q.d > .05) fx.spawn(1, 1.3 + rr2(.5), q.y + .05, z, rr2(.4), .9, .6 + Math.random(), .4, .05); }
    leafT -= dt * (.35 + wind.power * 3.4 + tree.shake * 26) * Math.min(1.6, iklim.v.dus * (iklim.v.cic > .5 ? .7 : 1)); while (leafT < 0) { leafT += .5; const c = pick(tree.clusters), p = tree.nodes[c[0]].pos; fx.spawn(4, p.x + rr2(c[1]), p.y - .3 + rr2(c[1] * .6), p.z + rr2(c[1]), 0, -.3, 0, 14, iklim.v.cic > .3 ? .07 : .1, pick(iklim.v.cic > .3 ? [0xfbe6ec, 0xf6d3dd, 0xffffff] : iklim.w[2] > .3 ? [0xc9772a, 0xa8471f, 0xd9a13c, 0x9a6a2c] : [0x9db04a, 0x7f9a42, 0xc9b04a, 0xd59a3e])); }
    fly -= dt; if (fly < 0) { fly = .35; if (time.night > .55 && !water.rain && iklim.T > 13 && (iklim.w[1] > .2 || iklim.v.otc > .7)) { const p = pick([[POND.x, POND.z, 4.4], [TREE.x, TREE.z, 4], [-9, 9, 3.4]]), x = p[0] + rr2(p[2]), z = p[1] + rr2(p[2]); fx.spawn(6, clamp(x, -12.5, 12.5), Math.max(water.sample(clamp(x, -12, 12), clamp(z, -12, 12)).y, 0) + .5 + Math.random() * 1.1, clamp(z, -12.5, 12.5), 0, 0, 0, 9, .07); } else if (time.night < .4 && !water.rain && iklim.T > 13 && iklim.v.otc > .15 && Math.random() < .3 + iklim.v.otc * .3) fx.spawn(6, rr2(11), 1.4 + Math.random() * .8, rr2(11), 0, 0, 0, 8, .1, pick([0xfff6d8, 0xffc24d, 0xb7d7ff])); }
    fx.step(dt); if (Math.random() < dt * 4) water.splash(.45, -5.4, .2, .015);
    // kapı ve kesit
    let near = 0; for (const p of folk) if (Math.hypot(p.x + 4.6, p.z - HOUSE.z1) < 1.3 && p.state === 'go') near = 1; house.door.rotation.y = damp(house.door.rotation.y, near ? 1.75 : 0, 7, dt); snd.step(dt);
  }

  const _v = new V3; let icer = 0, fenN = 0; // evde konuşulurken çatı kendiliğinden açılır
  function lights() {
    const L = U.uPL.value, C = U.uPC.value, N = time.night, set = (i, x, y, z, r, c, k) => { L[i].set(x, y, z, r); _c1.set(c); C[i].set(_c1.r * k, _c1.g * k, _c1.b * k); };
    set(0, -6.2, HOUSE.floor + .9, HOUSE.z0 + 1.3, 7, 0xff9a4a, (house.cut > .05 ? .95 : 0) * flick(0)); const f = fire.fuel * flick(1, .2); set(1, FIRE.x, landH(FIRE.x, FIRE.z) + .9, FIRE.z, 8, 0xff8a3c, f * (.3 + N * 1.9)); halo.set(1, _v.set(FIRE.x, landH(FIRE.x, FIRE.z) + .5, FIRE.z), 3.4, 0xff8a3c, f * (.1 + N * .28));
    let h = 2; for (const l of dyn.lanterns) { const i = l.p; _v.set(phys.x[i], phys.y[i], phys.z[i]); if (l.pl) set(l.pl, _v.x, _v.y, _v.z, l.pl === 5 || l.pl === 6 ? 5.5 : 4.6, 0xffb458, N * .85 * flick(l.pl)); if (h < 13) halo.set(h++, _v, 1.5, 0xffa94d, N * .42 * flick(h)); } for (const e of omur.S.el) if (e.tur === 'fener' && e.m && h < 14) { _v.set(e.m.position.x + Math.cos(e.a) * .32, e.m.position.y + 1.5, e.m.position.z - Math.sin(e.a) * .32); if (h === 13) h = 12; halo.set(h++, _v, 1.5, 0xffa94d, N * .42 * flick(h)); set(4, _v.x, _v.y, _v.z, 4.6, 0xffb458, N * .85 * flick(4)); } while (h < 13) halo.set(h++, _v, .1, 0, 0);
    halo.set(0, _v.set(-6.2, HOUSE.floor + .5, HOUSE.z0 + 1), 2.2, 0xff8a3c, house.cut > .5 ? .3 : 0); halo.flush();
  }

  const goal = { yaw: R.yaw, pitch: R.pitch, zoom: R.zoom, x: 0, y: 1.7, z: 0 };
  function present(dt) {
    const s = ui.sel; if (s) { goal.x = s.x; goal.y = s.y + 1; goal.z = s.z; }
    const otur = (a, b, k, e) => Math.abs(a - b) < e ? b : damp(a, b, k, dt); // ada yalnız dokununca döner, sonunda tam oturur ki kenarlar kıpırdamasın
    R.yaw = otur(R.yaw, goal.yaw, 9, 4e-4); R.pitch = otur(R.pitch, goal.pitch, 9, 4e-4); R.zoom = otur(R.zoom, goal.zoom, 7, 4e-3); const k = s ? 4 : 8; R.target.set(damp(R.target.x, goal.x, k, dt), damp(R.target.y, goal.y, k, dt), damp(R.target.z, goal.z, k, dt));
    U.uTime.value = time.t; U.uWind.value.set(wind.dx, wind.dz, clamp(wind.power), clamp(wind.power * 1.1 + .08)); U.uCloud.value = lerp(1, .5, time.night) * (1 - iklim.kap * .8); U.uWet.value = iklim.islak; const p = water.sample(POND.x, POND.z); U.uWaterY.value = damp(U.uWaterY.value, p.y, 2, dt); sky(time.hour, iklim.kap); iklim.uygula();
    this_fall.set(water.outV * 1.25 + .25, water.outLevel, 5.8, Math.max(clamp(water.out / .62, 0, 1.3), iklim.buz > .62 ? .75 : 0)); if (iklim.buz > .62) { this_fall.x = Math.max(this_fall.x, 1); this_fall.y = Math.max(this_fall.y, .02); }
    // çatı kalkar, kameraya bakan duvarlar kesilir
    const kn = konusma.simdi; if (kn?.faz === 'konus' && kn.kisiler.some(p => p.inside) && !kn.k.yatak) icer = 12; else icer -= dt; const want = ui.roof || (s && s.inside) || icer > 0; house.cut = damp(house.cut, want ? 1 : 0, 4, dt); const c = sstep(0, 1, house.cut); house.roof.position.y = c * 9; house.roof.visible = c < .93; const dx = Math.sin(R.yaw), dz = Math.cos(R.yaw), F = HOUSE.floor + .55; for (const [k2, v] of [['S', dz], ['N', -dz], ['E', dx], ['W', -dx]]) { const u = house.walls[k2].material.uniforms.uCut, t = c > .3 && v > .12 ? F : c > .02 ? HOUSE.eave + .1 : 99; u.value = t === 99 ? 99 : damp(Math.min(u.value, 9), t, 7, dt); } house.door.visible = !(c > .3 && dz > .12);
    for (const p of folk) p.root.visible = !p.evde && !(p.inside && house.cut < .05);
    R.view(); if (s) { const [x, y, z] = R.toScreen(_v.set(s.x, s.y + 1, s.z)), q = devicePixelRatio || 1; U.uFocus.value.set((x * q) / R.rp + 1, R.H - 2 - (y * q) / R.rp, z + 51, 1); } else U.uFocus.value.w = 0;
    water.upload(); dyn.sync(dt); lights(); R.draw(); uiT -= dt; if (uiT < 0) { uiT = .25; refreshUI(); } tag(); konusma.ciz();
  }

  // ---- arayüz ----
  const FACE = { rustem: ['#e8c66f', '#e9b48c', '#a79c92', '#5b7fa0'], halime: ['#c2503f', '#f0be98', null, '#4f7d86'], temel: ['#37607c', '#dca07a', '#e5e0d6', '#d9a848'], bekir: ['#5d7a45', '#e2a47c', '#b24e2c', '#b8443a'], elif: ['#7a4526', '#f4c49e', null, '#e0a63c'] };
  function portrait(cv, p) { const X = v => '#' + (v ?? 0).toString(16).padStart(6, '0'), id = FACE[p.id] && !(p.h === 'E' && omur.yas('E') >= 13) ? p.id : '', C = p.c, g = cv.getContext('2d'), [h, s, b, t] = id ? FACE[id] : [X(p.hat ? p.hat === 'straw' ? 0xe8c66f : C.hat : C.hair), X(C.skin), C.beard || C.mus ? X(C.beard || C.mus) : null, X(C.top)], f = (c, ...r) => { g.fillStyle = '#' + boya.hex(parseInt(c.slice(1), 16)).toString(16).padStart(6, '0'); g.fillRect(...r); }; f('#7fa7a3', 0, 0, 14, 14); f(t, 2, 11, 10, 3); f(s, 3, 4, 8, 7); f(h, 3, 2, 8, 3); if (id === 'rustem') f(h, 1, 4, 12, 1); if (id === 'halime') { f(h, 2, 3, 2, 8); f(h, 10, 3, 2, 8); } if (id === 'elif') { f(h, 1, 5, 2, 6); f(h, 11, 5, 2, 6); f('#d1503f', 1, 11, 2, 1); f('#d1503f', 11, 11, 2, 1); } if (!id && (p.hat === 'straw' || p.hat === 'silindir')) f(h, 1, 4, 12, 1); if (!id && p.c.beard === undefined && (p.hat === 'scarf' || p.sac === 'uzun' || p.braids)) { f(h, 2, 3, 2, 8); f(h, 10, 3, 2, 8); } if (b) id === 'rustem' || !id && !p.c.beard ? f(b, 4, 8, 6, 1) : f(b, 3, 8, 8, 3); f('#2a1c22', 5, 6, 1, 2); f('#2a1c22', 8, 6, 1, 2); }
  function menu(v) { document.body.classList.toggle('menu', v); $('menub').setAttribute('aria-expanded', v); if (!v) kapa(); }
  let kapa = () => { };
  function select(p) { ui.sel = ui.sel === p ? null : p; if (ui.sel) goal.zoom = Math.min(goal.zoom, 13); else { goal.x = goal.z = 0; goal.y = 1.7; goal.zoom = 27; } refreshUI(); }
  const part = () => isDay() ? 0 : isEve() ? 1 : 2, gecis = a => { if (part() === a) return; konusma.iptal(); for (const p of folk) { p.uyanik = 0; if (!p.mount?.kayik && !p.gidiyor) p.next(); } };
  function kartlar() { const N = $('folk'); N.textContent = ''; for (const p of folk) { const b = document.createElement('button'); b.type = 'button'; b.className = p.konuk ? 'who konuk' : 'who'; const c = document.createElement('canvas'); c.width = c.height = 14; portrait(c, p); const d = document.createElement('span'), n = document.createElement('b'), l = document.createElement('i'); n.textContent = p.name; d.append(n, l); b.append(c, d); b.onclick = () => select(p); N.append(b); p.el = b; p.lab = l; } refreshUI(); }
  // ---- sen yokken ----
  function donus() { const S = omur.S, t0 = S.t, t = omur.simdi(), y = omur.yetis(t); el.bekleyen(); if (t - t0 < 36e5) return null; const L = omur.ozet(t0, 6), s = (t - t0) / 36e5; if (!L.length) return null; return { bas: 'Sen yokken', alt: s < 20 ? `${SAYI[Math.round(s)] || Math.round(s)} saattir yoktun.` : s < 36 ? 'Bir gündür yoktun.' : `${SAYI[Math.round(s / 24)] || Math.round(s / 24)} gündür yoktun.`, L }; }
  function kart(d) { const k = $('yokken'), c = k.querySelector('.ic'); k.querySelector('h2').textContent = d.bas; k.querySelector('.say').textContent = buyukHarf(d.alt); c.textContent = ''; for (const o of d.L) { const p = document.createElement('p'), b = document.createElement('b'); b.textContent = buyukHarf(omur.once(o.t)); p.append(b, o.m); c.append(p); } k.hidden = false; $('yokkapat').focus({ preventScroll: true }); }
  const ONEM = /^(konuk|gitti|kumar|hırsız|yerleşti|küs|barış|tilki|çit|hasta|iyileşti|doğum|ölüm|düğün|temel|ev|kuzu|buzağı|yavru|gebe|sevda|aldatma|ayrılık|gidiş|dönüş|mektup|hasat|cinayet|onarım|ödendi)$/;
  function canliHaber(o) { if (omur.S.t < Date.now() + omur.kay - 6e4 || !ONEM.test(o.tur)) return; const n = $('not'); n.textContent = o.m; n.classList.add('on'); clearTimeout(konusma.nt); konusma.nt = setTimeout(() => n.classList.remove('on'), 9000); konusma.defterYaz(); }
  function buildUI() {
    kartlar(); $('yokkapat').onclick = () => { $('yokken').hidden = true; }; $('yokdefter').onclick = () => { $('yokken').hidden = true; konusma.sekme = 'olan'; if ($('defter').hidden) $('defterb').click(); else konusma.defterYaz(); };
    addEventListener('visibilitychange', () => { sakliyor.ömür(); omurT = 0; }); addEventListener('pagehide', () => sakliyor.ömür());
    const tog = (id, f) => { const b = $(id); b.onclick = async () => { const v = await f(); b.setAttribute('aria-pressed', !!v); }; };
    tog('gate', () => { ui.gate = !ui.gate; if (ui.gate) konusma.oldu('kapak'); return ui.gate; }); tog('roof', () => { ui.roof = !ui.roof; if (ui.roof) konusma.oldu('çatı'); return ui.roof; }); tog('sound', () => snd.toggle()); $('simdi').onclick = () => { const a = part(); time.canli = true; time.hour = saatNe(); gecis(a); refreshUI(); };
    $('wind').oninput = e => ui.wind = +e.target.value; $('hour').oninput = e => { const a = part(); time.canli = false; time.hour = +e.target.value % 24; konusma.oldu('saat'); gecis(a); }; $('px').onclick = () => { R.px = R.px >= 5 ? 2 : R.px + 1; sakla(); R.resize(); refreshUI(); };
    $('left').onclick = () => turn(1); $('right').onclick = () => turn(-1); $('home').onclick = () => { ui.sel = null; Object.assign(goal, { x: 0, y: 1.7, z: 0, zoom: 27, pitch: .56 }); refreshUI(); };
  }
  // mevsim, hava ve boya seçicileri
  let secYaz = () => { };
  function buildSecici() {
    const P = { mevsim: $('mevsimler'), havab: $('havalar'), birak: $('birakilar'), gorunum: $('gorunumler') }, ac = id => { for (const k in P) { P[k].hidden = k !== id || !P[k].hidden; $(k).setAttribute('aria-expanded', !P[k].hidden); } if (id && !el.secili) $('hint').classList.add('off'); };
    const dugme = (kap, ad, not, f, cls) => { const e = document.createElement('button'); e.type = 'button'; if (cls) e.className = cls; const b = document.createElement('b'); b.textContent = ad; e.append(b); if (not) { const i = document.createElement('i'); i.textContent = not; e.append(i); } e.onclick = () => { f(); sakla(); secYaz(); if (innerWidth <= 980) ac(); }; kap.append(e); return e; };
    const yaz0 = (id, t) => { $(id).lastElementChild.textContent = t; };
    const ay = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0, 1].map(a => [a, dugme(P.mevsim, AY.ad[a], AY.not[a], () => iklim.git(a))]), izle = dugme(P.mevsim, 'Yılı izle', 'iki dakika sürer', () => { iklim.akis = 'izle'; iklim.kendi = true; iklim.kalan = 6; }, 'genis'), ger = dugme(P.mevsim, 'Kendi zamanında', 'bir hafta bir mevsim', () => { const a = iklim.gercekAy(); iklim.git(Math.round(a) % 12); iklim.hedef = null; iklim.akis = 'gercek'; }, 'genis');
    for (const t of TARZ) dugme(P.gorunum, t.ad, t.not, () => { sakliyor.ömür(); sakla(); tarzSec(t.id); }).setAttribute('aria-pressed', t === tz); yaz0('gorunum', tz.ad); const hizY = P.gorunum.querySelector('[aria-pressed=true] i'); setInterval(() => { if (!P.gorunum.hidden && kalite.hiz) hizY.textContent = `${kalite.hiz} kare/sn, netlik %${Math.round(R.kal * 100)}`; }, 500); if (!tz.eski) { document.body.classList.add('yeni'); for (const k of ['renk', 'px']) $(k).hidden = true; }
    const kendi = dugme(P.havab, 'Kendi hâline bırak', 'mevsimine göre değişsin', () => { iklim.kendi = true; iklim.kalan = 0; }, 'tum'), hv = HAVA.map(h => [h.id, dugme(P.havab, h.ad, '', () => iklim.sec(h.id))]);
    const bas = (e, v) => { if (e.getAttribute('aria-pressed') !== String(!!v)) e.setAttribute('aria-pressed', !!v); }, yaz = (id, t) => { const l = $(id).lastElementChild; if (l.textContent !== t) l.textContent = t; };
    for (const [n, ad] of [[5, '5 yıl sonrası'], [20, '20 yıl sonrası']]) dugme(P.mevsim, ad, 'torunlara göz at', () => { if (!omur.yedek) konusma.sy0 = konusma.sira.slice(); konusma.iptal(); const L = omur.ileri(n); halk.esle(true); kart({ bas: `${n === 5 ? 'Beş' : 'Yirmi'} yıl sonra`, alt: 'Bu bir bakış, kaydedilmez. Bugüne dönünce ada bıraktığın gibi durur.', L }); }, 'ileri');
    const don = dugme(P.mevsim, 'Bugüne dön', 'ileri sarmayı bırak', () => { konusma.iptal(); omur.geri(); if (konusma.sy0) konusma.sira = konusma.sy0; konusma.sy0 = null; halk.esle(true); }, 'tum');
    for (const [t, ad] of Object.entries(ELLER)) dugme(P.birak, buyukHarf(ad), '', () => { el.secili = t; const h = $('hint'); h.textContent = `${buyukHarf(ek.i(ad))} nereye bırakayım? Adada bir yere dokun.`; h.classList.remove('off'); if (innerWidth <= 980) menu(false); }); kapa = () => ac(); let mv = innerWidth > 980; try { const s = localStorage.getItem('degirmen-menu'); if (s && innerWidth > 980) mv = s === '1'; } catch { } $('menub').onclick = () => { const v = !document.body.classList.contains('menu'); menu(v); try { localStorage.setItem('degirmen-menu', v ? '1' : '0'); } catch { } }; menu(mv);
    secYaz = () => { don.hidden = !omur.yedek; yaz('mevsim', AY.ad[iklim.no]); yaz('havab', iklim.hava.ad); yaz('renk', RENK[renk.secili].ad); for (const [a, e] of ay) bas(e, a === (iklim.hedef ?? iklim.no)); bas(izle, iklim.akis === 'izle'); bas(ger, iklim.akis === 'gercek'); bas(kendi, iklim.kendi); for (const [h, e] of hv) bas(e, h === iklim.hava.id); };
    for (const k in P) $(k).onclick = () => ac(k); const boyaD = () => { if (!tz.eski) return; renk.sec(1 - renk.secili); sakla(); secYaz(); for (const p of folk) portrait(p.el.querySelector('canvas'), p); }; $('renk').onclick = boyaD;
    addEventListener('keydown', e => { if (e.key === 'Escape') ac(); else if (!e.target.matches?.('input') && e.key.toLowerCase() === 't') boyaD(); else if (e.key.toLowerCase() === 'm') ac('mevsim'); else if (e.key.toLowerCase() === 'h') ac('havab'); }); canvas.addEventListener('pointerdown', () => ac()); secYaz();
  }
  const turn = s => { const q = Math.PI / 4; goal.yaw = (Math.round(goal.yaw / q) + s) * q; };
  const PART = [[5, 'gece'], [7, 'şafak'], [11, 'sabah'], [14, 'öğle'], [17, 'ikindi'], [19, 'akşamüstü'], [21.8, 'akşam'], [25, 'gece']];
  function refreshUI() { if (ui.sel?.gizli && !ui.sel.ev) ui.sel = null; const h = time.hour, m = Math.floor(h * 60 / 5) * 5; $('clock').textContent = `${String(m / 60 | 0).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}, ${PART.find(p => h < p[0])[1]}`; $('hava').textContent = iklim.yazi() + (omur.yedek ? `, ${Math.round(omur.kay / YIL)} yıl sonrası` : ''); $('simdi').setAttribute('aria-pressed', !!time.canli); secYaz(); if (document.activeElement !== $('hour')) $('hour').value = h; $('px').lastElementChild.textContent = R.px + '×'; for (const p of folk) { if (!p.lab) continue; const t = p.label; if (p.lab.textContent !== t) p.lab.textContent = t; p.el.setAttribute('aria-pressed', ui.sel === p); } }
  function tag() { const s = ui.sel, t = $('tag'); if (!s || konusma.konusan === s) { t.hidden = true; return; } t.hidden = false; const [x, y] = R.toScreen(_v.set(s.x, s.y + (s.lie ? .7 : 1.95 * s.s), s.z)); t.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`; const l = s.name + ': ' + s.label; if (t.firstElementChild.textContent !== l) t.firstElementChild.textContent = l; }

  // ---- fare / dokunma ----
  const ptr = new Map; let mode = null, moved = 0, pinch = 0, hx = 0, hy = 0;
  const O = new V3, Q = new V3;
  function ground(cx, cy) { R.ray(cx, cy, O); const f = U.uFwd.value; for (let t = 20; t < 90; t += .12) { Q.copy(O).addScaledVector(f, t); if (Math.abs(Q.x) > 13 || Math.abs(Q.z) > 13) continue; if (house.cut < .4 && inR(HOUSE, Q.x, Q.z, .2) && Q.y < HOUSE.eave + 3.6 * (1 - Math.abs(Q.z + 4.3) / 3)) return { t, x: Q.x, y: Q.y, z: Q.z, house: true }; const w = water.sample(Q.x, Q.z); if (Q.y < w.y) return { t, x: Q.x, y: w.y, z: Q.z, wet: w.d > .06 }; } return null; }
  const ortho = (x, y, z) => { _v.set(x, y, z).sub(O); const f = U.uFwd.value, t = _v.dot(f); return [_v.addScaledVector(f, -t).length(), t]; };
  function pickAt(cx, cy, touch) {
    const g = ground(cx, cy), far = (g ? g.t : 200) + .9, pad = touch ? .22 : .08; let best = null, bd = 1e9; const tryIt = (d, t, r, o) => { if (d < r + pad && t < far && d / (r + pad) + t * .02 < bd) { bd = d / (r + pad) + t * .02; best = o; } };
    for (const p of folk) if (p.root.visible) { const [d, t] = ortho(p.x, p.y + .85 * p.s, p.z); tryIt(d, t, .5 * p.s, { person: p }); } for (const c of critters) if (c.kind !== 'balık' && !c.gizli) { const [d, t] = ortho(c.x, c.y + c.air + c.boy * c.olcek * .5, c.z); tryIt(d, t, c.r, { critter: c }); }
    for (const it of dyn.items) if (it.m.visible) { const p = it.m.position, [d, t] = ortho(p.x, p.y, p.z); tryIt(d, t, it.r, { item: it }); } for (const c of phys.cloths) for (const i of c.ids) { const [d, t] = ortho(phys.x[i], phys.y[i], phys.z[i]); tryIt(d, t, .14, { part: i }); }
    if (!best) { const [d, t] = ortho(wheel.x, wheel.y, wheel.z); if (d < 1.5 && t < far + 1) best = { wheel: true }; } if (!best || best.wheel) for (const [id, r] of tree.clusters) { const p = tree.nodes[id].pos, [d, t] = ortho(p.x, p.y, p.z); if (d < r && t < far) { best = { tree: true }; break; } } return { hit: best, g };
  }
  const grabMove = (cx, cy) => { const G = phys.grab; R.ray(cx, cy, O); Q.copy(O).addScaledVector(U.uFwd.value, G.t); G.tx = Q.x; G.ty = Math.max(Q.y, Math.abs(Q.x) < 13 && Math.abs(Q.z) < 13 ? landS(Q.x, Q.z) + .1 : -9); G.tz = Q.z; };
  canvas.addEventListener('pointerdown', e => {
    canvas.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; if (!el.secili) $('hint').classList.add('off'); if (ptr.size === 2) { mode = 'pinch'; phys.grab = null; const [a, b] = [...ptr.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); return; }
    if (e.button === 2 || e.shiftKey) { mode = 'pan'; return; } const { hit } = pickAt(e.clientX, e.clientY, e.pointerType !== 'mouse'); mode = 'orbit';
    if (hit && (hit.item || hit.part !== undefined)) { const it = hit.item; if (it?.apple) dyn.release(it); const ids = it?.b ? it.b.ids : [it ? it.p : hit.part], c = it ? it.m.position : { x: phys.x[ids[0]], y: phys.y[ids[0]], z: phys.z[ids[0]] }, [, t] = ortho(c.x, c.y, c.z), off = {}; for (const i of ids) off[i] = [phys.x[i] - c.x, phys.y[i] - c.y, phys.z[i] - c.z]; phys.grab = { ids, off, ad: it?.name, t: t - .15, tx: c.x, ty: c.y, tz: c.z }; mode = 'grab'; canvas.style.cursor = 'grabbing'; grabMove(e.clientX, e.clientY); }
  });
  canvas.addEventListener('pointermove', e => {
    const p = ptr.get(e.pointerId), x = e.clientX, y = e.clientY;
    if (!p) { if (e.pointerType === 'mouse') { const g = ground(x, y); if (g && !g.house) { const r = U.uRight.value, u = U.uFwd.value, mx = x - hx, my = y - hy, dx = r.x * mx - u.x * my, dz = r.z * mx - u.z * my, l = Math.hypot(dx, dz); if (g.wet) { if (l > 3) water.splash(g.x, g.z, .22, Math.min(.03, l * .0016)); } else if (l > 1) field.press(g.x, g.z, .7, Math.min(150, l * 9), dx / l, dz / l); } hx = x; hy = y; const h = pickAt(x, y).hit; canvas.style.cursor = h ? (h.item || h.part !== undefined ? 'grab' : 'pointer') : 'default'; } return; }
    const dx = x - p[0], dy = y - p[1]; ptr.set(e.pointerId, [x, y]); moved += Math.abs(dx) + Math.abs(dy);
    if (mode === 'grab') grabMove(x, y); else if (mode === 'orbit' && moved > 5) { goal.yaw -= dx * .0075; goal.pitch = clamp(goal.pitch + dy * .004, .24, 1.1); } else if (mode === 'pan') pan(dx, dy); else if (mode === 'pinch' && ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); goal.zoom = clamp(goal.zoom * pinch / d, 7, 42); pinch = d; pan(dx / 2, dy / 2); ui.auto = false; }
  });
  function pan(dx, dy) { if (ui.sel) { ui.sel = null; refreshUI(); } const s = R.upp / R.cssPx, r = U.uRight.value, f = U.uFwd.value, k = dy * s / Math.sin(R.pitch), l = Math.hypot(f.x, f.z); goal.x = clamp(goal.x - r.x * dx * s + f.x / l * k, -13, 13); goal.z = clamp(goal.z - r.z * dx * s + f.z / l * k, -13, 13); }
  const up = e => {
    if (!ptr.has(e.pointerId)) return; ptr.delete(e.pointerId); if (mode === 'grab') { konusma.birakildi(phys.grab); phys.grab = null; canvas.style.cursor = 'grab'; }
    if (mode === 'orbit' && moved < 6 && e.type === 'pointerup') { const { hit, g } = pickAt(e.clientX, e.clientY, e.pointerType !== 'mouse'); if (el.secili) { const h = $('hint'), m = g ? g.house ? 'Evin içine olmaz, dışarıya bir yere dokun.' : el.uygun(g.x, g.z) : 'Adanın üstüne dokun.'; if (m) h.textContent = m; else { el.yeni(el.secili, g.x, g.z); el.secili = null; h.textContent = 'Bıraktın. Bakalım biri görünce ne yapacak.'; h.classList.remove('off'); setTimeout(() => { if (!el.secili) h.classList.add('off'); }, 5000); } } else if (hit?.person) select(hit.person); else if (hit?.critter) { hit.critter.scare = 1; if (ui.sel !== hit.critter) select(hit.critter); } else if (hit?.tree) { konusma.oldu('ağaç'); tree.shake = .9; const a = dyn.apples.filter(a => a.hang && a.grow > .8 && a.m.visible); for (let i = 0; i < 3 && a.length; i++) dyn.release(a.splice(Math.random() * a.length | 0, 1)[0]); snd.tone(300, .3, .05, 'sawtooth', 120); } else if (hit?.wheel) wheel.w += 2.4; else if (g?.wet) { water.splash(g.x, g.z, .5, .16); fx.splash(g.x, g.y, g.z, 4); } else if (g && !g.house) field.press(g.x, g.z, 1.6, 700); else if (!g && ui.sel) select(ui.sel); else if (g?.house) { ui.roof = !ui.roof; $('roof').setAttribute('aria-pressed', ui.roof); } }
    if (!ptr.size) mode = null; else mode = 'orbit';
  };
  // iki parmak yalnız adayı yakınlaştırsın, sayfayı büyütmesin
  for (const t of ['gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(t, e => e.preventDefault(), { passive: false });
  document.addEventListener('touchmove', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('contextmenu', e => e.preventDefault());
  canvas.addEventListener('wheel', e => { e.preventDefault(); goal.zoom = clamp(goal.zoom * Math.exp(clamp(e.deltaY, -120, 120) * .0016), 7, 42); }, { passive: false });
  addEventListener('keydown', e => { if (e.target.matches?.('input')) return; const k = e.key.toLowerCase(); if (k === 'd') $('defterb').click(); else if (k === 'q') turn(1); else if (k === 'e') turn(-1); else if (k === 'escape' && ui.sel) select(ui.sel); else if (k === 'r') iklim.sec(iklim.hava.yag ? 'acik' : 'yagmur'); else if (k === 'c') $('roof').click(); });

  if (matchMedia('(pointer: coarse)').matches) $('hint').textContent = 'Sürükle: döndür. İki parmak: yaklaş. Sandığı, elmayı, çamaşırı tut ve fırlat. Suya, ağaca dokun.';
  const fail = m => { const l = $('load'); if (l) l.textContent = m; };
  setTimeout(() => { try { boot(); } catch (e) { console.error(e); fail('Sahne açılamadı: tarayıcında WebGL 2 kapalı olabilir. Donanım hızlandırmayı açıp sayfayı yenile.'); } }, 30);
}
