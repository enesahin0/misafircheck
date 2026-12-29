/* Parça kataloğu ve araba modeli. Parça: [id, x, y(plaka), z, dönüş, renk]
   Izgara 10 (x) × 16 (z); ön taraf -z. */
'use strict';
const GRID_W = 10, GRID_D = 16, GRID_H = 30;
const COLORS = ['#c81f37', '#e8641a', '#e9ac0c', '#5c9e31', '#14524a', '#0f9fc4', '#1d449e', '#4a2380',
  '#a82d74', '#e9e1d2', '#a9b0bd', '#565e6b', '#262936', '#0e0f15', '#6b4128', '#d6ae6c'];
const DARK = '#1b1c26', STEEL = '#c9d1dd', GOLD = '#d9a441', TAN = '#d9b08c';

const PIECES = {};
const CATS = [['tugla', 'Tuğla'], ['egim', 'Şekil'], ['cam', 'Cam'], ['teker', 'Teker'], ['aero', 'Kanat'], ['tampon', 'Tampon'], ['guc', 'Güç'], ['detay', 'Detay'], ['surucu', 'Sürücü']];
/* make(k): k.p plastik, k.m metal, k.g cam, k.l ışıklı; k.c seçilen renk; koordinat parçanın taban merkezi */
function def(id, cat, name, w, d, h, make, stat = {}, extra = {}) { PIECES[id] = { id, cat, name, w, d, h, make, stat, ...extra }; }

/* ---- tuğlalar ---- */
const plain = (w, d, h, studs = true) => k => k.p.brick(k.c, 0, 0, 0, w, h, d, studs);
for (const [w, d] of [[1, 1], [1, 2], [1, 4], [2, 2], [2, 4], [2, 6], [4, 4]]) def(`t${w}x${d}`, 'tugla', `Tuğla ${w}×${d}`, w, d, 3, plain(w, d, 3));
for (const [w, d] of [[2, 2], [2, 4], [4, 4], [4, 6], [6, 4], [6, 8]]) def(`p${w}x${d}`, 'tugla', `Plaka ${w}×${d}`, w, d, 1, plain(w, d, 1));
for (const [w, d] of [[1, 4], [2, 4], [6, 4]]) def(`k${w}x${d}`, 'tugla', `Pürüzsüz ${w}×${d}`, w, d, 1, plain(w, d, 1, false));

/* ---- şekiller ---- */
const slope = (w, d, h) => k => k.p.add(slopeGeo(w - .03, h * PH, d - .03), k.c, 0, 0, 0);
def('e1x2', 'egim', 'Eğim 1×2', 1, 2, 3, slope(1, 2, 3));
def('e2x2', 'egim', 'Eğim 2×2', 2, 2, 3, slope(2, 2, 3));
def('e4x2', 'egim', 'Eğim 4×2', 4, 2, 3, slope(4, 2, 3));
def('e2x4', 'egim', 'Uzun eğim', 2, 4, 3, slope(2, 4, 3));
def('e6x3', 'egim', 'Kaput 6×3', 6, 3, 3, slope(6, 3, 3));
def('e4x4', 'egim', 'Kama 4×4', 4, 4, 4, slope(4, 4, 4));
def('y1', 'egim', 'Silindir', 1, 1, 3, k => { k.p.add(cylGeo(.48, .48, 1.18), k.c, 0, .6, 0); k.p.add(studGeo(), k.c, 0, 1.18, 0); });
def('y2', 'egim', 'Fıçı 2×2', 2, 2, 3, k => { k.p.add(cylGeo(.97, .97, 1.18, 24), k.c, 0, .6, 0); k.p.add(studGeo(), k.c, 0, 1.18, 0); });
def('koni', 'egim', 'Koni', 1, 1, 3, k => k.p.add(cylGeo(.14, .48, 1.18), k.c, 0, .6, 0));
def('kubbe', 'egim', 'Kubbe 2×2', 2, 2, 3, k => k.p.add(sphGeo(.98, true), k.c, 0, 0, 0));
def('boru', 'egim', 'Yan boru', 1, 4, 2, k => k.m.add(cylGeo(.36, .36, 3.9), STEEL, 0, .4, 0, Math.PI / 2));

/* ---- cam ---- */
const screen = w => k => { k.g.add(boxGeo(w - .2, 1.75, .18), '#6fc4ef', 0, .82, 0, -.36); k.p.add(boxGeo(w - .05, .14, .2, .06), k.c, 0, 1.66, -.31); };
def('cam4', 'cam', 'Ön cam', 4, 1, 4, screen(4));
def('cam6', 'cam', 'Geniş cam', 6, 1, 4, screen(6));
def('pencere', 'cam', 'Yan pencere', 1, 4, 3, k => { k.g.add(boxGeo(.2, 1, 3.6), '#6fc4ef', 0, .6, 0); for (const y of [.06, 1.14]) k.p.add(boxGeo(.9, .12, 3.95, .05), k.c, 0, y, 0); });
def('fanus', 'cam', 'Fanus', 4, 4, 5, k => k.g.add(sphGeo(1.95, true), '#8fd0f0', 0, 0, 0));
def('tavan', 'cam', 'Cam tavan', 4, 4, 1, k => k.g.add(boxGeo(3.9, .35, 3.9, .15), '#3f7fa8', 0, .2, 0));

/* ---- tekerlekler (yarış için en az 4) ---- */
function wheelMake(style, r, width) {
  return k => {
    const s = k.side, rot = [0, 0, Math.PI / 2], cy = k.cy;
    k.p.add(cylGeo(r, r, width, 26), '#15161d', 0, cy, 0, ...rot);
    const tread = { canavar: 14, ralli: 22, std: 18, altin: 0 }[style] || 0;
    const fat = style === 'canavar';
    for (let i = 0; i < tread; i++) { const a = i / tread * Math.PI * 2; k.p.add(boxGeo(width + .08, fat ? .34 : .17, fat ? .4 : .2, .06), '#202129', 0, cy + Math.sin(a) * (r - .02), Math.cos(a) * (r - .02), -a); }
    const face = s * (width / 2 + .04);
    const rim = { std: STEEL, yaris: '#2b2d3a', ralli: '#e9e1d2', canavar: STEEL, altin: GOLD, neon: '#181922' }[style];
    k.m.add(cylGeo(r * .66, r * .66, .1, 24), rim, face, cy, 0, ...rot);
    const spoke = { std: '#7f8797', yaris: '#c81f37', ralli: '#9aa1ad', canavar: '#565e6b', altin: '#fff0b8', neon: '#4a5061' }[style];
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; k.m.add(boxGeo(.14, r * 1.15, .18, .05), spoke, face + s * .07, cy, 0, a); }
    k.m.add(cylGeo(r * .16, r * .16, .26, 14), style === 'altin' ? '#fff0b8' : '#c81f37', face + s * .08, cy, 0, ...rot);
    if (style === 'neon') for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; k.l.add(boxGeo(.08, .09, r * .2, .02), '#21e6ff', face + s * .06, cy + Math.sin(a) * r * .8, Math.cos(a) * r * .8, -a + Math.PI / 2); }
  };
}
/* dirt: toprak tutuşu (0–1) */
function wheelDef(id, name, style, r, width, stat, dirt) {
  const big = style === 'canavar';
  def(id, 'teker', name, 2, big ? 4 : 3, big ? 8 : 6, wheelMake(style, r, width), stat, { wheel: { r, cy: big ? 1.6 : 1.2, dirt } });
}
wheelDef('w_std', 'Sokak tekeri', 'std', 1.35, 1.4, {}, .45);
wheelDef('w_ralli', 'Ralli tekeri', 'ralli', 1.45, 1.5, { ivme: .2 }, .9);
wheelDef('w_yaris', 'Slick', 'yaris', 1.3, 1.9, { yol: .8, hiz: .4 }, .15);
wheelDef('w_canavar', 'Arazi devi', 'canavar', 1.95, 1.8, { ivme: .5, hiz: -.3 }, 1);
wheelDef('w_altin', 'Altın jant', 'altin', 1.45, 1.6, { hiz: .9, ivme: .4, yol: .3 }, .4);

/* ---- aero ---- */
def('spoiler', 'aero', 'Küçük spoiler', 6, 2, 3, k => { for (const x of [-2, 2]) k.p.brick(DARK, x, 0, 0, 1, 2, 1, false); k.p.brick(k.c, 0, .8, .1, 6, 1, 2, true); }, { yol: .8 });
def('gt', 'aero', 'GT kanat', 8, 2, 5, k => { for (const x of [-2, 2]) k.m.add(boxGeo(.25, 1.6, .5, .08), STEEL, x, .8, 0); k.p.brick(k.c, 0, 1.55, 0, 8, 1, 2, false); for (const x of [-4.05, 4.05]) k.p.add(boxGeo(.2, 1.2, 2.2, .08), DARK, x, 1.75, 0); }, { yol: 1.6 });
def('cift', 'aero', 'Çift kat kanat', 8, 3, 7, k => { for (const x of [-2.5, 2.5]) k.m.add(boxGeo(.25, 2.6, .6, .08), STEEL, x, 1.3, 0); k.p.brick(k.c, 0, 1.4, -.3, 8, 1, 2, false); k.p.brick(k.c, 0, 2.5, .3, 8, 1, 2, false); for (const x of [-4.05, 4.05]) k.p.add(boxGeo(.2, 2, 3, .08), DARK, x, 2.1, 0); }, { yol: 2.4, ivme: -.3 });
def('bicak', 'aero', 'Köpek yüzgeci', 1, 4, 6, k => k.p.add(slopeGeo(.35, 2.4, 3.9), k.c, 0, 0, 0, 0, Math.PI), { hiz: .5, yol: .4 });
def('yarasa', 'aero', 'Gece kanadı', 3, 4, 7, k => { const s = k.side; for (let i = 0; i < 3; i++) k.p.add(boxGeo(1.25, .22, 3.4 - i * .8, .08), k.c, s * (i - 1) * 1.05, .4 + i * .75, i * .45, 0, 0, s * .6); }, { yol: 1, nitro: .5 });
def('yuzgec', 'aero', 'Jet yüzgeci', 1, 5, 9, k => { k.p.add(slopeGeo(.5, 3.4, 4.8), k.c, 0, 0, 0); k.l.add(boxGeo(.54, .14, 1.2, .03), '#ff3b6b', 0, 2.9, 1.7); }, { hiz: 1.2 });
def('splitter', 'aero', 'Ön bıçak', 10, 2, 1, k => { k.p.brick(DARK, 0, 0, .2, 10, 1, 1, false); k.p.add(slopeGeo(10, .4, 1), k.c, 0, 0, -.5); }, { yol: .9 });

/* ---- tamponlar ---- */
def('tampon', 'tampon', 'Tampon', 8, 1, 2, plain(8, 1, 2));
def('izgara', 'tampon', 'Izgara', 4, 1, 3, k => { k.p.brick(DARK, 0, 0, 0, 4, 3, 1, false); for (let i = -3; i <= 3; i++) k.m.add(boxGeo(.16, .9, .12, .04), STEEL, i * .5, .6, -.52); });
def('koc', 'tampon', 'Koçbaşı', 8, 2, 4, k => { k.m.add(cylGeo(.4, .4, 7.8), '#6e7686', 0, .8, -.5, 0, 0, Math.PI / 2); for (let x = -3; x <= 3; x += 2) k.m.add(cylGeo(.02, .34, 1, 10), GOLD, x, .8, -1.1, -Math.PI / 2); k.p.brick(k.c, 0, 0, .5, 6, 3, 1, false); }, { ivme: .3 }, { ram: true });
def('kepce', 'tampon', 'Kepçe', 10, 2, 4, k => { k.m.add(boxGeo(10, 1.5, .25, .08), STEEL, 0, .8, -.5, .45); k.p.brick(k.c, 0, .3, .5, 4, 2, 1, false); }, { yol: .5 }, { ram: true });
def('cene', 'tampon', 'Köpekbalığı çene', 6, 2, 4, k => { k.p.brick(k.c, 0, 0, .2, 6, 3, 1, true); for (let x = -2.5; x <= 2.5; x += 1) { k.p.add(cylGeo(.02, .3, .7, 4), '#f4f1e8', x, .15, -.55, Math.PI); k.p.add(cylGeo(.02, .3, .6, 4), '#f4f1e8', x, 1.05, -.55); } }, { hiz: .4, ivme: .4 });
def('difuzor', 'tampon', 'Difüzör', 8, 2, 2, k => { k.p.brick(DARK, 0, 0, -.4, 8, 2, 1, false); for (let x = -3; x <= 3; x += 1.5) k.p.add(boxGeo(.14, .7, 1.4, .05), k.c, x, .35, .4); }, { yol: .7, hiz: .3 });

/* ---- güç ---- */
def('egzoz', 'guc', 'Egzoz', 1, 2, 2, k => { k.m.add(cylGeo(.34, .34, 1.9), STEEL, 0, .4, 0, Math.PI / 2); k.p.add(cylGeo(.22, .22, .08), '#08080c', 0, .4, .98, Math.PI / 2); }, { nitro: .5 }, { flame: .4 });
def('ikizegzoz', 'guc', 'İkiz egzoz', 4, 2, 2, k => { for (const x of [-1.2, 1.2]) { k.m.add(cylGeo(.42, .42, 2), STEEL, x, .45, 0, Math.PI / 2); k.l.add(cylGeo(.24, .24, .06), '#ff8a2a', x, .45, 1.02, Math.PI / 2); } }, { nitro: 1.1 }, { flame: .45 });
def('v8', 'guc', 'V8 motor', 3, 3, 5, k => { k.p.brick('#2b2d3a', 0, 0, 0, 3, 2, 3, false); for (const x of [-.75, .75]) for (const z of [-.9, 0, .9]) k.m.add(cylGeo(.32, .32, .8), STEEL, x, 1.1, z, 0, 0, -Math.sign(x) * .5); k.m.add(boxGeo(1, .7, 2, .25), k.c, 0, 1.45, 0); }, { hiz: 1.4, ivme: 1 });
def('turbo', 'guc', 'Hava emişi', 2, 2, 4, k => { k.p.add(slopeGeo(1.9, 1.3, 1.9), k.c, 0, 0, 0, 0, Math.PI); k.p.add(boxGeo(1.5, .7, .1, .03), '#08080c', 0, .8, -.93); }, { ivme: 1.2 });
def('turbin', 'guc', 'Türbin', 2, 4, 5, k => { k.m.add(cylGeo(.95, .75, 3.8, 22), STEEL, 0, 1, 0, Math.PI / 2); k.p.add(cylGeo(1, 1, .5, 22), k.c, 0, 1, -1.5, Math.PI / 2); k.l.add(cylGeo(.55, .55, .08), '#38d8ff', 0, 1, 1.93, Math.PI / 2); }, { hiz: 1.3, nitro: 1.2 }, { flame: 1 });
def('roket', 'guc', 'Roket', 2, 5, 5, k => { k.p.add(cylGeo(.85, .85, 3.6, 20), '#e9e1d2', 0, .95, -.1, Math.PI / 2); k.p.add(cylGeo(.02, .85, 1.1, 20), k.c, 0, .95, -2.45, -Math.PI / 2); k.m.add(cylGeo(.5, .75, .7), '#6e7686', 0, .95, 2, Math.PI / 2); for (const s of [-1, 1]) k.p.add(boxGeo(.14, 1.2, 1, .05), k.c, s * .9, .95, 1.2); }, { nitro: 2.2, hiz: .8, yol: -.4 }, { flame: .95 });

/* ---- detay ---- */
def('far', 'detay', 'Far', 1, 1, 2, k => { k.p.brick(k.c, 0, 0, 0, 1, 2, 1, false); k.l.add(boxGeo(.6, .42, .1, .05), '#fff1c2', 0, .42, -.52); });
def('stop', 'detay', 'Stop lambası', 1, 1, 2, k => { k.p.brick(k.c, 0, 0, 0, 1, 2, 1, false); k.l.add(boxGeo(.7, .36, .1, .05), '#ff1f45', 0, .42, .52); });
def('anten', 'detay', 'Anten', 1, 1, 12, k => { k.p.add(cylGeo(.25, .35, .4), DARK, 0, .2, 0); k.m.add(cylGeo(.05, .05, 4.4, 6), STEEL, 0, 2.4, 0); k.l.add(sphGeo(.2), k.c, 0, 4.6, 0); });
def('siren', 'detay', 'Tepe lambası', 4, 1, 2, k => { k.p.brick(DARK, 0, 0, 0, 4, 1, 1, false); k.l.add(boxGeo(1.7, .4, .8, .15), '#ff2a4d', -1, .6, 0); k.l.add(boxGeo(1.7, .4, .8, .15), '#2a8bff', 1, .6, 0); });
def('projektor', 'detay', 'Ralli farları', 4, 1, 3, k => { k.m.add(boxGeo(3.9, .2, .2, .06), STEEL, 0, .25, 0); for (const x of [-1.5, -.5, .5, 1.5]) { k.p.add(cylGeo(.42, .3, .5), DARK, x, .7, .05, Math.PI / 2); k.l.add(cylGeo(.34, .34, .06), '#fff6d0', x, .7, -.22, Math.PI / 2); } });
def('camurluk', 'detay', 'Çamurluk', 2, 4, 1, k => { k.p.brick(k.c, 0, 0, 0, 2, 1, 4, false); });
def('bayrak', 'detay', 'Flama', 1, 3, 10, k => { k.m.add(cylGeo(.08, .08, 4), STEEL, 0, 2, -1); k.p.add(boxGeo(.1, 1.3, 2.2, .03), k.c, 0, 3.3, .15); });
def('stepne', 'detay', 'Stepne', 4, 2, 7, k => { k.p.add(cylGeo(1.35, 1.35, 1, 24), '#15161d', 0, 1.35, 0, Math.PI / 2); k.m.add(cylGeo(.75, .75, 1.1, 20), k.c, 0, 1.35, 0, Math.PI / 2); });
def('yuk', 'detay', 'Valizler', 4, 3, 5, k => { k.p.add(boxGeo(2.4, 1, 2.8, .2), '#6b4128', -.6, .5, 0); k.p.add(boxGeo(1.4, .8, 1.8, .2), k.c, 1.1, .4, .2); k.p.add(boxGeo(1.8, .7, 2, .2), '#14524a', -.5, 1.35, .1); });

/* ---- sürücüler (kurgusal Mozaik sakinleri) ---- */
function body(k) { k.p.brick(k.c, 0, 0, 0, 2, 3, 1, false); k.p.add(boxGeo(.4, .4, 1.1, .15), k.c, -1, .8, -.45); k.p.add(boxGeo(.4, .4, 1.1, .15), k.c, 1, .8, -.45); }
const driver = (id, name, head, stat) => def(id, 'surucu', name, 2, 2, 9, k => { body(k); head(k); }, stat);
driver('s_kask', 'Acemi', k => { k.p.add(sphGeo(1), '#e9e1d2', 0, 2.2, 0); k.m.add(boxGeo(1.5, .55, .5, .2), '#10121c', 0, 2.3, -.78); k.p.add(boxGeo(.28, .12, 1.9, .05), k.c, 0, 3.17, 0); }, {});
driver('s_usta', 'Fötrlü', k => { k.p.add(boxGeo(1.4, 1.4, 1.3, .5), TAN, 0, 2, 0); k.p.add(cylGeo(1.15, 1.15, .14), '#23232e', 0, 2.75, 0); k.p.add(cylGeo(.68, .78, .8), '#23232e', 0, 3.15, 0); k.p.add(boxGeo(1, .28, .12, .08), '#0b0b10', 0, 2.1, -.66); k.p.add(boxGeo(.8, .2, .14, .08), '#4a3024', 0, 1.7, -.66); }, { yol: .5 });
driver('s_maske', 'Kaynakçı', k => { k.p.add(boxGeo(1.6, 1.7, 1.5, .4), '#3b3f4f', 0, 2.15, 0); k.l.add(boxGeo(1, .26, .08, .03), '#ff9a2a', 0, 2.35, -.77); k.m.add(cylGeo(.3, .3, .3), STEEL, 0, 1.65, -.8, Math.PI / 2); }, { ivme: .6 });
driver('s_punk', 'İbik', k => { k.p.add(boxGeo(1.4, 1.4, 1.3, .55), '#b87a56', 0, 2, 0); for (let i = 0; i < 5; i++) k.p.add(boxGeo(.22, .9 - Math.abs(i - 2) * .15, .26, .08), k.c, 0, 3, -.56 + i * .28); k.m.add(boxGeo(1.45, .3, .2, .08), '#10121c', 0, 2.15, -.65); }, { nitro: .6 });
driver('s_robot', 'Hurda zihin', k => { k.m.add(boxGeo(1.6, 1.3, 1.4, .2), STEEL, 0, 2, 0); k.l.add(boxGeo(.34, .2, .08, .03), '#38ffd0', -.35, 2.15, -.72); k.l.add(boxGeo(.34, .2, .08, .03), '#38ffd0', .35, 2.15, -.72); k.m.add(cylGeo(.05, .05, .8, 6), STEEL, .5, 3, 0); k.l.add(sphGeo(.15), '#ff3b6b', .5, 3.45, 0); }, { hiz: .5, ivme: .3 });
driver('s_golge', 'Gölge', k => { k.p.add(sphGeo(1.05), '#15161f', 0, 2.2, 0); k.l.add(boxGeo(1.4, .14, .08, .03), '#ff2a6d', 0, 2.3, -1.03); }, { hiz: .7, nitro: .4 });

/* ---------- Araba modeli ----------
   Şasi ve tekerlekler otomatik yerleşir; hazır modüller seçilir; ekstra tuğlalar hep en üste oturur. */
const LIFT = { w_std: 0, w_yaris: 0, w_altin: 0, w_ralli: 1, w_canavar: 3 };
const P_ = (id, x, y, z, c, r = 0) => [id, x, y, z, r, c];
/* her modül: (D: güverte yüksekliği, b: gövde rengi, t: ikinci renk) → parçalar */
const MODS = {
  front: {
    f_klasik: { name: 'Klasik burun', stat: {}, make: (D, b, t) => [P_('e6x3', 2, D, 1, b), P_('t2x6', 2, D, 4, b, 1), P_('izgara', 3, D, 0, t), P_('far', 2, D, 0, b), P_('far', 7, D, 0, b)] },
    f_spor: { name: 'Sivri burun', stat: { hiz: 1, yol: .5 }, make: (D, b, t) => [P_('e2x4', 3, D, 0, b), P_('e2x4', 5, D, 0, b), P_('e1x2', 2, D, 2, t), P_('e1x2', 7, D, 2, t), P_('t2x6', 2, D, 4, b, 1), P_('splitter', 0, D - 2, 0, 12), P_('far', 2, D, 1, b), P_('far', 7, D, 1, b)] },
    f_arazi: { name: 'Arazi burnu', stat: { ivme: .8 }, make: (D, b, t) => [P_('t2x6', 2, D, 2, b, 1), P_('t2x6', 2, D, 4, b, 1), P_('k1x4', 3, D + 3, 2, t), P_('k1x4', 6, D + 3, 2, t), P_('izgara', 3, D, 1, 12), P_('far', 2, D, 1, b), P_('far', 7, D, 1, b)] }
  },
  cabin: {
    c_coupe: { name: 'Kapalı kabin', stat: { hiz: .5 }, make: (D, b, t) => [...walls(D, b), P_('cam6', 2, D + 3, 6, t), P_('pencere', 2, D + 3, 7, b), P_('pencere', 7, D + 3, 7, b), P_('k6x4', 2, D + 6, 7, t), ['driver', 4, D - 2, 8, 0, t]] },
    c_acik: { name: 'Üstü açık', stat: { ivme: .5 }, make: (D, b, t) => [...walls(D, b), P_('cam6', 2, D + 3, 6, b), ['driver', 4, D, 8, 0, t], P_('t2x2', 2, D + 3, 10, t), P_('t2x2', 6, D + 3, 10, t)] },
    c_yuksek: { name: 'Yüksek kabin', stat: { yol: -.3, ivme: .3 }, make: (D, b, t) => [...walls(D, b), P_('cam6', 2, D + 3, 6, b), P_('pencere', 2, D + 3, 7, b), P_('pencere', 7, D + 3, 7, b), P_('k1x4', 2, D + 6, 7, b), P_('k1x4', 7, D + 6, 7, b), P_('k6x4', 2, D + 7, 7, t), ['driver', 4, D - 1, 8, 0, t]] }
  },
  rear: {
    r_klasik: { name: 'Klasik arka', stat: {}, make: (D, b, t) => [P_('t2x6', 2, D, 11, b, 1), P_('t2x6', 2, D, 13, b, 1), P_('k6x4', 2, D + 3, 11, b), ...tail(D, b)] },
    r_kasa: { name: 'Kasa', stat: { yol: .5 }, make: (D, b, t) => [P_('t1x4', 2, D, 11, b), P_('t1x4', 7, D, 11, b), P_('t2x6', 2, D, 13, b, 1), P_('k1x4', 2, D + 3, 11, t), P_('k1x4', 7, D + 3, 11, t), ...tail(D, b)] },
    r_fast: { name: 'Eğik arka', stat: { hiz: 1 }, make: (D, b, t) => [P_('e6x3', 2, D, 11, b, 2), P_('t2x6', 2, D, 13, b, 1), ...tail(D, b)] }
  },
  wing: {
    w_yok: { name: 'Kanatsız', stat: {}, make: () => [] },
    w_kucuk: { name: 'Küçük spoiler', stat: {}, make: (D, b, t) => [['drop', 'spoiler', 2, 13, t]] },
    w_gt: { name: 'GT kanat', stat: {}, make: (D, b, t) => [['drop', 'gt', 1, 13, t]] },
    w_cift: { name: 'Çift kanat', stat: {}, make: (D, b, t) => [['drop', 'cift', 1, 12, t]] }
  },
  bumper: {
    b_yok: { name: 'Tamponsuz', stat: { hiz: .3 }, make: () => [] },
    b_duz: { name: 'Tampon', stat: {}, make: (D, b) => [P_('tampon', 1, D - 2, 0, 12)] },
    b_koc: { name: 'Koçbaşı', stat: {}, make: (D, b) => [P_('koc', 1, D - 3, 0, 12)] },
    b_kepce: { name: 'Kepçe', stat: {}, make: (D, b) => [P_('kepce', 0, D - 3, 0, 12)] }
  }
};
function walls(D, c) { return [P_('t1x4', 2, D, 6, c), P_('t1x4', 7, D, 6, c), P_('t1x2', 2, D, 10, c), P_('t1x2', 7, D, 10, c)]; }
function tail(D, c) { return [P_('stop', 2, D, 15, c), P_('stop', 7, D, 15, c), P_('egzoz', 3, D - 3, 14, 10)]; }
const WHEELS = ['w_std', 'w_ralli', 'w_yaris', 'w_canavar', 'w_altin'];
const DRIVERS = Object.keys(PIECES).filter(k => PIECES[k].cat === 'surucu');
/* elle eklenebilen tuğlalar */
const BRICKS = ['t1x1', 't1x2', 't1x4', 't2x2', 't2x4', 'p2x4', 'p4x4', 'k2x4', 'e2x2', 'e4x2', 'e2x4', 'y1', 'y2', 'kubbe', 'koni', 'far', 'anten', 'siren', 'projektor', 'bayrak', 'stepne', 'yuk', 'v8', 'turbo', 'bicak', 'yuzgec', 'ikizegzoz', 'turbin'];

const newCar = o => ({ wheels: 'w_std', paint: 4, trim: 12, front: 'f_klasik', cabin: 'c_coupe', rear: 'r_klasik', wing: 'w_yok', bumper: 'b_duz', driver: 's_kask', extras: [], ...o });
const PRESETS = [
  newCar({ paint: 0, trim: 12 }),
  newCar({ paint: 4, trim: 9, wheels: 'w_ralli', front: 'f_arazi', rear: 'r_kasa', cabin: 'c_yuksek', extras: [['projektor', 3, 8, 0, 12]] }),
  newCar({ paint: 6, trim: 9, front: 'f_spor', cabin: 'c_acik', rear: 'r_fast', wing: 'w_kucuk' })
];
const clonePreset = i => JSON.parse(JSON.stringify(PRESETS[i]));

/* Arabayı parça listesine açar; extraStart: ekstra tuğlaların listede başladığı yer */
function expandCar(car) {
  const L = LIFT[car.wheels], D = 3 + L, out = [], top = new Array(GRID_W * GRID_D).fill(D);
  const raise = e => { const [w, d] = footprint(e), h = e[2] + PIECES[e[0]].h; for (let x = e[1]; x < e[1] + w; x++) for (let z = e[3]; z < e[3] + d; z++) { const i = z * GRID_W + x; if (h > top[i]) top[i] = h; } };
  const push = e => { out.push(e); raise(e); };
  const dropY = e => { const [w, d] = footprint(e); let y = D; for (let x = e[1]; x < e[1] + w; x++) for (let z = e[3]; z < e[3] + d; z++) y = Math.max(y, top[z * GRID_W + x]); return y; };
  out.push(P_('p6x8', 2, D - 1, 0, 12), P_('p6x8', 2, D - 1, 8, 12));
  for (const [x, z] of [[0, 2], [8, 2], [0, 11], [8, 11]]) push([car.wheels, x, 0, z, 0, 13]);
  const fender = 6 + L;
  for (const [x, z] of [[0, 2], [8, 2], [0, 11], [8, 11]]) push(['camurluk', x, fender, z, 0, car.paint]);
  for (const slot of ['front', 'cabin', 'rear', 'bumper', 'wing']) for (const e of MODS[slot][car[slot]].make(D, car.paint, car.trim)) {
    if (e[0] === 'driver') push([car.driver, e[1], e[2], e[3], 0, e[5]]);
    else if (e[0] === 'drop') { const q = [e[1], e[2], 0, e[3], 0, e[4]]; q[2] = dropY(q); push(q); }
    else push(e);
  }
  const extraStart = out.length;
  for (const [id, x, z, rot, color] of car.extras) { const e = [id, x, 0, z, rot, color]; e[2] = dropY(e); push(e); }
  return { list: out, extraStart, deck: D, top, dropY };
}

/* ---------- İstatistikler ---------- */
function carStats(car) {
  const s = { hiz: 4, ivme: 4, yol: 4 }, seen = {};
  const add = (stat, k = 1) => { for (const [key, v] of Object.entries(stat)) { const to = key === 'nitro' ? 'ivme' : key; s[to] += v * k * (key === 'nitro' ? .5 : 1); } };
  const { list } = expandCar(car);
  let weight = 0;
  for (const [id] of list) { const p = PIECES[id]; weight += p.w * p.d * p.h; }
  add(PIECES[car.wheels].stat, 2);
  for (const slot in MODS) add(MODS[slot][car[slot]].stat);
  if (car.wing !== 'w_yok') add(PIECES[{ w_kucuk: 'spoiler', w_gt: 'gt', w_cift: 'cift' }[car.wing]].stat);
  add(PIECES[car.driver].stat);
  for (const [id] of car.extras) { seen[id] = (seen[id] || 0) + 1; if (seen[id] <= 2) add(PIECES[id].stat); }
  const heavy = Math.max(-.6, (weight - 1100) / 800);
  s.ivme -= heavy;
  for (const k in s) s[k] = Math.max(1, Math.min(10, s[k]));
  return { ...s, weight, dirt: PIECES[car.wheels].wheel.dirt };
}

/* ---------- 3B model ---------- */
function pieceBuilders() { return { p: new Builder(), m: new Builder(), g: new Builder(), l: new Builder() }; }
function footprint(e) { const p = PIECES[e[0]]; return e[4] % 2 ? [p.d, p.w] : [p.w, p.d]; }
/* Bir parçayı ızgara koordinatında üreticilere ekler */
function buildPiece(k, e, ox = 0, oy = 0, oz = 0) {
  const [id, x, y, z, rot, color] = e, p = PIECES[id], [w, d] = footprint(e);
  const local = pieceBuilders();
  local.c = COLORS[color]; local.side = x + w / 2 < GRID_W / 2 ? -1 : 1; local.cy = p.wheel ? p.wheel.cy : 0;
  p.make(local);
  const m = new THREE.Matrix4().makeRotationY(p.wheel ? 0 : -rot * Math.PI / 2);
  m.setPosition(x + w / 2 - GRID_W / 2 + ox, y * PH + oy, z + d / 2 - GRID_D / 2 + oz);
  const nm = new THREE.Matrix3().getNormalMatrix(m), v = new THREE.Vector3();
  for (const key of ['p', 'm', 'g', 'l']) {
    const s = local[key], t = k[key];
    for (let i = 0; i < s.pos.length; i += 3) {
      v.set(s.pos[i], s.pos[i + 1], s.pos[i + 2]).applyMatrix4(m); t.pos.push(v.x, v.y, v.z);
      v.set(s.nor[i], s.nor[i + 1], s.nor[i + 2]).applyMatrix3(nm); t.nor.push(v.x, v.y, v.z);
    }
    for (let i = 0; i < s.col.length; i++) t.col.push(s.col[i]);
  }
}
function meshGroup(k, shadow = true) {
  const g = new THREE.Group();
  for (const [key, mat] of [['p', MAT.plastic], ['m', MAT.metal], ['g', MAT.glass], ['l', MAT.glow]])
    if (!k[key].empty) g.add(k[key].mesh(mat, shadow && key !== 'g' && key !== 'l'));
  return g;
}
const CAR_SCALE = .27;
function carLift(bp) {
  let min = Infinity;
  for (const [id, , y] of bp) { const p = PIECES[id]; min = Math.min(min, y * PH + (p.wheel ? p.wheel.cy - p.wheel.r : 0)); }
  return isFinite(min) ? -min : 0;
}
/* Yarış arabası: gövde tek parça, tekerlekler dönebilir */
function buildCar(car) {
  const bp = expandCar(car).list;
  const root = new THREE.Group(), inner = new THREE.Group(), bodyB = pieceBuilders(), wheels = [];
  for (const e of bp) {
    const p = PIECES[e[0]], [w, d] = footprint(e);
    const cx = e[1] + w / 2 - GRID_W / 2, cz = e[3] + d / 2 - GRID_D / 2;
    if (p.wheel) {
      const k = pieceBuilders(), oy = e[2] * PH + p.wheel.cy;
      buildPiece(k, e, -cx, -oy, -cz);
      const spin = meshGroup(k), pivot = new THREE.Group();
      pivot.position.set(cx, oy, cz); pivot.add(spin); inner.add(pivot);
      wheels.push({ pivot, spin, front: cz < 0, r: p.wheel.r });
    } else buildPiece(bodyB, e);
  }
  inner.add(meshGroup(bodyB));
  inner.position.y = carLift(bp);
  inner.rotation.y = Math.PI;              // model -z'ye bakar, dünyada ileri +z
  root.add(inner); root.scale.setScalar(CAR_SCALE);
  return { root, inner, wheels };
}
