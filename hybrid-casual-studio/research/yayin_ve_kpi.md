# Yayın ve KPI notları

Tarih: 21 Aralık 2026. Yanında tarih olmayan kaynaklara bu tarihte bakıldı; "günc." sayfanın kendi güncelleme tarihidir. **(doğrulanamadı)**: resmî veya birincil kaynakta bulunamadı.

## Önce sonuç

- **Yeni kişisel hesapla 7 günde herkese açık Play yayını mümkün değil.** 12 test kullanıcısı kesintisiz 14 gün testte kalmalı, sonra Google başvuruyu inceliyor.
- 7 günlük gerçekçi hedef: oyunun kapalı teste girmiş olması.
- Yapı ayarı: Capacitor 9'un varsayılanı olan compile/target SDK 37 ve min SDK 26. Play'in bugünkü alt sınırı 36.
- Reklam geliri ilk gün tam açılmaz. AdMob, uygulamayı mağazada yayımlandıktan sonra inceler.

## 1. Hesap, kapalı test ve takvim

**Kural.** 13 Kasım 2023'ten sonra açılan kişisel hesaplarda en az 12 kişi, başvurudan önceki 14 gün boyunca kesintisiz testte kayıtlı olmalı. Çıkıp geri dönenin süresi baştan başlar. Üretim, açık test ve ön kayıt bu aşamaya kadar kapalıdır; dahili test hemen açılabilir. Başvuru incelemesi "genellikle yedi gün veya daha az" sürer. Testçi sayısı ya da katılımı yetersizse test uzatılabilir. [Google](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en)

Ayrı olarak uygulama incelemesi de bazı hesaplarda 7 günü aşabilir. [Google](https://support.google.com/googleplay/android-developer/answer/9859751?hl=en)

**Örnek takvim (kendi hesabımız):**

| Adım | Kapalı test 24 Aralık'ta açılırsa | 28 Aralık'ta açılırsa |
|---|---|---|
| 14 gün dolar | 7 Ocak 2027 | 11 Ocak |
| Üretim erişimi (7 gün sürerse) | 14 Ocak | 18 Ocak |
| Yayın incelemesi (7 gün sürerse) | 21 Ocak | 25 Ocak |

Süre, 12. kişi katıldığında işlemeye başlar. Kimlik doğrulama veya ilk inceleme uzarsa takvim kayar.

**Kurallara uygun yollar:**

1. **Önerim:** Hesabı bugün açın. Oynanabilir ilk sürümü 2.-3. günde kapalı teste koyun, geliştirmeye test sürerken devam edin. 12 yerine 18-20 gerçek kişi çağırın, geri bildirimleri yazılı tutun; başvuruda soruluyor.
2. **Kuruluş hesabı:** Test kuralı yalnızca kişisel hesaplar için yazılmış, yani kuruluş hesapları kapsam dışında görünüyor. Google bunu açık bir "muaftır" cümlesiyle söylemiyor. D-U-N-S numarası şart, ücretsiz, 30 güne kadar sürebilir. Numara hazır değilse bu yol daha hızlı olmaz. [Hesap türleri](https://support.google.com/googleplay/android-developer/answer/13634885?hl=en), [gerekli bilgiler](https://support.google.com/googleplay/android-developer/answer/13628312?hl=en)
   - Çelişki: Android doğrulama SSS'si aynı süre için 28 gün diyor. [Android](https://developer.android.com/developer-verification/guides/faq) (günc. 3 Aralık 2026)
   - Google, ticari faaliyet için kuruluş hesabını öneriyor. Şahıs işletmesiyle açılıp açılamayacağı **(doğrulanamadı)**.
3. **13 Kasım 2023'ten önce açılmış kendi kişisel hesabınız varsa** test şartı uygulanmaz. [Google](https://support.google.com/googleplay/android-developer/answer/9859152?hl=en) Hesap satın almayın veya kiralamayın.
4. Beklerken oyunun web demosuyla ilgi ölçülebilir.

**Ücret ve kimlik.** Kayıt bir kez 25 ABD doları. Resmî kimlik ve kendi adınıza kart istenebilir. [Google](https://support.google.com/googleplay/android-developer/answer/6112435?hl=en) Yeni kişisel hesapta gerçek bir Android telefonla cihaz doğrulaması gerekir. [Google](https://support.google.com/googleplay/android-developer/answer/14316361?hl=en) **Gizlilik uyarısı:** Kişisel hesap para kazanıyorsa Play'de tam adresiniz görünür. [Google](https://support.google.com/googleplay/android-developer/answer/13628312?hl=en)

**Android geliştirici doğrulaması.** 30 Eylül 2026'da Brezilya, Endonezya, Singapur ve Tayland'da, katılan mağazalarda başladı. Dünya geneli 2027. [Android](https://developer.android.com/developer-verification) Elden APK kurulumu henüz kapsamda değil; ADB ile kurulum da etkilenmiyor. Genişleme sonrası kayıtsız APK için üç yol kalıyor: ADB, bir günlük beklemeli "gelişmiş akış" veya 50 cihazlık sınırlı hesap. [SSS](https://developer.android.com/developer-verification/guides/faq) (günc. 3 Aralık 2026) Testçilere debug APK yerine Play dahili test bağlantısı göndermek daha sağlam.

## 2. Teknik şartlar

| Konu | Durum | Kaynak |
|---|---|---|
| Hedef API | 31 Ağustos 2026'dan beri yeni uygulama ve güncellemelerde **en az 36**. Ek süre 1 Kasım'da bitti. | [Google](https://support.google.com/googleplay/android-developer/answer/11926878?hl=en) |
| Sonraki tarih | Ağustos 2027'de API 37 beklenir; bu bir tahmin **(doğrulanamadı)** | - |
| 16 KB bellek sayfası | API 35+ hedefleyenlerde zorunlu. **1 Şubat 2027'den itibaren** uymayan güncelleme yayımlanamaz. | [Android](https://developer.android.com/guide/practices/page-sizes) (günc. 9 Aralık 2026) |
| Paket | Yeni uygulamalarda AAB zorunlu | [Android](https://developer.android.com/guide/app-bundle) |
| Play Billing | 7'nin süresi 31 Ağustos'ta, ek süresi 1 Kasım 2026'da bitti. **Fiilen en az 8**; 8 için son tarih 31 Ağustos 2027, 9 için 2028. | [Android](https://developer.android.com/google/play/billing/deprecation-faq) (günc. 21 Aralık 2026) |
| Boyut | Temel modül sınırı 500 MB. 200 MB üstünde mobil veri uyarısı çıkar. | [Google](https://support.google.com/googleplay/android-developer/answer/9859372?hl=en) |

Bizim boyut hedefimiz 30 MB altı olabilir. Bu bir öneridir, Google kuralı değil.

**Paketlerden okunan sürümler (npm/Maven, 21 Aralık 2026):**

- [Capacitor 9.2.0](https://www.npmjs.com/package/@capacitor/android): compile/target 37, min 26, Android Gradle Plugin 9.4.1, Gradle 9.8.2. Node 24+, Android Studio 2026.1.4+, iOS için Xcode 27 ister. [Destek tablosu](https://capacitorjs.com/docs/main/reference/support-policy) Yayın derlemesinde R8 artık açık; eklentiler release sürümünde ayrıca denenmeli. [Geçiş rehberi](https://capacitorjs.com/docs/updating/9-0)
- [RevenueCat Capacitor 15.4.0](https://www.npmjs.com/package/@revenuecat/purchases-capacitor): Android SDK 11.10.1 üzerinden **Play Billing 9.1.0**. Capacitor 8 ve üstünü kabul ediyor. iOS'ta CocoaPods desteği kalktı, Swift Package Manager gerekiyor. [Değişiklikler](https://github.com/RevenueCat/purchases-capacitor/blob/main/CHANGELOG.md)
- [@capacitor-community/admob 9.1.2](https://www.npmjs.com/package/@capacitor-community/admob): Google Next-Gen Ads SDK 1.7.0, UMP 4.0.0, min 26, Java 21. **Dikkat:** 9.0.0'dan beri `io.github.webview-native-ui:engine` adlı üçüncü taraf kitaplığı `[1.2.3,2.0.0)` sürüm aralığıyla çekiyor. Derleme kendiliğinden yeni sürüme geçebilir. `nativeUIEngineVersion=1.2.3` ile sabitleyin.
- 16 KB: Bu kitaplığın dört `.so` dosyası 16 KB hizalı. Billing 9.1.0, Ads 1.7.0 ve UMP 4.0.0 paketlerinde `.so` yok. Tüm bağımlılıklar taranmadı, derleme de yapılmadı; son AAB ayrıca kontrol edilmeli.

**Dikey ekran.** API 37 hedefinde 600dp ve üstü ekranlarda yön kilidi yok sayılıyor ve geçici muafiyet kalktı. `android:appCategory="game"` olan oyunlar istisna. Manifest'e ekleyin. [Android](https://developer.android.com/about/versions/17/changes/ff-restrictions-ignored)

**RevenueCat.** Play servis anahtarının etkinleşmesi 36 saati bulabilir; ilk günlerde kurun. [RevenueCat](https://www.revenuecat.com/docs/service-credentials/creating-play-service-credentials)

## 3. Türkiye: ödeme ve vergi

- Türkiye hem geliştirici hem satıcı kaydında destekleniyor; varsayılan para birimi TRY. [Google](https://support.google.com/googleplay/android-developer/answer/9306917?hl=en)
- Play ödemesi izleyen ayın 15'i civarında. Alt sınır yerel para birimiyle 1 dolar karşılığı, dolar havalesinde 100 dolar. [Google](https://support.google.com/googleplay/android-developer/answer/137997?hl=en) AdMob'da dolar hesabında ödeme eşiği 100 dolar. [AdMob](https://support.google.com/admob/answer/2772208?hl=en)
- Play kesintisi (EEA, Birleşik Krallık, ABD; 30 Haziran 2026 ve sonrası yeni kurulumlar): yıllık ilk 1 milyon dolarda %10, Play Billing kullanılınca ayrıca %5. [Google](https://support.google.com/googleplay/android-developer/answer/112622?hl=en)

**GVK mükerrer 20/B (mali müşavire danışın):**

- Mobil uygulama geliştiren **gerçek kişilerin** uygulama mağazaları üzerinden elde ettiği kazanç gelir vergisinden istisna. Şirketler (kurumlar vergisi mükellefleri) yararlanamaz.
- Vergi dairesinden istisna belgesi, Türkiye'de bu işe ayrılmış banka hesabı ve bütün hasılatın oradan geçmesi gerekir. Banka hasılattan %15 keser. [318 seri no.lu Tebliğ metni](https://www.alomaliye.com/2022/01/12/gelir-vergisi-genel-tebligi-seri-no-318-gvk-318) (12 Ocak 2022, değişiklik 26 Eylül 2024)
- 2026 sınırı **5.300.000 TL**. Aşılırsa o yılın kazancının tamamı beyan edilir. [Alomaliye](https://www.alomaliye.com/2026/10/02/sosyal-icerik-ureticiliginde-kdv-uygulamasi/amp/) (2 Ekim 2026) 2027 tutarı bulunamadı **(doğrulanamadı)**.
- Belirsiz nokta: Tebliğ uygulama içi reklam gelirini kapsama alıyor, ama "mağaza platformu üzerinden" şartını da koyuyor. AdMob ayrı ödeme yapıyor. Bunu ve KDV'yi müşavire yazılı sorun.
- **Takas:** Hızlanmak için limited şirket kurmak 20/B hakkını kaybettirir.

## 4. Formlar, gizlilik ve reklam

- **Gizlilik politikası:** Hem mağazada hem oyun içinde zorunlu. Herkese açık web sayfası olmalı, PDF olmaz. Reklam beyanında "Evet" seçilir. [Google](https://support.google.com/googleplay/android-developer/answer/9859455?hl=en)
- **Veri güvenliği formu:** AdMob ve RevenueCat gibi SDK'ların topladığı veriler de yazılır. [Google](https://support.google.com/googleplay/android-developer/answer/10787469?hl=en)
- **Hesap silme:** Oyunda hesap açılıyorsa uygulama içi silme ve web bağlantısı şart. [Google](https://support.google.com/googleplay/android-developer/answer/13327111?hl=en) İlk sürümde hesap açtırmayın; formdaki sorular yine doldurulur.
- **İçerik derecelendirmesi:** IARC anketi zorunlu; derecesiz uygulama kaldırılır. [Google](https://support.google.com/googleplay/android-developer/answer/9898843?hl=en)
- **Hedef kitle:** Çocuk yaş grubu seçilirse Families kuralları ve onaylı reklam SDK'ları devreye girer. [Google](https://support.google.com/googleplay/android-developer/answer/9867159?hl=en) Öneri: 13+ seçin; görsel ve metinler de çocuklara yönelik olmasın.
- **Reklam yerleşimi:** Bölüm başında veya oyun sırasında beklenmedik tam ekran reklam yasak. 15 saniyede kapatılamayan geçiş reklamı da yasak; isteğe bağlı ödüllü reklam istisna. [Google](https://support.google.com/googleplay/android-developer/answer/9857753?hl=en)
- **EEA/Birleşik Krallık/İsviçre:** Kişiselleştirilmiş reklam için Google onaylı, IAB TCF uyumlu izin aracı şart. [AdMob](https://support.google.com/admob/answer/13554116?hl=en) Google UMP, TCF v2.3 onaylı. AdMob panelinde mesaj da yayımlanmalı. [AdMob](https://support.google.com/admob/answer/10113207?hl=en)
- **ABD eyaletleri:** UMP, GPP sinyali yazabiliyor; kısıtlı veri işleme (RDP) seçeneği var. [AdMob](https://developers.google.com/admob/android/next-gen/privacy/us-states) (günc. 21 Aralık 2026) Yaş yasaları ayrı konu: Teksas'ınki yürürlükte. [Wiley](https://www.wiley.law/alert-Key-Developments-With-State-App-Store-Accountability-Acts-as-Texas-Act-Takes-Effect) Utah (6 Mayıs 2027) ve Louisiana (1 Temmuz 2027) tarihleri arama özetinden, metinleri okunmadı **(doğrulanamadı)**. Google, Age Signals API'yi zorunlu tutmuyor ama hukuki sorumluluğu geliştiriciye bırakıyor. [Google](https://support.google.com/googleplay/android-developer/answer/16569691?hl=en)
- **AdMob onayı:** Hesap doğrulaması genelde 24 saat, nadiren 2 hafta. [AdMob](https://support.google.com/admob/answer/7356219?hl=en) Uygulama incelemesi için oyunun mağazada yayında olması gerekir; genelde 2-3 gün, bu sırada reklam sınırlı. [AdMob](https://support.google.com/admob/answer/10564477?hl=en) Testte yalnızca test reklamı kullanın.
- **app-ads.txt:** Play'deki geliştirici sitesinin kök dizinine konur. [AdMob](https://support.google.com/admob/answer/9363762?hl=en) Yansıması birkaç gün, az istekte bir ay sürebilir. [AdMob](https://support.google.com/admob/answer/9679128?hl=en)

## 5. Mac olmadan iOS

- Apple üyeliği yılda 99 dolar. [Apple](https://developer.apple.com/support/enrollment/)
- Apple bugün Xcode 26 ve iOS 26 SDK istiyor. [Apple](https://developer.apple.com/news/upcoming-requirements/) Nisan 2027'den itibaren iOS 27 SDK şart. [Apple](https://developer.apple.com/app-store/submitting/) Capacitor 9 zaten Xcode 27 istiyor.
- **Bulut derleme:** Codemagic kişisel hesapta ayda 250 ücretsiz macOS dakikası veriyor. [Codemagic](https://docs.codemagic.io/billing/pricing/) GitHub Actions'ta standart macOS dakikası 0,062 dolar. [GitHub](https://docs.github.com/en/billing/reference/actions-runner-pricing) Etiket olarak `xcode-27` seçin; `macos-latest` hâlâ macOS 26. [GitHub](https://github.com/actions/runner-images)
- **Ret riski:** 4.2 "yeniden paketlenmiş web sitesi"ni, 4.3(b) mevcutlardan ayırt edilemeyen uygulamayı, 4.1 popüler oyunu küçük değişiklikle kopyalamayı hedefliyor. [Apple](https://developer.apple.com/app-store/review/guidelines/) Azaltmak için oyun dosyaları pakette olsun, çevrimdışı çalışsın, titreşim ve satın almayı geri yükleme bulunsun; mekanik, ad ve görseller özgün olsun.
- **ATT:** Takip veya IDFA için izin penceresi zorunlu. iOS 27.2 ile AB'de alternatif pencere geldi; Almanya, Fransa, İtalya, Polonya ve Romanya'da yalnızca o kullanılabiliyor. [Apple](https://developer.apple.com/app-store/user-privacy-and-data-use/)

## 6. KPI karşılaştırması

**GameAnalytics (2025 verisi, tüm türler, iOS+Android).** [Rapor PDF'i](https://investgame.net/wp-content/uploads/2026/01/2026-01-27-2026-mobile-pc-benchmarks_compressed.pdf) (27 Ocak 2026)

| Ölçü | Medyan | En iyi %25 sınırı |
|---|---|---|
| D1 | ~%22 | %30'un biraz üstü |
| D7 | %4'ün biraz altı | %6-7 |
| D30 | %0,68-0,79 | %1,6-1,8 |
| Oturum süresi | 3,1-3,5 dk | ~5,2 dk |
| Günlük oturum | 3,8-3,9 | 5,3-5,7 |
| Günlük oyun süresi | ~12 dk | 22-24 dk |

**AppsFlyer (Q3 2026, ABD, ücretli kullanıcı).** [AppsFlyer](https://www.appsflyer.com/blog/measurement-analytics/gaming-app-market-benchmarks-q3/) (günc. 5 Kasım 2026)

| Tür | CPI Android / iOS | D1 Android / iOS | D7 Android / iOS |
|---|---|---|---|
| Puzzle | $4,81 / $9,48 | %29,20 / %34,08 | %11,12 / %14,06 |
| Match | $10,71 / $21,63 | %29,90 / %33,34 | %11,62 / %13,96 |
| Hypercasual | $1,55 / $1,96 | %22,67 / %28,22 | %5,02 / %6,51 |

**Çelişki:** İki kaynağın D7 değerleri çok farklı, çünkü örneklem ve yöntem farklı. AppsFlyer ücretli kullanıcıyı ölçüyor ve bu tablo medyan/çeyrek vermiyor. Hybrid-casual için ayrı, güvenilir medyan ve çeyrek **(doğrulanamadı)**.

- **CTR:** Liftoff'un Şubat 2024-Şubat 2025 verisinde casual ortalaması Android %9,4, iOS %8,8; ikincil aktarım. [Playio](https://blog.playio.co/mobile-game-ad-ctr-benchmarks-2026) ABD puzzle CTR'si **(doğrulanamadı)**.
- **Play sayfası dönüşümü:** ABD ortalaması %16,15, tüm kategoriler, 2025. [AppTweak](https://www.apptweak.com/en/aso-blog/average-app-conversion-rate-per-category) Mistplay puzzle için %16,7 diyor, yöntemi açık değil. [Mistplay](https://business.mistplay.com/resources/app-conversion-rates) Yalnızca organik trafik için puzzle değeri **(doğrulanamadı)**.

**Önerilen karar eşikleri (kendi yorumumuz):** D1 %30+, D7 %8+, oturum 5 dk+ ise devam. D1 %22 altındaysa önce ilk dakikaları düzeltin. 12-20 testçinin verisi istatistiksel karar için yetmez.

**Android vitals:** Kötü davranış eşikleri doğrulandı: kullanıcının gördüğü **çökme %1,09, ANR %0,47**; tek telefon modelinde ikisi de %8. 15 Şubat 2027'den itibaren bellek kullanımı da görünürlüğü etkileyebilir. 4 GB sınıfı telefonda oyun için ön plan eşiği 2,25 GB. [Android](https://developer.android.com/topic/performance/vitals) (günc. 17 Aralık 2026)

## 7. Mağaza sayfası

Metin sınırları: ad 30, kısa açıklama 80, tam açıklama 4.000 karakter. [Google](https://support.google.com/googleplay/android-developer/answer/9859152?hl=en)

Görseller [Google](https://support.google.com/googleplay/android-developer/answer/9866151?hl=en):

- **Simge:** 512×512 px, en çok 1024 KB.
- **Öne çıkan görsel:** 1024×500 px, JPEG veya alfasız 24 bit PNG.
- **Telefon ekran görüntüsü:** 2-8 adet, her biri en çok 8 MB, kenarlar 320-3.840 px. Oyunlar için en az üç adet 1080×1920 dikey (veya 1920×1080 yatay) hazırlayın. Gerçek oynanış gösterilmeli; slogan alanın %20'sini geçmemeli.

**Kullanmayın:**

- Ad, simge ve geliştirici adında emoji, tekrarlı özel karakter, gereksiz BÜYÜK HARF; sıralama, fiyat veya Play programı iması ("#1", "Popular", "Editor's choice", "New", "10% off"). [Meta veri politikası](https://support.google.com/googleplay/android-developer/answer/9898842?hl=en)
- Görsellerde "Best", "Top", "New", "Discount", "Sale", "Million Downloads"; ekran görüntülerinde "Download now", "Play now" gibi çağrılar.
- Kaynaksız kullanıcı yorumu, anahtar kelime yığını, başka oyunun adı veya markası.

## İlk hafta yapılacaklar

1. **Bugün:** Play hesabı, kimlik ve cihaz doğrulaması, ödeme profili, AdMob hesabı; 18-20 testçi listesi.
2. **1-2. gün:** Gizlilik sayfası, app-ads.txt, uygulama formları, RevenueCat anahtarı.
3. **2-3. gün:** İlk AAB'yi kapalı teste gönderin.
4. **4-7. gün:** Güncelleme yayımlayın, geri bildirimleri ve yapılan değişiklikleri kaydedin.
5. **Bu hafta:** 20/B için mali müşavir görüşmesi; istisna belgesi ve banka hesabını ilk ödemeden önce hazırlayın.
