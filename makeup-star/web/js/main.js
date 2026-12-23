import { Engine, LAYERS, hex } from './engine.js';
import { FACE_VS, FACE_FS, BACK_FS, SHELL_VS, SHELL_FS, VS, DIST } from './face.js';
import { Jewels } from './jewels.js';
import { Hair } from './hair.js';
import { Lashes } from './lash.js';
import { Tools } from './tools.js';
import { WOMEN, CATS, FINS, LIGHTS } from './products.js';

const $ = i => document.getElementById(i), D = 'data/', clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k, ease = (dt, s) => 1 - Math.exp(-dt * s), lin = h => hex(h).map(v => v ** 2.2);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, wide = () => innerWidth >= 860;
const st = { cat: CATS[7], item: { base: 2, brow: 2, eye: 1, liner: 1, lash: 0, cheek: 0, glow: 0, lip: 0, clean: 0 }, fin: 1, light: LIGHTS[0], on: false, card: false, used: {}, woman: null };
let eng, tools, jewels, hair, lashes, P, PS, PB, W, sprites, cur = null, busy = false;

// ---------- loading
const pic = async u => { const r = await fetch(D + u); if (!r.ok) throw Error(u); return createImageBitmap(await r.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); };
const pack = (a, b, c, d) => a | b << 8 | c << 16 | d << 24;
async function woman(id) {
  const [m, buf, ...im] = await Promise.all([fetch(`${D}${id}/meta.json`).then(r => r.json()), fetch(`${D}${id}/head.json`).then(r => r.json()).then(j => Uint8Array.from(atob(j.b), c => c.charCodeAt(0)).buffer), ...['open.jpg', 'shut.jpg', 'iris.jpg', 'mask.png', 'zone.png', 'left.jpg', 'right.jpg'].map(f => pic(`${id}/${f}`))]);
  const gl = eng.gl; if (W) { for (const k of ['open', 'shut', 'irisT', 'mask', 'zone', 'left', 'right', 'tz', 'lid']) gl.deleteTexture(W[k]); W.head.free(); }
  // front surface: depth and normal on a grid, for the brush, the finger and the shading
  const [gw, gh] = m.grid, nz = gw * gh, h = new Int16Array(buf, m.nv * 24 + m.nt * 12, nz), nn = new Int8Array(buf, m.nv * 24 + m.nt * 12 + nz * 2, nz * 2), Z = new Float32Array(nz), F = new Float32Array(nz * 4); for (let i = 0; i < nz; i++) { Z[i] = h[i] / 20000; F[i * 4] = Z[i]; F[i * 4 + 1] = nn[i * 2] / 254 + .5; F[i * 4 + 2] = nn[i * 2 + 1] / 254 + .5; }
  const c = document.createElement('canvas'); c.width = 208; c.height = 312; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im[3], 0, 0, 208, 312); const mk = x.getImageData(0, 0, 208, 312).data;
  const zAt = (u, v) => { const X = clamp(u * gw - .5, 0, gw - 1.001), Y = clamp(v * gh - .5, 0, gh - 1.001), i = X | 0, j = Y | 0, a = X - i, b = Y - j, k = j * gw + i; return DIST + (Z[k] * (1 - a) + Z[k + 1] * a) * (1 - b) + (Z[k + gw] * (1 - a) + Z[k + gw + 1] * a) * b; };
  W = eng.woman = { ...m, id, rows: m.lid, iw: im[0].width, open: eng.image(im[0], true), shut: eng.image(im[1]), irisT: eng.image(im[2]), mask: eng.image(im[3]), zone: eng.image(im[4]), left: eng.image(im[5], true), right: eng.image(im[6], true), tz: eng.floats(gw, gh, F), head: eng.head(buf, m.nv, m.nt), lid: eng.floats(64, 2, new Float32Array(m.lid.flat().map(v => v - m.lid[32][0]))), lidY: m.lid[32][0], eye: m.eye.flat(),
    zAt, at: (u, v) => { const z = zAt(u, v); return [(u - .5) * z / DIST, (v - .5) / m.asp * z / DIST, z]; }, kind: (u, v) => { const k = (clamp(v * 312 | 0, 0, 311) * 208 + clamp(u * 208 | 0, 0, 207)) * 4; return Math.max(mk[k], mk[k + 1], mk[k + 2]) / 255; } };
  im.forEach(i => i.close()); eng.clear(); eng.undoStack.length = 0; st.woman = id; st.used = {}; st.item.base = WOMEN[id].base; views(); view.k = 0; turn.y = turn.p = turn.ty = turn.tp = turn.vy = turn.vp = 0; jewels.fit(W); W.hairKind = WOMEN[id].hair; hair.fit(W, buf); lashes.fit(W, mk); $('undo').disabled = true;
}
async function loadTools() { sprites = await fetch(D + 'tools.json').then(r => r.json()); await Promise.all(Object.entries(sprites).map(async ([k, s]) => { const b = await pic(`ui/${k}.webp`); const gl = eng.gl; gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); const c = document.createElement('canvas'); c.width = b.width; c.height = b.height; c.getContext('2d').drawImage(b, 0, 0); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); eng.par(gl.LINEAR_MIPMAP_LINEAR); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); tools.tx[k] = { t, asp: s.asp, an: s.an }; })); }

// ---------- framing: units are image heights, x scaled by the photo's aspect
let CW = 1, CH = 1, dpr = 1, q = { s: 1, t: 0, n: 0 }; const view = { x: .5, y: .5, k: 0, zoom: 1, px: 0, py: 0 }; let V = {};
function views() { const e = W.eye, ey = (W.rows[32][0] + W.rows[96][0]) / 2, l = W.lipBox; V = { face: [W.mid, (W.top + W.chin) / 2 + .01, (W.chin - W.top) * 1.42, .80], eyes: [W.mid, ey - .012, .24, Math.abs(e[1] - e[5]) * 1.30], lips: [W.mid, (l[1] + l[3]) / 2, .17, (l[2] - l[0]) * 1.75], all: [W.mid, .47, .98, .86] }; for (const k in V) V[k].p = k === 'all' || k === 'face' ? [(W.mid - .5), (V[k][1] - .5) / W.asp, DIST + .12] : W.at(V[k][0], V[k][1]); }
function size() { const c = $('gl'), s = c.parentElement; s.style.bottom = !wide() && st.on && !st.card ? $('tray').offsetHeight + 'px' : '0'; const r = s.getBoundingClientRect(); CW = r.width; CH = r.height; dpr = Math.min(devicePixelRatio || 1, 2.5) * q.s; if (window.__dpr) dpr = window.__dpr; c.width = Math.round(CW * dpr); c.height = Math.round(CH * dpr); }
// the head turns about its own centre; the camera and the lamps stay where they are
const turn = { y: 0, p: 0, ty: 0, tp: 0, vy: 0, vp: 0 }, YMAX = 58, PMAX = 14; let M = new Float32Array(16), IM = null;
function matrix() {
  const a = (turn.y + pose.yaw) * Math.PI / 180, b = (turn.p + pose.pit) * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), R = [[ca, 0, sa], [sb * sa, cb, -sb * ca], [-cb * sa, sb, cb * ca]], C = W.pivot, t = R.map((r, i) => C[i] - r[0] * C[0] - r[1] * C[1] - r[2] * C[2]); t[1] -= pose.br * .0009;
  M = new Float32Array([R[0][0], R[1][0], R[2][0], 0, R[0][1], R[1][1], R[2][1], 0, R[0][2], R[1][2], R[2][2], 0, ...t, 1]); IM = { R, t };
}
const image = p => { const { R, t } = IM, q = R.map((r, i) => r[0] * p[0] + r[1] * p[1] + r[2] * p[2] + t[i]); return [q[0] / q[2] * DIST + .5, q[1] / q[2] * DIST * W.asp + .5]; };
function frameView(dt) {
  const v = V[st.card || !st.on ? 'all' : st.cat.view], big = v === V.face || v === V.all, vh = CH, k = clamp(Math.min(vh / v[2], CW / (v[3] * W.asp), big ? 9e9 : 2300) * view.zoom, vh / 1.06, 5200);
  const e = view.k ? (calm ? 1 : ease(dt, 4.5)) : 1; view.k = Math.exp(lerp(Math.log(view.k || k), Math.log(k), e)); const hx = CW / 2 / view.k / W.asp, hv = vh / 2 / view.k; const f = image(v.p);
  const tx = f[0] + view.px, ty = clamp(f[1] + view.py, Math.min(.5, hv - .03), Math.max(.5, .955 - hv)); view.x = lerp(view.x, tx, e); view.y = lerp(view.y, ty, e); view.y = clamp(view.y, -1, .955 - hv);
  view.hx = hx; view.hy = hv; view.cy = view.y;
}
const pose = { yaw: 0, pit: 0, br: 0, ny: 0, np: 0, vy: 0, vp: 0 };
// where on the photographed surface does this screen point land? null: beside the face
function toFace(x, y) {
  const qx = view.x + (x / CW * 2 - 1) * view.hx, qy = view.cy + (y / CH * 2 - 1) * view.hy, d = [(qx - .5) / DIST, (qy - .5) / W.asp / DIST, 1], { R, t } = IM, w = v => [0, 1, 2].map(i => R[0][i] * v[0] + R[1][i] * v[1] + R[2][i] * v[2]), O = w([-t[0], -t[1], -t[2]]), G = w(d);
  const hit = s => { const p = [O[0] + G[0] * s, O[1] + G[1] * s, O[2] + G[2] * s], u = p[0] / p[2] * DIST + .5, v = p[1] / p[2] * DIST * W.asp + .5; if (u < .01 || u > .99 || v < .01 || v > .99) return [9, u, v]; return [p[2] - W.zAt(u, v), u, v]; };
  let a = DIST - .75, prev = hit(a)[0]; for (let s = a + .012; s < DIST + .8; s += .012) { const h = hit(s); if (h[0] >= 0 && h[0] < .07 && prev !== 9 && prev < .03) { let lo = s - .012, hi = s, m; for (let i = 0; i < 9; i++) { m = (lo + hi) / 2; hit(m)[0] >= 0 ? hi = m : lo = m; } const r = hit(hi); return [r[1], r[2]]; } prev = h[0]; }
  return null;
}
function toScreen(u, v) { const f = image(W.at(u, v)); return [((f[0] - view.x) / view.hx + 1) / 2 * CW, ((f[1] - view.cy) / view.hy + 1) / 2 * CH]; }

// ---------- pointer
const ptr = { ids: new Map(), on: false, x: 0, y: 0, sx: 0, sy: 0, uv: null, last: null, idle: 9, sp: 0, touch: false, pan: false, hover: false }, cv = $('gl');
const lift = () => ptr.touch ? 46 : 0;                                          // on a phone the tip works just above the finger
cv.addEventListener('pointerdown', e => {
  if (!st.on || st.card || busy) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch { } const r = cv.getBoundingClientRect(); ptr.ids.set(e.pointerId, [e.clientX - r.left, e.clientY - r.top]); ptr.touch = e.pointerType === 'touch'; sound.init();
  if (ptr.ids.size > 1) { if (ptr.on) finish(ptr.moved < 12); ptr.on = false; ptr.turn = false; ptr.pan = true; ptr.pin = null; return; }
  ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top - lift(); ptr.sx = ptr.x; ptr.sy = ptr.y; ptr.last = null; ptr.moved = 0; { const f = toFace(e.clientX - r.left, e.clientY - r.top); if (!f || W.kind(...f) < .3) { ptr.turn = true; ptr.lx = e.clientX; ptr.ly = e.clientY; $('tip').textContent = ''; return; } } ptr.on = true; ptr.fresh = true; ptr.first = true; $('tip').textContent = '';
});
cv.addEventListener('pointermove', e => {
  const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (ptr.ids.has(e.pointerId)) ptr.ids.set(e.pointerId, [x, y]);
  if (ptr.ids.size > 1) { const [a, b] = [...ptr.ids.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (ptr.pin) { view.zoom = clamp(view.zoom * d / ptr.pin.d, .5, 4); spin(m[0] - ptr.pin.m[0], m[1] - ptr.pin.m[1]); } ptr.pin = { d, m }; return; }
  if (ptr.turn) { spin(e.clientX - ptr.lx, e.clientY - ptr.ly); ptr.lx = e.clientX; ptr.ly = e.clientY; return; }
  ptr.hover = true; ptr.x = x; ptr.y = y - lift();
});
const up = e => { ptr.ids.delete(e.pointerId); if (!ptr.ids.size) { if (ptr.on) finish(); ptr.on = ptr.pan = ptr.turn = false; } };
function spin(dx, dy) { const s = 150 / Math.max(CW, 340) * (wide() ? .8 : 1); turn.ty = clamp(turn.ty - dx * s, -YMAX, YMAX); turn.tp = clamp(turn.tp + dy * s * .5, -PMAX, PMAX); }
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('pointerleave', () => { if (!ptr.on) ptr.hover = false; });
cv.addEventListener('wheel', e => { if (!st.on) return; e.preventDefault(); view.zoom = clamp(view.zoom * Math.exp(-e.deltaY * .0012), .5, 4); }, { passive: false });

// every part of a face gives in its own way: [how far, how wide, stiffness, damping, how deep]
const SOFT = { lips: [1.5, .040, 190, 9, .010], cheek: [1.25, .085, 130, 9, .013], lid: [.35, .020, 520, 28, .002], nose: [.75, .036, 400, 15, .004], neck: [.7, .070, 260, 16, .006], bone: [.28, .050, 620, 32, .0025] };
const near = (u, v, a, b) => Math.hypot((u - a) * W.asp, v - b), sst = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
function region(u, v) {
  const b = W.lipBox; if (u > b[0] - .01 && u < b[2] + .01 && v > b[1] - .006 && v < b[3] + .008) return 'lips';
  for (const i of W.iris) if (near(u, v, i[0], i[1]) < .040 && v > i[1] - .030) return 'lid'; if (v > W.chin + .01) return 'neck';
  if (near(u, v, W.nose[0], W.nose[1]) < .042) return 'nose'; const ey = W.iris[0][1]; if (v < ey + .02) return 'bone'; return v > W.chin - .035 ? 'bone' : 'cheek';
}
const push = { p: [0, 0, 9], v: [0, 0, 0], d: [0, 0, 0], t: [0, 0, 0], s: SOFT.cheek };
function stroke(a, b, dt) {
  const c = st.cat, it = c.items[st.item[c.id]], r = c.r * (c.id === 'liner' && !W.iris.some(i => near(...b, i[0], i[1]) < .050) ? .32 : 1), f = 1 - Math.pow(1 - c.flow, clamp(dt * 60, .4, 2.5));
  const names = c.erase ? LAYERS : [c.layer]; if (ptr.fresh) { eng.snapshot(names, { used: { ...st.used } }); ptr.fresh = false; $('undo').disabled = false; }
  // several dabs along the way keep fast strokes even
  if (c.erase) { for (const n of LAYERS) eng.stroke(n, W, a, b, { r, flow: f, hard: c.hard, kind: 5, erase: true, sym: st.sym, chan: n === 'aux' ? [1, 1, 1, 0] : null }); return; }
  eng.stroke(c.layer, W, a, b, { r, flow: f, hard: c.hard, grain: c.grain, kind: c.kind, sym: st.sym, chan: c.chan, cols: Array.isArray(it[1]) ? it[1] : [it[1]] });
}
function finish(cancel) { const c = st.cat; if (cancel && !ptr.fresh) { const s = eng.undo(); if (s) st.used = s.note.used; } else if (!ptr.fresh) { if (c.erase) { } else st.used[c.id] = [st.item[c.id], st.fin]; } marks(); $('undo').disabled = !eng.undoStack.length; }

// ---------- brush sound
const sound = { init() { if (this.c) { this.c.resume?.(); return; } try { const c = this.c = new (window.AudioContext || window.webkitAudioContext)(), b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = c.createBufferSource(); s.buffer = b; s.loop = true; this.f = c.createBiquadFilter(); this.f.type = 'bandpass'; this.f.Q.value = .7; this.g = c.createGain(); this.g.gain.value = 0; s.connect(this.f).connect(this.g).connect(c.destination); s.start(); } catch { this.c = null; } }, set(v) { if (!this.c) return; this.f.frequency.setTargetAtTime((st.cat.sound || 1200) * (.8 + v * .5), this.c.currentTime, .04); this.g.gain.setTargetAtTime(v * .05, this.c.currentTime, .05); } };

// ---------- light and life
const mix = (a, b, k) => Array.isArray(a) ? a.map((v, i) => lerp(v, b[i], k)) : lerp(a, b, k); let L = { ...LIGHTS[0] };
const life = { t: 0, bl: [0, 0], next: 2.4, b: 0, shut: [0, 0], g: [0, 0], gt: [0, 0], sac: 1, sx: 0, sy: 0, was: 0 };
function update(dt) {
  life.t += dt; const t = life.t, c = st.cat;
  for (const k of ['k', 'key', 'amb', 'dir', 'rim', 'rimd', 'back', 'expo', 'grade']) L[k] = mix(L[k], st.light[k], calm ? 1 : ease(dt, 3.2));
  // the head follows the hand that turns it, then settles
  if (st.card && !calm && !ptr.turn) { turn.ty = Math.sin(t * .35) * 24; turn.tp = 0; } const h = dt / 2; for (let i = 0; i < 2; i++) { turn.vy += ((turn.ty - turn.y) * 90 - turn.vy * 17) * h; turn.vp += ((turn.tp - turn.p) * 90 - turn.vp * 17) * h; turn.y += turn.vy * h; turn.p += turn.vp * h; }
  const hv = c.heavy ?? .5, nx = ptr.on ? clamp(-(ptr.vx || 0) * .0005 * hv, -.35, .35) : 0, ny = ptr.on ? clamp((ptr.vy || 0) * .0004 * hv, -.25, .25) : 0; pose.vy += ((nx - pose.ny) * 60 - pose.vy * 11) * dt; pose.vp += ((ny - pose.np) * 60 - pose.vp * 11) * dt; pose.ny += pose.vy * dt; pose.np += pose.vp * dt;
  if (!calm) { pose.yaw = pose.ny + Math.sin(t * .31) * .16; pose.pit = pose.np + Math.sin(t * .23 + 1) * .10; pose.br = Math.sin(t * 1.35); }
  matrix(); frameView(dt);
  // eyes: each one minds its own business. The lid being worked on closes, the other stays open and looks away
  if (ptr.on) ptr.idle = 0; else ptr.idle += dt; const busyHand = st.on && !st.card && ptr.uv && ptr.idle < .8; life.next -= dt; if (life.next < 0) { life.next = 2.6 + Math.random() * 4; life.b = 1; } life.b = Math.max(0, life.b - dt * 4.6); const bl = life.b > 0 ? Math.pow(Math.sin(Math.min(1, (1 - life.b) * 1.15) * Math.PI), .8) : 0;
  let close = -1; W.iris.forEach((ir, i) => {
    const d = busyHand ? near(ptr.uv[0], ptr.uv[1], ir[0], ir[1]) : 9, n = 1 - sst(.026, .058, d); let g = 0;
    if (n > .02) { close = i; g = c.id === 'lash' ? (d < .011 ? .5 : 0) : c.id === 'brow' ? n * .25 : ['eye', 'liner', 'base', 'clean'].includes(c.id) ? (n > .25 ? 1 : n) : Math.min(1, n * 1.5); }
    life.shut[i] += (g - life.shut[i]) * ease(dt, g > life.shut[i] ? 15 : 8); if (g === 1 && life.shut[i] > .985) life.shut[i] = 1; });
  if (close >= 0) life.shut[1 - close] = Math.max(life.shut[1 - close], .16 * life.shut[close]); if (close >= 0 && c.id === 'lash') life.b = 0;
  const b2 = i => Math.max(bl, life.shut[i]); life.bl = window.__lid != null ? [window.__lid, window.__lid] : [b2(0), b2(1)];
  // gaze: stays with you as the head turns, glances at the hand, wanders a little
  life.sac -= dt; if (life.sac < 0) { life.sac = .7 + Math.random() * 2.4; life.sx = (Math.random() - .5) * .0030; life.sy = (Math.random() - .5) * .0012; } let gx = life.sx, gy = life.sy;
  if (busyHand) { const mx = W.mid, my = W.iris[0][1]; if (close >= 0) { if (c.id === 'lash') { gy -= .0030; } else gx += (close ? -1 : 1) * .0050; } else { gx += clamp((ptr.uv[0] - mx) * .030, -.0065, .0065); gy += clamp((ptr.uv[1] - my) * .010, -.0025, .0025); } }
  gx = clamp(gx, -.0105, .0105); life.g[0] += (gx - life.g[0]) * ease(dt, 26); life.g[1] += (gy - life.g[1]) * ease(dt, 26);
  // hand
  let vx = 0, vy = 0; const over = st.on && !st.card && !ptr.pan;
  if (ptr.on) {
    const s = ptr.first ? 1 : c.id === 'liner' ? ease(dt, 16) : ease(dt, 34), ox = ptr.sx, oy = ptr.sy; ptr.sx += (ptr.x - ptr.sx) * s; ptr.sy += (ptr.y - ptr.sy) * s; vx = (ptr.sx - ox) / dt; vy = (ptr.sy - oy) / dt; ptr.vx = vx; ptr.vy = vy; ptr.moved += Math.hypot(ptr.sx - ox, ptr.sy - oy); const uv = toFace(ptr.sx, ptr.sy); if (uv) { if (ptr.last && near(...uv, ...ptr.last) < .16) stroke(ptr.last, uv, dt); ptr.uv = uv; } ptr.last = uv; ptr.sp = lerp(ptr.sp, Math.hypot(vx, vy), .3); ptr.first = false;
    if (uv) { const S = push.s = SOFT[region(...uv)], g = (c.pull || 1) * S[0] * .00010 / (view.k / 900), lim = .0095 * S[0], { R } = IM, m = [clamp(vx * g, -lim, lim), clamp(vy * g, -lim, lim), S[4] * (c.press ?? .6)]; push.p = W.at(...uv); push.t = [0, 1, 2].map(i => R[0][i] * m[0] + R[1][i] * m[1] + R[2][i] * m[2]); }
    if (c.dust && ptr.sp > 60 && Math.random() < .55) { const it = c.items[st.item[c.id]][1], p = lin(Array.isArray(it) ? it[0] : it).map(v => Math.pow(v, 1 / 2.2)); tools.emit(ptr.sx, ptr.sy, vx, vy, p, c.dust); }
  } else { ptr.sp *= .85; push.t = [0, 0, 0]; ptr.sx = ptr.x; ptr.sy = ptr.y; }
  for (let i = 0; i < 4; i++) for (let a = 0; a < 3; a++) { const h = dt / 4; push.v[a] += ((push.t[a] - push.d[a]) * push.s[2] - push.v[a] * push.s[3]) * h; push.d[a] += push.v[a] * h; }
  jewels.step(dt, IM); hair.step(dt, turn);
  const vh = CH, rest = [CW * .84, vh * .80], g = over && (ptr.on || (ptr.hover && !ptr.touch && ptr.y < vh)) ? [ptr.on ? ptr.sx : ptr.x, ptr.on ? ptr.sy : ptr.y] : rest; tools.show = lerp(tools.show, over ? 1 : 0, ease(dt, 9)); tools.step(dt, ...g, ptr.on, ptr.sp, ptr.on && ptr.touch && ptr.moved < 1); const want = (c.tool.ang + clamp((g[0] / CW - .5) * 22, -12, 12)) * Math.PI / 180; tools.ang = lerp(tools.ang, want, ease(dt, 8)); sound.set(ptr.on ? clamp(ptr.sp / 700, 0, 1) : 0);
}
// eyeballs in head space: they keep looking at you until the turn is more than an eye can follow
const EYE_R = .0600; function eyes() {
  const { R, t } = IM, cam = [0, 1, 2].map(i => -(R[0][i] * t[0] + R[1][i] * t[1] + R[2][i] * t[2])), C = [], G = []; W.pupil.forEach((p, i) => { const f = W.at(...p), l = Math.hypot(...f), d = f.map(x => x / l), c = f.map((x, k) => x + d[k] * (EYE_R + .0010)); C.push(...c, EYE_R);
    let g = cam.map((x, k) => x - c[k]); const n = Math.hypot(...g); g = g.map(x => x / n); const b = d.map(x => -x), lim = Math.sin(21 / 57.3); let q = g.map((x, k) => x - b[k]); const m = Math.hypot(...q), f2 = m > lim ? lim / m : 1; q = q.map(x => x * f2); q[1] = clamp(q[1] * .25, -.022, .018); q[0] += life.g[0] * 9; q[1] += life.g[1] * 9; const v = b.map((x, k) => x + q[k]), h = Math.hypot(...v); G.push(...v.map(x => x / h)); });
  return { uEyeC: C, uEyeG: G, uCam: cam, uSclera: W.sclera, uIris: [W.iris[0][2] / W.asp, .30 + .10 * L.k * (1 - Math.min(1, L.back[0])) + .012 * Math.sin(life.t * .8)], uPx: .5 / (view.k * dpr) };
}
const KEY0 = [-.25, .35, .9].map(v => v / Math.hypot(.25, .35, .9));
function draw(dt) {
  const gl = eng.gl, c = st.cat, F = FINS[st.used.lip ? (st.cat.id === 'lip' ? st.fin : st.used.lip[1]) : st.fin][2], it = i => { const k = CATS.find(x => x.id === i); return k.items[st.cat.id === i ? st.item[i] : (st.used[i]?.[0] ?? st.item[i])]; }, ey = it('eye')[2], li = it('liner');
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.clear(gl.DEPTH_BUFFER_BIT); gl.bindVertexArray(eng.quad.v);
  eng.use(PB, { uCut: 1 - sst(1, 4, Math.hypot(turn.y, turn.p)), uA: W.bg[0], uB: W.bg[1], uBack: L.back, uGrade: L.grade, uExpo: L.expo, uTime: life.t, uC: [.44, .62] }); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.bindVertexArray(W.head.v);
  eng.use(PS, { uView: [view.x, view.cy, view.hx, view.hy], uM: M, uAsp1: W.asp, uHairC: W.hair, uGrade: L.grade, uExpo: L.expo }); if (Math.hypot(turn.y, turn.p) > 3) gl.drawElements(gl.TRIANGLES, W.head.n, gl.UNSIGNED_INT, 0); gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
  eng.use(P, { uView: [view.x, view.cy, view.hx, view.hy], uM: M, uCL: W.camL, uCR: W.camR, uCB: W.camB || W.camL, uMapB: W.mapB || [1, 0, 1, 0], uMapL: W.mapL || 1, uHasB: W.mapB ? 1 : 0, uPiv: W.pivot, uPivF: W.pivot, uNeck: W.neck, uAsp1: W.asp, uPressP: [...push.p, push.s[1]], uPressV: [...push.d, 0], uAsp: [W.asp, 1], tZ: W.tz, tL: W.left, tR: W.right, uDbg: window.__dbg || 0, uMorph: 1 - sst(8, 21, Math.hypot(turn.y, turn.p * 1.6)), uFace:1 - sst(8, 21, Math.hypot(turn.y, turn.p * 1.6)), uCut: 1 - sst(1, 4, Math.hypot(turn.y, turn.p)), uA: W.bg[0], uB: W.bg[1], uC: [.44, .62], uCv: [cv.width, cv.height], uKey0: KEY0, uHairC: W.hair, uChinY: (W.chin - .5) / W.asp - .14, uSpecK: W.lumSkin * 1.35, tOpen: W.open, tShut: W.shut, tIris: W.irisT, ...eyes(), tMask: W.mask, tZone: W.zone, tLid: W.lid, uEye: W.eye, uLidY: W.lidY, uBand: W.band, uLod: Math.max(0, Math.log2(W.iw / W.asp / (view.k * dpr)) - .2), uMid: W.mid,
    tBase: eng.L.base.t, tCheek: eng.L.cheek.t, tGlow: eng.L.glow.t, tEye: eng.L.eye.t, tLip: eng.L.lip.t, tAux: eng.L.aux.t, uBlink: life.bl, uRes: [1536 * W.asp * 1.5, 1536 * 1.5], uBefore: st.before ? 1 : 0, uTime: life.t, uLref: [W.lumSkin, W.lumLip, 1 / W.lumSkin], uSkin: W.skin,
    uLashC: lin(it('lash')[1]), uLinerC: lin(li[1]), uLiner: li[2], uBrowC: lin(it('brow')[1]), uLipFin: F, uEyeFin: [0, ey[1], ey[2], 0], uKeyD: L.dir, uKeyC: L.key, uAmbC: L.amb, uRimD: L.rimd, uRimC: L.rim, uKeyK: L.k, uExpo: L.expo, uGrade: L.grade, uBack: L.back, uBackK: 1 });
  gl.drawElements(gl.TRIANGLES, W.head.n, gl.UNSIGNED_INT, 0); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); const jw = { uM: M, uView: [view.x, view.cy, view.hx, view.hy], uAsp1: W.asp, uKeyD: L.dir, uKeyC: L.key, uAmbC: L.amb, uK: L.k, uExpo: L.expo, uGrade: L.grade, uBg: W.bg[0], uC: W.hair.map(v => v * 1.5) }; jewels.draw(jw); hair.draw(jw, life.t); lashes.draw({ ...jw, uPressP: [...push.p, push.s[1]], uPressV: [...push.d, 0], tAux: eng.L.aux.t, uBlink: life.bl, uPx: 1 / (view.k * dpr) / W.asp, uHairC: W.hair, uLashC: lin(it('lash')[1]), uBrowC: lin(it('brow')[1]), uBefore: st.before ? 1 : 0 }); gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(null);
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
$('sym').onclick = () => { st.sym = !st.sym; $('sym').setAttribute('aria-pressed', !!st.sym); };
$('undo').onclick = () => { const s = eng.undo(); if (s) st.used = s.note.used; marks(); $('undo').disabled = !eng.undoStack.length; };
const bf = $('before'), hold = v => e => { e.preventDefault(); st.before = v; bf.setAttribute('aria-pressed', v); }; bf.addEventListener('pointerdown', hold(true)); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) bf.addEventListener(n, hold(false)); bf.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') hold(true)(e); }); bf.addEventListener('keyup', hold(false));
$('done').onclick = () => { st.card = true; document.body.className = 'on card'; view.zoom = 1; view.px = view.py = 0; $('cname').textContent = WOMEN[st.woman].name; const o = CATS.filter(c => st.used[c.id]); $('credits').innerHTML = o.length ? o.map(c => { const [i, f] = st.used[c.id], x = c.items[i]; return `<li><i style="background:${one(x[1])}"></i><span>${c.name}</span><b>${x[0]}${c.fins ? ', ' + FINS[f][1].toLocaleLowerCase('tr') : ''}</b></li>`; }).join('') : '<li><span>Makyajsız</span><b>Doğal hâli</b></li>'; size(); };
$('back').onclick = () => { st.card = false; document.body.className = 'on'; size(); }; $('other').onclick = () => { st.card = false; st.on = false; document.body.className = ''; size(); };
$('who').innerHTML = Object.entries(WOMEN).map(([id, w]) => `<button id="w-${id}" aria-label="${w.name}"${w.soon ? ' disabled' : ''}><img src="${D}${id}/cover.jpg" alt=""><span>${w.name}${w.soon ? '<small>hazırlanıyor</small>' : ''}</span></button>`).join('');
Object.keys(WOMEN).forEach(id => $('w-' + id).onclick = async () => {
  if (busy) return; busy = true; const b = $('w-' + id); b.classList.add('go'); $('who').classList.add('going'); try { await Promise.all([st.woman === id ? 0 : woman(id), new Promise(r => setTimeout(r, calm ? 0 : 620))]); st.on = true; document.body.className = 'on'; size(); pick(st.cat, true); marks(); update(.016); draw(.016); if (!st.seen) { st.seen = 1; $('tip').textContent = 'Yüzüne dokun: sür. Boşluktan sürükle: çevir'; } } catch (e) { $('err').textContent = 'Fotoğraflar yüklenemedi. Bağlantını kontrol edip tekrar dokun.'; console.error(e); }
  busy = false; b.classList.remove('go'); $('who').classList.remove('going');
});
try {
  eng = new Engine(cv); tools = new Tools(eng); jewels = new Jewels(eng); hair = new Hair(eng); lashes = new Lashes(eng); P = eng.prog('face', FACE_VS, FACE_FS); PB = eng.prog('back', VS, BACK_FS); PS = eng.prog('shell', SHELL_VS, SHELL_FS); size(); addEventListener('resize', size); new ResizeObserver(size).observe($('tray')); light(LIGHTS[0]); pick(st.cat, true); loadTools().catch(e => console.error(e)); requestAnimationFrame(frame);
  cv.addEventListener('webglcontextlost', () => { $('err').textContent = 'Grafik belleği boşaldı. Sayfayı yenile.'; });
} catch (e) { console.error(e); $('err').textContent = 'Bu tarayıcı WebGL 2 desteklemiyor. Güncel Chrome veya Safari ile aç.'; }
window.__g = { st, eng, view, turn, spin, region, ptr, life, pose, tools, CATS, LIGHTS, update, draw, pick, light, stroke, toScreen, toFace, finish, get W() { return W; }, size };
