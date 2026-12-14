### 14.7 Yerelleştirme, Defter ve Seyahatname

> **Kural.** Oyuncunun gördüğü *her* cümle bir `tr.json` anahtarıdır; kodda gömülü Türkçe cümle yoktur (§14.1, ilke 3). Bu bölüm anahtarların nereden geldiğini, nasıl birleştirildiğini, nasıl denetlendiğini ve Defter/Seyahatname ekranlarının hangi anahtarları gösterdiğini anlatır.

#### 14.7.1 Anahtar kalıpları [P/Ö]

| Kalıp | Adet | Örnek | Rol |
|---|---|---|---|
| `story.<perde>.title` | 63 | `story.sp_01_pusula_dondu.title` | Başlık, ≤ 40 karakter (V18) |
| `story.<perde>.sum` | 63 | … `.sum` | Özet, ≤ 62 sözcük; **Seyahatname girdisi** ve “Şimdiye dek” kartı |
| `story.<perde>.scene1` … `scene3` | 189 | … `.scene1` | Sahne **künyesi** (yazar notu: yer, amaç, varyant); oyuncuya *gösterilmez* |
| `story.<perde>.info` | 63 | … `.info` | ≤ 140 karakter; Perde işaretinin ipucu satırı |
| `story.<perde>.hook` | 63 | … `.hook` | ≤ 140 karakter; Perde sonu kancası; Defter’de “Sıradaki” satırı |
| `story.decision.<Dxx>.q` · `.title` · `.<seçenek>` | {{VAL:tr_k_decision}} | `story.decision.D02.ode` | 15 karar sorusu + başlığı + seçenek etiketleri |
| `story.kisim.<n>.name` | {{VAL:tr_k_kisim}} | `story.kisim.1.name` | Kısım adı |
| `npc.<ad>.name` | {{VAL:tr_k_npc}} | `npc.belkis.name` | Yeni NPC’lerin `nameKey`’i (kanon `npcs.json` deseni **[P]**) |
| `item.<ad>.name` | {{VAL:tr_k_item}} | `item.tunc_kulce.name` | Yeni eşyaların `nameKey`’i |
| `rec.<ad>.name` | {{VAL:tr_k_rec}} | `rec.tunc_kulce.name` | Yeni tariflerin `nameKey`’i |
| **`tr_story.json` toplamı** | **{{VAL:tr_keys_story}}** | | |
| `dlg.<kısa>.<düğüm>` · `quest.…` · `common.continue` | **{{VAL:dlg_keys}}** | `dlg.sp01.n03.c1` | Dikey dilim diyalogları (`tr_dialogue_vs.json`, §15) |
| `dlg.<kısa>.<düğüm>` · `common.continue` | **{{VAL:ana_keys}}** | `dlg.sp07.n14.c1` | Ana hikâye diyalogları P04–P63 (`tr_dialogue_ana.json`; **taslak**, §15) |

Kanon `tr.json` eşya adlarında iki desen kullanır (`item.miras_yildizi.name` ve `item.item_wpn_celik_kilic.name`) **[P]**; yükleyici *`nameKey` alanını okuduğundan* desen önemli değildir — önemli olan JSON’daki `nameKey` ile `tr` anahtarının aynı olmasıdır (LOC02, V35).

> **Veri durumu (dürüst tablo).**
> **Tam yazılı, oyuna hazır:** 63 başlık, 63 özet, 63 bilgi, 63 kanca, 15 karar (soru + başlık + seçenekler), 9 Kısım adı, 15 NPC + 13 eşya + 4 tarif adı.
> **Taslak olarak yazılı (betik denetimli, insan okumadı, oynanmadı):** {{VAL:perde}} Perde’nin tamamının diyaloğu — P01–P03 dikey dilim ({{VAL:dlg_nodes}} düğüm) ve P04–P63 ({{VAL:ana_dlgs}} diyalog, {{VAL:ana_nodes}} düğüm) — ile {{VAL:side_new}} yeni yan görev kartından {{VAL:side_written}} tanesinin diyalogları ({{VAL:side_dlgs}} diyalog).
> **Künye düzeyinde:** 189 sahne satırı (`scene1–3`) — sahne *amacıdır*, sahne *metni* değil; diyaloglar bunlara dayanır ama onların yerine geçmez (§17.10).
> **Yazılmadı:** 60 ipucunun Defter satırları (`clue.<id>.text`), 11 mektubun JSON metni (dokuzu §16.5’te örnek olarak yazılıdır; ana diyaloglardaki mektup düğümleri `style: letter` ile metni diyalog içinde taşır ve `mektuplar.json` künyelerine anahtarla bağlanmamıştır), damlalar (≈ 150–250 kayıt; 12 örnek §16.9’da), kalan {{VAL:side_unwritten}} yan görevin diyalogları, NPC `reactiveGreetings` listeleri. Bunlar **WP-6 ve yazım hattının** işidir (§14.10).

#### 14.7.2 Birleştirme kuralları [Ö]

1. **Kitap yalnız yeni anahtar ekler;** kanon anahtarı değiştirmez.
2. Aynı anahtar iki dosyada **farklı** değerle varsa birleştirme *hata verir* — sessiz ezme yoktur (LOC01).
3. **Önerilen yükleme biçimi:** `tr.json` kanon olarak kalır; `tr_story.json` ve `tr_dialogue_vs.json` **ayrı dosya** olarak, aynı `ContentRegistry` sözlüğüne sırayla eklenir (`main.dart`’taki on JSON yükleme desenine iki satır ekleme **[P: desen]**). Böylece kanon dosyasının diff’i temiz kalır; kitap güncellemesi iki dosyayı değiştirmekten ibarettir. Klasörü `pubspec.yaml`’a **elle** ekleyin (§14.3).
4. `ContentRegistry.t(key)` eksik anahtarda **anahtarın kendisini** gösterir **[P]** — bu yüzden “kapsam denetimi” (LOC02) yalnız öneri değil, **zorunlu CI adımıdır**; yoksa oyuncu ekranda `story.sp_23_…` görür.

#### 14.7.3 Türkçe yazımın “değişkensiz” kuralı [Ö; K11, §17.9]

Türkçe ekler ünlü uyumuna, ünsüz yumuşamasına ve kaynaştırma harfine uyar (*Hagop’un · Zümrüt’ün · Ahi’nin · kitabı · kefile*); bir cümleyi `{ad}` yer tutucusuyla kurup ekleri koda bırakmak **hatalı** metin üretir. Kitabın kuralı bu yüzden basittir:

- **Yer tutucu yok** (`{ad}`, `%s`, `${…}`): her cümle kendi kendine yeterli ve tam yazılır.
- **Oyuncu adı hikâyede geçmez:** oyuncuya *ikinci tekil şimdiki zamanla* (“sığınırsın”), ya da kervan geleneğiyle “Evlat”/“Gezgin” diye seslenilir; cinsiyet ve ad bildirilmez.
- **NPC ve eşya adları cümle içinde sabit yazılır.** Bir adı sonradan değiştirmek isterseniz `lint_loc.py --names` ile (adların hangi metinlerde geçtiğini sayar) *arama–değiştirme listesi* üretin; ekleri elle düzeltin.
- **Tipografi:** tırnak “ ”, kesme ’, üç nokta …; düz `"` ve `'` yasaktır (LOC06) — çünkü karışık tırnaklar yazı tipinde tutarsız görünür ve arama–değiştirmeyi bozar.

#### 14.7.4 Yerelleştirme lint’i — `lint_loc.py` (LT-loc, LT11, LT12) [Ö; çalıştırıldı]

`calc/lint_loc.py` kitap verisini kanon `tr.json` ile birleştirir ve altı sınıf denetim yapar:

| Kod | Denetim | Düzeyi |
|---|---|---|
| **LOC01** | Birleştirme çakışması (aynı anahtar, farklı değer) | HATA |
| **LOC02** | Başvurulan her anahtar var (`…Key` alanları + kalıp anahtarları: Perde, karar, Kısım) | HATA |
| **LOC03** | Hiçbir veri başvurmayan anahtar | UYARI |
| **LOC04** | Boş ya da yer tutucu değer (`değer == anahtar`, `item_…` gibi kimlik, TODO/XXX) | HATA |
| **LOC05** | Uzunluk: başlık ≤ 40, bilgi/kanca ≤ 140 karakter, özet ≤ 62 sözcük, düğüm ≤ 140, seçenek ≤ 90 (LT12) | HATA |
| **LOC06** | Biçem: yer tutucu, düz tırnak/kesme, çift boşluk, `...`, eşleşmeyen “ ”, bozuk UTF-8 | HATA |

**Durum (dürüst).** Betik kitap verisinde **hata 0, uyarı 0** verir; ayrıca dokuz kasıtlı hata (kanonla çakışma, eksik anahtar, yer tutucu ad, uzun başlık, uzun düğüm, `{ad}`, düz kesme, `...`, çift boşluk, eşleşmeyen tırnak, başvurulmayan anahtar) enjekte edilen bir kopyada **hepsini yakaladı** (yalnız bu kitabın verisiyle sınandı; sizin birleştirilmiş `tr.json`’unuzda ilk çalıştırmada kanon kaynaklı uyarılar çıkması beklenir). Bu betik, hikâyenin *“yer tutucu ad”* hatasını (V35) ve *“anahtar var ama boş”* hatasını yakalamak için eklenmiştir.

#### 14.7.5 Defter ve Seyahatname — ekranlar ve veri kaynakları [Ö]

Kanonda Defter bir **günlük satırı listesidir** (`journalLog`, ≤ 24 satır) **[P]**. Kitap, ona şu bölümleri **ekler** (yeni ekran şart değil: aynı Defter’e sekme/başlık olarak girer):

| Bölüm | Gösterdiği | Veri kaynağı | Kural |
|---|---|---|---|
| **Şimdiye dek** | Son üç *tamam* Perde’nin `sum`’ı + etkin Perde’nin `hook`’u | `tr_story` | Oyuncu **7+ gün** dönmediyse kendiliğinden açılır; “Atla” vardır; yalnız *tamam* Perde’ler (spoiler yok) (§3.4) |
| **Yol** | Etkin Perde: `title` + `info`; bekleniyorsa “Hagop seni bekliyor (≈ 2 sa)” gibi *hikâye içi* gerekçe | `gate.afterSimHours` | Saniye sayacı gösterilmez; bekleme sıcak bir cümledir |
| **İpuçları** | İfşa başlığı altında gruplu satırlar (ör. “Tanıdık bir iz: …”) | `ipuclari.json` + `clue.<id>.text` *(yazılmadı)* | **Kaçırılamaz:** her Perde kendi ipuçlarını otomatik ekler (§8.3); ifşa gerçekleşene dek ifşanın *içeriği* yazılmaz |
| **Mektuplar** | L1–L9 ve sahte F1/F2 | `mektuplar.json` | Okunmamış rozeti; “getiren: Hagop” satırı; sahte mektup, sahteliği ifşa edilene dek *gerçek gibi* görünür |
| **Kefiller** | Altı kart: kefalet durumu, oy durumu | `flag_kefalet_*`, `flag_oy_*` | Kişi başı “yanında / henüz değil”; **toplam sayaç ve W yoktur** |
| **Yan görevler** | Etkin / bekleyen / biten; **Bağlı** rozeti | `yan_gorevler.json` (`tip`) | Rozet yalnız *Bağlı* düzeyine (tip A, B, C, E, F; §9.1); *Çevrel* ve *Serbest* rozetsizdir — oyuncuya “bunu yapmasan da ana hikâye kilitlenmez” dürüstçe söylenir |
| **Seyahatname** | Biten her Perde için bir girdi: `title` + `sum`; “Kararların” altında *seçilen seçeneğin etiketi* | `tr_story` | Anlatı arşividir (salt okunur); **sonuç** ya da *seçilmeyen yol* gösterilmez |

**Seyahatname’nin adı** Evliya Çelebi’nin *Seyahatname*’sinden esinlidir (§4.4): gezginin dünyayı *anlatarak* kaydetmesi. Girdiler ikinci tekil şimdiki zamanla (“Fırtınada Sultan Hanı’na sığınırsın.”) yazılmış `sum` metinleridir — yani **Seyahatname için ayrı bir metin yazılmaz**.

**Gizli tutulanlar [P: tasarım kararı].** Muhakeme ağırlığı **W** hiçbir ekranda sayı olarak görünmez (§11.3); Defter yalnız “tanık çağrıldı ✓” der. Hızır izleri Defter’de *adlandırılmaz* (§11.4). Gizli son D’nin şartları listelenmez; yalnız epilogda “bir yer boş kaldı” gibi bir kare görünür.

**Erişilebilirlik [W + Ö].** “Şimdiye dek” kartı için gerekçe oyun erişilebilirlik kılavuzlarındadır (Xbox *109* ve Guild Wars 2 *Story Journal*, bkz. §3.4). Defter metni yazı boyutu ayarına uyar; durum **yalnız renkle** verilmez (ak/kızıl damga için simge + etiket); her satır ekran okuyucu için tam cümledir.

---

### 14.8 Kayıt göçü — eski kayıttan yeni kayda

> **Önce kural.** Eski sürümdeki oyuncunun **hiçbir ilerlemesi, ödülü ya da kararı kaybolmamalı**; ayrıca **hiçbir ödül iki kez verilmemeli**. Göç bunu *yalnız Perde durumunu ve bayrakları yazarak* yapar: akçe, eşya, özellik ve XP’ye **dokunmaz** (eski motor bunları zaten verdi).

#### 14.8.1 Ne taşınır? [P → Ö]

| Eski kayıt alanı [P] | Yeni karşılığı [Ö] | Not |
|---|---|---|
| `currentStoryStepIndex` (0–16) | `completedPerdeIds` + `activePerdeId` + `storyVersion: 2` | Kural: §14.8.2 |
| `permanentStoryDecisions` (kanon 3 karar) | **Aynı harita** (değerler kanon seçenek kimliği) + kitap bayrağı | Seçenek eşlemesi: tablonun hemen altında |
| `journalLog` (≤ 24 satır) | Değişmez | Seyahatname ayrı veridir; eski satırlar korunur |
| `declinedSideQuestCooldownUntilDay` | Değişmez | Yalnız yan görev (§14.2.2) |
| Kanon `sq_*` yan görev durumları | Değişmez | Kitap onlara yalnız Perde bağı ekler |
| Akçe, envanter, beceri, XP, ★ | Değişmez | Göç ödül **vermez**, **almaz** |

**Kanon karar seçenekleri → kitap bayrağı** (kanonun üç kararı: D01, D09, D14; kanon seçenek kimliği olduğu gibi kalır, yalnız kitap bayrağı eklenir):

{{GEN:canon_secenekler}}

#### 14.8.2 Göç kuralı

> **Eski kayıtta `k` adım tamamlanmışsa (indeks `k`): o adımların eşlendiği Perde’lerin *en büyük numarasına kadar* (dahil) bütün Perde’ler `tamam` sayılır; etkin Perde **bir sonraki numaradır**.**

**Neden güvenli?** Perde sırası ana hikâye sırasıdır ve kanon adımlar bu sıranın artan bir alt kümesidir (V14). Aradaki *kanon dışı* Perde’ler (örn. P01, P04, P06) kanonda hiç var olmadığından oyuncudan hiçbir ödül *beklenmiyordu*; onları “tamam” saymak ne ödül çalar ne de ödül yaratır. Kural **V34** ile her indeks için (0–16) benzetilir: etkin Perde vardır, kapı bayrakları edinilebilir, kapıda gereken hikâye eşyaları edinilebilir.

**Eşleme tablosu** (`migration_map.json`; 16 adım → 17 Perde: `st_9` iki Perde’ye bölünür — P19 95 akçe, P20 185 akçe + `item_deniz_pusulasi`; harita son Perde’yi taşır):

{{GEN:migration}}

#### 14.8.3 Göç sonrası durum — 17 kanon ilerleme noktası

{{GEN:migration_durumlari}}

**Sütunlar.**
- **Otomatik set: kapı bayrakları** — yalnızca **P38** bir kapı bayrağı *ister* (`flag_kefalet_sivas/ankara/samsun/mersin/aydin`, bu bayraklar P07, P14, P21, P27, P33’te set edilir). Atlanan Perde’ler bu bayrakları yazmadığından **göç onları yazmazsa** `st_15`’e dek gelmiş ama P38’e ulaşamayan bir oyuncu *kilitlenir*. V34’ün bulduğu soft-lock budur; tabloda hangi indekste hangi bayrakların yazılacağı görünür. P38’i *tamam* sayan indekslerde (15, 16) bayrak gerekmez.
- **Hızır izleri [Ö]** — atlanan Perde’lerde (P01, P17, P34) fırsat *hiç sunulmadığı* için iz **hediye edilir**; aksi hâlde indeks ≥ 9 oyuncularda en çok iki iz kalır ve gizli son D baştan kapanır. Bu bir *sürüm değişikliğinin* oyuncuya cezası olmamalıdır. Kapatmak isterseniz D göçlü kayıtlarda kilitli kalır — ve bunu duyurmalısınız.
- **Verilen hikâye eşyaları [Ö]** — atlanan Perde’lerin *sunum* eşyaları (pusula kapağı, Mühür Parçaları, Bedesten anahtarı…). **Kapıda tüketilenler** (demir anahtar, kilim) ve **kanon adım ödülü olanlar** (`item_demir_kilic`, `item_deniz_pusulasi`, `item_pot_panzehir`; eski motor verdi) hariçtir. *Mantık her zaman bayrakla kurulur; eşya sunumdur* — hiçbir kapı bu eşyalara bağlı değildir (V34 taraması).
- **Defter’e işlenen ipucu [Ö]** — atlanan Perde’lerin ipuçları Defter’e *“hatırlanan”* olarak yazılır (`retro: true`); böylece sonraki ifşalar “üç ipucu” adaletini korur. İsteğe bağlıdır; kapatılırsa ifşalar yine yapılır, yalnız *önceden ekilmiş* hissi azalır.

#### 14.8.4 Kanon karar seçenekleri → kitap bayrakları

Eski kayıtta saklanan yalnız **kanon seçenek kimliğidir**. Göç, o kimliği aşağıdaki tablodan okuyup kitabın bayrağını yazar; özellik, akçe, eşya, ★ ve kalıcı bonus **yeniden verilmez** (eski motor verdi) — tabloda yalnız *kanonla birebir olduklarını* göstermek için durur:

{{GEN:canon_secenekler}}

#### 14.8.5 Sözde kod [Ö — çalıştırılmadı]

```text
migrate(save):
  if save.storyVersion >= 2: return save                     # idempotent
  k    = save.currentStoryStepIndex                          # [P] 0..16
  last = max(perdeNo(migration_map[i].newPerdeId) for i in 0..k-1, default 0)
  save.completedPerdeIds = [perde.id for perde in catalog if perde.no <= last]
  save.activePerdeId     = catalog.byNo(last + 1).id         # last == 63 değilse
  save.perde[activePerdeId] = { state: "hazir", readyAtSimSec: now }   # göçlü oyuncuyu bekletme

  for (decisionKey, canonOpt) in save.permanentStoryDecisions:
      save.worldFlags += canon_secenekler[canonOpt].flag     # ödül YOK
  save.worldFlags += gateFlagsFor(k)                         # migration_states.json: autoSetFlags
  save.worldFlags += hizirFlagsFor(k)                        # [Ö] hediye
  save.inventory  += grantItemsFor(k)                        # [Ö] yalnız yoksa
  save.clues      += autoCluesFor(k) as retro                # [Ö] isteğe bağlı

  save.storyVersion = 2
  save.currentStoryStepIndex = canonStepsCompleted(save)     # çift yazma: geri dönüş için
  return save
```

**Çift yazma [Ö].** İlk iki sürümde yeni motor `currentStoryStepIndex`’i *türetilmiş alan* olarak yazmaya devam eder (tamam sayılan kanon adım sayısı; `st_9` için *P20* tamamlanınca sayılır). Yeni sürümden eski sürüme dönülürse kayıt bozulmaz; ikinci sürümden sonra alan silinir.

#### 14.8.6 Göçün oyuncuya etkisi — dürüst tablo

| Konu | Göçlü oyuncuda | Telafi |
|---|---|---|
| Atlanan Perde’lerin **sahneleri** | Oynanmaz | Seyahatname girdileri + “Şimdiye dek” kartı (okunur) |
| Atlanan Perde’lerin **yan görevleri** | `avail` Perde’si atlandıysa **açık kalır** (V27) | Oyuncu isterse yapar |
| **Kefil oyu** (`flag_oy_*`) | Otomatik **verilmez** | Oy yan görevleri açık; A güçlü ve D için yapılabilir — *benzetim yalnız kapı erişimini doğrular, son erişimini değil [?]* |
| **Kanon karar** (D01, D09) | Kitap bayrağı yazılır; *yankı görevi* açılır | — |
| **Muhakeme W** | Atlanan tanıklar yan görevle sonradan toplanabilir | Tanık eksikliği P62’yi kilitlemez (§11.3) |
| **Hızır izleri** | Atlananlar hediye [Ö] | Kapatılabilir; D etkilenir |
| **Epilog (P63) — `k = 16`** | P01–P62 *tamam* sayılır; oy/tanık bayrakları boş → **W = 0, kırılgan epilog** | Oyuncu zaten eski sürümde bitirmişti; kanon son bayrağı (`flag_son_a/b/c`) yazıldığından *doğru son* gösterilir |

---

### 14.9 Doğrulama ve test planı

Üç katman vardır; *alttaki üsttekinden ucuzdur* ve önce çalıştırılır.

| Katman | Ne | Kim çalıştırır | Nerede |
|---|---|---|---|
| **1 — Kitap doğrulayıcıları** | Kitabın *kendi verisinin* iç tutarlılığı | Siz/CI (kitap güncellenirse) | `calc/build_story.py`, `build_dialogue.py`, `build_char.py` |
| **2 — Entegrasyon lint’leri (LT)** | *Birleştirilmiş oyun verisinin* tutarlılığı | CI (her derlemede) | Kendi projeniz — `lint_loc.py` hazır, kalanı şartname |
| **3 — Elle oyun testleri (T)** | Oyun gerçekten oynanıyor mu | QA / siz | Cihaz + emülatör |

**Kitap doğrulayıcılarını çalıştırma** (kitabın paketinde; `python3 -I` ile, çünkü betikler yalnız yerel veri okur):

```bash
cd docs/story/calc
python3 -I build_story.py    ../data/canon ../out    # V01–V{{VAL:checks_story}}  (63 Perde, kararlar, ipucu, tempo, göç, şema)
python3 -I build_dialogue.py ../data/canon ../out    # D01–D{{VAL:checks_dialogue}}  (dikey dilim diyalogları)
python3 -I build_char.py     ../out                  # C01–C{{VAL:kk_checks}}  (Karakter Kitabı)
python3 -I build_dialogue.py ../data/canon ../out ana  # {{VAL:checks_ana}} denetim  (ana diyaloglar P04–P63; build_char’tan SONRA)
python3 -I lint_loc.py --canon-tr ../data/canon/tr.json --data ../out/data
```

#### 14.9.1 V-denetimleri ({{VAL:checks_story}})

{{GEN:dogrulama}}

> **Bu denetimlerin sınırı.** Hepsi *kitabın kendi verisinin iç tutarlılığını* ölçer; **oyunun çalıştığını, hikâyenin iyi olduğunu ya da ekonominin dengeli olduğunu söylemez** (§20). V16 ve V34, **kanonun statik okumasından** çıkarılmış anlık görüntüye (`data/canon/story_steps_extract.jsonl`, `story_options_extract.json`) dayanır; sizin dalınızda kanon değiştiyse bu anlık görüntüyü yeniden çıkarın (LT09).

**Mutasyon sınaması (bu oturumda yeniden çalıştırıldı).** Doğrulayıcıların gerçekten hata yakaladığı, kasıtlı bozulmuş kopyalarla sınandı: **V35** için üç mutant (geçersiz nadirlik, yer tutucu ad, aşırı tarif süresi) ve **V16** için iki mutant (bir adım akçesini 220 → 221 yapmak; kanon seçenek eşlemesinde yinelenen kimlik) — beşi de yakalandı; **Karakter Kitabı** için dokuz mutant (ses imzası çalma, bir Han Köşesi vuruşunu silme, beat sırasını bozma, iki karaktere aynı tema yanıtı, tanık sahnesinde sahnede olmayan kişi, kanal boşluğu, uzak kanalın aracısı sahnede değil, P24’ten önce Konsey adı, 140 karakteri aşan kanal satırı) — dokuzu da yakalandı. Bu, “yeşil”in *anlamsız yeşil* olmadığını gösterir; yine de doğrulayıcıların yakalamadığı hata sınıfları vardır (üslup, mizah, sesin doğallığı). Diğer V-denetimlerinin mutasyon sınaması bu sürümde **yeniden yapılmadı** [?].

#### 14.9.2 Entegrasyon lint’leri (LT01–LT17, LT-ekonomi, LT-loc)

| Kod | Denetim | Karşılığı | Durum |
|---|---|---|---|
| **LT01** | Her JSON geçerli, UTF-8, BOM yok | — | şartname (`python3 -m json.tool`) |
| **LT02** | Kimlikler ASCII + önek | V02 | port edilir |
| **LT03** | Her başvurulan NPC/düğüm/eşya/bölge/düşman/tarif/beceri **birleşik içerikte** var | V03 | port edilir |
| **LT04** | Perde zinciri: sıra, kapı, bölge/düğüm açılışı | V01, V04, V05 | port edilir |
| **LT05** | Bayrak: set ⇄ okuma, ileri okuma yok | V06–V08 | port edilir |
| **LT06** | İfşa için ≥ 3 ipucu, ≥ 2 kip; tohum ⇄ meyve | V09–V12 | port edilir |
| **LT07** | Diyalog grafı: ulaşılabilir, çıkışı var, hedef var | D01–D03 | port edilir |
| **LT08** | Efekt/koşul **kapalı sözlükte** | D06, D07 | port edilir |
| **LT09** | **Kanon ödül sadakati:** `StoryCatalog` ↔ Perde/seçenek ödülü | V14–V16 | **Dart çıkarıcı yok** — anlık görüntü elle çıkarıldı; sizin dalınızda yeniden çıkarın |
| **LT10** | **Yetim yazma/okuma** yok | V06, V07 | port edilir |
| **LT11** | Yerelleştirme kapsamı (kullanılan anahtar var; kullanılmayan uyarı) | LOC02, LOC03 | **hazır** (`lint_loc.py`) |
| **LT12** | Metin sınırları (≤ 40 / ≤ 62 sözcük / ≤ 140 / ≤ 90) | V18, D04, LOC05 | **hazır** |
| **LT13** | **Kefil-oy erişilebilirliği:** altı oy bayrağının her biri ≥ 1 yoldan edinilebilir; oy yan görevi bölge açıldıktan sonra *hep* açık | V24–V27 + yan görev şartları | port edilir (§10.6 bütçesiyle birlikte) |
| **LT14** | `mode` yedi kipten biri | — (alan yeni) | şartname; alan eklenince devreye girer |
| **LT15** | `cast` ⊇ {konuşmacılar, `with`, `listener`} | — | şartname |
| **LT16** | `doc:`, `crowd`, `voice` yalnız ilgili kiplerde | — | şartname |
| **LT17** | Aynı anda ≤ 3 portre; ≥ 7 konuşmacı varsa `koro` ve kişi başı 1 satır | C13 benzeri | şartname |
| **LT-ekonomi** | Perde + seçenek + yan görev ödülleri akçe/saat eğrisiyle uyumlu | — | **elle/benzetim — yapılmadı** (§12.5, §19) |
| **LT-loc** | LOC01–LOC06 | `lint_loc.py` | **hazır** |

**Önerilen CI sırası:** LT01 → LT02–LT08, LT10 → LT09 → LT11, LT12, LT-loc → LT13 → LT14–LT17 → *(elle)* LT-ekonomi. Hızlı olanlar (JSON, kimlik, yerelleştirme) her *commit*’te; yavaş olanlar (göç benzetimi, arketipler) her *birleştirme*de.

#### 14.9.3 Elle oyun testleri (T1–T12)

| Kod | Test | Adımlar (özet) | Beklenen |
|---|---|---|---|
| **T1** | **Sıfırdan bitir** | Yeni oyun → hızlandırma/sürekli oynama ile P63’e | Hiçbir Perde kilitlenmez; log temiz; akçe/eşya/XP kanon ödül toplamlarıyla uyumlu |
| **T2** | **Arketip koşuları (7)** | §11.2 tablosundaki yedi tip için karar/oy/Hızır seçimlerini uygula | Her tip tabloda yazılı sona ulaşır; **D yalnız Merhametli ve Hızır’ın Misafiri**’nde açılır |
| **T3** | **Çevrimdışı** | Uygulamayı ≥ 6 sa kapat | Sim-saat işler, kapı açılır; **Perde kendiliğinden oynanmaz** (oto-karar yok) |
| **T4** | **Göç** | Eski sürümden gerçek kayıt: indeks **0, 5, 15, 16** | §14.8.3 tablosundaki etkin Perde; kapı bayrakları; **ödül çifte verilmez**; `currentStoryStepIndex` geri yazılır |
| **T5** | **Ret / Sonra** | Aynı Perde’de Ret ×3; ayrı Perde’de Sonra | Ret en çok **2** kez yeniden teklif, sonra bekler; Sonra → `ertelendi`; yan görev cooldown’u bozulmaz |
| **T6** | **Oy yok → P57/P62** | Hiç Kefil oyu vermeden P57’ye gel | P57 çağrısı açık (`needs: []`); P62 açık; **C her zaman seçilebilir** |
| **T7** | **W = 0** | Hiç tanık toplamadan P60–P62 | Muhakeme oynanır; P62 açık; epilog “hazırlıksız” kareler |
| **T8** | **Rehine üç yol** | D10: ortak / oyala / red | Her yol P42–P44 sonrası tutarlı; hiçbiri ana yolu kilitlemez |
| **T9** | **Metin sığma** | 140/90 karakter sınırında satırlar; “Muhafız-başı Karakaş Doğan” gibi uzun adlar; İ/ı, ğ, ş, ç | Kutu taşmaz; küçük ekran (≈ 360×640) ve %200 yazı boyutu |
| **T10** | **Erişilebilirlik** | Yazı boyutu, renk körlüğü simülasyonu, ekran okuyucu | Ak/kızıl damga renk dışında da ayırt edilir; “Şimdiye dek” atlanabilir |
| **T11** | **Han Köşesi** | HK1–HK6 | Yalnız ilgili Perde *tamam* iken ve **bir kez**; gösterilmese de ipucu yolu açık |
| **T12** | **Presence** | Han kartında hikâye işareti (N-1); Perde etkinken NPC düğümü | `npc_mehmet`/`npc_eleni` doğru bölgede; sarı işaret görünür |

**Bitti tanımı (dilim başına).** (1) Kitap doğrulayıcıları yeşil; (2) LT lint’leri yeşil; (3) o dilimin T testleri geçti; (4) hiçbir `story.*` anahtarı ekranda ham görünmüyor; (5) *sıfırdan bitir* (T1) o dilimin sonuna dek tamam.

---

### 14.10 İş paketleri ve ilk hafta

> **Tahmin uyarısı [Ö].** Aşağıdaki süreler **ölçüm değil varsayımdır**: tek, Flutter/Dart’a hâkim geliştirici; kod tabanına aşina; testler dahil; **±%50 belirsizlik**. Sizin dalınızda kod farklıysa değişir. Sürelerin amacı sıra ve oransal büyüklüğü göstermektir.

| WP | İş | Girdi (bu paket) | Kabul ölçütü | Bağımlı | Süre [Ö] |
|---|---|---|---|---|---|
| **WP-1** | **İçerik yamaları (K0):** 13 eşya + 4 tarif + 15 NPC birleştir; **E-01**; kimlik uyumu (N-1); `pubspec` klasörü; 13 simge + 15 portre (yer tutucu) | `eklenen_*.json`, `npcs_additions.json` | 16 kanon adım **baştan sona** tamamlanır; V35; yükleyici çökmez | — | 2–3 gün |
| **WP-2** | **Hikâye çalışma zamanı:** M-01, M-02, M-03, M-11; `perde_catalog.json` yükleyici; durum makinesi; **göç (§14.8)** | `perde_catalog.json`, `migration_*.json`, `canon_secenekler.json` | T4, T5 geçer; çifte ödül yok | WP-1 | 6–9 gün |
| **WP-3** | **Presence override** (M-04) | §14.2.3, §6.5 | T12 | WP-2 | 2–3 gün |
| **WP-4** | **Diyalog çalışma zamanı + kipler** (M-05, M-06): `nodes`, `route`, koşul/efekt sözlüğü, ≤ 3 portre | `dialogues_vs*.json`, `dialogues_ana*.json`, `tr_dialogue_*.json` | D01–D13 (dilim) ve ana denetimler yeşil; dilimin {{VAL:dlg_nodes}} düğümü oynanır; T9 | WP-1 | 8–12 gün |
| **WP-5** | **Görev motoru** (VERI-SEMALARI §7 aşamalı model — **kodda yok**, §14.2.4) + dört ek, yan görev ağı (42), `flag_gonul_*` (M-10), `wisdom` (M-12) | `yan_gorevler.json`, `quests_vs.json` | T6, T8; LT13 | WP-2 | 11–18 gün |
| **WP-6** | **Defter/Seyahatname** (M-08), damlalar + `reactiveGreetings` + Han Köşesi (M-09) | `tr_story`, §14.7.5, §14.6 | T10, T11 | WP-2, WP-4 | 6–9 gün |
| **WP-7** | **Yerelleştirme birleştirme + lint** | `tr_story.json`, `lint_loc.py` | LT-loc yeşil; ekranda ham anahtar yok | WP-1 | 2–3 gün |
| **WP-8** | **Yazım hattı ve araç:** Ink/Yarn → `dialogues.json` dönüştürücü (isteğe bağlı), CI zinciri (§14.9.2), LT14–LT17 | §17.10, `build_*.py` | Yeni bir Perde diyaloğu yazılınca CI otomatik denetler | WP-4 | 4–6 gün |

**Toplam motor işi ≈ 41–63 kişi-günü [Ö]** (bunun 6–10 günü aşamalı görev motorunun *kendisidir*; kodda yalnız “getir” modeli olduğu için eklenmiştir). Bunun *dışında* kalan en büyük iş **içerik yazımıdır**: P4–P63 diyalogları **taslak olarak yazıldı** ama insan okuması ve elden geçirilmesi gerekir (≈ {{VAL:words_main}} sözcük hedefine karşı ≈ {{VAL:ana_words}} sözcük taslak); kalan yan görev diyalogları, 60 ipucu satırı, mektuplar, damlalar, reaktif selamlamalar yazılmamıştır. Yazım hızı **kişiye ve kaliteye bağlıdır**; bu pakette *ölçülmüş* bir sözcük/gün verisi yoktur — bir iki Perde’yi yazıp ölçmek, takvimi tahmin etmenin tek dürüst yoludur.

#### 14.10.1 İlk hafta (S01 §1.6 ile aynı sıra)

| Gün | İş | Çıktı |
|---|---|---|
| 1 | WP-1: E-01 + N-1 + 28 yeni kayıt birleştirme | 16 kanon adım baştan sona; V35 |
| 2–3 | WP-2: `perde_catalog.json` yükleyici + durum makinesi | Perde kartı yüklenir, kapı hesaplanır |
| 4 | WP-2: göç + T4 (indeks 0, 5, 15, 16) | Eski kayıt yeni motorda açılır |
| 5 | WP-4 (asgari) + WP-7: **P1–P3 dikey dilim** (§15) | İlk ≈ 12 dakika oynanır |

#### 14.10.2 Bilinen pürüzler — bu pakette çözülmemiş şeyler

1. `rec_kapi_kilimi` bir *Büyük Heybe* tüketir; kanonda tiftik/yün hammaddesi yoktur (§12.6).
2. 13 yeni **simge** ve 15 yeni **portre** çizilmedi; `spriteId`/`portraitId` değerleri yer tutucu *adlardır*.
3. 60 ipucu satırı, 11 mektubun JSON metni, damlalar ve reaktif selamlamalar **yazılmadı** (§14.7.1); {{VAL:side_unwritten}} yan görevin diyaloğu yazılmadı.
4. 189 sahne satırı **künye**dir, sahne metni değil; P04–P63 diyalogları **taslaktır** — hiçbir insan okumadı, hiçbiri oynanmadı.
5. LT09 için **otomatik Dart çıkarıcı yoktur**; kanon anlık görüntüsü statik okumayla elle çıkarıldı.
6. **Ekonomi benzetimi yapılmadı** (LT-ekonomi); akçe/saat eğrisi bir tasarım hedefidir.
7. `reactiveGreetings` ve diyalog **kipleri** kodda yoktur (yalnız veri/şema önerisi) — LT14–LT17 bu yüzden şartnamedir.
8. **Hiçbir şey derlenmedi ve oynanmadı.** Motor cümleleri statik okuma/öneridir; sizin dalınızda yeniden doğrulayın.
