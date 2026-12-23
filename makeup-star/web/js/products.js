// Everything on the counter. kind: 0 skin, 1 cheek, 2 lid gradient, 3 liner, 4 lips, 5 free
export const WOMEN = {
  defne: { name: 'Defne', base: 1, brow: '#2a1c15' },
  amara: { name: 'Amara', hair: 'curly', base: 5, brow: '#120c0a' },
  mina: { name: 'Mina', soon: 1, base: 0, brow: '#1d1614' },
};
export const CATS = [
  { id: 'base', name: 'Fondöten', view: 'face', kind: 0, layer: 'base', tex: 'liquid', r: .050, flow: .16, hard: .1, tool: { len: .20, tip: .30, ang: 24 }, off: [0, 0],
    items: [['Porselen', '#f0d3bd'], ['Fildişi', '#e8c2a3'], ['Bej', '#d9ab86'], ['Bal', '#c08a62'], ['Karamel', '#9d6643'], ['Kestane', '#77482e'], ['Espresso', '#543221']] },
  { id: 'brow', name: 'Kaş', view: 'eyes', kind: 5, layer: 'aux', chan: [0, 0, 1, 0], tex: 'powder', r: .013, flow: .16, tool: { len: .46, tip: .07, ang: 34 },
    items: [['Kumral', '#75553a'], ['Kahve', '#4b3223'], ['Koyu kahve', '#2f1f17'], ['Siyah', '#15100e'], ['Kızıl', '#74371f']] },
  { id: 'eye', name: 'Far', view: 'eyes', kind: 2, layer: 'eye', tex: 'shimmer', r: .022, flow: .20, grain: .45, dust: 1, tool: { len: .50, tip: .08, ang: 34 },
    // lid, crease, outer corner, inner corner, [satin, shimmer, glitter]
    items: [['Çıplak ten', ['#c9a084', '#a27053', '#6d4431', '#f0d8c2'], [0, .35, .05]], ['Gül kurusu', ['#c27f80', '#94545b', '#5a2a34', '#f0cfc8'], [0, .3, .05]], ['Bakır', ['#c46f3e', '#8d4527', '#4b2116', '#f2c696'], [0, .8, .3]], ['Şampanya', ['#d8b98f', '#a47c55', '#5c3d29', '#fff0d6'], [0, 1, .55]], ['Dumanlı', ['#5c5759', '#3b3638', '#171416', '#bcb2b4'], [0, .3, .08]], ['Şarap', ['#8a3046', '#5c1f31', '#2a0d18', '#dfa4a8'], [0, .5, .15]], ['Zümrüt', ['#22856a', '#134f43', '#0a2823', '#c6e6b6'], [0, .8, .35]], ['Gece mavisi', ['#3256a8', '#202f69', '#0e1330', '#a9ccf5'], [0, .8, .4]], ['Leylak', ['#a68aca', '#6d5092', '#35244b', '#e9dbf8'], [0, .7, .35]], ['Şeftali', ['#ea9874', '#c66850', '#84382b', '#ffe0c2'], [0, .5, .15]]] },
  { id: 'liner', name: 'Eyeliner', view: 'eyes', kind: 5, layer: 'aux', chan: [0, 1, 0, 0], tex: 'cream', r: .020, flow: .75, hard: .7, sound: 5200, tool: { len: .48, tip: .04, ang: 40 },
    // base thickness, outer thickness, wing length, where it starts to grow
    items: [['İnce siyah', '#0c0a0a', [.0011, .0016, 0, .2]], ['Klasik siyah', '#0c0a0a', [.0014, .0030, .014, .25]], ['Kedi gözü', '#0c0a0a', [.0016, .0044, .026, .3]], ['Kahve', '#3a2116', [.0014, .0030, .014, .25]], ['Lacivert', '#16245a', [.0015, .0036, .020, .3]], ['Zümrüt', '#0d4a3a', [.0015, .0036, .020, .3]]] },
  { id: 'lash', name: 'Rimel', view: 'eyes', kind: 5, layer: 'aux', chan: [1, 0, 0, 0], tex: 'cream', r: .020, flow: .13, sound: 2600, tool: { len: .40, tip: .16, ang: 62 },
    items: [['Siyah', '#000000'], ['Kahve', '#3a1c10'], ['Bordo', '#5a0c20'], ['Lacivert', '#10246a']] },
  { id: 'cheek', name: 'Allık', view: 'face', kind: 1, layer: 'cheek', tex: 'powder', r: .060, flow: .034, grain: .22, dust: 2, sound: 1500, heavy: .4, press: .45, tool: { len: .50, tip: .20, ang: 32 },
    items: [['Pembe', '#e07284'], ['Şeftali', '#eb8a68'], ['Gül', '#c4566a'], ['Mercan', '#ec6a58'], ['Mürdüm', '#8f3452'], ['Bronz', '#a5653f'], ['Kontür', '#6e4634']] },
  { id: 'glow', name: 'Aydınlatıcı', view: 'face', kind: 1, layer: 'glow', tex: 'shimmer', r: .036, flow: .060, grain: .2, dust: 1, sound: 1700, heavy: .3, press: .35, sprite: 't_eye', tool: { len: .50, tip: .08, ang: 32 },
    items: [['Şampanya', '#ffe0ba'], ['İnci', '#fbeef0'], ['Pembe altın', '#ffc4b2'], ['Altın', '#f5c572'], ['Buz', '#d9e6fb']] },
  { id: 'lip', name: 'Ruj', view: 'lips', kind: 4, layer: 'lip', tex: 'cream', r: .017, flow: .30, hard: .35, sound: 700, pull: 1.6, heavy: .9, press: 1, tool: { len: .30, tip: .22, ang: 30 }, fins: true,
    items: [['Kırmızı', '#b3141f'], ['Vişne', '#7b0d21'], ['Gül', '#b64d5e'], ['Ten', '#b4735f'], ['Mercan', '#d84b39'], ['Fuşya', '#bd1a62'], ['Mürdüm', '#54152f'], ['Kahve', '#6f392b'], ['Pembe', '#dd8294']] },
  { id: 'clean', name: 'Temizle', view: 'face', kind: 5, erase: true, tex: 'liquid', r: .040, flow: .45, hard: .4, sound: 900, heavy: 1, press: .9, tool: { len: .115, tip: .5, ang: 0 }, sprite: 't_clean', items: [['Pamuk', '#ffffff']] },
];
// gloss, satin body, glitter, crispness of lip lines
export const FINS = [['mat', 'Mat', [.05, 0, 0, 1]], ['saten', 'Saten', [.55, 0, 0, .7]], ['parlak', 'Parlak', [1.25, 0, 0, .35]], ['simli', 'Simli', [.8, 0, 1, .5]]];
export const LIGHTS = [
  { id: 'studio', name: 'Stüdyo', k: 0, key: [1, 1, 1], amb: [.5, .5, .5], dir: [-.3, .4, .86], rim: [0, 0, 0], rimd: [1, .2, 0], back: [1, 1, 1], expo: 1.06, grade: [1, 1, 1] },
  { id: 'day', name: 'Gündüz', k: .85, key: [1.0, 1.0, 1.03], amb: [.44, .44, .46], dir: [-.85, .30, .55], rim: [.10, .12, .15], rimd: [1, .3, 0], back: [1.6, 1.62, 1.66], expo: 1.16, grade: [1, 1, 1.01] },
  { id: 'gold', name: 'Altın saat', k: .9, key: [1.42, 1.02, .66], amb: [.34, .28, .27], dir: [.86, .12, .55], rim: [.55, .30, .12], rimd: [1, .15, 0], back: [1.35, .92, .60], expo: 1.08, grade: [1.02, 1, .96] },
  { id: 'night', name: 'Gece', k: .92, key: [1.16, .94, .78], amb: [.13, .13, .17], dir: [-.62, .55, .55], rim: [.16, .22, .42], rimd: [1, .4, 0], back: [.16, .16, .22], expo: 1.08, grade: [1, .985, 1] },
];
