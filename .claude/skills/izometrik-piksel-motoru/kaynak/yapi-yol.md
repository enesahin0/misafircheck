# Yapı, yol, nesne

## Bina (`ev()` ve `cati()`, `motor/yapi.js`)

- Pencere camı **2x4 piksel**. Söve yalnız **solda ve altta**, 1 piksel, açık. Yanan camda sağ söve de yok.
- Cam: sönük (58,64,76), yanan düz amber (240,192,112). Yanan oranı %35-50.
- Dipte 2 piksel koyu subasman, saçak altında koyu şerit.
- Ahşap hatıl **tam 1 piksel**, neredeyse siyah. Yatayları 2:1 merdiven yapar.
- Duvar düz renk. Tuğla dokusu bile ±%8'i geçmez. Renk değişimi lambadan gelsin.
- Çatı 2 piksellik hücrelerden: kar saçakta **yırtık** biter, altından 2-3 piksel koyu kiremit görünür, içeride tek tük koyu piksel kalır. Mahya kesikli çizgidir.
- Baca: karlı başlık, üstünde siyah anten.
- Vitrin: büyük açık sarı bloklar, çizgili tente, yere düşen kısa ışık.
- Evin dış çizgisi sert siyah olmaz (kimlik 8-127).

```js
const s = ev(m, x, y, 11, 6, { seed: 3, hatil: 1, kar: .9, isik: .5, id: 20 });
scene.chimneys.push(...s.baca);
```

## Anadolu yapıları (`motor/mimari.js`)

`konak`, `tasEv`, `kerpicEv` hepsi `(S, x0, y0, en, boy, {id, seed, duvar, cati, isik, kar})` alır. Ayrıca `serander`, `avluKapi`, `cami(S, x, y, {id, w, H, kar})`. Atölyede "Anadolu evleri" ve "Cami" masaları.

- **Biçimi doku değil çizgi anlatır.** Duvar düz tek renk; üstüne 1 piksel hatıl, köşe direği, söve. Taş yalnız alt katta, birkaç soluk derz ve almaşık köşe taşı.
- **Konak**: taş alt kat + kireç sıvalı üst kat, üst kat 0,5 m taşar, ortada eliböğründeli cumba ve kendi küçük çatısı. Üst pencereler ince uzun (0,5 x 1,4 m), ikişerli üçerli.
- **Saçak dar olsun (0,35-0,45 m).** 30 derecelik kamerada geniş saçak üst katı tümden örter.
- **Kırma çatı**: kiremit sıraları eğim boyunca iner, mahya ve sırt çizgisi açık. Dış çizgi kimliği 8-127; sert siyah çizgi çatıyla duvarı koparır.
- **Toprak dam**: ince kenar, altında yuvarlak hezen uçları, üstünde loğ taşı ya da serili biber. Kalın dam evi mantar yapar.
- **Kubbe**: normali yumuşak ver, 24 dilimden her üçüncüsünü koyult. Düz yüzlü kubbe top gibi durur. Altında pencereli sekizgen kasnak.
- **Revak**: sütun, başlık, kemer ayağı birbirine değmeli; 2 piksel boşluk bile çatıyı havada gösterir.
- **Minare**: kaide `MAT.ALTKAT` ile ikinci gölge katına yazılır. Yoksa şerefeyle kaide arasındaki gövde kendi gölgesinde kapkara kalır.
- Yerleşim: konaklar meydanda, taş evler yol boyunda, toprak damlılar yamaçta. Öndeki ev camiyi örtmesin.

## Yol

- Asfalt yol boyunca uzayan 1 piksellik çizikler, birkaç yuvarlak koyu leke, seyrek açık benek.
- Kenar çizgisi 1 piksel, kırık beyaz. Orta çizgi kesik.
- Karda: teker izi koyu, izlerin arası kirli gri, kenarda alçak yığın.

## Yol nesnesi (`NESNE`, `motor/nesne.js`)

En ince parça **.2 m** (1 piksel); daha incesi kaybolur ve titrer. İnce nesnede çizgi yok (kimlik 0-7), hacimlide yumuşak çizgi (8-127), araçta siyah (128+).

- Levha önü renkli, arkası gri. Üçgen kırmızı, içi tek iki beyaz piksel.
- Korkuluk: üst sıra beyaz, altı koyu.
- Ölçü sınaması: nesneyi atölyede tam tur döndür. Her açıdan okunuyorsa tamam.

## Yapı kitaplığı (`motor/yapilar.js`)

Hepsi `(S, x0, y0, en, boy, {...})` ya da nokta ister. Görünen cepheler yalnız **-y** (`yon: 0`) ve **-x** (`yon: 1`); kapı ve vitrin oraya konur.

| Tür | Yapılar |
|---|---|
| Çarşı | `dukkan` (firin, kahve, bakkal, berber, manav, kasap, kumas, bakirci, eczane), `seyyar`, `bufe`, `kahveMasa`, `bank`, `durak`, `direkHat` |
| Bölge evleri | `cantiEv` (Karadeniz), `mardinEv`, `egeEv`, `apartman`, `gecekondu` |
| Anıt | `hamam`, `han`, `saatKulesi`, `kumbet`, `konakResmi`, `kale` |
| Çalışan | `suDegirmeni`, `yelDegirmeni`, `benzinlik`, `ahir`, `kopru`, `sadirvan`, `cardak`, `kumes`, `haliAski` |

- Dönen, sallanan, yanan her şey `yapiCanli` içinde her kare çizilir; duvar bir kez çizilir. Cephe yardımcısı `yuzey(m, yon, x, y)` canlı çizimde `U.m` değiştirilerek kullanılır.
- Tabela tentenin üstünde kalmalı, yoksa kamera açısından görünmez.
- Kepenk metal grisi olmalı: dükkânın rengiyle aynı olunca kapalı olduğu seçilmez.
- Kahvenin, dükkânın önüne (ekranda alt tarafına) ağaç koyma, içini kapatır.
