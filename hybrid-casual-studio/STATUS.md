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

## Alınan kararlar

- Oyun: **Sortacular**, havai fişekli renk sıralama. Yenilik mekanikte: zincir fitili hamle geri kazandırır. Yedek: Parcel Loop.
- Teknoloji: Phaser 4 + TypeScript + Vite, Capacitor 9 ile Android/iOS.
- Uygulama kimliği `com.sortacular.game`. İlk Play yüklemesinden sonra değiştirilemez.
- Mağaza ve reklamlar "mock" modda. `npm run check:release` bu hâlde mağaza sürümünü engeller.

## Doğrulananlar

- 27 testin hepsi geçti; 120 bölüm güçlendiricisiz çözülebiliyor.
- Test APK'sı ve R8 açık release paketi derlendi. İkisi de 16 KB zip hizasını geçti; release içindeki 64 bit kitaplıklar da hizalı.
- GitHub Actions ilk çalışmada yeşil.

## Doğrulanmayanlar

- Gerçek telefonda çalışma, akıcılık, ses ve titreşim.
- Canlı AdMob ve RevenueCat, imzalı AAB'nin Play'e yüklenmesi.
- Analiz olayları henüz hiçbir yere gönderilmiyor (`setSink()` bağlanmadı).
- iOS projesi oluşturulmadı. Çeviriler ve marka tescili kontrol edilmedi.

## Sıradaki adım

0. Kurucu karar verecek: önce Son Hamur mu geliştirilsin, yoksa kil stilinde yeni oyun fikri mi aransın. Bölümleri yeniden üretmek: `cd showcase && node build-levels.js`.
1. Kurucu APK'yı telefonda dener; bulunan hatalar düzeltilir.
2. Analiz servisi bağlanır (Firebase veya GameAnalytics hesabı gerekir).
3. Play, AdMob ve RevenueCat hesapları açılınca `04_` belgesindeki "Canlıya geçiş" adımları uygulanır.
4. Kapalı test başlar.
