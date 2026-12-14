<a id="s17"></a>
## 17. Yazım sistemi — senaryo, hikâye ve diyalog nasıl yazılır?

> **Bu bölüm kime?** Hikâyeyi *yazacak* kişiye: sana, arkadaşına ya da tuttuğun bir metin yazarına. §5–§11 *ne anlatılacağını*, §6.7–§6.18 *kimin konuşacağını*, §14 *verinin nasıl kurulacağını* söyler; bu bölüm **nasıl yazılacağını** söyler: ses, seçenek, Perde ve sahne, zaman atlama, satır bölme, motif, damla, alt metin, yerelleştirme, atölye süreci, kontrol listesi. Her kural kısa yazıldı ve yanında **hangi betiğin yakaladığı** (ya da *yalnız okuma testiyle* ölçülebildiği) belirtildi.

**Nasıl okunur?** Kuralların çoğu **[Ö]**dür (kitabın önerisi). Kökü bir çerçeveye dayananlar §4.7’deki **[W]** bağlantılarıyla ilişkilidir; veri sınırları **[P]**dir (ör. “≤ 140 karakter”: `build_dialogue.py` D04, `lint_loc.py` LOC05). *Hiçbir kural “iyi hikâyenin garantisi” değildir* (§4.8 sınırı): yalnız yaygın hataları erken ve ucuz yakalar; tonun iyi olduğunu, mizahın tuttuğunu, seslerin doğal geldiğini ancak **okuma ve oyun testi** gösterir (§19).

### 17.0 On iki hile — bir bakışta

| # | Hile | Tek cümle | Ayrıntı | Denetim |
|---|---|---|---|---|
| 1 | **İsimle somutlaştır** | Yan görevin öznesi “bir hasta” değil “Selma’nın babası”dır | §17.1 | C17 + okuma |
| 2 | **Etiketi sil** | Konuşanın adını sil; satırın kime ait olduğu sezilmeli | §17.1 | C14 (kısmi) + okuma |
| 3 | **Dört ton, dört ses** | Seçenek etiketi ton verir; her ton kendi söz biçimiyle yazılır | §17.2 | D09, V30 |
| 4 | **Kapı ekler, kapatmaz** | Kapılı seçenek *ek* bir yol açar; ana yol hiçbir şeye kilitlenmez | §17.2 | V24–V26 |
| 5 | **Bilgi + duygu + seçenek** | Hiçbir Perde yalnız bilgi vermez | §17.3 | V18 + okuma |
| 6 | **Sezileni onayla** | İfşa yeni bilgi vermez; sezileni onaylar, yeni bir soru açar | §17.3 | V09–V12 |
| 7 | **Zaman atlama cümlesi** | Süre + değişen bir şey + değişmeyen bir şey | §17.4 | okuma |
| 8 | **Bir satır = bir nefes** | ≤ 140 karakter, tek düşünce, tek konuşan | §17.5 | D04, LOC05 |
| 9 | **Bedeli göster** | Ak damga: bedeli göster; bedeli gizleyen seçim hikâyede cezalanır | §17.6 | okuma, T10 |
| 10 | **Çok yaz, az bırak** | Damla: tek fikir, bir tekrar kuralı, ses imzası | §17.7 | şartname (§14.6) |
| 11 | **Konu ≠ amaç** | Konuşulan konu, sahnenin amacı değildir (alt metin) | §17.8 | C10, C11 + okuma |
| 12 | **Değişkensiz satır** | Her satır kendi başına okunur ve çevrilir | §17.9 | LOC04, LOC06 |

### 17.1 Ses kuralları — kim, nasıl konuşur, kimin adı yazılır

#### 17.1.1 Anlatıcı: “sen”, şimdiki zaman, ad-bağımsız

Oyuncunun adı, cinsiyeti ve göz rengi oyuncuya aittir (§6.1); Türkçede dilbilgisel cinsiyet de yoktur. Bu yüzden **anlatıcı sesi ikinci tekil kişi ve şimdiki zamandır** (“Demir sandıktan çıkardığın taşı alırsın”), hiçbir kipte oyuncunun adı ya da cinsiyeti geçmez (§6.14 kural 4; damla kuralı §14.6.2). Anlatıcı için beş kural:

1. **Duyu önce, açıklama sonra.** Her Perde’nin ilk iki düğümünde en az bir duyu (koku, ses, sıcaklık, ışık) bulunur; kitabın motifleri bu iş içindir: *kekik* (mürekkep ve şifa kokusu), *ocak ve çorba*, *avuç ve ak damga*, *kırmızı balmumu*, *pirinç kapak*, *çay ve sofra* (§5.3) **[Ö]**.
2. **Büyü az, yük çok.** Kural *öğretilmez*, *görülür*: P07’de oyuncu Hagop’un üçlü kefalet sözünde (rıza, bedelin görünürlüğü, kefilin üstlenmesi) Mühür Kanunları’nı bir ocak gecesinde *yaşayarak* anlar (§16.1; Sanderson’un 1. yasası **[W]**: [SSS](https://faq.brandonsanderson.com/knowledge-base/what-are-sandersons-laws-of-magic/)).
3. **Oyuncuya duygusunu dikte etme.** “Üzülürsün” değil, *bedenin yaptığı şey*: “avucundaki iz bir an daha belirgin” (§16.9, damla 8). Duygu nesneden ve eylemden okunur **[Ö]**.
4. **Geleceği duyurma.** “O gece her şey değişecekti” gibi yazar müdahalesi yok; kanca *soru ya da nesne* ile kurulur (§17.3).
5. **Dönem tadı, süs değil.** Dönem sözcükleri (ahi, ruhsat, akçe, han, kâtip, tufal…) bağlamdan anlaşılacak kadar ve sahne başına en çok birkaç tane kullanılır; açıklayıcı ek cümle yazılmaz; yazım bugünkü Türkçedir, arkaik yazım yoktur **[Ö]**.

#### 17.1.2 Konuşanlar: iş, borç, bakış

Kitabın ilkesi (§6, giriş): kimse **aksan** üzerinden değil, **iş, borç ve bakış** üzerinden karakterize edilir. Kartlarda (§6.16) her karakterin bir **ses imzası** (bir ya da iki ayırt edici sözcük/kalıp), bir **yasağı** ve örnek satırları vardır. Yazarken akılda tutulacak *tek refleks* şöyledir:

| Karakter | Tek refleks [P: §6.3, §6.16] | Yazarken hatırla |
|---|---|---|
| **Hagop** | Soruyu soruyla yanıtlar; bedeli açıkça söyler | Cevap vermeden önce bir soru ya da sayım (“Kâse on bir…”) |
| **Mahmut** | “Usulen” der | Her yasak, bir usul cümlesiyle gelir; kötü niyet *yazılmaz*, usul yazılır |
| **Zümrüt** | Çoğul konuşur (“biz”); ses yükseltmez | Bağırmak yasak; öfke ritimde (kısa cümle, bölünen sözcük) gösterilir |
| **Rüstem** | Her cümleye bir *fiyat* ekler | Tatlı dil + rakam |
| **Kerem** | Yalan söylerken ayrıntıyı çoğaltır | Oyuncunun adil ipucu: ayrıntı arttıkça şüphe artar (P41) |
| **Murad** | Yüz yüzeyken sözcük bulamaz; mektupta kıvraktır | Mektup = akıcı zanaat benzetmesi; sahne = yarım cümle |
| **Defne** | Yarım yanıt verir; kızınca sessizleşir | Soruya koku/bitki benzetmesiyle yön verir |
| **Matteo · Eleni · Kirkor** | Aksan değil işin sözcüğü: *kâğıt-defter* · *güverte-meltem* · *han-börek-sayım* | Klişe değil işlev: sözcük işini görmüyorsa çıkar |

**Dört yazım kuralı.**

1. **Her konuşana tek refleks** ver; refleks sahne amacıyla çatışırsa **sahne amacı kazanır** (ses, sahneye hizmet eder) **[Ö]**.
2. **Hitaplar sabit:** “evlat” — Hagop; “yolcu” — Mahmut; “usta” — Süleyman (§6.1). Hitap, oyuncu adının yerine geçtiği için metin *ad-bağımsız* kalır.
3. **Kör ses testi [Ö].** Konuşan etiketlerini sildirip satırların sahibini bir okuyucuya tahmin ettir. Öneri hedef: satırların büyük çoğunluğu doğru bilinsin (eşik keyfîdir; amaç sezgi). `C14` yalnız *imzanın başkasının örneğinde geçmediğini* sınar; sesin *doğal* olduğunu sınamaz.
4. **Yasak kalıplar.** Dilim denetimi D12 şu kalıpları reddeder: *seçilmiş kişi, kehanet, karanlık güçler, ezelî, ebedî düşman, kutsal görev, büyük kötülük* ve P24’ten önceki diyaloglarda *Konsey* (§5.7, V32). Hızır **konuşmaz** (§13.14).

#### 17.1.3 İsimli özne kuralı

Yan görevlerde ve kefalet dilemlerinde **etkilenen kişi daima adıyla anılır** (§9.5 kural 2). Soyut mağdur, Kanun 5’i (bedelin görünürlüğü) boşa çıkarır: bedel *bir insana* ait değilse görünmez olur.

| Soyut (yazma) | İsimli (yaz) | Nerede |
|---|---|---|
| “bir hasta” | **Selma’nın babası** (Ankara; “alt koğuş” riski) | P08–P13 yan yayı, P58, P60 |
| “bir çocuk” | **Cemil** (İsmail’in oğlu, fener) | P18, P58, P60 |
| “bir anne” | **Hatice** (Sedef’in annesi, kapıda bekler) | P06, P58, P60 |
| “bir kadın” | **Ayşe** ve kocası **Hasan** | P31, P32, P54 |
| “bir uyuyan” | **Zehra, Nare, Hümeyra, Kostas, Sedef, İsmail…** | §6.4 |

**Kimlik üçlüsü [Ö]:** isimli figürü *bir ad + bir nesne + tekrar eden bir eylem* ile kur: Hatice **şalını** her sabah biraz daha çeker; Cemil **feneri** yakmaya devam eder; Hagop **on bir kâseyi** sayar. Nesne ve eylem, adı hatırlatan *çapa*dır.

**İsim bütçesi.** İsim vermek serbest değildir: oyuncu bir Perde’de en çok **4**, bir Kısım’da en çok **6** *yeni* isim duyar (C17; §6.17); *ilk sahne görünüşü* sayılır, mektup/not/damla gibi **kanalda anılan** isimler sayılmaz. Çözüm: ismi önce bir kanalda (mektup, damla) anıp **sahneye sonra** çıkarmak; ya da adı sonra gelen biçim (Kerem P8’de adsız yol arkadaşı, adı P9’da; Hızır “yeşil hırkalı yolcu”).

### 17.2 Ton etiketli ve özellik kapılı seçenekler

Oyuncunun dört özelliği vardır: **Merhamet, Kurnazlık, Yiğitlik, Hikmet** (başlangıç 10). Seçenekler bu dört sesten gelir; seçenek *doğru/yanlış* değil, **kim olmak istediğini** ölçer (§8.1 kural 1: “Yanlış seçenek yok; bedeli farklı seçenek var”).

#### 17.2.1 Dört ton, dört söz biçimi

Seçenek metnine ton etiketi **yazılmaz**; etiket `tone` alanına yazılır ve arayüz rengi/ikonu belirler (§14.2.5). Okunabilir dökümde (§15.3) `▸ [Merhamet]` gösterimi yalnız okumak içindir. Dilimdeki gerçek seçeneklerden **[P]**:

| Ton | Oyuncu kim oluyor | Söz biçimi | Dilimden örnek (≤ 90 krk) | Kaçın |
|---|---|---|---|---|
| **Merhamet** | Yükü paylaşan | Karşıdakine dönük, kısa, sıcak | “Sen iyi misin, Hagop Usta?” · “Götürürüm.” | Acıma, üstten bakış |
| **Kurnazlık** | Pazarlık eden, ölçen | Dolaylı; soru ve fiyat | “Han dolu görünüyor. Bir köşe ile bir kâse kaç akçe?” · “Şerbetin bedeli?” | Açık alay, düpedüz yalan |
| **Hikmet** | Gözlemleyen, bağ kuran | Tespit ve “neden” sorusu | “Üç yıl neden bekledin?” · “Elin titriyor, Defne.” | Ders verme, açıklama |
| **Yiğitlik** | Doğrudan eyleme geçen | Kısa, net, eylem fiili | “Ruhsatınızı reddediyorum.” · “Sandığın yeri belli. Anahtarı nasıl dökerim?” | Kabalık, tehdit |

#### 17.2.2 Seçenek yazma kuralları

1. **Seçenek, oyuncunun söyleyeceği ya da yapacağı şeydir; sonucun açıklaması değil.** ✓ “Götürürüm.” ✗ “Götür ve ilişkiyi artır.” Sayısal bedel gerekiyorsa parantez içinde ve **rakamla**: “Harcı öderim. Makbuzunuzu alayım. (60 akçe)” — dilimde parantez *yalnız bedel notunda* kullanılır **[P]**.
2. **Seçenek sayısı 2–4** (teknik üst sınır 5, D09); karar sahnelerinde öneri **3 + gerekirse bir kapılı**.
3. **Uzunluk:** ≤ 90 karakter (D04). Dilimde {{VAL:dlg_choices}} seçeneğin ortalaması **{{VAL:choice_avg_chars}}** karakter, en uzunu **{{VAL:choice_max_chars}}** karakterdir **[P]**; hedef 15–60.
4. **Eşit cazibe [Ö].** Seçenekler benzer uzunlukta ve benzer özenle yazılır; “en uzun olan doğrusudur” izlenimi verilmez.
5. **Yankı.** Seçimin ilk yanıt satırı seçimi *yargılamaz*, karakterin tepkisini verir; yanıt dalları aynı düğümde birleşir (dilimde `n03 → n03a/b/c → n04`) **[P]**. Karar bayrağı **≥ 1 sonraki Perde’de okunur** (V06; §8.1 kural 4).
6. **Kapı ekler, kapatmaz.** Kapılı seçenek ana yolun *yanına* eklenir; hiçbir ana yol bir özelliğe, eşyaya ya da akçeye kilitlenmez (§8.1 kural 5; V24–V26; P62’de C seçeneği her zaman seçilebilir). Dilimdeki kapılar kaynak kapılarıdır: `minGold` (60 akçe), `hasItem` (dağ kekiği, şifa iksiri), `worldFlag`; **`minTrait` kapalı sözlükte vardır ama dilimde kullanılmamıştır** **[P; denenmedi]** — ilk `minTrait` seçeneği yazılırken D07 ile sınanır.
7. **Kilitli seçenek gerekçesiyle gösterilir ya da gizlenir.** Önerim **[Ö]:** derinlik kapılarında (isteğe bağlı sahne zenginliği) `lockedTextKey` ile gerekçe göster (dilimde “[60 akçe gerekir]”, “[2 şifa iksiri gerekir]”); ana hikâye kapılarında *gizle* ki oyuncu eksiklik hissetmesin.
8. **Bedeli gizleyen seçenek yazma.** Gizli bedel (ilişki, Konsey dikkati) *metinde ima edilir*, sayıyla gösterilmez; ertelenmiş bedel (Muhakeme’de karşı delil) önceden **ipucuyla** sezdirilir (§8.1 kural 2, §17.6).
9. **Ton dengesi.** Perde düzeyinde dört özelliğin her biri ≥ %30 Perde’de bulunur (V30). **Diyalog düzeyinde** `build_dialogue.py … ana` D19 ile dört tonun her birinin ton etiketli seçeneklerin %15–40’ı arasında kalmasını denetler; P04–P63 taslağında ölçülen dağılım Merhamet %{{VAL:ana_tone_merhamet}}, Hikmet %{{VAL:ana_tone_hikmet}}, Kurnazlık %{{VAL:ana_tone_kurnazlik}}, Yiğitlik %{{VAL:ana_tone_yigitlik}}’dir **[P]**. Dikey dilimde ton etiketli {{VAL:tone_total}} seçeneğin dağılımı (adet) Merhamet {{VAL:tone_merhamet}}, Kurnazlık {{VAL:tone_kurnazlik}}, Hikmet {{VAL:tone_hikmet}}, Yiğitlik {{VAL:tone_yigitlik}}’dir **[P]**; dilim sakin sahnelerden (han, mektup, şifa) oluştuğundan Yiğitlik az çıkar. *Kısım başına her tonun asgari sayısını uyaran yumuşak bir denetim önerilir* **[Ö; yazılmadı]** (§14.10.2, §19).

#### 17.2.3 Karar sahnesi formülü [Ö]

Kalıcı karar Perde’lerinde (D01–D15; §8.1) sahne şu altı adımla kurulur; dört tonlu *iç ses* **sequel**dir (Bickham/Swain **[W]**: eylemden sonra tepki → ikilem → karar; [Helping Writers Become Authors](https://www.helpingwritersbecomeauthors.com/scene-structure/)):

1. **Soru:** tek cümle (§8.2; seçenekleri açıklamaz, yalnız ikilemi kurar).
2. **Nefes:** `solo_ic`, ≤ 6 düğüm; dört ton dört iç sesle konuşur.
3. **Seçenek:** üç seçenek + (varsa) kapılı dördüncü; bedeller görünür kısmıyla yazılı.
4. **Tepki:** karakterin ilk satırı seçimi yargılamaz.
5. **Bedel:** görünür kısım (akçe, eşya, ak damga) anlatıcı satırında *somutlaşır*.
6. **Kanca:** karar bir sonraki Perde’ye taşınan bir nesne ya da soru bırakır.

### 17.3 Türkçe senaryo biçimi ve Perde yazımı: “bilgi + duygu + seçenek”

#### 17.3.1 Biçim üçlüsü

Türkçe senaryo yazımında sahne başlığı, aksiyon satırı ve diyalog ayrı biçimlenir; diyalog kısa ve işlevli tutulur **[W]**: [Ankara Üniv. açık ders](https://acikders.ankara.edu.tr/pluginfile.php/91183/mod_resource/content/1/Senaryo%20Yazim%20Bicimi.docx) · [iienstitu: diyalog](https://www.iienstitu.com/blog/diyalog-ve-senaryoda-diyalog-yazimi) *(ders notu/blog düzeyi)*. Kitapta bu üçlünün karşılığı:

| Senaryo öğesi | Kitapta | Veri alanı | Yazım kuralı |
|---|---|---|---|
| Sahne başlığı | Perde kartının *sahne satırı* | `story.<perde>.scene1…3` | Tek cümle; **amaç** yazılır, metin yazılmaz |
| Aksiyon | Anlatıcı düğümü | `speaker: "narrator"` | İkinci tekil, şimdiki zaman; ≤ 2 cümle |
| Diyalog | Konuşan düğümü | `speaker: "npc_…"` | Tek konuşan, tek fikir; ≤ 140 krk |
| Oyunculuk notu `(usulca)` | — | — | JSON’a girmez; tonu **söz dizimi**, yönü **anlatıcı satırı** taşır (“Sesini alçaltır.”) |
| Sahne sonu | Kanca | `story.<perde>.hook` | ≤ 140 krk; *soru ya da nesne* |

#### 17.3.2 Hiçbir Perde yalnız bilgi vermez

Her Perde kartı üç şeyi taşır (§7.0): **bilgi** (*Oyuncu öğrenir*, ≤ 140 krk), **duygu** (kartın ayrı bir alanı değildir; sahne kartında `shift` — ör. “öfke → yarım itiraf” — ve §16’daki ton satırıyla yazılır), **seçenek ya da kanca** (karar, ton seçeneği ya da sonraki Perde’ye bağlayan çengel). Bilgi duygusuz verilirse *açıklama paragrafına*, duygu bilgisiz verilirse *süse* dönüşür. Örnek (P07 “Han Gecesi: İlk Söz”, §16.1 **[P]**):

| Bilgi | Duygu | Seçenek / kanca |
|---|---|---|
| Kefalet üç şeyle yapılır: rıza, bedelin bilinmesi, bedelin kefile ait olması | Sıcak, loş; ilk “büyülü” an | Ahdin sözünü *nasıl* söyleyeceğini seç (üç ton, aynı bayrak) |

**Üç sahne şablonu [Ö]** (V18: her Perde’de 3 sahne): **1. sahne** önceki Perde’nin kancasını *somut bir nesneyle* karşılar (saatlerce uzak kalmış oyuncuya yön verir, ama özet vermez); **2. sahne** oyun eylemine temas eden *iş/çatışma*dır (zanaat, yolculuk, görev); **3. sahne** *sonuç + kanca*dır. Her sahne bir *amaç → engel → sonuç* zinciri taşır (K3; sahne kartındaki `shift` alanı duygusal değişimi yazar, ör. “öfke → yarım itiraf”).

#### 17.3.3 İfşa sahnesi: sezileni onaylar, yeni soru açar

Kitabın on iki ifşası (R1–R12) **hiçbir zaman ilk kez bilgi vermez**: oyuncu üç ipucuyla, en az iki farklı kipte (nesne, belge, diyalog…) sonuca *kendisi yaklaşmış* olur (Üç İpucu Kuralı, §8.3; V09). İfşa sahnesi bu sezgiyi **onaylar** ve *yeni bir soru açar* — “kendini haklı çıkaran okur” hissi buradan gelir. Beş vuruşluk şablon **[Ö]**:

1. **Sakin giriş** — sahne rutin görünür.
2. **Söyleten** — sezgiyi oyuncu *değil, bir başkası* dile getirir (Rüstem adı söyler).
3. **Kanıt nesnesi** — daha önce ekilmiş nesne/belge sahnede yeniden görünür.
4. **Bedel** — duygu: bilmenin bedeli (öfke, utanç, rahatlama).
5. **Yeni soru** — sahnenin son satırı, bir sonraki Kısım’ın sorusunu bağlar (§7.1.1).

Örnek R4 (P24 “Kızıl Mühür Konseyi”): ipuçları P2 (nesne), P10 (belge), P18 ve P23 (diyalog) → P24’te Rüstem adı söyler (onay) → yeni soru: *kefalet neyle ödeniyor?* — K4’ün Kısım sonunda devrettiği soruya (“Uyku hastalığı nedir?”) giden yol.

**İlke: önce gerilim, sonra sürpriz (K6).** Hitchcock’un ayrımı **[W]** ([No Film School](https://nofilmschool.com/alfred-hitchcock-and-francois-truffaut-explain-surprise-vs-suspense)): bilgiyi seyirciye *önce* vermek gerilim, *sonra* vermek sürpriz üretir. Sahte mektup (F1, F2) gerilimdir (oyuncu sahte olduğunu ipucundan *görür*, karakter görmez); R-ifşaları sürprizdir (§8.3, §13.10).

#### 17.3.4 Sahne ve sequel dönüşümlü

Aksiyon sahnelerinin ardına kısa bir *nefes* (sequel) koy: kararlar öncesinde `solo_ic`, yük bırakılan anlarda iç ses ya da belge. Kitabın her Kısım’ında en az bir solo, tanık, topluluk ve ikili sahne kartı vardır (C13); dilimde ilk üç Perde bu dönüşümü örnekler (§15). Sahne uzunluğu **[Ö]:** telefonda ≈ 20–30 sn, **≤ 6 satır**; Perde ≈ {{VAL:read_avg}} dk (en uzunu {{VAL:read_max}} dk, V21).

### 17.4 Zaman atlama cümlesi — “aylar geçti” nasıl yazılır?

#### 17.4.1 Dört saat

§3.2’deki üç saate (duvar, etkin, simüle) yazarın bir dördüncüsü eklenir: **anlatı zamanı**. Ana hikâye ≈ {{VAL:sim_hours}} simüle saat ≈ {{VAL:sim_days}} *oyun günü* sürer, ama dokuz Kısım’ın mevsimleri Kış → Bahar → Yaz → Güz → Kış → Bahar → Yaz → Güz → Kış biçiminde ilerler (§7.1); okur için hikâye **yaklaşık iki yıldır** **[Ö; Kısım etiketlerinden okunur]**. Çelişki, *oyun takviminin* ve *anlatı takviminin* ayrı tutulmasıyla çözülür (§3.4, §13.17): Defter’e düşen **hikâye tarihi** (“Zemheri · üçüncü gece”) anlatı takvimine aittir; fiyat ve mahsul oyun takvimine.

#### 17.4.2 Formül

**[süre] + [değişen bir şey] + [değişmeyen bir şey]** — okur zamanın geçtiğini *değişimden*, sürekliliği *değişmeyenden* hisseder. Anlatıcı şimdiki zamanda olduğundan fiil **geniş zaman**dır (“geçer”, “kalınlaşır”). **[Ö]** Örnekler (veri dışı, biçim gösterimi):

| Atlama | Örnek cümle | Uzunluk |
|---|---|---|
| Kısım içi (hafta) | “Aradan üç hafta geçer. Hagop’un defteri iki sayfa kalınlaşır; ocak aynı yerde, kâseler hâlâ on bir.” | 99 krk |
| Kış → bahar | “Bir mevsim geçer. Sivas’ın karı çamura döner; Murad’ın mektuplarının mürekkebi hâlâ kekik kokar.” | 96 krk |
| Bahar → yaz | “Haftalar yolda erir. Bozkırın otu sararır, yollar uzar; pusulanın iğnesi hâlâ aynı yere bakar.” | 94 krk |
| Güz → kış | “Bağlar bozulur, yapraklar yola düşer. Her han bir ocak daha yakmış; senin avucunda aynı soluk iz.” | 97 krk |

#### 17.4.3 Kurallar

1. **Bir cümle, bir nefes** (≤ 140 krk; en çok iki kısa cümle).
2. **Rakam verme.** “Tam 47 gün sonra…” yazılmaz: oyun takvimi ≈ {{VAL:sim_days}} gün ilerlerken metin “üç ay” diyebilir; sayı, Defter’deki oyun günüyle çelişir. Birim *belirsiz* (haftalar, bir mevsim, aylar) kalır **[Ö]**.
3. **Mevsim kaplamasıyla uyum.** Perde sahnesi kendi mevsim kaplamasıyla çizilir (§14.2); Kısım mevsimi Bahar iken metin kar anmaz. *Bu uyumu ölçen betik yoktur* (okuma testi).
4. **Zorunlu yerler:** dokuz Kısım’ın sekiz geçişi (K1→K2 … K8→K9); Kısım içinde en çok bir.
5. **Atlamadan sonraki ilk sahne**, atlanan sürede **değişeni** kullanır (defter kalınlaştı; Defne’nin ellerinde yeni bir bitki var).
6. **Bekleme satırı aynı sestedir.** Perde kapısı beklerken Defter’de “Hagop seni bekliyor (≈ 2 sa sonra)” gibi sıcak bir ipucu görünür (§3.4); *bekleme = hikâye içi mantık* (yolculuk, hazırlık, haber).

#### 17.4.4 “Şimdiye dek” kartı

Oyuncu **7+ gün** dönmezse Defter’de “Şimdiye dek” kartı çıkar (§3.4 kural 6; Xbox erişilebilirlik rehberi 109 ve Guild Wars 2 *Story Journal* **[W]**: [Xbox](https://devdocs.xbox.com/gaming/accessibility/xbox-accessibility-guidelines/109) · [GW2](https://wiki.guildwars2.com/wiki/Story_Journal)). Kart **≤ 3 madde**, her madde tek cümle, **ad + nesne** içerir, *spoiler vermez* **[Ö]**. P03 öncesi örnek:

- “Pusulan üç yıl sonra ilk kez kıpırdadı.”
- “Hagop’un mühürlü zarfı geldi: Murad ‘ana yola henüz çıkma’ diyor.”
- “Sıradaki iş: Gökçepınar’da Defne.”

### 17.5 Satır bölme kuralları — metinden JSON düğümlerine

§16’daki örnek metinler *okunacak düzyazıdır*; oyuna girerken **≤ 140 karakterlik düğümlere** bölünür. Dilimde {{VAL:dlg_nodes}} düğümün ortalaması **{{VAL:node_avg_chars}}** karakter / **{{VAL:node_avg_words}}** sözcük, en uzunu **{{VAL:node_max_chars}}** karakterdir **[P]**; telefon ekranında bir kutu bu uzunlukta okunur.

#### 17.5.1 Sınırlar

| Alan | Sınır | Denetim |
|---|---|---|
| Diyalog düğümü | ≤ 140 karakter | D04, LOC05 |
| Seçenek | ≤ 90 karakter | D04, LOC05 |
| Perde başlığı | ≤ 40 karakter | V18, LOC05 |
| Bilgi / kanca | ≤ 140 karakter | V18, LOC05 |
| Perde özeti | ≤ 62 sözcük | V18, LOC05 |
| Belge (mektup, ilan) | ≤ 120 sözcük **[Ö; §6.14]** | okuma |
| Monolog | ≤ 150 sözcük + ortasında bir anlatıcı satırı **[Ö; §6.14]** | okuma |

#### 17.5.2 Kurallar

1. **Cümle sınırında böl.** Cümle 140’ı aşarsa **noktalı virgülde** böl; yeni satırı bağlaç (*ama, çünkü, ki*) **başlatır**, eski satırı bağlaç **bitirmez** (satır sonu “çünkü” bir okuma hatasıdır).
2. **Bir düğüm = bir konuşan.** Konuşan değişince düğüm değişir.
3. **Bir düğüm = bir nefes:** anlatıcıda ≤ 2 cümle, diyalogda ≤ 3 kısa cümle **[Ö]**.
4. **Ritim:** art arda en çok **üç** anlatıcı düğümünden sonra bir konuşan ya da seçenek gelir **[Ö]**.
5. **Seçenek, düğümün sonundadır.** “Devam” (`common.continue`) yalnız seçenek yokken kullanılır **[P]**.
6. **Varyant için tam düğümü kopyalama.** Köken/koşul farkı varsa farklı satırı `route` ile ayır, sonraki düğümde **birleştir** (dilimde `n01 → n01a/b/c → n02`; `route` koşulsuz varsayılanla biter, D08) **[P]**.
7. **Biçim işareti yok.** JSON metninde `*`, `**`, satır sonu (`\n`) yoktur; vurgu cümle kuruluşuyla yapılır (dilim verisinde sıfır örnek) **[P]**.
8. **Tırnak ve noktalama:** “ ” ve ’; iç alıntı ‘ ’; üç nokta tek karakter (…); diyalog satırında dış tırnak yok (konuşan alanı var); parantez yalnız bedel notunda (LOC06; §17.9).
9. **Sayı yazımı:** konuşma/anlatıda yazıyla (“On bir yüz aynı anda yere bakar.”, “Altmış akçe…”), seçenek bedel notunda rakamla “(60 akçe)” **[P: dilim kalıbı]**.

#### 17.5.3 Çalışılmış iki örnek

*Sol sütun §16.1’in düzyazısıdır; sağdakiler ona karşılık gelen düğümlerdir.*

**(a) Konuşma — Hagop’un kefalet sözü (252 krk → 3 düğüm).** Tek nefeste okunan üçlü söz, her biri 140’ın altında üç düğüme bölünür; “Bir… İki… Üç…” ritmi korunur:

| Düğüm | Konuşan | Metin | Krk |
|---|---|---|---|
| `n_a` | Hagop | Üç şey söyleyeceğim, hepsini aynı sırayla; aynı sırayla söylenen sözü kimse unutmaz. | 84 |
| `n_b` | Hagop | Bir: rızam var, kimse zorlamadı. İki: bedelini biliyorum, kimse saklamadı. | 74 |
| `n_c` | Hagop | Üç: pişman olursam bunu söylemek hakkımdır; ama ahit bozulursa bedeli ben öderim, sen değil. | 92 |

**(b) Anlatıcı — ocak gecesi (278 krk → 3 düğüm).** Düzyazı iki cümleydi. Bölme *kısaltma* da gerektirdi: “sırtı dönükken” ayrıntısı atıldı; *çünkü* bağlacı kaldırılıp gerekçe **ayrı bir düğüme** alındı (anlam kaybı yazar kararıdır):

| Düğüm | Metin | Krk |
|---|---|---|
| `n_a` | Han doludur: kemençeci, iki çoban kardeş, Sivas’tan inen bir kilimci ve Hagop’un sayıp durduğu on bir kâse. | 107 |
| `n_b` | Kapı kapalı. Mahmut’un adamları bu gece mahzene inmeyi göze alamıyor. | 69 |
| `n_c` | Han geleneği der ki: ocak gecesinde ocağa dokunan, hanın hepsine dokunmuş sayılır. | 82 |

**Yanlış bölme:** aynı paragrafı 140’ta *mekanik* kesmek (“…göze alamıyor, çünkü” / “han geleneği der ki…”) satır sonuna bağlaç düşürür ve ilk düğümü 196 karakterde bırakır — hem D04’ü aşar hem okunmaz.

**JSON biçimi (örnek; paket verisi değildir — P07’nin gerçek diyaloğu `dlg_sp07_ilk_soz` olarak `dialogues_ana.json`’dadır ve düğüm yapısı bu örnekten farklıdır; örnek metin §16.1’dedir):**

```json
{
  "nodes": {
    "n09": { "speaker": "npc_hanci_hagop", "textKey": "dlg.sp07.n09", "choices": [ { "textKey": "common.continue", "next": "n10" } ] },
    "n10": { "speaker": "npc_hanci_hagop", "textKey": "dlg.sp07.n10", "choices": [ { "textKey": "common.continue", "next": "n11" } ] },
    "n11": { "speaker": "npc_hanci_hagop", "textKey": "dlg.sp07.n11", "choices": [
              { "textKey": "dlg.sp07.n11.c1", "next": "n12a", "tone": "merhamet" },
              { "textKey": "dlg.sp07.n11.c2", "next": "n12b", "tone": "hikmet" } ] }
  }
}
```

*(Yalnız `nodes` haritasının üç düğümü gösterilmiştir; gerçek kayıtta `id`, `npcId`, `perdeId`, `nodeId`, `startNode` alanları da bulunur — bkz. `dialogues_vs.json`.)*

### 17.6 Ak damga / kızıl damga — görsel motif ve “bedeli göstererek seç” dili

**Büyü kuralı = arayüz dili (§1, §5.3).** Kanun 5’in iki yüzü vardır:

| | **Ak damga** | **Kızıl damga** |
|---|---|---|
| Ne? | Kefilin avucunda soluk, süt rengi iz; uyuyanlarda parlar | Kırmızı balmumu mührü: ruhsat, garanti (§5.3’te “kırmızı damga” olarak geçer) |
| Kimin? | Bedelini *bilerek* üstlenenin | Konsey’in, ak damganın **taklidi** olarak |
| Dili | Ad ve sayı: “Selma’nın babası”, “60 akçe” | Örtmece: “uyuyanlar huzurda”, “sigorta riski yayar” (§5.8) |
| Arayüz **[Ö]** | Halka (içi boş avuç izi), açık renk | Dolu damga (içi dolu mühür kare), kırmızı |

**Yazım kuralları [Ö].**

1. **Ak damga dili = somut.** Bedel *ilk cümlede*, **ad ve sayıyla** söylenir; seçenek düğmesinde bedel notu görünür (“(60 akçe)”); bedel yoksa “—” (§8.1).
2. **Kızıl damga dili = örtmece.** Konsey ve kurumlar (Mahmut, Rıfat, Rüstem) bedeli *örten* resmî bir dille konuşur: aynı olgu iki dilde yazılır — *ak:* “Selma’nın babası alt koğuşa alınacak.” *kızıl:* “Hastamız daha uygun bir bakım ortamına nakledilecektir.” (Örnek yazılmış gösterimdir; veride yoktur.) **Okur bu farkı sezer; metin *yargılamaz*.**
3. **Gizleyen cezalanır.** Bedeli gizleyen seçim hikâyede *sonradan görünür olur* (ertelenmiş bedel; Muhakeme’de karşı delil, §11.3); bedeli gösteren seçim bedelini baştan öder. *Hiçbir seçim bedelsiz değildir; yalnız bedelin ne zaman ve kime görüneceği değişir.*
4. **Üç tür bedel, üç yazım.** *Görünür* (akçe, eşya, ak damga) — sayıyla; *gizli* (ilişki, Konsey dikkati) — ima ile; *ertelenmiş* (Muhakeme) — ipucuyla önceden **sezdirme** (§8.1 kural 2).
5. **Renk tek ayrım değildir.** Ak/kızıl damga **renk dışında da** (şekil, ikon) ayırt edilmelidir; bu T10 erişilebilirlik testinin bir maddesidir (§14.9.3).

### 17.7 Bark / damla yöntemi — çok yaz, az bırak

**Damla** (drip, bark’ın kitaptaki adı): oyuncu başka bir şey yaparken (toplama, üretim, yolculuk, han) araya giren, **seçenek istemeyen 1–3 satırlık** anlatımdır (§14.6.2, §16.9). Bark ve ortam diyaloğu literatürü **[W]**: bark = kısa, tek fikirli satır; *çok yaz, en iyi 5–10’u bırak*; ortam sesi dünyayı canlı kılar ([Game Developer: dialogue barks](https://gamedeveloper.com/design/adding-life-to-worlds-with-dialogue-barks) · [How To Write Video Game Barks](https://howtowriteagame.substack.com/p/how-to-write-video-game-barks) · [8 temel ilke](https://www.gamedeveloper.com/game-platforms/8-key-principles-of-writing-effective-game-dialogue)). Hedef: `damlalar.json` ≈ 150–250 kayıt **[Ö]**; bu pakette **12 örnek** (§16.9) ve Han Köşesi vuruşları (HK1–HK6) vardır; dosyanın kendisi üretilmemiştir.

**Kurallar.**

1. **Önce koşul, sonra metin.** “Bu damla *ne zaman* çıkar?” (`when`: düğüm, evre, mevsim, Perde, etkinlik sayısı, `hasMark`…) yazılmadan damla yazılmaz; damla anın tepkisidir.
2. **Tek fikir, 1–3 satır;** her satır ≤ 140 karakter. §16.9’daki 12 damla **77–131** karakterdir, ortalama ≈ **108** **[P: ölçüldü]**; “tek kutu ≈ 80–130 krk, 1–2 cümle” kuralı (K7) yaklaşıktır.
3. **Her damlanın tekrar kuralı vardır:** `once: true` ya da `cooldownGameDays ≥ 1` (aksi hâlde oyuncu aynı cümleyi yüz kez okur). Her damla listesi **koşulsuz bir varsayılanla** biter (§14.6.1).
4. **Damla *öğretmez*, tat bırakır.** Yeni kural ya da bilgi açıklamaz; ipucu taşıyabilir ama taşımak zorunda değildir — taşıyorsa **Üç İpucu Kuralı’na** bağlıdır (§8.3).
5. **Ses imzasıyla yaz.** Damla, NPC’nin refleksini ve imzasını taşır (§17.1; `C14` damlaları sınamaz — okuma).
6. **Ad-bağımsız:** ikinci tekil, şimdiki zaman; oyuncunun adı/cinsiyeti geçmez.

**Beş damla türü [Ö].** (1) *Mekân/iş* — ne yapıyor? (damla 1: Hagop sayar) · (2) *Etkinlik tepkisi* — oyuncu ne yaptı? (damla 2: kekik toplama ≥ 20) · (3) *Haber/söylenti* — dünya tepki verir (damla 3: Kızıl Ölçü tebliği) · (4) *Hava/mevsim/duyu* (damla 4, 5, 7) · (5) *İz* — uyuyan, ak damga, mektup (damla 8, 10, 11).

**Beş soruluk şablon [Ö]:** Kim? · Nerede, ne zaman? · Ne yapıyor? · Oyuncu neyi fark ediyor? · Ne tadı kalıyor? → tek cümleye indir; ikinci cümle yalnız *tat* içindir.

**Han Köşesi (HK1–HK6).** Her Kısım sonunda (K2–K7) Hagop’un 3–5 satırlık *hub damlası* çıkar (§6.13, §14.2.6): (1) Kısım’daki kararlara tek cümleyle karşılık verir, (2) oyun içi özet (recap) işi görür, (3) adil ipucu taşıyabilir (HK3: han defterinde kuyruksuz ‘ğ’ → F2’nin sahteliği). Koşul: ilgili Perde tamam ve damla henüz gösterilmedi (`once`); **zorunlu değildir** (T11).

**Tepkisel selamlama.** Her A-çekirdek karakter için 6–8, A-kefil için 4–6, B için 2–3 `reactiveGreetings` yazılır; *ilk eşleşen kazanır*, sonuncusu koşulsuzdur (§14.6.3) **[P: planlı]**.

### 17.8 Alt metin ve sahne amacı

**Kural (K4).** *Konuşulan konu ≠ sahne amacı.* Karakter, amacına **doğrudan** gitmez; konuşanlar birbirinin *yanından geçer*; **açık söz yalnız duygusal zirvede** kabul edilir **[W]**: [Final Draft: alt metin](https://www.finaldraft.com/blog/how-to-write-subtext-in-dialogue) · [buzdağı](https://www.finaldraft.com/blog/what-is-the-iceberg-theory-and-how-can-it-help-your-writing) · [No Film School](https://nofilmschool.com/screenplay-subtext) · [AuthorLink](https://authorlink.com/writing-insights/on-the-nose-dialogue-vs-great-subtext/) · [MasterClass](https://www.masterclass.com/articles/how-to-write-subtext). Her konuşanın sahne içinde **özel bir amacı** vardır (K3; sahne kartında `obj`, duygusal değişim `shift`).

#### 17.8.1 Altı alt metin tekniği (kitabın kendi kartlarından [P])

| Teknik | Nasıl | Kitaptan örnek |
|---|---|---|
| **Yarım cümle + eylem** | Cümle biter gibi olup bırakılır; anlatıcı *eli* gösterir | Murad cümleyi bitiremeyince ellerine bakar (P44) |
| **Yarım yanıt** | Soru karşılanır gibi görünür, öz geçilir | Defne’nin yarım yanıtı; kızınca sessizleşir (P31) |
| **Ses yükselmez, ritim bozulur** | Öfke/acı volümde değil *kırılan ritimde* | Zümrüt, Nare’den söz ederken (P61) |
| **Nesne ikamesi** | Duygu bir nesneye taşınır | Zümrüt çayı içmez, bardağı ısınmak için tutar |
| **Soruyla yanıt** | Yanıt yerine soru ya da sayım | Hagop: “Kâse on bir…” |
| **Yasaklı sözcük** | Karakter *bir sözcüğü bilerek kullanmaz* | Murad, Zehra’dan ilk iki sahnede “karım” diye söz etmez |

#### 17.8.2 Alt metin kartı — kilit sahneleri yazmadan önce [Ö]

Kilit sahneler (kırılma ve karar Perde’leri) yazılmadan önce beş satırlık kart doldurulur; **kart oyuna girmez**, yazarın pusulasıdır:

```
KONU (yüzeyde konuşulan):   …
GİZLİ AMAÇ (ne istiyor):    …
ENGEL (neden istemiyor/söyleyemiyor): …
TAKTİK (nasıl dolanıyor):   …
AÇIK SÖZ YERİ (tek satır):  …
```

**Çalışılmış örnek — P44 “Murad” (anahtar sahne, `kayıp → yüzleşme`).** Kartlardan **[P: karakter kartı + sahne kartı]**; birleştirme **[Ö]**:

| Kart satırı | İçerik |
|---|---|
| **Konu** | Yeraltı odası, Zehra’nın yatağı, kekik kokusu; yüzeyde *yatak, koku, sessizlik* |
| **Gizli amaç** | Kartın **ihtiyacı** (hatayı kabul etmek, yükü paylaşmak) sahnenin gizli amacıdır; kartın **isteği** (mührü ve Zehra’yı korumak) buna engel olur — Murad bunu *söyleyemeden* yapmaya çalışır |
| **Engel** | Yüz yüzeyken sözcük bulamaz; “karım” diyemez (yasak) |
| **Taktik** | Yarım cümle, sonra susar; ellerine bakar; mektup kıvraklığı yerine zanaat benzetmesi |
| **Açık söz yeri** | **Tek satır:** “Seni çırak olarak değil, kefil olarak seçtim” (scene2’nin ikinci cümlesi) — ilk cümle **sessizliktir** |

**Açık söz bütçesi [Ö].** Perde başına en çok **bir** doğrudan duygu cümlesi; kırılma Perde’lerinde (P44, P61, P62) en çok iki. Geri kalan duygu *nesnede, eylemde, ritimde* yaşar.

### 17.9 Yerelleştirme dostu yazım (K11)

Oyun **yalnız Türkçedir**; asıl risk, ileride İngilizceye çevirmektir ve bugünkü yazım kararları o günün maliyetini belirler. Çeviri metni ≈ **%30** genişleyebilir; yer tutuculu cümleler yeniden kurulmalıdır **[W]**: [LocalizeDirect](https://www.localizedirect.com/posts/turkish-game-localization) · [Logrus](https://games.logrusit.com/en/news/localization-for-turkey/) · [Game Developer: yerelleştirmeye uygun yazım](https://www.gamedeveloper.com/production/developers-make-your-game-localization-friendly-a-few-tips-part-2-) · [Alconost](https://medium.com/@Alconost/how-to-prepare-game-for-localization-cda2aa3ea294). Türkçeye özgü bir ek neden de vardır: **ekler ünlü uyumuna girer**; ad bir yer tutucudan gelirse ek seçilemez.

| Yer tutucu yanlışı | Neden | Doğru |
|---|---|---|
| `{ad}’ın babası` | Ek, adın son ünlüsüne göre değişir: Selma’**nın**, Mahmut’**un**, Eleni’**nin**, Hagop’**un** | Cümleyi *tam yaz*, adı sabitle (“Selma’nın babası”) |
| “`{eşya}` aldın” | Eşya adı + belirtme eki: Kapak**ı** / Pusula**yı** | Her eşya için ayrı, tam cümle ya da bildirim şablonu |
| “Bunu ona ver.” | Bağlamsız; çevirmen ve QA satırı tek başına görür | “Hagop’a börek ver.” |

**Kurallar.**

1. **Yer tutucu yok:** `{…}`, `%s`, `%d` (LOC06 hatası; boş/placeholder ad LOC04). Oyuncunun adı/cinsiyeti zaten metne gömülmez (§6.1).
2. **Kendi kendine yeten satır:** her satır tek başına anlamlı; “o”, “bu” gibi bağlamsız göndermeler kısa tutulur **[Ö]**.
3. **Kısa satır:** ≤ 140 krk (D04, LOC05); arayüz kutuları ≈ %30 genişlemeyi taşıyacak payla çizilir (§4.7.4).
4. **Tipografi (LOC06):** “ ” ve ’ ; … tek karakter; düz `"` ve `'` yok; çift boşluk yok; satır sonu yok; `*` yok. Büyük/küçük harf eşleşmeleri (İ→i, I→ı) yalnız denetçilerde önem taşır (C14, §6.16).
5. **Atasözü, kelime oyunu, şaka:** metinde tek başına çalışmalı; çeviri *notu* gerekiyorsa bu bir şema eklentisidir ve henüz yoktur **[Ö; yazılmadı]**.
6. **Anahtar disiplini:** her metin bir anahtardır; kalıplar §14.7.1’dedir (LOC01–LOC03).

### 17.10 Atölye süreci — yazım hattı

#### 17.10.1 Hat

| Adım | Girdi | Çıktı | Kapı |
|---|---|---|---|
| **0 · Kilit** | Kimlik, bayrak, ipucu, tohum verisi | Değişmez omurga | `build_story.py` → V01–V{{VAL:checks_story}} yeşil |
| **1 · Perde kartı** | `perde_catalog.json` satırı | 3 sahne satırı, bilgi, kanca, bayraklar, ipuçları | V18 |
| **2 · Sahne kartı** | `karakter_kitabi.json` (kip, kadro, `shift`, `role`, `obj`) | Her sahne için amaç/engel/taktik | C01–C20 |
| **3 · Alt metin kartı** | Kilit sahne ise | Konu / gizli amaç / engel / taktik / açık söz | okuma |
| **4 · Taslak** | Kartlar | Düz metin, bir sahne ≈ bir sayfa, uzunluk serbest; tonlar işaretli | sesli okuma |
| **5 · Bölme** | Taslak | Düğümler, seçenekler, `route`, efektler (§17.5) | — |
| **6 · Veri** | Düğümler | `dialogues_*.json` + `tr_dialogue_*.json` | D01–D{{VAL:checks_dialogue}} + `lint_loc.py` (LOC01–LOC06) |
| **7 · Okuma testi** | Metin | Mantık, ses, ritim okuması | insan |
| **8 · Oyun içi test** | Çalışan oyun | T9 (telefon ekranı), T10 (erişilebilirlik) | insan |
| **9 · Kilitle** | Hepsi yeşil | Birleştirme; CI sırası §14.9.2 | betik |

**Üç okuma [Ö].** (1) *Mantık okuması:* bayrak/ipucu/tohum — bir ipucu erken mi, geç mi? (2) *Ses okuması:* etiketsiz, kör ses testi (§17.1.2). (3) *Ritim okuması:* sesli ve kronometreyle; bir Perde ≈ {{VAL:read_avg}} dk, takılan yerde böl (§17.5).

#### 17.10.2 Yazım sırası [Ö]

1. **Kilit sahneler önce** (§16: P07, P32, P41, P62 + mektuplar L1–L9): sesin ve tonun *haritası*; diğer her şey bunlara göre ayarlanır.
2. **Kısım Kısım**, ve her Kısım’da **önce Kısım finali**, sonra baştan sona: hedef (soru → cevap → devredilen soru, §7.1.1) bilinerek yazılır.
3. **Yan görev**, bağlandığı Perde yazıldıktan sonra ve *onun bayraklarına bakarak* yazılır (bağlılık düzeyleri §9.1).
4. **Damlalar en sona:** Perde metinleri oturduktan sonra, ses imzası netken (§17.7).
5. **Mektuplar** taşıyıcı Perde yazılmadan kilitlenmez (V33).

**Dürüst durum.** Pakette *yazılı* diyalog artık {{VAL:perde}} Perde’nin tamamını kapsar: dilimde {{VAL:dlg_words}} sözcük, P04–P63’te ≈ {{VAL:ana_words}} sözcük (tüm dallar dahil; P04–P63 bütçesi {{VAL:ana_budget}}, ana metin bütçesi {{VAL:words_main}} sözcük) ve §16 örnekleri. Ama P04–P63 **taslaktır**: betik denetimlerinden geçti, **hiçbir insan okumadı, hiçbiri oynanmadı**. Betikler sesin, ritmin ve inandırıcılığın iyi olup olmadığını ölçmez; bu yüzden bu bölümdeki *insan okuması* adımı (§17.10.1) yapılmadan hiçbir Perde ‘bitti’ sayılmamalıdır. Yan görev diyaloglarının büyük kısmı ve diğer metinler yazılmamıştır; **en büyük iş kalemi artık bu okuma ve elden geçirmedir** (§14.10.2, §19).

#### 17.10.3 Perde taslak şablonu

```
PERDE: P07 · Han Gecesi: İlk Söz       KİP: topluluk (+ikili)      HEDEF SÜRE: ≈ 6 dk
KİM / NEREDE: Hagop, Defne, Dursun · Sultan Hanı (node_sultan_hani)
BİLGİ (≤140): …                         DUYGU: …
KANCA (≤140): …
SAHNE 1 — amaç / engel / taktik: …
SAHNE 2 — …
SAHNE 3 — …
ALT METİN KARTI (kilit sahneyse): konu / gizli amaç / engel / taktik / açık söz yeri
SEÇENEKLER: [ton] metin (≤90) → yankı satırı
EFEKTLER: bayrak / ipucu / eşya / ilişki (kapalı sözlükten, §14.6)
DAMLA ADAYLARI: 3–5 satır (koşul önce)
```

#### 17.10.4 Taslak nerede yazılır? — üç yol

| Yol | Nasıl | Artı | Eksi |
|---|---|---|---|
| **A · Doğrudan JSON** | `dialogues_*.json` + `tr_*.json` elle | Ek araç yok | Yazması zor, hata kolay |
| **B · Python DSL (bu paketin dilimi)** | `sd_dialogue.py`’deki `N(…)`, `C(…)` çağrıları → `build_dialogue.py` | Satır içi denetim; `then`/`route`/`ch` kısa | Python bilgisi gerekir |
| **C · ink / Yarn / Twine + dönüştürücü** | Taslak yazar aracında; dönüştürücü `dialogues` JSON’una çevirir (WP-8, **yazılmadı**) | Yazar dostu | Dönüştürücü işi |

Dilimin DSL’i şöyle görünür **[P]** (`sd_dialogue.py`):

```python
N(d, "n01", "narrator", "Fırtına gökyüzünü kapı gibi yere indirmiş. Sultan Hanı’nın kapısını omzunla itip içeri düşersin.",
  route=[dict(cond=c_origin("blacksmithApprentice"), next="n01a"), dict(cond=c_origin("youngCaravaneer"), next="n01b"),
         dict(cond=c_origin("travelingHerbalist"), next="n01c"), dict(cond=None, next="n01a")],
  eff=[cue("han_kapisi_kar"), give("item_pusula_kapagi", 1)], scene=("1", "Han kapısı"))
```

**Araç seçimi [W]:** ink, Yarn Spinner ve Twine ücretsizdir; articy:draft ücretlidir; Arcweave tarayıcıdadır ([Twine, Ink, Yarn karşılaştırması](https://medium.com/@haikus_by_KN/authoring-interactive-narrative-in-twine-2-vs-ink-a-quick-and-dirty-comparison-using-examples-e695eb4dfc3e) · [Game Story Tool Compendium](https://medium.com/game-writing-guide/game-story-tool-compendium-4870011a7d12)). **Karar [Ö]:** harici araç **şart değildir**; veri-ilk çalışma (K12) JSON + betik denetçiyle yürür. ink kullanılacaksa önerilen eşleme: *knot* = diyalog, *stitch/gather* = düğüm, *seçenek* = `choices[]`, `#ton:merhamet` etiketi = `tone`, `VAR` = bayrak **[Ö; dönüştürücü yok]**.

### 17.11 Yazar kontrol listesi

*Her madde ya bir betiğe bağlıdır ya da **okuma testidir**; “okuma” yazan maddeleri hiçbir betik yakalamaz.*

#### A. Perde (63 Perde’nin her biri)

| ✔ | Madde | Denetim |
|---|---|---|
| ☐ | Bilgi + duygu + seçenek/kanca var; bilgi ve kanca ≤ 140 krk, başlık ≤ 40, özet ≤ 62 sözcük | V18, LOC05 |
| ☐ | Üç sahne var; her biri amaç → engel → sonuç taşıyor | V18 (sayı), okuma |
| ☐ | Perde ifşa içeriyorsa ≥ 3 önceki ipucu, ≥ 2 kip; ifşa sezileni **onaylıyor** ve yeni soru açıyor | V09–V12, okuma |
| ☐ | Set edilen her bayrak bir yerde okunuyor; Perde yalnız *önceki* bayrakları okuyor | V06–V08 |
| ☐ | P24’e dek “Konsey” yok (görünen metin ve NPC etiketleri) | V32, C16, D12 |
| ☐ | Kanca bir *soru ya da nesne*; sonraki Perde’ye bağlı | okuma |
| ☐ | Okuma süresi ≤ 9 dk; hiçbir seçim ana hikâyeyi kilitlemiyor | V21, V24–V26 |

#### B. Sahne ve diyalog

| ✔ | Madde | Denetim |
|---|---|---|
| ☐ | Her konuşanın sahnede bir amacı var; iki ucun amaçları karşıt | C10, C11, okuma |
| ☐ | Konu ≠ amaç; açık söz yalnız zirvede (Perde başına ≤ 1, kırılma Perde’sinde ≤ 2) | okuma |
| ☐ | Düğüm ≤ 140 krk; tek konuşan; anlatıcı ≤ 2 cümle; art arda ≤ 3 anlatıcı düğümü | D04, LOC05; ritim: okuma |
| ☐ | Etiketi sil testi geçti: satır sahibini ele veriyor | C14 (kısmi), okuma |
| ☐ | Ekranda ≤ 3 portre; ≥ 7 konuşan varsa koro, kişi başı 1 satır | C11; LT17 (şartname) |
| ☐ | Yasaklı klişe yok | D12 |
| ☐ | Oyuncunun adı/cinsiyeti/duygusu dikte edilmiyor; ikinci tekil, şimdiki zaman | okuma, LOC04 |
| ☐ | Yeni isim bütçesi: Perde ≤ 4, Kısım ≤ 6 | C17 |
| ☐ | Yabancı karakter aksanla değil *işle* ayrılmış | okuma |

#### C. Seçenek

| ✔ | Madde | Denetim |
|---|---|---|
| ☐ | 2–4 seçenek; `tone` geçerli | D09 |
| ☐ | Seçenek ≤ 90 krk; bedel varsa parantezde ve rakamla | D04, LOC05 |
| ☐ | Seçenekler eşit cazibede; “doğru olan” belli değil | okuma |
| ☐ | Kapılı seçenek *ek* yol; ana yol açık; kilitli gerekçe yazılı (`lockedTextKey`) | D07, LOC02; V24–V26 |
| ☐ | Seçimin yankısı ilk yanıt satırında ve ≥ 1 sonraki Perde’de | V06, okuma |
| ☐ | Karar sorusu tek cümle; seçenekleri açıklamıyor | okuma (§8.2) |

#### D. Mektup, belge, damla

| ✔ | Madde | Denetim |
|---|---|---|
| ☐ | Mektubun taşıyıcısı o Perde’de sahnede; belge ≤ 120 sözcük | V33, okuma |
| ☐ | Sahte mektubun sahteliği **önce** ipucuyla verilmiş | V09–V11, okuma |
| ☐ | Damla: tek fikir, 1–3 satır, her biri ≤ 140; `once` ya da `cooldownGameDays ≥ 1`; varsayılanla bitiyor | şartname (§14.6.2) — betik yok |
| ☐ | Damla ses imzasıyla; oyuncu adı/cinsiyeti yok | okuma |

#### E. Dil, tipografi, yerelleştirme

| ✔ | Madde | Denetim |
|---|---|---|
| ☐ | Yer tutucu/değişken yok; satır kendi başına anlamlı | LOC04, LOC06, okuma |
| ☐ | “ ”, ’, tek karakter …, çift boşluk yok, satır sonu yok, `*` yok | LOC06 |
| ☐ | Kullanılan her anahtarın metni var; kullanılmayan uyarı; çakışma yok | LOC02, LOC03, LOC01 |
| ☐ | Türkçe karakter bozulması (mojibake) yok | LOC06 |

#### F. Teslimden önce

| ✔ | Madde | Denetim |
|---|---|---|
| ☐ | Üç okuma yapıldı: mantık, ses, ritim | insan |
| ☐ | CI zinciri yeşil: V01–V{{VAL:checks_story}}, D01–D{{VAL:checks_dialogue}}, C01–C{{VAL:kk_checks}}, `lint_loc.py` | betik (§14.9) |
| ☐ | Kanon tutarlılığı: ödül/eşya/düğüm açılımı kanon adımla aynı; eşya/tarif şeması uygun | V14–V16, V34, V35 |
| ☐ | Telefonda sığma (T9), erişilebilirlik (T10), Han Köşesi (T11) | oyun içi test |

> **Sınır.** Bu liste *yaygın hataları* yakalar. Tonun iyi olduğu, mizahın tuttuğu, seçeneklerin *oyuncuya anlamlı hissettirdiği*, seslerin doğal geldiği ve metnin küçük ekranda rahat okunduğu **okuma ve oyun testleriyle** görülür; hiçbir betik bunları ölçmez (§19).
