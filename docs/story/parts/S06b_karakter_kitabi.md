
### 6.7 Karakterler önce mi, hikâye önce mi? — karar ve çalışma sırası

> **Soru (senin sorun):** *“Hikâyeyi kurarken karakterler gerekir; onları şimdi mi ekleyelim, sonra mı? Diyalogları olacak — bazen karşılıklı, bazen solo. Hikâye yazınca karakterleri ekleriz de diyebiliriz: ‘şu kısıma şu lazım’.”*
>
> **Karar [Ö]: şimdi, hikâyeyle birlikte — ama sırayla.** Önce temanın sorusu ve her karakterin *tek sözcüklü cevabı*; sonra Perde iskeleti kadroyu sahneye yerleştirir; sonra kartlar doldurulur; en son diyalog kipleri ve düetler yazılır. “Önce hikâye, karakter sonra” sıralaması bu oyunda *tabela NPC*’ler üretir; “önce karakter, hikâye sonra” ise sahnesiz biyografiler üretir. Üçüncü yol — **ikisini aynı tabloda tutup birbirine karşı denetlemek** — kitabın yaptığıdır.

**Neden sonraya bırakılmadı?** Dört gerekçe:

1. **Kuram [W].** Egri karakteri hikâyenin *nedeni* sayar (üç boyut, §4.7.1); Truby karakterleri ayrı ayrı değil *bir ağ* olarak tasarlatır; McKee karakterin ancak *baskı altındaki seçimlerle* görüneceğini söyler. Üçü de “karakter ve olay örgüsü aynı anda kurulur” der.
2. **Oyunun yapısı [P/Ö].** Bu oyunda ana hikâye karakterlerin *çerçevesinde döner*: altı Kefil’in oyu (Muhakeme’nin ve sonların koşulu), yedi Konsey yüzü (R4’ün ipuçları), dört yoldaş (kalp 30/60/90), 17 tanık. Karakter eksikse **mekanik** de eksiktir.
3. **Maliyet [Ö].** Sahne yazılmadan karakter sonradan eklenirse her sahne yeniden açılır; kart + düet + sahne kipi *önce* belirlenirse yazar “bu sahnede kim, ne için, hangi kipte konuşuyor?” sorularını kartın üstünden okur.
4. **Denetlenebilirlik [P].** Karakter verisi hikâye verisiyle *aynı betikte* birleştirilebildiği için “bu karakter 40 Perde boyunca kayboldu” gibi hatalar **ölçülür** (§6.13).

**Çalışma sırası (kitapta izlenen).**

| Adım | Ne yapıldı | Çıktı | Nerede |
|---|---|---|---|
| 1 | Hikâyenin sorusu ve karşıt değerler | “Güveni satın alabilir misin? Sattığında kime ödettirirsin?”; *garanti ↔ paylaşılan bedel* | §5.2 |
| 2 | Her karakter bu soruya **tek sözcükle** yanıt verir; yinelenen yanıt kesilir | Cevap matrisi (32 yanıt, hepsi farklı) | §6.9 |
| 3 | Perde iskeleti kadroyu sahneye koyar; sahnedeki NPC listesi veriden okunur | `perde_catalog.json` → `npcs` | §7 |
| 4 | **Varlık denetimi:** kim kaç Perde boyunca yok? | 21 kural dışı karakter → 66 uzak varlık kanalı | §6.13 |
| 5 | Kartlar (istek · ihtiyaç · yalan · yara · taktik · ses) ve **beat**’ler | 14 + 18 kart | §6.10–§6.11 |
| 6 | NPC↔NPC **düetler** ve **diyalog kipleri** (solo/ikili/tanık/topluluk) | 21 düet, 7 kip, {{VAL:kk_scenes}} sahne kartı | §6.12–§6.15 |
| 7 | Ses ayrımı, isim bütçesi, doğrulama | C01–C{{VAL:kk_checks}} | §6.16–§6.18 |

**Mevcut kadroda bulduklarımız [P → Ö].** Kanonda her NPC için *ad, rol, bölge, düğüm, tek satır ses ve yay* vardı (§6.2–§6.3); istek/ihtiyaç ayrımı, kör nokta, yara, sahne amaçları ve diyalog kipleri **yoktu**. Betikle taranınca şunlar çıktı:

| # | Bulgu | Etki | Çözüm |
|---|---|---|---|
| **K-1** | Kayıtlar yalnız ad/rol/ses/yay; psikolojik katman ve sahne amacı yok | Aynı sözcükleri paylaşan karakterler karışır; yazar her sahnede yeniden karar verir | 32 kart (§6.10–§6.11) |
| **K-2** | Karakterlerin *tema yanıtı* ayrışmamış | Truby artıklığı: iki karakter aynı işi görür | Cevap matrisi + **C03** |
| **K-3** | Diyalog kipleri tanımsız: her sahne “oyuncu ↔ NPC” sanılır | NPC↔NPC ve solo sahneler yazılmaz; dünya oyuncuya bağlı kalır | 7 kip, 66 sahne kartı (§6.14–§6.15) |
| **K-4** | Yoldaş/rakip çiftlerinin *kendi aralarında* sahnesi yok | “Karakterler hikâyeyi taşır” hissi oluşmaz | 21 düet (§6.12) |
| **K-5** | **Uzun yokluklar:** kuralı uygulanan {{VAL:kk_rule_subjects}} karakterin **{{VAL:kk_viol_stage}}**’i kural dışı; en uzun boşluk **{{VAL:kk_max_stage_gap}} Perde** | Karakter unutulur; Muhakeme’de oyu/tanıklığı duygusuz kalır | 66 uzak varlık kanalı → kural dışı **0**, en uzun boşluk **{{VAL:kk_max_all_gap}}** (§6.13) |
| **K-6** | Dört **veri tutarsızlığı:** P42’de “Matteo’nun kefaletiyle ateşkes” seçeneği var ama Matteo sahnede yok; P58 özeti Hatice’nin geldiğini söyler ama listede yok; P56’da altı Kefil’den yalnız biri sahnede; F2’nin “kuyruksuz ğ” ipucunun tohumu eksik | Mantık hatası; seçenek sahnesiz | Verilere yama: P42 `npcs`+Matteo; P58 `npcs`+Hatice; P56 `npcs`+5 Kefil; `fs_hagop_el` tohumu (defter **{{VAL:seeds}}** tohum) |
| **K-7** | Matteo P29’a, Zümrüt/Karakaş P39’a kadar *yüzsüz* (düşman belirsiz) | Antagonist geç tanıtılır; F1’in sahte suçlaması ağırlıksız | “Silüet” kanalları: Matteo P9’dan, Zümrüt P2’den, Karakaş P14’ten beri *iz* bırakır |

### 6.8 Kart anatomisi — her karakter aynı alanlarla yazılır

Her kartın alanları **bir sorunun cevabıdır**; boş alan, o sorunun cevaplanmadığını gösterir. Bu yapı bir stüdyo standardı değildir; Egri (üç boyut), Truby (karakter ağı), Weiland (yalan/yara), Stanislavski (amaç/engel/taktik) ve McKee’den **[Ö] birleştirilmiş** bir şablondur (§4.7.1).

| Alan | Cevapladığı soru | Kaynak ilke [W] | Yazım kuralı [Ö] |
|---|---|---|---|
| `fn` | Kadroda hangi *işlevi* görüyor? | Dramatica (yalnız kontrol listesi) | “Rehber / Akıl / Şüpheci / Karşıt güç…”; aynı işlevin tekrarı sorun değildir (altı Kapı Kefili), ama *cevap* tekrar edemez |
| `ans` · `ans_txt` | Hikâyenin sorusuna **tek sözcükle** cevabı ne? | Truby (karakter ağı) | Benzersiz (C03); kısmi doğru bir cümleyle açıklanır |
| `blind` | Bu cevabın **kör noktası** ne? | Truby (ahlâkî argüman) | Her cevap “kısmi doğru + bir eksik”tir; kör nokta oyuncuya *sahneyle* gösterilir, açıklanmaz |
| `want` · `need` | Ne **ister**, neye **ihtiyacı** var? | Truby/Harmon (istek ↔ ihtiyaç) | “… için + etken fiil” biçiminde; ikisi *aynı şey olmamalı* |
| `lie` · `ghost` | Hangi yanlış inanca tutunuyor, bu inanç nereden geldi? | Weiland (Yalan/Yara) | Yalan *tek cümle*; yara *bir olay* (kime ne oldu); düz yaylı karakterlerde yalan boş olabilir |
| `flaw` · `secret` | Kusuru ne; oyunun sonradan açacağı sırrı ne? | Egri (psikoloji) | Sır, bir **beat** ile ifşa edilir; ifşa Perde’si kartın beat listesinde görünür |
| `arc` | Yay tipi? | Weiland (olumlu / olumsuz / düz) | “Olumlu değişim”, “Olumsuz → kısmi kefaret”, “Düz yay (sınanan hakikat)” |
| `beats` | Hangi **eylemlerle** değişir? | McKee (seçim = karakter) | `(Perde, tür, ne olur)`; tür: **sahne** (o Perde’de sahnede) · **mektup** (Murad’ın mektubu) · **kanal** (uzak varlık, §6.13) |
| `tactics` · `tells` | Nasıl konuşur, bedeninde ne belli eder? | Stanislavski (taktik) · Egri (fizyoloji) | Taktik *fiil* (“soruyla yanıtlar”); tell *gözlenebilir* (“bardağı çevirir”) |
| `sig` · `taboo` · `sample` | Hangi sözcük/kalıp *yalnız ona* ait; neyi **asla** söylemez? | Ses rehberleri | İmza yalnız sahibinin örneğinde geçer (C14); örnek ≤ 140 karakter |

**Egri’nin üç boyutu kartlarda nerede?** *Fizyoloji* → `tells`; *sosyoloji* → kadro tablosundaki rol/bölge/borç (§6.2) ve `ghost`; *psikoloji* → `want/need/lie/flaw/secret`. **Katmanlar:** **A** (14 kart: oyuncu + 13 NPC; tam kart, ≥ 5 beat) · **B** (14 kart; kısa kart, ≥ 3 beat) · **C** kameo (3 kart: Mehmet, Yorgo, Hatice; ≥ 2 beat) · **H** (Hızır; sessiz tanık). A katmanı ayrıca **çekirdek** (Gezgin, Hagop, Defne, Matteo, Murad, Zümrüt, Kerem) ve **kefil** (Karakaş, Eleni, Zeynep, Süleyman, Temel, Belkıs, Emine) olarak ikiye ayrılır; ikisi için *varlık kuralı* farklıdır (§6.13).

### 6.9 Cevap matrisi — Truby’ci karakter ağı

Hikâyenin sorusu **“Güveni satın alabilir misin? Sattığında kime ödettirirsin?”** (§5.2). Her karakter tek sözcükle cevap verir; cevaplar *benzersizdir* (C03). Matris üç kümeye ayrılır: **altı Kapı Kefili** (altı kısmi doğru), **yedi Konsey yüzü** (yedi kısmi doğru) ve **ağın geri kalanı** (oyuncu, mentor, yoldaşlar, bölge yüzleri).

{{GEN:kk_cevap_matrisi}}

**Dört köşeli karşıtlık [Ö].** Truby’nin “karakterler birbirini tanımlar” fikrinden esinlenen aşağıdaki küçük ağ, oyuncunun *kimden öğrendiğini* gösterir (hepsi aynı değere — güvene — farklı yaklaşır):

| Köşe | Karakter · cevap | Gezgin’le **ortak noktası** | **Ayrıldığı yer** | Sahneye çıkış |
|---|---|---|---|---|
| **Kahraman** | Gezgin · *Bedel* | — | — | P1 |
| **Baş rakip** | Zümrüt · *İyi niyet* (güvence) | İkisi de insanları korumak ister | Bedeli *başkasına* yükler (uyku ekonomisi) | P39 (silüet P2’den) |
| **Sahte müttefik** | Kerem · *Küçük ihanet* | Yol arkadaşlığı, kardeş sevgisi | Bedeli *gizlice* başkasına ödetir | P8 |
| **Düşen mentor** | Murad · *Tek yük* | Hedef aynı: kimse bir daha uyumasın | Yükü *paylaşmaz*, kaçar | Mektup P2 · sahne P44 |
| **Eski hatanın çocuğu** | Matteo · *İkinci şans* | Telafi arayışı | Telafiyi *defter* gibi tutar | P29 (silüet P9’dan) |

**Okuma.** Dört köşe de “kısmen haklı”dır; oyuncunun *öğrendiği* şey hiçbirini kopyalamamaktır. Altı Kefil’in cevapları tek tek *bir Kapı değeri*dir (Söz, Emek, Rıza, Sır, Vakit, Kefalet); Konsey’in yedi cevabı aynı değerin *garantiye çevrilmiş* biçimleridir (Usul, Ölçü, Borç, Sigorta, Huzur, Düzen, İyi niyet). Bu simetri R4’ün (P24) “tek gövde” ifşasını **karakter düzeyinde** de okunur kılar.

### 6.10 Katman A kartları (14 kart)

*Okuma:* beat’lerdeki Perde numaraları §7 kartlarıyla aynıdır. **“sahne”** = karakter o Perde’de sahnededir (veri: `perde_catalog.json`); **“kanal”** = karakter yoktur ama izi vardır (§6.13); **“mektup”** = Murad’ın mektubu (§16.5). Her beat bir **eylemdir**, tanım değil (K1).

{{GEN:kk_kartlar_A}}

### 6.11 Katman B, C kartları ve Hızır (18 kart)

*Kısa kart:* kimlik tek bakışta okunsun diye alanlar sıkıştırılmıştır; tam alan listesi `karakter_kitabi.json`’dadır.

{{GEN:kk_kartlar_B}}

### 6.12 Düetler — NPC ↔ NPC çatışmaları ({{VAL:kk_dyads}} çift)

**Düet nedir?** İki karakterin *kendi aralarındaki* bir çatışma çizgisidir: aynı sahnede olabilirler, oyuncu onları **dinler (tanık kipi)** ya da düet, bir topluluk sahnesinin *alt metnini* oluşturur. BG3’te yoldaşlar arası etkileşimin azlığı eleştirilmiştir (§4.7.3); düetler bu boşluğu *baştan* kapatır.

**Düet yazım kuralları [Ö] (Stanislavski, §4.7.1).**
1. **Karşıt amaçlar:** `a_obj` ve `b_obj` *aynı olamaz*; ikisi de “… için + etken fiil” biçimindedir.
2. **Çatışma tek ifadedir** (“Söz ↔ Usul”, “Öfke ↔ Yarım yanıt”): her ifade bir değer çiftidir.
3. **Alt metin:** konuşulan konu ile sahne amacı farklıdır; açık söz yalnız kırılma anında (§17.8).
4. **Sahne yeri:** düet yalnızca *iki ucun da sahnede olduğu* Perde’lerde oynanır (**C10**); aksi hâlde o sahne yazılamaz.
5. **Taktik değişir:** engel aşılmazsa bir uç taktiğini değiştirir (ör. Mahmut ısrardan ‘usulen’ ricaya geçer); düet *bir Perde’de biter, sonra yenisi başlar* (Fire Emblem’deki gibi kademeli: bir düet birden çok Perde’ye yayılabilir).

{{GEN:kk_ciftler}}

**Örnek (taslak) — P08 · tanık · `d_suleyman_rifat`.** *Amaçlar:* Süleyman = icazeti ruhsattan *ayırmak*; Rıfat = tek ölçüyü pazarda *yürütmek*. Gezgin dinler; en çok bir müdahale seçeneği vardır. *(Perde kartıyla çakışırsa Perde kartı geçerlidir.)*

```
RIFAT      Birinci madde: pazarda tek ölçü geçer. İkinci madde: itiraz yazılı olur.
SÜLEYMAN   (kefeye bakar) Eline, beline, diline sahip ol, Rıfat Bey. Ölçü kefede değil, elde başlar.
RIFAT      Üçüncü madde: ahilik icazeti ruhsat yerine geçmez.
SÜLEYMAN   İcazet ruhsat değildir. Ruhsat kâğıttır, icazet eldir. — Usta, sen ne dersin?
[Gezgin müdahale edebilir: Hikmet / Kurnazlık / dinle — sahne sonunu değiştirir]
```

Burada konuşulan konu *ölçü*dür; sahnenin amacı *icazetin kime ait olduğu*dur. Rıfat sayarak konuşur ve her şeyi madde yapar (kartı: *Ölçü*); Süleyman atasözüyle soru sorar ve kefeye bakar (kartı: *Emek*). Gezgin’e “usta” demesi, Süleyman’ın hitabıdır (§6.1).

### 6.13 Varlık matrisi ve uzak varlık kanalları

**Sorun.** Perde kataloğundaki *sahne* listelerine bakınca kimi karakterler **40 Perde’yi aşan yokluk**lara düşüyor: Hagop P7→P50 (43 Perde), Mahmut P6→P50 (44), Selma P14→P58 (44), Rıfat P10→P51 (41), Boz Ömer P14→P51 (37), Süleyman P14→P51 (37)… Matteo ilk kez P29’da, Zümrüt ve Karakaş P39’da yüz bulur; yani *düşman, Kısım 6’ya dek yüzsüzdür*. Oyuncu bir karakteri 30 Perde (≈ 30 gün) görmezse hem *unutur* hem de o karaktere duyduğu bağ (oy, tanıklık, kalp) **boş** kalır. İdle türünde oyuncunun hikâyeye *günlük dönüş* alışkanlığı olduğundan sorun, uzun bir romandakinden daha kötüdür.

**Çözüm [Ö]: “Uzak varlık kanalları.”** Karakter sahnede değilken *izi* oyuncuya ulaşır — bir **not**, **belge**, **haber**, **nesne**, **söylenti**, **tanıklık** ya da Hagop’un **Han Köşesi damlası**. Her kanalın bir **taşıyıcısı** vardır (o Perde’de *sahnede olan* bir NPC; kanalı o anlatır/verir). Kanallar *yeni Perde değildir*: mevcut Perde’lerin sahnelerine **1–2 satırlık** eklerdir (çoğu zaman bir `add_clue` ya da bir NPC replikidir).

**Kurallar (hepsi doğrulayıcıdadır).**

| Katman | Karakterler | **En uzun yokluk** (Perde) | Ek kural |
|---|---|---|---|
| **A · çekirdek** | Hagop, Defne, Matteo, Murad, Zümrüt, Kerem | ≤ **8** | İlk görünüş (kanal dahil) ≤ **P10**; Hagop için **Han Köşesi** |
| **A · kefil** | Karakaş, Eleni, Zeynep, Süleyman, Temel, Belkıs, Emine | ≤ **14** | — |
| **B** | 14 bölge/Konsey yüzü | ≤ **20** | — |
| **C · kameo / H** | Mehmet, Yorgo, Hatice / Hızır | kural yok | Hatice: P6 kapıda, **P58 sahnede, P60 tanıklık**; Hızır yalnız P1·P17·P34·P56 |

**Varlık matrisi.** *Kısım* şeridi: ● sahnede · ○ yalnız uzak varlık · · hiç. Sağdaki iki sütun, **yalnız sahne** ile **kanal + yan görev teklifi + mektup** eklenmiş hâl arasındaki farktır.

{{GEN:kk_varlik_matrisi}}

**Han Köşesi (HK1–HK6).** Her Kısım’ın sonunda (K2–K7; P14·21·28·35·42·49) oyuncu Sultan Hanı hub’ına döndüğünde Hagop’un 3–5 satırlık bir *damlası* çıkar. Üç işi vardır: (1) oyuncunun o Kısım’da verdiği **kararlara** tek cümleyle karşılık vermek (tepkisellik); (2) *oyun içi özet* (recap) — 7 gündür dönmeyen oyuncu için Defter “Şimdiye dek” kartıyla birlikte çalışır (§3.4); (3) adil ipucu taşımak (HK3: han defterinde **kuyruksuz ‘ğ’** → F2’nin sahteliği, §16.6). Hagop’un Kısım 8’deki Han Kanunu sahnesine (P50) *çıktığı* an bu damlaların *bir sahneye dönüşmesi*dir.

**Kanal kataloğu ({{VAL:kk_channels}} kanal).** Taşıyıcı sütunu o Perde’de *sahnede* olan NPC’dir (C08 doğrular); karakter o Perde’de sahnede **değildir**.

{{GEN:kk_uzak_varlik}}

**Motor karşılığı [Ö].** Kanalların çoğu **mevcut efektlerle** yazılır: `add_clue` (not/belge/nesne → Defter’e düşer), `give_item` (nesne), NPC replikinde söylenti/haber. Yalnız Han Köşesi için küçük bir *hub tetikleyicisi* gerekir (§14.2 “Han Köşesi hub damlası”). Veri biçimi §14.3’tedir; yazar kuralı: **bir kanal bir Perde’de en çok bir kez ve en çok 2 satır**.

**Sınır.** Bu bir *ek sahne yükü* değildir ama bir *yazım* yüküdür: 66 kanal × ≈ 25 sözcük ≈ 1 700 sözcük (≈ %3 ana hat). Kanal, *okunmasa da hikâye anlaşılır* kuralıyla yazılır; ipucu yükü taşıyan kanallar (HK3, P36 F2 muhatabı, P46 Ahit Metni’nin 5. satırı) **Üç İpucu Kuralı**’na (§8.3) zaten kayıtlıdır.

### 6.14 Diyalog kipleri — ikili, tanık, topluluk, solo, koro

**Soru:** *“Diyaloglar bazen karşılıklı, bazen solo olacak, dimi?”* — Evet. Kitap yedi kip tanımlar; her kip için **ne olduğu, yazım kuralı ve JSON karşılığı** aşağıdadır. Mevcut biçimde [P] (dikey dilim `dialogues_vs.json`) bir diyalog tek `npcId` ile adlandırılır ama düğümlerde **birden çok `speaker`** geçebilir (P1’de Hagop ve Mahmut; P2’de Hagop, Mahmut ve Murad’ın mektubu; P3’te Defne ve Murad’ın mektubu). Yani çok konuşanlı sahneler şemayla *zaten uyumludur*; eksik olan, **kipin açıkça tanımlanması** ve tanık/topluluk için **kadro** (`cast`) ve **dinleyici** (`listener`) bilgisidir. Kipler bu yüzden **[Ö] eklentidir** ve mevcut düğüm biçimini *kırmadan genişletir*.

{{GEN:kk_modlar}}

**Dört temel kural.**
1. **Konuşan başına bir amaç** (Stanislavski): ikili sahnede NPC’nin amacı, tanık sahnesinde *iki ucun karşıt amaçları*, toplulukta *her konuşanın* amacı yazılır (`obj` alanı, §6.15).
2. **Ekranda en çok 3 portre**; 4+ konuşanlı sahnede konuşmayan kişiler “arka plan” olarak anılır (`with`). **7+ konuşanlı** sahne yalnız **koro kuralıyla** yazılır: *her konuşana en çok 1 satır* (P56 Kefil Sofrası: 8 NPC).
3. **Solo kipler kısa kalır:** iç ses ≤ 6 düğüm (karar öncesi *nefes*, Swain’in sequel’i); belge ≤ 120 sözcük; monolog ≤ 150 sözcük ve **ortasında oyuncunun bakışını anlatan bir anlatıcı satırı** (monolog *okunan* değil *dinlenen* bir şeydir).
4. **Oyuncu kimliği gömülmez:** solo iç ses dahil hiçbir kipte oyuncunun adı/cinsiyeti geçmez; ikinci tekil, şimdiki zaman.

**JSON biçimi — mevcut düğüm şemasına eklentiler [Ö].** Mevcut düğüm: `{speaker, textKey, effects[], route[], choices[]}` ve `common.continue` anahtarı **[P]**. Eklentiler *isteğe bağlıdır*; eski veri aynen çalışır:

| Alan | Düzey | Anlamı |
|---|---|---|
| `mode` | diyalog | `ikili` (varsayılan) · `tanik` · `topluluk` · `solo_ic` · `solo_belge` · `solo_mono` · `koro` |
| `cast` | diyalog | Sahnedeki NPC kimlikleri (tanık/topluluk için *zorunlu*) |
| `listener` | düğüm | `tanik` kipinde karşıdaki NPC (portre/yön için) |
| `with` | düğüm | Konuşmayan ama ekranda kalan NPC’ler |
| `speaker: "doc:<npcId>"` | düğüm | `solo_belge`: yazarın sesi (mektup/belge); metin ekranda *belge çerçevesiyle* görünür |
| `speaker: "crowd"` + `tag` | düğüm | `koro`: anonim satır (“Bir çocuk”) |
| `voice` | seçenek | `solo_ic`: iç sesin tonu (`merhamet` · `kurnazlik` · `yigitlik` · `hikmet`) |

**Örnek 1 — tanık kipi (taslak; yeni kimlikler öneridir).**

```json
{
  "id": "dlg_sp02_hagop_mahmut",
  "mode": "tanik",
  "cast": ["npc_hanci_hagop", "npc_mahmut"],
  "startNode": "n01",
  "nodes": {
    "n01": {"speaker": "npc_mahmut", "listener": "npc_hanci_hagop", "textKey": "dlg.sp02.n01", "next": "n02"},
    "n02": {"speaker": "npc_hanci_hagop", "listener": "npc_mahmut", "textKey": "dlg.sp02.n02", "next": "n03"},
    "n03": {"speaker": "narrator", "textKey": "dlg.sp02.n03",
            "choices": [
              {"textKey": "dlg.sp02.c1", "tone": "merhamet", "next": "n04a"},
              {"textKey": "dlg.sp02.c2", "tone": "kurnazlik", "next": "n04b"},
              {"textKey": "common.continue", "next": "n05"}]}
  }
}
```

**Örnek 2 — solo iç ses (karar öncesi nefes).**

```json
{
  "id": "dlg_sp42_ic_ses",
  "mode": "solo_ic",
  "startNode": "n01",
  "nodes": {
    "n01": {"speaker": "narrator", "textKey": "dlg.sp42.n01", "next": "n02"},
    "n02": {"speaker": "narrator", "textKey": "dlg.sp42.n02",
            "choices": [
              {"textKey": "dlg.sp42.c_yigit", "tone": "yigitlik", "voice": "yigitlik", "next": "n03"},
              {"textKey": "dlg.sp42.c_hikmet", "tone": "hikmet", "voice": "hikmet", "next": "n03"}]}
  }
}
```

**Örnek 3 — solo belge (mektup).**

```json
{
  "id": "dlg_sp42_l7",
  "mode": "solo_belge",
  "nodes": {
    "n01": {"speaker": "doc:npc_murad", "textKey": "dlg.sp42.l7", "effects": [{"type": "add_clue", "id": "clue_l7_murad"}], "next": "n02"}
  }
}
```

> **Not.** Üç örnekteki `dlg.*` yerelleştirme anahtarları ve `dlg_*` kimlikleri **öneridir**; kitabın veri paketindeki gerçek kimlikler §15’te (dikey dilim) ve `dialogues_vs.json`’dadır. `mode`/`listener` alanları **doğrulayıcıda (D-denetimleri) şimdilik yoktur**; §14.9’daki LT14–LT17 lint’leri bu alanlar eklenince devreye alınır.

### 6.15 Kilit sahne kartları — hangi Perde hangi kipte yazılır ({{VAL:kk_scenes}} kart)

Her Kısım için, “o Perde’de **hangi kipte hangi sahne** yazılmalı?” sorusunun cevabıdır. Kart şunları taşır: **Perde · kip · kadro · dönüş** (sahnenin başında ve sonunda *değişen şey*: “güven → tedirginlik”) **· oyuncunun rolü** (dinler/katılır/müdahale eder) **· not**. Topluluk kartlarında her konuşanın amacı `karakter_kitabi.json` → `sahne_kartlari[].obj`’dedir.

**Kota (C13):** her Kısım’da **en az bir** solo, tanık, topluluk ve ikili kart bulunur. Toplamda {{VAL:kk_perde_with_scene}} Perde’nin en az bir kartı vardır; kartı olmayan Perde’ler *varsayılan* ikili sahnedir.

{{GEN:kk_kip_dagilimi}}

{{GEN:kk_sahne_kipleri}}

> **Dağılım hakkında.** Kartlardaki tanık payı (≈ %{{VAL:kk_tanik_pct}}) *kilit sahnelerin* payıdır; tüm diyaloğun yaklaşık %12–15’i tanık olmalıdır (§6.14 tablosundaki hedef). Kartlar *en önemli ve en zor* sahneleri seçtiği için kipler orada yoğunlaşır; sıradan Perde sahneleri ikili kalır.

### 6.16 Ses ayrımı — imza, yasak, örnek

Aynı oyunda otuz kişi konuşuyor; Türkçede **dilbilgisel cinsiyet yoktur** ve oyuncunun adı/cinsiyeti metne girmez; bu yüzden *kişiyi ayıran şey* **sözcük ve kalıp**tır. Her kartın **ses imzası** (bir ya da iki ayırt edici sözcük/kalıp), **yasağı** ve ≥ 2 örnek satırı vardır.

{{GEN:kk_ses_ayrimi}}

**Lint (C14, C15, C16).** (1) Bir karakterin imzası **yalnız onun örnek satırlarında** geçer; başka birinin örneğinde geçerse hata verir (Türkçe duyarlı küçük harf: *İ→i, I→ı*; sözcük-başı eşleşme: “çay” → “çayı”). (2) İmzalar arasında **önek çakışması** yoktur (“evlat” ↔ “evladım” ayrıdır). (3) Örnek satır ≤ 140 karakter. (4) **P24’ten önce sahneye çıkan** karakterlerin örneklerinde “Konsey” yoktur (§5.7). **Sınır:** lint yalnız *sözcük ayrımını* ölçer; sesin *doğal* olup olmadığını okuma testi gösterir (§19).

### 6.17 Yeni karakter ekleme kuralı ve isim bütçesi

**Soru:** *“Hikâye yazarken ‘şu kısıma şu karakter lazım’ çıkarsa?”* — Olabilir; kitap bunu **engellemez**, ama beş soruya *yazılı* cevap ister ve bir bütçeye bağlar.

**Beş soru (hepsine evet değilse karakter eklenmez; mevcut karaktere iş verilir):**

1. **Boşluk:** Mevcut 32 karttan *hiçbiri* bu işlevi görmüyor mu? (Çoğu zaman bir kameo — Mehmet, Yorgo, Hatice — ya da bir *kanal* yeter.)
2. **Cevap:** Hikâyenin sorusuna **benzersiz** bir tek sözcük veriyor mu? (C03)
3. **Sahne:** En az iki Perde’de, *kendi amacı olan* bir sahnesi var mı? (Yalnız bilgi veren karakter bir *nesne ya da belge*dir.)
4. **Bağ:** En az bir düet ya da ilişkisi var mı? (Kimseyle çatışmayan karakter dekordur.)
5. **Bütçe:** İsim bütçesine sığıyor mu?

**İsim bütçesi [Ö] (C17).** Oyuncu bir *Perde*’de en çok **4** yeni isim, bir *Kısım*’da en çok **6** yeni isim duyar; 3’ten fazlası uyarıdır. Ölçü: karakterin **ilk sahne** görünüşü (kanal sayılmaz). Kitabın kendi tablosu:

{{GEN:kk_yeni_isim_butcesi}}

**Uyarı:** **P8** 4 yeni isim taşır (Süleyman, Selma, Rıfat, Kerem). Önerim: Kerem’i P8’de *adsız bir yol arkadaşı* olarak ver, adını P9’da söyle (Hızır’ın “yeşil hırkalı yolcu” gibi *adı sonra gelen* biçim). Kısım 1’in 6’sı Hızır’ı da sayar; Hızır adsız ve sessiz olduğundan *bilişsel yük* 5’tir.

**Sahnedeki kadro yoğunluğu.** Perde başına ortalama **{{VAL:kk_npc_avg}}** NPC sahnededir; en kalabalık Perde **P56** ({{VAL:kk_npc_max}} NPC) *bilerek* bir şenlik sofrasıdır (koro kuralı):

{{GEN:kk_kadro_yogunlugu}}

### 6.18 Karakter katmanının doğrulaması ve sınırları

`build_char.py` ({{VAL:kk_checks}} denetim, hepsi OK) şunları sınar: **C01** 32 kimlik 32 kart · **C02** zorunlu alanlar · **C03** cevap benzersizliği · **C04–C07** beat’ler (Perde, tür, sıra; sahne beat’leri sahnede; kanal/mektup eşleşmesi; ilişki yaylarının anahtar Perde’leri) · **C08** kanallar · **C09** varlık boşluğu · **C10** düetler · **C11–C13** sahne kartları ve Kısım kotası · **C14–C16** ses · **C17** isim bütçesi · **C18** Hızır · **C19** Hatice · **C20** gizlilik/kimlik taraması.

{{GEN:kk_dogrulama}}

**Doğrulayıcının kendisini sınadık.** 10 kasıtlı bozma (başka birinin imzasını örneğe koymak, Han Köşesi’ni silmek, beat’i yanlış Perde’ye taşımak, iki karaktere aynı cevabı vermek, tanık sahnesine sahnede olmayan NPC koymak, Zümrüt’ün iki kanalını silip boşluk açmak, kanal taşıyıcısını sahne dışına almak, P20 kanalına “Konsey” yazmak, 182 karakterlik örnek yazmak, P1’e üç ek isim koymak) **tümü ilgili denetimde yakalandı** — yani 20/20 OK, denetimin *körü körüne geçtiği* anlamına gelmez.

**Dürüst sınır.** Bütün denetimler **iç tutarlılığı** ölçer (kimlik, Perde, sahne varlığı, kota). *Karakterin iyi yazıldığını, düetin güldürdüğünü ya da ses imzasının doğal durduğunu* ölçmez. Kartların **içeriği** (ghost, secret, örnek satır) tasarım önerisidir **[Ö]**; kimi ayrıntıları (ör. Süleyman’ın çırağı, Eleni’nin tayfası Kostas’ın borcu, Temel’in imzası) kanonda yoktur ve sizin onayınıza açıktır (§19.1). Yazarlar kartı **bir başlangıç** olarak kullanmalı; ilk oyun/okuma testinde ses ayrımı bozulursa kart değişir, beat’ler değişmez.
