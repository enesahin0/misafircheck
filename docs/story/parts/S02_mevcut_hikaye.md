<a id="s2"></a>
## 2. Mevcut hikâyenin dürüst denetimi

> **Kapsam.** Burada yalnız **hikâye tarafı** denetlenir: ne yazılmış, ne kodlanmış, nerede kırık, neyi koruyacağız. Teknik/ekonomi/sanat bulguları (A, B, C, D, U, HB serileri) Araştırma Raporu’ndadır. Hepsi **statik okumadır**: uygulama derlenmedi/çalıştırılmadı **[P]**.

### 2.1 Hikâye üç ayrı yerde, üç ayrı biçimde yaşıyor [P]

| Kaynak | Ne söylüyor | Durum |
|---|---|---|
| `docs/ana_hikaye_tasarimi.md` (≈ 10,7 KB) | **6 bölüm**, Sivas’ta başlar → Ankara → Samsun → Mersin → Aydın → İstanbul; 3 kalıcı karar, 3 son; 3 yanıtlı diyalog çubuğu | **Uygulanan tasarım**; kodla birebir örtüşmüyor (adım adı/NPC farkları) |
| `docs/DUNYA-HIKAYE.md` §3 (**v0.5 taslak**) | **3 perde**, **7 bölge**, başlangıç İç Anadolu, kökenler *Eski Çırak / Borçlu Kervancı / Kayıp Mirasçı*; 8 evlilik adayı (Orhan, Klara, Aram…) | Belge “ayrı bir hikâye oturumunda derinleştirilecek” diyor — **bu kitap o oturumdur** |
| Kod/veri: `story_quest_models.dart`, `game_engine.dart`, `npcs.json` | **16 adım**, 6 bölge, 3 `permanent` karar, 5 `sq_*` yan görev, kökenler *Demirci Çırağı / Genç Kervancı / Gezgin Şifacı* | **Çalışan gerçek**; kitap bunu temel alır |
| `docs/VERI-SEMALARI.md` | Planlı `quests.json`, `dialogues.json`, `world_events.json`, DLC manifest şemaları | **Uygulanmamış**; kitap bu şemalarla uyumlu veri üretir (§14.3–§14.4) |

> **Bulgu N-6 [P]:** Üç iskelet birbirinden farklı (3 perde/7 bölge ↔ 6 bölüm ↔ 16 adım) ve “*Altı şehir*” başlığıyla yalnız ikincisi/üçüncüsü uyumlu. **Karar:** ana hikâye **6 bölgeli** kalır; DUNYA-HIKAYE’nin 7. bölgesi (Fırat & Güneydoğu) **Yedinci Kapı** devam kancası olur (§18). Kökenler **kod adlarıyla** (Demirci Çırağı vb.) kalır; belgedeki adlar gelecekteki alternatif başlangıç olarak not düşülür **[Ö]**.

### 2.2 Bugünkü 16 adım — tek tabloda [P]

{{GEN:canon_adimlar}}

**Adım** ödülleri toplam **{{VAL:canon_akce_total}} akçe**; her adım **+55 Ahilik XP** verir (`advanceLivingStory`) **[P]**. Kalıcı karar adımları: `st_7` (Bozkır Geçidi), `st_14` (Galata Loncası), `st_16` (Kadim Mühür). Bu üç adımda **ayrıca seçenek ödülü** vardır: özellik kazancı (15 / 18 / 20 / 25), seçeneğe özgü akçe, +10★ (yalnız `st_16`), eşya ve kalıcı bonus — bunlar *adım* ödülünden **ayrı** katmandır (bulgu **N-8**, §2.4.2). Yeni bölge/düğüm açılımı adımlara bağlı; kitap bu açılımları ve ödül katmanlarını **birebir korur** (validator V14–V16, §14.9).

### 2.3 Gerçekten iyi olan şeyler (korunacak)

1. **Kanca:** *“Altı şehir, bir mühür. Kimseye güvenme. Pusula dönmeye başladığında yola çık.”* + kırık pirinç pusula kapağı: somut nesne, kısa söz, açık vaat. **Aynen korunur**; ikinci yarısı (*“…bedelini bilmeden”*) P46’da kapağın altından çıkar (§5.5).
2. **Bölgeyi hikâyeyle açma:** her bölüm sonunda yeni bölge/han açılıyor — oyuncuya *ilerleme* hissini bedava veren iyi bir araç. Kitap bunu **6 Kapı** (Parça + Kefil + zanaat sınavı) olarak derinleştirir.
3. **Kozmopolit kadro ilkesi:** Hagop (Ermeni hancı), Matteo (Venedikli), Eleni (Rum kaptan), Kirkor (Galatalı) — *“borcu olan, geçmişinden kaçan, kusurlu”* insanlar. Kitap bu ilkeyi **aksan değil iş/borç/bakış** ile karakterize eder (§17).
4. **Barışçıl çözüm ilkesi:** düşmanların `peacefulItemId` çözümü (börek, oltu taşı…) — dövüşsüz oyuncuyu cezalandırmayan bir hikâye için doğru zemin (§13).
5. **Murad’ın kendi ölümünü sahnelemesi:** doğru yönde bir *mentor hatası* — ancak bugün finalde 1 cümle. Kitap onu **tüm hikâyenin motoruna** çevirir (R12 → R8 → P44).
6. **“Üç yanıt hakkı”** (kabul / reddet / sonra): ret ve ertelemeyi *anlamlı* kılarsak (E-04) hikâyeye ritim verir.

### 2.4 Kırık olanlar

#### 2.4.1 Araştırma Raporu’ndaki hikâye bulguları (E-01…E-10) ve bu kitaptaki karşılıkları [P]

| Kimlik | Önem | Özet | Bu kitapta |
|---|---|---|---|
| **E-01** | **Kritik** | `st_13_ege_liman` 3 × `item_tunc_kulce` ister; eşya **tanımsız**, tarifi/drop’u/pazarı yok → **soft-lock** | `item_tunc_kulce` + `rec_tunc_kulce` (smithing 10) eklenir; P30’da kullanılır (§14.8) |
| **E-02** | Yüksek | 4 özellik hiçbir yerde tüketilmiyor; karar adımlarının *varsayılanı* Hikmet (9/16 adım) | Her karar/diyalog **özellik kapılı seçenek** içerir; ton dengesi doğrulanır (V30) |
| **E-03** | Yüksek | Kalıcı kararlar yalnız 3 pasif bonusu etkiliyor; dünya/NPC/rota değişmiyor | 15 karar × (dünya + kişi + yankı); **Yankı görevleri** (tip C) |
| **E-04** | Yüksek | “3 yanıt” mekanik olarak tek yanıt (ret/sonra yalnız kapatır) | Ret/Sonra semantiği: ertelenen Perde *bekler*, yan görev *geri döner* (§14.2) |
| **E-05** | Orta | Görev modeli yalnız “getir”; DUNYA-HIKAYE’nin 6 türü kodlanamaz | 8 yan görev tipi + `quests_vs.json` (`npc_offered` türü [Ö]) |
| **E-06** | Orta | Ana diyalog ≈ 770 sözcük (iskelet) | {{VAL:words_main}} sözcük hedefi + {{VAL:dlg_words}} sözcüklük dikey dilim |
| **E-07** | Yüksek | İlerleme **liste indeksi** (`currentStoryStepIndex`) | `completedPerdeIds` + `activePerdeId` + `st_*` göçü (§14.8) |
| **E-08** | Orta | Hikâye yolculuğa bağlı, kapılar ucuz → **1–3 günde biter** | Perde sayacı + sim-saat kapısı; {{VAL:sim_hours}} sa ≈ {{VAL:days_p1}} gün (§3, §12) |
| **E-09** | Orta | ★ çelişkisi: GDD “★ başka yolla kazanılmaz”, sonlar +10★ veriyor | Açık karar (§19.1): sonlardan ★ çıkar, **Miras Mührü** unvanı |
| **E-10** | Orta | Belge ↔ veri kadro/dünya uyumsuzluğu | Kadro tek tablo (§6.2); presence override (§14.2) |

#### 2.4.2 Bu çalışmada yeni çıkan bulgular [P]

| Kimlik | Bulgu | Etki | Çözüm |
|---|---|---|---|
| **N-1** | Hikâye adımları `npc_kervanci_mehmet` (st_5, st_7) ve `npc_kaptan_eleni` (st_12–14) hedefler; `npcs.json`’da kimlikler **`npc_mehmet`** ve **`npc_eleni`** (ikisinin de `regionId`’si yok; Mehmet’in `nodeId`’si `node_kayseri` `nodes.json`’da yok) | Han kartında **sarı hikâye işareti çıkmaz**; Defter’den başlatılabildiği için tam soft-lock değil — *gizli kimlik hatası* | Kimlikleri tek ada indir; `regionId` ekle; Perde’de **presence override** (§14.2, §6.5) |
| **N-2** | Takvim `totalRealSecondsElapsed` aslında **simüle saniye**; `realSecondsPerSeason = 7·24·3600`; çevrimdışı ilerleme ≤ 6 sa (Altın Mühür 24 sa) × 0,60 hız | “1 mevsim = 1 gerçek hafta” yalnız 7/24 açık oyunda doğru; günde 25 dk ≈ **4 simüle saat** → hikâyeyi *mevsime bağlamak yanlış* | Perde sayacı + sim-saat kapısı (§3) |
| **N-3** | `npcs.json` `initialRel`: Defne **78**, Matteo **76**, Eleni **72**, Mehmet **62**, Hagop 48, Ahi Süleyman 35, Kirkor 30, Ayşe 26, Dursun 25, Selin 24, Selma 24, Temel 24, Zeynep 22, Yörük Ali 22, Emine 20 | Dört kişi oyunun başında **zaten dost** (≥ 60) | “İlk tanışma” değil **“yeniden buluşma”** yazılır; ilişki yayları 30/60/90 eşiklerine uyarlandı (§10) |
| **N-4** | VERI-SEMALARI görev ödülünde `alignment` **3 eksen** (mercy/cunning/valor); kod **4 özellik** (Hikmet dahil) | Hikmet ödülü şemada ifade edilemez | `wisdom` eksenini ekle (§14.4) |
| **N-5** | Defne’nin `nodeId`’si `node_goreme`, `regionId`’si `sivas` | Göreme İç Anadolu’da; hikâye (Murad Göreme’de saklı) doğru, ama Sivas’ta görünmesi için *presence override* gerek | Perde düğümleri `presence` tablosu (§14.2) |
| **N-6** | Üç farklı iskelet (§2.1) | Yeni yazar hangisine uyacağını bilemez | Kitap = tek kaynak; eski belgeler “ilk taslak” notu alır |
| **N-7** | Köken adları belge ↔ kod farklı | Metin “Kayıp Mirasçı” derken oyun “Gezgin Şifacı” seçtirir | Metin **kod adlarına** göre; köken varyantları (§7, P01) |
| **N-8** | Kanonda ödül **iki katmanlıdır**: *adım* ödülü (`rewardAkce`, bazı adımlarda eşya) ve *karar seçeneği* ödülü (`StoryChoiceOption`: özellik kazancı 15/18/20/25, akçe, ★, eşya, kalıcı savaş/zanaat/pazar bonusu). `item_wpn_celik_kilic`, `item_talisman_nazar`, `item_pot_ebedi` **seçeneğe** aittir; adım ödülü değildir (st_3 `item_demir_kilic`, st_9 `item_deniz_pusulasi`, st_11 `item_pot_panzehir` ise gerçekten adım ödülüdür) | Kitabın ilk veri taslağı bu üç eşyayı Perde ödülü yaptığı için **herkese** veriyor, seçenek akçe/★/bonuslarını ise hiç içermiyordu → kanonla çelişki | Düzeltildi: P14/P35/P62 yalnız adım akçesi (220/300/500) verir; 9 kanon seçeneği `canon_secenekler.json` içinde birebir; **V16** (ödül katmanları) ve **V34** (göç benzetimi) bunu denetler (§14.8) |

> **E-01 hâlâ ilk iştir.** Ne kadar iyi bir hikâye yazarsak yazalım, ana zincir 13. adımda tıkanıyorsa 3 son erişilemez. Kitaptaki veri paketi bu düzeltmeyi içerir; ama **oyun kodunda** yapılması gerekir (§14.10, adım 1).

#### 2.4.3 Hikâye *tasarımı* sorunları [Ö] (kodla ilgisiz)

| # | Sorun | Neden önemli | Bu kitapta |
|---|---|---|---|
| 1 | **Tema yok.** Hikâye “ne hakkında?” sorusuna yanıt vermiyor (yalnız “ne olur?”) | Tema olmadan karar, ton ve son tutarsız kalır | **Kontrol fikri**: “güven garanti edilemez, bedel paylaşılarak verilir” (§5.2) |
| 2 | **Düşman klişe:** gizli örgüt tekel + “kadim kudret” istiyor | Düşmana inanamazsan karar ağırlık kazanmaz | Konsey **iyi niyetle başlayan, ölçeklenen düzen** (§5.4, §5.7) |
| 3 | **Mantık kurulmamış:** parça nedir, neden altı, Murad neden kaçtı? | İpucu → ifşa zinciri kurulamaz | **5 Mühür Kanunu** + Kara Kış (§5.3–§5.4) |
| 4 | **Sürprizler finalde yığılmış** (Murad, Matteo, Konsey) | Gizem, ipucu ekilmeden patlar → “haksız” sürpriz | **12 ifşa**, her biri ≥ 3 ipucu (§8.3, §8.5) |
| 5 | **Karar = bonus menüsü** (E-03) | Karar hissi “ödül seçimi”ne iner | Kararlar *dünyayı ve kişiyi* değiştirir; yankı görevleri (§8.1, §9) |
| 6 | **Ritim:** 16 adım ≈ 1–3 gün | Her adım sonrası “sıradaki” yok → idle oyuncusu hikâyeyi *yer* | {{VAL:perde}} Perde × 3,5–4 sim. saat aralık; ≈ {{VAL:days_p1}} gün (§12) |
| 7 | **Yan görevler hikâyeden kopuk** | Dünya “ana yol + tarla” gibi durur | 42 yan görev; Kefalet/Uyku/Yankı tipleri ana hikâyeye bağlanır (§9) |
| 8 | **Ses yok:** kadronun ayırt edici konuşma tarzı tanımlı değil | “Herkes aynı konuşur” sorunu | Ses kartları + yasak klişe listesi (§6.3, §17) |

### 2.5 Korunan / genişletilen / değiştirilen

| Korunan (aynen) | Genişletilen | Değiştirilen (gerekçeyle) |
|---|---|---|
| Başlık, kanca notu, pusula kapağı | 6 bölüm → **9 Kısım / 63 Perde** (16 adım Perde’ye gömülü) | Murad’ın kaçışı “final sürprizi” değil **R12/R8** ile *ekilmiş ifşa* |
| 3 kalıcı karar + bonusları | +12 karar (D02–D13, D15) | “Savaş/barış” ikiliği → **ton seçenekleri** (Merhamet/Kurnazlık/Yiğitlik/Hikmet) |
| 16 adımın ödülü ve bölge/düğüm açılımları (V14–V16) | Yan görev ağı (42) | **Rehine/Muhakeme** son bölümü (eski “Murad–Matteo yüzleşmesi” yerine) |
| Matteo, Eleni, Defne, Hagop… kimlik ve rolleri | 15 yeni NPC, 13 yeni eşya, 4 tarif | “Konsey” ismi P24’e kadar **Ruhsat Heyeti** olarak görünür (§5.7) |
| 3 yanıt hakkı (kabul/ret/sonra) | Anlamlı ret/sonra | ★ ödülleri → **Miras Mührü** (açık karar §19.1) |
