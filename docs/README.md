# Idle Anatolia — araştırma ve devir paketi

**Ana belge:** [`IDLE_ANATOLIA_ARASTIRMA_RAPORU.md`](IDLE_ANATOLIA_ARASTIRMA_RAPORU.md) — Türkçe, 15 bölüm, 58 iş paketi (T01–T58). Projeyi hiç bilmeyen bir geliştiricinin birkaç günde işe başlayabilmesi için yazıldı.

**Hikâye tarafı (ayrı paket):** [`story/`](story/README.md) — *Kervanın Gölgesi: Altı Şehir, Bir Mühür* hikâye kitabı ([`story/IDLE_ANATOLIA_HIKAYE_KITABI.md`](story/IDLE_ANATOLIA_HIKAYE_KITABI.md)), JSON veri paketi (`story/data/`) ve üretim/denetim betikleri (`story/calc/`). Aşağıdaki tablo ve klasörler yalnız bu **araştırma raporu** içindir.

## Nereden başlamalı?

| Rolün | Önce şunlar |
|---|---|
| Geliştirici | §0.3 (12 maddelik özet) → §2 (dürüst denetim) → §14.3 (ilk günlerin planı) |
| Oyun tasarımcısı | §1 → §4 (ekonomi, ağaç, prestij) → §5 → §7 |
| Sanatçı / animatör | §9.9 (set bütünlüğü) → §9.10 (harita tutarlılığı) → §9 → §10 |
| Yapımcı / karar verici | §0.3 → §3 (pazar) → §6 (para) → §13 (riskler, açık kararlar) |

Her iddianın yanında kanıt etiketi vardır: **[P]** proje dosyasından doğrulandı · **[W]** web kaynağı (satır içi bağlantı) · **[Ö]** benim önerim · **[?]** doğrulanamadı. Hangi cümleye ne kadar güvenileceği §15.9'da, uygulamayı çalıştırınca kapatılacak 14 madde §15.3'tedir. **Uygulama bu çalışmada hiç derlenip çalıştırılmadı.**

## Klasörler

| Yol | İçerik |
|---|---|
| `figures/` | Raporun gömdüğü şekiller (`crops/` altında yakın kırpmalar). Rapor bunlara **göreli yolla** bağlanır; klasör yapısını bozma. |
| `calc/` | Rapordaki sayıları üreten betikler ve `README.md` (nasıl çalıştırılır, hangi girdi). Tablo: rapor §15.4. |
| `data/` | Ham çıktılar: `set_audit.csv/json` (242 PNG ölçümü), `map_lint_proto.txt`, `anatolia_sun.json` (önerilen palet). |

## Raporu düzenlersen

```bash
python3 -I docs/calc/report_check.py docs/IDLE_ANATOLIA_ARASTIRMA_RAPORU.md docs   # içindekiler, § başvuruları, tablolar, JSON, görseller
python3 -I docs/calc/backlog_check.py docs/IDLE_ANATOLIA_ARASTIRMA_RAPORU.md       # T01–T58: tek tanım, bağımlılık, döngü, kritik yol
```

Gereksinim: Python 3.10+ (bu iki denetim için yalnızca standart kütüphane).
