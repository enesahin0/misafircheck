# docs/calc — rapordaki sayıları üreten betikler

Bu klasör, `../IDLE_ANATOLIA_ARASTIRMA_RAPORU.md` içinde "kendi betiklerimle hesapladım / ölçtüm" denen her sayının üretildiği betikleri içerir. **Hangi betik hangi bölümde kullanıldı, argümanları ne?** → raporun **§15.4** tablosu.

## Gereksinimler

- Python **3.10+**
- `pip install pillow numpy` (görsel ve sayısal betikler)
- `pip install fonttools` (yalnız `font_cov.py`, `font_grid.py`)

## Nasıl çalıştırılır

```bash
# depo kökünden; -I = izole mod (çalışma dizininden/ortamdan kod yüklemez)
python3 -I docs/calc/<betik>.py <argümanlar>
```

Betiklerin çoğu **salt okunurdur**: girdi dosyalarına dokunmaz, yalnızca ekrana yazar veya verdiğin çıktı klasörüne dosya bırakır. Girdi olarak, devir paketinin (Drive klasörü: `IDLE_ANATOLIA_DRIVE_PAKETI`) açılmış hâli kullanıldı:

| Kısaltma (raporda) | Paketteki yer |
|---|---|
| `<content/core>` | `idle_anatolia/content/core` |
| `<imgdir>` | `idle_anatolia/apps/idle_anatolia_app/assets/images` |
| `<GORSEL-REHBER.md>` | `docs/GORSEL-REHBER.md` |
| `<anatolia_palette.dart>` | `idle_anatolia/apps/idle_anatolia_app/lib/theme/anatolia_palette.dart` |
| `<story_quest_models.dart>` | `idle_anatolia/packages/anatolia_core/lib/src/models/story_quest_models.dart` |
| `<regions_world.json>` | `idle_anatolia/content/core/regions_world.json` |

Örnekler:

```bash
PKG=/yol/IDLE_ANATOLIA_DRIVE_PAKETI
python3 -I docs/calc/pacing.py                                           # XP eğrisi, madencilik süreleri (argümansız)
python3 -I docs/calc/design_calcs.py $PKG/idle_anatolia/content/core     # tier merdiveni, ★ zaman çizgisi
mkdir -p /tmp/denetim
python3 -I docs/calc/set_audit.py $PKG/idle_anatolia/apps/idle_anatolia_app/assets/images /tmp/denetim
python3 -I docs/calc/map_lint_proto.py $PKG/idle_anatolia/apps/idle_anatolia_app/assets/images $PKG/idle_anatolia/content/core/regions_world.json
```

## Rapor ve veri üzerinde çalışanlar (paket gerektirmez)

```bash
python3 -I docs/calc/report_check.py docs/IDLE_ANATOLIA_ARASTIRMA_RAPORU.md docs   # yapısal denetim
python3 -I docs/calc/backlog_check.py docs/IDLE_ANATOLIA_ARASTIRMA_RAPORU.md       # T01–T58: tek tanım, bağımlılık, döngü, dalga, kritik yol
python3 -I docs/calc/gen_palette_json.py docs/IDLE_ANATOLIA_ARASTIRMA_RAPORU.md /tmp/anatolia_sun.json   # data/anatolia_sun.json'u yeniden üretir
```

- `report_check.py`: içindekiler/çapalar, `§x.y` başvuruları (GDD/DUNYA-HIKAYE/GORSEL-REHBER gibi dış belge başvuruları hariç), tablo sütun sayıları, `json` blokları, görsel ve yerel dosya bağlantıları, kimlik aralıkları (A-01…A-17, B-01…B-14, C-01…C-16, D-01…D-07, E-01…E-10, U-01…U-13, HB-01…HB-13, HK-01…HK-15, ML-01…ML-13, R-01…R-14, V-01…V-14, T01…T58), yer tutucu ve e-posta/anahtar benzeri desen taraması. **Yeni bulgu/iş eklersen `RANGES` sözlüğünü güncelle.** Çıkış kodu 0 = sorun yok.
- `backlog_check.py`: §14.2 tablosunu okur; T01…T58 kesintisiz mi, bağımlılıklar tanımlı mı, döngü var mı, "Dalga" sütunu bağımlılıklardan hesaplananla aynı mı; kritik yolları ve toplam süreyi yazar. Tabloya iş eklersen/çıkarırsan betikteki `range(1, 59)` sınırını da güncelle.

## Dikkat: girdisi betiğin içinde olanlar

`pacing.py` (madencilik merdiveni: Lv/süre/XP), `contrast.py` (renk çiftleri) ve `region_ext.py` (OKLCH parametreleri) girdilerini **dosyadan okumaz; elle aktarılmış sabitlerle** çalışır. `pity2.py` bir **model önerisidir** (paket verisi değil). Paket değişirse bu sabitler elle güncellenmelidir. `design_calcs.py` ve `econ.py` ise `content/core` JSON'unu **canlı** okur.

## Denenip rapora alınmayanlar

`detail_index.py` ve `pixel_density_probe.py`: "detay yoğunluğu" ve "görünür piksel boyutu" ölçüleri kategori içindeki iri/ince farkı **ayırt edemedi** (rapor §9.9.9, §15.4). Dürüstlük için klasörde bırakıldı; sonuçlarına güvenme.

## Ham çıktılar

`../data/` altında: `set_audit.csv` / `set_audit.json` (242 PNG ölçümü), `map_lint_proto.txt` (harita linteri prototip çıktısı), `anatolia_sun.json` (önerilen palet). Şekiller `../figures/` altındadır.

## Sınırlar

Ölçümler yalnızca incelenen paket sürümü (`0.2.0-alpha`) için geçerlidir. Betikler araştırma amaçlıdır; üretim CI'ına alınacak olanların (palet/set denetimi, harita linteri) sağlamlaştırılmış sürümleri raporda iş paketi olarak tanımlıdır (T47, T54, T57).
