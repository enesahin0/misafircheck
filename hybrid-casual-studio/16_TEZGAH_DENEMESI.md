# Cookie Mood: tezgâh denemesi (23 Aralık 2026)

Kurucu: "iyi pizza kötü pizza gibi bişeye çevircez, insanlar ürettiklerini satıcaklar". Bu, eldeki 58 bölümlük oyuna dokunmayan **ayrı bir deneme**. Komut: `npm run hamur:tezgah` → `hamur/dist-tezgah/index.html`. Kendi kaydı var (`cookiemood-tezgah-v1`).

## Giriş (2. tur, kurucunun "bodoslama dalıyoruz" yorumundan sonra)
- **Hikâye (altı sahne):** mutlu sokak, camdaki çocuk (oyuncu), birlikte yapılan ilk kurabiye, sönen fırın, mektup + anahtar + eski fotoğraf, sokağa dönüş. "İşin sırrı neşe." "Geç" ile atlanır, menüdeki ayarlardan "Hikâyeyi izle" ile yeniden açılır.
- **Çizim kuralı (kurucu: "bu tarz şeyler istemiyoruz"):** resmin üstüne sonradan insan ya da eşya yapıştırılmaz. Her sahne tek parça 3B çizilir (`hamur/art/tale.py`); ayaklar ve kurabiyeler en alt noktasından ölçülerek yere/tabağa oturtulur, birbirine giren bir şey varsa program `CLASH` yazar. `CLASH` varken resim oyuna girmez.
- **Usta anlatır:** dolap, para, müşteri noktaları ve ev tuşu tek tek ışıklanır. Dokununca devam eder.
- **İlk müşteri ustadır:** önce az para verir, "Satma"yı öğretir; sonra artırır, "Sat"ı öğretir.
- **Derin dükkân:** kapı uzakta. Müşteri kapıdan girer, tezgâha kadar yürür, işi bitince dönüp gider. Dokununca hızlanır.
- **Krema ve süs sınırlı:** altta ne kadar kaldığı görünür. Boşa sıkan yetiştiremez, "Krema bitti!" yazar. Dikkatli elde biraz artar.

## Bir gün
1. **Dükkânda plan:** usta sorar, tezgâhın üstünde kalıplara dokunup tepsi doldurulur (en fazla 4 kurabiye), varsa hamur da seçilir. Fiyatlar kalıbın altında yazar.
2. Yoğur, aç, kes, pişir (eskisi gibi, elle).
3. Süslerken **krema rengini oyuncu seçer**.
4. **Tepsi hazır:** her kurabiyenin yıldızı ve değeri. Dükkânı aç ya da bir tepsi daha yap (günde en çok 2 tepsi, dolapta 8 yer).
5. **Dükkân:** müşteriler kapıdan girer, istediğini söyler, fiyat verir. **Sat** ya da **Satma**. Satmayınca bazısı fiyatı artırır, bazısı gider.
6. **Akşam:** Satış, Malzeme, Kâr ve alınabilecek üç yeni şey.

## Kurallar
- Değer = türün fiyatı × ne kadar iyi yapıldığı. Müşterinin teklifi bunun biraz altında ya da üstündedir.
- Kötü ya da bayat kurabiyeyi herkes almaz.
- Müşterinin pazarlığı huyundan gelir (iyi kalpli, normal, pazarlıkçı, titiz). **Görünüşünden asla.**
- Bayatlama: 1. gün taze ve dumanı üstünde, 2. gün soluk ve ucuz (%85), 3. gün gri, çatlak, yarı fiyat, 4. sabah kalkar.
- Malzeme: sade hamur, pembe ve beyaz krema hep bedava. Özel olanlar kurabiye başına 1-2 altın. Yani para bitse de üretim durmaz.
- Eski sürümdeki un parası burada yok.
- Aynı müşteriler sayfa yenilense de aynı sırayla gelir; gün ortasında kapanan oyun kaldığı müşteriden sürer.

## Kalıplar ve hamurlar (4. tur)
| Kalıp | Fiyatı | Dükkânda |  | Hamur | Dükkânda | Kurabiye başına |
|---|---|---|---|---|---|---|
| Kalp 20, yıldız 22, ay 25 | | baştan var | | Sade | baştan var | bedava |
| Çiçek | 26 | 2. gün hediye | | Çilekli | 2. gün hediye | 2 |
| Şeker | 27 | 40 | | Kakaolu | 60 | 2 |
| Bulut | 28 | 60 | | Limonlu | 90 | 2 |
| Elma | 29 | 80 | | Fıstıklı | 140 | 3 |
| Ağaç | 30 | 100 | | Ebruli | 200 | 3 |
| Balık | 31 | 115 | | | | |
| Havuç | 32 | 130 | | | | |
| Ayıcık | 34 | 150 | | | | |
| Taç | 36 | 180 | | | | |
| Kelebek | 38 | 210 | | | | |
| Adam | 42 | 240 | | | | |

- **Hediye:** ikinci günün sabahı usta çiçek kalıbını ve çilekli hamuru verir; yenilik hemen görülsün diye.
- **Akşam dükkânı** her zaman bir kalıp, bir hamur, bir krema (ya da merdane) sunar; oyuncu seçer. Fiyatlar `GOODS` içinde.
- **Hamur seçimi:** Yoğur'un yanındaki hamur topu. Dokununca hepsi içindeki malzemeyle (çilek, limon, fıstık, çikolata, başak) büyük görünür.
- Kalıp sekizi geçince ikinci sayfa açılır, sığmayan küçültülmez. Kullanılmamış yeni şeyde "Yeni" yazar.
- Süsleme bitince ayıcığa, balığa ve adama göz, çiçeğe orta, kelebeğe gövde boncuğu konur.
- **"Her şeyi aç (deneme)"** ayarlarda; yalnız denemek için, kaydı bozmaz. **Yayından önce kaldırılacak.**

## Müşteriler
Yaş, cinsiyet, ten, göz, saç (renk ve şekil), iç giysi, dış giysi, desen, takı ve isim rastgele birleşir. Mevsim beş günde bir değişir: kışın mont, atkı, bere; yazın tişört ve hasır şapka. Yaşlıların saçı ağarır.

## Dosyalar
`hamur/src/sell.ts` (fiyat, teklif, satılacaklar), `crowd.ts` (rastgele müşteri), `stall.ts` + `stall.css` (ekranlar), `tale.ts` (hikâye), `hamur/art/crowd.py`, `stall.py`, `crowd_pack.py`, `honey.py` (çizimler), `bake.py` + `more_pack.py` (yeni kalıp ve hamurlar, `hamur/src/more/`), `tests/hamur-stall.test.ts`.

## Kurucunun reddettikleri
Kuşlara verme, indirim sepeti, poğaça, simit, pizza, baklava.

## Beğenilirse sıradakiler
Süs seçimi, sandviç ve dolgulu kurabiye, özel siparişler, kurabiye albümü, geri gelen müşteriler, yeni fırın ve makineler. Dengenin (fiyat, müşteri sayısı) gerçek oyuncuyla denenmesi gerekiyor; şimdilik yalnız hesapla denendi.

APK: 24 Aralık 2026, sürüm 1.2 (`VERSION_CODE=3 VERSION_NAME=1.2.0 npm run hamur:apk`; eski 58 bölümlü sürüm için `hamur:apk-elle`). Sonraki derlemede VERSION_CODE en az 4 olmalı.

Deneme sayfası (özel): https://claude.ai/artifact/L2JzzpYiD9VubAYyZhCeWj
