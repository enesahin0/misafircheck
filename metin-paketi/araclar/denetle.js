// node araclar/denetle.js HD-0001 [tr]     : tek paketi denetler (dil yazılmazsa İngilizce)
// node araclar/denetle.js --hepsi [tr]     : o dilde yazılmış bütün paketleri denetler. İngilizcede tekrar edenleri de bulur
const { DIL, yol, oku, json, yaz, planYolu, ciktiYolu, paketler, ayristir } = require('./ortak.js');
const R = require('./kurallar.js'), O = require('../veri/ortak.js'), EYLEM = new Set(O.eylem);
const kelime = s => (s.match(/[\p{L}{}'’]+/gu) || []).length;
const sade = s => R.kucuk(s).replace(/\{[^}]*\}/g, '#').replace(/[^\p{L}# ]/gu, ' ').replace(/\s+/g, ' ').trim();
const ilkSoz = p => p.s.find(x => /^[A-F]$/.test(x.t));
const YT = /^\{(?:[A-FXY]|VILLAGE|INN)(?:'s)?\}$/u;
const BOY = { short: [2, 6, 25, 110], medium: [4, 10, 75, 230], long: [6, 16, 160, 400], tale: [5, 16, 240, 560] };
const IS = ['name', 'steps', 'result', 'fails'], OLAY = ['name', 'steps', 'result', 'way 1', 'way 2'];
const ALAN = { HG: IS, AG: IS, HO: OLAY, AO: OLAY, HB: ['name', 'truth', 'first', 'later', 'brings'] }, SORU = ['ask', 'yes', 'no', 'own'];

// ---- İngilizce: her parçaya uyan kurallar
function metinDenet(p, plan, han, H, U) {
  const E = R.en, kisi = new Set((plan.kisiler || []).map(k => k.k)), cocuk = (plan.kisiler || []).some(k => k.yas === 'child');
  const hepsi = p.s.map(x => x.m).join('\n'), etkisiz = p.s.filter(x => x.t !== '~').map(x => x.m).join('\n');
  const bak = (L, ad) => { for (const r of L) { const m = hepsi.match(r); if (m) return H.push(`${ad}: "${m[0]}"`); } };
  bak(E.modern, 'word from today'); bak(E.gercek, 'word from the real world'); bak(E.acik, 'explicit or forced sex'); bak(E.hakaret, 'slur');
  if (cocuk) bak(E.cocuk, 'A CHILD IS PRESENT, this may not appear');
  const kf = plan.kufur ?? 1, agir = E.agir.some(r => r.test(etkisiz)), sert = agir || E.sert.some(r => r.test(etkisiz));
  if (plan.kufur !== undefined && kf < 2 && agir) H.push(`the card says swearing ${kf}, but there is heavy swearing`);
  if (plan.tur === 'dialogue' && kf === 3 && !agir) H.push('the card says swearing 3 (the heaviest), but it has been softened, there is no truly heavy word');
  if (plan.tur === 'dialogue' && kf === 2 && !sert) H.push('the card says swearing 2 (hard), but there is no hard word');
  for (const m of hepsi.match(/\{[^}]*\}?/gu) || []) {
    if (!YT.test(m)) { H.push(`invalid placeholder ${m}`); continue; }
    const a = m.match(/[A-Z]+/)[0];
    if (/^[A-F]$/.test(a) && !kisi.has(a) && !(plan.ikinci && a === 'B')) H.push(`${m} is not on the card`);
    if (a.length > 1 && !han) H.push(`{${a}} belongs to the inn only`);
  }
  if (/\p{L}\*+\p{L}/u.test(hepsi)) H.push('swearing hidden behind asterisks, write it out'); else if (/\*/.test(hepsi)) H.push('asterisk in the text');
  if (/—|–/.test(hepsi)) H.push('long dash');
  if (/[()]/.test(hepsi.replace(/\(wrong\)/g, ''))) H.push('parentheses');
  if (/\p{Extended_Pictographic}/u.test(hepsi)) H.push('emoji');
  for (const { t, m } of p.s) {
    if (!han && R.hanAdi.test(m)) H.push('a name from the inn world appears on the island');
    if (t === 'steps') continue;
    const s = t === '~' ? m.replace(/^(?:bond [A-F]>[A-F] [+-]\d|\w+ [A-F]|news)\s*:/u, '') : m;
    if (t === '*' && kisi.has(s[0]) && s[1] === ' ') H.push(`write {${s[0]}} in braces: "${s.slice(0, 50)}"`);
    for (const x of s.matchAll(/([^\s])\s+(["“'‘]?)([A-Z]\p{L}*)/gu)) {
      if (/[.!?:;"”’…]/.test(x[1]) || x[2] || R.ozelAd.has(x[3])) continue;
      if (/^[A-F]$/.test(x[3]) && kisi.has(x[3])) H.push(`write {${x[3]}} in braces: "${s.slice(0, 50)}"`);
      else H.push(`looks like an invented name: "${x[3]}" (use {A}, {X}, {Y} for names, otherwise small letters)`);
    }
  }
  if (/\{INN\}\s+inn(?!\p{L})/iu.test(hepsi)) H.push('no "Inn" after {INN}, the player chooses the whole name');
  for (const [r, ad] of R.klise) if (r.test(etkisiz)) U.push(`worn-out: ${ad}`);
}

function etkiler(p, plan, H, gerekli) {
  const T = [], varmi = k => plan.kisiler?.some(x => x.k === k) || plan.ikinci && k === 'B';
  for (const { t, m } of p.s) {
    if (t !== '~') continue;
    const a = m.match(/^(learns|remembers|intends|promises|secret) ([A-F]): (.{6,})$/u), i = m.match(/^bond ([A-F])>([A-F]) [+-][1-3]: .{4,}$/u);
    if (a) { T.push(a[1]); if (!varmi(a[2])) H.push(`effect for somebody not on the card: ${m}`); }
    else if (i) { T.push('bond'); if (i[1] === i[2]) H.push(`bond with oneself: ${m}`); if (!varmi(i[1]) || !varmi(i[2])) H.push(`effect for somebody not on the card: ${m}`); }
    else if (/^news: .{8,}$/u.test(m)) T.push('news');
    else H.push(`effect line has the wrong form: "~ ${m}"`);
  }
  if (gerekli && !T.includes(gerekli)) H.push(`an effect line of type "${gerekli}" is missing`);
  return T;
}

function diyalog(p, plan, H) {
  const soz = p.s.filter(x => /^[A-F]$/.test(x.t)), hareket = p.s.filter(x => x.t === '*'), kisi = plan.kisiler.map(k => k.k);
  const [a, b, c, d] = BOY[plan.boy], top = soz.reduce((s, x) => s + kelime(x.m), 0);
  for (const x of p.s) if (x.t === '?' || !/^[A-F*~]$/.test(x.t)) H.push(`unreadable line: "${(x.t === '?' ? '' : x.t + ': ') + x.m.slice(0, 40)}"`);
  for (const x of soz) {
    if (!kisi.includes(x.t)) H.push(`${x.t} is not on the card`);
    if (kelime(x.m) > 120) H.push(`${x.t} says ${kelime(x.m)} words in one go, 120 at most`);
    if (!x.m) H.push('empty speech');
  }
  for (const k of kisi) if (!soz.some(x => x.t === k) && !hareket.some(x => x.m.includes(`{${k}}`) || x.m.includes(`{${k}'s}`))) H.push(`${k} never appears`);
  if (soz.length < a || soz.length > b) H.push(`${plan.boy}: ${soz.length} speeches, should be ${a}-${b}`);
  if (top < c || top > d) H.push(`${plan.boy}: ${top} words, should be ${c}-${d}`);
  if (plan.boy === 'long' && !soz.some(x => kelime(x.m) >= 35)) H.push('a long conversation needs at least one speech of 35+ words');
  if (plan.boy === 'tale' && Math.max(...kisi.map(k => soz.filter(x => x.t === k).reduce((s, x) => s + kelime(x.m), 0))) < 150) H.push('the teller needs 150+ words in all');
  if (plan.boy !== 'short' && soz.filter(x => kelime(x.m) <= 4).length > soz.length / 3) H.push('too many clipped speeches (4 words or fewer), a third at most');
  if (hareket.length > 3) H.push('three movement lines at most');
  if (soz.filter(x => /\.\.\.|…/.test(x.m)).length > Math.max(1, soz.length / 5)) H.push('too many ellipses');
  const n = p.s.filter(x => x.t === '~').length; if (n < 1 || n > 4) H.push(`${n} effect lines, should be 1-4`);
  etkiler(p, plan, H, plan.etki);
}

function kayit(p, plan, tur, H, U) {
  const A = Object.fromEntries(p.s.filter(x => x.t !== '~').map(x => [x.t, x.m])), izin = new Set([...ALAN[tur], 'says', ...(tur[1] === 'O' ? ['way 3', ...SORU] : [])]);
  for (const x of p.s) if (x.t !== '~' && !izin.has(x.t)) H.push(`unreadable line: "${(x.t.length > 1 ? x.t + ': ' : '') + x.m.slice(0, 40)}"`);
  for (const a of ALAN[tur]) if (!A[a]) H.push(`the "${a}:" line is missing`);
  if (plan.soru) for (const a of SORU) if (!A[a]) H.push(`ASK THE PLAYER: the "${a}:" line is missing`);
  if (!plan.soru && A.ask) H.push('this card does not ask the player, remove the ask line');
  if (A.name && kelime(A.name) > 12) H.push('name is too long');
  if (A.steps) {
    const L = A.steps.split(';').map(s => s.trim()).filter(Boolean), enCok = tur[1] === 'O' ? 12 : 8;
    if (L.length < 3 || L.length > enCok) H.push(`${L.length} steps, should be 3-${enCok}`);
    for (const x of L) {
      const m = x.match(/^(?:([A-FXY]):\s*)?(\p{L}+)/u);
      if (!m || !EYLEM.has(m[2])) H.push(`verb not on the list: "${x}"`);
      else if (m[1] && !'XY'.includes(m[1]) && !plan.kisiler.some(k => k.k === m[1]) && !(plan.ikinci && m[1] === 'B')) H.push(`${m[1]} is not on the card`);
    }
    if (plan.ikinci && !/B:/.test(A.steps) && !/\{B/.test(A.result || '')) U.push('the second person never appears');
  }
  const say = (a, x, y) => { if (A[a] && (kelime(A[a]) < x || kelime(A[a]) > y)) H.push(`${a}: ${kelime(A[a])} words, should be ${x}-${y}`); };
  if (tur[1] === 'G') { say('result', 12, 105); say('fails', 8, 70); }
  if (tur[1] === 'O') { say('result', 45, 210); say('way 1', 10, 100); say('way 2', 10, 100); }
  if (tur === 'HB') { say('first', 25, 155); say('later', 10, 125); say('truth', 6, 85); }
  const T = etkiler(p, plan, H, tur === 'HB' ? 'news' : null);
  if (tur[1] === 'O' && !T.length) H.push('at least one effect line is needed');
  if (T.length > 4) H.push('too many effect lines');
}

// ---- başka dile uyarlanan parça: İngilizcesiyle satır satır eşleşmeli
const etkiBasi = m => (m.match(/^(?:bond [A-F]>[A-F] [+-]\d|news|\w+ [A-F])\s?[:：](?:\s*\(wrong\))?/u) || ['?'])[0].replace(/\s?[:：]\s*/, ': ').trim();
function uyarla(p, plan, kaynak, dil, H) {
  const D = R.dil[dil], ks = kaynak.s.filter(x => x.t !== 'steps'), ps = p.s.filter(x => x.t !== 'steps'), govde = L => L.filter(x => x.t !== '~').map(x => x.m).join('\n');
  const a = govde(ks), b = govde(ps), hepsi = ps.map(x => x.m).join('\n'), cocuk = (plan.kisiler || []).some(k => k.yas === 'child');
  for (const x of ps) if (x.t === '?') H.push(`unreadable line: "${x.m.slice(0, 40)}"`); else if (!x.m) H.push(`empty line "${x.t}:"`);
  const t1 = ks.map(x => x.t).join(' '), t2 = ps.map(x => x.t).join(' ');
  if (t1 !== t2) H.push(`the lines don't match the English. English: ${t1} / yours: ${t2}`);
  else ks.forEach((k, i) => { if (k.t === '~' && etkiBasi(k.m) !== etkiBasi(ps[i].m)) H.push(`effect line must begin "~ ${etkiBasi(k.m)}", yours is "~ ${ps[i].m.slice(0, 30)}"`); });
  const izin = new Set(kaynak.s.map(x => x.m).join(' ').match(/(?<=\{)[A-Z]+/g) || []), yt = new RegExp(`^\\{${D.on || ''}(?:[A-FXY]|VILLAGE|INN)${D.yer || ''}\\}$`, 'u');
  for (const m of hepsi.match(/\{[^}]*\}?/gu) || []) if (!yt.test(m)) H.push(`invalid placeholder ${m}`); else if (!izin.has(m.match(/[A-Z]+/)[0])) H.push(`${m} does not occur in the English piece`);
  const o = b.length / Math.max(1, a.length), yuz = x => Math.round(x * 100);
  if (a.length > 80 && (o < D.oran[0] || o > D.oran[1])) H.push(`length is ${yuz(o)}% of the English, should be ${yuz(D.oran[0])}-${yuz(D.oran[1])}%`);
  const kh = R.kucuk(hepsi, dil), kb = R.kucuk(b, dil), bak = (L, ad) => { for (const r of L) { const m = kh.match(r); if (m) return H.push(`${ad}: "${m[0]}"`); } };
  bak(D.yasak, 'forbidden word (real religion or today)'); bak(D.hakaret, 'slur');
  if (cocuk) { bak(D.cocuk, 'A CHILD IS PRESENT, this may not appear'); bak(D.agir, 'A CHILD IS PRESENT, no heavy swearing'); }
  const agirK = R.en.agir.some(r => r.test(a)), agirB = D.agir.some(r => r.test(kb));
  if (agirK && !agirB) H.push('the English swears at the heaviest level, this has been softened');
  if (!agirK && agirB && !cocuk && (plan.kufur ?? 1) < 2) H.push('heavier swearing than in the English');
  if (/—|–|―|\*/.test(hepsi)) H.push('long dash or asterisk');
  if (/[()（）]/.test(hepsi.replace(/\(wrong\)/g, ''))) H.push('parentheses');
  if (/\p{Extended_Pictographic}/u.test(hepsi)) H.push('emoji');
  const ing = (b.match(R.ingilizce) || []).length; if (ing >= 3 && ing / Math.max(1, kelime(b)) > .03) H.push('English left in the text');
  const ayni = ps.find(x => x.t !== '~' && kelime(x.m) >= 5 && ks.some(k => k.m === x.m)); if (ayni) H.push(`line not adapted: "${ayni.m.slice(0, 50)}"`);
  const cjk = /[\u3040-\u30ff\u4e00-\u9fff]/u, yanlis = ps.find(x => x.m && x.t !== '?' && cjk.test(x.m) !== (dil === 'ja')); if (yanlis) H.push(`wrong script: "${yanlis.m.slice(0, 40)}"`);
}

function paket(ad, dil = 'en') {
  const tur = ad.slice(0, 2), plan = json(planYolu(ad)); if (!plan) return { yok: 'no plan, run node araclar/planla.js' };
  const m = oku(ciktiYolu(ad, dil)); if (m === null) return { yok: 'not written yet' };
  let K = null; if (dil !== 'en') { const k = oku(ciktiYolu(ad)); if (k === null) return { yok: 'the English packet does not exist' }; K = new Map(ayristir(k).map(x => [x.id, x])); }
  const P = ayristir(m), S = {}, bas = {}, gor = new Set(), kart = new Map(plan.map(x => [x.id, x]));
  const ek = (id, H, U = []) => { if (H.length || U.length) { const s = S[id] ??= { H: [], U: [] }; s.H.push(...H); s.U.push(...U); } };
  if (P.basik) ek('file', ['there is text before the first @ line']);
  for (const p of P) {
    const pl = kart.get(p.id), H = [], U = []; if (!pl) { ek(p.id, ['no such ID in this packet']); continue; }
    if (gor.has(p.id)) H.push('ID written twice'); gor.add(p.id);
    if (K) { const k = K.get(p.id); if (k) uyarla(p, pl, k, dil, H); else H.push('not in the English packet'); }
    else {
      metinDenet(p, pl, tur[0] === 'H', H, U);
      if (tur[1] === 'D') { diyalog(p, pl, H); const i = ilkSoz(p), w = i && sade(i.m).split(' ').slice(0, 3).join(' '); if (w) { if (bas[w]) H.push(`same opening as ${bas[w]}: "${w}"`); else bas[w] = p.id; } }
      else kayit(p, pl, tur, H, U);
    }
    ek(p.id, H, U);
  }
  for (const x of plan) if (!gor.has(x.id)) ek(x.id, ['missing']);
  return { P, plan, S, hata: Object.values(S).filter(x => x.H.length).length };
}

// ---- bütün paketler birden
function hepsi(dil = 'en') {
  const hatali = {}, tekrar = {}, en = dil === 'en'; let n = 0, yazili = 0;
  const HM = new Map(), satir = new Map(), acilis = new Map(), kalip = new Map(), orn = new Set();
  const hs = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) | 0; return h; }, tek = (id, s) => (tekrar[id] ??= []).push(s);
  if (en) for (const p of ayristir(oku(yol('belgeler', 'EXAMPLES.txt')))) for (const x of p.s) { const w = sade(x.m).split(' '); for (let i = 0; i + 5 < w.length; i++) orn.add(hs(w.slice(i, i + 6).join(' '))); }
  for (const ad of paketler()) {
    const r = paket(ad, dil); if (r.yok) continue; yazili++;
    const bz = Object.entries(r.S).filter(([, x]) => x.H.length).map(([id, x]) => [id, x.H.slice(0, 4)]); if (bz.length) hatali[ad] = Object.fromEntries(bz);
    if (!en) { n += r.P.length; continue; }
    for (const p of r.P) {
      n++; const kars = new Map(); let top = 0, ornek = 0;
      for (const x of p.s) {
        if (x.t === '~' || x.t === 'steps') continue; const s = sade(x.m), w = s.split(' ');
        if (w.length >= 6) { const o = satir.get(s); if (o && o !== p.id) tek(p.id, `has the same sentence as ${o}: "${x.m.slice(0, 70)}"`); else satir.set(s, p.id); }
        for (let i = 0; i + 5 < w.length; i++) { const h = hs(w.slice(i, i + 6).join(' ')); top++; if (orn.has(h)) ornek++; const o = HM.get(h); if (o === undefined) HM.set(h, n); else if (o !== n) kars.set(o, (kars.get(o) || 0) + 1); }
        const g = new Set(); for (let i = 0; i + 3 < w.length; i++) g.add(w.slice(i, i + 4).join(' ')); for (const k of g) kalip.set(k, (kalip.get(k) || 0) + 1);
      }
      if (kalip.size > 2.5e6) for (const [k, v] of kalip) if (v < 2) kalip.delete(k);
      for (const [, s] of kars) if (s >= 5 && s / Math.max(1, top) > .12) { tek(p.id, `very similar to another piece (${Math.round(100 * s / top)}%)`); break; }
      if (ornek >= 2) tek(p.id, 'sentences taken from EXAMPLES.txt');
      const i = ad[1] === 'D' && ilkSoz(p); if (i) { const w = sade(i.m).split(' ').slice(0, 4).join(' '); (acilis.get(w) || acilis.set(w, []).get(w)).push(p.id); }
    }
  }
  yaz(yol('cikti', dil, 'hatali.json'), JSON.stringify(hatali, null, 1));
  if (en) {
    const sin = Math.max(6, Math.round(n * .0008)), bas = [...acilis].filter(([, v]) => v.length > sin).sort((a, b) => b[1].length - a[1].length);
    for (const [w, v] of bas) for (const id of v.slice(sin)) tek(id, `overused opening: "${w}" (${v.length} times)`);
    const kl = [...kalip].filter(([, v]) => v >= Math.max(6, n * .003)).sort((a, b) => b[1] - a[1]).slice(0, 80), liste = (L, f) => L.map(f).join('\n') || '- none yet';
    yaz(yol('cikti', 'en', 'tekrar.json'), JSON.stringify(tekrar, null, 1));
    yaz(yol('cikti', 'en', 'YASAK.md'), `# Worn-out phrases\n\nUsed too often in the ${n} pieces written so far. Do not use them as openings, and lean on the phrases less.\n\n## Openings\n${liste(bas.slice(0, 40), ([w, v]) => `- ${w} (${v.length})`)}\n\n## Phrases\n${liste(kl, ([k, v]) => `- ${k} (${v})`)}\n`);
  }
  console.log(`${DIL[dil]}: ${yazili} packets, ${n} pieces read. Packets with errors: ${Object.keys(hatali).length}. Repeating pieces: ${Object.keys(tekrar).length}.`);
  return { n, yazili, hatali, tekrar };
}

module.exports = { paket, hepsi, sade, kelime, metinDenet, etkiler, diyalog, kayit, uyarla };
if (require.main === module) {
  const a = process.argv[2], dil = process.argv[3] || 'en';
  if (!a || !DIL[dil]) { console.log(`Usage: node araclar/denetle.js HD-0001 [${Object.keys(DIL).join('|')}]  or  --hepsi [language]`); process.exit(1); }
  if (a === '--hepsi') { hepsi(dil); process.exit(0); }
  const r = paket(a, dil); if (r.yok) { console.log(`${a} ${dil}: ${r.yok}`); process.exit(1); }
  for (const [id, x] of Object.entries(r.S)) { for (const h of x.H) console.log(`ERROR ${id}: ${h}`); for (const u of x.U) console.log(`warning ${id}: ${u}`); }
  console.log(r.hata ? `${a} ${dil}: ERRORS in ${r.hata} pieces, fix them and check again.` : `${a} ${dil}: CLEAN (${r.P.length} pieces)`); process.exit(r.hata ? 1 : 0);
}
