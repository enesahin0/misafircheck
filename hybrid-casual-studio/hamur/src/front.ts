// The bakery seen from the street. Everything that was bought stands there; the cards at the bottom offer the next three pieces.
import { type Cloth, type Piece, type Wall, CLOTHS, PRICE, STARS, WALLS, canBuy, offer, stars, target } from './street.ts';
import { buzz, snd } from './sound.ts';
import { t } from './text.ts';
import PLACE from './street.json' with { type: 'json' };
export interface Save { coins: number; own: string[]; wall: Wall; cloth: Cloth; met: number; breads: number; boxes: number; treat: number }
interface Deps {
  root: HTMLElement; save: Save; keep: () => void; calm: boolean; size: () => [number, number]; breads: string[]; art: (n: string) => string;
  el: <K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, parent?: Element, html?: string) => HTMLElementTagNameMap[K]; pic: (n: string, cls?: string, parent?: Element) => HTMLImageElement; btn: (cls: string, label: string, f: () => void, parent: Element) => HTMLButtonElement; disc: (ic: string, c: string, label: string, f: () => void, parent: Element) => HTMLButtonElement;
  /** out to the menu, into the shop window, on to the next level */ home: () => void; inside: () => void; play: () => void; next: () => string; /** something waits in the shop window */ call: () => boolean; busy: () => boolean;
}
type Box = number[]; const AT = PLACE as unknown as Record<string, Box>;
/** the picture is 10.4 x 14.4 units; a point of the scene (x, y, height above the wall) in parts of it */
const SW = 10.4, SH = 14.4, at = (x: number, y: number, z: number): [number, number] => [0.5 + x / SW, 0.5 - (y * 0.9063 + z * 0.4226) / SH];
/** what each piece takes the place of */
const OLD: Partial<Record<Piece, string>> = { cam: 'cam0', boya: 'duvar0', kapi: 'kapi0', tente: 'tente0', cati: 'cati0' };
/** from the back to the front */
const ORDER = ['duvar0', 'boya', 'cati0', 'cati', 'balon', 'dev', 'cam', 'loaves', 'cam0', 'kapi0', 'kapi', 'tente0', 'tente', 'sign', 'isik', 'cicek', 'lamba', 'bank', 'saksi', 'tahta', 'masa', 'bisiklet'];
export function createFront(d: Deps) {
  const { el, pic, btn, save } = d; let scene: HTMLElement, cards: HTMLElement, purse: HTMLElement, starsE: HTMLElement, note: HTMLElement, go: HTMLButtonElement, tag: HTMLElement, live = 0, working = false;
  const has = (p: string) => save.own.includes(p), file = (n: string) => 'st_' + (n === 'boya' ? 'duvar_' + save.wall : n === 'tente' ? 'tente_' + save.cloth : n);
  const put = (n: string) => { const b = AT[file(n).slice(3)]!, e = pic(file(n), 'pc p-' + n, scene); e.dataset.n = n; Object.assign(e.style, { left: b[0] * 100 + '%', top: b[1] * 100 + '%', width: b[2] * 100 + '%', zIndex: String(ORDER.indexOf(n) + 1) }); return e; };
  const get = (n: string) => scene.querySelector<HTMLElement>(`[data-n="${n}"]`);
  function loaves() { get('loaves')?.remove(); const e = el('div', 'loaves', scene); e.dataset.n = 'loaves'; e.style.zIndex = String(ORDER.indexOf('loaves') + 1); d.breads.forEach((b, i) => { if (i >= save.breads) return; const p = pic('br_' + b, '', e), q = at(-3.02 + (i % 4) * 0.98, i < 4 ? -1.39 : -2.13, 0.45); Object.assign(p.style, { left: q[0] * 100 + '%', top: q[1] * 100 + '%' }); }); }
  /** the piece itself, without its shadow */
  function icon(p: Piece, box: HTMLElement) { box.innerHTML = ''; pic('pi_' + file(p).slice(3), '', box); }
  /** the whole picture, as it is now */
  function draw() {
    scene.innerHTML = ''; const bg = pic('st_bg', 'far', scene); bg.style.zIndex = '0'; for (const n of ORDER) { if (n === 'loaves') loaves(); else if (n === 'sign') board(); else if (n === 'cam') put('cam'); else { const by = (Object.keys(OLD) as Piece[]).find((k) => OLD[k] === n); if (by ? !has(by) : has(n)) put(n); } } alive();
    tag = btn('tag2', t.shop, () => { if (!working) d.inside(); }, scene); const q = at(-1.55, -3.0, 0.8); Object.assign(tag.style, { left: q[0] * 100 + '%', top: q[1] * 100 + '%' }); tag.classList.toggle('call', d.call()); tag.classList.toggle('no', !has('cam'));
    for (const [cls, a, b, f] of [['win', [-3.9, 0.7], [0.8, -2.95], () => (has('cam') ? d.inside() : shake('cam'))], ['wal', [-4.3, 3.2], [4.3, 1.6], () => has('boya') && paint('boya')], ['clo', [-4.4, 1.5], [4.4, -0.3], () => has('tente') && paint('tente')]] as const) { const p = at(a[0], a[1], 0.2), r = at(b[0], b[1], 0.2), h = el('div', 'hit ' + cls, scene); Object.assign(h.style, { left: p[0] * 100 + '%', top: p[1] * 100 + '%', width: (r[0] - p[0]) * 100 + '%', height: (r[1] - p[1]) * 100 + '%' }); h.onclick = () => { if (!working && !d.busy()) f(); }; }
  }
  function board() { get('sign')?.remove(); const e = el('div', 'nameb' + (save.boxes ? ' lit' : ''), scene); e.dataset.n = 'sign'; e.style.zIndex = String(ORDER.indexOf('sign') + 1); const n = save.boxes ? 'levha' : 'levha0', b = AT[n]!; Object.assign(e.style, { left: b[0] * 100 + '%', top: b[1] * 100 + '%', width: b[2] * 100 + '%' }); pic('st_' + n, '', e); const q = at(0, 2.23, 0.7), s = el('span', '', e, t.bakery); s.style.top = ((q[1] - b[1]) / b[3]) * 100 + '%'; s.style.left = ((q[0] - b[0]) / b[2]) * 100 + '%'; }
  /** smoke from the new chimney, light in the lamp and in the bulbs */
  function alive() { scene.querySelectorAll('.fx').forEach((e) => e.remove()); const spot = (cls: string, x: number, y: number, z: number, i = 0) => { const e = el('i', 'fx ' + cls, scene), q = at(x, y, z); Object.assign(e.style, { left: q[0] * 100 + '%', top: q[1] * 100 + '%', animationDelay: i + 's' }); }; if (has('cati')) for (let i = 0; i < 3; i++) spot('smoke', 2.8, 6.35, 0.6, i * 1.1); if (has('lamba')) spot('shine', -4.66, 1.35, 0.9); if (has('isik')) for (let i = 0; i < 7; i++) spot('bulb', -3.6 + i * 1.2, 4.2 + (i % 2) * 0.16, 0.95, (i % 4) * 0.5); }
  function count(from = save.coins) { const b = purse.querySelector('b')!, my = live, n0 = from, n1 = save.coins, t0 = performance.now(), T = d.calm || n0 === n1 ? 1 : 500; const f = () => { if (my !== live) return; const k = Math.min(1, (performance.now() - t0) / T); b.textContent = String(Math.round(n0 + (n1 - n0) * k)); if (k < 1) requestAnimationFrame(f); }; f(); }
  function shelf() {
    cards.innerHTML = ''; const o = offer(save.own); cards.classList.toggle('none', !o.length); if (!o.length) { el('p', '', cards, t.allDone); return; }
    const nx = target(save.own); for (const p of o) { const own = has(p), can = save.coins >= PRICE[p], c = btn('pcard' + (own ? ' own' : can ? ' can' : ''), '', () => void buy(p, c), cards); c.dataset.p = p; icon(p, el('span', 'im', c)); el('b', '', c, t.pieces[p]); const pr = el('span', 'price', c); if (own) pic('ic_check', '', pr); else { pic('ic_coin', '', pr); el('i', '', pr, String(PRICE[p])); } c.setAttribute('aria-label', `${t.pieces[p]} ${own ? '' : PRICE[p]}`); if (p === nx && !can) c.classList.add('soon'); }
    go.classList.toggle('soft', canBuy(save.own, save.coins));
  }
  function rank() { const n = stars(save.own); starsE.innerHTML = ''; for (let i = 0; i < STARS; i++) pic(i < n ? 'ic_star' : 'ic_star0', '', starsE); starsE.setAttribute('aria-label', `${n}/${STARS}`); }
  function shake(p: Piece) { const c = cards.querySelector<HTMLElement>(`[data-p="${p}"]`); snd.play('no'); void c?.animate([{ translate: 0 }, { translate: '-6px' }, { translate: '6px' }, { translate: '-3px' }, { translate: 0 }], { duration: 260 }); }
  let noteT = 0; function say(s: string, ms = 0) { clearTimeout(noteT); note.classList.toggle('in', !!s); if (s) note.querySelector('p')!.textContent = s; if (s && ms) noteT = window.setTimeout(() => say(''), ms); }
  const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, d.calm ? Math.min(ms, 60) : ms));
  function conf(x: number, y: number, n: number) { for (let i = 0; i < (d.calm ? 0 : n); i++) { const c = el('i', 'conf', d.root), a = Math.random() * 6.28, r = 60 + Math.random() * 130; c.style.background = ['#ff5d8f', '#ffd23f', '#3fc3f0', '#6fdc7c', '#fff'][i % 5]!; c.style.left = x + 'px'; c.style.top = y + 'px'; void c.animate([{ transform: 'translate(0,0) scale(.6)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r * 0.7 - 50}px) rotate(${a * 90}deg)`, opacity: 1, offset: 0.45, easing: 'ease-in' }, { transform: `translate(${Math.cos(a) * r * 1.2}px,${Math.sin(a) * r * 0.7 + 130}px) rotate(${a * 200}deg)`, opacity: 0 }], { duration: 900 + Math.random() * 500, easing: 'ease-out', fill: 'both' }).finished.then(() => c.remove(), () => 0); } }
  const mid = (e: Element) => { const r = e.getBoundingClientRect(), o = d.root.getBoundingClientRect(); return [r.left - o.left + r.width / 2, r.top - o.top + r.height / 2] as const; };
  /** coins hop from the purse to what is being bought */
  function spend(to: Element, n: number) { const [x0, y0] = mid(purse.querySelector('img')!), [x1, y1] = mid(to); for (let i = 0; i < (d.calm ? 0 : n); i++) { const c = pic('ic_coin', 'coinf', d.root), k = (i - n / 2) * 12; void c.animate([{ transform: `translate(${x0}px,${y0}px) translate(-50%,-50%) scale(.9)` }, { transform: `translate(${(x0 + x1) / 2 + k * 3}px,${(y0 + y1) / 2 - 40}px) translate(-50%,-50%) scale(1.15)`, offset: 0.5, easing: 'ease-in' }, { transform: `translate(${x1}px,${y1}px) translate(-50%,-50%) scale(.6)` }], { duration: 460, delay: i * 55, easing: 'ease-out', fill: 'both' }).finished.then(() => { c.remove(); snd.play('coin', { v: 0.5, rate: 1 + i * 0.05 }); }, () => 0); } }
  async function buy(p: Piece, c: HTMLElement) {
    if (working || d.busy()) return; if (has(p)) { if (p === 'boya' || p === 'tente') paint(p); return; } const my = live; if (save.coins < PRICE[p]) { shake(p); say(t.moreCoins.replace('#', String(PRICE[p] - save.coins)), 2600); return; }
    working = true; shut(); say(''); const before = save.coins, s0 = stars(save.own); save.coins -= PRICE[p]; save.own.push(p); d.keep(); snd.play('till', { v: 0.7, vary: 0 }); buzz(20); count(before); spend(c, Math.min(7, 2 + Math.round(PRICE[p] / 40))); c.classList.remove('can'); c.classList.add('own'); c.querySelector('.price')!.innerHTML = ''; pic('ic_check', '', c.querySelector('.price')!); await wait(620); if (my !== live) return;
    await arrive(p); if (my !== live) return; const s1 = stars(save.own); if (s1 > s0) { await wait(250); if (my !== live) return; await star(s1); if (my !== live) return; cards.classList.add('go'); await wait(260); if (my !== live) return; shelf(); cards.classList.remove('go'); } else shelf(); working = false;
    if (p === 'boya' || p === 'tente') paint(p); else if (save.own.length === 1) say(t.shopTip, 5200);
  }
  /** the new piece comes: paint runs up the wall, boards fall off, the rest drops onto its place */
  async function arrive(p: Piece) {
    const o = OLD[p] ? get(OLD[p]!) : null, [, H] = d.size(), fall = (e: HTMLElement, w: number) => e.animate([{ transform: 'none' }, { transform: `rotate(${w}deg) translateY(-6px)`, offset: 0.25, easing: 'ease-in' }, { transform: `rotate(${w * 5}deg) translateY(${H * 0.9}px)`, opacity: 1 }], { duration: d.calm ? 60 : 720, fill: 'forwards' }).finished;
    if (p === 'boya') { const e = put('boya'); snd.play('icing', { v: 0.8, rate: 0.8 }); for (let i = 1; i < 4; i++) setTimeout(() => snd.play('icing', { v: 0.7, rate: 0.75 + i * 0.06 }), i * 240); await e.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: d.calm ? 60 : 1000, easing: 'ease-in-out' }).finished; o?.remove(); hop('boya', 0.5); return; }
    if (o) { snd.play('peel', { v: 0.8 }); setTimeout(() => snd.play('wood', { v: 0.7, rate: 0.7 }), 420); await fall(o, p === 'kapi' ? 3 : -3); o.remove(); }
    if (p === 'cam') { const g = get('cam')!; snd.tune([12, 16, 19, 24], 0.07, 0.4); void g.animate([{ filter: 'brightness(1.7)' }, { filter: 'none' }], { duration: 700 }); tag.classList.remove('no'); burst('cam', 14); await wait(450); return; }
    const e = put(p), sky = p === 'balon' || p === 'isik' || p === 'dev'; snd.play('slide', { v: 0.25, rate: 1.4 }); await e.animate(p === 'balon' ? [{ transform: `translateY(${H * 0.4}px)`, opacity: 0 }, { transform: `translateY(${H * 0.2}px)`, opacity: 1, offset: 0.3 }, { transform: 'translateY(-14px)', offset: 0.8 }, { transform: 'none' }] : [{ transform: `translateY(${-H * (sky ? 0.35 : 0.6)}px)`, opacity: 0, easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: 'none', opacity: 1, offset: 0.55 }, { transform: 'translateY(2%) scale(1.06,.90)', offset: 0.68, easing: 'ease-out' }, { transform: 'scale(.97,1.05)', offset: 0.84 }, { transform: 'none' }], { duration: d.calm ? 60 : p === 'balon' ? 1300 : 640 }).finished;
    snd.play(p === 'balon' ? 'pop' : 'shut', { v: 0.5, rate: 1.15 }); buzz(30); burst(p, 16); alive(); snd.tune([7, 12, 16], 0.08, 0.45); await wait(320);
  }
  function hop(n: string, k = 1) { void get(n)?.animate([{ scale: 1 }, { scale: `${1 + 0.05 * k} ${1 - 0.06 * k}` }, { scale: `${1 - 0.03 * k} ${1 + 0.04 * k}` }, { scale: 1 }], { duration: 320 }); }
  function burst(n: string, k: number) { const e = get(n); if (e) { const [x, y] = mid(e); conf(x, y, k); } }
  async function star(n: number) {
    const my = live, s = starsE.children[n - 1] as HTMLImageElement, [W, H] = d.size(), [x, y] = mid(s), big = el('div', 'bigstar', d.root); pic('ic_star', '', big); el('b', '', big, n === STARS ? t.fiveStars : t.starN.replace('#', String(n))); snd.play('ring', { v: 0.45, vary: 0 }); snd.tune([0, 4, 7, 12, 16, 19, 24], 0.09, 0.55); buzz(60); conf(W / 2, H * 0.36, n === STARS ? 60 : 30); await big.animate([{ scale: 0.2, opacity: 0 }, { scale: 1.12, opacity: 1, offset: 0.6 }, { scale: 1 }], { duration: d.calm ? 60 : 480, easing: 'ease-out' }).finished; await wait(n === STARS ? 2400 : 1300); if (my !== live) return;
    big.querySelector('b')!.style.opacity = '0'; await big.querySelector('img')!.animate([{ transform: 'none' }, { transform: `translate(${x - W / 2}px,${y - H * 0.36}px) scale(.2)` }], { duration: d.calm ? 60 : 420, easing: 'ease-in', fill: 'forwards' }).finished; big.remove(); if (my !== live) return; rank(); void starsE.children[n - 1]!.animate([{ scale: 2 }, { scale: 0.8 }, { scale: 1 }], { duration: 340 }); snd.play('plop');
  }
  /** the colours of the wall and of the awning can be changed as often as one likes */
  let pal: HTMLElement | null = null; const shut = () => { pal?.remove(); pal = null; };
  function paint(p: 'boya' | 'tente') {
    shut(); say(''); pal = el('div', 'paint', d.root); const list = p === 'boya' ? WALLS : CLOTHS; el('span', '', pal, p === 'boya' ? t.pickWall : t.pickCloth); const r = el('div', '', pal);
    for (const [k, c] of Object.entries(list)) { const b = btn('swatch' + ((p === 'boya' ? save.wall : save.cloth) === k ? ' on' : ''), '', () => { if (working) return; if (p === 'boya') save.wall = k as Wall; else save.cloth = k as Cloth; d.keep(); r.querySelectorAll('.swatch').forEach((e) => e.classList.toggle('on', e === b)); const old = get(p), n = put(p); snd.play('icing', { v: 0.7 }); void n.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: d.calm ? 10 : 360, easing: 'ease-in-out' }).finished.then(() => old?.remove(), () => 0); const im = cards.querySelector<HTMLImageElement>(`[data-p="${p}"] .im img`); if (im) icon(p, im.parentElement!); }, r); b.style.background = c; b.setAttribute('aria-label', k); }
    btn('okc', t.ok, shut, pal);
  }
  /** where everything stands on this screen */
  function place() { if (!scene?.isConnected) return; const [W] = d.size(), foot = cards.parentElement!, top = purse.offsetTop + purse.offsetHeight, y1 = foot.offsetTop - 4, s = Math.min(W / 9.9, (y1 - top) / 13.5); Object.assign(scene.style, { width: s * SW + 'px', height: s * SH + 'px', left: W / 2 - (s * SW) / 2 + 'px', top: y1 - s * (SH / 2 + 6.45) + 'px' }); scene.style.setProperty('--s', s + 'px'); }
  function build() {
    live++; working = false; pal = null; scene = el('div', 'scene', d.root); const hud = el('div', 'fhud', d.root); d.disc('home', 'c', t.toMenu, () => { if (!working) d.home(); }, hud); starsE = el('div', 'stars', hud); purse = el('div', 'purse', hud); pic('ic_coin', '', purse); el('b', '', purse, '0'); note = el('div', 'fnote', d.root); const c = el('span', '', note); pic('face_chef', '', c); el('p', '', note);
    const foot = el('div', 'till', d.root); cards = el('div', 'cards', foot); go = btn('big red', d.next(), () => { if (!working) d.play(); }, foot); draw(); rank(); count(); shelf(); place();
  }
  return { build, place, icon, /** called when the cloth is up again */ open: () => { if (!save.met) { save.met = 1; d.keep(); say(t.yours); } else if (!save.own.length) say(t.yours); }, close: () => { live++; clearTimeout(noteT); }, /** closes the colours, if they are open */ back: () => { if (!pal) return false; shut(); return true; } };
}
