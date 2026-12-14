# Idle Anatolia — Hikâye Kitabı ve entegrasyon paketi

**Ana belge:** [`IDLE_ANATOLIA_HIKAYE_KITABI.md`](IDLE_ANATOLIA_HIKAYE_KITABI.md) — *Kervanın Gölgesi: Altı Şehir, Bir Mühür*. Oyunun ana hikâyesini baştan sona kurar (9 Kısım × 7 Perde = 63 sahne), yan görev ağını, karakterleri, kararları, sonları, tempoyu ve **bunları mevcut motora nasıl alacağınızı** anlatır. Yanındaki `data/` klasörü kitabın JSON veri paketidir; `calc/` o veriyi ve kitaptaki bütün sayıları **üreten ve denetleyen** betiklerdir.

> **Önce dürüst sınır.** Bu çalışmada uygulama **derlenmedi, çalıştırılmadı, hiçbir şey oynanmadı**; ekonomi benzetimi yapılmadı. Kanon (mevcut hikâye ve veri) Drive paketinin `0.2.0-alpha` kopyasından **statik okumayla** çıkarıldı. 63 Perde’nin **hepsinin diyaloğu taslak olarak yazıldı** (P01–P03 dikey dilim; P04–P63 ana diyaloglar) ve yalnız **betik denetimlerinden** geçti: **hiçbir insan okumadı**, sesin, ritmin, mizahın iyi olup olmadığı ölçülmedi. Yan görevlerden yalnız **biri** (`q_uyku_sivas`, iki diyalog) yazıldı; kalan yeni yan görevler için kart + yazım rehberi vardır. Web kaynaklarının çoğu ansiklopedi/blog düzeyindedir ve arama özetinden okunmuştur. Ayrıntı: kitap **§0.5** ve **§20**.

## Nereden başlamalı?

| Rolün | Önce şunlar |
|---|---|
| Yapımcı / karar verici | §1 (özet) → §3 (“200–300 saat” ile “günde 20–30 dk, 2 ay” nasıl uzlaşıyor) → §19 (sana bırakılan kararlar, riskler) |
| Hikâye / senaryo yazarı | §5 (çekirdek) → §6 (kadro + Karakter Kitabı) → §7 (63 Perde kartı) → §17 (yazım sistemi, 12 hile) → §16 (örnek metinler) |
| Geliştirici (entegrasyon) | §14 (entegrasyon rehberi, motor işleri, kayıt göçü) → §15 (dikey dilim) → §21 (ekler) → `data/` |
| Oyun / ekonomi tasarımcısı | §12 (tempo, ekonomi, beceri kapıları) → §8 (kararlar, ipuçları) → §9 (yan görevler) → §11 (sonlar) |

Her iddianın yanında kanıt etiketi vardır: **[P]** proje dosyasından doğrulandı · **[W]** web kaynağı (satır içi bağlantı) · **[Ö]** benim önerim · **[?]** doğrulanamadı (§20.3.1’de toplu liste).

## Klasörler

| Yol | İçerik |
|---|---|
| `IDLE_ANATOLIA_HIKAYE_KITABI.md` | Kitabın kendisi (22 bölüm, §0–§21). **Üretilmiş dosyadır**; düzenlemek için `parts/` |
| `parts/` | Kitabın düzyazı parçaları (`S00…S21`). Sayılar ve tablolar yer tutucudur (`{{VAL:…}}`, `{{GEN:…}}`); `assemble_story.py` bunları veriden doldurur |
| `data/` | Oyuna alınabilecek JSON veri paketi: Perde kataloğu, kararlar, bayrak/ipucu/tohum sözlükleri, yan görevler, sonlar, mektuplar, dikey dilim ve ana (P04–P63, taslak) diyaloglar, Türkçe metin anahtarları, yeni NPC/eşya/tarif… Dosya dosya açıklama: kitap **§21.1**, alan özetleri **§21.3** |
| `data/canon/` | Doğrulamada kullanılan **kanon anlık görüntüsü** (Drive paketinden). Kendi dalınızdaki güncel dosyalarla değiştirip zinciri yeniden çalıştırın |
| `calc/` | Üretim ve denetim betikleri (yalnız Python 3 standart kütüphanesi; `check_links.py` ayrıca `curl` ister). Ana diyalogların kaynağı: `sd_dlg_k1.py … sd_dlg_k9.py` |
| `diyaloglar/` | Ana diyalogların **okunabilir dökümü** (`K1_zemheri.md … K9_buyuk_muhakeme.md`, Kısım başına bir dosya). `build_dialogue.py … ana` üretir; elle düzenlemeyin |
| `tanitim/` | Hikâyeyi bilmeyen birine: tek sayfa PDF, karakter kartları (PDF + Markdown) ve bunları yeniden üreten kaynaklar. Bkz. `tanitim/README.md` (zincirin parçası değildir) |
| `YAZIM_AYARI.md` | **Diyalog yazacaksan önce bunu oku:** oyuncuya görünen metnin kuralları, kötü→iyi örnekler, sahne kartı biçimi, kabul kapıları. Denetim betiği `calc/kontrol_yazim.py` (zincirin parçası değildir). Mevcut ana diyalogların yalnız %23'ü bu kurallara uyuyor |
| `DEVRALMA.md` · `onizleme/` | Yeni oturum için devralma notu (durum, kırmızı çizgiler, ilk işler, açık kararlar); kutucuk önizleyici (`onizleme/build_onizleme.py` telefonda oynanan tek HTML üretir) |

> **`data/` ile `out/` farkı.** Betikler çıktıyı `docs/story/out/` altına yazar (yoksa oluşturur) ve orayı **pakete koymadık**; `data/` o çıktının (`out/data/`) gönderilen kopyasıdır. Zinciri çalıştırırsanız `diff -r data out/data` yalnız `canon/` farkını göstermelidir. Veri dosyalarını **elle düzenlemeyin**: kaynak `calc/sd_*.py`’dir; değiştirip zinciri yeniden çalıştırın.

## Zinciri çalıştırmak

```bash
cd docs/story/calc
python3 -I build_story.py ../data/canon ../out          # ana veri + V01–V35 denetimleri
python3 -I build_dialogue.py ../data/canon ../out       # dikey dilim diyalogları + D01–D13
python3 -I build_char.py ../out                         # Karakter Kitabı + C01–C20
python3 -I build_dialogue.py ../data/canon ../out ana   # ana diyaloglar P04–P63 + diyaloglar/K*.md  (build_char’tan SONRA: kartları okur)
python3 -I lint_loc.py --canon-tr ../data/canon/tr.json --data ../out/data > ../out/lint_loc_report.txt
# isteğe bağlı (ağ ister): python3 -I check_links.py ../parts ../out/data/link_check.json
#   atlarsanız kayıtlı sonucu kullanın:  cp ../data/link_check.json ../out/data/
python3 -I assemble_story.py ../parts ../out ../out/IDLE_ANATOLIA_HIKAYE_KITABI.md
python3 -I verify_book.py ../out/IDLE_ANATOLIA_HIKAYE_KITABI.md ../out ../parts     # B01–B15
python3 -I verify_ids.py  ../out/IDLE_ANATOLIA_HIKAYE_KITABI.md ../out ../data/canon
python3 -I mut_book.py    ../out/IDLE_ANATOLIA_HIKAYE_KITABI.md ../out ../parts     # doğrulayıcının kendi sınaması (isteğe bağlı)
```

Her betik hata bulursa **çıkış kodu 1** verir. Sırayla ne yaptıkları ve ne ölçmedikleri: kitap **§21.2** ve **§20.3**. Python 3.13 ile çalıştırıldı; başka sürümlerde denenmedi.

## Doğrulama sonucu (bu sürüm)

| Denetim | Sonuç |
|---|---|
| `build_story.py` V01–V35 | 35 denetim, 0 hata |
| `build_dialogue.py` D01–D13 | 13 denetim, 0 hata |
| `build_char.py` C01–C20 | 20 denetim, 0 hata, 1 uyarı (P8’de dört yeni isim) |
| `build_dialogue.py … ana` | 26 denetim (D01–D31 arasından), 0 hata, 0 uyarı — ana diyaloglar |
| `lint_loc.py` | 861 anahtar, 735 başvuru/kalıp — 0 hata, 0 uyarı |
| `verify_book.py` B01–B15 | 15 denetim, 0 hata, 0 uyarı; `mut_book.py` 17/17 kasıtlı bozmayı yakaladı |
| `verify_ids.py` | 543 kimlik simgesi, 0 bilinmeyen |
| `check_links.py` (10 Aralık 2026) | 222 dış bağlantı: 168 yanıt verdi · 40 bot korumasıyla engelli · 14 hata · 0 ölü |

**Yeşil çıktı yalnız “iç tutarlılık sağlandı” demektir** — hikâyenin iyi olduğunu, oyunun çalıştığını ya da ekonominin dengeli olduğunu göstermez. Bağlantı denetimi de yalnız sunucunun yanıt verdiğini gösterir, sayfanın iddiayı desteklediğini değil. Hangi doğrulayıcının mutasyon sınamasından geçtiği (ve geçmediği): kitap **§20.3**.

## Bilmeniz gereken üç şey

1. **Görev motoru kodda yok.** Kanonda yalnız tek eşya teslimli `SideQuestDef` vardır; VERI-SEMALARI §7’deki aşamalı görev şeması *planlıdır, uygulanmamıştır*. Kitabın yan görev ağı bu motora dayanır → **iş paketi ≈ 41–63 kişi-günü [Ö]**, bunun 6–10 günü görev motorunun kendisi (kitap **§14.2.4**, **§14.10**).
2. **Öneri olan çok şey var [Ö].** Kitabın tasarım kararları (Mühür Kanunları, Altı Kapı, gizli son D, Hızır izleri, karakter sırları…) benim önerimdir; kanon yalnız [P] etiketli yerlerdir. Sana bırakılan açık kararlar **§19**’da, öncelik sırasıyla.
3. **Kanon ile çakışan yerler** (iki NPC kimliği tutarsızlığı, soft-lock’a yol açan tanımsız eşya, ★ çelişkisi…) bulgu olarak **§2.4**’te listelenir (N-1…N-8, E-01…); önce onları kapatmanız önerilir (§14.10, “ilk hafta”).

## Düzenleme kuralları

- Düzyazıyı `parts/S*.md` içinde düzenleyin; **sayı yazmayın**, `{{VAL:anahtar}}` kullanın (elle yazılmış sayıyı `verify_book.py` yakalamaz).
- Veri değişirse zinciri yeniden çalıştırın; kitap, sayılar ve tablolar kendiliğinden güncellenir.
- Ana diyalogları `calc/sd_dlg_k*.py` içinde düzenleyin (Python DSL: `sd_dialogue.py`, `sd_dlg_lib.py`); `data/dialogues_ana*.json`, `data/tr_dialogue_ana.json` ve `diyaloglar/` çıktıdır — elle dokunmayın.
- Yer tutucu örneği göstermek için `\{\{VAL:anahtar\}\}` biçimini kullanın (birleştirici sonradan çözer).
- Yeni bir dış kaynak eklerseniz `check_links.py`’yi yeniden çalıştırın; kaynakça tablosu (§20.5) kendiliğinden güncellenir.
