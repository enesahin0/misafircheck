<a id="s7"></a>
## 7. Ana senaryo — 9 Kısım, 63 Perde

> **Bu bölüm kitabın omurgasıdır.** Her Perde bir *oynanabilir hikâye birimidir*: 3 sahne + 1 kanca + varsa 1 karar; okuma ≈ 5–6 dk, oyun içi eylemi (zanaat, yolculuk, görev) ile birlikte tek bir oturuma sığar. Kartların her satırı **veridir** (`data/perde_catalog.json`); burada okunabilir biçimde dökülmüştür. Aşağıdaki kartların *her biri* doğrulayıcı tarafından denetlenir (§14.9: V01–V{{VAL:checks_story}}).

### 7.0 Kartı nasıl okursun?

| Satır | Anlamı | Kodda karşılığı |
|---|---|---|
| **Yer / Kişiler** | Sahnenin geçtiği düğüm; sahnede konuşan/bulunan NPC’ler | `nodeId`, `regionId`, `npcs[]` |
| **Tür / vuruş** | Sahne, karar, bulmaca, zanaat, keşif, festival, yüzleşme… + yapı vuruşu (Çağrı, Eşik, Orta nokta, Her şey kaybedildi…) | `kind`, `beat` |
| **Süre** | Önceki Perde’den *en az* kaç **simüle saat** sonra açılır (kapı) ve kümülatif toplam; ortalama okuma süresi | `gate.afterSimHours`, `readMinutes` |
| **Özet (`>`)** | Oyuncuya Defter’de görünen kısa özet (≤62 sözcük) | `story.<perde>.sum` |
| **Sahneler** | Üç sahnenin tek cümlelik dökümü | `sceneN` |
| **Oyuncu öğrenir / Kanca** | Bilgi (≤140 krk) + sonraki Perde’ye bağlayan çengel | `info`, `hook` |
| **Karar** | Kalıcı ya da yankılı seçim (§8.1) | `decisionId` |
| **Bayrak (set)** | Bu Perde’nin ürettiği dünya bayrakları (§8.6) | `setsFlags[]` |
| **İpucu / Tohum / Meyve** | Üç İpucu Kuralı ve foreshadow defteri (§8.4–8.5) | `clues`, `plants`, `payoffs` |
| **Yan görev bağı** | Bu Perde’nin kapısını açtığı ya da kapattığı yan görev | `sideQuests[]` |
| **Kapı (mekanik)** | Perde’yi ilerletmek için gereken *oyun* eylemi: eşya, beceri, savaş | `gate.needs` |
| **Açılır** | Bu Perde ile açılan bölge/düğüm | `unlocks` |
| **Ödül / Verilen eşya / Mektup** | Akçe, eşya, mektup kimliği (L1–L9 / F1–F2) | `reward`, `giveItems`, `letter` |
| **Ton seçenekleri** | Sahne içi *diyalog* seçeneklerinin hangi özelliği çağırdığı (Merhamet / Kurnazlık / Yiğitlik / Hikmet). *Kararın* kendi seçenekleri ayrıca §8.1’dedir | `choices[].trait` |

**Üç ilke her kartta geçerlidir:** (1) **Hiçbir Perde yalnız bilgi vermez:** bilgi + duygu + seçenek (§17.3). (2) **Hiçbir seçim ana hikâyeyi kilitlemez:** kaçırılan şey her zaman bir telafi yolundan geri gelir (§13.4). (3) **Hiçbir Perde’de dövüş zorunlu değildir**; savaş yolu *bir* seçenektir ve bedeli görünür.

### 7.1 Dokuz Kısım bir bakışta

{{GEN:kisim_ozet}}

**Üç perde (acts) bakışı** (kanon DUNYA-HIKAYE iskeletiyle uyumlu, §2.1):

| Perde (act) | Kısımlar | Perdeler | Rolü | Kırılma noktası |
|---|---|---|---|---|
| **I — Mektup** | K1–K2 | P01–P14 | Pusula döner; Murad’ın mektubu; Ahi kapısı; geçit | **1. Kırılma P14:** Bozkır Geçidi kararı (D01) |
| **IIa — Altı Kapı** | K3–K5 | P15–P35 | Deneme ve dostlar; Konsey yüzünü gösterir; uyku ekonomisi | **Orta nokta P32:** Büyük Koğuş; **Karar P35:** Galata Loncası (D09) |
| **IIb — Gölge** | K6–K7 | P36–P49 | Bedel; ihanet; her şey kaybedilir; Murad’la yüzleşme | **Dip P42:** Rehine; **Dönüş P43–P49** |
| **III — Muhakeme** | K8–K9 | P50–P63 | Altı Kefil; Büyük Muhakeme; son seçim; epilog | **Doruk P62:** Kadim Mühür (D14) |

### 7.1.1 Dramatik sorular zinciri

Her Kısım **tek bir dramatik soru** sorar ve bir sonrakine bir *cevap + yeni soru* bırakır. Okur/oyuncu yarım cevaplarla yürür; tam cevap yalnız son iki Kısım’dadır.

| Kısım | Soru (oyuncunun aklındaki) | Cevap (Kısım sonunda) | Devrettiği yeni soru |
|---|---|---|---|
| K1 Zemheri | Pusula neden döndü; Murad’ın mektubuna güvenilir mi? | Mektup gerçek; Konsey Sultan Hanı’nın altını kazıyor; **Parça I (SÖZ)** uyanıyor. | Kapı’ya ulaşmak için neden bu kadar kefil gerekiyor? |
| K2 Hıdırellez | Bozkır Kurtları kim; Ankara’daki Ahi kapısı kimi korumak zorunda? | Kurtlar *kefilsiz bırakılmış* insanlar; Konsey ruhsat ve kefalet ağıyla düzeni kuruyor. | Peçeli ulak ve “Hayalet Kadırga” kim? |
| K3 Yayla Göçü | Hayalet Kadırga kimin; peçeli ulak kim? | Kadırga Murad’ın ağı; ulak Zeynep; sandıklar Konsey’in gerçek defterleri. | Bu Konsey ne? Neden defterleri var? |
| K4 Bağ Bozumu | Kızıl Mühür Konseyi nedir; Matteo hain mi? | Konsey kefaleti satan bir düzen; Matteo’yu suçlayan mektup yarı gerçek, yarı sahte. | “Uyku hastalığı” nedir? |
| K5 Ocak Geceleri | Uyku hastalığı nedir; Konsey’in gücü nereden gelir? | Hastalar uyuyan **kefiller**; Konsey bir *uyku ekonomisi* kurmuş. | Zümrüt ne istiyor? “Gölge” kim? |
| K6 Kapalıçarşı | Zümrüt Hatun ne istiyor; “Gölge” kim? | Zümrüt kızı için ahdi bitirmek ister; Gölge Kerem’dir; Konsey rehine ile Parçaları alır. | Murad nerede? |
| K7 Dönüş | Murad nerede; neden yalan söyledi; şimdi ne yapılabilir? | Murad Göreme’de; ahit “ucu açık” yazılmış; çözüm **karşılıklı bitirme** (Kefil Sofrası). | Altı bölge yeni bir ahdi taşır mı? |
| K8 Altı Kefil | Altı bölge yeni ahdi taşıyabilir mi? | Her Kefil bedelini tartar; Kefil Sofrası ahdin şartını yerine getirir. | Mühür kimde kalacak? |
| K9 Büyük Muhakeme | Mühür kimin elinde, hangi bedelle? | Dört son: Altı Ahit, Altın Kervan, Uyuyan Bekçi, Üç Gün Kanunu (gizli). | Yedinci kapı? (DLC kancası §18) |

---

### 7.2 Kısım 1 — Zemheri (Sivas) · P01–P07

> **Sorusu:** *Pusula neden döndü?* · **İşlevi:** dünya + ihtiyaç (Story Circle 1–2) · **Mevsim tadı:** Kış (kar, han sıcağı) · **Beceri kapısı:** smithing 8 (P04)

**Ne yapar?** Oyuncuyu “güven” fikrine *yemek, ocak ve avuç izi* üzerinden sokar. İlk yedi Perde’de dünya kuralları **öğretilmez, gösterilir**: Hagop’un avucundaki soluk iz (Kanun 5), mühürlü zarf (Kanun 2: kefil), kurt ve sandık (Kanun 1: rıza *yalnız kendi avucunu bağlar*), Kapı Taşı (Altı Kapı fikri). Oyuncuya *yalan*ını da burada veririz: “*Kimseye güvenme*” (Murad’ın ilk mektubu) — ve Hagop’un tutumu bu cümleyi her Perde biraz daha çatlatır.

**Duygu eğrisi:** konfor (han) → merak (iğne döner) → baskı (ruhsat) → zanaat gururu (anahtarı kendin döversin) → tehlike (kurt) → keşif (mahzen) → bağlanma (İlk Söz). Kısım **bir şenlikle** biter (P07) ve oyuncuya ilk **ak damga**yı *bir başkasının avucunda* gösterir.

**Yazar notu.**
- **Köken varyantı** yedi Perde’de vardır (P01, P02, P19, P26, P43, P44, P63: giriş, mektup, fener kodu, dördüncü tat, taş bekçi, Murad’la yüzleşme, epilog); kalan 56 Perde ortaktır. Böylece üç farklı oyuncu üç farklı *giriş* ve *anma* ama aynı *yol* yaşar (§6.1).
- **Hızır’ın ilk izi (P01):** yeşil hırkalı yolcuya börek vermek *hiçbir şeyi kilitlemez*; ama dört izden en az üçü gizli son D’nin şartlarından biridir (§11.4). İz 1 oyuncudan *sormadan* gözlenir.
- **D02 (ruhsat)** ve **D03 (kurt)** ilk iki seçimdir: ikisi de *ilk bedel bilgisi* verir ama geri dönülmez bir kapı kapatmaz.
- **Kanon adımlar:** `st_1_hagop_zarf`→P02 · `st_2`→P03 · `st_3`→P05 · `st_4`→P07 (ödüller aynen, V16).
- **P04’ün mekanik kapısı** `rec_kapi_anahtari_demir`’dir (smithing 8: 2 demir külçe + 1 çam odunu); E-01 yaması burada değil, P30’dadır (tunç külçe).

{{GEN:kisim_kunye_1}}

{{GEN:perde_kisim_1}}

---

### 7.3 Kısım 2 — Hıdırellez (İç Anadolu) · P08–P14

> **Sorusu:** *Kefilsiz kim? Kurtlar kim?* · **İşlevi:** Eşik + ilk büyük karar (Story Circle 3) · **Mevsim tadı:** Bahar · **Beceri kapısı:** tailoring 15 (P13)

**Ne yapar?** Oyuncu Sivas’ın korunaklı hanından **Ankara’nın pazarına** çıkar: ilk kez *kalabalıkla* karşılaşır. Ahi loncasının ahlâk sınavı (eline-beline-diline), Muhtesib Rıfat’ın *Kızıl Ölçü*sü (Konsey’in “yumuşak” yüzü), ilan tahtasındaki **kefilsiz listesi**: oyuncu *ilk kez* bir sınıfın nasıl üretildiğini görür. D04 (kefilsiz aile) hikâyenin **ilk gerçek ahlâki ikilemidir**: sığındırmak, kefil olmak (ak damga!) ya da bildirmek.

**Duygu eğrisi:** kalabalık/merak (Ankara) → vicdan (D04) → nefes (Hıdırellez: dilek ağacı + ilişki eşiği) → zanaat (Kapı Kilimi) → kırılma (Bozkır Geçidi).

**Yazar notu.**
- **Kerem tanıtılır (P08)** — okuyucuya *ipucu* verilir (üç hilal filigranı P10; “hep önce varan adım” P17) ama *hüküm* P41’e kadar saklıdır. D05’te Kerem’i *reddetsen bile* Kerem seni izler ve P41 yüzleşmesi “uzaktan izlendin” biçiminde başka bir sahneyle gelir (§13.4: kaçırılan seçim telafisi).
- **Dilek ağacı (P12)** oyuncunun *kendi huyunu söylemesini* sağlar: dilek, en çok hangi huyu istediğinin sözüdür. Dört ton bayrağından biri bırakılır (`flag_dilek_*`) ve **hiçbir kapıyı kilitlemez**; yalnız **P63 epilogunda** ağaçtaki bez parçanın *kim tarafından, hangi dilekle* bağlandığı olarak geri döner.
- **D01 Bozkır Geçidi (P14)** kanon kararıdır (`act1_bozkir_gecidi`): üç seçenek (köprü / anlaşma / kılıç) ve **bonuslar aynen korunur** (+%8 zanaat / +%8 pazar / +4 savaş). Hikâyeye yeni olarak *yankı görevleri* (`q_yanki_*`) ve P59’da Boz Ömer’in tanıklığı bağlanır.
- **Kısım sonu:** Süleyman Parça II’yi uyandırır; Karadeniz bölgesi açılır. Kanon: `st_5`→P09, `st_6`→P11, `st_7`→P14.

{{GEN:kisim_kunye_2}}

{{GEN:perde_kisim_2}}

---

### 7.4 Kısım 3 — Yayla Göçü (Karadeniz) · P15–P21

> **Sorusu:** *Hayalet Kadırga kimin?* · **İşlevi:** Deneme ve dostlar (Story Circle 4a) · **Mevsim tadı:** Yaz · **Beceri kapısı:** forestry 20 (P21)

**Ne yapar?** Hikâye ilk kez **denize** açılır: sis, söylenti, kemençe, güreş. Oyuncunun *takımı* burada kurulur: Temel (Kefil III), Zeynep (peçeli ulak), Ferhat (Hayalet Kadırga). **Hacı Bekir’in borç kayıkları** ilk *sistem düşmanı*dır: bir kişi değil, bir *sözleşme maddesi* (“yatak bedeli”). İsmail’in “uyku hastalığı” ilk kez adlandırılır — oyuncu *henüz ne olduğunu bilmez*.

**Duygu eğrisi:** sis ve söylenti → sıcak dostluk (Zeynep’in şarkısı) → şenlik (güreş) → kasvet (borç kayıkları) → heyecan (kadırga gecesi) → açıklama (seyir defteri) → ustalık (pruva kutusu).

**Yazar notu.**
- **P19’da savaş *bir* seçenektir** (Ferhat’ın adamları); barışçıl yol Murad’ın öğrettiği **fener kodu**dur ve anlatımı köken varyantına göre değişir (üç farklı “Murad bana bunu şöyle öğretmişti” anısı). `flag_kadirga_baris` / `flag_kadirga_dovus` yalnız tonu ve Ferhat’ın sonraki tavrını etkiler.
- **D06 (Bekir’in defteri: yak / sat / Ahi mahkemesine ver)** P21’de açılır, **P52** ve **P60 Muhakeme**’de sonucunu verir: *yak* (Yiğitlik) = borçlular nefes alır ama delil kalmaz; *sat* (Kurnazlık) = +400 akçe, ama Rüstem koz kazanır (Muhakeme’de karşı delil, W −1); *Ahi mahkemesi* (Hikmet) = Muhakeme’de güçlü delil (W +2).
- **Hızır’ın ikinci izi (P17)** şenlikte: sıraya girmeyen yeşil hırkalı yolcu börek bekler.
- **Kanon:** `st_8`→P15, `st_9`→P20, `st_10`→P22 (Kısım 4’e sarkar).

{{GEN:kisim_kunye_3}}

{{GEN:perde_kisim_3}}

---

### 7.5 Kısım 4 — Bağ Bozumu (Akdeniz) · P22–P28

> **Sorusu:** *Konsey nedir? Matteo hain mi?* · **İşlevi:** Düşman yüzünü gösterir (Story Circle 4b) · **Mevsim tadı:** Güz · **Beceri kapısı:** cooking 22 (P26)

**Ne yapar?** Koku, baharat, mağara. **Yörük misafirperverliği** (üç gün soru sorulmaz) hikâyenin *etik çekirdeğini* sahneler: Ali’nin konağında Kara Kış’ın *halk hafızası* dinlenir (“hanlar o kış kimseyi geri çevirmedi; sonra ruhsat geldi”). **P24 (Kızıl Mühür)** kitabın ilk **büyük ifşasıdır** (R4): Konsey’in adı *yüksek sesle* ilk kez burada söylenir (adlandırma kuralı §5.7). **P27**de mentorun *Konsey’in eski Mühürdarı* olduğu öğrenilir (R12): güven ilk büyük çatlağını verir.

**Duygu eğrisi:** koku ve merak → misafirlik sıcaklığı → soğuk korku (sigorta bürosu) → mağara/Şahmaran (kutsal/korkunç) → öfke (Murad’ın sırrı) → bağ bozumu şenliği ve **sahte mektup** (güvensizlik tohumu).

**Yazar notu.**
- **Matteo şüphesi “yarı gerçek”tir:** Matteo gerçekten Murad’ın haritasının kopyasını Rüstem’e *satmıştır* (−12 yıl); mektup bunu *abartır*. Oyuncunun “hain!” demesi ve “dost!” demesi **ikisi de kısmen haklıdır** — D08 (P37) bu yüzden *güven bedeli* kararıdır.
- **D07 Şahmaran Muhafızı (P25):** kılıç / iksir / söz — üçü de yol; üçüncü yol Belkıs’ın **Sır** teması (P53) ile bağlanır.
- **Kanon:** `st_10`→P22, `st_11`→P25. “Sigorta” = **Üç Damga Sigortası**: kefil *havuzdan* çekilir (§13.7).

{{GEN:kisim_kunye_4}}

{{GEN:perde_kisim_4}}

---

### 7.6 Kısım 5 — Ocak Geceleri (Ege) · P29–P35

> **Sorusu:** *Uyku hastalığı nedir?* · **İşlevi:** **Orta nokta** (Story Circle 5) · **Mevsim tadı:** Kış · **Beceri kapısı:** alchemy 28 (P33)

**Ne yapar?** Kitabın **orta noktası P32**’dir ve hikâyenin *her şeyi yeniden yorumlatan* sahnesidir: Efes Büyük Koğuşu — yüzlerce uyuyan, hepsinin avucunda ak damga; Murad’ın kekik mührü uyuyanları *sessizce beslemektedir*. Yani **iyilik, Konsey makinesine yağ olmuştur**. Oyuncunun *Yalan*ı (“kimseye güvenmeyen zarar görmez”) ilk kez sarsılır: Murad kimseye güvenmeden de *zarar* vermiştir.

**Duygu eğrisi:** güven sınavı (Matteo yüzleşmesi) → dostluk/tersane (Eleni) → yarım itiraf (Ayşe/Defne) → **şok (P32)** → ustalık (lens) → anma (Yedi Uyurlar; kültürel yalan) → seçim (Galata Loncası).

**Yazar notu.**
- **P32 örnek metni §16.2’dedir.** Burada yalnız *üç şeyi* garanti et: (1) oyuncu *sayıyı* görür (yüzlerce yatak), (2) sayıdan *isme* inilir (Hasan, Kostas) — yatak numaraları ve makbuzlar P41’de ipucu olarak geri döner, (3) Nusret’in “huzur bir hizmettir” savunması *tam saçma değildir* (steelman §5.8).
- **E-01 yaması P30’da:** `st_13_ege_liman` üç `item_tunc_kulce` ister, ama kodda bu eşya ve tarifi **yoktur** (soft-lock). Kitap `item_tunc_kulce` + `rec_tunc_kulce` (smithing 10) ekler (§14.3, Araştırma Raporu §7.1).
- **D09 Galata Loncası (P35)** kanon kararıdır (`act2_galata_loncasi`): Ahi–denizci / Venedik / barış; bonuslar aynen korunur (+%12 zanaat / +%12 pazar / %6+%6).
- **Kanon:** `st_12`→P29, `st_13`→P30, `st_14`→P35.

{{GEN:kisim_kunye_5}}

{{GEN:perde_kisim_5}}

---

### 7.7 Kısım 6 — Kapalıçarşı (Marmara) · P36–P42

> **Sorusu:** *Zümrüt ne istiyor? “Gölge” kim?* · **İşlevi:** Bedel — **her şey kaybedilir** (Story Circle 6) · **Mevsim tadı:** Bahar · **Beceri kapısı:** ahilik 25 (P38)

**Ne yapar?** İstanbul **kalabalık, kokulu ve tehlikelidir**. Galata’nın söylenti çarşısı, Bedesten’in kızıl sancağı, Kapalıçarşı Mezadı. **D08 (Matteo’ya kefil ol)** oyuncunun avucuna *ilk kez kendi* ak damgasını basar — yani oyuncu bir kez *bedel öder*. **P39 (Zümrüt’ün çayı)** düşmanla masaya oturma sahnesidir: Zümrüt *kötü* değil, **hatalı ve mahkûm**dur (§5.8); teklifi *gerçektir*. **P41 (Gölge’nin yüzü)** hükmü *kanıtlarla* verdirir; **P42 (Rehine)** her şeyi alır.

**Duygu eğrisi:** kalabalık/ürkeklik → gerilim (kefil bedeli) → mahzen ürpertisi (Alkarısı) → *soğuk sıcaklık* (çay) → mezat gerilimi → **ihanet ve ahlâki hüküm** → kayıp.

**Yazar notu.**
- **Kerem’in yüzleşmesi (P41) örnek metni §16.3’tedir.** D15 (affet / cezalandır / çift ajan) **hükümdür**, ceza değil: Hümeyra’nın yatak bedeli Kerem’in raporlarına bağlıdır (sonuç §10).
- **D11 Rehine takası (P42)** üç yol: tam teslim / Dursun’un sahte parçası / Matteo’nun kefaleti. Hangisi seçilirse **P48**’de Konsey’in Göreme yanıtı farklıdır.
- **“Rehine”** = en yüksek ilişkili {Defne, Matteo, Eleni, Zeynep} (varsayılan Hagop) — oyuncunun *ilişki emeği* burada *bedel* olarak geri döner.
- **Kanon:** `st_15`→P38.

{{GEN:kisim_kunye_6}}

{{GEN:perde_kisim_6}}

---

### 7.8 Kısım 7 — Dönüş (İç Anadolu / Göreme) · P43–P49

> **Sorusu:** *Murad nerede, neden yalan söyledi?* · **İşlevi:** Dönüş + yüzleşme (Story Circle 7a) · **Mevsim tadı:** Yaz · **Beceri kapısı:** —

**Ne yapar?** Kitabın **duygusal doruğu**: *ölü* mentorla yüz yüze. Murad “güven”i mektuplarda cömertçe anlatan ama yüz yüze **sözcük bulamayan** adamdır; yüzleşme *kavga* değil, **utanç**tır. **P45 (Defne’nin sırrı)** ilişki yayının ana noktasıdır; **P46 (Ahit Metni)** *tüm mantığı açıklar*: pusula kapağı bir alarm *ve* bir **ahit metni**dir, beşinci satır (“ucu açık kalmasın”) Kara Kış ahdinin **süresiz** yazıldığını ve Nare’nin de uyuyanlar arasında olduğunu gösterir. **P47** planı kurar: “bütün aç doyana dek” şartı **altı handa aynı gece ocak yanması ve kimsenin aç yatmamasıyla** yerine gelir.

**Duygu eğrisi:** umutsuzluktan sığınağa → öfke → *anlam* (Ahit Metni) → plan → Konsey’in baskısı → *yeniden doğuş* (Pusula Onarımı).

**Yazar notu.**
- **D12 (Murad’ın affı):** affet / cezalandır / “Muhakeme’de tanıklık et” şart koş. Bu seçim **C2 sonunu** (Murad’ın Fedası) ve **gizli D’yi** (flag_murad_affet) etkiler; fakat *hiçbir seçim* Muhakeme’yi imkânsız kılmaz (§11.3).
- **P46** kitabın *tek büyük açıklama sahnesi*dir; Üç İpucu Kuralı gereği ifşa edilen her şey **önceden ≥3 ipucuyla, ≥2 farklı kipte** ekilmiş olmalıdır (V09; ifşalar §8.3).
- **Kapı Yolu (P43)** bir *seyahat soyutlamasıdır*: altı hanı tek yola bağlar; ekonomiyi **etkilemez**, hikâye ödülüdür (§14.2).
- **Kanon adım yok:** K7 ve K8 tamamen yenidir [Ö]; yedi kanon adımı K1–K6’da biter, 16. adım (`st_16`) P62’dedir.

{{GEN:kisim_kunye_7}}

{{GEN:perde_kisim_7}}

---

### 7.9 Kısım 8 — Altı Kefil (Sivas → altı bölge) · P50–P56

> **Sorusu:** *Altı bölge yeni ahdi taşıyabilir mi?* · **İşlevi:** Müttefik toplama (Story Circle 7b) · **Mevsim tadı:** Güz · **Beceri kapısı:** — (önceki altı kapı yeter)

**Ne yapar?** Oyunun **en sıcak** bölümü ve en *ince kurgulanmış* olanı: her Perde **bir Kefil**in oyu (Söz, Emek, Rıza, Sır, Vakit, Kefalet) ve **o bölgenin yan hikâyelerinin toplamıdır**. Oyuncu *önceden yaptığı her iyiliğin* ya da *yaptığı her yanlışın* sonucunu burada toplar; fakat sonuç *ceza/ödül değil, bedeldir*: her oyun bir şey bırakmayı gerektirir (Hagop’un hanı, Süleyman’ın icazeti, Temel’in kayıkları, Belkıs’ın sırrı, Eleni’nin vakti, Emine’nin himayesi).

**Duygu eğrisi:** toplanma sıcaklığı → tek tek tartma → *ortak sofra* (P56 festival) → uyuyanların kıpırdaması.

**Yazar notu.**
- **Oy bayrakları** (`flag_oy_sivas|ankara|samsun|mersin|aydin|istanbul`): ≥4 oy → A sonunun *güçlü* biçimi (§11.2); 6 oy → D’nin şartlarından biri. Oy *verilmeme* de bir sonuçtur: o Kefil sonraki Perde’lerde “katılmadı”.
- **P56 Kefil Sofrası** Kara Kış ahdinin **şartını** yerine getirir (uyuyanlar kıpırdar) — ama ahdin **biçimini** değiştirmez; biçim P62’de seçilir (mantık: §13.2).
- **Hızır’ın dördüncü izi (P56)** çorbanın başında; üç iz + bu iz = D’nin Hızır şartı (≥3).
- **L9 (Murad’ın canlı mektubu)** P56’da *bizzat* okunur (taşıyıcı: Murad).

{{GEN:kisim_kunye_8}}

{{GEN:perde_kisim_8}}

---

### 7.10 Kısım 9 — Büyük Muhakeme (Marmara) · P57–P63

> **Sorusu:** *Mühür kimin elinde, hangi bedelle?* · **İşlevi:** Değişim (Story Circle 8) · **Mevsim tadı:** Kış

**Ne yapar?** Hikâye **mahkeme sahnesine** dönüşür: iddia altı başlıkta okunur (zorla rıza, borç tuzakları, yatak bedeli, kefilsiz avı, rehine, örtü hikâyesi); *tanıklar* oyuncunun **önceki yan görev ve karar zincirinin** canlı kanıtlarıdır. **Muhakeme ağırlığı W** *gizlidir* (§11.3): oyuncu kaç delil toplamış, hangi tanıkları getirmiştir; bu yalnız **P62’nin bağlamını ve epilogu** etkiler, **seçilebilirliği etkilemez**.

**Duygu eğrisi:** gergin hazırlık → son düşmanla (Karakaş) *geceyürüyüşü* → mahkeme (iddia/savunma) → Zümrüt’ün itirafı → **son seçim** → epilog (Üç Gün Kanunu).

**Yazar notu.**
- **P61 (Muhakeme doruğu)**: Zümrüt savunmasında *Kara Kış’ı anlatır* — kızını nasıl uyuttuğunu; Murad ilk kez halka konuşur; **Nare’nin eli kıpırdar**. Burası kitabın *ikinci* duygusal doruğudur (§16.4 ile birlikte oku).
- **P62 Kadim Mühür** kanon kararı `act3_kadim_muhur`: A/B/C **bonusları aynen** korunur; D gizlidir ve şartları sağlanmışsa belirir (§11.2). Örnek metin §16.4.
- **P63 Epilog:** altı bölge için bölge-bazlı slayt (hazır/hazırlıksız), Hagop’un **Üç Gün Kanunu** masalı (M3) ve pusulanın *yeniden dönen iğnesi* — yedinci kapı (DLC kancası §18).
- **Kanon:** `st_16`→P62.

{{GEN:kisim_kunye_9}}

{{GEN:perde_kisim_9}}
