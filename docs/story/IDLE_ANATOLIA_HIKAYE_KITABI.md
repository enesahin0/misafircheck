# Idle Anatolia — Hikâye Kitabı: *Kervanın Gölgesi — Altı Şehir, Bir Mühür*

> **Hikâye kitabı + entegrasyon paketi (v1.0)** · Hazırlanma tarihi: 10 Aralık 2026 · Temel alınan paket: `IDLE_ANATOLIA_DRIVE_PAKETI` (sürüm `0.2.0-alpha`, GDD v2.2) · Önceki çalışma: `docs/IDLE_ANATOLIA_ARASTIRMA_RAPORU.md` (bu kitapta **“Araştırma Raporu”** diye anılır)
>
> **Bu dosyayla birlikte gelenler:** `docs/story/data/` (oyuna alınabilir JSON paketi: 63 Perde kataloğu, kararlar, bayrak/ipucu/tohum sözlükleri, yan görevler, sonlar, mektuplar, dikey dilim ve ana hikâye diyalogları, Türkçe metin anahtarları) · `docs/story/diyaloglar/` (ana diyalogların okunabilir dökümü) · `docs/story/tanitim/` (tek sayfa PDF ve karakter kartları) · `docs/story/data/canon/` (doğrulama için kullanılan kanon anlık görüntüsü) · `docs/story/calc/` (bu kitaptaki bütün sayıları ve kimlikleri üreten/denetleyen betikler) · `docs/story/README.md`.
>
> **Bu belge ne için?** Oyunun ana hikâyesini **baştan sona** — dünya, mantık, kadro, 63 sahnelik iskelet, kararlar, yan görevler, sonlar, tempo — kurmak ve bunu başka bir projeye (oyunu geliştirdiğiniz kod tabanına) **doğrudan alabileceğiniz** biçimde vermek için. Bu oturumda oyuna **kod yazılmadı**; paket okundu, hikâye tasarlandı, tasarım **betiklerle** tutarlılık için denetlendi ve web'de araştırıldı.

---

## İçindekiler

- **[0. Bu belge nasıl okunur?](#s0)**
  0.1 Kanıt etiketleri · 0.2 Okuma yolları · 0.3 Terimler (hızlı sözlük) · 0.4 Dosya paketi · 0.5 Bu kitabın dürüst sınırları (kısa)
- **[1. Yönetici özeti — hikâye şu an nasıl, ne öneriyorum?](#s1)**
  1.1 “Şu an bu projenin hikâyesini nasıl görüyorsun?” — kısa cevap · 1.2 Önerim: “Kervanın Gölgesi”ni baştan sona kurmak · 1.3 Sayılarla kitap · 1.4 Bu kitabın verdiği beş büyük tasarım kararı · 1.5 Senden beklenen kararlar (öncelik sırasıyla) · 1.6 İlk hafta (özet — ayrıntı §14.10)
- **[2. Mevcut hikâyenin dürüst denetimi](#s2)**
  2.1 Hikâye üç ayrı yerde, üç ayrı biçimde yaşıyor [P] · 2.2 Bugünkü 16 adım — tek tabloda [P] · 2.3 Gerçekten iyi olan şeyler (korunacak) · 2.4 Kırık olanlar · 2.5 Korunan / genişletilen / değiştirilen
- **[3. Hedefler ve zaman modeli — “200–300 saat” ile “günde 20–30 dk, 2 ay” nasıl aynı anda doğru olur?](#s3)**
  3.1 İstenen (senin cümlelerinle) ve kitabın karşılığı · 3.2 Üç farklı “saat” vardır — hepsi birbirinden farklı [P] · 3.3 Uzlaşma: “saat” = simüle saat (bulgu N-2) · 3.4 Kapılama: hikâyeyi neye bağlıyoruz? · 3.5 Premium ve hızlı oyuncu · 3.6 Bu zaman modelinin “mantık” testleri
- **[4. Araştırma ve esin haritası — neye baktık, neyi aldık, neyi almadık](#s4)**
  4.1 Senaryo yapısı çerçeveleri · 4.2 Seçim tabanlı anlatı kalıpları (mühendis için) · 4.3 Oyun anlatı kıyasları — ne öğrendik, nerede kullandık · 4.4 Anadolu kültürü ve tarihi — esin ve kurmacaya dönüşüm · 4.5 Edebî esin haritası — “5–10 kitabın karışımı” (kopyalamadan) · 4.6 Kopya kontrol listesi (şeffaflık) · 4.7 Karakter, diyalog ve sahne yazımı araştırması (ek tur) — *karakterler hikâyeyle birlikte kurulur* · 4.8 Bu turdan çıkan on iki yazım kuralı
- **[5. Çekirdek hikâye: *Kervanın Gölgesi — Altı Şehir, Bir Mühür*](#s5)**
  5.1 Tür, ton, premise · 5.2 Tema, yalanlar ve “ahlâkî argüman” · 5.3 Mühür Kanunları — kurallı büyü sistemi [Ö] · 5.4 Geçmiş: Kara Kış ve uyku ekonomisi (kronoloji) · 5.5 Altı Kapı — Parça, kilit, Kefil, Konsey yüzü · 5.6 Yapı: Story Circle × Kısım × Perde · 5.7 Adlandırma kuralı: “Konsey” P24’e kadar *yok* · 5.8 Karşı güç: Konsey’in en güçlü savunması (steelman) [Ö]
- **[6. Kadro, yaylar ve ses kartları](#s6)**
  6.1 Oyuncu — Gezgin · 6.2 Kadro tablosu (30 kişi) · 6.3 Yaylar ve ses kartları · 6.4 Uyuyanlar — hikâyenin görünmez kadrosu · 6.5 Presence override ve kimlik uyumsuzlukları [P] · 6.6 İlişki ağı (kim kime bağlı) · 6.7 Karakterler önce mi, hikâye önce mi? — karar ve çalışma sırası · 6.8 Kart anatomisi — her karakter aynı alanlarla yazılır · 6.9 Cevap matrisi — Truby’ci karakter ağı · 6.10 Katman A kartları (14 kart) · 6.11 Katman B, C kartları ve Hızır (18 kart) · 6.12 Düetler — NPC ↔ NPC çatışmaları (21 çift) · 6.13 Varlık matrisi ve uzak varlık kanalları · 6.14 Diyalog kipleri — ikili, tanık, topluluk, solo, koro · 6.15 Kilit sahne kartları — hangi Perde hangi kipte yazılır (66 kart) · 6.16 Ses ayrımı — imza, yasak, örnek · 6.17 Yeni karakter ekleme kuralı ve isim bütçesi · 6.18 Karakter katmanının doğrulaması ve sınırları
- **[7. Ana senaryo — 9 Kısım, 63 Perde](#s7)**
  7.0 Kartı nasıl okursun? · 7.1 Dokuz Kısım bir bakışta · 7.1.1 Dramatik sorular zinciri · 7.2 Kısım 1 — Zemheri (Sivas) · P01–P07 · 7.3 Kısım 2 — Hıdırellez (İç Anadolu) · P08–P14 · 7.4 Kısım 3 — Yayla Göçü (Karadeniz) · P15–P21 · 7.5 Kısım 4 — Bağ Bozumu (Akdeniz) · P22–P28 · 7.6 Kısım 5 — Ocak Geceleri (Ege) · P29–P35 · 7.7 Kısım 6 — Kapalıçarşı (Marmara) · P36–P42 · 7.8 Kısım 7 — Dönüş (İç Anadolu / Göreme) · P43–P49 · 7.9 Kısım 8 — Altı Kefil (Sivas → altı bölge) · P50–P56 · 7.10 Kısım 9 — Büyük Muhakeme (Marmara) · P57–P63
- **[8. Kararlar, ifşalar, ipuçları, tohumlar, bayraklar](#s8)**
  8.1 Kalıcı kararlar (D01–D15) · 8.2 Karar soruları (oyuncuya sorulan cümleler) · 8.3 İfşalar (R1–R12) ve Üç İpucu Kuralı · 8.4 Tohum defteri (Foreshadow → Payoff) · 8.5 İpuçları (60) ve kipleri · 8.6 Bayrak sözlüğü (146 bayrak)
- **[9. Yan görev ağı (42 görev, 8 tip)](#s9)**
  9.1 Üç bağlılık düzeyi · 9.2 Sekiz tip · 9.3 Yan görev modeli (E-05’in çözümü) · 9.4 Tüm yan görevler (42) · 9.5 Yan görev yazım kuralları
- **[10. İlişki yayları ve evlilik uyumu](#s10)**
  10.1 Aşama sistemi: “Kalp 30 / 60 / 90” · 10.2 Altı yay — bir bakışta · 10.3 Yay kartları · 10.4 Kefillerle ilişki bütçesi · 10.5 Evlilik uyumu — denetim · 10.6 Hikâyeye dönüş: ilişkinin *işe yaradığı* yerler
- **[11. Sonlar, Büyük Muhakeme ve Hızır](#s11)**
  11.1 Dört son (A / B / C–C2 / D) · 11.2 Güçlü / kırılgan biçimler ve arketip simülasyonu · 11.3 Büyük Muhakeme — yapı ve tanık ağırlığı (W) · 11.4 Hızır — dört iz ve gizli son · 11.5 Epilog (P63) — bölge dilimleri
- **[12. Tempo, ekonomi ve beceri kapıları](#s12)**
  12.1 Perde çizelgesi (63 satır) · 12.2 Metin hacmi ve yazım bütçesi · 12.3 Beceri kapıları (altı kilit) — hikâye *beklemez* · 12.4 Hikâye ve idle oyun: bir günün 25 dakikası · 12.5 Ödüller ve ekonomi · 12.6 Eşya yükü ve yeni eşyalar (E-01 düzeltmesi) · 12.7 Hız kalibrasyonu (tek sabit)
- **[13. Mantık SSS — “Peki ama neden?” sorularının cevapları](#s13)**
  13.1 Murad neden işi tek başına bitirmedi? Neden mektup, neden gelmiyor? · 13.2 Kefil Sofrası (P56) ahdi bitirdiyse neden hâlâ Kadim Mühür (P62) gerekiyor? — *şart* ile *biçim* · 13.3 Ahit neden süresiz yazıldı? Zümrüt neden onu kendisi bozamıyor? · 13.4 Bir şeyi kaçırırsam ya da yanlış seçersem hikâye kilitlenir mi? — telafi ve soft-lock güvenceleri · 13.5 Uyuyanlar yaşlanır mı? Uyanınca ne olur? · 13.6 Murad nasıl hâlâ yaşıyor? “Ömrü Zehra’nın uykusuna bağlı” ne demek? · 13.7 Üç Damga Sigortası nasıl çalışıyor, neden “kötü”? (Kanun 3’ün sömürüsü) · 13.8 Murad neden *seni* seçti? · 13.9 Mektup taşıyıcı mantığı — kim, nerede, neden *o* kişi? · 13.10 Sahte mektuplar (F1, F2) kimin işi, neden, nasıl anlaşılır? · 13.11 Konsey neden oyuncuyu öldürmüyor ya da yakalamıyor? · 13.12 Savaşı kaybedersem ne olur? · 13.13 Kapaktaki “Kimseye güvenme” neden yarım? · 13.14 Hızır neden konuşmuyor? Mucize neden yok? · 13.15 Neden altı Kapı, altı değer? Neden 9 Kısım × 7 Perde = 63? · 13.16 İdle oyunda hikâye neden sıralı? Çevrimdışıyken hikâye ilerler mi? · 13.17 “Hikâye mevsimi” takvim mevsimiyle çelişmiyor mu? · 13.18 Eski kayıtlar ne olur? · 13.19 Matteo, Zümrüt ve Karakaş neden geç “yüz” buluyor? · 13.20 Kerem hain mi? Neden af (D15) mümkün? · 13.21 Karakaş neden Zümrüt’e bağlı? P59’da dönmesi inandırıcı mı? · 13.22 Murad’ı affetmek (ya da etmemek) ne değiştirir? · 13.23 Zümrüt’ün ortaklık teklifi (D10) gerçek mi, tuzak mı? · 13.24 Kadim Mühür neden kimseye bırakılmıyor? · 13.25 Yan görevleri hiç yapmazsam ana hikâye bozulur mu? · 13.26 “Yabancı” karakterler klişe olmuyor mu?
- **[14. Entegrasyon rehberi — kitaptan çalışan oyuna](#s14)**
  14.1 Yaklaşım — veri-ilk, üç katman, dilim dilim · 14.2 Motor değişiklikleri — asgari liste · 14.3 Veri dosyaları ve şemaları · 14.4 Şema uzantıları (VERI-SEMALARI’na) · 14.5 Bir Perde’nin ömrü — P02 “Mühürlü Zarf” uçtan uca · 14.6 NPC tepkisi, damlalar ve kapalı koşul sözlüğü · 14.7 Yerelleştirme, Defter ve Seyahatname · 14.8 Kayıt göçü — eski kayıttan yeni kayda · 14.9 Doğrulama ve test planı · 14.10 İş paketleri ve ilk hafta
- **[15. Dikey dilim — P1–P3 ve bir yan görev, tam diyalogla](#s15)**
  15.1 Dilim neye yarar? · 15.2 Kapsam · 15.3 Gösterim ve biçim · 15.4 Tam diyaloglar · 15.5 Dilimin doğrulaması · 15.6 Dilimden çıkan yazım kalıpları (şablon olarak kullanın)
- **[16. Örnek metinler: kilit sahneler, mektuplar, masallar ve damlalar](#s16)**
  16.1 P07 · Han Gecesi: İlk Söz (kefalet töreni) — Kısım 1’in kapanışı · 16.2 P32 · Büyük Koğuş (orta nokta: hakikat) · 16.3 P41 · Gölge’nin Yüzü (yüzleşme ve karar D15) · 16.4 P62 · Kadim Mühür (final seçimi, D14 `act3_kadim_muhur`) · 16.5 Murad’ın mektupları (L1–L9) · 16.6 Sahte mektuplar (F1, F2) ve “nasıl anlaşılır” · 16.7 Üç masal (M1–M3) · 16.8 Oyuncuya gösterilen “belge” metinleri · 16.9 Anlatı damlası örnekleri (12) — çevrimdışı/boşta anlar için · 16.10 Yazım kontrol listesi (bu bölümdeki metinler için)
- **[17. Yazım sistemi — senaryo, hikâye ve diyalog nasıl yazılır?](#s17)**
  17.0 On iki hile — bir bakışta · 17.1 Ses kuralları — kim, nasıl konuşur, kimin adı yazılır · 17.2 Ton etiketli ve özellik kapılı seçenekler · 17.3 Türkçe senaryo biçimi ve Perde yazımı: “bilgi + duygu + seçenek” · 17.4 Zaman atlama cümlesi — “aylar geçti” nasıl yazılır? · 17.5 Satır bölme kuralları — metinden JSON düğümlerine · 17.6 Ak damga / kızıl damga — görsel motif ve “bedeli göstererek seç” dili · 17.7 Bark / damla yöntemi — çok yaz, az bırak · 17.8 Alt metin ve sahne amacı · 17.9 Yerelleştirme dostu yazım (K11) · 17.10 Atölye süreci — yazım hattı · 17.11 Yazar kontrol listesi
- **[18. DLC ve devam kancaları — ana hikâye kapalı, dünya açık](#s18)**
  18.1 Üç ilke · 18.2 Beş paket — bir bakışta · 18.3 Kanon ve kitap: kim ne söylüyor? · 18.4 DLC yazım ve veri kuralları [Ö] · 18.5 Yedinci Kapı — devam kancası · 18.6 Post-game: DLC dışı içerik
- **[19. Açık kararlar, riskler ve cevapsız sorular](#s19)**
  19.1 Kullanıcıya bırakılan kararlar — kanonla çakışan ya da kanonda olmayan · 19.2 Romantizm, evlilik ve Mehmet / Ayşe · 19.3 Kültürel duyarlılık ve yerel okuma · 19.4 Risk tablosu · 19.5 Cevapsız sorular · 19.6 Karar sırası önerisi
- **[20. Kaynakça ve dürüst sınırlar](#s20)**
  20.1 Üç kanıt katmanı ve sınırları · 20.2 Ne yapıldı, ne yapılmadı · 20.3 Doğrulayıcıların kapsamı — ne ölçer, ne ölçmez · 20.3.1 Doğrulanamayan ya da kaynak bulunamayan yerler [?] · 20.4 Kaynak güven katmanları · 20.5 Kaynak listesi (bu kitapta geçen 222 dış bağlantı) · 20.6 Kaynak kullanım ilkeleri
- **[21. Ekler: dosyalar, betikler, şemalar, kodlar](#s21)**
  21.1 Dosya ağacı · 21.2 Betik zinciri — sırayla · 21.3 Veri şemaları — alan özetleri · 21.4 Kod ve kısaltma sözlüğü · 21.5 Parçalardan kitaba — yeniden üretim ve değişiklik notu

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
| **Perde** | Ana hikâyenin tek bir oynanabilir birimi (≈ 5–8 dk okuma, tek düğüm, 1 karar/ipucu/ifşa vuruşu). Toplam **63**. Kod kimliği `sp_NN_ad`. | §7 |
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
| **Karakter kartı** | Bir kişinin tüm yazım alanları (isteme, ihtiyaç, yalan, yara, taktik, ses imzası…); 32 kart. | §6.8 |
| **Düet** | İki NPC arasındaki, oyuncudan *bağımsız* çatışma çifti (21 adet). | §6.12 |
| **Kanal (uzak varlık)** | Bir kişi sahnede yokken hikâyede *var olma* yolu: mektup, söylenti, iz, Han Köşesi… (66 adet). | §6.13 |
| **Kip** | Diyalogun biçimi: ikili, tanık, topluluk, solo (iç/belge/mono), koro — toplam 7. | §6.14 |
| **Han Köşesi** | Altı kez (P14, 21, 28, 35, 42, 49) açılan, dönen kadronun kendi aralarında konuştuğu kısa sahne. | §6.13, §14.2.6 |

### 0.4 Dosya paketi

| Dosya | İçerik |
|---|---|
| `docs/story/IDLE_ANATOLIA_HIKAYE_KITABI.md` | bu kitap |
| `docs/story/data/perde_catalog.json` | 63 Perde: bölge, düğüm, kişiler, kapı, ödül, karar, set/okuma bayrakları |
| `docs/story/data/kader_kararlari.json`, `ifsalar.json`, `ipuclari.json`, `foreshadow_defteri.json`, `bayrak_sozlugu.json` | karar, ifşa, ipucu, tohum, bayrak sözlükleri |
| `docs/story/data/yan_gorevler.json`, `iliski_yaylari.json`, `sonlar.json`, `muhakeme_taniklari.json`, `mektuplar.json`, `miths.json` | yan görev ağı, ilişki yayları, sonlar, duruşma, mektup, masal |
| `docs/story/data/dialogues_vs.json` (+ `dialogues_vs_compat.json`), `quests_vs.json`, `tr_dialogue_vs.json`, `tr_story.json` | dikey dilim diyalogları (VERI-SEMALARI uyumlu), görev, metin anahtarları |
| `docs/story/data/dialogues_ana.json` (+ `dialogues_ana_compat.json`), `tr_dialogue_ana.json` | ana hikâye diyalogları P04–P63 — **taslak** (60 diyalog, 3399 düğüm, 4321 metin anahtarı); aynı biçim |
| `docs/story/diyaloglar/K1_… … K9_….md` | ana diyalogların **okunabilir dökümü** (Kısım başına bir dosya; betik üretir, elle düzenlenmez) |
| `docs/story/tanitim/` | hikâyeyi bilmeyen birine: tek sayfa PDF, karakter kartları (PDF + Markdown) ve bunları üreten kaynaklar (`tanitim/README.md`) |
| `docs/story/data/karakter_kitabi.json` | **Karakter Kitabı**: 32 kart, 21 düet, 66 kanal, 66 sahne kartı, 7 diyalog kipi (yazım hattı verisi; oyuna girmez) |
| `docs/story/data/canon_secenekler.json`, `migration_states.json` | 9 kanon seçeneğinin kitap karşılığı ve ödülü (N-8); 17 kanon indeksinin göç sonucu (§14.8) |
| `docs/story/data/npcs_additions.json`, `eklenen_esyalar.json`, `eklenen_tarifler.json`, `migration_map.json`, `tempo_cizelgesi.json`, `arketip_simulasyonu.json`, `dlc_kancalari.json`, `alti_kapi.json`, `kisim_catalog.json` | kadro eklemeleri, yeni eşya/tarif, st_* göçü, tempo, simülasyon, DLC, kapı/kısım |
| `docs/story/calc/` | `build_story.py` (35 denetim), `build_dialogue.py` (13 denetim; `ana` kipinde 26 denetim), `build_char.py` (20 denetim), `verify_ids.py`, `assemble_story.py`, `verify_book.py` (+ kendi sınaması `mut_book.py`); veri kaynakları `sd_*.py` (ana diyaloglar: `sd_dlg_k1.py … sd_dlg_k9.py`) |

### 0.5 Bu kitabın dürüst sınırları (kısa)

1. Uygulama **derlenmedi / çalıştırılmadı**; hiçbir şey **oynanmadı**. Motor davranışı kod okumayla çıkarıldı **[P]**. Ayrıntı: §20.
2. 63 Perde’nin **hepsinin diyaloğu taslak olarak yazıldı**: P01–P03 dikey dilim (126 düğüm, ≈ 1760 sözcük) ve P04–P63 (60 diyalog, 3399 düğüm, ≈ 53.243 sözcük; tüm dallar dahil). Hepsi yalnız **betik denetimlerinden** geçti (ana diyaloglarda 26 denetim: yapı, kimlik ve bayrak tutarlılığı, ton dağılımı, yasak sözler…); **hiçbir insan okumadı, hiçbiri oynanmadı** — betikler metnin *iyi yazılıp yazılmadığını* ölçmez (§15, §17.10). 37 yeni yan görev kartından 1 tanesinin diyaloğu yazıldı (2 diyalog); kalan 36 için kart + yazım rehberi vardır. 60 ipucu satırı, 11 mektubun JSON metni, damlalar ve reaktif selamlamalar yazılmadı (§14.7.1). Dört kilit sahne ve dokuz mektup *örnek metin* olarak §16’dadır.
3. Web kaynaklarının çoğu ansiklopedik/akademik özet ya da blogdur; arama özetleri okundu, kaynakların tam metni tek tek incelenmedi (§20).
4. Sayılar (süre, sözcük, bayrak sayısı vb.) **tasarım hedefidir**, ölçüm değildir; bir oyuncu testiyle doğrulanması gerekir.

<a id="s1"></a>
## 1. Yönetici özeti — hikâye şu an nasıl, ne öneriyorum?

### 1.1 “Şu an bu projenin hikâyesini nasıl görüyorsun?” — kısa cevap

**İyi bir kanca ve iskelet var; ama hikâye henüz bir hikâye değil, bir *bölge açma görev zinciri*.** [P]

| Elimizde olan [P] | Ne anlama geliyor |
|---|---|
| Başlık *“Kervanın Gölgesi: Altı Şehir, Bir Mühür”*, kırık pirinç pusula kapağı ve not: *“Altı şehir, bir mühür. Kimseye güvenme. Pusula dönmeye başladığında yola çık.”* | **Çok güçlü bir kanca** — dokunulmayacak; kitap bu cümleyi *tamamlar* (§5.5) |
| 6 bölüm, **16 adım** (`st_1…st_16`), her bölüm bir bölgeyi açıyor; toplam ödül **3935 akçe** | Hikâye = ilerleme kapısı; iyi fikir, ama kapı ucuz (E-08) |
| **3 kalıcı karar** (Bozkır Geçidi, Galata Loncası, Kadim Mühür) → 3 son | Kararlar *pasif bonus menüsü* (E-03); son = istatistik seçimi |
| Büyük sürpriz: **Murad ölmemiş, kendi ölümünü sahnelemiş** | Doğru yönde, ama *neden* tek cümle ve finalde; mantık kurulmamış |
| Ana diyalog ≈ **770 sözcük**; tasarım belgesi (~1.300) oyundan zengin | Karakter sesi/ilişki dokusu taşıyacak hacim yok (E-06) |

**Asıl eksikler (özet; ayrıntı §2):**

1. **Tema/ahlâkî argüman yok.** Düşman “Kızıl Mühür Konseyi” *tekel isteyen gizli örgüt* — oyuncuyu düşündürecek bir **soru** taşımıyor.
2. **Mantık boşlukları.** Mühür parçaları ne yapar, neden altı, neden hanlarda, Murad neden kaçtı, Konsey’i güçlü kılan nedir — hiçbiri kurallı bir sisteme bağlı değil.
3. **Süre.** Hikâye *yolculuğa* bağlı: E-01 düzelse bile ilk **1–3 günde** biter (E-08). Senin hedefin ise **≈ 2 ay (günde 20–30 dk)** veya **200–300 saat**.
4. **Yan görevlerle bağ yok.** 5 kanon yan görev “getir-götür”; ana hikâye onlara hiç bakmıyor.
5. **Teknik tuzaklar:** **soft-lock** (`item_tunc_kulce` tanımsız, E-01), hikâye ilerlemesi liste *indeksi* (E-07), **iki NPC kimliği tutarsız** (N-1: `npc_kervanci_mehmet`/`npc_kaptan_eleni` ≠ `npc_mehmet`/`npc_eleni`).

### 1.2 Önerim: “Kervanın Gölgesi”ni baştan sona kurmak

> **Logline [Ö].** *Üç yıl önce ölmüş sanılan usta Murad’ın pusulası yeniden dönünce, bir zanaatkâr altı şehirde altı **Kefil**’in güvenini bedelini göstererek kazanmak zorunda kalır; çünkü yüz binlerce insanı uyutan eski bir **ahdi** kimse bitiremez, ve onu “sigortaya” çeviren bir düzen güveni satıyordur.*

- **Tema [Ö]:** *Güven garanti edilemez; yalnız **bedeli paylaşılarak** verilebilir. Güveni sigortalayan ya da tekele alan düzen güveni öldürür.*
- **Oyuncu yalanı:** “Kimseye güvenmeyen kimseden zarar görmez.” **Hakikat:** “Güven garanti edilemez; bedelini bilerek verilir.” Pusula kapağındaki söz bu yüzden iki parçalıdır: **“Kimseye güvenme — bedelini bilmeden.”** (ikinci yarı P46’da ortaya çıkar).
- **Kurallı büyü:** *Mühür Kanunları* (5 kural, §5.3): Rıza, Kefil, Karşılıklılık, Süre, Bedel görünürlüğü. Kefil, ahit bozulursa **uyur** — yani “uyku hastalığı” bir salgın değil, *bozulan ahitlerin faturası*.
- **Düşman:** *Kızıl Mühür Konseyi* kötü niyetli değil, **iyi niyetle başlayıp ölçeklenen bir düzen**dir; kurucusu Zümrüt’ün **çizim hatası** (“bütün aç doyana dek” = *süresiz*) yüzünden kızı Nare’yle birlikte altı kefil 24 yıldır uyur. Düşman, bir kişinin kötülüğü değil, **hatayı kabul edememek ve onu işe çevirmek**tir.
- **Yapı:** **9 Kısım × 7 Perde = 63 Perde**; her Kısım bir bölge + bir mevsim + bir şenlik; 6 **Kapı** (zanaat sınavı + Kefil + Parça), ortada **Büyük Koğuş** (P32), dipte **Rehine** (P42), dönüşte **Murad** (P44), sonda **Büyük Muhakeme** (P57–P62).
- **Sonlar:** A *Altı Ahit* · B *Altın Kervan* · C *Uyuyan Bekçi* (C2 *Murad’ın Fedası*) · **D (gizli) *Üç Gün Kanunu***; her biri **görünür bir bedel** taşır.

### 1.3 Sayılarla kitap

| Ölçü | Değer | Not |
|---|---|---|
| Kısım / Perde | **9 / 63** | 9 × 7 |
| Ana hikâye sözcük bütçesi | **55.200** | hedef; ≈ 6,0 dk/Perde okuma |
| Hikâye süresi (simüle) | **236,5 saat** | 200–300 sa aralığında [P: hedefin kendisi] |
| Gündelik oyuncu (günde 1 oturum, 25 dk) | **≈ 59 gün** | N-2: ≈ 4,0 simüle sa/gün |
| Düzenli (2 oturum) / Hevesli (3 oturum) | ≈ 31 / ≈ 21 gün | |
| Kalıcı karar | **15** (3 kanon) | 15 karar anahtarı |
| İfşa / ipucu / tohum | **12 / 60 / 68** | her ifşa için ≥ 3 ipucu, ≥ 2 kip |
| Yan görev | **42** | 5 kanon + 37 yeni; 8 tip |
| Bayrak | **146** | hepsi bir yerde set ve okunuyor |
| Mektup / sahte mektup / masal | **9 / 2 / 3** | taşıyıcı mantığı §13 |
| Yeni NPC / eşya / tarif | **15 / 13 / 4** | kanon kimlikleri korunur |
| Beceri kapısı yükü | **≈ 4,00 sim. saat** (%1,7) | zanaat kapısı hikâyeyi *bekletmez*, çeşnilendirir |
| Dikey dilim (tam diyalog) | **126 düğüm, ≈ 1760 sözcük** | P1–P3 + bir yan görevin iki diyaloğu; 13 denetim yeşil |
| Ana diyaloglar P04–P63 (**taslak**) | **3399 düğüm, ≈ 53.243 sözcük** | 60 diyalog, 888 seçenek; 26 betik denetimi yeşil — **hiçbir insan okumadı** (§15, §20) |
| Karakter Kitabı | **32 kart · 21 düet · 66 kanal · 66 sahne kartı** | 7 diyalog kipi; 20 denetim yeşil (§6.7–§6.18) |

> **Önemli not (süre):** “200–300 saat” bu oyunda **simüle oyun saatidir**, duvar saati değil (N-2, §3). Takvim, ekran kapalıyken *çevrimdışı ilerleme* (≤ 6 sa × 0,60 hız) ile akar; günde 25 dakikalık bir oturum yaklaşık **4 simüle saat** getirir. Bu yüzden hikâye **takvim mevsimine değil, Perde sayacına ve “son Perde’den beri geçen simüle saat” kapısına** bağlanır (§3.5).

### 1.4 Bu kitabın verdiği beş büyük tasarım kararı

1. **Hikâye bir kapı değil, ödüldür.** İdle döngüsü hikâyeyi beklemez; oyuncu sahneyi “alır”. Perde’ler *Perde sayacı + simüle saat boşluğu* ile açılır (§3.5, §12).
2. **Tek mantık, çok yüzey.** Her olay beş kuraldan (Mühür Kanunları) türer; yan görev, düşman, tılsım, son aynı kuralları paylaşır (§5.3, §13).
3. **Adil gizem.** 12 ifşanın her biri ≥ 3 ipucu, ≥ 2 farklı kip (nesne/belge/diyalog/gözlem/duyusal/yer) ile hazırlanır (*Three Clue Rule*, §8.5); tohum defteri (68) her ayrıntının karşılığını garanti eder (§8.4).
4. **Seçimin bedeli görünür.** “Ak damga” hem büyü kuralı hem arayüz dilidir: oyuncu *bedeli göstererek* seçer; bedeli gizleyen seçim hikâyede cezalanır (§5.3, §17.6).
5. **Kanon korunur, genişler.** 16 kanon adım → 17 Perde (adım ve seçenek ödülleri birebir, validator V14–V16 ve V34); 3 kanon karar korunur (D01, D09, D14); 4. gizli son ve 12 yeni karar eklenir (§8.1, §14.8).

### 1.5 Senden beklenen kararlar (öncelik sırasıyla)

| # | Karar | Önerim | Neden |
|---|---|---|---|
| 1 | **Hikâye kapı modu:** Perde sayacı + sim-saat (öneri) mi, takvim mevsimi mi? | **Perde + sim-saat**; isteğe bağlı *Mevsim Senkronu* modu | Takvim sim. saniyedir; günde 25 dk’da mevsim ≈ 8 günde bir değişir (§3.3) |
| 2 | **★ çelişkisi (E-09):** sonlar +10★ veriyor; GDD “★ başka yolla kazanılmaz” | Sonlardan ★ çıkar; **“Miras Mührü”** unvanı + ilk Miras’ta küçük ★ bonusu | GDD kırmızı çizgisi korunur (§19.1) |
| 3 | **Romantik kapsam:** 8 mi 12 mi evlilik adayı, aynı cinsiyet? | Hikâyede **6 yoldaşın yayı** (3 K / 3 E); evlilik kodu şimdilik karşı cinsiyet | 36 sahne ≈ 9–11 bin sözcük (§10) |
| 4 | **Bölge sayısı:** 6 (veri) mı 7 (DUNYA-HIKAYE) mi? | Ana hikâye **6**; 7. bölge = **Yedinci Kapı** devam kancası (DLC) | Hikâye “Altı Şehir” (§18) |
| 5 | **Hızır:** konuşmayan cameo (öneri) mi, tam karakter mi? | **Konuşmayan, 4 iz** | “Kurtarıcı” klişesinden kaçınır (§11.4) |
| 6 | **Özellik modeli:** 3 eksen (alignment) mi 4 özellik (+Hikmet) mi? | **4**; VERI-SEMALARI’na `wisdom` ekle | Kod 4 özellik tutuyor (E-02, §14.4) |

Tüm açık sorular ve riskler: **§19**.

### 1.6 İlk hafta (özet — ayrıntı §14.10)

1. **E-01’i kapat** (`item_tunc_kulce` + `rec_tunc_kulce`) ve “sıfırdan başla → bitir” testini kur (Araştırma Raporu T28).
2. **Kimlik uyumsuzluklarını düzelt** (N-1: `npc_mehmet`/`npc_eleni` + bölge/düğüm).
3. **Hikâye ilerlemesini kimliğe taşı** (E-07): `completedPerdeIds` + `activePerdeId`; `st_*` → `sp_*` göçü (§14.8).
4. **Veri paketini içe al**: `perde_catalog.json`, sözlükler, `tr_story.json`.
5. **Dikey dilimi çalıştır**: P1–P3 (`dialogues_vs.json`) — oyun içinde ilk 12 dakikayı oynat.
6. P04–P63 diyalogları **taslak olarak yazıldı** (`dialogues_ana.json`; okunabilir döküm: `diyaloglar/`). **Önce bir insan okusun** (ses, ton, sızıntı, tutarlılık); yan görevlerin kalanını **§17 ses rehberi** ve §7 kartlarıyla yazdır; her Kısım sonunda lint (§14.9).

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

| # | Adım | Bölüm | Başlık | NPC | Bölge | Gereken | Akçe | Ödül (eşya / özellik) | Açılan bölge · düğüm | Kalıcı karar | → Perde |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `st_1_hagop_zarf` | 1 | Mühürlü Zarf | Hancı Hagop | Sivas | — | 60 | Hikmet +5 | — |  | P02 |
| 2 | `st_2_gokcepinar_iz` | 1 | Gökçepınar’ın Şifalı Mürekkebi | Şifacı Defne | Sivas | `item_dag_kekigi` ×4 (tüketilir) | 110 | Hikmet +7 | 3 düğüm |  | P03 |
| 3 | `st_3_bozkir_pusu` | 1 | Bozkır Kurdu ve Demir Sandık | Demirci Dursun Usta | Sivas | `item_demir_cevheri` ×6 (tüketilir); düşman: `enemy_bozkir_kurdu` | 165 | `item_demir_kilic`; Yiğitlik +8 | 2 düğüm |  | P05 |
| 4 | `st_4_divrigi_ferman` | 1 | Ankara Ahi Geçiş Fermanı | Hancı Hagop | Sivas | `item_demir_kulce` ×2 (tüketilir) | 210 | Merhamet +8 | bölge `ic_anadolu` + 4 düğüm |  | P07 |
| 5 | `st_5_ankara_mehmet` | 2 | Bozkırın Borç Defteri | Kervancı Mehmet | İç Anadolu | — | 180 | Hikmet +7 | 4 düğüm |  | P09 |
| 6 | `st_6_bozkir_erzak` | 2 | Konya Kervan Köprüsü Kerestesi | Sofçu Selma | İç Anadolu | `item_cam_odunu` ×5 (tüketilir) | 210 | Merhamet +8 | 3 düğüm |  | P11 |
| 7 | `st_7_bozkir_karar` | 2 | Kuzeye Açılan Kapı | Kervancı Mehmet | İç Anadolu | — | 220 | Hikmet +6 (varsayılan) | bölge `karadeniz` + 4 düğüm | ✓ | P14 |
| 8 | `st_8_samsun_temel` | 3 | Sisteki Hayalet Kadırga | Reis Temel | Karadeniz | — | 150 | Yiğitlik +7 | 4 düğüm |  | P15 |
| 9 | `st_9_samsun_defter` | 3 | Kadırganın Seyir Defteri | Reis Temel | Karadeniz | düşman: `enemy_hayalet_korsan` | 280 | `item_deniz_pusulasi`; Hikmet +10 | bölge `akdeniz` + 4 düğüm |  | P20 |
| 10 | `st_10_mersin_selin` | 4 | Toros Baharat Şifresi | Baharatçı Selin | Akdeniz | `item_bakir_cevheri` ×4 (tüketilir) | 240 | Kurnazlık +8 | 4 düğüm |  | P22 |
| 11 | `st_11_mersin_ihanet` | 4 | Kızıl Mühür’ün Gölgesi | Baharatçı Selin | Akdeniz | düşman: `enemy_sahmaran_muhafiz` | 360 | `item_pot_panzehir`; Hikmet +10 | bölge `ege` + 4 düğüm |  | P25 |
| 12 | `st_12_ege_eleni` | 5 | Kıyı Fenerinin Sırrı | Kaptan Eleni | Ege | — | 240 | Kurnazlık +8 | 4 düğüm |  | P29 |
| 13 | `st_13_ege_liman` | 5 | Donanma Tedariki | Kaptan Eleni | Ege | `item_tunc_kulce` ×3 (tüketilir) | 290 | Yiğitlik +8 | 4 düğüm |  | P30 |
| 14 | `st_14_ege_ittifak` | 5 | Kaptan Eleni ve Deniz İttifakı | Kaptan Eleni | Ege | — | 300 | Hikmet +6 (varsayılan) | bölge `marmara` + 4 düğüm | ✓ | P35 |
| 15 | `st_15_istanbul_galata` | 6 | Bedesten Mahzeninin Gölgesi | Matteo Conti | Marmara | düşman: `enemy_gece_alkarisi` | 420 | Hikmet +12 | 5 düğüm |  | P38 |
| 16 | `st_16_istanbul_final` | 6 | Payitahtın Altıncı Mührü | Matteo Conti | Marmara | — (`item_oltu_tasi` ×0 kayıtlı) | 500 | Hikmet +6 (varsayılan) | — | ✓ | P62 |

**Adım** ödülleri toplam **3935 akçe**; her adım **+55 Ahilik XP** verir (`advanceLivingStory`) **[P]**. Kalıcı karar adımları: `st_7` (Bozkır Geçidi), `st_14` (Galata Loncası), `st_16` (Kadim Mühür). Bu üç adımda **ayrıca seçenek ödülü** vardır: özellik kazancı (15 / 18 / 20 / 25), seçeneğe özgü akçe, +10★ (yalnız `st_16`), eşya ve kalıcı bonus — bunlar *adım* ödülünden **ayrı** katmandır (bulgu **N-8**, §2.4.2). Yeni bölge/düğüm açılımı adımlara bağlı; kitap bu açılımları ve ödül katmanlarını **birebir korur** (validator V14–V16, §14.9).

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
| **E-06** | Orta | Ana diyalog ≈ 770 sözcük (iskelet) | 55.200 sözcük hedefi + 1760 sözcüklük dikey dilim |
| **E-07** | Yüksek | İlerleme **liste indeksi** (`currentStoryStepIndex`) | `completedPerdeIds` + `activePerdeId` + `st_*` göçü (§14.8) |
| **E-08** | Orta | Hikâye yolculuğa bağlı, kapılar ucuz → **1–3 günde biter** | Perde sayacı + sim-saat kapısı; 236,5 sa ≈ 59 gün (§3, §12) |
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
| 6 | **Ritim:** 16 adım ≈ 1–3 gün | Her adım sonrası “sıradaki” yok → idle oyuncusu hikâyeyi *yer* | 63 Perde × 3,5–4 sim. saat aralık; ≈ 59 gün (§12) |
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

<a id="s3"></a>
## 3. Hedefler ve zaman modeli — “200–300 saat” ile “günde 20–30 dk, 2 ay” nasıl aynı anda doğru olur?

### 3.1 İstenen (senin cümlelerinle) ve kitabın karşılığı

| İstek | Kitabın karşılığı |
|---|---|
| “Baştan sona hikâye; basit değil, **derinlikli, katmanlı, mantık çerçevesinde**” | 5 kurallı büyü sistemi, 12 ifşa, 68 tohum, 63 Perde (§5, §8) |
| “**Yan görevlerle bağlantılı, yahut bazen değil**” | 42 yan görev, 8 tip; *Kefalet* (oy şartı), *Uyku* (Muhakeme tanığı), *Yankı* (karar sonrası) tipleri bağlı; *Sıcak* ve *Ustalık* tipleri bağımsız (§9) |
| “**200–300 saat** ya da günde **20–30 dk ile 2 ay**” | 236,5 **simüle** saat ≈ 59 gün (§3.3) |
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

| Persona | Sim. saat/gün | Hikâye süresi (gün) | Not |
|---|---|---|---|
| Gündelik (günde 1 oturum, 25 dk) | 4.0 | 59 | 0,42 sa canlı + 3,6 sa çevrimdışı (0,60×6 sa tavan) [P N-2] |
| Düzenli (günde 2 oturum) | 7.6 | 31 | 2×0,42 + 2×3,6 sa |
| Hevesli (günde 3 oturum) | 11.2 | 21 | 3×0,42 + 3×3,6 sa |
| Haftasonu (2 gün × 3 oturum) | 3.2 | 74 | haftada 22,4 sa ÷ 7 |
| 7/24 açık (sekme açık) | 24.0 | 10 | 1 mevsim=1 hafta varsayımı bu kipte geçerli |

- **236,5 simüle saat ÷ 4,0 ≈ 59 gün** → senin “günde 20–30 dk ile **2 ay**” hedefin.
- **200–300 simüle saat** aralığı korunur (236,5 sa).
- **Etkin dakika:** 59 gün × 25 dk ≈ **24,6 saat** ekran süresi. Bunun yaklaşık **6,3 saati** ana hikâye okumasıdır (63 Perde × ≈ 6,0 dk); kalanı idle döngüsü (toplama/üretim/ticaret) ve yan görevlerdir. Yani hikâye, oyunun **%26**’ini “okuma” olarak kaplar; idle türü için sağlıklı bir oran (hikâye ödüldür, tek amaç değildir).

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
4. **Beceri kapısı** tek bir Perde’yi bekletebilir ama **toplam yükü 4,00 sim. saat** (%1,7) — zanaat sınavı *çeşnidir*, duvar değil (V22).
5. **Kapı Yolu** (P43+): onarılmış pusulayla altı hana hikâye amaçlı “ışınlanma”; ekonomiyi **etkilemez**.
6. **Önceki bölüm özeti (recap):** oyuncu 7+ gün dönmezse Defter’de “Şimdiye dek” kartı çıkar (Xbox erişilebilirlik rehberi 109, Guild Wars 2 *Story Journal*: [Xbox](https://devdocs.xbox.com/gaming/accessibility/xbox-accessibility-guidelines/109), [GW2](https://wiki.guildwars2.com/wiki/Story_Journal)) **[W]**.

**“Hikâye mevsimi” neden takvimden bağımsız?** Her Kısım bir mevsim *tadı* taşır (Zemheri, Hıdırellez, Yayla Göçü, Bağ Bozumu…), ama bu bir **anlatı etiketidir**; oyun ekonomisinin takvimi değildir. Perde sahnesi kendi mevsim kaplamasıyla (kar/yaprak/çiçek) çizilir ve Defter’e **hikâye tarihi** (“Zemheri · üçüncü gece”) düşer; oyun takvimi (fiyatlar, mahsul) dokunulmadan kalır. Toplam hikâye ≈ 236,5 sa ≈ 10 *oyun günü* olduğundan, anlatının “aylar geçti” dediği yerler **zaman atlama cümlesiyle** yazılır (§17.4); bu, idle türlerinde (yolculuğun sıkıştırıldığı oyunlarda) yerleşik bir uzlaşmadır **[Ö]**. İstersen *Mevsimlik Seyir* modu (A) yavaş-yanan bir yıl-boyu deneyim sunar.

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

<a id="s4"></a>
## 4. Araştırma ve esin haritası — neye baktık, neyi aldık, neyi almadık

> **Yöntem ve güven düzeyi.** Aşağıdaki **[W]** bilgileri web aramalarından derlendi; çoğu ansiklopedik/akademik özet, blog ya da yayıncı sayfasıdır. Arama özetleri okundu, kaynakların tam metni tek tek incelenmedi; bu yüzden hepsini “yön gösterici” say (§20). Edebî eserlerden **yalnız soyut ilke** alındı; karakter, ad, olay örgüsü, sahne, cümle alınmadı (§4.6 kopya kontrol listesi). “Aldığımız” sütunu **[Ö]** (tasarım kararı); kaynak sütunu **[W]**.

### 4.1 Senaryo yapısı çerçeveleri

| Çerçeve | Kısaca [W] | Kitapta nerede / nasıl |
|---|---|---|
| **Dan Harmon — Story Circle** (8 adım: Sen · İhtiyaç · Git · Ara · Bul · Al · Dön · Değiş) — [StudioBinder](https://studiobinder.com/blog/dan-harmon-story-circle) · [Reedsy](https://reedsy.com/blog/guide/story-structure/dan-harmon-story-circle/) | Kahramanın yolculuğunun sadeleştirilmiş, döngüsel hali | **Omurga:** 9 Kısım 8 adıma eşlenir (§5.6). Döngü, “idle”ın tekrar eden doğasına da uyar |
| **John Truby — The Anatomy of Story** (22 adım; 7 çekirdek: zayıflık-ihtiyaç, istek, rakip, plan, savaş, öz-keşif, yeni denge; **ahlâkî argüman**) — [Macmillan](https://academic.macmillan.com/academictrade/9780865479937/theanatomyofstory) · [Publishers Weekly](https://www.publishersweekly.com/9780865479517) · özet: [Medium](https://medium.com/@pirangy/the-seven-key-steps-of-story-structure-john-truby-the-anatomy-of-story-d04a9c60031f) (PW terimlerin kafa karıştırıcı olabildiğini not eder) | Kahraman ve *rakibin aynı değere farklı yanıt vermesi* | **Tema/ahlâkî argüman** ve **Konsey’in iyi niyetli yapısı** (§5.2, §5.7): Konsey “güven” değerini *garantiyle* korumaya çalışır; Murad/oyuncu *bedeli paylaşarak* |
| **Lajos Egri — premise** (karakter + çatışma + sonuç ipucu) — [S&S](https://www.simonandschuster.com/books/The-Art-of-Dramatic-Writing/Lajos-Egri/9780671213329) · [Vikipedi](https://en.wikipedia.org/wiki/Lajos_Egri) | Hikâye bir *önerme*nin sınanmasıdır | “*Bedeli gösteren güven, garantiyi yener*” (§5.2) |
| **Robert McKee — dönüm noktası** (beklenti ile sonuç arasındaki boşluk; değer değişimi testi) — [McKee](https://mckeestory.com/do-your-scenes-turn/) | Her sahne bir değeri çevirmeli | **Perde kartı:** *Oyuncu öğrenir* + *Kanca* alanı ve her Perde’de “bilgi + duygu + seçenek/kanca” (§7, §17.3) |
| **K. M. Weiland — karakter yayı** (Yalan · Hayalet/Yara · İstek · İhtiyaç · Hakikat) — [1](https://www.helpingwritersbecomeauthors.com/character-arcs-2/) · [2](https://www.helpingwritersbecomeauthors.com/character-arcs-3/) · [3](https://www.helpingwritersbecomeauthors.com/character-arcs-4/) | Pozitif değişim yayı | Oyuncu ve 6 yoldaşın “Yalan → Hakikat” yayı (§5.2, §10) |
| **Syd Field — dönüm noktaları** (≈ %20–25, orta, ≈ %70–75; yön gösterici) — [Umbrex](https://umbrex.com/?p=400250) · [Script](https://scriptmag.com/features/column-d-screenplay-structure-dreaded-page-numbers) · [StudioBinder](https://studiobinder.com/blog/syd-field-screenwriting) | Senaryo sayfa kılavuzu | **Yön gösterici:** P14 = 1. kırılma (%22), P32 = orta nokta (%51), P42 = en dip (%67) |
| **Save the Cat — 15 vuruş (%)** (Catalyst 10, 2. perdeye geçiş 20–25, Orta 50, “Her şey kayıp” 75, 3. perdeye geçiş 80) — [Reedsy](https://blog.reedsy.com/guide/story-structure/save-the-cat-beat-sheet) · [Umbrex](https://umbrex.com/?p=400280) | Yüzdelik vuruş çizelgesi | Aynı kılavuz; “Her şey kayıp” bizde P42 (%67) — yan hikâyelerle uzayan ikinci perde nedeniyle bir parça erken (**[Ö]**, kasıtlı) |
| **Christopher Vogler — 12 aşama** (Campbell’ın 17 aşamasından) — [Vikipedi](https://en.wikipedia.org/wiki/The_Writer%27s_Journey:_Mythic_Structure_For_Writers) · [Reedsy](https://blog.reedsy.com/guide/story-structure/heros-journey/) · eleştiri: [The Conversation](https://theconversation.com/are-you-monomythic-joseph-campbell-and-the-heros-journey-27074) | Kahramanın yolculuğu | **Kullanılmadı** (omurga Story Circle); “eşik”, “mentor”, “geri dönüş” sözcükleri yan terim olarak geçer. Tek-kahraman şablonunun eleştirisi (Conversation) not edildi |
| **Dan Wells — 7 noktalı yapı** (sondan başla: Hook, PT1, Pinch1, Orta, Pinch2, PT2, Çözüm) — [Writing Excuses](https://writingexcuses.com/writing-excuses-7-41-seven-point-story-structure/) · [Reedsy](https://reedsy.com/blog/guide/story-structure/seven-point-story-structure/) | **Sondan kur** yöntemi | Hikâye *sondan* kuruldu: önce ahdin süresiz yazılmış olması ve son seçim, sonra ipuçları (§8) |
| **Kishōtenketsu** (giriş · gelişme · dönüş · uzlaşma; çatışma merkezli değil) — [Vikipedi](https://en.wikipedia.org/wiki/Kish%C5%8Dtenketsu) · [Mythic Scribes](https://mythicscribes.com/?p=6914) | Çatışmasız yapı | **Şenlik Perde’leri** (P7, P12, P17, P28, P34, P56, P63) çatışmasız “nefes alma” sahneleridir; üç sahnesi giriş–gelişme–dönüş olarak kurulur, uzlaşma ise sonraki Perde’nin kancasına bırakılır |
| **Three Clue Rule / Node-based design** (Justin Alexander): bir sonuç için ≥ 3 ipucu — [The Alexandrian](https://thealexandrian.net/?p=7985) · [düğüm tasarımı](https://thealexandrian.net/creations/misc/node-design/node-design.html) | Soruşturma tasarımı | **Doğrulama V09:** her ifşa ≥ 3 ipucu + ≥ 2 kip (§8.5) |

### 4.2 Seçim tabanlı anlatı kalıpları (mühendis için)

| Kalıp [W] | Kısaca | Kitapta |
|---|---|---|
| **Branch-and-bottleneck, gauntlet, time cave, sorting hat** (Ashwell, *Standard Patterns in Choice-Based Games*) — [IFWiki](https://www.ifwiki.org/Standard_Patterns_in_Choice-Based_Games) · [Emily Short](https://emshort.blog/2016/11/05/small-scale-structures-in-cyoa/) | Seçimler dallanır, ana düğümlerde birleşir | **Perde = darboğaz (bottleneck); karar bayrakları dalı taşır.** 63 Perde sabit; dallar *bayrak + satır varyantı* olarak yeniden birleşir (bu yüzden 63 × 3 yazı patlaması **olmaz**) |
| **Quality-Based Narrative** (Failbetter / Fallen London): “storylet” niteliklerle açılır; **kesin sıralı** dizilerde zayıf, tek niteliğe bağlanmalı — [Emily Short](https://emshort.blog/2016/04/12/beyond-branching-quality-based-and-salience-based-narrative-structures/) · [Failbetter yazar rehberi](https://www.failbettergames.com/fallen-london-writer-guidelines-part-i/) · [Vikipedi](https://en.wikipedia.org/wiki/Fallen_London) | Nitelik = bayrak/sayaç | **Yan görevler** ve damlalar QBN’dir (`avail`, `reads`); **ana hikâye sıralıdır** ve tek niteliğe (*Perde sayacı*) bağlıdır — QBN’in bilinen zayıflığına karşı önlem |
| **Salience-based** (içeriği uygunluğa göre seç) — aynı Emily Short makalesi; Reigns’ın ağırlıklı kart torbası: [Game Developer](https://gamedeveloper.com/design/game-design-deep-dive-creating-an-adaptive-narrative-in-i-reigns-i-) | Uygun içeriği sistem seçer | NPC **tepkisel selamlama/damla** satırları (`reactiveGreetings`, `route`, §14.6) |
| **ink** (inkle) ve Dart çalışma zamanı — [ink_dart](https://pub.dev/packages/ink_dart) · [flutter_ink](https://pub.dev/packages/flutter_ink) · [inkle/ink](https://github.com/inkle/ink) | Metin-önce anlatı betik dili | Kitabın JSON biçimi **ink’e bağımlı değil**; ink istenirse sahne satırlarının yazım aracı olabilir (§14.4). `ink_dart` saf Dart çalışma zamanıdır; derlenmiş JSON gerekir |

### 4.3 Oyun anlatı kıyasları — ne öğrendik, nerede kullandık

| Oyun / kaynak [W] | Öğrenilen | Kitapta |
|---|---|---|
| **Hades** — tepkisel yazı, “ölüm = hikâye” — [GDC](https://gdconf.com/news/roguelikes-and-narrative-design-hades-creative-director-greg-kasavin-gdc-podcast-ep-16) · [Game Developer](https://gamedeveloper.com/design/how-supergiant-weaves-narrative-rewards-into-i-hades-i-cycle-of-perpetual-death) · [GameSpot](https://gamespot.com/articles/hades-writer-explains-script-philosophy-after-player-discovers-incredible-detail/1100-6482650/) | Tekrar eden döngüyü, karakterlerin **o ana tepki vermesiyle** hikâyeye çevirmek; içerik arttıkça görsel bir harita şart | Idle döngüsünün her turunda **NPC damlaları** (§16.9, §14.6); **Perde kataloğu** bir harita gibi okunur (§7) |
| **Disco Elysium** — beceri “sesleri”, çok büyük metin hacmi (≈ 1 milyon sözcük iddiası, bağımsız doğrulanmadı) — [PC Gamer](https://www.pcgamer.com/games/rpg/disco-elysium-had-so-much-text-it-broke-the-branching-narrative-software-we-were-writing-too-much) | Özellik kapılı seçenekler hikâyeyi *karakter* yapar; hacim yönetilemezse yazarlık aracı çöker | **Ton etiketli seçenekler** (§17.2); sözcük bütçesi ve lint (§12, §14.9) |
| **A Dark Room** — hikâye küçük artımlarla, bekleme tasarım aracı — [InformIT](https://informit.com/articles/article.aspx?p=2228802) · [Vikipedi](https://en.wikipedia.org/wiki/A_Dark_Room) · [GDC](https://media.gdcvault.com/GDC+2021/ArthurDavis_ADarkRoomNarrativeReview.pdf) | Boşluk (bekleme) merakı büyütür | **Sim-saat boşluğu** (§3.4) |
| **Universal Paperclips** — 3 faz, kesin son, ≈ 5–10 sa — [Vikipedi](https://en.wikipedia.org/wiki/Universal_Paperclips) · [IF50](https://if50.substack.com/p/2017-universal-paperclips) | İdle’ın bile **kesin sonu** olabilir | **4 son + epilog** (§11) |
| **Antimatter Dimensions** — 7 Celestial, her birinin kendi hikâyesi, ilerlemeyle açılır — [fan wiki](https://antimatter-dimensions.fandom.com/wiki/Celestials) | Geç oyun hikâye katmanı | **Yankı görevleri**, **Yedinci Kapı** kancası (§9, §18) |
| **Fallen London** — eylem havuzu, mum, zaman kapısı — [wiki](https://fallenlondon.wiki/wiki/Beginner's_Guide) · [GamesBrief](https://www.gamesbrief.com/2012/09/my-f2p-journey-fallen-london/) · [Failbetter](https://www.failbettergames.com/news/candles-and-their-cousins) | Zamanla kapılanmış içerik, sıcak ton | **Perde bekleme** + damla (§3.4) |
| **Reigns** — kısa kararlar, hanedan sürekliliği — [PC Gamer](https://www.pcgamer.com/au/how-reigns-and-its-forthcoming-sequel-make-their-tinderocracy-work) · [Inverse](https://www.inverse.com/article/23117-reigns-francois-alliot-nerial-developer-interview) | Çok kısa karar + kalıcı sonuç | **Karar = tek cümlelik soru** (`karar_sorulari`, §8.2) |
| **Stardew Valley** — kalp olayları 2/4/6/8/10; hediye 1/gün; eş 12 kalp — [Friendship](https://stardewvalleywiki.com/Friendship) · [Heart](https://stardewvalleywiki.com/Heart) | Eşikli ilişki sahneleri, konum/saat tetikli | **30/60/90 ilişki kalp sahneleri** (§10) |
| **Citizen Sleeper** — zar, saat, dürtü; masaüstü kökenli — [Game Developer](https://www.gamedeveloper.com/business/how-citizen-sleeper-was-inspired-by-tabletop-rpgs-and-gig-work) | Saat (clock) mekaniği ilerleme için | **Kefil Sofrası** tek-gece koşulu (P56) bir “saat” gibi işler |
| **Pentiment** — 1518 Bavyera, el yazması sanatı, karakter başına yazı tipi, kaynakça — [Game Developer](https://gamedeveloper.com/art/deep-dive-the-art-of-pentiment) · [SuperJump](https://superjumpmagazine.com/crafting-pentiments-medieval-narrative) | Dönemin belgelerinden besleme; kaynak listesi güven verir | **Belge metinleri** (mektup, ferman, ilan) ve **kaynakça** (§16, §20) |
| **The Witcher 3** — fetch görevi yok, yan görevler neredeyse ana görev kalitesinde; sonuçlar *görünür* olmalı (Stachyra; GDC 2023) — [Game Informer](https://gameinformer.com/b/features/archive/2016/08/20/the-story-behind-the-story-of-the-witcher-3) · [Game Developer](https://www.gamedeveloper.com/marketing/10-key-takeaways-from-the-quest-design-of-cyberpunk-2077-and-the-witcher-3) · [MCV](https://mcvuk.com/the-witcher-3-quest-designers-talk-balancing-story-with-gameplay-and-declaring-war-on-fetch-quests/) | Yan görevin kendi hikâyesi olmalı | **42 yan görev; “getir” görevleri yalnız zanaat kapılarında** ve her birinin bir *kişi sebebi* var (§9) |

### 4.4 Anadolu kültürü ve tarihi — esin ve **kurmacaya dönüşüm**

> **Kural.** Gerçek kültürel öğe **olduğu gibi** kullanılmaz; “nasıl dönüştürüldüğü” yazılır. Tarihî iddia **yoktur**. Folklor figürleri (Şahmeran, Alkarısı, Hızır) **saygılı ve az** kullanılır; kutsal figür **konuşturulmaz** (Hızır).

| Kaynak [W] | Gerçek öğe (özet) | Kurmacaya dönüşüm [Ö] | Nerede |
|---|---|---|---|
| **Kültepe–Kaniş karum**: II. binyıl başı Asur ticaret kolonileri; tabletlerde ticaret mektupları, borç senetleri, **mühür baskıları, kil zarf**; tabletler UNESCO Dünya Belleği 2015, alan *Geçici Liste*’de (listelenmiş değil) — [Kayseri Belediyesi PDF](https://www.kayseri.bel.tr/uploads/pdf/kultepe_kanis.pdf) · [NTV](https://www.ntv.com.tr/sanat/ticaretin-5-bin-yillik-izleri-unesco-listesinde,ttBGsEBQ1kqSovcNGZlRAg) · [Hürriyet](https://hurriyet.com.tr/gundem/camur-zarfta-korunuyordu-kirmadan-okumayi-basardilar-43202895) · [Kure Ansiklopedi](https://kureansiklopedi.com/tr/detay/kultepe-oren-yeri-0388a) | Ticarette **güveni mühürle taşıma** fikri | **Kadim Mühür** ve “küçük mühür” ilkesi; Konsey bunu “eski levhalardan yeniden keşfetmiştir” (tarihî iddia **yok**) | §5.3–§5.4 |
| **Şahmeran / Camsab (Tarsus)**: kuyudaki yarı-yılan hanım; Camsab, Lokman Hekim varyantları; **yeri söyleme ihaneti**; tarihî dayanak yok — [Mersin Üniv.](https://publish.mersin.edu.tr/index.php/icel/article/download/29/22/832) · [Motley Turkey](https://www.motleyturkey.com/the-myth-of-sahmeran) · [NTV](https://www.ntv.com.tr/n-life/kultur-ve-sanat/sahmeran-sahmaran-hikayesi-nereden-geliyor-iste-sahmeran-efsanesi,achUwJ30YkGR0J8YmVZFNA) · [Şahmeran Hamamı](https://www.wikipedia.org/wiki/Shahmeran_Hamam) | Sözü bozmanın bedeli *başkasına* ödenir | **M1 “İlk Söz”**: ahit bozulunca ceza *kefile* düşer → Mühür’ün 2. kanunu; **Belkıs** (Şahmaran İzci) | §16.7, P23–P27 |
| **Alkarısı / Albastı**: lohusayı hedefleyen cin taifesi, kırmızı, demirden çekinir, çok adı var — [DergiPark](https://dergipark.org.tr/en/download/article-file/3368096) · [DergiPark](https://dergipark.org.tr/tr/download/article-file/441243) | Gece, doğum, kırmızı, demir | **P38 mahzen bekçisi:** *zorlu rızanın ruhu*; Oltu taşıyla mühürlenir ya da kılıçla bastırılır | P38 |
| **Hıdırellez** (UNESCO İnsanlığın Somut Olmayan Kültürel Mirası, 2017; 6 Mayıs; Hızır + İlyas buluşması) — [UNESCO](https://ich.unesco.org/en/RL/spring-celebration-hdrellez-01284) · [karar](https://ich.unesco.org/en/Decisions/12.COM/11.b.33) | Bahar dileği, Hızır’ın yolcu kılığı | **Dilek ağacı** (P12, P63); **Hızır izi** 4 sahnede, **konuşmaz** | P1, P12, P17, P34, P56 |
| **Ahilik**: “eline, beline, diline sahip ol”; fütüvvetname; yamak–çırak–kalfa–usta; **icazet** (usta eserini sunar), **şed kuşanma**; kadınlar için *Baciyan-ı Rum* — [Belleten](https://belleten.gov.tr/tam-metin/1736/tur) · [Ahiname](https://esnafkoop.ticaret.gov.tr/data/619cf34813b8768f14ee21b7/Ahiname_14_031221.pdf) · [Ahilik Ansiklopedisi](https://archive.org/download/ahilik-arsivi-sempozyum-ansiklopedi/Ahilik%20Ansiklopedisi%20Cilt-I.pdf) · [Kure](https://kureansiklopedi.com/tr/detay/ahilik-5) · [Haber](https://www.haberturk.com/konya-haberleri/39201848-konyada-ahilik-haftasi-set-kusanma-toreniyle-kutlandi) · [DergiPark](https://dergipark.org.tr/en/download/article-file/2504832) (süre bilgileri kaynaklar arasında tutarsız; kullanılmadı). Ahilik **UNESCO listesinde kayıtlı değil** (yalnız 2021 yıldönümü listesi) | Zanaat etiği = güven | **Kapı II (EMEK)**, Ahi Baba Süleyman, `ahilik` becerisi; **Ahi icazeti** (A sonu şartı); P8 “üç soru” sınavı | P8, P13, P51 |
| **Kervansaray**: günlük yolculuk aralığı; **vakıf şartı olarak ücretsiz 3 gün konaklama** (TDV); “Sultan Han’ın 3 gün kuralı” iddiası **doğrulanmadı [?]** — [TDV Kervansaray](https://islamansiklopedisi.org.tr/kervansaray) · [YÖK Açık Bilim](https://acikbilim.yok.gov.tr/handle/20.500.12812/424499) · [aralık](https://acikerisim.fsm.edu.tr/bitstreams/9b31919e-0d10-49f6-8057-8df94466ee43/download) · [liste](https://wikiwand.com/en/articles/List_of_Seljuk_hans_and_kervansarays_in_Turkey) · [Sultan Han](https://en.wikipedia.org/wiki/Sultan_Han) | Han = güvenin kurumsal biçimi | **Üç Gün Kanunu** (M3, D sonu): han “bir bina değil, bir bekleme biçimi”; Hagop’un *eski kuralı* [Ö] | P23, P50, P63 |
| **Dede Korkut**: 12 boy, 15. yy yazmaları; *Deli Dumrul ve Azrail*: canın karşılığı **başkasından** istenir — [Vikipedi](https://en.wikipedia.org/wiki/Book_of_Dede_Korkut) · [özet](https://www.turkedebiyati.org/dede-korkut-hikayelerinin-ozeti/) · [Tepegöz](https://en.wikipedia.org/wiki/Tepeg%C3%B6z) | Bir ömrün başkası tarafından taşınması | **Kefil** kavramının halk anlatısındaki yankısı **[Ö]** (kaynak notu: motif yorumum; bire bir uyarlama yok) | §5.3 |
| **Köroğlu / Çamlıbel**: haksızlığa karşı dağa çıkan, çevresine yoksulları toplayan halk kahramanı; oyunda `node_camlibel` var — [Iranica](https://iranicaonline.org/articles/kroglu-i-literary-tradition) · [Vikipedi](https://en.wikipedia.org/wiki/Koroghlu) | Eşkıya ≠ kötü | **Bozkır Kurtları = kefilsiz bırakılmışlar** (R2, P14) | P5–P14 |
| **Evliya Çelebi, Seyahatname**: 10 cilt, ≈ 40 yıl, fantastik bölümler — [TDV](https://islamansiklopedisi.org.tr/evliya-celebi) · [WHE](https://www.worldhistory.org/Evliya_Celebi/) · [Vikipedi](https://en.wikipedia.org/wiki/Seyahatname) | Gezgin-anlatıcı otoritesi | Oyunun **Defter/Seyahatname** ekranı; hikâye tarihi satırları (§3.4) | §14.7 |
| **Meddah** ve **tekerleme**: tek kişilik anlatı, kahvehane geleneği; “Bir varmış bir yokmuş”, “Evvel zaman içinde, kalbur saman içinde” — [TDV Meddah](https://islamansiklopedisi.org.tr/meddah) · [Vikipedi](https://en.wikipedia.org/wiki/Meddah) · [DergiPark](https://dergipark.org.tr/en/download/article-file/135981) · [Bilgenç](https://www.bilgenc.com/masal-tekerlemeleri/) | Anlatıcı çerçevesi, kalıp açılış/kapanış | **M1–M3** açılış/kapanış kalıpları; Hagop’un **ocak başı anlatıcılığı**; Konsey’in **meddah kürsüsü** (M2 propagandası) | §16.7 |
| **Derinkuyu / Kapadokya yeraltı kentleri** (≈ 85 m, 8 kat açık, yuvarlak taş kapı; kökeni tartışmalı) — [Vikipedi](https://en.wikipedia.org/wiki/Derinkuyu_Underground_City) · [History](https://www.history.com/articles/derinkuyu-turkey-underground-city) | Yer altında saklanma | **Göreme’nin altı** (Murad’ın sığınağı, **Kapı Yolu** tüneli); `kadim_tas_bekci` | P43–P49 |
| **Divriği Ulu Cami ve Darüşşifası** (UNESCO #358; 1228–29) ve **Sivas Gök Medrese** (1271) — [UNESCO](https://whc.unesco.org/en/list/358) · [Vikipedi](https://en.wikipedia.org/wiki/Divri%C4%9Fi_Great_Mosque) · [TDV](https://islamansiklopedisi.org.tr/gokmedrese--sivas) · [Vikipedi](https://en.wikipedia.org/wiki/G%C3%B6k_Medrese,_Sivas) | Şifahane-medrese geleneği | **Şifaiye** (Sivas’ta Sedef/Hatice; Efes’te Büyük Koğuş); kanon adı `st_4_divrigi_ferman` | P3, P6, P32 |
| **Yedi Uyurlar / Ashab-ı Kehf**: rakip mağara iddiaları (Efes, Tarsus, Afşin, Lice…; ≈ 33 yer) — [Vikipedi](https://en.wikipedia.org/wiki/Eshab-%C4%B1_Kehf_Cave) · [Kure](https://kureansiklopedi.com/tr/detay/eshab-i-kehf-tarsus-9db69) · [Madain](https://madainproject.com/cave_of_the_seven_sleepers) | Uyuyanlar anlatısı; **hangi mağara** tartışması | **Uyuyan kefiller**; Konsey’in M2 *propaganda* masalı (Efes); **gerçek** mağara iddialarına girilmez | P32, P34 |
| **Simurg / Zümrüdüanka**: Kaf Dağı, külden doğuş — [Kure](https://kureansiklopedi.com/tr/detay/simurg-zumruduanka) · [Türk Edebiyatı](https://www.turkedebiyati.org/anka/) | Küllerden yeniden doğma | **Zümrüt Hatun** adı ve “Konsey’in yeniden doğuşu” (ad çağrışımı **[Ö]**; Simurg anlatısı kullanılmaz) | P39, P61 |
| **Lidya elektrum paraları, Sardes** (c. M.Ö. 550; Kroisos) — [WHE](https://www.worldhistory.org/article/797/ancient-greek-coins/) · [Sardis Exp.](https://sardisexpedition.org/en/essays/latw-kroll-coins-of-sardis) · [Vikipedi](https://en.wikipedia.org/wiki/Croeseid) | Damgalı para = ağırlık/ayar **garantisi** | Tema: *garanti damgası* ile *bedel görünürlüğü* arasındaki fark (**[Ö]** düşünce motifi) | §5.2 |
| **Kapalıçarşı İç Bedesten** (≈ 1456–61), **Galata** (Ceneviz kolonisi), **Yerebatan** (≈ 532) — [Kure](https://kureansiklopedi.com/tr/detay/kapalicarsi-7d9f5461) · [İstanbul Tarihi](https://istanbultarihi.ist/561-istanbuls-bedestens) · [Galata](https://en.wikipedia.org/wiki/Galata) · [TDV Ceneviz](https://islamansiklopedisi.org.tr/ceneviz) · [Yerebatan](https://archnet.org/sites/8249) | Değerli eşyanın saklandığı bedesten; yabancı tüccar | **Bedesten Mühürhanesi** (P38, P40, P62); Kirkor/Nuri/Matteo çevresi | K6 |
| **Karagöz** (UNESCO 2009) — [UNESCO](https://ich.unesco.org/en/RL/karagz-turkish-shadow-theatre-00180) | Gölge oyunu | “**Gölge**” (Kerem) kod adı ve Nuri’nin söylenti çarşısı — yalnız söz oyunu **[Ö]** | P36–P41 |
| **Karakoncolos / Zemheri** (24 Aralık–20 Ocak “kirli günler”; Evliya’da ilk yazılı) — [Kure](https://kureansiklopedi.com/tr/detay/karakoncolos-312b9) · [KHAS](https://academicrepository.khas.edu.tr/entities/publication/84d461af-5586-4c43-9c58-f44979f0b9e2) | Kış ruhu, Karadeniz hayatta kalma | **K1 “Zemheri”** ve **Büyük Zemheri** (P63) atmosferi; Karakoncolos kendisi kullanılmadı | K1, K9 |
| **Hattuşa** (UNESCO #377; Boğazköy tabletleri DB 2001) — [UNESCO](https://whc.unesco.org/en/list/377) · [Silk Road](https://en.unesco.org/silkroad/silk-road-themes/documentary-heritage/hittite-cuneiform-tablets-bogazkoy) | Anadolu’nun yazılı hafızası | Arka plan: “*eski levhalar*” (§5.4) | §5.4 |
| **Gordion** (Midas, “Gordion düğümü”) — [Penn](https://penn.museum/sites/gordion/?p=326) · [WHE](https://www.worldhistory.org/Gordium/) | Çözülmeyen düğüm | **Kullanılmadı** (Mühür bir *düğüm* değil, bir *söz*dür); yedek esin | — |
| **Mühr-ü Süleyman** (Süleyman’ın mührü: cinler üzerinde hükmetme; pirinç/demir) — [Vikipedi](https://en.wikipedia.org/wiki/Seal_of_Solomon) · [Jewish Enc.](https://www.jewishencyclopedia.com/articles/13843-solomon) · [Met](https://www.metmuseum.org/en/essays/amulets-and-talismans-from-the-islamic-world) | Mühür = hükmetme gücü | **Kullanılmadı:** bizim Mühür *hükmetmez, bağlar*; Konsey’in “hükmetme” sapması bu zıtlıktan doğar (§5.2) | §5.3 |
| **Bursa ipeği / Koza Han** (1490–91) — [TDV](https://islamansiklopedisi.org.tr/koza-hani) · [DergiPark](https://dergipark.org.tr/en/download/article-file/214597) | İpek ticareti, han | **İpekçi Emine Hanım** (Kapı VI, KEFALET: ördüğünü bozmayan) | P38, P55 |
| **Obur, Sümela** — [Kure (vampirler)](https://kureansiklopedi.com/detay/turk-kulturunde-vampirler) · [Sümela](https://en.wikipedia.org/wiki/Sumela_Monastery) | Karadeniz folkloru | **DLC kancası** (*Karadeniz’in Gölgesi — Obur*; §18) | §18 |

### 4.5 Edebî esin haritası — “5–10 kitabın karışımı” (kopyalamadan)

**Karışım formülü [Ö]:** *Kay’ın zanaatkâr-imparatorluk entrikası* + *Le Guin’in bedel/denge ahlâkı* + *Sanderson’ın kural disiplini* + *Anar–Pamuk’un İstanbul’lu masalsı-ironik, minyatürce ton ve ses çokluğu* + *Pratchett’in lonca-bürokrasi satiri* + *Jemisin–Maalouf’un belge ve zaman katmanı*. Aşağıdaki **soyut ilke** sütunu *aldığımız*; **almadığımız** sütunu açıkça dışarıda bıraktığımız.

| Eser [W] | Aldığımız soyut ilke | Almadığımız |
|---|---|---|
| **Guy Gavriel Kay — *Sarantine Mosaic*** (Bizans esinli ikinci dünya; mozaik ustası kahraman) — [Tor.com](https://tor.com/2009/11/02/mosaics-and-charioteers-guy-gavriel-kays-sarantine-mosaic) · [Vikipedi](https://en.wikipedia.org/wiki/Lord_of_Emperors) · [PRH](https://www.penguinrandomhouse.com/series/BQR/sarantine-mosaic/) | **Zanaat = kahramanlık**; tarihî-dünyaya yakın fantastik; sınav olarak *iş* | Karakter/olay/dünya adları |
| **Ursula K. Le Guin — *Yerdeniz Büyücüsü*** — [NEA rehberi](https://www.arts.gov/sites/default/files/Readers-Guide-WizardofEarthsea.pdf) · [Taoizm](https://en.wikipedia.org/wiki/Le_Guin_and_Taoism) · [LitCharts](https://www.litcharts.com/lit/a-wizard-of-earthsea/themes/cosmic-balance) | **Gerçek ad / denge**; güç sorumluluktur; yetişme romanı | Büyücü okulu, gölge-yüzleşme olay örgüsü |
| **Brandon Sanderson — Büyü Yasaları** (1. yasa: çözüm gücü, okurun anlayışıyla orantılı; 2. yasa: *sınırlar güçlerden önemlidir*) — [SSS](https://faq.brandonsanderson.com/knowledge-base/what-are-sandersons-laws-of-magic/) · [Coppermind](https://coppermind.net/wiki/Sanderson%27s_Laws_of_Magic) · [2. yasa](https://brandonsanderson.com/sandersons-second-law/) | **Mühür Kanunları = sınırlar**; çözüm *görünür kural*dan gelir | Mistborn/Kozmer sistemleri |
| **Scott Lynch — *Locke Lamora’nın Yalanları*** — [Vikipedi](https://en.wikipedia.org/wiki/The_Lies_of_Locke_Lamora) · [NPR](https://www.npr.org/2015/08/29/435543005/the-gentlemen-bastards-unfold-sumptuous-stories-within-stories) | Şimdi + **geçmiş ara bölümleri** | Soyguncu çetesi, Camorr |
| **İhsan Oktay Anar — *Puslu Kıtalar Atlası*** — [Vikipedi](https://en.wikipedia.org/wiki/%C4%B0hsan_Oktay_Anar) · [DergiPark](https://dergipark.org.tr/en/download/article-file/186779) | **Masalsı-ironik Osmanlı fantastiği**, tarih+macera+felsefe | Karakterler, atlaslı kurgu |
| **Barış Müstecaplıoğlu — *Perg Efsaneleri*** (ilk Türk fantastik serilerinden; kaynaklar Türk mitolojisine dayandığını kesin doğrulamıyor) — [Goodreads](https://www.goodreads.com/author/show/5818972.Bar___M_stecapl_o_lu) · [Bookbot](https://bookbot.com/series/the-perg-legends) · [Hürriyet](https://www.hurriyet.com.tr/kitap-sanat/bu-topraklarin-hayal-gucune-resmi-gecit-yaptirmak-istedim-41777492) | Yerli fantastik **pazar kanıtı** | İçerik |
| **Susanna Clarke — *Jonathan Strange & Mr Norrell*** (≈ 200 dipnot = kurmaca bilimsel metin) — [Vikipedi](https://www.wikipedia.org/wiki/Jonathan_Strange_%26_Mr_Norrell) · [OUP](https://blog.oup.com/2015/06/jonathan-strange-mr-norrell-magic/) | **Kurmaca belge estetiği** (tebliğ, ferman, ilan) | Dipnot aygıtı, Regency Britanya |
| **N. K. Jemisin — *The Fifth Season*** (2. tekil şahıs şimdiki zaman; zaman çizgilerinin aynı kişi olması) — [Vikipedi](https://en.wikipedia.org/wiki/The_Fifth_Season_(novel)) · [Jemisin](https://nkjemisin.com/2015/08/tricking-readers-into-acceptance/) | **İkinci tekil şahıs, şimdiki zaman** anlatım (§17) | Zaman çizgisi sürprizi, dünya |
| **Amin Maalouf — *Semerkant*** (Hayyam el yazması, iki zaman) — [Vikipedi](https://en.wikipedia.org/wiki/Samarkand_(novel)) | **Geçmişin sesi olarak yazma** (Murad’ın mektupları) | Olay örgüsü |
| **Robin Hobb — *Assassin’s Apprentice*** (yavaş yanan yetişme) — [Vikipedi](https://www.wikipedia.org/wiki/Assassin%27s_Apprentice) · [PRH](https://www.penguinrandomhouse.com/series/ROE/realm-of-the-elderlings/) | **Mentor–çırak bağı** | Saray entrikası |
| **Terry Pratchett — Disk Dünya** (Ankh-Morpork loncaları) — [Vikipedi](https://en.wikipedia.org/wiki/Ankh-Morpork) · [L-Space](https://wiki.lspace.org/Guilds) | **Lonca bürokrasisi satiri**; “düzen” kötü değil ama sığ | Karakterler, kurumlar |
| **Orhan Pamuk — *Benim Adım Kırmızı*** (İstanbul 1591, 21 anlatıcı, minyatür; Venedik–İslam sanatı) — [Vikipedi](https://en.wikipedia.org/wiki/My_Name_Is_Red) · [EBSCO](https://www.ebsco.com/research-starters/literature-and-writing/my-name-red-orhan-pamuk) | **Çok sesli anlatı**, “kırmızı” motifi, ustalık etiği | Cinayet kurgusu |
| **Patrick Rothfuss — *Rüzgârın Adı*** (çerçeve hikâye; güvenilmez anlatıcı) — [MetaFilter](https://fanfare.metafilter.com/show/the-name-of-the-wind) | **Çerçeve anlatıcı** (Hagop/meddah) | Büyü/okul |
| **Umberto Eco — *Gülün Adı*** (1327; labirent kütüphane; yenilen dedektif) — [Britannica](https://www.britannica.com/topic/The-Name-of-the-Rose-novel-by-Eco) · [NYRB](https://www.nybooks.com/articles/1983/07/21/murder-in-the-monastery/) | **Arşiv/mühürhane** atmosferi; *yanılabilen* dedektif | Manastır, cinayet |
| **Gene Wolfe — *Yeni Güneşin Kitabı*** (güvenilmez anlatıcı) — [Reactor](https://reactormag.com/what-makes-an-unreliable-narrator-severians-voice-in-gene-wolfes-the-book-of-the-new-sun/) · [Vikipedi](https://en.wikipedia.org/wiki/Gene_Wolfe) | **Güvenilmez anlatıcı** → *Kerem’in kendini ele veren ayrıntıları* | Anlatı biçimi |

### 4.6 Kopya kontrol listesi (şeffaflık)

- [x] Hiçbir eserden **karakter adı, olay örgüsü, sahne, cümle** alınmadı.
- [x] “Mühür”, “kefil”, “uyuyan”, “ak damga” **kurmaca**; gerçek kültürel öğelerle yalnız *çağrışım* kuruyor (tabloda belirtildi).
- [x] Hızır **konuşmaz**; Şahmeran/Alkarısı **kutsal değil, halk anlatısı** düzeyinde, saygıyla ve az kullanılır.
- [x] Kurmaca ile tarihî iddia ayrıldı: *“Karum mühürcüleri”* (−900), *“Kızıl Mühür Konseyi”* gerçek bir kuruluş **değildir**.
- [ ] (Yapılacak) Yerel/kültürel danışman okuması — Ermeni hancı (Hagop), Rum kaptan (Eleni), Ahilik tasvirleri için **kültürel duyarlılık** okuması önerilir (§19.3).

### 4.7 Karakter, diyalog ve sahne yazımı araştırması (ek tur) — *karakterler hikâyeyle birlikte kurulur*

> **Bu tur neden yapıldı?** Hikâye iskeleti bittikten sonra şu soru geldi: *“Karakterleri şimdi mi ekleyelim, sonra mı? Diyaloglar karşılıklı da olacak, solo da. Hikâye karakterlerin çerçevesinde dönecek.”* Cevap (§6.7): **birlikte** — çünkü Egri, Truby ve McKee’nin ortak ilkesi şudur: *karakter ve olay örgüsü birbirinden ayrı tasarlanamaz*. Bu tur, o kararı veren ve **Karakter Kitabı**’nın (§6.7–§6.18) yöntemini kuran kaynakları toplar. Aynı güven düzeyi geçerlidir: **arama özeti düzeyinde**; tam metinler satır satır okunmadı, kitaplar edinilmedi (§20). Tablodaki “Kitapta nerede” sütunu **[Ö]**.

#### 4.7.1 Karakter kuramları — kart alanlarının kaynağı

| Çerçeve / kaynak | Kısaca **[W]** | Kitapta nerede / nasıl **[Ö]** |
|---|---|---|
| **Lajos Egri — üç boyut** (fizyoloji, sosyoloji, psikoloji; karakterin “kemik yapısı”) — [Vikipedi](https://www.wikipedia.org/wiki/Lajos_Egri) · [SuperSummary](https://www.supersummary.com/the-art-of-dramatic-writing/summary) · [Goodreads yazısı](https://www.goodreads.com/author_blog_posts/6058330-story-and-the-dimensions-of-character?tab=author) | Karakter, eylemleri açıklayan üç katmanlı bir yapıdır; olay örgüsü karakterin “kemik yapısından” doğar | **Kart anatomisi** (§6.8): fizyoloji → *tell*; sosyoloji → rol/bölge/borç; psikoloji → istek, ihtiyaç, yalan, yara |
| **John Truby — karakter ağı** (karakterler *birbirine göre* tanımlanır; karşıtlık; “iki karakter aynı işi görüyorsa birleştir/ayırt et”) — [Writer’s Store](https://www.writersstore.com/blogs/news/the-character-web) · [Publishing Crawl](https://publishingcrawl.com/p/john-trubys-theory-of-opponents) *(ikincil/ders notu düzeyi)* | Ağdaki her karakter ana kahramanın hedefine **farklı** bir açıdan karşı/yanında durur; yinelenen işlev zayıflıktır | **Cevap matrisi** (§6.9): her karaktere *benzersiz tek sözcüklü tema yanıtı*; **C03** doğrulayıcısı aynı yanıtı iki kez yasaklar |
| **Robert McKee — gerçek karakter, baskı altındaki seçimdir** — [Writer’s Store alıntısı](https://writersstore.com/blogs/news/structure-and-character-excerpted-with-permission-from-the-book-story-part-one) *(McKee’nin “insanlar değişmez” tutumu eleştirilir; Weiland ile çelişir)* | Karakter *söylenenle* değil, riskli seçimle ortaya çıkar | Kartlardaki **beat**’ler *tanım değil eylem* içerir; ton etiketli seçimler (§17.2) bu fikrin oyun karşılığıdır |
| **K. M. Weiland — düz yay (“sınanan hakikat”)** — [HWBA: şüphe düz yayın anahtarı](https://www.helpingwritersbecomeauthors.com/doubt-key-flat-character-arcs/) · [Düz yay 1](https://www.helpingwritersbecomeauthors.com/flat-character-arc-1/) | Kahraman *hakikati zaten bilir*, dünyayı değiştirir; yoldaki şüphe yayı taşır | Belkıs ve Emine **düz yaylı**dır (yalanları yok; *sınanır*); Hagop “düz → küçük olumlu” (§6.10) |
| **Dramatica — sekiz arketip** (Protagonist/Antagonist, Akıl/Duygu, Yoldaş/Şüpheci, Koruyucu/Kışkırtıcı; *kuramın kendi tanımı*) — [Dramatica böl. 4](https://dramatica.com/theory/book/chapters/04.html) · [Storymind](https://storymind.com/blog/the-8-archetypal-characters/) · [HWBA 8½ arketip](https://www.helpingwritersbecomeauthors.com/8-%C2%BD-character-archetypes-writing/) | Kadrodaki işlevleri bir kontrol listesi gibi sayar | `fn` alanı **yalnız kontrol listesidir** (hangi işlev boş kaldı?); kuramın bilimsel bir temeli olduğunu *iddia etmiyoruz* |
| **Konstantin Stanislavski — amaç · engel · taktik** — [Tingley Acting](https://tingley-acting.pages.dev/blog/craft-and-technique/objective-obstacle-tactic-the-tools-that-do-the-work/) · [Fiveable](https://fiveable.me/acting-for-the-stage/unit-3/integrating-objectives-obstacles-actions-scene-work/study-guide/QZ1wfJTdKEvxKUM0) · [Theatrefolk](https://www.theatrefolk.com/dta_lesson_plans/script-analysis-the-actor-s-perspective-the-stanislavski-method) · [Aalto tezi (Fince)](https://aaltodoc.aalto.fi/server/api/core/bitstreams/ca7b8c17-18ca-43e3-abd5-9b0f5f975398/content) *(oyunculuk pedagojisinden uyarlama)* | Amaç “*… için + etken fiil*” yazılır; her sahnede karşı amaçlar çarpışır; engel aşılmazsa **taktik değişir** | **Düetler** (§6.12): her uca *sahne amacı* (`a_obj`/`b_obj`); topluluk sahnesinde her konuşan için amaç (§6.14); “taktik” alanı |

#### 4.7.2 Diyalog ve sahne — yazım kuralları

| Çerçeve / kaynak | Kısaca **[W]** | Kitapta nerede / nasıl **[Ö]** |
|---|---|---|
| **Alt metin, buzdağı, “doğrudan söyleyen” diyalog** — [Final Draft: alt metin](https://www.finaldraft.com/blog/how-to-write-subtext-in-dialogue) · [Final Draft: buzdağı](https://www.finaldraft.com/blog/what-is-the-iceberg-theory-and-how-can-it-help-your-writing) · [No Film School](https://nofilmschool.com/screenplay-subtext) · [AuthorLink](https://authorlink.com/writing-insights/on-the-nose-dialogue-vs-great-subtext/) · [MasterClass](https://www.masterclass.com/articles/how-to-write-subtext) | Her karaktere sahne içinde **özel bir hedef** ver; konuşanlar birbirinin *yanından geçsin*; açık (“doğrudan”) söz yalnız duygusal zirvede kabul edilebilir | §17.8 **alt metin kuralları**; Murad’ın “sözcük bulamama”sı (P44), Defne’nin “yarım yanıt”ı (P31), Zümrüt’ün ses yükseltmemesi (P61) |
| **Jack Bickham/Swain — sahne ve sequel** (sahne: amaç → çatışma → felaket; sequel: tepki → ikilem → karar) — [Vikipedi](https://en.wikipedia.org/wiki/Scene_and_sequel) · [Helping Writers Become Authors](https://www.helpingwritersbecomeauthors.com/scene-structure/) · [Writers Helping Writers](https://writershelpingwriters.net/2015/01/writing-patterns-fiction-scene-sequel/) | Hareket (sahne) ile düşünme (sequel) *dönüşümlü* kurulur; sequel okura nefes ve motivasyon verir | **`solo_ic` kipi = sequel** (§6.14): karar Perde’lerinde (P14, P24, P32, P42, P46, P62) dört tonlu iç ses; Perde kartındaki 3 sahne = amaç-çatışma-sonuç |
| **Hitchcock — gerilim ve sürpriz** — [No Film School](https://nofilmschool.com/alfred-hitchcock-and-francois-truffaut-explain-surprise-vs-suspense) · [Writer’s Digest](https://writersdigest.com/write-better-fiction/surprise-vs-suspense-and-how-to-pair-them-in-your-writing) | Bilgiyi seyirciye **önce** vermek *gerilim*, sonra vermek *sürpriz* yaratır; ikisi birlikte kullanılabilir | Sahte mektuplar (F1, F2): oyuncu *önce* adil ipuçlarını (kuyruksuz ‘ğ’, sola yatık el) görür, karakter görmez → gerilim; R-ifşaları sürprizdir (§8.3) |
| **John Yorke — beş perde, orta nokta, “fraktal”** — [John Yorke Story](https://www.johnyorkestory.com/five-act-structure/) · [The Script Blog](https://thescriptblog.com/on-john-yorkes-into-the-woods) *(sahne düzeyinde fraktal iddiası **[?]** doğrulanmadı)* | Hikâye beş parçada kurulur; orta noktada *yalanın hakikate döndüğü* an vardır | **K5 / P32 Büyük Koğuş** orta noktadır (§5.6); Kısım içi 7 Perde de aynı mini-şemayı taşır |
| **Çevresel anlatı** — [Game Developer: *What You Give Is What You Get*](https://gamedeveloper.com/design/what-you-give-is-what-you-get-environmental-storytelling-in-games) · [SBGames bildirisi](https://sol.sbc.org.br/index.php/sbgames/article/download/45370/45131/) | Mekân ve nesne, anlatıcı sözü olmadan hikâye taşır | **Uzak varlık kanalları** (§6.13): *nesne*, *belge*, *not* biçimleri — karakter sahnede yokken “izi” oyuncuya ulaşır |

#### 4.7.3 Oyun yazarlığı — bark, yoldaş, tepkisellik, sadakat sahneleri

| Çerçeve / kaynak | Kısaca **[W]** | Kitapta nerede / nasıl **[Ö]** |
|---|---|---|
| **Barklar ve ortam diyaloğu** — [Game Developer: dialogue barks](https://gamedeveloper.com/design/adding-life-to-worlds-with-dialogue-barks) · [How To Write Video Game Barks](https://howtowriteagame.substack.com/p/how-to-write-video-game-barks) · [8 temel ilke](https://www.gamedeveloper.com/game-platforms/8-key-principles-of-writing-effective-game-dialogue) · [NPC diyaloğuyla dünya kurmak](https://www.gamedeveloper.com/design/worldbuilding-with-npc-dialogue-a-beginner-s-guide) · [GTA V yaya diyalogu](https://gamedeveloper.com/design/breaking-down-gta-v-s-pedestrian-dialogue-system-an-analysis-with-speculative-examples) · [Dallı budaklı sohbet sistemleri 5](https://www.gamedeveloper.com/design/branching-conversation-systems-and-the-working-writer-part-5-arts-and-craft) | Bark = kısa, tek fikirli satır; *çok yaz, en iyi 5–10’u bırak*; ortam sesi dünyayı canlı kılar | §17.7 **bark/damla yöntemi**; Han Köşesi damlaları (HK1–HK6) ve 12 anlatı damlası (§16.9) |
| **Yoldaşlar ve bağ** — [Game Developer: *Companions: Creating Player Bonds*](https://gamedeveloper.com/design/companions-creating-player-bonds) | Yoldaşın oyuncuya *tepki vermesi* bağı kurar | Yoldaş kartlarında “tepki” = kalp 30/60/90 sahneleri (§10) ve Muhakeme tanıklığı |
| **Baldur’s Gate 3 — tepkisellik, onay, yoldaşlar** — [PC Gamer: “tuhaf Zindan Ustaları”](https://pcgamer.com/games/rpg/larian-gave-baldurs-gate-3-its-acclaimed-reactivity-by-approaching-it-as-weird-dungeon-masters) · [GamesRadar: itibar sistemi](https://www.gamesradar.com/games/baldur-s-gate/baldurs-gate-3-writer-says-the-rpgs-reputation-system-exists-because-larian-cant-just-let-players-break-party-members-we-would-be-working-on-the-game-forever/) · [PC Gamer: yüzlerce karakter konsepti](https://pcgamer.com/games/rpg/to-create-its-cast-of-baldurs-gate-3-companions-larian-came-up-with-hundreds-and-hundreds-of-character-concepts-it-was-a-huge-huge-list) · [GamesRadar: yoldaşlar arası etkileşim](https://www.gamesradar.com/games/rpg/the-thing-i-wanted-more-of-from-baldurs-gate-3-is-also-something-larian-wants-to-improve-on-in-divinity-more-interaction-between-companions) · [Kotaku: onay eşikleri](https://kotaku.com/baldurs-gate-3-romance-sex-scenes-gale-halsin-approval-2000658473) | Çok sayıda konseptten *az ama ayırt edilir* kadro seçilir; oyuncu “bozmasın” diye itibar sistemi kurulur; **yoldaşlar arası etkileşim** eksik bulunmuş; onay eşikleri düşük tutulunca yakınlaşma *çok hızlı* olmuş | **Düetler** (NPC↔NPC, §6.12) bu eksiği kapatır; kalp 30/60/90 eşikleri *yüksek tutulur* (§10.1); kadro 32 kartla sınırlı, her biri benzersiz yanıtla (§6.9) |
| **Mass Effect 2 — sadakat görevleri** — [Game Developer](https://www.gamedeveloper.com/design/looking-at-mass-effect-2-design-decisions-and-why-they-work) · [RPGSite](https://www.rpgsite.net/feature/11111-mass-effect-2-loyalty-missions-consequences-how-to-gain-loyalty-resolve-conflicts) · [PopMatters](https://popmatters.com/122619-the-loyalty-missions-of-mass-effect-2-part-1-2496182041.html) | Her yoldaşın kendi iç çatışmasını çözen *kişisel görevi* vardır; sonuç final yeteneğini etkiler | **Kefalet** tipi yan görevler ve Kalp-60 sahneleri (§9, §10); Kerem/Eleni/Defne yayları |
| **Fire Emblem — destek (support) diyalogları** — [StrategyWiki](https://strategywiki.org/wiki/Fire_Emblem_Awakening/Supports) · [Siliconera](https://www.siliconera.com/getting-invested-fire-emblem-fates-supports-relationships/) *(tasarım-yazarlık tarafını anlatan kaynak bulunamadı **[?]**)* | İki karakter arasında C → B → A → S kademeli konuşmalar | **Düet kartları** kademelidir: bir düet birden çok Perde’ye yayılır (ör. `d_defne_murad` P44–P49) |
| **Ses/üslup rehberleri** — [gamedev.net](https://gamedev.net/blogs/entry/2295046/) · [Audiokinetic](https://audiokinetic.com/en/a-speed-run-through-the-world-of-voice-design) · [GamesRadar](https://www.gamesradar.com/you-no-talk-good-how-dialogue-defines-the-games-we-play) · [rpgmaker.net](https://rpgmaker.net/articles/125) | Tek ve kabul görmüş bir “karakter ses belgesi” şablonu **bulunamadı**; her stüdyo kendininkini yazıyor | §6.16 **ses imzası + lint**: her karaktere ayırt edici sözcük/kalıp, yasaklar, örnek satır; **C14** başkasının imzasını kullanmayı yakalar |

#### 4.7.4 Türkçe yazım ve yerelleştirme

| Kaynak | Kısaca **[W]** | Kitapta nerede / nasıl **[Ö]** |
|---|---|---|
| **Türkçe senaryo yazımı** — [Ankara Üniv. açık ders: Senaryo Yazım Biçimi](https://acikders.ankara.edu.tr/pluginfile.php/91183/mod_resource/content/1/Senaryo%20Yazim%20Bicimi.docx) · [iienstitu: diyalog ve senaryoda diyalog yazımı](https://www.iienstitu.com/blog/diyalog-ve-senaryoda-diyalog-yazimi) · [iienstitu: senaryo yazma teknikleri](https://www.iienstitu.com/tr/blog/senaryo-yazma-teknikleri) *(ders notu/blog düzeyi)* | Sahne başlığı, aksiyon satırı ve diyalog ayrı biçimlenir; diyalog kısa ve işlevli tutulur | JSON düğümü bu üçlüyü taşır: `speaker` (diyalog), `narrator` (aksiyon), Perde sahne kartı (başlık); §17.3 |
| **Oyun yerelleştirmesi** — [LocalizeDirect](https://www.localizedirect.com/posts/turkish-game-localization) · [Logrus](https://games.logrusit.com/en/news/localization-for-turkey/) · [Game Developer: yerelleştirmeye uygun yazım](https://www.gamedeveloper.com/production/developers-make-your-game-localization-friendly-a-few-tips-part-2-) · [Alconost](https://medium.com/@Alconost/how-to-prepare-game-for-localization-cda2aa3ea294) | Çeviri metni ≈ **%30** genişleyebilir (pratik kural); yer tutuculu cümleler yeniden kurulmalı; Türkçede dilbilgisel cinsiyet yoktur | Oyun **yalnız Türkçe** olduğundan asıl risk *İngilizceye* sonra çeviridir: satırlar kendi kendine yeterli, yer tutucusuz, ≤ 140 karakter yazılır (§17.9); oyuncu adı/cinsiyeti zaten metne gömülmez |

#### 4.7.5 Araçlar — *veri-ilk* karar

| Kaynak | Kısaca **[W]** | Karar **[Ö]** |
|---|---|---|
| [Arcweave: 10 anlatı tasarım aracı](https://blog.arcweave.com/top-10-tools-for-narrative-design) *(satıcı yazısı)* · [Game Story Tool Compendium](https://medium.com/game-writing-guide/game-story-tool-compendium-4870011a7d12) · [Twine, Ink, Yarn karşılaştırması](https://medium.com/@haikus_by_KN/authoring-interactive-narrative-in-twine-2-vs-ink-a-quick-and-dirty-comparison-using-examples-e695eb4dfc3e) · [Game Developer: ücretsiz anlatı araçları](https://gamedeveloper.com/game-platforms/the-best-free-tools-for-narrative-games) | Yarn Spinner, ink ve Twine ücretsiz; articy:draft ücretli (Windows); Arcweave tarayıcıda, kısmen ücretsiz | **Harici araç şart değil.** Bu paket zaten **JSON + Python denetçi** ile “veri-ilk” çalışır; yazar isterse ink/Yarn’da taslak yazıp §14’teki şemaya dönüştürür (dönüştürücü iş paketi önerisi, §14.10 WP-8) |

### 4.8 Bu turdan çıkan on iki yazım kuralı

Aşağıdaki kurallar **[Ö]** — yukarıdaki çerçevelerin *oyuna uyarlanmış* özetidir; her biri bir doğrulayıcıya ya da yazım listesine bağlıdır.

| # | Kural | Nerede uygulanır | Denetim |
|---|---|---|---|
| **K1** | Karakteri **tanımlama, seçtir** (McKee): her kartın beat’i bir *eylem*dir | §6.10, §6.11 | C04, C05 |
| **K2** | Her karaktere **benzersiz, tek sözcüklü tema yanıtı** ver (Truby): aynı yanıtı veren iki karakterden biri kesilir ya da ayrılır | §6.9 | **C03** |
| **K3** | Her sahnede **amaç + engel + taktik** (Stanislavski); iki ucun amaçları *karşıt* | §6.12, §6.15 | C10, C11 |
| **K4** | **Alt metin:** konuşulan konu ≠ sahne amacı; açık söz yalnız duygusal zirvede | §17.8 | yazım listesi (§17.11) |
| **K5** | **Sahne ve sequel dönüşümlü:** eylemden sonra iç ses nefesi | §6.14 (`solo_ic`) | C13 |
| **K6** | **Önce gerilim, sonra sürpriz** (Hitchcock): sahte mektubun sahteliği oyuncuya *önce* ipucuyla verilir | §8.3, §16.6 | V09–V11 (Üç İpucu Kuralı) |
| **K7** | **Bark/damla:** çok yaz, az bırak; her satır tek fikir, ≤ 140 karakter (damla tek kutu: ≈ 80–130 karakter, 1–2 cümle) | §17.7 | D04 (diyalog düğümü ≤ 140); damla dosyası bu pakette yok → şartname (§14.6.2) |
| **K8** | **Tepkisel yoldaş, düşük hızlı yakınlaşma:** eşikler yüksek; karakter *yapılana* tepki verir | §10.1 | V-denetimleri (ilişki) |
| **K9** | **NPC↔NPC düetleri:** dünya oyuncudan bağımsız da yaşar | §6.12 | C10, C12 |
| **K10** | **Çevresel anlatı:** karakter sahnede yokken izi *nesne/belge/not* olarak gelir | §6.13 | C08, C09 |
| **K11** | **Yerelleştirme dostu:** yer tutucusuz, kendi kendine yeten, kısa satırlar | §17.9 | LOC04–LOC06, D04 (+ C15: örnek satırlar ≤ 140) |
| **K12** | **Veri-ilk, doğrulayıcı-ilk:** her kural mümkünse bir betik denetimine bağlanır | §6.18, §14.9 | C01–C20, V01–V35 |

> **Sınır.** Bu kuralların hiçbiri *“iyi hikâye”nin garantisi* değildir; yalnız yaygın hataları (tek tip karakter, işlevsiz sahne, kaybolan yoldaş, ses karışması) **erken ve ucuz** yakalar. Oyuncu hissini, mizahın tutup tutmadığını ve Türkçe seslerin doğallığını ancak **okuma/oyun testi** gösterir (§19).

<a id="s5"></a>
## 5. Çekirdek hikâye: *Kervanın Gölgesi — Altı Şehir, Bir Mühür*

### 5.1 Tür, ton, premise

- **Tür [Ö]:** Anadolu fantastiği — **gizem-entrika + yetişme**. Mitik öğe *az ve folklor kökenli*; büyü “sistem”dir (kuralları var), gösteriş değildir.
- **Ton:** sıcak, ironik, hüzünlü. Mizah *hancı kuruluğundan* gelir (Hagop), kıyıma hiç gelmez; hüzün *uyuyanlardan* gelir. Her sahnede **dövüşsüz bir çözüm** vardır; dövüş yalnız bir seçenektir.
- **Anlatım:** ikinci tekil şahıs, şimdiki zaman (“Fırtınada Sultan Hanı’na sığınırsın”); oyuncu adı ve cinsiyeti metne **gömülmez** (§17).
- **Premise (Egri biçimi) [Ö]:** *Bir zanaatkâr (karakter), güveni ‘garanti’ eden bir düzene karşı (çatışma), bedeli göstererek güvenmeyi seçerek (sonuç) yetişir.*
- **Logline:** Üç yıl önce ölmüş sanılan usta Murad’ın pusulası yeniden dönünce, bir zanaatkâr altı şehirde altı **Kefil**’in güvenini bedelini göstererek kazanmak zorunda kalır; çünkü yüz binlerce insanı uyutan eski bir **ahdi** kimse bitiremez ve onu “sigortaya” çeviren bir düzen güveni satıyordur.

### 5.2 Tema, yalanlar ve “ahlâkî argüman”

> **Kontrol fikri (controlling idea) [Ö]:** *Güven garanti edilemez; ancak **bedeli paylaşılarak** verilebilir. Güveni sigortalayan ya da tekele alan düzen, güveni öldürür.*

| Katman | İçerik |
|---|---|
| **Oyuncunun Yalanı** | “Kimseye güvenmeyen kimseden zarar görmez.” (kapak yazısının *ilk yarısı*) |
| **Hayalet (yara)** | Murad’ın “ölümü”: seni bırakıp gitti; sen de bırakılmaktan korkarak kimseye bağlanmadın |
| **İstek** | Murad’ı bul, gerçeği öğren |
| **İhtiyaç** | Kefil olmayı öğren: *bedelini bilerek* güvenmek |
| **Hakikat** | “Güven garanti edilemez; bedeli görünür kılınıp paylaşılırsa verilebilir.” (*“…bedelini bilmeden”*: kapak yazısının ikinci yarısı, P46) |
| **Rakip değer** | **Garanti** (sigorta, ruhsat, ölçü, defter): Konsey, güveni *riski sıfırlayarak* korumaya çalışır; bunun faturası başkasının uykusudur |
| **Hikâyenin sorusu** | “Güveni satın alabilir misin? Sattığında kime ödettirirsin?” |

**Truby’ci ahlâkî argüman [W/Ö]:** her karakter *aynı soruya* farklı yanıt verir: Hagop *söz* ile, Süleyman *emek* ile, Temel *rıza* ile, Belkıs *sır* ile, Eleni *vakit* ile, Emine *kefalet* ile yanıtlar — her yanıt **kısmi doğru + bir kör nokta**dır. Konsey’in her yüzü de aynı soruyu yanıtlar (Rıfat *ölçü*, Bekir *borç*, Rüstem *sigorta*, Nusret *huzur*, Mahmut *usul*, Karakaş *düzen*, Zümrüt *iyi niyet*). Oyuncu “altı Kefil + yedi Konsey yüzü”nün yanıtlarını karşılaştırarak kendi yanıtını kurar.

**Görsel/duyusal motifler [Ö]:** *kekik* (Murad’ın ağı; koku mürekkep, şifa ve mühür kokusudur) · *ocak ve çorba/börek* (bedelsiz ilk üç gün) · *avuç ve ak damga* (görünür bedel) · *kırmızı balmumu* (garanti/ruhsat) · *pirinç kapak* (kefilin işareti) · *çay ve sofra* (ahit şartının yerine gelmesi).

### 5.3 Mühür Kanunları — kurallı büyü sistemi [Ö]

*Sanderson’un 1. ve 2. yasası [W] uyarınca:* oyuncu kuralları **gösterilerek** öğrenir (çözüm gücü anlayışla orantılı), kurallar **sınırlar** üzerine kurulur (güç değil, bedel önemlidir).

| # | Kanun | Sınır / bedel | Sahnede görünüşü | Konsey bunu nasıl sömürdü | Çözümü nasıl tamamlar |
|---|---|---|---|---|---|
| 1 | **Rıza** — Mühür yalnız avucunu *kendi isteğiyle* basanı bağlar | Zorla alınan mühür *söner* | P7 kefalet töreni (rıza formülü) | **Zorlu rıza**: çocuğun elini tutup mumuna bastırmak — *harf* yerine gelir, *ruh* çiğnenir | P38 Alkarısı = “zorlu rızanın ruhu”; P60 iddia başlığı |
| 2 | **Kefil** — her ahde bir kefil gerekir; ahit bozulursa **kefil uyur** | Kefil ölmez, yaşlanmaz; ahdin kalan süresi kadar uyur | P6 (Sedef), P32 Büyük Koğuş | “*Uyku hastalığı*” örtü hikâyesi: bozulan borç ahitlerinin kefilleri yataklarda | R6 (P32): uyuyanlar kefil |
| 3 | **Karşılıklılık** — iki avuç + bir kefil = **üç damga**; tek taraflı mühür boştur | Üçüncü damga *kefilin* avucundadır | P7 (iki avuç, bir kefil) | **Üç Damga Sigortası**: üçüncü damgayı (kefili) *satın alınan bir uyku havuzundan* temin etmek | P24 Rüstem ve P40–P42 |
| 4 | **Süre** — her ahit ya yerine gelir ya süresi dolar; **süresiz ahit yalnız tam Kadim Mühür’le kurulur ve çözülür** | Süre yazılmazsa ahit “şartı yerine gelene dek” sürer | P46 Ahit Metni (5. satır), P47 Sofranın Hesabı | **Kara Kış ahdi**: “bütün aç doyana dek” = süresiz (Zümrüt’ün çizim hatası) | P56 Kefil Sofrası şartı yerine getirir; P62 Mühür çözümü yazar |
| 5 | **Bedel görünürlüğü** — kefilin avucunda soluk beyaz bir iz (**ak damga**) belirir; uyuyanlarda parlar | Kefil bedelini *gizleyemez* | P2 (Hagop), P6 (Sedef), P32 (yüzlerce avuç) | Konsey **kırmızı damga**yı (ruhsat) ak damganın taklidi olarak kullanır | P60–P61 Muhakeme: kefillerin avuçları salonda açılır |

**Nesneler:** *Kadim Mühür* = **6 Parça** (gri taş, avuç büyüklüğünde) + **pusula kapağı** (altında *Ahit Metni*) + **pusula gövdesi** (P40). Parçalar *altı değeri* (Söz, Emek, Rıza, Sır, Vakit, Kefalet) taşır; kimse güveni tek başına taşımasın diye **parçalanmıştır** (kuruluş mantığı). Bu yüzden son sahnede Zümrüt de Murad da onu **kimseye** bırakmaz (P62).

**Kızıl Mühür** (Konsey’in kırmızı balmumu damgası) Kadim Mühür’ün **taklididir**: aynı kuralları (rıza, kefil) *küçük ve geçici* kullanır; kefili havuzdan sağlar, süreyi sözleşmeyle sınırlar ama sigortalayarak *uzatır*. Konsey bu ilkeyi “eski levhalardan yeniden keşfettiğini” söyler — **tarihî iddia değildir [Ö]** (§4.4: Kültepe’de mühür ve kil zarf geleneği yalnız esin).

**Ahit nasıl biter?** (1) *Şartı yerine gelir* (Kefil Sofrası = “kimse aç yatmasın”); (2) *süresi dolar*; (3) *Kadim Mühür’le çözülür/yeniden yazılır*. Oyuncunun yapacağı bütün işler bu üç yoldan biridir.

### 5.4 Geçmiş: Kara Kış ve uyku ekonomisi (kronoloji)

| Zaman | Olay |
|---|---|
| **−900** | *Karum Mühürcüleri* Kadim Mühür’ü yapar; **altı değer altı parçaya** bölünür, altı hanın **Kapı Taşı**na bağlanır. *(Efsane; tarihî iddia yok.)* |
| **−300** | Mühür kaybolur; geriye ahlâkî gelenek (Ahilik/fütüvvet) ve Kapı Taşları kalır. Bir **Esnaf Heyeti** zamanla ruhsat ve ölçü işlerini devralır. |
| **−40** | **Altın Kervan** (Murad, Hagop, Karakaş, Boz Ömer, Aldo Conti) kervan şirketi: *söz* ile çalışan, mühürsüz bir güven ağı. |
| **−24 · KARA KIŞ** | Kıtlık. Heyet’in genç kâtibi **Zümrüt**, eski levhalardan öğrendiği *küçük mühürle* bir **ambar ahdi** kurar: altı gönüllü **kefil** (Murad’ın karısı **Zehra**, Zümrüt’ün 17 yaşındaki kızı **Nare**, …) uykuya yatar; ambar herkese açılır; yüz binlerce insan doyar. Ahit metni “**bütün aç doyana dek**” der — **süre yazılmamıştır**. *Mühürdar Murad* uyarmıştır (“süre yaz”); dinlenmemiştir; Heyet’ten ayrılır; Sivas Mühürdarlığı boş kalır. |
| **−24 … −3** | Heyet ahdi *ilke* yapar: ödenemeyen borç ve riskler **kefil uykusuna** çevrilir. “**Uyku hastalığı**” örtü hikâyesi, Şifaiye **koğuşları**, **yatak bedeli**; kefili düşenler **kefilsiz** sınıfını doğurur (→ **Bozkır Kurtları**). Heyet, Ruhsat Heyeti + Muhtesib + Tekne Borç Defteri + Üç Damga Sigortası olarak büyür; kendini **Kızıl Mühür Konseyi** diye anan merkez gizli kalır. |
| **−12** | **Matteo**, babasının borcu için Murad’ın eski rota haritasının *kopyasını* Rüstem’e satar (pişmanlık; sonra Murad’ın gizli ortağı). |
| **−3** | Murad “**ölür**”: ilk kilitleri yapmış, **Parçaları altı Kefil’e dağıtmış**, pusulayı *alarm* olarak kurmuştur. Gerçekte Göreme yeraltında saklanır; **ömrü Zehra’nın uykusuna bağlı** olduğundan yıpranmıştır; **Defne** (Zehra’nın yeğeni) ona bakar. Mektupların çoğunu *önceden* yazar (L1–L7; §16.5). |
| **0 · P1** | Konsey Sultan Hanı’nın altındaki **Kapı Taşı**nı kazmaya başlar → pusula döner. Murad’ın mektubu *peçeli bir ulak* (Zeynep) eliyle Hagop’a gelir. |

> **Kara Kış neden bir “hata”dır, “kötülük” değil? [Ö]** Zümrüt’ün niyeti saf: insanlar ölüyordu. *Hata*: ahit süresini yazmamak; *kibir*: uyarıyı dinlememek; *çürüme*: hatayı gizlemek için onu bir *ekonomiye* çevirmek. Düşman *bir insan* değil, **hatayı kabul edememenin kurumlaşmasıdır**.

### 5.5 Altı Kapı — Parça, kilit, Kefil, Konsey yüzü

| Kapı | Değer | Bölge · han | Parça | Ahit satırı | Kilit (zanaat) | Beceri kapısı | Kefil | Konsey yüzü | Kilit Perde’si → Kefil devri |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **SÖZ** | Sivas · `node_sultan_hani` | `item_parca_soz` | “Söz verdim; sözümün ağırlığı omzumda.” | Demir Sandık (Gökçepınar eski galeri) | `smithing` ≥ 8 (GDD adı: Demircilik) | Hancı Hagop | Mahmut Efendi | P05 → P07 |
| 2 | **EMEK** | İç Anadolu · `node_aksaray_kervansaray` | `item_parca_emek` | “Emeğimi koydum; elimin işi tanığımdır.” | Kapı Kilimi (tiftik dokuma) | `tailoring` ≥ 15 (GDD adı: Dokuma-Debbağlık) | Ahi Baba Süleyman | Rıfat Bey | P13 → P14 |
| 3 | **RIZA** | Karadeniz · `node_bafra_hani` | `item_parca_riza` | “Kimse zorlamadı; dilediğim için dedim.” | Hayalet Kadırga pruva kutusu (geçme) | `forestry` ≥ 20 (GDD adı: Marangoz-Taşçılık (+ Ormancılık)) | Reis Temel | Hacı Bekir | P21 (aynı Perde) |
| 4 | **SIR** | Akdeniz · `node_gulek_hani` | `item_parca_sir` | “Sırrı sakladım; yüzümü açmadım, yalan söylemedim.” | Baharat Şifresi sandığı | `cooking` ≥ 22 (GDD adı: Aşçılık + Aktarlık) | Belkıs | Rüstem Ağa | P27 (aynı Perde) |
| 5 | **VAKİT** | Ege · `node_soke_hani` | `item_parca_vakit` | “Vaktimi verdim; süresi bellidir, ucu açık kalmasın.” | Kıyı Feneri lensi | `alchemy` ≥ 28 (GDD adı: Simya (Lokman Hekimlik)) | Kaptan Eleni | Nusret Efendi | P33 (aynı Perde) |
| 6 | **KEFALET** | Marmara · `node_istanbul` | `item_parca_kefalet` | “Kefilim var; bedelini bilen biri benim için durdu.” | Bedesten Mühürhanesi (altı kefalet damgası) | `ahilik` ≥ 25 (GDD adı: Tılsım ve Kadim İlimler + Ahilik) | İpekçi Emine | Zümrüt Hatun | P38 (aynı Perde) |

- **Pusula kapağı (Ahit Metni).** Kapağın altındaki yazı **altı satırdır**; her satır bir Kapı’dır (§16.8). Kapak çiziği P1’de görülür; P46’da kekik buharıyla okunur: **“KİMSEYE GÜVENME — BEDELİNİ BİLMEDEN.”** Notun ilk yarısı oyuncuyu **yanıltır** (yalan); ikinci yarı onu **düzeltir** (hakikat).
- **Parça yerine koyma sırası serbest; Perde sırası sabit.** Parçalar yalnız kendi Kefil’inin *rızasıyla* hareket eder (Kanun 1): zorla alınan Parça söner (Konsey rehine yoluna sapar — P42).
- **Altı Kapı = altı yol:** Kapı I **Söz** (smithing 8) → Kapı II **Emek** (tailoring 15) → Kapı III **Rıza** (forestry 20) → Kapı IV **Sır** (cooking 22) → Kapı V **Vakit** (alchemy 28) → Kapı VI **Kefalet** (ahilik 25). Zanaat kapısı hikâyenin *çeşnisidir*; toplam yük ≈ 4,00 sim. saat (§12.3). GDD’deki becerilerle kodda uygulananlar farklı olduğundan (carpentry/masonry, talisman, hunting-fishing kodda yok) *kilitler mevcut becerilerle* kurulmuştur; GDD becerisi geldiğinde değişim tek satırdır (`alti_kapi.json` `skill_gdd`).

### 5.6 Yapı: Story Circle × Kısım × Perde

| Story Circle adımı | Kısım | Perde (yüzde) | Dönüm / ana olay |
|---|---|---|---|
| 1 **Sen** (konfor) + 2 **İhtiyaç** | K1 Zemheri | P1–P7 (%2–%11) | **Çağrı** P1 (pusula döner), P2 mektup, **Kapı I** (P5), **Eşik** P7 (ilk kefalet, ilk halka) |
| 3 **Git** (eşik) | K2 Hıdırellez | P8–P14 (%13–%22) | Ankara; Kızıl Ölçü; **1. kırılma** P14 (Bozkır Geçidi) |
| 4 **Ara** (deneme, dost) | K3 Yayla Göçü | P15–P21 (%24–%33) | Karadeniz; Zeynep; Hayalet Kadırga; **Kapı III** |
| 4 **Ara** (düşman yüzünü gösterir) | K4 Bağ Bozumu | P22–P28 (%35–%44) | Akdeniz; **Konsey adı** P24; sahte mektup P28 |
| 5 **Bul** (orta nokta) | K5 Ocak Geceleri | P29–P35 (%46–%56) | **Büyük Koğuş P32 (%51)**: hakikat; **Kapı V** (P33) |
| 6 **Al** (bedel) | K6 Kapalıçarşı | P36–P42 (%57–%67) | **Gölge P41**, **Rehine P42 (en dip)** |
| 7 **Dön** | K7 Dönüş | P43–P49 (%68–%78) | Göreme; **Murad P44**; Defne P45; Ahit Metni P46; pusula onarımı P49 |
| 7 **Dön** (müttefik toplama) | K8 Altı Kefil | P50–P56 (%79–%89) | Altı Kefil’in oyu; **Kefil Sofrası P56** |
| 8 **Değiş** | K9 Büyük Muhakeme | P57–P63 (%90–%100) | Muhakeme; **Kadim Mühür P62**; epilog P63 |

> **Not.** Yüzdeler *yön gösterici*dir (§4.1: Save the Cat, Syd Field). “Her şey kayıp” bizde %67’dedir (P42) çünkü ikinci yarının *Dönüş* kısmı (K7–K8) uzundur; K7–K9 yeniden **kazanma** yayıdır.

### 5.7 Adlandırma kuralı: “Konsey” P24’e kadar *yok*

Oyuncunun gördüğü kurumlar P24’e kadar **ayrı ayrı** görünür; tek gövde olduğu **R4 ifşası**yla (P24, Rüstem “Kızıl Mühür Konseyi” der) açıklanır. Bu hem bir sürprizdir hem *adil ipucu* kuralıdır (R4: P2 nesne, P10 belge, P18 diyalog, P23 diyalog).

| NPC | Oyuncuya görünen etiket (P24’e kadar) | Gerçekte |
|---|---|---|
| Kâtip Mahmut Efendi | **Ruhsat Heyeti Kâtibi · Sivas** | Konsey ruhsat memuru |
| Muhtesib Rıfat Bey | **Muhtesib · Kızıl Ölçü** | Konsey pazar müfettişi |
| Tekne Ağası Hacı Bekir | **Tekne Ağası · Samsun** | Konsey Karadeniz borç patronu |
| Sarraf Rüstem Ağa | **Sigorta Büroları** (P22–P23) → P24’te adını söyler | Konsey sarrafı |
| Kadı Nusret Efendi | Şifaiye müdürü | Konsey hakimi |
| Başkâtip Zümrüt Hatun | *(P36’ya dek adı geçmez; P36’da F2 mektubunun muhatabı, P39’da sahnede)* | Konsey başkanı |
| Muhafız-başı Karakaş | Heyet muhafızı | Konsey muhafızı |

**Yazar kuralı:** “*Konsey*” sözcüğü P24’e kadar **oyuncuya görünen hiçbir satırda ve NPC etiketinde geçmez** (validator V32). Ruhsat/ölçü/borç/sigorta **ayrı ayrı** sıkıntılar gibi hissettirir; “neden hepsi aynı kırmızı mumla mühürlü?” sorusu R4’ün üç ipucunu taşır.

### 5.8 Karşı güç: Konsey’in en güçlü savunması (steelman) [Ö]

| Konsey ne diyor | Neden haklı | Nerede yanlış |
|---|---|---|
| “Kara Kış’ta kimsenin aç kalmaması bir **düzen** işiydi; güven *tek tek iyi niyetle* yürümedi.” | Kıtlıkta *kurumsal* güvence gerçekten hayat kurtarır | Düzen, ahdi **süresiz** bıraktı; kefil uykusu bir *kaynak* sayıldı |
| “**Ruhsat ve ölçü** dolandırıcılığı azaltır.” | Standart ölçü pazarda adaleti artırır | *Adil ölçü* ile *tek ölçü* karıştı; kefilsiz bırakılanlar doğdu (R2) |
| “**Sigorta**, riski yayar.” | Sigorta gerçek bir toplumsal icattır | Prim, *başkasının uykusu* ile ödendi (Kanun 3’ün sömürüsü) |
| “Uyuyanlar **huzurda**.” | Yaşıyorlar; yatakta bakılıyorlar | **Bedel görünür değildi**; aileler *karar* hakkından yoksundu (Kanun 5’in ihlali) |
| “Murad kaçtı; biz kaldık ve taşıdık.” | Murad’ın mektuplu yönetimi bir *kaçıştır* (R12) | Yine de uyarı doğruydu; Konsey *düzeltme* yerine *işe çevirme* seçti |

**Konsey içi çatlak.** Zümrüt’ün *kişisel* amacı ahdi bitirmek ve Nare’yi uyandırmaktır (P39: Mühür tamamlanırsa süresiz ahit biter); *kurumun* çıkarı ise uyku ekonomisini sürdürmektir. Zümrüt, kurumun başı olduğu için kurumun tutsağıdır (Truby’ci “zayıflık/ihtiyaç”). Bu yüzden **ortaklık teklifi (D10, P39)** gerçektir: ortak olmak (flag_zumrut_ortak) B sonunun *güçlü biçimini* açar; reddetmek Zümrüt’ü P61’de kendi savunmasında yalnız bırakır. Karakaş, Kara Kış’ta kervanı koruyamadığı için Zümrüt’e borçludur ve P59’da tarafını seçer.

<a id="s6"></a>
## 6. Kadro, yaylar ve ses kartları

> **İlke.** Kanon kimlikleri (15 NPC) **korunur**; yalnız kadroya 15 yeni karakter eklenir. Karakterler “kutsal bilge/kusursuz kahraman” değil, *borcu olan, geçmişinden kaçan, kusurlu* insanlardır (DUNYA-HIKAYE §0 [P]). Kimse **aksan** üzerinden değil, **iş, borç ve bakış** üzerinden karakterize edilir.

### 6.1 Oyuncu — Gezgin

| Köken [P] | Murad’la bağı [Ö] (P01 giriş varyantı; ayrıca P02, P19, P26, P43, P44, P63) | Başlangıç becerisi [P] |
|---|---|---|
| **Demirci Çırağı** | Murad senin *ustandı*; pirinç kapağı o dövdü, çekiç izini tanırsın | smithing +50 XP, 4 demir cevheri |
| **Genç Kervancı** | Murad ilk kervan ruhsatının *kefiliydi*; kefilin “öldüğü” gün ruhsatın da askıya düştü | caravan +50 XP, +120 altın |
| **Gezgin Şifacı** | Murad otlarını hep *sen sattın*; kekik kokusunu ve el yazısını bilirsin | herbalism +50 XP, 5 börek |

- **Ad, cinsiyet, göz rengi** oyuncuya aittir; metin *ad-bağımsız* yazılır (hitaplar “evlat” — Hagop; “yolcu” — Mahmut; “usta” — Süleyman…).
- **Yay:** Yalan “*Kimseye güvenmeyen zarar görmez*” → Hakikat “*bedelini bilerek güvenmek*”. Oyuncunun dört **özelliği** (Merhamet, Kurnazlık, Yiğitlik, Hikmet; başlangıç 10) hem seçenekleri açar (§17.2) hem son seçimin **güçlü/kırılgan** biçimini belirler (§11.2).
- **Evlilik** (kod [P]): yalnız karşı cinsiyet + `marriageable` + ilişki ≥ 90 + mülk `unlocksMarriage`. Hikâye bu kuralı **bozmaz** (§10, açık soru §19.2).

### 6.2 Kadro tablosu (30 kişi)

| Ad | Kimlik | Durum | Rol | Düğüm | Cins. | Evlilik adayı | Not (varlık) |
|---|---|---|---|---|---|---|---|
| Hancı Hagop | `npc_hanci_hagop` | mevcut | Kefil I · Sultan Hanı Hancısı | `node_sultan_hani` | E |  |  |
| Şifacı Defne | `npc_defne` | mevcut | Yoldaş · Şifacı (Murad'ın bakıcısı, Zehra'nın yeğeni) | `node_goreme` | K | ✓ | kanon bölge sivas ≠ hikâye bölgesi ic_anadolu → geçersiz kılma |
| Matteo Conti | `npc_matteo_conti` | mevcut | Yoldaş · Venedikli tüccar-haritacı (Murad'ın gizli ortağı) | `node_istanbul` | E | ✓ |  |
| Kaptan Eleni | `npc_eleni` | mevcut | Kefil V · Ege kaptanı | `node_aydin` | K | ✓ | regionId yok → sunum geçersiz kılma gerekir |
| Ahi Baba Süleyman | `npc_ankara_ahi` | mevcut | Kefil II · Ankara Lonca Reisi | `node_ankara` | E |  |  |
| Reis Temel | `npc_karadeniz_temel` | mevcut | Kefil III · Samsun taka reisi | `node_samsun` | E | ✓ |  |
| İpekçi Emine Hanım | `npc_marmara_emine` | mevcut | Kefil VI · Kapalıçarşı dokumacısı | `node_istanbul` | K | ✓ |  |
| Yaylalı Zeynep | `npc_karadeniz_zeynep` | mevcut | Yoldaş · peçeli ulak (Murad'ın eski çırağı) | `node_samsun` | K | ✓ |  |
| Kervancı Mehmet | `npc_mehmet` | mevcut | Kayserili kervancı · Borç Defteri sahibi | `node_ankara` | E | ✓ | regionId yok → sunum geçersiz kılma gerekir |
| Sofçu Selma | `npc_ankara_selma` | mevcut | Ankara tiftik dokumacısı (babası uyuyor) | `node_ankara` | K | ✓ |  |
| Demirci Dursun Usta | `npc_sivas_dursun` | mevcut | Sivas demircisi · anahtar ve sahte parça ustası | `node_sivas` | E | ✓ |  |
| Baharatçı Selin | `npc_akdeniz_defne_kuzeni` | mevcut | Mersin baharatçısı · Rüstem'in rakibi, Defne'nin kuzeni | `node_mersin` | K | ✓ |  |
| Toroslu Yörük Ali | `npc_akdeniz_kaya_kardesi` | mevcut | Gülek geçidi kılavuzu | `node_mersin` | E | ✓ |  |
| Zeytinci Ayşe | `npc_ege_zeytin` | mevcut | Aydın bağ-incir ustası (kocası Hasan uyuyor) | `node_aydin` | K | ✓ |  |
| Galatalı Hancı Kirkor | `npc_marmara_hagop_kuzeni` | mevcut | İstanbul hancısı · Hagop'un kuzeni | `node_istanbul` | E |  |  |
| Ustan Murad | `npc_murad` | yeni | Altın Kervan ustası · eski Mühürdar (Sivas) | `node_goreme` | E |  |  |
| Başkâtip Zümrüt Hatun | `npc_zumrut` | yeni | Kızıl Mühür Konseyi başkanı | `node_istanbul` | K |  |  |
| Sarraf Rüstem Ağa | `npc_rustem` | yeni | Konsey sarrafı · 'Üç Damga Sigortası' satıcısı | `node_mersin` | E |  |  |
| Kadı Nusret Efendi | `npc_nusret` | yeni | Konsey hakimi · Ege Şifaiye müdürü | `node_aydin` | E |  |  |
| Muhtesib Rıfat Bey | `npc_rifat` | yeni | Konsey pazar müfettişi · 'Kızıl Ölçü' | `node_ankara` | E |  |  |
| Tekne Ağası Hacı Bekir | `npc_hacibekir` | yeni | Konsey Karadeniz borç patronu | `node_samsun` | E |  |  |
| Kâtip Mahmut Efendi | `npc_mahmut` | yeni | Konsey ruhsat memuru · Sivas | `node_sivas` | E |  |  |
| Muhafız-başı Karakaş Doğan | `npc_karakas` | yeni | Konsey muhafızı · 'Kefilsiz avı' komutanı | `node_istanbul` | E |  |  |
| Boz Ömer | `npc_boz_omer` | yeni | Bozkır Kurtları reisi · kefilsiz eski kervan muhafızı | `node_haymana` | E |  |  |
| Şahmaran İzci Belkıs | `npc_belkis` | yeni | Kefil IV · Toros mağaralarının izcisi | `node_gulek_hani` | K |  |  |
| Kerem (Gezgin Kâtip) | `npc_kerem` | yeni | Gezgin kâtip · 'Gölge' (kız kardeşi Hümeyra uyuyor) | `node_konya` | E | ✓ |  |
| Ferhat Reis | `npc_ferhat` | yeni | Hayalet Kadırga kaptanı · eski kervancı | `node_bafra_hani` | E |  |  |
| Korsan Eskisi Yorgo | `npc_yorgo` | yeni | Ege gölge limanlarının kaptanı | `node_kusadasi` | E |  |  |
| Hatice (Sedef’in Annesi) | `npc_hatice` | yeni | Şifaiye kapısında bekleyen anne · Sedef’in annesi | `node_sivas` | K |  |  |
| Galatalı Nuri | `npc_nuri` | yeni | İstanbul söylenti tüccarı · Karakaş'ın muhbiri | `node_istanbul` | E |  |  |

> **Okuma:** *Düğüm* sütunu hikâyenin sahnelediği düğümdür; kanon `npcs.json` değerinden farklı olanlar için §6.5’te **presence override** tablosu vardır.

### 6.3 Yaylar ve ses kartları

*Format: **Yay** = Yalan → İhtiyaç/Hakikat; **Ses** = nasıl konuşur; **Üç satır** = gündüz, gece, kış (NPC `dayLine`/`nightLine`/`winterLine` alanlarına girer).*

| Ad | Rol | Yay (yalan → hakikat) | Ses | Üç satır |
|---|---|---|---|---|
| Gezgin (oyuncu) | Murad'ın çırağı/ortağı | Yalan: 'Kimseye güvenmeyen zarar görmez.' İhtiyaç: bedelini bilerek güvenmek. Hakikat: güven garanti edilemez, paylaşılır. | — | — |
| Hancı Hagop | Kefil I · Sultan Hanı Hancısı | Sözünü tutmak için gerçeği saklayan dürüst adam; sır ile kefaletin farkını öğrenir; hanı Üç Gün Kanunu'na dönüşür. | Kuru espri, çay ve börek diliyle konuşur; 'evlat' der; soruyu soruyla yanıtlar; bedeli açıkça söyler. | kanon satırları korunur [P] |
| Şifacı Defne | Yoldaş · Şifacı (Murad'ın bakıcısı, Zehra'nın yeğeni) | Yalan: 'Sır saklamak korur.' İhtiyaç: sırrı paylaşmak. Annesi gibi sevdiği teyzesi Zehra uyuyor; Murad'ı gizlice iyileştiriyor. | Sakin, kısa cümleler; bitki ve koku benzetmesi; kızınca sessizleşir. | kanon satırları korunur [P] |
| Matteo Conti | Yoldaş · Venedikli tüccar-haritacı (Murad'ın gizli ortağı) | Babasının borcu için bir kez sattı; yıllardır telafi ediyor. Kefil olunmayı hak edip etmediği sorusu. | Esprili, hesap-defter benzetmeleri, kendini küçümsemeyle savunur; ciddileşince şaka bırakır. | kanon satırları korunur [P] |
| Kaptan Eleni | Kefil V · Ege kaptanı | Özgürlük ile korumacılık arasındaki sınırı öğrenir; 'Vakit' parçasının kefili. | Sivri dilli, denizci deyimleri, doğrudan; övgüyü hakaret gibi yapar. | kanon satırları korunur [P] |
| Ahi Baba Süleyman | Kefil II · Ankara Lonca Reisi | Gelenek ile reform; icazeti 'ruhsat'a çevirmeyi reddeder; sonunda kendi kuralını esnetir. | Yavaş, atasözlü; 'eline, beline, diline' formülünü sınav gibi sorar. | kanon satırları korunur [P] |
| Reis Temel | Kefil III · Samsun taka reisi | Borç tekne düzenine boyun eğmiş denizciyi temsil eder; rızayı geri alır. | Karadeniz ağzı (‘uşağum’, ‘ha’), bol mizah, tehlikede sakin. | kanon satırları korunur [P] |
| İpekçi Emine Hanım | Kefil VI · Kapalıçarşı dokumacısı | Motiflerin anlamını bilen usta; kefaleti 'ödünç alınan ağırlık' olarak tanımlar. | Titiz, ölçülü, her şeyi dokuma diliyle (çözgü, atkı, düğüm) anlatır. | kanon satırları korunur [P] |
| Yaylalı Zeynep | Yoldaş · peçeli ulak (Murad'ın eski çırağı) | Murad'a borçlu, sözünü hiç bozmayan haberci; yüzünü açmanın bedelini ödemiştir. | Kemençe ve yayla benzetmeleri, kısa şarkı mırıltısı; sır tutar ama yalan söylemez. | kanon satırları korunur [P] |
| Kervancı Mehmet | Kayserili kervancı · Borç Defteri sahibi | Kefilsiz aileleri deftere geçiren tek tüccar; defteri ortaya çıkar. | Rakam konuşur; her şeyi kâr-zarar ile özetler ama deftere yazmadığı şeyi saklar. | kanon satırları korunur [P] |
| Sofçu Selma | Ankara tiftik dokumacısı (babası uyuyor) | Uyuyan babasının yatak bedelini ödemek için gece çalışır. | Yorgun ama neşeli; kumaş benzetmeleri; dert anlatmaz, iş anlatır. | kanon satırları korunur [P] |
| Demirci Dursun Usta | Sivas demircisi · anahtar ve sahte parça ustası | Kızının düğünü ve ocağı arasında kalır; çıraklığı geleneksel öğretir. | Az konuşur, çekiçle noktalar; 'örs yalan söylemez'. | kanon satırları korunur [P] |
| Baharatçı Selin | Mersin baharatçısı · Rüstem'in rakibi, Defne'nin kuzeni | Baharat şifresini bilen; Rüstem'in sigortasına karşı dürüst ticaret. | Pazarlıkçı, kokular üzerinden insan okur; mizah keskin. | kanon satırları korunur [P] |
| Toroslu Yörük Ali | Gülek geçidi kılavuzu | Geçidin hafızası; yörük konukseverliği Üç Gün Kanunu'nun yaşayan örneği. | Yörük ağzı, yavaş, hayvan benzetmeleri; 'misafir' kelimesini ciddiye alır. | kanon satırları korunur [P] |
| Zeytinci Ayşe | Aydın bağ-incir ustası (kocası Hasan uyuyor) | Kocasının uykusunu 'hastalık' sanarak yıllarca bakar; gerçeği öğrenince öfkelenir. | Sıcak, bereket dili; içten kızdığında ses yükseltmez, incir sunar. | kanon satırları korunur [P] |
| Galatalı Hancı Kirkor | İstanbul hancısı · Hagop'un kuzeni | Han-hub; Nuri'yi izler; Hagop ile aynı sözle bağlıdır. | Dedikoducu şakacı; her şeyin bir fiyatı olduğunu söyler, sonra bedava verir. | kanon satırları korunur [P] |
| Ustan Murad | Altın Kervan ustası · eski Mühürdar (Sivas) | Yalan: 'Mührü saklarsam kimse bir daha uyumaz.' Uyuyan karısı Zehra için 24 yıl; mektuplarla öğretir, ama kaçar. | Mektupta zanaat benzetmesi ve kuru şefkat; yüz yüzeyken sözcük bulamaz. | **Gündüz:** Elin demirle konuşuyor evlat; dilini de öğren. · **Gece:** Geceleri en doğru mektuplar yazılır; en doğru pişmanlıklar da. · **Kış:** Kış, her sözü bir kez daha tartar. |
| Başkâtip Zümrüt Hatun | Kızıl Mühür Konseyi başkanı | Yalan: 'Güvence olmadan güven olmaz.' Kızı Nare 24 yıldır uyuyor; ahdi yanlış yazdı (süresiz). | Kibar, ölçülü, hiç ses yükseltmez; çoğul konuşur ('biz'); sözünü tutar. | **Gündüz:** Sözün ağırlığı kâğıda geçince hafifler; biz o ağırlığı taşırız. · **Gece:** Gece defterler konuşur; sabah kapatırız. · **Kış:** Kış, borçların en gerçek mevsimidir. |
| Sarraf Rüstem Ağa | Konsey sarrafı · 'Üç Damga Sigortası' satıcısı | Korkunun tüccarı; riski yaratıp sigortasını satar; hesap düşünce çöker. | Cömert görünür, her cümlenin sonunda bir fiyat; korkunca kibarlaşır. | **Gündüz:** Güven mi? Güven pahalı bir mal, ben ucuzluyorum dostum. · **Gece:** Gece sigorta satmak zordur; herkes uyanık korkar. · **Kış:** Kışın risk artar, primler de. |
| Kadı Nusret Efendi | Konsey hakimi · Ege Şifaiye müdürü | Vicdanı olan suç ortağı; Muhakeme'de safını değiştirir. | Yumuşak, hukuk terimleriyle kendini haklı çıkarır; yalan söylemez, eksik söyler. | **Gündüz:** Hastalarımız huzurla yatıyor; huzur da bir hizmettir. · **Gece:** Koğuşta gece sessizdir; sessizlik de bir ilaçtır. · **Kış:** Kış uykusu diye bir şey vardır, bilirsiniz. |
| Muhtesib Rıfat Bey | Konsey pazar müfettişi · 'Kızıl Ölçü' | Ölçü ve düzen takıntılı; 'adil ölçü' ile 'tek ölçü'yü karıştırır. | Nazik, madde madde konuşur, her şeyi sayar. | **Gündüz:** Ölçü herkese aynıysa adalet de aynıdır. · **Gece:** Geceye de bir ölçü gerekir, saat dokuzda kapanış. · **Kış:** Kış fiyatları tebliğ edilmiştir. |
| Tekne Ağası Hacı Bekir | Konsey Karadeniz borç patronu | Borçla insan tutar; defteri yanınca kimseye ihtiyacı kalmaz. | Babacan, 'evladım', her konuşma bir nasihatle başlar bir tehditle biter. | **Gündüz:** Borç da bir hayır, insanı bağlar uşağum. · **Gece:** Gece tekneler gelir, hesap sabaha kalır. · **Kış:** Kış balığı borç ödemez. |
| Kâtip Mahmut Efendi | Konsey ruhsat memuru · Sivas | Kötü değil, sıradan; emri uygular. Sonunda tanıklık eder. | Resmî, kırmızı mum kokusu, 'usulen' sözcüğünü sever. | **Gündüz:** Usulen bakacağız, yalnızca usulen. · **Gece:** Gece mühür basılmaz, usul böyle. · **Kış:** Kış, ruhsatlar için yenileme mevsimidir. |
| Muhafız-başı Karakaş Doğan | Konsey muhafızı · 'Kefilsiz avı' komutanı | Boz Ömer'in eski silah arkadaşı; Kara Kış'ta kervanı koruyamadı; Zümrüt'e borçlu. | Az, ağır, askerî; soru sormaz, emir verir; sustuğunda en çok söyler. | **Gündüz:** Düzen sessizlikle başlar. · **Gece:** Gece nöbet, sabah rapor. · **Kış:** Kışın dağ yolları kapanır; kimse kaçamaz. |
| Boz Ömer | Bozkır Kurtları reisi · kefilsiz eski kervan muhafızı | Karakaş'ın eski dostu; kefilsiz bırakıldı; Karar 1 ona bağlıdır. | Bozkır sertliği, kısa; 'kurt sürüden ayrılmaz' der; yardımı borç yapmaz. | **Gündüz:** Kurt sürüden ayrılmaz; ayrılanı da sürü bulur. · **Gece:** Gece ateşi söndürme, kurtlar da üşür. · **Kış:** Bozkırda kış, herkesin kefilidir. |
| Şahmaran İzci Belkıs | Kefil IV · Toros mağaralarının izcisi | Şahmaran ahdinin gözcüsü; sırrı saklamanın ve ifşanın bedelini tartar. | Fısıltıya yakın konuşur, yılan benzetmeleri; yalan söylemez, eksik söyler. | **Gündüz:** Mağara sözünü unutmaz. · **Gece:** Geceleri yılanlar dinler. · **Kış:** Kışın pullar uyur, sözler uyumaz. |
| Kerem (Gezgin Kâtip) | Gezgin kâtip · 'Gölge' (kız kardeşi Hümeyra uyuyor) | Yalan: 'Küçük ihanetler büyük bedelden ucuzdur.' Kız kardeşinin yatak bedelini ödemek için Konsey'e yazıyor. | Güler yüzlü, yol notları tutar, alıntı yapar; yalan söylerken ayrıntı artırır. | **Gündüz:** Yol notu: her han bir hikâyenin ortasında kurulmuş. · **Gece:** Geceleri kandil altında en doğru notlar yazılır. · **Kış:** Kış yolculuğu, kâtibin dostu. |
| Ferhat Reis | Hayalet Kadırga kaptanı · eski kervancı | Murad'ın gizli deniz ağı; kefilsizleri ve defterleri taşır. | Fenersiz gece dili; işaret, fener, ses; az ve kısa. | **Gündüz:** Fenersiz geçmek için feneri iyi bilmek gerek. · **Gece:** Gece benim gündüzümdür. · **Kış:** Kışın sis kalın, kaçak ince. |
| Korsan Eskisi Yorgo | Ege gölge limanlarının kaptanı | Eski korsan, şimdi 'gölge liman' tüccarı; Karar 2'nin Kurnazlık kapısı. | Şakacı, bol hikâye, hepsi biraz abartılı; ciddileşince ad verir. | **Gündüz:** Korsanlığı bıraktım; bıraktığımı herkes bilmiyor. · **Gece:** Geceleri liman kimseye ait değil. · **Kış:** Kış denizinde yalnız aptallar ve ben yüzer. |
| Hatice (Sedef’in Annesi) | Şifaiye kapısında bekleyen anne · Sedef’in annesi | Kızını ‘aile kefili’ olarak bir mum mührüne bastıran düzene karşı her sabah kapıda bekler; bedelsiz iyiliğe güvenmez, bedeli söylenen iyiliği kabul eder; Muhakeme tanığıdır. | Kısa, yorgun, küçük ayrıntılardan konuşur; kızını anlatırken şimdiki zaman kullanır. | **Gündüz:** Kapı açılmaz, ben de gitmem. · **Gece:** Gece de buradayım; yalnız şal kalınlaşır. · **Kış:** Kış kapının önünü ağırlaştırır. |
| Galatalı Nuri | İstanbul söylenti tüccarı · Karakaş'ın muhbiri | Her masada fısıldar; iki tarafa da satar; son sahnede tarafını seçer. | Fısıltı, yarım cümle, 'duydum ki'. | **Gündüz:** Duydum ki… yok, söylememeliyim. · **Gece:** Gece konuşmaz, fısıldar. · **Kış:** Kış, dedikodunun hasat mevsimi. |

**Ses kuralları (özet; ayrıntı §17.1; kartlar ve ses imzası §6.8–§6.16):**
- Hagop **soruyu soruyla** yanıtlar, **bedeli açıkça** söyler; Mahmut “usulen” der; Zümrüt çoğul (“biz”) konuşur ve *asla ses yükseltmez*; Rüstem her cümleye bir *fiyat* ekler; Kerem **yalan söylerken ayrıntıyı çoğaltır** (oyuncunun *adil ipucu*, P41); Murad *yüz yüzeyken sözcük bulamaz* ama mektupta kıvraktır.
- **Yabancı karakterler (Matteo, Eleni, Hagop, Kirkor):** aksanla değil, **iş/borç/bakış** ile ayrılır; Venedikli “kâğıt-defter”, Rum “güverte-meltem”, Ermeni “han-börek-sayım” sözcüklerini kullanır, **klişe değil işlevsel** olarak.

### 6.4 Uyuyanlar — hikâyenin görünmez kadrosu

Uyuyanlar *konuşmaz* ama hikâyeyi taşırlar: her biri bir **yatak numarası**, bir **ad** ve bir **bedel**dir (Kanun 5 — ak damga).

| Uyuyan | Kim için / nerede | Hangi ahit | Perde’ler |
|---|---|---|---|
| **Zehra** | Murad’ın karısı, Defne’nin teyzesi; Göreme yeraltında, Murad’ın yanında | Kara Kış ambar ahdi (süresiz) | P44–P46 (sahnede); kaderi P62 sonlarında belirlenir (§11.1) |
| **Nare** | Zümrüt’ün kızı (17); Konsey’in gizli odası | Kara Kış ambar ahdi | P39 (ilk ima), R7 (P46), P61 |
| **Hümeyra** | Kerem’in kız kardeşi; Efes Büyük Koğuş, yatak 114 | Borç/yatak bedeli ahdi | P36 (ilk ima), R9 (P41) |
| **Hasan** | Zeytinci Ayşe’nin kocası; Efes (3 yıldır) | Borç ahdi | P31, P32, P54 |
| **Kostas** | Eleni’nin tayfası; Efes | Borç ahdi (Eleni yatak bedelini öder) | P30, P32, P54 |
| **Selma’nın babası** | Ankara; “alt koğuş” riski | Yatak bedeli | P8–P13 (Selma yan yayı), P58, P60 |
| **Sedef** | Sivas Şifaiyesi; annesi **Hatice** kapıda bekler | “Aile kefili” (mum mührü, *zorlu rıza*) | P3, P6, P58, `q_uyku_sivas` |
| **İsmail** | Samsun balıkçısı; oğlu **Cemil** feneri yakmaya devam eder | Hacı Bekir sözleşmesi (yatak bedeli maddesi) | P18, P58 (Cemil: P60’ta tanık) |

> Sekiz uyuyan **bilerek** yalnız sekizdir: Muhakeme’de (§11.3) *tanık* olarak 17 kişi çağrılır, ama oyuncu hepsini tanımaz; uyuyanlar, “ölçekleme”nin yüzünü gösteren **isimli** örneklerdir. Her uyuyanın bir **geri dönüşü** de vardır; sonlara göre uyanış biçimi şöyledir (ayrıntı §11.1): **A** bir mevsimde kademeli · **B** ahit sahipleri uyanır, **Zehra yönetilen uykuda kalır** · **C/C2** hepsi hemen · **D** bir yılda, kimse zorlanmadan.

### 6.5 Presence override ve kimlik uyumsuzlukları [P]

| Ad | Kimlik | Kanon ev düğümü | Kanon bölge | Ev dışı Perde / sahnelendiği Perde | Durum |
|---|---|---|---|---|---|
| Şifacı Defne | `npc_defne` | `node_goreme` | sivas | 13 / 19 | **çelişki** — kayıt kendi içinde tutarsız: `regionId` sivas, düğümün bölgesi ic_anadolu |
| Kaptan Eleni | `npc_eleni` | `node_istanbul` | — | 9 / 9 | **çelişki** — kanonda `regionId` yok |
| Baharatçı Selin | `npc_akdeniz_defne_kuzeni` | `node_mersin` | akdeniz | 5 / 6 | ziyaret: Perde’ye göre geçici yer |
| Matteo Conti | `npc_matteo_conti` | `node_istanbul` | marmara | 4 / 10 | yoldaş: oyuncuyla seyahat eder (Perde geçersiz kılması) |
| Sofçu Selma | `npc_ankara_selma` | `node_ankara` | ic_anadolu | 4 / 7 | ziyaret: Perde’ye göre geçici yer |
| Ahi Baba Süleyman | `npc_ankara_ahi` | `node_ankara` | ic_anadolu | 3 / 8 | ziyaret: Perde’ye göre geçici yer |
| Demirci Dursun Usta | `npc_sivas_dursun` | `node_sivas` | sivas | 3 / 4 | ziyaret: Perde’ye göre geçici yer |
| Kervancı Mehmet | `npc_mehmet` | `node_kayseri` | — | 3 / 3 | **çelişki** — kanonda `regionId` yok; `node_kayseri` nodes.json’da yok |
| Toroslu Yörük Ali | `npc_akdeniz_kaya_kardesi` | `node_mersin` | akdeniz | 3 / 4 | ziyaret: Perde’ye göre geçici yer |
| Zeytinci Ayşe | `npc_ege_zeytin` | `node_aydin` | ege | 3 / 6 | ziyaret: Perde’ye göre geçici yer |
| Reis Temel | `npc_karadeniz_temel` | `node_samsun` | karadeniz | 2 / 9 | ziyaret: Perde’ye göre geçici yer |
| Yaylalı Zeynep | `npc_karadeniz_zeynep` | `node_samsun` | karadeniz | 2 / 7 | yoldaş: oyuncuyla seyahat eder (Perde geçersiz kılması) |
| Hancı Hagop | `npc_hanci_hagop` | `node_sultan_hani` | sivas | 1 / 8 | ziyaret: Perde’ye göre geçici yer |
| İpekçi Emine Hanım | `npc_marmara_emine` | `node_istanbul` | marmara | 1 / 5 | ziyaret: Perde’ye göre geçici yer |
| Galatalı Hancı Kirkor | `npc_marmara_hagop_kuzeni` | `node_istanbul` | marmara | 0 / 4 | ev düğümünde |

*Yeni* NPC’ler (Kerem dahil 15 kişi) kanonda kayıtlı değildir; kayıtları `npcs_additions.json` ile eklenir (§14.3.1), bu yüzden yukarıdaki kanon karşılaştırmasına girmezler. Perde başına `nodeId`/`npcs` alanı kanon NPC kaydını **değiştirmeden** sahnenin yerini belirler (§14.2.3).

**Kimlik uyumsuzlukları** (kanon `st_*` hedefi ↔ kitap kimliği):

| Kanon kimliği | Kitap kimliği | Neden |
|---|---|---|
| `npc_kervanci_mehmet` | `npc_mehmet` | st_5/st_7 hedefi; npcs.json'da regionId yok, node_kayseri nodes.json'da yok |
| `npc_kaptan_eleni` | `npc_eleni` | st_12–14 hedefi; npcs.json'da regionId yok, node_istanbul'da duruyor (hikâye Ege'de) |

**Okuma.** Yoldaşlar (Defne, Matteo, Zeynep, Kerem) hikâye boyunca oyuncuyla **seyahat eder**; bu yüzden sahnelendikleri düğüm kanondaki “ev” düğümlerinden farklıdır. Bu bir hata değil, tasarımdır — ama motorun han kartı mantığı (NPC’yi bölge/düğüm alanından gösterir) bunu bilmez. Gerçek **çelişkiler** yalnızca ev düğümü *olmayan* ya da kendi içinde tutarsız kayıtlardır (Mehmet, Eleni, Defne).

**Çözüm [Ö] — üç katman:**
1. **Kimlik:** `npc_kervanci_mehmet` ve `npc_kaptan_eleni` **hiçbir yerde kullanılmaz**; kitabın tüm verisinde `npc_mehmet` / `npc_eleni` geçer (kanon `st_*` adımlarının göçü §14.8).
2. **Veri düzeltmesi:** `npcs.json`’a eksik `regionId` eklenir (Mehmet → `ic_anadolu` ve düğümü `node_ankara`, ya da `nodes.json`’a `node_kayseri` eklenir; Eleni → `ege`, düğümü `node_aydin`); Defne’nin `node_goreme` (ic_anadolu) ile `regionId: sivas` çelişkisi `ic_anadolu`’ya çevrilir ve Sivas’taki Gökçepınar sahneleri 3. katmanla çözülür.
3. **Perde *presence* geçersiz kılma:** Perde etkinken o Perde’nin `nodeId`/`regionId` alanı sahnenin yerini, `npcs` alanı o yerde bulunan kişileri tanımlar; han kartı ve yolculuk bu geçici kayda bakar. Perde bitince NPC kendi evine döner. Böylece kanon NPC kayıtlarına *dokunmadan* seyahat eden yoldaşlar mümkün olur (iş paketi §14.10 WP-3).

### 6.6 İlişki ağı (kim kime bağlı)

| Bağ | Kim — kim | Hikâyede |
|---|---|---|
| **Altın Kervan (−40)** | Murad · Hagop · Karakaş · Boz Ömer · Aldo Conti | Hagop Kefil I; Karakaş ve Ömer *karşı kamplarda* (R2, P59); Aldo’nun oğlu Matteo |
| **Aile** | Zehra (uyuyor) – Defne (yeğeni) – Selin (Defne’nin kuzeni) | Defne Murad’a bakar; Selin Rüstem’in rakibi |
| **Anne–çocuk** | Zümrüt – Nare (uyuyor); Hatice – Sedef (uyuyor) | İki anne, iki tavır: *ahdi sürdür* ↔ *kapıda bekle* |
| **Kardeş** | Kerem – Hümeyra (uyuyor) | “Gölge” bu bağ yüzünden doğar |
| **Ustalık** | Murad → Zeynep (eski çırağı), oyuncu (köken varyantı) | Mektup taşıyıcıları |
| **Han ağı** | Hagop – Kirkor (kuzen); Belkıs – Yörük Ali – Selin | Üç Gün Kanunu’nun yaşayan örnekleri |
| **Düzen kolları** | Mahmut (ruhsat) · Rıfat (ölçü) · Bekir (borç) · Rüstem (sigorta) · Nusret (huzur) · Zümrüt (iyi niyet) · Karakaş (düzen) | R4 (P24): tek gövde |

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
| 6 | NPC↔NPC **düetler** ve **diyalog kipleri** (solo/ikili/tanık/topluluk) | 21 düet, 7 kip, 66 sahne kartı | §6.12–§6.15 |
| 7 | Ses ayrımı, isim bütçesi, doğrulama | C01–C20 | §6.16–§6.18 |

**Mevcut kadroda bulduklarımız [P → Ö].** Kanonda her NPC için *ad, rol, bölge, düğüm, tek satır ses ve yay* vardı (§6.2–§6.3); istek/ihtiyaç ayrımı, kör nokta, yara, sahne amaçları ve diyalog kipleri **yoktu**. Betikle taranınca şunlar çıktı:

| # | Bulgu | Etki | Çözüm |
|---|---|---|---|
| **K-1** | Kayıtlar yalnız ad/rol/ses/yay; psikolojik katman ve sahne amacı yok | Aynı sözcükleri paylaşan karakterler karışır; yazar her sahnede yeniden karar verir | 32 kart (§6.10–§6.11) |
| **K-2** | Karakterlerin *tema yanıtı* ayrışmamış | Truby artıklığı: iki karakter aynı işi görür | Cevap matrisi + **C03** |
| **K-3** | Diyalog kipleri tanımsız: her sahne “oyuncu ↔ NPC” sanılır | NPC↔NPC ve solo sahneler yazılmaz; dünya oyuncuya bağlı kalır | 7 kip, 66 sahne kartı (§6.14–§6.15) |
| **K-4** | Yoldaş/rakip çiftlerinin *kendi aralarında* sahnesi yok | “Karakterler hikâyeyi taşır” hissi oluşmaz | 21 düet (§6.12) |
| **K-5** | **Uzun yokluklar:** kuralı uygulanan 27 karakterin **21**’i kural dışı; en uzun boşluk **44 Perde** | Karakter unutulur; Muhakeme’de oyu/tanıklığı duygusuz kalır | 66 uzak varlık kanalı → kural dışı **0**, en uzun boşluk **19** (§6.13) |
| **K-6** | Dört **veri tutarsızlığı:** P42’de “Matteo’nun kefaletiyle ateşkes” seçeneği var ama Matteo sahnede yok; P58 özeti Hatice’nin geldiğini söyler ama listede yok; P56’da altı Kefil’den yalnız biri sahnede; F2’nin “kuyruksuz ğ” ipucunun tohumu eksik | Mantık hatası; seçenek sahnesiz | Verilere yama: P42 `npcs`+Matteo; P58 `npcs`+Hatice; P56 `npcs`+5 Kefil; `fs_hagop_el` tohumu (defter **68** tohum) |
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

| Karakter | Katman | Anahtar cevap | Tema sorusuna cevabı | Kör noktası |
|---|---|---|---|---|
| Gezgin (oyuncu) | A · çekirdek | **Bedel** | Güven garanti edilemez; bedeli görünür kılınıp paylaşılırsa verilebilir. | Bedeli paylaşmak, her yükü herkesle bölmek demek değildir; kimin neyi taşıyacağı da seçimdir. |
| Hancı Hagop | A · çekirdek | **Söz** | Söz tutulur; ama bedeli açıkça söylenir. | Sözü tutmak için gerçeği saklamak da bir bedeldir; başkasının payına düşer. |
| Şifacı Defne | A · çekirdek | **Koruma** | Sır korur — ta ki paylaşılıp yük hafifleyene dek. | Koruduğunu sandığı kişiyi (Murad, Zehra) karar hakkından yoksun bırakır. |
| Kerem (Gezgin Kâtip) | A · çekirdek | **Küçük ihanet** | Küçük bir ihanet, büyük bir bedelden ucuzdur. | Ucuz sandığı ihanet, ödemek istediği bedeli çoğaltır; kefilsiz kalır. |
| Matteo Conti | A · çekirdek | **İkinci şans** | Bir kez yanlış yapan hep yanlış değildir; ama telafi yazılı ve görünür olmalı. | Telafiyi defter gibi tutar; af dilemeyi ve af almayı hesapla karıştırır. |
| Başkâtip Zümrüt Hatun | A · çekirdek | **İyi niyet** | Güven, güvenceyle ayakta kalır; iyi niyet tek başına kimseyi doyurmaz. | Güvence, bedeli başkasına yüklemenin kibar adıdır; iyi niyet hatayı örtmez. |
| Ustan Murad | A · çekirdek | **Tek yük** | Yükü tek başıma taşırsam kimse bir daha uyumaz. | Tek başına taşımak da bir tekeldir; Konsey’in tekelinin yüzü ters çevrilmiş hâli. |
| Ahi Baba Süleyman | A · kefil | **Emek** | Emeğin kuralı vardır; kuralı bükmeden de adil olunur. | Kural, kuralı yapanı değil kuralın dışında kalanı eler. |
| Reis Temel | A · kefil | **Rıza** | Rıza, ‘hayır’ diyebilen birinin ‘evet’idir. | ‘Hayır’ demek tek başına bedeli kaldırmaz; tayfa ona bağlıdır. |
| Yaylalı Zeynep | A · kefil | **Yüz** | Yüzünü açmak da bir güvendir; ama sözünü bozmayan yüz örtülü de olsa güvenilirdir. | Peçe, sözü korur ama kendisini de yalnız bırakır. |
| Şahmaran İzci Belkıs | A · kefil | **Sır** | Sır saklamak da açmak da bedeldir; gözcünün işi bedeli tartmaktır. | Tartarken harekete geçmeyi geciktirir; mağara sabır ister, insan acele eder. |
| Kaptan Eleni | A · kefil | **Vakit** | Özgürlük, bedeli paylaşabilmek için vakit ayırmaktır. | Vakit ayırmak, yardımı geç kabul etmekle karıştırılabilir; fener tek başına yanmaz. |
| İpekçi Emine Hanım | A · kefil | **Kefalet** | Kefalet, ödünç alınan bir ağırlıktır; sigortalanırsa ağırlık kaybolmaz, yalnız el değiştirir. | Ağırlığı görünür kılmak her zaman yetmez; taşıyan da taşıtanı seçer. |
| Muhafız-başı Karakaş Doğan | A · kefil | **Düzen** | Düzen sessizlikle başlar; sorular sonra gelir. | Sessizlik, düzenin ilk kurbanını (eski dostu) görünmez kılar. |
| Kâtip Mahmut Efendi | B | **Usul** | Usul beni de, düzeni de korur. | Usul, kimin adına işlediğini sormayı unutturur. |
| Demirci Dursun Usta | B | **Örs** | Örs yalan söylemez; dövenin eli söyler. | Dövdüğü sahte parçayı ‘zanaat’ saymak, örsün doğruluğunu bozar. |
| Sofçu Selma | B | **Onur** | Dert anlatmam; iş anlatırım. İş onurdur. | Onur, yardım istemeyi ağırlaştırır. |
| Muhtesib Rıfat Bey | B | **Ölçü** | Ölçü herkese aynıysa adalet de aynıdır. | Adil ölçü ile tek ölçüyü karıştırır; kefe, tartılanı görmez. |
| Boz Ömer | B | **Sürü** | Kurt sürüden ayrılmaz; sürünün dışına güvenmek pahalıdır. | Sürü dışını düşman saymak, sürüyü de küçültür. |
| Tekne Ağası Hacı Bekir | B | **Borç** | Borç bir hayırdır; insanı bağlar, bağlanan düşmez. | Bağlanan insan düşmez ama kımıldayamaz de. |
| Ferhat Reis | B | **Gizli yol** | Fenersiz geçmek için feneri iyi bilmek gerek. | Gizli yolda herkes kefilsizdir; görünmezlik de bir tekeldir. |
| Baharatçı Selin | B | **Dürüst ticaret** | Pazarlık bir tokalaşmadır; kemiği kırarsan el kalmaz. | Dürüst ticaret de kendi ağırlığını başkasına taşıtabilir. |
| Toroslu Yörük Ali | B | **Konukluk** | Misafir üç gün sorulmaz; dördüncü gün ocağın bedelini söyler. | Konukluk, gelmeyeni (kefilsizi) davet etmeyi unutturabilir. |
| Sarraf Rüstem Ağa | B | **Sigorta** | Riski yayarım; güveni ucuzlatırım. | Primi, başkasının uykusuyla öder; ucuzlatılan şey güven değil, kefildir. |
| Zeytinci Ayşe | B | **Bakım** | Bakmak sevgidir; bakıp sormamak ise suskunluktur. | Bakım, gerçeği bilmeyi ertelemek için sığınak olur. |
| Kadı Nusret Efendi | B | **Huzur** | Hastalarımız huzurla yatıyor; huzur da bir hizmettir. | Huzur, sorulmamış sorunun sessizliğidir. |
| Galatalı Hancı Kirkor | B | **Cömertlik** | Her şeyin bir fiyatı vardır — bu çorbanın dışında. | Cömertlik, bedeli kendi cebinden ödeyene yük olur. |
| Galatalı Nuri | B | **Söylenti** | Her taraf bir söylentiye muhtaçtır; ben satıcıyım. | İki tarafa satan, iki tarafın da güvenini yitirir. |
| Hatice (Sedef’in Annesi) | C · kameo | **Sebat** | Bedelsiz iyiliğe güvenmem; bedeli söylenen iyiliği kabul ederim. | Bekleyişi, yardımı geç kabule dönüştürebilir. |
| Kervancı Mehmet | C · kameo | **Hesap** | Rakamlar yalan söylemez; yazılmayan sayfa da bir hesaptır. | Yazdığı kadar görür; yazmadığını saklar. |
| Korsan Eskisi Yorgo | C · kameo | **Gölge liman** | Kimsenin olmayan liman, herkesin yarısıdır. | Gölge liman, bedeli görünmez kılar. |
| Yeşil Hırkalı Yolcu (Hızır) | H · sessiz tanık | **Tanıklık** | (Konuşmaz.) Tanıklık eder; bedeli göstermeye yardım eder, yerine ödemez. | — |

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

#### Gezgin (oyuncu) — Başrol (Protagonist)

*Katman: A · çekirdek · ilk sahne: — · anahtar cevap: **Bedel** · yay: Olumlu değişim (Yalan → Hakikat)*

| Alan | İçerik |
|---|---|
| Tema yanıtı | Güven garanti edilemez; bedeli görünür kılınıp paylaşılırsa verilebilir. |
| Kör nokta | Bedeli paylaşmak, her yükü herkesle bölmek demek değildir; kimin neyi taşıyacağı da seçimdir. |
| İstek (want) | Murad’ı bul; pusulanın ve mektubun ardındaki gerçeği öğren. |
| İhtiyaç (need) | Kefil olmayı öğren: bedelini bilerek güvenmek. |
| Yalan | Kimseye güvenmeyen zarar görmez. |
| Yara (ghost) | Murad’ın ‘ölümü’: usta seni bıraktı; sen bırakılmaktan korkarak kimseye bağlanmadın (köken varyantıyla somutlaşır, §6.1). |
| Kusur | Kontrolü bırakamamak; yardımı borç, borcu zincir saymak. |
| Sır | — |
| Taktik | Dört ton — Merhamet · Kurnazlık · Yiğitlik · Hikmet — oyuncunun ‘taktik’ yelpazesidir (§17.2) |
| İşaret (tell) | Oyuncu adı/cinsiyeti metne gömülmez; başkalarının hitabı (evlat, yolcu, usta) kim olduğunu söyler |
| Ses imzası | — — yasak: Gezgin’e ad ve cinsiyet atfeden satır |
| Örnek satır | (Gezgin’in sesi dört tonla kurulur) |

**Kırılma noktaları (beat):**

- P1 · sahne — Yalan görünür: pusulayı kimseye göstermek istemezsin
- P7 · sahne — İlk kefalet: avucunu bilerek basarsın; yalan ilk kez çatlar
- P14 · sahne — Bozkır Geçidi (1. kırılma): yalnız geçmek yerine birlikte geçmeyi seçersin
- P32 · sahne — Büyük Koğuş (orta nokta): uyuyanlar kefildir; ‘güvenmemek de bir bedeldir’ sezgisi
- P42 · sahne — Rehine (en dip): yalan geri döner — ‘yalnız yürürüm’
- P46 · sahne — Kapak okunur: yalanın ilk yarısı düzeltilir (‘…bedelini bilmeden’)
- P56 · sahne — Kefil Sofrası: bedeli ortak sofraya koyarsın
- P62 · sahne — Kadim Mühür: hakikati eyleme çevirirsin (son seçim)

#### Hancı Hagop — Rehber (Guardian) · Kefil I

*Katman: A · çekirdek · ilk sahne: P1 · anahtar cevap: **Söz** · yay: Düz yay → küçük olumlu değişim*

| Alan | İçerik |
|---|---|
| Tema yanıtı | Söz tutulur; ama bedeli açıkça söylenir. |
| Kör nokta | Sözü tutmak için gerçeği saklamak da bir bedeldir; başkasının payına düşer. |
| İstek (want) | Hanı açık tutmak; Murad’a verdiği sözü bozmadan seni korumak. |
| İhtiyaç (need) | Sırrı kefaletten ayırmak: söz tutmak, gerçeği saklamak demek değildir. |
| Yalan | Sözü tutmak için gerçeği saklamak doğrudur. |
| Yara (ghost) | −24’te Murad ayrılırken ‘sözümü sakla’ dedi; Hagop kaldı. Hanı da sözü de tek başına taşımak onu kuru bir esprinin ardına sakladı. |
| Kusur | Yarım gerçekle idare etmek; soruyu soruyla geçiştirmek. |
| Sır | Kapı Taşı’nı ve Parça I’i üç yıl sessizce bekledi; Murad’a ‘pusula dönmeden söyleme’ sözü verdi. |
| Taktik | Soruyu soruyla yanıtlar; şakayla yumuşatır, sonra bedeli tek cümlede açıkça söyler · Yemek ikramıyla konuyu değiştirir |
| İşaret (tell) | Çay bardağını çevirir; cevabı geciktirir (yalan söylemez, geciktirir) |
| Ses imzası | `evlat`, `çay` — yasak: ‘yolcu’ (Mahmut’un sözcüğü) |
| Örnek satır | “Çay soğuyor, evlat. Soruyu bırak, soğuyan çayın bedelini öde.” · “Bedelini söyleyeyim: iki gün, bir söz, bir de kapının açık kalması. Fazlası yok.” |

**Kırılma noktaları (beat):**

- P1 · sahne — Yarım gerçekle karşılar: çayı doldurur, pusulaya ‘bazen döner’ der
- P6 · sahne — Kapı Taşı: ‘kapı’ sözcüğünü ilk kez açıkça söyler; yılların sırrı çatlar
- P7 · sahne — İlk Söz: kefalet törenini yönetir; bedeli açıkça söyler — yalanın ilk kırığı
- P28 · kanal — Han Köşesi 3: han defterinden bir satır gösterir (kuyruksuz ‘ğ’ — F2 için adil ipucu)
- P50 · sahne — Han Kanunu: kendi kefilliğini sana bedelini sayarak sunar (sır ≠ kefalet)
- P56 · sahne — Kefil Sofrası: ocağı ortak sofraya açar — ‘sakladığım bir şey kalmadı’
- P63 · sahne — Han Üç Gün Kanunu’na döner: ilk misafire bedelsiz çorba

#### Şifacı Defne — Yoldaş (Sidekick) · Şifacı

*Katman: A · çekirdek · ilk sahne: P3 · anahtar cevap: **Koruma** · yay: Olumlu değişim (Yalan → Hakikat)*

| Alan | İçerik |
|---|---|
| Tema yanıtı | Sır korur — ta ki paylaşılıp yük hafifleyene dek. |
| Kör nokta | Koruduğunu sandığı kişiyi (Murad, Zehra) karar hakkından yoksun bırakır. |
| İstek (want) | Murad’ı ve uyuyan teyzesi Zehra’yı korumak; sırrı saklı tutmak. |
| İhtiyaç (need) | Sırrı paylaşmak: yükü bölmek, yardım istemek. |
| Yalan | Sır saklamak korur. |
| Yara (ghost) | Zehra uyuduğunda küçüktü; yetişkinlerin ‘sus, korur’ dediği bir odada büyüdü. |
| Kusur | Yarım yanıt verir; kızınca sessizleşir ve kapanır. |
| Sır | Murad Göreme’de yaşıyor; tonik ağı onun işi; Zehra uyuyor. |
| Taktik | Kısa cümle; susarak soru sorar · Bitki ve koku benzetmesiyle konuyu yönlendirir |
| İşaret (tell) | Kızınca sessizleşir · Elleri hep bir şey ayıklar (kekik, yaprak) |
| Ses imzası | `kekik` — yasak: Bağırmaz |
| Örnek satır | “Kekik sıkılmaz, hafifçe ezilir; kokusu kendiliğinden gelir. İnsan da öyle.” · “Bunu şimdi sormanı istemiyorum. Sonra soracaksın, biliyorum.” |

**Kırılma noktaları (beat):**

- P3 · sahne — Kaçamak: ‘Sedef’e bakmam lazım’ — gözlerini kaçırır
- P9 · sahne — Tonik: Selma’nın babasına giden şişenin kokusu kapaktaki kekikle aynıdır (ipucu)
- P12 · sahne — Kekik Kokusu (kalp 30): ilk yakınlık
- P18 · kanal — Tonik şişesinin mantarına sarılı kekik notu: yokluğu bir ipucudur
- P31 · sahne — Yarım sır: tonik sandıkları Efes’e; kimin için olduğunu söylemez
- P45 · sahne — Defne’nin Sırrı (kalp 60): ‘Zehra’ya bakıyorum’ itirafı
- P56 · sahne — Kefil Sofrası: yükü ilk kez paylaşır
- P63 · sahne — Epilog: sırsız bir sofra

#### Kerem (Gezgin Kâtip) — Yoldaş-kışkırtıcı (Contagonist) · ‘Gölge’

*Katman: A · çekirdek · ilk sahne: P8 · anahtar cevap: **Küçük ihanet** · yay: Olumsuz yay → af ya da kopuş (D15)*

| Alan | İçerik |
|---|---|
| Tema yanıtı | Küçük bir ihanet, büyük bir bedelden ucuzdur. |
| Kör nokta | Ucuz sandığı ihanet, ödemek istediği bedeli çoğaltır; kefilsiz kalır. |
| İstek (want) | Kız kardeşi Hümeyra’nın yatak bedelini ödemek; onu uyandırmak. |
| İhtiyaç (need) | Bedeli paylaşmak: yardım istemek. |
| Yalan | Küçük ihanetler büyük bedelden ucuzdur. |
| Yara (ghost) | Hümeyra’nın Efes Koğuşu’na yazıldığı gün; ‘geçici’ denilen yatak. |
| Kusur | Yalan söylerken ayrıntıyı çoğaltır (kendini ele verir); güler yüzle yönlendirir. |
| Sır | Konsey’e yazan ‘Gölge’ odur; F1 ve F2’nin kâğıt/mürekkep izi onunla bağlı. |
| Taktik | Alıntı ve yol notuyla yakınlaşır · Soruyu başka bir ayrıntıya taşıyarak yönlendirir |
| İşaret (tell) | Yalan söylerken ayrıntıyı çoğaltır: saat, renk, ad |
| Ses imzası | `yol notu` — yasak: Hümeyra’nın adını erken söylemez |
| Örnek satır | “Yol notu: her han bir hikâyenin ortasında kurulmuş; yolcu ortasından geçer.” · “Saat tam ikiydi — hayır, ikiyi on geçiyordu, mavi kapılı bir hanın önünde, yağmur… yağmur kesiliyordu.” |

**Kırılma noktaları (beat):**

- P8 · sahne — Gezgin kâtip: yol notları, güler yüz — dost
- P9 · sahne — Bozkırın Borç Defteri: ‘birlikte yürüyelim’ der; sana bir yol notu uzatır
- P12 · sahne — Yol Notları (kalp 30): ayrıntıyı çoğaltarak anlatır (tell)
- P17 · sahne — Er Meydanı: ‘kız kardeşim hasta’ — yalanın ilk çatlağı
- P23 · kanal — Gülek yolundaki han duvarında fazla ayrıntılı bir yol notu
- P29 · sahne — Aydın: Eleni ve Matteo ile karşılaşırken kimseye bakmaz
- P36 · sahne — Galata: Nuri’yle yan yana — şüphe
- P41 · sahne — Gölge’nin Yüzü (kalp 60): yüzleşme; af ya da kopuş
- P47 · kanal — Matteo: ‘Kerem Galata’dan ayrıldı’ — son notu: ‘Af dilemek için geç mi?’
- P61 · sahne — Muhakeme II: tanık (af/çift ajan)

#### Matteo Conti — Akıl (Reason) · Yoldaş

*Katman: A · çekirdek · ilk sahne: P29 · anahtar cevap: **İkinci şans** · yay: Olumlu değişim (Yalan → Hakikat)*

| Alan | İçerik |
|---|---|
| Tema yanıtı | Bir kez yanlış yapan hep yanlış değildir; ama telafi yazılı ve görünür olmalı. |
| Kör nokta | Telafiyi defter gibi tutar; af dilemeyi ve af almayı hesapla karıştırır. |
| İstek (want) | Murad’ın gizli ortaklığını aklamak; babasının borcu için yaptığı satışı telafi etmek. |
| İhtiyaç (need) | Hak etmediğini düşündüğü kefaleti kabul etmek. |
| Yalan | Bir kez yanlış yapan hep yanlıştır. |
| Yara (ghost) | −12’de babasının borcu için Murad’ın rota haritasının kopyasını Rüstem’e sattı. |
| Kusur | Kendini küçümsemeyle savunur; ciddi anlarda şakaya kaçar. |
| Sır | Murad’la hâlâ yazışıyor; mektup trafiğinin bir ayağı onun elinde. |
| Taktik | Hesap-defter benzetmesi; kendini küçümseyerek savunur · Şakayı bıraktığında ‘Ben şunu biliyorum:’ diye başlar (oyuncuya ‘gerçek an’ işareti) |
| İşaret (tell) | Parmaklarıyla hesap yapar · Yalan söylemez ama konuyu şakayla yan yola çeker |
| Ses imzası | `defter` — yasak: Kendi suçunu başkasına yüklemez |
| Örnek satır | “Defterim temiz sayılmaz; ama satırlarım doğrudur — en azından kendi aleyhime.” · “Şaka bitti. Ben şunu biliyorum: bunu yapabilirsin, bedelini de ben ödeyeceğim — yazılı.” |

**Kırılma noktaları (beat):**

- P9 · kanal — Mehmet’in defterinde ‘Conti ve Ortakları’ satırı: adı ilk kez duyarsın
- P28 · kanal — F1: ‘itiraf mektubu’ (yarı gerçek + sahte satırlar) — adı suçlanır, yüzü yok
- P29 · sahne — Defterdeki Satır (kalp 30): suçunu defterine kendi yazmıştır
- P35 · sahne — Deniz İttifakı: karar masasında şakayı bırakır
- P37 · sahne — Kefil olmak (kalp 60): Emine’nin ‘kefalet ödünç ağırlıktır’ cümlesi
- P42 · sahne — Rehine: ateşkes kefaleti seçeneği (kalp 90 yolu)
- P47 · sahne — Sofranın Hesabı: Murad’ın ortağı olduğunu açıkça söyler
- P62 · sahne — Kadim Mühür: ‘bedelini bilerek’ yeniden güven

#### Başkâtip Zümrüt Hatun — Karşıt güç (Antagonist)

*Katman: A · çekirdek · ilk sahne: P39 · anahtar cevap: **İyi niyet** · yay: Trajik düşüş ya da son dakika dönüşü (Muhakeme’ye bağlı)*

| Alan | İçerik |
|---|---|
| Tema yanıtı | Güven, güvenceyle ayakta kalır; iyi niyet tek başına kimseyi doyurmaz. |
| Kör nokta | Güvence, bedeli başkasına yüklemenin kibar adıdır; iyi niyet hatayı örtmez. |
| İstek (want) | Ahdi bitirmek ve Nare’yi uyandırmak — kurumu yıkmadan. |
| İhtiyaç (need) | Hatayı açıkça kabul etmek ve bedeli paylaşmak. |
| Yalan | Güvence olmadan güven olmaz. |
| Yara (ghost) | Kızı Nare (17) 24 yıldır uyuyor; ahdin süresini yazmayı unuttuğunu ilk günden biliyor. |
| Kusur | Kibir (uyarıyı dinlememek); hatayı gizlemek için bir ekonomi kurmak. |
| Sır | Ahdin ‘süresiz’ yazıldığını ve bunun kendi çizim hatası olduğunu hep bildi. |
| Taktik | Çoğul konuşur (‘biz’), ses yükseltmez · Kibar bir soruyla köşeye sıkıştırır; tehdit etmez, teklif sunar |
| İşaret (tell) | Çayı içmez, bardağı ısınmak için tutar · Belgelerde sola yatık, ölçülü el yazısı |
| Ses imzası | `biz` — yasak: Bağırmak; ‘ben’ ile başlayan itiraf (P61 hariç) |
| Örnek satır | “Biz kimseyi uyutmak istemedik. Biz yalnızca kimsenin aç yatmamasını istedik.” · “Sesimi yükseltmeyeceğim. Haklı olduğumda buna ihtiyacım olmaz.” |

**Kırılma noktaları (beat):**

- P2 · kanal — Mahmut’un tebliğinde sola yatık, ölçülü paraf — ad yok
- P24 · kanal — Rüstem’in prim cetvelinde aynı el: ‘Başkâtip onayladı’ (R4)
- P36 · kanal — F2’nin muhatabı: adı ilk kez söylenir
- P39 · sahne — Düşmanla masa: nazik, çoğul; ortaklık teklifi (D10)
- P42 · sahne — Rehine: kurumun tutsağıdır — ‘ben istemedim’ demez
- P46 · kanal — Ahit Metni’nin 5. satırı aynı elle yazılmış: hatanın sahibi belli olur
- P60 · sahne — İddia: kurumu savunur, Murad’ın kaçışını suçlar
- P61 · sahne — Savunma: Nare’den söz ederken sesi ilk kez titrer (ses yükseltmez)
- P62 · sahne — Kadim Mühür: ya kurumdan kopar ya kurumla düşer

#### Ustan Murad — Mentor (Guardian, yokluğuyla) · Kefaret yayı

*Katman: A · çekirdek · ilk sahne: P44 · anahtar cevap: **Tek yük** · yay: Olumsuz yay → kısmi kefaret*

| Alan | İçerik |
|---|---|
| Tema yanıtı | Yükü tek başıma taşırsam kimse bir daha uyumaz. |
| Kör nokta | Tek başına taşımak da bir tekeldir; Konsey’in tekelinin yüzü ters çevrilmiş hâli. |
| İstek (want) | Mührü korumak; Zehra’yı ve başkalarını ikinci bir Kara Kış’tan uzak tutmak. |
| İhtiyaç (need) | Yükü paylaşmak; hatayı (uyarının dinlenmemesini ve kendi kaçışını) kabul etmek. |
| Yalan | Mührü saklarsam kimse bir daha uyumaz. |
| Yara (ghost) | −24: ‘süre yaz’ diye uyardı; dinlenmedi; karısı Zehra uyudu; Heyet’ten ayrıldı. |
| Kusur | Yüz yüzeyken sözcük bulamaz; mektupla sevgi, mektupla yönetim; kaçış. |
| Sır | Göreme’de yaşıyor; ömrü Zehra’nın uykusuna bağlı (yıpranmış); mektupların çoğunu önceden yazdı. |
| Taktik | Mektupta zanaat benzetmesi (tav, su verme, örs); doğrudan emir yerine ‘öneri’ · Yüz yüzeyken yarım cümle, sonra susar |
| İşaret (tell) | Cümleyi bitiremeyince ellerine bakar · Mektupta kıvrak, sahnede sakar |
| Ses imzası | `tav` — yasak: Zehra’dan ilk iki sahnede ‘karım’ diye söz etmez |
| Örnek satır | “Demir dövülmeden anlaşılmaz; insan da. Sana tavını anlatamadım, çünkü kendi tavımı bilmiyordum.” · “Ben… şey. Önce otur. Hayır, önce — sen neden geldin?” |

**Kırılma noktaları (beat):**

- P2 · mektup — L1: zanaat benzetmesi, kuru şefkat — ilk ses; kaçışın ilk izi
- P14 · mektup — L3: ‘kuzeye, sisin içine’ — yönetmek ama gelmemek
- P42 · mektup — L7: ‘Eğer bunu okuyorsan sonuna geldin. Göreme.’
- P44 · sahne — Murad: yüz yüze; sözcük bulamaz; yalan itirafı
- P46 · sahne — Ahit Metni: hatanın tarihçesini anlatır
- P56 · sahne — Kefil Sofrası: ‘Artık bu kapıdan ben değil, sen geçeceksin’
- P61 · sahne — Muhakeme II: savunmasında kendi kaçışını da kabul eder
- P62 · sahne — Kadim Mühür: tek başına taşıma yalanını bırakır

#### Ahi Baba Süleyman — Kapı Kefili II · Gelenek

*Katman: A · kefil · ilk sahne: P8 · anahtar cevap: **Emek** · yay: Olumlu değişim (kısmi)*

| Alan | İçerik |
|---|---|
| Tema yanıtı | Emeğin kuralı vardır; kuralı bükmeden de adil olunur. |
| Kör nokta | Kural, kuralı yapanı değil kuralın dışında kalanı eler. |
| İstek (want) | Lonca kuralını ve çırakların onurunu korumak. |
| İhtiyaç (need) | Kuralı esnetebilmek. |
| Yalan | Kural bükülürse düzen çöker. |
| Yara (ghost) | Kara Kış’ta icazetsiz bir çırak lonca kapısında donarak öldü; Süleyman ‘kural’ dedi ve kapıyı açmadı. |
| Kusur | Katılık; atasözüyle kaçış. |
| Sır | O çırağın adını her kış ocağın külüne yazar. |
| Taktik | Atasözüyle soru sorar · Yavaş konuşur; susarak ölçer |
| İşaret (tell) | Sakalını sıvazlar · Cevap vermeden terazi kefesine bakar |
| Ses imzası | `eline, beline, diline` — yasak: Aceleyle konuşmak |
| Örnek satır | “Eline, beline, diline sahip ol — üçü de varsa kapı açılır.” · “Kural taştır, usta. Taşı bükmezsin; ama yolunu değiştirirsin.” |

**Kırılma noktaları (beat):**

- P8 · sahne — Ankara Kalesi: ‘eline, beline, diline’ sınavını sorar
- P10 · sahne — Kızıl Ölçü: icazeti ruhsata çevirmeyi reddeder
- P13 · sahne — Kapı Kilimi: Emek sınavı
- P14 · sahne — Bozkır Geçidi: kuralı ilk kez esnetir (kefilsizlere geçit)
- P35 · kanal — Galata lonca ilanında Rıfat’a cevabı: ‘İcazet ruhsat değildir’
- P51 · sahne — Ahi Terazisi: ‘kuralı esnetmek de bir bedeldir’; oyunu verir

#### Reis Temel — Kapı Kefili III · Rıza

*Katman: A · kefil · ilk sahne: P15 · anahtar cevap: **Rıza** · yay: Olumlu değişim (Yalan → Hakikat)*

| Alan | İçerik |
|---|---|
| Tema yanıtı | Rıza, ‘hayır’ diyebilen birinin ‘evet’idir. |
| Kör nokta | ‘Hayır’ demek tek başına bedeli kaldırmaz; tayfa ona bağlıdır. |
| İstek (want) | Teknesini ve tayfasını borç ağından çıkarmak. |
| İhtiyaç (need) | ‘Hayır’ diyebilmek. |
| Yalan | Borcu olan reis söz hakkını da satmıştır. |
| Yara (ghost) | Babasının teknesi Bekir’in defterine yazıldı; ‘hayır’ diyemediği o imzayı hâlâ taşıyor. |
| Kusur | Şakayla kaçış; tehlikede aşırı sakin. |
| Sır | Tayfasının yarısı da Bekir’e borçlu; kendi imzası defterde. |
| Taktik | Mizahla yumuşatır; tehlikede sakinleşir · Karadeniz ağzı (‘uşağum’, ‘ha’) |
| İşaret (tell) | Gülünce bir şaka daha ekler · Ciddileşince dümene bakar |
| Ses imzası | `uşağum` — yasak: Küfür; yüksek ses |
| Örnek satır | “Uşağum, balık borç ödemez ama borcu olan balığa bakınca acıkır.” · “Ha, şimdi konuşuyoruz. Daha önce dinliyordum.” |

**Kırılma noktaları (beat):**

- P15 · sahne — Samsun Limanı: borç teknesi; ‘uşağum’ mizahı
- P18 · sahne — Borç Kayıkları: Bekir’in defterinden ödeme
- P21 · sahne — Pruva Kutusu: Kapı III; rızayı geri alır
- P30 · kanal — Kuşadası’na Karadeniz’den kuru balık sandığı: ‘Rıza geri alınır’
- P52 · sahne — Rıza Kayığı: oyunu verir

#### Yaylalı Zeynep — Duygu (Emotion) · Ulak

*Katman: A · kefil · ilk sahne: P16 · anahtar cevap: **Yüz** · yay: Olumlu değişim (Yalan → Hakikat)*

| Alan | İçerik |
|---|---|
| Tema yanıtı | Yüzünü açmak da bir güvendir; ama sözünü bozmayan yüz örtülü de olsa güvenilirdir. |
| Kör nokta | Peçe, sözü korur ama kendisini de yalnız bırakır. |
| İstek (want) | Murad’a borcunu ödemek: her mektubu yerine ulaştırmak. |
| İhtiyaç (need) | Yüzünü açmak: güvenmek. |
| Yalan | Yüzünü gösteren sözünü bozar. |
| Yara (ghost) | Yüzünü açtığı gün taşıdığı bir mektup ele geçti; bedelini ödedi. |
| Kusur | Duygusuyla hareket eder; sır tutar ama kendini kapatır. |
| Sır | Sandıkları Hayalet Kadırga’ya o taşıdı (‘ben getirdim’). |
| Taktik | Kemençe ve yayla benzetmeleri; kısa şarkı mırıltısı · ‘Söylemem’ der, ‘bilmem’ demez: reddeder, yalan söylemez |
| İşaret (tell) | Peçenin kenarını düzeltir · Sıkışınca mırıldanır |
| Ses imzası | `kemençe` — yasak: ‘Bilmem’ (gerçeği biliyorsa) |
| Örnek satır | “Kemençe içimde çalıyor; dışarıdan duyulmasın diye mırıldanmam.” · “Söylemem. ‘Bilmem’ demem — ‘söylemem’ derim.” |

**Kırılma noktaları (beat):**

- P1 · kanal — Peçeli ulak Hagop’a zarfı bırakmıştır; yüzü görülmez, adı yok
- P14 · kanal — L3’ü Mehmet’e ‘peçeli bir kadın’ bırakmıştır; bir yaylı şarkı mırıldanıp kaybolmuş
- P16 · sahne — Peçenin Ardı (kalp 30): kemençe mırıltısı
- P17 · sahne — Er Meydanı: şenlikte kemençe çalar; peçesini kimseye göstermez, ama yüzünü kalabalıktan çevirmez
- P20 · sahne — Ulak itirafı (kalp 60): ‘ben getirdim’
- P28 · sahne — Sahte mektup: L5’i taşır; sözünü bozmaz
- P35 · kanal — L6’yı Eleni’ye ‘peçeli bir kadın bıraktı’
- P49 · kanal — Göreme kapısında bekleyen peçeli ulak
- P56 · sahne — Kefil Sofrası: peçe inmeden önce son söz

#### Şahmaran İzci Belkıs — Kapı Kefili IV · Sır (gözcü)

*Katman: A · kefil · ilk sahne: P23 · anahtar cevap: **Sır** · yay: Düz yay (sınanan hakikat)*

| Alan | İçerik |
|---|---|
| Tema yanıtı | Sır saklamak da açmak da bedeldir; gözcünün işi bedeli tartmaktır. |
| Kör nokta | Tartarken harekete geçmeyi geciktirir; mağara sabır ister, insan acele eder. |
| İstek (want) | Şahmaran ahdini korumak; sırrı doğru ele vermek. |
| İhtiyaç (need) | (Düz yay) sınanan hakikat: sırrı açmak ağır bir bedel olsa da kimseyi kefilsiz bırakmamak. |
| Yalan | — (düz yay: sınanan hakikat) |
| Yara (ghost) | İlk yeminini bir mağara yılanı önünde etti; fısıldadığı şeyleri hiçbir zaman geri alamadı. |
| Kusur | Eksik söyler; sabrı bazen kaçınma olur. |
| Sır | Mağarada saklanan yalnız ahit değil, kefilsiz ailelerin listesidir. |
| Taktik | Fısıltıya yakın konuşur; yalan söylemez, anlatır ama bir parçayı ayırır · Yılan benzetmesi |
| İşaret (tell) | Gözünü yarı kısar · Cevap vermeden önce kulak kabartır |
| Ses imzası | `mağara` — yasak: Kesin ‘evet/hayır’ |
| Örnek satır | “Mağara sözünü unutmaz; ben de unutmam. Ama söylenmeyen söz de bir sözdür.” · “Anlatırım. Hepsini değil — mağara hepsini bir kerede vermez.” |

**Kırılma noktaları (beat):**

- P23 · sahne — Torosların Misafiri: gözcülük
- P25 · sahne — Şahmaran’ın Gözcüsü: sır ile bedelin farkı
- P27 · sahne — Gülek Hanı: Sır — gerçeğin yarısını söyler
- P33 · kanal — Kıyı Feneri Lensi’nin kutusunda Toros yılan-pulu şerit
- P44 · kanal — Murad Göreme’de Belkıs’tan söz eder: ‘mağara sözünü unutmaz’
- P53 · sahne — Sırrın Sofrası: oyunu verir

#### Kaptan Eleni — Şüpheci (Skeptic) · Kefil V

*Katman: A · kefil · ilk sahne: P29 · anahtar cevap: **Vakit** · yay: Olumlu değişim (Yalan → Hakikat)*

| Alan | İçerik |
|---|---|
| Tema yanıtı | Özgürlük, bedeli paylaşabilmek için vakit ayırmaktır. |
| Kör nokta | Vakit ayırmak, yardımı geç kabul etmekle karıştırılabilir; fener tek başına yanmaz. |
| İstek (want) | Gemisini ve özgürlüğünü korumak; Kostas’ın yatak bedelini tek başına ödemek. |
| İhtiyaç (need) | Yardım almak: bedeli paylaşmak. |
| Yalan | Özgürlük kimseye bağlanmamaktır. |
| Yara (ghost) | Tayfası Kostas, onun ‘kimseye borcum yok’ dediği bir borca kefil olmuştu; borç ödenmeyince Kostas uyudu. |
| Kusur | Sivri dil; övgüyü hakaret gibi yapar; gururu yüzünden yardımı reddeder. |
| Sır | Kostas’ın yatak bedelini gizlice kendi gemisinden ödüyor. |
| Taktik | Övgüyü hakaret gibi yapar; doğrudan sorar · Denizci deyimiyle meydan okur |
| İşaret (tell) | Pusula yerine gökyüzüne bakarak yanıt verir · Sıkışınca ‘kaç vakit?’ diye sorar |
| Ses imzası | `güverte` — yasak: Teşekkür etmek (kolay kolay) |
| Örnek satır | “Sen iyi bir tayfasın dersem şaşırma — kötü bir kaptan olduğumu da eklerim.” · “Güverteye çıkmadan konuşma; yerde söylenen söz yalan olur.” |

**Kırılma noktaları (beat):**

- P29 · sahne — Fener bekçisi: kimseye bağlı değilmiş gibi görünür
- P30 · sahne — Fener Bekçisi (kalp 30): Donanma tedariki; Kostas’ın adı
- P33 · sahne — Vakit (kalp 60): Kıyı Feneri Lensi
- P35 · sahne — Deniz İttifakı: bağımsızlık ile ittifak arasında karar
- P43 · kanal — Kapı Yolu’nda iki gemi: ışık işareti
- P54 · sahne — Vaktin Feneri (kalp 90): Fener ve Koğuş — bedeli birlikte öder

#### İpekçi Emine Hanım — Kapı Kefili VI · Kefalet

*Katman: A · kefil · ilk sahne: P37 · anahtar cevap: **Kefalet** · yay: Düz yay (sınanan hakikat)*

| Alan | İçerik |
|---|---|
| Tema yanıtı | Kefalet, ödünç alınan bir ağırlıktır; sigortalanırsa ağırlık kaybolmaz, yalnız el değiştirir. |
| Kör nokta | Ağırlığı görünür kılmak her zaman yetmez; taşıyan da taşıtanı seçer. |
| İstek (want) | Kefaletin anlamını sigortaya karşı korumak. |
| İhtiyaç (need) | (Düz yay) sınanan hakikat: ağırlığı bilerek taşımaya devam etmek. |
| Yalan | — (düz yay: sınanan hakikat) |
| Yara (ghost) | Kefil olduğu borçlu ölünce borcu kendi ödedi; ağırlığın ne olduğunu bildi. |
| Kusur | Titizlik: ölçüyü iki kez kontrol eder; sevgisini gösteremez. |
| Sır | Dokuduğu motiflerin yarısı kefilsiz ailelerin adlarıdır (kilim çözgüsünde kodlu). |
| Taktik | Her şeyi dokuma diliyle anlatır (çözgü, atkı, düğüm) · Ölçülü ve titiz |
| İşaret (tell) | Parmaklarıyla düğüm atar |
| Ses imzası | `çözgü` — yasak: Kaba söz |
| Örnek satır | “Kefalet bir düğümdür: çözgüyü tutan atkıdır, atkıyı tutan çözgü.” · “Ağırlık omuzda değil, düğümde taşınır. Düğümü bilmeden kefil olma.” |

**Kırılma noktaları (beat):**

- P37 · sahne — Matteo’nun Kefili: kefaleti ‘ödünç alınan ağırlık’ olarak tanımlar
- P38 · sahne — Bedesten Mahzeni: Kapı VI
- P40 · sahne — Kapalıçarşı Mezadı: tanık
- P47 · kanal — Göreme’de Murad’ın belinde Emine’nin dokuduğu ‘kefalet kuşağı’
- P55 · sahne — Kefalet Bedesteni: oyunu verir

#### Muhafız-başı Karakaş Doğan — Karşıt gücün kolu · Muhafız (Rival)

*Katman: A · kefil · ilk sahne: P39 · anahtar cevap: **Düzen** · yay: Düşüş → seçime bağlı dönüş (flag_karakas_kazanildi)*

| Alan | İçerik |
|---|---|
| Tema yanıtı | Düzen sessizlikle başlar; sorular sonra gelir. |
| Kör nokta | Sessizlik, düzenin ilk kurbanını (eski dostu) görünmez kılar. |
| İstek (want) | Zümrüt’e borcunu ödemek; kervanı koruyamadığı geceyi ‘düzen’le telafi etmek. |
| İhtiyaç (need) | Sessizliği bırakıp taraf seçmek: kefil olmak. |
| Yalan | Düzen sessizlikle başlar. |
| Yara (ghost) | Kara Kış’ta Altın Kervan’ın muhafızıydı; kervanı koruyamadı. Zümrüt’e borçludur. |
| Kusur | İtaat; söylenmesi gerekeni söylememek. |
| Sır | Kefilsiz Avı listesinin son sayfasına Boz Ömer’in adını hiç yazmadı. |
| Taktik | Soru sormaz, emir verir · Sustuğunda söyler: boşluklarla konuşur |
| İşaret (tell) | Omuz hizasında durur, ‘Rapor’a sığınır · Sözcüğü yutar, sonra düz bir cümle söyler |
| Ses imzası | `rapor` — yasak: Açıklama yapmak; özür dilemek (P59 hariç) |
| Örnek satır | “Rapor sabaha. Gece nöbetim.” · “Soru sormam. Söyleyeceğin varsa söyle; dinlerim.” |

**Kırılma noktaları (beat):**

- P14 · kanal — Boz Ömer: ‘Muhafızların başındaki adam konuşmaz; bir zamanlar aynı ateşin başında oturduk’ — ad yok
- P22 · kanal — ‘Kefilsiz Avı’ emri, ‘M.-başı K.D.’ imzalı: ilk yüz verilmeden ad duyulur
- P39 · sahne — Zümrüt’ün gölgesinde sessiz; soru sormaz
- P42 · sahne — Rehine: emri uygular ama gözünü kaçırır
- P48 · sahne — Göreme’de Gece: Murad’ı görür; eski dostların suskunluğu
- P59 · sahne — Karakaş’la Gece: Boz Ömer’le yüzleşir; tarafını seçer
- P61 · sahne — Muhakeme II: tanıklık eder ya da susar (seçimin sonucu)

### 6.11 Katman B, C kartları ve Hızır (18 kart)

*Kısa kart:* kimlik tek bakışta okunsun diye alanlar sıkıştırılmıştır; tam alan listesi `karakter_kitabi.json`’dadır.

##### Kâtip Mahmut Efendi — Konsey yüzü · Ruhsat (B · ilk sahne P1)

- **Cevap:** **Usul** — Usul beni de, düzeni de korur. · *Kör nokta:* Usul, kimin adına işlediğini sormayı unutturur.
- **İstek → ihtiyaç:** Emri usulüne uygun yerine getirmek. → Vicdanının sesine kulak vermek (tanıklık).
- **Yalan ← yara:** Usul beni korur. ← Küçük bir ‘hayır’ın bedelini bir komşusunda gördü; o günden sonra ‘usulen’ konuşur.
- **Taktik / işaret:** ‘Usulen’ der ve kırmızı muma bakar · Resmî ve kibar; kendi kararı gibi sunmaz · Mumun kokusundan hoşlanmaz, burnunu çeker
- **Ses:** imza `usulen` — “Usulen bakacağız, yalnızca usulen — kimse suçlanmıyor.” · “Bu benim kararım değil, yolcu; benim işim yalnızca okumaktır.”
- **Kırılma noktaları:** P1 Ruhsat Heyeti Kâtibi: Hagop’un hanına ilk ziyaret, ‘usulen’; P6 Kapı Taşı gecesi: Hatice’nin karşısında susar; P50 Han Kanunu: Zümrüt’ün ön bildirimini okur; P58 Tanıkların Sofrası: ‘Usulen tanık olacağım; ama usul de insan yapımıdır’

##### Demirci Dursun Usta — Usta · Anahtar ve sahte parça (B · ilk sahne P4)

- **Cevap:** **Örs** — Örs yalan söylemez; dövenin eli söyler. · *Kör nokta:* Dövdüğü sahte parçayı ‘zanaat’ saymak, örsün doğruluğunu bozar.
- **İstek → ihtiyaç:** Kızının düğünü ile ocağı arasında denge kurmak. → Ocak ile düğün arasında seçim yapmak.
- **Yalan ← yara:** Zanaat tarafsızdır; kullanılış kullananın sorumluluğudur. ← Ocağını kaybetmemek için bir kez sahte kalıp döktü; ‘örs yalan söylemez’ demek zorlaşır.
- **Taktik / işaret:** Az konuşur, çekiçle noktalar · Cümleyi çekiç sesiyle bitirir · Elini örse koyar, sonra konuşur
- **Ses:** imza `örs` — “Örs yalan söylemez. Dövenin eli söyler.” · “Anahtarı ben döverim; kapıyı sen açarsın.”
- **Kırılma noktaları:** P4 Anahtarı Kendin Döv: anahtarı öğretir; P7 Han Gecesi: kefalet tanığı; P42 Rehine: sahte parça seçeneği; L7’yi verir

##### Sofçu Selma — İşçi · Uyuyanın kızı (B · ilk sahne P8)

- **Cevap:** **Onur** — Dert anlatmam; iş anlatırım. İş onurdur. · *Kör nokta:* Onur, yardım istemeyi ağırlaştırır.
- **İstek → ihtiyaç:** Babasının yatak bedelini ödemek. → Yardım kabul etmek.
- **Yalan ← yara:** Dert anlatılmaz; iş yapılır. ← Babası uyuduğu gün annesi tiftiğe sarıldı; Selma ‘iş’ olarak büyüdü.
- **Taktik / işaret:** Yorgun ama neşeli; kumaş benzetmesi · Elinden tiftik eksik olmaz
- **Ses:** imza `tiftik` — “Dert dediğin işin yanında durmaz; ben işi anlatırım, dert kendiliğinden anlaşılır.” · “Tiftik gibi insan: taranmadan yumuşamaz.”
- **Kırılma noktaları:** P8 Ankara Kalesi: tezgâhı; P12 Hıdırellez: yan hikâye; P14 Bozkır Geçidi; P58 Tanıkların Sofrası: tanık

##### Muhtesib Rıfat Bey — Konsey yüzü · Kızıl Ölçü (B · ilk sahne P8)

- **Cevap:** **Ölçü** — Ölçü herkese aynıysa adalet de aynıdır. · *Kör nokta:* Adil ölçü ile tek ölçüyü karıştırır; kefe, tartılanı görmez.
- **İstek → ihtiyaç:** Pazarı tek ölçüyle ‘adil’ kılmak. → Adil ölçünün tek ölçü olmadığını görmek.
- **Yalan ← yara:** Ölçü herkese aynıysa adalet de aynıdır. ← Pazarda dolandırılmış bir esnafın çocuğu; ‘ölçü’ onun intikamıdır.
- **Taktik / işaret:** Madde madde konuşur, her şeyi numaralandırır · Kefeye bakar, kişiye bakmaz · Parmakla sayar
- **Ses:** imza `madde` — “Birinci madde: ölçü bellidir. İkinci madde: ölçüye itiraz usulü bellidir.” · “Üçüncü madde: kefe boşken de tartılır; adalet boşluğu da ölçer.”
- **Kırılma noktaları:** P8 Ankara pazarında Kızıl Ölçü tebliği; P10 Kızıl Ölçü: Süleyman’la karşılaşma; P51 Ahi Terazisi: ölçü ile emek; P60 İddia: ölçüyü savunur

##### Boz Ömer — Rakip-dost · Kefilsizlerin sözcüsü (B · ilk sahne P14)

- **Cevap:** **Sürü** — Kurt sürüden ayrılmaz; sürünün dışına güvenmek pahalıdır. · *Kör nokta:* Sürü dışını düşman saymak, sürüyü de küçültür.
- **İstek → ihtiyaç:** Bozkır Kurtları’nı (kefilsizleri) korumak. → Sürüden başkasına da güvenmek.
- **Yalan ← yara:** Kurt sürüden ayrılmaz. ← Kefilsiz bırakıldı; Karakaş’ın eski silah arkadaşıydı.
- **Taktik / işaret:** Kısa konuşur; yardımı borç yapmaz · ‘Sürü’ sözcüğüyle kimliği tanımlar · Ateşe bakar, sana bakmaz
- **Ses:** imza `sürü` — “Kurt sürüden ayrılmaz; ayrılanı da sürü bulur.” · “Yardımın borç değil. Borç yazarsan geri al.”
- **Kırılma noktaları:** P14 Bozkır Geçidi: kefilsizlerin sözü; P51 Ahi Terazisi: Süleyman’la; P59 Karakaş’la Gece: eski dostla yüzleşme

##### Tekne Ağası Hacı Bekir — Konsey yüzü · Borç (B · ilk sahne P15)

- **Cevap:** **Borç** — Borç bir hayırdır; insanı bağlar, bağlanan düşmez. · *Kör nokta:* Bağlanan insan düşmez ama kımıldayamaz de.
- **İstek → ihtiyaç:** Borçla insan tutmak; tekne ağını korumak. → Defteri yanınca ne kaldığını görmek.
- **Yalan ← yara:** Borç bir hayırdır, insanı bağlar. ← Kendi babası borç yüzünden her şeyini yitirdi; ‘kimse bir daha çıplak kalmasın’ der.
- **Taktik / işaret:** Nasihatle başlar, tehditle biter; ‘evladım’ · Babacan görünür · Tespih çekerken tehdit eder
- **Ses:** imza `evladım` — “Evladım, borç bir iptir; ip tutarsa kimse düşmez.” · “Hayırla başladık, hayırla bitirelim; yalnız imzayı atmadan kalkma.”
- **Kırılma noktaları:** P15 Samsun Limanı: tekne ağası; P18 Borç Kayıkları: Temel’in defteri; P21 Pruva Kutusu: rıza ile borç karşı karşıya; P52 Rıza Kayığı: defterin kaderi

##### Ferhat Reis — Gizli yol · Hayalet Kadırga (B · ilk sahne P19)

- **Cevap:** **Gizli yol** — Fenersiz geçmek için feneri iyi bilmek gerek. · *Kör nokta:* Gizli yolda herkes kefilsizdir; görünmezlik de bir tekeldir.
- **İstek → ihtiyaç:** Murad’ın deniz ağını sürdürmek; defterleri taşımak. → Görünmezlikten çıkıp ad vermek.
- **Yalan ← yara:** Fenersiz geçen, ışığı bilen kişidir. ← Kervancıydı; eski bir sis gecesi bir tayfasını kaybetti.
- **Taktik / işaret:** İşaret, fener, ses; az ve kısa · Cümleleri fener sayısıyla bitirir
- **Ses:** imza `fenersiz` — “Fenersiz geçmek için feneri iyi bilmek gerek.” · “Gece benim gündüzümdür. İki fener: tamam.”
- **Kırılma noktaları:** P19 Sisteki Hayalet Kadırga: sınav; P20 Seyir Defteri: gerçek; P21 Pruva Kutusu: L4; P52 Rıza Kayığı

##### Baharatçı Selin — Dürüst tüccar · Rüstem’in rakibi (B · ilk sahne P22)

- **Cevap:** **Dürüst ticaret** — Pazarlık bir tokalaşmadır; kemiği kırarsan el kalmaz. · *Kör nokta:* Dürüst ticaret de kendi ağırlığını başkasına taşıtabilir.
- **İstek → ihtiyaç:** Rüstem’in sigortasına karşı dürüst pazar kurmak. → Kuzeni Defne’ye de güvenmek.
- **Yalan ← yara:** Dürüst pazarlık yetmeye yeter. ← Defne’nin gizli ağını dışarıdan görüp sormadı; şimdi suçluluk duyuyor.
- **Taktik / işaret:** Pazarlıkçı; koku üzerinden insan okur · Mizahı keskin · Burnuyla karar verir
- **Ses:** imza `baharat` — “Baharat yalan söylemez; kokusu karşındakinin niyetini taşır.” · “Pazarlık bir tokalaşmadır: sıkıp bırakmazsan kemik kırılır.”
- **Kırılma noktaları:** P22 Mersin Limanı: baharat haritası; P24 Kızıl Mühür: Rüstem’e karşı; P25 Şahmaran’ın Gözcüsü: Defne’nin notunu iletir; P53 Sırrın Sofrası

##### Toroslu Yörük Ali — Konukseverlik · Geçidin hafızası (B · ilk sahne P22)

- **Cevap:** **Konukluk** — Misafir üç gün sorulmaz; dördüncü gün ocağın bedelini söyler. · *Kör nokta:* Konukluk, gelmeyeni (kefilsizi) davet etmeyi unutturabilir.
- **İstek → ihtiyaç:** Geçidin hafızasını ve konukluk geleneğini korumak. → Konukluğu Konsey’e karşı bir kefalet olarak görmek.
- **Yalan ← yara:** Misafir kutsaldır; kapı kapanmaz. ← Kara Kış’ta geçidi açık tuttu; bunun bedelini oğlunun uykusu ile ödedi (söylemez).
- **Taktik / işaret:** Yavaş, hayvan benzetmeleri; ‘misafir’ sözcüğünü ciddiye alır · Cevap vermeden önce hayvanın yelesini okşar gibi eliyle havayı sıvazlar
- **Ses:** imza `misafir` — “Misafir üç gün sorulmaz; dördüncü gün ocağın bedelini söyler.” · “At yorulur, yol yorulmaz; misafir yorulursa ev utanır.”
- **Kırılma noktaları:** P22 Mersin: Gülek yolu kılavuzu; P23 Torosların Misafiri: Üç Gün Kanunu; P53 Sırrın Sofrası: tanık

##### Sarraf Rüstem Ağa — Konsey yüzü · Sigorta (B · ilk sahne P24)

- **Cevap:** **Sigorta** — Riski yayarım; güveni ucuzlatırım. · *Kör nokta:* Primi, başkasının uykusuyla öder; ucuzlatılan şey güven değil, kefildir.
- **İstek → ihtiyaç:** Riski yaratıp sigortasını satmak. → Hesabın kendi aleyhine döndüğünü görmek.
- **Yalan ← yara:** Güven pahalı bir maldır; ben ucuzluyorum. ← Matteo’dan satın aldığı harita kopyasıyla ilk büyük riskini yarattı; ‘icat’ ettiği korkuya bağımlı.
- **Taktik / işaret:** Her cümleye bir fiyat ekler · Korkunca aşırı kibarlaşır · Para sayar gibi parmak ovuşturur
- **Ses:** imza `prim` — “Güven mi? Güven pahalı bir mal, dostum; ben ucuzluyorum — primi yalnızca simgesel.” · “Korkulacak bir şey yok; korkmak için de sigorta var, hem ucuz.”
- **Kırılma noktaları:** P24 Kızıl Mühür: adını söyler; Konsey’i ifşa eder (R4); P27 Gülek Hanı: Belkıs’la sır ↔ sigorta; P28 Bağ Bozumu: F1 sahte mektubu meydanda okur; P40 Mezat: Matteo’yla yüz yüze; P60 İddia: Üç Damga Sigortası savunması

##### Zeytinci Ayşe — Hastabakıcı · Öfkeli (B · ilk sahne P29)

- **Cevap:** **Bakım** — Bakmak sevgidir; bakıp sormamak ise suskunluktur. · *Kör nokta:* Bakım, gerçeği bilmeyi ertelemek için sığınak olur.
- **İstek → ihtiyaç:** Hasan’ın ‘hastalığı’nın kaynağını bulmak. → Öfkesini doğru yere yöneltmek.
- **Yalan ← yara:** Bakmak, sormaktan iyidir. ← Üç yıl baktı, sormadı; ‘sormak suçmuş’ diyen çevreyle büyüdü.
- **Taktik / işaret:** İncir sunar; ses yükseltmez · Kızınca elindeki işe daha dikkatli bakar
- **Ses:** imza `incir` — “Bir incir ye; sonra konuşuruz. Ben kızgınken ağzımdan çıkanlar sofraya yakışmaz.” · “Üç yıl baktım. Üç yıl sormadım. Sormak suçmuş meğer.”
- **Kırılma noktaları:** P29 Aydın Rıhtımı: Hasan’ın hikâyesi; P31 Zeytin Sofrası: sessiz öfke; P32 Büyük Koğuş: Hasan’ı görür; P54 Vaktin Feneri

##### Kadı Nusret Efendi — Konsey yüzü · Şifaiye (B · ilk sahne P32)

- **Cevap:** **Huzur** — Hastalarımız huzurla yatıyor; huzur da bir hizmettir. · *Kör nokta:* Huzur, sorulmamış sorunun sessizliğidir.
- **İstek → ihtiyaç:** Hastaların ‘huzur’unu savunmak; kayıtlarını düzenli tutmak. → Eksik söylemenin de yalan olduğunu kabul etmek.
- **Yalan ← yara:** Eksik söylemek yalan değildir. ← Bir hastasını ‘usulüne uygun’ yatağa yazdı; sonra adını unutamadı.
- **Taktik / işaret:** Hukuk terimleriyle kendini haklı çıkarır · Yumuşak konuşur · Gözlüğünü silerek zaman kazanır
- **Ses:** imza `hukuken` — “Hukuken kimse yatağa zorlanmadı; huzur da bir hizmettir.” · “Yalan söylemedim, efendim; yalnızca her şeyi söylemedim.”
- **Kırılma noktaları:** P32 Büyük Koğuş: ‘huzur’ turu; P54 Vaktin Feneri: Kostas’ın kaydı; P57 Muhakeme Çağrısı: hakim; P61 Muhakeme II: safını değiştirir

##### Galatalı Hancı Kirkor — Han-hub · Dedikoducu (B · ilk sahne P36)

- **Cevap:** **Cömertlik** — Her şeyin bir fiyatı vardır — bu çorbanın dışında. · *Kör nokta:* Cömertlik, bedeli kendi cebinden ödeyene yük olur.
- **İstek → ihtiyaç:** Hanı geçindirmek; Hagop’la aynı sözü taşımak. → Fiyatını sormadan vermek.
- **Yalan ← yara:** Her şeyin bir fiyatı vardır. ← Aile hanından Galata’ya taşındı; ‘fiyat’ sözcüğüne sığındı.
- **Taktik / işaret:** Dedikoducu şakacı; fiyat söyler, sonra bedava verir · Tezgâhtan çıkarken eline bir şey tutuşturur
- **Ses:** imza `fiyatı` — “Her şeyin bir fiyatı vardır, canım. Bu çorbanın dışında.” · “Hagop’a selam söyle; fiyatını sorma.”
- **Kırılma noktaları:** P36 Galata’ya İniş: hanında karşılar; P41 Gölge’nin Yüzü: tanık; P55 Kefalet Bedesteni; P58 Tanıkların Sofrası: ev sahibi

##### Galatalı Nuri — Söylenti tüccarı (B · ilk sahne P36)

- **Cevap:** **Söylenti** — Her taraf bir söylentiye muhtaçtır; ben satıcıyım. · *Kör nokta:* İki tarafa satan, iki tarafın da güvenini yitirir.
- **İstek → ihtiyaç:** Her masada bilgi satmak. → Tarafını seçmek.
- **Yalan ← yara:** Söylenti kimseye ait değildir. ← Bir söylentinin yüzünden bir komşusu zarar gördü; sonra hiçbir söylentiyi geri alamadı.
- **Taktik / işaret:** Fısıltı, yarım cümle, ‘duydum ki’ · Etrafı kontrol eder; sözün sonunu yutar
- **Ses:** imza `duydum ki` — “Duydum ki… yok, söylememeliyim. Ama sen duydun, ben söylemedim.” · “Bir tarafa sattığım şeyi öbür tarafa da satarım; sır diye bir şey kalmaz, fiyat kalır.”
- **Kırılma noktaları:** P36 Galata’ya İniş: fısıltılar çarşısı; P41 Gölge’nin Yüzü; P55 Kefalet Bedesteni; P57 Muhakeme Çağrısı

##### Hatice (Sedef’in Annesi) — Kapıda bekleyen anne (C · kameo · ilk sahne P6)

- **Cevap:** **Sebat** — Bedelsiz iyiliğe güvenmem; bedeli söylenen iyiliği kabul ederim. · *Kör nokta:* Bekleyişi, yardımı geç kabule dönüştürebilir.
- **İstek → ihtiyaç:** Kızı Sedef’i geri almak. → Yardımı bedelini bilerek kabul etmek.
- **Yalan ← yara:** Kapı açılmaz; ben de gitmem. ← Kızını ‘aile kefili’ olarak mum mührüne bastıran düzene karşı her sabah kapıda bekler.
- **Taktik / işaret:** Kısa, yorgun; küçük ayrıntılardan konuşur; kızını şimdiki zamanda anlatır · Şalının ucunu elinde döndürür
- **Ses:** imza `Sedef` — “Sedef bu sabah da uyuyordu; ben gene şalımı kalınlaştırdım.” · “Bana iyilik yapacaksan bedelini söyle; bedelsiz iyiliğe sırtım dönük.”
- **Kırılma noktaları:** P6 Kapı Taşı: Mahmut’un karşısında bekleyişi; P58 Tanıkların Sofrası: tanıklığa gelir

##### Kervancı Mehmet — Gerçek-söyleyen · Borç Defteri (C · kameo · ilk sahne P9)

- **Cevap:** **Hesap** — Rakamlar yalan söylemez; yazılmayan sayfa da bir hesaptır. · *Kör nokta:* Yazdığı kadar görür; yazmadığını saklar.
- **İstek → ihtiyaç:** Defteri kâr-zarar dengesinde tutmak. → Yazılmayan sayfayı da hesaba katmak.
- **Yalan ← yara:** Rakamlar yalan söylemez. ← Kefilsiz aileleri deftere geçirirken adlarını hiç silmedi.
- **Taktik / işaret:** Her şeyi kâr-zarar ile özetler · Rakamı sesli sayar · Deftere yazmadığı şeyi saklar
- **Ses:** imza `kâr` — “Kâr-zarar basit: ödemediğim borç, yazmadığım şeydir.” · “Altı ay önce Tuz Gölü’nde elli altı dirhem pamuk, bir adam, bir kayıp — hepsini saydım.”
- **Kırılma noktaları:** P9 Bozkırın Borç Defteri: defterini açar; P11 Konya Kervan Köprüsü: kâr-zarar; P14 Bozkır Geçidi: L3’ü verir

##### Korsan Eskisi Yorgo — Gölge liman tüccarı (C · kameo · ilk sahne P30)

- **Cevap:** **Gölge liman** — Kimsenin olmayan liman, herkesin yarısıdır. · *Kör nokta:* Gölge liman, bedeli görünmez kılar.
- **İstek → ihtiyaç:** Gölge liman ağını sürdürmek. → Hikâyesinin gerçeğini söylemek.
- **Yalan ← yara:** Korsanlık bitti; bitirdiğimi bilen yok. ← Eski bir korsan: adını silmek istedi; hikâyeler adının yerine geçti.
- **Taktik / işaret:** Şakacı, bol hikâye, abartılı; ciddileşince ad verir · Hikâyesini her anlatışında bir gemi daha batırır
- **Ses:** imza `bir keresinde` — “Bir keresinde bir donanmayı tek bir fenerle yönlendirdim; donanma benden haber alamadı, ben de ondan.” · “Korsanlığı bıraktım; bıraktığımı herkes bilmiyor — bu da ayrı bir iş.”
- **Kırılma noktaları:** P30 Donanma Tedariki; P35 Deniz İttifakı: Kurnazlık kapısı

##### Yeşil Hırkalı Yolcu (Hızır) — Tanık (sessiz) · Hızır izi (H · sessiz tanık · ilk sahne P1)

- **Cevap:** Tanıklık — (Konuşmaz.) Tanıklık eder; bedeli göstermeye yardım eder, yerine ödemez.
- **Kural:** konuşmaz; her görünüşü bir *iz*dir; ikinci kez aynı yerde görünmez. Beat’ler: P1 Yeşil Derviş han kapısında; ocağın yanında bir bardak çay bırakır; P17 Er Meydanı: kalabalıkta bir an gözüne çarpar; P34 Yedi Uyurlar masalı: kıssanın bir sözcüğünü tamamlar; P56 Kefil Sofrası: sofrada boş bir yer bırakır

### 6.12 Düetler — NPC ↔ NPC çatışmaları (21 çift)

**Düet nedir?** İki karakterin *kendi aralarındaki* bir çatışma çizgisidir: aynı sahnede olabilirler, oyuncu onları **dinler (tanık kipi)** ya da düet, bir topluluk sahnesinin *alt metnini* oluşturur. BG3’te yoldaşlar arası etkileşimin azlığı eleştirilmiştir (§4.7.3); düetler bu boşluğu *baştan* kapatır.

**Düet yazım kuralları [Ö] (Stanislavski, §4.7.1).**
1. **Karşıt amaçlar:** `a_obj` ve `b_obj` *aynı olamaz*; ikisi de “… için + etken fiil” biçimindedir.
2. **Çatışma tek ifadedir** (“Söz ↔ Usul”, “Öfke ↔ Yarım yanıt”): her ifade bir değer çiftidir.
3. **Alt metin:** konuşulan konu ile sahne amacı farklıdır; açık söz yalnız kırılma anında (§17.8).
4. **Sahne yeri:** düet yalnızca *iki ucun da sahnede olduğu* Perde’lerde oynanır (**C10**); aksi hâlde o sahne yazılamaz.
5. **Taktik değişir:** engel aşılmazsa bir uç taktiğini değiştirir (ör. Mahmut ısrardan ‘usulen’ ricaya geçer); düet *bir Perde’de biter, sonra yenisi başlar* (Fire Emblem’deki gibi kademeli: bir düet birden çok Perde’ye yayılabilir).

| Düet | Çatışma (A ↔ B) | A’nın sahne amacı | B’nin sahne amacı | Perde’ler | Ton |
|---|---|---|---|---|---|
| Hancı Hagop ↔ Kâtip Mahmut Efendi | Söz ↔ Usul | Mahmut’u eşikte tutup Kapı Taşı’ndan söz etmemek | Hanı ‘usulen’ aramak ve kayıt almak | P2, P6 | kuru komedi |
| Hatice (Sedef’in Annesi) ↔ Kâtip Mahmut Efendi | Bekleyiş ↔ Usul | Kızını görmek; Mahmut’tan söz koparmak | Hatice’yi usulen geri çevirmek | P6 | sessiz suçluluk |
| Hancı Hagop ↔ Ustan Murad | Kalan ↔ Giden | ‘Neden gittin?’ yanıtını almak | Affı istemeden sözü hatırlatmak | P56, P62, P63 | eski dostların yarım cümlesi |
| Ustan Murad ↔ Başkâtip Zümrüt Hatun | Tek yük ↔ Güvence | Hatanın sahibinin kim olduğunu söylemek | Hatayı kurumdan ayırmak | P61, P62 | iki ağır sessizlik |
| Başkâtip Zümrüt Hatun ↔ Muhafız-başı Karakaş Doğan | İyi niyet ↔ Düzen | Karakaş’ın sadakatini sınırsız tutmak | Borcunu ödemek ama soru sormamak | P39, P42, P57, P61 | emir ve boşluk |
| Muhafız-başı Karakaş Doğan ↔ Boz Ömer | Düzen ↔ Sürü | Ömer’i geri döndürmek, davayı kapatmak | Eski dosta ‘nöbeti bırak’ dedirtmek | P59 | eski silah arkadaşlarının suskunluğu |
| Muhafız-başı Karakaş Doğan ↔ Ustan Murad | Muhafız ↔ Mühürdar | Murad’ı teslim etmek zorunda olduğunu söylemek | Karakaş’ın sessizliğini bozmak | P48, P61 | gece, eski kervan |
| Matteo Conti ↔ Kerem (Gezgin Kâtip) | İkinci şans ↔ Küçük ihanet | Kerem’in yalanını görüp kapıyı kapatmamak | Matteo’dan bilgi alıp kendini ele vermemek | P29, P36 | iki şakacının gerilimi |
| Matteo Conti ↔ Sarraf Rüstem Ağa | Telafi ↔ Sigorta | Haritanın bedelini ödeyip borcunu kapatmak | Matteo’yu sigortalı ortağa çevirmek | P40 | cömert görünen tehdit |
| Matteo Conti ↔ İpekçi Emine Hanım | Borçlu ↔ Kefil | ‘Hak ediyor muyum?’ sorusuna yanıt almak | Kefaletin ağırlığını göstermek | P37, P38, P40 | titiz, ölçülü |
| Kaptan Eleni ↔ Matteo Conti | Özgürlük ↔ Defter | Kimseye bağlanmamak | İttifak kurup bağlayıcı bir kayıt yazmak | P29, P35 | iki sivri dil |
| Kaptan Eleni ↔ Kadı Nusret Efendi | Gemi ↔ Koğuş | Kostas’ı koğuştan çıkarmak | ‘Huzur’ savunmasını sürdürmek | P32, P33, P34, P54 | sıkıştırma ve kibar kaçış |
| Ahi Baba Süleyman ↔ Muhtesib Rıfat Bey | Emek ↔ Ölçü | İcazeti ruhsattan ayırmak | Tek ölçüyü pazarda yürütmek | P8, P10, P51 | yavaş atasözü ↔ madde madde |
| Reis Temel ↔ Tekne Ağası Hacı Bekir | Rıza ↔ Borç | Tekneyi defterden çıkarmak | Temel’i nasihatle bağlı tutmak | P15, P18, P21, P52 | babacan tehdit ↔ mizah |
| Şahmaran İzci Belkıs ↔ Sarraf Rüstem Ağa | Sır ↔ Sigorta | Şahmaran sırrını vermemek | Sırrı sigortalanabilir mal yapmak | P27 | fısıltı ↔ pazarlık |
| Baharatçı Selin ↔ Sarraf Rüstem Ağa | Dürüst ticaret ↔ Sigorta | Rüstem’in primini pazar önünde çürütmek | Selin’i ucuzluğuyla susturmak | P24, P28 | pazar meydanı |
| Zeytinci Ayşe ↔ Şifacı Defne | Öfke ↔ Yarım yanıt | Hasan hakkında gerçeği almak | Sırrı korumak ama Ayşe’yi yaralamamak | P31, P32 | sessiz öfke ↔ sessiz kaçınma |
| Kerem (Gezgin Kâtip) ↔ Galatalı Nuri | Yazan ↔ Söyleyen | Nuri’nin bilgisini kendi lehine kullanmak | Kerem’i iki yönlü satmak | P36, P41 | iki yarım doğru |
| Galatalı Hancı Kirkor ↔ Galatalı Nuri | Cömert ↔ Satıcı | Fısıltıları han masasında yumuşatmak | Kirkor’dan bilgi koparmak | P36, P41, P55 | dedikodunun iki yüzü |
| Şifacı Defne ↔ Ustan Murad | Bakıcı ↔ Hasta | Murad’ı gelmeyecek kadar korumak | Defne’yi yükten kurtarmak | P44, P45, P46, P47, P48, P49 | şefkat ve inat |
| Ahi Baba Süleyman ↔ Boz Ömer | Kural ↔ Kefilsiz | Lonca kuralını korumak | Kefilsizlere geçit/ocak açtırmak | P14, P51 | iki sert yüz |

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

● = Kısım içinde sahnede · ○ = yalnız uzak varlık (kanal/yan görev/mektup) · · = hiç yok. ‘Kat.’: A çek. = çekirdek, A kef. = kefil.

| Karakter | Kat. | K1 | K2 | K3 | K4 | K5 | K6 | K7 | K8 | K9 | En uzun boşluk: yalnız sahne | …kanal+yan görev+mektupla | Kural | Durum |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Hancı Hagop | A çek. | ● | ○ | ○ | ○ | ○ | ○ | ○ | ● | ● | 43 (P7→P50) | 7 (P7→P14) | ≤ 8 | ✔ |
| Şifacı Defne | A çek. | ● | ● | ○ | ○ | ● | ○ | ● | ● | ● | 19 (P12→P31) | 7 (P18→P25) | ≤ 8 | ✔ |
| Kerem (Gezgin Kâtip) | A çek. | · | ● | ● | ○ | ● | ● | ○ | ○ | ● | 20 (P41→P61) | 7 (P47→P54) | ≤ 8 | ✔ |
| Matteo Conti | A çek. | · | ○ | ○ | ○ | ● | ● | ● | ○ | ● | 13 (P49→P62) | 8 (P9→P17) | ≤ 8 | ✔ |
| Başkâtip Zümrüt Hatun | A çek. | ○ | ○ | ○ | ○ | ○ | ● | ○ | ○ | ● | 15 (P42→P57) | 8 (P2→P10) | ≤ 8 | ✔ |
| Ustan Murad | A çek. | ○ | ○ | ○ | ○ | ○ | ○ | ● | ● | ● | 7 (P49→P56) | 7 (P7→P14) | ≤ 8 | ✔ |
| Ahi Baba Süleyman | A kef. | · | ● | ○ | · | ○ | ○ | ○ | ● | · | 37 (P14→P51) | 14 (P21→P35) | ≤ 14 | ✔ |
| Reis Temel | A kef. | · | · | ● | ○ | ○ | ○ | · | ● | · | 31 (P21→P52) | 11 (P30→P41) | ≤ 14 | ✔ |
| Yaylalı Zeynep | A kef. | ○ | ○ | ● | ● | ○ | ○ | ○ | ● | · | 28 (P28→P56) | 13 (P1→P14) | ≤ 14 | ✔ |
| Şahmaran İzci Belkıs | A kef. | · | · | · | ● | ○ | · | ○ | ● | · | 26 (P27→P53) | 11 (P33→P44) | ≤ 14 | ✔ |
| Kaptan Eleni | A kef. | · | · | · | · | ● | ○ | ○ | ● | · | 19 (P35→P54) | 7 (P36→P43) | ≤ 14 | ✔ |
| İpekçi Emine Hanım | A kef. | · | · | · | · | · | ● | ○ | ● | · | 15 (P40→P55) | 8 (P47→P55) | ≤ 14 | ✔ |
| Muhafız-başı Karakaş Doğan | A kef. | · | ○ | · | ○ | ○ | ● | ● | ○ | ● | 9 (P48→P57) | 9 (P22→P31) | ≤ 14 | ✔ |
| Kâtip Mahmut Efendi | B | ● | · | ○ | · | · | ○ | · | ● | ● | 44 (P6→P50) | 19 (P20→P39) | ≤ 20 | ✔ |
| Demirci Dursun Usta | B | ● | · | ○ | · | ○ | ● | · | ○ | · | 35 (P7→P42) | 14 (P42→P56) | ≤ 20 | ✔ |
| Sofçu Selma | B | · | ● | · | ○ | · | ○ | · | · | ● | 44 (P14→P58) | 18 (P40→P58) | ≤ 20 | ✔ |
| Muhtesib Rıfat Bey | B | · | ● | · | ○ | · | · | ○ | ● | ● | 41 (P10→P51) | 18 (P10→P28) | ≤ 20 | ✔ |
| Boz Ömer | B | · | ● | ○ | · | ○ | · | · | ● | ● | 37 (P14→P51) | 18 (P15→P33) | ≤ 20 | ✔ |
| Tekne Ağası Hacı Bekir | B | · | · | ● | · | · | ○ | · | ● | ● | 31 (P21→P52) | 16 (P21→P37) | ≤ 20 | ✔ |
| Ferhat Reis | B | · | · | ● | · | · | ○ | · | ● | · | 31 (P21→P52) | 16 (P36→P52) | ≤ 20 | ✔ |
| Baharatçı Selin | B | · | · | · | ● | · | ○ | · | ● | · | 25 (P28→P53) | 15 (P38→P53) | ≤ 20 | ✔ |
| Toroslu Yörük Ali | B | · | · | · | ● | · | ○ | · | ● | · | 25 (P28→P53) | 13 (P28→P41) | ≤ 20 | ✔ |
| Sarraf Rüstem Ağa | B | · | · | · | ● | · | ● | · | ○ | ● | 20 (P40→P60) | 12 (P28→P40) | ≤ 20 | ✔ |
| Zeytinci Ayşe | B | · | · | · | ○ | ● | · | ○ | ● | ● | 22 (P32→P54) | 11 (P32→P43) | ≤ 20 | ✔ |
| Kadı Nusret Efendi | B | · | · | · | · | ● | · | ○ | ● | ● | 20 (P34→P54) | 11 (P34→P45) | ≤ 20 | ✔ |
| Galatalı Hancı Kirkor | B | · | · | · | · | · | ● | · | ● | ● | 14 (P41→P55) | 14 (P41→P55) | ≤ 20 | ✔ |
| Galatalı Nuri | B | · | · | · | · | · | ● | ● | ● | ● | 7 (P48→P55) | 7 (P48→P55) | ≤ 20 | ✔ |
| Hatice (Sedef’in Annesi) | C | ● | · | · | · | · | · | · | · | ● | 52 (P6→P58) | 52 (P6→P58) | — | — |
| Kervancı Mehmet | C | · | ● | · | · | · | · | · | · | ○ | 3 (P11→P14) | 44 (P14→P58) | — | — |
| Korsan Eskisi Yorgo | C | · | · | · | · | ● | ○ | · | · | · | 5 (P30→P35) | 5 (P30→P35) | — | — |
| Yeşil Hırkalı Yolcu (Hızır) | H | ● | · | ● | · | ● | · | · | ● | · | P1·P17·P34·P56 | — | — | — |

**Han Köşesi (HK1–HK6).** Her Kısım’ın sonunda (K2–K7; P14·21·28·35·42·49) oyuncu Sultan Hanı hub’ına döndüğünde Hagop’un 3–5 satırlık bir *damlası* çıkar. Üç işi vardır: (1) oyuncunun o Kısım’da verdiği **kararlara** tek cümleyle karşılık vermek (tepkisellik); (2) *oyun içi özet* (recap) — 7 gündür dönmeyen oyuncu için Defter “Şimdiye dek” kartıyla birlikte çalışır (§3.4); (3) adil ipucu taşımak (HK3: han defterinde **kuyruksuz ‘ğ’** → F2’nin sahteliği, §16.6). Hagop’un Kısım 8’deki Han Kanunu sahnesine (P50) *çıktığı* an bu damlaların *bir sahneye dönüşmesi*dir.

**Kanal kataloğu (66 kanal).** Taşıyıcı sütunu o Perde’de *sahnede* olan NPC’dir (C08 doğrular); karakter o Perde’de sahnede **değildir**.

| Karakter | Perde | Biçim | Taşıyıcı (sahnede) | Ne görünür / ne duyulur |
|---|---|---|---|---|
| Hancı Hagop | P14 | Han Köşesi damlası | Han Köşesi (hub) | Han Köşesi 1: Ankara dönüşünü sorar; Kısım 2 kararlarına tek cümleyle karşılık verir; özet. |
| Hancı Hagop | P21 | Han Köşesi damlası | Han Köşesi (hub) | Han Köşesi 2: Karadeniz’den gelen kuru balık; ‘bedeli söyle’ öğüdü. |
| Hancı Hagop | P28 | Han Köşesi damlası | Han Köşesi (hub) | Han Köşesi 3: sahte mektup söylentisi han masasında; han defterinden bir satır gösterir (kuyruksuz ‘ğ’ — F2 için adil ipucu). |
| Hancı Hagop | P35 | Han Köşesi damlası | Han Köşesi (hub) | Han Köşesi 4: Koğuş’u duyunca sessiz kalır, çaydanlığı unutur (sessizlik = tepki). |
| Hancı Hagop | P42 | Han Köşesi damlası | Han Köşesi (hub) | Han Köşesi 5: Rehine sonrası ‘kapı açık kalır’ der; hata payı bırakmaz. |
| Hancı Hagop | P49 | Han Köşesi damlası | Han Köşesi (hub) | Han Köşesi 6: Göreme dönüşü; Murad’ın adını ilk kez yüksek sesle söyler (sır/kefalet farkı). |
| Şifacı Defne | P18 | not | Yaylalı Zeynep | Tonik şişesinin mantarına sarılı kekik notu: ‘Sedef iyi. Sen? — D.’ Yokluğu bir ipucudur. |
| Şifacı Defne | P25 | haber | Baharatçı Selin | Selin, kuzeni Defne’nin gönderdiği baharat poşetini uzatır: ‘Karnını doyur, ahit sonra.’ |
| Şifacı Defne | P37 | not | Matteo Conti | Matteo, Defne’nin notunu getirir: ‘Konuşmadığım şeyler için özür. Bir gün hepsini anlatırım.’ |
| Kerem (Gezgin Kâtip) | P23 | not | Toroslu Yörük Ali | Gülek yolundaki han duvarında Kerem’in fazla ayrıntılı yol notu; Ali gösterir. |
| Kerem (Gezgin Kâtip) | P47 | haber | Matteo Conti | Matteo: ‘Kerem Galata’dan ayrıldı’ — son notu: ‘Af dilemek için geç mi?’ |
| Kerem (Gezgin Kâtip) | P54 | belge | Kadı Nusret Efendi | Şifaiye makbuzu: Hümeyra’nın yatak bedeli hâlâ ödeniyor; ödeyen ‘Gölge’. |
| Matteo Conti | P9 | nesne | Kervancı Mehmet | Mehmet’in defterinde ‘Conti ve Ortakları’ satırları: Venedik kâğıdı, Murad’ın rotaları — adı ilk kez. |
| Matteo Conti | P17 | söylenti | Kerem (Gezgin Kâtip) | Er Meydanı’nda Kerem’in aktardığı söylenti: ‘Venedikli haritacı hâlâ borcunu ödüyor.’ |
| Matteo Conti | P24 | nesne | Sarraf Rüstem Ağa | Rüstem’in odasında Murad’ın rota haritasının kopyası; kenarında Conti işareti. |
| Matteo Conti | P28 | belge | Sarraf Rüstem Ağa | F1: ‘Matteo’nun itiraf mektubu’ — gerçek günaha sahte satırlar eklenmiş; adı suçlanır, yüzü yok. |
| Matteo Conti | P56 | haber | Hancı Hagop | Kefil Sofrası’nın erzağı: Matteo’nun kervanları ‘borç yazılmadan’ gelmiş. |
| Başkâtip Zümrüt Hatun | P2 | belge | Kâtip Mahmut Efendi | Mahmut’un tebliğinin altında sola yatık, ölçülü bir paraf; kırmızı mumun altında; ad yok. |
| Başkâtip Zümrüt Hatun | P10 | belge | Muhtesib Rıfat Bey | Kızıl Ölçü tebliğinde aynı el; Rıfat ‘Başkâtiplik’ten söz eder, ad yok. |
| Başkâtip Zümrüt Hatun | P18 | belge | Tekne Ağası Hacı Bekir | Bekir’in sözleşmesinin son sayfasında aynı paraf; ‘onay’ satırı. |
| Başkâtip Zümrüt Hatun | P24 | belge | Sarraf Rüstem Ağa | Rüstem’in prim cetvelinde aynı el: ‘Başkâtip onayladı’ (R4: Konsey adı açılır). |
| Başkâtip Zümrüt Hatun | P32 | belge | Kadı Nusret Efendi | Şifaiye kayıt defterinin kapağında aynı paraf; Nusret ‘Başkâtip’ten söz eder. |
| Başkâtip Zümrüt Hatun | P36 | belge | Galatalı Nuri | F2’nin muhatabı: mektup ‘Zümrüt Hatun’a’ yazılmıştır; ad ilk kez söylenir. |
| Başkâtip Zümrüt Hatun | P46 | belge | Ustan Murad | Ahit Metni’nin 5. satırı (‘bütün aç doyana dek’) aynı elle yazılmış: hatanın sahibi belli olur. |
| Başkâtip Zümrüt Hatun | P50 | belge | Kâtip Mahmut Efendi | Han’a gelen ‘Büyük Muhakeme’ ön bildirimi; aynı el; Mahmut okur. |
| Başkâtip Zümrüt Hatun | P53 | belge | Şahmaran İzci Belkıs | Sırrın Sofrası’na gelen ikinci tebliğ: Belkıs’a ‘ahitten çekilme’ teklifi; aynı el. |
| Ahi Baba Süleyman | P21 | nesne | Ferhat Reis | Pruva Kutusu’nun kilidi Ankara usulü ‘ahi düğümü’yle bağlı; Ferhat: ‘Ankaralı usta yollamıştı’. |
| Ahi Baba Süleyman | P35 | belge | Matteo Conti | Galata lonca ilanında Ahi Baba’nın Rıfat’a cevabı: ‘İcazet ruhsat değildir.’ |
| Ahi Baba Süleyman | P42 | nesne | Demirci Dursun Usta | Dursun’un çekicinin sapında Ankara Ahi damgası: çıraklığını Süleyman’ın yanında görmüş. |
| Ahi Baba Süleyman | P49 | nesne | Ustan Murad | Murad pusulanın ‘Emek’ dişlisini Süleyman’ın kefe terazisiyle denkleştirir. |
| Reis Temel | P30 | haber | Kaptan Eleni | Kuşadası’na Karadeniz’den kuru balık sandığı: ‘Rıza geri alınır, uşağum. — T.’ |
| Reis Temel | P41 | haber | Galatalı Nuri | Boğaz’da fenersiz geçen kadırga: Temel’in tayfası eşlik ediyor (Nuri anlatır). |
| Yaylalı Zeynep | P1 | haber | Hancı Hagop | Peçeli ulak Hagop’a zarfı bırakmıştır; yüzü görülmez, adı yok. |
| Yaylalı Zeynep | P14 | haber | Kervancı Mehmet | L3’ü Mehmet’e ‘peçeli bir kadın’ bırakmıştır; bir yaylı şarkıyı mırıldanıp kaybolmuş. |
| Yaylalı Zeynep | P35 | haber | Kaptan Eleni | L6 Eleni’nin elindedir: ‘peçeli bir kadın bıraktı, adını vermedi’. |
| Yaylalı Zeynep | P42 | haber | Demirci Dursun Usta | L7 Dursun’un elindedir: ‘peçeli ulak bıraktı; bir şarkı mırıldanıyordu’. |
| Yaylalı Zeynep | P49 | haber | Şifacı Defne | Göreme kapısında bekleyen peçeli ulak; yüzü hâlâ örtülü. |
| Şahmaran İzci Belkıs | P33 | nesne | Kaptan Eleni | Kıyı Feneri Lensi’nin kutusunda Toros yılan-pulu şerit: ‘Kapıların ahdi tek ahittir.’ |
| Şahmaran İzci Belkıs | P44 | haber | Ustan Murad | Murad Belkıs’tan söz eder: ‘Mağara sözünü unutmaz; bir söz de ona.’ |
| Kaptan Eleni | P43 | haber | Şifacı Defne | Kapı Yolu’nda ışık işareti: Eleni’nin iki gemisi Ege kıyısında fener yakar. |
| Kaptan Eleni | P49 | nesne | Ustan Murad | Pusula çarkı için Eleni’nin gelgit çizelgesi; Murad ‘Vakit’ dişlisini ona göre ayarlar. |
| İpekçi Emine Hanım | P47 | nesne | Ustan Murad | Murad’ın belinde Emine’nin dokuduğu ‘kefalet kuşağı’; çözgüsü Kapalıçarşı usulü. |
| Muhafız-başı Karakaş Doğan | P14 | söylenti | Boz Ömer | Boz Ömer: ‘Muhafızların başındaki adam konuşmaz; emir verir. Bir zamanlar aynı ateşin başında oturduk.’ Ad yok. |
| Muhafız-başı Karakaş Doğan | P22 | belge | Baharatçı Selin | Mersin’de ‘Kefilsiz Avı’ emri, ‘M.-başı K.D.’ imzalı; Selin duvardan söker. |
| Muhafız-başı Karakaş Doğan | P31 | belge | Zeytinci Ayşe | Efes’e giden muhafız raporu: ‘tonik sandıkları izlensin’; imza K.D. |
| Muhafız-başı Karakaş Doğan | P36 | söylenti | Galatalı Nuri | Nuri: ‘Muhafız-başı İstanbul’da; kimseyle konuşmuyor’ — ilk kez bir yüz verilir. |
| Muhafız-başı Karakaş Doğan | P52 | belge | Tekne Ağası Hacı Bekir | Bekir’in kapısındaki muhafız nöbet cetveli: ‘K.D. denetledi’. |
| Kâtip Mahmut Efendi | P20 | belge | Ferhat Reis | Hayalet Kadırga seyir defterinin son sayfasında Ruhsat Heyeti onay mührü: Mahmut’un adıyla. |
| Kâtip Mahmut Efendi | P39 | belge | Başkâtip Zümrüt Hatun | Zümrüt’ün masasındaki dosya: Sivas kâtibi Mahmut’un ‘Kapı Taşı’ raporu. |
| Demirci Dursun Usta | P18 | haber | Yaylalı Zeynep | Dursun’un kızının düğün davetiyesi ocağın külüyle gelir: ‘düğünü ocak yüzünden erteledim’. |
| Demirci Dursun Usta | P30 | nesne | Kaptan Eleni | Dursun’dan Eleni’ye küçük bir çekiç: ‘anahtar usulü’ — kalıp hâlâ sahibinin. |
| Demirci Dursun Usta | P56 | nesne | Hancı Hagop | Sofra için Dursun’un dövdüğü demir kepçe; sapında ‘Örs yalan söylemez’ kazısı. |
| Sofçu Selma | P26 | haber | Baharatçı Selin | Tiftik bohçası Gülek yolunda: babasının yatak bedeli son taksiti; Selin getirmiş. |
| Sofçu Selma | P40 | not | Galatalı Nuri | Kapalıçarşı mezadında tiftik şalı satışa çıkar: ‘babam için’ etiketi. |
| Muhtesib Rıfat Bey | P28 | belge | Sarraf Rüstem Ağa | Tarsus pazarı tebliği: ‘Kızıl Ölçü’ yeni madde; Rüstem sevinir. |
| Muhtesib Rıfat Bey | P43 | belge | Şifacı Defne | Aksaray tüneli ağzında Kızıl Ölçü memurları: ‘ölçü dışı yük’ bahanesiyle yol kesmeye çalışırlar. |
| Boz Ömer | P33 | haber | Kaptan Eleni | Bozkır’dan ateş haberi: kurtlar geçidi açık tutuyor; Eleni bir sinyal alır. |
| Tekne Ağası Hacı Bekir | P37 | belge | Galatalı Nuri | İstanbul şubesinin borç defteri: Bekir’in imzası Galata’da da geçiyor. |
| Ferhat Reis | P36 | haber | Matteo Conti | Boğaz’da fenersiz kadırga haberi; Galata’da Matteo ve Nuri konuşur. |
| Baharatçı Selin | P38 | söylenti | İpekçi Emine Hanım | Galata’da bir baharatçı: ‘Mersinli kadının şifresi İstanbul’a ulaştı’. |
| Toroslu Yörük Ali | P41 | haber | Galatalı Nuri | Yörük göçerleri ‘misafir’ dedikleri kervanı Boğaz’a dek uğurlamış. |
| Sarraf Rüstem Ağa | P50 | söylenti | Hancı Hagop | Hagop: ‘Prim toplayıcı Rüstem’in adamları han’a uğradı; kapıya bir ‘güvence’ levhası asmak istediler.’ |
| Zeytinci Ayşe | P43 | haber | Şifacı Defne | Ayşe’nin incir sandığı Göreme’ye gelir: ‘Hasan için tonik değil, soru gönderiyorum.’ |
| Kadı Nusret Efendi | P45 | belge | Şifacı Defne | Defne’nin elindeki ‘evde bakım’ kâğıdı: Zehra Şifaiye defterinde ‘huzurlu’ yazılı ama adres hanesi bilerek boş bırakılmış; imza Nusret’in — Murad’ın yerini yazmamış (vicdanlı suç ortağının ilk izi). |
| Hatice (Sedef’in Annesi) | P60 | tanıklık | Kadı Nusret Efendi | İddia salonunda Hatice’nin tanıklığı: mum mührüne basılan çocuk elinin tarifi. |
| Kervancı Mehmet | P58 | belge | Sofçu Selma | Tanıkların Sofrası’nda Mehmet’in defterinden ‘kefilsiz aileler’ listesi okunur. |

**Motor karşılığı [Ö].** Kanalların çoğu **mevcut efektlerle** yazılır: `add_clue` (not/belge/nesne → Defter’e düşer), `give_item` (nesne), NPC replikinde söylenti/haber. Yalnız Han Köşesi için küçük bir *hub tetikleyicisi* gerekir (§14.2 “Han Köşesi hub damlası”). Veri biçimi §14.3’tedir; yazar kuralı: **bir kanal bir Perde’de en çok bir kez ve en çok 2 satır**.

**Sınır.** Bu bir *ek sahne yükü* değildir ama bir *yazım* yüküdür: 66 kanal × ≈ 25 sözcük ≈ 1 700 sözcük (≈ %3 ana hat). Kanal, *okunmasa da hikâye anlaşılır* kuralıyla yazılır; ipucu yükü taşıyan kanallar (HK3, P36 F2 muhatabı, P46 Ahit Metni’nin 5. satırı) **Üç İpucu Kuralı**’na (§8.3) zaten kayıtlıdır.

### 6.14 Diyalog kipleri — ikili, tanık, topluluk, solo, koro

**Soru:** *“Diyaloglar bazen karşılıklı, bazen solo olacak, dimi?”* — Evet. Kitap yedi kip tanımlar; her kip için **ne olduğu, yazım kuralı ve JSON karşılığı** aşağıdadır. Mevcut biçimde [P] (dikey dilim `dialogues_vs.json`) bir diyalog tek `npcId` ile adlandırılır ama düğümlerde **birden çok `speaker`** geçebilir (P1’de Hagop ve Mahmut; P2’de Hagop, Mahmut ve Murad’ın mektubu; P3’te Defne ve Murad’ın mektubu). Yani çok konuşanlı sahneler şemayla *zaten uyumludur*; eksik olan, **kipin açıkça tanımlanması** ve tanık/topluluk için **kadro** (`cast`) ve **dinleyici** (`listener`) bilgisidir. Kipler bu yüzden **[Ö] eklentidir** ve mevcut düğüm biçimini *kırmadan genişletir*.

| Kip | Ne | Yazım kuralı | JSON karşılığı [Ö] | Tüm sahnelerde payı (hedef) |
|---|---|---|---|---|
| İkili (Gezgin ↔ NPC) | Bir NPC ile birebir; varsayılan kip. | Her sahnenin tek amacı + tek engeli olur; seçenekler ton etiketli; sahne sonunda bir değer döner. | Ardışık düğümler; `speaker` = npcId \| `narrator`; seçenekte `tone`. | tüm sahnelerin ≈ %55–60’ı |
| Tanıklı ikili (NPC ↔ NPC, Gezgin tanık) | İki NPC birbirine konuşur; oyuncu dinler, en çok bir müdahale seçeneği vardır. | İki ucun *farklı ve çatışan* amacı olur (düet kartı); müdahale sahneyi durdurmaz, yalnız sonu değiştirir. | Dialog düzeyinde `mode:"tanik"`; düğümde `listener` (karşı NPC); müdahale = tek `choices` düğümü. | ≈ %12–15 |
| Topluluk (≥ 3 konuşan) | Üç ya da daha çok kişinin konuştuğu masa/meclis sahnesi. | Ekranda en çok 3 portre; her konuşanın bir amacı; ≥ 7 NPC’li sahnede *koro kuralı*: herkese en çok 1 satır. | `mode:"topluluk"`; düğümde `speaker` + isteğe bağlı `with:[npcId]` (ekranda kalanlar). | ≈ %10–12 |
| Solo — iç ses (Gezgin) | Karar öncesi nefes: Gezgin kendi kendine konuşur. | 2. tekil şimdiki zaman; en çok 6 düğüm; seçenekler dört tonun iç seslerini taşır. | `speaker:"narrator"`; seçenek `tone` + `voice:"merhamet\|kurnazlik\|yigitlik\|hikmet"`. | ≈ %6–8 |
| Solo — mektup/belge | Yazarın sesi (Murad, Zümrüt tebliği, defter sayfası). | Başlık-tarih-imza biçimi; ≤ 120 sözcük; yazarın sesi (zanaat benzetmesi / resmî dil); metin ekranda görünür. | `speaker:"doc:<yazarNpcId>"`; efekt `show_document` (mektup defterine düşer). | ≈ %4–5 |
| Solo — monolog | Bir NPC konuşur; oyuncu dinler (itiraf, savunma, masal). | ≤ 150 sözcük; seçenek yok ya da yalnız ‘Devam’; ortasında *oyuncunun bakışını* anlatan bir narrator satırı. | Ardışık düğümlerde aynı `speaker`; `mode:"solo"`. | ≈ %2–4 |
| Koro / kalabalık | Festival, pazar, meclis arkası; anonim satırlar. | Kişi başı en çok 1 satır, ≤ 60 krk; adı olmayan konuşan ‘bir kervancı’ gibi etiketlenir. | `speaker:"crowd"` + `tag` (örn. ‘Bir çocuk’). | ≈ %3 |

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

### 6.15 Kilit sahne kartları — hangi Perde hangi kipte yazılır (66 kart)

Her Kısım için, “o Perde’de **hangi kipte hangi sahne** yazılmalı?” sorusunun cevabıdır. Kart şunları taşır: **Perde · kip · kadro · dönüş** (sahnenin başında ve sonunda *değişen şey*: “güven → tedirginlik”) **· oyuncunun rolü** (dinler/katılır/müdahale eder) **· not**. Topluluk kartlarında her konuşanın amacı `karakter_kitabi.json` → `sahne_kartlari[].obj`’dedir.

**Kota (C13):** her Kısım’da **en az bir** solo, tanık, topluluk ve ikili kart bulunur. Toplamda 52 Perde’nin en az bir kartı vardır; kartı olmayan Perde’ler *varsayılan* ikili sahnedir.

| Kısım | İkili | Tanık | Topluluk | Solo·iç ses | Solo·belge | Solo·monolog | Koro | Toplam |
|---|---|---|---|---|---|---|---|---|
| K1 Zemheri | 2 | 2 | 1 | 1 | 0 | 0 | 0 | 6 |
| K2 Hıdırellez | 2 | 1 | 2 | 1 | 1 | 0 | 0 | 7 |
| K3 Yayla Göçü | 2 | 1 | 1 | 0 | 1 | 0 | 0 | 5 |
| K4 Bağ Bozumu | 2 | 2 | 1 | 1 | 1 | 0 | 0 | 7 |
| K5 Ocak Geceleri | 2 | 1 | 2 | 1 | 0 | 2 | 0 | 8 |
| K6 Kapalıçarşı | 2 | 4 | 1 | 1 | 1 | 0 | 0 | 9 |
| K7 Dönüş | 3 | 2 | 1 | 1 | 1 | 0 | 0 | 8 |
| K8 Altı Kefil | 1 | 3 | 2 | 0 | 0 | 1 | 0 | 7 |
| K9 Büyük Muhakeme | 1 | 2 | 2 | 1 | 0 | 2 | 1 | 9 |
| **Toplam** | **17** | **18** | **13** | **7** | **5** | **5** | **1** | **66** |

| Perde | Kısım | Perde adı | Kip | Kadro | Dönüş | Oyuncunun rolü / not |
|---|---|---|---|---|---|---|
| P1 | K1 | Pusulanın Döndüğü Gece | Solo·iç ses | Gezgin (oyuncu) | inkâr → merak | iç ses; köken varyantı; pusulaya dokunma/dokunmama — Pusula ‘kimseye göstermem’ yalanını ilk kez sınar. |
| P2 | K1 | Mühürlü Zarf | Tanık | Hancı Hagop, Kâtip Mahmut Efendi | güven → tedirginlik | tanık + 1 müdahale (Kurnazlık/Merhamet) — İkisi de asıl konuyu (Kapı Taşı) söylemez; Hagop bardağı doldurur. |
| P3 | K1 | Gökçepınar’ın Şifalı Mürekkebi | İkili | Şifacı Defne | yabancı → yarı güven | kaçamak yanıtları ayıklarsın; ‘Sedef’e bakmam lazım’ — Defne’nin ilk tell’i: kızınca sessizleşir; kekikle ellerini meşgul eder. |
| P4 | K1 | Anahtarı Kendin Döv | İkili | Demirci Dursun Usta | usta → öğrenci | göster-yapma sınavı; Dursun yardım etmez, gösterir — Zanaat dili: örs/çekiç; az konuşur. |
| P6 | K1 | Kapı Taşı | Tanık | Hatice (Sedef’in Annesi), Kâtip Mahmut Efendi | usul → vicdan | tanık; Hatice’ye söz/eşya verme seçeneği — Mahmut’un suskunluğu usulden vicdana ilk kayma. |
| P7 | K1 | Han Gecesi: İlk Söz | Topluluk | Hancı Hagop, Şifacı Defne, Demirci Dursun Usta | yalnızlık → ortaklık | katılır: avucunu basarsın — Her konuşan ‘rıza’ formülünün bir parçasını söyler. |
| P8 | K2 | Ankara Kalesi’ne Varış | Tanık | Ahi Baba Süleyman, Muhtesib Rıfat Bey | gelenek → baskı | tanık; Selma ve Kerem arka planda — Atasözü ↔ madde madde. |
| P9 | K2 | Bozkırın Borç Defteri | Solo·belge | Kervancı Mehmet | merak → ağırlık | dinler: Borç Defteri sayfaları — Rakamlar konuşur; yazılmayan sayfa sezdirilir. |
| P10 | K2 | Kızıl Ölçü | Topluluk | Muhtesib Rıfat Bey, Ahi Baba Süleyman, Kerem (Gezgin Kâtip) | tartışma → seçim | katılır: Kızıl Ölçü kararı |
| P12 | K2 | Hıdırellez | İkili | Şifacı Defne | mesafe → yakınlık | kalp 30: Kekik Kokusu — Şenlik Perde’si: çatışmasız (kishōtenketsu). |
| P12 | K2 | Hıdırellez | İkili | Kerem (Gezgin Kâtip) | tanıdık → dost | kalp 30: Yol Notları — Kerem’in ‘ayrıntı çoğaltma’ tell’i ilk kez burada duyulur. |
| P14 | K2 | Bozkır Geçidi | Solo·iç ses | Gezgin (oyuncu) | yalnız → birlikte | 1. kırılma öncesi iç ses (dört ton) — Yalan: ‘tek geçerim’; alternatif: ‘birlikte geçerim’. |
| P14 | K2 | Bozkır Geçidi | Topluluk | Boz Ömer, Ahi Baba Süleyman, Sofçu Selma, Kerem (Gezgin Kâtip), Kervancı Mehmet | ayrılık → geçit | katılır: geçit kararı |
| P16 | K3 | Yayla Şifacısı | İkili | Yaylalı Zeynep | peçe → yarım yüz | kalp 30: Peçenin Ardı |
| P18 | K3 | Borç Kayıkları | Tanık | Reis Temel, Tekne Ağası Hacı Bekir | mizah → borç baskısı | tanık; defterden ödeme seçeneği |
| P20 | K3 | Kadırganın Seyir Defteri | Solo·belge | Ferhat Reis | şüphe → gerçek | dinler: Kadırganın Seyir Defteri — Ferhat’ın kısa, fener-sayılı cümleleri. |
| P20 | K3 | Kadırganın Seyir Defteri | İkili | Yaylalı Zeynep | sır → itiraf | kalp 60: ‘ben getirdim’ |
| P21 | K3 | Pruva Kutusu | Topluluk | Reis Temel, Ferhat Reis, Tekne Ağası Hacı Bekir | borç → rıza | katılır: Pruva Kutusu kararı |
| P23 | K4 | Torosların Misafiri | İkili | Toroslu Yörük Ali | yabancı → misafir | Üç Gün Kanunu’nu ilk kez yaşar |
| P24 | K4 | Kızıl Mühür | Solo·iç ses | Gezgin (oyuncu) | inanç → kuşku | Konsey adı açıldı: iç ses; ‘Murad bunu biliyor muydu?’ — R4 sonrası nefes; dört ton aynı cümleyi farklı yorumlar. |
| P24 | K4 | Kızıl Mühür | Tanık | Baharatçı Selin, Sarraf Rüstem Ağa | pazarlık → ifşa | tanık; Rüstem ‘Konsey’ der (R4) |
| P25 | K4 | Şahmaran’ın Gözcüsü | İkili | Şahmaran İzci Belkıs | gözcü → paylaşım | Şahmaran’ın Gözcüsü: sır ve bedel |
| P27 | K4 | Gülek Hanı: Sır | Tanık | Şahmaran İzci Belkıs, Sarraf Rüstem Ağa | sır → yarım gerçek | tanık + 1 müdahale |
| P28 | K4 | Bağ Bozumu ve Sahte Mektup | Solo·belge | Sarraf Rüstem Ağa | güven → kuşku | dinler/okur: F1 sahte mektup — Rüstem eliyle okunur; metin ekranda. |
| P28 | K4 | Bağ Bozumu ve Sahte Mektup | Topluluk | Baharatçı Selin, Sarraf Rüstem Ağa, Toroslu Yörük Ali, Yaylalı Zeynep | şenlik → şüphe | katılır: sahte mektup meydanda |
| P29 | K5 | Aydın Rıhtımı: Kıyı Fenerinin Sırrı | Tanık | Kaptan Eleni, Matteo Conti | yabancı → ittifak adayı | tanık; Kerem ve Ayşe arka planda |
| P30 | K5 | Donanma Tedariki | İkili | Kaptan Eleni | meydan okuma → ilk güven | kalp 30: Fener Bekçisi; Kostas’ın adı ilk kez — Eleni’nin sivri dili; doğrudan sorar. |
| P31 | K5 | Zeytin Sofrası ve Yarım Sır | Topluluk | Zeytinci Ayşe, Şifacı Defne, Kaptan Eleni | öfke → yarım itiraf | katılır |
| P32 | K5 | Büyük Koğuş | Solo·iç ses | Gezgin (oyuncu) | temiz → dehşet → karar | Büyük Koğuş: uyuyanlar kefil; ‘güvenmemek de bir bedel mi?’ — Orta nokta; yalan ilk kez tersinden okunur. |
| P32 | K5 | Büyük Koğuş | Solo·monolog | Kadı Nusret Efendi | temiz → dehşet | dinler: ‘huzur’ turu — Her yatak numarası bir isimdir; Nusret rakam okur. |
| P33 | K5 | Kıyı Feneri Lensi | İkili | Kaptan Eleni | gurur → vakit | kalp 60: Vakit; lensi ısıtırken konuşursunuz — Eleni teşekkür etmez; ‘kaç vakit?’ diye sorar. |
| P34 | K5 | Ocak Geceleri: Yedi Uyurlar | Solo·monolog | Kerem (Gezgin Kâtip) | masal → hakikatin yarısı | dinler: Yedi Uyurlar masalı (meddah) — Hızır sessiz; Kerem’in ayrıntıları çoğalır. |
| P35 | K5 | Deniz İttifakı: Galata Loncası | Topluluk | Kaptan Eleni, Korsan Eskisi Yorgo, Matteo Conti | yalnızlık → ittifak | katılır: Deniz İttifakı kararı |
| P36 | K6 | Galata’ya İniş | Tanık | Matteo Conti, Kerem (Gezgin Kâtip) | tanıdık → gerilim | tanık; Gezgin ikisinin arasında yürür — Matteo ‘şaka’ yapar, Kerem ayrıntıyı çoğaltır. |
| P37 | K6 | Matteo’nun Kefili | Tanık | Matteo Conti, İpekçi Emine Hanım | borçlu → kefil adayı | tanık → karar D08 |
| P39 | K6 | Zümrüt Hatun’un Çayı | İkili | Başkâtip Zümrüt Hatun | düşman → ortaklık teklifi | düşmanla masa; Karakaş sessiz üçüncü; karar D10 |
| P40 | K6 | Kapalıçarşı Mezadı | Tanık | Matteo Conti, Sarraf Rüstem Ağa | teklif → ret | tanık; mezatta Rüstem Matteo’ya ‘sigortalı ortaklık’ sunar — Cömert görünen tehdit; Matteo defterini kapatır. |
| P41 | K6 | Gölge’nin Yüzü | Tanık | Kerem (Gezgin Kâtip), Galatalı Nuri | ima → yüzleşme | tanık; Nuri’nin bilgisi Kerem’in sırrına dokunur — İki yarım doğru; Gezgin müdahale ederse sahne kısalır. |
| P41 | K6 | Gölge’nin Yüzü | İkili | Kerem (Gezgin Kâtip) | dost → yüzleşme | Gölge’nin yüzü; Nuri ve Kirkor arkada; karar D15 |
| P42 | K6 | Rehine | Solo·belge | Ustan Murad | kayıp → kapı | okur: L7 ‘Eğer bunu okuyorsan sonuna geldin. Göreme.’ — Dursun taşır; peçeli ulak bırakmıştır. |
| P42 | K6 | Rehine | Solo·iç ses | Gezgin (oyuncu) | yalan geri döner | Rehine sonrası: ‘yalnız yürürüm’ cümlesi; dört ton ona yanıt verir — En dip; yalan oyuncunun kendi sözcükleriyle tekrar edilir. |
| P42 | K6 | Rehine | Topluluk | Başkâtip Zümrüt Hatun, Muhafız-başı Karakaş Doğan, Galatalı Nuri, Demirci Dursun Usta, Matteo Conti | ümit → en dip | katılır: karar D11 |
| P43 | K7 | Kapı Yolu: Göreme’nin Altı | İkili | Şifacı Defne | güven → kırgınlık | ‘Gelmeni istedim ama inmeni istemedim’ |
| P44 | K7 | Murad | İkili | Ustan Murad | kayıp → yüzleşme | anahtar sahne — Alt metin: söyleyemediği cümleler; sözcük bulamama. |
| P45 | K7 | Defne’nin Sırrı | Tanık | Şifacı Defne, Ustan Murad | koruma → açılma | tanık: Zehra konuşulur |
| P45 | K7 | Defne’nin Sırrı | İkili | Şifacı Defne | sır → ortak yük | kalp 60: Defne’nin Sırrı |
| P46 | K7 | Ahit Metni | Solo·belge | Ustan Murad | hata → belge | okur: Ahit Metni 5. satır — Sola yatık el (Zümrüt). |
| P46 | K7 | Ahit Metni | Solo·iç ses | Gezgin (oyuncu) | yalan → hakikat | kapak okunur: iç ses; Murad ve Defne tanık |
| P47 | K7 | Sofranın Hesabı | Topluluk | Ustan Murad, Matteo Conti, Şifacı Defne | plan → çıkar çatışması | katılır: Sofranın Hesabı |
| P48 | K7 | Göreme’de Gece | Tanık | Muhafız-başı Karakaş Doğan, Ustan Murad | eski dostluk → yarım çatışma | tanık; Nuri’nin gözü |
| P50 | K8 | Han Kanunu | İkili | Hancı Hagop | sır → kefalet | Han Kanunu; Mahmut tanık |
| P51 | K8 | Ahi Terazisi | Tanık | Ahi Baba Süleyman, Boz Ömer | kural → esneme | tanık; Rıfat teraziyi tutar |
| P53 | K8 | Sırrın Sofrası | Topluluk | Şahmaran İzci Belkıs, Baharatçı Selin, Toroslu Yörük Ali | sır → sofra | katılır: Sırrın Sofrası |
| P54 | K8 | Vaktin Feneri | Tanık | Kaptan Eleni, Kadı Nusret Efendi | savunma → itiraf | tanık: Kostas’ın yatak kaydı; Gezgin tek söz söyleyebilir — Kalp 90 sahnesi: Eleni ödemeyi birlikte yapmayı kabul eder. |
| P55 | K8 | Kefalet Bedesteni | Tanık | Galatalı Hancı Kirkor, Galatalı Nuri | tarafsızlık → taraf | tanık: Kirkor Nuri’nin bilgisini yumuşatır; Nuri tarafını seçer |
| P56 | K8 | Kefil Sofrası | Solo·monolog | Ustan Murad | kaçış → devir | dinler: L9 ‘Artık bu kapıdan ben değil, sen geçeceksin.’ (canlı) |
| P56 | K8 | Kefil Sofrası | Topluluk | Hancı Hagop, Ustan Murad, Şifacı Defne, Ahi Baba Süleyman, Reis Temel, Şahmaran İzci Belkıs, Kaptan Eleni, İpekçi Emine Hanım, Yaylalı Zeynep | yalnızlık → altı kefil | katılır: koro kuralı (her Kefil 1 satır) |
| P57 | K9 | Muhakeme Çağrısı | Tanık | Başkâtip Zümrüt Hatun, Muhafız-başı Karakaş Doğan | kabul → hazırlık | tanık: Muhakeme çağrısı |
| P58 | K9 | Tanıkların Sofrası | İkili | Hatice (Sedef’in Annesi) | bekleyiş → kabul | Sedef’in annesi: yardımı bedelini bilerek kabul eder; tanıklığı P60’ta — Hatice’nin ‘bedelini söyle’ cümlesinin karşılığı; Gezgin bedeli açıkça söyler. |
| P59 | K9 | Karakaş’la Gece | Tanık | Muhafız-başı Karakaş Doğan, Boz Ömer | düzen → seçim | arabulucu ya da tanık; flag_karakas_kazanildi |
| P60 | K9 | Muhakeme I: İddia | Topluluk | Başkâtip Zümrüt Hatun, Kadı Nusret Efendi, Sarraf Rüstem Ağa, Tekne Ağası Hacı Bekir, Muhtesib Rıfat Bey, Kâtip Mahmut Efendi | iddia → baskı | katılır: itirazlar; her konuşan bir ‘cevap’ |
| P61 | K9 | Muhakeme II: Savunma | Solo·monolog | Başkâtip Zümrüt Hatun | savunma → çatlak | dinler: karşı monolog 1 — Nare’den söz ederken ses yükselmez, ritim bozulur. |
| P61 | K9 | Muhakeme II: Savunma | Solo·monolog | Ustan Murad | kaçış → sorumluluk | dinler: karşı monolog 2 — Zümrüt’ün monoloğuna yanıt değil, aynı olayın öteki yüzü. |
| P62 | K9 | Kadim Mühür | Solo·iç ses | Gezgin (oyuncu) | bilgi → eylem | Kadim Mühür öncesi son nefes; dört ton aynı bedeli dört biçimde söyler — Seçim sonraki düğümde; iç ses seçimi yorumlamaz, hazırlar. |
| P62 | K9 | Kadim Mühür | Topluluk | Başkâtip Zümrüt Hatun, Ustan Murad, Şifacı Defne, Hancı Hagop, Matteo Conti | seçim → bedel | katılır: Kadim Mühür kararı |
| P63 | K9 | Üç Gün: Epilog | Koro | Hancı Hagop, Şifacı Defne, Ustan Murad, Sofçu Selma, Zeytinci Ayşe | son → yeni denge | epilog; koro: anonim kalabalık satırları — Hagop–Murad: ‘Çay soğudu’ geri çağrısı; Murad bu kez cümleyi bitirir. |

> **Dağılım hakkında.** Kartlardaki tanık payı (≈ %27) *kilit sahnelerin* payıdır; tüm diyaloğun yaklaşık %12–15’i tanık olmalıdır (§6.14 tablosundaki hedef). Kartlar *en önemli ve en zor* sahneleri seçtiği için kipler orada yoğunlaşır; sıradan Perde sahneleri ikili kalır.

### 6.16 Ses ayrımı — imza, yasak, örnek

Aynı oyunda otuz kişi konuşuyor; Türkçede **dilbilgisel cinsiyet yoktur** ve oyuncunun adı/cinsiyeti metne girmez; bu yüzden *kişiyi ayıran şey* **sözcük ve kalıp**tır. Her kartın **ses imzası** (bir ya da iki ayırt edici sözcük/kalıp), **yasağı** ve ≥ 2 örnek satırı vardır.

| Karakter | İmza sözcük/kalıp | Konuşma taktiği | İşaret (tell) | Yasak |
|---|---|---|---|---|
| Hancı Hagop | `evlat`, `çay` | Soruyu soruyla yanıtlar; şakayla yumuşatır, sonra bedeli tek cümlede açıkça söyler | Çay bardağını çevirir; cevabı geciktirir (yalan söylemez, geciktirir) | ‘yolcu’ (Mahmut’un sözcüğü) |
| Şifacı Defne | `kekik` | Kısa cümle; susarak soru sorar | Kızınca sessizleşir | Bağırmaz |
| Kerem (Gezgin Kâtip) | `yol notu` | Alıntı ve yol notuyla yakınlaşır | Yalan söylerken ayrıntıyı çoğaltır: saat, renk, ad | Hümeyra’nın adını erken söylemez |
| Matteo Conti | `defter` | Hesap-defter benzetmesi; kendini küçümseyerek savunur | Parmaklarıyla hesap yapar | Kendi suçunu başkasına yüklemez |
| Başkâtip Zümrüt Hatun | `biz` | Çoğul konuşur (‘biz’), ses yükseltmez | Çayı içmez, bardağı ısınmak için tutar | Bağırmak; ‘ben’ ile başlayan itiraf (P61 hariç) |
| Ustan Murad | `tav` | Mektupta zanaat benzetmesi (tav, su verme, örs); doğrudan emir yerine ‘öneri’ | Cümleyi bitiremeyince ellerine bakar | Zehra’dan ilk iki sahnede ‘karım’ diye söz etmez |
| Ahi Baba Süleyman | `eline, beline, diline` | Atasözüyle soru sorar | Sakalını sıvazlar | Aceleyle konuşmak |
| Reis Temel | `uşağum` | Mizahla yumuşatır; tehlikede sakinleşir | Gülünce bir şaka daha ekler | Küfür; yüksek ses |
| Yaylalı Zeynep | `kemençe` | Kemençe ve yayla benzetmeleri; kısa şarkı mırıltısı | Peçenin kenarını düzeltir | ‘Bilmem’ (gerçeği biliyorsa) |
| Şahmaran İzci Belkıs | `mağara` | Fısıltıya yakın konuşur; yalan söylemez, anlatır ama bir parçayı ayırır | Gözünü yarı kısar | Kesin ‘evet/hayır’ |
| Kaptan Eleni | `güverte` | Övgüyü hakaret gibi yapar; doğrudan sorar | Pusula yerine gökyüzüne bakarak yanıt verir | Teşekkür etmek (kolay kolay) |
| İpekçi Emine Hanım | `çözgü` | Her şeyi dokuma diliyle anlatır (çözgü, atkı, düğüm) | Parmaklarıyla düğüm atar | Kaba söz |
| Muhafız-başı Karakaş Doğan | `rapor` | Soru sormaz, emir verir | Omuz hizasında durur, ‘Rapor’a sığınır | Açıklama yapmak; özür dilemek (P59 hariç) |
| Kâtip Mahmut Efendi | `usulen` | ‘Usulen’ der ve kırmızı muma bakar | Mumun kokusundan hoşlanmaz, burnunu çeker | — |
| Demirci Dursun Usta | `örs` | Az konuşur, çekiçle noktalar | Elini örse koyar, sonra konuşur | — |
| Sofçu Selma | `tiftik` | Yorgun ama neşeli; kumaş benzetmesi | Elinden tiftik eksik olmaz | — |
| Muhtesib Rıfat Bey | `madde` | Madde madde konuşur, her şeyi numaralandırır | Parmakla sayar | — |
| Boz Ömer | `sürü` | Kısa konuşur; yardımı borç yapmaz | Ateşe bakar, sana bakmaz | — |
| Tekne Ağası Hacı Bekir | `evladım` | Nasihatle başlar, tehditle biter; ‘evladım’ | Tespih çekerken tehdit eder | — |
| Ferhat Reis | `fenersiz` | İşaret, fener, ses; az ve kısa | Cümleleri fener sayısıyla bitirir | — |
| Baharatçı Selin | `baharat` | Pazarlıkçı; koku üzerinden insan okur | Burnuyla karar verir | — |
| Toroslu Yörük Ali | `misafir` | Yavaş, hayvan benzetmeleri; ‘misafir’ sözcüğünü ciddiye alır | Cevap vermeden önce hayvanın yelesini okşar gibi eliyle havayı sıvazlar | — |
| Sarraf Rüstem Ağa | `prim` | Her cümleye bir fiyat ekler | Para sayar gibi parmak ovuşturur | — |
| Zeytinci Ayşe | `incir` | İncir sunar; ses yükseltmez | Kızınca elindeki işe daha dikkatli bakar | — |
| Kadı Nusret Efendi | `hukuken` | Hukuk terimleriyle kendini haklı çıkarır | Gözlüğünü silerek zaman kazanır | — |
| Galatalı Hancı Kirkor | `fiyatı` | Dedikoducu şakacı; fiyat söyler, sonra bedava verir | Tezgâhtan çıkarken eline bir şey tutuşturur | — |
| Galatalı Nuri | `duydum ki` | Fısıltı, yarım cümle, ‘duydum ki’ | Etrafı kontrol eder; sözün sonunu yutar | — |
| Hatice (Sedef’in Annesi) | `Sedef` | Kısa, yorgun; küçük ayrıntılardan konuşur; kızını şimdiki zamanda anlatır | Şalının ucunu elinde döndürür | — |
| Kervancı Mehmet | `kâr` | Her şeyi kâr-zarar ile özetler | Deftere yazmadığı şeyi saklar | — |
| Korsan Eskisi Yorgo | `bir keresinde` | Şakacı, bol hikâye, abartılı; ciddileşince ad verir | Hikâyesini her anlatışında bir gemi daha batırır | — |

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

| Perde | Kısım | Yeni isim | İsimler (ilk sahne görünüşü) |
|---|---|---|---|
| P1 | K1 | 3 | Hancı Hagop, Kâtip Mahmut Efendi, Yeşil Hırkalı Yolcu (Hızır) |
| P3 | K1 | 1 | Şifacı Defne |
| P4 | K1 | 1 | Demirci Dursun Usta |
| P6 | K1 | 1 | Hatice (Sedef’in Annesi) |
| P8 | K2 | 4 | Ahi Baba Süleyman, Sofçu Selma, Kerem (Gezgin Kâtip), Muhtesib Rıfat Bey |
| P9 | K2 | 1 | Kervancı Mehmet |
| P14 | K2 | 1 | Boz Ömer |
| P15 | K3 | 2 | Tekne Ağası Hacı Bekir, Reis Temel |
| P16 | K3 | 1 | Yaylalı Zeynep |
| P19 | K3 | 1 | Ferhat Reis |
| P22 | K4 | 2 | Baharatçı Selin, Toroslu Yörük Ali |
| P23 | K4 | 1 | Şahmaran İzci Belkıs |
| P24 | K4 | 1 | Sarraf Rüstem Ağa |
| P29 | K5 | 3 | Zeytinci Ayşe, Kaptan Eleni, Matteo Conti |
| P30 | K5 | 1 | Korsan Eskisi Yorgo |
| P32 | K5 | 1 | Kadı Nusret Efendi |
| P36 | K6 | 2 | Galatalı Hancı Kirkor, Galatalı Nuri |
| P37 | K6 | 1 | İpekçi Emine Hanım |
| P39 | K6 | 2 | Muhafız-başı Karakaş Doğan, Başkâtip Zümrüt Hatun |
| P44 | K7 | 1 | Ustan Murad |

| Kısım | Yeni isim toplamı (≤ 6) |
|---|---|
| K1 Zemheri | 6 |
| K2 Hıdırellez | 6 |
| K3 Yayla Göçü | 4 |
| K4 Bağ Bozumu | 4 |
| K5 Ocak Geceleri | 5 |
| K6 Kapalıçarşı | 5 |
| K7 Dönüş | 1 |
| K8 Altı Kefil | 0 |
| K9 Büyük Muhakeme | 0 |

**Uyarı:** **P8** 4 yeni isim taşır (Süleyman, Selma, Rıfat, Kerem). Önerim: Kerem’i P8’de *adsız bir yol arkadaşı* olarak ver, adını P9’da söyle (Hızır’ın “yeşil hırkalı yolcu” gibi *adı sonra gelen* biçim). Kısım 1’in 6’sı Hızır’ı da sayar; Hızır adsız ve sessiz olduğundan *bilişsel yük* 5’tir.

**Sahnedeki kadro yoğunluğu.** Perde başına ortalama **3,14** NPC sahnededir; en kalabalık Perde **P56** (10 NPC) *bilerek* bir şenlik sofrasıdır (koro kuralı):

| Sahnedeki NPC sayısı | Perde adedi | Perde’ler |
|---|---|---|
| 1 | 3 | P3, P4, P43 |
| 2 | 19 | P2, P5, P13, P15, P16, P22, P23, P24, P25, P26, P27, P30, P33, P38, P39, P44, P45, P46, P59 |
| 3 | 21 | P1, P7, P9, P10, P11, P18, P19, P20, P21, P31, P35, P37, P41, P47, P49, P50, P51, P52, P53, P54, P55 |
| 4 | 12 | P6, P8, P12, P17, P28, P29, P32, P34, P36, P40, P48, P57 |
| 5 | 6 | P14, P42, P58, P61, P62, P63 |
| 6 | 1 | P60 |
| 10 | 1 | P56 |

### 6.18 Karakter katmanının doğrulaması ve sınırları

`build_char.py` (20 denetim, hepsi OK) şunları sınar: **C01** 32 kimlik 32 kart · **C02** zorunlu alanlar · **C03** cevap benzersizliği · **C04–C07** beat’ler (Perde, tür, sıra; sahne beat’leri sahnede; kanal/mektup eşleşmesi; ilişki yaylarının anahtar Perde’leri) · **C08** kanallar · **C09** varlık boşluğu · **C10** düetler · **C11–C13** sahne kartları ve Kısım kotası · **C14–C16** ses · **C17** isim bütçesi · **C18** Hızır · **C19** Hatice · **C20** gizlilik/kimlik taraması.

| Kod | Denetim | Durum |
|---|---|---|
| C01 | Her kadro kimliğinin bir karakter kartı var (31 kimlik + Hızır = 32 kart) | OK |
| C02 | Kartların zorunlu alanları dolu (yalnız düz yaylarda ‘yalan’ boş olabilir; A kartlarında sır var) | OK |
| C03 | ‘Tema sorusuna cevap’ anahtarları benzersiz (Truby karakter ağı artıklık denetimi) | OK |
| C04 | Beat’ler: Perde 1–63, tür ∈ {sahne,mektup,kanal}, sıralı, katman başına asgari sayıda | OK |
| C05 | ‘sahne’ beat’leri karakterin gerçekten sahnede olduğu Perde’lerde | OK |
| C06 | ‘kanal’ beat’leri CHANNELS ile, ‘mektup’ beat’leri Murad mektuplarıyla eşleşir | OK |
| C07 | İlişki yaylarının anahtar Perde’leri kartların beat’lerinde var (6 yay) | OK |
| C08 | Uzak varlık kanalları: karakter o Perde’de sahnede DEĞİL; taşıyıcı sahnede; Han Köşesi her Kısım sonunda (K2–K7); ≤3 kanal/taşıyıcı/Perde; P24’ten önce ‘Konsey’ yok | OK |
| C09 | Varlık boşluğu kuralı (sahne ∪ yan görev ∪ mektup ∪ kanal): A-çekirdek ≤ 8, A-kefil ≤ 14, B ≤ 20 Perde; çekirdeğin ilk görünüşü ≤ P10 | OK |
| C10 | Düetler (21): benzersiz çift, karşıt amaçlar, sahneleri iki ucun da sahnede olduğu Perde’ler | OK |
| C11 | Sahne kartları (66): kip tanımlı, kadro Perde’de sahnede (solo_ic/solo_belge istisna), tanık=2 NPC+düet, topluluk ≥3 (>6 ise koro kuralı) | OK |
| C12 | Her düet en az bir sahne kartında kullanılır | OK |
| C13 | Her Kısım’da en az bir solo, tanık, topluluk ve ikili sahne kartı | OK |
| C14 | Ses imzası ayrımı: her imza yalnız sahibinin örneklerinde geçer; imzalar arası önek çakışması yok | OK |
| C15 | Örnek satırlar ≤ 140 karakter | OK |
| C16 | P24’ten önce sahneye çıkan karakterlerin örnek satırlarında ‘Konsey’ yok (adlandırma kuralı) | OK |
| C17 | Yeni isim bütçesi: Perde başına ≤ 4, Kısım başına ≤ 6 (ilk sahne görünüşüne göre) | OK |
| C18 | Hızır yalnız P1, P17, P34, P56’da sahnede; karakter kartında konuşma örneği yok; kanalı yok | OK |
| C19 | Hatice: P6’da kapıda, P58’de sahnede, P60’ta tanıklık kanalı (Sedef bağı kapanır) | OK |
| C20 | Üretilen karakter metinlerinde e-posta/bağlantı/model adı yok | OK |

**Doğrulayıcının kendisini sınadık.** 10 kasıtlı bozma (başka birinin imzasını örneğe koymak, Han Köşesi’ni silmek, beat’i yanlış Perde’ye taşımak, iki karaktere aynı cevabı vermek, tanık sahnesine sahnede olmayan NPC koymak, Zümrüt’ün iki kanalını silip boşluk açmak, kanal taşıyıcısını sahne dışına almak, P20 kanalına “Konsey” yazmak, 182 karakterlik örnek yazmak, P1’e üç ek isim koymak) **tümü ilgili denetimde yakalandı** — yani 20/20 OK, denetimin *körü körüne geçtiği* anlamına gelmez.

**Dürüst sınır.** Bütün denetimler **iç tutarlılığı** ölçer (kimlik, Perde, sahne varlığı, kota). *Karakterin iyi yazıldığını, düetin güldürdüğünü ya da ses imzasının doğal durduğunu* ölçmez. Kartların **içeriği** (ghost, secret, örnek satır) tasarım önerisidir **[Ö]**; kimi ayrıntıları (ör. Süleyman’ın çırağı, Eleni’nin tayfası Kostas’ın borcu, Temel’in imzası) kanonda yoktur ve sizin onayınıza açıktır (§19.1). Yazarlar kartı **bir başlangıç** olarak kullanmalı; ilk oyun/okuma testinde ses ayrımı bozulursa kart değişir, beat’ler değişmez.

<a id="s7"></a>
## 7. Ana senaryo — 9 Kısım, 63 Perde

> **Bu bölüm kitabın omurgasıdır.** Her Perde bir *oynanabilir hikâye birimidir*: 3 sahne + 1 kanca + varsa 1 karar; okuma ≈ 5–6 dk, oyun içi eylemi (zanaat, yolculuk, görev) ile birlikte tek bir oturuma sığar. Kartların her satırı **veridir** (`data/perde_catalog.json`); burada okunabilir biçimde dökülmüştür. Aşağıdaki kartların *her biri* doğrulayıcı tarafından denetlenir (§14.9: V01–V35).

### 7.0 Kartı nasıl okursun?

| Satır | Anlamı | Kodda karşılığı |
|---|---|---|
| **Yer / Kişiler** | Sahnenin geçtiği düğüm; sahnede konuşan/bulunan NPC’ler | `nodeId`, `regionId`, `npcs[]` |
| **Tür / vuruş** | Sahne, karar, bulmaca, zanaat, keşif, festival, yüzleşme… + yapı vuruşu (Çağrı, Eşik, Orta nokta, Her şey kaybedildi…) | `kind`, `beat` |
| **Süre** | Önceki Perde’den *en az* kaç **simüle saat** sonra açılır (kapı) ve kümülatif toplam; ortalama okuma süresi | `gate.afterSimHours`, `readMinutes` |
| **Özet (`>`)** | Oyuncuya Defter’de görünen kısa özet (≤62 sözcük) | `story.<perde>.sum` |
| **Sahneler** | Üç sahnenin tek cümlelik dökümü | `sceneN` |
| **Oyuncu öğrenir / Kanca** | Bilgi (≤140 krk) + sonraki Perde’ye bağlayan çengel | `info`, `hook` |
| **Karar** | Kalıcı ya da yankılı seçim (§8.1) | `decisionId` |
| **Bayrak (set)** | Bu Perde’nin ürettiği dünya bayrakları (§8.6) | `setsFlags[]` |
| **İpucu / Tohum / Meyve** | Üç İpucu Kuralı ve foreshadow defteri (§8.4–8.5) | `clues`, `plants`, `payoffs` |
| **Yan görev bağı** | Bu Perde’nin kapısını açtığı ya da kapattığı yan görev | `sideQuests[]` |
| **Kapı (mekanik)** | Perde’yi ilerletmek için gereken *oyun* eylemi: eşya, beceri, savaş | `gate.needs` |
| **Açılır** | Bu Perde ile açılan bölge/düğüm | `unlocks` |
| **Ödül / Verilen eşya / Mektup** | Akçe, eşya, mektup kimliği (L1–L9 / F1–F2) | `reward`, `giveItems`, `letter` |
| **Ton seçenekleri** | Sahne içi *diyalog* seçeneklerinin hangi özelliği çağırdığı (Merhamet / Kurnazlık / Yiğitlik / Hikmet). *Kararın* kendi seçenekleri ayrıca §8.1’dedir | `choices[].trait` |

**Üç ilke her kartta geçerlidir:** (1) **Hiçbir Perde yalnız bilgi vermez:** bilgi + duygu + seçenek (§17.3). (2) **Hiçbir seçim ana hikâyeyi kilitlemez:** kaçırılan şey her zaman bir telafi yolundan geri gelir (§13.4). (3) **Hiçbir Perde’de dövüş zorunlu değildir**; savaş yolu *bir* seçenektir ve bedeli görünür.

### 7.1 Dokuz Kısım bir bakışta

| Kısım | Ad | Mevsim (tat) | Bölge | Perde | Perde-Perde | Story Circle | Sim. saat | Sözcük | Şenlik |
|---|---|---|---|---|---|---|---|---|---|
| K1 | Zemheri | Kış | Sivas | P01–P07 | Perde I | 1 Konfor + 2 İhtiyaç | 17.0 | 5350 | Zemheri ve Ocak Geceleri |
| K2 | Hıdırellez | Bahar | İç Anadolu | P08–P14 | Perde I | 3 Git (eşik) | 27.0 | 5650 | Hıdırellez |
| K3 | Yayla Göçü | Yaz | Karadeniz | P15–P21 | Perde IIa | 4 Ara (deneme/dost) | 27.0 | 5600 | Yayla Göçü ve Er Meydanı |
| K4 | Bağ Bozumu | Güz | Akdeniz | P22–P28 | Perde IIa | 4 Ara (düşman yüzünü gösterir) | 28.0 | 5800 | Bağ Bozumu |
| K5 | Ocak Geceleri | Kış | Ege | P29–P35 | Perde IIa | 5 Bul (orta nokta) | 27.5 | 6250 | Ocak Geceleri |
| K6 | Kapalıçarşı | Bahar | Marmara | P36–P42 | Perde IIb | 6 Al (bedel) | 27.0 | 6500 | Kapalıçarşı Mezadı |
| K7 | Dönüş | Yaz | İç Anadolu | P43–P49 | Perde IIb | 7 Dön | 27.0 | 6450 | Göreme Gece Kervanı |
| K8 | Altı Kefil | Güz | Sivas | P50–P56 | Perde III | 7 Dön (müttefik toplama) | 28.0 | 6500 | Kefil Sofrası |
| K9 | Büyük Muhakeme | Kış | Marmara | P57–P63 | Perde III | 8 Değiş | 28.0 | 7100 | Büyük Zemheri |

**Üç perde (acts) bakışı** (kanon DUNYA-HIKAYE iskeletiyle uyumlu, §2.1):

| Perde (act) | Kısımlar | Perdeler | Rolü | Kırılma noktası |
|---|---|---|---|---|
| **I — Mektup** | K1–K2 | P01–P14 | Pusula döner; Murad’ın mektubu; Ahi kapısı; geçit | **1. Kırılma P14:** Bozkır Geçidi kararı (D01) |
| **IIa — Altı Kapı** | K3–K5 | P15–P35 | Deneme ve dostlar; Konsey yüzünü gösterir; uyku ekonomisi | **Orta nokta P32:** Büyük Koğuş; **Karar P35:** Galata Loncası (D09) |
| **IIb — Gölge** | K6–K7 | P36–P49 | Bedel; ihanet; her şey kaybedilir; Murad’la yüzleşme | **Dip P42:** Rehine; **Dönüş P43–P49** |
| **III — Muhakeme** | K8–K9 | P50–P63 | Altı Kefil; Büyük Muhakeme; son seçim; epilog | **Doruk P62:** Kadim Mühür (D14) |

### 7.1.1 Dramatik sorular zinciri

Her Kısım **tek bir dramatik soru** sorar ve bir sonrakine bir *cevap + yeni soru* bırakır. Okur/oyuncu yarım cevaplarla yürür; tam cevap yalnız son iki Kısım’dadır.

| Kısım | Soru (oyuncunun aklındaki) | Cevap (Kısım sonunda) | Devrettiği yeni soru |
|---|---|---|---|
| K1 Zemheri | Pusula neden döndü; Murad’ın mektubuna güvenilir mi? | Mektup gerçek; Konsey Sultan Hanı’nın altını kazıyor; **Parça I (SÖZ)** uyanıyor. | Kapı’ya ulaşmak için neden bu kadar kefil gerekiyor? |
| K2 Hıdırellez | Bozkır Kurtları kim; Ankara’daki Ahi kapısı kimi korumak zorunda? | Kurtlar *kefilsiz bırakılmış* insanlar; Konsey ruhsat ve kefalet ağıyla düzeni kuruyor. | Peçeli ulak ve “Hayalet Kadırga” kim? |
| K3 Yayla Göçü | Hayalet Kadırga kimin; peçeli ulak kim? | Kadırga Murad’ın ağı; ulak Zeynep; sandıklar Konsey’in gerçek defterleri. | Bu Konsey ne? Neden defterleri var? |
| K4 Bağ Bozumu | Kızıl Mühür Konseyi nedir; Matteo hain mi? | Konsey kefaleti satan bir düzen; Matteo’yu suçlayan mektup yarı gerçek, yarı sahte. | “Uyku hastalığı” nedir? |
| K5 Ocak Geceleri | Uyku hastalığı nedir; Konsey’in gücü nereden gelir? | Hastalar uyuyan **kefiller**; Konsey bir *uyku ekonomisi* kurmuş. | Zümrüt ne istiyor? “Gölge” kim? |
| K6 Kapalıçarşı | Zümrüt Hatun ne istiyor; “Gölge” kim? | Zümrüt kızı için ahdi bitirmek ister; Gölge Kerem’dir; Konsey rehine ile Parçaları alır. | Murad nerede? |
| K7 Dönüş | Murad nerede; neden yalan söyledi; şimdi ne yapılabilir? | Murad Göreme’de; ahit “ucu açık” yazılmış; çözüm **karşılıklı bitirme** (Kefil Sofrası). | Altı bölge yeni bir ahdi taşır mı? |
| K8 Altı Kefil | Altı bölge yeni ahdi taşıyabilir mi? | Her Kefil bedelini tartar; Kefil Sofrası ahdin şartını yerine getirir. | Mühür kimde kalacak? |
| K9 Büyük Muhakeme | Mühür kimin elinde, hangi bedelle? | Dört son: Altı Ahit, Altın Kervan, Uyuyan Bekçi, Üç Gün Kanunu (gizli). | Yedinci kapı? (DLC kancası §18) |

---

### 7.2 Kısım 1 — Zemheri (Sivas) · P01–P07

> **Sorusu:** *Pusula neden döndü?* · **İşlevi:** dünya + ihtiyaç (Story Circle 1–2) · **Mevsim tadı:** Kış (kar, han sıcağı) · **Beceri kapısı:** smithing 8 (P04)

**Ne yapar?** Oyuncuyu “güven” fikrine *yemek, ocak ve avuç izi* üzerinden sokar. İlk yedi Perde’de dünya kuralları **öğretilmez, gösterilir**: Hagop’un avucundaki soluk iz (Kanun 5), mühürlü zarf (Kanun 2: kefil), kurt ve sandık (Kanun 1: rıza *yalnız kendi avucunu bağlar*), Kapı Taşı (Altı Kapı fikri). Oyuncuya *yalan*ını da burada veririz: “*Kimseye güvenme*” (Murad’ın ilk mektubu) — ve Hagop’un tutumu bu cümleyi her Perde biraz daha çatlatır.

**Duygu eğrisi:** konfor (han) → merak (iğne döner) → baskı (ruhsat) → zanaat gururu (anahtarı kendin döversin) → tehlike (kurt) → keşif (mahzen) → bağlanma (İlk Söz). Kısım **bir şenlikle** biter (P07) ve oyuncuya ilk **ak damga**yı *bir başkasının avucunda* gösterir.

**Yazar notu.**
- **Köken varyantı** yedi Perde’de vardır (P01, P02, P19, P26, P43, P44, P63: giriş, mektup, fener kodu, dördüncü tat, taş bekçi, Murad’la yüzleşme, epilog); kalan 56 Perde ortaktır. Böylece üç farklı oyuncu üç farklı *giriş* ve *anma* ama aynı *yol* yaşar (§6.1).
- **Hızır’ın ilk izi (P01):** yeşil hırkalı yolcuya börek vermek *hiçbir şeyi kilitlemez*; ama dört izden en az üçü gizli son D’nin şartlarından biridir (§11.4). İz 1 oyuncudan *sormadan* gözlenir.
- **D02 (ruhsat)** ve **D03 (kurt)** ilk iki seçimdir: ikisi de *ilk bedel bilgisi* verir ama geri dönülmez bir kapı kapatmaz.
- **Kanon adımlar:** `st_1_hagop_zarf`→P02 · `st_2`→P03 · `st_3`→P05 · `st_4`→P07 (ödüller aynen, V16).
- **P04’ün mekanik kapısı** `rec_kapi_anahtari_demir`’dir (smithing 8: 2 demir külçe + 1 çam odunu); E-01 yaması burada değil, P30’dadır (tunç külçe).

**Künye (otomatik, veriden):**

| Alan | Değer |
|---|---|
| Kimlik | `sk_1_zemheri` · Perde I · Story Circle: 1 Konfor + 2 İhtiyaç |
| Yer · mevsim · şenlik | Sivas · Kış · Zemheri ve Ocak Geceleri |
| Perde aralığı | P01–P07 (7 Perde) |
| Süre | 17.0 sim. saat ≈ 4 gün (günde 1 oturum) · okuma ≈ 37 dk · bütçe ≈ 5350 sözcük |
| Perde arası boşluk (sim. saat) | 0 · 1.5 · 2.5 · 3 · 3 · 3.5 · 3.5 |
| Kararlar | D02 (P02), D03 (P05) |
| İfşalar | R1 (P07) |
| Mektup · mit | L1 (P02), L2 (P07), M1 (P07) |
| İlk kez sahnelenenler | Hancı Hagop (P01), Mahmut Efendi (P01), Yeşil Hırkalı Yolcu (P01), Şifacı Defne (P03), Dursun Usta (P04), Hatice (P06) |
| Han Köşesi | — |
| Beceri kapısı | `smithing` 8 (P04) |
| Kanon adım göçü | `st_1_hagop_zarf`→P02, `st_2_gokcepinar_iz`→P03, `st_3_bozkir_pusu`→P05, `st_4_divrigi_ferman`→P07 |

#### P01 · Pusulanın Döndüğü Gece
- **Yer:** Sivas · `node_sultan_hani`
- **Kişiler:** Hancı Hagop, Mahmut Efendi, Yeşil Hırkalı Yolcu
- **Tür / vuruş:** Sahne — Çağrı (kışkırtıcı olay)
- **Süre:** önceki Perde’den ≥ 0.0 sim. saat sonra (kümülatif 0.0 sa) · okuma ≈ 5.5 dk

> Fırtınada Sultan Hanı’na sığınırsın. Üç yıldır sessiz olan pirinç pusula kapağının iğnesi dönmeye başlar. Ruhsat memuru Mahmut Efendi han halkını sayarken köşede titreyen yeşil hırkalı bir yolcuya börek verip vermeyeceğine karar verirsin.

**Sahneler:** (1) Karlı fırtına, han kapısı; köken varyantı: Murad seninle nasıl bağlıydı · (2) Pusulanın iğnesi dönmeye başlar; Hagop’un yüzü değişir · (3) Mahmut’un ruhsat sayımı; köşedeki yeşil hırkalı yolcu (Hızır izi 1: börek ver / verme)

**Oyuncu öğrenir:** Pusula dönüyor; han yoklanıyor; Hagop bir şey biliyor.  
**Kanca:** Hagop tezgâhın altından mühürlü bir zarf çıkarır.
- **Bayrak (set):** `flag_hizir_1`
- **İpucu:** `clue_pusula_isinir`, `clue_kapak_cizik`
- **Tohum:** `fs_pusula_doner`, `fs_kapak_cizik`, `fs_hizir_han`, `fs_ruhsat_mumu`, `fs_kimseye_guvenme`
- **Ödül:** 30 akçe
- **Verilen eşya:** `item_pusula_kapagi`
- **Not:** köken varyantı, Hızır izi
- **Ton seçenekleri:** Merhamet / Kurnazlık / Hikmet

#### P02 · Mühürlü Zarf
- **Yer:** Sivas · `node_sultan_hani`
- **Kişiler:** Hancı Hagop, Mahmut Efendi
- **Tür / vuruş:** Kalıcı karar — Dünya kuralları ortaya çıkar
- **Süre:** önceki Perde’den ≥ 1.5 sim. saat sonra (kümülatif 1.5 sa) · okuma ≈ 5.2 dk

> Zarf Murad’ın el yazısıyla: yola çıkma, kapılar kazılıyor, Defne’ye git, Bozkır Kurtları’na güvenme. Mahmut Efendi izinsiz kervancıları ‘kefilsiz’ ilan etmekle tehdit eder; ruhsat meselesi seni ilk kez Ruhsat Heyeti’nin gündelik yüzüyle tanıştırır.

**Sahneler:** (1) Zarfın açılışı: Murad’ın mektubu #1 (kuru şefkat) · (2) Mahmut’un ruhsat tehdidi: öde / Hagop’un kefaleti / direnç (Karar D02) · (3) Hagop’un kefaleti görünür bir bedeldir: avucunda soluk bir iz

**Oyuncu öğrenir:** Murad yaşıyor olabilir; ruhsat = kefalet; kefil olmak bedel taşır.  
**Kanca:** Mektubun son satırı yalnız buharla okunur: Gökçepınar’da Defne.
- **Karar:** `d_han_ruhsati`
- **Bayrak (set):** `flag_ruhsat_ode`, `flag_ruhsat_hagop_kefil`, `flag_ruhsat_direnis`, `flag_konsey_dikkat_1`
- **İpucu:** `clue_murad_el_yazisi`, `clue_ruhsat_damgasi`, `clue_pecel_ulak`
- **Tohum:** `fs_ruhsat_damgasi`, `fs_hagop_ak_damga`
- **Yan görev bağı:** `sq_kervan_tekeri`
- **Ödül:** 60 akçe
- **Mektup:** L1
- **Not:** köken varyantı, kanon adım `st_1_hagop_zarf`
- **Ton seçenekleri:** Merhamet / Hikmet / Yiğitlik

#### P03 · Gökçepınar’ın Şifalı Mürekkebi
- **Yer:** Sivas · `node_gokcepinar`
- **Kişiler:** Şifacı Defne
- **Tür / vuruş:** Soruşturma — Rehber ile eşik
- **Süre:** önceki Perde’den ≥ 2.5 sim. saat sonra (kümülatif 4.0 sa) · okuma ≈ 4.8 dk

> Defne zarfı kekik buharına tutar; gizli satırlar çıkar: demir sandık, eski galerinin üçüncü kirişi, anahtarı kendin döv. Mürekkep şifaiye kâtiplerinin kullandığı türdendir. Defne yardım eder ama Murad’ın adını anarken sesi kısılır.

**Sahneler:** (1) Defne’nin açık hava tezgâhı; dağ kekiği toplama · (2) Buhar altında beliren satırlar · (3) Şifaiye mürekkebi üzerine kısa konuşma; Defne kaçamak yanıt verir

**Oyuncu öğrenir:** Sandık var; anahtarı kendin dövmelisin; mürekkep şifaiyeden.  
**Kanca:** Defne: ‘Sedef’e bakmam lazım’ — ve gözlerini kaçırır.
- **Kapı (mekanik):** item_dag_kekigi ×4 (tüketilir)
- **İpucu:** `clue_kekik_murekkep`, `clue_defne_kacamak_a`
- **Tohum:** `fs_defne_sir`, `fs_sifaiye_murekkebi`
- **Yan görev bağı:** `sq_oltu_muhur`, `q_uyku_sivas`
- **Açılır:** düğümler `node_camlibel`, `node_hafik`, `node_sarkisla`
- **Ödül:** 110 akçe
- **Not:** kanon adım `st_2_gokcepinar_iz`
- **Ton seçenekleri:** Hikmet / Merhamet / Kurnazlık

#### P04 · Anahtarı Kendin Döv
- **Yer:** Sivas · `node_sivas`
- **Kişiler:** Dursun Usta
- **Tür / vuruş:** Zanaat sınavı — Hazırlık / yetenek sınavı
- **Süre:** önceki Perde’den ≥ 3.0 sim. saat sonra (kümülatif 7.0 sa) · okuma ≈ 4.5 dk

> Dursun Usta kapı anahtarının ‘sıcak lehim’ ile nasıl dövüleceğini gösterir; usta yardım etmez, yalnız gösterir. Çıkışta düğün hazırlığı için börek ister. İlk gerçek zanaat sınavın.

**Sahneler:** (1) Dursun’un ocağı: ‘Örs yalan söylemez’ ve çıraklık kuralı · (2) Anahtarın dövülmesi: kalite = kilidin sessizliği · (3) Düğün hazırlığı teklifi (cozy yan görev)

**Oyuncu öğrenir:** Anahtar yapılabilir; zanaat bu hikâyede anahtar demektir.  
**Kanca:** Anahtar hazır; galeri artık çağırıyor.
- **Kapı (mekanik):** beceri: smithing ≥ 8; item_demir_kulce ×2 (tüketilir)
- **Bayrak (set):** `flag_anahtar_hazir`
- **Tohum:** `fs_dursun_taklit`
- **Yan görev bağı:** `sq_dugun_hazirligi`, `q_ustalik_demir`, `q_side_sahte_parca`
- **Ödül:** 70 akçe
- **Verilen eşya:** `item_kapi_anahtari_demir`
- **Ton seçenekleri:** Hikmet / Yiğitlik

#### P05 · Bozkır Kurdu ve Demir Sandık
- **Yer:** Sivas · `node_gokcepinar`
- **Kişiler:** Dursun Usta, Şifacı Defne
- **Tür / vuruş:** Kalıcı karar — Sınav / ilk eşik
- **Süre:** önceki Perde’den ≥ 3.0 sim. saat sonra (kümülatif 10.0 sa) · okuma ≈ 5.5 dk

> Gökçepınar’ın eski galerisinde bir bozkır kurdu sandığın başında bekler; kapağın kekik kokusunu tanır. Börekle yatıştırır ya da silahla geçersin. Sandık açılır: Parça I (SÖZ; taş ve avuç izi), Ankara Ahi Geçiş Fermanı ve ikinci mektup. Parça henüz uykudadır.

**Sahneler:** (1) Galeri girişi: ağaç gövdesinde pençe izi (Kurtlar’ın işareti) · (2) Kurt karşılaşması: börek / dövüş / kapağın kokusu (Karar D03) · (3) Sandığın açılışı: Parça I uykuda — bir kefilin avucu gerek

**Oyuncu öğrenir:** Parça gerçek; Kurtlar’ın işareti buralarda; Parça kefil ister.  
**Kanca:** Parçanın üstünde Hagop’un avucu kadar bir oyuk var.
- **Kapı (mekanik):** item_demir_cevheri ×6 (tüketilir); item_kapi_anahtari_demir ×1 (tüketilir)
- **Karar:** `d_kurt`
- **Düşman:** `enemy_bozkir_kurdu` (barışçıl çözüm var [P])
- **Bayrak (set):** `flag_kurt_borek`, `flag_kurt_dovus`, `flag_kurt_koku`
- **Bayrak (okur):** `flag_anahtar_hazir`
- **İpucu:** `clue_kurt_koku`
- **Tohum:** `fs_pence_izi`, `fs_kurt_koku`
- **Açılır:** düğümler `node_divrigi`, `node_kangal_hani`
- **Ödül:** 165 akçe + `item_demir_kilic`
- **Verilen eşya:** `item_parca_soz`
- **Not:** kanon adım `st_3_bozkir_pusu`
- **Ton seçenekleri:** Yiğitlik / Merhamet / Hikmet

#### P06 · Kapı Taşı
- **Yer:** Sivas · `node_sultan_hani`
- **Kişiler:** Hancı Hagop, Mahmut Efendi, Şifacı Defne, Hatice
- **Tür / vuruş:** Keşif — Dünya genişler
- **Süre:** önceki Perde’den ≥ 3.5 sim. saat sonra (kümülatif 13.5 sa) · okuma ≈ 5.2 dk

> Gece han mahzeninde Ruhsat Heyeti’nin adamları kazı yapar; Hagop mahzenin altındaki Kapı Taşı’nı yıllardır sessizce bekler. Bir çatlak mühür yüzüğü bulunur. Defne Şifaiye’den Sedef’in avucundaki soluk izi anlatır. Hagop ‘kapı’ kavramını ilk kez açıkça söyler.

**Sahneler:** (1) Mahzende kazı sesi: Mahmut’un adamları ve fener ışığı · (2) Kapı Taşı: Hagop’un ‘altı kapı’ anlatısı (yarım) · (3) Çatlak Mühür Yüzüğü bulunur; Defne’nin ‘Sedef’ notu

**Oyuncu öğrenir:** Altı kapı var; Ruhsat Heyeti birini kazıyor; uykuya benzeyen bir hastalık var.  
**Kanca:** Hagop: ‘Parçayı bana getir; ama önce bana inan.’
- **İpucu:** `clue_ak_damga_sedef`, `clue_alti_kapi_sozu`
- **Tohum:** `fs_kapi_tasi`, `fs_ak_damga`, `fs_altin_kervan_adi`
- **Yan görev bağı:** `q_side_catlak_muhur`, `q_uyku_sivas`, `sq_kervan_tekeri`
- **Ödül:** 70 akçe
- **Ton seçenekleri:** Hikmet / Kurnazlık / Merhamet

#### P07 · Han Gecesi: İlk Söz
- **Yer:** Sivas · `node_sultan_hani`
- **Kişiler:** Hancı Hagop, Şifacı Defne, Dursun Usta
- **Tür / vuruş:** Şenlik/Festival — Eşik / Kısım sonu
- **Süre:** önceki Perde’den ≥ 3.5 sim. saat sonra (kümülatif 17.0 sa) · okuma ≈ 6.2 dk

> Ocak Gecesi: han halkı ateş başında hikâye dinler. Hagop ‘İlk Söz’ü anlatır; ardından avucunu Parça I’e basar ve ilk kefaleti verir: taş uyanır, pusulanın ilk halkası aydınlanır. Mektup #2: Ankara’ya git.

**Sahneler:** (1) Ocak Gecesi: yolcular ve hikâyeler (M1: Şahmeran–Camsab, ‘İlk Söz’) · (2) Hagop’un kefalet töreni: avucundaki iz belirginleşir (bedel görünür) · (3) Pusulanın ilk halkası yanar; mektup #2 ve Ankara yolu

**Oyuncu öğrenir:** Mektup gerçek; Parça uyanır; bu hikâyenin ahlâkı: kefalet = ödünç taşınan ağırlık.  
**Kanca:** Mektup #2: ‘Ankara’da Ahi Baba’ya fermanı göster; kimseye anlatma.’
- **Bayrak (set):** `flag_kefalet_sivas`, `flag_m1_dinledi`
- **İpucu:** `clue_kapak_halka`
- **Tohum:** `fs_ilk_soz`, `fs_hagop_el`
- **Meyve:** `fs_ruhsat_damgasi`
- **Açılır:** bölge `ic_anadolu`; düğümler `node_ankara`, `node_kizilcahamam_hani`, `node_polatli`, `node_beypazari`
- **Ödül:** 210 akçe
- **Mektup:** L2
- **Not:** kanon adım `st_4_divrigi_ferman`
- **Ton seçenekleri:** Merhamet / Hikmet / Yiğitlik

---

### 7.3 Kısım 2 — Hıdırellez (İç Anadolu) · P08–P14

> **Sorusu:** *Kefilsiz kim? Kurtlar kim?* · **İşlevi:** Eşik + ilk büyük karar (Story Circle 3) · **Mevsim tadı:** Bahar · **Beceri kapısı:** tailoring 15 (P13)

**Ne yapar?** Oyuncu Sivas’ın korunaklı hanından **Ankara’nın pazarına** çıkar: ilk kez *kalabalıkla* karşılaşır. Ahi loncasının ahlâk sınavı (eline-beline-diline), Muhtesib Rıfat’ın *Kızıl Ölçü*sü (Konsey’in “yumuşak” yüzü), ilan tahtasındaki **kefilsiz listesi**: oyuncu *ilk kez* bir sınıfın nasıl üretildiğini görür. D04 (kefilsiz aile) hikâyenin **ilk gerçek ahlâki ikilemidir**: sığındırmak, kefil olmak (ak damga!) ya da bildirmek.

**Duygu eğrisi:** kalabalık/merak (Ankara) → vicdan (D04) → nefes (Hıdırellez: dilek ağacı + ilişki eşiği) → zanaat (Kapı Kilimi) → kırılma (Bozkır Geçidi).

**Yazar notu.**
- **Kerem tanıtılır (P08)** — okuyucuya *ipucu* verilir (üç hilal filigranı P10; “hep önce varan adım” P17) ama *hüküm* P41’e kadar saklıdır. D05’te Kerem’i *reddetsen bile* Kerem seni izler ve P41 yüzleşmesi “uzaktan izlendin” biçiminde başka bir sahneyle gelir (§13.4: kaçırılan seçim telafisi).
- **Dilek ağacı (P12)** oyuncunun *kendi huyunu söylemesini* sağlar: dilek, en çok hangi huyu istediğinin sözüdür. Dört ton bayrağından biri bırakılır (`flag_dilek_*`) ve **hiçbir kapıyı kilitlemez**; yalnız **P63 epilogunda** ağaçtaki bez parçanın *kim tarafından, hangi dilekle* bağlandığı olarak geri döner.
- **D01 Bozkır Geçidi (P14)** kanon kararıdır (`act1_bozkir_gecidi`): üç seçenek (köprü / anlaşma / kılıç) ve **bonuslar aynen korunur** (+%8 zanaat / +%8 pazar / +4 savaş). Hikâyeye yeni olarak *yankı görevleri* (`q_yanki_*`) ve P59’da Boz Ömer’in tanıklığı bağlanır.
- **Kısım sonu:** Süleyman Parça II’yi uyandırır; Karadeniz bölgesi açılır. Kanon: `st_5`→P09, `st_6`→P11, `st_7`→P14.

**Künye (otomatik, veriden):**

| Alan | Değer |
|---|---|
| Kimlik | `sk_2_hidirellez` · Perde I · Story Circle: 3 Git (eşik) |
| Yer · mevsim · şenlik | İç Anadolu · Bahar · Hıdırellez |
| Perde aralığı | P08–P14 (7 Perde) |
| Süre | 27.0 sim. saat ≈ 7 gün (günde 1 oturum) · okuma ≈ 39 dk · bütçe ≈ 5650 sözcük |
| Perde arası boşluk (sim. saat) | 4 · 4 · 4 · 3.5 · 3.5 · 4 · 4 |
| Kararlar | D01 (P14), D04 (P10), D05 (P09) |
| İfşalar | R2 (P14) |
| Mektup · mit | L3 (P14) |
| İlk kez sahnelenenler | Ahi Baba Süleyman (P08), Sofçu Selma (P08), Rıfat Bey (P08), Kerem (P08), Kervancı Mehmet (P09), Boz Ömer (P14) |
| Han Köşesi | HK1 (P14) |
| Beceri kapısı | `tailoring` 15 (P13) |
| Kanon adım göçü | `st_5_ankara_mehmet`→P09, `st_6_bozkir_erzak`→P11, `st_7_bozkir_karar`→P14 |

#### P08 · Ankara Kalesi’ne Varış
- **Yer:** İç Anadolu · `node_ankara`
- **Kişiler:** Ahi Baba Süleyman, Sofçu Selma, Rıfat Bey, Kerem
- **Tür / vuruş:** Sahne — Yeni dünya
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 21.0 sa) · okuma ≈ 5.2 dk

> Ankara’da Ahi lonca kapısı ferman ister; Ahi Baba Süleyman seni ‘eline, beline, diline’ sınavından geçirir. Pazarda Muhtesib Rıfat Bey’in Kızıl Ölçü tebliği ve ilan tahtasındaki kefilsiz listesi göze çarpar. Gezgin kâtip Kerem ‘yol notları’ satar.

**Sahneler:** (1) Ahi lonca kapısı: ferman ve üçlü soru · (2) Pazar: Kızıl Ölçü dayatması; Selma’nın tezgâhı · (3) Kerem’in yol notları: ilk yararlı ipucu (güven kazanır)

**Oyuncu öğrenir:** Ahi düzeni ile Muhtesib’in ‘Kızıl Ölçü’sü çatışıyor; kefilsiz bir sınıf var.  
**Kanca:** Kerem: ‘Aynı yöne gidiyoruz; neden birlikte gitmeyelim?’
- **Bayrak (okur):** `flag_ruhsat_hagop_kefil`, `flag_ruhsat_ode`, `flag_ruhsat_direnis`
- **İpucu:** `clue_kefilsiz_ilan`
- **Tohum:** `fs_kefilsiz_ilan`, `fs_kerem_not`
- **Yan görev bağı:** `sq_gece_sifasi`, `q_kefalet_ankara`
- **Ödül:** 60 akçe
- **Ton seçenekleri:** Hikmet / Merhamet / Kurnazlık / Yiğitlik

#### P09 · Bozkırın Borç Defteri
- **Yer:** İç Anadolu · `node_ankara`
- **Kişiler:** Kervancı Mehmet, Kerem, Şifacı Defne
- **Tür / vuruş:** Araştırma — Araştırma
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 25.0 sa) · okuma ≈ 5.5 dk

> Mehmet defterini açar: kefilsiz bırakılan aileler, kapatılan geçit, altı ay önce Tuz Gölü hanında gördüğü Murad. Defne’nin gönderdiği bir tonik Selma’nın babasına ulaşır; kokusu kapaktaki kekik kokusuyla aynıdır. Kerem yoldaş olmayı teklif eder.

**Sahneler:** (1) Mehmet’in defteri: kefilsiz aile listesi · (2) Tuz Gölü hanı: hancı kayıp, geçit kapalı · (3) Kerem’in teklifi: yoldaş olmak (Karar D05)

**Oyuncu öğrenir:** Kurtlar bir zamanlar kervancıydı; Murad yakın zamanda görülmüş.  
**Kanca:** Mehmet: ‘Defteri sana verirsem kefilim kim olur?’
- **Karar:** `d_kerem_yoldas`
- **Bayrak (set):** `flag_kerem_yoldas`, `flag_kerem_reddedildi`
- **İpucu:** `clue_borc_defteri`, `clue_defne_tonik`
- **Tohum:** `fs_defne_tonik`
- **Açılır:** düğümler `node_haymana`, `node_goreme`, `node_urgup`, `node_aksaray_kervansaray`
- **Ödül:** 180 akçe
- **Not:** kanon adım `st_5_ankara_mehmet`
- **Ton seçenekleri:** Hikmet / Kurnazlık / Merhamet

#### P10 · Kızıl Ölçü
- **Yer:** İç Anadolu · `node_ankara`
- **Kişiler:** Rıfat Bey, Ahi Baba Süleyman, Kerem
- **Tür / vuruş:** Kalıcı karar — İlk ahlâki ikilem
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 29.0 sa) · okuma ≈ 5.5 dk

> Rıfat Bey lonca ölçülerini Kızıl Ölçü ile değiştirmezse ruhsatı iptal edeceğini söyler. Aynı gün kefilsiz bir anne ve iki çocuk loncaya sığınır: sığındırırsın, kefil olursun (bedel) ya da bildirirsin. Kerem’in defterinin kapağında üç hilal filigranı fark edilir.

**Sahneler:** (1) Rıfat’ın tebliği: ölçü kâğıtları ve kırmızı mum · (2) Kefilsiz ailenin sığınma talebi (Karar D04) · (3) Kerem’in defteri: üç hilal filigranı (ince ipucu)

**Oyuncu öğrenir:** Kızıl Ölçü adil görünür ama tektir; ilk kez birine ‘kefil olabilirsin’.  
**Kanca:** Ahi Baba: ‘Sığınan kapıdan çevrilmez; ama kapıyı da kapatırlar.’
- **Karar:** `d_kefilsiz_aile`
- **Bayrak (set):** `flag_kefilsiz_siginak`, `flag_kefilsiz_kefil`, `flag_kefilsiz_ihbar`
- **İpucu:** `clue_kizil_olcu`, `clue_kerem_kagit`
- **Tohum:** `fs_kerem_kagit`
- **Yan görev bağı:** `q_yanki_kefilsiz_aile`
- **Ödül:** 90 akçe
- **Ton seçenekleri:** Merhamet / Hikmet / Kurnazlık

#### P11 · Konya Kervan Köprüsü Kerestesi
- **Yer:** İç Anadolu · `node_ankara`
- **Kişiler:** Sofçu Selma, Ahi Baba Süleyman, Kervancı Mehmet
- **Tür / vuruş:** Sahne — Yan hikâye ana hikâyeye bağlanır
- **Süre:** önceki Perde’den ≥ 3.5 sim. saat sonra (kümülatif 32.5 sa) · okuma ≈ 4.8 dk

> Köprü için çam odunu toplanır; Selma’nın tiftik kervanı da geçide muhtaçtır. Selma babasının ‘hastalığını’ anlatır; gece şifası için kekik ister. Babasının avucunda soluk bir iz ve bir yatak bedeli makbuzu vardır.

**Sahneler:** (1) Selma’nın tezgâhı: tiftik sevkiyatı kapalı geçitte · (2) Çam odunu teslimi; Ahi Baba köprü işini loncaya bağlar · (3) Selma’nın babası: ak damga ve ‘yatak bedeli’ makbuzu

**Oyuncu öğrenir:** Köprü onarılabilir; Selma’nın babası da bir yerde uyuyor.  
**Kanca:** Selma: ‘Bu ay yatak bedelini ödeyemezsem babam alt koğuşa alınırmış.’
- **Kapı (mekanik):** item_cam_odunu ×5 (tüketilir)
- **İpucu:** `clue_selma_baba`
- **Tohum:** `fs_selma_baba`, `fs_yatak_bedeli`
- **Yan görev bağı:** `sq_gece_sifasi`, `q_ustalik_dokuma`
- **Açılır:** düğümler `node_konya`, `node_nigde`, `node_karapinar`
- **Ödül:** 210 akçe
- **Not:** kanon adım `st_6_bozkir_erzak`
- **Ton seçenekleri:** Merhamet / Hikmet / Kurnazlık / Yiğitlik

#### P12 · Hıdırellez
- **Yer:** İç Anadolu · `node_ankara`
- **Kişiler:** Ahi Baba Süleyman, Sofçu Selma, Kerem, Şifacı Defne
- **Tür / vuruş:** Şenlik/Festival — Nefes alma / ilişki kapısı
- **Süre:** önceki Perde’den ≥ 3.5 sim. saat sonra (kümülatif 36.0 sa) · okuma ≈ 5.5 dk

> Hıdırellez şenliğinde dilek ağacına bir dilek bağlarsın; dilek hangi huyu en çok istediğinin sözüdür. Bozkır Kurtları’nın elçisi geçidi açanın kefilini göstereceğini söyler. Gece ateşinde yoldaşlarla yürüyüş: romans ve dostluk eşiği.

**Sahneler:** (1) Hıdırellez sabahı: dilek ağacı ve dilek seçimi (4 huy) · (2) Kurtların elçisi: ‘Geçidi açan kefilini gösterir’ · (3) Akşam ateşi: yoldaşlarla sohbet

**Oyuncu öğrenir:** Kurtlar ile pazarlık mümkün; dilek seçimi hatırlanacak.  
**Kanca:** Elçi: ‘Bozkırın sesi üç gün sonra Haymana’da.’
- **Bayrak (set):** `flag_dilek_yigitlik`, `flag_dilek_hikmet`, `flag_dilek_merhamet`, `flag_dilek_kurnazlik`
- **Bayrak (okur):** `flag_kerem_yoldas`
- **İpucu:** `clue_kurt_izi`
- **Tohum:** `fs_dilek`
- **Yan görev bağı:** `q_gonul_defne`, `q_gonul_kerem`, `q_gonul_mehmet`
- **Ödül:** 80 akçe
- **Ton seçenekleri:** Yiğitlik / Hikmet / Merhamet / Kurnazlık

#### P13 · Kapı Kilimi
- **Yer:** İç Anadolu · `node_aksaray_kervansaray`
- **Kişiler:** Ahi Baba Süleyman, Sofçu Selma
- **Tür / vuruş:** Zanaat sınavı — Yetenek sınavı (Kapı II)
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 40.0 sa) · okuma ≈ 5.5 dk

> Aksaray Kervansarayı’nın hancısı kayıptır; mahzende Heyet’in kazı izi ve Göreme’ye uzanan eski bir tünel işareti vardır. Selma’nın tiftiğiyle Kapı Kilimi’ni dokursun; motifin çekirdeğinde Parça II saklıdır.

**Sahneler:** (1) Boş han, kazılmış mahzen, duvarda tünel işareti · (2) Kilim motifi: Ahi Baba’nın ‘üç düğüm’ deseni · (3) Dokuma sınavı ve kilimin çekirdeğinde Parça II

**Oyuncu öğrenir:** İkinci kapı bir han; tünel Göreme’ye gider.  
**Kanca:** Parça II elinde, ama Boz Ömer’in geçidi hâlâ kapalı.
- **Kapı (mekanik):** beceri: tailoring ≥ 15; item_kapi_kilimi ×1 (tüketilir)
- **İpucu:** `clue_aksaray_tunel`
- **Tohum:** `fs_aksaray_tunel`
- **Yan görev bağı:** `q_ustalik_dokuma`
- **Ödül:** 120 akçe
- **Verilen eşya:** `item_parca_emek`
- **Ton seçenekleri:** Hikmet / Merhamet

#### P14 · Bozkır Geçidi
- **Yer:** İç Anadolu · `node_haymana`
- **Kişiler:** Boz Ömer, Ahi Baba Süleyman, Sofçu Selma, Kerem, Kervancı Mehmet
- **Tür / vuruş:** Kalıcı karar — Perde sonu / 1. Kırılma
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 44.0 sa) · okuma ≈ 6.9 dk

> Geçit kapalı. Köprüyü köylülerle onarmak, Boz Ömer’le gizli anlaşma yapmak veya geçidi kılıçla açmak seçeneklerin; her biri Kurtlar’ın kim olduğuna, kefilsizlerin kaderine ve Ahi Baba’nın kefaletine yansır. Süleyman Parça II’yi uyandırır; Karadeniz’in kapısı açılır.

**Sahneler:** (1) Geçitte Boz Ömer: ‘kefilsiz’ kelimesinin tarifi · (2) Üç yol (Karar D01): köprü / anlaşma / kılıç · (3) Ahi Baba’nın kefalet töreni; Parça II uyanır; mektup #3

**Oyuncu öğrenir:** Kurtlar kefilsizlerdir; seçimin Ömer’in geleceğini belirler.  
**Kanca:** Mektup #3: ‘Kuzeye, sisin içine. Kadırga seni bulur.’
- **Karar:** `act1_bozkir_gecidi`
- **Düşman:** `enemy_yol_eskiyasi` (barışçıl çözüm var [P])
- **Bayrak (set):** `flag_gecit_kopru`, `flag_gecit_anlasma`, `flag_gecit_kilic`, `flag_kefalet_ankara`
- **Bayrak (okur):** `flag_kurt_borek`, `flag_kurt_dovus`, `flag_kurt_koku`, `flag_kerem_yoldas`
- **İpucu:** `clue_kurt_izi`
- **Tohum:** `fs_ahi_kefalet`
- **Meyve:** `fs_pence_izi`, `fs_kefilsiz_ilan`, `fs_kurt_koku`
- **Yan görev bağı:** `q_yanki_kopru`, `q_yanki_anlasma`, `q_yanki_kilic`
- **Açılır:** bölge `karadeniz`; düğümler `node_samsun`, `node_sinop`, `node_bafra_hani`, `node_alacam`
- **Ödül:** 220 akçe
- **Mektup:** L3
- **Not:** kanon adım `st_7_bozkir_karar`
- **Ton seçenekleri:** Merhamet / Kurnazlık / Yiğitlik

---

### 7.4 Kısım 3 — Yayla Göçü (Karadeniz) · P15–P21

> **Sorusu:** *Hayalet Kadırga kimin?* · **İşlevi:** Deneme ve dostlar (Story Circle 4a) · **Mevsim tadı:** Yaz · **Beceri kapısı:** forestry 20 (P21)

**Ne yapar?** Hikâye ilk kez **denize** açılır: sis, söylenti, kemençe, güreş. Oyuncunun *takımı* burada kurulur: Temel (Kefil III), Zeynep (peçeli ulak), Ferhat (Hayalet Kadırga). **Hacı Bekir’in borç kayıkları** ilk *sistem düşmanı*dır: bir kişi değil, bir *sözleşme maddesi* (“yatak bedeli”). İsmail’in “uyku hastalığı” ilk kez adlandırılır — oyuncu *henüz ne olduğunu bilmez*.

**Duygu eğrisi:** sis ve söylenti → sıcak dostluk (Zeynep’in şarkısı) → şenlik (güreş) → kasvet (borç kayıkları) → heyecan (kadırga gecesi) → açıklama (seyir defteri) → ustalık (pruva kutusu).

**Yazar notu.**
- **P19’da savaş *bir* seçenektir** (Ferhat’ın adamları); barışçıl yol Murad’ın öğrettiği **fener kodu**dur ve anlatımı köken varyantına göre değişir (üç farklı “Murad bana bunu şöyle öğretmişti” anısı). `flag_kadirga_baris` / `flag_kadirga_dovus` yalnız tonu ve Ferhat’ın sonraki tavrını etkiler.
- **D06 (Bekir’in defteri: yak / sat / Ahi mahkemesine ver)** P21’de açılır, **P52** ve **P60 Muhakeme**’de sonucunu verir: *yak* (Yiğitlik) = borçlular nefes alır ama delil kalmaz; *sat* (Kurnazlık) = +400 akçe, ama Rüstem koz kazanır (Muhakeme’de karşı delil, W −1); *Ahi mahkemesi* (Hikmet) = Muhakeme’de güçlü delil (W +2).
- **Hızır’ın ikinci izi (P17)** şenlikte: sıraya girmeyen yeşil hırkalı yolcu börek bekler.
- **Kanon:** `st_8`→P15, `st_9`→P20, `st_10`→P22 (Kısım 4’e sarkar).

**Künye (otomatik, veriden):**

| Alan | Değer |
|---|---|
| Kimlik | `sk_3_yayla_gocu` · Perde IIa · Story Circle: 4 Ara (deneme/dost) |
| Yer · mevsim · şenlik | Karadeniz · Yaz · Yayla Göçü ve Er Meydanı |
| Perde aralığı | P15–P21 (7 Perde) |
| Süre | 27.0 sim. saat ≈ 7 gün (günde 1 oturum) · okuma ≈ 39 dk · bütçe ≈ 5600 sözcük |
| Perde arası boşluk (sim. saat) | 4 · 4 · 4 · 3.5 · 4 · 4 · 3.5 |
| Kararlar | D06 (P21) |
| İfşalar | R3 (P20) |
| Mektup · mit | L4 (P21) |
| İlk kez sahnelenenler | Reis Temel (P15), Hacı Bekir (P15), Yaylalı Zeynep (P16), Ferhat Reis (P19) |
| Han Köşesi | HK2 (P21) |
| Beceri kapısı | `forestry` 20 (P21) |
| Kanon adım göçü | `st_8_samsun_temel`→P15, `st_9_samsun_defter`→P19, `st_9_samsun_defter`→P20 |

#### P15 · Samsun Limanı: Sis ve Söylenti
- **Yer:** Karadeniz · `node_samsun`
- **Kişiler:** Reis Temel, Hacı Bekir
- **Tür / vuruş:** Sahne — Yeni dünya
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 48.0 sa) · okuma ≈ 5.2 dk

> Samsun limanında Reis Temel gece sisinde fenersiz gelen bir kadırgadan söz eder; pruvada Murad’ın eski kervan armasını gördüğüne yemin eder. Tekne Ağası Hacı Bekir’in ‘hayırsever’ borç kayıkları limanı sessizce ele geçirmiştir.

**Sahneler:** (1) Temel’in lokantası: hamsi ve söylenti · (2) Kadırga hikâyesi: arma tarifi · (3) Bekir’in borç kayığı: kefalet damgalı sözleşme

**Oyuncu öğrenir:** Hayalet Kadırga var; limanın gerçek patronu borç.  
**Kanca:** Temel: ‘Gecenin fenerini söndürürsen kadırga seni bulur, uşağum.’
- **İpucu:** `clue_murad_arma`
- **Tohum:** `fs_kadirga_arma`, `fs_bekir_borc`
- **Yan görev bağı:** `sq_ilan_demir`
- **Açılır:** düğümler `node_amasya`, `node_kavak`, `node_ladik`, `node_kastamonu_hani`
- **Ödül:** 150 akçe
- **Not:** kanon adım `st_8_samsun_temel`
- **Ton seçenekleri:** Yiğitlik / Hikmet / Merhamet / Kurnazlık

#### P16 · Yayla Şifacısı
- **Yer:** Karadeniz · `node_samsun`
- **Kişiler:** Yaylalı Zeynep, Reis Temel
- **Tür / vuruş:** Sahne — Dost kazanma
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 52.0 sa) · okuma ≈ 4.8 dk

> Yaylalı Zeynep sis humması geçiren balıkçıları tedavi ederken kemençe çalar. Mektup kâğıdının kokusunu tanır ve susar; sorulara şarkıyla yanıt verir. İlan tahtası için demir ister; tahta ‘kefilsiz’ ilanlarıyla doludur.

**Sahneler:** (1) Sis humması çadırı; kekik ve yayla otları · (2) Kemençe: ‘peçeli ulak’ sorusu ve kaçamak · (3) İlan tahtası: kefilsiz ilanlarını değiştirme işi

**Oyuncu öğrenir:** Zeynep bir şey saklıyor; mektubun kâğıdı onu tanıyor.  
**Kanca:** Zeynep: ‘Kâğıdı nerede buldun? — Yok, söyleme.’
- **İpucu:** `clue_kemence_mum`
- **Tohum:** `fs_zeynep_mum`
- **Yan görev bağı:** `sq_ilan_demir`, `q_gonul_zeynep`
- **Ödül:** 80 akçe
- **Ton seçenekleri:** Merhamet / Hikmet / Kurnazlık / Yiğitlik

#### P17 · Yayla Göçü ve Er Meydanı
- **Yer:** Karadeniz · `node_samsun`
- **Kişiler:** Reis Temel, Yaylalı Zeynep, Kerem, Yeşil Hırkalı Yolcu
- **Tür / vuruş:** Şenlik/Festival — Nefes alma / ikincil tema
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 56.0 sa) · okuma ≈ 5.5 dk

> Yayla göçü şenliğinde Temel yağlı güreş turnuvasını yönetir; savaşsız yoldan ‘şenlik sofrası’nı organize edebilirsin. Kerem Samsun’a senden önce gelmiştir. Ateş başında sıraya girmeyen yeşil hırkalı yolcu börek bekler.

**Sahneler:** (1) Yayla alayı ve Er Meydanı: güreş / sofra / hakemlik seçimi · (2) Kerem’in ‘tesadüfen’ önde olması (fark edersen not düşer) · (3) Gece ateşi: yeşil hırkalı yolcu (Hızır izi 2)

**Oyuncu öğrenir:** Kerem hep bir adım önde; yayla göçü bir kefalet töreni gibi işler.  
**Kanca:** Kerem: ‘Yol bana kısa gelir, bilirsin.’
- **Bayrak (set):** `flag_hizir_2`
- **Bayrak (okur):** `flag_kerem_yoldas`
- **İpucu:** `clue_kerem_hep_once`
- **Tohum:** `fs_kerem_hep_once`, `fs_hizir_yayla`
- **Ödül:** 80 akçe
- **Not:** Hızır izi
- **Ton seçenekleri:** Yiğitlik / Merhamet / Kurnazlık / Hikmet

#### P18 · Borç Kayıkları
- **Yer:** Karadeniz · `node_samsun`
- **Kişiler:** Reis Temel, Hacı Bekir, Yaylalı Zeynep
- **Tür / vuruş:** Araştırma — Araştırma / düşmanın yüzü
- **Süre:** önceki Perde’den ≥ 3.5 sim. saat sonra (kümülatif 59.5 sa) · okuma ≈ 5.5 dk

> Balıkçı İsmail ‘uyku hastalığına’ yakalanmıştır; oğlu Cemil babasının fenerini yakmaya devam eder. Hacı Bekir’in sözleşmesindeki ‘yatak bedeli’ maddesi gerçek yüzü gösterir. Defteri ele geçirmek için plan kurarsın.

**Sahneler:** (1) İsmail’in kulübesi: Cemil’in feneri, uyuyan baba, ak damga · (2) Bekir’in sözleşmesi: yatak bedeli maddesi · (3) Defteri alma planı (üç yöntem; D06 hazırlığı)

**Oyuncu öğrenir:** Uykular bir borç türü; Bekir’in sözleşmesi tehlikeli.  
**Kanca:** Cemil: ‘Babam uyandığında feneri yanık görsün.’
- **İpucu:** `clue_yatak_bedeli_ismail`, `clue_bekir_panik`
- **Meyve:** `fs_yatak_bedeli`
- **Yan görev bağı:** `q_uyku_samsun`, `q_kefalet_samsun`
- **Ödül:** 100 akçe
- **Ton seçenekleri:** Merhamet / Kurnazlık / Hikmet / Yiğitlik

#### P19 · Sisteki Hayalet Kadırga
- **Yer:** Karadeniz · `node_samsun`
- **Kişiler:** Ferhat Reis, Reis Temel, Yaylalı Zeynep
- **Tür / vuruş:** Macera — Sınav (savaş / barış)
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 63.5 sa) · okuma ≈ 5.5 dk

> Gece sisinde fenersiz kadırga yanaşır. Savaşabilir ya da Murad’ın sana öğrettiği fener kodunu (köken varyantı) kullanıp mürettebatı yatıştırabilirsin. Kadırga Heyet’in değil, Murad’ın ağıdır.

**Sahneler:** (1) Sis, fenersiz gölge, kürek sesi · (2) Fener kodu: köken varyantı (demirci / kervancı / şifacı) · (3) Mürettebat: eski kervancılar ve kefilsizler

**Oyuncu öğrenir:** Kadırga düşman değil; Murad’ın taşıma ağı var.  
**Kanca:** Ferhat: ‘Seyir defterini ancak sana veririm; Temel’in kulağı duymasın.’
- **Düşman:** `enemy_hayalet_korsan` (barışçıl çözüm var [P])
- **Bayrak (set):** `flag_kadirga_baris`, `flag_kadirga_dovus`
- **Meyve:** `fs_kadirga_arma`
- **Ödül:** 95 akçe
- **Not:** köken varyantı, kanon adım `st_9_samsun_defter`
- **Ton seçenekleri:** Yiğitlik / Hikmet / Merhamet / Kurnazlık

#### P20 · Kadırganın Seyir Defteri
- **Yer:** Karadeniz · `node_samsun`
- **Kişiler:** Ferhat Reis, Yaylalı Zeynep, Reis Temel
- **Tür / vuruş:** Araştırma — Gerçek ortaya çıkar
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 67.5 sa) · okuma ≈ 5.9 dk

> Ferhat Reis seyir defterini verir: sandıklar Heyet’in gerçek kefalet defterleridir ve Toroslar’da Gülek Hanı mahzenine taşınmıştır. Zeynep peçeli ulak olduğunu itiraf eder: ‘Murad bana yüz açma dedi.’ Göreme’ye uğramanı da önerir.

**Sahneler:** (1) Defter okuma: sandık nakilleri ve tarihler · (2) Zeynep’in itirafı: ‘ben getirdim’ ve ‘Göreme’ye uğra, Defne bilir’ · (3) Akdeniz yolu: Gülek’e doğru

**Oyuncu öğrenir:** Ulak Zeynep; sandıklar Heyet’in defterleri; Defne’nin Göreme bağı.  
**Kanca:** Zeynep: ‘Göreme’ye uğra. Defne sana her şeyi söylemeyecek — suçlama onu.’
- **Bayrak (set):** `flag_defter_sandik_yolu`
- **Bayrak (okur):** `flag_kadirga_baris`, `flag_kadirga_dovus`
- **İpucu:** `clue_seyir_defteri`, `clue_zeynep_goreme`
- **Tohum:** `fs_defter_sandiklari`
- **Meyve:** `fs_zeynep_mum`, `fs_defne_tonik`
- **Ödül:** 185 akçe + `item_deniz_pusulasi`
- **Not:** kanon adım `st_9_samsun_defter`
- **Ton seçenekleri:** Hikmet / Merhamet / Kurnazlık / Yiğitlik

#### P21 · Pruva Kutusu
- **Yer:** Karadeniz · `node_bafra_hani`
- **Kişiler:** Reis Temel, Ferhat Reis, Hacı Bekir
- **Tür / vuruş:** Zanaat sınavı — Yetenek sınavı (Kapı III) + karar
- **Süre:** önceki Perde’den ≥ 3.5 sim. saat sonra (kümülatif 71.0 sa) · okuma ≈ 6.2 dk

> Bafra Hanı kıyısında kadırganın pruva kutusu geçme tekniğiyle yapılmıştır: doğru kerestenin seçimi ve geçmenin çözülmesi gerekir. Parça III (RIZA) çıkar; Temel kefalet verir. Hacı Bekir’in defteri için üç yol: yak / sat / Ahi mahkemesine ver (Karar D06).

**Sahneler:** (1) Pruva kutusu: kereste seçimi ve geçme çözümü · (2) Temel’in kefalet töreni: ‘rıza’ tarifi · (3) Karar D06: Bekir’in defteri; mektup #4

**Oyuncu öğrenir:** Rıza = zorlamasız ‘evet’; borç-sözleşmeler bunu bozar.  
**Kanca:** Mektup #4: ‘Güneye. Baharatın şifresi yolu açar.’
- **Kapı (mekanik):** beceri: forestry ≥ 20
- **Karar:** `d_bekir_defteri`
- **Bayrak (set):** `flag_bekir_defter_yak`, `flag_bekir_defter_sat`, `flag_bekir_defter_ahi`, `flag_kefalet_samsun`
- **Tohum:** `fs_bekir_defteri`
- **Yan görev bağı:** `q_yanki_bekir_defter`, `q_ustalik_ahsap`
- **Açılır:** bölge `akdeniz`; düğümler `node_mersin`, `node_tarsus`, `node_liman_hani`, `node_camliyayla`
- **Ödül:** 200 akçe
- **Verilen eşya:** `item_parca_riza`
- **Mektup:** L4
- **Ton seçenekleri:** Merhamet / Kurnazlık / Hikmet / Yiğitlik

---

### 7.5 Kısım 4 — Bağ Bozumu (Akdeniz) · P22–P28

> **Sorusu:** *Konsey nedir? Matteo hain mi?* · **İşlevi:** Düşman yüzünü gösterir (Story Circle 4b) · **Mevsim tadı:** Güz · **Beceri kapısı:** cooking 22 (P26)

**Ne yapar?** Koku, baharat, mağara. **Yörük misafirperverliği** (üç gün soru sorulmaz) hikâyenin *etik çekirdeğini* sahneler: Ali’nin konağında Kara Kış’ın *halk hafızası* dinlenir (“hanlar o kış kimseyi geri çevirmedi; sonra ruhsat geldi”). **P24 (Kızıl Mühür)** kitabın ilk **büyük ifşasıdır** (R4): Konsey’in adı *yüksek sesle* ilk kez burada söylenir (adlandırma kuralı §5.7). **P27**de mentorun *Konsey’in eski Mühürdarı* olduğu öğrenilir (R12): güven ilk büyük çatlağını verir.

**Duygu eğrisi:** koku ve merak → misafirlik sıcaklığı → soğuk korku (sigorta bürosu) → mağara/Şahmaran (kutsal/korkunç) → öfke (Murad’ın sırrı) → bağ bozumu şenliği ve **sahte mektup** (güvensizlik tohumu).

**Yazar notu.**
- **Matteo şüphesi “yarı gerçek”tir:** Matteo gerçekten Murad’ın haritasının kopyasını Rüstem’e *satmıştır* (−12 yıl); mektup bunu *abartır*. Oyuncunun “hain!” demesi ve “dost!” demesi **ikisi de kısmen haklıdır** — D08 (P37) bu yüzden *güven bedeli* kararıdır.
- **D07 Şahmaran Muhafızı (P25):** kılıç / iksir / söz — üçü de yol; üçüncü yol Belkıs’ın **Sır** teması (P53) ile bağlanır.
- **Kanon:** `st_10`→P22, `st_11`→P25. “Sigorta” = **Üç Damga Sigortası**: kefil *havuzdan* çekilir (§13.7).

**Künye (otomatik, veriden):**

| Alan | Değer |
|---|---|
| Kimlik | `sk_4_bag_bozumu` · Perde IIa · Story Circle: 4 Ara (düşman yüzünü gösterir) |
| Yer · mevsim · şenlik | Akdeniz · Güz · Bağ Bozumu |
| Perde aralığı | P22–P28 (7 Perde) |
| Süre | 28.0 sim. saat ≈ 7 gün (günde 1 oturum) · okuma ≈ 40 dk · bütçe ≈ 5800 sözcük |
| Perde arası boşluk (sim. saat) | 4 · 4 · 4 · 3.5 · 4 · 4 · 3.5 |
| Kararlar | D07 (P25) |
| İfşalar | R4 (P24), R12 (P27) |
| Mektup · mit | L5 (P28), F1 (P28) |
| İlk kez sahnelenenler | Baharatçı Selin (P22), Yörük Ali (P22), Belkıs (P23), Rüstem Ağa (P24) |
| Han Köşesi | HK3 (P28) |
| Beceri kapısı | `cooking` 22 (P26) |
| Kanon adım göçü | `st_10_mersin_selin`→P22, `st_11_mersin_ihanet`→P25 |

#### P22 · Mersin Limanı: Kokunun Haritası
- **Yer:** Akdeniz · `node_mersin`
- **Kişiler:** Baharatçı Selin, Yörük Ali
- **Tür / vuruş:** Sahne — Yeni dünya
- **Süre:** önceki Perde’den ≥ 5.0 sim. saat sonra (kümülatif 76.0 sa) · okuma ≈ 5.2 dk

> Selin’in baharat tezgâhı, limanı saran ‘Üç Damga Sigortası’ afişlerinin gölgesindedir. Kırık bakır havanı onarmak için cevher getirirsin; karşılığında Murad’ın kervan işaretlerinin baharat adlarıyla yazıldığını öğrenirsin.

**Sahneler:** (1) Liman: üç hilal damgalı sigorta afişleri, kokuların sokağı · (2) Selin’in tezgâhı: bakır havanın onarımı (4 bakır cevheri) · (3) Baharat işaret dili: ‘kimyon = geçit açık, safran = tehlike’; Yörük Ali ile tanışma

**Oyuncu öğrenir:** Murad’ın işaretleri baharat adlarıyla yazılı; limanda sigorta tekeli var.  
**Kanca:** Selin: ‘Gülek’e Ali götürür; ama önce kapıdaki ilanı oku.’
- **Kapı (mekanik):** item_bakir_cevheri ×4 (tüketilir)
- **İpucu:** `clue_baharat_isaretleri`
- **Tohum:** `fs_baharat_kodu`, `fs_ucdamga_afis`
- **Yan görev bağı:** `q_ustalik_baharat`, `q_kefalet_mersin`
- **Açılır:** düğümler `node_gulek_hani`, `node_silifke`, `node_alanya`, `node_mut`
- **Ödül:** 240 akçe
- **Not:** kanon adım `st_10_mersin_selin`
- **Ton seçenekleri:** Kurnazlık / Hikmet / Merhamet / Yiğitlik

#### P23 · Torosların Misafiri
- **Yer:** Akdeniz · `node_camliyayla`
- **Kişiler:** Yörük Ali, Belkıs
- **Tür / vuruş:** Yolculuk — Eşik / kültürel kural
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 80.0 sa) · okuma ≈ 5.5 dk

> Yörük Ali seni konağına alır: misafire ilk üç gün soru sorulmaz. Kara Kış’ı kendi ağzından dinlersin; hanların o kış kimseyi geri çevirmediğini, sonra ‘ruhsat’ gelince çevirmeye başladıklarını öğrenirsin. Karanlıkta kayalara kazınmış bir Şahmaran izi görürsün.

**Sahneler:** (1) Yörük konağı: üç gün kuralı ve ilk sofra · (2) Ali’nin Kara Kış anlatısı: ‘Hanlar kapı açıktı; sonra kâğıt geldi’ · (3) Gece yürüyüşü: kayada Şahmaran izi, uzaktan bir gözcü silueti

**Oyuncu öğrenir:** Kara Kış 24 yıl önceydi; üç gün kanunu yaşayan bir gelenek.  
**Kanca:** Gülek Hanı’nın kapısında kırmızı mumlu bir tabela: ‘Geçit Sigorta Bürosu’.
- **İpucu:** `clue_kara_kis_ali`
- **Tohum:** `fs_uc_gun`, `fs_sahmaran_izi`, `fs_ali_misafir`
- **Yan görev bağı:** `q_hamsi_gunu`
- **Ödül:** 60 akçe
- **Ton seçenekleri:** Merhamet / Hikmet / Yiğitlik / Kurnazlık

#### P24 · Kızıl Mühür
- **Yer:** Akdeniz · `node_gulek_hani`
- **Kişiler:** Rüstem Ağa, Baharatçı Selin
- **Tür / vuruş:** Kırılma — Düşman yüzünü gösterir
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 84.0 sa) · okuma ≈ 5.9 dk

> Gülek Hanı’nın avlusunda ‘Geçit Sigorta Bürosu’ kurulmuştur. Rüstem Ağa ‘Üç Damga Sigortası’ satar ve Kızıl Mühür Konseyi’nin adını ilk kez yüksek sesle söyler; pusulayı görmek ister. Kapağı gösterir, saklar ya da kandırırsın.

**Sahneler:** (1) Bürodaki kâtipler, kırmızı balmumu ve poliçe çekmeceleri · (2) Rüstem’in sunumu: ‘Güven pahalı bir mal, ben ucuzluyorum’ (Konsey adı) · (3) Pusula kapağı pazarlığı: göster / sakla / sahte bir kapak göster

**Oyuncu öğrenir:** Konsey bir ruhsat-sigorta düzeni; Rüstem pusulanın alarm olduğunu biliyor.  
**Kanca:** Rüstem: ‘Bu hanın altını sana ücretsiz göstereceğim. Yeter ki yarın yine gel.’
- **Bayrak (set):** `flag_konsey_bilinen`
- **Bayrak (okur):** `flag_bekir_defter_yak`, `flag_bekir_defter_sat`, `flag_bekir_defter_ahi`
- **İpucu:** `clue_kizil_mum_konsey`, `clue_ucdamga_sigorta`
- **Tohum:** `fs_rustem_sigorta`, `fs_gulek_mahzen`
- **Meyve:** `fs_ruhsat_mumu`, `fs_ucdamga_afis`
- **Yan görev bağı:** `q_kefalet_mersin`, `q_ustalik_baharat`
- **Ödül:** 40 akçe
- **Ton seçenekleri:** Kurnazlık / Hikmet / Yiğitlik / Merhamet

#### P25 · Şahmaran’ın Gözcüsü
- **Yer:** Akdeniz · `node_gulek_hani`
- **Kişiler:** Belkıs, Baharatçı Selin
- **Tür / vuruş:** Kalıcı karar — Sınav / değer seçimi
- **Süre:** önceki Perde’den ≥ 3.5 sim. saat sonra (kümülatif 87.5 sa) · okuma ≈ 5.9 dk

> Mağaranın gözcüsü Belkıs, kapıdaki Şahmaran Muhafızı’nı yenmeni değil anlamanı ister. Kılıçla geçersin, şifa iksiriyle yatıştırırsın ya da muhafızın bekçilik ettiği sırrı saklayacağına söz verirsin.

**Sahneler:** (1) Mağara girişi: yılan pulundan yapılmış kapı, Belkıs’ın fısıltısı · (2) Muhafız karşılaşması: kılıç / şifa iksiri / sır sözü (Karar D07) · (3) Belkıs: ‘Sır saklamak yalan söylemek değildir; yalan söylemek sır saklamak değildir’

**Oyuncu öğrenir:** Belkıs sır tutar, yalan söylemez; Şahmaran ahdi eski bir söz üzerine kurulu.  
**Kanca:** Belkıs: ‘Sandık benim ninemin. Anahtarı yemekte.’
- **Karar:** `d_sahmaran_muhafizi`
- **Düşman:** `enemy_sahmaran_muhafiz` (barışçıl çözüm var [P])
- **Bayrak (set):** `flag_sahmaran_oldur`, `flag_sahmaran_panzehir`, `flag_sahmaran_soz`
- **Tohum:** `fs_belkis_sir`
- **Meyve:** `fs_sahmaran_izi`
- **Yan görev bağı:** `q_kefalet_mersin`
- **Açılır:** bölge `ege`; düğümler `node_aydin`, `node_kusadasi`, `node_soke_hani`, `node_efes`
- **Ödül:** 360 akçe + `item_pot_panzehir`
- **Not:** kanon adım `st_11_mersin_ihanet`
- **Ton seçenekleri:** Yiğitlik / Merhamet / Hikmet / Kurnazlık

#### P26 · Baharat Şifresi
- **Yer:** Akdeniz · `node_gulek_hani`
- **Kişiler:** Belkıs, Baharatçı Selin
- **Tür / vuruş:** Zanaat sınavı — Yetenek sınavı (Kapı IV)
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 91.5 sa) · okuma ≈ 5.5 dk

> Belkıs’ın ninesinden kalma sandık dört tat ister: tatlı, tuzlu, acı ve senin tadın. Murad’ın hep aynı çorbayı pişirdiğini hatırlarsın. Sandığı açacak yemek, köken geçmişine göre dördüncü tadı ister.

**Sahneler:** (1) Sandık kapağı: dört kabartma — tatlı, tuzlu, acı, ‘kendi tadın’ · (2) Pişirme sınavı: ay şerbeti + börek + kekik, dördüncüsü köken tadı · (3) Sandık açılır: içinde Murad’ın el yazısıyla pişirme notu

**Oyuncu öğrenir:** Murad bu çorbayı sana neden hep pişirirdi: şifre, ihtiyat.  
**Kanca:** Sandığın dibinde bir kâğıt: ‘Hana inecek merdiven sağdaki raf.’
- **Kapı (mekanik):** beceri: cooking ≥ 22; item_ay_serbeti ×1 (tüketilir); item_sivas_boregi ×1 (tüketilir); item_dag_kekigi ×3 (tüketilir)
- **İpucu:** `clue_murad_corba`
- **Tohum:** `fs_murad_corba`
- **Yan görev bağı:** `q_ustalik_baharat`
- **Ödül:** 120 akçe
- **Not:** köken varyantı
- **Ton seçenekleri:** Hikmet / Merhamet / Kurnazlık / Yiğitlik

#### P27 · Gülek Hanı: Sır
- **Yer:** Akdeniz · `node_gulek_hani`
- **Kişiler:** Belkıs, Rüstem Ağa
- **Tür / vuruş:** Yüzleşme — Gerçeğin yarısı
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 95.5 sa) · okuma ≈ 6.2 dk

> Han mahzeninde Konsey’in gerçek kefalet defterleri durur. Belkıs Parça IV’ü (SIR) verir ama bir bedelle: ‘Murad bir zamanlar kırmızı mum yakardı.’ Mentorunun Konsey’in eski Mühürdarı olduğunu öğrenmek güveninin ilk büyük çatlağıdır.

**Sahneler:** (1) Mahzen: Rüstem’in kâtipleri yokken defterlerin kopyası (çal / kopyala / bırak) · (2) Belkıs’ın sorusu: ‘Sır ile yalan arasındaki fark?’ (3 cevap) · (3) Parça IV’ün teslimi; Belkıs’ın kefalet töreni

**Oyuncu öğrenir:** Murad Konsey’in eski Mühürdarı; defterler Gülek’te; Parça IV senin.  
**Kanca:** Belkıs: ‘Güvenini kaybettiysen, gerçeği hâlâ sen seçersin.’
- **Bayrak (set):** `flag_kefalet_mersin`, `flag_defter_kopya`
- **Bayrak (okur):** `flag_sahmaran_oldur`, `flag_sahmaran_panzehir`, `flag_sahmaran_soz`
- **İpucu:** `clue_murad_muhurdar`, `clue_gulek_defterleri`
- **Tohum:** `fs_defter_kopya`
- **Meyve:** `fs_defter_sandiklari`, `fs_gulek_mahzen`
- **Yan görev bağı:** `q_kefalet_mersin`
- **Ödül:** 130 akçe
- **Verilen eşya:** `item_parca_sir`
- **Ton seçenekleri:** Hikmet / Merhamet / Kurnazlık / Yiğitlik

#### P28 · Bağ Bozumu ve Sahte Mektup
- **Yer:** Akdeniz · `node_tarsus`
- **Kişiler:** Baharatçı Selin, Rüstem Ağa, Yörük Ali, Yaylalı Zeynep
- **Tür / vuruş:** Şenlik/Festival — Nefes alma / kasıtlı yanlış iz
- **Süre:** önceki Perde’den ≥ 3.5 sim. saat sonra (kümülatif 99.0 sa) · okuma ≈ 5.9 dk

> Bağ Bozumu’nda üzüm ezilir, pekmez kaynar, sofralar kurulur. Rüstem ‘yanlışlıkla’ bir mektubu düşürür: Matteo’nun el yazısıyla Konsey’e rapor veriyor gibidir. Murad’ın mektubu aynı gece Zeynep’in kemençesinden gelir ve sana Ege’yi gösterir.

**Sahneler:** (1) Bağ Bozumu: pekmez kazanı, halay ve sofra; Hızır izi yok (kasıtlı boşluk) · (2) Düşen mektup: Matteo imzalı rapor (F1) — yarı gerçek, yarı sahte · (3) Zeynep’in kemençesiyle gelen Murad mektubu #5: ‘Ege’de Eleni’ye git’

**Oyuncu öğrenir:** Matteo suçlanıyor; mektup tam doğru değil; Murad Ege’yi gösteriyor.  
**Kanca:** Mektubun kâğıdında üç hilal filigranı var; ama sen mumun ışığında bunu görmeyebilirsin.
- **Bayrak (set):** `flag_f1_okundu`
- **İpucu:** `clue_f1_mektup`
- **Tohum:** `fs_f1_kagit`
- **Meyve:** `fs_kerem_kagit`
- **Yan görev bağı:** `q_incir_yarisi`, `q_gonul_matteo`
- **Ödül:** 70 akçe
- **Mektup:** L5
- **Ton seçenekleri:** Kurnazlık / Hikmet / Merhamet / Yiğitlik

---

### 7.6 Kısım 5 — Ocak Geceleri (Ege) · P29–P35

> **Sorusu:** *Uyku hastalığı nedir?* · **İşlevi:** **Orta nokta** (Story Circle 5) · **Mevsim tadı:** Kış · **Beceri kapısı:** alchemy 28 (P33)

**Ne yapar?** Kitabın **orta noktası P32**’dir ve hikâyenin *her şeyi yeniden yorumlatan* sahnesidir: Efes Büyük Koğuşu — yüzlerce uyuyan, hepsinin avucunda ak damga; Murad’ın kekik mührü uyuyanları *sessizce beslemektedir*. Yani **iyilik, Konsey makinesine yağ olmuştur**. Oyuncunun *Yalan*ı (“kimseye güvenmeyen zarar görmez”) ilk kez sarsılır: Murad kimseye güvenmeden de *zarar* vermiştir.

**Duygu eğrisi:** güven sınavı (Matteo yüzleşmesi) → dostluk/tersane (Eleni) → yarım itiraf (Ayşe/Defne) → **şok (P32)** → ustalık (lens) → anma (Yedi Uyurlar; kültürel yalan) → seçim (Galata Loncası).

**Yazar notu.**
- **P32 örnek metni §16.2’dedir.** Burada yalnız *üç şeyi* garanti et: (1) oyuncu *sayıyı* görür (yüzlerce yatak), (2) sayıdan *isme* inilir (Hasan, Kostas) — yatak numaraları ve makbuzlar P41’de ipucu olarak geri döner, (3) Nusret’in “huzur bir hizmettir” savunması *tam saçma değildir* (steelman §5.8).
- **E-01 yaması P30’da:** `st_13_ege_liman` üç `item_tunc_kulce` ister, ama kodda bu eşya ve tarifi **yoktur** (soft-lock). Kitap `item_tunc_kulce` + `rec_tunc_kulce` (smithing 10) ekler (§14.3, Araştırma Raporu §7.1).
- **D09 Galata Loncası (P35)** kanon kararıdır (`act2_galata_loncasi`): Ahi–denizci / Venedik / barış; bonuslar aynen korunur (+%12 zanaat / +%12 pazar / %6+%6).
- **Kanon:** `st_12`→P29, `st_13`→P30, `st_14`→P35.

**Künye (otomatik, veriden):**

| Alan | Değer |
|---|---|
| Kimlik | `sk_5_ocak_geceleri` · Perde IIa · Story Circle: 5 Bul (orta nokta) |
| Yer · mevsim · şenlik | Ege · Kış · Ocak Geceleri |
| Perde aralığı | P29–P35 (7 Perde) |
| Süre | 27.5 sim. saat ≈ 7 gün (günde 1 oturum) · okuma ≈ 43 dk · bütçe ≈ 6250 sözcük |
| Perde arası boşluk (sim. saat) | 4 · 4 · 4 · 3.5 · 4 · 4 · 3.5 |
| Kararlar | D09 (P35) |
| İfşalar | R5 (P29), R6 (P32) |
| Mektup · mit | L6 (P35), M2 (P34) |
| İlk kez sahnelenenler | Kaptan Eleni (P29), Matteo Conti (P29), Zeytinci Ayşe (P29), Yorgo (P30), Nusret Efendi (P32) |
| Han Köşesi | HK4 (P35) |
| Beceri kapısı | `alchemy` 28 (P33) |
| Kanon adım göçü | `st_12_ege_eleni`→P29, `st_13_ege_liman`→P30, `st_14_ege_ittifak`→P35 |

#### P29 · Aydın Rıhtımı: Kıyı Fenerinin Sırrı
- **Yer:** Ege · `node_aydin`
- **Kişiler:** Kaptan Eleni, Matteo Conti, Zeytinci Ayşe, Kerem
- **Tür / vuruş:** Yüzleşme — Güven sınavı
- **Süre:** önceki Perde’den ≥ 4.5 sim. saat sonra (kümülatif 103.5 sa) · okuma ≈ 6.2 dk

> Eleni’nin feneri sönüktür; Konsey ‘fener vergisi’ ister. Matteo gemiyle gelir ve sahte mektupla yüzleşir. Eski mektubu karşılaştırırsan filigran aynıdır: Kerem’in defterindeki kâğıt. Yumuşak yaklaşırsan Matteo gerçek günahını itiraf eder; sert yaklaşırsan susar.

**Sahneler:** (1) İskele: Eleni’nin söndürülmüş feneri ve fener vergisi · (2) Matteo’nun gelişi; mektup yüzleşmesi (yumuşak / sert / sessiz) · (3) Kâğıt karşılaştırması: üç hilal filigranı — Kerem’in defteriyle aynı kâğıt

**Oyuncu öğrenir:** Mektup sahte; Matteo’nun gerçek günahı rota haritası satmak.  
**Kanca:** Eleni: ‘Fenerin lensini sana vereceğim. Önce Efes’e uğra; sonra konuşuruz.’
- **Bayrak (set):** `flag_matteo_itiraf`
- **İpucu:** `clue_f1_filigran`, `clue_kerem_kagit_b`
- **Tohum:** `fs_matteo_itiraf`
- **Meyve:** `fs_f1_kagit`, `fs_kerem_kagit`
- **Yan görev bağı:** `q_gonul_matteo`, `q_gonul_eleni`
- **Açılır:** düğümler `node_izmir`, `node_tire_hani`, `node_odemis`, `node_nazilli`
- **Ödül:** 240 akçe
- **Not:** kanon adım `st_12_ege_eleni`
- **Ton seçenekleri:** Merhamet / Hikmet / Yiğitlik / Kurnazlık

#### P30 · Donanma Tedariki
- **Yer:** Ege · `node_kusadasi`
- **Kişiler:** Kaptan Eleni, Yorgo
- **Tür / vuruş:** Sahne — İlişki / aksiyon hazırlığı
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 107.5 sa) · okuma ≈ 5.5 dk

> Eleni sigortasız bir filo kurmak ister; Konsey sigortası olmayan gemiyi limana sokmuyor. Perçinler için tunç külçe gerekir. Tersanede ilk kez Eleni’nin tayfası Kostas’ın ‘uyku hastalığı’ndan söz edildiğini duyarsın.

**Sahneler:** (1) Tersane: sigortasız filo planı; Yorgo’nun dumanlı hikâyeleri · (2) Tunç külçe teslimi (3 külçe; E-01 düzeltmesi: artık üretilebilir) · (3) Eleni’nin itirafı: Kostas Efes’te uyuyor; yatak bedelini o ödüyor

**Oyuncu öğrenir:** Sigortasız filo mümkün; Kostas bir kefil mi?  
**Kanca:** Eleni: ‘Yarın Efes’e gidiyoruz; Kostas’ı görmeni istiyorum.’
- **Kapı (mekanik):** item_tunc_kulce ×3 (tüketilir)
- **İpucu:** `clue_kostas_uyku`
- **Tohum:** `fs_kostas`, `fs_yorgo_golge_liman`
- **Yan görev bağı:** `q_gonul_eleni`, `q_ustalik_demir`
- **Açılır:** düğümler `node_didim`, `node_sultanhisar`, `node_bozdogan`, `node_mugla_hani`
- **Ödül:** 290 akçe
- **Not:** kanon adım `st_13_ege_liman`
- **Ton seçenekleri:** Yiğitlik / Kurnazlık / Merhamet

#### P31 · Zeytin Sofrası ve Yarım Sır
- **Yer:** Ege · `node_aydin`
- **Kişiler:** Zeytinci Ayşe, Şifacı Defne, Kaptan Eleni
- **Tür / vuruş:** İlişki — Güven / yarım itiraf
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 111.5 sa) · okuma ≈ 5.9 dk

> Ayşe sofraya incir reçeli ve sessiz öfke koyar: kocası Hasan üç yıldır ‘hasta’. Defne tonik sandıklarıyla Aydın’a gelir; sorularına yarım yanıt verir. Sandığın nereye gittiğini izlersen güveni kırarsın; izlemezsen gerçeği geciktirirsin.

**Sahneler:** (1) Ayşe’nin sofrası: incir, öfke, ‘hasta’ kocası Hasan · (2) Defne’nin tonik sandıkları: ‘ilaç’ ama kimin için, söylemez · (3) Seçim: sandığı izle (kefil olmadan) / güven (bekle) — hikâyeyi etkiler

**Oyuncu öğrenir:** Defne bir şey saklıyor; tonik sandıkları Efes’e gidiyor.  
**Kanca:** Sandıklardan birinde Murad’ın kekik mührü var.
- **Bayrak (set):** `flag_defne_takip`, `flag_defne_guven`
- **İpucu:** `clue_tonik_kekik_muhur`, `clue_hasan_uyku`
- **Tohum:** `fs_hasan_uyku`
- **Meyve:** `fs_defne_tonik`, `fs_defne_sir`
- **Yan görev bağı:** `q_uyku_aydin`, `q_gonul_defne`, `q_incir_yarisi`
- **Ödül:** 50 akçe
- **Ton seçenekleri:** Merhamet / Hikmet / Kurnazlık / Yiğitlik

#### P32 · Büyük Koğuş
- **Yer:** Ege · `node_efes`
- **Kişiler:** Nusret Efendi, Kaptan Eleni, Şifacı Defne, Zeytinci Ayşe
- **Tür / vuruş:** Kırılma — ORTA NOKTA: hakikat
- **Süre:** önceki Perde’den ≥ 3.5 sim. saat sonra (kümülatif 115.0 sa) · okuma ≈ 6.9 dk

> Efes Şifaiyesi’nin Büyük Koğuşu yüzlerce uyuyanla doludur; hepsinin avucunda soluk bir ak damga. Kadı Nusret ‘huzur bir hizmettir’ der. Sandıklardaki kekik mührü Murad’ın uyuyanları sessizce beslediğini gösterir: iyilik, Konsey’in makinesine yağ olmuştur.

**Sahneler:** (1) Koğuş turu: sıralar, ak damgalar, Kostas ve Hasan · (2) Nusret’in savunması: ‘uyku hastalığı’ ve yatak bedeli hesabı · (3) Tonik sandıkları: Murad’ın ağı uyuyanları yaşatıyor — ama Konsey de bundan kazanıyor

**Oyuncu öğrenir:** Uyku hastalığı yok; kefiller uyuyor; Konsey’in düzeni uyuyanların bedeline dayalı.  
**Kanca:** Eleni: ‘Bir kefili uyandırırsak kimin ahdi yanar?’
- **Bayrak (set):** `flag_kogus_goruldu`
- **Bayrak (okur):** `flag_defne_takip`, `flag_defne_guven`
- **İpucu:** `clue_buyuk_kogus`, `clue_ak_damga_hepsi`, `clue_nusret_ziyaret`
- **Tohum:** `fs_nusret_vicdan`, `fs_uyanis_riski`
- **Meyve:** `fs_ak_damga`, `fs_selma_baba`, `fs_hasan_uyku`, `fs_kostas`, `fs_yatak_bedeli`, `fs_defne_tonik`
- **Yan görev bağı:** `q_uyku_aydin`, `q_uyku_samsun`, `q_uyku_sivas`
- **Ödül:** 60 akçe
- **Ton seçenekleri:** Merhamet / Hikmet / Yiğitlik / Kurnazlık

#### P33 · Kıyı Feneri Lensi
- **Yer:** Ege · `node_soke_hani`
- **Kişiler:** Kaptan Eleni, Nusret Efendi
- **Tür / vuruş:** Zanaat sınavı — Yetenek sınavı (Kapı V)
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 119.0 sa) · okuma ≈ 5.9 dk

> Feneri yeniden yakmanın yolu lensi onarmaktır; Parça V (VAKİT) lensin kenet halkasına gömülüdür. Hızlı ve şifa iksirleriyle lensi ısıtıp soğutursun. Eleni vaktini verir: bir kefilin bedeli zamandır.

**Sahneler:** (1) Kıyı Feneri: çatlak lens, deniz sisi · (2) Lens onarımı: iksirlerle ısıt-soğut (alchemy sınavı) · (3) Parça V çıkar; Eleni’nin kefalet töreni: ‘Vakit, verilen sözün para birimi’

**Oyuncu öğrenir:** Vakit parçası: süre belli olmayan ahit yoktur. Fener yandı.  
**Kanca:** Eleni: ‘Uyuyanları uyandırmak için Bedesten’e gitmeliyiz.’
- **Kapı (mekanik):** beceri: alchemy ≥ 28; item_pot_hiz ×1 (tüketilir); item_pot_sifa ×2 (tüketilir)
- **Bayrak (set):** `flag_kefalet_aydin`
- **İpucu:** `clue_vakit_halka`
- **Tohum:** `fs_vakit`
- **Yan görev bağı:** `q_kefalet_aydin`, `q_ustalik_cam`
- **Ödül:** 140 akçe
- **Verilen eşya:** `item_parca_vakit`
- **Ton seçenekleri:** Hikmet / Merhamet / Yiğitlik / Kurnazlık

#### P34 · Ocak Geceleri: Yedi Uyurlar
- **Yer:** Ege · `node_efes`
- **Kişiler:** Nusret Efendi, Kaptan Eleni, Kerem, Yeşil Hırkalı Yolcu
- **Tür / vuruş:** Şenlik/Festival — Nefes alma / kültürel yalan
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 123.0 sa) · okuma ≈ 6.2 dk

> Ocak Geceleri’nde Efes’te Yedi Uyurlar anılır; Konsey kâtipleri uykuyu ‘lütuf’ diye anlatır. Hikâyedeki yalanı tanırsın ve herkesin önünde karşı çıkabilir, usulca çürütebilir ya da ailelere destek olabilirsin. Gece ateşinde yeşil hırkalı yolcu yine oradadır.

**Sahneler:** (1) Anma gecesi: Konsey vaizi ‘Uyuyan Kefiller’ hikâyesini anlatır (M2) · (2) Seçim: açık çürütme / kanıtla çürütme / ailelere destek / yalandan faydalan · (3) Ateş başında yeşil hırkalı yolcu (Hızır izi 3)

**Oyuncu öğrenir:** ‘Uyuyan Kefiller’ Konsey’in örtü hikâyesi; Hızır üçüncü kez görüldü.  
**Kanca:** Kerem: ‘Yarın İstanbul’a gideceğimi söylemeliyim; yalnız gitmen iyi olmaz.’
- **Bayrak (set):** `flag_hizir_3`, `flag_m2_dinledi`, `flag_yedi_uyur_cevap`
- **İpucu:** `clue_m2_orte`
- **Tohum:** `fs_hizir_efes`, `fs_m2_orte`
- **Yan görev bağı:** `q_uyku_aydin`, `q_gonul_kerem`
- **Ödül:** 80 akçe
- **Not:** Hızır izi
- **Ton seçenekleri:** Yiğitlik / Hikmet / Merhamet / Kurnazlık

#### P35 · Deniz İttifakı: Galata Loncası
- **Yer:** Ege · `node_kusadasi`
- **Kişiler:** Kaptan Eleni, Yorgo, Matteo Conti
- **Tür / vuruş:** Kalıcı karar — Kalıcı karar (1/3 kanon)
- **Süre:** önceki Perde’den ≥ 3.5 sim. saat sonra (kümülatif 126.5 sa) · okuma ≈ 6.6 dk

> İstanbul’a giden yol üç ittifaktan geçer: Ahi–denizci birliği, Yorgo’nun gölge limanlarıyla Venedik kapısı ya da Matteo’nun haritasıyla tarafsız barış rotası. Seçim hem pazar hem zanaat bonusunu kalıcı değiştirir; Marmara kapısı açılır.

**Sahneler:** (1) Eleni’nin teklifi: Ahi–denizci birliği (Merhamet) · (2) Yorgo’nun teklifi: Venedik gölge limanı (Kurnazlık) · (3) Matteo’nun teklifi: barış haritası (Hikmet) — Karar D09

**Oyuncu öğrenir:** Marmara kapısı açık; D09 kalıcı bonus; Murad mektup #6.  
**Kanca:** Mektup #6: ‘Bedesten’de Emine var. Kimseye güvenme; ama Emine’nin tezgâhında bekle.’
- **Karar:** `act2_galata_loncasi`
- **Bayrak (set):** `flag_galata_ahi_denizci`, `flag_galata_venedik`, `flag_galata_baris`
- **Tohum:** `fs_galata_karar`
- **Meyve:** `fs_yorgo_golge_liman`
- **Yan görev bağı:** `q_yanki_galata_ahi`, `q_yanki_galata_venedik`, `q_yanki_galata_baris`
- **Açılır:** bölge `marmara`; düğümler `node_istanbul`, `node_iznik`, `node_gebze_hani`, `node_bursa`
- **Ödül:** 300 akçe
- **Mektup:** L6
- **Not:** kanon adım `st_14_ege_ittifak`
- **Ton seçenekleri:** Merhamet / Kurnazlık / Hikmet / Yiğitlik

---

### 7.7 Kısım 6 — Kapalıçarşı (Marmara) · P36–P42

> **Sorusu:** *Zümrüt ne istiyor? “Gölge” kim?* · **İşlevi:** Bedel — **her şey kaybedilir** (Story Circle 6) · **Mevsim tadı:** Bahar · **Beceri kapısı:** ahilik 25 (P38)

**Ne yapar?** İstanbul **kalabalık, kokulu ve tehlikelidir**. Galata’nın söylenti çarşısı, Bedesten’in kızıl sancağı, Kapalıçarşı Mezadı. **D08 (Matteo’ya kefil ol)** oyuncunun avucuna *ilk kez kendi* ak damgasını basar — yani oyuncu bir kez *bedel öder*. **P39 (Zümrüt’ün çayı)** düşmanla masaya oturma sahnesidir: Zümrüt *kötü* değil, **hatalı ve mahkûm**dur (§5.8); teklifi *gerçektir*. **P41 (Gölge’nin yüzü)** hükmü *kanıtlarla* verdirir; **P42 (Rehine)** her şeyi alır.

**Duygu eğrisi:** kalabalık/ürkeklik → gerilim (kefil bedeli) → mahzen ürpertisi (Alkarısı) → *soğuk sıcaklık* (çay) → mezat gerilimi → **ihanet ve ahlâki hüküm** → kayıp.

**Yazar notu.**
- **Kerem’in yüzleşmesi (P41) örnek metni §16.3’tedir.** D15 (affet / cezalandır / çift ajan) **hükümdür**, ceza değil: Hümeyra’nın yatak bedeli Kerem’in raporlarına bağlıdır (sonuç §10).
- **D11 Rehine takası (P42)** üç yol: tam teslim / Dursun’un sahte parçası / Matteo’nun kefaleti. Hangisi seçilirse **P48**’de Konsey’in Göreme yanıtı farklıdır.
- **“Rehine”** = en yüksek ilişkili {Defne, Matteo, Eleni, Zeynep} (varsayılan Hagop) — oyuncunun *ilişki emeği* burada *bedel* olarak geri döner.
- **Kanon:** `st_15`→P38.

**Künye (otomatik, veriden):**

| Alan | Değer |
|---|---|
| Kimlik | `sk_6_kapalicarsi` · Perde IIb · Story Circle: 6 Al (bedel) |
| Yer · mevsim · şenlik | Marmara · Bahar · Kapalıçarşı Mezadı |
| Perde aralığı | P36–P42 (7 Perde) |
| Süre | 27.0 sim. saat ≈ 7 gün (günde 1 oturum) · okuma ≈ 45 dk · bütçe ≈ 6500 sözcük |
| Perde arası boşluk (sim. saat) | 4 · 4 · 4 · 3.5 · 4 · 4 · 3.5 |
| Kararlar | D08 (P37), D10 (P39), D11 (P42), D15 (P41) |
| İfşalar | R9 (P41) |
| Mektup · mit | L7 (P42), F2 (P36) |
| İlk kez sahnelenenler | Hancı Kirkor (P36), Galatalı Nuri (P36), İpekçi Emine (P37), Zümrüt Hatun (P39), Karakaş Doğan (P39) |
| Han Köşesi | HK5 (P42) |
| Beceri kapısı | `ahilik` 25 (P38) |
| Kanon adım göçü | `st_15_istanbul_galata`→P38 |

#### P36 · Galata’ya İniş
- **Yer:** Marmara · `node_istanbul`
- **Kişiler:** Hancı Kirkor, Galatalı Nuri, Matteo Conti, Kerem
- **Tür / vuruş:** Sahne — Yeni dünya
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 130.5 sa) · okuma ≈ 5.9 dk

> Galata rıhtımında Kirkor’un hanı ve Nuri’nin fısıltılar çarşısı. Bedesten’in üstünde kırmızı sancak var. Hagop’un el yazısıyla Zümrüt’e yazılmış bir mektup (F2) ortaya çıkar; Kirkor ‘Hagop ğ’yi hep kuyruksuz yazar’ diyerek ince bir ayrıntıyla sahteliği gösterir.

**Sahneler:** (1) Galata iskelesi, Kirkor’un hanı, Nuri’nin ilk dedikodusu · (2) F2: ‘Hagop’un’ mektubu — güveni bölmek için · (3) Kirkor’un uyarısı: kuyruksuz ğ; Kerem’in odasında yatak makbuzu (Hümeyra, Efes)

**Oyuncu öğrenir:** Konsey güveni bölmeye çalışıyor; Kerem’in kız kardeşi yatakta.  
**Kanca:** Kerem: ‘Makbuzu görmedin, değil mi?’ — ve gülümser.
- **Bayrak (set):** `flag_f2_sahte_anladi`
- **Bayrak (okur):** `flag_galata_ahi_denizci`, `flag_galata_venedik`, `flag_galata_baris`
- **İpucu:** `clue_f2_kuyruksuz_g`, `clue_yatak_makbuzu`, `clue_zumrut_alt_kat`
- **Tohum:** `fs_nuri_iki_yuz`, `fs_makbuz`
- **Meyve:** `fs_hagop_ak_damga`, `fs_hagop_el`
- **Yan görev bağı:** `q_gonul_matteo`, `q_uyku_istanbul`
- **Ödül:** 60 akçe
- **Ton seçenekleri:** Hikmet / Kurnazlık / Merhamet / Yiğitlik

#### P37 · Matteo’nun Kefili
- **Yer:** Marmara · `node_istanbul`
- **Kişiler:** Matteo Conti, İpekçi Emine, Galatalı Nuri
- **Tür / vuruş:** Kalıcı karar — Güven bedeli
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 134.5 sa) · okuma ≈ 5.9 dk

> Bedesten’e girmek için yabancı tüccara yerel kefil gerekir. Matteo senden kefil olmanı ister; bedel yaklaşık iki yüz altındır ve avucuna bir ak damga basılır. Reddedersen Emine kefil olabilir ama bedelini sen taşırsın.

**Sahneler:** (1) Esnaf kapısı: yabancı tüccar için kefil şartı · (2) Matteo’nun itirafı ve isteği (itiraf bayrağına göre değişir) · (3) Karar D08: kefil ol / Emine’ye yönlendir / reddet

**Oyuncu öğrenir:** Kefil olmak görünür bir bedel taşır; Matteo bunu bilerek ister.  
**Kanca:** Bedesten kapısındaki bekçi avucundaki izi görüp başını eğer.
- **Karar:** `d_matteo_kefil`
- **Bayrak (set):** `flag_matteo_kefil_evet`, `flag_matteo_kefil_emine`, `flag_matteo_kefil_hayir`
- **Bayrak (okur):** `flag_matteo_itiraf`
- **Tohum:** `fs_matteo_kefil_ak_damga`
- **Meyve:** `fs_matteo_itiraf`
- **Yan görev bağı:** `q_gonul_matteo`, `q_kefalet_istanbul`
- **Ton seçenekleri:** Merhamet / Hikmet / Kurnazlık / Yiğitlik

#### P38 · Bedesten Mahzeninin Gölgesi
- **Yer:** Marmara · `node_istanbul`
- **Kişiler:** İpekçi Emine, Matteo Conti
- **Tür / vuruş:** Zanaat sınavı — Yetenek sınavı (Kapı VI)
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 138.5 sa) · okuma ≈ 6.6 dk

> Mühürhane’nin kapısında altı kefalet damgası aranır: beşini önceki kapılardan taşırsın, altıncısı Emine’nin. Mahzende ‘zorlu rızanın’ ruhu Alkarısı bekler; onu Oltu taşıyla mühürlersin ya da kılıçla bastırırsın. Parça VI (KEFALET) senin.

**Sahneler:** (1) Mühürhane kapısı: altı avuç yuvası · (2) Mahzen bekçisi Alkarısı: zorlu rızanın hatırası (Oltu taşıyla mühürle / dövüş) · (3) Emine’nin kefalet töreni: ‘Kefalet, ödünç alınan ağırlık’; Parça VI

**Oyuncu öğrenir:** Altı parça tamam; zorla alınan rıza geride bir ruh bırakır.  
**Kanca:** Emine: ‘Parçaları bir arada tutma. Birlikte olmaları bile bir ahittir.’
- **Kapı (mekanik):** beceri: ahilik ≥ 25; bayrak: flag_kefalet_sivas; bayrak: flag_kefalet_ankara; bayrak: flag_kefalet_samsun; bayrak: flag_kefalet_mersin; bayrak: flag_kefalet_aydin
- **Düşman:** `enemy_gece_alkarisi` (barışçıl çözüm var [P])
- **Bayrak (set):** `flag_kefalet_istanbul`, `flag_alkarisi_muhurlendi`, `flag_alkarisi_dovus`
- **Bayrak (okur):** `flag_matteo_kefil_evet`, `flag_matteo_kefil_emine`, `flag_kefalet_sivas`, `flag_kefalet_ankara`, `flag_kefalet_samsun`, `flag_kefalet_mersin`, `flag_kefalet_aydin`
- **İpucu:** `clue_zorlu_riza_ruhu`, `clue_taze_murekkep`
- **Tohum:** `fs_alkarisi_isim`, `fs_taze_murekkep`
- **Yan görev bağı:** `q_kefalet_istanbul`, `q_ustalik_motif`
- **Açılır:** düğümler `node_izmit_hani`, `node_bilecik_hani`, `node_yalova`, `node_mudanya`, `node_sapanca`
- **Ödül:** 420 akçe
- **Verilen eşya:** `item_parca_kefalet`, `item_bedesten_anahtari`
- **Not:** kanon adım `st_15_istanbul_galata`
- **Ton seçenekleri:** Merhamet / Hikmet / Yiğitlik

#### P39 · Zümrüt Hatun’un Çayı
- **Yer:** Marmara · `node_istanbul`
- **Kişiler:** Zümrüt Hatun, Karakaş Doğan
- **Tür / vuruş:** Kalıcı karar — Düşmanla masa
- **Süre:** önceki Perde’den ≥ 3.5 sim. saat sonra (kümülatif 142.0 sa) · okuma ≈ 6.6 dk

> Başkâtip Zümrüt seni çaya çağırır. Ona göre Mühür tamamlanırsa uyuyanların hepsi uyanır ve ‘süresiz’ ahit biter; ortak olmanı ister. Sesini yükseltmez; kızı Nare’den ve Kara Kış’tan söz eder. Kabul, ret ya da oyalama.

**Sahneler:** (1) Köşkün kapısı: Karakaş’ın sessiz nöbeti · (2) Zümrüt’ün teklifi: ‘Ortak ol; kızım uyanır, düzen kalır’ · (3) Karar D10: reddet / oyala / ortak ol (kıyas: ‘Ahit Metni’ henüz bilinmiyor)

**Oyuncu öğrenir:** Zümrüt kızı Nare için mühürü istiyor; Konsey’in başı bir anne.  
**Kanca:** Zümrüt: ‘Kızımın adı Nare. Kimse bir kez bile sormadı.’
- **Karar:** `d_zumrut_teklifi`
- **Bayrak (set):** `flag_zumrut_red`, `flag_zumrut_oyala`, `flag_zumrut_ortak`
- **Bayrak (okur):** `flag_matteo_kefil_evet`
- **İpucu:** `clue_nare_adi`
- **Tohum:** `fs_nare`, `fs_zumrut_cay`
- **Yan görev bağı:** `q_gonul_matteo`
- **Ton seçenekleri:** Hikmet / Kurnazlık / Merhamet / Yiğitlik

#### P40 · Kapalıçarşı Mezadı
- **Yer:** Marmara · `node_istanbul`
- **Kişiler:** Galatalı Nuri, Matteo Conti, Rüstem Ağa, İpekçi Emine
- **Tür / vuruş:** Macera — Kapılar birleşir
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 146.0 sa) · okuma ≈ 6.2 dk

> Pusulanın gövdesi Kapalıçarşı’da mezata çıkarılır; Konsey kimin teklif vereceğini görmek ister. Altın verirsin, haritayla takas edersin ya da Nuri’nin ağına girersin. Gövde kapağa oturunca pusula çalışır ve Kapı Yolu açılır; Konsey alarmı duyar.

**Sahneler:** (1) Mezat salonu: Rüstem, Nusret’in vekili ve Nuri · (2) Teklif: altın / harita takası / Nuri’nin ağı (kurnazlık) · (3) Gövde kapağa oturur: Kapı Yolu açılır, Bedesten’de alarm çalar

**Oyuncu öğrenir:** Pusula çalışıyor; Konsey kapağın Ahit Metni olduğunu fark etmeye başlıyor.  
**Kanca:** Alarm: kırmızı sancaklar Bedesten’in üstüne çekilir.
- **Bayrak (set):** `flag_kapi_yolu`, `flag_mezat_altin`, `flag_mezat_harita`, `flag_mezat_nuri`
- **Bayrak (okur):** `flag_zumrut_ortak`, `flag_zumrut_red`, `flag_zumrut_oyala`
- **Tohum:** `fs_kapi_yolu`, `fs_mezat_alarm`
- **Meyve:** `fs_pusula_doner`, `fs_kapak_cizik`
- **Verilen eşya:** `item_pusula_govdesi`
- **Ton seçenekleri:** Kurnazlık / Yiğitlik / Hikmet / Merhamet

#### P41 · Gölge’nin Yüzü
- **Yer:** Marmara · `node_istanbul`
- **Kişiler:** Kerem, Galatalı Nuri, Hancı Kirkor
- **Tür / vuruş:** Yüzleşme — Gölge ortaya çıkar
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 150.0 sa) · okuma ≈ 6.9 dk

> Dört iz birleşir: filigranlı kâğıt, hep önce varan adım, yatak makbuzu ve taze mürekkep. Kerem’in ‘Gölge’ olduğunu kanıtlayarak yüzleşirsin. Kız kardeşi Hümeyra’nın yatak bedeli için Konsey’e rapor vermiştir; parçaların yerini hiç söylememiştir. Affet, cezalandır ya da çift ajan yap.

**Sahneler:** (1) Kanıt masası: dört ipucunu eşleştirme (Soruşturma) · (2) Kerem’in itirafı: Hümeyra, Konsey’in ‘yatak bedeli’ pazarlığı · (3) Karar D15: af / ceza / çift ajan

**Oyuncu öğrenir:** Gölge Kerem; sebep sevgi; Konsey kefili rehin olarak kullanıyor.  
**Kanca:** Kerem: ‘Bana son bir görev ver; ya da hiç verme.’
- **Karar:** `d_kerem_hukmu`
- **Bayrak (set):** `flag_kerem_af`, `flag_kerem_ceza`, `flag_kerem_cift_ajan`
- **Bayrak (okur):** `flag_kerem_yoldas`, `flag_kerem_reddedildi`
- **İpucu:** `clue_golge_birlesik`
- **Meyve:** `fs_kerem_not`, `fs_kerem_kagit`, `fs_kerem_hep_once`, `fs_makbuz`, `fs_taze_murekkep`
- **Yan görev bağı:** `q_gonul_kerem`
- **Ton seçenekleri:** Merhamet / Hikmet / Yiğitlik

#### P42 · Rehine
- **Yer:** Marmara · `node_istanbul`
- **Kişiler:** Zümrüt Hatun, Karakaş Doğan, Galatalı Nuri, Dursun Usta, Matteo Conti
- **Tür / vuruş:** Kırılma — HER ŞEY KAYBEDİLDİ
- **Süre:** önceki Perde’den ≥ 3.5 sim. saat sonra (kümülatif 153.5 sa) · okuma ≈ 6.9 dk

> Karakaş’ın adamları dostlarından birini rehin alır. Zümrüt altı parçayı ister. Tam teslim, Dursun’un sahte parçası ya da Matteo’nun kefaletiyle bağlayıcı bir ateşkes seçenekleri vardır. Murad’ın mektubu #7 felaketin içinden bir kapı gösterir: Göreme.

**Sahneler:** (1) Bedesten’de tuzak: rehinenin yüzü (en yakın dost) · (2) Zümrüt’ün şartı ve Karakaş’ın sessizliği · (3) Karar D11: tam teslim / sahte parça / Matteo’nun kefaletiyle ateşkes

**Oyuncu öğrenir:** Rehin bir dost; Zümrüt rızayı zorlayarak da geçerli sayıyor.  
**Kanca:** Mektup #7: ‘Eğer bunu okuyorsan sonuna geldin. Göreme.’
- **Karar:** `d_rehine_takasi`
- **Bayrak (set):** `flag_rehine_tam`, `flag_rehine_sahte`, `flag_rehine_ateskes`, `flag_rehine_kisi_defne`, `flag_rehine_kisi_hagop`, `flag_rehine_kisi_eleni`, `flag_rehine_kisi_zeynep`, `flag_rehine_kisi_matteo`
- **Bayrak (okur):** `flag_matteo_kefil_evet`, `flag_matteo_kefil_hayir`, `flag_zumrut_ortak`, `flag_zumrut_red`, `flag_zumrut_oyala`, `flag_sahte_parca_hazir`
- **Tohum:** `fs_ateskes_kefil`
- **Meyve:** `fs_dursun_taklit`, `fs_mezat_alarm`
- **Yan görev bağı:** `q_side_sahte_parca`
- **Mektup:** L7
- **Not:** rehine
- **Ton seçenekleri:** Hikmet / Kurnazlık / Merhamet / Yiğitlik

---

### 7.8 Kısım 7 — Dönüş (İç Anadolu / Göreme) · P43–P49

> **Sorusu:** *Murad nerede, neden yalan söyledi?* · **İşlevi:** Dönüş + yüzleşme (Story Circle 7a) · **Mevsim tadı:** Yaz · **Beceri kapısı:** —

**Ne yapar?** Kitabın **duygusal doruğu**: *ölü* mentorla yüz yüze. Murad “güven”i mektuplarda cömertçe anlatan ama yüz yüze **sözcük bulamayan** adamdır; yüzleşme *kavga* değil, **utanç**tır. **P45 (Defne’nin sırrı)** ilişki yayının ana noktasıdır; **P46 (Ahit Metni)** *tüm mantığı açıklar*: pusula kapağı bir alarm *ve* bir **ahit metni**dir, beşinci satır (“ucu açık kalmasın”) Kara Kış ahdinin **süresiz** yazıldığını ve Nare’nin de uyuyanlar arasında olduğunu gösterir. **P47** planı kurar: “bütün aç doyana dek” şartı **altı handa aynı gece ocak yanması ve kimsenin aç yatmamasıyla** yerine gelir.

**Duygu eğrisi:** umutsuzluktan sığınağa → öfke → *anlam* (Ahit Metni) → plan → Konsey’in baskısı → *yeniden doğuş* (Pusula Onarımı).

**Yazar notu.**
- **D12 (Murad’ın affı):** affet / cezalandır / “Muhakeme’de tanıklık et” şart koş. Bu seçim **C2 sonunu** (Murad’ın Fedası) ve **gizli D’yi** (flag_murad_affet) etkiler; fakat *hiçbir seçim* Muhakeme’yi imkânsız kılmaz (§11.3).
- **P46** kitabın *tek büyük açıklama sahnesi*dir; Üç İpucu Kuralı gereği ifşa edilen her şey **önceden ≥3 ipucuyla, ≥2 farklı kipte** ekilmiş olmalıdır (V09; ifşalar §8.3).
- **Kapı Yolu (P43)** bir *seyahat soyutlamasıdır*: altı hanı tek yola bağlar; ekonomiyi **etkilemez**, hikâye ödülüdür (§14.2).
- **Kanon adım yok:** K7 ve K8 tamamen yenidir [Ö]; yedi kanon adımı K1–K6’da biter, 16. adım (`st_16`) P62’dedir.

**Künye (otomatik, veriden):**

| Alan | Değer |
|---|---|
| Kimlik | `sk_7_donus` · Perde IIb · Story Circle: 7 Dön |
| Yer · mevsim · şenlik | İç Anadolu · Yaz · Göreme Gece Kervanı |
| Perde aralığı | P43–P49 (7 Perde) |
| Süre | 27.0 sim. saat ≈ 7 gün (günde 1 oturum) · okuma ≈ 44 dk · bütçe ≈ 6450 sözcük |
| Perde arası boşluk (sim. saat) | 4 · 4 · 4 · 3.5 · 4 · 4 · 3.5 |
| Kararlar | D12 (P44) |
| İfşalar | R7 (P46), R8 (P43), R10 (P46), R11 (P46) |
| Mektup · mit | L8 (P49) |
| İlk kez sahnelenenler | Murad (P44) |
| Han Köşesi | HK6 (P49) |
| Beceri kapısı | — |
| Kanon adım göçü | — |

#### P43 · Kapı Yolu: Göreme’nin Altı
- **Yer:** İç Anadolu · `node_goreme`
- **Kişiler:** Şifacı Defne
- **Tür / vuruş:** Yolculuk — Dönüş eşiği
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 157.5 sa) · okuma ≈ 5.9 dk

> Pusula altı hanı tek bir yola bağlar: Kapı Yolu seni Aksaray’ın tünelinden Göreme’nin altına indirir. Defne kapıda bekler. Murad’ın son kilidi Kadim Taş Bekçi’dir: demir külçeyle kaidesini onarır ya da onu devirirsin.

**Sahneler:** (1) Kapı Yolu: pusulanın çizdiği altı hanlı ışık, Aksaray tüneli · (2) Defne’nin bekleyişi: ‘Gelmeni istedim ama inmeni istemedim’ · (3) Taş Bekçi: kaide onarımı (2 demir külçe) / dövüş (Murad’ın son kilidi)

**Oyuncu öğrenir:** Murad yaşıyor; Defne baştan beri biliyordu; Kapı Yolu artık hikâye ulaşımı.  
**Kanca:** Bekçi kenara çekilir; yeraltında küçük bir kandil yanıyor.
- **Düşman:** `enemy_kadim_tas_bekci` (barışçıl çözüm var [P])
- **Bayrak (set):** `flag_tas_bekci_onar`, `flag_tas_bekci_dovus`
- **İpucu:** `clue_murad_hayatta`
- **Tohum:** `fs_tas_bekci`
- **Meyve:** `fs_aksaray_tunel`, `fs_kapi_yolu`
- **Yan görev bağı:** `q_gonul_defne`
- **Ödül:** 140 akçe
- **Not:** köken varyantı
- **Ton seçenekleri:** Merhamet / Yiğitlik / Hikmet / Kurnazlık

#### P44 · Murad
- **Yer:** İç Anadolu · `node_goreme`
- **Kişiler:** Murad, Şifacı Defne
- **Tür / vuruş:** Kalıcı karar — Büyük yüzleşme
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 161.5 sa) · okuma ≈ 6.9 dk

> Murad yatağında yıpranmış, yanında karısı Zehra uyur. Üç yıl önce ölüp ortadan kaybolmuştu. Mektuplarla öğrettiği güveni yüz yüze söyleyemez. Onu affedebilir, cezalandırabilir ya da Muhakeme’de tanıklık etmesini şart koşabilirsin.

**Sahneler:** (1) Yeraltı odası: Murad, Zehra’nın yatağı, kekik kokusu · (2) Murad’ın ilk cümlesi sessizlik; ikincisi: ‘Seni çırak olarak değil, kefil olarak seçtim’ · (3) Karar D12: affet / yüzleş (ceza) / şart koş (Muhakeme’de tanıklık)

**Oyuncu öğrenir:** Murad kaçtı; sebep karısı ve Kara Kış ahdi; pusula alarm olarak kuruldu.  
**Kanca:** Murad: ‘Ahit Metni kapağın altında. Önce Defne’yi dinle.’
- **Karar:** `d_murad_affi`
- **Bayrak (set):** `flag_murad_affet`, `flag_murad_ceza`, `flag_murad_sart`
- **İpucu:** `clue_murad_zehra`, `clue_murad_alarm`
- **Meyve:** `fs_altin_kervan_adi`
- **Not:** köken varyantı
- **Ton seçenekleri:** Merhamet / Yiğitlik / Hikmet / Kurnazlık

#### P45 · Defne’nin Sırrı
- **Yer:** İç Anadolu · `node_goreme`
- **Kişiler:** Şifacı Defne, Murad
- **Tür / vuruş:** İlişki — Rehberin itirafı
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 165.5 sa) · okuma ≈ 6.2 dk

> Defne neden sustuğunu anlatır: Zehra onun teyzesidir, Murad ona ‘sır tutmak korur’ demiştir. Sandık takibini yapıp yapmadığına göre öfkesi ya da rahatlaması değişir. Bu sahne Defne ile ilişkinin yönünü belirler.

**Sahneler:** (1) Mağara kandili: Defne’nin ‘Zehra’ya bakıyorum’ itirafı · (2) Takip/güven bayrağına göre iki ton: öfke ve rahatlama · (3) İlişki seçimi: affet, mesafe koy, birlikte plan yap

**Oyuncu öğrenir:** Defne’nin sırrı: Murad’ı o gizli tuttu; Zehra uyuyor; tonik ağı onun işi.  
**Kanca:** Defne: ‘Bu kez sırrı birlikte taşıyalım.’
- **Bayrak (set):** `flag_defne_barisma`
- **Bayrak (okur):** `flag_defne_takip`, `flag_defne_guven`
- **İpucu:** `clue_defne_itiraf`
- **Meyve:** `fs_defne_sir`, `fs_defne_tonik`, `fs_sifaiye_murekkebi`
- **Yan görev bağı:** `q_gonul_defne`
- **Ton seçenekleri:** Merhamet / Hikmet / Kurnazlık / Yiğitlik

#### P46 · Ahit Metni
- **Yer:** İç Anadolu · `node_goreme`
- **Kişiler:** Murad, Şifacı Defne
- **Tür / vuruş:** Soruşturma — İkinci açıklama
- **Süre:** önceki Perde’den ≥ 3.5 sim. saat sonra (kümülatif 169.0 sa) · okuma ≈ 6.9 dk

> Kapağın çizilmiş kısmını kekik buharı ve kandil ışığıyla okursun: ‘Kimseye güvenme — bedelini bilmeden.’ Altında Ahit Metni’nin altı satırı vardır. Beşinci satır (‘ucu açık kalmasın’) Kara Kış ahdinin süresiz yazıldığını ve Zümrüt’ün kızı Nare’nin de uyuyan kefiller arasında olduğunu açıklar.

**Sahneler:** (1) Kekik buharı altında kapağın gizli yazısı · (2) Altı satır: Söz, Emek, Rıza, Sır, Vakit, Kefalet — her biri bir Kapı · (3) Murad’ın açıklaması: ‘ucu açık’ ahit; Nare ve Zehra aynı ahdin kefilleri

**Oyuncu öğrenir:** Ahit Metni her Kapı’nın tanımı; Kara Kış ahdi süresiz; Zümrüt’ün sebebi kızıdır.  
**Kanca:** Murad: ‘Süresiz ahdi yalnız bitirenler bitirir; biz hâlâ onu bitirmedik.’
- **Bayrak (set):** `flag_ahit_metni_okundu`
- **İpucu:** `clue_ahit_metni`, `clue_ucu_acik`, `clue_nare_zumrut`
- **Tohum:** `fs_ucu_acik`
- **Meyve:** `fs_kapak_cizik`, `fs_kimseye_guvenme`, `fs_nare`, `fs_zumrut_cay`
- **Ton seçenekleri:** Hikmet / Merhamet / Yiğitlik / Kurnazlık

#### P47 · Sofranın Hesabı
- **Yer:** İç Anadolu · `node_goreme`
- **Kişiler:** Murad, Matteo Conti, Şifacı Defne
- **Tür / vuruş:** Sahne — Plan kurma
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 173.0 sa) · okuma ≈ 5.9 dk

> ‘Bütün aç doyana dek’ ahdi, altı handa aynı gece ocağın açık olması ve kimsenin aç yatmamasıyla yerine gelebilir. Matteo defteri açar: sofra bütçesi, taşıma, kefillerin rızası. Plan kâğıda dökülür: önce altı Kefil’in oyu, sonra Kefil Sofrası.

**Sahneler:** (1) Matteo’nun defteri: altı hanın günlük porsiyon hesabı · (2) Murad’ın ilkesi: ‘Rıza olmadan sofra ahdi yerine getirmez’ · (3) Plan: altı kefil görevi + sofra; gelen riskler (Konsey, kış)

**Oyuncu öğrenir:** Kefil Sofrası ahdin şartını gerçekten yerine getirebilir; altı oy gerekli.  
**Kanca:** Matteo: ‘Hesabı yaptım. Sorun hesapta değil; insanlarda.’
- **Bayrak (set):** `flag_sofra_plani`
- **İpucu:** `clue_sofra_sarti`
- **Tohum:** `fs_sofra_butcesi`
- **Meyve:** `fs_baharat_kodu`, `fs_murad_corba`
- **Yan görev bağı:** `q_gonul_matteo`, `q_ustalik_baharat`
- **Ton seçenekleri:** Hikmet / Kurnazlık / Merhamet / Yiğitlik

#### P48 · Göreme’de Gece
- **Yer:** İç Anadolu · `node_urgup`
- **Kişiler:** Karakaş Doğan, Murad, Şifacı Defne, Galatalı Nuri
- **Tür / vuruş:** Macera — Konsey’in yanıtı
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 177.0 sa) · okuma ≈ 6.6 dk

> Rehine takasının sonucuna göre Konsey Göreme’yi bulur: tam teslimde Zümrüt kapağı ister; sahte parça fark edilirse Karakaş’ın adamları gelir; ateşkes varsa Karakaş denetim için gelir. Köylüler üç gün kanunuyla seni saklar ya da Aksaray tüneliyle kaçarsın.

**Sahneler:** (1) Gece uyarısı: Nuri’nin haberi ve köy ışıkları · (2) Konsey’in ziyareti (3 varyant: tam teslim / sahte parça / ateşkes) · (3) Kaçış: tünel yolu ya da köy misafirliği; Karakaş’ın Murad’la bakışması

**Oyuncu öğrenir:** Konsey Murad’ı buldu; Karakaş’ın sessizliği çatlıyor.  
**Kanca:** Karakaş, giderken avuç izine bakar: ‘Bir kefil daha.’
- **Düşman:** `enemy_yol_eskiyasi` (barışçıl çözüm var [P])
- **Bayrak (set):** `flag_goreme_koylu_saklar`, `flag_goreme_tunel_kacis`
- **Bayrak (okur):** `flag_rehine_tam`, `flag_rehine_sahte`, `flag_rehine_ateskes`
- **Tohum:** `fs_karakas_bakis`
- **Meyve:** `fs_ateskes_kefil`, `fs_uc_gun`
- **Ödül:** 60 akçe
- **Ton seçenekleri:** Yiğitlik / Merhamet / Kurnazlık

#### P49 · Pusula Onarımı
- **Yer:** İç Anadolu · `node_goreme`
- **Kişiler:** Murad, Şifacı Defne, Matteo Conti
- **Tür / vuruş:** Zanaat sınavı — Dönüşün tamamı
- **Süre:** önceki Perde’den ≥ 3.5 sim. saat sonra (kümülatif 180.5 sa) · okuma ≈ 6.2 dk

> Altı Kapı’nın izleri pusulaya katman katman işlenir; Murad ilk kez gözünün içine bakarak konuşur. Artık pusula Kefil Pusulası’dır: altı kefilin avucunu gösterir. Mektup #8 Muhakeme’nin gerçek maliyetini yazar.

**Sahneler:** (1) Atölye: altı katman — her Kapı bir cila ve bir yazı · (2) Murad’ın ilk yüz yüze cümlesi (mektup yerine konuşma) · (3) Mektup #8: ‘Bedel görünür olduktan sonra güven başlar.’

**Oyuncu öğrenir:** Kefil Pusulası altı kefili gösteriyor; oy zamanı.  
**Kanca:** Pusula Sivas’a dönüyor: Hagop ilk durak.
- **Bayrak (set):** `flag_pusula_onarildi`
- **Bayrak (okur):** `flag_goreme_koylu_saklar`, `flag_goreme_tunel_kacis`
- **İpucu:** `clue_kefil_pusulasi`
- **Meyve:** `fs_ucu_acik`
- **Verilen eşya:** `item_kefil_pusulasi`
- **Mektup:** L8
- **Ton seçenekleri:** Hikmet / Merhamet / Yiğitlik

---

### 7.9 Kısım 8 — Altı Kefil (Sivas → altı bölge) · P50–P56

> **Sorusu:** *Altı bölge yeni ahdi taşıyabilir mi?* · **İşlevi:** Müttefik toplama (Story Circle 7b) · **Mevsim tadı:** Güz · **Beceri kapısı:** — (önceki altı kapı yeter)

**Ne yapar?** Oyunun **en sıcak** bölümü ve en *ince kurgulanmış* olanı: her Perde **bir Kefil**in oyu (Söz, Emek, Rıza, Sır, Vakit, Kefalet) ve **o bölgenin yan hikâyelerinin toplamıdır**. Oyuncu *önceden yaptığı her iyiliğin* ya da *yaptığı her yanlışın* sonucunu burada toplar; fakat sonuç *ceza/ödül değil, bedeldir*: her oyun bir şey bırakmayı gerektirir (Hagop’un hanı, Süleyman’ın icazeti, Temel’in kayıkları, Belkıs’ın sırrı, Eleni’nin vakti, Emine’nin himayesi).

**Duygu eğrisi:** toplanma sıcaklığı → tek tek tartma → *ortak sofra* (P56 festival) → uyuyanların kıpırdaması.

**Yazar notu.**
- **Oy bayrakları** (`flag_oy_sivas|ankara|samsun|mersin|aydin|istanbul`): ≥4 oy → A sonunun *güçlü* biçimi (§11.2); 6 oy → D’nin şartlarından biri. Oy *verilmeme* de bir sonuçtur: o Kefil sonraki Perde’lerde “katılmadı”.
- **P56 Kefil Sofrası** Kara Kış ahdinin **şartını** yerine getirir (uyuyanlar kıpırdar) — ama ahdin **biçimini** değiştirmez; biçim P62’de seçilir (mantık: §13.2).
- **Hızır’ın dördüncü izi (P56)** çorbanın başında; üç iz + bu iz = D’nin Hızır şartı (≥3).
- **L9 (Murad’ın canlı mektubu)** P56’da *bizzat* okunur (taşıyıcı: Murad).

**Künye (otomatik, veriden):**

| Alan | Değer |
|---|---|
| Kimlik | `sk_8_alti_kefil` · Perde III · Story Circle: 7 Dön (müttefik toplama) |
| Yer · mevsim · şenlik | Sivas · Güz · Kefil Sofrası |
| Perde aralığı | P50–P56 (7 Perde) |
| Süre | 28.0 sim. saat ≈ 7 gün (günde 1 oturum) · okuma ≈ 45 dk · bütçe ≈ 6500 sözcük |
| Perde arası boşluk (sim. saat) | 4 · 4 · 4 · 4 · 4 · 4 · 4 |
| Kararlar | — |
| İfşalar | — |
| Mektup · mit | L9 (P56) |
| İlk kez sahnelenenler | — |
| Han Köşesi | — |
| Beceri kapısı | — |
| Kanon adım göçü | — |

#### P50 · Han Kanunu
- **Yer:** Sivas · `node_sultan_hani`
- **Kişiler:** Hancı Hagop, Mahmut Efendi, Şifacı Defne
- **Tür / vuruş:** Kefil görevi — Kefil I: Söz
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 184.5 sa) · okuma ≈ 6.2 dk

> Hagop’un hanı ruhsat sayımına karşı kendi eski kuralını geri getirmek ister: üç gün kimseye soru sorulmaz, kimse aç gitmez. Mahmut ‘usulen’ yardımcı olabilir ya da engel çıkarabilir. Sofra denemesi için börek pişirir, Kapı Taşı’nın başında oy verirsin.

**Sahneler:** (1) Han ocağı: ‘Sofra denemesi’ için Sivas böreği · (2) Mahmut’un ruhsat tavrı (ilk günkü karar bayraklarına göre) · (3) Hagop’un oyu: ‘Bedelini biliyorum; evet’ (ya da çekimser)

**Oyuncu öğrenir:** Üç Gün Kanunu han geleneği olarak geri geliyor; Hagop’un oyu.  
**Kanca:** Hagop: ‘Bir han tek başına ahit olmaz; ama bir han başlatır.’
- **Kapı (mekanik):** item_sivas_boregi ×20 (tüketilir)
- **Bayrak (set):** `flag_oy_sivas`
- **Bayrak (okur):** `flag_kefalet_sivas`, `flag_ruhsat_hagop_kefil`, `flag_ruhsat_ode`, `flag_ruhsat_direnis`, `flag_qk_sivas`, `flag_f2_sahte_anladi`
- **Meyve:** `fs_kapi_tasi`, `fs_ilk_soz`, `fs_uc_gun`
- **Yan görev bağı:** `q_kefalet_sivas`, `sq_kervan_tekeri`
- **Ödül:** 100 akçe
- **Ton seçenekleri:** Merhamet / Hikmet / Kurnazlık / Yiğitlik

#### P51 · Ahi Terazisi
- **Yer:** İç Anadolu · `node_ankara`
- **Kişiler:** Ahi Baba Süleyman, Rıfat Bey, Boz Ömer
- **Tür / vuruş:** Kefil görevi — Kefil II: Emek
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 188.5 sa) · okuma ≈ 6.2 dk

> Süleyman Baba icazeti ‘ruhsat’a çevirmeyi reddeder ama kefilsizlere kapıyı açmak için kuralı esnetmek zorundadır. Kızıl Ölçü’nün yerine Ahi Terazisi için demir ağırlıklar dökersin. Rıfat Bey sayılarını bırakır mı, yoksa onu da yanına mı alırsın?

**Sahneler:** (1) Lonca meydanı: Kızıl Ölçü’nün tebliği ve kefilsizlerin sırası · (2) Ahi Terazisi: altı demir külçeden ağırlık dökümü · (3) Süleyman’ın oyu; Boz Ömer’in tanıklığı (Karar D01 ve D04 yankıları)

**Oyuncu öğrenir:** Ahi düzeni kefilsizleri içine almak zorunda; Ahi icazeti kazanılabilir.  
**Kanca:** Süleyman: ‘Eline, beline, diline sahip ol. Şimdi bir de kapına.’
- **Kapı (mekanik):** item_demir_kulce ×6 (tüketilir)
- **Bayrak (set):** `flag_oy_ankara`, `flag_ahi_icazeti`
- **Bayrak (okur):** `flag_kefalet_ankara`, `flag_gecit_kopru`, `flag_gecit_anlasma`, `flag_gecit_kilic`, `flag_kefilsiz_siginak`, `flag_kefilsiz_kefil`, `flag_kefilsiz_ihbar`, `flag_qk_ankara`, `flag_ahi_sinav_gecti`, `flag_yanki_kopru`, `flag_yanki_anlasma`, `flag_yanki_kilic`
- **Meyve:** `fs_ahi_kefalet`, `fs_kefilsiz_ilan`, `fs_pence_izi`
- **Yan görev bağı:** `q_kefalet_ankara`, `q_yanki_kopru`, `q_yanki_anlasma`, `q_yanki_kilic`, `q_yanki_kefilsiz_aile`
- **Ödül:** 110 akçe
- **Ton seçenekleri:** Hikmet / Merhamet / Yiğitlik

#### P52 · Rıza Kayığı
- **Yer:** Karadeniz · `node_samsun`
- **Kişiler:** Reis Temel, Hacı Bekir, Ferhat Reis
- **Tür / vuruş:** Kefil görevi — Kefil III: Rıza
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 192.5 sa) · okuma ≈ 6.2 dk

> Temel borç kayıklarının yerine ücretsiz geçiş sağlayacak bir ‘Rıza Kayığı’ kurmak ister. Bekir’in defterinin kaderi (yak/sat/Ahi) burada karşına çıkar. Çam kerestesi getirir, kayığı denize indirirsin.

**Sahneler:** (1) Tersane: borç kayıklarının sökümü · (2) Rıza Kayığı’nın inşası (20 çam odunu) · (3) Temel’in oyu; Bekir defterinin yankısı (D06 sonucu)

**Oyuncu öğrenir:** Rıza = borçtan arınmış ‘evet’; Temel oy veriyor.  
**Kanca:** Temel: ‘Gecenin fenerini yakalım, uşağum; kadırga bu kez bizi bulsun.’
- **Kapı (mekanik):** item_cam_odunu ×20 (tüketilir)
- **Bayrak (set):** `flag_oy_samsun`
- **Bayrak (okur):** `flag_kefalet_samsun`, `flag_qk_samsun`, `flag_bekir_defter_yak`, `flag_bekir_defter_sat`, `flag_bekir_defter_ahi`, `flag_kadirga_baris`, `flag_kadirga_dovus`
- **Meyve:** `fs_bekir_defteri`, `fs_bekir_borc`
- **Yan görev bağı:** `q_kefalet_samsun`, `q_yanki_bekir_defter`, `q_uyku_samsun`
- **Ödül:** 110 akçe
- **Ton seçenekleri:** Merhamet / Yiğitlik / Kurnazlık / Hikmet

#### P53 · Sırrın Sofrası
- **Yer:** Akdeniz · `node_gulek_hani`
- **Kişiler:** Belkıs, Baharatçı Selin, Yörük Ali
- **Tür / vuruş:** Kefil görevi — Kefil IV: Sır
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 196.5 sa) · okuma ≈ 6.2 dk

> Belkıs’ın ağır sorusu: sır saklamak mı, yoksa şifayı herkese vermek mi? Uyuyanları besleyen şerbetin tarifini kendi rızasıyla paylaşırsa ‘sır’ ‘yalan’ olmaz. Kekik ve ay çiçeğiyle şerbet hazırlarsın; Şahmaran’ın izi yeniden belirir.

**Sahneler:** (1) Mağara sofrası: Belkıs’ın tarif sorusu · (2) Şerbet pişirme: 30 kekik, 5 ay çiçeği · (3) Belkıs’ın oyu; Ali’nin misafirlik hikâyesi (Üç Gün)

**Oyuncu öğrenir:** Sır, rızayla paylaşıldığında yalan sayılmaz; Belkıs oy veriyor.  
**Kanca:** Belkıs: ‘Mağara sözünü unutmaz; ama paylaşılan söz unutulmaz.’
- **Kapı (mekanik):** item_dag_kekigi ×30 (tüketilir); item_ay_cicegi ×5 (tüketilir)
- **Bayrak (set):** `flag_oy_mersin`
- **Bayrak (okur):** `flag_kefalet_mersin`, `flag_qk_mersin`, `flag_sahmaran_oldur`, `flag_sahmaran_panzehir`, `flag_sahmaran_soz`, `flag_defter_kopya`, `flag_tanik_ali`
- **Meyve:** `fs_belkis_sir`, `fs_ali_misafir`, `fs_rustem_sigorta`
- **Yan görev bağı:** `q_kefalet_mersin`, `q_uyku_mersin`
- **Ödül:** 110 akçe
- **Ton seçenekleri:** Hikmet / Merhamet / Yiğitlik / Kurnazlık

#### P54 · Vaktin Feneri
- **Yer:** Ege · `node_aydin`
- **Kişiler:** Kaptan Eleni, Nusret Efendi, Zeytinci Ayşe
- **Tür / vuruş:** Kefil görevi — Kefil V: Vakit
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 200.5 sa) · okuma ≈ 6.2 dk

> Eleni vaktini gerçekten vermek zorundadır: Büyük Koğuş kayıtlarını açtırmak için Nusret’i ikna eder. Fener donanımı için tunç külçe getirirsin; fener yanar, Kostas’ın ve Hasan’ın yatakları ilk kez sayılır.

**Sahneler:** (1) Fenerin donanımı: 6 tunç külçe · (2) Nusret’le gece görüşmesi: kayıtları aç ya da kapat · (3) Eleni’nin oyu: ‘Vaktimi veriyorum; sen de ver’

**Oyuncu öğrenir:** Nusret’in vicdanı çatlıyor; Eleni oy veriyor; yatak kayıtları çıkıyor.  
**Kanca:** Nusret: ‘Hastalarımız huzurda diye düşünmek kolaydı.’
- **Kapı (mekanik):** item_tunc_kulce ×6 (tüketilir)
- **Bayrak (set):** `flag_oy_aydin`, `flag_nusret_kayit_acti`
- **Bayrak (okur):** `flag_kefalet_aydin`, `flag_qk_aydin`, `flag_tanik_ayse`, `flag_kogus_goruldu`, `flag_yedi_uyur_cevap`, `flag_matteo_itiraf`
- **Meyve:** `fs_vakit`, `fs_nusret_vicdan`, `fs_hasan_uyku`, `fs_kostas`, `fs_uyanis_riski`
- **Yan görev bağı:** `q_kefalet_aydin`, `q_uyku_aydin`
- **Ödül:** 110 akçe
- **Ton seçenekleri:** Merhamet / Hikmet / Yiğitlik / Kurnazlık

#### P55 · Kefalet Bedesteni
- **Yer:** Marmara · `node_istanbul`
- **Kişiler:** İpekçi Emine, Galatalı Nuri, Hancı Kirkor
- **Tür / vuruş:** Kefil görevi — Kefil VI: Kefalet
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 204.5 sa) · okuma ≈ 6.2 dk

> Emine’nin tezgâhı Konsey’in himayesindedir; oy vermek korumayı bırakmak demektir. Altı Ahit Kilimi’ni dokumak için büyük heybeleri sağlarsın. Nuri tarafını seçmek zorunda kalır; Kirkor hanını açar.

**Sahneler:** (1) Emine’nin tezgâhı: himaye ve çözgü ilişkisi · (2) Altı Ahit Kilimi: 6 büyük heybe ve altı motif · (3) Emine’nin oyu; Nuri’nin iki yüzünün sonu (taraf seçer)

**Oyuncu öğrenir:** Altıncı oy; Bedesten Konsey’in korumasından çıkıyor.  
**Kanca:** Emine: ‘Kefalet ödünç alınmış ağırlıktır; bu kez ödünç vereni biliyorum.’
- **Kapı (mekanik):** item_buyuk_heybe ×6 (tüketilir)
- **Bayrak (set):** `flag_oy_istanbul`, `flag_nuri_taraf_ahit`, `flag_nuri_taraf_konsey`
- **Bayrak (okur):** `flag_kefalet_istanbul`, `flag_qk_istanbul`, `flag_ustalik_motif`, `flag_mezat_nuri`, `flag_matteo_kefil_evet`, `flag_matteo_kefil_emine`, `flag_alkarisi_muhurlendi`, `flag_alkarisi_dovus`, `flag_zumrut_red`, `flag_zumrut_oyala`, `flag_zumrut_ortak`
- **Meyve:** `fs_nuri_iki_yuz`, `fs_matteo_kefil_ak_damga`, `fs_alkarisi_isim`
- **Yan görev bağı:** `q_kefalet_istanbul`, `q_uyku_istanbul`, `q_ustalik_motif`
- **Ödül:** 110 akçe
- **Ton seçenekleri:** Merhamet / Kurnazlık / Hikmet / Yiğitlik

#### P56 · Kefil Sofrası
- **Yer:** Sivas · `node_sultan_hani`
- **Kişiler:** Hancı Hagop, Murad, Şifacı Defne, Yeşil Hırkalı Yolcu, Yaylalı Zeynep, Ahi Baba Süleyman, Reis Temel, Belkıs, Kaptan Eleni, İpekçi Emine
- **Tür / vuruş:** Şenlik/Festival — Altı Kefil: ortak eylem
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 208.5 sa) · okuma ≈ 7.6 dk

> Altı handa aynı gece ocak yanar; ana sofra Sultan Hanı’ndadır. Murad’ın çorbası ortaya konur, kimse aç yatmaz. Ahdin ilk şartı yerine gelir: uyuyanlar kıpırdar. Hızır son kez, çorbanın başında sessizce yer alır.

**Sahneler:** (1) Altı handa ocak: Kapı Yolu’yla gelen kefiller ve sofralar · (2) Murad’ın çorbası ve ilk dilim: Murad ilk kez hepsinin önünde konuşur · (3) Gece yarısı: uyuyanların avucunda ak damga titrer; yeşil hırkalı yolcu (Hızır izi 4)

**Oyuncu öğrenir:** Sofra çalışıyor: ahit yerine geliyor ama bitmedi; Konsey’in düzeni sürüyor.  
**Kanca:** Mektup #9: ‘Artık bu kapıdan ben değil, sen geçeceksin.’
- **Kapı (mekanik):** item_sivas_boregi ×60 (tüketilir); item_ay_serbeti ×30 (tüketilir); item_pot_sifa ×20 (tüketilir)
- **Bayrak (set):** `flag_hizir_4`, `flag_sofra_yapildi`
- **Bayrak (okur):** `flag_oy_sivas`, `flag_oy_ankara`, `flag_oy_samsun`, `flag_oy_mersin`, `flag_oy_aydin`, `flag_oy_istanbul`, `flag_sofra_plani`, `flag_murad_affet`, `flag_murad_sart`, `flag_murad_ceza`, `flag_hizir_1`, `flag_hizir_2`, `flag_hizir_3`
- **Meyve:** `fs_hizir_han`, `fs_hizir_yayla`, `fs_hizir_efes`, `fs_murad_corba`, `fs_sofra_butcesi`, `fs_uyanis_riski`, `fs_ilk_soz`, `fs_tas_bekci`
- **Ödül:** 200 akçe
- **Mektup:** L9
- **Not:** Hızır izi
- **Ton seçenekleri:** Merhamet / Hikmet / Kurnazlık / Yiğitlik

---

### 7.10 Kısım 9 — Büyük Muhakeme (Marmara) · P57–P63

> **Sorusu:** *Mühür kimin elinde, hangi bedelle?* · **İşlevi:** Değişim (Story Circle 8) · **Mevsim tadı:** Kış

**Ne yapar?** Hikâye **mahkeme sahnesine** dönüşür: iddia altı başlıkta okunur (zorla rıza, borç tuzakları, yatak bedeli, kefilsiz avı, rehine, örtü hikâyesi); *tanıklar* oyuncunun **önceki yan görev ve karar zincirinin** canlı kanıtlarıdır. **Muhakeme ağırlığı W** *gizlidir* (§11.3): oyuncu kaç delil toplamış, hangi tanıkları getirmiştir; bu yalnız **P62’nin bağlamını ve epilogu** etkiler, **seçilebilirliği etkilemez**.

**Duygu eğrisi:** gergin hazırlık → son düşmanla (Karakaş) *geceyürüyüşü* → mahkeme (iddia/savunma) → Zümrüt’ün itirafı → **son seçim** → epilog (Üç Gün Kanunu).

**Yazar notu.**
- **P61 (Muhakeme doruğu)**: Zümrüt savunmasında *Kara Kış’ı anlatır* — kızını nasıl uyuttuğunu; Murad ilk kez halka konuşur; **Nare’nin eli kıpırdar**. Burası kitabın *ikinci* duygusal doruğudur (§16.4 ile birlikte oku).
- **P62 Kadim Mühür** kanon kararı `act3_kadim_muhur`: A/B/C **bonusları aynen** korunur; D gizlidir ve şartları sağlanmışsa belirir (§11.2). Örnek metin §16.4.
- **P63 Epilog:** altı bölge için bölge-bazlı slayt (hazır/hazırlıksız), Hagop’un **Üç Gün Kanunu** masalı (M3) ve pusulanın *yeniden dönen iğnesi* — yedinci kapı (DLC kancası §18).
- **Kanon:** `st_16`→P62.

**Künye (otomatik, veriden):**

| Alan | Değer |
|---|---|
| Kimlik | `sk_9_buyuk_muhakeme` · Perde III · Story Circle: 8 Değiş |
| Yer · mevsim · şenlik | Marmara · Kış · Büyük Zemheri |
| Perde aralığı | P57–P63 (7 Perde) |
| Süre | 28.0 sim. saat ≈ 7 gün (günde 1 oturum) · okuma ≈ 49 dk · bütçe ≈ 7100 sözcük |
| Perde arası boşluk (sim. saat) | 4 · 4 · 4 · 4 · 4 · 4 · 4 |
| Kararlar | D13 (P59), D14 (P62) |
| İfşalar | — |
| Mektup · mit | M3 (P63) |
| İlk kez sahnelenenler | — |
| Han Köşesi | — |
| Beceri kapısı | — |
| Kanon adım göçü | `st_16_istanbul_final`→P62 |

#### P57 · Muhakeme Çağrısı
- **Yer:** Marmara · `node_istanbul`
- **Kişiler:** Zümrüt Hatun, Karakaş Doğan, Galatalı Nuri, Nusret Efendi
- **Tür / vuruş:** Sahne — Son perde açılır
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 212.5 sa) · okuma ≈ 5.9 dk

> Altı kefilin oyu, Kızıl Mühür Konseyi’nin kendi kanununa göre ‘Büyük Muhakeme’ talebidir: Zümrüt bunu kabul etmek zorundadır. Bedesten büyük salonu hazırlanır. Nusret ‘ya hakikat ya hapis’ der; Karakaş nöbeti yoğunlaştırır.

**Sahneler:** (1) Bedesten büyük salonu: Muhakeme kürsüsü, kırmızı sancaklar · (2) Zümrüt’ün kabulü: ‘Kanun bizim, ama kanun bizi de bağlar’ · (3) Karşılıklı hazırlık: oy sayısına göre salon doluluğu ve Karakaş’ın mesafesi

**Oyuncu öğrenir:** Muhakeme toplanacak; oy sayısı salonun gücünü belirler.  
**Kanca:** Nuri: ‘İki taraf da bana ödeme yaptı; ama bu kez tarafımı seçtim.’
- **Bayrak (set):** `flag_muhakeme_acildi`
- **Bayrak (okur):** `flag_oy_sivas`, `flag_oy_ankara`, `flag_oy_samsun`, `flag_oy_mersin`, `flag_oy_aydin`, `flag_oy_istanbul`, `flag_rehine_tam`, `flag_rehine_sahte`, `flag_rehine_ateskes`, `flag_zumrut_ortak`, `flag_zumrut_red`, `flag_zumrut_oyala`, `flag_nuri_taraf_ahit`, `flag_nuri_taraf_konsey`, `flag_nusret_kayit_acti`
- **Meyve:** `fs_matteo_kefil_ak_damga`, `fs_ateskes_kefil`
- **Ton seçenekleri:** Hikmet / Kurnazlık

#### P58 · Tanıkların Sofrası
- **Yer:** Marmara · `node_istanbul`
- **Kişiler:** Hancı Kirkor, Sofçu Selma, Zeytinci Ayşe, Mahmut Efendi, Hatice
- **Tür / vuruş:** Araştırma — Müttefik toplama
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 216.5 sa) · okuma ≈ 6.2 dk

> Kirkor’un hanında tanıklar toplanır: Selma, Ayşe, İsmail’in oğlu Cemil, Sedef’in annesi, Mahmut Efendi. Kimin geleceği önceki yan görevlere bağlıdır. Her tanık bir bedel taşır; sen bedeli görünür kılarsın.

**Sahneler:** (1) Han avlusu: tanıkların karşılaması · (2) Her tanığın yan görev bağı (Selma, Ayşe, Cemil, Sedef, Mahmut) · (3) Tanıklık için bedel: korku, borç, utanç — onları dinle ya da zorla

**Oyuncu öğrenir:** Tanık sayısı ve ağırlığı yan görevlere göre belirlenir.  
**Kanca:** Mahmut: ‘Usulen tanık olacağım; ama usul de insan yapımıdır.’
- **Bayrak (set):** `flag_taniklar_toplandi`
- **Bayrak (okur):** `flag_kefilsiz_siginak`, `flag_kefilsiz_ihbar`, `flag_bekir_defter_ahi`, `flag_defter_kopya`, `flag_kogus_goruldu`, `flag_nusret_kayit_acti`, `flag_ruhsat_hagop_kefil`, `flag_selma_tanik`, `flag_tanik_sedef`, `flag_tanik_ayse`, `flag_tanik_cemil`, `flag_tanik_ali`, `flag_tanik_kefilsiz`
- **Yan görev bağı:** `q_uyku_sivas`, `q_uyku_samsun`, `q_uyku_aydin`, `q_uyku_istanbul`, `q_uyku_mersin`, `sq_gece_sifasi`
- **Ton seçenekleri:** Merhamet / Hikmet / Kurnazlık

#### P59 · Karakaş’la Gece
- **Yer:** Marmara · `node_istanbul`
- **Kişiler:** Karakaş Doğan, Boz Ömer
- **Tür / vuruş:** Kalıcı karar — Son düşmanla yüzleşme
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 220.5 sa) · okuma ≈ 6.6 dk

> Karakaş Kara Kış’ta kervanı koruyamadığı için Zümrüt’e borçludur. Gece Galata’da birlikte yürürsün; Boz Ömer geçit kararına göre tanıklık edebilir. Karakaş’ı yanına çekebilir, tarafsız bırakabilir ya da düşman kalır.

**Sahneler:** (1) Galata sahili: Karakaş’ın sessizliği ve eski kervan hikâyesi · (2) Boz Ömer’in tanıklığı (D01 sonucuna göre) · (3) Karar D13: kazan / tarafsız bırak / düşman kal

**Oyuncu öğrenir:** Karakaş’ın suçluluğu; ateşkes kefaletinin gerçek anlamı.  
**Kanca:** Karakaş: ‘Yarın salonda hangi tarafta duracağımı bilmiyorum.’
- **Karar:** `d_karakas`
- **Bayrak (set):** `flag_karakas_kazanildi`, `flag_karakas_tarafsiz`, `flag_karakas_dusman`
- **Bayrak (okur):** `flag_gecit_kopru`, `flag_gecit_anlasma`, `flag_gecit_kilic`, `flag_rehine_ateskes`, `flag_matteo_kefil_evet`
- **Meyve:** `fs_karakas_bakis`, `fs_ateskes_kefil`, `fs_nuri_iki_yuz`
- **Ton seçenekleri:** Merhamet / Hikmet / Yiğitlik

#### P60 · Muhakeme I: İddia
- **Yer:** Marmara · `node_istanbul`
- **Kişiler:** Zümrüt Hatun, Nusret Efendi, Rüstem Ağa, Hacı Bekir, Rıfat Bey, Mahmut Efendi
- **Tür / vuruş:** Final — Muhakeme açılış
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 224.5 sa) · okuma ≈ 6.9 dk

> Salon dolar. İddia altı başlıkta okunur: zorla rıza, borç tuzakları, yatak bedeli, kefilsiz avı, rehine, örtü hikâyesi. Defter kopyası, Bekir’in defteri ve tanıklar sırayla çağrılır; her biri önceki seçimlerinin sonucudur.

**Sahneler:** (1) İddianame: altı suç başlığı · (2) Tanıklar: defter kopyası, Bekir’in defteri, Selma, Ayşe, Cemil · (3) Konsey yüzlerinin savunması: Rüstem’in sigortası, Rıfat’ın ölçüsü, Mahmut’un usulü

**Oyuncu öğrenir:** Muhakeme’nin ağırlığı tanıklarla belirleniyor.  
**Kanca:** Zümrüt: ‘Savunmamı yarın yapacağım. Bu gece salonu yalnız bırakın.’
- **Bayrak (set):** `flag_iddia_okundu`
- **Bayrak (okur):** `flag_defter_kopya`, `flag_bekir_defter_yak`, `flag_bekir_defter_sat`, `flag_bekir_defter_ahi`, `flag_taniklar_toplandi`, `flag_kogus_goruldu`, `flag_kefilsiz_siginak`, `flag_ruhsat_hagop_kefil`, `flag_galata_ahi_denizci`, `flag_galata_venedik`, `flag_galata_baris`, `flag_tanik_sedef`, `flag_selma_tanik`, `flag_tanik_ayse`, `flag_tanik_cemil`, `flag_tanik_ali`, `flag_tanik_kefilsiz`, `flag_nusret_kayit_acti`
- **Meyve:** `fs_rustem_sigorta`, `fs_bekir_defteri`, `fs_defter_kopya`, `fs_galata_karar`
- **Yan görev bağı:** `q_yanki_galata_ahi`, `q_yanki_galata_venedik`, `q_yanki_galata_baris`
- **Ton seçenekleri:** Hikmet / Merhamet / Yiğitlik

#### P61 · Muhakeme II: Savunma
- **Yer:** Marmara · `node_istanbul`
- **Kişiler:** Zümrüt Hatun, Murad, Nusret Efendi, Karakaş Doğan, Kerem
- **Tür / vuruş:** Final — Muhakeme doruğu
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 228.5 sa) · okuma ≈ 7.6 dk

> Zümrüt savunmasında Kara Kış’ı anlatır: ahdi yanlış yazdığını, kızını uyuttuğunu. Murad ilk kez halka konuşur. Sofra’nın etkisiyle Nare’nin eli kıpırdar. Nusret taraf değiştirir, Karakaş kararını verir, Kerem tanıklık eder (affedildiyse).

**Sahneler:** (1) Zümrüt’ün savunması: ‘Güvence olmadan güven olmaz’ ve çöküşü · (2) Murad’ın tanıklığı (D12’ye göre ton) ve Kerem’in itirafı (D15) · (3) Nare’nin eli: kızını ilk kez ‘hâlâ burada’ diye gören anne

**Oyuncu öğrenir:** Zümrüt’ün hatası ve sebebi anlaşılıyor; Konsey’in düzeni çöküyor.  
**Kanca:** Zümrüt: ‘Mühürü bana ya da size verme. Kimseye de bırakma.’
- **Bayrak (set):** `flag_muhakeme_tamam`
- **Bayrak (okur):** `flag_murad_affet`, `flag_murad_sart`, `flag_murad_ceza`, `flag_kerem_af`, `flag_kerem_ceza`, `flag_kerem_cift_ajan`, `flag_karakas_kazanildi`, `flag_karakas_tarafsiz`, `flag_karakas_dusman`, `flag_sofra_yapildi`, `flag_nusret_kayit_acti`, `flag_nare_gordu`
- **Meyve:** `fs_nare`, `fs_zumrut_cay`, `fs_nusret_vicdan`, `fs_nuri_iki_yuz`, `fs_alkarisi_isim`, `fs_uyanis_riski`, `fs_m2_orte`
- **Yan görev bağı:** `q_gonul_kerem`
- **Ton seçenekleri:** Merhamet / Hikmet / Kurnazlık

#### P62 · Kadim Mühür
- **Yer:** Marmara · `node_istanbul`
- **Kişiler:** Zümrüt Hatun, Murad, Şifacı Defne, Hancı Hagop, Matteo Conti
- **Tür / vuruş:** Kalıcı karar — Nihai seçim
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 232.5 sa) · okuma ≈ 7.6 dk

> Altı parça ve kapak tek bir Mühür’de birleşir. Zümrüt ve Murad bile onu kimseye bırakmaz; kararı sen verirsin. Altı Ahit’le yetkiyi dağıt, Konsey’in düzenini devral, bütün bedeli sen taşı ya da — şartlar yerindeyse — Mühür’ü Üç Gün Kanunu’na dağıt.

**Sahneler:** (1) Altı kapağın birleşmesi: Mühür tamamlanır, salon susar · (2) Dört yol: Altı Ahit / Altın Kervan / Uyuyan Bekçi / Üç Gün Kanunu (gizli) · (3) Karar D14 (act3_kadim_muhur): seçim, kefillerin avuçlarında yankılanır

**Oyuncu öğrenir:** Mühür’ün geleceği; her son bir bedel; dördüncü yol yalnız ön koşul sağlandığında görünür.  
**Kanca:** Kapı kapanırken Kapı Taşı’nda bir çatlak: ‘Yedinci Kapı’.
- **Karar:** `act3_kadim_muhur`
- **Bayrak (set):** `flag_son_a`, `flag_son_b`, `flag_son_c`, `flag_son_c2`, `flag_son_d`
- **Bayrak (okur):** `flag_oy_sivas`, `flag_oy_ankara`, `flag_oy_samsun`, `flag_oy_mersin`, `flag_oy_aydin`, `flag_oy_istanbul`, `flag_ahi_icazeti`, `flag_hizir_1`, `flag_hizir_2`, `flag_hizir_3`, `flag_hizir_4`, `flag_kerem_af`, `flag_murad_affet`, `flag_karakas_kazanildi`, `flag_zumrut_ortak`, `flag_rehine_ateskes`
- **Meyve:** `fs_ucu_acik`, `fs_kimseye_guvenme`, `fs_hizir_han`
- **Ödül:** 500 akçe
- **Not:** kanon adım `st_16_istanbul_final`
- **Ton seçenekleri:** Merhamet / Kurnazlık / Yiğitlik / Hikmet

#### P63 · Üç Gün: Epilog
- **Yer:** Sivas · `node_sultan_hani`
- **Kişiler:** Hancı Hagop, Şifacı Defne, Murad, Sofçu Selma, Zeytinci Ayşe
- **Tür / vuruş:** Şenlik/Festival — Yeni denge
- **Süre:** önceki Perde’den ≥ 4.0 sim. saat sonra (kümülatif 236.5 sa) · okuma ≈ 8.3 dk

> Büyük Zemheri gecesi Sultan Hanı’nın kapısı açık kalır. Seçtiğin sona göre uyuyanlar uyanır ya da uyur kalır; altı bölgenin epilog kareleri, Hagop’un ‘Üç Gün Kanunu’ masalı ve Dilek ağacındaki bez parça. Pusulanın iğnesi yeniden döner: yedinci bir kapı.

**Sahneler:** (1) Büyük Zemheri: han kapısı, tanıdık yüzler (uyananlar / uyuyanlar) · (2) Altı bölge epilog kareleri: hazır / hazırlıksız (oy bayrağına göre) · (3) M3 ‘Üç Gün Kanunu’ masalı; dilek bezi; pusulanın iğnesi başka bir yöne döner

**Oyuncu öğrenir:** Epilog seçilen sona ve oy sayısına göre değişir; devam kapısı (Yedinci Kapı) açık.  
**Kanca:** Pusula kapağı: ‘Kimseye güvenme — bedelini bilmeden’ yazısı artık bir davet gibi okunuyor.
- **Bayrak (okur):** `flag_son_a`, `flag_son_b`, `flag_son_c`, `flag_son_c2`, `flag_son_d`, `flag_oy_sivas`, `flag_oy_ankara`, `flag_oy_samsun`, `flag_oy_mersin`, `flag_oy_aydin`, `flag_oy_istanbul`, `flag_dilek_yigitlik`, `flag_dilek_hikmet`, `flag_dilek_merhamet`, `flag_dilek_kurnazlik`, `flag_m1_dinledi`, `flag_m2_dinledi`, `flag_defne_barisma`, `flag_hizir_1`, `flag_hizir_2`, `flag_hizir_3`, `flag_hizir_4`
- **Meyve:** `fs_dilek`, `fs_uc_gun`, `fs_ilk_soz`, `fs_selma_baba`, `fs_hasan_uyku`, `fs_kostas`, `fs_hizir_han`
- **Not:** köken varyantı
- **Ton seçenekleri:** Merhamet / Hikmet

<a id="s8"></a>
## 8. Kararlar, ifşalar, ipuçları, tohumlar, bayraklar

> **Bu bölüm hikâyenin “mantık makinesi”dir.** Bir karar *neyi değiştirir*, bir ifşa *neye dayanır*, bir ipucu *hangi kapıyı açar*, bir tohum *nerede meyve verir*, bir bayrak *kim tarafından yazılır, kim tarafından okunur* — hepsi tablolardadır ve `build_story.py` bu tabloların tutarlılığını 35 kontrolle denetler (§14.9).

### 8.1 Kalıcı kararlar (D01–D15)

**Karar felsefesi — altı kural.**

1. **“Yanlış seçenek yok; bedeli farklı seçenek var.”** Her karar üç seçenek sunar (çoğu kez dört özellikten üçüne karşılık gelir). Seçenek etiketinin özelliği (Merhamet / Kurnazlık / Yiğitlik / Hikmet) *kapı açmaz*, *ton verir* ve o özelliğe `+8` (bazılarında +6/+10) kazandırır. Böylece E-02 çözülür: özellikler *tüketilir* ve *kazanılır*.
2. **Üç tür bedel.** *Görünür bedel* (akçe, eşya, ak damga), *gizli bedel* (ilişki, Konsey dikkati), *ertelenmiş bedel* (Muhakeme’de karşı delil ya da tanık). Her kararın kartında bedel **açıkça** yazılıdır (“—” = bedel yok).
3. **Üç kanonik karar *aynen* korunur.** D01 `act1_bozkir_gecidi`, D09 `act2_galata_loncasi`, D14 `act3_kadim_muhur` kodda zaten `permanent_choice`’tir; bonus değerleri ve `flag` mantığı değişmez (§14.8). Yeni kararlar *hikâye kararı* (`d_*`) olarak eklenir.
4. **Yankı.** Her karar **≥1 sonraki Perde’de** ya da yan görevde *okunur* (V06: set edilen her bayrak okunur). Bu E-03’ü çözer: kararlar yalnız pasif bonusa değil, *dünyaya ve kişilere* yansır.
5. **Kilitlemez.** Hiçbir karar ana hikâyeyi kilitlemez (V13 + arketip simülasyonu V24–V26): kaçırılan/yanlış seçilen karar *bir yankı görevi* ya da *alternatif sahne* ile telafi edilir (§13.4).
6. **“Üç yanıt hakkı”** (kabul / reddet / sonra) — sahne içi kararlar için: *reddetmek* seçeneği bir *tutum* üretir (Defter’de “reddedildi”), *sonra* ise Perde’yi bekletir ve o Perde yan görevleriyle yeniden açılır (E-04; §14.2).

#### Karar tablosu

| # | Perde | Karar anahtarı | Başlık | Seçenek | Özellik | Bayrak | Etki | Bedel | Kanon |
|---|---|---|---|---|---|---|---|---|---|
| D01 | P14 | `act1_bozkir_gecidi` | Bozkır Geçidi | Köylülerle köprüyü onar | Merhamet +15 | `flag_gecit_kopru` | Zanaat hızı +%8 [P kanon]; +180 akçe [P kanon] | — | ✓ kanon |
|  |  |  |  | Boz Ömer’le gizli geçit anlaşması | Kurnazlık +15 | `flag_gecit_anlasma` | Pazar kârı +%8 [P kanon]; +320 akçe [P kanon] | — |  |
|  |  |  |  | Geçidi kılıçla aç | Yiğitlik +15 | `flag_gecit_kilic` | Savaş +4 [P kanon]; +200 akçe, `item_wpn_celik_kilic` [P kanon] | — |  |
| D02 | P02 | `d_han_ruhsati` | Han ruhsatı | Harcı öde | Kurnazlık +8 | `flag_ruhsat_ode` | Konsey dikkati artmaz; Hagop’a borç yok | 60 akçe |  |
|  |  |  |  | Hagop’un kefaletini kabul et | Merhamet +8 | `flag_ruhsat_hagop_kefil` | Hagop ilişkisi +10; Hagop’un avucunda ak damga | Hagop’un bedeli (görünür) |  |
|  |  |  |  | Ruhsatı reddet | Yiğitlik +8 | `flag_ruhsat_direnis` | Konsey dikkati +1 (P24, P36 izleri); Mahmut rapor tutar | — |  |
| D03 | P05 | `d_kurt` | Bozkır kurdu | 1 sıcak börek ver (barışçıl) [P enemies.json] | Merhamet +8 | `flag_kurt_borek` | Kurt yatışır; Boz Ömer bunu duyar (P14) | item_sivas_boregi×1 |  |
|  |  |  |  | Dövüş | Yiğitlik +8 | `flag_kurt_dovus` | Kurt ölür; Boz Ömer’in ilk tepkisi sertleşir (P14) | — |  |
|  |  |  |  | Kapağı göster (kekik kokusu) | Hikmet +8 | `flag_kurt_koku` | Kurt geri çekilir; ‘kekik’ ipucu pekişir | — |  |
| D04 | P10 | `d_kefilsiz_aile` | Kefilsiz aile | Sığındır | Merhamet +8 | `flag_kefilsiz_siginak` | Lonca baskı altında; Süleyman ilişkisi + | — |  |
|  |  |  |  | Kefil ol | Hikmet +8 | `flag_kefilsiz_kefil` | İlk ak damganı taşırsın (portre işareti) | Kefil yükü (görünür) |  |
|  |  |  |  | Rıfat’a bildir | Kurnazlık +8 | `flag_kefilsiz_ihbar` | Rıfat güveni kazanılır; Muhakeme’de aile karşı tanık | — |  |
| D05 | P09 | `d_kerem_yoldas` | Kerem yoldaş olsun mu? | Yoldaş al | Merhamet +6 | `flag_kerem_yoldas` | Kerem yoldaşın olur; P41 yüzleşmesi ağırlaşır | — |  |
|  |  |  |  | Reddet | Hikmet +6 | `flag_kerem_reddedildi` | Kerem yine seni izler; P41 farklı sahne (uzaktan izlendin) | — |  |
| D06 | P21 | `d_bekir_defteri` | Hacı Bekir’in defteri | Yak | Yiğitlik +8 | `flag_bekir_defter_yak` | Borçlular nefes alır; delil kalmaz | — |  |
|  |  |  |  | Rüstem’e sat | Kurnazlık +8 | `flag_bekir_defter_sat` | +400 akçe; Rüstem koz kazanır (Muhakeme’de karşı delil) | güven kaybı |  |
|  |  |  |  | Ahi mahkemesine ver | Hikmet +8 | `flag_bekir_defter_ahi` | Muhakeme’de delil (+2 ağırlık) | — |  |
| D07 | P25 | `d_sahmaran_muhafizi` | Şahmaran Muhafızı | Kılıçla geç | Yiğitlik +8 | `flag_sahmaran_oldur` | Belkıs ilişkisi −; ‘oy’ için ekstra görev gerekir | — |  |
|  |  |  |  | 1 şifa iksiri sun (barışçıl) [P enemies.json] | Merhamet +8 | `flag_sahmaran_panzehir` | Belkıs ilişkisi +; Şahmaran Pulu Tılsımı | item_pot_sifa×1 |  |
|  |  |  |  | Sır sözü ver | Hikmet +8 | `flag_sahmaran_soz` | Mağaranın yerini asla ifşa etmeyeceksin; Belkıs ilişkisi + | Muhakeme’de Belkıs tanığını ancak kendi rızasıyla çağırırsın |  |
| D08 | P37 | `d_matteo_kefil` | Matteo’nun kefili | Kefil ol | Merhamet +8 | `flag_matteo_kefil_evet` | Avucunda ak damga; P42 ateşkes seçeneği açılır | ≈200 akçe + görünür bedel |  |
|  |  |  |  | Emine’ye yönlendir | Kurnazlık +8 | `flag_matteo_kefil_emine` | Emine kefil olur; senden 200 akçe karşılık ister | 200 akçe |  |
|  |  |  |  | Reddet | Hikmet +6 | `flag_matteo_kefil_hayir` | Matteo tek başına girer; P42 ateşkes seçeneği kapanır | — |  |
| D09 | P35 | `act2_galata_loncasi` | Galata Loncası | Ahi–denizci birliği | Merhamet +18 | `flag_galata_ahi_denizci` | Zanaat hızı +%12 [P kanon]; +280 akçe [P kanon] | — | ✓ kanon |
|  |  |  |  | Venedik gölge limanları | Kurnazlık +18 | `flag_galata_venedik` | Pazar kârı +%12 [P kanon]; +520 akçe [P kanon] | — |  |
|  |  |  |  | Barış haritası | Hikmet +20 | `flag_galata_baris` | Zanaat +%6 ve pazar +%6 [P kanon]; +360 akçe, `item_talisman_nazar` [P kanon] | — |  |
| D10 | P39 | `d_zumrut_teklifi` | Zümrüt’ün teklifi | Reddet | Yiğitlik +8 | `flag_zumrut_red` | Zümrüt saygı duyar; Karakaş dikkati artar | — |  |
|  |  |  |  | Oyala (gizli bilgi topla) | Kurnazlık +8 | `flag_zumrut_oyala` | Konsey arşivinden bir ipucu; P42’de sahte parça daha kolay | — |  |
|  |  |  |  | Geçici ortaklık | Hikmet +8 | `flag_zumrut_ortak` | Konsey arşivi açılır; Defne ve Hagop güveni sarsılır (−10) | güven |  |
| D11 | P42 | `d_rehine_takasi` | Rehine takası | Tam teslim | Merhamet +6 | `flag_rehine_tam` | Rehine hemen serbest; Konsey Mühür’ü zorlu rızayla elde tutar; P48 baskın sertleşir | — |  |
|  |  |  |  | Sahte parça | Kurnazlık +8 | `flag_rehine_sahte` | Rehine serbest; sahte parça birkaç gün tutar; P48 baskın | — |  |
|  |  |  |  | Matteo’nun kefaletiyle ateşkes | Hikmet +8 | `flag_rehine_ateskes` | Karşılıklı ahit: rehine serbest, Muhakeme garanti; Karakaş’ın kefaleti | — |  |
| D12 | P44 | `d_murad_affi` | Murad’ın affı | Affet | Merhamet +8 | `flag_murad_affet` | Muhakeme’de Murad’ın tanıklığı tam (+3 ağırlık); C2 alt sonu açılır | — |  |
|  |  |  |  | Yüzleş / cezalandır | Yiğitlik +8 | `flag_murad_ceza` | Murad suçunu kabul eder; tanıklık sınırlı (+1) | — |  |
|  |  |  |  | Şart koş (Muhakeme’de tanıklık) | Hikmet +10 | `flag_murad_sart` | Murad Muhakeme’ye çıkmayı kabul eder (+2); aff yarım | — |  |
| D13 | P59 | `d_karakas` | Karakaş | Yanına çek (Kara Kış’ı birlikte an) | Merhamet +8 | `flag_karakas_kazanildi` | Muhakeme’de Karakaş tanığı (+2); D sonu şartı | — |  |
|  |  |  |  | Tarafsız bırak | Hikmet +8 | `flag_karakas_tarafsiz` | Karakaş salonu terk eder (+1) | — |  |
|  |  |  |  | Düşman kal | Yiğitlik +6 | `flag_karakas_dusman` | Karakaş savunma tarafında; Muhakeme zorlaşır (−1) | — |  |
| D14 | P62 | `act3_kadim_muhur` | Kadim Mühür | Altı Ahit — Özgür Loncalar | Merhamet +25 | `flag_son_a` | Zanaat hızı +%15 [P kanon]; ★ konusu açık karar; +700 akçe, `item_pot_ebedi`, +10★ [P kanon] | — | ✓ kanon |
|  |  |  |  | Altın Kervan İmparatorluğu | Kurnazlık +25 | `flag_son_b` | Pazar kârı +%15 [P kanon]; +1000 akçe, `item_armor_kaftan`, +10★ [P kanon] | — |  |
|  |  |  |  | Kadim Muhafız — Uyuyan Bekçi | Yiğitlik +25 | `flag_son_c` | Savaş +10 ve Horasan Karaçelik Miğferi [P kanon]; +700 akçe, `item_helm_karacelik`, +10★ [P kanon] | — |  |
|  |  |  |  | Üç Gün Kanunu (gizli) | Hikmet +25 | `flag_son_d` | Hızır’ın Kıymığı Tılsımı; han konukseverliği (öneri: +%5 zanaat +%5 pazar) [Ö] | — |  |
| D15 | P41 | `d_kerem_hukmu` | Kerem’in hükmü | Affet | Merhamet +8 | `flag_kerem_af` | Muhakeme’de Kerem’in itirafı (+2); D sonu şartı | — |  |
|  |  |  |  | Cezalandır | Yiğitlik +8 | `flag_kerem_ceza` | Kerem Konsey’e döner; Hümeyra’nın yatak bedeli artar | — |  |
|  |  |  |  | Çift ajan yap | Kurnazlık +10 | `flag_kerem_cift_ajan` | Kerem sahte rapor yazar; Muhakeme’de itirafı (+2) | — |  |

#### Kararların yankıları — kim okur?

*Her karar bayrağını hangi Perde ya da görev okur? (Kaynak: `bayrak_sozlugu.json`)*

| Karar | Perde | Başlık | Seçenek | Bayrak | Okuyan (Perde / görev) |
|---|---|---|---|---|---|
| D01 | P14 | Bozkır Geçidi | Köylülerle köprüyü onar | `flag_gecit_kopru` | P51, P59, q_yanki_kopru |
|  |  |  | Boz Ömer’le gizli geçit anlaşması | `flag_gecit_anlasma` | P51, P59, q_yanki_anlasma |
|  |  |  | Geçidi kılıçla aç | `flag_gecit_kilic` | P51, P59, q_yanki_kilic |
| D02 | P02 | Han ruhsatı | Harcı öde | `flag_ruhsat_ode` | P08, P50 |
|  |  |  | Hagop’un kefaletini kabul et | `flag_ruhsat_hagop_kefil` | P08, P50, P58, P60, q_kefalet_sivas |
|  |  |  | Ruhsatı reddet | `flag_ruhsat_direnis` | P08, P50 |
| D03 | P05 | Bozkır kurdu | 1 sıcak börek ver (barışçıl) [P enemies.json] | `flag_kurt_borek` | P14 |
|  |  |  | Dövüş | `flag_kurt_dovus` | P14 |
|  |  |  | Kapağı göster (kekik kokusu) | `flag_kurt_koku` | P14 |
| D04 | P10 | Kefilsiz aile | Sığındır | `flag_kefilsiz_siginak` | P51, P58, P60, q_yanki_kefilsiz_aile |
|  |  |  | Kefil ol | `flag_kefilsiz_kefil` | P51, q_yanki_kefilsiz_aile |
|  |  |  | Rıfat’a bildir | `flag_kefilsiz_ihbar` | P51, P58, q_yanki_kefilsiz_aile |
| D05 | P09 | Kerem yoldaş olsun mu? | Yoldaş al | `flag_kerem_yoldas` | P12, P14, P17, P41, q_gonul_kerem |
|  |  |  | Reddet | `flag_kerem_reddedildi` | P41 |
| D06 | P21 | Hacı Bekir’in defteri | Yak | `flag_bekir_defter_yak` | P24, P52, P60, q_yanki_bekir_defter |
|  |  |  | Rüstem’e sat | `flag_bekir_defter_sat` | Muhakeme, P24, P52, P60, q_yanki_bekir_defter |
|  |  |  | Ahi mahkemesine ver | `flag_bekir_defter_ahi` | Muhakeme, P24, P52, P58, P60, q_kefalet_samsun, q_yanki_bekir_defter |
| D07 | P25 | Şahmaran Muhafızı | Kılıçla geç | `flag_sahmaran_oldur` | P27, P53, q_kefalet_mersin |
|  |  |  | 1 şifa iksiri sun (barışçıl) [P enemies.json] | `flag_sahmaran_panzehir` | P27, P53 |
|  |  |  | Sır sözü ver | `flag_sahmaran_soz` | P27, P53, q_kefalet_mersin |
| D08 | P37 | Matteo’nun kefili | Kefil ol | `flag_matteo_kefil_evet` | D11, Muhakeme, P38, P39, P42, P55, P59, q_gonul_matteo, q_kefalet_istanbul |
|  |  |  | Emine’ye yönlendir | `flag_matteo_kefil_emine` | P38, P55 |
|  |  |  | Reddet | `flag_matteo_kefil_hayir` | P42, P57 |
| D09 | P35 | Galata Loncası | Ahi–denizci birliği | `flag_galata_ahi_denizci` | P36, P60, q_yanki_galata_ahi |
|  |  |  | Venedik gölge limanları | `flag_galata_venedik` | P36, P60, q_yanki_galata_venedik |
|  |  |  | Barış haritası | `flag_galata_baris` | P36, P60, q_yanki_galata_baris |
| D10 | P39 | Zümrüt’ün teklifi | Reddet | `flag_zumrut_red` | P40, P42, P55, P57, q_uyku_istanbul |
|  |  |  | Oyala (gizli bilgi topla) | `flag_zumrut_oyala` | P40, P42, P55, P57, q_uyku_istanbul |
|  |  |  | Geçici ortaklık | `flag_zumrut_ortak` | P40, P42, P55, P57, P62, q_uyku_istanbul |
| D11 | P42 | Rehine takası | Tam teslim | `flag_rehine_tam` | P48, P57 |
|  |  |  | Sahte parça | `flag_rehine_sahte` | P48, P57 |
|  |  |  | Matteo’nun kefaletiyle ateşkes | `flag_rehine_ateskes` | P48, P57, P59, P62 |
| D12 | P44 | Murad’ın affı | Affet | `flag_murad_affet` | Muhakeme, P56, P61, P62 |
|  |  |  | Yüzleş / cezalandır | `flag_murad_ceza` | P56, P61 |
|  |  |  | Şart koş (Muhakeme’de tanıklık) | `flag_murad_sart` | Muhakeme, P56, P61 |
| D13 | P59 | Karakaş | Yanına çek (Kara Kış’ı birlikte an) | `flag_karakas_kazanildi` | Muhakeme, P61, P62 |
|  |  |  | Tarafsız bırak | `flag_karakas_tarafsiz` | Muhakeme, P61 |
|  |  |  | Düşman kal | `flag_karakas_dusman` | P61 |
| D14 | P62 | Kadim Mühür | Altı Ahit — Özgür Loncalar | `flag_son_a` | P63 |
|  |  |  | Altın Kervan İmparatorluğu | `flag_son_b` | P63 |
|  |  |  | Kadim Muhafız — Uyuyan Bekçi | `flag_son_c` | P63 |
|  |  |  | Üç Gün Kanunu (gizli) | `flag_son_d` | P63 |
| D15 | P41 | Kerem’in hükmü | Affet | `flag_kerem_af` | Muhakeme, P61, P62, q_gonul_kerem |
|  |  |  | Cezalandır | `flag_kerem_ceza` | P61 |
|  |  |  | Çift ajan yap | `flag_kerem_cift_ajan` | Muhakeme, P61 |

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

- **D01 · Bozkır Geçidi** (P14): Kefilsizlerin tuttuğu geçit kapalı. Köprüyü mü onaracaksın, Boz Ömer’le anlaşacak mısın, yoksa geçidi mi zorlayacaksın?
- **D02 · Han ruhsatı** (P02): Mahmut Efendi Sultan Hanı’nın ruhsat sayımında seni ‘kefilsiz’ ilan etmekle tehdit ediyor.
- **D03 · Bozkır kurdu** (P05): Demir Sandık’ın başında bekleyen kurt kapağın kekik kokusunu tanıyor.
- **D04 · Kefilsiz aile** (P10): Rıfat Bey’in Kızıl Ölçü tebliği günü, kefilsiz bir anne ve iki çocuk Ahi loncasına sığınıyor.
- **D05 · Kerem yoldaş olsun mu?** (P09): Gezgin kâtip Kerem ‘aynı yöne gidiyoruz’ diyerek yoldaşlık teklif ediyor.
- **D06 · Hacı Bekir’in defteri** (P21): Borç kayıklarının defteri elinde: yak, sat ya da Ahi mahkemesine ver?
- **D07 · Şahmaran Muhafızı** (P25): Belkıs’ın mağarasının bekçisi seni durduruyor.
- **D08 · Matteo’nun kefili** (P37): Matteo Bedesten’e girmek için yerel kefil istiyor.
- **D09 · Galata Loncası** (P35): İstanbul’a hangi ittifakla gideceksin?
- **D10 · Zümrüt’ün teklifi** (P39): Başkâtip Zümrüt ortaklık öneriyor.
- **D11 · Rehine takası** (P42): Dostun Konsey’in elinde; Zümrüt altı parçayı istiyor.
- **D12 · Murad’ın affı** (P44): Murad üç yıl önce ölüp ortadan kayboldu; neden?
- **D13 · Karakaş** (P59): Karakaş yarın hangi tarafta duracağını bilmiyor.
- **D14 · Kadim Mühür** (P62): Altı parça ve kapak tek Mühür’de birleşti. Kim taşıyacak, hangi bedelle?
- **D15 · Kerem’in hükmü** (P41): Gölge’nin ardında Kerem var; kız kardeşi Hümeyra Efes’te uyuyor.

### 8.3 İfşalar (R1–R12) ve Üç İpucu Kuralı

**İfşa nedir?** Oyuncunun *bildiğini sandığı* bir şeyin değiştiği anlardır. Kitapta 12 ifşa vardır; her biri **önceden ekilmiş ipuçlarına** dayanır. *İfşa sahnesi yeni bilgi vermez, **sezilen şeyi onaylar** ve yeni bir soru açar* (§17.3). Bu, “kendini haklı çıkaran okur” hissi üretir; çünkü okur bilgiye *kendisi* ulaşmıştır.

**Üç İpucu Kuralı (The Rule of Three Clues).** Her ifşa için:
1. İfşadan **önce ≥3 ayrı ipucu** (farklı Perde’lerde) bulunmalıdır;
2. Bu ipuçları **≥2 farklı kipte** olmalıdır (nesne / belge / duyusal / gözlem / diyalog / yer);
3. **Hiçbir ifşa yalnız tek bir seçime** bağlı olmamalıdır (aksi halde oyuncu *adil olmayan* biçimde kaçırır);
4. Son ipucu ifşadan **en az 1 Perde önce** gelir (okurun “hah!” demesi için nefes payı).

Kural V09 tarafından doğrulanır (aşağıda `3-İpucu ✓` sütunu).

| # | Perde | İfşa | Gerçek | Önceki ipuçları (Perde, kip) | Önce/Top. | 3-İpucu |
|---|---|---|---|---|---|---|
| R1 | P07 | Mektup gerçek | Murad’ın mektubu sahte değil; pusulanın dönmesi gerçek bir alarm. | P01 nesne, P02 belge, P03 duyusal | 3/4 | ✓ |
| R2 | P14 | Kurtlar kefilsiz bırakılmış insanlar | Bozkır Kurtları eşkıya değil; Konsey’in ruhsat düzeninde kefili düşenler. | P05 duyusal, P08 belge, P09 belge, P10 belge, P12 diyalog | 5/5 | ✓ |
| R3 | P20 | Peçeli ulak Zeynep | Murad’ın mektuplarını taşıyan peçeli ulak Zeynep’tir. | P02 gözlem, P15 nesne, P16 duyusal | 3/4 | ✓ |
| R4 | P24 | Kızıl Mühür Konseyi | Ruhsatı, ölçüyü, borcu ve sigortayı tek elden yöneten bir düzen var: Kızıl Mühür Konseyi. | P02 nesne, P10 belge, P18 diyalog, P23 diyalog | 4/5 | ✓ |
| R5 | P29 | Matteo’nun mektubu sahte | F1 mektubu Matteo’nun değil; yarı gerçeğe sahte satırlar eklenmiş, kâğıt Kerem’in defteriyle aynı. | P10 nesne, P27 belge, P28 belge | 3/4 | ✓ |
| R6 | P32 | Uyku hastalığı yok: uyuyanlar kefil | Uyuyanlar ahdi bozulan kefillerdir; Konsey bir ‘uyku ekonomisi’ kurmuştur. | P06 gözlem, P11 belge, P18 belge, P30 diyalog, P31 gözlem, P31 nesne | 6/7 | ✓ |
| R7 | P46 | Zümrüt’ün kızı Nare uyuyor | Başkâtip Zümrüt’ün kızı Nare, Kara Kış ahdinin altı kefilinden biridir. | P32 belge, P36 gözlem, P39 diyalog | 3/4 | ✓ |
| R8 | P43 | Murad yaşıyor, Defne biliyordu | Murad Göreme yeraltında yaşıyor; Defne ona bakıyor. | P03 diyalog, P09 nesne, P13 yer, P20 diyalog, P31 nesne | 5/6 | ✓ |
| R9 | P41 | ‘Gölge’ Kerem’dir | Konsey’in muhbiri ‘Gölge’ Kerem’dir; sebebi kız kardeşi Hümeyra’nın yatak bedeli. | P10 nesne, P17 gözlem, P27 belge, P36 belge, P38 duyusal | 5/6 | ✓ |
| R10 | P46 | Kapak, Ahit Metni’dir | Pusula kapağının altındaki yazı altı satırlık Ahit Metni’dir; her satır bir Kapı’dır. | P01 nesne, P07 nesne, P06 diyalog, P33 nesne | 4/5 | ✓ |
| R11 | P46 | Kara Kış ahdi ‘ucu açık’ | Zümrüt’ün çizim hatası: ‘bütün aç doyana dek’ süresiz ahittir; ancak şartı yerine gelirse biter. | P27 diyalog, P33 nesne, P34 diyalog, P39 diyalog | 4/5 | ✓ |
| R12 | P27 | Murad Konsey’in eski Mühürdarıydı | Murad Kara Kış’tan önce Konsey’in Sivas Mühürdarı’ydı; ahdi uyarmış, dinlenmemiş, ayrılmış. | P02 nesne, P15 nesne, P20 belge | 3/4 | ✓ |

**İfşa kümeleri.** R1–R4 oyuncunun *dünyayı tanımasıdır* (mektup gerçek mi, kurtlar kim, ulak kim, Konsey ne); R5–R6 *değer sarsılmasıdır* (Matteo, uyku ekonomisi); R7–R11 *Murad–Zümrüt* ekseninin kapanışıdır; R12 *Murad’ın geçmişi*dir ve **erken** (P27) verilir ki oyuncu P44’te Murad’a *bilgili* yaklaşsın.

> **Dramatik ironi dengesi.** Oyuncu R12’yi (Murad eski Mühürdar) P27’de, R8’i (Murad yaşıyor) P43’te, R7’yi (Nare) P46’da öğrenir. Böylece Murad’la yüzleşme (P44) “şaşkınlık”tan çok **hesaplaşma**dır. Bu bilinçli bir seçimdir: P44’te Murad’ın *neden*ini oyuncu *yarım* bilir, **nasıl** hissettiğini bilmez.

### 8.4 Tohum defteri (Foreshadow → Payoff)

**Chekhov’un tüfeği, Anadolu tadında:** Her **tohum** (ilk bölümlerde ekilen küçük nesne, replik ya da kokular) *belirli* bir Perde’de **meyve verir**. Meyve olmayan tohum silinir; ekilmemiş meyve yazılmaz (V11, V12).

| Tohum | Ekildi | Meyve | Anlam |
|---|---|---|---|
| `fs_hizir_han` | P01 | P56, P62, P63 | Yeşil hırkalı yolcuya börek → Hızır izi 1 → D sonu |
| `fs_kapak_cizik` | P01 | P40, P46 | Kapak çiziği → P46’da kekik buharıyla okunan yazı |
| `fs_kimseye_guvenme` | P01 | P46, P62 | ‘Kimseye güvenme’ notunun ilk yarısı → P46’da ‘bedelini bilmeden’ |
| `fs_pusula_doner` | P01 | P40 | Pusula iğnesi dönüyor → P40’ta gövde ve Kapı Yolu |
| `fs_ruhsat_mumu` | P01 | P24 | Kırmızı balmumu → Kızıl Mühür Konseyi |
| `fs_hagop_ak_damga` | P02 | P36 | Hagop’un avucundaki izler → P36 F2 sahtecilik sınavı |
| `fs_ruhsat_damgasi` | P02 | P07 | Ruhsat damgası = ilk ak damga |
| `fs_defne_sir` | P03 | P31, P45 | Defne’nin kaçamak bakışı → P45 itirafı |
| `fs_sifaiye_murekkebi` | P03 | P45 | Şifaiye mürekkebi → Murad’ın mektupları |
| `fs_dursun_taklit` | P04 | P42 | Dursun’un taklit dersi → P42 sahte parça |
| `fs_kurt_koku` | P05 | P14 | Kurtlar kekik kokusunu tanır → Murad ağı |
| `fs_pence_izi` | P05 | P14, P51 | Ağaç gövdesinde pençe izi → Kurtların işareti (P14) |
| `fs_ak_damga` | P06 | P32 | Soluk beyaz avuç izi → P32 Büyük Koğuş |
| `fs_altin_kervan_adi` | P06 | P44 | ‘Altın Kervan’ adı → P44 Murad’ın geçmişi |
| `fs_kapi_tasi` | P06 | P50 | Sultan Hanı Kapı Taşı → P50 Han Kanunu |
| `fs_hagop_el` | P07 | P36 | Hagop’un han defterindeki kuyruksuz ‘ğ’ → P36 F2’nin sahteliği |
| `fs_ilk_soz` | P07 | P50, P56, P63 | M1 İlk Söz → P50, P63 M3 |
| `fs_kefilsiz_ilan` | P08 | P14, P51 | Kefilsiz ilanları → P14 R2 |
| `fs_kerem_not` | P08 | P41 | Kerem’in yol notları → P41 Gölge’nin kanıtı |
| `fs_defne_tonik` | P09 | P20, P31, P32, P45 | Tonik sandıkları → P32 Murad’ın ağı |
| `fs_kerem_kagit` | P10 | P28, P29, P41 | Üç hilal filigranı → P29, P41 |
| `fs_selma_baba` | P11 | P32, P63 | Selma’nın babası uyuyor → P32 R6, P63 uyanış |
| `fs_yatak_bedeli` | P11 | P18, P32 | Yatak bedeli makbuzu → P32 uyku ekonomisi |
| `fs_dilek` | P12 | P63 | Hıdırellez dilek bezi → P63 |
| `fs_aksaray_tunel` | P13 | P43 | Aksaray tüneli → P43 Göreme’ye giriş |
| `fs_ahi_kefalet` | P14 | P51 | Süleyman’ın kefalet töreni → P51 Ahi Terazisi |
| `fs_bekir_borc` | P15 | P52 | Bekir’in borç sözleşmesi → P21 defter |
| `fs_kadirga_arma` | P15 | P19 | Kadırga arması → P19 Murad’ın ağı |
| `fs_zeynep_mum` | P16 | P20 | Mektubun mum kokusu → P20 Zeynep |
| `fs_hizir_yayla` | P17 | P56 | Hızır izi 2 → D sonu |
| `fs_kerem_hep_once` | P17 | P41 | Kerem hep önce varır → P41 |
| `fs_defter_sandiklari` | P20 | P27 | Sandıklar Gülek’e taşındı → P27 |
| `fs_bekir_defteri` | P21 | P52, P60 | Defter → P52, P60 |
| `fs_baharat_kodu` | P22 | P47 | Baharat işaret dili → P47, P56 |
| `fs_ucdamga_afis` | P22 | P24 | Sigorta afişleri → P24 Kızıl Mühür |
| `fs_ali_misafir` | P23 | P53 | Ali’nin misafirliği → P53 |
| `fs_sahmaran_izi` | P23 | P25 | Kayada Şahmaran izi → P25 Belkıs |
| `fs_uc_gun` | P23 | P48, P50, P63 | Üç gün kanunu → P50, P63 M3 |
| `fs_gulek_mahzen` | P24 | P27 | Gülek mahzeni → P27 defterler |
| `fs_rustem_sigorta` | P24 | P53, P60 | Üç Damga Sigortası → P60 iddia |
| `fs_belkis_sir` | P25 | P53 | Belkıs’ın sır tarifi → P53 |
| `fs_murad_corba` | P26 | P47, P56 | Murad’ın çorbası → P26, P56 |
| `fs_defter_kopya` | P27 | P60 | Defter kopyası → P60 delil |
| `fs_f1_kagit` | P28 | P29 | F1’in kâğıdı → P29 |
| `fs_matteo_itiraf` | P29 | P37 | Matteo’nun itirafı → P37 kefil |
| `fs_kostas` | P30 | P32, P54, P63 | Kostas Efes’te uyuyor → P32, P63 |
| `fs_yorgo_golge_liman` | P30 | P35 | Yorgo’nun gölge limanları → P35 D09 |
| `fs_hasan_uyku` | P31 | P32, P54, P63 | Hasan’ın uykusu → P32, P63 |
| `fs_nusret_vicdan` | P32 | P54, P61 | Nusret’in vicdanı → P54, P61 |
| `fs_uyanis_riski` | P32 | P54, P56, P61 | Uyandırma riski → P56, P62 |
| `fs_vakit` | P33 | P54 | Vakit parçası → P54 |
| `fs_hizir_efes` | P34 | P56 | Hızır izi 3 |
| `fs_m2_orte` | P34 | P61 | M2 örtü hikâyesi → P61 çürütülür |
| `fs_galata_karar` | P35 | P60 | D09 → P60 echo |
| `fs_makbuz` | P36 | P41 | Yatak makbuzu → P41 |
| `fs_nuri_iki_yuz` | P36 | P55, P59, P61 | Nuri’nin iki yüzü → P55, P59, P61 |
| `fs_matteo_kefil_ak_damga` | P37 | P55, P57 | Matteo kefili ak damga → P42 ateşkes |
| `fs_alkarisi_isim` | P38 | P55, P61 | Alkarısı’nın adı → P55, P61 |
| `fs_taze_murekkep` | P38 | P41 | Taze mürekkep → P41 |
| `fs_nare` | P39 | P46, P61 | Nare’nin adı → P46, P61, P63 |
| `fs_zumrut_cay` | P39 | P46, P61 | Zümrüt’ün çayı → P46, P61 |
| `fs_kapi_yolu` | P40 | P43 | Kapı Yolu → P43 |
| `fs_mezat_alarm` | P40 | P42 | Mezat alarmı → P42 |
| `fs_ateskes_kefil` | P42 | P48, P57, P59 | Ateşkes kefaleti → P48, P57, P59 |
| `fs_tas_bekci` | P43 | P56 | Taş Bekçi → Murad’ın son kilidi |
| `fs_ucu_acik` | P46 | P49, P62 | ‘Ucu açık’ → P49, P62 |
| `fs_sofra_butcesi` | P47 | P56 | Sofra bütçesi → P56 |
| `fs_karakas_bakis` | P48 | P59 | Karakaş’ın bakışı → P59 |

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

| İpucu | Perde | Kip | Bağlı ifşa |
|---|---|---|---|
| clue_kapak_cizik | P01 | nesne | R10 |
| clue_pusula_isinir | P01 | nesne | R1 |
| clue_murad_el_yazisi | P02 | belge | R1 |
| clue_pecel_ulak | P02 | gözlem | R3 |
| clue_ruhsat_damgasi | P02 | nesne | R4, R12 |
| clue_defne_kacamak_a | P03 | diyalog | R8 |
| clue_kekik_murekkep | P03 | duyusal | R1 |
| clue_kurt_koku | P05 | duyusal | R2 |
| clue_ak_damga_sedef | P06 | gözlem | R6 |
| clue_alti_kapi_sozu | P06 | diyalog | R10 |
| clue_kapak_halka | P07 | nesne | R1, R10 |
| clue_kefilsiz_ilan | P08 | belge | R2 |
| clue_borc_defteri | P09 | belge | R2 |
| clue_defne_tonik | P09 | nesne | R8 |
| clue_kerem_kagit | P10 | nesne | R5, R9 |
| clue_kizil_olcu | P10 | belge | R2, R4 |
| clue_selma_baba | P11 | belge | R6 |
| clue_kurt_izi | P12 | diyalog | R2 |
| clue_aksaray_tunel | P13 | yer | R8 |
| clue_murad_arma | P15 | nesne | R3, R12 |
| clue_kemence_mum | P16 | duyusal | R3 |
| clue_kerem_hep_once | P17 | gözlem | R9 |
| clue_bekir_panik | P18 | diyalog | R4 |
| clue_yatak_bedeli_ismail | P18 | belge | R6 |
| clue_seyir_defteri | P20 | belge | R12 |
| clue_zeynep_goreme | P20 | diyalog | R3, R8 |
| clue_baharat_isaretleri | P22 | nesne |  |
| clue_kara_kis_ali | P23 | diyalog | R4 |
| clue_kizil_mum_konsey | P24 | nesne | R4 |
| clue_ucdamga_sigorta | P24 | belge |  |
| clue_murad_corba | P26 | duyusal |  |
| clue_gulek_defterleri | P27 | belge | R5, R9 |
| clue_murad_muhurdar | P27 | diyalog | R11, R12 |
| clue_f1_mektup | P28 | belge | R5 |
| clue_f1_filigran | P29 | nesne | R5 |
| clue_kerem_kagit_b | P29 | nesne |  |
| clue_kostas_uyku | P30 | diyalog | R6 |
| clue_hasan_uyku | P31 | gözlem | R6 |
| clue_tonik_kekik_muhur | P31 | nesne | R6, R8 |
| clue_ak_damga_hepsi | P32 | gözlem |  |
| clue_buyuk_kogus | P32 | yer | R6 |
| clue_nusret_ziyaret | P32 | belge | R7 |
| clue_vakit_halka | P33 | nesne | R10, R11 |
| clue_m2_orte | P34 | diyalog | R11 |
| clue_f2_kuyruksuz_g | P36 | belge |  |
| clue_yatak_makbuzu | P36 | belge | R9 |
| clue_zumrut_alt_kat | P36 | gözlem | R7 |
| clue_taze_murekkep | P38 | duyusal | R9 |
| clue_zorlu_riza_ruhu | P38 | gözlem |  |
| clue_nare_adi | P39 | diyalog | R7, R11 |
| clue_golge_birlesik | P41 | belge | R9 |
| clue_murad_hayatta | P43 | gözlem | R8 |
| clue_murad_alarm | P44 | diyalog |  |
| clue_murad_zehra | P44 | gözlem |  |
| clue_defne_itiraf | P45 | diyalog |  |
| clue_ahit_metni | P46 | belge | R10 |
| clue_nare_zumrut | P46 | diyalog | R7 |
| clue_ucu_acik | P46 | belge | R11 |
| clue_sofra_sarti | P47 | diyalog |  |
| clue_kefil_pusulasi | P49 | nesne |  |

**Adil ipucu sözleşmesi.** (1) *Bir ipucu yanıltıcı olabilir ama yalan olamaz:* Rüstem’in düşürdüğü “Matteo mektubu” **yarı gerçek**tir (P28) — oyuncuyu yanıltır ama Matteo’nun geçmiş günahı gerçektir. (2) *Yanlış iz (red herring) en fazla bir Kısım sürer* ve doğru ipucu *ondan önce* verilir (R5: P10 nesne, P27 belge, P28 belge → ifşa P29). (3) *Yöntem açıklanır:* ifşa sahnesinde ipuçları **sırayla hatırlatılır** (Defter’de ✓ işareti).

### 8.6 Bayrak sözlüğü (146 bayrak)

Bayraklar dünyanın *hafızasıdır*. Adlandırma: `flag_<alan>_<ad>` (yalnız ASCII `a–z0–9_`, V02). Her bayrağın **set eden** ve **okuyan** yeri vardır:
- **Set edilen her bayrak ≥1 yerde okunur** (V06; lint LT10): yetim yazma yoktur.
- **Okunan her bayrak bir yerde set edilir** (V07): hayalet okuma yoktur.
- **Bir Perde bayrağı yalnız kendisinden *önce* set edilmiş olandan okur** (V08): zaman çelişkisi yoktur.

**Gruplar (yaklaşık):**

| Grup | Adet | Örnekler | Ne işe yarar |
|---|---|---|---|
| Sonlar (D14 seçenekleri) | 5 | `flag_son_a`, `flag_son_b`, `flag_son_c`, `flag_son_c2` … | A / B / C / C2 / D son kaydı. |
| Karar seçenekleri (D14 hariç) | 41 | `flag_bekir_defter_ahi`, `flag_bekir_defter_sat`, `flag_bekir_defter_yak`, `flag_galata_ahi_denizci` … | Kalıcı kararın *hangi seçenek* olduğunu tutar; sonlarda, Muhakeme’de ve yankılarda okunur. |
| Kapı: Kefil teslimi · güven görevi · oy | 18 | `flag_kefalet_ankara`, `flag_kefalet_aydin`, `flag_kefalet_istanbul`, `flag_kefalet_mersin` … | Altı Kefil’in parça teslimi, `q_kefalet_*` tamamlanışı ve K8 oyu (üçü ayrı bayraktır). |
| Hızır izleri | 4 | `flag_hizir_1`, `flag_hizir_2`, `flag_hizir_3`, `flag_hizir_4` | Dört iz; en az üçü gizli son D’nin şartı (§11.4). Hiçbir kapıyı kilitlemez. |
| Gönül kolu ve yoldaş güveni | 12 | `flag_defne_barisma`, `flag_defne_guven`, `flag_defne_takip`, `flag_gonul_defne` … | Yoldaş/karşı-güç ilişki dalları: sır paylaşımı, af, ceza, taraf. |
| Yankı ve Ustalık görevleri | 12 | `flag_ustalik_ahsap`, `flag_ustalik_baharat`, `flag_ustalik_cam`, `flag_ustalik_demir` … | Kararların sonrası (`q_yanki_*`) ve zanaat ustalık zinciri (`q_ustalik_*`). |
| Rehine (P42) | 5 | `flag_rehine_kisi_defne`, `flag_rehine_kisi_eleni`, `flag_rehine_kisi_hagop`, `flag_rehine_kisi_matteo` … | P42’de kimin rehine alındığı ve çözümün biçimi. |
| Muhakeme tanıkları ve deliller | 13 | `flag_defter_kopya`, `flag_defter_sandik_yolu`, `flag_delil_bekir`, `flag_iddia_okundu` … | Büyük Muhakeme’de ağırlık taşıyan tanıklar/deliller (§11.3). |
| Dilekler (Hıdırellez) | 4 | `flag_dilek_hikmet`, `flag_dilek_kurnazlik`, `flag_dilek_merhamet`, `flag_dilek_yigitlik` | Dört ton bayrağından biri; yalnız P63 epilogunda geri döner. |
| Diğer: Perde içi ara durumlar | 32 | `flag_ahi_icazeti`, `flag_ahi_sinav_gecti`, `flag_ahit_metni_okundu`, `flag_alkarisi_dovus` … | Bir Perde’den sonrakine bilgi taşıyan tek seferlik bayraklar (keşif, okuma, hazırlık). |
| **Toplam** | **146** |  |  |

**Tam sözlük** (`data/bayrak_sozlugu.json` ile aynıdır; bayrak → anlam → set eden → okuyan):

| Bayrak | Anlam | Set eden | Okuyan |
|---|---|---|---|
| `flag_ahi_icazeti` | Ahi icazeti (A sonu şartı) | P51 | P62 |
| `flag_ahi_sinav_gecti` | Ahi üç soru sınavı geçildi | q_kefalet_ankara | P51 |
| `flag_ahit_metni_okundu` | Ahit Metni okundu (R10–R11) | P46 | P47, P62 |
| `flag_alkarisi_dovus` | Alkarısı dövüşle bastırıldı | P38 | P55 |
| `flag_alkarisi_muhurlendi` | Alkarısı Oltu taşıyla mühürlendi | P38 | P55 |
| `flag_anahtar_hazir` | Sivas Kapısı demir anahtarı döküldü | P04 | P05 |
| `flag_bekir_defter_ahi` | D06: defter Ahi mahkemesine verildi | D06, P21 | Muhakeme, P24, P52, P58, P60, q_kefalet_samsun, q_yanki_bekir_defter |
| `flag_bekir_defter_sat` | D06: defter Rüstem’e satıldı | D06, P21 | Muhakeme, P24, P52, P60, q_yanki_bekir_defter |
| `flag_bekir_defter_yak` | D06: Bekir’in defteri yakıldı | D06, P21 | P24, P52, P60, q_yanki_bekir_defter |
| `flag_defne_barisma` | Defne ile P45’te barışıldı | P45 | P63, q_gonul_defne |
| `flag_defne_guven` | Defne’ye güvenildi, izlenmedi | P31 | P32, P45 |
| `flag_defne_takip` | Defne’nin tonik sandıkları izlendi | P31 | P32, P45 |
| `flag_defter_kopya` | Gülek kefalet defterinin kopyası alındı | P27 | Muhakeme, P53, P58, P60 |
| `flag_defter_sandik_yolu` | Sandıkların Gülek yolu öğrenildi | P20 | P27 |
| `flag_delil_bekir` | Bekir deliller Ahi’de | q_yanki_bekir_defter | Muhakeme |
| `flag_dilek_hikmet` | Hıdırellez dileği: Hikmet | P12 | P63 |
| `flag_dilek_kurnazlik` | Hıdırellez dileği: Kurnazlık | P12 | P63 |
| `flag_dilek_merhamet` | Hıdırellez dileği: Merhamet | P12 | P63 |
| `flag_dilek_yigitlik` | Hıdırellez dileği: Yiğitlik | P12 | P63 |
| `flag_dugun_yapildi` | Dursun’un kızının düğünü yapıldı | sq_dugun_hazirligi | Muhakeme, P63 |
| `flag_f1_okundu` | F1 sahte Matteo mektubu okundu | P28 | P29 |
| `flag_f2_sahte_anladi` | F2 sahte Hagop mektubu çözüldü | P36 | P42, P50 |
| `flag_galata_ahi_denizci` | D09: Ahi–denizci birliği | D09, P35 | P36, P60, q_yanki_galata_ahi |
| `flag_galata_baris` | D09: barış haritası | D09, P35 | P36, P60, q_yanki_galata_baris |
| `flag_galata_venedik` | D09: Venedik gölge limanları | D09, P35 | P36, P60, q_yanki_galata_venedik |
| `flag_gecit_anlasma` | D01: gizli anlaşma yolu | D01, P14 | P51, P59, q_yanki_anlasma |
| `flag_gecit_kilic` | D01: kılıç yolu | D01, P14 | P51, P59, q_yanki_kilic |
| `flag_gecit_kopru` | D01: köprü yolu | D01, P14 | P51, P59, q_yanki_kopru |
| `flag_gonul_defne` | Gönül kolu açıldı/tamamlandı: defne | q_gonul_defne | P63 |
| `flag_gonul_eleni` | Gönül kolu açıldı/tamamlandı: eleni | q_gonul_eleni | P63 |
| `flag_gonul_kerem` | Gönül kolu açıldı/tamamlandı: kerem | q_gonul_kerem | P63 |
| `flag_gonul_matteo` | Gönül kolu açıldı/tamamlandı: matteo | q_gonul_matteo | P63 |
| `flag_gonul_mehmet` | Gönül kolu açıldı/tamamlandı: mehmet | q_gonul_mehmet | P63 |
| `flag_gonul_zeynep` | Gönül kolu açıldı/tamamlandı: zeynep | q_gonul_zeynep | P63 |
| `flag_goreme_koylu_saklar` | Göreme köylüsü misafirlik sığınağı verdi | P48 | P49 |
| `flag_goreme_tunel_kacis` | Aksaray tüneliyle kaçıldı | P48 | P49 |
| `flag_hizir_1` | Hızır izi 1 (misafirperver seçenek) | P01 | P56, P62, P63 |
| `flag_hizir_2` | Hızır izi 2 | P17 | P56, P62, P63 |
| `flag_hizir_3` | Hızır izi 3 | P34 | P56, P62, P63 |
| `flag_hizir_4` | Hızır izi 4 | P56 | P62, P63 |
| `flag_iddia_okundu` | Muhakeme I tamam | P60 | P61 |
| `flag_kadirga_baris` | Hayalet Kadırga barışla geçildi | P19 | P20, P52 |
| `flag_kadirga_dovus` | Hayalet Kadırga dövüşle geçildi | P19 | P20, P52 |
| `flag_kapi_yolu` | Pusula gövdesi alındı; Kapı Yolu açıldı | P40 | P43, P56 |
| `flag_karakas_dusman` | D13: Karakaş düşman | D13, P59 | P61 |
| `flag_karakas_kazanildi` | D13: Karakaş kazanıldı | D13, P59 | Muhakeme, P61, P62 |
| `flag_karakas_tarafsiz` | D13: Karakaş tarafsız | D13, P59 | Muhakeme, P61 |
| `flag_kefalet_ankara` | Kapı Kefil’i parçayı teslim etti (ankara) | P14 | P38, P51 |
| `flag_kefalet_aydin` | Kapı Kefil’i parçayı teslim etti (aydin) | P33 | P38, P54 |
| `flag_kefalet_istanbul` | Kapı Kefil’i parçayı teslim etti (istanbul) | P38 | P55 |
| `flag_kefalet_mersin` | Kapı Kefil’i parçayı teslim etti (mersin) | P27 | P38, P53 |
| `flag_kefalet_samsun` | Kapı Kefil’i parçayı teslim etti (samsun) | P21 | P38, P52 |
| `flag_kefalet_sivas` | Kapı Kefil’i parçayı teslim etti (sivas) | P07 | P38, P50 |
| `flag_kefilsiz_ihbar` | Kefilsiz aile Rıfat’a bildirildi | D04, P10 | P51, P58, q_yanki_kefilsiz_aile |
| `flag_kefilsiz_kefil` | Kefilsiz aileye kefil olundu | D04, P10 | P51, q_yanki_kefilsiz_aile |
| `flag_kefilsiz_siginak` | Kefilsiz aile Ahi loncasına sığındırıldı | D04, P10 | P51, P58, P60, q_yanki_kefilsiz_aile |
| `flag_kerem_af` | D15: Kerem affedildi | D15, P41 | Muhakeme, P61, P62, q_gonul_kerem |
| `flag_kerem_ceza` | D15: Kerem cezalandırıldı | D15, P41 | P61 |
| `flag_kerem_cift_ajan` | D15: Kerem çift ajan | D15, P41 | Muhakeme, P61 |
| `flag_kerem_reddedildi` | Kerem’in teklifi reddedildi | D05, P09 | P41 |
| `flag_kerem_yoldas` | Kerem yoldaş alındı | D05, P09 | P12, P14, P17, P41, q_gonul_kerem |
| `flag_kogus_goruldu` | Efes Büyük Koğuşu görüldü (R6) | P32 | P54, P58, P60, q_uyku_aydin |
| `flag_konsey_bilinen` | Kızıl Mühür Konseyi’nin adı öğrenildi (R4) | P24 | P36, P57 |
| `flag_konsey_dikkat_1` | Ruhsat direnişi: Konsey seni izlemeye aldı | P02 | P24, P36 |
| `flag_kurt_borek` | Kurt böreğe yatıştı | D03, P05 | P14 |
| `flag_kurt_dovus` | Kurt dövüşle alt edildi | D03, P05 | P14 |
| `flag_kurt_koku` | Kurt kapağın kekik kokusunu tanıdı | D03, P05 | P14 |
| `flag_m1_dinledi` | Ocak Gecesi’nde M1 ‘İlk Söz’ dinlendi | P07 | P63 |
| `flag_m2_dinledi` | Ocak Geceleri’nde M2 ‘Uyuyan Kefiller’ dinlendi | P34 | P61, P63 |
| `flag_matteo_itiraf` | Matteo rota haritası günahını kendi isteğiyle itiraf etti | P29 | Muhakeme, P37, P54, q_gonul_matteo |
| `flag_matteo_kefil_emine` | D08: Emine kefil oldu | D08, P37 | P38, P55 |
| `flag_matteo_kefil_evet` | D08: Matteo’ya kefil olundu | D08, P37 | D11, Muhakeme, P38, P39, P42, P55, P59, q_gonul_matteo, q_kefalet_istanbul |
| `flag_matteo_kefil_hayir` | D08: Matteo’ya kefil olunmadı | D08, P37 | P42, P57 |
| `flag_mezat_altin` | Pusula gövdesi altınla alındı | P40 | P59 |
| `flag_mezat_harita` | Pusula gövdesi harita takasıyla alındı | P40 | P59 |
| `flag_mezat_nuri` | Pusula gövdesi Nuri’nin ağıyla alındı | P40 | P42, P55, P59 |
| `flag_muhakeme_acildi` | Büyük Muhakeme toplandı | P57 | P58, P60 |
| `flag_muhakeme_tamam` | Muhakeme II tamam | P61 | P62 |
| `flag_murad_affet` | D12: Murad affedildi | D12, P44 | Muhakeme, P56, P61, P62 |
| `flag_murad_ceza` | D12: Murad cezalandırıldı | D12, P44 | P56, P61 |
| `flag_murad_sart` | D12: şartlı af | D12, P44 | Muhakeme, P56, P61 |
| `flag_nare_gordu` | Nare’nin odası görüldü | q_uyku_istanbul | Muhakeme, P61 |
| `flag_nuri_taraf_ahit` | Nuri Ahit tarafını seçti | P55 | Muhakeme, P57, P59, P61 |
| `flag_nuri_taraf_konsey` | Nuri Konsey tarafında kaldı | P55 | P57, P59, P61 |
| `flag_nusret_kayit_acti` | Nusret yatak kayıtlarını açtı | P54 | Muhakeme, P57, P58, P60, P61 |
| `flag_oy_ankara` | K8 oyu: ankara Kefil’i Muhakeme talebine ‘evet’ dedi | P51 | P56, P57, P62, P63 |
| `flag_oy_aydin` | K8 oyu: aydin Kefil’i Muhakeme talebine ‘evet’ dedi | P54 | P56, P57, P62, P63 |
| `flag_oy_istanbul` | K8 oyu: istanbul Kefil’i Muhakeme talebine ‘evet’ dedi | P55 | P56, P57, P62, P63 |
| `flag_oy_mersin` | K8 oyu: mersin Kefil’i Muhakeme talebine ‘evet’ dedi | P53 | P56, P57, P62, P63 |
| `flag_oy_samsun` | K8 oyu: samsun Kefil’i Muhakeme talebine ‘evet’ dedi | P52 | P56, P57, P62, P63 |
| `flag_oy_sivas` | K8 oyu: sivas Kefil’i Muhakeme talebine ‘evet’ dedi | P50 | P56, P57, P62, P63 |
| `flag_pusula_onarildi` | Kefil Pusulası onarıldı | P49 | P50 |
| `flag_qk_ankara` | q_kefalet_ankara tamamlandı (Kefil güveni) | q_kefalet_ankara | P51 |
| `flag_qk_aydin` | q_kefalet_aydin tamamlandı (Kefil güveni) | q_kefalet_aydin | P54 |
| `flag_qk_istanbul` | q_kefalet_istanbul tamamlandı (Kefil güveni) | q_kefalet_istanbul | P55 |
| `flag_qk_mersin` | q_kefalet_mersin tamamlandı (Kefil güveni) | q_kefalet_mersin | P53 |
| `flag_qk_samsun` | q_kefalet_samsun tamamlandı (Kefil güveni) | q_kefalet_samsun | P52 |
| `flag_qk_sivas` | q_kefalet_sivas tamamlandı (Kefil güveni) | q_kefalet_sivas | P50 |
| `flag_rehine_ateskes` | D11: Matteo kefaletli ateşkes | D11, P42 | P48, P57, P59, P62 |
| `flag_rehine_kisi_defne` | P42 rehinesi: defne | P42 | P44, P48, P57 |
| `flag_rehine_kisi_eleni` | P42 rehinesi: eleni | P42 | P44, P48, P57 |
| `flag_rehine_kisi_hagop` | P42 rehinesi: hagop | P42 | P44, P48, P57 |
| `flag_rehine_kisi_matteo` | P42 rehinesi: matteo | P42 | P44, P48, P57 |
| `flag_rehine_kisi_zeynep` | P42 rehinesi: zeynep | P42 | P44, P48, P57 |
| `flag_rehine_sahte` | D11: sahte parça | D11, P42 | P48, P57 |
| `flag_rehine_tam` | D11: tam teslim | D11, P42 | P48, P57 |
| `flag_ruhsat_direnis` | Ruhsat reddedildi | D02, P02 | P08, P50 |
| `flag_ruhsat_hagop_kefil` | Hagop ruhsatın kefili oldu (ak damga) | D02, P02 | P08, P50, P58, P60, q_kefalet_sivas |
| `flag_ruhsat_ode` | Han ruhsat harcı ödendi | D02, P02 | P08, P50 |
| `flag_sahmaran_oldur` | D07: muhafız öldürüldü | D07, P25 | P27, P53, q_kefalet_mersin |
| `flag_sahmaran_panzehir` | D07: muhafız şifa iksiriyle yatıştırıldı | D07, P25 | P27, P53 |
| `flag_sahmaran_soz` | D07: mağara sırrı için söz verildi | D07, P25 | P27, P53, q_kefalet_mersin |
| `flag_sahte_parca_hazir` | Sahte parça kalıbı hazır | q_side_sahte_parca | D11, P42 |
| `flag_selma_tanik` | Selma Muhakeme tanığı | sq_gece_sifasi | Muhakeme, P58, P60 |
| `flag_sofra_plani` | Kefil Sofrası planı kuruldu | P47 | P56 |
| `flag_sofra_yapildi` | Kefil Sofrası yapıldı | P56 | Muhakeme, P61 |
| `flag_son_a` | D14: Altı Ahit | D14, P62 | P63 |
| `flag_son_b` | D14: Altın Kervan | D14, P62 | P63 |
| `flag_son_c` | D14: Uyuyan Bekçi | D14, P62 | P63 |
| `flag_son_c2` | D14: Murad’ın Fedası (C alt sonu) | P62 | P63 |
| `flag_son_d` | D14: Üç Gün Kanunu (gizli) | D14, P62 | P63 |
| `flag_tanik_ali` | Yörük Ali tanık | q_uyku_mersin | Muhakeme, P53, P58, P60 |
| `flag_tanik_ayse` | Ayşe tanık | q_uyku_aydin | Muhakeme, P54, P58, P60 |
| `flag_tanik_cemil` | Cemil tanık | q_uyku_samsun | Muhakeme, P58, P60 |
| `flag_tanik_kefilsiz` | Kefilsiz aile tanık | q_yanki_kefilsiz_aile | Muhakeme, P58, P60 |
| `flag_tanik_sedef` | Sedef’in annesi tanık | q_uyku_sivas | Muhakeme, P58, P60 |
| `flag_taniklar_toplandi` | Tanıklar toplandı | P58 | P60 |
| `flag_tas_bekci_dovus` | Taş Bekçi devrildi | P43 | P44 |
| `flag_tas_bekci_onar` | Taş Bekçi’nin kaidesi onarıldı | P43 | P44 |
| `flag_ustalik_ahsap` | Ustalık zinciri tamamlandı: ahsap | q_ustalik_ahsap | P63 |
| `flag_ustalik_baharat` | Ustalık zinciri tamamlandı: baharat | q_ustalik_baharat | P47, P63 |
| `flag_ustalik_cam` | Ustalık zinciri tamamlandı: cam | q_ustalik_cam | P63 |
| `flag_ustalik_demir` | Ustalık zinciri tamamlandı: demir | q_ustalik_demir | P63 |
| `flag_ustalik_dokuma` | Ustalık zinciri tamamlandı: dokuma | q_ustalik_dokuma | P63 |
| `flag_ustalik_motif` | Ustalık zinciri tamamlandı: motif | q_ustalik_motif | P55, P63 |
| `flag_yanki_anlasma` | Yankı görevi tamamlandı: anlasma | q_yanki_anlasma | P51 |
| `flag_yanki_galata_ahi` | Yankı görevi tamamlandı: galata_ahi | q_yanki_galata_ahi | P60 |
| `flag_yanki_galata_baris` | Yankı görevi tamamlandı: galata_baris | q_yanki_galata_baris | P60 |
| `flag_yanki_galata_venedik` | Yankı görevi tamamlandı: galata_venedik | q_yanki_galata_venedik | P60 |
| `flag_yanki_kilic` | Yankı görevi tamamlandı: kilic | q_yanki_kilic | P51 |
| `flag_yanki_kopru` | Yankı görevi tamamlandı: kopru | q_yanki_kopru | P51 |
| `flag_yedi_uyur_cevap` | Yedi Uyurlar anma gecesindeki M2 yalanına cevap verildi | P34 | P54 |
| `flag_yuzuk_teslim` | Çatlak Mühür Yüzüğü teslim edildi | q_side_catlak_muhur | P63 |
| `flag_zumrut_ortak` | D10: geçici ortaklık | D10, P39 | P40, P42, P55, P57, P62, q_uyku_istanbul |
| `flag_zumrut_oyala` | D10: Zümrüt oyalandı | D10, P39 | P40, P42, P55, P57, q_uyku_istanbul |
| `flag_zumrut_red` | D10: ortaklık reddedildi | D10, P39 | P40, P42, P55, P57, q_uyku_istanbul |

<a id="s9"></a>
## 9. Yan görev ağı (42 görev, 8 tip)

> **İstenen:** “*yan görevlerle bağlantılı yahut bazen değil*”. Bu bölüm tam olarak bunu kurar: yan görevlerin bir kısmı ana hikâyenin *tanıkları ve bedelleridir* (bağlı), bir kısmı onu *zenginleştirir* (çevrel), bir kısmı *yalnızca dünyayı yaşatır* (serbest). **Hiçbir yan görev ana hikâyeyi kilitlemez.** Ama bazıları bir *sonu* “güçlü”leştirir ya da Muhakeme’de bir *tanık* olur — yani oyuncu yan görevleri yaparak hikâyeyi *daha fazla kazanır*, yapmayarak *daha az kazanır*, ama asla *kaybetmez*.

### 9.1 Üç bağlılık düzeyi

| Düzey | Tipler | Ana hikâyeyle ilişkisi | Doğrulama |
|---|---|---|---|
| **Bağlı** | A Kefalet · B Uyku · C Yankı · E Gönül · F Köprü | Bir Perde’nin *okuduğu* bayrağı üretir (oy, tanık, ak damga, sahte parça, ilişki bayrağı); sonda ya da Muhakeme’de **geri döner** | V06, V28, V29 |
| **Çevrel** | D Ustalık · K Kanon | Ana hikâyeye dokunur (eşya, beceri, ipucu) ama onu *gerektirmez*; zanaat yolculuğunu hikâyeye dikiş atar | V28 |
| **Serbest** | G Sıcak | Hikâyeden bağımsızdır; **bilinçli** olarak bağsızdır: gerilimi düşürür, dünyayı yaşatır | V29’dan muaf |

**Neden üç düzey?** (1) *Her şeyi bağlarsan* yan görev “ana görevin parçası” olur ve oyuncu seçme özgürlüğünü kaybeder. (2) *Hiçbirini bağlamazsan* yan görev “oyalayıcı” olur ve hikâyenin tanıkları kaybolur. (3) Üç düzey, oyuncuya **“bu görev önemli mi?”** sorusunun cevabını *dürüstçe* verir: önemli olanlar *Defter’de* ana Perde’ye bağlı gösterilir (§14.4 “Bağlı” rozeti), serbest olanlar gösterilmez.

### 9.2 Sekiz tip

| Tip | Açıklama | Adet |
|---|---|---|
| K | Kanon — projede mevcut yan görev [P] | 5 |
| A | Kefalet — Kefil’in güvenini kazan (oy şartı) | 6 |
| B | Uyku — uyuyanın yakınları (Muhakeme tanığı) | 5 |
| C | Yankı — kalıcı kararın sonrası | 8 |
| D | Ustalık — zanaat ustalık zinciri (Karum hafızası) | 6 |
| E | Gönül — yoldaş/ilişki kolu | 6 |
| F | Köprü — ana hikâyeyi yan göreve bağlayan eşya/yadigâr | 2 |
| G | Sıcak — gerilim düşüren günlük yaşam | 4 |
|  | **Toplam** | 42 |

| Tip | İşlevi | Bayrak/ödül mantığı | Muhakeme/son ilişkisi |
|---|---|---|---|
| **K Kanon** (5) | Projede *zaten var*; kitap onları hikâyeye **bağlar** (ödüller aynen [P]) | `sq_*` kimlikleri korunur; ödül akçe/eşya/özellik aynen | İkisi Muhakeme tanığıdır (Selma, düğün konukları) |
| **A Kefalet** (6) | *Kefil’in güvenini kazan*; her Kefil için bir görev | Tamamlanınca `flag_qk_<bölge>` | **Oy şartı:** `flag_oy_<bölge>` ancak `flag_qk_<bölge>` varsa verilir; iki *ihanet* istisnası: Bekir’in defterini Rüstem’e **satmak** Samsun oyunu, Şahmaran Muhafızı’nı **öldürmek** Mersin oyunu kaybettirir |
| **B Uyku** (5) | Uyuyanın yakınları; “hastalık yalanı”nı kişiselleştirir | `flag_tanik_*` (Muhakeme tanığı) | Her biri W’ye **+1** katar; Nare’nin odası P61 sahnesini de güçlendirir (§11.3) |
| **C Yankı** (8) | *Kalıcı kararın sonrası* (D01, D04, D06, D09) | `flag_yanki_*` / `flag_delil_*` | Kararın *bedelini* sürdürür: kopru→Ahi ilişkisi, anlaşma→Rüstem’in dikkati, kılıç→Karakaş’ın avı |
| **D Ustalık** (6) | Zanaat ustalık zinciri; **Karum hafızası** (kitabın tarihî tonu) | `flag_ustalik_*` | Kapı kilitlerinin *mantığını* öğretir; Murad’ın çorbası tarifi (P47, P56) buradan gelir |
| **E Gönül** (6) | Yoldaş/ilişki kolu (§10) | `flag_gonul_*` | Evlilik adaylığı yolu; Defne’nin ve Matteo’nun P45/P37 sahneleri |
| **F Köprü** (2) | *Eşya ya da yadigâr* ana hikâyeyi yan göreve bağlar | `flag_sahte_parca_hazir`, `flag_yuzuk_teslim` | **Sahte parça** (P42’de D11 “sahte” seçeneğini açar) |
| **G Sıcak** (4) | Gerilim düşürür: keçi, incir, boya, hamsi | Bayrak yok; tarif/yiyecek ödülü | Yok (bilinçli) |

> **Tasarım hesabı.** 42 yan görev / 63 Perde ≈ Perde başına **0,67 görev**; ilk Kısım’da (K1) 8 teklif, sonrasında Kısım başına 4–7 teklif açılır (aşağıdaki tablo). Görevler NPC *teklifiyle* gelir ve oyuncu kabul etmedikçe günlüğe girmez; **günlük sınırı [Ö]: aynı anda en fazla 8 kabul edilmiş yan görev** (5 kanon görev dâhil). Reddedilen/ertelenen görev **kaybolmaz**; NPC bir sonraki ziyarette yeniden teklif eder (E-04: “sonra” gerçekten bekler). Yan görevler **isteğe bağlıdır**: günlük 25 dk’lık oyuncu ana yola odaklanır, **hevesli** (günde 3 oturum) oyuncu çoğunu yapar (§12.4).

### 9.3 Yan görev modeli (E-05’in çözümü)

**Sorun [P]:** Kodda görev modeli *yalnız “getir”* (eşya ver → ödül). DUNYA-HIKAYE §5 ise **altı canlı görev tipi** vaat eder; kodlanamadığı için bu altı tip bugün oyunda yoktur (E-05).

**Eşleme [Ö]:** Kitabın sekiz tipi, DUNYA-HIKAYE’nin altı tipini şöyle karşılar:

| DUNYA-HIKAYE §5 tipi | Kitaptaki karşılığı | Kodlama (`requirement`) |
|---|---|---|
| 1 Araştırma ve soruşturma | **B Uyku** (tanık toplama), **A Kefalet** (Ahi’nin üç sorusu) | `talk_npc` zinciri + `give_item_to_npc` |
| 2 Kalıcı karar görevleri | **C Yankı** (D01, D04, D06, D09 sonrası) | `flag` koşullu açılış; `permanent_choice` türü VERI-SEMALARI §7’de tanımlıdır (kodda uygulanmamış) |
| 3 Eşya-tetiklemeli sürpriz | **F Köprü** (Çatlak Mühür Yüzüğü, sahte parça) | `item_triggered` (VERI-SEMALARI §7’de tanımlı; kodda uygulanmamış) |
| 4 Yolculuk ve emanet (belirli gün içinde) | **A Kefalet** (Fener Yağı), **B Uyku** (Kaya Kardeşin Yaylası) | `travel_to` + yeni **`wait_days`** (n simüle gün) |
| 5 Zanaat ustalık imtihanları | **D Ustalık** | `give_item_to_npc` (+ `minSkill` ön koşulu) |
| 6 İlişki ve düğün görevleri | **E Gönül** | `talk_npc` + ilişki eşiği (30/60/90) |

**K Kanon** görevleri DUNYA-HIKAYE’nin “teslim” (getir) görevleridir: kodda zaten vardır ve **olduğu gibi korunur**; kitap onları yalnızca hikâyeye *bağlar*.

**Gerekli motor işi (§14.2.4):** kodda yalnız “getir” modeli olduğundan, **önce VERI-SEMALARI §7’deki aşamalı görev motoru uygulanmalıdır** (aşamalar, `requirement` türleri, `setWorldFlags`); kitabın o şemaya eklediği alanlar ise **yalnız dört tanedir**: (1) `type: "npc_offered"` — görev NPC diyaloğunda teklif edilir; (2) `prerequisites.storyPerde` — hangi Perde’den sonra açıldığı; (3) `prerequisites.minRelationship` / `minSkill` / `requiresFlags[]` — hâlihazırda diyalog koşullarında olan ölçütlerin görev öncülüne taşınması; (4) `requirement.type: "wait_days"` — yalnız iki görevde kullanılır (`q_kefalet_aydin`, `q_uyku_mersin`).

**Örnek (dikey dilim, `data/quests_vs.json`):** `q_uyku_sivas` — Defne’yle konuş, sonra 2 şifa iksiri + Hatice ile diyalog → `flag_tanik_sedef` + `reputation npc_hatice +20` + `alignment wisdom +8`. İki diyalog (`dlg_q_uyku_sivas_defne` 101 sözcük, `dlg_q_uyku_sivas_hatice` 171 sözcük) toplam ≈ **272 sözcüktür**; bu, 42 görev için ≈ **11–12 bin sözcüklük** bir yan görev metin bütçesi demektir (42 × 272 ≈ 11,4 bin; [Ö tahmin], §12.2).

#### Yan görev tekliflerinin Kısımlara dağılımı

| Kısım | Perde | K | A | B | C | D | E | F | G | Toplam |
|---|---|---|---|---|---|---|---|---|---|---|
| K1 Zemheri | P01–P07 | 3 | 1 | 1 |  | 1 |  | 2 |  | **8** |
| K2 Hıdırellez | P08–P14 | 1 | 1 |  | 1 | 1 | 3 |  |  | **7** |
| K3 Yayla Göçü | P15–P21 | 1 | 1 | 1 | 3 | 1 | 1 |  | 1 | **9** |
| K4 Bağ Bozumu | P22–P28 |  | 1 | 1 | 1 | 1 |  |  | 2 | **6** |
| K5 Ocak Geceleri | P29–P35 |  | 1 | 1 |  | 1 | 2 |  |  | **5** |
| K6 Kapalıçarşı | P36–P42 |  | 1 | 1 | 3 | 1 |  |  | 1 | **7** |
| K7 Dönüş | P43–P49 |  |  |  |  |  |  |  |  | **0** |
| K8 Altı Kefil | P50–P56 |  |  |  |  |  |  |  |  | **0** |
| K9 Büyük Muhakeme | P57–P63 |  |  |  |  |  |  |  |  | **0** |
| **Toplam** |  | **5** | **6** | **5** | **8** | **6** | **6** | **2** | **4** | **42** |

### 9.4 Tüm yan görevler (42)

*Alanlar: kimlik · tip · başlık · veren NPC · bölge · hangi Perde’de açılır · bağlı ana Perde’ler · özet · ödül. (Ödüller 5 kanon görevde [P], yeni 37’sinde [Ö].)*

| Kimlik | Tip | Başlık | Veren | Bölge | Açılır | Ana bağ | Özet | Ödül |
|---|---|---|---|---|---|---|---|---|
| `sq_oltu_muhur` | K | Çatlak Oltu Taşındaki Yazıt | Şifacı Defne | Sivas | P03 | P03, P06 | 1 Oltu Taşı → Defne yazıtı buharla çözer: tek kelime ‘RIZA’ (Mühür Kanunu 1’in ilk ipucu). Kod: 240 akçe, ahilik 70 XP, Hikmet+10, item_talisman_nazar. | 240 akçe · Nazar Tılsımı · +10 Hikmet |
| `sq_kervan_tekeri` | K | Kırık Kervan Tekerleği | Hancı Hagop | Sivas | P02 | P02, P06 | 3 çam odunu → genç tüccarın tekerleği onarılır; tüccar Matteo’nun adamı çıkar ve Hagop’u Matteo’yla ilk kez ‘aynı kâğıt’ üstünde anar. | 190 akçe · Hızlı İksir · +10 Merhamet |
| `sq_gece_sifasi` | K | Bozkır Şifa Kürü | Sofçu Selma | İç Anadolu | P08 | P11, P32, P58 | 3 dağ kekiği → Selma’nın kürü; babası uykuda olduğu gerçeği Perde 11’de açılır, kür onu uyandırmaz ama bedeni korur. Muhakeme tanığı. | 210 akçe · Şifa İksiri · +8 Hikmet |
| `sq_ilan_demir` | K | Karadeniz Tersane Çivisi | Yaylalı Zeynep | Karadeniz | P15 | P16, P18 | 5 demir cevheri → tersane çivisi; ilan tahtasındaki kefilsiz ilanlarının yerine ‘tersane işçi alımı’ ilanı asılır; Zeynep’in veda notu. | 280 akçe · Tunç Zırh · +8 Kurnazlık |
| `sq_dugun_hazirligi` | K | Anadolu Düğün Şenliği Çeyizi | Dursun Usta | Sivas | P04 | P04, P58, P63 | 2 sıcak Sivas böreği → Dursun’un kızının düğünü; düğün konukları Muhakeme salonunda bir ‘iyilik tanığı’ listesi olarak geri döner. | 300 akçe · tüm ilişkiler +15 · +12 Merhamet |
| `q_kefalet_sivas` | A | Hagop’un Eski Borcu | Hancı Hagop | Sivas | P07 | P07, P50 | Hagop Kara Kış’ta hanı açık tutmak için Konsey’den borç aldı; faizi ‘kefalet’tir. Borcu kapatırsan oy kesinleşir. | Hagop oyu güvencesi · +ak damga yükü yok |
| `q_kefalet_ankara` | A | Üç Soru, Üç Düğüm | Ahi Baba Süleyman | İç Anadolu | P08 | P08, P51 | Ahi Baba’nın sınavı: elin (zanaat), belin (rüşvet reddi), dilin (dürüst yanıt). Geçersen Ahi icazeti yolu açılır. | Ahi sınavı bayrağı |
| `q_kefalet_samsun` | A | Fenersiz Gece | Reis Temel | Karadeniz | P15 | P18, P52 | Temel borç kayığına bağlı teknesini kurtarmak ister; hamsi ticaretiyle borcu erit ya da Ahi mahkemesine başvur. | Temel oyu güvencesi |
| `q_kefalet_mersin` | A | Yılanın Sözü | Belkıs | Akdeniz | P24 | P24, P27, P53 | Belkıs’ın sınavı: Rüstem’in casusu mağarayı sorduğunda ‘bilmiyorum’ (yalan) yerine ‘söyleyemem’ (sır) de. Muhafızı öldürdüysen ek koşul: kefilsiz bir aileye bir gece kapını aç. | Belkıs oyu güvencesi |
| `q_kefalet_aydin` | A | Fener Yağı | Kaptan Eleni | Ege | P29 | P33, P54 | Kıyı Feneri’ni 3 simüle gün boyunca yanık tut (yağ, fitil, nöbet): vakit vermek böyle başlar. | Eleni oyu güvencesi |
| `q_kefalet_istanbul` | A | Çözgü ve Atkı | İpekçi Emine | Marmara | P36 | P38, P55 | Emine’nin çıraklık sınavı: kendi hikâyeni anlatan bir motif dokumak (tailoring ≥20). | Emine oyu güvencesi · motif |
| `q_uyku_sivas` | B | Sedef’in Annesi | Şifacı Defne | Sivas | P06 | P06, P32, P58 | Sivas Şifaiyesi’nde Sedef uyuyor; annesi her gün kapının önünde bekler. Mektup oku, şerbet taşı; avucundaki ak damgayı Defne açıklar. | Muhakeme tanığı: Sedef’in annesi |
| `q_uyku_samsun` | B | Cemil’in Feneri | Reis Temel | Karadeniz | P18 | P18, P32, P58 | Balıkçı İsmail uyuyor; oğlu Cemil babasının fenerini yakmaya devam ediyor. Yağ ve fitil götür; Bekir sözleşmesini oku. | Muhakeme tanığı: Cemil |
| `q_uyku_mersin` | B | Kaya Kardeşin Yaylası | Yörük Ali | Akdeniz | P23 | P23, P53, P58 | Ali’nin oğlu yaylada uyuyor; çadırı hâlâ kurulu. Üç gün kanunuyla ağırlanırsın; dördüncü gün Ali, oğlunun kâğıda avucunu bastığı geceyi anlatır. | Muhakeme tanığı: Ali |
| `q_uyku_aydin` | B | Hasan’ın Yatağı | Zeytinci Ayşe | Ege | P31 | P31, P32, P54, P63 | Ayşe kocası Hasan’ın başucunda incir reçeli bırakır; ‘hastalık’ sözü yıkılınca öfkesini sana mı Nusret’e mi yönelteceğini seçersin. | Muhakeme tanığı: Ayşe |
| `q_uyku_istanbul` | B | Nare’nin Odası | Zümrüt Hatun | Marmara | P39 | P39, P46, P61 | Zümrüt seni Mühürhane’nin alt katındaki Nare’nin odasına götürür; ya da gizlice girersin. Nare’nin avucundaki ak damga hiç sönmemiştir. | Nare’nin eli (P61 sahnesi güçlenir) |
| `q_yanki_kopru` | C | Köprünün Çocukları | Boz Ömer | İç Anadolu | P15 | P14, P51, P59 | D01 köprü yolu: köylüler köprüyü her bahar yeniler; Boz Ömer’in adamlarından biri köprü bekçisi olur. | Ahi ilişkisi · Merhamet |
| `q_yanki_anlasma` | C | Bozkırın Gümrüğü | Boz Ömer | İç Anadolu | P15 | P14, P51, P59 | D01 anlaşma yolu: Kurtlar geçitte ‘kefilsiz gümrüğü’ alır; ilk ay parlak kâr, ikinci ay Rüstem’in dikkati. | Pazar +bonus uzatma · Kurnazlık |
| `q_yanki_kilic` | C | Kurtların Öfkesi | Boz Ömer | İç Anadolu | P15 | P14, P51, P59 | D01 kılıç yolu: Kurtlar geri çekilir ama intikam planı yapar; Karakaş’ın avı sertleşir. | Savaş bonusu uzatma · Yiğitlik |
| `q_yanki_galata_ahi` | C | Ahi Denizciler | Kaptan Eleni | Ege | P36 | P35, P60 | D09 Ahi–denizci: ilk ortak sefer; Eleni’nin tayfaları Ahi icazetini taşır. | Zanaat bonusu hatırası |
| `q_yanki_galata_venedik` | C | Gölge Limanlar | Yorgo | Ege | P36 | P35, P60 | D09 Venedik: gölge limanların vergi dışı kârı; Rüstem’in yeni poliçeleri. | Pazar bonusu hatırası |
| `q_yanki_galata_baris` | C | Barış Haritası | Matteo Conti | Marmara | P36 | P35, P60 | D09 barış-harita: Matteo haritayı herkese açar; iki taraf da biraz kaybeder, biraz kazanır. | Dengeli bonus hatırası |
| `q_yanki_kefilsiz_aile` | C | Sığınan Aile | Ahi Baba Süleyman | İç Anadolu | P11 | P10, P51, P58 | D04 sonucu: sığındırdığın ailenin çocuğu Ahi çırağı olur (ya da ihbar edilen aile Muhakeme’de tanık gelir). | Muhakeme tanığı ya da çırak |
| `q_yanki_bekir_defter` | C | Defterin Külü | Reis Temel | Karadeniz | P22 | P21, P52, P60 | D06 sonucu: defter yakıldıysa borçlular nefes alır ama kanıt kalmaz; satıldıysa Rüstem’e geçer; Ahi’ye verildiyse Muhakeme delili. | Delil ya da özgürlük |
| `q_ustalik_demir` | D | Dursun’un Son Sorusu | Dursun Usta | Sivas | P04 | P04, P30 | Üç çekiç zinciri (anahtar → sandık menteşesi → Erciyes Körük Közü Rünü). Erciyes ateş ruhu yatıştırılırsa Gölge Mühür Tılsımı düşer. | Körük Közü Rünü · Gölge Mühür Tılsımı (barışçıl) |
| `q_ustalik_dokuma` | D | Üç Düğüm Deseni | Sofçu Selma | İç Anadolu | P11 | P11, P13 | Selma’nın tiftik desenleri: ‘Ahi düğümü’, ‘han kapısı’, ‘çözgü ve atkı’; Kapı Kilimi’nin motif sırrı. | Kilim motifi · +Tailoring XP |
| `q_ustalik_ahsap` | D | Geçme Usulü | Reis Temel | Karadeniz | P19 | P21 | Çivisiz kayık geçmesi: üç ağaç, üç eklem; pruva kutusunun mantığı. | Geçme motifi · kayık planı |
| `q_ustalik_baharat` | D | Dördüncü Tat | Baharatçı Selin | Akdeniz | P22 | P22, P26, P47 | Selin’in kokusal bilmecesi: tatlı, tuzlu, acı, ve ‘kendi tadın’. Murad’ın çorbasının tarifi sonda açılır. | Murad’ın çorbası tarifi (kapıdaki sofra yemeği) |
| `q_ustalik_cam` | D | Fener Camının Sırrı | Kaptan Eleni | Ege | P29 | P33 | Kum, kül, ısı: lens döküm ustalığı. ‘Cam, vakti tutar’ ilkesi. | Fener lens motifi |
| `q_ustalik_motif` | D | Altı Motif | İpekçi Emine | Marmara | P36 | P38, P55 | Emine altı motifi ezberletir: Söz, Emek, Rıza, Sır, Vakit, Kefalet; Altı Ahit Kilimi’nin ön çalışması. | Altı motif seti |
| `q_gonul_defne` | E | Kekik Kokusu | Şifacı Defne | Sivas | P12 | P12, P31, P45 | Defne’yle ortak şifa seferleri; sır ve güven eşiği (P45’te çözülür). | Evlilik adaylığı yolu |
| `q_gonul_matteo` | E | Defterdeki Satır | Matteo Conti | Ege | P29 | P29, P37 | Matteo’nun borç defteri: kendi günahını kendin yazdır; itiraf bayrağına göre ton değişir. | Evlilik adaylığı yolu |
| `q_gonul_eleni` | E | Fener Bekçisi | Kaptan Eleni | Ege | P29 | P29, P30, P54 | Eleni’nin özgürlük–koruma ikilemi: kendi kefalet yükünü paylaşmak. | Evlilik adaylığı yolu |
| `q_gonul_zeynep` | E | Peçenin Ardı | Yaylalı Zeynep | Karadeniz | P16 | P16, P20, P56 | Zeynep neden yüzünü açmaz: Ahit’in dördüncü satırı; peçe ancak Kefil Sofrası’ndan sonra inebilir. | Evlilik adaylığı yolu |
| `q_gonul_kerem` | E | Yol Notları | Kerem | İç Anadolu | P12 | P12, P34, P41 | Kerem’in yol notları: kız kardeşi Hümeyra’yı anlatır; sır tutmak onun yükü. | Evlilik adaylığı yolu |
| `q_gonul_mehmet` | E | Rakam ve Sır | Kervancı Mehmet | İç Anadolu | P09 | P09, P12 | Mehmet’in defterinin yazılmayan sayfası: kefilsiz çocukların listesi. | Dostluk · Borç Defteri özeti |
| `q_side_sahte_parca` | F | Dursun’un Taklidi | Dursun Usta | Sivas | P04 | P04, P42 | Dursun ‘taklit dersi’ verir: Parça I’in birebir kalıbını çıkarır. Bu kopya P42’de ‘sahte parça’ seçeneğini açar. | item_sahte_parca (altı adet için ayrı döküm) |
| `q_side_catlak_muhur` | F | Çatlak Mühür Yüzüğü | Şifacı Defne | Sivas | P06 | P06, P08 | Çatlak Mühür Yüzüğü bulunduğunda tetiklenir (VERI-SEMALARI örneği): Ankara’da yüzüğün eski sahibinin kızına teslim; Kızıl mum tarihçesi. | Kızıl mumun tarihçesi · ahilik XP |
| `q_koy_kayip_keci` | G | Kayıp Keçi | Yörük Ali | Akdeniz | P23 | P23 | Yörük çocuğunun kayıp keçisi: üç gün kuralı gereği kimseye soru sorulmadan bulunur. | Süt/peynir |
| `q_incir_yarisi` | G | Aydın İncir Yarışı | Zeytinci Ayşe | Ege | P28 | P28, P31 | Ayşe’nin incir yarışması: kocası yokken ilk kez gülümser. | İncir reçeli |
| `q_ipek_boyasi` | G | İpek Boyası | İpekçi Emine | Marmara | P36 | P36 | Emine’nin kök boya denemesi: kekik, ay çiçeği, kök rengi; Kapalıçarşı’da ‘bu renge isim koy’ yarışması. | Boya motifi |
| `q_hamsi_gunu` | G | Hamsi Günü | Reis Temel | Karadeniz | P15 | P15, P17 | Temel’in hamsi şenliği: sofra kurma ve ‘uşağum’ ağzıyla yemek hikâyesi. | Hamsi tarifi |

### 9.5 Yan görev yazım kuralları

1. **Her yan görev ≥1 duyusal ayrıntıyla başlar** (koku, ses, tat): “*Kekik kokusu Sedef’in annesinin elindedir*”.
2. **Her yan görev bir *isim* taşır:** “Selma’nın babası”, “Sedef’in annesi”, “Cemil”, “Hasan”. Soyut “bir hasta” yazılmaz (§17.1).
3. **Yan görev ana Perde’yi *tekrar anlatmaz*;** ana Perde’nin görmediği bir *yüz* gösterir (Hagop’un borcu, Belkıs’ın sırrı, Eleni’nin feneri).
4. **Yan görevin bedeli ana kararla *aynı dilde* olmalı:** ak damga, akçe, vakit (simüle gün), sır. (Görev ödülleri ekonomiyle uyumludur; kanon 5 görevde değişmez.)
5. **Ödül *asla yalnız ödül* değildir:** her yan görev oyuncuya **bir şey bırakır**: tarif (Murad’ın çorbası), motif (Altı Motif), tılsım (Gölge Mühür), kanıt (Gülek defter kopyası), ya da yüz (Cemil’in feneri).
6. **Günlük sınırı:** aynı anda ≤8 *kabul edilmiş* yan görev; fazlası teklif olarak bekler (aşırı yük koruması).

<a id="s10"></a>
## 10. İlişki yayları ve evlilik uyumu

> **İlke:** Bir yoldaşın yayı, ana temanın (*güven garanti edilemez; bedel paylaşılarak verilebilir*) **bir yüzüdür**. Her yoldaş kendi **Yalan**ını taşır ve oyuncu onunla ilişkisini derinleştirdikçe o Yalan, bir **Hakikat**e dönüşür. Böylece romantik/dostluk kolları “ana hikâyeden kopuk eğlence” değil, **temanın altı ayrı sınavıdır**.

### 10.1 Aşama sistemi: “Kalp 30 / 60 / 90”

Kodda ilişki puanı **0–100** arasındadır ve evlilik için `ilişki ≥ 90`, `marriageable`, karşı cinsiyet ve mülkte `unlocksMarriage` gerekir [P]. Kitap bu skalaya **üç adlandırılmış aşama** ekler [Ö]:

| Aşama | Anlamı | Sahnesi |
|---|---|---|
| **Kalp 30** | Güven eşiği: yoldaş seninle *ilk kişisel şeyini* paylaşır | Küçük bir **ortak eylem** (kekik toplamak, fener nöbeti, yol notu) |
| **Kalp 60** | Yalanın çatladığı an: yoldaşın *neden öyle olduğu* görünür | Hikâyenin **kritik Perde’sinde** bir yüzleşme/itiraf |
| **Kalp 90** | Hakikat: yoldaş **bedeli paylaşmayı** seçer | Karara bağlı bir **bağ sahnesi**; evlilik adaylığı yolu açılır |

**Kural (N-3 gereği):** Aşama = **hikâye bayrağı ∧ ilişki eşiği**. Sebebi: kanon `initialRel` değerleri yüksektir (Defne **78**, Matteo **76**, Eleni **72**, Mehmet **62**); salt sayıya bağlı aşama oyunun *ilk saatinde* aşılırdı. Hikâye bu dört kişiyi **“ilk tanışma” değil “yeniden buluşma”** olarak sahneler (ör. P03’te Defne oyuncuyu *tanır*: “Han ocağı kokuyorsun”); aşamayı **bayrak** belirler, sayı yalnızca *tabandır*. İlişkisi düşük başlayanlarda (Zeynep 22, Kerem 10) sayı da gerçekten kazanılmalıdır.

### 10.2 Altı yay — bir bakışta

| Yoldaş | Yalanı | Hakikati | Anahtar Perde | 30 | 60 | 90 | Son |
|---|---|---|---|---|---|---|---|
| Şifacı Defne | Sır saklamak korur. | Sır paylaşılınca yük hafifler. | P03, P09, P31, P45 | Kekik Kokusu (P12) | Zehra’nın adı (P45) | Birlikte sır (flag_defne_barisma + q_gonul_defne) | Evlilik adayı (kadın NPC; erkek oyuncu) |
| Matteo Conti | Bir kez yanlış yapan hep yanlıştır. | Bedelini bilerek yeniden güven. | P28, P29, P37, P42 | Defterdeki Satır (P29) | Kefil olmak (P37) | Ateşkes kefaleti (P42/P57) | Evlilik adayı (erkek NPC; kadın oyuncu) |
| Kaptan Eleni | Özgürlük kimseye bağlanmamaktır. | Özgürlük, bedeli paylaşabilmektir. | P29, P30, P33, P54 | Fener Bekçisi (P30) | Vakit (P33) | Fener ve Koğuş (P54) | Evlilik adayı (kadın NPC; erkek oyuncu) |
| Yaylalı Zeynep | Yüzünü gösteren sözünü bozar. | Yüzünü açmak da bir güvendir. | P16, P17, P20, P56 | Peçenin Ardı (P16) | Ulak itirafı (P20) | Peçe iner (P56 sonrası) | Evlilik adayı (kadın NPC; erkek oyuncu) |
| Kerem | Küçük ihanetler büyük bedelden ucuzdur. | Bedeli paylaşmadan sır tutmak ihanettir. | P08, P09, P17, P29, P41, P61 | Yol Notları (P12) | Gölge’nin yüzü (P41) | Af ya da kopuş (D15) | Evlilik adayı yalnız karşı cins (kodda erkek NPC; kadın oyuncu); Af gerekir |
| Kervancı Mehmet | Rakamlar yalan söylemez. | Yazılmayan sayfa da bir hesaptır. | P09, P14 | Rakam ve Sır (P9) | Borç Defteri (P14) | — | Dost (evlilik adayı değil) |

### 10.3 Yay kartları

**Defne — “Sır saklamak korur” → “Sır paylaşılınca yük hafifler”** *(kadın · evlilik adayı: erkek oyuncu)*
- **Neden bu yay?** Defne, ana sırrın (*Murad yaşıyor*) **taşıyıcısıdır**; oyuncunun öfkesi ona yönelmeden önce P03’te sempatiyle kurulur.
- **Yol:** P03 (kekik buharı; Murad’ın adını anarken sesi kısılır) → P09 (tonik; kekik kokusu eşleşir) → **P12 Kalp 30 “Kekik Kokusu”** (Hıdırellez gece yürüyüşü) → P31 (tonik sandığını *izlemek* ya da *izlememek*) → **P45 Kalp 60 “Zehra’nın adı”** (Zehra onun teyzesidir) → **Kalp 90 “Birlikte sır”** (`flag_defne_barisma` ∧ `q_gonul_defne`).
- **Yanlış hamle:** P31’de sandığı gizlice izlemek güveni çatlatır ama gerçeği erken öğretir — iki yol da *geçerlidir* (bedelleri farklıdır).

**Matteo — “Bir kez yanlış yapan hep yanlıştır” → “Bedelini bilerek yeniden güven”** *(erkek · evlilik adayı: kadın oyuncu)*
- **Yol:** P28 (Rüstem’in düşürdüğü sahte mektup) → **P29 Kalp 30 “Defterdeki Satır”** (yumuşak yaklaşırsan Matteo *gerçek günahını* itiraf eder: `flag_matteo_itiraf`; sert yaklaşırsan susar) → **P37 Kalp 60 “Kefil olmak”** (D08: ≈200 akçe + avucuna ak damga) → **P42/P57 Kalp 90 “Ateşkes kefaleti”** (D11).
- **Yanlış hamle:** P29’da sert olmak yayı kapatmaz; D08 hâlâ açıktır (Emine’ye yönlendirme).
- **Muhakeme:** tanık ağırlığı **+2** (`flag_matteo_kefil_evet`).

**Kaptan Eleni — “Özgürlük kimseye bağlanmamaktır” → “Özgürlük, bedeli paylaşabilmektir”** *(kadın · erkek oyuncu)*
- **Yol:** P29 (fener sönük, “fener vergisi”) → **P30 Kalp 30 “Fener Bekçisi”** (sigortasız filo; tunç külçe — **E-01 yaması burada**) → **P33 Kalp 60 “Vakit”** (lens; *bir kefilin bedeli zamandır*) → **P54 Kalp 90 “Fener ve Koğuş”** (Kostas’ın ve Hasan’ın yatakları ilk kez sayılır).
- **Temel sahne:** Eleni’nin “kimseye bağlanmam” cümlesi P33’te *vakit vermesiyle* yer değiştirir.

**Yaylalı Zeynep — “Yüzünü gösteren sözünü bozar” → “Yüzünü açmak da bir güvendir”** *(kadın · erkek oyuncu)*
- **Yol:** P16 (kemençe; mektup kâğıdının kokusunu tanır, susar) → **P16 Kalp 30 “Peçenin Ardı”** → P17 (şenlik) → **P20 Kalp 60 “Ulak itirafı”** (“*Murad bana yüz açma dedi*”) → **P56 sonrası Kalp 90 “Peçe iner”** (Ahit’in dördüncü satırı *Sır*, peçeyi Kefil Sofrası’na dek tutar).
- **Ayrıntı:** peçe bir *mahremiyet* simgesi değil, Murad’ın emridir; Zeynep’in aşk yayı *“sözünü bozmak”* ile *“yüz açmak”* arasındaki farkı öğrenir.

**Kerem — “Küçük ihanetler büyük bedelden ucuzdur” → “Bedeli paylaşmadan sır tutmak ihanettir”** *(erkek · evlilik adayı: kadın oyuncu; yalnız **Af** ile)*
- **Yol:** P08 (yol notları) → P09 (D05 yoldaş) → **P12 Kalp 30 “Yol Notları”** → P17, P29, P34 (hep önce varan adım; kâğıt eşleşmesi) → **P41 Kalp 60 “Gölge’nin yüzü”** (R9) → **D15 Kalp 90 “Af ya da kopuş”** → P61 (Af verildiyse tanıklık).
- **Kural:** yalnız **Af** (`flag_kerem_af`) evlilik yolunu açar [P veri: “Af gerekir”]. *Ceza* (`flag_kerem_ceza`) yayı kapatır; *çift ajan* arkadaşlığı korur ama romantik yolu açmaz [Ö].

**Kervancı Mehmet — “Rakamlar yalan söylemez” → “Yazılmayan sayfa da bir hesaptır”** *(erkek · yay **dostlukla biter**)*
- **Yol:** **P09 Kalp 30 “Rakam ve Sır”** (defterini açar; altı ay önce Tuz Gölü hanında Murad’ı gördü) → **P14 Kalp 60 “Borç Defteri”** (kefilsiz çocukların listesi).
- **Not:** Mehmet kodda `marriageable: true`’dur ve **kanon dokunulmaz**; kitap ona *romantik yay yazmaz* (§19.2’deki açık karar).

### 10.4 Kefillerle ilişki bütçesi

Altı Kefil’in oyu `q_kefalet_*` görevlerine bağlıdır ve her birinin eşiği **ilişki ≥45**tir (§9.2, Tip A). Başlangıç ilişkileri çok farklı olduğundan *oyuncunun emeği* eşit değildir:

| Kefil | Kapı | Başlangıç ilişki | Kaynak | Eşik | Gerekli artış | Görev | Açılır |
|---|---|---|---|---|---|---|---|
| Hancı Hagop | SÖZ | 48 | [P] kanon | 45 | 0 (eşik üstünde) | `q_kefalet_sivas` | P07 |
| Ahi Baba Süleyman | EMEK | 35 | [P] kanon | 45 | **+10** | `q_kefalet_ankara` | P08 |
| Reis Temel | RIZA | 24 | [P] kanon | 45 | **+21** | `q_kefalet_samsun` | P15 |
| Belkıs | SIR | 10 | [Ö] yeni NPC | 45 | **+35** | `q_kefalet_mersin` | P24 |
| Kaptan Eleni | VAKİT | 72 | [P] kanon | 45 | 0 (eşik üstünde) | `q_kefalet_aydin` | P29 |
| İpekçi Emine | KEFALET | 20 | [P] kanon | 45 | **+25** | `q_kefalet_istanbul` | P36 |

> **Okuma.** Hagop ve Eleni zaten eşiğin üstünde başlar; **Belkıs +35** ile en yüksek *emeği* ister ve hikâyede bunun *karşılığı* da vardır: P23 (Yörük misafirliği), P25 (Şahmaran), P26 (dördüncü tat) ve P27 (kırmızı mum) Perde’lerinde Belkıs’a *yakın* sahneler üretir. Temel (+21) ve Emine (+25) de Kısım içi sahnelerle beslenir. **Bu bütçe, test planında “kefil oy erişilebilirliği” kontrolüdür** (§14.9, LT13).

### 10.5 Evlilik uyumu — denetim

Kanonda **12 evlilik adayı** vardır [P]: Matteo, Mehmet, Defne, Eleni, Dursun, Emine, Temel, Zeynep, Ayşe, Ali, Selin, Selma. Kitap bir de **Kerem**’i ekler (13). Kodda **yalnız karşı cinsiyet** evlenir [P].

| Kontrol | Bulgu | Öneri [Ö] |
|---|---|---|
| **Ayşe’nin kocası Hasan uyuyor** | Kanonda Ayşe `marriageable`; hikâyede kocası var (uykuda) | Hikâye boyunca `marriageable=false` **geçersiz kılma**; Hasan uyanınca da kalıcı kapalı (açık karar §19.2) |
| **Cinsiyet dengesi** | Kitabın yayları: *kadın NPC* 3 (Defne, Eleni, Zeynep) · *erkek NPC* 2 romantik (Matteo, Kerem) + Mehmet (dost) → **erkek oyuncu 3 yay, kadın oyuncu 2 yay** | (a) Mehmet’e romantik yay; ya da (b) Temel/Ali’ye ikincil kısa yay; ya da (c) *aynı cinsiyet* modu (kodda yok; §19.2) |
| **Rehine** | P42’de rehine = en yüksek ilişkili {Defne, Matteo, Eleni, Zeynep}, **cinsiyetten bağımsız** | Hepsi iki cinsiyet için de bir *yoldaştır*; romantik zorunluluk yok |
| **Evlilik erişimi** | `initialRel` 78 olan Defne, `≥90` + mülk ile *hikâyeye girmeden* evlenebilir | Evlilik koşuluna `flag_gonul_<npc>` bayrağı ekle (motor değişikliği; §14.2) |
| **Aşırı hızlı yay** | Zeynep (22) ve Kerem (10) ilişkisi düşük başlar; eşiğe *emekle* ulaşılır | Perde sahneleri +ilişki verir; hediye kaynakları kodda mevcut [P] |

**Açık karar (§19.2):** Cinsiyet dengesi, aynı cinsiyet romantizmi ve Ayşe’nin durumu **kullanıcıya bırakılmıştır**. Kitabın veri paketi *her iki yönde de* çalışır: yayları bayrak tabanlıdır, evlilik kuralı motor tarafında tek satırdır.

### 10.6 Hikâyeye dönüş: ilişkinin *işe yaradığı* yerler

| Nerede | İlişki ne yapar? |
|---|---|
| **P42 Rehine** | En yüksek ilişkili yoldaş *rehin alınır* — emeğin bedeli |
| **P47 Plan** | Matteo’nun sofra bütçesi; Defne’nin tonik stoku; Eleni’nin taşıma sözü |
| **P56 Kefil Sofrası** | Zeynep’in peçesi, Kerem’in tanıklığı |
| **P61 Muhakeme** | Kerem (Af), Matteo, Nuri (taraf), Karakaş (D13) tanık olur |
| **P63 Epilog** | Her yay için `flag_gonul_<npc>` okunur: yay tamamlandıysa yoldaşın epilog karesi *yakın* (aynı kadrajda), tamamlanmadıysa *uzak* (mektup, uzak liman) gösterilir [Ö] |

<a id="s11"></a>
## 11. Sonlar, Büyük Muhakeme ve Hızır

> **İlke:** Oyunun sonu *doğru cevabı bulma* sınavı değil, **bedeli seçme** sahnesidir. Dört sonun hiçbiri “kötü” değildir; her biri temanın (*güven garanti edilemez; bedel paylaşılarak verilebilir*) farklı bir yüzünü ödetir. Oyuncuyu ödüllendiren şey *hangi sonu seçtiği* değil, **o sona hangi hazırlıkla geldiğidir**.

### 11.1 Dört son (A / B / C–C2 / D)

| Son | Ad | Özellik | Kanon bonusu | Fikir | Güçlü biçim şartı | Zayıf biçim | Uyuyanlar | Bedel |
|---|---|---|---|---|---|---|---|---|
| A | Altı Ahit — Özgür Loncalar | Merhamet | Merhamet +%15 zanaat hızı, +10★ (kanon [P]) | Yetki altı Kefil’e dağılır; her bölge kendi sınırlı süreli ahidini kurar; süresiz ahit yasaklanır; Konsey bir danışma kurulu olur. | ≥4 oy bayrağı + Ahi icazeti | Reformlar bir on yılda aşınır; Rüstem’in sigortası kara borsada sürer. | Bir mevsimde kademeli uyanış | Altı bölge her yıl bir Kefil Sofrası düzenler (ritüel yük) |
| B | Altın Kervan İmparatorluğu | Kurnazlık | Kurnazlık +%15 pazar kârı, +10★ (kanon [P]) | Konsey makinesini devralırsın; gönüllü ve ücretli kefil rotasyonu kurulur; refah ve düzen gelir, örtük bedel sürer. | Kurnazlık ≥60 ve (Zümrüt ortaklığı ya da ≤3 oy) | Makine seni yutar: Rüstem’in sigortası senin adına satılır. | Ahit sahipleri uyanır; Zehra yönetilen uykuda kalır | Her mevsim bir kefil rotasyonu seçersin |
| C | Kadim Muhafız — Uyuyan Bekçi | Yiğitlik | Yiğitlik/Hikmet: Savaş +10, Horasan Karaçelik Miğferi, +10★ (kanon [P]) | Bütün bedeli sen alırsın: ahdin kefili olursun ve her Zemheri’de uyursun; diğerleri hemen uyanır. | Yiğitlik ya da Hikmet ≥60 (her zaman seçilebilir); C2 için Murad affı | Tek kişilik bedel: kış uykusu mekaniği (öneri) | Hepsi hemen uyanır | Her kış 7 simüle gün uyku (yalnız hafif mekanik: öneri) |
| C2 | Murad’ın Fedası (C alt sonu) | Merhamet | C ile aynı kanon bonusu | Murad affedildiyse bedelin yarısını o üstlenir; yıllık uyku nöbeti ikiye bölünür. | flag_murad_affet | — | Hepsi hemen uyanır | Kış uykusu yarıya iner |
| D | Üç Gün Kanunu — Açık Yol (gizli) | Hikmet | Kanonda yok [Ö]: Hızır’ın Kıymığı Tılsımı + han bonusu | Mühür kırılmaz ve tutulmaz: han misafirperverliğine dağılır; garanti biter, güven yeniden risk olur. | 6 oy + Hızır izi ≥3 + Kerem affı + Murad affı + Karakaş kazanıldı | — | Bir yılda yavaş uyanış; kimse zorlanmaz | Bedel tek kişide değil, tüm yolcularda: ‘herkes biraz’ |

**Mantık bir bakışta.** Kara Kış ahdi *iki ayrı şeyle* biter: ahdin **şartı** (“bütün aç doyana dek”) P56 **Kefil Sofrası**nda yerine gelir — uyuyanlar kıpırdar; ahdin **biçimi** (süresiz bir kefil sistemi olarak *ne olacağı*) P62 **Kadim Mühür**’de seçilir. Dört son, bu ikinci sorunun dört cevabıdır:

| | **A — Altı Ahit** | **B — Altın Kervan** | **C — Kadim Muhafız** | **D — Üç Gün Kanunu** (gizli) |
|---|---|---|---|---|
| **Ana ahit (uyku ekonomisi)** | Altı bölgeye *bölünür*; her biri kendi **süreli** ahdini kurar; süresiz ahit yasaklanır | **Yönetilen rotasyon**: gönüllü ve ücretli kefiller sırayla uyur; sistem sürer ama dönüşümlüdür | Tek **süresiz** ahit; kefil *sensin* (Kadim Mühür) | Ahit **çözülür**; Mühür toza döner; sorumluluk *han misafirperverliğine* dağılır |
| **Uyuyanlar** | Bir mevsimde kademeli uyanış | Ahit sahipleri uyanır; **Zehra yönetilen uykuda kalır** | Hepsi hemen uyanır | Bir yılda, kimse zorlanmadan |
| **Konsey** | Danışma kuruluna iner | **Senin makinen** olur | Etkisizleşir | Yerel hanlara dağılır |
| **Bedel** | Her yıl bir *Kefil Sofrası* (ritüel yük) | Her mevsim kefil rotasyonu **sen seçersin** | Her Zemheri’de 7 simüle gün **sen uyursun** | “Herkes biraz”: garanti yok, güven yine risk |
| **Temanın yüzü** | Bedel **paylaşılır** | Bedel **sigortalanıp tekelleşir** (uyarı) | Bedel **tek kişide** (fedakârlık) | **Garanti biter**; güven yeniden verilir |
| **Kanon seçenek ödülü [P]** | Merhamet +25 · +%15 zanaat hızı · 700 akçe · Ebedî Şifa Özü · +10★ | Kurnazlık +25 · +%15 pazar kârı · 1 000 akçe · Sırma İşlemeli Kaftan · +10★ | Yiğitlik +25 · Savaş +10 · 700 akçe · Horasan Karaçelik Miğferi · +10★ | Kanonda yok **[Ö]**: Hızır’ın Kıymığı Tılsımı + han bonusu |

> **★ uyarısı (E-09).** Kanonda A/B/C sonları **+10★** verir; GDD ise “★ başka yolla kazanılmaz” der. Bu çelişki **kullanıcıya bırakılmış açık karardır** (§19.1): kitap *önerisi* — sonlardan ★ vermek yerine **Miras Mührü unvanı** ve ilk Miras’ta ★ bonusu.

#### Dört sonun kısa anlatısı

- **A — Altı Ahit / Özgür Loncalar** *(Merhamet)*. **Yetki altı kefile dağılır**; her bölge kendi sınırlı süreli ahdini kurar. Hagop’un hanında *üç gün kanunu* yeniden yazılır; Süleyman’ın Ahi icazeti Konsey’in ruhsatının yerine geçer. **Güçlü A:** ≥4 oy + Ahi icazeti: uyuyanlar *bir mevsimde* uyanır; **kırılgan A:** reformlar bir on yılda aşınır, Rüstem’in sigortası kara borsada sürer. *Epilog:* altı bölge her yıl bir Kefil Sofrası düzenler.
- **B — Altın Kervan İmparatorluğu** *(Kurnazlık)*. Konsey’in makinesini devralırsın; refah ve düzen gelir ama **bedel örtüktür**. **Güçlü B:** Kurnazlık ≥60 ve (Zümrüt’le ortaklık ya da ≤3 oy): rotasyon dürüstçe yönetilir; **kırılgan B:** makine seni yutar, Rüstem’in sigortası senin adına satılır. B bir *uyarı sonudur*: temanın “güveni sigortalayan düzen güveni öldürür” cümlesi burada oyuncuya *kendi eliyle* gösterilir.
- **C — Kadim Muhafız / Uyuyan Bekçi** *(Yiğitlik ya da Hikmet)*. Bütün bedeli sen alırsın: ahdin kefili olursun, her Zemheri’de uyursun; diğerleri **hemen** uyanır. C **her zaman seçilebilir** (kimse seni engelleyemez). **C2 Murad’ın Fedası:** Murad affedildiyse (`flag_murad_affet`) nöbeti ikiye bölersiniz — kış uykusu yarıya iner. *Duygu:* fedakârlık, ama temanın *yarısı*: bedel **paylaşılmadığı** için yalnızlık bedeli de vardır.
- **D — Üç Gün Kanunu / Açık Yol** *(Hikmet; gizli)*. Mühür **kırılmaz, tutulmaz**: Bedesten’de toza döner; Hagop tozu toplar ve P63’te Sultan Hanı ocağına taşır. Garanti biter; güven yeniden **risk** olur — ve bu, oyunun *tezidir*. **Şartlar (hepsi):** 6 oy + Hızır izi ≥3 + `flag_kerem_af` + `flag_murad_affet` + `flag_karakas_kazanildi`. Beş şart, oyun boyunca yapılmış **güven eylemlerinin toplamıdır** (kefalet görevleri, misafirlik, af); hiçbiri “gizli” görünmez ama hepsi bir *bedel* ister.

### 11.2 Güçlü / kırılgan biçimler ve arketip simülasyonu

Seçilen sonun **kanon bonusu her zaman verilir** (A/B/C kodda zaten `permanent_choice`). “Güçlü / kırılgan / zayıf” yalnızca **epilog dilimlerini ve kapanış mektubunu** değiştirir — oyuncuyu *cezalandırmaz*; yaptığı hazırlığı *görünür kılar*.

| Biçim | Kural |
|---|---|
| **A güçlü** | ≥4 oy bayrağı **ve** `flag_ahi_icazeti` (= `flag_qk_ankara` ∧ `flag_oy_ankara`) |
| **B güçlü** | Kurnazlık ≥60 **ve** (`flag_zumrut_ortak` **ya da** ≤3 oy) |
| **C güçlü** | Yiğitlik ≥60 **ya da** Hikmet ≥60 (aksi halde *zayıf*; yine seçilebilir) |
| **C2** | `flag_murad_affet` varsa açık |
| **D** | 6 oy ∧ Hızır ≥3 ∧ `flag_kerem_af` ∧ `flag_murad_affet` ∧ `flag_karakas_kazanildi` |

**Arketip simülasyonu (V24–V26).** Yedi “oyuncu tipi” bayrak ve özellik üretimini *yaklaşık* simüle eder; amaç: *her tipin bir sona ulaşabildiğini* (V24), *gizli sonun yalnız tüm şartlarla açıldığını* (V25) ve *her sonun (A/B/C) kendi “doğal” arketipi için güçlü biçimde bitebildiğini, kırılgan/zayıf biçimin de görülebildiğini* (V26) doğrulamaktır. Özellik değerleri **yaklaşıktır**, gerçek oyun dengesi değildir; ayrıca kanonun *karar seçeneği* kazançları (15 / 18 / 20 / 25 puan; bulgu N-8, §2.4.2 ve §14.8) benzetime **dahildir** [P] — bu yüzden Kurnazlık ya da Yiğitlik ≥60 eşiğine ulaşmak “ana hat boyunca tutarlı bir eğilim”le zaten mümkündür:

| Arketip | Oy | Hızır | Muhakeme W | Karar | Yiğ/Hik/Mer/Kur | A | B | C | C2 | D | Seçilen |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Merhametli Usta | 6 | 4 | 26 | Konsey ilkeden mahkûm | Y18/H26/M220/K10 | Güçlü | Kırılgan | Zayıf | Açık | Açık | A |
| Kurnaz Tüccar | 2 | 1 | 6 | Konsey direnir | Y10/H58/M10/K177 | Kırılgan | Güçlü | Zayıf | Kapalı | Kilitli | B |
| Yiğit Muhafız | 2 | 1 | 3 | Konsey direnir | Y173/H42/M16/K18 | Kırılgan | Kırılgan | Güçlü | Kapalı | Kilitli | C |
| Hikmet Âlimi | 5 | 3 | 22 | Konsey ilkeden mahkûm | Y35/H163/M63/K10 | Güçlü | Kırılgan | Güçlü | Kapalı | Kilitli | C |
| Hızır’ın Misafiri (kusursuz yol) | 6 | 4 | 26 | Konsey ilkeden mahkûm | Y18/H79/M169/K10 | Güçlü | Kırılgan | Güçlü | Açık | Açık | D |
| Acele Eden (yan görevsiz) | 0 | 0 | 0 | Konsey direnir | Y132/H22/M16/K69 | Kırılgan | Güçlü | Güçlü | Kapalı | Kilitli | B |
| Yalnız Kurt (yoldaşları reddeder) | 0 | 0 | 0 | Konsey direnir | Y131/H30/M10/K75 | Kırılgan | Güçlü | Güçlü | Kapalı | Kilitli | C |

> **Okuma.** *Merhametli Usta* ve *Hızır’ın Misafiri* D’yi açabilir; *Acele Eden* (yan görevsiz) ve *Yalnız Kurt* (yoldaşları reddeder) **kilitli** kalır: hikâye, yardım edilmeden kazanılan zaferi *kötülemez* ama “Üç Gün”ü onlara **açmaz** — bu, temanın mekanik karşılığıdır.
>
> **Dengeye dair dürüst not.** (1) **A güçlü** yalnız *oy toplayan* arketiplerden (Merhametli, Hikmet, Hızır) çıkar: A’nın gücü *hazırlık*tır. (2) **B güçlü** ise *oy toplamayan* arketiplerden de çıkar (Kurnaz, Acele Eden, Yalnız Kurt: Kurnazlık ≥60 ve ≤3 oy) — çünkü B “az kişiyle, hızlı iş”in doğal sonudur; **bu kasıtlıdır** ve B’nin *uyarı sonu* niteliğiyle uyumludur (güçlü B bile bedeli örtüktür). (3) **C güçlü** en kolay biçimdir (Yiğitlik ya da Hikmet ≥60): fedakârlığın *tek kişide* toplanması, hazırlık istemeyen yoldur — C’nin duygusal bedeli *zayıf/güçlü* ayrımında değil, **tek başınalık**tadır. Kitap bu üçlüyü *dengeli* değil, **tematik olarak anlamlı** tutar; sayısal denge için Faz-2 benzetimi gerekir (§19, risk R-DENGE).

### 11.3 Büyük Muhakeme — yapı ve tanık ağırlığı (W)

**Sahne zinciri (P57–P61).**

| Perde | Ad | İşlev |
|---|---|---|
| **P57** | Muhakeme Çağrısı | Altı oy, Konsey’in **kendi kanununa** göre “Büyük Muhakeme” talebidir; Zümrüt reddedemez |
| **P58** | Tanıkların Sofrası | Kirkor’un hanında tanıklar toplanır (`flag_taniklar_toplandi`); kimin geleceği önceki yan görevlere bağlıdır |
| **P59** | Karakaş’la Gece | Son düşmanla yüzleşme (D13) |
| **P60** | Muhakeme I: İddia | İddia altı başlıkta okunur: zorla rıza · borç tuzakları · yatak bedeli · kefilsiz avı · rehine · örtü hikâyesi |
| **P61** | Muhakeme II: Savunma | Zümrüt Kara Kış’ı anlatır; Murad halka konuşur; Nare’nin eli kıpırdar |

**Gizli ağırlık W.** Her tanık/delil bir **ağırlık** taşır (1–3). Oyuncu *toplam W*’yi görmez; Defter yalnızca “tanık çağrıldı ✓” der. Toplam **en çok 26**dır. Bir tanığın *alternatifi* varsa ağırlığı `max(1, w−1)` olur (Murad’ın alternatifi sabit 2); *olumsuz* bayrak (ör. defteri Rüstem’e satmak) **−1** ekler.

| Tanık | Bayrak | Ağırlık | Kanıtladığı | Alternatif/Olumsuz |
|---|---|---|---|---|
| Gülek defter kopyası | `flag_defter_kopya` | 2 | uyku ekonomisinin kayıtları |  |
| Bekir’in defteri | `flag_bekir_defter_ahi` | 2 | borç tuzağı ve yatak bedeli | `flag_bekir_defter_sat` (−1) |
| Selma | `flag_selma_tanik` | 1 | gece şifası ve yatak bedeli |  |
| Sedef’in annesi | `flag_tanik_sedef` | 1 | Sivas Şifaiyesi’ndeki uyku |  |
| Cemil | `flag_tanik_cemil` | 1 | Bekir sözleşmesi ve ak damga |  |
| Yörük Ali | `flag_tanik_ali` | 1 | Kara Kış’ta hanların açık kapısı |  |
| Ayşe | `flag_tanik_ayse` | 1 | ‘hastalık’ yalanı |  |
| Kefilsiz aile | `flag_tanik_kefilsiz` | 1 | kefilsiz sınıfının oluşumu |  |
| Nusret Efendi | `flag_nusret_kayit_acti` | 2 | Şifaiye kayıtları (iç tanık) |  |
| Kerem | `flag_kerem_af` | 2 | Gölge’nin itirafı | `flag_kerem_cift_ajan` (alt) |
| Murad | `flag_murad_affet` | 3 | Mühürdarlık geçmişi ve ahit hatası | `flag_murad_sart` (alt) |
| Karakaş | `flag_karakas_kazanildi` | 2 | Kara Kış’ta kervan ve kefilsiz avı | `flag_karakas_tarafsiz` (alt) |
| Nare’nin eli (Sofra etkisi) | `flag_sofra_yapildi` | 2 | ahit şartı yerine geliyor |  |
| Nare’nin odası | `flag_nare_gordu` | 1 | Zümrüt’ün gerçek sebebi |  |
| Nuri | `flag_nuri_taraf_ahit` | 1 | Konsey’in dedikodu ağı |  |
| Matteo | `flag_matteo_kefil_evet` | 2 | rota haritası ve kefil bedeli | `flag_matteo_itiraf` (alt) |
| Düğün konukları | `flag_dugun_yapildi` | 1 | iyilik tanıklığı |  |

| Ağırlık ≥ | Karar | Sonuç |
|---|---|---|
| 16 | Konsey ilkeden mahkûm | Konsey meşruiyetini yitirir (halk önünde mahkûm); epilogda uyanışlar törenle anılır |
| 8 | Islah kararı | Konsey meşruiyeti sarsılır; yetkisi kısıtlanır |
| 0 | Konsey direnir | Konsey meşruiyetini korur; epilog notu ‘Muhakeme tartışmalı’, uyanışlar itirazlı geçer |

En yüksek toplam ağırlık: 26.

**W ne işe yarar?** *Yalnızca* P62’nin **bağlamını** (Zümrüt/Nusret’in tavrı, salonun havası, A/B/C’nin ilk paragrafı) ve P63 **epilog notunu** değiştirir. **Seçilebilirliği etkilemez** — W = 0 bile P62’ye götürür; çünkü hikâye “yeterince delil toplamadın, bu yüzden bitiremezsin” demez. Üç basamak **Konsey’in meşruiyetini** belirler (ilkeden mahkûm / ıslah / direnir); **uyanışın hızı ise seçilen sona** bağlıdır (§11.1) — W yalnızca uyanışın *nasıl anıldığını* (tören / itiraz) değiştirir.

> **Muhakeme bir mahkeme sahnesidir, dövüş ya da beceri sınavı değildir.** Oyuncu diyalog seçerek *hangi tanığı ne zaman çağıracağına* karar verir; sahneler tanıkların *yüzünü* gösterir (Cemil’in feneri, Ayşe’nin reçeli, Selma’nın tiftiği). Tanığın gelmemesi bir *kayıp*tır, **kesinleşmiş başarısızlık** değil.

### 11.4 Hızır — dört iz ve gizli son

**Kim?** Yeşil hırkalı, **konuşmayan**, Anadolu halk inancındaki *Hızır/Hıdır* motifinin (misafirin kılığında dolaşan, yoksulu sınayan yardımcı; Hıdırellez) *saygılı* bir yankısıdır [W §4.4]. Kitap Hızır’ı **adlandırmaz**; metinde yalnızca “yeşil hırkalı yolcu” denir. Sahnede *hiçbir mucize yapmaz*; yalnız **izi** (bir börek kırıntısı, bir yeşil iplik, bir ateş başındaki boş yer) kalır. Oyunun mekanik karşılığı **dört bayraktır**:

| İz | Perde | Sahne | Bayrak |
|---|---|---|---|
| **1** | P01 Pusulanın Döndüğü Gece | Hanın köşesinde titreyen yolcuya *börek vermek* | `flag_hizir_1` |
| **2** | P17 Yayla Göçü | Şenlikte *sıraya girmeyen* yolcunun börek beklediğini görmek ve *ona da pay ayırmak* | `flag_hizir_2` |
| **3** | P34 Ocak Geceleri | Yedi Uyurlar anmasında ateş başında *yine oradaki* yolcuya yer açmak | `flag_hizir_3` |
| **4** | P56 Kefil Sofrası | Çorbanın başında *sessizce yer alan* yolcuya çorbadan pay ayırmak | `flag_hizir_4` |

**Kural.** Her iz *misafirperver* seçenekle kazanılır. Dört Perde de ana hatta olduğundan fırsat *kaçmaz*; oyuncu yalnızca *seçimi* kaçırabilir. ≥3 iz **D’nin şartlarından biridir**. Hızır mekaniği **yargı değildir**: izleri kaçıran oyuncu yalnızca *D’yi* kaçırır.

**Neden böyle?** (1) *Hospitality* teması (**Üç Gün Kanunu**) hikâyenin mitolojik hafızasıdır; Hızır *oyuncunun bunu ne zaman yaptığının* tanığıdır. (2) Mucize yok, çünkü **tema mucizeyi reddeder**: güveni *yardım gelsin diye değil, yardım etmek için* veririz. (3) Dört iz *kümülatif* 0 · 56 · 123 · 208,5 simüle saatte gelir (aralar ≈ 56–85 saat) — oyuncu, yolcunun *aynı yolcu* olduğunu fark ettiğinde “unutulmuş küçük iyilik” gerilimi kurulur.

> **Kültürel duyarlılık.** Hızır dinî-halk inancında saygı gören bir figürdür; kitap onu *sözsüz, mucizesiz ve yalnızca misafirlik bağlamında* kullanır. Yine de yayımdan önce **yerel bir kültür okuması** önerilir (§19.3).

### 11.5 Epilog (P63) — bölge dilimleri

P63 **22 Perde bayrağı** (`flag_son_*`, `flag_oy_*`, `flag_dilek_*`, `flag_m1_dinledi`, `flag_m2_dinledi`, `flag_defne_barisma`, `flag_hizir_*`) ile 6 yay bayrağını (`flag_gonul_*`) okur ve şunları sahneler:

| Katman | Kaynak bayrak | Kare |
|---|---|---|
| **Son** | `flag_son_a/b/c/c2/d` | Pusulanın iğnesi, Sultan Hanı’nın kapısı, Büyük Zemheri sofrası (son bilgisine göre) |
| **Bölge dilimleri** | `flag_oy_*` (6) | Her bölge için **hazır** (oy verdi) ya da **hazırlıksız** (vermedi) kare: Sivas hanı, Ankara loncası, Samsun fener, Mersin mağarası, Aydın feneri, İstanbul Bedesten |
| **Dilek ağacı** | `flag_dilek_*` | Ağaçtaki bez parçanın *kimin hangi dilekle* bağladığı |
| **Masallar** | `flag_m1_dinledi`, `flag_m2_dinledi` | İlk Söz ve Uyuyan Kefiller anıları (M1, M2); M3 (Üç Gün Kanunu) P63’te herkese anlatılır |
| **Yoldaşlar** | `flag_gonul_*` | Yay tamamlandıysa yakın kare, değilse uzak (§10.6) |
| **Hızır** | `flag_hizir_*` | Dört iz → ocak başında **boş bir yer**; ≥3 iz → yeşil iplik kâseye düşer |
| **Küçük sözler** | `fs_selma_baba`, `fs_hasan_uyku`, `fs_kostas` meyveleri | Selma’nın babasının, Hasan’ın ve Kostas’ın uyanış ya da uyanamayış karesi (son’a göre) |

**Pusulanın iğnesi** sonda “yedinci kapı”ya döner (DLC kancası, §18).

<a id="s12"></a>
## 12. Tempo, ekonomi ve beceri kapıları

> **Bu bölümün sorusu:** “*Günde 20–30 dakika oynayan biri hikâyeyi gerçekten ≈2 ayda bitirir mi — ve bu sürede hikâye idle oyunu **bastırır mı**, yoksa ona **eşlik mi** eder?*” Cevap sayılarla verilir ve **hepsi `build_story.py` tarafından denetlenir** (V19–V22). Varsayımlar §3’te açıklanmıştır; burada çizelgeler vardır.

### 12.1 Perde çizelgesi (63 satır)

**Kapı mantığı.** *Perde N açılır ⇔ (Perde N−1 tamamlandı) ∧ (önceki Perde’den bu yana ≥ “Boşluk” simüle saat geçti) ∧ (mekanik kapı: eşya / beceri / savaş)*. “Boşluk” **simüle saattir** (N-2: takvim sayacı simüle saniyedir); oyuncu çevrimdışıyken de ilerler (çevrimdışı tavanı 6 sa × 0,60 hız; Altın Mühür 24 sa) ve oyuncu daha çok oynayarak **daha hızlı** ilerler — ama *Perde sayısı kadar boşluktan kısa sürede bitiremez*.

| Parametre | Değer | Nereden |
|---|---|---|
| Toplam hikâye süresi | **236,5 simüle saat** (≈ 9,9 oyun günü) | `tempo_cizelgesi.json` |
| Ortalama Perde aralığı | ≈ 3,8 sa (ilk Kısım daha sık: 0–3,5 sa; sonrası 3,5–4 sa) | V19 |
| Gündelik oyuncu (1 oturum/gün ≈ 25 dk) | **≈ 59 gün** | V20 |
| Düzenli (2 oturum) / Hevesli (3 oturum) | ≈ 31 / ≈ 21 gün | V20 |
| Perde başına okuma | ort. **6,0 dk**, en uzun **8,3 dk** | V21 |

| Perde | Başlık | Kısım | Boşluk (sa) | Kümülatif (sa) | Gün (1 oturum) | Gün (2 oturum) | Gün (3 oturum) | Okuma (dk) |
|---|---|---|---|---|---|---|---|---|
| P01 | Pusulanın Döndüğü Gece | K1 | 0.0 | 0.0 | 0 | 0 | 0 | 5.5 |
| P02 | Mühürlü Zarf | K1 | 1.5 | 1.5 | 1 | 1 | 1 | 5.2 |
| P03 | Gökçepınar’ın Şifalı Mürekkebi | K1 | 2.5 | 4.0 | 1 | 1 | 1 | 4.8 |
| P04 | Anahtarı Kendin Döv | K1 | 3.0 | 7.0 | 2 | 1 | 1 | 4.5 |
| P05 | Bozkır Kurdu ve Demir Sandık | K1 | 3.0 | 10.0 | 3 | 2 | 1 | 5.5 |
| P06 | Kapı Taşı | K1 | 3.5 | 13.5 | 4 | 2 | 2 | 5.2 |
| P07 | Han Gecesi: İlk Söz | K1 | 3.5 | 17.0 | 5 | 3 | 2 | 6.2 |
| P08 | Ankara Kalesi’ne Varış | K2 | 4.0 | 21.0 | 6 | 3 | 2 | 5.2 |
| P09 | Bozkırın Borç Defteri | K2 | 4.0 | 25.0 | 7 | 4 | 3 | 5.5 |
| P10 | Kızıl Ölçü | K2 | 4.0 | 29.0 | 8 | 4 | 3 | 5.5 |
| P11 | Konya Kervan Köprüsü Kerestesi | K2 | 3.5 | 32.5 | 9 | 5 | 3 | 4.8 |
| P12 | Hıdırellez | K2 | 3.5 | 36.0 | 9 | 5 | 4 | 5.5 |
| P13 | Kapı Kilimi | K2 | 4.0 | 40.0 | 10 | 6 | 4 | 5.5 |
| P14 | Bozkır Geçidi | K2 | 4.0 | 44.0 | 11 | 6 | 4 | 6.9 |
| P15 | Samsun Limanı: Sis ve Söylenti | K3 | 4.0 | 48.0 | 12 | 7 | 5 | 5.2 |
| P16 | Yayla Şifacısı | K3 | 4.0 | 52.0 | 13 | 7 | 5 | 4.8 |
| P17 | Yayla Göçü ve Er Meydanı | K3 | 4.0 | 56.0 | 14 | 8 | 5 | 5.5 |
| P18 | Borç Kayıkları | K3 | 3.5 | 59.5 | 15 | 8 | 6 | 5.5 |
| P19 | Sisteki Hayalet Kadırga | K3 | 4.0 | 63.5 | 16 | 9 | 6 | 5.5 |
| P20 | Kadırganın Seyir Defteri | K3 | 4.0 | 67.5 | 17 | 9 | 7 | 5.9 |
| P21 | Pruva Kutusu | K3 | 3.5 | 71.0 | 18 | 10 | 7 | 6.2 |
| P22 | Mersin Limanı: Kokunun Haritası | K4 | 5.0 | 76.0 | 19 | 10 | 7 | 5.2 |
| P23 | Torosların Misafiri | K4 | 4.0 | 80.0 | 20 | 11 | 8 | 5.5 |
| P24 | Kızıl Mühür | K4 | 4.0 | 84.0 | 21 | 12 | 8 | 5.9 |
| P25 | Şahmaran’ın Gözcüsü | K4 | 3.5 | 87.5 | 22 | 12 | 8 | 5.9 |
| P26 | Baharat Şifresi | K4 | 4.0 | 91.5 | 23 | 13 | 9 | 5.5 |
| P27 | Gülek Hanı: Sır | K4 | 4.0 | 95.5 | 24 | 13 | 9 | 6.2 |
| P28 | Bağ Bozumu ve Sahte Mektup | K4 | 3.5 | 99.0 | 25 | 14 | 9 | 5.9 |
| P29 | Aydın Rıhtımı: Kıyı Fenerinin Sırrı | K5 | 4.5 | 103.5 | 26 | 14 | 10 | 6.2 |
| P30 | Donanma Tedariki | K5 | 4.0 | 107.5 | 27 | 15 | 10 | 5.5 |
| P31 | Zeytin Sofrası ve Yarım Sır | K5 | 4.0 | 111.5 | 28 | 15 | 10 | 5.9 |
| P32 | Büyük Koğuş | K5 | 3.5 | 115.0 | 29 | 16 | 11 | 6.9 |
| P33 | Kıyı Feneri Lensi | K5 | 4.0 | 119.0 | 30 | 16 | 11 | 5.9 |
| P34 | Ocak Geceleri: Yedi Uyurlar | K5 | 4.0 | 123.0 | 31 | 17 | 11 | 6.2 |
| P35 | Deniz İttifakı: Galata Loncası | K5 | 3.5 | 126.5 | 32 | 17 | 12 | 6.6 |
| P36 | Galata’ya İniş | K6 | 4.0 | 130.5 | 33 | 18 | 12 | 5.9 |
| P37 | Matteo’nun Kefili | K6 | 4.0 | 134.5 | 34 | 18 | 13 | 5.9 |
| P38 | Bedesten Mahzeninin Gölgesi | K6 | 4.0 | 138.5 | 35 | 19 | 13 | 6.6 |
| P39 | Zümrüt Hatun’un Çayı | K6 | 3.5 | 142.0 | 36 | 19 | 13 | 6.6 |
| P40 | Kapalıçarşı Mezadı | K6 | 4.0 | 146.0 | 37 | 20 | 14 | 6.2 |
| P41 | Gölge’nin Yüzü | K6 | 4.0 | 150.0 | 38 | 20 | 14 | 6.9 |
| P42 | Rehine | K6 | 3.5 | 153.5 | 39 | 21 | 14 | 6.9 |
| P43 | Kapı Yolu: Göreme’nin Altı | K7 | 4.0 | 157.5 | 40 | 21 | 15 | 5.9 |
| P44 | Murad | K7 | 4.0 | 161.5 | 41 | 22 | 15 | 6.9 |
| P45 | Defne’nin Sırrı | K7 | 4.0 | 165.5 | 42 | 22 | 15 | 6.2 |
| P46 | Ahit Metni | K7 | 3.5 | 169.0 | 43 | 23 | 16 | 6.9 |
| P47 | Sofranın Hesabı | K7 | 4.0 | 173.0 | 44 | 23 | 16 | 5.9 |
| P48 | Göreme’de Gece | K7 | 4.0 | 177.0 | 45 | 24 | 16 | 6.6 |
| P49 | Pusula Onarımı | K7 | 3.5 | 180.5 | 46 | 24 | 17 | 6.2 |
| P50 | Han Kanunu | K8 | 4.0 | 184.5 | 47 | 25 | 17 | 6.2 |
| P51 | Ahi Terazisi | K8 | 4.0 | 188.5 | 48 | 25 | 17 | 6.2 |
| P52 | Rıza Kayığı | K8 | 4.0 | 192.5 | 49 | 26 | 18 | 6.2 |
| P53 | Sırrın Sofrası | K8 | 4.0 | 196.5 | 50 | 26 | 18 | 6.2 |
| P54 | Vaktin Feneri | K8 | 4.0 | 200.5 | 51 | 27 | 18 | 6.2 |
| P55 | Kefalet Bedesteni | K8 | 4.0 | 204.5 | 52 | 27 | 19 | 6.2 |
| P56 | Kefil Sofrası | K8 | 4.0 | 208.5 | 53 | 28 | 19 | 7.6 |
| P57 | Muhakeme Çağrısı | K9 | 4.0 | 212.5 | 54 | 28 | 19 | 5.9 |
| P58 | Tanıkların Sofrası | K9 | 4.0 | 216.5 | 55 | 29 | 20 | 6.2 |
| P59 | Karakaş’la Gece | K9 | 4.0 | 220.5 | 56 | 30 | 20 | 6.6 |
| P60 | Muhakeme I: İddia | K9 | 4.0 | 224.5 | 57 | 30 | 21 | 6.9 |
| P61 | Muhakeme II: Savunma | K9 | 4.0 | 228.5 | 58 | 31 | 21 | 7.6 |
| P62 | Kadim Mühür | K9 | 4.0 | 232.5 | 59 | 31 | 21 | 7.6 |
| P63 | Üç Gün: Epilog | K9 | 4.0 | 236.5 | 60 | 32 | 22 | 8.3 |

> **Okuma.** Tablo, “*Gün (1 oturum)*” sütununda her Perde’nin **kaçıncı günde** açıldığını gösterir (üste yuvarlanır; P63 ≈ 59,1 gün sonra → 60). **Hafta sonu oyuncusu** (2 gün × 3 oturum) ≈ 74 günde bitirir; **7/24 açık** oyuncu ≈ 10 günde — ve bu, “1 mevsim = 1 gerçek hafta” varsayımının *yalnız* bu kipte doğru olduğunu gösterir (§3.2).

### 12.2 Metin hacmi ve yazım bütçesi

| Kısım | Sözcük bütçesi (ana) | Okuma (dk) |
|---|---|---|
| K1 Zemheri | 5350 | 37 |
| K2 Hıdırellez | 5650 | 39 |
| K3 Yayla Göçü | 5600 | 39 |
| K4 Bağ Bozumu | 5800 | 40 |
| K5 Ocak Geceleri | 6250 | 43 |
| K6 Kapalıçarşı | 6500 | 45 |
| K7 Dönüş | 6450 | 44 |
| K8 Altı Kefil | 6500 | 45 |
| K9 Büyük Muhakeme | 7100 | 49 |
| **Toplam** | **55200** | **381** |

| Bileşen | Hacim | Not |
|---|---|---|
| **Ana hat** (63 Perde, 9 Kısım) | **55.200 sözcük** (≈ 381 dk okuma) | Perde başına 650–1 200 sözcük, ortalama ≈ 876 [Ö bütçe] |
| **Yan görevler** (42) | ≈ **11–12 bin sözcük** | Örnek `q_uyku_sivas`: 272 sözcük × 42 [Ö tahmin] |
| **Mektuplar / mitler / UI** | ≈ 3–5 bin sözcük | 9 + 2 mektup, 3 mit, eşya/tarif/görev metinleri [Ö tahmin] |
| **Toplam** | **≈ 70 bin sözcük** | Araştırma Raporu §7.5’in ≈ 26 bin “asgari” / ≈ 63 bin “hedef” bütçesinden büyüktür; çünkü bu kitap yan görev ve mektup/mit metnini de sayar |

**Yazım iş yükü [Ö, varsayım].** Tek yazar, günde ≈ 1 200 *revize edilmiş* sözcükle: ana hat ≈ 46 çalışma günü; yan görevler ≈ 10 gün; mektup/mit/UI ≈ 4 gün → ≈ **60 gün**. İki yazarla ≈ 30 gün. Bunlar *kaba* tahminlerdir; benim yazma hızımı değil, **sizin ekibinizin** gerçek hızını ölçüp güncelleyin. **Önerilen sıra:** önce K1 (7 Perde ≈ 5 350 sözcük) → oyun içinde dene → sonra K2…K9 (§15 dikey dilim + §14.10).

### 12.3 Beceri kapıları (altı kilit) — hikâye *beklemez*

Altı Kapı’nın her biri bir **zanaat kilidi** ister (P04, P13, P21, P26, P33, P38). Soru: *beceri yetişmezse hikâye tıkanır mı?* V22 şunu doğrular: tek bir beceriyi **en iyi hızla** (tek beceriye odaklanarak) kapıya yetiştirmek ≤ 2 sa ve ≤ o ana dek geçen sürenin %25’i tutar. Gerçek oyuncu birden çok beceriyi paralel eğittiği için bu **iyimser bir alt sınırdır**; tablo bunu *tıkanıklık riski* değil, *ayar çubuğu* olarak okur.

| Perde | Beceri | Seviye | Tek beceri en-iyi-hız (sa) | O ana dek geçen sim. saat | Oran |
|---|---|---|---|---|---|
| P04 | smithing | 8 | 0.12 | 7.0 | 1.7% |
| P13 | tailoring | 15 | 0.38 | 40.0 | 0.9% |
| P21 | forestry | 20 | 0.59 | 71.0 | 0.8% |
| P26 | cooking | 22 | 0.71 | 91.5 | 0.8% |
| P33 | alchemy | 28 | 1.26 | 119.0 | 1.1% |
| P38 | ahilik | 25 | 0.94 | 138.5 | 0.7% |

Toplam beceri-kapısı yükü (çakışma yok varsayımıyla) ≈ 4.00 sim. saat = hikâye süresinin %1.7’i.

**Toplam beceri-kapısı yükü** ≈ **4,00 sim. saat** = hikâye süresinin **%1,7**’i. Yani hiçbir kilit hikâyeyi *durduracak* büyüklükte değildir; en pahalısı (P33, alchemy 28) 1,26 sa’tir.

**Güvenlik ağı [Ö].** (1) Her kilidin bir **D Ustalık yan görevi** vardır (`q_ustalik_*`): XP *ve* kilidin mantığı birlikte öğretilir; (2) beceri kilidi yetişmezse Perde, oyuncuya “**şu işe yarayan zanaat**” ipucunu Defter’de gösterir; (3) *çözülemezse* Perde **bekler** — ret/sonra semantiği (E-04), hikâye kilitlenmez.

**GDD ↔ kod uyumu.** GDD’deki 16 beceri koda tam girmemiştir (marangoz/duvarcılık, tılsım, avcılık-balıkçılık yok). Kitap bu yüzden **kodda var olan** becerilerle kapı kurar: P21’in kilidi *forestry* (GDD’de marangoz), P38’in kilidi *ahilik* (GDD’de tılsım/kadim ilimler). `alti_kapi.json` her ikisini de tutar (`skill_now` / `skill_gdd`); GDD becerileri kodlanırsa tek alan değişir (§14.2).

### 12.4 Hikâye ve idle oyun: bir günün 25 dakikası

Bir günlük oturum **tek Perde** + **idle oyun**dan oluşur. Modelin özü: *Perde’yi okumak oyuncunun oturumunun yaklaşık dörtte biridir; kalanı üretim, ticaret, yan görev ve yolculuktur.*

| Dilim | Süre (dk) | Ne yapılır |
|---|---|---|
| **Perde** | ≈ 6,0 | 3 sahne okunur, 0–1 karar verilir |
| **Üretim/ticaret** | ≈ 10–12 | Zanaat kuyruğu, pazar, han kartı |
| **Yan görev/yolculuk** | ≈ 5–8 | NPC teklifi, teslim, kısa yolculuk |
| **Defter/ilişki** | ≈ 2–3 | Hediye, günlük, ipucu gözden geçirme |

Bu model, hikâyenin **idle oyunu bastırmadığını** (≈ %26 oturum payı) ve yan görevlerin **ana yolu geciktirmediğini** (Perde kapısı zaman tabanlı olduğu için) gösterir. *Hevesli oyuncu* (3 oturum/gün) yan görevlerin çoğunu yapar; *gündelik oyuncu* ana yola odaklanır ve yan görevleri ertelese de **Muhakeme’de bedelini ödemez**, yalnız *daha az tanık* ile gelir (§11.3).

### 12.5 Ödüller ve ekonomi

Perde ödülleri iki kaynaktan oluşur: **kanon adımlar** (3935 akçe, **aynen korunur**) ve **yeni Perde’ler** (kalan ≈ 2 840 akçe; 46 Perde’ye bölünmüş, ortalama ≈ 62 akçelik küçük ödüller). Toplam ≈ **6 775 akçe** (+ 5 kanon yan görevden 1 220 akçe) ≈ 8 000 akçe — **236 simüle saatte ≈ 34 akçe/sa**. Kanon adımlar bu parayı oyuna *zaten* veriyor; kitabın eklediği *yeni* akçe yalnızca ≈ 2 840’tır ve asıl ödül **eşya, tarif, motif ve ilişkilerdir** (yan görevler §9). Bu miktarın oyun ekonomisine **oranı ölçülmemiştir** (aşağıdaki dürüstlük notuna bakın).

| Kısım | Hikâye akçesi | Yorum |
|---|---|---|
| K1 Zemheri | 715 | Tanıtım ve ilk zanaatlar |
| K2 Hıdırellez | 960 | Ankara pazarı |
| K3 Yayla Göçü | 890 | Karadeniz |
| K4 Bağ Bozumu | 1 020 | Akdeniz |
| K5 Ocak Geceleri | 1 160 | **Orta nokta** — en büyük ödül |
| K6 Kapalıçarşı | 480 | Kayıp kesiti: **bilerek düşük** |
| K7 Dönüş | 200 | **Yas**: ödül değil bağ |
| K8 Altı Kefil | 850 | Toplanma |
| K9 Büyük Muhakeme | 500 | Son (kanon *adım* ödülü 500 akçe; Ebedî Şifa Özü yalnız A seçeneğinin ayrı ödülüdür — N-8) |

> **Katman notu [P].** Bu tablo yalnız **Perde/adım** ödüllerini toplar. Kanonun *karar seçeneği* ödülleri bunlara **eklenir**: D01 180 / 320 / 200, D09 280 / 520 / 360, D14 700 / 1 000 / 700 akçe (seçilen yola göre toplam en az **1 160**, en çok **1 840** akçe; ayrıca özellik kazancı, eşya ve kalıcı bonus — §2.4.2 N-8, §14.8). Ekonomi benzetimi yapılmadığı için bu akçe katmanının dengesi ekibin LT-ekonomi testine bırakılmıştır.
>
> **Tasarım notu.** Ödül eğrisi *duygu eğrisini yansıtır*: K5 (orta nokta) zirve, K6–K7 (kayıp ve yas) dip. Oyuncu “*daha az kazandığı*” bölümlerin **hikâyenin en önemli** bölümleri olduğunu *hisseder*.
>
> **Dürüstlük:** Bu sayıları oyun içi ekonomi simülatörüyle **denemedim**; denge testi (§14.9, LT-ekonomi) ekibe düşer.

### 12.6 Eşya yükü ve yeni eşyalar (E-01 düzeltmesi)

Perde kapıları **tüketilen** eşyalar ister (börek, kekik, şerbet, çam odunu). Toplam yük:

| Eşya | Toplam gereken (hikâye kapıları) |
|---|---|
| `item_sivas_boregi` | 81 |
| `item_dag_kekigi` | 37 |
| `item_ay_serbeti` | 31 |
| `item_cam_odunu` | 25 |
| `item_pot_sifa` | 22 |
| `item_tunc_kulce` | 9 |
| `item_demir_kulce` | 8 |
| `item_demir_cevheri` | 6 |
| `item_buyuk_heybe` | 6 |
| `item_ay_cicegi` | 5 |
| `item_bakir_cevheri` | 4 |
| `item_kapi_anahtari_demir` | 1 |
| `item_kapi_kilimi` | 1 |
| `item_pot_hiz` | 1 |

**Yeni eşyalar ve tarifler** (kodda *olmayan* 13 eşya, 4 tarif):

| Kimlik | Ad (tr) | Tür | Nadirlik | Ticaret | Not |
|---|---|---|---|---|---|
| `item_pusula_kapagi` | Murad’ın Pusula Kapağı | relic | legendary | hayır | Murad'ın kırık pirinç pusula kapağı (içinde iğne, altında Ahit Metni). Başlangıç eşyası; ticaret dışı. |
| `item_pusula_govdesi` | Pusula Gövdesi | relic | legendary | hayır | Pusula gövdesi (P40 mezadı); kapakla birleşince Kapı Yolu açılır. Ticaret dışı. |
| `item_kapi_anahtari_demir` | Sivas Kapısı Demir Anahtarı | relic | rare | hayır | P4: Sivas Kapısı demir anahtarı; tarif ile üretilir. |
| `item_kapi_kilimi` | Kapı Kilimi | relic | rare | hayır | P13: tiftik Kapı Kilimi; tarif ile üretilir. |
| `item_parca_soz` | Mühür Parçası I — Söz | relic | very_rare | hayır | Parça I SÖZ |
| `item_parca_emek` | Mühür Parçası II — Emek | relic | very_rare | hayır | Parça II EMEK |
| `item_parca_riza` | Mühür Parçası III — Rıza | relic | very_rare | hayır | Parça III RIZA |
| `item_parca_sir` | Mühür Parçası IV — Sır | relic | very_rare | hayır | Parça IV SIR |
| `item_parca_vakit` | Mühür Parçası V — Vakit | relic | very_rare | hayır | Parça V VAKİT |
| `item_parca_kefalet` | Mühür Parçası VI — Kefalet | relic | very_rare | hayır | Parça VI KEFALET |
| `item_tunc_kulce` | Tunç Külçe | resource | common | evet (değer 45) | E-01 düzeltmesi: tanımsız kimlik; tarif eklenir. |
| `item_sahte_parca` | Sahte Mühür Parçası | relic | rare | hayır | Dursun'un döktüğü sahte Parça (yalnız q_side_sahte_parca tamamlanırsa). |
| `item_kefil_pusulasi` | Kefil Pusulası | relic | legendary | hayır | P49: onarılmış pusula; altı kefilin avucunu gösterir. Ticaret dışı. |

| Tarif | Ad (tr) | Beceri | Seviye | Süre | Girdiler | Çıktı | XP |
|---|---|---|---|---|---|---|---|
| `rec_kapi_anahtari_demir` | Sivas Kapısı Anahtarı Döv | smithing | 8 | 6 sn | item_demir_kulce×2, item_cam_odunu×1 | `item_kapi_anahtari_demir` | 60 |
| `rec_kapi_kilimi` | Kapı Kilimi Dok | tailoring | 15 | 9 sn | item_buyuk_heybe×1, item_dag_kekigi×4, item_ay_cicegi×2 | `item_kapi_kilimi` | 120 |
| `rec_tunc_kulce` | Tunç Külçe Erit | smithing | 10 | 5 sn | item_tunc_cevheri×2, item_cam_odunu×1 | `item_tunc_kulce` | 40 |
| `rec_sahte_parca` | Sahte Parça Dök | smithing | 18 | 7.5 sn | item_demir_kulce×2, item_oltu_tasi×1 | `item_sahte_parca` | 110 |

> **E-01 yaması.** `item_tunc_kulce` kodda *tanımsızdır* (hiçbir tarif yok); kanon `st_13_ege_liman` bunu 3 adet ister → **ana zincir tıkanır**. Kitap `item_tunc_kulce` + `rec_tunc_kulce` (smithing 10: 2 tunç cevheri + 1 çam odunu, 40 XP, 5 sn) ekler. **Bu düzeltme olmadan 3 son erişilemez.**

> **Şema notu [P/Ö].** `eklenen_esyalar.json` ve `eklenen_tarifler.json` kanonun yükleyici alanlarıyla yazılmıştır — eşya: `id, nameKey, category, rarity, tier, baseValue, stackable, weight, nonTradable, tags, spriteId`; tarif: `id, nameKey, skill, requiredLevel, baseDurationSec, xpReward, inputs[{itemId,qty}], outputItemId, outputQty` (`ItemDef.fromJson` / `RecipeDef.fromJson`: zorunlu alan eksikse yükleme çöker) — ve **V35** bunu denetler. `baseValue`, süre ve XP değerleri **[Ö]**dür, dengelenmemiştir (ekonomi benzetimi yok); 13 yeni eşya için `ico_*` simgeleri çizilmelidir (yoksa yer tutucu simge). **Bilinen pürüz:** `rec_kapi_kilimi` bir *Büyük Heybe* tüketir (kanonda tiftik/yün hammaddesi yok); isterseniz yeni bir *tiftik* hammaddesi ekleyip tarifi ona bağlayın (+1 eşya, +1 toplama etiketi).

### 12.7 Hız kalibrasyonu (tek sabit)

Tüm süreler **`simSpeed = 1×`** (üretim varsayımı) ile hesaplanmıştır. Derleme varsayılanı 4× ise [P, A-01] aynı 25 dakika ≈ 1,67 simüle saat canlı + 3,6 sa çevrimdışı ≈ **5,3 sa/gün** verir (hikâye ≈ 45 gün). Bu *tek sabit*tir: `tempo_cizelgesi.json` içindeki `h_per_day` değerlerini güncellemek yeter; Perde “Boşluk” değerleri **simüle saat** olduğundan değişmez.

<a id="s13"></a>
## 13. Mantık SSS — “Peki ama neden?” sorularının cevapları

> **Bu bölüm ne için?** İyi bir hikâye *kuralları kendi içinde tutarlı* olandır (Sanderson’un yasaları, §4.1); oyuncu da yazar da “peki ama neden?” diye sorduğunda cevap *yazılı* olmalıdır. Aşağıda hikâyenin en çok soru çekecek 26 noktasının **kısa cevabı**, **mantığı** ve **kitapta nerede** olduğu vardır. Cevapların çoğu **[Ö]** (tasarım kararı); kanondan gelenler **[P]** ile işaretlidir. Bir cevap sana yetersiz geliyorsa §19’a (açık sorular) ekle — *cevabı olmayan soru kitabın en değerli çıktısıdır*.

### 13.1 Murad neden işi tek başına bitirmedi? Neden mektup, neden gelmiyor?

**Kısa:** Bitiremezdi — Parçalar *rızayla* hareket eder (Kanun 1); rıza emirle alınmaz, kazanılır. Gelmiyor, çünkü hem **saklanıyor** hem **bağlı** (§13.6) hem de **kaçıyor**. **Mantık [Ö]:**
1. **Kanun 1:** Murad altı Parçayı altı Kefil’e *kendi rızalarıyla* dağıtmıştı; geri toplamak için altı rızanın yeniden alınması gerekir. *Zorla alınan Parça söner.* Bir kişi altı ayrı güveni *tek bir görüşmede* kuramaz — tema da budur: güveni tek elde toplamak onu öldürür.
2. **Konsey onu ölü sanıyor.** Murad ortaya çıkarsa Konsey ilk hamlesini ona yapar; Zehra’nın uykusu (ve Murad’ın ömrü, §13.6) tehlikeye girer.
3. **Murad’ın hatası kaçıştır** (R12, §5.8): uyarıyı yaptı, dinlenmedi, *Heyet’ten ayrıldı*. Mektupla yönetmek onun *zanaat dili*dir (kuru şefkat) ve kaçışının sürdürülebilir biçimidir. Hikâye bunu ona **suçlama** olarak değil, **düzeltilecek bir kusur** olarak yükler (P44 yüzleşme, P61 savunma).

### 13.2 Kefil Sofrası (P56) ahdi bitirdiyse neden hâlâ Kadim Mühür (P62) gerekiyor? — *şart* ile *biçim*

**Kısa:** İki farklı şey biter: **şart** (ahit metni “bütün aç doyana dek” der) P56’da *yerine gelir*; **biçim** (süresiz bir kefil *sistemi*nin ne olacağı) P62’de *seçilir*. **Mantık [Ö]:**

| | **Ahdin şartı** | **Ahdin biçimi (sistem)** |
|---|---|---|
| Ne? | Kara Kış ahdinin tek şartı: *bütün aç doyana dek* | Heyet’in ahdi **ilkeye** çevirmesi: borç, risk ve sigorta *aynı kefil havuzuna* bağlanmıştır (Kanun 3) |
| Nerede biter? | **P56 Kefil Sofrası:** altı Kefil’in çorbası herkesi doyurur; Kanun 4’ün “*yerine gelir*” yolu: şart tamamlanır → uyuyanlar **kıpırdar** | **P62 Kadim Mühür:** havuzun akıbeti seçilir — A bölünür · B döndürür · C tek kefile bağlar · D çözer (§11.1) |
| Neden ayrı? | Şart *tek ahdin* şartıdır; ama sistemdeki **yüzlerce** ahit (yatak bedelleri, kefilsiz aileler) kendi şartlarıyla ayrı ayrı bağlıdır | Sofra *tek bir ahdi* kapatır; havuzu (Üç Damga Sigortası, §13.7) kapatmak ya da dönüştürmek yeni bir **mühür kararı** ister |

**Neden P56’da *uyanmıyorlar*?** Çünkü uyanış, *hangi sona gidildiğine* bağlıdır (A: bir mevsimde; B: ahit sahipleri uyanır; C: hemen; D: bir yılda). Kefil Sofrası uyuyanların “uyanabilir” olduğunu *gösterir* (kıpırdarlar: Nare’nin eli kıpırdar, P61); P62 bu ihtimale **biçim** verir. Bu ayrım dört sonu *aynı mantıkta* tutar: hiçbiri “ahit hâlâ bitmedi” demez; hepsi “*şart yerine geldi; ya sistem?*” sorusunu cevaplar. **Kitapta:** §5.3 (Kanun 4), §11.1.

### 13.3 Ahit neden süresiz yazıldı? Zümrüt neden onu kendisi bozamıyor?

**Kısa:** Zümrüt *süre yazmayı unuttu* (hata) ve uyarıyı dinlemedi (kibir); bozamıyor, çünkü **süresiz ahit yalnız tam Kadim Mühür’le çözülür** (Kanun 4) ve Konsey’in elindeki **Kızıl Mühür** küçük, geçici bir *taklit*tir. **Mantık [Ö]:** Kızıl Mühür kendi kurallarını (rıza, kefil) taşır ama *süresiz ahdi çözme gücü* yoktur; çözmek için altı değerin altı Parçası (Söz, Emek, Rıza, Sır, Vakit, Kefalet) gerekir. Bu yüzden Zümrüt *Parçaları istemek zorundadır* (Rehine, P42) ve bu yüzden Murad’la ortaklık teklifi (D10) *gerçektir* (§13.23). Hata “kötülük”le değil **kabul edememekle** büyür (§5.4).

### 13.4 Bir şeyi kaçırırsam ya da yanlış seçersem hikâye kilitlenir mi? — telafi ve soft-lock güvenceleri

**Kısa:** **Hayır — kilitlenmez, yalnız sonuç değişir.** Karar felsefesinin beşinci kuralı: *hiçbir karar ana hikâyeyi kilitlemez* (§8.1). Aşağıdaki tablo her kaçırılabilir şeyin **ne kaybettirdiğini** ve **güvencesini** verir.

| Kaçırılan / yanlış gidebilen | Ne olur | Güvence (telafi) | Denetim |
|---|---|---|---|
| **Yan görev** yapılmadı | Muhakeme’de *daha az tanık* (W düşer); epilog bölge dilimi “hazırlıksız” | W = 0 bile P62’ye götürür; tanıksız oyuncu *kötülenmez* (§11.3) | V24–V26 (‘Acele Eden’ arketipi) |
| **Karar** “yanlış” seçildi (örn. geçitte kılıç) | Karakter tepkileri ve bir Perde’nin tonu değişir | **Yankı görevi** (`q_yanki_kilic`, `q_yanki_kopru`, `q_yanki_anlasma`) ve alternatif sahne; **üç kanonik karar aynen** korunur (§8.1) | V13, V24–V26 |
| **Kefil oyu** verilmedi | O Kefil sonraki Perde’lerde “katılmadı”; A *güçlü* biçimi ve D kapanır | P57 oy şartı **aramaz** (kapısı `needs: []`); P62 yine açıktır; oy yalnız *tonu* ve güçlü/kırılgan biçimi belirler | V24–V26, LT13 (§14.9) |
| **Hızır izi** kaçırıldı | Gizli son D kapanır | A/B/C açıktır; dört iz de ana hatta olduğundan fırsat *kaçmaz*, yalnız *seçim* kaçırılır (§11.4) | V25, V31 |
| **Soft-lock: eşya yok** (kanon E-01: `st_13_ege_liman` 3×`item_tunc_kulce`, eşya tanımsız) | Zincir P30’da tıkanır | `item_tunc_kulce` + tarif (`rec_tunc_kulce`, smithing 10) eklenir; P30’un kapısı bu eşyayı ister (§12.6, §14.3) | V03, V16, “sıfırdan bitir” testi (§14.9) |
| **Soft-lock: beceri duvarı** | Hikâye yeteneği beklemeye zorlar | Altı beceri kapısı **toplam ≈ 4,00 sim. saat** (%1,7); zanaat sınavı *çeşnidir, duvar değil* (§12.3) | V22 |
| **Rehine** (P42) | En yakın yoldaş rehin alınır | Aynı Perde’de **takasla geri alınır** (D11: tam teslim / sahte parça / Matteo’nun kefaleti); ölüm yoktur; sonuçlar P48’de farklılaşır (§7.8) | V08, V13 |
| **Oyuncu hiç Kefil ilişkisi kurmadı** | Kefil oyları alınamaz | **C sonu** (Kadim Muhafız) *her zaman seçilebilir*; kimse seni engelleyemez (§11.1) | V24–V26 |
| **Uzun süre dönmedi** | Hikâye “soğur” | Defter “Şimdiye dek” kartı; Han Köşesi özeti (§6.13, §3.4) | UX testi |
| **Eski kayıt** (`currentStoryStepIndex`) | İlerleme kaybolabilir | Göç haritası: 16 kanon adım → 17 Perde, eşleşme tablosu (§14.8) | V14, `migration_map.json` |

**Dürüstlük:** “Yanlış seçeneğin bedeli yoktur” demiyoruz; *kapanmayan kapı* diyoruz. Bedel *yankıdır* — oyuncuyu cezalandırmaz, **yaptığını görünür kılar** (tema: bedel görünürlüğü).

### 13.5 Uyuyanlar yaşlanır mı? Uyanınca ne olur?

**Kısa:** Kefil uykuda **yaşlanmaz** (Kanun 2) — ahdin *kalan süresi kadar* uyur; uyandığında *uyuduğu* yaştadır. **Mantık [Ö]:** bu, “24 yıl uyuyan Nare (17)”nin uyandığında hâlâ 17 olacağı anlamına gelir; Zümrüt’ün *ahdi bitirme* telaşının nedeni de budur — Nare yaşlanmıyor, ama **annesi** yaşlanıyor ve dünya değişiyor. Uyanış biçimi sona bağlıdır (§11.1). Uyuyanlar *konuşmaz*; her biri bir ad, yatak numarası ve bedeldir (§6.4). *Dürüst not:* “yaşlanmama”nın sağlık/aile sonuçları (uyandıklarında ebeveynlerinin ölmüş olması gibi) oyun içinde en çok **P63 epilog karelerinde** gösterilir; uyanış sonrası ayrı bir bölüm yoktur (DLC kancası, §18).

### 13.6 Murad nasıl hâlâ yaşıyor? “Ömrü Zehra’nın uykusuna bağlı” ne demek?

**Kısa [Ö]:** Murad Zehra uyuyacağı gün avucunu onun avucuna basıp **bekçi sözü** verdi: *“Uyanana dek senin bekçin olurum.”* Kanun 1 (rıza) + Kanun 5 (bedel görünürlüğü) birleşir: bekçi sözü, ahdin ağırlığının bir kısmını bekçiye **yükler** — Murad uyumaz ama *tükenir*. **Sonuçları:**
- Murad **Göreme’den uzun süre ayrılamaz** (bağ uzaklıkla ve yoklukla gerilir) → mektup yönetimi *zorunluluk* ve *kaçış* aynı anda.
- Ömrü **Zehra’nın uykusunun süresiyle** orantılıdır: sonlarda (A/B/C/D) Zehra’nın kaderi Murad’ınkini belirler (§6.4, §11.1: B’de “Zehra yönetilen uykuda kalır”).
- **“Ölüm”** tiyatrosu (−3): Murad bekçi sözünü gizlemek ve Konsey’i yanıltmak için *ölü* ilan edilir; Defne ona bakar.

> **Açık nokta (§19.1):** bu mekanizma GDD ve kanonda **yoktur**; *bekçi sözü* kavramı kitabın önerisidir. Beğenmezsen Murad’ın saklanma nedeni yalnız *Konsey’den kaçış* olarak kalabilir; o hâlde “ömrü bağlı” cümlesi ve P44’teki yıpranma betimi çıkarılır.

### 13.7 Üç Damga Sigortası nasıl çalışıyor, neden “kötü”? (Kanun 3’ün sömürüsü)

**Kısa:** *Güvenceyi satan bir uyku havuzudur:* Rüstem **üçüncü damgayı** (kefili) kefil havuzundan sağlar ve **prim** alır; risk gerçekleşirse *havuzdaki biri uyur*. Prim ödeyen para öder; **bedel görünmeden başkasına** — borçsuz bir uykuya — çevrilir. **Mantık [Ö]:**

| Adım | Ne olur | Hangi Kanun işler / çiğnenir |
|---|---|---|
| 1 | Bir ahit için **iki avuç** (alan-veren) yeter ama **üçüncü damga** (kefil) gerekir; kefil bulmak pahalı ve yavaştır | Kanun 3: üç damga |
| 2 | **Üç Damga Sigortası** üçüncü damgayı *hazır* sunar: sigortalı kişi prim öder, ahit hemen mühürlenir | Kanun 3’ün *hızlı yolu* |
| 3 | Kefil, **havuzdan** bir “gönüllü”dür; çoğu *zorlu rızayla* yazılmıştır (borçlu aile, hasta, çocuğun eli mumuna bastırılmış) | **Kanun 1 çiğnenir** (rıza ruh olarak yok) |
| 4 | Ahit bozulursa havuzdaki kefil **uyur**; sigortalı zarar görmez | Kanun 2: kefil uyur |
| 5 | Bedel *görünmez*: sigortalı kişi kimin uyuduğunu bilmez; kefilin avucundaki **ak damga** *gizlenir* (kırmızı damga onu taklit eder) | **Kanun 5 çiğnenir** |

**Neden çekici?** Sigorta gerçek bir toplumsal icattır (Konsey’in en güçlü savunması, §5.8): riski yayar, güveni *ucuzlatır*. **Neden kötü?** Çünkü ucuzlayan şey **güven değil, kefildir** — maliyet *yok olmaz*, başkasının uykusuna **aktarılır**. Oyun bunu **sahneyle** gösterir: P24 (Rüstem R4’te konuşur), P40–P42 (mezat, Rehine) ve Muhakeme başlığı “*borç tuzakları*” (P60). **B sonu** bu sigortayı oyuncunun eline verir; **uyarı sonudur**: *kendi eliyle* aynı mantığı yürüten oyuncu temayı yaşar (§11.1). B’nin kırılgan biçimi, Rüstem’in sigortasının *senin adına* sürmesi olarak yazılır; arketip simülasyonu (V26) B’nin güçlü biçimine *kendi sonunu seçen* ‘Kurnaz Tüccar’ın ulaştığını gösterir; ayrıca oy toplamayan hızlı tipler (‘Acele Eden’, ‘Yalnız Kurt’) de ≤3 oyla Kurnazlık eşiğini geçerse B’yi güçlü bitirir — yani B’nin güçlü biçimi **kolaydır**, A’nınki ise hazırlık (oy + Ahi icazeti) ister; bu asimetri B’nin *uyarı sonu* olmasıyla uyumludur.

### 13.8 Murad neden *seni* seçti?

**Kısa [Ö]:** Seçmedi; **sen kendi eliyle geldin.** Pusula **yalnız kapak çiziğini (P1) kimin tanıdığına** dönmüştür; köken varyantları (Demirci Çırağı, Genç Kervancı, Gezgin Şifacı) Murad’la *bir bağ* verir (§6.1). Murad’ın L9’daki sözü (“iyi usta olmadın, iyi **kefil** oldun”) bu yüzden bir ödül değil, **teşhistir**: onun *ustadan beklediği* ile *senin olduğun* şey farklıdır. **Mantık:** oyuncuyu “Seçilmiş Kişi” yapmak temayla çelişir (güven kazanılır, doğuştan verilmez); *seçilmişlik* yerine **tanıklık** ve **borç** kullanılır.

### 13.9 Mektup taşıyıcı mantığı — kim, nerede, neden *o* kişi?

**Kısa:** Her taşıyıcı **Murad’ın ağında bir düğümdür** ve o Perde’de *orada bulunması için bir nedeni vardır*. **Tetik Perde’dir, takvim değil:** mektup, oyuncu o Perde’ye geldiğinde verilir; yavaş oynayan, mektubu *gecikmeden* alır. **Mantık [Ö]:**

| Mektup | Taşıyıcı | Perde | **Neden o kişi?** | Tetik |
|---|---|---|---|---|
| **L1** | Hagop | P02 | Kefil I; peçeli ulağın (Zeynep) zarfı *han kapısına* bıraktığı kişi; Murad’ın son bilinen adresi | Mühürlü zarfı aç |
| **L2** | Hagop | P07 | Kefil I ve ilk kefalet töreninin ev sahibi; mektubu *törenden sonra* vermesi gerekir (“Ankara’da Ahi Baba’ya fermanı göster”) | İlk kefalet töreni tamam |
| **L3** | Mehmet | P14 | Bozkırın borç defterini tutan kervancı: Murad’ın kervan ağının *kayıt tutucusu*; geçidi geçen herkes ona uğrar | Bozkır Geçidi kararı |
| **L4** | Ferhat Reis | P21 | Hayalet Kadırga’nın kaptanı = Murad’ın *deniz ağı* | Pruva Kutusu (Kapı III) |
| **L5** | Zeynep | P28 | **Ulak** olduğu için en kısa mektup (“Evlat. Ege. Eleni.”); *sahte mektup* (F1) Perde’sinde *gerçek* mektubun kısalığı bir ayrım olur | Sahte mektup meydanda |
| **L6** | Eleni | P35 | Kefil V (Vakit); Deniz İttifakı’ndan sonra İstanbul’a *yolcu uğurlamak* onun işidir | Deniz İttifakı kararı |
| **L7** | Dursun Usta | P42 | Anahtarı döven, sahte parçayı bilen usta; **en kötü an**da *hiçbir şey söylemeden* örsün üstüne bırakır | Rehine / en dip |
| **L8** | Defne *(canlı)* | P49 | Murad’ın bakıcısı: Murad bulunduktan sonra yazılır, Defne elden verir | Pusulanın onarımı |
| **L9** | Murad *(canlı)* | P56 | Kendi elinden; Kefil Sofrası’nda | Çorba içirildi |

**Üç ilke.** (1) **L1–L7 önceden yazılmıştır:** Murad “ölmeden” taşıyıcılarına, *belirli bir tetik* için bırakmıştı; hepsi *tek bir üslup*tadır (zanaat benzetmesi, kuru şefkat, imza “M.”). (2) Taşıyıcı seçimi **güvenin kendisidir:** Murad mektubu bir *kuryeye* değil, o yerin *kefiline/dostuna* emanet eder — **mektup zinciri tema’nın küçük bir modelidir**. (3) **Adil ipucu:** gerçek mektuplar *zanaat benzetmeli* ve *zarflı* gelir; sahteler (F1, F2) **farklı elden** gelir (§13.10).

### 13.10 Sahte mektuplar (F1, F2) kimin işi, neden, nasıl anlaşılır?

**Kısa [Ö]:** İkisi de **“Gölge”nin** (Kerem) elinden çıkmış, Konsey’e satılmıştır; amaç oyuncuyu **Matteo’dan** (F1) ve **Hagop’tan** (F2) ayırmaktır. **Kerem neden?** Kız kardeşi Hümeyra’nın yatak bedelini ödemek için Konsey’e yazar; *küçük ihanet büyük bedelden ucuzdur* yalanı budur (§6.10). **Nasıl anlaşılır?** Her sahtede **oyuncunun önceki sahnelerde gördüğü bir iz** vardır (§8.5):

| Sahte | İz | Nerede görülmüştü |
|---|---|---|
| **F1** (Matteo’nun sözde mektubu, P28) | Üç hilal filigranı = Rüstem’in sigorta kâğıdı; Kerem’in defteriyle *aynı kâğıt* (R5) | Rüstem’in odası (P24), Kerem’in defteri (P12) |
| **F2** (Hagop’un sözde mektubu, P36) | ‘ğ’ **yaylı**: bir kâtibin eli; Hagop ‘ğ’yi *çentikle* yazar (`clue_f2_kuyruksuz_g`) | Han Köşesi 3 (P28): han defterinden bir satır — *kuyruksuz ğ* (adil ipucu, §6.13) |

**Mantık:** sahte **gerçek bir günaha** yaslanır (Matteo gerçekten haritayı sattı); bu yüzden oyuncunun şüphesi *makuldür* ve yanılması **cezalandırılmaz** — Matteo’ya karşı sertlik sonradan telafi edilebilir (§16.6, D08).

### 13.11 Konsey neden oyuncuyu öldürmüyor ya da yakalamıyor?

**Kısa [Ö]:** Çünkü Konsey’in istediği şey *senin avucundaki rıza*dır. **Mantık:** (1) Parçalar yalnız kendi Kefillerinin rızasıyla hareket eder; sen o rızaların **taşıyıcısı**sın (altı Kefil’in güveni sana aittir). (2) Zorla alınan Parça söner (Kanun 1); öldürmek zincirleme sönme getirir. (3) Zümrüt’ün *kişisel* hedefi (Nare’yi uyandırmak) Mühür tamamlanmadan gerçekleşmez; **sen tamamlayabilecek kişisin**. (4) Konsey’in *yöntemi* şiddet değil **düzen**dir: ruhsat, ölçü, borç, sigorta — onların silahı *kâğıt*tır. Şiddet yalnız Karakaş’ın kolundadır ve o da *kefilsizlere* yönelir (Kefilsiz Avı). **Sonuç:** Konsey seni önce **tanır** (D02), sonra **kuşatır** (P36), sonra **rehin alır** (P42); öldürmez, çünkü ölü oyuncu Mühür’ü tamamlayamaz.

### 13.12 Savaşı kaybedersem ne olur?

**Kısa:** *Hikâye açısından* yenilgi **kalıcı ölüm değildir** ve hiçbir Perde’nin kapısı “savaşı kazan” değildir (her sahnenin dövüşsüz çözümü vardır, §5.1). **Mantık:** dövüş yalnız **bir seçenektir**; kaybedilen savaşın sonucu motorun mevcut yenilgi mekaniğiyle (can/yara/akçe kaybı vb.) çözülür. **[?]** Kodda yenilgi sonucunu **doğrulamadım**; Perde’nin `enemy` alanı yalnız bir düşman kimliği taşır. Yazar kuralı: yenilgi *anlatıda* “kaçtın, yaralandın, bir han seni topladı” biçiminde kapanır; **hikâye ilerlemesi geri alınmaz**.

### 13.13 Kapaktaki “Kimseye güvenme” neden yarım?

**Kısa [Ö]:** Murad yazıyı **iki mürekkeple** yazdı: ilk yarısı (“KİMSEYE GÜVENME”) çizik olarak *görünür*; ikinci yarısı (“— BEDELİNİ BİLMEDEN”) **kekik buharıyla** çıkan *gizli mürekkep*tir. **Mantık:** (1) Pusula *ilk bakışta* oyuncuyu yalanına iter (kimseye güvenme); (2) kekik, Murad’ın ağının ve Defne’nin işaretidir — yarıyı **yalnız ağı bilen**, yani *güvenen* okur. *Okuma biçimi temanın kendisidir*: ikinci yarıya ulaşmak için **birine güvenmek (Defne’ye)** gerekir. L1’deki “*Yarısı doğruydu. Öbür yarısını yazmaya vaktim olmadı*” cümlesi bunu bir ipucu olarak hazırlar; P46’da kapak okunur (§5.5).

### 13.14 Hızır neden konuşmuyor? Mucize neden yok?

**Kısa:** Konuşmaz; çünkü **tanıktır, yardımcı değil**. Mucize yok; çünkü **tema mucizeyi reddeder** (güveni *yardım gelsin diye değil, yardım etmek için* veririz). Dört iz, oyuncunun *kendi misafirperverliğinin* tanığıdır; ≥3 iz yalnız gizli sonun şartlarından biridir (§11.4). **Kültürel duyarlılık:** halk inancındaki Hızır’a saygılı, sözsüz ve yalnız misafirlik bağlamında yer verilir (§19.3).

### 13.15 Neden altı Kapı, altı değer? Neden 9 Kısım × 7 Perde = 63?

**Altı Kapı [Ö]:** Söz · Emek · Rıza · Sır · Vakit · Kefalet — güvenin *altı sütunu*; her biri bir Parça, bir Kefil, bir Konsey yüzünün *çarpıtması* ve bir zanaat kapısıdır (§5.5). *Yedinci* değer DLC’nin kancasıdır: pusula sonda “yedinci kapı”ya döner (§18). **9 × 7:** (1) Story Circle’ın 8 adımı 9 Kısım’a *genişler* (§5.6); (2) **7 Perde** bir haftalık ritimdir (K başına ≈ 6–7 gün); (3) 63 Perde ≈ **59 gün** (günde 1 Perde) → “günde 20–30 dk ile 2 ay” hedefi (§3.3); (4) Perde ≈ 6 dk okuma → mobil oturum medyanına uyar (§3.3).

### 13.16 İdle oyunda hikâye neden sıralı? Çevrimdışıyken hikâye ilerler mi?

**Sıralı, çünkü** ifşa ritmi ve ipucu zinciri *sırayla* anlam kazanır (her ifşadan önce ≥3 ipucu Perde’si); **yan görev serbest**dir. **Çevrimdışı:** simüle saat işler (boşluk dolar) ama **Perde kendiliğinden oynanmaz**; kararlar *oyuncuyu bekler* (offline “oto-karar” yoktur). Oyuncu döndüğünde Perde “*hazır*”dır; Defter “Hagop seni bekliyor” der (§3.4). **Neden?** İdle oyunda ilerlemenin *kendiliğinden* olması istenir; **hikâye ise oyuncunun *seçimi***dir — ikisi çatışmasın diye zaman *kapıyı açar*, oyuncu *yürür*.

### 13.17 “Hikâye mevsimi” takvim mevsimiyle çelişmiyor mu?

**Hayır — etiket ayrı, takvim ayrı** (§3.4). Kısım mevsimi bir **anlatı tadıdır** (Zemheri, Hıdırellez…); oyun takvimi (fiyat, mahsul) dokunulmadan kalır. Hikâyenin tamamı ≈ 10 *oyun günü* olduğundan, anlatının “aylar geçti” dediği yerler **zaman atlama cümlesiyle** yazılır (§17.4). Perde sahnesi kendi mevsim kaplamasıyla çizilir (**sahne düzeyinde mevsim geçersiz kılma**, §14.2). İstersen *Mevsimlik Seyir* modu (A) yavaş-yanan bir yıl-boyu deneyim sunar.

### 13.18 Eski kayıtlar ne olur?

Kanonda ilerleme **liste indeksi**dir (`currentStoryStepIndex`; E-07). Kitap bunu `completedPerdeIds` + `activePerdeId`’ye taşır ve **16 kanon adımı 17 Perde’ye** eşler (`st_9` iki Perde’ye bölünür; ödüller birebir; V14–V16, V34). Göç betiği ve eşleşme tablosu §14.8’dedir; “yarım kalmış adım” eşleşmesi *en yakın önceki* Perde’ye yapılır (kullanıcıya hiçbir ödül *kaybettirilmez*, fazla verilmez).

### 13.19 Matteo, Zümrüt ve Karakaş neden geç “yüz” buluyor?

**Kısa:** Geç *yüz* bulmuyorlar; geç **sahne** buluyorlar — **izleri** erken başlar (§6.13). Matteo’nun adı P9’da (Mehmet’in defteri), Zümrüt’ün *sola yatık, ölçülü* paraf’ı P2’de (Mahmut’un tebliği), Karakaş’ın adı P14’te (Boz Ömer’in “konuşmayan adamı”) duyulur. **Mantık:** Antagonistin *tanıtımı* ile *sahnesi* ayrıdır: oyuncu düşmanı **önce izden** tanır (belge, söylenti, imza), **sonra yüzden** (P39). Bu, Hitchcock’un gerilim ilkesinin uygulamasıdır (§4.7.2): oyuncu *bilir* ama karakter **konuşmaz**. **Matteo** için de aynı: F1 (P28) *adı suçlar*; P29’da yüz bulduğunda oyuncu zaten onu *tanır* (“haritacı” → “hain mi?”).

### 13.20 Kerem hain mi? Neden af (D15) mümkün?

**Kısa [Ö]:** Kerem *hem yoldaş hem hain*dir ve ikisi *aynı kökten* çıkar: kız kardeşi Hümeyra’nın yatak bedeli. **Mantık:** ihaneti *kötülükten* değil **çaresizlikten** gelir (“küçük ihanet büyük bedelden ucuzdur”); af, *bedeli paylaşmayı* kabul etmesidir (hükmü P41’de oyuncu verir, P61’de tanıklığı değişir). Af *kolay* değildir: `flag_kerem_af` aynı zamanda D’nin beş şartından biridir. Kerem’in **kendini ele veren tell’i** (yalan söylerken ayrıntıyı çoğaltması) P12’den itibaren *duyulur* — adil ipucu (§6.10).

### 13.21 Karakaş neden Zümrüt’e bağlı? P59’da dönmesi inandırıcı mı?

**Kısa [Ö]:** Karakaş Kara Kış’ta *kervanı koruyamadı* ve Zümrüt’e **borçludur**; borç yüzünden *itaat* eder (düzen = sessizlik). P59’da dönmesi **tek bir cümleye** dayanır: Boz Ömer’in *“Kefilsiz Avı listesinin son sayfasına adım yazılmadı mı?”* sorusu — Karakaş **hiç yazmamıştır** (kartında sır, §6.10). Yani dönüş *yeni bir değer*le değil, **zaten yapılmış gizli bir iyilikle** açılır. Karakaş **kazanılmazsa** (`flag_karakas_kazanildi` yok) hikâye kapanmaz; yalnız D kapanır ve P61’de tanıklık sessizliğe dönüşür.

### 13.22 Murad’ı affetmek (ya da etmemek) ne değiştirir?

`flag_murad_affet` üç yerde okunur: (1) **C2** (Murad’ın Fedası): nöbet ikiye bölünür, kış uykusu yarıya iner; (2) **D**’nin beş şartından biri; (3) **P56** çorbasının *tonu* (Murad’ın L9 mektubunun canlı hâli). Affetmemek hikâyeyi *bozmaz*; **bedel**dir: C sonunda yalnız uyursun, D açılmaz. Murad’ın **kaçışını** kabul etmek ile **affetmek** farklıdır: P61’de savunmasında kendi kaçışını da kabul eder (§6.10) — *affetmeden anlamak* mümkündür.

### 13.23 Zümrüt’ün ortaklık teklifi (D10) gerçek mi, tuzak mı?

**Gerçek [Ö].** Zümrüt’ün *kişisel* amacı ahdi bitirmek ve Nare’yi uyandırmaktır; *kurumun* çıkarı ise sistemi sürdürmektir (§5.8). Teklif, Zümrüt’ün **kurumdan ve kendisinden kurtulma ihtimalidir** — ama bedeli açıktır: *ortak* olursan (Kurnazlık ≥60 ile) B sonunun güçlü biçimi, ≥4 oyun olduğu durumda bile açılır (**uyarı sonu**; temanın “sigortalayan düzen güveni öldürür” cümlesini kendi eliyle yaşarsın); *red* edersen Zümrüt P61’de savunmasında yalnız kalır; *oyala* ise orta yoldur. Teklifin gerçek olması **temanın dürüstlüğüdür**: düşmanın önerisi *tuzaksa* güven sorusu anlamsız olur.

### 13.24 Kadim Mühür neden kimseye bırakılmıyor?

Mühür **parçalanmıştır** — kimse güveni tek başına taşımasın diye (kuruluş mantığı, §5.3). Zümrüt de Murad da *tek başına taşıma hatasını* kendi biçimleriyle yaşamıştır (kurumlaşma ↔ kaçış); bu yüzden son sahnede **kimse Mühür’ü sahiplenmez** (P62). *Oyuncunun seçimi* Mühür’ü *kime vereceğin* değil, **ne olacağıdır** (A bölün · B döndür · C taşı · D çöz). C’de Mühür’ü *sen* taşırsın ama bu **tek yük** sayılmaz çünkü *herkesin gözü önünde ve gönüllüdür* (rıza + bedel görünürlüğü); yine de temanın *yarısıdır* (§11.1).

### 13.25 Yan görevleri hiç yapmazsam ana hikâye bozulur mu?

**Hayır** (§13.4). Yan görevler üç bağlılık düzeyindedir: **Bağlı** (Kefalet, Uyku, Yankı, Gönül, Köprü — oy, tanık ya da ilişki bayrağı üretir), **Çevrel** (Ustalık, Kanon — hikâyeye dokunur, gerektirmez), **Serbest** (Sıcak) (§9.1). Ana yol *yan görevsiz* tamamlanır; oyuncu yalnız **daha az tanık** ve **hazırlıksız epilog kareleriyle** karşılaşır. Test: *Acele Eden* arketipi (yan görevsiz) A/B/C’ye ulaşır, D’ye ulaşamaz (V24–V26).

### 13.26 “Yabancı” karakterler klişe olmuyor mu?

Hagop (Ermeni), Eleni (Rum), Matteo (Venedikli) ve Kirkor aksanla değil **iş/borç/bakışla** karakterize edilir (§6.3); Hagop’un “çay ve börek”i, Matteo’nun “defter”i, Eleni’nin “güverte”si *işlevsel* sözcüklerdir. Yine de **kültürel okuma** önerilir (§19.3): Ermeni hancı, Rum kaptan, Ahilik tasvirleri, Hızır ve Şahmeran/Alkarısı için yayından önce *yerel okuyucu* gereklidir.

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
| **1** | WP-2 + WP-4 (asgari) + WP-7: P1–P3 dikey dilim (§15) | İlk ≈ 12 dakika oynanır; 126 düğüm, 47 seçenek, tüm bayraklar yazılır/okunur |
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

**Uyumluluk.** `dialogues_vs_compat.json`, `route`’u “Devam” seçeneklerine açarak yalnız `choices` + `conditions` bilen bir çalışma zamanında da yürütülebilir kılar; `dialogues_vs.json` ise `route`’lu orijinal biçimdir. İkisi *aynı* diyalogları (126 düğüm) taşır; `dialogues_ana.json` ve `dialogues_ana_compat.json` (P04–P63 taslağı) **aynı iki biçimdedir**.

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
| `perde_catalog.json` | **63 Perde**: bölge, düğüm, kişiler, kapı, ödül, karar, set/okuma bayrakları, ipucu/tohum/meyve | `StoryRegistry` (yeni) yükler; `StoryCatalog.livingStorySteps` yerine geçer | yeni |
| `kader_kararlari.json` · `ifsalar.json` · `ipuclari.json` · `foreshadow_defteri.json` · `bayrak_sozlugu.json` | Karar, ifşa, ipucu, tohum, bayrak sözlükleri | Doğrulama + Defter metinleri; **çalışma zamanı yalnız bayrak ve ipucu kimliklerini kullanır** (tohum/ifşa tasarım katmanıdır) | yeni |
| `yan_gorevler.json` · `quests_vs.json` | 42 yan görev kartı · dikey dilim görev gövdesi | Görev sistemi (M-07); gövdeler yazım aşamasında tamamlanır | yeni |
| `dialogues_vs.json` (+ `_compat`) · `tr_dialogue_vs.json` | P1–P3 + bir yan görevin iki diyaloğu (126 düğüm) · 178 metin anahtarı | Diyalog çalışma zamanı (M-05) | yeni |
| `dialogues_ana.json` (+ `_compat`) · `tr_dialogue_ana.json` | P04–P63 ana diyalogları — **taslak** (60 diyalog, 3399 düğüm) · 4321 metin anahtarı | Diyalog çalışma zamanı (M-05); içe almadan **önce bir insan okuması** önerilir | yeni |
| `tr_story.json` | 557 metin anahtarı (Perde başlık/özet/sahne/bilgi/kanca, karar, Kısım, NPC adı, eşya adı) | `tr.json`’a **birleştirilir** (§14.7) | yeni |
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

| Önek | Kullanım | Örnek | Adet |
|---|---|---|---|
| sp_ | Ana hikâye Perde’si (63) | sp_22_kokunun_haritasi | 63 |
| sk_ | Kısım (9) | sk_4_bag_bozumu | 9 |
| flag_ | Dünya bayrağı | flag_oy_sivas | 146 |
| clue_ | İpucu | clue_kapak_cizik | 60 |
| fs_ | Foreshadow tohumu | fs_kapi_tasi | 68 |
| q_ | Yeni yan görev | q_kefalet_sivas | 37 |
| sq_ | Mevcut yan görev [P] | sq_oltu_muhur | 5 |
| d_ / act* | Kalıcı karar anahtarı | d_matteo_kefil | 15 |
| R | İfşa | R6 | 12 |
| L / F | Mektup / sahte mektup | L5, F1 | 11 |
| M | Mit (masal) | M3 | 3 |
| story.* (tr) | Yerelleştirme anahtarı | story.sp_22_kokunun_haritasi.title | 557 |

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
| `story.decision.<Dxx>.q` · `.title` · `.<seçenek>` | 75 | `story.decision.D02.ode` | 15 karar sorusu + başlığı + seçenek etiketleri |
| `story.kisim.<n>.name` | 9 | `story.kisim.1.name` | Kısım adı |
| `npc.<ad>.name` | 15 | `npc.belkis.name` | Yeni NPC’lerin `nameKey`’i (kanon `npcs.json` deseni **[P]**) |
| `item.<ad>.name` | 13 | `item.tunc_kulce.name` | Yeni eşyaların `nameKey`’i |
| `rec.<ad>.name` | 4 | `rec.tunc_kulce.name` | Yeni tariflerin `nameKey`’i |
| **`tr_story.json` toplamı** | **557** | | |
| `dlg.<kısa>.<düğüm>` · `quest.…` · `common.continue` | **178** | `dlg.sp01.n03.c1` | Dikey dilim diyalogları (`tr_dialogue_vs.json`, §15) |
| `dlg.<kısa>.<düğüm>` · `common.continue` | **4321** | `dlg.sp07.n14.c1` | Ana hikâye diyalogları P04–P63 (`tr_dialogue_ana.json`; **taslak**, §15) |

Kanon `tr.json` eşya adlarında iki desen kullanır (`item.miras_yildizi.name` ve `item.item_wpn_celik_kilic.name`) **[P]**; yükleyici *`nameKey` alanını okuduğundan* desen önemli değildir — önemli olan JSON’daki `nameKey` ile `tr` anahtarının aynı olmasıdır (LOC02, V35).

> **Veri durumu (dürüst tablo).**
> **Tam yazılı, oyuna hazır:** 63 başlık, 63 özet, 63 bilgi, 63 kanca, 15 karar (soru + başlık + seçenekler), 9 Kısım adı, 15 NPC + 13 eşya + 4 tarif adı.
> **Taslak olarak yazılı (betik denetimli, insan okumadı, oynanmadı):** 63 Perde’nin tamamının diyaloğu — P01–P03 dikey dilim (126 düğüm) ve P04–P63 (60 diyalog, 3399 düğüm) — ile 37 yeni yan görev kartından 1 tanesinin diyalogları (2 diyalog).
> **Künye düzeyinde:** 189 sahne satırı (`scene1–3`) — sahne *amacıdır*, sahne *metni* değil; diyaloglar bunlara dayanır ama onların yerine geçmez (§17.10).
> **Yazılmadı:** 60 ipucunun Defter satırları (`clue.<id>.text`), 11 mektubun JSON metni (dokuzu §16.5’te örnek olarak yazılıdır; ana diyaloglardaki mektup düğümleri `style: letter` ile metni diyalog içinde taşır ve `mektuplar.json` künyelerine anahtarla bağlanmamıştır), damlalar (≈ 150–250 kayıt; 12 örnek §16.9’da), kalan 36 yan görevin diyalogları, NPC `reactiveGreetings` listeleri. Bunlar **WP-6 ve yazım hattının** işidir (§14.10).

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

| Karar | Kanon karar anahtarı | Kanon seçenek kimliği [P] | Kitap seçeneği | Kitap bayrağı | Özellik | Seçenek akçesi | Seçenek eşyası | ★ | Kalıcı bonus |
|---|---|---|---|---|---|---|---|---|---|
| D01 | `act1_bozkir_gecidi` | `opt_act1_bridge` | Köylülerle köprüyü onar | `flag_gecit_kopru` | Merhamet +15 | 180 | — | — | zanaat hızı +%8 |
| D01 | `act1_bozkir_gecidi` | `opt_act1_bandit_deal` | Boz Ömer’le gizli geçit anlaşması | `flag_gecit_anlasma` | Kurnazlık +15 | 320 | — | — | pazar kârı +%8 |
| D01 | `act1_bozkir_gecidi` | `opt_act1_sword` | Geçidi kılıçla aç | `flag_gecit_kilic` | Yiğitlik +15 | 200 | `item_wpn_celik_kilic` | — | savaş +4 |
| D09 | `act2_galata_loncasi` | `opt_act2_ahi` | Ahi–denizci birliği | `flag_galata_ahi_denizci` | Merhamet +18 | 280 | — | — | zanaat hızı +%12 |
| D09 | `act2_galata_loncasi` | `opt_act2_venice` | Venedik gölge limanları | `flag_galata_venedik` | Kurnazlık +18 | 520 | — | — | pazar kârı +%12 |
| D09 | `act2_galata_loncasi` | `opt_act2_scholar` | Barış haritası | `flag_galata_baris` | Hikmet +20 | 360 | `item_talisman_nazar` | — | zanaat hızı +%6, pazar kârı +%6 |
| D14 | `act3_kadim_muhur` | `opt_act3_seal` | Altı Ahit — Özgür Loncalar | `flag_son_a` | Merhamet +25 | 700 | `item_pot_ebedi` | +10★ | zanaat hızı +%15 |
| D14 | `act3_kadim_muhur` | `opt_act3_empire` | Altın Kervan İmparatorluğu | `flag_son_b` | Kurnazlık +25 | 1000 | `item_armor_kaftan` | +10★ | pazar kârı +%15 |
| D14 | `act3_kadim_muhur` | `opt_act3_awaken` | Kadim Muhafız — Uyuyan Bekçi | `flag_son_c` | Yiğitlik +25 | 700 | `item_helm_karacelik` | +10★ | savaş +10 |

#### 14.8.2 Göç kuralı

> **Eski kayıtta `k` adım tamamlanmışsa (indeks `k`): o adımların eşlendiği Perde’lerin *en büyük numarasına kadar* (dahil) bütün Perde’ler `tamam` sayılır; etkin Perde **bir sonraki numaradır**.**

**Neden güvenli?** Perde sırası ana hikâye sırasıdır ve kanon adımlar bu sıranın artan bir alt kümesidir (V14). Aradaki *kanon dışı* Perde’ler (örn. P01, P04, P06) kanonda hiç var olmadığından oyuncudan hiçbir ödül *beklenmiyordu*; onları “tamam” saymak ne ödül çalar ne de ödül yaratır. Kural **V34** ile her indeks için (0–16) benzetilir: etkin Perde vardır, kapı bayrakları edinilebilir, kapıda gereken hikâye eşyaları edinilebilir.

**Eşleme tablosu** (`migration_map.json`; 16 adım → 17 Perde: `st_9` iki Perde’ye bölünür — P19 95 akçe, P20 185 akçe + `item_deniz_pusulasi`; harita son Perde’yi taşır):

| Eski adım | Eski başlık | Yeni Perde | Akçe | Ödül eşyası | Özellik | Bölge |
|---|---|---|---|---|---|---|
| `st_1_hagop_zarf` | Mühürlü Zarf | `sp_02_muhurlu_zarf` | 60 |  | hikmet +5 |  |
| `st_2_gokcepinar_iz` | Gökçepınar’ın Şifalı Mürekkebi | `sp_03_kekik_murekkep` | 110 |  | hikmet +7 |  |
| `st_3_bozkir_pusu` | Bozkır Kurdu ve Demir Sandık | `sp_05_demir_sandik` | 165 | item_demir_kilic | yigitlik +8 |  |
| `st_4_divrigi_ferman` | Ankara Ahi Geçiş Fermanı | `sp_07_ilk_soz` | 210 |  | merhamet +8 | bölge ic_anadolu |
| `st_5_ankara_mehmet` | Bozkırın Borç Defteri | `sp_09_borc_defteri` | 180 |  | hikmet +7 |  |
| `st_6_bozkir_erzak` | Konya Kervan Köprüsü Kerestesi | `sp_11_kopru_kerestesi` | 210 |  | merhamet +8 |  |
| `st_7_bozkir_karar` | Kuzeye Açılan Kapı | `sp_14_bozkir_gecidi` | 220 |  | (default hikmet) +6 | bölge karadeniz |
| `st_8_samsun_temel` | Sisteki Hayalet Kadırga | `sp_15_samsun_sis` | 150 |  | yigitlik +7 |  |
| `st_9_samsun_defter` | Kadırganın Seyir Defteri | `sp_20_seyir_defteri` | 280 | item_deniz_pusulasi | hikmet +10 | bölge akdeniz |
| `st_10_mersin_selin` | Toros Baharat Şifresi | `sp_22_kokunun_haritasi` | 240 |  | kurnazlik +8 |  |
| `st_11_mersin_ihanet` | Kızıl Mühür’ün Gölgesi | `sp_25_sahmaranin_gozcusu` | 360 | item_pot_panzehir | hikmet +10 | bölge ege |
| `st_12_ege_eleni` | Kıyı Fenerinin Sırrı | `sp_29_kiyi_fenerinin_sirri` | 240 |  | kurnazlik +8 |  |
| `st_13_ege_liman` | Donanma Tedariki | `sp_30_donanma_tedariki` | 290 |  | yigitlik +8 |  |
| `st_14_ege_ittifak` | Kaptan Eleni ve Deniz İttifakı | `sp_35_deniz_ittifaki` | 300 |  | (default hikmet) +6 | bölge marmara |
| `st_15_istanbul_galata` | Bedesten Mahzeninin Gölgesi | `sp_38_bedesten_mahzeni` | 420 |  | hikmet +12 |  |
| `st_16_istanbul_final` | Payitahtın Altıncı Mührü | `sp_62_kadim_muhur` | 500 |  | (default hikmet) +6 |  |

#### 14.8.3 Göç sonrası durum — 17 kanon ilerleme noktası

| Kanon ilerleme (indeks) | Son biten kanon adım | Göçte ‘tamam’ sayılan Perde | Etkin Perde | Otomatik set: kapı bayrakları | Otomatik set: Hızır izleri [Ö] | Verilen hikâye eşyaları [Ö] | Defter’e işlenen ipucu [Ö] |
|---|---|---|---|---|---|---|---|
| 0 | — | — | `sp_01_pusula_dondu` (P01) | — | — | — | — |
| 1 | `st_1_hagop_zarf` | P01–P02 | `sp_03_kekik_murekkep` (P03) | — | `hizir_1` | `item_pusula_kapagi` | 5 |
| 2 | `st_2_gokcepinar_iz` | P01–P03 | `sp_04_anahtari_kendin_dov` (P04) | — | `hizir_1` | `item_pusula_kapagi` | 7 |
| 3 | `st_3_bozkir_pusu` | P01–P05 | `sp_06_kapi_tasi` (P06) | — | `hizir_1` | `item_pusula_kapagi`, `item_parca_soz` | 8 |
| 4 | `st_4_divrigi_ferman` | P01–P07 | `sp_08_ankara_kalesi` (P08) | `flag_kefalet_sivas` | `hizir_1` | `item_pusula_kapagi`, `item_parca_soz` | 11 |
| 5 | `st_5_ankara_mehmet` | P01–P09 | `sp_10_kizil_olcu` (P10) | `flag_kefalet_sivas` | `hizir_1` | `item_pusula_kapagi`, `item_parca_soz` | 14 |
| 6 | `st_6_bozkir_erzak` | P01–P11 | `sp_12_hidirellez` (P12) | `flag_kefalet_sivas` | `hizir_1` | `item_pusula_kapagi`, `item_parca_soz` | 17 |
| 7 | `st_7_bozkir_karar` | P01–P14 | `sp_15_samsun_sis` (P15) | `flag_kefalet_ankara`, `flag_kefalet_sivas` | `hizir_1` | `item_pusula_kapagi`, `item_parca_soz`, `item_parca_emek` | 20 |
| 8 | `st_8_samsun_temel` | P01–P15 | `sp_16_yayla_sifasi` (P16) | `flag_kefalet_ankara`, `flag_kefalet_sivas` | `hizir_1` | `item_pusula_kapagi`, `item_parca_soz`, `item_parca_emek` | 21 |
| 9 | `st_9_samsun_defter` | P01–P20 | `sp_21_pruva_kutusu` (P21) | `flag_kefalet_ankara`, `flag_kefalet_sivas` | `hizir_1`, `hizir_2` | `item_pusula_kapagi`, `item_parca_soz`, `item_parca_emek` | 27 |
| 10 | `st_10_mersin_selin` | P01–P22 | `sp_23_toroslarda_uc_gun` (P23) | `flag_kefalet_ankara`, `flag_kefalet_samsun`, `flag_kefalet_sivas` | `hizir_1`, `hizir_2` | `item_pusula_kapagi`, `item_parca_soz`, `item_parca_emek`, `item_parca_riza` | 28 |
| 11 | `st_11_mersin_ihanet` | P01–P25 | `sp_26_baharat_sifresi` (P26) | `flag_kefalet_ankara`, `flag_kefalet_samsun`, `flag_kefalet_sivas` | `hizir_1`, `hizir_2` | `item_pusula_kapagi`, `item_parca_soz`, `item_parca_emek`, `item_parca_riza` | 31 |
| 12 | `st_12_ege_eleni` | P01–P29 | `sp_30_donanma_tedariki` (P30) | `flag_kefalet_ankara`, `flag_kefalet_mersin`, `flag_kefalet_samsun`, `flag_kefalet_sivas` | `hizir_1`, `hizir_2` | `item_pusula_kapagi`, `item_parca_soz`, `item_parca_emek`, `item_parca_riza`, `item_parca_sir` | 37 |
| 13 | `st_13_ege_liman` | P01–P30 | `sp_31_zeytin_sofrasi` (P31) | `flag_kefalet_ankara`, `flag_kefalet_mersin`, `flag_kefalet_samsun`, `flag_kefalet_sivas` | `hizir_1`, `hizir_2` | `item_pusula_kapagi`, `item_parca_soz`, `item_parca_emek`, `item_parca_riza`, `item_parca_sir` | 38 |
| 14 | `st_14_ege_ittifak` | P01–P35 | `sp_36_galataya_inis` (P36) | `flag_kefalet_ankara`, `flag_kefalet_aydin`, `flag_kefalet_mersin`, `flag_kefalet_samsun`, `flag_kefalet_sivas` | `hizir_1`, `hizir_2`, `hizir_3` | `item_pusula_kapagi`, `item_parca_soz`, `item_parca_emek`, `item_parca_riza`, `item_parca_sir`, `item_parca_vakit` | 45 |
| 15 | `st_15_istanbul_galata` | P01–P38 | `sp_39_zumrutun_cayi` (P39) | — | `hizir_1`, `hizir_2`, `hizir_3` | `item_pusula_kapagi`, `item_parca_soz`, `item_parca_emek`, `item_parca_riza`, `item_parca_sir`, `item_parca_vakit`, `item_parca_kefalet`, `item_bedesten_anahtari` | 50 |
| 16 | `st_16_istanbul_final` | P01–P62 | `sp_63_uc_gun_epilog` (P63) | — | `hizir_1`, `hizir_2`, `hizir_3`, `hizir_4` | `item_pusula_kapagi`, `item_parca_soz`, `item_parca_emek`, `item_parca_riza`, `item_parca_sir`, `item_parca_vakit`, `item_parca_kefalet`, `item_bedesten_anahtari`, `item_pusula_govdesi`, `item_kefil_pusulasi` | 61 |

**Sütunlar.**
- **Otomatik set: kapı bayrakları** — yalnızca **P38** bir kapı bayrağı *ister* (`flag_kefalet_sivas/ankara/samsun/mersin/aydin`, bu bayraklar P07, P14, P21, P27, P33’te set edilir). Atlanan Perde’ler bu bayrakları yazmadığından **göç onları yazmazsa** `st_15`’e dek gelmiş ama P38’e ulaşamayan bir oyuncu *kilitlenir*. V34’ün bulduğu soft-lock budur; tabloda hangi indekste hangi bayrakların yazılacağı görünür. P38’i *tamam* sayan indekslerde (15, 16) bayrak gerekmez.
- **Hızır izleri [Ö]** — atlanan Perde’lerde (P01, P17, P34) fırsat *hiç sunulmadığı* için iz **hediye edilir**; aksi hâlde indeks ≥ 9 oyuncularda en çok iki iz kalır ve gizli son D baştan kapanır. Bu bir *sürüm değişikliğinin* oyuncuya cezası olmamalıdır. Kapatmak isterseniz D göçlü kayıtlarda kilitli kalır — ve bunu duyurmalısınız.
- **Verilen hikâye eşyaları [Ö]** — atlanan Perde’lerin *sunum* eşyaları (pusula kapağı, Mühür Parçaları, Bedesten anahtarı…). **Kapıda tüketilenler** (demir anahtar, kilim) ve **kanon adım ödülü olanlar** (`item_demir_kilic`, `item_deniz_pusulasi`, `item_pot_panzehir`; eski motor verdi) hariçtir. *Mantık her zaman bayrakla kurulur; eşya sunumdur* — hiçbir kapı bu eşyalara bağlı değildir (V34 taraması).
- **Defter’e işlenen ipucu [Ö]** — atlanan Perde’lerin ipuçları Defter’e *“hatırlanan”* olarak yazılır (`retro: true`); böylece sonraki ifşalar “üç ipucu” adaletini korur. İsteğe bağlıdır; kapatılırsa ifşalar yine yapılır, yalnız *önceden ekilmiş* hissi azalır.

#### 14.8.4 Kanon karar seçenekleri → kitap bayrakları

Eski kayıtta saklanan yalnız **kanon seçenek kimliğidir**. Göç, o kimliği aşağıdaki tablodan okuyup kitabın bayrağını yazar; özellik, akçe, eşya, ★ ve kalıcı bonus **yeniden verilmez** (eski motor verdi) — tabloda yalnız *kanonla birebir olduklarını* göstermek için durur:

| Karar | Kanon karar anahtarı | Kanon seçenek kimliği [P] | Kitap seçeneği | Kitap bayrağı | Özellik | Seçenek akçesi | Seçenek eşyası | ★ | Kalıcı bonus |
|---|---|---|---|---|---|---|---|---|---|
| D01 | `act1_bozkir_gecidi` | `opt_act1_bridge` | Köylülerle köprüyü onar | `flag_gecit_kopru` | Merhamet +15 | 180 | — | — | zanaat hızı +%8 |
| D01 | `act1_bozkir_gecidi` | `opt_act1_bandit_deal` | Boz Ömer’le gizli geçit anlaşması | `flag_gecit_anlasma` | Kurnazlık +15 | 320 | — | — | pazar kârı +%8 |
| D01 | `act1_bozkir_gecidi` | `opt_act1_sword` | Geçidi kılıçla aç | `flag_gecit_kilic` | Yiğitlik +15 | 200 | `item_wpn_celik_kilic` | — | savaş +4 |
| D09 | `act2_galata_loncasi` | `opt_act2_ahi` | Ahi–denizci birliği | `flag_galata_ahi_denizci` | Merhamet +18 | 280 | — | — | zanaat hızı +%12 |
| D09 | `act2_galata_loncasi` | `opt_act2_venice` | Venedik gölge limanları | `flag_galata_venedik` | Kurnazlık +18 | 520 | — | — | pazar kârı +%12 |
| D09 | `act2_galata_loncasi` | `opt_act2_scholar` | Barış haritası | `flag_galata_baris` | Hikmet +20 | 360 | `item_talisman_nazar` | — | zanaat hızı +%6, pazar kârı +%6 |
| D14 | `act3_kadim_muhur` | `opt_act3_seal` | Altı Ahit — Özgür Loncalar | `flag_son_a` | Merhamet +25 | 700 | `item_pot_ebedi` | +10★ | zanaat hızı +%15 |
| D14 | `act3_kadim_muhur` | `opt_act3_empire` | Altın Kervan İmparatorluğu | `flag_son_b` | Kurnazlık +25 | 1000 | `item_armor_kaftan` | +10★ | pazar kârı +%15 |
| D14 | `act3_kadim_muhur` | `opt_act3_awaken` | Kadim Muhafız — Uyuyan Bekçi | `flag_son_c` | Yiğitlik +25 | 700 | `item_helm_karacelik` | +10★ | savaş +10 |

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
python3 -I build_story.py    ../data/canon ../out    # V01–V35  (63 Perde, kararlar, ipucu, tempo, göç, şema)
python3 -I build_dialogue.py ../data/canon ../out    # D01–D13  (dikey dilim diyalogları)
python3 -I build_char.py     ../out                  # C01–C20  (Karakter Kitabı)
python3 -I build_dialogue.py ../data/canon ../out ana  # 26 denetim  (ana diyaloglar P04–P63; build_char’tan SONRA)
python3 -I lint_loc.py --canon-tr ../data/canon/tr.json --data ../out/data
```

#### 14.9.1 V-denetimleri (35)

| Kod | Denetim | Durum | Ayrıntı |
|---|---|---|---|
| V01 | 63 Perde, 1..63 sıralı, kimlikler benzersiz | OK | n=63 |
| V02 | Kimlikler yalnız ASCII (a-z0-9_) | OK | bayrak=146 |
| V03 | NPC, düğüm, eşya, düşman, beceri kimlikleri kanonda ya da yeni listede var | OK | [] |
| V04 | Perde düğümü kendi bölgesinde ve bölge o Perde’ye dek açılmış | OK | [] |
| V05 | Perde düğümü o ana dek açık (kale düğümleri bölge açılınca açık sayılır) | OK | [] |
| V06 | Her set edilen bayrak en az bir yerde okunuyor (LT10) | OK | [] |
| V07 | Her okunan bayrak bir yerde set ediliyor | OK | [] |
| V08 | Perde, bayrağı yalnız kendinden ÖNCE set edilmiş olandan okur | OK | [] |
| V09 | Her ifşa için ≥3 önceki ipucu ve ≥2 farklı kip (Üç İpucu Kuralı) | OK | [] |
| V10 | Her ipucunun kipi tanımlı | OK | [] |
| V11 | Her tohum için bir meyve var (foreshadow → payoff) | OK | [] |
| V12 | Her meyve önceden ekilmiş bir tohuma bağlı ve sonra geliyor | OK | ([], []) |
| V13 | 15 karar: seçenek bayrakları Perde ‘sets’ içinde | OK | [] |
| V14 | 16 kanon adımının hepsi bir Perde’ye eşleniyor | OK | [] |
| V15 | Kanon adımlarının düğüm/bölge açılımı Perde ile aynı | OK | [] |
| V16 | Kanon adım ödülleri (akçe + eşya) Perde ödülleriyle, kanon karar seçenekleri (kazanç, akçe, eşya, ★, bonus) kitap seçenekleriyle birebir | OK | [] |
| V17 | Yan görevler (42): kimlik benzersiz, veren NPC var, bağlı Perde aralığı geçerli | OK | [] n=42 |
| V18 | Başlık ≤40 krk, özet ≤62 sözcük, 3 sahne, bilgi/kanca ≤140 krk (LT12) | OK | [] |
| V19 | Toplam simüle süre 200–300 saat aralığında | OK | toplam=236.5 sa |
| V20 | Gündelik oyuncu (günde 1 oturum) hikâyeyi yaklaşık 2 ayda bitirir (50–70 gün) | OK | p1=59.1 gün |
| V21 | Her Perde okuma süresi ≤ 9 dk (145 sözcük/dk) | OK | ort=6.0 dk, en uzun=8.3 dk |
| V22 | Beceri kapıları: tek beceri en-iyi-hız süresi ≤2 sa ve ≤ o ana dek geçen sürenin %25’i | OK | toplam=4.00 sa (toplam sürenin %1.7’i) |
| V23 | Kısım 1–6 tek bölgede geçer (K7–K9 hariç) | OK | [] |
| V24 | Arketip simülasyonu: her arketip bir sona ulaşır; gizli son (D) yalnız tüm koşullarla açılır | OK | [] |
| V25 | Gizli son (D) en az bir arketiple ulaşılabilir ve ‘Acele Eden’ ile kilitli | OK | D açık: ['merhametli', 'hizir'] |
| V26 | Her son (A, B, C) için o sonu seçen bir arketip onu ‘güçlü’ biçimde bitirir; ‘kırılgan/zayıf’ biçim de en az bir arketipte görülür | OK | güçlü (kendi sonunu seçen) A:['merhametli'] B:['kurnaz', 'acele'] C:['yigit', 'hikmet', 'yalniz'] \| tüm güçlü A:['merhametli', 'hikmet', 'hizir'] B:['kurnaz', ' |
| V27 | Yan görev bölgesi, görevin açıldığı Perde’ye dek açılmış | OK | [] |
| V28 | Perde’lerin ‘yan görev bağı’ kimlikleri yan görev listesinde var | OK | [] |
| V29 | Her yan görev en az bir Perde’den bağlanıyor (Sıcak görevler hariç) | OK | [] |
| V30 | Dört özellik de Perde tonlarında dengeli (her biri ≥ %30) | OK | {'merhamet': 61, 'kurnazlik': 51, 'hikmet': 60, 'yigitlik': 53} |
| V31 | Hızır izi: dört Perde (P1, P17, P34, P56) ve flag_hizir_1..4 | OK | [1, 17, 34, 56] |
| V32 | P24’e dek oyuncuya görünen metin ve NPC etiketlerinde ‘Konsey’ adı geçmez | OK | [] |
| V33 | Her mektubun taşıyıcısı (carrier) mektubun geldiği Perde’de sahnededir | OK | [] |
| V34 | Göç benzetimi: her kanon indeksi (0–16) için etkin Perde var; kapı bayrakları ve kapıda gereken hikâye eşyaları edinilebilir | OK | [] |
| V35 | Yeni eşya/tarif/NPC kayıtları kanon yükleyici şemasına uygun; yer tutucu ad yok | OK | [] |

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
| **WP-4** | **Diyalog çalışma zamanı + kipler** (M-05, M-06): `nodes`, `route`, koşul/efekt sözlüğü, ≤ 3 portre | `dialogues_vs*.json`, `dialogues_ana*.json`, `tr_dialogue_*.json` | D01–D13 (dilim) ve ana denetimler yeşil; dilimin 126 düğümü oynanır; T9 | WP-1 | 8–12 gün |
| **WP-5** | **Görev motoru** (VERI-SEMALARI §7 aşamalı model — **kodda yok**, §14.2.4) + dört ek, yan görev ağı (42), `flag_gonul_*` (M-10), `wisdom` (M-12) | `yan_gorevler.json`, `quests_vs.json` | T6, T8; LT13 | WP-2 | 11–18 gün |
| **WP-6** | **Defter/Seyahatname** (M-08), damlalar + `reactiveGreetings` + Han Köşesi (M-09) | `tr_story`, §14.7.5, §14.6 | T10, T11 | WP-2, WP-4 | 6–9 gün |
| **WP-7** | **Yerelleştirme birleştirme + lint** | `tr_story.json`, `lint_loc.py` | LT-loc yeşil; ekranda ham anahtar yok | WP-1 | 2–3 gün |
| **WP-8** | **Yazım hattı ve araç:** Ink/Yarn → `dialogues.json` dönüştürücü (isteğe bağlı), CI zinciri (§14.9.2), LT14–LT17 | §17.10, `build_*.py` | Yeni bir Perde diyaloğu yazılınca CI otomatik denetler | WP-4 | 4–6 gün |

**Toplam motor işi ≈ 41–63 kişi-günü [Ö]** (bunun 6–10 günü aşamalı görev motorunun *kendisidir*; kodda yalnız “getir” modeli olduğu için eklenmiştir). Bunun *dışında* kalan en büyük iş **içerik yazımıdır**: P4–P63 diyalogları **taslak olarak yazıldı** ama insan okuması ve elden geçirilmesi gerekir (≈ 55.200 sözcük hedefine karşı ≈ 53.243 sözcük taslak); kalan yan görev diyalogları, 60 ipucu satırı, mektuplar, damlalar, reaktif selamlamalar yazılmamıştır. Yazım hızı **kişiye ve kaliteye bağlıdır**; bu pakette *ölçülmüş* bir sözcük/gün verisi yoktur — bir iki Perde’yi yazıp ölçmek, takvimi tahmin etmenin tek dürüst yoludur.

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
3. 60 ipucu satırı, 11 mektubun JSON metni, damlalar ve reaktif selamlamalar **yazılmadı** (§14.7.1); 36 yan görevin diyaloğu yazılmadı.
4. 189 sahne satırı **künye**dir, sahne metni değil; P04–P63 diyalogları **taslaktır** — hiçbir insan okumadı, hiçbiri oynanmadı.
5. LT09 için **otomatik Dart çıkarıcı yoktur**; kanon anlık görüntüsü statik okumayla elle çıkarıldı.
6. **Ekonomi benzetimi yapılmadı** (LT-ekonomi); akçe/saat eğrisi bir tasarım hedefidir.
7. `reactiveGreetings` ve diyalog **kipleri** kodda yoktur (yalnız veri/şema önerisi) — LT14–LT17 bu yüzden şartnamedir.
8. **Hiçbir şey derlenmedi ve oynanmadı.** Motor cümleleri statik okuma/öneridir; sizin dalınızda yeniden doğrulayın.

<a id="s15"></a>
## 15. Dikey dilim — P1–P3 ve bir yan görev, tam diyalogla

> **Bu bölüm kitabın “çalışan örneğidir.”** Altmış üç Perde’nin hepsini diyalog olarak yazmak büyük bir iştir; *bir dilimi uçtan uca, tüm dallarıyla* yazmak ise kitabın vaadini önce küçük bir yerde sınar: Perde kartı → sahne → diyalog düğümü → veri → doğrulayıcı. Dilim **kitabın geri kalanının kalitesini garanti etmez**; yalnız **biçimi ve yöntemi** kanıtlar.

> **Güncelleme.** Dilim yazıldıktan sonra P04–P63’ün tamamı da aynı DSL ve aynı kalıplarla **taslak olarak** yazıldı (`dialogues_ana.json`; okunabilir döküm: `diyaloglar/`): 60 diyalog, 3399 düğüm, ≈ 53.243 sözcük (tüm dallar dahil); `build_dialogue.py … ana` 26 denetimle 0 hata, 0 uyarı verir. Bu bölümün anlattığı **dilim** hâlâ P1–P3 + bir yan görevin iki diyaloğudur (D01–D13 onun içindir). Ana diyaloglar **hiçbir insan tarafından okunmadı, hiçbiri oynanmadı**; yukarıdaki “kalite garanti edilmez” cümlesi onlar için de geçerlidir.

### 15.1 Dilim neye yarar?

1. **Yazarlara hedef:** ritim, ton, köken varyantı, dört tonlu seçenek, ipucu sunumu, kapanış kancası — hepsi *çalışan veriyle* gösterilir (§17.10’daki atölye süreci bu dilimle denenir).
2. **Geliştiriciye test girdisi:** diyalog çalışma zamanını (WP-4) 126 düğümlük, gerçek bir veriyle sınarsınız; düğüm modeli kanonun `DialogueLine` modelinden *daha zengindir*, bu yüzden “asgari çalışma zamanı” burada tanımlanır (§14.2.5).
3. **Doğrulayıcılara gerçek veri:** D01–D13 denetimleri (aşağıda) kâğıt üstünde değil, *bu* düğümlerde koşar.
4. **Gerçek ilk deneyim:** P1–P3 ve yan görev birlikte oyuncunun **ilk ≈ 12,1 dakikasıdır** (salt metin okuma süresi; zanaat ve yolculuk dahil değildir).

### 15.2 Kapsam

| Diyalog | Perde | Düğüm | Seçenek | Sözcük | Okuma (dk) | Perde bütçesi (sözcük) |
|---|---|---:|---:|---:|---:|---:|
| `dlg_sp01_pusula_dondu` | `sp_01_pusula_dondu` | 37 | 13 | 577 | 4.0 | 800 |
| `dlg_sp02_muhurlu_zarf` | `sp_02_muhurlu_zarf` | 40 | 10 | 532 | 3.7 | 750 |
| `dlg_sp03_kekik_murekkep` | `sp_03_kekik_murekkep` | 29 | 14 | 379 | 2.6 | 700 |
| `dlg_q_uyku_sivas_defne` | `sp_06_kapi_tasi` | 8 | 5 | 101 | 0.7 | 750 |
| `dlg_q_uyku_sivas_hatice` | `sp_06_kapi_tasi` | 12 | 5 | 171 | 1.2 | 750 |
| **Toplam** | | 126 | 47 | 1760 | 12.1 | |

Toplam **126 düğüm, 47 oyuncu seçeneği, ≈ 1760 sözcük** (tüm dallar dahil; bir oyuncunun tek yolculukta okuyacağı kısım daha azdır). İlk üç ana diyalog, kendi Perde’lerinin sözcük bütçesinin **≥ %50’sini** karşılar (D13). Yan görev **`q_uyku_sivas`** (“Sedef’in Annesi”) iki NPC diyaloğundan oluşur: Defne’nin şifaiye bahçesi ve Hatice’nin demir kapısı; görev yapısı `quests_vs.json` içindedir ve §14.2.4’teki *`npc_offered`* türünü örnekler.

### 15.3 Gösterim ve biçim

Aşağıdaki metin, `dialogues_vs.json`’un **okunabilir dökümüdür** (betik tarafından üretilir; elle yazılmamıştır):

| Gösterim | Anlamı |
|---|---|
| `n03` | Düğüm kimliği (diyalog içinde benzersiz) |
| *italik cümle* | Anlatıcı (`speaker: "narrator"`) |
| **Hagop:** “…” | NPC konuşması (`speaker: "npc_…"`) |
| `▸ [Merhamet]` “…” | Oyuncu seçeneği + **ton etiketi** (Merhamet / Kurnazlık / Hikmet / Yiğitlik); ton, oyuncunun *kimliğini* ölçer, doğru/yanlış değildir |
| `→ n04` | Sonraki düğüm |
| `↳ etki:` | Düğümün **efektleri** (kapalı sözlük, §14.6): `ipucu`, `bayrak`, `özellik`, `ilişki`, `akçe`, `eşya`, `düğüm aç`, `görev`, `Perde tamam`, `cue` |
| `↳ yönlendirme:` | **Koşullu `route`**: ilk eşleşen kazanır; sonuncusu koşulsuz varsayılandır (D08) |

Aynı verinin ham JSON’u — köken varyantı ve efektlerle birlikte açılış düğümü (`n01`) — şudur:

```json
{
  "id": "dlg_sp01_pusula_dondu",
  "startNode": "n01",
  "nodes": {
    "n01": {
      "speaker": "narrator",
      "textKey": "dlg.sp01.n01",
      "effects": [
        {
          "type": "cue",
          "id": "han_kapisi_kar"
        },
        {
          "type": "give_item",
          "itemId": "item_pusula_kapagi",
          "qty": 1
        }
      ],
      "route": [
        {
          "conditions": {
            "origin": "blacksmithApprentice"
          },
          "next": "n01a"
        },
        {
          "conditions": {
            "origin": "youngCaravaneer"
          },
          "next": "n01b"
        },
        {
          "conditions": {
            "origin": "travelingHerbalist"
          },
          "next": "n01c"
        },
        {
          "next": "n01a"
        }
      ],
      "choices": []
    }
  }
}
```

**Bu örnekte görülenler.** (1) *Efekt* düğümün kendisine bağlıdır (`cue`: sahne sunumu; `give_item`: pusula kapağı). (2) `route` **oyuncuya sormaz**; kökene göre sessizce üç kısa düğümden birine gider, sonra **aynı düğümde birleşir** (`n02`). (3) `choices: []` — seçeneği olmayan düğüm `route` ile yürür; seçenek isteyen düğüm `choices` taşır. (4) `textKey` yalnızca anahtardır; metin `tr_dialogue_vs.json`’dadır (§14.7).

### 15.4 Tam diyaloglar

#### `dlg_sp01_pusula_dondu` — Pusulanın Döndüğü Gece

*Perde:* `sp_01_pusula_dondu` · *Yer:* `node_sultan_hani` · *Başlangıç:* `n01` · *37 düğüm, 13 seçenek, 577 sözcük (≈ 4.0 dk)* · Köken varyantı (3), Hızır izi 1, Mahmut’un ilk sayımı; kanca: mühürlü zarf.


**Sahne 1 — Han kapısı**

`n01` *Fırtına gökyüzünü kapı gibi yere indirmiş. Sultan Hanı’nın kapısını omzunla itip içeri düşersin.*  
  ↳ *etki:* ipucu-sunum `han_kapisi_kar`; + `item_pusula_kapagi`×1
  ↳ *yönlendirme:* köken=blacksmithApprentice → `n01a` | köken=youngCaravaneer → `n01b` | köken=travelingHerbalist → `n01c` | varsayılan → `n01a`
`n01a` *Murad senin ustandı. Heybendeki kapağı o döktü; çekiç izini karanlıkta bile tanırsın: üç vuruş, bir bekleyiş.*  → `n02`
`n01b` *Murad ilk kervan ruhsatının kefiliydi. Kefil ‘öldüğü’ gün ruhsatın da askıya düştü; köşesi hâlâ cebinde.*  → `n02`
`n01c` *Murad’ın otlarını yıllarca sen sattın. El yazısını da, mürekkebinin kekik kokusunu da hiç unutmadın.*  → `n02`
`n02` *Heybede Murad’ın pirinç pusula kapağı var. Üç yıldır sessiz; iğnesi bir kez bile kıpırdamadı.*  → `n03`
`n03` **Hagop:** “Kapıyı kapat evlat. Kış içeri girerse çorbamı o içer, parasını ben ödemem.”
  - ▸ **[Merhamet]** “Önce bir çay, Hagop Usta. Sorularım çaydan sonra.” → `n03a`
  - ▸ **[Kurnazlık]** “Han dolu görünüyor. Bir köşe ile bir kâse kaç akçe?” → `n03b`
  - ▸ **[Hikmet]** “Pusulam üç yıl sonra ilk kez kıpırdadı.” → `n03c`
`n03a` **Hagop:** “Çay taze. Soru bayat mı taze mi, ona göre. Otur; ocağa yakın, kapıya uzak.”  → `n04`
`n03b` **Hagop:** “Köşe bedava, kâse yarım akçe. Dürüstlük bedava değil; onu sonra hesaplarız.”  → `n04`
`n03c` **Hagop:** “Pusulalar kıpırdamaz evlat; ya yön gösterir ya paslanır. Göster bakalım.”  → `n04`

**Sahne 2 — Dönen iğne**

`n04` *Kapağı avucuna alırsın. Camın altındaki iğne üç yıl sonra ilk kez dönmeye başlar; her turda aynı yere takılır: mahzene.*  
  ↳ *etki:* ipucu-sunum `igne_doner`; ipucu `clue_pusula_isinir`  → `n05`
`n05` *Kapağın arkasında Murad’ın yazısı: KİMSEYE GÜVENME. Sözün ardında bir çizik var; biri bir sözcüğü daha kazımış gibi.*  
  ↳ *etki:* ipucu `clue_kapak_cizik`  → `n06`
`n06` *Hagop elindeki bardağı yavaşça tezgâha bırakır. Yüzündeki renk bardağın içine iner.*  → `n07`
`n07` **Hagop:** “Onu açıkta tutma. Bu handa her gece biri saymaya gelir.”
  - ▸ **[Hikmet]** “İğne mahzene dönüyor. Han’ın altında ne var?” → `n08`
  - ▸ **[Kurnazlık]** “Anlaşıldı. Gözüm kapıda, elim cebimde.” → `n09`
`n08` **Hagop:** “Taş.”  → `n08b`
`n08b` *Hagop soruyu soruyla karşılamadı. Onu tanıyan biri için bu, bir itirafa en yakın şeydi.*  → `n09`

**Sahne 3 — Sayım**

`n09` *Kapağı heybeye indirirsin. Uzun masanın başında biri kısa, usulen bir öksürük bırakır.*  → `n10`
`n10` *Mahmut Efendi kâğıtlarının başında oturuyor. Önündeki mum kırmızı; kokusu, içeri girdiğin andan beri burnunda.*  → `n11`
`n11` **Mahmut:** “Efendiler, usulen sayım! Ruhsat Heyeti adına. Kefili olmayan yolcu bu gece handa kalamaz; telaşa gerek yok, usulen.”  → `n12`
`n12` *On bir yüz aynı anda yere bakar. Köşede, yeşil hırkasını başına çekmiş bir yolcu titriyor; önünde ne kâse var ne bardak.*  → `n13`
`n13` *Hagop tezgâhın üstünden sana bakıyor. Bakışı bir soru değil; ama cevabını bekliyor.*
  - ▸ **[Merhamet]** “Hagop Usta, köşedeki yolcuya bir börek ver. Tabağı ben götürürüm.” → `n14a`
  - ▸ **[Kurnazlık]** “Sayım bitene dek kimsenin gözüne batma. Kâsene bak.” → `n14b`
  - ▸ **[Hikmet]** “Yolcuya dikkatle bak.” → `n13h`
`n13h` *Hırkasında tek tanecik kar yok. Bu fırtınadan gelen birinin üstü ıslak olurdu; onunki kupkuru.*  → `n13b`
`n13b` *Hagop hâlâ bekliyor.*
  - ▸ **[Merhamet]** “Hagop Usta, köşedeki yolcuya bir börek ver. Tabağı ben götürürüm.” → `n14a`
  - ▸ **[Kurnazlık]** “Sayım bitene dek kimsenin gözüne batma. Kâsene bak.” → `n14b`
`n14a` **Hagop:** “Börek benden. Tabağı sen taşı; ben taşırsam sayım memuru bunu ‘hizmet’ diye yazar.”  → `n14a2`
`n14a2` *Tabağı köşeye götürürsün. Yolcu başını kaldırmaz; ama tabağa eli değer değmez titremesi durur.*  → `n14a3`
`n14a3` *Döndüğünde tabak boş. Kenarında, kış ortasında, taptaze bir yeşil filiz duruyor.*  
  ↳ *etki:* bayrak `flag_hizir_1`; Merhamet +4; ipucu-sunum `hizir_filiz`  → `n15`
`n14b` *Yolcu başını hırkasına gömer. Ocak yanmaya devam eder; kâsen sıcak, ama bir yerde eksik kalır.*  
  ↳ *etki:* Kurnazlık +2  → `n15`
`n15` *Mahmut masalar arasında dolaşır, her yüze usulen bir bakar. Sana geldiğinde bir adım yavaşlar.*
  ↳ *yönlendirme:* bayrak `flag_hizir_1` → `n16a` | varsayılan → `n16b`
`n16a` **Mahmut:** “Köşedeki yolcuya tabak taşıyan sizdiniz. Hayırseverlik kayda geçer; hayırseverin kefili de aranır, usulen.”  → `n16b`
`n16b` **Mahmut:** “Kayıtlarda Murad Usta’nın bir çırağı vardı; kayıtlar eksik. Eksikler usulen tamamlanır: yarın konuşuruz.”  → `n17`
`n17` **Mahmut:** “Ben kayıtlarımı tamamlayacağım. İyi geceler efendiler; usulen.”  → `n17b`

**Sahne 4 — Zarf**

`n17b` *Mahmut mumunu alıp merdivene yürür. Kırmızı mumun kokusu, kendisinden sonra da bir süre salonda kalır.*  
  ↳ *etki:* ipucu-sunum `kirmizi_mum_koku`  → `n18`
`n18` *Han yavaş yavaş susar. Hagop tezgâhın altından, kekik yeşili mumla mühürlenmiş bir zarf çıkarır.*  → `n19`
`n19` **Hagop:** “Üç yıldır bu zarfı sana vermemek için her sabah yeni bir bahane buldum. Pusula döndüğüne göre bahanem bitti.”
  - ▸ **[Hikmet]** “Üç yıl neden bekledin?” → `n20a`
  - ▸ **[Merhamet]** “Bu zarf sana ağır gelmiş, Hagop Usta.” → `n20b`
  - ▸ “Ver zarfı.” → `n21`
`n20a` **Hagop:** “Çünkü Murad ‘pusula döndüğünde’ dedi; ne önce ne sonra. Sözümü tuttum; sözün ağırlığı bana ait olsun diye.”  → `n21`
`n20b` **Hagop:** “Ağırlık, taşıyan taşıyana kadar ağırdır. Al şunu; bu gece artık senin omzunda.”  
  ↳ *etki:* ilişki Hagop +2  → `n21`
`n21` **Hagop:** “Bir de şunu al: Murad’ın bende emaneti, kış harcı. Otuz akçe; faizsiz, bedelsiz. Şimdilik.”  
  ↳ *etki:* +30 akçe  → `n22`
`n22` *Mührü kırmadan avucunda tartarsın: bir örs, üç çizgi. Dışarıda fırtına; içeride kekik kokan bir sessizlik.*  
  ↳ *etki:* **Perde biter** `sp_01_pusula_dondu`

#### `dlg_sp02_muhurlu_zarf` — Mühürlü Zarf

*Perde:* `sp_02_muhurlu_zarf` · *Yer:* `node_sultan_hani` · *Başlangıç:* `n01` · *40 düğüm, 10 seçenek, 532 sözcük (≈ 3.7 dk)* · Mektup L1; Karar D02 (3 seçenek); Hagop’un ak damgası; son satır buharla; kanca: Gökçepınar’da Defne.


**Sahne 1 — Murad’ın mektubu (L1)**

`n01` *Han uykuya yatmış; ocak közde. Hagop zarfı tezgâha koyar, mumu yakar. Kekik yeşili mühür çatlar: bir örs, üç çizgi.*  
  ↳ *etki:* ipucu-sunum `zarf_acilis`  → `n02`
`n02` *İki sayfa var. Üstteki, Murad’ın bildiğin el yazısıyla.*  
  ↳ *etki:* ipucu `clue_murad_el_yazisi`  → `n03`
`n03` ✉ **Murad:** _Evlat, bunu okuyorsan pusula dönmüştür ve ben yanılmışım: kapıların kazılmasına bir yıl daha vardı sandım._  → `n04`
`n04` ✉ **Murad:** _Ana yola henüz çıkma. Önce Gökçepınar’da Defne’yi bul. Elin demirle konuşuyor; dilini de öğren._  → `n05`
`n05` ✉ **Murad:** _Bozkır Kurtları’na güvenme. Hagop’a güven, ama onu sıkıştırma: sözünün ağırlığı sana değil, ona ait._  → `n06`
`n06` ✉ **Murad:** _‘Kimseye güvenme’ demiştim sana bir zamanlar. Yarısı doğruydu. Öbür yarısını yazmaya vaktim olmadı. — M._  → `n07`
`n07` *Hagop mektuba bakmamak için ocağa dönmüş; ama kulakları ikinizin arasında.*
  - ▸ **[Merhamet]** “Mektubu Hagop’a oku.” → `n07a`
  - ▸ **[Kurnazlık]** “Mektubu cebine kaldır.” → `n07b`
`n07a` **Hagop:** “Beni yazmış ha. Kırk yıldır böyle: hem över hem yük bindirir. Sağ ol; sır yalnız taşıyana ağır gelir.”  
  ↳ *etki:* ilişki Hagop +3  → `n08`
`n07b` **Hagop:** “Haklısın, mektup senin. Yalnız bil: saklanan her şey bir gün birine sorulur.”  → `n08`

**Sahne 2 — Ruhsat tehdidi (Karar D02)**

`n08` *Kapı bir kez, usulen çalınır. İçeri kar ve kırmızı mum kokusu girer.*  
  ↳ *etki:* ipucu-sunum `kirmizi_mum_koku`
  ↳ *yönlendirme:* bayrak `flag_hizir_1` → `n09a` | varsayılan → `n09b`
`n09a` **Mahmut:** “Köşedeki yolcuya tabak taşıyan sizdiniz. Hayırseverlik kayda geçer, usulen.”  → `n10`
`n09b` **Mahmut:** “Geç saatte kusura bakmayın. Ruhsat sayımında bir eksiklik fark ettim.”  → `n10`
`n10` **Mahmut:** “Ruhsatınız askıda, yolcu. Kefiliniz Murad Usta üç yıldır hayatta değil. Kefilsiz kervancı bu handa kalamaz.”
  ↳ *yönlendirme:* köken=blacksmithApprentice → `n10a` | köken=youngCaravaneer → `n10b` | köken=travelingHerbalist → `n10c` | varsayılan → `n10b`
`n10a` **Mahmut:** “Çırak defterinde ‘Murad Usta’nın örsü’ yazılı. Ruhsatsız örs ateşi de kayıt dışıdır.”  → `n11`
`n10b` **Mahmut:** “Murad Usta kefiliniz idi; kefilin ölümü ruhsatı düşürür. Kanun böyle, ben değil.”  → `n11`
`n10c` **Mahmut:** “Murad Usta’nın otlarını satıyordunuz. Ruhsatsız ot satışı usulen yasaktır.”  → `n11`
`n11` **Mahmut:** “Üç yol var: harç altmış akçe; ya han sahibinin kefaleti; ya da ret ve rapor.”  → `n12`
`n12` **Mahmut:** “Kefalet bir yüktür, bilirsiniz. Yük taşıyanın avucunda iz bırakır.”  → `n13`
`n13` *Hagop’un çenesi kasılır. Avuçlarını tezgâhın altına çeker.*  → `n14`
`n14` **Mahmut:** “Kararınız?”
  - ▸ **[Kurnazlık]** “Harcı öderim. Makbuzunuzu alayım. (60 akçe)” *(koşul: ≥60 akçe)* → `n15a`
  - ▸ **[Merhamet]** “Hagop Usta’nın kefaletini kabul ederim.” → `n15b`
  - ▸ **[Yiğitlik]** “Ruhsatınızı reddediyorum.” → `n15c`
`n15a` **Mahmut:** “Makbuz altmış akçe. Mühür usulen kırmızı mumla basılır.”  → `n15a2`
`n15a2` *Makbuzun altına kırmızı mum damlar, yapışkan ve sıcak. Kokusu burnunda kalır.*  
  ↳ *etki:* -60 akçe; bayrak `flag_ruhsat_ode`; Kurnazlık +8  → `n15a3`
`n15a3` **Hagop:** “Altmış akçe… Murad’ın kesesinden Heyet’e. Yarın aynı kesenin üstüne başka bir fatura yazarlar.”  → `n16`
`n15b` **Hagop:** “Rızam var. Unutma: sen istemedin, ben verdim.”  → `n15b2`
`n15b2` *Hagop avucunu belgeye bastırır. Parmak aralarından süt rengi soluk bir ışık sızar: bir iz belirir, sonra sönmüş gibi yapar.*  → `n15b3`
`n15b3` **Mahmut:** “Kefalet kayda geçti. Avucunuzdaki iz size aittir, Hagop Usta; ağırlığı da.”  
  ↳ *etki:* bayrak `flag_ruhsat_hagop_kefil`; ilişki Hagop +10; Merhamet +8  → `n15b4`
`n15b4` **Hagop:** “Avucum soğuk mu sıcak mı bilmiyorum. Sorarlarsa ‘kınadır’ derim; sen de öyle de.”  → `n16`
`n15c` **Mahmut:** “Ret kayda geçer: kefilsiz, harçsız, itirazlı. Rapor tutacağım; usulen.”  → `n15c2`
`n15c2` **Hagop:** “Evlat, kırk yıllık handa kırk bin rapor gördüm. Biri daha sıradan.”  
  ↳ *etki:* bayrak `flag_ruhsat_direnis`; bayrak `flag_konsey_dikkat_1`; Yiğitlik +8  → `n16`

**Sahne 3 — Buhardaki satır**

`n16` *Mahmut gider. Kapı kapanırken kırmızı mum kokusu kar kokusuna karışır.*  → `n16b`
`n16b` *Masadaki mum mühürde parmaksız, düz bir avuç izi kalmış. Yeni bir kalıp değil; eski bir kalıbın tekrarı.*  
  ↳ *etki:* ipucu `clue_ruhsat_damgasi`  → `n17`
`n17` **Hagop:** “Bir çay daha mı, yoksa mektubun son satırı mı?”  → `n18`
`n18` *Mektubu semaverin buharına tutarsın. Sayfanın altında kahverengi, ince bir yazı belirir: ‘Gökçepınar’da Defne. Dağ kekiği götür.’*  
  ↳ *etki:* ipucu-sunum `buhar_satiri`  → `n19`
`n19` **Hagop:** “Çay yalnız bir satırı çıkarır. Gerisi kekik ister. Murad hep böyle yapardı: yarısı bana, yarısı bir şifacıya.”  → `n20`
`n20` **Hagop:** “Sor evlat. Cevabı olanı söylerim; olmayanı da söylerim.”
  - ▸ **[Hikmet]** “Murad bizi neden böyle sıraya dizmiş?” *(bir kez)* → `n21a`
  - ▸ **[Kurnazlık]** “Zarfı kim getirdi?” *(bir kez)* → `n21b`
  - ▸ **[Merhamet]** “Avucun… acıyor mu, Hagop Usta?” *(koşul: bayrak `flag_ruhsat_hagop_kefil`)* *(bir kez)* → `n21c`
  - ▸ **[Merhamet]** “Sen iyi misin, Hagop Usta?” *(koşul: bayrak YOK `flag_ruhsat_hagop_kefil`)* *(bir kez)* → `n21d`
  - ▸ “Yola çıkıyorum.” → `n22`
`n21a` **Hagop:** “Bir kişi saklarsa kaybolur; üç kişi saklarsa ve biri ihanet etmezse kalır. Murad bunu bilirdi.”  
  ↳ *etki:* Hikmet +2  → `n20`
`n21b` **Hagop:** “Üç yıl önce bir ulak getirdi. Yüzü peçeliydi; kadın mı erkek mi, söylemem. Ayağında yayla çarığı vardı.”  
  ↳ *etki:* ipucu `clue_pecel_ulak`  → `n20`
`n21c` **Hagop:** “Yük, taşımayı bilene hafif gelir. Ben bilirim; yalnız bil ki başkası da taşırsa daha hafif gelir.”  
  ↳ *etki:* ilişki Hagop +3  → `n20`
`n21d` **Hagop:** “Kırk yıllık hancıyım; iyi olmayı değil, ayakta kalmayı bilirim. Gerisini gece söyler.”  → `n20`
`n22` *Hagop tezgâha bir kese bırakır: altmış akçe. ‘Murad’ın emanetinin kalanı,’ der. ‘Gökçepınar kar altında ama patika açık.’*  
  ↳ *etki:* +60 akçe; Hikmet +5; **Perde biter** `sp_02_muhurlu_zarf`

#### `dlg_sp03_kekik_murekkep` — Gökçepınar’ın Şifalı Mürekkebi

*Perde:* `sp_03_kekik_murekkep` · *Yer:* `node_gokcepinar` · *Başlangıç:* `n01` · *29 düğüm, 14 seçenek, 379 sözcük (≈ 2.6 dk)* · Eşya kapısı: 4 dağ kekiği (tüketilir); gizli satırlar; Şifaiye mürekkebi; Defne’nin kaçamağı; sq_oltu_muhur teklifi.


**Sahne 1 — Kaynak başı**

`n01` *Gökçepınar’ın kaynağı kışın bile donmaz; buhar taşların arasından beyaz bir nefes gibi yükselir. Defne kekik demetlerini boy boy diziyor.*  → `n02`
`n02` **Defne:** “Han ocağı kokuyorsun. Dumanın altında biraz da korku.”
  - ▸ **[Merhamet]** “Defne… seni gördüğüme sevindim.” → `n02a`
  - ▸ **[Hikmet]** “Hagop’un zarfı geldi. Son satırda senin adın var.” → `n02b`
  - ▸ **[Kurnazlık]** “Kekik arıyorsun, ben kekik getirebilirim. Pazarlık?” → `n02c`
`n02a` **Defne:** “Ben de. Önce sevinç, sonra soru: Murad’ın alışkanlığı sende de var.”  → `n03`
`n02b` **Defne:** “Göster.”  → `n03`
`n02c` **Defne:** “Pazarlık bitkiyle olmaz. Ama dinlerim.”  → `n03`
`n03` *Zarfı uzatırsın. Defne mührü görünce bir an soluğunu tutar; sonra hiçbir şey olmamış gibi kazanı karıştırır.*  → `n03b`
`n03b` **Defne:** “Önce şunu iç. Zemheri’de ıhlamur şerbeti olmadan kimse kekik başında durmaz.”
  - ▸ **[Merhamet]** “Sen de iç. Elin buz gibi.” → `n03c`
  - ▸ **[Kurnazlık]** “Şerbetin bedeli?” → `n03d`
  - ▸ **[Hikmet]** “Elin titriyor, Defne.” → `n03e`
`n03c` **Defne:** “Alışkınım. Ama içerim; yalnız içilen şerbet tatsız olur.”  
  ↳ *etki:* ilişki Defne +2  → `n04`
`n03d` **Defne:** “Bedeli bir söz: bir gün sakladığın bir şeyi bana da söylersin.”  → `n04`
`n03e` **Defne:** “Soğuktan. Kekikle konuşan eller böyle titrer.”  → `n04`
`n04` **Defne:** “Zarf buharda okunur; Murad’ın mürekkebi kekik ister. Dört demet dağ kekiği getirdin mi?”
  - ▸ “Getirdim. (4 dağ kekiği)” *(koşul: eşya `item_dag_kekigi`×4)* → `n05`  *etki:* − `item_dag_kekigi`×4
  - ▸ “Henüz değil.” → `n04x`
`n04x` **Defne:** “Yamaçta bol. Gün batmadan dön; buhar çabuk soğur.”

**Sahne 2 — Buharda beliren satırlar**

`n05` *Kazana dört demet atarsın. Buhar zarfın üstünde dolaşır; çıplak kâğıttan kekik yeşili bir mürekkep, satır satır yüzer.*  
  ↳ *etki:* ipucu-sunum `buhar_acilim`; ipucu `clue_kekik_murekkep`  → `n06`
`n06` ✉ **Murad:** _Sandık demirdendir. Eski galerinin üçüncü kirişinin altında. Anahtarı kendin döv; kimse senin yerine dövemez._  → `n07`
`n07` **Defne:** “Bu mürekkebi tanırım. Şifaiye kâtipleri reçete yazarken kullanır: kekik buharında okunur, nemde kaybolur.”  → `n08`
`n08` **Defne:** “Hasta kendi kaydını okumasın diye.”  → `n09`

**Sahne 3 — Şifaiye mürekkebi ve kaçamak yanıt**

`n09` **Defne:** “Sor.”
  - ▸ **[Hikmet]** “Murad Şifaiye mürekkebini nereden bilirdi?” *(bir kez)* → `n10a`
  - ▸ **[Merhamet]** “Murad’ı en son ne zaman gördün?” *(bir kez)* → `n10b`
  - ▸ **[Yiğitlik]** “Sandığın yeri belli. Anahtarı nasıl dökerim?” *(bir kez)* → `n10c`
  - ▸ “Başka sorum yok.” → `n11`
`n10a` **Defne:** “Murad her kapıdan geçmiş bir adamdı. Kimin kapısından geçtiğini ben sormadım; o da söylemedi.”  → `n09`
`n10b` **Defne:** “Üç yıl önce. Cenazesiz bir cenazeydi; ben kekik yaktım.”  → `n10b2`
`n10b2` *Murad’ın adını anarken sesi kısılır; sanki ad ağır bir kapıymış ve onu usulca kapatıyor.*  → `n09`
`n10c` **Defne:** “Sandık kolay, anahtar zor. İki demir külçe, bir parça çam odunu; ocağı sen yakacak, çekici sen sallayacaksın.”  → `n10c2`
`n10c2` **Defne:** “Dursun Usta’nın örsü bunun için var. Demircilikte sekizinci basamağa çıkmadan kalıp tutmaz.”  → `n09`
`n11` **Defne:** “Kekik için yüz on akçe: yirmi sekizi kekik, kalanı Murad’ın bende bıraktığı pay. İtiraz yok.”  
  ↳ *etki:* +110 akçe; Hikmet +7  → `n12`
`n12` **Defne:** “Çamlıbel, Hafik, Şarkışla: üç köy, üç ağız. Murad hepsinden geçti; yol bilirler.”  
  ↳ *etki:* açılır `node_camlibel`; açılır `node_hafik`; açılır `node_sarkisla`  → `n13`
`n13` **Defne:** “Bir de… elimde çatlak bir oltu taşı var; üstünde yazı. Çatlağı kapatacak bir oltu taşı getirirsen yazıyı buharda okurum.”
  - ▸ **[Merhamet]** “Bulursam getiririm.” → `n13a`  *etki:* görev başlar `sq_oltu_muhur`
  - ▸ “Şimdilik yolum uzun.” → `n13b`  *etki:* görev ertelenir `sq_oltu_muhur`
`n13a` **Defne:** “Taş da senin kadar sabırlı; acelesi yok.”  → `n14`
`n13b` **Defne:** “Anlaşıldı. Taş bekler.”  → `n14`
`n14` *Zarfı uzatırken parmakları parmaklarına değer ve çabuk çekilir. ‘Sedef’e bakmam lazım,’ der; gözlerini kaçırır.*  
  ↳ *etki:* ipucu `clue_defne_kacamak_a`; ipucu-sunum `defne_gider`  → `n15`
`n15` *Ardına bakmadan Şifaiye yoluna yürür. Kazanın buharı hâlâ yükseliyor; kekik kokusu bir süre daha yerinde kalır.*  
  ↳ *etki:* **Perde biter** `sp_03_kekik_murekkep`

#### `dlg_q_uyku_sivas_defne` — Sedef’in Annesi — Defne

*Perde:* `sp_06_kapi_tasi` · *Yer:* `node_sivas` · *Başlangıç:* `n01` · *8 düğüm, 5 seçenek, 101 sözcük (≈ 0.7 dk)* · Yan görev teklifi (Tip B). Şifaiye bahçesi; Sedef’in ak damgası; iki şifa iksiri.


**Sahne 1 — Şifaiye bahçesi**

`n01` *Defne, Şifaiye bahçesinin duvarında, elinde boş bir sepetle bekliyor. Yüzü bir yıl yaşlanmış gibi.*  → `n02`
`n02` **Defne:** “Burada bir kız uyuyor: Sedef. On bir yaşında. Annesi her sabah kapıda bekliyor; içeri almıyorlar.”  → `n03`
`n03` **Defne:** “Sedef’in avucunda soluk bir iz var: süt rengi, mum gibi. Başka uyuyanların avucunda da aynısı, aynı yerde.”  → `n04`
`n04` **Defne:** “Annesine iki şifa iksiri götür. Kendisi öksürüyor; kızı için kapıda kış geçiriyor.”
  - ▸ **[Merhamet]** “Götürürüm.” → `n05`  *etki:* görev başlar `q_uyku_sivas`
  - ▸ **[Hikmet]** “Önce şu iz: ne bu?” → `n04b`
  - ▸ “Şimdi değil.” → `n04c`  *etki:* görev ertelenir `q_uyku_sivas`
`n04b` **Defne:** “Ne olduğunu bilmiyorum. Nereden geldiğini biliyorum: kırmızı mumdan. Gerisini kapıdaki kadın anlatır.”  → `n04d`
`n04d` **Defne:** “Götürür müsün?”
  - ▸ **[Merhamet]** “Götürürüm.” → `n05`  *etki:* görev başlar `q_uyku_sivas`
  - ▸ “Şimdi değil.” → `n04c`  *etki:* görev ertelenir `q_uyku_sivas`
`n04c` **Defne:** “Yarın da kapıda olacak. O hep orada olur.”
`n05` **Defne:** “Bedeli kendin söyle ona. Bu şehirde bedelsiz şeye kimse güvenmiyor.”  
  ↳ *etki:* görev `q_uyku_sivas` → `st_2_hatice`

#### `dlg_q_uyku_sivas_hatice` — Sedef’in Annesi — Hatice

*Perde:* `sp_06_kapi_tasi` · *Yer:* `node_sivas` · *Başlangıç:* `n01` · *12 düğüm, 5 seçenek, 171 sözcük (≈ 1.2 dk)* · Tema mikro-dersi: bedelsiz iyilik şüphe uyandırır; bedeli açıkça söylemek güveni açar. Tanık bayrağı: flag_tanik_sedef.


**Sahne 1 — Demir kapının önü**

`n01` *Şifaiye’nin demir kapısı. Önünde yün şalına sarınmış bir kadın, kapıya dönük oturuyor. Öksürüğü uzaktan duyulur.*  → `n02`
`n02` **Hatice:** “Bakma bana. Kapı açılmaz, ben de gitmem. Her sabah böyle.”
  - ▸ **[Merhamet]** “Sana şifa getirdim. (2 şifa iksiri)” *(koşul: eşya `item_pot_sifa`×2)* → `n03`
  - ▸ “Sonra gelirim.” → `n02x`
`n02x` **Hatice:** “Gelme de bir şey değişmez; ama gelirsen kapıya bir yer daha var.”
`n03` **Hatice:** “Bedeli ne? Bedeli olmayan şey tuzaktır; bu şehirde öğrendim.”
  - ▸ **[Merhamet]** “Bedeli yok. Sadece iyileş.” → `n03a`
  - ▸ **[Hikmet]** “Bedeli bir hikâye: kızını bir kez baştan sona anlat. Ben dinlerim.” → `n04`  *etki:* − `item_pot_sifa`×2
  - ▸ **[Kurnazlık]** “Bedelini sonra konuşuruz.” → `n03c`
`n03a` **Hatice:** “O zaman almam. Borçla yatmam; kızımı borç yatırdı. Bir bedel söyle, yoksa gidebilirsin.”  → `n03`
`n03c` **Hatice:** “Sonrası hep pahalı olur. Şimdi söyle ya da götür.”  → `n03`
`n04` **Hatice:** “Bunu öderim. Otur; kısa değil.”  → `n05`
`n05` **Hatice:** “Kocam ruhsat harcı için borç aldı; kervanı bir kışta battı. Kefil aradılar, bulunmadı. ‘Aile kefili’ dediler.”  → `n06`
`n06` **Hatice:** “Sedef on bir yaşında. Elini tutup mühür mumuna bastırdılar. ‘Rıza’ dediler; kızım ağlıyordu.”  → `n07`
`n07` **Hatice:** “O gece uyudu, uyandıramadım. ‘Uyku hastalığı’ dediler. Şimdi yatak bedelini kapıda ödüyorum.”  → `n08`
`n08` *Kadın anlatırken kızını şimdiki zamanla anar: ‘Sedef sarı çiçeği sever. Sedef kediye ad koyar.’ Bir kez bile ‘severdi’ demez.*  
  ↳ *etki:* ipucu `clue_yatak_bedeli_ismail`  → `n09`
`n09` **Hatice:** “Gün gelirse bir yerde, birinin önünde söylerim. Bunu bil: söylemek benim bedelimdir.”  
  ↳ *etki:* bayrak `flag_tanik_sedef`; ilişki Hatice +20; görev `q_uyku_sivas` → `st_3_done`

### 15.5 Dilimin doğrulaması

| Kod | Denetim | Durum | Ayrıntı |
|---|---|---|---|
| D01 | Her ‘next’ hedefi var | OK | [] |
| D02 | Her düğüm başlangıçtan erişilebilir | OK | [] |
| D03 | Her düğümden bir çıkışa yol var (sonsuz döngü yok) | OK | [] |
| D04 | Düğüm metni ≤140, seçenek ≤90 karakter ve boş değil | OK | [] |
| D05 | Konuşmacılar ‘narrator’ ya da bilinen NPC | OK | [] |
| D06 | Etkiler tanımlı tür ve bilinen kimliklere işaret eder (bayrak, ipucu, eşya, düğüm, görev, NPC, Perde) | OK | [] |
| D07 | Koşullar kapalı sözlükte ve bilinen kimlikleri kullanır | OK | [] |
| D08 | Her ‘route’ koşulsuz bir varsayılanla biter ve seçenekle karışmaz | OK | [] |
| D09 | Düğüm başına ≤5 seçenek; ton etiketleri geçerli | OK | [] |
| D10 | Kalıcı karar ve Perde bayrakları ilgili Perde’nin ‘sets’ alanında (ya da yan görev) | OK | [] |
| D11 | D02 seçenek bayrakları, özellik ve kazanım değerleri karar tablosuyla aynı | OK | {'flag_ruhsat_ode': ('kurnazlik', 8), 'flag_ruhsat_hagop_kefil': ('merhamet', 8), 'flag_ruhsat_direnis': ('yigitlik', 8)} |
| D12 | Yasaklı klişe/erken ‘Konsey’ adı yok (P24’e dek) | OK | [] |
| D13 | Üç ana Perde diyaloğu (tüm dallar dahil) Perde sözcük bütçesinin ≥ %50’si | OK | toplam=1760; oran={'sp_01_pusula_dondu': 0.72, 'sp_02_muhurlu_zarf': 0.71, 'sp_03_kekik_murekkep': 0.54} |

**Ne doğrulandı:** grafın bütünlüğü (her düğüm ulaşılır, her düğümden çıkış vardır), kapalı sözlük, sınırlar (≤ 140 / ≤ 90 karakter), D02 seçeneklerinin karar tablosuyla özdeşliği, “Konsey” adının erken sızmaması, sözcük bütçesi.
**Ne doğrulanmadı:** *tonun iyi olduğu*, **mizahın tuttuğu**, seslerin ayırt edildiği (yalnız yazım listesiyle, §17.11), seçeneklerin *oyuncuya anlamlı hissettirdiği*, metnin küçük ekranda sığdığı (T9). Bunlar **okuma/oyun testi** işidir.

### 15.6 Dilimden çıkan yazım kalıpları (şablon olarak kullanın)

Aşağıdaki sekiz kalıp *dilimde gerçekten kullanılmıştır*; kalan 60 Perde’yi yazarken (ve yazılmış taslağı elden geçirirken) aynı kalıpları kullanmak hem maliyeti hem tutarsızlığı düşürür.

| # | Kalıp | Dilimde nerede | Neden işe yarar |
|---|---|---|---|
| 1 | **Köken varyantı → birleşme**: `route` kökene göre 3 kısa düğüm, sonra tek düğüm | `dlg_sp01_pusula_dondu` `n01` | Üç köken için üç sahne yazmak yerine **üç cümle**; maliyet ≈ +2 düğüm |
| 2 | **Tona göre cevap, sonra birleşme** (“şişe boynu”) | `n03` → `n03a/b/c` → `n04` | Dallanma *oyuncuya bir cevap borçlanır*, ama akış tek kalır; her ton ≈ +1 düğüm |
| 3 | **Kapılı seçenek + `lockedTextKey`** | `dlg_sp02_muhurlu_zarf` `n14` (≥ 60 akçe), `dlg_sp03_kekik_murekkep` `n04` (4 kekik) | Oyuncu *neden seçemediğini* okur; kapalı seçenek gizlenmez |
| 4 | **Karar = bayrak + özellik + ilişki** | D02: `dlg_sp02_muhurlu_zarf` `n14` (üç ton) → her dalın efekt düğümü (`flag_ruhsat_*`, özellik, ilişki) | Kararın hem *dünyada* (bayrak) hem *kişide* (özellik, ilişki) izi vardır (E-03) |
| 5 | **Aynı konuya iki tutum, bayrakla** | `dlg_sp02_muhurlu_zarf` `n20` `c3`/`c4`: `flag_ruhsat_hagop_kefil` var/yok | Önceki karar sonraki sahnede *farklı bir satır* üretir (yankı, ucuz) |
| 6 | **`once: true` ile “tüket” seçenek** | `dlg_sp03_kekik_murekkep` `n09`; `dlg_sp02_muhurlu_zarf` `n20` | Aynı soru tekrar sorulmaz; sahne döngüye girmez (D03) |
| 7 | **İpucu: sunum ≠ veri** | `cue` + `add_clue` iki ayrı efekt | Sunum (kar, ışık, ses) oyuna, ipucu Defter’e; ikisi bağımsız değişir |
| 8 | **Perde bitişi = `complete_perde` + kanca** | Her ana diyaloğun son düğümü | Ödül/açılım *Perde kartından* gelir (V14–V16); diyalog yalnızca *tetikler* |

> **Yazım notu.** Dilimin her sahnesi bir **amaç + engel + taktik** üçlüsüne dayanır (K3, §6.15); Hagop’un “soruyu soruyla yanıtlaması” ve Mahmut’un “usulen”i **ses imzasıdır** (§6.16). Başka bir karakter ya da Perde yazarken *kartı* (§6.10–§6.11) ve *sahne kartını* (§6.15) açın; dilimi *taklit* etmeyin, **kalıbını** alın.

<a id="s16"></a>

## 16. Örnek metinler: kilit sahneler, mektuplar, masallar ve damlalar

> **Bu bölüm neden var?** Bir hikâye kitabı yalnız iskelet verirse yazar “ses”i tutturamaz. Aşağıdaki metinler **referans taslaklardır [Ö]**: tonu, ritmi, bilgi/duygu/seçenek dengesini ve “bedel görünürlüğü” ilkesinin sahnede nasıl durduğunu gösterir. Oyuna girerken §15’teki gibi **≤ 140 karakterlik satırlara** ve JSON düğümlerine bölünürler (satır bölme kuralları §17.5). Kendi projenizdeki yazar bunları olduğu gibi kullanabilir ya da yeniden yazabilir; **değişmemesi gereken şey olay örgüsü bilgisi ve ipucu/bayrak kayıtlarıdır**, cümleler değil.

### 16.1 P07 · Han Gecesi: İlk Söz (kefalet töreni) — Kısım 1’in kapanışı

*Hedef süre ≈ 6 dk · ton: sıcak, loş, ilk “büyülü” an; büyü az, yük çok. Oyuncu bu sahnede Mühür Kanunları’nın ilk üçünü (Rıza, Kefil, Bedel görünürlüğü) **kural olarak öğrenmez, görerek anlar** (Sanderson’un 1. yasası: okurun anladığı kadar çözdürebilirsin).*

**Sahne 1 — Ocak Gecesi.** Yılın en uzun gecesinde Sultan Hanı’nın ocağına kimse yalnız odun atmaz; herkes bir kütük getirir. Sen ıhlamur kökü yongası bırakırsın, Dursun Usta bir avuç demir tufalı, Defne bir demet kekik. Ateş, her yeni armağanda bir tık yükselir.

Han doludur: kemençeci, iki çoban kardeş, Sivas’tan inen bir kilimci, Hagop’un sırtı dönükken sayıp durduğu on bir kâse. Kapı kapalı; Mahmut’un adamları bu gece mahzene inmeyi göze alamıyor, çünkü han geleneği der ki *ocak gecesinde ocağa dokunan, hanın hepsine dokunmuş sayılır.*

Hagop çay bardağını tezgâha bırakıp ayağa kalkar.

> **HAGOP:** Bu gece soru yok evlat; hikâye var. Ocak gecesi kuralı: önce hikâye, sonra hesap.

Masalı fısıldamadan ama kapıyı da dinletmeden anlatır: kuyunun dibindeki Pullu Hanım’ı, ona yol soran Camsab’ı, Camsab’a kefil olan çobanı (tam metin §16.7, **M1**). Camsab sözünü bozduğunda ölen olmaz; uyuyan olur: çoban. Hagop sesini yükseltmeden bağlar:

> **HAGOP:** Eskiler bu yüzden kefil olmadan önce bedelini sorar. Sözü bozan yürür gider; sözün ağırlığını omuzlayan yatar.

Ocağın dibinde Dursun kimseye bakmadan *“Örs yalan söylemez,”* diye mırıldanır. Defne gözlerini kapamıştır; dudakları masalın kelimelerini söylüyor gibi, ama kelimelerin yerine başka bir şey sayıyor gibi.

**Sahne 2 — Kefalet.** Hagop elini uzatır. *“Parçayı.”* Demir sandıktan çıkardığın taşı alırsın: avuç içi kadar, gri, bir kenarı kırık. Ocağın taşındaki oyuğa yerleştirirsin; oyuk tam bu şekilde: kimbilir kaç yüz yıldır bu parçanın eksikliğiyle yanmış bir ocak.

> **HAGOP:** Üç şey söyleyeceğim, hepsini aynı sırayla; aynı sırayla söylenen sözü kimse unutmaz. Bir: rızam var, kimse zorlamadı. İki: bedelini biliyorum, kimse saklamadı. Üç: pişman olursam bunu söylemek hakkımdır; ama ahit bozulursa bedeli ben öderim, sen değil.

> **SEN:** Hagop Usta, bunu yapmak zorunda değilsin.
> **HAGOP:** Zorunda değilim. ‘Rıza’ diye bir kelimenin bulunmasının sebebi bu.

*(Oyuncu, ahdin sözünü seçer; üçü de aynı bayrağı kurar, yalnız ton ve ilişki kazanımı değişir):*
- **[Merhamet]** “Bedel sana yük olmasın; olursa önce ben taşırım.” → Hagop: *“Fazla söz verme; az tut. Çok söz veren az tutar.”* (Merhamet +3)
- **[Hikmet]** “Sözümü kâğıda değil, yapılacak işe bağlıyorum.” → Hagop: *“Bu cümleyi Murad da kurardı. Ondan öğrenmedin, bende kaydı var.”* (Hikmet +3)
- **[Yiğitlik]** “Taşı sonuna götüreceğim.” → Hagop: *“Sonu görüp konuşmak kolay; sonu görmeden söylemek senin meziyetin.”* (Yiğitlik +3)

Hagop avucunu taşın üstüne bastırır. Ocak bir an söndü sanırsın; sönmez: alevler yerlerinde donar, kıpırdayan tek şey Hagop’un parmak aralarından sızan, süt rengi, soluk bir ışıktır. Avucun tam ortasına, yaşam çizgisinin üstüne bir iz oturur. Taşın yüzünde, bir kalemle yazılıyormuş gibi, tek bir kelime belirir: **SÖZ.**

Üç damga: senin avucunun sıcaklığı, Hagop’un avucundaki beyaz iz ve taşın üstündeki kelime. *İki avuç, bir kefil.* Kemençeci kazara bir nota çalar; kimse gülmez.

**Sahne 3 — Pusulanın ilk halkası.** Kapak heybende titrer. Çıkardığında, iğnenin çevresinde ince bir çizik sandığın şey altın bir halka olarak yanıyor: **ilk halka.** Yalnız sen ve Hagop görürsünüz; Defne ocağa bakıyor gibi yapar.

Han yatağa çekildiğinde Hagop avucunu çeşmenin altına tutar, sabunla ovar. *Çıkmaz.* Omuz silker.

> **HAGOP:** Çıkmayacağını biliyordum; ahit sürdükçe çıkmaz. (*Gülümser.*) Kınaya benziyor; sorarlarsa ‘kına’ de.

Cebinden ikinci mektubu çıkarır: *“Ocak gecesi, ilk halka yanınca ver.”* (**L2**, §16.5.) Ankara. Ahi Baba Süleyman. Sandıktan çıkan Ahi geçiş fermanı: *“eline, beline, diline”* sınavının kapısı.

> **SEN:** Mahmut ne olacak?
> **HAGOP:** Mahmut yarın sabah ocağın üstüne bir yazı yazacak; ocak bir şey demeyecek. Ben kırk yıldır bu handayım; o yazıdan çok soğuk kış gördüm.

Dışarıda kar, Sivas’a, Gökçepınar’a, Ankara yoluna aynı yumuşaklıkla yağıyor. İlk halka yanıyor; beşi karanlık. *Her biri başka birinin avucuna bağlı.*

**Kayıtlar:** bayrak `flag_kefalet_sivas`, `flag_m1_dinledi`; ipucu `clue_kapak_halka`; meyve `fs_ruhsat_damgasi` (kırmızı mührün avuç izi = ak damganın aynası); ödül 210 akçe (kanon `st_4_divrigi_ferman`); açılan: İç Anadolu bölgesi. **Kanca:** mektup #2.

---

### 16.2 P32 · Büyük Koğuş (orta nokta: hakikat)

*Hedef süre ≈ 7 dk · ton: sessiz dehşet, ahlâkî karmaşa. **Kural:** kötü adam kimseyi yenmek zorunda değildir; bu sahnede “kötü” olan şey bir düzenin iyi niyetli işleyişidir. Oyuncu hiçbir şeyi çözmez; yalnız görür.*

**Sahne 1 — Koğuş turu.** Efes Şifaiyesi’nin Büyük Koğuşu eski bir bazilikanın tonozları altındadır; duvarda solmuş bir fresk: yedi genç, bir mağara, yedisi de uykuda. Kadı Nusret Efendi freskin önünde durur, sanki bir müşteriyi vitrine getiriyor:

> **NUSRET:** Efes’in uyuyanlara hep bir yatağı olmuştur. Biz yalnızca geleneği sürdürüyoruz.

Sıralar halinde yüzlerce yatak. Her yatağın başında küçük bir kandil, her yatakta bir uyuyan; ve her uyuyanın açık avucunda, **aynı yerde**, süt rengi, soluk bir iz. İlk bakışta tavandaki kandillerin ışığı sanırsın. Sonra fark edersin: izler *nabız gibi* yanıp sönüyor ve hepsi **aynı anda.** Yüzlerce avuç, tek bir kalbin ritmiyle.

Zeytinci Ayşe sıraların arasında bir yüz arar; bulduğunda adımları yavaşlar. Hasan. Ayşe’nin kocası, üç yıl önce bir akşam “biraz dinleneyim” diyerek yatmış ve kalkmamıştır. *“Uyku hastalığı,”* demişlerdi. Ayşe Hasan’ın elini tutar. Hasan’ın avucundaki iz, Ayşe’nin dokunuşunda **bir kez daha parlar.**

> **AYŞE:** Beni tanıyor.
> **NUSRET:** (*usulca*) Hepsi tanır; kimse uyanmaz. Bu hastalığın en merhametsiz yanı.

Üç yatak ötede Eleni durmuştur; bir yatağın baş ucunda, ellerini arkasına bağlamış, denizci gibi, sallanan bir güverteye karşı dengesini korur gibi. Yatakta tayfası **Kostas** yatıyor: yıllardır uyanmıyor; yatak bedelini her mevsim Eleni ödüyor, kimseye söylemeden (P30’da dolaylı olarak duymuştun, şimdi görüyorsun).

> **ELENİ:** Fenere yağ almaya geldiğimi sanıyordu. Ben ona yatağın kirasını getiriyordum.

**Sahne 2 — Nusret’in savunması.** Eleni’nin sessiz öfkesi, Nusret’in kayıt defterinden daha yüksek sesli. Nusret savunmaz; **anlatır**, çünkü kendini haklı bilen biri savunma gereği duymaz:

> **NUSRET:** Hastalarımız huzurla yatıyor. Yatak bedelini ailesi öder; ödeyemeyenin yatağı kapanır. Kapanan yatak, kimsenin uyanması demek değildir: uykusu *beslenmeden* sürer. Biz bu insanları ölümden tutuyoruz, kadınlar için, çocuklar için, kimsenin bilmediği bir borcun karşılığında. Siz buna *makine* diyeceksiniz. Ben *hizmet* diyorum.

Defterin bir sayfası açıktır: sıralı rakamlar, her satırın sonunda küçük bir **ak damga** çizimi ve bir yatak numarası. Satırların hiçbiri *uyandırma* diye bir masraf kalemi içermez.

> **SEN:** (*oyuncu seçer*) [Merhamet] “Bedel yalnız ailelere mi yazılı?” · [Hikmet] “Uyuyanlar *kimin için* uyuyor, Efendi?” · [Yiğitlik] “Bu defteri başka bir yerde okutacağım.” → *Nusret cevabını vermez; defteri kapatır ve çok yavaş sayfa çevirir.* (**fs_nusret_vicdan**: Muhakeme’de iç tanık olabilir.)

**Sahne 3 — Tonik sandıkları.** Defne koğuşun arka kapısındaki yük masasında durur. Sandıklar: kekik yeşili mumla mühürlü; her kapağın üstünde Murad’ın usta damgası, bir örs, üç çizgi. Defne bir şişeyi kokuya tutar; **kekik, ay çiçeği, bir damla bal.**

> **DEFNE:** On dört sandık. Her kış. Ben hazırladım… ne işe yaradığını *bilmeden*. Bilmek istemeden, daha doğrusu.

Murad’ın ağı, yıllardır uyuyanları **yaşatıyor.** Böylece uykunun *beslenmesi* kolaylaşıyor, yatak bedelleri düzenli ödeniyor, düzen kesintisiz işliyor. İyilik, makineye yağ olmuş. Defne’nin elinde tutulan şişe, onun kekik elleri kadar sıcak değil artık.

Eleni, koğuşun kapısında, ağır bir limana girerken konuşan biri gibi konuşur:

> **ELENİ:** Bir kefili uyandırırsak kimin ahdi yanar?

Kimse cevap vermez. Çünkü soru, sorulduğu andan itibaren hikâyenin geri kalan yarısıdır.

**Kayıtlar:** bayrak `flag_kogus_goruldu`; ipucu `clue_buyuk_kogus`, `clue_ak_damga_hepsi`; meyve `fs_selma_baba`, `fs_hasan_uyku`, `fs_kostas`, `fs_yatak_bedeli`, `fs_defne_tonik`; ifşa **R6** (Uyku hastalığı yok: uyuyanlar kefil). **Kanca:** Eleni’nin sorusu → `fs_uyanis_riski` (P42, P56, P61’de karşılık bulur).

---

### 16.3 P41 · Gölge’nin Yüzü (yüzleşme ve karar D15)

*Hedef süre ≈ 7 dk · ton: yakın plan, nazik, acı. **Kural:** Soruşturma sahnesinde kanıt masası bir “bulmaca”dır, ama asıl sahne itiraftan sonra başlar. Oyuncunun hükmü (affet/cezalandır/çift ajan) **dünyada** (Muhakeme’de, sondaki D yolunda) sonuç doğurur.*

*Varyant notu (D05 `Kerem yoldaş olsun mu?`, P09):* Kerem yoldaşsa (`flag_kerem_yoldas`) sahne “yoldaşlar sofrası”dır ve Kerem çorbaya senin yanında oturur; reddedildiyse (`flag_kerem_reddedildi`) Kerem “tesadüfen” Galata’dadır, kapıdan yüzü gülerek girer (sahnenin ilk satırı bu iki durumda farklıdır; sonrası aynıdır).

**Sahne 1 — Kanıt masası.** Galata’da Kirkor’un hanı; gece. Kirkor masayı boşaltmış, bir kâse mercimek çorbası koymuş (*“kimse aç yargılanmaz”*) ve kapının dibine çekilmiştir. Nuri kapıda bir omuz bulmuş, fısıltısını tutmaya çalışır.

Kerem karşına oturur; yol notları defteri yanında, yüzü her zamanki gibi güler. Sen dört şeyi sırayla masaya koyarsın:

1. **Kâğıt.** Defterinden yırtılmış bir sayfa; ışığa tutunca üç hilal filigranı. *Aynı kâğıt: sahte Matteo mektubu.* (`clue_kerem_kagit`)
2. **Varış çizelgesi.** Gittiğin her yerde Kerem *bir adım önce* oradaydı: Haymana, Gülek, Efes, İstanbul. (`clue_kerem_hep_once`)
3. **Yatak makbuzu.** Efes Şifaiyesi’nden bir makbuz: yatak 114, *Hümeyra.* (`clue_yatak_makbuzu`)
4. **Mürekkep.** Bu akşam sana verdiği not; *“sabah yazdım”* demişti. Parmağını sürersin: leke bırakır. (`clue_taze_murekkep`)

Kerem gülümsemeye devam eder ve anlatmaya başlar: makbuzun nasıl geldiğini. *“Beypazarı’nda bir sahaf var, sarı bir papağanı var, adı Çiğdem; papağan bir kitabın arasından düşürdü, ben aldım…”* Anlattıkça ayrıntı çoğalır: papağanın ayağındaki halka, sahafın bıyığı, o gün yağmurun yönü.

> **SEN:** (*oyuncu seçer*) [Hikmet] “Yalan söylerken ayrıntı artırıyorsun, Kerem.” (+ ipucu: `clue_golge_birlesik`)

Kerem’in gülümsemesi bir saniye daha sürer; sonra tutunamaz.

**Sahne 2 — İtiraf.** Kerem çorbanın kaşığını bırakır. Sesi hiç yükselmez.

> **KEREM:** Yol notlarımda her sayfanın sonunda bir satır boş bırakırım. Kendime ayırdığım satır: *‘Bugün kimi sattım?’* Hümeyra’nın adı o satırda yedi yıldır yazılı.

Konsey’in muhbiri “Gölge” odur; ama hikâyenin bir yarısı daha vardır: *Hümeyra’nın yatağı* her yeni “rapor”la bir mevsim ucuzlar; Kerem de kız kardeşi uyanmasın diye değil, **ölmesin diye** yazıyordur. Parçaların yerini Konsey’e hiç söylememiştir:

> **KEREM:** Söylemedim, çünkü sen bana hiç söylemedin. Bunu bir erdem sanma. Bir eksiklikti.

Kirkor sessizce bir bardak çay getirir, bırakır, gider. Nuri’nin gölgesi kapıdan çekilir; bu gece ilk kez kimseye bir şey fısıldamayacaktır.

**Sahne 3 — Karar (D15 `d_kerem_hukmu`).** Üç yol:
- **[Merhamet] Affet.** *“Yazılmamış satırı beraber yazarız.”* → `flag_kerem_af`: Muhakeme’de Kerem kendi sesiyle itiraf eder (+2 ağırlık); gizli son D’nin şartlarından biri.
- **[Yiğitlik] Cezalandır.** *“Bir daha bana yaklaşmayacaksın.”* → `flag_kerem_ceza`: Kerem Konsey’e döner; Hümeyra’nın yatak bedeli artar. (Bu, ceza değil, *sonuç*: oyuncu acı tatlı bir hesabı yapabilir.)
- **[Kurnazlık] Çift ajan yap.** *“Konsey’e yazmaya devam et, ama ben dikte edeyim.”* → `flag_kerem_cift_ajan`: Muhakeme’de itirafı, ama tam değil (+2); D yolu kapanır.

Hangisini seçersen seç, Kerem aynı cümleyi söyler:

> **KEREM:** Bana son bir görev ver; ya da hiç verme.

**Kayıtlar:** ifşa **R9**; bayraklar `flag_kerem_af|ceza|cift_ajan`; meyveler `fs_kerem_kagit`, `fs_kerem_hep_once`, `fs_makbuz`, `fs_taze_murekkep`, `fs_kerem_not`; yan görev `q_gonul_kerem` (evlilik adaylığı: yalnız Af ile ve rel ≥ 90).

---

### 16.4 P62 · Kadim Mühür (final seçimi, D14 `act3_kadim_muhur`)

*Hedef süre ≈ 8 dk · ton: sakin, ağır, bedel-merkezli. **Kural:** Hiçbir seçenek “doğru” değildir; her birinin **görünür bir bedeli** vardır ve bedeli kimin taşıyacağı (kefaletin tanımı) seçimin asıl içeriğidir. Oyuncunun özellik düzeyi yalnız seçeneğin **kalitesini** (güçlü/kırılgan) belirler; seçenek her zaman seçilebilir (kanon: D14 üç seçenek). Dördüncü yol yalnız koşullar sağlandığında görünür.*

**Sahne 1 — Altı kapağın birleşmesi.** Bedesten’in mühürhanesi: altı kemerli, tek odalı, tavanı kitaplık gibi duvara oyulmuş alçak bir mahzen. Ortada, avuç biçimli bir oyukla yontulmuş yassı bir taş masa. Altı Parçayı sırayla oyuğa yerleştirirsin: SÖZ, EMEK, RIZA, SIR, VAKİT, KEFALET. Pusula gövdesi ortaya, kapak üstüne. Salon boş değildir: altı Kefil, altı kemerin altında, Muhakeme’nin son gününde oradadır (Hagop, Süleyman, Temel, Belkıs, Eleni, Emine).

Her yerleştirişte ilgili Kefil avucunu kaldırır ve avucundaki ak damga bir kez yanıp söner: **Hagop (SÖZ), Süleyman (EMEK), Temel (RIZA), Belkıs (SIR), Eleni (VAKİT), Emine (KEFALET).** Altı avucun ışığı sonunda aynı anda yanar; yüzlerce uyuyanın avucu bir kez daha, bu kez daha derin, parlar. Mühür tamamlanmıştır. *Pusulanın iğnesi ilk kez durur.*

**Sahne 2 — Kimsenin istemediği taş.** Zümrüt kapıda durur; elinde hiçbir şey yok.

> **ZÜMRÜT:** Bunu bana vermeyin. İyi niyetli bir elin bir kez nasıl yanıldığını artık biliyorum. Bir kez yanılmak, yirmi dört yıl sürebilir.
> **MURAD:** (*ilk kez herkesin önünde, yavaş*) Bana da vermeyin. Bir kez bırakıp kaçtım. Aynı eli iki kez güvenmeye zorlamam.

Defne sana bakar; gözleri “ne yapacaksan *bedelini bilerek* yap” diyor. Hagop elini hiç saklamıyor.

**Sahne 3 — Kimin avucuna, hangi bedelle? (D14)** Mühür sorar; **söz söyleyerek değil, avuç isteyerek.** Dört yol, hepsi bir *bedel cümlesi* ile:

**A · Altı Ahit** *(Merhamet; güçlü biçim: ≥ 4 oy bayrağı + Ahi icazeti).* *“Mührü altıya bölüyorum: her bölge, kendi süresiyle ve kendi kefiliyle.”* Altı avuç yeniden yanar; her biri *kendi* ahdini yazar: üç yıl, beş yıl, yedi yıl; **hiçbiri süresiz.** Kızıl Mühür Konseyi yetkisini bırakır, danışma kuruluna döner. **Uyuyanlar bir mevsimde, birer birer uyanır.** *Bedel:* her yıl altı handa bir **Kefil Sofrası** kurulacaktır; yük kimseye ait değil, hepsine aittir. *Kırılgan biçim:* reformlar bir on yılda aşınır, Rüstem’in sigortası karaborsada sürer.

**B · Altın Kervan** *(Kurnazlık; güçlü biçim: Kurnazlık ≥ 60 ve [Zümrüt ortaklığı ya da ≤ 3 oy]).* *“Makineyi dağıtmayacağım; yönetilebilir kılacağım.”* Konsey’in defterleri senin masana akar. Kefalet gönüllü ve ücretlidir; **her mevsim bir kefil rotasyonu seçersin.** Refah ve düzen gelir. Zehra yönetilen uykuda kalır. *Bedel:* **örtük** — kendi adına sigorta satan bir makinenin başındasın; her sabah bunu hatırlamak zorundasın. *Kırılgan biçim:* makine seni yutar.

**C · Uyuyan Bekçi** *(Yiğitlik ya da Hikmet; her zaman seçilebilir).* *“Bütün bedeli ben alıyorum.”* Mühür senin avucunda tek ve süresiz bir ahit kurar; **diğer bütün uyuyanlar hemen uyanır**, sen her Zemheri’de yatarsın. *Hagop’un satırı:* *“Hoş geldin evlat; çay taze.”* Her kış sonunda uyanıp ilk onu duyarsın. **C2 · Murad’ın Fedası** (Murad affedildiyse): bedeli yarıya bölersiniz; kışları sırayla uyursunuz.

**D · Üç Gün Kanunu** *(gizli; yalnızca 6 oy + Hızır izi ≥ 3 + Kerem affı + Murad affı + Karakaş kazanıldıysa görünür).* *“Mührü tutmuyorum, kırmıyorum; yola bırakıyorum.”* Mührü kimsenin avucuna vermezsin; altı Kefil’in (ve Zümrüt’le Murad’ın) avuçları taşın üstünde tek tek **geri çekilir**. **Hiçbir şey olmaz** — bir an. Sonra Hagop elini taşın üstüne koyar ve *ucunu kapatır:* taş toz olur. Hagop tozu han işi bakır bir tasa toplar: *“Ocağa götüreceğim; han bir bina değil, bir bekleme biçimidir.”* **Garanti bitti; güven yeniden risktir.** Uyuyanlar bir yıl boyunca yavaş yavaş uyanır, kimse zorlanmaz; ahit, *herkesin* biraz taşıdığı bir yük olur: **“üç gün soru yok; dördüncü gün hâl hatır.”** (Toz, P63’te Sultan Hanı’nın ocağının külüne karışır; M3.)

**Sahne 4 — Çatlak.** Mühürhane boşalırken pusulanın iğnesi, Sivas’ı gösterdikten sonra, bir an titrer ve **güneydoğuya** kayar: Sultan Hanı’ndaki Kapı Taşı’nın kenarında incecik bir çatlak uzamıştır (Hagop’un “ocak bir an durdu” sözü P63’te bunu doğrular). **Yedinci Kapı.** (§18.)

**Kayıtlar:** `act3_kadim_muhur` kalıcı karar; bayrak `flag_son_a|b|c|c2|d`; kanon *adım* ödülü `st_16_istanbul_final` **500 akçe** (tüm yollarda); kanon *seçenek* ödülleri [P]: A `opt_act3_seal` Merhamet +25 · 700 akçe · `item_pot_ebedi` · +%15 zanaat hızı; B `opt_act3_empire` Kurnazlık +25 · 1 000 akçe · `item_armor_kaftan` · +%15 pazar kârı; C `opt_act3_awaken` Yiğitlik +25 · 700 akçe · `item_helm_karacelik` · Savaş +10; üçünde de kanonda **+10★** yazılıdır (çelişki E-09: bkz. §2 ve §19, “Miras Mührü” önerisi); D kanonda yoktur **[Ö]**: *Hızır’ın Kıymığı Tılsımı* + küçük han bonusu.

---

### 16.5 Murad’ın mektupları (L1–L9)

*Ses kartı: zanaat benzetmesi, kuru şefkat, imza yalnızca “M.”. Mektuplar **önceden yazılmıştır** (L1–L7: Murad “ölmeden” önce; her biri bir **taşıyıcıya** bırakılmıştır ve belirli bir tetikte verilir); **L8–L9 canlı yazılmıştır** (Murad bulunduktan sonra).* Taşıyıcı tablosu §13.9’dadır (kim, nerede, neden o kişi).

**L1 · Hagop (P02)** — *“Evlat, bunu okuyorsan pusula dönmüştür ve ben yanılmışım: kapıların kazılmasına bir yıl daha vardı sandım. Ana yola henüz çıkma. Önce Gökçepınar’da Defne’yi bul; elin demirle konuşuyor, dilini de öğren. Bozkır Kurtları’na güvenme. Hagop’a güven, ama onu sıkıştırma: sözünün ağırlığı sana değil, ona ait. ‘Kimseye güvenme’ demiştim sana bir zamanlar. Yarısı doğruydu. Öbür yarısını yazmaya vaktim olmadı. — M.”*

**L2 · Hagop (P07)** — *“Evlat, Hagop avucundaki izi gizlemeye çalışacak; sen görmemiş ol. Görmüş olmak, bir borcu hatırlamaktır. Ankara’ya git. Sandıktan çıkan geçiş fermanını Ahi Baba Süleyman’a göster; “eline, beline, diline” sınavından geçmeden kapı açılmaz. Kimseye anlatma. Anlatırsan söz havaya, havadan kulağa, kulaktan deftere geçer. — M.”*

**L3 · Kervancı Mehmet (P14)** — *“Evlat, Bozkır’ı geçtiysen ya köprü kurdun ya anlaşma yaptın ya kılıç çektin. Hangisi olduğunu bilmeden yazıyorum, çünkü hangisi olsa aynı şeyi söylerdim: kuzeye git. Karadeniz’de sis fener gibidir; neyi göstermediği, neyi gösterdiğinden önemlidir. Fenersiz bir kadırga seni bulur; kaptanı fenersiz seyreden birini tanır, sen de tanırsın. Korkma; sisin içinde herkes birbirine eşit uzaklıkta durur. — M.”* *(Mehmet kâğıdı sayfa arasında sakladığı için “yazılmayan sayfa” der; **Rakam ve Sır** arkı.)*

**L4 · Ferhat Reis (P21)** — *“Evlat, güney kokuyla konuşur. Kimyon ‘geçit açık’ der, safran ‘tehlike’, karabiber ‘yalan’. Her kokuyu aynı kâseye koyarsan hepsi yemek olur, hiçbiri anlam. Gülek’te Belkıs var. Ona yalan söyleme; eksik söylersen anlar, yalan söylersen mağara unutmaz. — M.”*

**L5 · Zeynep (P28)** — *“Evlat. Ege. Eleni. Fener yanmıyorsa nedenini sor; yanıyorsa daha çok sor. — M.”*

**L6 · Eleni (P35)** — *“Evlat, bunu yazarken elim titriyor; ‘kimseye güvenme’ derken kendi sözümle çelişiyorum, biliyorum. İstanbul’da kimseye güvenme. Yalnız Emine’nin tezgâhında bekle: o dokuduğunu bozmaz. (Bu satırı yazmak için üç kâğıt harcadım. Ustalık, çöpe attığın kâğıtta saklıdır.) — M.”*

**L7 · Dursun Usta (P42)** *(en kötü an; Dursun mektubu hiçbir şey söylemeden örsün üstüne bırakır)* — *“Evlat, bunu okuyorsan ya sonuna geldin ya dibine; ikisi de aynı yerdir. Göreme. Kapadokya’da, Defne’nin bildiği bir eşikte. Orada benden fazlasını bulacaksın, belki de istemeyeceğin kadarını. Kızma bana; kızacaksan Defne’ye de kız. Ama kızdıktan sonra gel. — M.”*

**L8 · Defne’nin elinden (P49, canlı)** — *“Evlat, bedel görünür olduktan sonra güven başlar. Bunu otuz yıl geç öğrendim. Pusula artık altı avucu gösteriyor; her birinin yanında bir isim var, her ismin arkasında bir yatak. Muhakeme’nin bedeli şu: salonda hiçbir Kefil avucunu saklayamaz; altı ak damga herkesin gözü önünde açılacak. Bunu onlardan ben isteyemem; sen isteyeceksin, bedelini söyleyerek. Kimse kimseye borçlu değil; herkes herkese bir parça borçlu. — M.”*

**L9 · Murad’ın kendi elinden (P56, canlı)** — *“Evlat, çorbayı sen içirdin. Artık bu kapıdan ben değil, sen geçeceksin. Kapının öbür tarafında ne var bilmiyorum; ben hep bu yanında durdum. Seni ilk gördüğümde ‘bu çocuk bir gün benden iyi usta olacak’ dedim ve haksız çıktım: iyi usta olmadın, iyi **kefil** oldun. İkisi aynı şey değil. Kapıyı kapatırken el ele tutun. — M.”*

---

### 16.6 Sahte mektuplar (F1, F2) ve “nasıl anlaşılır”

**F1 · Rüstem’in elinden (P28): “Matteo’nun” mektubu** *(yarı gerçek, yarı sahte; üç hilal filigranı)*

> *Aziz dostum Rüstem Ağa,*
> *Murad Usta’nın eski rota haritasının kopyasını geçen sonbahar size gönderdim; bundan sonra da izini bildireceğim, tek şartım borcumun silinmesi. Son haber: parçalar Sivas’tan çıktı.*
> *Saygılarımla, M. Conti*

*İlk cümle **doğru**: Matteo gerçekten rota haritasını babasının borcu için bir kez sattı (günahı gerçek). İkinci cümle **sahte**: Matteo bunun devamını *hiç* yazmadı. Üç hilal filigranı Rüstem’in sigorta kâğıdına aittir; Kerem’in defteriyle aynı kâğıt (R5).*

**F2 · Nuri’nin ağzından (P36): “Hagop’un” mektubu**

> *Hanım Başkâtip,*
> *Parçanın yerini söylerim; yeter ki hancının sözü bir kâğıda geçsin. Kefaletim hâlâ ayakta.*
> *Hagop*

*Hagop **‘ğ’yi** bir çentikle yazar; mektuptaki ‘ğ’ler **yaylıdır**: bir kâtibin eli (R-iz: `clue_f2_kuyruksuz_g`). Daha önemlisi, Hagop’un **sözlerinin dili** bu değil: “yeter ki” hiçbir zaman onun ağzından çıkmaz.*

**Sahte mektup tasarım ilkeleri [Ö]:** (1) sahte, **gerçek bir günaha** yaslanmalı (oyuncunun şüphesi *makul* olsun); (2) ayırt edici iz oyuncunun **önceki sahnelerde gördüğü** bir ayrıntı olmalı (adil ipucu, §8.5); (3) oyuncu mektubun sahteliğini **fark edemezse bile** sonuç mantıklı olmalı (Matteo’ya karşı sertlik, sonradan telafi edilebilir).

---

### 16.7 Üç masal (M1–M3)

**M1 · “İlk Söz” (P07; Hagop anlatır)** *(Şahmeran–Camsab motifinin han uyarlaması [W: Şahmeran, Tarsus; Camsab/Cemşab; Lokman Hekim varyantları]. Anlatı çerçevesi: Türk masal tekerlemesi [W].)*

> *Evvel zaman içinde, kalbur saman içinde, develer tellal, pireler berber iken…*
> *Yol ilk açıldığında han yoktu; yalnız bir kuyu vardı. Kuyunun dibinde Pullu Hanım yaşardı: yarı kadın, yarı yılan, bütün sözlerin anası. Kuyuya bir yolcu düştü: Camsab. Çıkmak için yardım istedi. Pullu Hanım dedi ki: ‘Sana yol veririm. Bir şartım var: yerimi kimseye söylemeyeceksin.’ Camsab: ‘Söz.’*
> *Pullu Hanım bir somun ekmeği ikiye böldü; yarısını ona verdi, yarısını kendi yedi. ‘Bu ahdimizin mührü,’ dedi. ‘İkimiz de yedik, ikimiz de bağlıyız.’*
> *Camsab’ın bir çoban dostu vardı, adı Kor. Kor dedi ki: ‘Camsab sözünü tutar; ben kefilim.’ Kuyunun ağzında avucunu bir taşa bastı.*
> *Aradan yıllar geçti; vezir hastalandı; derdine ‘Pullu Hanım’ın eti’ deva dendi. Camsab zindana atıldı, sıkıştırıldı; yeri söyledi.*
> *Pullu Hanım’ı öldürdüler mi? Hayır. Ahit bozulduğu için Hanım **‘sözü’** değil **‘kefili’** cezalandırdı: çoban Kor uyudu. Uyudu ve bugüne dek uyuyor. Camsab, utancından bir daha dönmedi.*
> *O günden beri hanlarda ilk üç gün kimseye soru sorulmaz: çünkü Camsab’ın bir gün dönmesi, Kor’un bir gün uyanması umuduyla, **her yolcunun kefilsiz karşılanması** gerekir.*
> *Gökten üç elma düştü: biri anlatana, biri dinleyene, biri gönlünden geçene.*

*(Not: “Üç elma” formülü Anadolu masal kapanışıdır [W: bilgenc/dergipark masal tekerlemeleri]. “Pullu Hanım”, “Kor”, “Camsab’ın dönüşü” **bu projeye özgü uyarlamadır [Ö]**; Şahmeran efsanesi tarihî bir olay değildir.)*

**M2 · “Uyuyan Kefiller” (P34, Ocak Geceleri, Efes; Konsey’in kürsü masalı)** *(Yedi Uyurlar motifinin propaganda kullanımı [W: Ashab-ı Kehf — Efes, Tarsus ve başka yerler rekabetli iddialar]. Anlatıcı: Konsey’in meddahı.)*

> *Efes’in dağında bir mağara, mağarada yedi genç; Kara Kış’ın acısını yüklenmiş, kendi rızalarıyla uyumuş. Onlar seçilmiştir. Onların uykusu bir lütuftur. Kıtlık bitti; ambarlar doldu; yüz bin kişi doydu. Bu yüzden uyuyanları **kimse uyandırmaz**: uykuları bir ibadettir.*
> *Ve bilin ki onlar, **aç doyana dek** uyuyacak.*

*Gizli ayrıntı (R11 ipucu `clue_m2_orte`): masalda **“aç doyana dek”** nakaratı ahdin gerçek metninden alınmıştır; Konsey bunu kutsal bir söz sanıp kürsüde tekrarlar, oysa *ahdin kusuru* tam budur: **süre sınırı yoktur.***

**M3 · “Üç Gün Kanunu” (P63, epilog; Hagop anlatır)**

> *Sultan’ın hanına ilk gelen yolcunun adı sorulmazmış. İlk gün çorba, ikinci gün ocak, üçüncü gün yatak; dördüncü gün hâl hatır. Güven, bu üç günde bedelsiz verilen bir ödünçmüş: ‘Sana bir şey borçlanmadım ama sana borçlu da bırakmıyorum.’ Dördüncü gün borç doğarmış: tanışmanın borcu. Borcun adı **hâl hatırmış**.*
> *Çoban Kor hâlâ uyuyormuş; ama her yolcu bir kefilsiz karşılandığında, uyuyan çobanın avucunda bir damga biraz daha solarmış.*
> *Bu yüzden diyorlar ki, han bir bina değil; **bir bekleme biçimidir.***

*(Dayanak: kervansarayda üç gün ücretsiz konaklama geleneği vakıf şartıdır [W: TDV İslâm Ansiklopedisi, Kervansaray]; Sultan Han’ın bu kuralı yazdırdığı iddiası **[?]** doğrulanmadı — kitabımızda üç gün kuralı, Hagop’un hanının *eski kuralı* olarak kurgulanır [Ö], P50’de geri getirilir.)*

---

### 16.8 Oyuncuya gösterilen “belge” metinleri

**Pusula kapağı (tam yazı; P1’de yarısı görünür, P46’da kekik buharıyla tamamı)**

> **KİMSEYE GÜVENME — BEDELİNİ BİLMEDEN.**

**Ahit Metni (P46; pusula kapağının altında; altı satır, her satır bir Kapı)**

1. **SÖZ** — *Söz verdim; sözümün ağırlığı omzumda.*
2. **EMEK** — *Emeğimi koydum; elimin işi tanığımdır.*
3. **RIZA** — *Kimse zorlamadı; dilediğim için dedim.*
4. **SIR** — *Sırrı sakladım; yüzümü açmadım, yalan söylemedim.*
5. **VAKİT** — *Vaktimi verdim; süresi bellidir, ucu açık kalmasın.*
6. **KEFALET** — *Kefilim var; bedelini bilen biri benim için durdu.*

**Kara Kış ahdi (Zümrüt’ün kusurlu yazımı; P46)** — *“Bütün aç doyana dek bu ambarın kefili olacağız.”* (Eksik olan: **“…ya da on iki ay dolunca.”** Beşinci satır (VAKİT) *tam bu eksiğin düzeltmesidir*: **ucu açık kalmasın.**)

**Mühür Kanunları (oyuncuya, Defter’de, yalnızca öğrendikçe dolan kart)**

| # | Kanun | Oyuncuya görünen cümle | Nasıl öğrenilir |
|---|---|---|---|
| 1 | Rıza | “Mühür, yalnız avucunu kendi isteğiyle basanı bağlar.” | P7 töreni; P38 (zorlu rızanın ruhu); P60 (iddia: zorla rıza) |
| 2 | Kefil | “Her ahdin bir kefili olur; ahit bozulursa kefil uyur.” | P6 (Hagop ‘kapı’yı anlatır); P32 Büyük Koğuş |
| 3 | Karşılıklılık | “İki avuç, bir kefil: üç damga.” | P7 töreni |
| 4 | Süre | “Her ahit ya yerine gelir ya süresi dolar; süresiz ahit yalnız Kadim Mühür’le kurulur ve çözülür.” | P46 Ahit Metni, P49 pusula |
| 5 | Bedel görünürlüğü | “Kefilin avucunda soluk bir iz belirir; uyuyanlarda parlar.” | P2 (Hagop’un avucu); P6 (Sedef’in izi); P32 (yüzlerce parlayan avuç) |

*(Konsey’in boşluğu: **zorlu rıza**. Rıza kuralı “yalnız kendi avucunu basanı” der; Konsey bir çocuğun elini tutup mühür mumuna bastırarak kuralın *harfini* yerine getirir, *ruhunu* çiğner. Bu, Sanderson’un 2. yasasının (sınırlamalar, güçlerden önemlidir) hikâyeye dönük karşılığıdır.)*

---

### 16.9 Anlatı damlası örnekleri (12) — çevrimdışı/boşta anlar için

*Damla (drip) = oyuncu bir şey yaparken (toplama, üretim, yolculuk) araya giren, **seçenek istemeyen** 1–3 satırlık anlatım. Koşullar (§14.6) kapalı sözlükten gelir. Her damla bir kez gösterilir (`once`), ya da bekleme süresi vardır (`cooldownGameDays`).*

1. *[Sivas · kış · gece · han]* “Hagop ocağa bir kütük atar, sayımı hâlâ yapıyor gibi gözlerini kısıp salona bakar. ‘Kâse on bir. Yolcu on bir. Bir şey eksik,’ der.”
2. *[Gökçepınar · kekik toplama ≥ 20]* “Parmaklarında kekik, aklında Murad’ın el yazısı. Kokunun bir yazıyı saklayabildiğini düşünmek bir hayli tuhaf.”
3. *[Ankara · Kızıl Ölçü tebliği sonrası]* “Pazarda tüm terazilerin kefesi aynı yönde sallanıyor. Biri ‘adalet’ diyor; biri ‘aynılık’. Bunun farkını Süleyman Usta’ya sorarsın.”
4. *[Karadeniz · sisli sabah]* “Feneri yakmadan yürürsün; sisin içinde kimse kimseden uzak değil. Murad’ın cümlesini hatırlarsın, hâlâ ona kızamıyorsun.”
5. *[Akdeniz · baharat tezgâhı]* “Safran kokusu burnuna çarpar: tehlike. Etrafına bakınırsın. Etrafta yalnız kuru üzüm satan bir çocuk.”
6. *[Ege · Ocak Geceleri öncesi]* “Fener yanıyor. Eleni sormadan bilir: ‘Yanıyorsa daha çok sor, dedi değil mi?’”
7. *[İstanbul · Kapalıçarşı]* “Bedestenin kubbesinin altında sesler yankılanmaz; çarşı kendi sessizliğini satın almış gibi.”
8. *[herhangi · avucunda ak damga taşıyorsan]* “Avucundaki iz bu akşam bir an daha belirgin; kime kefil olduğunu çok iyi biliyorsun. Bu, rahatlatıcı değil ama doğru.”
9. *[Göreme · tüf kayalar]* “Peri bacalarının arasında rüzgâr, uzaktaki bir kapının gıcırtısını yüzlerce kez tekrarlıyor. Bir tanesi gerçek.”
10. *[Sivas · Şifaiye kapısı]* “Hatice her sabah şalını biraz daha çeker. Kapı hâlâ kapalı; ama sana artık ‘kapıya bir yer daha var’ diyor.”
11. *[Zehra/Nare/Hümeyra anıldığında]* “Bir uyuyanın adını yüksek sesle söylemek, bir kapıyı vurmak gibidir: açılmaz ama bir şey kıpırdar.”
12. *[son sahne öncesi]* “Altı avuç, altı handa, aynı gece ocak yakıyor. Kimse yalnız değil; bu, bir ahit değil, bir alışkanlıktır.”

---

### 16.10 Yazım kontrol listesi (bu bölümdeki metinler için)

- [ ] Her satır ≤ 140 karakter, sahne ≤ 6 satır (telefonda 20–30 sn).
- [ ] Her sahnede **bir bilgi + bir duygu + bir seçenek/kanca** (Araştırma Raporu §7.5 ton rehberi).
- [ ] Seçenek etiketleri **ton** taşır (Merhamet/Hikmet/Kurnazlık/Yiğitlik); “Evet/Hayır” değildir.
- [ ] Hiçbir sahnede “ben seçilmiş kişiyim” klişesi yok; Hızır **konuşmaz**.
- [ ] P24’e dek “Konsey” sözcüğü yok (Ruhsat Heyeti, Muhtesib, Tekne Ağası, Sarraf ayrı kurumlar gibi görünür).
- [ ] Yabancı karakterler **aksanla değil iş, borç, bakış** ile karakterize edildi (Matteo, Eleni, Hagop).
- [ ] Kanon tutarlılığı: ödül/eşya/düğüm açılımı kanon adım ile aynı (V15, V16).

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
3. **Uzunluk:** ≤ 90 karakter (D04). Dilimde 47 seçeneğin ortalaması **30,8** karakter, en uzunu **66** karakterdir **[P]**; hedef 15–60.
4. **Eşit cazibe [Ö].** Seçenekler benzer uzunlukta ve benzer özenle yazılır; “en uzun olan doğrusudur” izlenimi verilmez.
5. **Yankı.** Seçimin ilk yanıt satırı seçimi *yargılamaz*, karakterin tepkisini verir; yanıt dalları aynı düğümde birleşir (dilimde `n03 → n03a/b/c → n04`) **[P]**. Karar bayrağı **≥ 1 sonraki Perde’de okunur** (V06; §8.1 kural 4).
6. **Kapı ekler, kapatmaz.** Kapılı seçenek ana yolun *yanına* eklenir; hiçbir ana yol bir özelliğe, eşyaya ya da akçeye kilitlenmez (§8.1 kural 5; V24–V26; P62’de C seçeneği her zaman seçilebilir). Dilimdeki kapılar kaynak kapılarıdır: `minGold` (60 akçe), `hasItem` (dağ kekiği, şifa iksiri), `worldFlag`; **`minTrait` kapalı sözlükte vardır ama dilimde kullanılmamıştır** **[P; denenmedi]** — ilk `minTrait` seçeneği yazılırken D07 ile sınanır.
7. **Kilitli seçenek gerekçesiyle gösterilir ya da gizlenir.** Önerim **[Ö]:** derinlik kapılarında (isteğe bağlı sahne zenginliği) `lockedTextKey` ile gerekçe göster (dilimde “[60 akçe gerekir]”, “[2 şifa iksiri gerekir]”); ana hikâye kapılarında *gizle* ki oyuncu eksiklik hissetmesin.
8. **Bedeli gizleyen seçenek yazma.** Gizli bedel (ilişki, Konsey dikkati) *metinde ima edilir*, sayıyla gösterilmez; ertelenmiş bedel (Muhakeme’de karşı delil) önceden **ipucuyla** sezdirilir (§8.1 kural 2, §17.6).
9. **Ton dengesi.** Perde düzeyinde dört özelliğin her biri ≥ %30 Perde’de bulunur (V30). **Diyalog düzeyinde** `build_dialogue.py … ana` D19 ile dört tonun her birinin ton etiketli seçeneklerin %15–40’ı arasında kalmasını denetler; P04–P63 taslağında ölçülen dağılım Merhamet %29,1, Hikmet %28,2, Kurnazlık %21,8, Yiğitlik %20,9’dir **[P]**. Dikey dilimde ton etiketli 38 seçeneğin dağılımı (adet) Merhamet 16, Kurnazlık 10, Hikmet 10, Yiğitlik 2’dir **[P]**; dilim sakin sahnelerden (han, mektup, şifa) oluştuğundan Yiğitlik az çıkar. *Kısım başına her tonun asgari sayısını uyaran yumuşak bir denetim önerilir* **[Ö; yazılmadı]** (§14.10.2, §19).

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

Aksiyon sahnelerinin ardına kısa bir *nefes* (sequel) koy: kararlar öncesinde `solo_ic`, yük bırakılan anlarda iç ses ya da belge. Kitabın her Kısım’ında en az bir solo, tanık, topluluk ve ikili sahne kartı vardır (C13); dilimde ilk üç Perde bu dönüşümü örnekler (§15). Sahne uzunluğu **[Ö]:** telefonda ≈ 20–30 sn, **≤ 6 satır**; Perde ≈ 6,0 dk (en uzunu 8,3 dk, V21).

### 17.4 Zaman atlama cümlesi — “aylar geçti” nasıl yazılır?

#### 17.4.1 Dört saat

§3.2’deki üç saate (duvar, etkin, simüle) yazarın bir dördüncüsü eklenir: **anlatı zamanı**. Ana hikâye ≈ 236,5 simüle saat ≈ 9,9 *oyun günü* sürer, ama dokuz Kısım’ın mevsimleri Kış → Bahar → Yaz → Güz → Kış → Bahar → Yaz → Güz → Kış biçiminde ilerler (§7.1); okur için hikâye **yaklaşık iki yıldır** **[Ö; Kısım etiketlerinden okunur]**. Çelişki, *oyun takviminin* ve *anlatı takviminin* ayrı tutulmasıyla çözülür (§3.4, §13.17): Defter’e düşen **hikâye tarihi** (“Zemheri · üçüncü gece”) anlatı takvimine aittir; fiyat ve mahsul oyun takvimine.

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
2. **Rakam verme.** “Tam 47 gün sonra…” yazılmaz: oyun takvimi ≈ 9,9 gün ilerlerken metin “üç ay” diyebilir; sayı, Defter’deki oyun günüyle çelişir. Birim *belirsiz* (haftalar, bir mevsim, aylar) kalır **[Ö]**.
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

§16’daki örnek metinler *okunacak düzyazıdır*; oyuna girerken **≤ 140 karakterlik düğümlere** bölünür. Dilimde 126 düğümün ortalaması **81,9** karakter / **12,2** sözcük, en uzunu **137** karakterdir **[P]**; telefon ekranında bir kutu bu uzunlukta okunur.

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
| **0 · Kilit** | Kimlik, bayrak, ipucu, tohum verisi | Değişmez omurga | `build_story.py` → V01–V35 yeşil |
| **1 · Perde kartı** | `perde_catalog.json` satırı | 3 sahne satırı, bilgi, kanca, bayraklar, ipuçları | V18 |
| **2 · Sahne kartı** | `karakter_kitabi.json` (kip, kadro, `shift`, `role`, `obj`) | Her sahne için amaç/engel/taktik | C01–C20 |
| **3 · Alt metin kartı** | Kilit sahne ise | Konu / gizli amaç / engel / taktik / açık söz | okuma |
| **4 · Taslak** | Kartlar | Düz metin, bir sahne ≈ bir sayfa, uzunluk serbest; tonlar işaretli | sesli okuma |
| **5 · Bölme** | Taslak | Düğümler, seçenekler, `route`, efektler (§17.5) | — |
| **6 · Veri** | Düğümler | `dialogues_*.json` + `tr_dialogue_*.json` | D01–D13 + `lint_loc.py` (LOC01–LOC06) |
| **7 · Okuma testi** | Metin | Mantık, ses, ritim okuması | insan |
| **8 · Oyun içi test** | Çalışan oyun | T9 (telefon ekranı), T10 (erişilebilirlik) | insan |
| **9 · Kilitle** | Hepsi yeşil | Birleştirme; CI sırası §14.9.2 | betik |

**Üç okuma [Ö].** (1) *Mantık okuması:* bayrak/ipucu/tohum — bir ipucu erken mi, geç mi? (2) *Ses okuması:* etiketsiz, kör ses testi (§17.1.2). (3) *Ritim okuması:* sesli ve kronometreyle; bir Perde ≈ 6,0 dk, takılan yerde böl (§17.5).

#### 17.10.2 Yazım sırası [Ö]

1. **Kilit sahneler önce** (§16: P07, P32, P41, P62 + mektuplar L1–L9): sesin ve tonun *haritası*; diğer her şey bunlara göre ayarlanır.
2. **Kısım Kısım**, ve her Kısım’da **önce Kısım finali**, sonra baştan sona: hedef (soru → cevap → devredilen soru, §7.1.1) bilinerek yazılır.
3. **Yan görev**, bağlandığı Perde yazıldıktan sonra ve *onun bayraklarına bakarak* yazılır (bağlılık düzeyleri §9.1).
4. **Damlalar en sona:** Perde metinleri oturduktan sonra, ses imzası netken (§17.7).
5. **Mektuplar** taşıyıcı Perde yazılmadan kilitlenmez (V33).

**Dürüst durum.** Pakette *yazılı* diyalog artık 63 Perde’nin tamamını kapsar: dilimde 1760 sözcük, P04–P63’te ≈ 53.243 sözcük (tüm dallar dahil; P04–P63 bütçesi 52.950, ana metin bütçesi 55.200 sözcük) ve §16 örnekleri. Ama P04–P63 **taslaktır**: betik denetimlerinden geçti, **hiçbir insan okumadı, hiçbiri oynanmadı**. Betikler sesin, ritmin ve inandırıcılığın iyi olup olmadığını ölçmez; bu yüzden bu bölümdeki *insan okuması* adımı (§17.10.1) yapılmadan hiçbir Perde ‘bitti’ sayılmamalıdır. Yan görev diyaloglarının büyük kısmı ve diğer metinler yazılmamıştır; **en büyük iş kalemi artık bu okuma ve elden geçirmedir** (§14.10.2, §19).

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
| ☐ | CI zinciri yeşil: V01–V35, D01–D13, C01–C20, `lint_loc.py` | betik (§14.9) |
| ☐ | Kanon tutarlılığı: ödül/eşya/düğüm açılımı kanon adımla aynı; eşya/tarif şeması uygun | V14–V16, V34, V35 |
| ☐ | Telefonda sığma (T9), erişilebilirlik (T10), Han Köşesi (T11) | oyun içi test |

> **Sınır.** Bu liste *yaygın hataları* yakalar. Tonun iyi olduğu, mizahın tuttuğu, seçeneklerin *oyuncuya anlamlı hissettirdiği*, seslerin doğal geldiği ve metnin küçük ekranda rahat okunduğu **okuma ve oyun testleriyle** görülür; hiçbir betik bunları ölçmez (§19).

<a id="s18"></a>
## 18. DLC ve devam kancaları — ana hikâye kapalı, dünya açık

> **Kısa karar.** (1) Dört tematik DLC paketi **projenin kanonundadır [P: `DUNYA-HIKAYE` §2]**; bu kitap onların *hikâye kancalarını* önerir **[Ö]** ve ana hikâyeyi **bozmaz**. (2) DUNYA-HIKAYE’nin yedinci bölgesi (Fırat & Güneydoğu) ana hikâyeye **girmez**; **Yedinci Kapı** devam kancasıdır (§2, N-6). (3) “200–300 saat” isteği *simüle saat* okunuşunda ana hikâyeyle zaten karşılanır (§3.3); ekran süresini gerçekten uzatmak isteniyorsa ana hikâyeyi büyütmek yerine **post-game ve DLC** önerilir (§3.3 uyarısı) **[Ö]**.

### 18.1 Üç ilke

1. **Ana hikâye kapalıdır.** DLC’siz oyuncu *eksiklik* hissetmez; kanca tek bir nesne ya da cümledir (“ocak bir an durdu”; pusulanın iğnesi), açık uçlu bir soru bırakmaz.
2. **DLC açıktır.** Yeni karakter, yeni mekân, yeni eşya taşır; temel hikâyenin bayraklarını **okur** (sonlara ve kararlara göre değişir) ama temel hikâyenin bayrağını **yazmaz** (aşağıda kural 1).
3. **Tür serbest, Kanunlar sabit.** Her DLC kendi türünü taşır (gotik folklor, gizem, soruşturma, mitolojik yeraltı); ama **Mühür Kanunları** (§5.3) ve ses kuralları (§17) geçerlidir. Bedel görünürlüğü (Kanun 5) her DLC’nin son seçiminde de ilkedir.

### 18.2 Beş paket — bir bakışta

*Veri: `dlc_kancalari.json` (betikle üretilmiştir). “Etiket” sütunu: **[P]** kanondan, **[Ö]** bu kitabın önerisi.*

| Paket | Ad | Kanca | Bağ | Etiket |
|---|---|---|---|---|
| dlc_karadeniz_obur | Karadeniz’in Gölgesi (Obur) | Kefilsizler/Zigana: uyku ekonomisinden kaçan kefilsizlerin sığınağı Karadeniz yaylalarında; ‘obur’ halk dilinde Kara Kış’ın aç hayaleti. | P15–P21 yan kolu; D06 sonucu etkiler | [Ö] |
| dlc_kizil_krater | Gökten Düşen: Kızıl Krater | Temel oyunda uzay/göktaşı yok [P GDD §3]: Mühür parçaları DÜNYASAL madenlerden (Kadim Oltu-Altın, Horasan çeliği); DLC yalnız ‘farklı bir mühür’ dokunuşu olarak göktaşı ekler. | Bağ yok (kasıtlı) — çakışma önlenir | [P kısıt] [Ö bağ] |
| dlc_istanbul_hayaleti | İstanbul’un Hayaleti | Alkarısı’nın adı (P38) ve Bedesten mahzeni; D14 sonuna göre mahzenin sakinleri değişir. | P38, P62 sonrası | [Ö] |
| dlc_sahmaran_bahcesi | Şahmaran’ın Bahçesi | İlk ahdin yeri: Belkıs’ın mağarası; M1’in ‘ilk öğün’ yeri; D07 kararına göre giriş şartı değişir. | P23–P27, P53 | [Ö] |
| dlc_yedinci_kapi | Yedinci Kapı (devam kancası) | DUNYA-HIKAYE’deki 7. bölge (Fırat & Güneydoğu): P62 sonunda Kapı Taşı’nda çatlak, P63’te pusula yeni yöne döner. | P62–P63 | [P 7. bölge bilgisi] [Ö bağ] |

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

<a id="s19"></a>
## 19. Açık kararlar, riskler ve cevapsız sorular

> **Bu bölüm neden en sonda ama en önemlilerden?** Bu paketin bütün sayıları ve kimlikleri betiklerle *iç tutarlılık* için denetlendi; ama paketin **senin vereceğin kararlara** ve **hiç yapılmamış testlere** bağlı yanları var. Burada hepsi tek yerde: kanonla çakışan ya da kanonda olmayan *kararlar* (§19.1–§19.3), tek tabloda *riskler* (§19.4), ve *cevapsız sorular* (§19.5). “Cevabı olmayan soru kitabın en değerli çıktısıdır” (§13); bir cevabı sana yetersiz geliyorsa buraya ekle.

### 19.1 Kullanıcıya bırakılan kararlar — kanonla çakışan ya da kanonda olmayan

| # | Karar | Durum | Kitabın önerisi **[Ö]** | Etkisi |
|---|---|---|---|---|
| **K-1 · E-09** | **★ kaynağı.** Kanonda A/B/C sonları **+10★** verir; GDD “★ başka yolla kazanılmaz” der | Çelişki **[P]**; kitap veri paketinde kanon değerini *aynen* taşır (D14 `opt_act3_*` her biri +10★) | Sonlardan ★ vermek yerine **Miras Mührü unvanı** ve *ilk Miras’ta* ★ bonusu (§11.1) | GDD ile uyum; ★ ekonomisini koruma |
| **K-2 · Bekçi sözü** | Murad–Zehra “bekçi sözü”: *“Uyanana dek senin bekçin olurum.”* Murad’ın neden hâlâ yaşadığını açıklar (§13.6) | Mekanizma GDD’de ve kanonda **yok**; kitabın kurgusu | Beğenilmezse Murad’ın saklanma nedeni yalnız *Konsey’den kaçış* olur; §13.6’daki “ömrü bağlı” cümlesi ve P44’teki yıpranma betimi çıkarılır | P44 ve P61 monologları, Murad kartı |
| **K-3 · Kadro ayrıntıları** | 15 yeni karakter ve kartların *içeriği* (ghost, secret, örnek satır) kitabın önerisidir; **kanonda olmayan ayrıntılar:** Süleyman’ın çırağı, Kostas’ın borcu, Temel’in imzası (§6.17, §6.18) | Onayına açık | Kartı *başlangıç* say; ilk okuma/oyun testinde ses ayrımı bozulursa **kart değişir, beat’ler değişmez** | NPC eklemeleri (`npcs_additions.json`), portreler (15) |
| **K-4 · Gizli son D** | *Üç Gün Kanunu* kanonda **yoktur**; 6 oy + Hızır izi ≥ 3 + Kerem affı + Murad affı + Karakaş kazanıldı şartlarıyla açılır (§11.2) | Kitabın kurgusu | İstenmezse P62’deki D seçeneği ve P63 epilog varyantı kaldırılır; A/B/C etkilenmez (D yalnız şartlar sağlanınca görünen *ek* bir seçenektir) | P62, Hızır’ın dört izi |
| **K-5 · Yedinci değer** | Yedinci Kapı’nın değeri (§18.5): *Af* ya da *Karşılık* | **Bilerek konmadı** | DLC yazarı seçer; “Miras” adı kullanılmaz (prestij sistemiyle çakışır) | Yalnız DLC |
| **K-6 · Göç armağanları** | Eski kayıtta *atlanan* Perde’lerin **Hızır izi, hikâye eşyaları ve ipuçları** yeni kayda *armağan* edilir (§14.8.3) | Kitabın önerisi; kanonda göç kuralı yok | “Armağan yok” seçeneği de çalışır, ama bazı kapılar (eşya) takılabilir; V34 bu eşyaları sınar | Eski kayıtlı oyuncular |
| **K-7 · Gerçek-zaman tabanı** | Her Perde için en az **2 gerçek saat** gibi isteğe bağlı bir fren | Önerilmedi, **seçenek** olarak listelendi (§3.5) | Hızlı oyuncu (Altın Mühür ≈ 16–17 gün, 7/24 sekme ≈ 10 gün) hikâyeyi çabuk bitirir; hikâye ödül olduğundan *sorun değil* | Retention, IAP dengesi |

### 19.2 Romantizm, evlilik ve Mehmet / Ayşe

**Zemin [P].** Kanonda **12 evlilik adayı** vardır (Matteo, Mehmet, Defne, Eleni, Dursun, Emine, Temel, Zeynep, Ayşe, Ali, Selin, Selma); kitap **Kerem**’i ekler (13). Kodda **yalnız karşı cinsiyet** evlenir; kural: `marriageable` + ilişki ≥ 90 + mülk `unlocksMarriage` (§6.1, §10.5). DLC Karadeniz’in kanonu bir yeni evlenilebilir aday daha öngörür (§18.3).

| # | Soru | Bulgu | Seçenekler | Kitabın önerisi **[Ö]** |
|---|---|---|---|---|
| **R-1** | **Ayşe**’nin kocası Hasan uyuyor (P31, P32, P54) | Kanonda Ayşe `marriageable`; hikâyede kocası var | Hikâye boyunca `marriageable=false` geçersiz kılma; Hasan uyanınca da kalıcı kapalı | Geçersiz kılma uygula; veri paketi her iki yönde çalışır |
| **R-2** | **Cinsiyet dengesi** | Kitabın romantik yayları: *kadın NPC* 3 (Defne, Eleni, Zeynep), *erkek NPC* 2 (Matteo, Kerem) → **erkek oyuncu 3 yay, kadın oyuncu 2 yay** | (a) Mehmet’e romantik yay · (b) Temel/Ali’ye ikincil kısa yay · (c) *aynı cinsiyet* modu (kodda yok) | Önce **(b)**: en düşük maliyet; (c) ayrı bir *motor kararı* olarak ele alınmalı |
| **R-3** | **Mehmet** | Kodda `marriageable: true`; kanon dokunulmaz; kitap ona *romantik yay yazmaz* | (a) yay ekle · (b) dostluk olarak bırak | Dost olarak bırak; (a) seçilirse yay ayrıca yazılmalıdır (kitapta yoktur) |
| **R-4** | **Evlilik erişimi** | `initialRel` 78 olan Defne, ≥ 90 + mülkle *hikâyeye girmeden* evlenebilir | Evlilik koşuluna `flag_gonul_<npc>` bayrağı ekle (motor değişikliği, §14.2) | Ekle (tek satır koşul) |
| **R-5** | **Rehine** (P42) | En yüksek ilişkili {Defne, Matteo, Eleni, Zeynep}, **cinsiyetten bağımsız** | — | Romantik zorunluluk yok; hepsi iki cinsiyet için de bir *yoldaş*tır |

> **Kitabın veri paketi *her iki yönde de* çalışır:** yaylar bayrak tabanlıdır; evlilik kuralı motor tarafında tek satırdır. Karar *senindir*; kitap romantizmi hikâyenin *zorunlu* bir parçası yapmaz.

### 19.3 Kültürel duyarlılık ve yerel okuma

**Zemin.** Kitap gerçek kültürel malzemeyi (Ahilik, Hızır/Hıdır, Şahmeran, Alkarısı, Yedi Uyurlar, hanlar) **esin** olarak alır; türetilen kurumlar (Mühür Kanunları, Kızıl Mühür Konseyi, ak damga) **kurmacadır [Ö]**, tarihî iddia değildir (§0.1, §4.4). Hızır **konuşmaz, mucize yapmaz**, yalnız misafirlik bağlamında anılır; Şahmeran/Alkarısı **halk anlatısı düzeyinde, saygıyla ve az** kullanılır (§4.6).

| Unsur | Kitapta nasıl | Risk | Önlem **[Ö]** |
|---|---|---|---|
| **Ermeni hancı (Hagop, Kirkor)** | Aksan yok; *çay-börek-sayım* işlevsel sözcük | “Cana yakın hancı” klişesi | Yayından önce yerel okuyucu; klişeyi sorgulayan iki-üç satır *aynı okumada* sorulur |
| **Rum kaptan (Eleni)** | *Güverte-meltem*, fener; yatak bedelini sessizce öder | Fedakâr denizci klişesi | Eleni’nin **sivri dili, gururu ve kendi hedefi** (kart + iki düet: Matteo, Nusret; §6.12) bilerek yazılıdır; yerel okuma |
| **Venedikli (Matteo)** | *Kâğıt-defter*; geçmiş günahı gerçek (P28) | “Kurnaz tüccar” klişesi | Matteo şüphesi “yarı gerçek”tir: “hain” ve “dost” demek *ikisi de kısmen haklıdır* (D08, §7); okuma |
| **Ahilik (Süleyman)** | “Eline, beline, diline” sınavı; Ahi Baba | Kurumun ve ahlakî ethosun yanlış ya da süslü temsili | Ahilik **zanaat/ahlak** olarak, dinî otorite olarak değil; yerel/uzman okuma |
| **Hızır** | Yeşil hırkalı, sessiz yolcu; dört iz | Kutsal figürün hafif kullanımı | Konuşturma, mucize yok; saygı kuralı §17.1.2’de (madde 4); **yerel/dinî duyarlılık okuması** |
| **Şahmeran, Alkarısı** | İz ve mahzen ruhu; “zorlu rızanın ruhu” | Lohusa/anne imgesi (Alkarısı) hassas olabilir | Korkutmak değil *tema* (zorlu rıza); fazla/ayrıntılı betimleme yok |
| **Uyku, yatak, Şifaiye** | “Uyku hastalığı” örtü hikâyesi; koğuş, yatak bedeli | Gerçek hastalık/bakım yükü yaşayan aileler için hassas | Gerçek bir hastalığa gönderme yok; *bakım yükü ve karar hakkı* teması saygıyla işlenir; okuma |

**Okuma protokolü [Ö].** (1) *Ne zaman:* iki kez — **Perde kartları aşamasında** (kimlik, rol, motifler) ve **metin aşamasında**. (2) *Kim:* ilgili her topluluktan en az bir yerel okuyucu. (3) *Ne sorulur:* klişe mi? küçümseyici/yanlış ayrıntı var mı? kutsal bir şey hafife mi alındı? eksik ya da silinen bir ses mi var? (4) *Çıktı:* değişiklik listesi; her unsur için “okundu / değişti” notu. **Bu kitap bir yerel okuma yaptırmadı**; öneri olarak vardır.

### 19.4 Risk tablosu

*Etki: **Y**üksek · **O**rta · **D**üşük. “Durum”: hâlihazırdaki önlem.*

#### Denge ve tempo

| Kod | Risk | Etki | Önlem / durum | Bölüm |
|---|---|---|---|---|
| **R-DENGE** | **Sonların ve arketiplerin sayısal dengesi ayarlanmadı.** Simülasyon yalnız *ulaşılabilirliği* ölçer (V24–V26): A (Altı Ahit) güçlü biçimi için oy gerekir; B (Altın Kervan) güçlü biçimine Kurnazlık ≥ 60 ve (Zümrüt’le ortaklık *ya da* ≤ 3 oy) ile *kolay* ulaşılır (bilerek “uyarı sonu”); C en kolay yoldur. **Ekonomi (akçe/saat) benzetimi yapılmadı** | O–Y | Eşikler veridir (W ağırlıkları, oy sayısı, Kurnazlık eşiği); kod değişmeden ayarlanır. **Faz-2:** gerçek akçe/saat benzetimi + oyuncu testi | §11.2, §12, §14.9 (LT-ekonomi) |
| **R-HIZ** | Zaman hedefi varsayımlara bağlı: *(a)* derleme varsayılanı **4×** ise hikâye ≈ 15 güne iner; *(b)* Altın Mühür (çevrimdışı 24 sa) ≈ 16–17 gün; *(c)* 7/24 sekme ≈ 10 gün | O | Üretimde hız **1×** olmalı (A-01); isteğe bağlı gerçek-zaman tabanı (K-7) | §3.2, §3.5 |
| **R-OTURUM** | 25 dk/gün varsayımı: mobil oturum medyanı 5–6 dk’dır **[W]**; Perde ≈ 6 dk okuma | D–O | Perde tek oturuma sığar (≤ 9 dk, V21); Defter “Şimdiye dek” kartı | §3.3, §17.4.4 |

#### Veri ve entegrasyon

| Kod | Risk | Etki | Önlem / durum | Bölüm |
|---|---|---|---|---|
| **R-KANON** | **Kanon ödül sadakati (N-8).** Kanon ödülü *iki katmanlıdır*: adım ve seçenek. Önceki bir okuma seçenek eşyalarını *adım ödülü* sandı; düzeltildi. Yanlış okunursa çifte ödül ya da kayıp | Y | V16, V34 ve `canon_secenekler.json`; mutasyon sınaması yapıldı (§14.9.1). **Kalan risk:** kanon anlık görüntüsü **statik okumayla elle** çıkarıldı (LT09’da otomatik Dart çıkarıcı yok) | §2.2, §14.8, §14.9 |
| **R-ŞEMA** | Yeni eşya/tarif/NPC kayıtları **kanon yükleyici şemasında olmalı**; ilk taslakta `nameKey` eksikti ve yer tutucu adlar vardı (düzeltildi: V35) | Y→D | V35 yeşil; **kalan risk:** yükleyici *kendi dalınızda* değiştiyse yeniden doğrulayın | §14.7.1, V35 |
| **R-GÖÇ** | Eski kayıtlar: 17 kanon ilerleme noktası → Perde; atlanan Perde’lerin armağanları (K-6) | O | `migration_states.json` + T4/T5 + dual-write | §14.8 |
| **R-ÇALIŞMA** | Motor eklemeleri (Perde durum makinesi, diyalog kipleri, damlalar, presence override, **aşamalı görev motoru**) **kodda yoktur**; LT14–LT17 yalnız şartname | O–Y | WP-1…WP-8 (tahmini **41–63 kişi-gün [Ö]**; ölçüm değil) | §14.10 |
| **R-DOĞRULAMA** | Doğrulayıcılar yalnız **iç tutarlılığı** ölçer; hiçbir şey derlenmedi/oynanmadı | Y | Mutasyon sınaması *kısmen* yapıldı (§20); sizin dalınızda yeniden çalıştırın | §14.9, §20 |

#### Yazım ve üretim

| Kod | Risk | Etki | Önlem / durum | Bölüm |
|---|---|---|---|---|
| **R-METIN** | **En büyük iş kalemi:** P04–P63 diyalogları **taslak olarak yazıldı** ama hiçbir insan okumadı (okuma ve elden geçirme işi duruyor); 36 yan görev diyaloğu, 60 ipucu satırı, 11 mektubun JSON metni, damlalar (≈ 150–250) ve `reactiveGreetings` **yazılmadı**; 189 sahne satırı *künyedir*, metin değil | Y | Dilim şablonu (§15), atölye süreci (§17.10), Kısım Kısım okuma ve yazım | §14.10.2, §17.10.2 |
| **R-SES** | Ses ayrımı yalnız **sözcük ayrımı lint’iyle** (C14) ölçülür; *doğallık, mizah, “gerçek ses”* test edilmedi | O | Kör ses testi (§17.1.2); üç okuma (§17.10.1) | §6.16, §17 |
| **R-ISIM** | **P8’de 4 yeni isim** (Süleyman, Selma, Rıfat, Kerem) → isim bütçesi uyarısı (C17 danışma) | D–O | Kerem P8’de *adsız* yol arkadaşı, adı P9’da (§6.17) | §6.17 |
| **R-GECYUZ** | **Geç yüz:** Matteo ve Eleni’nin ilk sahnesi **P29**, Zümrüt ve Karakaş’ın **P39** — oyuncu bağı geç kurulabilir | O | İzler erken (P2 paraf, P9 defter, P14 ad; §13.19); kanallar (mektup, söylenti) ve Han Köşesi; *bağ* sorusu oyun testinde | §13.19, §6.13 |
| **R-BEKCI** | Bekçi sözü (K-2) kanonda yok | D | K-2’deki geri alma yolu | §13.6 |
| **R-RENK** | **Yeşil motif** Hızır’a (yeşil hırka/iplik) ve Murad’ın kekik ağına (kekik yeşili mum) ayrılır; başka bir yeşil dikkat dağıtır. Kerem’in yalan ayrıntısındaki papağan **sarıya çevrildi** (P41) | D | Renk motifi: kırmızı = Konsey, yeşil = Murad ağı ve Hızır, beyaz = ak damga | §5.3, §16.3 |

#### Sanat ve içerik

| Kod | Risk | Etki | Önlem / durum | Bölüm |
|---|---|---|---|---|
| **R-SANAT** | **13 yeni simge** (`ico_*`) ve **15 yeni portre** çizilmedi; `spriteId`/`portraitId` yer tutucu *adlardır*. Ak/kızıl damga arayüzü ve P63 epilog kareleri sanat gerektirir | O | Yer tutucu simge ve silüet portre ile yazım sürdürülebilir; sanat işi ayrı iş paketi | §14.10.2 |
| **R-TARIF** | `rec_kapi_kilimi` bir **Büyük Heybe** tüketir: kanonda tiftik/yün hammaddesi yoktur | D | Kanon tarif dengesi sizin dalınızda gözden geçirilir | §12.6 |
| **R-KULTUR** | §19.3 | O–Y | Yerel okuma protokolü; **yapılmadı** | §19.3 |
| **R-ESIN** | Edebî/folklorik esin: yalnız *soyut ilke*; ad, olay, sahne, cümle alınmadı | D–O | Kopya kontrol listesi (§4.6); yayından önce bağımsız editör okuması önerilir **[Ö]** | §4.5, §4.6 |
| **R-KAYNAK** | Web kaynakları **arama özeti düzeyinde**; tam metinler tek tek okunmadı | O | Her [W] kaynağı “yön gösterici” say; kritik karardan önce kaynağı kendin aç (§20) | §20 |

### 19.5 Cevapsız sorular

Kitabın cevaplayamadığı, kullanıcıya ya da ilk oyun/okuma testine kalan sorular:

1. **★ nereden gelir?** (K-1) — Sonlar mı, Miras Mührü mü?
2. **Murad neden hâlâ yaşıyor?** (K-2) — Bekçi sözü kalsın mı?
3. **Üç Gün Kanunu (D) gerçekten istenir mi?** (K-4) — Gizli son tasarımdaki ağırlığı taşır mı?
4. **Romantizm kapsamı** (R-1…R-5): dengeyi hangi yolla kurarız?
5. **Gerçek-zaman tabanı** (K-7): hikâyeyi *bilerek* yavaşlatmak istiyor muyuz?
6. **Hızlı oyuncu** için ifşa ritmi korunur mu? (“Her ifşadan önce ≥ 3 ipucu Perde’si” kuralı, §3.5; **oynanarak doğrulanmadı**.)
7. **Ton:** Hagop’un kuru mizahı ve Murad’ın zanaat benzetmeleri *Türkçe sesle* tutuyor mu? (**okunmadı**; §17.1.2 kör ses testi.)
8. **Yiğitlik dengesi** (§17.2.2 madde 9): savaş/yüzleşme Perde’lerinde dört ton dengelenir mi?
9. **Ekonomi:** akçe/saat eğrisi ve beceri kapıları (V22) gerçek oyuncuda *çeşni* gibi mi hissettiriyor, *duvar* gibi mi? (**benzetim yok**.)
10. **Yedinci değer** (K-5) ve DLC’lerin ses/türü ana hikâyenin Kanunlarına nasıl oturur? (**yazılmadı**.)
11. **Yerel okuma** (§19.3): kim yapar, ne zaman?
12. **Eski kayıt göçü** (K-6): armağanlar adil mi, gereksiz mi?

### 19.6 Karar sırası önerisi

| Sıra | Karar | Neden önce? | Kim |
|---|---|---|---|
| 1 | **K-1 (★)** ve **K-7 (gerçek-zaman tabanı)** | Ekonomi/IAP’i etkiler; sonra değişmesi pahalı | Ürün sahibi |
| 2 | **K-6 (göç armağanları)** | WP-2’yi (6–9 gün) belirler; eski kayıtlı oyuncu varsa kritik | Mühendis + ürün sahibi |
| 3 | **R-2 / R-4 (romantizm kapsamı, `flag_gonul_*`)** | Motor değişikliği ve NPC yaylarını etkiler | Ürün sahibi + yazar |
| 4 | **K-2 (bekçi sözü)** | P44 ve P61 taslağı **bekçi sözü cümlesini içermiyor** (Murad’ın yıpranma betimi de yok); karar verilince bu iki diyalog ve §13.6 buna göre düzeltilmeli | Yazar |
| 5 | **K-3 / K-4 (kadro ayrıntıları, gizli son D)** | Portre/sanat işini ve P62’yi belirler | Ürün sahibi + sanatçı |
| 6 | **Kültürel okuma planı** (§19.3) | Metinler yazılmadan *kart aşamasında* ilk okuma yapılırsa en ucuzu | Yayıncı |
| 7 | **K-5 (yedinci değer)** | Yalnız DLC’yi etkiler | DLC yazarı |

<a id="s20"></a>
## 20. Kaynakça ve dürüst sınırlar

> **Bu bölümün işi:** kitabın *neye dayandığını*, *neyi yapmadığını* ve *kaynaklarının ne kadar ağır olduğunu* tek yerde söylemek. Okurken “yeşil” kelimesini (doğrulayıcılar yeşil, tablo yeşil) *“iç tutarlılık sağlandı”* diye oku; **“oyun çalışıyor / hikâye iyi / ekonomi dengeli” diye okuma.**

### 20.1 Üç kanıt katmanı ve sınırları

| Katman | Ne | Nasıl elde edildi | Sınır |
|---|---|---|---|
| **[P]** Proje | Drive paketi `IDLE_ANATOLIA_DRIVE_PAKETI` (sürüm `0.2.0-alpha`, GDD v2.2): GDD, `DUNYA-HIKAYE`, `VERI-SEMALARI`, Dart kodu (`anatolia_core`, `idle_anatolia_app`), kanon JSON’lar | Dosyalar **statik olarak okundu**; kanon adım/seçenek anlık görüntüsü elle çıkarıldı | Uygulama **derlenmedi ve çalıştırılmadı**; motor cümleleri kod okumasından çıkarıldı (kendi dalınızda doğrulayın) |
| **[W]** Web | 222 benzersiz dış bağlantı (§20.4–§20.5) | Web araması; **arama özetleri okundu** | Tam metinler tek tek okunmadı; **kitaplar edinilmedi** (edebî esinler yalnız *soyut ilke*; §4.5–§4.6); çoğu ansiklopedik özet, blog ya da yayıncı sayfasıdır |
| **[Ö]** Öneri | Kitabın tüm tasarım kararları, kurmaca unsurlar, sayısal hedefler | Bu çalışma | **Kurmacadır, tarihî iddia değildir**; sayılar *hedeftir, ölçüm değildir* |
| **[?]** | Doğrulanamayanlar ve kaynak bulunamayan iddialar (7 yer) | İşaretlendi (§20.3) | Kullanmadan önce kontrol edin |

### 20.2 Ne yapıldı, ne yapılmadı

| | Madde | Durum |
|---|---|---|
| ✔ | Drive paketi okundu; mevcut hikâye denetlendi (16 kanon adım, 15 NPC, bulgular N-1…N-8, E-01…) | §2 |
| ✔ | Ana senaryo, dünya, 9 Kısım × 7 Perde = 63 Perde, kararlar, ifşalar, ipuçları, tohumlar, yan görevler, sonlar | §5–§11 |
| ✔ | Karakter Kitabı: 32 kart, 21 düet, 66 kanal, 66 sahne kartı | §6.7–§6.18 |
| ✔ | JSON veri paketi; entegrasyon ve kayıt göçü tasarımı | §14 |
| ✔ | Dikey dilim: P1–P3 + bir yan görevin iki diyaloğu **tam diyalog** (126 düğüm, 1760 sözcük) | §15 |
| ✔ | **Taslak:** P04–P63 ana diyalogları (60 diyalog, 3399 düğüm, ≈ 53.243 sözcük; 26 betik denetimi, 0 hata) — **hiçbir insan okumadı, oynanmadı** | §15, §17.10 |
| ✔ | Doğrulayıcılar: V01–V35, D01–D13 (dilim) ve 26 ana diyalog denetimi (D01–D31 arasından), C01–C20, `lint_loc.py` (LOC01–LOC06), `verify_ids.py`, `verify_book.py` | §14.9, §21 |
| ✘ | **Uygulama derlenmedi / çalıştırılmadı; hiçbir şey oynanmadı** | — |
| ✘ | **Ekonomi benzetimi yok** (akçe/saat, sonların sayısal dengesi) | §12, §19.4 (R-DENGE) |
| ✘ | P04–P63 diyaloglarını **hiçbir insan okumadı**; 36 yan görev diyaloğu, 60 ipucu satırı, 11 mektubun JSON metni, damlalar, `reactiveGreetings` **yazılmadı**; 189 sahne satırı *künyedir* | §14.10.2, §19.4 (R-METIN) |
| ✘ | 13 yeni simge, 15 yeni portre çizilmedi | §19.4 (R-SANAT) |
| ✘ | **Yerel kültürel okuma yapılmadı**; hukukî/telif incelemesi yapılmadı | §19.3 |
| ✘ | Oyuncu/okuma testi yapılmadı (ton, mizah, ses doğallığı, bağ) | §17.11, §19.5 |
| ✘ | DLC’ler için Perde, diyalog ya da eşya verisi yazılmadı | §18 |
| ✘ | Motor kodu yazılmadı (Perde durum makinesi, diyalog kipleri, damlalar, presence); LT14–LT17 yalnız şartname | §14.10 |

### 20.3 Doğrulayıcıların kapsamı — ne ölçer, ne ölçmez

**Ölçtükleri** (iç tutarlılık): kimlik biçimi ve çapraz başvurular; Perde zinciri ve kapılar; bayrak set/okuma; ifşa için ≥ 3 ipucu, ≥ 2 kip; tohum ⇄ meyve; kanon adım/seçenek ödülü (anlık görüntüye göre); göç benzetimi; yeni eşya/tarif/NPC’nin kanon yükleyici şemasına uygunluğu; diyalog grafı (erişilebilirlik, çıkış, kapalı sözlük, ≤ 140/≤ 90 karakter); karakter kartı, düet, kanal, sahne kartı kuralları; ses imzası çakışması; yerelleştirme anahtarları ve tipografi.

**Ölçmedikleri:** hikâyenin iyi olduğu; mizahın tuttuğu; seslerin doğal geldiği; ekonominin dengeli olduğu; oyunun çalıştığı; kanon Dart kodunun *bugünkü* hâli (V16, V34 *statik anlık görüntüye* bakar; LT09 için otomatik çıkarıcı yoktur).

**Mutasyon sınaması (hangi doğrulayıcı gerçekten hata yakalıyor?).** Bu sürümde **yeniden çalıştırılanlar** (kasıtlı bozulmuş kopyalarda): **V35** — 3/3 mutant; **V16** — 2/2 mutant; **Karakter Kitabı** — dokuz mutant (m1–m9), dokuzu da yakalandı; **`lint_loc.py`** — yerleştirilmiş dokuz hata birden yakalandı (yeşil veride 0 hata, bozulmuş kopyada 10 hata + 2 uyarı); **`verify_book.py`** — on yedi kasıtlı bozma (`calc/mut_book.py`: kırık çapa, eksik tablo hücresi, bozuk JSON bloğu, e-posta ya da model adı sızıntısı, çözülemeyen §-başvuru, bozuk damla iddiası, uydurma kaynak vb.), on yedisi de yakalandı. **Bilinen boşluk:** Karakter Kitabı’nda dört `solo_ic` sahne kartını silmek mevcut denetimlerce *yakalanmaz* (kalan deste C13’ü sağlar). **Yeniden yapılmayanlar:** diğer V-denetimlerinin ve D-denetimlerinin mutasyon sınaması bu sürümde yapılmadı **[?]** (§14.9.1).

**Bağlantı denetimi.** `check_links.py` ile 2026-12-10 tarihinde bu kitaptaki **222** benzersiz dış bağlantının her biri bir kez `curl` ile (yönlendirmeler izlenerek) denendi: **168 ok** (yanıt verdi), **40 engelli** (401/403/429 — çoğunlukla bot koruması; bağlantı büyük olasılıkla vardır ama doğrulanamadı), **0 ölü** (404/410), **14 hata** (zaman aşımı, 5xx, bağlantı sıfırlama, sertifika uyuşmazlığı — doğrulanamadı). **Bu denetim yalnız sunucunun yanıt verdiğini söyler; sayfanın kitaptaki iddiayı desteklediğini DOĞRULAMAZ.** Ağ, bu çalışma ortamının çıkış vekilinden geçti; “hata” ve “engelli” bağlantılar başka bir ağdan elle denenmelidir (durumları §20.5 tablosunda). İlk denemede parantezli iki Vikipedi adresi yanlış ayrıştırıldığı için sahte “ölü” çıkmıştı; ayrıştırıcı düzeltildi (`sd_links.py`) ve denetim yeniden çalıştırıldı.

### 20.3.1 Doğrulanamayan ya da kaynak bulunamayan yerler **[?]**

*Aşağıdaki liste kitabın metninden **otomatik** çıkarılmıştır; her satır `[?]` işaretli bir cümledir.*

- **§4.4** — Kervansaray: günlük yolculuk aralığı; vakıf şartı olarak ücretsiz 3 gün konaklama (TDV); “Sultan Han’ın 3 gün kuralı” iddiası doğrulanmadı [?]
- **§4.7.2** — John Yorke — beş perde, orta nokta, “fraktal” — John Yorke Story · The Script Blog (sahne düzeyinde fraktal iddiası [?] doğrulanmadı)
- **§4.7.3** — Fire Emblem — destek (support) diyalogları — StrategyWiki · Siliconera (tasarım-yazarlık tarafını anlatan kaynak bulunamadı [?])
- **§13.12** — [?] Kodda yenilgi sonucunu doğrulamadım; Perde’nin `enemy` alanı yalnız bir düşman kimliği taşır.
- **§14.8.6** — Kefil oyu (`flag_oy_*`): Oy yan görevleri açık; A güçlü ve D için yapılabilir — benzetim yalnız kapı erişimini doğrular, son erişimini değil [?]
- **§14.9.1** — Diğer V-denetimlerinin mutasyon sınaması bu sürümde yeniden yapılmadı [?].
- **§16.7** — (Dayanak: kervansarayda üç gün ücretsiz konaklama geleneği vakıf şartıdır [W: TDV İslâm Ansiklopedisi, Kervansaray]; Sultan Han’ın bu kuralı yazdırdığı iddiası [?] doğrulanmadı

### 20.4 Kaynak güven katmanları

Aşağıdaki **A/B/C** sınıflaması, bağlantının **alan adına** göre yapılmış kaba bir **[Ö]** sınıflamadır; bir kaynağın *doğruluğunu* değil *türünü* gösterir.

| Katman | Anlamı | Örnek türler |
|---|---|---|
| **A** | Birincil / kurumsal: kaynağın *kendi* sayfası, resmî kurum, yayıncı | Paket sayfası (`pub.dev`), yazarın kendi sitesi (Sanderson, Jemisin, McKee, Yorke), Xbox/UNESCO/müze/devlet sayfaları |
| **B** | Ansiklopedi, akademik/ders notu, yayın organı (basın) | Vikipedi, TDV İslam Ansiklopedisi, DergiPark, Game Developer, PC Gamer, NPR |
| **C** | Blog, satıcı/hizmet sayfası, topluluk/hayran wikisi, derleme siteler | Medium, Substack, `fandom`, `masterclass.com`, çeviri firmaları; **en zayıf katman** |

| Katman | Adet | Pay | ok | engelli | ölü | hata | En çok geçen alan adları |
|---|---|---|---|---|---|---|---|
| A — birincil / kurumsal | 34 | %15 | 27 | 6 | 0 | 1 | ich.unesco.org (3), failbettergames.com (2), pub.dev (2), whc.unesco.org (2) |
| B — ansiklopedi, akademik, basın | 120 | %54 | 101 | 16 | 0 | 3 | en.wikipedia.org (30), gamedeveloper.com (15), dergipark.org.tr (7), kureansiklopedi.com (7) |
| C — blog, satıcı, topluluk wikisi, derleme | 68 | %31 | 40 | 18 | 0 | 10 | helpingwritersbecomeauthors.com (7), medium.com (4), studiobinder.com (2), reedsy.com (2) |
| **Toplam** | **222** | %100 | 168 | 40 | 0 | 14 |  |

> **Nasıl kullan:** Karar kritikse (hukuk, kültür, sağlık, finans) C katmanındaki kaynağı **tek başına** kullanma; A/B’ye git ya da yerel uzmana sor. Kitabın tasarım kararları ([Ö]) kaynaklardan *çıkmaz*, kaynaklarla *desteklenir*.

### 20.5 Kaynak listesi (bu kitapta geçen 222 dış bağlantı)

*Liste kitabın metninden **otomatik** üretilmiştir (aynı bağlantı birden çok yerde geçse de bir kez yazılır). “Bölümler”, bağlantının ilk geçtiği yerlerdir; “Durum” sütunu bağlantı denetiminin sonucudur (§20.3): **ok** = yanıt verdi · **engelli** = bot engeli/yetki (var olabilir, doğrulanamadı) · **ölü** = bulunamadı · **hata** = yanıt yok.*

| # | Bağlantı | Alan adı | Katman | Bölümler | Durum |
|---|---|---|---|---|---|
| 1 | [GameAnalytics 2025 Mobil Benchmark özeti](https://gamedevreports.substack.com/p/gameanalytics-mobile-gaming-benchmarks) | gamedevreports.substack.com | C | §3.3 | ok |
| 2 | [dergipark](https://dergipark.org.tr/en/download/article-file/460590) | dergipark.org.tr | B | §3.3 | ok |
| 3 | [Xbox](https://devdocs.xbox.com/gaming/accessibility/xbox-accessibility-guidelines/109) | devdocs.xbox.com | A | §3.4, §17.4.4 | ok |
| 4 | [GW2](https://wiki.guildwars2.com/wiki/Story_Journal) | wiki.guildwars2.com | C | §3.4, §17.4.4 | ok |
| 5 | [StudioBinder](https://studiobinder.com/blog/dan-harmon-story-circle) | studiobinder.com | C | §4.1 | ok |
| 6 | [Reedsy](https://reedsy.com/blog/guide/story-structure/dan-harmon-story-circle/) | reedsy.com | C | §4.1 | ok |
| 7 | [Macmillan](https://academic.macmillan.com/academictrade/9780865479937/theanatomyofstory) | academic.macmillan.com | A | §4.1 | ok |
| 8 | [Publishers Weekly](https://www.publishersweekly.com/9780865479517) | publishersweekly.com | B | §4.1 | ok |
| 9 | [Medium](https://medium.com/@pirangy/the-seven-key-steps-of-story-structure-john-truby-the-anatomy-of-story-d04a9c60031f) | medium.com | C | §4.1 | engelli |
| 10 | [S&S](https://www.simonandschuster.com/books/The-Art-of-Dramatic-Writing/Lajos-Egri/9780671213329) | simonandschuster.com | A | §4.1 | engelli |
| 11 | [Vikipedi](https://en.wikipedia.org/wiki/Lajos_Egri) | en.wikipedia.org | B | §4.1 | ok |
| 12 | [McKee](https://mckeestory.com/do-your-scenes-turn/) | mckeestory.com | A | §4.1 | ok |
| 13 | [1](https://www.helpingwritersbecomeauthors.com/character-arcs-2/) | helpingwritersbecomeauthors.com | C | §4.1 | hata |
| 14 | [2](https://www.helpingwritersbecomeauthors.com/character-arcs-3/) | helpingwritersbecomeauthors.com | C | §4.1 | hata |
| 15 | [3](https://www.helpingwritersbecomeauthors.com/character-arcs-4/) | helpingwritersbecomeauthors.com | C | §4.1 | hata |
| 16 | [Umbrex](https://umbrex.com/?p=400250) | umbrex.com | C | §4.1 | hata |
| 17 | [Script](https://scriptmag.com/features/column-d-screenplay-structure-dreaded-page-numbers) | scriptmag.com | B | §4.1 | ok |
| 18 | [StudioBinder](https://studiobinder.com/blog/syd-field-screenwriting) | studiobinder.com | C | §4.1 | ok |
| 19 | [Reedsy](https://blog.reedsy.com/guide/story-structure/save-the-cat-beat-sheet) | blog.reedsy.com | C | §4.1 | ok |
| 20 | [Umbrex](https://umbrex.com/?p=400280) | umbrex.com | C | §4.1 | hata |
| 21 | [Vikipedi](https://en.wikipedia.org/wiki/The_Writer%27s_Journey:_Mythic_Structure_For_Writers) | en.wikipedia.org | B | §4.1 | ok |
| 22 | [Reedsy](https://blog.reedsy.com/guide/story-structure/heros-journey/) | blog.reedsy.com | C | §4.1 | ok |
| 23 | [The Conversation](https://theconversation.com/are-you-monomythic-joseph-campbell-and-the-heros-journey-27074) | theconversation.com | B | §4.1 | ok |
| 24 | [Writing Excuses](https://writingexcuses.com/writing-excuses-7-41-seven-point-story-structure/) | writingexcuses.com | C | §4.1 | ok |
| 25 | [Reedsy](https://reedsy.com/blog/guide/story-structure/seven-point-story-structure/) | reedsy.com | C | §4.1 | ok |
| 26 | [Vikipedi](https://en.wikipedia.org/wiki/Kish%C5%8Dtenketsu) | en.wikipedia.org | B | §4.1 | ok |
| 27 | [Mythic Scribes](https://mythicscribes.com/?p=6914) | mythicscribes.com | C | §4.1 | ok |
| 28 | [The Alexandrian](https://thealexandrian.net/?p=7985) | thealexandrian.net | C | §4.1 | ok |
| 29 | [düğüm tasarımı](https://thealexandrian.net/creations/misc/node-design/node-design.html) | thealexandrian.net | C | §4.1 | ok |
| 30 | [IFWiki](https://www.ifwiki.org/Standard_Patterns_in_Choice-Based_Games) | ifwiki.org | C | §4.2 | ok |
| 31 | [Emily Short](https://emshort.blog/2016/11/05/small-scale-structures-in-cyoa/) | emshort.blog | B | §4.2 | engelli |
| 32 | [Emily Short](https://emshort.blog/2016/04/12/beyond-branching-quality-based-and-salience-based-narrative-structures/) | emshort.blog | B | §4.2 | engelli |
| 33 | [Failbetter yazar rehberi](https://www.failbettergames.com/fallen-london-writer-guidelines-part-i/) | failbettergames.com | A | §4.2 | ok |
| 34 | [Vikipedi](https://en.wikipedia.org/wiki/Fallen_London) | en.wikipedia.org | B | §4.2 | ok |
| 35 | [Game Developer](https://gamedeveloper.com/design/game-design-deep-dive-creating-an-adaptive-narrative-in-i-reigns-i-) | gamedeveloper.com | B | §4.2 | ok |
| 36 | [ink_dart](https://pub.dev/packages/ink_dart) | pub.dev | A | §4.2 | ok |
| 37 | [flutter_ink](https://pub.dev/packages/flutter_ink) | pub.dev | A | §4.2 | ok |
| 38 | [inkle/ink](https://github.com/inkle/ink) | github.com | A | §4.2 | engelli |
| 39 | [GDC](https://gdconf.com/news/roguelikes-and-narrative-design-hades-creative-director-greg-kasavin-gdc-podcast-ep-16) | gdconf.com | A | §4.3 | ok |
| 40 | [Game Developer](https://gamedeveloper.com/design/how-supergiant-weaves-narrative-rewards-into-i-hades-i-cycle-of-perpetual-death) | gamedeveloper.com | B | §4.3 | ok |
| 41 | [GameSpot](https://gamespot.com/articles/hades-writer-explains-script-philosophy-after-player-discovers-incredible-detail/1100-6482650/) | gamespot.com | B | §4.3 | engelli |
| 42 | [PC Gamer](https://www.pcgamer.com/games/rpg/disco-elysium-had-so-much-text-it-broke-the-branching-narrative-software-we-were-writing-too-much) | pcgamer.com | B | §4.3 | ok |
| 43 | [InformIT](https://informit.com/articles/article.aspx?p=2228802) | informit.com | C | §4.3 | ok |
| 44 | [Vikipedi](https://en.wikipedia.org/wiki/A_Dark_Room) | en.wikipedia.org | B | §4.3 | ok |
| 45 | [GDC](https://media.gdcvault.com/GDC+2021/ArthurDavis_ADarkRoomNarrativeReview.pdf) | media.gdcvault.com | A | §4.3 | ok |
| 46 | [Vikipedi](https://en.wikipedia.org/wiki/Universal_Paperclips) | en.wikipedia.org | B | §4.3 | ok |
| 47 | [IF50](https://if50.substack.com/p/2017-universal-paperclips) | if50.substack.com | C | §4.3 | ok |
| 48 | [fan wiki](https://antimatter-dimensions.fandom.com/wiki/Celestials) | antimatter-dimensions.fandom.com | C | §4.3 | engelli |
| 49 | [wiki](https://fallenlondon.wiki/wiki/Beginner's_Guide) | fallenlondon.wiki | C | §4.3 | ok |
| 50 | [GamesBrief](https://www.gamesbrief.com/2012/09/my-f2p-journey-fallen-london/) | gamesbrief.com | C | §4.3 | ok |
| 51 | [Failbetter](https://www.failbettergames.com/news/candles-and-their-cousins) | failbettergames.com | A | §4.3 | ok |
| 52 | [PC Gamer](https://www.pcgamer.com/au/how-reigns-and-its-forthcoming-sequel-make-their-tinderocracy-work) | pcgamer.com | B | §4.3 | ok |
| 53 | [Inverse](https://www.inverse.com/article/23117-reigns-francois-alliot-nerial-developer-interview) | inverse.com | B | §4.3 | ok |
| 54 | [Friendship](https://stardewvalleywiki.com/Friendship) | stardewvalleywiki.com | C | §4.3 | ok |
| 55 | [Heart](https://stardewvalleywiki.com/Heart) | stardewvalleywiki.com | C | §4.3 | ok |
| 56 | [Game Developer](https://www.gamedeveloper.com/business/how-citizen-sleeper-was-inspired-by-tabletop-rpgs-and-gig-work) | gamedeveloper.com | B | §4.3 | ok |
| 57 | [Game Developer](https://gamedeveloper.com/art/deep-dive-the-art-of-pentiment) | gamedeveloper.com | B | §4.3 | ok |
| 58 | [SuperJump](https://superjumpmagazine.com/crafting-pentiments-medieval-narrative) | superjumpmagazine.com | B | §4.3 | ok |
| 59 | [Game Informer](https://gameinformer.com/b/features/archive/2016/08/20/the-story-behind-the-story-of-the-witcher-3) | gameinformer.com | B | §4.3 | ok |
| 60 | [Game Developer](https://www.gamedeveloper.com/marketing/10-key-takeaways-from-the-quest-design-of-cyberpunk-2077-and-the-witcher-3) | gamedeveloper.com | B | §4.3 | ok |
| 61 | [MCV](https://mcvuk.com/the-witcher-3-quest-designers-talk-balancing-story-with-gameplay-and-declaring-war-on-fetch-quests/) | mcvuk.com | B | §4.3 | engelli |
| 62 | [Kayseri Belediyesi PDF](https://www.kayseri.bel.tr/uploads/pdf/kultepe_kanis.pdf) | kayseri.bel.tr | A | §4.4 | ok |
| 63 | [NTV](https://www.ntv.com.tr/sanat/ticaretin-5-bin-yillik-izleri-unesco-listesinde,ttBGsEBQ1kqSovcNGZlRAg) | ntv.com.tr | B | §4.4 | ok |
| 64 | [Hürriyet](https://hurriyet.com.tr/gundem/camur-zarfta-korunuyordu-kirmadan-okumayi-basardilar-43202895) | hurriyet.com.tr | B | §4.4 | ok |
| 65 | [Kure Ansiklopedi](https://kureansiklopedi.com/tr/detay/kultepe-oren-yeri-0388a) | kureansiklopedi.com | B | §4.4 | ok |
| 66 | [Mersin Üniv.](https://publish.mersin.edu.tr/index.php/icel/article/download/29/22/832) | publish.mersin.edu.tr | B | §4.4 | hata |
| 67 | [Motley Turkey](https://www.motleyturkey.com/the-myth-of-sahmeran) | motleyturkey.com | C | §4.4 | engelli |
| 68 | [NTV](https://www.ntv.com.tr/n-life/kultur-ve-sanat/sahmeran-sahmaran-hikayesi-nereden-geliyor-iste-sahmeran-efsanesi,achUwJ30YkGR0J8YmVZFNA) | ntv.com.tr | B | §4.4 | ok |
| 69 | [Şahmeran Hamamı](https://www.wikipedia.org/wiki/Shahmeran_Hamam) | wikipedia.org | B | §4.4 | ok |
| 70 | [DergiPark](https://dergipark.org.tr/en/download/article-file/3368096) | dergipark.org.tr | B | §4.4 | ok |
| 71 | [DergiPark](https://dergipark.org.tr/tr/download/article-file/441243) | dergipark.org.tr | B | §4.4 | ok |
| 72 | [UNESCO](https://ich.unesco.org/en/RL/spring-celebration-hdrellez-01284) | ich.unesco.org | A | §4.4 | ok |
| 73 | [karar](https://ich.unesco.org/en/Decisions/12.COM/11.b.33) | ich.unesco.org | A | §4.4 | ok |
| 74 | [Belleten](https://belleten.gov.tr/tam-metin/1736/tur) | belleten.gov.tr | A | §4.4 | ok |
| 75 | [Ahiname](https://esnafkoop.ticaret.gov.tr/data/619cf34813b8768f14ee21b7/Ahiname_14_031221.pdf) | esnafkoop.ticaret.gov.tr | A | §4.4 | ok |
| 76 | [Ahilik Ansiklopedisi](https://archive.org/download/ahilik-arsivi-sempozyum-ansiklopedi/Ahilik%20Ansiklopedisi%20Cilt-I.pdf) | archive.org | B | §4.4 | ok |
| 77 | [Kure](https://kureansiklopedi.com/tr/detay/ahilik-5) | kureansiklopedi.com | B | §4.4 | ok |
| 78 | [Haber](https://www.haberturk.com/konya-haberleri/39201848-konyada-ahilik-haftasi-set-kusanma-toreniyle-kutlandi) | haberturk.com | B | §4.4 | ok |
| 79 | [DergiPark](https://dergipark.org.tr/en/download/article-file/2504832) | dergipark.org.tr | B | §4.4 | ok |
| 80 | [TDV Kervansaray](https://islamansiklopedisi.org.tr/kervansaray) | islamansiklopedisi.org.tr | B | §4.4 | ok |
| 81 | [YÖK Açık Bilim](https://acikbilim.yok.gov.tr/handle/20.500.12812/424499) | acikbilim.yok.gov.tr | B | §4.4 | hata |
| 82 | [aralık](https://acikerisim.fsm.edu.tr/bitstreams/9b31919e-0d10-49f6-8057-8df94466ee43/download) | acikerisim.fsm.edu.tr | B | §4.4 | ok |
| 83 | [liste](https://wikiwand.com/en/articles/List_of_Seljuk_hans_and_kervansarays_in_Turkey) | wikiwand.com | B | §4.4 | engelli |
| 84 | [Sultan Han](https://en.wikipedia.org/wiki/Sultan_Han) | en.wikipedia.org | B | §4.4 | ok |
| 85 | [Vikipedi](https://en.wikipedia.org/wiki/Book_of_Dede_Korkut) | en.wikipedia.org | B | §4.4 | ok |
| 86 | [özet](https://www.turkedebiyati.org/dede-korkut-hikayelerinin-ozeti/) | turkedebiyati.org | B | §4.4 | ok |
| 87 | [Tepegöz](https://en.wikipedia.org/wiki/Tepeg%C3%B6z) | en.wikipedia.org | B | §4.4 | ok |
| 88 | [Iranica](https://iranicaonline.org/articles/kroglu-i-literary-tradition) | iranicaonline.org | B | §4.4 | engelli |
| 89 | [Vikipedi](https://en.wikipedia.org/wiki/Koroghlu) | en.wikipedia.org | B | §4.4 | ok |
| 90 | [TDV](https://islamansiklopedisi.org.tr/evliya-celebi) | islamansiklopedisi.org.tr | B | §4.4 | ok |
| 91 | [WHE](https://www.worldhistory.org/Evliya_Celebi/) | worldhistory.org | B | §4.4 | engelli |
| 92 | [Vikipedi](https://en.wikipedia.org/wiki/Seyahatname) | en.wikipedia.org | B | §4.4 | ok |
| 93 | [TDV Meddah](https://islamansiklopedisi.org.tr/meddah) | islamansiklopedisi.org.tr | B | §4.4 | ok |
| 94 | [Vikipedi](https://en.wikipedia.org/wiki/Meddah) | en.wikipedia.org | B | §4.4 | ok |
| 95 | [DergiPark](https://dergipark.org.tr/en/download/article-file/135981) | dergipark.org.tr | B | §4.4 | ok |
| 96 | [Bilgenç](https://www.bilgenc.com/masal-tekerlemeleri/) | bilgenc.com | C | §4.4 | engelli |
| 97 | [Vikipedi](https://en.wikipedia.org/wiki/Derinkuyu_Underground_City) | en.wikipedia.org | B | §4.4 | ok |
| 98 | [History](https://www.history.com/articles/derinkuyu-turkey-underground-city) | history.com | B | §4.4 | ok |
| 99 | [UNESCO](https://whc.unesco.org/en/list/358) | whc.unesco.org | A | §4.4 | engelli |
| 100 | [Vikipedi](https://en.wikipedia.org/wiki/Divri%C4%9Fi_Great_Mosque) | en.wikipedia.org | B | §4.4 | ok |
| 101 | [TDV](https://islamansiklopedisi.org.tr/gokmedrese--sivas) | islamansiklopedisi.org.tr | B | §4.4 | ok |
| 102 | [Vikipedi](https://en.wikipedia.org/wiki/G%C3%B6k_Medrese,_Sivas) | en.wikipedia.org | B | §4.4 | ok |
| 103 | [Vikipedi](https://en.wikipedia.org/wiki/Eshab-%C4%B1_Kehf_Cave) | en.wikipedia.org | B | §4.4 | ok |
| 104 | [Kure](https://kureansiklopedi.com/tr/detay/eshab-i-kehf-tarsus-9db69) | kureansiklopedi.com | B | §4.4 | ok |
| 105 | [Madain](https://madainproject.com/cave_of_the_seven_sleepers) | madainproject.com | C | §4.4 | ok |
| 106 | [Kure](https://kureansiklopedi.com/tr/detay/simurg-zumruduanka) | kureansiklopedi.com | B | §4.4 | ok |
| 107 | [Türk Edebiyatı](https://www.turkedebiyati.org/anka/) | turkedebiyati.org | B | §4.4 | ok |
| 108 | [WHE](https://www.worldhistory.org/article/797/ancient-greek-coins/) | worldhistory.org | B | §4.4 | engelli |
| 109 | [Sardis Exp.](https://sardisexpedition.org/en/essays/latw-kroll-coins-of-sardis) | sardisexpedition.org | A | §4.4 | ok |
| 110 | [Vikipedi](https://en.wikipedia.org/wiki/Croeseid) | en.wikipedia.org | B | §4.4 | ok |
| 111 | [Kure](https://kureansiklopedi.com/tr/detay/kapalicarsi-7d9f5461) | kureansiklopedi.com | B | §4.4 | ok |
| 112 | [İstanbul Tarihi](https://istanbultarihi.ist/561-istanbuls-bedestens) | istanbultarihi.ist | A | §4.4 | ok |
| 113 | [Galata](https://en.wikipedia.org/wiki/Galata) | en.wikipedia.org | B | §4.4 | ok |
| 114 | [TDV Ceneviz](https://islamansiklopedisi.org.tr/ceneviz) | islamansiklopedisi.org.tr | B | §4.4 | ok |
| 115 | [Yerebatan](https://archnet.org/sites/8249) | archnet.org | B | §4.4 | engelli |
| 116 | [UNESCO](https://ich.unesco.org/en/RL/karagz-turkish-shadow-theatre-00180) | ich.unesco.org | A | §4.4 | ok |
| 117 | [Kure](https://kureansiklopedi.com/tr/detay/karakoncolos-312b9) | kureansiklopedi.com | B | §4.4 | ok |
| 118 | [KHAS](https://academicrepository.khas.edu.tr/entities/publication/84d461af-5586-4c43-9c58-f44979f0b9e2) | academicrepository.khas.edu.tr | B | §4.4 | engelli |
| 119 | [UNESCO](https://whc.unesco.org/en/list/377) | whc.unesco.org | A | §4.4 | engelli |
| 120 | [Silk Road](https://en.unesco.org/silkroad/silk-road-themes/documentary-heritage/hittite-cuneiform-tablets-bogazkoy) | en.unesco.org | A | §4.4 | ok |
| 121 | [Penn](https://penn.museum/sites/gordion/?p=326) | penn.museum | A | §4.4 | ok |
| 122 | [WHE](https://www.worldhistory.org/Gordium/) | worldhistory.org | B | §4.4 | engelli |
| 123 | [Vikipedi](https://en.wikipedia.org/wiki/Seal_of_Solomon) | en.wikipedia.org | B | §4.4 | ok |
| 124 | [Jewish Enc.](https://www.jewishencyclopedia.com/articles/13843-solomon) | jewishencyclopedia.com | B | §4.4 | ok |
| 125 | [Met](https://www.metmuseum.org/en/essays/amulets-and-talismans-from-the-islamic-world) | metmuseum.org | A | §4.4 | engelli |
| 126 | [TDV](https://islamansiklopedisi.org.tr/koza-hani) | islamansiklopedisi.org.tr | B | §4.4 | ok |
| 127 | [DergiPark](https://dergipark.org.tr/en/download/article-file/214597) | dergipark.org.tr | B | §4.4 | ok |
| 128 | [Kure (vampirler)](https://kureansiklopedi.com/detay/turk-kulturunde-vampirler) | kureansiklopedi.com | B | §4.4 | ok |
| 129 | [Sümela](https://en.wikipedia.org/wiki/Sumela_Monastery) | en.wikipedia.org | B | §4.4 | ok |
| 130 | [Tor.com](https://tor.com/2009/11/02/mosaics-and-charioteers-guy-gavriel-kays-sarantine-mosaic) | tor.com | B | §4.5 | engelli |
| 131 | [Vikipedi](https://en.wikipedia.org/wiki/Lord_of_Emperors) | en.wikipedia.org | B | §4.5 | ok |
| 132 | [PRH](https://www.penguinrandomhouse.com/series/BQR/sarantine-mosaic/) | penguinrandomhouse.com | A | §4.5 | ok |
| 133 | [NEA rehberi](https://www.arts.gov/sites/default/files/Readers-Guide-WizardofEarthsea.pdf) | arts.gov | A | §4.5 | ok |
| 134 | [Taoizm](https://en.wikipedia.org/wiki/Le_Guin_and_Taoism) | en.wikipedia.org | B | §4.5 | ok |
| 135 | [LitCharts](https://www.litcharts.com/lit/a-wizard-of-earthsea/themes/cosmic-balance) | litcharts.com | C | §4.5 | ok |
| 136 | [SSS](https://faq.brandonsanderson.com/knowledge-base/what-are-sandersons-laws-of-magic/) | faq.brandonsanderson.com | A | §4.5, §17.1.1 | ok |
| 137 | [Coppermind](https://coppermind.net/wiki/Sanderson%27s_Laws_of_Magic) | coppermind.net | C | §4.5 | engelli |
| 138 | [2. yasa](https://brandonsanderson.com/sandersons-second-law/) | brandonsanderson.com | A | §4.5 | engelli |
| 139 | [Vikipedi](https://en.wikipedia.org/wiki/The_Lies_of_Locke_Lamora) | en.wikipedia.org | B | §4.5 | ok |
| 140 | [NPR](https://www.npr.org/2015/08/29/435543005/the-gentlemen-bastards-unfold-sumptuous-stories-within-stories) | npr.org | B | §4.5 | engelli |
| 141 | [Vikipedi](https://en.wikipedia.org/wiki/%C4%B0hsan_Oktay_Anar) | en.wikipedia.org | B | §4.5 | ok |
| 142 | [DergiPark](https://dergipark.org.tr/en/download/article-file/186779) | dergipark.org.tr | B | §4.5 | ok |
| 143 | [Goodreads](https://www.goodreads.com/author/show/5818972.Bar___M_stecapl_o_lu) | goodreads.com | C | §4.5 | ok |
| 144 | [Bookbot](https://bookbot.com/series/the-perg-legends) | bookbot.com | C | §4.5 | ok |
| 145 | [Hürriyet](https://www.hurriyet.com.tr/kitap-sanat/bu-topraklarin-hayal-gucune-resmi-gecit-yaptirmak-istedim-41777492) | hurriyet.com.tr | B | §4.5 | ok |
| 146 | [Vikipedi](https://www.wikipedia.org/wiki/Jonathan_Strange_%26_Mr_Norrell) | wikipedia.org | B | §4.5 | ok |
| 147 | [OUP](https://blog.oup.com/2015/06/jonathan-strange-mr-norrell-magic/) | blog.oup.com | B | §4.5 | engelli |
| 148 | [Vikipedi](https://en.wikipedia.org/wiki/The_Fifth_Season_(novel)) | en.wikipedia.org | B | §4.5 | ok |
| 149 | [Jemisin](https://nkjemisin.com/2015/08/tricking-readers-into-acceptance/) | nkjemisin.com | A | §4.5 | hata |
| 150 | [Vikipedi](https://en.wikipedia.org/wiki/Samarkand_(novel)) | en.wikipedia.org | B | §4.5 | ok |
| 151 | [Vikipedi](https://www.wikipedia.org/wiki/Assassin%27s_Apprentice) | wikipedia.org | B | §4.5 | ok |
| 152 | [PRH](https://www.penguinrandomhouse.com/series/ROE/realm-of-the-elderlings/) | penguinrandomhouse.com | A | §4.5 | ok |
| 153 | [Vikipedi](https://en.wikipedia.org/wiki/Ankh-Morpork) | en.wikipedia.org | B | §4.5 | ok |
| 154 | [L-Space](https://wiki.lspace.org/Guilds) | wiki.lspace.org | C | §4.5 | ok |
| 155 | [Vikipedi](https://en.wikipedia.org/wiki/My_Name_Is_Red) | en.wikipedia.org | B | §4.5 | ok |
| 156 | [EBSCO](https://www.ebsco.com/research-starters/literature-and-writing/my-name-red-orhan-pamuk) | ebsco.com | B | §4.5 | ok |
| 157 | [MetaFilter](https://fanfare.metafilter.com/show/the-name-of-the-wind) | fanfare.metafilter.com | C | §4.5 | engelli |
| 158 | [Britannica](https://www.britannica.com/topic/The-Name-of-the-Rose-novel-by-Eco) | britannica.com | B | §4.5 | engelli |
| 159 | [NYRB](https://www.nybooks.com/articles/1983/07/21/murder-in-the-monastery/) | nybooks.com | B | §4.5 | ok |
| 160 | [Reactor](https://reactormag.com/what-makes-an-unreliable-narrator-severians-voice-in-gene-wolfes-the-book-of-the-new-sun/) | reactormag.com | B | §4.5 | ok |
| 161 | [Vikipedi](https://en.wikipedia.org/wiki/Gene_Wolfe) | en.wikipedia.org | B | §4.5 | ok |
| 162 | [Vikipedi](https://www.wikipedia.org/wiki/Lajos_Egri) | wikipedia.org | B | §4.7.1 | ok |
| 163 | [SuperSummary](https://www.supersummary.com/the-art-of-dramatic-writing/summary) | supersummary.com | C | §4.7.1 | engelli |
| 164 | [Goodreads yazısı](https://www.goodreads.com/author_blog_posts/6058330-story-and-the-dimensions-of-character?tab=author) | goodreads.com | C | §4.7.1 | ok |
| 165 | [Writer’s Store](https://www.writersstore.com/blogs/news/the-character-web) | writersstore.com | C | §4.7.1 | engelli |
| 166 | [Publishing Crawl](https://publishingcrawl.com/p/john-trubys-theory-of-opponents) | publishingcrawl.com | C | §4.7.1 | ok |
| 167 | [Writer’s Store alıntısı](https://writersstore.com/blogs/news/structure-and-character-excerpted-with-permission-from-the-book-story-part-one) | writersstore.com | C | §4.7.1 | engelli |
| 168 | [HWBA: şüphe düz yayın anahtarı](https://www.helpingwritersbecomeauthors.com/doubt-key-flat-character-arcs/) | helpingwritersbecomeauthors.com | C | §4.7.1 | hata |
| 169 | [Düz yay 1](https://www.helpingwritersbecomeauthors.com/flat-character-arc-1/) | helpingwritersbecomeauthors.com | C | §4.7.1 | hata |
| 170 | [Dramatica böl. 4](https://dramatica.com/theory/book/chapters/04.html) | dramatica.com | A | §4.7.1 | ok |
| 171 | [Storymind](https://storymind.com/blog/the-8-archetypal-characters/) | storymind.com | A | §4.7.1 | ok |
| 172 | [HWBA 8½ arketip](https://www.helpingwritersbecomeauthors.com/8-%C2%BD-character-archetypes-writing/) | helpingwritersbecomeauthors.com | C | §4.7.1 | hata |
| 173 | [Tingley Acting](https://tingley-acting.pages.dev/blog/craft-and-technique/objective-obstacle-tactic-the-tools-that-do-the-work/) | tingley-acting.pages.dev | C | §4.7.1 | ok |
| 174 | [Fiveable](https://fiveable.me/acting-for-the-stage/unit-3/integrating-objectives-obstacles-actions-scene-work/study-guide/QZ1wfJTdKEvxKUM0) | fiveable.me | C | §4.7.1 | ok |
| 175 | [Theatrefolk](https://www.theatrefolk.com/dta_lesson_plans/script-analysis-the-actor-s-perspective-the-stanislavski-method) | theatrefolk.com | C | §4.7.1 | ok |
| 176 | [Aalto tezi (Fince)](https://aaltodoc.aalto.fi/server/api/core/bitstreams/ca7b8c17-18ca-43e3-abd5-9b0f5f975398/content) | aaltodoc.aalto.fi | B | §4.7.1 | ok |
| 177 | [Final Draft: alt metin](https://www.finaldraft.com/blog/how-to-write-subtext-in-dialogue) | finaldraft.com | C | §4.7.2, §17.8 | ok |
| 178 | [Final Draft: buzdağı](https://www.finaldraft.com/blog/what-is-the-iceberg-theory-and-how-can-it-help-your-writing) | finaldraft.com | C | §4.7.2, §17.8 | ok |
| 179 | [No Film School](https://nofilmschool.com/screenplay-subtext) | nofilmschool.com | C | §4.7.2, §17.8 | ok |
| 180 | [AuthorLink](https://authorlink.com/writing-insights/on-the-nose-dialogue-vs-great-subtext/) | authorlink.com | C | §4.7.2, §17.8 | ok |
| 181 | [MasterClass](https://www.masterclass.com/articles/how-to-write-subtext) | masterclass.com | C | §4.7.2, §17.8 | engelli |
| 182 | [Vikipedi](https://en.wikipedia.org/wiki/Scene_and_sequel) | en.wikipedia.org | B | §4.7.2 | ok |
| 183 | [Helping Writers Become Authors](https://www.helpingwritersbecomeauthors.com/scene-structure/) | helpingwritersbecomeauthors.com | C | §4.7.2, §17.2.3 | hata |
| 184 | [Writers Helping Writers](https://writershelpingwriters.net/2015/01/writing-patterns-fiction-scene-sequel/) | writershelpingwriters.net | C | §4.7.2 | ok |
| 185 | [No Film School](https://nofilmschool.com/alfred-hitchcock-and-francois-truffaut-explain-surprise-vs-suspense) | nofilmschool.com | C | §4.7.2, §17.3.3 | ok |
| 186 | [Writer’s Digest](https://writersdigest.com/write-better-fiction/surprise-vs-suspense-and-how-to-pair-them-in-your-writing) | writersdigest.com | C | §4.7.2 | ok |
| 187 | [John Yorke Story](https://www.johnyorkestory.com/five-act-structure/) | johnyorkestory.com | A | §4.7.2 | ok |
| 188 | [The Script Blog](https://thescriptblog.com/on-john-yorkes-into-the-woods) | thescriptblog.com | C | §4.7.2 | hata |
| 189 | [Game Developer: *What You Give Is What You Get*](https://gamedeveloper.com/design/what-you-give-is-what-you-get-environmental-storytelling-in-games) | gamedeveloper.com | B | §4.7.2 | ok |
| 190 | [SBGames bildirisi](https://sol.sbc.org.br/index.php/sbgames/article/download/45370/45131/) | sol.sbc.org.br | B | §4.7.2 | hata |
| 191 | [Game Developer: dialogue barks](https://gamedeveloper.com/design/adding-life-to-worlds-with-dialogue-barks) | gamedeveloper.com | B | §4.7.3, §17.7 | ok |
| 192 | [How To Write Video Game Barks](https://howtowriteagame.substack.com/p/how-to-write-video-game-barks) | howtowriteagame.substack.com | C | §4.7.3, §17.7 | ok |
| 193 | [8 temel ilke](https://www.gamedeveloper.com/game-platforms/8-key-principles-of-writing-effective-game-dialogue) | gamedeveloper.com | B | §4.7.3, §17.7 | ok |
| 194 | [NPC diyaloğuyla dünya kurmak](https://www.gamedeveloper.com/design/worldbuilding-with-npc-dialogue-a-beginner-s-guide) | gamedeveloper.com | B | §4.7.3 | ok |
| 195 | [GTA V yaya diyalogu](https://gamedeveloper.com/design/breaking-down-gta-v-s-pedestrian-dialogue-system-an-analysis-with-speculative-examples) | gamedeveloper.com | B | §4.7.3 | ok |
| 196 | [Dallı budaklı sohbet sistemleri 5](https://www.gamedeveloper.com/design/branching-conversation-systems-and-the-working-writer-part-5-arts-and-craft) | gamedeveloper.com | B | §4.7.3 | ok |
| 197 | [Game Developer: *Companions: Creating Player Bonds*](https://gamedeveloper.com/design/companions-creating-player-bonds) | gamedeveloper.com | B | §4.7.3 | ok |
| 198 | [PC Gamer: “tuhaf Zindan Ustaları”](https://pcgamer.com/games/rpg/larian-gave-baldurs-gate-3-its-acclaimed-reactivity-by-approaching-it-as-weird-dungeon-masters) | pcgamer.com | B | §4.7.3 | ok |
| 199 | [GamesRadar: itibar sistemi](https://www.gamesradar.com/games/baldur-s-gate/baldurs-gate-3-writer-says-the-rpgs-reputation-system-exists-because-larian-cant-just-let-players-break-party-members-we-would-be-working-on-the-game-forever/) | gamesradar.com | B | §4.7.3 | ok |
| 200 | [PC Gamer: yüzlerce karakter konsepti](https://pcgamer.com/games/rpg/to-create-its-cast-of-baldurs-gate-3-companions-larian-came-up-with-hundreds-and-hundreds-of-character-concepts-it-was-a-huge-huge-list) | pcgamer.com | B | §4.7.3 | ok |
| 201 | [GamesRadar: yoldaşlar arası etkileşim](https://www.gamesradar.com/games/rpg/the-thing-i-wanted-more-of-from-baldurs-gate-3-is-also-something-larian-wants-to-improve-on-in-divinity-more-interaction-between-companions) | gamesradar.com | B | §4.7.3 | ok |
| 202 | [Kotaku: onay eşikleri](https://kotaku.com/baldurs-gate-3-romance-sex-scenes-gale-halsin-approval-2000658473) | kotaku.com | B | §4.7.3 | engelli |
| 203 | [Game Developer](https://www.gamedeveloper.com/design/looking-at-mass-effect-2-design-decisions-and-why-they-work) | gamedeveloper.com | B | §4.7.3 | ok |
| 204 | [RPGSite](https://www.rpgsite.net/feature/11111-mass-effect-2-loyalty-missions-consequences-how-to-gain-loyalty-resolve-conflicts) | rpgsite.net | B | §4.7.3 | ok |
| 205 | [PopMatters](https://popmatters.com/122619-the-loyalty-missions-of-mass-effect-2-part-1-2496182041.html) | popmatters.com | B | §4.7.3 | ok |
| 206 | [StrategyWiki](https://strategywiki.org/wiki/Fire_Emblem_Awakening/Supports) | strategywiki.org | C | §4.7.3 | engelli |
| 207 | [Siliconera](https://www.siliconera.com/getting-invested-fire-emblem-fates-supports-relationships/) | siliconera.com | B | §4.7.3 | ok |
| 208 | [gamedev.net](https://gamedev.net/blogs/entry/2295046/) | gamedev.net | C | §4.7.3 | engelli |
| 209 | [Audiokinetic](https://audiokinetic.com/en/a-speed-run-through-the-world-of-voice-design) | audiokinetic.com | A | §4.7.3 | ok |
| 210 | [GamesRadar](https://www.gamesradar.com/you-no-talk-good-how-dialogue-defines-the-games-we-play) | gamesradar.com | B | §4.7.3 | ok |
| 211 | [rpgmaker.net](https://rpgmaker.net/articles/125) | rpgmaker.net | C | §4.7.3 | engelli |
| 212 | [Ankara Üniv. açık ders: Senaryo Yazım Biçimi](https://acikders.ankara.edu.tr/pluginfile.php/91183/mod_resource/content/1/Senaryo%20Yazim%20Bicimi.docx) | acikders.ankara.edu.tr | B | §4.7.4, §17.3.1 | ok |
| 213 | [iienstitu: diyalog ve senaryoda diyalog yazımı](https://www.iienstitu.com/blog/diyalog-ve-senaryoda-diyalog-yazimi) | iienstitu.com | C | §4.7.4, §17.3.1 | engelli |
| 214 | [iienstitu: senaryo yazma teknikleri](https://www.iienstitu.com/tr/blog/senaryo-yazma-teknikleri) | iienstitu.com | C | §4.7.4 | engelli |
| 215 | [LocalizeDirect](https://www.localizedirect.com/posts/turkish-game-localization) | localizedirect.com | C | §4.7.4, §17.9 | ok |
| 216 | [Logrus](https://games.logrusit.com/en/news/localization-for-turkey/) | games.logrusit.com | C | §4.7.4, §17.9 | ok |
| 217 | [Game Developer: yerelleştirmeye uygun yazım](https://www.gamedeveloper.com/production/developers-make-your-game-localization-friendly-a-few-tips-part-2-) | gamedeveloper.com | B | §4.7.4, §17.9 | ok |
| 218 | [Alconost](https://medium.com/@Alconost/how-to-prepare-game-for-localization-cda2aa3ea294) | medium.com | C | §4.7.4, §17.9 | engelli |
| 219 | [Arcweave: 10 anlatı tasarım aracı](https://blog.arcweave.com/top-10-tools-for-narrative-design) | blog.arcweave.com | C | §4.7.5 | ok |
| 220 | [Game Story Tool Compendium](https://medium.com/game-writing-guide/game-story-tool-compendium-4870011a7d12) | medium.com | C | §4.7.5, §17.10.4 | engelli |
| 221 | [Twine, Ink, Yarn karşılaştırması](https://medium.com/@haikus_by_KN/authoring-interactive-narrative-in-twine-2-vs-ink-a-quick-and-dirty-comparison-using-examples-e695eb4dfc3e) | medium.com | C | §4.7.5, §17.10.4 | engelli |
| 222 | [Game Developer: ücretsiz anlatı araçları](https://gamedeveloper.com/game-platforms/the-best-free-tools-for-narrative-games) | gamedeveloper.com | B | §4.7.5 | ok |

### 20.6 Kaynak kullanım ilkeleri

1. **Bağlantı = yön.** Kaynak bir iddiayı *destekler*; iddianın sorumluluğu bu kitaptadır.
2. **Edebî esin = soyut ilke.** Karakter, ad, olay örgüsü, sahne ve cümle alınmadı (§4.5, kopya kontrol listesi §4.6).
3. **Kurmaca ≠ tarih.** Kültepe mühürleri, Ahilik, Hızır, Şahmeran, Yedi Uyurlar gibi gerçek malzeme *esin*dir; kitabın kurumları (Mühür Kanunları, Kızıl Mühür Konseyi, ak damga) **kurmacadır** (§0.1).
4. **Kişisel veri ve kimlik.** Bu pakette e-posta, anahtar, parola ya da özel bağlantı **yoktur**; `verify_book.py` bunu tarar (§21).

<a id="s21"></a>
## 21. Ekler: dosyalar, betikler, şemalar, kodlar

> **Bu bölümün işi:** paketi *yeniden üretmek* ve *kendi kod tabanınıza bağlamak* için gereken somut şeyleri bir arada vermek. Dosya listesi ve şema alanları **dosyalardan otomatik** üretilmiştir (elle yazılmadı); bu bölümle bir dosya çelişirse **dosya** doğrudur.

### 21.1 Dosya ağacı

Depo içinde `docs/story/` altında durur (kitap + veri + betikler). Boyutlar bayttır.

| Dosya | Boyut | İçerik |
|---|---|---|
| `IDLE_ANATOLIA_HIKAYE_KITABI.md` | — | bu kitap (kendi boyutu burada yazılmaz) |
| `README.md` | — | paket özeti ve dizin yerleşimi |
| `parts/S00 … S21` (25 dosya) | 422622 | kitabın düzyazı parçaları ({{VAL}}/{{GEN}} yer tutuculu) — düzenlemek için |
| `diyaloglar/K1 … K9` (9 dosya) | 680943 | ana diyalogların okunabilir dökümü (betik üretir; elle düzenlenmez) |
| `data/alti_kapi.json` | 2688 | Altı Kapı: Parça, kilit, Kefil, Konsey yüzü, Perde |
| `data/arketip_simulasyonu.json` | 3480 | Oyuncu arketipi benzetimi: oy/ağırlık/son erişimi |
| `data/bayrak_sozlugu.json` | 26797 | 146 bayrak: anlam, set eden, okuyan |
| `data/canon_secenekler.json` | 2708 | 9 kanon seçeneğinin kitap karşılığı ve ödülü (N-8) |
| `data/dialogues_ana.json` | 814446 | Ana hikâye diyalogları P04–P63 (taslak; kitap biçimi) |
| `data/dialogues_ana_compat.json` | 830422 | Ana hikâye diyalogları (kanon yükleyici uyumlu biçim) |
| `data/dialogues_vs.json` | 33134 | Dikey dilim diyalogları (kitap biçimi) |
| `data/dialogues_vs_compat.json` | 33498 | Dikey dilim diyalogları (kanon yükleyici uyumlu biçim) |
| `data/dlc_kancalari.json` | 1523 | 5 devam kancası (DLC) |
| `data/eklenen_esyalar.json` | 4312 | 13 yeni eşya (kanon yükleyici biçimi) |
| `data/eklenen_tarifler.json` | 1689 | 4 yeni tarif (kanon yükleyici biçimi) |
| `data/foreshadow_defteri.json` | 10406 | 68 tohum: ekildiği ve meyve verdiği Perde |
| `data/ifsalar.json` | 8519 | R1–R12 ifşalar ve ipucu zincirleri (Üç İpucu Kuralı) |
| `data/iliski_yaylari.json` | 2425 | 6 yoldaş ilişki yayı (30/60/90 kalpte olaylar) |
| `data/ipuclari.json` | 4681 | 60 ipucu: Perde, kip, bağlı ifşa |
| `data/kader_kararlari.json` | 20382 | D01–D15 kalıcı kararlar: seçenekler, bayraklar, etkiler, kanon karşılıkları |
| `data/karakter_kitabi.json` | 118302 | Karakter Kitabı: kartlar, düetler, kanallar, sahne kartları, kipler (yazım verisi; oyuna girmez) |
| `data/kisim_catalog.json` | 4828 | 9 Kısım künyesi: mevsim, şenlik, soru/cevap, Perde arası boşluklar |
| `data/link_check.json` | 49831 | Dış bağlantı denetimi sonucu (§20.3) — denetim verisi |
| `data/mektuplar.json` | 2298 | L1–L9 mektup ve F1/F2 sahte mektup künyeleri |
| `data/migration_map.json` | 1413 | 16 kanon adım → Perde eşlemesi |
| `data/migration_states.json` | 26471 | 17 kanon ilerleme noktasının göç sonucu |
| `data/miths.json` | 773 | 3 mit (masal) künyesi |
| `data/muhakeme_taniklari.json` | 3517 | Büyük Muhakeme tanıkları ve ağırlık katmanları |
| `data/npcs_additions.json` | 8784 | 15 yeni NPC (kanon NPC kaydı biçimi) |
| `data/perde_catalog.json` | 92725 | 63 Perde: bölge, düğüm, kişiler, kapı, ödül, karar/ipucu/tohum bağları, süre bütçesi |
| `data/quests_vs.json` | 1133 | Dikey dilim yan görev tanımı |
| `data/sonlar.json` | 2710 | A/B/C/C2/D sonları, güçlü/zayıf biçim koşulları |
| `data/tempo_cizelgesi.json` | 5842 | Perde başı süre, persona günleri, beceri kapıları |
| `data/tr_dialogue_ana.json` | 509780 | Ana hikâye diyaloglarının Türkçe metinleri (anahtar → metin) |
| `data/tr_dialogue_vs.json` | 17434 | Dikey dilim Türkçe metinleri (anahtar → metin) |
| `data/tr_story.json` | 63290 | Ana hat Türkçe metin anahtarları (Perde, karar, Kısım, NPC, eşya, tarif) |
| `data/yan_gorevler.json` | 21797 | 42 yan görev: tip, veren, bölge, ana hat bağı, ödül |
| `data/canon/dart_item_ids.json` | 659 | Dart kodundaki eşya kimlikleri (anlık görüntü) [P] |
| `data/canon/enemies.json` | 4050 | kanon düşmanlar [P] |
| `data/canon/initial_nodes.json` | 71 | başlangıçta açık düğümler [P] |
| `data/canon/items.json` | 14858 | kanon eşyalar [P] |
| `data/canon/nodes.json` | 13732 | kanon düğümler (han/şehir) [P] |
| `data/canon/npcs.json` | 10222 | kanon NPC’ler (15) [P] |
| `data/canon/recipes.json` | 6672 | kanon tarifler [P] |
| `data/canon/regions_world.json` | 16318 | kanon bölgeler ve dünya [P] |
| `data/canon/story_options_extract.json` | 2624 | 3 kanon karar adımının seçenek anlık görüntüsü (Dart kodundan elle çıkarıldı) [P] |
| `data/canon/story_steps_extract.jsonl` | 5874 | 16 kanon hikâye adımı (Dart kodundan elle çıkarıldı) [P] |
| `data/canon/tr.json` | 6407 | kanon Türkçe metin anahtarları [P] |
| `calc/assemble_story.py` | 31152 | kitabı parçalardan birleştirir (bu betik) |
| `calc/build_char.py` | 32626 | Karakter Kitabı + C01–C20 denetimleri |
| `calc/build_dialogue.py` | 33402 | diyaloglar: dikey dilim + D01–D13 (varsayılan); `ana` kipinde ana hikâye diyalogları + ek denetimler (D14–D31) |
| `calc/build_story.py` | 58670 | ana veri + V01–V35 denetimleri |
| `calc/check_links.py` | 3419 | dış bağlantı denetimi (ağ ister) |
| `calc/lint_loc.py` | 7609 | yerelleştirme lint’i (LOC01–LOC06) |
| `calc/mut_book.py` | 4930 | verify_book.py’nin mutasyon sınaması (17 kasıtlı bozma) |
| `calc/sd_cast.py` | 27793 | kadro, Altı Kapı, Kısım, yeni eşya/tarif verisi |
| `calc/sd_char_a.py` | 27027 | Karakter Kitabı kartları (katman A) |
| `calc/sd_char_b.py` | 18211 | Karakter Kitabı kartları (katman B, C, Hızır) |
| `calc/sd_char_ops.py` | 32544 | düetler, kanallar, sahne kartları, kipler |
| `calc/sd_dialogue.py` | 29156 | diyalog yazım DSL’i ve dikey dilim diyalogları |
| `calc/sd_dlg_k1.py` | 34657 | ana diyaloglar K1 Zemheri (P04–P07) |
| `calc/sd_dlg_k2.py` | 59376 | ana diyaloglar K2 Hıdırellez (P08–P14) |
| `calc/sd_dlg_k3.py` | 69483 | ana diyaloglar K3 Yayla Göçü (P15–P21) |
| `calc/sd_dlg_k4.py` | 76391 | ana diyaloglar K4 Bağ Bozumu (P22–P28) |
| `calc/sd_dlg_k5.py` | 82312 | ana diyaloglar K5 Ocak Geceleri (P29–P35) |
| `calc/sd_dlg_k6.py` | 81710 | ana diyaloglar K6 Kapalıçarşı (P36–P42) |
| `calc/sd_dlg_k7.py` | 66862 | ana diyaloglar K7 Dönüş (P43–P49) |
| `calc/sd_dlg_k8.py` | 124762 | ana diyaloglar K8 Altı Kefil (P50–P56) |
| `calc/sd_dlg_k9.py` | 122559 | ana diyaloglar K9 Büyük Muhakeme (P57–P63) |
| `calc/sd_dlg_lib.py` | 1873 | ana diyaloglar için DSL kaplaması (grup `ana`, `AND`, `seq`) |
| `calc/sd_gen_extra.py` | 14923 | Altı Kapı, kanon adım, bayrak grubu, Kısım künyesi vb. MD parçaları |
| `calc/sd_lib.py` | 2022 | ortak sabitler (özellikler, tür adları) |
| `calc/sd_links.py` | 1708 | Markdown bağlantı çıkarıcı (parantez dengeli) |
| `calc/sd_misc.py` | 44740 | kararlar, ifşalar, mektuplar, sonlar, bayrak açıklamaları, DLC, benzetim verisi |
| `calc/sd_perde_1.py` | 23859 | Perde verisi P01–P21 |
| `calc/sd_perde_2.py` | 26292 | Perde verisi P22–P42 |
| `calc/sd_perde_3.py` | 26914 | Perde verisi P43–P63 |
| `calc/sd_side.py` | 18250 | 42 yan görev verisi |
| `calc/verify_book.py` | 15054 | birleşik kitabı denetler (B01–B15) |
| `calc/verify_ids.py` | 3008 | metindeki kimlikleri veriyle eşler |

> **Not.** `data/*.json` dosyalarının hepsi **betikle üretilir** (`calc/sd_*.py` → `build_*.py`); elle düzenlemeyin, kaynak `sd_*.py` dosyasını düzenleyip zinciri yeniden çalıştırın (§21.2). Oyuna *alınacak* dosyalar §14.3.1’deki “dosya haritası”ndadır; `karakter_kitabi.json`, `tempo_cizelgesi.json`, `arketip_simulasyonu.json` ve `link_check.json` **yazım/denetim verisidir**, oyuna girmez.

### 21.2 Betik zinciri — sırayla

Hepsi **yalnız Python 3 standart kütüphanesi** kullanır (üçüncü taraf paket yok; `check_links.py` ayrıca `curl` ister). Komutlar `docs/story/calc/` dizininden, `python3 -I` (yalıtılmış kip) ile çalışır; betikler kendi dizinlerini kendileri `sys.path`’e ekler. Kanon anlık görüntüsü `docs/story/data/canon/` altındadır — **kendi dalınızdaki güncel kanon dosyalarıyla değiştirip yeniden çalıştırmanız önerilir** (§14.1, V16/V34).

| # | Komut | Ne yapar | Üretir | Bu sürümdeki sonuç |
|---|---|---|---|---|
| 1 | `python3 -I build_story.py ../data/canon ../out` | 63 Perde, kararlar, ifşalar, bayraklar, yan görevler, sonlar, tempo, göç; **V01–V35** | `out/data/*.json`, `out/gen/*.md`, `out/report.json` | 35 denetim, **0 hata** |
| 2 | `python3 -I build_dialogue.py ../data/canon ../out` | Dikey dilim diyalogları (DSL: `sd_dialogue.py`); **D01–D13** | `dialogues_vs*.json`, `tr_dialogue_vs.json`, `dilim_report.json` | 13 denetim, **0 hata** |
| 3 | `python3 -I build_char.py ../out` | Karakter Kitabı; **C01–C20** | `karakter_kitabi.json`, `char_report.*`, `char_stats.json`, `gen/kk_*.md` | 20 denetim, **0 hata**, 1 uyarı |
| 4 | `python3 -I build_dialogue.py ../data/canon ../out ana` | **Ana hikâye diyalogları P04–P63** (DSL kaplaması `sd_dlg_lib.py`; kaynak `sd_dlg_k1.py … sd_dlg_k9.py`); 26 denetim (D01–D31 arasından). **Adım 3’ten sonra** çalışmalıdır: `karakter_kitabi.json` ister | `dialogues_ana*.json`, `tr_dialogue_ana.json`, `ana_report.json`, `out/diyaloglar/K*.md` | 26 denetim, **0 hata**, 0 uyarı |
| 5 | `python3 -I lint_loc.py --canon-tr ../data/canon/tr.json --data ../out/data` | Kanon `tr.json` + kitap anahtarlarını birleştirir; **LOC01–LOC06** (§14.7.4) | stdout (+ `out/lint_loc_report.txt`) | 861 anahtar birleşti, 735 başvuru/kalıp denetlendi — hata: 0, uyarı: 0 |
| 6 | `python3 -I check_links.py ../parts ../out/data/link_check.json` | Dış bağlantıları `curl` ile dener (**ağ ister**) | `link_check.json` | §20.3 |
| 7 | `python3 -I assemble_story.py ../parts ../out ../out/IDLE_ANATOLIA_HIKAYE_KITABI.md` | Düzyazı parçalarını + `{{VAL}}`/`{{GEN}}` yer tutucularını birleştirir | kitap, `out/book_stats.json` | tanımsız yer tutucu **hatadır** (çıkış kodu 1) |
| 8 | `python3 -I verify_book.py ../out/IDLE_ANATOLIA_HIKAYE_KITABI.md ../out ../parts` | Birleşik kitabı denetler: bağlantılar, tablolar, §-başvuruları, e-posta/anahtar/model-adı taraması… | stdout | çıkış kodu 0 = geçti |
| 9 | `python3 -I verify_ids.py ../out/IDLE_ANATOLIA_HIKAYE_KITABI.md ../out ../data/canon` | Metinde ``kod biçiminde`` geçen kimlikler veride ya da kanonda var mı | stdout | çıkış kodu 0 = geçti |
| 10 | `python3 -I mut_book.py ../out/IDLE_ANATOLIA_HIKAYE_KITABI.md ../out ../parts` | **8’in kendi sınaması (isteğe bağlı):** kitabın kasıtlı bozulmuş kopyalarında `verify_book.py` hata veriyor mu | stdout (geçici dosyalar silinir; gerçek rapora dokunmaz) | 17/17 mutant yakalandı |

**Sıra neden böyle?** 2 ve 3, 1’in yazdığı veriye ihtiyaç duyar; 4, 1’in ve 3’ün çıktısını (Perde kataloğu, bayrak/ipucu sözlükleri, Karakter Kitabı) okur; 5, 1–4’ün çıktısını okur; 7, 1–6’nın çıktısını (`gen/`, `data/`, `link_check.json`, `report.json`, `char_stats.json`, `dilim_report.json`, `ana_report.json`) okur; 10, 8’i sınar. `out/` yoksa oluşturulur; betikler aynı adlı **mevcut dosyaların üzerine yazar**.

**Doğrulayıcıların ne ölçmediği** §20.3’te; **mutasyon sınaması kapsamı** da orada. Kısacası: yeşil çıktı “iç tutarlılık sağlandı” demektir, “hikâye iyi / oyun çalışıyor” demek **değildir**.

**Üretilmiş değerler.** Kitaptaki tüm sayılar `assemble_story.py` içinde veriden hesaplanır (`{{VAL:anahtar}}`); okuma hızı `build_story.py` içindeki tek sabittir (`WPM = 145` sözcük/dk; §12.2’deki “≈ 381 dk okuma” bununla hesaplanır). Bir veri değişirse kitap yeniden birleştirildiğinde sayılar kendiliğinden güncellenir; **elle yazılmış sayı** `verify_book.py` ile yakalanmaz — bu yüzden düzyazı parçalarında sayı yerine yer tutucu kullanın.

### 21.3 Veri şemaları — alan özetleri

*Aşağıdaki tablo `out/data/*.json` dosyalarından **otomatik** çıkarılmıştır (ilk kayıtların alanları). Kanon yükleyiciyle uyumlu olması gereken dosyalar (`npcs_additions`, `eklenen_esyalar`, `eklenen_tarifler`, `dialogues_vs_compat`) için ayrıntı §14.4’te ve V35’tedir; diğer şemalar bu kitaba özgüdür [Ö] — alan adları bağlayıcıdır, sürümlenmelidir (§14.3).*

| Dosya | Tür | Adet / alan | Alanlar |
|---|---|---|---|
| `alti_kapi.json` | liste | 6 | `no`, `region`, `han`, `fragment`, `fname`, `ahit`, `lock`, `skill_now`, `skill_gdd`, `lock_lv`, `kefil`, `council`, `perde`, `handoff` |
| `arketip_simulasyonu.json` | liste | 7 | `id`, `name`, `oy`, `oy_list`, `hizir`, `W`, `tier`, `traits`, `ends`, `chosen`, `flag_count` |
| `bayrak_sozlugu.json` | liste | 146 | `id`, `desc`, `setBy`, `readBy` |
| `canon_secenekler.json` | liste | 9 | `decisionNo`, `decision`, `bookOption`, `flag`, `opt`, `akce`, `stars`, `item`, `combat`, `craftPct`, `marketPct`, `traitGain` |
| `dialogues_ana.json` | liste | 60 | `id`, `npcId`, `perdeId`, `nodeId`, `startNode`, `nodes` |
| `dialogues_ana_compat.json` | liste | 60 | `id`, `npcId`, `perdeId`, `nodeId`, `startNode`, `nodes` |
| `dialogues_vs.json` | liste | 5 | `id`, `npcId`, `perdeId`, `nodeId`, `startNode`, `nodes` |
| `dialogues_vs_compat.json` | liste | 5 | `id`, `npcId`, `perdeId`, `nodeId`, `startNode`, `nodes` |
| `dlc_kancalari.json` | liste | 5 | `id`, `name`, `hook`, `tie`, `w` |
| `eklenen_esyalar.json` | liste | 13 | `id`, `nameKey`, `category`, `rarity`, `tier`, `baseValue`, `stackable`, `weight`, `nonTradable`, `tags`, `spriteId` |
| `eklenen_tarifler.json` | liste | 4 | `id`, `nameKey`, `skill`, `requiredLevel`, `baseDurationSec`, `xpReward`, `inputs`, `outputItemId`, `outputQty` |
| `foreshadow_defteri.json` | liste | 68 | `id`, `plantedAt`, `payoffAt`, `meaning` |
| `ifsalar.json` | liste | 12 | `id`, `perde`, `title`, `truth`, `clues`, `ok` |
| `iliski_yaylari.json` | liste | 6 | `npc`, `name`, `lie`, `truth`, `key`, `heart30`, `heart60`, `heart90`, `end` |
| `ipuclari.json` | liste | 60 | `id`, `perde`, `mode` |
| `kader_kararlari.json` | liste | 15 | `no`, `key`, `perde`, `canon`, `perm`, `title`, `q`, `opts` |
| `karakter_kitabi.json` | nesne | 9 | `surum`, `etiket`, `kurallar`, `kipler`, `karakterler`, `cevap_anahtarlari`, `cifter`, `kanallar`, `sahne_kartlari` |
| `kisim_catalog.json` | liste | 9 | `no`, `id`, `name`, `season`, `region`, `perde`, `act`, `circle`, `festival`, `question`, `answer`, `gaps` |
| `link_check.json` | nesne | 4 | `tarih`, `toplam`, `sayim`, `sonuc` |
| `mektuplar.json` | liste | 11 | `id`, `carrier`, `perde`, `kind`, `tone`, `gist` |
| `migration_map.json` | liste | 16 | `oldStepId`, `newPerdeId` |
| `migration_states.json` | liste | 17 | `canonIndex`, `lastDoneCanonStep`, `completedThroughNo`, `completedCount`, `activePerdeId`, `activePerdeNo`, `autoSetFlags`, `autoHizirFlags`, `grantItems`, `autoClueCount`, `autoClues`, `canonDecisionsDone` |
| `miths.json` | liste | 3 | `id`, `perde`, `title`, `gist` |
| `muhakeme_taniklari.json` | nesne | 2 | `witnesses`, `tiers` |
| `npcs_additions.json` | liste | 15 | `id`, `nameKey`, `originLabel`, `nodeId`, `regionId`, `roleTag`, `portraitId`, `gender`, `marriageable`, `lovedItemId`, `spouseDailyGold`, `initialRel`, `dayLine`, `nightLine`, `winterLine` |
| `perde_catalog.json` | liste | 63 | `id`, `no`, `kisim`, `title`, `titleKey`, `summaryKey`, `regionId`, `nodeId`, `npcs`, `kind`, `beat`, `gate`, `decisionId`, `setsFlags`, `readsFlags`, `clues`, … (+14) |
| `quests_vs.json` | liste | 1 | `id`, `titleKey`, `type`, `prerequisites`, `stages` |
| `sonlar.json` | liste | 5 | `id`, `name`, `trait`, `canon`, `idea`, `strong`, `weak`, `sleepers`, `cost` |
| `tempo_cizelgesi.json` | nesne | 4 | `totalSimHours`, `personas`, `schedule`, `skillGates` |
| `tr_dialogue_ana.json` | sözlük (metin) | 4321 | <anahtar>: <metin> |
| `tr_dialogue_vs.json` | sözlük (metin) | 178 | <anahtar>: <metin> |
| `tr_story.json` | sözlük (metin) | 557 | <anahtar>: <metin> |
| `yan_gorevler.json` | liste | 42 | `id`, `tip`, `title`, `giver`, `region`, `avail`, `main`, `sum`, `req`, `reward`, `sets`, `reads`, `legacy`, `note` |

### 21.4 Kod ve kısaltma sözlüğü

Kitapta çok sayıda kod ailesi geçer; aynı harf farklı ailelerde farklı şey anlatabilir. **Bağlam** (ve tire) ayırır.

| Kod | Anlam | Tanım |
|---|---|---|
| **P01–P63** | Perde numarası (kod kimliği `sp_NN_ad`) | §7 |
| **K1–K9** | **Kısım** numarası (`sk_N_ad`) | §7 |
| **K1–K12** (bağlamda “zanaat kuralı”) | “Bu turdan çıkan on iki yazım kuralı” | §4.8 |
| **K-1…K-7** (tireli) | Kullanıcıya bırakılan açık kararlar | §19.1 |
| **D01–D15** | Kalıcı kader kararları | §8.1 |
| **D01–D13** (denetim bağlamında) | `build_dialogue.py` denetimleri — karar kodlarıyla **karıştırmayın** | §15.5 |
| **R1–R12** | İfşa (Üç İpucu Kuralı) | §8.3 |
| **R-1…R-5** (tireli) | Romantizm kararları/riskleri | §19.2 |
| **R-DENGE, R-HIZ, …** | Risk kayıtları | §19.4 |
| **L1–L9 · F1–F2** | Murad’ın mektupları · sahte mektuplar | §8, §16 |
| **M1–M3** | Mit (masal) | §5, §16 |
| **HK1–HK6** | Han Köşesi (P14, 21, 28, 35, 42, 49) | §6.13, §14.2.6 |
| **V01–V35** | `build_story.py` denetimleri | §14.9.1 |
| **C01–C20** | `build_char.py` (Karakter Kitabı) denetimleri | §6.18 |
| **LT01–LT17 · LT-ekonomi · LT-loc** | Kendi projenizde uygulanacak entegrasyon lint’leri (**yalnız şartname**) | §14.9.2 |
| **LOC01–LOC06** | `lint_loc.py` kuralları (çalıştırıldı) | §14.7.4 |
| **M-01…M-11** | Motor değişikliği kalemleri | §14.2 |
| **WP-1…** | İş paketi | §14.10 |
| **T1–T12** | Elle oyun testi | §14.9.3 |
| **N-1…N-8** | Bu kitabın kanon denetim bulguları | §2.4 |
| **E-01…E-10** | *Araştırma Raporu*’nun hikâye bulguları | §2.4.1 |
| **A-01** | *Araştırma Raporu* bulgusu (derleme varsayılan hızı 4×) | §3.2 |
| **A / B / C / C2 / D** (sonlar) | Altı Ahit / Altın Kervan / Kadim Muhafız–Uyuyan Bekçi (**C2** = Murad’ın Fedası: nöbet ikiye bölünür) / Üç Gün Kanunu (gizli) | §11.1 |
| **[P] [W] [Ö] [?]** | Kanıt etiketleri | §0.1 |
| **st_N_…** | Bugünkü kanon adım kimliği (16 adet) | §2.2, §14.8 |
| **sp_NN_… · sk_N_…** | Perde · Kısım kimliği | §14.3.3 |
| **flag_ · clue_ · fs_ · q_ · sq_ · dlg_ · npc_ · item_ · rec_** | Kimlik önekleri | §14.3.3 |

### 21.5 Parçalardan kitaba — yeniden üretim ve değişiklik notu

**Parça düzeni.** Kitap `parts/S00 … S21` dosyalarının sırayla birleştirilmesidir (`S04b`, `S06b`, `S14b` kendi ana bölümlerinin ardıl alt bölümleridir). **Bu paket kitabın *birleştirilmiş* hâlini taşır**; `parts/` dizini, kitabı *düzenlemek* isteyenler için ayrıca verilir (`docs/story/parts/`). Parçalardaki `{{VAL:…}}` ve `{{GEN:…}}` yer tutucuları yalnız `assemble_story.py` tarafından çözülür.

**Sürüm.** v1.0 — 10 Aralık 2026. Önceki çalışma: *Araştırma Raporu* (`docs/IDLE_ANATOLIA_ARASTIRMA_RAPORU.md`). Bu kitabın içeriği *Araştırma Raporu*’nun hikâye bulgularını (E-01…E-10) ve kanon denetimini (N-1…N-8) temel alır; oyun kodu **değiştirilmedi**.

**Yeni sürümde ilk bakılacaklar.** (1) §19.6 karar sırası; (2) §14.10.1 ilk hafta; (3) §20.2’deki “yapılmadı” listesi; (4) kanon dosyalarınız değiştiyse zincirin 1–4. adımları ve **V16 / V34** (kanon anlık görüntüsüne bağlıdırlar).
