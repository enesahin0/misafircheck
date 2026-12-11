<a id="s12"></a>
## 12. Tempo, ekonomi ve beceri kapıları

> **Bu bölümün sorusu:** “*Günde 20–30 dakika oynayan biri hikâyeyi gerçekten ≈2 ayda bitirir mi — ve bu sürede hikâye idle oyunu **bastırır mı**, yoksa ona **eşlik mi** eder?*” Cevap sayılarla verilir ve **hepsi `build_story.py` tarafından denetlenir** (V19–V22). Varsayımlar §3’te açıklanmıştır; burada çizelgeler vardır.

### 12.1 Perde çizelgesi (63 satır)

**Kapı mantığı.** *Perde N açılır ⇔ (Perde N−1 tamamlandı) ∧ (önceki Perde’den bu yana ≥ “Boşluk” simüle saat geçti) ∧ (mekanik kapı: eşya / beceri / savaş)*. “Boşluk” **simüle saattir** (N-2: takvim sayacı simüle saniyedir); oyuncu çevrimdışıyken de ilerler (çevrimdışı tavanı 6 sa × 0,60 hız; Altın Mühür 24 sa) ve oyuncu daha çok oynayarak **daha hızlı** ilerler — ama *Perde sayısı kadar boşluktan kısa sürede bitiremez*.

| Parametre | Değer | Nereden |
|---|---|---|
| Toplam hikâye süresi | **{{VAL:sim_hours}} simüle saat** (≈ {{VAL:sim_days}} oyun günü) | `tempo_cizelgesi.json` |
| Ortalama Perde aralığı | ≈ 3,8 sa (ilk Kısım daha sık: 0–3,5 sa; sonrası 3,5–4 sa) | V19 |
| Gündelik oyuncu (1 oturum/gün ≈ 25 dk) | **≈ {{VAL:days_p1}} gün** | V20 |
| Düzenli (2 oturum) / Hevesli (3 oturum) | ≈ {{VAL:days_p2}} / ≈ {{VAL:days_p3}} gün | V20 |
| Perde başına okuma | ort. **{{VAL:read_avg}} dk**, en uzun **{{VAL:read_max}} dk** | V21 |

{{GEN:tempo_perde}}

> **Okuma.** Tablo, “*Gün (1 oturum)*” sütununda her Perde’nin **kaçıncı günde** açıldığını gösterir (üste yuvarlanır; P63 ≈ 59,1 gün sonra → 60). **Hafta sonu oyuncusu** (2 gün × 3 oturum) ≈ 74 günde bitirir; **7/24 açık** oyuncu ≈ 10 günde — ve bu, “1 mevsim = 1 gerçek hafta” varsayımının *yalnız* bu kipte doğru olduğunu gösterir (§3.2).

### 12.2 Metin hacmi ve yazım bütçesi

{{GEN:sozcuk_butcesi}}

| Bileşen | Hacim | Not |
|---|---|---|
| **Ana hat** (63 Perde, 9 Kısım) | **{{VAL:words_main}} sözcük** (≈ 381 dk okuma) | Perde başına 650–1 200 sözcük, ortalama ≈ 876 [Ö bütçe] |
| **Yan görevler** (42) | ≈ **11–12 bin sözcük** | Örnek `q_uyku_sivas`: 272 sözcük × 42 [Ö tahmin] |
| **Mektuplar / mitler / UI** | ≈ 3–5 bin sözcük | 9 + 2 mektup, 3 mit, eşya/tarif/görev metinleri [Ö tahmin] |
| **Toplam** | **≈ 70 bin sözcük** | Araştırma Raporu §7.5’in ≈ 26 bin “asgari” / ≈ 63 bin “hedef” bütçesinden büyüktür; çünkü bu kitap yan görev ve mektup/mit metnini de sayar |

**Yazım iş yükü [Ö, varsayım].** Tek yazar, günde ≈ 1 200 *revize edilmiş* sözcükle: ana hat ≈ 46 çalışma günü; yan görevler ≈ 10 gün; mektup/mit/UI ≈ 4 gün → ≈ **60 gün**. İki yazarla ≈ 30 gün. Bunlar *kaba* tahminlerdir; benim yazma hızımı değil, **sizin ekibinizin** gerçek hızını ölçüp güncelleyin. **Önerilen sıra:** önce K1 (7 Perde ≈ 5 350 sözcük) → oyun içinde dene → sonra K2…K9 (§15 dikey dilim + §14.10).

### 12.3 Beceri kapıları (altı kilit) — hikâye *beklemez*

Altı Kapı’nın her biri bir **zanaat kilidi** ister (P04, P13, P21, P26, P33, P38). Soru: *beceri yetişmezse hikâye tıkanır mı?* V22 şunu doğrular: tek bir beceriyi **en iyi hızla** (tek beceriye odaklanarak) kapıya yetiştirmek ≤ 2 sa ve ≤ o ana dek geçen sürenin %25’i tutar. Gerçek oyuncu birden çok beceriyi paralel eğittiği için bu **iyimser bir alt sınırdır**; tablo bunu *tıkanıklık riski* değil, *ayar çubuğu* olarak okur.

{{GEN:beceri_kapilari}}

**Toplam beceri-kapısı yükü** ≈ **{{VAL:skill_gate_h}} sim. saat** = hikâye süresinin **%{{VAL:skill_gate_pct}}**’i. Yani hiçbir kilit hikâyeyi *durduracak* büyüklükte değildir; en pahalısı (P33, alchemy 28) 1,26 sa’tir.

**Güvenlik ağı [Ö].** (1) Her kilidin bir **D Ustalık yan görevi** vardır (`q_ustalik_*`): XP *ve* kilidin mantığı birlikte öğretilir; (2) beceri kilidi yetişmezse Perde, oyuncuya “**şu işe yarayan zanaat**” ipucunu Defter’de gösterir; (3) *çözülemezse* Perde **bekler** — ret/sonra semantiği (E-04), hikâye kilitlenmez.

**GDD ↔ kod uyumu.** GDD’deki 16 beceri koda tam girmemiştir (marangoz/duvarcılık, tılsım, avcılık-balıkçılık yok). Kitap bu yüzden **kodda var olan** becerilerle kapı kurar: P21’in kilidi *forestry* (GDD’de marangoz), P38’in kilidi *ahilik* (GDD’de tılsım/kadim ilimler). `alti_kapi.json` her ikisini de tutar (`skill_now` / `skill_gdd`); GDD becerileri kodlanırsa tek alan değişir (§14.2).

### 12.4 Hikâye ve idle oyun: bir günün 25 dakikası

Bir günlük oturum **tek Perde** + **idle oyun**dan oluşur. Modelin özü: *Perde’yi okumak oyuncunun oturumunun yaklaşık dörtte biridir; kalanı üretim, ticaret, yan görev ve yolculuktur.*

| Dilim | Süre (dk) | Ne yapılır |
|---|---|---|
| **Perde** | ≈ {{VAL:read_avg}} | 3 sahne okunur, 0–1 karar verilir |
| **Üretim/ticaret** | ≈ 10–12 | Zanaat kuyruğu, pazar, han kartı |
| **Yan görev/yolculuk** | ≈ 5–8 | NPC teklifi, teslim, kısa yolculuk |
| **Defter/ilişki** | ≈ 2–3 | Hediye, günlük, ipucu gözden geçirme |

Bu model, hikâyenin **idle oyunu bastırmadığını** (≈ %{{VAL:story_share}} oturum payı) ve yan görevlerin **ana yolu geciktirmediğini** (Perde kapısı zaman tabanlı olduğu için) gösterir. *Hevesli oyuncu* (3 oturum/gün) yan görevlerin çoğunu yapar; *gündelik oyuncu* ana yola odaklanır ve yan görevleri ertelese de **Muhakeme’de bedelini ödemez**, yalnız *daha az tanık* ile gelir (§11.3).

### 12.5 Ödüller ve ekonomi

Perde ödülleri iki kaynaktan oluşur: **kanon adımlar** ({{VAL:canon_akce_total}} akçe, **aynen korunur**) ve **yeni Perde’ler** (kalan ≈ 2 840 akçe; 46 Perde’ye bölünmüş, ortalama ≈ 62 akçelik küçük ödüller). Toplam ≈ **6 775 akçe** (+ 5 kanon yan görevden 1 220 akçe) ≈ 8 000 akçe — **236 simüle saatte ≈ 34 akçe/sa**. Kanon adımlar bu parayı oyuna *zaten* veriyor; kitabın eklediği *yeni* akçe yalnızca ≈ 2 840’tır ve asıl ödül **eşya, tarif, motif ve ilişkilerdir** (yan görevler §9). Bu miktarın oyun ekonomisine **oranı ölçülmemiştir** (aşağıdaki dürüstlük notuna bakın).

| Kısım | Hikâye akçesi | Yorum |
|---|---|---|
| K1 Zemheri | 715 | Tanıtım ve ilk zanaatlar |
| K2 Hıdırellez | 960 | Ankara pazarı |
| K3 Yayla Göçü | 890 | Karadeniz |
| K4 Bağ Bozumu | 1 020 | Akdeniz |
| K5 Ocak Geceleri | 1 160 | **Orta nokta** — en büyük ödül |
| K6 Kapalıçarşı | 480 | Kayıp kesiti: **bilerek düşük** |
| K7 Dönüş | 200 | **Yas**: ödül değil bağ |
| K8 Altı Kefil | 850 | Toplanma |
| K9 Büyük Muhakeme | 500 | Son (kanon *adım* ödülü 500 akçe; Ebedî Şifa Özü yalnız A seçeneğinin ayrı ödülüdür — N-8) |

> **Katman notu [P].** Bu tablo yalnız **Perde/adım** ödüllerini toplar. Kanonun *karar seçeneği* ödülleri bunlara **eklenir**: D01 180 / 320 / 200, D09 280 / 520 / 360, D14 700 / 1 000 / 700 akçe (seçilen yola göre toplam en az **1 160**, en çok **1 840** akçe; ayrıca özellik kazancı, eşya ve kalıcı bonus — §2.4.2 N-8, §14.8). Ekonomi benzetimi yapılmadığı için bu akçe katmanının dengesi ekibin LT-ekonomi testine bırakılmıştır.
>
> **Tasarım notu.** Ödül eğrisi *duygu eğrisini yansıtır*: K5 (orta nokta) zirve, K6–K7 (kayıp ve yas) dip. Oyuncu “*daha az kazandığı*” bölümlerin **hikâyenin en önemli** bölümleri olduğunu *hisseder*.
>
> **Dürüstlük:** Bu sayıları oyun içi ekonomi simülatörüyle **denemedim**; denge testi (§14.9, LT-ekonomi) ekibe düşer.

### 12.6 Eşya yükü ve yeni eşyalar (E-01 düzeltmesi)

Perde kapıları **tüketilen** eşyalar ister (börek, kekik, şerbet, çam odunu). Toplam yük:

{{GEN:esya_yuku}}

**Yeni eşyalar ve tarifler** (kodda *olmayan* 13 eşya, 4 tarif):

{{GEN:yeni_esyalar}}

> **E-01 yaması.** `item_tunc_kulce` kodda *tanımsızdır* (hiçbir tarif yok); kanon `st_13_ege_liman` bunu 3 adet ister → **ana zincir tıkanır**. Kitap `item_tunc_kulce` + `rec_tunc_kulce` (smithing 10: 2 tunç cevheri + 1 çam odunu, 40 XP, 5 sn) ekler. **Bu düzeltme olmadan 3 son erişilemez.**

> **Şema notu [P/Ö].** `eklenen_esyalar.json` ve `eklenen_tarifler.json` kanonun yükleyici alanlarıyla yazılmıştır — eşya: `id, nameKey, category, rarity, tier, baseValue, stackable, weight, nonTradable, tags, spriteId`; tarif: `id, nameKey, skill, requiredLevel, baseDurationSec, xpReward, inputs[{itemId,qty}], outputItemId, outputQty` (`ItemDef.fromJson` / `RecipeDef.fromJson`: zorunlu alan eksikse yükleme çöker) — ve **V35** bunu denetler. `baseValue`, süre ve XP değerleri **[Ö]**dür, dengelenmemiştir (ekonomi benzetimi yok); 13 yeni eşya için `ico_*` simgeleri çizilmelidir (yoksa yer tutucu simge). **Bilinen pürüz:** `rec_kapi_kilimi` bir *Büyük Heybe* tüketir (kanonda tiftik/yün hammaddesi yok); isterseniz yeni bir *tiftik* hammaddesi ekleyip tarifi ona bağlayın (+1 eşya, +1 toplama etiketi).

### 12.7 Hız kalibrasyonu (tek sabit)

Tüm süreler **`simSpeed = 1×`** (üretim varsayımı) ile hesaplanmıştır. Derleme varsayılanı 4× ise [P, A-01] aynı 25 dakika ≈ 1,67 simüle saat canlı + 3,6 sa çevrimdışı ≈ **5,3 sa/gün** verir (hikâye ≈ 45 gün). Bu *tek sabit*tir: `tempo_cizelgesi.json` içindeki `h_per_day` değerlerini güncellemek yeter; Perde “Boşluk” değerleri **simüle saat** olduğundan değişmez.
