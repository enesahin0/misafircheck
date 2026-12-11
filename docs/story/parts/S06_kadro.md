<a id="s6"></a>
## 6. Kadro, yaylar ve ses kartları

> **İlke.** Kanon kimlikleri (15 NPC) **korunur**; yalnız kadroya {{VAL:npc_new}} yeni karakter eklenir. Karakterler “kutsal bilge/kusursuz kahraman” değil, *borcu olan, geçmişinden kaçan, kusurlu* insanlardır (DUNYA-HIKAYE §0 [P]). Kimse **aksan** üzerinden değil, **iş, borç ve bakış** üzerinden karakterize edilir.

### 6.1 Oyuncu — Gezgin

| Köken [P] | Murad’la bağı [Ö] (P01 giriş varyantı; ayrıca P02, P19, P26, P43, P44, P63) | Başlangıç becerisi [P] |
|---|---|---|
| **Demirci Çırağı** | Murad senin *ustandı*; pirinç kapağı o dövdü, çekiç izini tanırsın | smithing +50 XP, 4 demir cevheri |
| **Genç Kervancı** | Murad ilk kervan ruhsatının *kefiliydi*; kefilin “öldüğü” gün ruhsatın da askıya düştü | caravan +50 XP, +120 altın |
| **Gezgin Şifacı** | Murad otlarını hep *sen sattın*; kekik kokusunu ve el yazısını bilirsin | herbalism +50 XP, 5 börek |

- **Ad, cinsiyet, göz rengi** oyuncuya aittir; metin *ad-bağımsız* yazılır (hitaplar “evlat” — Hagop; “yolcu” — Mahmut; “usta” — Süleyman…).
- **Yay:** Yalan “*Kimseye güvenmeyen zarar görmez*” → Hakikat “*bedelini bilerek güvenmek*”. Oyuncunun dört **özelliği** (Merhamet, Kurnazlık, Yiğitlik, Hikmet; başlangıç 10) hem seçenekleri açar (§17.2) hem son seçimin **güçlü/kırılgan** biçimini belirler (§11.2).
- **Evlilik** (kod [P]): yalnız karşı cinsiyet + `marriageable` + ilişki ≥ 90 + mülk `unlocksMarriage`. Hikâye bu kuralı **bozmaz** (§10, açık soru §19.2).

### 6.2 Kadro tablosu ({{VAL:npc_total}} kişi)

{{GEN:kadro}}

> **Okuma:** *Düğüm* sütunu hikâyenin sahnelediği düğümdür; kanon `npcs.json` değerinden farklı olanlar için §6.5’te **presence override** tablosu vardır.

### 6.3 Yaylar ve ses kartları

*Format: **Yay** = Yalan → İhtiyaç/Hakikat; **Ses** = nasıl konuşur; **Üç satır** = gündüz, gece, kış (NPC `dayLine`/`nightLine`/`winterLine` alanlarına girer).*

{{GEN:ses_kartlari}}

**Ses kuralları (özet; ayrıntı §17.1; kartlar ve ses imzası §6.8–§6.16):**
- Hagop **soruyu soruyla** yanıtlar, **bedeli açıkça** söyler; Mahmut “usulen” der; Zümrüt çoğul (“biz”) konuşur ve *asla ses yükseltmez*; Rüstem her cümleye bir *fiyat* ekler; Kerem **yalan söylerken ayrıntıyı çoğaltır** (oyuncunun *adil ipucu*, P41); Murad *yüz yüzeyken sözcük bulamaz* ama mektupta kıvraktır.
- **Yabancı karakterler (Matteo, Eleni, Hagop, Kirkor):** aksanla değil, **iş/borç/bakış** ile ayrılır; Venedikli “kâğıt-defter”, Rum “güverte-meltem”, Ermeni “han-börek-sayım” sözcüklerini kullanır, **klişe değil işlevsel** olarak.

### 6.4 Uyuyanlar — hikâyenin görünmez kadrosu

Uyuyanlar *konuşmaz* ama hikâyeyi taşırlar: her biri bir **yatak numarası**, bir **ad** ve bir **bedel**dir (Kanun 5 — ak damga).

| Uyuyan | Kim için / nerede | Hangi ahit | Perde’ler |
|---|---|---|---|
| **Zehra** | Murad’ın karısı, Defne’nin teyzesi; Göreme yeraltında, Murad’ın yanında | Kara Kış ambar ahdi (süresiz) | P44–P46 (sahnede); kaderi P62 sonlarında belirlenir (§11.1) |
| **Nare** | Zümrüt’ün kızı (17); Konsey’in gizli odası | Kara Kış ambar ahdi | P39 (ilk ima), R7 (P46), P61 |
| **Hümeyra** | Kerem’in kız kardeşi; Efes Büyük Koğuş, yatak 114 | Borç/yatak bedeli ahdi | P36 (ilk ima), R9 (P41) |
| **Hasan** | Zeytinci Ayşe’nin kocası; Efes (3 yıldır) | Borç ahdi | P31, P32, P54 |
| **Kostas** | Eleni’nin tayfası; Efes | Borç ahdi (Eleni yatak bedelini öder) | P30, P32, P54 |
| **Selma’nın babası** | Ankara; “alt koğuş” riski | Yatak bedeli | P8–P13 (Selma yan yayı), P58, P60 |
| **Sedef** | Sivas Şifaiyesi; annesi **Hatice** kapıda bekler | “Aile kefili” (mum mührü, *zorlu rıza*) | P3, P6, P58, `q_uyku_sivas` |
| **İsmail** | Samsun balıkçısı; oğlu **Cemil** feneri yakmaya devam eder | Hacı Bekir sözleşmesi (yatak bedeli maddesi) | P18, P58 (Cemil: P60’ta tanık) |

> Sekiz uyuyan **bilerek** yalnız sekizdir: Muhakeme’de (§11.3) *tanık* olarak 17 kişi çağrılır, ama oyuncu hepsini tanımaz; uyuyanlar, “ölçekleme”nin yüzünü gösteren **isimli** örneklerdir. Her uyuyanın bir **geri dönüşü** de vardır; sonlara göre uyanış biçimi şöyledir (ayrıntı §11.1): **A** bir mevsimde kademeli · **B** ahit sahipleri uyanır, **Zehra yönetilen uykuda kalır** · **C/C2** hepsi hemen · **D** bir yılda, kimse zorlanmadan.

### 6.5 Presence override ve kimlik uyumsuzlukları [P]

{{GEN:presence_tablosu}}

**Okuma.** Yoldaşlar (Defne, Matteo, Zeynep, Kerem) hikâye boyunca oyuncuyla **seyahat eder**; bu yüzden sahnelendikleri düğüm kanondaki “ev” düğümlerinden farklıdır. Bu bir hata değil, tasarımdır — ama motorun han kartı mantığı (NPC’yi bölge/düğüm alanından gösterir) bunu bilmez. Gerçek **çelişkiler** yalnızca ev düğümü *olmayan* ya da kendi içinde tutarsız kayıtlardır (Mehmet, Eleni, Defne).

**Çözüm [Ö] — üç katman:**
1. **Kimlik:** `npc_kervanci_mehmet` ve `npc_kaptan_eleni` **hiçbir yerde kullanılmaz**; kitabın tüm verisinde `npc_mehmet` / `npc_eleni` geçer (kanon `st_*` adımlarının göçü §14.8).
2. **Veri düzeltmesi:** `npcs.json`’a eksik `regionId` eklenir (Mehmet → `ic_anadolu` ve düğümü `node_ankara`, ya da `nodes.json`’a `node_kayseri` eklenir; Eleni → `ege`, düğümü `node_aydin`); Defne’nin `node_goreme` (ic_anadolu) ile `regionId: sivas` çelişkisi `ic_anadolu`’ya çevrilir ve Sivas’taki Gökçepınar sahneleri 3. katmanla çözülür.
3. **Perde *presence* geçersiz kılma:** Perde etkinken o Perde’nin `nodeId`/`regionId` alanı sahnenin yerini, `npcs` alanı o yerde bulunan kişileri tanımlar; han kartı ve yolculuk bu geçici kayda bakar. Perde bitince NPC kendi evine döner. Böylece kanon NPC kayıtlarına *dokunmadan* seyahat eden yoldaşlar mümkün olur (iş paketi §14.10 WP-3).

### 6.6 İlişki ağı (kim kime bağlı)

| Bağ | Kim — kim | Hikâyede |
|---|---|---|
| **Altın Kervan (−40)** | Murad · Hagop · Karakaş · Boz Ömer · Aldo Conti | Hagop Kefil I; Karakaş ve Ömer *karşı kamplarda* (R2, P59); Aldo’nun oğlu Matteo |
| **Aile** | Zehra (uyuyor) – Defne (yeğeni) – Selin (Defne’nin kuzeni) | Defne Murad’a bakar; Selin Rüstem’in rakibi |
| **Anne–çocuk** | Zümrüt – Nare (uyuyor); Hatice – Sedef (uyuyor) | İki anne, iki tavır: *ahdi sürdür* ↔ *kapıda bekle* |
| **Kardeş** | Kerem – Hümeyra (uyuyor) | “Gölge” bu bağ yüzünden doğar |
| **Ustalık** | Murad → Zeynep (eski çırağı), oyuncu (köken varyantı) | Mektup taşıyıcıları |
| **Han ağı** | Hagop – Kirkor (kuzen); Belkıs – Yörük Ali – Selin | Üç Gün Kanunu’nun yaşayan örnekleri |
| **Düzen kolları** | Mahmut (ruhsat) · Rıfat (ölçü) · Bekir (borç) · Rüstem (sigorta) · Nusret (huzur) · Zümrüt (iyi niyet) · Karakaş (düzen) | R4 (P24): tek gövde |
