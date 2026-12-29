/* Parça kataloğu ve tuğla tarzı çizim. Koordinatlar: (0,0) = tekerleklerin yere değdiği orta nokta, y yukarı negatif. */
'use strict';
const INK = '#3a2d5c';

const shadeCache = {};
function shade(hex, f) {
  const key = hex + f;
  if (shadeCache[key]) return shadeCache[key];
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255]
    .map(v => Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f));
  return (shadeCache[key] = '#' + c.map(v => v.toString(16).padStart(2, '0')).join(''));
}

function rrect(g, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}
function paint(g, color, line = 2) {
  g.fillStyle = color; g.fill();
  if (line) { g.lineWidth = line; g.strokeStyle = shade(color.length === 7 ? color : '#888888', -.45); g.stroke(); }
}
function circle(g, x, y, r, color, line = 2) { g.beginPath(); g.arc(x, y, r, 0, 7); paint(g, color, line); }
function poly(g, pts, color, line = 2) {
  g.beginPath(); g.lineJoin = 'round';
  pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]));
  g.closePath(); paint(g, color, line);
}
function studs(g, x, y, w, color) {
  const n = Math.max(1, Math.floor(w / 14));
  const gap = w / n;
  for (let i = 0; i < n; i++) {
    const cx = x + gap * i + gap / 2;
    rrect(g, cx - 4.5, y - 4, 9, 5, 2); paint(g, color, 1.5);
    g.fillStyle = shade(color, .5); g.fillRect(cx - 3, y - 3, 4, 1.5);
  }
}
/* Temel tuğla */
function brick(g, x, y, w, h, color, top = true) {
  if (top) studs(g, x, y, w, color);
  rrect(g, x, y, w, h, 3); paint(g, color);
  g.fillStyle = shade(color, .35); g.fillRect(x + 3, y + 2, w - 6, Math.min(3, h / 4));
  g.fillStyle = shade(color, -.18); g.fillRect(x + 2, y + h - 4, w - 4, 2.5);
}
/* Eğimli tuğla: dir 1 = sağa doğru alçalır, -1 = sola */
function slope(g, x, y, w, h, color, dir = 1) {
  const pts = dir > 0
    ? [[x, y], [x + w * .4, y], [x + w, y + h * .65], [x + w, y + h], [x, y + h]]
    : [[x + w, y], [x + w * .6, y], [x, y + h * .65], [x, y + h], [x + w, y + h]];
  studs(g, dir > 0 ? x : x + w * .6, y, w * .4, color);
  poly(g, pts, color);
}
function glass(g, pts) {
  g.save(); g.globalAlpha = .42; poly(g, pts, '#bfefff', 0); g.restore();
  g.lineWidth = 2; g.strokeStyle = '#5c8fb5'; g.beginPath();
  pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.stroke();
}
function heartPath(g, x, y, s) {
  g.beginPath(); g.moveTo(x, y + s * .8);
  g.bezierCurveTo(x - s * 1.4, y - s * .2, x - s * .5, y - s * 1.1, x, y - s * .3);
  g.bezierCurveTo(x + s * .5, y - s * 1.1, x + s * 1.4, y - s * .2, x, y + s * .8);
}
function starPath(g, x, y, r, n = 5) {
  g.beginPath();
  for (let i = 0; i < n * 2; i++) {
    const a = -Math.PI / 2 + i * Math.PI / n, rr = i % 2 ? r * .45 : r;
    g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  g.closePath();
}

const COLORS = [
  ['Çilek', '#ff5d7a', 0], ['Güneş', '#ffd23f', 0], ['Gökyüzü', '#45b7ff', 0], ['Çimen', '#4fd06a', 0],
  ['Bulut', '#f6f4ff', 0], ['Mandalina', '#ff9933', 30], ['Üzüm', '#9b6dff', 30], ['Sakız', '#ff8ad0', 30],
  ['Nane', '#63e6c4', 50], ['Gece', '#4a4675', 50], ['Kiraz', '#d92d4f', 60], ['Okyanus', '#2367c9', 60],
  ['Çikolata', '#9a6246', 80], ['Limon', '#c9f23a', 80], ['Lavanta', '#c9b6ff', 100], ['Altın', '#f0b323', 400]
];

/* ---------- Sürücüler ---------- */
function eyes(g, x, y, gap, blink, r = 3.2) {
  for (const dx of [-gap, gap]) {
    if (blink) { g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(x + dx - r, y); g.lineTo(x + dx + r, y); g.stroke(); continue; }
    g.fillStyle = INK; g.beginPath(); g.arc(x + dx, y, r, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(x + dx + 1, y - 1.2, r * .4, 0, 7); g.fill();
  }
}
function drawDriver(g, id, t) {
  const blink = (t % 3.1) < .12;
  const head = (c) => { rrect(g, -14, -14, 28, 26, 9); paint(g, c); };
  const cheeks = () => { g.fillStyle = 'rgba(255,100,130,.45)'; for (const x of [-9, 9]) { g.beginPath(); g.arc(x, 4, 3, 0, 7); g.fill(); } };
  const mouth = () => { g.strokeStyle = INK; g.lineWidth = 1.6; g.beginPath(); g.arc(0, 3, 3.5, .2, Math.PI - .2); g.stroke(); };
  switch (id) {
    case 'kedi': poly(g, [[-14, -6], [-13, -23], [-3, -13]], '#ffb45e'); poly(g, [[14, -6], [13, -23], [3, -13]], '#ffb45e'); head('#ffb45e'); break;
    case 'kurbaga': circle(g, -8, -15, 7, '#6fdc6a'); circle(g, 8, -15, 7, '#6fdc6a'); head('#6fdc6a'); circle(g, -8, -15, 4, '#fff', 0); circle(g, 8, -15, 4, '#fff', 0); eyes(g, 0, -15, 8, blink, 2.4); mouth(); cheeks(); return;
    case 'ayi': circle(g, -11, -13, 6, '#b9805a'); circle(g, 11, -13, 6, '#b9805a'); head('#b9805a'); rrect(g, -7, 0, 14, 10, 4); paint(g, '#f0d3b8', 0); break;
    case 'tavsan': rrect(g, -11, -34, 8, 24, 4); paint(g, '#f6f0ff'); rrect(g, 3, -34, 8, 24, 4); paint(g, '#f6f0ff'); head('#f6f0ff'); break;
    case 'penguen': head('#46436e'); rrect(g, -10, -8, 20, 19, 8); paint(g, '#fff', 0); eyes(g, 0, -2, 5, blink); poly(g, [[-4, 3], [4, 3], [0, 8]], '#ff9933'); cheeks(); return;
    case 'robot': g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -14); g.lineTo(0, -22); g.stroke(); circle(g, 0, -23, 3.5, (t * 3 | 0) % 2 ? '#ff5d7a' : '#ffd23f'); head('#b8c4d6'); rrect(g, -10, -7, 20, 10, 4); paint(g, '#2b2b52', 0); g.fillStyle = '#6ff'; if (!blink) { g.fillRect(-7, -4, 4, 4); g.fillRect(3, -4, 4, 4); } g.fillRect(-5, 6, 10, 2); return;
    case 'ordek': head('#ffe14d'); eyes(g, 0, -4, 6, blink); rrect(g, -7, 1, 16, 7, 3); paint(g, '#ff9933'); cheeks(); return;
    case 'panda': circle(g, -11, -13, 6, '#3b3652'); circle(g, 11, -13, 6, '#3b3652'); head('#fbfbff'); circle(g, -6, -3, 5.5, '#3b3652', 0); circle(g, 6, -3, 5.5, '#3b3652', 0); eyes(g, 0, -3, 6, blink, 2.6); mouth(); cheeks(); return;
    case 'tilki': poly(g, [[-15, -5], [-13, -25], [-2, -13]], '#ff7a3d'); poly(g, [[15, -5], [13, -25], [2, -13]], '#ff7a3d'); head('#ff7a3d'); poly(g, [[-13, 3], [0, -1], [13, 3], [0, 12]], '#fff', 0); break;
    case 'uzayli': head('#a6f06a'); circle(g, 0, -4, 7, '#fff'); eyes(g, 0, -4, 0, blink, 4); mouth(); g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(-6, -14); g.lineTo(-10, -22); g.moveTo(6, -14); g.lineTo(10, -22); g.stroke(); circle(g, -10, -22, 3, '#ff8ad0'); circle(g, 10, -22, 3, '#ff8ad0'); return;
  }
  eyes(g, 0, -3, 6, blink); mouth(); cheeks();
}

/* ---------- Tekerlekler ---------- */
function drawWheel(g, id, x, y, spin) {
  const w = PART.wheels[id], r = w.r;
  g.save(); g.translate(x, y); g.rotate(spin);
  const tire = (n, c = '#3b3652') => {
    for (let i = 0; i < n; i++) { g.save(); g.rotate(i * Math.PI * 2 / n); rrect(g, -3, -r - 2, 6, 6, 2); paint(g, c, 1); g.restore(); }
    circle(g, 0, 0, r, c);
  };
  const hub = (c, rr) => { circle(g, 0, 0, rr, c); for (let i = 0; i < 4; i++) circle(g, Math.cos(i * 1.57) * rr * .55, Math.sin(i * 1.57) * rr * .55, 2.2, shade(c, -.25), 0); };
  switch (id) {
    case 'klasik': tire(10); hub('#d8d6e8', r * .55); break;
    case 'yaris': circle(g, 0, 0, r, '#2e2a44'); g.strokeStyle = '#ff5d7a'; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, r - 3.5, 0, 7); g.stroke(); hub('#ffd23f', r * .5); break;
    case 'canavar': tire(12); hub('#8ed3ff', r * .46); break;
    case 'donut': circle(g, 0, 0, r, '#e9b26a'); circle(g, 0, 0, r - 3.5, '#ff8ad0'); circle(g, 0, 0, r * .28, '#fff7e8'); for (let i = 0; i < 8; i++) { g.save(); g.rotate(i * .785); g.fillStyle = ['#fff', '#45b7ff', '#ffd23f'][i % 3]; g.fillRect(-1.5, -r * .66, 3, 6); g.restore(); } break;
    case 'yay': circle(g, 0, 0, r, '#4fd06a'); g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); for (let a = 0; a < 14; a += .3) { const rr = a / 14 * (r - 4); g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.stroke(); break;
    case 'yildiz': tire(8); circle(g, 0, 0, r * .72, '#9b6dff'); starPath(g, 0, 0, r * .62); paint(g, '#ffd23f'); break;
    case 'peynir': circle(g, 0, 0, r, '#ffd23f'); [[-6, -5, 4], [7, 2, 3], [-3, 8, 2.5], [5, -9, 2]].forEach(h => circle(g, h[0], h[1], h[2], '#e5a80c', 0)); break;
    case 'isik': circle(g, 0, 0, r, '#26224a'); g.lineWidth = 3.5; ['#ff5d7a', '#ffd23f', '#4fd06a', '#45b7ff'].forEach((c, i) => { g.strokeStyle = c; g.beginPath(); g.arc(0, 0, r - 4, i * 1.57, i * 1.57 + 1.2); g.stroke(); }); hub('#fff', r * .35); break;
  }
  g.restore();
}

/* ---------- Gövdeler ---------- */
const BODY_DRAW = {
  klasik(g, c, a) { brick(g, -60, -34, 120, 16, a, false); brick(g, -60, -46, 44, 14, c); brick(g, -16, -46, 40, 14, c, false); slope(g, 24, -46, 40, 14, c, 1); },
  yaris(g, c, a) { brick(g, -62, -30, 126, 12, a, false); slope(g, 14, -42, 58, 14, c, 1); slope(g, -62, -46, 34, 18, c, -1); brick(g, -28, -40, 42, 12, c, false); },
  kamyonet(g, c, a) { brick(g, -62, -32, 124, 14, a, false); brick(g, -62, -52, 9, 20, c); brick(g, -53, -44, 46, 12, c); brick(g, -7, -48, 45, 18, c, false); slope(g, 38, -48, 26, 18, c, 1); },
  minibus(g, c, a) { brick(g, -60, -32, 122, 14, a, false); brick(g, -60, -48, 122, 16, c, false); brick(g, -60, -56, 30, 9, c); brick(g, 34, -52, 28, 6, c, false); },
  jip(g, c, a) { brick(g, -58, -34, 118, 16, c, false); brick(g, -58, -48, 36, 14, c); brick(g, 22, -48, 40, 14, c); brick(g, -48, -30, 30, 6, a, false); brick(g, 26, -30, 30, 6, a, false); },
  formula(g, c, a) { brick(g, -50, -30, 96, 12, c, false); poly(g, [[40, -32], [74, -22], [74, -18], [40, -18]], c); brick(g, -52, -42, 30, 12, c); brick(g, 62, -20, 18, 5, a, false); brick(g, -18, -36, 30, 7, a, false); },
  zirhli(g, c, a) { brick(g, -64, -38, 128, 20, c, false); poly(g, [[-64, -38], [-52, -50], [50, -50], [66, -34], [64, -30]], c); studs(g, -46, -50, 90, c); for (let x = -54; x < 60; x += 18) circle(g, x, -28, 2.5, a); },
  balik(g, c, a) { poly(g, [[-56, -36], [-76, -54], [-70, -34], [-76, -18], [-56, -26]], a); rrect(g, -60, -50, 124, 32, 16); paint(g, c); studs(g, -34, -50, 66, c); g.strokeStyle = shade(c, -.3); g.lineWidth = 2; for (let x = -34; x < 20; x += 14) { g.beginPath(); g.arc(x, -34, 7, -1.2, 1.2); g.stroke(); } circle(g, 46, -38, 6, '#fff'); circle(g, 48, -38, 3, INK, 0); },
  pasta(g, c, a) { brick(g, -60, -32, 120, 14, '#e9b26a', false); brick(g, -56, -46, 112, 14, c, false); for (let x = -52; x < 56; x += 16) circle(g, x, -44, 6, '#fff', 0); brick(g, -56, -52, 112, 8, a); circle(g, 46, -59, 6, '#d92d4f'); },
  ejder(g, c, a) { brick(g, -60, -34, 108, 16, c, false); brick(g, -60, -44, 76, 10, c, false); for (let x = -56; x < 8; x += 16) poly(g, [[x, -44], [x + 8, -58], [x + 16, -44]], a); brick(g, 26, -54, 42, 22, c); circle(g, 50, -46, 5, '#fff'); circle(g, 52, -46, 2.5, INK, 0); g.fillStyle = '#fff'; for (let x = 44; x < 66; x += 7) { g.beginPath(); g.moveTo(x, -32); g.lineTo(x + 3, -26); g.lineTo(x + 6, -32); g.fill(); } poly(g, [[-60, -34], [-82, -46], [-70, -24], [-60, -20]], c); }
};

/* ---------- Kabinler ---------- */
const CABIN_DRAW = {
  acik(g, c) { brick(g, 17, -58, 6, 13, c, false); glass(g, [[18, -58], [23, -58], [30, -46], [20, -46]]); },
  klasik(g, c, a) { glass(g, [[-28, -46], [-26, -80], [16, -80], [30, -46]]); brick(g, -32, -86, 52, 8, a); poly(g, [[-30, -46], [-28, -80], [-22, -80], [-23, -46]], c); poly(g, [[22, -46], [11, -80], [18, -80], [31, -46]], c); },
  kubbe(g, c, a) { g.save(); g.globalAlpha = .38; g.beginPath(); g.arc(-2, -46, 34, Math.PI, 0); g.fillStyle = '#c9f4ff'; g.fill(); g.restore(); g.lineWidth = 2.5; g.strokeStyle = '#5c8fb5'; g.beginPath(); g.arc(-2, -46, 34, Math.PI, 0); g.stroke(); g.strokeStyle = '#fff'; g.beginPath(); g.arc(-2, -46, 27, 3.7, 4.4); g.stroke(); brick(g, -38, -48, 72, 5, a, false); },
  kamyon(g, c, a) { glass(g, [[-30, -46], [-30, -84], [24, -84], [26, -46]]); brick(g, -34, -92, 62, 9, c); brick(g, -34, -84, 8, 38, c, false); brick(g, 20, -84, 8, 38, c, false); brick(g, -34, -52, 62, 7, a, false); },
  kale(g, c, a) { brick(g, -34, -60, 14, 15, c); brick(g, 18, -60, 14, 15, c); brick(g, -34, -78, 8, 20, a); brick(g, 24, -78, 8, 20, a); poly(g, [[28, -82], [28, -100], [44, -94], [28, -89]], '#ff5d7a'); },
  roll(g, c, a) { g.lineCap = 'round'; for (const [w, col] of [[8, INK], [4.5, a]]) { g.lineWidth = w; g.strokeStyle = col; g.beginPath(); g.moveTo(-28, -46); g.lineTo(-22, -80); g.lineTo(12, -80); g.lineTo(28, -46); g.moveTo(-22, -80); g.lineTo(8, -46); g.stroke(); } },
  sera(g, c, a) { glass(g, [[-34, -46], [-34, -76], [-2, -92], [30, -76], [30, -46]]); brick(g, -38, -78, 6, 32, a, false); brick(g, 28, -78, 6, 32, a, false); poly(g, [[-40, -74], [-2, -96], [36, -74], [32, -70], [-2, -89], [-36, -70]], c); }
};

/* ---------- Kanatlar (arka) ---------- */
function feather(g, pts, c) { poly(g, pts, c); }
const WING_DRAW = {
  yok() {},
  duz(g, c, a) { brick(g, -52, -56, 6, 12, a, false); brick(g, -66, -62, 30, 7, c); },
  gt(g, c, a) { brick(g, -55, -68, 5, 24, '#b8c4d6', false); brick(g, -42, -68, 5, 24, '#b8c4d6', false); brick(g, -72, -76, 46, 9, c); brick(g, -76, -82, 7, 20, a, false); },
  yarasa(g, c, a, t) { g.save(); g.translate(-42, -44); g.rotate(Math.sin(t * 9) * .12); feather(g, [[0, 0], [-10, -36], [-48, -40], [-40, -28], [-48, -18], [-32, -18], [-34, -4], [-18, -10]], '#4a4675'); g.restore(); },
  melek(g, c, a, t) { g.save(); g.translate(-40, -44); g.rotate(Math.sin(t * 8) * .18); [[0, 46, '#fff'], [6, 36, '#f1ecff'], [12, 24, '#e2dbfa']].forEach(([y, l, col]) => { rrect(g, -l, -30 + y, l, 11, 6); paint(g, col); }); g.restore(); },
  ucak(g, c, a) { poly(g, [[-20, -36], [-58, -36], [-86, -18], [-66, -16]], c); brick(g, -86, -22, 26, 6, a, false); poly(g, [[-46, -46], [-70, -72], [-58, -72], [-32, -46]], c); },
  jet(g, c, a, t) { brick(g, -70, -60, 34, 16, '#b8c4d6'); poly(g, [[-70, -60], [-82 - Math.random() * 10, -52], [-70, -44]], '#ff9933', 1); circle(g, -40, -52, 7, a); poly(g, [[-52, -60], [-62, -78], [-46, -60]], c); },
  kelebek(g, c, a, t) { g.save(); g.translate(-36, -46); g.scale(.75 + Math.abs(Math.sin(t * 7)) * .25, 1); circle(g, -22, -26, 19, '#ff8ad0'); circle(g, -18, 0, 13, '#9b6dff'); circle(g, -24, -28, 7, '#ffd23f', 0); circle(g, -18, 0, 4, '#fff', 0); g.restore(); },
  ejderha(g, c, a, t) { g.save(); g.translate(-30, -44); g.rotate(Math.sin(t * 6) * .2); feather(g, [[0, 0], [-14, -52], [-62, -46], [-50, -36], [-58, -24], [-40, -24], [-40, -10], [-22, -14]], a); g.strokeStyle = shade(a, -.4); g.lineWidth = 2.5; g.beginPath(); g.moveTo(0, 0); g.lineTo(-14, -52); g.lineTo(-62, -46); g.moveTo(-14, -52); g.lineTo(-40, -24); g.stroke(); g.restore(); }
};

/* ---------- Ön tamponlar ---------- */
const FRONT_DRAW = {
  yok() {},
  basit(g, c, a) { brick(g, 58, -30, 12, 12, '#b8c4d6'); },
  koc(g, c, a) { brick(g, 56, -34, 16, 18, '#8d99ad'); poly(g, [[72, -34], [90, -25], [72, -16]], '#ffd23f'); },
  kurek(g, c, a) { brick(g, 56, -30, 14, 8, '#8d99ad', false); poly(g, [[68, -40], [76, -36], [88, -4], [78, -4], [66, -26]], a); },
  dis(g, c, a) { brick(g, 56, -34, 18, 18, c); g.fillStyle = '#fff'; for (let y = -32; y < -18; y += 6) { g.beginPath(); g.moveTo(74, y); g.lineTo(83, y + 3); g.lineTo(74, y + 6); g.fill(); g.stroke(); } },
  biyik(g, c, a) { brick(g, 56, -30, 10, 12, a, false); g.strokeStyle = '#5a3a28'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(68, -28); g.quadraticCurveTo(78, -18, 86, -32); g.moveTo(68, -28); g.quadraticCurveTo(62, -16, 52, -26); g.stroke(); },
  miknatis(g, c, a) { g.lineCap = 'butt'; g.lineWidth = 9; g.strokeStyle = '#ff5d7a'; g.beginPath(); g.arc(68, -30, 10, -1.57, 1.57); g.stroke(); brick(g, 56, -44, 12, 9, '#e8e8f4', false); brick(g, 56, -24, 12, 9, '#e8e8f4', false); },
  matkap(g, c, a, t) { brick(g, 56, -36, 12, 22, a); poly(g, [[68, -38], [96, -25], [68, -12]], '#b8c4d6'); g.strokeStyle = INK; g.lineWidth = 2; for (let i = 0; i < 3; i++) { const x = 70 + ((i * 9 + t * 40) % 24); const h = (96 - x) * .46; g.beginPath(); g.moveTo(x, -25 - h); g.lineTo(x - 3, -25 + h); g.stroke(); } }
};

/* ---------- Arka tamponlar ---------- */
const REAR_DRAW = {
  yok() {},
  basit(g, c, a) { brick(g, -70, -30, 12, 12, '#b8c4d6'); },
  bayrak(g, c, a, t) { g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(-62, -28); g.lineTo(-68, -98); g.stroke(); const w = Math.sin(t * 10) * 4; poly(g, [[-68, -98], [-94, -92 + w], [-67, -82]], a); brick(g, -68, -30, 10, 10, a, false); },
  yay(g, c, a) { g.strokeStyle = '#8d99ad'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i < 7; i++) g.lineTo(-60 - i * 3, i % 2 ? -32 : -18); g.stroke(); brick(g, -84, -34, 8, 18, '#ff5d7a'); },
  stepne(g, c, a) { circle(g, -66, -36, 13, '#3b3652'); circle(g, -66, -36, 6, a); },
  balonlar(g, c, a, t) { [['#ff5d7a', -84, -90], ['#ffd23f', -70, -104], ['#45b7ff', -96, -74]].forEach(([col, x, y], i) => { const s = Math.sin(t * 3 + i * 2) * 3; g.strokeStyle = INK; g.lineWidth = 1; g.beginPath(); g.moveTo(-60, -34); g.lineTo(x + s, y + 11); g.stroke(); g.beginPath(); g.ellipse(x + s, y, 10, 12, 0, 0, 7); paint(g, col); }); },
  teneke(g, c, a, t) { [-76, -92].forEach((x, i) => { const y = -8 - Math.abs(Math.sin(t * 14 + i)) * 9; g.strokeStyle = INK; g.lineWidth = 1; g.beginPath(); g.moveTo(-60, -22); g.lineTo(x, y); g.stroke(); rrect(g, x - 6, y - 6, 12, 12, 2); paint(g, '#b8c4d6'); }); }
};

/* ---------- Egzozlar ---------- */
const EXHAUST_DRAW = {
  yok() {},
  tek(g) { brick(g, -70, -24, 16, 6, '#8d99ad', false); },
  cift(g) { brick(g, -72, -28, 18, 5, '#b8c4d6', false); brick(g, -72, -20, 18, 5, '#b8c4d6', false); },
  roket(g, c, a) { brick(g, -68, -34, 20, 15, '#f6f4ff', false); poly(g, [[-68, -36], [-78, -40], [-78, -13], [-68, -17]], '#ff5d7a'); },
  gokkusagi(g) { brick(g, -70, -28, 16, 10, '#9b6dff', false); ['#ff5d7a', '#ffd23f', '#45b7ff'].forEach((c, i) => { g.fillStyle = c; g.fillRect(-72, -28 + i * 3.4, 4, 3.4); }); },
  baca(g) { brick(g, -44, -66, 9, 22, '#8d99ad', false); brick(g, -47, -71, 15, 6, '#3b3652', false); },
  kopuk(g, c, a) { brick(g, -68, -30, 14, 12, a, false); circle(g, -73, -24, 7, '#8ed3ff'); }
};

/* ---------- Tepe süsleri (y = kabin üstü) ---------- */
const TOP_DRAW = {
  yok() {},
  pervane(g, t) { g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -15); g.stroke(); const w = Math.cos(t * 30) * 28; rrect(g, -Math.abs(w), -20, Math.abs(w) * 2 + 1, 6, 3); paint(g, '#ff5d7a'); circle(g, 0, -17, 4, '#ffd23f'); },
  siren(g, t) { const on = (t * 6 | 0) % 2; brick(g, -12, -9, 12, 9, on ? '#ff5d7a' : '#8a3040', false); brick(g, 0, -9, 12, 9, on ? '#2a4a80' : '#45b7ff', false); },
  sorf(g) { rrect(g, -36, -10, 72, 9, 5); paint(g, '#63e6c4'); g.fillStyle = '#ff5d7a'; g.fillRect(-12, -9, 8, 7); g.fillRect(2, -9, 8, 7); },
  ordek(g, t) { g.save(); g.rotate(Math.sin(t * 5) * .1); g.beginPath(); g.ellipse(-2, -9, 15, 9, 0, 0, 7); paint(g, '#ffe14d'); circle(g, 8, -21, 8, '#ffe14d'); poly(g, [[14, -22], [23, -19], [14, -16]], '#ff9933'); circle(g, 10, -23, 1.8, INK, 0); g.restore(); },
  kek(g) { poly(g, [[-13, -12], [13, -12], [9, 0], [-9, 0]], '#e9b26a'); circle(g, -7, -15, 8, '#ff8ad0'); circle(g, 7, -15, 8, '#ff8ad0'); circle(g, 0, -20, 9, '#ff8ad0'); circle(g, 0, -30, 4, '#d92d4f'); },
  tac(g) { poly(g, [[-16, 0], [-18, -20], [-8, -10], [0, -24], [8, -10], [18, -20], [16, 0]], '#f0b323'); circle(g, 0, -6, 3, '#ff5d7a'); },
  disko(g, t) { circle(g, 0, -13, 12, '#cfd8ea'); for (let i = 0; i < 6; i++) { g.fillStyle = `hsl(${(t * 200 + i * 60) % 360},90%,65%)`; const a = t * 2 + i; g.fillRect(Math.cos(a) * 8 - 2, -13 + Math.sin(a * 1.7) * 8 - 2, 4, 4); } },
  uydu(g, t) { g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -10); g.stroke(); g.save(); g.translate(0, -14); g.rotate(Math.sin(t * 2) * .6); g.beginPath(); g.ellipse(0, 0, 14, 7, -.4, 0, 7); paint(g, '#f6f4ff'); circle(g, 4, -7, 3, '#ff5d7a'); g.restore(); },
  bavul(g) { brick(g, -28, -14, 32, 14, '#9a6246'); brick(g, 4, -10, 22, 10, '#45b7ff'); brick(g, -20, -24, 20, 9, '#ff9933'); },
  kalp(g, t) { const y = -34 + Math.sin(t * 3) * 3; g.strokeStyle = INK; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, y + 10); g.stroke(); heartPath(g, 0, y, 13); paint(g, '#ff5d7a'); }
};

/* ---------- Çıkartmalar ---------- */
const STICKER_DRAW = {
  yok() {},
  alev(g) { poly(g, [[58, -38], [20, -40], [36, -34], [8, -31], [34, -29], [14, -22], [58, -22]], '#ff9933', 1.5); poly(g, [[58, -35], [34, -33], [46, -30], [30, -26], [58, -25]], '#ffd23f', 0); },
  yildiz(g) { starPath(g, 0, -31, 10); paint(g, '#ffd23f'); starPath(g, 24, -34, 6); paint(g, '#fff'); },
  kalp(g) { heartPath(g, 2, -32, 9); paint(g, '#ff5d7a'); },
  numara(g) { circle(g, 2, -31, 11, '#fff'); g.fillStyle = INK; g.font = '700 15px Fredoka,sans-serif'; g.textAlign = 'center'; g.fillText('7', 2, -25.5); },
  simsek(g) { poly(g, [[10, -44], [-8, -28], [2, -29], [-6, -16], [16, -34], [5, -33]], '#ffd23f'); },
  cicek(g) { for (let i = 0; i < 6; i++) circle(g, 2 + Math.cos(i) * 7, -31 + Math.sin(i) * 7, 4.5, '#fff', 1); circle(g, 2, -31, 4, '#ffd23f'); },
  benek(g) { [[-44, -30, 4], [-22, -36, 3], [4, -28, 5], [28, -37, 3.5], [44, -28, 3]].forEach(p => circle(g, p[0], p[1], p[2], '#ffffff', 0)); },
  dama(g) { for (let i = 0; i < 14; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#fff' : INK; g.fillRect(-42 + i * 6, -32 + j * 6, 6, 6); } }
};

/* ---------- Katalog ----------
   stat: hiz, zipla, saglam, turbo, suzul, miknatis, para */
function P(name, cost, stat = {}, desc = '', extra = {}) { return { name, cost, stat, desc, ...extra }; }
const PART = {
  body: {
    klasik: P('Klasik', 0, {}, 'Her işe koşar.'), yaris: P('Yarışçı', 250, { hiz: 2 }, 'Alçak ve hızlı.'),
    kamyonet: P('Kamyonet', 200, { saglam: 1, para: 1 }, 'Kasası dolu dolu.'), minibus: P('Minibüs', 300, { saglam: 2 }, 'Tombik ve dayanıklı.'),
    jip: P('Safari Jipi', 250, { zipla: 1, saglam: 1 }, 'Arazi canavarı.'), formula: P('Formula', 500, { hiz: 3, turbo: 1 }, 'Şimşek gibi.'),
    zirhli: P('Zırhlı', 600, { saglam: 3 }, 'Fazladan can!'), balik: P('Balık', 450, { suzul: 2, zipla: 1 }, 'Gluk gluk, havada yüzer.'),
    pasta: P('Pasta Arabası', 550, { para: 2, miknatis: 1 }, 'Tatlı kazanç.'), ejder: P('Ejder', 900, { turbo: 2, saglam: 1, hiz: 1 }, 'Kükreyen efsane.')
  },
  cabin: {
    klasik: P('Kabin', 0), acik: P('Üstü Açık', 60, { hiz: 1 }), kubbe: P('Cam Kubbe', 180, { suzul: 1 }),
    kamyon: P('Kamyon Kabini', 220, { saglam: 1 }), roll: P('Rol Kafesi', 250, { saglam: 1, turbo: 1 }),
    kale: P('Kale', 350, { saglam: 2 }), sera: P('Ağaç Ev', 420, { para: 2 })
  },
  wheels: {
    klasik: P('Klasik', 0, {}, '', { r: 17 }), yaris: P('Yarış', 150, { hiz: 2 }, '', { r: 16 }),
    canavar: P('Canavar', 450, { saglam: 2, zipla: 1 }, 'Küçük kutuları ezer!', { r: 24, crush: true }), donut: P('Donut', 200, { para: 1 }, '', { r: 18 }),
    yay: P('Zıpzıp', 350, { zipla: 3 }, '3. zıplama hakkı!', { r: 18, jump: 1 }), yildiz: P('Yıldız', 250, { turbo: 1, para: 1 }, '', { r: 18 }),
    peynir: P('Peynir', 180, { miknatis: 2 }, '', { r: 18 }), isik: P('Neon', 500, { turbo: 2, hiz: 1 }, '', { r: 19 })
  },
  wing: {
    yok: P('Yok', 0), duz: P('Spoiler', 80, { hiz: 1 }), gt: P('GT Kanat', 250, { hiz: 2, turbo: 1 }),
    yarasa: P('Yarasa', 300, { suzul: 2 }, 'Havada süzülür.'), melek: P('Melek', 450, { suzul: 3 }, 'Tüy gibi iner.'),
    ucak: P('Uçak', 500, { suzul: 2, hiz: 1 }), jet: P('Jet Motoru', 700, { turbo: 3, hiz: 1 }),
    kelebek: P('Kelebek', 400, { suzul: 2, miknatis: 1 }), ejderha: P('Ejderha', 800, { suzul: 3, zipla: 1 })
  },
  front: {
    yok: P('Yok', 0), basit: P('Tampon', 50, { saglam: 1 }), koc: P('Koçbaşı', 350, {}, 'Turbosuz duvar yıkar!', { ram: true }),
    kurek: P('Kepçe', 220, { para: 1 }, 'Kutuları süpürür.', { crush: true }), dis: P('Köpekbalığı', 300, { saglam: 1, hiz: 1 }, 'Kutuları ısırır.', { crush: true }),
    biyik: P('Bıyık', 150, { para: 1 }), miknatis: P('Mıknatıs', 400, { miknatis: 3 }, 'Paralar sana koşar.'),
    matkap: P('Matkap', 750, { turbo: 1 }, 'Her duvarı deler!', { ram: true, crush: true })
  },
  rear: {
    yok: P('Yok', 0), basit: P('Tampon', 50, { saglam: 1 }), bayrak: P('Bayrak', 90, { para: 1 }),
    yay: P('Yaylı', 250, { zipla: 2 }), stepne: P('Stepne', 200, { saglam: 1 }), balonlar: P('Balonlar', 300, { suzul: 2 }),
    teneke: P('Tenekeler', 120, { miknatis: 1 })
  },
  exhaust: {
    yok: P('Yok', 0), tek: P('Egzoz', 0, { turbo: 1 }), cift: P('Çift Egzoz', 180, { turbo: 2 }),
    roket: P('Roket', 600, { turbo: 3, hiz: 1 }), gokkusagi: P('Gökkuşağı', 350, { turbo: 1, para: 1 }, 'Rengârenk iz!'),
    baca: P('Lokomotif', 220, { saglam: 1, turbo: 1 }), kopuk: P('Baloncuk', 260, { turbo: 1, suzul: 1 })
  },
  top: {
    yok: P('Yok', 0), pervane: P('Pervane', 350, { suzul: 2 }, 'Yavaş düşersin.'), siren: P('Siren', 150, { hiz: 1 }),
    sorf: P('Sörf', 100, { zipla: 1 }), ordek: P('Ördek', 120, { para: 1 }, 'Vak!'), kek: P('Kek', 160, { para: 1 }),
    tac: P('Taç', 1000, { para: 3 }, 'Kral gibi kazan.'), disko: P('Disko Topu', 400, { turbo: 1, para: 1 }),
    uydu: P('Uydu Anteni', 280, { miknatis: 2 }), bavul: P('Bavullar', 130, { saglam: 1 }), kalp: P('Kalp Balon', 200, { saglam: 1 })
  },
  driver: {
    kedi: P('Mırmır', 0), kurbaga: P('Vrak', 0), ayi: P('Bal Ayı', 100, { saglam: 1 }), tavsan: P('Pamuk', 120, { zipla: 1 }),
    penguen: P('Buzik', 150, { suzul: 1 }), ordek: P('Vakvak', 150, { para: 1 }), panda: P('Bambu', 200, { saglam: 1 }),
    tilki: P('Kurnaz', 220, { hiz: 1 }), robot: P('Bip', 300, { turbo: 1 }), uzayli: P('Zorp', 500, { miknatis: 1, suzul: 1 })
  },
  sticker: {
    yok: P('Yok', 0), alev: P('Alev', 80), yildiz: P('Yıldız', 60), kalp: P('Kalp', 60), numara: P('Yedi', 40),
    simsek: P('Şimşek', 100), cicek: P('Çiçek', 70), benek: P('Benek', 50), dama: P('Dama', 90)
  }
};

const CATS = [
  ['body', 'Gövde'], ['cabin', 'Kabin'], ['wheels', 'Teker'], ['wing', 'Kanat'], ['front', 'Ön Tampon'],
  ['rear', 'Arka Tampon'], ['exhaust', 'Egzoz'], ['top', 'Tepe'], ['driver', 'Sürücü'], ['sticker', 'Çıkartma'],
  ['color', 'Ana Renk'], ['accent', '2. Renk']
];
const DEFAULT_CAR = { body: 'klasik', cabin: 'klasik', wheels: 'klasik', wing: 'duz', front: 'yok', rear: 'yok', exhaust: 'tek', top: 'yok', driver: 'kedi', sticker: 'yok', color: 0, accent: 1 };

function carStats(car) {
  const s = { hiz: 0, zipla: 0, saglam: 0, turbo: 0, suzul: 0, miknatis: 0, para: 0 };
  for (const [cat] of CATS) {
    if (!PART[cat]) continue;
    for (const [k, v] of Object.entries(PART[cat][car[cat]].stat)) s[k] += v;
  }
  return s;
}
const TOP_Y = { klasik: -90, acik: -76, kubbe: -80, kamyon: -96, kale: -80, roll: -82, sera: -96 };

/* hidden: hasarla kopmuş parça kategorileri */
function drawCar(g, car, o = {}) {
  const t = o.t || 0, spin = o.spin || 0, hidden = o.hidden || {};
  const c = COLORS[car.color][1], a = COLORS[car.accent][1];
  const r = PART.wheels[car.wheels].r, lift = r - 17;
  g.save();
  g.translate(0, -lift);
  g.save(); g.translate(0, o.bounce || 0);
  if (!hidden.wing) WING_DRAW[car.wing](g, c, a, t);
  if (!hidden.rear) REAR_DRAW[car.rear](g, c, a, t);
  if (!hidden.exhaust) EXHAUST_DRAW[car.exhaust](g, c, a, t);
  g.save(); g.translate(-3, -58); drawDriver(g, car.driver, t); g.restore();
  CABIN_DRAW[car.cabin](g, c, a, t);
  BODY_DRAW[car.body](g, c, a);
  STICKER_DRAW[car.sticker](g);
  circle(g, 58, -36, 4.5, '#fff7a8');
  if (!hidden.front) FRONT_DRAW[car.front](g, c, a, t);
  if (!hidden.top) { g.save(); g.translate(-6, TOP_Y[car.cabin]); TOP_DRAW[car.top](g, t); g.restore(); }
  g.restore();
  for (const x of [-40, 40]) drawWheel(g, car.wheels, x, -17, spin);
  g.restore();
}

/* Garaj kartları için tek parça önizlemesi */
function drawPartIcon(g, cat, id, car) {
  const c = COLORS[car.color][1], a = COLORS[car.accent][1];
  g.save();
  if (cat === 'body') { g.translate(46, 56); g.scale(.55, .55); BODY_DRAW[id](g, c, a); }
  else if (cat === 'cabin') { g.translate(46, 56); g.scale(.7, .7); g.translate(0, 8); g.save(); g.translate(-3, -58); drawDriver(g, car.driver, 1); g.restore(); CABIN_DRAW[id](g, c, a, 1); }
  else if (cat === 'wheels') { g.translate(43, 27); drawWheel(g, id, 0, 0, 0); }
  else if (cat === 'wing') { g.translate(88, 66); g.scale(.72, .72); WING_DRAW[id](g, c, a, 1); }
  else if (cat === 'front') { g.translate(-27, 46); g.scale(.95, .95); FRONT_DRAW[id](g, c, a, 1); }
  else if (cat === 'rear') { g.translate(92, 48); g.scale(.72, .72); if (id === 'balonlar') g.translate(0, 18); if (id === 'bayrak') g.translate(0, 14); REAR_DRAW[id](g, c, a, 1); }
  else if (cat === 'exhaust') { g.translate(100, id === 'baca' ? 68 : 50); EXHAUST_DRAW[id](g, c, a, 1); }
  else if (cat === 'top') { g.translate(43, 46); TOP_DRAW[id](g, 1); }
  else if (cat === 'driver') { g.translate(43, 32); drawDriver(g, id, 1); }
  else if (cat === 'sticker') { g.translate(40, 57); STICKER_DRAW[id](g); }
  if (id === 'yok') { g.restore(); g.fillStyle = '#b9b2cc'; g.font = '700 26px sans-serif'; g.textAlign = 'center'; g.fillText('∅', 43, 36); return; }
  g.restore();
}
