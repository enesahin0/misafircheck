# Araç ve fizik

## Gövde (`motor/araclar.js`)

- 4,25 x 1,72 m, ekranda 21x9 piksel. Üç kutu: kaput 7, tavan 5, bagaj 4-5 piksel.
- Kabin alçak ve dar (tavan 1,33 m). Uzun kabin arabayı oyuncak yapar.
- Camlar lacivert siyah. Gündüz ön camda tek açık yansıma parçası, gece yok.
- Yan yüz çok koyu, altta bir sıra daha koyu.

## Menteşeli parçalar

`b.pan = { kaput, bagaj, sag, sol }`, her biri `{ a: açı, v: hız, h: denge, acik, yok }`.
Açılınca altındaki boşluk koyu görünür, parça ayrı çizilir ve yolda sallanır. Çarpışmada en yakın parça açılır, 8,5 m/s üstünde kaput kopar.

## Çarpışma

- Gövde küre öbeği, çözüm ardışık itme. Ezilme **kalıcıdır**.
- İzlenesi kaza 8-10 m/s yaklaşma hızıdır. 15 m/s arabayı buruşuk kâğıda çevirir.
- Arabalar temas halinde 20-30 derece döner, durur, farları yamuk yanmaya devam eder, 1,5 saniye sonra dörtlüler başlar.
- Patlama yok. Sıra: temas, parçalar, buhar, birkaç saniye sonra alev.
- Bir gövde .3 saniyede bir kez parça saçar. Bu sınır kalkarsa sürtünme sırasında yüzlerce parça çıkar.

## Devrilen direk

Fizik gövdesi olarak bırakma, arabanın üstüne yaslanır. `broke()` onu fizikten çıkarır, `yikik` listesinde dibinden döndürür: `hız += 3.4 * sin(açı) * dt`, yerde bir kez hafif sekme.

## Süspansiyon ve yol

Işın yaylı, dört teker. Kasiste burun kalkar iner. Tutuş: asfalt .72-.85, buz .24, ot .42-.55.

Dörtlükler `[x, y, z, w]` sırasındadır.
