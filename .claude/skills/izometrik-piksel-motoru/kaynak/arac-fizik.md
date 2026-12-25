# Araç ve fizik

## Gövde (`motor/araclar.js`)

- 4,25 x 1,72 m, ekranda 36x15 piksel. Üç kutu: kaput 12, tavan 9, bagaj 7-8 piksel.
- Kabin alçak ve dar (tavan 1,33 m). Uzun kabin arabayı oyuncak yapar.
- Camlar lacivert siyah. Gündüz ön camda tek açık yansıma parçası, gece yok.
- Yan yüz çok koyu, altta bir sıra daha koyu.

## Menteşeli parçalar

`b.pan = { kaput, bagaj, sag, sol }`, her biri `{ a: açı, v: hız, h: denge, acik, yok }`.
Açılınca altındaki boşluk koyu görünür, parça ayrı çizilir ve yolda sallanır. Çarpışmada en yakın parça açılır, 8,5 m/s üstünde kaput kopar.

## Çarpışma

**Ezilme bölgesi** (`motor/fizik.js`). Gövde küre öbeğidir. Temas kuvveti küreye özgü akma sınırını (`akma`) geçerse küre geri itilir (`ezKure`), komşusunu sürükler, kabuk (`deri`) kürelere göre yeniden giydirilir. Enerjiyi ezilme yer, geri sekme olmaz.

- Bir küre en çok 1,25 m gider (uzun araçta 0,8). Kabin buruna göre 2,1 kat sert, burun ezildikçe sertleşir.
- Aynı gövdeye n temas varsa her birinin payı `n^-.75`. Bu olmazsa çok temaslı çarpışma taş gibi sert kalır.
- 11 m/s ile kafa kafaya yaklaşık 0,9 m, ağaca 1 m ezilme doğru görünür. Çarpışma 0,2-0,3 saniye sürer, anlık değildir.
- Kafa kafaya: iki araba da **aynı yöne** 20-35 derece döner. Bunun için darbeden sonra 0,7 saniye lastik tutuşu üçte bire iner (yalnız yatay darbede; rampadan inişte değil).
- Ağaç: burun gövdeyi iki yandan sarar, kaput kabarır. Yaprak 1-2 saniye sonra süzülür.
- Kamyon durmaz, önündekini sürükler. Momentum her zaman korunur: 900 kiloluk kağnıya 15 m/s ile giren araba 8 m/s ile çıkar.
- Ezilen teker eğilir (`egri`) ya da kilitlenir (`kilit`), motor güç kaybeder (`guc`).

**Olay sırası** (`hit`, oyun.js). Darbe tek an değil bir olaydır (`b.vur`), hız değişimi birikir ve eşikler sırayla geçilir: 1 kırıntı ve ses, 1,6 kapak açılır, 2,4 far camı, 5 ön cam, 7,5 tampon, 13 kaput kopar.

- Ön cam **ileri**, arabanın çarpmadan önceki hızıyla uçar ve yerde kalır.
- Araba-araba 10-20 tek piksellik kırıntı, kamyonda 40-80 (sarı turuncu dahil).
- Farlardan biri yanmaya devam eder. Buhar yaklaşık 1 saniye sonra ince sütun olarak başlar, alev daha sonra.
- Kamera sarsılmaz. Kopan parçada dış çizgi olmaz, yoksa siyah leke gibi durur.

**İç içe geçme yok.**

- Duran her şey: `katila(S)` yükleme sonunda çizimin 0,45-1,5 m bandını tarar, kutusu ya da direği olmayan yere kendiliğinden direk koyar.
- Küçük eşya: `S.takim(ad, u, v, açı, [[x0,y0,z0,x1,y1,z1,renk]...], {m, pinned, breakV})`. Duba, kar direği böyle; çarpınca savrulur.
- Canlı: `Senaryo.sakin` insan ve hayvanı gelen araçtan kaçırır, değecekse gövdenin dışına iter, sonra yerine döndürür. Kimse ezilmez.
- Büyük hareketli (kağnı): `pinned` gövde yolda taşınır, `b.dagit` darbede parçalarını saçar.

## Devrilen direk

Fizik gövdesi olarak bırakma, arabanın üstüne yaslanır. `broke()` onu fizikten çıkarır, `yikik` listesinde dibinden döndürür: `hız += 3.4 * sin(açı) * dt`, yerde bir kez hafif sekme.

## Süspansiyon ve yol

Işın yaylı, dört teker. Kasiste burun kalkar iner. Tutuş: asfalt .72-.85, buz .24, ot .42-.55.

Dörtlükler `[x, y, z, w]` sırasındadır.

## Devrilme ve basınç

- Uzun aracı devirmek için süspansiyonla kuvvet yarıştırma: boyuna eksendeki dönüş hızını hedefe çek (en çok 2,3 rad/sn), yana 5, yukarı 4,5 m/sn² ver. Yatınca `vehicle.yatik = true` süspansiyonu kapatır; oval gövde için küçük bir tutucu dönüş gerekir, yoksa yuvarlanıp doğrulur.
- Hikâyede duracağı yer belliyse yavaşlamayı kalan yoldan hesapla: `v² / 2 / kalan`, 2 ile 11 arasında.
- `ai.run = 1` olan senaryo sürücüsü küçük darbede direksiyonu bırakmaz.
- Patlama basıncı `Patlama.it`: uzaklığın karesiyle düşer, ağır gövde az savrulur, yakındaki direk ve bariyer kırılır.

## Araç çeşitleri ve boya yaşı

`makeVehicle(tür, {no, yas, renk})`. Türler `KATALOG` içinde, hepsi atölyede "Araçlar" masasında durur.

- **Yaş** (`yas`): 0 yeni ve parlak, 1 kullanılmış ve tozlu, 2 boyası dökülen, 3 hurda. `no` verilirse renk, yaş, yük, tek göz far ve uymayan yedek kapı ondan seçilir; aynı `no` hep aynı aracı verir. `no` yoksa temiz varsayılan görünüm gelir: hikâye araçları böyle sabit kalır.
- **Doku resim değildir**: `MAT.BOYA + yaş` malzemesi pası, dökülmeyi, tozu gölgelendiricide üretir. Koordinat ezilmemiş sacdan gelir, araç ezilince doku sacla birlikte bükülür.
- Yeni tür: `KATALOG`'a gövde fonksiyonu ekle, boyanmayacak yüzeye (yük, sürücü) `temiz: 1` ver, yay ayarını yaz, atölyede dört yaşta da bak, sonra trafik listesine kat.
- Trafikte karışım olsun: hepsi hurda ya da hepsi yeni sokak sahte durur.
