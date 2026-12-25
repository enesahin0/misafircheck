// node araclar/siradaki.js [kaç]  : sıradaki dalgayı hazırlar. Önce İngilizce, o bitince diller sırayla. Durum yalnız diskten okunur, yarıda kesilen iş kaybolmaz.
const { DIL, biten, fs, yol, json, yaz, TUR, ciktiYolu, paketler } = require('./ortak.js'), { hepsi } = require('./denetle.js');
if (!fs.existsSync(yol('plan', 'ozet.json'))) { console.log('Önce: node araclar/planla.js'); process.exit(1); }
const n = Math.max(1, +process.argv[2] || 60), dil = Object.keys(DIL).find(d => !biten(d));
if (!dil) { console.log(JSON.stringify({ dil: '-', dalga: 0, yeni: 0, duzelt: 0, kalanPaket: 0, dilBitti: false, bitti: true })); process.exit(0); }
const log = console.log; console.log = () => {}; const d = hepsi(dil); console.log = log;
const tur = json(yol('cikti', dil, 'deneme.json'), {}), duz = {}, P = paketler();
for (const [p, L] of Object.entries(d.hatali)) for (const id in L) (duz[p] ??= {})[id] = L[id];
const pk = id => { const t = id.slice(0, 2); return `${t}-${String(Math.ceil(+id.slice(3) / TUR[t][3])).padStart(4, '0')}`; };
for (const [id, S] of Object.entries(d.tekrar)) if ((tur[id] || 0) < 3) ((duz[pk(id)] ??= {})[id] ??= []).push(...S);
const kalan = P.filter(p => !fs.existsSync(ciktiYolu(p, dil))), yer = p => { const t = p.slice(0, 2); return (TUR[t][0] === 'inn' ? 0 : 10) + (+p.slice(3) - 1) / Math.ceil(TUR[t][2] / TUR[t][3]); };
const ilk = kalan.length === P.length, DENE = ['HD-0001', 'HD-0002', 'HD-0003', 'HG-0001', 'HO-0001', 'HB-0001', 'AD-0001', 'AG-0001', 'AO-0001'], yeni = ilk ? DENE : kalan.sort((a, b) => yer(a) - yer(b));
const D = Object.entries(duz).slice(0, n), Y = yeni.slice(0, Math.max(0, n - D.length)), is = [...Y.map(p => ({ dil, p, mod: 'write' })), ...D.map(([p, idler]) => ({ dil, p, mod: 'fix', idler }))];
for (const [, I] of D) for (const id in I) tur[id] = (tur[id] || 0) + 1; yaz(yol('cikti', dil, 'deneme.json'), tur);
const dy = yol('cikti', 'dalga'), no = Math.max(0, ...(fs.existsSync(dy) ? fs.readdirSync(dy) : []).map(x => parseInt(x) || 0)) + (is.length ? 1 : 0); if (is.length) yaz(yol('cikti', 'dalga', String(no).padStart(3, '0') + '.json'), JSON.stringify(is, null, 1));
if (!is.length) yaz(yol('cikti', dil, 'BITTI'), 'tamam\n');
console.log(JSON.stringify({ dil, dalga: no, yeni: Y.length, duzelt: D.length, kalanPaket: kalan.length, dilBitti: !is.length, bitti: !is.length && !Object.keys(DIL).some(x => !biten(x)) }));
