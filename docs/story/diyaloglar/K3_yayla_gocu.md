# Kısım 3 — Yayla Göçü · ana diyaloglar

> **Bu dosya üretilmiştir** (`calc/sd_dlg_k3.py` → `build_dialogue.py ana`); düzenlemek için kaynak betiği düzenleyin. Taslak metindir **[Ö]**: oyun içinde oynanmadı, okuma testi yapılmadı.
> Düğüm kimlikleri (`n12`), seçenek etiketleri (**[Ton]**), koşullar ve etkiler (bayrak, ipucu, eşya, ilişki, özellik) veri paketindeki `dialogues_ana.json` ile birebirdir.
> Anlatıcı satırları *italik*, konuşmalar “tırnak içinde”, mektup ✉ ile gösterilir. 7 diyalog · 336 düğüm · 5693 sözcük (tüm dallar dahil).

#### `dlg_sp15_samsun_sis` — Samsun Limanı: Sis ve Söylenti

*Perde:* `sp_15_samsun_sis` · *Yer:* `node_samsun` · *Başlangıç:* `n01` · *49 düğüm, 17 seçenek, 828 sözcük (≈ 5.7 dk)* · Temel’in lokantasında hamsi ve söylenti; fenersiz kadırganın arması (yüzüğün silik izi) ve Murad’ın dümen göbeğindeki emaneti; Bekir’in kefaleti tersine çeviren ‘hayır’ sözleşmesi; kanca: ‘gecenin fenerini söndürürsen kadırga seni bulur’.


**Sahne 1 — Temel’in lokantası**

`n01` *Samsun’a önce kokusuyla girersin: katran, tuz, kızaran hamsi. Sis rıhtımı yutmuş; yalnız bir lokantanın feneri seçiliyor.*  
  ↳ *etki:* ipucu-sunum `samsun_sis`  → `n02`
`n02` *Kapının üstünde dümen biçimli bir tabela sallanıyor. İçeriden kahkaha; tezgâhın ardında iri yarı biri hamsiyi havada çeviriyor.*  → `n03`
`n03` **Reis Temel:** “Hoş geldin uşağum! Sis seni de yutmadıysa içeri gir; hamsi sıcakken, sohbet soğumadan.”  → `n04`
`n04` *Reis Temel tavayı bırakmadan sana yer gösterir. Duvarda küçük, ahşap bir dümen asılı; Temel konuşurken ona hiç bakmıyor.*  → `n05`
`n05` **Reis Temel:** “Uşağum, balık borç ödemez ama borcu olan balığa bakınca acıkır. Sen neye bakıp acıktın: hamsiye mi, söylentiye mi?”
  - ▸ **[Hikmet]** “Söylentiye. Sisli limanda söylenti, balıktan çok kokar.” → `n06a`
  - ▸ **[Merhamet]** “Hamsiye. Bu sis herkesi aç bırakmıştır.” → `n06b`
  - ▸ **[Yiğitlik]** “Kadırgaya. Hamsi sonra.” → `n06c`
  - ▸ **[Kurnazlık]** “İkisine de; ama önce kimin kime borçlu olduğunu söyle.” → `n06d`
`n06a` **Reis Temel:** “Söylenti dediğin balık gibidir: üç gün sonra kokar, ama herkes yine yer. Otur, ikisini de yersin.”  → `n07`
`n06b` **Reis Temel:** “Haklısın; üç gündür denize çıkan yok. Aç gelen konuk limanın misafiridir, uşağum. Ye, sonra anlatırım.”  
  ↳ *etki:* ilişki Reis Temel +2  → `n07`
`n06c` **Reis Temel:** “Ha, kadırgayı biliyorsun demek. Acele eden sisi kovalar, uşağum; kadırga sisten hızlı değildir.”  → `n07`
`n06d` **Reis Temel:** “Ha! Bu limanda herkes herkese borçlu. Yalnız hamsi kimseye borçlu değil; o yüzden bu kadar güleç.”  → `n07`
`n07` *Lokantada konuşmalar alçalır. Her masa bir kadırga anlatıyor: kürekçisiz olanı, kaptanı boğulmuş olanı, sandık taşıyanı.*  → `n08`
`n08` **Reis Temel:** “Üç gündür sis kalkmıyor. Ama gece, sisin en koyu yerinde, bir kadırga geçiyor: fenersiz, çansız, sessiz.”  → `n09`
`n09` **Reis Temel:** “Söylentinin yarısı balık hikâyesi; ben ayıklarım. Görmediğime inanmam; gördüğümü yeminle anlatırım.”
  - ▸ **[Hikmet]** “Sen ne gördün? Baştan anlat.” → `n10`
  - ▸ **[Merhamet]** “Korkmadın mı?” → `n09b`
  - ▸ **[Kurnazlık]** “Yemin ucuz. Başka gören var mı?” → `n09c`
`n09b` **Reis Temel:** “Korkmadım; sakinleştim. Korkunca sakinleşirim, uşağum; tayfa bunu bilir. Bilmeyen de benden öğrenir.”  → `n10`
`n09c` **Reis Temel:** “Tayfam gördü; hepsi yemin eder. Ucuz sanma: bu limanda yemin, borçtan pahalıdır.”  → `n10`

**Sahne 2 — Kadırga hikâyesi: arma**

`n10` *Temel sesini kısar. Parmağı masada ağır ağır daire çiziyor; bakışı bir an duvardaki küçük dümene kayıp dönüyor.*  → `n11`
`n11` **Reis Temel:** “Bir gece sisin içinden kürek sesi geldi. Fener yok, çan yok; yalnız su yarılıyor. Sonra pruva bir an göründü.”  → `n12`
`n12` **Reis Temel:** “Boyası solmuş bir arma: bir sıra deve, hepsi aynı ipe bağlı. En öndeki devenin boynunda tek bir kandil. Tanıdım, uşağum.”  → `n13`
`n13` **Reis Temel:** “Çocukken limanda bu armayı katran fıçılarında görürdüm: Murad Usta’nın kervan armasıydı. Üç yıldır yoktur; arması denizde.”  → `n14`
`n14` *Yüzüğü parmağından çıkarıp iç yüzünü ışığa tutarsın. Silik bir iz: bir sıra deve, en öndekinin boynunda tek bir nokta.*  
  ↳ *etki:* ipucu `clue_murad_arma`  → `n15`
`n15` *Yüzüğü Temel’e uzatırsın. Gülüş yüzünden siliniyor; tavayı ateşten çeker, ilk kez dümene uzun uzun bakar.*  → `n16`
`n16` **Reis Temel:** “Aynı. Bu yüzük, pruvadaki armanın küçüğü. Bu yüzük sende ne arıyor, uşağum?”
  - ▸ **[Hikmet]** “Sivas’taki kazıdan çıktı. Sahibini arıyorum.” → `n17a`
  - ▸ **[Yiğitlik]** “Murad’ın izini sürüyorum. Kadırga beni ona götürecek.” → `n17b`
  - ▸ **[Merhamet]** “Kimin olduğunu bilmiyorum. Sen söyle; bedelini ben öderim.” → `n17c`
`n17a` **Reis Temel:** “Kazıdan mı? Toprak da bir şey hatırlıyor demek. Yüzüğün sahibi sorulur, uşağum; armanın sahibi bellidir.”  → `n18`
`n17b` **Reis Temel:** “Kadırga seni götürür, ama kaptan seni seçerse. Bulmak kolay, uşağum; seçilmek zor.”  → `n18`
`n17c` **Reis Temel:** “Bedel mi? Ha, şimdi konuşuyoruz. Bedel yok, uşağum; emanet bedelsizdir. Dur, sana bir şey vereceğim.”  
  ↳ *etki:* ilişki Reis Temel +2  → `n18`
`n18` *Temel duvara yürür, küçük dümenin göbeğini bir tur çevirir. Ahşabın içinden yağlı bezle sarılı bir kese çıkar.*  
  ↳ *etki:* ipucu-sunum `dumen_gobek`  → `n19`
`n19` **Reis Temel:** “Murad Usta üç yıl önce dedi ki: ‘Armayı elinde taşıyan gelirse ver; sorma.’ Sorma kısmına uydum, uşağum.”  → `n20`
`n20` **Reis Temel:** “Dümene niye bakıp durduğumu merak ettiysen: vicdanım göbekte duruyor, uşağum. Bir akçe harcamadım.”  → `n21`
`n21` **Reis Temel:** “Bu limanda herkesin cebi borçla doludur, benimki de. Ama bu kese borç değil, emanet; emanet borçtan ağırdır.”
  - ▸ **[Merhamet]** “Borcun var. Payını al; Murad affeder.” → `n22a`
  - ▸ **[Yiğitlik]** “Üç yıl dokunmamak yürek ister. Sağ ol, Reis.” → `n22b`
  - ▸ **[Hikmet]** “Dümene bakınca vicdan kıpırdıyorsa, dümen iyi yönlendiriyor.” → `n22c`
`n22a` **Reis Temel:** “Murad affeder, ben kendimi affetmem. Emanetin payı olmaz; ya tamamı gider ya hiç. Al, uşağum.”  
  ↳ *etki:* ilişki Reis Temel +3; +150 akçe; ipucu-sunum `kese_aldin`  → `n23`
`n22b` **Reis Temel:** “Yürek değil, inat; inadı da hayra yorarlar. Al bakalım; yüz elli akçe.”  
  ↳ *etki:* +150 akçe; ipucu-sunum `kese_aldin`  → `n23`
`n22c` **Reis Temel:** “Ha, bu da dümene! Yönlendiren dümen değil, bakan göz. Yüz elli akçe: al, uşağum.”  
  ↳ *etki:* +150 akçe; ipucu-sunum `kese_aldin`  → `n23`
`n23` *Kese ağır. Bezde eski bir kekik kokusu var; üç yıl dümenin göbeğinde kalmış, solmamış.*  → `n24`

**Sahne 3 — Bekir’in ‘hayır’ sözleşmesi**

`n24` *Kapı açılır, sis içeri girer; arkasından tespih sesi. Şık kaftanlı, babacan yüzlü yaşlı bir adam eşiği öper gibi eğilerek giriyor.*  → `n25`
`n25` **Tekne Ağası Hacı Bekir:** “Temel Reis, hayırlı akşamlar. Evladım, bu sofranın borcu da bende; yazdırmadım, hayır bu.”  → `n26`
`n26` *Temel tavayı yavaşça bırakır; şakası gelmiyor. Gözü kapıyla dümen arasında gidip geliyor.*  → `n27`
`n27` **Tekne Ağası Hacı Bekir:** “Yeni misafirimiz demek. Ben Hacı Bekir. Bu limanda kayığı olmayana kayık, kefili olmayana kefil olurum. Hayır, evladım; yalnız hayır.”  → `n28`
`n28` *Kaftanından ince bir sözleşme çıkarır. En üstte iki avuç içi damgası: kefaletin bildik mührü. Altında tek ad: Kefil, Hacı Bekir.*  → `n29`
`n29` **Tekne Ağası Hacı Bekir:** “Oku, evladım; imzalatmak için değil, hatırlatmak için. Hayırda acele olmaz. Yalnız son sayfa… o sonradan okunur.”  → `n30`
`n30` *İlk iki sayfa elinde. Maddeler sade: kayık borca verilir, kefil Bekir’dir, ahit bozulursa bedeli borçludan alınır.*
  - ▸ **[Hikmet]** “Kefaletin bedelini kefil öder. Burada borçlu ödüyor; bu kefalet değil.” → `n31a`
  - ▸ **[Yiğitlik]** “İmzalamam. Kayığımı kendim bulurum.” → `n31b`
  - ▸ **[Merhamet]** “Bu kayıklar kimlerde? Hepsi memnun mu?” → `n31c`
  - ▸ **[Kurnazlık]** “Sözleşmeyi alıp gece okuyayım.” → `n31d`
`n31a` **Tekne Ağası Hacı Bekir:** “Evladım, hayırın da masrafı var. Bedeli ben bilirim; sizin bilmeniz gerekmez.”  
  ↳ *etki:* Hikmet +2  → `n32`
`n31b` **Tekne Ağası Hacı Bekir:** “Zorla değil, evladım; hayır zorla olmaz. Kapım açık.”  
  ↳ *etki:* Yiğitlik +2  → `n32`
`n31c` **Tekne Ağası Hacı Bekir:** “Hepsi hayır görmüş. Balıkçı İsmail bile… zavallı hasta düştü; hayır onu da yalnız bırakmadı.”  
  ↳ *etki:* Merhamet +2  → `n32`
`n31d` **Tekne Ağası Hacı Bekir:** “Elbette; hayır paylaştıkça büyür. Son sayfayı sabah ben okuturum, evladım.”  
  ↳ *etki:* Kurnazlık +2  → `n32`
`n32` *Bekir tespihin bir tanesini ilerletir, eğilir. Giderken kapıda durur; sis, kaftanının eteğinde oyalanıyor.*  → `n33`
`n33` **Tekne Ağası Hacı Bekir:** “Kapım açık, evladım. Ama kapının da kapısı vardır.”  → `n34`
`n34` **Reis Temel:** “Hayır zorla olmaz. Zorlayan da yok zaten; kimse ‘hayır’ diyemiyor, o kadar. Garip değil mi, uşağum?”  → `n35`
`n35` *Pencereden rıhtımın başındaki ilan tahtası seçiliyor: kırk küsur kâğıt, hepsinin altında kırmızı bir çentik.*  → `n36`
`n36` **Reis Temel:** “Rıhtımın ucundaki çadıra uğra. Yayladan inen bir şifacı var, sis hummasına bakıyor. Kâğıtlara da onun gözü takılı.”  
  ↳ *etki:* açılır `node_amasya`; açılır `node_kavak`; açılır `node_ladik`; açılır `node_kastamonu_hani`  → `n37`
`n37` **Reis Temel:** “Bir de şunu unutma: gecenin fenerini söndürürsen kadırga seni bulur, uşağum.”  
  ↳ *etki:* **Perde biter** `sp_15_samsun_sis`

#### `dlg_sp16_yayla_sifacisi` — Yayla Şifacısı

*Perde:* `sp_16_yayla_sifasi` · *Yer:* `node_samsun` · *Başlangıç:* `n01` · *39 düğüm, 18 seçenek, 639 sözcük (≈ 4.4 dk)* · Sis humması çadırı (kekik, ıhlamur, ıslak bez); ateşsiz üç uyuyan; kemençe: ‘peçeli ulak’ sorusuna şarkıyla kaçamak, yay mumunun kokusu mektuplarla aynı; kalp 30: yarım yüz; ilan tahtası ve tersane çivisi; kanca: ‘Kâğıdı nerede buldun? — Yok, söyleme.’


**Sahne 1 — Sis humması çadırı**

`n01` *Rıhtımın ucunda, sisin içinde bir çadır: önünde ateş, ateşin üstünde bakır bir kazan. Kazandan kekik ve yayla otu kokusu yükseliyor.*  
  ↳ *etki:* ipucu-sunum `cadir_kekik`  → `n02`
`n02` *Çadırın içinde altı hasır; altısında da ateşler içinde yatan balıkçılar. Peçeli bir kadın kâseden kâseye dolaşıyor, kemençe direğe yaslı.*  → `n03`
`n03` **Reis Temel:** “İşte uşağum, Yaylalı Zeynep. Yayladan indi; sis humması limana sofra kurdu, o da hastalara. Ben tayfaya bakayım.”  
  ↳ *etki:* ipucu-sunum `temel_gider`  → `n04`
`n04` **Yaylalı Zeynep:** “Elin boşsa çadıra girme. Su getir, ateşi besle ya da çık. Kekik beklemez.”
  - ▸ **[Merhamet]** “Su getiririm. Hasta başında beklemek bana yakışır.” → `n05a`
  - ▸ **[Hikmet]** “Önce hastalara bakayım: humma mı bu, başka bir şey mi?” → `n05b`
  - ▸ **[Kurnazlık]** “Karşılığında ne alırım? Kekik kolay bulunmaz.” → `n05c`
  - ▸ **[Yiğitlik]** “Kazanı ben taşırım.” → `n05d`
`n05a` **Yaylalı Zeynep:** “Kova kapının önünde. Soğuk suyla ıslat, alna koy. Sıcak su yüzü yakar; yanan yüz bir daha ısınmaz.”  
  ↳ *etki:* ilişki Yaylalı Zeynep +3  → `n06`
`n05b` **Yaylalı Zeynep:** “Humma ateşle gelir, ateşle gider. Gözün doğru yerde; şu üçüne bak, sonra konuşuruz.”  
  ↳ *etki:* ilişki Yaylalı Zeynep +2  → `n06`
`n05c` **Yaylalı Zeynep:** “Kekiğin karşılığı olmaz. Karşılık isteyen kekikten anlamaz; yardım edeceksen et.”  → `n06`
`n05d` **Yaylalı Zeynep:** “Bez al. Yiğit, elini yakan değil, kazanı düşürmeyendir.”  
  ↳ *etki:* ilişki Yaylalı Zeynep +2  → `n06`
`n06` *Hastaları birlikte dolaşırsınız: alna ıslak bez, dile bir damla ıhlamur. Kemençe direkte, nemin ağırlığıyla hafifçe titreşiyor.*  → `n07`
`n07` **Yaylalı Zeynep:** “Humma ateşle gelir, ateşle gider. Şu üçünde ateş yok: soğuk, uykulu, uyandırılmıyor. Bu yıl limana bir şey daha geldi.”
  - ▸ **[Hikmet]** “Ateşsiz hasta, ateşliden beterdir. Bunların avucuna baktın mı?” → `n08a`
  - ▸ **[Merhamet]** “Onlar için ne yapabilirim?” → `n08b`
`n08a` **Yaylalı Zeynep:** “Baktım. Yaşam çizgisinin üstünde süt rengi bir iz. Adını sen koyma; adı olan şey yayılır, derler.”  
  ↳ *etki:* Hikmet +2  → `n10`
`n08b` **Yaylalı Zeynep:** “Isıt, bekle. Uyuyanı bazen yalnız bekleyen uyandırır. Bazen.”  
  ↳ *etki:* ilişki Yaylalı Zeynep +2; Merhamet +2  → `n10`

**Sahne 2 — Kemençe ve peçeli ulak**

`n10` *İş bitince Zeynep ateşin başına çöker, kemençeyi dizine yatırır. Yayın tüyüne parmağını sürer ve yayı tele koymadan önce durur.*  → `n11`
`n11` *Yay boyundaki mumdan tanıdık bir koku yükseliyor: kekik yeşili. Ferman tomarındaki, mektuplardaki koku.*  
  ↳ *etki:* ipucu `clue_kemence_mum`  → `n12`
`n12` **Yaylalı Zeynep:** “Kemençe içimde çalıyor; dışarıdan duyulmasın diye mırıldanırım. Dinlersen dinle, sorarsan sorma.”  → `n13`
`n13` *Yay telin üstünde yürür: kısa, yaylı bir ezgi. İkinci cümlede durur, üçüncüyü çalmaz. Kervancı Mehmet’in anlattığı şarkıya benziyor.*
  - ▸ **[Hikmet]** “Mehmet’e mektup bırakan peçeli kadın da böyle bir şarkı mırıldanmış.” → `n14a`
  - ▸ **[Merhamet]** “Güzel ezgi. Üçüncü cümleyi neden çalmadın?” → `n14b`
  - ▸ **[Kurnazlık]** “Peçeli ulak kim? Yaylada herkes birini tanır.” → `n14c`
`n14a` **Yaylalı Zeynep:** “Yaylada mırıldanan çok kadın var. Peçeli de çok. Söylemem.”  → `n15`
`n14b` **Yaylalı Zeynep:** “Üçüncü cümleyi yalnız dinleyen duyar; çalana ağır gelir. Söylemem.”  
  ↳ *etki:* ilişki Yaylalı Zeynep +2  → `n15`
`n14c` **Yaylalı Zeynep:** “Söylemem. Soru yerinde sorulmuş; cevap bende, ve bende kalır.”  → `n15`
`n15` *Zeynep ‘söylemem’ der; başka bir cümle kurmaz. Yayı yeniden teline koyar: ezgi bir soru gibi yükselir, cevaba varmadan düşer.*
  - ▸ **[Merhamet]** “Söylemek zorunda değilsin. Ateş sıcak; bana yetiyor.” → `n16a`
  - ▸ **[Hikmet]** “Peçe seni mi koruyor, sözünü mü?” → `n16b`
  - ▸ **[Yiğitlik]** “Korktuğun biri varsa yanındayım.” → `n16c`
`n16a` **Yaylalı Zeynep:** “Ateş sıcak, evet. İnsana bunu söyleyen az; sıcaklığı olana söylenir.”  
  ↳ *etki:* ilişki Yaylalı Zeynep +4  → `n17`
`n16b` **Yaylalı Zeynep:** “Yüzünü gösteren sözünü bozar derler. İkisini birden koruyan bir peçe yok; ben hangisini seçtiğimi söylemem.”  
  ↳ *etki:* ilişki Yaylalı Zeynep +2  → `n17`
`n16c` **Yaylalı Zeynep:** “Korktuğum biri yok; korktuğum bir gün var. Yine de yanımda olacağını duydum; kemençe de duydu.”  
  ↳ *etki:* ilişki Yaylalı Zeynep +3  → `n17`
`n17` *Zeynep bir süre ateşe bakar; peçenin kenarını düzeltmek için elini kaldırır, sonra bırakır.*
  ↳ *yönlendirme:* minRelationship={'npc_karadeniz_zeynep': 30} → `n18a` | varsayılan → `n18b`
`n18a` *Peçenin sol kenarını omzundan çözer: kaş, göz, yanağın yarısı. Öbür yarısı peçenin ardında. Bir yarım yüz.*  
  ↳ *etki:* görev başlar `q_gonul_zeynep`  → `n18a2`
`n18a2` **Yaylalı Zeynep:** “Yarısı sana, yarısı sözüme. Bugünlük bu kadar; gerisini sis kalkınca.”  → `n20`
`n18b` *Zeynep peçenin kenarını düzeltir. ‘Başka bir akşam,’ der; yay, kemençeye döner.*  
  ↳ *etki:* görev ertelenir `q_gonul_zeynep`  → `n20`

**Sahne 3 — İlan tahtası**

`n20` *Sabaha karşı Zeynep seni rıhtımın başındaki ilan tahtasına götürür. Kırk küsur kâğıt; hepsinin altında kırmızı bir çentik: KEFİLSİZ.*  → `n21`
`n21` **Yaylalı Zeynep:** “Ankara’da da böyleymiş; yolda duydum. Aynı kâğıt, aynı çentik. Burada kefilsize kayık yok; kayığı olmayana ekmek yok.”  → `n22`
`n22` **Yaylalı Zeynep:** “Tahtaya yeni bir ilan çakmak istiyorum: ‘Tersane işçi arıyor.’ Çivi için beş parça demir cevheri lazım.”
  - ▸ **[Merhamet]** “Cevheri bulurum. İlanı birlikte asarız.” → `n23a`  *etki:* görev başlar `sq_ilan_demir`
  - ▸ **[Yiğitlik]** “Kırmızı çentikleri söküp atarım.” → `n23b`  *etki:* görev başlar `sq_ilan_demir`
  - ▸ **[Kurnazlık]** “Tersane gerçekten işçi alacak mı? Boş ilan kimseyi doyurmaz.” → `n23c`  *etki:* görev başlar `sq_ilan_demir`
  - ▸ “Şimdi değil; önce limanı tanıyayım.” → `n23d`  *etki:* görev ertelenir `sq_ilan_demir`
`n23a` **Yaylalı Zeynep:** “O zaman iki el, bir ilan. Cevher gelince çivi dövülür; çivi gelince ilan çakılır.”  
  ↳ *etki:* ilişki Yaylalı Zeynep +2  → `n24`
`n23b` **Yaylalı Zeynep:** “Sökersen yenisi çakılır. Yerine bir şey koymak gerek; çivi de bunun için.”  → `n24`
`n23c` **Yaylalı Zeynep:** “Alacak; sözünü aldım. Söz yoksa çivi de yok; bunu da bilesin.”  → `n24`
`n23d` **Yaylalı Zeynep:** “Tahta yerinde, çentikler de. Hazır olunca gel.”  → `n24`
`n24` **Yaylalı Zeynep:** “Yaylalıların şifa payı bu: sis humması bu yıl bedava, bedelini yayla öder. Hastaya bakan eli boş göndermem.”  
  ↳ *etki:* +80 akçe; ipucu-sunum `sifa_payi`  → `n25`
`n25` *Keseyi uzatırken Zeynep’in gözü senin cebinden sarkan mektubun ucuna takılır. Eli havada kalır; peçenin ardında nefes kesilir.*  → `n26`
`n26` **Yaylalı Zeynep:** “O kâğıt. Mum kokuyor. Kâğıdı nerede buldun?”
  - ▸ **[Hikmet]** “Kervancı Mehmet’in defterinin arasında; peçeli bir kadın—” → `n27`
  - ▸ **[Kurnazlık]** “Söylersem ne olur?” → `n27`
`n27` **Yaylalı Zeynep:** “Yok. Söyleme.”  → `n28`
`n28` *Peçesinin kenarını düzeltir; kemençe tek bir notada durur. Sis, ilan tahtasındaki kırmızı çentikleri birer birer siler gibi.*  
  ↳ *etki:* **Perde biter** `sp_16_yayla_sifasi`

#### `dlg_sp17_yayla_gocu` — Yayla Göçü ve Er Meydanı

*Perde:* `sp_17_yayla_gocu` · *Yer:* `node_samsun` · *Başlangıç:* `n01` · *47 düğüm, 21 seçenek, 851 sözcük (≈ 5.9 dk)* · Yayla göçü kefalet töreni gibi işler (herkes başkasının sürüsünü sayar); Er Meydanı: güreş / şenlik sofrası / hakemlik; Kerem ‘tesadüfen’ önde (ayrıntı çoğaltan yalan; fark edersen not düşer; Matteo söylentisi); gece ateşinde yeşil hırkalı yolcu (Hızır izi 2); kanca: ‘Yol bana kısa gelir.’


**Sahne 1 — Yayla alayı ve Er Meydanı**

`n01` *Sabah sis ilk kez yırtılıyor. Yayla alayı rıhtımdan yukarı kıvrılıyor: katırlarda kilim, omuzlarda çocuk, en önde zil sesi.*  
  ↳ *etki:* ipucu-sunum `yayla_alayi`  → `n02`
`n02` **Reis Temel:** “Yayla göçü, uşağum! Bir yıl aşağıda borç ederiz, bir yaz yukarıda unuturuz. Er Meydanı’nda yağlı güreş var; cazgır benim.”  → `n03`
`n03` *Temel bağırmıyor, şaka yapıyor; meydan yine de susuyor. Alay tek bir sürü gibi yürüyor: herkes herkesin koyununu sayıyor.*  → `n04`
`n04` **Reis Temel:** “Göçün bir kuralı var: her aile bir başkasının sürüsünü sayar. Eksik çıkarsa sayan öder. Kefalet bu: başkasının bedelini bilerek saymak.”  → `n05`
`n05` *Meydanda yağ kokusu, davul, hakem direği. Temel kürsüye çıkarken üç yol gösterir: güreşe çık, şenlik sofrasını kur ya da hakemliği al.*
  - ▸ **[Yiğitlik]** “Güreşe çıkarım. (Bedel: omuz ağrısı; yenilirsen meydanın alayı)” → `g1`
  - ▸ **[Merhamet]** “Şenlik sofrasını kurarım. (Bedel: sahne senin olmaz)” → `s1`
  - ▸ **[Kurnazlık]** “Hakemliği alırım. (Bedel: iki tarafın da gözü sende)” → `h1`
`g1` *Yağlı kispet, yağlı omuz. Karşına yaylalı bir çoban çıkar; kemerini sıkar, sana göz kırpar. Kalabalık nefesini tutuyor.*  → `g2`
`g2` *Birinci tutuşta kayarsın, ikincide kavrarsın. Üçüncüde ikiniz de yağda kayıp yere düşersiniz; meydan soluksuz.*  → `g3`
`g3` *Rakibin nefes nefese; hakem direkte bekliyor. Karar senin tutuşunda.*
  - ▸ **[Yiğitlik]** “Üstüne çık; kazanmak da meydanın hakkı.” → `g4a`  *etki:* Yiğitlik +2
  - ▸ **[Merhamet]** “Önce rakibini kaldır; hakem beraberlik ilan etsin.” → `g4b`  *etki:* Merhamet +2
`g4a` **Reis Temel:** “Kazanan… sen, uşağum! Yağ sana yar oldu. Rakibin de düştüğü yerden alkış alır.”  
  ↳ *etki:* ilişki Reis Temel +2  → `n09`
`g4b` **Reis Temel:** “Hak yenir, el kaldırılır: beraberlik! Bu meydanda kimse kazanmadan kazandı, uşağum.”  
  ↳ *etki:* ilişki Reis Temel +3  → `n09`
`s1` *Meydanın kıyısına uzun bir sofra bezi serersin. Her aile bir kâse getirir: yaylalılar süt, balıkçılar hamsi, kefilsizler boş ellerini.*  → `s2`
`s2` **Reis Temel:** “Sofranın ortası kefilsizin olsun, uşağum; kıyısı bizim. Böyle oturan aile birbirinin sürüsünü değil, birbirini sayar.”  → `s3`
`s3` *İlk kâseyi kefilsiz bir ana uzatır: içinde bir tutam kuru kekik. Meydanın uğultusu bir an alçalır.*  
  ↳ *etki:* Merhamet +2; ilişki Reis Temel +3  → `n09`
`h1` *Direğin altında iki güreşçi yerde yatıyor; kim kimin üstünde belli değil. Bahisçiler bağırışıyor, ortada bir kese akçe.*  → `h2`
`h2` *‘Beraberlik!’ dersin; sesin direkte yankılanır. Bahis akçesi hayır kutusuna akar. Kimse kaybetmedi; yalnız bahisçiler.*  
  ↳ *etki:* Kurnazlık +2  → `h3`
`h3` **Reis Temel:** “Hakem dediğin, kurala bakıp kuralın sahibini görendir. Yağ kayıyor, uşağum; sen kaymadın.”  → `n09`
`n09` **Reis Temel:** “Er Meydanı payı bu: güreşin, sofranın, hakemin hakkı aynı kutuda. Al, uşağum; yaylada kimse eli boş inmez.”  
  ↳ *etki:* +80 akçe; ipucu-sunum `meydan_payi`  → `n10`

**Sahne 2 — Kerem’in ‘tesadüfü’**

`n10` *Kalabalığın kıyısında, defterini dizine yaslamış tanıdık bir yüz: Kerem.*
  ↳ *yönlendirme:* bayrak `flag_kerem_yoldas` → `n10a` | varsayılan → `n10b`
`n10a` *Bozkır Geçidi’nden sonra ‘kâğıt almam lazım’ deyip ayrılmıştı. Sen sisi yararak geldin; o, meydanın bir parçası olmuş.*  → `n11`
`n10b` *Seni son Hıdırellez’de görmüştün. Şimdi burada oturuyor; sanki meydan onun yolunun bir durağı.*  → `n11`
`n11` **Kerem:** “Gezgin! Meydanın en güzel yeri yağın kokusu; yazılmaz, hatırlanır. Yazılacak olanı da getirdim: bir söylenti.”  → `n12`
`n12` **Kerem:** “Yol notu: söylenti bedavadır, doğrulaması pahalı. Venedikli bir haritacı varmış; hâlâ borcunu ödüyormuş. Kime, nasıl, bilinmez.”  → `n13`
`n13` *Kerem’in orada olması tesadüf olabilir. Ama Ankara’da kapının önündeydi, Haymana’da han avlusunda; şimdi burada.*
  - ▸ **[Hikmet]** “Nasıl hep önce varıyorsun? Yol senden kaçıyor mu?” → `n14a`
  - ▸ **[Merhamet]** “Yorgun görünüyorsun. Ailenden haber var mı?” → `n14b`
  - ▸ **[Kurnazlık]** “Samsun’a özel bir işin mi vardı? Ben de bakarım.” → `n14c`
  - ▸ **[Yiğitlik]** “Seni izlemiyorum, Kerem. Sen mi beni izliyorsun?” → `n14d`
`n14a` **Kerem:** “Yol bana ayak uydurur, gezgin. Kız kardeşim hasta; ilaç otu için uğradım. Saat tam altıydı — hayır, altıyı çeyrek geçiyordu.”  → `n15`
`n14b` **Kerem:** “Kız kardeşim hasta, gezgin; ilacı için buradayım. Saat tam altıydı — hayır, altıyı çeyrek geçiyordu; mavi şişe, yeşil mantar.”  
  ↳ *etki:* ilişki Kerem +3  → `n15`
`n14c` **Kerem:** “İş değil, ilaç: kız kardeşim hasta. Bir tüccar, mavi kapılı bir dükkân, saat tam altı — hayır, altıyı çeyrek geçiyordu.”  → `n15`
`n14d` **Kerem:** “İzlemek başka meslek, gezgin; ben yazarım. Kız kardeşim hasta, ilaç için buradayım. Saat tam altı — hayır, altıyı çeyrek geçiyordu.”  → `n15`
`n15` *Saat iki kez değişti; şişe, mantar, sabahın rengi eklendi. Doğru söyleyen birine fazla düzgün.*
  - ▸ **[Hikmet]** “Deftere bir not düş: ‘Kerem hep bir adım önde.’” → `n16a`
  - ▸ **[Merhamet]** “Notu düşme. Yorgun birine hesap sorulmaz.” → `n16b`
`n16a` *Defterine yazarsın: Ankara’da kapıda, Haymana’da han avlusunda, Samsun’da meydanda. Hep bir adım önde.*  
  ↳ *etki:* ipucu `clue_kerem_hep_once`; Hikmet +2  → `n20`
`n16b` *Kerem’e yorgun bir gülümseme uzatırsın; o da karşılık verir. Gülümsemesi tam yerine oturmuyor, ama yerinde duruyor.*  
  ↳ *etki:* ilişki Kerem +3  → `n20`

**Sahne 3 — Gece ateşi**

`n20` *Gece Er Meydanı’nda ateş yakılır; her aile bir tepsi yayla böreği getirir. Sıra uzun; herkes tabağını elinde tutuyor.*  → `n21`
`n21` *Kemençecilerin arasında peçeli bir kadın horon çalıyor. Yanından geçerken yavaşlarsın; Zeynep yayı kaldırmadan söyler.*  → `n22`
`n22` **Yaylalı Zeynep:** “Kalabalıktan yüz çevirmem; yüzümü göstermem. İkisi ayrı şey. Kemençe de böyledir: herkese çalar, kimseye bakmaz.”  → `n23`
`n23` *Sıranın dışında, ateşin ışığının bittiği yerde yeşil hırkalı bir yolcu duruyor. Sıraya girmiyor; kimseye bakmıyor; bekliyor.*  → `n24`
`n24` **Reis Temel:** “Sıraya girmeyen börek yemez, uşağum; kural kural. Ama şu yolcuya bak: kural da bir yere kadar.”  → `n25`
`n25` *Tabağın sıcak. Yolcunun hırkasının yeşili, ateşin ışığında hiç sararmıyor.*
  - ▸ **[Merhamet]** “Tabağımı ona götürürüm. (Bedel: sıraya yeniden girerim)” → `h_m`
  - ▸ **[Yiğitlik]** “Sıranın başına geçip onun için tabak isterim. (Bedel: homurtu)” → `h_y`
  - ▸ **[Hikmet]** “Yolcuya dikkatle bak.” → `h_h`
  - ▸ **[Kurnazlık]** “Sıra herkese; yerimi korurum.” → `h_k`
`h_h` *Yolcu bir kez bile başını kaldırmıyor; ama ateşin sıcağı sanki ona doğru eğiliyor. Temel de aynı yöne bakıyor, sesi çıkmıyor.*  → `n25b`
`n25b` *Sıra ilerliyor. Yolcu aynı yerde, aynı sessizlikte bekliyor.*
  - ▸ **[Merhamet]** “Tabağımı ona götürürüm. (Bedel: sıraya yeniden girerim)” → `h_m`
  - ▸ **[Yiğitlik]** “Sıranın başına geçip onun için tabak isterim. (Bedel: homurtu)” → `h_y`
  - ▸ **[Kurnazlık]** “Sıra herkese; yerimi korurum.” → `h_k`
`h_m` *Tabağı uzatırsın; yolcu başını kaldırmaz, ama börek ellerinden kaybolur. Sıraya yeniden girerken omzunun üstünden bakarsın: yolcu yok.*  
  ↳ *etki:* bayrak `flag_hizir_2`; Merhamet +4; ipucu-sunum `hizir_iz`  → `n30`
`h_y` *Sıranın başına geçersin; homurtu yükselir. ‘Konuk önce,’ dersin, sesini yükseltmeden. Sıra susar; tabak elinde yolcuya yürürsün.*  → `h_y2`
`h_y2` *Tabağı bırakırsın; yolcu başını kaldırmaz, ama börek ellerinden kaybolur. Döndüğünde yolcu yok.*  
  ↳ *etki:* bayrak `flag_hizir_2`; Yiğitlik +4; ipucu-sunum `hizir_iz`  → `n30`
`h_k` *Yerini korursun. Yolcu bir süre bekler; sonra sisin içine karışır. Çimde iz yok. Böreğin tadı ağzında eksik kalır.*  → `n31`
`n30` *Çiğli çimde tek bir sıra ayak izi; her izin içinde bir tutam taze ot. Temel, dümene bakar gibi gökyüzüne bakıyor.*  → `n31`
`n31` *Ateş kısılırken Kerem yanına oturur; defteri dizinde, kalemi kulağında.*  → `n32`
`n32` **Kerem:** “Sabah yola çıkıyorsun, değil mi? Ben de. Ama senden önce varırım; şimdiden söyleyeyim.”
  - ▸ **[Hikmet]** “Nasıl yapıyorsun bunu?” → `n33`
  - ▸ **[Yiğitlik]** “Yarış mı bu?” → `n33`
  - ▸ **[Merhamet]** “Kız kardeşin için acele ediyorsundur.” → `n33`
`n33` **Kerem:** “Yol bana kısa gelir, bilirsin.”  → `n34`
`n34` *Defterini kapatır. Ateşin yanında iki şey kalır: açık bir söylenti ve kapanmayan bir soru.*  
  ↳ *etki:* **Perde biter** `sp_17_yayla_gocu`

#### `dlg_sp18_borc_kayiklari` — Borç Kayıkları

*Perde:* `sp_18_borc_kayiklari` · *Yer:* `node_samsun` · *Başlangıç:* `n01` · *52 düğüm, 13 seçenek, 831 sözcük (≈ 5.7 dk)* · İsmail’in kulübesi (Cemil’in feneri, uyuyan baba, ak damga); tanık sahnesi: Bekir ‘yatak bedeli’ maddesini açar, Temel Ahi’yi anar, geri adım atar (tek müdahale); defteri alma planı: zorla / hile / rıza; Defne’nin notu ve Dursun’un düğün davetiyesi; kanca: Cemil’in feneri.


**Sahne 1 — İsmail’in kulübesi**

`n01` *Sabah sis ilk kez kalkmış; rıhtımda tayfa ilk avı boşaltıyor. Temel koşar adım gelir, elinde ağır bir kese.*  → `n02`
`n02` **Reis Temel:** “Sis yırtılalı beri tayfa denizde. İlk hamsi seninle ortak, uşağum: yüz akçe. Şimdi benimle gel; birini göstermem lazım.”  
  ↳ *etki:* +100 akçe; ipucu-sunum `hamsi_payi`  → `n03`
`n03` *Rıhtımın ardında bir kulübe. Kapıda bir fener yanıyor; gün ortası, ışığa gerek yok. Yine de yanıyor.*  → `n04`
`n04` *İçeride ocak sönük. Hasırın üstünde derin bir uykuda adam; yanında on yaşlarında bir çocuk, fitili bıçak ucuyla düzeltiyor.*  → `n05`
`n05` **Reis Temel:** “Balıkçı İsmail. Üç haftadır uyuyor, uşağum; ateşi yok, yarası yok. Karısı da yok. Bir tek oğlu var: Cemil.”  → `n06`
`n06` *Cemil başını kaldırmaz. Fitil düzelir, alev dikleşir; çocuk ocağı değil, ışığı koruyor.*  → `n07`
`n07` *İsmail’in açık avucuna bakarsın: yaşam çizgisinin üstünde süt rengi bir iz. Ak damga.*
  - ▸ **[Merhamet]** “Fenere ne kadar yağ kaldı?” → `n08a`
  - ▸ **[Hikmet]** “Baban ne zaman uyudu?” → `n08b`
  - ▸ **[Yiğitlik]** “Babana ne olduğunu söyle. Bulurum.” → `n08c`
`n08a` *‘Üç gece,’ der çocuk, gözünü fenerden ayırmadan. Başka bir şey eklemiyor.*  → `n09`
`n08b` *‘Bekir Ağa’nın kâğıdına avucunu bastığı akşamın üçüncü günü,’ der çocuk. Sayıyor; her günü sayıyor.*  → `n09`
`n08c` *Çocuk omuz silker, fenerin camını bir bezle siler. ‘Bulunacak kimse yok’ der gibi; yalnız bekleyen bir ev var.*  → `n09`
`n09` **Reis Temel:** “Fener yağı çam reçinesinden olur; beş odun yeter. Cemil’in feneri üç gece idare eder, uşağum; sonrası kimsenin değil.”
  - ▸ **[Merhamet]** “Beş çam odunu getiririm.” → `n10a`  *etki:* görev başlar `q_uyku_samsun`
  - ▸ **[Kurnazlık]** “Önce sözleşmeyi göreyim; yağdan önce kâğıt.” → `n10b`  *etki:* görev ertelenir `q_uyku_samsun`
`n10a` **Reis Temel:** “Eyvallah, uşağum. Cemil’e söylemem; söylersem ‘borç’ sanır, o da bir şey ödemek ister.”  
  ↳ *etki:* ilişki Reis Temel +3  → `n11`
`n10b` **Reis Temel:** “Haklısın; ışığı yakan kâğıdı okumaz, kâğıdı okuyan ışığı unutur. İkisini birden yapman gerek.”  → `n11`

**Sahne 2 — Bekir’in sözleşmesi: yatak bedeli**

`n11` *Kapı vurulmadan açılır. Hacı Bekir ‘hayır ziyareti’ne gelmiş: tespih elinde, kaftanının altında kalın bir defter.*  → `n12`
`n12` **Tekne Ağası Hacı Bekir:** “İsmail’in hâlini duyunca yüreğim dayanmadı, evladım. Hayır, hayır… Yalnız bir kayıt: yatak bedeli.”  → `n13`
`n13` *Temel dikleşir. Bu kez bakışı dümene gitmiyor; doğrudan Bekir’de.*  → `n14`
`n14` **Reis Temel:** “Yatak bedeli ne, Ağa? Sözleşmede böyle bir madde okumadım.”  → `n15`
`n15` **Tekne Ağası Hacı Bekir:** “Son sayfada, evladım. Kimse son sayfayı okumaz; ben de hatırlatmazdım, hayır bozulur diye.”  → `n16`
`n16` **Tekne Ağası Hacı Bekir:** “Madde sade: borçlu uykuya yatarsa yatak bedeli borca eklenir. Günlüğü bir akçe; ödenmezse kayık alacağa geçer.”  
  ↳ *etki:* ipucu `clue_yatak_bedeli_ismail`  → `n17`
`n17` *Kapıda Cemil fener gibi dikilmiş. Bekir’in sesi alçalıyor; tespih bir tane ilerliyor.*  → `n18`
`n18` **Reis Temel:** “Bu madde hayır değil, Ağa. İsmail uyumak için imza atmadı. Bunu Ahi mahkemesine götürürüm.”  → `n19`
`n19` *Tespih durur. Babacan yüzün altından bir an başka bir yüz görünür: hesap yapan bir yüz.*  
  ↳ *etki:* ipucu `clue_bekir_panik`  → `n20`
`n20` **Tekne Ağası Hacı Bekir:** “Ahi mahkemesi… Evladım, hayır mahkemelik olmaz. Babam borç yüzünden çıplak kaldı; kimse çıplak kalmasın diye yaparım bunu.”  → `n21`
`n21` *Temel ilk kez dümen yerine yere bakıyor. Elleri masanın kenarında beyazlaşmış; yutkunur.*  → `n22`
`n22` **Reis Temel:** “Şaka yaptım, Ağa. Ahi’ye gitmem. İsmail’in bedelini benim hesabıma yaz.”  → `n23`
`n23` *Temel’in söylediği bu değil, söyleyebildiği. Tek bir söz edebilirsin ya da yalnız tanık kalırsın.*
  - ▸ **[Yiğitlik]** “Temel Reis, ‘hayır’ de. Ahi’ye gideriz; yanındayım. (Bedel: Bekir seni hatırlar)” → `n24a`
  - ▸ **[Merhamet]** “Yarısı benim hesabıma. (Bedel: adın deftere yazılır)” → `n24b`
  - ▸ **[Hikmet]** “Madde kimin onayıyla yürüyor? Son sayfaya bakalım.” → `n24c`
  - ▸ **[Kurnazlık]** “Bedeli yarına bırakalım; imzadan önce metni okurum.” → `n24d`
  - ▸ “Tanık kal. Bu sahnede konuşma.” → `n24e`
`n24a` **Reis Temel:** “Ha… şimdi… şimdi değil, uşağum. Tayfa var, borç var. Sen yanımdasın, bunu bilmek bile bir şey.”  
  ↳ *etki:* ilişki Reis Temel +3; Yiğitlik +2  → `n25a`
`n25a` **Tekne Ağası Hacı Bekir:** “Cesur çocuk. Cesaret de bir hayırdır, evladım; ama hayır zorla olmaz.”  → `n30`
`n24b` **Tekne Ağası Hacı Bekir:** “Hayırseverin adı da deftere yazılır, evladım. Üç kişiye yük olmaz; yazarım, yazarım.”  
  ↳ *etki:* ilişki Reis Temel +4; Merhamet +2  → `n30`
`n24c` *Bekir isteksizce son sayfayı açar. Alt köşede, sola yatık, ölçülü bir paraf: Sivas’ta Mahmut’un tebliğinin altındakiyle aynı el.*  
  ↳ *etki:* Hikmet +2  → `n25c`
`n25c` **Tekne Ağası Hacı Bekir:** “Başkâtiplik onaylar, evladım; herkes onaylanır. Kâğıtta sorulacak şey yoktur, yazılacak şey vardır.”  → `n30`
`n24d` **Tekne Ağası Hacı Bekir:** “Elbette, evladım. Ama hayır yarına kalmaz; İsmail’in yatağı yarın da soğuk olacak.”  
  ↳ *etki:* Kurnazlık +2  → `n25d`
`n25d` **Reis Temel:** “Yarın başkasının hayrı olur, uşağum. Bugün benimki. Yaz, Ağa.”  → `n30`
`n24e` *Tanık kalırsın. Bekir defteri açar; kalem kâğıtta gezerken odadaki tek ses o.*  → `n30`
`n30` *Bekir Temel’in adının altına bir satır ekler. Giderken tespihi bir tane ilerletir: ‘Hayırlı olsun.’ Kapı kapanır; fener hâlâ yanıyor.*  → `n31`
`n31` **Reis Temel:** “Hayır demeyi unuttum, uşağum. Babam unuttu, ben ondan öğrendim. Dilim ‘evet’e doğru kayıyor; kürek gibi, kendiliğinden.”  
  ↳ *etki:* görev ertelenir `q_kefalet_samsun`  → `n32`

**Sahne 3 — Defteri alma planı**

`n32` *Gece Temel’in lokantasında üçünüz kalırsınız. Zeynep kemençeyi bir kenara bırakmış; Temel dümene bakmıyor, kâseye bakıyor.*  → `n33`
`n33` **Yaylalı Zeynep:** “Defter Bekir’in ambarında, kefalet damgalı bir sandıkta duruyor. İçinde yalnız İsmail yok; Samsun’un yarısı var.”  → `n34`
`n34` **Yaylalı Zeynep:** “Üç yol görüyorum; üçü de bir bedel ister. Birincisi zorla: tayfa kapıyı tutar, ben sandığı açarım.”  → `n35`
`n35` **Yaylalı Zeynep:** “İkincisi hile: kemençe kutusunun çift dibi var; defteri sahtesiyle değiştiririm. Üçüncüsü rıza: Bekir tanık önünde kendi defterini okusun.”  → `n36`
`n36` **Yaylalı Zeynep:** “Bekir önümüzdeki hafta Bafra Hanı’nda ‘hayır töreni’ yapacak; defter yanında olur. Üç yoldan biri orada işler.”
  - ▸ **[Yiğitlik]** “Zorla. Kapıyı tutarız. (Bedel: tayfa kanunsuz kalır)” → `n37a`
  - ▸ **[Kurnazlık]** “Hile. Kemençe kutusu iş görür. (Bedel: güven kırılır)” → `n37b`
  - ▸ **[Hikmet]** “Rıza. Bekir kendi ağzıyla okusun. (Bedel: zaman)” → `n37c`
`n37a` **Reis Temel:** “Tayfanın yarısı Bekir’e borçlu, uşağum. Kapıyı tutarlar ama elleri titrer. Yine de en hızlısı bu; hızlı yol da yoldur.”  
  ↳ *etki:* Yiğitlik +2  → `n38`
`n37b` **Yaylalı Zeynep:** “Bir kâğıdı yirmi yıl taşıdım; çift dip bana yabancı değil. Ama sahte, gerçeğin yerine geçerse Bekir gerçeğini arar.”  
  ↳ *etki:* Kurnazlık +2  → `n38`
`n37c` **Reis Temel:** “Ağa’yı rıza ile konuşturmak, kayığı elle çekmek gibi: yavaş, ama kürek senin. Böylesine kimse ‘zorladın’ diyemez.”  
  ↳ *etki:* Hikmet +2  → `n38`
`n38` **Yaylalı Zeynep:** “Hangisini seçersek seçelim, Bafra’da görüşürüz. Bir şey daha: yolda iki şey bıraktılar bana; ikisi de senin.”  → `n39`
`n39` *Zeynep önce kekik yeşili küçük bir kâğıt uzatır; tonik şişesinin mantarına sarılıymış.*  → `n40`
`n40` ✉ **Defne:** _Sedef iyi. Sen? — D._  → `n41`
`n41` *Notta ne Murad’ın adı var ne Göreme’nin. Defne söylediklerinin yanında söylemediklerini de yazıyor.*  → `n42`
`n42` *İkincisi Sivas’tan, ocak küllüyle kirlenmiş bir zarf. Parmaklarında kül kalır; kâğıdın kenarı örs kokuyor.*  → `n43`
`n43` ✉ **Demirci Dursun Usta:** _Çırak. Düğün ocakla aynı aya düştü; ocak yüzünden erteledim. Gelmezsen anlarım; gelirsen örs hazır. Tak._  → `n44`

**Sahne 4 — Cemil’in feneri**

`n44` *Lokantadan çıkarken rıhtımın ucunda küçük bir ışık seçersin: Cemil, babasının fenerini ucundan ucuna taşıyor; sisin içinde tek sıcak nokta.*  → `n45`
`n45` *Çocuk seni görünce durmaz; fenerin camını bir kez daha siler. ‘Babam uyandığında feneri yanık görsün.’*  
  ↳ *etki:* **Perde biter** `sp_18_borc_kayiklari`

#### `dlg_sp19_hayalet_kadirga` — Sisteki Hayalet Kadırga

*Perde:* `sp_19_hayalet_kadirga` · *Yer:* `node_samsun` · *Başlangıç:* `n01` · *40 düğüm, 11 seçenek, 665 sözcük (≈ 4.6 dk)* · Üç feneri söndürüp kadırgayı beklerler; pruvada Murad’ın kervan arması; seçim: kılıç (dövüş) ya da fener kodu (köken varyantı: örs ritmi / kervan çanı / kekik) ve açık eller (barış); mürettebat eski kervancılar ve kefilsizler; Ferhat’ın kancası: seyir defteri yalnız sana.


**Sahne 1 — Sis, fenersiz gölge, kürek sesi**

`n01` *Gece. Temel’in kayığı rıhtımdan açılmış; üç feneri de söndürülmüş. Sis o kadar koyu ki küreği suda değil, havada çekiyorsun sanırsın.*  
  ↳ *etki:* ipucu-sunum `fener_sondu`  → `n02`
`n02` **Reis Temel:** “Ha, şimdi konuşuyoruz. Daha önce dinliyordum. Fener yok, ses yok; uşağum, bu gece nefes bile borçtur.”  → `n03`
`n03` *Zeynep kıçta, kemençe kılıfını kucağına almış; peçesinin kenarı sisle ıslak. Parmakları kılıfın kenarında bir ezgiyi sayıyor.*  → `n04`
`n04` *Önce kürek sesi: yavaş, düzenli, dinleyen. Sonra su yarılır. Sisin içinden kara bir gölge yükselir: ışıksız bir kadırga.*  → `n05`
`n05` *Pruvada solmuş boya: bir sıra deve, hepsi aynı ipe bağlı; en öndekinin boynunda tek bir kandil. Kandil yanmıyor.*  → `n05b`
`n05b` **Yaylalı Zeynep:** “Otuzdan fazla kürek. Bunlar tekne değil, tayfa; sessizlikleri yılların işi. Hafif nefes al, ama dik dur.”  → `n06`
`n06` **Reis Temel:** “Korkma, sakinleş. Ben ikisini de aynı anda yaparım, uşağum.”  → `n07`
`n07` **Ferhat Reis:** “Dur. Fenersiz gelen, fener bilir. Ad söyle. Bir fener: dur.”  → `n08`
`n08` *Güvertede gölgeler: otuz kadar kişi, ellerinde ne olduğu seçilmeyen şeyler. Ferhat pruvada, tek başına, kıpırdamıyor.*  → `n09`
`n09` **Yaylalı Zeynep:** “Çabuk karar ver. Kürekler beklemez.”
  - ▸ **[Yiğitlik]** “Kılıcı çek: ‘Biz sizi bulduk.’ (Bedel: dövüş; Ferhat’ın güveni gecikir)” → `f1`
  - ▸ **[Hikmet]** “Fener kodunu çal: Murad’ın öğrettiği.” → `n20`  *etki:* Hikmet +2
  - ▸ **[Merhamet]** “Silahları indir, elleri aç. (Bedel: ilk hamleyi onlara bırakırsın)” → `m1`  *etki:* Merhamet +2
  - ▸ **[Kurnazlık]** “Önce Temel konuşsun; ben arkada kalırım. (Bedel: Temel’in sırtına yük)” → `k1`
`k1` **Reis Temel:** “Ha, ben mi? Tamam. Efendiler, biz hamsi tüccarıyız; bu sis de bizim malımız, kimseye satmıyoruz.”  → `k2`
`k2` **Ferhat Reis:** “Fenersiz gelen şaka yapmaz. Ad söyle ya da kod. Bir fener dur der, iki fener tamam, üç fener tehlike.”  → `k3`
`k3` *Temel dümene bakar gibi gökyüzüne bakıyor. Şaka tutmadı; ışığı açman gerek.*
  - ▸ **[Yiğitlik]** “Kılıcı çek: ‘Biz sizi bulduk.’ (Bedel: dövüş; Ferhat’ın güveni gecikir)” → `f1`
  - ▸ **[Hikmet]** “Fener kodunu çal: Murad’ın öğrettiği.” → `n20`  *etki:* Hikmet +2
  - ▸ **[Merhamet]** “Silahları indir, elleri aç. (Bedel: ilk hamleyi onlara bırakırsın)” → `m1`  *etki:* Merhamet +2
`f1` *Kılıcı çekersin; kayık sallanır. Sisin içinde kürekler kalkar, çelik çelikle buluşur.*  
  ↳ *etki:* bayrak `flag_kadirga_dovus`; ipucu-sunum `kadirga_savas`  → `f2`
`f2` *Kısa, adaletsiz bir çarpışma: kimse kimseyi seçemiyor, herkes sisle dövüşüyor. Düşen bir fenerin ışığında yüzüğün iç yüzü parlar.*  → `f2b`
`f2b` *Tayfadan biri omzundan yaralanıp düşer. Zeynep kemençeyi bırakıp sargı bezine uzanır; elleri ilk kez peçeden hızlı.*  → `f2c`
`f2c` **Reis Temel:** “Ha, kavga ettik. Kimse kazanmadı, uşağum; sis kazandı.”  → `f3`
`f3` **Ferhat Reis:** “Dur! Üç fener: tehlike. O iz… pruvadaki arma. Kılıcın iyi; elin, kervanın eli. Bu gece yeter.”  
  ↳ *etki:* Yiğitlik +2  → `n30`
`m1` *Silahını kayığın dibine bırakırsın, ellerini açarsın. Temel küreği kaldırır; sular bir an durulur.*  → `m2`
`m2` **Ferhat Reis:** “Elleri boş olan çok; adı olan az. Ad söylemem istemem. Kod. Bir fener: bekle.”  → `n20`

**Sahne 2 — Fener kodu: köken**

`n20` *Kapaklı fenerin kapağını tutarsın. Murad’ın sana öğrettiği kod ışıkla söylenir: kaç kez, ne kadar uzun açacağın belli.*
  ↳ *yönlendirme:* köken=blacksmithApprentice → `o_d` | köken=youngCaravaneer → `o_k` | köken=travelingHerbalist → `o_s` | varsayılan → `o_d`
`o_d` *Örs ritmi: üç vuruş, bir bekleyiş. Kapağı üç kez açıp kapatır, dördüncüde karanlık bırakırsın. Murad’ın ocak başında öğrettiği ritim.*  → `n21`
`o_k` *Kervan çanı: uzun, kısa, uzun. Kapağı yarım nefes açar, bir an kapatır, yeniden açarsın. Murad’ın seni yolda yetiştirdiği düzen.*  → `n21`
`o_s` *Bir tutam kuru kekiği fenere atarsın; ışık yeşile döner, koku sisin içinden ışıktan önce varır. Murad’ın seni ot kokusuyla yetiştirdiği dil.*  → `n21`
`n21` **Ferhat Reis:** “Kod… Kâğıtta yok; kulakta, gözde, burunda var. Bunu Murad’dan başkası öğretmez. İki fener: tamam.”  
  ↳ *etki:* bayrak `flag_kadirga_baris`; ipucu-sunum `fener_kodu`  → `n22`
`n22` *Kadırgada iki fener birden yanar; kürekler yatar. Sisin içinden sana doğru bir halat atılır.*  → `n22b`
`n22b` **Reis Temel:** “Ha, iki fener. Sonunda biri ‘tamam’ dedi. Bu gece nefes alabiliriz, uşağum.”  → `n30`

**Sahne 3 — Mürettebat**

`n30` *Güvertede otuz kadar yüz: eski kervancılar, hanı elinden alınmış hancılar, kefilsiz bir ebe. Hepsi fenersiz, hepsi sisin dilini bilir.*  → `n30b`
`n30b` *Yaşlı bir kürekçi yüzüğünü görünce şapkasını çıkarır; tek söz etmeden küreğine döner.*  → `n31`
`n31` **Ferhat Reis:** “Murad’ın ağıdır bu kadırga; Heyet’in değil. Sandık taşırım, mektup taşırım, insan taşırım. Fenersiz, ama sahipsiz değil.”  → `n32`
`n32` **Ferhat Reis:** “Pruvadaki arma Murad Usta’nın kervanından kalma. Boyayı sökmedim: tanıyan tanır. Üç yıldır tek kandil sönük.”  → `n32h`
`n32h` **Ferhat Reis:** “Sor. Kısa sor; sis uzun soruya kızar.”
  - ▸ **[Hikmet]** “Neden fenersiz geçiyorsunuz?” *(bir kez)* → `h1`
  - ▸ **[Merhamet]** “Bu insanlar kim? Hepsi senin tayfan mı?” *(bir kez)* → `h2`
  - ▸ **[Kurnazlık]** “Murad’ı en son ne zaman gördünüz?” *(bir kez)* → `h3`
  - ▸ “Yeter. Temel bekliyor.” → `n33`
`h1` **Ferhat Reis:** “Fener ışık verir; ışık avcıyı çağırır. Heyet’in gözü fener sayar. Biz sis sayarız. Bir fener.”  → `n32h`
`h2` **Ferhat Reis:** “Hancıdır, kervancıdır; kefili çekilmiş, hanı elinden alınmış insanlar. Murad hepsini bir ağa bağladı. Bir fener.”  → `n32h`
`h3` **Ferhat Reis:** “Üç yıl önce, bu güvertede. Sandıkları yükledi, ‘fener yakmayın’ dedi. Sonra ses yok. İki fener.”  
  ↳ *etki:* ilişki Ferhat Reis +2  → `n32h`
`n33` **Reis Temel:** “Ha, demek benim gördüğüm hayalet buymuş. Hayalet bu kadar kalabalık olunca insan korkmaz, utanır, uşağum.”  → `n34`
`n34` *Ferhat’ın bakışı bir an Zeynep’in peçesinde durur. Hiçbir şey demez; Zeynep peçesinin altında kısık bir ezgi mırıldanır.*  → `n35`
`n35` **Ferhat Reis:** “Bu gece sandık taşımadık. Yol payı: tayfanın ortak kesesi. Murad’ın izini sürene eksik olmaz.”  
  ↳ *etki:* +95 akçe; ipucu-sunum `kese_aldin`  → `n36`
`n36` *Temel Ferhat’ın tayfasıyla tokalaşırken Ferhat sana eğilir; sesi sisin içinde ancak sana ulaşıyor.*  → `n37`
`n37` **Ferhat Reis:** “Seyir defterini ancak sana veririm; Temel’in kulağı duymasın. Borcu olanın kulağı, alacaklının kulağıdır. İki fener.”  
  ↳ *etki:* **Perde biter** `sp_19_hayalet_kadirga`

#### `dlg_sp20_seyir_defteri` — Kadırganın Seyir Defteri

*Perde:* `sp_20_seyir_defteri` · *Yer:* `node_samsun` · *Başlangıç:* `n01` · *48 düğüm, 14 seçenek, 810 sözcük (≈ 5.6 dk)* · Gizli koyda Ferhat seyir defterini kısa, fener-sayılı cümlelerle okur: sandıklar Heyet’in gerçek kefalet defterleri, Bafra’dan hanlar zinciriyle Gülek Hanı mahzenine; tonik şişeleri Göreme çıkışlı; son sayfada Mahmut’un adıyla Heyet onay mührü. Zeynep peçeli ulak olduğunu söyler (kalp 60: ‘ben getirdim’). Ferhat Deniz Yıldızı Pusulası’nı verir; kanca: ‘Göreme’ye uğra; Defne her şeyi söylemeyecek — suçlama onu.’


**Sahne 1 — Gizli koy: seyir defteri**

`n01` *Sabaha karşı. Ferhat sizi kayalıkların ardındaki gizli bir koya getirmiş; kadırga gündüzleri burada sazlığa benziyor.*  
  ↳ *etki:* ipucu-sunum `gizli_koy`  → `n02`
`n02` *Temel tayfayla güvertede çay içiyor; Zeynep kıçta, kemençe kılıfının yanında. Ferhat seni kaptan kamarasına çağırır.*  → `n03`
`n03` **Ferhat Reis:** “Fenersiz yolun defteri bu. Kısa okurum; uzun okuyan feneri görünür kılar. Dinle, sonra sorarsın.”  → `n04`
`n04` *Defterin kapağı deri, kenarları tuz yemiş. Ferhat parmağını kapağın üstünde bir fener gibi tutar; sonra açar.*
  ↳ *yönlendirme:* bayrak `flag_kadirga_baris` → `n04b` | bayrak `flag_kadirga_dovus` → `n04a` | varsayılan → `n04c`
`n04a` **Ferhat Reis:** “Dün gece kılıç çektin. Kılıcı severim; ama defter kılıçla okunmaz. İki fener.”  → `n05`
`n04b` **Ferhat Reis:** “Dün gece elini silaha götürmedin. Defter böyle ellere verilir. İki fener.”  → `n05`
`n04c` **Ferhat Reis:** “Sisten çıkan, defteri de okur. Dinle. İki fener.”  → `n05`
`n05` **Ferhat Reis:** “Birinci sayfa. Üç yıl önce, güz sonu: sekiz sandık, mühürsüz. Yükün adı kefalet defteri; Heyet’in gerçeği. Bir fener.”  → `n06`
`n06` *Heyet’in gerçeği: halka gösterilen defterlerin altındaki asıl kayıtlar. Murad onları Heyet’in elinden çıkarmış.*  → `n07`
`n07` **Ferhat Reis:** “İkinci sayfa. Bafra kıyısında indirdik. İki ulak vardı; biri peçeli. Yüzünü kimse görmedi. İki fener.”  → `n08`
`n08` *‘Biri peçeli.’ Aklına kıçtaki kadın gelir. Ferhat bakışını defterden ayırmıyor; ayırmamakla bir şey söylüyor.*  → `n09`
`n09` **Ferhat Reis:** “Üçüncü sayfa. Yol: Kızılırmak boyu, hanlar zinciri. Her handa bir kilit, bir söz. Son durak: Gülek Hanı, mahzen. Üç fener.”  → `n10`
`n10` **Ferhat Reis:** “Dördüncü sayfa. Sandıkların arasında tonik şişeleri: yirmi şişe, Göreme çıkışlı. Neden, sormadım. İki fener.”
  - ▸ **[Hikmet]** “Defne’nin toniğine benziyor. Mantarı yeşil iple sarılı mıydı?” → `n10a`
  - ▸ **[Kurnazlık]** “İlaç yüküne Heyet bakmaz. Şişeler örtüydü.” → `n10b`
  - ▸ **[Merhamet]** “Bu kadar yolu hastalar için mi çıktılar?” → `n10c`
`n10a` **Ferhat Reis:** “Yeşil iple sarılıydı; mantara kekik dokunmuştu. Şişeyi tanıyorsan, şişeyi gönderen de seni tanır. İki fener.”  → `n11`
`n10b` **Ferhat Reis:** “Doğru. İlaç yükü açılmaz; hastalık korkusu mühürden güçlüdür. Murad bunu bilirdi. İki fener.”  → `n11`
`n10c` **Ferhat Reis:** “Hastalar için de, örtü için de. Bir şişe iki iş görür; Murad iki işi bir araya koymayı severdi. İki fener.”  → `n11`
`n11` **Ferhat Reis:** “Son sayfa. Ruhsat Heyeti onay mührü. Ad: Mahmut. ‘Usulen onaylanmıştır.’ Navlun Heyet’ten ödenmiş. Üç fener.”  → `n12`
`n12` *Mahmut: Sivas’ta tebliği okuyan, her cümleyi ‘usulen’ diye bağlayan memur. Mührü şimdi gizli bir kadırganın defterinde.*  
  ↳ *etki:* ipucu `clue_seyir_defteri`
  - ▸ **[Hikmet]** “Heyet kendi defterlerinin kaçırılmasını mı onayladı?” → `n12a`
  - ▸ **[Merhamet]** “Mahmut bunu bilerek mi imzaladı?” → `n12b`
  - ▸ **[Yiğitlik]** “Mahmut’un karşısına çıkacağım. Mührün hesabını soracağım.” → `n12c`
`n12a` **Ferhat Reis:** “Mühür gerçek, yük gerçek, niyet başkaydı. Murad, Heyet’in usulünü Heyet’e karşı kullanırdı. İki fener.”  → `n13`
`n12b` **Ferhat Reis:** “Defter söylemez; ben de sormadım. Sorulacaksa Mahmut’a sorulur. Gözünü ondan ayırma. Üç fener.”  → `n13`
`n12c` **Ferhat Reis:** “Çık. Ama önce sandıkların nerede olduğunu gör; mühür ona gider, yük sana. Sıra önemlidir. İki fener.”  → `n13`
`n13` **Ferhat Reis:** “Navlun ödenmiş; artan para yük sahibinin. Yüzük sende, usul bu. Al: yüz seksen beş akçe. Bir fener.”  
  ↳ *etki:* +185 akçe; bayrak `flag_defter_sandik_yolu`; ipucu-sunum `kese_aldin`  → `n14`
`n14` *Ferhat defteri kapatır. Haritana yeni bir ad düşer: Gülek Hanı; güneyde, Toroslar’ın boğazında, sandıkların uyuduğu bir mahzen.*  → `n20`

**Sahne 2 — Zeynep’in itirafı**

`n20` *Güvertede, kıçta Zeynep. Kemençe kılıfı dizinde; peçesinin kenarını iki parmağıyla düzeltiyor. Defter kapanınca ilk o konuşur.*  → `n21`
`n21` **Yaylalı Zeynep:** “Ferhat okurken bana baktı, ben de peçemin ardından ona. Defterde benden söz var, değil mi?”
  - ▸ **[Hikmet]** “Peçeli ulak sensin. Mektubun mumu kekik kokuyordu; senin yay mumun gibi.” → `n22a`
  - ▸ **[Merhamet]** “Seni suçlamaya gelmedim. Yükü yalnız taşımışsın.” → `n22b`  *etki:* ilişki Yaylalı Zeynep +3
  - ▸ **[Yiğitlik]** “Dolandırma. Sandıklar nerede, Murad nerede?” → `n22c`
  - ▸ **[Kurnazlık]** “Ferhat da sen de aynı ağdansınız. Bana neyi saklıyorsunuz?” → `n22d`
`n22a` **Yaylalı Zeynep:** “Mektubu kemençe kutusunda taşıdım; koku kâğıda geçti. Murad’ın mumu da kekik yeşili: ikisini ancak burun ayırır.”  → `n23`
`n22b` **Yaylalı Zeynep:** “Yük yalnız taşınmaz; ama taşıyan yalnız kalır. Yine de duydum. Kemençe, dinleyene yay uzatır.”  → `n23`
`n22c` **Yaylalı Zeynep:** “Murad’ın nerede olduğunu söylemem. Yalan da söylemem; sorun bana dönerse susarım.”  → `n23`
`n22d` **Yaylalı Zeynep:** “Ağ geniş; ben yalnız bir ipin ucuyum. Ucu çekersen gerisi gelmez; ipin ucu kendini bilir.”  → `n23`
`n23` *Zeynep kemençenin yayını kılıfa yatırır. Sesi alçalır; peçenin ardında bir nefes tutuyor, sonra bırakıyor.*
  ↳ *yönlendirme:* minRelationship={'npc_karadeniz_zeynep': 60} → `n24` | varsayılan → `n25`
`n24` **Yaylalı Zeynep:** “Peçeli ulak benim. Sandıkları kadırgaya ben getirdim: üç yıl, yayladan kıyıya, kemençe kutusunda. Ne taşıdığımı sormadım.”  → `n24b`
`n24b` **Yaylalı Zeynep:** “Murad bana ‘yüz açma’ dedi. Bir kez açtım; o gün taşıdığım mektup ele geçti. Bedelini başkası ödedi.”  → `n24c`
`n24c` *Kemençenin tellerine dokunur ama çalmaz. Bazı sessizlikler, ezginin en ağır perdesidir.*  → `n26`
`n25` **Yaylalı Zeynep:** “Peçeli ulak benim. Murad bana ‘yüz açma’ dedi; ben de açmadım. Ötesini söylemem. Yalan da söylemem; reddederim.”  → `n26`
`n26` *Zeynep peçesinin kenarını bir kez daha düzeltir. Parmaklarında ilk kez, itiraf etmiş bir elin sakinliği var.*  → `n30`

**Sahne 3 — Akdeniz yolu: Gülek’e doğru**

`n30` *Gün ağarır. Kadırga koydan çıkmaya hazır; Temel kayığını yedeğe bağlatmış, tayfa halat çekiyor. Ferhat seni küpeşteye çağırır.*  → `n31`
`n31` **Ferhat Reis:** “Önce Bafra: pruva kutusu orada. Kutu geçmedir; ağaç ‘evet’ demeden açılmaz. Ahşap bilen biri gerek. Bir fener.”
  - ▸ **[Hikmet]** “Neden fenersiz geçiyorsun, Ferhat?” *(bir kez)* → `n31a`
  - ▸ **[Kurnazlık]** “Kutuyu açamazsam? (Bedel: Murad’ın bıraktığı yerinde kalır)” *(bir kez)* → `n31b`
  - ▸ **[Merhamet]** “Güneye sen de gel. Gülek’i tek başıma bulamam.” *(bir kez)* → `n31c`
  - ▸ “Bafra’ya yol alalım.” → `n32`
`n31a` **Ferhat Reis:** “Eskiden kervancıydım. Sisli bir gecede tayfamı kaybettim; fener yoktu, ses yoktu. Fenersizliğin bedelini öğrendim.”  → `n31a2`
`n31a2` **Ferhat Reis:** “Şimdi fenersiz geçerim; çünkü ışığı en iyi, onsuz kalan bilir. Kimse sisle yalnız kalmasın. Üç fener.”  → `n31`
`n31b` **Ferhat Reis:** “Açılır. Geçme kızgınlıkla değil, damarla çözülür. Ağacın damarına inen, kutunun içine iner. İki fener.”  → `n31`
`n31c` **Ferhat Reis:** “Ben denizin adamıyım; Gülek dağın. Ama ağımın ucu oraya uzanır. Seni orada fenerle karşılayan çıkar. Bir fener.”  
  ↳ *etki:* ilişki Ferhat Reis +3  → `n31`
`n32` **Ferhat Reis:** “Murad’ın bıraktığı bu: Deniz Yıldızı Pusulası. Kapağında yıldız, iğnesinde sabır. Benim değil, senin. İki fener.”  
  ↳ *etki:* + `item_deniz_pusulasi`×1  → `n33`
`n33` *Kapağı açarsın: iğne bir an titrer, sonra kuzeyde durur. İç yüzde sekiz uçlu bir yıldız kazılı.*  → `n34`
`n34` **Reis Temel:** “Ha, pusula! Kuzeyi gösterir, uşağum. Benim dümenim ise hep eve çeker; ikisi bir arada gidince yol şaşmaz.”  → `n35`
`n35` **Reis Temel:** “Kamarada ne konuşuldu, sormam. Bafra’da Bekir’in töreni de var; aynı rıhtım, iki iş. Sen yalnız gözünü aç.”  → `n36`
`n36` *Zeynep yayla yoluna dönmeden önce kıyıda durur. Kemençe sırtında; rüzgâr peçesini bir an dalgalandırır, sonra yerine oturur.*  → `n37`
`n37` **Yaylalı Zeynep:** “Biz ‘söylemem’ diyenler yalan söylemeyiz; yalnız kapıyı aralık bırakırız. Kemençe yaylaya, sen güneye.”  → `n38`
`n38` **Yaylalı Zeynep:** “Göreme’ye uğra. Defne sana her şeyi söylemeyecek — suçlama onu.”  
  ↳ *etki:* ipucu `clue_zeynep_goreme`; **Perde biter** `sp_20_seyir_defteri`

#### `dlg_sp21_pruva_kutusu` — Pruva Kutusu

*Perde:* `sp_21_pruva_kutusu` · *Yer:* `node_bafra_hani` · *Başlangıç:* `n01` · *61 düğüm, 16 seçenek, 1069 sözcük (≈ 7.4 dk)* · Zanaat sınavı (Kapı III): pruva kutusu çivisiz geçmedir; ahi düğümü çözülür, kama için doğru ağaç (kayın: buharla kendi isteğiyle bükülen) ve damar yönü seçilir; Parça III (RIZA) ve ağın kasası çıkar. Temel’in kefaleti taşta sessiz kalır; imzasını ve tayfasının borcunu açıkça söyler, Bekir’e ‘hayır’ der; Bekir kendi defterini okur; kefalet törenini tamamlar. Karar D06: defter tanığa teslim edilir (yak / sat / Ahi mahkemesi). Ferhat L4’ü verir.


**Sahne 1 — Pruva kutusu: kereste ve geçme**

`n01` *Bafra Hanı kıyısı. Kadırga karaya çekilmiş; pruvasında, Murad’ın armasının altında, çivisiz bir ahşap kutu duruyor.*  
  ↳ *etki:* ipucu-sunum `bafra_kiyisi`  → `n02`
`n02` **Ferhat Reis:** “Pruva kutusu. Üç yıldır dokunulmadı. Çivi yok, menteşe yok, kilit yok; yalnız bir ip ve bir ahi düğümü. Bir fener.”  → `n03`
`n03` **Ferhat Reis:** “Düğüm Ankara usulü; Ankaralı bir usta yollamıştı. Düğümü çözmek kolay. Zor olan, ağacın ‘evet’ demesi. İki fener.”  → `n04`
`n04` *Düğüm, kilimde öğrendiğin düğüm: tut, bırak, sıkma. Parmakların yolunu kendiliğinden bulur; ip gevşer, kutunun ağzı görünür.*  → `n06`
`n06` **Reis Temel:** “Kutunun kaması kayıp; yerine ağaç gerek. Çivi çakılmaz burada: ağaç ağaca ‘evet’ der, öyle durur. Ormancılığın yirmiyi buldu mu?”  
  ↳ *etki:* görev başlar `q_ustalik_ahsap`
  - ▸ “Elimi sürerim. (Ormancılık 20)” *(koşul: minSkill={'forestry': 20})* → `n07`
  - ▸ “Önce ağaç bilgimi artırayım.” → `n06x`
`n06x` **Ferhat Reis:** “Ağaç beklemeyi bilir, kutu da. Hazır olunca gel; kıyıda kadırga, kadırgada fener. Bir fener.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`
`n07` *Üç ağaç kıyıya dizili: köknar, kayın, meşe. Temel her birine bir an dokunur; babasının ellerini taklit eder gibi.*  → `n08`
`n08` **Reis Temel:** “Köknar akıl, kayın gövde, meşe söz derler. Kama hangisinden olsun? Kutunun ‘evet’ diyeceği ağacı seç, uşağum.”
  - ▸ **[Yiğitlik]** “Meşe. Sert, söz gibi; sözünden dönmez.” *(bir kez)* → `n08a`
  - ▸ **[Kurnazlık]** “Köknar. Hafif, kolay işlenir; vakit kazanırız.” *(bir kez)* → `n08b`
  - ▸ **[Hikmet]** “Kayın. Buharla bükülür, bükülünce tutar.” → `n09`  *etki:* Hikmet +2
  - ▸ **[Merhamet]** “Üçünü de avucuma alıp dinlerim.” → `n08c`  *etki:* Merhamet +2
`n08a` **Reis Temel:** “Meşe söz tutar ama bükülmez, uşağum. Bükülmeyen ya kırar ya kırılır. Rıza, kırılganlık değildir.”  → `n08`
`n08b` **Ferhat Reis:** “Köknar esner; fazla esner. Her ele ‘evet’ der. O ‘evet’ rıza değil, kolaylıktır. İki fener.”  → `n08`
`n08c` *Üç ağacı avucuna alırsın. Köknar her sıcağa meyleder, meşe direnir; kayın ise elini tanır gibi hafifçe ısınır.*  → `n09`
`n09` **Reis Temel:** “Kayın. Kimse zorlamadı; buharla kendi isteğiyle döndü, döndüğü yerde durdu. Ağacın ‘evet’i böyle olur.”  → `n10`
`n10` *Kamayı yuvaya oturtursun. Ters yönden bastırınca kıpırdamaz; kutu ‘hayır’ diyor. Damarın yönüne çevirirsin: ‘tık’. Hiçbir şey zorlanmadı.*  
  ↳ *etki:* ipucu-sunum `pruva_acildi`  → `n12`
`n12` *İçinde yağlı bir bezde gri-yeşil bir taş: Parça III. Yüzünde kayın damarı gibi dallanan ince bir desen; uyuyor.*  
  ↳ *etki:* + `item_parca_riza`×1; ipucu-sunum `parca_uykuda`  → `n13`
`n13` **Ferhat Reis:** “Taşın altında ağın kasası: her fenerden bir pay, toplam iki yüz akçe. Murad’ın değil, ağın. Ağ artık seninle. Bir fener.”  
  ↳ *etki:* +200 akçe; ipucu-sunum `kese_aldin`  → `n20`

**Sahne 2 — Temel’in kefalet töreni: ‘rıza’ tarifi**

`n20` *Akşam. Parça III Temel’in avucunda; kıyıda yalnız duruyor. Şakası yok, bakacak dümeni yok; yalnız dalga ve taş.*  → `n21`
`n21` **Reis Temel:** “Taş ‘rıza’ diyor, uşağum. Rıza, ‘hayır’ diyebilen birinin ‘evet’idir. Ben diyemedim. Benim ‘evet’im rıza sayılır mı?”
  - ▸ **[Merhamet]** “Rıza geri alınabilir. ‘Hayır’ demek için geç değil.” → `n21a`  *etki:* ilişki Reis Temel +3
  - ▸ **[Hikmet]** “Taş sınar. Kefil olup olamayacağını o söylesin.” → `n21b`
  - ▸ **[Yiğitlik]** “Bekir’e kıyıda ‘hayır’ de; tayfan arkanda. (Bedel: Bekir’le yüz yüze)” → `n21c`
`n21a` **Reis Temel:** “Geri alınır, ha? Hiç düşünmemiştim. Alırsam ilk geri alacağım şey, kendi imzam olur.”  → `n22`
`n21b` **Reis Temel:** “Sınasın bakalım. Ama taş yalan sevmez, uşağum; ben de ilk kez doğruyu sevmeye çalışıyorum.”  → `n22`
`n21c` **Reis Temel:** “Tayfa arkamda mı? Yarısı Bekir’in defterinde, uşağum. Yine de dik duracağım; sırtım yoksa dümene yaslanırım.”  → `n22`
`n22` *Temel avucunu taşa bastırır. Bir an hiçbir şey olmaz; damar deseni yalnız titrer, kelime belirmez.*  
  ↳ *etki:* ipucu-sunum `parca_sessiz`  → `n23`
`n23` **Reis Temel:** “Sessiz. Rızamın bir ucu Bekir’in defterinde, uşağum; taş onu duyuyor. Saklayarak kefil olunmaz.”  → `n24`
`n24` **Reis Temel:** “Hepinize söyleyeyim: imzam Bekir’in defterinde, tayfamın yarısınınki de. Şakayla örtmedim; şimdi söylüyorum.”  → `n25`
`n25` *Yaşlı bir tayfa halatı bırakır: ‘Biliyorduk, Reis.’ Başka ses yok; bilmek de söylemek de ağırmış.*  → `n26`
`n26` *Kıyıdan tespih sesi: Hacı Bekir iniyor; iki kâtip, koltuğunda kalın defter. Hayır töreni için gelmiş; gözü kıyıdaki kalabalıkta.*  → `n27`
`n27` **Tekne Ağası Hacı Bekir:** “Temel evladım, bu ne telaş? Kefalet de bir borçtur. Kendi yükünü taşıyamayan, başkasınınkini nasıl taşır?”  → `n28`
`n28` *Temel’in dili ‘evet’e kayıyor; kürek gibi, kendiliğinden. Son an dişlerini sıkar; bu kez dümene değil, Bekir’e bakıyor.*  → `n29`
`n29` **Reis Temel:** “Hayır, Ağa. İmzamı geri alıyorum; tayfamınkini de, onlar isterse. O imzayı kimse zorlamadı, ama dileyerek de atmadım.”  → `n30`
`n30` **Tekne Ağası Hacı Bekir:** “İmza geri alınmaz, evladım. Kâğıt kâğıttır; borç da borç. Hayırla başladık, hayırla bitirelim.”  → `n31`
`n31` *Kıyı susmuş. Tayfalar Bekir’le Temel arasında gidip geliyor; tanık sensin, söz senin.*
  - ▸ **[Hikmet]** “Yatak bedeli saklandı. ‘Kimse saklamadı’ der kefalet; sözleşme baştan geçersiz.” → `n32a`
  - ▸ **[Yiğitlik]** “Defterini bu kıyıda aç, Ağa. Herkesin önünde. (Bedel: Bekir seni hatırlar)” → `n32b`
  - ▸ **[Merhamet]** “Baban çıplak kaldı. ‘Kimse çıplak kalmasın’ dediğin bu muydu, Ağa?” → `n32c`
  - ▸ **[Kurnazlık]** “Son sayfa sonradan okunurmuş. Şimdi okuyalım; kulağı çok olanın hesabı da çok olur.” → `n32d`
`n32a` **Tekne Ağası Hacı Bekir:** “Yazılıydı, evladım; son sayfada. Okumayan, saklanmış sanır. Tespih ilerliyor, ama sesi öncekinden ince.”  → `n33`
`n32b` **Tekne Ağası Hacı Bekir:** “Gösteriş, evladım; hayır gösteriş istemez. Ama sen bu kıyının ahalisini sayıyorsun. Ben de seni sayıyorum.”  → `n33`
`n32c` **Tekne Ağası Hacı Bekir:** “Babamı bana hatırlatma, evladım. Çıplak kalan o idi; ben herkesi giydirdim. Kime ne yazdığımı sormadım, doğru.”  → `n33`
`n32d` **Tekne Ağası Hacı Bekir:** “Kulak çok olunca hesap da çok olur, evet. Yalnız hesap kimden sorulur, evladım: defterden mi, tutandan mı?”  → `n33`
`n33` **Reis Temel:** “‘Hayır zorla olmaz’ demiştin, Ağa. Kimse seni zorlamıyor. Defterini aç, kendi ağzınla oku.”  → `n34`
`n34` *Bekir defteri açar. Her satırda kıyıdan bir ses: bir ad, bir ‘biliyorum’, bir ‘eyvah’. Yatak bedeli satırına gelince kimse nefes almaz.*  → `n35`
`n35` **Tekne Ağası Hacı Bekir:** “Altmış bir kayık. Yüz kırk imza. Günlüğü bir akçe… Bu kadar uzunmuş, evladım. Babam görse, kendi eliyle yırtardı.”  → `n36`
`n36` *Temel yeniden avucunu taşa koyar. Bu kez elinde titreme yok.*  → `n37`
`n37` **Reis Temel:** “Bir: rızam var, kimse zorlamadı. İki: bedelini biliyorum, kimse saklamadı. Üç: tayfamın her ‘evet’i, ‘hayır’ diyebildiği gün başlar.”  → `n38`
`n38` *Taşın damarları kayın dalı gibi dallanır; kelime kendiliğinden belirir: RIZA. Temel’in avucunda süt rengi bir iz doğar.*  
  ↳ *etki:* bayrak `flag_kefalet_samsun`; ipucu-sunum `parca_uyandi`  → `n39`
`n39` **Reis Temel:** “Ha! Hayır demek, hamsi tavasından hafif çıktı, uşağum. Yalnız ağzım tuzlu; yarın şaka da edemeyebilirim.”  → `n40`
`n40` **Ferhat Reis:** “Fenersiz tayfa da tanıktır; bugünün sözü uçmaz. Rıza, fener gibi: söner, yeniden yakılır. Bir fener.”  → `n50`

**Sahne 3 — Karar D06: Bekir’in defteri; mektup #4**

`n50` *Tören bitince Bekir defteri kıyıdaki sandık kapağına bırakır. Elleri titremiyor; titreyecek hâli kalmamış.*  → `n51`
`n51` **Tekne Ağası Hacı Bekir:** “Kefalet töreninde eski yazı tanığa bırakılır, evladım; usul bu. Yak, sat, ver; ben bir daha dokunmam.”  → `n52`
`n52` **Tekne Ağası Hacı Bekir:** “Gülek’te sigorta satan bir Rüstem Ağa var; defterime hep göz dikti. Sana dört yüz akçe öder. Ben olsam alırdım.”  → `n53`
`n53` **Reis Temel:** “Kararı sen ver, uşağum. İmzam da içinde; yanarsa ilk ben hafiflerim, kalırsa ilk ben yorulurum.”  → `n54`
`n54` *Defter kollarında ağır. Kıyıdakilerin kimi seni, kimi defterin kapağını izliyor; herkes bir şey bekliyor.*
  - ▸ **[Yiğitlik]** “Yak. (Borçlular nefes alır; delil kalmaz)” → `n60y`  *etki:* bayrak `flag_bekir_defter_yak`; Yiğitlik +8
  - ▸ **[Kurnazlık]** “Rüstem’e sat. (+400 akçe; güven kaybı; Rüstem koz kazanır)” → `n60s`  *etki:* bayrak `flag_bekir_defter_sat`; Kurnazlık +8
  - ▸ **[Hikmet]** “Ahi mahkemesine ver. (Muhakeme’de delil +2; Bekir’in kini)” → `n60a`  *etki:* bayrak `flag_bekir_defter_ahi`; Hikmet +8
`n60y` *Defteri sandık kapağında açıp çakmağı yaklaştırırsın. Sayfalar kıvrılır; yatak bedeli satırı en son yanar. Biri ağlıyor, biri gülüyor.*  
  ↳ *etki:* ipucu-sunum `defter_yandi`  → `n61y`
`n61y` **Tekne Ağası Hacı Bekir:** “Defter yanınca ne kalırmış, evladım? Kül. Hep merak etmiştim. Bu kadar hafif olduğunu bilseydim, taşımazdım.”  → `n62y`
`n62y` **Reis Temel:** “İmzam da yandı, uşağum; ilk kez nefes aldım. Yalnız yarın biri ‘kanıt nerede?’ derse yüzümüze kül üfler.”  → `n71`
`n60s` *Defteri bezle sarıp Ferhat’ın ulağına verirsin: Gülek’e, Rüstem Ağa’ya. Kıyıda tek ses, tespihin durması.*  → `n61s`
`n61s` **Tekne Ağası Hacı Bekir:** “Rüstem’e… İyi akıl, evladım. Ama güven bir kez satılınca iki kez ödenir. Hayırlı olsun.”  → `n62s`
`n62s` **Reis Temel:** “Sattın. Hesabı bilirsin, uşağum; yalnız defterde bizim adlarımız da var. Yüzüne bakmak için biraz zaman lazım; darılma.”  → `n71`
`n60a` *Defteri bezle sarar, mühürlersin: Ankara’ya, Ahi mahkemesine. Kıyıdakiler nefesini bırakır; yaşlı bir kadın dizlerinin üstüne çöker.*  → `n61a`
`n61a` **Tekne Ağası Hacı Bekir:** “Ahi’ye. Süleyman’ın yanına… İyi. Hesap kapıdan sorulur, evladım; ben kapıya gelirim. Tespihim yanımda.”  → `n71`
`n71` **Ferhat Reis:** “Pruva kutusu bu kıyıdan çıkmaz; konuşan olursa fener söner. Ama sana bir şey var: ‘Kutu açılırsa ver’ dedi Murad. Fenersiz taşıdım.”  → `n72`
`n72` *Deri kılıflı, balmumu mühürlü bir mektup. Mühürün kokusu kekik değil; sıcak, kuru bir koku: kimyon.*  → `n73`
`n73` ✉ **Murad (mektup):** _Evlat, güney kokuyla konuşur. Kimyon ‘geçit açık’ der, safran ‘tehlike’, karabiber ‘yalan’._  → `n74`
`n74` ✉ **Murad (mektup):** _Her kokuyu aynı kâseye koyarsan hepsi yemek olur, hiçbiri anlam._  → `n75`
`n75` ✉ **Murad (mektup):** _Gülek’te Belkıs var. Ona yalan söyleme; eksik söylersen anlar, yalan söylersen mağara unutmaz. — M._  → `n76`
`n76` **Ferhat Reis:** “Güneye. Baharatın şifresi yolu açar. Fenerle değil, burunla okunur o yol. İki fener.”  
  ↳ *etki:* açılır `node_mersin`; açılır `node_tarsus`; açılır `node_liman_hani`; açılır `node_camliyayla`; **Perde biter** `sp_21_pruva_kutusu`

