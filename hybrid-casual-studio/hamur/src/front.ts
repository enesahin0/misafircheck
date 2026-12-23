// The inside of the bakery, in 3D. Everything that was bought stands there; the cards at the bottom offer the next three pieces. A finger turns the room.
import { type Floor, type Piece, type Wall, FLOORS, PRICE, STARS, WALLS, canBuy, offer, stars } from './street.ts';
import { buzz, snd } from './sound.ts';
import { t } from './text.ts';
import { REST, Room3 } from './room.ts';
export interface Save { coins: number; own: string[]; wall: Wall; floor: Floor; met: number; breads: number; boxes: number; treat: number }
interface Deps {
  root: HTMLElement; save: Save; keep: () => void; calm: boolean; size: () => [number, number]; breads: string[]; art: (n: string) => string;
  el: <K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, parent?: Element, html?: string) => HTMLElementTagNameMap[K]; pic: (n: string, cls?: string, parent?: Element) => HTMLImageElement; btn: (cls: string, label: string, f: () => void, parent: Element) => HTMLButtonElement; disc: (ic: string, c: string, label: string, f: () => void, parent: Element) => HTMLButtonElement;
  /** out to the menu, into the shop window, on to the next level */ home: () => void; inside: () => void; play: () => void; next: () => string; /** something waits in the shop window */ call: () => boolean; busy: () => boolean;
}
/** what each piece takes the place of */
const OLD: Partial<Record<Piece, string>> = { cam: 'cam0', masa: 'masa0', firin: 'firin0', vitrin: 'vitrin0' }, SIDES = ['B', 'L', 'R'], LOAVES = 8;
export function createFront(d: Deps) {
  const { el, pic, btn, save } = d; let hit: HTMLElement, R: Room3 | undefined, cards: HTMLElement, purse: HTMLElement, starsE: HTMLElement, note: HTMLElement, go: HTMLButtonElement, tag: HTMLElement, live = 0, working = false; const work = (b: boolean) => { working = b; d.root.classList.toggle('busy', b); };
  const has = (p: string) => save.own.includes(p), file = (n: string) => (n === 'boya' ? 'boya_' + save.wall : n === 'zemin' ? 'zemin_' + save.floor : n), walls = (o = '') => SIDES.map((k) => 'duvar' + o + k);
  const loaf = (i: number) => R!.add('ek' + i);
  /** the piece itself, for the cards */
  function icon(p: Piece, box: HTMLElement) { box.innerHTML = ''; pic('pi_' + file(p), '', box); }
  /** the whole room, as it is now */
  async function draw() {
    R ??= new Room3(d.art); const r = R; r.clear(); r.yaw = -0.5; r.pitch = 0.74; const L: Promise<unknown>[] = [has('zemin') ? r.add('zemin', FLOORS[save.floor]) : r.add('zemin0'), ...(has('boya') ? walls().map((n) => r.add(n, WALLS[save.wall])) : walls('0').map((n) => r.add(n))), r.add(save.boxes ? 'levha' : 'levha0')];
    for (const [p, o] of Object.entries(OLD)) L.push(r.add(has(p) ? p : o)); for (const p of save.own) if (!(p in OLD) && p !== 'zemin' && p !== 'boya') L.push(r.add(p)); if (has('vitrin')) for (let i = 0; i < Math.min(LOAVES, save.breads); i++) L.push(loaf(i)); await Promise.all(L); r.alive = has('dev') && !d.calm;
    const FONT = getComputedStyle(d.root).fontFamily; await document.fonts.load(`40px ${FONT}`, t.bakery).catch(() => 0); if (save.boxes) r.label(t.bakery, FONT, '#d81f26', -2, 4.56, 3.83, 2.6, 0.5); else r.label(t.bakery, FONT, '#3b2010', -2, 4.61, 3.87, 2.8, 0.62);
  }
  /** the finger turns the room; a short tap opens the glass case, the colours, or makes a thing hop */
  function touch() {
    let id = -1, x0 = 0, y0 = 0, x = 0, y = 0, at = 0, far = false; const pos = (e: PointerEvent) => { const b = hit.getBoundingClientRect(); return [((e.clientX - b.left) / b.width) * hit.offsetWidth, ((e.clientY - b.top) / b.height) * hit.offsetHeight] as const; };
    hit.onpointerdown = (e) => { if (id >= 0) return; id = e.pointerId; hit.setPointerCapture(id); [x, y] = [x0, y0] = pos(e); at = e.timeStamp; far = false; };
    hit.onpointermove = (e) => { if (e.pointerId !== id || !R) return; const [a, b] = pos(e); if (!far && Math.hypot(a - x0, b - y0) < 8) return; if (!far) { far = true; x = a; y = b; } R.drag(a - x, b - y, e.timeStamp - at); x = a; y = b; at = e.timeStamp; };
    hit.onpointerup = hit.onpointercancel = (e) => { if (e.pointerId !== id || !R) return; id = -1; R.drop_(); if (far) { if (e.timeStamp - at > 80) R.turn(R.yaw); return; } if (e.type !== 'pointerup' || working || d.busy()) return; const n = R.pick(x0, y0); if (!n) return;
      if (n.startsWith('vitrin') || n.startsWith('ek')) d.inside(); else if (n === 'zemin') { if (has('zemin')) paint('zemin'); } else if (n === 'duvar') { if (has('boya')) paint('boya'); } else { snd.play(n === 'kasa' ? 'till' : 'plop', { v: 0.45 }); buzz(8); void R.hop(n, n === 'dev' ? 0.5 : 0.26); } };
  }
  function count(from = save.coins) { const b = purse.querySelector('b')!, my = live, n0 = from, n1 = save.coins, t0 = performance.now(), T = d.calm || n0 === n1 ? 1 : 500; const f = () => { if (my !== live) return; const k = Math.min(1, (performance.now() - t0) / T); b.textContent = String(Math.round(n0 + (n1 - n0) * k)); if (k < 1) requestAnimationFrame(f); }; f(); }
  function shelf() {
    cards.innerHTML = ''; const o = offer(save.own); cards.classList.toggle('none', !o.length); if (!o.length) { el('p', '', cards, t.allDone); return; }
    for (const p of o) { const own = has(p), can = save.coins >= PRICE[p], c = btn('pcard' + (own ? ' own' : can ? ' can' : ''), '', () => void buy(p, c), cards); c.dataset.p = p; icon(p, el('span', 'im', c)); el('b', '', c, t.pieces[p]); const pr = el('span', 'price', c); if (own) pic('ic_check', '', pr); else { pic('ic_coin', '', pr); el('i', '', pr, String(PRICE[p])); } c.setAttribute('aria-label', `${t.pieces[p]} ${own ? '' : PRICE[p]}`); }
    go.classList.toggle('soft', canBuy(save.own, save.coins));
  }
  function rank() { const n = stars(save.own); starsE.innerHTML = ''; for (let i = 0; i < STARS; i++) pic(i < n ? 'ic_star' : 'ic_star0', '', starsE); starsE.setAttribute('aria-label', `${n}/${STARS}`); }
  function shake(p: Piece) { const c = cards.querySelector<HTMLElement>(`[data-p="${p}"]`); snd.play('no'); void c?.animate([{ translate: 0 }, { translate: '-6px' }, { translate: '6px' }, { translate: '-3px' }, { translate: 0 }], { duration: 260 }); }
  let noteT = 0; function say(s: string, ms = 0) { clearTimeout(noteT); note.classList.toggle('in', !!s); if (s) note.style.bottom = d.root.clientHeight - cards.parentElement!.offsetTop + 8 + 'px'; if (s) note.querySelector('p')!.textContent = s; if (s && ms) noteT = window.setTimeout(() => say(''), ms); }
  const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, d.calm ? Math.min(ms, 60) : ms));
  function conf(x: number, y: number, n: number) { for (let i = 0; i < (d.calm ? 0 : n); i++) { const c = el('i', 'conf', d.root), a = Math.random() * 6.28, r = 60 + Math.random() * 130; c.style.background = ['#ff5d8f', '#ffd23f', '#3fc3f0', '#6fdc7c', '#fff'][i % 5]!; c.style.left = x + 'px'; c.style.top = y + 'px'; void c.animate([{ transform: 'translate(0,0) scale(.6)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r * 0.7 - 50}px) rotate(${a * 90}deg)`, opacity: 1, offset: 0.45, easing: 'ease-in' }, { transform: `translate(${Math.cos(a) * r * 1.2}px,${Math.sin(a) * r * 0.7 + 130}px) rotate(${a * 200}deg)`, opacity: 0 }], { duration: 900 + Math.random() * 500, easing: 'ease-out', fill: 'both' }).finished.then(() => c.remove(), () => 0); } }
  const mid = (e: Element) => { const r = e.getBoundingClientRect(), o = d.root.getBoundingClientRect(); return [r.left - o.left + r.width / 2, r.top - o.top + r.height / 2] as const; };
  /** coins hop from the purse to what is being bought */
  function spend(to: Element, n: number) { const [x0, y0] = mid(purse.querySelector('img')!), [x1, y1] = mid(to); for (let i = 0; i < (d.calm ? 0 : n); i++) { const c = pic('ic_coin', 'coinf', d.root), k = (i - n / 2) * 12; void c.animate([{ transform: `translate(${x0}px,${y0}px) translate(-50%,-50%) scale(.9)` }, { transform: `translate(${(x0 + x1) / 2 + k * 3}px,${(y0 + y1) / 2 - 40}px) translate(-50%,-50%) scale(1.15)`, offset: 0.5, easing: 'ease-in' }, { transform: `translate(${x1}px,${y1}px) translate(-50%,-50%) scale(.6)` }], { duration: 460, delay: i * 55, easing: 'ease-out', fill: 'both' }).finished.then(() => { c.remove(); snd.play('coin', { v: 0.5, rate: 1 + i * 0.05 }); }, () => 0); } }
  async function buy(p: Piece, c: HTMLElement) {
    if (working || d.busy()) return; if (has(p)) { if (p === 'boya' || p === 'zemin') paint(p); else void R?.hop(p); return; } const my = live; if (save.coins < PRICE[p]) { shake(p); say(t.moreCoins.replace('#', String(PRICE[p] - save.coins)), 2600); return; }
    work(true); shut(); say(''); const before = save.coins, s0 = stars(save.own); save.coins -= PRICE[p]; save.own.push(p); d.keep(); snd.play('till', { v: 0.7, vary: 0 }); buzz(20); count(before); spend(c, Math.min(7, 2 + Math.round(PRICE[p] / 40))); c.classList.remove('can'); c.classList.add('own'); c.querySelector('.price')!.innerHTML = ''; pic('ic_check', '', c.querySelector('.price')!); await wait(620); if (my !== live) return;
    try { await arrive(p); } catch (e) { console.warn('piece', e); } if (my !== live) return; const s1 = stars(save.own); if (s1 > s0) { await wait(250); if (my !== live) return; await star(s1); if (my !== live) return; cards.classList.add('go'); await wait(260); if (my !== live) return; shelf(); cards.classList.remove('go'); } else shelf(); work(false);
    if (save.own.length === 1) say(t.shopTip, 5200); else if (p === 'boya' || p === 'zemin') paint(p);
  }
  /** the new piece comes: tiles and paint run over the old ones, the old thing flies away, the new one falls into its place */
  async function arrive(p: Piece) {
    const r = R, ms = (n: number) => (d.calm ? 40 : n); if (!r) { snd.tune([7, 12, 16], 0.08, 0.45); await wait(300); return; }
    const tune = () => snd.tune([7, 12, 16], 0.08, 0.45), party = (n: string, k = 22) => { burst(n, k); tune(); };
    if (p === 'zemin') { r.turn(REST); await r.add('zemin', FLOORS[save.floor]); await flip(ms(1900), 'zemin0'); party('masa0'); await wait(350); return; }
    if (p === 'boya') { await Promise.all(walls().map((n) => r.add(n, WALLS[save.wall]))); await brush(ms(3000), true); r.turn(0); party('levha'); burst('levha0', 22); for (const n of walls()) void r.shine(n, ms(420)); await wait(520); return; }
    // something that stands or hangs: the old one goes first, then the camera comes nearer for the new one
    const o = OLD[p], old = o && r.things.has(o); r.turn(p === 'cam' ? 0.5 : p === 'dev' ? 0.05 : ['firin', 'masa', 'hali', 'kafe', 'cicek'].includes(p) ? 0.24 : -0.24); if (old) r.focus(o); await wait(300); if (old) { snd.play('peel', { v: 0.8 }); setTimeout(() => snd.play('wood', { v: 0.7, rate: 0.7 }), 200); await r.leave(o!, ms(460)); }
    const T = await r.add(p); T.g.visible = false; r.focus(p); if (!old) await wait(180); const heavy = p === 'firin' || p === 'dev' || p === 'tezgah' || p === 'vitrin';
    if (p === 'hali') { T.g.visible = true; snd.play('slide', { v: 0.4, rate: 1.2 }); setTimeout(() => { snd.play('slap', { v: 0.5 }); buzz(20); }, ms(400)); setTimeout(() => snd.play('paper', { v: 0.7, rate: 0.7 }), ms(620)); await r.unroll(p, ms(1400)); void r.shine(p, ms(400)); party(p); }
    else if (p === 'cam' || p === 'raf') { snd.play('slide', { v: 0.5, rate: 1.3 }); await r.slam(p, ms(950), () => { snd.play('shut', { v: 0.8 }); snd.play('wood', { v: 0.6, rate: 0.8 }); buzz(45); void r.shine(p, ms(520)); party(p); }); }
    else await r.gift(p, ms(2300), { land: () => { snd.play('shut', { v: 0.7, rate: heavy ? 0.75 : 1.1 }); buzz(heavy ? 55 : 30); }, shake: (i) => { snd.play('wood', { v: 0.45 + i * 0.2, rate: 1.1 + i * 0.25 }); buzz(12 + i * 10); }, open: () => { snd.play('pop', { v: 0.9, rate: 0.8 }); snd.play(p === 'kasa' ? 'till' : 'icing', { v: 0.6 }); buzz(40); party(p, 30); } });
    if (p === 'vitrin') for (let i = 0; i < Math.min(LOAVES, save.breads); i++) { await loaf(i); snd.play('pop', { v: 0.4, rate: 0.85 + i * 0.07, vary: 0 }); void r.hop('ek' + i, 0.12, ms(260)); await wait(90); }
    if (p === 'dev') r.alive = !d.calm; await wait(420); r.focus(); r.turn(REST); await wait(380);
  }
  /** the sounds that go with the wave of tiles and with the roller */
  async function flip(ms: number, old = '', to = '') { const my = live, n = 13; for (let i = 0; i < n; i++) setTimeout(() => { if (my !== live) return; snd.play(i % 2 ? 'tray' : 'wood', { v: 0.32 + 0.25 * Math.sin((i / n) * 3.1), rate: 0.95 + i * 0.045 }); buzz(6); }, (ms * (i + 1.6)) / (n + 2)); await R!.tiles(ms, old, to); }
  async function brush(ms: number, o: boolean) { snd.loop('rolling', 0.5, 1.15); try { await R!.roll(ms, o, WALLS[save.wall], (i) => { if (i % 2 === 0) snd.play('icing', { v: 0.45, rate: 0.8 + i * 0.025 }); buzz(7); }); } finally { snd.loop('rolling', 0); } }
  function burst(n: string, k: number) { const q = R?.screenBox(n); if (q) conf(q[0], q[1], k); }
  async function star(n: number) {
    const my = live, s = starsE.children[n - 1] as HTMLImageElement, [W, H] = d.size(), [x, y] = mid(s), big = el('div', 'bigstar', d.root); el('i', 'rays', big); pic('ic_star', '', big); d.root.classList.add('cheer'); el('b', '', big, n === STARS ? t.fiveStars : t.starN.replace('#', String(n))); snd.play('ring', { v: 0.45, vary: 0 }); snd.tune([0, 4, 7, 12, 16, 19, 24], 0.09, 0.55); buzz(60); conf(W / 2, H * 0.36, n === STARS ? 60 : 30); await big.animate([{ scale: 0.2, opacity: 0 }, { scale: 1.12, opacity: 1, offset: 0.6 }, { scale: 1 }], { duration: d.calm ? 60 : 480, easing: 'ease-out' }).finished; await wait(n === STARS ? 2400 : 1300); if (my !== live) return;
    big.classList.add('off'); d.root.classList.remove('cheer'); await wait(170); if (my !== live) return; await big.querySelector('img')!.animate([{ transform: 'none' }, { transform: `translate(${x - W / 2}px,${y - H * 0.36}px) scale(.2)` }], { duration: d.calm ? 60 : 420, easing: 'ease-in', fill: 'forwards' }).finished; big.remove(); if (my !== live) return; rank(); void starsE.children[n - 1]!.animate([{ scale: 2.1 }, { scale: 0.75 }, { scale: 1.15 }, { scale: 1 }], { duration: 420 }); conf(x, y, 16); snd.play('plop');
  }
  /** the colours of the wall and of the floor can be changed as often as one likes */
  let pal: HTMLElement | null = null; const shut = () => { pal?.remove(); pal = null; };
  let mixing = false; async function again(p: 'boya' | 'zemin') { if (mixing || !R) return; mixing = true; const my = live; for (;;) { const k = p === 'boya' ? save.wall : save.floor; try { if (p === 'boya') { await brush(d.calm ? 40 : 1700, false); R?.turn(REST); } else await flip(d.calm ? 40 : 1100, '', FLOORS[save.floor]); } catch { /* the shop was closed meanwhile */ } if (my !== live || k === (p === 'boya' ? save.wall : save.floor)) break; } mixing = false; }
  function paint(p: 'boya' | 'zemin') {
    shut(); say(''); pal = el('div', 'paint', d.root); const list = p === 'boya' ? WALLS : FLOORS; el('span', '', pal, p === 'boya' ? t.pickWall : t.pickFloor); const r = el('div', '', pal);
    for (const [k, c] of Object.entries(list)) { const b = btn('swatch' + ((p === 'boya' ? save.wall : save.floor) === k ? ' on' : ''), '', () => { if (working) return; if (p === 'boya') save.wall = k as Wall; else save.floor = k as Floor; d.keep(); r.querySelectorAll('.swatch').forEach((e) => e.classList.toggle('on', e === b)); snd.play('icing', { v: 0.7 }); void again(p); const im = cards.querySelector<HTMLImageElement>(`[data-p="${p}"] .im img`); if (im) icon(p, im.parentElement!); }, r); b.style.background = c; b.setAttribute('aria-label', k); }
    btn('okc', t.ok, shut, pal);
  }
  /** where everything stands on this screen */
  function place() { if (!hit?.isConnected || !R) return; const [W, H] = d.size(), foot = cards.parentElement!; R.size(W, H, purse.parentElement!.offsetTop + purse.offsetTop + purse.offsetHeight + 10, foot.offsetTop - 2); }
  async function build() {
    live++; work(false); mixing = false; pal = null; d.root.classList.remove('cheer'); hit = el('div', 'scene', d.root); const hud = el('div', 'fhud', d.root); d.disc('home', 'c', t.toMenu, () => { if (!working) d.home(); }, hud); starsE = el('div', 'stars', hud); purse = el('div', 'purse', hud); pic('ic_coin', '', purse); el('b', '', purse, '0'); note = el('div', 'fnote', d.root); const c = el('span', '', note); pic('face_chef', '', c); el('p', '', note);
    tag = btn('tag2', t.loaves, () => { if (!working) d.inside(); }, d.root); tag.classList.toggle('call', d.call()); const foot = el('div', 'till', d.root); cards = el('div', 'cards', foot); go = btn('big red', d.next(), () => { if (!working) d.play(); }, foot); rank(); count(); shelf(); const my = live; try { await draw(); } catch (e) { console.warn('no room', e); R?.end(); R = undefined; } if (my !== live) return; tag.hidden = !R; if (!R) return; hit.append(R.canvas); touch(); place();
    R.onDraw = () => { const q = R!.spot(1.95, -2.02, has('vitrin') ? 0.52 : 0.55); tag.style.transform = `translate(${q[0]}px,${q[1]}px) translate(-50%,-50%)`; }; R.start(); R.draw();
  }
  return { build, place, icon, room: () => R, /** called when the cloth is up again */ open: () => { R?.turn(REST); if (!save.met) { save.met = 1; d.keep(); say(t.yours, 6500); } else if (!save.own.length) say(t.yours, 5000); }, close: () => { live++; clearTimeout(noteT); snd.loop('rolling', 0); R?.stop(); }, /** closes the colours, if they are open */ back: () => { if (!pal) return false; shut(); return true; } };
}
