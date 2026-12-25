// Boya seçici: iki takım da gerçek boyadır (boya.js)
const RENK = [
  { id: 'bozkir', ad: 'Bozkır', boya: 1, ui: ['#2f241a', '#e6d5b2', '#b98d54', '#1b140d'] },
  { id: 'asil', ad: 'Eski', boya: 0, ui: ['#4a2d26', '#f3dfb4', '#e2c48d', '#2b1c26'] }
];
const renk = { secili: 0, sec(i) { this.secili = i; boya.sec(tz.eski ? RENK[i].boya : tz.boya); const h = document.documentElement.style; ['--wood', '--pap', '--pap2', '--ink'].forEach((k, j) => h.setProperty(k, RENK[i].ui[j])); } };
