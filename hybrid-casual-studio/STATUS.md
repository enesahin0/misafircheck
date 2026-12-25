# STATUS — Popati (eski çalışma adı: Sortacular)

Son güncelleme: 25 Aralık 2026. Yeni oturum önce bu dosyayı okur, "Sıradaki adım"dan devam eder.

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
| 8 Üç boyutlu vitrinler | Son Hamur geliştirildi; Balık Hikâyesi'nin kil stili saklandı | `showcase/`, `07_` |
| 9 Sortacular'ın üç boyutlu yenilenmesi (kurucu istedi) | Bitti: sahne, arayüz, simge, mağaza görselleri, APK | `src/gfx/`, `src/game/`, `store/` |
| 10 Yirmi şehir, yirmi görünüm | Bırakıldı: kurucu "çok yapay zeka duruyor" dedi. Kod silindi, git geçmişinde duruyor | – |
| 11 Tek çizim tarzı (Blender) | **Oyunda çalışıyor**: İstanbul terası, 5 kedi, tek arayüz takımı, Popati logosu | `tools/art/`, `src/assets/kit/`, `src/game/kit.ts` |
| 12 **Dough Tycoon** (eski Cookie Mood, ayrı oyun) | **EN YENİ: bölümlü oyun. 1. bölüm Londra bitti: 5 yıldızlı dükkân, hedefler, bahşiş, öğleden sonra tepsisi, Roma kumbarası, 20 sahne, yaklaşık 8 saat; plan `18_BOLUM_PLANI.md`. Sıradaki: 2. bölüm Roma (pizza, kendi fizik motoru).** Önceki: "büyük" tur: sokak motoru, 17 sahnelik hikâye, 14 komşu, takvime göre mevsimler (Noel, Halloween, Easter…), siparişler, süsler, albüm; kurallar `17_MAHALLE_MOTORU.md`, hedef ABD ve Avrupa.** **Önceki: tezgâh denemesi 4. tur (14 kalıp, 6 hamur; baştan çizilen altı sahnelik giriş hikâyesi, ustanın dersi, derin dükkân, sınırlı krema; yap, müşteriye sat, dükkânı büyüt), `npm run hamur:tezgah`, kurallar `16_TEZGAH_DENEMESI.md`; kurucunun yorumu bekleniyor.** **Menülü elle oynanış sürümü hazır (`npm run hamur:elle`, 58 bölüm, kakaolu ve renkli hamur dahil; APK 1.1; sonrasında süsleme, vitrin ve gölge düzeltmeleri, kasa, parmakla dönen 3B dükkân, yenileme animasyonları, bilmeceli / aklında tut siparişleri, her an basılan hızlı fırın saati; can ve süre baskısı kaldırıldı (sakin oyun kararı, `08_`), bunlar APK'da yok; fikirler `13_`), kurucunun kararını bekliyor.** **14 uzmanlı stüdyo incelemesi yapıldı (23 Aralık, ortalama 5,6): karar ve sıralı iş listesi `14_STUDYO_INCELEMESI.md`, raporlar `15_EKIP_RAPORLARI.md`; kurucunun onayı bekleniyor.** Asıl oyun: Oynanır: 62 bölüm, elle yoğurma, kakaolu/ebruli ve sarı/mavi/yeşil hamur, serbest renkli kurabiye, ilk sipariş kutusu (Çay saati) ve yeni tabela, görevler, öğreten aşçı, müşteri, fırın, vitrin. İki danışma cevabı değerlendirildi (`12_COOKIE_MOOD_KARAR.md`): ilk 10 bölüm yenilendi, artan hamur yerine üç mühür geldi, merdane tek çekiş oldu. Test APK'sı yalnız kurucu isteyince yapılır (`npm run hamur:apk`). Sırada: kurucu ve tanıdıkları ilk 10 bölümü oynar, sonra 11-62 aynı mantıkla düzenlenir; daha sonra öbür kutular, soğuk tereyağı, yönlü merdane (`10_COOKIE_MOOD_ZENGINLESTIRME.md`). Mağazadan önce `TRIAL` kapatılacak. | `hamur/`, `08_` |

> **Cookie Mood ayrı bir oyundur.** Kedi ve Popati parçası içermez. Kuralı, durumu ve sıradaki işleri `08_COOKIE_MOOD.md` dosyasında. Aşağıdaki bölümler Popati içindir.

## Alınan kararlar

- Oyun: **Popati** (pop + pati), havai fişekli renk sıralama. Ad kurucunun onayını bekliyor. ABD ve Türkiye App Store ile Google Play aramasında aynı adda uygulama bulunmadı; marka tescili uzmanca kontrol edilmedi (yakın adlar: POPI, POPOGAME). Yenilik mekanikte: zincir fitili hamle geri kazandırır. Yedek: Parcel Loop.
- Teknoloji: Three.js 0.187 + TypeScript + Vite (Phaser kaldırıldı), Capacitor 9 ile Android/iOS.
- Uygulama kimliği hâlâ `com.sortacular.game`. İlk Play yüklemesinden sonra değiştirilemez; **ad onaylanınca yüklemeden önce değiştirilecek**. Kayıt anahtarları (`sortacular-save-v1`) deneme oyuncularının ilerlemesi silinmesin diye aynı kaldı.
- Mağaza ve reklamlar "mock" modda. `npm run check:release` bu hâlde mağaza sürümünü engeller.

## Çizim tarzı

- Ders: tutan oyunlarda **tek** arayüz takımı var, yalnız arkadaki sahne değişiyor; ikonlar ve tuşlar üç boyutlu render; ana ekranda az öğe var.
- Her parça Blender'da modellenir (`tools/art/`: `kit`, `kitty` kediler, `icons`, `ui` tuş/logo/tabela, `board` tahta, `scene` teras). Kurulum: `pip install bpy pillow scipy`. Teras: `python scene.py bare bg.png .85 34`; kedi ve göz kırpma: `python scene.py mascot 1 c1.png .75 18 cat|face`; tahta: `python board.py frame`, `python board.py trough`.
- `python3 pack.py <oyun>/src/assets/kit` bütün resimleri keser, ikonları görünen sınırına göre **tam ortalar**, kenarları yumuşatır ve oyunun kullandığı dosyaları yazar.
- Yazı tipi "Popati Sans" = Lilita One + eksik Türkçe harfler (`tools/art/font.py`). Tabelalar Berkshire Swash, logo Titan One. Hepsi OFL-1.1.
- Kedi HTML katmanında durur: nefes alır, göz kırpar, dokununca zıplar. Kediler ekranından beşi de seçilir (`save.cat`, başlangıç Van kedisi).
- Şehir sırası İstanbul'la başlar. **Yalnız İstanbul'un sahnesi çizildi**; öbür duraklar şimdilik aynı terası ve aynı tabelayı kullanır, sadece ad değişir.
- Mağaza ekran görüntüleri (`store/`) eski tarzda; simge yeni.

## Doğrulananlar

- 27 testin hepsi geçti; 120 bölüm güçlendiricisiz çözülebiliyor.
- Test APK'sı ve R8 açık release paketi derlendi. İkisi de 16 KB zip hizasını geçti; release içindeki 64 bit kitaplıklar da hizalı.
- GitHub Actions ilk çalışmada yeşil.
- Popati sürümü: 6 rastgele oyuncu koşusu (bölüm 1, 6, 10, 19, 34, 60) hatasız; 5 dilde taşma taraması; 360x640, 390x844, 412x915 ve masaüstü ekranları gözle kontrol edildi; tek dosyalık sayfa sıkı güvenlik kuralıyla çalıştı.
- Eski üç boyutlu sürüm: 3 rastgele oyuncu koşusu, 8 pencere boyutu senaryosu, Almanca ve Türkçe ekranlar, 40 kez bölüm kurmada bellek artışı yok. En kalabalık sahnede kare başına 176 çizim çağrısı.

## Doğrulanmayanlar

- Gerçek telefonda çalışma, akıcılık, ısınma, ses ve titreşim. Kalite kademeleri yalnızca yazılımsal çizimde denendi.
- Canlı AdMob ve RevenueCat, imzalı AAB'nin Play'e yüklenmesi.
- Analiz olayları henüz hiçbir yere gönderilmiyor (`setSink()` bağlanmadı).
- iOS projesi oluşturulmadı. Çeviriler ve marka tescili kontrol edilmedi.

## Sıradaki adım

0. Kurucu yeni sürümü oynar: tarz, "Popati" adı ve havai fişekler için karar verir.
1. Onaydan sonra: uygulama kimliği yeni ada göre değişir, öbür şehirlerin sahneleri tek tek çizilir, mağaza görselleri yenilenir. Kil stili kenarda bekliyor.
2. Analiz servisi bağlanır (Firebase veya GameAnalytics hesabı gerekir).
3. Play, AdMob ve RevenueCat hesapları açılınca `04_` belgesindeki "Canlıya geçiş" adımları uygulanır.
4. Kapalı test başlar.
