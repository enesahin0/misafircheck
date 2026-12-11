<a id="s8"></a>
## 8. Kararlar, ifşalar, ipuçları, tohumlar, bayraklar

> **Bu bölüm hikâyenin “mantık makinesi”dir.** Bir karar *neyi değiştirir*, bir ifşa *neye dayanır*, bir ipucu *hangi kapıyı açar*, bir tohum *nerede meyve verir*, bir bayrak *kim tarafından yazılır, kim tarafından okunur* — hepsi tablolardadır ve `build_story.py` bu tabloların tutarlılığını {{VAL:checks_story}} kontrolle denetler (§14.9).

### 8.1 Kalıcı kararlar (D01–D15)

**Karar felsefesi — altı kural.**

1. **“Yanlış seçenek yok; bedeli farklı seçenek var.”** Her karar üç seçenek sunar (çoğu kez dört özellikten üçüne karşılık gelir). Seçenek etiketinin özelliği (Merhamet / Kurnazlık / Yiğitlik / Hikmet) *kapı açmaz*, *ton verir* ve o özelliğe `+8` (bazılarında +6/+10) kazandırır. Böylece E-02 çözülür: özellikler *tüketilir* ve *kazanılır*.
2. **Üç tür bedel.** *Görünür bedel* (akçe, eşya, ak damga), *gizli bedel* (ilişki, Konsey dikkati), *ertelenmiş bedel* (Muhakeme’de karşı delil ya da tanık). Her kararın kartında bedel **açıkça** yazılıdır (“—” = bedel yok).
3. **Üç kanonik karar *aynen* korunur.** D01 `act1_bozkir_gecidi`, D09 `act2_galata_loncasi`, D14 `act3_kadim_muhur` kodda zaten `permanent_choice`’tir; bonus değerleri ve `flag` mantığı değişmez (§14.8). Yeni kararlar *hikâye kararı* (`d_*`) olarak eklenir.
4. **Yankı.** Her karar **≥1 sonraki Perde’de** ya da yan görevde *okunur* (V06: set edilen her bayrak okunur). Bu E-03’ü çözer: kararlar yalnız pasif bonusa değil, *dünyaya ve kişilere* yansır.
5. **Kilitlemez.** Hiçbir karar ana hikâyeyi kilitlemez (V13 + arketip simülasyonu V24–V26): kaçırılan/yanlış seçilen karar *bir yankı görevi* ya da *alternatif sahne* ile telafi edilir (§13.4).
6. **“Üç yanıt hakkı”** (kabul / reddet / sonra) — sahne içi kararlar için: *reddetmek* seçeneği bir *tutum* üretir (Defter’de “reddedildi”), *sonra* ise Perde’yi bekletir ve o Perde yan görevleriyle yeniden açılır (E-04; §14.2).

#### Karar tablosu

{{GEN:kararlar}}

#### Kararların yankıları — kim okur?

*Her karar bayrağını hangi Perde ya da görev okur? (Kaynak: `bayrak_sozlugu.json`)*

{{GEN:karar_yankilari}}

**Bağımlılık okuması (kısa; ayrıntı yukarıdaki tabloda).**
- **D02 → P50 (+ P24, P36):** ruhsat kararı P50’de Hagop’un *Kefil I* oyunu sahnesinde yeniden okunur (Hagop’un bedelini baştan paylaştıysan oy sahnesi *karşılıklıdır*, `flag_ruhsat_hagop_kefil` ayrıca P58/P60’ta Hagop’un tanıklığına girer). *Direniş* ayrıca `flag_konsey_dikkat_1` bırakır: P24 ve P36’da Konsey seni **tanır**.
- **D03 → P14:** Boz Ömer’in ilk tepkisi (börek → yumuşak; dövüş → sert; kekik kokusu → meraklı).
- **D01 → P51, P59:** geçit kararı (köprü / anlaşma / kılıç) Süleyman’ın *Emek* oyunu sahnesinde ve **Karakaş gecesi**nde (Boz Ömer’in tanıklığı) yeniden okunur; yankı görevleri `q_yanki_*` ile sürer.
- **D04, D06, D07 → oy sahneleri ve Muhakeme:** kefilsiz aile (P51, P58, P60), Bekir’in defteri (P52, P60), Belkıs’ın rızası (P53). Muhakeme’de çağrılabilecek tanıkları belirler (§11.3).
- **D08 → D11, P55, P59:** Matteo’ya kefil olduysan (`flag_matteo_kefil_evet`) P42’de **ateşkes** seçeneği açılır; olmadıysan kapanır. P55 ve P59’da Matteo’nun tavrı da buna göre değişir.
- **D10 → P42, P55, P62:** Zümrüt’ün teklifine *red / oyala / ortak* demen, P42’de sahte parçanın kolaylığını, Konsey arşivinin açılıp açılmadığını ve **B sonunun güçlü biçimini** etkiler (B güçlü: Kurnazlık ≥60 **ve** (`flag_zumrut_ortak` **ya da** ≤3 oy)).
- **D11 → P48, P57:** üç farklı Konsey yanıtı (baskın / denetim / kapak talebi) ve Muhakeme çağrısının tonu.
- **D12, D15, D13 → P56, P61, P62 ve Muhakeme W:** Murad’ın affı, Kerem’in hükmü ve Karakaş’ın tavrı hem **Muhakeme tanıklarını** hem **gizli sonun şartlarını** belirler.
- **D sonu (gizli):** `flag_kerem_af` + `flag_murad_affet` + `flag_karakas_kazanildi` + 6 oy (`flag_oy_*`) + Hızır izi ≥3 — beş şart (§11.2).

### 8.2 Karar soruları (oyuncuya sorulan cümleler)

*Her kararın oyuncu karşısındaki **tek cümlelik sorusu**. Soru, seçenekleri açıklamaz; yalnız ikilemi kurar. (Sahne metinleri bu cümleyi *dolaylı* söyleyebilir.)*

{{GEN:karar_sorulari}}

### 8.3 İfşalar (R1–R12) ve Üç İpucu Kuralı

**İfşa nedir?** Oyuncunun *bildiğini sandığı* bir şeyin değiştiği anlardır. Kitapta 12 ifşa vardır; her biri **önceden ekilmiş ipuçlarına** dayanır. *İfşa sahnesi yeni bilgi vermez, **sezilen şeyi onaylar** ve yeni bir soru açar* (§17.3). Bu, “kendini haklı çıkaran okur” hissi üretir; çünkü okur bilgiye *kendisi* ulaşmıştır.

**Üç İpucu Kuralı (The Rule of Three Clues).** Her ifşa için:
1. İfşadan **önce ≥3 ayrı ipucu** (farklı Perde’lerde) bulunmalıdır;
2. Bu ipuçları **≥2 farklı kipte** olmalıdır (nesne / belge / duyusal / gözlem / diyalog / yer);
3. **Hiçbir ifşa yalnız tek bir seçime** bağlı olmamalıdır (aksi halde oyuncu *adil olmayan* biçimde kaçırır);
4. Son ipucu ifşadan **en az 1 Perde önce** gelir (okurun “hah!” demesi için nefes payı).

Kural V09 tarafından doğrulanır (aşağıda `3-İpucu ✓` sütunu).

{{GEN:ifsalar}}

**İfşa kümeleri.** R1–R4 oyuncunun *dünyayı tanımasıdır* (mektup gerçek mi, kurtlar kim, ulak kim, Konsey ne); R5–R6 *değer sarsılmasıdır* (Matteo, uyku ekonomisi); R7–R11 *Murad–Zümrüt* ekseninin kapanışıdır; R12 *Murad’ın geçmişi*dir ve **erken** (P27) verilir ki oyuncu P44’te Murad’a *bilgili* yaklaşsın.

> **Dramatik ironi dengesi.** Oyuncu R12’yi (Murad eski Mühürdar) P27’de, R8’i (Murad yaşıyor) P43’te, R7’yi (Nare) P46’da öğrenir. Böylece Murad’la yüzleşme (P44) “şaşkınlık”tan çok **hesaplaşma**dır. Bu bilinçli bir seçimdir: P44’te Murad’ın *neden*ini oyuncu *yarım* bilir, **nasıl** hissettiğini bilmez.

### 8.4 Tohum defteri (Foreshadow → Payoff)

**Chekhov’un tüfeği, Anadolu tadında:** Her **tohum** (ilk bölümlerde ekilen küçük nesne, replik ya da kokular) *belirli* bir Perde’de **meyve verir**. Meyve olmayan tohum silinir; ekilmemiş meyve yazılmaz (V11, V12).

{{GEN:foreshadow}}

**Üç tohum türü.** (1) **Nesne tohumu:** pusula kapağının çiziği, Hagop’un avucu, Oltu taşı. (2) **Duyusal tohum:** kekik kokusu, kırmızı mum, kemençe. (3) **Söz tohumu:** “üç gün kimseye soru sorulmaz”, “kimseye güvenme”, “bütün aç doyana dek”. Söz tohumları hikâyenin **mitolojik hafızasıdır**; meyveleri epilogda (P63) toplanır.

### 8.5 İpuçları (60) ve kipleri

İpuçları oyuncunun **Defter**inde “ipucu” olarak görünür (`add_clue`, §14.3). *Her Perde kendi ipuçlarını **otomatik** ekler; ipuçları kaçırılamaz.* Bir kararın *pekiştirici* ipucu (ör. D03 “kekik kokusu”) yalnız ek ağırlık verir.

| Kip | Anlamı | Örnek |
|---|---|---|
| **nesne** | Elle tutulur şey | pusula kapağındaki çizik, filigranlı kâğıt |
| **belge** | Yazı, mektup, defter | Murad’ın el yazısı, yatak makbuzu |
| **duyusal** | Koku, ses, tat | kekik mürekkebi, kemençe |
| **gözlem** | Oyuncunun gördüğü ama kimsenin söylemediği | Hagop’un avucundaki ak damga |
| **diyalog** | Birinin söylediği (ya da *söylemediği*) | Defne’nin kaçamak yanıtı |
| **yer** | Mekânın kendisi | Aksaray mahzenindeki tünel işareti |

{{GEN:ipuclari}}

**Adil ipucu sözleşmesi.** (1) *Bir ipucu yanıltıcı olabilir ama yalan olamaz:* Rüstem’in düşürdüğü “Matteo mektubu” **yarı gerçek**tir (P28) — oyuncuyu yanıltır ama Matteo’nun geçmiş günahı gerçektir. (2) *Yanlış iz (red herring) en fazla bir Kısım sürer* ve doğru ipucu *ondan önce* verilir (R5: P10 nesne, P27 belge, P28 belge → ifşa P29). (3) *Yöntem açıklanır:* ifşa sahnesinde ipuçları **sırayla hatırlatılır** (Defter’de ✓ işareti).

### 8.6 Bayrak sözlüğü (146 bayrak)

Bayraklar dünyanın *hafızasıdır*. Adlandırma: `flag_<alan>_<ad>` (yalnız ASCII `a–z0–9_`, V02). Her bayrağın **set eden** ve **okuyan** yeri vardır:
- **Set edilen her bayrak ≥1 yerde okunur** (V06; lint LT10): yetim yazma yoktur.
- **Okunan her bayrak bir yerde set edilir** (V07): hayalet okuma yoktur.
- **Bir Perde bayrağı yalnız kendisinden *önce* set edilmiş olandan okur** (V08): zaman çelişkisi yoktur.

**Gruplar (yaklaşık):**

{{GEN:bayrak_gruplari}}

**Tam sözlük** (`data/bayrak_sozlugu.json` ile aynıdır; bayrak → anlam → set eden → okuyan):

{{GEN:bayraklar}}
