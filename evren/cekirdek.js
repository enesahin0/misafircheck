// Evren çekirdeği: rastgelelik, Türkçe ekler, takvim, insan modeli. Görüntüden bağımsızdır.
const GUN = { mevsim: 7, yil: 28 };
const YAS = { bebek: 3.5, cocuk: 17.5, genc: 24.5, yetiskin: 77 };
const MEVSIM = ['bahar', 'yaz', 'güz', 'kış'];
// Adanın yeri sınırlı: en çok üç ev, bütün evlerin odaları toplamı da sabit (bir büyük ev ya da birkaç küçük)
const YER = { ev: 3, oda: 12 };
const SAYI = ['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz', 'on', 'on bir', 'on iki', 'on üç', 'on dört', 'on beş'];

// 24 özellik, 0..1. [mizaç | karakter | değer | düşünme]
const OZ = {
  sabir: ['sabırsız', 'sabırlı'], cesaret: ['ürkek', 'gözü pek'], nese: ['ağırbaşlı', 'neşeli'], hassas: ['kalın derili', 'alıngan'], enerji: ['tembel', 'yerinde duramaz'],
  durust: ['kolay yalan söyler', 'dürüst'], gurur: ['alçakgönüllü', 'gururlu'], comert: ['eli sıkı', 'cömert'], kiskanc: ['kıskanmaz', 'kıskanç'], inat: ['uysal', 'inatçı'], titiz: ['dağınık', 'titiz'], merhamet: ['katı yürekli', 'merhametli'],
  aile: ['ailesine uzak', 'ailesine düşkün'], ozgur: ['köküne bağlı', 'özgürlüğüne düşkün'], para: ['mala aldırmaz', 'mal canlısı'], itibar: ['el âlemi takmaz', 'itibarına düşkün'], gelenek: ['yeniliğe açık', 'eski usulcü'],
  kuruntu: ['içi rahat', 'kuruntulu'], iyimser: ['karamsar', 'iyimser'], hesap: ['hesapsız', 'hesapçı'], durtu: ['kendini tutar', 'dürtüsel'], kin: ['çabuk unutur', 'kinci'], hayal: ['ayakları yerde', 'hayalci'], merak: ['meraksız', 'meraklı']
};
// kişiyi ilginç kılan çelişkiler: [özellik, yön, özellik, yön, cümle]
const CELISKI = [
  ['comert', 1, 'gurur', 1, 'Herkese yardım eder ama kendisi zorda kalınca kimseye söylemez.'], ['ozgur', 1, 'aile', 1, 'Gitmek ister, bırakamaz.'], ['nese', 1, 'hassas', 1, 'En çok o güler, en çabuk da o kırılır.'],
  ['durust', 1, 'durtu', 1, 'Doğruyu söyler, hep de yanlış zamanda.'], ['merhamet', 1, 'inat', 1, 'Yüreği yumuşaktır, sözünden dönmez.'], ['cesaret', 1, 'kuruntu', 1, 'Fırtınaya çıkar, akşam kapıyı üç kere yoklar.'],
  ['kin', 1, 'merhamet', 1, 'Unutmaz ama kıyamaz da.'], ['titiz', 1, 'enerji', -1, 'Dağınıklığa dayanamaz, toplamaya da üşenir.'], ['para', 1, 'merhamet', 1, 'Verirken içi gider, vermezse uyuyamaz.'], ['hayal', 1, 'cesaret', -1, 'Büyük şeyler kurar, ilk adımı atamaz.'],
  ['itibar', 1, 'durust', -1, 'İyi biri gibi görünmek için yalan söyler.'], ['sabir', 1, 'kin', 1, 'Bekler. Çok uzun bekleyebilir.'], ['gelenek', 1, 'merak', 1, 'Eskiye sarılır ama yeniyi gizlice dener.'], ['hassas', 1, 'gurur', 1, 'Kırıldığını asla belli etmez.'],
  ['iyimser', 1, 'hesap', -1, 'Her şeyin yoluna gireceğine inanır, hiçbir şeyi hazırlamaz.'], ['sabir', -1, 'aile', 1, 'En çok sevdiklerine bağırır.'], ['kiskanc', 1, 'gurur', 1, 'Kıskanır, kıskandığını da inkâr eder.'], ['nese', -1, 'merhamet', 1, 'Yüzü asıktır, eli açıktır.'], ['ozgur', 1, 'gelenek', 1, 'Kendi yolunu ister, dedesinin yolundan sapmayı da ayıp sayar.'], ['hesap', 1, 'hayal', 1, 'Hayallerini bile defterine yazar.']
];
const AD = {
  k: 'Halime Elif Zehra Ayşe Fatma Emine Hatice Gülsüm Meryem Zeynep Nazlı Hacer Safiye Sultan Döne Kezban Melek Nergis Leyla Şerife Cemile Rabia Esma Hanife Feride Naciye Sabiha Münevver Perihan Saadet Türkan Ümmühan Yeter Zübeyde Asiye Behiye Gülbahar İklime Makbule Nuriye Remziye Suna Selvi Songül Aliye Dilber Fidan Güllü Hürü Menekşe'.split(' '),
  e: 'Rüstem Temel Bekir Hasan Hüseyin Ali Osman Yusuf İsmail Kerem Musa Davut Halil İbrahim Mustafa Cemal Kemal Nuri Salih Süleyman Veli Yakup Ziya Ramazan Recep Şaban Dursun Satılmış Cafer Durmuş Emin Fikri Galip Haydar Kadir Mahmut Niyazi Rıza Sadık Tahsin Vahit Yaşar Zeki Adem Arif Celal Duran Eyüp Ferhat Hamza'.split(' ')
};

// ---- Türkçe ekler ----
const SESLI = 'aeıioöuü'; const kucuk = s => String(s).toLocaleLowerCase('tr');
const son = s => { const k = kucuk(s); if (/^(cemal|kemal|celal)$/.test(k)) return 'e'; for (let i = k.length - 1; i >= 0; i--) if (SESLI.includes(k[i])) return k[i]; return 'e'; };
const iki = s => 'aıou'.includes(son(s)) ? 'a' : 'e'; const dort = s => ({ a: 'ı', ı: 'ı', o: 'u', u: 'u', e: 'i', i: 'i', ö: 'ü', ü: 'ü' })[son(s)];
const sesliBiter = s => SESLI.includes(kucuk(s).slice(-1)); const sert = s => 'fstkçşhp'.includes(kucuk(s).slice(-1));
const NIN = s => `${s}'${sesliBiter(s) ? 'n' : ''}${dort(s)}n`, E = s => `${s}'${sesliBiter(s) ? 'y' : ''}${iki(s)}`, I = s => `${s}'${sesliBiter(s) ? 'y' : ''}${dort(s)}`, DE = s => `${s}'${sert(s) ? 't' : 'd'}${iki(s)}`, DEN = s => `${s}'${sert(s) ? 't' : 'd'}${iki(s)}n`, ILE = s => `${s}'${sesliBiter(s) ? 'y' : ''}l${iki(s)}`;

class Zar {
  constructor(t) { this.s = (t * 2654435761 ^ 0x9E3779B9) | 0; for (let i = 0; i < 5; i++) this.r(); }
  r() { this.s = this.s + 0x6D2B79F5 | 0; let t = Math.imul(this.s ^ this.s >>> 15, 1 | this.s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  a(x, y) { return x + this.r() * (y - x); } n(m = 0, s = 1) { return m + s * Math.sqrt(-2 * Math.log(1 - this.r())) * Math.cos(6.2832 * this.r()); }
  sec(a) { return a[this.r() * a.length | 0]; } olur(p) { return this.r() < p; }
  agir(a) { let t = 0; for (const x of a) t += Math.max(0, x[1]); if (t <= 0) return null; let k = this.r() * t; for (const x of a) { k -= Math.max(0, x[1]); if (k <= 0) return x[0]; } return a[a.length - 1][0]; }
  kar(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = this.r() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; }
}
const sin = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;

class Insan {
  constructor(S, o) {
    const z = S.z; this.id = S.herkes.length; this.cins = o.cins || (z.olur(.5) ? 'k' : 'e'); this.dogum = o.dogum ?? S.gun; this.ana = o.ana ?? null; this.baba = o.baba ?? null; this.ozbaba = o.ozbaba ?? this.baba;
    this.omur = sin(z.n(91, 7), 77, 105); this.yer = 'ada'; this.ev = o.ev ?? null; this.gelis = S.gun; this.koken = o.koken || 'ada'; this.es = null; this.eskiEs = []; this.duygu = []; this.hatira = []; this.yara = []; this.sir = []; this.bilir = {}; this.sag = 1; this.para = z.a(.1, .6); this.olum = null; this.alis = []; this.beceri = {}; this.isim = null;
    const A = S.k(this.ana), B = S.k(this.ozbaba); this.oz = {};
    for (const k in OZ) this.oz[k] = sin(A && B ? z.n(.5 + ((A.dogal[k] + B.dogal[k]) / 2 - .5) * .55, .2) : z.n(.5, .23), .03, .97);
    this.dogal = { ...this.oz }; this.hayal = null;
    this.zevk = { renk: z.sec(['yeşil', 'mavi', 'kırmızı', 'sarı', 'ham tahta', 'beyaz']), kose: z.sec(['göletin kıyısını', 'ağacın altını', 'ocak başını', 'kapının önünü', 'değirmenin arkasını', 'tarlanın kenarını', 'damın üstünü']), yemek: z.sec(['tarhana çorbası', 'balık çorbası', 'sıcak ekmek', 'elma kompostosu', 'mercimek', 'sütlaç', 'gözleme', 'pekmezli yoğurt']) };
  }
  toString() { return this.isim; }
}
