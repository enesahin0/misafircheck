<a id="s18"></a>
## 18. DLC ve devam kancaları — ana hikâye kapalı, dünya açık

> **Kısa karar.** (1) Dört tematik DLC paketi **projenin kanonundadır [P: `DUNYA-HIKAYE` §2]**; bu kitap onların *hikâye kancalarını* önerir **[Ö]** ve ana hikâyeyi **bozmaz**. (2) DUNYA-HIKAYE’nin yedinci bölgesi (Fırat & Güneydoğu) ana hikâyeye **girmez**; **Yedinci Kapı** devam kancasıdır (§2, N-6). (3) “200–300 saat” isteği *simüle saat* okunuşunda ana hikâyeyle zaten karşılanır (§3.3); ekran süresini gerçekten uzatmak isteniyorsa ana hikâyeyi büyütmek yerine **post-game ve DLC** önerilir (§3.3 uyarısı) **[Ö]**.

### 18.1 Üç ilke

1. **Ana hikâye kapalıdır.** DLC’siz oyuncu *eksiklik* hissetmez; kanca tek bir nesne ya da cümledir (“ocak bir an durdu”; pusulanın iğnesi), açık uçlu bir soru bırakmaz.
2. **DLC açıktır.** Yeni karakter, yeni mekân, yeni eşya taşır; temel hikâyenin bayraklarını **okur** (sonlara ve kararlara göre değişir) ama temel hikâyenin bayrağını **yazmaz** (aşağıda kural 1).
3. **Tür serbest, Kanunlar sabit.** Her DLC kendi türünü taşır (gotik folklor, gizem, soruşturma, mitolojik yeraltı); ama **Mühür Kanunları** (§5.3) ve ses kuralları (§17) geçerlidir. Bedel görünürlüğü (Kanun 5) her DLC’nin son seçiminde de ilkedir.

### 18.2 Beş paket — bir bakışta

*Veri: `dlc_kancalari.json` (betikle üretilmiştir). “Etiket” sütunu: **[P]** kanondan, **[Ö]** bu kitabın önerisi.*

{{GEN:dlc}}

### 18.3 Kanon ve kitap: kim ne söylüyor?

| Paket | Kanon konsepti **[P]** (DUNYA-HIKAYE §2) | Kitabın kancası **[Ö]** | Ana hikâyede ekilen yer |
|---|---|---|---|
| **Karadeniz’in Gölgesi** | Doğu Karadeniz (Trabzon, Zigana, Sisli Yayla); gotik folklor, vampir/*obur*; avcı ya da savaşsız lanet çözümü; 1 yeni evlenilebilir aday | *Obur*, Kara Kış’ın aç hayaleti; kefilsizlerin sığınağı | Kısım 3 (P15–P21) yan kolu; D06 sonucu |
| **Gökten Düşen: Kızıl Krater** | Yüksek Doğu Platosu (Van Gölü, Bazalt Geçidi); göktaşı, dünya dışı gizem; temel oyunda **hiç** uzay/yıldız eşyası yok | **Bağ yok (kasıtlı):** temel oyun “dünyasal madenler”le kalır; DLC yalnız “farklı bir mühür” dokunuşu ekler | — |
| **İstanbul’un Hayaleti** | İstanbul’un gece yüzü (Yerebatan, Galata Yeraltı, Haliç); soruşturma mekanikleri, 6 yeni NPC | **Alkarısı**’nın adı ve Bedesten mahzeni; D14 sonuna göre mahzenin sakinleri değişir | P38 (Alkarısı = “zorlu rızanın ruhu”), P62 sonrası |
| **Şahmaran’ın Bahçesi** | Çukurova ve Toros mağaraları (Tarsus, Gülek, Yeraltı Bahçesi); savaşsız diplomasi/şifa ya da zorla giriş | İlk ahdin yeri: Belkıs’ın mağarası; M1’in “ilk öğün” yeri; D07’ye göre giriş şartı | P23 (Şahmaran izi), P53 (şerbet; iz yeniden belirir) |
| **Yedinci Kapı** | — (7. bölge: Fırat & Güneydoğu **[P]**) | P62’de Kapı Taşı’nda çatlak; P63’te pusulanın iğnesi **güneydoğuya** kayar | P62 sonu (§16.4 Sahne 4), P63 |

> **Not — evlilik.** Kanon, Karadeniz DLC’sinde *1 yeni evlenilebilir aday* öngörür. Evlilik kuralları (karşı cinsiyet + `marriageable` + ilişki ≥ 90 + mülk) kodda sabittir; aday ve cinsiyet dengesi **açık kararlar** arasındadır (§19.2).

### 18.4 DLC yazım ve veri kuralları [Ö]

1. **Tek yönlü bağımlılık.** DLC temel oyunun bayraklarını *okur*; temel oyunun bayrağını *yazmaz*. Böylece temel oyunun “set edilen her bayrak okunur / okunan her bayrak set edilir” kuralları (V06, V07) DLC eklenince bozulmaz; DLC kendi bayraklarını `dlc_*` ön ekiyle taşır.
2. **Kimlikler.** Paket kimlikleri `dlc_*`; **63 `sp_` Perde ve zinciri sabit kalır** (V01, V04). DLC kendi birimlerini (yan görev, yan kol, gerekirse “DLC Perde’si”) **`dlc_<paket>_NN`** kimliğiyle ekler; bunlar ana Perde sırasına *girmez* (§3.6).
3. **Kapı mantığı.** DLC içeriği ana hikâyenin sırasını bekletmez; ilgili temel Perde *tamam* iken açılır (ör. İstanbul DLC’si P38 sonrası).
4. **Kadro bütçesi.** İsim bütçesi (§6.17, C17) DLC için ayrıca geçerlidir; DLC kadrosu 32 karta *eklenir*, mevcut kartların işlevini taşımaz.
5. **Kanon eşya kuralı.** DLC’ye özgü imza eşyaları **yalnız DLC’de** bulunur (kanon: *Gümüş Avcı Feneri*, *Sema Taşı Kolyesi*, *Sarnıç Feneri*, *Şahmaran’ın Zümrüt Pulu* …); temel oyundaki eşya/tarif tablosuna sızmaz. Kızıl Krater için **temel oyunda göktaşı/uzay anılmaz** (kanon kısıtı).
6. **Şema.** DLC içeriği §14.3’teki aynı şemalarla yazılır (`dialogues`, `quests`, `tr_*`); eşya/tarif şeması V35, metin kuralları §17 ve `lint_loc.py` DLC için de geçerlidir.
7. **Kancayı abartma.** Kanca ana hikâyede **tek cümle ya da tek nesne**dir; “DLC’yi satın al” imasıyla yazılmaz (hikâye güveni, §17.6).

### 18.5 Yedinci Kapı — devam kancası

**Ne ekilir?** P62’nin sonunda **Sahne 4 — Çatlak** (§16.4): mühürhane boşalırken pusulanın iğnesi, Sivas’ı gösterdikten sonra titrer ve **güneydoğuya** kayar; Sultan Hanı’ndaki Kapı Taşı’nın kenarında incecik bir çatlak uzamıştır. P63’te Hagop’un “ocak bir an durdu” sözü bunu doğrular ve epilog kareleri pusulanın yeniden dönen iğnesiyle biter (§7, P63 kartı).

**Ne ekilmez?** Yedinci bir Kefil, yedinci bir Parça ya da *kötü bir güç*. Ana hikâye *kapalıdır*: Konsey çözülmüş, ahit bitmiş ya da yeniden yazılmıştır; çatlak yalnız “*yazıların hâlâ okunmayı beklediği başka bir yer*” der **[Ö]**.

**Yedinci değer.** Altı Kapı altı değeri taşır (Söz, Emek, Rıza, Sır, Vakit, Kefalet; §13.15). Yedincinin adı **bilinçli olarak konmadı**; aday adlar **[Ö]**: *Af*, *Karşılık*. (“Miras” adı oyunun prestij sistemiyle çakışır; kullanılmaz.) Seçim, DLC’yi yazan kişiye aittir ve açık karar olarak listelenir (§19.1).

### 18.6 Post-game: DLC dışı içerik

| Kaynak | Ne | Nerede |
|---|---|---|
| **Yankı görevleri** | Karar sonrası, seçilen yolun bedelini ve armağanını sürdürür | §9 (tip C), S04 §4.3 (Antimatter Dimensions) |
| **Kefil Defteri** | Altı Kefil’in ilişki ve armağan defteri | §10 |
| **Serbest Seyir** | Boşluksuz (gap = 0) hikâye okuması; tekrar oynama | §3.4 (yöntem C) |
| **Mevsimlik Seyir** | Kısım mevsimi = oyun mevsimi; ≈ 378 gün (isteğe bağlı mod) | §3.4 (yöntem A) |
| **Miras (prestij)** | Hikâye sonrası ★ ve unvan; **Miras Mührü** önerisi | §11, §19.1 |

> **Dürüst sınır.** DLC kancaları **tasarım önerisidir**; hiçbir DLC için Perde, diyalog ya da eşya verisi *yazılmamıştır*. Kitabın verdiği şey, ana hikâyede *nerede kanca ekileceği* ve DLC’lerin *hangi kuralla* bağlanacağıdır.
