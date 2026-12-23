// Playing by hand: the pin is moved over the dough freely, the cookies are cut wherever the player puts the cutter, and iced with a piping bag. The menu, the oven and the seals belong to main.ts.
import './hand.css';
import { type Dough, TILT } from './dough.ts';
import { snd, buzz } from './sound.ts';
import { lang } from './text.ts';
import { type Poly, type Word, Heap, N, Spread, areaOf, best, cutOut, field, fill, inside, pinFor, polyArea, rollWord, sample, sheet, wordOf } from './free.ts';
import { IceTable } from './icetable.ts'; import { iceWord } from './ice.ts';
import OUT from './outlines.json' with { type: 'json' };
export type Kind = 'candy' | 'moon' | 'carrot' | 'heart' | 'tree' | 'star' | 'crown' | 'man'; const P = OUT as unknown as Record<Kind, Poly>;
/** t = the cookies, at most four on a tray; a = how much dough there is; p = which pin; n = the pulls it takes at best; k = how often one may knead for the seal. Made by tools/tune.ts */
export interface HandLevel { t: Kind[][]; a: number; p: 0 | 1 | 2; n: number; k: number }
const WORDS = {
  tr: { perfect: 'Mükemmel!', good: 'İyi', bad: 'Kötü', pull: '#. çekiş', soon: 'Sırada', upDown: 'Merdaneyi yukarı aşağı çek!', flat: 'Orası zaten açıldı. Kalın yerlerin üstünden geç!', side: 'Yana kay, kalın yerlerden de geç!', onDough: 'Kalıbı hamurun üstüne koy!', full: '%# dolu', toOven: 'Fırına ver', asIs: 'Böyle pişir', gone: 'Hamur bitti! Kalan kurabiye çıkmadı.', knead: 'Yoğur', first: 'Önce kes, kalan hamuru sonra yoğur.', tight: 'Hamur tam yetmiyor. En dolu yeri bul!', noRoom: 'Tam sığan yer kalmadı. Yoğur ya da eksik kes!', gather: 'Parçaları parmağınla ortaya topla!', less: 'Her yoğurmada hamur azalır!', kneadGo: 'Şimdi yoğur: bastır, çek, bırak!', opened: '# çekişte açtın', put: 'Kalıbı tut, hamura tam oturt ve bırak.', roll: 'Merdaneyi yukarı aşağı çek, her yerden geç!', iced: '%# süs', pipe: 'Kremayı noktaların üstüne sık!', strew: 'Şimdi süs serp: bas ve gezdir!', rest: 'Kalan noktaların üstünden de geç!' },
  en: { perfect: 'Perfect!', good: 'Good', bad: 'Bad', pull: 'Pull #', soon: 'Next', upDown: 'Pull the pin up and down!', flat: 'That part is flat already. Go over the thick parts!', side: 'Move sideways and roll the thick parts too!', onDough: 'Put the cutter on the dough!', full: '#% full', toOven: 'Bake them', asIs: 'Bake as it is', gone: 'No dough left! The last cookie is missing.', knead: 'Knead', first: 'Cut first, then knead what is left.', tight: 'There is not quite enough dough. Find the fullest spot!', noRoom: 'No full spot left. Knead, or cut with a gap!', gather: 'Push the pieces together with your finger!', less: 'Each kneading costs some dough!', kneadGo: 'Now knead: press, pull, let go!', opened: 'Rolled in #', put: 'Take the cutter, fit it on the dough and let go.', roll: 'Pull the pin up and down, over every part!', iced: '#% iced', pipe: 'Pipe the icing over the dots!', strew: 'Now the sprinkles: press and move!', rest: 'Go over the remaining dots too!' },
};
export const word_ = (w: Word) => WORDS[lang][w];
type Say = Exclude<keyof typeof WORDS.tr, Word>; const T_ = (k: Say, n?: number | string) => WORDS[lang][k].replace('#', String(n ?? ''));
const ONE = { w: 1, h: 1, c: [1] }, PUCK = 0.80, KEEP = 0.85, /** the biggest sheet, in squares: big and middle ones are seen from nearly the same height, only very little dough comes closer */ BIG = 29.5;
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
export type Slot = { k: Kind; tr: 0 | 1; choc: boolean; tone: ''; gone?: boolean; box: HTMLElement; cutter: HTMLElement; x: number; y: number; f: number; w: Word | null; mask: Float32Array | null; ice: number; pic: HTMLCanvasElement | null };
export interface Host { F: HTMLElement; dough: Dough; canvas: HTMLElement; pin: HTMLElement; pinPart: HTMLElement[]; tray: HTMLElement; slotsEl: HTMLElement; info: HTMLElement; kbar: HTMLElement; main: HTMLElement; fly: HTMLElement; box: { tw: number; th: number; tx: number; ty: number }; el: <K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, p?: Element, html?: string) => HTMLElementTagNameMap[K]; pic: (n: string, cls?: string, p?: Element) => HTMLImageElement; art: (n: string) => string; say: (s: string) => void; show: (s: string) => void }
export type Hand = ReturnType<typeof createHand>;
export function createHand({ F, dough, canvas, pin, pinPart, tray, slotsEl, info, kbar, main, fly, box, el, pic, art, say, show }: Host) {
const goal = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); goal.classList.add('max'); F.insertBefore(goal, canvas); const word = document.createElement('div'); word.className = 'word'; fly.after(word); const table = new IceTable(F, tray);

// ---------- state ----------
/** the fingers and the clock belong to this part of the game only while it is `on` */ let on = false, shade = 1, lvN = 0;
let mode: 'still' | 'roll' | 'cut' | 'heap' | 'knead' | 'ice' = 'still', W = 390, H = 844, unit = 60, cy = 300, q = 26, run = 0, L: HandLevel = { t: [['heart']], a: 8, p: 0, n: 2, k: 1 }, D = new Float32Array(N * N), slots: Slot[] = [], kneads = 0, cur: 0 | 1 = 0, since = 0, busy = false;
const PINF = () => pinFor(L.p, L.a), open = () => slots.filter((s) => s.w === null), here = () => slots.filter((s) => s.tr === cur), todo = () => here().filter((s) => s.w === null);
const eye = { u: 60, y: 300 }, look = (u: number, y: number, jump = false) => { eye.u = u; eye.y = y; if (jump) dough.view(u, W / 2, y); };
const close = () => look(Math.min(W / (dough.R * 2 + 2.3), unit * 1.5, (H * 0.36) / dough.R), H * 0.40);
function layout() {
  const r = F.getBoundingClientRect(); W = r.width; H = r.height; const B = sheet(Math.max(BIG * 0.6, Math.min(BIG, L.a * 1.3)), 1), w = 2 * Math.max(...B.map((p) => Math.abs(p[0]!))) + 0.15, h = 2 * Math.max(...B.map((p) => Math.abs(p[1]!))), y0 = W * 0.255 + 46, y1 = box.ty - 8; unit = Math.min((W * 0.95) / w, (y1 - y0) / (h * TILT + 0.3), 92); cy = (y0 + y1) / 2 + 4; if (on) { if (mode === 'knead') close(); else look(unit, cy, true); }
  const size = (k: Kind, a: 0 | 1) => { const v = P[k].map((p) => p[a]!); return Math.max(...v) - Math.min(...v); }, rows = [0, 1].map((t) => slots.filter((s) => s.tr === t)).filter((R) => R.length), pw = box.tw * 0.8; q = Math.min(W * 0.09, ...rows.map((R) => Math.min(pw / (R.reduce((a, s) => a + size(s.k, 0), 0) + 0.6 * (R.length + 1)), (box.th * 0.62) / (Math.max(1, ...R.map((s) => size(s.k, 1))) * TILT + 0.5))));
  for (const R of rows) { const wd = R.map((s) => size(s.k, 0) * q), gap = (pw - wd.reduce((a, b) => a + b, 0)) / (R.length + 1); let x = box.tw * 0.5 - pw / 2; R.forEach((s, i) => { x += gap + wd[i]! / 2; s.x = x; s.y = box.th * 0.5; x += wd[i]! / 2; Object.assign(s.box.style, { left: s.x + 'px', top: s.y + 'px', width: q * 4.2 + 'px', height: q * 4.2 + 'px' }); s.box.classList.toggle('off', s.tr !== cur); }); } if (table.el.classList.contains('on') && table.state === 'off') { const p = plateAt(); table.place(p.x, p.y, p.w); } if (on && mode === 'roll' && lump && !held) putPin(0, lump.size + 0.75); ring();
}
/** the line on the table the dough can grow to */
let ringP: Poly | null = null; function ring() { goal.setAttribute('viewBox', `0 0 ${W} ${H}`); goal.innerHTML = ringP ? `<path d="M${ringP.map(([x, y]) => dough.toScreen(x! * 1.015, y! * 1.015, 0).map((v) => v.toFixed(1)).join(' ')).join('L')}Z"/>` : ''; }
function signs() { info.innerHTML = ''; const chip = (ic: string, s: string) => { const c = el('span', '', info); if (ic) pic(ic, '', c); el('b', '', c, s); return c; }; if (mode === 'ice') { const c = slots.filter((s) => s.f && s.ice > -2); chip('ic_cookie', `${c.filter((s) => s.ice >= 0).length}/${c.length}`); return; } if (mode === 'roll') chip('', `<i class="mini"></i>${T_('pull', pulls)}`); else chip('ic_cookie', `${slots.length - open().length}/${slots.length}`); if (mode !== 'roll') { const e = chip('ic_knead', `${kneads}/${L.k}`); if (kneads > L.k) e.className = 'over'; } const nx = cur ? undefined : L.t[1]; if (nx && mode !== 'roll') { const n = el('span', 'soon', info, `<b>${T_('soon')}</b>`); for (const k of nx) pic('cut_' + k, '', n); } }
/** a word that jumps up over the dough */
function shout(w: Word, x: number, y: number, small = '') { word.innerHTML = ''; const e = el('div', w, word, `<b>${word_(w)}</b>${small ? `<small>${small}</small>` : ''}`), half = Math.min(W / 2, 138); e.style.left = Math.max(half, Math.min(W - half, x)) + 'px'; e.style.top = Math.max(W * 0.255 + 82, y) + 'px'; if (w === 'perfect') { snd.tune([0, 4, 7, 12], 0.06, 0.5); buzz(40); for (let i = 0; i < 14; i++) { const c = el('i', 'conf', fly), a = (i / 14) * 6.28, r = 60 + Math.random() * 50; c.style.background = ['#ffd23f', '#fff', '#ff5d8f'][i % 3]!; void c.animate([{ transform: `translate(${x}px,${y}px) scale(.4)`, opacity: 1 }, { transform: `translate(${x + Math.cos(a) * r}px,${y + Math.sin(a) * r * 0.8}px) rotate(${a * 90}deg)`, opacity: 1, offset: 0.6 }, { transform: `translate(${x + Math.cos(a) * r * 1.2}px,${y + Math.sin(a) * r + 14}px) scale(.5)`, opacity: 0 }], { duration: 680, easing: 'ease-out', fill: 'both' }).finished.then(() => c.remove(), () => 0); } } else if (w === 'good') snd.tune([0, 4], 0.07, 0.4); else { snd.play('no', { v: 0.8, rate: 0.85 }); buzz(60); F.animate([{ translate: 0 }, { translate: '-5px' }, { translate: '5px' }, { translate: 0 }], { duration: 200 }); } }

// ---------- the pin ----------
/** dir = the way the pin is going now (up -1, down 1); from/top = where this pass began and how far it has come */
let held: { id: number; x: number; y: number; x0: number; dir: number; from: number; top: number; on: boolean; dough: boolean } | null = null, pulls = 1, lump: Spread | null = null, rolled: (() => void) | null = null;
const pt = (e: PointerEvent) => { const r = F.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const; };
/** the pin always lies from left to right, under the finger */
function putPin(x: number, y: number) {
  const long = PINF().long, s = (0.86 * dough.unit * [0.80, 0.92, 1.05][L.p]!) / 92 * 1.12, b = Math.max(24, long * dough.unit - 20 * s), e = Math.round(230 * s), w = 2 * Math.round((b + 404 * s) / 2), m = w - 2 * e, k = m / 440, put = (i: number, X: number, wd: number, iw: number, ix: number) => { const im = pinPart[i]!, d = im.parentElement!; d.style.left = X + 'px'; d.style.width = wd + 'px'; im.style.width = iw + 'px'; im.style.left = ix + 'px'; };
  put(0, 0, e, 900 * s, 0); put(1, e, m, 900 * k, -230 * k); put(2, w - e, e, 900 * s, e - 900 * s); const [px, py] = dough.toScreen(x, y, 0.42); pin.style.width = w + 'px'; pin.style.height = 254 * s + 'px'; pin.style.transform = `translate(${px - w / 2}px,${py - 107 * s}px)`;
}
function rollOut(area: number) {
  const O = sheet(area, kneads * 5 + 1); ringP = O; mode = 'roll'; pulls = 1; const my = run; show('roll'); look(unit, cy); lump = new Spread(field(O), Math.min(0.62, dough.R / Math.sqrt(area / Math.PI))); dough.startSpread(lump); signs(); setTimeout(() => { if (my === run) ring(); }, 420); goal.classList.add('on'); putPin(0, lump.size + 0.75); pin.classList.add('on');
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
function pass() { const h = held!; if (!h.on || mode !== 'roll' || lump!.closing) return; const l = Math.abs(h.top - h.from); if (l < 0.5 || !h.dough) { if (Math.abs(h.x - h.x0) > 1.2 && l < 0.5) say(T_('upDown')); return; } dry = gain < 0.012 ? dry + 1 : 0; if (dry) say(T_('flat')); else if (pulls === 1 && lvN < 3) say(T_('side')); gain = 0; h.dough = false; pulls++; lump!.lift(); signs(); }
function rollEnd() { pass(); }

// ---------- a cookie with exactly the dough that was under the cutter ----------
const IM = new Map<string, HTMLImageElement>(), img = async (n: string) => { let i = IM.get(n); if (!i) { i = new Image(); i.src = art(n); IM.set(n, i); } await i.decode().catch(() => 0); return i; }, ready = (l: HandLevel) => Promise.all(l.t.flat().flatMap((k) => [img('raw_' + k), img('plain_' + k)]));
const Q = 97, HALF = 2.1;
/** which part of the cutter had dough in it: distance to the edge of the piece, inside the cutter and inside the old outline of the dough */
const maskOf = (pl: Poly, x: number, y: number, from = D) => { const m = new Float32Array(Q * Q); for (let j = 0; j < Q; j++) for (let i = 0; i < Q; i++) { const a = (i / (Q - 1) - 0.5) * 2 * HALF, b = (j / (Q - 1) - 0.5) * 2 * HALF; m[j * Q + i] = Math.min(inside(pl, a, b) - 0.02, sample(from, x + a, y + b)); } return m; };
/** baked darker or paler: the colour is laid into the picture itself */
function tint(c: HTMLCanvasElement) { if (shade === 1) return; const g = c.getContext('2d')!, k = document.createElement('canvas'); k.width = c.width; k.height = c.height; k.getContext('2d')!.drawImage(c, 0, 0); g.globalCompositeOperation = shade < 1 ? 'multiply' : 'soft-light'; g.fillStyle = shade < 1 ? `rgb(${[1.06, 0.97, 0.9].map((v) => Math.round(255 * Math.min(1, shade * v))).join()})` : 'rgba(255,240,205,.8)'; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'destination-in'; g.drawImage(k, 0, 0); g.globalCompositeOperation = 'source-over'; }
function cookie(k: Kind, st: 'raw' | 'plain', m: Float32Array | null, px = 420) {
  const e = el('div', 'ck'), im = IM.get(st + '_' + k)!; if (!m) { if (st === 'raw' || shade === 1) pic(st + '_' + k, '', e); else { const c = el('canvas', '', e); c.width = c.height = px; c.getContext('2d')!.drawImage(im, 0, 0, px, px); tint(c); } return e; }
  const c = el('canvas', '', e), S = px, u = S / 4.2, mk = document.createElement('canvas'), top = document.createElement('canvas'), dark = document.createElement('canvas'); for (const z of [c, mk, top, dark]) z.width = z.height = S;
  // the upper side lies a little higher in the picture than the table, so the missing piece is moved up by that much
  const lift = 0.30 * Math.cos((65 * Math.PI) / 180), g = mk.getContext('2d')!, I = g.createImageData(S, S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const X = (x / S - 0.5) * 4.2, Y = ((y / S - 0.5) * 4.2 + lift) / TILT, a = (X / (2 * HALF) + 0.5) * (Q - 1), b = (Y / (2 * HALF) + 0.5) * (Q - 1), i = Math.max(0, Math.min(Q - 2, a | 0)), j = Math.max(0, Math.min(Q - 2, b | 0)), fx = a - i, fy = b - j, o = j * Q + i, d = (m[o]! * (1 - fx) + m[o + 1]! * fx) * (1 - fy) + (m[o + Q]! * (1 - fx) + m[o + Q + 1]! * fx) * fy; I.data[(y * S + x) * 4 + 3] = 255 * Math.max(0, Math.min(1, d * u * 0.7 + 0.5)); } g.putImageData(I, 0, 0);
  const t = top.getContext('2d')!; t.drawImage(im, 0, 0, S, S); t.globalCompositeOperation = 'destination-in'; t.drawImage(mk, 0, 0); const dk = dark.getContext('2d')!; dk.drawImage(top, 0, 0); dk.globalCompositeOperation = 'source-atop'; dk.fillStyle = st === 'raw' ? 'rgba(190,122,56,.72)' : 'rgba(140,66,18,.72)'; dk.fillRect(0, 0, S, S);
  const x = c.getContext('2d')!, n = Math.round(lift * u); x.save(); x.shadowColor = 'rgba(60,24,6,.40)'; x.shadowBlur = u * 0.10; x.shadowOffsetX = u * 0.10; x.shadowOffsetY = u * 0.09; x.drawImage(dark, 0, n); x.restore(); for (let i = n; i > 0; i--) x.drawImage(dark, 0, i); x.drawImage(top, 0, 0); if (st === 'plain') tint(c); return e;
}

// ---------- cutting: wherever the cutter is put ----------
let drag: { s: Slot; e: HTMLElement; id: number; mouse: boolean; x: number; y: number; px: number; py: number; trail: [number, number, number][] } | null = null;
const slotXY = (s: Slot) => [box.tx + s.x, box.ty + s.y] as const;
function near(x: number, y: number) { let b: Slot | null = null, m = q * 1.6 + 16; for (const s of todo()) { const p = slotXY(s), d = Math.hypot(x - p[0], y - p[1]); if (d < m) { m = d; b = s; } } return b; }
function moveDrag(e: PointerEvent) { const d = drag!, [x, y] = pt(e), hi = Math.max(...P[d.s.k].map((p) => p[1]!)); d.px = x; d.py = y - (d.mouse ? 0 : hi * TILT * unit + 40); const w = dough.toWorld(d.px, d.py, 0.34); d.x = w.x; d.y = w.y; d.trail.push([performance.now(), w.x, w.y]); if (d.trail.length > 24) d.trail.shift(); d.e.style.transform = `translate(${d.px}px,${d.py}px) translate(-50%,-50%)`; }
function dropDrag(e: PointerEvent) {
  const d = drag!; drag = null; const back = () => { const p = slotXY(d.s); snd.play('no', { v: 0.5 }); d.e.animate([{}, { transform: `translate(${p[0]}px,${p[1]}px) translate(-50%,-50%) scale(${q / unit})` }], { duration: 220, easing: 'cubic-bezier(.3,.8,.3,1)' }).onfinish = () => { d.e.remove(); d.s.cutter.style.opacity = ''; }; };
  // a finger always slips a little when it is lifted: what counts is where it rested just before
  const now = performance.now(), o = [...d.trail].reverse().find((t) => now - t[0] > 55); if (o && Math.hypot(o[1] - d.x, o[2] - d.y) < 0.22) { d.x = o[1]; d.y = o[2]; } const f = fill(D, P[d.s.k], d.x, d.y); if (e.type !== 'pointerup' || mode !== 'cut' || busy) { back(); return; } if (f < 0.22) { back(); if (d.py < box.ty) say(T_('onDough')); return; } void cut(d.s, d.x, d.y, f, d.e);
}
async function cut(s: Slot, x: number, y: number, f: number, e: HTMLElement) {
  busy = true; const my = run, pl = P[s.k], T = (h: number, z = 1, r = 0) => { const p = dough.toScreen(x, y, h); return `translate(${p[0]}px,${p[1]}px) translate(-50%,-50%) scale(${z}) rotate(${r}deg)`; }, go = (k: Keyframe[], ms: number, ease = 'ease-in') => e.animate(k, { duration: ms, easing: ease, fill: 'forwards' }).finished; say('');
  // down to the dough, through it with a little twist, and the scraps jump away from the metal
  await go([{ transform: T(0.34) }, { transform: T(0.62, 1.05), offset: 0.55, easing: 'ease-in' }, { transform: T(0.30) }], 190); if (my !== run) return; const sd = (a: number, b: number) => inside(pl, a, b); dough.groove(sd, x, y, 9); snd.play('squish', { v: 0.6, rate: 1.2 }); buzz(10); await go([{ transform: T(0.30, 1, 0) }, { transform: T(0.16, 1, -3.5) }, { transform: T(0.05, 1, 3) }, { transform: T(0, 1, 0) }], 210, 'ease-out'); if (my !== run) return;
  const mask = f >= 0.985 ? null : maskOf(pl, x, y), D2 = cutOut(D, pl, x, y); s.mask = mask; s.f = f; s.w = wordOf(f); snd.play('cutter'); buzz(f > 0.96 ? 30 : 18); const c = cookie(s.k, 'raw', mask); D = D2; dough.setFree(D, ONE); dough.groove((a, b) => sd(a, b) + 0.14, x, y, 7); dough.bump(x, y, 1.6, 1.5); const p = dough.toScreen(x, y, 0); dough.poof(p[0], p[1], 16, 0.9); crumbs(pl, x, y);
  c.classList.add('drag'); c.style.width = c.style.height = unit * 4.2 + 'px'; c.style.transform = T(0); fly.insertBefore(c, e); shout(s.w, p[0], p[1] - unit * 1.25, T_('full', Math.round(f * 100)));
  // the cookie sticks in the cutter, comes up with it, and drops out over the tray
  await Promise.all([go([{ transform: T(0) }, { transform: T(0.9, 1.08, -2) }], 230, 'ease-out'), c.animate([{ transform: T(0) }, { transform: T(0.9, 1.08, -2) }], { duration: 230, easing: 'ease-out', fill: 'forwards' }).finished]); if (my !== run) return; void go([{ transform: T(0.9, 1.08, -2) }, { transform: T(2, 1.15), opacity: 0 }], 240, 'ease-in').then(() => e.remove(), () => 0);
  const t = slotXY(s); await c.animate([{ transform: T(0.9, 1.08, -2) }, { transform: `translate(${(p[0] + t[0]) / 2}px,${Math.min(p[1], t[1]) - unit * 0.8}px) translate(-50%,-50%) scale(${(1 + q / unit) / 2}) rotate(12deg)`, offset: 0.45, easing: 'ease-in' }, { transform: `translate(${t[0]}px,${t[1]}px) translate(-50%,-50%) scale(${q / unit})` }], { duration: 430, easing: 'ease-out', fill: 'forwards' }).finished; if (my !== run) return; c.remove(); /* a new box: the old one keeps the end of its flight */ const seat = el('div', 'ck', s.box); seat.append(...c.childNodes); el('i', 'dot ' + s.w, s.box); snd.play('tray'); buzz(8); s.box.animate([{ transform: 'translate(-50%,-50%) scale(1.1,.9)' }, { transform: 'translate(-50%,-50%) scale(.96,1.05)' }, { transform: 'translate(-50%,-50%)' }], { duration: 240 }); busy = false; since++; if (!todo().length && open().length) await nextTray(my, 1); if (my === run) status();
}
/** the full tray slides away to the oven and the next one comes with its cutters */
async function nextTray(my: number, to: 0 | 1) { busy = true; signs(); await wait(260); if (my !== run) return; snd.play('tray', { v: 0.9, rate: 0.9 }); await tray.animate([{ translate: '0 0' }, { translate: '-14px 0', offset: 0.22, easing: 'ease-in' }, { translate: '115% 0' }], { duration: 430, fill: 'forwards' }).finished; if (my !== run) return; cur = to; layout(); signs(); snd.play('tray', { v: 0.7, rate: 1.1 }); await tray.animate([{ translate: '-115% 0', easing: 'cubic-bezier(.2,.9,.3,1)' }, { translate: '9px 0', offset: 0.78 }, { translate: '0 0' }], { duration: 480, fill: 'forwards' }).finished; tray.getAnimations().forEach((a) => a.cancel()); if (my !== run) return; buzz(10); busy = false; }
/** small bits of dough that jump off the edge of the cutter */
function crumbs(pl: Poly, x: number, y: number) { for (let i = 0; i < 12; i++) { const a = pl[Math.floor((i / 12) * pl.length)]!; if (sample(D, x + a[0]! * 1.12, y + a[1]! * 1.12) < -0.05 && i % 3) continue; const p = dough.toScreen(x + a[0]!, y + a[1]!, 0.3), e = el('i', 'crumb', fly), dx = a[0]! * (14 + Math.random() * 16), dy = a[1]! * 12; void e.animate([{ transform: `translate(${p[0]}px,${p[1]}px)`, opacity: 1 }, { transform: `translate(${p[0] + dx}px,${p[1] + dy - 22}px) rotate(120deg)`, opacity: 1, offset: 0.45, easing: 'ease-in' }, { transform: `translate(${p[0] + dx * 1.5}px,${p[1] + dy + 8}px) rotate(240deg)`, opacity: 0 }], { duration: 420 + Math.random() * 160, easing: 'ease-out', fill: 'both' }).finished.then(() => e.remove(), () => 0); } }
/** what the button does now, and whether anything still fits */
let act: () => void = () => {}, played: (() => void) | null = null; const done = () => { say(''); mode = 'still'; const f = played; played = null; f?.(); };
function status() {
  signs(); const o = open(), rest = areaOf(D), set = (t: string, cls: string, f: () => void) => { main.innerHTML = `<span>${t}</span>`; main.className = 'big ' + cls; act = f; };
  if (!o.length) { set(T_('toOven'), 'red call', done); say(''); return; } const small = Math.min(...o.map((s) => polyArea(P[s.k]))), fits = Math.max(...todo().map((s) => best(D, P[s.k]).f));
  if (rest * KEEP < small * 0.45) { set(T_('asIs'), 'red call', () => { o.forEach((s) => { s.w = 'bad'; s.f = 0; s.gone = true; s.cutter.style.opacity = '0'; }); done(); }); say(T_('gone')); return; }
  if (rest < 0.8 || !since) { set(T_('knead'), 'cream', () => say(T_('first'))); if (kneads && fits < 0.93) say(T_('tight')); return; } set(T_('knead'), fits < 0.93 ? 'red call' : 'red', () => void knead()); if (fits < 0.93 && slots.length > o.length) say(T_('noRoom'));
}

// ---------- kneading ----------
let kn = 0, kneaded: (() => void) | null = null, touch: number | null = null, last = { x: 0, y: 0 };
const work = (d: number) => { if (mode !== 'knead' || !kneaded) return; kn = Math.min(1, kn + d); dough.silk = Math.max(dough.silk, kn); kbar.style.setProperty('--k', String(kn)); if (kn >= 1 && touch === null) { const f = kneaded; kneaded = null; f(); } };
function press(x: number, y: number) { const w = dough.toWorld(x, y, dough.R * 0.7); if (Math.hypot(w.x, w.y) > dough.R * 1.45) return false; dough.gentle = false; dough.down(w.x, w.y); last = { x, y }; snd.play('squish', { v: 0.95, vary: 0.22 }); buzz(12); if (Math.random() < 0.6) dough.poof(x, y, 5, 0.6); work(0.2); return true; }
/** the rest of the dough: first brought together by hand, then kneaded, then rolled out again, smaller than before */
let heap: Heap | null = null, heaped: (() => void) | null = null;
async function knead() {
  if (mode !== 'cut' || busy || drag) return; const my = run, a = areaOf(D) * KEEP; kneads++; mode = 'heap'; ringP = null; ring(); goal.classList.remove('on'); show('heap'); dough.R = dough.radius(a) * PUCK; heap = new Heap(dough.to!, dough.R); dough.startHeap(heap); dough.bump(0, 0, 0.8, 2.4); snd.play('peel', { v: 0.8, rate: 0.85 }); buzz(20); say(T_(kneads === 1 ? 'gather' : 'less')); await new Promise<void>((r) => (heaped = r)); if (my !== run) return;
  mode = 'knead'; touch = null; show('knead'); kbar.style.setProperty('--k', '0'); say(kneads === 1 ? T_('kneadGo') : ''); ball(a); close(); snd.play('slap'); buzz(25); dough.bump(0, 0, 4, 1.1); dough.poof(W / 2, dough.cy, 30, 1.2); kn = 0; await new Promise<void>((r) => (kneaded = r)); if (my !== run) return; await wait(180); if (my !== run) return; snd.play('slap', { v: 0.9, rate: 0.92 }); dough.bump(0, 0, 5, 1.2); await wait(200); if (my !== run) return; await rollAndCut(a, my);
}
function gather(x: number, y: number, first = false) { const w = dough.toWorld(x, y, 0.25), n = heap!.touch(w.x, w.y); if (n) { snd.play('squish', { v: 0.7, rate: 1.1, vary: 0.2 }); buzz(10); dough.bump(w.x, w.y, 1.6, 0.6); dough.poof(x, y, 3, 0.4); } if (!first) way += Math.hypot(x - last.x, y - last.y) / 60; last = { x, y }; dough.awake = 1; }
const ball = (a: number) => { dough.setBall(a, dough.silk); dough.R = dough.radius(a) * PUCK; dough.U.dim!.value = Object.assign(dough.U.dim!.value as object, { x: 1, y: 1 }); };
async function rollAndCut(a: number, my: number) {
  await rollOut(a); if (my !== run) return; const n = pulls, w = rollWord(n, kneads ? Math.min(L.n, PINF().ideal) : L.n); D = lump!.D.slice(); dough.setFree(D, ONE); dough.bump(0, 0, 0.35, 2.4); pin.classList.remove('on'); goal.classList.remove('on'); shout(w, W / 2, cy - unit * 0.6, T_('opened', n)); mode = 'cut'; since = 0; show('play'); status(); if (!kneads && lvN < 2) setTimeout(() => { if (my === run && slots.every((s) => s.w === null)) say(T_('put')); }, 900);
}

// ---------- a level ----------
/** forgets everything that was going on */
function stop() { run++; on = false; mode = 'still'; busy = false; drag = null; held = null; touch = null; kneaded = rolled = heaped = played = null; heap = null; lump = null; dry = 0; kneads = 0; cur = 0; since = 0; shade = 1; slots = []; ringP = null; ring(); goal.classList.remove('on'); pin.classList.remove('on'); tray.getAnimations().forEach((a) => a.cancel()); word.innerHTML = ''; table.stop(); table.el.classList.remove('on'); F.classList.remove('dn'); dough.free = false; }
/** the empty tray of a level */
function build(l: HandLevel) { stop(); L = l; slotsEl.innerHTML = ''; slots = L.t.flatMap((t, tr) => t.map((k) => ({ k, tr }))).map(({ k, tr }) => { const b = el('div', 'slot', slotsEl), c = el('div', 'cut', b); pic('cut_' + k, '', c); return { k, tr: tr as 0 | 1, choc: false, tone: '' as const, box: b, cutter: c, x: 0, y: 0, f: 0, w: null, mask: null, ice: -1, pic: null }; }); F.classList.add('dn'); void ready(l); layout(); return slots; }
/** rolling out, cutting and kneading, until the player gives the tray to the oven */
async function play(n: number) {
  const my = run; lvN = n; on = true; main.innerHTML = `<span>${T_('knead')}</span>`; main.className = 'big cream'; act = () => {}; layout(); signs(); show('roll'); dough.silk = 1; ball(L.a); snd.play('slap', { v: 0.8 }); dough.bump(0, 0, 3.4, 1.2); dough.poof(W / 2, dough.cy, 30); await Promise.all([ready(L), wait(420)]); if (my !== run) return; const end = new Promise<void>((r) => (played = r)); void rollAndCut(L.a, my); if (n < 4) say(T_('roll')); await end; if (my === run) on = false;
}

// ---------- icing by hand ----------
/** where the plate stands: between the awning and the tray */
function plateAt() { const y0 = W * 0.255 + 50, y1 = box.ty - 4, w = Math.min(W * 0.97, (y1 - y0) / 0.90, 460); return { w, x: W / 2, y: (y0 + y1) / 2 + 2 }; }
async function decorate(from: 0 | 1, look_: number) {
  const my = run; on = true; cur = from; shade = look_;
mode = 'ice'; busy = true; dough.hide(); show('ice'); signs(); const p = plateAt(); table.place(p.x, p.y, p.w); table.el.classList.add('on'); await wait(260); if (my !== run) return; let first = lvN < 3 ? 0 : 2;
  for (;;) {
    for (const s of here()) {
      if (!s.f) continue; const b = P[s.k], X = b.map((v) => v[0]!), Y = b.map((v) => v[1]!), u = Math.min((p.w * 0.70) / (Math.max(...X) - Math.min(...X)), (p.w * 0.62) / ((Math.max(...Y) - Math.min(...Y)) * TILT), p.w * 0.33), m = s.mask, d = (x: number, y: number) => { if (!m) return inside(b, x, y); const a = (x / (2 * HALF) + 0.5) * (Q - 1), c = (y / (2 * HALF) + 0.5) * (Q - 1), i = Math.floor(a), j = Math.floor(c); if (i < 0 || j < 0 || i >= Q - 1 || j >= Q - 1) return -1; const o = j * Q + i, fx = a - i, fy = c - j; return (m[o]! * (1 - fx) + m[o + 1]! * fx) * (1 - fy) + (m[o + Q]! * (1 - fx) + m[o + Q + 1]! * fx) * fy; };
      // the cookie comes from the tray to the plate
      const c = cookie(s.k, 'plain', m, 640); c.classList.add('drag'); c.style.width = c.style.height = u * 4.2 + 'px'; const from = slotXY(s), T = (x: number, y: number, z: number, r = 0) => `translate(${x}px,${y}px) translate(-50%,-50%) scale(${z}) rotate(${r}deg)`, up = T((from[0] + p.x) / 2, Math.min(from[1], p.y) - 10, (1 + q / u) / 2 + 0.12, -6), small = q / u; c.style.transform = T(p.x, p.y, 1); const done = table.ice(s.k, c, d, u); if (!done) { s.ice = -2; continue; } s.box.querySelector('.ck')?.remove(); table.el.classList.add('wait'); setTimeout(() => table.el.classList.remove('wait'), 300); snd.play('paper', { v: 0.4 }); void c.animate([{ transform: T(from[0], from[1], small) }, { transform: up, offset: 0.55 }, { transform: T(p.x, p.y, 1) }], { duration: 330, easing: 'ease-out' }).finished.then(() => { snd.play('tray', { v: 0.5, rate: 1.3 }); }, () => 0);
      table.tell = (t) => { if (t === '+') say(T_('rest')); else if (t === '*' && first < 2) { say(T_('strew')); first = 2; } else say(''); }; if (!first) { first = 1; say(T_('pipe')); } busy = false; const o = await done; if (my !== run) return; busy = true; first = 2; say('');
      const w = iceWord(o.f); s.ice = o.f; s.pic = o.pic; shout(w, p.x, p.y - p.w * 0.385, T_('iced', Math.round(o.f * 100))); await wait(w === 'perfect' ? 520 : 420); if (my !== run) return;
      const v = el('div', 'ck drag', fly); v.append(o.pic); v.style.width = v.style.height = u * 4.2 + 'px'; table.stop(); await v.animate([{ transform: T(p.x, p.y, 1) }, { transform: up, offset: 0.4 }, { transform: T(from[0], from[1], small) }], { duration: 330, easing: 'ease-in-out', fill: 'forwards' }).finished; if (my !== run) return; v.remove(); const seat = el('div', 'ck', s.box); seat.append(o.pic); snd.play('tray'); buzz(8); signs();
    }
    if (cur !== from || L.t.length < 2) break; await nextTray(my, from ? 0 : 1); if (my !== run) return;
  }
  table.el.classList.remove('on'); on = false; mode = 'still'; show('serve');
}

// ---------- fingers ----------
const button = () => { if (on && mode === 'cut' && !busy && !drag) act(); };
F.addEventListener('pointerdown', (e) => {
  if (!on || (e.target as Element).closest('button,.modal.on,.shop.on')) return; const [x, y] = pt(e);
  if (mode === 'ice' && touch === null) { e.preventDefault(); touch = e.pointerId; table.down(x, y); }
  else if (mode === 'roll' && !held && lump && !lump.closing) { e.preventDefault(); const w = dough.toWorld(x, y, 0.42); held = { id: e.pointerId, x: w.x, y: w.y, x0: w.x, dir: 0, from: w.y, top: w.y, on: false, dough: false }; gain = 0; putPin(w.x, w.y); }
  else if (mode === 'heap' && touch === null) { e.preventDefault(); touch = e.pointerId; gather(x, y, true); }
  else if (mode === 'knead' && touch === null) { if (press(x, y)) touch = e.pointerId; }
  else if (mode === 'cut' && !drag && !busy) { const s = near(x, y); if (!s) return; e.preventDefault(); const d = el('div', 'drag', fly); pic('cut_' + s.k, '', d); d.style.width = d.style.height = unit * 4.2 + 'px'; s.cutter.style.opacity = '0'; drag = { s, e: d, id: e.pointerId, mouse: e.pointerType === 'mouse', x: 0, y: 0, px: 0, py: 0, trail: [] }; snd.play('tray', { v: 0.35, rate: 1.35 }); buzz(6); moveDrag(e); }
});
addEventListener('pointermove', (e) => { if (!on) return; const [x, y] = pt(e); if (held && e.pointerId === held.id) { for (const c of e.getCoalescedEvents?.() ?? []) if (mode === 'roll') { const p = pt(c); rollMove(p[0], p[1]); } if (mode === 'roll') rollMove(x, y); } else if (drag && e.pointerId === drag.id) moveDrag(e); else if (touch === e.pointerId && mode === 'ice') { for (const c of e.getCoalescedEvents?.() ?? [e]) { const p = pt(c); table.move(p[0], p[1]); } } else if (touch === e.pointerId && mode === 'heap') gather(x, y); else if (touch === e.pointerId) { const w = dough.toWorld(x, y, dough.R * 0.7), d = Math.hypot(x - last.x, y - last.y); dough.move(w.x, w.y); way += d / 60; last = { x, y }; work((d / dough.unit) * 0.045); } });
const up = (e: PointerEvent) => { if (!on) return; if (held && e.pointerId === held.id) { rollEnd(); held = null; } else if (drag && e.pointerId === drag.id) dropDrag(e); else if (touch === e.pointerId && mode === 'ice') { touch = null; table.up(); } else if (touch === e.pointerId && mode === 'heap') { touch = null; heap!.up(); } else if (touch === e.pointerId) { touch = null; dough.up(); snd.play('peel', { v: 0.5, rate: 1.15 }); work(0.02); } }; addEventListener('pointerup', up); addEventListener('pointercancel', up);

function frame(dt: number) {
  if (!on) return; speed += (way / Math.max(0.004, dt) - speed) * (1 - Math.exp(-11 * dt)); way = 0; snd.loop('rolling', mode === 'roll' && held?.on && speed > 0.2 ? Math.min(0.9, speed * 0.14) : 0, 0.75 + Math.min(0.6, speed * 0.05)); snd.loop('stretch', (mode === 'knead' || mode === 'heap') && touch !== null && speed > 0.3 ? Math.min(0.85, speed * 0.2) : 0);
  if (mode === 'roll' && lump?.settle(dt)) { held = null; snd.loop('rolling', 0); const f = rolled; rolled = null; f?.(); }
  if (mode === 'heap' && heap) { const p0 = heap.P.length; if (heap.step(Math.min(dt, 0.04))) { snd.play('slap', { v: 0.6, rate: 1.15, vary: 0.15 }); buzz(18); dough.bump(heap.x, heap.y, 1.5, 0.8); const p = dough.toScreen(0, 0, 0.3); dough.poof(p[0], p[1], 8, 0.7); } else if (heap.P.length < p0) buzz(8); if (heap.done && heaped) { const f = heaped; heaped = null; f(); } }
  if (Math.abs(eye.u - dough.unit) > 0.2 || Math.abs(eye.y - dough.cy) > 0.3) { const k = 1 - Math.exp(-9 * dt); dough.view(dough.unit + (eye.u - dough.unit) * k, W / 2, dough.cy + (eye.y - dough.cy) * k); if (mode === 'roll' && !held && pulls === 1 && lump) putPin(0, lump.size + 0.75); ring(); }
  if (mode === 'ice') table.frame(Math.min(dt, 0.05));
}
/** nobody touches the screen: where the glove is that shows the move; t = 0 to 1 along its way */
let tipAt: { D: Float32Array; x: number; y: number; s: Slot } | null = null;
const idle = () => touch === null && !held && !drag && !busy && (mode === 'roll' || mode === 'knead' || mode === 'heap' || (mode === 'cut' && lvN < 3 && !!todo().length) || (mode === 'ice' && (table.state === 'pipe' || table.state === 'strew')));
function showMove(t: number): [number, number] | null {
  if (mode === 'roll') return dough.toScreen(0, (0.5 - t) * 2 * ((lump?.size ?? 2) + 0.5)).slice(0, 2) as [number, number];
  if (mode === 'knead') return [W / 2 + (0.2 + t) * dough.R * dough.unit * 0.8, dough.cy - t * dough.R * dough.unit * 0.3];
  if (mode === 'heap') { const p = heap?.P.filter((v) => !v.eaten).sort((a, b) => Math.hypot(b.x, b.y) - Math.hypot(a.x, a.y))[0]; if (!p) return null; const a = dough.toScreen(p.x * (1.15 - t * 0.95), p.y * (1.15 - t * 0.95)); return [a[0], a[1]]; }
  if (mode === 'ice') return table.show(t);
  if (!tipAt || tipAt.D !== D || tipAt.s.w) { const s = todo()[0]; if (!s) return null; const b = best(D, P[s.k]); tipAt = { D, s, x: b.x, y: b.y }; } const z = tipAt!, a = slotXY(z.s), b = dough.toScreen(z.x, z.y); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}
return {
  idle, show: showMove, build, play, stop, decorate, button, frame, layout,
  /** a cookie of this level, whole or with its missing piece */ cookie: (i: number, st: 'raw' | 'plain') => cookie(slots[i]!.k, st, slots[i]!.mask),
  /** the words on the screen again, after the language was changed */ words: () => { say(''); if (mode === 'cut') status(); else signs(); },
  /** the mean of all cookies, and how many are not even good */ cut: () => ({ f: slots.reduce((a, s) => a + s.f, 0) / slots.length, bad: slots.filter((s) => s.w === 'bad').length, kneads }), iced: () => { const a = slots.filter((s) => s.ice >= 0); return { f: a.reduce((x, s) => x + s.ice, 0) / (a.length || 1), bad: a.filter((s) => iceWord(s.ice) === 'bad').length }; },
  get on() { return on; }, get slots() { return slots; }, get cur() { return cur; }, get unit() { return unit; }, get cy() { return cy; }, get q() { return q; },
  /** for the tests that play with a mouse */ get s() { return { mode, cur, since, busy, pulls, W, H, unit, cy, slots, lump, heap, D, kneads, pin: PINF(), ringP, L }; }, table, best, P, slotXY, fill, maskOf, cutOut, Heap, field, sheet,
};
}
