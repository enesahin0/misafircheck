# 06 — Beş yeni fikir

22 Aralık 2026. Bu turda türden değil, parmağın yaptığı hareketten yola çıktım. Her fikrin 6 bölümlük oynanır denemesi `prototypes/` klasöründe. 30 bölümün hepsinin çözümü program tarafından doğrulandı.

Puanlar benim değerlendirmem, oyuncu verisi değil. Benzer oyun taraması App Store (ABD) ve web aramasıyla yapıldı; Google Play ayrıca taranmadı. "Rastlamadım" sözü "yok" demek değildir.

| Fikir | Yeni olan kural | En yakın bulduğum | Özgünlük /10 | Satış potansiyeli /10 | Reklamda ilk 2 sn /10 |
|---|---|---|--:|--:|--:|
| **Balık Hikâyesi** | Hikâye her kulakta büyür; dede yeterince büyüğünü duymalı, patron hiç duymamalı | [I heard a rumor](https://ludipe.itch.io/i-heard-a-rumor): dedikodu yayma | 8 | 7 | 9 |
| **Son Hamur** | Artan hamur yoğrulup daha küçük bir tepsi olur | [Cookie-Cutters](https://apps.apple.com/us/app/cookie-cutters/id1485539721): hamura kurabiye sığdırma | 7 | 8 | 7 |
| **Aynı Anda** | Kırık eşyalar farklı sürelerde onarılır, hepsi aynı anda bitmeli | Tek tek eşyayı geri saran küçük denemeler | 7 | 4 | 9 |
| **Kopyacı** | Çocuk her zıplayışı bir saniye sonra tekrarlar | [Copy Runner](https://apps.apple.com/us/app/-/id6479006406); gecikmeli taklit küçük denemelerde anılıyor | 6 | 4 | 8 |
| **Öğle Uykusu** | Gölgeyi tek an için değil, bütün gün için planlarsın | [Shade Dogs](https://www.148apps.com/shade-dogs/shade-dogs-review), [Ka Ge](https://www.pocketgamer.com/ka-ge/ka-ge-is-an-elegant-puzzler-about-shadows-and-light) | 5 | 6 | 7 |

## Görüşüm

1. **Balık Hikâyesi** en güçlü aday. Kural bir cümle, komik ve reklamda kendini anlatıyor. Riski: bölüm sayısı artınca insan çevirmenin tekrar etmesi. Yeni karakterlerle beslenmeli.
2. **Son Hamur** en güvenli aday. Blok bulmacası sevenlere tanıdık gelir, "bir hamle daha" satışına uygundur.
3. **Aynı Anda** ve **Kopyacı** çabuk eğlendirir ama satın alma için az yer bırakır; daha çok reklam geliriyle yaşarlar.
4. **Öğle Uykusu** sakin ve sevimli, ama gölge fikri daha önce işlenmiş.

## Elenen fikir

**Ayı çekip denizi kabartmak.** [Tricky Tides](https://itch.io/post/6500057) 2022'de aynı şeyi yapmış: ayı oynatıp gemiyi hedefe götürüyorsun. Yerine Kopyacı geldi.

## Karar için

Beşini de 3–5 kişiye açıklama yapmadan ver. Bakılacak iki şey: kuralı sormadan anladı mı, bitince "bir daha" dedi mi? En çok geri dönülen fikir tam oyuna çevrilir. Kayıt, mağaza, reklam ve menü altyapısı Sortacular'dan alınabilir.

## Kurucunun seçimi ve üç boyutlu vitrinler

Kurucu ilk denemeleri görsel olarak basit buldu. **Son Hamur** ve **Balık Hikâyesi** kaldı; yanlarına iki yeni sahne eklendi. Dördü `showcase/` klasöründe, her biri 3 bölüm. Three.js 0.187.0 kullanıyorlar.

| Sahne | Görsel dünya | Kural | Final |
|---|---|---|---|
| Tatlı Tezgâhı | Koyu mermer, saydam jöle, gerçek kesit | İstenen gramajı gözle kes | Porselen tabakta titreyen dilim |
| Balık Hikâyesi | Güneşli iskele, kilden balıkçılar | Hikâye her kulakta büyür, patron duymaz | Balık denizden gerçekten fırlar |
| Son Hamur | Sabah ışığında mutfak, un, bakır kalıplar | Artan hamur yoğrulup yeniden açılır | Kurabiyeler pişer, şekerle kaplanır |
| Minyatür Şehir | Akşam maketi, sığ odak | Işık yüksek binadan alçak komşuya akar, kat ekleyerek yol açılır | Bütün şehir yanar, tramvay ve havai fişek |

Denetlenen: 12 bölümün hepsi hem dokunma girdisiyle hem Çözüm düğmesiyle kazanıldı; Tatlı, Balık ve Hamur'da kaybetme yolu da denendi. Denetlenmeyen: gerçek telefonda akıcılık ve ses. Tatlı Tezgâhı ve Minyatür Şehir için benzer oyun taraması yapılmadı.

**Kurucunun kararı:** Son Hamur geliştirilmek üzere ayrıldı. Balık Hikâyesi’nin görsel tarzı çok beğenildi; başka oyunlarda kullanmak için `07_KIL_STILI.md` yazıldı. Tatlı Tezgâhı ve Minyatür Şehir için karar yok.
