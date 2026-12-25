// başlamış bir hikâyenin devamı: yeni olaylardan önce gelir
const HIKAYE = new Set(['barış', 'küs-derin', 'sert-iz', 'dur', 'göz-yum', 'zorba-iz', 'zorba-son', 'görülme', 'dedikodu', 'kaçamak-son', 'itiraf', 'vicdan', 'iz-sür', 'söz-son', 'borç-son', 'içki-iz', 'içki-son', 'geçmiş', 'inşaat-yarım', 'taşınma', 'aile-karşı', 'geride', 'alacaklı', 'mektup', 'masal', 'boşanma', 'eş-soğuk', 'iftira', 'yara-iyi', 'kaçamak', 'cinayet', 'anıt']);
// Ada: durum, takvim, ekonomi, ilişki ve hafıza. Olaylar olaylar.js içindedir.
class Ada {
  constructor(tohum) {
    this.tohum = tohum; this.z = new Zar(tohum); this.gun = 0; this.herkes = []; this.R = {}; this.gunluk = []; this.nesne = []; this.ev = []; this.olgu = []; this.iplik = []; this.durul = 0; this.iz = []; this.kul = {}; this.erzak = 0; this.odun = 0; this.tarla = 0; this.gelenek = []; this.hayvan = null; this.sonYil = -1; this.kisSert = .5; this.sayac = {};
    this.basla();
  }
  k(i) { return i == null ? null : this.herkes[i]; }
  // ---- takvim ----
  get mevsim() { return Math.floor(this.gun / 7) % 4; } get yil() { return Math.floor(this.gun / 28); } get mgun() { return Math.floor(this.gun) % 7; }
  ne(d) {                                // "iki bahar önce", "geçen kış", "dün"
    const f = this.gun - d; if (f < 1) return 'bugün'; if (f < 2) return 'dün'; if (f < 7) return `${SAYI[Math.floor(f)]} gün önce`; const a = Math.floor(d / 7), b = Math.floor(this.gun / 7), n = b - a, m = MEVSIM[((a % 4) + 4) % 4]; if (n === 0) return `bu ${m}`; const k = n % 4 ? Math.floor(n / 4) + 1 : n / 4; return k === 1 ? `geçen ${m}` : `${SAYI[k] || k} ${m} önce`;
  }
  ilk(s) { return s[0].toLocaleUpperCase('tr') + s.slice(1); }
  yas(p) { return this.gun - p.dogum; } donem(p) { const y = this.yas(p); return y < YAS.bebek ? 'bebek' : y < YAS.cocuk ? 'çocuk' : y < YAS.genc ? 'genç' : y < YAS.yetiskin ? 'yetişkin' : 'yaşlı'; }
  yet(p) { return this.yas(p) >= YAS.genc; } cocuk(p) { return this.yas(p) < YAS.cocuk; } bebek(p) { return this.yas(p) < YAS.bebek; } yasli(p) { return this.yas(p) >= YAS.yetiskin; } konusur(p) { return this.yas(p) >= 5; }
  get burada() { return this.herkes.filter(p => !p.olum && p.yer === 'ada'); } get sag() { return this.herkes.filter(p => !p.olum && p.yer !== 'gitti'); }
  // ---- akrabalık ----
  hisim(a, b) { return !a || !b || a === b || this.kardesEk?.[a.id + '-' + b.id] || this.kardesEk?.[b.id + '-' + a.id] || this.ortak(a, b, 3, 2) || this.ortak(a, b, 2, 3); }
  ortak(a, b, n, m) { const B = this.soy(b, m); return this.soy(a, n).some(x => B.includes(x)); }
  soy(p, n) { const r = [p.id]; if (n) for (const q of [p.ana, p.baba, p.ozbaba]) if (q != null) r.push(...this.soy(this.k(q), n - 1)); return r; }
  kardes(a, b) { return a !== b && (this.kardesEk?.[a.id + '-' + b.id] || this.kardesEk?.[b.id + '-' + a.id] || (a.ana != null && a.ana === b.ana) || (a.baba != null && a.baba === b.baba)); }
  cocuklari(p) { return this.herkes.filter(q => q.ana === p.id || q.baba === p.id); } anaBaba(p) { return [this.k(p.ana), this.k(p.baba)].filter(Boolean); }
  // soyu bu adada kaç kişiyle sürüyor: son temsilci kolay kolay gitmez
  soyu(p) { const u = q => [q.ana, q.baba].filter(x => x != null).flatMap(x => [x, ...u(this.k(x))]), A = new Set([p.id, ...u(p)]); return this.sag.filter(q => q !== p && [q.id, ...u(q)].some(x => A.has(x))).length; }
  bag(a, b) {                            // b, a'nın nesi olur
    if (a.es === b.id) return b.cins === 'k' ? 'karısı' : 'kocası'; if (a.ana === b.id) return 'annesi'; if (a.baba === b.id) return 'babası'; if (b.ana === a.id || b.baba === a.id) return b.cins === 'k' ? 'kızı' : 'oğlu'; if (this.kardes(a, b)) return b.dogum < a.dogum ? (b.cins === 'k' ? 'ablası' : 'ağabeyi') : 'kardeşi';
    for (const q of this.anaBaba(a)) if (this.anaBaba(q).includes(b)) return b.cins === 'k' ? 'ninesi' : 'dedesi'; for (const q of this.anaBaba(b)) if (this.anaBaba(q).includes(a)) return 'torunu'; return null;
  }
  // ---- ilişki: yönlü ----
  r(a, b) {
    const k = a.id * 1000 + b.id; let r = this.R[k]; if (!r) { const y = !!this.bag(a, b), o = (this.uyum(a, b) - .5) * .5; r = this.R[k] = { sevgi: sin((y ? .5 : .12) + o, -1), guven: sin((y ? .55 : .3) + o * .6 - (a.oz.kuruntu - .5) * .3), saygi: .4, cek: 0, hinc: 0, korku: 0, kus: 0, son: this.gun }; } return r;
  }
  uyum(a, b) { let s = 0; for (const k of ['titiz', 'nese', 'para', 'gelenek', 'enerji', 'durust', 'ozgur', 'merak']) s += Math.abs(a.oz[k] - b.oz[k]); return sin(1.05 - s / 8 * 1.9); }
  hinc(a, b, m, i, hn) { if (a === b || a.olum) return; const r = this.r(a, b); r.hinc = sin(r.hinc + m * (.6 + a.oz.hassas * .5 + a.oz.kin * .5)); r.sevgi = sin(r.sevgi - m * .45, -1); r.guven = sin(r.guven - m * .4); if (i) this.ani(a, { b: b.id, i, g: -m, hn }); }
  isin(a, b, m, i, hn) { if (a === b || a.olum) return; const r = this.r(a, b); r.sevgi = sin(r.sevgi + m, -1); r.guven = sin(r.guven + m * .6); r.hinc = sin(r.hinc - m * .7); if (i) this.ani(a, { b: b.id, i, g: m, hn }); }
  // ---- duygu ve hafıza ----
  duy(p, ad, g, neden, kim) { if (p.olum) return; const v = p.duygu.find(d => d.ad === ad && d.kim === kim?.id); if (v) { v.g = sin(v.g + g * .7); v.neden = neden || v.neden; } else p.duygu.push({ ad, g: sin(g), neden, kim: kim?.id, gun: this.gun }); }
  his(p, ad) { let m = 0; for (const d of p.duygu) if (d.ad === ad && d.g > m) m = d.g; return m; }
  hal(p) { let s = (p.oz.nese - .5) * .5 + (p.oz.iyimser - .5) * .25; for (const d of p.duygu) s += ({ sevinç: .7, huzur: .5, gurur: .4, umut: .4, aşk: .5 }[d.ad] || -.6) * d.g; return sin(s - (1 - p.sag) * .5, -1); }
  // i: -i hâlinde anlatılabilen isim ("yalanını"), hn: başkasına anlatılacak tam cümle
  ani(p, o) { if (p.olum || this.yas(p) < 4) return; p.hatira.push({ gun: this.gun, b: null, g: 0, ...o, guc: Math.abs(o.g || .3) * (.7 + p.oz.hassas * .6), id: this.gunluk.length }); if (p.hatira.length > 60) { p.hatira.sort((a, b) => b.guc - a.guc); p.hatira.length = 45; } }
  enAni(p, f) { let m = null; for (const h of p.hatira) if (f(h) && (!m || h.guc > m.guc)) m = h; return m; }
  yarala(p, ad, m) { if (p.yara.some(y => y.ad === ad)) return; p.yara.push({ ad, gun: this.gun }); for (const k in m) p.oz[k] = sin(p.oz[k] + m[k], .03, .97); }
  degis(p, k, m) { p.oz[k] = sin(p.oz[k] + m, .03, .97); }
  // ---- günlük ----
  de(key, a) { const u = this.kul[key] ??= a.map(() => 0); while (u.length < a.length) u.push(0); const m = Math.min(...a.map((_, i) => u[i])), s = a.map((_, i) => i).filter(i => u[i] === m), i = this.z.sec(s); u[i]++; const t = a[i]; return typeof t === 'function' ? t() : t; }
  yaz(lv, txt, kim, o = {}) {
    const e = { id: this.gunluk.length, gun: this.gun, lv, txt, kim: [...new Set(kim.filter(Boolean).map(p => p.id))], tur: o.tur || '', neden: o.neden || [], ip: o.ip?.id ?? null }; this.gunluk.push(e); if (o.tur) this.sayac[o.tur] = (this.sayac[o.tur] || 0) + 1; this.durul = Math.min(1.4, this.durul + [0, .06, .32, .75][lv]); this.iz.push({ gun: this.gun, tur: o.tur, kim: e.kim, lv }); return e;
  }
  // tekrar bekçisi: aynı tür ve aynı kişiler yakında yaşandıysa olasılık düşer
  yeni(tur, kim, yar = 24) { let c = 0; const ids = kim.filter(Boolean).map(p => p.id); for (let i = this.iz.length - 1; i >= 0; i--) { const e = this.iz[i], f = this.gun - e.gun; if (f > 130) break; if (e.tur !== tur) continue; const same = ids.length && ids.every(x => e.kim.includes(x)); c += Math.pow(.5, f / (same ? yar * 2.2 : yar)) * (same ? 3 : .8); } return 1 / (1 + c * c * 1.3 + c); }
  ip(tur, kim, o = {}) { const t = { id: this.iplik.length, tur, kim: kim.map(p => p.id), bas: this.gun, as: 0, son: this.gun, acik: true, ...o }; this.iplik.push(t); return t; }
  ipler(tur, p) { return this.iplik.filter(t => t.acik && t.tur === tur && (!p || t.kim.includes(p.id))); }
  bilgi(tur, o) { const f = { id: this.olgu.length, tur, gun: this.gun, ...o }; this.olgu.push(f); return f; } ogren(p, f, kim) { if (!p.olum && !(f.id in p.bilir)) p.bilir[f.id] = { gun: this.gun, kim: kim?.id }; } biliyor(p, f) { return f.id in p.bilir; }
  // ---- kuruluş ----
  adVer(p, anilan) { const kul = new Set(this.herkes.map(q => q.isim)); if (anilan && !this.herkes.some(q => q !== p && !q.olum && q.isim === anilan.isim)) { p.isim = anilan.isim; p.anilan = anilan.id; return; } const l = AD[p.cins].filter(a => !kul.has(a)); p.isim = l.length ? this.z.sec(l) : this.z.sec(AD[p.cins].filter(a => !this.herkes.some(q => !q.olum && q.isim === a))); }
  yeniInsan(o) { const p = new Insan(this, o); this.herkes.push(p); this.adVer(p, o.anilan); if (this.yet(p)) this.meslek(p); if (o.gecmis !== false && this.yet(p)) this.gecmis(p); return p; }
  meslek(p) { const z = p.oz, L = [['çiftçi', .6 + z.sabir * .4 + z.gelenek * .3], ['balıkçı', .3 + z.sabir * .5 + (1 - z.nese) * .3 + z.ozgur * .2], ['marangoz', .35 + z.titiz * .7], ['oduncu', .3 + z.enerji * .5 + z.ozgur * .3], ['fırıncı', .3 + z.comert * .5 + z.titiz * .2], ['çoban', .2 + z.hayal * .5 + z.ozgur * .4], ['şifacı', .1 + z.merhamet * .5 + z.merak * .5], ['dokumacı', .3 + z.sabir * .3 + z.titiz * .3]]; const v = this.burada.filter(q => q !== p).map(q => q.is); p.is = this.z.agir(L.map(([a, w]) => [a, w ** 2 * (v.includes(a) ? .15 : 1)])); p.beceri[p.is] = this.z.a(.3, .6); if (!p.hayal) p.hayal = this.hayalSec(p); }
  hayalSec(p) { const z = p.oz; return this.z.agir([['kendi evini yapmak', .5 + z.ozgur * .5 + z.para * .4], ['şehirde yaşamak', z.ozgur * z.merak * 1.3], ['kalabalık bir aile kurmak', z.aile * 1.1], ['adada bir iz bırakmak', z.itibar * .9], ['denizi görmek', z.hayal * z.merak * 1.2], ['kimseye muhtaç olmamak', z.gurur * z.hesap * 1.3], ['büyük bir bahçe', .3 + (1 - z.ozgur) * .5], ['bir saz öğrenmek', z.hayal * z.nese], ['affedilmek', p.yara.some(y => y.ad === 'pişmanlık') ? 1.5 : 0]].map(([a, w]) => [a, w * w])); }
  gecmis(p) { const z = this.z, y = z.sec([['açlık', 'Çocukken aç bir kış geçirmiş', { para: .15, hesap: .15 }], ['terk edilme', 'Annesi bir sabah gitmiş, dönmemiş', { kuruntu: .18, aile: .1 }], ['sert ev', 'Babasının eli ağırmış', { hassas: .1, kuruntu: .1 }], ['su', 'Kardeşini bir gölde kaybetmiş', { merhamet: .1 }], ['ihanet', 'En yakın arkadaşı onu dolandırmış', { kuruntu: .2 }], null, null, null]); if (y) { this.yarala(p, y[0], y[2]); p.gecmisi = y[1] + '.'; } }
  basla() {
    const z = this.z; const plan = z.agir([[[8], .35], [[6, 3], .45], [[5, 3, 2], .2]]); plan.forEach((o, i) => this.evKur(['Taş Ev', 'Dere Evi', 'Tepe Evi'][i], null, o)); const iki = plan.length > 1 ? 1 : 0; const yas = (a, b) => -z.a(a, b);
    const A = this.yeniInsan({ cins: 'e', dogum: yas(30, 37), ev: 0, koken: 'kurucu' }), B = this.yeniInsan({ cins: 'k', dogum: yas(30, 35), ev: 0, koken: 'kurucu' }); this.evlendir(A, B); const c = this.yeniInsan({ dogum: yas(5, 9), ana: B.id, baba: A.id, ev: 0, koken: 'kurucu' });
    const D = this.yeniInsan({ dogum: yas(76, 83), ev: 0, koken: 'kurucu' }); if (z.olur(.5)) A.ana = null; const kim = z.olur(.5) ? A : B; D.cins === 'k' ? kim.ana = D.id : kim.baba = kim.ozbaba = D.id; D.omur = this.yas(D) + z.a(9, 24);
    const F = this.yeniInsan({ cins: 'e', dogum: yas(25, 31), ev: iki, koken: 'kurucu' }), G = this.yeniInsan({ cins: 'k', dogum: yas(25, 30), ev: plan.length > 2 ? 2 : iki, koken: 'kurucu' }); if (z.olur(.35)) this.evlendir(F, G); else G.ev = 0;
    this.kurucu = this.herkes.map(p => p.id);
    // senin ilk gün koydukların
    const kose = ['kapının önüne', 'göletin kıyısına', 'ağacın altına', 'ocağın yanına', 'pencerenin dibine', 'yolun kenarına', 'kuyunun başına'];
    for (const [ad, i, tip] of z.kar([['raf', 'rafı', 'iç'], ['bank', 'bankı', 'dış'], ['çit', 'çiti', 'dış'], ['masa', 'masayı', 'iç'], ['fener direği', 'fener direğini', 'dış'], ['sandık', 'sandığı', 'iç'], ['tavuk kümesi', 'kümesi', 'dış'], ['merdiven', 'merdiveni', 'iç']]).slice(0, 6)) this.esya({ ad, i, tip, yapan: null, renk: z.sec(['yeşil', 'mavi', 'kırmızı', 'sarı', 'ham tahta', 'beyaz']), yer: z.sec(kose) });
    this.erzak = 6 * 9; this.odun = 16; this.kisSert = z.a(.2, .9); for (const p of this.herkes) for (const q of this.herkes) if (p !== q) { const r = this.r(p, q); r.sevgi = sin(r.sevgi + .1, -1); r.guven = sin(r.guven + .1); }
  }
  get evler() { return this.ev.filter(e => !e.yok); }
  get bosYer() { return YER.oda - this.evler.reduce((s, e) => s + e.oda, 0); }
  evKur(ad, yapan, oda = 3) { this.enEv = Math.max(this.enEv || 0, this.evler.length + 1); this.ev.push({ id: this.ev.length, ad, yapan: yapan?.id ?? null, gun: this.gun, oda, boy: [[this.gun, oda]], yuva: [0, 1, 2].find(y => !this.evler.some(e => e.yuva === y)) ?? 0, cati: this.z.a(.6, 1) }); return this.ev.length - 1; }
  esya(o) { const n = { id: this.nesne.length, gun: this.gun, var: true, saglam: 1, dert: {}, bag: {}, ...o }; this.nesne.push(n); return n; }
  evlendir(a, b) { a.es = b.id; b.es = a.id; const x = this.r(a, b), y = this.r(b, a); for (const r of [x, y]) { r.sevgi = Math.max(r.sevgi, .55); r.cek = Math.max(r.cek, .6); r.guven = Math.max(r.guven, .55); } if (b.ev != null && a.ev == null) a.ev = b.ev; else b.ev = a.ev; a.evGun = b.evGun = this.gun; }
  evde(i) { return this.burada.filter(p => p.ev === i); }
  // ---- bir gün ----
  gunIlerle() {
    this.gun++; const z = this.z; this.durul *= .8; if (this.mgun === 0) this.mevsimBasi(); this.ekonomi();
    for (const p of this.herkes) if (!p.olum && p.yer !== 'gitti') { p.duygu = p.duygu.filter(d => (d.g *= { yas: .955, aşk: .985, sevinç: .8, utanç: .92, suç: .985, öfke: .78 + p.oz.kin * .15, özlem: .96, korku: .93 }[d.ad] || .88) > .05); for (const h of p.hatira) h.guc *= .9965 + p.oz.kin * .002; p.hatira = p.hatira.filter(h => h.guc > .06); if (p.sag < 1 && !p.hasta) p.sag = Math.min(1, p.sag + .06); }
    this.yakinlik(); const L = []; for (const f of OLAY) f(this, L); this.isle(L);
  }
  isle(L) {
    const son = (lv, g) => { let c = 0; for (let i = this.iz.length - 1; i >= 0 && this.gun - this.iz[i].gun < g; i--) if (this.iz[i].lv === lv) c++; return c; }, k1 = son(1, 6), k2 = son(2, 7), bugun = this.iz.filter(e => e.gun === this.gun).length; let n = bugun;
    for (const c of this.z.kar(L)) {
      let h = c.h; if (HIKAYE.has(c.tur)) { h *= 2.2 * this.yeni(c.tur, c.kim, 7) * (1 - .4 * Math.min(1, this.durul)); if (n >= 2) h *= .3; } else if (!c.zor) { h *= this.yeni(c.tur, c.kim, c.yar); if (c.lv === 1) h *= (1 - .55 * Math.min(1, this.durul)) * (k1 >= 4 ? .12 : k1 >= 3 ? .5 : 1); else h *= c.lv === 2 ? (1 - Math.min(.8, this.durul * .75)) * (k2 >= 2 ? .15 : 1) : 1 - Math.min(.9, this.durul); if (n >= 2) h *= .15; }
      if (this.z.r() >= h) continue; if (c.kim.some(p => p && (p.olum || p.yer === 'gitti')) || (c.sart && !c.sart())) continue; const o = this.gunluk.length; c.yap(); if (this.gunluk.length > o) n++;
    }
  }
  mevsimBasi() { const m = this.mevsim, z = this.z; if (m === 0) { this.hava = z.agir([['iyi', 3], ['kurak', 1], ['yağışlı', 1.4], ['bereketli', 1]]); this.tarla = 0; } if (m === 2) this.kisSert = sin(z.n(.5, .25), .05, 1); this.firtina = 0; }
  ekonomi() {
    const b = this.burada, z = this.z, m = this.mevsim, c = b.filter(p => this.yas(p) > 17 && !p.hasta && !this.yasli(p)), em = c.reduce((s, p) => s + .55 + p.oz.enerji * .55 + (p.is === 'çiftçi' ? .5 : 0), 0) + b.filter(p => this.yasli(p) && !p.hasta).length * .3, agiz = b.reduce((s, p) => s + (this.cocuk(p) ? .55 : 1), 0);
    if (m === 0 && this.mgun > 1) this.tarla += em * .24; if (m === 1) this.tarla += em * .07 * (this.hava === 'kurak' ? .4 : 1); if (m === 2 && this.mgun < 4) this.erzak += this.tarla * 26 * { iyi: 1, kurak: .5, yağışlı: .85, bereketli: 1.35 }[this.hava || 'iyi'] / 4.6;
    this.erzak += Math.min(agiz * [.45, .65, .5, .22][m], em * [.42, .55, .45, .2][m]) - agiz; if (this.erzak < 0) { this.aclik = Math.min(8, (this.aclik || 0) + 1); this.erzak = 0; } else this.aclik = Math.max(0, (this.aclik || 0) - 2); this.erzak = Math.min(this.erzak, agiz * 30);
    this.odun = Math.min(40, this.odun + em * [.36, .36, .68, .15][m] - (m === 3 ? 1.5 + this.kisSert * 2.6 : .7) * (.4 + .1 * b.length)); if (this.odun < 0) { this.odun = 0; this.soguk = (this.soguk || 0) + 1; } else this.soguk = 0;
    for (const e of this.ev) e.cati = Math.max(0, e.cati - .0025 - (m === 3 ? .004 * this.kisSert : 0));
  }
  yakinlik() {                           // günlük temas: sevgi yavaş oturur, hınç huya göre söner
    const b = this.burada; for (const p of b) for (const q of b) if (p !== q) { const r = this.r(p, q), ayni = p.ev === q.ev, u = this.uyum(p, q) + (p.es === q.id ? .04 : this.bag(p, q) ? .12 : 0) - .47; r.sevgi = sin(r.sevgi + u * (ayni ? .011 : .005) - r.hinc * .008, -1); r.sevgi *= .9985; r.hinc = Math.max(0, r.hinc - .002 - (1 - p.oz.kin) * .007 - Math.max(0, r.sevgi) * .004); r.guven = sin(r.guven + (r.hinc < .1 ? .002 : 0)); r.korku *= .985; if (r.kus && !this.yakin(p, q)) r.kus = 0; }
  }
  yakin(p, q) { return p.yer === 'ada' && q.yer === 'ada'; }
  olur(p, tur, txt, o = {}) {            // ölüm ve ardından kalanlar
    if (p.olum) return; p.olum = { gun: this.gun, tur }; const e = this.yaz(3, txt, [p, ...(o.kim || [])], { tur: 'ölüm:' + tur, neden: o.neden }); p.olum.not = e.id; const es = this.k(p.es); for (const q of this.herkes) if (!q.olum && q !== p && q.yer !== 'gitti' && !this.bebek(q)) { const r = this.r(q, p), y = Math.max(0, r.sevgi); if (y > .15) { this.duy(q, 'yas', .35 + y * .6, p.isim + ' öldü', p); this.ani(q, { b: p.id, i: `${NIN(p)} ölümünü`, g: -.7 - y * .4, tur: 'kayıp' }); } if (r.kus || r.hinc > .45) { if (y > 0 || q.oz.merhamet > .55) { this.duy(q, 'suç', .4 + q.oz.merhamet * .3, `${ILE(p)} küs ayrılmak`, p); this.yarala(q, 'pişmanlık', { inat: -.08, merhamet: .06 }); } } }
    if (es && !es.olum) { es.es = null; es.eskiEs.push(p.id); es.dulGun = this.gun; } for (const t of this.iplik) if (t.acik && t.kim.includes(p.id) && !t.olunceKalir) t.acik = false; if (this.cocuk(p)) for (const a of this.anaBaba(p)) if (!a.olum) this.yarala(a, 'evlat acısı', { nese: -.2, hassas: .1 }); for (const c of this.cocuklari(p)) if (!c.olum && this.cocuk(c)) this.yarala(c, 'erken kayıp', { nese: -.12, kuruntu: .1 }); p.ozet = null; return e;
  }
}
const gunSay = (S, n) => { for (let i = 0; i < n; i++) S.gunIlerle(); return S; };
