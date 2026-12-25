# Yaya sahne (`sahneler/tesis.js`, `motor/tesis.js`)

Oyuncu araba değil insandır. Örnek: dinlenme tesisi, gece dört.

## Sahne anahtarları

| Anahtar | İş |
|---|---|
| `yurur: 1` | Araba sürüşü kapanır, sayfa yürüme tuşlarını ve eylem düğmesini açar |
| `devral(g)` | Oyuncu kontrolü alınca. Sahne kendi kahramanını (`D.ben`) serbest bırakır |
| `eylem(g)`, `hedef(g, x, y)` | E tuşu ya da düğme; zemine dokununca yürünecek yer |
| `buz: 1` | Islak zemin donuk parlar, yağmur halkası çizilmez |
| `vakit.x.kar: 1600` | Sayı yazılırsa o kadar kar tanesi |

`g.eylemS = [ad, iş]` düğmenin yazısıdır; yakında iş yoksa boş kalır. `g.soz(metin, saniye)` altyazıdır.

## Çatısı açılan bina

Üst duvar ve çatı `S.ustM` örgüsüne, alt duvar, zemin ve eşya `S.m` örgüsüne kurulur. `g.acikCati = 1` olunca üst katman çizilmez. Lambalar gölge atmaya devam eder. Çatıya ait yazı, neon ve kar da bu bayrağa bakmalı.

## Adım listesi

`p.isL = [{git: [x, y], h, sn, poz, esya, soz, f}, {kol: koltuk, ...}]`. Yol `YolAgi` ile bulunur, kapıdan geçer. Pozlar: `cay, cayli, sigara, isin, ahize, cep, ovus, camsil`.

## Dersler

- **Yazı ve neon panelden en az .1 metre önde** ya da panelle aynı kimlikte olmalı. Yoksa dış çizgi harfi yer.
- 3x5 harfte M ve W okunmaz: beş piksel genişlik ver.
- Gece ile şafak yan yana konunca bir bakışta ayrılmalı. Yalnız renk değil, gök ışığı da en az bir buçuk kat açılmalı.
- Büyük araç dar kavisi yalnız direksiyonla izleyemez: yanal kaymayı söndür, dönüşü yolun kıvrımından besle.
- Oyuncu kontrolü alınca beklemesin: sırada öne geçir.
- Kar yağan vakitte yer de örtülmeli; iki zemin bir kez boyanır, geçişte değişir.
- Yalnızlık boşlukla kurulur: az insan, az söz, uzak lamba, gidip gelmeyen otobüs. Eşyayla doldurma.
