<a id="s20"></a>
## 20. Kaynakça ve dürüst sınırlar

> **Bu bölümün işi:** kitabın *neye dayandığını*, *neyi yapmadığını* ve *kaynaklarının ne kadar ağır olduğunu* tek yerde söylemek. Okurken “yeşil” kelimesini (doğrulayıcılar yeşil, tablo yeşil) *“iç tutarlılık sağlandı”* diye oku; **“oyun çalışıyor / hikâye iyi / ekonomi dengeli” diye okuma.**

### 20.1 Üç kanıt katmanı ve sınırları

| Katman | Ne | Nasıl elde edildi | Sınır |
|---|---|---|---|
| **[P]** Proje | Drive paketi `IDLE_ANATOLIA_DRIVE_PAKETI` (sürüm `0.2.0-alpha`, GDD v2.2): GDD, `DUNYA-HIKAYE`, `VERI-SEMALARI`, Dart kodu (`anatolia_core`, `idle_anatolia_app`), kanon JSON’lar | Dosyalar **statik olarak okundu**; kanon adım/seçenek anlık görüntüsü elle çıkarıldı | Uygulama **derlenmedi ve çalıştırılmadı**; motor cümleleri kod okumasından çıkarıldı (kendi dalınızda doğrulayın) |
| **[W]** Web | {{VAL:src_total}} benzersiz dış bağlantı (§20.4–§20.5) | Web araması; **arama özetleri okundu** | Tam metinler tek tek okunmadı; **kitaplar edinilmedi** (edebî esinler yalnız *soyut ilke*; §4.5–§4.6); çoğu ansiklopedik özet, blog ya da yayıncı sayfasıdır |
| **[Ö]** Öneri | Kitabın tüm tasarım kararları, kurmaca unsurlar, sayısal hedefler | Bu çalışma | **Kurmacadır, tarihî iddia değildir**; sayılar *hedeftir, ölçüm değildir* |
| **[?]** | Doğrulanamayanlar ve kaynak bulunamayan iddialar ({{VAL:unv_count}} yer) | İşaretlendi (§20.3) | Kullanmadan önce kontrol edin |

### 20.2 Ne yapıldı, ne yapılmadı

| | Madde | Durum |
|---|---|---|
| ✔ | Drive paketi okundu; mevcut hikâye denetlendi (16 kanon adım, 15 NPC, bulgular N-1…N-8, E-01…) | §2 |
| ✔ | Ana senaryo, dünya, 9 Kısım × 7 Perde = {{VAL:perde}} Perde, kararlar, ifşalar, ipuçları, tohumlar, yan görevler, sonlar | §5–§11 |
| ✔ | Karakter Kitabı: {{VAL:kk_cards}} kart, {{VAL:kk_dyads}} düet, {{VAL:kk_channels}} kanal, {{VAL:kk_scenes}} sahne kartı | §6.7–§6.18 |
| ✔ | JSON veri paketi; entegrasyon ve kayıt göçü tasarımı | §14 |
| ✔ | Dikey dilim: P1–P3 + bir yan görevin iki diyaloğu **tam diyalog** ({{VAL:dlg_nodes}} düğüm, {{VAL:dlg_words}} sözcük) | §15 |
| ✔ | **Taslak:** P04–P63 ana diyalogları ({{VAL:ana_dlgs}} diyalog, {{VAL:ana_nodes}} düğüm, ≈ {{VAL:ana_words}} sözcük; {{VAL:checks_ana}} betik denetimi, {{VAL:fail_ana}} hata) — **hiçbir insan okumadı, oynanmadı** | §15, §17.10 |
| ✔ | Doğrulayıcılar: V01–V{{VAL:checks_story}}, D01–D{{VAL:checks_dialogue}} (dilim) ve {{VAL:checks_ana}} ana diyalog denetimi (D01–D31 arasından), C01–C{{VAL:kk_checks}}, `lint_loc.py` (LOC01–LOC06), `verify_ids.py`, `verify_book.py` | §14.9, §21 |
| ✘ | **Uygulama derlenmedi / çalıştırılmadı; hiçbir şey oynanmadı** | — |
| ✘ | **Ekonomi benzetimi yok** (akçe/saat, sonların sayısal dengesi) | §12, §19.4 (R-DENGE) |
| ✘ | P04–P63 diyaloglarını **hiçbir insan okumadı**; {{VAL:side_unwritten}} yan görev diyaloğu, 60 ipucu satırı, 11 mektubun JSON metni, damlalar, `reactiveGreetings` **yazılmadı**; 189 sahne satırı *künyedir* | §14.10.2, §19.4 (R-METIN) |
| ✘ | 13 yeni simge, 15 yeni portre çizilmedi | §19.4 (R-SANAT) |
| ✘ | **Yerel kültürel okuma yapılmadı**; hukukî/telif incelemesi yapılmadı | §19.3 |
| ✘ | Oyuncu/okuma testi yapılmadı (ton, mizah, ses doğallığı, bağ) | §17.11, §19.5 |
| ✘ | DLC’ler için Perde, diyalog ya da eşya verisi yazılmadı | §18 |
| ✘ | Motor kodu yazılmadı (Perde durum makinesi, diyalog kipleri, damlalar, presence); LT14–LT17 yalnız şartname | §14.10 |

### 20.3 Doğrulayıcıların kapsamı — ne ölçer, ne ölçmez

**Ölçtükleri** (iç tutarlılık): kimlik biçimi ve çapraz başvurular; Perde zinciri ve kapılar; bayrak set/okuma; ifşa için ≥ 3 ipucu, ≥ 2 kip; tohum ⇄ meyve; kanon adım/seçenek ödülü (anlık görüntüye göre); göç benzetimi; yeni eşya/tarif/NPC’nin kanon yükleyici şemasına uygunluğu; diyalog grafı (erişilebilirlik, çıkış, kapalı sözlük, ≤ 140/≤ 90 karakter); karakter kartı, düet, kanal, sahne kartı kuralları; ses imzası çakışması; yerelleştirme anahtarları ve tipografi.

**Ölçmedikleri:** hikâyenin iyi olduğu; mizahın tuttuğu; seslerin doğal geldiği; ekonominin dengeli olduğu; oyunun çalıştığı; kanon Dart kodunun *bugünkü* hâli (V16, V34 *statik anlık görüntüye* bakar; LT09 için otomatik çıkarıcı yoktur).

**Mutasyon sınaması (hangi doğrulayıcı gerçekten hata yakalıyor?).** Bu sürümde **yeniden çalıştırılanlar** (kasıtlı bozulmuş kopyalarda): **V35** — 3/3 mutant; **V16** — 2/2 mutant; **Karakter Kitabı** — dokuz mutant (m1–m9), dokuzu da yakalandı; **`lint_loc.py`** — yerleştirilmiş dokuz hata birden yakalandı (yeşil veride 0 hata, bozulmuş kopyada 10 hata + 2 uyarı); **`verify_book.py`** — on yedi kasıtlı bozma (`calc/mut_book.py`: kırık çapa, eksik tablo hücresi, bozuk JSON bloğu, e-posta ya da model adı sızıntısı, çözülemeyen §-başvuru, bozuk damla iddiası, uydurma kaynak vb.), on yedisi de yakalandı. **Bilinen boşluk:** Karakter Kitabı’nda dört `solo_ic` sahne kartını silmek mevcut denetimlerce *yakalanmaz* (kalan deste C13’ü sağlar). **Yeniden yapılmayanlar:** diğer V-denetimlerinin ve D-denetimlerinin mutasyon sınaması bu sürümde yapılmadı **[?]** (§14.9.1).

**Bağlantı denetimi.** {{VAL:link_check}}

### 20.3.1 Doğrulanamayan ya da kaynak bulunamayan yerler **[?]**

*Aşağıdaki liste kitabın metninden **otomatik** çıkarılmıştır; her satır `[?]` işaretli bir cümledir.*

{{GEN:belirsizler}}

### 20.4 Kaynak güven katmanları

Aşağıdaki **A/B/C** sınıflaması, bağlantının **alan adına** göre yapılmış kaba bir **[Ö]** sınıflamadır; bir kaynağın *doğruluğunu* değil *türünü* gösterir.

| Katman | Anlamı | Örnek türler |
|---|---|---|
| **A** | Birincil / kurumsal: kaynağın *kendi* sayfası, resmî kurum, yayıncı | Paket sayfası (`pub.dev`), yazarın kendi sitesi (Sanderson, Jemisin, McKee, Yorke), Xbox/UNESCO/müze/devlet sayfaları |
| **B** | Ansiklopedi, akademik/ders notu, yayın organı (basın) | Vikipedi, TDV İslam Ansiklopedisi, DergiPark, Game Developer, PC Gamer, NPR |
| **C** | Blog, satıcı/hizmet sayfası, topluluk/hayran wikisi, derleme siteler | Medium, Substack, `fandom`, `masterclass.com`, çeviri firmaları; **en zayıf katman** |

{{GEN:kaynak_ozet}}

> **Nasıl kullan:** Karar kritikse (hukuk, kültür, sağlık, finans) C katmanındaki kaynağı **tek başına** kullanma; A/B’ye git ya da yerel uzmana sor. Kitabın tasarım kararları ([Ö]) kaynaklardan *çıkmaz*, kaynaklarla *desteklenir*.

### 20.5 Kaynak listesi (bu kitapta geçen {{VAL:src_total}} dış bağlantı)

*Liste kitabın metninden **otomatik** üretilmiştir (aynı bağlantı birden çok yerde geçse de bir kez yazılır). “Bölümler”, bağlantının ilk geçtiği yerlerdir; “Durum” sütunu bağlantı denetiminin sonucudur (§20.3): **ok** = yanıt verdi · **engelli** = bot engeli/yetki (var olabilir, doğrulanamadı) · **ölü** = bulunamadı · **hata** = yanıt yok.*

{{GEN:kaynakca}}

### 20.6 Kaynak kullanım ilkeleri

1. **Bağlantı = yön.** Kaynak bir iddiayı *destekler*; iddianın sorumluluğu bu kitaptadır.
2. **Edebî esin = soyut ilke.** Karakter, ad, olay örgüsü, sahne ve cümle alınmadı (§4.5, kopya kontrol listesi §4.6).
3. **Kurmaca ≠ tarih.** Kültepe mühürleri, Ahilik, Hızır, Şahmeran, Yedi Uyurlar gibi gerçek malzeme *esin*dir; kitabın kurumları (Mühür Kanunları, Kızıl Mühür Konseyi, ak damga) **kurmacadır** (§0.1).
4. **Kişisel veri ve kimlik.** Bu pakette e-posta, anahtar, parola ya da özel bağlantı **yoktur**; `verify_book.py` bunu tarar (§21).
