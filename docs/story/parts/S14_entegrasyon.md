<a id="s14"></a>
## 14. Entegrasyon rehberi — kitaptan çalışan oyuna

> **Bu bölüm geliştirici içindir.** Bu oturumda oyuna **kod yazılmadı**; uygulama derlenmedi, çalıştırılmadı. Aşağıdaki motor cümleleri ya Drive paketindeki (`0.2.0-alpha`) kodun **statik okumasıdır [P]** (dosya adı verilir) ya da **öneridir [Ö]**. Sizin güncel dalınızda kod farklılaşmış olabilir; sayfadaki her *[P]* iddiayı uygulamadan önce kendi dalınızda yeniden doğrulayın.

### 14.1 Yaklaşım — veri-ilk, üç katman, dilim dilim

**Önerilen yaklaşım (tek cümle):** hikâyeyi **koda gömmek yerine veri olarak yükleyin**; motoru yalnız veriyi *çalıştıracak kadar* genişletin; her adımda doğrulayıcıları çalıştırın.

**Bugün motor ne yapıyor? [P]** (Drive paketi, `packages/anatolia_core/` ve `apps/idle_anatolia_app/`)

| Konu | Bugünkü durum | Kaynak |
|---|---|---|
| Hikâye adımları | 16 adım, **Dart sabit verisi** (`StoryCatalog.livingStorySteps`); tüm metin ve ödül kodun içinde | `models/story_quest_models.dart` |
| İlerleme | `GameEngine.currentStoryStepIndex` (liste indeksi); kayıt anahtarı `'currentStoryStepIndex'` | `engine/game_engine.dart` |
| Adım tamamlama | `advanceLivingStory(currentRegionId, permanentOptionId)`: hedef bölge + gerekli eşya (+ adet, tüketilebilir) + düşman (öldür/barışçıl temizle) → akçe, eşya, özellik, kalıcı karar, bölge/düğüm açılımı, **+55 Ahilik XP**, günlük (`journalLog`, ≤ 24 satır), indeks +1 | `engine/game_engine.dart` |
| Kalıcı karar | `permanentStoryDecisions` (`karar bölüm kimliği → seçenek kimliği`); `storyCombatBonus` seçenek bonuslarını toplar | `engine/game_engine.dart` |
| Diyalog | `DialogueBarOverlay`: **iki sabit portre** (oyuncu solda, NPC sağda), `DialogueLine{isPlayer,text}` satırları, sonda üç yanıt (Olumlu / Reddet / Sonra) | `widgets/dialogue_bar_overlay.dart` |
| İçerik yükleme | `main.dart` on JSON’u `rootBundle.loadString` ile okur; `ContentRegistry.t(key)` eksik anahtarda **anahtarın kendisini** döndürür | `main.dart`, `content/content_registry.dart` |
| Varlık bildirimi | `pubspec.yaml` varlık klasörlerini **tek tek** listeler (`assets/content/core/`, `assets/content/core/localization/`); yeni klasör eklenmezse paketlenmez | `apps/idle_anatolia_app/pubspec.yaml` |
| Tepkisel NPC satırı | `reactiveGreetings` **yalnız VERI-SEMALARI’nda planlıdır**; kodda yok. NPC’lerde `dayLine`/`nightLine` vardır | `docs/VERI-SEMALARI.md`, `npcs.json` |

**Üç katman.** Kitaptaki her şey bu üç katmandan birine oturur; *alttaki katman üsttekini beklemez*:

| Katman | İçerik | Kod değişir mi? | İş paketi |
|---|---|---|---|
| **K0 — İçerik yamaları** | E-01 (`item_tunc_kulce` + `rec_tunc_kulce`), kimlik uyumu (N-1: `npc_mehmet`/`npc_eleni` için `regionId`/`nodeId`), +13 eşya, +4 tarif, +15 NPC | Hayır (yalnız JSON) | WP-1 |
| **K1 — Hikâye çalışma zamanı** | Perde kataloğunu yükle, durum makinesi, sim-saat kapısı, ödül/açılım uygulaması, `st_*` → `sp_*` göçü, presence override | Evet — küçük (`advanceLivingStory` genelleştirilir) | WP-2, WP-3 |
| **K2 — Anlatı sistemleri** | Düğüm tabanlı diyalog çalışma zamanı + kipler, görev motoru + dört ek, Defter/Seyahatname, damlalar, Han Köşesi, yerelleştirme birleştirme | Evet — orta | WP-4 … WP-8 |

**Altı entegrasyon ilkesi [Ö].**
1. **Kanonu bozma.** 16 kanon adım **17 Perde**’ye eşlenir (`st_9` iki Perde’ye bölünür: P19 95 akçe, P20 185 akçe + `item_deniz_pusulasi`); adım ve seçenek ödülleri, özellik kazancı ve bölge/düğüm açılımları **birebir** aynıdır (V14–V16, V34). Kanon karar anahtarları (`act1_bozkir_gecidi`, `act2_galata_loncasi`, `act3_kadim_muhur`) aynen kalır.
2. **Kimlik = ASCII + önek.** `sp_`, `sk_`, `flag_`, `clue_`, `fs_`, `q_`, `d_`… (§14.3 sözlüğü); boşluk, Türkçe harf, büyük harf yok (V02).
3. **Veri yoksa metin yok.** Oyuncuya görünen *her* metin `tr.json` anahtarıdır; kodda gömülü Türkçe cümle yoktur (§14.7).
4. **Her Perde idempotent kapanır.** `complete_perde` iki kez gelse bile ödül iki kez verilmez (kayıt: `completedPerdeIds`).
5. **Yetim yazma/okuma yok.** Set edilen her bayrak bir yerde okunur, okunan her bayrak bir yerde set edilir (V06, V07; lint LT10).
6. **Dilimle ilerle.** Bir Kısım içeriği bitmeden sonrakine başlama; her dilim sonunda *sıfırdan bitir* testi (§14.9).

**Dilim planı.**

| Dilim | Kapsam | Kabul ölçütü |
|---|---|---|
| **0** | WP-1 yamaları | 16 kanon adım **baştan sona** tamamlanabilir (E-01 kapalı); eski testler geçer |
| **1** | WP-2 + WP-4 (asgari) + WP-7: P1–P3 dikey dilim (§15) | İlk ≈ 12 dakika oynanır; {{VAL:dlg_nodes}} düğüm, {{VAL:dlg_choices}} seçenek, tüm bayraklar yazılır/okunur |
| **2** | Kısım 1 (P1–P7) + 5 yan görev bağı + Defter (asgari) | K1 bitirilir; göç testi (§14.8) geçer |
| **3** | Kısım 2 … 9, sırayla (yazım hattı §17.10) | Her Kısım sonunda `build_story.py`, `build_char.py` ve oyun-içi “sıfırdan bitir” yeşil |
| **4** | P57–P63 (Muhakeme, sonlar, epilog) + denge/QA | Dört son erişilebilir; W = 0 ile P62 açık; offline testleri (§14.9) |

### 14.2 Motor değişiklikleri — asgari liste

Aşağıdaki **on iki** değişiklik tüm kitabı çalıştırmaya yeter. Her biri bir bulguya ya da bir tasarım kararına bağlıdır; *hiçbiri* ekonomiyi, savaşı veya üretimi yeniden yazmaz.

| # | Değişiklik | Neden (bulgu / karar) | Davranış özeti | İş paketi |
|---|---|---|---|---|
| **M-01** | **Perde durum makinesi** (`kilitli → hazir → aktif → tamam`; + `ertelendi`) | E-07, E-08 | Liste indeksi yerine kimlik tabanlı ilerleme; sim-saat kapısı (§3.4) | WP-2 |
| **M-02** | **Perde tamamlama = `advanceLivingStory` genellemesi** | V14–V16 | Aynı ödül/açılım/XP mantığı; kayıt `completedPerdeIds` | WP-2 |
| **M-03** | **Ret / Sonra semantiği** | E-04 | Ret = tutum yazar; Sonra = bekletir; ikisi de Perde’yi *kilitlemez* | WP-2 |
| **M-04** | **Presence override** | N-1, N-5, E-10 | Perde etkinken NPC/düğüm geçici kaydı; han kartı işareti | WP-3 |
| **M-05** | **Düğüm tabanlı diyalog çalışma zamanı** | E-06 | `nodes{}`, `route`, `choices[]`, koşul/efekt sözlüğü; 2 → ≤ 3 portre | WP-4 |
| **M-06** | **Diyalog kipleri** (`mode`, `cast`, `listener`, `with`, `doc:`, `crowd`, `voice`) | Karakter Kitabı (§6.14) | İkili/tanık/topluluk/solo/koro sunumu | WP-4 |
| **M-07** | **Görev motoru:** VERI-SEMALARI §7 aşamalı model (kodda yok) **+ dört ek** | E-05 | aşamalar/`requirement` türleri/`setWorldFlags`; ek: `npc_offered`, `prerequisites.storyPerde`, `minRelationship/minSkill/requiresFlags[]`, `wait_days` | WP-5 |
| **M-08** | **Defter / Seyahatname** | N-2 sonrası geri bildirim | İpuçları, mektuplar, Kefiller, “Şimdiye dek”, “Bağlı” rozeti | WP-6 |
| **M-09** | **Damlalar + `reactiveGreetings` + Han Köşesi hub** | §6.13, §16.9 | Kapalı koşul sözlüğüyle seçenek istemeyen 1–3 satır | WP-6 |
| **M-10** | **`flag_gonul_<npc>` evlilik koşulu** | N-3, §10.5 | `initialRel ≥ 90 + mülk` tek başına evlilik açmaz | WP-5 |
| **M-11** | **Kapı Yolu soyutlaması** (P43) | §7.8 | Altı hanı tek yola bağlayan *hikâye ödülü*; ekonomiyi etkilemez | WP-2 |
| **M-12** | **`wisdom` ekseni** (görev ödülünde) | N-4, E-02 | VERI-SEMALARI’nda `alignment`’a 4. eksen | WP-5 |

#### 14.2.1 Perde durum makinesi (M-01, M-02) [Ö]

```text
kilitli ──(önceki Perde tamam ∧ sim-saat ≥ afterSimHours ∧ bölge açık)──▶ hazir
hazir   ──(oyuncu handa NPC ile konuşur)──▶ aktif
aktif   ──(Sonra)──▶ ertelendi ──(NPC ile yeniden konuşma)──▶ aktif
aktif   ──(Ret)──▶ hazir   (tutum yazılır; 1 sim-gün sonra yeniden teklif)
aktif   ──(complete_perde efekti)──▶ tamam
```

**Kapı formülü.** `hazir` olma koşulu üç parçalıdır: (1) **önceki Perde** `tamam`; (2) **sim-saat boşluğu**: `simSaniye(şimdi) − tamamlanmaSimSaniyesi(önceki) ≥ afterSimHours × 3600`; (3) bölge/düğüm açık (V04, V05). `afterSimHours`, Perde kartındaki `gate.afterSimHours` alanıdır (örn. P03: 2,5; P04: 3,0). Sayaç olarak **takvimin simüle saniye alanı** kullanılır (adı `totalRealSecondsElapsed`, ama *simüle* saniyedir **[P, N-2]**). Böylece çevrimdışı ilerleme ve hızlandırma otomatik hesaba girer; ek bir “hikâye saati” yoktur.

**Tamamlanabilirlik.** `aktif` Perde’nin `gate.needs` listesi (örn. `{"t":"item","id":"item_dag_kekigi","qty":4,"consume":true}` ya da `{"t":"skill","id":"smithing","lv":8}`) **diyalog sonunda** denetlenir; sağlanmıyorsa NPC kısa bir “hazır değilsin” satırıyla Perde’yi `ertelendi` yapar (kilitlemez). Koşulları **kanon `isStoryStepReadyToComplete`** ile aynı sırada denetleyin: bölge → eşya → düşman **[P]**.

**Ödül uygulaması.** `complete_perde` efekti, Perde kartındaki `reward`, `giveItems`, `unlocks`’ı uygular; karşılıklar kanon alanlara birebirdir:

| Perde alanı | Kanon karşılığı [P] |
|---|---|
| `reward.akce` | `rewardAkce` |
| `reward.item` | `rewardItemId` |
| (diyalog `add_trait`) | `rewardTrait` / `rewardTraitGain` |
| `unlocks.region` | `unlocksRegionId` |
| `unlocks.nodes[]` | `unlocksNodeIds` |
| `decisionId` | `permanentDecisionChapterId` + `permanentChoices` |
| (sabit) | `_grantXp('ahilik', 55)` |

**Kayıt biçimi (öneri) [Ö].**

```json
{
  "storyVersion": 2,
  "activePerdeId": "sp_05_demir_sandik",
  "completedPerdeIds": ["sp_01_pusula_dondu", "sp_02_muhurlu_zarf", "sp_03_kekik_murekkep", "sp_04_anahtari_kendin_dov"],
  "perde": { "sp_05_demir_sandik": { "state": "hazir", "readyAtSimSec": 1210500, "declines": 0 } },
  "worldFlags": ["flag_ruhsat_ode", "flag_hizir_1"],
  "clues": ["clue_kapak_cizik", "clue_murad_el_yazisi"],
  "decisions": { "d_han_ruhsati": "ode" },
  "letters": ["L1"]
}
```

Kanon `permanentStoryDecisions` haritası **tek karar haritası olarak sürer**: üç kanon anahtar yanında 12 yeni `d_*` anahtarı aynı haritaya yazılır. Harita *karar anahtarı → seçenek kimliği* tutar: **kanon üç kararda kanon seçenek kimliği** (`"act1_bozkir_gecidi": "opt_act1_bridge"`) — böylece `storyCombatBonus` ve diğer kanon aramalar değişmeden çalışır **[P]**; yeni on iki kararda kitabın seçenek kimliği (`"d_han_ruhsati": "ode"`). Kitap seçeneği ↔ kanon seçeneği eşlemesi `canon_secenekler.json` içindedir (§14.8). Yeni seçenekler `StoryCatalog.allPermanentOptions` içinde olmadığından `storyCombatBonus` onları `0` sayar (`firstOrNull` → `null` → `?? 0`) **[P]**; yani çökme riski yoktur, ama yeni bir seçeneğe **savaş bonusu** vermek isterseniz o listeye eklemeniz gerekir.

#### 14.2.2 Ret / Sonra semantiği (M-03, E-04) [Ö]

Kanonda “Olumlu / Reddet / Sonra Karar Ver” üçlüsü *mekanik olarak tek yanıttır*: Ret ve Sonra yalnız diyaloğu kapatır **[P]**. Kitap üçünü de **anlamlı** kılar, ama hiçbirinin hikâyeyi kilitlemesine izin vermez:

| Yanıt | Oyuncuya ne olur | Veri etkisi | Geri dönüş |
|---|---|---|---|
| **Kabul** | Sahne oynanır | Perde `aktif` | — |
| **Ret** | NPC bir *tutum* satırıyla yanıt verir (“Peki. Kapı açık kalır.”) | `flag_ret_<perde>` benzeri tutum bayrağı (yalnız ton/yankı okur); Defter “reddedildi” | **1 simüle gün sonra** aynı NPC yeniden teklif eder; en çok **2** yeniden teklif — sonra NPC teklifi tekrarlamaz, Perde `ertelendi` gibi *bekler* (oyuncu konuşunca sahne başlar) |
| **Sonra** | NPC “Hazır olunca” der | Perde `ertelendi`; han kartında *soluk* işaret | Oyuncu dilediğinde NPC ile konuşur; zaman cezası yok |

Yan görevlerde bu mantık kanonda zaten vardır: reddedilen yan görev **kaybolur, soğumadan sonra geri döner** (`declinedSideQuestCooldownUntilDay`) **[P]**; kitap aynı mekanizmayı Perde’ye uygular.

#### 14.2.3 Presence override (M-04, WP-3) [Ö]

**Sorun [P].** Kanon NPC’ler sabit bir `nodeId`/`regionId`’dedir (örn. Defne `node_goreme`/`sivas` — N-5; Mehmet ve Eleni’de `regionId` yoktur — N-1). Hikâye ise NPC’leri *Perde’nin yerine* getirir (Defne Sivas’ta, Eleni Aydın’da).

**Çözüm.** Perde `aktif` ya da `hazir` iken Perde kartındaki `nodeId`/`regionId`/`npcs` **geçici bir yer kaydı** (`presence`) üretir; han kartı, yolculuk ve diyalog tetikleyicisi önce bu kayda bakar. Perde `tamam` olunca NPC kendi `routines`/`nodeId`’sine döner. Kanon `npcs.json` kayıtlarına **dokunulmaz** (yalnız N-1’in iki kimlik/bölge düzeltmesi yapılır).

```json
{ "perdeId": "sp_02_muhurlu_zarf", "nodeId": "node_sultan_hani", "regionId": "sivas",
  "present": ["npc_hanci_hagop", "npc_mahmut"], "until": "tamam" }
```

Han kartında Perde sahnesi için **sarı hikâye işareti** yalnız NPC *hazır Perde’nin* sahibiyse çıkar (N-1’in “işaret çıkmıyor” hatasını giderir).

#### 14.2.4 Görev motoru: aşamalı modelin uygulanması + dört ek (M-07) [Ö]

**Durum [P].** Kodda bugün yalnız `SideQuestDef` vardır (`models/story_quest_models.dart`): *tek eşya teslimi* (`requiredItemId` × `requiredQty`) + akçe/XP/özellik/eşya ödülü + teklif/kabul/ret/sonra yanıtları. VERI-SEMALARI §7’deki aşamalı görev şeması (`type`, `prerequisites`, `stages[]`, `requirement`, `branches[]`, `setWorldFlags`, `rewards`) **planlıdır, uygulanmamıştır** (§2.1; statik aramada Dart kodunda karşılığı bulunamadı — kendi dalınızda doğrulayın). Bu yüzden M-07 **iki parçadır**:

1. **Aşamalı görev motorunun kendisi** (VERI-SEMALARI §7: aşamalar, `requirement` türleri `talk_npc` / `give_item_to_npc` / `travel_to` / `defeat_enemy` / `all_of`, `setWorldFlags`, `rewards`). Kitabın 37 yeni yan görevi bu şemaya göre yazıldı; **5 kanon görev** mevcut “getir” modelinde kalır (§9.3). *Bu, WP-5’in büyük kısmıdır* (§14.10).
2. **Kitabın şemaya eklediği dört alan** (aşağıda).

Dört ek şunlardır:

| # | Ekleme | Neden | Kullanıldığı yer |
|---|---|---|---|
| 1 | `type: "npc_offered"` | Görev NPC diyaloğunda *teklif edilir*; Defter’den başlamaz | 42 yan görevin çoğu |
| 2 | `prerequisites.storyPerde` | Görev “şu Perde tamam olduktan sonra” açılır | `avail` alanı (yan görev kartı) |
| 3 | `prerequisites.minRelationship` / `minSkill` / `requiresFlags[]` | Diyalog koşullarında zaten olan ölçütlerin görev öncülüne taşınması | Kefalet, Gönül, Ustalık tipleri |
| 4 | `requirement.type: "wait_days"` | “n simüle gün” bekleyen aşama | **yalnız** `q_kefalet_aydin` (Fener Yağı) ve `q_uyku_mersin` (Kaya Kardeşin Yaylası) |

**Örnek [Ö] — `q_kefalet_aydin` (Fener Yağı).** Gerçek alanlar `yan_gorevler.json` kaydındadır (veren `npc_eleni`, bölge `ege`, açılış Perde’si 29, ön koşul “Eleni ilişki ≥ 45 · alchemy ≥ 20”, 3 simüle gün); aşağıdaki **JSON gövdesi öneridir**, dilim paketinde yalnız `q_uyku_sivas` tam yazılmıştır.

```json
{
  "id": "q_kefalet_aydin",
  "titleKey": "quest.kefalet_aydin.title",
  "type": "npc_offered",
  "prerequisites": {
    "storyPerde": "sp_29_kiyi_fenerinin_sirri",
    "minRelationship": { "npc_eleni": 45 },
    "minSkill": { "alchemy": 20 }
  },
  "stages": [
    { "stageId": "st_1_yag", "objectiveKey": "quest.kefalet_aydin.st1",
      "requirement": { "type": "all_of", "items": [{ "itemId": "item_zeytinyagi", "qty": 3 }] } },
    { "stageId": "st_2_nobet", "objectiveKey": "quest.kefalet_aydin.st2",
      "requirement": { "type": "wait_days", "days": 3 },
      "setWorldFlags": ["flag_qk_aydin"] }
  ]
}
```

> **Not.** Örnekteki `item_zeytinyagi` yalnız örnektir; gerçek gereksinim listesi yan görev kartındaki “Fener Yağı” tarifiyle birlikte WP-5’te tanımlanır. Kitabın doğrulayıcıları (V17, V27–V29) görev *kimliğini, vereni, bölgeyi ve Perde bağını* denetler; aşama gövdelerini denetlemez.

#### 14.2.5 Diyalog çalışma zamanı ve kipler (M-05, M-06) [Ö]

**Düğüm yürütme kuralları** (mevcut dikey dilim biçimi [P] `dialogues_vs.json`):
1. Düğüme girince **önce** `effects[]` çalışır (örn. `cue`, `give_item`, `add_clue`, `set_world_flag`, `add_relationship`, `add_gold`, `add_trait`, `complete_perde`).
2. `route[]` varsa **ilk koşulu sağlayan** hedef seçilir; son kayıt koşulsuz varsayılandır (D08).
3. Aksi hâlde `choices[]` listelenir: koşulu sağlamayan seçenek **gizlenir** ya da `lockedTextKey` ile *kilitli gerekçesiyle* gösterilir; `once: true` seçenek bir kez seçilebilir; seçenek efektleri seçilince çalışır; `tone` etiketi Merhamet/Kurnazlık/Hikmet/Yiğitlik rengini belirler.
4. Düğümde `choices` ve `route` yoksa **otomatik** ilerler (`common.continue`).
5. `style: "letter"` taşıyan düğüm **belge çerçevesiyle** gösterilir (dilimde Murad’ın mektupları böyledir).

**Uyumluluk.** `dialogues_vs_compat.json`, `route`’u “Devam” seçeneklerine açarak yalnız `choices` + `conditions` bilen bir çalışma zamanında da yürütülebilir kılar; `dialogues_vs.json` ise `route`’lu orijinal biçimdir. İkisi *aynı* diyalogları ({{VAL:dlg_nodes}} düğüm) taşır; `dialogues_ana.json` ve `dialogues_ana_compat.json` (P04–P63 taslağı) **aynı iki biçimdedir**.

**Kip alanları** (§6.14; hepsi isteğe bağlıdır, eski veri aynen çalışır):

| Alan | Çalışma zamanı davranışı |
|---|---|
| `mode: "ikili"` (varsayılan) | Sol: oyuncu · sağ: NPC (bugünkü çift portre) |
| `mode: "tanik"` + `cast` + düğümde `listener` | İki NPC karşı karşıya; oyuncu *tanık*; konuşan portre vurgulanır, dinleyen soluk |
| `mode: "topluluk"` + `cast` | ≤ 3 portre gösterilir, fazlası siluet/arka plan; konuşan değişince portre kayar |
| `mode: "solo_ic"` + seçenekte `voice` | Portre yok; iç ses çerçevesi; seçenek rengi `voice` etiketine göre |
| `mode: "solo_belge"` / `speaker: "doc:<npcId>"` | Belge çerçevesi (`style: "letter"` ile eşdeğer; ikisi birlikte desteklenir) |
| `mode: "solo_mono"` | Tek konuşmacı, ortada anlatıcı satırı |
| `mode: "koro"` + `speaker: "crowd"` + `tag` | ≥ 7 konuşan; her konuşana ≤ 1 satır; `tag` (“Bir çocuk”) etiketle gösterilir |

**Portre kuralı.** Ekranda aynı anda **en çok 3 portre**; tanık/topluluk kipinde sol alanı oyuncu *değil*, sahne kadrosu doldurur. Oyuncu portresi yalnız oyuncunun konuştuğu/seçtiği anda belirir.

#### 14.2.6 Han Köşesi hub damlası (M-09) [Ö]

Altı **Han Köşesi** vuruşu (HK1–HK6; P14, P21, P28, P35, P42, P49) Hagop’un hanında oynanır (§6.13). Çalışma zamanı gereksinimi tek bir tetikleyicidir: *“oyuncu `node_sultan_hani` düğümüne girince, ilgili Perde tamam ve bu damla henüz gösterilmediyse, Hagop’un hub damlasını bir kez göster”*. Veri biçimi damla biçimidir (§14.6); özel bir ekran gerekmez. Han Köşesi bir *zorunluluk değildir*: gösterilmese de hiçbir ipucu yolu kapanmaz (HK3’teki “kuyruksuz ğ” ipucu, Üç İpucu Kuralı gereği ikinci bir kipte de verilir, §8.5).

#### 14.2.7 Diğer küçük eklemeler

- **M-10 · `flag_gonul_<npc>`.** Kanonda `initialRel` Defne **78**, Matteo **76**, Eleni **72**’dir; `≥ 90` + mülk koşulu *hikâyeye girmeden* evlenmeye izin verir **[P, N-3]**. Evlilik koşuluna “o NPC’nin gönül yayı tamam” bayrağı eklenir (`flag_gonul_defne` vb., §10.5). Evlilik hâlâ isteğe bağlıdır; hikâyenin hiçbir kapısı evliliğe bağlı değildir.
- **M-11 · Kapı Yolu (P43).** Altı Kapı Hanı’nı bağlayan yolculuk soyutlaması: bir *hızlı seyahat* ödülü. Ekonomiyi (pazar fiyatı, yolculuk maliyeti) **etkilemez**; oyuncuya hikâye ödülü olarak verilir.
- **M-12 · `wisdom` ekseni.** VERI-SEMALARI’ndaki görev ödülü `alignment` yalnız `mercy/cunning/valor` bilir; kod ise **4 özellik** (Yiğitlik, Hikmet, Merhamet, Kurnazlık) tutar **[P, N-4]**. Şemaya `wisdom` eklenir (`q_uyku_sivas` örneği bunu kullanır).
- **Sahne düzeyinde mevsim geçersiz kılma.** Hikâye mevsimi *etikettir*, takvim değildir (§3.4); sahne kaplaması (kar, çiçek) Perde kartından okunur, takvime dokunmaz. Yalnız kozmetiktir; atlanabilir.

### 14.3 Veri dosyaları ve şemaları

#### 14.3.1 Dosya haritası

| Dosya (`data/`) | Ne taşır | Oyuna nasıl girer | Tür |
|---|---|---|---|
| `perde_catalog.json` | **{{VAL:perde}} Perde**: bölge, düğüm, kişiler, kapı, ödül, karar, set/okuma bayrakları, ipucu/tohum/meyve | `StoryRegistry` (yeni) yükler; `StoryCatalog.livingStorySteps` yerine geçer | yeni |
| `kader_kararlari.json` · `ifsalar.json` · `ipuclari.json` · `foreshadow_defteri.json` · `bayrak_sozlugu.json` | Karar, ifşa, ipucu, tohum, bayrak sözlükleri | Doğrulama + Defter metinleri; **çalışma zamanı yalnız bayrak ve ipucu kimliklerini kullanır** (tohum/ifşa tasarım katmanıdır) | yeni |
| `yan_gorevler.json` · `quests_vs.json` | 42 yan görev kartı · dikey dilim görev gövdesi | Görev sistemi (M-07); gövdeler yazım aşamasında tamamlanır | yeni |
| `dialogues_vs.json` (+ `_compat`) · `tr_dialogue_vs.json` | P1–P3 + bir yan görevin iki diyaloğu ({{VAL:dlg_nodes}} düğüm) · {{VAL:dlg_keys}} metin anahtarı | Diyalog çalışma zamanı (M-05) | yeni |
| `dialogues_ana.json` (+ `_compat`) · `tr_dialogue_ana.json` | P04–P63 ana diyalogları — **taslak** ({{VAL:ana_dlgs}} diyalog, {{VAL:ana_nodes}} düğüm) · {{VAL:ana_keys}} metin anahtarı | Diyalog çalışma zamanı (M-05); içe almadan **önce bir insan okuması** önerilir | yeni |
| `tr_story.json` | {{VAL:tr_keys_story}} metin anahtarı (Perde başlık/özet/sahne/bilgi/kanca, karar, Kısım, NPC adı, eşya adı) | `tr.json`’a **birleştirilir** (§14.7) | yeni |
| `npcs_additions.json` | 15 yeni NPC | `npcs.json`’a eklenir (WP-1) | **yama** |
| `eklenen_esyalar.json` · `eklenen_tarifler.json` | 13 yeni eşya · 4 yeni tarif (E-01 dahil) | `items.json`, `recipes.json`’a eklenir (WP-1) | **yama** |
| `migration_map.json` | 16 kanon adım → 17 Perde (`st_9` → P19 + P20) | Göç betiği (§14.8) | yeni |
| `alti_kapi.json` · `kisim_catalog.json` · `sonlar.json` · `muhakeme_taniklari.json` · `iliski_yaylari.json` · `mektuplar.json` · `miths.json` | Kapı/Kısım kartları, sonlar, duruşma, ilişki yayları, mektuplar, masallar | Defter/sonlar/epilog ekranları ve test verisi | yeni |
| `karakter_kitabi.json` | 32 karakter kartı, 21 düet, 66 uzak varlık kanalı, 66 sahne kartı, 7 diyalog kipi | **Yazım hattı verisi** — oyuna girmez (üretim/denetim içindir); *kanallar* damla/Defter girdisi olarak damla dosyasına dönüştürülür | tasarım |
| `tempo_cizelgesi.json` · `arketip_simulasyonu.json` · `dlc_kancalari.json` | Tempo, arketip simülasyonu, DLC kancaları | Denge/QA ve DLC planı | tasarım |

**Yerleşim.** Oyun deposunda önerilen klasör: `assets/content/story/` (veri) ve `assets/content/core/localization/` (`tr.json` birleşik). `pubspec.yaml`’a **yeni klasörü ekleyin** (Flutter’da klasör varlıkları *özyinelemeli değildir*; kanonun `assets/content/core/` ve `.../localization/` için ayrı satır içermesi de buna uygundur **[P]**):

```yaml
flutter:
  assets:
    - assets/content/core/
    - assets/content/core/localization/
    - assets/content/story/
```

**Yükleyici.** `main.dart`’taki `_loadCoreContent()` desenini kopyalayın: `rootBundle.loadString('assets/content/story/perde_catalog.json')` + ilgili sözlükler → `StoryRegistry.fromJsonStrings(...)`. `ContentRegistry.t(key)` eksik anahtarda anahtarın kendisini gösterdiğinden, **yerelleştirme kapsama lint’i** (LT-loc, §14.9) zorunludur.

#### 14.3.2 `perde_catalog.json` alanları

| Alan | Tür | Anlam |
|---|---|---|
| `id`, `no`, `kisim` | string, int, string | `sp_NN_ad`, 1–63, `sk_N_ad` |
| `title`, `titleKey`, `summaryKey` | string | Başlık (≤ 40 krk) ve metin anahtarları |
| `regionId`, `nodeId` | string | Sahnenin yeri (presence override’ın kaynağı) |
| `npcs[]` | string[] | O Perde’de sahnede olanlar (V33 mektup taşıyıcısı da burada) |
| `kind` | enum | `karar`, `sahne`, `zanaat`, `festival`, `kefil`, `arastirma`, `macera`, `kirilma`, `yuzlesme`, `bulmaca`, `yolculuk`, `iliski`, `final`, `kesif` (hepsi ASCII) |
| `beat` | string | Story Circle / Kısım ritmindeki yeri (yazar notu) |
| `gate` | nesne | `afterSimHours` (önceki Perde’den sonra), `cumSimHours` (tempo planı), `needs[]` (`item`/`skill`), `reads[]` (okunan bayrak) |
| `decisionId` | string? | `d_*` ya da kanon `act*` karar anahtarı |
| `setsFlags[]`, `readsFlags[]` | string[] | Bu Perde’nin yazdığı/okuduğu bayraklar (V06–V08) |
| `clues[]`, `plants[]`, `payoffs[]` | string[] | İpucu, tohum, meyve kimlikleri |
| `sideQuests[]` | string[] | Perde’ye bağlı yan görevler (V28) |
| `unlocks` | nesne? | `region?`, `nodes[]` (kanon adımlarda birebir, V15) |
| `enemyId`, `hostage`, `hizir`, `originVariants` | | Düşman, Rehine Perde’si, Hızır izi, köken varyantı bayrakları |
| `letter` | string? | Perde’de verilen mektup (L1–L9, F1, F2) |
| `legacyStepId` | string? | Kanon `st_*` adımı (göç, V14) |
| `reward`, `giveItems[]` | nesne, dizi | Akçe/eşya ödülü (V16) ve verilen eşyalar (`consume:false`) |
| `wordsBudget`, `readMinutes` | sayı | Yazım bütçesi ve okuma süresi (V21) |

#### 14.3.3 Kimlik sözlüğü

{{GEN:kimlik_sozlugu}}

**Kural.** Yeni bir kimlik eklerken önek tablosundaki biçimi izleyin; `build_story.py` kimlik biçimini (V02) ve varlığını (V03) denetler. Kanon kimlikleri **asla yeniden adlandırılmaz** (kayıt dosyalarını kırar).

### 14.4 Şema uzantıları (VERI-SEMALARI’na)

| # | Uzantı | Gerekçe | Karşılık |
|---|---|---|---|
| 1 | Görev ödülü `alignment` → `{mercy, cunning, valor, wisdom}` | N-4, E-02 | M-12 |
| 2 | Görevde `tie: "bagli" \| "baglantili" \| "serbest"` | “Bağlı” rozeti: oyuncuya görevin ana hikâyeyle ilişkisini dürüstçe göstermek (§9.1) | M-08 |
| 3 | Görev `type: "npc_offered"` ve aşama `requirement.type: "wait_days"` | E-05 | M-07 |
| 4 | Diyalog `mode`, `cast`, düğüm `listener`/`with`, `speaker: "doc:…"`/`"crowd"`, seçenek `voice` | Karakter Kitabı | M-06 |
| 5 | NPC `reactiveGreetings` (planlı) + yeni koşul anahtarları (§14.6) | E-10 | M-09 |
| 6 | Perde kataloğu şeması (§14.3.2) | Hikâye kodda değil veride | M-01 |

**ink / Yarn isteğe bağlıdır.** Kitabın JSON biçimi **ink’e bağımlı değildir** [W: ink ve Dart çalışma zamanı, bkz. §4.2]. Ekibiniz ink ya da Yarn’da taslak yazmak isterse bir **dönüştürücü** (WP-8) yazılır: ink/Yarn → `dialogues` JSON. Dönüştürücü şunu denetlemelidir: bir ink düğümü ≤ 140 karakter, bir seçenek ≤ 90 karakter, her seçeneğin bir `tone` etiketi (isteğe bağlı) ve bilinen kimlikler. **Kural:** dönüştürülmüş JSON da `build_dialogue.py`’den geçer.

### 14.5 Bir Perde’nin ömrü — P02 “Mühürlü Zarf” uçtan uca

Aşağıdaki akış, tek bir gerçek Perde’nin veriden oyuna yolculuğudur (gerçek kimlikler paketten alınmıştır).

| # | Adım | Veri | Çalışma zamanı |
|---|---|---|---|
| 1 | **Kapı açılır** | `sp_02_muhurlu_zarf` · `gate.afterSimHours = 1,5`; önceki Perde `sp_01_pusula_dondu` tamam | Durum `kilitli → hazir`; han kartında Hagop’un üstünde **sarı işaret** |
| 2 | **Presence** | `nodeId: node_sultan_hani`, `npcs: [npc_hanci_hagop, npc_mahmut]` | Mahmut (kâtip) bu Perde süresince handa görünür |
| 3 | **Diyalog başlar** | `dlg_sp02_muhurlu_zarf` (40 düğüm, `startNode: n01`) | Durum `aktif`; ilk düğümde `cue: zarf_acilis` |
| 4 | **İpucu** | Düğüm `n02`: `add_clue clue_murad_el_yazisi` | Defter “İpuçları”na düşer |
| 5 | **Karar** | `decisionId: d_han_ruhsati` (D02) — üç seçenek | Seçenek efektleri: `set_world_flag flag_ruhsat_ode` + `add_gold −60` + `add_trait kurnazlik 8` **ya da** `flag_ruhsat_hagop_kefil` **ya da** `flag_ruhsat_direnis` + `flag_konsey_dikkat_1` |
| 6 | **Mektup** | `letter: L1` (taşıyıcı Hagop) | `clue_pecel_ulak` ve L1 metni Defter “Mektuplar”a işlenir |
| 7 | **Kapanış** | Düğüm `n22`: `add_gold 60`, `add_trait hikmet 5`, `complete_perde sp_02_muhurlu_zarf` | Durum `aktif → tamam`; ödül = kanon `st_1_hagop_zarf` ile **aynı** (60 akçe, Hikmet +5) |
| 8 | **Tohum** | `plants: fs_ruhsat_damgasi, fs_hagop_ak_damga` | Yalnız tasarım: karşılığı ileride (V11/V12 doğrular) |
| 9 | **Yan görev** | `sideQuests: sq_kervan_tekeri` (kanon görev; açılış Perde’si 2, ana hatla bağ P2 ve P6) | Hagop’un teklifi Perde 2’den itibaren açıktır; ödül kanondur (190 akçe) |
| 10 | **Sıradaki kapı** | `sp_03_kekik_murekkep` · `afterSimHours = 2,5`; 4 × `item_dag_kekigi` gerekir | Kapı 2,5 simüle saat sonra açılır; ≈ 4 sim. saat/gün → **tek oturumda** denk gelir |

Bu akış 63 Perde’nin tamamı için *aynıdır*; yalnız `kind`, `gate.needs` ve karar bayrakları değişir.

### 14.6 NPC tepkisi, damlalar ve kapalı koşul sözlüğü

#### 14.6.1 Neden “kapalı” sözlük?

Koşul alanı serbest metin ya da ifade (`a && b`) olursa **doğrulanamaz**; yazar yanlış yazar, hata oyun içinde sessizce “koşul hep yanlış” olur. Kitap bu yüzden **kapalı bir koşul sözlüğü** kullanır: sözlükte olmayan anahtar doğrulayıcıda hata verir (D07).

**Bugün dilimde kullanılan koşullar [P] (`build_dialogue.py`, `COND_KEYS`):** `origin`, `hasItem {itemId, qty}`, `worldFlag`, `notWorldFlag`, `minGold`, `minSkill`, `minTrait`, `minRelationship`.

**Damla ve tepkisel selamlama için önerilen eklemeler [Ö]:**

| Anahtar | Anlam | Örnek |
|---|---|---|
| `nodeId` / `regionId` | Oyuncunun bulunduğu yer | `"node_sultan_hani"` |
| `season` / `phase` | Takvim mevsimi / gün evresi (`dawn`, `day`, `dusk`, `night`) | `"winter"`, `"night"` |
| `afterPerde` / `beforePerde` | Hikâye ilerlemesi | `"sp_24_kizil_muhur"` |
| `perdeActive` | Belirli Perde etkin | `"sp_32_buyuk_kogus"` |
| `activity` + `minCount` | Son eylem (toplama/üretim/yolculuk) ve sayısı | `{"gather":"item_dag_kekigi","min":20}` |
| `hasMark` | Oyuncu ak damga taşıyor mu | `true` |
| `mentioned` | Bir uyuyanın adı anıldı mı (Defter/diyalog) | `"uyuyan_zehra"` |

Koşullar *AND* ile birleşir; `OR` gerekiyorsa iki ayrı kayıt yazılır. Her damla/selamlama listesi **koşulsuz bir varsayılanla biter** (D08’in damla karşılığı).

#### 14.6.2 Damla kaydı biçimi [Ö]

```json
{
  "id": "drip_han_gece_kase",
  "textKey": "drip.han_gece_kase",
  "when": { "nodeId": "node_sultan_hani", "phase": "night", "season": "winter" },
  "once": true,
  "cooldownGameDays": 0
}
```

**Kurallar.** (1) **1–3 satır**, seçenek istemez; (2) `once: true` ya da `cooldownGameDays ≥ 1` — *her damlanın bir tekrar kuralı vardır* (aksi hâlde oyuncu aynı cümleyi yüz kez okur); (3) damla **ipucu taşıyabilir ama taşımak zorunda değildir** (ipucu taşıyorsa Üç İpucu Kuralı’na bağlıdır, §8.3); (4) damla oyuncunun adını/cinsiyetini içermez; ikinci tekil, şimdiki zaman. **Veri durumu:** bu paket **12 örnek damla metni** verir (§16.9); `damlalar.json` (≈ 150–250 kayıt) yazım hattının çıktısıdır, bu pakette *üretilmemiştir*.

#### 14.6.3 NPC `reactiveGreetings` [Ö]

VERI-SEMALARI §6’nın planlı biçimidir **[P: planlı, kodda yok]**: her NPC için koşullu selamlama listesi, **ilk eşleşen kazanır**, son kayıt koşulsuz varsayılandır.

```json
{
  "id": "npc_hanci_hagop",
  "reactiveGreetings": [
    { "conditions": { "worldFlag": "flag_hizir_1" },  "textKey": "npc.hagop.greet.hizir" },
    { "conditions": { "phase": "night" },               "textKey": "npc.hagop.greet.night" },
    { "conditions": {},                                  "textKey": "npc.hagop.greet.default" }
  ]
}
```

*(Örnekte yalnız NPC kaydının ilgili alanı gösterilmiştir; geri kalan kanon alanlar — `dayLine`, `nightLine`, `initialRel`… — aynen sürer.)*

**Yazım hedefi.** Her **A-çekirdek** karakter için 6–8, **A-kefil** için 4–6, **B** için 2–3 selamlama; bunlar `dayLine`/`nightLine`’ın *yerine geçmez*, üstüne eklenir (kanon alanlar korunur).
