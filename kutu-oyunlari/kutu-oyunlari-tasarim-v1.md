# Kutu Oyunları Koleksiyonu: Tasarım Taslağı v1

Tek telefonda, botlara karşı oynanan, içinde birçok kutu oyunu olan mobil oyun.
Buradaki adlar geçicidir. Sayıların hiçbiri henüz oynanarak test edilmedi.

## 1. Kurallarımız (telif ve marka için)

- Mekaniği alırız. Ad, çizim, kural metni, kart metni ve tahta tasarımı almayız.
- Her oyunun adı, teması, tahta dizilimi ve sayıları bize ait olur.
- Mağaza açıklamasında ve reklamda "Monopoly gibi" benzeri ifadeler kullanmayız.
- Yayından önce adları marka veritabanında aratır, bir fikri mülkiyet avukatına gösteririz.

## 2. Oyun listesi

| Sıra | Tür (ilham) | Bizdeki sürüm | Botun zorluğu | Yapım zorluğu |
|---|---|---|---|---|
| 1 | Mülk ticareti (Monopoly türü) | Semt Kapışması | Orta | Orta |
| 1 | Koşu oyunu (Pachisi/Ludo ailesi) | Eve Dönüş | Kolay | Kolay |
| 1 | Dokuz taş | Dokuz Taş | Kolay | Kolay |
| 2 | Mangala | Mangala | Kolay | Kolay |
| 2 | Dama, Reversi türü | Dama, Çevirmece | Orta | Kolay |
| 2 | Tavla | Tavla | Zor | Orta |
| 3 | Satranç | Satranç | Hazır motorlarda lisans kontrolü gerekir | Orta |
| 3 | Rota kurma | Demiryolu teması | Orta | Orta |
| 3 | Alan hâkimiyeti | Sefer teması | Zor | Zor |
| 4 | Kaynak toplama ve takas | Ada/koloni teması | Zor | Zor |
| 4 | Dedektiflik ve eleme | Konak gizemi | Orta | Orta |

"Ludo", "Reversi" gibi adların marka durumu kullanmadan önce ayrıca kontrol edilmeli.

## 3. Ortak altyapı

Her oyunu sıfırdan yazmamak için hepsi aynı parçaları kullanır:

- **Sıra yöneticisi:** kimin sırası, hangi aşama.
- **Ortak parçalar:** zar, kart destesi, tahta, piyon, para.
- **Kural modülü:** her oyun "geçerli hamleler" ve "hamleyi uygula" işlevlerini verir.
- **Bot arayüzü:** bot, geçerli hamlelerden birini seçer. Gizli bilgiyi görmez, zara müdahale etmez.
- **Kayıt:** yarım kalan oyun devam ettirilebilir.

## 4. İlk büyük oyun: Semt Kapışması

2-4 oyuncu (1 insan, kalanı bot). Hedef süre 20-30 dakika.

### Kurulum
- Herkes 2000 akçe ve 3 jeton alır.
- Tahta 32 karedir: 4 köşe, 18 semt (3'lük 6 bölge), 4 işletme, 4 Haber, 2 Belediye.

### Sıra akışı
1. İki zar at.
2. İstersen 1 jeton harcayıp sonucu 1 artır veya azalt.
3. Piyonu ilerlet ve karenin etkisini uygula.
4. İnşaat, ipotek veya takas yap, sırayı bitir.

Çift atınca ek tur yok, 1 jeton kazanılır (en fazla 5 jeton).

### Köşeler
- **Başlangıç:** geçen 200 akçe alır.
- **Trafik:** sıradaki turda tek zar atarsın. 1 jetonla kurtulursun.
- **Meydan:** kasada biriken belediye paralarını alırsın.
- **İskele:** 100 akçe ödeyip dilediğin sahipsiz kareye gidersin (istersen).

### Semtler

| Bölge | Semt fiyatı | Dükkân kurma (her seviye) |
|---|---|---|
| 1 | 100 | 50 |
| 2 | 140 | 70 |
| 3 | 180 | 90 |
| 4 | 220 | 110 |
| 5 | 280 | 140 |
| 6 | 350 | 175 |

Kira, fiyatın yüzdesidir:

| Durum | Kira |
|---|---|
| Tek semt | %10 |
| Bölgenin tamamı | %20 |
| 1. seviye | %40 |
| 2. seviye | %80 |
| 3. seviye | %130 |

İnşaat için bölgenin tamamı gerekir. Bir bölgede seviyeler arası fark en fazla 1 olur.

### İşletmeler
Fiyat 200. Kira, sahip olunan işletme başına zar toplamı x 5.

### Açık artırma
Sahipsiz kareye gelen almazsa kare herkese açık artırmaya çıkar. Başlangıç 10 akçe, artış en az 10 akçe.

### Belediye
150 akçe öde. Para Meydan kasasında birikir.

### Haber kartları (16 adet)
1. Festival: en ucuz semtin bir tur boyunca iki kat kira alır.
2. Tadilat: her dükkân seviyen için 25 öde.
3. Miras: 150 al.
4. Fatura: 100 öde.
5. Komşu yardımı: her oyuncudan 30 al.
6. Düğün: her oyuncuya 30 ver.
7. Kestirme: Başlangıç'a git, 200 al.
8. Yol çalışması: Trafik'e git.
9. Jeton hediyesi: 2 jeton al.
10. Kayıp cüzdan: 1 jeton bırak, yoksa 50 öde.
11. Teşvik: bir sonraki inşaatın yarı fiyatına.
12. Grev: sıradaki turunda işletme kiraların alınmaz.
13. Vapur seferi: İskele'ye git.
14. Gezinti: 3 kare ilerle.
15. Unutkanlık: 2 kare geri git.
16. Piyango: zar at, sonucun 25 katını al.

### İpotek, takas, iflas
- İpotek, fiyatın yarısını verir. Geri alma bedeli bunun %10 fazlasıdır. İpotekli kare kira almaz.
- Oyuncular kendi sırasında semt, para ve jeton takas edebilir. Seviyeli bölgedeki semt takas edilmez.
- Borcunu ödeyemeyen önce dükkân satar (yarı fiyat), sonra ipotek eder. Yine ödeyemezse oyundan çıkar, mal varlığı alacaklıya geçer. Alacaklı bankaysa kareler açık artırmaya çıkar.

### Kazanma
Aşağıdakilerden ilki:
- Rakiplerin hepsi iflas eder.
- Bir oyuncu 3 bölgenin tamamına sahip olur.
- 20. tur biter. Toplam serveti en yüksek olan kazanır.

## 5. Botlar

| Bot | Satın alma | İnşaat | Açık artırma tavanı | Elde tuttuğu para |
|---|---|---|---|---|
| Temkinli | Para yeterse | Yavaş | Fiyatın %80'i | 500 |
| Dengeli | Bölge tamamlayacaksa öncelikli | Orta | Fiyatın %100'ü | 300 |
| Saldırgan | Her fırsatta | Hemen | Fiyatın %130'u (bölge tamamlıyorsa) | 100 |

Takas: bot, aldığı şeyin kendisi için değeri verdiğinden en az %10 fazlaysa kabul eder.
Bölgeyi tamamlayan kare iki kat değerli sayılır.

## 6. Açık sorular

- Uygulamanın adı ve görsel tarzı ne olacak?
- Hangi teknoloji: Unity, Godot veya Flutter?
- Gelir modeli: reklam, tek seferlik ödeme veya oyun paketi?

## Kaynaklar

- https://copyrightalliance.org/copyrightability-of-board-games/
- https://en.wikibooks.org/wiki/Monopoly/Official_Rules
- https://en.wikiversity.org/wiki/Game_mechanics
- https://www.scientificamerican.com/article/10-ancient-games-that-are-still-fun-to-play/
