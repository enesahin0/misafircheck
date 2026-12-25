// node araclar/ornek.js [kaç] [dil]  : yazılmışlardan rastgele seçer. İngilizce dışında aslını da yanına basar
const { oku, ciktiYolu, paketler, DIL } = require('./ortak.js'); const n = +process.argv[2] || 20, dil = DIL[process.argv[3]] ? process.argv[3] : 'en';
const bol = p => (oku(p) || '').split(/\n(?=@)/).map(x => x.trim()).filter(x => x[0] === '@'), P = paketler().filter(p => oku(ciktiYolu(p, dil)) !== null).map(p => [Math.random(), p]).sort((a, b) => a[0] - b[0]).map(x => x[1]), S = new Map();
for (let k = 0; S.size < n && k < n * 20 && P.length; k++) { const p = P[k % P.length], b = bol(ciktiYolu(p, dil)); if (!b.length) continue; const x = b[Math.floor(Math.random() * b.length)], id = x.split('\n')[0].trim(); S.set(id, dil === 'en' ? x : `${x}\n--- English\n${bol(ciktiYolu(p)).find(y => y.split('\n')[0].trim() === id) || ''}`); }
console.log([...S.values()].join('\n\n') || 'Henüz yazılmış bir şey yok.');
