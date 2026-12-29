'use strict';
// Ortak altyapı: menü, tam ekran sahne (yatay/dikey), sıra yöneticisi, öğretici.
const GAMES = [];
const PCOL = ['#e4572e', '#2f7fd1', '#2a9d5c'];
const PNAME = ['Sen', 'Bot Ada', 'Bot Mert'];
let cur = null, timer = null, forceTip = false, teachOn = true, view = { k: 1, rot: false };

const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const range = n => [...Array(n).keys()];
const best = (a, f) => a.reduce((b, x) => (b === null || f(x) > f(b) ? x : b), null);

const SVGTAGS = ['svg', 'image', 'line', 'circle', 'ellipse', 'text', 'g', 'rect', 'path', 'polygon'];
function h(tag, attrs, ...kids) {
  const e = SVGTAGS.includes(tag) ? document.createElementNS('http://www.w3.org/2000/svg', tag) : document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'on') e.addEventListener('click', v); else e.setAttribute(k, v);
  }
  for (const c of kids.flat(3)) if (c !== null && c !== undefined && c !== false) e.append(c);
  return e;
}
// Herhangi bir öğeyi (HTML ya da SVG) dokunulabilir yapar. key: öğreticinin vurgulayacağı ad.
function tap(e, key, fn) {
  e.classList.add('act'); e.dataset.k = key;
  e.addEventListener('click', () => { sfx(/^(h\d|c\d|draw)/.test(key) ? 'card' : 'tap'); fn(); forceTip = false; update(); });
  return e;
}
const act = (label, key, fn, cls = '', style = '') => tap(h('button', { class: cls, style }, label), key, fn);
const box = (x, y, w, ht, cls, ...kids) => h('div', { class: 'box ' + (cls || ''), style: `left:${x}px;top:${y}px;width:${w}px;height:${ht}px` }, ...kids);
function log(s, msg) { s.n = (s.n || 0) + 1; s.log.push(msg); if (s.log.length > 30) s.log.shift(); }
// Oyuncu kartı: portre, ad, durum.
function panel(s, i, stat, val) {
  return h('div', { class: 'pl' + (s.turn === i ? ' on' : ''), style: '--c:' + PCOL[i] },
    avatar(i), h('div', {}, h('b', {}, PNAME[i]), h('span', {}, stat)),
    val === undefined ? null : h('em', { 'data-fid': 'val' + i, 'data-val': val }), h('em', { 'data-fid': 'seat' + i }));
}

const SIZE = { land: [780, 375], port: [390, 760] };
function fit() {
  const st = document.getElementById('stage');
  if (!st || !cur) return;
  const [w, ht] = SIZE[cur.g.orient], vw = window.innerWidth, vh = window.innerHeight;
  // Telefon oyunun yönünde değilse sahne döndürülür: telefonu çevirince düz durur.
  const rot = (cur.g.orient === 'land') !== (vw > vh);
  const k = rot ? Math.min(vh / w, vw / ht) : Math.min(vw / w, vh / ht);
  view = { k, rot };
  st.style.width = w + 'px'; st.style.height = ht + 'px';
  st.style.transform = `translate(-50%,-50%) rotate(${rot ? 90 : 0}deg) scale(${k})`;
}
window.addEventListener('resize', fit);

function clear() {
  clearTimeout(timer);
  document.querySelectorAll('.float,.confetti').forEach(e => e.remove());
}
function menu() {
  clear(); cur = null; document.body.className = 'menuing';
  document.getElementById('app').replaceChildren(
    h('header', {}, h('h1', {}, 'Kutu Kutu'), h('p', {}, 'Oyun dolabı · botlara karşı')),
    h('div', { class: 'shelf' }, GAMES.map(g =>
      h('button', { class: 'gamebox act', 'data-k': g.id, on: () => splash(g) }, cover(g.id),
        h('b', {}, g.name), h('small', {}, g.type + ' · ' + (g.orient === 'land' ? 'yatay' : 'dikey'))))));
  window.scrollTo(0, 0);
}
function start(g, saved) {
  clear(); busyUntil = 0; document.body.className = 'playing';
  cur = { g, seen: null, s: saved || Object.assign({ turn: 0, log: [], over: null, myTurns: 0 }, g.init()) };
  document.getElementById('app').replaceChildren(h('div', { id: 'stage', class: 'g-' + g.id }));
  fit(); forceTip = false; teachOn = saved ? false : true; update();
}
function update() {
  if (!cur) return;
  clearTimeout(timer);
  const { g, s } = cur; if (!s) return;
  const actor = s.over ? -1 : g.actor(s);
  let tip = null;
  if (actor === 0 && ((teachOn && s.myTurns < 1) || forceTip)) tip = g.tip(s);
  const st = document.getElementById('stage');
  const old = capture();
  const n = s.n || 0;
  if (n !== cur.seen) { cur.fresh = cur.seen !== null; cur.seen = n; } else cur.fresh = false;
  st.replaceChildren(...[
    g.view(s),
    h('div', { class: 'tools' }, h('button', { on: () => splash(g), title: 'Oyun ekranı' }, '✕'), h('button', { on: () => { toggleMute(); update(); }, title: 'Ses' }, muted ? '🔇' : '🔊'), h('button', { on: () => { forceTip = !forceTip; teachOn = false; update(); }, title: 'İpucu' }, '?')),
    cur.fresh && s.log.length ? h('div', { class: 'toast', style: g.toast }, s.log[s.log.length - 1]) : null,
    tip ? h('div', { class: 'coach', style: g.coach }, ID[g.id].face(), h('span', {}, h('b', {}, ID[g.id].guide), tip[0])) : null,
    s.over ? h('div', { class: 'over' }, h('div', {}, cover(g.id), h('h2', {}, s.over.startsWith('🏆') ? ID[g.id].win : ID[g.id].lose), h('p', {}, s.over.replace('🏆 ', '')),
      h('button', { class: 'go act', on: () => start(g) }, ID[g.id].again), h('button', { class: 'back', on: () => splash(g) }, 'Ana ekran'))) : null
  ].flat(2).filter(Boolean));
  if (tip && tip[1]) st.querySelectorAll('[data-k]').forEach(e => { if ([].concat(tip[1]).includes(e.dataset.k)) e.classList.add('hint'); });
  animate(old);
  if (cur.fresh) sfx('move');
  if (s.over && !cur.done) { cur.done = true; const won = s.over.startsWith('🏆'); sfx(won ? 'win' : 'lose'); if (won) confetti(); }
  st.classList.toggle('wait', actor > 0);
  if (actor > 0) timer = setTimeout(() => { g.bot(s); update(); }, window.SPEED ?? Math.max(1000, busyUntil - Date.now() + 500));
}
function boot(data) {
  const g = data && GAMES.find(x => x.id === data.id);
  if (g && data.s) start(g, data.s); else if (GAMES.length === 1) splash(GAMES[0]); else menu();
}
