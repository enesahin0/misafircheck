<a id="s21"></a>
## 21. Ekler: dosyalar, betikler, şemalar, kodlar

> **Bu bölümün işi:** paketi *yeniden üretmek* ve *kendi kod tabanınıza bağlamak* için gereken somut şeyleri bir arada vermek. Dosya listesi ve şema alanları **dosyalardan otomatik** üretilmiştir (elle yazılmadı); bu bölümle bir dosya çelişirse **dosya** doğrudur.

### 21.1 Dosya ağacı

Depo içinde `docs/story/` altında durur (kitap + veri + betikler). Boyutlar bayttır.

{{GEN:dosya_agaci}}

> **Not.** `data/*.json` dosyalarının hepsi **betikle üretilir** (`calc/sd_*.py` → `build_*.py`); elle düzenlemeyin, kaynak `sd_*.py` dosyasını düzenleyip zinciri yeniden çalıştırın (§21.2). Oyuna *alınacak* dosyalar §14.3.1’deki “dosya haritası”ndadır; `karakter_kitabi.json`, `tempo_cizelgesi.json`, `arketip_simulasyonu.json` ve `link_check.json` **yazım/denetim verisidir**, oyuna girmez.

### 21.2 Betik zinciri — sırayla

Hepsi **yalnız Python 3 standart kütüphanesi** kullanır (üçüncü taraf paket yok; `check_links.py` ayrıca `curl` ister). Komutlar `docs/story/calc/` dizininden, `python3 -I` (yalıtılmış kip) ile çalışır; betikler kendi dizinlerini kendileri `sys.path`’e ekler. Kanon anlık görüntüsü `docs/story/data/canon/` altındadır — **kendi dalınızdaki güncel kanon dosyalarıyla değiştirip yeniden çalıştırmanız önerilir** (§14.1, V16/V34).

| # | Komut | Ne yapar | Üretir | Bu sürümdeki sonuç |
|---|---|---|---|---|
| 1 | `python3 -I build_story.py ../data/canon ../out` | {{VAL:perde}} Perde, kararlar, ifşalar, bayraklar, yan görevler, sonlar, tempo, göç; **V01–V{{VAL:checks_story}}** | `out/data/*.json`, `out/gen/*.md`, `out/report.json` | {{VAL:checks_story}} denetim, **{{VAL:fail_story}} hata** |
| 2 | `python3 -I build_dialogue.py ../data/canon ../out` | Dikey dilim diyalogları (DSL: `sd_dialogue.py`); **D01–D{{VAL:checks_dialogue}}** | `dialogues_vs*.json`, `tr_dialogue_vs.json`, `dilim_report.json` | {{VAL:checks_dialogue}} denetim, **{{VAL:fail_dialogue}} hata** |
| 3 | `python3 -I build_char.py ../out` | Karakter Kitabı; **C01–C{{VAL:kk_checks}}** | `karakter_kitabi.json`, `char_report.*`, `char_stats.json`, `gen/kk_*.md` | {{VAL:kk_checks}} denetim, **{{VAL:fail_char}} hata**, {{VAL:warn_char}} uyarı |
| 4 | `python3 -I build_dialogue.py ../data/canon ../out ana` | **Ana hikâye diyalogları P04–P63** (DSL kaplaması `sd_dlg_lib.py`; kaynak `sd_dlg_k1.py … sd_dlg_k9.py`); {{VAL:checks_ana}} denetim (D01–D31 arasından). **Adım 3’ten sonra** çalışmalıdır: `karakter_kitabi.json` ister | `dialogues_ana*.json`, `tr_dialogue_ana.json`, `ana_report.json`, `out/diyaloglar/K*.md` | {{VAL:checks_ana}} denetim, **{{VAL:fail_ana}} hata**, {{VAL:warn_ana}} uyarı |
| 5 | `python3 -I lint_loc.py --canon-tr ../data/canon/tr.json --data ../out/data` | Kanon `tr.json` + kitap anahtarlarını birleştirir; **LOC01–LOC06** (§14.7.4) | stdout (+ `out/lint_loc_report.txt`) | {{VAL:lint_loc}} |
| 6 | `python3 -I check_links.py ../parts ../out/data/link_check.json` | Dış bağlantıları `curl` ile dener (**ağ ister**) | `link_check.json` | §20.3 |
| 7 | `python3 -I assemble_story.py ../parts ../out ../out/IDLE_ANATOLIA_HIKAYE_KITABI.md` | Düzyazı parçalarını + `\{\{VAL\}\}`/`\{\{GEN\}\}` yer tutucularını birleştirir | kitap, `out/book_stats.json` | tanımsız yer tutucu **hatadır** (çıkış kodu 1) |
| 8 | `python3 -I verify_book.py ../out/IDLE_ANATOLIA_HIKAYE_KITABI.md ../out ../parts` | Birleşik kitabı denetler: bağlantılar, tablolar, §-başvuruları, e-posta/anahtar/model-adı taraması… | stdout | çıkış kodu 0 = geçti |
| 9 | `python3 -I verify_ids.py ../out/IDLE_ANATOLIA_HIKAYE_KITABI.md ../out ../data/canon` | Metinde ``kod biçiminde`` geçen kimlikler veride ya da kanonda var mı | stdout | çıkış kodu 0 = geçti |
| 10 | `python3 -I mut_book.py ../out/IDLE_ANATOLIA_HIKAYE_KITABI.md ../out ../parts` | **8’in kendi sınaması (isteğe bağlı):** kitabın kasıtlı bozulmuş kopyalarında `verify_book.py` hata veriyor mu | stdout (geçici dosyalar silinir; gerçek rapora dokunmaz) | 17/17 mutant yakalandı |

**Sıra neden böyle?** 2 ve 3, 1’in yazdığı veriye ihtiyaç duyar; 4, 1’in ve 3’ün çıktısını (Perde kataloğu, bayrak/ipucu sözlükleri, Karakter Kitabı) okur; 5, 1–4’ün çıktısını okur; 7, 1–6’nın çıktısını (`gen/`, `data/`, `link_check.json`, `report.json`, `char_stats.json`, `dilim_report.json`, `ana_report.json`) okur; 10, 8’i sınar. `out/` yoksa oluşturulur; betikler aynı adlı **mevcut dosyaların üzerine yazar**.

**Doğrulayıcıların ne ölçmediği** §20.3’te; **mutasyon sınaması kapsamı** da orada. Kısacası: yeşil çıktı “iç tutarlılık sağlandı” demektir, “hikâye iyi / oyun çalışıyor” demek **değildir**.

**Üretilmiş değerler.** Kitaptaki tüm sayılar `assemble_story.py` içinde veriden hesaplanır (`\{\{VAL:anahtar\}\}`); okuma hızı `build_story.py` içindeki tek sabittir (`WPM = 145` sözcük/dk; §12.2’deki “≈ 381 dk okuma” bununla hesaplanır). Bir veri değişirse kitap yeniden birleştirildiğinde sayılar kendiliğinden güncellenir; **elle yazılmış sayı** `verify_book.py` ile yakalanmaz — bu yüzden düzyazı parçalarında sayı yerine yer tutucu kullanın.

### 21.3 Veri şemaları — alan özetleri

*Aşağıdaki tablo `out/data/*.json` dosyalarından **otomatik** çıkarılmıştır (ilk kayıtların alanları). Kanon yükleyiciyle uyumlu olması gereken dosyalar (`npcs_additions`, `eklenen_esyalar`, `eklenen_tarifler`, `dialogues_vs_compat`) için ayrıntı §14.4’te ve V35’tedir; diğer şemalar bu kitaba özgüdür [Ö] — alan adları bağlayıcıdır, sürümlenmelidir (§14.3).*

{{GEN:sema_ozet}}

### 21.4 Kod ve kısaltma sözlüğü

Kitapta çok sayıda kod ailesi geçer; aynı harf farklı ailelerde farklı şey anlatabilir. **Bağlam** (ve tire) ayırır.

| Kod | Anlam | Tanım |
|---|---|---|
| **P01–P63** | Perde numarası (kod kimliği `sp_NN_ad`) | §7 |
| **K1–K9** | **Kısım** numarası (`sk_N_ad`) | §7 |
| **K1–K12** (bağlamda “zanaat kuralı”) | “Bu turdan çıkan on iki yazım kuralı” | §4.8 |
| **K-1…K-7** (tireli) | Kullanıcıya bırakılan açık kararlar | §19.1 |
| **D01–D15** | Kalıcı kader kararları | §8.1 |
| **D01–D{{VAL:checks_dialogue}}** (denetim bağlamında) | `build_dialogue.py` denetimleri — karar kodlarıyla **karıştırmayın** | §15.5 |
| **R1–R12** | İfşa (Üç İpucu Kuralı) | §8.3 |
| **R-1…R-5** (tireli) | Romantizm kararları/riskleri | §19.2 |
| **R-DENGE, R-HIZ, …** | Risk kayıtları | §19.4 |
| **L1–L9 · F1–F2** | Murad’ın mektupları · sahte mektuplar | §8, §16 |
| **M1–M3** | Mit (masal) | §5, §16 |
| **HK1–HK6** | Han Köşesi (P14, 21, 28, 35, 42, 49) | §6.13, §14.2.6 |
| **V01–V{{VAL:checks_story}}** | `build_story.py` denetimleri | §14.9.1 |
| **C01–C{{VAL:kk_checks}}** | `build_char.py` (Karakter Kitabı) denetimleri | §6.18 |
| **LT01–LT17 · LT-ekonomi · LT-loc** | Kendi projenizde uygulanacak entegrasyon lint’leri (**yalnız şartname**) | §14.9.2 |
| **LOC01–LOC06** | `lint_loc.py` kuralları (çalıştırıldı) | §14.7.4 |
| **M-01…M-11** | Motor değişikliği kalemleri | §14.2 |
| **WP-1…** | İş paketi | §14.10 |
| **T1–T12** | Elle oyun testi | §14.9.3 |
| **N-1…N-8** | Bu kitabın kanon denetim bulguları | §2.4 |
| **E-01…E-10** | *Araştırma Raporu*’nun hikâye bulguları | §2.4.1 |
| **A-01** | *Araştırma Raporu* bulgusu (derleme varsayılan hızı 4×) | §3.2 |
| **A / B / C / C2 / D** (sonlar) | Altı Ahit / Altın Kervan / Kadim Muhafız–Uyuyan Bekçi (**C2** = Murad’ın Fedası: nöbet ikiye bölünür) / Üç Gün Kanunu (gizli) | §11.1 |
| **[P] [W] [Ö] [?]** | Kanıt etiketleri | §0.1 |
| **st_N_…** | Bugünkü kanon adım kimliği (16 adet) | §2.2, §14.8 |
| **sp_NN_… · sk_N_…** | Perde · Kısım kimliği | §14.3.3 |
| **flag_ · clue_ · fs_ · q_ · sq_ · dlg_ · npc_ · item_ · rec_** | Kimlik önekleri | §14.3.3 |

### 21.5 Parçalardan kitaba — yeniden üretim ve değişiklik notu

**Parça düzeni.** Kitap `parts/S00 … S21` dosyalarının sırayla birleştirilmesidir (`S04b`, `S06b`, `S14b` kendi ana bölümlerinin ardıl alt bölümleridir). **Bu paket kitabın *birleştirilmiş* hâlini taşır**; `parts/` dizini, kitabı *düzenlemek* isteyenler için ayrıca verilir (`docs/story/parts/`). Parçalardaki `\{\{VAL:…\}\}` ve `\{\{GEN:…\}\}` yer tutucuları yalnız `assemble_story.py` tarafından çözülür.

**Sürüm.** v1.0 — 10 Aralık 2026. Önceki çalışma: *Araştırma Raporu* (`docs/IDLE_ANATOLIA_ARASTIRMA_RAPORU.md`). Bu kitabın içeriği *Araştırma Raporu*’nun hikâye bulgularını (E-01…E-10) ve kanon denetimini (N-1…N-8) temel alır; oyun kodu **değiştirilmedi**.

**Yeni sürümde ilk bakılacaklar.** (1) §19.6 karar sırası; (2) §14.10.1 ilk hafta; (3) §20.2’deki “yapılmadı” listesi; (4) kanon dosyalarınız değiştiyse zincirin 1–4. adımları ve **V16 / V34** (kanon anlık görüntüsüne bağlıdırlar).
