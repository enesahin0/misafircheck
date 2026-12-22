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
| 10 Yirmi şehir, yirmi görünüm | Oyunda çalışıyor, ama kurucu "çok yapay zeka duruyor" dedi: **yaygınlaştırma durdu** | `src/looks/` |
| 11 Tek çizim tarzı (Blender) | İstanbul ana ekranı ve bölüm ekranı resim olarak hazır, **kurucunun onayı bekleniyor** | `tools/art/` |

## Alınan kararlar

- Oyun: **Sortacular**, havai fişekli renk sıralama. Yenilik mekanikte: zincir fitili hamle geri kazandırır. Yedek: Parcel Loop.
- Teknoloji: Three.js 0.187 + TypeScript + Vite (Phaser kaldırıldı), Capacitor 9 ile Android/iOS.
- Uygulama kimliği `com.sortacular.game`. İlk Play yüklemesinden sonra değiştirilemez.
- Mağaza ve reklamlar "mock" modda. `npm run check:release` bu hâlde mağaza sürümünü engeller.

## Çizim tarzı (açık)

- Kurucunun geri bildirimi: tuşlar, çizimler ve genel tasarım yapay zeka işi gibi; önce tek ekranda çizim tarzı seçilmeli. Şehir silüetlerini ve noktalı/taç yapraklı havai fişekleri de beğenmedi.
- Ders: tutan oyunlarda **tek** arayüz takımı var, yalnız arkadaki sahne değişiyor; ikonlar ve tuşlar üç boyutlu render, düz çizgi ikon yok; ana ekranda az öğe var.
- Yeni yön: her parça Blender'da modellenir (`tools/art/`: `kit` malzeme ve şekiller, `cat` maskot, `icons`, `ui` tuş/logo/tabela, `board` tahta, `scene` İstanbul terası). Çalıştırma: `pip install bpy pillow scipy`, sonra `python scene.py home.png 0.85 34`. Havai fişekçi kedi maskot, her şehirde yerel bir eşyayla gezer.
- Kurucu ilk kediyi köşeli buldu. `tools/art/kitty.py` gerçek tüylü 5 maskot adayı üretir (`python kitty.py 0..4 cikti.png 0.8 22 0.9`): turuncu tekir, Van kedisi, kıvrık kulak, mavi gözlü pofuduk, smokinli. İlk gözleri korkutucu buldu; küçültüldü, koyulaştırıldı. **Kurucunun kedi seçimi bekleniyor.**
- Bunlar henüz oyunda değil. Onaydan sonra: önce İstanbul'u oyuna geçir, telefonda dene, sonra diğer şehirlerin sahneleri.
- Kod tarafında hazır: şehir tabelaları oyuncunun dilinde (`src/looks/sign.ts`), silüetler kaldırıldı, ince ışıklı fişekler (`src/gfx/burst.ts`). Albüm resimlerinin yarısı yeni yarısı eski; mağaza görselleri, APK ve oyun sayfası eski sürümde.
- Yazı tipleri: Lilita One, Berkshire Swash ve `src/assets/signs/` içindekiler, hepsi OFL-1.1.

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

0. Kurucu yeni çizim tarzını (İstanbul örneği) onaylar ya da değiştirtir; onaylanmadan başka şehre geçilmez. Son Hamur ve kil stili kenarda bekliyor.
1. Kurucu yeni üç boyutlu APK'yı telefonda dener; bulunan hatalar düzeltilir.
2. Analiz servisi bağlanır (Firebase veya GameAnalytics hesabı gerekir).
3. Play, AdMob ve RevenueCat hesapları açılınca `04_` belgesindeki "Canlıya geçiş" adımları uygulanır.
4. Kapalı test başlar.
