<a id="s1"></a>
## 1. Yönetici özeti — hikâye şu an nasıl, ne öneriyorum?

### 1.1 “Şu an bu projenin hikâyesini nasıl görüyorsun?” — kısa cevap

**İyi bir kanca ve iskelet var; ama hikâye henüz bir hikâye değil, bir *bölge açma görev zinciri*.** [P]

| Elimizde olan [P] | Ne anlama geliyor |
|---|---|
| Başlık *“Kervanın Gölgesi: Altı Şehir, Bir Mühür”*, kırık pirinç pusula kapağı ve not: *“Altı şehir, bir mühür. Kimseye güvenme. Pusula dönmeye başladığında yola çık.”* | **Çok güçlü bir kanca** — dokunulmayacak; kitap bu cümleyi *tamamlar* (§5.5) |
| 6 bölüm, **16 adım** (`st_1…st_16`), her bölüm bir bölgeyi açıyor; toplam ödül **{{VAL:canon_akce_total}} akçe** | Hikâye = ilerleme kapısı; iyi fikir, ama kapı ucuz (E-08) |
| **3 kalıcı karar** (Bozkır Geçidi, Galata Loncası, Kadim Mühür) → 3 son | Kararlar *pasif bonus menüsü* (E-03); son = istatistik seçimi |
| Büyük sürpriz: **Murad ölmemiş, kendi ölümünü sahnelemiş** | Doğru yönde, ama *neden* tek cümle ve finalde; mantık kurulmamış |
| Ana diyalog ≈ **770 sözcük**; tasarım belgesi (~1.300) oyundan zengin | Karakter sesi/ilişki dokusu taşıyacak hacim yok (E-06) |

**Asıl eksikler (özet; ayrıntı §2):**

1. **Tema/ahlâkî argüman yok.** Düşman “Kızıl Mühür Konseyi” *tekel isteyen gizli örgüt* — oyuncuyu düşündürecek bir **soru** taşımıyor.
2. **Mantık boşlukları.** Mühür parçaları ne yapar, neden altı, neden hanlarda, Murad neden kaçtı, Konsey’i güçlü kılan nedir — hiçbiri kurallı bir sisteme bağlı değil.
3. **Süre.** Hikâye *yolculuğa* bağlı: E-01 düzelse bile ilk **1–3 günde** biter (E-08). Senin hedefin ise **≈ 2 ay (günde 20–30 dk)** veya **200–300 saat**.
4. **Yan görevlerle bağ yok.** 5 kanon yan görev “getir-götür”; ana hikâye onlara hiç bakmıyor.
5. **Teknik tuzaklar:** **soft-lock** (`item_tunc_kulce` tanımsız, E-01), hikâye ilerlemesi liste *indeksi* (E-07), **iki NPC kimliği tutarsız** (N-1: `npc_kervanci_mehmet`/`npc_kaptan_eleni` ≠ `npc_mehmet`/`npc_eleni`).

### 1.2 Önerim: “Kervanın Gölgesi”ni baştan sona kurmak

> **Logline [Ö].** *Üç yıl önce ölmüş sanılan usta Murad’ın pusulası yeniden dönünce, bir zanaatkâr altı şehirde altı **Kefil**’in güvenini bedelini göstererek kazanmak zorunda kalır; çünkü yüz binlerce insanı uyutan eski bir **ahdi** kimse bitiremez, ve onu “sigortaya” çeviren bir düzen güveni satıyordur.*

- **Tema [Ö]:** *Güven garanti edilemez; yalnız **bedeli paylaşılarak** verilebilir. Güveni sigortalayan ya da tekele alan düzen güveni öldürür.*
- **Oyuncu yalanı:** “Kimseye güvenmeyen kimseden zarar görmez.” **Hakikat:** “Güven garanti edilemez; bedelini bilerek verilir.” Pusula kapağındaki söz bu yüzden iki parçalıdır: **“Kimseye güvenme — bedelini bilmeden.”** (ikinci yarı P46’da ortaya çıkar).
- **Kurallı büyü:** *Mühür Kanunları* (5 kural, §5.3): Rıza, Kefil, Karşılıklılık, Süre, Bedel görünürlüğü. Kefil, ahit bozulursa **uyur** — yani “uyku hastalığı” bir salgın değil, *bozulan ahitlerin faturası*.
- **Düşman:** *Kızıl Mühür Konseyi* kötü niyetli değil, **iyi niyetle başlayıp ölçeklenen bir düzen**dir; kurucusu Zümrüt’ün **çizim hatası** (“bütün aç doyana dek” = *süresiz*) yüzünden kızı Nare’yle birlikte altı kefil 24 yıldır uyur. Düşman, bir kişinin kötülüğü değil, **hatayı kabul edememek ve onu işe çevirmek**tir.
- **Yapı:** **9 Kısım × 7 Perde = {{VAL:perde}} Perde**; her Kısım bir bölge + bir mevsim + bir şenlik; 6 **Kapı** (zanaat sınavı + Kefil + Parça), ortada **Büyük Koğuş** (P32), dipte **Rehine** (P42), dönüşte **Murad** (P44), sonda **Büyük Muhakeme** (P57–P62).
- **Sonlar:** A *Altı Ahit* · B *Altın Kervan* · C *Uyuyan Bekçi* (C2 *Murad’ın Fedası*) · **D (gizli) *Üç Gün Kanunu***; her biri **görünür bir bedel** taşır.

### 1.3 Sayılarla kitap

| Ölçü | Değer | Not |
|---|---|---|
| Kısım / Perde | **{{VAL:kisim}} / {{VAL:perde}}** | 9 × 7 |
| Ana hikâye sözcük bütçesi | **{{VAL:words_main}}** | hedef; ≈ 6,0 dk/Perde okuma |
| Hikâye süresi (simüle) | **{{VAL:sim_hours}} saat** | 200–300 sa aralığında [P: hedefin kendisi] |
| Gündelik oyuncu (günde 1 oturum, 25 dk) | **≈ {{VAL:days_p1}} gün** | N-2: ≈ 4,0 simüle sa/gün |
| Düzenli (2 oturum) / Hevesli (3 oturum) | ≈ {{VAL:days_p2}} / ≈ {{VAL:days_p3}} gün | |
| Kalıcı karar | **{{VAL:decisions}}** (3 kanon) | 15 karar anahtarı |
| İfşa / ipucu / tohum | **{{VAL:reveals}} / {{VAL:clues}} / {{VAL:seeds}}** | her ifşa için ≥ 3 ipucu, ≥ 2 kip |
| Yan görev | **{{VAL:side}}** | 5 kanon + 37 yeni; 8 tip |
| Bayrak | **{{VAL:flags}}** | hepsi bir yerde set ve okunuyor |
| Mektup / sahte mektup / masal | **{{VAL:letters_L}} / {{VAL:letters_F}} / {{VAL:myths}}** | taşıyıcı mantığı §13 |
| Yeni NPC / eşya / tarif | **{{VAL:npc_new}} / {{VAL:items_new}} / {{VAL:recipes_new}}** | kanon kimlikleri korunur |
| Beceri kapısı yükü | **≈ {{VAL:skill_gate_h}} sim. saat** (%{{VAL:skill_gate_pct}}) | zanaat kapısı hikâyeyi *bekletmez*, çeşnilendirir |
| Dikey dilim (tam diyalog) | **{{VAL:dlg_nodes}} düğüm, ≈ {{VAL:dlg_words}} sözcük** | P1–P3 + bir yan görevin iki diyaloğu; {{VAL:checks_dialogue}} denetim yeşil |
| Ana diyaloglar P04–P63 (**taslak**) | **{{VAL:ana_nodes}} düğüm, ≈ {{VAL:ana_words}} sözcük** | {{VAL:ana_dlgs}} diyalog, {{VAL:ana_choices}} seçenek; {{VAL:checks_ana}} betik denetimi yeşil — **hiçbir insan okumadı** (§15, §20) |
| Karakter Kitabı | **{{VAL:kk_cards}} kart · {{VAL:kk_dyads}} düet · {{VAL:kk_channels}} kanal · {{VAL:kk_scenes}} sahne kartı** | {{VAL:kk_modes}} diyalog kipi; {{VAL:kk_checks}} denetim yeşil (§6.7–§6.18) |

> **Önemli not (süre):** “200–300 saat” bu oyunda **simüle oyun saatidir**, duvar saati değil (N-2, §3). Takvim, ekran kapalıyken *çevrimdışı ilerleme* (≤ 6 sa × 0,60 hız) ile akar; günde 25 dakikalık bir oturum yaklaşık **4 simüle saat** getirir. Bu yüzden hikâye **takvim mevsimine değil, Perde sayacına ve “son Perde’den beri geçen simüle saat” kapısına** bağlanır (§3.5).

### 1.4 Bu kitabın verdiği beş büyük tasarım kararı

1. **Hikâye bir kapı değil, ödüldür.** İdle döngüsü hikâyeyi beklemez; oyuncu sahneyi “alır”. Perde’ler *Perde sayacı + simüle saat boşluğu* ile açılır (§3.5, §12).
2. **Tek mantık, çok yüzey.** Her olay beş kuraldan (Mühür Kanunları) türer; yan görev, düşman, tılsım, son aynı kuralları paylaşır (§5.3, §13).
3. **Adil gizem.** 12 ifşanın her biri ≥ 3 ipucu, ≥ 2 farklı kip (nesne/belge/diyalog/gözlem/duyusal/yer) ile hazırlanır (*Three Clue Rule*, §8.5); tohum defteri ({{VAL:seeds}}) her ayrıntının karşılığını garanti eder (§8.4).
4. **Seçimin bedeli görünür.** “Ak damga” hem büyü kuralı hem arayüz dilidir: oyuncu *bedeli göstererek* seçer; bedeli gizleyen seçim hikâyede cezalanır (§5.3, §17.6).
5. **Kanon korunur, genişler.** 16 kanon adım → 17 Perde (adım ve seçenek ödülleri birebir, validator V14–V16 ve V34); 3 kanon karar korunur (D01, D09, D14); 4. gizli son ve 12 yeni karar eklenir (§8.1, §14.8).

### 1.5 Senden beklenen kararlar (öncelik sırasıyla)

| # | Karar | Önerim | Neden |
|---|---|---|---|
| 1 | **Hikâye kapı modu:** Perde sayacı + sim-saat (öneri) mi, takvim mevsimi mi? | **Perde + sim-saat**; isteğe bağlı *Mevsim Senkronu* modu | Takvim sim. saniyedir; günde 25 dk’da mevsim ≈ 8 günde bir değişir (§3.3) |
| 2 | **★ çelişkisi (E-09):** sonlar +10★ veriyor; GDD “★ başka yolla kazanılmaz” | Sonlardan ★ çıkar; **“Miras Mührü”** unvanı + ilk Miras’ta küçük ★ bonusu | GDD kırmızı çizgisi korunur (§19.1) |
| 3 | **Romantik kapsam:** 8 mi 12 mi evlilik adayı, aynı cinsiyet? | Hikâyede **6 yoldaşın yayı** (3 K / 3 E); evlilik kodu şimdilik karşı cinsiyet | 36 sahne ≈ 9–11 bin sözcük (§10) |
| 4 | **Bölge sayısı:** 6 (veri) mı 7 (DUNYA-HIKAYE) mi? | Ana hikâye **6**; 7. bölge = **Yedinci Kapı** devam kancası (DLC) | Hikâye “Altı Şehir” (§18) |
| 5 | **Hızır:** konuşmayan cameo (öneri) mi, tam karakter mi? | **Konuşmayan, 4 iz** | “Kurtarıcı” klişesinden kaçınır (§11.4) |
| 6 | **Özellik modeli:** 3 eksen (alignment) mi 4 özellik (+Hikmet) mi? | **4**; VERI-SEMALARI’na `wisdom` ekle | Kod 4 özellik tutuyor (E-02, §14.4) |

Tüm açık sorular ve riskler: **§19**.

### 1.6 İlk hafta (özet — ayrıntı §14.10)

1. **E-01’i kapat** (`item_tunc_kulce` + `rec_tunc_kulce`) ve “sıfırdan başla → bitir” testini kur (Araştırma Raporu T28).
2. **Kimlik uyumsuzluklarını düzelt** (N-1: `npc_mehmet`/`npc_eleni` + bölge/düğüm).
3. **Hikâye ilerlemesini kimliğe taşı** (E-07): `completedPerdeIds` + `activePerdeId`; `st_*` → `sp_*` göçü (§14.8).
4. **Veri paketini içe al**: `perde_catalog.json`, sözlükler, `tr_story.json`.
5. **Dikey dilimi çalıştır**: P1–P3 (`dialogues_vs.json`) — oyun içinde ilk 12 dakikayı oynat.
6. P04–P63 diyalogları **taslak olarak yazıldı** (`dialogues_ana.json`; okunabilir döküm: `diyaloglar/`). **Önce bir insan okusun** (ses, ton, sızıntı, tutarlılık); yan görevlerin kalanını **§17 ses rehberi** ve §7 kartlarıyla yazdır; her Kısım sonunda lint (§14.9).
