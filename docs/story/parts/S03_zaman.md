<a id="s3"></a>
## 3. Hedefler ve zaman modeli — “200–300 saat” ile “günde 20–30 dk, 2 ay” nasıl aynı anda doğru olur?

### 3.1 İstenen (senin cümlelerinle) ve kitabın karşılığı

| İstek | Kitabın karşılığı |
|---|---|
| “Baştan sona hikâye; basit değil, **derinlikli, katmanlı, mantık çerçevesinde**” | 5 kurallı büyü sistemi, 12 ifşa, {{VAL:seeds}} tohum, 63 Perde (§5, §8) |
| “**Yan görevlerle bağlantılı, yahut bazen değil**” | 42 yan görev, 8 tip; *Kefalet* (oy şartı), *Uyku* (Muhakeme tanığı), *Yankı* (karar sonrası) tipleri bağlı; *Sıcak* ve *Ustalık* tipleri bağımsız (§9) |
| “**200–300 saat** ya da günde **20–30 dk ile 2 ay**” | {{VAL:sim_hours}} **simüle** saat ≈ {{VAL:days_p1}} gün (§3.3) |
| “**Senaryo yazım kurallarına uygun**” | Story Circle + Truby/McKee/Weiland/Egri çerçeveleri, Üç İpucu Kuralı (§4.1, §5.6) |
| “**5–10 kitabın karışımı** ya da tamamen özgün” | Soyut esin haritası; kopya yok (§4.4, §4.5, §4.6) |
| “Diğer projeye atıp **entegre** edeyim” | JSON paketi + motor değişiklik listesi + test planı (§14) |

### 3.2 Üç farklı “saat” vardır — hepsi birbirinden farklı [P]

| Saat | Tanım | Bu oyunda nasıl akar |
|---|---|---|
| **Duvar saati** | Gerçek takvim günü/dakikası | Oyuncunun “2 ayı” budur |
| **Etkin oyun süresi** | Ekran açıkken geçen dakika | 20–30 dk/gün |
| **Simüle (oyun) saati** | Takvimin saydığı süre: `totalRealSecondsElapsed` aslında **simüle saniye**; `realSecondsPerSeason = 7·24·3600` | Ön planda **1 sn/sn × oyun hızı**; ekran kapalıyken *çevrimdışı ilerleme* |

Motor ayrıntıları (`game_engine.dart:31, 1250–1252, 1492`, `main.dart:228, 236–239`, `catchUpOffline` L1996–2003) **[P]**:

- Ön plan: her 100 ms’de `0,1 × simSpeed` simüle saniye. **Üretim hızı 1× varsayılır**; derlemede varsayılan 4× olduğu için bugün 4 kat hızlı akıyor (Araştırma Raporu A-01).
- Çevrimdışı: kapalı kalınan süre **en çok 6 saat** (Altın Mühür’de **24 saat**) sayılır ve **0,60 hızla** uygulanır.
- Sonuç: *“1 mevsim = 1 gerçek hafta”* yalnız **7/24 açık** oyunda doğru; mobilde günde 20–30 dakika oynayan biri için mevsim **≈ 8 günde bir** değişir.

### 3.3 Uzlaşma: “saat” = simüle saat (bulgu N-2)

**Hesap [P/Ö].** Günde **1 oturum (25 dk)** için:

`0,42 sa (ön plan) + 0,60 × 6 sa (çevrimdışı tavan) = 0,42 + 3,6 ≈ 4,0 simüle saat/gün`

{{GEN:tempo_persona}}

- **{{VAL:sim_hours}} simüle saat ÷ 4,0 ≈ {{VAL:days_p1}} gün** → senin “günde 20–30 dk ile **2 ay**” hedefin.
- **200–300 simüle saat** aralığı korunur ({{VAL:sim_hours}} sa).
- **Etkin dakika:** {{VAL:days_p1}} gün × 25 dk ≈ **{{VAL:active_hours}} saat** ekran süresi. Bunun yaklaşık **{{VAL:read_hours}} saati** ana hikâye okumasıdır (63 Perde × ≈ {{VAL:read_avg}} dk); kalanı idle döngüsü (toplama/üretim/ticaret) ve yan görevlerdir. Yani hikâye, oyunun **%{{VAL:story_share}}**’ini “okuma” olarak kaplar; idle türü için sağlıklı bir oran (hikâye ödüldür, tek amaç değildir).

> **Dürüst uyarı.** Eğer “200–300 saat”ten kastın **duvar saati ekran süresi** ise (200–300 saat *aktif oynamak*), bu hedef “2 ay × 25 dk”yla **çelişir**: 2 ay × 25 dk ≈ 25 saat. İki istek ancak “saat = simüle saat” okunuşunda aynı anda doğrudur. Ekran süresini gerçekten 200+ saate çıkarmak istersen hikâye 63 Perde’nin ~8 katı (≈ 500 Perde) gerekir; bunun yerine kitap **ana hikâyeyi ≈ 25 sa aktif / 2 ay**, geri kalan zamanı **post-game** (Yankı görevleri, Kefil Defteri, 4 DLC, Yedinci Kapı) ile doldurmayı önerir **[Ö]** (§18).

**Karşılaştırma [W].** Büyük hikâye oyunlarında ana hikâye ≈ 50 saat civarındadır (örn. Witcher 3 ≈ 50–51 sa; üçüncü taraf özetler) — ama bu *kesintisiz* oyun süresidir. Mobil oturum medyanı 5–6 dk, ilk %25’in 8–9 dk’sı ([GameAnalytics 2025 Mobil Benchmark özeti](https://gamedevreports.substack.com/p/gameanalytics-mobile-gaming-benchmarks)); bu yüzden **Perde ≈ 6 dk okuma** (en uzun 8,3 dk) olarak tasarlandı: bir oturumda 1 Perde + idle döngüsü. Türkçe sessiz okuma hızı eski çalışmalarda ≈ 143–148 sözcük/dk ([dergipark](https://dergipark.org.tr/en/download/article-file/460590)); planlama için 140–180 aralığı alındı, mobilde yavaş kabul edildi **[W/Ö]**.

### 3.4 Kapılama: hikâyeyi neye bağlıyoruz?

| Yöntem | Nasıl | Sorun | Karar |
|---|---|---|---|
| **A · Takvim mevsimi** (“Kısım X yalnız Y mevsiminde”) | Kısım mevsimi = oyun mevsimi | 9 Kısım ≈ 9 mevsim ≈ **1.512 sim. saat ≈ 378 gün**; “2 ay” hedefi çöker | Yalnız **isteğe bağlı** “Mevsimlik Seyir” modu |
| **B · Perde sayacı + sim-saat boşluğu** | Perde n açılır ⇔ Perde n−1 bitti **ve** son Perde’den beri ≥ `gap(n)` sim. saat geçti | Çok oynayan hızlı bitirir | **Varsayılan** |
| **C · Serbest Seyir** | Boşluk yok; yalnız Perde sırası | Hikâye idle’ı yutar | Post-game ve tekrar oynama |

**Varsayılan B’nin kuralları [Ö]:**

1. `unlock(n) = completed(n−1) ∧ simHoursSince(completedAt(n−1)) ≥ gap(n)`; `gap(n)` ∈ {0; 1,5; 2,5; 3; 3,5; 4} sim. saat (K1’de kısa — ilk 5 gün retention’ı için; sonra 4,0). Tam tablo: §12.
2. Boşluk dolmadan Perde **haritada işaretlenmez**; Defter’de “*Hagop seni bekliyor (≈ 2 sa sonra)*” gibi sıcak bir ipucu görünür — oyuncu *neden beklediğini* bilir (bekleme = hikâye içi mantık: yolculuk, hazırlık, haber).
3. **Perde sırası zorunlu, yan görev serbest.** Yan görevler kendi `avail` aralığında (Perde numarası) açılır; ana hikâyeyi **bekletmez**.
4. **Beceri kapısı** tek bir Perde’yi bekletebilir ama **toplam yükü {{VAL:skill_gate_h}} sim. saat** (%{{VAL:skill_gate_pct}}) — zanaat sınavı *çeşnidir*, duvar değil (V22).
5. **Kapı Yolu** (P43+): onarılmış pusulayla altı hana hikâye amaçlı “ışınlanma”; ekonomiyi **etkilemez**.
6. **Önceki bölüm özeti (recap):** oyuncu 7+ gün dönmezse Defter’de “Şimdiye dek” kartı çıkar (Xbox erişilebilirlik rehberi 109, Guild Wars 2 *Story Journal*: [Xbox](https://devdocs.xbox.com/gaming/accessibility/xbox-accessibility-guidelines/109), [GW2](https://wiki.guildwars2.com/wiki/Story_Journal)) **[W]**.

**“Hikâye mevsimi” neden takvimden bağımsız?** Her Kısım bir mevsim *tadı* taşır (Zemheri, Hıdırellez, Yayla Göçü, Bağ Bozumu…), ama bu bir **anlatı etiketidir**; oyun ekonomisinin takvimi değildir. Perde sahnesi kendi mevsim kaplamasıyla (kar/yaprak/çiçek) çizilir ve Defter’e **hikâye tarihi** (“Zemheri · üçüncü gece”) düşer; oyun takvimi (fiyatlar, mahsul) dokunulmadan kalır. Toplam hikâye ≈ {{VAL:sim_hours}} sa ≈ 10 *oyun günü* olduğundan, anlatının “aylar geçti” dediği yerler **zaman atlama cümlesiyle** yazılır (§17.4); bu, idle türlerinde (yolculuğun sıkıştırıldığı oyunlarda) yerleşik bir uzlaşmadır **[Ö]**. İstersen *Mevsimlik Seyir* modu (A) yavaş-yanan bir yıl-boyu deneyim sunar.

### 3.5 Premium ve hızlı oyuncu

- **Altın Mühür** çevrimdışı tavanı 24 sa → 24 × 0,60 = **14,4 sim. saat/gün** → hikâye ≈ **16–17 gün**. Bu bir *hızlandırıcı*dır; hikâye ödül olduğundan sorun değil, ama **gerçek-zaman tabanı** (örn. her Perde için en az 2 gerçek saat) isteğe bağlı bir freni olarak §19’da risk olarak listelenmiştir **[Ö]**.
- **7/24 açık sekme** (web): 24 sim. saat/gün → ≈ 10 gün. Kabul edilebilir.
- **Çok oynamak hikâyeyi bozmaz:** Perde’ler “kısa bekleme + sahne” olduğundan hızlı oyuncu sahneleri ardışık görür; *ifşa ritmi* korunur (her ifşadan önce ≥ 3 ipucu Perde’si vardır).

### 3.6 Bu zaman modelinin “mantık” testleri

| Soru | Cevap |
|---|---|
| “Boşluk 4 saat; ben 10 dakika oynadım, ne yapacağım?” | Çevrimdışı akış sim. saatini zaten işletir; bir sonraki oturumda Perde hazırdır. Boşta kalan oyuncu için **Sıcak** yan görevler ve idle döngüsü vardır. |
| “Hikâye bitti, oyun bitti mi?” | Hayır: P63 sonrası **Yankı** görevleri, Miras (prestij) döngüsü, ev/han kurma, DLC kancaları. |
| “Yeni bir DLC hikâyeyi bozmaz mı?” | Perde kimlikleri kararlıdır (`sp_NN_ad`); DLC kendi `dlc_*` kimliğiyle yan görev/Perde ekler (§18). |
