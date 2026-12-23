import { Engine, LAYERS, hex } from './engine.js';
import { FACE_VS, FACE_FS, grid } from './face.js';
import { Tools } from './tools.js';
import { WOMEN, CATS, FINS, LIGHTS } from './products.js';

const $ = i => document.getElementById(i), D = 'data/', clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k, ease = (dt, s) => 1 - Math.exp(-dt * s), lin = h => hex(h).map(v => v ** 2.2);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, wide = () => innerWidth >= 860;
const st = { cat: CATS[7], item: { base: 2, brow: 2, eye: 1, liner: 1, lash: 0, cheek: 0, glow: 0, lip: 0, clean: 0 }, fin: 1, light: LIGHTS[0], on: false, card: false, used: {}, woman: null };
let eng, tools, mesh, P, W, sprites, cur = null, busy = false;

// ---------- loading
const pic = async u => { const r = await fetch(D + u); if (!r.ok) throw Error(u); return createImageBitmap(await r.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); };
async function woman(id) {
  const [m, ...im] = await Promise.all([fetch(`${D}${id}/meta.json`).then(r => r.json()), ...['open.jpg', 'shut.jpg', 'lopen.jpg', 'lshut.jpg', 'geo.png', 'mask.png', 'zone.png'].map(f => pic(`${id}/${f}`))]);
  const gl = eng.gl; if (W) for (const k of ['open', 'shut', 'lopen', 'lshut', 'geo', 'mask', 'zone', 'lid']) gl.deleteTexture(W[k]);
  const c = document.createElement('canvas'); c.width = 96; c.height = 144; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im[4], 0, 0, 96, 144); const dp = x.getImageData(0, 0, 96, 144).data;
  W = eng.woman = { ...m, id, rows: m.lid, iw: im[0].width, open: eng.image(im[0], true), shut: eng.image(im[1]), lopen: eng.image(im[2]), lshut: eng.image(im[3]), geo: eng.image(im[4]), mask: eng.image(im[5]), zone: eng.image(im[6]), lid: eng.floats(64, 2, new Float32Array(m.lid.flat().map(v => v - m.lid[32][0]))), lidY: m.lid[32][0], eye: m.eye.flat(), depth: (u, v) => dp[(clamp(v * 144 | 0, 0, 143) * 96 + clamp(u * 96 | 0, 0, 95)) * 4 + 2] / 255 };
  im.forEach(i => i.close()); eng.clear(); eng.undoStack.length = 0; st.woman = id; st.used = {}; st.item.base = WOMEN[id].base; views(); view.k = 0; $('undo').disabled = true;
}
async function loadTools() { sprites = await fetch(D + 'tools.json').then(r => r.json()); await Promise.all(Object.entries(sprites).map(async ([k, s]) => { const b = await pic(`ui/${k}.webp`); const gl = eng.gl; gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); const c = document.createElement('canvas'); c.width = b.width; c.height = b.height; c.getContext('2d').drawImage(b, 0, 0); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); eng.par(gl.LINEAR_MIPMAP_LINEAR); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); tools.tx[k] = { t, asp: s.asp, an: s.an }; })); }

// ---------- framing: units are image heights, x scaled by the photo's aspect
let CW = 1, CH = 1, dpr = 1, q = { s: 1, t: 0, n: 0 }; const view = { x: .5, y: .5, k: 0, zoom: 1, px: 0, py: 0 }; let V = {};
function views() { const e = W.eye, ey = (W.rows[32][0] + W.rows[96][0]) / 2, l = W.lipBox; V = { face: [W.mid, (W.top + W.chin) / 2 + .01, (W.chin - W.top) * 1.30, .74], eyes: [W.mid, ey - .012, .24, Math.abs(e[1] - e[5]) * 1.30], lips: [W.mid, (l[1] + l[3]) / 2, .17, (l[2] - l[0]) * 1.75], all: [W.mid, .46, .96, .98] }; }
function size() { const c = $('gl'), s = c.parentElement; s.style.bottom = !wide() && st.on && !st.card ? $('tray').offsetHeight + 'px' : '0'; const r = s.getBoundingClientRect(); CW = r.width; CH = r.height; dpr = Math.min(devicePixelRatio || 1, 2.5) * q.s; if (window.__dpr) dpr = window.__dpr; c.width = Math.round(CW * dpr); c.height = Math.round(CH * dpr); }
function frameView(dt) {
  const v = V[st.card || !st.on ? 'all' : st.cat.view], vh = CH, kmin = Math.max(vh / .99, CW / W.asp / .97), k = clamp(Math.min(vh / v[2], CW / (v[3] * W.asp), v === V.face || v === V.all ? 9e9 : 2300) * view.zoom, kmin, 5200);
  const e = view.k ? (calm ? 1 : ease(dt, 4.5)) : 1; view.k = Math.exp(lerp(Math.log(view.k || k), Math.log(k), e)); const hx = CW / 2 / view.k / W.asp, hv = vh / 2 / view.k; const m = .012;
  const tx = clamp(v[0] + view.px, hx + m, 1 - hx - m), ty = clamp(v[1] + view.py, hv + .006, 1 - hv - .006); view.x = lerp(view.x, tx, e); view.y = lerp(view.y, ty, e); view.x = clamp(view.x, hx, 1 - hx); view.y = clamp(view.y, hv, 1 - hv);
  view.hx = hx; view.hy = CH / 2 / view.k; view.cy = view.y;
}
const pose = { yaw: 0, pit: 0, rol: 0, br: 0, ty: 0, tp: 0 };
function toFace(x, y) { let u = view.x + (x / CW * 2 - 1) * view.hx, v = view.cy + (y / CH * 2 - 1) * view.hy; const X = (u - .5) * W.asp, Y = v - .62, c = Math.cos(pose.rol), s = Math.sin(pose.rol), a = c * X + s * Y, b = -s * X + c * Y; let p = [u, v]; for (let i = 0; i < 3; i++) { const d = W.depth(...p) - .55; p = [(a - pose.yaw * d * .16) / W.asp + .5, b - pose.pit * d * .16 + .62]; } return p; }
function toScreen(u, v) { const d = W.depth(u, v) - .55; let X = (u - .5) * W.asp + pose.yaw * d * .16, Y = v - .62 + pose.pit * d * .16; const c = Math.cos(pose.rol), s = Math.sin(pose.rol); [X, Y] = [c * X - s * Y, s * X + c * Y]; return [((X / W.asp + .5 - view.x) / view.hx + 1) / 2 * CW, ((Y + .62 - view.cy) / view.hy + 1) / 2 * CH]; }

// ---------- pointer
const ptr = { ids: new Map(), on: false, x: 0, y: 0, sx: 0, sy: 0, uv: null, last: null, idle: 9, sp: 0, touch: false, pan: false, hover: false }, cv = $('gl');
const lift = () => ptr.touch ? 46 : 0;                                          // on a phone the tip works just above the finger
cv.addEventListener('pointerdown', e => {
  if (!st.on || st.card || busy) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch { } const r = cv.getBoundingClientRect(); ptr.ids.set(e.pointerId, [e.clientX - r.left, e.clientY - r.top]); ptr.touch = e.pointerType === 'touch'; sound.init();
  if (ptr.ids.size > 1) { if (ptr.on) finish(ptr.moved < 12); ptr.on = false; ptr.pan = true; ptr.pin = null; return; }
  ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top - lift(); ptr.sx = ptr.x; ptr.sy = ptr.y; ptr.last = null; ptr.moved = 0; ptr.on = true; ptr.fresh = true; ptr.first = true; $('tip').textContent = '';
});
cv.addEventListener('pointermove', e => {
  const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (ptr.ids.has(e.pointerId)) ptr.ids.set(e.pointerId, [x, y]);
  if (ptr.ids.size > 1) { const [a, b] = [...ptr.ids.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (ptr.pin) { view.zoom = clamp(view.zoom * d / ptr.pin.d, .5, 4); view.px -= (m[0] - ptr.pin.m[0]) / view.k / W.asp; view.py -= (m[1] - ptr.pin.m[1]) / view.k; } ptr.pin = { d, m }; return; }
  ptr.hover = true; ptr.x = x; ptr.y = y - lift();
});
const up = e => { ptr.ids.delete(e.pointerId); if (!ptr.ids.size) { if (ptr.on) finish(); ptr.on = ptr.pan = false; } };
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('pointerleave', () => { if (!ptr.on) ptr.hover = false; });
cv.addEventListener('wheel', e => { if (!st.on) return; e.preventDefault(); view.zoom = clamp(view.zoom * Math.exp(-e.deltaY * .0012), .5, 4); }, { passive: false });
addEventListener('deviceorientation', e => { if (e.gamma == null) return; ptr.gy = clamp(e.gamma / 40, -1, 1); });

const push = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, u: .5, v: .5 };
function stroke(a, b, dt) {
  const c = st.cat, it = c.items[st.item[c.id]], near = c.kind === 1 ? 1 : 1, r = c.r * near, f = 1 - Math.pow(1 - c.flow, clamp(dt * 60, .4, 2.5));
  const names = c.erase ? LAYERS : [c.layer]; if (ptr.fresh) { eng.snapshot(names, { used: { ...st.used } }); ptr.fresh = false; $('undo').disabled = false; }
  // several dabs along the way keep fast strokes even
  if (c.erase) { for (const n of LAYERS) eng.stroke(n, W, a, b, { r, flow: f, hard: c.hard, kind: 5, erase: true, sym: true, chan: n === 'aux' ? [1, 1, 1, 0] : null }); return; }
  eng.stroke(c.layer, W, a, b, { r, flow: f, hard: c.hard, grain: c.grain, kind: c.kind, sym: true, chan: c.chan, cols: Array.isArray(it[1]) ? it[1] : [it[1]] });
}
function finish(cancel) { const c = st.cat; if (cancel && !ptr.fresh) { const s = eng.undo(); if (s) st.used = s.note.used; } else if (!ptr.fresh) { if (c.erase) { } else st.used[c.id] = [st.item[c.id], st.fin]; } marks(); $('undo').disabled = !eng.undoStack.length; }

// ---------- brush sound
const sound = { init() { if (this.c) { this.c.resume?.(); return; } try { const c = this.c = new (window.AudioContext || window.webkitAudioContext)(), b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = c.createBufferSource(); s.buffer = b; s.loop = true; this.f = c.createBiquadFilter(); this.f.type = 'bandpass'; this.f.Q.value = .7; this.g = c.createGain(); this.g.gain.value = 0; s.connect(this.f).connect(this.g).connect(c.destination); s.start(); } catch { this.c = null; } }, set(v) { if (!this.c) return; this.f.frequency.setTargetAtTime((st.cat.sound || 1200) * (.8 + v * .5), this.c.currentTime, .04); this.g.gain.setTargetAtTime(v * .05, this.c.currentTime, .05); } };

// ---------- light and life
const mix = (a, b, k) => Array.isArray(a) ? a.map((v, i) => lerp(v, b[i], k)) : lerp(a, b, k); let L = { ...LIGHTS[0] };
const life = { t: 0, bl: [0, 0], next: 2.4, b: 0, shut: 0 };
function update(dt) {
  life.t += dt; const t = life.t, c = st.cat; frameView(dt);
  for (const k of ['k', 'key', 'amb', 'dir', 'rim', 'rimd', 'back', 'expo', 'grade']) L[k] = mix(L[k], st.light[k], calm ? 1 : ease(dt, 3.2));
  const hx = ptr.on ? 0 : ptr.gy ?? (ptr.hover ? (ptr.x / CW - .5) * 1.1 : 0), am = st.card ? 1.6 : st.on ? .55 : 1; if (!calm) { pose.yaw += ((hx * .10 + Math.sin(t * .41) * .045) * am - pose.yaw) * ease(dt, 2.2); pose.pit += (Math.sin(t * .53 + 1) * .022 * am - pose.pit) * ease(dt, 2.2); pose.rol = Math.sin(t * .29) * .0030 * am; pose.br = Math.sin(t * 1.35); }
  // eyes: natural blinks, and they stay shut while the lids are being worked on
  if (ptr.on) ptr.idle = 0; else ptr.idle += dt; const work = st.on && !st.card && (c.id === 'eye' || c.id === 'liner') && ptr.idle < .9; life.next -= dt; if (life.next < 0) { life.next = 2.4 + Math.random() * 3.8; life.b = 1; } life.b = Math.max(0, life.b - dt * 4.6); const bl = life.b > 0 ? Math.pow(Math.sin(Math.min(1, (1 - life.b) * 1.15) * Math.PI), .8) : 0;
  life.shut += ((work ? 1 : 0) - life.shut) * ease(dt, work ? 14 : 9); if (life.shut > .985 && work) life.shut = 1; const b = Math.max(bl, life.shut); life.bl = window.__lid != null ? [window.__lid, window.__lid] : [b, b];
  // hand
  let vx = 0, vy = 0; const over = st.on && !st.card && !ptr.pan;
  if (ptr.on) {
    const s = ptr.first ? 1 : c.id === 'liner' ? ease(dt, 16) : ease(dt, 34), ox = ptr.sx, oy = ptr.sy; ptr.sx += (ptr.x - ptr.sx) * s; ptr.sy += (ptr.y - ptr.sy) * s; vx = (ptr.sx - ox) / dt; vy = (ptr.sy - oy) / dt; ptr.moved += Math.hypot(ptr.sx - ox, ptr.sy - oy); const uv = toFace(ptr.sx, ptr.sy); if (ptr.last) stroke(ptr.last, uv, dt); ptr.last = uv; ptr.uv = uv; ptr.sp = lerp(ptr.sp, Math.hypot(vx, vy), .3); ptr.first = false;
    push.u = uv[0]; push.v = uv[1]; const g = (c.pull || 1) * .00006, lim = .010 * (c.view === 'face' ? 1 : .55); push.tx = clamp(vx * g / (view.k / 900), -lim, lim); push.ty = clamp(vy * g / (view.k / 900), -lim, lim);
    if (c.dust && ptr.sp > 60 && Math.random() < .55) { const it = c.items[st.item[c.id]][1], p = lin(Array.isArray(it) ? it[0] : it).map(v => Math.pow(v, 1 / 2.2)); tools.emit(ptr.sx, ptr.sy, vx, vy, p, c.dust); }
  } else { ptr.sp *= .85; push.tx = push.ty = 0; ptr.sx = ptr.x; ptr.sy = ptr.y; }
  for (let i = 0; i < 3; i++) { const h = dt / 3; push.vx += ((push.tx - push.x) * 420 - push.vx * 15) * h; push.vy += ((push.ty - push.y) * 420 - push.vy * 15) * h; push.x += push.vx * h; push.y += push.vy * h; }
  const vh = CH, rest = [CW * .84, vh * .80], g = over && (ptr.on || (ptr.hover && !ptr.touch && ptr.y < vh)) ? [ptr.on ? ptr.sx : ptr.x, ptr.on ? ptr.sy : ptr.y] : rest; tools.show = lerp(tools.show, over ? 1 : 0, ease(dt, 9)); tools.step(dt, ...g, ptr.on, ptr.sp, ptr.on && ptr.touch && ptr.moved < 1); const want = (c.tool.ang + clamp((g[0] / CW - .5) * 22, -12, 12)) * Math.PI / 180; tools.ang = lerp(tools.ang, want, ease(dt, 8)); sound.set(ptr.on ? clamp(ptr.sp / 700, 0, 1) : 0);
}
function draw(dt) {
  const gl = eng.gl, c = st.cat, F = FINS[st.used.lip ? (st.cat.id === 'lip' ? st.fin : st.used.lip[1]) : st.fin][2], it = i => { const k = CATS.find(x => x.id === i); return k.items[st.cat.id === i ? st.item[i] : (st.used[i]?.[0] ?? st.item[i])]; }, ey = it('eye')[2], li = it('liner');
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); gl.disable(gl.BLEND); gl.clearColor(.4, .38, .36, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.bindVertexArray(mesh.v);
  eng.use(P, { uView: [view.x, view.cy, view.hx, view.hy], uPose: [pose.yaw, pose.pit, pose.rol, pose.br], uAsp: [W.asp, 1], tGeo: W.geo, tOpen: W.open, tShut: W.shut, tLashO: W.lopen, tLashS: W.lshut, tMask: W.mask, tZone: W.zone, tLid: W.lid, uEye: W.eye, uLidY: W.lidY, uBand: W.band, uLod: Math.max(0, Math.log2(W.iw / W.asp / (view.k * dpr)) - .2), uMid: W.mid,
    tBase: eng.L.base.t, tCheek: eng.L.cheek.t, tGlow: eng.L.glow.t, tEye: eng.L.eye.t, tLip: eng.L.lip.t, tAux: eng.L.aux.t, uBlink: life.bl, uRes: [1536 * W.asp * 1.5, 1536 * 1.5], uPushP: [push.u, push.v], uPush: [push.x / W.asp, push.y], uPushR: Math.max(.03, c.r * 1.5), uBefore: st.before ? 1 : 0, uTime: life.t, uLref: [W.lumSkin, W.lumLip, 1 / W.lumSkin], uSkin: W.skin,
    uLashC: lin(it('lash')[1]), uLinerC: lin(li[1]), uLiner: li[2], uBrowC: lin(it('brow')[1]), uLipFin: F, uEyeFin: [0, ey[1], ey[2], 0], uKeyD: L.dir, uKeyC: L.key, uAmbC: L.amb, uRimD: L.rimd, uRimC: L.rim, uKeyK: L.k, uExpo: L.expo, uGrade: L.grade, uPoseV: [pose.yaw * 2.4, pose.pit * 2.4], uBack: L.back, uBackK: 1 });
  gl.drawArrays(gl.TRIANGLES, 0, mesh.n);
  const i = c.items[st.item[c.id]][1]; tools.draw(CW, CH, dpr, c, c.tool.len * clamp(view.k, 560, 1500) * .92, c.tool.tip, Array.isArray(i) ? i[0] : i, L.key.map((v, j) => lerp(1, v * .62 + L.amb[j] * .9, L.k)), dt, life.t);
}
let prev = 0;
function frame(now) { if (window.__hold) return; requestAnimationFrame(frame); const raw = now - prev, dt = clamp(raw / 1000, .001, .05); prev = now; if (!W || busy) return; update(dt); draw(dt); q.t += raw; if (++q.n === 45) { const a = q.t / 45; q.t = q.n = 0; if (a > 25 && q.s > .5 && !window.__dpr) { q.s *= .85; size(); } } }

// ---------- interface
const one = i => Array.isArray(i) ? i[0] : i;
$('cats').innerHTML = CATS.map(c => `<button id="c-${c.id}" aria-pressed="false"><span class="p"><img src="${D}ui/p_${c.id}.webp" alt=""></span><span class="n">${c.name}</span></button>`).join('');
CATS.forEach(c => $('c-' + c.id).onclick = () => pick(c));
$('lights').innerHTML = LIGHTS.map(l => `<button id="l-${l.id}" aria-pressed="false">${l.name}</button>`).join(''); LIGHTS.forEach(l => $('l-' + l.id).onclick = () => light(l));
function light(l) { st.light = l; LIGHTS.forEach(x => $('l-' + x.id).setAttribute('aria-pressed', x === l)); }
function pick(c, quiet) { st.cat = c; view.zoom = 1; view.px = view.py = 0; CATS.forEach(x => $('c-' + x.id).setAttribute('aria-pressed', x === c)); const b = $('c-' + c.id), r = $('cats'); r.scrollTo({ left: b.offsetLeft - (r.clientWidth - b.offsetWidth) / 2, behavior: quiet || calm ? 'auto' : 'smooth' }); shades(); }
function shades() {
  const c = st.cat, k = st.item[c.id]; $('kind').textContent = c.name; $('shade').textContent = c.erase ? 'Sildiğin yer çıplak tene döner' : c.items[k][0]; const s = $('shades'); s.className = c.erase ? 'none' : c.id === 'eye' ? 'quad' : '';
  s.innerHTML = c.erase ? '' : c.items.map((i, n) => `<button id="s-${n}" aria-pressed="${n === k}" aria-label="${i[0]}" style="--c:${one(i[1])};${Array.isArray(i[1]) ? `--c1:${i[1][1]};--c2:${i[1][2]};--c3:${i[1][3]};` : ''}--t:url(${new URL(`${D}ui/x_${c.tex}.webp`, location.href)})"><i></i></button>`).join(''); c.items.forEach((_, n) => { if ($('s-' + n)) $('s-' + n).onclick = () => { st.item[c.id] = n; [...s.children].forEach((b, m) => b.setAttribute('aria-pressed', m === n)); $('shade').textContent = c.items[n][0]; if (st.used[c.id] && c.chan) st.used[c.id][0] = n; }; });
  $('fins').innerHTML = c.fins ? FINS.map((f, n) => `<button id="f-${n}" aria-pressed="${n === st.fin}">${f[1]}</button>`).join('') : ''; if (c.fins) FINS.forEach((_, n) => $('f-' + n).onclick = () => { st.fin = n; if (st.used.lip) st.used.lip[1] = n; shades(); });
}
function marks() { CATS.forEach(c => $('c-' + c.id).classList.toggle('done', !!st.used[c.id])); }
$('undo').onclick = () => { const s = eng.undo(); if (s) st.used = s.note.used; marks(); $('undo').disabled = !eng.undoStack.length; };
const bf = $('before'), hold = v => e => { e.preventDefault(); st.before = v; bf.setAttribute('aria-pressed', v); }; bf.addEventListener('pointerdown', hold(true)); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) bf.addEventListener(n, hold(false)); bf.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') hold(true)(e); }); bf.addEventListener('keyup', hold(false));
$('done').onclick = () => { st.card = true; document.body.className = 'on card'; view.zoom = 1; view.px = view.py = 0; $('cname').textContent = WOMEN[st.woman].name; const o = CATS.filter(c => st.used[c.id]); $('credits').innerHTML = o.length ? o.map(c => { const [i, f] = st.used[c.id], x = c.items[i]; return `<li><i style="background:${one(x[1])}"></i><span>${c.name}</span><b>${x[0]}${c.fins ? ', ' + FINS[f][1].toLocaleLowerCase('tr') : ''}</b></li>`; }).join('') : '<li><span>Makyajsız</span><b>Doğal hâli</b></li>'; size(); };
$('back').onclick = () => { st.card = false; document.body.className = 'on'; size(); }; $('other').onclick = () => { st.card = false; st.on = false; document.body.className = ''; size(); };
$('who').innerHTML = Object.entries(WOMEN).map(([id, w]) => `<button id="w-${id}" aria-label="${w.name}"><img src="${D}${id}/cover.jpg" alt=""><span>${w.name}</span></button>`).join('');
Object.keys(WOMEN).forEach(id => $('w-' + id).onclick = async () => {
  if (busy) return; busy = true; const b = $('w-' + id); b.classList.add('go'); $('who').classList.add('going'); try { await Promise.all([st.woman === id ? 0 : woman(id), new Promise(r => setTimeout(r, calm ? 0 : 620))]); st.on = true; document.body.className = 'on'; size(); pick(st.cat, true); marks(); update(.016); draw(.016); if (!st.seen) { st.seen = 1; $('tip').textContent = 'Parmağını yüzünde gezdir'; } } catch (e) { $('err').textContent = 'Fotoğraflar yüklenemedi. Bağlantını kontrol edip tekrar dokun.'; console.error(e); }
  busy = false; b.classList.remove('go'); $('who').classList.remove('going');
});
try {
  eng = new Engine(cv); tools = new Tools(eng); mesh = eng.vao(grid()); P = eng.prog('face', FACE_VS, FACE_FS); size(); addEventListener('resize', size); new ResizeObserver(size).observe($('tray')); light(LIGHTS[0]); pick(st.cat, true); loadTools().catch(e => console.error(e)); requestAnimationFrame(frame);
  cv.addEventListener('webglcontextlost', () => { $('err').textContent = 'Grafik belleği boşaldı. Sayfayı yenile.'; });
} catch (e) { console.error(e); $('err').textContent = 'Bu tarayıcı WebGL 2 desteklemiyor. Güncel Chrome veya Safari ile aç.'; }
window.__g = { st, eng, view, ptr, life, pose, tools, CATS, LIGHTS, update, draw, pick, light, stroke, toScreen, toFace, finish, get W() { return W; }, size };
