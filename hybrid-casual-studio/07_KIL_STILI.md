# 07 — Kil stili (Balık Hikâyesi'nin görsel dünyası)

Kurucu bu görünümü çok beğendi; başka oyunlarda da kullanılabilir. Çalışan örnek: `showcase/balik.js`. Ortak ışık, gölge ve parçacık kodu: `showcase/core.js`.

## Görünümü yapan şeyler

| Parça | Tarif | Kodda |
|---|---|---|
| Malzeme | Mat kil (pürüz 0,62), hafif parmak izi dokusu, kenarda yumuşak parlama | `clay()` |
| Parlak ayrıntı | Yalnız göz, çizme, balık ve halkalarda cila; geri kalan mat | `clearcoat` |
| Işık | Soldan ve önden sıcak güneş, turkuaz yansıma, yumuşak gölge | `sunLight()`, `stage.env()` |
| Kamera | Yukarıdan yaklaşık 40 derece, dar açı, üst ve altta hafif bulanıklık | `view`, `post.tilt` |
| Zemin | Turuncu tahta, turkuaz su: sıcak ve soğuk karşıtlığı | `plank`, `sea` |

## Kişiler

- Büyük kafa, armut gövde, kısa bacak. Yüksekliğin yaklaşık yarısı kafa ve şapka.
- Herkes şapkasından, bıyığından ve gömlek renginden bir bakışta ayrılır.
- Duyguyu dört şey taşır: göz büyümesi, ağız açılması, kolların kalkması, ezilip uzayan zıplama.
- Yazı yerine renkli halka: sarı başlangıç, mavi hedef, kırmızı tehlike.

## Yeni oyunda kural

1. `clay()`, `person()` ve ışık ayarları aynı kalır; değişen yer, eşya ve kuraldır.
2. Her bölümün sonunda dev balık gibi abartılı tek bir an olur.
3. Taşınmadan önce `person()` ve `clay()` `balik.js` içinden ortak bir dosyaya ayrılmalı.
