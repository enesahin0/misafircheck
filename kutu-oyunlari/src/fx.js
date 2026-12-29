'use strict';
// Görsel parçalar (zar, piyon, ev) ve animasyon katmanı.
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let busyUntil = 0;
const PIPS = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
const face = n => range(9).map(i => h('i', PIPS[n].includes(i) ? { class: 'on' } : {}));
function dice(values, rollId, cls = '') {
  return h('div', { class: 'dice ' + cls }, values.map((v, i) => h('div', { class: 'die', 'data-fid': 'die' + cls + i, 'data-roll': rollId || 0, 'data-n': v }, face(v))));
}
function svg(markup, cls, attrs = {}) {
  const e = h('span', Object.assign({ class: cls }, attrs));
  e.innerHTML = markup; // yalnız koddaki sabit çizimler
  return e;
}
const pawn = (col, attrs) => svg(`<svg viewBox="0 0 24 32"><ellipse cx="12" cy="29" rx="10" ry="3" fill="#0004"/><path d="M4 29c0-6 4-8 5-13h6c1 5 5 7 5 13z" fill="${col}" stroke="#0006"/><circle cx="12" cy="10" r="7" fill="${col}" stroke="#0006"/><ellipse cx="9.5" cy="7.5" rx="2.5" ry="1.8" fill="#fff9"/></svg>`, 'pawn', attrs);
const house = (col, tall, attrs) => svg(tall
  ? `<svg viewBox="0 0 32 32"><path d="M3 30V12h4V7h4v5h3V4h4l9 9v17z" fill="${col}" stroke="#fff" stroke-width="2"/><path d="M8 30v-7h5v7M19 18h5v5h-5z" fill="#0005"/></svg>`
  : `<svg viewBox="0 0 32 32"><path d="M5 29V15L16 5l11 10v14z" fill="${col}" stroke="#fff" stroke-width="2"/><path d="M13 29v-9h6v9" fill="#0005"/></svg>`, 'piece', attrs);

function capture() {
  const m = new Map();
  document.querySelectorAll('#stage [data-fid]').forEach(e => m.set(e.dataset.fid, { r: e.getBoundingClientRect(), d: Object.assign({}, e.dataset) }));
  return m;
}
const busy = ms => busyUntil = Math.max(busyUntil, Date.now() + ms);
const mid = r => [r.left + r.width / 2, r.top + r.height / 2];
const local = (dx, dy) => view.rot ? [dy / view.k, -dx / view.k] : [dx / view.k, dy / view.k];
function floatText(rect, text, good) {
  const f = h('div', { class: 'float ' + (good ? 'up' : 'down'), style: `left:${rect.left + rect.width / 2}px;top:${rect.top + rect.height / 2}px;rotate:${view.rot ? 90 : 0}deg` }, text);
  document.body.append(f); setTimeout(() => f.remove(), 1200);
}
function animate(old) {
  if (still) return;
  document.querySelectorAll('#stage [data-fid]').forEach(e => {
    const o = old.get(e.dataset.fid), r = e.getBoundingClientRect(), d = e.dataset;
    if (d.val !== undefined && o && o.d.val !== d.val) { const diff = Math.round(d.val - o.d.val); if (diff) floatText(r, (diff > 0 ? '+' : '') + diff, diff > 0); }
    if (d.roll !== undefined) {
      if (+d.roll && (!o || o.d.roll !== d.roll)) {
        let n = 0; const t = setInterval(() => { e.replaceChildren(...face(++n < 8 ? 1 + rnd(6) : +d.n)); if (n >= 8) clearInterval(t); }, 70);
        e.animate([{ transform: 'translateY(-40px) rotate(-360deg) scale(1.5)' }, { transform: 'translateY(4px) rotate(20deg)', offset: .75 }, { transform: 'none' }], { duration: 650, easing: 'ease-out' });
        busy(750); sfx('dice');
      }
      return;
    }
    if (d.pos !== undefined && o && o.d.pos !== d.pos) { // piyon: kare kare zıpla
      const from = +o.d.pos, to = +d.pos, size = +d.ring, fwd = (to - from + size) % size;
      const path = fwd <= 14 ? range(fwd + 1).map(k => (from + k) % size) : [from, to];
      const home = mid(document.querySelector(`#stage [data-sq="${to}"]`).getBoundingClientRect());
      const frames = [];
      path.forEach((sq, k) => {
        const c = mid(document.querySelector(`#stage [data-sq="${sq}"]`).getBoundingClientRect()), [x, y] = local(c[0] - home[0], c[1] - home[1]);
        if (k) { const p = frames[frames.length - 1].xy; frames.push({ xy: [(p[0] + x) / 2, (p[1] + y) / 2 - 16], s: 1.35 }); }
        frames.push({ xy: [x, y], s: 1 });
      });
      const ms = Math.min(1600, 170 * (path.length - 1) + 150);
      e.animate(frames.map(f => ({ transform: `translate(${f.xy[0]}px,${f.xy[1]}px) scale(${f.s})` })), { duration: ms }); busy(ms);
      return;
    }
    const src = o || (d.from && old.get(d.from));
    if (src) {
      const [ax, ay] = mid(src.r), [bx, by] = mid(r);
      if (Math.abs(ax - bx) + Math.abs(ay - by) > 4) {
        e.animate([{ transform: `translate(${local(ax - bx, ay - by)[0]}px,${local(ax - bx, ay - by)[1]}px) rotate(${o ? 0 : -14}deg) scale(${o ? 1 : 1.15})`, zIndex: 20 }, { transform: 'none', zIndex: 20 }], { duration: 480, easing: 'cubic-bezier(.3,.8,.3,1)' }); busy(500);
      }
    } else if (old.size) {
      e.animate([{ transform: 'scale(.2) rotateY(90deg)', opacity: 0 }, { transform: 'scale(1.1)', opacity: 1, offset: .7 }, { transform: 'none' }], { duration: 420, easing: 'ease-out' });
    }
  });
}
function confetti() {
  if (still) return;
  range(80).forEach(() => {
    const c = h('div', { class: 'confetti', style: `left:${rnd(100)}vw;background:${pick(['#e4572e', '#2f7fd1', '#2a9d5c', '#ffc53d', '#f06292'])}` });
    document.body.append(c);
    c.animate([{ transform: 'translateY(-10vh)' }, { transform: `translate(${rnd(120) - 60}px,110vh) rotate(${rnd(900)}deg)` }], { duration: 1600 + rnd(1600), delay: rnd(500), easing: 'ease-in', fill: 'forwards' }).onfinish = () => c.remove();
  });
}
