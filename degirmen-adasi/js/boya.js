// Boya takımı: her malzemenin fırça rengi. Bu bir filtre değildir; ot, taş, kiremit, kumaş ayrı ayrı boyanır.
const BOYA = {
  otKoyu: [.24, .42, .25], otAcik: [.47, .61, .27], otKuru: [.62, .66, .31], kizil: [.47, .29, .165],
  yol1: [.55, .42, .29], yol2: [.68, .54, .37], cakil: [.72, .66, .56], tarla1: [.36, .25, .19], tarla2: [.46, .32, .23],
  kum1: [.63, .54, .39], kum2: [.76, .67, .48], kumTas: [.5, .52, .5], kaynak1: [.45, .47, .47], kaynak2: [.6, .6, .57], kaya1: [.45, .45, .46], kaya2: [.6, .58, .55],
  sap1: [.62, .56, .27], sap2: [.76, .62, .3], basak: [1, 1, 1], cicek: [.8, .7, .5],
  saz1: [.24, .42, .28], saz2: [.5, .62, .32], kamis: [.42, .26, .17], kamisSap: [.42, .5, .28],
  cali1: [.28, .45, .25], cali2: [.42, .58, .28], caliCicek: [.9, .72, .76], yaprak1: [.33, .5, .22], yaprak2: [.55, .66, .25], yaprakSari: [.78, .62, .24], yosun: [.36, .47, .25], kabuk: [1, 1, 1],
  su1: [.16, .56, .6], su2: [.05, .27, .42], suTon: [.62, .9, .92], kopuk: [.93, .98, 1], selale1: [.95, .99, 1], selale2: [.6, .85, .9], selale3: [.27, .6, .68],
  bulut: [1, .96, .93], golge: [.86, .92, 1.16], cizgi: [.42, .38, .5], kenar: [1.32, 1.27, 1.16],
  kar: [.95, .92, .86], kirac: [.90, .92, .92], buz: [.60, .78, .86], buz2: [.82, .92, .97], ekin: [.37, .56, .22], cicekli: [.98, .86, .90], camur: [.62, .55, .50], kapali: [.62, .65, .70],
  ayar1: [0, 0, .55], ayar2: [0, 0, 0]   // kızıl toprak lekesi, kuru çiçek, bulut koyuluğu | bulut miktarı
};
const B_ID = Object.fromEntries(Object.keys(BOYA).map((k, i) => [k, i])), boyaGL = k => { if (!(k in B_ID)) throw Error('boya yok: ' + k); return `uB[${B_ID[k]}]`; }, B_N = Object.keys(BOYA).length;

// mevsimle değişen ve eşyalara sürülen renkler hafif açılır, doygunluğu bir tık kısılır
const karis = c => { const g = c[0] * .3 + c[1] * .59 + c[2] * .11; return c.map(v => Math.max(0, (g + (v - g) * .9) * 1.05)); };
// otun kendi yeşili takımın üstüne sürülür: [r, g, b, oran]
const OT_RENK = { otKoyu: [.34, .43, .27, .7], otAcik: [.52, .57, .33, .7], otKuru: [.64, .64, .38, .7] };
const otla = (k, c, o) => { const u = OT_RENK[k]; return u ? c.map((v, i) => v + (u[i] - v) * u[3] * o) : c; };
const boya = {
  bel: new Map, uni: { uB: { value: Object.values(BOYA).map(v => new THREE.Vector3(...v)) } },
  hex(h) { if (typeof h !== 'number') return h; let y = this.bel.get(h); if (y === undefined) { const c = new THREE.Color().setHex(h, THREE.LinearSRGBColorSpace), v = karis([c.r, c.g, c.b]).map(x => Math.min(1, x)); y = c.setRGB(...v, THREE.LinearSRGBColorSpace).getHex(THREE.LinearSRGBColorSpace); this.bel.set(h, y); } return y; },
  sur(at, H, J) { const a = at.array, c = new THREE.Color; let son = -1; for (let i = 0; i < H.length; i++) { if (H[i] !== son) c.set(this.hex(son = H[i])); const e = J ? J[i] : 1; a[i * 4] = c.r * e; a[i * 4 + 1] = c.g * e; a[i * 4 + 2] = c.b * e; } at.needsUpdate = true; }
};
