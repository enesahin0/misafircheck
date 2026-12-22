# STATUS — Sortacular

Son güncelleme: 22 Aralık 2026. Yeni oturum önce bu dosyayı okur, "Sıradaki adım"dan devam eder.

## Fazlar

| Faz | Durum | Çıktı |
|---|---|---|
| 0 Ön kontrol | Bitti | Engel yok, soru sorulmadı |
| 1 Pazar ve psikoloji | Bitti | `01_`, `research/` |
| 2 Fikir seçimi | Bitti | `02_` |
| 3 GDD ve ekonomi | Bitti | `03_`, `docs/bolum-dengesi.md` |
| 4 Oyun kodu | Bitti (MVP) | `src/`, `tests/` |
| 5 Android | Test APK'sı hazır | `android/`, `04_`, `.github/workflows/` |
| 6 ASO ve özet | Bitti | `05_`, `store/`, `00_` |
| 7 Yeni fikirler (kurucu istedi) | Bitti: Son Hamur ve Balık Hikâyesi seçildi | `06_`, `prototypes/` |
| 8 Üç boyutlu vitrinler | Son Hamur geliştirilmek üzere ayrıldı; Balık Hikâyesi'nin kil stili saklandı | `showcase/`, `07_` |
| 9 Sortacular'ın üç boyutlu yenilenmesi (kurucu istedi) | Bitti: sahne, arayüz, simge, mağaza görselleri, APK | `src/gfx/`, `src/game/`, `store/` |
| 10 Beş yeni görünüm (kurucu cam ve su yansımalarını karışık buldu) | Beşi oynanır halde hazır, **kurucunun seçimi bekleniyor** | `src/looks/`, `looks-page/` |

## Alınan kararlar

- Oyun: **Sortacular**, havai fişekli renk sıralama. Yenilik mekanikte: zincir fitili hamle geri kazandırır. Yedek: Parcel Loop.
- Teknoloji: Three.js 0.187 + TypeScript + Vite (Phaser kaldırıldı), Capacitor 9 ile Android/iOS.
- Uygulama kimliği `com.sortacular.game`. İlk Play yüklemesinden sonra değiştirilemez.
- Mağaza ve reklamlar "mock" modda. `npm run check:release` bu hâlde mağaza sürümünü engeller.

## Görünüm seçimi (açık)

- Karşılaştırma sayfası: https://claude.ai/artifact/XLXWT2x5Nn7jrWBCcWFA5c (özel). Görünümler: `quay` Sakin Rıhtım, `clay` Kil Kasabası, `paper` Kâğıt Gece, `velvet` Kadife Kutu, `kiosk` Fişekçi Dükkânı, `glass` eski hali.
- Ortak kural: tahtanın arkası sakin ve mat, kaplar saydam değil, yalnız seçim ve fırlatma parlar.
- Varsayılan hâlâ `glass`. Seçimden sonra: kazananı varsayılan yap, diğerlerini sil, simge, mağaza görselleri, APK ve oyun sayfasını yenile.
- Bilinen küçük eksikler: ıslak tüpte turuncu fişek morumsu görünüyor; kaybetme kartındaki fişek resimleri her görünümde eski parlak stilde; kadifede yeşil fişek zemine yakın.
- `looks-page/oyun.html` depoda yok; `npm run build:single` çıktısının kopyasıdır.

## Doğrulananlar

- 27 testin hepsi geçti; 120 bölüm güçlendiricisiz çözülebiliyor.
- Test APK'sı ve R8 açık release paketi derlendi. İkisi de 16 KB zip hizasını geçti; release içindeki 64 bit kitaplıklar da hizalı.
- GitHub Actions ilk çalışmada yeşil.
- Üç boyutlu sürüm: 3 rastgele oyuncu koşusu, 8 pencere boyutu senaryosu, Almanca ve Türkçe ekranlar, 40 kez bölüm kurmada bellek artışı yok. En kalabalık sahnede kare başına 176 çizim çağrısı.

## Doğrulanmayanlar

- Gerçek telefonda çalışma, akıcılık, ısınma, ses ve titreşim. Kalite kademeleri yalnızca yazılımsal çizimde denendi.
- Canlı AdMob ve RevenueCat, imzalı AAB'nin Play'e yüklenmesi.
- Analiz olayları henüz hiçbir yere gönderilmiyor (`setSink()` bağlanmadı).
- iOS projesi oluşturulmadı. Çeviriler ve marka tescili kontrol edilmedi.

## Sıradaki adım

0. Kurucu karar verecek: önce Son Hamur mu geliştirilsin, yoksa kil stilinde yeni oyun fikri mi aransın. Bölümleri yeniden üretmek: `cd showcase && node build-levels.js`.
1. Kurucu yeni üç boyutlu APK'yı telefonda dener; bulunan hatalar düzeltilir.
2. Analiz servisi bağlanır (Firebase veya GameAnalytics hesabı gerekir).
3. Play, AdMob ve RevenueCat hesapları açılınca `04_` belgesindeki "Canlıya geçiş" adımları uygulanır.
4. Kapalı test başlar.
