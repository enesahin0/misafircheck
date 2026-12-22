# 05 — Mağaza sayfası ve lansman

Kaynaklar ve kurallar: [yayın ve KPI raporu](research/yayin_ve_kpi.md).

## İsim

| Aday | Durum |
|---|---|
| **Sortacular: Firework Sort** | Seçildi. 21 Aralık aramalarında aynı ad çıkmadı |
| Boomelody, Pyrosort, Sortnado, Litfuse | Yedek; aynı aramalarda temiz göründü |
| Skyburst, Boom Sort, Spark Sort, Fuse Sort | Elendi, çakışma var |

Google Play araması o gün boş sonuç döndürdü, yani Play tarafı zayıf bir kanıt. Marka tescili de taranmadı. Yayından önce Play'de elle ara ve [TMview](https://www.tmdn.org/tmview/)'a bak.

## Google Play metinleri

**Başlık (en çok 30):**

```title
Sortacular: Firework Sort
```

**Kısa açıklama (en çok 80):**

```short
Sort colors, launch rockets and chain them before the fuse burns out.
```

**Kısa açıklama, Türkçe:**

```short-tr
Renkleri sırala, roketleri fırlat, fitil sönmeden zinciri uzat.
```

**Uzun açıklama (İngilizce):**

```full
Fill a tube with four matching shells and it launches as a firework. Launch again before the fuse burns out and your chain grows, and every link gives you moves back.

Sortacular is a color sort puzzle with a spark: finishing a tube is only half the trick. The order you finish them in decides whether you get one small pop or a Grand Finale.

HOW TO PLAY
• Tap a tube to pick up the top color, then tap another tube to pour.
• Four of a kind launch a rocket and free the tube.
• Launch again within three moves to keep the chain alive.
• Reach a chain of four for a Grand Finale and double points.

WHAT YOU WILL FIND
• 200 boards, each checked to be solvable, then endless new ones
• A world tour of 20 cities, and every city is a new world: comic-book New York, patisserie Paris, painted-tile Istanbul, knitted Reykjavik and more
• Mystery shells and soaked tubes that change how you plan
• One Daily Show, the same puzzle for every player, with a result you can share
• Fireworks shaped like the symbol on each shell, so you never rely on color alone
• A softer flashes setting for sensitive eyes

FAIR BY DESIGN
• Every one of the 200 tour boards can be solved without boosters.
• No lives and no waiting. Play as long as you like.
• No forced ads in your first ten levels. Videos for rewards are always your choice.
• Lose a level and your streak drops one step, not back to zero.

Works offline. The game contains ads and optional in-app purchases.
```

**Uzun açıklama (Türkçe):**

```full-tr
Dört aynı renk fişeği bir tüpte topla, havai fişek olup fırlasın. Fitil sönmeden bir tane daha fırlatırsan zincir uzar ve hamle geri kazanırsın.

Sortacular, renk sıralamaya kıvılcım katan bir bulmaca. Tüpü doldurmak işin yarısı. Hangi sırayla doldurduğun, küçük bir patlama mı yoksa Büyük Final mi göreceğini belirler.

NASIL OYNANIR
• Bir tüpe dokun, üstteki rengi al. Başka bir tüpe dokun, boşalt.
• Dört aynı renk roketi fırlatır ve tüpü boşaltır.
• Zinciri sürdürmek için üç hamle içinde yeniden fırlat.
• Dörtlü zincirde Büyük Final başlar, puan ikiye katlanır.

OYUNDA NELER VAR
• 200 hazır bölüm, sonrasında sonsuz yeni bölüm
• 20 şehirlik dünya turu ve her şehirde başka bir dünya: çizgi roman New York, pastane Paris, çinili İstanbul, örgü Reykjavik ve daha fazlası
• Planını değiştiren gizli fişekler ve ıslak tüpler
• Her gün herkese aynı bulmaca ve paylaşılabilir sonuç
• Her rengin kendi simgesi var
• Hassas gözler için yumuşak ışık ayarı

ADİL OYUN
• 200 tur bölümünün hepsi güçlendiricisiz çözülebilir.
• Can yok, bekleme yok.
• İlk on bölümde zorunlu reklam yok.
• Kaybedince serin sıfırlanmaz, bir basamak düşer.

İnternetsiz oynanır. Reklam ve isteğe bağlı satın alma içerir.
```

## Anahtar kelimeler

- **Play** (metnin içine doğal yerleştirildi): color sort, firework, sort puzzle, chain, tube, offline puzzle.
- **App Store anahtar kelime alanı (en çok 100):**

```ios
color,puzzle,tube,water,chain,combo,rocket,offline,brain,relax,match,logic,stack,balls,casual
```

Bu kelimelerin arama hacmini ölçemedim; ücretli ASO aracı gerekir. Play Console'daki arama terimleri raporu gelince güncelle.

## Görseller

`store/` klasöründe hepsi hazır, hepsi oyunun kendi ekranından.

| Dosya | Mesaj |
|---|---|
| `icon-512.png` | Tüpten fırlayan yıldızlı fişek ve arkasında patlama (oyunun kendi sahnesinden) |
| `feature-1024x500.png` | Logo + Grand Finale anı |
| `screenshot-1-chain.png` | Zincir kur, hamle kazan (**fark yaratan özellik ilk sırada**) |
| `screenshot-2-board.png` | Dört aynı rengi sırala |
| `screenshot-3-mystery.png` | Gizli fişek ve ıslak tüp |
| `screenshot-4-city.png` | Şehri aydınlat |
| `screenshot-5-tour.png` | Dünya turu |

**Simge testleri:** (A) şimdiki tüp, (B) tek kalp şeklinde patlama, (C) yanan fitile yakın çekim. Play Console'un mağaza sayfası denemesinde teker teker ölç.

## Reklam videosu fikirleri (15 sn, dikey)

| İlk 2 saniye | Devamı | Test ettiği fikir |
|---|---|---|
| Son hamle, fitil sönmek üzere | Son anda zincir → Grand Finale | Gerilim |
| Oyuncu yanlış tüpü seçer | "Fitil 1 hamlede sönüyor!" | Hata düzeltme isteği |
| 5'li patlama, sesi önde | Geri sarıp nasıl kurulduğunu gösterir | Görsel tatmin |

Hepsi gerçek oynanış olsun; oyunda olmayan bir şeyi göstermek mağaza kuralına da takılır.

## Lansman planı

| Dönem | İş |
|---|---|
| Şimdi | Web sürümünü arkadaşlarına oynat, telefonda hata avla |
| Kapalı test, 14 gün | 18–20 kişi. Soru: "Fitili anladın mı? Hangi bölümde bıraktın?" |
| Yayın haftası | Tier-1 içinden 1–2 ülke. Öneri: Fransa (Android puzzle CPI 1,56 $, ABD'de 4,81 $) |
| Sonraki 2 hafta | Ülke başına en az 300–500 kurulumla D1/D7 oku, sonra karar ver |

500 kurulum Fransa ortalamasıyla kabaca 780 $ tutar. Bu bütçeyi harcamadan önce kapalı testte fitilin anlaşıldığından emin ol. Reklamsız, tek kişilik bir oyunun ilk ayında gerçekçi beklenti onlarca ile birkaç bin arası kurulum ve ihmal edilebilir gelirdir; ilk ayın amacı ölçümdür.

## KPI eşikleri

Sınırlar sektör verilerinden çıkardığım öneridir.

| Ölçü | Sektör referansı | Devam | Düzelt | Zayıf |
|---|---|--:|--:|--:|
| D1 geri dönüş | Medyan ~%22, üst çeyrek ~%30 | ≥ %30 | %22–30 | < %22 |
| D7 geri dönüş | Medyan ~%4, üst çeyrek %6–7 | ≥ %8 | %4–8 | < %4 |
| Oturum süresi | Medyan 3,1–3,5 dk | ≥ 5 dk | 3–5 dk | < 3 dk |
| Mağaza dönüşümü | ABD ortalaması ~%16 | ≥ %20 | %12–20 | < %12 |
| Çökme / ANR | Play sınırı %1,09 / %0,47 | altında | — | üstündeyse önce bunu düzelt |

## Karar ağacı

1. **Çökme veya ANR sınırın üstünde mi?** → Başka hiçbir şey yapma, önce düzelt.
2. **D1 < %22?** → İlk 10 bölüm ve öğretici. İkinci denemede de düzelmezse temayı veya mekaniği değiştir.
3. **D1 iyi, D7 < %4?** → Uzun vadeli katman zayıf: günün gösterisi, yeni engel, şehir ödülleri.
4. **D1 ve D7 iyi, gelir düşük?** → 2. kayıptaki teklif, zor bölüm dozu, başlangıç paketinin zamanı.
5. **Gelir iyi, kurulum maliyeti yüksek?** → Oyunu değil, reklam videosunu ve simgeyi değiştir.
6. **Hepsi "devam" sütununda?** → ABD'yi aç, iOS'a başla, bütçeyi haftada en çok ikiye katla.
7. **İki tur düzeltmeden sonra hâlâ "zayıf"?** → Yedek fikre geç: Parcel Loop.
