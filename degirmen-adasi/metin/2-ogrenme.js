// Birbirinden öğrenmek, yanlış bilmek, inat etmek. Sonra senin yaptıklarına ne dedikleri.
METIN.push(String.raw`
@maya1 E H | gün tek
E: Anne bu hamur niye nefes alıyor?
H: Nefes almıyor, kabarıyor. İçinde maya var.
E: Maya canlı mı?
H: Nereden bileyim, canlı gibi bir şey. Üşürse küser, çok ısınırsa ölür, aç kalırsa ekşir. Baban gibi yani, öyle düşün.
E: Babam ekşimiyor ki.
H: Sen onu bir de sabah gör. Üstünü ört hadi, kapının ağzında bırakma, cereyanda kalmasın.
~ E: Maya üşürse küser, çok ısınırsa ölür.

@maya2 H E | gün tek sonra:maya1
H: Elif, mayanın kavanozu nerede?
E: Yanıma almıştım gece. Üşür dedin ya. Yorganın altına koydum, sonra uyuyunca devrilmiş, şimdi yastığım kabarıyor.
H: Hepsi mi döküldü?
E: Birazı saçımda.
H: O maya benim annemden kalmaydı kızım, kırk senelik mayaydı o. Gel buraya, kıpırdama. Saçından alacağım ne kadar alabilirsem. Gülmüyorum, sakın sen de gülme.
~ H: Kırk yıllık maya Elif'in saçından kurtarıldı.
~ E: Maya üşümesin diye yatağa alınmazmış.

@maya3 R H | gün tek sonra:maya2
R: Ekmek bu sefer başka olmuş. Kötü demiyorum, başka.
H: Nesi başka?
R: Bir kokusu var. Tanıdık bir koku ama çıkaramadım. İki dilim yedim, ikisinde de düşündüm.
H: Sabun kokusudur. Mayayı çocuğun saçından topladım.
R: Kızımın başını mı yedim ben şimdi?
H: Bir parçasını yedin. Sesini çıkarma, çocuk ekmeği beğendin mi diye soracak, beğendim de.
R: Beğendim zaten. Ötekini de kes bari.
~ R: Yediği ekmeğin mayası Elif'in saçından toplanmış, yine de güzelmiş.
~ H-R +1

@harf1 E R | gün tek
E: Baba, çuvalların üstündeki çizgiler ne demek?
R: Bu üç çizgi üç ölçek demek. Şu yuvarlak bizim değirmenin işareti, bunu dedem koymuş.
E: Peki benim adım nasıl çizilir?
R: Ad çizilmez, yazılır. Ben yazı bilmem kızım, sayı bilirim, işaret bilirim. Dedem de bilmezdi. Çuval kaybolmadı hiç bu yüzden.
E: Kim biliyor yazıyı?
R: Annen biraz bilir galiba. Sorarsan bilmem der, sen iki kere sor.
~ E: Babası yazı bilmiyormuş, annesi biraz biliyormuş.
~ R: Kızı adını yazmak istiyor, kendisi yazı bilmiyor.

@harf2 E H | gün tek sonra:harf1
E: Anne sen yazı biliyor musun?
H: Bilmem.
E: Anne sen yazı biliyor musun?
H: Baban mı söyledi sana iki kere sor diye? Biliyorum üç beş harf. Annem öğretmişti, una parmağıyla yazardı, sonra üfler silerdi.
E: Benimkini yaz.
H: Uzat parmağını. Bu tarak gibi olan ilk harfin. Üç dişi var, bir sapı. Sonra düz bir direk, ayağı var. Yavaş, un dökme, babana hesap veremeyiz.
E: Tarakla başlıyormuşum ben!
~ E: Adı tarak gibi bir harfle başlıyor.
~ H: Annesinden öğrendiği harfleri una yazıp Elif'e gösterdi.
~ E-H +1

@harf3 E T | gün tek sonra:harf2
E: Dede bak, kuma ne yazdım.
T: Ne yazdın?
E: Oku.
T: Ben okuyamam onu, sen oku bana.
E: Temel yazdım. Aslında Teme yazdım, sondaki harfi annem daha göstermedi. Ayağınla bas, çizgilerini duyarsın.
T: Hah, duydum. Burada bir direk var, üstünde şapkası var. Bu ben miyim?
E: O senin ilk harfin dede. Üstüne basma ama, bozuldu bak.
T: Yaz yeniden. Suya yakın yazma, akşama kalmaz siler. Bir de sakalımı ekle ki kim olduğu belli olsun.
~ T: Adının ilk harfi bir direk, üstünde şapka.
~ E: Dedesi harfleri ayağıyla okuyabiliyor.
~ E-T +1

@harf4 R E | akşam tek sonra:harf3
R: Elif, şunu bir daha göstersene bana. Kimse görmeden.
E: Neyi baba?
R: Yuvarlağı olan harfi. Benimkinde varmış.
E: Senin ilk harfin direk, göbeği var, bir de ayağı ileri gidiyor. Böyle yürüyor gibi.
R: Göbeği var ha.
E: Üst tarafta küçük göbek. Elini öyle sıkma, kömür kırılıyor.
R: Çuval taşıya taşıya parmaklar kalınlaştı kızım, incecik şey tutamıyorum. Dur bir daha.
~ R: Kızından gizlice harf öğreniyor. Adının ilk harfi göbekli bir direk.
~ E: Babasına harf öğretiyor, kimseye söylemeyecek.
~ E-R +2

@dugum1 T B | gün tek
T: Bunu kim bağladı?
B: Ben bağladım.
T: Bu düğüm değil evladım, bu ipin karnı ağrımış. Kayık şimdi göletin ortasında olurdu, dua et rüzgâr yok.
B: Bağlıyorum duruyor işte, üç yerinden doladım.
T: Doladıkça sağlam olmaz. Bak, tavşan delikten çıkar, ağacın arkasından dolanır, geri deliğe girer. Çek. Şimdi çöz.
B: Çözülmüyor.
T: Öteki ucundan it. Hah. Yüklenince tutar, itince bırakır. Hayatta öyle bir karı bulamadım, ipte buldum.
~ B: Tavşan delikten çıkar, ağacı dolanır, geri girer. Düğüm böyle atılıyormuş.
~ T-B +1

@dugum2 B E | gün tek sonra:dugum1
B: Dur, bağın çözülmüş, düşeceksin. Ver ayağını. Bak tavşan delikten çıkıyor, ağacın arkasından dolanıyor.
E: Hangi tavşan?
B: İpin ucu tavşan. Ağaç da şu öteki ip.
E: Tavşan niye geri giriyor deliğe? Yeni çıktı.
B: Karabaş'ı görmüştür.
E: O zaman bir daha hiç çıkmaz. Bekir Amca ayakkabım çözülmüyor.
B: Öteki ucundan iteceksin. Dedene sorma bunu, ben buldum say.
~ E: Ayakkabı bağını Bekir Amca'nın tavşan düğümüyle bağlıyor.
~ E-B +1

@yuzme1 E T | gün tek
E: Dede, ördekler nasıl batmıyor?
T: Tüyleri yağlı onların. Bir de ayaklarını hep oynatıyorlar altta, sen üstten görmüyorsun, rahat sanıyorsun.
E: Ben de yağ sürsem batmaz mıyım?
T: Annen seni tavaya koyar yağlanırsan. Batmamak yağla olmuyor, korkmamakla oluyor, korkan kasılır, kasılan taş gibi iner.
E: Sen hiç battın mı?
T: İki kere battım. İkisinde de korktum. Birinde çizmemi suya bıraktım, hâlâ oradadır, içinde yengeç oturuyordur.
~ E: Korkan kasılırmış, kasılan taş gibi inermiş.

@yuzme2 H T | gün tek sonra:yuzme1
H: Baba, Elif'in saçına ne sürdün sen? Kızın başı kandil gibi parlıyor.
T: Ben bir şey sürmedim.
H: Ördekler yağlıymış, batmıyormuş. Kuyruk yağının yarısı gitmiş, köpek peşinden ayrılmıyor çocuğun, kafasını yalıyor.
T^: Ben ona yağla olmaz dedim, yemin ederim dedim.
H: Dediğinin yarısını duyuyor bu çocuk, hangi yarısını duyacağını da kendi seçiyor. Yüzmeyi öğret sen buna düzgünce, sığ yerde, ben de kenarda duracağım. Yoksa kendi öğrenmeye kalkacak.
~ H: Elif batmamak için başına kuyruk yağı sürmüş.
~ T: Elif'e sığ yerde yüzme öğretecek.

@yuzme3 E B | gün tek sonra:yuzme2
E: Bekir Amca ben yüzüyorum artık. Dedem ipimi bırakmış, haber de vermemiş, beş kulaç gitmişim.
B: Beş mi? Ben hiç gidemiyorum.
E: Sen yüzme bilmiyor musun?
B: Bilmem. Kimseye de söyleme bunu, dedenle her sabah kayığa biniyorum ben.
E: Ben öğretirim sana. İpini tutarım, ama sen çok ağırsın, dedem de tutsun.
B: Yüzünü yıkarken nefesini tutan adamım ben, bırak beni karada.
~ E: Beş kulaç yüzdü. Bekir Amca yüzme bilmiyor, sır.
~ B: Yüzme bilmediğini Elif öğrendi.

@mantar1 H B | gün tek
H: Dur, dökme o sepeti. Bunların içinde sapı halkalı olan var mı?
B: Yenge ben ormanda büyüdüm sayılır, mantar bilirim. Hepsi yenir bunların.
H: Ormanda büyümedin, değirmende büyüdün, ormana ağaç kesmeye gittin. Şu beyazı kokla.
B: Güzel kokuyor.
H: Güzel kokar tabii, sinek de öyle konuyor üstüne. Bu bizi üç günde götürür, ilk gün bir şey olmaz, ikinci gün iyileştim sanırsın, üçüncü gün yerini ölçerler. Teyzem öyle gitti, sofradaki dört kişiyle.
B: Bir tane yedim ben yolda.
H!: Hangisinden yedin?
B: Kahverengiden. Şundan. Bundan mıydı lan?
~ B: Güzel kokan beyaz mantar üç günde öldürürmüş. Yolda birini yedi, hangisi emin değil.
~ H: Bekir yolda mantar yemiş, üç gün gözü üstünde olacak.

@mantar2 T B | akşam tek sonra:mantar1 tenha
T: Kaçıncı gün bu?
B: İkinci. İyiyim. Çok iyiyim, ilk günden daha iyiyim, ona korkuyorum zaten.
T: Bak bakayım bana, dilini çıkar. Göremiyorum, çıkardın mı?
B: Çıkardım.
T: Rengi nasıl?
B: Kendi dilimi nereden göreceğim amına koyayım!
T^: Sabah nefes alıyorsan sana on balık tutacağım. Almıyorsan balta bana kalsın, güzel balta.
~ T: Bekir'in ikinci günü, iyi hissediyor, kötüye işaret.
~ B: Temel baltasına göz koymuş.

@mantar3 E B | gün tek sonra:mantar2
E: Bekir Amca, annem dedi ki ölmeyecekmişsin.
B: Ne zaman dedi?
E: Şimdi. Üç gün bitti dedi, ama yine de tabağını ayrı yıkadı. Üç gündür niye herkes sana güzel davranıyordu? Dedem bir kere küfür etmedi.
B: Mantar yedim diye.
E: Ben de yesem bana da öyle davranırlar mı?
B: Sana zaten öyle davranıyoruz. Sen mantara elini sürme, bak görürsen bana getirme bile, orada bırak, gel söyle. Söz mü?
E: Söz. Kahverengisine de mi?
B: Rengi olan hiçbirine.
~ E: Mantar görürse ellemeyecek, gelip söyleyecek.
~ B: Üç gün geçti, ölmedi. Kahverengiymiş demek.

@yara1 T H | gün tek
T: Bal sür üstüne.
H: Bal mı? Yaraya bal mı sürülür baba, sineğe ziyafet mi vereyim?
T: Gemide sürerdik. Bezi de sıkı sar. Bekir'in elini kesen balta temiz balta mı, daha dün tavuk kesti onunla.
H: Annem küllü su dökerdi.
T: Annen küllü su dökerdi de benim baldırım üç hafta kokmuştu. Balı aynı yıl öğrendim, öteki gemide, bir aşçıdan. Aşçının üç parmağı yoktu, üçünü de balla kapatmış.
H: Üç parmağını kesen aşçının aklına mı uyacağım?
T: Kesmeyi bilmiyordu, kapatmayı biliyordu.
~ H: Yaraya bal sürülürmüş, babası gemide görmüş. Pek inanmadı.
~ T: Halime küllü su döküyor, bal dedi, dinletemedi.

@yara2 B H | gün tek sonra:yara1
B: Yenge, şu bezi bir açsana. Elim yapışmış.
H: Babamın dediği baldan sürdüm senin parmağına, avucuna da küllü su döktüm. Bakalım hangisi haklı.
B: Sen beni tarla mı sandın, yarıma arpa yarıma buğday ekiyorsun?
H: Kıpırdama. Avucun kızarmış, kenarı da akıyor. Parmak kapanmış ama. Kabuk bile tutmamış, dümdüz kapanmış.
B: Yani dayı haklı.
H: Ona söyleme. Bir hafta kapıma gelir, parmaksız aşçıyı anlatır. Ver avucunu, buna da bal sürelim. Yalama ama, dün gece yalamışsın.
~ H: Bal işe yarıyormuş. Babasına söylemeyecek.
~ B: Avucu külle azdı, parmağı balla kapandı.

@camur1 R B | gün tek
R: Kapağı gece indirme bir daha. Yatak çamurla doluyor, su yükseliyor, sonra çark bir dönüyor bir tekliyor.
B: Ben su dinlensin diye indiriyorum.
R: Su dinlenmez Bekir. Duran su ne taşıyorsa dibine bırakır. Şu kahverengiyi görüyor musun, o tarladan geliyor, durursa çöker, kürekle ben çıkarıyorum sonra.
B: Ben bunu iki senedir yapıyorum, niye demedin?
R: İki senedir kürekle çıkarıyorum, kim yapıyor diye düşünüyordum. Temel Baba sandım, ona da ayıp olmasın diye sormadım.
~ B: Kapağı gece indirince dere yatağı çamurla doluyormuş.
~ R: Yatağı iki yıldır dolduran Bekir'miş.

@camur2 R H | akşam tek sonra:camur1
H: Bekir söyledi, iki sene çamur çıkarmışsın, sormamışsın kimseye.
R: Olur öyle.
H: Olmaz öyle Rüstem. Sırtın tutuluyordu, ben sana merhem sürüyordum, sen bana hava değişti diyordun.
R: Birine kızacaktım, kim olduğunu bilmiyordum. Bilmeden kızınca hepinize kızmış oluyorum, o da zor geliyor.
H: Bir dahaki sefere hepimize kız. Ben alışığım, öbürleri de alışır. Şimdi neyin ağrıyor, onu söyle.
R: Ayağım.
H: Niye?
R: Sandalyeyi çarptım, kimse yokken.
~ H: Rüstem iki yıl kimseye sormadan çamur çıkarmış.
~ R: Halime ağrıyan yerini söylesin istiyor.
~ H-R +1

@olta1 E T | gün tek
E: Dede bana da bir olta yap.
T: Sen balığa acırsın, geçen sefer kovadakini geri attın.
E: Küçüktü o. Bir de bana bakıyordu.
T: Hepsi bakar kızım, gözkapakları yok hayvanın, kapatamıyor. Sana acıklı geliyor, ona göre öyle duruyor sadece.
E: Uyurken de mi bakıyor?
T: Uyurken de bakar.
E: O zaman biz onu tutarken uyuyor olabilir. Çok ayıp.
~ E: Balıkların gözkapağı yokmuş, uyurken de bakarlarmış.
~ T: Elif'e olta yapsa mı, yapmasa mı karar veremedi.

@bulut1 B T | gün tek
B: Yarın yağmaz. Kızıl battı güneş, kızıl batarsa yağmaz.
T: Neresi kızıldı, tepesi mi dibi mi?
B: Ne bileyim, kızıldı işte. Odunu dışarıda bırakıyorum.
T: Dibi kızılsa yağmaz, tepesi kızılsa altından kapıyı kilitle. Dizim de sızlıyor bir de, sağ dizim. Sol dizim yalancıdır, onu dinlemem.
B: Dizine mi inanacağım, gözüme mi?
T: Senin gözün kızıl diyor, benim dizim ıslak diyor. Odunu içeri al.
B: Almıyorum. Yarın görürüz kim haklıymış.
~ B: Yarın yağmaz dedi, odunu dışarıda bıraktı.
~ T: Sağ dizi yağmur diyor.

@bulut2 T B | yağmur tek sonra:bulut1
T^: Odun nasıl?
B: Sus.
T: Islanmıştır. Islak odun da güzel tüter, sivrisineğe iyi gelir.
B: Sus dedim dayı. Bütün yığın battı. Hangi dizdi o?
T: Sağ. Sol da sızladı bu sabah ama o havaya bakmıyor, o keyfinden sızlıyor.
B: Bundan sonra oduna çıkmadan önce gelip dizini soracağım, kabul. Ama böyle gülerek anlatma Halime Yengeye.
~ B: Temel'in sağ dizi yağmuru biliyor, solu yalancı.
~ T-B +1

@o-kapak1 R B | gün olay:kapak
R: Kapağa kim dokundu?
B: Bana bakma, ben kütüğün başındaydım, sen de gördün.
R: Sen buradaydın, Temel Baba oltada, Halime içeride. Kapak kendi kendine indi o zaman.
B: İner mi öyle, iki kişi zor indiriyoruz.
R: Geçen de olmuştu bu. Çarkın sesi kesildi, çıktım baktım, kapak aşağıda, etrafta ayak izi yok. Dün gece yağmur yağmıştı üstelik, iz olsa kalırdı.
B: Ben ürperdim lan. Kaldıralım şunu, bir de zincir vuralım.
~ R: Kapak yine kendi kendine indi, ayak izi yoktu.
~ B: Kapağa zincir vurmak istiyor.

@o-kapak2 H R | gün olay:kapak
H: Rüstem, taşın sesi kesildi, bir şey mi oldu?
R: Su gelmiyor. Yukarıda biri kapakla oynuyor ama yukarıda kimse yok.
H: Un ne olacak? İki günlük un kaldı küpte, bugün öğütecektin.
R: Bugün öğütmeyecekmişim demek. Ben de taşı dişerim, altı aydır körelmişti zaten, durdurmaya kıyamıyordum.
H: Kim yapıyorsa senin iyiliğine yapıyor öyleyse.
R: İyiliğime yapıyorsa bir haber versin, ağzımda kaşıkla koştum ben oraya.
~ R: Çark durunca taşı dişemeye vakit buldu.
~ H: Kapağı indiren, Rüstem dinlensin diye indiriyor olabilir.

@o-firlat1 B H | gün olay:firlat tenha
B: Yenge, sen de gördün mü onu? Uçtu bu. Kendi kendine havalandı, durdu orada, sonra buraya düştü.
H: Ayık mısın sen?
B: Ayığım amına koyayım, keşke olmasaydım, sebebi belli olurdu.
H: Rüzgâr atmıştır.
B: Bunu rüzgâr atarsa bizi de atar, evi de atar. Ben buna bir daha dokunmam, orada kalsın, nereye istiyorsa oraya gitsin.
~ B: Bir şey havalandı, ayıktı, gördü.
~ H: Bekir eşyaların uçtuğunu söylüyor.

@o-firlat2 E R | gün olay:firlat
E: Baba bizim eşyaları biri gezdiriyor.
R: Kim gezdiriyor?
E: Bilmiyorum, eli yok. Önce kaldırıyor, sonra bakıyor, sonra bırakıyor. Bazen de fırlatıyor. Bence bizim ne yaptığımızı merak ediyor.
R: Sen gördün mü kaldırırken?
E: Gördüm. Ben el salladım ona, o da bıraktı. Utandı galiba.
R: Bir daha gelirse söyle, fıçının dibindeki tıpa gevşek, onu dik koysun.
~ E: Eli olmayan biri eşyaları gezdiriyor, el sallayınca utanıyor.
~ R: Eşyaları gezdiren her kimse, fıçıyı dik koysun istiyor.

@o-firlat3 T R | gün olay:firlat tenha sonra:goz5
T: Ne oldu, ne düştü öyle?
R: Kendi düştü baba. Yani, havadan düştü. Ben de anlamadım.
T: Gemide de olurdu bu. Gece fıçılar yer değiştirirdi. Kaptan bir gece küfretti, sana diyorum şerefsiz, fıçımı yerine koy diye bağırdı karanlığa. Sabah fıçı yerindeydi ama kaptanın çizmesi yoktu.
R: Yani küfretmeyelim diyorsun.
T: Ben edeceğim, benim çizmem eski. Lan sen, her kimsen! Aldığını aldığın yere koy, orospu çocuğu, burada kör adam yürüyor!
~ T: Eşyaları oynatana küfretti, çizmesini gözden çıkardı.
~ R: Gemide de fıçılar kendi yürürmüş.

@o-firlat4 H E | gün olay:firlat
H: Elif, sen mi attın bunu buraya?
E: Hayır. Ben atsam oraya kadar gitmez ki, kolum yetmez.
H: Doğru, yetmez. Kaldır da ayağa takılmasın.
E: Kaldırmayayım, belki oraya koymak istemiştir.
H: Kim istemiştir?
E: Gezdiren. Hep bizim koyduğumuz yerde duracak değil ya. Bak aslında orada da güzel durdu.
H: Fena durmadı. Dursun bakalım, ben beğenmezsem akşama kaldırırım.
~ H: Bir şey yer değiştirmiş, yeni yeri fena durmadı.
~ E: Gezdirenin koyduğu yere dokunmuyor.

@o-kayik T B | gün olay:kayık tenha sonra:goz5
T: Kayık nerede? İpi tuttum, ucunda ağırlık başka.
B: Kayık burada da dayı, az önce havada asılıydı. Suyun üstünde değil, havada. Altından su damlıyordu.
T: Sen bana şimdi kayığım uçtu mu diyorsun?
B: İstersen uçmadı diyeyim. Bir karış mı desem, bir adam boyu mu desem.
T: Elli sene ben o kayığı kaldırmaya çalıştım, belim gitti, bir kere uçmadı. Şimdi ben göremezken uçuyor. Şansıma sıçayım.
~ T: Kayığı uçmuş, o görememiş.
~ B: Kayığın altından su damladığını gördü.

@o-yagmur1 H R | olay:yağmur gün
H!: Çamaşırlar! Rüstem çamaşırlar dışarıda, koş!
R: Biraz önce hava günlük güneşlikti, ben un seriyordum, nereden çıktı bu?
H: Bilmiyorum, biri tepeden kovayı devirdi sanki. Sen çarşafı al, ben gömlekleri alırım. Hayır, kuru elle tut, un var elinde, hamur olacak hepsi.
R: Oldu bile.
~ H: Yağmur haber vermeden, bir anda indi.
~ R: Unlu elle ıslak çarşaf tuttu, çarşaf hamur oldu.

@o-yagmur2 B T | yağmur
B: Şu yağmurda da oltanın başında oturulur mu be dayı, sıçan gibi oldun.
T: Balık ıslanmaktan korkmuyor, ben niye korkayım. Yağmur yağınca solucan suya düşer, balık yukarı çıkar, bütün sene bunu bekler hayvan.
B: Sen de bütün sene hasta olmayı bekliyorsun. Geçen kış üç hafta öksürdün, duvar sallanıyordu.
T: O dumandandı. Yanaş, sırtını rüzgâra ver, benimkini de kapat. İşe yara biraz.
~ B: Yağmurda balık yukarı çıkarmış, solucan düşüyor diye.
~ T-B +1

@o-yagmur3 E H | yağmur
E: Anne ağzımı açınca içine giriyor yağmur. Tadı yok.
H: Gir içeri, saçın yapıştı kafana.
E: Biraz daha durayım. Karabaş da duruyor.
H: Karabaş silkelenince kuruyor, seni ben kurutuyorum her seferinde.
E: Ben de silkelenirim. Bak.
H: Bütün suyu bana attın Elif. Bir daha yap bakayım, güzel yaptın ama şu tarafa dönerek.
~ E: Yağmurun tadı yok.
~ E-H +1

@o-elma E R | gün olay:ağaç
E: Baba, ağaç sallandı, rüzgâr yoktu ama.
R: Kuş konmuştur.
E: Üç elma birden düştü. O kadar ağır kuş yok ki. Bir de ben tam altındaydım, yukarı baktım, elma istiyorum demiştim içimden.
R: İçinden mi dedin, sesli mi dedin?
E: İçimden. Şimdi armut diyorum, bekliyorum.
R: Elma ağacı armut vermez kızım, içinden de desen vermez.
E: Belki bilmiyordur bizim ağacın elma olduğunu.
~ E: İçinden elma istedi, ağaç sallandı, üç tane düştü.
~ R: Elif ağaçtan armut bekliyor.

@o-top E B | gün olay:top
E: Bekir Amca topumu gördün mü? Salıncağın orada bırakmıştım.
B: Topun demin tepemden geçti gitti. Sen atmadın mı?
E: Ben buradaydım.
B: O zaman biri seninle oynamak istiyor herhalde, ama görgüsüz biri, adamın kafasına atıyor.
E: Ben ona geri atayım. Nereye atayım?
B: Yukarı at. Ama benden uzakta at.
~ E: Biri onunla top oynuyor, yüzünü göstermiyor.

@o-saat H T | olay:saat
H: Baba, sana da öyle geldi mi? Daha az önce ocağa su koydum, bir baktım gün kaymış gitmiş.
T: Yaşlanınca öyle olur.
H: Yaşlanmak değil bu. Gölge şuradaydı, şimdi şurada. Su daha kaynamadı bile, ama gün gitti.
T: Balık da şaşırdı, akşam yemi vaktinde sabah gibi atladılar. Ben karnıma bakarım. Karnım acıktıysa öğlendir, uykum geldiyse gecedir, geri kalanı güneşin derdi.
~ H: Günün bir parçası birden kayboldu, su kaynamadan.
~ T: Saati karnından okuyor.

@o-cati R H | olay:çatı
R: Halime, üşüyor musun?
H: Üşüyorum. Tepemden bir esinti geldi, başımı kaldırdım, gökyüzünü gördüm. Çatıya baktım yani, gökyüzü vardı.
R: Ben de gördüm. Sonra yerine oturdu, bir tek kiremit oynamadan. Aşağıdan baktım, çivilerin hepsi yerinde.
H: Biri tencerenin kapağını kaldırıp içine baktı gibi. Biz de içindeki nohut gibi kaldık.
R: Kapağı kapattı ama, o da bir şey.
H: Bir dahaki sefere saçımı toplamış olayım bari.
~ H: Biri evin çatısını kaldırıp içeri baktı.
~ R: Çatı kalktı indi, tek kiremit oynamadı.

@o-cark1 H B | gün durdu
H: Bekir, çark dönmüyor, Rüstem nerede?
B: Başında duruyor, bakıyor. Yarım gün öyle bakar o, bilirsin, bakarak döndürecek sanki.
H: Dönmeyince sessizlik oluyor bak, duyuyor musun? Ben bu evde ilk defa kendi adımımı duydum bu sabah.
B: Ben de senin söylendiğini duyuyorum odunluktan. Çark dönsün bence.
~ H: Çark durunca evde kendi adımını duyuyor.
~ B: Çarkın sesi Halime'nin söylenmesini örtüyormuş.
`);
