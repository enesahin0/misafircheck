// The trial: the pin is moved over the dough by hand, and the cookies are cut wherever the player puts the cutter. Three levels, one for each pin.
import '@fontsource/grandstander/latin-800.css'; import '@fontsource/grandstander/latin-ext-800.css';
import './style.css'; import './deneme.css';
import { Dough, TILT } from './dough.ts';
import { snd, buzz } from './sound.ts';
import { type Poly, type Word, Heap, N, PINS, Spread, areaOf, best, cutOut, field, fill, inside, polyArea, rollWord, sample, sheet, wordOf } from './free.ts';
import { IceTable } from './icetable.ts'; import { iceWord } from './ice.ts';
import OUT from './outlines.json' with { type: 'json' };
const ART = import.meta.glob(['./art/{counter,tray,base,awn,board,red,mint,cream,sign,pin,face_chef,ic_seal,ic_cookie,ic_undo,disc_c}.webp', './art/{cut,raw,plain}_{candy,moon,carrot,heart,tree,star}.webp'], { eager: true, query: '?url', import: 'default' }) as Record<string, string>, art = (n: string) => ART[`./art/${n}.webp`] ?? '';
type Kind = 'candy' | 'moon' | 'carrot' | 'heart' | 'tree' | 'star'; const P = OUT as unknown as Record<Kind, Poly>;
/** `trays` = the cookies, at most four on a tray; `more` = the dough there is against the dough they need. The amounts come from tools/balance.ts: a careful player gets every cookie whole, a careless one does not, however often they knead */
const LEVELS: { trays: Kind[][]; more: number; pin: 0 | 1 | 2 }[] = [{ trays: [['heart', 'moon', 'candy', 'tree'], ['moon', 'carrot', 'heart']], more: 1.6, pin: 0 }, { trays: [['star', 'heart', 'candy', 'moon'], ['tree', 'carrot', 'moon', 'heart']], more: 1.48, pin: 1 }, { trays: [['heart', 'star', 'moon', 'candy'], ['tree', 'carrot', 'moon'], ['heart', 'candy', 'star']], more: 1.36, pin: 2 }];
const SAY: Record<Word, string> = { perfect: 'Mükemmel!', good: 'İyi', bad: 'Kötü' }, ONE = { w: 1, h: 1, c: [1] }, PUCK = 0.80, KEEP = 0.85, /** the biggest sheet, in squares: the table is always seen from the same height, so the cutters are the same size in every level */ BIG = 29.5;
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', p?: Element, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; p?.append(e); return e; };
const pic = (n: string, cls = '', p?: Element) => { const e = el('img', cls, p); e.src = art(n); e.alt = ''; e.draggable = false; return e; };
const F = document.querySelector<HTMLElement>('#frame')!; F.className = 'dn'; for (const n of ['board', 'red', 'mint', 'cream', 'sign', 'awn', 'base']) F.style.setProperty('--' + n, `url("${art(n)}")`);

pic('counter', 'bg', F); const goal = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); goal.classList.add('max'); F.append(goal); const cv = el('canvas', 'dough', F), dough = new Dough(cv);
const pin = el('div', 'pin', F), pinPart = ['l', 'm', 'r'].map((c) => pic('pin', '', el('div', c, pin)));
el('div', 'cab', F); el('div', 'awn', F); const tray = el('div', 'tray', F); pic('tray', 'pan', tray); const slotsEl = el('div', 'slots', tray);
const hud = el('div', 'hud', F), sign = el('div', 'sign', hud), info = el('div', 'todo', F), kbar = el('div', 'kbar', F, '<i></i>'), foot = el('div', 'foot', F), main = el('button', 'big red', foot); main.type = 'button';
const tip = el('div', 'tip', F), fly = el('div', 'fly', F), word = el('div', 'word', F), modal = el('div', 'modal', F);
const table = new IceTable(F, tray);
const say = (s: string) => { tip.innerHTML = ''; if (!s) { tip.classList.remove('in'); return; } const d = el('div', 'disc', tip); pic('disc_c', '', d); pic('face_chef', '', el('span', 'face', d)); el('p', '', tip, s); tip.classList.add('in'); };
const show = (s: string) => { F.dataset.on = s; };

// ---------- state ----------
type Slot = { k: Kind; tray: number; box: HTMLElement; cutter: HTMLElement; x: number; y: number; f: number; w: Word | null; mask: Float32Array | null; ice: number; pic: HTMLCanvasElement | null };
let mode: 'still' | 'roll' | 'cut' | 'heap' | 'knead' | 'ice' = 'still', W = 390, H = 844, unit = 60, cy = 300, q = 26, run = 0, lv = 0, L = LEVELS[0]!, D = new Float32Array(N * N), slots: Slot[] = [], rolls: { n: number; ideal: number }[] = [], kneads = 0, cur = 0, since = 0, busy = false; const box = { tw: 0, th: 0, tx: 0, ty: 0 };
const PINF = () => PINS[L.pin], need = () => L.trays.flat().reduce((a, k) => a + polyArea(P[k]), 0), open = () => slots.filter((s) => s.w === null), here = () => slots.filter((s) => s.tray === cur), todo = () => here().filter((s) => s.w === null);
const eye = { u: 60, y: 300 }, look = (u: number, y: number, jump = false) => { eye.u = u; eye.y = y; if (jump) dough.view(u, W / 2, y); };
const close = () => look(Math.min(W / (dough.R * 2 + 2.3), unit * 1.5, (H * 0.36) / dough.R), H * 0.40);
function layout() {
  const r = F.getBoundingClientRect(); W = r.width; H = r.height; F.style.setProperty('--w', W + 'px'); F.style.setProperty('--h', H + 'px'); dough.size(W, H); box.tw = Math.min(W * 1.02, 560, (H * 0.30) / 0.595); box.th = box.tw * 0.595; box.tx = (W - box.tw) / 2; box.ty = H - Math.max(92, H * 0.118) - box.th; Object.assign(tray.style, { width: box.tw + 'px', height: box.th + 'px', left: box.tx + 'px', top: box.ty + 'px' }); F.style.setProperty('--ty', box.ty + 'px');
  const B = sheet(BIG, 1), w = 2 * Math.max(...B.map((p) => Math.abs(p[0]!))) + 0.15, h = 2 * Math.max(...B.map((p) => Math.abs(p[1]!))), y0 = W * 0.255 + 46, y1 = box.ty - 8; unit = Math.min((W * 0.95) / w, (y1 - y0) / (h * TILT + 0.3), 92); cy = (y0 + y1) / 2 + 4; if (mode === 'knead') close(); else look(unit, cy, true);
  const S = here(), wd = S.map((s) => { const x = P[s.k].map((p) => p[0]!); return Math.max(...x) - Math.min(...x); }), hi = Math.max(1, ...S.map((s) => { const y = P[s.k].map((p) => p[1]!); return Math.max(...y) - Math.min(...y); })), pw = box.tw * 0.8, sum = wd.reduce((a, b) => a + b, 0); q = Math.min(pw / (sum + 0.6 * (S.length + 1)), (box.th * 0.62) / (hi * TILT + 0.5), W * 0.09); for (const s of slots) s.box.style.display = s.tray === cur ? '' : 'none';
  let x = box.tw * 0.5 - pw / 2; const gap = (pw - sum * q) / (S.length + 1); S.forEach((s, i) => { x += gap + (wd[i]! * q) / 2; s.x = x; s.y = box.th * 0.5; x += (wd[i]! * q) / 2; Object.assign(s.box.style, { left: s.x + 'px', top: s.y + 'px', width: q * 4.2 + 'px', height: q * 4.2 + 'px' }); }); ring();
}
/** the line on the table the dough can grow to */
let ringP: Poly | null = null; function ring() { goal.setAttribute('viewBox', `0 0 ${W} ${H}`); goal.innerHTML = ringP ? `<path d="M${ringP.map(([x, y]) => dough.toScreen(x! * 1.015, y! * 1.015, 0).map((v) => v.toFixed(1)).join(' ')).join('L')}Z"/>` : ''; }
function signs() { sign.textContent = `Deneme ${lv + 1}/3`; info.innerHTML = ''; const chip = (ic: string, s: string) => { const c = el('span', '', info); if (ic) pic(ic, '', c); el('b', '', c, s); }; if (mode === 'ice') { const c = slots.filter((s) => s.f && s.ice > -2); chip('ic_cookie', `${c.filter((s) => s.ice >= 0).length}/${c.length}`); return; } if (mode === 'roll') chip('', `<i class="mini"></i>${pulls}. çekiş`); else chip('ic_cookie', `${slots.length - open().length}/${slots.length}`); const nx = L.trays[cur + 1]; if (nx && mode !== 'roll') { const n = el('span', 'soon', info, '<b>Sırada</b>'); for (const k of nx) pic('cut_' + k, '', n); } }
/** a word that jumps up over the dough */
function shout(w: Word, x: number, y: number, small = '') { word.innerHTML = ''; const e = el('div', w, word, `<b>${SAY[w]}</b>${small ? `<small>${small}</small>` : ''}`), half = Math.min(W / 2, 138); e.style.left = Math.max(half, Math.min(W - half, x)) + 'px'; e.style.top = Math.max(W * 0.255 + 60, y) + 'px'; if (w === 'perfect') { snd.tune([0, 4, 7, 12], 0.06, 0.5); buzz(40); for (let i = 0; i < 14; i++) { const c = el('i', 'conf', fly), a = (i / 14) * 6.28, r = 60 + Math.random() * 50; c.style.background = ['#ffd23f', '#fff', '#ff5d8f'][i % 3]!; void c.animate([{ transform: `translate(${x}px,${y}px) scale(.4)`, opacity: 1 }, { transform: `translate(${x + Math.cos(a) * r}px,${y + Math.sin(a) * r * 0.8}px) rotate(${a * 90}deg)`, opacity: 1, offset: 0.6 }, { transform: `translate(${x + Math.cos(a) * r * 1.2}px,${y + Math.sin(a) * r + 14}px) scale(.5)`, opacity: 0 }], { duration: 680, easing: 'ease-out', fill: 'both' }).finished.then(() => c.remove(), () => 0); } } else if (w === 'good') snd.tune([0, 4], 0.07, 0.4); else { snd.play('no', { v: 0.8, rate: 0.85 }); buzz(60); F.animate([{ translate: 0 }, { translate: '-5px' }, { translate: '5px' }, { translate: 0 }], { duration: 200 }); } }

// ---------- the pin ----------
/** dir = the way the pin is going now (up -1, down 1); from/top = where this pass began and how far it has come */
let held: { id: number; x: number; y: number; x0: number; dir: number; from: number; top: number; on: boolean; dough: boolean } | null = null, pulls = 1, lump: Spread | null = null, rolled: (() => void) | null = null;
const pt = (e: PointerEvent) => { const r = F.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const; };
/** the pin always lies from left to right, under the finger */
function putPin(x: number, y: number) {
  const long = PINF().long, s = (0.86 * dough.unit * [0.80, 0.92, 1.05][L.pin]!) / 92 * 1.12, b = Math.max(24, long * dough.unit - 20 * s), e = Math.round(230 * s), w = 2 * Math.round((b + 404 * s) / 2), m = w - 2 * e, k = m / 440, put = (i: number, X: number, wd: number, iw: number, ix: number) => { const im = pinPart[i]!, d = im.parentElement!; d.style.left = X + 'px'; d.style.width = wd + 'px'; im.style.width = iw + 'px'; im.style.left = ix + 'px'; };
  put(0, 0, e, 900 * s, 0); put(1, e, m, 900 * k, -230 * k); put(2, w - e, e, 900 * s, e - 900 * s); const [px, py] = dough.toScreen(x, y, 0.42); pin.style.width = w + 'px'; pin.style.height = 254 * s + 'px'; pin.style.transform = `translate(${px - w / 2}px,${py - 107 * s}px)`;
}
function rollOut(area: number) {
  const O = sheet(area, lv * 3 + kneads * 5 + 1); ringP = O; mode = 'roll'; pulls = 1; const my = run; show('roll'); look(unit, cy); lump = new Spread(field(O), Math.min(0.62, dough.R / Math.sqrt(area / Math.PI))); dough.startSpread(lump); signs(); setTimeout(() => { if (my === run) ring(); }, 420); goal.classList.add('on'); putPin(0, lump.size + 0.75); pin.classList.add('on');
  return new Promise<void>((r) => (rolled = r));
}
function rollMove(px: number, py: number) {
  const h = held!, w = dough.toWorld(px, py, 0.42), mx = w.x - h.x, my = w.y - h.y; if (Math.hypot(mx, my) < 0.004) return; const y0 = h.y; if (!h.on) { h.on = true; lump!.lift(); say(''); snd.play('wood', { v: 0.25, rate: 1.4 }); }
  // turning back starts a new pass: every way over the dough counts, whether the finger was lifted or not
  if (!h.dir && Math.abs(w.y - h.from) > 0.12) { h.dir = Math.sign(w.y - h.from); h.top = w.y; } if (h.dir) { if ((w.y - h.top) * h.dir > 0) h.top = w.y; else if (Math.abs(w.y - h.top) > 0.3) { pass(); h.dir = -h.dir; h.from = h.top; h.top = w.y; } }
  const was = lump!.done, r = lump!.size + 0.2; if (Math.abs(w.y) < r && Math.abs(w.x) < r + PINF().long / 2) h.dough = true; lump!.roll(h.x, y0, w.x, w.y, PINF().long, PINF().heft); h.x = w.x; h.y = w.y; way += Math.abs(my); dough.awake = 1; putPin(w.x, w.y); if (lump!.done > was) gain += lump!.done - was; if (Math.abs(my) > 0.05 && Math.random() < 0.2) { const p = dough.toScreen(w.x, w.y); dough.poof(p[0], p[1], 2, 0.5); }
}
let way = 0, speed = 0, gain = 0, dry = 0;
/** one way over the dough is done */
function pass() { const h = held!; if (!h.on || mode !== 'roll' || lump!.closing) return; const l = Math.abs(h.top - h.from); if (l < 0.5 || !h.dough) { if (Math.abs(h.x - h.x0) > 1.2 && l < 0.5) say('Merdaneyi yukarı aşağı çek!'); return; } dry = gain < 0.012 ? dry + 1 : 0; if (dry) say('Orası zaten açıldı. Kalın yerlerin üstünden geç!'); else if (pulls === 1 && !lv) say('Yana kay, kalın yerlerden de geç!'); gain = 0; h.dough = false; pulls++; lump!.lift(); signs(); }
function rollEnd() { pass(); }

// ---------- a cookie with exactly the dough that was under the cutter ----------
const IM = new Map<string, HTMLImageElement>(), img = async (n: string) => { let i = IM.get(n); if (!i) { i = new Image(); i.src = art(n); IM.set(n, i); } await i.decode().catch(() => 0); return i; };
const Q = 97, HALF = 2.1;
/** which part of the cutter had dough in it: distance to the edge of the piece, inside the cutter and inside the old outline of the dough */
const maskOf = (pl: Poly, x: number, y: number, from = D) => { const m = new Float32Array(Q * Q); for (let j = 0; j < Q; j++) for (let i = 0; i < Q; i++) { const a = (i / (Q - 1) - 0.5) * 2 * HALF, b = (j / (Q - 1) - 0.5) * 2 * HALF; m[j * Q + i] = Math.min(inside(pl, a, b) - 0.02, sample(from, x + a, y + b)); } return m; };
async function cookie(k: Kind, st: 'raw' | 'plain', m: Float32Array | null, px = 420) {
  const e = el('div', 'ck'), im = await img(st + '_' + k); if (!m) { pic(st + '_' + k, '', e); return e; }
  const c = el('canvas', '', e), S = px, u = S / 4.2, mk = document.createElement('canvas'), top = document.createElement('canvas'), dark = document.createElement('canvas'); for (const z of [c, mk, top, dark]) z.width = z.height = S;
  // the upper side lies a little higher in the picture than the table, so the missing piece is moved up by that much
  const lift = 0.30 * Math.cos((65 * Math.PI) / 180), g = mk.getContext('2d')!, I = g.createImageData(S, S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const X = (x / S - 0.5) * 4.2, Y = ((y / S - 0.5) * 4.2 + lift) / TILT, a = (X / (2 * HALF) + 0.5) * (Q - 1), b = (Y / (2 * HALF) + 0.5) * (Q - 1), i = Math.max(0, Math.min(Q - 2, a | 0)), j = Math.max(0, Math.min(Q - 2, b | 0)), fx = a - i, fy = b - j, o = j * Q + i, d = (m[o]! * (1 - fx) + m[o + 1]! * fx) * (1 - fy) + (m[o + Q]! * (1 - fx) + m[o + Q + 1]! * fx) * fy; I.data[(y * S + x) * 4 + 3] = 255 * Math.max(0, Math.min(1, d * u * 0.7 + 0.5)); } g.putImageData(I, 0, 0);
  const t = top.getContext('2d')!; t.drawImage(im, 0, 0, S, S); t.globalCompositeOperation = 'destination-in'; t.drawImage(mk, 0, 0); const dk = dark.getContext('2d')!; dk.drawImage(top, 0, 0); dk.globalCompositeOperation = 'source-atop'; dk.fillStyle = st === 'raw' ? 'rgba(190,122,56,.72)' : 'rgba(140,66,18,.72)'; dk.fillRect(0, 0, S, S);
  const x = c.getContext('2d')!, n = Math.round(lift * u); x.save(); x.shadowColor = 'rgba(60,24,6,.40)'; x.shadowBlur = u * 0.10; x.shadowOffsetX = u * 0.10; x.shadowOffsetY = u * 0.09; x.drawImage(dark, 0, n); x.restore(); for (let i = n; i > 0; i--) x.drawImage(dark, 0, i); x.drawImage(top, 0, 0); return e;
}

// ---------- cutting: wherever the cutter is put ----------
let drag: { s: Slot; e: HTMLElement; id: number; mouse: boolean; x: number; y: number; px: number; py: number; trail: [number, number, number][] } | null = null;
const slotXY = (s: Slot) => [box.tx + s.x, box.ty + s.y] as const;
function near(x: number, y: number) { let b: Slot | null = null, m = q * 1.6 + 16; for (const s of todo()) { const p = slotXY(s), d = Math.hypot(x - p[0], y - p[1]); if (d < m) { m = d; b = s; } } return b; }
function moveDrag(e: PointerEvent) { const d = drag!, [x, y] = pt(e), hi = Math.max(...P[d.s.k].map((p) => p[1]!)); d.px = x; d.py = y - (d.mouse ? 0 : hi * TILT * unit + 40); const w = dough.toWorld(d.px, d.py, 0.34); d.x = w.x; d.y = w.y; d.trail.push([performance.now(), w.x, w.y]); if (d.trail.length > 24) d.trail.shift(); d.e.style.transform = `translate(${d.px}px,${d.py}px) translate(-50%,-50%)`; }
function dropDrag(e: PointerEvent) {
  const d = drag!; drag = null; const back = () => { const p = slotXY(d.s); snd.play('no', { v: 0.5 }); d.e.animate([{}, { transform: `translate(${p[0]}px,${p[1]}px) translate(-50%,-50%) scale(${q / unit})` }], { duration: 220, easing: 'cubic-bezier(.3,.8,.3,1)' }).onfinish = () => { d.e.remove(); d.s.cutter.style.opacity = ''; }; };
  // a finger always slips a little when it is lifted: what counts is where it rested just before
  const now = performance.now(), o = [...d.trail].reverse().find((t) => now - t[0] > 55); if (o && Math.hypot(o[1] - d.x, o[2] - d.y) < 0.22) { d.x = o[1]; d.y = o[2]; } const f = fill(D, P[d.s.k], d.x, d.y); if (e.type !== 'pointerup' || mode !== 'cut' || busy) { back(); return; } if (f < 0.22) { back(); if (d.py < box.ty) say('Kalıbı hamurun üstüne koy!'); return; } void cut(d.s, d.x, d.y, f, d.e);
}
async function cut(s: Slot, x: number, y: number, f: number, e: HTMLElement) {
  busy = true; const my = run, pl = P[s.k], T = (h: number, z = 1, r = 0) => { const p = dough.toScreen(x, y, h); return `translate(${p[0]}px,${p[1]}px) translate(-50%,-50%) scale(${z}) rotate(${r}deg)`; }, go = (k: Keyframe[], ms: number, ease = 'ease-in') => e.animate(k, { duration: ms, easing: ease, fill: 'forwards' }).finished; say('');
  // down to the dough, through it with a little twist, and the scraps jump away from the metal
  await go([{ transform: T(0.34) }, { transform: T(0.62, 1.05), offset: 0.55, easing: 'ease-in' }, { transform: T(0.30) }], 190); if (my !== run) return; const sd = (a: number, b: number) => inside(pl, a, b); dough.groove(sd, x, y, 9); snd.play('squish', { v: 0.6, rate: 1.2 }); buzz(10); await go([{ transform: T(0.30, 1, 0) }, { transform: T(0.16, 1, -3.5) }, { transform: T(0.05, 1, 3) }, { transform: T(0, 1, 0) }], 210, 'ease-out'); if (my !== run) return;
  const mask = f >= 0.985 ? null : maskOf(pl, x, y), D2 = cutOut(D, pl, x, y); s.mask = mask; s.f = f; s.w = wordOf(f); snd.play('cutter'); buzz(f > 0.96 ? 30 : 18); const c = await cookie(s.k, 'raw', mask); if (my !== run) return; D = D2; dough.setFree(D, ONE); dough.groove((a, b) => sd(a, b) + 0.14, x, y, 7); dough.bump(x, y, 1.6, 1.5); const p = dough.toScreen(x, y, 0); dough.poof(p[0], p[1], 16, 0.9); crumbs(pl, x, y);
  c.classList.add('drag'); c.style.width = c.style.height = unit * 4.2 + 'px'; c.style.transform = T(0); fly.insertBefore(c, e); shout(s.w, p[0], p[1] - unit * 1.25, `%${Math.round(f * 100)} dolu`);
  // the cookie sticks in the cutter, comes up with it, and drops out over the tray
  await Promise.all([go([{ transform: T(0) }, { transform: T(0.9, 1.08, -2) }], 230, 'ease-out'), c.animate([{ transform: T(0) }, { transform: T(0.9, 1.08, -2) }], { duration: 230, easing: 'ease-out', fill: 'forwards' }).finished]); if (my !== run) return; void go([{ transform: T(0.9, 1.08, -2) }, { transform: T(2, 1.15), opacity: 0 }], 240, 'ease-in').then(() => e.remove(), () => 0);
  const t = slotXY(s); await c.animate([{ transform: T(0.9, 1.08, -2) }, { transform: `translate(${(p[0] + t[0]) / 2}px,${Math.min(p[1], t[1]) - unit * 0.8}px) translate(-50%,-50%) scale(${(1 + q / unit) / 2}) rotate(12deg)`, offset: 0.45, easing: 'ease-in' }, { transform: `translate(${t[0]}px,${t[1]}px) translate(-50%,-50%) scale(${q / unit})` }], { duration: 430, easing: 'ease-out', fill: 'forwards' }).finished; if (my !== run) return; c.remove(); /* a new box: the old one keeps the end of its flight */ const seat = el('div', 'ck', s.box); seat.append(...c.childNodes); el('i', 'dot ' + s.w, s.box); snd.play('tray'); buzz(8); s.box.animate([{ transform: 'translate(-50%,-50%) scale(1.1,.9)' }, { transform: 'translate(-50%,-50%) scale(.96,1.05)' }, { transform: 'translate(-50%,-50%)' }], { duration: 240 }); busy = false; since++; if (!todo().length && open().length) await nextTray(my); if (my === run) status();
}
/** the full tray slides away to the oven and the next one comes with its cutters */
async function nextTray(my: number) { busy = true; signs(); await wait(260); if (my !== run) return; snd.play('tray', { v: 0.9, rate: 0.9 }); await tray.animate([{ translate: '0 0' }, { translate: '-14px 0', offset: 0.22, easing: 'ease-in' }, { translate: '115% 0' }], { duration: 430, fill: 'forwards' }).finished; if (my !== run) return; cur++; layout(); signs(); snd.play('tray', { v: 0.7, rate: 1.1 }); await tray.animate([{ translate: '-115% 0', easing: 'cubic-bezier(.2,.9,.3,1)' }, { translate: '9px 0', offset: 0.78 }, { translate: '0 0' }], { duration: 480, fill: 'forwards' }).finished; tray.getAnimations().forEach((a) => a.cancel()); if (my !== run) return; buzz(10); busy = false; }
/** small bits of dough that jump off the edge of the cutter */
function crumbs(pl: Poly, x: number, y: number) { for (let i = 0; i < 12; i++) { const a = pl[Math.floor((i / 12) * pl.length)]!; if (sample(D, x + a[0]! * 1.12, y + a[1]! * 1.12) < -0.05 && i % 3) continue; const p = dough.toScreen(x + a[0]!, y + a[1]!, 0.3), e = el('i', 'crumb', fly), dx = a[0]! * (14 + Math.random() * 16), dy = a[1]! * 12; void e.animate([{ transform: `translate(${p[0]}px,${p[1]}px)`, opacity: 1 }, { transform: `translate(${p[0] + dx}px,${p[1] + dy - 22}px) rotate(120deg)`, opacity: 1, offset: 0.45, easing: 'ease-in' }, { transform: `translate(${p[0] + dx * 1.5}px,${p[1] + dy + 8}px) rotate(240deg)`, opacity: 0 }], { duration: 420 + Math.random() * 160, easing: 'ease-out', fill: 'both' }).finished.then(() => e.remove(), () => 0); } }
/** what the button does now, and whether anything still fits */
let act: () => void = () => {};
function status() {
  signs(); const o = open(), rest = areaOf(D), set = (t: string, cls: string, f: () => void) => { main.innerHTML = `<span>${t}</span>`; main.className = 'big ' + cls; act = f; };
  if (!o.length) { set('Pişir', 'red call', () => void finish()); say(''); return; } const small = Math.min(...o.map((s) => polyArea(P[s.k]))), fits = Math.max(...todo().map((s) => best(D, P[s.k]).f));
  if (rest * KEEP < small * 0.45) { set('Böyle pişir', 'red call', () => { o.forEach((s) => { s.w = 'bad'; s.f = 0; }); void finish(); }); say('Hamur bitti! Kalan kurabiye çıkmadı.'); return; }
  if (rest < 0.8 || !since) { set('Yoğur', 'cream', () => say('Önce kes, kalan hamuru sonra yoğur.')); if (kneads && fits < 0.93) say('Hamur tam yetmiyor. En dolu yeri bul!'); return; } set('Yoğur', fits < 0.93 ? 'red call' : 'red', () => void knead()); if (fits < 0.93 && slots.length > o.length) say('Tam sığan yer kalmadı. Yoğur ya da eksik kes!');
}

// ---------- kneading ----------
let kn = 0, kneaded: (() => void) | null = null, touch: number | null = null, last = { x: 0, y: 0 };
const work = (d: number) => { if (mode !== 'knead' || !kneaded) return; kn = Math.min(1, kn + d); dough.silk = Math.max(dough.silk, kn); kbar.style.setProperty('--k', String(kn)); if (kn >= 1 && touch === null) { const f = kneaded; kneaded = null; f(); } };
function press(x: number, y: number) { const w = dough.toWorld(x, y, dough.R * 0.7); if (Math.hypot(w.x, w.y) > dough.R * 1.45) return false; dough.gentle = false; dough.down(w.x, w.y); last = { x, y }; snd.play('squish', { v: 0.95, vary: 0.22 }); buzz(12); if (Math.random() < 0.6) dough.poof(x, y, 5, 0.6); work(0.2); return true; }
/** the rest of the dough: first brought together by hand, then kneaded, then rolled out again, smaller than before */
let heap: Heap | null = null, heaped: (() => void) | null = null;
async function knead() {
  if (mode !== 'cut' || busy || drag) return; const my = run, a = areaOf(D) * KEEP; kneads++; mode = 'heap'; ringP = null; ring(); goal.classList.remove('on'); show('heap'); dough.R = dough.radius(a) * PUCK; heap = new Heap(dough.to!, dough.R); dough.startHeap(heap); dough.bump(0, 0, 0.8, 2.4); snd.play('peel', { v: 0.8, rate: 0.85 }); buzz(20); say(kneads === 1 ? 'Parçaları parmağınla ortaya topla!' : 'Her yoğurmada hamur azalır!'); await new Promise<void>((r) => (heaped = r)); if (my !== run) return;
  mode = 'knead'; touch = null; show('knead'); kbar.style.setProperty('--k', '0'); say(kneads === 1 ? 'Şimdi yoğur: bastır, çek, bırak!' : ''); ball(a); close(); snd.play('slap'); buzz(25); dough.bump(0, 0, 4, 1.1); dough.poof(W / 2, dough.cy, 30, 1.2); kn = 0; await new Promise<void>((r) => (kneaded = r)); if (my !== run) return; await wait(180); if (my !== run) return; snd.play('slap', { v: 0.9, rate: 0.92 }); dough.bump(0, 0, 5, 1.2); await wait(200); if (my !== run) return; await rollAndCut(a, my);
}
function gather(x: number, y: number, first = false) { const w = dough.toWorld(x, y, 0.25), n = heap!.touch(w.x, w.y); if (n) { snd.play('squish', { v: 0.7, rate: 1.1, vary: 0.2 }); buzz(10); dough.bump(w.x, w.y, 1.6, 0.6); dough.poof(x, y, 3, 0.4); } if (!first) way += Math.hypot(x - last.x, y - last.y) / 60; last = { x, y }; dough.awake = 1; }
const ball = (a: number) => { dough.setBall(a, dough.silk); dough.R = dough.radius(a) * PUCK; dough.U.dim!.value = Object.assign(dough.U.dim!.value as object, { x: 1, y: 1 }); };
async function rollAndCut(a: number, my: number) {
  await rollOut(a); if (my !== run) return; const n = pulls, w = rollWord(n, PINF().ideal); rolls.push({ n, ideal: PINF().ideal }); D = lump!.D.slice(); dough.setFree(D, ONE); dough.bump(0, 0, 0.35, 2.4); pin.classList.remove('on'); goal.classList.remove('on'); shout(w, W / 2, cy - unit * 0.6, `${n} çekişte açtın`); mode = 'cut'; since = 0; show('play'); status(); if (!kneads && lv === 0) setTimeout(() => { if (my === run && slots.every((s) => s.w === null)) say('Kalıbı tut, hamura tam oturt ve bırak.'); }, 900);
}

// ---------- a level ----------
async function begin(i: number) {
  lv = i; L = LEVELS[i]!; const my = ++run; mode = 'still'; busy = false; drag = null; held = null; touch = null; kneaded = null; rolled = null; heap = null; heaped = null; dry = 0; kneads = 0; cur = 0; since = 0; rolls = []; tray.getAnimations().forEach((a) => a.cancel()); fly.innerHTML = word.innerHTML = slotsEl.innerHTML = ''; modal.className = 'modal'; table.stop(); tray.classList.remove('hot'); slots = L.trays.flatMap((t, tray) => t.map((k) => ({ k, tray }))).map(({ k, tray }) => { const b = el('div', 'slot', slotsEl), c = el('div', 'cut', b); pic('cut_' + k, '', c); return { k, tray, box: b, cutter: c, x: 0, y: 0, f: 0, w: null, mask: null, ice: -1, pic: null }; }); ringP = null; layout(); signs(); show('roll');
  const a = need() * L.more; dough.silk = 1; ball(a); snd.play('slap', { v: 0.8 }); dough.bump(0, 0, 3.4, 1.2); dough.poof(W / 2, dough.cy, 30); await wait(480); if (my !== run) return; const go = rollAndCut(a, my); say(['Merdaneyi yukarı aşağı çek, her yerden geç!', 'Merdanen büyüdü: 2 çekiş yeter!', 'En büyük merdane: tek çekişte aç!'][i]!); await go;
}
async function finish() {
  if (busy) return; const my = run; mode = 'still'; busy = true; show('done'); say(''); dough.hide(); tray.classList.add('hot'); snd.loop('oven', 0.2); await wait(700); if (my !== run) return; for (const s of slots) { s.box.querySelector('.ck')?.remove(); if (s.f) s.box.prepend(await cookie(s.k, 'plain', s.mask)); } await wait(500); if (my !== run) return; snd.loop('oven', 0); snd.play('ring', { vary: 0 }); buzz(80); tray.classList.remove('hot'); await wait(620); if (my !== run) return;
  await decorate(my); if (my !== run) return; busy = true; mode = 'still'; show('done'); say(''); await wait(350); if (my !== run) return;
  const pts = { perfect: 2, good: 1, bad: 0 }, iced = slots.filter((s) => s.ice >= 0), av = (a: number[]) => a.reduce((x, y) => x + y, 0) / (a.length || 1), of = (v: number): Word => (v >= 1.8 ? 'perfect' : v >= 0.95 ? 'good' : 'bad'), r = rolls[0]!, rw = rollWord(r.n, r.ideal), c = av(slots.map((s) => pts[s.w!])), d = av(iced.map((s) => pts[iceWord(s.ice)])), all = of(c * 0.45 + d * 0.35 + pts[rw] * 0.2);
  modal.innerHTML = ''; const m = el('div', 'panel res', modal); el('h2', all, m, SAY[all]); const list = el('div', 'cks many', m); list.style.setProperty('--n', String(slots.length > 8 ? 5 : 4)); for (const s of slots) { const a = s.ice >= 0 ? s.f * 0.5 + s.ice * 0.5 : s.f, e = el('div', s.f ? of((pts[s.w!] + (s.ice >= 0 ? pts[iceWord(s.ice)] : 0)) / 2) : 'bad', list), k = el('div', 'ck', e); if (s.pic) { const c = el('canvas', '', k); c.width = c.height = 300; c.getContext('2d')!.drawImage(s.pic, 0, 0, 300, 300); } else if (s.f) k.append(...(await cookie(s.k, 'plain', s.mask, 300)).childNodes); el('small', '', e, s.f ? `%${Math.round(a * 100)}` : 'çıkmadı'); }
  const row = (n: string, w: Word, t: string) => `<b>${n}</b><b class="${w}">${SAY[w].replace('!', '')}</b><small>${t}</small>`; el('div', 'rows', m, row('Merdane', rw, `${r.n} çekiş (en iyi ${r.ideal})`) + row('Kesme', of(c), `%${Math.round(av(slots.map((s) => s.f)) * 100)}, ${kneads} yoğurma`) + row('Süsleme', of(d), `%${Math.round(av(iced.map((s) => s.ice)) * 100)}`));
  const b = (t: string, c: string, f: () => void) => { const x = el('button', c, m, t); x.type = 'button'; x.onclick = () => { snd.wake(); snd.play('wood', { v: 0.7 }); f(); }; }; b(lv < 2 ? 'Sonraki' : 'Baştan oyna', 'big red', () => void begin(lv < 2 ? lv + 1 : 0)); b('Bu bölümü tekrar dene', 'text', () => void begin(lv)); modal.className = 'modal on'; busy = false; if (all === 'perfect') snd.tune([0, 4, 7, 12, 16], 0.085, 0.55); else snd.play('paper');
}

// ---------- icing by hand ----------
/** where the plate stands: between the awning and the tray */
function plateAt() { const y0 = W * 0.255 + 50, y1 = box.ty - 4, w = Math.min(W * 0.97, (y1 - y0) / 0.90, 460); return { w, x: W / 2, y: (y0 + y1) / 2 + 2 }; }
async function decorate(my: number) {
  mode = 'ice'; busy = true; dough.hide(); show('ice'); const p = plateAt(); table.place(p.x, p.y, p.w); table.el.classList.add('on'); cur = -1; await nextTray(my); if (my !== run) return; let first = 0;
  for (cur = 0; ; ) {
    for (const s of here()) {
      if (!s.f) continue; const b = P[s.k], X = b.map((v) => v[0]!), Y = b.map((v) => v[1]!), u = Math.min((p.w * 0.70) / (Math.max(...X) - Math.min(...X)), (p.w * 0.62) / ((Math.max(...Y) - Math.min(...Y)) * TILT), p.w * 0.33), m = s.mask, d = (x: number, y: number) => { if (!m) return inside(b, x, y); const a = (x / (2 * HALF) + 0.5) * (Q - 1), c = (y / (2 * HALF) + 0.5) * (Q - 1), i = Math.floor(a), j = Math.floor(c); if (i < 0 || j < 0 || i >= Q - 1 || j >= Q - 1) return -1; const o = j * Q + i, fx = a - i, fy = c - j; return (m[o]! * (1 - fx) + m[o + 1]! * fx) * (1 - fy) + (m[o + Q]! * (1 - fx) + m[o + Q + 1]! * fx) * fy; };
      // the cookie comes from the tray to the plate
      const c = await cookie(s.k, 'plain', m, 640); if (my !== run) return; c.classList.add('drag'); c.style.width = c.style.height = u * 4.2 + 'px'; const from = slotXY(s), T = (x: number, y: number, z: number, r = 0) => `translate(${x}px,${y}px) translate(-50%,-50%) scale(${z}) rotate(${r}deg)`, up = T((from[0] + p.x) / 2, Math.min(from[1], p.y) - 10, (1 + q / u) / 2 + 0.12, -6), small = q / u; c.style.transform = T(p.x, p.y, 1); const done = table.ice(s.k, c, d, u); if (!done) { s.ice = -2; continue; } s.box.querySelector('.ck')?.remove(); snd.play('paper', { v: 0.4 }); void c.animate([{ transform: T(from[0], from[1], small) }, { transform: up, offset: 0.55 }, { transform: T(p.x, p.y, 1) }], { duration: 330, easing: 'ease-out' }).finished.then(() => { snd.play('tray', { v: 0.5, rate: 1.3 }); }, () => 0);
      table.tell = (t) => { if (t !== '*') say(t); else if (first < 2) { say('Şimdi süs serp: bas ve gezdir!'); first = 2; } else say(''); }; if (!first) { first = 1; say('Kremayı noktaların üstüne sık!'); } busy = false; const o = await done; if (my !== run) return; busy = true; first = 2; say('');
      const w = iceWord(o.f); s.ice = o.f; s.pic = o.pic; shout(w, p.x, p.y - p.w * 0.385, `%${Math.round(o.f * 100)} süs`); await wait(w === 'perfect' ? 520 : 420); if (my !== run) return;
      const v = el('div', 'ck drag', fly); v.append(o.pic); v.style.width = v.style.height = u * 4.2 + 'px'; table.stop(); await v.animate([{ transform: T(p.x, p.y, 1) }, { transform: up, offset: 0.4 }, { transform: T(from[0], from[1], small) }], { duration: 330, easing: 'ease-in-out', fill: 'forwards' }).finished; if (my !== run) return; v.remove(); const seat = el('div', 'ck', s.box); seat.append(o.pic); snd.play('tray'); buzz(8); signs();
    }
    if (cur >= L.trays.length - 1) break; await nextTray(my); if (my !== run) return;
  }
  table.el.classList.remove('on');
}

// ---------- fingers ----------
main.onclick = () => { snd.wake(); if (mode === 'cut' && !busy && !drag) { buzz(8); act(); } };
F.addEventListener('pointerdown', (e) => {
  snd.wake(); if ((e.target as Element).closest('button,.modal.on')) return; const [x, y] = pt(e);
  if (mode === 'ice' && touch === null) { e.preventDefault(); touch = e.pointerId; table.down(x, y); }
  else if (mode === 'roll' && !held && lump && !lump.closing) { e.preventDefault(); const w = dough.toWorld(x, y, 0.42); held = { id: e.pointerId, x: w.x, y: w.y, x0: w.x, dir: 0, from: w.y, top: w.y, on: false, dough: false }; gain = 0; putPin(w.x, w.y); }
  else if (mode === 'heap' && touch === null) { e.preventDefault(); touch = e.pointerId; gather(x, y, true); }
  else if (mode === 'knead' && touch === null) { if (press(x, y)) touch = e.pointerId; }
  else if (mode === 'cut' && !drag && !busy) { const s = near(x, y); if (!s) return; e.preventDefault(); const d = el('div', 'drag', fly); pic('cut_' + s.k, '', d); d.style.width = d.style.height = unit * 4.2 + 'px'; s.cutter.style.opacity = '0'; drag = { s, e: d, id: e.pointerId, mouse: e.pointerType === 'mouse', x: 0, y: 0, px: 0, py: 0, trail: [] }; snd.play('tray', { v: 0.35, rate: 1.35 }); buzz(6); moveDrag(e); }
});
addEventListener('pointermove', (e) => { const [x, y] = pt(e); if (held && e.pointerId === held.id) { for (const c of e.getCoalescedEvents?.() ?? []) if (mode === 'roll') { const p = pt(c); rollMove(p[0], p[1]); } if (mode === 'roll') rollMove(x, y); } else if (drag && e.pointerId === drag.id) moveDrag(e); else if (touch === e.pointerId && mode === 'ice') { for (const c of e.getCoalescedEvents?.() ?? [e]) { const p = pt(c); table.move(p[0], p[1]); } } else if (touch === e.pointerId && mode === 'heap') gather(x, y); else if (touch === e.pointerId) { const w = dough.toWorld(x, y, dough.R * 0.7), d = Math.hypot(x - last.x, y - last.y); dough.move(w.x, w.y); way += d / 60; last = { x, y }; work((d / dough.unit) * 0.045); } });
const up = (e: PointerEvent) => { if (held && e.pointerId === held.id) { rollEnd(); held = null; } else if (drag && e.pointerId === drag.id) dropDrag(e); else if (touch === e.pointerId && mode === 'ice') { touch = null; table.up(); } else if (touch === e.pointerId && mode === 'heap') { touch = null; heap!.up(); } else if (touch === e.pointerId) { touch = null; dough.up(); snd.play('peel', { v: 0.5, rate: 1.15 }); work(0.02); } }; addEventListener('pointerup', up); addEventListener('pointercancel', up);

let t0 = performance.now();
function frame(n: number) {
  requestAnimationFrame(frame); const dt = Math.min(0.12, (n - t0) / 1000); t0 = n; speed += (way / Math.max(0.004, dt) - speed) * (1 - Math.exp(-11 * dt)); way = 0; snd.loop('rolling', mode === 'roll' && held?.on && speed > 0.2 ? Math.min(0.9, speed * 0.14) : 0, 0.75 + Math.min(0.6, speed * 0.05)); snd.loop('stretch', (mode === 'knead' || mode === 'heap') && touch !== null && speed > 0.3 ? Math.min(0.85, speed * 0.2) : 0);
  if (mode === 'roll' && lump?.settle(dt)) { held = null; snd.loop('rolling', 0); const f = rolled; rolled = null; f?.(); }
  if (mode === 'heap' && heap) { const p0 = heap.P.length; if (heap.step(Math.min(dt, 0.04))) { snd.play('slap', { v: 0.6, rate: 1.15, vary: 0.15 }); buzz(18); dough.bump(heap.x, heap.y, 1.5, 0.8); const p = dough.toScreen(0, 0, 0.3); dough.poof(p[0], p[1], 8, 0.7); } else if (heap.P.length < p0) buzz(8); if (heap.done && heaped) { const f = heaped; heaped = null; f(); } }
  if (Math.abs(eye.u - dough.unit) > 0.2 || Math.abs(eye.y - dough.cy) > 0.3) { const k = 1 - Math.exp(-9 * dt); dough.view(dough.unit + (eye.u - dough.unit) * k, W / 2, dough.cy + (eye.y - dough.cy) * k); if (mode === 'roll' && !held && pulls === 1 && lump) putPin(0, lump.size + 0.75); ring(); }
  if (mode === 'ice') table.frame(Math.min(dt, 0.05)); dough.step(dt);
}
addEventListener('resize', layout); void snd.load(); for (const l of LEVELS) for (const k of l.trays.flat()) { void img('raw_' + k); void img('plain_' + k); } void begin(0); requestAnimationFrame(frame);
Object.assign(window, { __d: { table, finish, maskOf, get rolls() { return rolls; }, cutOut, Heap, field, sheet, get s() { return { mode, lv, cur, since, busy, pulls, W, H, unit, cy, slots, lump, heap, D, kneads, pin: PINF() }; }, best, P, dough, begin, slotXY, fill } });
