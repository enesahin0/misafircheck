// node araclar/ornek.js [kaç] [tür ya da paket] : yazılmışlardan rastgele seçer, okunur biçimde basar
const { oku, ciktiYolu, planYolu, json, paketler } = require('./ortak.js'); const n = +process.argv[2] || 20, f = process.argv[3] || '';
const P = paketler().filter(p => p.startsWith(f) && oku(ciktiYolu(p)) !== null), S = []; for (const p of P.sort(() => Math.random() - .5).slice(0, n)) { const b = oku(ciktiYolu(p)).split(/\n(?=@)/).filter(x => x.trim()[0] === '@'); if (b.length) S.push(b[Math.floor(Math.random() * b.length)].trim()); }
while (S.length < n && P.length) { const p = P[Math.floor(Math.random() * P.length)], b = oku(ciktiYolu(p)).split(/\n(?=@)/).filter(x => x.trim()[0] === '@'); S.push(b[Math.floor(Math.random() * b.length)].trim()); }
console.log(S.join('\n\n') || 'Henüz yazılmış bir şey yok.');
