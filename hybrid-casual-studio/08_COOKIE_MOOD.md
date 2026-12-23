# 08 — Cookie Mood (eski adı Son Hamur)

Popati'den tamamen ayrı bir oyun. Kod `hamur/` klasöründe; ortak tek şey geliştirme araçları. Kurucunun kararları: kedi yok, Popati parçası yok, oyunun kalbi hamurun hareketi ve sesi, masa vitrindeki gibi (ahşap, un, pencere gölgesi, yeşil tepsi).

Adı kurucu seçti (22 Aralık). Mağaza aramasında aynı adlı oyun çıkmadı; marka kaydı **bakılmadı**.

**Renkler (22 Aralık):** kurucu eski koyu ahşabı "iç karartıcı" buldu. Ana takım artık kiraz kırmızısı `#e8262b`, süt beyazı `#fff8ea`, açık akçaağaç masa, nane yeşili tepsi ve tezgâh önü, güneş sarısı. Fırının duvarı düz karo, **açık mavi** (kurucu seçti; öteki denemeler `oven.py` içinde `WALL`). Koyu kahverengi zemin kullanılmaz; ışık beyaz gün ışığıdır.

## Kural

1. Tepsideki bakır kalıbı hamura sürükle, kes. Kurabiye tepsiye uçar.
2. Kalıp sığmayınca artanı yoğur: parçalar birleşir, yeni ve daha küçük bir hamur açılır. **Her yoğurma tam 1 kare hamur yer**; tuşun üstünde yeni hamurun şekli önceden görünür.
3. Çikolatalı siparişler damla olan yerden kesilir ve yoğurmadan önce çıkarılmalıdır.
4. Tepsi dolunca fırına girer. İstenen renkte çıkarmak bir mühür kazandırır.
5. Kakaolu bölümlerde hamurun bir yanı sade, bir yanı kakaoludur. Yoğurunca karışır ve **ebruli** olur. Sade ve kakaolu siparişler yoğurmadan önce, ebruliler sonra kesilir; düz renk bitmeden yoğurma tuşu açılmaz.
6. Her bölümde **3 mühür** vardır: siparişi bitir, en az yoğurmayla bitir (ek hamur alınca kaçar), istenen renkte pişir (yanık ya da çiğ tepsi yeniden pişerse kaçar). Kazanılan mühür hep kalır; eksik kalan bölüm sonundaki "Tekrar dene" ile tamamlanır. Geri alma ve aşçıya sorma bedavadır.
7. Mühürler vitrindeki 8 ekmeği açar: 5, 12, 20, 32, 48, 68, 92, 120 (toplam mühür; bölüm başına 2 mühür vitrini son bölümde doldurur). Artan hamur ödül değildir. Can, altın yok.

## Eksikler listesi (önceki vitrine göre) ve durumu

| Eksik | Yapılan |
|---|---|
| Yoğurma kendi kendine oluyordu | Parmakla bastırılır, çekilir, bırakılır; hamur esner ve titrer. Merdaneyi oyuncu gezdirir. Oyun kendisi yapmaz; uzun beklenirse eldiven gösterir |
| Ses azdı | 21 ses, 42 kayıt; hepsi gerçek kayıt (freesound.org, CC0, liste `hamur/src/snd/CREDITS.md`). Yoğurma ve merdane sesi parmağın hızını izler |
| 3 bölüm vardı | 62 bölüm (16'sı kakaolu, 6'sı sarı ve mavi); en az yoğurma sayısı hesapla kanıtlı (`tools/levels.ts`, `tools/cocoa.ts`, `tools/colour.ts`). 62'den sonra 20 ve sonrası dönerek gelir |
| Amaç yoktu | Mühürler, vitrin ve bölüm görevleri |
| Fırın yalnız geçişti | İçi görünmeyen, yüzü olan kırmızı beyaz fırın: kapak açılır, tepsi girer, kapak kapanır. Zilli saat çıkar, tık tık işler; kadranda tek yeşil bölge ve saatin üstünde BEKLE / BAS! yazısı vardır. **Yalnız saate** basınca çalar ve tepsi çıkar; ilk pişirmede ibre yeşilde oyuncuyu bekler. Ekmek pişirme de aynı fırında |
| Menü yoktu | Logo, dokununca yerinde çöküp geri esneyen hamur, Başla, Ayarlar, Vitrin. Başla'da tuşlar gider, logo yukarı uçar, hamur kalır, görevler gelir |

## Teknik

- `rules.ts` kural ve çözücü, `dough.ts` canlı hamur (Three.js yükseklik alanı), `sound.ts` sesler (kayıtları `art/sounds.py` keser), `main.ts` akış, `text.ts` Türkçe ve İngilizce, `plan.ts` bölüm sırası, görevler ve gelen müşteri.
- Çizimler Blender'dan: `hamur/art/` (`bake.py` kurabiye ve kalıplar, `people.py` aşçı ve mahalleli, `ui.py` tente, tezgâh önü, paneller ve simgeler, `oven.py` fırın, duvar, saat ve düz tuşlar, `logo.py` logo ve menü tuşları, `order.py` sipariş kutusu ve tabelalar, `kitchen.py` mutfak, `pack.py` küçültme). `kit.py` için `tools/art/` klasörüne bakar.
- Çalıştırma: `npm run hamur`, tek dosya: `npm run hamur:single`. Testler: `tests/hamur.test.ts`, `tests/hamur-colour.test.ts`.
- Renkli hamur: kare değerleri 5 sarı, 6 mavi, 7 yeşil; `tone` içinde `-` = serbest renk. Seçmeli kalıplar: `Level.either` çiftleri. Kutular `src/boxes.json`, kayıtta `boxes`.
- **Deneme kısayolu:** menüde "Bölüm N" yazısına yarım saniye basılı tutunca bölüm seçme kartı açılır (`main.ts` içinde `TRIAL`). **Mağaza sürümünde `false` yapılacak.**

## Sırada

Düzeltilen hata (22 Aralık): merdane 60 karede hiç bitmiyordu; yalnız yavaş ortamda denendiği için gözden kaçmıştı. Hareketi artık `roller.ts` içinde ve 9-144 kare arasında testli.

Kayıtlar: eski sürümde 8. bölümü geçmiş oyuncu, yeni hamuru baştan öğrensin diye 8. siparişten sürer; kap ve vitrin korunur. Sarı ve mavi hamurdan önceki sürümde 21'i geçmiş oyuncu da 22. bölümden sürer. Mühürlerden önceki kayda bitmiş her bölüm için 2 mühür yazılır, açılmış ekmekler kalır. Çay saati kutusu üçüncü ekmekle (baget) gelir.

Düzeltilen resimler (22 Aralık): bütün çam kurabiyelerinin gövdesindeki siyah delik kapatıldı (`bake.py` içinde `solid`); iki renkli bölümlerde kalıbın içindeki hamur artık resmin üstüne konmuyor, kalıpla birlikte çizili (`full_*`).

Kurucunun gördüğü kusurlar (22 Aralık, düzeltildi): hamurun kenarı tırtıklıydı (`dough.ts` `upload`: kenardaki noktalar dış çizgiye oturtulur), aşçı tepsiye değmiyordu, konuşma balonunun ucu kırıktı, BAŞLA'daki harflerin içi doluydu, COOKIE'deki E belirsizdi, MOOD'daki kurabiyeler aşağıdaydı, dil ağız çizgisinin içinden geçiyordu. Uygulama simgesi artık ısırılmış, göz kırpan kurabiye; damlaları dağınık, logodakiler eskisi gibi. Yarım bırakılan bölümden menüye dönüp küçük bir bölüme başlayınca oyunun takılması da düzeltildi.

**Tente ve tabela inişi (22 Aralık):** vitrinde önce tente yukarıdan iner (`.tente`, resim `awnshop`), sonra tabela ipleriyle düşüp hafif sallanır (`.board`, `tabela0` tek parça tahta, `tabela2` ışıklı). Bölüme girerken ve her yeni bölümde aynı sıra: tente, yuvarlak tuşlar, bölüm tabelası. Çay saati bitince eski tabela yukarı çekilir, ışıklısı iner. Tente artık `shop` resminin içinde değil, ayrı parça. "Hareketi azalt" açıksa hepsi yerinde durur.

**İş oyuncunun elinde (22 Aralık, "sanki hiç bi şey yapmıyoruz"):** ilk açış, yoğurma, merdane, "Fırına ver" ve süsleme artık hep oyuncuda; kendi kendine yapan kod kaldırıldı (`guide` yalnız eldiveni oynatır). Fırında yeşil alan bölümle daralır (`green`, ilk üç pişirmede 1,35 saniye, en dar 0,90), erken = çiğ, geç = koyu, çok geç = yanık (`COAL`), çiğ ve yanık yeniden pişer. Görev kartı açıkken ev ve ayar tuşları çalışır. Çay saati kutusu vitrinde altta, kendi yerinde. Fırın ekranına tente, yeşil tezgâh ve mutfak eşyası denendi, kurucu beğenmedi, **eski sade görünüme dönüldü**.

**Elle kesme denemesi (22 Aralık, kurucu istedi; menülü sürümü 23 Aralık bölümünde):** ayrı sayfa, artık `npm run hamur:elle`, aşağıya bak. Kurucunun derdi: "oyunda hata yapma şansım yok".
- Hamurda kare yok (`src/free.ts`): kalıp nereye konursa oradan keser, taşan yer kurabiyede eksik kalır. Doluluk %96,5 ve üstü Mükemmel, %86 ve üstü İyi, altı Kötü. Kötü kesim bölümü bitirmez. Geri al yok.
- Merdane hamurun üstünde gezdirilir (`Spread`): yalnız geçtiği yer açılır, aynı yerden geçmek bir şey kazandırmaz, hamur kesik çizgili en büyük alana kadar büyür. Küçük merdane en iyi 5, orta 2, büyük 1 çekiş (`tools/pins.ts` ölçer). En iyi sayı Mükemmel, 1-2 fazlası İyi.
- Merdane hiç dönmez, hep yatay durur ve parmağı izler; yalnız yukarı aşağı gidiş açar. Her geçiş bir çekiştir, parmak kalkmasa da yön dönünce yenisi sayılır.
- Denge `tools/balance.ts` ile ölçülür (dikkatli, normal, özensiz üç oyuncu). Kurucu "yoğurunca kesin kazanıyoruz" dedi: artan hamur yoğurunca hep geri geldiği için az kurabiyeli bölümde sona doğru hamur bollaşıyordu. Çözüm: küçük kalıp, çok kurabiye (7, 8, 10; tepsi başına en fazla 4, dolan tepsi kayıp gider), hamur gerekenin 1,60 / 1,48 / 1,36 katı, her yoğurmada %15 kayıp, yeni açılan hamur bir kez kesilmeden yoğrulmaz. Sonuç: dikkatli hepsini tam çıkarır (0-2 yoğurma); normal oyuncu 1-2, özensiz 1-3 kurabiyeyi eksik bırakır; normalin hepsini tam çıkarma payı bölüm 1-3 için yaklaşık %29, %21, %5.
- Yoğur'a basınca kalan hamur 3-6 parçaya ayrılır (`Heap`). Dokunulan parça parmağa yapışır, kıvrılıp yumru olur, sürüklenince uzar, ortadaki topağı ezip içine karışır; hamur miktarı yolda değişmez. Sonra yoğurma ve yeniden açma gelir.
- Kurucu beğenirse sıra: elle süsleme (kurabiye başına 2-3 saniye, aynı üç söz), sonra merdane geliştirme ve özellikli merdaneler (mühürle), sonra 62 bölümün hamur miktarını yeniden ayarlama. Üç mühür kesme, pişirme, süsleme olur.

**İki tepsi, canlı logo, yanan kurabiye (22 Aralık, kurucu istedi):**
- Bir tepside en fazla 4 kurabiye durur. 5 ve üstü siparişler iki tepsiye bölünür (`Level.first`, bölmeyi `tools/trays.ts` yapar; yoğurma sayısı değişmez, dikkatsiz oynayışın kazanma oranı eskisine yakın tutulur). İlk tepsi dolunca sağa kayıp gider, ikincisi gelir (`main.ts` `swap`). "Sırada" etiketi ikinci tepsinin kalıplarını önceden gösterir. Tek pişirme: iki tepsi arka arkaya fırına girer. `tools/levels.ts`, `cocoa.ts` ya da `colour.ts` yeniden çalıştırılırsa ardından `trays.ts` de çalıştırılmalı.
- Kurabiyeler tepside gerçek enlerine göre ortalanır (`WIDE`).
- Yanan tepsi çöpe gider: oyuncu yeni hamuru yoğurur, hamur kalıplara dolar, sonra yeniden pişer (`afresh`). Kesme bulmacası tekrarlanmaz. Çiğ kalan tepsi eskisi gibi fırına geri girer.
- Yoğur tuşunda küçük hamur resmi yok, yalnız yazı.
- Logodaki iki kurabiye canlı (`mood.ts`): göz kırpar, bakışır, güler, dokununca kıkırdar. Parçaları `art/logo.py faces bodies title`.

**Temeli oturtma (22 Aralık, kurucu onayladı, ayrıntı `12_COOKIE_MOOD_KARAR.md`):** ilk 10 bölüm yenilendi (`levels.json` ilk 8, `cocoa.json` ilk 2). Artan hamur ödülü kalktı, üç mühür geldi (`plan.ts` `NEED`, `sealsIn`; kayıtta `seals`, `boxSeals`). Merdane tek uzun çekişle açar (`roller.ts` `PASS`). Aşçı artık hamurun üstünde, görev haplarının yerindeki şeritten konuşur (`.tip`); müşteri yine tepsinin arkasından çıkar. Kalıp sığmayınca aşçı duruma göre "geri al" ya da "yoğur" der. Deneme kartında "Her şeyi sıfırla" var. Sırada: kurucu ve tanıdıkları ilk 10'u oynar, sonra 11-62 düzenlenir.

**APK yalnız kurucu isteyince yapılır** (22 Aralık kararı).

Gerçek telefonda akıcılık ve ses denemesi, marka kontrolü (bakılmadı), reklam ve satın alma (şu an yok; "bir avuç hamur" bedava). **Android paketi hazır** (`com.cookiemood.game`, Android 8+): `npm run hamur:apk` → `hamur/android/app/build/outputs/apk/debug/app-debug.apk`. Deneme imzalıdır, mağazaya konmaz. Simge: `art/appicon.py` → `tools/icons.ts`. Gerçek telefonda henüz denenmedi.

**Elle süsleme (denemede, 23 Aralık):** pişen kurabiyeler sırayla büyük tabağa gelir. 1) Krema torbasıyla noktaların üstünden geçilir (`ice.ts`: `track` yolu kurabiyenin kendi kenarından çıkarır, eksik kesilmiş kurabiyede de çalışır; `Piping` izler ve puanlar). 2) Halka kapanınca içi parlak krema ile dolar (`Glaze`, yükseklik haritası ışıklandırılır). 3) Süs serpilir (`strewn`: kremanın üstüne ve her yanına). Puan = %70 çizgi + %30 süs; ≥ %92 Mükemmel, ≥ %75 İyi. Parmak nereye basarsa bassın torba en yakın noktadan başlar, kaldırılınca kaldığı yerden sürer. Masa ve parmak `icetable.ts`, çizimler `art/decor.py` → `src/deco/`, testler `tests/hamur-ice.test.ts`. Sonuç kartında Merdane, Kesme, Süsleme ayrı yazar. Asıl oyuna geçmedi; kurucunun kararını bekliyor.

## Genişletme planı (kurucu onayladı)

Kurucu: "bu amaç tam yeterli değil gibi." Bakılan oyunlar: Good Pizza Great Pizza (hikâyeli müşteriler, gün gün ilerleme), Color Block Jam (buz, sandık, zincir, ip gibi engeller), Jamcutter (yanık kabuk, kuru üzüm, kâğıt, ekşi maya tek tek gelir; günlük tahta, sonsuz mod), Gossip Harbor (sipariş yaparak yanmış lokantayı onarma).

1. **Amaç:** kapanmak üzere olan mahalle fırınını ayağa kaldırmak. Kazanç fırın, tezgâh, tabela, vitrin onarır.
2. **Müşteriler:** her siparişin sahibi, kısa sözü ve bazen özel isteği var ("en fazla 1 kere yoğur", "yarısı kakaolu").
3. **Yeni hamurlar, her 10 bölümde bir:** iki renkli kakaolu hamur (yoğurunca ebruli olur; düz renkler önce, ebruli sonra), mayalı hamur (bekledikçe kare kazanır), soğuk tereyağı parçaları (yoğurmadan kesilmez), fındık (üstünden kesilmez).
4. **Mod:** günlük sipariş ve sonsuz gece vardiyası.

Durum: 2, kakaolu hamur, sarı ve mavi hamur, ilk sipariş kutusu ile yeni tabela **yapıldı**. Kurucu oynayıp karar verince sırada: öbür ürünlerin kutuları (1'in devamı), soğuk tereyağı, yönlü merdane. Gerekçeler `10_COOKIE_MOOD_ZENGINLESTIRME.md`.

### Kişiler (kurucunun kararı, 22 Aralık)

- Müşteri siparişinde **kişisel yorum yok** ("dişlerim gitti" gibi). Sipariş notu da yok: kalıplar zaten ne kesileceğini söylüyor. Bölüm görevleri kısa ve nesnel yazılır.
- Müşteri yalnız bölüm sonunda tepsinin arkasından çıkar ve teşekkür eder. 7 mahalleli sırayla gelir.
- Öğreten kişi **aşçıdır**. Tepsinin arkasından çıkıp kısa bir cümle söyler; yeni bir şey ilk birkaç kez anlatılır, sonra yalnız sorulunca (sağ alttaki aşçı tuşu) ya da yoğurma kilitliyken basılınca.
- Kişi resimleri hep bir şeyin arkasından çıkar; kesik büst olarak ortada durmaz.

### iPhone kaydından çıkanlar (22 Aralık)

- Kurucu bilgisayarda üretilen sesleri beğenmedi; sesler artık gerçek kayıt. Yeni ses yalnız CC0 olabilir ve listeye yazılır.
- Süren sesler (yoğurma, merdane, fırın) her ekran değişiminde kapanır (`snd.hush`).
- Merdane kenar resmi (`border-image`) ile çizilince iPhone'da görünmedi; şimdi üç ayrı resim. iPhone'da yeniden denenmesi gerekir.
- Tepsi fırına oranı bozulmadan, açık kapağın üstünden girer; ağzın üst kenarı onu örter.
- ~~Saate erken basmak pişirmeyi bitirmez, "DAHA DEĞİL" der.~~ (23 Aralık: her an basılır, erken çıkan az para eder.)

### Menülü elle oynanış (23 Aralık, kurucu istedi)

Kurucu: "normal menülü halini atsana bi bu şekilde". Elle açma, kesme, toplama ve süsleme artık bütün oyuna takılı bir sürümde: `npm run hamur:elle` → `hamur/dist-elle/index.html`. **Asıl oyun (kareli kesim) değişmedi**; `__HAND__` yapı ayarı kapalıyken aynen derlenir. Eski tek başına deneme sayfası kalktı.

- **Kod:** `src/hand.ts` elle oynanış (`createHand`: `build, play, decorate, stop, layout, frame`). Menü, fırın, mühür, vitrin ve ayarlar `main.ts` içinde kaldı. Kayıt ayrı: `cookiemood-elle-v1`.
- **Bölümler:** 58 bölüm (40 sade, 18 iki renkli) + "Çay saati" kutusu, `src/hand.json`. `tools/tune.ts` hesaplar: hata payı olan bir taklit oyuncu her hamur miktarını 24 kez oynar, dikkatli oyuncu hep kazanır. Kesme mührünü alma payı ilk bölümlerde %90-100, sonlarda %50-70; her beşinci bölüm biraz kolay. Bunlar **gerçek oyuncu verisi değil**.
- **Merdane:** 1-11 küçük (en iyi 5 çekiş), 12-31 orta (2), 32 ve sonrası büyük (1). Boyu hamura göre az değişir (`pinFor`), yoksa az hamur 2 çekişte açılıyordu.
- **Mühürler:** Kesme (hiç "Kötü" yok ve yoğurma sınırı aşılmadı), Pişirme (istenen renk), Süsleme (hiç "Kötü" yok). Yoğurma sınırı çoğu bölümde 1, bazılarında 0, ikisinde 2.
- **Vitrin:** ekmek eşikleri 58 bölüme göre 5, 11, 19, 30, 45, 63, 86, 112 mühür.
- **Bu sürümde yok:** damla çikolata, ikili ve serbest renkli kalıp, geri alma, aşçıya sorma tuşu.
- **Denendi (bilgisayarda, fare ve dokunma taklidiyle):** 1, 2, 3, 4, 10, 27 ve 40 baştan sona, yanan tepsi, kötü kesim, yarıda menüye dönme, baştan başlama, dil değiştirme, sipariş kutusunun başı. Gerçek telefonda denenmedi.

### Kakaolu ve renkli hamur elle oynanışta (23 Aralık, kurucu istedi) + APK 1.1

- **Kural:** hamur iki yarım açılır (sade + kakaolu ya da sarı + mavi). Her kalıbın içinde kendi rengi görünür, kurabiye o yarıdan kesilir. Çizginin üstünden kesmek serbest: kurabiye iki renkli çıkar, yanlış renk eksik sayılır ("Renk karıştı"). Tamamen yanlış yarıya konan kalıp geri döner. Yoğurunca sade + kakaolu ebruli, sarı + mavi yeşil olur; düz renkler bitmeden yoğurma kapalıdır.
- **Yerleri:** kakaolu 7, 9, 13, 16, 19, 23, 29, 33, 39, 46; sarı/mavi 26, 27, 31, 36, 42, 49, 53, 57. Hepsinde dikkatli taklit oyuncu kazanıyor, normal olan %33-100.
- **Araç:** `tools/tune.ts tones`, `weave`, `check`. Testler `tests/hamur-elle.test.ts`.
- **APK:** `VERSION_CODE=2 VERSION_NAME=1.1.0 npm run hamur:apk` artık **elle oynanan sürümü** paketler (aynı kimlik `com.cookiemood.game`, aynı deneme imzası: eskisinin üstüne kurulur). Paketin içindeki dosyalarla 7, 9 ve 53. bölüm bilgisayarda baştan sona oynandı; gerçek telefonda denenmedi.

### Telefon görüntülerinden çıkan düzeltmeler (23 Aralık, kurucu istedi; yalnız elle oynanan sürüm)

- **Süsleme:** krema torbası ve şeker kutusu artık birer eşya. Üstünden **tutulur** ve parmakla birlikte gider; başka yere dokununca zıplamaz, sallanır ve aşçı "Krema torbasından tut!" der. Altındaki halka nereye düşeceğini gösterir. Krema yalnız noktaların yakınında ve kurabiyenin üstünde akar (`Piping.run`), tabağa taşmaz. Boşa sallamak puan düşürür: karalama "Kötü" çıkar.
- **Vitrin:** yandan kayma kalktı. Çizgili tente bütün ekranı örter, arkasında sahne değişir, tente yerine toplanır, tabela iner, ekmekler tek tek konar. Çıkış da böyle (`shop`, `unshop`). Tente ve tabelanın inişi korunur, kurucu seviyor.
- **Vitrin ne işe yarar:** olan ekmeğe dokununca "Günün lezzeti" yapılır; menüde tezgâhta durur, bölüm sonunda müşteriye ikram edilir (yalnız görüntü, oyunu kolaylaştırmaz). Olmayana dokununca kaç mühür eksik ve hangi bölümlerde mühür kaldığı çıkar; dokununca o bölüm açılır. Mühürü dolan ekmek vitrinden de pişirilir ("Hazır!").
- **Bölüm yazısı** başlangıç kartında bir kez, çerçeveli tabela olarak durur; oyun başlayınca yukarı geçer.
- **Gölgeler:** çizimlerin gölgesi resmin kenarında kesildiği için köşeli duruyordu. `tools/shadows.py` gölgeyi şeklin kendisinden yeniden yapar. Yeni tuş ya da tabela çizilince bu araç da çalıştırılır.
- **Devam ve Tekrar dene** birlikte ortalanır.
- Pizza oyunu araştırması ve sıradaki fikirler: `13_IYI_PIZZA_FIKIRLERI.md` (karar bekliyor).

### Kasa ve dükkân (23 Aralık, kurucu istedi: "oyunumuz amaçsız"; yalnız elle oynanan sürüm)

**Amaç:** eski, dökülen bir fırın devraldın; kurabiye satıp onu beş yıldızlı yap.

- **Para:** her kurabiye en çok 10 para (kesme 4, pişirme 2, süsleme 4). Bahşiş: 3 + alınmış parça sayısı + üç mühür birden gelirse satışın dörtte biri. Sipariş kutusu iki katı. Bölüm tam parayı bir kez verir; tekrar oynanınca yalnız en iyi kazancı geçen kısım (en az kurabiye başına 1). Eski kayıtlara bitirdikleri bölümlerin parası sonradan yazılır.
- **Dükkânın içi (3B oda):** menüdeki "Dükkân" ile ya da bölüm sonunda alınabilecek bir şey varken "Dükkâna git" ile açılır. Parmakla sağa sola (biraz da yukarı aşağı) çevrilir; önüne gelen yan duvar kaybolur. 15 parça, üçerli beş takım; her takım bir yıldız. Sıra: zemin, cam, duvar boyası | hamur masası, kırmızı fırın, vitrin | un çuvalları, raf, tezgâh | mikser, yazar kasa, halı | çiçek, kahve masası, dev kurabiye. Fiyatlar 6'dan 220'ye (`src/street.ts`).
- **Alınca:** eski eşya uçup gider, yenisi yukarıdan düşer, ezilip yaylanır, toz kalkar, yanındakiler zıplar; zemin ve boya eskisinin üstünden kayarak gelir. Eşyaya dokununca zıplar.
- **Renkler:** duvar ve zemin dört renk, dokununca bedava değişir.
- **Vitrin** (ekmek rafları) odadaki cam vitrine dokununca açılır; kazanılan ekmekler onun içine dizilir. Mühürler ekmekleri, para dükkânı büyütür.
- **Denge (hesap, gerçek oyuncu verisi değil):** ilk parça ilk bölümden sonra alınır; dikkatli ve normal taklit oyuncu 58 bölüm içinde beş yıldıza ulaşır, yeni parça için en çok 6 bölüm beklenir (`tests/hamur-street.test.ts`).
- **Kod:** `src/street.ts` kurallar, `src/front.ts` dükkân ekranı, `src/room.ts` 3B oda (Three.js), `src/oda.bin` bütün modeller. Çizim: `art/room.py` (oda ve yerleşim kontrolü), `art/room_bake.py` (ışığı ve gölgeyi modelin üstüne işler), `art/room_pack.py` (oyuna paketler). Sesler: `coin`, `till` (gerçek kayıt, CC0).
- **Sıradaki:** beş yıldızdan sonra paranın işi yok. Aday: ikinci dükkân ya da sokağın öbür evleri, fırın adını oyuncunun yazması, bilmece sipariş (`13_`).

### Karar: dükkânın dışı değil içi, düz resim değil 3B (23 Aralık, kurucu)

İlk hâli dükkânın sokaktan görünüşüydü; kurucu beğenmedi, çünkü ayrı çizilen parçalar üst üste biniyordu. Üç bakış örneğinden "karşıdan" seçildi, "2D gibi durmasın, sağ sol yapabilelim" dendi; oda gerçek 3B oldu. **Kural, bütün ekranlar için:** eşya yere, masaya ya da duvara oturur, başka eşyanın içine girmez, ekranda önemli bir şeyi kapatmaz (`room.py check` ve `tests/hamur-street.test.ts` bakar).

### Yenileme animasyonları ve zorluk (23 Aralık, kurucu istedi: "dümdüz oynanıyor"; yalnız elle oynanan sürüm)

**Dükkânda yenileme.** Her eşya türünün kendi geçişi var (`hamur/src/room.ts`, `front.ts`):
- Zemin: karolar öne yakın köşeden arkaya doğru tek tek takla atar, üstünde duran eşyalar dalga geçerken zıplar. Renk değişince de aynısı olur.
- Duvar boyası: gerçek bir rulo sol, arka ve sağ duvarı 17 şeritte boyar, oda ruloyla birlikte döner.
- Eşyalar: eskisi gider, kurdeleli hediye kutusu düşer, iki kez sallanır, kapağı uçar, eşya içinden fırlar. Kamera yaklaşır.
- Cam ve raf: odanın içinden uçup duvara çarpar. Halı: rulo olarak düşer ve açılır.
- Yıldız: arka plan kararır, ışınlar döner, yazı kırmızı levhada durur; yıldız yerine uçmadan önce yazı kaybolur.
- Sayılar: 15 parça, 3'lü 5 takım (5 yıldız), duvar ve zemin 4'er renk, vitrinde 8 ekmek.

**Can ve acele sipariş aynı gün kaldırıldı**, bkz. "Kime yapıyoruz" bölümü. Kalan: bilmeceli ve aklında tut siparişleri.

(Eski hâli)
**Zorluk** (kurallar `hamur/src/order.ts`, denemeler `tests/hamur-order.test.ts`):
- 3 can. Şunların her biri bir can götürür: kötü kesik, eksik kurabiye, yanık tepsi, kötü süs, yanlış kalıp, süresi biten acele sipariş, izin verilenden **fazla yoğurma**. Can bitince müşteri vazgeçer, para gelmez, bölüm baştan denenir. Tek hata bölümü bitirmez.
- Fazla yoğurmanın can götürmesi en önemli kural. Benzetilmiş oyuncuyla ölçüldü (`npx tsx hamur/tools/tune.ts lives 0 4`): yalnız kötü kesik sayılınca neredeyse kimse can kaybetmiyordu, çünkü yeniden yoğurmak bedavaydı. Şimdi ilk 6 bölümde kayıp yok denecek kadar az, 20. bölümden sonra çoğu bölümde normal oyuncuların yaklaşık yarısı en az bir can kaybediyor. Süsleme, pişirme, bilmece ve süre bu ölçüde yok.
- Bilmeceli sipariş (3. bölümde başlar): istenen şekil bilmeceyle anlatılır, kalıbı oyuncu seçer. Her kalıp için 4 bilmece, Türkçe ve İngilizce. En çok 2 bilmece sorulur.
- Aklında tut (5. bölümde başlar): sipariş birkaç saniye görünür, sonra kapanır.
- Acele sipariş (4. bölümde başlar): açma, kesme ve yoğurma sürelidir. Süre biterse bir can ve ekstra bahşiş gider, bölüm sürer.
- Ekstra bahşiş: acele +%50, ipuçsuz bilmece ya da hafıza +%25. Her 10. bölüm ikisi birden. Yeni hamur ve yeni merdane gelen bölümler sade kalır.

## Krema ve süs yeniden (23 Aralık)

Önce krema ray gibi çizgiye oturtuldu. Kurucu: "yönlendirme var, hata sıfıra iniyor; tuttuktan 1 saniye sonra dökmeye başlasın; çizgiyi takip etmesin, hepsinde belli alanlar olsun, nasıl doldurduğumuzla ilgili olsun." Bugünkü kural:

- **Yönlendirme yok.** Krema elin olduğu yere akar: tabağa da, kurabiyenin kenarına da (`ice.ts` `Fill`).
- **1 saniye hazırlık:** alet tutulunca altındaki halka yeşil dolar, dolunca akmaya başlar ve basılı tuttukça akar. Bırakıp yeniden tutunca yarım saniye.
- **İşaretli alan:** kremada kurabiyenin içindeki kesikli çizgili yer; süste kremanın bir parçası (kalpte iç kalp, yıldızda orta daire, ağaçta iki şerit, ayda alt yarı, şekerde orta, havuçta üst, taçta alt şerit, adamda göbek; `ice.ts` `PART`).
- **El hissi:** yavaş = kalın, hızlı = ince, durunca büyüyen birikinti. Halka torbada kalanı gösterir, alanın dışında kırmızı olur. Torba boşalırsa olduğu kadarıyla biter.
- **Puan:** alanın dolan payı eksi taşan. Toplam = krema %60 + süs %40. (Can kalktı; kötü süs yalnız az para eder.)
- Sahte elle ölçüm (24 deneme, 8 şekil): parmak 6 nokta şaşınca neredeyse hep Mükemmel, 15 noktada çoğunlukla İyi, 24 noktada çoğunlukla Kötü (kalp ve yıldız daha affedici). Krema 1,5-8 saniye, süs 1-6 saniye. Gerçek parmakla ölçülmedi.
- Tabelada "Bölüm" yazısı ve kalpler krem alanın içine alındı.

## Kime yapıyoruz ve sakin oyun (23 Aralık, kurucu istedi: "relaxing chill olmalı")

**Kime:** akşam koltukta ya da yolda 5-10 dakika kafa boşaltmak isteyen, fırın ve pasta videosu izlemeyi seven yetişkin. Yarışmak için değil, güzel bir şey yapmak için açar. Bu tanım bizim kararımız, ölçülmüş bilgi değil: "sakin oyun" oyuncusu hakkında internetteki yaş ve cinsiyet yüzdelerinin kaynağı doğrulanamadı. Doğrulanabilen: Sago'nun beş ülkede yaptığı ankette bu oyunlar stres atmak ve baskısız oynamak için açılıyor; Epic'in görüştüğü yapımcılar "kendi hızında, sayaç ve baskı olmadan" diye anlatıyor.

**Ölçü (yeni her fikir için):** oyuncuyu acele ettiriyor mu, emeğini elinden alıyor mu? Evetse girmez. Hata yapılabilir ama bedeli azalan paradır, silinen bölüm değil.

**Kalkanlar:** 3 can, "Müşteri vazgeçti", acele sipariş sayacı, "Daha değil" engeli, ilk pişirmede ibrenin yeşilde beklemesi.

**Yerine gelenler**
- Kurabiye 10 üzerinden değer: kesme 3,5, pişirme 3, süs 3,5. Bölüm sonunda pişirme de yüzdeyle yazar.
- Sınırdan fazla her yoğurma 3 para un tutar, tuşun köşesinde yazar. Bölüm yine biter, kurabiye başına en az 1 para gelir.
- Yanlış kalıp ya da ipucu yalnız ekstra bahşişi (%25) götürür.
- Bilmeceli ve aklında tut siparişleri çeşit olarak kaldı: tek sayılı bölümlerde, sırayla (3., 5., 9., 11...). Arası hep sade.

**Fırın saati** (`green`, `pace` `main.ts`; `bakeScore` `order.ts`)
- Her an basılır. Yeşil = tam puan, iki yanındaki sarı = biraz az, daha erken = az pişti.
- İbre artık bölümle hızlanır: ilk iki pişirme 1,3, sonra 1,7, 9. bölümden 2, 22. bölümden 2,25 kat. Yeşilde kalma süresi 1 saniyeden 0,42 saniyeye iner (eskiden 1,35 - 0,9).
- Çok erken çıkan tepsi çiğdir: oyuncu ister geri verir (puan 0,7 kat), ister öyle bırakır. Yanan tepside hamur yeniden yoğrulur (kurucunun kararı, duruyor).

**Düzeltilen iki hata:** tepsi fırına girerken görünmüyordu (`hole` sınıfının adı toplu değişiklikte bozulmuştu); vitrin resmi yana kaymıştı (elle oynanışın arka plan kuralı vitrini de tutuyordu, artık yalnız `.dn>.bg`).

Kaynaklar: [Sago](https://sago.com/en/resources/insights/the-rise-of-cozy-gaming-across-borders/), [Epic Games](https://store.epicgames.com/news/best-cozy-games-why-cozy-feature-interview?lang=en-US). İkisi de arama özetinden okundu, sayfaların tamamı değil.
