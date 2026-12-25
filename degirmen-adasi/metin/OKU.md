# Metinler

`1-hikaye.js` uzun hikâyeler, `2-ogrenme.js` öğrenme ve oyuncunun yaptıklarına tepkiler, `3-gundelik.js` günlük konuşmalar, `4-isler.js` gündelik işler, `5-mevsim.js` mevsime ve havaya bağlı işler. Hepsi elle yazılır.

    @ad KİŞİLER | koşullar
    H: söz            (H! bağırır, H~ fısıldar, H_ üzgün, H^ güler)
    > H al iğne       (sözden önce yapılır; en sondaysa konuşma bitince)
    = H ver T; T bak  (üstteki sözle birlikte yapılır, bitmeden sıradaki söz gelmez)
    ~ H: aklında kalan
    ~ H-R -2          aralarındaki bağ

Kişiler: R Rüstem, H Halime (karı koca), T Temel (Halime'nin babası), B Bekir (Rüstem'in kardeşi), E Elif (kızları, sekiz yaşında).

Koşullar: `gün sabah akşam gece yatak yağmur durdu` (çark durmuş), `kuru karsız ılık buzsuz karyağar` (hava), `dış uzak`, `yer:masa` (nerede konuşulur), `tek` (bir kere yaşanır), `sonra:ad,ad`, `olay:kapak|firlat|kayık|yağmur|ağaç|top|saat|çatı|çamaşır` (oyuncu yapınca), `tenha` (Elif yakında değilken; küfürlü ve ağır sahnelerin hepsinde zorunlu, Elif bu sahnelerde olamaz).

Kesin çizgi: çocuğun olduğu hiçbir cinsel içerik, ima olarak bile olmaz. Yetişkinlerde açık sahne olmaz.

Hareketler: söylenen her şey görünür. Fiiller, eşyalar ve yerler `js/eylem.js` içinde `EYLEM`, `ESYA`, `YER`. Biri bir şeyi verecekse önce eline almış olmalı; `al`, `yerden`, `ver`, `koy`, `at` eşyayı gerçekten elden ele taşır.

`node dene.js` metinleri ve hareketleri denetler.
