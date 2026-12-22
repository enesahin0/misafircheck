# 03 — Oyun tasarımı ve ekonomi

Bu belge kodda çalışan oyunu anlatır. Sayıların hepsi `src/config/` içindeki dosyalardan değiştirilir.

## Oyun bir cümlede

Aynı renkten dört fişeği bir tüpte topla, roketi fırlat, fitil sönmeden bir daha fırlat.

## Kurallar

1. Tüpe dokun: üstteki aynı renkli fişekler kalkar. Hedef tüpe dokun: oraya geçerler.
2. Fişek yalnızca boş tüpe veya aynı rengin üstüne konur. Tüp dört fişek alır.
3. Dört aynı renk → **fırlatma**. Tüp boşalır ve tekrar kullanılır.
4. Her döküş bir hamledir. Bütün tüpler boşalınca bölüm biter.
5. Hamle biterse veya yapılacak döküş kalmazsa bölüm kaybedilir.

## Zincir ve büyük final

Fırlatma üç hamlelik fitili yakar. Fitil sönmeden yapılan her fırlatma zinciri uzatır.

| Zincir | Geri gelen hamle | Puan | Sunum |
|--:|--:|--:|---|
| 1 | 0 | 100 | "Boom!" |
| 2 | +1 | 200 | "Dazzling!", ses bir basamak tizleşir |
| 3 | +1 | 300 | "Spectacular!", sarsıntı artar |
| 4+ | +2 | 100 × zincir × 2 | **GRAND FINALE**: gökyüzü sürekli patlar, tahta parlar |

Zor bölümlerin hamle hakkı bilerek dardır: zincir kurmadan bitirmek zorlaşır.

**Yıldız:** Puan hedefiyle gelir. Artan her hamle 50 puandır ve bölüm sonunda ayrı bir rokete dönüşür.

## Engeller

| Engel | İlk bölüm | Kural |
|---|--:|---|
| Gizli fişek (?) | 6 | En üste çıkınca rengini gösterir |
| Islak tüp | 11 | Kullanılamaz; hemen yanından roket fırlatınca kurur |

## Güçlendiriciler

| Güçlendirici | Açılır | Fiyat | Etki |
|---|--:|--:|---|
| Geri al | 3 | 50 | Son döküşü alır. Fırlamış roket geri gelmez |
| Ek tüp | 5 | 150 | Bir boş tüp |
| Karıştır | 7 | 100 | Kalanları çözülebilir biçimde yeniden dizer, gizlileri açar |

## Uzun vadeli katman

- **Dünya turu:** Her 10 bölüm bir şehir (20 şehir). Her şehrin kendi tahtası, fişekleri, gökyüzü ve menü renkleri vardır (`src/looks`). Bölüm geçtikçe pencereler yanar, 10. bölümde simge yapı aydınlanır ve hediye gelir.
- **Galibiyet serisi:** 2, 4 ve 5. galibiyette sonraki bölüme +1, +2, +3 hamle. Kayıp seriyi bir basamak düşürür.
- **Günün gösterisi:** Herkese aynı tek bölüm. Sonuç, çözümü ele vermeyen emoji satırı olarak paylaşılır.
- **Günlük hediye:** 7 günlük tur. Gün kaçırmak ilerlemeyi silmez.

## İlk 30 bölüm

"Bot kazanma", ortalama oyuncu taklidi yapan programın 120 denemedeki oranıdır. **Gerçek oyuncu verisi değildir**, eğrinin şeklini ayarlamaya yarar.

| Bölüm | Tür | Renk | Roket | Tüp | Gizli | Islak | Hamle | Bot kazanma |
|--:|:--|--:|--:|--:|--:|--:|--:|--:|
| 1 | Kolay | 2 | 2 | 3 | 0 | 0 | 8 | %100 |
| 2 | Kolay | 3 | 3 | 5 | 0 | 0 | 12 | %100 |
| 3 | Kolay | 3 | 4 | 6 | 0 | 0 | 11 | %100 |
| 4 | Normal | 4 | 4 | 6 | 0 | 0 | 17 | %98 |
| 5 | Normal | 4 | 5 | 7 | 0 | 0 | 15 | %93 |
| 6 | Kolay | 4 | 4 | 6 | 3 | 0 | 16 | %100 |
| 7 | Normal | 5 | 5 | 7 | 0 | 0 | 17 | %93 |
| 8 | Normal | 5 | 5 | 7 | 5 | 0 | 16 | %88 |
| 9 | Normal | 5 | 6 | 8 | 0 | 0 | 19 | %85 |
| 10 | Büyük final | 6 | 6 | 8 | 2 | 0 | 18 | %73 |
| 11 | Kolay | 4 | 5 | 7 | 0 | 1 | 16 | %97 |
| 12 | Normal | 5 | 6 | 8 | 0 | 1 | 20 | %94 |
| 13 | Normal | 5 | 5 | 7 | 0 | 0 | 17 | %96 |
| 14 | Normal | 5 | 5 | 7 | 2 | 1 | 18 | %85 |
| 15 | Zor | 5 | 6 | 8 | 8 | 0 | 21 | %74 |
| 16 | Kolay | 5 | 5 | 7 | 0 | 0 | 20 | %99 |
| 17 | Normal | 5 | 5 | 7 | 0 | 0 | 15 | %93 |
| 18 | Normal | 5 | 6 | 8 | 5 | 1 | 22 | %92 |
| 19 | Normal | 6 | 6 | 8 | 3 | 0 | 21 | %88 |
| 20 | Büyük final | 7 | 7 | 10 | 0 | 1 | 21 | %56 |
| 21 | Kolay | 4 | 5 | 7 | 0 | 0 | 20 | %98 |
| 22 | Normal | 6 | 6 | 8 | 5 | 0 | 22 | %96 |
| 23 | Normal | 6 | 6 | 8 | 0 | 1 | 21 | %86 |
| 24 | Normal | 5 | 6 | 8 | 0 | 0 | 21 | %89 |
| 25 | Zor | 7 | 7 | 10 | 6 | 1 | 20 | %76 |
| 26 | Kolay | 5 | 5 | 7 | 0 | 0 | 16 | %98 |
| 27 | Normal | 5 | 6 | 8 | 0 | 1 | 18 | %94 |
| 28 | Normal | 7 | 7 | 9 | 0 | 0 | 20 | %92 |
| 29 | Normal | 7 | 7 | 10 | 11 | 1 | 23 | %80 |
| 30 | Büyük final | 7 | 8 | 10 | 10 | 0 | 24 | %64 |

120 bölümün tam tablosu: [docs/bolum-dengesi.md](docs/bolum-dengesi.md). Botun kaybettiği turların %18 kadarı en fazla 2 roket kala bitti.

## Bölüm üretimi

1. `curve.ts` bölüm numarasından renk, roket, engel ve hedef kazanma oranını verir.
2. `generator.ts` rastgele dizilim kurar, çözücü bitirilebildiğini kanıtlar.
3. Bot aynı dizilimi çok kez oynar. Hamle hakkı, hedef orana denk gelecek şekilde seçilir.
4. Tıkanma oranı yüksek dizilimler elenir, çünkü tıkanmak haksız hissettirir.

İlk 200 bölüm hazır JSON'dur (`src/data/levels.json`). 201'den sonrası telefonda aynı yöntemle sonsuza kadar üretilir. `npm run levels` hepsini yeniden kurar.

## Oyun hissi (juice) listesi

| An | Görüntü | Ses | Titreşim |
|---|---|---|---|
| Tüp seçme | Fişekler yaylanarak kalkar, uygun hedefler parlar | Kısa nota | Hafif |
| Fişek inişi | Ezilip toparlanma, küçük kıvılcım | Her fişekte bir basamak tiz (pentatonik) | Tık |
| Fırlatma | Tüp sıkışır, fişekler rokete dönüşür | Islık | Hafif |
| Patlama | Renge özel şekil: kalp, yıldız, çiçek, hilal... | Bas + çıtırtı + akor; zincirle tizleşir | Orta, zincir 3+ güçlü |
| Büyük final | Sürekli patlama, altın ışık | Yükselen fanfar | Güçlü |
| Fitil azalması | İp kısalır, kıvılcım saçar | Tik; son hamlede tizleşir | — |
| Zafer | Artan hamleler roket olur, yıldızlar sırayla düşer | Melodi + yıldız notaları | Başarı kalıbı |

**Renk körlüğü:** Her rengin kendi simgesi ve kendi patlama şekli var. **Işığa duyarlılık:** Ayarlardaki "Yumuşak ışık" parlamayı azaltır, sarsıntıyı kapatır.

**Görsel dil:** Gece mavisi zemin, ılık ufuk, parlak fişekler. Yazı tipi Fredoka. Düğmeler en az 44 px ve başparmak bölgesinde.

## Gelir modeli

### Reklam

- İlk 10 bölümde zorunlu reklam **yok**. Sonra en sık 6 galibiyette bir ve en az 3 dakika arayla.
- Kutlamadan sonra, sonuç kartından önce çıkar. Bölüm başında asla çıkmaz.
- İsteyerek izlenen ödüllü reklam, sıradaki zorunlu reklamı da geciktirir.
- Ödüllü yerler: +3 hamle, +1 tüp, elmas ikiye katlama, mağazada günde 3 kez 10 elmas.

### Satın alma kataloğu

| product_id | İçerik | ABD | AB | Türkiye | Ne zaman görünür |
|---|---|--:|--:|--:|---|
| `remove_ads_forever` | Zorunlu reklamsız + 500 elmas | $6.99 | €7.99 | ₺199,99 | Mağaza; zorunlu reklamdan sonra |
| `starter_pack` | 300 elmas, 2 geri al, 1 ek tüp | $1.99 | €1.99 | ₺59,99 | 12. bölümden sonra, bir kez |
| `gems_100` | 100 elmas | $0.99 | €0.99 | ₺29,99 | Mağaza |
| `gems_550` | 550 | $4.99 | €4.99 | ₺149,99 | Mağaza |
| `gems_1200` | 1.200 | $9.99 | €9.99 | ₺299,99 | Mağaza |
| `gems_2600` | 2.600 | $19.99 | €19.99 | ₺599,99 | Mağaza |
| `gems_4050` | 4.050 | $29.99 | €29.99 | ₺899,99 | Mağaza |
| `piggy_bank` | Kumbaradaki 800 elmas | $4.99 | €4.99 | ₺149,99 | Yalnızca dolunca açılır |
| `streak_shield_3` | 3 seri kalkanı | $1.99 | €1.99 | ₺59,99 | Mağaza |
| `out_of_moves_offer` | +5 hamle, 1 ek tüp, 100 elmas | $1.99 | €1.99 | ₺59,99 | Aynı bölümde 2. kayıpta, günde en çok bir |

Fiyatların gerekçesi ve kaynakları [ekonomi raporunda](research/psikoloji_ekonomi.md). AB ve Türkiye fiyatlarını Play Console'da elle gir; mağazanın otomatik çevirisi satın alma gücüne göre indirim yapmıyor olabilir. İki mağazanın payı ilk 1 milyon dolara kadar fiilen %15.

### Elmas dengesi

| Gelir | Miktar | Gider | Miktar |
|---|--:|---|--:|
| Başlangıç | 300 | +5 hamle | 100, ikinci kez 150 |
| Kolay veya normal / zor / final bölüm | 2 / 8 / 15 | Geri al / Karıştır / Ek tüp | 50 / 100 / 150 |
| Her yıldız | 1 | | |
| Şehir hediyesi | 20 + 2 güçlendirici | | |
| Günlük hediye | 10–25 | | |

Günde 15 bölüm oynayan biri kabaca 120 elmas kazanır (hesabım, bölüm başına 2 yıldız varsayımıyla). Bu, günde bir devam hakkına yeter. Rakamlar başlangıç tahminidir: ödemeyenlerin 14. gündeki medyan bakiyesi 50'nin altındaysa kazancı artır, 600'ün üstündeyse harcama ekle.

Her bölüm elmassız ve güçlendiricisiz bitirilebilir. Testler bunu 200 bölümün tamamı için doğruluyor.
