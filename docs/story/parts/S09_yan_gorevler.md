<a id="s9"></a>
## 9. Yan görev ağı (42 görev, 8 tip)

> **İstenen:** “*yan görevlerle bağlantılı yahut bazen değil*”. Bu bölüm tam olarak bunu kurar: yan görevlerin bir kısmı ana hikâyenin *tanıkları ve bedelleridir* (bağlı), bir kısmı onu *zenginleştirir* (çevrel), bir kısmı *yalnızca dünyayı yaşatır* (serbest). **Hiçbir yan görev ana hikâyeyi kilitlemez.** Ama bazıları bir *sonu* “güçlü”leştirir ya da Muhakeme’de bir *tanık* olur — yani oyuncu yan görevleri yaparak hikâyeyi *daha fazla kazanır*, yapmayarak *daha az kazanır*, ama asla *kaybetmez*.

### 9.1 Üç bağlılık düzeyi

| Düzey | Tipler | Ana hikâyeyle ilişkisi | Doğrulama |
|---|---|---|---|
| **Bağlı** | A Kefalet · B Uyku · C Yankı · E Gönül · F Köprü | Bir Perde’nin *okuduğu* bayrağı üretir (oy, tanık, ak damga, sahte parça, ilişki bayrağı); sonda ya da Muhakeme’de **geri döner** | V06, V28, V29 |
| **Çevrel** | D Ustalık · K Kanon | Ana hikâyeye dokunur (eşya, beceri, ipucu) ama onu *gerektirmez*; zanaat yolculuğunu hikâyeye dikiş atar | V28 |
| **Serbest** | G Sıcak | Hikâyeden bağımsızdır; **bilinçli** olarak bağsızdır: gerilimi düşürür, dünyayı yaşatır | V29’dan muaf |

**Neden üç düzey?** (1) *Her şeyi bağlarsan* yan görev “ana görevin parçası” olur ve oyuncu seçme özgürlüğünü kaybeder. (2) *Hiçbirini bağlamazsan* yan görev “oyalayıcı” olur ve hikâyenin tanıkları kaybolur. (3) Üç düzey, oyuncuya **“bu görev önemli mi?”** sorusunun cevabını *dürüstçe* verir: önemli olanlar *Defter’de* ana Perde’ye bağlı gösterilir (§14.4 “Bağlı” rozeti), serbest olanlar gösterilmez.

### 9.2 Sekiz tip

{{GEN:yan_gorev_ozet}}

| Tip | İşlevi | Bayrak/ödül mantığı | Muhakeme/son ilişkisi |
|---|---|---|---|
| **K Kanon** (5) | Projede *zaten var*; kitap onları hikâyeye **bağlar** (ödüller aynen [P]) | `sq_*` kimlikleri korunur; ödül akçe/eşya/özellik aynen | İkisi Muhakeme tanığıdır (Selma, düğün konukları) |
| **A Kefalet** (6) | *Kefil’in güvenini kazan*; her Kefil için bir görev | Tamamlanınca `flag_qk_<bölge>` | **Oy şartı:** `flag_oy_<bölge>` ancak `flag_qk_<bölge>` varsa verilir; iki *ihanet* istisnası: Bekir’in defterini Rüstem’e **satmak** Samsun oyunu, Şahmaran Muhafızı’nı **öldürmek** Mersin oyunu kaybettirir |
| **B Uyku** (5) | Uyuyanın yakınları; “hastalık yalanı”nı kişiselleştirir | `flag_tanik_*` (Muhakeme tanığı) | Her biri W’ye **+1** katar; Nare’nin odası P61 sahnesini de güçlendirir (§11.3) |
| **C Yankı** (8) | *Kalıcı kararın sonrası* (D01, D04, D06, D09) | `flag_yanki_*` / `flag_delil_*` | Kararın *bedelini* sürdürür: kopru→Ahi ilişkisi, anlaşma→Rüstem’in dikkati, kılıç→Karakaş’ın avı |
| **D Ustalık** (6) | Zanaat ustalık zinciri; **Karum hafızası** (kitabın tarihî tonu) | `flag_ustalik_*` | Kapı kilitlerinin *mantığını* öğretir; Murad’ın çorbası tarifi (P47, P56) buradan gelir |
| **E Gönül** (6) | Yoldaş/ilişki kolu (§10) | `flag_gonul_*` | Evlilik adaylığı yolu; Defne’nin ve Matteo’nun P45/P37 sahneleri |
| **F Köprü** (2) | *Eşya ya da yadigâr* ana hikâyeyi yan göreve bağlar | `flag_sahte_parca_hazir`, `flag_yuzuk_teslim` | **Sahte parça** (P42’de D11 “sahte” seçeneğini açar) |
| **G Sıcak** (4) | Gerilim düşürür: keçi, incir, boya, hamsi | Bayrak yok; tarif/yiyecek ödülü | Yok (bilinçli) |

> **Tasarım hesabı.** 42 yan görev / 63 Perde ≈ Perde başına **0,67 görev**; ilk Kısım’da (K1) 8 teklif, sonrasında Kısım başına 4–7 teklif açılır (aşağıdaki tablo). Görevler NPC *teklifiyle* gelir ve oyuncu kabul etmedikçe günlüğe girmez; **günlük sınırı [Ö]: aynı anda en fazla 8 kabul edilmiş yan görev** (5 kanon görev dâhil). Reddedilen/ertelenen görev **kaybolmaz**; NPC bir sonraki ziyarette yeniden teklif eder (E-04: “sonra” gerçekten bekler). Yan görevler **isteğe bağlıdır**: günlük 25 dk’lık oyuncu ana yola odaklanır, **hevesli** (günde 3 oturum) oyuncu çoğunu yapar (§12.4).

### 9.3 Yan görev modeli (E-05’in çözümü)

**Sorun [P]:** Kodda görev modeli *yalnız “getir”* (eşya ver → ödül). DUNYA-HIKAYE §5 ise **altı canlı görev tipi** vaat eder; kodlanamadığı için bu altı tip bugün oyunda yoktur (E-05).

**Eşleme [Ö]:** Kitabın sekiz tipi, DUNYA-HIKAYE’nin altı tipini şöyle karşılar:

| DUNYA-HIKAYE §5 tipi | Kitaptaki karşılığı | Kodlama (`requirement`) |
|---|---|---|
| 1 Araştırma ve soruşturma | **B Uyku** (tanık toplama), **A Kefalet** (Ahi’nin üç sorusu) | `talk_npc` zinciri + `give_item_to_npc` |
| 2 Kalıcı karar görevleri | **C Yankı** (D01, D04, D06, D09 sonrası) | `flag` koşullu açılış; `permanent_choice` türü VERI-SEMALARI §7’de tanımlıdır (kodda uygulanmamış) |
| 3 Eşya-tetiklemeli sürpriz | **F Köprü** (Çatlak Mühür Yüzüğü, sahte parça) | `item_triggered` (VERI-SEMALARI §7’de tanımlı; kodda uygulanmamış) |
| 4 Yolculuk ve emanet (belirli gün içinde) | **A Kefalet** (Fener Yağı), **B Uyku** (Kaya Kardeşin Yaylası) | `travel_to` + yeni **`wait_days`** (n simüle gün) |
| 5 Zanaat ustalık imtihanları | **D Ustalık** | `give_item_to_npc` (+ `minSkill` ön koşulu) |
| 6 İlişki ve düğün görevleri | **E Gönül** | `talk_npc` + ilişki eşiği (30/60/90) |

**K Kanon** görevleri DUNYA-HIKAYE’nin “teslim” (getir) görevleridir: kodda zaten vardır ve **olduğu gibi korunur**; kitap onları yalnızca hikâyeye *bağlar*.

**Gerekli motor işi (§14.2.4):** kodda yalnız “getir” modeli olduğundan, **önce VERI-SEMALARI §7’deki aşamalı görev motoru uygulanmalıdır** (aşamalar, `requirement` türleri, `setWorldFlags`); kitabın o şemaya eklediği alanlar ise **yalnız dört tanedir**: (1) `type: "npc_offered"` — görev NPC diyaloğunda teklif edilir; (2) `prerequisites.storyPerde` — hangi Perde’den sonra açıldığı; (3) `prerequisites.minRelationship` / `minSkill` / `requiresFlags[]` — hâlihazırda diyalog koşullarında olan ölçütlerin görev öncülüne taşınması; (4) `requirement.type: "wait_days"` — yalnız iki görevde kullanılır (`q_kefalet_aydin`, `q_uyku_mersin`).

**Örnek (dikey dilim, `data/quests_vs.json`):** `q_uyku_sivas` — Defne’yle konuş, sonra 2 şifa iksiri + Hatice ile diyalog → `flag_tanik_sedef` + `reputation npc_hatice +20` + `alignment wisdom +8`. İki diyalog (`dlg_q_uyku_sivas_defne` 101 sözcük, `dlg_q_uyku_sivas_hatice` 171 sözcük) toplam ≈ **272 sözcüktür**; bu, 42 görev için ≈ **11–12 bin sözcüklük** bir yan görev metin bütçesi demektir (42 × 272 ≈ 11,4 bin; [Ö tahmin], §12.2).

#### Yan görev tekliflerinin Kısımlara dağılımı

{{GEN:yan_gorev_kisim}}

### 9.4 Tüm yan görevler (42)

*Alanlar: kimlik · tip · başlık · veren NPC · bölge · hangi Perde’de açılır · bağlı ana Perde’ler · özet · ödül. (Ödüller 5 kanon görevde [P], yeni 37’sinde [Ö].)*

{{GEN:yan_gorevler}}

### 9.5 Yan görev yazım kuralları

1. **Her yan görev ≥1 duyusal ayrıntıyla başlar** (koku, ses, tat): “*Kekik kokusu Sedef’in annesinin elindedir*”.
2. **Her yan görev bir *isim* taşır:** “Selma’nın babası”, “Sedef’in annesi”, “Cemil”, “Hasan”. Soyut “bir hasta” yazılmaz (§17.1).
3. **Yan görev ana Perde’yi *tekrar anlatmaz*;** ana Perde’nin görmediği bir *yüz* gösterir (Hagop’un borcu, Belkıs’ın sırrı, Eleni’nin feneri).
4. **Yan görevin bedeli ana kararla *aynı dilde* olmalı:** ak damga, akçe, vakit (simüle gün), sır. (Görev ödülleri ekonomiyle uyumludur; kanon 5 görevde değişmez.)
5. **Ödül *asla yalnız ödül* değildir:** her yan görev oyuncuya **bir şey bırakır**: tarif (Murad’ın çorbası), motif (Altı Motif), tılsım (Gölge Mühür), kanıt (Gülek defter kopyası), ya da yüz (Cemil’in feneri).
6. **Günlük sınırı:** aynı anda ≤8 *kabul edilmiş* yan görev; fazlası teklif olarak bekler (aşırı yük koruması).
