# Evren: yaşayan ada, 1. deneme

Görüntüden bağımsız insan simülasyonu ve onu okumak için `index.html`.

- `cekirdek.js`: rastgelelik, Türkçe ekler, 24 huy özelliği, insan modeli
- `ada.js`: takvim (mevsim 7 gün, yıl 28 gün, ömür yaklaşık 91 gün), ekonomi, yönlü ilişkiler, hafıza, tekrar bekçisi
- `olaylar.js`, `olaylar2.js`, `olaylar3.js`: o gün mümkün olan olaylar ve sebepleri (3: nesiller, torunlar, evlenip gidenler)
- `dene.js oku <ada> <gün>`: bir adanın günlüğü. `hepsi.sh <ada sayısı> <gün>`: denge ölçümü (4 parça paralel)
- `denetle.js <ada sayısı> <gün> <başlangıç>`: tekrar oranı ve mantık hataları
- `nesil.js <ada sayısı> <gün> <başlangıç>`: evlilik, çocuk, torun ve soyların sürmesi

Romantik olaylar yalnızca yetişkinler arasında kurulur; `denetle.js` bunu da sınar.
