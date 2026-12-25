// 53.000 parçanın her birini tek tek planlar. Aynı tohum, aynı plan.
const { TUR, yol, yaz, dort, zar, paketler, planYolu, fs } = require('./ortak.js');
const O = require('../veri/ortak.js'), V = { han: require('../veri/han.js'), ada: require('../veri/ada.js') };
const r = zar(20260719), TON = [['sıcak', 24], ['gündelik', 26], ['komik', 25], ['acı', 14], ['karanlık', 11]], YUMUSAK = ['sıcak', 'gündelik', 'komik'];
const AILE = { // ilişki: [[cins, yaş, konumu], ...]
  'baba ile yetişkin oğul': [['E', 'yaşlı', 'baba'], ['E', 'genç', 'oğul']], 'anne ile yetişkin kız': [['K', 'yaşlı', 'anne'], ['K', 'genç', 'kız']], 'iki kardeş': [['*', 'orta', 'kardeş'], ['*', 'orta', 'kardeş']], 'iki yetişkin kardeş': [['*', 'orta', 'kardeş'], ['*', 'genç', 'kardeş']],
  'dede ile yetişkin torun': [['E', 'yaşlı', 'dede'], ['*', 'genç', 'torun']], 'nine ile yetişkin torun': [['K', 'yaşlı', 'nine'], ['*', 'genç', 'torun']], 'kayınvalide ile gelin': [['K', 'yaşlı', 'kayınvalide'], ['K', 'genç', 'gelin']], 'kayınpeder ile damat': [['E', 'yaşlı', 'kayınpeder'], ['E', 'genç', 'damat']],
  'amca ile yeğen': [['E', 'orta', 'amca'], ['*', 'genç', 'yeğen']], 'üvey kardeşler': [['*', 'orta', 'üvey kardeş'], ['*', 'orta', 'üvey kardeş']], 'baba ile yetişkin kız': [['E', 'yaşlı', 'baba'], ['K', 'genç', 'kız']],
  'anne ile çocuğu': [['K', 'orta', 'anne'], ['*', 'çocuk', 'çocuğu']], 'baba ile çocuğu': [['E', 'orta', 'baba'], ['*', 'çocuk', 'çocuğu']], 'dede ile torunu': [['E', 'yaşlı', 'dede'], ['*', 'çocuk', 'torunu']], 'nine ile torunu': [['K', 'yaşlı', 'nine'], ['*', 'çocuk', 'torunu']],
  'yolcu çocuk ile han çalışanı': [['*', 'orta', 'han çalışanı'], ['*', 'çocuk', 'yolcunun çocuğu']], 'çırak çocuk ile ustası': [['*', 'orta', 'usta'], ['*', 'çocuk', 'çırak']], 'kardeşler, biri çocuk': [['*', 'genç', 'büyük kardeş'], ['*', 'çocuk', 'küçük kardeş']], 'çocuk ile tanımadığı bir yolcu': [['*', 'yaşlı', 'yolcu'], ['*', 'çocuk', 'başka bir yolcunun çocuğu']],
  'abla ile küçük kardeşi': [['K', 'genç', 'abla'], ['*', 'çocuk', 'küçük kardeş']], 'çocuk ile komşu yetişkin': [['*', 'orta', 'komşu'], ['*', 'çocuk', 'komşunun çocuğu']], 'iki çocuk, yanlarında bir büyük': [['*', 'orta', 'büyük'], ['*', 'çocuk', 'çocuk'], ['*', 'çocuk', 'çocuk']] };
const YASLI = /emekli|yaşlı|son yolculuğu|torununu görmeye|kızını evlendirmeye|gelin adayı/, GENC = /çırak|öğrenci|genç|hamile|yeni evli|nişanlı|küçük evladı|yamağı/;
const YORE = { maden: 'Körocak', deniz: 'Kırkgemi', orman: 'Sağır Orman', soylu: 'Taçkale', devlet: 'Taçkale' };
const COCUGA_UYGUN = /mantar|alet|hayvan|havanın|ekmeğin|harfleri|hesap yapmayı|yüzmeyi|korktuğu|övünme|yemeğin|kelimenin|yardım istemeyi|fırtınayı|kapının|sofrada|özür dilemenin|acele/;
const DUNYA = { han: [['savaş çıkacağı söyleniyor', 5], ['savaş var', 5], ['barış yeni yapıldı', 3], ['kıtlık, her şey pahalı', 5], ['salgın korkusu', 4], ['asker toplanıyor', 3], ['bayram haftası, han tıklım tıklım', 4]], ada: [['kış uzadı, erzak azalıyor', 4], ['bol bir hasat', 3], ['aylardır kayık gelmedi', 3]] };
const DONEM = [['ilk günler: tek ev, eksik her şey', 25], ['yerleşilmiş: düzen kurulmuş, bir iki ev', 45], ['kalabalık: en çok üç ev, birkaç kuşak bir arada', 30]];

function kisi(ev, w, ops = {}) {
  let rol = null, sinif = 'aile';
  if (ops.yas !== 'çocuk') { let H = w.rol; if (ops.sinif) H = H.filter(x => ops.sinif.includes(x.s)); if (ops.degil) H = H.filter(x => !ops.degil.includes(x.s)); if (ops.ad) H = H.filter(x => x.ad === ops.ad); if (ops.cins && ops.cins !== '*') H = H.filter(x => x.c === '*' || x.c === ops.cins); if (ops.yok) H = H.filter(x => !ops.yok.includes(x.ad)); if (ops.temiz) H = H.filter(x => x.s !== 'karanlık' && !/eğlence|cellat|tetikçi|içkici|hırsız/.test(x.ad)); if (ops.yas === 'genç') H = H.filter(x => !YASLI.test(x.ad)); if (ops.yas && ops.yas !== 'genç') H = H.filter(x => !GENC.test(x.ad)); if (ops.yas && ops.yas !== 'yaşlı') H = H.filter(x => !YASLI.test(x.ad)); const s = r.sec(H); rol = s.ad; sinif = s.s; if (s.c !== '*') ops.cins = s.c; }
  const cins = !ops.cins || ops.cins === '*' ? r.sec(['K', 'E']) : ops.cins, yas = ops.yas || (YASLI.test(rol) ? 'yaşlı' : GENC.test(rol) ? 'genç' : r.agir([['genç', 34], ['orta', 42], ['yaşlı', 24]]));
  const [h1, h2] = r.kar(O.huy).slice(0, 2), p = { rol, sinif, cins, yas, konum: ops.konum, huy: [r.sec(h1), r.sec(h2)], hal: r.sec(O.hal) };
  if (yas === 'çocuk') { p.rol = 'çocuk'; p.yil = 5 + Math.floor(r() * 8); p.huy = [r.sec(['meraklı', 'utangaç', 'inatçı', 'neşeli', 'hayalci', 'ciddi', 'yerinde duramayan', 'çekingen', 'cesur', 'alıngan'])]; p.hal = r.sec(['uykulu', 'heyecanlı', 'canı sıkılmış', 'acıkmış', 'küs', 'keyfi yerinde', 'bir şeyi merak ediyor']); }
  else { const a = r.agir(w.ahlak); if (!/sıradan/.test(a)) p.ahlak = a; p.yore = YORE[sinif] && r() < .6 ? YORE[sinif] : r.agir(w.yore); if (r() < .75) p.istek = r.sec(O.istek); }
  return p; }

function kadro(ev, w, g, ops = {}) {
  let tur = g.kadro || 'karma', K = [], ilis; const temiz = ops.cocuk || tur === 'cocuklu';
  if (tur === 'aile' || tur === 'cocuklu') { ilis = r.sec(w.iliski[tur]); K = AILE[ilis].map(([cins, yas, konum]) => kisi(ev, w, { cins, yas, konum, temiz, ...(konum === 'han çalışanı' ? { sinif: ['han'] } : ev === 'han' && yas !== 'çocuk' ? { degil: ['han', 'aile'] } : {}) }));
    if (/kardeş/.test(ilis) && K.length === 2 && tur === 'aile') K[1].yore = K[0].yore; if (tur === 'aile') for (const p of K) p.yore = K[0].yore; }
  else if (tur === 'cift') { ilis = r.sec(w.iliski.cift); const yas = /yaşlı/.test(ilis) ? 'yaşlı' : /yirmi|yıllardır/.test(ilis) ? 'orta' : /yeni evli|nişanlı/.test(ilis) ? 'genç' : r.sec(['genç', 'orta', 'orta']); K = r.kar(['K', 'E']).map(cins => kisi(ev, w, { cins, yas, yok: ['yeni evli', 'nişanlı', 'dul', 'evden kaçmış genç yetişkin', 'kızını evlendirmeye götüren baba', 'gelin adayı aramaya çıkmış anne'] })); }
  else if (tur === 'calisan') { ilis = r.sec(w.iliski.calisan); const n = r() < .7 ? 2 : 3; while (K.length < n) K.push(kisi(ev, w, { sinif: ['han'], yok: K.map(p => p.rol).filter(x => !/garson|eğlence/.test(x)) })); }
  else { const n = ops.n || r.agir([[2, 60], [3, 29], [4, 11]]); ilis = r.sec(w.iliski.karma);
    if (tur === 'han') K.push(kisi(ev, w, { ad: 'hancı' })); else if (tur === 'eglence') K.push(kisi(ev, w, { ad: 'eğlence kızı' })); else K.push(kisi(ev, w, { temiz, ...(g.rolS && r() < .85 ? { sinif: g.rolS } : ev === 'han' ? { degil: ['han'] } : {}) }));
    if (ev === 'han' && K.length < n && r() < .38) K.push(kisi(ev, w, { sinif: ['han'], temiz, yok: ['hancı'] })); while (K.length < n) K.push(kisi(ev, w, { temiz, ...(ev === 'han' ? { degil: ['han'] } : {}) })); }
  if (ops.cocuk) { K = K.slice(0, 2); K.push(kisi(ev, w, { yas: 'çocuk', konum: 'yanlarındaki çocuk' })); }
  return { ilis, K: K.map((p, i) => ({ k: 'ABCDEF'[i], ...p })) }; }

const kosul = (ev, g) => { const k = {}; if (g && /hava/.test(g.g)) { if (r() < .6) k.mevsim = r.sec(O.mevsim); else k.hava = r.sec(O.hava); } else if (r() < .3) { const t = r.sec(['vakit', 'vakit', 'mevsim', 'hava']); k[t] = r.sec(O[t]); } if (r() < (ev === 'han' ? .17 : .1)) k.dunya = r.agir(DUNYA[ev]); if (ev === 'ada') k.donem = r.agir(DONEM); return k; };
const kivil = w => r() < .3 ? r.sec(w.kivilcim) : r.sec(O.kivilcim), ton = (izin, c) => r.agir(TON.filter(t => (!izin || izin.includes(t[0])) && (!c || YUMUSAK.includes(t[0])))), cocuklu = K => K.some(p => p.yas === 'çocuk');
const AGIZ = /karanlık|asker|maden|deniz/, kufur = (ev, sert, K, tn) => { if (cocuklu(K)) return 0; const kat = (sert ? 3 : 1) * (K.some(p => AGIZ.test(p.sinif)) ? 1.5 : 1) * (tn === 'karanlık' ? 1.6 : tn === 'sıcak' ? .7 : 1) * (ev === 'ada' ? .6 : 1); return r.agir([[0, 62 / kat], [1, 16], [2, 12 * Math.sqrt(kat)], [3, 9 * Math.sqrt(kat)]]); };

const kul = new Set(), tek = (a, b) => { const k = a + '|' + b; if (kul.has(k)) return false; kul.add(k); return true; };
function diyalog(ev, w) {
  let g, konu, aci; do { g = r.sec(w.havuz); konu = g.k; g = g.g; aci = r.sec(O.aci); } while (!tek(ev + konu, aci));
  const cocuk = g.c && !g.kadro && r() < (ev === 'han' ? .04 : .13), { ilis, K } = kadro(ev, w, g, { cocuk }), c = cocuklu(K), tn = ton(g.ton, c), boy = r.agir([['kısa', K.length > 2 ? 4 : 17], ['orta', 38], ['uzun', 31], ['anlatı', 17]]), kf = kufur(ev, g.sert, K, tn);
  const G = r.agir(O.gorev.map(x => [x, x[2]])), s = { tur: 'diyalog', grup: g.g, konu, aci, iliski: ilis, kisiler: K, ton: tn, boy, bicim: boy === 'anlatı' ? r.sec(['bir kişi uzun uzun anlatıyor, öbürleri araya giriyor', 'bir kişi uzun uzun anlatıyor, öbürleri araya giriyor', 'hatıra anlatma', 'itiraf', 'haber verme', 'övünme ve sönme']) : r.sec(O.bicim), yer: r.sec(g.yer), gorev: G[0], etki: G[1], son: r.sec(O.son), kivilcim: kivil(w), kufur: kf, ...kosul(ev, g) };
  if (kf > 1) s.tepki = r.sec(O.tepki); if (g.soylenti && ev === 'han') s.gercek = r.agir(O.gercek); return s; }
function dizi(ev, w, no) { // aynı kişiler, üç zaman: bilmiyor, başına geliyor, öğrenmiş (ya da öğrenememiş)
  const c = ev === 'ada' && r() < .22; let d, g; do d = r.sec(O.dizi); while (c && !COCUGA_UYGUN.test(d[0])); const sov = /sövmenin/.test(d[0]);
  do g = r.sec(w.havuz); while (c ? g.g.kadro !== 'cocuklu' : (g.g.kadro === 'cocuklu' || g.g.kadro === 'eglence' || sov && g.g.kadro)); const { ilis, K } = kadro(ev, w, g.g, { n: r() < .7 ? 2 : 3 }), sonuc = r.agir([['öğrenmiş, davranışı değişmiş', 55], ['yanlış bir ders çıkarmış', 20], ['biliyor ama yine yapamıyor', 15], ['kanıtı gördüğü halde inkâr ediyor', 10]]);
  const evre = [['bir gün', 'A bunu henüz bilmiyor. Bu, davranışından ya da sözünden belli oluyor, kimse açıkça söylemek zorunda değil', 'ilişki'], [r.sec(['ertesi gün', 'birkaç gün sonra', 'bir hafta sonra']), 'bilmediği şey başına bir iş açıyor ya da biri ona anlatıyor', 'hatırlar'], [r.sec(['bir mevsim sonra', 'aylar sonra', 'bir yıl sonra']), `A ${sonuc}. Eski güne açıkça ya da üstü kapalı değiniyorlar`, sonuc.startsWith('öğrenmiş') || sonuc.startsWith('yanlış') ? 'öğrenir' : 'hatırlar']];
  const sn = r.kar(O.son), bc = r.kar(O.bicim);
  return evre.map(([zaman, ne, etki], i) => { const tn = ton(g.g.ton, cocuklu(K)); const kf = sov ? [3, 2, 1][i] : kufur(ev, g.g.sert, K, tn); return { tur: 'diyalog', grup: 'öğrenme yolu', dizi: { no, sira: i + 1, zaman, ne }, konu: `A şunu öğrenme yolunda: ${d[0]}`, alan: d[1], ortam: g.k, aci: r.sec(O.aci), iliski: ilis, kisiler: K.map(p => ({ ...p, hal: i ? r.sec(O.hal) : p.hal, istek: i && p.istek ? r.sec(O.istek) : p.istek })).map(p => p.yas === 'çocuk' ? { ...p, hal: 'keyfi yerinde' } : p), ton: tn, boy: r.agir([['orta', 45], ['uzun', 38], ['anlatı', 17]]), bicim: bc[i], yer: r.sec(g.g.yer), gorev: etki === 'öğrenir' ? 'biri bir şey öğrenir ya da yanlış öğrenir' : etki === 'ilişki' ? 'iki kişinin arası değişir' : 'biri bunu unutmayacak', etki, son: sn[i], kivilcim: kivil(w), kufur: kf, ...(kf > 1 ? { tepki: r.sec(O.tepki) } : {}), ...(ev === 'ada' ? { donem: r.sec(DONEM)[0] } : {}) }; }); }
function is(ev, w) {
  let g, t, kv; do { g = r.sec(w.isHavuz); t = g.k; g = g.g; kv = r.sec(O.kivrim); } while ((g.kim === 'çocuk' && /yaralanma|bahse|gizlice|bedeli|saklanır/.test(kv)) || !tek(ev + g.kim + g.yer + t, kv));
  const c = g.kim === 'çocuk', p = c ? kisi(ev, w, { yas: 'çocuk' }) : ev === 'han' && /^(aşçı|garson|temizlikçi|seyis|hancı|ozan|eğlence)/.test(g.kim) ? kisi(ev, w, { ad: g.kim }) : g.kim === 'yaşlı içkici' ? kisi(ev, w, { ad: 'her akşam aynı sandalyede oturan yaşlı içkici' }) : g.kim === 'bir han çalışanı' ? kisi(ev, w, { sinif: ['han'], yok: ['eğlence kızı', 'her akşam aynı sandalyede oturan yaşlı içkici'] }) : g.kim === 'bir zanaatçı' ? kisi(ev, w, { sinif: ['zanaat'] }) : kisi(ev, w, ev === 'han' ? { degil: ['han'] } : {}), k = kosul(ev);
  delete p.istek; return { tur: 'iş', is: t, kivrim: kv, yer: g.yer, kisiler: [{ k: 'A', ...p }], ikinci: /biri |küs|iki kişi|başkasına|usta|birinin/.test(kv), ton: ton(null, c), ...(r() < .4 ? { kivilcim: kivil(w) } : {}), ...k }; }
function olay(ev, w) {
  let o, a; do { o = r.sec(w.olay); a = r.sec(O.aci); } while (!tek(ev + 'olay' + o, a)); const c = /çocuk|doğum/.test(o), sevda = /evlilik|aldatma|nişanlı|çift|aynı kişiyi/.test(o), n = r.agir([[3, 50], [4, 35], [5, 15]]), K = []; if (ev === 'han') K.push(kisi(ev, w, { sinif: ['han'], temiz: c })); while (K.length < n) K.push(kisi(ev, w, { temiz: c, ...(ev === 'han' && r() < .75 ? { degil: ['han'] } : {}) }));
  if (sevda) for (const p of K) if (p.yas === 'çocuk') p.yas = 'genç'; const tn = ton(null, c && !/ölüm/.test(o)); return { tur: 'olay', olay: o, aci: a, kisiler: K.map((p, i) => ({ k: 'ABCDEF'[i], ...p })), ton: tn, yer: ev === 'han' ? r.sec(['salon', 'salon', 'salon', 'ahır', 'bahçe', 'mutfak', 'kapı önü', 'üst kat']) : r.sec(['evin önü', 'ev içi', 'kıyı', 'iskele', 'tarla', 'bahçe', 'tepe']), kufur: kufur(ev, false, K, tn), soru: r() < .16, kivilcim: kivil(w), ...kosul(ev) }; }
function zincir(w, no) {
  let h, y; do { h = r.sec(w.haber); y = r.sec(O.aci); } while (!tek('haber' + h[1], y)); const tuhaf = /ışık|ses|reng|heykel|kehanet|vuruş|yağmur|ayak izi|mürettebat|konuşmayan|gördüğü|çan /.test(h[1]), soy = tuhaf || r() < .3, gercek = soy ? r.agir(tuhaf ? O.gercek : O.gercek.slice(0, 4)) : 'haber doğru, ama ağızdan ağıza değişiyor';
  const kv = kivil(w); return w.asama.map((a, i) => ({ tur: 'haber', zincir: no, asama: a, kaynak: h[0], tohum: h[1], yorum: y, gercek, anlatan: kisi('han', w, { degil: ['han'] }), kivilcim: kv, ton: r.agir(TON) })); }

fs.rmSync(yol('plan'), { recursive: true, force: true });
const say = {}; const ek = (a, b) => { ((say[a] ??= {})[b] ??= 0); say[a][b]++; };
for (const [ev, w] of Object.entries(V)) { w.havuz = w.konu.flatMap(g => g.t.map(k => ({ g, k }))); w.isHavuz = w.is.flatMap(g => g.t.map(k => ({ g, k }))); }
for (const [t, [ev, , toplam, boy]] of Object.entries(TUR)) { const w = V[ev]; let no = 0, zn = 0, dn = 0;
  for (let p = 1; no < toplam; p++) { const n = Math.min(boy, toplam - no); let L = [];
    if (t[1] === 'D') { const d = [dizi(ev, w, ++dn), dizi(ev, w, ++dn)]; while (L.length < n - 6) L.push(diyalog(ev, w)); L.splice(6, 0, ...d[0]); L.splice(16, 0, ...d[1]); }
    else if (t === 'HB') while (L.length < n) L.push(...zincir(w, ++zn)); else while (L.length < n) L.push(t[1] === 'G' ? is(ev, w) : olay(ev, w));
    L = L.map(s => ({ id: `${t}-${String(++no).padStart(5, '0')}`, ...s })); yaz(planYolu(`${t}-${dort(p)}`), L);
    for (const s of L) { ek(t + ' ton', s.ton); if (s.boy) ek(t + ' boy', s.boy); if (s.kufur !== undefined) ek(t + ' küfür', s.kufur); for (const q of s.kisiler || []) { ek(t + ' cins', q.cins); ek(t + ' yaş', q.yas); ek(t + ' rol', q.rol); if (q.ahlak) ek(t + ' ahlak', q.ahlak); } } } }
yaz(yol('plan', 'ozet.json'), say);
for (const [k, v] of Object.entries(say)) { const e = Object.entries(v).sort((a, b) => b[1] - a[1]); console.log(k + ':', / rol/.test(k) ? `${e.length} tür, en çok ${e.slice(0, 3).map(x => x.join(' '))}, en az ${e.slice(-3).map(x => x.join(' '))}` : e.map(x => x.join(' ')).join(', ')); }
console.log('Paket:', paketler().length, 'Parça:', Object.values(TUR).reduce((a, x) => a + x[2], 0));
