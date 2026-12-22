# 04 — Teknik mimari, APK ve yayın

## Teknoloji seçimi

**Seçilen: Three.js + TypeScript + Capacitor 9.** İlk sürüm Phaser 4 ile iki boyutluydu. 22 Aralık'ta görüntü üç boyuta taşındı; kurallar, bölümler ve menü akışı aynı kaldı.

| Seçenek | Artısı | Neden seçilmedi / seçildi |
|---|---|---|
| **Three.js + Capacitor** | Her şey metin dosyası; tarayıcıda anında denenir; aynı kod Android ve iOS | **Seçildi.** Lisans, editör veya Unity hesabı istemez. Yapay zekâ kodun tamamını yazıp test edebilir |
| Unity | Reklam ve analiz SDK'larında en olgun | Sahne dosyaları editör ister, bulut derlemesi lisanslı ve ağır |
| Flutter / Flame | Hızlı arayüz | Parçacık ve oyun ekosistemi daha dar |
| Phaser | 2B için hazır araçlar | İlk sürümde kullanıldı; cam, su, ışık ve yansıma için yetmedi |

**Kabul ettiğimiz risk:** Oyun telefonun WebView'ında çalışır. Eski telefonlar üç boyutlu sahnede zorlanabilir. Oyun kare süresini ölçer ve dört kalite kademesi arasında kendiliğinden iner (`src/game/stage.ts`, `QUALITY`). Gerçek telefonda henüz ölçülmedi.

## Kod haritası

| Klasör | Görev |
|---|---|
| `src/core/` | Kurallar, çözücü, bot, bölüm üretici, günün gösterisi. Ekrandan bağımsız, testli |
| `src/config/` | Ekonomi, ürünler ve canlı/deneme ayarları (JSON) |
| `src/data/levels.json` | Hazır 200 bölüm |
| `src/services/` | Kayıt, satın alma, reklam, analiz, ses, titreşim, dil |
| `src/game/`, `src/ui/` | Oyun akışı, raf ve tüpler, havai fişekler, menüler |
| `src/gfx/` | Üç boyutlu şehir, modeller, parçacıklar, oyun saati |
| `src/looks/` | 20 şehrin görünümü: tahta, fişekler, gökyüzü, menü renkleri. Şehre varınca kurulur, ayrılınca belleği boşaltılır |
| `src/i18n/` | İngilizce, Türkçe, Almanca, Fransızca, İspanyolca |
| `tools/`, `tests/` | Bölüm üretme, simge ve mağaza görselleri, yayın denetimi, testler |
| `android/` | Hazır Android projesi |

## Neler gerçek, neler deneme modunda?

| Parça | Durum |
|---|---|
| Oyun, kayıt, bölümler, ses, titreşim | Çalışıyor |
| Satın alma | RevenueCat kodu hazır. Şu an **deneme modu**: gerçek para çekmez, ürünü bedava verir |
| Reklam | AdMob ve GDPR izin kodu hazır. Şu an **deneme modu**: sahte reklam ekranı |
| Analiz | Olaylar yalnızca telefonda tutuluyor, **hiçbir yere gönderilmiyor**. `src/services/analytics.ts` içindeki `setSink()` ile Firebase veya GameAnalytics bağlanacak |

Analiz bağlanmadan bölüm bazlı kayıp oranını göremezsin. Kapalı testten önce yapılacak ilk teknik iş bu.

**Kaydedilen olaylar:** `app_open`, `level_start`, `level_complete`, `level_fail`, `level_continue`, `booster_use`, `iap_view`, `iap_click`, `iap_success`, `iap_fail`, `ad_offer`, `ad_watch`, `ad_skip`, `gems_earn`, `gems_spend`, `daily_claim`, `tutorial_step`, `error`.

## Test APK'sını almak (kod bilmeden)

Koda her gönderimde GitHub testleri çalıştırır ve APK üretir.

1. GitHub'da depoyu aç → **Actions** → **Sortacular Android** → en üstteki yeşil çalışma.
2. Sayfanın altındaki **Artifacts** bölümünden `sortacular-test-apk` dosyasını indir. İndirmek için GitHub'a giriş yapmış olman gerekir.
3. Zip'i aç, `app-debug.apk` dosyasını telefona gönder ve dokun.
4. Telefon sorarsa bu kaynaktan yüklemeye izin ver.

Bilgisayarında derlemek istersen (Node 24, Java 21 ve Android SDK gerekir):

```
npm ci
npm run dev           # tarayıcıda oyna
npm test              # testler
npm run android:apk   # APK üret
```

## Play Store'a çıkış

### 1. Hesaplar

1. [Play Console](https://play.google.com/console) hesabı aç (bir kez 25 $), kimlik ve cihaz doğrulamasını tamamla. **Para kazanan kişisel hesapta açık adresin mağazada görünür.**
2. [AdMob](https://admob.google.com) hesabı aç. Uygulamayı ekle, bir geçiş ve bir ödüllü reklam birimi oluştur, GDPR mesajını yayımla.
3. [RevenueCat](https://www.revenuecat.com) hesabı aç, Play'e bağla. Anahtarın etkinleşmesi 36 saati bulabilir.

### 2. İmza anahtarı

Bu komutu Java kurulu bir bilgisayarda **bir kez** çalıştır:

```
keytool -genkeypair -v -keystore upload.jks -alias upload -keyalg RSA -keysize 4096 -validity 10000
base64 -w0 upload.jks > upload.txt      # Mac: base64 -i upload.jks -o upload.txt
```

`upload.jks` dosyasını ve şifresini iki ayrı yerde sakla. **Depoya asla koyma.** GitHub'da **Settings → Secrets and variables → Actions** altına dört gizli değer ekle:

| Ad | Değer |
|---|---|
| `RELEASE_KEYSTORE_BASE64` | `upload.txt` içeriği |
| `RELEASE_KEYSTORE_PASSWORD` | Anahtar deposu şifresi |
| `RELEASE_KEY_ALIAS` | `upload` |
| `RELEASE_KEY_PASSWORD` | Anahtar şifresi |

### 3. Canlıya geçiş

1. `src/config/release.json`: `iap` ve `ads` değerlerini `"live"` yap; RevenueCat anahtarını, AdMob birimlerini, gizlilik adresini ve destek e-postasını yaz.
2. `android/app/src/main/res/values/strings.xml`: `admob_app_id` değerini kendi AdMob uygulama kimliğinle değiştir.
3. Play Console ve RevenueCat'te `src/config/products.json` içindeki 10 ürünü **aynı kimliklerle** oluştur.
4. `npm run check:release` hepsini denetler ve eksikleri Türkçe söyler.
5. GitHub → **Actions** → **Sortacular Android** → **Run workflow** → "Also build the signed Play Store bundle" kutusu. Çıkan `sortacular-play-store-aab` dosyasını Play Console'a yükle.

Gerçek reklamlarını kendin izleme veya tıklama; AdMob hesabı kapatabilir.

### 4. Formlar ve test

1. Mağaza sayfası: metinler `05_ASO_VE_LANSMAN.md`, görseller `store/`.
2. Gizlilik politikası: `store/gizlilik-politikasi-taslak.md` taslağını tamamla, herkese açık bir sayfada yayımla.
3. Veri güvenliği formu (AdMob ve RevenueCat verileri dahil), IARC derecelendirmesi, hedef yaş 13+, "Reklam içerir: Evet".
4. **Kapalı test:** En az 12 kişi, 14 gün kesintisiz kayıtlı kalmalı. 18–20 kişi çağır.
5. Sonra "Üretime erişim" başvurusu yap.

## 7 günlük takvim

Yeni bir kişisel hesapla **7 günde herkese açık yayın mümkün değil**; Google'ın 14 günlük test şartı var. 7 günün hedefi kapalı testin başlamasıdır.

| Gün | Senin işin | Teknik iş |
|---|---|---|
| 1 (22 Ara) | APK'yı telefonda oyna, Play ve AdMob hesaplarını aç | Oyun, testler, APK: hazır |
| 2 | 18–20 testçi listesi, imza anahtarı | Analiz bağlantısı, telefonda bulunan hatalar |
| 3 | Mağaza formları, gizlilik sayfası | İmzalı AAB, dahili test |
| 4 | **Kapalı testi aç** | RevenueCat ve AdMob canlı ayarı |
| 5 | Ürünleri ve fiyatları gir | Test kartıyla satın alma denemesi |
| 6 | 3 reklam videosu çek | Geri bildirime göre ilk 10 bölümün ayarı |
| 7 | Testçilere sor: nerede sıkıldın? | 1.0.1 güncellemesi |

Kapalı test 25 Aralık'ta 12 kişiyle dolarsa 14 gün 8 Ocak'ta biter. Google'ın incelemeleriyle herkese açık yayın kabaca **8–22 Ocak 2027** arasına düşer. Kuruluş hesabı bu şarttan muaf görünüyor, ama D-U-N-S numarası 30 güne kadar sürebilir ve şirket kurmak Türkiye'deki 20/B vergi istisnasını kaybettirir. Vergi tarafını mali müşavirle konuş.

## iOS

1. Apple Developer üyeliği (yılda 99 $).
2. `npm install @capacitor/ios && npx cap add ios`
3. Mac yoksa [Codemagic](https://codemagic.io) ile bulutta derle; kişisel hesapta ayda 250 ücretsiz dakika veriyor. Xcode 27 seç.
4. AdMob iOS birimleri, RevenueCat iOS anahtarı ve takip izni (ATT) metni eklenmeli.

iOS projesi henüz oluşturulmadı ve denenmedi. Android sonuçları gelmeden başlamanı önermem.
