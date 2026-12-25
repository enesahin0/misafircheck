// Sıradaki dalgayı hazırlar: önce bozuk ve tekrar edenler, sonra yazılmamışlar. Durum yalnız diskten okunur, yarıda kesilen iş kaybolmaz.
const { fs, yol, json, yaz, TUR, ciktiYolu, paketler } = require('./ortak.js'), { hepsi } = require('./denetle.js');
if (!fs.existsSync(yol('plan', 'ozet.json'))) { console.log('Önce: node araclar/planla.js'); process.exit(1); }
const n = Math.max(1, +process.argv[2] || 60), log = console.log; console.log = () => {}; const d = hepsi(); console.log = log;
const tur = json(yol('cikti', 'deneme.json'), {}), duz = {};
for (const [p, L] of Object.entries(d.hatali)) for (const id in L) (duz[p] ??= {})[id] = L[id];
const sira = Object.fromEntries(paketler().map(p => [p, 0])); const pk = id => { const t = id.slice(0, 2); return `${t}-${String(Math.ceil(+id.slice(3) / TUR[t][3])).padStart(4, '0')}`; };
for (const [id, S] of Object.entries(d.tekrar)) if ((tur[id] || 0) < 3) ((duz[pk(id)] ??= {})[id] ??= []).push(...S);
const kalan = paketler().filter(p => !fs.existsSync(ciktiYolu(p))), yer = p => { const t = p.slice(0, 2); return (TUR[t][0] === 'han' ? 0 : 10) + (+p.slice(3) - 1) / Math.ceil(TUR[t][2] / TUR[t][3]); };
const ilk = !fs.existsSync(yol('cikti', 'dalga')); let yeni = ilk ? ['HD-0001', 'HD-0002', 'HD-0003', 'HG-0001', 'HO-0001', 'HB-0001', 'AD-0001', 'AG-0001', 'AO-0001'].filter(p => kalan.includes(p)) : kalan.sort((a, b) => yer(a) - yer(b));
const D = Object.entries(duz).slice(0, n), Y = yeni.slice(0, Math.max(0, n - D.length)); const is = [...Y.map(p => ({ p, mod: 'yaz' })), ...D.map(([p, idler]) => ({ p, mod: 'düzelt', idler }))];
for (const [, I] of D) for (const id in I) tur[id] = (tur[id] || 0) + 1; yaz(yol('cikti', 'deneme.json'), tur);
const no = ilk ? 1 : Math.max(0, ...fs.readdirSync(yol('cikti', 'dalga')).map(x => parseInt(x) || 0)) + 1; if (is.length) yaz(yol('cikti', 'dalga', String(no).padStart(3, '0') + '.json'), JSON.stringify(is, null, 1));
console.log(JSON.stringify({ dalga: no, yeni: Y.length, duzelt: D.length, kalanPaket: kalan.length, yazilanParca: d.n, bitti: !kalan.length && !D.length }));
