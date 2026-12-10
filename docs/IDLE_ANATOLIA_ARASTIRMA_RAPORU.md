# Idle Anatolia — Derin Araştırma, Durum Denetimi ve Tasarım Rehberi

> **Devir dosyası** · Hazırlanma tarihi: 9–10 Aralık 2026 · İncelenen paket: `IDLE_ANATOLIA_DRIVE_PAKETI` (434 dosya, ≈ 31,6 MB, sürüm `0.2.0-alpha`)
>
> **Bu rapor ile birlikte gelenler:** `docs/figures/` (şekiller ve kırpmalar) · `docs/calc/` (rapordaki sayıları üreten betikler + `README.md`) · `docs/data/` (ham ölçümler: `set_audit.csv/json`, `map_lint_proto.txt`, `anatolia_sun.json` paleti). Betikler ve ölçümler §15.4'te anlatılır.
>
> Bu belge, projeyi **hiç bilmeyen** bir geliştiricinin birkaç gün içinde (1) projenin ne olduğunu anlaması, (2) mevcut durumunu dürüstçe görmesi ve (3) neyi, hangi sırayla, nasıl yapacağını bilmesi için yazıldı. Bu oturumda projeye **kod yazılmadı**; paket indirildi, okundu, ölçüldü ve web'de araştırıldı.

---

<a id="s0"></a>
## 0. Bu belge nasıl okunur?

### 0.1 Kanıt etiketleri (her iddiada nereden geldiğini görürsün)

| Etiket | Anlamı | Güven |
|---|---|---|
| **[P]** | Proje dosyalarından doğrulandı (dosya adı / satır numarası verilir) | Yüksek |
| **[W]** | Web kaynağından alındı (satır içi bağlantı verilir; çoğu satıcı/blog kaynağıdır, "yön gösterici" say) | Orta |
| **[Ö]** | Benim önerim, yorumum veya hipotezim — **test edilmesi gerekir** | Fikir |
| **[?]** | Doğrulayamadım — uygulamadan önce kontrol et | Düşük |

### 0.2 Okuma yolları

| Rolün | Önce şunları oku | Sonra |
|---|---|---|
| **Hemen işe başlayacak geliştirici** | §0.3 (özet) → §2 (denetim) → §14 (backlog) | §12 (teknik) |
| **Oyun tasarımcısı / denge** | §1 → §4 (ekonomi, ağaç, prestij) → §5 → §7 | §6 |
| **Sanatçı / animatör** | §9.9 (set bütünlüğü) → §9.10 (harita tutarlılığı) → §9 (stil, ışık, mekân) → §10 (animasyon, üretim hattı) | §2.3 (sanat bulguları) |
| **Yapımcı / karar verici** | §0.3 → §3 (pazar) → §6 (para) → §13 (riskler & kararlar) | §14 |

### 0.3 Yönetici özeti — en önemli 12 şey

1. **Oyun nedir?** Anadolu temalı, 8/16-bit piksel görünümlü, **tek aktif eylem + pasif yan akışlar** mantığıyla çalışan *beceri tabanlı idle RPG* — üstüne hikâye, ticaret yolları, ilişki/evlilik, mülk ve "Miras" (prestij) bindirilmiş. Yapısal referansı ticari oyun *Idle Iktah*'tır; Idle Anatolia onun klonu değil, "dünyası, hikâyesi ve ticareti olan" genişletilmiş hâlidir **[P]**.
2. **Kâğıt, koddan çok ileride.** Tasarım belgeleri (GDD v2.2, dünya, hikâye, görsel rehber, teknik) olgun ve tutarlı; kod ise "dikey dilim öncesi alfa": 16 becerinin yalnızca **7'sinde** oynanabilir içerik var, zanaat tarifleri **Lv 24'te bitiyor**, 7 düşman, 57 düğüm, 16 hikâye adımı **[P]** (§2.2).
3. **En ucuz, en yüksek etkili düzeltme:** `act_maden_oltu_kadim` adlı tek bir maden eylemi (Lv 60, 5,2 sn, 220 XP → 42,3 XP/sn) bütün sonraki madenleri anlamsız kılıyor; madencilik Lv 99'a **111,5 saatte** varıyor. Bu eylem çıkarılınca süre **232,3 saate** çıkıyor — GDD hedefi (230–280 sa) ile birebir örtüşüyor **[P]** (§2.2, §4.3).
4. **Dört "yayına çıkmaz" teknik bulgu:** (a) varsayılan oyun hızı **4×** ve test kısayolları (1480 altın, +10 ★ düğmesi) üretim kodunda (A-01/A-02); (b) mobil/masaüstünde kayıt dosyası **işletim sisteminin geçici (temp) klasörüne** yazılıyor (A-03); (c) `hasGoldenSeal: false` sabit — ödüllü reklam ve IAP yok (A-04); (d) döngü yalnız ön plandaki `Timer.periodic`'e bağlı — **arka plana alınan oyun ilerlemiyor ve telafi edilmiyor** (A-17) **[P: kod okundu; çalıştırılmadı]** (§2.1, §12.3).
5. **Sanat yönü (A3 "Bal-Ahşap & Fildişi") doğru ve güçlü; ama "tek piksel ızgarası" ilkesi fiilen uygulanmıyor.** Şartname 32×32 ikon / 64×64 portre / 48×48 düşman diyor; gerçek dosyalar 128 / 256 / 256 px — kategoriye göre farklı etkin piksel yoğunluğu var. Karakter/NPC/düşman **sprite animasyonu hiç yok** (yalnızca portre göz kırpma + kod ile çizilmiş ambiyans) **[P]** (§2.3, §9, §10). **Ürün sahibinin "birbirinden alakasız" tespiti ölçüldü ve doğrulandı:** 242 PNG'de **14 ayrı çizim "lehçesi"**, iki farklı portre tuvali (160 / 256 px) ve tutarsız kontur/palet var; öneri tek bir **"Tek Dünya" piksel standardı** (Conti tarzı iri-blok portreler, tek palet, tek ışık yönü) ve pilotla kapı (§9.9). **Haritalar** da aynı sorunu taşıyor: İstanbul'da surların içinde kapalı bir deniz havzası ve gemiler (mantık hatası), 16 harita dosyasının 9'u hiçbir yerde kullanılmıyor, `worldBounds` hiç okunmuyor; çözüm olarak karo tabanlı, **kuralları denetlenen** bir harita hattı önerildi (§9.10).
6. **Retention gerçeği sert:** mobilde medyan D1 ≈ %22, D7 medyan %4'ün altı, D30 medyan ≈ %0,7–0,8 **[W]**. Bu yüzden ilk 10 dakika ve ilk hafta, ileri sistemlerden daha önemli. Projede ayrıca **orta vade hedef boşluğu** var: ilk büyük hedef (Han, 20 ★) gün ≈ 50–100'e düşüyor (§4.6, §5).
7. **Pazar:** Steam'de idle türü $3–15 aralığında premium + DLC ile çalışıyor; küçük ekipler avantajlı **[W]**. Türkiye'de idle RPG indirmeleri 2025'in ilk yarısında %55 arttı ama Türk oyuncunun D7/D30 tutunması küresel ortalamanın çok altında **[W]**. Fark yaratacak şey: **hikâye + bölgesel kimlik + etik monetizasyon** (§3, §6).
8. **"Yetenek ağacı" yok:** GDD'de "Hüner Ağacı (Ahî Nişanı)" geçiyor, kodda tek satırı yok **[P]**. §4.5'te 3 katmanlı, JSON-sürülü bir tasarım ve 24 örnek düğüm var.
9. **Monetizasyon modeli etik ve sağlıklı ama gelir tavanı düşük** (tek kalıcı yükseltme + opsiyonel ödüllü reklam + DLC). Öneri: aynı kırmızı çizgilerle **katmanlı** bir model (Altın Mühür, bölge DLC'leri + koleksiyon paketi, kozmetik, "dene-sonra-al" önizlemeleri) — gacha, enerji, XP/altın satışı, seri-koruyucu **yok** (§6).
10. **Hikâye iskeleti iyi; görev tasarımı zayıf:** kilitler "getir/öldür" kapıları, 3 cevap hakkı mekanik olarak "kabul/ret/sonra". Öneri: 12 türlü görev kataloğu, reaktif dünya bayrakları, "hikâye = ödül" ilkesi, Yarn/`jenny` veya JSON ile veri-sürülü yazım (§7).
11. **DLC mimarisi yalnızca kâğıtta:** `ContentRegistry` içinde "Core + DLC + Etkinlik birleştirir" yazan bir yorum var, kodda birleştirme yok **[P]**. §7.8 paket manifesti, kimlik ad-alanı, kayıt uyumu, dağıtım seçenekleri ve 4 planlı DLC için tasarım sayfaları veriyor.
12. **Sanat/animasyon/ışık rehberi** §9–§10'da: piksel bütçesi, tamsayı ölçekleme, palet ve ton kayması, ışık/gölge tarifleri, gün evrelerine göre sahne varyantları, **set bütünlüğü kuralları (§9.9) ve harita tutarlılık kuralları (§9.10)**, kare sayıları, katmanlı (paperdoll) karakter, Aseprite → sprite sheet → Flutter hattı, AI araçlarının gerçekçi yeri. İş listesi **58 paket (T01–T58)**, ilk günler planıyla §14'te.

> **Karar bekleyen sorular** (sahibine): platform önceliği, piksel standardı, ★ kuralı, Iktah verisinin paketten çıkarılması, evlilik kuralı vb. — §13.2'de **19 açık karar** (seçenekler + öneri + gerekçe), §13.3'te kırmızı çizgiler ve "dur" eşikleri.
>
> **Bu raporun güvenilirliği:** sayıların büyük kısmı paketten betikle üretildi **[P]**; uygulama **hiç derlenip çalıştırılmadı**; web kaynaklarının bir kısmı satıcı/blog düzeyindedir. Hangi cümleye ne kadar güveneceğin §15.9'da, çalıştırınca kapatılacak 14 madde §15.3'te.

### 0.4 İçindekiler

| # | Bölüm |
|---|---|
| [1](#s1) | Proje kimlik kartı — oyun ne, tür ne, nasıl işliyor |
| [2](#s2) | Dürüst durum denetimi (kod, denge, sanat, yasal) |
| [3](#s3) | Tür analizi, rakipler ve pazar |
| [4](#s4) | Ekonomi, seviye/ilerleme, beceri ağacı, prestij, duvarlar |
| [5](#s5) | Oyuncuyu bağlama, elde tutma, "keyif" teknikleri, süre uzatma |
| [6](#s6) | Para kazanma ve satın alıma yönlendirme |
| [7](#s7) | Hikâye, görev, bölüm kurma, DLC sistemi |
| [8](#s8) | Menü tasarımı, geçişler, UI/UX |
| [9](#s9) | Piksel sanat: stil, çözünürlük, palet, ışık, gölge, mekân — **§9.9 set bütünlüğü ("tek ustanın eli")**, **§9.10 harita tutarlılığı**, §9.11 iş paketleri |
| [10](#s10) | Karakter animasyonu ve çizim üretim hattı |
| [11](#s11) | Ses ve müzik |
| [12](#s12) | Teknik yol haritası |
| [13](#s13) | Riskler, kırmızı çizgiler, açık kararlar |
| [14](#s14) | Öncelikli iş listesi (backlog) — ilk günler |
| [15](#s15) | Ekler: şemalar, kontrol listeleri, sözlük, hesaplar, kaynakça, araştırmanın sınırları |

---

<a id="s1"></a>
## 1. Proje kimlik kartı — oyun ne, tür ne, nasıl işliyor

### 1.1 Tek paragraf

**Idle Anatolia**, Anadolu'nun kervan yolları, hanları, limanları ve folklorunda geçen, 8/16-bit piksel görünümlü, **tamamen Türkçe** bir idle/incremental RPG. Oyuncu aynı anda **tek bir ana eylem** (toplama, üretim, savaş *ya da* yolculuk) çalıştırır; arka planda pasif akışlar (mülk geliri, çırak XP'si, reçine/arı kovanı, kâhya kervanı) işler; uygulama kapalıyken de ilerleme birikir. Bunun üstüne: 16 beceri (12 yaşam/zanaat + 4 savaş), 99 seviye, her becerinin Lv 99'unda **Miras** (prestij) → "★" ile **Han → Bedesten → Sancak Kalesi** mülk merdiveni, ilişki/evlilik, 16 evcil yoldaş, han masa oyunları ve altı şehirli bir ana hikâye ("**Kervanın Gölgesi: Altı Şehir, Bir Mühür**"). Para modeli: ücretsiz çekirdek + isteğe bağlı ödüllü reklam + tek kalıcı destekçi yükseltmesi (*Altın Mühür*) + ücretli bölge DLC'leri **[P: docs/GDD.md §0, §10]**.

### 1.2 Tür tanımı (ve neden önemli)

Tek bir etikete sığmıyor; en doğru tanım:

> **"Beceri tabanlı idle RPG" (Melvor Idle / IdleOn / Idle Clans ailesi) + "yaşam-ticaret simülasyonu" (yol, han, mülk, evlilik) + "hikâyeli macera" (kalıcı kararlı ana hikâye).**

Neden önemli: tür etiketi **oyuncu beklentisini ve mağaza konumlandırmasını** belirler. "Idle" diyen oyuncu kısa oturum + güçlü offline ilerleme + net sayısal büyüme bekler; "hikâyeli RPG" diyen oyuncu yazı, karakter ve seçim sonucu bekler. İkisini birleştirmek bu projenin fırsatı (rakiplerin çoğunda hikâye ince) ama aynı zamanda riski (iki kitleyi de yarım memnun etmek) — bkz. §3.5.

### 1.3 Çekirdek döngü

```text
  [Bölgesel Toplama] ──► [Lonca Üretimi / Tılsım] ──► [Ekipman / Azık / Araç]
          ▲                                                    │
          │                                                    ▼
  [Mülk / Han / Kale                               [Ticaret Yolu & Yolculuk]
   & Miras Yıldızı ★]                                  │       │       │
          ▲                                            ▼       ▼       ▼
          │                                    [Han & İlişki] [Ticaret] [Savaş / Barışçıl]
          └──────── [Ahilik, Kalıcı Kararlar & Evlilik/Yuva] ◄──┴───────┘
```
**[P: GDD §1]** Temel kurallar:
1. **Tek ana eylem:** aynı anda 1 eylem (toplama / üretim / savaş / yolculuk).
2. **Pasif yan akışlar:** mülk geliri, Ahilik çırak XP'si (diğer becerilerde kazanılan XP'nin %15'i, yükseltmeyle %25'i), reçine/kovan, kâhya filosu (%40 hız).
3. **Kademeli açılış:** GDD, başlangıçta yalnızca 5 beceri ve 4 sekme öngörüyor — **kodda 5 sekme var** ve çoğu ekran baştan açık (bkz. §8).

Motorun her `tick(dt)` adımındaki sıra **[P: game_engine.dart `tick`]**: içecek/iksir/ocak buff sayaçları → kâhya filosu → mülklerin günlük pasif altını → **tam olarak bir** eylem (toplama | üretim | savaş | yolculuk).

### 1.4 Sistem haritası: GDD ↔ kod (✅ var · 🟡 kısmen · ❌ yok)

| Sistem | GDD | Kod / veri durumu **[P]** |
|---|---|---|
| Tek aktif eylem + pasif akış | §1 | ✅ `GameEngine.tick` |
| 16 beceri | §2 | 🟡 Eylem/tarif içeriği olan beceri: madencilik (8 eylem), ormancılık (2), aktarlık (2), demircilik (9 tarif), aşçılık (2), dokumacılık (1), simya (4). Avcılık/balıkçılık, marangozluk/taşçılık, tılsım için tarif/eylem **yok**; kervancılık yolculukla, ahilik pasif XP ile XP alıyor |
| XP eğrisi 1–99 (×1,112; Lv 99 = 15 M) | §3.1 | ✅ `xp_table.dart` (ama GDD tablosundan %10–25 sapıyor — §2.2) |
| 7 tier (15 level aralık + Lv 90 Kadim) | §3.2 | 🟡 yalnız madencilikte 7 kademe var |
| Miras (beceri başına, +10 ★) | §3.3 | ✅ `performSkillLegacy`; XP çarpanı 1,12 → 1,18 → 1,21 (+%1/Miras) **[models.dart:358-361]** |
| Mülk merdiveni (Ev→Konak→Han→Bedesten→Kale) | §3.4 | ✅ 5 mülk (`properties.json`) |
| Yolculuk, 7 araç, 15 km yol düğümü | §4 | ✅ 518 rota, 6 bölge / 57 düğüm |
| Savaş (formüller, 5 element, barışçıl yol) | §5 | ✅ 7 düşman; oyuncu vuruş aralığı 2,1 sn; oto-yemek eşiği %50/75/90 |
| Ticaret, pazarlık, mevsimsel spekülasyon | §6 | 🟡 pazar + pazarlık var; kontrat/sigorta/arz-talep tablosu sınırlı |
| Takvim, Dünya Nabzı, Tellal, Söylenti Panosu | §7.1–7.2 | 🟡 mevsim + gün evresi + panolar var; **takvim saati hız çarpanına bağlı** (§2.1) |
| 6 kademeli nadirlik + çift katmanlı drop + soft pity | §7.4 | ✅ (ama iki ayrı pity formülü — §2.2) |
| NPC hafızası, ilişki barı (0–100), evlilik | §7.5 | ✅ 15 NPC; evlilik kuralı sabit kodlu |
| 16 Anadolu yoldaşı | §7.6 | ✅ (`anatolia_catalogs.dart`) |
| Ana hikâye + kalıcı kararlar + 4 eğilim | §8 | ✅ 16 adım / 3 kalıcı karar — **Dart içine gömülü** |
| DLC mimarisi | §9 | ❌ yalnızca `DlcPackDef` vitrin kartları |
| Para kazanma (reklam, Altın Mühür) | §10 | ❌ `hasGoldenSeal:false` sabit; reklam/IAP SDK'sı yok |
| Offline ilerleme (%60, 6→24 sa, Hızır Bohçası) | §11 | 🟡 var (10 sn'lik parçalarla simülasyon) |
| Kâhya filosu, han masa oyunları, sancak tasarımı | §12 | ✅ (masa oyunları: Mangala, Türk Daması, Satranç — GDD'deki Dokuz Taş/Tavla değil) |
| **Hüner Ağacı** (Ahî Nişanı) | §6.1 | ❌ hiç yok |
| Şenlik Jetonu, aylık etkinlik paketleri | §6.1, §7.1 | ❌ hiç yok |

### 1.5 Zaman ve takvim (oyunun "imza ritmi")

| Birim | Gerçek süre | Oyundaki karşılığı |
|---|---|---|
| 1 oyun günü | **50 dk** | Şafak 4 dk · gündüz 26 dk · alacakaranlık 4 dk · gece 16 dk |
| 1 oyun haftası | ≈ 5 sa 50 dk | 7. gün Pazar (seyyar satıcılar) |
| 1 mevsim | **1 gerçek hafta** | Bahar → Yaz → Güz → Kış; her hafta bir bayram (Hıdırellez, Yayla Göçü, Bağ Bozumu, Zemheri) |
| 1 oyun yılı | 28 gerçek gün | 4 mevsim döngüsü |

**[P: GDD §7.1; game_engine.dart:30-31]** Bu takvim, projenin en değerli "canlı oyun" kozu: her hafta oyuncuya hiçbir ek geliştirme maliyeti olmadan **yeni bir sebep** (fiyatlar, bayram, hava, geçit) veriyor. Ama kodda takvim "oyun-motoru zamanına" bağlı, gerçek saate değil → §2.1/A-05.

### 1.6 Para birimleri ve mülk merdiveni

- **Akçe** (günlük), **Altın Sikke** (1 Altın = 100 Akçe), **Miras Yıldızı ★** (yalnızca Lv 99 Miras; satılmaz — hedeflenen kural), planlanan ama olmayanlar: **Ahî Nişanı** (Hüner Ağacı), **Şenlik Jetonu** (etkinlik).
- Mülkler: Köy Evi (50 altın + Marangoz Lv 15; offline tavanı 8 sa) → Şehir Konağı (350 altın + Ahilik Lv 35 + itibar 50; evlilik şartı, 10 sa) → **Ticaret Hanı** (20 ★ + 1.500 altın + Marangoz Lv 60; 12 sa; pasif gelir) → **Bedesten** (30 ★ + 4.000 altın + Kervan Lv 70; ikinci kervan) → **Sancak Kalesi** (50 ★ + 12.000 altın + itibar 90) **[P: GDD §3.4]**.

### 1.7 Dünya, hikâye, DLC planı

- **Planlanan dünya:** 7 bölge (İç Anadolu, Kapadokya, Batı/Orta Karadeniz, Marmara-İstanbul, Ege, Akdeniz-Toroslar, Fırat-Güneydoğu) ≈ 30 yerleşim, 8 han, 5 liman. **Kodda:** 6 bölge / 57 düğüm (Sivas 9, İç Anadolu 11, Karadeniz 8, Akdeniz 8, Ege 12, Marmara 9) **[P: DUNYA-HIKAYE.md §1; handoff §3]**.
- **Ana hikâye (6 bölüm, 16 adım):** Sivas → Ankara → Samsun → Mersin → Aydın → İstanbul. Ustan Murad'ın kayboluşu, "Altı Şehir, Bir Mühür", Kızıl Mühür Konseyi; iki büyük kırılma; 3 kalıcı dünya kararı; final = 3 farklı son. Alttan çıkan **çift portreli diyalog çubuğu + 3 yanıt** (olumlu/olumsuz/sonra) **[P: ana_hikaye_tasarimi.md]**.
- **4 planlı DLC:** *Karadeniz'in Gölgesi* (gotik folklor/vampir avı) · *Gökten Düşen: Kızıl Krater* (göktaşı gizemi) · *İstanbul'un Hayaleti* (seri cinayet soruşturması) · *Şahmaran'ın Bahçesi* (mitolojik yeraltı) **[P: DUNYA-HIKAYE.md §2]**.
- **Karakter kadrosu:** kozmopolit (Venedikli Matteo Conti, Ermeni hancı Hagop, Rum kaptan Eleni, Tebrizli simyacı Behram…); 8 evlenilebilir aday planlı, kodda 15 NPC (çoğu `marriageable`).

### 1.8 Sanat yönü özeti

- **Konsept A3 "Canlı Bal-Ahşap & Fildişi"**: sıcak bal-ahşap zemin, altın köşebentli fildişi kartlar, parlak sarı aktif sekme, zümrüt/mercan/turkuaz vurgular; yazı tipi **PixelifySans**. Hedef ekran = `assets/style_anchors/anchor_a3_map_npc.jpg` (üst bar, harita, NPC kartı + kalp barı, konuşma balonu, 4 sekmeli alt çubuk).
- Kurallar **[P: GORSEL-REHBER.md]**: kilitli 32 renkli `ANATOLIA-32` paleti, ışık sol-üst 45°, 1 px sıcak koyu kontur (`#1A120E`), sıfır anti-aliasing/gradyan/mixel, `FilterQuality.none`, 9-slice UI, magenta (`#FF00FF`) zeminli AI üretimi + palet kilitleme betikleri.
- Üretim: *Nano Banana 2* (toplu ikon/karo) + *ChatGPT Image* (portre/sahne/boss) → `tools/asset_pipeline/*.py`.

### 1.9 Teknik mimari ve klasör haritası

```text
IDLE_ANATOLIA_DRIVE_PAKETI/
├─ 00_…PROMPT.md · 01_…HANDOFF.md · 02_…KURULUM_REHBERI.md   ← devir belgeleri
├─ docs/                      GDD.md (v2.2) · DUNYA-HIKAYE.md · ana_hikaye_tasarimi.md · GORSEL-REHBER.md
│                             TEKNIK.md · VERI-SEMALARI.md · IDLE-IKTAH-REFERANS.md · idle-iktah-* (ham veri)
└─ idle_anatolia/
   ├─ content/core/           ← JSON içerik (kaynak). apps/…/assets/content/core/ ile BİREBİR aynı tutulmalı
   ├─ packages/anatolia_core/ ← SAF DART motor (Flutter'sız): engine/ models/ data/ systems/ content/  + test/ (16 test)
   ├─ apps/idle_anatolia_app/ ← Flutter istemci (Web + Android). lib/main.dart (5.647 satır!), lib/widgets/ (13 dosya),
   │                            assets/images/ (247 PNG), assets/fonts/PixelifySans.ttf
   ├─ tools/asset_pipeline/   ← 19 Python betiği (Pillow): kesim, palet, harita doğrulama, JSON senkron, OpenAI görsel çağrısı
   ├─ tools/balance_sim/      ← Dart CLI denge simülatörü (yalnızca madencilik!)
   └─ assets/style_anchors/   ← 5 onaylı stil çıpası görseli
```
**Önemli sayılar [P]:** `main.dart` 5.647 satır · `game_engine.dart` 2.347 · `anatolia_catalogs.dart` 1.126 · `story_quest_models.dart` 1.093 · motor birim testi 16 · widget testi 1 · içerik JSON: 12 toplama eylemi, 16 tarif, 7 düşman, 51 eşya, 57 düğüm, 15 NPC, 5 mülk, 518 rota, 6 bölge · yerelleştirme: yalnız `tr.json`.

**Çalıştırma/test komutları (belgelerden — bu oturumda Flutter/Dart kurulu olmadığı için ben çalıştırmadım):**
```bash
cd idle_anatolia/packages/anatolia_core && dart pub get && dart test           # 16/16 beklenir
cd idle_anatolia/apps/idle_anatolia_app && flutter pub get && flutter test      # 1/1 beklenir
flutter run -d web-server --web-port 8080                                      # http://localhost:8080
cd idle_anatolia/tools/balance_sim && dart pub get && dart run bin/balance_sim.dart
```

### 1.10 Projenin değişmez kuralları (devir belgesinden)

1. **Yalnızca Türkçe** arayüz/içerik (şimdilik).  
2. **Sıfır spoiler:** gelecek hikâye adımları hiçbir listede/ipucunda açık edilmez.  
3. **Concept A3 + `AnatoliaPalette`** dışına çıkılmaz.  
4. **JSON senkronu:** `content/core/*.json` ⇄ `apps/…/assets/content/core/*.json` birebir (elle kopyalama hatası riski → §12'de otomasyon önerisi).  
5. **Gerçek bina eşleşmesi:** haritada boş çimene pin yok, yinelenen yerleşim adı yok (`rebuild_exact_maps.py`).  
6. **Her değişiklikten sonra** `dart test` + `flutter test` yeşil; sıfır `RenderFlex` taşması, sıfır eksik asset.  
7. **Kırmızı çizgiler (para):** gacha yok, enerji barı yok, XP/altın satışı yok, ★ asla parayla satılmaz **[GDD §10]**.

### 1.11 Mini sözlük

| Terim | Anlamı |
|---|---|
| **Akçe / Altın** | küçük / büyük para birimi (1 Altın = 100 Akçe) |
| **Miras (Usta Yemini)** | bir beceri Lv 99 iken yapılan beceri-bazlı prestij: o beceri Lv 1'e döner, +10 ★ ve kalıcı XP çarpanı gelir |
| **Miras Yıldızı ★** | yalnızca Miras ile kazanılan, satılmayan prestij para birimi (mülk merdiveni) |
| **Altın Mühür (Hâmi Statüsü)** | tek kalıcı ücretli yükseltme: reklamsız, offline %100 + 24 sa tavan, günlük Hikmet Şerbeti |
| **Hızır Bohçası** | ≥ 4 saat offline sonrası verilen sürpriz ödül |
| **Kâhya** | Ahilik'ten yetişen, ikinci kervan filosunu yöneten çırak (%40 hızla pasif ticaret) |
| **Sancak** | oyuncunun tasarladığı arma/bayrak; mülklerin üstünde dalgalanır |
| **Tellal / Dünya Nabzı** | günlük 1–2 geçici bölgesel durum duyurusu ("Toroslar'da tipi") |
| **Seyahatname** | yaşayan günlük/koleksiyon defteri |
| **Yol Düğümü** | yolculukta her 15 km'de tetiklenen olay (%50 pasif / %30 karşılaşma / %20 seçim) |
| **Iktah** | *Idle Iktah* — yapısal referans alınan ticari oyun |

---

<a id="s2"></a>
## 2. Dürüst durum denetimi

> **Yöntem:** Paketteki tüm metin dosyaları ve Dart kaynakları okundu; JSON içerik sayıldı; 247 görselin boyutları ve kontak sayfaları incelendi; XP eğrisi ve beceri-saat simülasyonu **kendi betiklerimle** yeniden hesaplandı (§15.4). **Uygulamayı derleyip çalıştırmadım** — çalışma zamanı davranışı için "[?]" ile işaretledim. Şiddet: **Kritik** = yayından/denge ölçümünden önce düzelmeli · **Yüksek** = ilk sprintte · **Orta/Düşük** = planla.
> Sağdaki **T##** kodları, §14'teki iş listesine bağlantıdır.
>
> **Bulgu serileri (rapor boyunca aynı kimliklerle anılır):** **A** teknik (A-01…A-17, §2.1) · **B** denge/içerik (B-01…B-14, §2.2) · **C** sanat/animasyon (C-01…C-16, §2.3) · **D** yasal/kültürel (D-01…D-07, §2.4) · **E** hikâye/görev (E-01…E-10, §7.1) · **U** arayüz/UX (U-01…U-13, §8.2) · **HB** harita (HB-01…HB-13, §9.10.2). Kimliklerin hepsi §14'teki **T##** iş paketlerine bağlıdır.

### 2.1 Teknik / mimari bulgular

| ID | Şiddet | Bulgu | Kanıt **[P]** | İş |
|---|---|---|---|---|
| A-01 | **Kritik** | **Varsayılan oyun hızı 4×.** Ayarlarda 1×/2×/4×; üst çubukta ayrıca 1→4→20× "test hızı" döngüsü var. Yeni oyuncu 4× ile başlıyor; gerçek-zaman dengesi ölçülemez. | `main.dart:174` (`_simSpeed = 4.0`), `:239` (`tick(0.1 * _simSpeed)`), `:1553` | T02 |
| A-02 | **Kritik** | **Test kısayolları üretim kodunda:** Sivas'ta başla, 1.480 altın, eşek, dolu başlangıç envanteri, `+10 ★` düğmesi, varışta sabit +85 altın. Ekonomi eğrisinin ilk saatini tamamen gizliyor. | `main.dart:201-216`, `:2121-2124`, `:250` | T02 |
| A-03 | **Kritik** | **Kayıt güvenliği:** Android/masaüstünde kayıt, `Directory.systemTemp` içine yazılıyor (OS temizleyebilir). TEKNIK'te vaat edilen `.bak` yedeği, SHA-256 bütünlük, `rngState`, monoton saat koruması **yok**. Web'de `localStorage` (≈ 5 MB kota; tarayıcı verisi silinince gider). | `save_storage_io.dart`, `save_storage_web.dart`; `game_engine.dart:2086-2088` (`saveVersion: 1`) | T04 |
| A-04 | Yüksek | **Para kazanma altyapısı yok.** `hasGoldenSeal: false` sabit; reklam/IAP paketi `pubspec.yaml`'da yok (yalnız `web`, `anatolia_core`). | `main.dart:230,306`; `apps/…/pubspec.yaml` | T11 |
| A-05 | Yüksek | **Takvim, oyun hızına ve offline çarpanına bağlı.** `currentSeason`/gün evresi `totalRealSecondsElapsed`'dan türüyor; bu sayaç hız çarpanlı `dt` ile artıyor, offline'da ×0,6. → "1 mevsim = 1 gerçek hafta" sütunu fiilen çalışmıyor (4×'te mevsim ≈ 42 sa). | `game_engine.dart:30-31,1250-1264`; `main.dart:239`; `catchUpOffline` | T03 |
| A-06 | Yüksek | **`main.dart` tek dev widget** (5.647 satır / 254 KB), 100 ms'de bir `setState`. Her 100 ms tüm gövde yeniden kuruluyor; bakım ve performans riski. | `main.dart:229-240` | T10 |
| A-07 | Yüksek | **İçerik kodun içine gömülü:** katalog (23 ekipman, iksirler, yemekler, 16 yoldaş, 6 gölgeli tüccar, 10 gezgin, düşman drop tabloları) ve **tüm hikâye** (16 adım, diyaloglar, 5 yan görev) Dart sabiti. "%100 veri odaklı" ilkesiyle çelişir; DLC/yerelleştirme/etkinlik için engel. | `anatolia_catalogs.dart` (1.126 sa), `story_quest_models.dart` (1.093 sa) | T08 |
| A-08 | Yüksek | **DLC birleştirme yok.** `ContentRegistry` sınıf yorumu "Core+DLC+Etkinlik birleştirir" diyor; fabrika tek set JSON okuyor. `manifest.json` `dataFiles` listesi `enemies.json` ve `regions_world.json`'u hiç anmıyor. | `content_registry.dart`, `content/core/manifest.json` | T09 |
| A-09 | Orta | `GatherActionDef` JSON'daki `nodeIds`, `signatureMechanic`, `timeModifiers` alanlarını **okumuyor**; `startGathering` seviye/düğüm kontrolü yapmıyor (kontrol yalnız UI'da). İmza mekanikleri (damar derinliği, reçine, körük…) motor içinde sabit kodlu. | `models.dart:287-325`, `game_engine.dart:1402-1408`, `main.dart:2345-2372` | T08 |
| A-10 | Orta | **Mantık UI'a sızmış:** varış ödülü (+85) UI katmanında; offline sırasında birikmiş olaylar UI döngüsünde işlenecekse toast/ödül patlaması olabilir **[?]**. | `main.dart:247-251` | T10 |
| A-11 | Orta | **İki farklı soft-pity formülü:** savaşta çarpımsal `p·(1+(n)·0,25)` (anahtar `enemy:id:item`), toplamada toplamsal `p + over·p·0,5` (anahtar yalnız `itemId`, paylaşımlı sayaç) + off-by-one farkı. | `game_engine.dart:1629-1652` vs `:1716-1729` | T23 |
| A-12 | Orta | `balance_sim` yalnız madencilik simüle ediyor; TEKNIK §7'deki 4 senaryo (ilerleme, ekonomi, drop Monte Carlo) yok. | `tools/balance_sim/bin/balance_sim.dart` (54 sa) | T05 |
| A-13 | **Orta** | **Ses yalnız web'de ve çok ilkel.** 4 osilatör sesi (`click`, `coin`, `craft`, `fanfare`; 61 çağrı yeri); Android/masaüstünde `retro_sfx_stub.dart` **sessiz**; müzik, ortam sesi, ses ayarı yok; `AudioContext.resume()` çağrısı yok; eşzamanlı ses ve saniyedeki ses sayısı sınırsız (4×/20× hızda `coin` yağmuru riski **[?]**). | `lib/audio/retro_sfx*.dart` (§11.1) | T18 |
| A-14 | **Orta** | **Palet iki yerde farklı tanımlı ve varlıklar ikisine de tam uymuyor:** `AnatoliaPalette` (A3; 22 adlı sabit; sınıf yorumunda "ANATOLIA-SUN-32") ≠ GORSEL-REHBER `ANATOLIA-32` listesi; 22 sabitin **8'i** en yakın belge renginden ΔE > 12 uzakta (ortalama 11,2); dış çizgi iki kümede (`#2A1810` varlıklarda, `#2E160B` kodda, `#1A120E` belgede). Tek doğruluk kaynağı yok. | `theme/anatolia_palette.dart` vs `docs/GORSEL-REHBER.md` §1; ölçüm §9.2.1 | T12 |
| A-15 | Düşük | Yalnız `tr.json`; toast/etiket metinlerinin bir kısmı doğrudan Dart string'i. | `main.dart` (çok sayıda) | T19 |
| A-16 | Orta | **Yer tutucu kimlikler ve imza:** Android `applicationId = "com.example.idle_anatolia_app"`, release derlemesi **debug anahtarıyla** imzalanıyor; web başlığı/açıklaması/tema rengi Flutter varsayılanı ("A new Flutter project.", `#0175C2`); `.gitignore`, CI, `flutter_lints` yok. **Paket kimliği mağazada yayımlandıktan sonra değiştirilemez** (§12.7). | `build.gradle.kts:18-19, 34-36`; `web/index.html:21,44`; `web/manifest.json:7-8` | T53 |
| A-17 | **Yüksek** | **Arka plana alınan oyun ilerlemiyor ve telafi edilmiyor:** döngü sabit adımlı `Timer.periodic(100 ms)` (`tick(0.1 × hız)`); yaşam döngüsü gözlemcisi / `visibilitychange` kodu yok; Chrome gizli sekmedeki zamanlayıcıları kısıtlar **[W]** → "arka planda çalışır" vaadi web'de tutmaz; Android'de dönüşte telafi ekranı yalnız soğuk açılışta çalışır **[?]** (§12.3.1). | `main.dart:225-240`; `lib/` taraması (sonuç boş) | T03 |

### 2.2 Denge ve içerik bulguları

| ID | Şiddet | Bulgu | Kanıt / sayılar **[P, kendi hesabım]** | İş |
|---|---|---|---|---|
| B-01 | **Yüksek** | **`act_maden_oltu_kadim` anomalisi.** Lv 60, 5,2 sn, 220 XP → **42,3 XP/sn**; Lv 60'taki gümüş (9,8 XP/sn), Lv 75 horasan (15,7) ve Lv 90 kadim oltu (23,3) eylemlerinden hızlı. "En iyi strateji" Lv 60'tan sonra tek eyleme çöküyor. Madencilik Lv 99: **111,5 sa**. Bu eylem çıkarılınca: **232,3 sa** (GDD hedefi 230–280 sa). Büyük olasılıkla `act_maden_kadim_oltu` (Lv 90, 12 sn, 280 XP) ile karışmış bir kayıt. | `content/core/actions_gather.json` (dosya sonuna eklenmiş) | **T05** |
| B-02 | Yüksek | **XP tablosu GDD tablosundan sapıyor** (Lv 99 = 15 M sabit, ara değerler %10–25 düşük). Son 10 seviye toplam XP'nin **%65,4**'ü; toplam XP'nin yarısı **Lv 93**'te. | Aşağıdaki tablo | T21 |
| B-03 | Yüksek | **Zanaat içeriği çok erken bitiyor:** en yüksek tarif seviyeleri — demircilik Lv 18, simya Lv 24, aşçılık Lv 5, dokumacılık Lv 1. En iyi tarifi tekrarlayarak (malzeme kısıtını yok sayarak) Lv 99: demircilik **160,5 sa**, simya **126,3 sa**, aşçılık **509 sa**, dokumacılık **606 sa**. Ayrıca erken zanaat XP/sn'si toplamadan 3–30× yüksek (Lv 1'de 3,4–10,5 XP/sn vs toplamada 1,1–2,5) → demircilik Lv 30 ≈ 6 dk. | `recipes.json` (16 tarif) | T06 |
| B-04 | Yüksek | **16 beceriden yalnız 7'sinin oynanabilir içeriği var:** madencilik 8, ormancılık 2, aktarlık 2, demircilik 9, aşçılık 2, dokumacılık 1, simya 4. Avcılık/balıkçılık (yalnız `coastalFishingMode` bayrağı), marangozluk/taşçılık, tılsım için içerik yok. | `actions_gather.json`, `recipes.json`; `game_engine.dart:853` | T07 |
| B-05 | Orta | Ormancılık/aktarlıkta 2'şer eylem: Lv 25/35'te XP/sn **7–10×** sıçrıyor (2,5 → 17,9 / 24,4); Lv 99 süresi 233,8 / 172,1 sa. Erken seviyede beceriler arası tutarsızlık (bakır 1,14 vs çam/kekik 2,5). | `sim_skills.py` çıktısı | T05, T06 |
| B-06 | Orta | **Orta vade hedef boşluğu:** ilk büyük hedef Han = 2 beceri Lv 99 (≈ 2 × 232 = **464 sa** tek-eylem süresi). Günde 4,6–8,2 "etkin saat" (offline %60 × 6–12 sa + ≈ 1 sa aktif; **[Ö] varsayım**) ile **≈ 57–100 gün**. | §4.6'daki hesap | §4.5, §5 |
| B-07 | Orta | Savaşta ölümün cezası yok ("hana çekildin, HP yenilendi"); 7 düşman, en yüksek HP 135. İdle için sağlıklı ama "risk/ödül" ve boss deneyimi yok. | `game_engine.dart` `_tickCombat` | §4.7 |
| B-08 | Orta | **Hızır Bohçası = 1 adet `item_oltu_tasi`.** "Sürpriz eşya/ipucu" vaadi karşılanmıyor. | `catchUpOffline` sonu | T24 |
| B-09 | Düşük | Başlangıç cömertliği (1.480 altın vb.) gerçek ekonomi eğrisini gizliyor (bkz. A-02). | `main.dart:201-216` | T02 |
| B-10 | **Yüksek** | **Mülk şartları uygulanmıyor.** GDD §3.4: Köy Evi için Marangozluk Lv 15, Konak için Ahilik Lv 35 + itibar 50, Han için Marangozluk Lv 60, Bedesten için Kervancılık Lv 70, Kale için itibar 90. `properties.json` yalnız `{legacyStars, goldCoins}` taşıyor; `canBuyProperty` yalnız bu ikisini denetliyor ve UI de onu çağırıyor. Yani Köy Evi (50 altın) ve Konak (350 altın) ilk saatlerde alınabilir; Han'ın "2 beceri Lv 99" duvarı dışındaki bütün kapılar açık. | `properties.json`; `game_engine.dart:1383-1388`; `main.dart:5421` | T25 |
| B-11 | **Yüksek** | **Altın hiçbir zaman darboğaz değil — musluk var, gider yok.** Satış fiyatı = `baseValue × bölge × mevsim × (1 + pazarlık)`; satış vergisi, piyasa derinliği (çok satınca fiyat düşmesi) ve altın gideri yok. Eylem başına ham satış geliri (her şey satılırsa): Lv 1 bakır ≈ **51 Altın/sa** → Lv 45 çelik ≈ 260 → Lv 90 kadim oltu ≈ **1.725 Altın/sa**. Mülk altın bedelleri (50 / 350 / 1.500 / 4.000 / 12.000) bu hızlarda **1–25 saatlik** iş. Tek gerçek duvar ★. Ayrıca aykırılar: ay çiçeği (Lv 35) ≈ **760 Altın/sa** (Lv 30 demirin 145'inin 5 katı); sedir (Lv 25) yalnız 43 Altın/sa. | `game_engine.dart:1299-1315`; `actions_gather.json` × `items.json` (hesap §15.4) | T26 |
| B-13 | **Yüksek** | **Bölgesel fiyat farkı fiilen devre dışı.** `NodeDef.fromJson` `marketModifiers.{abundantTags, scarceTags, …PriceMultiplier}` okuyor; `nodes.json` ise her düğüm için `marketCategoryMultipliers` (228 girdi, 1,15–1,55) veriyor — bu anahtarı hiçbir Dart dosyası okumuyor. Sonuç: `regionalMultiplierForItem` her zaman 1,0; GDD §6.2'nin "bolluk/kıtlık arbitrajı (%40–90 kâr)" mekaniği oyunda yok, yalnız mevsim çarpanı (+%25/−%15) ve pazarlık çalışıyor. **[P: kod+veri okundu; uygulama çalıştırılmadı — arayüz farklı yerden okuyorsa [?]]** | `models.dart:155-167`; `nodes.json`; `game_engine.dart:1268-1281` | T27 |
| B-12 | Orta | **İşleme katma değeri GDD kuralını aşıyor.** GDD §3.2: işlenmiş eşya = hammaddelerin **1,4–1,7×**'i. Satılabilir 15 tarifin yalnız **4'ü** bu aralıkta (2'si altında, 2'si hafif üstünde, **7'si ≥ 2,8×**; medyan 1,9×): deri zırh/miğfer 4,4–4,8×, tunç zırh 4,9×, şifa iksiri 6,4×, hız iksiri 4,8×. İlk saatlerde "zanaatla sat" toplama satışından kat kat kârlı → "önce topla, sonra işle" döngüsü ters dönüyor. (Büyük Heybe 6,8× ama satış listesinden dışlanmış çanta yükseltmesi — sayılmadı.) | `recipes.json` × `items.json` | T05 |
| B-14 | Orta | **Ganimet ve savaş-sahnesi eşlemeleri eski düşman kimliklerine bağlı.** `enemies.json` kimlikleri `enemy_yol_eskiyasi` ve `enemy_kadim_tas_bekci`; `enemyDualLoot` ile sahne eşlemeleri ise `enemy_kervan_eskiyasi` ve `enemy_tuz_golu_golemi` anahtarlarını kullanıyor → bu iki düşmanın **çift katmanlı ganimeti (nadir katman dâhil) hiç düşmez** (`?? const []`) ve özel savaş sahneleri (`scene_combat_bandit`, `scene_combat_golem`) hiç seçilmez. Ayrıca `enemy_sahmaran_muhafiz` ve `enemy_erciyes_ates_ruhu` için ganimet girişi yok: 7 düşmandan yalnız **3'ünün** çift katmanlı ganimeti çalışıyor. **[P: kod+veri okundu; çalıştırılmadı]** | `anatolia_catalogs.dart:879-940`; `game_engine.dart:1068, 1625`; `main.dart:1612-1620`; `combat_arena_panel.dart:47-52`; `content/core/enemies.json` | T23 |

**XP tablosu: GDD ↔ gerçek (kod) — toplam XP**

| Seviye | GDD §3.1 | Kod (`xp_table.dart`) | Fark | Sonraki seviye için XP |
|---:|---:|---:|---:|---:|
| 10 | 950 | **728** | −%23,4 | 132 |
| 20 | 3.900 | **2.964** | −%24,0 | 382 |
| 30 | 12.500 | **9.428** | −%24,6 | 1.107 |
| 50 | 105.000 | **82.143** | −%21,8 | 9.251 |
| 70 | 820.000 | **689.889** | −%15,9 | 77.319 |
| 80 | 2.350.000 | **1.995.329** | −%15,1 | 223.528 |
| 90 | 6.450.000 | **5.769.353** | −%10,6 | 646.218 |
| 99 | 15.000.000 | **15.000.000** | 0 | — |

Formül: `delta(L) = 45 · 1,112^(L−2)`, toplam 15 M'a normalize (ölçek ≈ 1,132) **[P: xp_table.dart]**.

**Madencilik, "en iyi XP/sn" stratejisiyle, bonussuz — gerçek saat:**

| Seviye | 10 | 20 | 30 | 45 | 50 | 60 | 75 | 90 | 99 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Anomali **var** (şimdiki) | 0,2 | 0,6 | 1,5 | 5,1 | 6,8 | 14,6 | 20,8 | 50,9 | **111,5** |
| Anomali **yok** (öneri) | 0,2 | 0,6 | 1,5 | 5,1 | 6,8 | 14,6 | 41,2 | 122,4 | **232,3** |

### 2.3 Sanat, animasyon ve arayüz bulguları

**Varlık envanteri (247 görsel) — şartname ↔ gerçek [P: GORSEL-REHBER §2 + dosya boyutları]**

| Kategori | Adet | Şartname | **Gerçek boyutlar** | Yorum |
|---|---:|---|---|---|
| İkon (`ico_*`) | 86 | 32×32 | 128×128 (51), 64×64 (22), 96×96 (6), 96×128 (4), 48×48 (3) | 4 farklı boyut; 2–4× büyük |
| Portre (`prt_*`) | 54 | 64×64 | 256×256 (40), 160×160 (14) | `_blink` kareleri dahil; yüksek kalite |
| Düşman (`ene_*`) | 7 | 48×48 (boss 64) | 256×256 | HD illüstrasyon üslubu |
| Yoldaş (`pet_*`) | 16 | 32×32 | 128×128 | chibi üslup |
| Sahne (`scene_*`) | 19 | 160×96 | 768×384 (11), 768×432 (5), 768×400, 768×390, 1200×896 | 5–8× büyük; en-boy oranı değişken |
| Harita (`map_*`) | 16 | 48×48 düğüm | 640×480 (7), 676×520 (2), ≈ 446×690 (6), 1200×896 (1) | tam harita görselleri; 4 aile, 9'u referanssız (§9.10.1) |
| Taşıt (`veh_*`) | 6 | 48×32 | 36–138 px genişlik | tutarsız, zayıf |
| UI (`ui_*`) | 5 | 24×24 9-slice kiti (~40 parça) | 144×174 (4), 588×720 | **9-slice kiti üretilmemiş** |
| Diğer | 38 | — | sekme ikonları, satranç/dama, arka planlar, çakıl, çıpalar | — |

| ID | Şiddet | Bulgu | Kanıt | İş |
|---|---|---|---|---|
| C-01 | **Yüksek** | **"Tek piksel ızgarası" ilkesi uygulanmıyor.** Dosyalar şartnamenin 2–8 katı büyük; kategori başına etkin piksel yoğunluğu farklı: ikonlar iri (≈ 32'lik ızgara hissi), portreler ince (≈ 100'lük), düşmanlar çok ince (≈ 200'lük). Yan yana geldiğinde "tek ustanın eli" duygusu kayboluyor. Ölçüm (§9.9.2): **en az 14 görsel "lehçe"**; sprite benzeri 149 dosyadan yalnız 102'si temel kuralı (≤ 16 renk ve koyu dış çizgi ≥ %90) geçiyor; portre/düşman/sekme/harita **0** dosya. | boyut tablosu + kontak sayfası + `set_audit.py`; §9.9 | T12, T54 |
| C-02 | **Yüksek** | **Sprite animasyonu yok.** Oyuncu/NPC/düşman/yoldaş için yürüme-saldırı-bekleme döngüsü yok; yalnızca portre göz kırpma (2,6 sn döngünün son 0,18 sn'si) ve kodla çizilmiş ambiyans (lamba halesi, buhar, yürüyen "alışverişçi" dikdörtgenleri; yürüme döngüsü yok). | `animated_pixel_portrait.dart`, `han_ambient_overlay.dart`, `bazaar_ambient_overlay.dart` | T14 |
| C-03 | **Yüksek** | **11 eski Pillow yer tutucu sahne** (5 savaş: kurt/eşkıya/alkarısı/korsan/golem + 6 zanaat: maden/orman/aktar/demirhane/mutfak/simya), 3–4 KB, düz şekiller. Golem sahnesinde taş golem için kar üzerinde buz sivrileri (mantık hatası). | handoff §5; kontak sayfası | T13 |
| C-04 | Orta | **AI kırpma artıkları:** `scene_sultan_hani.png` sağ üstte kurdele parçası; `scene_galata.png` kesik "ANATOLIA" tabelası + kurdele + alt kenarda kahverengi şerit; `map_anatolia_overworld_a3` ve `map_region_*_a3` üzerinde yarı saydam yamalar (ayrıntı HB-05/HB-06, §9.10.2). | kontak sayfası | T13 |
| C-05 | Orta | Taşıt sprite'ları (36–138 px) zayıf/tutarsız; `veh_horse` deveye benziyor. | `veh_*` | T14 |
| C-06 | Orta | **"Sıfır AA / sıfır gradyan" kuralı ihlalleri:** `FilterQuality.medium` (panorama), `RadialGradient`/`LinearGradient`/`drawCircle` (han, pazar, vinyet), `BoxDecoration`+`BorderRadius` çerçeveler (9 dosyada gradyan/gölge/yuvarlak köşe izi). UI "9-slice sprite" değil, Flutter kutusu. | `kingdom_hub_screen.dart:100` + grep | T16 |
| C-07 | Orta | Panorama kamera gezisi (Lissajous) kesirli piksel kaydırma + `medium` filtre → hareket sırasında bulanıklık/titreme riski. | `kingdom_hub_screen.dart` | T16 |
| C-08 | Düşük | Üç üslup bir arada: chibi yoldaş (128), HD illüstrasyon düşman (256), simge ikon (128). | boyut + inceleme | T12 |
| C-09 | Orta | **Oda atmosferleri palete bağlı değil:** 5 atmosfer × 7 renk alanı = 35 alan / 30 benzersiz renk; yalnız 5'i `AnatoliaPalette` ile, **0'ı** belgedeki `ANATOLIA-32` ile örtüşüyor. | `anatolia_palette.dart:57-118`; §9.2.1, §8.8.1 | T12, T41 |
| C-10 | **Yüksek** | **Küçültme hatası:** İ sınıfı varlıklar kaynaklarından çok küçük ve en-yakın-komşu örneklemeyle gösteriliyor: portre 256 px → ≈ 46 dp (×0,18; 160 px → ×0,29), düşman 256 px → 96 dp (×0,375, tam sayı değil) → titreyen, kırık kenarlı görüntü; "tek ızgara" hissini bozan asıl mekanizma. | `animated_pixel_portrait.dart` (boyut 30–72 dp) + `FilterQuality.none` + `BoxFit.cover`; §9.2, §10.2 | T46 (geçiş), T55/T56 (kalıcı) |
| C-11 | **Yüksek** | **Faz/mevsim/hava ışığı yok:** `DayPhase`/`Season` motorda var, arayüzde yalnız etiket/tellal metni; sahne ışığı değişmiyor; hava durumu motorda yok. | `game_engine.dart:1255-1262`; `main.dart:732-744`; §9.6.1 | T43 |
| C-12 | **Yüksek** | **Savaş sunumu "durağan resim + yazı":** yapılandırılmış vuruş olayı yok (`CombatBeat` türü yok), 8 satırlık metin günlüğü, sprite/VFX yok; oyuncu "bir şey olduğunu" görmüyor. | `game_engine.dart` `_tickCombat`; §10.2 | T49 |
| C-13 | Orta | **Varlık boyutu ve bütçesi:** `assets/images/` klasörünün tamamı pakette (242 PNG, 21,2 MB); İ sınıfı 95 dosya = 20,9 MB; web ilk yük/bellek bütçesi yok; 9 harita dosyası kullanılmıyor. | `pubspec.yaml`; `size_budget.py` (§12.6) | T15 |
| C-14 | **Yüksek** | **Portre seti tek elden çıkmamış (ürün sahibinin tespiti ölçümle doğrulandı):** iki tuval (160 px ×7, 256 px ×20 karakter), iki renk ekonomisi (medyan 10,6 bin ↔ 26,3 bin renk), üç arka plan politikası (düz/halelli/sahneli), en az üç göz dili. Örnek çiftler: Matteo Conti ↔ Hancı Hagop; `player_male` ↔ Mehmet ↔ Hızır. | `set_audit.py`; Şekil 9.9-1; §9.9.2 | T54, T55 |
| C-15 | Yüksek | **İkon, taşıt, sekme ve düşman setleri de ayrı lehçeler:** ikon-A 55 / ikon-B 22 / ikon-C 9 (renk sayıları 2–9 ↔ 461–3.678; 17 çizgisiz ikon), taşıtlar 36–138 px ve 3–4.502 renk, 7 sekme ikonu ve 7 düşman boyalı/HD (≥ 13 bin renk, yumuşak alfa). | `set_audit.py`; Şekil 9.9-2/3; §9.9.2 | T54, T56 |
| C-16 | **Yüksek** | **Harita seti: coğrafi mantık hataları + iki paralel aile + yanlış gösterim.** İstanbul'da sur halkası içinde denize bağlanmayan liman havuzu ve gemiler; surların kıyıya su kapısız dayanması; İstanbul düğümü suyun üstünde; dört ayrı yol dili; `BoxFit.fill` ile %4,7–7,2 yatay gerilme; 9 referanssız dosya; `worldBounds` hiç okunmuyor. (13 alt bulgu: HB-01…HB-13.) | §9.10.2; `regions_world.json`; `main.dart:1674-1678, 1745-1750` | T13 (hızlı onarım), T57, T58 |

> **Not:** C-14, C-15, C-16 ürün sahibinin görsel geri bildirimiyle ("stiller birbiriyle alakasız", "haritalar tutarsız") açıldı; ölçüm ve çözüm §9.9 (set bütünlüğü) ile §9.10 (harita tutarlılığı)'nda. C-09…C-13 ayrıntıları ilgili bölümlerde (§9.2, §9.6, §10.2, §12.6).

**Olumlu (korunmalı):** portrelerin **kendi içlerindeki** çizim kalitesi (ör. Matteo Conti'de görülen iri, sade, okunaklı çizim — §9.9.5), yeni sahneler, kuş bakışı panorama ve sekme ikonları; A3 stil çıpası güçlü ve tutarlı; palet disiplini fikri doğru; üretim hattı (magenta anahtar → palet kilidi → kontak sayfası) sağlam bir fikir.

### 2.4 Yasal / politika / kültürel bulgular

| ID | Şiddet | Bulgu | İş |
|---|---|---|---|
| D-01 | **Yüksek** | `docs/idle-iktah-*-veri*.{json,md,txt}` (≈ 4.600 satırlık ham/derlenmiş *Idle Iktah* verisi) pakette. Bu, başka bir ticari oyunun çıkarılmış verisi. **Ticari yayından önce depodan/pakettten çıkar**, sayı/isim kopyalarını (XP katsayısı, perk adları, tablo yapıları) özgünleştir; hukuki değerlendirme için avukata danış **[?]**. | T20 |
| D-02 | Orta | AI görsellerin telif/lisans durumu ve mağaza beyanları (ör. Steam'in AI içerik açıklaması, Google Play politikaları) **[?]**; her varlık için üretim kaydı (model, istem, tarih) tutulmuyor. | T20 |
| D-03 | Orta | Kültürel hassasiyet: *Hızır* (dinî/halk inanç figürü) bir ödül sandığının adı; Alkarısı/Şahmaran folklor; han/cami/minare görselleri. Yerel okuyucu/danışman öner **[Ö]**. | §13 |
| D-04 | Orta | Han masa oyunlarında "bahis akçesi" (GDD §12.2) → kumar benzeri algı + yaş derecelendirme beyanı **[?]**. | §13 |
| D-05 | Orta | Evlilik kuralı sabit kodlu: oyuncu cinsiyeti ≠ NPC cinsiyeti (`isEligibleSpouse`, `game_engine.dart:383-387`). Kapsayıcılık, hedef kitle ve mağaza algısı açısından **sahibin kararı**; teknik olarak ayara bağlanabilir. | T22 |
| D-06 | Düşük | Reklam eklendiğinde: KVKK/GDPR rızası, çocuk politikaları, IARC derecelendirme **[?]**. | T11 |
| D-07 | Bilgi | **Sır taraması temiz:** pakette API anahtarı bulunmadı. `openai_image_gen.py` anahtarı ortam değişkeninden veya `.env.local`'den okuyor (pakette yok). `.gitignore` ekle. | — |

### 2.5 Doküman ↔ kod sapmaları (yeni geliştiricinin kafası karışmasın)

| Konu | Belge der ki | Kodda gerçek |
|---|---|---|
| Sekmeler | 4 sekme (Bölge · Çanta&Karakter · Harita&Yol · Seyahatname&İlişkiler); başlangıçta 5 beceri | 5 sekme: MEYDAN · ZANAAT · KARAKTER · PAZAR · HARİTA; her şey baştan görünür |
| ★ adı | **Miras Yıldızı** | UI'da "**İmparatorluk Yıldızı**" (`main.dart:2124, 5404`); hikâye metni de aynı |
| ★ kaynağı | "Başka hiçbir yolla kazanılamaz" (GDD §3.3, §7.4) | Hikâye finalindeki 3 kalıcı seçimin her biri **+10 ★** verir (`story_quest_models.dart:908,921,934`) |
| Masa oyunları | Mangala · Dokuz Taş · Tavla | Mangala · Türk Daması · Satranç |
| 2. kalıcı karar | Bölüm 5, Aydın: Eleni'nin ittifakı | `act2_galata_loncasi` (ahi / venedik / âlim seçenekleri) |
| Offline motoru | Olay-adımlı, 12 sa < 15 ms | 10 sn'lik `tick` parçaları (12 sa ≈ 4.320 adım; yine hızlı) |
| Kayıt | Atomik, SHA-256, `.bak`, bulut | Tek JSON, geçici dizin |
| Madencilik Lv 99 | ≈ 258 sa | 111,5 sa (anomaliyle) / 232 sa |
| Lv 30'a varış ("oyuncu hissi") | GDD §3.1: "2–3 gün" | Hesap: **1,5 sa** sürekli aktif oyun (Düzenli oyuncu için ≈ 8 takvim saati) |
| Mülk şartları | Marangozluk/Ahilik/Kervancılık/itibar kapıları | Yalnız ★ + altın denetleniyor (B-10) |
| Bölgesel arbitraj | Bolluk %70–85 / kıtlık %130–175 | Veri anahtarı okunmuyor → çarpan 1,0 (B-13) |
| Hüner Ağacı, Şenlik Jetonu | var | yok |

**Öneri (T21):** Hangi belge/kod "doğru" ise ona göre diğerini güncelle ve GDD'yi v2.3 yap; özellikle ★ kaynağı ve adı gibi ekonomi sözleşmelerini tek yerde tanımla.

### 2.6 Güçlü yanlar (üzerine inşa et)

1. **Saf Dart, deterministik, test edilebilir motor** (`SeededRng`, `tick(dt)`) — denge simülasyonu için ideal temel.
2. **Olağanüstü kapsamlı tasarım belgeleri**; sorumluluklar ayrı (GDD, dünya, hikâye, görsel, teknik, veri şemaları).
3. **Çift katmanlı drop + soft pity**, **barışçıl çözüm yolları**, **Kâhya filosu**, **Ustalık Ocağı** (reçine/motif/damıtma/mühür), **takvim fikri**, **zero-spoiler günlük** — türde farklılaştırıcı fikirler.
4. **Güçlü sanat yönü** ve çalışan bir görsel üretim hattı.
5. İçerik JSON'u zaten motor-bağımsız → DLC/etkinlik için doğru yöne yarım adım atılmış.

---

<a id="s3"></a>
## 3. Tür analizi, rakipler ve pazar

### 3.1 Idle türünün haritası ve Idle Anatolia'nın yeri

| Alt tür | Örnekler | Çekirdek zevk | Tipik para modeli |
|---|---|---|---|
| Clicker / matematik-incremental | Cookie Clicker, AdVenture Capitalist | sayının büyümesi, prestij sıfırlaması | reklam + IAP veya premium |
| Idle RPG (AFK savaş) | MapleStory Idle RPG, CookieRun: Crumble tarzı | otomatik savaş + ekipman toplama | IAP (çoğu zaman gacha) |
| **Beceri tabanlı idle** (OSRS esintili) | **Melvor Idle, IdleOn, Idle Clans, Idle Iktah** | 99 seviye, uzun vadeli hedef, tek eylem + pasif | premium + genişleme (Melvor) veya F2P + premium (IdleOn/Clans) |
| Masaüstü eşlikçi | Rusty's Retirement, Spirit City, Bongo Cat | arka planda huzur, "yaşayan sahne" | premium / F2P |
| Derin idle / otomasyon | The Farmer Was Replaced | optimizasyon, betik yazma | premium |
| Hibrit | Ball x Pit, Tap Wizard 2 | idle + aksiyon/taktik | karışık |
| Anlatı idle | Asbury Pines, Universal Paperclips, Spaceplan | **hikâye = ödül** | premium / erken erişim |

Kaynak: [AppMagic — Idle Games in 2026](https://appmagic.rocks/research/idle-steam-games-2026) (altür sınıflaması: Clickers, Desktop Companions, Deep Idle Systems, Hybrids) ve [A.V. Club — Asbury Pines](https://avclub.com/game-theory-asbury-pines-best-written-idle-game) **[W]**.

> **Idle Anatolia'nın konumu:** *beceri tabanlı idle* ailesinin içinde, **anlatı idle** ve **yaşam/ticaret simülasyonu** özellikleriyle farklılaşan bir ürün. Bu birleşimi birebir karşılayan bir rakip **bulamadım** — ama bu, "yok" iddiası değil; araştırmam web aramalarıyla sınırlı **[?]**.

### 3.2 Rakip karşılaştırması: ne yapıyorlar, bize ne öğretiyorlar?

| Oyun | Model / ölçek **[W]** | Güçlü yan | Zayıf yan / eleştiri | Bize dersi |
|---|---|---|---|---|
| **Melvor Idle** | Mobil ücretsiz + uygulama içi satın alma = **ücretli genişlemeler**; *Throne of the Herald* mobilde **$4,99**; Steam'de 4 ürünlük "Complete Collection" paketi **$24,96**; *Melvor Idle 2* için geliştirici "tek temel fiyat + büyük içerik genişlemeleri" dedi ([Game Developer](https://www.gamedeveloper.com/press-release/melvor-idle-throne-of-the-herald-dlc-launches-today), [148Apps](https://www.148apps.com/news/melvor-idle-releases-its-first-paid-dlc-throne-of-the-herald-along-with-highly-anticipated-new-skill), [SteamDB paket](https://steamdb.info/bundle/30301), [fan wiki](https://thegameswiki.com/melvor-idle-2/wiki/pricing-and-monetization)) | Net değer: satılan şey **içerik** (yeni beceri/bölge), hız değil; mikro-işlem yok | Hikâye hafif | **DLC modelimizin en yakın örneği.** Genişleme = yeni beceri/mekanik + yeni bölge; paket indirimi |
| **IdleOn** | F2P; Steam'de yıllarca erken erişim, tam sürüm Kasım 2025; AppMagic'e göre yaşam boyu ≈ **$59 M**, yalnız 2025'te **> $22 M** ([AppMagic](https://appmagic.rocks/research/idle-steam-games-2026)) | MMO benzeri çok-karakter derinliği, "RPG hissi" | Oyuncu yorumlarında grind ve "agresif monetizasyon/FOMO" eleştirisi (otomatik özetler; **duygu verisi** say) ([gamebrain](https://gamebrain.co/game/idleon)) | Derinlik retention'ı taşır; ama **itibar maliyeti** olan monetizasyondan kaçın |
| **Idle Clans** | F2P + IAP; "Premium" (ör. Fransa'da 9,99 €; **karakter başına**) ve jetonlar; reklamlar tamamen kaldırılmış; **Ironman** modu; klan evi/kasa/liderlik ([App Store](https://apps.apple.com/us/app/idle-clans/id6449681174)) | Klan + ironman = farklı oyuncu tipleri | "Premium karakter başına" eleştirisi | **Ironman/"Yalın Gezgin" modu** ucuz ve sevilen bir mod; kalıcı satın almayı **hesap bazlı** tut |
| **Gold & Goblins** | PocketGamer.biz: > $100 M, hâlâ aylık ≈ $2 M'a kadar ([PocketGamer.biz](https://www.pocketgamer.biz/deconstructing-a-100m-idle-game-what-5-years-of-gold-and-goblins-reveals-about-live-ops-and-retention/)); AppMagic: 69 M indirme / > $163 M IAP — **iki kaynak çelişiyor**, ölçüt farkı | **Zaman-sınırlı etkinlik = ikinci ilerleme katmanı**; karışık kısa/uzun zamanlayıcı; offline dönüşte küçük ilerleme hediyesi | "Uzun zamanlayıcılar temel sorun", IAP hızlandırma sadece duvarı erteler | Etkinlik (Şenlik) tasarımı + "uzun zamanlayıcıdan kaçın" (§5) |
| **AdVenture Capitalist** | Prestij formülü p = 150·√(c/10¹⁵) ([Pecorella III](https://gamedeveloper.com/design/the-math-of-idle-games-part-iii)); geliştiriciler "idle dar bir kapsamdır, az öğret" diyor (özet: arama sonucu, **[?]** kaynak sayfasını açamadım) | İlk dakikada hızlı büyüme | — | FTUE'yi küçük tut (§5.2) |
| **Cookie Clicker** | Prestiji popülerleştirdi; p = ∛(c/10¹²); Steam ≈ 720 B kopya, mobil 5 M+ ([Pecorella III](https://gamedeveloper.com/design/the-math-of-idle-games-part-iii), [AppMagic](https://appmagic.rocks/research/idle-steam-games-2026)) | Sayı büyümesi + prestij ritmi | Hikâye yok | Prestij formülü referansı (§4.6) |
| **The Farmer Was Replaced** | Premium; AppMagic: "D30 > %10, tür için alışılmadık yüksek" | Derin sistem + kendi kendine ustalaşma | Niş | Orta/ileri sistemler D30'u taşır |
| **Asbury Pines** | Steam erken erişim; A.V. Club: "en iyi yazılmış idle" | **Hikâye mekanikle iç içe**; "birkaç dakikada bir yeni anlatı dozu" | Sonlu hikâye vs sonsuz idle çelişkisi (eleştirmen finali beğenmedi) | §7.2 |
| **Stardew Valley** (idle değil) | Dostluk puanı: 10 kalp × 250 puan; hediye Love +80 / Like +45 / Neutral +20; günlük etkileşim yoksa düşer; evlilik adaylarında 8 kalpte **buket kapısı** ([wiki](https://stardewvalleywiki.com/Friendship), [hediyeler](https://stardewvalleywiki.com/Gifts)) | Puan ekonomisi + kapı + bozulma | — | İlişki barımız (0–100) için hazır şablon (§5.5, §7.4) |
| **Graveyard Keeper** (idle değil) | Gün-gece için **10 LUT**, sprite tabanlı gölgeler, normal haritalı ışık ([Game Developer](https://www.gamedeveloper.com/programming/graveyard-keeper-how-the-graphics-effects-are-made)) | Piksel sanatta gün/gece + ışık | Unity'ye özgü | §9.4 |
| **Idle Iktah** (referans) | 18 beceri, 99 seviye, 6 tier, tüm beceriler 99 olunca sıfırlama, 61 sabit teslim görevi, perk ağacı "Teachings" **[P: IDLE-IKTAH-REFERANS.md]** | Sade tek-eylem disiplini | 14 beceri + 10 ekran = yeni oyuncuyu boğuyor; hikâye/seçim yok **[P]** | Biz bunun üstüne dünya+hikâye ekliyoruz; **menü yorgunluğu** riskini miras alma |

### 3.3 Pazar verisi (ne biliyoruz, ne bilmiyoruz)

**Steam / PC [W — [AppMagic, 28 Nis 2026](https://appmagic.rocks/research/idle-steam-games-2026)]**
- Steam'de idle oyunlar **"çoğunlukla $3–15"** fiyat aralığında, indirimlerde daha da düşüyor; başlıca başarı etkenleri: **anında ve tutan kanca**, **bundle'lar**, **arka planda çalışma fikri**, **hibritler**, **küçük ekipler için avantaj**, "Steam idle'a mobilden daha çok özgürlük veriyor".
- Mobil: 2022 zirve; Haziran 2023'ten itibaren büyüme yavaşladı; UA maliyeti arttı, fikirler daha büyük sistemlere (Whiteout Survival vb.) kaydı.
- Başarı örnekleri (yaşam boyu/2025; kaynak AppMagic): IdleOn ≈ $59 M; CloverPit > $15,5 M; Rusty's Retirement > $4,5 M / 880 B kopya; The Farmer Was Replaced > $6,8 M / 960 B kopya; Cast n Chill ≈ $6,8 M; Spirit City > $5,3 M.
- **Uyarı:** liste geliştirici etiketleriyle ("Idle" etiketi) oluşuyor; "Idle" bir tür olmaktan çok bir oynama biçimi. Ball x Pit gibi idle olmayan oyunlar listeye giriyor. Sayılar **yön göstericidir**.

**Türkiye [W]**
- Yurt içi oyuncu harcaması 2025'te **$347 M (+%6, rekor)** — AppMagic ([Mobidictum](https://mobidictum.com/appmagic-turkiye-mobile-gaming-landscape-2026/), [gamedev.net](https://gamedev.net/news/turkiyes-domestic-mobile-revenue-grew-6-to-347m-in-2025-r3836/)). Yurt içi en çok kazanan: PUBG Mobile $17,3 M, eFootball $10,4 M, Whiteout Survival $10 M (liste kısmi görünüyor **[?]**). Türk geliştiricilerin küresel IAP geliri 2025'te **> $2,76 Mr** (küresel payın ≈ %5'i) — ama bu **Türkiye'deki oyuncu harcaması değil**.
- Adjust verisi (5.000 ortak uygulama; Ocak 2023–Temmuz 2025) ([GameDev Reports](https://gamedevreports.substack.com/p/adjust-the-mobile-market-of-turkiye)): Türkiye'de indirmede **Idle RPG +%55, Adventure +%89, RPG +%37 (yıllık)**; H1 2025'te oturumların **%9,7'si idle RPG**. Ama Türk oyunları **"çok daha az yapışkan"**: **D1 %19, D7 %5, D14 %3, D30 %1** (küresel kıyas: D1 %26, D7 %12, D30 %5); ortalama oturum 32,8 dk.
- Yurt içi reklam/IAP dağılımı, ARPU, Android/iOS payı, bölgesel fiyatlandırma için **güvenilir bir kaynak bulamadım [?]**.

**Retention kıyas çerçevesi [W — GameAnalytics, 2025 verisi]** ([2026 özeti](https://gamedevreports.substack.com/p/gameanalytics-mobile-and-pc-game), [2025 raporu](https://gamedevreports.substack.com/p/gameanalytics-mobile-gaming-benchmarks))

| Metrik (mobil) | Medyan | Üst %25 | Üst %10 | Üst %1 |
|---|---:|---:|---:|---:|
| D1 | ≈ %22 | > %30 | ≈ %40 | %64–68 |
| D7 | < %4 | %6–7 | %11–12 | > %25 |
| D30 | %0,69–0,79 | ≈ %1,6–1,8 | — | %13–15 |
| Oturum süresi (ort.) | — | ≈ 5,2 dk | 8 dk | ≈ 22 dk |
| Günlük oturum sayısı | — | 5,3–5,7 | ≈ 9,6 | ≈ 14 |

> **Dikkat:** Playio'nun genel tablosu (idle D1 %35–50, D7 %20–30, D30 %10–15) kaynak/yıl/yüzdelik belirtmiyor ve GameAnalytics'ten **kat kat yüksek**; ikisini karıştırma ([Playio](https://blog.playio.co/retention-by-game-genre)). AppMagic de Steam idle için "D1 genelde %40–70, sonra öngörülebilir düşüş" diyor. GameAnalytics'in idle blogu (tarihsiz, kaynaksız sayılar) idle "stickiness"inin %18 olduğunu (hiper-casual'de %10,5) ve ortalama oturumun ~8 dk olduğunu söylüyor ([GameAnalytics](https://www.gameanalytics.com/blog/how-to-keep-players-engaged-and-coming-back-to-your-idle-game)).

### 3.4 Rakiplerden alınacaklar / alınmayacaklar

**Alınacak (10):**
1. **Melvor:** DLC = yeni beceri/bölge/mekanik (hız değil); paket indirimi; "mikro-işlem yok" algısı.
2. **IdleOn:** çok katmanlı uzun vadeli sistemler (koleksiyon, çok karakter benzeri derinlik) — monetizasyon sertliği hariç.
3. **Idle Clans:** reklamsız seçenek, **Ironman/"Yalın Gezgin"** meydan okuma modu, asenkron klan-benzeri bağ.
4. **Gold & Goblins:** zaman-sınırlı **etkinlik (Şenlik) = ikinci ilerleme katmanı**; kısa + uzun zamanlayıcı karışımı; offline dönüşte küçük ilerleme hediyesi; düşük baskı + yüksek derinlik.
5. **AdVenture Capitalist:** ilk dakikalarda hızlı büyüme, **az öğretme**.
6. **Cookie Clicker/AdCap:** prestijin "daha ileri gidebilme" hissi (formüller §4.6).
7. **Stardew:** ilişkiyi **puan ekonomisi + kapı + bozulma** olarak kur.
8. **Graveyard Keeper:** gün-gece için LUT/palet kayması; sprite gölge.
9. **Asbury Pines:** **hikâye ödüldür**; mekanik–tema bağı (kıtlık, kuşak devri…) — bizde kervan/ahilik/miras temalarına doğal oturur.
10. **Masaüstü eşlikçi türü:** arka planda "yaşayan sahne" (Meydan panoraması) → PC sürümünde küçük/şeffaf pencere modu.

**Alınmayacak (8):** gacha/enerji · uzun (saatler süren) zamanlayıcıyla oyuncuyu ödeme duvarına itmek · karakter başına premium · agresif FOMO etkinlikleri · hikâyeyi "atlanabilir dolgu" yapmak · "seri kaybı" ile korkutan günlük giriş · gizli zorluk eğrisi · menü sayısını beceri sayısıyla birlikte patlatmak (Iktah dersi).

### 3.5 Konumlandırma, hedef kitle ve platform stratejisi

**USP önerisi [Ö]:** *"Kervan yollarında geçen, hikâyesi ve kararları olan, saygılı (gacha'sız, enerji'siz) bir Anadolu idle'ı."*
Üç farklılaştırıcı: (1) **yerel kimlik** (yemek, mimari, folklor, ticaret) — rakiplerin ortak "ortaçağ fantezisi"nden ayırıyor; (2) **anlatı + kalıcı kararlar**; (3) **güvenilir model** (tek kalıcı yükseltme + içerik DLC'si).

**Hedef kitle [Ö]:** 25–45 yaş "arka planda çalışan, kafa yoran" oyuncu; OSRS/Melvor'dan gelen beceri-idle sevenler; Anadolu/Türk kültürüne ilgi duyan yerli ve diaspora oyuncular; global "cozy + idle" kitlesi.

**Platform stratejisi — üç yol:**

| Yol | Artı | Eksi | Ne zaman |
|---|---|---|---|
| **A. Mobil-önce F2P** (GDD'deki) | Geniş erişim; ödüllü reklam + Altın Mühür | UA maliyeti yüksek; retention bar sert (§3.3); ağır FTUE/etkinlik işi; mağaza politika riski | Pazarlama bütçesi + canlı-ops kapasitesi varsa |
| **B. Steam-önce premium + DLC** (Melvor modeli) | Düşük fiyat ($3–15) + bundle, küçük ekip avantajı, "arka planda çalışsın" kitlesi, fiyat tek sefer | Mobil kitleyi sonraya bırakır; Flutter Windows/Steamworks entegrasyonu araştırılmalı **[?]** | Bütçe sınırlıysa ve DLC planı güçlüyse |
| **C. Web demo + Android soft launch → veriye göre karar** | Flutter web zaten çalışıyor; hızlı retention verisi; wishlist toplanabilir | İki yüzey bakımı | **Önerim [Ö]** |

**Karar kapıları [Ö, GameAnalytics yüzdeliklerinden türetildi]:** soft launch'ta D1 ≳ %30, D7 ≳ %6–7, D30 ≳ %1,6 (hepsi "üst %25" eşiği) görülmeden büyük UA/lansman harcaması yapma; eşik altındaysa önce FTUE ve ilk hafta (§5.2–5.3) iyileştirmeleri.

---

<a id="s4"></a>
## 4. Ekonomi, seviye/ilerleme, beceri ağacı, prestij, duvarlar

> **Bu bölümün amacı:** oyunun *sayılarla* nasıl çalışması gerektiğini göstermek. §2'deki bulguların (B-01…B-12) "doğru hâli" burada. Tüm hesaplar paketteki gerçek JSON/Dart değerlerinden **kendi betiklerimle** yapıldı (§15.4); madencilik süreleri "bonussuz, sürekli aktif, en iyi eylem" varsayımıdır. Uygulama çalıştırılmadı **[?]**.

### 4.1 Temel fikir: idle = "üretim–maliyet tahterevallisi" **[W]**

Kongregate'in AdVenture Capitalist yapımcısı Anthony Pecorella'nın klasikleşmiş serisi idle matematiğini iki cümleye indirir: *"En temel düzeyde idle oyunlar üretim hızı ile maliyetler arasında bir tahterevallidir."* ve *"Her prestij, oyuncunun maliyet eğrisinde düşmeden önce biraz daha ileri gitmesini sağlar."* Formüller basit: bir sonraki birimin maliyeti `taban × büyüme^sahip_olunan` (AdCap limonata tezgâhı için büyüme 1,07), üretim `(taban_üretim × adet) × çarpanlar` ([Pecorella, Kısım I](https://gamedeveloper.com/design/the-math-of-idle-games-part-i), 13 Eki 2016; [Kısım II](https://gamedeveloper.com/disciplines/the-math-of-idle-games-part-ii)). Çarpanlar "üretimi maliyetin yakınına/önüne geri taşıyan" şeydir; eşikler (25./50. adet) alım **patlamaları** üretir.

**Idle Anatolia'da tahterevalli şöyle kurulu:**

| Tahterevallinin tarafı | Bizde karşılığı | Değer **[P]** | Ayar düğmesi |
|---|---|---|---|
| **Maliyet** (üstel) | Seviye başına gereken XP | `45 · 1,112^(L−1) · 1,132` → her 15 seviyede **×4,97** | `XpTable` katsayısı |
| **Üretim** (içerikle büyür) | Eylemin XP/sn'si (en iyi eylem) | Madencilikte tier başına **≈ ×1,65** (1,14 → 23,3) | İçerik merdiveni (§4.3) |
| **Çarpanlar** | Alet (+%5…+%35), yemek/iksir/ocak, motif, Miras (+%12/+6/+3/+1), Hüner Ağacı (§4.5) | GDD §3.2, §3.3 | Çarpan kapakları |
| **Duvar** | Maliyet/üretim oranı (≈ 3×/tier) | Lv 75–99 toplam sürenin **%82**'si | §4.2, §4.7 |
| **"Prestij"** | Beceri başına Miras (Lv 99'da sıfırla, +10 ★) | GDD §3.3 | §4.6 |

**Çıkarım:** Bu oyunda "ekonomi tasarımı" = iki eğrinin (XP maliyeti × içerik XP/sn'si) **oranını** yönetmek. Maliyet eğrisi sabit; oran içerik üretimiyle (eylem/tarif/alet) belirlenir. Bu yüzden §2'deki "içerik anomalileri" (B-01, B-03, B-05) sıradan hata değil, doğrudan **tempo bozucu**dur.

> **Uyarı (Idle Idol dersi) [W]:** Yapımcılar fiyat/ödül eğrisini ham sayı yerine **büyüklük mertebesi (üs)** üzerinden kurunca his düzeldi; her şeyi tek tabloda (elektronik tablo) tutup "Seviye başına maliyet artışı"nı değiştirince 40+ yükseltmenin hepsi birden güncellendi; testçiler "ilerleme yavaş" dediğinde asıl sorun **pasif beceri ekranının zor bulunmasıydı** — "önce sayılarda mı yoksa arayüzde/öğretide mi sorun var diye kontrol et" ([Padinha, Game Developer, 9 Tem 2020](https://gamedeveloper.com/design/balancing-tips-how-we-managed-math-on-idle-idol)). Bizim için: denge tablosunu **tek kaynak** yap (T05), "yavaş" geri bildirimini UI/FTUE'den de ayrıştır (§5.2).

### 4.2 Mevcut eğri sayılarla (madencilik, anomalisiz, bonussuz, sürekli aktif) **[P, kendi hesabım]**

| Seviye | Toplam XP | Sonraki seviye için XP | En iyi eylem XP/sn | **Seviye atlama aralığı** | Kümülatif saat |
|---:|---:|---:|---:|---:|---:|
| 10 | 728 | 132 | 1,14 | **1,9 dk** | 0,18 |
| 20 | 2.964 | 382 | 1,88 | 3,4 dk | 0,59 |
| 30 | 9.428 | 1.107 | 3,06 | 6,0 dk | 1,54 |
| 45 | 48.124 | 5.441 | 5,53 | 16 dk | 5,05 |
| 50 | 82.143 | 9.251 | 5,53 | 28 dk | 6,76 |
| 60 | 238.336 | 26.745 | 9,78 | 46 dk | 14,6 |
| 70 | 689.889 | 77.319 | 9,78 | 2,2 sa | 27,4 |
| 75 | 1.173.333 | 131.464 | 15,71 | 2,3 sa | 41,2 |
| 80 | 1.995.329 | 223.528 | 15,71 | 4,0 sa | 55,7 |
| 90 | 5.769.353 | 646.218 | 23,33 | **7,7 sa** | 122,4 |
| 98 | 13.489.163 | 1.510.837 | 23,33 | **18 sa** | 214,3 |
| 99 | 15.000.000 | — | — | — | **232,3** |

**Tier başına zaman payı** (toplam 232,3 sa):

| Seviye aralığı | 1–15 | 15–30 | 30–45 | 45–60 | 60–75 | 75–90 | 90–99 |
|---|---:|---:|---:|---:|---:|---:|---:|
| Süre | 0,4 sa | 1,2 sa | 3,5 sa | 9,6 sa | 26,6 sa | 81,2 sa | 109,9 sa |
| Pay | %0,2 | %0,5 | %1,5 | %4,1 | %11,4 | **%35,0** | **%47,3** |

**Ne anlıyoruz?**

1. **Kuyruk ağır (OSRS tipi) — bilinçli, ama sonuçları var.** İlk 60 seviye tüm sürenin yalnızca %6,3'ü (14,6 sa); son 24 seviye %82. GDD de bunu açıkça istiyor ("asıl ustalık sınavı Lv 75→99", §3.1).
2. **Seviye atlama "ödül tıkırtısı" Lv 60'tan sonra seyreliyor:** 2 dk → 6 dk → 28 dk → 46 dk → 2 sa → 7,7 sa → 18 sa. Bu, §5'in temel tasarım girdisi: **Lv 60+ için seviye dışı ödül kanalları** (Hüner düğümü, tier açılışı, koleksiyon, hikâye, sezon hedefi) şart.
3. **Her becerinin ilk 45 seviyesi ucuz bir "hızlı ödül" musluğu:** ≈ 5 sa. 16 beceri × 5 sa ≈ **81 sa** sık seviye atlama. Ama bugün yalnızca madenciliğin 45. seviyeye kadar içeriği var; zanaatlar Lv 18/24/5/1'de bitiyor (B-03/B-04) → "hızlı ödül rezervi" fiilen ≈ 35 sa'in altında. **Sorunun çözümü içerik (T06/T07), formül değil.**
4. **GDD'nin "oyuncu hissi" sütunu hesapla uyuşmuyor:** GDD §3.1 Lv 30 için "2–3 gün" diyor; hesap **1,5 saat sürekli oyun** (Düzenli oyuncuyla ≈ 8 takvim saati) veriyor. Ya erken XP fazla cömert ya da GDD metni eskimiş → T21'de tek doğruya indir.
5. **Miras sonrası yeniden öğütme çok az kısalıyor:** 232 → 207 → 197 → 192 → 190 sa (XP çarpanı 1,12/1,18/1,21/1,22). Yani 2. Miras ≈ 197 saatlik aynı içerik için +10 ★ ve +%6 XP. Bunun bir anlamı olması için **★'ın harcanacak yeri** ve **Miras'ın hikâye/mekanik karşılığı** olmalı (§4.6).

**Üç oyuncu profili için takvim (tek beceri odaklı) [Ö — varsayım: "etkin saat/gün"]:**

| Profil | Etkin saat/gün | Lv 30 | Lv 60 | Lv 75 | Lv 90 | Lv 99 | **Han (2 beceri 99)** |
|---|---:|---:|---:|---:|---:|---:|---:|
| Gündelik (15 dk aktif + günde 1 dönüş, ort. 5 sa × %60) | 3,3 | 0,5 gün | 4,4 gün | 12,5 gün | 37 gün | 70 gün | **141 gün** |
| Düzenli (1 sa aktif + 1 dönüş, 6 sa × %60) | 4,6 | 0,3 gün | 3,2 gün | 9 gün | 27 gün | 50 gün | **101 gün** |
| Hevesli (2 sa aktif + 2 dönüş) | 9,2 | 0,2 gün | 1,6 gün | 4,5 gün | 13 gün | 25 gün | **51 gün** |

*(Offline hızı %60, tavan 6 sa [P: GDD §11]; "Düzenli+": 12 sa tavanla 8,2 sa/gün → Han 57 gün.)* **Orta vade boşluğu (B-06):** Han'a kadar ilk büyük yapısal hedef ≈ 2–5 ay. O güne kadar oyuncuyu **seviye atlama dışı** hedefler (§4.5, §4.9, §5) taşımak zorunda.

### 4.3 İçerik merdiveni: "XP/sn tier tablosu" (içerik bütçesi) **[P → Ö]**

**Madenciliğin 7 kademesi (anomali hariç) şu an projenin tek "temiz" merdiveni** ve yeni içerik için referans olmalı:

| Tier | Seviye | Hedef XP/sn (bonussuz) | Ham satış (Altın/sa)¹ | Alet hızı (GDD) |
|---:|---|---:|---:|---:|
| 1 | 1–14 | 1,14 | 51 | +%5 |
| 2 | 15–29 | 1,88 | 82 | +%10 |
| 3 | 30–44 | 3,06 | 145 | +%15 |
| 4 | 45–59 | 5,53 | 260 | +%20 |
| 5 | 60–74 | 9,78 | 480 | +%25 |
| 6 | 75–89 | 15,71 | 891 | +%30 |
| 7 | 90–99 | 23,33 | 1.725 | +%35 |

¹ `baseValue × 3600 / süre ÷ 100` (satış %100, pazarlıksız).

**Bu merdivene uymayan içerik (gerçek XP/sn ÷ aynı seviye aralığının merdiven değeri):**

| Sınıf | Adet | Oran aralığı | Medyan | En uç örnekler |
|---|---:|---:|---:|---|
| Toplama (orman/aktarlık, 4 eylem) | 4 | 2,2×–9,5× | 5,1× | Sedir Lv 25: 17,9 XP/sn (**9,5×**) · Ay çiçeği Lv 35: 24,4 (**8,0×**) |
| Zanaat tarifleri (16) | 16 | 3,0×–19,8× | 7,6× | Hız iksiri Lv 12: 22,6 (**19,8×**) · Panzehir Lv 24: 33,0 (17,6×) · Tunç zırh Lv 10: 18,8 (16,4×) |
| Madencilik anomalisi (1) | 1 | **4,3×** | — | `act_maden_oltu_kadim` Lv 60: 42,3 XP/sn |

**Kural önerisi (içerik lint'i) [Ö]:**
1. **Toplama:** her tier'ın *en iyi* eylemi merdiven değerinin **±%15**'inde olsun; aynı tier'daki ikincil eylemler %60–90'ı kadar (tercih yaratır, "tek doğru eylem" yaratmaz).
2. **Zanaat:** malzeme tükettiği için toplamadan biraz fazla XP verebilir: **merdivenin 1,2–1,6×**'ı (bugün 3–20×). Aksi hâlde "toplamak yerine hep üret" döngüsü ters dönüyor ve ilk saatler 10×'lik hızla geçiyor.
3. **Özel mekanik ödülü XP'de değil çıktıda olsun** (damar derinliği, körük ısısı, motif…): imza mekanikler hız/nadirlik kazandırır, XP/sn'yi merdivenden kaçırmaz.
4. **Yeni eylem/tarif PR'ı otomatik kontrolden geçsin:** `balance_sim --lint` XP/sn oranını, süreyi ve satış/saat'i merdivenle kıyaslayıp kırmızı/yeşil basar (T05).
5. **İçerik yoğunluğu (asgari):** her beceri için tier başına **≥ 3 eylem/tarif** (toplama) veya **≥ 4 tarif** (üretim). 12 yaşam becerisi × 6 tier (Lv 1–89) × ~3 = **≈ 216 giriş**; ilk dikey dilim için bunun ≈ %28'i (5 beceri × 4 tier × 3 = 60 giriş) gerçekçi hedef (§14, T06/T07).

### 4.4 Altın ekonomisi: musluk, gider, duvar

**Mevcut durum [P]:**

| Musluklar (altın girişi) | Giderler (altın çıkışı) |
|---|---|
| Pazarda satış: `baseValue × bölge × mevsim(0,85–1,25) × (1+pazarlık ≤ %20)` — **vergi/derinlik yok**; bölge çarpanı bugün **hep 1,0** (B-13) | Pazar alışı: `baseValue × bölge × mevsim × 1,18 spread` (Bedesten'de 1,04) |
| Mülk pasif geliri (günde 4/18/45/120 altın) | Mülk satın alma (50/350/1.500/4.000/12.000 altın) |
| Kâhya filosu seferi (`profitPerTripAkce`) | Han içecekleri, seyyar tüccar malları |
| Görev/hikâye/olay ödülleri | Barışçıl çözüm bedeli (`peacefulAkce`), olay seçeneği bedelleri |
| Han masa oyunu ödülleri | — (araç, sigorta, vakıf, bakım, efsun için henüz gider yok) |

**Bulgular (B-10, B-11):**

- **Altın darboğaz değil:** tier 7 madencilik ≈ 1.725 Altın/sa; 12.000 altınlık Sancak Kalesi ≈ 7 saatlik iş. **Gerçek duvar yalnızca ★.** Bu iyi bir şey de olabilir (altın "stres" yaratmaz) — ama o zaman altına ikinci bir rol ver (aşağıda).
- **Mülk "pasif geliri" ekonomik olarak anlamsız:** gerçek saate çevrilince Konak 4,8 · Han 21,6 · Bedesten 54 · Kale **144 Altın/sa** — tier 7 aktif gelirin **%0,3 / %1,3 / %3,1 / %8,3**'ü. "Han'ın geçen kervanlardan gelir elde etmesi" fantezisi (GDD §3.4) sayıya yansımıyor. **Öneri:** mülk gelirini o tier aktif gelirinin **%15–40**'ına çıkar (Han ≈ 250, Bedesten ≈ 450, Kale ≈ 700 Altın/sa civarı; simülasyonla ayarla).
- **Fiyat hacimden bağımsız, bölge farkı da bugün işlemiyor:** sınırsız hacimde sabit fiyat var. Üstüne `nodes.json` her düğüm için `marketCategoryMultipliers` (228 girdi, 1,15–1,55) veriyor ama motor `marketModifiers.abundantTags/scarceTags` anahtarlarını okuyor; hiçbir Dart dosyası `marketCategoryMultipliers`'ı okumuyor → `regionalMultiplierForItem` her zaman 1,0 (**B-13**). Yani GDD'nin "bolluk %70–85 / kıtlık %130–175 → %40–90 kâr" arbitrajı **şu an oyunda yok**; yalnız mevsim çarpanı ve pazarlık işliyor **[P; uygulamayı çalıştırmadım — arayüz başka bir yerden okuyorsa [?]]**.

**Öneri: "altına ikinci bir rol" ver [Ö].** Altın, ★ duvarının *yanında* bir **seçim/yatırım** ekseni olsun:

| Gider (sink) | GDD'de var mı? | Neden iyi | Not |
|---|---|---|---|
| **Vakıf (Ahilik bina yatırımı):** köprü, çeşme, şifahane → bölgeye kalıcı bonus | Evet (§2.3) | Altın → görünür kalıcı etki; hikâyeyle birleşir | Yıllık/mevsimlik "vakıf defteri" ile çok katmanlı |
| **Mülk geliştirme kademeleri** (ambar, ahır, mutfak, sancak direği; her mülkte 3–5 kademe) | Kısmen | ★ duvarından bağımsız altın hedefleri | Kademe başına küçük, hissedilir konfor |
| **Kervan yatırımı** (araç, muhafız, sigorta) | Evet (§6.2) | Risk/ödül seçimi | Sigorta: yük değerinin %5–8'i |
| **Çeyiz/düğün/şenlik** | Evet (§7.5) | Duygusal altın harcaması | Tek seferlik büyük gider |
| **Efsun/tılsım ve ekipman yükseltmeleri** | Evet (§2.2) | Altın + malzeme birlikte | Aşırı "zorunlu" yapma |
| **Piyasa derinliği (fiyat etkisi):** bir ürünü art arda satarsan fiyat %x düşer, gün içinde toparlanır | Hayır | Arbitrajı yük + zaman kadar *bilgiye* de bağlar | `p_eff = p0 × (1 − k·satılan/derinlik)`; k, derinlik şehir/ürün başına JSON |
| **Satış vergisi / lonca aidatı** (%3–8) | Kısmen (Bedesten %0) | Bedesten "vergisiz" avantajı anlam kazanır | Baz oran görünür olmalı |

**Mülk altın bedelini nasıl ayarlarsın? [Ö — formül]:** `altın_bedeli ≈ hedef_gün × günlük_net_gelir`. Net gelir = (aktif ham satış × 0,5 [derinlik+vergi sonrası] × günlük etkin saat). Bir hedef: **Han ≈ ★ duvarını aştıktan sonra 2–3 gün**, **Bedesten ≈ 5–7 gün**, **Kale ≈ 10–14 gün** altın biriktirme. Düzenli oyuncu (4,6 sa/gün) tier 7'de ≈ 4.000 Altın/gün net kazanır → bedeller kabaca **Han ≈ 10.000 · Bedesten ≈ 25.000 · Kale ≈ 50.000** (bugün 1.500/4.000/12.000). *Bu sayılar yön göstericidir; `balance_sim` ekonomi senaryosuyla doğrulanmadan koda girme.*

**Mülk şartlarını (B-10) uygula:** GDD'deki beceri/itibar kapıları (Marangozluk 15/60, Ahilik 35, Kervancılık 70, itibar 50/90) `properties.json`'a `requirements.skills[]` ve `requirements.reputation` olarak eklenmeli; `canBuyProperty` hepsini denetlemeli (T25). Marangozluk içeriği henüz olmadığı için önce T07.

---

### 4.5 Hüner Ağacı (Ahî Nişanı) — beceri ağacı tasarımı

#### 4.5.1 Neden gerekli? (üç iş)

GDD §6.1 "Ahî Nişanı (Hüner Ağacı — Iktah'ın Teachings karşılığı)" diyor; **kodda tek satır yok** (§1.4). Ağaç üç sorunu birden çözer:

1. **Lv 60+ ödül seyrekliği** (§4.2): seviye atlama 46 dk → 18 sa aralığına çıkarken oyuncuya *başka türden* sık ödül ver.
2. **Orta vade hedef boşluğu** (B-06): Han'a kadar 2–5 ay var; ağaç "bugün/bu hafta/bu ay" ölçeğinde hedef üretir.
3. **Oyun-stil kimliği:** aynı 16 beceriyi farklı oynayan insanlar (sık bakan / uzun yok olan / tüccar / zanaatkâr / hikâye oyuncusu) için **seçim** ve geri dönüşümlü uzmanlık.

#### 4.5.2 Rakiplerde "yetenek ağacı" benzerleri

| Oyun | Mekanizma | Bize dersi |
|---|---|---|
| **Idle Iktah — Teachings** | "Explorer's Mark" ile alınan perk listesi, **sıfırlanabilir (bedelli)**; çoğu "% şans" (çift kaynak, malzeme koruma, kritik…) **[P: IDLE-IKTAH-REFERANS §12.2]** | Sade ve birleştirilebilir = iyi. Ama neredeyse hepsi sonunda alınabiliyor → *seçim* zayıf. İsim/etkileri kopyalama (D-01) |
| **Melvor Idle — Mastery & Pool** | Her eylemin kendi ustalığı + beceri başına "havuz"; havuz **%10/25/50/95** doluluk eşiklerinde bonus açar; havuz XP'sini harcamak eşiğin altına düşürüp bonusu kapatabilir **[W: arama özeti — [wiki](https://wiki.melvoridle.com/w/Mastery_pool); sayfayı açamadım, ayrıntı [?]]** | Beceri-içi alt hedefler + "harca ya da koru" gerilimi |
| **IdleOn — yetenekler, yıldız yetenekler, simya baloncukları, Legend talent'lar** | Hesap-geneli bonus katmanları; savaş vs beceri için ön ayar (preset) gereği; legend talent: 100 sınıf seviyesi başına 1 puan **[W: [rehber](https://gameslikefinder.com/article/idleon-legend-talents-guide/), [simya](https://www.digitaltq.com/wiki/idleon/alchemy)]** | Katmanlı sistem = derin "optimizasyon oyunu" ve uzun ömür; ama yeni oyuncuya yük ve FOMO |
| **Genel ağaç tasarımı** | **Sıfırlama (respec)** serbest olunca tekrar oynanabilirlik artar ama yanlış seçim yapanı da kızdırabilir; hiç sıfırlama yoksa oyuncu hatasının bedelini öder **[W, düşük güven: [öğrenci wiki'si](https://github-wiki-see.page/m/uchicago-cs/chiventure/wiki/Skill-Trees-~-Components-of-Exemplary-Skill-Trees)]** | Respec politikasını bilinçli tasarla (aşağıda) |

#### 4.5.3 Tasarım ilkeleri (10 madde)

1. **Tematik iskelet:** Ahilik düsturu *"eline, beline, diline sahip ol"* → üç dal: **EL** (emek: toplama/üretim), **BEL** (yol/dayanıklılık: offline, yolculuk, can), **DİL** (söz: pazarlık, ilişki, hikâye seçenekleri). Aşamalar Ahilik kademeleri: **Çırak → Kalfa → Usta** (+ dal sonunda *anahtar* düğüm). *Şed kuşanma* töreni yeni katman açılışında kutlama sahnesi olabilir. **[Ö; kültürel metin için yerel danışman onayı öner (D-03)]**
2. **"Yüzde dolgusu" değil kural değiştiren düğüm:** Odak, Yedek Eylem, Hızır'ın Gölgesi gibi *davranış* değiştirenler ağacın yarısı kadar olsun.
3. **Karşılıklı dışlayan anahtar düğümler (keystone pair):** her dalın sonunda "ikisinden birini seç" → gerçek kimlik (tablo aşağıda).
4. **Bütçe < toplam maliyet (orta oyunda), = (geç oyunda):** 200. saatte ağacın ≈ yarısı alınmış olsun (aşağıdaki hesap); **respec** ile uzmanlık değişir.
5. **Global kapaklar:** ağaçtan gelen toplam etki üst sınırlı (süre, XP, çift çıktı, malzeme koruma, offline hız) — çünkü GDD'nin Lv 99 hedefi (alet+motif+tılsım+ziyafetle 150–190 sa) bozulmamalı.
6. **Ölü düğüm yok:** Konak yokken "Konak Sohbeti", Han yokken "Han Ağası" **gizli** (koşul sağlanınca görünür); yoksa yeni oyuncu "bu ne işe yarıyor?" diye takılır (Idle Idol dersi: bulunamayan/anlaşılmayan ekran "yavaşlık" sanılır).
7. **Zorunlu düğüm tuzağı yok:** Çırak katmanındaki 9 düğüm benzer değerde; "ilk alınacak tek doğru düğüm" olmasın (sim ile doğrula, §4.10).
8. **Respec politikası:** her **mevsim değişiminde (haftada 1)** ücretsiz tam sıfırlama; ara dönemde puan başına altın (ör. 25 Altın). Teachings de "bedelli sıfırlanabilir" **[P]**. 2 ücretsiz **ön ayar (preset)** yuvası: "Uzun yok olurum" / "Sık bakarım".
9. **Kırmızı çizgi:** Ahî Nişanı **satılmaz**, Altın Mühür ekstra nişan vermez; ağaç para kazanma aracı değil.
10. **Tahmin göstergesi:** düğüm kartında "bu düğümle Lv 99 süren ≈ −x sa, altın/sa ≈ +y" (idle oyuncusu sayıya güvenir; bkz. §8).

#### 4.5.4 Ahî Nişanı kaynakları ve bütçe

| Kaynak | Miktar | Not |
|---|---:|---|
| Becerinin **ilk kez** Lv 15/30/45/60/75/90'a ulaşması | 6 × 16 = **96** | Miras sonrası tekrar eşik **vermez** |
| Becerinin ilk kez Lv 99'a ulaşması | 16 | Miras hakkıyla aynı an |
| Ana hikâye adımı | 16 | Sıfır-spoiler: adım bitince ödül |
| Mevsim bayramı hedefi (4/oyun yılı) | ≈ 1/hafta | Zaman kapılı; DLC ağaç genişlemeleri için pay |
| **Toplam (kalıcı) + bayram** | **128 + ≈ 4/28 gün** | Ağaç toplam maliyeti **126** |

**Hız eğrisi:** Lv 15/30/45 eşikleri çok ucuz (tek beceri için ≈ 0,4 / 1,5 / 5 sa) → **geniş oynayan** (çok beceri) oyuncu ilk haftada ≈ 15–20 nişan alır; **derin oynayan** (tek beceri Lv 60'a) yalnız 4. Yani ilk günler *genişliği*, sonrası *derinliği* ödüllendirir — idle'da doğru yön **[Ö]**. Orta oyunda (≈ 200 sa, 6–8 beceri Lv 60) ≈ 50–64 nişan → ağacın ≈ yarısı.

#### 4.5.5 Düğüm listesi (24 düğüm = 3 dal × 8; 3 anahtar çifti dahil 27 seçenek)

Katman açılışı (dal içi harcanan puana göre): **Kalfa ≥ 6 · Usta ≥ 18 · Anahtar ≥ 30** **[Ö]**.

**EL — Emek** (toplam 47 puan)

| ID | Ad | Etki (rank başına) | Maks | Maliyet/rank | Önkoşul | Katman |
|---|---|---|---:|---:|---|---|
| EL1 | Sabırlı El | Toplama+üretim süresi **−%2** | 5 | 1 | — | Çırak |
| EL2 | Gözü Keskin | Nadir+ (mavi ve üstü) drop şansı **+%5 (göreli)** | 3 | 1 | — | Çırak |
| EL3 | Hamarat | XP **+%1** (ağaçtan toplam ≤ +%5) | 5 | 1 | — | Çırak |
| EL4 | Çift Kazma | Toplamada çift çıktı **+%3** (≤ +%12) | 4 | 2 | EL1 r3 | Kalfa |
| EL5 | Ustanın Eli | Üretimde malzeme koruma **+%3** (≤ +%12) | 4 | 2 | EL3 r3 | Kalfa |
| EL6 | **Odak** | Aynı eylemde her 10 dk **+%1 hız** (≤ +%10); eylem değişince sıfırlanır | 1 | 4 | EL4 veya EL5 | Usta |
| EL7 | **Yedek Eylem** | Malzeme/hedef bitince kayıtlı **yedek eyleme geç** (rank 1: 1, rank 2: 2 yedek) | 2 | 4 | EL5 r2 | Usta |
| EL8 | **Anahtar (biri):** *Ender İş* — Ender/Usta işi şansı ×2, süre +%5 · *Seri Üretim* — süre −%5, Usta işi çıkmaz | | 1 | 6 | EL6 | Anahtar |

**BEL — Yol ve Dayanıklılık** (toplam 40)

| ID | Ad | Etki | Maks | Maliyet | Önkoşul | Katman |
|---|---|---|---:|---:|---|---|
| BEL1 | Uzun Soluk | Offline hız **+%2** (%60 → ≤ %70) | 5 | 1 | — | Çırak |
| BEL2 | Yol Azığı | Yolculukta azık tüketimi **−%8** (≤ −%32) | 4 | 1 | — | Çırak |
| BEL3 | Sağlam Kuşak | Maks Can **+%3** (≤ +%15) | 5 | 1 | — | Çırak |
| BEL4 | Geniş Heybe | Offline tavanı **+1 sa** (≤ +2 sa) | 2 | 3 | BEL1 r3 | Kalfa |
| BEL5 | Yol Bilgisi | Yol Düğümü pasif kazancı (ot/cevher/sohbet) **+%10** | 3 | 2 | BEL2 r2 | Kalfa |
| BEL6 | Vakitli Yolcu | Offline'da bekleyen seçimli yol olayı sınırı **3 → 4 → 5** | 2 | 2 | BEL3 r2 | Kalfa |
| BEL7 | **Hızır'ın Gölgesi** | Hızır Bohçası eşiği **4 sa → 3 sa**; bohçada her zaman 1 sıfır-spoiler Seyahatname ipucu | 1 | 4 | BEL4 | Usta |
| BEL8 | **Anahtar (biri):** *Gezgin Yolu* — offline hız ×1,10, tavan −2 sa · *Konak Yolu* — tavan +4 sa, offline hız ×0,90 | | 1 | 6 | BEL7 | Anahtar |

**DİL — Söz** (toplam 39)

| ID | Ad | Etki | Maks | Maliyet | Önkoşul | Katman |
|---|---|---|---:|---:|---|---|
| DIL1 | Tatlı Dil | Pazarlık 1. deneme şansı **+%3** (≤ +%15; mevcut 0,92 tavanı korunur) | 5 | 1 | — | Çırak |
| DIL2 | Hatır Bilen | Hediyeden gelen ilişki puanı **+%10** (≤ +%40) | 4 | 1 | — | Çırak |
| DIL3 | Kulak Misafiri | Söylenti Panosu'nda **+1 piyasa ipucu** | 3 | 1 | — | Çırak |
| DIL4 | İkinci Söz | Kırılan pazarlığa ziyaret başına **1 ek deneme** | 1 | 3 | DIL1 r3 | Kalfa |
| DIL5 | Sözün Eri | Diyalogta eğilim eşiğini **+1 sayar** (savaşsız yeni cevaplar) | 3 | 2 | DIL2 r2 | Kalfa |
| DIL6 | Konak Sohbeti *(gizli: evlilikten sonra görünür)* | Eşin günlük pasif katkısı **+%15** | 3 | 2 | DIL2 r2 | Kalfa |
| DIL7 | Han Ağası *(gizli: Han sahibiyse)* | Han masa oyunu ödülü **+%25**; haftalık özel tüccarda **+1 ürün** | 2 | 3 | DIL4 | Usta |
| DIL8 | **Anahtar (biri):** *Tellal'ın Dostu* — her gün Dünya Nabzı durumlarından **birini sen seçersin** · *Sır Sandığı* — yan görev tetikleyici eşya şansı ×2 | | 1 | 6 | DIL7 | Anahtar |

**Toplamlar (betikle):** EL 47 + BEL 40 + DİL 39 = **126 puan**; katmana göre Çırak 39 · Kalfa 47 · Usta 22 · Anahtar 18. Kalfa/Usta/Anahtar eşikleri dal içinde ulaşılabilir (EL: 13+16 = 29 → Anahtar için ≥ 30'a Usta düğümleriyle varılır).

**Anahtar çifti doğrulama örneği (BEL8):** taban offline hız S = 0,60, tavan C = 8 sa. *Gezgin Yolu:* hız 0,66, tavan 6 → kazanç `0,66·min(a,6)`; *Konak Yolu:* hız 0,54, tavan 12 → `0,54·min(a,12)`. Eşitlik **a ≈ 7,3 sa** → 7 sa'ten kısa ayrılıklarda Gezgin, geceyi uykuda geçirenlerde Konak daha iyi. İki seçenek *farklı oyuncuya* hitap ediyor = sağlıklı anahtar çifti. Her anahtar çifti için bu tür bir "kırılma noktası" hesabı yapılmalı.

**Kapak tablosu (ağaçtan gelen toplam, üst sınır) [Ö]:**

| Etki | Kapak | Gerekçe |
|---|---:|---|
| Eylem süresi azaltma (EL1 + Seri Üretim) | **−%15** | Hız, Lv 99 süresinin ana düğmesi |
| XP bonusu (EL3) | **+%5** | Miras çarpanıyla (1,12–1,22) çarpışır |
| Odak | **+%10** | Yalnız aynı eylemde kalana |
| Çift çıktı / malzeme koruma | **+%12 / +%12** | Ekonomiyi şişirmesin |
| Offline hız / tavan | **%70 / +2 sa** | *Altın Mühür* (%100, 24 sa) farklılaşması korunsun |

**Etkisi (hesap):** ağaç tamamen EL1+EL3 (+Odak) yönünde kurulursa Lv 99 süresi 232,3 sa → **≈ 199 sa (Odaksız) / ≈ 181 sa (Odak sürekli)** (−%14…−%22). Alet+motif+tılsım+ziyafetle birleşince GDD'nin **150–190 sa** bandının *altına inmemeli*; sim ile kapakları ayarla.

#### 4.5.6 Veri şeması ve motor entegrasyonu

```jsonc
// content/core/huner.json  (T17)
{
  "branches": [
    { "id": "el",  "nameKey": "huner.el.name",
      "tiers": [ {"id":"cirak","minBranchPoints":0}, {"id":"kalfa","minBranchPoints":6},
                 {"id":"usta","minBranchPoints":18}, {"id":"anahtar","minBranchPoints":30} ] }
  ],
  "nodes": [
    { "id": "huner_el_sabirli", "branch": "el", "tier": "cirak",
      "maxRank": 5, "costPerRank": 1, "requires": [], "visibleWhen": null,
      "effects": [ { "stat": "actionDuration", "op": "mulPerRank", "value": 0.98,
                     "scope": { "kinds": ["gather","craft"] } } ],
      "capGroup": "duration", "exclusiveGroup": null }
  ],
  "caps": { "duration": {"min": 0.85}, "xpBonus": {"max": 0.05}, "doubleYield": {"max": 0.12} },
  "respec": { "freeOnSeasonChange": true, "goldPerPoint": 25, "presetSlots": 2 }
}
```

- **Motor:** `HunerState { Map<String,int> ranks; int earned; int spent; }` + `ModifierSet` toplayıcı (rank değişince **bir kez** hesaplanır; `tick` yalnız okur). Böylece her formülde "çarpanları nerede topluyoruz?" sorusu tek yere iner. Kayıt: `saveVersion` ≥ 2 (T04) + göç (migration).
- **Kaynak:** `HunerAward` olayları `LevelUpEvent` ve hikâye adımından üretilir; "ilk kez" bayrağı kayıtta tutulur (Miras ile tekrar kazanılmasın).
- **UI:** KARAKTER sekmesinde "Hüner" alt sekmesi, üç sütun (mobilde dal sekmeleri) — bkz. §8.

**Alternatif/ek (Faz 2): "Usta İşi Defteri"** — Melvor'daki gibi *eylem başına ustalık* (0–99) + beceri başına havuz eşikleri. Aynı eylemi tekrarlamak monoton olmasın diye küçük bonus ve koleksiyon hedefi verir. Ağaçtan sonra, içerik genişlediğinde ekle **[Ö; Melvor kaynağı arama özeti]**.

### 4.6 Miras (prestij) ve ★ ekonomisi

#### 4.6.1 Mevcut tasarım ve **açık karar: ★ harcanır mı, eşik mi?**

**[P]** Beceri Lv 99 → "Miras": o beceri Lv 1'e döner, **+10 ★**, o becerinin XP çarpanı 1,12 → 1,18 → 1,21 (+0,01 sonraki her Miras); diğer her şey kalır. Mülk satın alma **★'ı harcar** (`legacyStars -= ...`), oysa GDD tabloları "Han 20 ★ *(2 beceri 99)*" diyerek **eşik** gibi konuşuyor ve "160 ★ geliyor, kalanı 2. Han/tersane/kale yükseltmesine harcanabilir" diyor. İki okumanın süresi:

| Mülk | **Harcama okuması (kod)**: kümülatif ★ → beceri → saat | Düzenli / Hevesli (gün) | **Eşik okuması (belge)**: beceri → saat | Düzenli / Hevesli (gün) |
|---|---|---:|---|---:|
| Han (20 ★) | 20 ★ → 2 → 465 sa | 101 / 51 | 2 → 465 sa | 101 / 51 |
| Bedesten (+30 ★) | 50 ★ → 5 → 1.162 sa | 253 / 126 | 3 → 697 sa | 152 / 76 |
| Sancak Kalesi (+50 ★) | **100 ★ → 10 → 2.323 sa** | **505 / 253** | 5 → 1.162 sa | 253 / 126 |

*(saat = beceri × 232,3; "Düzenli" 4,6 sa/gün, "Hevesli" 9,2 sa/gün [Ö].)* **Karar bekliyor (§13):** harcama okuması Sancak Kalesi'ni Düzenli oyuncu için **≈ 1,4 yıllık** (Hevesli için ≈ 8 aylık) hedef yapıyor — belgenin "5 beceri 99" dilinin **iki katı**. Hangisi seçilirse GDD, kod ve UI'ı aynı kelimeyle yaz ("★ **harcanır**" / "★ **eşiktir**").

#### 4.6.2 Prestij ders çıkarımları

| Ders | Kaynak | Bizde |
|---|---|---|
| Prestij para birimi *ne kadar ileri gittiysen* büyür (AdCap: `150·√(c/10¹⁵)`, Cookie Clicker: `∛(c/10¹²)`); bu "bir tur daha" iştahını besler | [Pecorella III](https://gamedeveloper.com/design/the-math-of-idle-games-part-iii) **[W]** | ★ **sabit +10** → "daha iyi/uzun tur" teşviki yok. Bu beceri-bazlı *kilometre taşı* modelinde kabul edilebilir; ama 2.+ Miras'ın ek motivasyona ihtiyacı var (§4.6.3) |
| **İlk prestij "olması gerekenden hızlı"** olmalı; sıfırlama "tam yeterince acıtmalı"; 3 prestijden sonra "farkı hissedersin", 10'dan sonra "başka oyun oynarsın" | [Doomscroll 2077 yapım notu](https://dev.to/tanishpaul1106/aura-data-and-prestige-designing-the-economy-of-doomscroll-2077-293f) **[W, blog; ilk prestij 25–35 dk → 15–20 dk olmalıymış]** | Bizde ilk Miras ≥ **50 gün**. Gerçek sıfırlamayı öne çekmek riskli (acıtır) → **"Kalfalık Sınavı"** gibi *sıfırlamasız* erken kutlama kilometre taşları ekle (§4.9) |
| *"Her prestij, oyuncunun maliyet eğrisinde düşmeden önce biraz daha ileri gitmesini sağlar"* — prestij tavanı kaldıran şeydir | [Pecorella I](https://gamedeveloper.com/design/the-math-of-idle-games-part-i) **[W]** | Bizde tavan: 16 beceri × 99; Miras = bunun *tekrarı* (yalnız %11–18 kısalma, §4.2); **yeni içerik (DLC)** tavanı ileri taşıyan asıl şey |

#### 4.6.3 Miras'ı anlamlı yapan 6 öneri **[Ö]**

1. **Çırak devri (pasif akış):** Miras yaptığın beceride bir **Çırak NPC ustalığı devralır** ve o becerinin ham çıktısını **%10–25 hızla pasif** üretir (her Miras'ta +%5). Sıfırlanan beceri kalıcı bir değere dönüşür; Ahilik/Kâhya temasına oturur; "pasif yan akış" ilkesiyle uyumlu (§1). Denge: XP vermez, aktif oyuncunun ≤ %25'i.
2. **Usta Yemini töreni:** kısa sinematik sahne (Seyahatname sayfası, yemin metni, sancakta yıldız) — duygusal doruk anı.
3. **Eser (şaheser):** Miras anında o becerinin en yüksek tier ürününden bir **eser** "ibraz edersin" (Usta Çeliği, Hayat Ağacı Özü…); eser Seyahatname'ye yazılır ve Konak/Han'da **sergilenir** (kozmetik; yüksek tier sink'i).
4. **★ gider kataloğu:** arz 160 ★ (16 beceri), talep 100 ★ (üç mülk) → 60 ★ boşta. Katalog: Sancak parçaları/armalar, Hanedan unvanları, Liman Tersanesi/Kadim Tersane, **2. Han**, mülk kademeleri, **DLC bölgesel mülkleri** (GDD §9: her DLC 1 mülk → DLC'ye ★ bağlar), Çırak Okulu.
5. **Hüner nişanı** (Lv 99 = 1) zaten var; **rozet/başlık** (GDD) korunur.
6. **Geri bildirim:** Miras ekranı "Bu Miras ile: +10 ★, XP ×1,18, Çırak hızı %15, Lv 99'a **~197 sa**" gibi *net sayı* göstersin; sıfırlamanın bedelini gizleme (güven).

### 4.7 Duvarlar (walls): katalog ve politika

| # | Duvar | Nerede/ne zaman | Durum | Çözüm yönü |
|---|---|---|---|---|
| W1 | **Lv 75–99 öğütmesi** | tek beceri: 81 + 110 sa; seviye başına 2–18 sa | Tasarım gereği | Seviye dışı ödül kanalları (§4.5, §5); sonraki ödüle kalan süre göstergesi; çapraz bonus |
| W2 | **★ duvarı (Han)** | gün 50–140 | Boşluk (B-06) | §4.9 sezon hedefleri, Kalfalık kilometre taşları |
| W3 | **İçerik tavanı** | zanaat Lv 18/24/5/1'de bitiyor; gün 1–3 | Kritik (B-03/04) | T06/T07 |
| W4 | **FTUE sürtünmesi** | ilk 10 dk | Bilinmiyor [?] | §5.2 |
| W5 | **Savaş** | 7 düşman, ölümün cezası yok | Sağlıklı ama sığ | Boss/risk-ödül; "tehlikeli mod" seçeneği |
| W6 | **Altın duvarı yok** | tüm oyun | Ekonomi anlamsız (B-11) | §4.4 gider kataloğu |
| W7 | **Mevsim beklemesi** | 1 gerçek hafta | İyi duvar | Bayram ödülü yıl sonu tekrar (28 gün), asla "kaçırılmaz" |
| W8 | **Hikâye şartları** | 16 adım | Zero-spoiler | Şartı göster (seviye/eşya), sonucu gösterme |

**Duvar politikası (7 kural) [Ö]:**

1. **Her duvarın ≥ 2 alternatif yolu** olsun (başka beceri, ticaret, zanaat, hikâye yan görevi).
2. **Duvar görünür** olsun: "Sonraki tier Lv 60 · kalan ≈ 3 sa 20 dk" (kalan XP ÷ mevcut XP/sn).
3. **Duvar parayla kaldırılmaz** (kırmızı çizgi); para *konforu* satar (offline %100, yedek eylem hızı değil).
4. **Uzun zamanlayıcı yok:** Gold & Goblins ekibi uzun bekleme sayaçlarını "hızlandırma satışına dayanan model"in başarısızlık modu olarak anlatıyor ([PocketGamer.biz](https://www.pocketgamer.biz/deconstructing-a-100m-idle-game-what-5-years-of-gold-and-goblins-reveals-about-live-ops-and-retention/)) **[W]**. Bizde en uzun bekleme *mevsim*; ödülü tekrar eder.
5. **Duvarı aşınca kutla:** tier açılışı = ekran + ses + Hüner puanı + "Seyahatname" satırı.
6. **Duvar öncesi yönlendirme:** "Lv 60'a ≈ 2 sa; bu sırada: ay çiçeği topla / Han'da masa oyunu / hikâye adımı X" öneri kartı.
7. **Ölç:** seviye başına *medyan süre* telemetrisi; gerçek süre hedefin **2×**'ini aşarsa alarm (§6.5).

### 4.8 Drop ve "kötü şans koruması": zaman-normalize nadirlik

**Sorun:** GDD nadirlik bantları *eylem başına* olasılık veriyor; eylem süresi 3,5–12 sn arası → "çok nadir" bile saatte bir kez düşebilir. Beklenen süre `E[T] = (1/p) × süre / 3600`:

| GDD bandı (eylem başına) | E[T] — 3,5 sn'lik eylem | E[T] — 12 sn'lik eylem |
|---|---:|---:|
| Ender %5–15 (1/7–1/20) | 0,4–1,2 dk | 1,4–4 dk |
| Nadir %1–3 (1/35–1/100) | 2–6 dk | 7–20 dk |
| **Çok nadir** %0,1–0,4 (1/250–1/1000) | **15 dk – 1 sa** | 50 dk – 3,3 sa |
| **Efsanevi** %0,01–0,05 (1/2.000–1/10.000) | 1,9 – 9,7 sa | 6,7 – 33 sa |

Yani "Çok Nadir (mor) **yoldaş**" bakır madeninde ortalama **≈ 50 dakikada** bir düşer (bugün `item_yoldas_vasak`: p = 0,0012, 3,5 sn → **E[T] ≈ 0,8 sa**), "efsanevi chase" ise 2–33 saat — 232 saatlik bir becerinin ve toplam ≈ 2.300 saatlik ★ yolunun yanında bu bir "kovalama" değil, "birkaç oturumda düşer".

**İki pity formülünün etkisi (kendi Monte Carlo'm, 100 bin/20 bin deneme) [P → hesap]:**

| Senaryo (deneme sayısı) | Saf şans: ort. / p90 / p99 | Mevcut pity: ort. / p90 / p99 |
|---|---|---|
| Toplama `p=0,04`, pity@28 (`item_koz_run`) | 24,9 / 57 / 114 | 19,0 / 36 / 43 |
| Savaş `p=1/833`, pity@1800 (TEKNIK örneği) | 834 / 1.916 / 3.779 | 744 / 1.828 / 1.921 |
| Toplama `p=0,001`, pity@700 | 1.000 / 2.301 / 4.602 (analitik) | 526 / 775 / 821 |

**Öneri — "E[T] ile tanımla" ve tek pity formülü [Ö]:**

1. Her nadir drop'u olasılıkla değil **hedef beklenen süreyle** tanımla; motor `p = süre_sn / (E_saat × 3600)` hesaplasın:

   | Kademe | Hedef E[T] (o eylemde) | Gerekçe |
   |---|---:|---|
   | Ender | 1–5 dk | Sık küçük sevinç |
   | Nadir | 20–60 dk | Oturum içi sürpriz |
   | Çok nadir (yoldaş, rün) | **6–15 sa** | 1–3 günlük hedef; 16 yoldaş × ≈ 10 sa ≈ 160 sa koleksiyon |
   | Efsanevi (chase) | **60–150 sa** | Haftalar; "hikâyesi olan düşüş" |

2. **Tek soft-pity:** `n > 1,5·E` olunca ek olasılık kareli artsın, `n = 3·E`'de garanti. Aynı simülasyonda p99 gecikmesi **≈ 2,5 kat** kısalıyor: yoldaş@3,5 sn p99 3,7 sa → **1,4 sa**; yoldaş@12 sn 12,8 → **5,0 sa**; efsane `p=0,0002`@12 sn p99 **76 sa → 28 sa**; ortalama %17–20 azalıyor (hesap: §15.4).
3. Sayaç anahtarı `(kaynak eylem/düşman, eşya)`; toplama ve savaşta **aynı** formül (A-11 / T23).
4. **Şeffaflık:** eşya detayında "tahmini 6–10 sa" ve "şansın artıyor" (kademeli) göstergesi; kimseyi kumar sezgisiyle oyalama. **Gacha yok** kuralının doğal uzantısı.
5. **Keşif Hatırası** (GDD): ilk mor/altın düşüşte parıltı + fanfar + Seyahatname'ye gün/yer kaydı.

### 4.9 İlk 30 günün hedef çizelgesi (Düzenli oyuncu, 4,6 etkin sa/gün) **[Ö]**

**Kural: üç ufuk her an görünür** — *yakın* (≤ 30 dk), *orta* (≤ 1 gün), *uzun* (≤ 1 hafta). Şu an 3. ufuk Han'a kadar boş.

| Zaman | Oyuncunun yaptığı | Yeni açılan / hedef | Ödül kanalı |
|---|---|---|---|
| **0–10 dk** | Lv 1 → 10 (≈ 11 dk), ilk satış, ilk NPC selamı | "Lv 15'te yeni cevher" (≈ 23 dk) | Seviye atlama (her 2 dk), toast + ses |
| **10–60 dk** | Tier 2 (Lv 15), ilk zanaat, ilk Hüner nişanı | Köy Evi hedefi (50 altın) | Nişan #1, Tier 2 kutlaması |
| **Gün 1** (≈ 4,6 sa) | Lv 30 (1,5 sa), 2.–3. beceri, ilk hikâye adımı, Köy Evi (offline 8 sa), ilk nadir drop | Sekmeler adım adım açılır (§8) | 5–7 nişan, hikâye adımı |
| **Gün 2–3** | 3–4 beceri Lv 30, 1–2'si Lv 45; ilk pazar gezisi | Hüner Kalfa katmanı (dalda 6 puan); Konak hedefi (350 altın + Ahilik 35) | ≈ 12 nişan, ilk "tercih" anı |
| **Gün 4–7** | Bir beceri Lv 60 (14,6 sa ≈ gün 3–4); **ilk mevsim bayramı** | Hıdırellez hedefi; evlilik adayı tanışma | Bayram hedefi → nişan + Şenlik Jetonu |
| **Hafta 2–4** | Bir beceri Lv 75 (41 sa ≈ gün 9); Konak + evlilik; hikâye bölüm 2–3; ilk yoldaş drop (E[T] 6–15 sa) | Hüner Usta/Anahtar (dalda 18/30 puan); 2. ve 3. mevsim | ≈ 30–35 nişan, yoldaş, hikâye kararları |
| **Ay 2–3** | Bir beceri Lv 90→99 (gün 27–50); **ilk Miras** | Usta Yemini töreni, Çırak devri, ★ #1 | +10 ★, Hüner, eser |
| **Gün ≈ 100** | İkinci Lv 99 → **Han (20 ★)** | İlk büyük mülk, sancak, kâhya | Büyük kilometre taşı |

*Bu çizelge, içerik merdiveni (§4.3) düzeltilmeden ve 16 beceri doldurulmadan sağlanamaz.* Tek beceri odaklı oynayan "derin" oyuncu ilk haftada çok daha az nişan alır → bilinçli olarak **genişliği** ödüllendiriyoruz.

### 4.10 Denge aracı (`balance_sim` v2) — belirtim

Bugün araç yalnız madencilik süresini yazıyor (A-12). Hedef: tasarım kararlarını **koşturarak** doğrulamak.

| Senaryo | Girdi | Çıktı | Kabul eşiği (örnek) |
|---|---|---|---|
| **S1 İlerleme** | Profil (aktif dk/gün, dönüş sayısı, offline hız/tavan), beceri sırası, kapaklar | Gün-gün seviye, tier açılış günü, seviye atlama aralığı (p50/p90), nişan sayısı | Madencilik Lv 99 ∈ [225, 285] sa; Lv 30 ≤ 2 sa; 1. nişan ≤ 30 dk |
| **S2 Ekonomi** | Satış/gider modeli, piyasa derinliği | Mülk satın alma günü, medyan altın stoku (enflasyon) | Han altın bedeli ★ duvarını aştıktan sonra 2–3 gün |
| **S3 Drop Monte Carlo** | `E[T]` tablosu, pity | Ort./p90/p99 süre, "kötü şans" yüzdesi | p99 ≤ 3 × E[T] |
| **S4 Hüner** | Puan bütçesi, tüm yapılar | "Baskın yapı" taraması (en iyi yapı ortalamayı > %15 geçmesin), Lv 99 süre kapağı | Hiçbir yapı için süre < 150 sa |
| **S5 Lint** | `actions_gather.json`, `recipes.json` | XP/sn ÷ merdiven, altın/sa ÷ merdiven, katma değer oranı | §4.3 kuralları; CI'da kırmızı = PR geçmez |

CLI taslağı: `dart run bin/balance_sim.dart --scenario=progress --persona=duzenli --days=120 --csv=out.csv`. **Tek kaynak:** profiller, merdiven ve kapaklar `tools/balance_sim/config/*.json` içinde tutulsun (Idle Idol'ın "tek elektronik tablo" dersi). T05.

---

<a id="s5"></a>
## 5. Oyuncuyu bağlama, elde tutma, "keyif" teknikleri ve süre uzatma

> **Çerçeve:** Retention bir "numara" değil, *oyuncunun geri gelmek için kendi sebebi olması*dır. Bu bölüm önce sebepleri katmanlara ayırır (§5.1), sonra ilk 10 dakikayı (§5.2), dönüş anını (§5.3), günlük/haftalık ritmi (§5.4), "keyif" (juice) tekniklerini (§5.5), süre uzatma araçlarını (§5.6) ve etik sınırları (§5.9) verir. Kıyas verileri §3.3'te; sayılar §4'ten gelir.

### 5.1 Zaman ufuklarına göre "geri gelme sebebi" haritası

Her zaman ölçeğinde oyuncunun önünde *görünür bir sonraki şey* olmalı. Şu anki proje için durum:

| Ufuk | Oyuncunun sorusu | Bugün var **[P]** | Eksik / öneri **[Ö]** |
|---|---|---|---|
| **5–30 sn** | "Yaptığım şey işe yarıyor mu?" | XP çubuğu, toast; ses yalnız web | Dokunma/ilerleme geri bildirimi (juice, §5.5); mobil ses (T18) |
| **1–5 dk** | "Bir şey kazandım mı?" | Seviye atlama Lv ≤ 30'a kadar ≤ 6 dk (§4.2) | Seviye atlama kutlaması, ilk-kez ödülleri |
| **10–30 dk (oturum)** | "Karar vereyim" | Pazarlık, yol olayları (%20 seçimli), 3 han masa oyunu, 5 yan görev | FTUE'nin bunları adım adım tanıtması; "oturum kartı" önerisi |
| **1 gün** | "Bugün için sebebim ne?" | Tellal şeridi, Pazar günü (her ≈ 5 sa 50 dk), Dünya Nabzı | **Günlük defter/öneri kartı**; kişisel bildirim (§5.4) |
| **1 hafta (mevsim)** | "Bu hafta ne var?" | Takvim fikri (ama oyun hızına bağlı: A-05) | **Bayram hedef defteri**, Şenlik Jetonu, mevsim fiyatı rehberi |
| **28 gün (yıl)** | "Yıl nasıl geçti?" | Yok | **Yıl Sonu Divanı** (özet + kozmetik ödül) |
| **3–6 ay** | "Büyük hedefim ne?" | Miras → Han (≈ 50–140 gün) | Orta vade boşluğu (B-06): Hüner, Kalfalık kilometre taşları (§4.5, §4.9) |
| **1 yıl+** | "Daha var mı?" | Kale, 4 planlı DLC | DLC takvimi (§7.8), Eser sergisi |

**Geri dönüşün 5 gerçek sebebi (oyuncu dilinde) [Ö]:** (1) *Biriken bir şey var* (offline ödülü, Hızır Bohçası) · (2) *Zamanı sınırlı bir fırsat var* (Pazar, bayram, kış fiyatı) · (3) *Yarım kalmış bir hedef var* ("Lv 60'a 40 dk") · (4) *Birisi/bir şey beni bekliyor* (NPC, eş, kâhya filosu, yol olayı) · (5) *Merak* (sıradaki hikâye adımı, yeni bölge). Bir özellik bu sebeplerden hiçbirine hizmet etmiyorsa dekordur; bir özelliği tasarlarken **hangi sebebe hizmet ettiğini yaz**.

### 5.2 FTUE: ilk 10 dakika ve ilk oturum

**Kanıt çerçevesi [W]:** Idle oyunun kapsamı dar olduğu için "az şey öğret" (AdVenture Capitalist tasarımcılarına atfedilen görüş — *kaynak sayfasını açamadım, arama özetinden* **[?]**); yeni birimleri/özellikleri **teker teker, belirli bir görev bağlamında** tanıt ([Wayline](https://www.wayline.io/blog/ux-game-tutorials-player-retention)); öğretici adımlarını bir **huni** olarak ölç ve düşüş noktalarını bul ([Unity FTUE rehberi](https://unity.com/how-to/10-first-time-user-experience-tips-games)); önce temel mekanik, çok oyunculu/sıralama gibi katmanlar sonra ([PocketGamer.biz FTUE örneği](https://www.pocketgamer.biz/first-impressions-count-creating-the-ultimate-first-time-user-experience)). Idle Idol örneği: testçiler "ilerleme yavaş" dedi; asıl neden **pasif beceri ekranını bulamamak/anlayamamak** çıktı — sayıyı değiştirmeden önce arayüzü/öğretiyi kontrol et ([Padinha](https://gamedeveloper.com/design/balancing-tips-how-we-managed-math-on-idle-idol)).

**Proje durumu [P]:** GDD "başlangıçta 5 beceri + 4 temiz sekme" diyor; uygulama **5 sekmeyi (MEYDAN · ZANAAT · KARAKTER · PAZAR · HARİTA) baştan** açıyor, Sivas'ta 1.480 altınla ve dolu envanterle başlatıyor (A-02) — yani ilk saat bugün **test modunda** ve gerçek FTUE yok.

**Önerilen ilk 10 dakika (hedef senaryo) [Ö]:**

| Süre | Ekranda | Oyuncunun öğrendiği (tek şey) | Ölçüt |
|---|---|---|---|
| 0:00–0:30 | Ad + köken (3 seçenek), kısa sinematik kare | "Bu bir kervan yolu hikâyesi" | Tamamlama ≥ %95 |
| 0:30–1:00 | MEYDAN: **tek büyük "Kazı" kartı** (diğer eylemler gizli) + tek cümle: *"Cevher topla. Kapatsan da çalışmaya devam eder."* | Eylem + offline fikri | İlk eylem ≤ 15 sn |
| **≈ 1:15** | **İlk seviye atlama** (Lv 2; 51 XP ÷ 1,14 XP/sn ≈ 45 sn) — küçük kutlama + ses | "İlerleme var" | İlk seviye ≤ 60 sn |
| 1:30–3:00 | PAZAR sekmesi **ilk kez açılır** ("Cevherini sat"): 10 cevher → altın, sikke sesi, sayı akışı | Satış | İlk satış ≤ 3 dk |
| 3:00–5:00 | NPC Demirci (çift portreli diyalog çubuğu, tek cevap seçimi): "5 bakır külçe"; ZANAAT sekmesi açılır | Üretim zinciri | İlk zanaat ≤ 6 dk |
| 5:00–8:00 | Lv 5–9 (her ≈ 1–2 dk bir seviye atlama), ilk eşya düşüşü | Nadir/koleksiyon fikri (ikon: Seyahatname) | — |
| 8:00–10:00 | HARİTA silüet olarak belirir ("Yol seni bekliyor") | Gelecek vaadi | — |
| **Çıkış anı** | "**Dönüşte seni bekleyen:** ≈ 3 sa 36 dk ilerleme (%60 hız) + Pazar günü seyyar satıcı" kartı; **bildirim iznini burada, değer gösterdikten sonra iste** | Geri dönme sebebi | Bildirim kabulü ↑ |

**FTUE kuralları:**
1. **Dakikada ≤ 1 yeni kavram; ilk 10 dakikada ≤ 6 kavram.** Sekmeleri *kilitli silüet + "neyle açılır" etiketiyle* göster (merak boşluğu).
2. **Test cömertliğini kaldır:** başlangıç kiti küçük ve **öğretici** olsun (1 kazma, 1 ekmek, 20 akçe); 1.480 altın değil.
3. **Aktivasyon olayları ölç:** `first_action`, `first_levelup`, `first_sale`, `first_craft`, `first_npc`, `first_exit`, `first_return` (§5.8). Huni darboğazı varsa sayıyı değil önce *ekranı/öğretiyi* düzelt.
4. **Atlanabilirlik:** deneyimli oyuncu için "Ben biliyorum" kısayolu (idle/RPG veterani çok).
5. **Erişilebilirlik:** metin boyutu, "hareketi azalt/parlamayı azalt" anahtarı baştan (§5.5).
6. **Kültürel açılış (opsiyonel):** Anadolu temalı kısa bir "yol açıklaması" (Sivas — kervan yolu — hana varış) *sinematik karelerle* verilebilir; hikâye sıfır-spoiler kalır.

**Sekme/özellik açılış çizelgesi [Ö]:**

| Özellik | Açılış tetikleyicisi |
|---|---|
| MEYDAN (eylem + çanta) | Baştan |
| PAZAR | İlk 10 cevher dolunca (≈ 1:30) |
| ZANAAT | İlk NPC görevi (≈ 3:00) |
| KARAKTER (beceriler, Hüner) | Lv 5 / ilk nişan |
| HARİTA & Yol | Köy Evi veya hikâye adımı 1 (≈ 20–60 dk) |
| Han masa oyunları | İlk han ziyareti |
| Mülk/Ahilik/Kâhya | Konak (gün 3–7) |
| Evlilik/yuva | Konak + Gönül Bağı |
| Miras ekranı | Herhangi bir beceri Lv 90 (yaklaşırken ipucu) |

### 5.3 Dönüş anı: "Hoş geldin" ekranı ve Hızır Bohçası

**Neden kritik:** Idle oyunun **en güçlü kancası** "kapattım, geldiğimde bir şey birikmiş" hissidir. GDD offline'ı %60 hız / 6→12 sa tavan (Mühür'le %100/24 sa) tanımlıyor ve ≥ 4 saatte **Hızır Bohçası** vaat ediyor; ama bugün bohça = 1 adet `item_oltu_tasi` (B-08) ve dönüş ekranı sadece liste.

**Hoş geldin ekranı bileşenleri [Ö]:**
1. **Süre ve verim:** "5 sa 12 dk yoktun · %60 hız → 3 sa 7 dk'lık ilerleme" (matematiği saklama; tavan aşıldıysa "tavan: 6 sa" notu).
2. **Kazanımlar özeti:** XP, seviye atlamaları, eşyalar, altın — *tek ekran, kaydırmasız*.
3. **Vurgu satırı:** en nadir düşüş / ilk-kez / hikâye adımı hazır / **"Yol Günlüğü'nde 2 seçim bekliyor"** (GDD §4.3, en çok 3).
4. **Hızır Bohçası** animasyonu (≥ 4 sa).
5. **Tek dokunuşla devam:** "Aynı eylem" · "Önerilen" · "Başka".
6. **İsteğe bağlı güçlendirme:** "Reklam izle → bu dönüşü %100 hıza çıkar (×1,67; A/B'de ×2)" (yalnız bir kere, görünür ve kapatılabilir; §6.3). **Pop-up zinciri yok.**

**Hızır Bohçası içeriği (T24) — ağırlıklı havuz [Ö]:**

| Süre kademesi | Bohça | Ana kalem (havuzdan 1) | Yan kalem |
|---|---|---|---|
| 4–8 sa | Küçük | Aktif tier'ın nadir malzeme paketi · sıfır-spoiler Seyahatname ipucu · yemek/iksir | 1 küçük |
| 8–12 sa | Orta | + **yoldaş yemi** (nadir sayaç ilerler = pity +1 sa E[T]) · tarif parçası | 1–2 |
| 12+ / Mühür 24 sa | Büyük | + **Şans Rüzgârı** (30 dk nadir şansı +%25) · Şenlik Jetonu | 2 |

**Kurallar:** kötü bohça yok (alt değer sabit); son 3 bohçadaki ana kalem tekrar etmez; ipucu **asla ileriki hikâyeyi** açık etmez (sıfır-spoiler). **Kültürel not (D-03):** *Hızır* dinî/halk inanç figürü; sahibi isterse "Yol Bohçası" gibi nötr bir ada çevrilebilir.

### 5.4 Günlük/haftalık ritim ve **etik** seri tasarımı

**Takvim (1 mevsim = 1 gerçek hafta) projenin en ucuz canlı-oyun kozu** (§1.5): her hafta içerik yazmadan yeni sebep. Önerilen sistem:

**Bayram Hedef Defteri (haftalık, 3 hedef, ceza yok) [Ö]:** Her mevsimde 3 hedef (1 kolay · 1 orta · 1 uzun), tamamlayınca **1 Ahî Nişanı + Şenlik Jetonu + kozmetik parça**. Kaçırılan hedef *sessizce biter*; bir sonraki yıl (28 gün) aynı bayram döner.

| Bayram (GDD §7.1) | Kolay | Orta | Uzun |
|---|---|---|---|
| **Hıdırellez** (Bahar: şifalı ot bolluğu, yolculuk +%10) | Bir NPC'ye hediye ver | Aktarlıkta 200 ot topla | Dilek Ağacı: 3 farklı yerleşimde dilek tut |
| **Yayla Göçü & Er Meydanı** (Yaz: deri/yün bolluğu, masa oyunu şenliği) | Han'da 1 masa oyunu kazan | 100 deri/yün sat | Toroslar'a yolculuk + yaylada konak |
| **Bağ Bozumu** (Güz: aşçılık/aktarlık +%20) | 3 yemek pişir | Büyük Hasat: 500 ürün | Kış stoku: odun/kömür/yünü ucuza al (spekülasyon) |
| **Zemheri** (Kış: sır geceleri, demircilik/dokumacılık +%15 XP) | Bir hikâye gecesi sohbeti | Demircilik/dokumacılıkta +3 seviye | Bir yan görev zincirini bitir |

**Günlük sebep (hafif) [Ö]:** *Günün Önerisi* kartı (Tellal'dan + eylem önerisi + bir mini hedef). **Dünya Nabzı** GDD'de *oyun günü* başına 1–2 durum diyor (50 dk'da bir ≈ 30–60/gerçek gün) — bu gürültü olur; arayüzde **günde 3 öne çıkan** göster, kalanı panoda tut.

**Etik "seri" kuralları (kanıt [W]):**
- Akademik taramalar (1.496 oyunun kullanıcı verisi) karanlık kalıpların hem sorunlu hem masum görünen oyunlarda bulunduğunu söylüyor ([Niknejad ve ark., 2024, arXiv — arama özeti](https://arxiv.org/abs/2412.05039)); 30 günlük bir (yayımlanmamış) yüksek lisans karşılaştırması günlük ödül/randevulu oyun gibi kalıplarda kısa vadeli retention'ın arttığını ama **kontrol kaybı ve manipüle edilme hissi** raporlandığını gösteriyor ([Viyana tezi, ön bulgu](https://utheses-gateway.univie.ac.at/api/document/get/file/73970)).
- Popüler yorumlara göre **tek, basit bir günlük bonus** "kahve kartı" gibidir; **kademeli artan ve kaçırınca sıfırlanan seri** ile **ücretli "seri kurtarıcı"** kayıp korkusuna dayanır ([örnek yorum](https://nerdbot.com/2026/08/18/the-psychology-behind-daily-rewards-in-video-games/), **düşük güven**).

**Bizim kurallarımız [Ö]:** (1) Kaçırılan günün cezası **yok**; (2) ödül *kademeli artmaz*, sabit ve küçüktür; (3) **seri kurtarıcı satılmaz**; (4) hedefler "haftada 4/7 gün" gibi *esnek penceredir*; (5) tek seferlik kaçırılabilir (FOMO) etkinlik yok — her şey bir sonraki yıl döner; (6) bildirim: günde ≤ 1, **içerik taşıyan** ("Hıdırellez başladı", "Kâhya filon vardı"), 22:00–09:00 arası yok, kullanıcı **kategori bazında** kapatabilsin. (Android 13+ bildirim çalışma zamanı izni gerektirir **[?]** — mağaza belgesinden doğrula.)

### 5.5 "Keyif" (juice) teknikleri — pikselde, idle'da

**Kaynak çerçevesi [W]:** Juice, çekirdek mekanik olmayan ama oyunu "canlı ve tepkili" hissettiren küçük efektlerdir ([itch.io yazısı](https://itch.io/blog/1059831/making-a-game-feel-juicy-with-simple-effects)); ekran sarsıntısı ağır darbeyi vurgular, hasarın *karesiyle* ölçeklenen "travma" değeri hafif vuruşu yok sayıp büyüklerde güçlü hissettirir; **hit-stop 60–120 ms** (daha uzunu "takılma" hissi verir) ([Godot rehberi](https://dev.to/saltmire/godot-4-screen-shake-and-hit-stop-in-one-script-11eh)); squash & stretch hareketin gücünü artırır ([GameMaker belgesi](https://developer.amazon.com/docs/gamemaker/juicing-your-movements.html)). **Kural: etkiyi olayın önemiyle orantıla; sarsıntı/parlama azaltma seçeneği sun [Ö].** ("Juice it or lose it" konuşmasının içeriğini doğrulayamadım **[?]**.)

**Olay → geri bildirim tablosu (Idle Anatolia için) [Ö]:**

| Olay | Görsel | Ses (§11) | Süre / not |
|---|---|---|---|
| Eylem tamamlandı (her 3,5–12 sn) | İkon küçük "zıplar" (squash, 2 kare), +1 sayı yukarı süzülür (24 px, 600 ms) | Hafif tık (pitch ±%5 rastgele) | Her olayda; **ses sürekli olmasın** (idle'da yorucu) |
| XP çubuğu dolar | Doluluk kaydırması + parıltı şeridi | — | Çubuk yumuşak dolsun (ease-out) |
| **Seviye atlama** | Banner (1,2 sn), karakter/ikon parlaması, sayı yuvarlanır | Kısa 4 nota | Lv ≤ 30: sade; Lv 60+: **daha büyük kutlama** (seyrek olduğu için) |
| Satış | Sikke "damlası", altın sayacı yuvarlanır | Sikke şıngırtısı (miktara göre 1–3 katman) | Toplu satışta tek büyük animasyon |
| **Tier açılışı** | Tam ekran kart, şed kuşanma teması, Hüner nişanı | Yükselen fanfar | Skipable |
| Nadir (mavi) drop | Çerçeve parıltısı | 2 nota | — |
| **Çok nadir/Efsanevi (mor/altın)** | Piksel parıltı + ekran kenar ışığı, **Keşif Hatırası** kartı | Fanfar | Seyahatname'ye gün/yer yazılır (GDD) |
| Zanaat bitti (Usta işi) | Kıvılcım + "Usta İşi!" etiketi | Çekiç vuruşu | Körük mekaniğiyle bağlı |
| İlişki barı artışı | Kalp dolar, NPC portre göz kırpma/gülümseme (mevcut `_blink` altyapısı) | Hafif çan | — |
| Savaş vuruşu | **Hit-stop 60–120 ms**, hedef 2 kare titreme, hasar sayısı yukarı | Vuruş + hasar tonu | Kritik: 2× büyük sayı + kısa sarsıntı |
| Sekme geçişi | Yatay kayma 180–220 ms (§8) | Sessiz/çok hafif | — |
| Mevsim/bayram geçişi | Meydan paleti değişir (§9), yaprak/kar parçacıkları | Müzik geçişi | — |

**Piksel sanat için özel kurallar [Ö]:**
- **Sarsıntı ve kaymalar tam piksel adımlarında** olsun (kesirli kayma = bulanıklık/titreme, bkz. C-07).
- Parçacıklar sprite tabanlı (2×2/3×3 px kareler, paletten renk); `drawCircle`/gradyan yok (C-06).
- Sayı yazıları PixelifySans ile, kontur 1 px koyu (okunabilirlik).
- Bütçe: aynı anda ≤ 30 parçacık; arka plan animasyonu ≤ 10 fps (pil).
- **Ekran kapalıyken** hiçbir animasyon çalışmaz; "dönüş" ekranı birikimi gösterir (animasyon yerine özet).

### 5.6 Oynama süresini uzatma: meşru araçlar (derinlik) ve kaçınılacaklar (sürtünme)

**Oturum tipleri (hedef) [Ö]** — GameAnalytics idle oyunlarda ortalama oturumu ≈ 8 dk, "stickiness"i ≈ %18 olarak veriyor ([blog, tarihsiz/kaynaksız sayılar → yön göstericidir](https://www.gameanalytics.com/blog/how-to-keep-players-engaged-and-coming-back-to-your-idle-game)); mobilde üst %25 oyuncu günde 5,3–5,7 oturum, ≈ 5,2 dk (§3.3). Bu yüzden üç oturum tipi tasarla:

| Tip | Süre | İçerik | Örnek |
|---|---|---|---|
| **Mikro** | 30–90 sn | Dönüş ekranı → eylemi seç → kapat | Sabah/akşam bakışı |
| **Standart** | 5–10 dk | Sat, zanaat, yan görev, Yol Günlüğü seçimleri | Öğle arası |
| **Derin** | 20–30 dk | Han masa oyunu, hikâye diyalogları, ticaret planı, NPC | Akşam (GDD "20–30 dk akıcı oynanır") |

**Meşru süre uzatıcılar (derinlik katanlar):**

| Araç | Neden işe yarar | Proje bağlantısı |
|---|---|---|
| **Koleksiyon** (Seyahatname: 16 yoldaş, nadir eşyalar, NPC hikâyeleri, keşifler, tarifler) | "Eksik olanı tamamlama" dürtüsü; sınırsız genişler | GDD Seyahatname; Iktah'ta "Museum" ekranı **[P]** |
| **Başarımlar** (30 başlangıç: ilk satış, ilk Usta işi, 10 NPC, 3 mevsim…) | Alt hedef + keşfedilebilirlik | Ödül: kozmetik + Nişan |
| **Usta İşi Defteri** (eylem ustalığı) | Tek eylemde bile alt hedef | §4.5.6 Faz 2 |
| **Mevsimsel piyasa spekülasyonu** | Aktif, öğrenilebilir ustalık; haftalık yeniden öğrenme | GDD §6.2 (arbitraj şu an çalışmıyor: B-13) |
| **Han masa oyunları** | Kısa, beceri tabanlı oturum | Mangala/Türk Daması/Satranç **[P]** |
| **İlişki hikâyeleri** (Stardew modeli: kalp kapısı + bozulma + hediye zevkleri) | Duygusal bağ = en güçlü retention'lardan biri **[Ö]** | §7.4 |
| **Kalıcı kararlar ve 3 son** | Tekrar oynama | §7 |
| **Aylık gerçek-takvim etkinlik paketi** | Haftalık/aylık yeni sebep | GDD §7.1; `ContentRegistry` birleştirme (T09) |
| **Yeni DLC bölgeleri** | Tavanı ileri taşır | §7.8 |

**Kaçınılacak "süre uzatıcılar" (sürtünme/kötü kalıplar):**

| Kalıp | Neden değil |
|---|---|
| Uzun bekleme + hızlandırma satışı | G&G dersi: uzun zamanlayıcılar başarısızlık modu **[W]**; kırmızı çizgi |
| Seri kaybı, seri kurtarıcı | §5.4 |
| Kaçırılabilir tek seferlik etkinlik | FOMO; itibar maliyeti (IdleOn eleştirisi **[W]**) |
| Enerji/can sayacı | Kırmızı çizgi |
| Yapay duvar (aynı içeriği yavaşlatmak) | §4.7 politika 3 |
| Zorunlu reklam, ödül gizleme | §6 |
| "Şimdi yoksa kaybedersin" geri sayımı | Karanlık kalıp **[W]** |

### 5.7 Motivasyon haritası: kim neden oynar? **[Ö]**

| Motivasyon | Tipik oyuncu | Karşılayan sistemler | İzlenecek ölçüt |
|---|---|---|---|
| **Büyüme/ustalık** | Skill-idle (OSRS/Melvor) oyuncusu | XP eğrisi, Hüner, Miras, Usta İşi | Seviye/gün, Lv 60+ kalan oran |
| **Koleksiyon** | Tamamlamacı | Seyahatname, yoldaş, tarif, eser | Koleksiyon yüzdesi |
| **Keşif/merak** | Hikâye ve harita severler | Yol olayları, sır eşyalar, DLC | Hikâye adımı bitirme, harita % |
| **Ekonomi/optimizasyon** | Tablo seven | Arbitraj, kontrat, sigorta, Hüner yapıları | Ticaret kâr/gün, kaç kontrat |
| **İlişki/duygu** | Stardew tipi | NPC bar, evlilik, eş katkısı | NPC başına bar, düğün oranı |
| **Rahatlık/ambiyans** | Cozy/masaüstü eşlikçi | Meydan panoraması, mevsim değişimi, müzik | Oturum süresi, arka planda açık kalma |

### 5.8 Ölçüm planı: neyi, nasıl izlemeli?

**Çekirdek olaylar (T11):** `app_open`, `first_action`, `first_levelup`, `first_sale`, `first_craft`, `first_npc`, `tutorial_complete`, `session_start/end`, `offline_return` (süre, hız, kazanım), `hizir_bohcasi_opened`, `ad_offered/ad_watched` (§6), `tab_open`, `tier_unlocked`, `huner_spent`, `miras_done`, `story_step`, `decision_made`, `purchase_*`. Kimlik: anonim, **kişisel veri yok**; KVKK/GDPR rızası (D-06).

**Hedef ve alarm eşikleri (GameAnalytics yüzdeliklerinden türetildi [W→Ö], §3.3):**

| Ölçüt | Alarm (< medyan) | Hedef (üst %25) | Stretch (üst %10) |
|---|---:|---:|---:|
| D1 | < %22 | **> %30** | ≈ %40 |
| D7 | < %4 | **%6–7** | %11–12 |
| D30 | < %0,7 | **≈ %1,6–1,8** | — |
| Ort. oturum | — | ≈ 5,2 dk | ≈ 8 dk |
| Günlük oturum | — | 5,3–5,7 | ≈ 9,6 |

**Analiz rutini:** (1) FTUE hunisi (her adımda düşüş %); (2) seviye/tier başına **medyan süre** (duvar alarmı, §4.7); (3) **kohortlara göre** D1/D7/D30; (4) "geri dönüş sebebi" etiketi (bildirim/bayram/Pazar) → hangi sebep dönüştürüyor; (5) *oyuncu yorumları ile sayı birlikte okunur* (Idle Idol dersi).

### 5.9 Kırmızı çizgiler (özet) ve bildirim politikası

1. **Gacha yok · enerji yok · XP/altın satışı yok · ★ satılmaz** (GDD §10).
2. **Seri kaybı, seri kurtarıcı, sahte aciliyet sayacı yok.**
3. **Kaçırılabilir tek seferlik içerik yok.**
4. **Zorunlu reklam yok;** reklam yalnız oyuncunun *seçtiği* bir çoğaltıcı (§6).
5. **Çocuk kitlesi:** hedef yaş sınıfı belirlenmeden reklam/analitik açılmaz (IARC, çocuk politikaları) **[?]**.
6. **Bildirim:** günde ≤ 1, içerikli, kategori bazlı kapatma, gece yok.
7. **Güven:** Miras gibi geri dönüşsüz eylemlerde net sayı göster (§4.6.3-6).

---

<a id="s6"></a>
## 6. Para kazanma ve satın alıma yönlendirme

> **Önce dürüst uyarı:** Bu bölümdeki gelir sayıları **varsayım**dır; hiçbiri Idle Anatolia'nın verisi değildir (proje henüz ölçülmedi, SDK yok: A-04). Web kaynakları çoğunlukla reklam-ağı/üretici bloglarıdır ve çıkar sahibidir; "yön gösterici" say. Sistemleri **A/B testi ve kapı eşikleriyle** devreye al (§6.7).

### 6.1 Mevcut plan (GDD §10) ve değerlendirme

| Parça | GDD'de **[P]** | Güçlü | Zayıf / risk |
|---|---|---|---|
| Ücretsiz çekirdek | 7 bölge, 16 beceri, ★, mülk, evlilik, 3 perdeli hikâye | Güven, geniş erişim | Ücretsiz içeriğin kapsamı çok geniş → üretim maliyeti yüksek |
| Ödüllü reklam (zorunlu reklam/banner **yok**) | Offline %60 → %100, seyyar tüccar yenileme (günde ≤ 2), şans rüzgârı (günde ≤ 2) | Oyuncunun seçimi; itibar dostu | Gelir tavanı düşük; ağ eCPM'i Türkiye'de düşük olabilir **[?]** |
| **Altın Mühür (Hâmi Statüsü)** — tek kalıcı yükseltme | Reklamsız, offline %100 + **24 sa** tavan, arka plan %100, günlük Hikmet Şerbeti, kapak/ikon | Tek net teklif; "bir kere öde" | İçeriği tamamen *konfor*; "offline %100" fiilen +%67 ilerleme → P2W algısı riski (aşağıda) |
| Ücretli bölge DLC'leri | `dlc_<id>/` veri paketleri, 4 planlı | Melvor modeli kanıtlı **[W]** | Birleştirme altyapısı yok (A-08/T09) |
| **Kırmızı çizgiler** | Gacha yok · enerji yok · XP/altın satışı yok · ★ satılmaz | Marka gücü | Gelir kanallarını daraltır (bilinçli seçim) |

**Tespit:** Model etik ve sağlıklı; ama **tek gelir kaynağı gerçekte "DLC + Mühür"**, reklam yardımcı. Bu, *içerik üretim hızı = gelir* demek. Gelir büyümesi için içerik hattı (§7.8, §10.8) ve Steam/Web yüzeyi (§3.5) gerekli.

### 6.2 Önerilen katmanlı model (aynı kırmızı çizgilerle)

| Katman | Ne satar? | Kimin için? | Güç mü, konfor mu? | Ölçüt |
|---|---|---|---|---|
| **0 — Ücretsiz çekirdek** | Bütün temel oyun | Herkes | — | D1/D7/D30 |
| **1 — Ödüllü reklam (opt-in)** | Çoğaltıcılar (§6.3) | Para harcamayan çoğunluk | Konfor | Opt-in %, ARPDAU |
| **2 — Altın Mühür** | Reklamsız + offline konforu + kozmetik kapak | Oyunu sevenler (D14+) | **Konfor** (+ güç sınırı: kapaklar §4.5.5) | Dönüşüm %, iade % |
| **3 — Bölge DLC'leri + Koleksiyon paketi** | Yeni hikâye/bölge/NPC/eşya | Hikâye severler, bitirenler | **İçerik** (güç kırmaz; GDD §9) | DLC dönüşümü, tamamlama |
| **4 — Kozmetik (isteğe bağlı, sonra)** | Sancak motifleri, UI çerçeve teması, yoldaş kıyafeti, Meydan bayram süsleri | Kimlik/ifade | **Sıfır güç** | Kozmetik ARPPU |
| **5 — Premium sürüm (Steam/PC)** | Mühür dahil tek ücret + DLC'ler | PC/idle kitlesi | İçerik | Wishlist→satış |

**Kozmetik katalog fikirleri (Katman 4) [Ö]:** sancak motifi setleri (Çift Başlı Kartal, Şahmaran, Hayat Ağacı…), UI çerçeve teması (Bal-Ahşap/İznik Çini/Gece Laciverti), yoldaş **kıyafetleri/süsleri**, portre çerçeveleri, Seyahatname kapakları, Meydan **bayram dekorları**, Konak/Han iç mekân kaplamaları, ses/müzik temaları, "Eser" sergi vitrini. *Tüm kozmetikler Ahî Nişanı/Miras ile **de** kazanılabilir olsun (en az bir ücretsiz yol)* — saygı + itibar.

**Mühür'ün P2W algısı (risk analizi) [Ö]:** *offline %100 + 24 sa* fiilen **+%67 offline ilerleme** (0,60 → 1,00) ve uzun gece tavanı. Bu **hız avantajı**dır; kırmızı çizgide "XP/altın satışı yok" ile *teknik olarak* çelişmez ama oyuncu "süre satıyorsunuz" diyebilir. Üç emniyet: (1) **Ücretsiz yol da var:** Hüner BEL dalı ve ödüllü reklam, ücretsiz oyuncuyu %70 / +2 sa'e kadar taşır (§4.5.5); fark %70 → %100'e iner. (2) **Rekabet/sıralama yok** → kimsenin hızı kimseyi etkilemez (tek oyunculu). (3) **Mühür'ü "konfor + destek" olarak çerçevele:** reklamsız, ek kozmetik, Hâmi Defteri'nde ad, çift tavan — "daha hızlı" değil "daha rahat". Geri bildirim izle (yorum/iade).

**Fiyat çapaları [W]:** Melvor Idle ücretli genişlemesi mobilde **$4,99**, Steam'de 4 ürünlük paket **$24,96** ([Game Developer](https://www.gamedeveloper.com/press-release/melvor-idle-throne-of-the-herald-dlc-launches-today), [SteamDB paket](https://steamdb.info/bundle/30301)); Steam idle oyunları çoğunlukla **$3–15** ([AppMagic](https://appmagic.rocks/research/idle-steam-games-2026)); Idle Clans'ta *karakter başına* Premium (Fransa'da 9,99 €) ([App Store](https://apps.apple.com/us/app/idle-clans/id6449681174)) eleştiri konusu. **Öneri [Ö]:** Mühür **≈ $4,99–6,99 eşdeğeri** (yerel fiyat basamağı; Türkiye için bölgesel fiyat testi), DLC **≈ $3,99–4,99**, *Koleksiyon* (4 DLC + Mühür) **−%20–25**; **hesap bazlı** (karakter bazlı değil). *Fiyat, A/B testiyle belirlenmeli.*

### 6.3 Ödüllü reklam tasarımı

**Kanıt [W]:** "Offline kazancı ×2/×3 için reklam" idle'da yaygın yerleşim ve "ilk açılışta dönüş anı"na oturuyor ([ironSource/is.com rehberi](https://is.com/?p=58444)) — fakat bu *satıcı iddiasıdır*; CrazyGames kendi derin incelemesinde bu fikri "kanıtlanmamış, sol-alan" diye etiketliyor ([CrazyGames](https://docs.crazygames.com/resources/rewarded-ads-deep-dive/)) → **hipotez olarak A/B test et**. Unity'nin belgesi: ekonomiyi titizlikle kurduysan **offline çarpanını beklenen kazançla karşılaştır** — aşırı cömert çarpan geri dönüş sebebini ezer ([Unity](https://docs.unity3d.com/Packages/com.unity.ads@3.6/manual/MonetizationResourcesBestPracticesAds.html)). CrazyGames: oyun ortası interstitial yerine ödüllü reklam + menü banner'ı önerir ([CrazyGames, idle monetizasyonu](https://docs.crazygames.com/resources/monetizing-midcore-idle/)) — bizde banner de **yok** (GDD).

| Yerleşim | Tetik | Ödül | Sınır |
|---|---|---|---|
| **Dönüş çoğaltıcısı** | Hoş geldin ekranı (≥ 1 sa offline) | GDD'deki **%60 → %100** (×1,67); **×2 varyantı A/B'de** (tavan Hüner/Mühür ile aynı kalır) | Dönüş başına 1 |
| **Seyyar tüccarı yenile** | Pazar sekmesi | Yeni 3 ürün | **Günde ≤ 2** (GDD) |
| **Şans Rüzgârı** | Yolculukta / eylemde | 30 dk nadir şansı +%25 | **Günde ≤ 2** (GDD) |
| **Bayram hedefi ×2** (opsiyonel) | Hedef tamamlandığında | Şenlik Jetonu ×2 | Haftada 1 |
| *Seviye atlama ×2* (arama özetinde yaygın) | — | **Önerilmez:** seyrek ve önemli an → reklamla kirletme | — |

**Kurallar [Ö]:** (1) Reklam **hiçbir zaman** ana akışı bloklamaz; (2) ödül *çoğaltıcıdır*, **duvar kaldırıcı değildir** (§4.7); (3) reklam butonu net: "~30 sn · ödül: +3 sa 7 dk ilerleme"; (4) günlük toplam ≤ 6; (5) reklam yarıda kesilirse ödül **verilir** (SDK onayına göre), oyun kilitlenmez; (6) çocuk yaşı hedeflenmez (§5.9); (7) reklam sesi oyuncunun ses ayarına uyar; (8) **Mühür sahibi reklamı hiç görmez** (offline zaten %100).

**Teknik [?]:** Flutter'da resmî AdMob eklentisi (`google_mobile_ads`) ve uygulama içi satın alma için resmî `in_app_purchase` kullanılır; ikisinin **güncel sürüm/uyumluluğunu pub.dev'den doğrula**. Reklam/IAP'yi `EntitlementService` ve `AdService` arayüzlerinin arkasına sakla (testte sahte uygulama; T11). Web sürümünde reklam SDK'sı (CrazyGames/Poki vb.) *ayrı* bir uygulama sınıfıdır (portal koşulları için ilgili belgeye bak).

### 6.4 Satın alıma yönlendirme (nudging): etik dönüşüm tasarımı

**İlke:** Oyuncunun *değer gördüğü anda*, *açık ve geri alınabilir* bir teklif sun; baskı, aciliyet ve gizleme kullanma. Dönüşüm öncesi, **ücretsiz deneyimin tam ve cömert olduğunu** oyuncu hissetmeli (itibar = uzun vadeli gelir).

**Değer anları (teklifin doğal yeri) [Ö]:**

| An | Neden doğal | Teklif | Sıklık |
|---|---|---|---|
| **Tavana çarptı:** dönüşte "6 sa'te kesildi (tavan)" | Somut kayıp **zaten yaşandı**, uydurma değil | "Mühür ile 24 sa" bilgi satırı (pop-up değil) | Dönüşte, günde ≤ 1 |
| **D3+ ve ilk Lv 60** | Değer kanıtlandı | Tek seferlik *Hâmi daveti* (açıklayıcı, kapat/ertele) | Ömürde ≤ 3 görüntü |
| **Reklamı 3. kez izledi (aynı gün)** | Sürtünme hissi | "Reklamsız: Mühür" notu | Günde ≤ 1 |
| **Haritada DLC bölgesi silüeti** | Merak (keşif motivasyonu) | **Ücretsiz önizleme** + "Karadeniz'in Gölgesi" mağaza kartı | Kullanıcı dokunursa |
| **Hikâye ana bölümü bitti** | Duygusal doruk | DLC "devam hikâyesi" teaser'ı | Bölüm sonunda 1 |
| **Bayram/dönem** | Kozmetik uygunluk | Bayram dekoru (kozmetik) | Bayram başında 1 |

**"Dene–sonra–al" (DLC için) [Ö]:** Her DLC'nin ilk yerleşimi ve ilk 1–2 görevi ücretsiz denenebilsin; kilit *kervanın ikinci durağında* kalksın. Böylece satın alma kararı **hikâyeye kapılmış** oyuncudan gelir, reklam gösterisinden değil. Taban oyunda DLC'nin "davetiyesi" olan **ücretsiz bir ipucu görevi** (ör. Samsun'da Karadeniz gezgini) organik mağaza girişidir.

**Yapmayacaklarımız (karanlık kalıplar) [W→Ö]:** geri sayım/sahte kıtlık · "Hayır, ilerlemek istemiyorum" gibi utandıran ret düğmeleri · önceden işaretli ek ürün · fiyatı gizleyen/dönüştüren **sanal para çeşitleri** (yalnız gerçek para fiyatı, tek birim) · oyun düğmesinin yanına yanlışlıkla basılan satın alma düğmesi · seri kurtarıcı · yeniden-yeniden pop-up. (Kanıt: karanlık kalıplar kısa vadeli metrikleri artırır ama güveni aşındırır — [Viyana tezi, ön bulgu](https://utheses-gateway.univie.ac.at/api/document/get/file/73970); [Niknejad ve ark. 2024](https://arxiv.org/abs/2412.05039).)

**Satın alma deneyimi kontrol listesi:** (1) fiyat + "tek seferlik/kalıcı" açık; (2) *ne aldığını* gösteren önizleme (Mühür ekranı: offline hızı/tavan örneği); (3) iade yolu (mağaza politikası) bilgisi; (4) satın alma sonrası **kutlama + teşekkür** (Hâmi Defteri'nde ad opsiyonu); (5) geri yükleme (Restore) düğmesi.

### 6.5 Türkiye'ye özel notlar

| Konu | Bilgi | Kaynak |
|---|---|---|
| Yurt içi oyuncu harcaması | **$347 M** (2025, +%6, rekor) | [Mobidictum/AppMagic](https://mobidictum.com/appmagic-turkiye-mobile-gaming-landscape-2026/), [gamedev.net](https://gamedev.net/news/turkiyes-domestic-mobile-revenue-grew-6-to-347m-in-2025-r3836/) **[W]** |
| Idle RPG ilgisi | İndirme +%55 (yıllık), oturumların %9,7'si idle RPG (H1 2025) | [Adjust/GameDev Reports](https://gamedevreports.substack.com/p/adjust-the-mobile-market-of-turkiye) **[W]** |
| Tutunma | D1 %19 · D7 %5 · D30 %1 (küresel %26/%12/%5) | aynı **[W]** |
| ARPU, eCPM, Android/iOS payı, yerel ödeme dağılımı | **Bulamadım** | **[?]** — AppMagic'in tam TR 2026 raporuna ([PDF](https://appmagic.rocks/files/view/upload/Reports/Turkiye_Mobile_Gaming_Landscape_2026.pdf)) bak |

**Pratik çıkarımlar [Ö]:** (1) Türkiye'de düşük D7/D30 → **ilk hafta** deneyimi (§5.2, §4.9) öncelik; (2) **bölgesel fiyat** (mağazaların TRY fiyat basamakları) ve kur oynaklığı için fiyat testini yerelleştir **[?]**; (3) ödeme çeşitliliği (operatör faturası vb.) mağaza özelliğine bağlı **[?]**; (4) **diaspora/global** İngilizce yerelleştirme (T19) Türkiye dışı geliri açar — oyun yalnız Türkçe olduğu sürece gelir tavanı düşük.

### 6.6 Hesap şablonu: ölçek hissi (varsayımlarla!) **[Ö — doğrulanmadı]**

*Amaç:* "Bu model UA ile büyütülebilir mi?" sorusuna kabaca cevap. **Formüller sabit, sayılar örnektir:**

```
aktif_gün/yükleme (ilk 30 gün) ≈ 1 + D1 + 6·(D1+D7)/2 + 23·(D7+D30)/2
ARPU_reklam  = aktif_gün × günlük_izlenen_reklam × (eCPM/1000)
ARPU_satın   = dönüşüm × ortalama_sepet
```

| Değişken | Örnek (üst %25 retention [W], diğerleri **varsayım**) |
|---|---|
| D1 / D7 / D30 | %30 / %7 / %1,7 (GameAnalytics üst %25 eşikleri, §3.3) |
| Aktif gün (ilk 30) | ≈ 1 + 0,30 + 6·(0,30+0,07)/2 + 23·(0,07+0,017)/2 ≈ **3,4 gün** |
| Günlük ödüllü reklam | 2 |
| eCPM (ödüllü video) | $10 **(varsayım; TR'de düşük olabilir [?])** |
| **ARPU_reklam** | 3,4 × 2 × 0,010 = **$0,07** |
| Dönüşüm (Mühür/DLC) × sepet | %2 × $5 = **$0,10** *(varsayım; kaynak bulamadım [?])* |
| **Toplam / yükleme (30 gün)** | **≈ $0,17** |

**Yorum:** Bu mertebede (**on kuruş–on beş kuruş**) *ücretli kullanıcı kazanımı (UA)* neredeyse kesinlikle kârsızdır (UA maliyeti yükleme başına genellikle çok daha yüksek **[?]**). Dolayısıyla: **organik büyüme + düşük maliyetli yüzeyler (Steam premium, web portal, wishlist)**, **uzun ömürlü oyuncu** (D30+ > %1,7 hedefi) ve **DLC'nin yüksek sepeti** gelir modelinin omurgası olmalı. Premium Steam sürümünde aynı hesap: **fiyat × satış**, reklam hesabı yok (§3.5 yol B).

### 6.7 Deney planı ve kapı eşikleri

| # | Deney | Ölçülür | Koruyucu metrik |
|---|---|---|---|
| E1 | Dönüş çoğaltıcısı (×1,67 vs ×2) teklifi var/yok | Opt-in %, ARPDAU, D7 | D1/D7 düşmemeli (−%5'ten fazla olmasın) |
| E2 | Mühür fiyatı (3 kademe) | Dönüşüm %, gelir/yükleme, iade % | Mağaza puanı |
| E3 | DLC teaser konumu (harita vs bölüm sonu) | Mağaza kartı → satın alma | Şikâyet oranı |
| E4 | Reklam sıklık sınırı (4 vs 6/gün) | ARPDAU, D7 | D7 |
| E5 | Mühür tavanı (24 sa vs 18 sa) | Dönüşüm | P2W şikâyeti |
| E6 | Hâmi daveti zamanı (D3 vs ilk Lv 60) | Dönüşüm | Davet kapatma oranı |

**Kapı eşikleri [Ö]:** soft launch'ta D1 ≳ %30 ve D7 ≳ %6–7 görülmeden büyük UA harcaması yapma (§3.5); iade oranı > %5 ve ortalama puan < 4,0 ise para kazanma değişikliklerini durdur.

### 6.8 Yasal/mağaza kontrol listesi

1. **Gizlilik:** KVKK aydınlatma + açık rıza, GDPR (AB) rıza yönetimi, reklam kimliği beyanı; Google Play *Data Safety*, App Store gizlilik etiketleri **[?]**.
2. **Yaş derecelendirme (IARC)**: han masa oyunlarında "bahis akçesi" (D-04) ve fantastik şiddet; kumar benzeri algıyı kaldırmak için **bahis temsilini oyun-içi itibara çevir** [Ö].
3. **Çocuk politikaları:** reklam/analitik açmadan önce hedef yaş kararı (§5.9).
4. **AI içerik beyanı:** Steam ve Play beyan alanları + varlık üretim kaydı (D-02, T20).
5. **Mağaza komisyonları ve harici ödeme:** standart uygulama içi satın alma komisyonu genelde %15–30 bandında (program koşullarını mağazadan doğrula **[?]**). ABD'de Apple/Google'ın harici ödeme bağlantıları konusu **dava sürecinde ve değişken** (Dokuzuncu Daire, 11 Ara 2025; [karar](https://law.justia.com/cases/federal/appellate-courts/ca9/25-2935/25-2935-2025-12-11.html), [hukuk özeti](https://www.legal500.com/intelligence/united-states/media-telecoms-it-entertainment/update-your-app-external-purchase-developments-for-apple-google)) **[W; hukuk görüşü değildir — güncel mevzuatı doğrula]**. Bu proje için ana yol uygulama içi satın alma (IAP); web mağazası bir *sonraki aşama* araştırması.
6. **Satın alma güvenliği:** sunucu-tarafı makbuz doğrulama (kayıt şişirme/hile için), Mühür hak sahipliği **hesap/mağaza hesabına bağlı** ve Restore destekli (T11).

---

<a id="s7"></a>
## 7. Hikâye, görev, bölüm kurma ve DLC sistemi

> **Dayanak ve sınır:** Bu bölümdeki proje bulguları **statik okumadan** gelir: `story_quest_models.dart`, `game_engine.dart:505-690`, `dialogue_bar_overlay.dart`, `npcs.json`, `GDD.md`, `ana_hikaye_tasarimi.md`, `DUNYA-HIKAYE.md`. Uygulamayı derleyip çalıştırmadım; her bulgunun yanında *nasıl doğrulanacağı* yazıyor. Görev/anlatı tasarımı kaynakları çoğunlukla oyun basını ve pratisyen yazılarıdır (yön gösterici, bilimsel kanıt değil). **[Ö]** etiketli sayılar başlangıç hipotezidir; telemetri ve `balance_sim` ile ayarlanır.

**Bu bölümün haritası:** 7.1 bugün ne var + bulgular · 7.2 idle türünde hikâye nasıl anlatılır · 7.3 görev kataloğu (12 tür) · 7.4 NPC/ilişki/evlilik · 7.5 yazım hattı ve veri şeması · 7.6 bölüm (bölge) kurma · 7.7 kalıcı kararlar ve sonlar · **7.8 DLC sistemi (mimari + 4 DLC sayfası)** · 7.9 etkinlik paketleri · 7.10 iş paketleri.

---

### 7.1 Bugün elimizde ne var? (envanter ve bulgular)

**Hikâye sisteminin envanteri [P]**

| Parça | Durum | Kanıt |
|---|---|---|
| Ana hikâye | *"Kervanın Gölgesi: Altı Şehir, Bir Mühür"* — 6 bölüm, **16 adım**: Sivas → İç Anadolu (Ankara) → Karadeniz (Samsun) → Akdeniz (Mersin) → Ege (Aydın) → Marmara (İstanbul). Oyuncu yalnız **aktif** adımı görür ("sıfır spoiler"). | `story_quest_models.dart` · `StoryCatalog.livingStorySteps` |
| Bölge ve yerleşim kilidi | 5 bölge adım ödülüyle açılır (`st_4`, `st_7`, `st_9`, `st_11`, `st_14`). **57 düğümün tamamı** hikâye adımlarının `unlocksNodeIds` listelerinde (3–5'erli dalgalar). Düğümlerde **seviye alanı yok**; tek kapı hikâyedir. | `nodes.json` (alanlar: `id, regionId, nameKey, type, marketCategoryMultipliers`) |
| Adım kapıları | 16 adımın **9'u kapılı**: 6'sı eşya teslimi (toplam **24 eşya**: 4 kekik, 6 demir cevheri, 2 demir külçe, 5 çam, 4 bakır cevheri, 3 tunç külçe), 4'ü düşman (savaş **veya** barışçıl çözüm; `st_3` ikisini birden ister). **7 adım salt konuşma.** | `requiredItemId/Qty`, `requiredEnemyKillOrClearId` |
| Kalıcı kararlar | 3 karar (`st_7`, `st_14`, `st_16`) × 3 seçenek = 9. Etkiler: savaş +4/+10, zanaat hızı %6–15, pazar kârı %6–15, birkaç eşya + altın. **3 sonun her biri +10 ★ verir.** | `permanentChoices`; `game_engine.dart:618-643` |
| Özellikler | Yiğitlik · Hikmet · Merhamet · Kurnazlık (başlangıç 10) | `game_engine.dart:508-513` |
| Yan görev | **5** adet (`sq_oltu_muhur`, `sq_kervan_tekeri`, `sq_gece_sifasi`, `sq_ilan_demir`, `sq_dugun_hazirligi`); **hepsi eşya teslimi**. Reddedilince 5 oyun günü sonra aynı teklif döner. | `story_quest_models.dart` · `SideQuestDef`; `game_engine.dart:645-663` |
| Diyalog çubuğu | Çift portre (konuşan tarafta altın çerçeve), her sahne 3 yanıt: kabul / reddet / sonra. | `dialogue_bar_overlay.dart:255-340` |
| NPC | 15 NPC (12'si evlenebilir), ilişki 0–100, hediye +14 (sevdiği eşya) / +6 (diğer), han masa oyunları. | `npcs.json`; `game_engine.dart:410-480` |
| Seyahatname | Günlük (son 24 kayıt), özellik çubukları, hikâye ilerlemesi (x/16), planlı DLC listesi. | `story_and_journal_overlays.dart:464-560` |
| DLC | `plannedDlcPacks`: **3** kayıt (yalnız ad/özet; `installed` hep `false`). Belgeler **4** DLC diyor. Birleştirme kodu yok (A-08). | `story_quest_models.dart:1073-1092`; `content_registry.dart` |
| **Metin hacmi** | Ana hikâye diyaloğu **46 satır ≈ 770 kelime**; yan görev diyaloğu 8 satır ≈ 90 kelime; yanıt/etiket/hedef metinleri dâhil **toplam ≈ 1,7 bin kelime** (kaba sayım). | regex sayımı (`calc/` altındaki betik) |

**Bulgular — E serisi (anlatı/içerik) [P]:**

| Kod | Önem | Bulgu | Kanıt / nasıl doğrularsın | Çözüm |
|---|---|---|---|---|
| **E-01** | **Kritik** | **Ana hikâye 13. adımda tıkanıyor (soft-lock).** `st_13_ege_liman` 3 adet `item_tunc_kulce` ister; bu kimlik projede **yalnızca bu adımda geçiyor**: `items.json`'da tanım yok, 16 tarifin hiçbiri üretmiyor (külçe tarifleri yalnız bakır ve demir), drop tablosunda yok, pazardan da alınamaz (`buyItem` yalnız `items` içinde tanımlı eşyayı satar). Sonuç: `isStoryStepReadyToComplete` hiç `true` dönemez → **Marmara/İstanbul açılmaz, 3. karar ve 3 son erişilemez.** Mevcut birim test yalnız ilk 4 adımı sınıyor. | `story_quest_models.dart:726` (tek kullanım); `recipes.json`; `game_engine.dart:531-543, 1352-1356`; `game_engine_test.dart:492-515`. **Doğrula:** oyunda 13. adıma kadar ilerle ya da testte 1–12. adımları geçip `inventory`'ye 3 adet bu kimliği elle ekleyerek durumu karşılaştır. | `rec_tunc_kulce` (demircilik Lv ≈ 10–12; 2 Tunç Cevheri + 1 Çam Odunu) + eşya tanımı **[Ö]**; kalıcı çözüm: hikâye lint'i + "tüm hikâyeyi oyna" testi (§7.5, **T28**) |
| **E-02** | Yüksek | **Özellik puanları hiçbir yerde tüketilmiyor.** 4 özellik yalnızca artıyor ve Seyahatname'de çubuk olarak gösteriliyor; diyalog, son, fiyat, NPC tepkisi hiçbirini okumuyor. Üstelik karar adımlarının *varsayılan* ödülü Hikmet: 16 adımın **9'unda** Hikmet (+69 puan) → başlangıç 10 + 69 = **79**. Oyuncunun seçimi yerine yazarın varsayılanı baskın. | `game_engine.dart:569, 573, 684` (yalnız yazma); `story_and_journal_overlays.dart:464-498` (yalnız gösterim). **Doğrula:** `grep -rn "traits\["` | Özellik → diyalog/son kapısı (§7.5, §7.7); varsayılan `rewardTrait` kaldırılsın |
| **E-03** | Yüksek | **Kalıcı kararlar dünyayı değil istatistiği değiştiriyor.** `permanentStoryDecisions` yalnız 3 bonus getter'ında (savaş/zanaat/pazar) okunuyor. Hiçbir NPC, rota, görev, fiyat, bölge değişmiyor. Ayrıca karar 1 ve 3'te Hikmet, karar 2'de Yiğitlik seçeneği yok → hiçbir özellik "baştan sona" oynanamıyor; ve "Savaş +10" gibi bir bonus, savaşmadan oynayan (zanaat/ticaret) oyuncu için değersiz. | `game_engine.dart:618-643` | §7.7: dört kanallı sonuç tasarımı + modüler epilog (**T32**) |
| **E-04** | Yüksek | **"3 yanıt" mekanik olarak tek yanıt.** Ana hikâyede *Reddet* ve *Sonra* yalnız kapanış metni gösterip diyaloğu kapatır; durum değişmez. Yan görevde *Reddet* = 5 oyun günü (≈ 4,2 gerçek saat) sayaç; aynı veren, aynı metin, aynı eşya. GDD "başka handa/mevsimde, çok sonra" diyor. | `dialogue_bar_overlay.dart:313-340`; `game_engine.dart:660-663` | §7.3 "ret/sonra semantiği" tablosu (**T30**) |
| **E-05** | Orta | **Görev veri modeli tek türü ifade edebiliyor.** `SideQuestDef.requiredItemId/requiredQty` zorunlu; 5/5 görev "getir". DUNYA-HIKAYE §5'in 6 görev türünden yalnız "eşya teslimi" kodlanabilir. `sq_oltu_muhur` Sivas'ta (Lv 1–30 bölgesi) *Oltu Taşı* istiyor; bu taş nadir bonus havuzlarından veya Lv 60 `act_maden_oltu_kadim`'den geliyor → pratikte "şansını bekle" görevi. | `story_quest_models.dart:140-190, 964` | §7.3 görev kataloğu + şema (**T30**) |
| **E-06** | Orta | **Hikâye yazısı ince:** ana diyalog ≈ 770 kelime, adım başına 2–3 satır (finalde 11). Bu bir *iskelet*; karakter sesi, mizah, kayıp/ilişki dokusu taşıyacak hacim yok. (Karşılaştırma: `ana_hikaye_tasarimi.md` ≈ 1.300 kelime; yani tasarım belgesi oyundaki *diyalogdan* (≈ 770) uzun — belge oyundan zengin.) | kelime sayımı | §7.5 yazım bütçesi tablosu |
| **E-07** | Yüksek | **İlerleme *liste indeksi* olarak saklanıyor** (`currentStoryStepIndex`). Listeye bir adım eklemek/çıkarmak/yer değiştirmek (örn. E-01 düzeltmesi, ya da bir DLC'nin ana hikâyeye adım enjekte etmesi) **mevcut kayıtların konumunu kaydırır**. | `game_engine.dart:2141, 2286` | Adım kimliği kümesine geç: `completedStepIds` + `activeStepId`, kayıt migrasyonu (**T29**) |
| **E-08** | Orta | **Hikâye süresi yolculuğa bağlı, kapılar ucuz.** Kapı eşyalarının taban değeri toplam **≈ 0,4 bin akçe** (tunç külçe hariç); tunç külçe dışında **hepsi pazardan alınabilir** (alış = taban × 1,18). Asıl "duvar" yolculuk: kale-kale hat ≈ **2.870 km** (Sivas→Ankara 440, →Samsun 410, →Mersin ≈ 890 [Ankara üzerinden; doğrudan rota yok], →Aydın 690, →İstanbul 440). Hız: yaya 3 · eşek 5 · at 9 · kervan 10 km/dk → **≈ 15,9 sa yaya / 5,3 sa at / 4,8 sa kervan** salt yolculuk (1× hızda; kış ×0,85; derlemede varsayılan hız 4× olduğundan bugün 4 kat hızlı akar — A-01). Yani ana hikâye (E-01 düzelince) **ilk 1–3 günde** biter; **3 sonun +10 ★'ı ilk haftada** verilir. | `routes.json` (518 rota); `models.dart:31-37`; `game_engine.dart:1796-1835`; kapı eşyası fiyatları `items.json` | D1–D7 için iyi (hikâye kanca); **D14+ için hikâye yok** → kalp olayları, damlalar, DLC (§7.2, §7.4, §7.8) |
| **E-09** | Orta | **★ çelişkisi:** GDD §3.3/§7.4 "★ başka hiçbir yolla kazanılamaz" diyor; hikâye finalinde her son +10 ★ veriyor. Kod ★'ı *harcıyor* (`buyProperty`), Han 20 ★ ister → hikâyenin tek bitişi Han'ın **yarısını** ilk haftada verir. | `story_quest_models.dart:908, 921, 934`; §2 doc↔kod tablosu; §4.6 | Karar bekliyor (§13.2): ★'ı sondan çıkar, **kozmetik/unvan/yadigâr** ver (öneri) |
| **E-10** | Orta | **Veri ↔ belge uyuşmazlıkları (NPC/dünya).** (a) Belge 8 evlilik adayı sayar (Eleni, Orhan, Mehmet, Matteo, Defne, Klara, Kerem, Aram); `npcs.json`'da **12** evlenebilir var, yalnız 4'ü ortak. (b) `npc_mehmet` → `node_kayseri`, **bu düğüm `nodes.json`'da yok**. (c) Eleni hikâyede Ege'de (`st_12–14`) ama veride İstanbul'da; Defne hikâyede Sivas'ta, veride Göreme düğümünde. (d) `enemy_hayalet_korsan`'ın barışçıl çözümü yok; hikâye belgesi "savaş veya barışçıl" diyor (`st_9`). (e) 3 düşman (`yol_eskiyasi`, `kadim_tas_bekci`, `erciyes_ates_ruhu`) tanımlı ama hikâyede kullanılmıyor. (f) DLC: belge 4, kod 3. | `npcs.json`; `nodes.json`; `enemies.json`; `DUNYA-HIKAYE.md` §2, §4.2 | Tek "kadro tablosu" (kaynak: JSON) + CI'da bağlantı denetimi (§7.5 lint) |

> **Önemli not (E-01):** Bunu "yazım hatası" gibi görme; bu, **hikâyenin hiç baştan sona oynanmadığının** işareti. Sonraki herhangi bir hikâye/DLC işi başlamadan önce *"sıfırdan başla → hikâyeyi bitir"* testi (insan veya otomasyon) ilk iş olmalı. Ben bu bağlantı denetimini bu oturumda ad-hoc bir betikle yaptım (19 eşya kimliğinden **yalnız 1'i** tanımsız çıktı; 57 düğüm, 4 düşman kimliği tutarlı) — yani veri bütünlüğü genel olarak iyi, sorun tek ama ölümcül.

**Korunacak güçlü yanlar [P]:**
- **Hikâyeyle açılan harita** (sıfır spoiler, 3–5'erli dalga): merak = kanca; Iktah'ın 29 düz menüsünden temel fark.
- **Kozmopolit kadro ve "klişesiz" yazım kuralı** (Ermeni hancı, Rum kaptan, Venedikli haritacı… DUNYA-HIKAYE §0): pazarda ayırt edici (§3.5).
- **İki "kırılma" ve 3 sonlu iskelet** (Matteo ihaneti şüphesi → sahte mektup; Murad'ın ölümünü sahnelemesi): sağlam bir 3 perde. Bu iskelet **yeniden yazılmayı değil, doldurulmayı** bekliyor.
- **Her adımın bir "yeni yer" ödülü olması:** idle'da ender görülen keşif hissi.
- **Savaşsız çözüm ilkesi:** zanaat/ticaret temasıyla uyumlu ve kapsayıcı (düşman başına `peacefulItemId` + `peacefulAkce` alanları hazır).

---

### 7.2 İdle türünde hikâye nasıl anlatılır? (kıyas + 8 ilke)

**Kıyas tablosu**

| Oyun | Hikâye biçimi | Bizim için ders | Kaynak |
|---|---|---|---|
| **Asbury Pines** | Hikâye **mekaniğin kendisiyle** anlatılıyor (kıtlık teması kaynak sistemiyle iç içe), sık küçük anlatı dozları; eleştirmen "yaklaşık on yılın en iyi yazılmış idle oyunu" diyor | Anlatı = *ödül* ve temayla aynı yönde olan mekanik. Sınırı: sonlu hikâye ↔ sonsuz idle gerilimi (finali beğenmeyen eleştirmen var) | [A.V. Club](https://avclub.com/game-theory-asbury-pines-best-written-idle-game) **[W]** |
| **Universal Paperclips / Candy Box!** | Hedefler ve kaynaklar açıldıkça hikâye açılır; **sonu vardır** (Cookie Clicker gibi sonsuz olanlardan ayrışır) | Sonlu ana hikâye + sonsuz "Miras" döngüsü ayrımı doğru; ana hikâyeye bir *bitiş* vermek tür içinde meşru | [Wikipedia — Incremental game](https://www.wikipedia.org/wiki/Idle_game), [TV Tropes](https://tvtropes.org/pmwiki/pmwiki.php/Main/IdleGame) **[W]** |
| **Spaceplan** | Sessiz artımlı oyun + oyuncunun **kendi tetiklediği** ara sahneler (yalnız bir itch.io yorumcusunun görüşü) | Sahneyi *oyuncu başlatsın*; idle akışını kesmesin | itch.io forum yorumları (arama özeti; sayfaları tek tek açıp doğrulamadım) **[?]** zayıf kaynak |
| **Melvor / IdleOn / Idle Clans** | Hikâye hafif; **sistemler ve sosyal bağ** taşıyor (§3.2) | Hikâye tek başına tutundurmaz; sistemlerle birlikte kanca olur | §3.2 |
| **Idle Iktah** (referans) | 61 sabit teslim görevi, hikâye yok | Farkımızın yeri tam burası | `DUNYA-HIKAYE.md` §5 **[P]** |
| **Stardew Valley** (idle değil) | Hikâye **kalp olayları ve ilişki kapılarıyla** dağıtılıyor | Uzun kuyruk içerik = ilişki hikâyeleri (§7.4) | [wiki](https://stardewvalleywiki.com/Friendship) **[W]** |
| **GreedFall · Fallout: New Vegas** (idle değil) | "Getir" görevi yok/az; her seçim bir düğüm, **sonuçlar sonra döner**; Avellone: yan görev de ana görev kadar tepkisel olmalı | Yan görev ≠ dolgu (§7.3) | [Game Developer](https://www.gamedeveloper.com/design/designing-side-quests-study-these-7-games-and-some-chris-avellone-pointers-), [GamesRadar](https://www.gamesradar.com/greedfall-is-the-rpg-that-shows-exactly-what-happens-when-you-get-rid-of-fetch-quests-and-let-story-shine) **[W]** |

**Sekiz ilke [Ö] — her biri bu projede somut bir şeye dönüşür:**

1. **Hikâye kapı değil, ödül ve bağlamdır.** İdle döngüsü hikâyeyi *beklemez*; oyuncu sahneyi "alır". (Bugünkü tasarımda kapı eşyaları tam tersine hikâyeyi bir engel gibi kullanıyor: E-01/E-08.)
2. **Anlatı damlaları (narrative drips) — en yüksek kaldıraçlı içerik türü.** 1–3 satırlık küçük metinler; koşulu: eylem sayısı, seviye eşiği, mevsim/gün evresi, düğüm ziyareti. Eylem günlüğüne düşer, **offline'da birikir**, "Hoş geldin" ekranında (§5.3) "*Yolda duyduklarınız*" başlığıyla (en çok 3 adet) gösterilir. Maliyet: 25–40 kelime × 150–300 damla = **4–12 bin kelime**; arayüz işi neredeyse yok. Asbury Pines'ın "sık anlatı dozu" yaklaşımının idle'a en uygun karşılığı (§3.2).
3. **Kademe geçişleri sahne olsun.** XP merdivenindeki 7 kademe (Lv 1/15/30/45/60/75/90) için birer ≤ 2 dk'lık sahne: Lv 60+ seviye atlama aralığı 28 dk → 18 sa'e uzuyor (§4.2); bu boşluğu dolduran **seviye-dışı ödül kanallarından biri hikâye** olmalı.
4. **Oturum başı mikro sahne:** "Hancı Hagop'tan not" gibi ≤ 4 satır; her oturumda ≤ 1; atlanabilir.
5. **Kararlar görünür ve gecikmeli sonuç doğursun** (§7.7) — Avellone/New Vegas dersi **[W]**.
6. **İlişki hikâyeleri uzun kuyruğu taşısın** (§7.4): 12 NPC × 3 kalp olayı ≈ 36 sahne; D14–D90 aralığının ana hikâye içeriği bu.
7. **Sonlu hikâye, sonsuz yaşam:** ana hikâyenin sonu bir *bitiş* olsun; finalden sonra "Epilog Defteri" (sona özgü haftalık kontratlar) ve Miras döngüsü (§4.6, §7.7) devralsın.
8. **Modüler yaz:** her sahne ≤ 6 satır, telefonda 20–30 sn okunur; hiçbir sahne ilerlemeyi *bloklamaz* (okumak gönüllü bir duraklama).

**Hikâye ritmi (anlatı dozu) — zaman ufuklarına göre [Ö]** (ufuk tanımları §5.1):

| Ufuk | Anlatı dozu | Kaynak içerik |
|---|---|---|
| Oturum (30–90 sn) | 1–3 damla + (varsa) 1 mikro sahne | `drips.json` |
| Gün | 1 NPC mini sahnesi (kalp olayı / küçük istek) | `scenes/` |
| Hafta (mevsim) | 1 ana hikâye adımı **veya** 1 bölge görevi | `story/` |
| Ay | 1 bölüm taşı / 1 DLC bölümü | DLC paketi |
| Yıl | 1 DLC (bölge + hikâye) | §7.8 |

---

### 7.3 Görev tasarımı: "getir"in ötesinde 12 tür

**Önce kanıt çerçevesi [W]:** Sorun *fetch (getir) görevinin kendisi* değil, **nasıl kurulduğu**: yapı ya çok basit, ya çok karmaşık, ya da keyfi bir hikâye sarmalı taşıyor; dünya kurgusu/karakter gelişimi eklenince getir görevi de anlamlı bir hikâye atımına dönebiliyor (Adam Dolin, Jeff Howard — [Yahoo/özet yazı](https://malaysia.news.yahoo.com/why-wont-fetch-quests-die-234432459.html)). Soruşturma görevleri hikâye/karakter yayına bağlanmazsa dolgu gibi hissedilebiliyor; aşamalara bölmek bilgi yükünü azaltıyor (arama özetinden; olası kaynak [Game Design Skills — görev türleri](https://gamedesignskills.com/game-design/game-quest-types/), sayfayı ayrıca açmadım **[?]**). Chris Avellone'a atfedilen ilke: yan görevler de **aynı tepkisellik ve sonuç çeşitliliğine** sahip olmalı, ölçek küçük olsa bile ([Game Developer](https://www.gamedeveloper.com/design/designing-side-quests-study-these-7-games-and-some-chris-avellone-pointers-)). GreedFall'ın "getir" görevi olmayan, her seçimi ağaçta bir düğüm yapan yaklaşımı ([GamesRadar](https://www.gamesradar.com/greedfall-is-the-rpg-that-shows-exactly-what-happens-when-you-get-rid-of-fetch-quests-and-let-story-shine)). *Bu kaynaklar pratisyen yazılarıdır; bir "fan yapımı" tasarım belgesi de var ([Fallout: Cascadia](https://mason.gmu.edu/~avalbuen/cascadianarrativedesign.pdf)) — ondan yalnız "başarısızlık da bir hikâye fırsatıdır" fikrini aldım.*

**On iki görev türü [Ö]** (her biri projedeki *mevcut* bir sistemi kanca olarak kullanıyor):

| # | Tür | Oyuncu ne yapar? | Bağlanacağı mevcut sistem | Anadolu örneği |
|---|---|---|---|---|
| 1 | **Teslim (sarmallı)** | Eşya getirir — ama *sebep* kişisel | envanter | Hagop: "Genç tüccarın tekerleği kırıldı" → tüccarın borcu çıkar; bir sonraki düğümde karşılaşırsınız |
| 2 | **Ustalık siparişi** | Belirli niteliklerle üretir (motif, baharat, *Usta İşi*) | `isMasterwork` (üretimde var) | Düğün için Usta İşi Sırma Kaftan |
| 3 | **Emanet / eşlik** | Kırılgan yükü ya da yolcuyu N oyun günü içinde varış noktasına ulaştırır | yolculuk + araçlar + yol olayları (`encounterIntervalKm`) | Ahi Baba'nın mühürlü kutusu Ankara→Samsun |
| 4 | **Soruşturma** | 3–5 tanık/ipucu toplar, çelişkiyi bulur | NPC konuşması, nadir düşüş (pity ile garantili), Seyahatname panosu | Hayalet Kadırga'nın seyir defteri |
| 5 | **Keşif** | Haritadaki gizli işaretleri/düğümleri bulur | harita, `overworldLinks` | Kadim haritanın 7 işareti |
| 6 | **Ticaret kontratı** | A'da alıp B'de ≥ %X kârla satar | bölgesel fiyat çarpanları (**T27** ile gerçekten bağlanmalı) | Selin'in baharat şifresi: Mersin'de al, Konya'da sat |
| 7 | **Ahbaplık** | NPC'nin zevkine göre hediye + sohbet | `giftNpc`, han masa oyunları | Hagop'un kuzeni için börek |
| 8 | **İkilem** | İki iyi şey arasında seçer, bedeli bayrağa yazılır | kalıcı karar sistemi | Köprü mü, gizli anlaşma mı (§7.7) |
| 9 | **Mevsim / takvim** | Mevsim/gün evresi/bayram koşulunda yapılır | takvim (GDD §7.1), kış hız çarpanı ×0,85 [P] | Kışın Çamlıbel Hanı'na odun |
| 10 | **Av + barışçıl yol** | Düşmanı savaşla *veya* eşya/akçe ile aşar | `resolveEnemyPeacefully` | Bozkır Kurdu'na börek |
| 11 | **Koleksiyon / eser** | N farklı nadir parçayı bulur | 10 Nadir Gezgin, Seyahatname | "Kervan Defteri" sayfaları |
| 12 | **Eşya-tetiklemeli sürpriz** | Nadir düşeni "incelediğinde" gizli görev başlar | `bonusPool{oncePerSave}` (var) | Çatlak Oltu Taşı'ndaki yazıt — *teslim değil, tetikleme* |

> **Söylenti Panosu bir görev tohumu üreticisi olsun:** Tellal/pano metinleri (bugün koda gömülü) → "söylentiyi doğrula" (tür 4) veya "kontrat" (tür 6) görevine dönüşebilir. Bu, mevcut panoyu ucuz bir içerik motoruna çevirir.

**Görev tasarım kuralları [Ö + W]:**

1. **Her görevin bir sebebi olsun** (kişi, borç, sır). "Eşya + sayı" tek başına yetmez (Dolin/Howard **[W]**). Görevlerin **en çok 1/3'ü** tür 1 olsun.
2. **≥ 2 çözüm yolu:** savaş/barış, zanaat/ticaret, hızlı-pahalı/yavaş-ucuz. Proje zaten "savaşsız aşma" ilkesine sahip **[P]**.
3. **Sonuç gecikmeli ve görünür olsun:** her görev en az bir *bayrak* yazsın (`world.*`), bayrak en az bir sonraki sahnede **yankı** versin (Avellone/New Vegas **[W]**).
4. **Başarısızlık/ret bir yoldur, ceza değil:** süreli görev kaçırılırsa "başkası halletti" → farklı sonuç; asla kayıp korkusu (FOMO) yaratacak ceza yok (§5.4 etik seri kuralları ile uyumlu).
5. **Aktif görev sınırı:** 1 ana + ≤ 3 yan (mobilde bilişsel yük; ekrandaki Seyahatname özeti 4 satırı geçmesin).
6. **Idle uyumu:** görev ilerlemesi oyuncunun *zaten yaptığı eylemden* gelsin ("Bakır kaz ×40" madencilik yaparken sayılır; ek tık yok). Sahne ise **oyuncu açınca** oynar — offline'da yalnız ilerleme sayılır, sahne beklemeye alınır.
7. **Ödül hikâyenin kendisi olsun** (aşağıdaki katalog); altın zaten darboğaz değil (B-11).

**Ret / Sonra / Kabul semantiği (E-04 çözümü) [Ö]:**

| Yanıt | Bugün **[P]** | Öneri |
|---|---|---|
| **Kabul** | adımı ilerletir | görevi deftere yazar; NPC ilişkisi +1…+2; ilgili bayrağı kurar |
| **Sonra karar ver** | yalnız metin | görev **"bekleyen"** listesine girer, NPC üstünde "!" kalır (kaybolmaz); 3. erteleyişte NPC *gerçek bir ipucu/bilgi* verir (belge: "ek ipucu") — erteleme boş değil, bilgi satın alır |
| **Reddet — ana hikâye** | yalnız metin | ana hikâye kapanmaz ama **tepki sahnesi** (kısa) + ilişki −1…−2; reddin *alternatif bir yolu* açtığı adımlarda (örn. "geçidi kılıçla aç") farklı tür/süre |
| **Reddet — yan görev** | 5 oyun günü sonra *aynı* teklif | **gerçekten kaybolur**; döndüğünde **varyant** olarak (başka veren, değişmiş koşul: "yazıtı Defne başkasına verdi → onu bul") veya mevsim/koşulla; reddedilenler Seyahatname'de "Kaçan fırsatlar" olarak okunabilir (pişmanlık hakkı yok — merak var) |

**Ödül kataloğu — "hikâye = ödül" [Ö]:** Altın darboğaz olmadığı için (B-11) genel altın ödülü zayıf; şunlara kaydır:

| Ödül sınıfı | Örnek | Güç etkisi |
|---|---|---|
| Küçük kalıcı (üst sınırlı) | yeni tarif/varyant (Kaşarlı Sivas Böreği), kısayol rota | cap'li (§4.5 global üst sınırlar) |
| Kozmetik | portre çerçevesi, Han süsü, kıyafet boyası, **lakap/unvan** (Seyahatname) | yok |
| Bilgi | harita işareti, fiyat tüyosu ("yarın Kayseri'de yün pahalı") | küçük, geçici |
| İlişki | kalp + **hediye zevki ipucu** | orta (NPC bonusları üst sınırlı) |
| Anlatı | yeni sahne, Seyahatname sayfası, müzik parçası | yok |
| Yoldaş | 16 yoldaştan birini görevle kazan [P: katalog var] | orta |

---

### 7.4 NPC, ilişki ve evlilik: "Stardew kalbi", idle ritmiyle

**Bugünkü sistem [P]** (`game_engine.dart:410-485`, `npcs.json`):

| Mekanik | Bugün | Not / sorun |
|---|---|---|
| Ölçek ve rütbe | 0–100; **Yabancı** < 20 · **Tanıdık** ≥ 20 · **Dost** ≥ 45 · **Sırdaş** ≥ 70 · **Gönül Bağı** (evlenebilir) / **Can Dostu** ≥ 90 | tamsayı çubuk; kalp gösterimi yok |
| Hediye | Sevdiği eşya **+14**, başka her eşya **+6**; 1 eşya tüketir; +20 Ahilik XP | **günlük sınır yok, bozulma yok, zevk kademesi yok** |
| Han masa oyunu | Mangala galibiyeti +8 ilişki +25 akçe; mağlubiyet +3 | soğuma yok → tekrarlanarak sömürülür |
| Başlangıç ilişkisi | 20–78: **Defne 78 · Matteo 76 · Eleni 72 · Mehmet 62** | dördü "Sırdaş" eşiğinde veya yakınında başlıyor |
| Evlilik | karşı cins + evlenebilir + ilişki ≥ 90 + **Konak** (mülk) → eş **günde 12–22 altın** | bkz. aşağıdaki hesap |
| Düğün görevi | tamamlanınca **tüm NPC'lerin** ilişkisi +15 | konuk kavramı yok |
| "NPC hafızası" | `dayLine` / `nightLine` / `winterLine` (+ eş satırı) | GDD "kalıcı kararlara, nadir eşyaya, başka şehirdeki seçimlere tepki verir" diyor — kodda **yalnız gün vakti/mevsim** |
| Sevilen eşya çeşitliliği | 15 NPC için **7** farklı eşya (börek ×4 · Oltu ×3 · demir cevheri ×2 · ay çiçeği ×2 · dağ kekiği ×2 · çam ×1 · bakır külçe ×1) | hediye seçimi "bulmaca" değil |

**Hesaplar [P→Ö]:**
- **Evliliğe giden yol çok kısa.** Defne için 90'a 2 sıradan hediye (78→84→90) yeter; Matteo 1 Oltu Taşı (76+14 = 90) veya 3 sıradan; Eleni 3 sıradan veya 2 börek (72→86→100); Mehmet 2 demir cevheri (62→76→90). Yani **asıl kapı Konak'ın altın bedeli** (350 altın, §4.4); ilişki bir kapı değil, bir *alışveriş listesi*.
- **Eş = pasif altın musluğu.** 12–22 altın/oyun günü ≈ **14–26 altın/gerçek saat** (1 oyun günü ≈ 50 dk). Erken kademelerin ham satış gelirine (51–145 altın/sa, §4.3) göre **%10–50**, üstelik pasif ve süresiz. Aday farkı yalnız `spouseDailyGold` olduğundan "en çok altın veren eş" tek doğru seçim (İpekçi Emine 22) — romantik bir seçim *elektronik tabloya* dönüşüyor. Belgede ise adayların **ayrı faydaları** vardı (Eleni: yolculuk hızı, Matteo: yabancı mallarda indirim, Defne: günlük ot, Aram: değerli taş satış değeri…) — kodda yok.
- **Düğün görevi +15 (herkese)** uzun vadede Gönül Bağı eşiğini (90) fiilen herkes için yakına çeker.

**Referans: Stardew Valley'in ilişki ekonomisi [W]** ([Friendship](https://stardewvalleywiki.com/Friendship), [Gifts](https://stardewvalleywiki.com/Gifts)): her NPC için **10 kalp × 250 puan**; hediye değeri kademeli — **Love +80 · Like +45 · Neutral +20** (hoşlanmadıkça düşüş); kişiye özel zevk evrensel zevkin üstüne yazar; **günlük etkileşim yoksa puan azalır**; evlenme adaylarında ilişki **8 kalpte durur ve buket verilene kadar ilerlemez** (kapı). *Kaynaklar eşi için kalp tavanını 12 mi 14 mü diye farklı veriyor; bu bilgiyi kullanmadım.* Derse çevirisi: **puan ekonomisi + kademeli hediye + bozulma + kapı = ilişkiyi bir "zaman yatırımı" yapan dört parça**; bizde dördü de eksik.

**Önerilen ilişki sistemi v2 [Ö]:**

| Öğe | Bugün | Öneri | Gerekçe |
|---|---|---|---|
| Gösterim | 0–100 sayı | Ölçek aynı; **arayüz 10 kalp** (1 ♥ = 10 puan) | Stardew okunurluğu; kod değişmez |
| Hediye zevki | tek "sevilen" + diğer | **4 kademe**: sevdiği +8 · beğendiği +4 · nötr +1 · hoşlanmadığı −3; **evrensel zevk** (eşya kategorisi) + NPC'ye özel istisna **[W: Stardew mantığı]** | 7 → ≥ 25 farklı hediye kararı; Seyahatname'de "Kadro" sayfası zevkleri keşfettirir |
| Günlük sınır | yok | NPC başına **1 hediye + 1 sohbet / gerçek gün**; sohbet ücretsiz +1…+2 | geri dönüş sebebi (§5.4) — kaçırmanın cezası yok, yalnız yavaşlama |
| Bozulma | yok | yalnız **Dost (4♥) üstü**, **3 gün** etkileşim yoksa −1/gün; taban = o rütbenin alt sınırı; offline'da ilk 2 gün hiç bozulma yok | Stardew bozulma mantığı **[W]** ama kayıp-korkusu (FOMO) yaratmadan |
| Kalp kapıları | yok | **3 / 6 / 9 ♥'de kalp olayı** (sahne) oynanmadan bar geçmez | ilerleme = hikâye; tekrar-tık değil |
| Evlilik | ilişki ≥ 90 + Konak | + **9♥ olayı** + **Nişan eşyası** (üretimle; Usta İşi; altın gideri — B-11/T26) | altın gideri + duygusal ağırlık |
| Eş etkisi | `spouseDailyGold` 12–22 | **adaya özgü, üst sınırlı** fayda (yolculuk hızı, pazar kârı, günlük ot/iksir, pasif parça…) + toplam eş etkisi cap'li (§4.5) | "en çok altın = tek doğru" biter; belge ile uyum |
| Han masa oyunu | sınırsız ilişki | günde **≤ 1 ilişkili oyun** / NPC | sömürü kapanır |
| Düğün görevi | herkes +15 | **konuk listesi** (3–5 NPC) | anlam |
| NPC programı | yok | gün evresine göre konum: `schedule: {morning: node, night: node}` | yaşayan dünya, çok küçük veri |
| Doğum günü | yok | 12 NPC × 1 gün; **yıl = 28 gerçek gün** → ≈ 2,3 günde bir bir doğum günü (hediye ×2) | takvim kancası, sıfır ek sistem |
| Koşullu satır | 3 satır | öncelikli **koşullu satır listesi** (§7.5): ilişki, karar bayrağı, mevsim, bayram, son görev | "NPC hafızası" gerçek olur |

**Kalp olayı şablonu (her NPC için 3 sahne, ≈ 250–300 kelime) [Ö]:**
- **3♥ "İş başında":** NPC'nin günlük işine tanık olursun; tek seçenek (yardım et / izle / dalga geç) → küçük bayrak.
- **6♥ "Çatlak":** NPC'nin geçmişinden bir borç/kayıp/korku; **ikilem** (yardım edersen bir bedel). Yan etkisi başka bir NPC'ye yansır (akraba/lonca bağı: GDD §7.5).
- **9♥ "Bağ":** evlenebilirse *nişan sahnesi*; evlenmeyen veya oyuncunun *tercih etmediği* NPC için **"Can Dostu"** sahnesi (aynı ağırlıkta, kozmetik/yadigâr ödül). Böylece evlilik kuralı (D-05/T22) ne olursa olsun **her aday için eşit hikâye** yazılır; yazım emeği boşa gitmez.

**Kapsam kararı (açık karar #8):** belge 8, veri 12 evlenebilir diyor; 12 × 3 = 36 sahne ≈ 9–11 bin kelime. **v1.0 önerisi:** 6 evlenebilir (3 K / 3 E) + 3 "Can Dostu" (Hagop, Kirkor, Ahi Baba) için tam 3 sahne = 27 sahne ≈ 7 bin kelime; kalan NPC'ler "tanıdık" kalır (yalnız koşullu satırlar). Kadro **tek tabloda** (kaynak: `npcs.json`) tutulsun; belgeler ondan üretilsin (E-10).

---

### 7.5 Yazım hattı: araç seçimi, veri şeması, lint ve yazım bütçesi

**Hedef mimari [Ö]:** üç katman — **(1) veri** (JSON: görev, sahne üst verisi, damla, koşullu satır), **(2) metin** (sahne satırları; JSON veya Yarn), **(3) motor** (`anatolia_core` içinde tek bir saf-Dart `StoryEngine`: koşul değerlendirici + etki uygulayıcı + olay kuyruğu). Arayüz yalnız çizer; hiçbir hikâye mantığı widget içinde olmaz (bugün `advanceLivingStory` motorda, ama sunum mantığı kısmen `dialogue_bar_overlay.dart`'ta — ret/sonra davranışı orada kalmış: E-04).

**Araç seçimi:**

| Seçenek | Yazar dostu | Motorla koşul/ödül entegrasyonu | Yerelleştirme | Test edilebilirlik | Risk | Karar |
|---|---|---|---|---|---|---|
| **Dart sabiti** (bugün) | ✗ (derleme) | ✓ | ✗ (metin kodda; A-07) | ✓ (tip) | düşük | **Bırak** |
| **Kapalı şemalı JSON** | △ (JSON Schema + VS Code doğrulaması; ileride basit form) | ✓ (kendi motorun) | ✓ (anahtar) | ✓ (lint) | düşük | **Aşama 1 — hemen** (T08/T30) |
| **Yarn Spinner → `jenny`** | ✓ (düz metin, dallanma, değişken) | △ (envanter/bayrak köprüsü yazılmalı) | ✓ (satır kimlikleri) | △ | topluluk portu: `jenny` Yarn Spinner'ın Dart portu (yayıncı flame-engine.org, sürüm 1.5.1), `flame_jenny` köprüsü (MIT), `fledge_yarn` (Apache-2.0) **[W]**; saf Flutter (Flame'siz) kullanımı doğrulanmadı **[?]** | **Aşama 2** — yazı hacmi > ~20 bin kelime olunca veya ayrı yazar gelince |
| **ink (inkle)** | ✓ | △ | △ | △ | arama **resmi bir Dart/Flutter çalışma zamanı bulamadı** **[W]**; WebView/topluluk çözümü gerekebilir **[?]** | **Şimdilik hayır** |
| **Twine / Articy** | ✓ / ✓ | ✗ (dönüştürücü gerekir) | △ | ✗ | Articy ücretli **[?]**; ek araç zinciri | **Atla** |

*Kaynaklar:* [jenny](https://pub.dev/packages/jenny) · [flame_jenny](https://pub.dev/packages/flame_jenny) · [fledge_yarn](https://pub.dev/packages/fledge_yarn) (pub.dev arama sonuçları). **Gerekçe [Ö]:** görev *durumu* (envanter, beceri, bayrak, ilişki) motorla iç içedir; bir diyalog dilinin değişkenlerini bu durumla eşlemek ayrı iş. Önce küçük, kapalı bir JSON dili ile **kendi koşul/etki sözlüğünü** oturt; diyalog *metni* büyüyüp yazar-dostu araç ihtiyacı doğunca Yarn'ı yalnız **sahne satırları** için ekle (görev mantığı JSON'da kalır).

**Şema taslağı (Aşama 1) [Ö]:** dört dosya türü.

**(a) Görev — `quests/<id>.json`:**

```json
{
  "id": "q.sivas.oltu_yazit",
  "pack": "core",
  "kind": "item_trigger",
  "giver": "npc_defne",
  "region": "sivas",
  "title": "story.q.sivas.oltu_yazit.title",
  "offerWhen": [{ "flag": "story.st_2.done" }],
  "offerScene": "sc.defne.yazit.offer",
  "steps": [
    { "id": "s1", "do": { "type": "obtain", "item": "item_oltu_tasi", "qty": 1 }, "autoCount": true },
    { "id": "s2", "do": { "type": "scene", "scene": "sc.defne.yazit.solve" } }
  ],
  "onRefuse": { "mode": "variant", "afterGameDays": 5, "scene": "sc.defne.yazit.offer_b", "rel": { "npc_defne": -1 } },
  "onComplete": [
    { "give": { "item": "item_talisman_nazar", "qty": 1 } },
    { "xp": { "skill": "ahilik", "amount": 70 } },
    { "rel": { "npc_defne": 4 } },
    { "setFlag": "world.defne.yazit_cozuldu" }
  ],
  "echo": [{ "afterGameDays": 3, "scene": "sc.defne.yazit.echo", "when": [{ "flag": "world.defne.yazit_cozuldu" }] }]
}
```

**(b) Sahne — `scenes/<id>.json`** (özellik/koşul kapılı seçenek = E-02 çözümü):

```json
{
  "id": "sc.defne.yazit.offer",
  "speaker": "npc_defne",
  "lines": [
    { "who": "npc", "text": "story.sc.defne.yazit.offer.1" },
    { "who": "player", "text": "story.sc.defne.yazit.offer.2" }
  ],
  "choices": [
    { "id": "accept", "label": "story.sc.defne.yazit.accept", "effects": [{ "startQuest": "q.sivas.oltu_yazit" }] },
    { "id": "later", "label": "story.sc.defne.yazit.later", "effects": [{ "pendQuest": "q.sivas.oltu_yazit" }] },
    { "id": "refuse", "label": "story.sc.defne.yazit.refuse", "effects": [{ "refuseQuest": "q.sivas.oltu_yazit" }] },
    { "id": "wise", "label": "story.sc.defne.yazit.wise", "when": [{ "trait": ["hikmet", ">=", 40] }], "badge": "hikmet",
      "effects": [{ "setFlag": "defne.knows_your_wisdom" }, { "startQuest": "q.sivas.oltu_yazit" }] }
  ]
}
```

**(c) Anlatı damlası — `drips.json`:**

```json
[
  { "id": "dr.madenci.001", "when": [{ "actionCount": ["act_maden_bakir", 200] }, { "region": "sivas" }],
    "text": "story.dr.madenci.001", "once": true, "tags": ["mining", "sivas"] },
  { "id": "dr.kis.han.014", "when": [{ "season": "winter" }, { "dayPhase": "night" }, { "node": "node_sultan_hani" }],
    "text": "story.dr.kis.han.014", "once": false, "cooldownGameDays": 6 }
]
```

**(d) Koşullu NPC satırı — `npcs.json` içinde `lines`:** en yüksek `priority`'li ve koşulu sağlayan satır seçilir; "yakın zamanda söylendi" kaydıyla tekrar engellenir.

```json
{
  "lines": [
    { "id": "l1", "priority": 90, "when": [{ "decision": ["act1", "bridge"] }, { "season": "winter" }], "text": "npc.selma.l1" },
    { "id": "l2", "priority": 50, "when": [{ "rel": ["npc_ankara_selma", ">=", 45] }], "text": "npc.selma.l2" },
    { "id": "l3", "priority": 10, "when": [], "text": "npc.selma.default" }
  ]
}
```

**Kapalı koşul/etki sözlüğü (veri içinde betik/ifade yok — güvenlik ve test edilebilirlik için) [Ö]:**

| Koşullar (`when`) | Etkiler (`effects`/`onComplete`) |
|---|---|
| `flag` · `not` · `any` | `setFlag` · `clearFlag` |
| `skillLevel[skill, op, n]` · `totalLevel[op, n]` | `xp{skill, amount}` · `gold` · `give{item, qty}` · `take{item, qty}` |
| `item[id, qty]` · `actionCount[id, n]` | `rel{npc: ±n}` · `trait{name: ±n}` |
| `rel[npc, op, n]` · `trait[name, op, n]` | `startQuest` · `pendQuest` · `refuseQuest` · `completeQuest` |
| `season` · `dayPhase` · `region` · `node` | `scene` · `toast` · `addJournal` |
| `decision[id, option]` · `questState[id, state]` | `unlockNode` · `unlockRegion` · `unlockRecipe` · `unlockCosmetic` |
| `packOwned[id]` · `legacyCount[op, n]` | (yeni tür = kod + test + şema; **veride eval yok**) |

**Hikâye lint'i — CI'da zorunlu [Ö]** (E-01'i yakalamış olurdu; bu oturumda L2/L3'ün küçük bir sürümünü elle çalıştırdım):

| # | Kontrol | Yakaladığı hata sınıfı |
|---|---|---|
| L1 | Kimlik tekilliği ve ad alanı (çekirdek / paket öneki) | DLC'nin çekirdek kimliğini ezmesi |
| L2 | **Referans bütünlüğü:** eşya/düşman/düğüm/NPC/sahne/portre/metin anahtarı tanımlı mı | tanımsız kimlik |
| L3 | **Erişilebilirlik:** gerekli her eşya için ≥ 1 kaynak (eylem, tarif, drop, pazar, ödül) | **E-01 (tunç külçe)** |
| L4 | Hikâye grafiği: her adım ulaşılabilir, döngü yok, tek giriş, çıkışlı | yetim/ölü adım |
| L5 | **Başsız "mükemmel oyuncu" simülasyonu:** motoru kur, şartları sağla, 1→son adımı geç; her sonu ayrı ayrı bitir | soft-lock (altın test) |
| L6 | Her düğümün ≥ 1 açılış kapısı var; yetim düğüm yok | (bugün: 57/57 sağlam) |
| L7 | Özellik/seviye kapıları ulaşılabilir (maksimum kazanım ≥ eşik) | erişilemez seçenek |
| L8 | Metin: satır ≤ 140 karakter; anahtar mevcut; sözlük/yasaklı kelime | taşma, tutarsız yazım |
| L9 | Ödül bütçesi: görevin saatlik değeri ≤ merdiven × süre × 1,3 (§4.3) | XP/altın sızıntısı |
| L10 | Bayrak: kurulan bayrak ≥ 1 yerde okunmalı; okunan ≥ 1 yerde kurulmalı | "karar yankısız" |
| L11 | Yerelleştirme: kullanılmayan/eksik `tr.json` anahtarı | çeviri boşluğu |
| L12 | Kırmızı çizgi: hiçbir görev/hikâye ★ vermez (karar verilirse) | E-09 |

**Yazım bütçesi (kelime) [Ö]** — bugünkü hacim ölçüldü, hedefler **hipotezdir**:

| İçerik | Bugün [P] | Asgari (v1.0 dikey dilim) | Hedef (tam taban oyun) | Hesap |
|---|---:|---:|---:|---|
| Ana hikâye diyaloğu | 770 | 5.000 | 12.000 | 16–25 adım × 300–500 |
| Yan görevler | 90 | 6.000 | 12.000 | 24–48 görev × 250 |
| Kalp olayları | 0 | 4.500 | 10.800 | 9×2×250 → 12×3×300 |
| Anlatı damlaları | 0 | 4.200 | 10.500 | 120–300 × 35 |
| Yol vinyetleri | 0 (4 şablon) | 3.200 | 9.600 | 40–120 × 80 |
| NPC koşullu satırlar | 3/NPC | 2.300 | 5.400 | 15 NPC × 10–24 × 15 |
| Epilog/son modülleri | 6 satır | 1.000 | 3.000 | 12–30 slayt × 80–100 |
| **Toplam** | **≈ 1.700** | **≈ 26 bin** | **≈ 63 bin** | |

*Kaba taslak hızı yazara göre değişir; "günde 1–2 bin kelime ham taslak" varsayımıyla asgari ≈ 3–5 hafta tek yazar + düzeltme/yerel tutarlılık turu **[Ö, doğrulanmamış]**. Çeviri (EN) eklenecekse bütçe ikiye katlanır (T19).*

**Ton ve yazım rehberi [P → Ö]:** (1) `DUNYA-HIKAYE` §0 ilkeleri: klişesiz, kozmopolit, kusurlu/borçlu/esprili karakterler, doğal isimler, didaktik kültür gösterisi yok. (2) **Her sahnede bir bilgi + bir duygu + bir seçenek/kanca.** (3) Satır ≤ 140 karakter, sahne ≤ 6 satır (telefonda 20–30 sn). (4) Üç yanıtın etiketi *ton* taşısın ("Hemen çıkıyorum" / "Bu işe karışmam" / "Biraz daha anlat"), "Olumlu/Olumsuz" değil; her yanıtın farklı *sonucu* olsun. (5) Bölgesel ağız **az**, okunabilirlik önce. (6) Yabancı karakterleri (Venedikli, Rum, Ermeni…) *aksan yazımıyla* değil **iş, borç, bakış** ile karakterize et; bir **hassasiyet/tarih incelemesi** turu planla. (7) Murad'ın "ölümü sahneledi" kırılması ilk bölümlerde *ima edilebilir*, açık edilmez. (8) Tek bir **terim sözlüğü** (akçe, han, bedesten, Ahî, kâhya, tellal, Seyahatname…) — yazım tutarlılığı lint'e bağlı (L8).

**Diyalog sunumu (özet; ayrıntı §8, §11) [Ö]:** daktilo efekti (dokunarak tamamlanır), konuşan portrede **3 mimik** (nötr / memnun / ciddi — bugün göz kırpma var), karakter başına kısa "blip" sesi, **geçmiş (log)** düğmesi, otomatik ilerle seçeneği, yazı boyutu ayarı, daha önce okunmuş sahneyi atla.

---

### 7.6 Bölüm (bölge) kurma sistemi: şablon, kapılar, tempo

**Bugün bir bölge nasıl kuruluyor? [P]** — eklenen her bölge bu 10 yerde değişiklik gerektirir:

| Katman | Dosya / alan | Durum |
|---|---|---|
| Harita | `regions_world.json` (`regions[]`: `id, name, castleId, worldX/Y, worldBounds, mapAsset, note, nodes[x,y,kind,note]`) + `map_region_<id>_a3.png` | 6 bölge, 57 düğüm |
| Düğüm | `nodes.json`: `id, regionId, nameKey, type, marketCategoryMultipliers` | 6 kale · 13 kasaba · 14 han · 24 köy |
| Rota | `routes.json`: 518 rota (`distanceKm` 18–690, medyan 69; `encounterIntervalKm`) | tam graf **değil** (ör. Samsun↔Mersin yok) |
| Pazar | `marketCategoryMultipliers` + mevsim çarpanı | bölgesel bolluk/kıtlık var; **arbitraj görevi/testi bağlı değil** (T27) |
| Eylem | `actions_gather.json` | `nodeIds` **okunmuyor** (A-09) → bölgeye özgü içerik ifade edilemiyor |
| NPC | `npcs.json` (`regionId`, `nodeId`) | 15; bazı kimlikler var olmayan düğüme işaret (E-10) |
| Düşman | `enemies.json` | 7; **bölge alanı yok** |
| Hikâye | Dart sabiti (`StoryCatalog`) | JSON'a taşınacak (T08) |
| Açılış | `initialUnlockedNodeIds` + adımların `unlocksRegionId/NodeIds` | seviye şartı yok |
| Metin | `localization/tr.json` | hikâye metni burada **değil** (A-07) |

**Yol vinyeti (en ucuz "mekân canlandırıcı") — mevcut kanca [P]:** her `encounterIntervalKm` adımında (518 rotanın 498'inde 15 km, 20'sinde 20 km) zar atılıyor: **%30 (kâşif duruşunda %45) seçimli yol olayı**, sonra %72'ye kadar kekik toplama, kalan eşkıya. Ama seçimli olay **yalnız 4 şablondan** üretiliyor (*Yıkık Kervansarayda Işık · Dar Geçitte Eşkıya Pususu · Tekerleği Kırık Venedik Arabası · Fenerli Gezgin Seyyah*); bölgeden/mevsimden bağımsız; seçenek etiketleri (Yiğitlik/Hikmet/Merhamet…) **özellik puanı vermiyor**. Hikâye yolu ≈ 2.870 km ≈ 190 zar atımı ≈ **55'ten fazla seçimli olay** demek (%30 olasılıkla; bekleyen seçim sınırı 3) → aynı dört sahneyi onlarca kez görmek. **Çözüm [Ö]:** bölge × mevsim × gün evresi süzgeçli **vinyet havuzu** (40 → 120 adet, 2–3 satır + 2–3 seçenek, küçük ödül/bayrak/özellik). Bu, kod değil **içerik** işi ve bölge kimliğini en ucuz taşıyan şey.

#### 7.6.1 Bölge = bir kademe + bir "yeni fiil"

Bölge "yeni sayılar" değil **yeni bir oynanış fiili** getirmeli (aksi hâlde §4.3'teki "yeni içerik eskiyi anlamsız kılar" sorunu). Mevcut 6 bölge için öneri **[Ö]**:

| Sıra | Bölge | Kademe | Öğrettiği yeni fiil | İmza (palet · ışık · yemek) |
|---|---|---|---|---|
| 1 | **Sivas** (Sultan Hanı) | T1–T2 (Lv 1–30) | toplama → üretim → pazar döngüsü; Han hizmeti | sıcak bal-ahşap; kış karı; börek |
| 2 | **İç Anadolu** (Ankara) | T3 (30–45) | **Ahî loncası, pazarlık derinliği**, tuz/yün/halı ticareti | bozkır sarıları; geniş ufuk; rüzgâr; Ankara tava |
| 3 | **Karadeniz** (Samsun) | T4 (45–60) | **Deniz/taka ve sis**: balık, kereste, liman olayları | soğuk yeşil-gri; sis; fener; hamsi |
| 4 | **Akdeniz** (Mersin) | T5 (60–75) | **Baharat ve şifa** (simya derinliği), Toros geçidi (rakım/mevsim) | sıcak turuncu-turkuaz; narenciye |
| 5 | **Ege** (Aydın) | T6 (75–90) | **Liman ittifakları, donanma** (kadırga); *Karar 2* | beyaz-mavi; zeytin yeşili; keskin güneş |
| 6 | **Marmara** (İstanbul) | T7 (90–99) | **Metropol**: 3 mahalle, mezat, lüks mal; final | altın-mor; kalabalık; sis-ışık |
| (+) | Kapadokya, Fırat/Güneydoğu | — | belge bölge 2 ve 7: **bugün yok**; DLC veya sürüm 1.x adayı | — |

> **Not:** `DUNYA-HIKAYE` 7 bölgeli (≈ 30 yerleşim) bir dünya yazıyor; veri 6 bölge/57 düğüm. Kapadokya (bölge 2) ve Fırat–Güneydoğu (bölge 7) için hem hikâye hem düğüm yok; biri **"Taban oyun v1.0 = 6 bölge"** diye kararlaştırılıp belge güncellenmeli (T21).

#### 7.6.2 Kapı türleri ve "kapı bütçesi"

| Kapı | Ne zaman | Artı | Eksi | Kural |
|---|---|---|---|---|
| **Hikâye adımı** (bugün tek) | her bölge | merak, anlatı kontrolü | hız ayarsız (E-08) | zorunlu kalsın |
| **Kıdem (Ahilik) eşiği** | bölge 2+ | Ahilik her eylemden **%15 pasif XP** alır (`game_engine.dart:1696, 1785`) + sosyal eylemlerden; yani *her* oyun biçimini ödüllendirir, tek-beceri öğütmeyle hızlanmaz | yeni kavram ("Kıdem") öğretmek gerek | Ahilik zaten "Ahî Nişanı/Hüner" için meta-beceri; **kapıyı buna bağla** |
| **Eşya / üretim** | tören adımı | "üretimle aç" teması (Ahî ferman, mühür dökümü) | az miktar = kapı değil (E-08) | **kapı süresinin ≤ %25'i** |
| **Mevsim** | kış geçitleri | takvim değeri (kış hız ×0,85 zaten var) | kaçırılan mevsim = bekleme | bekleme sırasında **yapılacak başka şey** olsun (§4.7 duvar politikaları) |
| **Altın / ★** | mülk (Han/Bedesten/Kale) | yapısal hedef | P2W algısı (★ satılmaz) | bölge açmak için **değil**, bölgede *mülk almak* için |

**Kıdem eşikleri için sayısal çerçeve [P→Ö]:** Ahilik'in eşik XP'leri (aynı XP tablosu): **Lv 20: 2.964 · Lv 30: 9.428 · Lv 45: 48.124 · Lv 60: 238.336 · Lv 75: 1.173.333 · Lv 90: 5.769.353**. Ahilik, toplayıp ürettiğin XP'nin %15'ini alır; günde toplam beceri XP'si **R** ise günlük Ahilik XP'si **0,15 R**. Örnekler (kaba, tek-kademe hızıyla): R = 33.000 (Düzenli, erken kademe hızı) → Ahilik Lv 30 ≈ **2 gün**, Lv 45 ≈ **10 gün**; R = 100.000 (orta kademe) → Lv 45 ≈ **3 gün**, Lv 60 ≈ **16 gün**, Lv 75 ≈ **78 gün**. R oyuncu ilerledikçe büyüdüğü için gerçek süre daha kısadır; bu yüzden **eşikleri `balance_sim` v2 S2/S4 senaryolarıyla kalibre et (§4.10)**, sabit sayı olarak kodlama.

**Başlangıç hipotezi — bölge kapısı takvimi (Düzenli oyuncu) [Ö]:**

| Bölge | Kapı (öneri) | Hedef gün (Düzenli) |
|---|---|---|
| İç Anadolu | `st_4` + Kıdem ≥ 15 | gün 1–2 |
| Karadeniz | `st_7` + Kıdem ≥ 25 | gün 3–6 |
| Akdeniz | `st_9` + Kıdem ≥ 38 | gün 8–14 |
| Ege | `st_11` + Kıdem ≥ 50 | gün 20–35 |
| Marmara | `st_14` + Kıdem ≥ 62 | gün 40–70 |
| Final | `st_16` | gün 50–80 |

*(Eşikler, hedef günleri yakalayacak biçimde kalibre edilecek **başlangıç değerleridir**; yukarıdaki R örnekleriyle birlikte oku.)* Bu, hikâyeyi *ilk haftadan* **ilk 2–3 aya** yayar; "orta vade boşluğu"nu (B-06, Han ≈ gün 50–100) dolduran seviye-dışı bir hedef olur. **Dikkat:** D1–D7 için ilk üç bölge hâlâ ilk haftada açıktır (kanca korunur).

**Kapı bütçesi formülü (eşya kapısı için) [Ö]:** `N = hedefDakika × 60 / eylemSüresiSn`. Örnek: tier-3 *Demir Cevheri* (6,2 sn): 30 dk'lık bir tören kapısı = **≈ 290 cevher** (veya 145 külçe + dökümü). Eşya kapısı kapı süresinin ≤ %25'ini, geri kalanı hikâye + Kıdem kapatsın; kapı *miktarı* tier merdiveniyle (§4.3) **birlikte** ölçeklensin (bugün: 24 eşya, ≈ 0,4 bin akçe = ihmal edilebilir).

#### 7.6.3 Bölge şablonu — 6 vuruş

1. **Varış:** manzara + ilk NPC + *yerel bir dert* (kanca).
2. **Yetkinlik:** bölgenin yeni fiilini oynatan 1 görev (tür 2/3/6).
3. **Tehdit:** yerel düşman/boss — **savaş ve savaşsız çözüm** (düşman başına `peacefulItemId` zorunlu; bugün `enemy_hayalet_korsan`'da yok → E-10).
4. **Dönüm:** sürpriz/ikilem (kalıcı karar bölgelerinde *Karar*).
5. **Yankı:** önceki bölgenin bir kararına tepki (7.7).
6. **Çıkış anahtarı:** sonraki bölgeyi/bölgesel mülkü açan tören.

**Bölge başı üretim bütçesi (asgari) [Ö — hipotez]:**

| Kalem | Adet |
|---|---|
| Yazı | ana adım 4–5 (1,5–2,5 bin kelime) · yan görev 3 (≈ 750) · NPC başına 2 kalp olayı (≈ 1.500) · 15 damla · 12 vinyet |
| Mekanik | 2 yeni toplama eylemi · 3–4 tarif · 1 yeni eşya sınıfı · 1 yerel pazar bolluk/kıtlık çifti · 1 mevsim olayı |
| Düşman | 1 bölge düşmanı + 1 boss (savaş + barış) |
| Sanat | 1 bölge haritası · 3 arka plan (gün/akşam/gece) × 2 mevsim · 12 düğüm simgesi · 3 NPC portre seti (3 mimik) · 1 boss spritesı · ≈ 10 eşya simgesi |
| Ses | 1 müzik döngüsü + 1 ambiyans (§11) |
| Tahmin | **≈ 3–4 hafta** (1 geliştirici + 1 sanatçı; yazar ayrı) — doğrulanmamış hipotez |

#### 7.6.4 Kilitli bölgenin arayüzü: merak üret, duvar çarpma

- Kilitli bölge **siluet + söylenti + kapı sebebi** gösterir ("Kıdem 38 gerekli — Ahilik'i zanaat, pazar ve han hizmetleri besler"); boş kutu veya yalnız kilit simgesi değil.
- Kapı ilerlemesi (halka) görünür; **≥ %70'te "yaklaşıyorsun"** mikro ödülü (söylenti damlası).
- Kapı beklerken **başka hedef** her zaman açık (§4.7 duvar politikaları W1–W8).
- Bir bölge açıldığında **kutlama ≤ 3 sn** (kilit animasyonu + bölge adı + 1 satır söylenti) — idle'da uzun sinematik yerine kısa, tekrar edilebilir bir an.

---

### 7.7 Kalıcı kararlar ve sonlar: "karar = dünya değişikliği"

**Bugün [P]** (`story_quest_models.dart` · `permanentChoices`): 3 karar × 3 seçenek; her seçenek yalnız bir **özellik puanı**, bir **sabit bonus** (savaş / zanaat hızı / pazar kârı), altın ve bir eşya veriyor; sonlar ek olarak **+10 ★**.

| Karar | Seçenek (özellik) | Bugünkü etki |
|---|---|---|
| **1 · Kuzeye Açılan Kapı** (`st_7`, Ankara) | Köylülerle köprüyü onar (Merhamet) | zanaat hızı +%8, 180 akçe |
| | Eşkıya Beyiyle gizli anlaşma (Kurnazlık) | pazar kârı +%8, 320 akçe |
| | Geçidi kılıçla aç (Yiğitlik) | savaş +4, Çelik Kılıç, 200 akçe |
| **2 · Kaptan Eleni ve Deniz İttifakı** (`st_14`, Aydın) | Özgür denizciler (Merhamet) | zanaat +%12, 280 akçe |
| | Ege gölge limanları (Kurnazlık) | pazar +%12, 520 akçe |
| | Kadim harita (**Hikmet**) | zanaat +%6 · pazar +%6, Nazar Tılsımı, 360 akçe |
| **3 · Payitahtın Altıncı Mührü** (`st_16`, İstanbul) | Özgür Anadolu Loncaları (Merhamet) | zanaat +%15, **+10 ★**, Ebedi İksir |
| | Altın Kervan İmparatorluğu (Kurnazlık) | pazar +%15, **+10 ★**, Sırma Kaftan |
| | Kadim Mührün Muhafızı (Yiğitlik) | savaş +10, **+10 ★**, Karaçelik Miğfer |

**Teşhis (E-03):** üç karar da aslında "**hangi pasif bonusu istiyorsun?**" menüsü. Kalıcı karar vaadinin üç şartı — *görünür dünya değişikliği, kişi tepkisi, sonraki bölümde yankı* — hiçbirinde sağlanmıyor. (Avellone'un yan görevler de dâhil her göreve tepkisellik koyma ilkesi ve GreedFall'ın "her seçim ağaçta bir düğüm" yaklaşımı için bkz. §7.3 **[W]**.)

#### 7.7.1 Dört kanallı sonuç tasarımı **[Ö]**

Her seçenek **dört kanaldan en az üçünde** iz bıraksın: (1) **Dünya** (haritada/rotada/pazarda görünür değişim), (2) **NPC** (ilişki tavanı/açılışı, yeni karakter), (3) **Sistem** (küçük, *yatay* bir mekanik — yüzde bonus değil), (4) **Yankı** (sonraki bölümde bayrağı okuyan sahne). Aşağıdaki tablo, mevcut 9 seçenek için çalışan bir ilk taslaktır; her hücre gerçek içeriğe dönüşebilecek kadar somut:

| Seçenek | Dünya (görünür) | NPC / ilişki | Yankı (sonraki sahne) |
|---|---|---|---|
| **K1 · Köprü** (Merhamet) | "Bozkır Köprüsü" haritada; **Ankara↔Samsun rotası kısalır** (≈ −%15 km); köprü başında *Köylü Pazarı* (günde 1 ucuz erzak) | Sofçu Selma +; Ahî Baba memnun | Bölüm 5: köylüler kıyı donanmasına erzak yollar; Özgür Loncalar sonunda köprüde şenlik |
| **K1 · Gizli anlaşma** (Kurnazlık) | **Gölge Pazarı** düğümü (kaçak mal ucuz; rastgele "denetim/vergi" olayı); yolda eşkıya olayı azalır | Ahî Baba ilişki **tavanı Tanıdık** (güvenmez); Eşkıya Beyi yan karakter | Bölüm 6: Matteo anlaşmayı bilir → ek sahne + sınama; "Altın Kervan" sonuna doğal köprü |
| **K1 · Kılıç** (Yiğitlik) | **Bozkır Karakolu** (nöbet düğümü; savaş XP bonusu) | köylüler çekingen (tavan Dost); karakol komutanı yeni NPC | Eşkıya Beyi sonradan **boss** (savaş **veya** barış) olarak döner; "Kadim Muhafız" sonuna uyum |
| **K2 · Özgür denizciler** (Merhamet) | *Özgür Liman* rozeti: liman düğümlerinde kadırga **%5 hız**, liman hizmeti indirimi | Eleni'nin ilişki yolu açılır; Yorgo müttefik | Final: donanma Boğaz'da yardım eder; Özgür Loncalar sonunda gemiler selam durur |
| **K2 · Gölge limanlar** (Kurnazlık) | **Gölge İskele:** her Ege limanında kaçak pazar (alış −%10; "Boğaz gümrüğü" olay riski) | Matteo ile *ortak* (ya da rakip) ilişkisi | Final: Konsey ağında "iç adam" olarak tanınırsın → Altın Kervan sonunda ek seçenek |
| **K2 · Kadim harita** (Hikmet) | Haritada **7 gizli işaret** (keşif görevi, Seyahatname sayfaları) | bilge bir NPC (belgedeki Behram/Kerem tipi) açılır | Final: Kadim Muhafız yolunda **Hikmet kapılı ek diyalog seçeneği** |
| **K3 · Özgür Loncalar** (Merhamet) | Her şehirde **Lonca Meydanı** (kozmetik); haftalık *Lonca Şenliği* | Ahî NPC'lerin ilişkisi +; Lonca Defteri | **Epilog Defteri:** haftalık *Lonca Kontratları* |
| **K3 · Altın Kervan** (Kurnazlık) | **Konsey Hanı** merkezi; mevcut *Kâhya Filosu*'na ek slot | Matteo ortaklığı | **Epilog Defteri:** *Ticaret Kontratları* (tür 6) |
| **K3 · Kadim Muhafız** (Yiğitlik) | **Mühür Odası** (Han'da): *Kadim Taş Bekçi* karşılaşması (`enemy_kadim_tas_bekci` **zaten tanımlı ama hikâyede kullanılmıyor** **[P]**; barışçıl çözümü: 2 demir külçe) | Murad'ın mektupları açılır | **Epilog Defteri:** haftalık *Nöbet* (boss/barışçıl çözüm) |

*Kodla ilişki:* `permanentStoryDecisions` zaten *karar → seçenek* sözlüğü; "dünya" etkisi için ek olarak (a) `setFlag`/`unlockNode`/rota yaması (§7.8 `patches`), (b) NPC `lines[].when:[decision]` (§7.5) ve (c) bayrak okuyan sahneler yeter — yeni sistem gerekmez, **içerik ve şema** gerekir (**T32**).

#### 7.7.2 Modüler epilog

27 kombinasyon (3×3×3) için 27 ayrı final yazmak yerine **sahne modülleri**: 1 *son slaydı* (3 çeşit) + 1 slayt/karar (3+3 çeşit) + 1 *ilişki slaydı* (eş / can dostu / yalnız: ≈ 4 çeşit) + 1 *köken slaydı* (3 çeşit) → 6 slayt × ≈ 80 kelime = **≈ 480 kelimelik kişisel epilog**, toplam havuz ≈ 16–20 slayt (≈ 1,6 bin kelime). Oyuncu "benim hikâyem" hissini alır; yazı maliyeti kombinatoryal değil **toplamsal**.

#### 7.7.3 Köken = hikâye açılışı **[P → Ö]**

Kodda 3 köken var (*Demirci Çırağı · Genç Kervancı · Gezgin Şifacı*): bugün yalnız +50 XP ve küçük bir başlangıç eşyası/altın veriyor (`createCharacter`, `game_engine.dart:357-380`). Hikâye belgesi ise Murad'ı "**kökenine göre** eski ustan veya ağabeyin" diye tanımlıyor — **uygulanmamış**: `st_1` herkes için aynı. Öneri: 3 giriş varyantı (≈ 150 kelime ×3) + sonraki bölümlerde 1'er köken satırı + köken epilog slaydı. Maliyet düşük, "bu benim hikâyem" etkisi yüksek.

#### 7.7.4 Hikâye ile Miras (prestij) ilişkisi **[Ö]**

- **Bayraklar ve kararlar Miras'ta kalır;** "hikâye tamamlandı" sıfırlanmaz (yeniden öğütmek zaten ağır: §4.6).
- Her Miras *yeni bir köken seçimi* ve **"Çırak'ın İlk Yolu"** adlı kısa bir ek zincir (3 adım, ana hikâyeyi tekrarlamadan) açar; Çırak devri önerisiyle (§4.6 #1) örtüşür: sen Usta'sın, Çırak yeni yola çıkıyor — **Murad'ın hikâyesinin simetrisi** (ustan sana yol bırakmıştı; sen de ardılına).
- Epilog Defteri (üç son için üç haftalık kontrat seti) Miras'tan sonra da çalışır; DLC kancaları (§7.8) bu bayraklardan beslenir.

#### 7.7.5 ★ çelişkisinin çözümü (E-09 — açık karar #1)

| Seçenek | Ne yapar | Artı | Eksi |
|---|---|---|---|
| **A (öneri):** hikâye ★ vermez | Sonlar **Yadigâr** (kozmetik + unvan) ve **Mühür Parçası** (Han/Konak'ta sergilenen koleksiyon) verir | GDD kırmızı çizgisi korunur; Han ≈ gün 50–100 hedefi bozulmaz (§4.6) | Oyuncu "+10 ★" tatminini görmez — yadigârın görsel ağırlığı bunu telafi etmeli |
| **B:** ★ verilsin ama **"mühürlü"** | ★ ilk Miras'ta açılır | ★ ödülü kalır; hız bozulmaz | "Neden verilmedi?" sürtünmesi; karmaşık |
| **C:** GDD'yi gevşet | "★ yalnız Miras + ana hikâye finali" | uygulama kodu zaten böyle | Han hedefi ≈ 10 ★ daha erken (≈ 2 haftalık fark); "★ satılmaz" ilkesi dışı risk yok ama anlam bulanır |

Önerim **A**; hangisi seçilirse **belge ve kod tek anda güncellenmeli** (T21) ve lint L12 kuralı yazılmalı.

---

### 7.8 DLC sistemi: tasarım, paket mimarisi ve ana oyuna bağlama

> **Tek cümle:** DLC = *veri paketi* (JSON + varlıklar) + gerekiyorsa **uygulamada önceden hazır duran mekanik modülü**; paket çekirdeğe yalnız **ad alanlı kimlikler** ve **bildirimsel yamalar** ile bağlanır; kapalıyken oyun çökmez, ilerleme kaybolmaz.

#### 7.8.1 Bugünkü durum [P]

- `ContentRegistry` sınıf yorumu "Core + DLC + Aylık Etkinlik JSON paketlerini birleştiren" diyor; ama fabrika **tek bir JSON seti** okuyor ve her tipi `{ for (j in list) j['id']: … }` ile haritaya basıyor → **aynı kimlik iki kez gelirse sessizce "son yazan kazanır"**. Çakışma denetimi yok (`content_registry.dart`).
- `manifest.json`: `packId, packType, schemaVersion:1, contentVersion, titleKey, dataFiles`. `dataFiles` listesi `enemies.json` ve `regions_world.json`'u **anmıyor** — manifest bile gerçekte yüklenenle uyuşmuyor (A-08).
- `StoryCatalog.plannedDlcPacks`: **3** kayıt, `installed` hep `false`; belgedeki **4.** DLC (Kızıl Krater) kodda yok.
- Hikâye ilerlemesi liste indeksi (E-07), hikâye ve katalog Dart sabiti (A-07) → *DLC bu yapıyla eklenemez*.
- **Olumlu:** içerik büyük ölçüde JSON'a taşınmış (items, actions, recipes, nodes, routes, properties, npcs, enemies), çalışma zamanı saf Dart (`anatolia_core`) → bir paket yükleyici yazmak mümkün ve testlenebilir.

#### 7.8.2 Yedi tasarım ilkesi **[Ö]**

1. **Taban oyun kendi başına tam:** hikâye bitişi, 6 bölge ve ★ ekonomisi DLC gerektirmez.
2. **DLC taban oyunun *eksiğini kapatmaz*, üstüne ekler.** Bugün zanaat içeriği Lv 24'te bitiyor (B-03); bunu "DLC satmak için" açık bırakmak hem etik hem itibar riski. Önce taban boşluklar kapanır (T06/T07).
3. **Yatay genişleme:** yeni bölge, hikâye, NPC, mekân, eşya sınıfı — **dikey güç değil.** DLC eşyaları taban oyunun global üst sınırları içinde (§4.5); DLC'siz oyuncu zayıf kalmaz. Kırmızı çizgiler aynen geçerli: ★/XP/altın satılmaz, gacha yok (§6.1).
4. **Kapalı DLC = çökmez + veri kaybolmaz** (7.8.6).
5. **Kod indirilmez, veri indirilir.** Yeni bir *fiil* (kanıt panosu, bahçe…) gerektiren DLC için mekanik modülü **uygulama güncellemesiyle önceden** gelir (özellik bayrağıyla kapalı); paket onu parametrelerle açar. *Veri-DLC* (yeni bölge/hikâye, mevcut fiillerle) ile *mekanik-DLC* (yeni modül) maliyet olarak çok farklıdır — planı buna göre kur.
6. **Her DLC'nin ücretsiz bir teaser'ı** (dene–sonra–al, §6.4) ve ana oyundan **bir kancası** olur.
7. **Fiyat çapası:** tür örneğinde Melvor Idle DLC'si $4,99, tüm-DLC paketi $24,96 ([Game Developer](https://www.gamedeveloper.com/press-release/melvor-idle-throne-of-the-herald-dlc-launches-today), [SteamDB paketi](https://steamdb.info/bundle/30301)) **[W]**; bizim fiyat kararı §6.2/§13.2'de.

#### 7.8.3 Paket anatomisi ve manifest v2 **[Ö]**

```
content/
  core/                              # taban oyun (bugün)
  packs/
    dlc_karadeniz_golgesi/
      manifest.json
      items.json  actions_gather.json  recipes.json  nodes.json  routes.json
      npcs.json   enemies.json         properties.json  regions.json
      quests/*.json   scenes/*.json   drips.json   hooks.json   patches.json
      localization/tr.json
      art/    (sprite sayfaları, portreler, harita, döşeme)        # varlık paketi
      audio/  (müzik, ambiyans, SFX)
```

```json
{
  "packId": "dlc_karadeniz_golgesi",
  "packType": "dlc",
  "schemaVersion": 2,
  "contentVersion": "1.0.0",
  "namespace": "krdn",
  "requires": { "core": ">=0.4.0 <0.6.0", "packs": [] },
  "conflicts": [],
  "entitlementId": "dlc.karadeniz_golgesi",
  "dataFiles": ["items.json", "actions_gather.json", "recipes.json", "nodes.json", "routes.json",
                "npcs.json", "enemies.json", "properties.json", "regions.json"],
  "storyFiles": ["quests/", "scenes/", "drips.json", "hooks.json", "patches.json"],
  "localeFiles": { "tr": "localization/tr.json" },
  "assets": { "root": "art/", "audioRoot": "audio/", "delivery": "bundled", "sizeBytes": 18400000 },
  "ui": { "titleKey": "krdn.pack.title", "teaserKey": "krdn.pack.teaser", "accent": "#5C7C6E" },
  "preview": { "questId": "q.krdn.teaser", "node": "node_sinop" },
  "contentHash": "sha256-…"
}
```

| Alan | Neden var |
|---|---|
| `namespace` | Tüm kimliklerin zorunlu öneki (7.8.4); çakışmayı yapısal olarak engeller |
| `requires` / `conflicts` | Çekirdek sürüm aralığı ve paket bağımlılıkları; uyumsuzsa paket **yüklenmez** (çökmez) |
| `entitlementId` | Mağaza ürününe eşleme (7.8.8) |
| `assets.delivery` | `bundled` · `deferred` · `assetPack` · `cdn` (7.8.7) — **içeriği değiştirmeden** dağıtım yolu değişebilsin |
| `preview` | Teaser görevi ve giriş düğümü (7.8.9) |
| `contentHash` | Bütünlük (özellikle CDN yolunda zorunlu) |

#### 7.8.4 Kimlik ad alanı, yamalar ve birleştirme algoritması **[Ö]**

**Kimlik kuralı:** `<tür>_<ns>_<ad>` — örn. `item_krdn_gumus_fener`, `node_krdn_trabzon`, `npc_krdn_muhtar`, `enemy_krdn_obur`, `q.krdn.giris`. Tür öneki korunur (bugünkü kodun önek varsayımları bozulmaz); `ns` 3–6 küçük harf. **Çekirdek kimlikler asla yeniden adlandırılmaz/yeniden kullanılmaz;** kaldırılan içerik `deprecated:true, replacedBy:…` ile işaretlenir. Yerelleştirme anahtarları `ns.` önekli (`krdn.item.gumus_fener.name`).

**Birleştirme (saf Dart, `anatolia_core`):**

```dart
ContentRegistry loadWithPacks(ContentRegistry core, List<PackBundle> bundles, Set<String> owned) {
  final candidates = bundles.where((b) =>
      b.manifest.isCompatibleWith(core.version) && owned.contains(b.manifest.entitlementId));
  final ordered = topoSortByRequires(candidates);              // döngü = hata
  final reg = core.toBuilder();
  for (final b in ordered) {
    final m = b.manifest;
    for (final def in b.allDefs) {                             // items, actions, recipes, nodes, npcs…
      if (!def.id.startsWith('${def.kind}_${m.namespace}_')) {
        throw PackError.namespace(m.packId, def.id);           // ad alanı zorunlu
      }
      if (reg.has(def.id)) throw PackError.collision(m.packId, def.id);  // "son yazan kazanır" YOK
    }
    reg.addAll(b.defs);
    reg.applyPatches(b.patches, allowed: kAllowedPatchOps);    // yalnız aşağıdaki kapalı küme
    reg.addStrings(b.locale, requirePrefix: '${m.namespace}.');
  }
  return reg.build();                                          // yükleme sonrası değişmez
}
```

**Hata politikası:** *debug/CI* → istisna (yüksek sesle); *release* → o paketi **atla**, günlüğe yaz, oyuncuya "paket yüklenemedi" göster; **asla çökme**. CI'da çekirdek + **tüm paketler birlikte** yüklenip çakışma/ad alanı/lint kontrolü yapılır (T09).

**`patches.json` — kapalı işlem kümesi** (DLC çekirdeğin sayısal dengesini değiştiremez, yalnız *ekleyebilir*):

| İşlem | Ne ekler | Yasak |
|---|---|---|
| `addBonusDrop` | çekirdek bir eyleme *DLC eşyası* düşme olasılığı (yalnız DLC bölgesinde/isteğe bağlı) | çekirdek eşya olasılığını değiştirmek |
| `addNpcLine` | çekirdek NPC'ye koşullu satır (örn. DLC sahibine ipucu) | mevcut satırı silmek/ezmek |
| `addRoute` | çekirdek düğümden DLC düğümüne rota | çekirdek rotayı değiştirmek |
| `addMarketMultiplier` | DLC düğümü/kategori çarpanı | çekirdek çarpanlarını değiştirmek |
| `addStoryHook` | görev sunumu/teaser (7.8.5) | ana hikâye adımını silmek/yeniden sıralamak |

#### 7.8.5 Ana oyuna bağlama — yedi "kanca" **[Ö]**

| # | Kanca | Nasıl çalışır | Sahip olmayanda ne görünür |
|---|---|---|---|
| 1 | **Harita** (`mapLink`) | çekirdek düğümden DLC düğümüne rota + `visibleWhen` bayrağı | kapı siluet + söylenti ("Zigana'dan haber yok…") |
| 2 | **Hikâye** (`questOffer`) | çekirdek bir NPC, DLC görevini **ek teklif** olarak sunar | aynı NPC'den *teaser satırı* + tek seferlik teaser görevi (7.8.9) |
| 3 | **NPC satırı** (`npcLine`) | `when:[packOwned]` veya karar/bayrak koşulu | satır görünmez |
| 4 | **Eşya** (`addBonusDrop`) | DLC eşyası yalnız DLC içeriğinde veya isteğe bağlı nadir düşüş; **çekirdek içerik hiçbir DLC eşyasını şart koşmaz** | etkisiz |
| 5 | **Mekanik modülü** | çekirdekte özellik bayrağıyla *kapalı* modül (ışık-buff'ı, parsel, kanıt panosu) → paket parametreyi verir | modül hiç yüklenmez |
| 6 | **Mülk** (`properties.json`) | DLC mülkü (örn. Sisli Yayla Hanı) — ★/altın gideri | listede görünmez |
| 7 | **Arayüz girişi** (`ui.entries`) | menüde sekme/düğme; `visibleWhen: packOwned` | menüde yok |

> **Karar-yankısı örneği (en güçlü kanca):** DLC, *çekirdekte verilen bir kararı* okur. Örneğin Şahmaran DLC'si `peacefulClears[enemy_sahmaran_muhafiz] > 0` koşulunu kullanabilir — oyuncu taban oyunda Muhafız'ı **barışçıl** aştıysa Şahmaran halkının güveni yüksek başlar, **savaşla** aştıysa düşük başlar (`peacefulClears`/`enemyKills` zaten tutuluyor **[P]**: `game_engine.dart:538, 1130`). Satın alan oyuncu eski kararının "geri geldiğini" görür — DLC bir ek değil, **hikâyenin devamı** gibi hisseder.

`hooks.json` örneği:

```json
[
  { "type": "mapLink", "from": "node_sinop", "to": "node_krdn_trabzon", "distanceKm": 340,
    "encounterIntervalKm": 15, "visibleWhen": [{ "flag": "story.st_7.done" }] },
  { "type": "questOffer", "giver": "npc_karadeniz_temel", "quest": "q.krdn.giris",
    "when": [{ "flag": "story.st_9.done" }, { "skillLevel": ["ahilik", ">=", 45] }],
    "teaserIfNotOwned": "sc.krdn.teaser.temel" },
  { "type": "npcLine", "npc": "npc_karadeniz_zeynep",
    "line": { "id": "krdn_l1", "priority": 70, "when": [{ "packOwned": "dlc_karadeniz_golgesi" }], "text": "krdn.npc.zeynep.l1" } }
]
```

#### 7.8.6 Kayıt uyumu: sekiz kural **[Ö]**

| # | Kural | Neden |
|---|---|---|
| R1 | Kayıtta `saveSchemaVersion` + `packs: { <packId>: { contentVersion, state } }`; paket durumu çekirdek alanlardan **ayrı** | paket eklenip çıkarılınca çekirdek bozulmaz |
| R2 | **Bilinmeyen kimlik silinmez:** envanterde/ilerlemede "?" ile korunur, paket dönünce çözülür | iade/kaldırma/yeniden yükleme senaryosu |
| R3 | Oyuncu pakete ait düğümdeyken paket yoksa → en yakın **çekirdek düğüme** taşı + bilgi mesajı | `currentNodeId` geçersiz kalmasın |
| R4 | Görev/hikâye ilerlemesi **kimlikle** (`completedStepIds`, `activeQuests{id:state}`); liste indeksi **yok** | E-07 |
| R5 | Kimlik **asla yeniden kullanılmaz/yeniden adlandırılmaz** | eski kayıtların anlamı korunur |
| R6 | Her paket sürümü için `migrate(from→to)` (saf fonksiyon, birim testli) | güncelleme güvenli |
| R7 | DLC çekirdek ekonomiye **sızmaz** (ör. DLC'de ★/altın üretimi çekirdek tabloları bozmaz) | denge, kırmızı çizgi |
| R8 | **Sahiplik kayıtta tutulmaz;** her açılışta hak servisinden doğrulanır | kayıt dosyası paylaşarak DLC açma |

#### 7.8.7 Dağıtım: paket cihaza nasıl ulaşır?

| # | Yol | Nasıl | Artı | Eksi / risk | Ne zaman |
|---|---|---|---|---|---|
| A | **Paketli + hak kilidi** (`bundled`) | JSON + varlıklar uygulamanın içinde; hak servisi açar | en basit, çevrimdışı çalışır; ilk 1–2 DLC için yeterli | uygulama boyutu büyür; kilit istemci tarafı (korsan kolay) | **İlk aşama** |
| B | **Flutter deferred components** | Resmî belge **yalnız Android ve web**'i kapsıyor; wiki "Dart kodu olmayan, yalnız varlık içeren" bileşenlerden söz ediyor ([belge](https://docs.flutter.dev/perf/deferred-components), [wiki](https://flutter.googlesource.com/mirrors/flutter/+/a1a33e63b911bfe0b58dc1b2710f6eddb2cb6e4e/docs/unsorted_wiki/Deferred-Components.md)) **[W]** | mağaza dağıtımlı, resmî | **iOS yok**; varlık-yalnız akışın Play Asset Delivery'ye nasıl eşlendiği belgede ayrıntılı değil **[?]** | Android/web yapıları |
| C | **Eklentiler:** `asset_delivery`, `store_asset_packs` | Play Asset Delivery (Android) + Apple On-Demand Resources / Background Assets (iOS), tek Dart API ([asset_delivery](https://pub.dev/packages/asset_delivery), [store_asset_packs](https://pub.dev/packages/store_asset_packs)) **[W]** | iki mağazada mağaza dağıtımı | **3. taraf**, bakım/sürüm doğrulanmalı; iOS'ta Xcode'da etiketleme gerekir; ODR yalnız varlık taşır, kod değil **[W: blog]** | boyut sınırına yaklaşınca |
| D | **Kendi CDN'in** (imzalı zip) | uygulama indirir, `packs/<id>/<ver>/` altına açar; SHA-256 + imza doğrular | tam kontrol; mağaza dışı hızlı yama | altyapı + güvenlik işi; **yalnız veri/varlık indir, çalıştırılabilir kod değil** — mağaza politikalarını güncel metinden doğrula **[?]** | büyük/sık güncellenen paketler |
| E | **Steam DLC** | Steam'de ayrı uygulama/paket + Steamworks hak sorgusu | Steam kitlesi; "DLC" algısı doğal (Melvor örneği **[W]**) | Flutter masaüstü + Steamworks entegrasyonu ayrı iş **[?]** | Steam çıkışı (§3.5) |

**Öneri [Ö]:** **Aşama 1 = A** (`delivery:"bundled"`; DLC #1 küçük tutulur). Paketleri **taşınabilir** yaz: varlık yolları paket köküne göreli, tek bir `PackSource` arayüzü (`BundledSource`, `FileSource`, `AssetPackSource`) — dağıtım yolu değişirse **içerik değişmez**. Mağaza boyut sınırlarına yaklaşınca C (veya Android'de B) devreye girer; sınırların güncel değerini o zaman doğrula **[?]**.

#### 7.8.8 Satın alma ve hak (entitlement) katmanı **[Ö]**

```dart
abstract class EntitlementService {
  Set<String> get owned;                    // 'golden_seal', 'dlc_karadeniz_golgesi', 'bundle_all_dlc'
  Stream<Set<String>> get changes;
  Future<void> restore();                   // "Satın alımları geri yükle" (mağaza zorunluluğu)
  Future<PurchaseResult> buy(String productId);
}
```

- **Uygulamalar:** `StoreEntitlements` (mağaza IAP), `SteamEntitlements`, `DevEntitlements` (yalnız geliştirme: hepsi açık; **release derlemesine girmesin** — bugünkü "test kısayolları üretim kodunda" hatasının (A-01) tekrarı olmasın).
- **Çevrimdışı:** son doğrulanmış küme + zaman damgası önbellekte; kısa bir tolerans süresi (ör. 14–30 gün **[Ö]**) boyunca açık kalır.
- **İade/iptal:** paket **kilitlenir ama `packState` korunur** (R2); yeniden satın alınca kaldığı yerden devam.
- **Paket ürünü ("Tüm DLC"):** tek ürün → alt ürünleri sahiplik kümesine genişletir; fiyat çapası için 7.8.2/7.
- **Test:** hak servisi **sahte** ile başlatılıp "sahip / sahip değil" iki profilde uçtan uca koşturulur.

#### 7.8.9 "Dene–sonra–al" teaser tasarımı **[Ö]**

- **Ücretsiz, kapıda başlar:** ana oyundaki bir NPC (örn. Reis Temel) "Sinop'tan gelen kervan…" der; 3 sahne + 1 küçük karar + 1 küçük **kozmetik** ödül, **≤ 6–8 dk**.
- **Cliffhanger + tek CTA:** son sahnede "Mağazada gör" (modal değil, tek seferlik); "Sonra" → Seyahatname'de **"Bekleyen davet"** olarak kalır (kaybolmaz).
- **Karar yankısı:** teaser'daki seçim satın alınca DLC'de okunur (kaldığı yerden devam).
- **FOMO yok:** sayaç yok; DLC satışa çıkmadan teaser **yayınlanmaz**.
- **Ölçüm:** teaser tamamlama %, teaser→mağaza tık %, tık→satın alma % (§5.8, §6.7). Dönüşüm hedefi kapı eşikleriyle (§6.7).

#### 7.8.10 Üretim hattı, bütçe ve sıra

**Bir DLC'nin asgari dikey dilimi [Ö — hipotez]:**

| Kalem | Adet |
|---|---|
| Bölge | 6–9 düğüm · 1 bölge haritası · 3 arka plan (gün/akşam/gece) × 2 mevsim |
| Hikâye | 10–12 ana adım (≈ 6–8 bin kelime) · 8–10 yan görev (≈ 2–2,5 bin) · 1 NPC × 3 kalp olayı (≈ 0,9 bin) · 60 damla · 30 vinyet → **≈ 12–14 bin kelime** |
| Mekanik | 1 modül (yeni fiil) *veya* yok |
| İçerik | 8–12 eşya (3 imza) · 6–8 tarif · 3–4 eylem · 3 düşman + 1 boss (savaş **ve** barış) · 1 mülk |
| Kadro | 4–6 NPC (1 evlenebilir/can dostu) |
| Sanat/ses | 60–90 varlık · 2 müzik + 1 ambiyans + ≈ 10 SFX |
| Kalite | sahip/değil iki profilde uçtan uca test · kayıt gidiş-dönüş · `balance_sim` senaryosu |
| **Süre** | **≈ 6–10 hafta** (1 geliştirici + 1 sanatçı + kısmi yazar); **ilk DLC en uzun** (altyapı dâhil). 4 DLC ≈ 12–18 ay **[Ö, doğrulanmamış]** |

**Önerilen sıra (belgedeki sıra: Karadeniz → Krater → İstanbul → Şahmaran):**

| Sıra | DLC | Gerekçe |
|---|---|---|
| **1** | **Karadeniz'in Gölgesi** | en ucuz modül (mevcut zamanlı-buff altyapısı), en güçlü atmosfer/pazarlama görseli, taban hikâye Bölüm 3 ile doğal komşuluk |
| **2** | **Şahmaran'ın Bahçesi** | taban oyundaki *Muhafız* kararının yankısı (karar-yankısı kancasının vitrin örneği) + yeniden kullanılabilir **parsel modülü** |
| **3** | **İstanbul'un Hayaleti** | final sonrası (Marmara); **en pahalı arayüz** (kanıt panosu) — modül deneyimi biriktikten sonra |
| **4** | **Gökten Düşen: Kızıl Krater** | ton uyumu riski (taban folklor-gerçekçi) + göktaşı takvim etkinlikleriyle (7.9) birlikte planlanabilir |

#### 7.8.11 Dört DLC için tasarım sayfaları

*(Mekân/konsept/imza eşyalar `DUNYA-HIKAYE.md` §2'den **[P]**; "yeni fiil", yapı ve bağlantılar benim önerimdir **[Ö]**.)*

**DLC 1 — Karadeniz'in Gölgesi** *(Gotik folklor & vampir avı)*

| Alan | İçerik |
|---|---|
| Mekân / bant | Trabzon Limanı · Zigana Geçidi · Sarp Manastır · Sisli Yayla **[P]**; hedef bant Lv 55–80 **[Ö]** |
| Yeni fiil | **Sis ve Fener:** gece/sis olaylarında *Fener Yağı* (üretilir; balık/ardıç yağı) yanar → fener varken avlanma/keşif şansı artar, yokken risk; **Köy Sağlığı** barı (ihmal *ceza değil*, yalnız yavaş bozulma). Kod: `activeDrinkBuff` ve `hearthBuffRemainingSec` gibi **mevcut zamanlı-buff altyapısı** üstüne yeni bir "ışık" buff'ı — düşük maliyet |
| Yapı | **I** Solgun Yayla (ilk kurban, Ahî mektubu) · **II** Sarp Manastır (geçmişi çöz; ikilem: yak mı, laneti çöz mü) · **III** **Avcı yolu** (gümüş/ardıç tılsımla savaş) **veya** **Lanet kaldırma** (şifa/zanaat; savaşsız) **[P: iki çözüm]** |
| Kadro | 4–5 NPC: yayla muhtarı · gezgin avcı (yabancı) · manastır kâtibi (**1 evlenebilir aday [P]**) · +1–2 |
| Eşya | *Gümüş Avcı Feneri · Kan Taşı Yüzüğü · Sis Pelerini* **[P]** — yatay etki (yağ verimi, sis olayında kaçınma, kozmetik); **Sisli Yayla Hanı** mülkü (★ gideri) |
| Kanca / teaser | Sinop'tan denizle veya Sivas'tan dağ yoluyla **[P]**; teaser: Samsun'da Reis Temel — "sis içinde yalnız gelen kervan" |
| Işık · palet · ses | soğuk yeşil-mavi + **tek sıcak fener rengi**; fener yarıçapı hem görsel hem mekanik; yağmur/sis parçacıkları; rüzgâr, çan, ağır yaylı (§9, §11) |
| Riskler | korku/vampir → yaş derecelendirme anketi **[?]**; "Obur" folkloru için kaynak/danışman; ağız karikatürü |
| Bütçe | ≈ 12 bin kelime · 70–90 varlık · 8–10 hafta (altyapı dâhil) |

**DLC 2 — Şahmaran'ın Bahçesi** *(mitolojik yeraltı macerası)*

| Alan | İçerik |
|---|---|
| Mekân / bant | Tarsus · Gülek Boğazı · Yılanlı Kanyon · Yeraltı Bahçesi **[P]**; hedef bant Lv 60–85 |
| Yeni fiil | **Yeraltı Bahçesi:** 4–8 parsel, **gerçek-saat** büyüme sayaçları (pasif yan akış ilkesiyle uyumlu), bitkiler şifa/panzehir tariflerine gider; **Güven barı** (Şahmaran halkı) |
| Yapı | **I** Tarsus'ta salgın · **II** Gülek & Kanyon — *taban oyundaki Muhafız kararı yankı verir* (savaş → güven düşük, barış → yüksek) · **III** bahçeye giriş: **diplomasi** (güven yeterli) / **zorla** (boss) / **Lokman'ın imbiği** (zanaat çözümü: Altın İmbik üret) — 3 son |
| Eşya | *Şahmaran'ın Zümrüt Pulu* (kozmetik/koleksiyon) · *Lokman Altın İmbiği* (simya hız bonusu, **cap'li**) **[P]** |
| Kanca / teaser | Mersin–Tarsus; teaser: Baharatçı Selin — "Tarsus'tan gelen hasta kervan" |
| Işık · palet | zümrüt-altın; **üç ışık kaynağı**: biyolüminesans mantar + kristal damar + fener (mağara ışık kuralı §9) |
| Riskler | Şahmaran figürü (yarı kadın/yarı yılan) için kültürel hassasiyet; *yılan korkusu* ayarı (görsel yumuşatma); hastalık teması (güncel çağrışım) **[?]** |
| Bütçe | ≈ 12 bin kelime · 60–80 varlık · 6–8 hafta (parsel modülü dâhil) |

**DLC 3 — İstanbul'un Hayaleti** *(karanlık gerilim & soruşturma)*

| Alan | İçerik |
|---|---|
| Mekân / bant | Yerebatan Sarnıcı · Galata Yeraltı Tünelleri · Terk Edilmiş Tersane · Sisli Haliç **[P]**; Bölüm 6 sonrası |
| Yeni fiil | **Kanıt Panosu + Gece Devriyesi:** *Devriye* yeni bir aktif eylem (idle uyumlu) — her adımda `bonusPool`'dan **ipucu** düşer (**pity ile garantili**, §4.8: soruşturma asla tıkanmaz); oyuncu panoda kartları eşleştirir (çelişki bulma) — *karar kısmı kısa ve idle dışında* |
| Yapı | 3 şüpheli — **taban kadrodan** (Matteo'nun borç defteri, Hancı Kirkor, İpekçi Emine) ve/veya yeni yabancı konsolos; taban NPC'lerle ilişki yansır · son: **insan** (adalet) **veya hayalet** (huzur/ayin) **[P]**; ipucu kalitesi epilog slaydını (7.7.2) değiştirir |
| Kadro | 6 yeni NPC **[P]** · gizli *Galata Yeraltı Hanı* **[P]** |
| Eşya | *Sarnıç Feneri · Hayalet İzi Pelerini · Gölge Hançeri* **[P]** |
| Işık · palet | mavi-mor gece + sarı **yağ kandili/fener** ışığı (gaz lambası değil: GDD'nin Selçuklu–Osmanlı çağına uyum **[P: GDD §0]**); yağmur; sarnıçta su yansıması; Haliç sisi (§9.7) |
| Riskler | **seri cinayet** teması → olgun içerik / derecelendirme **[?]**; şiddet *görsel değil*; tarihî mekân hassasiyeti; **en yüksek arayüz maliyeti** (pano) |
| Bütçe | ≈ 14 bin kelime · 80–100 varlık · 8–10 hafta (modül dâhil) |

**DLC 4 — Gökten Düşen: Kızıl Krater** *(göktaşı & dünya dışı gizem)*

| Alan | İçerik |
|---|---|
| Mekân / bant | Van Gölü kıyısı · Bazalt Geçidi · Kızıl Krater Vadisi · Eski Rasat Kulesi **[P]**; hedef bant Lv 70–95; taban oyunda uzay/yıldız eşyası **yok** **[P]** |
| Yeni fiil | **Rasat:** gece gökyüzü gözlemi (yıldız haritası ekranı) + haftalık **göktaşı yağmuru** takvim olayları (§7.9); Rasat Kulesi kalibrasyonu = *üretim siparişi* (tür 2) → keşif |
| Yapı | **I** düşüş ve ilk keşif · **II** kabile/bilim insanları (taban kadrodan Behram simyacı bağı) · **III** göktaşını **kapat** (Hikmet) / **paylaş** (Merhamet) / **sat** (Kurnazlık) — 3 son |
| Eşya | *Göktaşı Palası · Sema Taşı Kolyesi* ve **1/5.000 ultra nadir "Yabancı Çekirdek"** (Seyahatname'de gizli sayfalar) **[P]** — pity ile garantili (§4.8) |
| Işık · palet | kızıl/bazalt siyahı + soluk turkuaz **kendinden ışıklı (emissive)** parıltı (yalnız bu DLC'nin paleti); gece göğü paralaksı |
| Riskler | **ton uyumu:** taban oyun folklor-gerçekçi → "uzaylı" kelimesi geçmez, **Sema Taşı** belirsiz kalır; bilimsel doğruluk |
| Bütçe | ≈ 10 bin kelime · 60–80 varlık · 6–8 hafta |

#### 7.8.12 DLC kabul kontrol listesi (bitti sayılma ölçütü) **[Ö]**

1. `pack_lint` + `story_lint` (L1–L12) yeşil. 2. **Sahip / sahip değil** iki profilde hikâye uçtan uca (L5). 3. **Kayıt gidiş-dönüş:** paket varken kaydet → yokken yükle → tekrar varken yükle (R1–R6). 4. Hiçbir çekirdek kimlik ezilmedi (çarpışma testi). 5. **Çekirdek içerik DLC eşyası/bayrağı şart koşmuyor.** 6. Güç etkileri global cap'ler içinde (§4.5). 7. ★/XP/altın satışı yok; gacha yok. 8. Teaser var, tek seferlik, FOMO yok. 9. Yerelleştirme anahtarları `ns.` önekli ve eksiksiz. 10. Varlık boyutu bütçesi sınırın altında. 11. Mağaza derecelendirme anketi güncellendi **[?]**. 12. `balance_sim` senaryosu: DLC içeriği XP/sn merdivenine ±%15 (§4.3). 13. Erişilebilirlik: renk körlüğünde fener/sis ayrımı, yazı boyutu. 14. **Geri alma planı:** paketi uzaktan/yamayla devre dışı bırakma yolu (kayıt bozmadan).

---

### 7.9 Etkinlik paketleri ve canlı içerik

- **Zemin [P]:** takvim (1 mevsim = 7 gerçek gün, 1 yıl = 28 gün, 4 büyük bayram) ve "her gerçek takvim ayında güncellemeyle eklenen özel temalı etkinlik/veri paketleri" GDD §7.1'de var; kodda **yok** (`Şenlik Jetonu`, aylık paketler — §1 durum tablosu).
- **Biçim [Ö]:** aynı pakete `packType: "event"` + zaman penceresi; DLC ile **aynı yükleyici** ve aynı lint:

```json
{
  "packId": "evt_bahar_senligi",
  "packType": "event",
  "schemaVersion": 2,
  "namespace": "bhr",
  "contentVersion": "1.0.0",
  "requires": { "core": ">=0.4.0" },
  "window": { "type": "gameCalendar", "season": "spring", "days": [1, 7] },
  "dataFiles": ["items.json"],
  "storyFiles": ["quests/", "scenes/"],
  "localeFiles": { "tr": "localization/tr.json" },
  "rewards": { "kind": "cosmetic_only" }
}
```

- **Pencere türleri:** `gameCalendar` (mevsim/gün), `realCalendar` (ay/tarih), `always`.
- **Kurallar:** ödül **kozmetik/yadigâr/hikâye**, güç yok; kaçırılan etkinlik **Arşiv**'te geri gelir (FOMO yok); etkinlik başına ≈ 1–1,5 bin kelime + 3–6 varlık; Şenlik Jetonu (ileride) yalnız kozmetik mağazasında harcanır.
- **Neden önemli:** etkinlik paketi, DLC altyapısının **ucuz, düzenli kullanımı**dır; her ay çalışan bir yükleme hattı DLC çıkışında "ilk kez denenen" bir sistem olmaktan çıkarır.

---

### 7.10 Hikâye ve DLC iş paketleri (özet; ayrıntı §14)

| ID | Başlık | Kabul ölçütü | Süre **[Ö]** | Bağımlılık |
|---|---|---|---|---|
| **T28** | **Hikâye tıkanıklığını kapat + hikâye lint'i + "hikâyeyi oyna" testi** (E-01) | `rec_tunc_kulce` + eşya tanımı; L1–L6 CI'da; testte **3 sonun üçü de** ayrı ayrı bitiyor | 0,5–1 gün | — **(ilk iş)** |
| **T29** | **İlerlemeyi kimliğe taşı** (E-07) | `completedStepIds`/`activeStepId`; eski kayıt migrasyon testi | 1 gün | T28 |
| **T30** | **Görev motoru v1** (E-04/E-05) | `quests/ scenes/ drips.json`; koşul/etki sözlüğü; ret/sonra semantiği; 12 türden ≥ 6'sı çalışır; mevcut 5 yan görev JSON'da | 3–5 gün | T08, T29 |
| **T31** | **İlişki sistemi v2** (§7.4) | zevk kademeleri, günlük sınır, bozulma, kalp kapıları, NPC programı, koşullu satırlar; aday sayısı kararı | 3–4 gün | T30, T22 |
| **T32** | **Karar sonuçları + modüler epilog** (E-02/E-03) | 9 seçenek × (dünya + NPC + yankı); özellik kapılı seçenekler; L10 yeşil | 3–5 gün + yazı | T30, T31 |
| **T33** | **DLC #1 dikey dilimi** (Karadeniz) | pack v2 + birleştirme testi üstünde: 3 düğüm, 4 adım, ışık-buff'ı, teaser | 2–3 hafta | T09, T30 |

*İlgili mevcut işler:* **T08** (katalog/hikâye JSON'a), **T09** (paket yükleyici/ad alanı), **T21** (belge senkronu — ★, 6/7 bölge, aday sayısı), **T22** (evlilik kuralı ayarı), **T26/T27** (altın gideri, bölgesel arbitraj).

---

<a id="s8"></a>
## 8. Menü tasarımı, geçişler, UI/UX

> **Bu bölümün yöntemi.** Önce *mevcut* arayüz koddan okundu (`main.dart`, `widgets/*`, `pixel_panel.dart`, `kingdom_hub_screen.dart`, `anatolia_palette.dart`) ve sayıldı; sonra **olması gereken** bilgi mimarisi, gezinme, bileşen kiti, geçişler ve yeni ekranlar tarif edildi. **Uygulama çalıştırılmadı**: ekran davranışı kod okunarak çıkarıldı, bu yüzden cihazda doğrulanması gerekenler **[?]** ile işaretli. Üç ölçümü kendim yaptım, sonuçlar §8.3'te (yöntem ve betik adları §15.4'te): (1) yazı tipi dosyasının glif kapsamı ve ızgarası, (2) palet çiftlerinin WCAG kontrast oranları, (3) kaynakta yazı boyutu / dokunma hedefi sayımı.
> Bulgu serisi: **U-01…U-13** (UI/UX). İş paketleri: **T34–T42** (§8.13).

### 8.1 Bugünkü arayüz: nasıl kurulmuş? **[P]**

| Katman | Ne var | Kanıt |
|---|---|---|
| Kabuk | `MaterialApp` → `_ContentBootstrap` (10 JSON yükler, "IDLE ANATOLIA YÜKLENİYOR…" yazar) → `AnatoliaGameShell`. Tüm oyun **`maxWidth: 420`** bir şerit içinde, 4 px çerçeveli; sekmeye göre renk değişimi 220 ms `AnimatedContainer` ile | `main.dart:33-122`, `:446-460` |
| Üst çubuk | ⚙ ayarlar (34×34) · profil portresi + ad · para (`… kr`) · `GÜN n` hapı (**dokununca gizli 1→4→20× test hızı**, A-01) | `main.dart:1466-1560` |
| Tellal bandı + toast | kayan duyuru şeridi; **tek** toast (3 sn, üzerine yazılır) | `main.dart:731`, `:312-319` |
| Gövde | **5 sekme**: MEYDAN · ZANAAT · KARAKTER · PAZAR · HARİTA. `_tab` (int) + `_hubSubView` (`null`/`'han'`/`'combat'`) ile seçilir; sekme içeriği `switch` ile **anında** değişir, tek `_mainScroll` kullanılır | `main.dart:143`, `:487-640` |
| MEYDAN | Kuş bakışı panorama (Lissajous kamera gezisi) + üstte konum plakası + **hikâye hedef şeridi** ("GÖREV: …") + **2×3 kart**: HAN'A GİR · SAVAŞ MEYDANI · GÖREV DEFTERİ · SEYAHATNAME · MASA OYUNLARI · SÖYLENTİ PANOSU; rozetler: `HİKÂYE !`, `GEZGİN ★`, `SAVAŞTA`, `n HAZIR` | `kingdom_hub_screen.dart:139-308` |
| Alt çubuk | 5 sekme, ikon 30 px + 11,5 dp etiket; seçili sekme parlak sarı; her dokunuşta `_hubSubView`, pazar/NPC modalları ve kaydırma sıfırlanır | `main.dart:5499-5557` |
| Katmanlar | **13 ayrı koşullu katman** aynı `Stack` içinde: çevrimdışı özet, ayarlar, profil, NPC detayı, gölgeli tüccar, nadir gezgin, pazar eşyası, hikâye/görev, Seyahatname, diyalog çubuğu, masa oyunları, söylenti panosu, karakter oluşturma | `main.dart:645-720` |
| Bileşenler | `PixelPanel` (parşömen + altın köşebent, `CustomPaint`), `A3PixelButton` (3B kenarlı), `OutlinedPixelText` (iki `Text` üst üste), `A3SpeechBubble` | `widgets/pixel_panel.dart` |
| Tema | `AnatoliaPalette` + **5 "oda atmosferi"** (HAN terakota · ZANAAT zeytin-zümrüt · KARAKTER bordo · PAZAR safran · HARİTA bal-ahşap) | `anatolia_palette.dart:57-118` |
| Ayarlar | 8-bit ses aç/kapa · hareketli panorama aç/kapa · hız 1/2/4× · oto-yemek eşiği %50/75/90 · **HEMEN KAYDET** · **YENİ OYUN** | `main.dart:1231-1422` |

**Güçlü yanlar (korunmalı):** (1) *"Menü bir mekândır"* fikri: panorama + büyük kartlar, yeni oyuncuya "ne yapabilirim" sorusunu tek bakışta cevaplıyor. (2) Sekmelerin **oda ruhu** renkleri — her sekmenin mekânsal kimliği var (han sıcak kırmızı, atölye yeşil, pazar safran). (3) Hikâye hedefinin **her zaman Meydan'ın tepesinde** olması ve spoiler vermemesi. (4) Dış çizgili (outlined) metin: karmaşık arka planda bile okunuyor. (5) Rozet fikri (`HİKÂYE !`, `n HAZIR`) zaten var.

### 8.2 Bulgular (U-serisi)

| ID | Şiddet | Bulgu | Kanıt **[P]** | İş |
|---|---|---|---|---|
| U-01 | **Kritik** | **"YENİ OYUN" onaysız ve kaydı siliyor.** Ayarlar'da `HEMEN KAYDET` ile **yan yana** (8 px aralık) duran düğme doğrudan `SaveStorage.clear()` çağırıyor; onay, bekleme, yedek yok. Kayıt güvenliği zaten zayıf (A-03); tek yanlış dokunuş tüm ilerlemeyi siler. | `main.dart:1396-1411` | **T34** |
| U-02 | **Yüksek** | **Gezinme mimarisi yok.** `Navigator`/rota yığını yerine `_tab` + `_hubSubView` + 13 koşullu katman; birden fazla katman aynı anda açık kalabilir; `PopScope`/geri tuşu işleme **hiç yok** (arama sonucu boş) → Android geri hareketi katmanı kapatmak yerine uygulamadan çıkarabilir **[?: cihazda doğrula]**; odak tuzağı, klavye/gamepad gezintisi, derin bağlantı (bildirimden doğrudan ekrana) imkânsız. | `main.dart:143-155, 645-720`; `grep PopScope\|WillPopScope` = 0 | **T35** |
| U-03 | **Yüksek** | **Yazı tipinde olmayan semboller.** `PixelifySans.ttf` (SHA-256, Google Fonts sürümüyle **birebir aynı**) Türkçe harflerin hepsini içeriyor ama **★ ← → ▶ ◀ ▲ ▼ ▾ ↔ ✕ ✓ ♥ 🔒 🐾** yok → kaynakta ≈ **74 kullanım** (yorumlar dahil) sistem yedek fontuna düşüyor: üslup kopuyor; ★ (Miras Yıldızı) en sık kullanılan para birimi sembolü. Flutter Web'de yedek fontun çalışma anında indirilmesi gerekebilir, çevrimdışıyken kutucuk (tofu) çıkma riski **[?]**. | ölçüm (§8.3-C); `main.dart:3388` (`'🔒 …'`), `:4248` (`'★ …'`) | **T36** |
| U-04 | **Yüksek** | **Türkçe metin hataları.** (a) **27 satırda (29 çağrı)** `toUpperCase()`: Dart bu yöntemin "dilden bağımsız Unicode eşlemesi" kullandığını ve bu yüzden her dilde doğru çalışmadığını söylüyor ([Dart API](https://api.dart.dev/dart-core/String/toUpperCase.html)) → `i`→`I` (doğrusu `İ`): "Mersin hanı" → "MERSIN HANI", oyuncu adı "Selim" → "SELIM". (b) Sayı biçimi `1,234`: Türkçe'de virgül **ondalık** ayraçtır (`1.234` olmalı). (c) Para etiketi `kr`, belgede ise "Akçe/Altın" — oyuncu "kr" ne bilmez. (d) Birçok UI metni Dart içinde sabit (A-15). | `main.dart:606, 1176, 1535, 2240 …` (27 satır); `:388-392` (`_formatNum`) | **T37** |
| U-05 | **Yüksek** | **Metin çok küçük ve kesirli.** 328 sabit `fontSize` değerinin **135'i (%41) ≤ 11 dp**, **231'i (%70) ≤ 12 dp**; yalnız 39'u (%12) ≥ 14 dp. **131'i (%40) kesirli** (8,5 · 9,5 · 10,5 · 11,5 · 12,5 · 13,5 …), 19 farklı boyut var. Yazı tipinin x-yüksekliği `0,45 em` (ölçüm) → 11 dp'de ≈ 5 dp. Piksel yazı tipleri yalnız tasarım boyutunun tam katlarında keskin kalır, kesirli boyutta çizgi kalınlıkları düzensizleşir ([topluluk kaynakları](https://forum.godotengine.org/t/why-pixel-font-blurry-godot-4/735), [ImGui tartışması](https://www.github.com/ocornut/imgui/issues/7433)) **[W: düşük kalite]**. `MediaQuery`/`TextScaler` kullanımı ve kullanıcı yazı boyutu ayarı yok. | `grep fontSize` (§8.3-A) | **T36, T38** |
| U-06 | Orta | **Kontrast.** Toast'lar sistemin ana geri bildirim kanalı; fildişi yazı ✕ zümrüt (**2,48:1**), ✕ altın (**2,21:1**), ✕ mercan (**3,49:1**) → WCAG 4,5:1 eşiğinin altında. Mini etiket (11 dp, dış çizgisiz) `goldDeep` üstünde 4,45:1. Mercan/zümrüt parlaklık oranı **1,41** → kırmızı-yeşil renk körlüğünde ayırt etmek zor. Diğer çiftler geçiyor (§8.3-B). | ölçüm; `main.dart:2941-2955`, `_showToast` çağrıları | **T38** |
| U-07 | Orta | **Dokunma hedefi ve geri bildirim.** 61 `GestureDetector`, **0** `InkWell`/Material düğme: basılı/üzerinde/odak durumu yok, klavye ile etkinleştirilemez, `Semantics`/`semanticLabel` yok (⚙ düğmesi etiketsiz). Bileşen yükseklikleri (hesap): ⚙/profil **34 dp**, ayar aç/kapa düğmesi ≈ **34 dp**, hız/yüzde düğmeleri ≈ **36 dp**, `← MEYDANA DÖN` ≈ **41 dp**; Material önerisi **48 × 48 dp, hedefler arası 8 dp** ([Android erişilebilirlik](https://support.google.com/accessibility/android/answer/7101858)); WCAG 2.2 AA alt sınırı 24×24 CSS px'tir ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum)) — yani **yasal alt sınırı geçiyor, ergonomik öneriyi geçmiyor**. Alt çubuk sekmeleri (≈ 77 × 62 dp) iyi. | `pixel_panel.dart:162-211`, `main.dart:1483-1502, 1315-1339` | **T35, T38** |
| U-08 | Orta | **Bildirim sistemi tek satırlık toast.** Yeni toast eskisini ezer, 3 sn sabit, dokunarak kapanmaz, geçmişi yok; çevrimdışı dönüşte ve zincirleme olaylarda (seviye atlama + ödül + hikâye) mesajlar **kaybolur**. Önem derecesi yalnız renkle verilmiş. | `main.dart:312-319` | **T39** |
| U-09 | Orta | **Sekme geçişi anlık; durum kaybolur.** Tek `_mainScroll` her dokunuşta `jumpTo(0)`; sekmeye dönünce yer kaybolur. Etkin eylemin ilerleme çubuğu kaydırılan içeriğin **içinde** olduğundan aşağı inince görünmez. | `main.dart:5518-5528, 631-637, 1647-1665` | **T35, T40** |
| U-10 | Orta | **420 px şerit.** Tablet, masaüstü ve Steam yapısında oyun ekranın ortasında dar bir sütun; yatay yön ve geniş ekran için yerleşim yok. | `main.dart:448-450` | **T40** |
| U-11 | Orta | **Bilgi hiyerarşisi: 6 eşit kart.** HAN, SAVAŞ, GÖREV, SEYAHATNAME, MASA, SÖYLENTİ aynı boyut ve vurguda; "şimdi yapılacak en iyi şey" belirgin değil. SAVAŞ kartının alt metni sabit (`'7 Düşman · Bölge Bossları'`) — içerik büyüyünce yanlış olur. Etkin görev adı, konum plakasının 11,5 dp'lik alt satırında kesilerek (`…`) gösteriliyor. | `kingdom_hub_screen.dart:178-186, 270-277` | **T40** |
| U-12 | Düşük | **Ayarlar eksik / karışık:** yazı boyutu, hareketi azalt, renk körlüğü, bildirimler, dil, bulut/yedek, gizlilik/rıza yok; "OYUN HIZI" gerçek ayar gibi sunuluyor ama takvim ve denge ölçümünü bozuyor (A-01, A-05). Çevrimdışı özette `take(4)` ile yalnız 4 eşya gösteriliyor, kalanı sessizce düşüyor (§5.3). | `main.dart:1231-1422`, `:861` | **T38, T39** |
| U-13 | Bilgi | **Sembolsüz ve sessiz geri bildirim:** titreşim (haptic) yok; ses yalnız web'de (A-13); düğmelerin bir kısmı `RetroSfx.click()` çağırıyor, bir kısmı (profil, hız hapı…) çağırmıyor — tutarsız. | `main.dart:1505-1507` vs `:1485` | **T38, T18** |

#### 8.2.1 Üç tespitin iki cümlelik özeti (yeni gelen için)

1. **Önce şunu düzelt:** U-01 (YENİ OYUN onayı) bir saatlik iştir ve veri kaybını önler.
2. **Sonra altyapıyı düzelt:** U-02/U-07/U-09 aynı kökten gelir — *tek bir gezinme ve bileşen kitaplığı yok*. Yeni ekranlar (Hüner Ağacı, Defter, Mağaza, Miras) eklenmeden önce kurulmalı; yoksa her yeni ekran 14. katman olur.
3. **Yazı sistemi** (U-03/04/05) küçük görünür ama mağaza puanını etkiler: Türkçe oyunda "SELIM / MERSIN" yazan bir arayüz ilk izlenimde hata gibi okunur.

### 8.3 Ölçüm tabloları (kanıt) **[P, kendi hesabım]**

**A. Yazı boyutları — `lib/` altı 22 dosya**

| Ölçüt | Değer |
|---|---|
| Sayısal `fontSize:` değeri / sabit olmayan | 328 / 3 |
| ≤ 11 dp | 135 (%41,2) |
| ≤ 12 dp | 231 (%70,4) |
| ≥ 14 dp | 39 (%11,9) |
| Kesirli boyut (x,5) | 131 (%39,9) |
| Farklı boyut sayısı | 19 (8,5 … 22) |
| Yazı tipinin ızgara modülüne (em/11) tam oturan | 46 (%14) |

**Yazı tipi ızgarası (ölçüm):** `PixelifySans`'ın harf ilerleme genişlikleri 222 · 404 · 586 · 677 · 767 birim = `n × 90,9 + 40` (n = 2, 4, 6, 7, 8) → **tasarım modülü = em/11** (`1000/11 ≈ 90,9` birim); x-yüksekliği 450, büyük harf yüksekliği 700 birim; `wght` ekseni 400–700 (değişken yazı tipi); proje `FontVariation` kullanmıyor (`grep` = 0) → `w600/w700` isteklerinin gerçek eksene mi yoksa sentetik kalınlaştırmaya mı gittiği cihazda bakılmalı **[?]**. Sonuç: bir font pikselinin ekranda tam sayı cihaz pikseli olması için `punto × DPR / 11` tam sayı olmalı (§8.8.3'te `snap` formülü).

**B. Kontrast oranları (WCAG 2.x formülü, paletteki gerçek renklerle)**

| Çift (kullanıldığı yer) | Oran | ≥ 4,5:1 |
|---|---:|:-:|
| `outline` / `parchmentCard` (konuşma balonu) | 14,72 | ✅ |
| `woodDeep` / `parchmentCard` (etiketler) | 9,35 | ✅ |
| `woodMain` / `ivoryBright` (ayar alt başlığı, 10,5 dp) | 6,00 | ✅ |
| `woodMain` / `parchmentCard` (çevrimdışı özet, 12 dp) | 5,45 | ✅ |
| `goldBright` / `woodDeep` (Meydan başlığı) | 7,15 | ✅ |
| `ivoryBright` / sekme zeminleri (`outerBackdrop` 5 adet) | 10,28 – 15,32 | ✅ |
| `ivoryBright` / `coralDeep` | 6,57 | ✅ |
| `ivoryBright` / `emeraldDeep` (mini etiket) | 5,16 | ✅ |
| `ivoryBright` / `seaDeep` | 4,76 | ✅ |
| `ivoryBright` / `plumBright` | 4,64 | ✅ |
| `ivoryBright` / `goldDeep` (mini etiket, 11 dp) | 4,45 | ❌ (sınırda) |
| `ivoryBright` / `woodHoney` (pasif düğme) | 3,70 | ❌ |
| `ivoryBright` / `steelMid` ("KAPALI" düğmesi) | 3,32 | ❌ |
| `ivoryBright` / `coralHeart` (hata/savaş **toast**'ı) | **3,49** | ❌ |
| `ivoryBright` / `emeraldBright` (başarı **toast**'ı) | **2,48** | ❌ |
| `ivoryBright` / `goldAmber` (uyarı **toast**'ı) | **2,21** | ❌ |

Not: düğme etiketleri 2,4–2,8 px koyu dış çizgi taşıdığı için "halo" etkisiyle fiilen daha okunur; **dış çizgisiz** olan toast ve mini etiketler asıl sorun. Kural kaynağı: WCAG normal metin 4,5:1, büyük metin 3:1; Game Accessibility Guidelines "temel" listesi de yüksek kontrast ve *yalnız renkle bilgi verilmemesi*ni ister ([GAG](https://gameaccessibilityguidelines.com/?p=3102), [Unity özeti](https://unity.com/blog/video-game-accessibility-basics)) **[W]**.

**C. Glif kapsamı — projenin kendi `PixelifySans.ttf` dosyası (79.160 bayt)**

| Durum | Karakterler |
|---|---|
| **Var** | `ç Ç ğ Ğ ı İ ö Ö ş Ş ü Ü â Â î Î û Û`, `· — – × ’ • ≥ °` |
| **Yok** (kaynakta kaç kez geçiyor) | `★` 12 · `←` 10 · `▶` 10 · `→` 7 · `✕` 6 · `↔` 5 · `✓` 5 · `▲` 4 · `▼` 4 · `♥` 3 · `🔒` 3 · `◀` 3 · `🐾` 1 · `▾` 1 → **74** |

### 8.4 Hedef bilgi mimarisi (IA)

**İlke:** *Alt çubuk = "nerede olduğum"* (5 mekân), *üst çubuk = "ne durumda olduğum"* (kaynaklar + Defter + Mağaza), *etkin görev çubuğu = "şu an ne yapıyorum"* (her zaman görünür). Yeni sistemler yeni sekme değil, **mevcut mekânların içindeki segmentler** olur.

```
ÜST ÇUBUK        [☰ Ayarlar] [Portre·Ad]   [Akçe/Altın] [★ Miras*] [Mühür**]   [📖 Defter ●] [🛒]
                 (* ★ ilk Miras'a kadar gizli · ** satın alındıktan sonra rozet)
GÖVDE            Sekme içeriği (ayrı kaydırma durumu)
ETKİN GÖREV      [ikon] Gümüş Madeni · Lv 61 · 00:03:12 ▓▓▓▓▓░░░  [⇄ Değiştir]
ALT ÇUBUK        [MEYDAN] [İŞ] [KARAKTER] [PAZAR] [HARİTA]
```

| Sekme | Bugün | Öneri **[Ö]** |
|---|---|---|
| **MEYDAN** | panorama + 6 kart | **"Bugün ne yapmalı?"** kartı (1–2 öneri) · hikâye hedefi · Han (NPC'ler, ilişkiler) · Söylenti Panosu · Masa Oyunları. *Savaş Meydanı* → İŞ'e taşınır |
| **ZANAAT → İŞ** | toplama + üretim | 3 segment: **Topla · Üret · Savaş**; fiil seçici (aynı XP/sn sütunu: §4.3); *savaş* ayrı sekme olmadan bir segment |
| **KARAKTER** | kuşanma, heybe, mülkler | segmentler: **Kuşanma · Heybe · Beceriler (16'lık ızgara) · Hüner Ağacı · Mülkler · Miras** |
| **PAZAR** | yerel pazar + özel tüccar | **Pazar · Tüccarlar · Kâhya Filosu · (Bedesten)**; "bolluk/kıtlık" rozetleri (T27) |
| **HARİTA** | rotalar, araçlar | **Rotalar · Araçlar · Bölgeler (kilit/Kıdem durumu) · DLC kapıları** |
| **Defter** *(yeni, üst çubukta)* | Meydan'da 2 kart (Görev Defteri, Seyahatname) | tek giriş: **Hikâye · Görevler · İlişkiler · Seyahatname (koleksiyon) · Günlük (bildirim geçmişi)** — rozetli |
| **Mağaza** *(yeni, ikincil)* | yok | Altın Mühür · DLC · kozmetik; **asla** açılışta zorlanmaz (§6.4); bağlamsal teklifler buraya iner |

**Aşamalı açılma (progressive disclosure)** — GDD'nin "başta 4 sekme / 5 beceri" niyeti koda yansımamış (§2.5 tablosu); öneri takvimi **[Ö — test edilecek hipotez]**:

| Zaman (etkin dk) | Görünür | Kilitli (silüet + ipucu) |
|---|---|---|
| 0–5 | MEYDAN · İŞ (yalnız *Topla*) · Etkin görev çubuğu | KARAKTER (Heybe hariç), PAZAR, HARİTA: soluk silüet + "?" |
| 5–15 | + KARAKTER (Heybe, Beceriler) · PAZAR (ilk satış sonrası) | HARİTA |
| 15–30 | + HARİTA (ilk hikâye yolculuğu) · İŞ/Üret · Defter | Hüner, Mülkler |
| 1. gün | + Hüner Ağacı (ilk puan) · Savaş segmenti | Miras, Kâhya Filosu |
| 1. hafta | + Mülkler, Kâhya, Ustalık Ocağı | Miras (Lv 99'da) |

Kilitli sekme **gizlenmez, silüet olarak görünür** ve neye açıldığını söyler ("Pazar — ilk eşyanı sattığında açılır"): oyuncu daha fazlasının olduğunu bilir, ama bilgi yüklenmesi yaşamaz (merak boşluğu etkisi **[Ö]**; FTUE ayrıntısı §5.2).

**Rozet kuralları [Ö]:** (1) sekme başına en fazla **bir** nokta/sayı; (2) renk yalnız vurgu, asla tek başına anlam taşımaz (şekil/sayı da var); (3) gör­düğünde söner, "kırmızı yanıp sönen" rozet yok; (4) rozet kaynağı olay tipine bağlı (Meydan: konuşulacak NPC/hazır görev · İŞ: bitmiş/boşta eylem · KARAKTER: harcanmamış Hüner puanı/daha iyi ekipman · PAZAR: arbitraj fırsatı/yeni tüccar · HARİTA: yeni bölge); (5) Ayarlar → "Rozetleri azalt". Bildirim politikasıyla uyumlu (§5.9).

### 8.5 Gezinme mimarisi (teknik) **[Ö]**

**Hedef:** (a) geri tuşu/hareketi her zaman en üstteki katmanı kapatır; (b) her sekmenin kendi kaydırma ve alt-görünüm durumu korunur; (c) tüm katmanlar tek bir tipli yığından yönetilir; (d) bildirimden/derin bağlantıdan ekran açılabilir.

```dart
sealed class UiLayer { const UiLayer(); }
class SettingsLayer extends UiLayer {}
class NpcDetailLayer extends UiLayer { final String npcId; const NpcDetailLayer(this.npcId); }
class DialogueLayer  extends UiLayer { final DialogueSession session; const DialogueLayer(this.session); }
class WelcomeBackLayer extends UiLayer { final OfflineSummaryReport report; const WelcomeBackLayer(this.report); }
class ConfirmLayer   extends UiLayer { final ConfirmSpec spec; const ConfirmLayer(this.spec); }   // T34

class LayerStack extends ValueNotifier<List<UiLayer>> {
  LayerStack() : super(const []);
  void push(UiLayer l) => value = [...value, l];
  bool pop() { if (value.isEmpty) return false; value = value.sublist(0, value.length - 1); return true; }
}
// Kabukta:
// PopScope(canPop: layers.value.isEmpty, onPopInvokedWithResult: (didPop, _) { if (!didPop) layers.pop(); })
```

- **`PopScope`**, `WillPopScope`'un yerini alır ve Android'in öngörülü geri hareketini destekler; `canPop` önceden belirlenmelidir ([Flutter](https://api.flutter.dev/flutter/widgets/PopScope-class.html), [predictive back](https://docs.flutter.dev/platform-integration/android/predictive-back)) **[W]**. Yığın boşken `canPop: true` olur ve geri uygulamadan çıkar; doluyken en üst katman kapanır.
- **Sekmeler ve durum:** Flutter ekibinin go_router paketindeki `StatefulShellRoute.indexedStack`, "her sekmeye ayrı navigator + durum korunması" için tasarlandı (7.1'de eklendi) ([commit](https://flutter.googlesource.com/mirrors/packages/+/refs/tags/go_router-v7.1.0%5E%21/), [örnek anlatım](https://codewithandrea.com/articles/flutter-bottom-navigation-bar-nested-routes-gorouter)) **[W]**. Bu oyun tek ekran/tek yığınlı olduğu için daha hafif alternatif: 5 sekme gövdesini `IndexedStack` içinde tutmak + her sekmeye ayrı `ScrollController` + `PageStorageKey`. **Karar:** önce hafif çözüm (T35); web derin bağlantı ve Steam için gerekirse go_router sonra.
- **Parçalama (T10 ile birlikte):** `AnatoliaGameShell` → `ShellScaffold` (kabuk) · `TopBar` · `TabHost` · `LayerHost` (yığını çizer) · `NotificationHost` (toast/banner) · `ActiveTaskBar`. Her biri yalnız gereken motor "anlık görüntüsünü" dinler (`ValueListenable<…>` + `select`), böylece **100 ms'de bir tüm gövde `setState`** (A-06) biter; sayı etiketleri ≤ 10 Hz, animasyon katmanları kendi `Ticker`'ında yenilenir.
- **Modal davranışı:** arka plan karartma + dokunarak kapatma (yıkıcı onay hariç) + **Esc** (masaüstü) + odak yalnız üst katmanda; birden çok modal **asla** aynı anda görünmez (yeni olan eskisini yığında bekletir).
- **Derin bağlantı/bildirim:** her katman ve sekme için ad (`/tab/market`, `/layer/npc/npc_hagop`) → yerel bildirim ("Fırın bitti") doğrudan ilgili ekranı açar.
- **Açılış akışı:** splash (≤ 1,5 sn) → *yalnız ilk açılışta ve kayıt çakışmasında* **Başlık ekranı** (Devam · Yeni Oyun · Ayarlar) → Meydan + Hoş geldin modalı. Sonraki açılışlarda başlık ekranı atlanır (idle oyunda "doğrudan içeri" beklenir). Karakter oluşturma 3 adım (ad/portre → köken → onay), geri alınabilir (§5.2).

### 8.6 Yerleşim: telefon, tablet, masaüstü **[Ö]**

| Sınıf | Genişlik | Yerleşim |
|---|---|---|
| **Kompakt** (telefon) | < 600 dp | bugünkü düzen: üst çubuk + gövde + etkin görev çubuğu + alt çubuk; tek sütun |
| **Orta** (tablet/yatay telefon) | 600–1023 dp | **sol kenar rayı** (5 sekme dikey) + iki sütun gövde (sol: sahne bandı + etkin görev; sağ: sekme içeriği) |
| **Geniş** (masaüstü/Steam) | ≥ 1024 dp | 3 bölme: ray · **sahne (tam sayı ölçekli)** · sağda **Defter/Günlük** paneli; klavye kısayolları, fare üstü ipuçları |

- **Sahne bandı** hep **tam sayı ölçekle** (2×/3×/4×) ve `FilterQuality.none` ile çizilir; kalan alan çerçeve/arka plan olur (kenarlarda "letterbox" ahşap doku). **Kesirli ölçek yasak** (bulanıklık/mixel; §9.1).
- 420 px şerit **kaldırılır**; ana içerik sütunu en fazla 480–560 dp olur, fazlası yan panellere dağılır.
- Masaüstü/Steam için: `Shortcuts`/`Actions` ile **1–5** sekme, **Esc** geri, **Boşluk/Enter** onay, **Tab** odak sırası; ilk açılışta "klavye ipuçları" bir kez gösterilir. Gamepad için aynı eylemler eşlenir **[Ö]**.

#### 8.6.1 Etkin Görev Çubuğu (yeni — en önemli tek UI eklemesi)

Müzik uygulamalarındaki "mini oynatıcı" gibi **her sekmede, alt çubuğun hemen üstünde** duran 56–64 dp'lik şerit:

```
┌──────────────────────────────────────────────┐
│ [ico] Gümüş Madeni · Lv 61        00:03:12   │
│ ▓▓▓▓▓▓▓▓▓▓▓░░░░░░░░░   +22 XP/sn  [⇄] [⏸]   │
└──────────────────────────────────────────────┘
```

- Dokun → ilgili etkinlik sayfası; **uzun bas / [⇄]** → "son 3 eylem" hızlı geçiş sayfası (idle'da en sık yapılan şey eylem değiştirmek; her seferinde İŞ → liste → filtre gezmek sürtünmedir).
- Bugün ilerleme çubuğu, kaydırılan içeriğin içindeki `_buildA3VisualWindow` içinde (U-09) → aşağı kaydırınca kaybolur; çubuk **sabit** olur.
- Yolculuk (route) ve savaş da aynı çubukta: ikon + ad + kalan süre/HP; tek bakışta "ne oluyor".
- Çubuk **bilgilendirir, satış yapmaz**: reklam/IAP asla burada olmaz.

#### 8.6.2 "Bugün ne yapmalı?" kartı (Meydan, en üstte)

Sıralı öncelik listesinden **en fazla 2 öneri**: (1) hikâyede hazır adım/diyalog · (2) tamamlanabilir yan görev · (3) harcanmamış Hüner puanı · (4) daha iyi ekipman/tarif açıldı · (5) pazar fırsatı (yüksek fark) · (6) mevsim/bayram olayı · (7) Kâhya seferi dönüyor. Her öneri **tek dokunuşla ilgili ekrana** götürür; kapatılabilir; aynı öneri art arda 3 kez reddedilirse 24 sa susar. Bu kart, §4.6'daki **orta vade hedef boşluğunu** ve §5.1 "zaman ufku" haritasını arayüzde görünür kılar. Öneri mantığı motorda saf fonksiyon (`List<Suggestion> suggest(GameState)`), birim testlidir **[Ö]**.

### 8.7 Menü tasarımı için 11 kural ve ekran taslakları **[Ö]**

**11 kural (her yeni ekranda kontrol et):**

1. **Üç soru, tek bakış:** *Neredeyim? Ne yapıyorum? Şimdi ne yapabilirim?* — mekân (sekme), etkin görev çubuğu, "Bugün ne yapmalı?" kartı.
2. **Ekran başına tek birincil eylem** (en parlak renk, en büyük düğme); diğerleri ikincil/metin.
3. **Gerçek durum hep görünür:** etkin görev, kayıt durumu, çevrimdışı tavanı. Gizli durum yok.
4. **Yıkıcı eylem pahalı, geri alınabilir eylem ucuz:** satış/kuşanma için *geri al* şeridi; ★ harcama/Miras/Yeni Oyun için onay + bekleme.
5. **Aynı şey aynı yerde:** para üstte sağda, etkin görev altta, geri her zaman sol üstte/geri tuşu.
6. **Derinlik isteğe bağlı:** özet → dokun → detay (bottom sheet). Başlangıçta üç sayı, merak edene on.
7. **Sayılar insan okunur:** Türkçe biçim (`1.234`), büyükte `12,3K`/`4,6M`, yüzde ve süre tek biçim.
8. **Renk + şekil + metin:** hiçbir bilgi yalnız renkle verilmez (✓/✕ ikon, nadirlik çerçevesi *desen + etiket*).
9. **Kilitli = görünür + açıklayıcı** ("Pazar — ilk satıştan sonra açılır"); gizli kilit yok.
10. **Yeni oyuncuya rehberlik, hızlı oyuncuya hız:** ilk saatte açıklayıcı etiketler; sonra "Hepsini topla", son-3-eylem, kısayollar.
11. **Mağaza ve reklam oyun akışını kesmez:** modal açılışta yok, etkin görev çubuğunda yok, kayıp anında yok (§6.4).

#### 8.7.1 Meydan (yeni) — 360 dp telefon

```
┌──────────────────────────────────────────────┐
│ [⚙][Ad·Portre]        [1.240 Akçe] [📖●] [🛒] │  ← üst çubuk (48 dp hit alanı)
│ SİVAS · İlkbahar 3. gün · Akşam               │
├──────────────────────────────────────────────┤
│ ┌ BUGÜN NE YAPMALI? ───────────────────────┐ │
│ │ ! Murad'ın mektubu handa seni bekliyor   │ │
│ │ [HAN'A GİT]                    [Sonra]   │ │  ← en çok 2 öneri
│ └──────────────────────────────────────────┘ │
│        [ canlı sahne bandı 160×96 ]           │  ← tam sayı ölçek, gün evresi paleti
│ ┌─────────────┬─────────────┐                 │
│ │ HAN       ! │ DEFTER    2 │                 │  ← rozet = tek nokta/sayı
│ │ misafirler  │ yan görev   │                 │
│ ├─────────────┼─────────────┤                 │
│ │ SÖYLENTİ    │ MASA OYUNU  │                 │
│ └─────────────┴─────────────┘                 │
├──────────────────────────────────────────────┤
│ [ico] Gümüş Madeni · Lv 61     00:03:12  [⇄]  │  ← Etkin Görev Çubuğu (sabit)
│ ▓▓▓▓▓▓▓▓▓▓▓░░░░░░░░                           │
├──────────────────────────────────────────────┤
│ [MEYDAN] [İŞ] [KARAKTER] [PAZAR] [HARİTA]     │
└──────────────────────────────────────────────┘
```

Değişenler: Savaş Meydanı İŞ'e taşındı; Görev Defteri + Seyahatname tek **Defter**'e girdi; Meydan'da yalnız *sosyal/anlatı* girişleri kaldı → altı eşit kart yerine **bir öneri + dört kısa kart**.

#### 8.7.2 İŞ (Topla · Üret · Savaş)

```
┌ [Topla][Üret][Savaş]  ·  Beceri: [Madencilik ▾] ┐
│ [✓ yalnız açık]  [⭐ favori]   Sırala: XP/sn ▾   │
│ ┌──────────────────────────────────────────────┐ │
│ │ [ico] Gümüş damarı          Lv 55   9,8 XP/sn│ │
│ │       5,2 sn · 🎲 nadir: Gümüş Bilezik %0,8   │ │
│ │                                   [▶ BAŞLA]  │ │
│ ├──────────────────────────────────────────────┤ │
│ │ [🔒] Horasan Bakır        Lv 75'te açılır    │ │  ← kilit: görünür + sebep
│ └──────────────────────────────────────────────┘ │
│ Son 3: [Gümüş] [Çam] [Kekik]                     │  ← hızlı geçiş şeridi
└──────────────────────────────────────────────────┘
```

Satır = **fiil kartı**: ad, kapı seviyesi, süre, XP/sn (§4.3 tier tablosundaki sütun), *drop önizlemesi* (nadir ihtimali + pity durumu §4.8), tek birincil düğme. "Savaş" segmenti düşman listesini, barış seçeneğini ve oto-yemek eşiğini taşır (bugün Ayarlar'da gömülü).

#### 8.7.3 Hüner Ağacı ekranı (KARAKTER → Hüner) — veri §4.5

```
┌ HÜNER AĞACI           Ahî Nişanı: 3 ● [Sıfırla] ┐
│  ZANAAT YOLU    ┃  PAZAR YOLU   ┃  SEFER YOLU    │  ← 3 dal, yatay kaydırma/sekme
│   (○)──(○)      ┃   (●)──(○)    ┃   (○)          │
│    │             ┃    │          ┃    │           │
│   (◐)══(◐)      ┃   (○)         ┃   (◐)          │  ← ◐ = alınabilir · ● = alındı
│    │  anahtar çift┃              ┃                │     ○ = kilitli · ══ = ya biri ya diğeri
│   (○)           ┃               ┃                │
├───────────────────────────────────────────────┤
│ [ico] Usta Elin  (Seviye 2/3)         Maliyet: 1 │  ← düğüme dokun → alt sayfa
│ Demirci/Aşçı/Simya XP +%3 · sınır: toplam +%25   │
│                         [AL]   [İPTAL]           │
└───────────────────────────────────────────────┘
```

Kurallar: durum **şekille** ayrılır (içi dolu/yarı/boş + çerçeve deseni), yalnız renkle değil; düğüm ikonu 24×24; sürükle/zoom **tam sayı ölçeklerde** (1×/2×) yapışır; "Sıfırla" ucuz ama sayılı (Miras'ta ücretsiz — §4.5); her düğümün **etkisi ve global sınırı** alt sayfada yazar (§4.5.3 ilke 6).

#### 8.7.4 Defter (üst çubuktan)

```
┌ DEFTER ───────────────────────────────── [✕] ┐
│ [Hikâye][Görevler][İlişkiler][Seyahatname][Günlük]│
│ HİKÂYE · Bölüm 2 — Ankara                         │
│  ✓ 1. Mektup        ✓ 2. Yol                      │
│  ▶ 3. Ahî Loncası   ·  Hedef: Ahî Mehmet ile konuş│  ← spoiler yok; yalnız canlı hedef
│  ◇ 4. ???           ·  (Ankara'da açılır)          │
│ KARARLAR: [2 / 3 verildi]  ← dokununca sonuç özeti │
└────────────────────────────────────────────────────┘
```

*Günlük* sekmesi = **bildirim geçmişi** (son 100 olay: seviye, ödül, hikâye, pazar) — toast kaçırıldığında geri bakılır (U-08). *İlişkiler* §7.4 tasarımı: kalp ölçeri, sevilen/sevilmeyen hediye ipuçları, doğum günü.

#### 8.7.5 Ayarlar (yeniden)

| Bölüm | İçerik |
|---|---|
| **Ses** | Ana ses · Müzik · Efekt · Ses yokken görsel ipucu · Titreşim (açık/kapalı/hafif) |
| **Görüntü** | Panorama animasyonu · Parçacık yoğunluğu (düşük/orta/yüksek) · **Yazı boyutu** (K/O/B) · Keskin piksel modu |
| **Erişilebilirlik** | **Hareketi azalt** · Renk körlüğü modu (şekil + desen ekle) · Yüksek kontrast · Büyük dokunma hedefleri · Daktilo hızı/kapat |
| **Oyun** | Oto-yemek eşiği · Onay isteme seviyesi (Az/Normal/Çok) · Bildirimler (kanal bazlı: §5.9) · Rozetleri azalt |
| **Kayıt** | **Son kayıt: 2 dk önce ✓** · Şimdi kaydet · Yedek dışa/içe aktar · (ileride) Bulut |
| **Dil** | Türkçe (+ İngilizce planı) |
| **Gizlilik** | Reklam/analitik rızası (KVKK/GDPR §6.8) · Verilerimi sil |
| **Hakkında** | Sürüm · Lisanslar (OFL font vb.) · Destek · *(yalnız debug)* geliştirici paneli: hız, altın, ★ |
| **Tehlikeli bölge** | **Yeni oyun**: *basılı tut (2 sn)* + "SİL" yaz + otomatik yedek bilgisi (T34). Normal düğme yan yana **durmaz**. |

**Onay penceresi (ConfirmLayer) kalıbı:** başlık = sonuç ("Kayıt silinecek"), gövde = *kaybedeceğin şeyin özeti* ("Gün 41 · Lv 62 Madencilik · 3 ★"), **güvenli düğme varsayılan odakta** ve solda, yıkıcı düğme farklı renk + etiket ("SİL"), isteğe bağlı bekleme/yazı. Geri alınabilir eylemlerde onay yerine *Geri al* şeridi (5 sn).

### 8.8 Bileşen kiti, tipografi ve piksel hizası

#### 8.8.1 Token'lar **[Ö]**

| Token | Değer / kural |
|---|---|
| Boşluk birimi | 1 sanat pikseli ≈ 2 dp (§8.8.4'te tam sayı kuralı); aralıklar 4 dp'nin katı |
| Kenarlık / köşe | 1 piksel koyu kontur, **köşe yuvarlama ve blur gölge yok**; gölge = tek adım aşağı kayık düz renk |
| Anlamsal renkler | `surface`, `onSurface`, `primary` (zümrüt), `warning` (safran), `danger` (nar), `info` (çini), `rarity1…6` (GORSEL-REHBER §1.4), `bolge-tint` |
| Z katmanları | sahne 0 · HUD 10 · sekme içeriği 20 · katman/modal 30 · bildirim 40 |
| Hareket | `fast 100 ms` · `base 160 ms` · `slow 240 ms` · adım sayısı 3/4/6 (§8.9) |

**Atmosferleri palete bağlama (A-14/C-09 çözümü):** bugünkü 5 "oda atmosferi" 7 renk alanı × 5 = **35 renk alanı / 30 benzersiz renk** tanımlıyor; bunların yalnız 5'i `AnatoliaPalette` sabitleriyle, **0'ı** belgedeki `ANATOLIA-32` ile örtüşüyor (ölçüm §9.2.1). *Oda ruhunu koruyup renk sayısını artırmamak* için her atmosferi **mevcut bir rampın üç basamağına** bağla: HAN → `CLAY` (+ `WOOD_DARK`) · ZANAAT → `OLIVE` · KARAKTER → `POMEG` · PAZAR → `SAFFRON` · HARİTA → `WOOD`. Eksik basamaklar (ör. `CLAY_LIGHT`) palete **bilinçli** eklenir: A3 kod renkleri + belge renkleri birleşip **46**, boşluk doldurucularla **62 renge** (ANATOLIA-SUN-64) çıkar (§9.2.2) ve palet **tek yerde** (JSON) tanımlanır; hem kod hem görsel hattı oradan okur. Bu, GORSEL-REHBER'deki "tek kilitli palet" ilkesiyle uygulamadaki gerçek arasındaki bağı kurar.

#### 8.8.2 Bileşen listesi (ilk üretilecek `ui_*` kiti)

GORSEL-REHBER §3 "UI 9-slice kiti **ilk üretilecek**" diyor; mevcut durumda yalnız 5 `ui_*` dosyası var ve kit üretilmemiş (§2.3). Aşağıdaki liste kitin gerçek kapsamıdır:

| Bileşen | Durumlar | Boyut/ızgara | Not |
|---|---|---|---|
| `PixelPanel` | parşömen · ahşap · içe gömük · gece | 9-slice 24×24 (köşe 8 px) | altın köşebent ayrı sprite (4 yön) |
| `PixelButton` | normal · basılı · üzerinde · odak · pasif | yükseklik 48 dp **hit**, görsel 40 | basılı = **1 sanat piksel aşağı + gölge sıfır**; pasif = desen (çizgili) + soluk, yalnız renk değil |
| `IconButton` | aynı | görsel 32, **hit 48** | `semanticLabel` zorunlu |
| `TabItem` + rozet | seçili · seçili değil · kilitli | ≈ 77×62 dp | seçili = sarı + üst şerit |
| `Segmented` | 2–4 segment | yükseklik 40 | İŞ/Karakter alt sekmeleri |
| `ProgressBar` | etkin (altın) · HP (nar) · XP (zümrüt) · ustalık | çerçeve 9-slice + dolgu | dolguda 4 adımlı çizgi kayması (bekleme hissi) |
| `Slot` | boş · dolu · seçili · kilitli · yeni | 32×32 ikon + çerçeve | nadirlik 6 çerçeve (+ desen) |
| `Chip/Tag` | filtre · bilgi | yükseklik 24–32 | metin ≥ 12 dp |
| `Toast` / `Banner` | başarı · bilgi · uyarı · hata · ödül | tek satır / çok satır | ikon + metin; bkz. §8.10 |
| `Modal`, `BottomSheet` | normal · yıkıcı | tam genişlik − 24 dp | sürükle-kapat; geri tuşu |
| `Tooltip` | uzun bas (mobil) · üstüne gel (masaüstü) | max 3 satır | |
| `Toggle`, `Slider` | açık/kapalı/odak | 48 dp hit | AÇIK/KAPALI **kelime**, yalnız renk değil |
| `ListRow` | normal · seçili · kilitli | min 48–56 dp | ikon · başlık · alt başlık · sağ bilgi |
| `HeartMeter` | 0–10 kalp, yarım kalp | 12×12 kalp | §7.4 |
| `NumberPill` | simge + sayı; **count-up** | 24 dp yükseklik | Akçe/Altın/★ |
| `Badge` | nokta · sayı | 12–16 dp | rozet kuralları §8.4 |

Uygulama notları: 9-slice için Flutter `Image`'ın `centerSlice`'ı veya hazır paketler (ör. [`nine_scaling_image`](https://pub.dev/packages/nine_scaling_image) piksel sanat için `FilterQuality.none` örneği veriyor) **[W]**; `centerSlice`'ın `FilterQuality.none`'a uyup uymadığı arama sonuçlarında doğrulanmadı **[?]** → küçük bir sprite ile deneyin; alternatif `Canvas.drawImageNine` + `Paint()..filterQuality = FilterQuality.none` **[Ö]**.

#### 8.8.3 Tipografi **[P ölçüm + Ö öneri]**

| Rol | Hedef | Not |
|---|---|---|
| `caption` | ≈ 12 dp | yalnız ikincil bilgi; asla kritik değil |
| `body` | **≈ 14–16 dp** | diyalog/hikâye metninde ≥ 16 dp; satır yüksekliği 1,3–1,4 |
| `label` (düğme, sekme) | ≈ 14 dp kalın | dış çizgili; yalnız büyük harf ≤ 24 karakter |
| `title` | ≈ 18–20 dp | |
| `number` (HUD) | ≈ 22 dp | `count-up` animasyonlu |

- **Tek yazı ailesi (Pixelify Sans) yeter** — iki aile karışımı üslubu bozar. GORSEL-REHBER §2/5 "uzun metinde ayrı okunaklı font" der; önce **aynı fontu ≥ 16 dp** deneyin, 5 kişilik okunabilirlik testi (§8.12) olumsuzsa ikinci bir **Türkçe karakter kapsamı doğrulanmış** gövde fontu seçin **[Ö]**.
- **Piksel hizası (snap):** font modülü em/11 olduğundan (§8.3-A) bir font pikselinin *tam sayı cihaz pikseli* olması için `m = ceil(punto × DPR / 11)` ve `snapPunto = m × 11 / DPR` kullanın. Örnekler (gövde 14, etiket 12):

| DPR | gövde 14 → | etiket 12 → | başlık 18 → | sayı 22 → |
|---:|---|---|---|---|
| 2,0 | 16,5 dp (m=3) | 16,5 (m=3) | 22,0 (m=4) | 22,0 (m=4) |
| 2,625 | 16,8 (m=4) | 12,6 (m=3) | 21,0 (m=5) | 25,1 (m=6) |
| 3,0 | 14,7 (m=4) | 14,7 (m=4) | 18,3 (m=5) | 22,0 (m=6) |
| 3,5 | 15,7 (m=5) | 12,6 (m=4) | 18,9 (m=6) | 22,0 (m=7) |

  Cihazlar arası boyut ±%20 oynar; bu, bulanıklık yerine **kabul edilebilir bir takas**tır. `ceil` küçülmeyi önler. Flutter metin yerleşiminin glifleri tam piksele oturtup oturtmadığı cihazda doğrulanmalıdır **[?]**; oturtmuyorsa bitmap/SDF yazı (Flame `SpriteFont`, bitmap atlas) alternatiftir.
- **Ağırlık:** yalnız 400 ve 700 kullan; `FontVariation('wght', …)` ile gerçek eksene git (şimdi `w600/w700` istekleri sentetik kalınlaştırmaya düşebilir **[?]**).
- **Büyük harf:** `toUpperCase()` **yasak**; `upperTr()` (i→İ, ı→I) kullan. Dart ekibinin `intl4x` paketi dile duyarlı eşleme sunuyor (`'i'.toLocaleUpperCase(Locale.parse('tr'))` → `İ`) ([kaynak](https://dart.googlesource.com/i18n/+/HEAD/pkgs/intl4x/lib/src/case_mapping/case_mapping.dart)) **[W]**; bağımlılık eklemek istemezseniz 6 satırlık yardımcı yeter.
- **Sayı/para:** `1.234` · `12,3K` · `4,6M`; para birimi **Akçe** (kısaltma "ak.") ve Altın ikonu; "kr" kalkar. Süre `00:03:12` veya `3 dk 12 sn` — tek biçim.
- **Eksik semboller:** ★ ← → ▶ ◀ ▲ ▼ ✕ ✓ ♥ 🔒 🐾 için **`ui_*` sprite ikonları** (satır içi `WidgetSpan`/`InlineIcon`), emoji yok. `glyph_lint` testi: tüm yerelleştirme dizgilerini ve Dart sabitlerini tarar, yazı tipinde olmayan karakteri hata sayar.

#### 8.8.4 Piksel hizası: sanat için tam sayı ölçek **[Ö]**

GORSEL-REHBER "2× (64 dp)" der; ama `2 dp × DPR` birçok telefonda **tam sayı olmaz** (DPR 2,625 → 5,25 cihaz pikseli). Kural: **bir sanat pikseli = `n = round(2·DPR)` cihaz pikseli**, dp karşılığı `n / DPR`:

| DPR | n (cihaz px) | sanat px = dp | 32 px ikon = dp |
|---:|---:|---:|---:|
| 2,0 | 4 | 2,000 | 64,0 |
| 2,625 | 5 | 1,905 | 61,0 |
| 2,75 | 6 | 2,182 | 69,8 |
| 3,0 | 6 | 2,000 | 64,0 |
| 3,5 | 7 | 2,000 | 64,0 |

Yani ikon/portre/sahne boyutları sabit `64 dp` değil **`32 × artPxDp`** olmalı; bunu bir `PixelScale` (InheritedWidget) sağlar. Konumlar da `roundToDouble()` ile tam sanat pikseline oturur. Tüm sahne bandı ve sprite'lar `FilterQuality.none` (C-06, C-07'deki `medium` filtre ve kesirli kamera kaydırması kalkar).

### 8.9 Geçişler ve hareket

#### 8.9.1 Geçiş kataloğu **[Ö]**

| # | Geçiş | Desen | Süre / adım | Piksel detayı | Atlanabilir? |
|---|---|---|---|---|---|
| G1 | **Sekme değişimi** | *fade-through* (çıkan %0 → giren %100) + atmosfer renk tweeni (bugün var, 220 ms) | 90 + 150 ms | kaydırma/alt-görünüm durumu **korunur** | evet (anında) |
| G2 | **Alt-görünüme giriş** (Han, Beceri sayfası) | *shared-axis* yatay kayma (geri = ters) | 200 ms, **6 adım** | konum tam sanat pikseline yapışır | — |
| G3 | **Modal aç/kapa** | karartma 0→%65 + panel "pop" (%92→%104→%100) | aç 160 ms (3 kare), kapat 90 ms | kare başına 40 ms; blur yok | kapatma anında |
| G4 | **Bottom sheet** | alttan yükselir; sürükle-kapat | 160 ms, 4 adım | | evet |
| G5 | **Yolculuk başla/bitir** | sahne bandı "letterbox"a daralır, araç yürür; varışta bant açılır, yer adı **afiş** (1,2 sn) | ≤ 2 sn | sahne bandı gün-evre paletinde kalır | **evet (dokun)** |
| G6 | **Gün evresi** (şafak→gündüz→akşam→gece) | gerçek zamanlı **palet LUT** geçişi (ekran geçişi yok) | 8–12 sn sürekli | §9.6 | — |
| G7 | **Seviye atlama** | çubuk dolar → 6 kare parlama → "Lv N" afişi | 1,2 sn | sayı **count-up** 400 ms; afiş kuyruğa girer | evet |
| G8 | **Sandık/ödül** | aç animasyonu; nadirlikle uzar (1 → 1,6 sn) | | parıltı kare sayısı nadirliğe göre | evet; hızlı toplamada otomatik kısalır |
| G9 | **Diyalog çubuğu** | alttan 120 ms; portre 2 kare "pop"; **daktilo** 40 karakter/sn; seçenekler 60 ms arayla | | dokun = tamamını göster | evet |
| G10 | **Hoş geldin (çevrimdışı özet)** | sayaçlar 1,2 sn'de sayar; "TOPLA" düğmesi | | §5.3 | dokununca atlar |
| G11 | **Açılış → (başlık) → oyun** | logo 1 sn → sahne **dither çözülmesi** | 300 ms | | evet |
| G12 | **Sahne/bölge değişimi, gece geçişi** | **dither çapraz çözülme** (Bayer 4×4, 6 adım) | 300–400 ms | özel `FragmentShader` | — |

#### 8.9.2 Hareket kuralları

1. **Piksel yapışma:** tüm öteleme/ölçekler tam sanat pikseli; düzgün eğri yerine **adımlı eğri** (`StepCurve(adım: 4–6)`) ≈ 12–15 kare/sn hissi. Soluklaşma (alfa) için de aynı kural (Bayer dither; düz alfa piksel sanatta "yumuşak" durur).
2. **Süre bütçesi:** giriş ≤ 200 ms (modal ≤ 160), çıkış ≤ 120 ms; hiçbir geçiş girişi **150 ms'den uzun bloklamaz**; sinematikler (G5, G8) atlanabilir.
3. **Tek hareket dili:** gezinme = *fade-through/shared-axis*; vurgu = *pop*; zaman = *palet*; ödül = *parlama + count-up*. Üçüncü bir dil eklenmez.
4. **Hareketi azalt:** `MediaQuery.disableAnimations` veya Ayarlar anahtarı → anında geçiş, statik rozet, parlama yok. Saniyede ≤ 3 parlama (WCAG 2.3.1 "üç flaş") — ödül patlamalarında ışık flaşı sınırlanır.
5. **Olay sıkıştırma:** çevrimdışı dönüşte/zincirleme olayda animasyonlar **birleşir** (tek özet), kuyruk 5 öğeden uzamaz; aksi hâlde "ödül pornosu" yorar ve takılır.
6. **Performans:** sahne `RepaintBoundary` içinde; `Opacity` yerine doğrudan alfa boyama; her geçiş profil modunda ölçülür (hedef 60 kare/sn, düşük cihazda 30'u asla bırakma).

**Flutter uygulama notları:** `AnimatedSwitcher`/`PageTransitionSwitcher` + Flutter ekibinin [`animations`](https://pub.dev/packages/animations) paketindeki `FadeThroughTransition` ve `SharedAxisTransition` (Material hareket kalıpları: container transform, shared axis, fade through) **[W]**; adımlı eğri için küçük bir `Curve` alt sınıfı; dither çözülmesi için `FragmentProgram` — Flutter belgesi: shader'lar GLSL `.frag`, `pubspec.yaml`'da `shaders:` altında kayıtlı, `FragmentProgram.fromAsset` ile yüklenir; **`ImageFilter.shader` yalnız Impeller'da** desteklenir ([belge](https://docs.flutter.dev/ui/design/graphics/fragment-shaders)) **[W]** → önce `CustomPainter` içinde shader boyama, filtre değil.

### 8.10 Etkileşim kalıpları (idle'a özgü) **[Ö]**

| Kalıp | Neden | Ayrıntı |
|---|---|---|
| **Etkin Görev Çubuğu** | idle'da en sık yapılan şey eylem değiştirmek ve durumu görmek | §8.6.1 |
| **Son-3 eylem şeridi** | her değişimde liste gezmeyi bitirir | İŞ başlığında + çubuğun [⇄] sayfasında |
| **Hepsini topla / sat** | uzun sessizlikten sonra tekrar eden dokunuş | **koruma**: "Kilitli" eşyalar, nadir ve görev eşyaları hariç; özet + *geri al* (5 sn) |
| **×1 / ×10 / ×100 / Maks** | satın alma/üretim sayısı seçici | seçim kalıcı; Maks yanında o anki sayı |
| **Karşılaştır** | ekipman değişimi | ↑↓ **ok + sayı + renk** (üçü birden); "daha iyi" rozeti → KARAKTER sekmesine nokta |
| **Sürdürülebilir filtreler** | pazarda/envanterde | son filtre hatırlanır; "yalnız açık", "favori" |
| **Yardım yerinde:** uzun bas = ipucu | mobil üzerine-gel yok | masaüstünde üzerine gel; ipucu ≤ 3 satır, sayısal etki + sınır |
| **Boş durum öğretir** | boş ekran terk sebebi | "Heybe boş — İŞ'te bir şey topla [İŞ'e git]" |
| **Sayı geri bildirimi** | idle'da ilerleme duygusu = sayı | `+12 XP` kısa süzülür (kuyruklu, sıkıştırmalı); çubukta *hız* yazar (XP/sn) |
| **Kayıt göstergesi** | kayıt kaybı güven sorunu (A-03) | üst çubukta küçük ✓ "kaydedildi"; başarısızsa kalıcı uyarı |
| **Çevrimdışı tavanı görünür** | Egg, Inc. örneğinde belirtilmeyen tavan oyuncuyu tahmine itiyor ([PocketGamer.biz](https://www.pocketgamer.biz/egg-inc-idle-games-gold-standard/)) **[W]** | bizde "tavan 6 sa" zaten yazıyor; Mühür'le artışı *dürüstçe* göster (§6.2) |
| **Hız seçenekleri** | | oyuncuya **açık hız ayarı verme** (takvim ve ekonomi gerçek zamana bağlı, A-05); hız yalnız geliştirici panelinde |

**Referans oyunlardan menü dersleri [W].** *Stardew Valley*'in oyuncu menüsü: sekmeler üstte, ilk sekme envanter, mobilde üç çizgi simgesiyle açılır ([wiki](https://stardewvalleywiki.com/Player_Menu)) → bizim "Karakter + Defter" ayrımına model. *Dungeon, Inc.* sunumu: artımlı oyunlar oynanışın büyük kısmını arayüzle taşır ([GCAP 2017 özeti](https://gcap2017.sched.com/event/2961e59bb5e8bad84ff6c38cb3ed290c)) → arayüz *oyunun kendisidir*, "kaplama" değil. İdle rehberleri hoş geldin ekranının geçen süreyi, kazanılan kaynakları ve çarpanları göstermesini öneriyor ([Mind Studios](https://themindstudios.com/blog/idle-clicker-game-design-and-monetization), [Adjust](https://www.adjust.com/blog/how-to-make-an-idle-game)) → §5.3 ile uyumlu. *Başparmak bölgesi* literatürü birincil gezinmenin ekranın altında olmasını destekler; ancak şema "hipotez, evrensel kanıt değil" ve el/cihaz boyutuna göre değişir ([Smashing Magazine](https://www.smashingmagazine.com/2016/09/the-thumb-zone-designing-for-mobile-users)) **[W]** → alt çubuk ve etkin görev çubuğu alt yarıda, kritik olmayan ayar/profil üstte.

### 8.11 Erişilebilirlik ve yerelleştirme kontrol listesi

| # | Madde | Ölçüt / kaynak | Bugün | Yapılacak |
|---|---|---|---|---|
| 1 | Dokunma hedefi | Material: 48×48 dp, hedefler arası 8 dp; görsel küçük olabilir, **vuruş alanı** büyük ([Android erişilebilirlik](https://support.google.com/accessibility/android/answer/7101858)). WCAG 2.2 AA alt sınır 24×24 CSS px ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum)) | 33–41 dp çok sayıda düğme | T38 |
| 2 | Kontrast | normal metin 4,5:1, büyük 3:1 (Unity özeti; GAG "temel") | toast 2,2–3,5:1 | T38 |
| 3 | Yalnız renk yok | GAG temel: bilgi tek başına renkle verilmez | nar/zümrüt parlaklığı 1,41; nadirlik yalnız renk | ikon + desen |
| 4 | Okunur varsayılan + yazı boyutu ayarı | GAG temel | %70 ≤ 12 dp, ayar yok | T36/T38 |
| 5 | Hareketi azalt / flaş sınırı | WCAG 2.3.1; Flutter `disableAnimations` | yok | T42 |
| 6 | Sessiz oynanabilirlik | GAG: sese bağımlı bilgi yok | ses zaten opsiyonel | başlık: ses kapalıysa **görsel ipucu** |
| 7 | Klavye/gamepad | odak sırası, Esc, kısayollar | yok (61 `GestureDetector`) | T35/T38 |
| 8 | Ekran okuyucu | `Semantics`/`semanticLabel` | yok; ⚙ etiketsiz | ana akışlar için etiket **[?: TalkBack testi yok]** |
| 9 | Geri tuşu | Android geri hareketi | işlenmiyor **[?]** | T35 |
| 10 | Renk körlüğü | simülasyonla test (Deuteranopi/Protanopi) | test yok | T38 |
| 11 | Yerelleştirme | Türkçe büyük/küçük harf, sayı biçimi; ileride İngilizce **+%30 metin** | hatalı | T37, T19 |
| 12 | Süre baskısı | zamanlı etkinlikler Arşiv'e düşer | n/a | §7.9 |

### 8.12 Test ve ölçüm planı

- **Otomatik:** (1) *golden* testleri — 5 sekme × 3 yerleşim sınıfı; (2) *widget* testleri — geri tuşu yığını, çift modal engeli, onay akışı ("YENİ OYUN" yanlışlıkla tetiklenmez); (3) Flutter `flutter_test` erişilebilirlik kuralları (dokunma hedefi, etiket, metin kontrastı) **[Ö: API adlarını sürümde doğrula]**; (4) `glyph_lint`; (5) Türkçe metin birim testleri (`izmir`→`İZMİR`, `Selim`→`SELİM`, `1234`→`1.234`).
- **Kullanılabilirlik (5 kişi × 8 görev):** ilk eylemi başlat · eylem değiştir · bir şey sat · ekipman tak · hikâye hedefini bul · yolculuk başlat · bir ayarı değiştir · **yanlışlıkla yeni oyun başlatmaya çalış (başarısız olmalı)**. Ölçüt: yardım almadan başarı ≥ %80; her görev için *Single Ease Question* (1–7) ort. ≥ 5,5. **[Ö]**
- **Analitik olayları (§5.8):** `tab_view`, `layer_open/close`, `back_pressed_with_layer`, `suggestion_tap/dismiss`, `locked_tab_tap` (merak), `toast_dropped` (kuyruk taşması), `confirm_cancel`, `font_size_changed`, `reduce_motion_on`.

### 8.13 İş paketleri (UI/UX) — T34–T42

| ID | Başlık | Kabul ölçütü | Süre **[Ö]** | Bağımlılık |
|---|---|---|---|---|
| **T34** | **Yıkıcı eylem koruması** (U-01) | "YENİ OYUN" `ConfirmLayer` + basılı tut/yaz + otomatik `.bak` + "son kayıt" bilgisi; widget testi | 0,5 gün | T04 (yedek) |
| **T35** | **Gezinme mimarisi** (U-02, U-09) | `LayerStack` + `PopScope`; 13 katman taşındı; sekme başına kaydırma/durum; tek modal kuralı; geri tuşu testi | 3–4 gün | T10 |
| **T36** | **Glif ve yazı sistemi** (U-03, U-05) | `glyph_lint` yeşil; eksik 14 sembol için `ui_*` ikon; tip ölçeği + `snap`; hiçbir `fontSize` sabiti kalmaz (token) | 1–2 gün + ikon | — |
| **T37** | **Türkçe metin yardımcıları** (U-04) | `upperTr/lowerTr/formatNumTr/formatAkce`; `toUpperCase` yasağı (CI grep); "kr"→"Akçe"; birim testleri | 0,5 gün | T19 |
| **T38** | **Erişilebilirlik geçişi** (U-06, U-07, U-12, U-13) | toast ≥ 4,5:1; hit 48 dp; odak/üzerinde/basılı; `Semantics`; yazı boyutu ayarı; hareketi azalt; renk körlüğü modu; erişilebilirlik testleri yeşil | 2–3 gün | T41 |
| **T39** | **Bildirim merkezi** (U-08) | öncelikli kuyruk (toast/banner), birleştirme, dokun-kapat, **Günlük** (son 100); çevrimdışı özet entegrasyonu | 1–2 gün | T35 |
| **T40** | **IA + yerleşim:** Etkin Görev Çubuğu, "Bugün ne yapmalı?", İŞ/Defter, duyarlı 3 sınıf | §8.4/8.6 şemaları; 420 px şerit kalktı; tablet/masaüstü golden testleri | 4–6 gün | T35 |
| **T41** | **PixelUI bileşen kiti + 9-slice** (C-06, U-07) | §8.8.2 listesi; gradyan/yuvarlak köşe/blur gölge **sıfır**; atmosferler ramp'e bağlı | 5–8 gün (sanat dahil) | T12 |
| **T42** | **Geçiş/hareket sistemi** | G1–G12, `StepCurve`, hareketi azalt; profil: 60 kare/sn | 2–3 gün | T41 |

**Önerilen sıra (UI için ilk 3 gün):** T34 + T37 (yarım gün, ikisi de hata/veri kaybı) → T36 (glif lint + ikonlar) → T35 (gezinme) → T39. T40/T41/T42 daha büyük ve **tasarım kararı gerektirir** (IA onayı, UI kiti üretimi); yeni özellik ekranları (Hüner, Defter, Mağaza) **T35 ve T41'den sonra** yapılmalı.

---

<a id="s9"></a>
## 9. Piksel sanat: stil kararı, çözünürlük, palet, ışık, gölge ve mekân

> **Bu bölüm kimin için?** Görsel hattı kuracak sanatçıya ve Flutter geliştiricisine. §9 = *ne çizilir, hangi kurallarla, hangi renklerle, hangi ışıkla*; §10 = *nasıl hareket eder, nasıl üretilir*. Bölümün omurgası tek bir karar: **"Piksel Standardı v2"** (§9.3). Palet, ışık, gölge, mekân ve üretim kuralları o karardan türer.
>
> **Yöntem:** 242 PNG'nin tamamını kendi betiklerimle ölçtüm (palet, yerli ızgara, ışık yönü, dış çizgi, yetim piksel, bayt dağılımı; betik adları §15.4). Uygulamayı **derleyip çalıştırmadım**; ekranda nasıl göründüğünü kod okuyarak çıkardım **[P]/[?]**. Renk farkı = CIELAB **ΔE76** (≈ 2,3 fark sezilir; ≈ 10 "aynı ailenin yakın tonu"; > 20 "başka renk"). Web kaynaklarının çoğu öğretici blog/forum düzeyindedir; **"yön gösterici"** say, kesin kural değil.
>
> **Terimler (kısa):** *yerli ızgara* = sanatın gerçekten çizildiği piksel ağı (ör. 32×32); *tam sayı ölçek* = 1 sanat pikseli = n×n ekran pikseli; *mixel* = aynı görüntüde farklı büyüklükte "piksel"ler (döndürme/kesirli ölçek sonucu); *rampa* = bir malzemenin koyudan açığa dizili renkleri; *sel-out* = dış çizgiyi komşu rengin bir ton koyusuyla çizmek; *yetim piksel* = dört komşusundan da farklı renkte tek piksel (gürültü).

### 9.1 Türün "olmazsa olmaz"ları — proje bağlamıyla

| # | Kural | Neden (kaynak) | Idle Anatolia'da bugün **[P]** | Karar |
|---|---|---|---|---|
| 1 | **Tek piksel ızgarası.** Bir kategorideki her varlık aynı "piksel büyüklüğünde" çizilir; sanat 1× çizilir, ekranda tam katlarla gösterilir. | Piksel sanat 1× çözünürlükte üretilir ve aynı ölçekte hareketlendirilir ([Pixelblog #23](https://www.slynyrd.com/blog/2019/11/12/pixelblog-23-parallax-scrolling)). | Üç ayrı dünya: yerli ızgaralı 134 dosya, ızgarasız 95 illüstrasyon, 13 ara dosya (§9.2.3). | §9.3 |
| 2 | **Tam sayı ölçek + en yakın komşu.** Kesirli ölçek ve kesirli kamera konumu titreme ve "eşit olmayan piksel" üretir. | Titremenin tipik kaynakları: kesirli kamera konumu, tam sayı olmayan ölçek, yumuşatma filtresi ([forum](https://forum.kirupa.com/t/why-does-my-pixel-sprite-jitter-when-the-camera-follows-at-sub-pixel-speeds/680854) — forum düzeyi; Unity'nin [Pixel Perfect Camera](https://docs.unity3d.com/Packages/com.unity.render-pipelines.universal@15.0/manual/2d-pixelperfect.html) belgesi aynı hedefi güder). | Panorama `FilterQuality.medium`; Lissajous kamera + kesirli "bob"; 256 px sanat 96 dp'ye **NN** küçültülüyor (§9.2.5). | P sınıfı yalnız tam sayı; konumlar tamsayı sanat pikseline **snap** (§9.3.4) |
| 3 | **Sınırlı ve *paylaşılan* palet.** | Palet seçimi stilin omurgasıdır ([Pixelblog #1](https://www.slynyrd.com/blog/2018/1/10/pixelblog-1-color-palettes), [Adobe rehberi](https://www.adobe.com/uk/products/firefly/discover/pixel-art-colour-palette.html)). | Fiilî ortak palet yok: 538 renk, yalnız 18'i ≥ 5 dosyada ortak (§9.2.1). | ANATOLIA-SUN-64 (§9.2.2) |
| 4 | **Ton kayması (hue shifting).** Gölgeler soğuk/mor yöne, ışıklar sıcak/sarı yöne kayar; rampa başına ≈ **20°** yazarın pratik üst sınırıdır. | Ton kaymasız rampalar yalnız parlaklık/doygunluk değiştiği için düz kalır; kaymalar rampalar arası uyumu artırır ([Pixelblog #1](https://www.slynyrd.com/blog/2018/1/10/pixelblog-1-color-palettes)). Bir [Pixel Joint forum yanıtı](https://pixeljoint.com/forum/forum_posts.asp?TID=15138): sert yüzeyde daha çok, yumuşakta daha az kaydır. | Belge rampaları yalnız 2–8° kayıyor (zeytin −19° hariç) (§9.2.4). | Rampa kuralı §9.2.4 |
| 5 | **Işık yönü bir kez seçilir**; palet ışığa göre kurulur; önce form gölgesi, sonra düşen (cast) gölge. | [Adobe rehberi](https://www.adobe.com/uk/products/firefly/discover/pixel-art-colour-palette.html) (ışığı palet bitmeden belirle), [Pixel Grimoire #4](https://medium.com/pixel-grimoire/how-to-start-making-pixel-art-4-f57f51dcfa02) (temel ışık-gölge önce, düşen gölge sonra). | Kural var (sol-üst 45°); AI ikonlarında uyum düşük (§9.2.4). | §9.4 |
| 6 | **1 px dış çizgi + iç sel-out.** | GORSEL-REHBER §2 kural 2 **[P]**. | **Üç** farklı çizgi rengi (§9.2.1). | tek `OUTLINE` jetonu |
| 7 | **Dithering seyrek ve bilinçli.** İki rengi desenle karıştırarak üçüncü ton izlenimi; asıl yeri büyük gradyanlar. | [Adobe](https://www.adobe.com/uk/products/firefly/discover/pixel-art-colour-palette.html); [Pixel Joint](https://pixeljoint.com/forum/forum_posts.asp?TID=15138) kötü dithering'i sık hata sayar. | İkonlarda kapalı (belge); sahnede kural yok. | §9.5.3 |
| 8 | **Küme temizliği:** yetim piksel, tırtıklı (jaggy) eğri, şerit (banding) yok. | **[Ö]** + ölçüm: yerli varlıklarda yetim piksel %0,05–1; otomatik pikselleştirmede %6–28 (§9.2.5). | Kapı yok. | QC kapısı (§9.8) |
| 9 | **Çalışma zamanında döndürme/kesirli ölçek yok** (mixel üretir). | Tam sayıya oturmayan ölçekte bazı satır/sütunlar farklı genişlikte çıkar (yukarıdaki forum/Unity kaynakları). | Düşman "nefes" hareketi kesirli `translate`. | P: kare çizimi + tamsayı öteleme; İ: serbest |
| 10 | **Okunabilirlik:** gri tonlama + yarı boyut testinde siluet okunmalı. | **[Ö]** (yaygın pratik). | İkon seti çoğunlukla geçiyor (kontak sayfası). | QC |

### 9.2 Ölçümler: elimizdeki 242 görsel ne söylüyor?

#### 9.2.1 Palet: üç ayrı gerçek, ortak renk yok

GORSEL-REHBER §0–1 "tek kilitli palet" der. Ölçtüğüm:

| Kaynak | Boyut | Dış çizgi | Durum **[P]** |
|---|---:|---|---|
| Belge `GORSEL-REHBER §1` — *ANATOLIA-32* | 32 | `#1A120E` | A3 kararından **önceki**, daha sönük liste. Belge başlığı A3'ü anlatır (`#22B85B`, `#FFCC29`, `#EB4E4E`…) ama liste güncellenmemiş. |
| Kod `theme/anatolia_palette.dart` — sınıf yorumunda *ANATOLIA-SUN-32* | 22 adlı sabit (+ 5 atmosfer: 35 alan / 30 benzersiz renk, §8.8.1) | `#2E160B` | A3'ün **parlak** renkleri. |
| Varlıklar (134 düşük renkli dosya) | **538** benzersiz renk; yalnız **18**'i ≥ 5 dosyada ortak | `#2A1810` (83 dosya) | Fiilî ortak palet yok. |

- **A3 kararı belge paletine işlenmemiş.** Belge başlığındaki sekiz A3 rengini en yakın ANATOLIA-32 rengiyle kıyasladım: `#22B85B` zümrüt → `OLIVE_LIGHT` **ΔE 30,7**; `#FFCC29` aktif sekme sarısı → `SAFFRON_LIGHT` **20,0**; `#B87032` → `SAFFRON_DARK` 12,1; `#EB4E4E` mercan → `POMEG_LIGHT` 12,1; `#8B5228` → `WOOD_LIGHT` 9,4; `#E59B24` → 5,8; `#F9EED2` → 3,6; `#FFF9EB` → 1,6. Koddaki 22 sabitin **8'i** en yakın belge renginden ΔE > 12 uzakta (ortalama 11,2): `emeraldBright` 30,7 · `meadowGreen` 25,2 · `plumBright` 22,7 · `goldBright` 20,0 …
- **Dış çizgi iki kümeye ayrılıyor:** varlıklardaki `#2A1810` ile koddaki `#2E160B` birbirine **ΔE 3,9** (pratikte aynı renk); belgedeki `#1A120E` bunlardan **8,5 / 12,0** uzak.
- **Varlık pikselleri hangi palete daha yakın?** 134 düşük renkli dosyanın 912.371 opak pikseli (piksel ağırlıklı ΔE):

| Palet | Renk | Ort. ΔE | ΔE ≤ 10 | ΔE > 20 | ΔE > 30 |
|---|---:|---:|---:|---:|---:|
| ANATOLIA-32 (belge) | 32 | 9,3 | %69,5 | **%7,7** | %2,2 |
| Birleşik (A3'ün 22'si + belgeden 24 = 46) | 46 | 7,9 | %79,6 | %3,7 | %0,8 |
| **Önerilen ANATOLIA-SUN-64** (46 + 16 yeni; §9.2.2) | 62 | **7,3** | **%81,8** | **%2,0** | %0,4 |

- **Palet dışında kalan pikseller rastgele değil.** ΔE > 20 olan piksellerin kümeleri (tüm düşük renkli piksellere oranı): canlı yeşil `#4FB860` **%2,29** · turuncu `#E5692E` %1,77 · pembe `#F78CA7` %0,69 · kızıl-pembe `#B72953` %0,67 · açık camgöbeği `#A4E9F5` %0,54 · mor `#AF4FD8` %0,43 · **kobalt mavi `#2572D1`** %0,38 · koyu mor `#763092`/`#703098` %0,70 · limon sarısı `#FDE442` %0,18. Yani varlıklar A3'ün "canlı" yönüne gitmiş; ANATOLIA-32'ye kilitlemek yeşilleri, turuncuyu ve kobaltı **sönükleştirir**. Doğru yön: **belgeyi koda/A3'e göre birleştirmek**, ters yönde kilitlememek.
- **Tarihsel not [W]:** İznik çininin paleti önce kobalt mavi-beyaz idi; 16. yy'ın ikinci çeyreğinde turkuaz, siyah kontur, soluk mor ve gri-yeşil eklendi; "domates/mercan kırmızısı" 16. yy ortasında (Süleymaniye iç dekorasyonu 1550–57) belirdi ([KU CREES](https://crees.ku.edu/iznik), [Wikipedia](https://en.wikipedia.org/wiki/Iznik_pottery)). Belgenin `IZNIK` rampası turkuaz-mavi tek ailedir; **kobalt ailesi yok** → paletin ilk eksikliği (§9.2.2).

#### 9.2.2 Öneri: tek ana palet — **ANATOLIA-SUN-64** **[Ö]**

**Kural:** A3 kodunun 22 rengi **ana**; belge renklerinden A3'e ΔE ≤ 8 olanlar (8 renk: `WOOD_DARK`, `PARCH_MID`, `PARCH_LIGHT`, `CREAM_HI`, `SAFFRON_MID`, `SAFFRON_LIGHT`, `STEEL_MID`, `POMEG_MID`) atılır; kalan **24** korunur → **46**. Üstüne ölçümün gösterdiği **16 boşluk doldurucu** gelir → **62 dolu + 2 rezerv yuva = 64**. Mevcut hiçbir renk değişmez (geriye uyumlu); yeni renkler OKLab'da hesaplandı ve sRGB gamutunda doğrulandı (`palette_extend.py`).

| Rampa | Adımlar (koyu → açık) | Kullanım |
|---|---|---|
| NÖTR | `OUTLINE_DEEP #1A120E` · `NIGHT_INK #171D2E` | gece, en derin gölge |
| AHŞAP (bal) | `OUTLINE #2E160B` · `#5E3219` · `#8B5228` · `#B87032` · `#D99245` | çerçeve, mobilya, gövde |
| AHŞAP-SÖNÜK | `#5C3B28` · `#8C5E3C` | deri, kuru ahşap, toprak yol |
| KIZIL TOPRAK | `#6E3224` · `#A64B32` · **`#CE7556`** | kiremit, tuğla, Kapadokya tüfü |
| SAFRAN/ALTIN | `#9E6B18` · `#A86414` · `#E59B24` · `#F2C94C` · `#FFCC29` | sikke, ışık, aktif sekme |
| PARŞÖMEN/FİLDİŞİ | `#C2A878` · `#E3CEA0` · `#F9EED2` · `#FFF9EB` | kart, kâğıt, kar |
| ZEYTİN (doğa) | `#2D4722` · `#4F772D` · `#84A94B` · **`#B4C86F`** | yaprak, çimen |
| ZÜMRÜT (canlı) | `#137A3B` · `#22B85B` · `#47B342` | arayüz "başarı", taze yeşil |
| NAR/MERCAN | `#6B191C` · `#A82B2B` · `#D95B52` · `#EB4E4E` | can, kumaş, tehlike |
| ATEŞ | **`#E5692E`** (+ NAR ve ALTIN ile) | alev, kor |
| TURKUAZ (İznik) | `#124559` · `#1F6E8C` · `#197A8C` · `#4EA8B8` · `#2DB6C9` · **`#A4E9F5`** | su, çini, nadir çerçeve |
| **KOBALT (yeni)** | **`#0E3584` · `#2572D1` · `#75B7F0`** | çini panelleri, derin deniz, gece gökyüzü |
| MOR | `#3E2347` · `#5D2A73` · `#734280` · `#9C52B8` · `#A975B8` | büyü, nadirlik, gölge |
| ÇELİK/TAŞ | `#3F4852` · `#7D8B99` · `#A8B5C2` | metal, taş |
| **CİLT ×4 (yeni 3)** | açık `#C09284 #E2BBA4 #F7DCC3` · buğday *(belge)* `#A67556 #D4A37E #ECC6A6` · bal-kahve `#72412E #9E6444 #C68D62` · koyu `#45231C #6A3C2C #925D42` | karakterler |

**Neden cilt ×4?** Dünya "kozmopolit"tir: Venedikli/Cenevizli, Rum, Ermeni, Acem, Arap, Balkanlı, Kuzeyli (DUNYA-HIKAYE §0 **[P]**). Belgede **tek** cilt rampası (3 adım) var; deneyde (§9.2.5) ten tonları tam bu yüzden "lekeli/pembe" çıktı. Palet takası (aynı sprite, farklı cilt/saç/kumaş rampası) çeşitliliği ucuza getirir (§10.3).

**Kurallar:** (1) Tek kaynak `assets/palette/anatolia_sun.json`; Dart sabitleri, belge tablosu ve LUT şeritleri **bu dosyadan üretilir** (elle sabit yazmak yasak). (2) Bir değişiklik = sürüm artışı + `palette_lint` raporu. (3) Bir varlık yalnız bu palet **+ en çok bir bölge uzantısı** (≤ 8 renk; §9.7.2) renklerini kullanır. (4) `OUTLINE = #2E160B` (A3 ailesi: 83 varlık dosyası ΔE 3,9 ile zaten yakın → **tam renk değiştirme** yeter); belgenin `#1A120E`'si **`OUTLINE_DEEP`** olarak gece/derin gölge için kalır. (5) İki yakın tonlar (`#9E6B18`/`#A86414`) ileride birleştirilebilir; şimdilik geriye uyum için kalır.

#### 9.2.3 Yerli ızgara: iki ayrı sanat dünyası **[P: kendi ölçümüm]**

| Kategori | Dosya | Yerli ızgara (ölçüm) | Depolama | Sınıf |
|---|---:|---|---|---|
| İkon `ico_*` | 86 | **77'si yerli 32×32**; 7'si ızgarasız AI ikonu; 2 ara | 128 px (4×) | P (77) · İ (9) |
| Yoldaş `pet_*` | 16 | **16/16 yerli 32×32** | 128 px (4×) | P |
| Satranç/dama | 16 | 16×16 | 3× | P |
| UI `ui_*` | 5 | ≈ 48×58 (4 dosya) | 144×174 (3×) | P |
| Eski yer tutucu sahneler | 11 | yerli **256×128** | 768×384 (3×) | P (düz şekiller) |
| AI sahneler | 8 | ızgarasız (**88.554–185.450** renk) | 768×390–432, 1200×896 | **İ** |
| Portre `prt_*` | 54 | ızgarasız | 256 / 160 px | **İ** |
| Düşman `ene_*` | 7 | ızgarasız; **yumuşak alfa kenar** (piksellerin %13,7'si) | 256 px | **İ** |
| Sekme ikonu `tab_*` | 7 | ızgarasız; yumuşak alfa %9,0 | 64 / 128 px | **İ** |
| Harita (8-bit) | 7 | yerli 320×240 | 640×480 (2×) | P-ara |
| Harita (A3) | 9 | ızgarasız | 446–1200 px | **İ** |
| Taşıt `veh_*` | 6 | tutarsız (36–138 px) | — | zayıf (C-05) |

**Renk sayısına göre bayt dağılımı** (toplam **21,2 MB / 242 PNG**): ≤ 16 renkli **134** dosya = **0,10 MB (%0,5)**; 17–1000 renkli 13 dosya = 0,18 MB; > 1000 renkli **95** dosya = **20,91 MB (%98,6)**. Kategoriye göre: harita 7,05 MB (%33) · sahne 5,55 MB (%26; yalnız 8 AI sahne = **5,51 MB**, ort. 689 KB) · portre 4,58 MB (%22) · arka plan 3,29 MB (%15,5).

**Sonuçlar:**
1. **Bu bir "piksel mi, çizim mi" sorusu değil; "hangi ızgara" sorusu.** AI görseller piksel *görünümlü* (3–4 px'lik bloklar) ama hiçbir ızgaraya oturmuyor; küçük kategoriler ise gerçek piksel. İki dünya kendi içinde tutarlı, birbirleriyle değil (C-01'in ölçümlü hali).
2. **Maliyet** İ sınıfında: web/DLC indirme boyutunun %98,6'sı, 4 gün-evresi varyantı üretmeye kalkılırsa 5,5 MB sahne → ≈ 22 MB olur. P sınıfı sahne 2–4 KB (eski yer tutucular) — 200× küçük (§9.6).
3. **Alfa kenarları:** 22/242 dosyada kısmi alfa var (düşman 7/7, harita 7, ui 4, sekme 3, sahne 1); "sıfır AA" kuralının (§2) ihlali — İ sınıfında **serbest**, P sınıfında **yasak** olmalı.

#### 9.2.4 Işık yönü, dış çizgi ve rampa ton kayması

**Sezgisel ölçüm** (parlaklık-ağırlıklı ağırlık merkezi ile şekil ağırlık merkezi arasındaki kayma; dolayısıyla "kaba bir gösterge", kesin hüküm değil — karnı açık renkli hayvanlar gibi biçimler sapma üretir):

| Kategori | Dosya | Işık sol-üstten (kayma ↖) | Üstten | Soldan | Dış çizgi koyu (L\*<25) | `#1A120E` yakını |
|---|---:|---:|---:|---:|---:|---:|
| İkon | 86 | **%37** | %71 | %63 | %74 | %71 |
| Yoldaş | 16 | **%6** | %25 | %25 | %100 | %100 |
| Düşman | 7 | %43 | %71 | %57 | %76 | %0 |
| Satranç / dama / UI / çakıl (≤ 12 renkli; büyük olasılıkla betikle üretilmiş **[?]**) | 12/4/5/4 | %83 / %100 / %100 / %100 | — | — | %93–100 | %93–100 |

- Az renkli, düzgün geometrili varlıklar kuralı tam uyguluyor; **AI ikon/yoldaşlarda ışık yönü garanti değil** (yoldaş sezgisi biçim yanlılığı içerir; yine de kontrol etmeye değer) → görsel QC kapısı (§9.8).
- **Dış çizgi disiplini** yerli varlıklarda iyi (ikon sınır piksellerinin %74'ü koyu; yoldaş %100); düşmanlarda çizgi koyu ama belge renginde değil.
- **Belge rampalarının ton kayması** (HSV ton farkı, koyu→açık): AHŞAP +6° · PARŞÖMEN +3° · İZNİK −8° · **ZEYTİN −19°** · KIZIL TOPRAK +2° · SAFRAN +5° · ÇELİK −2° · NAR +6° · MOR +2° · CİLT +4°. Yani rampalar neredeyse **yalnız parlaklık/doygunluk** değiştiriyor; gölgeler soğuyup morlaşmıyor, ışıklar sarıya kaymıyor (zeytin istisna). A3 ahşap rampası (OKLCH) koyudan açığa yaklaşık **+15°** kayıyor — doğru yönde. **Kural önerisi [Ö]:** gölge adımları ≈ −8…−15° (maviye/mora), ışık adımları ≈ +8…+15° (sarıya); sert yüzeyde (metal, taş) çok, yumuşakta (kumaş, ten) az; mutlak üst sınır ≈ 20° ([Pixelblog #1](https://www.slynyrd.com/blog/2018/1/10/pixelblog-1-color-palettes) pratiği). Saf siyah/saf beyaz yok.

#### 9.2.5 "Adım C" deneyi: otomatik pikselleştirme neyi çözer, neyi çözmez? **[P: kendi deneyim]**

GORSEL-REHBER §4 Adım C'yi (kutu örnekleme ile hedef ızgaraya indir → en yakın palet rengine kilitle, dithering kapalı) 7 varlıkta uyguladım: 3 sahne (768→192 px, ÷4), 2 portre (256→64, ÷4), 2 düşman (256→64, ÷4); palet olarak ANATOLIA-32 ve birleşik-46.

| Varlık | Hedef ızgara | ΔE (32 / 46) | Yetim piksel % (32 / 46) |
|---|---|---:|---:|
| `scene_bazaar_1_square` | 192×108 | 10,4 / 9,9 | 6,5 / 8,6 |
| `scene_sultan_hani` | 192×96 | 11,2 / 10,6 | 9,5 / 11,2 |
| `scene_galata` | 192×100 | 12,6 / 11,9 | 6,1 / 6,5 |
| `prt_local_emine` | 64×64 | 8,2 / 8,3 | 14,7 / 14,8 |
| `prt_rare_ozan` | 64×64 | 10,6 / 8,7 | 16,6 / 16,2 |
| `ene_bozkir_kurdu` | 64×64 | 14,1 / 14,6 | 17,2 / 14,6 |
| `ene_kadim_tas_bekci` | 64×64 | 11,5 / 10,1 | 22,6 / 27,6 |
| **Referans: yerli piksel sanat** | — | — | **ikon 1,00 · yoldaş 0,05 · eski sahne 0,17** |

**Bulgular:**
1. **Kompozisyon ÷4'te hayatta kalıyor** (sahneler hâlâ "Sultan Hanı", "Galata" gibi okunuyor); **ince ayrıntı gidiyor** (halı motifleri, kemer oymaları, tabela yazısı).
2. **Gürültü:** otomatik sonuçta yetim piksel oranı yerli varlıklardan **6–500×** fazla (sahne %6–11, portre %15–17, düşman %15–28). Gökyüzü/zeminde **benek** oluşuyor. → Adım C bitmiş piksel sanatı değil, **taslak** üretir; **küme temizliği (3×3 çoğunluk süzgeci) + elle rötuş** şart.
3. **Ten tonları:** ANATOLIA-32'de 3 cilt adımı yetmiyor — portreler pembeleşip lekeleniyor; birleşik palette daha sıcak ama yine benekli → **cilt rampaları** (§9.2.2) önkoşul.
4. **Düşmanlar 64×64'te tanınıyor** ama renk kayıyor (kurt mavimsi) → palet derecelendirme/rampa eşlemesi gerekir.
5. **Orijinaller zaten "piksel görünümlü"**; yani 8 AI sahne ve 54 portre, **sıfırdan çizmeden** P sınıfına taşımak için **alt-boya/referans** olarak çok değerli (§9.8).

### 9.3 Karar: **Piksel Standardı v2**

#### 9.3.1 Üç seçenek

| | **A. Saf piksel** (belgeye tam sadakat) | **B. İki sınıf: P + İ** (ilk öneri → **ara mimari**) | **C. HD-2D benzeri** (3B dünya + piksel sprite) |
|---|---|---|---|
| Fikir | Her şey tek palet + yerli ızgara; 54 portre, 7 düşman, ≥ 25 sahne, 16 harita yeniden | **P** (saf piksel): UI, ikon, sprite, sahne, VFX · **İ** (illüstrasyon): portre, düşman kartı, harita; her sınıf kendi içinde tutarlı, ortak palet ailesi + ortak çerçeve | Piksel sprite'lar 3B sahnede; tilt-shift, alan derinliği, bloom, hacimsel ışık, sis ([Wikipedia](https://en.wikipedia.org/wiki/HD-2D); [Unreal röportajı](https://www.unrealengine.com/en-us/developer-interviews/octopath-traveler-ii-builds-a-bigger-bolder-world-in-its-stunning-hd-2d-style)) |
| Belgeye uyum | ★★★ | ★★ (belgeyi A3'e göre günceller) | ★ |
| Mevcut varlık kullanımı | ★ (çoğu çöpe) | ★★★ (95 İ dosyası aynen kalır) | ★ |
| Işık/faz/mevsim varyantı | ★★★ | ★★★ (sahneler P) | ★★★ (gerçek zamanlı) |
| DLC ölçeği + indirme boyutu | ★★★ | ★★★ (sahne P → KB'lar) | ★★ |
| Animasyon maliyeti | ★★ (sprite hattı şart) | ★★ (P sprite + İ prosedürel) | ★ |
| Flutter/mevcut kodla uyum | ★★★ | ★★★ | ★ (3B/derinlik motoru yok) |
| Kalite riski | yüksek (AI→gerçek piksel kayıplı, §9.2.5) | orta | yüksek |
| Tahmini iş **[Ö]** | 8–12 hafta sanatçı | 2–3 hafta kurulum + sahneler kademeli | aylar + motor değişimi |

**Öneri (revize): A′ "Tek Dünya" — aşamalı ve kapı kontrollü; B ara mimari olarak kalır.** İlk taslağımda B'yi önermiştim. **Ürün sahibinin set bütünlüğü geri bildirimi** (Matteo Conti'nin iri pikselli üslubunu sevdi; portreler, ikonlar, düşmanlar, araçlar ve haritalar "birbirinden alakasız", "amatör gösterir") ve §9.9.2'deki ölçüm (**≥ 14 görsel lehçe**, 2 portre tuvali, 4 arka plan politikası, ≥ 3 göz dili) bu önerinin bir bölümünü **çürüttü**. Güncel gerekçeler:

1. **Tutarlılık "her yerde aynı ızgara" demek değildir — ama "her yerde aynı ekran piksel boyutu" demektir.** Stardew Valley'de saha sprite'ı **16×32**, portre **64×64**'tür ([Stardew Wiki, NPC data](https://stardewvalleywiki.com/Modding:NPC_data)); farklı tuvaller kabul, **farklı piksel büyüklüğü ve üslup** kabul değil (§9.9.1). **[Bu madde geçerliliğini korur ve A′'yi destekler.]**
2. ~~"Portre, ilişki/evlilik sisteminin duygusal omurgası; 54'ü hazır ve güçlü; 64×64 yüz ifadeyi kaybettirir."~~ **Geri alındı:** Conti örneği, az pikselle ve abartılı ifadeyle çalışan bir yüzün en çok beğenilen örneği; Stardew'un 64×64 portreleri de aynı fikre dayanıyor (§9.9.4). Mevcut 54 portre **alt-boya/referans** olur (tasarımlar korunur, yeniden çizilir).
3. **Sahneler P'ye taşınmalı** — gün evresi × mevsim varyantı, DLC ölçeği, boyut (689 KB'a karşı 2–30 KB) ve katmanlı animasyon P sınıfında ucuz, İ sınıfında pahalı/çirkindir (§9.6). **[Geçerli.]**
4. **Düşmanlar:** "mevcut 7 İ kartı kalır" **geri alındı**; 7 düşman **64/96 px P** kare setleri olarak yeniden çizilir (§9.9.4, T56, §10.4); İ kartlar yalnız geçiş dönemi için kalır, prosedürel hareket (nefes, vuruş yanıp sönmesi) + P VFX ile desteklenir.
5. **AI'nin güçlü olduğu yer taslak/alt-boyadır;** P sınıfında bitişi insan/araç yapar (§9.8, §9.9.7, §10.11). **[Geçerli.]**
6. **C'den ödünç alınacak:** tilt-shift/vinyet/bloom/sis **sahne bandı üzerinde post-efekt** olarak (HD-2D-lite; §9.6.5). Gerçek 3B HD-2D kapsam dışı. **[Geçerli.]**
7. **Harita** (yeni): AI resim haritalar coğrafi mantık hatası ve üslup kayması üretti; harita **veriden** üretilen P sınıfı karo haritasına dönüşür (§9.10). **[Yeni.]**

> **Açık karar (sahibine) [§13, #5]:** "Portre/düşman/harita stili: A′ (Tek Dünya, Conti-stili 64×64) mı, B (İ kalsın) mı?" — **önerim A′**, ama **kapı: 3 portrelik pilotun onayı** (T55). Hiçbir mevcut dosya silinmez; yeni set hazır olunca arşive gider.

#### 9.3.2 Piksel Standardı v2 — kategori tablosu **[Ö; mevcut belgeyi A3 ve ölçümlere göre günceller]**

> **Güncelleme:** *Düşman kartı (mevcut)*, *Portre*, *Harita zemini* ve *Sekme ikonu* satırları **§9.9.4'teki "Piksel Standardı v3 (Tek Dünya)" tablosuyla değişir** (portre 64×64 + mini 32×32 P, düşman 64/96 P, sekme 32×32 P, harita = 8×8 karo haritası). Aşağıdaki tablo **geçiş dönemi** (v2) hâlidir; diğer satırlar v3'te aynen geçerlidir.

| Kategori | Sınıf | Yerli ızgara | Ekranda (1 sanat px ≈ 2 dp) | Renk bütçesi (varlık başına) | Kenar / alfa | Not |
|---|---|---|---|---|---|---|
| İkon (eşya/beceri) | P | **32×32** (kenarda 2 px boşluk) | 64 dp (2×) / 96 dp (3×) | ≤ 12 + `OUTLINE` | sert (0/255) | 77/86 zaten uyumlu |
| Yoldaş (pet) | P | 32×32 | 64 dp | ≤ 10 | sert | 16/16 uyumlu |
| İnsan sprite (oyuncu, NPC) | P | **32×48 hücre** (gövde ≈ 24×44) | 64×96 dp | ≤ 16 (cilt+saç+3 giysi rampası) | sert | belge 32×32 diyordu; Anadolu giyimi için 48 yükseklik **[Ö]** |
| Binek/taşıt | P | 48×32 (belge) · yüklü deve/at **64×48** · tekne 96×64 | 2× | ≤ 14 | sert | `veh_*` yeniden (C-05) |
| Düşman (yeni) | P | **48×48** küçük · **64×64** orta · **96×96** boss | 2× | ≤ 20 | sert | geçiş dönemi: mevcut 7'si İ kalır (nihai: §9.9.4) |
| Düşman kartı (mevcut) | **İ** | 256 px | 96–128 dp **kaliteli küçültme** | serbest | yumuşak alfa serbest | NN yasak (§9.3.4) |
| Portre | **İ** | 256 px | 128 dp | serbest | tam opak, **piksel çerçeve** | 54 dosya + `_blink` |
| Sahne bandı | P | **224×108** (görünür 192×108 + her yanda 16 px taşma) | 2×–4× tam sayı | ≤ 40 (palet + 1 bölge uzantısı) | sert | 16:9; faz/mevsim LUT (§9.6) |
| VFX (darbe, kıvılcım, duman) | P | 16–48 px kareler | 2× | ≤ 6 | sert | 4–8 kare |
| UI 9-slice | P | panel **24×24 (8 px köşe)**, buton 24×16, sancak 24×32 | 2×/3× | ≤ 8 | sert | kit henüz yok (T41) |
| Harita düğümü/bina | P | 32 (karo) · 48 (bina) | 2× | ≤ 14 | sert | |
| Harita zemini | **İ** | 640×480 civarı | kaliteli küçültme | serbest | opak | parşömen illüstrasyon |
| Sekme ikonu | P (yeniden) | 24×24 veya 32×32 | 2× | ≤ 8 | **sert** | şimdi İ (soft alfa %9) |

#### 9.3.3 Cihaz eşlemesi: "1 sanat pikseli ≈ 2 dp"

§8.8'deki formül: `n = round(2·DPR)` **cihaz pikseli** = 1 sanat pikseli. Cihaza göre sonuç:

| DPR | n (cihaz px) | 1 sanat px (dp) | 32 px ikon (dp) | 192 px sahne (dp) |
|---:|---:|---:|---:|---:|
| 1,0 | 2 | 2,00 | 64 | 384 |
| 1,5 | 3 | 2,00 | 64 | 384 |
| 2,0 | 4 | 2,00 | 64 | 384 |
| 2,625 | 5 | 1,90 | 61 | 366 |
| 2,75 | 6 | 2,18 | 70 | 419 |
| 3,0 | 6 | 2,00 | 64 | 384 |
| 3,5 | 7 | 2,00 | 64 | 384 |

Sahne 224 sanat piksellik (16+192+16) boyanır, **görünür pencere** `min(224, ⌊ekranDp·DPR / n⌋)` sanat pikselidir ve ortalanır; fazlalık kenarda kırpılır: 360 dp telefonda görünür 180 px → çekirdeğin 6 px'i her yandan kırpılır; 412 dp'de 206 px → taşmanın 7 px'i her yandan görünür. Tablet/masaüstünde çarpan `m = max(1, ⌊ekranDp / 384⌋)` olur (768 dp'de **2×** → 1 sanat px ≈ 4 dp) — pikseller büyür, bulanıklaşmaz.

#### 9.3.4 Sınıf kuralları: P ve İ yan yana nasıl yaşar? *(geçiş dönemi kuralları)*

> A′ hedefinde (§9.9.4) İ sınıfı **emekli olur**; bu tablo, yeni P setleri (portre, düşman, harita) hazır olana kadar mevcut İ varlıkların **nasıl dürüst gösterileceğini** tanımlar (T46).

| | **P sınıfı (saf piksel)** | **İ sınıfı (illüstrasyon)** |
|---|---|---|
| Filtre | `FilterQuality.none` | `FilterQuality.medium/high`; **NN yasak** |
| Ölçek | yalnız tam sayı; konumlar tamsayı sanat pikseline snap | hedef boyuta **önceden küçültülmüş** sürümler (×1/×2/×3; Lanczos/alan örneklemesi) — mevcut "256 px → 96 dp NN" hatası (C-10) kalkar |
| Hareket | kare animasyonu + tam sayı öteleme; döndürme/kesirli ölçek yok | prosedürel: ölçek/döndürme/eğim serbest; vuruş yanıp sönmesi, sarsıntı |
| Palet | ANATOLIA-SUN-64 **kilitli** | kilit yok; **renk derecelendirme**: gradyan eşlemesiyle rampa ailesine yaklaştır |
| Alfa | sert 0/255 | yumuşak kenar serbest |
| Işık/faz | palet LUT/ön-pişirilmiş varyant (§9.6) | renk matrisi + örtü (overlay) |
| Çerçeve | — | **zorunlu piksel çerçeve** (9-slice): sınıflar çerçevede buluşur |
| Gölge | piksel gölge sprite'ı (§9.4) | dosyada pişmiş + zemin gölgesi P'den |

**Pratik kural:** İ varlığı ekranda hiçbir zaman çıplak durmaz — ya piksel çerçeve içinde (portre/harita) ya da P sınıfı VFX/gölge/zemin ile birleşir (düşman). İki sınıfın "dikişi" daima P öğesidir.

#### 9.3.5 Geçiş planı *(v2 → v3: ayrıntılı aşamalar §9.9.8 ve §9.10.8'de)*

| Aşama | Süre **[Ö]** | Çıktı |
|---|---|---|
| **0 — Karar & araç** | 2–3 gün | Bu belgenin §9.3'ü onaylanır; `anatolia_sun.json`; `palette_lint` (renk dışı piksel, çizgi rengi, yetim piksel, alfa kenarı, ızgara bloğu); 83 dosyada `#2A1810 → #2E160B` toplu renk değişimi; belge §1 güncellenir (**T12**) |
| **1 — İ kuralları** | 3–4 gün | Portre/düşman/harita için ×1/×2/×3 önceden küçültülmüş sürümler (derleme adımı); NN→kaliteli filtre; portrelere piksel çerçeve; renk derecelendirme deneyi (3 portre); düşman VFX/gölge kiti (**T46**, **T44**) |
| **2 — İlk dikey dilim** | 1–2 hafta | **Sultan Hanı** sahnesi P olarak (alt-boya: mevcut AI sahne) + 4 faz varyantı + oyuncu/NPC sprite ilk seti (**T13**, **T43**, **T14**) |
| **3 — Genişleme** | haftalar | 11 eski yer tutucu sahne P olarak yeniden; Bölge-1 sahne seti; `veh_*` ve sekme ikonları; harita düğümleri |

### 9.4 Işık ve gölge reçeteleri

#### 9.4.1 Üç katmanlı ışık modeli **[Ö]**

Bu projenin sahne ışığı "tek ışık hesabı" değil, **üç katmanın üst üste binmesi**dir; her katmanı ayrı kural yönetir:

| Katman | Ne | Kim çizer / üretir | Değişir mi? |
|---|---|---|---|
| **1. Pişmiş ışık** | Sprite/prop içindeki form gölgesi ve ışığı (sol-üst 45°) | Sanatçı (palet rampasından) | Hayır — kaynak sanatın parçası |
| **2. Ortam (ambient)** | Gün evresi + mevsim + hava → tüm sahnenin renk ve parlaklık eşlemesi | Kod (LUT/ön-pişirilmiş varyant, §9.6) | Evet — gerçek zamanlı geçiş |
| **3. Yerel ışıklar** | Kandil, ocak, pencere, fener, kristal → *ışık katmanı (emissive)* + parıltı halkaları + ışık havuzu | Sanatçı (maske/sprite) + kod (açma/kapama, titreşim) | Evet — faza/olaya bağlı |

**Kural 0:** Gölge **hiçbir zaman saf siyah ya da "siyah × alfa"** değildir: ton kayması olmayan gölge kirli/düz görünür (§9.1 kural 4; [Pixelblog #1](https://www.slynyrd.com/blog/2018/1/10/pixelblog-1-color-palettes)). Gölge = rampanın bir sonraki koyu adımı (opak) **ya da** `NIGHT_INK` düşük alfa (yalnız hareketli gölgelerde, §9.4.3). Işığı ve gölgeyi çizme sırası: önce temel ışık/gölge, sonra düşen gölge ([Pixel Grimoire #4](https://medium.com/pixel-grimoire/how-to-start-making-pixel-art-4-f57f51dcfa02)).

#### 9.4.2 Işık yönü

- **Pişmiş ışık:** her P sınıfı varlıkta **sol-üstten 45°** (belge kuralı **[P]**). Doğrulama: "ışık yönü" QC maddesi (§9.8) — ölçümde AI ikonlarında yalnız %37'si uyuyordu (§9.2.4).
- **Sahnede güneş/ay ekranın sol-üst bölgesinde** durur ve gölgeler sağ-alta düşer. Şafak/akşam gerçek yön değiştirmez; **renk ve gölge uzunluğu** değişir (LUT + iki ayrı gölge sprite'ı: kısa/uzun). Gerçek yön değişimi (sağdan gelen akşam ışığı) *isteğe bağlı* "rim ışığı" örtüsüyle verilir: sağ kenara 1 px sıcak şerit (maske sprite) — Faz-2 işi (T43).
- **Yerel ışıklar yönü ezer:** bir kandilin yanındaki nesnenin kandile bakan yüzü aydınlık, karşı yüzü karanlıktır; bu **yalnızca emissive katmanında** (örtüde) yapılır — nesnenin pişmiş sanatına dokunulmaz.

#### 9.4.3 Gölge türleri ve tarifleri

| Tür | Nedir | Piksel tarifi | Uygulama |
|---|---|---|---|
| **Form gölgesi** | Nesnenin kendi karanlık yüzü | Rampada 1–2 adım koyu + ton kayması (mora/maviye); iç sel-out | Sprite içinde pişmiş |
| **Düşen (cast) gölge** | Nesnenin zemine düşen gölgesi | Siluet sağ-alta 1–3 px kayık; zemin rampasının **bir sonraki koyu adımı, opak** | Sahne katmanına pişmiş (statik prop'lar) |
| **Temas gölgesi** | Ayak/tekerlek altı; "yere basma" hissi | 2–5 satırlık elips; genişlik ≈ ayak genişliğinin %80–100'ü; ışığa ters yönde +1 px sağ, +1 px aşağı | Çalışma zamanında sprite (aşağıda) |
| **Ortam kararması (AO)** | Duvar-zemin birleşimi, köşe, kemer altı | 1 px daha koyu şerit; geniş alanda seyrek dither | Sahneye pişmiş |
| **Işık havuzu** | Kandil altı aydınlık/etrafı karanlık | Basamaklı halkalar (§9.4.4) | Işık katmanı |

*Neden "çizim gölgesi" sprite'ı, "kod gölgesi" değil?* Bugünkü savaş gölgesi **68×14 dp, siyah α .45, yuvarlak köşeli kutu** **[P]** — yumuşak kenar (AA), siyah (ton kayması yok), ızgaraya oturmuyor. Önerilen: **4 hazır temas gölgesi sprite'ı** — rengi `NIGHT_INK`, alfa %40, kenarlar sert (alfa yalnız 0 ve %40), her biri ızgarada:

```text
 8×3                12×4                16×5
 .XXXXXX.           ..XXXXXXXX..        ...XXXXXXXXXX...
 XXXXXXXX           .XXXXXXXXXX.        .XXXXXXXXXXXXXX.
 .XXXXXX.           .XXXXXXXXXX.        XXXXXXXXXXXXXXXX
                    ..XXXXXXXX..        .XXXXXXXXXXXXXX.
                                        ...XXXXXXXXXX...
 (24×6: aynı mantık, boss ve deve için)
```

Küçük/büyük varlık → uygun boyut; zıplayan/uçan nesnede gölge **küçülür ve %25 açılır** (ışık havuzu gibi 2 kademe). Gölgenin merkezi **tam sayı sanat pikselinde** durur (§9.3.4).

#### 9.4.4 Parıltı, ışık havuzu ve "basamaklı" ışık

Bugünkü ambiyans kodu **[P]**: `han_ambient_overlay.dart` kandil/ocak halelerini `drawCircle` ile, sinüsle titreşen alfa (4,2–7,5 rad/s) ve palet dışı renklerle (`#FFD866`, `#FFF4B2`, `#FF8822`) çiziyor; `bazaar_ambient_overlay.dart` `RadialGradient` kullanıyor; panorama üstünde `LinearGradient` karartma var. Hepsi **yumuşak kenar** ve **sürekli** titreşim — piksel sanat dilinin tersi (C-06).

**Kural:** ışık, **3–4 basamaklı halkalar** halinde (rampa adımlarıyla) çizilir; yarıçaplar tam sayı sanat pikseli; titreşim **2–3 kareli** ve 6–8 kare/sn (sürekli sinüs değil). Tablodaki değerler **başlangıç önerisidir [Ö]**; sahnede gözle ayarlanır.

| Işık kaynağı | Halka renkleri (dıştan içe) | Yarıçap (sanat px) | Titreşim | Not |
|---|---|---|---|---|
| Kandil / mum | `#E59B24` %18 · `#F2C94C` %24 · `#FFCC29` %32 | 14 · 9 · 5 | 3 kare, 6 kare/sn | han içi, pazar |
| Ocak / demirhane | `#A82B2B` %20 · `#E5692E` %28 · `#F2C94C` %36 | 20 · 13 · 7 | 4 kare, 8 kare/sn | kıvılcım parçacığı ek |
| Pencere (gece) | tek renk `#F2C94C` %30 + 1 px ışık şeridi zemine | pencere + 6 | sabit | akşam/gece açılır |
| Fener (DLC-1) | tek sıcak `#FFCC29`, **mekanik yarıçapla aynı** | 16 (ışık buff'ına bağlı) | 2 kare | yarıçap hem görsel hem oynanış (§7.8.11) |
| Kristal/mantar (DLC-2) | `#2DB6C9` · `#47B342` | 10 · 6 | 2 kare, yavaş | mağara ışık kuralı (aşağıda) |
| Ay ışığı | `#A8B5C2` %12 + `#A4E9F5` kenar parıltısı | sahne geneli | — | LUT + rim |

**Uygulama (güvenli yol):** halkaları **hazır sprite** (32×32 / 48×48, halka başına 1 renk, alfa sert) olarak çiz ve `FilterQuality.none` + `BlendMode.plus`/`screen` ile tam sayı ölçekle bas. Kodla çizmek istenirse:

```dart
// Hızlı çözüm — web CanvasKit ve Impeller'da kenarların gerçekten sert çıktığı DENENMELİ [?]
class StepGlowPainter extends CustomPainter {
  const StepGlowPainter({required this.center, required this.radii, required this.colors, this.pxDp = 2.0});
  final Offset center;          // dp
  final List<double> radii;     // sanat pikseli: [14, 9, 5]
  final List<Color> colors;     // rampa adımları, alfa ≤ .35 (dıştan içe)
  final double pxDp;            // 1 sanat pikseli = 2 dp  (§9.3.3'teki n/DPR)

  @override
  void paint(Canvas c, Size s) {
    final p = Paint()..isAntiAlias = false..blendMode = BlendMode.plus;
    final cx = (center.dx / pxDp).roundToDouble() * pxDp;   // tam sayı sanat pikseline snap
    final cy = (center.dy / pxDp).roundToDouble() * pxDp;
    for (var i = 0; i < radii.length; i++) {
      p.color = colors[i];
      c.drawCircle(Offset(cx, cy), radii[i] * pxDp, p);
    }
  }
  @override
  bool shouldRepaint(StepGlowPainter o) => o.center != center || o.radii != radii || o.colors != colors;
}
```

**Palet kuralının tek istisnası:** ışık örtüsü (emissive + halkalar) alfa karışımıyla palet dışı ara renk üretir. Bunu **bilerek** kabul ediyoruz; sınırlar: ≤ 4 sabit alfa basamağı, halkalar sert kenarlı, örtü **LUT'tan sonra** uygulanır (gecenin paleti bozulmaz).

**Mağara / karanlık sahne ışık kuralı** (DLC-2 sayfasındaki "üç ışık kaynağı", §7.8.11): *en çok 3 kaynak rengi*, her biri **ayrı rampadan**; biri oyuncu eylemine bağlı (fener), ikisi ortam (biyolüminesans mantar + kristal damar); karanlık alan `NIGHT_INK` + `OUTLINE_DEEP` (saf siyah yok); etkileşimli nesneler **ortamdan ≥ 1 adım açık** — oyuncu "nereye dokunulur"u karanlıkta da okur. Kontrast hedefi: kilit nesne ↔ komşu zemin ≥ 3:1 **[Ö]**.

#### 9.4.5 Işık/gölge QC listesi (her sahne ve sprite için)

1. Işık kaynağı = sol-üst; form gölgesi sağ-alt yüzde mi? 2. Gölgede saf siyah/gri var mı? (yok olmalı) 3. Gölge ve ışık adımları **tek rampadan** mı? 4. Cast gölge zemin rampasının *bir* koyu adımı mı, kenarı sert mi? 5. Yerel ışıkların alfa basamağı ≤ 4 mi? 6. Karanlık sahnede en çok 3 kaynak rengi mi? 7. Gri tonlama + yarı boyutta siluet ve ana odak okunuyor mu? 8. Ton kayması rampa başına ≤ 20° mi?

### 9.5 Teknik kurallar: çizgi, kenar, dithering, kümeler, malzeme tarifleri

#### 9.5.1 Kontur ve sel-out

| Varlık | Dış çizgi | İç çizgi | Not |
|---|---|---|---|
| İkon 32×32 | 1 px `OUTLINE` (`#2E160B`) | **sel-out** (komşu rengin bir ton koyusu); siyah çizgi yok | belge kuralı **[P]** |
| Sprite 32×48 / 48×48… | 1 px `OUTLINE`; **ışık yüzünde** (sol-üst) 1 px bir ton açık da olabilir ("selective outlining") | yok; ayrım rampayla | hareket ederken çizgi kalınlığı değişmez |
| Sahne — yakın katman/prop | 1 px `OUTLINE` | sel-out | etkileşimli nesneler her zaman çizgili |
| Sahne — uzak katman | **çizgisiz**; atmosferik perspektif (uzak = daha açık, soğuk, düşük kontrast) | — | derinlik için; gün/gece LUT'u uzak katmanı daha çok etkiler |
| UI 9-slice | 1 px `OUTLINE` + 1 px iç parlama | — | §8.8.2 kiti |

#### 9.5.2 Kenar yumuşatma (AA), alfa ve alt piksel

- **P sınıfı:** alfa yalnız **0 veya 255**; kenar ara tonu yok. Gerekirse **elle AA**: büyük eğrilerde (≥ 32 px) paletten **ardışık rampa adımı** olan 1 px ara ton; asla yarı saydamlık değil.
- **Alt piksel hareket yok:** konum/kamera/kayma **tam sayı sanat pikseli** (§9.3.4); panorama gezisi (C-07, Lissajous) **sanat pikselinde yuvarlanır**, hızı değil *konumu* kuantizelenir; kamera hareketi sanat pikselinin altında bırakılmaz.
- **İ sınıfı:** yumuşak kenar serbest; ama P öğeleriyle çakıştığı yerde (çerçeve, VFX) kenar **P tarafından** kesilir (dikiş P'dir).

#### 9.5.3 Dithering — nerede, nasıl

| Yer | Desen | Kural |
|---|---|---|
| Gökyüzü gradyanı | 2 bitişik rampa rengi arasında **checker** (2×2) → **Bayer 4×4** bant (4–6 satır) | Bant genişlikleri **eşit olmasın** (banding'i kırar) |
| Sis / pus | %25 · %50 · %75 checker katmanları (16×16 döşenebilir sprite) | Desen **sahne ızgarasına çivili**; kayarsa kaymasın, yalnız tam sayı adımla aksın |
| Işık havuzu kenarı | halkalar arasında 1 px checker | yalnız sahne ışıklarında |
| Karakter/ikon (< 32 px) | **yok** | küçük boyutta gürültü olur |
| Hareketli nesne | **yok** | titreşir (shimmer) |

Bayer 4×4 eşik matrisi (16 seviye): `0 8 2 10 / 12 4 14 6 / 3 11 1 9 / 15 7 13 5`. Çalışma zamanında bu desen **küçük bir döşeme sprite'ı** olarak (`ImageRepeat.repeat`, `FilterQuality.none`) uygulanır; shader gerekmez. Dithering'in "büyük gradyanlarda, seyrek" kullanımı ve kötü dithering'in yaygın hata olduğu: [Adobe](https://www.adobe.com/uk/products/firefly/discover/pixel-art-colour-palette.html), [Pixel Joint](https://pixeljoint.com/forum/forum_posts.asp?TID=15138).

#### 9.5.4 Kümeler, yetim pikseller, şerit ve tırtıklar

- **Yetim piksel ≤ %1** (yerli referans: ikon %1,00 · yoldaş %0,05 · eski sahne %0,17; §9.2.5) — QC kapısı.
- **Küme:** aynı renkli pikseller 2–3 pikselden küçük kalıp serpiştirilmez; ışık/gölge **kümeler** halinde.
- **Eğri:** doğal artışlı pikselle çiz (ör. 1-2-3-5); eşit uzunlukta "merdiven" yok. **Çift piksel (L köşe)** temizlenir.
- **Şerit (banding):** paralel kontur çizgileri aynı mesafede olmasın; eşit gradyan bantları dither ile kırılır.
- **Otomatik süzgeç:** AI/ölçekleme çıktısına **3×3 çoğunluk (mode) süzgeci** + yetim piksel silme; ardından insan geçişi (§9.8).

#### 9.5.5 Malzeme tarifleri (P sınıfı) — Anadolu sözlüğü

*(Mimari/tarih bilgisi [W]/[P] etiketli; "tarif" sütunu **[Ö]**.)*

| Malzeme | Rampa | Tarif (doku ritmi) | Işık notu |
|---|---|---|---|
| **Ahşap** | AHŞAP (bal) | Tahta derzi 4–6 px'te bir 1 px koyu; üst-sol kenarda 1 px açık; ağaç gözü en çok 2×2 koyu küme | form gölgesi alt-sağ; ton kayması sıcak→kırmızı-kahve |
| **Kesme taş (Selçuklu)** | PARŞÖMEN-koyu + ÇELİK | Sıra yüksekliği 4–6 px; derz 1 px koyu + üstte 1 px açık; sıralar yarım blok kayık; her 5–6 blokta bir farklı ton. *Sultanhanı (Aksaray) cephesi: yaklaşık 50 m genişlikte dışa taşan kapı (pishtaq), yarım silindirik kuleler, mukarnaslı kapı nişi* ([Wikipedia](https://en.wikipedia.org/wiki/Sultan_Han)) → 3 kademeli açık-orta-koyu "balpeteği" tekrarı | gölge soğuk (mor/kobalt) |
| **Kerpiç / sıva** | PARŞÖMEN-koyu + KIZIL TOPRAK-açık | Düz yüzey; seyrek 1 px leke ve çatlak; köşelerde 1 px aşınma | sıcak, düşük kontrast |
| **Kiremit** | KIZIL TOPRAK | 3 px yüksekliğinde yatay sıralar, her sıra yarım adım kayık; sırtta 1 px açık | gün batımı en çok burada okunur |
| **Peri bacası / tüf (Kapadokya)** | KIZIL TOPRAK-açık + PARŞÖMEN-koyu + hafif MOR gölge | Dikey, düzensiz oluklar (1–2 px koyu çizgi); tepede koyu "şapka" taşı; oyuk pencere/kapı **saf siyah değil `OUTLINE_DEEP`**. UNESCO tanımı: erozyonla oyulmuş volkanik arazi, kaya içine oyulmuş kiliseler, konutlar ve yeraltı yerleşimleri ([UNESCO](https://whc.unesco.org/en/list/357/)) | sabah/akşam pembe-turuncu |
| **Ahşap iskeletli Osmanlı evi (Safranbolu)** | AHŞAP + PARŞÖMEN | Çıkma üst kat, çapraz kirişler; UNESCO: Osmanlı ticaret kenti, Doğu–Batı kervan yolunda 13. yy'dan demiryoluna dek önemli konak noktası ([UNESCO](https://whc.unesco.org/en/list/614/)) | yağmurda koyulaşan ahşap (LUT) |
| **Su** | TURKUAZ + KOBALT | Yatay 1 px açık parıltı çizgileri (2 kare, 2–3 kare/sn); kıyıda köpük `CYAN_HI`+`FİLDİŞİ`; derinlik = rampa koyulaşması | gökyüzü rengini yansıt: faz LUT'u suyu da boyar |
| **Kar** | FİLDİŞİ | **Gölgesi soğuk** (`#75B7F0` / `#A8B5C2`) — ton kayması en bariz burada; kıvılcım için tek piksel `#FFF9EB` | kış LUT'u |
| **Kilim / halı** | NAR · ALTIN · TURKUAZ · FİLDİŞİ | 4–6 px'lik motif tekrarı; **elibelinde** (kadın/bereket) ve **koçboynuzu** (güç) en yaygın motiflerdir, ikisi birlikte "bereket" okunur ([Wikipedia](https://en.wikipedia.org/wiki/Elibelinde), [kilim.com](https://www.kilim.com/kilim-wiki/kilim-motifs/fertility)); kenarda 1 px saçak çizgileri | pazar/han iç mekânında renk çıpası |
| **Çini** | KOBALT · TURKUAZ · FİLDİŞİ · NAR (vurgu) | 16×16 karo, 2 px derz; lale/karanfil motifi 2 renk + zemin. İznik: kobalt-beyaz → turkuaz → **kırmızı (16. yy ortası)** ([KU CREES](https://crees.ku.edu/iznik)) | nadirlik çerçevesi, UI süsü |
| **Metal / bakır** | ALTIN + KIZIL TOPRAK-açık (bakır) · ÇELİK (demir) | 1 px `FİLDİŞİ` parıltı noktası (ışığa dönük kenar) | ocak ışığıyla turuncu kayar |
| **Deri / kumaş** | AHŞAP-SÖNÜK / ilgili rampa | Kıvrım 1 px koyu çizgi; desen en çok 2 renk | başörtüsü/şalvar için cilt-rampası ayrı |
| **Ateş / kor** | NAR → ATEŞ → ALTIN → FİLDİŞİ | 4 kare titreşim; kıvılcım 1 px, 3 kare yukarı | emissive + halka |
| **Bitki (zeytin, çam, servi, ardıç)** | ZEYTİN | Yapraklar 3×3 kümeler; gölge tarafı MOR/TURKUAZ'a kayar; servi/ardıç dikey koyu siluet | mevsim LUT'u en çok burayı etkiler |

### 9.6 Gün evresi, mevsim ve hava: **palet-LUT ile tek sanattan çok görünüm**

#### 9.6.1 Bugün ne var? **[P]**

- **Motor:** `DayPhase {dawn, day, dusk, night}`; `dayFrac = (totalRealSecondsElapsed % 3000) / 3000`; **şafak < 0,08 · gündüz < 0,60 · akşam < 0,68 · gece ≥ 0,68** (`game_engine.dart:1255-1262`). GDD ile uyumlu: **şafak 4 dk · gündüz 26 dk · alacakaranlık 4 dk · gece 16 dk** (1 oyun günü = 50 dk, GDD §7.1). `Season`: `(totalRealSecondsElapsed ~/ realSecondsPerSeason) % 4` (spring→winter). Dört bayram: **Hıdırellez** (bahar), **Yayla Göçü & Er Meydanı** (yaz), **Bağ Bozumu & Büyük Hasat** (güz), **Zemheri & Ocak Geceleri** (kış) (GDD §7.1).
- **Hava durumu motorda yok** (aramada `weather` sıfır eşleşme). "Toroslar'da tipi" gibi *Bölgesel Durum*lar (GDD §7.2) metin/tellal olarak var.
- **Arayüz:** faz ve mevsim **yalnız etiket/tellal metni** için kullanılıyor (`main.dart:732-744`); **sahne ışığı değişmiyor**. Zaman çarpanı (A-01/A-05): varsayılan 4×'te gündüz ≈ 6,5, gece ≈ 4 gerçek dakika; 20× test hızında şafak 12 sn.
- **Sonuç:** "1 mevsim = 1 gerçek hafta" ve "gece 16 dk" gibi güçlü zaman fikirleri **görsel olarak karşılıksız**; oyuncu gecenin geldiğini yalnız bir etiketten öğreniyor.

#### 9.6.2 Hedef: bir sahne, bir sanat; 4 faz × 4 mevsim × hava

| Katman (aşağıdan yukarı) | İçerik | Üreten | Maliyet |
|---|---|---|---|
| 0 Gökyüzü | faz'a göre ayrı küçük sprite (dither'lı gradyan + güneş/ay/yıldız) | sanatçı (4 küçük dosya) | düşük |
| 1 Sahne tabanı | gündüz paletiyle çizilmiş P sahne | sanatçı | ana iş |
| 2 Mevsim örtüsü | kar örtüsü, yaprak rengi (ağaç sprite 4 varyant ya da palet kaydırma), çiçek | sanatçı + araç | orta |
| 3 **LUT** | faz × mevsim bileşik renk eşlemesi (palet-koruyan) | **araç** (betik) | düşük |
| 4 Işık katmanı | pencere/lamba/ocak maskeleri (faza göre aç/kapa) | sanatçı (maske) + kod | düşük |
| 5 Işık havuzları | basamaklı halkalar (§9.4.4) | sprite + kod | düşük |
| 6 Hava parçacığı | yağmur/kar/yaprak/toz/sis | sprite + kod | düşük |
| 7 Son işlem | vinyet (3 basamak), sıcak/soğuk ayrışması | kod | düşük |

#### 9.6.3 Palet-koruyan LUT: faz ve mevsim parametreleri **[Ö — başlangıç değerleri, sanatla birlikte ayarlanır]**

**Fikir:** 62 renklik paletin her rengi için faz başına hedef rengi **elle yazma**; bunun yerine her faz/mevsim için küçük bir dönüşüm tanımla (OKLab'da `ΔL`, kroma çarpanı `C×`, renk tonu karışımı) → sonucu **en yakın palet rengine kilitle** → çıktı yine paletin içinde kalır (palet-koruyan LUT). `bake_phases.py` bunu sahne PNG'lerine uygular.

| Faz | ΔL | C× | Ton (palet jetonu) | Karışım | Gölge rengi / uzunluk | Işık katmanı |
|---|---:|---:|---|---:|---|---|
| **Şafak** (4 dk) | −0,03 | 0,90 | `NAR-açık #D95B52` + gökte MOR | %10 | MOR-koyu, uzun | sönüyor |
| **Gündüz** (26 dk) | 0 | 1,00 | — | 0 | MOR-hafif / ÇELİK-koyu, kısa | kapalı |
| **Alacakaranlık** (4 dk) | −0,05 | 1,08 | `ATEŞ #E5692E` | %14 | MOR-koyu, uzun | açılıyor |
| **Gece** (16 dk) | −0,22 | 0,65 | `NIGHT_INK #171D2E` + `KOBALT-koyu` | %30 | `NIGHT_INK` | **açık** |

| Mevsim | ΔL | C× | Ton | Karışım | Ek |
|---|---:|---:|---|---:|---|
| **Bahar** | +0,02 | 1,05 | `ZEYTİN-açık #84A94B` | %6 | çiçek/yaprak parçacığı; Hıdırellez dilek ağacı |
| **Yaz** | +0,03 | 1,10 | `SAFRAN #F2C94C` | %6 | bozkır sararır; yayla çimeni; Er Meydanı flamaları |
| **Güz** | −0,02 | 1,00 | `KIZIL TOPRAK #A64B32` | %10 | yaprak turuncu-kızıl; Bağ Bozumu sepetleri |
| **Kış** | +0,04 | 0,60 | `ÇELİK-açık #A8B5C2` + `KOBALT-açık` | %16 + %6 | kar örtüsü; çatıda kar; Zemheri/Ocak Geceleri'nde ocak ışığı güçlenir |

*Ton döndürme (Δh) tüm renklere uygulanmaz* (yeşiller maviye/sarıya kayıp bozulur); ton etkisi **karışımla** verilir, Δh yalnız gölge/ışık adımlarına seçici uygulanır.

**Geçişler:** faz değişince motorun `currentDayPhase` değeri değiştiği an **8–12 gerçek saniyelik** çapraz geçiş başlar (hızdan bağımsız, §8.9 G6); uygulama açılışında/çevrimdışı dönüşte **animasyonsuz** doğru faza oturur. Mevsim değişimi **gün evresi sınırına** (şafak) bağlanır, ortada ani sıçrama olmaz.

#### 9.6.4 Uygulama yolları (kolaydan zora)

| Aşama | Yol | Süre **[Ö]** | Artı | Eksi |
|---|---|---|---|---|
| **0 — prototip** | `ColorFiltered` + `ColorFilter.matrix` (5×4 renk matrisi) ile tint | 0,5 gün | 1 saatte görünür | palet dışı renk, çamurlaşır; yalnız denemek için |
| **1 — önerilen** | **Ön-pişirilmiş varyantlar:** `bake_phases.py` → `{sahne}_{faz}.png` (+ mevsim); çalışma zamanında bitişik iki faz `Opacity` ile çapraz geçer; ışık katmanı faza göre açılıp kapanır | 3–5 gün | **shader yok**, web güvenli, deterministik; boyut: sahne 2–30 KB × 4 faz ≈ 0,1 MB | geçiş anında ara renkler (8–12 sn, kabul edilebilir) |
| **2 — opsiyonel** | **Palet-LUT shader** (`FragmentProgram`): sahne "indeks haritası" + `62×N` LUT şeridi; `mix(lutA[i], lutB[i], t)` | 2–4 gün | tam palet-saf geçiş; 1 PNG | **[?]** web (CanvasKit/Skwasm) ve Impeller'da denenmeli ([Flutter fragment shader belgesi](https://docs.flutter.dev/ui/design/graphics/fragment-shaders)); indeks haritası için ayrı varlık hattı |
| **3 — gerek yok** | Dinamik ışık (normal harita, gölge haritası) | haftalar | Sea of Stars bunu özel bir render hattıyla yaptı ve **ışığın üretim hattını belirlediğini** söylüyor ([MobileSyrup](https://mobilesyrup.com/2023/09/11/sea-of-stars-level-design-sabotage-studio-thierry-boulanger-interview/)) | bu ölçekte maliyet/yarar kötü |

**Alan emsalleri [W]:** *Graveyard Keeper*, gün evreleri/bölgeler için **10 farklı LUT** kullanır ve ışık rengini gradyanla verir ([Game Developer](https://www.gamedeveloper.com/programming/graveyard-keeper-how-the-graphics-effects-are-made)); *LutLight2D*, parlaklığa göre rampa LUT'una bakan 2B ışık shader'ıdır ([GitHub](https://github.com/unitycoder/LutLight2D)). Uyarı: her piksel için "palette'te hangisi?" eşlemesi yapmak ekran boyutunda pahalıdır; **şerit-LUT veya indeksli yaklaşım** pratiktir (bir Godot palet takası öğesinin notu) — bu yüzden Aşama 1 önerilir.

**Bileşen taslağı (Aşama 1)** — motor mantığına dokunmaz, yalnızca okur:

```dart
enum LightPhase { dawn, day, dusk, night }          // DayPhase ile birebir eşlenir

class AmbientDirector extends ChangeNotifier {
  LightPhase from = LightPhase.day, to = LightPhase.day;
  double t = 1.0;                                    // 0 → 1 geçiş ilerlemesi
  static const fadeSeconds = 10.0;                   // hızdan bağımsız, gerçek saniye

  void onEnginePhase(DayPhase p, {required bool instant}) {
    final next = LightPhase.values[p.index];
    if (next == to) return;
    from = instant ? next : to;
    to = next;
    t = instant ? 1.0 : 0.0;
    notifyListeners();
  }
  void tick(double realDt) {                         // UI döngüsünden (100 ms) çağrılır
    if (t >= 1.0) return;
    t = (t + realDt / fadeSeconds).clamp(0.0, 1.0);
    notifyListeners();
  }
}
// Çizim: sahneFaz(from) altta, sahneFaz(to) üstte Opacity(t); ışık katmanı: night/dusk'ta açık.
```

#### 9.6.5 HD-2D'den ödünç: "HD-2D-lite" son işlem

HD-2D'nin tarifi: piksel sprite + 3B dünya + tilt-shift, alan derinliği, bloom, hacimsel ışık, sis, parçacık ([Wikipedia](https://en.wikipedia.org/wiki/HD-2D)). Bizde **blur/bloom yok** (sıfır bulanıklık kuralı); alınacaklar: (1) **vinyet** — 3 basamaklı, palet renginde (`OUTLINE_DEEP` %10/%18/%26); (2) **sıcak-soğuk ayrışması** — ışığa dönük yüzler sıcak, gölgeler soğuk (LUT'ta zaten); (3) **ışık huzmesi** — 3 şeritlik "tanrı ışığı" sprite'ı (han penceresi, mağara ağzı); (4) **parçacık katmanları** — ön plan (iri, hızlı), arka plan (küçük, yavaş) iki derinlik. Bulanıklık gereken yerde (uzak dağ/sis) **dither deseni** blur'un yerini tutar.

#### 9.6.6 Hava: kozmetik, deterministik, kayıtsız

Motorda hava yok; **kayıt alanı eklemeden** üretilir: `weatherFor(seed, gameDay, season)` → `{açık, bulutlu, yağmur, kar, sis, fırtına}`. Aynı kayıtta aynı gün aynı hava çıkar; çevrimdışı kalınca bile tutarlıdır.

```dart
Weather weatherFor(int seed, int gameDay, Season s) {
  final rng = SeededRng((seed ^ (gameDay * 0x9E3779B1)) & 0xFFFFFFFF); // SeededRng: anatolia_core [P]
  rng.nextUint32(); rng.nextUint32();                                    // xorshift ısınması
  final r = rng.nextDouble();
  final w = _weights[s]!;                                                // mevsim → [açık, bulutlu, yağmur, kar, sis, fırtına]
  var acc = 0.0;
  for (var i = 0; i < w.length; i++) { acc += w[i]; if (r < acc) return Weather.values[i]; }
  return Weather.clear;
}
// Örnek ağırlıklar [Ö]: bahar .45/.25/.22/.00/.06/.02 · yaz .70/.15/.05/.00/.02/.08 · güz .35/.30/.22/.00/.10/.03 · kış .30/.20/.05/.35/.08/.02
```

- **Oyun etkisi:** varsayılan **yok** (yalnız tema + ses). İsteğe bağlı: yolculukta kar `×0,85` zaten var **[P: `game_engine.dart:1806`]**; yağmur/sis için ±%5 kozmetik-ötesi etki **yalnız denge ekibi onaylarsa**.
- **Parçacık bütçesi:** sahne başına ≤ 60 sprite; yağmur = 2 kareli çizgi (1×4 px); kar = 1×1/2×2 piksel; yaprak/petal = 3×3, 4 kare; sis = dither desenli döşeme; **yıldırım** = 2 kare tam ekran beyaz-krem flaş (≤ 3/sn; fotosensitif eşiği için WCAG "üç yanıp sönme" ölçütünü uygula **[?]**) ve "hareketi azalt" ayarında kapalı (§8.9).
- **Çevrimdışı ve bildirim:** hava çevrimdışı özet metnine bile girebilir ("kar yağdı, kervan yavaşladı") — hikâye hissi, sıfır maliyet.

#### 9.6.7 Bellek ve boyut

P sahne 224×108×4 B ≈ **97 KB** çözülmüş RGBA; yalnız **geçerli + sonraki faz** bellekte (≈ 0,2 MB). Karşılaştırma: bugünkü AI sahne 768×432 ≈ 1,3 MB çözülmüş, diskte ortalama 689 KB (§9.2.3). 25 sahne × 4 faz P varyantı diskte ≈ **0,2–3 MB** (2–30 KB × 100); aynı kapsam İ sınıfında ≈ **70 MB** olurdu (25 × 4 × ≈ 0,69 MB).

### 9.7 Mekân tasarımı

#### 9.7.1 Sahne bandı kompozisyonu — kurallar **[Ö; kaynaklar belirtilen yerde]**

**Biçim:** 16:9; **224×108** sanat pikseli çizilir (192×108 görünür + her yanda 16 px taşma; §9.3.3). Sahne kameraya bağlı değildir; idle oyunda **kamera sabittir**, hareketi mikro animasyon taşır.

| Katman (arkadan öne) | İçerik | Paralaks | Palet/değer |
|---|---|---|---|
| **L0 Gök** | faz sprite'ı (dither'lı gradyan, güneş/ay/yıldız) | statik / çok yavaş bulut kayması (1 px / 3–4 sn) | en açık, en soğuk |
| **L1 Uzak silüet** | dağ, uzak şehir, kervan çizgisi | 0,1–0,2 | düşük kontrast, **çizgisiz**, hafif soğuk (atmosferik perspektif) |
| **L2 Orta plan** | binalar, ağaçlar, tepeler | 0,4–0,6 | orta kontrast; çizgisiz veya yumuşak çizgili |
| **L3 Oyun alanı** | zemin, **sprite'lar**, etkileşimli prop'lar | 1,0 | en yüksek kontrast ve doygunluk; `OUTLINE` çizgili |
| **L4 Ön plan silüeti** | dal, direk, perde, sancak (kenarlarda) | 1,3–1,5 | koyu rampa, çerçeve etkisi |

- **Paralaks**, katmanın algılanan uzaklığına göre hız farkıdır: arka plan odaktan yavaş, ön plan hızlı ([Pixelblog #23](https://www.slynyrd.com/blog/2019/11/12/pixelblog-23-parallax-scrolling), [Tuts+](https://code.tutsplus.com/parallax-scrolling-a-simple-effective-way-to-add-depth-to-a-2d-game--cms-21510t)). Topluluk pratiği: arkadan öne çalış, **çok küçük çözünürlükte** eskiz yap, her katmanı bir öncekinden biraz daha koyu tut ([itch.io forumu](https://itch.io/post/13089129) — forum düzeyi). Idle sahnede kamera durduğu için **gerçek paralaks yalnız yol sahnesinde** (§9.7.4) kullanılır; diğer sahnelerde dokunuşta 2–3 px'lik "eğilme" (tilt) veya hiç.
- **Değer yapısı:** zemin–orta–ön üç değer düzlemi; **kısık göz testi** (gözü kıs, sahnede 3 düzlem ve ana odak okunmalı). Karakterler zeminden **1–2 rampa adımı daha açık/doygun** olmalı (figür–zemin ayrımı).
- **Odak:** ana etkileşimli nesne (han kapısı, ocak, tezgâh) en yüksek kontrast ve en doygun rengi taşır; **üçte bir** noktalarına yerleşir; yol/ışık çizgisi gözü ona götürür.
- **Ufuk:** bozkır/yayla — sahne yüksekliğinin **%35–40**'ı (büyük gök); şehir/han — **%55–60**.
- **Ölçek:** insan sprite'ı (48 px) sahne yüksekliğinin ≈ %44'ü (han içi/yakın), 32 px'lik orta plan figürü ≈ %30'u (dış mekân).
- **Mikro animasyon bütçesi (sahne başına 3–5 öğe):** sancak/bayrak 3 kare · baca dumanı 4 kare · su parıltısı 2 kare · bulut 1 px/3–4 sn · kuş 4 kare (nadir) · kandil/ocak 3 kare · NPC bekleme döngüsü (§10). Her öğe **≤ 4 kare, ≤ 8 kare/sn**. Su ve ateş için **palet döngüsü** (aynı kareyi iki rampa eşlemesiyle sırayla göstermek) eski-usul bir kare tasarrufudur **[Ö]**; LUT Aşama-2 ile gelir (§9.6.4).
- **Okunabilirlik testi:** gri tonlama + %50 boyut + **360 dp telefon** (3 test birden).

#### 9.7.2 Bölge kitabı (görsel İncil) — 7 bölge

*(Bölge/şehir/han adları ve seviye bantları DUNYA-HIKAYE §1.1 **[P]**; mimari/malzeme bilgisi **[W]** etiketli yerde kaynaklı, geri kalanı **[Ö]**.)*

| Bölge | Siluet ve mimari | Palet odağı | Işık ve evreler | İmza hareket | Dikkat |
|---|---|---|---|---|---|
| **1 · İç Anadolu / Bozkır** (Lv 1–30) Gökçepınar, Sivas, Kayseri, Ankara, Konya; Sultan Hanı, Kervanpınar Hanı | Geniş ufuk, tek kervan yolu. **Kervansaray cephesi:** Sultanhanı (Aksaray) için anıtsal kapı dışa taşar, yarım silindirik kuleler ve mukarnaslı niş; **avlu ortasında kemerler üstünde köşk mescit**, karşıda kapalı kış salonu ([Wikipedia](https://en.wikipedia.org/wiki/Sultan_Han)) | PARŞÖMEN-koyu + SAFRAN (kuru ot) + KIZIL TOPRAK-açık; geniş TURKUAZ-açık/KOBALT-açık gök; yeşil az | Net, yüksek kontrast; sabah/akşam **uzun gölge**; gece: yıldızlı geniş gök (KOBALT-koyu/`NIGHT_INK`) | Ot dalgası (2 kare), toz, ufukta kervan, han bacası dumanı | **Yatay monotonluk:** ön plana kuyu, çoban ateşi, taş yığını. İlk 5 dakikanın görsel vaadi bu bölgede (§5) |
| **2 · Kapadokya & Kızıl Vadi** (Lv 20–45) Göreme, Derinkuyu, Niğde; Tuz Hanı | **Peri bacaları**, kayaya oyulmuş konut/kilise cepheleri, güvercinlik delikleri; Derinkuyu'da dar koridor, havalandırma bacası. UNESCO: erozyonla biçimlenmiş volkanik arazi, kaya içi kilise/konut ve birbirine bağlı yeraltı yerleşimleri ([UNESCO](https://whc.unesco.org/en/list/357/)) | KIZIL TOPRAK-açık + PARŞÖMEN + MOR gölge; oyuk içleri `OUTLINE_DEEP`; gök KOBALT | Şafak/akşam **pembe-turuncu** en güçlü; yeraltında tek meşale (3 halka) | Güvercin sürüsü (4 kare), kum, meşale titreşimi | **Anakronizm yok** (sıcak hava balonu, turistik doku); dinî yapı cepheleri saygılı, fresk ayrıntısı stilize |
| **3 · Batı & Orta Karadeniz** (Lv 30–60) Safranbolu, Kastamonu, Amasya, Sinop; Çamlıbel Hanı (kışın karlı) | Yamaca dizili **ahşap iskeletli, çıkmalı konaklar:** Safranbolu, Doğu–Batı kervan yolunda 13. yy'dan demiryoluna dek önemli bir konak noktası olan Osmanlı ticaret kenti ([UNESCO](https://whc.unesco.org/en/list/614/)); Sinop'ta tersane ve sur | AHŞAP + ZEYTİN-koyu + TURKUAZ-koyu; sis ÇELİK-açık | Puslu, düşük kontrast; sık yağmur; Çamlıbel'de kış | Sis katmanı kayması, yağmur, baca dumanı, tersane halatı | Kemençe/horon klişesi yerine **gündelik iş** (kereste, balık). Taban oyunda ton **hafif** kalsın: DLC-1'in gotik tonu buradan kademeli açılır |
| **4 · Marmara & İstanbul** (Lv 45–85) Kapalıçarşı, Galata, Liman; Bursa, İznik, Edirne | Kubbe + iki minare siluetleri (**stilize**, tek bir gerçek yapının kopyası değil), Galata Kulesi (mevcut `scene_galata`), galeler; Kapalıçarşı: kemerli, **tavan deliklerinden ışık huzmeli** iç mekân; İznik çini panelleri | TURKUAZ + KOBALT + NAR + ALTIN; gece mavi-mor. **İznik:** kobalt-beyaz → turkuaz → 16. yy ortasında kırmızı ([KU CREES](https://crees.ku.edu/iznik)) | İç mekânda ışık huzmesi; liman sabah sisi; gece kandil/fener | Martı (4 kare), gemi sallanışı, kalabalık siluet akışı, sancak | **Kozmopolit kalabalık:** 4 cilt rampası + kıyafet çeşitliliği; dönem uyumu (**gaz lambası yok**) |
| **5 · Ege Kıyıları** (Lv 55–85) İzmir, Efes, Bergama, Bodrum | Antik mermer sütun/tiyatro kalıntıları, liman kalesi, zeytinlik yamaçlar; Venedik/Ceneviz iskelesi **[Ö; kaynak aranmadı]** | FİLDİŞİ/PARŞÖMEN (mermer) + KOBALT deniz + ZEYTİN | Parlak, kısa öğle gölgesi, altın akşam | Yelken, zeytin dalı, deniz parıltısı (palet döngüsü), dalga köpüğü | "Kalıntı" ile "yaşayan şehir"i **palet sıcaklığıyla** ayır (kalıntı = soluk) |
| **6 · Akdeniz & Toroslar** (Lv 50–80) Antalya, Alanya, Isparta; Evdir Hanı | Toros kaya duvarı + karlı zirveler; **Alanya:** kale yamacında liman, **Kızıl Kule** (1226, sekizgen, kırmızı tuğla; ≈ 33 m yükseklik, ≈ 29 m çap) ve Selçuklu tersanesi ([Wikipedia](https://en.wikipedia.org/wiki/Red_Tower_(Alanya))); Isparta gül bahçeleri | KIZIL TOPRAK + TURKUAZ + ZEYTİN + NAR/ATEŞ (narenciye); **bölge uzantısı: gül pembesi `#F78CA7`** (varlıklarda zaten var, §9.2.1) | Sıcak-nemli; gün batımı kızıl; geçitte öğleden sonra sisi | Gül yaprağı parçacığı, dalga, dağda bulut gölgesi | Tersane tarihi kaynaklarda 1221/1227 çelişiyor ([Wikipedia](https://en.wikipedia.org/wiki/Red_Tower_(Alanya)) ↔ [Turkish Archaeo News](https://turkisharchaeonews.net/node/46)) — oyunda tarih yazma |
| **7 · Fırat & Güneydoğu Kapısı** (Lv 65–99) Malatya, Gaziantep, Mardin | **Mardin:** kayalık, basamaklı tepeye kademeli dizilmiş, **ovaya (güneye) bakan kireçtaşı evler**; yerel taş pembeden sarıya ve krem-beyaza uzanır ("Mardin taşı"); aşağıda Mezopotamya ovası; Zinciriye/Kasımiye gibi medreseler (UNESCO **Geçici Liste**'de; *Dünya Mirası Listesi'nde değil*) ([UNESCO](https://whc.unesco.org/en/tentativelists/1406)). **Gaziantep:** Bakırcılar Çarşısı — ahşap örtülü dükkânlar, taş döşeli sokaklar, yaklaşık dört yüzyıllık çekiç sesi; kazıma ve (19. yy ikinci yarısından itibaren) zımba süsleme ([Türk seyahat yazısı](https://turkishtravelblog.com/coppersmith-bazaar-gaziantep/), [akademik makale](https://dergipark.org.tr/tr/download/article-file/223402)) | PARŞÖMEN-koyu + KIZIL TOPRAK-açık (bal-kireçtaşı); **bakır = ALTIN + KIZIL TOPRAK-açık**; gece derin KOBALT-MOR | Sert öğle ışığı, **sıcak titreşimi** (dither dalga, 2 kare); akşam bal-altın | Bakır çekiç kıvılcımı (2 kare, ses senkron), kervan tozu, ufukta ova sisi | "Egzotik Doğu" klişesinden kaçın; Mardin'in çok katmanlı mirası (Süryani, Ermeni, Arap, Kürt, Türk) **tek kimliğe indirgenmesin**; yerel danışman **[Ö]** |

**Bölge uzantısı kuralı:** her bölge/DLC **≤ 8 renk** ekleyebilir (JSON'da `region_ext`); bu renkler yalnız o bölgede kullanılır; bir sahnede **toplam ≤ 40 renk** (ana palet + uzantı); DLC yüklü değilse ana palet etkilenmez.

**DLC bölge uzantıları ve ışık imzaları** (renkler OKLCH'de hesaplandı, gamut içi; **[Ö]**):

| DLC | Mekân | Uzantı (`region_ext`) | **İmza ışık** | İmza hareket / dikkat |
|---|---|---|---|---|
| **Karadeniz'in Gölgesi** | Trabzon Limanı · Zigana · Sarp Manastır · Sisli Yayla | `#A2BEBD` sis-açık · `#6A8E8E` sis-orta · `#1B5A3E` çam-yosun · `#043127` çam-derin · `#4A585E` ıslak taş | **Tek sıcak fener** (`ALTIN`) soğuk yeşil-mavi dünyada; fener yarıçapı hem görsel hem mekanik | Yoğun sis (dither %50/%75, iki hız), yağmur, kuzgun. "Sarp Manastır" kurgusal: **gerçek manastırın kopyası değil** |
| **Şahmaran'ın Bahçesi** | Tarsus · Gülek Boğazı · Yılanlı Kanyon · Yeraltı Bahçesi | `#179765` zümrüt-pul · `#074631` zümrüt-koyu · `#87E3C4` kristal · `#A2CE72` mantar ışığı · `#3B2A1C` mağara-kahve | **Üç kaynak:** mantar + kristal + fener (§9.4.4 kuralı) | Kristal kıvılcımı (2 kare), su damlası (3 kare), mantar nabzı (yavaş). *Yılan korkusu ayarı:* silüet/stilize |
| **İstanbul'un Hayaleti** | Yerebatan Sarnıcı · Galata tünelleri · terk tersane · Haliç | `#02353A` sarnıç suyu · `#798898` Haliç sisi · `#3B5876` yağmur mavisi · `#3C434D` ıslak kaldırım | **Sarı yağ kandili** mavi-mor gecede; sarnıçta su yansıması | Yağmur halkaları (3 kare), sütun ormanı + ters yansıma (2 kare dalga). **Şiddet görsel değil**: iz/gölge/ipucu |
| **Gökten Düşen: Kızıl Krater** | Van Gölü kıyısı · Bazalt Geçidi · Kızıl Krater · Rasat Kulesi | `#2B2E36` bazalt-koyu · `#595D69` bazalt-orta · `#1AD1D1` meteor-turkuaz · `#C3F3EF` meteor-çekirdek · `#903129` krater-kızıl · `#41305E` gök-mor | Göktaşının **soğuk turkuazı** — taban oyunda bulunmayan tek "yabancı" renk | Yavaş nabız (4 kare), kıvılcım, rüzgârlı kar. `#1AD1D1` DLC dışında **hiçbir yerde** kullanılmaz |

#### 9.7.3 Sahne kataloğu ve ilk dikey dilim

GORSEL-REHBER §3: "18 sahne (7 bölge + han/maden/deniz) + DLC başına +4". Mevcut durum ve önerilen hedef:

| Grup | Mevcut **[P]** | Hedef | Not |
|---|---|---|---|
| Şehir/pazar/han (Meydan, Bedesten, Liman, Kervan, Ara sokak, Galata, Sultan Hanı, Han iç) | 8 AI sahne (İ), 5,5 MB | **P'ye yeniden** (alt-boya olarak mevcut sahne) | C-04 artıkları (kurdele, "ANATOLIA" tabelası) ayıklanır |
| Zanaat (maden, orman, aktar, demirhane, mutfak, simya) | 6 yer tutucu (P, düz şekil, 3–4 KB) | 6 yeni P sahne, **her birinde iş animasyonu** | C-03 |
| Savaş zemini | 5 yer tutucu | **7** (7 düşman için; Erciyes ateş ruhu ve Şahmaran muhafızı yeni) | golemdeki "buz sivrisi" mantık hatası düzelir |
| Bölge panoramaları | 1 (Meydan) | 7 (bölge başına 1) | §9.7.2 kartları |
| Mülk sahneleri (Köy Evi, Konak, Han, Bedesten, Kale) | — | 5 (★ ile **yükselen** oda; §9.7.5 fikir 1) | ★ giderleri (§4.6) |
| **Toplam taban** | 19 | **≈ 33** (+ DLC başına 4) | belge hedefi 18'i aşar; Bölge-1 öncelikli |

**İlk dikey dilim (T45) — "Bölge 1, Sultan Hanı"** (5 sahne × 4 faz = 20 PNG): (1) Sultan Hanı **dış** (mevcut `scene_sultan_hani` alt-boya), (2) Han **iç/oda** (ocak, masa, pano), (3) **Bozkır yolu** (3 katmanlı yol sahnesi, §9.7.4), (4) Bozkır **savaş zemini** (kurt), (5) **Maden** (Sivas) zanaat zemini. Hedefler: sahne başına ≤ 40 renk, ≤ 3 mikro animasyon, 4 faz LUT, `palette_lint` yeşil, kontak sayfası onayı. Prop seti ≈ 40–60 parça (tezgâh, çuval, çömlek, fıçı, halı, kuyu, tabela…).

#### 9.7.4 Harita ve yolculuk görselleri

- **Harita:** **§9.10'a taşındı ve değişti.** İlk taslağımda 7 harita "parşömen illüstrasyon (İ)" kalacaktı; ürün sahibinin geri bildirimi (İstanbul'da surların içinde gemili deniz, suya oturan sur, haritalar arası tutarsızlık) ve ölçümlerim (§9.10.1–§9.10.2) bunu çürüttü. **Yeni karar:** haritalar **veri olarak** (8×8 karo haritası) kurulur, derleyiciyle PNG'ye çevrilir, bir **linter** coğrafi mantığı denetler; hedef tuval bölge 224×336, dünya 336×224 sanat pikseli. Düğüm sprite'ları (köy/han 16, kasaba 24, kale 32), kesikli yol ve kervan sprite'ı (4 kare yürüme) bu hatta oturur.
- **Yolculuk = canlı "yol sahnesi":** seyahat sırasında yatay kayan **3 katmanlı** yol (L1 uzak silüet 0,15 · L2 orta 0,5 · L3 yol 1,0); hız = seyahat hızı (kışta ×0,85 **[P]** → hem kaymanın hem sprite karelerinin hızı düşer); ilerleme çubuğuyla senkron; gün-gece LUT'u yola da uygulanır. **Idle oyunda gerçek paralaksı kullanabileceğin tek yer** budur ve "yolculuk" eylemini (şimdi yalnız bir sayaç) oynanış gibi hissettirir.

#### 9.7.5 "Mekân hikâye anlatır" — fikirler **[Ö]**

1. **Han odası ilerlemenin aynasıdır:** başta çıplak oda; her ★ kademesinde kalıcı detay (halı, sancak, çini, mühür vitrini). İlerleme sahnede görünür, ekran görüntüsü paylaşılır (★ giderlerine bağlı, §4.6).
2. **Karar yankısı = LUT:** ana hikâyedeki kalıcı kararlar (ör. Kadim Mühür'ü **uyandırmak mı, mühürlemek mi** — GDD'ye göre bölgenin gece olayları değişir) **gece LUT'unu** değiştirir (`seal_awake`: mor-turkuaz parıltı / `seal_sealed`: sakin mavi). Ucuz (bir LUT satırı), güçlü geri bildirim (§7.7.1 dört kanallı sonuç tasarımıyla birlikte).
3. **Bayram dekoru:** Hıdırellez dilek ağacı (dallarda renkli bez) · yayla flamaları · bağ bozumu sepetleri · zemheri ocak ateşleri — sahne **haftalık kartpostal** olur (GDD §7.1).
4. **Pano ve tellal görünür:** Han Söylenti Panosu sahnede fiziksel pano; yeni söylenti = panoda yeni kâğıt (kıpırtı); dokununca ilgili ekran açılır (§8).
5. **NPC rutini sahnede:** gündüz pazarda, gece handa (§7.4); sprite'ı o vakitte yerinde bekler, dokununca konuşur.
6. **Gizli detaylar (merak ödülü):** sahnede 2–3 küçük etkileşim (kedi, güvercin, sandık, duvar yazısı); günlük ≤ 3, tek dokunuş = tek mikro ödül (juice, §5.5).
7. **Gece ayrıca ödüllüdür:** yalnız gece handa görülen NPC/olaylar (GDD §7.3) — oyuncu geceyi **görsel olarak da** bekler (16 dakikalık gece).
8. **Her DLC'nin tek imza ışığı** (fener / üç kaynak / sarı kandil / yabancı turkuaz): oyuncu ışığı okuyarak "nerede olduğunu" bilir.
9. **Kalıntı ↔ canlı şehir:** Efes/Bergama gibi yerlerde kalıntı **soluk**; hikâye ilerledikçe bir detay "canlanır" (palet doygunluğu artar) — anlatı = doygunluk.
10. **Foto modu:** UI'siz sahne yakalama + "Han manzarası" paylaşımı (§5/§6 organik büyüme) — yalnızca açık ve isteğe bağlı.

### 9.8 Üretim hattı v2, kalite kapıları ve hukuk

#### 9.8.1 Hat (P ve İ için ayrı)

```text
P sınıfı:  brief → referans/alt-boya (AI İ üretimi ya da mevcut sahne) → pixelize (kutu örnekleme + 3×3 çoğunluk süzgeci + palet kilidi)
           → İNSAN rötuşu (Aseprite; yetim piksel, kümeler, ton kayması, ışık yönü) → palette_lint + kontak sayfası → atlas/manifest → oyun
İ sınıfı:  brief → AI üretimi → renk derecelendirme (gradyan eşlemesiyle rampa ailesi) → piksel çerçeve → ×1/×2/×3 ön küçültme → lint (boyut, opaklık) → oyun
```

Önceki (belge) hattı P sınıfı için **tek adımda** biter; ölçümümüz (§9.2.5) bunun **taslak** ürettiğini ve **insan rötuşu** gerektirdiğini gösterdi. AI'nin değeri **alt-boya ve kompozisyon**; "bitirme" insan/araç işidir.

#### 9.8.2 Kalite kapıları (QC) — `palette_lint`

| Kapı | Ölçüt | Sınıf | Yöntem |
|---|---|---|---|
| K1 Palet | opak piksellerin **%100'ü** ANATOLIA-SUN-64 (+ ≤ 1 bölge uzantısı) | P | otomatik |
| K2 Izgara | yerli ızgara bloğu (tam sayı) algılanır; kaçak/yarım blok yok | P | otomatik (`native_grid.py` mantığı) |
| K3 Yetim piksel | ≤ %1 | P | otomatik |
| K4 Alfa | yalnız 0 / 255 | P | otomatik |
| K5 Dış çizgi | sınır piksellerinin ≥ %90'ı `OUTLINE` ya da sel-out rampa adımı | P | otomatik |
| K6 Renk bütçesi | ikon ≤ 12 + çizgi · sprite ≤ 16 · sahne ≤ 40 | P | otomatik |
| K7 Işık yönü | parlaklık ağırlık merkezi sol-üstte (uyarı, hata değil) | P | otomatik + göz |
| K8 Okunabilirlik | gri tonlama + %50 boyutta silüet okunur | P/İ | göz (kontak sayfası) |
| K9 İ kuralları | çerçeve var; ×1/×2/×3 sürümleri üretilmiş; NN ile çizilmiyor | İ | otomatik + kod incelemesi |
| K10 Kayıt | `provenance.json`: model, istem, tarih, kaynak, insan rötuşu var/yok | tümü | zorunlu |

#### 9.8.3 Telif, mağaza beyanı ve içerik hukuku (bilgilendirme; **hukuki görüş değildir [?]**)

- **ABD Telif Bürosu (Ocak 2025, Part 2):** yalnız **istemler** (ayrıntılı olsa bile) kullanıcıyı yapıtın yazarı yapmaz; yazarlık, çıktının **insan eliyle üretilen** kısımlarından, AI malzemesinin yaratıcı **seçimi/düzenlenmesi/değiştirilmesinden** ya da AI'nin yardımcı araç olarak kullanılmasından doğabilir; AI kısımlarının beyan edilmemesi tescilin iptaline yol açabilir ([Copyright Office](https://www.copyright.gov/newsnet/2025/1060.html), [Library of Congress blogu](https://blogs.loc.gov/copyright/2025/02/inside-the-copyright-offices-report-copyright-and-artificial-intelligence-part-2-copyrightability/)). **Pratik çıkarım [Ö]:** saf AI çıktısına güvenme; P sınıfındaki **insan rötuşu** hem kalite hem hak güvencesidir; `provenance.json` bunun kanıtıdır. Türkiye'de durum için avukat **[?]**.
- **Steam:** Valve'in İçerik Anketi, geliştirme sırasında **önceden üretilmiş** AI içeriğini (sanat, kod, ses) ve oyun sırasında **canlı üretilen** içeriği ayrı sorar; beyanın bir kısmı mağaza sayfasında yayımlanır; Ocak 2026 güncellemesiyle odak "oyuncunun tükettiği içerik"e çekildi ve arka plandaki verimlilik araçları beyan gerektirmiyor ([PC Gamer](https://www.pcgamer.com/software/ai/steam-updates-ai-disclosure-form-to-specify-that-its-focused-on-ai-generated-content-that-is-consumed-by-players-not-efficiency-tools-used-behind-the-scenes/), [GamingOnLinux](https://www.gamingonlinux.com/2026/01/valve-tweak-steam-ai-disclosure-form-for-developers-to-clarify-its-for-content-consumed-by-players) — haber kaynakları; **resmî Valve metnini kontrol et**). Portre/sahne AI ile üretildiği için bu proje "evet" cevabı verecek.
- **Google Play / App Store:** AI üretimli görsellerin beyanı/politikası **[?]** — yayın öncesi güncel politika sayfasında kontrol edilir (D-02).
- **Başkasının üslubu/verisi:** "X oyununun tarzında" istemleri yasak; D-01 (Iktah verisi) ayrı kapanmalı.
- **Gerçek yapılar:** kamuya açık tarihî mimariden **ilham** serbest, ama tek bir gerçek yapının birebir kopyası değil ve marka/logo/tabela yok (C-04'teki "ANATOLIA" tabelası artığı bunun hatırlatıcısı).
- **Kültürel hassasiyet (D-03):** Hızır, Şahmaran, Alkarısı, dinî yapılar — yerel okuyucu/danışman; fresk/ibadet sahnelerinde stilizasyon.

### 9.9 Set bütünlüğü: "tek ustanın eli" — Stil İncili

> **Ürün sahibinin geri bildirimi (bu raporun en önemli düzeltmelerinden biri):** portreler, ikonlar, düşmanlar ve araçlar "birbirinden alakasız". Örnekler: *Matteo Conti* iri pikselli, düz renkli, kısık gözlü ("sevdim"); *Hancı Hagop* ayrıntılı, boyalı, meyhane sahneli; *player_male*, *Mehmet* ve *Hızır* arasında gözler bile farklı. "Böyle şeyler amatör gösterir." Stardew Valley'de ve Graveyard Keeper'da karakter, giysi, yiyecek, eşya hep **aynı oyunun kendine has şekliyle**, bir **set** gibi çizilmiştir; bizde de öyle olmalı.
>
> **Hüküm:** gözlem doğru ve **ölçülebilir** (§9.9.2). Bu bölüm (a) kanıtı verir, (b) §9.3'teki "portre/düşman/harita İ olarak kalsın" önerimi **geri alır** ve yerine **Seçenek A′ "Tek Dünya"** koyar (§9.9.4), (c) beğenilen Conti stilini **yazılı kurallara** çevirir (§9.9.5), (d) setin sürdürülmesi için **Stil İncili + çıpa sayfası + otomatik denetim** önerir (§9.9.6–§9.9.7), (e) taşıma planını ve iş paketlerini (T54–T56) verir. Haritalar için bkz. §9.10.

#### 9.9.1 Set nedir, büyük oyunlar nasıl koruyor?

**Set** = tüm varlıkların *aynı kural kümesinin ürünü* gibi görünmesi: aynı **piksel boyutu**, **palet**, **dış çizgi**, **ışık yönü**, **gölgeleme**, **oran dili**, **yüz/göz dili**, **arka plan politikası** ve **malzeme sözlüğü** (giysi, yiyecek, eşya biçimleri). Bunlardan biri kayınca oyuncu nedenini söyleyemese de "amatör" hisseder.

- **Stardew Valley:** dünya sprite'ı 16×32, portre 64×64 — kategori başına farklı tuval ama aynı oyunda yan yana ([Stardew forumu: sprite boyutu](https://forums.stardewvalley.net/threads/sprite-size-first-time-modding-sv.7128/latest), [portre boyutu](https://forums.stardewvalley.net/threads/help-with-portrait-mods.22321), [Stardew Wiki NPC verisi](https://stardewvalleywiki.com/Modding:NPC_data); topluluk kaynakları **[W]**). Tuvaller farklıdır, **piksel boyutu ve üslup aynıdır**: yani "kategori başına ızgara" ile "set" çelişmez; çelişen şey *ekranda farklı piksel büyüklüğü* ve *farklı çizim dili*dir. (Oyunun ekran piksel ölçeğini kendim doğrulamadım **[?]**.)
- **"Mixel" (karışık piksel boyutu):** aynı sahnede farklı büyüklükte piksellerin bir arada olması. Piksel sanatçıları bunu genellikle kaçınılacak hata sayar; olağan tavsiye **tek piksel ölçeği seçip her varlığı ona göre boyutlandırmak**tır; görüşler ayrışsa da (efektlerde sık görülür) farklılık belirgin olunca "rahatsız edici" bulunur ([yari-pixels: "My fascination with mixels"](https://yari-pixels.github.io/Articles/mixels.html), [itch.io devlog: "confronting the elephant pixels in the room"](https://itch.io/blog/1026541/day-16-confronting-the-elephant-pixels-in-the-room); blog düzeyi **[W]**). Bizde bunun tam karşılığı var (§9.9.2).
- **Graveyard Keeper:** devam oyunu için ekip, nesnelerin çoğunu 3B modellere piksel resim yansıtarak (projeksiyon) kuruyor; amaç "görüntüyü **üslubu değiştirmeden** iyileştirmek" ve modeller "piksel-mükemmel" olmak zorunda ([80.lv](https://80.lv/articles/almost-every-object-in-this-stardew-valley-style-cemetery-sim-is-actually-3d), **[W]**; kaynak yalnızca teknik yöntemi anlatır, sanat yönetimi süreçlerini değil). Çıkarım **[Ö]**: tutarlı üslup, ekibin *koruduğu bir varlık*; ışık/teknoloji değişse de üslup sabit tutuluyor. İlk oyunun üslubu "sıcak renkler ve hafif karikatürize karakterler" diye anılır ([Wikipedia](https://en.wikipedia.org/wiki/Graveyard_Keeper)).
- **Giysi/eşya setleri:** Soulbound ekibi karakter ve kozmetik sistemini **tek gövde şablonu üzerine katmanlı** parçalarla kurmuş ([Soulbound blogu](https://soulbound.game/news/how-we-built-a-pixel-art-character-and-cosmetic-system/), **[W]**; yöntem, kendi oyunları için). Çıkarım **[Ö]**: set bütünlüğü *kural + şablon + parça kitaplığı* ile sağlanır, "her varlığı baştan yetenekli çizmek" ile değil.

#### 9.9.2 Ölçüm: bizim set ne durumda? **[P: `set_audit.py`, kendi ölçümüm; uygulama derlenmedi/çalıştırılmadı]**

Betik (`calc/set_audit.py`, `calc/set_sheets.py`) 242 PNG için tuval, benzersiz renk sayısı, "düz piksel" oranı, yerli ızgara, dış çizgi oranı, arka plan türü ve benek (3×3 ortanca sapması) ölçer. **Sınır:** otomatik ölçüm *göz/yüz dilini* ve *arka plan içeriğini* yakalamaz; o satırlar **[P: gözle]** işaretlidir.

**(a) Portreler — 27 karakter × (normal + `_blink`) = 54 dosya**

| | **160 px grubu** (7 karakter) | **256 px grubu** (20 karakter) |
|---|---|---|
| Karakterler | hancı_hagop, matteo_conti, mehmet, npc_defne, npc_eleni, player_female, player_male | local ×4, rare ×10, shady ×6 |
| Tuval | 160×160 (RGBA) | 256×256 (RGB) |
| Benzersiz renk (medyan [min–maks]) | 10.610 [7.258–16.864] | 26.263 [11.843–35.304] |
| Benek (mikro-kontrast) medyanı | 6,16 | 3,63 |
| Arka plan dili **[gözle]** | 5 düz turkuaz (Conti, Defne, Eleni, oyuncu ×2) + 2 sahne (Hagop meyhane, Mehmet çöl kervanı) | 17 düz krem (+2 halelli: Hızır altın hale, Uluğ soluk geometri) + 1 sahne (Dursun ocak başı) |
| Yüz/göz dili **[gözle]** | oyuncu/Defne/Eleni: parlak, sade, "çizgi film" gözler · **Conti: kısık gülen göz kemerleri** · Hagop/Mehmet: ayrıntılı, gerçekçi | gerçekçi, koyu, ayrıntılı gözler ve kırışıklıklar |
| Piksel görünümü | iri bloklar (ızgara yok) | ince bloklar (ızgara yok) |

![Portre kontak sayfası: her karakter, tuval/renk/benek değerleriyle](figures/set_audit_portraits.png)

*Şekil 9.9-1 — 27 portre yan yana. İlk satır 160 px grubu; sonrakiler 256 px grubu. Üç arka plan politikası, iki piksel yoğunluğu ve en az üç göz dili aynı sayfada.*

**Uygulamada daha da kötü:** `AnimatedPixelPortrait` portreyi **30–72 dp** kutularda (tipik 42–54 dp), `FilterQuality.none` + `BoxFit.cover` ile gösteriyor (`animated_pixel_portrait.dart`, çağrı yerleri `main.dart:937…4427`, `special_vendors_panel.dart`, `equipment_loadout_panel.dart` **[P: kod okuma]**). 256 px kaynak 46 dp kutuya **≈ 0,18 ölçekle en-yakın-komşu** küçülür; 160 px olan ≈ 0,29 ile. Yani her portre ekranda *farklı kayıpla* örneklenir (C-10); göz/ağız ayrıntısı kaybolur ve set hissi bir kat daha bozulur. **Portre dosyasını beğenmek ile portrenin oyunda nasıl göründüğü ayrı sorulardır.**

**(b) İkonlar (86), düşmanlar (7), sekmeler (7), taşıtlar (6), yoldaşlar (16)**

| Grup | Dosya | Tuval | Renk | Yerli ızgara | Dış çizgi | Not |
|---|---:|---|---|---|---|---|
| **İkon-A** | 55 | 128×128 (51) · 96×128 (4) | 2–9 (medyan 5) | 32×32 (×4) | koyu (`#2A1810`) ≥ %90: **55/55** | çekirdek set; sağlam |
| **İkon-B** | 22 | 64×64 | 3–6 | 32×32 (×2) | koyu çizgi yalnız **5/22**; **17 çizgisiz** (ör. cevherlerde `#424852`, `#585C6A` gri kenar) | ikinci parti; cevher, külçe, ot, alet karışık (kullanıcının gösterdiği "cevher" ikonları bu parti) |
| **İkon-C** | 9 | 96×96 (6) · 48×48 (3) | **461–3.678** | yok (boyalı) | kısmi/yok | `ico_food_borek`, `ico_legacy_star`, `ico_gem_oltu`, `ico_ore_iron`, `ico_wpn_meteor`, `ico_wpn_horasan`, `ico_coin`, `ico_heart`, `ico_sun` |
| Yoldaş (pet) | 16 | 128×128 | 3–5 | 32×32 (×4) | %100 koyu | tutarlı, kendi içinde sağlam |
| Satranç/dama/çakıl/UI/prop | 27 | 18–588 px | 4–12 | 6–58 yerli (×3; 1 UI dosyası 588×720) | koyu (23/27 ≥ %90) | 3× yerli: başka bir ızgara |
| Taşıt-A (`veh_cart/donkey/foot/galley/horse`) | 5 | 36–60 px | 3–5 | 12–20 yerli (×3) | koyu | çok küçük; "yürüyen" figür çöp adam |
| Taşıt-B (`veh_caravan`) | 1 | 138×73 | 4.502 | yok | yok | diğer taşıtlarla **hiç ilgisiz** (boyalı) |
| Sekme (`tab_*`) | 7 | 64/128 | 1.746–5.279 | yok | kısmi alfa | boyalı, yumuşak gölgeli |
| Düşman (`ene_*`) | 7 | 256×256 | 13.227–28.410 | yok | yumuşak alfa | **HD boyalı illüstrasyon**; pikselle ilgisi yok |

![Düşmanlar, sekme ikonları ve taşıtlar: üç farklı dünya](figures/set_audit_enemy_tab_veh.png)

*Şekil 9.9-2 — Sol üstten: 7 düşman (HD boyalı), 4 sekme ikonu (yumuşak, boyalı), sonra 6 taşıt (5 küçük düz + 1 boyalı kervan).*

![En az renkli 18 ikon: düz renkli, koyu çizgili, tutarlı uç](figures/set_audit_icons_clean.png)

*Şekil 9.9-3a — En az renkli 18 ikon (etiketler: dosya adı · tuval · `c` = benzersiz renk sayısı · `spk` = benek/mikro-kontrast). Hepsi 2–4 renkli, düz dolgulu, koyu çizgili: bir ikon setinin **tutarlı ucu** böyle görünür. (Tuvaller karışık — 64×64 ve 128×128 — ama "lehçe" aynı.)*

![En çok renkli 18 ikon: sağ alttaki 9'u boyalı ikon-C](figures/set_audit_icons_noisy.png)

*Şekil 9.9-3b — En renkli 18 ikon. Üst sıra ikon-A (düz, ≤ 9 renk, koyu çizgi); alt sıra ikon-C (boyalı; 461–3.678 renk): kupa ile kılıç, yıldız ile sikke farklı dünyalardan.*

**(c) Özet: "lehçe" sayımı.** 242 dosyada, **kendi içinde tutarlı ama birbirinden farklı en az 14 görsel lehçe** sayıyorum: ikon-A, ikon-B, ikon-C, yoldaş, 3× yerli küçükler (satranç/UI/çakıl), taşıt-A, taşıt-B + sekme (boyalı), düşman (HD), portre-160, portre-256, eski yer tutucu sahne (256×128 yerli), AI sahne (88–185 bin renk), 8-bit harita (320×240 yerli), A3 harita (ızgarasız). Kullanıcının "hepsi birbirinden alakasız" tespiti bu sayıyla ölçülmüş olur. **İyi haber:** en büyük tek parti (ikon-A 55 + yoldaş 16 + küçükler 27 = ≈ 100 dosya) zaten *gerçek piksel* ve kendi içinde sağlam; sorun "hepsi kötü" değil, **ortak bir kuralın yazılı ve denetlenmiş olmaması**.

#### 9.9.3 Teşhis: "amatör" hissini üreten sekiz eksen

| # | Eksen | Bugün (kanıt) | Hedef kural |
|---|---|---|---|
| 1 | **Piksel boyutu (mixel)** | portre 160/256 px; ikon ×2/×4/yok; taşıt 12–20 yerli; düşman/sekme ızgarasız; ekranda NN ile 0,18–0,35 ölçek | tek ölçek: **1 sanat pikseli = 2 dp** (§9.3.3); kategori başına tuval sabit; **mixel yok** (efektler dahil) |
| 2 | **Palet** | portre 7–35 bin renk; ikon 2–9; üç ayrı palet (§9.2.1) | tek palet ANATOLIA-SUN-64 + ≤ 8 renk bölge uzantısı; portre ≤ 16 renk |
| 3 | **Dış çizgi** | ikon-A koyu çizgi; ikon-B çoğu çizgisiz; düşman yumuşak kenar; portre çizgisiz/yumuşak | tek çizgi kuralı: **dış siluet 1 px `OUTLINE`**, iç çizgi yok (renk-içi koyulaştırma) |
| 4 | **Gölgeleme dili** | düz blok (ikon-A) ↔ gradyanlı boyama (düşman/sekme/portre) | 3 tonluk rampa + 1 vurgu; dither yalnız izinli yüzeylerde (§9.5.3) |
| 5 | **Oran/anatomi** | Conti büyük baş/kısa boyun (sevimli); 256 grubunda gerçekçi oran; Mehmet/Hızır gerçekçi | tek oran dili: **sevimli-gerçekçi (kafa ≈ 1/3 portre yüksekliği)**, sprite'ta 2,5–3 kafa |
| 6 | **Yüz ve göz dili** | ≥ 3 dil: çizgi film (oyuncu), kısık kemer (Conti), gerçekçi (Hızır/Mehmet) | **göz şablon kütüphanesi** (§9.9.5); tüm yüzler aynı şablonlardan |
| 7 | **Arka plan** | 4 politika: düz turkuaz, düz krem, halelli krem, sahneli | portre arka planı = tek düz bölge rampa rengi + isteğe bağlı 1 px desen; sahne arka planı yok |
| 8 | **Malzeme ve ışık** | ikonların yalnız %37'sinde ışık sol-üstten (sezgisel ölçüm, §9.2.4); yiyecek/kılıç/cevher aynı oyunda farklı "parlaklık dili" taşıyor | tek ışık: sol-üst; tek parlama noktası kuralı; tek sözlük (giysi §10.5, malzeme §9.5.5) |

#### 9.9.4 Karar: **Seçenek A′ "Tek Dünya"** (§9.3'ü günceller)

§9.3'te B'yi (P + İ) önermiştim; gerekçelerim arasında "portre ilişki sisteminin duygusal omurgası; 64×64 yüz ifadeyi kaybettirir" vardı. **Ürün sahibinin Conti beğenisi bu varsayımı çürütüyor:** Conti, tam da *az pikselle, iri bloklarla, abartılı ifadeyle* çalışan bir yüz ve en çok beğenilen örnek. Stardew'un 64×64 portreleri de aynı fikrin kanıtı ([forum **[W]**](https://forums.stardewvalley.net/threads/help-with-portrait-mods.22321)). Dolayısıyla:

| | **B. P + İ** (önceki öneri) | **A′. Tek Dünya** (yeni öneri) |
|---|---|---|
| Fikir | piksel sprite + illüstrasyon portre/düşman/harita; ortak çerçeve ile "dikiş" | **her şey** tek piksel ölçeğinde: portre, düşman, ikon, taşıt, sahne **ve tile-tabanlı harita** (§9.10) |
| Set bütünlüğü | orta (iki dünya yan yana; "dikiş" çerçeveyle gizlenir) | **yüksek** (tek kural kümesi) |
| Kullanıcının beklentisi (Conti, "Stardew gibi set") | karşılamıyor | karşılıyor |
| Boyut / DLC / faz varyantı | İ sınıfı 14,6 MB (kayıpsız WebP) → 3,2 MB (kayıplı) ama faz varyantı pahalı | P sınıfı KB'lar; faz/mevsim LUT ucuz (§9.6) |
| Mevcut varlıklar | 95 İ dosyası aynen kalır | **alt-boya/referans** olur (tasarımlar, kıyafetler, yüz fikirleri korunur; yeniden çizilir) |
| İş yükü **[Ö]** | 2–3 hafta kurulum | portre 27 × (büyük + mini) + düşman 7 + ikon/sekme/taşıt ≈ 17 yeniden çizim + 17 çizgi geçişi + harita 7 ≈ **6–10 hafta sanatçı** (kit ve araç kullanımıyla alt uç) |
| Risk | "amatör" algısı sürer | AI→gerçek piksel kaybı (§9.2.5); sanatçı bulma/yönlendirme |

**Öneri: A′, ama aşamalı ve kapı kontrollü** (§9.9.8). B **ara mimari** olarak kalır: yeni setler hazır olana kadar İ varlıklar §9.3.4 kurallarıyla (NN yasak, piksel çerçeve, ön küçültme) çalışır; **hiçbir mevcut dosya silinmez**, yerini yenisi alınca arşive gider. *Neden A′'yi bugün kesin yapmıyoruz:* pilot portre (3 adet) ürün sahibi tarafından **onaylanmadan** 27'sini çizmek riskli — bu bir **karar kapısıdır** (T55).

**Hedef tuval tablosu — "Piksel Standardı v3 (Tek Dünya)"** (§9.3.2'deki *Düşman kartı, Portre, Harita zemini, Sekme ikonu* satırlarının yerine geçer; diğer satırlar aynı):

| Kategori | Sınıf | Yerli tuval | Ekranda (2 dp/px) | Renk bütçesi | Not |
|---|---|---|---|---|---|
| **Portre (büyük)** | P | **64×64** (+ blink kare; ana karakterlerde +2 konuşma karesi) | 128 dp | ≤ 16 + `OUTLINE` | diyalog, profil, evlilik ekranı |
| **Portre (mini)** | P | **32×32** | 64 dp | ≤ 12 + `OUTLINE` | liste, kart, tüccar; bugünkü 30–54 dp kutular **64 dp'ye (mini) ya da 128 dp'ye (büyük)** büyür — aksi hâlde mixel |
| **Düşman (mevcut 7)** | P | 64×64 (küçük/orta) · 96×96 (boss) | 128–192 dp | ≤ 20 | §10.4 kare katalogu; İ kartlar yalnız geçiş |
| **Sekme ikonu** | P | 32×32 (yerine 24×24) | 64 dp | ≤ 12 | ikon-A diliyle |
| **Harita** | P (tile) | karo 8×8; bölge **224×336**, dünya **336×224** | 2× | ≤ 40 | **§9.10**; AI illüstrasyon yerine veriden üretim |

#### 9.9.5 "Conti kuralları": beğenilen stilin yazılı hâli **[Ö; ürün sahibinin tercihinden çıkarım — Karar #5'te onaylanmalı]**

Conti örneğinin *gözlenen* özellikleri ve bunlardan çıkardığım kurallar (gözlem **[P: gözle]**, kural **[Ö]**):

| Özellik | Conti'de gözlenen | Kural |
|---|---|---|
| Piksel kümeleri | iri, okunaklı bloklar; ince doku yok | küme ≥ 2×2 piksel; 1 pikseli yalnız göz parlaması, kaş ve ağız köşesi için kullan |
| Renk | düz, doygun bloklar; az ara ton | rampada 3 ton + 1 vurgu; gradyan yok; dither yok |
| İfade | **kısık gülen göz kemerleri**, geniş gülümseme: tek bakışta karakter | her karakterin tek, **abartılı** bir ifadesi (§7 karakter kartı: mizaç → ifade) |
| Dış hat | koyu, temiz siluet | `OUTLINE` 1 px dış siluet; iç çizgi yok |
| Arka plan | düz tek renk | tek düz bölge rampa rengi (Hagop/Mehmet gibi sahneli arka plan **yok**) |
| Giysi deseni | 2 renkli şerit/çizgi | desen = en çok 2 ton, 2–3 px aralık; Anadolu desen sözlüğü §10.5 |
| Oran | büyük baş, kısa boyun, geniş omuz | tüm portrelerde aynı baş/omuz şablonu (aşağıda "yüz kiti") |

**Göz şablon kütüphanesi (öneri, 5 adet):** (1) *açık*: 3×2 piksel koyu + 1 px beyaz parlama; (2) *kısık/gülen*: 4×1 kemer; (3) *yaşlı*: açık + üstte 1 px kaş gölgesi + 1 px alt kırışık; (4) *sert/şüpheli*: eğik kaş + yarım kapalı; (5) *kapalı* (blink karesi). Burun = 2–3 piksel gölge; ağız = 3–4 piksel (gülen/düz/çatık/açık). 27 yüzün tamamı bu şablonlardan kurulur; **Hızır'ın gerçekçi gözü ile oyuncunun çizgi film gözü aynı kütüphanenin iki varyantı olmalı**, iki ayrı üslup değil.

**Yüz kiti (Soulbound'un katmanlı yaklaşımından ödünç, [W]):** 3 baş şekli (yuvarlak, kare, uzun) × 3 yaş (genç, yetişkin, yaşlı) = 9 taban; saç/sakal/başlık (fes, kavuk, sarık, yemeni, kalpak, bere, kukuletalı) **katmanlar**; cilt ×4 ve saç/kumaş rampa takası (§9.2.2, §10.5). Bu, (i) tutarlılığı *yapısal* kılar, (ii) 27 portre maliyetini düşürür, (iii) DLC'de yeni karakter eklemeyi ucuzlatır. **Ana karakterler** (Hızır, Belkıs, Ozan, Hagop, Conti, Mehmet…) kit tabanı üstünde **elle bitirilir**; yan karakterler kit + tek ayırt edici ayrıntı (yara izi, gözlük, sakal rengi) ile gelir.

> **Dikkat:** Conti dosyası *AI üretimi, 160 px, ızgarasız* bir görüntü; hedef onun **gerçek 64×64 piksel karşılığı**dır. Conti tek başına çıpa olamaz — aşağıdaki çıpa sayfası kategoriler arası kuralı da taşımalıdır.

#### 9.9.6 Stil İncili (Style Bible): içindekiler

Belge tek dosya (`docs/STIL_INCILI.md` **[Ö]**), 14 bölüm; her bölüm "doğru/yanlış" örnek içerir:

| # | Bölüm | İçerik |
|---|---|---|
| 1 | **Çıpa sayfası** (`assets_src/anchor/style_anchor_v1.png`) | tek sanatçı, tek oturum: 1 portre çifti (büyük+mini), 1 düşman, 1 NPC sprite, 6 eşya (2 yiyecek, 2 silah, 1 cevher, 1 mücevher), 1 taşıt, 1 sekme ikonu, 8×8 karo kümesi, 1 bina; 1× ve 4× |
| 2 | Piksel ölçeği ve tuval tablosu | §9.9.4 + §9.3.2 (v3) |
| 3 | Palet | ANATOLIA-SUN-64 + bölge uzantıları (§9.7.2) |
| 4 | Çizgi | dış siluet 1 px `OUTLINE`; köşe/yetim piksel kuralları (§9.5.4) |
| 5 | Işık ve gölge | sol-üst; 3 ton + vurgu; temas gölgesi (§9.4) |
| 6 | Oran | portre: baş/omuz şablonu; sprite: 2,5–3 kafa; hayvan; araç |
| 7 | Yüz, göz, ifade | §9.9.5 şablonları; "ifade tablosu" (mutlu, sinirli, düşünceli, şüpheli) |
| 8 | Giysi ve aksesuar | Anadolu giyim sözlüğü (§10.5); katman/soket |
| 9 | Eşya biçim dili | 3/4 üstten bakış, silah 45°, tek parlama noktası, tek gölge; ikon 32×32, 2 px kenar boşluğu |
| 10 | Yiyecek ve içecek | tabak/kap sözlüğü (sini, tava, bakır tas, çay bardağı); buhar 2 px; renk = yemek tarifi |
| 11 | Arka plan politikası | portre: düz bölge rampa rengi; sahne: katmanlı; harita: tile (§9.10) |
| 12 | Çerçeve ve UI | 9-slice (T41); piksel çerçeve |
| 13 | **Kabul / ret galerisi** | bugünkü Hagop ✗ (ayrıntılı, boyalı) · Conti benzeri ✓; çizgisiz cevher ✗ · `ico_demir_kilic` ✓ |
| 14 | **Yeni varlık kontrol listesi** | 12 soru (aşağıda) |

**Set testi (insan, 2 dakika; her yeni varlık için):** varlığı çıpa sayfasının yanına koy, **1× ve 4×** bak; sorular: (1) piksel büyüklüğü aynı mı? (2) çizgi aynı mı? (3) ışık sol-üst mü? (4) gölge/ton sayısı aynı mı? (5) oran aynı mı? (6) göz/yüz şablonu kütüphaneden mi? (7) arka plan politikasına uyuyor mu? (8) palet dışı renk var mı (lint)? (9) parlama noktası kuralı? (10) yetim piksel/benek? (11) bölge uzantısı ≤ 8 renk mi? (12) "aynı el" hissi: **A/B testi** — çıpadaki 3 varlıkla karıştırıp bir kişiye göster; yabancı olanı bulabiliyor mu? Bulabiliyorsa ret.

#### 9.9.7 Otomatik denetim: `set_audit.py` bir CI kapısına dönüşür (T54)

Bu raporda kullandığım ölçüm betiği **kapı** olur; `assets/style_rules.json` kategori başına izinli tuval, renk bütçesi, dış çizgi oranı ve yerli ızgara bloğunu tanımlar; CI her PR'da (i) ihlalleri listeler, (ii) **kategori kontak sayfasını** otomatik üretir (insan gözü için), (iii) `palette_lint` (§9.8.2) ile birleşir. **Bugünkü taban çizgisi [P]** (kural: ≤ 16 renk **ve** koyu dış çizgi ≥ %90): ikon **60/86**, yoldaş 16/16, satranç/dama/çakıl/UI/prop 23/27, taşıt 3/6, düşman 0/7, sekme 0/7, portre 0/54, harita 0/16; sprite benzeri 149 dosyada **102 (%68)** geçiyor. Hedef: yeni varlık eklenirken **%100**; eski varlık için "bilinen ihlaller" listesi (`legacy_allowlist.json`) ve tarihli kapanış.

**Yapay zekâ ve tutarlılık:** üretken araçlar çıktıyı *tek tek* mutlu eder, *set olarak* değil: aynı istemle bile yüz oranı, göz dili ve çizgi kalınlığı sürükler; bu yüzden **ham AI çıktısı asla yayına girmez** (§9.8, §10.11): (1) sabit palet kilidi, (2) `pixelize` + 3×3 çoğunluk süzgeci, (3) dış çizgi geçişi (`outline_pass.py`), (4) göz/ağız şablon bindirmesi, (5) çıpa karşılaştırması ve `provenance.json`. §9.2.5 deneyi (yetim piksel oranı yerli varlıktan 6–500× fazla) otomatik sonucun **taslak** olduğunu gösterdi; bu bölümdeki 14 lehçenin çoğu tam da "taslak yayına girdi" etkisidir.

#### 9.9.8 Hızlı kazanımlar ve aşamalı taşıma

**Hızlı kazanımlar (1–2 gün, mevcut varlıkla; geçiş dönemi):**

1. **Portre gösterimini eşitle (T46):** 160 ve 256 px portreleri tek boyutta, ön küçültülmüş (kaliteli filtre) ve ortak piksel çerçevede göster; bugünkü NN 0,18/0,29 ölçeği kalkar (C-10).
2. **İkon-B çizgi geçişi:** 17 çizgisiz 64×64 ikona `OUTLINE` 1 px dış çizgi (`outline_pass.py`: siluet kenarı + 1 px genişletme; sonuç elle gözden geçirilir) — en ucuz, en görünür kazanç.
3. **`veh_caravan` + 9 ikon-C'yi** ikon-A diliyle (32×32) yeniden çiz (T56) — yalnız 10 dosya.
4. **Arka plan politikası (geçici):** sahneli 3 portre (Hagop, Mehmet, Dursun) için geçici *düz arka plan maskesi* (kenar renginden) — otomatik sonuç kusurlu olabilir **[?]**, pilot portrede denenir; olmazsa bekletilir.

**Aşamalı taşıma (A′):**

| Aşama | Süre **[Ö]** | Çıktı / kapı |
|---|---|---|
| **0 — Stil İncili + çıpa + araç** | 3–5 gün | `STIL_INCILI.md`, çıpa sayfası, `style_rules.json`, `set_audit` CI (**T54**); hızlı kazanımlar |
| **1 — Pilot** | 3–4 gün (sanat) | 3 portre (player_male, player_female, Hızır) büyük+mini+blink, Conti kurallarıyla; **kapı: ürün sahibi onayı** + "yabancıyı bul" A/B testi |
| **2 — Portre seti** | 2–3 hafta (sanat) | 27 karakter (yüz kiti + ana karakter bitişi), mini + büyük; ana ekranlarda yeni boyutlar (**T55**) |
| **3 — İkon/sekme/taşıt + düşmanlar** | 2–3 hafta (sanat) | ikon-B/C hizalaması, 7 sekme, `veh_*`, 7 düşman 64/96 px kare setleri (**T56**, T14 ile) |
| **4 — Harita seti** | §9.10 | tile-tabanlı hat + 7 harita (**T57, T58**) |

**Maliyet notu [Ö]:** sanatçı süreleri, deneyimli bir piksel sanatçısı + araç (Aseprite) varsayımıyla **tahmindir**; pilot, gerçek hızı ölçmek için de yapılır — pilotun sonucu bu tabloyu günceller.

#### 9.9.9 Bu bölümün sınırları

- Ölçümler **dosya düzeyinde ve otomatiktir**; göz/yüz dili, arka plan içeriği ve "Conti'yi seviyorum" bilgisi **gözleme ve ürün sahibinin beyanına** dayanır. Uygulama derlenmedi; ekran görüntüsü alınmadı.
- Conti'nin gerçekten **hedef üslup** olup olmadığı (ve 64×64'te ifade kaybı olup olmadığı) **pilotla** sınanmalıdır; Karar #5 bu yüzden "önerilen: P/Conti, kapı: pilot".
- Stardew'un ekran piksel ölçeğine dair ifade doğrulanmadı **[?]**; Graveyard Keeper kaynağı yalnızca bir teknik yöntemi anlatıyor.

### 9.10 Harita tutarlılığı: coğrafi mantık, tek üslup, veriden üretim

> **Ürün sahibinin geri bildirimi:** "İstanbul çiziminde **surların içinde deniz ve gemiler** var; normalde böyle bir şey olabilir mi? Saçma. **Suya bina (sur vs.) denk gelmesi** de saçma. Diğer haritalarda da **tutarsızlık** var, birbirleriyle alakasızlar; haritalar tutarlı olsun."
>
> **Hüküm:** haritalar iki ayrı sorunu birlikte yaşıyor: **(1) fiziksel/coğrafi mantık hataları** (kapalı havuzda gemi, suya oturan sur) ve **(2) set bütünlüğü hatası** (iki paralel harita ailesi; bölgeler arası üslup, yol dili, bina sözlüğü, gösterim ölçeği kayması). İkisinin de kökü aynı: haritalar **veri değil, tek tek üretilmiş resimler**. Bu bölüm kanıtı, gerçek İstanbul'un ne dediğini, bir **kural kümesini** (HK-01…HK-15), bunları makinece denetleyen bir **harita linter'ını** ve **veriden üretim hattını** verir.

#### 9.10.1 Envanter: 16 dosya, 4 aile **[P]**

| Aile | Dosyalar | Tuval | Renk | Boyut | Kodda kullanım |
|---|---|---|---:|---:|---|
| **A3 bölge** (6) | `map_region_{marmara,karadeniz,ege,akdeniz,ic_anadolu,sivas}_a3` | 445–448 × 679–697 | 78–126 bin | 540–673 KB | **kullanılıyor** (`regions_world.json` → `mapAsset`) |
| **A3 dünya** (1) | `map_anatolia_overworld_a3` | 1200×896 | 274 bin | 1.969 KB | **kullanılıyor** (`overworldAsset`) |
| **A3 "Anadolu"** (2) | `map_anatolia_a3`, `map_anatolia_a3_clean` | 676×520 | 105–109 bin | 513 / 570 KB | referanssız; **gömülü etiket**: "ISTANBUL", "KAYSERI", "SIVAS", "SULTAN HANI" (Türkçe karakter eksik, yerelleştirilemez) |
| **8-bit** (7) | `map_anatolia_overworld_8bit` + 6 × `map_region_*_8bit` | 640×480 (yerli 320×240) | 45–60 | 16–18 KB | referanssız (yalnız `world_map_data.dart:122` varsayılan yedek yolu) |

Toplam 7,05 MB; **9 dosya (1,23 MB, %18) kodda hiç yüklenmiyor** (`lib/` ve `content/` taraması **[P]**). Yani oyuncunun gördüğü set: 6 bölge + dünya = **A3 ailesi**; 8-bit ve "Anadolu A3" ölü yük.

![16 harita dosyası: A3 ve 8-bit aileleri yan yana](figures/map_contact_sheet.png)

*Şekil 9.10-1 — Bütün harita dosyaları. Sol sütun/üst: A3 aileleri (boyalı, doygun); ortadaki 8-bit sütunları: düz, yer yer yapay; üst satırda "Anadolu A3" (etiketli) ve dünya haritası.*

#### 9.10.2 Bulgular (C-16 altında) **[P: gözle + ölçüm]**

| ID | Önem | Bulgu | Kanıt | Kural / çözüm |
|---|---|---|---|---|
| **HB-01** | **Yüksek** | **İstanbul: sur halkasının içinde denize bağlanmayan liman havuzu ve 4 yelkenli.** Surlar yedi-sekiz kenarlı kapalı bir halka; içinde mavi bir havuz, havuzda gemiler; havuzdan dışarıya su yolu yok. | Şekil 9.10-2/3; su-bileşen analizi: havuz **1.563 piksellik kapalı bir su bileşeni** (deniz/nehir bileşenleri kenara değiyor, bu değmiyor) | HK-02, HK-03 · ML-02, ML-03 |
| **HB-02** | **Yüksek** | **Sur–su teması:** kuzey ve batı sur köşeleri nehir/koy kıyısına **su kapısı/kemeri olmadan** dayanıyor; güneybatı kulesi kıyıda; sur çizgisi suyu kesiyormuş gibi okunuyor. Kullanıcının "suya bina/sur denk geliyor" tespiti. | Şekil 9.10-2 | HK-01, HK-06 · ML-01, ML-07 |
| **HB-03** | Orta | İstanbul düğümü (`x 0,38 · y 0,43`) **havuz suyunun üstünde**; işaret kapıda/limanda olmalı. | `map_nodes_overlay` (Şekil 9.10-6); piksel örnekleme: 13×13 yamanın %22'si su | HK-14 · ML-08 |
| **HB-04** | Orta | Aynı İstanbul sprite'ı iki haritaya **yapıştırılmış** (`marmara_a3`, `overworld_a3`); çevresinde yeşilin tonu farklı **dikdörtgen dikiş** (sağ ve alt kenar). | Şekil 9.10-2 | HK-11, HK-13 · "elle kompozit yasak" |
| **HB-05** | Orta | **Dünya haritasında sert kenarlı, yarı saydam turuncu, çapraz çizgili dikdörtgenler** Sivas medresesinin iki yanında; karlı dağları dikey bir kesikle yarıyor. (C-04'ün haritadaki karşılığı; kaynağı **[?]**: kilitli bölge kaplamasının pişmiş artığı olabilir.) | Şekil 9.10-4 | HK-13: kilit/sis **veri + çalışma zamanı** katmanı, resme pişirilmez |
| **HB-06** | Orta | `map_region_ic_anadolu_a3` üstünde **≈ 28 px lacivert arayüz şeridi + yazı kırıntısı** (ekran görüntüsü artığı). Kırpılırsa düğümlerin `y` değerleri yeniden hesaplanmalı: `y' = (y·H − 28) / (H − 28)`. | Şekil 9.10-5; satır ortalaması ölçümü | QC kapısı: kenar bandı |
| **HB-07** | Düşük | `map_region_sivas_a3`: şehrin yanında **yüzen gri dikdörtgen** ("tabela"), ortada biten kesikli yol, iki ayrı nokta biçimi (kalın kare + ince yuvarlak). | Şekil 9.10-4 (sağ) | ML-09 |
| **HB-08** | Orta | **Dört ayrı yol dili:** Marmara/Karadeniz/Ege kalın kum rengi yol; Akdeniz ince beyaz noktalı; İç Anadolu kahverengi noktalı; Sivas kalın kare noktalı. "Aynı dünya" hissi yok. | Şekil 9.10-1, 9.10-6 | HK-10 (tek yol sözlüğü, otomatik karo) |
| **HB-09** | Orta | **Bina/palet sözlüğü bölgeden bölgeye kayıyor:** `han` düğümü Marmara'da ahır, Karadeniz'de ahşap ev, Ege'de kemerli bina, Akdeniz/İç Anadolu/Sivas'ta avlulu kervansaray olarak çiziliyor; ölçek ve silüet kuralı yok. | Şekil 9.10-6 | HK-11 (tek atlas, bölge **varyantı**) |
| **HB-10** | Orta | **Gösterim: gerilmiş ve eşit olmayan pikseller.** Bölge haritası `AspectRatio(446/650)` + `BoxFit.fill` + `FilterQuality.none` ile çiziliyor (`main.dart:1674–1678, 1745–1750`); gerçek oranlar 0,640–0,655 → **%4,7–7,2 yatay gerilme**; NN ile bazı pikseller 2 sütun genişliğinde. Dünya haritası 1200/896 oranına uyuyor ama ölçek tam sayı değil. | kod okuma; boyutlar | HK-12 (tam sayı ölçek, oran kilidi) |
| **HB-11** | Düşük–Orta **[Ö]** | **Hidroloji/devamlılık:** Karadeniz nehri denize ulaşmadan alt kenardan çıkıyor (kıyı deniz üstte); Marmara nehri İstanbul surlarına varıp bitiyor gibi. | Şekil 9.10-1/9.10-6 | HK-04, HK-05, HK-09 |
| **HB-12** | Orta | **Bölge haritası, dünya haritasındaki penceresinin yakınlaştırması değil:** `worldBounds` pencereleri çoğunlukla yatay (en-boy 0,84–2,56) ama bölge resimleri dikey (≈ 0,64); `worldBounds` JSON'da var, `world_map_data.dart` onu **hiç okumuyor** (`lib/` taraması). Komşu bölgelerin kıyı/nehir/yol çıkışları da kenarda örtüşmüyor. | `regions_world.json`; hesap | HK-09, HK-08 |
| **HB-13** | Düşük | **İki ölü aile + gömülü yazı:** 9 referanssız dosya (1,23 MB); 8-bit ailede rotalar birbirini ve gölü/nehri köprüsüz kesiyor; A3 "Anadolu" etiketleri sabit ve Türkçe karakterden yoksun. | envanter | HK-13; ölü dosyaları arşive taşı |

![İstanbul, 3× büyütme: sur halkası, kapalı liman havuzu, sura dayanan nehir/koy](figures/crops/marmara_istanbul_x3.png)

*Şekil 9.10-2 — `map_region_marmara_a3`, İstanbul kırpıntısı (3×). Havuz her yandan surla çevrili; nehir kuzey surun dibinde bitiyor; sağ/alt kenarda sprite'ın dikişi (hafif farklı yeşil dikdörtgen) görünüyor.*

![Su bileşenleri: mavi = denize/kenara bağlı, kırmızı = kapalı](figures/map_lint_marmara_water.png)

*Şekil 9.10-3 — Aynı haritada su bileşenleri (linter prototipi, `map_lint_proto.py` / `map_water_figure.py`). **Mavi:** harita kenarına değen (deniz/nehir). **Kırmızı:** kapalı. Sağdaki göl (10.206 px) bir **göl** olduğu için meşru; surların içindeki havuz (1.563 px) gemi taşıyan **kapalı su** olduğu için ihlal.*

![Dünya haritasında Sivas medresesinin iki yanındaki yarı saydam dikdörtgenler](figures/crops/overworld_sivas_artifacts_x2.png)

*Şekil 9.10-4a — `map_anatolia_overworld_a3`, Sivas çevresi (2×): sert kenarlı, çapraz çizgili turuncu dikdörtgenler karlı dağları kesiyor.*

![Sivas bölge haritasında yüzen dikdörtgen ve biten yol](figures/crops/sivas_artifacts_x4.png)

*Şekil 9.10-4b — `map_region_sivas_a3` (4×): yüzen gri dikdörtgen, ortada biten kesikli yol, iki ayrı nokta biçimi.*

![İç Anadolu haritasının üstündeki lacivert şerit ve yazı kırıntısı](figures/crops/ic_anadolu_topbar_x3.png)

*Şekil 9.10-5 — `map_region_ic_anadolu_a3` üst kenarı (3×): ≈ 28 px'lik lacivert şerit ve beyaz yazı kırıntısı.*

![Düğüm işaretleri 6 bölge haritasında](figures/map_nodes_overlay.png)

*Şekil 9.10-6 — `regions_world.json` düğüm koordinatlarının bölge haritalarına bindirilmesi (kırmızı: kale, sarı: kasaba, camgöbeği: han, beyaz: köy).*

**Doğru yapılanlar (dengeli bir tablo için) [P]:**

- **Veri ↔ resim sözleşmesi tutuyor:** 57 düğümün koordinatları (`x,y` ∈ [0,1]) altı bölge resminde gözle bakıldığında **çizili yapılarla örtüşüyor** (Şekil 9.10-6); tek açık istisna HB-03. Yeni haritalarda bu sözleşme **korunmalı**: düğüm koordinatları değişmeyecek, resim buna göre yeniden kurulacak.
- **Dünya ölçeği makul:** 10 `overworldLinks` bağlantısında `distanceKm / piksel` oranı **1,09–1,72 km/px** (medyan 1,46; ±%22) — stilize bir harita için tutarlı ([P: hesap]; `distanceKm` yol mesafesi olabilir **[?]**). Altı kale konumu kabaca gerçek yerleşimle uyumlu görünüyor (ayrıntılı coğrafi doğrulama yapılmadı **[?]**).
- **İyi örnekler var:** Karadeniz haritasında yol–nehir kesişimi **taş köprüyle** çözülmüş; kıyıda iskele + tekne + burun kalesi/fener mantıklı. Bu, "kural biliniyor, uygulaması tutarsız" demek.
- **Projeksiyon tutarlı:** zemin üstten, dağ/bina yandan-eğik. Fantastik haritalarda yaygın bir kuraldır: Red Blob Games'in `mapgen4` aracı da "nehirler ve kıyılar üstten, dağlar ve ağaçlar yandan" çizer ([mapgen4](https://www.redblobgames.com/maps/mapgen4/), **[W]**).

#### 9.10.3 Gerçek İstanbul ne diyor? **[W; ✔ = metinden doğrudan alıntıyla doğrulandı, ◐ = özet düzeyinde doğrulandı]**

| Gerçek | Haritaya çevirisi |
|---|---|
| ✔ Şehir **üç yandan deniz**: Haliç kuzeyde, Marmara güneyde, Boğaz doğuda ([Wikipedia: Constantinople](https://en.wikipedia.org/wiki/Constantinople)) | İstanbul bir **yarımada**; su üç yönde; sur "halkası" değil |
| ✔ **Kara surları** (Theodosius surları) batıdaki boyundan geçen "double line" (5. yy); önünde hendek ([Wikipedia: Walls of Constantinople](https://en.wikipedia.org/wiki/Walls_of_Constantinople); uzunluk kaynaklara göre ≈ 5,7–6,5 km — kaynaklar uyuşmuyor: [World History Encyclopedia](https://worldhistory.org/Theodosian_Walls/) ≈ 6,5 km) | Çift hatlı sur + hendek **yalnız batı perdesi**, Marmara'dan Haliç'e |
| ✔ **Deniz surları** kıyı boyunca: "walls were built along the shoreline to protect the city … from naval attacks" ([Wikipedia: Golden Horn](https://en.wikipedia.org/wiki/Golden_Horn)); ◐ Marmara kıyısı ≈ 8,5 km, Haliç kıyısı ≈ 5,6 km | Kıyıda alçak sur + kapı; sur ile su arasında dar rıhtım |
| ◐ **Limanlar** deniz surundaki kapılardan denize açılır (Prosphorion/Eugenius kapısı, Neorion, Sophiae, Kontoskalion, Eleutherios/Theodosius) | Gemi **yalnız denize bağlı** limanda; havuz denizden kanalla bağlı |
| ✔ **Haliç zinciri:** "a large chain was pulled across from Constantinople to the old Tower of Galata to prevent unwanted ships from entering" (Golden Horn); ◐ uçlar Sirkeci'deki Eugenius kulesi ve Galata'daki kastellion | Haliç ağzında **zincir** ve Galata kulesi **kuzey kıyıda**: oyun için özgün detay (giriş kapısı/olay/kuşatma) |
| ✔ **Akarsu surun altından geçer:** "the point where the river passed under the wall" (Lykos; Walls) | nehir × sur kesişimi → **su kapısı/kemer** nesnesi |
| ✔ Şehir içinde su = **açık sarnıçlar** (Mokios, Aspar; Walls) | iç su = sarnıç/havuz; **gemi yok** |

**Dönem notu (açık karar, §13):** mevcut İstanbul sprite'ı *karma*: Bizans tipi sur halkası + Osmanlı tipi kubbe/minare silueti + kule. "Eserler çok dönemli, bilinçli bir karma" kabul edilebilir (Sultan Hanı, Gök Medrese gibi Selçuklu yapıları da aynı dünyada) — ama **bir karardır**; belgeye yazılmalı ("İstanbul = Konstantiniyye/İstanbul geçiş şehri; surlar Bizans, silüet Osmanlı"). Haritada hem sur hem kubbe varsa mantık kuralları (HK-01…) yine geçerli.

#### 9.10.4 Harita mantığı kuralları (HK) ve makinece denetimleri (ML)

| Kural | Ne der | Neden / kaynak | Denetim |
|---|---|---|---|
| **HK-01** Su ≠ bina | Bina, sur, kule su karosunda olamaz; istisna: `pier`, `bridge`, `sea_wall`, `lighthouse_rock`, `chain` nesneleri (kıyı/sığ karoda) | fiziksel; kullanıcı gözlemi | ML-01 |
| **HK-02** Sur halkası içinde kapalı su yok | Surlu yerleşim *halka* ise içinde denize bağlı olmayan su bulunamaz; kıyı kenti = **kısmi perde + deniz suru**, su kıyıda kalır | İstanbul gerçeği (§9.10.3) | ML-03 |
| **HK-03** Gemi yalnız bağlı suda | Gemi/iskele yalnız `deniz`, `göl (≥ 80 karo)` veya ≥ 2 karo genişlikte nehirde; liman suyu denize ≥ 2 karolu kanalla bağlı | HB-01 | ML-02 |
| **HK-04** Nehir akışı | Kaynak yüksek zeminde (tepe/dağ/pınar); **yokuş aşağı**; kollar birleşir, **bölünmez** (delta/alüvyon yelpazesi hariç, `delta` işaretli); genişlik aşağı akışta artar; sonu **deniz/göl** ya da harita kenarı (`continues: <bölge>`) | hidroloji: "distributary" deltalarda ve alüvyon yelpazelerinde yaygın ([Wikipedia: Distributary/River delta](https://en.wikipedia.org/wiki/River_delta)); fantezi harita rehberleri: nehir ortada bitmez, bölünmez, birleşir ([Tribality](https://www.tribality.com/?p=5381), [Map Room Blog: "River Sins"](https://www.maproomblog.com/2024/03/the-river-sins-of-fantasy-maps/); blog düzeyi **[W]**); `mapgen4`: nehirler yağıştan türetilir, `lg_min_flow` ayarı küçük derelerin görünürlüğünü belirler ([mapgen4 sayfası](https://www.redblobgames.com/maps/mapgen4/), özet düzeyi) | ML-04, ML-05 |
| **HK-05** Nehir haritadan çıkıyorsa komşu devam eder | çıkış karosu = komşu haritada giriş karosu | HB-11/HB-12 | ML-11 |
| **HK-06** Yol ≠ su | Yol karosu suda yalnız `bridge` (köprü), `ford` (sığ geçit) veya `ferry` (kesikli hat + vapur ikonu) ile; dağda `pass` (geçit) ile | Karadeniz haritasındaki taş köprü örneği; fantezi rehberleri: dağdan yol geçmez, geçit/su yolu kullanılır | ML-06 |
| **HK-07** Sur × su geçidi | Nehir surdan geçiyorsa **su kapısı/kemer** nesnesi şart | Lykos örneği (✔) | ML-07 |
| **HK-08** Ölçek | tüm bölge haritaları aynı `km/karo` bandında (± %25); dünya haritasıyla oran kayıtlı; bölge penceresi = dünya haritasının **gerçek yakınlaştırması** | HB-12; dünya ölçeği ±%22 (ölçüldü) | ML-10 |
| **HK-09** Kenar eşleşmesi | komşu iki haritanın ortak kenarında kıyı/nehir/yol çıkışları aynı karoda | HB-11/12 | ML-11 |
| **HK-10** Tek yol sözlüğü | 3 yol türü (patika, yol, kervan yolu) + köprü/geçit; **otomatik karo** (kenar kümesi) ile çizilir, elle çizilmez | HB-08; Tiled kenar kümesi ([doküman](https://doc.mapeditor.org/en/stable/manual/terrain/)) | ML-09 |
| **HK-11** Tek bina atlası | her tür (kale, kasaba, köy, han, liman, fener) tek silüet + sabit boyut; bölge farkı **malzeme/çatı rengi varyantı** (palet takası), silüet farkı değil | HB-09, §9.9 | ML-12 |
| **HK-12** Tek ölçek, tam sayı | harita tuvali sanat pikselinde sabit (bölge 224×336, dünya 336×224); ekranda yalnız **tam sayı** çarpan; `BoxFit.fill` yasak | HB-10, §9.3.3 | gösterim testi |
| **HK-13** Resim = veri çıktısı | elle yapıştırma yok; metin/etiket resimde yok (yerelleştirme + "İ" harfi); kilit/sis çalışma zamanı katmanı | HB-04/05/06/13 | ML-12 |
| **HK-14** Veri tek doğruluk kaynağı | düğüm koordinatları ve rotalar **harita verisinden üretilir**; `regions_world.json` elle düzenlenmez | HB-03; sözleşme (§9.10.2 "doğru yapılanlar") | ML-08 |
| **HK-15** Yerleşim mantığı | köy suya/yola yakın; kale yüksek zemin/burun/kaya; liman kıyıda; han **bir günlük yol** aralığıyla yol üstünde; kasaba nehir geçişi/kavşakta; dağ/kar/derin suda kasaba yok | fantezi rehberleri: yerleşim ve ticaret yolları nehirlere/geçişlere bağlı ([Inkwell Ideas: Top 10 Mistakes](https://inkwellideas.com/2026/05/top-10-mistakes-of-fantasy-map-making/), blog **[W]**) | ML-13 |

**Linter kontrol listesi (ML)**, harita verisi üzerinde çalışır (resim üzerinde değil): **ML-01** yapı-su örtüşmesi · **ML-02** gemi/liman su bağlantısı · **ML-03** sur halkası içinde kapalı su · **ML-04** nehir tekdüze akış + bölünme · **ML-05** nehir sonu (deniz/göl/kenar) · **ML-06** yol–su geçişi köprü/geçit/vapur şartı · **ML-07** sur–su temasında su kapısı · **ML-08** düğüm ↔ yapı ayak izi (`x,y` ≤ 1 karo) · **ML-09** rota grafı bağlı + her rota çizilmiş yol · **ML-10** ölçek bandı · **ML-11** kenar eşleşmesi · **ML-12** palet + atlas dışı piksel + metin yok · **ML-13** yerleşim–arazi uyumu. *Prototip:* `calc/map_lint_proto.py` mevcut 6 resim üzerinde renk sınıflamasıyla ML-02/ML-03/ML-08'in zayıf bir yaklaşığını çalıştırdı (kapalı su bileşenleri + düğüm örnekleme); **yanlış pozitif örneği:** Sivas medresesinin turkuaz kubbesi "su" sanıldı → resim yerine **veri** denetlemek gerekçesi.

#### 9.10.5 Neden bu hatalar oluyor ve karar

**Gözlenen hata kipleri [P]:** (1) *Kısıt çözümü yok:* resim modeli "inandırıcı görünen" bir resim boyar; "su bağlı olmalı", "sur halkası suyu kapatmaz" gibi kısıtları bilmez → HB-01/02. (2) *Yama/kompozit:* sprite'ı yapıştırma ve inpainting dikdörtgen dikişler/artıklar bırakıyor → HB-04/05/06/07. (3) *Bağımsız üretim:* her harita ayrı isteminden çıktığı için palet, yol dili, bina sözlüğü ve ölçek **sürükleniyor** → HB-08/09/12. (4) *Resme gömülü yazı:* yerelleştirilemez, "İSTANBUL" yerine "ISTANBUL" → HB-13. Bunlar araçların kusuru değil, **yöntemin doğası**: tutarlılık resimden değil, **kurallı veriden** gelir.

**Karar [Ö]: haritalar veri olur.** (a) Her bölge haritası bir **karo haritası** (arazi katmanı + yol + nesne katmanı); (b) ortak **karo seti** ve **bina atlası**; (c) bir **derleyici** veriden PNG ve `nodes.json` üretir; (d) bir **linter** HK kurallarını denetler; (e) AI yalnızca **konsept/alt-boya** ve karo seti taslağı için kullanılır. Bu yaklaşım, §9.9'daki "Tek Dünya" kararının harita ayağıdır: harita **piksel sanatı** olur (8×8 karo), AI resmi olmaz.

![Marmara haritası: ÷2 kutu örnekleme + palet kilidi taslağı](figures/map_pixelize_trial_marmara.png)

*Şekil 9.10-7 — Deney (`calc/map_pixelize_trial.py`): sol: mevcut A3 Marmara; orta: ÷2 kutu örnekleme + ANATOLIA-SUN-64'e kilit (222×346 px, 55 renk, ort. ΔE 16); sağ: ÷3. **Bulgu [P]:** kompozisyon (yol, nehir, bina yerleri) ÷2'de okunur — yani mevcut haritalar, hedef tuvale (224×336) yakın bir **iz sürme alt-boyası** olarak kullanılabilir ve düğüm koordinatları aynen korunur; deniz/çim düzleşir (palette su rampaları eklenmeli); İstanbul'un **mantık hatası taslakta da durur** — elle düzeltilir.*

#### 9.10.6 Teknik tasarım: harita verisi → derleme → doğrulama **[Ö]**

**Tuval ve karo.** Bölge haritası **224×336 sanat pikseli = 28×42 karo (8×8)**; dünya **336×224 = 42×28 karo**; 1 sanat pikseli = 2 dp (§9.3.3) → telefonda bölge haritası 448×672 dp: **kaydırma (pan)** ile gezilir (portre cihazda yatayda ≈ 360–412 dp görünür; `InteractiveViewer` + tam sayı çarpan). Yapılar: köy 16×16, han 16×16 (bölge varyantlı), kasaba 24×24, kale 32×32, liman/fener 16–24. Mevcut 446×690 A3 resim ÷2 = **223×345** → hedef tuvalle neredeyse aynı (iz sürme uygun).

**Kaynak dosyalar** (Tiled, ücretsiz; terrain/Wang araçları ve JSON biçimi belgeli: [Tiled terrain](https://doc.mapeditor.org/en/stable/manual/terrain/), [JSON map format](https://doc.mapeditor.org/en/stable/reference/json-map-format/); **[W]**):

```text
assets_src/maps/
  tileset_world_v1.tsj      # 8×8 karo seti + Wang kümeleri
  atlas_buildings_v1.png    # kale/kasaba/köy/han/liman/fener sprite'ları (bölge varyantlı)
  marmara.tmj  karadeniz.tmj  ege.tmj  akdeniz.tmj  ic_anadolu.tmj  sivas.tmj  world.tmj
  style_rules.json          # palet, atlas, ölçek bandı (§9.9.7 ile ortak)
tools/
  map_build.py              # .tmj → assets/maps/<id>.png + <id>.nodes.json
  map_lint.py               # ML-01…ML-13
assets/maps/<id>.png  <id>.nodes.json      # üretilen, repoya girer (küçük)
```

**Katmanlar (`.tmj`):** `terrain` (karo katmanı: `0 derin deniz · 1 sığ deniz · 2 kum/kıyı · 3 çimen · 4 bozkır · 5 çöl · 6 orman · 7 tepe · 8 dağ · 9 kar · 10 nehir · 11 göl`), `roads` (kenar kümesiyle otomatik yol), `features` (nesne katmanı: yapılar, iskele, köprü, geçit, vapur, su kapısı, zincir), `boat_paths` (suda çokgen çizgi; gemi animasyonu), `zones` (bölge adı, kilit/sis poligonu — **çalışma zamanı**), `decor` (ağaç/kaya/çalı).

**Karo/Wang gereksinimi** ([Tiled doküman **[W]**](https://doc.mapeditor.org/en/stable/manual/terrain/), [Boris the Brave: Tileset Roundup **[W]**](https://www.boristhebrave.com/2013/07/14/tileset-roundup/)): *köşe kümesi* 2 arazi için 16 karo; *kenar kümesi* 16; *karışık/blob* 47 (dönmeyle 15'e iner). Öneri: **kıyı** (su↔kum) = blob 47 (tek sefer); **zemin geçişleri** (çimen↔bozkır↔çöl↔kar) = 16'lık köşe kümeleri; **yol** = 16'lık kenar kümesi × 3 tür; dağ/orman/tepe = nesne (dekor) olarak kurallı serpilir. Toplam **≈ 47 + 3 × 16 + 3 × 16 ≈ 150 karo** + 12–16 dekor/yapı sprite'ı **[Ö: tahmin]**.

**Nesne örneği** (Tiled JSON; `type` alanı sürüme göre `class` da olabilir):

```json
{
  "id": 17,
  "name": "Istanbul Kalesi",
  "type": "castle",
  "x": 80,
  "y": 144,
  "width": 80,
  "height": 56,
  "properties": [
    {"name": "node_id", "type": "string", "value": "node_istanbul"},
    {"name": "footprint", "type": "string", "value": "istanbul_yarimada_v1"},
    {"name": "water_adjacent_ok", "type": "bool", "value": true},
    {"name": "walled", "type": "bool", "value": true}
  ]
}
```

**Derleyici çıktısı** (`<id>.nodes.json`; `regions_world.json`'ın düğüm/rota alanlarını **üretir**, elle yazılmaz):

```json
{
  "region": "marmara",
  "tile": 8,
  "size": [28, 42],
  "nodes": [
    {"id": "node_istanbul", "kind": "castle", "x": 0.38, "y": 0.43, "tile": [10, 18]},
    {"id": "node_bursa", "kind": "town", "x": 0.48, "y": 0.63, "tile": [13, 26]}
  ],
  "routes": [
    {
      "from": "node_istanbul",
      "to": "node_bursa",
      "path": [[11, 20], [12, 23], [13, 26]],
      "crossings": [{"type": "ferry", "at": [11, 21]}]
    }
  ]
}
```

**Linter davranışı (`map_lint.py`):** `.tmj`'yi okur (JSON'daki `layers[].data` karo kimlikleri → arazi sınıfı; nesneler; özellikler), su bileşenlerini bulur (4-komşu taşırma), kuralları sırayla çalıştırır, **dosya:satır benzeri** çıktı verir (`marmara.tmj ML-03 (14,20): sur halkası içinde kapalı su 38 karo; gemi 4`) ve hata varsa CI'ı kırar. Ayrıca bölge başına **kontak sayfası** üretir. Bu denetim, İstanbul'daki hatayı **çizim aşamasında** yakalar.

**Flutter tarafı:** `RegionMapView` PNG'yi `FilterQuality.none`, tam sayı çarpanla çizer; `InteractiveViewer` ile kaydırma; düğüm dokunma alanları `nodes.json`'dan; **canlılık:** `boat_paths` üzerinde 4 kareli gemi, su karosu 2 kareli dalga (iki katman değişimi, saniyede 2 kare), rota ilerlemesinde kervan/taşıt sprite'ı (`distanceKm` ile hız), faz/mevsim LUT'u haritaya da uygulanır (§9.6), kilitli bölgeler çalışma zamanında sis (veri: `zones`). **Boyut [Ö]:** 224×336 P-sınıfı PNG ≈ 20–40 KB (ölçülen P sınıfı: 147 dosya = 0,28 MB, §9.2.3) → 7 harita **< 0,3 MB** (bugün 7,05 MB). **DLC:** yeni bölge = yeni `.tmj` + manifest (§7.8); aynı karo seti/atlas.

#### 9.10.7 Örnek vaka: İstanbul'u doğru kurmak

**Yerleşim şeması (ölçeksiz; kuzey yukarıda):** su üç yanda, sur yalnız batıda perde, limanlar denize açık, zincir Haliç ağzında, Galata kuzey kıyıda.

```text
      0         1         2         3
      01234567890123456789012345678901
 r00  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~   Karadeniz
 r01  ................~~~~~~~~~~~~~~~~   kuzey kıyı (kara)
 r02  ..............T.~~~~~~~~~~~~~~~~   T = Galata kulesi (Haliç'in KUZEY kıyısı, ağza yakın)
 r03  ....HHHHHHHHHHHH=~~~~~~~~~~~~~~~   H = Haliç  = = zincir (ağız)  Boğaz sağda
 r04  ...HHHHHHHsHHHHHH~~~~~~~~~~~~~~~   s = gemi (Haliç'te; denize bağlı)
 r05  ..#++++++++++++++#~~~~~~~~~~~~~~   + = deniz suru; açılan liman kapısı
 r06  ..#░░░░░░░░░░░░░░#~~~~~~~~~~~~~~   ░ = şehir
 r07  ..G░░░░░░░░░░░░░░#~~~~~~~~~~~~~~   G = kara suru kapısı (batı perde)
 r08  ..#░░░░░░░░░░░░░░#~~~~~~~~~~~~~~   # = sur
 r09  ..G░░░░░░░░░░░░░░#~~~~~~~~~~~~~~
 r10  ..#++++++++++++++#~~~~~~~~~~~~~~
 r11  ~~~~~~~~~sss~~~~~~~~~~~~~~~~~~~~   Marmara (güney); gemiler burada
```

**Parça kiti [Ö]:** kara suru (düz, köşe, kule, kapı — çift hatlı + hendek), deniz suru (alçak; liman kapısı), **su kapısı/kemeri**, iskele/rıhtım, gemi (4 kare sallanma), **zincir** (2 kare), Galata kulesi, kubbe/minare silüet seti (3 varyant), ev (3 çatı rengi). Aynı kit, "İstanbul-Hayalet" DLC'sinde (§7.8.10) **sis/hayalet gemi** varyantı olarak yeniden kullanılır.

**Hızlı onarım seçenekleri (mevcut resimde, saatler [Ö]):** (a) havuzu **saray bahçesi havuzu/sarnıç** olarak yeniden boya (gemi yok) — mantık hatası kalkar, 5–10 dakika boyama; (b) sur–nehir temaslarına **su kapısı kemeri** ekle; (c) düğüm işaretini limandan **kapıya** taşı (`regions_world.json`'da `node_istanbul` `x,y` değişikliği); (d) iz sürmeyle **yarımada** olarak yeniden kur (T57 pilotu; 1–2 gün).

#### 9.10.8 Geçiş planı ve hızlı onarımlar

| Aşama | Süre **[Ö]** | Çıktı |
|---|---|---|
| **0 — Hızlı onarım** (T13 kapsamı) | 1–2 gün | 9 referanssız dosya `assets_src/archive/`a taşınır (−1,23 MB paket); `ic_anadolu_a3` üst şerit kırpılır + `y` yeniden hesap; dünya haritası turuncu dikdörtgenler ve Sivas artıkları temizlenir; İstanbul havuzu (a)–(c); `BoxFit.fill` → oran kilidi (HB-10) |
| **1 — Araç hattı** (T57) | 1–2 hafta | Tiled şablonu, karo seti v1, `map_build.py`, `map_lint.py` (ML-01…ML-13), `RegionMapView`; **Marmara pilotu** (doğru İstanbul, yeşil lint) |
| **2 — Set üretimi** (T58) | 1–2 hafta (sanat) | 5 bölge + dünya; kenar eşleşmesi; gemi/dalga/kervan animasyonu; `regions_world.json` **üretilir**; eski 16 dosya kaldırılır |
| **3 — DLC** | DLC başına 2–3 gün | yeni bölge = yeni `.tmj` (§7.8) |

#### 9.10.9 Bu bölümün sınırları

- Harita incelemesi **gözle + basit renk sınıflaması**dır; su maskesi bir sezgisel (ton/doygunluk) ve yanlış pozitif üretebilir (Sivas kubbesi). Gemiler/yapılar gözle işaretlendi.
- İstanbul gerçeklerinin bir kısmı (◐) Wikipedia'nın **özet düzeyinde** doğrulanabilen kısımlarıdır; sur uzunluklarında kaynaklar uyuşmuyor. Harita için *sayı* değil *düzen* (üç yanda su, batıda perde, denize açık liman, zincir) esas alınmıştır.
- Gerçek coğrafya yerleşimi (ör. Akdeniz'de Mersin/Alanya/Silifke sırası, Karadeniz'de Bafra/Alaçam/Kastamonu konumları) **doğrulanmadı [?]**; bölge haritalarında bazı yerleşimlerin gerçek bağıl konumdan saptığına dair izlenimim var, atlasla kontrol edilmelidir (düğüm koordinatları zaten `regions_world.json`'da veri olarak duruyor; düzeltmesi ucuz).
- Karo boyutları ve tahmini karo sayıları **[Ö]** — Marmara pilotu gerçek sayıyı belirler.

### 9.11 İş paketleri (görsel hat) — T12, T13, T16, T43–T47, T54–T58

*(T14 — sprite ve animasyon hattı — §10.12'de tanımlıdır; bu hattın T14'e bağımlılıkları aşağıdaki satırlarda belirtilmiştir.)*

| ID | Başlık | Kabul ölçütü | Süre **[Ö]** | Bağımlılık |
|---|---|---|---|---|
| **T12** | **Piksel Standardı v2/v3 + tek palet** (A-14, C-01, C-08, C-09) | `assets/palette/anatolia_sun.json` tek kaynak; Dart sabitleri + belge tablosu **üretiliyor**; `palette_lint` CI'da; 83 dosyada `#2A1810 → #2E160B`; §9.3.2 + §9.9.4 (v3 "Tek Dünya") tuval tablosu GORSEL-REHBER'e işlenmiş; 5 atmosfer rampaya bağlı (§8.8.1) | 3–4 gün | — |
| **T13** | **Sahne yenileme + artık temizliği + harita hızlı onarımı** (C-03, C-04, C-16) | 11 yer tutucu + AI artıkları (kurdele, "ANATOLIA" tabelası, yarı saydam yamalar) giderildi; ilk P sahne (Sultan Hanı) 4 fazlı; **harita hızlı onarımı (§9.10.8 Aşama 0):** 9 referanssız harita dosyası arşive, `ic_anadolu_a3` üst şerit kırpıldı + düğüm `y` yeniden hesaplandı, dünya haritası dikdörtgen artıkları ve Sivas artıkları temiz, İstanbul havuzu mantıklı (gemisiz) ve düğüm işareti kapıda, bölge haritası oran kilidi (`BoxFit.fill` yok); lint yeşil + kontak sayfası onayı | 1–2 hafta (sanat) + 1–2 gün (harita) | T12, T43 |
| **T16** | **Sıfır-AA/gradyan temizliği** (C-06, C-07) | han/pazar/vinyet halo ve gradyanları → hazır halka sprite'ı (veya `StepGlowPainter`); panorama `FilterQuality.none` + kamera tamsayı snap; `BoxDecoration` yerine 9-slice (T41 ile) | 2–3 gün | T12 |
| **T43** | **Işık sistemi: faz/mevsim/hava** (C-11) | `AmbientDirector` + `bake_phases.py`; `weatherFor`; faz geçişi 10 sn, açılışta animasyonsuz; ≥ 1 sahne 4 faz; golden test; "hareketi azalt" uyumu | 5–7 gün | T12 |
| **T44** | **Gölge + parıltı + dither + VFX kiti** | 4 temas gölgesi sprite'ı; ışık halka sprite'ları; Bayer döşemesi; ≥ 6 VFX (kesik, darbe, kıvılcım, duman, yıldız, sis) × 4–8 kare; ≥ 2 sahnede kullanımda | 4–6 gün | T12 |
| **T45** | **Mekân kitabı + Bölge-1 dikey dilim** | §9.7.2 kartı onaylı; §9.7.3'teki 5 sahne P ve 4 fazlı; prop seti; sahne başına ≤ 3 mikro animasyon | 2–3 hafta (sanat) | T12, T43, T44 |
| **T46** | **İ sınıfı geçiş kuralları** (C-10) | ×1/×2/×3 ön küçültme (derleme adımı); düşman/portre NN → kaliteli filtre; portre piksel çerçevesi ve **tek gösterim boyutu** (160 ve 256 px gruplar eşitlenir); 3 portrede renk derecelendirme deneyi sonucu belgelenir. *Geçiş dönemi paketi; T55/T56 bitince emekli olur* | 3–4 gün | T12 |
| **T47** | **Üretim hattı v2 + QC + hukuk** | `pixelize` + 3×3 çoğunluk süzgeci + `palette_lint`; `provenance.json`; istem önekleri (§15.5); Steam/Play beyan taslağı | 3–4 gün | T12 |
| **T54** | **Stil İncili v1 + çıpa sayfası + `set_audit` CI** (C-14, C-15, C-01) | `docs/STIL_INCILI.md` (§9.9.6'daki 14 bölüm) + `assets_src/anchor/style_anchor_v1.png` (1× ve 4×) ürün sahibince onaylı; `assets/style_rules.json` (kategori başına tuval, renk bütçesi, dış çizgi oranı, ızgara bloğu); `set_audit.py` + `palette_lint` CI'da, kategori kontak sayfası PR'da otomatik; `legacy_allowlist.json` (bilinen ihlaller, tarihli); **taban çizgisi raporu** (bugün: sprite benzeri 149 dosyada 102 geçiyor); "set testi" 12 soruluk kontrol listesi yeni varlık şablonuna eklendi | 3–5 gün | T12 |
| **T55** | **Portre seti: Conti-stili 64×64, pilot → tam** (C-14) | **Pilot:** player_male, player_female, Hızır — büyük 64×64 + mini 32×32 + blink; göz şablon kütüphanesi (5), yüz kiti (9 taban); **kapı:** ürün sahibi onayı + "yabancıyı bul" A/B testi geçti; **Tam:** 27 karakter × (büyük + mini + blink; ana karakterlerde +2 konuşma karesi); ekranlarda mini 64 dp / büyük 128 dp kutular; eski 54 dosya arşive; `set_audit` yeşil (portre kategorisi) | pilot 3–4 gün; tam 2–3 hafta (sanat) | T54, T14 (blink/konuşma), T46 (geçiş) |
| **T56** | **İkon, sekme, taşıt, yoldaş ve düşman seti hizalama** (C-15, C-05, C-08) | ikon-B'deki 17 çizgisiz ikon `outline_pass.py` + elle rötuşla koyu dış çizgili; ikon-C 9 dosya ve `veh_caravan` 32×32 ikon-A diliyle yeniden; 7 sekme ikonu P 32×32; `veh_*` seti (T14 ile) hizalı; 7 düşman 64/96 px P kare setleri (**§10.4 kataloğu**, T14 ile); `set_audit` yeşil (ikon/sekme/taşıt/düşman) | 2–3 hafta (sanat) | T54, T14 |
| **T57** | **Harita hattı v2: karo haritası + derleyici + linter** (C-16, HB-01…HB-13) | Tiled şablonu, `tileset_world_v1` (≈ 150 karo, Wang kümeleri), bina atlası, `map_build.py` (→ PNG + `nodes.json`), `map_lint.py` (ML-01…ML-13), `RegionMapView` (tam sayı ölçek, pan, düğüm dokunma alanları `nodes.json`'dan); **Marmara pilotu** (yarımada İstanbul: üç yanda su, batıda sur perdesi, denize açık liman, zincir); lint yeşil; düğüm koordinatları ≤ 1 karo değişti; PNG ≤ 60 KB | 1–2 hafta | T12, T54 |
| **T58** | **Harita seti üretimi** (C-16) | Karadeniz, Ege, Akdeniz, İç Anadolu, Sivas + dünya haritası karo haritası olarak; kenar eşleşmesi (ML-11) yeşil; gemi/dalga/kervan animasyonu; `regions_world.json` **üretiliyor**; eski 16 harita dosyası kaldırıldı; paket boyutu −6 MB | 1–2 hafta (sanat) | T57 |

**Önerilen ilk 5 gün (görsel) — güncel sıra:** (1) **T12** karar + `anatolia_sun.json` + `palette_lint` + 83 dosyalık renk değişimi **ve T54'ün** Stil İncili iskeleti + çıpa sayfası (aynı gün başlar; çıpa tek sanatçı/tek oturum); (2) **T46** — NN küçültme hatasının kaldırılması ve portre gösterim boyutunun eşitlenmesi (en hızlı görünür kazanç); (3) **T16** halo/gradyan temizliği + **T13'ün** harita hızlı onarımı (İstanbul havuzu, şerit, ölü dosyalar, oran kilidi); (4) **T44** gölge sprite'ları + halka kiti; (5) **T43** Aşama-0/1 prototipi (tek sahnede 4 faz). **Paralel (sanat tarafı):** **T55 pilotu** (3 portre) ve **T57** karo seti/araç hattı; **T45/T13 (sahne)** palet ve araçlar hazır olunca başlar. **Karar kapıları:** T55 pilotu → ürün sahibi onayı olmadan 27 portreye geçilmez; T57 Marmara pilotu → lint yeşil olmadan 5 bölge üretilmez.

---

<a id="s10"></a>
## 10. Karakter ve sprite animasyonu: nasıl yapılır, projeye nasıl oturur, nasıl üretilir

> **Kimin için:** animasyonu çizecek kişi + onu Flutter'a bağlayacak geliştirici. §9'daki **P / İ sınıfı** ayrımı burada da geçerli: **P** (saf piksel) varlıklar **kare kare çizilir**; **İ** (illüstrasyon) varlıklar **kodla (prosedürel)** hareket ettirilir. **Güncelleme (§9.9.4, "Tek Dünya"):** hedef durumda portre ve düşman da **P sınıfına** taşınır (kare animasyonu); prosedürel yol **geçiş dönemi ve yedek** içindir. Sahne/ışık/palet kuralları §9'da; menü geçişleri §8.9'da; ses §11'de.
> **Dürüstlük notu:** kare sayıları ve fps değerleri için bulduğum kaynaklar **topluluk/satıcı rehberleridir** (resmî bir standart yok); "başlangıç değeri" olarak al, kendi gözünle ayarla. Efor tahminleri **[Ö — ölçülmedi]**.

### 10.1 Idle oyunda animasyon ne işe yarar? (altı görev, bir bütçe)

Bir platform veya aksiyon oyununda animasyon *oynanışın kendisidir*; idle oyunda ise **geri bildirim ve karakterdir**: oyuncu çoğu zaman bir şey yapmıyor, ekrana bakıyor. Bu yüzden animasyon bütçesini **görevine göre** dağıtmak gerekir:

| # | Görev | Örnek | Kimin için | Öncelik |
|---|---|---|---|---|
| 1 | **Canlılık** (ekran "ölü" durmasın) | nefes alan karakter, kıpırdayan sancak, baca dumanı | her açılış | ★★★ ucuz, her yerde |
| 2 | **Eylem geri bildirimi** ("çalışıyor mu?") | kazma sallama, çekiç, karıştırma, olta atma — *eylem çubuğuyla eşzamanlı* | tüm 12 yaşam becerisi | ★★★ en yüksek değer |
| 3 | **Savaş vuruş geri bildirimi** | saldırı, isabet, sıyrılma, düşman yenilişi | savaş ekranı | ★★★ (şimdi neredeyse yok) |
| 4 | **Ödül/juice** (§5.5) | seviye atlama, nadir düşüş, sikke damlası | ilerleme anları | ★★ |
| 5 | **Kişilik** | göz kırpma, konuşma, duygu; yoldaşın tepkisi | NPC/portre/yoldaş | ★★ |
| 6 | **Dünya** | hava, su, ateş, kalabalık (§9.6, §9.7) | sahne | ★ |

**Üç ilke (bu bölümün omurgası):**
1. **Animasyon simülasyonu hiç beklemez.** Motor deterministik ve hızlı çalışır (4×, 20× test hızı…); görsel katman olayları **sıkıştırır** (§10.7). Animasyon yetişemiyorsa *atlanır*, oyun durmaz.
2. **Her sprite bir "eylem kanıtı"dır.** Bar ilerliyorsa karakter çalışıyor olmalı; bar durduysa karakter duruyor olmalı. (Bugün bu bağ yok.)
3. **Azaltılabilir.** "Hareketi azalt" açıkken tüm döngüler tek kareye iner; yalnız anlamlı geri bildirim (renk, sayı) kalır (§10.9, §8.11).

### 10.2 Bugün ne var? **[P]**

| Öğe | Şimdi (kod/varlık) | Sorun / fırsat |
|---|---|---|
| **Portre** | 27 karakter × 2 görsel = 54 PNG (`prt_*` ve `prt_*_blink`; 2 oyuncu portresi `prt_player_male/female`, 10 "rare", 6 "shady", 4 "local" ve 5 diğer NPC). `AnimatedPixelPortrait`: 2,6 sn'lik döngünün **son 0,18 sn'sinde** (%6,9) `_blink.png`'ye geçer; `FilterQuality.none` | Tek hareket göz kırpma ve *herkes aynı ritimde* (yalnız `phaseOffset` ile kaydırılmış) → mekanik görünür. Kırpma karesi **ilk kez** gösterilirken `Image.asset` yolu değiştiği için ilk karede boş/titreme olabilir **[?; `precacheImage` ile önle]** |
| **Düşman** | 7 düşman, `ene_*` 256×256 illüstrasyon → **96×96 dp** (ölçek 0,375, tam sayı değil) `FilterQuality.none` ile gösteriliyor; "nefes" = `sin(animClock·ω)·A` → `Transform.translate(0, breathY+4)` (boştayken ω=2,6, A=2,2 dp; savaşta ω=6, A=4 dp) | NN küçültme + **kesirli dp kayması** = titreme/tırtıklanma (C-07, C-10); gölge: siyah `%45` 68×14 dp yuvarlak (C-06); **vuruş/darbe/ölüm geri bildirimi yok** |
| **Oyuncu** | Sahnede sprite yok; yalnız portre | "Ben buradayım" duygusu yok; ekipman görünmüyor; 5 ekipman yuvası (silah/zırh/miğfer/tılsım/alet) ve 23 ekipman yalnız listede |
| **Yoldaş** | 16 `pet_*` (32×32, ×4 saklı) — statik ikon | Yoldaş "yanında yürüyor" hissi yok |
| **Taşıt** | 6 `veh_*` (36–138 px), statik | Zayıf/tutarsız (C-05) |
| **Ambiyans** | `HanAmbientOverlay` / `BazaarAmbientOverlay`: kodla çizilmiş halka, buhar, "alışverişçi" dikdörtgenleri | Sprite değil; yürüme döngüsü yok (C-02) |
| **Saat** | Kök widget'ta `Timer.periodic(100 ms)` → `_animClock += 0,1` + **`setState`** (tüm gövde yeniden kurulur) | Animasyon hızı **en çok 10 Hz**; 12 fps animasyon bu saatle çalışmaz; tüm ekran gereksiz yeniden kurulur (A-06) |
| **Motor olayı** | Savaşta `combatLog` = 8 satırlık **metin** listesi (`'Sen $dmg hasar vurdun!'`); `pendingEvents` yalnız `ActionStoppedEvent`, `RareDropEvent` gibi *olay sonuçlarını* taşır; oyuncu saldırı aralığı **sabit 2,1 sn**, düşmanınki `attackIntervalSec` (2,2–2,8 sn) | Animasyonu tetikleyecek **yapılandırılmış vuruş olayı yok** → T49 |

**Yeni bulgu — C-12 (Yüksek): savaş sunumu "durağan resim + yazı".** Düşman kartı tek bir resim; saldırı/isabet/ıskalama/sıyrılma yalnız metin satırı ve can çubuğu; motor yapılandırılmış `CombatBeat` üretmiyor. Sonuç: "SAVAŞ" düğmesine basan oyuncu **bir şey olduğunu görmüyor**. (*Yan bulgu:* `_sceneForEnemy` / `_dynamicSceneAsset` eşlemeleri eski kimlikleri kullanıyor — bkz. **B-14** §2.2.) → **T49**.

### 10.3 Pikselde karakter animasyonu nasıl yapılır? (temel bilgi)

#### 10.3.1 Beş teknik ve projeye uygunluğu

| Teknik | Nasıl çalışır | Artı | Eksi | Bu projede |
|---|---|---|---|---|
| **Kare kare, elle** (frame-by-frame) | Her kare Aseprite'te çizilir; sprite sheet olur | En "piksel" his, tam kontrol, alt piksel yok | Emek = kare sayısı × varlık | **P sınıfının ana yöntemi** |
| **Katmanlı kukla** (paper-doll) | Gövde/giysi/kafa/eşya ayrı katman; birlikte oynar | Ekipman değişimi ucuz | Her katman her kare için çizilmeli; hizalama (soket) işi | **Oyuncu/NPC için** (§10.5) |
| **Kemikli** (Spine, DragonBones) | Parçalar + kemik hiyerarşisi, ara kareleri bilgisayar üretir | Az çizim, akıcı hareket | Ara kareler **piksel ızgarasını bozar** (alt piksel); çalışma zamanı + lisans/Flutter desteği **[?]**; "piksel" duygusu azalır | Yalnız **İ sınıfı** düşman/portre için *olası*, v1'de gerekmez |
| **3B → 2B render** | 3B model düşük çözünürlükte render edilir, piksel gölgelendirici uygulanır | Çok animasyon ucuza çıkar | 3B araç hattı + titreme riski; ekip bilgisi | Dead Cells bu yolu kullandı (3B modelleri 2B sprite'a dönüştüren özel araç; ikincil kaynaklar: [80.lv röportajı](https://80.lv/articles/interview-with-the-developers-of-dead-cells), [JIKGuard](https://www.jikguard.com/news/art-design-deep-dive-using-a-3d-pipeline-for-2d-animation-in-dead-cells)) → **önerilmez** (ekip ölçeği) |
| **Prosedürel** (kod: nefes, titreme, parlama, kayma) | `Transform`/`ColorFilter` ile resim hareket ettirilir | Sıfır çizim; her resme uygulanır | Piksel resimde alt piksel/bulanıklık yaratır | **İ sınıfı** düşman/portre + UI; P'de **yasak** |

**Karar: hibrit — geçiş dönemi için.** P sınıfı = kare kare + katman; İ sınıfı = prosedürel; VFX = küçük kare kare (§10.4). **Hedef (§9.9.4):** İ sınıfı emekli olur; 7 düşman ve 27 portre P kare setleri olur (T55, T56).

#### 10.3.2 Kaç kare, hangi hızda? (başlangıç değerleri)

| Hareket | Kaynak aralığı **[W; topluluk/satıcı]** | Idle Anatolia önerisi |
|---|---|---|
| **Bekleme (idle)** | 2–6 kare, 4–8 fps; 2 kare "nefes" yeter ([DEV rehberi](https://dev.to/nitin_808a59e08de0d0385ab/how-many-frames-does-a-sprite-animation-need-24k9) — kendi aracını tanıtan bir yazı) | **4 kare, ≈ 5 fps** (kare süreleri 220/160/160/220 ms: nefes "tutuşu") |
| **Yürüme (walk)** | 6–8 kare, 10–12 fps; retro için 4 kare ([DEV rehberi](https://dev.to/nitin_808a59e08de0d0385ab/how-many-frames-does-a-sprite-animation-need-24k9)) | **6 kare, 10 fps** (yol sahnesi ve harita taşıtı) |
| **Saldırı** | 4–8 kare, 12–18 fps (aynı kaynak) | **5 kare: 2 hazırlık + 1 darbe (+ "smear") + 2 toparlanma**, 12 fps |
| **İş döngüsü** (kazma, çekiç…) | — | **4–6 kare**, kare süreleri **eşit değil**: darbe karesi uzun tutulur |
| **Genel hız** | Aseprite belgelerinde pikselde 12 fps yaygın, retro için 10 fps ([Aseprite belge yansısı](https://mintlify.com/aseprite/aseprite/concepts/animation) — resmî sayfayı kontrol et) | **Tek küresel saat: 12 Hz** (83 ms); kare süreleri bunun katı |

> Yürüme döngüsü **koşmadan daha zor** olabilir, çünkü ince hareketlere dayanır ([Pixelblog #25 — Motion Cycles](https://slynyrd.com/blog/2020/1/23/pixelblog-25-motion-cycles)); 4 kare ekonomik başlangıçtır, 6–8 kare daha akıcıdır. İdle oyunda yürüme yalnızca **yol sahnesinde/haritada** görülür → 6 kare yeter.

#### 10.3.3 12 ilkenin 32–48 piksele uyarlanmış hali

| İlke | Küçük piksel için pratik karşılığı |
|---|---|
| **Hazırlık (anticipation)** | Saldırıdan önce **1–2 kare** geriye/aşağıya çekilme; düşmanın hazırlığı **okunur** olmalı (oyuncu "geliyor" demeli). Hazırlığı anlatan kaynak: [itch.io yazısı](https://itch.io/blog/526535/pixel-art-walk-cycle-animation) |
| **Smear (iz)** | En hızlı karede **tek** yayılmış kare veya 2 px'lik renkli iz. Smear, hareketin en güçlü anında hızı anlatan soyut izdir ([Pixelblog #25](https://slynyrd.com/blog/2020/1/23/pixelblog-25-motion-cycles)); **seyrek** kullanılması önerilir ([itch.io yazısı](https://itch.io/blog/526535/pixel-art-walk-cycle-animation)); 32×32 ve altında 2 piksel genişliğinde iz bile yeter ([Sprite AI rehberi](https://www.sprite-ai.art/guides/how-to-animate-pixel-art), satıcı) |
| **Tutma (hold) / zamanlama** | Ağırlığı **kare sayısı değil kare süresi** verir: darbe karesini 2× uzun tut; bir karenin süresini değiştirmek animasyonu "canlandırabilir" ([itch.io yazısı](https://itch.io/blog/526535/pixel-art-walk-cycle-animation)) |
| **Squash & stretch** | Küçük sprite'ta **en çok ±1 px** (yüksekliği 1 px azalt/artır); fazlası "titreme" gibi görünür |
| **Kavis (arc)** | Kol/silah yolu yay çizer; düz çizgi hareket robotik |
| **İkincil hareket** | Kuşak ucu, heybe, kavuk püskülü, yoldaşın kuyruğu **1 kare gecikmeli** (follow-through) |
| **Siluet** | Her poz **düz siyah siluet olarak** okunmalı (kontak sayfasında test et, §9.8.2 K8) |
| **Ağırlık merkezi / ayak hattı** | Ayak hattı **sabit** (aynı satır); yürümede gövde 1 px yukarı-aşağı |
| **Döngü kapanışı** | İlk ve son kare **birbirinden farklı ama sürekli** olmalı (son karenin ardından ilk kare doğal gelsin); **ping-pong** (1-2-3-2) kare tasarrufu sağlar |
| **Süreç** | Önce **anahtar pozlar** (en uç noktalar), sonra ara kareler; onion skin açık |

#### 10.3.4 Piksel animasyonda yapılmayacaklar (kontrol listesi)

1. **Çalışma zamanında döndürme/ölçekleme** yok (P sınıfı): bulanık/tırtıklı kenar yaratır; önceden çizilmiş açılar (örn. silah için 8 poz).
2. **Alt piksel hareketi** yok: sprite konumu her karede **tamsayı cihaz pikseline** yuvarlanır (§9.3.3, §9.5.2).
3. **Kare arası renk titremesi** yok: aynı bölgenin rengi kareden kareye değişmesin (statik bölgelerde kare farkı = 0; QC **A4**, §10.10).
4. **Kontur sıçraması** yok: dış çizgi kareden kareye ±1 px oynamasın (silüet değişimi niyetli olmalı).
5. **Dithering hareketli nesnede** yok (§9.5.3).
6. **Ayna çevirme (flip)** dikkatli: ışık yönü terslenir. ≤ 48 px sprite'larda **kabul** (küçük boyut hatayı gizler **[Ö]**), sahne ve büyük nesnede **kabul değil**; asimetrik detay (sağ omuzda yama) varsa ayrı çiz.
7. **Her kareye farklı palet** yok: tek ANATOLIA-SUN-64 (§9.2.2); varyantlar derleme zamanı palet değişimiyle üretilir (§10.5).

### 10.4 Animasyon kataloğu: hangi varlık, kaç kare?

**Ortak kural:** her animasyonun adı Aseprite **etiketi** (tag) ile aynıdır; manifestte yaşar (§10.6). Kare boyutu §9.3.2'ye uyar.

| Varlık | Hücre | Set (etiket · kare) | Toplam | Not |
|---|---|---|---:|---|
| **Gezgin (oyuncu)** — P | 32×48 | `idle` 4 · `walk` 6 · `work_swing` 6 · `work_hammer` 6 · `work_stir` 4 · `work_gather` 4 · `work_cast` 6 · `work_weave` 4 · `work_saw` 4 · `work_draw` 5 · `work_carve` 4 · `attack` 5 · `hurt` 2 · `dodge` 3 · `eat` 3 · `down` 4 · `cheer` 4 · `rest` 2 | **≈ 76** | 9 iş ailesi 12 yaşam becerisini karşılar (aşağıya bak); araç/silah **ayrı katman** |
| **NPC (adlı)** — P | 32×48 | `idle` 4 · `talk` 2 · bir `job` döngüsü 4 | **10** | 3 gövde şablonu (erkek/kadın/yaşlı) × kıyafet/saç varyantı → 25 NPC |
| **Kalabalık siluet** — P | 16×24 | `walk` 2 · 6 çeşit | **12** | pazar/liman/han derinliği |
| **Düşman (yeni, P)** | 48/64/96 | `idle` 4 · `attack` 6 (2 hazırlık + 2 darbe + 2 toparlanma) · `hurt` 2 · `defeat` 5 · `peace` 6 | **23 / düşman** | 7 düşman ≈ 161 kare; **boss** 96 px |
| **Düşman (mevcut, İ)** | 256 px | **çizim yok**: prosedürel set (§10.8) | 0 | v1'de bu yeter |
| **Yoldaş (16)** — P | 32×32 | `idle` 2 · `happy` 4 · `follow` 4 | **10 / yoldaş** | 160 kare; `follow` yalnız yol sahnesinde |
| **Taşıt (6)** — P | 48×32 – 64×48 | `move` 4 + **biniş soketi** (sürücü noktası) | **4 / taşıt** | deve/at/eşek **yürüyüş** döngüsü, araba tekerleği, kadırga kürekleri |
| **VFX** — P | 16–48 | kesik · isabet kıvılcımı · toz · duman · sikke · parıltı · seviye halkası · nadir ışık sütunu · sis… (≥ 12) | **≈ 60** | §9.4, §9.9 T44 |
| **Portre (27)** — İ | 256 | `open` · `blink` (var) → `talk` (ağız açık) eklenir | +27 görsel | konuşma, §10.8 |

**İş ailelerinin beceri eşlemesi** (aynı kareler, **farklı araç katmanı**):

| İş ailesi | Beceriler | Araç katmanı (`held`) |
|---|---|---|
| `work_swing` | madencilik, ormancılık | kazma, balta |
| `work_hammer` | demircilik, taşçılık | çekiç, keski |
| `work_stir` | aşçılık, simya | kepçe, şişe |
| `work_gather` | aktarlık (bitki toplama) | sepet |
| `work_cast` | balıkçılık | olta |
| `work_weave` | dokumacılık | tezgâh mekiği |
| `work_saw` | marangozluk | testere |
| `work_draw` | avcılık | yay |
| `work_carve` | tılsım yapımı | küçük bıçak |

**Toplam ve efor (tahmin, ölçülmedi [Ö]):** tam set ≈ **550 kare** (oyuncu 76 + NPC ≈ 60 + kalabalık 12 + düşman 161 + yoldaş 160 + taşıt 24 + VFX 60). **İlk dikey dilim (MVP)** ≈ **120 kare**: oyuncu 33 (`idle`, `walk`, `work_swing`, `work_hammer`, `work_stir`, `attack`, `hurt`) + 2 düşman 46 + 2 yoldaş 20 + 2 taşıt 8 + VFX 24. Kare başı **AI taslağı + insan rötuşu 10–20 dk** varsayımıyla MVP ≈ 20–40 saat (**3–5 iş günü**), tam set ≈ 90–185 saat (**≈ 2,5–5 hafta**); elle sıfırdan çizimde bu süreler ≈ 2 katıdır. **Bu rakamlar bir varsayımdır — ilk 20 kareyi çizerken kendi hızını ölç ve çarpanı güncelle.**

### 10.5 Katmanlı karakter (paper-doll) ve palet değişimi

**Neden katman?** Oyunda **5 ekipman yuvası** (silah 6, zırh 4, miğfer 3, tılsım 7, alet 3 = 23 ekipman **[P]**) ve 4 ten rampası planlıyor (§9.2.2). Görünür her kombinasyonu elle çizmek imkânsız: görünür ekipman başına tam kare seti gerektiren sistemler çok pahalıdır — *Soulbound* geliştiricileri her silah türünün karşılık gelen göğüslük animasyonu gerektirdiğini yazıyor ([Soulbound blogu](https://soulbound.game/news/how-we-built-a-pixel-art-character-and-cosmetic-system/)); bir hayran raporu IdleOn'da tüm zırhın canlandırılmasının 20.000'den fazla kare olacağını söylüyor (**doğrulanmadı [?]**; Reddit yorumu, [ayna bağlantı](https://cal1.lr.ggtyler.dev/r/idleon/comments/1gn8bko/what_do_we_think_about_the_robes/lw9ruid/?context=3)). Çözüm: **kısıtlı, ucuz bir katman sistemi.**

**Katman sırası (arkadan öne):**

| z | Katman | Kaynak | Kare maliyeti |
|---:|---|---|---|
| 0 | `shadow` | temas gölgesi sprite'ı (§9.4.3) | 0 (ortak) |
| 1 | `back` | heybe/pelerin | az (kısmen statik) |
| 2 | `body` (ten rampası) | tam set | **76** (bir kez) |
| 3 | `outfit` | **gövde ile aynı kareler**; palet değişimiyle çeşitlenir | 76 × (şekil sayısı) |
| 4 | `head` (saç) | soketle | 2 yön × saç tipi |
| 5 | `headgear` (miğfer) | **kafa soketine** takılan yan/ön 2 görsel | 2–3 / miğfer |
| 6 | `held` (silah/alet) | **el soketine** takılan 8 önceden döndürülmüş poz | 8 / eşya |
| 7 | `fx` | VFX | ortak |

**Maliyeti düşüren üç kural [Ö]:**
1. **Soket (socket):** her karede el/kafa/sırt noktalarının koordinatı manifestte tutulur (`sockets`); miğfer ve silah **tek çizim**, kare başına yalnız konum değişir. Silah dönmesi için **8 hazır poz** (çalışma zamanı döndürme yasağı).
2. **Zırh = palet + 1 ek:** zırh *ayrı kare seti* yerine **giysi katmanının palet değişimi** (deri/bronz/çelik rampası) + 1 omuz/göğüs eki (soketli). 4 zırh = 2–3 şekil × palet.
3. **Tılsım görünmez** (yalnız parıltı/halka); görünür look = **silah 6 + zırh 4 + miğfer 3 + alet 3 = 16** → ≈ **8–10 şekil + palet varyantları**.

**Palet değişimi (derleme zamanı, web-güvenli):** kaynak sanat **tek indeks rampasıyla** çizilir (ten `SKIN_A1–A3`); `bake_variants.py` 4 ten rampası (§9.2.2: buğday / solgun / bal-kahve / koyu) ve 6 saç rengi için **hazır PNG'ler** üretir. Çalışma zamanında shader **yok** (§9.6.4 Aşama-1 ilkesiyle aynı). Bellek: 32×48 hücre × 76 kare ≈ 0,43 MB çözülmüş RGBA / varyant / katman → oyuncu tam seti 4 ten × 3 katman ≈ 5 MB; **yalnız seçili varyant yüklenir** (≈ 1,3 MB).

**Veri bağı (T08 sonrası):** `equipment.json` her eşyaya bir `look` verir: `{"headgear":"helm_deri","outfit":"outfit_deri","held":"wpn_celik_kilic","palette":"celik"}`. Eşya eklemek = bir JSON satırı + (yeni şekilse) tek sprite.

**Karakter oluşturma kararı (açık, §13):** bugün yalnız `prt_player_male/female` var. Portreler bugün **İ sınıfı** olduğundan serbest kombinasyon (2 beden × 4 ten × 6 saç × 6 renk = 288) portre için **imkânsız**; sprite için kolay. **Portreler P'ye taşınınca (§9.9.4, T55) yüz kiti (§9.9.5) sayesinde sınırlı bir kombinasyon (ör. 2 beden × 4 ten × 6 saç = 48 portre) mümkün olur** — ama pilot onayına bağlıdır. Öneri: **8 hazır "Gezgin arketipi"** (portre + sprite görünümü birlikte seçilir); sprite'ta ten/saç rengi serbest, portre yakın arketipten gelir. Cinsiyet-bağımsız seçenekler D-05 (evlilik kuralı) kararından **bağımsız** tutulur.

**Anadolu giyim sözlüğü (sanatçıya; dönem "zamansız", anakronizm yok) [Ö]:** şalvar · yelek/mintan · bel kuşağı (renk vurgusu) · sarık / kavuk / yemeni (başörtüsü) / keçe külah · heybe (omuz) · çarık / çizme · kepenek (çoban pelerini, **Karadeniz/yayla**) · kolan/kemer (kervancı). Gerçek bir yöreyi tek kıyafetle özetlemekten kaçın (D-03); **bölge başına tek vurgu parçası** yeter.

### 10.6 Üretim ve entegrasyon hattı: Aseprite → manifest → Flutter

#### 10.6.1 Aseprite dosya kuralları

| Konu | Kural |
|---|---|
| Dosya | Varlık başına **bir** `.aseprite` (`art/sprites/hero_base.aseprite`); tuval = hücre boyutu (§10.4) |
| Palet | `anatolia_sun.json`'dan **üretilmiş** `.gpl` (§9.2.2); elle renk seçilmez |
| Katmanlar | `body`, `outfit`, `head`, `held_marker`, `_sockets` (dışa aktarımda gizli/yok sayılır), `_shadow` (referans) |
| Etiket (tag) | `idle`, `walk`, `work_swing`… (§10.4); yön: ileri / **ping-pong** / tek sefer |
| Kare süreleri | Her karenin **ms** süresi Aseprite'te girilir (12 Hz'in katı: 83 / 125 / 167 / 250 ms) |
| Soket işareti | `_sockets` katmanında her karede **tek piksel**: el = `#FF0000`, kafa = `#00FF00`, sırt = `#0000FF`, ayak = `#FFFF00`; betik okur, sheet'e yazmaz |
| Boşluk | Hücre içinde **taşma yok**; etrafta ≥ 1 px nefes payı (kontur kırpılmasın) |
| Onion skin | Açık; 2 kare geri / 1 kare ileri |

#### 10.6.2 Dışa aktarma ve manifest

```bash
# TASLAK — bayrak adlarını kurulu sürümde `aseprite --help` ile doğrula [?]
aseprite -b art/sprites/hero_base.aseprite \
  --ignore-layer _sockets --ignore-layer _shadow \
  --sheet build/hero_base.png --sheet-type rows \
  --data build/hero_base.json --format json-array --list-tags
python3 -I tools/anim_build.py build/hero_base.json  # manifest + QC + varyant
```

Aseprite komut satırı `--sheet` ile görüntüyü, `--data` ile üst veriyi, `--format json-array|json-hash` ile JSON düzenini seçer; `--list-tags` etiketleri `meta.frameTags` altına yazar ([CLI seçenekleri — üçüncü taraf yansı](https://mintlify.wiki/aseprite/aseprite/cli/options); [forum örneği](https://community.aseprite.org/t/json-export-frame-tags-as-frame-names/1109)). **Resmî belgeyle doğrula [?].** **Kırpma (trim) kapalı** olmalı: Flame'in belgesi kırpılmış sheet'leri işlemediğini söylüyor ([Flame görüntü belgeleri](https://docs.flame-engine.org/main/flame/rendering/images.html)); kendi oynatıcımızda da sabit hücre varsayımı işi sadeleştirir.

**Kendi manifestimiz** (Flame/Aseprite biçimine bağımlı kalmamak için; `anim_build.py` üretir):

```json
{
  "id": "hero_base",
  "sheet": "sprites/hero_base.png",
  "cell": [32, 48],
  "foot": [16, 46],
  "tags": {
    "idle":       { "from": 0,  "to": 3,  "mode": "loop",     "durMs": [220, 160, 160, 220] },
    "walk":       { "from": 4,  "to": 9,  "mode": "loop",     "durMs": [100, 100, 100, 100, 100, 100] },
    "work_swing": { "from": 10, "to": 15, "mode": "loop",
                    "durMs": [100, 100, 100, 200, 100, 150],
                    "events": { "3": "impact" } },
    "attack":     { "from": 16, "to": 20, "mode": "once",
                    "durMs": [83, 83, 100, 83, 100],
                    "events": { "2": "impact" } }
  },
  "sockets": { "hand_r": [[20, 28], [21, 27], "…kare başına"], "head": [[16, 10], "…"] },
  "variants": { "skin": ["a", "b", "c", "d"], "hair": ["k", "ka", "s", "g", "b", "r"] }
}
```

`events` anahtarı, **animasyon karesine bağlı olay**dır: *vuruş karesi geldiğinde* ses (`hit`), kıvılcım VFX'i ve can çubuğu güncellemesi **aynı karede** tetiklenir. Ses–görüntü eşzamanı hissin yarısıdır (§11.4).

#### 10.6.3 Flutter tarafı: kendi oynatıcın mı, Flame mi?

| Seçenek | Artı | Eksi | Karar |
|---|---|---|---|
| **A. Kendi küçük oynatıcı** (`CustomPainter` + `drawImageRect`) | Bağımlılık yok; uygulama zaten *widget tabanlı* (oyun döngüsü yok); `FilterQuality.none` + tam sayı yerleşim üzerinde **tam kontrol**; ≈ 150 satır | Parçacık/çarpışma gibi şeyleri kendin yazarsın | **Önerilen (v1)** |
| **B. Flame** `SpriteAnimationWidget` / `SpriteAnimation.fromAsepriteData` | Hazır Aseprite içe aktarma ([Flame belgeleri](https://docs.flame-engine.org/main/flame/rendering/images.html)); bileşen sistemi | Büyük bağımlılık; belge sürümleri farklı **[?]**; web CanvasKit'te `FilterQuality.none` davranışı için bildirilmiş sorun ([Flame tartışması](https://git.tdem.in/flame-engine/flame/discussions/1917)) — **test et**; widget ağacıyla iç içe kullanım ek iş | Mini oyunlar/sahne büyürse **v2** |

> Flutter'da `Ticker` dışarıdan doğrudan oluşturulabilir; yine de `Ticker.muted`/`TickerMode` davranışını kullandığın Flutter sürümünde doğrula **[?]**.

```dart
// TASLAK (derlenmedi) — lib/sprites/pixel_sprite.dart
enum AnimMode { loop, pingpong, once }

class AnimTag {
  AnimTag(this.name, this.from, this.mode, List<int> durMs, this.events)
      : order = _order(mode, durMs); // oynatma sırası: (yerel kare, süre ms)
  final String name; final int from; final AnimMode mode;
  final Map<int, String> events;     // yerel kare -> olay adı
  final List<({int frame, int ms})> order;
  int get totalMs => order.fold(0, (a, e) => a + e.ms);

  static List<({int frame, int ms})> _order(AnimMode m, List<int> d) {
    final seq = [for (var i = 0; i < d.length; i++) (frame: i, ms: d[i])];
    if (m == AnimMode.pingpong && d.length > 2) {
      for (var i = d.length - 2; i >= 1; i--) { seq.add((frame: i, ms: d[i])); }
    }
    return seq;
  }
}

/// Saf, deterministik, test edilebilir: geçen süre -> kare. Görsel RNG kullanmaz.
({int frame, bool done}) frameAt(AnimTag t, int elapsedMs) {
  final total = t.totalMs;
  if (t.mode == AnimMode.once && elapsedMs >= total) {
    return (frame: t.order.last.frame, done: true);
  }
  var ms = elapsedMs % total;
  for (final e in t.order) {
    if (ms < e.ms) return (frame: e.frame, done: false);
    ms -= e.ms;
  }
  return (frame: t.order.last.frame, done: false);
}

class SpriteClock extends ChangeNotifier {      // TEK saat: 12 Hz, yalnız kare değişince bildirir
  SpriteClock({this.hz = 12}) { _t = Ticker(_onTick)..start(); }
  final int hz; late final Ticker _t; int ms = 0; int _step = -1;
  void _onTick(Duration d) {
    final s = d.inMilliseconds * hz ~/ 1000;
    if (s != _step) { _step = s; ms = d.inMilliseconds; notifyListeners(); }
  }
  @override void dispose() { _t.dispose(); super.dispose(); }
}

class PixelSpritePainter extends CustomPainter {
  PixelSpritePainter(this.sheet, this.clock, this.tag, this.startMs, this.n, this.dpr)
      : super(repaint: clock);
  final SpriteSheet sheet; final SpriteClock clock; final AnimTag tag;
  final int startMs;   // animasyonun başladığı saat değeri
  final int n;         // 1 sanat pikseli = n cihaz pikseli (§9.3.3)
  final double dpr;
  static final Paint _p = Paint()..filterQuality = FilterQuality.none..isAntiAlias = false;

  @override
  void paint(Canvas c, Size s) {
    final f = frameAt(tag, clock.ms - startMs).frame;
    final src = sheet.rectOf(tag.from + f);
    final w = src.width * n / dpr, h = src.height * n / dpr;  // mantıksal piksel
    final dx = ((s.width - w) / 2 * dpr).roundToDouble() / dpr; // cihaz pikseline yuvarla
    final dy = ((s.height - h) * dpr).roundToDouble() / dpr;    // ayak tabanı hizalı
    c.drawImageRect(sheet.image, src, Rect.fromLTWH(dx, dy, w, h), _p);
  }
  @override bool shouldRepaint(PixelSpritePainter o) => o.tag != tag || o.n != n || o.startMs != startMs;
}
```

**Neden tek saat?** Bugün kök widget 100 ms'de bir `setState` yapıyor (A-06); animasyon hızı 10 Hz'i aşamıyor ve *tüm ekran* yeniden kuruluyor. `SpriteClock` yalnızca **kare değişince** ve yalnız **kendini dinleyen `CustomPaint`**'leri boyatır; kök `setState` animasyon için gereksiz hâle gelir.

### 10.7 Eylem ve savaş koreografisi

#### 10.7.1 İş döngüsü, eylem çubuğuyla *kilitli* (görev 2)

Her toplama/üretim eyleminin süresi var (`durationSec`, ör. 5,2 sn). Kural: **iş döngüsü, eylem bitişinde tam kapansın.**

- Döngü süresi `L` (ör. `work_swing` ≈ 0,75 sn). Eylem başına tur sayısı `k = round(duration / L)`; oynatma hızı `L' = duration / k` olacak şekilde **hafifçe esnetilir** (kare süreleri orantılı ölçeklenir).
- **Ödül karesi:** sonuç (eşya +1, XP) son turun `impact` karesinde görünür (sikke/eşya sıçraması + ses).
- **Hız çarpanı:** görsel hız `v = min(simHızı, 2)`; 4×'te döngü yine 2× hızda oynar, kazanımlar **toplu** gösterilir ("+3"); 20× test hızında yalnız ilerleme/sayı.
- **Çok eylemli kâhya/yan akışlar** (kâhya kervanı, çırak) sahnede *küçük rozet* olarak görünür; ayrı sprite oynatılmaz (görev 6, ucuz).

#### 10.7.2 Savaş olayı mimarisi (C-12 → T49)

Motor **saf Dart** ve deterministik; görsel katman bunu **bozmamalı**. Öneri — `anatolia_core`'a yapılandırılmış olay (metin değil):

```dart
// TASLAK (derlenmedi) — packages/anatolia_core/lib/src/engine/combat_beat.dart
enum CombatBeatKind { playerHit, playerMiss, enemyHit, playerDodge, enemyDown, playerDown, heal, peace }

class CombatBeat {
  const CombatBeat(this.kind, this.enemyId, {this.amount = 0, this.simTime = 0});
  final CombatBeatKind kind; final String enemyId; final int amount; final double simTime;
}
// GameEngine içinde: final List<CombatBeat> pendingBeats = [];  (UI her karede boşaltır)
// _tickCombat içinde _pushCombatLog çağrılarının yanına eklenir; RNG tüketimi DEĞİŞMEZ.
```

**Kurallar:**
1. **Görsel rastgelelik ayrı:** animasyon varyasyonları (hangi kare gecikmesi, kıvılcım açısı…) **`VisualRng`** ile üretilir; motorun `SeededRng`'i **asla** görsel için tüketilmez — aksi halde animasyon göster/gösterme kararı oyun sonuçlarını değiştirir ve deterministik testler bozulur.
2. **Sunum gecikmesi (presentation delay):** sonuç motorda anında hesaplanır; görsel *hazırlık → darbe* ardından can çubuğu/sayı güncellenir. 1× hızda ≈ 170–250 ms gecikme zararsızdır ve **hazırlığı görünür kılar** (aksi halde oyuncu "geliyor" diyemeden hasar yer).
3. **Sıkıştırma (coalescing):** kuyrukta ≤ 4 vuruş; fazlası tek "çoklu vuruş" olarak toplanır (toplam hasar tek sayı). Çevrimdışı dönüşte **hiçbir savaş oynatılmaz**; özet gösterilir (§5.3).

**Hız → görsel mod tablosu** (oyuncu saldırı aralığı 2,1 sn **[P]**; düşman 2,2–2,8 sn):

| Sim hızı | Vuruş aralığı (oyuncu) | Görsel mod | Süre |
|---:|---:|---|---:|
| 1× | 2,10 sn | **Tam:** hazırlık 2 kare → darbe → toparlanma 2 kare; hasar sayısı; (nadiren) hit-stop | ≈ 430 ms (aralığın %20'si; geri kalan *nefes*) |
| 2× | 1,05 sn | Tam, kısaltılmış (hazırlık 1 kare) | ≈ 350 ms |
| 4× | 0,53 sn | **Kısa:** hazırlık yok; darbe + parlama + sayı | ≈ 250 ms |
| > 4× (test) | < 0,5 sn | **Yalnız parlama + toplu sayı**; ses ≤ 4/sn | — |

> **Varsayılan hız şu an 4×** (A-01) — T02 ile 1×'e dönünce "Tam" mod görülecek; bunu *önce* düzeltmeden animasyon ayarlamak boşa emektir.

**Vuruş geri bildirimi bileşenleri** (hepsi *azaltılabilir*, §10.9):

| Bileşen | Tarif | Ne zaman |
|---|---|---|
| Vuruş parlaması | Vuran değil **vurulan** sprite 2 kare `CREAM_HI` silüet | her isabet |
| Hit-stop | İki dövüşçü de **80–100 ms** donar (≈ 5–6 ekran karesi; öğreticiler 2 kareden başlamayı öneriyor — [Godot öğreticisi](https://dev.to/saltmire/godot-4-screen-shake-and-hit-stop-in-one-script-11eh)). Yalnız vurulanı dondurmak düşmanın "kekelemesi" gibi görünür ([2B dövüş "game feel" blogu](https://freegamesprites.com/es/news/game-feel-2d-combat-juice-tricks); sayılar blog düzeyi, doğrulanmadı) | yalnız `maxHit`'in ≥ %80'i veya öldürücü vuruş |
| Sarsıntı | **Tam sayı** ±2 px, 4 kare, hızlı sönümlü (kavramın kaynağı Vlambeer'in 2013 "The Art of Screenshake" konuşması — yalnız ikincil özetleri gördüm; uygulama örneği: [Godot öğreticisi](https://dev.to/saltmire/godot-4-screen-shake-and-hit-stop-in-one-script-11eh)) | yalnız ölüm/büyük vuruş; ≤ 3/sn |
| Geri tepme | Vurulan 4 px geri, 2 kare | isabet |
| Hasar sayısı | Piksel font, 8 px yukarı süzülür (12 Hz adımlarla), ≤ 6 ekranda; **renk jetonları:** düşmana hasar `SAFRAN`, bize gelen `NAR`, iyileşme `ZEYTİN`, ıskalama "ISKA" gri, sıyrılma "SIYRILDI" `IZNIK` | her vuruş |
| Hayalet can çubuğu | Kayıp kısım beyaz şerit olarak 6 karede erir | can azalınca |
| Yenilgi | P: `defeat` 5 kare + dither çözülme; İ: solma + gri tonlama (500 ms); ardından **ganimet yayı** envanter ikonuna | düşman düşünce |
| "Yorgun düştün" | Oyuncu `down` 4 kare → han sahnesine yumuşak geçiş (*şiddet yok*; B-07 ile uyumlu) | `playerDown` |

> **Juice uyarısı:** "juice", girdiye oranla **aşırı** geri bildirim sağlayan bir araçtır ve mekaniklerin okunurluğunu zorlaştırabilir ([akademik derleme, arXiv 2011.09201](https://arxiv.org/abs/2011.09201)). İdle oyunda kural: **her vuruşta en çok bir ses, bir parlama, bir sayı**; sarsıntı ve hit-stop *istisna* içindir.

#### 10.7.3 Barışçıl çözümün animasyonu: "savaşmadan aş" da güzel görünmeli

*BARIŞÇIL AŞ* oyunun farklılaştırıcısı (§2.6). Savaşın animasyonu varken barışın yalnızca bir toast olması bu fikri zayıflatır. Yedi düşman için `peace` (6 kare) tasarımı — düğme etiketleri **[P]**, animasyon fikirleri **[Ö]**:

| Düşman | Barışçıl eylem **[P]** | `peace` animasyon fikri | Dikkat |
|---|---|---|---|
| Bozkır Kurdu | "1 Sıcak Börek Ver (Yatıştır)" | börek yay çizerek atılır → kurt koklar → kuyruk/kulak gevşer → oturur | tatlı, küçük "kalp" yok; ölçülü |
| Yol Eşkıyası | "25 kr Geçiş Anlaşması" | kese uzatılır → eşkıya tartar, başını sallar → yol açılır | alay yok; saygılı pazarlık tonu |
| Gece Alkarısı | "1 Oltu Taşıyla Mühürle (Tılsım)" | oltu taşı halka halinde parlar → gölge ışığa karışarak **çözülür** (öldürülmez) | folklor figürü (D-03): korku değil *sakinleşme* |
| Kadim Taş Bekçi | "2 Demir Külçeyle Kaideyi Onar" | külçeler kaideye oturur, 2 çekiç vuruşu → rünler söner → Bekçi çöker/oturur | "tamir" = en sevimli barış |
| Hayalet Korsan | "Fener Işığıyla Yatıştır (80 kr)" | fener kalkar, 3 adımlı ışık halkası → korsan sis içinde silinir | gece sahnesi; tek sıcak ışık (§9.4.4) |
| Şahmaran Muhafızı | "1 Şifa İksiri Sun (Barışçıl Geç)" | iksir uzatılır → muhafız yudumlar → pullar zümrüt parlar → baş eğer | yılan stilizasyonu (§9.7.2) |
| Erciyes Ateş Ruhu | "2 Oltu Taşıyla Yatıştır" | alev küçülür: `ATEŞ → KIZIL → köz`; taşın turkuaz parıltısı | `#1AD1D1` yalnız DLC'de (§9.7.2) → burada ana paletten `CYAN_HI` |

**Kural:** barışçıl yolun görsel/işitsel ödülü **savaşınkinden az olmamalı** (oyuncuyu çıkarcı bir yoldan caydırmadan, *tercih* yaratmak için). Bu 7 animasyon ucuzdur; İ sınıfı düşmanlarda prosedürel (§10.8), yeni P düşmanlarda 6 kare.

### 10.8 İ sınıfı: prosedürel hareket ve portre canlandırma *(geçiş dönemi)*

> **Güncelleme:** §9.9.4 kararıyla (A′ "Tek Dünya") bu bölüm, 7 düşman ve 54 portre **P kare setlerine** geçene kadar (T55, T56) kullanılacak **geçiş/yedek** yoldur. Efekt tablosu P düşmanlarda da kullanılabilir (vuruş parlaması, sarsılma, giriş); **ölçek/döndürme/kesirli konum** ise P'de yasaktır (§9.3.4).

**Mevcut 7 düşman (256 px illüstrasyon) çizim gerektirmeden** şu araç setiyle canlanır. *Önkoşul:* T46 — ×1/×2/×3 **önceden küçültülmüş** sürümler + kaliteli filtre (NN kaldırılır); aksi halde hareket titreme yaratır (C-10).

| Efekt | Parametre | Süre | Not |
|---|---|---:|---|
| **Nefes** | `scaleY` 1,00 → 1,02 (alt kenardan sabit), sinüs; boşta 2,6 sn, savaşta 1,5× hız | sürekli | konum **cihaz pikseline** yuvarlanır (şimdiki kesirli `translate` kalkar) |
| **Vuruş parlaması** | `ColorFilter.mode(CREAM_HI, srcATop)` 2 × 80 ms | 160 ms | yalnız vurulan |
| **Sarsılma** | x ±3 dp, 4 salınım, sönümlü | 240 ms | reduce-motion'da kapalı |
| **Geri tepme** | x −6 dp ease-out 120 ms, geri dön 200 ms | 320 ms | |
| **Atılım** (saldırı telgrafı) | hazırlık: −4 dp 160 ms; atılım: +8 dp 100 ms | 260 ms | oyuncunun "geliyor" okuması |
| **Yenilgi** | solma + gri tonlama + ölçek 0,95; Bayer eşikli 6 adım çözülme **(P'de dither, İ'de yumuşak)** | 500 ms | ganimet yayı başlar |
| **Giriş** | aşağıdan 12 dp kayma + solma | 200 ms | düşman seçilince |
| **Barış** | ışık halkası + hafif küçülme (0,97) + renk soluklaşması | 600 ms | §10.7.3 |
| **Gölge** | 68×14 dp siyah blob yerine **temas gölgesi sprite'ı** (§9.4.3): düşman genişliğine uygun | — | C-06 |

**Portre canlandırma (27 karakter, İ):**

| Öğe | Bugün | Öneri |
|---|---|---|
| Göz kırpma | herkeste 2,6 sn sabit (`phaseOffset`) | **2–6 sn rastgele aralık** (karakter kimliğinden türetilmiş `VisualRng`), %15 çift kırpma; kapalı göz süresi 100–150 ms |
| Konuşma | yok | **`talk` karesi** (ağız açık; +27 görsel): diyalog yazılırken her 2–3 harfte bir değiş-tokuş (daktilo ritmi); metin bitince kapanır |
| Duygu | yok | 10 kilit NPC için `happy` / `worried` / `angry` (+30 görsel) — **isteğe bağlı**, hikâye sahneleri için |
| Nefes | yok | ölçek 1,00 → 1,012, 3 sn (kaliteli filtreyle); reduce-motion'da kapalı |
| Önbellek | `Image.asset` yolu değişimi | sahne/diyalog girişinde `precacheImage` ile tüm kareler hazır **[?]** |

> Konuşma karesi ses tarafıyla birleşir: her harf grubunda **kısa tonlu "tık"** (karakter başına farklı perde) §11.4.

### 10.9 Performans, pil ve erişilebilirlik

| Konu | Kural |
|---|---|
| **Saat** | Tek `SpriteClock` 12 Hz; kök `setState` animasyon için **kaldırılır** (A-06/T10) |
| **Canlı sprite bütçesi** | ekranda ≤ 12 animasyonlu sprite; ≤ 30 parçacık (§5.5); aktif sprite belleği ≤ 4 MB **[Ö]** |
| **Bellek** | sheet = tek `ui.Image`; yalnız **seçili varyant**; bölge değişince serbest bırak (LRU) |
| **Duraklatma** | uygulama arka planda / ekran kapalı → saat durur (§5.5 "ekran kapalıyken animasyon yok"); sekme/katman görünmüyorsa çizim yok; pil tasarrufu modunda ≤ 8 fps |
| **Hareketi azalt** | Sistem ayarı (`MediaQuery.disableAnimationsOf` — Android "Animasyonları kaldır"; iOS "Hareketi Azalt"ın eski Flutter sürümlerinde yansımadığı bildirilmiş, yeni `reduceMotion` bayrağı eklenmiş: [API](https://api.flutter.dev/flutter/widgets/MediaQuery/disableAnimationsOf.html), [reduceMotion](https://api.flutter.dev/flutter/widgets/MediaQueryData/reduceMotion.html); sürümünde doğrula **[?]**) **VEYA** oyun içi ayar → boşta tek kare; iş/yürüme ilk kare; savaşta yalnız parlama + sayı; sarsıntı/hit-stop/paralaks/ambiyans kapalı |
| **Flaş güvenliği** | ≤ 3 parlama/sn; büyük alanlı beyaz flaş yok (WCAG 2.3.1 "üç flaş" ilkesi **[?]**) |
| **Determinizm** | Görsel RNG ayrı; savaş simülasyon testi animasyon *olmadan* aynı sonucu verir |
| **Test** | Altın (golden) test: sabit saat değeriyle kare N görüntüsü; DPR 1 / 2 / 3'te piksel eşitliği |

### 10.10 Animasyon kalite kapıları (A-serisi; K-serisine ek)

§9.8.2'deki K1–K10 **her kareye** uygulanır; ayrıca:

| Kapı | Ölçüt | Yöntem |
|---|---|---|
| **A1 Ayak hattı** | `foot` satırı tüm karelerde aynı (zıplama/devrilme hariç) | otomatik |
| **A2 Hücre taşması** | opak piksel hücre kenarına değmez (kırpılmış kontur yok) | otomatik |
| **A3 Döngü kapanışı** | `loop` etiketlerinde son→ilk kare farkı, komşu kare farklarının ortalamasını ≈ aşmaz; ilk ≠ son | otomatik (uyarı) |
| **A4 Kare farkı / titreme** | ardışık kareler arasında değişen piksel oranı ≤ %35 (üstü → yeniden çizim tutarsızlığı) ve kare başına yetim piksel ≤ %1 | otomatik |
| **A5 Süre/olay** | `durMs` uzunluğu = kare sayısı; `impact` olay karesi tanımlı; soket her karede var | otomatik |
| **A6 Okunabilirlik** | kontak GIF: 1× ve 4×, **gri tonlama**; her poz siluet olarak okunur; hazırlık karesi saldırı öncesi seçilebilir | göz |

**Çıktı:** `build/contact/<id>.gif` + tüm etiketleri yan yana gösteren PNG. İnceleme olmadan birleştirme (merge) yok.

### 10.11 AI araçları ve animasyon: gerçekler

- **Durum [W; çoğu satıcı yazısı]:** Ludo.ai, PixelLab, Sprite AI gibi araçlar metin/referanstan **animasyonlu sprite sheet** üretebiliyor; bazıları sabit piksel ızgarasında üretmenin kareler arası tutarlılığa yardım ettiğini, PixelLab'ın kare sınırını 4–40 olarak verdiğini söylüyor ([Dreamina karşılaştırması](https://dreamina.capcut.com/ai-image/best-ai-pixel-art-generators), [LlamaGen listesi](https://llamagen.ai/articles/best-ai-pixel-art-generators-2026) — **satıcı/pazarlama**). Bağımsız bir tutarlılık karşılaştırması **bulamadım [?]**.
- **Ortak çalışma biçimi:** ızgara-bilinçli araçta üret → sheet + JSON → **Aseprite'te kare düzeyinde temizle**. Önerilen tutarlılık kontrolleri: hedef çözünürlükte test, palet incelemesi, ilk/son kare pozu, sabit nokta (ayak) konumu, **bütün animasyondaki renk sayısı** — bunlar A1–A5 ile örtüşür.
- **Bizim kuralımız [Ö]:**
  1. AI **anahtar pozlar ve taslak** için; *final kareler insan rötuşlu* (hem kalite hem telif için, §9.8.3).
  2. Araç çıktısı **doğrudan** repoya girmez; `anim_build.py` palet/QC'den geçer.
  3. Her varlık için `provenance.json` (araç, sürüm, istem, tarih, insan rötuşu: evet/hayır).
  4. Lisans: aracın **ticari kullanım** şartları yazılı kontrol edilir **[?]**; üretilen sprite'ın oyunla yayımlanabilirliği ayrı doğrulanır.
  5. Aynı karakteri farklı araçlardan karıştırma; **tek model/stil + referans sayfa**.

### 10.12 İş paketleri ve "ilk karakter döngüsü"

| ID | Başlık | Kabul ölçütü | Süre **[Ö]** | Bağımlılık |
|---|---|---|---|---|
| **T14** | **Sprite ve animasyon hattı** (C-02, C-05) | `frameAt` birim testleri; `SpriteClock` 12 Hz ve **kök `setState` animasyondan ayrıldı**; `PixelSprite` + DPR 1/2/3 golden; `anim_build.py` (Aseprite→manifest, A1–A5); **MVP set:** oyuncu 33 kare + 1 P düşman (kurt) + 1 yoldaş + 1 taşıt; ekran/pil duraklatma; reduce-motion | 6–8 gün (kod ≈ 3, sanat 3–5) | T12 |
| **T48** | **Katmanlı karakter + palet varyantı** | `equipment.json` `look` alanı; `bake_variants.py` (4 ten × 6 saç); soket sistemi; 16 görünür look'un şekil/palet eşlemesi; ekipman değişince sahnede görünür | 5–7 gün (+ sanat) | T14, T08 |
| **T49** | **Savaş olayları ve vuruş geri bildirimi** (C-12) | `CombatBeat` (anatolia_core, **deterministik test**); `VisualRng`; koreografi + hız modları; hasar sayıları, hayalet bar, parlama/hit-stop/sarsıntı; 7 `peace` animasyonu (İ prosedürel); reduce-motion; 4×/20×'te sıkıştırma testi | 4–6 gün | T46, T23 (kimlik düzeltmesi), T02 (1× varsayılan) |
| **T50** | **Sprite QA + performans** | A1–A6 CI'da; kontak GIF üretimi; bellek/pil bütçesi testleri; arka planda duraklatma testi; profil: 60 kare/sn | 2–3 gün | T14 |

**İlk karakter döngüsü — adım adım (animasyoncu/geliştirici için, ≈ 1 gün):**

1. `anatolia_sun.json`'dan `.gpl` üret, Aseprite'e yükle (T12 bitmeden *geçici* ANATOLIA-32 ile de çalışılabilir; sonra yeniden eşlenir).
2. 32×48 tuval; oyuncuyu **tek poz** olarak çiz: 1 px `OUTLINE`, 3 değerli ten, kuşak vurgusu; **siyah silüet testi**.
3. `idle`: 4 kare — yalnız göğüs 1 px, başlık püskülü 1 px; süreler 220/160/160/220.
4. `walk`: 6 kare — temas / geçiş / yüksek poz × 2 (4 anahtar + 2 ara); gövde 1 px sıçrar; ayak hattı sabit.
5. `work_swing`: 6 kare — **hazırlık (2) → darbe (1, uzun tut) → toparlanma (3)**; `impact` olayı darbe karesine.
6. `_sockets` katmanına el/kafa/ayak işaretleri.
7. Dışa aktar → `anim_build.py` → A1–A5 yeşil mi? Kontak GIF'i 1× ve 4× izle.
8. Flutter: `PixelSprite` ile Meydan sahnesine koy; DPR 1 ve 3'te gözle: kenar titremesi/bulanıklık yok mu?
9. `impact` karesine ses/kıvılcım bağla (§11.4).
10. İlerleme çubuğuna kilitle (§10.7.1); reduce-motion'u aç-kapat dene.
11. Sonucu `provenance.json` ile birlikte commit et; ölçtüğün **kare başı süreni** §10.4 tahminine geri yaz.

---

<a id="s11"></a>
## 11. Ses ve müzik tasarımı

> **Kısa karar:** (1) bugünkü 4 sentez sesi **derleme zamanında önceden üretilip** tüm platformlarda çalacak küçük dosyalara çevrilir (mobil sessizliği biter, A-13); (2) müzik **dikey katmanlı (stem)** ve **faz/bölge/eylem**e duyarlı olur; (3) Anadolu çalgıları ve makam **müzisyenle** doğrulanır; (4) ses hiçbir bilginin **tek** kanalı olmaz.

### 11.1 Bugün ne var? **[P]**

| Öğe | Durum |
|---|---|
| Dosyalar | `lib/audio/retro_sfx.dart` (koşullu dışa aktarım: `dart.library.js_interop` varsa **web**, yoksa **boş "stub"**), `retro_sfx_web.dart` (87 satır), `retro_sfx_stub.dart` (8 satır) |
| Ses sayısı | **4**: `click` (520 Hz kare, 45 ms), `coin` (988 → 1319 Hz), `craft` (440 → 659 Hz üçgen), `fanfare` (C5-E5-G5-C6 kare) |
| Çağrı yerleri | 61: `click` **45**, `coin` 9, `fanfare` 3, `craft` 2 |
| Platform | Yalnız **web** (Web Audio osilatörleri). **Android/masaüstü tamamen sessiz** (`stub`) — A-13 |
| Müzik / ambiyans / ses ayarı | **Yok.** Yalnız `enabled` bayrağı; kaydırıcı, kategori ayrımı yok |
| Sınırlama | Her ses yeni osilatör + kazanç düğümü; eşzamanlı ses ve saniyedeki ses sayısı **sınırsız** (4×/20× hızda `coin` yağmuru riski **[?]**) |
| Tarayıcı politikası | `AudioContext` ilk çağrıda oluşturuluyor, `resume()` çağrısı **yok**. Bir bağlam kullanıcı jesti dışında oluşturulursa `suspended` başlar ve jestten sonra başlatılmalıdır ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices), [Chrome](https://developer.chrome.com/blog/web-audio-autoplay)) → ilk dokunuştan *önce* tetiklenen ses kaybolur **[?; çalıştırılmadı]** |

**A-13 güncellemesi:** "ses yalnız web" bulgusuna ek: **müzik/ambiyans/ses ayarı yok; `resume()` yok; hız sınırı yok** (bkz. §2.1).

### 11.2 İdle oyunda ses felsefesi — yedi kural **[Ö]**

1. **Ses tek bilgi kanalı değildir.** Her sesin görsel eşdeğeri vardır (erişilebilirlik, §8.11); sessiz oynayan oyuncu hiçbir şey kaçırmaz.
2. **Kısık varsayılan, ilk dokunuşta başlangıç.** Tarayıcı otomatik oynatmayı engeller; müzik ilk dokunuştan sonra **2 sn'lik yumuşak girişle** başlar. Başlangıç: müzik ≈ %40, efekt ≈ %70 (kulakla ayarla).
3. **Arka planda / ekran kapalı = sessiz.** İdle "arka planda çalışır" demek *ses çalar* demek değildir (§5.5).
4. **Sıklık sınırı:** aynı ses ≤ N/sn; hızlı oyun hızlarında eylem sesleri **toplulaştırılır** (§10.7.2).
5. **Kulak yorgunluğu:** idle oyuncu saatlerce açık tutar → müzik **16 bar çalar, 8 bar sessizce dinlenir** (ambiyans sürer); aynı döngü art arda ≤ 3 kez.
6. **Ayarlar:** *Ana · Müzik · Efekt · Ortam* dört kaydırıcı + "konuşma tıkırtıları" aç/kapa + "sessiz mod" (tek dokunuş). Seçim kayda yazılır.
7. **Kimlik: "16-bit çağı, örnek tabanlı".** Oyun "8/16-bit" vaadi veriyor; tam gerçek kayıt da, saf kare dalga da değil: **Anadolu çalgılarının örnekleri**, düşük örnekleme hızı + sınırlı kanal sayısıyla (≈ 8) "SNES benzeri" bir dokuya indirilir. Piksel sanatla aynı **kısıt estetiği** **[Ö]**.

### 11.3 Müzik tasarımı

#### 11.3.1 Çalgı paleti ve "chip yorumu" **[Ö — müzisyenle doğrula]**

| Çalgı (Anadolu) | Bölge/kullanım | Chip/örnek yorumu |
|---|---|---|
| **Bağlama (saz)** | her yerde ana ostinato; hareketli perdeleri sayesinde mikrotonal ([Wikipedia](https://en.wikipedia.org/wiki/Ba%C4%9Flama)) | darbe %25 + hızlı sönüm (pluck); "şelpe/tril" = tekrarlı 16'lıklar |
| **Ney / kaval** | sakin an, çoban, gece | üçgen/sinüs + kısa gürültü atağı + yavaş vibrato |
| **Kemençe** | Karadeniz | yüksek darbe %12,5 / testere; hızlı kaymalar (glissando) |
| **Ud / kanun** | İstanbul, liman, han gecesi | uzun sönümlü pluck; kanun arpej |
| **Davul–zurna** | şenlik, bayram, savaş katmanı | davul = gürültü + düşük üçgen vuruş; zurna = keskin darbe %50 + nazal süzgeç |
| **Def / darbuka / bendir** | ritim katmanı | kısa gürültü patlamaları (dum/tek), def zili |
| **Drone (yer sesi)** | her zaman | sürekli düşük üçgen — "karar perdesi" |

#### 11.3.2 Makam ve mikroton: pratik bilgi

- Türk makam müziği kuramı oktavı **53 eşit "koma"ya** (Holdrian koma) böler; **tam ses = 9 koma** ([Wikipedia: Turkish makam](https://en.wikipedia.org/wiki/Turkish_makam)). Bir koma ≈ 1200/53 ≈ **22,64 cent** (hesap). Kaynaktaki koma sayıları kaynaklar arasında değişebilir; bir **müzik uzmanıyla** doğrula **[?]**.
- Modern bağlama yapımcıları perdeleri genellikle **24 eşit aralıklı** (çeyrek ses) düzene göre ayarlayabiliyor ([Wikipedia: Bağlama](https://en.wikipedia.org/wiki/Ba%C4%9Flama)) → pratik başlangıç: **24-TET** (±50 cent) ile makamın karakteristik "çeyrek sesli" notalarını yakalamak; sonra gerekirse 53 koma tablosu.
- **Uygulama yolu:** (a) **örnek tabanlı** — her perde doğru frekansta önceden render edilir (en kolay, DAW'da); (b) **Web Audio** `frequency` doğrudan Hz alır, `detune` **cent** cinsindendir → mikroton serbest; (c) tracker/MIDI 12-TET'te kalır — yalnız pitch-bend ile aşılır. **Öneri:** müzik **önceden render edilmiş stem'ler** (a); SFX/ambiyans sentezi (b) yalnız derleme aracında kalır.
- **Ruh hali eşleşmeleri kaynaklı değil:** Rast makamının "mutluluk ve huzur" getirdiği söylenir ([Wikipedia](https://en.wikipedia.org/wiki/Turkish_makam)); diğer makamlar için güvenilir bir ruh-hali kaynağı **bulamadım [?]**. Aşağıdaki eşleşme **hipotezdir**; bestecinin kulağı ve müzik pedagojisi belirler.

**Başlangıç hipotezi (makam ailesi ↔ bağlam) [Ö]:**

| Bağlam | Makam ailesi (deneme) | Doku |
|---|---|---|
| Han / gündüz / sakin iş | **Rast** ailesi | açık, sıcak, orta tempo (≈ 84–96 BPM) |
| Kervan yolu / bozkır | **Hüseyni–Uşşak** ailesi (halk müziği repertuvarına yakın) | bağlama ostinato + kaval |
| Gece / İstanbul / gizem | **Hicaz** ailesi | ud/kanun + yavaş drone |
| Hüzünlü hikâye anı | **Nihavend** (Batı minörüne yakın, dinleyiciye tanıdık) | seyrek, ney |
| Savaş / şenlik | ritim ağırlıklı, makam gerisinde | davul–zurna + def |

#### 11.3.3 Adaptif yapı: dikey katmanlama + bar sınırı

Dikey katmanlamada katmanlar **eşzamanlı** çalıp birbirinin üstüne biner; yatay yeniden sıralamada ise kısa bölümler farklı sıralarla birleştirilir ([Game Developer — dikey](https://www.gamedeveloper.com/game-platforms/pure-vertical-layering-for-game-music-composers-from-spyder-to-sackboy-gdc-2021-), [yatay/hibrit](https://www.gamedeveloper.com/game-platforms/hybrid-horizontal-vertical-structure-for-game-music-composers-from-spyder-to-sackboy-gdc-2021-)). İdle oyun için **dikey katmanlama** uygundur (tempo sabit, ruh hali kademeli):

| Katman | İçerik | Ne zaman çalar |
|---|---|---|
| L0 drone/pad | yer sesi | her zaman |
| L1 ritim | def/darbuka (hafif) | bir **eylem aktifken** |
| L2 saz ostinato | bağlama/ud döngüsü | gündüz + eylem |
| L3 melodi | ney/kaval/kemençe — 8 bar | sakin an (eylem başlangıcı, dönüş) — her 60–90 sn'de bir |
| L4 gece yedeği | L2 yerine ud-pad; L3 bir oktav aşağı | **gece** fazı (§9.6) |
| L5 savaş | davul + zurna/kemençe trili | **savaş** ekranı |

**Geçiş kuralı:** katman ekleme/çıkarma **bar sınırında** (nicemlenmiş) ve **1–2 bar'lık hızlı yükselme-sönüm** ile yapılır **[Ö]**; faz değişimi görsel geçişle (10 sn, §9.6.4) senkron, müzik çapraz geçişi ≈ 8 sn. Katmanların **örnek-doğru senkron** çalması gerekir (§11.5).

**Boyut bütçesi (hesap, [Ö]):** 90 BPM'de bir ölçü ≈ 2,67 sn → **16 ölçü ≈ 42,7 sn**; Opus/OGG ≈ 48 kb/sn ≈ 6 KB/sn varsayımıyla katman başına **≈ 256 KB**; bölge başına 4 katman **≈ 1 MB**; 7 bölge ≈ 7 MB; menü/han, savaş, 4 şenlik, 10 hikâye vurgusu (≈ 5 sn) ≈ +5 MB → **taban oyun ≈ 12 MB**, DLC başına ≈ +2–3 MB. **Web'de bölge müziği tembel yüklenir** (ilk açılışta yalnız ana + Bölge 1). Kısa döngü tekrar yorgunluğu doğurur → L3 melodinin farklı ofsetlerle girmesi + 8 bar dinlenme (kural 5).

### 11.4 SFX kataloğu ve miks kuralları

| Grup | Ses kimlikleri (öneri) | Not |
|---|---|---|
| **Arayüz** | `ui_tap` (**mevcut click**, 3 varyant) · `ui_tab` · `ui_open`/`ui_close` · `ui_deny` · `ui_confirm` · `ui_toast` (2 öncelik) | `ui_tap` ≤ 10/sn; kilitli/yetersiz → `ui_deny` + görsel sallanma |
| **Ekonomi** | `coin_1` (**mevcut coin**) · `coin_many` (toplu satış tek ses) · `buy` · `mühür_vur` | toplu satışta tek büyük ses; `coin` ≤ 4/sn |
| **Eylem döngüsü** (animasyon `impact` karesiyle **aynı karede**, §10.6.2) | `act_mine` · `act_chop` · `act_hammer` (örs çınlaması) · `act_stir` · `act_pick` · `act_cast` (su sıçraması) · `act_weave` · `act_saw` · `act_draw` · `act_carve` · `craft_done` (**mevcut craft**) | hızlı hızlarda her darbe çalınmaz: ≤ 2/sn |
| **Savaş** | `hit_player` · `hit_enemy` · `miss` · `dodge` · `enemy_down` · `player_down` · `heal` · `peace_*` (7 düşman için kısa özgün vurgu) | vuruş başına en çok **1 ses** (§10.7.2) |
| **İlerleme/ödül** | `levelup` (**mevcut fanfare**) · `tier_up` · `rare_drop` · `pet_found` · `hizir_bundle` · `quest_done` · `story_stinger` | ödül sesleri **birbirini bastırır** (öncelik) |
| **Diyalog** | `blip_a…f` — 6 **perde ailesi** (27 karakter bunlara dağıtılır); portre `talk` karesiyle eşzamanlı (§10.8) | kapatılabilir |
| **Ortam (döngü)** | `amb_wind` · `amb_birds_day` · `amb_crickets_night` · `amb_market` · `amb_rain` · `amb_fire` · `amb_water` · `amb_cave_drip` · `amb_snow_wind` · `amb_sea` | faz/mevsim/hava (§9.6) ile açılıp kapanır; her biri 10–20 sn |
| **Sistem** | `offline_return` (tek çan) · `festival_start` · `season_change` | çevrimdışı dönüşte **tek** ses (§5.3) |

**Miks kuralları [Ö]:** eşzamanlı ses ≤ 12; öncelik sırası *arayüz < eylem < savaş < ödül < hikâye*; her sesin 2–3 **varyantı** (dönüşümlü) + ±%3 perde + ±1,5 dB (makineli tüfek etkisini önler); hikâye metni/diyalog açıkken müzik **−6 dB** (ducking); SFX tepe ≈ −6 dBFS, müzik **telefon hoparlöründe ve kulaklıkta** test edilir (kesin LUFS hedefi yok — kulakla ayarla).

**Boyut:** ≈ 50 SFX × 3–15 KB ≈ **0,3–0,5 MB**; 10 ortam döngüsü × 100–200 KB ≈ 1–2 MB **[Ö]**.

> **A-13'ün en ucuz çözümü:** mevcut 4 sesi üreten *aynı* sentez kodunu **derleme zamanında bir Python/Dart aracıyla** WAV/OGG'ye render et, `assets/audio/sfx/` altına koy, **tüm platformlarda aynı dosyaları** çal. Mobilde sessizlik biter, web ile mobil aynı sesi verir, runtime sentez kodu atılır.

### 11.5 Teknik mimari

```text
UI olayları ─┐                                 ┌─ SFX havuzu (varyant/perde/öncelik/hız sınırı)
Motor olayları ─▶ AudioDirector ──▶ AudioService ─┤
Faz/mevsim/hava (AmbientDirector, §9.6) ─┘       └─ Müzik: stem karıştırıcı (L0…L5, bar-nicemli)
                                                    ─▶ Ortam döngüleri
```

| Parça | Görev |
|---|---|
| `AudioService` (arayüz) | `playSfx(id,{pitch,vol})`, `setMusicState(MusicState)`, `duck()`, `pauseAll()/resumeAll()`, `setVolume(bus,v)`; testte sahte uygulama |
| `AudioDirector` | motor/UI durumunu **müzik durumuna** çevirir (faz × bölge × eylem × savaş); *yalnız gösterim*, motoru etkilemez; kendi `VisualRng`'i (§10.7.2) |
| Yaşam döngüsü | `WidgetsBindingObserver`: arka plan → duraklat; web `visibilitychange`; ilk jestte `resume()` |
| Ayarlar | 4 bus + sessiz mod → kayıt (`settings`) |

**Kütüphane seçimi (v1 prototipi [?]):**

| Paket | Durum | Not |
|---|---|---|
| `audioplayers` | basit çoklu çalma; gecikme garantisi yok | SFX için yeterli olabilir; **stem senkronu** için zayıf |
| `just_audio` | tek akış/oynatma listesi odaklı | katman senkronu uygun değil |
| **`flutter_soloud`** | oyun/uygulama odaklı, düşük gecikme, **örnek-doğru zamanlama**; pub.dev sayfasında **web destekleniyor** (Chrome 91+, Safari 16.4+, Firefox 89+) ama GitHub README'sinde web "WIP" — durum belirsiz ([pub.dev](https://pub.dev/packages/flutter_soloud), [Flutter codelab](https://codelabs.developers.google.com/codelabs/flutter-codelab-soloud)) | **önerilen aday**; web + Android'de **gün 1 prototipi** (4 stem senkron mu, gecikme, bellek) |

> Resmî bağımsız bir gecikme karşılaştırması **bulamadım [?]**; kararı **kendi cihazlarında** (düşük seviye Android + masaüstü Chrome + Safari) ölçerek ver.

**DLC:** pakete `audio/` klasörü girer (stem'ler + SFX + ortam); `assets.delivery` alanı (§7.8.3) ses için de geçerli; bölge çalgısı = o bölgenin imza dokusu (kemençe/tulum Karadeniz, def/darbuka Güneydoğu, ud/kanun İstanbul…) **[Ö — müzisyenle doğrula]**.

### 11.6 Üretim, lisans, kültürel doğruluk

- **Kim besteler?** Ana döngüler (oyunun **kimliği**) mümkünse **insan besteci/icracı**; yapay zekâ müzik araçları yalnız *geçici parça (temp track)* veya **ses efekti taslağı** için. Gerekçe: telif/hak durumu belirsiz (ABD Telif Bürosu: yalnız istem yetmez — §9.8.3), mağaza beyanı gerekir (Steam, §9.8.3), ve Anadolu müziğinde **üslup doğruluğu** önemli.
- **Örnek kütüphaneleri:** ticari kullanım ve yeniden dağıtım lisansı **yazılı** doğrulanır **[?]**; kayıt alınırsa icracı sözleşmesi + hak devri.
- **Kültürel hassasiyet (D-03):** dinî müzik (ilahi, Mevlevi sema ritüeli) **oyun müziği olarak kullanılmaz**; halk müziği/ağıt/türkü motifleri için **kaynak ve hak** (telif/yöresel) kontrolü; "egzotik" klişe (sürekli hicaz/çeyrek ses) yerine **bölgeye özgü** çalgı.
- **Sürüm kaydı:** her ses/müzik dosyası için `provenance.json` (besteci/araç, tarih, lisans) — görsel hatla aynı (§9.8.2 K10).

### 11.7 İş paketleri (ses)

| ID | Başlık | Kabul ölçütü | Süre **[Ö]** | Bağımlılık |
|---|---|---|---|---|
| **T18** | **Platformlar arası ses + AudioService** (A-13) | 4 mevcut ses **önceden render** (WAV/OGG), tüm platformlarda çalıyor; `resume()` jest kuralı; 4 bus + ayarlar kayıtlı; ses sınırlayıcı (hız/eşzamanlı); arka planda duraklama; testte sahte servis | 2–3 gün | T01 |
| **T51** | **Müzik + ortam sistemi v1** | `flutter_soloud` (veya seçilen paket) ile **4 stem** senkron; `AudioDirector` (faz × bölge × eylem × savaş); bar-nicemli geçiş; **Bölge-1** müziği + ortam döngüleri; bellek/gecikme ölçümü raporu | 5–7 gün (+ besteleme) | T18, T43 |
| **T52** | **Ses üretim hattı + katalog** | `sfx_render` aracı; ≈ 50 SFX + 10 ortam; varyant/perde kuralları; `provenance.json`; lisans kontrol listesi; diyalog "tık" 6 perde ailesi | 4–6 gün (+ müzisyen) | T18 |

---

<a id="s12"></a>
## 12. Teknik yol haritası: mimari, zaman/kayıt, içerik hattı, test, boyut, yayın

> **Kapsam:** bu bölüm *mevcut kodun* (bkz. §1.9, §2.1) güvenilir bir ürüne dönüşmesi için gereken teknik işleri sıraya koyar. Kod bu oturumda **çalıştırılmadı**; "[P]" = dosya okundu, "[?]" = çalıştırınca doğrulanmalı. Ayrıntılı iş listesi ve kabul ölçütleri §14'te.

### 12.1 Yedi mimari ilke **[Ö]**

1. **Saf motor kutsaldır.** `anatolia_core` Flutter'a bağımlı olmaz; her oyun kuralı orada, **deterministik** (`SeededRng`) ve testli. UI yalnızca *gösterir*.
2. **Veri odaklı.** İçerik JSON'da; Dart'ta içerik sabiti yok (A-07 kapanır).
3. **Görsel ≠ mantık.** Animasyon/ses/parçacık motorun RNG'sini tüketmez, motoru beklemez (§10.7.2).
4. **Servisler arayüzle:** `StorageService`, `AudioService`, `EntitlementService`, `AdService`, `AnalyticsService`, `ClockService` — testte sahte, release'te gerçek (§6.3, §7.8.8).
5. **Zaman gerçek-saatten gelir**, zamanlayıcı çağrı sayısından değil (A-17).
6. **Çökme yok:** bozuk paket/kayıt/dosya → güvenli geri düşüş + oyuncuya anlaşılır mesaj (§7.8.4).
7. **Bütçe önce:** boyut, bellek, kare süresi sayısal sınırlarla ölçülür (§12.6).

### 12.2 Hedef mimari

```text
┌──────────────────────── apps/idle_anatolia_app (Flutter) ────────────────────────┐
│ Kabuk (sekmeler + katman yığını, §8.5)   Sahne: PixelSprite · SpriteClock ·       │
│ Ekranlar ◀── GameController (ChangeNotifier)   AmbientDirector · AudioDirector    │
│ lib/services/: Storage · Audio · Entitlement · Ads · Analytics · Clock            │
└───────────▲───────────────────────────────────────────────▲───────────────────────┘
            │ olaylar: CombatBeat · RareDrop · CraftCompleted…│ içerik (JSON)
┌───────────┴─────────────┐                       ┌───────────┴───────────────────────┐
│ packages/anatolia_core  │◀──── ContentRegistry ──│ content/core + dlc_<id>/ + etkinlik │
│ SAF DART: tick(dt),     │   (şema + lint +       │ (manifest v2, §7.8.3)               │
│ SeededRng, XpTable      │    birleştirici, T09)  └────────────────────────────────────┘
└─────────────────────────┘
```

- **Durum yönetimi [Ö]:** büyük bir çerçeve eklemeden, **tek `GameController` (ChangeNotifier) + `ValueListenableBuilder`/`ListenableBuilder`** ile *dar yeniden kurulum* (A-06, T10). Gerekçe: motor zaten saf Dart ve tek çıkış noktası var; sorun *kapsam* (kök `setState`), çerçeve eksikliği değil. Riverpod/Bloc gibi seçenekler ekip alışkanlığına göre sonradan eklenebilir.
- **Döngü:** `GameController` tek `Ticker`/`Timer` sahibi; her çağrıda **gerçek geçen süre** hesaplar (aşağıda).

### 12.3 Zaman, arka plan ve kayıt (A-03, A-05, **A-17**)

#### 12.3.1 Yeni bulgu A-17 (Yüksek): arka plana alınan oyun ilerlemiyor ve telafi edilmiyor **[P: kod okundu; çalıştırılmadı]**

- Oyun döngüsü `Timer.periodic(100 ms)` içinde **sabit** `tick(0.1 × simHızı)` çağırır (`main.dart:236-240`); gerçek saat farkı hesaba katılmaz.
- `catchUpOffline` yalnızca **uygulama açılışında** kayıttan okunan süreyle çağrılır (`main.dart:225-232`); **`WidgetsBindingObserver`, `didChangeAppLifecycleState` veya `visibilitychange` kodu yok** (`lib/` içinde arandı, sonuç boş).
- **Web:** Chrome, gizli sekmede zamanlayıcıları **5 dakika sonra dakikada bir uyanışa** sınırlar ([Chromium Blog](https://blog.chromium.org/2020/11/tab-throttling-and-more-performance.html)); "quick intensive throttling" ile bu bekleme masaüstünde 10 sn'ye indirildi (Chrome 104'ten itibaren, [niyet-yayını tartışması](https://groups.google.com/a/chromium.org/g/blink-dev/c/5SZB2CFFGqE/m/-mtBskjyAgAJ)). Sabit-adımlı döngüyle gizli sekmede oyun **gerçek zamanın çok altında** ilerler → türün temel vaadi ("arka planda çalışır") **web'de tutmaz**.
- **Android:** uygulama arka plana alınınca süreç dondurulabilir; geri dönüşte `Timer` kaldığı yerden sürer, **kayıttan açılış olmadığı için** çevrimdışı dönüş ekranı/telafi çalışmaz **[?; cihaza/sürüme göre değişir — test et]**.
- Sonuç: oyuncu uygulamayı *kapatmadan* arka plana atarsa ilerleme kaybı; "Hızır Bohçası/dönüş anı" (§5.3) yalnız soğuk açılışta görünür.

**Çözüm (T03 kapsamı genişletilir):**
1. `dt = Stopwatch farkı` (monotonik) × sim hızı; tek kare üst sınırı (ör. 0,5 sn); sınırı aşan süre **offline modeline** gider (aynı formül, aynı ×0,6 çarpan).
2. Yaşam döngüsü: `WidgetsBindingObserver` + web `visibilitychange` → `paused/hidden`'da **kayıt + `pausedAt`**; `resumed/visible`'da geçen süre ≥ 30 sn ise **telafi + dönüş ekranı** (kayıttan açılışla aynı yol).
3. **Takvim ayrı sayaç** (`calendarSeconds`, gerçek zaman; hız çarpanından bağımsız) — A-05'in çözümü.
4. Test: sahte `ClockService` ile "6 saat arka plan" senaryosu (birim testi) + gerçek cihazda elle doğrulama.

#### 12.3.2 Kayıt (A-03 → T04)

| Konu | Bugün **[P]** | Hedef **[Ö]** |
|---|---|---|
| Konum | Android/masaüstü: `Directory.systemTemp` (OS silebilir); web: `localStorage` (≈ 5 MB kota) | `path_provider` `ApplicationSupportDirectory`; web: `localStorage` + **dışa/içe aktarma** (metin/dosya); büyürse IndexedDB **[?]** |
| Biçim | tek JSON, `saveVersion: 1` | **zarf:** `{saveVersion, contentVersion, appVersion, savedAtEpochMs, rngState, payload, sha256}` |
| Yazma | doğrudan | **atomik:** geçici dosyaya yaz → yeniden adlandır; her yazımda `.bak` döngüsü |
| Bütünlük | yok | SHA-256 (+ bozuksa `.bak`'a düş) |
| Göç | yok | `saveVersion` merdiveni + göç testleri (§7.8.6 sekiz kural) |
| Zaman | `DateTime.now()` (saat ileri/geri alınabilir) | negatif farkı yok say; telafiyi **12 sa / Mühür 24 sa** ile sınırla (zaten var); tek oyunculu oyunda hile **tolerans konusu**, **★ ve Mühür sunucu/mağaza doğrulamalı** (§6.8) |
| Bulut | yok | **Faz 3** (Play Games / Apple / Steam Cloud / kendi arka uç **[?]**) — çapraz cihaz geri yükleme tutundurma için değerli |

### 12.4 İçerik hattı ve JSON senkronu (T08, T09, T30)

1. **Tek kaynak:** `idle_anatolia/content/core/` ; uygulamadaki kopya (`apps/…/assets/content/core/`) **üretilir**, elle düzenlenmez (§1.10 kural 4). Araç: `tools/sync_content.py` + CI'da `diff -r` kontrolü.
2. **Dart sabitlerinden JSON'a taşıma sırası (T08):**
   1. hikâye (`story_quest_models.dart` → `quests/ scenes/` — T30);
   2. **düşman ganimet tabloları (`enemyDualLoot` → `enemies.json`):** ganimet düşmanla *aynı kayıtta* durunca **B-14 türü kimlik uyuşmazlığı yapısal olarak imkânsız** olur;
   3. ekipman/iksir/yemek/yoldaş kataloğu (→ `equipment.json` + `look` alanı, §10.5);
   4. gölgeli tüccar/gezgin tabloları.
3. **Birleştirici + doğrulayıcı (T09):** `ContentRegistry` çekirdek + DLC + etkinlik paketlerini ad alanlı birleştirir (§7.8.4); şema doğrulama + **referans bütünlüğü lint'i:** her `dropItemId/spriteId/sceneId/portraitId` var mı; **her düşmanın ≥ 1 imza/nadir girişi var mı**; her NPC'nin portresi var mı; `manifest.dataFiles` gerçek dosyalarla eşleşiyor mu (A-08).
4. **Sürüm ayrımı:** `contentVersion` (JSON paket sürümü) ≠ `saveVersion` (kayıt şeması) ≠ `appVersion`; kayıt üçünü de taşır.

### 12.5 Test piramidi ve CI (T01)

| Katman | Bugün **[P]** | Hedef |
|---|---|---|
| Motor birim | **16** test (`game_engine_test.dart`) | XP tablosu, pity (tek formül), offline telafi, kayıt göçü, **CombatBeat deterministik** |
| Denge simülasyonu | `balance_sim` yalnız madencilik (A-12) | v2: ilerleme + ekonomi + drop Monte Carlo; **CI eşiği** (ör. Lv 99 süresi hedef bandın ±%10'u) |
| İçerik lint | yok | şema + referans + hikâye L1–L6 (§7.5) + düşman/ganimet testi (B-14) |
| Widget/golden | **1** widget testi | 5 sekme × 3 yerleşim (§8.12), sahne fazları (§9.6), sprite kareleri (§10.9) |
| Entegrasyon | yok | arka plan 6 sa telafi, kayıt-yükle, DLC yükle/kaldır |
| Sanat lint | `audit_assets.py` (kısmi) | `palette_lint` (§9.8.2) CI'da |
| Performans | yok | profil modunda 60 kare/sn; ilk kare süresi; bellek tavanı |

```yaml
# .github/workflows/ci.yml — TASLAK [Ö]; Flutter/Dart sürümünü T01'de tespit edip SABİTLE
name: ci
on: [push, pull_request]
jobs:
  core:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: dart-lang/setup-dart@v1
      - run: cd idle_anatolia/packages/anatolia_core && dart pub get && dart analyze && dart test
  content:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: diff -r idle_anatolia/content/core idle_anatolia/apps/idle_anatolia_app/assets/content/core
      - run: python3 -I idle_anatolia/tools/content_lint.py        # T08/T28/T09 ile yazılır
  app:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: subosito/flutter-action@v2
        with: { channel: stable }                                  # sürümü sabitle
      - run: cd idle_anatolia/apps/idle_anatolia_app && flutter pub get && flutter analyze && flutter test
  art:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: python3 -m pip install pillow
      - run: python3 -I idle_anatolia/tools/asset_pipeline/palette_lint.py   # T12/T47
```

**T01 (ilk iş, 1–2 gün):** (1) Flutter/Dart sürümünü sabitle; (2) `dart test` + `flutter test` + `flutter analyze` çalıştır ve **sonucu bu rapora geri yaz** (uygulamanın *davranışıyla* ilgili "[?]" maddeleri için §15.3 listesi; piyasa/lisans/sürüm "[?]"leri §15.3'ün ikinci tablosunda); (3) `flutter_lints` ekle (bugün **hiçbir** pubspec'te yok; `analysis_options.yaml` yalnız `avoid_print: false` içeriyor); (4) `.gitignore`; (5) CI iskeleti; (6) JSON senkron kontrolü.

### 12.6 Boyut ve performans bütçeleri (T15) — **kendi ölçümüm**

`pubspec.yaml` `assets/images/` **klasörünün tamamını** pakete koyuyor (242 PNG, 21,2 MB). Bu dosyaları Pillow ile bellekte yeniden kodlayarak ölçtüm (`size_budget.py`, §15.4):

| Grup | Dosya | Mevcut PNG | PNG optimize | WebP kayıpsız | **WebP kayıplı q90** |
|---|---:|---:|---:|---:|---:|
| Tümü | 242 | 21,18 MB | 22,40 MB | 14,73 MB | **3,73 MB** |
| **İ sınıfı** (> 1000 renk) | 95 | 20,91 MB | 22,14 MB | 14,63 MB | **3,21 MB** |
| **P sınıfı** (≤ 1000 renk) | 147 | 0,28 MB | 0,26 MB | 0,10 MB | 0,51 MB |

**Okuma:** (1) PNG "optimize" **büyütüyor** — mevcut dosyalar zaten iyi sıkıştırılmış; PNG ile uğraşma. (2) **İ sınıfı** için kayıplı WebP **≈ %85 küçültme** (20,9 → 3,2 MB). Örnek PSNR (8 dosya): q90'da **34,4–39,5 dB**, q85'te 32,8–37,8 dB (en düşük: düşman çizimleri, en yüksek: portre/sahne). PSNR *algısal* bir ölçüt değildir → **gözle A/B** zorunlu; alfa kenarlı düşman ve çerçeveli portrede kenar kontrolü. (3) **P sınıfı** kayıplı WebP'yle **büyür ve paleti bozar** → P sınıfı **kayıpsız** kalır (PNG veya WebP-lossless: −%65). (4) Flutter `Image`'in WebP'yi desteklediği resmî belgeden **doğrulanmalı [?]** (web'de tarayıcı çözer).

**Bütçe önerisi [Ö]:**

| Metrik | Hedef | Not |
|---|---|---|
| Varlık (taban oyun, sıkıştırılmış) | **≤ 25 MB** (müzik ≈ 12 MB dahil; görsel ≈ 8–10 MB) | ölçeklenebilirlik: DLC başına ≤ 15 MB |
| Web ilk yük | Motor + kod boyutunu `flutter build web --release` ile **ölç**; varlık payı **≤ 5 MB** (Meydan + ilk bölge) | geri kalan tembel yükleme (bölge/faz/ses) |
| Çözülmüş görsel bellek | ≤ 150 MB (düşük seviye Android) **[?]** | 54 portre (40 × 256² + 14 × 160²) RGBA ≈ 12 MB; 768×432 sahne ≈ 1,3 MB; 1200×896 harita ≈ 4,3 MB; `cacheWidth` ile görüntü boyutunda çöz |
| Kare süresi | 60 kare/sn profil modu; sahne başına ≤ 12 canlı sprite | §10.9 |
| İlk açılış | ≤ 3 sn (orta Android) **[Ö]** | ölç ve gerçek veriyle güncelle |

**Kural:** `assets/images/` yerine **kategori/bölge alt dizinleri** (`ui/ icons/ portraits/ scenes/<region>/…`) ve `pubspec`'te ayrı satırlar; DLC görselleri paketle birlikte (§7.8.7).

### 12.7 Yayın hijyeni (A-16 → T53) ve platform sırası

**A-16 (Orta) — yer tutucu kimlikler ve imza:** Android `applicationId = "com.example.idle_anatolia_app"` (`build.gradle.kts:18-19`, TODO), **release derlemesi debug anahtarıyla imzalanıyor** (`:34-36`, TODO); web başlığı `idle_anatolia_app`, açıklama "A new Flutter project.", tema rengi `#0175C2` (Flutter varsayılanı) (`web/index.html:21,44`, `web/manifest.json:7-8`); `.gitignore`/CI yok; `flutter_lints` yok. **Paket kimliği mağazada yayımlandıktan sonra değiştirilemez** — ilk herkese açık yüklemeden **önce** kalıcı olarak seçilmeli.

| Kontrol | Not |
|---|---|
| Kalıcı paket kimliği + imzalama | upload key + Play App Signing **[?]**; anahtar yedeği |
| Ad, ikon, açılış, tema rengi | piksel kimlikli ikon (§9); web `lang="tr"`, başlık/açıklama |
| Sürüm numarası | SemVer + `pubspec version: a.b.c+N`; `saveVersion`/`contentVersion` ile ilişkisi §12.4 |
| Gizlilik/veri güvenliği | politika URL'si; Play "veri güvenliği" formu; reklam/analitik eklenince KVKK/GDPR rızası (D-06, §6.8) |
| Yaş derecelendirme | IARC; "bahis akçesi" (D-04) ve korku/folklor ögeleri **[?]** |
| Yazı tipi lisansı | `PixelifySans.ttf` — lisans metnini doğrula (SIL OFL beklenir **[?]**); `showLicensePage` ile üçüncü taraf lisansları |
| Çökme/hata raporu | Crashlytics/Sentry benzeri **[?]**; kayıt bozulmasını izle |
| Mağaza varlıkları | ekran görüntüleri P sınıfı sahnelerden (§9.7); AI beyanı (§9.8.3) |
| Temizlik | `tools/asset_pipeline/Yeni Metin Belgesi.txt` gibi artıkları sil; D-01 verisini depodan çıkar (T20) |

**Platform sırası (§3.5 yol C ile uyumlu):** **Web demo + Android soft-launch** → veriye göre karar (Steam premium / mobil F2P). Steam/Windows için Steamworks entegrasyonu **ayrı iş [?]**; iOS klasörü bugün **yok** (`android/`, `web/` var) — iOS kararı gelirse yeni platform kurulumu + mağaza kuralları ayrıca planlanır.

### 12.8 Teknik fazlar ve bağımlılıklar

| Faz | Süre **[Ö; §14.2'deki T-sürelerinden]** | İşler | Çıktı |
|---|---|---|---|
| **0 — Zemin** | **≈ 1 hafta** (kod hattı, 4–7 iş günü) | **T01**, **T02** (hız/test kısayolları), **T28** (hikâye tıkanıklığı), **T05** *(yalnız B-01 anomali + `--lint` iskeleti)*, **T34** (yıkıcı eylem), **T53** *(yalnız kalıcı kimlik + imza)*; **T20**'nin ilk adımı | doğrulanmış derleme; dürüst 1× ekonomi |
| **1 — Güvenilir çekirdek** | **≈ 3–5 hafta** (kod hattı); sanat hattı paralel | **T03** (+A-17), **T04**, **T23** (pity + B-14), **T10 → T35** (kabuk + gezinme), **T21** (belge senkronu); paralel sanat: **T12** (palet), **T16**, **T54** | kaybolmayan kayıt, arka plan telafisi, tek palet |
| **2 — Dikey dilim** | **≈ 4–7 ay** tek kişiyle; **≈ 2–4 ay** kod + sanat + içerik hattı paralel (94–144 kişi-günü) | **T08/T09/T30** (veri+paket+görev motoru), **T06/T07** (içerik), **T17** (Hüner), **T14/T43/T44/T46/T48/T49**, **T45** (Bölge-1), **T40/T41/T42** (UI), **T18/T51** (ses), **T55 pilotu**, **T57 Marmara pilotu** | oynanabilir Bölge-1 ilk 5 saat |
| **3 — Para ve yayın** | **≈ 2–4 hafta** (11–18 kişi-günü + mağaza süreçleri) | **T11** (hak katmanı + reklam + analitik), **T15**, **T19** (EN altyapı), **T20** (hukuk), soft-launch ölçümü (§6.7) | kapalı beta → soft-launch |
| **4 — Genişleme** | süregelen | **T33** (DLC #1), etkinlik hattı (§7.9), bulut kaydı, Steam kararı | içerik üretim hızı = gelir |

> Bağımlılık özeti: **T12 → {T13, T14, T15, T16, T41, T43–T47, T54, T57}**; **T08 → {T06, T07, T09, T17, T30, T48}**; **T02 → {T03, T05, T49}**; **T10 → T35 → {T39, T40}**; **T03/T04 → T11**. Tam tablo (**üretilmiş**, döngü denetimli) §14.2'de; ilk günlerin planı §14.3'te.

### 12.9 İş paketleri (teknik)

| ID | Başlık | Kabul ölçütü | Süre **[Ö]** | Bağımlılık |
|---|---|---|---|---|
| **T01** | **Derle–çalıştır–doğrula + CI iskeleti** | SDK sürümü sabit; `dart test` 16/16, `flutter test` 1/1, `flutter analyze` sonucu rapora yazıldı; `flutter_lints`; `.gitignore`; CI (core/content/app/art); JSON senkron kontrolü; **§15.3'teki 14 "[?]" doğrulaması** işaretlendi | 1–2 gün | — **(ilk iş)** |
| **T15** | **Varlık bütçesi ve yükleme** (C-13) | `assets/images/` alt dizinlere bölündü; İ sınıfı kayıplı WebP (gözle A/B onaylı), P sınıfı kayıpsız; tembel yükleme (bölge/faz); web ilk yük ve bellek ölçümü rapora yazıldı; CI'da boyut eşiği | 2–3 gün | T12, T46 |
| **T53** | **Yayın hijyeni** (A-16) | kalıcı `applicationId`; upload key + imzalama; ad/ikon/başlık/manifest; sürüm şeması; gizlilik politikası taslağı; Play veri güvenliği + IARC taslağı; font lisansı notu; çökme raporlama kararı | 2–3 gün | T01 |

---

<a id="s13"></a>
## 13. Riskler, açık kararlar ve kırmızı çizgiler

> **Bu bölüm "sahibin masası"dır.** §13.1 projeyi en çok tehdit eden 14 riski (belirti ve önlemle), §13.2 **sahibin vermesi gereken 19 kararı** (her biri için önerim ve gerekçem), §13.3 değişmez kırmızı çizgileri ve "dur" eşiklerini toplar. Geliştirici arkadaş, aşağıdaki kararlar verilmeden de **başlayabileceği işleri** §14.3'te bulur (T01, T02, T03, T04, T05, T12, T28 … karardan bağımsızdır).

### 13.1 Risk kaydı (R-01 … R-14)

*Olasılık/Etki: **Y** yüksek · **O** orta · **D** düşük. Hepsi benim değerlendirmem **[Ö]**; "belirti" sütunu, riskin gerçekleştiğini erken gösterecek şeyi söyler.*

| ID | Risk | Olas. | Etki | Erken belirti | Önlem (iş / bölüm) |
|---|---|:-:|:-:|---|---|
| **R-01** | **Kapsam, kapasiteyi aşar.** Kâğıt koddan çok ileride (§2.1): 16 becerinin 7'si dolu; üstüne 27 portre + 7 düşman + 86 ikon + 7 harita + sahne yenileme + ses + animasyon + DLC işi biniyor. Küçük ekip "hepsini birden" yaparsa hiçbiri bitmez. | **Y** | **Y** | Backlog'daki açık iş sayısı her hafta artıyor; Bölge-1 "ilk 5 saat" tarihi kayıyor | **Dikey dilim önce:** Bölge-1 + ilk 5 saat (§14.3); karar kapıları (T55 pilotu, T57 pilotu); *geçiş dönemi* mimarisi (§9.3) ile işi bölmek; yeni özellik ekranları T35/T41'den **sonra** |
| **R-02** | **Denge ölçülmeden yayın.** Varsayılan 4× hız ve test kısayolları (A-01, A-02) yüzünden hiç kimse 1× gerçek ekonomiyi görmedi; `act_maden_oltu_kadim` anomalisi (B-01) süreleri yarıya indiriyor. D1/D7 verisi yanlış okunur. | **Y** | **Y** | "Lv 30'a 1,5 saatte varıldı" türü geri bildirim; mülk/altın "çok kolay" yorumları | **T02, T05, T06, T07, T25, T26**; kapı: *1×, kısayolsuz, kayıtlı ilk-saat ölçümü* olmadan soft launch yok |
| **R-03** | **Kayıt veya ilerleme kaybı.** Android/masaüstünde kayıt geçici klasörde (A-03); web'de gizli sekme ilerlemiyor ve telafi edilmiyor (A-17). İdle oyunda güvenin ana kaynağı "ilerlemem duruyor/kayboldu" duygusudur. | **Y** | **Y** | "Kaydım silindi", "arka planda ilerlemiyor" yorumları; D1→D7 düşüşü | **T04, T03, T34**; gidiş-dönüş kayıt testi; `.bak` + sağlama; telafi ekranı testi (§12.3) |
| **R-04** | **Hukuk / lisans.** (a) Başka bir ticari oyunun çıkarılmış verisi pakette (D-01); (b) AI görsel/ses hak durumu ve mağaza beyanı (D-02); (c) kumar benzeri "bahis akçesi" algısı (D-04); (d) reklam/analitik rızası, çocuk politikaları (D-06). | **O** | **Y** | Mağaza incelemesinde ret; hak sahibi yazışması | **T20, T47, T53**; Iktah verisini depodan çıkar ve özgünleştir; `provenance.json`; hukukçu görüşü **[?]** (§13.2 #9) |
| **R-05** | **Retention eşiğin altında.** Mobil medyan D1 ≈ %22, D7 < %4, D30 ≈ %0,7 **[W]**; bizde FTUE zayıf, ilk büyük hedef (Han) gün ≈ 50–100'de (B-06). | **O** | **Y** | Soft launch'ta D1 < %22 veya FTUE hunisinde ilk 5 dakikada > %30 düşüş | **T24, T40, T17, T11** (+ T14/T43 ile "canlı his"); kapı eşikleri §3.5/§6.7; UA harcaması **yok** (§13.3) |
| **R-06** | **Gelir tavanı düşük.** Model etik ama dar: tek kalıcı yükseltme + ödüllü reklam + DLC. "İçerik üretim hızı = gelir" (§6.1); ilk DLC 6–10 hafta ve en uzun. | **O** | **O** | DLC dönüşümü < %2 **[Ö, eşik tahmin]**; Mühür dönüşümü D14+ kohortunda düşük | İçerik hattı **T08, T09, T30, T33**; fiyat A/B (§6.7); "dene-sonra-al" (§6.4); EN yerelleştirme **T19** |
| **R-07** | **"Süre satıyorsunuz" (P2W) algısı.** Mühür = offline %100 + 24 sa tavan ≈ +%67 offline ilerleme (§6.2); ödüllü reklam çoğaltıcıları. | **O** | **O** | Mağaza yorumlarında "pay-to-win"; iade > %5; puan < 4,0 | Üç emniyet (§6.2); **E5** deneyi; Hüner BEL dalı ile ücretsiz yol; reklam ≤ 6/gün; dur eşiği §13.3 |
| **R-08** | **Sanat tutarlılığı çöker ("amatör" hissi).** AI üretimi her varlıkta biraz sürükler: ≥ 14 görsel lehçe (§9.9.2), iki portre tuvali, ≥ 3 göz dili. Ürün sahibi bunu ilk bakışta fark etti; oyuncu da fark eder. | **Y** | **Y** | `set_audit` kırmızı; yeni varlık çıpa sayfasının yanında "yabancı" görünüyor | **T54** (Stil İncili + çıpa + CI), **T55** (pilot → tam), **T56**; ham AI çıktısı yayına girmez (§9.8); *tek sanatçı / tek oturum* çıpa; 12 soruluk set testi (§9.9.6) |
| **R-09** | **Harita mantık hataları tekrarlar** (suya bina, surlu halkada gemi, kenar uyumsuzluğu) ve 16 harita dosyası ailesi paketi/bakımı şişirir (HB-01…HB-13). | **O** | **O** | `map_lint` kırmızı; oyuncu "burası denizin içinde" diyor | **T13** (hızlı onarım), **T57** (karo hattı + linter), **T58**; HK/ML kuralları (§9.10.4); ham illüstrasyon harita **yasak** |
| **R-10** | **Teknik borç hız keser.** `main.dart` 5.647 satır; 100 ms'de bir kök `setState` (A-06); mantık UI'a sızmış (A-10). Her özellik giderek pahalı, animasyon/ses eklenince pil/kare riski. | **Y** | **O** | PR başına süre artıyor; düşük seviye Androidde < 60 kare/sn | **T10, T35, T01 (CI), T50**; "dar yeniden kurulum" ilkesi (§12.1); profil modu bütçeleri (§12.6) |
| **R-11** | **DLC birleştirme ve kayıt uyumu kırılır** (kimlik çakışması, DLC'siz kayıt yükleme, sahip/değil geçişi). | **O** | **Y** | DLC'siz profilde çökme; eski kayıt açılmıyor | **T09, T29, T33**; ad alanlı kimlikler (§7.8.4); iki profilli uçtan uca test; `saveVersion` göçü (T04) |
| **R-12** | **Kültürel ve dinî hassasiyet.** Hızır (dinî/halk inanç figürü) bir ödül sandığının adı (D-03); Alkarısı/Şahmaran folkloru; Ahilik metinleri; müzikte dinî motifler (§11.6); "bahis akçesi". | **D** | **Y** | Topluluk/mağaza şikâyeti; yerel okuyucunun itirazı | Yerel okuyucu/danışman **[Ö]**; nötr ad seçeneği (#10); dinî müzik oyun müziği olarak kullanılmaz; "bahis"i itibara çevir (§6.8) |
| **R-13** | **Yayın ve platform tuzakları.** Kalıcı `applicationId` ve imza anahtarı seçilmedi/yedeklenmedi (A-16); mağaza AI beyanı; web'de reklam/ödeme portal koşulları; Steam entegrasyonu ayrı iş **[?]**. | **O** | **Y** | İlk yüklemeden sonra kimlik değişimi ihtiyacı; upload key kaybı | **T53, T20, T01**; §12.7 kontrol listesi; imza anahtarı iki yerde yedek |
| **R-14** | **Doğrulanmamış varsayımlar.** Bu rapor uygulamayı **çalıştırmadı**; web kaynaklarının çoğu satıcı/blog/forum düzeyi; süre ve gelir hesapları varsayım **[Ö]**; 14 çalışma-zamanı maddesi açık (§15.3). | **Y** | **O** | Rapordaki bir "[?]" sahada başka çıkıyor | **T01** + §15.3 listesini ilk hafta kapat; soft-launch verisiyle hedefleri güncelle; her kararı "gerekçe + tarih" ile yaz |

### 13.2 Açık kararlar (sahibine) — 19 başlık

> **Nasıl okunur:** her satır *neyi, hangi seçenekler arasında, benim önerimi ve gerekçemi, hangi işi bloke ettiğini* söyler. **Öneri sütunu karar değildir** — sahibin kararı yazılana kadar işler "öneri varsayımıyla" ilerler; karar farklı çıkarsa etkilenen iş sütunundaki paketler yeniden açılır. Üç karar *rapor boyunca numarayla anılır*: **#1** (★ kaynağı), **#5** (görsel stil), **#8** (evlenebilir aday kapsamı).

| # | Karar | Seçenekler | **Öneri [Ö]** | Gerekçe (kısa) | Bloke ettiği iş |
|:-:|---|---|---|---|---|
| **1** | ★ **kaynağı:** hikâye ★ verir mi? | **A** hikâye ★ vermez; sonlar *Yadigâr* (kozmetik + unvan) ve *Mühür Parçası* verir · **B** ★ verilir ama "mühürlü" (ilk Miras'ta açılır) · **C** GDD gevşetilir (★ = Miras + ana hikâye finali) | **A** | GDD kırmızı çizgisi ("★ başka yolla kazanılmaz") korunur; Han ≈ gün 50–100 hedefi bozulmaz; belge↔kod çelişkisi (E-09) tek kelimeyle kapanır (§7.7.5) | T21, T32, L12 lint |
| **2** | ★ **harcanır mı, eşik mi?** | **Harcanır** (kod): `buyProperty` ★'ı düşer · **Eşik** (belge): ★ yalnız kapıdır | **Eşik** | Harcama okumasında Sancak Kalesi Düzenli oyuncu için ≈ **1,4 yıl** (Hevesli ≈ 8 ay) — belgenin "5 beceri Lv 99" dilinin iki katı; eşikte ≈ 8 ay / 4 ay (§4.6.1). *Eşik seçilirse* §4.6.3-4'teki "★ gider kataloğu" geçerli olmaz; gider işini altın (§4.4) ve Yadigâr görür | T21, T25, §4.6 metinleri |
| **3** | **Platform ve yayın yolu** | A mobil-önce F2P · B Steam-önce premium + DLC · **C** web demo + Android soft launch → veriye göre | **C** | Flutter web zaten çalışıyor; hızlı retention verisi; iki yüzey bakımı kabul edilebilir; UA harcaması kapılı (§3.5) | T53, T11, T19 sırası |
| **4** | **Altın Mühür'ün içeriği ve fiyatı** | (a) konfor + kozmetik, offline %100/24 sa · (b) yalnız reklamsızlık + kozmetik (hız yok) · (c) Steam'de Mühür dahil premium | **(a)**, fiyat ≈ $4,99–6,99 eşdeğeri **A/B ile**, **hesap bazlı** | Tek net teklif; P2W riski üç emniyetle (§6.2); fiyat çapaları Melvor/Steam idle ($3–15) | T11, E2/E5 deneyleri |
| **5** | **Görsel stil: Tek Dünya mı, İ kalsın mı?** (portre, düşman, ikon, harita) | **A′** Tek Dünya: her şey tek piksel ölçeğinde (portre 64×64 büyük + 32×32 mini, Conti-stili; düşman 64/96; sekme 32×32; harita 8×8 karo) · **B** İ sınıfı (illüstrasyon) kalsın, P yalnız ikon/UI/sprite | **A′, kapı = 3 portrelik pilotun sahibince onayı** (T55). **B** *ara mimari* olarak sürer | Sahibin tespiti ("Conti'yi sevdim", "set gibi olmalı") ölçümle desteklendi: ≥ 14 lehçe, 2 portre tuvali; Stardew/Graveyard Keeper "bir set" ilkesi (§9.9.1, §9.9.4) | T54, T55, T56, T46, T14 kapsamı |
| **6** | **Harita hattı:** AI illüstrasyon mu, veriden üretim mi? | AI haritayı rötuşla düzelt · **veriden karo haritası + derleyici + linter** | **Veriden üretim** (T57 pilotu Marmara) | İstanbul hatası ve ≥ 4 yol dili illüstrasyonun doğasından; kural makineyle denetlenebilir; PNG ≈ 60 KB (§9.10.5) | T13, T57, T58 |
| **7** | **Evlilik kuralı (D-05)** | (a) mevcut: oyuncu cinsiyeti ≠ aday cinsiyeti · (b) ayara bağlı "ilgi alanı" · (c) cinsiyetten bağımsız | **Kuralı veriye/ayara taşı** (T22); **varsayılanı sahibi seçsin** | Hedef kitle, mağaza algısı ve topluluk beklentisi sahibin kararı; hikâye her aday için *eşit* yazıldığından emek boşa gitmez (§7.4) | T22, T31 |
| **8** | **Evlenebilir aday kapsamı (v1.0)** | Belge 8 · veri 12 · **6 + 3 "Can Dostu"** | **6 evlenebilir (3 K / 3 E) + 3 Can Dostu** (Hagop, Kirkor, Ahi Baba) → 27 sahne ≈ 7 bin kelime | 12 × 3 = 36 sahne ≈ 9–11 bin kelime; yazar bütçesi; kalan NPC "tanıdık" kalır (§7.4) | T31, yazım bütçesi |
| **9** | **Iktah verisi (D-01) ve özgünleştirme** | Depoda bırak · **çıkar + sayı/isimleri özgünleştir** · hukukçu görüşü | **Çıkar + özgünleştir**; ticari yayından önce **hukukçu görüşü [?]** | Çıkarılmış ticari veri; XP katsayısı, perk adları, tablo yapıları kopya sayılabilir (§2.4) | T20, T17 (Hüner adları) |
| **10** | **"Hızır" adı ve kültürel danışman (D-03)** | Ad kalsın · **nötr ad ("Yol Bohçası")** · yerel danışman onayıyla kalsın | **Danışman görüşü al; yoksa nötr ad** | Hızır dinî/halk inanç figürü; bir ödül sandığına ad olması hassas olabilir (§5.3) | T24, metin dosyaları |
| **11** | **Taban oyun kaç bölge? (6 mı 7 mi)** | 7 (belge) · **6 (veri)** + Kapadokya, Fırat/Güneydoğu DLC/1.x adayı | **v1.0 = 6 bölge**; belgeler güncellenir | Veri 6 bölge / 57 düğüm; 7. bölge için hikâye *ve* düğüm yok (§7.6.1) | T21, T33, T58 |
| **12** | **DLC sırası ve ilk DLC zamanı** | Belge: Karadeniz → Krater → İstanbul → Şahmaran · **önerilen: Karadeniz → Şahmaran → İstanbul → Krater** | **Önerilen sıra**; ilk DLC **soft-launch verisinden sonra** | En ucuz modül + vitrin görseli; "karar-yankısı" kancası ikinci DLC'de vitrine çıkar; İstanbul en pahalı arayüz (§7.8.10) | T33 |
| **13** | **Miras'ta Çırak devri** (pasif akış) | Var · **küçük biçim (v1.0'da %10–25 pasif akış)** · yok | **Küçük biçim** | Sıfırlanan beceriyi kalıcı değere çevirir; Ahilik/Kâhya temasına oturur; aktif oyuncunun ≤ %25'i (§4.6.3-1) | T17/T05 (denge), Miras ekranı |
| **14** | **Kozmetik katmanı** ve zamanı | v1.0'da var · **v1.1+ (D14+ kohortu)** · hiç | **v1.0'da yalnız Mühür kapakları**; kozmetik mağazası sonra, *her kozmetik ücretsiz yolla da* kazanılabilir | Katman 4 "sıfır güç" ama içerik üretimi ister; önce çekirdek retention (§6.2) | T11, T48 (look verisi) |
| **15** | **Reklam SDK'sı ve hedef yaş** | Reklamsız · yalnız Android ödüllü · web portalı SDK'sı da | **Soft launch: yalnız Android ödüllü reklam; web demo reklamsız**; hedef yaş kararı **reklamdan önce** | Çocuk politikaları, KVKK/GDPR rızası (D-06, §5.9); `AdService` arayüzü arkasında | T11, T20 |
| **16** | **Karakter oluşturma kapsamı** | Yalnız 2 hazır oyuncu · **2 beden × 4 ten × 6 saç (48 portre)** · tam serbest kombinasyon | **P'ye geçince 48 kombinasyon** (yüz kiti), o zamana kadar 2 hazır oyuncu | İ sınıfı portrede serbest kombinasyon imkânsız (288); yüz kiti P'de sınırlı kombinasyonu ucuzlatır (§10.5, §9.9.5) | T48, T55 |
| **17** | **Müzik: insan mı, AI mı?** | Hepsi AI · AI taslak + insan final · **ana temalar insan** | **Ana döngüler insan besteci/icracı; AI yalnız geçici (temp) parça ve SFX taslağı** | Telif/hak belirsiz, mağaza beyanı, makam doğruluğu (§11.6) | T51, T52 |
| **18** | **İngilizce yerelleştirme zamanı** | Lansmanda · **altyapı şimdi, çeviri soft-launch sonrası** · hiç | **Altyapı (T19) şimdi, metin sonra** | Yalnız Türkçe oldukça gelir tavanı düşük (§6.5), ama yazı bütçesi ikiye katlanır (§7.5); önce retention | T19, T37 |
| **19** | **İstanbul dönemi / anakronizm** | Bizans · Osmanlı · **bilinçli karma ("geçiş şehri": surlar Bizans, silüet Osmanlı)** | **Karma, belgeye yazılı** | Sprite zaten karma; Selçuklu yapılarıyla aynı dünyada kabul edilebilir; *mantık kuralları (HK) yine geçerli* (§9.10.3) | T57 (Marmara pilotu), GORSEL-REHBER |

> **Karar verilene kadar varsayılan:** tabloda kalın yazılan öneri. Kararı kim, ne zaman verdi `docs/KARARLAR.md` **[Ö]** dosyasına (tarih + gerekçe + alternatif) yazılsın; rapordaki "#N" atıfları aynı numarayı taşısın.

### 13.3 Kırmızı çizgiler (değişmez) ve "dur" eşikleri

**Ekonomi ve oyuncu saygısı (GDD §10; §5.9):**

1. **Gacha yok · enerji yok · XP/altın satışı yok · ★ satılmaz.**
2. **Seri kaybı, seri kurtarıcı, sahte aciliyet sayacı yok;** kaçırılabilir tek seferlik içerik yok.
3. **Zorunlu reklam yok;** reklam yalnız oyuncunun *seçtiği* bir çoğaltıcıdır, duvar kaldırıcı değildir.
4. **Hedef yaş sınıfı belirlenmeden reklam/analitik açılmaz.**
5. **Bildirim:** günde ≤ 1, içerikli, kategori bazlı kapatılabilir, gece yok.
6. **Geri dönüşsüz eylemde (Miras, YENİ OYUN) net sayı ve onay** (U-01, §4.6.3-6).

**Veri ve hukuk:**

7. **Başka bir ürünün sayı/isim tablosu yok** (D-01); her varlığın/sesin **üretim kaydı** (`provenance.json`) var.
8. **Çalıştırılabilir kod indirilmez;** DLC/etkinlik yalnız veri ve varlıktır (§7.8.7).

**Sanat ve mantık (bu raporun yeni çizgileri):**

9. **"Tek ustanın eli":** ham AI çıktısı yayına girmez; `set_audit` ve `palette_lint` kırmızıysa varlık birleşmez (§9.9.7).
10. **Harita mantığı:** suya bina/sur yok; surlu halkanın içinde denize bağlanmayan su ve gemi yok; harita elle kompozit/yama ile bozulmaz — `map_lint` yeşil olmadan harita birleşmez (§9.10.4).
11. **Sanat içinde sıfır AA, sıfır gradyan, tam sayı ölçek** (§9.3.2, §9.5); tek istisna ışık/VFX *sprite*'larıdır (karelenmiş, palet içi).
12. **Sıfır spoiler** (§1.10) ve **yalnız Türkçe** (şimdilik; T19 altyapısı hariç).

**"Dur" eşikleri (bu sayılar görülmeden ilerleme):**

| Eşik | Ne yapılmaz | Kaynak |
|---|---|---|
| Soft launch'ta D1 < ≈ %30 veya D7 < ≈ %6–7 | Büyük UA / lansman harcaması | §3.5, §5.8 |
| İade oranı > %5 **ve/veya** ortalama puan < 4,0 | Para kazanma değişikliği (yeni teklif, fiyat) | §6.7 |
| 1×, kısayolsuz ilk-saat ölçümü yok | Soft launch | R-02 |
| `set_audit` / `palette_lint` / `map_lint` kırmızı | Varlık/harita birleştirme | §9.9.7, §9.10.4 |
| T55 pilotu sahibince onaylanmadı | 27 portreye geçiş | §9.9.4 |
| T57 Marmara pilotunda lint yeşil değil | 5 bölge haritasının üretimi | §9.10.8 |

---

<a id="s14"></a>
## 14. Öncelikli iş listesi (backlog): T01 … T58

> **Bu bölümün işi:** raporun her yerinde geçen **T##** kodlarını *tek bir yerde* toplamak ve arkadaşın "yarın sabah ne yapacağım?" sorusuna cevap vermek. Üç parça:
> **§14.1** bu bölümde *tanımlanan* 20 iş paketi (denetim bulgularından doğan çekirdek işler); **§14.2** *bütün* 58 işin dizini + bağımlılık tablosu + dalga/kritik yol; **§14.3** ilk günlerin gün gün planı; **§14.4** "bitti" tanımı.
> Öbür işlerin tanımı ilgili bölümde durur (her iş **bir kez** tanımlıdır): T01 → §12.9 · T12, T13, T16, T43–T47, T54–T58 → §9.11 · T14, T48–T50 → §10.12 · T15, T53 → §12.9 · T18, T51, T52 → §11.7 · T28–T33 → §7.10 · T34–T42 → §8.13.
> *Süreler **[Ö]**: tek geliştirici, 1 gün = 1 kişi-günü; "(sanat)" / "(yazı)" = ayrı uzmanlık gerektirir. Kabul ölçütü = o işin "bitti" sayılması için gereken **gözlenebilir** koşul.*

### 14.1 Çekirdek iş paketleri (bu bölümde tanımlı)

#### Denge ve ekonomi hattı

| ID | Başlık | Kabul ölçütü | Süre | Bağımlılık |
|---|---|---|---|---|
| **T02** | **Hız ve test kısayollarını üretimden ayır** (A-01, A-02, B-09) | (1) Varsayılan oyun hızı **1×**; oyuncuya açık hız seçici "1× / 2× / 4×" ve "oyun hızı" etiketli; (2) 20× test döngüsü ve **bütün test kısayolları** (Sivas'ta başlama, 1.480 altın, eşek, dolu envanter, `+10 ★` düğmesi, varışta sabit +85 altın) yalnız `DEV_TOOLS` derleme bayrağı/`kDebugMode` arkasında; (3) release derlemesinde bu düğmelerin **bulunmadığını** doğrulayan widget testi; (4) yeni oyun başlangıç durumu GDD'ye göre (belirsizse karar kaydına yaz); (5) **1×, kısayolsuz ilk saat** elle oynanıp ölçüldü ve `docs/OLCUMLER.md`'ye yazıldı (T05'in girdisi) | 0,5–1 gün | — **(ilk iş)** |
| **T05** | **Denge: tek kaynak + anomali + `balance_sim` v2** (B-01, B-05, B-12, A-12; §4.3, §4.10) | (1) `act_maden_oltu_kadim` (Lv 60, 42,3 XP/sn) düzeltildi/çıkarıldı; madencilik Lv 99 simülasyonda **≈ 232 sa (±%5)**; (2) `balance_sim --lint`: her eylem/tarif için XP/sn oranı, süre ve satış/saat §4.3 merdiveniyle karşılaştırılır, kırmızı/yeşil basar, **CI'da**; (3) `balance_sim` v2: 4 senaryo (ilerleme, ekonomi, drop Monte Carlo, DLC/etkinlik); parametreler tek `config/*.json` kaynağından; (4) B-12: işleme katma değeri ya 1,4–1,7× bandına çekilir ya GDD kuralı güncellenir (karar kaydı); (5) B-05 (ormancılık/aktarlık 2'şer eylem, 7–10× sıçrama) lint kuralına bağlı | 2–3 gün (anomali: 0,5 gün) | T01, T02 |
| **T06** | **Zanaat içeriği ve eğrisi** (B-03, B-05; §4.3) | Demircilik, simya, aşçılık, dokumacılık için tarif aralığı **Lv 1–89**, tier başına ≥ 4 tarif; XP/sn merdivenin **1,2–1,6×**'ı (bugün 3–20×); `balance_sim` zanaat Lv 99 süreleri hedef bantta (GDD: 230–280 sa, tek eylemle); malzeme zinciri toplama merdivenine bağlı; lint yeşil | 1–2 hafta (veri + yazı) | T05, T08 |
| **T07** | **Eksik beceri içeriği** (B-04; §4.3) | Boş 9 beceriden **5'i** (öncelik: **marangozluk** — mülk şartı için —, balıkçılık, avcılık, taşçılık, tılsım) × ≥ 4 tier × ≥ 3 eylem/tarif ≈ **60 giriş**; hepsi merdiven lint'inden geçer; `coastalFishingMode` bayrağı gerçekten bir eylem açar; seçilen beceriler tier tablosuyla (§4.3) uyumlu | 2–3 hafta (veri + yazı + ikon) | T05, T08 |
| **T17** | **Hüner Ağacı (Ahî Nişanı) + Miras ekranı** (§4.5, §4.6; karar #13) | `content/core/huner.json`: 3 dal (EL/BEL/DİL) × Çırak/Kalfa/Usta + anahtar çiftleri, **≥ 24 düğüm**; global kapaklar (süre, XP, çift çıktı, malzeme koruma, offline hız) kodda ve testte; respec (mevsim başı ücretsiz + puan başına altın, 2 ön ayar yuvası); koşullu gizli düğümler; `balance_sim`: Lv 99 süresi GDD bandında; **Miras ekranı net sayı gösterir** ("+10 ★, XP ×1,18, Çırak hızı %15, Lv 99'a ≈ 197 sa"); Çırak devri (karar #13) küçük biçimde. *Motor + veri T05/T08 sonrası; **ekran** T35/T41 sonrası* | 5–8 gün (+ denge) | T05, T08, T35, T41 |
| **T23** | **Pity formülü birleştirme + B-14 kimlik düzeltmesi** (A-11, B-14; §4.8) | Savaş ve toplamada **tek** zaman-normalize soft-pity formülü; sayaç anahtarı `(kaynak, eşya)`; off-by-one düzeltildi; Monte Carlo testi (nadir eşya beklenen süresi hedefte ±%10); **B-14:** `enemyDualLoot` ve sahne eşlemeleri gerçek kimliklerle (`enemy_yol_eskiyasi`, `enemy_kadim_tas_bekci`); `enemy_sahmaran_muhafiz` ve `enemy_erciyes_ates_ruhu` için ganimet girişi eklendi; test: **her düşmanın ≥ 1 imza/nadir girişi** var; `scene_combat_bandit/golem` seçiliyor (kalıcı çözüm T08: ganimet düşman kaydına taşınır) | 1–2 gün | T01 |
| **T24** | **Hızır Bohçası + dönüş ekranı** (B-08; §5.3; karar #10) | ≥ 4 sa offline'da 3 kademe bohça (küçük/orta/büyük) ve ağırlıklı havuz (§5.3 tablosu); kurallar: kötü bohça yok, son 3 bohçada ana kalem tekrar etmez, ipucu **spoiler içermez**; hoş geldin ekranı 6 bileşen (süre/verim · kazanımlar tek ekran · vurgu satırı · bohça animasyonu · tek dokunuş devam · opsiyonel reklam çoğaltıcı — T11 sonrası); ad kararı #10'a göre; havuz dağılımı birim testi | 2–3 gün | T03 |
| **T25** | **Mülk şartlarını uygula** (B-10; §4.4) | `properties.json` → `requirements.skills[]` + `requirements.reputation`; `canBuyProperty` hepsini denetler; UI **nedenini** söyler ("Marangozluk Lv 15 gerekir"); şartlar GDD §3.4 (Marangozluk 15/60, Ahilik 35, Kervancılık 70, itibar 50/90) veya karar #2 sonrası güncel tablo; testler | 1–2 gün | T07, T21 |
| **T26** | **Altın giderleri ve piyasa derinliği** (B-11; §4.4) | ≥ 3 gider kanalı çalışır (vakıf, mülk kademeleri, kervan yatırımı/sigortası); satış vergisi/lonca aidatı (%3–8; Bedesten %0) ve piyasa derinliği `p_eff = p0·(1 − k·satılan/derinlik)` JSON parametreli; mülk pasif geliri aktif gelirin **%15–40**'ı; mülk altın bedelleri simülasyonla yeniden ayarlı (Han ≈ ★ duvarından sonra 2–3 gün altın biriktirme) | 3–5 gün | T05, T27 |
| **T27** | **Bölgesel arbitraj gerçekten çalışsın** (B-13) | `NodeDef.fromJson` `marketCategoryMultipliers` anahtarını okur (228 girdi, 1,15–1,55); `regionalMultiplierForItem` artık her zaman 1,0 değil; arbitraj testi (A'da al, B'de sat → GDD §6.2 bandı %40–90 kâr, derinlikle tavanlı); UI'da "bolluk/kıtlık" rozeti (§8.4) | 1–2 gün | T05 |

#### Teknik çekirdek hattı

| ID | Başlık | Kabul ölçütü | Süre | Bağımlılık |
|---|---|---|---|---|
| **T03** | **Zaman, takvim ve arka plan telafisi** (A-05, A-17; §12.3) | (1) `dt` monotonik saatten × hız; tek kare üst sınırı (0,5 sn), aşan süre **offline modele** gider; (2) takvim (gün evresi, mevsim) **gerçek duvar saatinden**, hız ve offline çarpanından bağımsız türer — birim test: 1×/4×/20× aynı gerçek süre → aynı faz/mevsim; (3) `WidgetsBindingObserver` + web `visibilitychange`: `paused/hidden`'da kayıt + `pausedAt`, `resumed/visible`'da ≥ 30 sn ise telafi + dönüş ekranı (soğuk açılışla aynı yol); (4) cihazda doğrulama V-03/V-04 (§15.3); (5) sistem saati geri/ileri alınırsa kazanç yok (monoton koruma) | 3–4 gün | T01, T02 |
| **T04** | **Kayıt güvenliği v1** (A-03; §12.3.2) | Kalıcı konum (uygulama destek dizini; mobil/masaüstü); atomik yazım (geçici dosya + yeniden adlandırma); `.bak` yedeği; SHA-256 sağlama (bozuk kayıtta yedeğe dön + oyuncuya bildir); `saveVersion` ≥ 2 + **göç** testleri (v1 → v2); `rngState` kaydı; web `localStorage` kota hatası yakalanır + "kaydı dışa/içe aktar" (metin kodu); eski geçici-klasör kaydı varsa içe aktarma; testler: kesik yazma, bozuk JSON, büyük kayıt | 3–4 gün | T01 |
| **T08** | **İçeriği JSON'a taşı + tek kaynak senkronu** (A-07, A-09; §12.4) | (1) `tools/sync_content.py` + CI `diff -r`: uygulama kopyası **üretilir**; (2) taşıma sırası: düşman ganimet tabloları (`enemyDualLoot` → `enemies.json`; B-14 yapısal olarak biter) → ekipman/iksir/yemek/yoldaş (`equipment.json` + `look`) → gölgeli tüccar/gezgin (hikâye T30'da); (3) `GatherActionDef` `nodeIds`, `signatureMechanic`, `timeModifiers` **okunur**, `startGathering` seviye/düğüm kontrolü motorda; (4) **içerik lint v1**: şema + referans bütünlüğü (her `dropItemId/spriteId/sceneId/portraitId` var; `manifest.dataFiles` gerçek dosyalarla eşleşir); (5) mevcut testler yeşil, oyun davranışı aynı ("içerik özeti" golden testi) | 4–6 gün | T01 |
| **T09** | **`ContentRegistry` birleştirici + paket yükleyici** (A-08; §7.8) | Ad alanlı kimlikler (`dlc_<id>/…`); çekirdek + DLC + etkinlik birleştirme (§7.8.4); şema + referans + çakışma doğrulaması; `manifest.dataFiles` gerçek (`enemies.json`, `regions_world.json` dahil); **sahip/değil iki profilde** uçtan uca test; DLC'siz kayıt yükleme gidiş-dönüş testi; yüklenmemiş DLC anahtarları kayıtta korunur; hata durumunda güvenli geri dönüş (yalnız çekirdek) | 4–6 gün | T08 |
| **T10** | **`main.dart` parçalama + mantığı UI'dan ayır** (A-06, A-10; §8.5, §12.2) | `AnatoliaGameShell` → `ShellScaffold` · `TopBar` · `TabHost` · `LayerStack`; 100 ms kök `setState` kalkar (motor `ChangeNotifier`/`ValueListenable` + dar yeniden kurulum; `SpriteClock` ayrı); `main.dart` ≤ ≈ 500 satır **[Ö]**; varış ödülü (+85) gibi mantık motora/veriye taşındı; **her adımda** `flutter test` yeşil, davranış değişmedi (golden ekran testleri); boşta kare süresi ölçülüp §12.6'ya yazıldı | 5–8 gün | T01 |
| **T11** | **Hak, para ve analitik katmanı** (A-04, D-06; §6, §5.8; karar #4, #15) | `EntitlementService` (Mühür/DLC hakları + Restore), `AdService` (ödüllü reklam), `AnalyticsService` (anonim; §5.8 çekirdek olaylar) arayüzleri + **test sahteleri**; `hasGoldenSeal` sabiti kalkar, hak kayıttan değil **mağaza hesabından**; Mühür etkileri (reklamsız, offline %100/24 sa, kapaklar) motorda **hak bayrağıyla**, sahip/değil ekonomi testi; rıza/hedef yaş ekranı olmadan analitik ve reklam **kapalı**; web'de reklam yok (karar #15); Android'de test reklamıyla uçtan uca; satın alma doğrulaması **[?]**. *Mağaza ekranı T35/T41 sonrası* | 5–8 gün (+ mağaza panelleri) | T01, T03, T04, T53 |

#### Hukuk, belge ve yerelleştirme hattı

| ID | Başlık | Kabul ölçütü | Süre | Bağımlılık |
|---|---|---|---|---|
| **T19** | **Yerelleştirme altyapısı** (A-15; §8.11; karar #18) | Kullanıcıya görünen **tüm** metin anahtardan (`tr.json`); Dart sabitlerindeki toast/etiket metinleri taşındı; anahtar lint'i (eksik/kullanılmayan); sayı/tarih/para ve çoğul yardımcıları (T37 ile); EN için yazı tipi kapsamı + **+%30 metin uzunluğu** yerleşim testi; ikinci dil iskeleti (gizli seçici). *Çeviri metni karar #18'e bağlı* | 3–5 gün | T01 |
| **T20** | **Hukuk ve içerik hijyeni** (D-01, D-02, D-04, D-06; karar #9) | `docs/idle-iktah-*` geliştirme deposundan ve dağıtım paketinden çıkarıldı; XP katsayısı/perk adları/tablo yapıları özgünleştirildi (kontrol listesi + `git grep` kontrolü); `provenance.json` şeması ve doldurma süreci (T47 ile ortak); Steam/Play **AI beyan taslağı**; "bahis akçesi"nin itibara çevrilmesi (§6.8-2); hukukçu görüşü talebi gönderildi **[?]**; font/üçüncü taraf lisans notu | 1–2 gün (teknik) + dış süreç | — **(hemen)** |
| **T21** | **Belge ↔ kod senkronu** (B-02, E-09; §2.5) | Karar #1, #2, #8, #11 uygulanıp **GDD v2.3** + devir belgesi + kod/UI **aynı kelimeyle** yazıldı (★ "eşiktir"/"harcanır"; "İmparatorluk Yıldızı" ↔ "Miras Yıldızı" tek ad); XP tablosu: GDD ↔ `xp_table.dart` sapması (−%10…−%24) için tek doğru seçildi, tablo koddan **üretiliyor**; §2.5'teki 11 sapmanın her biri kapandı; `npcs.json` tek kadro kaynağı (E-10) | 1–2 gün (karar sonrası) | karar #1, #2, #8, #11 |
| **T22** | **Evlilik kuralı ayarı** (D-05; karar #7) | `isEligibleSpouse` sabit kuralı yerine veri/ayar (`romanceRule` ∈ {`opposite`, `any`, `preference`}); varsayılan karar #7'ye göre; her mod için test; metin şablonlarında hitap/cinsiyet uyumu (T31 ile) | 0,5–1 gün | karar #7 |

> **Not — çekirdek paketlerin sıralı özeti:** *ilk iş* **T02**; hemen yapılabilirler **T20, T23**; kayıt/zaman **T04 → T03**; içerik hattı **T08 → T09 → T30**; denge **T05 → T06/T07/T25/T26/T27**; yeni ekran gerektirenler **T17, T11 (mağaza ekranı)** → T35/T41 sonrası.

---

### 14.2 Tüm işlerin dizini, bağımlılıklar, dalgalar ve kritik yol

> **Bu tablo üretilmiştir** (`calc/gen_backlog.py`, §15.4): rapor parçalarındaki iş satırlarını okur ve (1) **58 işin her birinin tam bir kez tanımlı** olduğunu, (2) her bağımlılığın tanımlı bir işe işaret ettiğini, (3) **bağımlılık grafiğinde döngü olmadığını** denetler. "Tanım" sütunu, işin kabul ölçütünün hangi bölümde yazılı olduğunu söyler. **Dalga** = bağımlılık derinliği: 0. dalgadaki işler hemen başlayabilir; n. dalgadaki bir iş, en az bir (n−1). dalga işine bağlıdır. Dalga *takvim* değil, *sıradır*. "karar #n" = ilgili açık karar (§13.2) verilmeden iş kapanamaz.

| ID | Başlık | Hat | Tanım | Süre (gün) | Bağımlılık | Dalga |
|---|---|---|:-:|---:|---|:-:|
| **T01** | Derle–çalıştır–doğrula + CI iskeleti | Teknik çekirdek | §12.9 | 1–2 | — | 0 |
| **T02** | Hız ve test kısayollarını üretimden ayır | Teknik çekirdek | §14.1 | 0,5–1 | — | 0 |
| **T03** | Zaman, takvim ve arka plan telafisi | Teknik çekirdek | §14.1 | 3–4 | T01, T02 | 1 |
| **T04** | Kayıt güvenliği v1 | Teknik çekirdek | §14.1 | 3–4 | T01 | 1 |
| **T05** | Denge: tek kaynak + anomali + `balance_sim` v2 | Denge / ekonomi / içerik | §14.1 | 2–3 | T01, T02 | 1 |
| **T06** | Zanaat içeriği ve eğrisi | Denge / ekonomi / içerik | §14.1 | 5–10 | T05, T08 | 2 |
| **T07** | Eksik beceri içeriği | Denge / ekonomi / içerik | §14.1 | 10–15 | T05, T08 | 2 |
| **T08** | İçeriği JSON'a taşı + tek kaynak senkronu | Teknik çekirdek | §14.1 | 4–6 | T01 | 1 |
| **T09** | `ContentRegistry` birleştirici + paket yükleyici | Teknik çekirdek | §14.1 | 4–6 | T08 | 2 |
| **T10** | `main.dart` parçalama + mantığı UI'dan ayır | Teknik çekirdek | §14.1 | 5–8 | T01 | 1 |
| **T11** | Hak, para ve analitik katmanı | Teknik çekirdek | §14.1 | 5–8 | T01, T03, T04, T53 | 2 |
| **T12** | Piksel Standardı v2/v3 + tek palet | Görsel / sanat | §9.11 | 3–4 | — | 0 |
| **T13** | Sahne yenileme + artık temizliği + harita hızlı onarımı | Görsel / sanat | §9.11 | 6–12 | T12, T43 | 2 |
| **T14** | Sprite ve animasyon hattı | Animasyon | §10.12 | 6–8 | T12 | 1 |
| **T15** | Varlık bütçesi ve yükleme | Teknik çekirdek | §12.9 | 2–3 | T12, T46 | 2 |
| **T16** | Sıfır-AA/gradyan temizliği | Görsel / sanat | §9.11 | 2–3 | T12 | 1 |
| **T17** | Hüner Ağacı (Ahî Nişanı) + Miras ekranı | Denge / ekonomi / içerik | §14.1 | 5–8 | T05, T08, T35, T41 | 3 |
| **T18** | Platformlar arası ses + AudioService | Ses | §11.7 | 2–3 | T01 | 1 |
| **T19** | Yerelleştirme altyapısı | Hukuk / belge / yerelleştirme | §14.1 | 3–5 | T01 | 1 |
| **T20** | Hukuk ve içerik hijyeni | Hukuk / belge / yerelleştirme | §14.1 | 1–2 | — | 0 |
| **T21** | Belge ↔ kod senkronu | Hukuk / belge / yerelleştirme | §14.1 | 1–2 | karar #1, #2, #8, #11 | 0 |
| **T22** | Evlilik kuralı ayarı | Hukuk / belge / yerelleştirme | §14.1 | 0,5–1 | karar #7 | 0 |
| **T23** | Pity formülü birleştirme + B-14 kimlik düzeltmesi | Denge / ekonomi / içerik | §14.1 | 1–2 | T01 | 1 |
| **T24** | Hızır Bohçası + dönüş ekranı | Denge / ekonomi / içerik | §14.1 | 2–3 | T03 | 2 |
| **T25** | Mülk şartlarını uygula | Denge / ekonomi / içerik | §14.1 | 1–2 | T07, T21 | 3 |
| **T26** | Altın giderleri ve piyasa derinliği | Denge / ekonomi / içerik | §14.1 | 3–5 | T05, T27 | 3 |
| **T27** | Bölgesel arbitraj gerçekten çalışsın | Denge / ekonomi / içerik | §14.1 | 1–2 | T05 | 2 |
| **T28** | Hikâye tıkanıklığını kapat + hikâye lint'i + "hikâyeyi oyna" testi | Hikâye / görev / DLC | §7.10 | 0,5–1 | — | 0 |
| **T29** | İlerlemeyi kimliğe taşı | Hikâye / görev / DLC | §7.10 | 1 | T28 | 1 |
| **T30** | Görev motoru v1 | Hikâye / görev / DLC | §7.10 | 3–5 | T08, T29 | 2 |
| **T31** | İlişki sistemi v2 | Hikâye / görev / DLC | §7.10 | 3–4 | T22, T30 | 3 |
| **T32** | Karar sonuçları + modüler epilog | Hikâye / görev / DLC | §7.10 | 3–5 | T30, T31 | 4 |
| **T33** | DLC #1 dikey dilimi (Karadeniz) | Hikâye / görev / DLC | §7.10 | 10–15 | T09, T30 | 3 |
| **T34** | Yıkıcı eylem koruması | Arayüz / UX | §8.13 | 0,5 | T04 | 2 |
| **T35** | Gezinme mimarisi | Arayüz / UX | §8.13 | 3–4 | T10 | 2 |
| **T36** | Glif ve yazı sistemi | Arayüz / UX | §8.13 | 1–2 | — | 0 |
| **T37** | Türkçe metin yardımcıları | Arayüz / UX | §8.13 | 0,5 | T19 | 2 |
| **T38** | Erişilebilirlik geçişi | Arayüz / UX | §8.13 | 2–3 | T41 | 2 |
| **T39** | Bildirim merkezi | Arayüz / UX | §8.13 | 1–2 | T35 | 3 |
| **T40** | IA + yerleşim: Etkin Görev Çubuğu, "Bugün ne yapmalı?", İŞ/Defter, duyarlı 3 sınıf | Arayüz / UX | §8.13 | 4–6 | T35 | 3 |
| **T41** | PixelUI bileşen kiti + 9-slice | Arayüz / UX | §8.13 | 5–8 | T12 | 1 |
| **T42** | Geçiş/hareket sistemi | Arayüz / UX | §8.13 | 2–3 | T41 | 2 |
| **T43** | Işık sistemi: faz/mevsim/hava | Görsel / sanat | §9.11 | 5–7 | T12 | 1 |
| **T44** | Gölge + parıltı + dither + VFX kiti | Görsel / sanat | §9.11 | 4–6 | T12 | 1 |
| **T45** | Mekân kitabı + Bölge-1 dikey dilim | Görsel / sanat | §9.11 | 10–15 | T12, T43, T44 | 2 |
| **T46** | İ sınıfı geçiş kuralları | Görsel / sanat | §9.11 | 3–4 | T12 | 1 |
| **T47** | Üretim hattı v2 + QC + hukuk | Görsel / sanat | §9.11 | 3–4 | T12 | 1 |
| **T48** | Katmanlı karakter + palet varyantı | Animasyon | §10.12 | 5–7 | T08, T14 | 2 |
| **T49** | Savaş olayları ve vuruş geri bildirimi | Animasyon | §10.12 | 4–6 | T02, T23, T46 | 2 |
| **T50** | Sprite QA + performans | Animasyon | §10.12 | 2–3 | T14 | 2 |
| **T51** | Müzik + ortam sistemi v1 | Ses | §11.7 | 5–7 | T18, T43 | 2 |
| **T52** | Ses üretim hattı + katalog | Ses | §11.7 | 4–6 | T18 | 2 |
| **T53** | Yayın hijyeni | Teknik çekirdek | §12.9 | 2–3 | T01 | 1 |
| **T54** | Stil İncili v1 + çıpa sayfası + `set_audit` CI | Görsel / sanat | §9.11 | 3–5 | T12 | 1 |
| **T55** | Portre seti: Conti-stili 64×64, pilot → tam | Görsel / sanat | §9.11 | 13–19 | T14, T46, T54 | 2 |
| **T56** | İkon, sekme, taşıt, yoldaş ve düşman seti hizalama | Görsel / sanat | §9.11 | 10–15 | T14, T54 | 2 |
| **T57** | Harita hattı v2: karo haritası + derleyici + linter | Görsel / sanat | §9.11 | 5–10 | T12, T54 | 2 |
| **T58** | Harita seti üretimi | Görsel / sanat | §9.11 | 5–10 | T57 | 3 |

**Dalgalar (özet) — süre, ilgili işlerin alt–üst kişi-günü toplamıdır [Ö]:**

- **Dalga 0** (8 iş; ≈ 8,5–15 kişi-günü): T01, T02, T12, T20, T21, T22, T28, T36
- **Dalga 1** (18 iş; ≈ 57–84 kişi-günü): T03, T04, T05, T08, T10, T14, T16, T18, T19, T23, T29, T41, T43, T44, T46, T47, T53, T54
- **Dalga 2** (23 iş; ≈ 104–163 kişi-günü): T06, T07, T09, T11, T13, T15, T24, T27, T30, T34, T35, T37, T38, T42, T45, T48, T49, T50, T51, T52, T55, T56, T57
- **Dalga 3** (8 iş; ≈ 32–52 kişi-günü): T17, T25, T26, T31, T33, T39, T40, T58
- **Dalga 4** (1 iş; ≈ 3–5 kişi-günü): T32

**Merkez işler (3 veya daha fazla işin doğrudan bağımlı olduğu):** bunlardaki gecikme zincirleme yayılır; önce bunları bitir.

- **T12** (Piksel Standardı v2/v3 + tek palet) → T13, T14, T15, T16, T41, T43, T44, T45, T46, T47, T54, T57  *(**12** iş)*
- **T01** (Derle–çalıştır–doğrula + CI iskeleti) → T03, T04, T05, T08, T10, T11, T18, T19, T23, T53  *(**10** iş)*
- **T08** (İçeriği JSON'a taşı + tek kaynak senkronu) → T06, T07, T09, T17, T30, T48  *(**6** iş)*
- **T05** (Denge: tek kaynak + anomali + `balance_sim` v2) → T06, T07, T17, T26, T27  *(**5** iş)*
- **T14** (Sprite ve animasyon hattı) → T48, T50, T55, T56  *(**4** iş)*
- **T02** (Hız ve test kısayollarını üretimden ayır) → T03, T05, T49  *(**3** iş)*
- **T30** (Görev motoru v1) → T31, T32, T33  *(**3** iş)*
- **T35** (Gezinme mimarisi) → T17, T39, T40  *(**3** iş)*
- **T41** (PixelUI bileşen kiti + 9-slice) → T17, T38, T42  *(**3** iş)*
- **T43** (Işık sistemi: faz/mevsim/hava) → T13, T45, T51  *(**3** iş)*
- **T46** (İ sınıfı geçiş kuralları) → T15, T49, T55  *(**3** iş)*
- **T54** (Stil İncili v1 + çıpa sayfası + `set_audit` CI) → T55, T56, T57  *(**3** iş)*

**Toplam efor (kaba, kişi-günü) [Ö]:**

| Tür | Alt–üst | Not |
|---|---:|---|
| Kod / motor / araç | 112,5–170 | tek geliştirici |
| Sanat (piksel, ikon, sahne, harita) | 46–74 | tek sanatçı veya AI + elle rötuş |
| Karma (kod + sanat birlikte) | 30–48 | T12, T33, T41, T44, T54, T57 |
| İçerik / yazı / belge | 16–27 | T06, T07, T21 |
| **Toplam** | **204,5–319** | **dış kaynaklar hariç:** yazar (hikâye/DLC metni), besteci/müzisyen, hukukçu, yerel okuyucu |

> **Okuma:** hepsi birlikte *yaklaşık yarım ila üç çeyrek iş yılı*dır. Tek geliştirici + tek sanatçı paralel çalışırsa kod hattı belirleyicidir (≈ 112,5–170 kişi-günü ≈ 6–9 ay); **arkadaşın birkaç günlük görevi, Dalga 0'ın ve Dalga 1'in başının işidir** (§14.3). Bu süreler benim tahminimdir; ilk dalganın gerçekleşen süresiyle ölçeklendir.

**Kritik yollar** (orta değerlerle en uzun bağımlılık zincirleri; karar/onay beklemeleri ve dış kaynaklar **hariç**):

1. **≈ 26,5 gün:** T12 → T14 → T55
1. **≈ 24 gün:** T01 → T08 → T09 → T33
1. **≈ 23 gün:** T12 → T14 → T56

> **Karar kapıları kritik yolun üstündedir:** T55 zincirinde *pilot onayı* (karar #5), T33 zincirinde *DLC önceliği* (karar #12) beklenir; bu beklemeler yukarıdaki sürelere dâhil değildir.

---

### 14.3 İlk günlerin planı: "yarın sabah ne yapacağım?"

> **Varsayım:** arkadaş *birkaç gün* (≈ 5–10 iş günü) çalışacak ve proje hakkında hiçbir şey bilmiyor. Plan bu yüzden **karardan bağımsız**, **küçük ve değer üreten** işlerle başlar; büyük/riskli işler (T55 tam set, T33 DLC, T45 mekân) kapı ve kararlardan sonra gelir. Süreler §14.1/§14.2'deki T-sürelerinden **[Ö]**.

#### 14.3.1 "Birkaç günlük görev paketi" (tek geliştirici, kod hattı)

| Gün | İş | Çıktı / "bitti" işareti |
|---|---|---|
| **0 (yarım)** | **Oku:** §0.3 → §1 → §2 → §14.1; GDD v2.2 ve devir belgesi. **Kur:** Flutter/Dart sürümünü sabitle. **Çalıştır:** `dart test` (anatolia_core), `flutter test`, `flutter analyze`; uygulamayı web'de **ve** Android emülatöründe aç; **§15.3'ün 14 maddesinden V-01…V-04'ü** işaretle | `docs/OLCUMLER.md` ilk satırlar; açık "[?]" sayısı güncel |
| **1–2** | **T01:** SDK sabitleme, `flutter_lints`, `.gitignore`, CI iskeleti (core/content/app), JSON senkron kontrolü (`diff -r`) | CI yeşil; test sayıları rapora yazıldı |
| **3** | **T02** (hız 1×, test kısayolları `DEV_TOOLS` arkasında) + **T28** (hikâye tıkanıklığı: `rec_tunc_kulce` + eşya tanımı; 3 sonun üçü de bitiyor) | 1×'te ilk saat oynandı ve ölçüldü; hikâye testi yeşil |
| **4** | **T20'nin ilk adımı:** `docs/idle-iktah-*` dosyalarını geliştirme deposundan çıkar (karar #9: geçmişte kalan iz) · **T05'in ilk yarısı:** `act_maden_oltu_kadim` düzelt/çıkar; `balance_sim` ile madencilik Lv 99 ≈ 232 sa doğrula | **B-01 kapandı;** hukuki risk azaldı |
| **5** | **T05'in ikinci yarısı** (`balance_sim --lint` iskeleti) · **T34** (YENİ OYUN koruması) · **T37** (TR metin yardımcıları; T19'un sayı/metin yardımcı kısmı) | Yıkıcı eylem korumalı; `toUpperCase` yasağı CI'da |
| **6–7** | **T23** (tek pity formülü + **B-14** düşman kimlikleri; her düşmanın ≥ 1 imza girişi testi) | Bandit/golem ganimeti ve sahnesi çalışıyor |
| **8** | **T53'ün ilk yarısı:** kalıcı `applicationId`, upload key/imza, ad/ikon/manifest — **karar gerektirir:** yayıncı/alan adı | İlk yüklemeden önce kimlik sabit |
| **9–12** | **T04** (kayıt güvenliği: kalıcı konum, atomik yazım, `.bak`, SHA-256, `saveVersion` 2 + göç) | Gidiş-dönüş kayıt testi yeşil |
| **13–16** | **T03** (monotonik zaman, gerçek-saat takvimi, `visibilitychange`/yaşam döngüsü, telafi) | Gizli sekme + arka plan testi (V-03/V-04) geçti |
| **17 →** | **T10 → T35** (kabuk parçalama, gezinme) ve **T08 → T09** (içerik JSON + birleştirici) *paralel iki hat* | Dikey dilim hazırlığı (Faz 2) |

*Okuma:* **ilk hafta = Faz 0** (§12.8): T01, T02, T28, T20(ilk adım), T05(ilk yarı), T34, T37. Bu, **birkaç günlük görevin** doğal kapsamıdır; Faz 1'in (T04, T03, T10…) başı ikinci-üçüncü haftaya taşar.

#### 14.3.2 Sanat hattı (varsa ayrı kişi; AI + elle rötuş) — ilk 5 gün

*(Ayrıntılı gerekçe ve sıra §9.11'dedir; burada gün ekseninde özet.)*

| Gün | İş | Kapı / çıktı |
|---|---|---|
| **1** | **T12:** palet kararı + `anatolia_sun.json` + `palette_lint` + 83 dosyada dış çizgi `#2A1810 → #2E160B` · **T54:** Stil İncili iskeleti | Palet tek kaynakta; CI'da `palette_lint` |
| **2** | **T54:** çıpa sayfası (**tek sanatçı, tek oturum**) + `set_audit` CI + `legacy_allowlist.json` | Çıpa sahibince onaylandı |
| **3** | **T46:** NN küçültme hatasının kaldırılması + portre **tek gösterim boyutu** (en hızlı görünür kazanç) | Portre/düşman titremesi gitti |
| **4** | **T16** halo/gradyan temizliği · **T13'ün harita hızlı onarımı** (İstanbul havuzu, `ic_anadolu` şeridi, 9 ölü dosya, oran kilidi) | Marmara'da `map_lint` prototipi yeşil |
| **5** | **T55 pilotu** (player_male, player_female, Hızır — büyük 64×64 + mini 32×32 + blink) · **T44** gölge/halka kiti | **Kapı (karar #5):** pilot sahibine gösterilir |

**Paralel / sonra:** **T57** karo seti ve derleyici (Marmara pilotu), **T43** Aşama-0/1 prototipi (tek sahnede 4 faz). **T45** ve **T58** palet ve araçlar hazır olunca başlar.

#### 14.3.3 Karar kapıları (zincirleri bekleten noktalar)

| Kapı | Ne zaman | Onay veren | Geçilmezse |
|---|---|---|---|
| **G1 — T55 pilotu** | Sanat G5 | Ürün sahibi + "yabancıyı bul" A/B testi | 27 portre **üretilmez**; B (İ) ara mimaride kalır |
| **G2 — T57 Marmara pilotu** | T57 sonu | `map_lint` yeşil + ürün sahibi | 5 bölge haritası **üretilmez** |
| **G3 — ilk saat ölçümü** | Gün 3–5 | Geliştirici + sahibi | Soft launch **yok** (§13.3) |
| **G4 — kimlik/imza** | Gün 8 | Sahibi (yayıncı adı) | Mağaza yüklemesi **yok** |
| **G5 — ★ kuralı** (#1, #2) | T21'den önce | Sahibi | T21, T25, T32 bekler |

#### 14.3.4 Karardan bağımsız başlanabilecek işler (liste)

**T01, T02, T03, T04, T05, T10, T12, T20, T23, T28, T29, T34, T36, T37, T53 (kimlik hariç), T54.** Bunlar §13.2'deki hiçbir karara bağlı değildir.

#### 14.3.5 "Yapma" listesi (zamansız başlanırsa zarar verir)

1. **T55 tam seti, T58, T45, T33'ü kapı/karar öncesi başlatma** — yarım kalırsa yeni "lehçe" doğurur (§9.9).
2. **Yeni ekran (Hüner, Defter, Mağaza, Hoş geldin) eklemeden önce T35/T41'i bitir** — aksi hâlde 13 katman + kök `setState` borcu büyür (§8.5).
3. **`main.dart`'a yeni oyun mantığı yazma** (T10 öncesi) — yeni kural **motorda** (`anatolia_core`), testli yazılır.
4. **Ham AI çıktısını doğrudan `assets/`'e koyma** — `pixelize` + palet kilidi + `set_audit` (§9.8, §9.9.7) olmadan **yok**.
5. **Renk/boyut "elle düzeltme" yapma** — T12 paleti ve T54 kuralları yerleşmeden her elle düzeltme yeni bir istisna olur.
6. **DLC/etkinlik içeriği yazma** — T08/T09 (veri + birleştirici) bitmeden içerik Dart sabitine yazılırsa iki kez yazılır.
7. **İngilizce metin çevirtme** — T19 altyapısı ve karar #18 olmadan çeviri boşa gider.

### 14.4 "Bitti" tanımı ve çalışma düzeni

**Her iş paketi, aşağıdakilerin **hepsi** sağlandığında kapanır:**

1. **Kabul ölçütleri** (ilgili T satırı) tek tek işaretlendi; kanıt (test adı / ekran görüntüsü / ölçüm çıktısı) PR açıklamasında.
2. `dart test` (core) · `flutter test` · `flutter analyze` **yeşil**; sıfır `RenderFlex` taşması; sıfır eksik asset (§1.10-6).
3. İlgili **lint**'ler yeşil: `content_lint` (T08), `balance_sim --lint` (T05), `palette_lint` + `set_audit` (T12/T54), `map_lint` (T57), `glyph_lint` (T36), hikâye L1–L12 (§7.5).
4. **Belge senkronu:** davranış değiştiyse GDD/devir belgesi/bu raporun ilgili bölümü aynı PR'da güncellendi (T21 ilkesi); yeni sayı → `docs/OLCUMLER.md`; yeni karar → `docs/KARARLAR.md` (tarih + gerekçe + alternatif).
5. **Varlık varsa:** `provenance.json` satırı (üretici/araç, tarih, lisans), çıpa sayfasının yanında *set testi* (12 soru, §9.9.6) geçti.
6. **[?] kapatıldı:** işin dokunduğu her "[?]" ya doğrulandı ya "[P]" oldu ya da açık kalma gerekçesi yazıldı (§15.3).
7. **Geri alınabilirlik:** kayıt şeması değiştiyse `saveVersion` artırıldı + göç testi; paket kimlikleri ad alanlı.

**Çalışma düzeni önerisi [Ö]:**

| Konu | Kural |
|---|---|
| Dal/PR | `tNN-kisa-ad` (ör. `t05-maden-anomali`); tek PR = tek T işi (veya net alt adımı); commit iletisi `T05: …` ile başlar |
| Ölçüm günlüğü | `docs/OLCUMLER.md` (tarihli satırlar: ne ölçüldü, nasıl, sonuç) |
| Karar günlüğü | `docs/KARARLAR.md` (#N numarası, tarih, seçilen/yok sayılan, gerekçe) |
| Sprint ritmi | 1 haftalık dilim; her dilim sonunda: §14.2 tablosunda biten işleri işaretle, Dalga tablosunu güncelle |
| "Önce ölç" | Denge/performans/boyut işlerinde **önce** ölç, sonra değiştir, sonra tekrar ölç (üç satır `OLCUMLER.md`) |

---

<a id="s15"></a>
## 15. Ekler: şemalar, kontrol listeleri, doğrulama maddeleri, hesaplar, istemler, sözlük, kaynakça

> **Ekler bölümü nasıl kullanılır:** §15.1 raporun tanımladığı veri dosyalarının dizini; §15.2 tekrar tekrar kullanılacak kontrol listeleri; **§15.3 uygulamayı çalıştırınca kapatılması gereken 14 madde** (raporun en önemli "dürüstlük" listesi); §15.4 hesapların ve betiklerin dökümü (hepsi `docs/calc/` altında, yeniden çalıştırılabilir); §15.5 AI görsel istem önekleri; §15.6 sözlük; §15.7 palet dosyası; §15.8 kaynakça; §15.9 araştırmanın sınırları.

### 15.1 Şema ve dosya dizini

*Burada şemaların **kendisi** tekrar edilmez; her biri ilk tanımlandığı bölümdedir. Tablo, "bu dosya nerede tarif ediliyor, kim doğrular?" sorusunun cevabıdır.*

| Dosya / şema | Ne işe yarar | Tanım | Doğrulayıcı / kapı |
|---|---|---|---|
| `content/core/*.json` (eylemler, tarifler, eşyalar, düşmanlar, düğümler, mülkler, `regions_world.json`) | Taban oyunun veri içeriği | §1.9, §2.2 | `content_lint` (T08), `balance_sim --lint` (T05) |
| `content/core/huner.json` | Hüner Ağacı düğümleri | §4.5.6 | `content_lint` + `balance_sim` (T17) |
| `content/core/quests/`, `scenes/`, `drips.json` | Görev, sahne, damla (yazı) verisi | §7.5 | hikâye lint L1–L12 (T28, T30) |
| `dlc_<id>/pack.json` + ad alanlı veri | DLC/etkinlik paketi manifesti v2 | §7.8.3, §7.8.4 | `ContentRegistry` doğrulayıcısı (T09), DLC kabul listesi §7.8.12 |
| `equipment.json` `look` alanı | Ekipman → görünür katman eşlemesi | §10.5 | `bake_variants.py` (T48) |
| `assets/anim/*.json` (Aseprite dışa aktarımı + manifest) | Sprite animasyon verisi | §10.6.2 | `anim_build.py` A1–A5 (T14) |
| `assets/palette/anatolia_sun.json` | **Tek palet kaynağı** (62 + 2 yuva + uzantılar) | §9.2.2, **§15.7** | `palette_lint` (T12) |
| `assets/style_rules.json`, `legacy_allowlist.json` | Kategori başına tuval/renk/çizgi kuralları; bilinen ihlaller (tarihli) | §9.9.7 | `set_audit.py` (T54) |
| `assets_src/anchor/style_anchor_v1.png`, `docs/STIL_INCILI.md` | Çıpa sayfası ve Stil İncili | §9.9.6 | insan onayı (G1) + 12 soruluk set testi |
| `maps/*.tmj` (Tiled), `tileset_world_v1`, `nodes.json` | Veriden harita: katmanlar, karo seti, üretilen düğümler | §9.10.6 | `map_lint.py` ML-01…ML-13 (T57) |
| `provenance.json` | Varlık/ses üretim kaydı (araç, istem, tarih, lisans, rötuş) | §9.8.2 (K10), §10.11, §11.6 | CI kontrolü (T20, T47) |
| `docs/OLCUMLER.md`, `docs/KARARLAR.md` | Yaşayan ölçüm ve karar günlüğü | §14.4 | PR kontrol listesi |
| Kayıt dosyası (`saveVersion` ≥ 2) | Oyuncu ilerlemesi + `contentVersion` + `rngState` | §12.3.2 | göç ve gidiş-dönüş testi (T04) |
| `audio/` katalog + `AudioDirector` yapılandırması | Müzik stem'leri, SFX, ortam | §11.4, §11.5 | `sfx_render` + bellek ölçümü (T51, T52) |

### 15.2 Kontrol listeleri

**(a) Yeni varlık (ikon, sprite, portre, sahne):** 12 soruluk **set testi** §9.9.6'dadır (çıpa sayfasının yanında, 1× ve 4×); kalite kapıları K1–K10 §9.8.2'dedir; her varlık için `provenance.json`.

**(b) PR / "bitti" tanımı:** §14.4.

**(c) Sürüm öncesi (release) — 14 madde:**

1. `DEV_TOOLS` kapalı; hız varsayılanı 1×; test kısayolları derlenmedi (T02 testi yeşil).
2. Kalıcı `applicationId`, **upload key** + imza (anahtar iki ayrı yerde yedekli), sürüm numarası şeması (T53).
3. Ad, ikon, başlık, açıklama, tema rengi Flutter varsayılanında **değil** (A-16).
4. Kayıt: kalıcı konum, `.bak`, SHA-256, `saveVersion` göçü ve **eski kayıt yükleme** testi (T04).
5. Arka plan/ön plan telafisi ve dönüş ekranı cihazda denendi (V-04; T03).
6. Depoda ve pakette **`docs/idle-iktah-*` yok**; sayı/isim özgünleştirme kontrol listesi kapalı (T20).
7. `provenance.json` tam; AI beyan alanları (Steam / Google Play) dolduruldu **[?]**.
8. Gizlilik politikası, KVKK aydınlatma + rıza, Play veri güvenliği, IARC derecelendirme (bahis temsilinin itibara çevrilmesi dâhil) **[?]**.
9. Hedef yaş kararı verildi (karar #15); öncesinde reklam/analitik **kapalı**.
10. `set_audit`, `palette_lint`, `map_lint`, `content_lint`, `glyph_lint` **yeşil**; `legacy_allowlist.json` boş veya tarihli gerekçeli.
11. Boyut bütçesi (taban ≤ 25 MB; web ilk yük varlık ≤ 5 MB) ve düşük seviye Android 60 kare/sn profili (§12.6).
12. Font ve üçüncü taraf lisans notları (`showLicensePage`).
13. Çökme raporlama ve "geri bildirim" kanalı kararı.
14. **§15.3'ün 14 maddesi** kapalı veya "açık, gerekçeli" olarak işaretli.

**(d) Yeni DLC / etkinlik paketi:** §7.8.12 (bitti sayılma ölçütü), §7.9.

**(e) Yeni bölge / harita:** HK-01…HK-15 uyumu ve `map_lint` ML-01…ML-13 yeşil (§9.10.4); komşu bölgeyle **kenar eşleşmesi** (ML-11); düğüm koordinatları `nodes.json`'dan; bölge uzantısı ≤ 8 renk, sahne ≤ 40 renk (§9.7.2); 4 faz × mevsim LUT'u (§9.6); bölge kitabı satırı (§9.7.2).

### 15.3 Çalışma-zamanı doğrulama listesi — **tam 14 madde (V-01 … V-14)**

> **Bu liste neden var?** Bu raporun yazarı uygulamayı **derleyip çalıştırmadı**; ekran/çalışma davranışı kod okunarak çıkarıldı (§0.1, §2 yöntem notu). Aşağıdaki 14 madde, raporun "[?]" ile işaretlediği **uygulama davranışı** iddialarının toplamıdır. **T01 bunları ilk hafta kapatır:** her madde için `docs/OLCUMLER.md`'ye tarihli satır (cihaz, sürüm, sonuç) yazılır; sonuç rapordakinden farklıysa ilgili bulgunun şiddeti/işi güncellenir. *Araç/sürüm/lisans/pazar doğrulamaları bu 14'e **dâhil değildir**; ikinci tabloda.*

| # | Ne denenir (adım adım) | Rapordaki iddia / beklenen | Hangi bulgu · iş |
|---|---|---|---|
| **V-01** | `dart test` (packages/anatolia_core), `flutter test`, `flutter analyze` çalıştır; Flutter/Dart sürümlerini not et | Devir belgesi "16/16 ve 1/1 yeşil" diyor; `analyze` sonucu bilinmiyor; `flutter_lints` yok | §12.5 · **T01** |
| **V-02** | Temiz kurulumla **1× hızda, kısayolsuz** (T02 sonrası) ilk saati oyna; Lv 30'a varış süresini ve ilk 10 dakika akışını kaydet | GDD "Lv 30: 2–3 gün" ↔ hesap **1,5 sa**; varsayılan 4× ve 1.480 altın başlangıcı ekonomiyi gizliyor | A-01, A-02, B-09 · **T02, T05** |
| **V-03** | Android/masaüstünde oyna → uygulamayı kapat → yeniden aç; ardından sistem "önbelleği temizle"/cihaz yeniden başlatma sonrası kaydı kontrol et; web'de `localStorage` boyutuna bak | Kayıt `Directory.systemTemp` altında; temizlenirse **kaybolur** | A-03 · **T04** |
| **V-04** | (a) Chrome'da sekmeyi 10 dk arka plana al, dön; (b) Android'de uygulamayı 10 dk arka plana al, dön | Web: gizli sekmede ilerleme **gerçek zamanın çok altında**, dönüşte telafi/dönüş ekranı yok; Android: dönüşte telafi ekranı çıkmıyor | A-17, A-05 · **T03** |
| **V-05** | Android'de bir katman/modal aç, **geri hareketi/tuşu** kullan | `PopScope` yok → geri, katmanı kapatmak yerine uygulamadan çıkarabilir | U-02 · **T35** |
| **V-06** | Web'de sayfa açılır açılmaz (ilk dokunuştan önce) ses tetikle; Safari/iOS'ta dene; 4×/20× hızda `coin` yağmuruna kulak ver | `AudioContext.resume()` yok → ilk ses kaybolabilir; ses sınırı yok; Android/masaüstü sessiz | A-13 · **T18** |
| **V-07** | ★ ← → ▶ ◀ 🔒 vb. **14 sembolü** gösteren ekranları gerçek cihazda aç (çevrimdışı dâhil); Pixelify Sans `w600/w700`'ün gerçek eksen mi sentetik kalınlaştırma mı olduğuna bak | Yazı tipinde bu semboller yok → yedek font veya **kutucuk (tofu)**; ağırlık davranışı belirsiz | U-03, U-05 · **T36** |
| **V-08** | TalkBack (Android) ve/veya VoiceOver ile ana akışı (Meydan → Zanaat → Pazar) gez | `Semantics`/`semanticLabel` yok; ⚙ etiketsiz | U-07 · **T38** |
| **V-09** | Bölge haritasını telefon / tablet / masaüstü pencere oranlarında aç; hücre/pikseller ve düğüm dokunma alanlarını kontrol et | `BoxFit.fill` + `AspectRatio(446/650)` → **%4,7–7,2 yatay gerilme**, NN ile eşit olmayan pikseller | HB-10 · **T13, T57** |
| **V-10** | DPR 1 / 2 / 3 cihazlarda portre (≈ 46 dp) ve düşman (96 dp) görünümünü ekran görüntüsüyle kaydet | 256/160 px kaynak → en yakın komşu küçültme: **titreme/aliasing** | C-10 · **T46** |
| **V-11** | Meydan panoramasını 60 sn izle (kamera gezisi), gerekirse yavaş çekim kaydı | `FilterQuality.medium` + kesirli kaydırma → bulanıklık/titreme | C-06, C-07 · **T16** |
| **V-12** | Kayıt dosyasını 12 sa geriye çek; açılışta çevrimdışı telafiyi çalıştır: süreyi (ms), toast/ödül patlamasını ve kayıt gidiş-dönüşünü ölç | 12 sa ≈ 4.320 adım (hızlı olmalı); varış ödülü/olaylar UI döngüsünde işlenirse toast patlaması | A-10, A-05 · **T03, T10** |
| **V-13** | Pazar ekranında aynı eşyanın farklı bölge fiyatlarını karşılaştır; "bolluk/kıtlık" göstergesi var mı | `regionalMultiplierForItem` = 1,0 → arbitraj yok; arayüz başka yerden okuyorsa rapor yanlış | B-13 · **T27** |
| **V-14** | Düşük seviye Android'de **profil modu**: boşta/animasyonlu kare süresi (100 ms `setState`), `flutter build web --release` ve APK/AAB boyutu, çözülmüş görsel bellek | Kök yeniden kurulum kare/pil riski; taban varlık 21,2 MB; bütçe hedefleri §12.6 | A-06, C-13 · **T10, T15, T50** |

**Araç / sürüm / lisans / pazar doğrulamaları (14'e dâhil değil; ilgili iş paketinde izlenir):**

| Konu | Nerede | İş |
|---|---|---|
| Aseprite CLI bayrak adları (`aseprite --help`); kırpma (trim) kapalı dışa aktarım | §10.6.1–§10.6.2 | T14 |
| `Ticker.muted` / `TickerMode` davranışı; `MediaQuery.disableAnimationsOf` / `reduceMotion` sürüm uyumu | §10.6.3, §10.9 | T14, T38 |
| Flutter `Image` WebP desteği; `centerSlice` + `FilterQuality.none` | §12.6, §8.8 | T15, T41 |
| `google_mobile_ads`, `in_app_purchase` güncel sürüm/uyumluluk; satın alma doğrulama | §6.3, §7.8.8 | T11 |
| Pixelify Sans lisansı (SIL OFL beklenir) | §12.7 | T53 |
| Android 13+ bildirim izni akışı | §5.4 | T11/T39 |
| Mağaza komisyon/harici ödeme koşulları; Steam/Play AI beyan alanları; IARC | §6.8, §9.8.3 | T20 |
| ARPU/eCPM Türkiye verisi (bulunamadı); bölgesel fiyat basamakları | §6.5 | T11 |
| Makam/koma sayıları (müzik uzmanıyla); örnek kütüphane lisansları | §11.3.2, §11.6 | T51/T52 |
| İstanbul gerçeklerinde **◐** işaretli maddeler (sur uzunlukları, zincir uçları); yerleşimlerin gerçek bağıl konumları | §9.10.3, §9.10.9 | T57 |
| Fotosensitif eşik (WCAG "üç yanıp sönme") — yıldırım efekti | §9.6.6 | T43 |
| Stardew'un ekran piksel ölçeği ifadesi | §9.9.1 | — |

### 15.4 Hesaplar ve betikler (hepsi `docs/calc/` altında; yeniden çalıştırılabilir)

> **Kural:** bu raporda "kendi betiklerimle hesapladım" denen her sayı, aşağıdaki betiklerden biriyle **paketteki gerçek dosyalardan** çıkarıldı. Betikler **salt okunurdur** (kaynak dosyaları değiştirmez; yalnız `out/` benzeri bir klasöre yazar). Çalıştırma: `python3 -I docs/calc/<betik>.py <argümanlar>`; gereksinim: **Python 3.10+, Pillow, numpy** (`font_*.py` için ayrıca **fontTools**). Girdi olarak, devir paketinin açılmış hâli (`idle_anatolia/…`) kullanıldı; yollar argümandır. Ham çıktılar `docs/data/` altındadır (`set_audit.csv`, `set_audit.json`, `map_lint_proto.txt`, `anatolia_sun.json`).

| Betik | Ne hesaplar / üretir | Argümanlar | Kullanıldığı yer |
|---|---|---|---|
| `contrast.py` | WCAG 2.x kontrast oranı: paletteki ve widget kodundaki renk çiftleri (toast metni, etiketler) | — | §8.3-B, U-06 |
| `design_calcs.py` | Gerçek XP/sn ÷ madencilik merdiveni oranları (toplama/zanaat/anomali); **★ zaman çizgisi** (harcama ↔ eşik okuması, gün); nadir eşya beklenen süresi E[T] | `<content/core>` | §4.3, §4.6.1, §4.8 |
| `econ.py` | Eylem başına XP/sn ve ham satış geliri (Akçe/sa) tablosu | `<content/core>` | B-11 (§2.2), §4.4 |
| `pacing.py` | XP tablosu (`45·1,112^(L−2)`, 15 M'a normalize) ve madencilik eğrisi: seviye başına XP/sn, saniye/seviye, kümülatif saat, tier blokları, seviye atlama aralıkları, tek beceri gün sayısı, Miras çarpanıyla yeniden-seviye süresi | — | B-02, B-06 (§2.2), §4.2, §4.9 |
| `pity2.py` | Birleşik soft-pity önerisi ↔ düz olasılık Monte Carlo karşılaştırması (ortalama, p50/p90/p99 süre) | — | A-11, §4.8 |
| `story_extract.py` | `story_quest_models.dart`'taki `LivingStoryStep` alanlarını (kimlik, seviye bandı, metin) JSON satırlarına çıkarır; hikâye sayımları bundan | `<story_quest_models.dart>` | §7.1 (E-serisi) |
| `font_cov.py` | `PixelifySans.ttf` glif kapsamı (Türkçe harfler, semboller) ve kaynakta sembol kullanım sayımı | `<ttf> <lib/ glob>` | U-03 (§8.3-C) |
| `font_grid.py` | Yazı tipinin gerçek çizim ızgarası (kontur koordinatlarının OBEB'i, ayrık x/y değerleri, `capHeight`/`xHeight`) | `<ttf>` | U-05 (§8.3-A) |
| `img_palette.py` | Kategori başına benzersiz renk (medyan/min/maks) ve ANATOLIA-32 ile tam eşleşen piksel yüzdesi | `<imgdir> <GORSEL-REHBER.md>` | §9.2.1 |
| `palette_gap.py` | A3 vurgu renklerinin ANATOLIA-32'ye uzaklığı (ΔE76) ve palet dışı renk kümeleri | `<GORSEL-REHBER.md> <imgdir> <anatolia_palette.dart>` | §9.2.1 |
| `palette_merge.py` | A3 (22 sabit) ∪ ANATOLIA-32 birleşimi, ΔE ≤ eşik tekilleştirme (→ 46 renk) | `<GORSEL-REHBER.md> <anatolia_palette.dart> [eşik]` | §9.2.2 |
| `palette_extend.py` | Renk sayısı dağılımı + **16 boşluk doldurucu** renk (OKLab, gamut denetimli) | `<imgdir>` | §9.2.2 |
| `palette_coverage.py` | ANATOLIA-32 ↔ birleşik-46 ↔ önerilen-62 palet kapsaması (piksel payı) | `<GORSEL-REHBER.md> <anatolia_palette.dart> <imgdir>` | §9.2.2 |
| `native_grid.py` | Yerli piksel ızgarası algılama (blok boyutu ve skor) | `<imgdir>` | §9.2.3 |
| `orphan_metric.py` | Yetim piksel oranı (4 komşusundan hepsinden farklı piksel) | `<GORSEL-REHBER.md> <anatolia_palette.dart> <imgdir>` | §9.2.3–§9.2.5 |
| `palette_snap.py` | Palet kilidi simülasyonu, ışık yönü ve dış çizgi sezgisel ölçümleri | `<GORSEL-REHBER.md> <imgdir>` | §9.2.4 |
| `pixelize_trial.py` | "Adım C" deneyi: kutu örnekleme + palet kilidi ile pikselleştirme | `<GORSEL-REHBER.md> <anatolia_palette.dart> <imgdir> <çıktı.png>` | §9.2.5 |
| `region_ext.py` | Bölge/DLC palet uzantıları (OKLCH → sRGB, gamut denetimli) | — | §9.7.2 |
| `set_audit.py` | **Set bütünlüğü denetimi:** dosya başına boyut, renk sayısı, ızgara, arka plan türü, yetim piksel, dış çizgi; kategori özetleri; aykırılar (CSV + JSON) | `<imgdir> <outdir>` | §9.9.2, §9.9.7 (**T54'ün çekirdeği**) |
| `set_sheets.py` | Set denetimi için kontak sayfaları (Şekil 9.9-1…3) | `<imgdir> <set_audit.csv> <outdir>` | §9.9.2 |
| `map_contact_sheet.py` | 16 harita dosyasının kontak sayfası | `<imgdir> <çıktı.png>` | Şekil 9.10-1 |
| `map_lint_proto.py` | **Harita linter prototipi:** su bileşenleri (kapalı/açık), düğüm-su çakışması, kenar bandı vb. | `<imgdir> <regions_world.json> [outdir]` | §9.10.2 (ML kuralları; **T57'nin prototipi**) |
| `map_water_figure.py` | Su bileşenlerini renklendirir (kenara değen = deniz/nehir, kapalı ≥ 400 px = kırmızı) | `<map.png> <çıktı.png>` | Şekil 9.10-3 |
| `map_overlay.py` | Düğüm dokunma alanlarını harita üstüne çizer + su bileşen haritası | `<imgdir> <regions_world.json> <outdir>` | Şekil 9.10-6 |
| `map_pixelize_trial.py` | Boyalı haritayı ÷2/÷3 küçültür, ANATOLIA-SUN palete oturtur (iz-altlık denemesi) | `<p09a.md> <map.png> <çıktı.png>` | §9.10.5 |
| `size_budget.py` | İ sınıfı PNG'ler için boyut bütçesi: PNG optimize ↔ WebP kayıpsız ↔ WebP kayıplı | `<imgdir>` | §12.6 (C-13) |
| `webp_psnr.py` | Kayıplı WebP (q85/q90) PSNR örnekleri | `<imgdir>` | §12.6 |
| `backlog_check.py` | **T01…T58 denetimi:** §14.2 tablosundan her işin tek tanımını, bağımlılıkların varlığını, döngü olmadığını, "Dalga" sütununun doğruluğunu denetler; kritik yolları ve toplam süreyi yeniden hesaplar | `<rapor.md>` | §14.2, §14.3 |
| `gen_palette_json.py` | `anatolia_sun.json`'u rapor tablolarından (§9.2.2, §9.7.2) üretir ve sayıları denetler (62 renk, uzantı ≤ 8) | `<rapor.md> <çıktı.json>` | §15.7 |
| `report_check.py` | **Raporun yapısal denetimi:** çapalar ve içindekiler, `§x.y` başvuruları, tablo sütun sayıları, `json` blokları, görsel/yerel dosya bağlantıları, kimlik aralıkları (A-, B-, … T##), yer tutucu ve kişisel bilgi taraması. Raporu düzenledikten sonra çalıştır | `<rapor.md> [<docs_kökü>]` | §15.9.4 |
| `detail_index.py`, `pixel_density_probe.py` | **Denendi, rapora alınmadı:** "detay yoğunluğu" ve "görünür piksel boyutu" ölçüleri kategori içindeki iri/ince farkı ayırt etmedi (§9.9.9) | `<imgdir> …` | — |

> **Girdileri betiğin içinde olanlar:** `pacing.py` (madencilik merdiveni: Lv/süre/XP satırları), `contrast.py` (renk çiftleri) ve `region_ext.py` (OKLCH parametreleri) girdilerini **dosyadan okumaz; elle aktarılmış sabitlerle** çalışır; `pity2.py` bir **model önerisidir** (paket verisi değil). Paket değişirse bu sabitler elle güncellenmelidir. `design_calcs.py` ve `econ.py` ise `content/core` JSON'unu **canlı** okur.

**Başlıca sayısal sonuçların kaynağı (özet):** madencilik 111,5 ↔ 232,3 sa → `pacing.py`; tier tablosu ve 3–20× zanaat XP oranı → `design_calcs.py`; altın/saat ve işleme katma değeri → `econ.py`; 242 PNG renk/ızgara/çizgi → `img_palette.py`, `native_grid.py`, `palette_snap.py`; kategori ölçümleri (tuval, benzersiz renk, düz piksel oranı, benek, dış çizgi) → `set_audit.py` — **"14 lehçe" sayımı** bu ölçümlerden ve gözle **elle gruplanmış bir yargıdır** (kümeleme betiği yoktur); 1.563 pikselik kapalı su bileşeni → `map_lint_proto.py`; WebP −%85 → `size_budget.py`; glif ve kontrast → `font_cov.py`, `contrast.py`.

### 15.5 AI görsel istem önekleri (T47) — **taslak üretimi içindir, yayın içindir değil**

> **Kurallar:** (1) Çıktı **taslaktır**: `pixelize` + 3×3 çoğunluk süzgeci + palet kilidi + **insan rötuşu** olmadan `assets/`'e girmez (§9.8.1). (2) İstemde **başka bir oyunun/sanatçının adı geçmez** ("X tarzında" yasak, §9.8.3). (3) Her üretim `provenance.json`'a yazılır (araç, sürüm, **tam istem**, tarih, rötuş evet/hayır). (4) İstemler **İngilizce**dir (görüntü modelleri için daha kararlı); köşeli parantezler doldurulur. (5) AI'dan **çok kareli animasyon** ve **harita** üretilmez (§10.11, §9.10.5).

**Ortak önek (hepsinin başına):**

```text
Pixel art, hard pixel edges, no anti-aliasing, no gradients, no blur, no dithering unless stated,
limited palette (warm honey-wood browns, ivory, saffron, pomegranate red, olive green, turquoise, cobalt),
1-pixel dark brown outline (#2E160B), flat colour clusters at least 2x2 pixels,
light from the top-left, three tones plus one accent per material, no text, no watermark.
```

| Varlık | İstem gövdesi (ortak önekten sonra) | Not |
|---|---|---|
| **Portre (büyük, P)** | `bust portrait, front three-quarter view, large head, short neck, broad shoulders, big expressive [EYE_TEMPLATE] eyes, [EXPRESSION], [AGE] [ROLE] wearing [CLOTHING WITH 2-COLOUR STRIPE PATTERN], plain solid [REGION_RAMP_COLOUR] background, native resolution 64x64 pixels look` | Göz şablonu 5'ten biri (§9.9.5); **arka plan tek düz renk**; sonra yüz kitine oturt |
| **İkon** | `single [OBJECT] item icon centered, transparent background, 32x32 pixel grid look, 4 to 8 colours, no shadow` | Çizgi **dış** siluet; iç çizgi yok |
| **Düşman (64/96)** | `front-facing battle sprite of [CREATURE], readable silhouette, 3/4 view, native 64x64 pixels look, transparent background, no glow` | Karelere elle bölünür (§10.4) |
| **Karakter pozu (referans)** | `character [ROLE] [POSE] reference, side view, 32x48 pixels look, transparent background` | **Yalnız referans poz**; kareler elle/araçla; tutarlılık için AI'ya güvenme |
| **Sahne alt-boyası** | `[LOCATION] scene, side view with distinct sky, far, mid and near layers, [PHASE: day/dusk/night] lighting, 192x96 pixel grid look, at most 40 colours, Bayer 2x2 dithering allowed only in the sky, no characters` | Gündüz paletiyle; faz LUT'la üretilir (§9.6); **tek ana ışık** |
| **Sprite/VFX** | `[EFFECT] sprite sheet, [N] frames, transparent background, palette-only colours` | Kare düzeni elle |

**Yasak istem kalıpları:** "in the style of [oyun/sanatçı]" · "photorealistic", "soft shading", "glow", "bloom", "cinematic lighting" · "text/lettering" · gerçek kişi adı · gerçek yapının birebir kopyası (örn. belirli bir minarenin birebir çizimi) — mimari **stilize** edilir (§9.7.2).

**Tutarlılık hileleri [Ö]:** (a) aynı oturumda aynı **çıpa görselini referans** ver (T54); (b) tek seferde **set olarak** iste (3–4 karakter yan yana), sonra böl; (c) sonuçta her karakterin gözünü/ağzını **şablon kütüphanesinden** değiştir (§9.9.5); (d) üretimden hemen sonra `set_audit` ile çıpaya göre ölç.

### 15.6 Teknik ve tasarım terimleri sözlüğü

*(Oyun içi terimler — Akçe, Miras, Mühür, Kâhya, Sancak… — §1.11'dedir.)*

| Terim | Anlamı | Bölüm |
|---|---|---|
| **A3 / ANATOLIA-SUN-64** | Mevcut sanat çıpası "Bal-Ahşap & Fildişi"; önerilen tek palet (62 renk + 2 yuva) | §9.2.2 |
| **P / İ sınıfı** | P = gerçek piksel sanat (palet kilitli, tam sayı ölçek); İ = illüstrasyon (çok renkli, piksel görünümlü) | §9.3 |
| **Tek Dünya (A′)** | Her varlığın tek piksel ölçeğinde çizildiği hedef: portre/düşman/ikon/harita aynı ızgara | §9.9.4 |
| **Set bütünlüğü** | Tüm varlıkların aynı kural kümesinin ürünü görünmesi (piksel boyutu, palet, çizgi, ışık, oran, yüz dili, arka plan, malzeme) | §9.9 |
| **Mixel** | Aynı görüntüde farklı büyüklükte piksellerin karışması — "amatör" hissinin en yaygın kaynağı | §9.9.1 |
| **NN (en yakın komşu)** | Örnekleme türü: yeniden boyutlandırırken piksel kopyalar; tam sayı olmayan ölçekte titreme üretir | §9.3.3 |
| **dp / DPR** | Cihazdan bağımsız piksel / cihaz piksel oranı; "1 sanat pikseli ≈ 2 dp" kuralı | §9.3.3 |
| **Sel-out** | Dış çizgiyi tek koyu renk yerine bölgesel (seçici) koyu tonla çizme | §9.5.1 |
| **Dithering / Bayer** | Sınırlı paletle ara ton izlenimi veren desenli piksel dağılımı; Bayer = düzenli matris | §9.5.3 |
| **LUT** | Renk eşleme tablosu; palet korunarak faz/mevsim görünümü üretmek için | §9.6.3 |
| **9-slice** | Köşeleri sabit, kenarları esneyen kutu sprite'ı (çerçeve/panel) | §8.8.2 |
| **Paper-doll (katmanlı karakter)** | Gövde + giysi + saç katmanlarının üst üste çizildiği karakter sistemi | §10.5 |
| **Aseprite / sprite sheet / manifest** | Piksel animasyon aracı / kareleri tek görselde toplayan atlas / kare ve süre bilgisi | §10.6 |
| **Hit-stop / hayalet bar** | Vuruşta kısa duraklama / hasarda gecikmeli azalan can çubuğu ("juice") | §10.7 |
| **Tiled / TMJ / Wang karoları** | Harita editörü / JSON harita biçimi / kenar-köşe eşleşmeli otomatik karo kümeleri | §9.10.6 |
| **HK / ML / HB** | Harita kuralları / makinece denetimleri / harita bulguları | §9.10 |
| **ΔE76 / OKLab** | CIELAB renk farkı (≈ 2,3 sezilir; ≈ 10 yakın ton; > 20 başka renk) / algısal renk uzayı | §9.2 |
| **WCAG** | Web erişilebilirlik ölçütleri (metin kontrastı ≥ 4,5:1) | §8.11 |
| **`tick(dt)` / `SeededRng`** | Motorun deterministik zaman adımı / tohumlu rastgele sayı üreteci | §1.9, §12.1 |
| **Soft pity** | Başarısız denemelerle nadir şansı kademeli artıran "kötü şans koruması" | §4.8 |
| **Prestij / Miras** | Sıfırlama karşılığı kalıcı güç/para birimi mekaniği | §4.6 |
| **FTUE** | İlk kullanıcı deneyimi (ilk 10 dakika/ilk oturum) | §5.2 |
| **D1 / D7 / D30** | Kurulumdan 1/7/30 gün sonra geri dönen oyuncu oranı | §3.3, §5.8 |
| **UA / ARPDAU / eCPM** | Kullanıcı kazanımı / günlük aktif kullanıcı başına gelir / bin gösterim başına reklam geliri | §6 |
| **Entitlement** | Satın alma hakkı (Mühür/DLC sahipliği); mağaza hesabına bağlı, Restore edilebilir | §7.8.8 |
| **Ad alanı (namespace)** | Paket kimliklerinin çakışmasını önleyen önek (`dlc_<id>/…`) | §7.8.4 |
| **Kanca (hook)** | DLC'nin ana oyuna bağlandığı tanımlı nokta (yedi tür) | §7.8.5 |
| **Golden test** | Çıktının önceden onaylı bir referansla birebir karşılaştırıldığı test | §12.5 |
| **`provenance.json`** | Varlığın nereden/nasıl üretildiğini (araç, istem, tarih, lisans, rötuş) kaydeden dosya | §9.8.2 |
| **Tofu** | Yazı tipinde bulunmayan glifin yerine çıkan kutucuk | U-03 |

### 15.7 `anatolia_sun.json` — önerilen tek palet dosyası (T12)

> **Üretim:** bu blok, §9.2.2 tablosundan ve §9.7.2'deki uzantılardan **betikle üretilmiş** ve denetlenmiştir (`gen_palette_json.py`: 62 renk, benzersiz, uzantı kümesi ≤ 8). Gerçek dosya `docs/data/anatolia_sun.json`'dadır. **Tek doğruluk kaynağı** bu dosya olmalı; Dart sabitleri ve belge tabloları ondan üretilir (T12). 2 rezerv yuva boştur (ileride tek tek, sürüm artışıyla doldurulur).

```json
{
  "name": "ANATOLIA-SUN-64",
  "version": 1,
  "outline": "#2E160B",
  "outline_deep": "#1A120E",
  "ramps": {
    "NOTR": ["#1A120E", "#171D2E"],
    "AHSAP": ["#2E160B", "#5E3219", "#8B5228", "#B87032", "#D99245"],
    "AHSAP_SONUK": ["#5C3B28", "#8C5E3C"],
    "KIZIL_TOPRAK": ["#6E3224", "#A64B32", "#CE7556"],
    "SAFRAN": ["#9E6B18", "#A86414", "#E59B24", "#F2C94C", "#FFCC29"],
    "PARSOMEN": ["#C2A878", "#E3CEA0", "#F9EED2", "#FFF9EB"],
    "ZEYTIN": ["#2D4722", "#4F772D", "#84A94B", "#B4C86F"],
    "ZUMRUT": ["#137A3B", "#22B85B", "#47B342"],
    "NAR": ["#6B191C", "#A82B2B", "#D95B52", "#EB4E4E"],
    "ATES": ["#E5692E"],
    "TURKUAZ": ["#124559", "#1F6E8C", "#197A8C", "#4EA8B8", "#2DB6C9", "#A4E9F5"],
    "KOBALT": ["#0E3584", "#2572D1", "#75B7F0"],
    "MOR": ["#3E2347", "#5D2A73", "#734280", "#9C52B8", "#A975B8"],
    "CELIK": ["#3F4852", "#7D8B99", "#A8B5C2"],
    "CILT_ACIK": ["#C09284", "#E2BBA4", "#F7DCC3"],
    "CILT_BUGDAY": ["#A67556", "#D4A37E", "#ECC6A6"],
    "CILT_BAL_KAHVE": ["#72412E", "#9E6444", "#C68D62"],
    "CILT_KOYU": ["#45231C", "#6A3C2C", "#925D42"]
  },
  "reserved_slots": 2,
  "region_ext": {
    "akdeniz": ["#F78CA7"],
    "dlc_karadeniz": ["#A2BEBD", "#6A8E8E", "#1B5A3E", "#043127", "#4A585E"],
    "dlc_sahmaran": ["#179765", "#074631", "#87E3C4", "#A2CE72", "#3B2A1C"],
    "dlc_istanbul": ["#02353A", "#798898", "#3B5876", "#3C434D"],
    "dlc_krater": ["#2B2E36", "#595D69", "#1AD1D1", "#C3F3EF", "#903129", "#41305E"]
  },
  "rules": {
    "max_region_ext": 8,
    "max_colors_per_scene": 40
  }
}
```

### 15.8 Kaynakça (web kaynakları)

Raporun gövdesinde her web kaynaklı iddia satır içi bağlantıyla verildi; bu liste onların **tekilleştirilmiş dökümüdür** (155 benzersiz bağlantı, 215 kullanım; 102 farklı ana makine). Amaç, arkadaşının "bu sayıyı nereden aldın?" sorusuna tek yerden bakabilmesi ve **kaynakların kalitesini tek bakışta görebilmesidir**: listede resmî belge de var, satıcı blogu da var — bunlar aynı ağırlıkta değildir.

| Sınıf | Anlamı | Benzersiz bağlantı |
|---|---|---:|
| **R** | resmî belge / standart / mağaza sayfası / mevzuat | 37 |
| **A** | akademik / tez / kurum raporu | 6 |
| **E** | ansiklopedi / genel başvuru | 15 |
| **S** | sektör basını / analiz yazısı | 33 |
| **T** | topluluk, forum, wiki, geliştirici blogu, sanatçı öğreticisi | 38 |
| **V** | satıcı / pazarlama / SEO blogu (düşük güven; yön gösterici) | 20 |
| **K** | kültür / tarih / seyahat | 6 |
| | **Toplam** | **155** |

> Sınıflandırma **yalnız alan adına** bakılarak yapıldı **[Ö]**; bir sayfanın içeriğinin doğruluğu hakkında hüküm değildir. Aynı sayfa birden çok bölümde kullanıldıysa, ilk geçtiği bölümde listelenir ve yanında "↔ §n" ile diğer bölümler yazılır.

#### §3 — Tür analizi, rakipler ve pazar (20 yeni kaynak)

- **V** · [AppMagic — Idle Games in 2026](https://appmagic.rocks/research/idle-steam-games-2026) — `appmagic.rocks` · _idle steam games 2026_  ↔ §6
- **S** · [A.V. Club — Asbury Pines](https://avclub.com/game-theory-asbury-pines-best-written-idle-game) — `avclub.com` · _game theory asbury pines best written idle game_  ↔ §7
- **S** · [Game Developer](https://www.gamedeveloper.com/press-release/melvor-idle-throne-of-the-herald-dlc-launches-today) — `gamedeveloper.com` · _melvor idle throne of the herald dlc launches today_  ↔ §6, §7
- **S** · [148Apps (148apps.com)](https://www.148apps.com/news/melvor-idle-releases-its-first-paid-dlc-throne-of-the-herald-along-with-highly-anticipated-new-skill) — `148apps.com` · _melvor idle releases its first paid dlc throne of the herald alo…_
- **T** · [SteamDB paketi](https://steamdb.info/bundle/30301) — `steamdb.info`  ↔ §6, §7
- **T** · [fan wiki (thegameswiki.com)](https://thegameswiki.com/melvor-idle-2/wiki/pricing-and-monetization) — `thegameswiki.com` · _pricing and monetization_
- **V** · [gamebrain](https://gamebrain.co/game/idleon) — `gamebrain.co` · _idleon_
- **R** · [App Store](https://apps.apple.com/us/app/idle-clans/id6449681174) — `apps.apple.com` · _idle clans_  ↔ §6
- **S** · [PocketGamer.biz](https://www.pocketgamer.biz/deconstructing-a-100m-idle-game-what-5-years-of-gold-and-goblins-reveals-about-live-ops-and-retention/) — `pocketgamer.biz` · _deconstructing a 100m idle game what 5 years of gold and goblins…_  ↔ §4
- **S** · [Pecorella III](https://gamedeveloper.com/design/the-math-of-idle-games-part-iii) — `gamedeveloper.com` · _the math of idle games part iii_  ↔ §4
- **T** · [Friendship](https://stardewvalleywiki.com/Friendship) — `stardewvalleywiki.com`  ↔ §7
- **T** · [hediyeler](https://stardewvalleywiki.com/Gifts) — `stardewvalleywiki.com`  ↔ §7
- **S** · [Game Developer](https://www.gamedeveloper.com/programming/graveyard-keeper-how-the-graphics-effects-are-made) — `gamedeveloper.com` · _graveyard keeper how the graphics effects are made_  ↔ §9
- **S** · [Mobidictum/AppMagic](https://mobidictum.com/appmagic-turkiye-mobile-gaming-landscape-2026/) — `mobidictum.com` · _appmagic turkiye mobile gaming landscape 2026_  ↔ §6
- **S** · [gamedev.net](https://gamedev.net/news/turkiyes-domestic-mobile-revenue-grew-6-to-347m-in-2025-r3836/) — `gamedev.net` · _turkiyes domestic mobile revenue grew 6 to 347m in 2025 r3836_  ↔ §6
- **S** · [Adjust/GameDev Reports](https://gamedevreports.substack.com/p/adjust-the-mobile-market-of-turkiye) — `gamedevreports.substack.com` · _adjust the mobile market of turkiye_  ↔ §6
- **S** · [2026 özeti](https://gamedevreports.substack.com/p/gameanalytics-mobile-and-pc-game) — `gamedevreports.substack.com` · _gameanalytics mobile and pc game_
- **S** · [2025 raporu](https://gamedevreports.substack.com/p/gameanalytics-mobile-gaming-benchmarks) — `gamedevreports.substack.com` · _gameanalytics mobile gaming benchmarks_
- **V** · [Playio (blog.playio.co)](https://blog.playio.co/retention-by-game-genre) — `blog.playio.co` · _retention by game genre_
- **S** · [blog, tarihsiz/kaynaksız sayılar → yön göstericidir](https://www.gameanalytics.com/blog/how-to-keep-players-engaged-and-coming-back-to-your-idle-game) — `gameanalytics.com` · _how to keep players engaged and coming back to your idle game_  ↔ §5

#### §4 — Ekonomi, seviye/ilerleme, beceri ağacı, prestij, duvarlar (8 yeni kaynak)

- **S** · [Pecorella, Kısım I](https://gamedeveloper.com/design/the-math-of-idle-games-part-i) — `gamedeveloper.com` · _the math of idle games part i_
- **S** · [Kısım II (gamedeveloper.com)](https://gamedeveloper.com/disciplines/the-math-of-idle-games-part-ii) — `gamedeveloper.com` · _the math of idle games part ii_
- **S** · [Padinha, Game Developer, 9 Tem 2020](https://gamedeveloper.com/design/balancing-tips-how-we-managed-math-on-idle-idol) — `gamedeveloper.com` · _balancing tips how we managed math on idle idol_  ↔ §5
- **T** · [wiki (wiki.melvoridle.com)](https://wiki.melvoridle.com/w/Mastery_pool) — `wiki.melvoridle.com` · _Mastery pool_
- **V** · [rehber (gameslikefinder.com)](https://gameslikefinder.com/article/idleon-legend-talents-guide/) — `gameslikefinder.com` · _idleon legend talents guide_
- **T** · [simya (digitaltq.com)](https://www.digitaltq.com/wiki/idleon/alchemy) — `digitaltq.com` · _alchemy_
- **V** · [öğrenci wiki'si](https://github-wiki-see.page/m/uchicago-cs/chiventure/wiki/Skill-Trees-~-Components-of-Exemplary-Skill-Trees) — `github-wiki-see.page` · _Skill Trees ~ Components of Exemplary Skill Trees_
- **T** · [Doomscroll 2077 yapım notu](https://dev.to/tanishpaul1106/aura-data-and-prestige-designing-the-economy-of-doomscroll-2077-293f) — `dev.to` · _aura data and prestige designing the economy of doomscroll 2077 …_

#### §5 — Oyuncuyu bağlama, elde tutma, "keyif" teknikleri ve süre uzatma (9 yeni kaynak)

- **V** · [Wayline (wayline.io)](https://www.wayline.io/blog/ux-game-tutorials-player-retention) — `wayline.io` · _ux game tutorials player retention_
- **V** · [Unity FTUE rehberi](https://unity.com/how-to/10-first-time-user-experience-tips-games) — `unity.com` · _10 first time user experience tips games_
- **S** · [PocketGamer.biz FTUE örneği](https://www.pocketgamer.biz/first-impressions-count-creating-the-ultimate-first-time-user-experience) — `pocketgamer.biz` · _first impressions count creating the ultimate first time user ex…_
- **A** · [Niknejad ve ark., 2024, arXiv — arama özeti](https://arxiv.org/abs/2412.05039) — `arxiv.org`  ↔ §6
- **A** · [Viyana tezi, ön bulgu](https://utheses-gateway.univie.ac.at/api/document/get/file/73970) — `utheses-gateway.univie.ac.at`  ↔ §6
- **S** · [örnek yorum](https://nerdbot.com/2026/08/18/the-psychology-behind-daily-rewards-in-video-games/) — `nerdbot.com` · _the psychology behind daily rewards in video games_
- **T** · [itch.io yazısı](https://itch.io/blog/1059831/making-a-game-feel-juicy-with-simple-effects) — `itch.io` · _making a game feel juicy with simple effects_
- **T** · [Godot öğreticisi](https://dev.to/saltmire/godot-4-screen-shake-and-hit-stop-in-one-script-11eh) — `dev.to` · _godot 4 screen shake and hit stop in one script 11eh_  ↔ §10
- **R** · [GameMaker belgesi](https://developer.amazon.com/docs/gamemaker/juicing-your-movements.html) — `developer.amazon.com` · _juicing your movements_

#### §6 — Para kazanma ve satın alıma yönlendirme (7 yeni kaynak)

- **V** · [ironSource/is.com rehberi](https://is.com/?p=58444) — `is.com`
- **R** · [CrazyGames](https://docs.crazygames.com/resources/rewarded-ads-deep-dive/) — `docs.crazygames.com` · _rewarded ads deep dive_
- **R** · [Unity (docs.unity3d.com)](https://docs.unity3d.com/Packages/com.unity.ads@3.6/manual/MonetizationResourcesBestPracticesAds.html) — `docs.unity3d.com` · _MonetizationResourcesBestPracticesAds_
- **R** · [CrazyGames, idle monetizasyonu](https://docs.crazygames.com/resources/monetizing-midcore-idle/) — `docs.crazygames.com` · _monetizing midcore idle_
- **V** · [PDF (appmagic.rocks)](https://appmagic.rocks/files/view/upload/Reports/Turkiye_Mobile_Gaming_Landscape_2026.pdf) — `appmagic.rocks` · _Turkiye Mobile Gaming Landscape 2026_
- **R** · [karar (law.justia.com)](https://law.justia.com/cases/federal/appellate-courts/ca9/25-2935/25-2935-2025-12-11.html) — `law.justia.com`
- **S** · [hukuk özeti](https://www.legal500.com/intelligence/united-states/media-telecoms-it-entertainment/update-your-app-external-purchase-developments-for-apple-google) — `legal500.com` · _update your app external purchase developments for apple google_

#### §7 — Hikâye, görev, bölüm kurma ve DLC sistemi (14 yeni kaynak)

- **E** · [Wikipedia — Incremental game](https://www.wikipedia.org/wiki/Idle_game) — `wikipedia.org` · _Idle game_
- **E** · [TV Tropes](https://tvtropes.org/pmwiki/pmwiki.php/Main/IdleGame) — `tvtropes.org` · _IdleGame_
- **S** · [Game Developer](https://www.gamedeveloper.com/design/designing-side-quests-study-these-7-games-and-some-chris-avellone-pointers-) — `gamedeveloper.com` · _designing side quests study these 7 games and some chris avellon…_
- **S** · [GamesRadar](https://www.gamesradar.com/greedfall-is-the-rpg-that-shows-exactly-what-happens-when-you-get-rid-of-fetch-quests-and-let-story-shine) — `gamesradar.com` · _greedfall is the rpg that shows exactly what happens when you ge…_
- **S** · [Yahoo/özet yazı](https://malaysia.news.yahoo.com/why-wont-fetch-quests-die-234432459.html) — `malaysia.news.yahoo.com` · _why wont fetch quests die 234432459_
- **T** · [Game Design Skills — görev türleri](https://gamedesignskills.com/game-design/game-quest-types/) — `gamedesignskills.com` · _game quest types_
- **A** · [Fallout: Cascadia](https://mason.gmu.edu/~avalbuen/cascadianarrativedesign.pdf) — `mason.gmu.edu` · _cascadianarrativedesign_
- **R** · [jenny (pub.dev)](https://pub.dev/packages/jenny) — `pub.dev`
- **R** · [flame_jenny](https://pub.dev/packages/flame_jenny) — `pub.dev` · _flame jenny_
- **R** · [fledge_yarn](https://pub.dev/packages/fledge_yarn) — `pub.dev` · _fledge yarn_
- **R** · [belge (docs.flutter.dev)](https://docs.flutter.dev/perf/deferred-components) — `docs.flutter.dev` · _deferred components_
- **R** · [wiki (flutter.googlesource.com)](https://flutter.googlesource.com/mirrors/flutter/+/a1a33e63b911bfe0b58dc1b2710f6eddb2cb6e4e/docs/unsorted_wiki/Deferred-Components.md) — `flutter.googlesource.com` · _Deferred Components_
- **R** · [asset_delivery](https://pub.dev/packages/asset_delivery) — `pub.dev` · _asset delivery_
- **R** · [store_asset_packs](https://pub.dev/packages/store_asset_packs) — `pub.dev` · _store asset packs_

#### §8 — Menü tasarımı, geçişler, UI/UX (21 yeni kaynak)

- **R** · [Dart API (api.dart.dev)](https://api.dart.dev/dart-core/String/toUpperCase.html) — `api.dart.dev` · _toUpperCase_
- **T** · [topluluk kaynakları](https://forum.godotengine.org/t/why-pixel-font-blurry-godot-4/735) — `forum.godotengine.org` · _why pixel font blurry godot 4_
- **T** · [ImGui tartışması](https://www.github.com/ocornut/imgui/issues/7433) — `github.com`
- **R** · [Android erişilebilirlik](https://support.google.com/accessibility/android/answer/7101858) — `support.google.com`
- **R** · [W3C (w3.org)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) — `w3.org` · _target size minimum_
- **R** · [GAG (gameaccessibilityguidelines.com)](https://gameaccessibilityguidelines.com/?p=3102) — `gameaccessibilityguidelines.com`
- **V** · [Unity özeti](https://unity.com/blog/video-game-accessibility-basics) — `unity.com` · _video game accessibility basics_
- **R** · [Flutter (api.flutter.dev)](https://api.flutter.dev/flutter/widgets/PopScope-class.html) — `api.flutter.dev` · _PopScope class_
- **R** · [predictive back](https://docs.flutter.dev/platform-integration/android/predictive-back) — `docs.flutter.dev`
- **R** · [commit (flutter.googlesource.com)](https://flutter.googlesource.com/mirrors/packages/+/refs/tags/go_router-v7.1.0%5E%21/) — `flutter.googlesource.com` · _go router v7.1.0^!_
- **T** · [örnek anlatım](https://codewithandrea.com/articles/flutter-bottom-navigation-bar-nested-routes-gorouter) — `codewithandrea.com` · _flutter bottom navigation bar nested routes gorouter_
- **R** · [nine_scaling_image](https://pub.dev/packages/nine_scaling_image) — `pub.dev` · _nine scaling image_
- **R** · [kaynak (dart.googlesource.com)](https://dart.googlesource.com/i18n/+/HEAD/pkgs/intl4x/lib/src/case_mapping/case_mapping.dart) — `dart.googlesource.com` · _case mapping.dart_
- **R** · [animations](https://pub.dev/packages/animations) — `pub.dev`
- **R** · [Flutter fragment shader belgesi](https://docs.flutter.dev/ui/design/graphics/fragment-shaders) — `docs.flutter.dev` · _fragment shaders_  ↔ §9
- **S** · [PocketGamer.biz](https://www.pocketgamer.biz/egg-inc-idle-games-gold-standard/) — `pocketgamer.biz` · _egg inc idle games gold standard_
- **T** · [wiki (stardewvalleywiki.com)](https://stardewvalleywiki.com/Player_Menu) — `stardewvalleywiki.com` · _Player Menu_
- **S** · [GCAP 2017 özeti](https://gcap2017.sched.com/event/2961e59bb5e8bad84ff6c38cb3ed290c) — `gcap2017.sched.com`
- **V** · [Mind Studios](https://themindstudios.com/blog/idle-clicker-game-design-and-monetization) — `themindstudios.com` · _idle clicker game design and monetization_
- **V** · [Adjust (adjust.com)](https://www.adjust.com/blog/how-to-make-an-idle-game) — `adjust.com` · _how to make an idle game_
- **S** · [Smashing Magazine](https://www.smashingmagazine.com/2016/09/the-thumb-zone-designing-for-mobile-users) — `smashingmagazine.com` · _the thumb zone designing for mobile users_

#### §9 — Piksel sanat: stil kararı, çözünürlük, palet, ışık, gölge ve mekân (48 yeni kaynak)

- **T** · [Pixelblog #23](https://www.slynyrd.com/blog/2019/11/12/pixelblog-23-parallax-scrolling) — `slynyrd.com` · _pixelblog 23 parallax scrolling_
- **T** · [forum (forum.kirupa.com)](https://forum.kirupa.com/t/why-does-my-pixel-sprite-jitter-when-the-camera-follows-at-sub-pixel-speeds/680854) — `forum.kirupa.com` · _why does my pixel sprite jitter when the camera follows at sub p…_
- **R** · [Pixel Perfect Camera](https://docs.unity3d.com/Packages/com.unity.render-pipelines.universal@15.0/manual/2d-pixelperfect.html) — `docs.unity3d.com` · _2d pixelperfect_
- **T** · [Pixelblog #1](https://www.slynyrd.com/blog/2018/1/10/pixelblog-1-color-palettes) — `slynyrd.com` · _pixelblog 1 color palettes_
- **V** · [Adobe rehberi](https://www.adobe.com/uk/products/firefly/discover/pixel-art-colour-palette.html) — `adobe.com` · _pixel art colour palette_
- **T** · [Pixel Joint forum yanıtı](https://pixeljoint.com/forum/forum_posts.asp?TID=15138) — `pixeljoint.com`
- **T** · [Pixel Grimoire #4](https://medium.com/pixel-grimoire/how-to-start-making-pixel-art-4-f57f51dcfa02) — `medium.com` · _how to start making pixel art 4 f57f51dcfa02_
- **A** · [KU CREES (crees.ku.edu)](https://crees.ku.edu/iznik) — `crees.ku.edu`
- **E** · [Wikipedia](https://en.wikipedia.org/wiki/Iznik_pottery) — `en.wikipedia.org` · _Iznik pottery_
- **E** · [Wikipedia](https://en.wikipedia.org/wiki/HD-2D) — `en.wikipedia.org`
- **S** · [Unreal röportajı](https://www.unrealengine.com/en-us/developer-interviews/octopath-traveler-ii-builds-a-bigger-bolder-world-in-its-stunning-hd-2d-style) — `unrealengine.com` · _octopath traveler ii builds a bigger bolder world in its stunnin…_
- **T** · [Stardew Wiki NPC verisi](https://stardewvalleywiki.com/Modding:NPC_data) — `stardewvalleywiki.com` · _Modding:NPC data_
- **E** · [Wikipedia](https://en.wikipedia.org/wiki/Sultan_Han) — `en.wikipedia.org` · _Sultan Han_
- **K** · [UNESCO (whc.unesco.org)](https://whc.unesco.org/en/list/357/) — `whc.unesco.org`
- **K** · [UNESCO (whc.unesco.org)](https://whc.unesco.org/en/list/614/) — `whc.unesco.org`
- **E** · [Wikipedia](https://en.wikipedia.org/wiki/Elibelinde) — `en.wikipedia.org` · _Elibelinde_
- **K** · [kilim.com](https://www.kilim.com/kilim-wiki/kilim-motifs/fertility) — `kilim.com` · _fertility_
- **S** · [MobileSyrup](https://mobilesyrup.com/2023/09/11/sea-of-stars-level-design-sabotage-studio-thierry-boulanger-interview/) — `mobilesyrup.com` · _sea of stars level design sabotage studio thierry boulanger inte…_
- **T** · [GitHub (github.com)](https://github.com/unitycoder/LutLight2D) — `github.com` · _LutLight2D_
- **T** · [Tuts+ (code.tutsplus.com)](https://code.tutsplus.com/parallax-scrolling-a-simple-effective-way-to-add-depth-to-a-2d-game--cms-21510t) — `code.tutsplus.com` · _parallax scrolling a simple effective way to add depth to a 2d g…_
- **T** · [itch.io forumu](https://itch.io/post/13089129) — `itch.io`
- **E** · [Wikipedia](https://en.wikipedia.org/wiki/Red_Tower_(Alanya)) — `en.wikipedia.org` · _Red Tower (Alanya)_
- **K** · [Turkish Archaeo News](https://turkisharchaeonews.net/node/46) — `turkisharchaeonews.net`
- **K** · [UNESCO (whc.unesco.org)](https://whc.unesco.org/en/tentativelists/1406) — `whc.unesco.org`
- **K** · [Türk seyahat yazısı](https://turkishtravelblog.com/coppersmith-bazaar-gaziantep/) — `turkishtravelblog.com` · _coppersmith bazaar gaziantep_
- **A** · [akademik makale](https://dergipark.org.tr/tr/download/article-file/223402) — `dergipark.org.tr`
- **R** · [Copyright Office](https://www.copyright.gov/newsnet/2025/1060.html) — `copyright.gov`
- **R** · [Library of Congress blogu](https://blogs.loc.gov/copyright/2025/02/inside-the-copyright-offices-report-copyright-and-artificial-intelligence-part-2-copyrightability/) — `blogs.loc.gov` · _inside the copyright offices report copyright and artificial int…_
- **S** · [PC Gamer (pcgamer.com)](https://www.pcgamer.com/software/ai/steam-updates-ai-disclosure-form-to-specify-that-its-focused-on-ai-generated-content-that-is-consumed-by-players-not-efficiency-tools-used-behind-the-scenes/) — `pcgamer.com` · _steam updates ai disclosure form to specify that its focused on …_
- **S** · [GamingOnLinux](https://www.gamingonlinux.com/2026/01/valve-tweak-steam-ai-disclosure-form-for-developers-to-clarify-its-for-content-consumed-by-players) — `gamingonlinux.com` · _valve tweak steam ai disclosure form for developers to clarify i…_
- **T** · [Stardew forumu: sprite boyutu](https://forums.stardewvalley.net/threads/sprite-size-first-time-modding-sv.7128/latest) — `forums.stardewvalley.net`
- **T** · [portre boyutu](https://forums.stardewvalley.net/threads/help-with-portrait-mods.22321) — `forums.stardewvalley.net` · _help with portrait mods.22321_
- **T** · [yari-pixels: "My fascination with mixels"](https://yari-pixels.github.io/Articles/mixels.html) — `yari-pixels.github.io`
- **T** · [itch.io devlog: "confronting the elephant pixels in the room"](https://itch.io/blog/1026541/day-16-confronting-the-elephant-pixels-in-the-room) — `itch.io` · _day 16 confronting the elephant pixels in the room_
- **S** · [80.lv (80.lv)](https://80.lv/articles/almost-every-object-in-this-stardew-valley-style-cemetery-sim-is-actually-3d) — `80.lv` · _almost every object in this stardew valley style cemetery sim is…_
- **E** · [Wikipedia](https://en.wikipedia.org/wiki/Graveyard_Keeper) — `en.wikipedia.org` · _Graveyard Keeper_
- **T** · [Soulbound blogu](https://soulbound.game/news/how-we-built-a-pixel-art-character-and-cosmetic-system/) — `soulbound.game` · _how we built a pixel art character and cosmetic system_  ↔ §10
- **T** · [mapgen4 sayfası](https://www.redblobgames.com/maps/mapgen4/) — `redblobgames.com`
- **E** · [Wikipedia: Constantinople](https://en.wikipedia.org/wiki/Constantinople) — `en.wikipedia.org`
- **E** · [Wikipedia: Walls of Constantinople](https://en.wikipedia.org/wiki/Walls_of_Constantinople) — `en.wikipedia.org`
- **E** · [World History Encyclopedia](https://worldhistory.org/Theodosian_Walls/) — `worldhistory.org` · _Theodosian Walls_
- **E** · [Wikipedia: Golden Horn](https://en.wikipedia.org/wiki/Golden_Horn) — `en.wikipedia.org`
- **E** · [Wikipedia: Distributary/River delta](https://en.wikipedia.org/wiki/River_delta) — `en.wikipedia.org`
- **V** · [Tribality](https://www.tribality.com/?p=5381) — `tribality.com`
- **T** · [Map Room Blog: "River Sins"](https://www.maproomblog.com/2024/03/the-river-sins-of-fantasy-maps/) — `maproomblog.com` · _the river sins of fantasy maps_
- **R** · [Tiled terrain](https://doc.mapeditor.org/en/stable/manual/terrain/) — `doc.mapeditor.org`
- **T** · [Inkwell Ideas: Top 10 Mistakes](https://inkwellideas.com/2026/05/top-10-mistakes-of-fantasy-map-making/) — `inkwellideas.com` · _top 10 mistakes of fantasy map making_
- **R** · [JSON map format](https://doc.mapeditor.org/en/stable/reference/json-map-format/) — `doc.mapeditor.org`

#### §10 — Karakter ve sprite animasyonu: nasıl yapılır, projeye nasıl oturur, nasıl üretilir (18 yeni kaynak)

- **S** · [80.lv röportajı](https://80.lv/articles/interview-with-the-developers-of-dead-cells) — `80.lv` · _interview with the developers of dead cells_
- **S** · [JIKGuard (jikguard.com)](https://www.jikguard.com/news/art-design-deep-dive-using-a-3d-pipeline-for-2d-animation-in-dead-cells) — `jikguard.com` · _art design deep dive using a 3d pipeline for 2d animation in dea…_
- **T** · [DEV rehberi](https://dev.to/nitin_808a59e08de0d0385ab/how-many-frames-does-a-sprite-animation-need-24k9) — `dev.to` · _how many frames does a sprite animation need 24k9_
- **V** · [Aseprite belge yansısı](https://mintlify.com/aseprite/aseprite/concepts/animation) — `mintlify.com`
- **T** · [Pixelblog #25 — Motion Cycles](https://slynyrd.com/blog/2020/1/23/pixelblog-25-motion-cycles) — `slynyrd.com` · _pixelblog 25 motion cycles_
- **T** · [itch.io yazısı](https://itch.io/blog/526535/pixel-art-walk-cycle-animation) — `itch.io` · _pixel art walk cycle animation_
- **V** · [Sprite AI rehberi](https://www.sprite-ai.art/guides/how-to-animate-pixel-art) — `sprite-ai.art` · _how to animate pixel art_
- **T** · [ayna bağlantı](https://cal1.lr.ggtyler.dev/r/idleon/comments/1gn8bko/what_do_we_think_about_the_robes/lw9ruid/?context=3) — `cal1.lr.ggtyler.dev` · _lw9ruid_
- **V** · [CLI seçenekleri — üçüncü taraf yansı](https://mintlify.wiki/aseprite/aseprite/cli/options) — `mintlify.wiki`
- **T** · [forum örneği](https://community.aseprite.org/t/json-export-frame-tags-as-frame-names/1109) — `community.aseprite.org` · _json export frame tags as frame names_
- **R** · [Flame görüntü belgeleri](https://docs.flame-engine.org/main/flame/rendering/images.html) — `docs.flame-engine.org`
- **T** · [Flame tartışması](https://git.tdem.in/flame-engine/flame/discussions/1917) — `git.tdem.in`
- **V** · [2B dövüş "game feel" blogu](https://freegamesprites.com/es/news/game-feel-2d-combat-juice-tricks) — `freegamesprites.com` · _game feel 2d combat juice tricks_
- **A** · [akademik derleme, arXiv 2011.09201](https://arxiv.org/abs/2011.09201) — `arxiv.org`
- **R** · [API (api.flutter.dev)](https://api.flutter.dev/flutter/widgets/MediaQuery/disableAnimationsOf.html) — `api.flutter.dev` · _disableAnimationsOf_
- **R** · [reduceMotion](https://api.flutter.dev/flutter/widgets/MediaQueryData/reduceMotion.html) — `api.flutter.dev`
- **V** · [Dreamina karşılaştırması](https://dreamina.capcut.com/ai-image/best-ai-pixel-art-generators) — `dreamina.capcut.com` · _best ai pixel art generators_
- **V** · [LlamaGen listesi](https://llamagen.ai/articles/best-ai-pixel-art-generators-2026) — `llamagen.ai` · _best ai pixel art generators 2026_

#### §11 — Ses ve müzik tasarımı (8 yeni kaynak)

- **R** · [MDN (developer.mozilla.org)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices) — `developer.mozilla.org` · _Best practices_
- **R** · [Chrome (developer.chrome.com)](https://developer.chrome.com/blog/web-audio-autoplay) — `developer.chrome.com` · _web audio autoplay_
- **E** · [Wikipedia: Bağlama](https://en.wikipedia.org/wiki/Ba%C4%9Flama) — `en.wikipedia.org`
- **E** · [Wikipedia: Turkish makam](https://en.wikipedia.org/wiki/Turkish_makam) — `en.wikipedia.org`
- **S** · [Game Developer — dikey](https://www.gamedeveloper.com/game-platforms/pure-vertical-layering-for-game-music-composers-from-spyder-to-sackboy-gdc-2021-) — `gamedeveloper.com` · _pure vertical layering for game music composers from spyder to s…_
- **S** · [yatay/hibrit](https://www.gamedeveloper.com/game-platforms/hybrid-horizontal-vertical-structure-for-game-music-composers-from-spyder-to-sackboy-gdc-2021-) — `gamedeveloper.com` · _hybrid horizontal vertical structure for game music composers fr…_
- **R** · [pub.dev (pub.dev)](https://pub.dev/packages/flutter_soloud) — `pub.dev` · _flutter soloud_
- **R** · [Flutter codelab](https://codelabs.developers.google.com/codelabs/flutter-codelab-soloud) — `codelabs.developers.google.com`

#### §12 — Teknik yol haritası: mimari, zaman/kayıt, içerik hattı, test, boyut, yayın (2 yeni kaynak)

- **R** · [Chromium Blog](https://blog.chromium.org/2020/11/tab-throttling-and-more-performance.html) — `blog.chromium.org` · _tab throttling and more performance_
- **T** · [niyet-yayını tartışması](https://groups.google.com/a/chromium.org/g/blink-dev/c/5SZB2CFFGqE/m/-mtBskjyAgAJ) — `groups.google.com` · _mtBskjyAgAJ_

> **Okuma kuralı.** **R/A** sınıfı (resmî belge, mevzuat, tez) bir iddiayı tek başına taşıyabilir. **E** (ansiklopedi) ve **S** (sektör basını) *yön gösterir*; sayı kullanılacaksa özgün kaynağa gidilmelidir. **T** (topluluk/forum/wiki/blog) deneyimdir, ölçüm değildir. **V** (satıcı/SEO) sınıfındaki sayılar **pazarlama verisi olabilir**; bu raporda yalnızca "büyüklük mertebesi" için kullanıldı ve hiçbir kararın tek dayanağı yapılmadı. **K** (kültür/tarih) kaynakları bağlam içindir; kültürel içerik için uzman doğrulaması şarttır (R-12, §13.1).

---

### 15.9 Araştırmanın sınırları ve dürüstlük notu

Bu rapor, bir oturumda, **paketi okuyarak, kendi betiklerimle ölçerek ve web'de arayarak** hazırlandı. Aşağıda ne kadarının neye dayandığı **olduğu gibi** yazılıdır; arkadaşın, hangi cümleye ne kadar güveneceğini buradan çıkarabilmelidir.

#### 15.9.1 Ne yapıldı, ne yapılmadı

| Konu | Yapıldı | Yapılmadı / sınır |
|---|---|---|
| **Paketin incelenmesi** | `IDLE_ANATOLIA_DRIVE_PAKETI` (434 dosya, ≈ 31,6 MB, `0.2.0-alpha`) indirildi; metin dosyaları (belgeler, JSON içerik) ve Dart kaynakları okundu; 247 görsel (242 PNG + 5 JPG) betikle ölçüldü, kontak sayfalarıyla gözle incelendi | Uygulama **derlenmedi, çalıştırılmadı, test koşulmadı, ekran görüntüsü alınmadı**. "[P]" etiketi *dosya okundu* demektir, *davranış doğrulandı* demek değildir. Davranışa dair şüpheler §15.3'teki 14 maddededir |
| **Denge ve ekonomi** | XP tablosu, madencilik merdiveni, ★ zaman çizgisi, pity, eylem başına gelir: paketteki gerçek sayılardan betikle hesaplandı (§15.4) | Gerçek oyuncu verisi **yok**. Süreler "bonussuz, kesintisiz, en verimli oyuncu" **modelidir**; gerçek oyuncular daha yavaş oynar. Hedefler (ör. 230–280 sa) GDD'den alındı, doğrulanmadı |
| **Pazar ve tutundurma** | Sektör raporları, blog ve mağaza sayfaları tarandı (§3, §5, §6) | Kaynakların büyük kısmı satıcı/blog sınıfı (bkz. §15.8 tablosu). Türkiye'ye özgü ARPU/eCPM **bulunamadı**. Retention rakamları "medyan, sektör geneli" değerleridir; idle türüne özgü ayrıştırma yok |
| **Sanat tutarlılığı** | 242 dosyanın tuvali, renk sayısı, kontur rengi, "lehçe" kümesi ölçüldü (§9.9); örnek görseller **gözle** incelendi | "İyi/kötü çizim" yargıları **öznel**dir. Conti'nin hedef üslup olması ürün sahibinin beyanıdır; 64×64'te ifade kaybı olup olmadığı **pilotla** (T55) sınanmalıdır. Stardew'un ekran piksel ölçeği ifadesi **doğrulanmadı [?]** |
| **Haritalar** | 16 harita dosyası gözle + basit renk sınıflamasıyla incelendi; `map_lint_proto.py` ile İstanbul'da kapalı su bileşeni (1.563 px) bulundu (§9.10) | Su maskesi **sezgisel**dir (ton/doygunluk), yanlış pozitif üretebilir (Sivas kubbesi). Gemi/yapı konumları gözle işaretlendi. Gerçek coğrafyadaki yerleşim sırası **atlasla doğrulanmadı [?]** |
| **İstanbul tarihi** | Wikipedia ve UNESCO sayfalarından kent-surları/liman/zincir düzeni (§9.10.3) | ✔ işaretliler metinden doğrudan doğrulandı; **◐** işaretliler yalnızca özet düzeyinde (sur uzunlukları kaynaklar arasında tutarsız). Harita için *sayı* değil *düzen* esas alındı |
| **Hukuk** | Telif/lisans/platform politikaları tarandı (§2.4, §6.8, §9.8.3) | **Hukuki görüş değildir.** Iktah verisi, yazı tipi lisansları, yapay zekâ üretimli görsellerin telif durumu ve mağaza politikaları için yayın öncesi avukat/ilgili mağaza belgesi şart (T20) |
| **Ses ve müzik** | Kod okundu (4 osilatör sesi); makam/ritim/enstrüman önerileri (§11) | Makam ve koma sayıları **müzik uzmanıyla** doğrulanmalı (§15.3 ikinci tablo). Örnek kütüphane lisansları kontrol edilmedi |
| **Kültürel içerik** | Ahî (esnaf/fütüvvet) kültürü, dinî müzik (ilahi, Mevlevi sema) ve halk müziği/ağıt motifleri için genel çerçeve (§2.4 D-03, §11, R-12) | Din/tarih/halk kültürü içeriği için **alan uzmanı** ve yerel okuyucu gözden geçirmesi gerekir |
| **Kod** | Bu oturumda projeye **kod yazılmadı**; §10 ve §12'deki betik/kod parçaları "TASLAK" etiketlidir | Taslaklar derleyiciden/çalıştırıcıdan geçmedi; sözdizimi, bayrak adı veya paket sürümü hatası içerebilir (ör. Aseprite bayrakları kurulu sürümde doğrulanmalı) |
| **Depo** | Rapor, şekiller, betikler ve ham ölçümler `docs/` altına konup ayrı bir dalda commit'lendi | **Çekme isteği (PR) açılmadı.** Proje kaynak koduna dokunulmadı |

#### 15.9.2 Güven sıralaması (bir cümleye ne kadar güvenmeli?)

1. **[P] + betikle yeniden üretilebilir** (ör. `act_maden_oltu_kadim` etkisi: 111,5 sa ↔ 232,3 sa; 242 PNG'de 14 lehçe; İstanbul'da 1.563 pikselik kapalı su bileşeni; 58 işlik backlog'un dalga/kritik yol hesabı): en güvenilir kısım. Aynı komutla yeniden üretilir (§15.4). **Yalnızca `0.2.0-alpha` paketi için geçerlidir** — paket değişirse sayılar değişir.
2. **[P] + yalnız kod okuma** (ör. A-03 kayıt yolu, A-17 arka plan, B-13/B-14 stale kimlikler): kod satırı verilmiştir, ama **çalışma anı doğrulaması yoktur**; V-listesi bunları kapatmak içindir.
3. **[W] resmî belge / standart** (Flutter, MDN, WCAG, mağaza sayfaları): sürüm bağımlıdır; **uygulamadan önce güncel sürüme** bakılmalıdır.
4. **[W] sektör basını / blog / forum**: yön gösterir; sayı gerekiyorsa özgün kaynağa gidin.
5. **[Ö] benim önerim**: fikirdir. Sayılar (kişi-günü, faz süreleri, gelir/dönüşüm tahminleri, kare sayıları, karo boyutları) **tahmindir** ve ilk ölçümden sonra güncellenmelidir. Backlog'daki süreler "deneyimli bir geliştirici + deneyimli bir piksel sanatçısı" varsayar.
6. **[?] doğrulanamadı**: uygulamadan önce kontrol edin. Raporda 100'ün üzerinde "[?]" geçer; uygulamanın *davranışı*yla ilgili olanlar §15.3'teki 14 maddede toplandı, kalanlar (piyasa verisi, lisans, sürüm, kültür) §15.3'ün ikinci tablosundadır.

#### 15.9.3 Bilinen zayıf noktalar (arkadaşın bilsin)

- **Araştırma sırasında bazı sayfalar açılamadı** (ör. Melvor Idle'ın "Mastery pool" wiki sayfası — §4'te "sayfayı açamadım" notuyla; Red Blob Games'in bir harita-üretim sayfası 503 döndürdü; bazı ürün/rapor sayfaları yalnızca arama özetiyle görüldü). Bunlara yaslanan cümlelerde "arama özeti" veya **[?]** yazar; tam metin okunmuş gibi güvenmeyin.
- **Pazar rakamları** (D1/D7/D30, Türkiye indirme artışı, Steam fiyat aralığı) farklı tarihli ve farklı yöntemli raporlardan geliyor; **birbiriyle birebir karşılaştırılamaz**. Rapor bunları yalnızca "ilk haftanın neden kritik olduğunu" göstermek için kullanır.
- **Rakip analizleri** (Idle Iktah, Melvor, IdleOn, Stardew, Graveyard Keeper vb.) herkese açık wiki/yazılardan; kapalı veriye dayanmaz. Rakiplerin gizli sayıları (ör. dönüşüm oranı) **bilinmiyor**.
- **Karar önerileri** (§13.2) bir **yapımcı kararı yerine geçmez**; her biri seçenekleri, önerisi ve gerekçesiyle yazıldı (kırmızı çizgiler ve "dur" eşikleri §13.3'te), ama oyunun sahibinin zevkine/riskine bağlıdır. Özellikle #5 (görsel stil) bir *öneri + pilot kapısıdır*, hüküm değildir.
- **Rapor uzun.** Okuma yolları için §0.2; ilk gün için §14.3. Çelişki görürseniz **[P] kod satırı** ve **§14.2 tablosu** esastır (tablo betikle üretilir ve döngü denetimlidir).

#### 15.9.4 İç tutarlılık denetimi (bu rapor için yapılanlar)

| Denetim | Sonuç |
|---|---|
| T01–T58 her biri **tam bir kez** tanımlı mı? Tanımsız bağımlılık / döngü var mı? | Yok: `python3 -I docs/calc/backlog_check.py docs/IDLE_ANATOLIA_ARASTIRMA_RAPORU.md` → "HATA YOK" (58 iş, 5 dalga, döngü yok; kritik yol T12 → T14 → T55) |
| İçindekiler ve metin içi `§x.y` başvuruları var olan başlıklara gidiyor mu? | `report_check.py` ile tarandı: ≈ 1.000 iç başvuru, kırık yok (GDD / DUNYA-HIKAYE / GORSEL-REHBER gibi **dış belge** başvuruları hariç) |
| `json` etiketli kod blokları (palet, şemalar; 11 adet) geçerli JSON mu? | `json.loads` ile doğrulandı. (`jsonc` etiketli bloklar yorum içerir; ayrıştırılmadı) |
| Raporun gömdüğü şekiller (`docs/figures/`) ve yerel dosya bağlantıları (`docs/data/`, `docs/calc/`) gerçekten var mı? | Dosya varlığı denetlendi |
| Raporda, betiklerde ve ham verilerde **gizli bilgi** (kişisel e-posta, anahtar/jeton desenleri) var mı? | Taranıp temiz çıktı. Tablo sütun sayıları, kod çiti dengesi ve kimlik aralıkları (A-01…A-17, T01…T58 vb.) de aynı betikle denetlendi |

> **Son söz.** Bu rapor bir *başlangıç haritasıdır*, son hüküm değil. En değerli işi, §14.3'teki ilk günlerde **önce ölçmek** (V-01…V-14) ve **sonra** büyük kararları vermektir. Yanlış çıkan her sayıyı bulduğunda, ilgili betiği yeniden çalıştırıp `docs/KARARLAR.md`'ye not düşmek raporun asıl faydasıdır.
