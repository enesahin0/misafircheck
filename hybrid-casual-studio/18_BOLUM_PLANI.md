# Dough Tycoon: şehir şehir büyüyen oyun (25 Aralık 2026)

Ad artık hamurun hepsini kapsar. Logodaki "Tyc**oo**n"un iki O'su bulunulan şehrin ürünüdür: Londra'da iki kurabiye, Roma'da iki pizza, Paris'te iki kruvasan.

| Bölüm | Şehir | Ne yapılır | Durum |
|---|---|---|---|
| 1 | Londra | kurabiye | oynanıyor (`npm run hamur:tezgah`) |
| 2 | Roma | pizza | sırada |
| 3 | Paris | kruvasan | sonraki güncelleme |

Her bölüm 7–9 saattir; her bölümün kendi hikâyesi, kişileri, yerleri, malzemeleri ve hamur işi vardır. Şehirler yerinden ve işinden tanınır (tuğla evler, kırmızı otobüs, telefon kulübesi, saat kulesi); bayrak, kostüm ve gülünç klişe yoktur.

## Bölüm 1: Londra

### Para nereden gelir, nereye gider
Tek kural: **para her zaman sıradaki yıldıza ya da onun istediği şeye gider, her yıldız da daha çok kazandıran bir iş açar.** Beşinci yıldızdan sonra para Roma'daki pizzacı için birikir.

| Yıldız | Önce gereken | Fiyat | Ne açar | Yeni ürünler |
|---|---|---|---|---|
| 1 | – | – | – | ilk kalıplar, kakaolu hamur, çikolata ve sarı krema, orta merdane, ışıklar, çiçek |
| 2 | 5 kalıp, 1 sipariş, 3 sahne | 250 | **Çay saati:** her gün 1 müşteri fazla, taze ve iyi kurabiyeye bahşiş | ağaç, balık, limonlu hamur, mavi krema, zil, fanus, halı, ayıcık |
| 3 | 24 çeşit, 3 süs, 7 sahne | 900 | **Öğleden sonra tepsisi:** istenirse 1 tepsi daha, 4 müşteri daha | havuç, ayı, zencefilli hamur, mor krema, damla çikolata, sandviç, neon, saat |
| 4 | 6 sipariş, 3 dost, 11 sahne | 1900 | **Kurabiye bisikleti:** siparişler daha sık, %35 daha çok öder | taç, uçak, kurabiye adam, matcha, fıstık, akvaryum, tren |
| 5 | 60 çeşit, 7 süs, 15 sahne | 3000 | **Şehrin gözdesi:** 1 müşteri daha, herkes daha iyi öder | – |

Yıldız arttıkça bütün teklifler de yükselir (%0, 5, 10, 15, 25). Bahşiş, dükkândaki süs sayısı kadar büyür; süs almak bu yüzden boşa gitmez.

**Roma kumbarası** (beş yıldız ve Kurabiye Gecesi'nden sonra gelen kartpostalla açılır): tren bileti 800, dükkân kirası 1000, taş fırın 1300, masalar 1500, anahtar 1900. Fırın ödenince Nina'dan fotoğraf gelir, anahtar ödenince veda sahnesi ve bölüm sonu. Roma çıkana kadar Londra'da oynamak serbesttir.

### Ölçülen (12 ayrı benzetim, tepsi 2,2 dakika sayıldı)
| Oyuncu | Bölüm sonu | Süre | Yeni bir şey almadan geçen en uzun ara |
|---|---|---|---|
| iyi | 65. gün | 7,8 saat | 4–5 gün |
| orta | 75. gün | 8,6 saat | 5 gün |
| zayıf | 155. gün civarı | belirgin uzun | daha uzun |

Bunlar bilgisayar oyuncusudur; gerçek süre insanlarla ölçülecek. `tests/hamur-chapter.test.ts` bu sınırları korur: süre 7–9 saatten çıkarsa, para yığılırsa ya da bir hedef o yıldızda ulaşılamazsa test kırılır.

### Hikâyenin yolu
Giriş (7 resim) Londra'yı ve Kurabiye Sokağı'nı tanıtır. 6. sahnede Roma'dan Nina'nın mektubu gelir, 17. sahneye kadar sokak uyanır, sonra: **Roma'dan kartpostal → Nina'nın dükkânı → Görüşürüz Londra!** Londra'daki dükkân Zoe ile Şef Leo'ya kalır; sır aynıdır: paylaşmak.

## Bölüm 2: Roma (taslak)
- **Hikâye:** Nina'nın dedesinin yıllardır kapalı pizzacısı. Yeni meydan, yeni komşular; Londra'dan mektuplar gelir.
- **El işi (yeni fizik):** hamur topu avuçla bastırılıp açılır, kenar kabarık kalır; havaya atıp çevirince büyür, fazla incelirse yırtılır. Sos kaşıkla sarmal sürülür, peynir serpilir, malzeme elle dizilir. Taş fırında pizza ateşe göre döndürülür, sonra dilimlenir.
- **Sipariş:** müşteri cümleyle ister ("yarısı mantarlı", "peyniri bol"); pizza o isteğe göre yapılır. Good Pizza, Great Pizza'dan alınan yalnız bu fikirdir: sözler, çizimler ve kurallar bizimdir.
- **Para:** aynı omurga (5 yıldız, hedef, yeni iş, sonunda Paris kumbarası), kendi ürünleriyle: soslar, peynirler, malzemeler, odun fırını, masalar, paket servis.

## Bölüm 3: Paris (güncelleme)
Kruvasan: hamur ile tereyağı katlanır, dinlenir, üçgen kesilip sarılır. Kendi hikâyesi, kişileri ve sokağı olur.

## Kod
`hamur/src/chapter.ts` yıldızlar, kumbara ve açılan işler (saf kural). `life.ts` sokak ve hikâye, `sell.ts` fiyatlar, `stall.ts` ekran, `hamur/art/london.py` şehir parçaları. Yayından önce Ayarlar'daki deneme düğmeleri kalkar.
