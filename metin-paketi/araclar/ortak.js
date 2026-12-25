// Araçların paylaştığı küçük parçalar.
const fs = require('fs'), path = require('path');
const KOK = path.join(__dirname, '..');
const yol = (...p) => path.join(KOK, ...p);
const oku = p => fs.existsSync(p) ? fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n') : null;
const json = (p, yok) => { const m = oku(p); return m === null ? yok : JSON.parse(m); };
const yaz = (p, s) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, typeof s === 'string' ? s : JSON.stringify(s)); };
// type: [world, name, total, per packet]
const TUR = {
  HD: ['inn', 'dialogue', 30000, 25], HG: ['inn', 'chore', 5500, 40], HO: ['inn', 'event', 2000, 20], HB: ['inn', 'news', 2500, 25],
  AD: ['island', 'dialogue', 10000, 25], AG: ['island', 'chore', 2200, 40], AO: ['island', 'event', 800, 20] };
// diller: ilki kaynak dil, öbürleri bu sırayla uyarlanır
const DIL = { en: 'English', tr: 'Turkish', es: 'Spanish', fr: 'French', de: 'German', pt: 'Brazilian Portuguese', it: 'Italian', ja: 'Japanese' };
const dort = n => String(n).padStart(4, '0');
const planYolu = p => yol('plan', p.slice(0, 2), p.slice(3) + '.json');
const ciktiYolu = (p, dil = 'en') => yol('cikti', dil, TUR[p.slice(0, 2)][0], p.slice(0, 2), p.slice(3) + '.txt');
const paketler = () => Object.entries(TUR).flatMap(([t, [, , n, k]]) => Array.from({ length: Math.ceil(n / k) }, (_, i) => `${t}-${dort(i + 1)}`));
const biten = dil => fs.existsSync(yol('cikti', dil, 'BITTI'));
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
    else { const m = s.match(/^([A-F]|[a-z]+(?: \d)?)\s?[:：]\s*(.*)$/u); if (m) p.s.push({ t: m[1], m: m[2] }); else p.s.push({ t: '?', m: s }); } });
  return d; }
module.exports = { DIL, biten, fs, path, yol, oku, json, yaz, TUR, dort, planYolu, ciktiYolu, paketler, zar, ayristir };
