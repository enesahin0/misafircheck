// Evrenin işleyişi, krallık, gelenler, kurallar.
const satir = s => s.trim().split('\n').map(x => x.split('|').map(y => y.trim()));
module.exports = {
  // [kişi, iyi bildiği, hiç bilmediği, yanlış bildiği]
  bilgi: satir(`
harun|Bir müşterinin parası olup olmadığını|Okumayı, denizi|Kızının mutlu olduğunu. Mektuplar öyle diyor.
dondu|Her otun ne işe yaradığını|Tarlayı, tohumu, hasadı|Kimsenin onu sevmediğini
zulfu|İnsanın neye güleceğini|Beklemeyi|Bir büyük kazancın her şeyi düzelteceğini
elvan|Kim, ne zaman, ne dedi|Birine yaslanmayı|Unutmayanın güvende olduğunu
cafer|Toprağı, yağmurun kokusunu|Şehri, yazıyı, imayı|Bağıranın dost, susanın düşman olduğunu
gulizar|Lekenin neyle çıkacağını|Haritayı, krallığın büyüklüğünü|Beklerse her şeyin sahibinin geleceğini
bekir|Atın derdini, izin yaşını|Teşekkür edilince ne denir|Kendisinin kötü biri olduğunu
tayfur|Bin iki yüz türkü|Bir işi sessizce yapmayı|Kimsenin duymadığını sandıkları şeyleri
sureyya|Yalanı, hesabı, kanunu|Yemek pişirmeyi, çamaşırı|Sevginin hep bir bedeli olduğunu
mercan|Bir odayı nasıl güldüreceğini|Susarak oturmayı|Uğursuzluğun kendisinden geldiğini
bahri|Havayı, orduları, insanın korkusunu|Bugünün fiyatlarını|Her şeyin kendi suçu olduğunu`),
  ogrenir: satir(`
İş|Cafer tepsi taşımayı düşüre düşüre öğrenir. Öğrenince bir başkasına, kendi öğrendiği gibi öğretir.
Doğa|Bir çocuk hangi mantarın yakıldığını, bir yolcu hangi suyun içilmediğini hastalanarak öğrenir.
Yol|Bir tüccar soyulur. Sonraki ay başka yoldan gelir ve sebebini masada anlatır, dinleyenler de yolunu değiştirir.
Söz|Köylü “mütevazı” kelimesini duyar, yanlış yerde kullanır, düzeltilir, bir gün tam yerinde söyler.
İnsan|Zülfü’nün “yarın kesin” sözüne ilk ay inanılır, üçüncü ay gülünür.
Görgü|Asker, bu handa ekmeğin yere atılmadığını Döndü’nün bakışından öğrenir.
Tehlike|Zarda kaybeden, hangi zarın hileli olduğunu ancak üçüncü seferde anlar.
Kendisi|Sinirli bir adam, sinirlenince sesinin babasına benzediğini fark eder.
Yanlış öğrenmek|Fırtınadan önce türkü söylenmiş diye biri “türkü fırtına çağırır” sonucuna varır ve bunu yayar.
Vazgeçmek|Yıllarca inandığı şeyin yanlış çıktığını görür. Kimi değişir, kimi kanıtı inkâr eder.`),
  ogrenmeKural: [
    'Her insanın kendi bilgisi vardır: ne biliyor, nereden biliyor, ne kadar emin. Bilmediğini konuşamaz.',
    'Bilgi altı yoldan gelir: görerek, deneyerek, canı yanarak, birinden duyarak, kulak misafiri olarak, düşünüp sonuç çıkararak.',
    'Bilgi basamaklıdır: hiç duymamış, duymuş, denemiş, biliyor, öğretebiliyor. Kimse bir gecede usta olmaz.',
    'Bilgi yanlış olabilir. Yanlış bilen de emin konuşur.',
    'Aynı olaydan herkes başka şey öğrenir. Kavgadan biri “susmalıyım”, öbürü “önce ben vurmalıyım” sonucunu çıkarır.',
    'Kullanılmayan bilgi solar, acıyla öğrenilen kalır.',
    'Öğretilmeyen bilgi insanla birlikte ölür. Döndü’nün tarifi de, Sami’nin türküsü de.',
    'Yalnız insanlar değil, yerler de öğrenir. Köyler tuzaktan, tüccarlar yoldan, krallık savaştan. Bazen öğrenmez, aynı hatayı yapar.',
    'İnsan akşam olunca gününü düşünür: “Ona öyle dememeliydim.” Ertesi gün farklı davranabilir.',
    'İzleyen de her şeyi bilmez. Sen de yalnız handa görüneni, duyulanı bilirsin.' ],
  yerler: satir(`
Taçkale|Başkent, üç gün kuzeyde|Kral, saray, mahkeme, kitaplar, entrika. Herkes oradan kötü söz eder, herkes oraya gitmek ister.
Kırkgemi|Liman, dört gün batıda|Tuz, balık, uzak ülkeler, zar borçları, sahte haritalar.
Sağır Orman|Yarım gün doğuda|İçine bağırınca yankı gelmez. Avcılar, kömürcüler, eşkıyalar ve anlatılanlar.
Kurtgeçit|Sınır, beş gün güneyde|Kale, askerler, kaçakçılar. Karşısı Öteyaka.
Öteyaka|Sınırın ötesi|Onlar da bize Öteyaka der. İki taraf da öbürünü canavar sanır.
Geçsu|Nehir ve yıkık köprü, bir gün güneyde|On dokuz yıl önceki savaşın yeri. Çiftçiler hâlâ sabanla düğme çıkarır.
Körocak|Maden, iki gün doğuda|Demir, toz, öksürük, grev konuşmaları.
Tozlu|Köy, yarım gün güneyde|Cafer’in köyü. Bağırarak sevişen, bağırarak barışan insanlar.
Eğridere|Köy, iki saat batıda|Hanın unu, yumurtası ve dedikodusu buradan gelir.
Suskunlar|Tepedeki ocakevi, bir gün kuzeydoğuda|Ocak bekçileri yaşar. Yedi yıl susarlar, sonra çok konuşurlar.`),
  dunya: [
    'Krallığın adı Ardıçeli. Kral Teoman on yedi yaşında tahta çıktı, on dokuz yıldır tahtta.',
    'On dokuz yıl önce eski kral Alpar bir gecede öldü. Aynı günlerde Geçsu’da dört yüz asker kırıldı. İkisi hâlâ konuşulur.',
    'Kral adına yıllarca amcası Sungur yönetti. Artık yönetmiyor, ama kimse bundan emin değil.',
    'Öteyaka’yla barış var, kâğıt üstünde. Sınırda her yıl biri ölür.',
    'İnsanlar Ocak’a inanır: ilk ateşi yakan, insanı insan etmiştir. Ateşe tükürülmez, ateş başında yalan yemin edilmez. Gerçek dinlerin adı bu evrende geçmez.',
    'Hanın adını oyuncu başta kendi koyar. Ocağı altmış iki yıldır hiç sönmedi. Söndüğü gece ne olur, kimse bilmiyor.' ],
  takvim: [
    'Gün, senin telefonundaki günle birlikte akar. Bir hafta bir mevsim, dört hafta bir yıl.',
    'İnsanlar normal ömür yaşar: bir gerçek ayda bir yaş alırlar.',
    'Yılın büyük günleri: Ocak Gecesi (kış ortası), Eşik Günü (baharın ilki, bütün kapılar boyanır), Uzun Sofra (yaz), Ad Gecesi (güz, ölenlerin adı söylenir).' ],
  gun: satir(`
06-10|Ayrılık saati|Atlar eyerlenir, hesap görülür, unutulan eşya bulunur. En çok yalan bu saatte söylenir: “Yine gelirim.”|30
10-16|Hanın kendi saati|Çamaşır, bahçe, ekmek, azar. Çalışanlar birbirine kalır.|20
16-19|Geliş saati|Tozlu çizmeler, oda pazarlığı, ilk sıcak çorba.|60
19-24|Kalabalık|Türkü, zar, kavga, itiraf. Ocağın en gür olduğu saat.|100
24-06|Gece sesleri|Koridorda ayak sesi, ahırda fısıltı, altıncı odada ağlayan biri.|15`),
  mekan: satir(`
Salon|Dokuz masa, taş ocak, tezgâh, ozanın taburesi, Bahri’nin sandalyesi
Mutfak ve kiler|Döndü’nün ülkesi. Kilerde otuz fıçı ve saklanmaya uygun bir köşe
Üst kat|Sekiz oda. Yedisi dolar, Dört Numara kapalı durur
Ahır|On iki at, samanlık, Bekir’in yatağı
Bahçe|Armut ağacı, kuyu, sebze, kümes, çamaşır ipi, küçük hamam
Kapı önü|Yol levhası, duyuru tahtası, bekleyen arabalar`),
  fiyat: satir(`
Mercimek çorbası|2|bakır
Ekmek|1|bakır
Bira|2|bakır
Çay, kahve|1|bakır
Şarap|4|bakır
Et tabağı|7|bakır
Salonda yer yatağı|5|bakır
At yemi ve ahır|3|bakır
Hamam|4|bakır
Oda|20|bakır (1 gümüş)`),
  // müdavimler: ad | kim | ne sıklıkla | merak
  mudavim: satir(`
Kısmet|Çerçi, sırtında dükkânı|Haftada bir|Her sattığının bir hikâyesi var, hikâye fiyata dahil
Remzi|Değirmenci, Eğridere|Haftada iki|Unun içine ne kattığını herkes bilir, ispatlayamaz
Hatun Ana|Ebe|Haftada bir|Yörenin yarısını o doğurttu, kimin kime benzediğini bilir, susar
Tosun|Demirci|Her akşam|Bilek güreşinde yenilmedi, karısından korkar
Naciye|Tosun’un karısı|Haftada iki|Kocasını almaya gelir, üç bardak içip kalır
Veysel|Avcı|Haftada bir|Hep kaçırdığı geyikten söz eder, geyik her ay büyür
İki Hasan|İkiz odunculardan ikisi de|Her akşam|Aynı adı taşırlar, bir türlü sebebini anlatamazlar
Ümmü|Yumurtacı kadın|Her sabah|Haberi yumurtadan önce getirir
Şakir|Eski asker, tek kollu|Haftada üç|Kolunu nerede kaybettiğini her seferinde başka anlatır
Mualla|Dul, tarla sahibi|Haftada bir|Üç kişi onunla evlenmek istiyor, o yalnızca satranç oynamak istiyor
Kâtip Rıfkı|Arzuhalci|Haftada iki|Başkalarının aşk mektuplarını yazar, kendi mektubunu yazamaz
Dursun Kaptan|Emekli denizci|Ayda bir|Denizden kaçtı, her gece denizi anlatır
Berber Lütfi|Gezgin berber, dişçi, sünnetçi|Haftada bir|Elleri yalnız çalışırken titremez
Sakine|Şifacı|Haftada bir|İlacı işe yarar, sebebini kendisi de bilmez
Cemşit|Zarcı|Ayda iki|Hep kaybeder gibi yapar
Fatma ile Fikri|Yaşlı çift|Her Uzun Sofra ve arada|Elli yıl önce bu handa tanıştılar, hangi masada olduğunda anlaşamıyorlar
Mahir|Postacı|Haftada bir|Mektupları okumaz, zarfın ağırlığından anlar
Kambur Asım|Mezarcı|Haftada iki|Hanın en neşeli müşterisi
Zeynep Usta|Arabacı, tekerlek ustası|Haftada bir|Arabası bozulan yolculara o “rastlar”
Bilal|Çoban|Ayda iki|Sürüsündeki her koyuna bir müşterinin adını vermiş
Eflatun|Gezgin hoca, her şeyi bilen|Ayda bir|Yanlış bilir ama çok güzel anlatır
Nurcan|Kumaşçı|Ayda bir|Kimin zenginleştiğini kumaşından anlar
Kör İsmet|Bal satıcısı|Haftada bir|Görmez, ama geleni ayak sesinden tanır
Pehlivan Durali|Eski pehlivan|Ayda iki|Artık kimseyle güreşmez, kedisiyle konuşur
Sevda|Kaçakçı|Ayda bir|Herkes ne iş yaptığını bilir, o “peynir” der
Tahir|Kömürcü|Haftada bir|Ormanda üç ay konuşmaz, handa üç saat susmaz
Müzeyyen|Falcı|Ayda iki|Kendi falına bakmaz
Dilaver|Kervanbaşı|Ayda bir|Kırk deve, iki karı, bir pişmanlık
Hamdi Bey|Çökmüş zengin|Haftada üç|Hâlâ en pahalı şarabı sorar, sonra çay içer
Pakize|Çamaşırcı|Haftada iki|Lekeden günahı okur
Selami|Ocak bekçisi, yeminini bozmuş|Haftada bir|Yedi yıl sustu, bıraktığı gün çok konuştu, kovuldu
Yaşar|Balıkçı|Haftada bir|Kötü şans getirdiğine inanılır, o da inanmaya başladı
Gönül|Gezgin tiyatrocu|Mevsimde bir|Kraliçeyi o kadar çok oynadı ki bazen emir verir
Osman ile Agop|Ortak iki tüccar|Ayda bir|Yirmi yıldır ortaklar, on yıldır küsler
Seher|Haberci kız, yirmi iki yaşında|Haftada bir|Atından önce kendisi yorulmaz
Nafiz|Şair|Ayda iki|Tayfur’dan nefret eder, her türküsünü ezbere bilir
İhsan|Köy muhtarı|Haftada bir|Her derdi hana getirir, çözülmeden götürür
Rukiye|Bacı, dağ köyünden|Ayda bir|Oğluna gelin arar, oğlunun haberi yok
Melih|Harita çizeri|Mevsimde bir|Haritalarında hiç var olmayan bir köy var, bilerek çizer
Sami|Yaşlı saz ustası|Belki bir gün|Tayfur onun öldüğünü söylüyor`),
  // önemli kişiler: ad | kim | nerede | gelirse
  onemli: satir(`
Kral Teoman|Kral, 36|Taçkale, bazen seferde|Yorgun, sessiz bir adam. Çorba ister, ikinci tabağı da ister
Kraliçe Aybala|Kraliçe|Taçkale|Kılık değiştirip gelir, çünkü saraydan yalnız böyle çıkabilir
Naip Sungur|Kralın amcası, 63|Yazlık konağı|Herkesin adını bilir. Bu iyi bir şey değil
Prens Alp|Kralın küçük kardeşi, 24|Nerede eğlence varsa|Borç bırakır, bir gün hepsini birden öder
Nizam|Vergi memuru|Yollarda, her mevsim gelir|Fıçıları sayar. Dürüsttür, en kötüsü de budur
Yargıç Mihriban|Gezgin yargıç|Yollarda|Mahkemeyi hanın salonunda kurar, iki masa birleştirilir
Komutan Turgut|Kurtgeçit komutanı|Sınır|Savaş istemeyen bir asker
Yüzbaşı Kaan|Asker toplayan yazıcı|Köy köy|Listesinde Cafer’in adı var
Poyraz|Eşkıya başı, kadın|Sağır Orman|Arka masada çorbasını içer. Kim olduğunu ilandan öğrenirsin
Topal İdris|Eski eşkıya başı|Saklanıyor|Yaşlandı, af istiyor, kimse inanmıyor
Ödül avcısı Demir|Poyraz’ın peşinde|Yollarda|Üç yıldır arıyor, artık bulmak istediğinden emin değil
Başrahip Ekrem|Ocak bekçilerinin başı|Suskunlar|Ocağı sönmeyen hanı kutsal ilan etmek ister, Harun istemez
Hekimbaşı Leyla|Sarayın hekimi|Taçkale, salgında yollarda|Eski kralın nasıl öldüğünü hep merak etti
Elçi Varan|Öteyaka elçisi|İki ülke arası|Kibarlığı insanı ürkütür, haklı çıkması daha çok
Tüccar Bedirhan|Krallığın en zengini|Kırkgemi|Hanı satın almak ister, her gelişinde fiyatı artırır
Kara Nuh|Zar çetesinin başı|Kırkgemi|Zülfü’yü oğlu gibi sever, bu da tehlikelidir
Amiral Suzan|Donanma|Denizde|Karada yürürken bile sallanır
Büyük Ozan Safiye|Saray ozanı|Taçkale|Bir kere dinler, türkünün kimin olduğunu söyler
Mimar Kirkor|Köprü ustası|Geçsu|Köprüyü yeniden kuracak, iki taraf da istemiyor
Madenci başı Rüstem|Körocak işçilerinin sözcüsü|Maden|Yanında kırk adamla gelir, hepsi sessizdir
Ağa Cevdet|Tozlu’nun toprak ağası|Tozlu|Cafer’in ailesinin borcu onda
Kâhin Behice|Geleceği gören kadın|Mağarası|Üç kehaneti tuttu. Üçünü de kendisi ayarlamış olabilir
Casus Lale|Kimin casusu olduğu belirsiz|Her yerde|Her gelişinde başka meslek, aynı çizmeler
Yunus|Cafer’in ağabeyi, asker|Kurtgeçit|Bir gün izin alırsa
Feride|Harun’un kızı|Kırkgemi|Bir kış gelir, gözünün altında bir morluk vardır
Şövalye Orhan|Eski kahraman|Turnuvalarda|Anlattığı ejderha her yıl büyüyor, yara izi gerçek
Veba hekimi Agah|Maskeli hekim|Salgın neredeyse orada|Geldiği gün han boşalır
Kitapçı Mina|Yasak kitap taşır|Yollarda|Bir kitabı handa unutur, bilerek
Cellat Halil|Taçkale celladı|Taçkale|İzinli gününde yalnız oturur, kimse masasına gitmez. Mercan gider
Küçük Kâtip Ferit|Kralın gizli yazıcısı|Kralın yanında|Kralın söylemediklerini not alır`),
  yolcu: ['Asker', 'Asker kaçağı', 'Yaralı dönen', 'Köylü', 'Pazarcı', 'Tüccar', 'Kervancı', 'Hacı', 'Ocak bekçisi', 'Soylu', 'Uşak', 'Öğrenci', 'Hoca', 'Madenci', 'Denizci', 'Avcı', 'Oduncu', 'Şifacı', 'Cambaz', 'Hırsız', 'Dolandırıcı', 'Kumarbaz', 'Yeni evliler', 'Kaçan âşıklar', 'Çocuklu aile', 'Göçmen aile', 'Dul', 'Mahkûm ve muhafızı', 'Haberci', 'Hayatını anlatmayan yabancı'],
  tepki: satir(`
Anlamaz|“Bu ne demek?” diye sorar, küfür olduğunu sonradan öğrenir
Güler|Kendi memleketinde bu selamdır
Uyarır|Bir, iki, üç. Üçüncüde ayağa kalkar
Hemen vurur|Uyarmayı hiç öğrenmemiş
Susar|O gün bir şey olmaz. Üç ay sonra olur
Arkadan konuşur|Yüzüne güler, bütün hana anlatır
İnce cevap verir|Küfreden iki gün sonra anlar
Üzülür|Kimseye göstermez, işi yavaşlar
Büyüğe söyler|Hancıya gider, “ben demedim ama” der
Özür bekler|Gelirse unutur, gelmezse hiç unutmaz`),
  soylentiKural: [
    'Her söylentinin gerçeği doğduğu an gizlice belirlenir ve hiç değişmez. İpuçları ona göre çıkar.',
    'Gerçeği oyun sana söylemez. Bazen handaki bir olay açığa çıkarır, bazen hiç öğrenemezsin.',
    'İnsanlar inanıp inanmamaya kendileri karar verir. Kandırılan, bir dahakine daha zor inanır.' ],
  gercek: satir(`
Sıradan bir sebebi var|35
Biri insanları kandırıyor|25
Yanlış anlaşılma|15
Doğru, ama abartılmış|15
Cidden öyle|10`),
  // söylenti | gerçeği (gizli)
  soylenti: satir(`
Sağır Orman’da geceleri ışık yürüyor.|Kaçakçı Sevda ve feneri.
Kâhin Behice değirmenin yanacağını üç gün önceden bildi.|Kendisi yaktırdı.
Körocak’ta duvardan ses geliyor.|Göçük altında kalmış ve hâlâ kazan bir madenci.
Bir çocuk elini sürünce ateşi düşürüyor.|Cidden öyle. Kendisi de sebebini bilmiyor.
Geçsu’da sisli gecelerde asker sesleri duyuluyor.|Yıkık köprünün altındaki rüzgâr. Çoğu gece.
Kral aslında öldü, tahtta benzeri oturuyor.|Kral hastaydı, bir ay görünmedi.
Suskunlar’daki ateş renk değiştirdi, kötü bir yıl geliyor.|Bekçilerden biri bakır tozu attı.
Şövalye Orhan ejderha öldürdü.|Büyük bir timsahtı. Ama gerçekten öldürdü.
Eğridere’de bir kadın kuyudan ölmüş kocasıyla konuşuyor.|Dolandırıcı, kuyunun öbür ağzından cevap veriyor.
Kör İsmet’in balını yiyen rüyasında geleceği görüyor.|Cidden öyle mi, belli değil. Üç kişi gördüğünü söylüyor.`),
  soru: satir(`
Ahırda biri saklanıyor, askerler kapıda. Söyleyelim mi?|Aylar sonra o kişi geri gelir. Dost ya da değil.
Bu adam üçüncü kez veresiye istiyor. Verelim mi?|Öder, kaçar ya da borcunun yerine bir sır verir.
Kar kapattı, on bir kişilik yemek var, on dokuz kişiyiz. Önce kim yesin?|Çalışanların sana güveni buna göre değişir.
Cafer yine kırdı. Kesintiyi yapalım mı?|Bir daha kırdığında bunu söyler mi, saklar mı?
Feride’nin mektubunda bir şey eksik. Gidip bakalım mı?|Giderse han bir hafta hancısız kalır.
Bedirhan hana iki kat para veriyor.|Bir dahaki gelişinde teklif değil, tehdit getirebilir.
Yargıç salonu mahkeme için istiyor. Verelim mi?|Mahkûm olan kişi hanı suçlar.
Bir yolcu parasını değil bebeğini bıraktı.|Bu hanın on yılını değiştirir.`),
  yazim: [
    'Bir balon en çok 60 harf, bir konuşma 2-8 balon. Kısa olan daha iyidir.',
    'İnsan duygusunu söylemez, gösterir. “Üzgünüm” yerine tabağı iter.',
    'Herkes duyduğuna değil, duymak istediğine cevap verir. Bazen hiç cevap vermez.',
    'Espri kişiden çıkar, yazardan değil. Sonunda ders verilmez.',
    'İsmi kapatınca kimin konuştuğu anlaşılmalı.',
    'Yiyecekte dönem aranmaz, çay da var domates de. Ama dil bugünün dili değildir: “stres, süper, okey, normal, problem” geçmez.',
    'Küfür kavganın, samimiyetin ya da cehaletin içinden çıkar. Süs olsun diye konmaz. Küfrün her zaman bir sonucu vardır.',
    'Acı sahnede acının kendisi değil izi yazılır: boş sandalye, fazladan konan tabak.',
    'Tat dengesi: yarısı gündelik ve sıcak, dörtte biri komik, dörtte biri acı ya da karanlık.',
    'Kimse yalnız dekor değildir. Bir kez konuşan yolcunun da nereye gittiği bellidir.' ],
  sinir: [
    'Çocukların olduğu hiçbir cinsel içerik, ima olarak bile olmaz.',
    'Yetişkinlerde aşk, aldatma, para karşılığı eğlence olur, açık sahne olmaz. Handa çalışan herkes yetişkindir.',
    'Çocuğa zarar seyrektir. Olduğunda kendisi değil bıraktığı iz görünür.',
    'Aşağılama gerçek milletlere ve dinlere değmez. Bu evrenin kendi önyargıları var: Öteyakalı, dağlı, limanlı.' ],
  ornek: [
    { ad: 'Selam', not: 'Cafer’in ilk haftası. Karşısındaki kasabalı bir tüccar.', s: [['Cafer', 'Hoş geldin lan eşek herif!'], ['Tüccar', '...Ne dedin sen?'], ['Cafer', 'Hoş geldin dedim.'], ['Tüccar', 'Ondan sonrasını.'], ['Cafer', 'Bizim köyde sevdiğimize öyle deriz.'], ['Tüccar', 'Beni sevme.']] },
    { ad: 'Selam, bir ay sonra', not: 'Aynı ikili. Cafer öğrenmiş, tüccar da.', s: [['Cafer', 'Hoş geldiniz efendim. Buyurun.'], ['Tüccar', 'Hasta mısın oğlum?'], ['Cafer', 'Kibar oldum.'], ['Tüccar', 'Yakışmamış. Öbürünü söyle.'], ['Cafer', 'Otur lan eşek herif.'], ['Tüccar', 'Hah.']] },
    { ad: 'Üçüncü uyarı', not: 'Kendi köyünde kimse ona cevap vermemiş bir adam, sessiz bir oduncuyla.', s: [['Yabancı', 'Çek o iti ayağını, pezevenk.'], ['Oduncu', 'Bir.'], ['Yabancı', 'Ne biri?'], ['Oduncu', 'İki.'], ['Yabancı', 'Ne sayıyon ulan?'], ['Zülfü', 'Ağam, üçü ben de merak ediyorum ama sen etme.']] },
    { ad: 'Ertesi sabah', not: 'Aynı yabancı, burnu sarılı. Öğrenmek böyle bir şey.', s: [['Yabancı', 'Bizim orda kimse bir şey demezdi.'], ['Döndü', 'Belki de korkuyorlardı.'], ['Yabancı', 'Benden mi?'], ['Döndü', 'Ye çorbanı.'], ['Yabancı', '...Ben sevdiklerini sanıyordum.']] },
    { ad: 'Kapı', not: 'Her akşam olabilir, hiç aynı olmaz.', s: [['Elvan', 'Kapıyı kapatayım, soğuk giriyor.'], ['Bahri', 'Daha değil.'], ['Elvan', 'Kimi bekliyorsun?'], ['Bahri', 'Sen niye beklemiyorsun?']] } ]
};
