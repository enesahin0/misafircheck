# STATUS — Sortacular

Son güncelleme: 22 Aralık 2026. Yeni oturum önce bu dosyayı okur, "Sıradaki adım"dan devam eder.

## Fazlar

| Faz | Durum | Çıktı |
|---|---|---|
| 0 Ön kontrol | Bitti | Engel yok, soru sorulmadı |
| 1 Pazar ve psikoloji araştırması | Bitti | `research/` (3 kaynaklı rapor) |
| 2 Fikir seçimi | Karar verildi, belge yazılıyor | `02_FIKIR_MATRISI.md` |
| 3 GDD ve ekonomi | Yazılıyor | `03_GDD_VE_EKONOMI.md` |
| 4 Oyun kodu | Oynanabilir, testler geçiyor | `src/`, `tests/` |
| 5 Android | Test APK'sı bu makinede derlendi | `android/`, `.github/workflows/` |
| 6 ASO, özet, yayın | Yazılıyor | `05_`, `00_` |

## Alınan kararlar

- Oyun: **Sortacular**, havai fişekli renk sıralama. Yenilik temada değil mekanikte: zincir fitili hamle geri kazandırır.
- Teknoloji: Phaser 4 + TypeScript + Vite, Capacitor 9 ile Android/iOS.
- Uygulama kimliği `com.sortacular.game`. İlk Play yüklemesinden sonra değiştirilemez.
- Mağaza ve reklamlar "mock" modda. `npm run check:release` bu hâlde mağaza sürümünü engeller.

## Sıradaki adım

1. 00–05 belgelerini yaz.
2. Release (R8) derlemesini ve 16 KB hizasını kontrol et.
3. GitHub Actions çalışmasını doğrula, oynanabilir web sürümünü yayımla.
