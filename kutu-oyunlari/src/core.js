'use strict';
// Ortak altyapı: menü, sıra yöneticisi, öğretici, botların zamanlaması.
const GAMES = [];
const PCOL = ['#e4572e', '#2f7fd1', '#2a9d5c'];
const PNAME = ['Sen', 'Bot Ada', 'Bot Mert'];
let cur = null, timer = null, forceTip = false, teachOn = true;

const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const range = n => [...Array(n).keys()];
const best = (a, f) => a.reduce((b, x) => (b === null || f(x) > f(b) ? x : b), null);

function h(tag, attrs, ...kids) {
  const svg = ['svg', 'line', 'circle', 'text', 'g', 'rect'].includes(tag);
  const e = svg ? document.createElementNS('http://www.w3.org/2000/svg', tag) : document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'on') e.addEventListener('click', v); else e.setAttribute(k, v);
  }
  for (const c of kids.flat(3)) if (c !== null && c !== undefined && c !== false) e.append(c);
  return e;
}
// Dokunulabilir öğe. key: öğreticinin vurgulayacağı ad.
function act(label, key, fn, cls = '', style = '') {
  return h('button', { class: 'act ' + cls, style, 'data-k': key, on: () => { if (fn) { fn(); forceTip = false; update(); } } }, label);
}
const row = (...k) => h('div', { class: 'row' }, ...k);
const note = (...k) => h('p', { class: 'note' }, ...k);
function log(s, msg) { s.n = (s.n || 0) + 1; s.log.push(msg); if (s.log.length > 30) s.log.shift(); }
function scorebar(s, fn) {
  return h('div', { class: 'scores' }, s.p.map((p, i) =>
    h('div', { class: 'score' + (s.turn === i ? ' on' : ''), style: '--c:' + PCOL[i] }, h('b', {}, PNAME[i]), h('span', {}, fn(p, i)), p.money !== undefined || p.pts !== undefined ? h('em', { 'data-fid': 'val' + i, 'data-val': p.money ?? p.pts }) : null, h('span', { class: 'seat', 'data-fid': 'seat' + i }))));
}

function menu() {
  clearTimeout(timer); cur = null; document.body.dataset.game = '';
  document.querySelectorAll('.toast,.float,.confetti').forEach(e => e.remove());
  document.getElementById('app').replaceChildren(
    h('header', {}, h('h1', {}, 'Kutu Kutu'), h('p', {}, '8 oyun · botlara karşı · ilk turda öğretir')),
    h('div', { class: 'menu' }, GAMES.map(g =>
      h('button', { class: 'card act', 'data-k': g.id, on: () => intro(g) },
        h('i', {}, g.icon), h('b', {}, g.name), h('small', {}, g.type)))),
    h('p', { class: 'note' }, 'İlk deneme sürümü. Kurallar ve sayılar henüz dengelenmedi.'));
  window.scrollTo(0, 0);
}
function intro(g) {
  document.getElementById('app').replaceChildren(
    h('div', { class: 'intro' }, h('i', {}, g.icon), h('h2', {}, g.name), h('p', {}, g.goal),
      h('ol', {}, g.how.map(x => h('li', {}, x))),
      h('button', { class: 'big act', 'data-k': 'basla', on: () => start(g) }, 'Öğreterek başlat'),
      h('button', { class: 'ghost', on: menu }, '← Menü')));
  window.scrollTo(0, 0);
}
function start(g, saved) {
  clearTimeout(timer); busyUntil = 0; document.querySelectorAll('.toast,.float,.confetti').forEach(e => e.remove()); document.body.dataset.game = g.id;
  document.getElementById('app').replaceChildren();
  cur = { g, seen: null, s: saved || Object.assign({ turn: 0, log: [], over: null, myTurns: 0 }, g.init()) };
  forceTip = false; teachOn = true; update();
}
function update() {
  if (!cur) return;
  clearTimeout(timer);
  const { g, s } = cur, actor = s.over ? -1 : g.actor(s);
  let tip = null;
  if (actor === 0 && ((teachOn && s.myTurns < 1) || forceTip)) tip = g.tip(s);
  const app = document.getElementById('app');
  const old = capture();
  app.replaceChildren(...[
    h('nav', {}, h('button', { class: 'ghost', on: menu }, '←'), h('b', {}, g.icon + ' ' + g.name),
      h('button', { class: 'ghost', on: () => { forceTip = !forceTip; teachOn = false; update(); } }, '💡 İpucu')),
    tip ? h('div', { class: 'coach' }, h('b', {}, '🎓 Öğretici'), h('span', {}, tip[0])) : null,
    s.over ? h('div', { class: 'over' }, h('h2', {}, s.over),
      h('button', { class: 'big act', on: () => start(g) }, 'Tekrar oyna'), h('button', { class: 'ghost', on: menu }, 'Menüye dön')) : null,
    g.view(s),
    h('div', { class: 'log' }, s.log.slice(-4).reverse().map(x => h('div', {}, x)))].flat(2).filter(Boolean));
  animate(old);
  const n = s.n || 0;
  if (cur.seen !== null && n > cur.seen) toast(s.log[s.log.length - 1]);
  cur.seen = n;
  if (s.over && !cur.done) { cur.done = true; if (s.over.startsWith('🏆')) confetti(); }
  if (tip && tip[1]) app.querySelectorAll('[data-k]').forEach(e => { if ([].concat(tip[1]).includes(e.dataset.k)) e.classList.add('hint'); });
  if (actor > 0) {
    app.classList.add('wait');
    timer = setTimeout(() => { g.bot(s); update(); }, window.SPEED ?? Math.max(900, busyUntil - Date.now() + 450));
  } else app.classList.remove('wait');
}
function boot(data) {
  const g = data && GAMES.find(x => x.id === data.id);
  if (g) start(g, data.s); else menu();
}
