// Araçların paylaştığı küçük parçalar.
const fs = require('fs'), path = require('path');
const KOK = path.join(__dirname, '..');
const yol = (...p) => path.join(KOK, ...p);
const oku = p => fs.existsSync(p) ? fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n') : null;
const json = (p, yok) => { const m = oku(p); return m === null ? yok : JSON.parse(m); };
const yaz = (p, s) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, typeof s === 'string' ? s : JSON.stringify(s)); };
// tür: [evren, ad, toplam, paket başına]
const TUR = {
  HD: ['han', 'diyalog', 30000, 25], HG: ['han', 'gündelik iş', 5500, 40], HO: ['han', 'handa olay', 2000, 20], HB: ['han', 'dışarıdan haber', 2500, 25],
  AD: ['ada', 'diyalog', 10000, 25], AG: ['ada', 'gündelik iş', 2200, 40], AO: ['ada', 'adada olay', 800, 20] };
const dort = n => String(n).padStart(4, '0');
const planYolu = p => yol('plan', p.slice(0, 2), p.slice(3) + '.json');
const ciktiYolu = p => yol('cikti', TUR[p.slice(0, 2)][0], p.slice(0, 2), p.slice(3) + '.txt');
const paketler = () => Object.entries(TUR).flatMap(([t, [, , n, k]]) => Array.from({ length: Math.ceil(n / k) }, (_, i) => `${t}-${dort(i + 1)}`));
// sabit tohumlu rastgelelik: plan her bilgisayarda aynı çıkar
function zar(t) { let a = t >>> 0; const r = () => { a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
  r.sec = d => d[Math.floor(r() * d.length)];
  r.agir = d => { let t = d.reduce((s, x) => s + x[1], 0) * r(); for (const x of d) if ((t -= x[1]) < 0) return x[0]; return d[d.length - 1][0]; };
  r.kar = d => { d = [...d]; for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d; };
  return r; }
// yazıcıların düz metin biçimini okur: @KİMLİK, "alan: metin", "* hareket", "~ etki"
function ayristir(metin) {
  const d = []; let p = null;
  metin.split('\n').forEach((s, i) => { s = s.trim(); if (!s) return;
    if (s[0] === '@') { p = { id: s.slice(1).trim(), satir: i + 1, s: [] }; d.push(p); return; }
    if (!p) { d.basik = (d.basik || 0) + 1; return; }
    if (s[0] === '*') p.s.push({ t: '*', m: s.slice(1).trim() });
    else if (s[0] === '~') p.s.push({ t: '~', m: s.slice(1).trim() });
    else { const m = s.match(/^([A-F]|[a-zçğıöşü]+(?: \d)?):\s*(.*)$/u); if (m) p.s.push({ t: m[1], m: m[2] }); else p.s.push({ t: '?', m: s }); } });
  return d; }
module.exports = { fs, path, yol, oku, json, yaz, TUR, dort, planYolu, ciktiYolu, paketler, zar, ayristir };
