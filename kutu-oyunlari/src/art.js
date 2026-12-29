'use strict';
// Bütün çizimler burada, elle yazılmış SVG.
const art = (vb, markup, cls = '', attrs = {}) => svg(`<svg viewBox="${vb}" preserveAspectRatio="xMidYMid meet">${markup}</svg>`, 'art ' + cls, attrs);
const R = (x, y, w, h_, f, rx = 0, x_ = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h_}" rx="${rx}" fill="${f}" ${x_}/>`;
const C = (x, y, r, f, x_ = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${x_}/>`;
const P = (d, f, x_ = '') => `<path d="${d}" fill="${f}" ${x_}/>`;
const L = (d, c, w = 2, x_ = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x_}/>`;

function face_(skin, hair, shirt, extra = '') {
  return P('M6 48c2-12 9-15 18-15s16 3 18 15z', shirt) + C(24, 21, 13, skin) + P('M11 20c0-9 6-14 13-14s13 5 13 14c-4-1-7-4-8-8-4 5-11 8-18 8z', hair) +
    C(19, 22, 1.7, '#2b1b12') + C(29, 22, 1.7, '#2b1b12') + L('M19 28q5 3 10 0', '#8a3b2a', 1.6) + extra;
}
const AVATARS = [face_('#f2c29b', '#5a3418', '#e4572e'), face_('#e8b48c', '#1c1c22', '#2f7fd1', L('M14 22h9M25 22h9M23 22h2', '#22324a', 1.4) + C(19, 22, 4, 'none', 'stroke="#22324a" stroke-width="1.4"') + C(29, 22, 4, 'none', 'stroke="#22324a" stroke-width="1.4"')),
  face_('#c98d63', '#3a2a1a', '#2a9d5c', P('M17 27q7 4 14 0q-2 6-7 6t-7-6z', '#3a2a1a'))];
const avatar = i => art('0 0 48 48', C(24, 24, 23, '#fff6e0') + AVATARS[i], 'ava');

// İstanbul
const tulipIcon = L('M24 44V26M24 40q-10-2-12-12q10 0 12 10', '#2a7a3a', 3) + P('M13 12q5 6 6 0q5-9 5-9s0 0 5 9q1 6 6 0q3 20-11 20T13 12z', '#d6344a');
const ferry = P('M4 32h40l-6 10H10z', '#b23a2a') + R(10, 22, 28, 10, '#f7f3ea', 2) + R(18, 10, 7, 12, '#e8a020') + R(18, 10, 7, 4, '#222') + [13, 20, 27, 33].map(x => R(x, 25, 4, 4, '#3b6f9a')).join('') + L('M2 44q5 3 10 0t10 0t10 0t10 0', '#3a8ab3', 2.5);
const galata = P('M17 46V20h14v26z', '#c9b187') + P('M14 20h20v-5H14z', '#a98f65') + P('M16 15L24 2l8 13z', '#7c4a34') + [21, 26].map(x => R(x - 1, 24, 2.5, 5, '#4b3421', 1) + R(x - 1, 33, 2.5, 5, '#4b3421', 1)).join('');
const mosque = R(9, 26, 30, 18, '#d9d3c4') + P('M12 27q0-15 12-15t12 15z', '#8c9bab') + R(3, 8, 4, 36, '#e6e0d2') + P('M3 8l2-7 2 7z', '#5c6b7a') + R(41, 8, 4, 36, '#e6e0d2') + P('M41 8l2-7 2 7z', '#5c6b7a') + P('M20 44v-8q4-6 8 0v8z', '#5a4636');
const fountain = P('M6 34h36l-4 9H10z', '#c9bfa8') + R(21, 20, 6, 14, '#b4a98e') + P('M13 20h22l-3 5H16z', '#c9bfa8') + L('M24 18V6M24 8q-11 0-12 11M24 8q11 0 12 11', '#3a9ad0', 2.5);
const traffic = R(15, 3, 18, 36, '#2a2f36', 5) + C(24, 11, 5, '#e5403a') + C(24, 21, 5, '#e8b020') + C(24, 31, 5, '#35b060') + R(22, 39, 4, 8, '#555');
const hall = P('M4 18L24 5l20 13z', '#b9a77f') + [8, 17, 27, 36].map(x => R(x, 19, 4, 21, '#e8dfc6')).join('') + R(4, 40, 40, 5, '#b9a77f');
const paper = R(7, 8, 34, 33, '#f7f3ea', 3, 'stroke="#6b6254" stroke-width="2"') + R(11, 13, 26, 6, '#c0392b') + L('M11 25h12M11 30h12M11 35h26M28 25h9M28 30h9', '#6b6254', 2);
const shop = col => R(7, 20, 34, 24, '#f4ead2') + P('M4 20l5-12h30l5 12z', col) + [4, 14, 24, 34].map(x => P(`M${x} 20q5 8 10 0z`, col)).join('') + R(12, 29, 10, 15, '#6b4a2a') + R(27, 29, 10, 8, '#7fc4e0');
const HOUSES = ['#c96f4a', '#e0b15a', '#d96f8e', '#6fa8c9', '#c95b52', '#8c74b8'];
const rowHouse = g => R(3, 20, 13, 26, HOUSES[g]) + R(17, 12, 14, 34, '#f2e2c4') + R(32, 24, 13, 22, HOUSES[g]) + P('M2 20l7-8 8 8zM16 12l8-9 8 9zM31 24l7-8 8 8z', '#7c4a34') + [[6, 26], [20, 18], [25, 18], [20, 28], [25, 28], [35, 30]].map(([x, y]) => R(x, y, 4, 6, '#4b6b82', 1)).join('') + R(22, 38, 5, 8, '#6b4a2a');
const CITYART = { start: ferry, jam: traffic, sq: fountain, pier: galata, tax: hall, haber: paper };

// Doğa
const pine = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${R(-2, 8, 4, 7, '#6b4a2a')}${P('M0-16L9-2H4L12 9H-12L-4-2H-9z', '#2f6b35')}${P('M0-16L9-2H4L12 9H0z', '#265a2c')}</g>`;
const peak = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${P('M-22 12L-3-18L18 12z', '#8d8a86')}${P('M-3-18L18 12H0z', '#6f6c6a')}${P('M-3-18L4-8L-1-10L-4-6L-9-9z', '#fff')}</g>`;
const wheat = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${L('M0 14V-4', '#8a6a14', 2)}${[-10, -4, 2].map(d => `<ellipse cx="-4" cy="${d}" rx="3" ry="5" fill="#e9b824" transform="rotate(-35 -4 ${d})"/><ellipse cx="4" cy="${d}" rx="3" ry="5" fill="#f4c93a" transform="rotate(35 4 ${d})"/>`).join('')}</g>`;
const fishy = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="12" ry="7" fill="#e8f4fa"/>${P('M10 0l10-8v16z', '#e8f4fa')}${C(-6, -2, 1.8, '#1b3a4a')}</g>`;
const RESART = [R(3, 17, 34, 14, '#9a6232', 7) + C(34, 24, 7, '#d8a866') + C(34, 24, 3.5, 'none', 'stroke="#8a5a2a" stroke-width="1.5"') + R(9, 6, 26, 12, '#83512a', 6) + C(32, 12, 6, '#d8a866'),
  P('M4 33l6-17 12-8 14 9 2 16z', '#a7a39d') + P('M22 8l14 9 2 16-14-10z', '#837f7a'), wheat(20, 22, 1.3), fishy(17, 20, 1.2)];
const resIcon = i => art('0 0 40 40', RESART[i], 'ri');

// Mücevherler
const GEMCOL = [['#e0433a', '#ff9a8f', '#9c1f18'], ['#2f7ce0', '#94c4ff', '#174a94'], ['#25a75a', '#8ee6b0', '#11693a'], ['#e9ab10', '#ffe27a', '#a06f00']];
const gemArt = i => { const [m, l, d] = GEMCOL[i]; return [P('M10 6h20l8 10-18 20L2 16z', m), P('M10 6l4 10H2zM30 6l-4 10h12z', l), P('M14 16h12L20 36z', l, 'opacity=".55"'), P('M26 16h12L20 36z', d), P('M10 6h20l-4 10H14z', l, 'opacity=".8"'), L('M10 6h20l8 10-18 20L2 16z', d, 1.5)].join(''); };
const gem = i => art('0 0 40 40', gemArt(i), 'gemi');

// Çini motifleri
const petal = (a, f, d) => `<path d="${d}" fill="${f}" transform="rotate(${a} 30 30)"/>`;
const CINI = [
  R(0, 0, 60, 60, '#f3eee0') + [0, 90, 180, 270].map(a => petal(a, '#1d5fa8', 'M30 28q-14-8-9-19q5 6 9 1q4 5 9-1q5 11-9 19z')).join('') + C(30, 30, 5, '#c0392b') + [45, 135, 225, 315].map(a => petal(a, '#2a9d8f', 'M30 20q-4-9 0-15q4 6 0 15z')).join(''),
  R(0, 0, 60, 60, '#b8322a') + [0, 45, 90, 135].map(a => `<rect x="14" y="14" width="32" height="32" fill="none" stroke="#f6e7c8" stroke-width="2.5" transform="rotate(${a / 2} 30 30)"/>`).join('') + C(30, 30, 9, '#f6e7c8') + C(30, 30, 4, '#1d5fa8'),
  R(0, 0, 60, 60, '#17766b') + [0, 60, 120, 180, 240, 300].map(a => petal(a, '#f3eee0', 'M30 30q-9-12 0-23q9 11 0 23z')).join('') + C(30, 30, 7, '#e9ab10') + [0, 90, 180, 270].map(a => petal(a, '#0e4f48', 'M2 2h14q-10 4-14 14z')).join(''),
  R(0, 0, 60, 60, '#d99a14') + P('M36 10a21 21 0 1 0 12 34a17 17 0 1 1-12-34z', '#fdf3d0') + P('M41 22l2.6 6 6.4.6-4.8 4.3 1.4 6.3-5.600-3.300-5.600 3.300 1.4-6.300-4.8-4.3 6.4-.6z', '#1d5fa8')];
const ciniTile = (c, attrs, cls = '') => art('0 0 60 60', CINI[c] + R(1.5, 1.5, 57, 57, 'none', 6, 'stroke="#fff" stroke-opacity=".5" stroke-width="3"') + P('M3 3h40L3 36z', '#fff', 'opacity=".12"'), 'cini ' + cls, attrs);

// Hava durumu kartları
const WEA = ['#d8503a', '#2b74c9', '#2b9460', '#c98a10'];
const SUIT = [C(20, 20, 8, '#fff') + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M20 2v6" stroke="#fff" stroke-width="3.500" stroke-linecap="round" transform="rotate(${a} 20 20)"/>`).join(''),
  P('M20 3q14 18 14 24a14 12 0 0 1-28 0q0-6 14-24z', '#fff'), P('M5 34Q4 8 36 5q2 30-28 31z', '#fff') + L('M6 35L27 14', WEA[2], 2.5), P('M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z', '#fff')];
function weatherCard(k) {
  const wild = k.c === 4, col = wild ? '#3a2d5c' : WEA[k.c];
  let mid;
  if (k.v === 'wild') mid = ['#d8503a', '#e8a020', '#2b9460', '#2b74c9'].map((c, i) => L(`M${8 + i * 5} 58a${24 - i * 5} ${24 - i * 5} 0 0 1 ${48 - i * 10} 0`, c, 5)).join('');
  else if (k.v === 'skip') mid = P('M38 20L18 50h12l-6 24 24-34H35l9-20z', '#ffe27a', 'stroke="#7a5200" stroke-width="2"');
  else if (k.v === 'two') mid = P('M16 52a10 10 0 0 1 4-19a13 13 0 0 1 24-2a11 11 0 0 1 2 21z', '#fff') + `<text x="32" y="74" class="cn" style="font-size:22px">+2</text>`;
  else mid = `<g transform="translate(12 16)">${SUIT[k.c]}</g><text x="32" y="80" class="cn">${k.v}</text>`;
  const corner = k.v === 'skip' ? '⚡' : k.v === 'two' ? '+2' : k.v === 'wild' ? '★' : k.v;
  return art('0 0 64 92', R(0, 0, 64, 92, '#fffdf6', 8) + R(4, 4, 56, 84, col, 6) + L('M4 66q14-8 28 0t28 0', '#ffffff55', 2) + L('M4 76q14-8 28 0t28 0', '#ffffff33', 2) + mid + `<text x="11" y="17" class="cc">${corner}</text>`, 'wc');
}
const cardBack = art_ => art('0 0 64 92', R(0, 0, 64, 92, '#fffdf6', 8) + R(4, 4, 56, 84, '#27335c', 6) + [14, 30, 46, 62, 78].map(y => [14, 32, 50].map(x => P(`M${x} ${y - 6}q5 6 5 9a5 4 0 0 1-10 0q0-3 5-9z`, '#8fb8ff', 'opacity=".55"')).join('')).join(''), 'wc');

// Konak: şüpheliler, aletler, odalar
const CLUEART = [
  face_('#f0c4a0', '#b0481e', '#f4f1ea', P('M13 9q0-9 11-7q11-2 11 7z', '#fff')),
  face_('#b97a50', '#2a2018', '#5d7a32', P('M15 27q9 6 18 0q-1 10-9 10t-9-10z', '#4a3624') + P('M8 12h32l-6-3q-10-10-20 0z', '#c8a24a')),
  face_('#eebd99', '#c9c9cf', '#8a3b6a', C(24, 6, 6, '#c9c9cf') + C(19, 22, 4, 'none', 'stroke="#555" stroke-width="1.2"') + C(29, 22, 4, 'none', 'stroke="#555" stroke-width="1.2"')),
  face_('#d9a27a', '#171310', '#33558a', P('M9 12q6-12 22-9q10 2 7 8q-14-3-29 1z', '#a32d2d')),
  face_('#e3ad85', '#666a70', '#22242c', P('M20 34l4 4 4-4-4-1z', '#c0392b') + L('M17 27q4-3 7 0q3-3 7 0', '#555', 2)),
  C(14, 15, 9, 'none', 'stroke="#d9a520" stroke-width="5"') + L('M20 21l20 20M32 33l6-6M38 39l5-5', '#d9a520', 5),
  L('M12 40L32 14q8-9 8 1L22 40q-6 6-8-1l14-20', '#8a96a5', 3),
  R(8, 27, 24, 10, '#a0622a', 3, 'transform="rotate(-40 20 32)"') + P('M27 22L40 5l4 4-12 17z', '#b9c2cc'),
  L('M13 8v18a11 11 0 0 0 22 0V8', '#d0392f', 10) + R(8, 6, 10, 9, '#dfe5ea') + R(30, 6, 10, 9, '#dfe5ea'),
  R(4, 4, 40, 40, '#7a4a2a', 2) + [7, 20, 33].map(y => [7, 13, 18, 24, 30, 36].map((x, i) => R(x, y + (i % 3), 4, 11 - (i % 3), ['#c0392b', '#2f7fd1', '#e8b020', '#2a9d5c'][i % 4])).join('')).join(''),
  R(4, 30, 40, 14, '#8a9aa5', 2) + R(10, 18, 20, 14, '#c9452f', 3) + R(8, 15, 24, 4, '#a53522', 2) + L('M15 10q3-4 0-7M24 10q3-4 0-7', '#dfe5ea', 2) + C(37, 25, 6, '#e5e9ec'),
  P('M6 44V22L24 6l18 16v22z', '#cfe8ee', 'stroke="#5b8a94" stroke-width="2"') + L('M24 6v38M6 30h36', '#5b8a94', 1.5) + P('M14 44q-6-14 3-16q4 8 0 16zM32 44q-6-14 3-18q8 6 2 18z', '#2f8a45'),
  P('M5 12h26q14 4 12 20H5z', '#1b1b22') + R(5, 30, 34, 7, '#f7f3ea') + [9, 14, 21, 26, 33].map(x => R(x, 30, 2.5, 4, '#111')).join('') + R(8, 37, 3, 9, '#1b1b22') + R(34, 37, 3, 9, '#1b1b22')];
const clueArt = c => art('0 0 48 48', CLUEART[c], 'cl');

// Çarşı dükkânları: tente + vitrindeki eşya
const WARES = {
  'Çırak Tezgâhı': R(22, 30, 20, 6, '#8a5a2a') + R(29, 18, 6, 14, '#b9c2cc') + R(24, 14, 16, 8, '#5b6470', 2), 'Bakırcı': P('M22 24h18v10q-9 8-18 0z', '#c8763a') + L('M40 27q9 0 4 9', '#c8763a', 3) + P('M22 24L14 18l8 12z', '#c8763a'),
  'Halıcı': R(18, 16, 28, 22, '#a8322f', 2) + R(23, 20, 18, 14, '#e8b84a') + P('M32 21l7 6-7 6-7-6z', '#27458a'), 'Aktar': [[22, '#c9a13a'], [32, '#b5482a'], [42, '#5c7d34']].map(([x, c]) => P(`M${x - 6} 38q0-12 6-18q6 6 6 18z`, c)).join(''),
  'Usta Atölyesi': L('M22 36L42 18', '#8a5a2a', 4) + R(36, 12, 10, 12, '#5b6470', 2) + L('M42 36L24 18', '#b9c2cc', 4) + C(22, 16, 5, 'none', 'stroke="#b9c2cc" stroke-width="3"'), 'Kuyumcu': C(32, 30, 10, 'none', 'stroke="#e0a81a" stroke-width="4"') + P('M27 16h10l4 5-9 7-9-7z', '#7fd4ff'),
  'Saatçi': C(32, 27, 13, '#f7f3ea', 'stroke="#8a6a2a" stroke-width="3"') + L('M32 19v8l6 4', '#2b2014', 2), 'Lokumcu': [[22, 28, '#f48fb1'], [34, 28, '#aed581'], [28, 18, '#ffcc80']].map(([x, y, c]) => R(x, y, 10, 10, c, 3) + C(x + 3, y + 3, 1.2, '#fff')).join(''),
  'Büyük Han': P('M16 38V22q16-16 32 0v16z', '#d8c49a') + [20, 30, 40].map(x => P(`M${x} 38v-9q3-5 6 0v9z`, '#6b4a2a')).join(''), 'Bedesten': P('M18 38V26q4-14 14-14t14 14v12z', '#9fb0bd') + C(32, 9, 3, '#e0a81a') + P('M27 38v-8q5-7 10 0v8z', '#5a4636'),
  'Kervansaray': P('M14 38v-8q2-8 7-6q2-9 8-3q4 5 7-1q2-7 6-9l6 2-4 3q1 9-5 13v9h-3v-8H23v8z', '#c8944a'), 'Lonca': R(20, 12, 24, 28, '#f1e3bd', 2) + L('M25 20h14M25 26h14M25 32h8', '#7a5a2a', 2) + C(39, 35, 5, '#b23a2a')
};
const shopArt = (name, b) => { const col = ['#c0392b', '#2b6fbb', '#2f8a55', '#c58a10'][b]; return art('0 0 64 52', R(6, 10, 52, 40, '#efe0bd') + R(12, 14, 40, 28, '#3b2a1c', 2) + WARES[name] + P('M3 12l5-10h48l5 10z', col) + [3, 17.5, 32, 46.500].map((x, i) => P(`M${x} 12q7 9 14.500 0z`, i % 2 ? '#fff4dc' : col)).join('') + R(4, 42, 56, 7, '#8a5a2a', 2), 'shopart'); };

// Kutu kapakları
function cover(id) {
  const sky = (a, b) => `<linearGradient id="g_${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>` + R(0, 0, 160, 100, `url(#g_${id})`);
  const at = (x, y, s, m) => `<g transform="translate(${x} ${y}) scale(${s})">${m}</g>`;
  const M = {
    semt: sky('#ffb36b', '#ffe3b0') + at(8, 30, 1.3, galata) + at(60, 36, 1.2, mosque) + at(108, 42, 1, rowHouse(2)) + R(0, 82, 160, 18, '#3a8ab3') + at(78, 56, .9, ferry),
    ray: sky('#8fd0e8', '#e9f5d8') + peak(40, 66, 2) + peak(118, 70, 1.6) + R(0, 82, 160, 18, '#7aa24a') + R(30, 52, 46, 24, '#b8322a', 6) + R(66, 38, 26, 38, '#8c241e', 4) + R(72, 44, 14, 12, '#bfe4f5') + R(38, 38, 12, 16, '#222') + C(44, 78, 8, '#222') + C(62, 78, 8, '#222') + C(82, 78, 8, '#222') + C(44, 28, 8, '#fff') + C(56, 18, 11, '#fff', 'opacity=".85"') + L('M0 87h160', '#4a3a2a', 3),
    koloni: sky('#7fd3ee', '#cdeefa') + R(0, 70, 160, 30, '#2f86b0') + P('M16 76q20-44 64-36t66 36z', '#77ad4a') + pine(44, 56, 1.2) + pine(60, 50, .9) + peak(112, 56, 1) + wheat(90, 62, 1) + fishy(30, 88, .8),
    sefer: sky('#3b4a7a', '#e88a5a') + R(0, 68, 160, 32, '#2a5a80') + P('M20 72q30-30 70-22t55 22z', '#8a6a3a') + at(34, 24, 1, P('M4 29c0-6 4-8 5-13h6c1 5 5 7 5 13z', '#e4572e') + C(12, 10, 7, '#e4572e')) + at(98, 26, 1, P('M4 29c0-6 4-8 5-13h6c1 5 5 7 5 13z', '#2f7fd1') + C(12, 10, 7, '#2f7fd1')) + L('M68 20l26 34M94 20L68 54', '#f0f0f0', 4),
    carsi: sky('#5a2a5a', '#c8643a') + at(14, 26, 1.1, gemArt(0)) + at(60, 14, 1.6, gemArt(1)) + at(112, 30, 1, gemArt(2)) + at(46, 58, .9, gemArt(3)) + P('M0 0h160v10q-10 12-20 0q-10 12-20 0q-10 12-20 0q-10 12-20 0q-10 12-20 0q-10 12-20 0q-10 12-20 0q-10 12-20 0z', '#e8b84a'),
    cini: R(0, 0, 160, 100, '#12325c') + [0, 1, 2].map(i => at(8 + i * 50, 4, .75, CINI[i])).join('') + [3, 0, 1].map((c, i) => at(8 + i * 50, 54, .75, CINI[c])).join(''),
    renk: sky('#4a5a8a', '#9ab0d8') + [0, 1, 2, 3].map(i => `<g transform="rotate(${-27 + i * 18} 80 120)">${R(62, 20, 36, 54, '#fff', 6)}${R(65, 23, 30, 48, WEA[i], 4)}${at(70, 36, .5, SUIT[i])}</g>`).join(''),
    konak: sky('#141a33', '#3b3560') + C(128, 24, 13, '#fdf3c0') + P('M30 92V48l24-20 24 20 10-12 24 20v36z', '#0c0c16') + [40, 58, 92, 100].map((x, i) => R(x, 58 + (i % 2) * 10, 8, 10, i === 2 ? '#111' : '#f5c84a')).join('') + C(30, 30, 14, 'none', 'stroke="#d9a520" stroke-width="5"') + L('M40 40l16 16', '#d9a520', 6)
  };
  return art('0 0 160 100', M[id], 'cover');
}
