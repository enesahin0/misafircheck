// node araclar/denetle.js HD-0001        : tek paketi denetler
// node araclar/denetle.js --hepsi        : yazılmış bütün paketleri birbirine karşı da denetler, tekrar edenleri işaretler
const { fs, yol, oku, json, yaz, TUR, planYolu, ciktiYolu, paketler, ayristir } = require('./ortak.js');
const R = require('./kurallar.js'), O = require('../veri/ortak.js'), EYLEM = new Set(O.eylem);
const kelime = s => (s.match(/[\p{L}{}'’]+/gu) || []).length, sade = s => R.kucuk(s).replace(/\{[^}]*\}/g, '#').replace(/[^\p{L}# ]/gu, ' ').replace(/\s+/g, ' ').trim();
const EK = "(?:'(?:nın|ya|yı|da|dan|yla))?", YT = new RegExp(`^\\{(?:[A-FXY]|KOY|HAN)${EK}\\}$`, 'u');
const BOY = { kısa: [2, 6, 18, 80], orta: [4, 10, 55, 170], uzun: [6, 16, 120, 300], anlatı: [5, 16, 180, 420] };
const ALAN = { HG: ['ad', 'adım', 'olur', 'aksar'], AG: ['ad', 'adım', 'olur', 'aksar'], HO: ['ad', 'adım', 'olur', 'yol 1', 'yol 2'], AO: ['ad', 'adım', 'olur', 'yol 1', 'yol 2'], HB: ['ad', 'gerçek', 'ilk', 'sonra', 'getirir'] }, SORU = ['soru', 'evet', 'hayır', 'kendi'];

function metinDenet(p, plan, han, H, U) { // bir parçanın bütün metinlerine uyan kurallar
  const kisi = new Set((plan.kisiler || []).map(k => k.k)), cocuk = (plan.kisiler || []).some(k => k.yas === 'çocuk'), hepsi = p.s.map(x => x.m).join('\n'), etkisiz = p.s.filter(x => x.t !== '~').map(x => x.m).join('\n');
  const kh = R.kucuk(hepsi), ke = R.kucuk(etkisiz), bak = (L, ad) => { for (const r of L) { const m = kh.match(r); if (m) return H.push(`${ad}: "${m[0]}"`); } };
  bak(R.modern, 'bugünün kelimesi'); bak(R.gercekDunya, 'gerçek dünyadan kelime'); bak(R.acik, 'açık sahne'); bak(R.engelli, 'engelliliğe hakaret'); if (cocuk) bak(R.cocukta, 'ÇOCUK VAR, bu kelime geçemez');
  const kf = plan.kufur ?? 1, agir = R.agir.some(r => r.test(ke)), sert = agir || R.sert.some(r => r.test(ke));
  if (plan.kufur !== undefined) { if (kf === 0 && agir) H.push('kart küfür 0 diyor, ağır küfür var'); if (kf === 1 && agir) H.push('kart küfür 1 diyor, ağır küfür var'); if (plan.tur === 'diyalog') { if (kf === 3 && !agir) H.push('kart küfür 3 (en ağır) diyor ama yumuşatılmış, gerçek ağır küfür yok'); if (kf === 2 && !sert) H.push('kart küfür 2 (sert) diyor ama sert küfür yok'); } }
  for (const m of hepsi.match(/\{[^}]*\}?/gu) || []) if (!YT.test(m)) H.push(`geçersiz yer tutucu ${m}`); else { const a = m.match(/[A-Z]+/)[0]; if (a.length === 1 && 'ABCDEF'.includes(a) && !kisi.has(a) && !(plan.ikinci && a === 'B')) H.push(`${m} kartta yok`); if (a.length > 1 && !han) H.push(`{${a}} yalnız handa kullanılır`); }
  if (/—|–/.test(hepsi)) H.push('uzun çizgi var'); if (/[()]/.test(hepsi.replace(/\(yanlış\)/g, ''))) H.push('parantez var'); if (/\p{Extended_Pictographic}/u.test(hepsi)) H.push('emoji var'); if (/\*/.test(hepsi)) H.push('yıldız var');
  if (/[a-zçğıöşü]\*+[a-zçğıöşü]/i.test(hepsi)) H.push('küfür yıldızlanmış, açık yaz');
  for (const { t, m } of p.s) { for (const x of m.matchAll(/([^\s])\s+(["“']?)([A-ZÇĞİÖŞÜ]\p{L}*)/gu)) { if (/[.!?:;"”…]/.test(x[1]) || x[2] || (t === '~' || t === '*' || t === 'adım') && /^[A-FXY]$/.test(x[3])) continue; if (!R.ozelAd.has(x[3]) && !R.ozelKok.test(x[3])) H.push(`uydurulmuş özel ad olabilir: "${x[3]}" (isim için {A}, {X}, {Y} kullan, değilse küçük harfle yaz)`); }
    if (!han && /Taçkale|Kırkgemi|Sağır Orman|Kurtgeçit|Öteyaka|Körocak|Tozlu'|Eğridere|Suskunlar|Ardıçeli|Teoman|Sungur|Ocak hakkı/.test(m)) H.push('adada hanın dünyasından bir ad geçiyor'); }
  if (/\{HAN[^}]*\}\s+han(ı|ın|ında|ından|ına)?(?!\p{L})/iu.test(hepsi)) H.push('{HAN} arkasına "Hanı" ekleme, adı oyuncu koyuyor');
  for (const [r, ad] of R.klise) if (r.test(ke)) U.push(`kalıp: ${ad}`); }

function etkiler(p, plan, H, gerekli) { const T = []; for (const { t, m } of p.s) if (t === '~') { const a = m.match(/^(öğrenir|hatırlar|niyet|söz|sır) ([A-F]): (.{6,})$/u), i = m.match(/^ilişki ([A-F])>([A-F]) ([+-][1-3]): (.{4,})$/u), h = m.match(/^haber: (.{8,})$/u);
    if (a) { T.push(a[1]); if (!plan.kisiler?.some(k => k.k === a[2]) && !(plan.ikinci && a[2] === 'B')) H.push(`etki kartta olmayan kişiye: ${m}`); } else if (i) { T.push('ilişki'); if (i[1] === i[2]) H.push(`kendine ilişki: ${m}`); } else if (h) T.push('haber'); else H.push(`etki satırı biçimi yanlış: "~ ${m}"`); }
  if (gerekli && !T.includes(gerekli)) H.push(`"${gerekli}" türünden etki satırı eksik`); return T; }

function diyalog(p, plan, H, U) { const soz = p.s.filter(x => /^[A-F]$/.test(x.t)), hareket = p.s.filter(x => x.t === '*'), kisi = plan.kisiler.map(k => k.k), [a, b, c, d] = BOY[plan.boy], top = soz.reduce((s, x) => s + kelime(x.m), 0);
  for (const x of p.s) if (x.t === '?' || !/^[A-F*~]$/.test(x.t)) H.push(`okunamayan satır: "${(x.t === '?' ? '' : x.t + ': ') + x.m.slice(0, 40)}"`);
  for (const x of soz) { if (!kisi.includes(x.t)) H.push(`${x.t} kartta yok`); if (kelime(x.m) > 90) H.push(`${x.t} tek sözde ${kelime(x.m)} kelime, en çok 90`); if (!x.m) H.push('boş söz'); }
  for (const k of kisi) if (!soz.some(x => x.t === k) && !hareket.some(x => new RegExp(`(^|[^\\p{L}])\\{?${k}([^\\p{L}]|$)`, 'u').test(x.m))) H.push(`${k} hiç görünmüyor`);
  if (soz.length < a || soz.length > b) H.push(`${plan.boy}: ${soz.length} söz var, ${a}-${b} olmalı`); if (top < c || top > d) H.push(`${plan.boy}: ${top} kelime var, ${c}-${d} olmalı`);
  if (plan.boy === 'uzun' && !soz.some(x => kelime(x.m) >= 25)) H.push('uzun konuşmada en az bir söz 25+ kelime olmalı'); if (plan.boy === 'anlatı' && Math.max(...kisi.map(k => soz.filter(x => x.t === k).reduce((s, x) => s + kelime(x.m), 0))) < 110) H.push('anlatanın sözleri toplam 110+ kelime olmalı');
  if (plan.boy !== 'kısa' && soz.filter(x => kelime(x.m) <= 3).length > soz.length / 3) H.push('çok fazla kesik söz (3 kelime ve altı), en çok üçte bir'); if (hareket.length > 3) H.push('en çok üç hareket satırı');
  if (soz.filter(x => /\.\.\.|…/.test(x.m)).length > Math.max(1, soz.length / 5)) H.push('üç nokta fazla'); const n = p.s.filter(x => x.t === '~').length; if (n < 1 || n > 4) H.push(`${n} etki satırı var, 1-4 olmalı`); etkiler(p, plan, H, plan.etki); }

function kayit(p, plan, tur, H, U) { const A = Object.fromEntries(p.s.filter(x => x.t !== '~').map(x => [x.t, x.m])), izin = new Set([...ALAN[tur], 'balon', 'yol 3', ...SORU]);
  for (const x of p.s) if (x.t === '?' || x.t === '*' || x.t !== '~' && !izin.has(x.t)) H.push(`okunamayan satır: "${x.m.slice(0, 40)}"`); for (const a of ALAN[tur]) if (!A[a]) H.push(`"${a}:" satırı eksik`); if (plan.soru) for (const a of SORU) if (!A[a]) H.push(`oyuncuya sorulacak, "${a}:" satırı eksik`); if (!plan.soru && A.soru) H.push('bu kart oyuncuya sormaz, soru satırını çıkar');
  if (A.ad && kelime(A.ad) > 9) H.push('ad çok uzun');
  if (A.adım) { const ad = A.adım.split(';').map(s => s.trim()).filter(Boolean); if (ad.length < 3 || ad.length > (tur[1] === 'O' ? 12 : 8)) H.push(`${ad.length} adım var`); for (const x of ad) { const m = x.match(/^(?:([A-FXY]):\s*)?(\p{L}+)/u); if (!m || !EYLEM.has(m[2])) H.push(`listede olmayan hareket: "${x}"`); else if (m[1] && !'XY'.includes(m[1]) && !plan.kisiler.some(k => k.k === m[1]) && !(plan.ikinci && m[1] === 'B')) H.push(`${m[1]} kartta yok`); } if (plan.ikinci && !/B:/.test(A.adım) && !/\{B/.test(A.olur || '')) U.push('ikinci kişi görünmüyor'); }
  const say = (a, x, y) => { if (A[a] && (kelime(A[a]) < x || kelime(A[a]) > y)) H.push(`${a}: ${kelime(A[a])} kelime, ${x}-${y} olmalı`); }; if (tur[1] === 'G') { say('olur', 8, 75); say('aksar', 6, 50); } if (tur[1] === 'O') { say('olur', 35, 150); say('yol 1', 8, 70); say('yol 2', 8, 70); } if (tur === 'HB') { say('ilk', 18, 110); say('sonra', 8, 90); say('gerçek', 5, 60); }
  const T = etkiler(p, plan, H, tur === 'HB' ? 'haber' : null); if (tur[1] === 'O' && !T.length) H.push('en az bir etki satırı gerek'); if (T.length > 4) H.push('etki satırı fazla'); }

function paket(ad) { const tur = ad.slice(0, 2), plan = json(planYolu(ad)); if (!plan) return { yok: 'plan yok' }; const m = oku(ciktiYolu(ad)); if (m === null) return { yok: 'yazılmamış' };
  const P = ayristir(m), S = {}, bas = {}; const ek = (id, tip, s) => { ((S[id] ??= { H: [], U: [] })[tip]).push(...s); };
  if (P.basik) ek('dosya', 'H', ['ilk @ satırından önce yazı var']); const gor = new Set();
  for (const p of P) { const pl = plan.find(x => x.id === p.id), H = [], U = []; if (!pl) { ek(p.id, 'H', ['bu pakette böyle bir kimlik yok']); continue; } if (gor.has(p.id)) H.push('kimlik iki kez yazılmış'); gor.add(p.id); metinDenet(p, pl, tur[0] === 'H', H, U); (tur[1] === 'D' ? diyalog : (a, b, h, u) => kayit(a, b, tur, h, u))(p, pl, H, U);
    if (tur[1] === 'D') { const ilk = p.s.find(x => /^[A-F]$/.test(x.t)), w = ilk && sade(ilk.m).split(' ').slice(0, 2).join(' '); if (w) { if (bas[w]) H.push(`${bas[w]} ile aynı açılış: "${w}"`); else bas[w] = p.id; } } if (H.length || U.length) { ek(p.id, 'H', H); ek(p.id, 'U', U); } }
  for (const x of plan) if (!gor.has(x.id)) ek(x.id, 'H', ['yazılmamış']); return { P, plan, S, hata: Object.values(S).filter(x => x.H.length).length }; }

function hepsi() { const HM = new Map(), satir = new Map(), acilis = new Map(), kalip = new Map(), tekrar = {}, hatali = {}; let n = 0, yazili = 0; const hs = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) | 0; return h; };
  const orn = new Map(); for (const p of ayristir(oku(yol('belgeler', 'ORNEKLER.txt')))) for (const x of p.s) { const w = sade(x.m).split(' '); for (let i = 0; i + 5 < w.length; i++) orn.set(hs(w.slice(i, i + 6).join(' ')), p.id); }
  for (const ad of paketler()) { const r = paket(ad); if (r.yok) continue; yazili++; const bz = Object.entries(r.S).filter(([, x]) => x.H.length).map(([id, x]) => [id, x.H.slice(0, 4)]); if (bz.length) hatali[ad] = Object.fromEntries(bz);
    for (const p of r.P) { n++; const kars = new Map(); let top = 0, ornek = 0; const M = p.s.filter(x => x.t !== '~' && x.t !== 'adım'); for (const x of M) { const s = sade(x.m), w = s.split(' '); if (w.length >= 6) { const o = satir.get(s); if (o && o !== p.id) (tekrar[p.id] ??= []).push(`${o} ile aynı cümle: "${x.m.slice(0, 70)}"`); else satir.set(s, p.id); }
        for (let i = 0; i + 4 < w.length; i++) { const h = hs(w.slice(i, i + 5).join(' ')); top++; const o = HM.get(h); if (o === undefined) HM.set(h, n); else if (o !== n) kars.set(o, (kars.get(o) || 0) + 1); } for (let i = 0; i + 5 < w.length; i++) if (orn.has(hs(w.slice(i, i + 6).join(' ')))) ornek++;
        const g = new Set(); for (let i = 0; i + 3 < w.length; i++) g.add(w.slice(i, i + 4).join(' ')); for (const k of g) kalip.set(k, (kalip.get(k) || 0) + 1); }
      if (kalip.size > 2.5e6) for (const [k, v] of kalip) if (v < 2) kalip.delete(k);
      for (const [o, s] of kars) if (s >= 5 && s / Math.max(1, top) > .12) { (tekrar[p.id] ??= []).push(`başka bir parçaya çok benziyor (${Math.round(100 * s / top)}%)`); break; } if (ornek >= 2) (tekrar[p.id] ??= []).push('ORNEKLER.txt içinden cümle alınmış');
      if (ad[1] === 'D') { const i = p.s.find(x => /^[A-F]$/.test(x.t)); if (i) { const w = sade(i.m).split(' ').slice(0, 3).join(' '); (acilis.get(w) || acilis.set(w, []).get(w)).push(p.id); } } } }
  const sin = Math.max(6, Math.round(n * .0008)); const bas = [...acilis].filter(([, v]) => v.length > sin).sort((a, b) => b[1].length - a[1].length); for (const [w, v] of bas) for (const id of v.slice(sin)) (tekrar[id] ??= []).push(`çok kullanılmış açılış: "${w}" (${v.length} kez)`);
  const kl = [...kalip].filter(([, v]) => v >= Math.max(6, n * .002)).sort((a, b) => b[1] - a[1]).slice(0, 80);
  yaz(yol('cikti', 'tekrar.json'), JSON.stringify(tekrar, null, 1)); yaz(yol('cikti', 'hatali.json'), JSON.stringify(hatali, null, 1));
  yaz(yol('cikti', 'YASAK.md'), `# Yıpranmış kalıplar\n\nŞimdiye kadar yazılan ${n} parçada fazla kullanıldı. Bunları kullanma.\n\n## Açılışlar\n${bas.slice(0, 40).map(([w, v]) => `- ${w} (${v.length})`).join('\n') || '- henüz yok'}\n\n## Kalıplar\n${kl.map(([k, v]) => `- ${k} (${v})`).join('\n') || '- henüz yok'}\n`);
  console.log(`${yazili} paket, ${n} parça okundu. Kural hatası olan paket: ${Object.keys(hatali).length}. Tekrar eden parça: ${Object.keys(tekrar).length}.`); return { n, yazili, hatali, tekrar }; }

module.exports = { paket, hepsi, sade, kelime };
if (require.main === module) { const a = process.argv[2]; if (!a) { console.log('Kullanım: node araclar/denetle.js HD-0001  ya da  --hepsi'); process.exit(1); } if (a === '--hepsi') hepsi(); else { const r = paket(a); if (r.yok) { console.log(`${a}: ${r.yok}`); process.exit(1); } for (const [id, x] of Object.entries(r.S)) { for (const h of x.H) console.log(`HATA ${id}: ${h}`); for (const u of x.U) console.log(`uyarı ${id}: ${u}`); } console.log(r.hata ? `${a}: ${r.hata} parçada HATA var, düzelt ve yeniden denetle.` : `${a}: TEMİZ (${r.P.length} parça)`); process.exit(r.hata ? 1 : 0); } }
