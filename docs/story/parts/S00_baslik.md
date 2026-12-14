# Idle Anatolia — Hikâye Kitabı: *Kervanın Gölgesi — Altı Şehir, Bir Mühür*

> **Hikâye kitabı + entegrasyon paketi (v1.0)** · Hazırlanma tarihi: 10 Aralık 2026 · Temel alınan paket: `IDLE_ANATOLIA_DRIVE_PAKETI` (sürüm `0.2.0-alpha`, GDD v2.2) · Önceki çalışma: `docs/IDLE_ANATOLIA_ARASTIRMA_RAPORU.md` (bu kitapta **“Araştırma Raporu”** diye anılır)
>
> **Bu dosyayla birlikte gelenler:** `docs/story/data/` (oyuna alınabilir JSON paketi: 63 Perde kataloğu, kararlar, bayrak/ipucu/tohum sözlükleri, yan görevler, sonlar, mektuplar, dikey dilim ve ana hikâye diyalogları, Türkçe metin anahtarları) · `docs/story/diyaloglar/` (ana diyalogların okunabilir dökümü) · `docs/story/tanitim/` (tek sayfa PDF ve karakter kartları) · `docs/story/data/canon/` (doğrulama için kullanılan kanon anlık görüntüsü) · `docs/story/calc/` (bu kitaptaki bütün sayıları ve kimlikleri üreten/denetleyen betikler) · `docs/story/README.md`.
>
> **Bu belge ne için?** Oyunun ana hikâyesini **baştan sona** — dünya, mantık, kadro, 63 sahnelik iskelet, kararlar, yan görevler, sonlar, tempo — kurmak ve bunu başka bir projeye (oyunu geliştirdiğiniz kod tabanına) **doğrudan alabileceğiniz** biçimde vermek için. Bu oturumda oyuna **kod yazılmadı**; paket okundu, hikâye tasarlandı, tasarım **betiklerle** tutarlılık için denetlendi ve web'de araştırıldı.

---

{{GEN:icindekiler}}

---

<a id="s0"></a>
## 0. Bu belge nasıl okunur?

### 0.1 Kanıt etiketleri

| Etiket | Anlamı | Güven |
|---|---|---|
| **[P]** | Proje dosyalarından doğrulandı (dosya/kimlik verilir) | Yüksek |
| **[W]** | Web kaynağından alındı (satır içi bağlantı; çoğu ansiklopedik/blog/akademik özet — “yön gösterici” say) | Orta |
| **[Ö]** | Benim önerim, tasarım kararım veya hipotezim — **kurmaca**; gerçek tarihî iddia değildir | Fikir |
| **[?]** | Doğrulayamadım — kullanmadan önce kontrol et | Düşük |

**Kurmaca/gerçek ayrımı (önemli).** Bu kitapta *Kültepe karum mühürleri*, *Ahilik*, *Şahmeran*, *Yedi Uyurlar*, *Hızır*, *kervansaray üç gün kuralı* gibi gerçek kültürel malzemeler **esin kaynağı** olarak geçer. Onlardan türetilen “Mühür Kanunları”, “Kızıl Mühür Konseyi”, “ak damga”, “Kefil Sofrası” gibi unsurların hepsi **kurmacadır [Ö]**; tarihî iddia değildir. Her yerde gerçek kaynağa bağlanıp *nasıl dönüştürüldüğü* §4’te açıklanır.

### 0.2 Okuma yolları

| Rolün | Önce şunları oku | Sonra |
|---|---|---|
| **Karar verici / kurucu** | §1 (özet) → §2 (şu anki hikâye) → §3 (zaman) → §19 (açık sorular) | §5 (çekirdek), §11 (sonlar) |
| **Yazar / senarist** | §5 (çekirdek) → §6 (kadro) → **§6.7–§6.18 (Karakter Kitabı: kartlar, düetler, diyalog kipleri)** → §7 (63 Perde) → §16 (örnek metin) → §17 (yazım sistemi) | §8, §9, §10, §13 |
| **Oyun / ekonomi tasarımcısı** | §3 → §12 (tempo, ekonomi bağları) → §8 (kararlar) → §9 (yan görev ağı) | §12.3 (beceri kapıları) |
| **Geliştirici (entegrasyon)** | §14 (entegrasyon) → §14.8 (**kayıt göçü**) → §15 (dikey dilim) → §21 (ekler: şemalar, betikler) | §12, §14.9 (test planı), §14.10 (iş paketleri) |
| **Çevirmen / metin editörü** | §17 → §16 → §14.7 (yerelleştirme anahtarları) | §6 (ses kartları) |

> **Tek cümlede oku:** Altı şehirde altı “Kefil”i kendi bedelini bilerek ikna edeceksin; her biri bir **Kapı** (zanaat sınavı + yan hikâye + karar), her kapı bir **Parça**; ortada 100 binlerce insanı uyutan bir *ahit* (süresi yazılmamış bir yardım sözü), karşında onu “sigortaya” çevirmiş bir düzen; sonunda Mühür’ü kimin, hangi **görünür bedelle** taşıyacağına sen karar vereceksin.

### 0.3 Terimler (hızlı sözlük)

| Terim | Anlamı | Yer |
|---|---|---|
| **Perde** | Ana hikâyenin tek bir oynanabilir birimi (≈ 5–8 dk okuma, tek düğüm, 1 karar/ipucu/ifşa vuruşu). Toplam **{{VAL:perde}}**. Kod kimliği `sp_NN_ad`. | §7 |
| **Kısım** | 7 Perde’lik bölüm (9 adet); bir bölge + bir mevsim + bir şenlik. `sk_N_ad`. | §7 |
| **Mühür** | Büyülü “ahit” aracı: iki avuç + bir kefil = üç damga. Kurmaca [Ö]. | §5.3 |
| **Ahit** | Mühürle kurulan söz. Süresi ya yazılıdır ya da (Kara Kış ahdi gibi) *yazılmamıştır*. | §5.3 |
| **Kefil** | Ahdin bedelini üstlenen kişi; ahit bozulursa **uyur**. Avucunda **ak damga** belirir. | §5.3 |
| **Parça / Kapı** | Mühür’ün 6 parçası; her biri bir bölgede, bir **Kefil**’in korumasında, bir **zanaat sınavı**yla açılan **Kapı**’dır. | §5.5 |
| **Pusula kapağı** | Murad’ın pirinç pusulası; kapağın altında **Ahit Metni** (6 satır) yazılıdır. | §5.5 |
| **Heyet → Konsey** | Oyunda P24’e dek *Ruhsat Heyeti*, *Muhtesib*, *Tekne Ağası*, *Sarraf* ayrı kurumlar gibi görünür; P24’te **Kızıl Mühür Konseyi** olarak birleştikleri açıklanır. | §5.7 |
| **Ak damga / Kızıl damga** | Kefilin avucundaki soluk beyaz iz / Konsey’in kırmızı balmumu mührü. Görsel motif. | §17.6 |
| **Hızır izi** | Dört ince cameo (P1, P17, P34, P56); ≥3 → gizli son D. | §11.4 |
| **Muhakeme ağırlığı (W)** | Oyuncuya *gösterilmeyen* tanıklık puanı; son duruşmanın sonucunu belirler. | §11.3 |
| **Tohum (fs_)** | Önceden ekilen, sonra karşılığı gelen ayrıntı (foreshadowing ledger). | §8.4 |
| **Simüle saat** | Oyun içi geçen saat (gerçek saat değil). Hikâyenin tempo birimi. | §3 |
| **Karakter kartı** | Bir kişinin tüm yazım alanları (isteme, ihtiyaç, yalan, yara, taktik, ses imzası…); {{VAL:kk_cards}} kart. | §6.8 |
| **Düet** | İki NPC arasındaki, oyuncudan *bağımsız* çatışma çifti ({{VAL:kk_dyads}} adet). | §6.12 |
| **Kanal (uzak varlık)** | Bir kişi sahnede yokken hikâyede *var olma* yolu: mektup, söylenti, iz, Han Köşesi… ({{VAL:kk_channels}} adet). | §6.13 |
| **Kip** | Diyalogun biçimi: ikili, tanık, topluluk, solo (iç/belge/mono), koro — toplam {{VAL:kk_modes}}. | §6.14 |
| **Han Köşesi** | Altı kez (P14, 21, 28, 35, 42, 49) açılan, dönen kadronun kendi aralarında konuştuğu kısa sahne. | §6.13, §14.2.6 |

### 0.4 Dosya paketi

| Dosya | İçerik |
|---|---|
| `docs/story/IDLE_ANATOLIA_HIKAYE_KITABI.md` | bu kitap |
| `docs/story/data/perde_catalog.json` | 63 Perde: bölge, düğüm, kişiler, kapı, ödül, karar, set/okuma bayrakları |
| `docs/story/data/kader_kararlari.json`, `ifsalar.json`, `ipuclari.json`, `foreshadow_defteri.json`, `bayrak_sozlugu.json` | karar, ifşa, ipucu, tohum, bayrak sözlükleri |
| `docs/story/data/yan_gorevler.json`, `iliski_yaylari.json`, `sonlar.json`, `muhakeme_taniklari.json`, `mektuplar.json`, `miths.json` | yan görev ağı, ilişki yayları, sonlar, duruşma, mektup, masal |
| `docs/story/data/dialogues_vs.json` (+ `dialogues_vs_compat.json`), `quests_vs.json`, `tr_dialogue_vs.json`, `tr_story.json` | dikey dilim diyalogları (VERI-SEMALARI uyumlu), görev, metin anahtarları |
| `docs/story/data/dialogues_ana.json` (+ `dialogues_ana_compat.json`), `tr_dialogue_ana.json` | ana hikâye diyalogları P04–P63 — **taslak** ({{VAL:ana_dlgs}} diyalog, {{VAL:ana_nodes}} düğüm, {{VAL:ana_keys}} metin anahtarı); aynı biçim |
| `docs/story/diyaloglar/K1_… … K9_….md` | ana diyalogların **okunabilir dökümü** (Kısım başına bir dosya; betik üretir, elle düzenlenmez) |
| `docs/story/tanitim/` | hikâyeyi bilmeyen birine: tek sayfa PDF, karakter kartları (PDF + Markdown) ve bunları üreten kaynaklar (`tanitim/README.md`) |
| `docs/story/data/karakter_kitabi.json` | **Karakter Kitabı**: 32 kart, 21 düet, 66 kanal, 66 sahne kartı, 7 diyalog kipi (yazım hattı verisi; oyuna girmez) |
| `docs/story/data/canon_secenekler.json`, `migration_states.json` | 9 kanon seçeneğinin kitap karşılığı ve ödülü (N-8); 17 kanon indeksinin göç sonucu (§14.8) |
| `docs/story/data/npcs_additions.json`, `eklenen_esyalar.json`, `eklenen_tarifler.json`, `migration_map.json`, `tempo_cizelgesi.json`, `arketip_simulasyonu.json`, `dlc_kancalari.json`, `alti_kapi.json`, `kisim_catalog.json` | kadro eklemeleri, yeni eşya/tarif, st_* göçü, tempo, simülasyon, DLC, kapı/kısım |
| `docs/story/calc/` | `build_story.py` ({{VAL:checks_story}} denetim), `build_dialogue.py` ({{VAL:checks_dialogue}} denetim; `ana` kipinde {{VAL:checks_ana}} denetim), `build_char.py` ({{VAL:kk_checks}} denetim), `verify_ids.py`, `assemble_story.py`, `verify_book.py` (+ kendi sınaması `mut_book.py`); veri kaynakları `sd_*.py` (ana diyaloglar: `sd_dlg_k1.py … sd_dlg_k9.py`) |

### 0.5 Bu kitabın dürüst sınırları (kısa)

1. Uygulama **derlenmedi / çalıştırılmadı**; hiçbir şey **oynanmadı**. Motor davranışı kod okumayla çıkarıldı **[P]**. Ayrıntı: §20.
2. {{VAL:perde}} Perde’nin **hepsinin diyaloğu taslak olarak yazıldı**: P01–P03 dikey dilim ({{VAL:dlg_nodes}} düğüm, ≈ {{VAL:dlg_words}} sözcük) ve P04–P63 ({{VAL:ana_dlgs}} diyalog, {{VAL:ana_nodes}} düğüm, ≈ {{VAL:ana_words}} sözcük; tüm dallar dahil). Hepsi yalnız **betik denetimlerinden** geçti (ana diyaloglarda {{VAL:checks_ana}} denetim: yapı, kimlik ve bayrak tutarlılığı, ton dağılımı, yasak sözler…); **hiçbir insan okumadı, hiçbiri oynanmadı** — betikler metnin *iyi yazılıp yazılmadığını* ölçmez (§15, §17.10). {{VAL:side_new}} yeni yan görev kartından {{VAL:side_written}} tanesinin diyaloğu yazıldı ({{VAL:side_dlgs}} diyalog); kalan {{VAL:side_unwritten}} için kart + yazım rehberi vardır. 60 ipucu satırı, 11 mektubun JSON metni, damlalar ve reaktif selamlamalar yazılmadı (§14.7.1). Dört kilit sahne ve dokuz mektup *örnek metin* olarak §16’dadır.
3. Web kaynaklarının çoğu ansiklopedik/akademik özet ya da blogdur; arama özetleri okundu, kaynakların tam metni tek tek incelenmedi (§20).
4. Sayılar (süre, sözcük, bayrak sayısı vb.) **tasarım hedefidir**, ölçüm değildir; bir oyuncu testiyle doğrulanması gerekir.
