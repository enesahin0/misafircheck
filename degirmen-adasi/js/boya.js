// Boya takımları: her malzemenin fırça rengi. İlk sütun eski takım, ikincisi Bozkır (kızıl toprak, kuru ot, zeytin karası yaprak, kurşuni gök).
// Bu bir filtre değildir; ot, taş, kiremit, kumaş ayrı ayrı boyanır.
const BOYA = {
  otKoyu: [[.24, .42, .25], [0.305, 0.245, 0.165]], otAcik: [[.47, .61, .27], [0.55, 0.44, 0.285]], otKuru: [[.62, .66, .31], [0.67, 0.56, 0.375]], kizil: [[.47, .29, .165], [0.45, 0.3, 0.195]],
  yol1: [[.55, .42, .29], [0.505, 0.404, 0.307]], yol2: [[.68, .54, .37], [0.682, 0.569, 0.451]], cakil: [[.72, .66, .56], [0.728, 0.652, 0.551]], tarla1: [[.36, .25, .19], [0.258, 0.174, 0.119]], tarla2: [[.46, .32, .23], [0.354, 0.245, 0.169]],
  kum1: [[.63, .54, .39], [0.446, 0.353, 0.261]], kum2: [[.76, .67, .48], [0.584, 0.479, 0.361]], kumTas: [[.5, .52, .5], [0.415, 0.381, 0.339]], kaynak1: [[.45, .47, .47], [0.365, 0.331, 0.289]], kaynak2: [[.6, .6, .57], [0.541, 0.487, 0.424]], kaya1: [[.45, .45, .46], [0.392, 0.342, 0.287]], kaya2: [[.6, .58, .55], [0.558, 0.483, 0.403]],
  sap1: [[.62, .56, .27], [0.464, 0.363, 0.22]], sap2: [[.76, .62, .3], [0.599, 0.473, 0.289]], basak: [[1, 1, 1], [0.84, 0.88, 1.12]], cicek: [[.8, .7, .5], [0.722, 0.613, 0.445]],
  saz1: [[.24, .42, .28], [0.262, 0.216, 0.132]], saz2: [[.5, .62, .32], [0.591, 0.478, 0.314]], kamis: [[.42, .26, .17], [0.238, 0.154, 0.103]], kamisSap: [[.42, .5, .28], [0.446, 0.357, 0.227]],
  cali1: [[.28, .45, .25], [0.219, 0.185, 0.101]], cali2: [[.42, .58, .28], [0.399, 0.336, 0.189]], caliCicek: [[.9, .72, .76], [0.558, 0.424, 0.248]], yaprak1: [[.33, .5, .22], [0.197, 0.193, 0.088]], yaprak2: [[.55, .66, .25], [0.421, 0.383, 0.177]], yaprakSari: [[.78, .62, .24], [0.68, 0.52, 0.23]], yosun: [[.36, .47, .25], [0.323, 0.285, 0.171]], kabuk: [[1, 1, 1], [1, 1.1, 1.08]],
  su1: [[.16, .56, .6], [0.341, 0.349, 0.32]], su2: [[.05, .27, .42], [0.122, 0.134, 0.13]], suTon: [[.62, .9, .92], [0.799, 0.799, 0.731]], kopuk: [[.93, .98, 1], [0.874, 0.841, 0.773]], selale1: [[.95, .99, 1], [0.894, 0.861, 0.793]], selale2: [[.6, .85, .9], [0.617, 0.6, 0.55]], selale3: [[.27, .6, .68], [0.36, 0.364, 0.335]],
  bulut: [[1, .96, .93], [.40, .385, .365]], golge: [[.86, .92, 1.16], [.95, .92, .88]], cizgi: [[.42, .38, .5], [.40, .34, .29]], kenar: [[1.32, 1.27, 1.16], [1.28, 1.2, 1.06]],
  kar: [[.95, .92, .86], [.79, .81, .84]], kirac: [[.90, .92, .92], [.71, .80, .90]], buz: [[.60, .78, .86], [.45, .56, .63]], buz2: [[.82, .92, .97], [.70, .78, .82]], ekin: [[.37, .56, .22], [.36, .43, .18]], cicekli: [[.98, .86, .90], [.93, .80, .79]], camur: [[.62, .55, .50], [.66, .60, .54]], kapali: [[.62, .65, .70], [.47, .465, .455]],
  ayar1: [[0, 0, .55], [.62, .72, .92]], ayar2: [[0, 0, 0], [.09, 0, 0]]   // kızıl toprak lekesi, kuru çiçek, bulut koyuluğu | bulut miktarı
};
const B_ID = Object.fromEntries(Object.keys(BOYA).map((k, i) => [k, i])), boyaGL = k => { if (!(k in B_ID)) throw Error('boya yok: ' + k); return `uB[${B_ID[k]}]`; }, B_N = Object.keys(BOYA).length;

// Ev, eşya, kıyafet ve hayvanların boyası: eski renk -> Bozkır rengi
const BOZKIR = {
  // ev
  0xe9d6b0: 0xbda382, 0x5b3b2b: 0x392a1f, 0x7a5138: 0x56412e, 0x9a6d45: 0x7b6046, 0xb98a58: 0x9a7d5d, 0x958d86: 0x8d8173, 0x7c7678: 0x6d6459, 0xaaa095: 0xa69784, 0x86837f: 0x7b7165, 0xa9472f: 0x7b4c35, 0xbf5f38: 0x8c6246, 0x8c3a30: 0x643e2d, 0x6b3a2c: 0x462d21, 0x6f8243: 0x5c5038, 0x3d3d48: 0x2f2d2b,
  0xe8e0cf: 0xcdc3af, 0xdcb45a: 0xb7955c, 0xb29468: 0x927b5d, 0x4f7f78: 0x57655f, 0x3d6661: 0x414c47, 0x86593b: 0x624a35, 0xa65a3c: 0x7d5237, 0xd9b27c: 0xbb9b72, 0xd8b07a: 0xba9a70, 0xe0ba85: 0xc3a479, 0x74503a: 0x523c2b, 0x6e4a33: 0x4c3828, 0x73503a: 0x513b2a, 0x1f3d4d: 0x1d2424,
  // toprak kesiti
  0x55703c: 0x715637, 0x7a5a3e: 0x6e462d, 0x6a4b38: 0x583b27, 0x71655c: 0x5d4e3f, 0x625a58: 0x4e4338, 0x565057: 0x423931, 0x4a4650: 0x37302b, 0x8d857a: 0x877864, 0x776f69: 0x6b5d4f, 0x9a8f7d: 0x9a886f, 0x5d4632: 0x433121, 0x7f8583: 0x797065, 0x6d7575: 0x665d52, 0x959a92: 0x928673,
  // bahçe
  0x7fae57: 0x767446, 0x9ac46a: 0x7d7646, 0xc3dc8f: 0x978d5c, 0x5f9440: 0x656138, 0xe07b36: 0xad6538, 0xe08a35: 0xb47239, 0xe58a34: 0xb9773b, 0xd9742b: 0xa36232, 0x5b7a38: 0x585431, 0x5e8a45: 0x5e5d37, 0x5f9b52: 0x5d5f3e, 0x558e4c: 0x515435, 0xf3a9c0: 0xccb59f, 0x7c5a7e: 0x4b4a53, 0x8a6239: 0x694f34, 0xd23c34: 0x91382b, 0xe2b33a: 0xb89045,
  // kıyafetler: lacivert, kösele, hardal, pas; toprağın üstünde kara siluet gibi okunur
  0xefe4cb: 0xc7bba4, 0x5b7fa0: 0x353c47, 0x7a4a34: 0x473124, 0x6d5a50: 0x4b4139, 0xe0bb62: 0xb2955b, 0xe8c66f: 0xc1a469, 0xb14a3a: 0x633327,
  0x4f7d86: 0x3c4547, 0xc2503f: 0x853e2d, 0xe7c67a: 0xac9060, 0xf4ead4: 0xc6b99f, 0x37607c: 0x2b333e, 0xd9a848: 0xa1793d, 0x7a4e36: 0x4a3526, 0x4b5870: 0x383b41, 0xe5dcc2: 0xb7ab91, 0x5d7a45: 0x4b4b33, 0xb8443a: 0x73382a, 0x5f6f52: 0x494839, 0x3e2b26: 0x281e18, 0xe0a63c: 0xb48541, 0xd1503f: 0x90402d, 0xfbf1da: 0xd1c5ab, 0xf0e4cc: 0xc4b79d, 0xb0483c: 0x6c3525,
  // ten: güneş yanığı, ama canlı
  0xe9b48c: 0xd09a70, 0xf0be98: 0xd9a67c, 0xdca07a: 0xc28a60, 0xe2a47c: 0xc88e64, 0xf4c49e: 0xe0ae84, 0xe58f7c: 0xb8705a, 0xa8492a: 0x6e3a20, 0xb24e2c: 0x78401f,
  // flama, çamaşır, kayık
  0xd2503f: 0x8b4432, 0xf0c558: 0xb28e50, 0x4f8f8a: 0x515e5a, 0xf2e6c8: 0xc7ba9e, 0xa85a7a: 0x674c47, 0xc65a48: 0x834937, 0x5f97a0: 0x5b6769, 0x9a5b3e: 0x694b36, 0xa96846: 0x78563e, 0x70432f: 0x483224, 0xd9463e: 0x904130
};
const boya = {
  takim: 0, hedef: 0, kay: [], bel: new Map, uni: { uB: { value: Object.values(BOYA).map(v => new THREE.Vector3(...v[0])) } },
  // listede olmayan renk: yeşili zeytine çek, doygunluğu kıs, toprağa yaklaştır
  hex(h) {
    if (!this.takim || typeof h !== 'number') return h; if (h in BOZKIR) return BOZKIR[h]; let y = this.bel.get(h); if (y !== undefined) return y;
    const c = new THREE.Color(h), k = {}; c.getHSL(k); if (k.h > .16 && k.h < .5) k.h = .13 + (k.h - .16) * .12; c.setHSL(k.h, k.s * .68, k.l * .9); c.r *= 1; c.g *= .96; c.b *= .88; y = c.getHex(); this.bel.set(h, y); return y;
  },
  yaz(o) { const a = o.a.array, c = new THREE.Color; let son = -1; for (let i = 0; i < o.H.length; i++) { if (o.H[i] !== son) c.set(this.hex(son = o.H[i])); const e = o.J ? o.J[i] : 1; a[i * 4] = c.r * e; a[i * 4 + 1] = c.g * e; a[i * 4 + 2] = c.b * e; } o.a.needsUpdate = true; },
  // köşe rengini hangi boyadan aldığını hatırlat; takım değişince yeniden boyanır
  kaydet(a, H, J) { const o = { a, H: Uint32Array.from(H), J: J && Float32Array.from(J) }; this.kay.push(o); if (this.takim || !tz.eski) this.yaz(o); },
  sec(t) { if (t === this.takim) return; this.takim = t; Object.values(BOYA).forEach((v, i) => this.uni.uB.value[i].set(...v[t])); for (const o of this.kay) this.yaz(o); }
};
