import '@fontsource/grandstander/latin-800.css'; import '@fontsource/grandstander/latin-ext-800.css'; import '@fontsource/patrick-hand/latin-400.css'; import '@fontsource/patrick-hand/latin-ext-400.css';
import './style.css';
import { LEVELS as OLD, COCOA_AT, COLOUR_AT, BOXES as OLD_BOXES, COLOUR_OK, FEW, NEED as OLD_NEED, ORDER, type Bake, goals, guest, sealsIn } from './plan.ts';
import { Dough, TILT } from './dough.ts';
import { snd, buzz, feel } from './sound.ts';
import { type Lang, lang, speak, NAME, t } from './text.ts';
import { type Kind, type Level, type Sheet, type Tone, CELLS, alive, canKnead, cut, dims, fits, knead, left, handful, lost, mixed, needs, rest, solve, spotsFor, start, toneAt, toneOf, turn } from './rules.ts';
import { faces } from './mood.ts';
import { type Hand, type HandLevel, createHand } from './hand.ts';
import BAG from './deco/bag.webp?url';
import HL from './hand.json' with { type: 'json' };
const ART = import.meta.glob('./art/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>, art = (n: string) => (n === 'bag' ? BAG : ART[`./art/${n}.webp`]) ?? '';
/** the game with rolling, cutting and icing by hand (npm run hamur:elle); without it the old game on squares is built */
declare const __HAND__: boolean; const HAND = typeof __HAND__ === 'boolean' && __HAND__;
const CODES: Record<string, number> = { w: 1, c: 3, y: 5, b: 6 }, HLV = HL as unknown as HandLevel[], NH = HLV.length - 1, asLevel = (l: HandLevel): Level => { const w = Math.round(Math.sqrt(l.a * 1.2)), h = Math.max(2, Math.round(l.a / w)), d = l.d; return { w, h, ...(d ? { tone: l.c!.join(''), c: Array.from({ length: w * h }, (_, i) => CODES[(d.ax ? Math.floor(i / w) < h / 2 : i % w < w / 2) ? d.a : d.b]!) } : {}), order: l.t.flat(), first: l.t[1] ? l.t[0]!.length : undefined, par: l.k, spare: 0 }; };
const LEVELS = HAND ? HLV.slice(0, NH).map(asLevel) : OLD, BOXES = HAND ? HLV.slice(NH).map(asLevel) : OLD_BOXES, NEED = HAND ? [5, 11, 19, 30, 45, 63, 86, 112] : OLD_NEED;
/** after the last level the later ones come round again */ const nth = (i: number) => (i < LEVELS.length ? i : 20 + ((i * 11) % (LEVELS.length - 20))), level = (i: number): Level => LEVELS[nth(i)]!;
const BREADS = ['pogaca', 'simit', 'baget', 'kruvasan', 'corek', 'pide', 'ekmek', 'ev'], KEY = HAND ? 'cookiemood-elle-v1' : 'sonhamur-v1';
/** while the game is tried out: holding the level plate in the menu opens a card to jump to any level. Set to false for the shops */
const TRIAL = true;
const save = { v: 4, lv: 0, seals: [] as number[], boxSeals: [] as number[], breads: 0, boxes: 0, mute: false, still: false, lang: '' as Lang | '', seen: 0, oven: 0 }; try { const o = JSON.parse(localStorage.getItem(KEY) ?? '{}') as { v?: number; lv?: number; seals?: number[] }; if (!o.v) o.lv = Math.min(o.lv ?? 0, COCOA_AT[0]! - 1); /* older saves meet a new dough from its first level */ if ((o.v ?? 0) < 3) o.lv = Math.min(o.lv ?? 0, COLOUR_AT[0]! - 1); if ((o.v ?? 0) < 4) o.seals = Array(o.lv ?? 0).fill(ORDER | COLOUR_OK); /* there were no seals yet: two for every finished level */ Object.assign(save, o, { v: 4 }); } catch { /* private window */ }
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* private window */ } };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', parent?: Element, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; parent?.append(e); return e; };
const pic = (n: string, cls = '', parent?: Element) => { const e = el('img', cls, parent); e.src = art(n); e.alt = ''; e.draggable = false; return e; };
const F = document.querySelector<HTMLElement>('#frame')!; feel.on = !save.still; if (save.lang) speak(save.lang);
for (const n of ['board', 'red', 'mint', 'cream', 'sign', 'signg', 'pill', 'awn', 'awnshop', 'base']) F.style.setProperty('--' + n, `url("${art(n)}")`);
const btn = (cls: string, label: string, f: () => void, parent: Element) => { const b = el('button', cls, parent, label); b.type = 'button'; b.onclick = () => { snd.wake(); snd.play('wood', { v: 0.7 }); buzz(8); f(); }; return b; };
const disc = (ic: string, c: string, label: string, f: () => void, parent: Element) => { const b = btn('disc', '', f, parent); pic('disc_' + c, 'base', b); if (ic) pic('ic_' + ic, 'ic', b); b.setAttribute('aria-label', label); return b; };

// ---------- the counter ----------
pic('counter', 'bg', F);
const logo = el('div', 'title', F); pic('title', '', logo); const mood = faces(logo, pic, calm, () => mode === 'menu' && !modal.classList.contains('on') && !shopEl.classList.contains('on'), () => { snd.wake(); snd.play('pop', { v: 0.7, rate: 1.25 }); buzz(10); }); const cv = el('canvas', 'dough', F), dough = new Dough(cv);
const pin = el('div', 'pin', F), pinPart = ['l', 'm', 'r'].map((c) => pic('pin', '', el('div', c, pin)));
// the bakery front: awning with the level sign on top, the counter base with the buttons below
el('div', 'cab', F); el('div', 'awn', F); const tray = el('div', 'tray', F), pal = el('div', 'pal', tray); pic('tray', 'pan', tray); const slotsEl = el('div', 'slots', tray);
const hud = el('div', 'hud', F), homeB = disc('home', 'c', '', () => home(), hud), sign = el('div', 'sign', hud); const gearB = disc('gear', 'c', '', () => settings(), hud), chipsEl = el('div', 'todo', F), kbar = el('div', 'kbar', F, '<i></i>');
const foot = el('div', 'foot', F), undoB = disc('undo', 'c', '', () => undo(), foot), kneadB = btn('big red', '', () => tryKnead(), foot), askB = disc('', 'c', '', () => void ask(), foot); const face = el('span', 'face', askB); pic('face_chef', '', face);
const menu = el('div', 'menu', F), lvE = el('div', 'lvl', menu), playB = btn('play', '', () => void start_(), menu), mrow = el('div', 'mrow', menu), setB = btn('rnd', '', () => settings(), mrow), shopB = btn('rnd', '', () => shop(), mrow);
const againB = btn('retry', '', () => { nextB.classList.remove('in'); void onward(-1, lvN); }, F), nextB = btn('big red nextb', '', () => onNext(), F); let onNext = () => {};
const tip = el('div', 'tip', F), oven = el('div', 'oven', F), modal = el('div', 'modal', F), shopEl = el('div', 'shop', F), fly = el('div', 'fly', F);
/** every word that stays on screen; called again when the language changes */
function words() {
  document.documentElement.lang = lang; document.title = NAME;
  for (const [b, w] of [[homeB, t.toMenu], [gearB, t.settings], [undoB, t.undo], [askB, t.hint]] as const) b.setAttribute('aria-label', w); setB.innerHTML = ''; pic('rnd_gear', '', setB); el('span', '', setB, t.settings); shopB.innerHTML = ''; pic('rnd_shop', '', shopB); el('span', '', shopB, t.shop); againB.innerHTML = ''; const d = el('i', '', againB); pic('disc_c', '', d); pic('ic_undo', '', d); el('span', '', againB, t.retry);
}
snd.on = !save.mute;

// ---------- state ----------
let mode: 'menu' | 'goals' | 'play' | 'knead' | 'roll' | 'bake' | 'ice' | 'hand' | 'still' = 'still', lvN = 0, L = level(0), G = goals(0), S: Sheet = start(L), open: number[] = [], kneads = 0, extra = false, redo = false, hist: { S: Sheet; open: number[]; chips: Record<number, number[][]>; got: Record<number, Tone>; kneads: number }[] = [], got: Record<number, Tone> = {}, chips: Record<number, number[][]> = {}, W = 390, H = 844, unit = 60, q = 26, cy = 300, run = 0;
/** seals so far; `extra` = a handful of dough was added in this level, so the seal for few kneads is gone; `redo` = a tray was burnt or raw, so the seal for the colour is gone */
const seals = () => sealsIn(save.seals) + sealsIn(save.boxSeals), won = () => (boxN < 0 ? save.seals[lvN] : save.boxSeals[boxN]) ?? 0;
/** which order box is open (-1 = a normal level); `got` = the colour each cut cookie really has */
let boxN = -1; const load = (i: number, b = -1) => { lvN = i; boxN = b; L = b < 0 ? level(i) : BOXES[b]!; G = b < 0 ? goals(i) : { bake: 'golden' }; slots = []; open = all(); /* nothing of a level that was left half way may stay */ }, title = () => (boxN < 0 ? `${t.level} ${lvN + 1}` : t.boxes[boxN]!), all = () => L.order.map((_, i) => i), count = () => needs(L, all()).n, dyed = () => !!L.c?.some((v) => v > 4), isFree = (i: number) => dyed() && !toneOf(L, i), colour = (i: number) => got[i] ?? toneOf(L, i), waiting = () => (save.boxes < Math.min(BOXES.length, save.breads - 2) ? save.boxes : -1);
type Slot = { gone?: boolean; tr: 0 | 1; k: Kind; choc: boolean; tone: Tone; box: HTMLElement; cutter: HTMLElement; x: number; y: number };
/** `cur` = the tray on the counter. Four cookies fit on one, so a bigger order has two: the full one slides away and an empty one comes */
let slots: Slot[] = [], cur: 0 | 1 = 0; const here = (i: number) => slots[i]?.tr === cur;
/** how wide each cookie really is, in squares: the room between them is shared out evenly by eye */
const WIDE: Record<Kind, number> = { dot: 0.86, candy: 1.89, moon: 1.83, carrot: 0.9, heart: 1.89, tree: 2.62, star: 2.67, crown: 3, man: 2.9 };
const box = { tw: 0, th: 0, tx: 0, ty: 0 };
/** the part of the game that is played by hand; it shares the counter, the dough and the tray with the rest */
const hg: Hand = HAND ? createHand({ F, dough, canvas: cv, pin, pinPart, tray, slotsEl, info: chipsEl, kbar, main: kneadB, fly, box, el, pic, art, say: (s) => sayIt(s), show: (s) => show(s) }) : (null as unknown as Hand), handLevel = () => HLV[boxN < 0 ? nth(lvN) : NH + boxN]!;
/** a cookie of the tray as it looks now */
const mk = (i: number, st: 'raw' | 'plain') => { const s = slots[i]!; return HAND ? hg.cookie(i, st) : cookie(s.k, st, s.choc, colour(i), chips[i]); };
/** a copy of the tray: pictures that were drawn by the game have to be drawn again */
const paint = (e: HTMLElement) => { const a = tray.querySelectorAll('canvas'); e.querySelectorAll('canvas').forEach((c, i) => { c.width = a[i]!.width; c.height = a[i]!.height; if (c.width) c.getContext('2d')!.drawImage(a[i]!, 0, 0); }); return e; };
function layout(now = true) {
  const r = F.getBoundingClientRect(); W = r.width; H = r.height; F.style.setProperty('--w', W + 'px'); F.style.setProperty('--h', H + 'px'); dough.size(W, H);
  box.tw = Math.min(W * 1.02, 560, (H * 0.30) / 0.595); box.th = box.tw * 0.595; box.tx = (W - box.tw) / 2; box.ty = H - Math.max(92, H * 0.118) - box.th; Object.assign(tray.style, { width: box.tw + 'px', height: box.th + 'px', left: box.tx + 'px', top: box.ty + 'px' });
  F.style.setProperty('--ty', box.ty + 'px'); place(now);
}
/** where the dough should be on screen; the picture glides there */
const eye = { u: 60, y: 300 }, look = (u: number, y: number, jump = false) => { eye.u = u; eye.y = y; if (jump) dough.view(u, W / 2, y); };
function place(now = true) {
  if (mode === 'menu' || mode === 'goals') { cy = H * (mode === 'menu' ? 0.475 : 0.345); look(Math.min(W / 5.9, H / 12) * (mode === 'menu' ? 1 : 0.86), cy, now); return; }
  if (HAND) { if (slots.length) { hg.layout(); unit = hg.unit; cy = hg.cy; q = hg.q; } return; }
  const y0 = W * 0.255 + 46, y1 = box.ty - 6, dh = (L.h + 0.35) * TILT; unit = Math.min((W * 0.92) / (L.w + 0.25), (y1 - y0) / dh, 92); cy = y0 + (unit * dh) / 2 + Math.min(26, (y1 - y0 - unit * dh) / 2); if (mode === 'knead') close(); else look(unit, cy, mode !== 'still');
  const trays = [0, 1].map((k) => slots.filter((s) => !s.gone && s.tr === k)), n = Math.max(trays[0]!.length, trays[1]!.length), pw = box.tw * 0.8, ph = box.th * 0.66; let mh = 1; for (const s of slots) mh = Math.max(mh, dims(s.k)[1]);
  // as big as the widest row allows, in one row or in two; both trays of an order use the same size
  const gap = L.either ? 0.75 : 0.62, lines = (rows: number) => trays.flatMap((on) => { const f = rows > 1 ? Math.ceil(on.length / 2) : on.length; return [on.slice(0, f), on.slice(f)]; }), size = (rows: number) => Math.min(ph / rows / (mh * TILT + (rows > 1 ? 0.42 : 0.6)), unit * 0.9, W * 0.088, ...lines(rows).map((l) => pw / (l.reduce((a, s) => a + WIDE[s.k], 0) + gap * (l.length + 1)))), two = n > 4 || (n === 4 && !L.either && size(2) > size(1) * 1.12); q = size(two ? 2 : 1);
  for (const on of trays) { const first = two ? Math.ceil(on.length / 2) : on.length; on.forEach((s, i) => { const r = i < first ? 0 : 1, line = r ? on.slice(first) : on.slice(0, first), wd = line.map((z) => WIDE[z.k] * q), gap = (pw - wd.reduce((a, b) => a + b, 0)) / (line.length + 1), j = r ? i - first : i; s.x = box.tw * 0.5 - pw / 2 + gap * (j + 1) + wd.slice(0, j).reduce((a, b) => a + b, 0) + wd[j]! / 2 + (s.k === 'moon' ? 0.05 * q : 0); s.y = box.th * 0.492 + 0.08 * q + (on.length > first ? (r - 0.5) * (ph / 2) : 0); Object.assign(s.box.style, { left: s.x + 'px', top: s.y + 'px', width: q * 4.2 + 'px', height: q * 4.2 + 'px' }); }); }
  (L.either ?? []).forEach(([a, b], i) => { const e = pairs[i], p = slots[a!], r = slots[b!]; if (!e || !p || !r) return; const [w0, h0] = dims(p.k), [w1, h1] = dims(r.k), x0 = p.x - (w0 * q) / 2 - 9, x1 = r.x + (w1 * q) / 2 + 9, h = Math.max(h0, h1) * q * TILT + 20; Object.assign(e.style, { left: x0 + 'px', width: x1 - x0 + 'px', top: p.y - h / 2 + 'px', height: h + 'px' }); (e.firstChild as HTMLElement).style.left = (p.x + (w0 * q) / 2 + r.x - (w1 * q) / 2) / 2 - x0 + 'px'; });
}
/** the plates under two cutters of which only one is baked */
let pairs: HTMLElement[] = [];
const close = () => look(Math.min(W / (dough.R * 2 + 2.3), unit * 1.5, (H * 0.36) / dough.R), H * 0.42);
/** the pin is drawn in three parts, so the barrel can be as long as the dough while the handles keep their shape; `s` = size of one picture pixel */
function setPin(y: number, barrel: number, s: number) {
  const e = Math.round(230 * s), w = 2 * Math.round((barrel + 404 * s) / 2), m = w - 2 * e, k = m / 440, put = (i: number, x: number, wd: number, iw: number, ix: number) => { const im = pinPart[i]!, d = im.parentElement!; d.style.left = x + 'px'; d.style.width = wd + 'px'; im.style.width = iw + 'px'; im.style.left = ix + 'px'; };
  put(0, 0, e, 900 * s, 0); put(1, e, m, 900 * k, -230 * k); put(2, w - e, e, 900 * s, e - 900 * s); pin.style.width = w + 'px'; pin.style.height = 254 * s + 'px'; pin.style.transform = `translate(${Math.round(W / 2) - w / 2}px,${y - 107 * s}px)`;
}
const dress = (k: Kind, st: 'raw' | 'plain' | 'done' | 'full', choc: boolean, tone: Tone) => (st === 'done' && choc ? 'choc_' + k : `${tone === 'w' ? '' : tone}${st}_${k}`);
/** a cookie whose colour is free changes its colour all the time */
const any = (k: Kind, st: 'full' | 'done', p: Element) => { const e = el('span', 'any', p); for (const c of ['y', 'b', 'g']) pic(c + st + '_' + k, '', e); return e; };
function cookie(k: Kind, st: 'raw' | 'plain' | 'done' | 'full', choc: boolean, tone: Tone, ch: number[][] = []) { const e = el('div', 'ck'); pic(dress(k, st, choc, tone), '', e); if (choc && st !== 'done') { const [w, h] = dims(k); for (const [a, b] of ch) { const c = pic('chip', 'chip', e); c.style.left = 50 + ((a! + 0.5 - w / 2) / 4.2) * 100 + '%'; c.style.top = 50 + (((b! + 0.5 - h / 2) * TILT - 0.30 * 0.42) / 4.2) * 100 + '%'; } } return e; }
/** the bubble is only as wide as its longest line */
const snug = (p: HTMLElement) => { const r = document.createRange(); r.selectNodeContents(p); const w = r.getBoundingClientRect().width; if (w) p.style.width = Math.ceil(w) + 40 + 'px'; };
/** The chef teaches from a strip above the dough, in the place of the plates with what is still to do, so he never covers the dough.
 * At the end a neighbour comes up from behind the tray and says thank you */
let palN = 0; function pop(who: string, words_: string, ms = 0, cls = '') {
  const my = ++palN; if (!words_ || !cls) pal.classList.remove('in'); if (!words_ || cls) { tip.classList.remove('in'); F.classList.remove('talk'); } if (!words_) return;
  if (!cls) { if (tip.dataset.k !== who + words_ || !tip.classList.contains('in')) { tip.dataset.k = who + words_; tip.innerHTML = ''; const d = el('div', 'disc', tip); pic('disc_c', '', d); pic(who, '', el('span', 'face', d)); snug(el('p', '', tip, words_)); snd.play('paper', { v: 0.35, rate: 1.3 }); } tip.classList.add('in'); F.classList.add('talk'); if (ms) setTimeout(() => { if (my === palN) { tip.classList.remove('in'); F.classList.remove('talk'); } }, ms); return; }
  if (pal.dataset.k !== who + words_ || !pal.classList.contains('in')) { pal.className = 'pal ' + cls; pal.dataset.k = who + words_; pal.innerHTML = ''; pic(who, 'who', pal); snug(el('p', '', pal, words_)); void pal.offsetWidth; pal.classList.add('in'); snd.play('paper', { v: 0.35, rate: 1.3 }); }
}
const sayIt = (s: string, ms = 0) => pop('face_chef', s, ms);
const show = (c: string) => { if (c === 'goals' && F.dataset.on !== 'goals') landing(90, 620); F.dataset.on = c; };
/** the sounds of an awning that rolls down and of the sign that lands after it */
const landing = (cloth: number, sign: number) => { if (calm) return; const my = run, say = (n: 'paper' | 'wood', v: number, rate: number, at: number) => setTimeout(() => { if (my === run) snd.play(n, { v, rate }); }, at); say('paper', 0.5, 0.7, cloth); say('wood', 0.4, 1.1, sign); };

// ---------- menu: the dough itself ----------
function stopRoll() { rolls = false; rolledOut = null; iced = null; if (touch !== null) dough.up(); touch = null; snd.hush(); F.classList.remove('rolling'); }
function home() {
  run++; if (HAND) hg.stop(); stopRoll(); mode = 'menu'; show('menu'); modal.className = 'modal'; shopEl.className = 'shop'; oven.className = 'oven'; fly.innerHTML = ''; tray.className = 'tray'; nextB.classList.remove('in'); againB.classList.remove('in'); sayIt(''); load(save.lv); slots = []; dough.setBall(Math.max(12, left(start(L))), 1, start(L)); dough.mark([]);
  lvE.textContent = title(); shopB.classList.toggle('new', waiting() >= 0); playB.innerHTML = ''; pic('play_' + lang, '', playB); playB.setAttribute('aria-label', t.play); layout();
}
/** Play: the buttons go, the name flies up, the dough stays; then the goals of the level come */
async function start_() { if (mode !== 'menu') return; mode = 'goals'; const my = ++run; show('goals'); snd.play('slap', { v: 0.6 }); dough.bump(0, 0, 2.4, 1.3); layout(false); await wait(calm ? 60 : 420); if (my === run) brief(); }
/** the next level, or an old one once more, without going through the menu: a new ball of dough lands on the counter */
async function onward(b = -1, i = save.lv) { modal.className = 'modal'; againB.classList.remove('in'); if (b < 0 && i === save.lv && save.lv >= LEVELS.length && !save.seen) { save.seen = 1; keep(); const m = sheet(t.done); btn('big red', t.shop, () => { modal.className = 'modal'; shop(); }, m); return; } shopEl.className = 'shop'; oven.className = 'oven'; mode = 'goals'; const my = ++run; if (HAND) hg.stop(); stopRoll(); load(i, b); tray.className = 'tray'; sayIt(''); fly.innerHTML = ''; show('goals'); dough.setBall(left(start(L)), 1, start(L)); layout(); dough.bump(0, 0, 4.2, 1.4); dough.poof(W / 2, dough.cy, 30, 1.2); snd.play('slap'); buzz(18); await wait(calm ? 60 : 380); if (my === run) brief(); }
const goalText = () => (L.par ? t.gFew.replace('#', String(L.par)) : t.gNone);
/** the place of a seal at the end of a row: pressed in red wax, or still empty */
const stamp = (p: Element, on: boolean) => { const e = el('i', 'seal', p); if (on) pic('ic_seal', '', e); return e; };
/** by hand every step has its own seal: cutting, baking, icing */
function rows(row: (ic: string, s: string, bit: number) => HTMLElement, got_ = false) { const k = handLevel().k, c = got_ ? hg.cut() : null, pc = (f: number) => ` <u>${lang === 'tr' ? '%' : ''}${Math.round(f * 100)}${lang === 'tr' ? '' : '%'}</u>`; row('ic_cookie', c ? t.rCut + pc(c.f) + (c.kneads > k ? ` <u class="over">${t.rOver.replace('#', String(c.kneads))}</u>` : '') : (k ? t.hCut : t.hCut0).replace('#', String(k)), ORDER); row('ic_flame', c ? t.rBake : t[G.bake], COLOUR_OK).querySelector('span')!.after(el('em', 'sw ' + G.bake)); row('bag', c ? t.rIce + pc(hg.iced().f) : t.hIce, FEW); }
function brief() {
  if (HAND) sign.textContent = title(); else signUI(); const m = sheet(title()); m.classList.add('low'); const row = (ic: string, s: string, bit = 0) => { const d = el('div', 'goalrow', m); pic(ic, '', d); el('span', '', d, s); if (bit) stamp(d, !!(won() & bit)); return d; };
  if (boxN >= 0) pic('kutu', 'kutu', m); if (HAND) rows(row); else row('ic_cookie', t.gCut.replace('#', String(count())), ORDER); const n = new Map<string, number>(), two = (L.either ?? []).flat(); L.order.forEach((k, i) => { if (isFree(i) || two.includes(i)) return; const d = dress(k, 'done', !!L.choc?.includes(i), toneOf(L, i)); n.set(d, (n.get(d) ?? 0) + 1); }); const list = el('div', 'list', m); for (const [d, k] of n) { const i = el('span', 'it', list); pic(d, '', i); if (k > 1) el('i', '', i, '×' + k); } L.order.forEach((k, i) => { if (isFree(i)) any(k, 'done', el('span', 'it', list)); }); for (const e of L.either ?? []) { const i = el('span', 'it two', list); e.forEach((j, x) => { if (x) el('i', '', i, t.or); pic(dress(L.order[j]!, 'done', false, toneOf(L, j)), '', i); }); }
  if (HAND) { const p = handLevel().p; if (boxN < 0 && lvN < LEVELS.length && lvN && p > HLV[lvN - 1]!.p) row('pin', t.hPin.replace('#', String(handLevel().n))).classList.add('gift', 'pinrow'); } else { row('ic_knead', goalText(), FEW); row('ic_flame', t[G.bake], COLOUR_OK).querySelector('span')!.after(el('em', 'sw ' + G.bake)); } if (boxN >= 0) row('tabela1', t.reward).classList.add('gift'); btn('big red', t.go, () => void begin(lvN, boxN), m);
}
/** rolling, cutting and kneading are done in hg.ts; then the tray goes to the oven as always */
async function byHand(my: number) {
  open = []; hist = []; kneads = 0; redo = false; got = {}; chips = {}; cur = 0; tray.className = 'tray'; tray.querySelector('.next')?.remove(); F.querySelectorAll('.tray.out').forEach((e) => e.remove()); sign.textContent = title(); sign.classList.toggle('gold', save.boxes > 0); slots = hg.build(handLevel()) as unknown as Slot[]; mode = 'hand'; layout(false);
  await hg.play(boxN < 0 ? lvN : 9, boxN < 0 && [HLV.findIndex((l) => l.d && 'wc'.includes(l.d.a)), HLV.findIndex((l) => l.d && 'yb'.includes(l.d.a))].includes(lvN)); if (my !== run) return; cur = hg.cur; void bake();
}
async function begin(i = save.lv, b = -1) {
  if (mode !== 'menu' && mode !== 'still' && mode !== 'goals') return; snd.wake(); modal.className = 'modal'; const my = ++run; stopRoll(); load(i, b); if (HAND) { void byHand(my); return; } mode = 'still'; build(); kneadB.innerHTML = `<span>${t.knead}</span>`; kneadB.className = 'big cream'; undoB.setAttribute('disabled', ''); show('play'); S = start(L); const n = left(S); dough.setBall(n, 1, S); layout(false); snd.play('slap', { v: 0.8 }); dough.bump(0, 0, 3, 1.2); dough.poof(W / 2, dough.cy, 26);
  await wait(calm ? 60 : 260); if (my !== run) return; sayIt(fresh(5) ? t.roll : ''); show('roll'); await rollOut({ w: S.w, h: S.h, c: S.c.map((v) => (v === 2 ? 1 : v)) }); if (my !== run) return; show('play'); dough.setSheet(S); if (L.choc) { snd.play('tray', { rate: 1.6, v: 0.5 }); dough.bump(0, 0, 0.6, 2); } mode = 'play'; status(); if (boxN < 0 && (!lvN || lvN === COCOA_AT[0]! - 1 || lvN === COLOUR_AT[0]! - 1)) void hint(true);
}
function build() {
  open = all(); hist = []; kneads = 0; extra = false; redo = false; chips = {}; got = {}; slotsEl.innerHTML = ''; pairs = (L.either ?? []).map(() => { const e = el('div', 'pair', slotsEl); el('b', '', e, t.or); return e; }); tray.className = 'tray'; signUI(); F.querySelectorAll('.tray.out').forEach((e) => e.remove()); cur = 0;
  slots = L.order.map((k, i) => { const b = el('div', 'slot', slotsEl), c = el('div', 'cut', b), choc = !!L.choc?.includes(i), tone = toneOf(L, i); /* two doughs: the cutter is shown with its dough inside */ if (tone) pic(dress(k, 'full', false, tone), '', c); else if (isFree(i)) any(k, 'full', c); else pic('cut_' + k, '', c); if (choc) pic('chip', 'mark', c); const tr = L.first && i >= L.first ? 1 : 0; b.classList.toggle('off', tr === 1); return { k, choc, tone, tr, box: b, cutter: c, x: 0, y: 0 }; }); nextUp();
}
/** what comes on the next tray, on a little label at the rim: the player has to leave dough for it */
function nextUp() { tray.querySelector('.next')?.remove(); if (!L.first || cur) return; const e = el('div', 'next', tray); el('b', '', e, t.nextTray); slots.forEach((s, i) => { if (s.tr) { const f = el('span', '', e); if (s.tone) pic(dress(s.k, 'full', false, s.tone), '', f); else if (isFree(i)) any(s.k, 'full', f); else pic('cut_' + s.k, '', f); } }); }
/** the tray on the counter gives way to the other one: it leans back, shoots off, and the next one slides in and rocks to a stop */
function swap(to: 0 | 1) {
  if (to === cur || !L.first) return; const d = to > cur ? 1 : -1, o = paint(tray.cloneNode(true) as HTMLElement), D = calm ? 200 : 520; o.classList.add('out'); o.querySelectorAll('.next,.pal').forEach((e) => e.remove()); tray.after(o); cur = to; slots.forEach((s) => s.box.classList.toggle('off', s.tr !== cur)); nextUp(); if (mode !== 'play') tray.querySelector('.next')?.remove();
  snd.play('slide', { v: 0.8 }); o.querySelectorAll('.slot').forEach((e, i) => e.animate([{ translate: '0 0' }, { translate: '0 -9px' }, { translate: '0 0' }], { duration: 200, delay: (i % 4) * 25 }));
  void o.animate([{ translate: '0 0' }, { translate: `${-d * 0.045 * W}px 0`, offset: 0.24, easing: 'cubic-bezier(.6,0,.9,.6)' }, { translate: `${d * W * 1.15}px 0` }], { duration: D, easing: 'ease-out', fill: 'forwards' }).finished.then(() => o.remove(), () => o.remove());
  tray.animate([{ translate: `${-d * W * 1.15}px 0`, easing: 'cubic-bezier(.15,.7,.35,1)' }, { translate: `${d * 0.03 * W}px 0`, offset: 0.68, easing: 'ease-in-out' }, { translate: `${-d * 0.01 * W}px 0`, offset: 0.86 }, { translate: '0 0' }], { duration: D * 1.15, delay: D * 0.42, fill: 'backwards' }); const my = run; setTimeout(() => { if (my === run) { snd.play('tray', { v: 0.8, rate: 0.85 }); buzz(14); } }, D * 1.1);
}
/** the first tray is full: once its last cookie has landed the next one comes */
const nextTray = () => { if (mode !== 'menu' && open.length && !open.some(here) && slots.every((z) => z.tr !== cur || z.box.querySelector('.ck'))) swap(1); };
/** the sign in the middle and the little plates with what is still to do */
function signUI() {
  sign.textContent = title(); sign.classList.toggle('gold', save.boxes > 0); chipsEl.innerHTML = ''; const n = count(), k = n - needs(L, open).n, chip = (ic: string, s: string, cls = '') => { const c = el('span', cls, chipsEl); pic(ic, '', c); if (s) el('b', '', c, s); return c; };
  chip('ic_cookie', `${k}/${n}`); if (lvN > 1 || boxN >= 0) chip('ic_knead', `${kneads}/${L.par}`, extra || kneads > L.par ? 'over' : ''); chip('ic_flame', '', 'fl').append(el('em', 'sw ' + G.bake));
}
/** which lesson the chef may still give: he explains a thing the first few times and then only when asked */
const fresh = (n: number) => boxN < 0 && lvN < n, noGreen = () => !lost(S, L, open).some((i) => slots[i]!.tone !== 'g') && lost(S, L, open).length > 0, why = () => { const lo = lost(S, L, open); return lo.some((i) => slots[i]!.choc) ? t.chocFirst : noGreen() ? t.both : lo.length ? t.pure : t.whole; };
function status() {
  if (HAND) { /* only after a burnt tray: the new cookies are cut already */ kneadB.className = 'big red call'; kneadB.innerHTML = `<span>${t.toOven}</span>`; sayIt(''); return; } signUI();
  const stuck = !turn(L, open).some((i) => spotsFor(S, L, i).length), can = canKnead(S, L, open) && !!knead(S), short = stuck && left(S) - 1 < needs(L, open).area, back_ = stuck && fresh(10) && kneads >= L.par && !extra; undoB.toggleAttribute('disabled', !hist.length); kneadB.className = `big ${can ? 'red' : 'cream'}${stuck && can && !short && !back_ ? ' call' : ''}`; undoB.classList.toggle('nudge', stuck && !!hist.length && !!open.length && (short || back_));
  kneadB.innerHTML = `<span>${t.knead}</span>`; if (!open.length) { kneadB.className = 'big red call'; kneadB.innerHTML = `<span>${t.toOven}</span>`; sayIt(''); return; } if (!alive(L, S, open)) { fail(); return; }
  const first = lvN === COCOA_AT[0]! - 1 || lvN === COCOA_AT[1]! - 1, choc1 = LEVELS.findIndex((l) => l.choc), chocT = open.some((i) => slots[i]!.choc) && lvN >= choc1 && lvN < choc1 + 3;
  const c0 = COLOUR_AT[0]! - 1, c1 = boxN < 0 && lvN >= c0 && lvN < COLOUR_AT[2]!;
  if (noGreen()) sayIt(t.both); else if (short) sayIt(t.short); else if (back_) sayIt(t.other); else if (boxN >= 0) sayIt(!hist.length ? t.pair : ''); else if (c1 && stuck && mixed(S) === 7 && !S.c.includes(7)) sayIt(t.green); else if (c1 && lvN > c0 && !hist.length) sayIt(t.free); else if (c1 && lvN === c0 && lost(S, L, open).length) sayIt(t.pure);
  else if (stuck) sayIt(mixed(S) === 4 && !S.c.includes(4) ? (lvN < COCOA_AT[2]! ? t.marble : '') : fresh(8) ? t.stuck : ''); else if (chocT) sayIt(t.chocFirst); else if (first && S.c.includes(3) && lost(S, L, open).length) sayIt(t.pure); else if (!hist.length && fresh(3)) sayIt(t.drag); else if (kneads === 1 && lvN === 2) sayIt(t.costs, 3200); else sayIt('');
}

// ---------- cutting ----------
let drag: { i: number; e: HTMLElement; id: number; at: { x: number; y: number } | null; mouse: boolean } | null = null, busy = false;
const pt = (e: PointerEvent) => { const r = F.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const; };
/** the cutter nearest to the finger, measured from its edge */
function near(e: PointerEvent, among = open) { const [x, y] = pt(e); let b = -1, m = q * 0.9 + 14; for (const i of among) { const s = slots[i]; if (!s || s.tr !== cur) continue; const [w, h] = dims(s.k), p = slotXY(s), d = Math.hypot(Math.max(0, Math.abs(x - p[0]) - (w * q) / 2), Math.max(0, Math.abs(y - p[1]) - (h * q * TILT) / 2)) + Math.hypot(x - p[0], y - p[1]) * 0.05; if (d < m) { m = d; b = i; } } return b; }
tray.addEventListener('pointerdown', (e) => { const i = near(e); if (i >= 0) grab(e, i); });
function grab(e: PointerEvent, i: number) {
  snd.wake(); if (mode !== 'play' || drag || busy || !open.includes(i)) return; e.preventDefault(); const s = slots[i]!, d = el('div', 'drag', fly); pic('cut_' + s.k, '', d); d.style.width = d.style.height = unit * 4.2 + 'px'; s.cutter.style.opacity = '0'; sayIt(''); drag = { i, e: d, id: e.pointerId, at: null, mouse: e.pointerType === 'mouse' }; snd.play('tray', { v: 0.35, rate: 1.35 }); buzz(6); ghost.stop(); moveDrag(e);
}
function moveDrag(e: PointerEvent) {
  const d = drag!, s = slots[d.i]!, [w, h] = dims(s.k), [px, py] = pt(e), y = py - (d.mouse ? 0 : (h * TILT * unit) / 2 + 34), c = dough.toWorld(px, y, 0.3), fx = c.x + S.w / 2 - w / 2, fy = c.y + S.h / 2 - h / 2; let best: { x: number; y: number } | null = null, bd = 0.8; for (const [x, z] of spotsFor(S, L, d.i)) { const q_ = Math.hypot(x - fx, z - fy); if (q_ < bd) { bd = q_; best = { x, y: z }; } }
  const cells: [number, number, string, number][] = []; if (best) for (const [a, b] of CELLS[s.k]) cells.push([best.x + a!, best.y + b!, dyed() ? '#fff6df' : '#ffc777', 0.8]); else { const x = Math.round(fx), z = Math.round(fy); for (const [a, b] of CELLS[s.k]) { const u = x + a!, v = z + b!; if (u >= 0 && v >= 0 && u < S.w && v < S.h && S.c[v * S.w + u]) cells.push([u, v, '#e8452c', 0.55]); } }
  if (best && (!d.at || d.at.x !== best.x || d.at.y !== best.y)) { snd.play('wood', { v: 0.16, rate: 1.7 }); buzz(4); } d.at = best; dough.mark(cells); d.e.style.transform = `translate(${px}px,${y}px) translate(-50%,-50%)`;
}
addEventListener('pointermove', (e) => { if (drag && e.pointerId === drag.id) moveDrag(e); });
const drop = (e: PointerEvent) => { if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; dough.mark([]); if (d.at && e.type === 'pointerup') { void doCut(d.i, d.at.x, d.at.y, d.e); return; } const s = slots[d.i]!, p = slotXY(s); if (e.type === 'pointerup' && pt(e)[1] < box.ty) { snd.play('no'); buzz(20); } d.e.animate([{}, { transform: `translate(${p[0]}px,${p[1]}px) translate(-50%,-50%) scale(${q / unit})` }], { duration: 220, easing: 'cubic-bezier(.3,.8,.3,1)' }).onfinish = () => { d.e.remove(); s.cutter.style.opacity = ''; }; };
addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
const slotXY = (s: Slot) => [box.tx + s.x, box.ty + s.y] as const;
async function doCut(i: number, x: number, y: number, d: HTMLElement) {
  busy = true; const my = run, s = slots[i]!, [w, h] = dims(s.k), p = dough.toScreen(x + w / 2 - S.w / 2, y + h / 2 - S.h / 2, 0), T = `translate(${p[0]}px,${p[1]}px) translate(-50%,-50%)`;
  hist.push({ S, open: open.slice(), chips: { ...chips }, got: { ...got }, kneads }); await d.animate([{}, { transform: T + ' translateY(-14px) scale(1.05)', offset: 0.55 }, { transform: T }], { duration: 170, easing: 'ease-in', fill: 'forwards' }).finished; if (my !== run) return;
  snd.play('cutter'); buzz(18); chips[i] = CELLS[s.k].filter(([a, b]) => S.c[(y + b!) * S.w + x + a!] === 2); got[i] = dyed() ? toneAt(S, s.k, x, y) : s.tone; S = cut(S, s.k, x, y); const was = open; open = rest(L, open, i); for (const j of was) if (j !== i && !open.includes(j)) { slots[j]!.cutter.style.opacity = '0'; slots[j]!.cutter.animate([{ opacity: 1, scale: 1 }, { opacity: 0, scale: 0.7 }], { duration: 260 }); } plates(); dough.setSheet(S); dough.bump(x + w / 2 - S.w / 2, y + h / 2 - S.h / 2, 2.6, Math.max(w, h) * 0.55); dough.poof(p[0], p[1], 14, 0.8); F.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(2.5px)' }, { transform: 'translateY(0)' }], { duration: 120 });
  const c = cookie(s.k, 'raw', s.choc, colour(i), chips[i]); c.classList.add('drag'); c.style.width = c.style.height = unit * 4.2 + 'px'; c.style.transform = T; fly.insertBefore(c, d); d.animate([{ transform: T }, { transform: T + ` translateY(${-unit * 1.3}px) scale(1.1)`, opacity: 0 }], { duration: 300, delay: 70, easing: 'ease-out', fill: 'both' }).onfinish = () => d.remove(); busy = false; status();
  await wait(130); if (my !== run) { c.remove(); return; } snd.play('pop', { v: 0.7 }); const e = slotXY(s), T2 = `translate(${e[0]}px,${e[1]}px) translate(-50%,-50%) scale(${q / unit})`, mid = `translate(${(p[0] + e[0]) / 2}px,${Math.min(p[1], e[1]) - unit * 0.9}px) translate(-50%,-50%) scale(${(1 + q / unit) / 2}) rotate(${(i % 2 ? 1 : -1) * 14}deg)`;
  await c.animate([{ transform: T }, { transform: mid, offset: 0.48, easing: 'ease-in' }, { transform: T2 }], { duration: calm ? 160 : 430, easing: 'ease-out', fill: 'forwards' }).finished; c.remove(); if (my !== run) return; if (open.includes(i)) return; seat(i); snd.play('tray'); buzz(8); s.box.animate([{ transform: 'translate(-50%,-50%) scale(1.10,.90)' }, { transform: 'translate(-50%,-50%) scale(.96,1.05)' }, { transform: 'translate(-50%,-50%)' }], { duration: 240 });
  await wait(calm ? 60 : 300); if (my === run) nextTray();
}
/** all cookies are cut: the tray goes to the oven when the player says so */
async function toOven() {
  if (busy || drag || !slots.every((z, j) => !(j in got) || z.box.querySelector('.ck'))) return; const my = run; mode = 'still'; ghost.stop(); kneadB.classList.remove('call'); if (L.either) { slots.forEach((z, j) => { z.gone = !(j in got); if (z.gone) z.box.style.display = 'none'; }); slotsEl.classList.add('glide'); place(false); await wait(320); if (my !== run) return; } void bake(redo);
}
const seat = (i: number) => { const s = slots[i]!; s.box.querySelector('.ck')?.remove(); s.cutter.style.opacity = '0'; s.box.append(mk(i, 'raw')); };
/** a pair loses its plate once one of the two is chosen */
const plates = () => (L.either ?? []).forEach((e, i) => pairs[i]?.classList.toggle('off', !e.every((j) => open.includes(j))));
function undo() { const h = hist.pop(); if (!h || busy || drag || (mode !== 'play' && mode !== 'still')) return; run++; fly.innerHTML = ''; modal.className = 'modal'; mode = 'play'; S = h.S; open = h.open; chips = h.chips; got = h.got; kneads = h.kneads; dough.setSheet(S); dough.bump(0, 0, 0.7, 2); snd.play('peel', { v: 0.6 }); slots.forEach((s, i) => { s.box.querySelector('.ck')?.remove(); s.cutter.style.opacity = i in got || !open.includes(i) ? '0' : ''; if (i in got) seat(i); }); swap(open.some((i) => !slots[i]!.tr) ? 0 : 1); plates(); status(); }

// ---------- a hint: the cutter shows the move by itself ----------
const ghost = { n: 0, stop() { this.n++; fly.querySelectorAll('.ghost').forEach((e) => e.remove()); } };
function ask() { if (mode === 'play' && !busy && open.length) void hint(); }
function tryKnead() { if (HAND && hg.on) { hg.button(); return; } if (mode !== 'play' || busy) return; if (!open.length) { void toOven(); return; } if (canKnead(S, L, open)) void doKnead(); else { snd.play('no', { v: 0.6 }); kneadB.animate([{ translate: 0 }, { translate: '-6px' }, { translate: '6px' }, { translate: 0 }], { duration: 220 }); sayIt(why(), 3400); } }
async function hint(teach = false) {
  if (mode !== 'play' || busy) return; const r = solve(L, S, open, teach ? 4000 : 90000), st = r?.steps[0]; if (!teach) pop('face_glad', st === 'knead' ? t.stuck : st || !hist.length ? t.drag : t.short, 2600); ghost.stop(); const my = ghost.n, rn = run; if (!st) { if (hist.length) undoB.animate([{ scale: 1 }, { scale: 1.25 }, { scale: 1 }], { duration: 400, iterations: 3 }); return; } if (st === 'knead') { kneadB.classList.add('call'); return; }
  const s = slots[st.k]!, [w, h] = dims(s.k), a = slotXY(s), b = dough.toScreen(st.x + w / 2 - S.w / 2, st.y + h / 2 - S.h / 2, 0.1), g = el('div', 'drag ghost', fly); pic('cut_' + s.k, '', g); g.style.width = g.style.height = unit * 4.2 + 'px'; const P = (p: readonly [number, number], z: number) => `translate(${p[0]}px,${p[1]}px) translate(-50%,-50%) scale(${z})`;
  for (let k = 0; k < (teach ? 4 : 2) && my === ghost.n && rn === run && !drag; k++) await g.animate([{ transform: P(a, q / unit), opacity: 0 }, { transform: P(a, q / unit), opacity: 0.95, offset: 0.15 }, { transform: P(b, 1), opacity: 0.95, offset: 0.62 }, { transform: P(b, 0.97), opacity: 0.95, offset: 0.85 }, { transform: P(b, 1), opacity: 0 }], { duration: 1500, easing: 'ease-in-out' }).finished.catch(() => 0); g.remove();
}

// ---------- kneading: press, pull, let go ----------
let kn = 0, hand = 0, touch: number | null = null, lastP = { x: 0, y: 0 }, speed = 0, way = 0, pinY = 0, kneaded: (() => void) | null = null;
async function doKnead() {
  if (mode !== 'play' || busy || drag || !canKnead(S, L, open)) return; const my = run, nx = knead(S)!; hist.push({ S, open: open.slice(), chips: { ...chips }, got: { ...got }, kneads }); kneads++; mode = 'knead'; show('knead'); ghost.stop(); dough.mark([]); kneadB.classList.remove('call'); sayIt(fresh(5) ? t.kneadGo : ''); kbar.style.setProperty('--k', '0'); dough.gather(S, left(S) - 1); close(); snd.play('peel', { v: 0.8, rate: 0.85 }); snd.play('paper', { v: 0.5, at: 0.1 }); await wait(calm ? 200 : 600); if (my !== run) return;
  const ps = dough.silk; dough.setBall(left(S) - 1, ps); snd.play('slap'); buzz(25); dough.bump(0, 0, 4, 1.1); dough.poof(W / 2, dough.cy, 30, 1.2); kn = 0; hand = 0;
  await new Promise<void>((r) => (kneaded = r)); if (my !== run) return; snd.loop('stretch', 0); await wait(200); if (my !== run) return; snd.play('slap', { v: 0.9, rate: 0.92 }); buzz(30); dough.bump(0, 0, 5, 1.2); dough.poof(W / 2, dough.cy, 34, 1.3); await wait(180); if (my !== run) return; sayIt(fresh(5) ? t.roll : ''); look(unit, cy); await rollOut(nx); if (my !== run) return; S = nx; mode = 'play'; show('play'); status();
}
const work = (d: number) => { if (mode !== 'knead' || !kneaded) return; kn = Math.min(1, kn + d); dough.silk = Math.max(dough.silk, kn); dough.swirlTo = Math.max(dough.swirlTo, kn * 0.8); if (dough.mixing) dough.meltTo = Math.max(dough.meltTo, Math.min(1, Math.max(0, (kn - 0.35) / 0.6))); kbar.style.setProperty('--k', String(kn)); if (kn >= 1 && touch === null) { const f = kneaded; kneaded = null; f(); } };
function press(x: number, y: number) { const w = dough.toWorld(x, y, dough.R * 0.7); if (Math.hypot(w.x, w.y) > dough.R * 1.45) return false; dough.gentle = mode !== 'knead'; dough.down(w.x, w.y); lastP = { x, y }; snd.play('squish', { v: dough.gentle ? 0.6 : 0.95, vary: 0.22 }); buzz(12); if (Math.random() < 0.6) dough.poof(x, y, 5, 0.6); hand++; work(0.13); return true; }
function drags(x: number, y: number) { const w = dough.toWorld(x, y, dough.R * 0.7), d = Math.hypot(x - lastP.x, y - lastP.y); dough.move(w.x, w.y); way += d; lastP = { x, y }; work((d / dough.unit) * 0.045); }
function release() { const l = Math.hypot(dough.pull.x, dough.pull.y); dough.up(); if (dough.gentle) { snd.play('squish', { v: 0.3, rate: 1.35, vary: 0.15 }); buzz(8); } else if (l > 0.35) { snd.play('peel', { v: Math.min(1, 0.35 + l * 0.35), vary: 0.2 }); buzz(10); } work(0.05); }
F.addEventListener('pointerdown', (e) => { snd.wake(); if ((e.target as Element).closest(mode === 'ice' ? 'button' : 'button,.modal.on:not(:has(.low)),.panel,.shop.on,.tray')) return; const [x, y] = pt(e); if ((mode === 'menu' || mode === 'goals' || mode === 'knead') && touch === null) { if (press(x, y)) touch = e.pointerId; } else if (mode === 'roll' && touch === null) { touch = e.pointerId; pinY = y; sayIt(''); } else if (mode === 'ice' && touch === null) { touch = e.pointerId; icing(e); } });
addEventListener('pointermove', (e) => { if (e.pointerId !== touch) return; const [x, y] = pt(e); if (mode === 'roll') { rl.drag((1.3 * (y - pinY)) / (dough.unit * TILT)); /* the pin runs a little ahead of the finger, so one pull reaches the other edge */ pinY = y; } else if (mode === 'ice') icing(e); else drags(x, y); });
const lift = (e: PointerEvent) => { if (e.pointerId !== touch) return; touch = null; if (mode === 'menu' || mode === 'goals' || mode === 'knead') { release(); work(0); } }; addEventListener('pointerup', lift); addEventListener('pointercancel', lift);

// ---------- rolling out ----------
const rl = dough.roller; let rolls = false, rolledOut: (() => void) | null = null;
function rollOut(nx: Sheet) { return new Promise<void>((r) => { mode = 'roll'; rl.start(nx.h); rolledOut = r; rolls = true; dough.startRoll(nx); F.classList.add('rolling'); }); }
function rolling(dt: number) {
  if (!rolls) return; const v0 = rl.z, g = rl.step(dt), dz = Math.abs(rl.z - v0); if (dz > 0.001) dough.awake = 1; setPin(dough.cy + (rl.z * TILT - 0.42 * 0.42) * dough.unit, Math.min(W - 52, (dough.next!.w + 0.7) * dough.unit), (0.86 * dough.unit) / 92); const sp = dz / Math.max(dt, 0.004); snd.loop('rolling', sp > 0.15 ? Math.min(0.9, sp * 0.14) : 0, 0.75 + Math.min(0.6, sp * 0.05)); if (dz > 0.05 && Math.random() < 0.12) dough.poof(W / 2 + (Math.random() - 0.5) * W * 0.6, dough.cy + rl.z * TILT * dough.unit, 2, 0.5);
  if (g >= 1) { rolls = false; touch = null; snd.loop('rolling', 0); dough.finishRoll(); buzz(14); snd.play('wood', { v: 0.5, rate: 0.8 }); F.classList.remove('rolling');  const f = rolledOut!; rolledOut = null; setTimeout(f, 120); }
}

// ---------- the oven ----------
let takeOut: (() => void) | null = null; const GOLD = [3.1, 4.5] as const, BURN = 6.4, COAL = 5.85;
/** when to take them out for each colour */
const OUT: Record<Bake, number> = { golden: 3.8, light: 2.4, dark: 4.85 };
/** how long the green lasts, in seconds: wide for a beginner, narrower later on, but never a test of reflexes */
const green = () => (save.oven < 3 ? 1.35 : boxN >= 0 ? 1 : lvN < 8 ? 1.15 : lvN < 21 ? 1 : 0.9);
/** the oven on its worktop: seen only from outside, with a face, a door that folds down and a chimney */
function stove() {
  oven.innerHTML = ''; pic('ov_wall', 'wall', oven); const o = el('div', 'ov', oven); pic('ov_body', '', o); const op = pic('ov_open', 'open', o), hole = el('div', 'hole', o), dr = el('div', 'dr', o); pic('ov_door', '', dr); el('i', 'glow', dr); for (const x of ['l', 'r']) pic('ov_eye', 'eye ' + x, o); const puffs = el('div', 'puffs', o);
  const go = (e: Element, f: Keyframe[], duration: number, easing = 'ease-out') => e.animate(f, { duration: calm ? duration / 2 : duration, easing, fill: 'forwards' }).finished, X = (d: number) => ({ transform: `perspective(900px) rotateX(${d}deg)` });
  /** the door gives a little, tips over towards us, lands on its hinges and settles; the other way round to close */
  const flip = async (open_: boolean) => {
    if (open_) { snd.play('door', { v: 0.9 }); await go(dr, [X(0), X(3), X(-10)], 150); await go(dr, [X(-10), { ...X(-86), opacity: 1 }], 170, 'ease-in'); dr.style.visibility = 'hidden'; await go(op, [{ transform: 'scaleY(.12)', opacity: 1 }, { transform: 'scaleY(1.09)', opacity: 1, offset: 0.45 }, { transform: 'scaleY(.95)', opacity: 1, offset: 0.72 }, { transform: 'scaleY(1)', opacity: 1 }], 330); }
    else { await go(op, [{ transform: 'scaleY(1)', opacity: 1 }, { transform: 'scaleY(.12)', opacity: 1, offset: 0.99 }, { transform: 'scaleY(.12)', opacity: 0 }], 150, 'ease-in'); dr.style.visibility = ''; snd.play('shut', { v: 0.9 }); await go(dr, [X(-86), { ...X(4), offset: 0.7 }, X(0)], 240, 'ease-in'); }
  };
  const hop = (k = 1) => o.animate([{ transform: 'scale(1)' }, { transform: `scale(${1 + 0.045 * k},${1 - 0.05 * k})` }, { transform: `scale(${1 - 0.02 * k},${1 + 0.03 * k})` }, { transform: 'scale(1)' }], { duration: 300, easing: 'ease-out', composite: 'add' });
  /** soft steam: small from the chimney, or a warm cloud from the open mouth */
  const puff = (n = 1, dark = false, warm = false) => { for (let i = 0; i < n; i++) { const p = el('i', (warm ? 'warm' : '') + (dark ? ' dark' : ''), puffs), x = (Math.random() - 0.4) * (warm ? 110 : 50), up = (warm ? 120 : 70) + Math.random() * 60; if (warm) { p.style.left = 30 + (40 * (i + Math.random())) / n + '%'; p.style.top = 53 + Math.random() * 6 + '%'; } p.animate([{ transform: 'translate(-50%,-50%) scale(.35)', opacity: 0 }, { transform: `translate(calc(-50% + ${x * 0.3}px),calc(-50% - ${up * 0.3}px)) scale(.9)`, opacity: warm ? 0.8 : 0.9, offset: 0.25 }, { transform: `translate(calc(-50% + ${x}px),calc(-50% - ${up}px)) scale(1.7)`, opacity: 0 }], { duration: 1000 + Math.random() * 600, delay: warm ? i * 60 : 0, easing: 'ease-out', fill: 'both' }).finished.then(() => p.remove(), () => 0); } };
  /** a tray or a bowl goes over the open door into the mouth, or comes back; it keeps its shape, and the upper edge of the mouth covers it */
  const carry = async (e: HTMLElement, w: number, h: number, inn: boolean, y0: number, k = 1, fit = 0.5) => {
    const ow = o.offsetWidth, oh = o.offsetHeight, ox = (W - ow) / 2, oy = o.offsetTop, T = (x: number, y: number, z: number, inside = true) => `translate(${x - (inside ? ox - ow : 0)}px,${y - (inside ? oy + 0.494 * oh : 0)}px) translate(-50%,-50%) scale(${z})`, z1 = (fit * ow) / w, z2 = z1 * 0.93, x = ox + 0.499 * ow, door = oy + 0.80 * oh - (z1 * h) / 2, deep = oy + 0.695 * oh - (z2 * h) / 2;
    const far = { transform: T(x, deep, z2), filter: 'brightness(.8)' }, sill = { transform: T(x, door, z1), filter: 'brightness(1)' }, near_ = { transform: T(W / 2, y0, k), filter: 'brightness(1)' };
    if (inn) { hole.append(e); await go(e, [near_, { transform: T((x + W / 2) / 2, (door + y0) / 2 - 14, (z1 + k) / 2), filter: 'brightness(1)' }, sill], 430, 'ease-in-out'); snd.play('slide', { v: 0.85 }); await go(e, [sill, far], 420, 'cubic-bezier(.3,0,.3,1)'); }
    else { snd.play('slide', { v: 0.75, rate: 1.1 }); await go(e, [far, sill], 340, 'cubic-bezier(.4,0,.6,1)'); await go(e, [sill, { transform: T(W / 2, y0 + 8, k * 1.04), filter: 'brightness(1)', offset: 0.7 }, near_], 480, 'ease-out'); e.getAnimations().forEach((a) => a.cancel()); oven.append(e); e.style.transform = T(W / 2, y0, k, false); }
  };
  return { o, flip, hop, puff, carry };
}
async function bake(again = false) {
  const my = run, zw = green() / 2, Z = [OUT[G.bake] - zw, OUT[G.bake] + zw] as const, guided = save.oven < 7; mode = 'still'; show('bake'); sayIt(''); snd.play('paper'); const v = stove(), m0 = box.ty + box.th / 2, AT = (x: number) => `translate(${x}px,${m0}px) translate(-50%,-50%)`, side = cur ? 1 : -1;
  // two trays: the one on the counter goes in first, the other one comes back from the side it left to
  const trs = (L.first ? [cur, 1 - cur] : [cur]).map((k) => { const e = el('div', 'tr', oven); e.innerHTML = tray.innerHTML; paint(e); e.querySelectorAll('.pal,.pair,.next,.dot').forEach((x) => x.remove()); e.querySelectorAll('.slot').forEach((x, i) => x.classList.toggle('off', slots[i]!.tr !== k)); e.style.width = box.tw + 'px'; e.style.height = box.th + 'px'; e.style.transform = AT(k === cur ? W / 2 : W / 2 + side * W * 1.15); return e; }), tr = trs[0]!, tr2 = trs[1];
  oven.className = 'oven on'; await wait(620); if (my !== run) return; dough.hide(); /* the scraps are cleared away while the oven is in front */ await v.flip(true); if (my !== run) return; await v.carry(tr, box.tw, box.th, true, m0); if (my !== run) return; if (tr2) { const a = tr2.animate([{ transform: AT(W / 2 + side * W * 1.15) }, { transform: AT(W / 2) }], { duration: calm ? 120 : 260, easing: 'ease-out', fill: 'forwards' }); await a.finished; if (my !== run) return; tr2.style.transform = AT(W / 2); a.cancel(); await v.carry(tr2, box.tw, box.th, true, m0); if (my !== run) return; } await v.flip(false); if (my !== run) return; buzz(30); v.hop(1.4); v.puff(2); oven.classList.add('hot'); snd.loop('oven', 0.2); await wait(260); if (my !== run) return;
  // the timer comes up
  const cap = el('div', 'cap', oven, t.oWhen), tm = el('button', 'tm', oven); tm.type = 'button'; tm.setAttribute('aria-label', t.take); pic('tm_body', '', tm); const a = (s: number) => (s / BURN) * 300 - 150, at = (s: number, r = 142) => { const q = ((a(s) - 90) * Math.PI) / 180; return [270 + r * Math.cos(q), 300 + r * Math.sin(q)] as const; }, P = (s: number) => at(s).join(' '), arc = (x: number, y: number, c: string, w: number) => `<path d="M${P(x)}A142 142 0 ${a(y) - a(x) > 180 ? 1 : 0} 1 ${P(y)}" stroke="${c}" stroke-width="${w}"/>`;
  // one green stretch on a pale dial, with a cookie baked just that way sitting on it; everything after it burns
  tm.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 540 600" aria-hidden="true">${arc(0, Z[0], '#ffe7dc', 44)}${arc(Z[1], COAL, '#ffb46b', 44)}${arc(COAL, BURN, '#4a2a22', 60)}${arc(Z[0] - 0.05, Z[1] + 0.05, '#fff', 74)}${arc(Z[0], Z[1], '#25b35b', 62)}</svg>`); const mid = (Z[0] + Z[1]) / 2, [cx, cy] = at(mid, 74), [fx, fy] = at((COAL + BURN) / 2), sam = pic('plain_heart', 'sam', tm); sam.style.left = cx / 5.4 + '%'; sam.style.top = cy / 6 + '%'; sam.style.filter = G.bake === 'light' ? 'brightness(1.14) saturate(.75)' : G.bake === 'dark' ? 'brightness(.66)' : '';
  const fire = pic('ic_flame', 'fire', tm); fire.style.left = fx / 5.4 + '%'; fire.style.top = fy / 6 + '%'; const hd = pic('tm_hand', 'hd', tm), stop = el('span', 'stop' + (guided ? '' : ' own'), tm, guided ? t.oWait : t.oStop), hand = el('i', 'tap', tm); hand.innerHTML = '<b></b><b></b>'; hd.style.transform = 'rotate(-150deg)'; oven.classList.add('time'); snd.play('slap', { v: 0.5, rate: 1.4, at: 0.12 }); await wait(620); if (my !== run) return; mode = 'bake';
  // the very first time the hand waits on the green until it is tapped
  const teach = !save.oven; let early: ReturnType<typeof setTimeout> | undefined, s = 0, l = performance.now(), tk = 0, out = -1, was = false; await new Promise<void>((r) => { const f = () => { if (my !== run) { r(); return; } const n = performance.now(); s += Math.min(0.25, (n - l) / 1000); l = n; if (teach) s = Math.min(s, mid); const k = Math.floor((teach && s === mid ? n / 1000 : s) * 3), hit = s > Z[0] && s < Z[1]; hd.style.transform = `rotate(${a(Math.min(s, BURN))}deg)`; if (k !== tk) { tk = k; snd.play(k % 2 ? 'tick' : 'tock', { v: 1, rate: hit ? 1.25 : 1, vary: 0 }); buzz(4); tm.animate([{ rotate: '0deg' }, { rotate: k % 2 ? '1.6deg' : '-1.6deg' }, { rotate: '0deg' }], { duration: 160 }); if (k % 2) { v.hop(s > Z[1] ? 0.9 : 0.45); v.puff(s > Z[1] + 0.5 ? 3 : 1, s > Z[1]); } } if (hit !== was) { was = hit; stop.classList.remove('not'); oven.classList.toggle('over', s > Z[1]); if (guided) { tm.classList.toggle('call', hit); stop.textContent = hit ? t.oNow : s > Z[1] ? t.oFast : t.oWait; } } if (out < 0 && s >= COAL + 0.12) out = BURN; if (out >= 0) { r(); return; } requestAnimationFrame(f); }; takeOut = () => { if (out >= 0) return; if (s >= Z[0] - 0.04 || save.oven >= 4) { out = s; return; } stop.textContent = t.oNot; stop.classList.add('not'); snd.play('no', { v: 0.6 }); buzz(12); clearTimeout(early); early = setTimeout(() => { stop.classList.remove('not'); if (out < 0 && s < Z[0]) stop.textContent = t.oWait; }, 900); stop.animate([{ translate: '-50% -50%' }, { translate: 'calc(-50% - 7px) -50%' }, { translate: 'calc(-50% + 7px) -50%' }, { translate: '-50% -50%' }], { duration: 240 }); }; tm.onpointerdown = () => takeOut?.(); tm.onclick = (e) => { if (!e.detail) takeOut?.(); }; f(); }); stop.remove(); if (my === run) { save.oven++; keep(); } oven.classList.remove('over');
  takeOut = null; mode = 'still'; if (my !== run) return; const gold = out >= Z[0] - 0.06 && out <= Z[1] + 0.06, raw = out < Z[0] - 0.55, coal = out >= COAL, tone = gold ? 'perfect' : raw || out < Z[0] ? 'raw' : 'dark', dark = coal ? 'brightness(.3) saturate(.5)' : out > Z[1] + 0.06 && out > GOLD[1] ? 'brightness(.62)' : out > GOLD[1] ? 'brightness(.78)' : out > Z[1] + 0.06 && G.bake === 'golden' ? 'brightness(.8)' : out < GOLD[0] ? 'brightness(1.12) saturate(.75)' : '';
  // ring!
  snd.play('ring', { vary: 0 }); snd.loop('oven', 0); buzz(120); tm.classList.remove('call'); tm.classList.add('ring'); cap.remove(); el('div', 'bang', oven, t.ring); for (const e of trs) { if (!raw) e.querySelectorAll('.ck').forEach((c) => c.remove()); const bx = [...e.querySelectorAll<HTMLElement>('.slot')]; slots.forEach((s, i) => { if (s.gone || raw) return; const p = mk(i, 'plain'); p.style.filter = dark; bx[i]?.append(p); }); }
  await wait(780); if (my !== run) return; oven.classList.remove('time'); oven.classList.add('done'); await wait(300); if (my !== run) return; await v.flip(true); if (my !== run) return; v.puff(coal ? 12 : raw ? 2 : 6, coal, true); v.hop(0.8); if (tr2) { await v.carry(tr2, box.tw, box.th, false, m0); if (my !== run) return; await wait(calm ? 60 : 160); await tr2.animate([{ transform: AT(W / 2) }, { transform: AT(W / 2 + side * W * 1.15) }], { duration: calm ? 120 : 260, easing: 'ease-in', fill: 'forwards' }).finished; if (my !== run) return; } await v.carry(tr, box.tw, box.th, false, m0); if (my !== run) return; const w = el('div', 'verdict ' + tone, oven, gold ? t.hit : coal ? t.coal : raw ? t.raw : tone === 'raw' ? t.pale : t.late); if (coal || raw) { snd.play('no', { rate: 0.8 }); buzz(60); } if (gold) snd.tune([0, 4, 7, 12], 0.07, 0.45); await wait(1000); if (my !== run) return; w.remove();
  // raw: the same tray goes back in; burnt: new dough has to be kneaded first. Either way the seal for the colour is gone
  if (coal || raw) { const m = sheet(coal ? t.coal : t.raw); el('p', '', m, coal ? t.coalB : t.rawB); btn('big red', coal ? t.newDough : t.rebake, () => { modal.className = 'modal'; oven.className = 'oven'; redo = true; if (coal) void afresh(); else void bake(true); }, m); return; }
  slots.forEach((s, i) => { s.box.innerHTML = ''; if (s.gone) return; const p = mk(i, 'plain'); p.style.filter = dark; s.box.append(p); }); show('serve'); tray.classList.add('served'); await wait(60); if (my !== run) return; oven.className = 'oven'; await wait(340); if (my !== run) return; oven.innerHTML = ''; await serve(gold, my, again, +(/brightness\(([\d.]+)/.exec(dark)?.[1] ?? 1));
}
/** the tray was burnt: the coal is swept off, the player kneads a new ball of dough, and it fills the cutters again. The cuts were right, so they need not be found twice */
async function afresh() {
  const my = run, on = slots.map((s, i) => ({ s, i })).filter((q) => !q.s.gone); mode = 'still'; hist = []; show('knead'); kbar.style.setProperty('--k', '0'); sayIt(''); if (cur) on.reverse(); /* the tray on the counter is filled first */
  for (const { s, i } of on) { s.box.querySelector('.ck')?.remove(); s.cutter.style.opacity = ''; const c = mk(i, 'plain'); c.style.filter = 'brightness(.3) saturate(.5)'; s.box.append(c); }
  await wait(620); if (my !== run) return; snd.play('slide', { v: 0.8 }); for (const [n, { s }] of on.entries()) { const c = s.box.querySelector<HTMLElement>('.ck')!; if (s.tr !== cur) { c.remove(); continue; } void c.animate([{ transform: 'none' }, { transform: `translate(${W * 0.25}px,-46px) rotate(70deg)`, offset: 0.4, easing: 'ease-in' }, { transform: `translate(${W * 0.75}px,${H * 0.4}px) rotate(260deg)` }], { duration: calm ? 120 : 620, delay: n * 60, easing: 'ease-out', fill: 'both' }).finished.then(() => c.remove(), () => 0); }
  await wait(420); if (my !== run) return; const n = left(start(L)); dough.setBall(n, 0, start(L)); mode = 'knead'; close(); snd.play('slap'); buzz(25); dough.bump(0, 0, 4.2, 1.3); dough.poof(W / 2, dough.cy, 34, 1.3); sayIt(t.kneadGo); kn = 0; hand = 0;
  await new Promise<void>((r) => (kneaded = r)); if (my !== run) return; mode = 'still'; sayIt(''); snd.loop('stretch', 0); snd.play('slap', { v: 0.9, rate: 0.92 }); buzz(30); dough.bump(0, 0, 5, 1.2); kneadB.className = 'big cream'; undoB.setAttribute('disabled', ''); undoB.classList.remove('nudge'); show('play'); look(unit, cy); await wait(calm ? 200 : 560); if (my !== run) return;
  for (const [m, { s, i }] of on.entries()) {
    if (s.tr !== cur) { await wait(calm ? 200 : 520); if (my !== run) return; swap(s.tr); await wait(calm ? 200 : 680); if (my !== run) return; }
    const c = mk(i, 'raw'), e = slotXY(s), x = W / 2, y = dough.cy, T = (a: number, b: number, z: number, o = 0) => `translate(${a}px,${b}px) translate(-50%,-50%) scale(${z}) rotate(${o}deg)`; c.classList.add('drag'); c.style.width = c.style.height = unit * 4.2 + 'px'; fly.append(c); snd.play('pop', { v: 0.7, rate: 1 + m * 0.05 });
    if (m === on.length - 1) dough.hide(); else dough.setBall(Math.max(4, Math.round(n * (1 - (m + 1) / on.length))), 1, start(L)); dough.bump(0, 0, 3, 1);
    void c.animate([{ transform: T(x, y, 0.25) }, { transform: T((x + e[0]) / 2, Math.min(y, e[1]) - unit * 0.7, (0.8 + q / unit) / 2, (m % 2 ? 1 : -1) * 14), offset: 0.5, easing: 'ease-in' }, { transform: T(e[0], e[1], q / unit) }], { duration: calm ? 160 : 430, easing: 'ease-out', fill: 'forwards' }).finished.then(() => { c.remove(); if (my !== run) return; seat(i); snd.play('tray'); buzz(8); s.box.animate([{ transform: 'translate(-50%,-50%) scale(1.10,.90)' }, { transform: 'translate(-50%,-50%) scale(.96,1.05)' }, { transform: 'translate(-50%,-50%)' }], { duration: 240 }); }, () => 0); await wait(calm ? 60 : 190); if (my !== run) return;
  }
  await wait(480); if (my !== run) return; mode = 'play'; status();
}
/** cookies that still wait for their icing */
let todo: number[] = [], iced: (() => void) | null = null;
function icing(e: PointerEvent) {
  const i = near(e, todo); if (i < 0) return; todo = todo.filter((k) => k !== i); const s = slots[i]!, d = cookie(s.k, 'done', s.choc, colour(i)), n = slots.length - todo.length - 1, p = slotXY(s); d.classList.add('ice'); s.box.append(d); snd.play('icing', { v: 0.7 }); snd.play('note', { v: 0.6, rate: 2 ** ([0, 2, 4, 7, 9, 12, 14, 16][n % 8]! / 12), vary: 0 }); buzz(12); s.box.animate([{ scale: 1 }, { scale: 1.18 }, { scale: 0.96 }, { scale: 1 }], { duration: 360, easing: 'ease-out' });
  for (let k = 0; k < (calm ? 0 : 9); k++) { const c = el('i', 'conf', fly), a = (k / 9) * 6.28 + Math.random() * 0.5, r = q * (1.3 + Math.random() * 1.1); c.style.background = ['#ff5d8f', '#ffd23f', '#3fc3f0', '#6fdc7c', '#fff'][k % 5]!; void c.animate([{ transform: `translate(${p[0]}px,${p[1]}px) scale(.5)`, opacity: 1 }, { transform: `translate(${p[0] + Math.cos(a) * r}px,${p[1] + Math.sin(a) * r * 0.8}px) scale(.9) rotate(${a * 90}deg)`, opacity: 1, offset: 0.55 }, { transform: `translate(${p[0] + Math.cos(a) * r * 1.2}px,${p[1] + Math.sin(a) * r * 0.8 + 16}px) scale(.6) rotate(${a * 140}deg)`, opacity: 0 }], { duration: 620, easing: 'ease-out', fill: 'both' }).finished.then(() => c.remove(), () => 0); }
  if (todo.length && !todo.some(here)) { const my = run; setTimeout(() => { if (my === run && mode === 'ice') swap(cur ? 0 : 1); }, calm ? 120 : 420); }
  if (!todo.length) { const f = iced; iced = null; setTimeout(() => f?.(), 260); }
}
async function serve(gold: boolean, my: number, again = false, shade = 1) {
  if (HAND) { mode = 'hand'; await hg.decorate(cur, shade); if (my !== run) return; cur = hg.cur; mode = 'still'; } else {
  // the player ices them: touch a cookie, or run a finger over the whole tray
  todo = slots.flatMap((s, i) => (s.gone ? [] : [i])); mode = 'ice'; sayIt(fresh(6) ? t.ice : ''); await new Promise<void>((r) => (iced = r)); if (my !== run) return; mode = 'still'; touch = null; sayIt('');
  }
  await wait(420); if (my !== run) return; snd.tune([0, 4, 7, 12, 16], 0.085, 0.55); dough.hide();
  const old = won(), now = (HAND ? (!hg.cut().bad && hg.cut().kneads <= L.par ? ORDER : 0) | (!hg.iced().bad && slots.some((s) => !s.gone) ? FEW : 0) : ORDER | (kneads <= L.par && !extra ? FEW : 0)) | (gold && !again ? COLOUR_OK : 0), list = boxN < 0 ? save.seals : save.boxSeals, k = boxN < 0 ? lvN : boxN; while (list.length < k) list.push(0); list[k] = old | now;
  if (boxN < 0) save.lv = Math.max(save.lv, lvN + 1); else save.boxes = Math.max(save.boxes, boxN + 1); keep(); await wait(420); if (my !== run) return; result(old);
}
/** the card at the end: the new seals are pressed in one after the other, then the next bread comes nearer. A seal that was won once stays. */
function result(old: number) {
  const my = run, all_ = won(), total = seals(), c = NEED[save.breads], full = c !== undefined && total >= c, m = sheet(boxN < 0 ? t.tamam.replace('#', String(lvN + 1)) : t.boxDone.replace('#', title())); m.classList.add('top'); let n = 0;
  const row = (ic: string, s: string, bit: number) => { const d = el('div', 'goalrow', m); pic(ic, '', d); el('span', '', d, s); const e = stamp(d, !!(old & bit)); if (old & bit || !(all_ & bit)) return d; setTimeout(() => { if (my !== run) return; const w = pic('ic_seal', '', e); w.animate([{ scale: 2.6, opacity: 0 }, { scale: 0.86, opacity: 1, offset: 0.6 }, { scale: 1.08, offset: 0.8 }, { scale: 1 }], { duration: calm ? 80 : 340, easing: 'ease-in' }); setTimeout(() => { if (my !== run) return; snd.play('plop', { v: 0.9, rate: 0.85 }); snd.play('note', { v: 0.6, rate: 2 ** (n2[k]! / 12), vary: 0 }); buzz(25); d.animate([{ translate: 0 }, { translate: '0 3px' }, { translate: 0 }], { duration: 150 }); }, calm ? 0 : 190); }, 480 + 330 * n); const k = n++; return d; }, n2 = [0, 4, 7];
  if (HAND) rows(row, true); else { row('ic_cookie', t.gCut.replace('#', String(count())), ORDER); row('ic_knead', goalText(), FEW); row('ic_flame', t[G.bake], COLOUR_OK); }
  if (c !== undefined) { const p = el('div', 'goal', m); pic('br_' + BREADS[save.breads], full ? '' : 'dim', p); const d = el('div', '', p); el('small', '', d, t.bowl); el('div', 'bar', d, `<i style="width:${Math.min(100, (total / c) * 100)}%"></i><b>${Math.min(total, c)}/${c}</b>`); }
  pop('glad_' + guest(lvN), t.thanks[lvN % 2]!, 0, 'guest'); snd.tune([12, 16, 19], 0.09, 0.35); const box = boxN; nextB.textContent = full && box < 0 ? t.bakeIt : t.next; nextB.classList.add('in'); againB.classList.toggle('in', box < 0 && all_ !== (ORDER | FEW | COLOUR_OK)); onNext = () => { nextB.classList.remove('in'); againB.classList.remove('in'); if (box >= 0) void unveil(); else if (full) void bread(); else void onward(); };
}
/** sound, vibration, language; inside a level also the ways out */
function settings() {
  const inGame = mode === 'play' || (HAND && hg.on), m = sheet(t.settings), row = (s: string, v: () => string, f: () => void) => { const d = el('div', 'setrow', m); el('span', '', d, s); const b = btn('sw2', v(), () => { f(); b.textContent = v(); b.classList.toggle('off', b.textContent === t.off); }, d); b.classList.toggle('off', v() === t.off); };
  row(t.soundL, () => (save.mute ? t.off : t.on), () => { save.mute = !save.mute; snd.mute(save.mute); keep(); }); row(t.buzzL, () => (save.still ? t.off : t.on), () => { save.still = !save.still; feel.on = !save.still; keep(); buzz(30); });
  row(t.langL, () => (lang === 'tr' ? 'Türkçe' : 'English'), () => { save.lang = lang === 'tr' ? 'en' : 'tr'; speak(save.lang); keep(); words(); if (mode === 'menu') home(); else if (mode === 'goals') { if (!HAND) signUI(); } else if (HAND && hg.on) { sign.textContent = title(); hg.words(); } else status(); settings(); });
  if (inGame) btn('big cream', t.again, () => { run++; mode = 'still'; void begin(lvN, boxN); }, m); btn('big red', t.ok, () => { modal.className = 'modal'; if (mode === 'goals') brief(); }, m);
}
function sheet(h: string) { modal.innerHTML = ''; const m = el('div', 'panel', modal); el('h2', '', m, h); modal.className = 'modal on'; snd.play('paper'); return m; }
function fail() { mode = 'still'; const my = run; setTimeout(() => { if (my !== run) return; snd.play('no', { rate: 0.8 }); sayIt(''); const m = sheet(t.out); el('p', '', m, noGreen() ? t.outGreen : t.outBody); btn('big red', t.undo, () => undo(), m); btn('big mint', t.more, () => { modal.className = 'modal'; extra = true; hist = []; S = handful(S, L, open); dough.setSheet(S); dough.bump(0, 0, 3, 1.5); snd.play('slap'); mode = 'play'; status(); }, m); if (!extra && kneads <= L.par) { const d = el('div', 'costs', m, t.moreCosts); stamp(d, true); } btn('text', t.again, () => { modal.className = 'modal'; mode = 'still'; run++; void begin(lvN, boxN); }, m); }, 420); }
async function bread() {
  const my = run, i = save.breads; save.breads++; keep(); modal.className = 'modal'; const v = stove(), b = pic('bowl4', 'load', oven); b.style.width = W * 0.4 + 'px'; b.style.transform = `translate(${W / 2}px,${H * 0.8}px) translate(-50%,-50%)`; oven.className = 'oven on'; await wait(620); if (my !== run) return; await v.flip(true); await v.carry(b, W * 0.4, W * 0.37, true, H * 0.8, 1, 0.27); if (my !== run) return; await v.flip(false); v.hop(1.4); oven.classList.add('hot'); snd.loop('oven', 0.25); for (let k = 0; k < 7; k++) { snd.play(k % 2 ? 'tick' : 'tock'); v.hop(0.6); v.puff(1); await wait(300); if (my !== run) return; } snd.loop('oven', 0); snd.play('ring', { vary: 0 }); buzz(100); el('div', 'bang', oven, t.ring); await wait(700); if (my !== run) return; b.src = art('br_' + BREADS[i]); await v.flip(true); v.puff(6, false, true); await v.carry(b, W * 0.4, b.offsetHeight, false, H * 0.76, 1.6, 0.3); await wait(650); if (my !== run) return; oven.className = 'oven'; const m = sheet(t.breads[i]!); m.classList.add('new'); pic('br_' + BREADS[i], 'hero', m); el('p', '', m, `${t.newBread} · ${t.placed}`); snd.tune([0, 4, 7, 12, 7, 12, 16], 0.1, 0.55); const w = waiting(); if (w >= 0) { const d = el('div', 'came', m); pic('kutu', '', d); el('span', '', d, `<b>${t.boxNew}</b>${t.boxes[w]!}`); btn('big red', t.openBox, () => void onward(w), m); btn('text', t.later, () => void onward(), m); return; } btn('big red', t.next, () => void onward(), m); btn('text', t.shop, () => { modal.className = 'modal'; shop(); }, m);
}
// ---------- the shop window ----------
const board = (n: 0 | 1) => { const b = el('div', 'board b' + n, shopEl); pic(n ? 'tabela2' : 'tabela0', '', b); el('span', '', b, n ? t.bakery : t.shop); return b; };
function shop(sign: 0 | 1 = save.boxes ? 1 : 0) {
  ghost.stop(); shopEl.innerHTML = ''; pic('shop', 'bg', shopEl); el('div', 'tente', shopEl); board(sign); const g = el('div', 'grid', shopEl), w = waiting();
  BREADS.forEach((b, i) => { const c = el('div', 'br' + (i < save.breads ? ' has' : i === save.breads ? ' now' : ''), g); pic('br_' + b, '', c); el('span', '', c, i < save.breads ? t.breads[i]! : i === save.breads ? `${Math.min(seals(), NEED[i]!)}/${NEED[i]}` : String(NEED[i])); if (i >= save.breads) pic('ic_seal', '', c.querySelector('span')!); });
  el('p', '', shopEl, w >= 0 ? t.boxNew : save.breads >= BREADS.length ? t.full : t.shopBody); btn('big red', t.back, () => { shopEl.className = 'shop'; home(); }, shopEl); if (w >= 0) { const k = btn('order', '', () => { shopEl.className = 'shop'; void onward(w); }, shopEl); pic('kutu', '', k); el('b', '', k, t.boxes[w]!); k.setAttribute('aria-label', t.boxes[w]!); }
  shopEl.className = 'shop on' + (w >= 0 ? ' deal' : ''); landing(300, 1080);
}
/** an order box is done: the old board falls off the shop window and the new sign goes up */
async function unveil() {
  const my = ++run; modal.className = 'modal'; sayIt(''); shop(0); shopEl.classList.add('party', 'set'); const go = shopEl.querySelector<HTMLElement>('.big')!, p = shopEl.querySelector('p')!, old = shopEl.querySelector<HTMLElement>('.board')!; go.textContent = t.next; go.onclick = () => { snd.play('wood', { v: 0.7 }); shopEl.className = 'shop'; void onward(); }; p.textContent = ''; await wait(700); if (my !== run) return;
  snd.play('peel', { v: 0.8 }); buzz(15); await old.animate([{ transform: 'none' }, { transform: 'rotate(-4deg)', offset: 0.16 }, { transform: 'rotate(3.5deg)', offset: 0.32 }, { transform: 'rotate(-2deg)', offset: 0.46 }, { transform: 'translateY(4%)', offset: 0.56, easing: 'cubic-bezier(.4,0,.9,.6)' }, { transform: 'translateY(-130%)' }], { duration: calm ? 300 : 1000, fill: 'forwards' }).finished; if (my !== run) return; old.remove(); await wait(120); if (my !== run) return;
  const b = board(1); b.classList.add('dark'); await b.animate([{ transform: 'translateY(-130%)' }, { transform: 'translateY(5%)', offset: 0.5, easing: 'ease-out' }, { transform: 'translateY(-2.5%) rotate(1deg)', offset: 0.72, easing: 'ease-in-out' }, { transform: 'none' }], { duration: calm ? 300 : 760, easing: 'ease-in' }).finished; if (my !== run) return; snd.play('shut', { v: 0.8 }); buzz(35); await wait(320); if (my !== run) return;
  b.classList.remove('dark'); b.classList.add('lit'); snd.play('ring', { v: 0.5, vary: 0 }); snd.tune([0, 4, 7, 12, 16, 19, 24], 0.09, 0.55); p.textContent = t.newSign; for (let i = 0; i < (calm ? 0 : 26); i++) { const c = el('i', 'conf', shopEl), x = (Math.random() - 0.5) * W * 1.1, h = 140 + Math.random() * H * 0.5; c.style.background = ['#ff5d8f', '#ffd23f', '#3fc3f0', '#6fdc7c', '#fff'][i % 5]!; c.style.top = H * 0.1 + 'px'; void c.animate([{ transform: 'translate(0,0)', opacity: 1 }, { transform: `translate(${x}px,-${30 + Math.random() * 50}px) rotate(200deg)`, offset: 0.3, easing: 'ease-in' }, { transform: `translate(${x * 1.25}px,${h}px) rotate(700deg)`, opacity: 0 }], { duration: 1500 + Math.random() * 700, easing: 'ease-out', fill: 'forwards' }).finished.then(() => c.remove(), () => 0); }
  shopEl.classList.remove('party');
}
/** the trial card: jump to a level, or straight to the first order box */
function trial() {
  const m = sheet(t.trial); let n = save.lv + 1; const r = el('div', 'jump', m), put = (d: number) => btn('sw2', (d > 0 ? '+' : '−') + Math.abs(d), () => { n = Math.max(1, Math.min(LEVELS.length, n + d)); b.textContent = String(n); }, r); put(-10); put(-1); const b = el('b', '', r, String(n)); put(1); put(10);
  btn('big red', t.goTo, () => { save.lv = n - 1; keep(); home(); }, m); btn('big cream', t.tryBox, () => { save.breads = Math.max(3, save.breads); save.boxes = 0; keep(); home(); shop(); }, m); btn('text', t.wipe, () => { Object.assign(save, { lv: 0, seals: [], boxSeals: [], breads: 0, boxes: 0, seen: 0, oven: 0 }); keep(); home(); }, m); btn('text', t.back, () => { modal.className = 'modal'; }, m);
}
if (TRIAL) { let h: ReturnType<typeof setTimeout> | undefined; lvE.addEventListener('pointerdown', () => { h = setTimeout(() => { if (mode === 'menu') { buzz(20); trial(); } }, 550); }); for (const e of ['pointerup', 'pointercancel', 'pointerleave']) lvE.addEventListener(e, () => clearTimeout(h)); }

// ---------- nobody touches the screen: a glove shows the move, but the work stays with the player ----------
const glove = pic('hand', 'glove', F), gd = { t: 0 };
function guide(dt: number) {
  const on = touch === null && !modal.classList.contains('on') && ((mode === 'knead' && !!kneaded) || (mode === 'roll' && rolls) || (mode === 'ice' && !!iced) || (HAND && hg.on && hg.idle())); gd.t = on ? gd.t + dt : 0; const late = gd.t - (fresh(4) ? 0.9 : 2.8); if (late < 0) { glove.style.opacity = '0'; return; }
  let x = W / 2, y = dough.cy, down = 1, o = 1; const T = HAND && hg.on ? 2.2 : mode === 'roll' ? 2 : mode === 'knead' ? 1.7 : 1.3, n = Math.floor(late / T), p = (late % T) / T, ease = (v: number) => { const c = Math.max(0, Math.min(1, v)); return c * c * (3 - 2 * c); };
  if (HAND && hg.on) { const g = hg.show(ease((p - 0.18) / 0.6)); if (!g) { glove.style.opacity = '0'; return; } [x, y] = g; down = ease(p / 0.16) * (1 - ease((p - 0.84) / 0.12)); o = Math.min(1, p / 0.1, (1 - p) / 0.12); }
  else if (mode === 'roll') { const to = rl.z > 0 ? -rl.lim : rl.lim; y += (rl.z + (to - rl.z) * ease((p - 0.15) / 0.6)) * TILT * dough.unit; o = Math.min(1, p / 0.1, (1 - p) / 0.15); }
  else if (mode === 'knead') { const a = [-0.6, 2.5, 0.7, 3.9][n % 4]!, r = dough.R * dough.unit * (0.95 * ease((p - 0.28) / 0.4) - 0.15); x += Math.cos(a) * r; y += Math.sin(a) * r * 0.85; down = ease(p / 0.2) * (1 - ease((p - 0.74) / 0.14)); o = Math.min(1, p / 0.12, (1 - p) / 0.12); }
  else { const s = slots[todo.find(here) ?? -1]; if (!s) return; [x, y] = slotXY(s); down = Math.sin(p * 3.1416) ** 2; }
  const w = Math.min(92, W * 0.22); glove.style.width = w + 'px'; glove.style.opacity = String(Math.min(1, late * 4) * o); glove.style.transform = `translate(${x - w * 0.36}px,${y - w * 0.2 - (1 - down) * 16}px) rotate(-14deg) scale(${1.1 - down * 0.1})`;
}

// ---------- time ----------
let last = performance.now();
function frame(n: number) {
  requestAnimationFrame(frame); const dt = Math.min(0.12, (n - last) / 1000); last = n; rolling(dt); speed += (way / Math.max(1, dt * 1000) - speed) * (1 - Math.exp(-11 * dt)); way = 0; if (HAND && hg.on) hg.frame(dt); else snd.loop('stretch', mode === 'knead' && touch !== null && speed > 0.03 ? Math.min(0.85, speed * 1.3) : 0, 0.8 + Math.min(0.6, speed * 0.3));
  guide(dt);
  if (!(HAND && hg.on) && (Math.abs(eye.u - dough.unit) > 0.2 || Math.abs(eye.y - dough.cy) > 0.3)) { const k = 1 - Math.exp(-9 * dt); dough.view(dough.unit + (eye.u - dough.unit) * k, W / 2, dough.cy + (eye.y - dough.cy) * k); }
  dough.step(dt);
}
addEventListener('resize', () => layout()); document.addEventListener('visibilitychange', () => { if (document.hidden) void snd.ac?.suspend(); else if (snd.ac) void snd.ac.resume(); }); addEventListener('contextmenu', (e) => e.preventDefault());
/** the back button of an Android phone: closes a card, then goes to the menu; false = already there, leave the game */
function back() {
  if (shopEl.classList.contains('on')) { shopEl.className = 'shop'; home(); return true; }
  if (modal.classList.contains('on') && ['menu', 'play', 'knead', 'roll', 'hand'].includes(mode)) { modal.className = 'modal'; return true; }
  if (mode === 'menu') return false;
  if (F.dataset.on === 'bake' || (F.dataset.on === 'serve' && !nextB.classList.contains('in'))) return true; // the tray is in the oven or on its way out: nothing to go back to
  home(); return true;
}
void snd.load(); Object.assign(window, { __back: back, __h: { hand: hg, mood, swap, dough, snd, save, begin, home, shop, onward, start: start_, fail, serve: (g: boolean) => { mode = 'still'; show('serve'); void serve(g, run); }, get s() { return { cur, mode, S, open, L, lvN, unit, cy, slots, W, H, kn }; }, solve: () => solve(L, S, open), slotXY, dims, bake, result, fits, unveil, trial, bread, box: (b: number) => void onward(b) } });
words(); home(); requestAnimationFrame(frame);
