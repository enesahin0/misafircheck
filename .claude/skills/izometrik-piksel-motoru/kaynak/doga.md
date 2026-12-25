# Doğa

## Yaprak kuralı

Bitki, küçük damgaların yığınıdır (`leafAtlas`, 5 px/m için çizildi, 8,57 px/m'de damga 2 kat basılır). Her damgada **üst piksel açık, orta düz, alt piksel neredeyse siyah**. Tonlar x1.42, x1, x.70, x.36. Otta bu kontrast %62'ye iner, yoksa konfeti olur.

Damga türleri: 0 yaprak kümesi (3-5 piksel), 1 ot, 2 tek yaprak (1-3 piksel), 3 iğne.

- İçte tür 0, **dış kenarda tür 2**: siluet tek tek yapraklarla bozulur.
- Bitkiye dış çizgi konmaz.
- Tepe açık, dip koyu. Aydınlık yükseklikle artar.

## Rüzgâr

Piksel sahnede yaprak **kaynamamalı**. Ağaç çoğu zaman durur; esinti dalgası geçerken yapraklar birlikte 1 piksel yatar, sonra döner.

- Damganın şeklini zamanla değiştirme. `zaman x rüzgâr` çarpımını faz olarak kullanma: rüzgâr değişince faz sıçrar ve oyun uzadıkça kıpırtı büyür.
- Yaprak başına rastgele salınım verme, dalga komşu yapraklarda aynı olsun.
- Ölçü: sabit kamerada bir ağaç pikseli saniyede en çok 0,2 kez belirgin renk değiştirsin. Hem 5. hem 90. saniyede ölç.

## Ağaçlar (`motor/doga.js`)

| Üretici | Boy | Okutan özellik |
|---|---|---|
| `mese` | 9-12 m | Boyun dörtte birinde 3-4 **kalın** dala ayrılır, yaprak yalnız dal uçlarında, tacın ortası açık |
| `saricam` | 11-14 m | Altı koyu, **üstü turuncu** gövde, yassı iğne katları |
| `ladin` | 8-14 m | Dolu koni, yırtık etek, `o.kar` ile kar |
| `kavak` | 10-13 m | İnce uzun sütun, açık gövde |

```js
const L = [], r = rng(7);
m.at(x, y, z, a, t => mese(t, L, 11, r));  // gövde
dik(leaves, L, x, y, z, a);                // yapraklar, aynı açıyla
```

## Çalılar (`CALI`)

`cali, surunen, bodur, geven, yosun, kuru, ot, katirtirnagi, yavsan, cal`. En 7-14 piksel, boy 4-9 piksel. Uç rengi (`uc`) türü belli eder: katırtırnağında soluk sarı, yavşanda gri beyaz. Yan yana 3-4 türü karıştır, tek türü çoğaltma.

Meşede çatal görünmüyorsa alt kümeleri yukarı al: kamera 30 derece olduğundan öndeki küme gövdenin üstüne iner.

## Hayvan (`koyun`, `motor/nesne.js`)

6-7 piksellik hayvan üç şeyle okunur, yoksa taş sanılır:

- Yünün **yanı da aydınlık** (yan yüzlerin yönü yukarı kırık), sırt en açık.
- Kafa koyu ve gövdenin **dışında**; otlarken yerde, yürürken yukarıda.
- Bacaklar koyu, aralarından zemin görünür. Dış çizgi yok.

Sürüde aralık 2,5 metre civarı. Daha sıkı olunca hayvanlar tek öbeğe dönüşür.

## Kaya (`kaya`)

12-18 **büyük** yüz, toplam. Sırt açık (164,165,144), alt yüzler x.55, 1 piksel yumuşak koyu çizgi. Yuvarlak ve çok yüzlü kaya çakıl gibi durur. Büyükler küme halinde, küçükler etrafında.

## Arazi

- 4-5 düz ton, kısa **yatay** fırça vuruşu, geçişler basamaklı. Yumuşak renk geçişi yok.
- Doygunluk düşük (`doy` .85-.95).
- Ot öbek öbek: yoğunluk gürültüyle değişir, aralarda çıplak toprak kalır.
- Yolun üstüne ve yarım metre yakınına taş, ağaç koyma. Araba çarpar.
