# Kısım 7 — Dönüş · ana diyaloglar

> **Bu dosya üretilmiştir** (`calc/sd_dlg_k7.py` → `build_dialogue.py ana`); düzenlemek için kaynak betiği düzenleyin. Taslak metindir **[Ö]**: oyun içinde oynanmadı, okuma testi yapılmadı.
> Düğüm kimlikleri (`n12`), seçenek etiketleri (**[Ton]**), koşullar ve etkiler (bayrak, ipucu, eşya, ilişki, özellik) veri paketindeki `dialogues_ana.json` ile birebirdir.
> Anlatıcı satırları *italik*, konuşmalar “tırnak içinde”, mektup ✉ ile gösterilir. 7 diyalog · 325 düğüm · 4966 sözcük (tüm dallar dahil).

#### `dlg_sp43_kapi_yolu_goreme` — Kapı Yolu: Göreme’nin Altı

*Perde:* `sp_43_kapi_yolu_goreme` · *Yer:* `node_goreme` · *Başlangıç:* `n01` · *43 düğüm, 12 seçenek, 643 sözcük (≈ 4.4 dk)* · Pusula altı hanı tek ışık yoluna bağlar (Kapı Yolu); Aksaray tüneli ağzında Kızıl Ölçü memurları ‘ölçü dışı yük’ der; Defne Rıfat’ın ‘madde on dört’ belgesiyle geçirir. İniş: Aydın’ın iki feneri (Eleni), Ayşe’nin ‘Hasan için tonik değil, soru’ kâğıdı; taze kekik–yağ kokusu (`clue_murad_hayatta`); ‘Gelmeni istedim ama inmeni istemedim’. Kadim Taş Bekçi (köken varyantı): kaideyi 2 demir külçeyle onar ya da devir; Murad’ın eski yol harçlığı +140; kandil yanıyor.


**Sahne 1 — Kapı Yolu: Aksaray’ın ağzı**

`n01` *Mektubu cebine koyup pusulayı açarsın: altı nokta yanıyor, aralarında ince bir ışık çizgisi. İğne Aksaray’a dönmüş.*  
  ↳ *etki:* ipucu-sunum `kapi_yolu`  → `n02`
`n02` *Sivas, Ankara, Samsun, Mersin, Aydın, İstanbul: altı kandil tek ipe dizili. Işık bir gecelik yolu bir adıma çeviriyor.*  → `n02b`
`n02b` *Pusula açık kaldıkça altı handan birinin kandili yanıyorsa o kapıdan inip çıkabilirsin: Kapı Yolu artık senin yolun.*  → `n03`
`n03` *Aksaray’ın taş ocağı yamacında bir tünel ağzı. İki Kızıl Ölçü memuru bir tartı çubuğunu kapının önüne germiş.*  → `n04`
`n04` *‘Ölçü dışı yük,’ diyor biri; çubuğunu heybendeki pirinç gövdeye dayıyor. ‘Tartıya. Harç ödenmeden geçilmez.’*
  - ▸ **[Hikmet]** “Hangi madde? Göster, okuyalım.” → `n05a`
  - ▸ **[Yiğitlik]** “Çubuğu çek. Yük değil, yol bu.” → `n05b`
  - ▸ **[Kurnazlık]** “Kefilsiz yükü sayıyorsunuz; kefilli yükü kim sayıyor?” → `n05c`
`n05a` *Memur defterini karıştırıyor; madde bulamıyor, bulamayınca sesi yükseliyor. Yükselen ses madde yerine geçmiyor.*  → `n06`
`n05b` *Çubuğa elini koyarsın. Memur bırakmıyor, bırakmayınca da kıpırdatamıyor; iki el bir süre öyle dikilir.*  → `n06`
`n05c` *Memurun yüzü bir an çekiliyor: ‘kefil’ bu sabah anılmayacak sözlerden. Defterine bir şey yazıyor, gözünü kaldırmıyor.*  → `n06`
`n06` *Yamaçtan kekik kokusu iniyor. Defne elinde mühürlü bir kâğıtla geliyor; sana bakmıyor, kâğıdı memurlara uzatıyor.*  → `n07`
`n07` **Defne:** “Rıfat Bey’in yazısı. Madde on dört: altı kefilli yük ölçüye bağlı değil. Oku.”  → `n08`
`n08` *Memurlar mührü ışığa tutuyor: Muhtesib’in mührü, Muhtesib’in ‘madde’si. Çubuk iniyor; biri Defne’ye bakıp başını eğiyor.*  → `n08b`
`n08b` *Tünelin ağzı açık. Defne yine de kâğıdı katlamıyor; avucunda tutuyor.*
  - ▸ **[Kurnazlık]** “Rıfat Bey bunu neden yazdı?” *(bir kez)* → `n08c`
  - ▸ **[Hikmet]** “Madde on dört gerçek mi, Defne?” *(bir kez)* → `n08d`
  - ▸ “Yürüyelim.” → `n09`
`n08c` **Defne:** “Maddeye sığınan adam, bir kez maddenin iyi yanında durmak ister. Başkâtip duymasın.”  → `n08b`
`n08d` **Defne:** “Gerçek. Rıfat Bey madde uydurmaz; yalnız hangisinin okunacağını seçer.”  → `n08b`
`n09` *Tünele girersiniz. Defne bir adım önde yürüyor; seni beklemiyor, ama kapıyı da kapatmıyor.*  → `n10`

**Sahne 2 — Defne’nin bekleyişi**

`n10` *Tünel aşağı kıvrılıyor; yumuşak taşta kandil nişleri. Defne yürürken kekik ayıklıyor: eli dalgın, gözü sert.*  → `n11`
`n11` **Defne:** “Aydın’ın ışığı bu sabah iki kez yandı. Eleni’nin iki gemisi fener yakmış: Kapı Yolu’na ‘yoldasın’ diyor.”  → `n12`
`n12` **Defne:** “Efes’ten bir sandık geldi. İncir. Altında kâğıt: ‘Hasan için tonik değil, soru gönderiyorum.’ Cevabı yazamadım.”  → `n13`
`n13` *Tünelin dibinden bir koku geliyor: kekik, yağ, bu sabah doldurulmuş bir kandilin isi. Mektup bir şey; koku başka bir şey. Taze.*  
  ↳ *etki:* ipucu `clue_murad_hayatta`  → `n14`
`n14` **Defne:** “Gelmeni istedim. Ama inmeni istemedim.”
  - ▸ **[Yiğitlik]** “Baştan beri biliyordun, Defne. Üç yıl.” → `n15a`
  - ▸ **[Hikmet]** “Neden inmemi istemedin? Aşağıda ne var?” → `n15b`
  - ▸ **[Merhamet]** “Sustuğun her gün sana da ağır geldi.” → `n15c`  *etki:* ilişki Defne +3
`n15a` **Defne:** “Evet. Üç yıl. Kekik sıkılmaz, hafifçe ezilir; ben sıktım. Şimdi konuşmayalım.”  → `n16`
`n15b` **Defne:** “Bir yatak var. Yanında başka bir yatak. Bunu şimdi sormanı istemiyorum. Sonra soracaksın, biliyorum.”  → `n16`
`n15c` **Defne:** “Ağırdı. Sır kalbe de iner, ayağa da. Ben yürümeye devam ettim; durmayı bilmiyordum.”  → `n16`
`n16` *Defne susuyor; susması bir kapı kapanır gibi. Aranızdaki sessizlik tünelden daha dar.*  → `n20`

**Sahne 3 — Taş Bekçi**

`n20` *Tünelin dibinde taş bir bekçi oturuyor: iki insan boyunda, yüzü rüzgârdan yenmiş. Sağ elinde kırık bir ölçü çubuğu.*  → `n21`
`n21` **Defne:** “Murad’ın son kilidi. Kadim Taş Bekçi. Kaidesi çatlak; yoksa çoktan çekilirdi.”  → `n22`
`n22` *Bekçi’ye bakışın, kim olduğunu ele veriyor.*
  ↳ *yönlendirme:* köken=blacksmithApprentice → `o_d` | köken=youngCaravaneer → `o_k` | köken=travelingHerbalist → `o_s` | varsayılan → `o_d`
`o_d` *Çatlağa bir çırağın gözüyle bakarsın: sıcak dökülürse tutar, soğuk dökülürse çatlar. Taş demiri kabul eder.*  → `n22d`
`n22d` **Defne:** “Murad da çatlağa böyle bakardı. Önce taşa, sonra insana.”  → `n23`
`o_k` *Kaidenin kenarında deve ipine bağlı bir sıra çizgi: Altın Kervan’ın eski arması. Bekçi bir kervanın nöbetçisiymiş.*  → `n22k`
`n22k` **Defne:** “Bu ipi bilirim; adını söylemem. Sormayı Murad’a bırak.”  → `n23`
`o_s` *Bekçi’nin göğsünde kuru bir kekik demeti sıkışmış. Birisi taşa hep kekik bırakıyor: bu bekçiye iyi bakılıyor.*  → `n22s`
`n22s` **Defne:** “Kekiği ben bırakıyorum, her hafta. Taş da bir hasta sayılır; nöbet tutan hasta.”  → `n23`
`n23` *Çatlak iki külçeye yetecek genişlikte. Defne kenara çekilmiş, bekliyor.*
  ↳ *yönlendirme:* eşya `item_demir_kulce`×2 → `n25` | varsayılan → `n24`
`n24` **Defne:** “Külçen yok. Bende iki tane var; Murad her kapıya yedek demir bırakırdı. Al.”  
  ↳ *etki:* + `item_demir_kulce`×2  → `n25`
`n25` *Bekçi kıpırdamıyor; yalnız sen kıpırdarsan kıpırdayacak gibi. Elindeki kırık çubuğun üstünde altı çentik var.*
  - ▸ **[Hikmet]** “Çubuğa bak: Bekçi neyi ölçüyor?” *(bir kez)* → `n26`
  - ▸ **[Merhamet]** “Kaideyi demirle onar. (2 demir külçe)” → `n30`  *etki:* − `item_demir_kulce`×2; bayrak `flag_tas_bekci_onar`; Merhamet +6
  - ▸ **[Yiğitlik]** “Kaideyi kır; Bekçi devrilsin. (Dövüş)” → `n40`  *etki:* bayrak `flag_tas_bekci_dovus`; Yiğitlik +6; ipucu-sunum `tas_bekci_dovus`
`n26` *Çubuk Kızıl Ölçü’den eski; altı çentik, altı kapı. Bekçi ölçü bekçisi: ölçüleni değil, ölçülemeyeni koruyor.*  → `n25`
`n30` *İki külçeyi Defne’nin körüğünde kızdırıp çatlağa dökersin. Demir taşa sızıyor, taş demiri içine alıyor.*  → `n31`
`n31` *Bekçi’nin çenesinden toz dökülüyor. Bir şeyi bırakır gibi, yavaşça kenara çekiliyor.*  → `n50`
`n40` *Çubuğu çatlağa saplarsın; çatlak yürüyor. Bekçi iki elini kaldırıyor; taş taşa vuruyor, tünel zangırdıyor.*  → `n41`
`n41` *Üçüncü darbede kaide ayrılıyor. Bekçi yan yatıp devriliyor; Defne tek söz etmeden kekik torbasını göğsüne bastırıyor.*  → `n50`
`n50` *Kaidenin altında yağlı bir bez kese: Murad’ın eski yol harçlığı. Üstünde tek satır: ‘Evlat, dönüşe.’*  
  ↳ *etki:* +140 akçe  → `n51`
`n51` *Tünelin dibinde küçük bir kandil yanıyor. Birinin hâlâ ona yağ doldurduğu belli.*  
  ↳ *etki:* **Perde biter** `sp_43_kapi_yolu_goreme`

#### `dlg_sp44_murad` — Murad

*Perde:* `sp_44_murad` · *Yer:* `node_goreme` · *Başlangıç:* `n01` · *50 düğüm, 11 seçenek, 783 sözcük (≈ 5.4 dk)* · Yeraltı odası: kekik demetleri, iki yatak (Zehra’nın avucundaki süt rengi iz = Büyük Koğuş’takiler; `clue_murad_zehra`); Murad’ın ilk cümlesi sessizlik, ikincisi ezberlediği tek cümle ‘Seni çırak olarak değil, kefil olarak seçtim’, sonra sakarlık (‘Ben… şey. Önce otur.’); köken varyantı: örs / yol / ot, ortak sözcük ‘tav’; altı Parça altı kefile, Belkıs’a ayrı söz; pusula alarmdı (`clue_murad_alarm`); hub: Zehra, mektuplar önceden yazılmış (yalan itirafı), Altın Kervan (Hagop–Karakaş–Ömer–Aldo–Murad; Matteo’ya ima), Defne’nin sustuğu. KARAR D12: affet (merhamet +8) / yüzleş (yiğitlik +8) / şart koş (hikmet +10). Murad ilk iki sahne Perde’sinde ‘karım’ demez: yalnız ‘Zehra’. Kanca: ‘Ahit Metni kapağın altında. Önce Defne’yi dinle.’


**Sahne 1 — Yeraltı odası**

`n01` *Taş basamaklar bir odaya açılıyor. Tavan kekik demetlerinden yeşil bir gökyüzü; hava ılık, reçine ve süt kokuyor.*  
  ↳ *etki:* ipucu-sunum `murad_odasi`  → `n02`
`n02` *İki yatak yan yana, ortalarında tek bir kandil. Soldaki yatakta bir kadın uyuyor; nefesi ancak seçiliyor.*  → `n03`
`n03` *Avucundaki süt rengi iz, Büyük Koğuş’takilerin aynısı. Adı Zehra; Murad’ın eşi. Defne kapıda, elleri kekik ayıklıyor.*  
  ↳ *etki:* ipucu `clue_murad_zehra`  → `n04`
`n04` *Sağdaki yatakta oturan adam kâğıt gibi ince. Elleri dizinde, hâlâ demirci eli. Kalkmak istiyor; kalkamıyor.*  → `n05`
`n05` **Defne:** “Murad. Geldi. Ben götürmedim; kendi indi.”  → `n06`
`n06` *Uzun bir sessizlik. Murad ağzını açıp kapatıyor, ellerine bakıyor; sözcük orada yazılıymış gibi. Kandil çıtırdıyor.*  → `n07`
`n07` **Murad:** “Seni çırak olarak değil… kefil olarak seçtim.”  → `n07b`
`n07b` *Murad kendi sesini duyunca gözlerini kısıyor. Yıllarca ezberlediği tek cümle buydu; gerisi yok. Elleri dizinde kenetleniyor.*  → `n07c`
`n07c` **Murad:** “Ben… şey. Bunu sonra söyleyecektim. Önce otur. Hayır, önce — sen neden geldin?”
  - ▸ **[Merhamet]** “Seni görmeye. Mektubu sonra konuşuruz.” → `n08a`
  - ▸ **[Yiğitlik]** “Cevap için. Üç yıldır kimse bana bir şey anlatmadı.” → `n08b`
  - ▸ **[Hikmet]** “Pusula çağırdı. Ama aramak başka; seni ben aradım.” → `n08c`
`n08a` **Murad:** “Sonra… evet. Hep bir sonra vardı. Otur, evlat; şu tabureye, ateşe yakın.”  → `n09`
`n08b` **Murad:** “Haklısın. Cevabı kısa vermeyeceğim; kısa verirsem yine yalan olur. Otur.”  → `n09`
`n08c` **Murad:** “Aramak başka, evet. Pusula çağırır; aramayı… şey, ancak insan yapar. Otur.”  → `n09`
`n09` *Tabureye oturuyorsun. Murad’ın elleri dizinde titriyor: nasırlar yerinde, parmaklar incelmiş. Defne kapıdan ayrılmıyor.*  → `n09b`
`n09b` **Murad:** “Büyümüşsün. Yani… yorgunsun; ama büyümüşsün. Mektupta bunu güzel yazardım. Burada… sözcükler dilimde dönüp duruyor.”  → `n09c`
`n09c` **Defne:** “Her akşam kapıya baktı. Pusula döndüğü geceden beri. Bugün ilk kez yatağa değil, sana bakıyor.”  → `n10`

**Sahne 2 — Neden sen**

`n10` **Murad:** “Çırak bir iş öğrenir; kefil bir ağırlık taşır. Seni ikincisi için seçtim. Nedenini… şey, ocaktan, yoldan, otlardan anlarsın.”
  ↳ *yönlendirme:* köken=blacksmithApprentice → `o_d` | köken=youngCaravaneer → `o_k` | köken=travelingHerbalist → `o_s` | varsayılan → `o_d`
`o_d` **Murad:** “Sana önce örsü verdim. Demir dövülmeden anlaşılmaz; insan da. Sana tavını anlatamadım, çünkü kendi tavımı bilmiyordum.”  → `n11`
`o_k` **Murad:** “Seni yolda yetiştirdim. Yol insanı tavlar: ne ateşte kalır, ne soğukta. Ben soğuğa kaçtım; sen kaçma.”  → `n11`
`o_s` **Murad:** “Sana ot kokusunu öğrettim. Ot da tavını bilir: ne çok ezilir, ne az. Ben çok ezdim… kendimi.”  → `n11`
`n11` **Murad:** “Altı Parçayı altı kefile verdim: rıza onlarda kalsın diye. Hepsini bir elde toplayacak biri gerekti; zorlamadan, rızayla. Sen.”  → `n12`
`n12` **Murad:** “Belkıs’a ayrı bir söz borçluyum. Ne olduğunu o söyler; sen dinle. Mağara sözünü unutmaz; bir söz de ona.”  → `n13`
`n13` **Murad:** “Pusulayı alarm olarak kurdum: Kapı Taşı kazılırsa dönsün diye. Seni çağıran ben değildim, evlat; o aletti.”  
  ↳ *etki:* ipucu `clue_murad_alarm`  → `n14`
`n14` **Murad:** “Kazılmasaydı, Hagop’un hanında çay içerdin. İyi bir hayat. Seni ondan ben kopardım. Af dilemeyeceğim; dilesem ucuz kalır.”  → `n14b`
`n14b` **Murad:** “Ellerim eskisi gibi değil. Tavı kaçmış demir gibi: sert, ama kırılgan. Defne her sabah kekikle ovuyor. Ocağa dönsem… belki.”  → `n20`

**Sahne 3 — Soru ve karar D12**

`n20` *Zehra’nın nefesi odanın saati. Murad bekliyor; Defne bir adım geride, elleri kekiğe vermiş.*
  - ▸ **[Merhamet]** “Zehra’yı anlat, usta.” *(bir kez)* → `n21`
  - ▸ **[Kurnazlık]** “Mektupların hepsi önceden mi yazıldı?” *(bir kez)* → `n22`
  - ▸ **[Yiğitlik]** “Altın Kervan kimdi? Karakaş’ı tanıyor muydun?” *(bir kez)* → `n23`
  - ▸ **[Hikmet]** “Defne neden sustu?” *(bir kez)* → `n24`
  - ▸ “Söyleyeceğimi söyleyeceğim.” → `n30`
`n21` **Murad:** “Zehra… Altı gönüllüden biri. Ben ‘acele etmeyelim’ dedim; o ‘açlar bekliyor’ dedi. Haklıydı da… yanılıyordu da.”  → `n21b`
`n21b` **Murad:** “Onun uykusu derinleştikçe benim ellerim inceliyor. Hangisi sebep, hangisi sonuç, bilmiyorum. Mumumuz bir; ikimizin.”  → `n21c`
`n21c` *Murad’ın bakışı yatağa dönüyor. Defne kekiği ayıklamayı bırakıyor; elleri bir an boşta kalıyor.*  → `n21d`
`n21d` **Defne:** “Sabah önce Zehra’nın nefesini sayarım. Sonra onunkini. Sayılar aynıysa rahatlarım. Rahatlamamam gerek.”  → `n20`
`n22` **Murad:** “Evet. Sorularını tahmin ettim, cevaplarını önceden yazdım. Yanındaymış gibi yaptım. Yanında olamadım, evlat.”  → `n22b`
`n22b` **Murad:** “Yazarken yalan değildi. Sana ulaştığında yalan oldu. Kendime şunu söyledim: yükü tek başıma taşırsam kimse bir daha uyumaz.”  → `n22c`
`n22c` *Murad ellerine bakıyor. Bu kez sözcük bulamıyor; Defne kapıdan hafifçe başını sallıyor: devam et.*  → `n20`
`n23` **Murad:** “Beş kişiydik: Hagop, Karakaş, Ömer, Aldo, ben. Mühür taşımazdık; söz taşırdık. ‘Altın Kervan’ derlerdi. On altı yıl söz yetti.”  → `n23b`
`n23b` **Murad:** “Kara Kış’ta yetmedi. Karakaş başka yola saptı, Ömer dağa çıktı, Aldo borca battı, Hagop han tuttu. Ben… buraya.”  → `n23c`
`n23c` **Murad:** “Aldo’nun oğlu Matteo seninle mi? Rotamı sattığını biliyorum. Kızmadım; borç ağırdı, defter ağır. Ona söyle.”  → `n20`
`n24` **Murad:** “Ona ben söyledim: ‘sır tutmak korur.’ Yanılmışım. Üç yıl tek başına taşıdı. Gerisini kendisi anlatsın; benim ağzımdan olmaz.”  → `n20`
`n30` *Murad hükmünü bekliyor; Zehra’nın nefesi araya giriyor. Defne gözlerini kaçırmıyor, bu kez.*
  - ▸ **[Merhamet]** “Affet: ‘Yükü birlikte taşırız.’ (Muhakeme’de tam tanıklık; Defne rahatlar)” → `n40`  *etki:* bayrak `flag_murad_affet`; Merhamet +8
  - ▸ **[Yiğitlik]** “Yüzleş: ‘Sen kaçarken biz uyuduk.’ (Tanıklık kısmî; Zehra konuşulmaz)” → `n50`  *etki:* bayrak `flag_murad_ceza`; Yiğitlik +8
  - ▸ **[Hikmet]** “Şart koş: ‘Muhakeme’de herkesin önünde durursun.’ (Af yarım kalır)” → `n60`  *etki:* bayrak `flag_murad_sart`; Hikmet +10
`n40` **Murad:** “Af… Bu sözcüğü hak etmedim. Kapıya bırakılmış ekmek gibi alıyorum: yemek için, saklamak için değil.”  → `n41`
`n41` *Murad ilk kez ayağa kalkmayı başarıyor. Elini omzuna koyuyor; eli titriyor, nasırlar yerinde.*  → `n42`
`n42` **Murad:** “Muhakeme’de ne sorarlarsa anlatırım. Kaçışımı da. Tav tutmayan demir bir gün çatlar, evlat; ben çatladım.”  → `n43`
`n43` **Defne:** “Ona böyle bir cümleyi üç yıldır kimse söylemedi. Söylemedim de.”  → `n70`
`n50` **Murad:** “Evet. Ben kaçarken siz uyudunuz. Kaçarken mektup yazdım; mektup da bir kaçıştı.”  → `n51`
`n51` *Murad başını eğiyor, ellerine bakıyor; bu kez bakışını kaldırmıyor. Defne tek söz etmiyor.*  → `n52`
`n52` **Murad:** “Tanıklık edeceğim. Ama Zehra’yı konuşmam; adı benim hesabım değil. Tavımı ancak bu kadar tutabiliyorum.”  → `n53`
`n53` *Defne’nin elleri kekikte duruyor. Haklı bulduğunu da, acıdığını da yüzünden okuyamıyorsun.*  → `n70`
`n60` **Murad:** “Çıkarım. Bu odadan çıkar, herkesin önünde dururum. Af ise senin hakkın: sonra verirsin ya da vermezsin.”  → `n61`
`n61` **Murad:** “Tav soğuyunca anlaşılır, evlat. Sıcakken verilen söz de, sıcakken verilen af da çatlar.”  → `n62`
`n62` *Defne başını hafifçe sallıyor: ilk kez ‘evet’ der gibi. Murad havada yarım bir söz bırakıp yutuyor.*  → `n70`
`n70` **Defne:** “Bir şey söylemem gerek. Ama bu odada değil; Zehra duyar. Duymaz, ama duyar.”  → `n71`
`n71` **Murad:** “Ahit Metni kapağın altında. Önce Defne’yi dinle, evlat.”  
  ↳ *etki:* **Perde biter** `sp_44_murad`

#### `dlg_sp45_defnenin_sirri` — Defne’nin Sırrı

*Perde:* `sp_45_defnenin_sirri` · *Yer:* `node_goreme` · *Başlangıç:* `n01` · *53 düğüm, 17 seçenek, 718 sözcük (≈ 5.0 dk)* · KALP 60 ‘Zehra’nın adı’: mağara kandili; ‘Zehra’ya bakıyorum’ itirafı; Zehra Defne’nin teyzesi, ‘sus, korur’ evi; hub: çocukluk (merhamet) / Şifaiye mürekkebi = Murad’ın mektupları (hikmet) / tonik sandıkları = Murad’ın ağı (kurnazlık); S2: `flag_defne_takip` → öfke (Defne kapanır), `flag_defne_guven`/varsayılan → rahatlama; S3: Murad bastonla gelir (tanık düeti: Defne Murad’ın yarım cümlesini bitirir); KANAL Nusret kâğıdı (‘evde bakım’: Zehra ‘huzurlu’, adres boş, imza Nusret); ilişki seçimi: affet (barışma) / mesafe koy (barışma yok) / birlikte plan (barışma + ortak yük). Murad ‘karım’ demez (P44–P45). Kanca: ‘Bu kez sırrı birlikte taşıyalım.’


**Sahne 1 — Mağara kandili**

`n01` *Defne seni yatak odasından çıkarıp yan mağaraya götürüyor. Taş oyukta tek kandil; kurutma ipinde kekik, nane, civanperçemi.*  → `n01b`
`n01b` *Oturmuyor. Elleri bir demet kekiği ayıklıyor; konuşacak bir şey arıyormuş gibi dalları tek tek eliyor.*  → `n02`
`n02` **Defne:** “Zehra’ya bakıyorum.”  → `n03`
`n03` **Defne:** “Üç yıldır her sabah. Avucundaki iz bu kış bileğine çıktı. Her yeni parmak boyu, benim bir gecem.”  → `n04`
`n04` **Defne:** “Zehra benim teyzem. Adını bu mağarada ilk kez ‘teyzem’ diye söylüyorum.”  
  ↳ *etki:* ipucu `clue_defne_itiraf`  → `n05`
`n05` **Defne:** “Beni o büyüttü. Ben altı yaşındayken uykuya yattı. Evde herkes fısıldadı: ‘sus, korur.’ Neyi, kimden; söylemediler.”  → `n06`
`n06` **Defne:** “Murad bana ‘sır tutmak korur’ dedi. Ben de korudum: onu, teyzemi, seni. Seni korurken sana yalan söyledim.”  → `n07`
`n07` *Defne kekiğin dalını ezmeden bırakıyor. Konuşmak onu hafifletmemiş; yalnızca açığa çıkarmış.*
  - ▸ **[Merhamet]** “Altı yaşında… O zaman seni kim avuttu?” *(bir kez)* → `n10`
  - ▸ **[Hikmet]** “Mektupların mürekkebi senden mi çıkıyordu?” *(bir kez)* → `n11`
  - ▸ **[Kurnazlık]** “Tonik sandıkları Murad’ın ağıydı, değil mi?” *(bir kez)* → `n12`
  - ▸ “Devam et, Defne.” → `n20`
`n10` **Defne:** “Kimse. Bir kedi vardı; ona anlattım, kimseye söylemedi. Sır tutmayı ondan öğrendim.”  → `n10b`
`n10b` **Defne:** “Kekiği de o evde sevdim. Tavanda kurur, altında büyürsün. Şimdi tavanı ben asıyorum.”  → `n07`
`n11` **Defne:** “Benden. Şifaiye kâtipleri kekik buharında okunan mürekkep kullanır. Murad onu mektuba çevirdi; ben kaynatırım, ben katlarım.”  → `n11b`
`n11b` **Defne:** “Gökçepınar’da zarfı buharda ben açtım; kimin eli olduğunu biliyordum. Biliyordum, sustum. Zincir: ben, Zeynep, Hagop.”  → `n07`
`n12` **Defne:** “Evet. Her sandık bir yatak başına gider; bedelini ödeyemeyen ailelere. Şişe uyutmuyor, yaşatıyor. Tarif Murad’ın, eller benim.”  → `n12b`
`n12b` **Defne:** “İzimi gizlemedim; kekik zaten kendini ele verir. Bilen biri bir gün gelirdi. Sen geldin.”  → `n07`

**Sahne 2 — Takip ya da güven**

`n20` *Defne kandile dönüyor. Han avlusundaki geceyi düşünüyor; sen de. Aranızda Gökçepınar’dan beri taşıdığı sessizlik duruyor.*
  ↳ *yönlendirme:* bayrak `flag_defne_takip` → `n21t` | bayrak `flag_defne_guven` → `n21g` | varsayılan → `n21g`
`n21t` *Defne gözlerini kandilden ayırmıyor. Sesi yükselmiyor; yalnızca kısalıyor.*  → `n22t`
`n22t` **Defne:** “Han avlusu. Sandığın arkası. Ayak sesin kekiğe karıştı. Bildim.”  → `n23t`
`n23t` **Defne:** “Sustum. Sır bendeydi, kâğıt sende. Ama izlenmek… sırdan ağır geldi.”  → `n24t`
`n24t` *Defne dalı eziyor; koku birden keskinleşiyor. Kızınca sessizleşen biri, sessizliğini kekiğe dökmüş.*
  - ▸ **[Merhamet]** “Haklısın. Sormam gerekirdi. Özür dilerim.” → `n25t1`  *etki:* ilişki Defne +4
  - ▸ **[Yiğitlik]** “İzledim; çünkü saklayan sendin. İkimiz de aynı hatadayız.” → `n25t2`  *etki:* ilişki Defne -3
  - ▸ **[Hikmet]** “Sormadan izlemek de, sormadan susmak da aynı hata. Konuşalım.” → `n25t3`  *etki:* ilişki Defne +2
`n25t1` **Defne:** “Özür kolay söylenir. Ama duydum. Kekik gibi: hemen değil, yavaş yavaş kokar.”  → `n30`
`n25t2` **Defne:** “Aynı değil. Ben ağır olanı taşıdım. Ama konuşuyoruz; bugünlük bu yeter.”  → `n30`
`n25t3` **Defne:** “Aynı hata. Belki. İlk adımı ben attım, itiraf ettim. İkincisi sende.”  → `n30`
`n21g` *Defne omuzlarını indiriyor; ilk kez kekiği bırakıp ellerini açıyor. Avuçları boş ve ürkek.*  → `n22g`
`n22g` **Defne:** “Kâğıdı bana verdin. Sormadın. Bir insanın en çok korktuğu şey, sorulmaktır.”  → `n23g`
`n23g` **Defne:** “Rahatladım. Yalan söylemeyeceğim: korkuyordum. Sormadığın için konuşabiliyorum.”  → `n24g`
`n24g` *Defne gülümsemeye yakın bir şey yapıyor; vazgeçiyor. Bekliyor.*
  - ▸ **[Merhamet]** “Korkman gerekmiyordu. Sır senindi; ben yalnız bekledim.” → `n25g1`  *etki:* ilişki Defne +4
  - ▸ **[Hikmet]** “Güven sorulmadan verilir. Bedelini sonra konuşuruz.” → `n25g2`  *etki:* ilişki Defne +3
  - ▸ **[Yiğitlik]** “Sırrını taşıyabilirim. Taşıyamazsam söylerim.” → `n25g3`  *etki:* ilişki Defne +3
`n25g1` **Defne:** “Bekledin. Bekleyen çok az. Çoğu ya sorar ya gider.”  → `n30`
`n25g2` **Defne:** “Bedeli… biliyorum. Ben de ödemek istiyorum.”  → `n30`
`n25g3` **Defne:** “Taşıyamazsan söylersin. Bu cümleyi bana kimse kurmamıştı.”  → `n30`

**Sahne 3 — Murad kapıda · Nusret’in kâğıdı**

`n30` *Kapıda bir baston sesi. Murad duvara tutunarak geliyor; yüzü kandil ışığında bir kâğıt kadar ince.*  → `n31`
`n31` **Murad:** “Dinlemek istemedim. Kapı ince. Ben… şey, dinledim.”  → `n32`
`n32` **Defne:** “Yatağına dön. Dinlenmen gerek.”  → `n33`
`n33` **Murad:** “‘Sus, korur’ dediğimde sen küçüktün; ben büyüktüm. Yanılan… şey. Yanılan ben… Cümleyi sen bitir, Defne.”  → `n34`
`n34` **Defne:** “Yanılan sendin. Ama korkan da sendin. Ben de. İkimiz birbirimizi korurken ikimizi de susturduk.”  → `n35`
`n35` *Murad’ın bakışı ilk kez ellerinden ayrılıp Defne’nin yüzüne kayıyor. Orada kalıyor.*  → `n36`
`n36` **Murad:** “Sana yük oldum. Tavı kaçan demir ocağa yaslanır; ocak da yanar. Özür dilerim, Defne.”  → `n37`
`n37` **Defne:** “Özrü kabul ediyorum. Yükü değil. Yük paylaşılmadan kabul edilmez.”  → `n40`
`n40` *Defne cebinden katlanmış bir kâğıt çıkarıyor; tereddüt ediyor, sonra masaya, kandilin altına koyuyor.*
  - ▸ **[Hikmet]** “O kâğıt ne?” *(bir kez)* → `n41`
  - ▸ **[Kurnazlık]** “Nusret’i kullanabiliriz: Konsey’e karşı ilk çatlak bu.” *(bir kez)* → `n42`
  - ▸ **[Merhamet]** “Zehra uyandığında ona ne söylemek isterdin?” *(bir kez)* → `n43`
  - ▸ “Söyleyecek başka şey yok. Kararımı vereyim.” → `n50`
`n41` **Defne:** “Şifaiye’nin ‘evde bakım’ kaydı. Zehra: ‘huzurlu’. Adres hanesi boş; bilerek. İmza: Nusret.”  → `n41b`
`n41b` **Murad:** “Nusret… Adresi yazmadı; yazsaydı Konsey kapıyı çalardı. İmzayı kendi eliyle atmış, ama… vicdanı vardı galiba.”  → `n40`
`n42` **Defne:** “Kekik sıkılmaz, hafifçe ezilir; kokusu kendiliğinden gelir. Nusret de öyle. Sıkarsan kırılır.”  → `n40`
`n43` **Defne:** “‘Buradayım.’ Başka bir şey değil. Üç yıldır bunu söylüyorum; duyuyor mu, bilmiyorum.”  → `n40`
`n50` *Üçünüz de susuyorsunuz. Kandil çıtırdıyor. Defne sana bakıyor: soru yok, yalnızca bekleyiş.*
  - ▸ **[Merhamet]** “Affet: ‘Taşımak ağırdı; artık yalnız değilsin.’ (Barışma; Defne açılır)” → `n51`  *etki:* bayrak `flag_defne_barisma`; ilişki Defne +10; Merhamet +3
  - ▸ **[Yiğitlik]** “Mesafe koy: ‘Bundan sonra yarım cevap yok.’ (Barışma yok; Defne kapanır)” → `n55`  *etki:* ilişki Defne -4; Yiğitlik +3
  - ▸ **[Hikmet]** “Birlikte plan: ‘Sırrı üçümüz taşırız: kâğıt, ağ, Zehra.’ (Barışma; ortak yük)” → `n58`  *etki:* bayrak `flag_defne_barisma`; ilişki Defne +8; Hikmet +3
`n51` **Defne:** “Yalnız değil. Bu cümleyi kendime hiç kuramadım. (Susar.) Sen kurdun.”  → `n52`
`n52` *Defne kekiği bırakıyor; ellerini senin ellerinin yanına koyuyor, dokunmadan. Kekik kokusu mağarayı ısıtıyor.*  → `n53`
`n53` **Defne:** “Bu kez sırrı birlikte taşıyalım.”  
  ↳ *etki:* **Perde biter** `sp_45_defnenin_sirri`
`n55` **Defne:** “Tamam.”  → `n56`
`n56` *Defne kekiği toplayıp kalkıyor. Kapıda duruyor; dönmüyor. Murad ona uzanıyor, elini havada bırakıyor.*  → `n57`
`n57` **Murad:** “Zaman ver, evlat. Tav acele edilirse çatlar. Kekik de ezilince kokar; hemen değil.”  → `n57b`
`n57b` **Defne:** “Yarım cevap yok. Soru da yok. Yanında yürürüm; sırrı ayrı taşırım.”  
  ↳ *etki:* **Perde biter** `sp_45_defnenin_sirri`
`n58` **Defne:** “Üçümüz. Sırrın bir adı, bir yeri, bir sayısı var: Nusret’in kâğıdı, tonik ağı, Zehra. Birlikte.”  → `n59`
`n59` **Murad:** “Ben yazarım. Adları, yolları, sayıları. Yazmayı bilirim; konuşmayı… (Ellerine bakar.) Yazmayı bilirim.”  → `n60`
`n60` **Defne:** “Bu kez sırrı birlikte taşıyalım.”  
  ↳ *etki:* **Perde biter** `sp_45_defnenin_sirri`

#### `dlg_sp46_ahit_metni` — Ahit Metni

*Perde:* `sp_46_ahit_metni` · *Yer:* `node_goreme` · *Başlangıç:* `n01` · *41 düğüm, 11 seçenek, 666 sözcük (≈ 4.6 dk)* · Ocak odası: kekik buharıyla kapağın gizli yazısı (‘Kimseye güvenme — bedelini bilmeden’) [iç ses ×3]; altı satır = altı Kapı (Söz/Emek/Rıza/Sır/Vakit/Kefalet), 5. satır matbu ‘ucu açık kalmasın’ + sola yatık elle ‘— bütün aç doyana dek’ (Zümrüt’ün eli: Gülek defterleri / davet kâğıdı); Murad hatanın tarihçesini anlatır: Kara Kış, küçük mühür, altı gönüllü kefil, ‘süre yaz’; hub: altı kişi → Nare = Zümrüt’ün kızı, alt kattaki çay / ‘doyana dek’ nedeni / ‘neden yazdırmadın’; Murad ilk kez ‘karım’ der (P44–45’te yasaktı); kanca: ‘Süresiz ahdi yalnız bitirenler bitirir; biz hâlâ onu bitirmedik.’


**Sahne 1 — Kekik buharı altında**

`n01` *Murad’ın ocak odası: soğuk bir körük, kararmış bir örs, bakır bir kazan. Defne kazana bir avuç kekik atıyor; su fokurduyor.*  → `n02`
`n02` *Pusulanın kapağı örsün üstünde, çiziklerle dolu. İlk günden beri kimseye bir şey söylemeyen o çizikler.*  
  ↳ *etki:* ipucu-sunum `kapak_buhar`  → `n03`
`n03` **Defne:** “Kapağa kekik mürekkebiyle yazdı; üstünü çizdi. Buhar çiziği değil, yazıyı kaldırır.”  → `n04`
`n04` **Murad:** “Çizmek de bir saklamaktır. Ucuz saklamak. Ben… şey, hep ucuz sakladım.”  → `n05`
`n05` *Kazanı örsün yanına çekiyorlar. Buhar kapağın üstünde dolaşıyor; çiziklerin altından yeşil harfler yüzüyor.*  → `n06`
`n06` *Kapağın tam ortasında, Murad’ın el yazısıyla tek satır: ‘Kimseye güvenme — bedelini bilmeden.’*  → `n07`
`n07` *Bir yıl boyunca yarım bir cümleyle yürüdüğünü anlıyorsun. İçinden bir ses konuşuyor.*
  - ▸ **[Hikmet]** “Yarım okumuşum: güvensizlik değil, hesap istemiş.” → `n08a`  *etki:* Hikmet +2
  - ▸ **[Merhamet]** “Beni korumak için yazmış. Kırılmak değil, anlamak gerek.” → `n08b`  *etki:* Merhamet +2
  - ▸ **[Yiğitlik]** “Yarısını saklayan yarısıyla yönetir. Bunu ona söyleyeceğim.” → `n08c`  *etki:* Yiğitlik +2
`n08a` *Güven bir borçtur; bedeli bilinmeden imza atılmaz. Murad ilk dersi kapağa kazımış; ikinci yarısı çiziğin altındaymış.*  → `n09`
`n08b` *Murad ‘güvenme’ dememiş; ‘körü körüne güvenme’ demiş. Cümleyi yarım okuyan yalnız sen değildin; yarım yazan da vardı.*  → `n09`
`n08c` *Yarısını saklayan yarısıyla yönetir. Bunu ona söyleyeceksin; ama önce kapağın gerisini okumak gerek.*  → `n09`

**Sahne 2 — Altı satır, altı Kapı**

`n09` **Murad:** “Altında altı satır var. Gözlerim eskisi gibi değil; sen oku, ben tamamlarım.”  → `n10`
`n10` *Alt yarıda ince, düzgün harflerle altı satır; her satırın başında küçük bir daire. Kara Kış ahdinin metni.*  
  ↳ *etki:* ipucu `clue_ahit_metni`; bayrak `flag_ahit_metni_okundu`  → `n11`
`n11` *Birinci: SÖZ. ‘Ahit ağızdan çıkar; ağız verir, kulak tutar.’ Sivas’ın Kapısı: Hagop’un hanı, çayın başı.*  → `n12`
`n12` *İkinci: EMEK. ‘Ahit elin işiyle ağırlaşır; ağırlığı ağaç da taşır, demir de.’ Ankara: Süleyman’ın kefesi.*  → `n13`
`n13` *Üçüncü: RIZA. ‘Zorla verilen, verilmiş sayılmaz.’ Samsun: Temel’in kayığı, kayın bir kama.*  → `n14`
`n14` *Dördüncü: SIR. ‘Ahdin yükünü bilenin ağzı mühürlüdür; bilmeyen sorar.’ Mersin: Belkıs’ın mağarası.*  → `n15`
`n15` *Beşinci: VAKİT. Matbu satır: ‘Vakit yazılır; ahdin ucu açık kalmasın.’ Yanında, sola yatık bir elle: ‘— bütün aç doyana dek.’*  
  ↳ *etki:* ipucu `clue_ucu_acik`  → `n16`
`n16` **Murad:** “Şablon doğru. Doldurulan… yanlış. ‘Doyana dek’ bir tarih değil, bir umut. Umut ahdin ucunu açar; açık uç bitmez.”  → `n17`
`n17` *Sola yatık el, ölçülü, hiç acele etmeyen. Bu yazıyı bir yerde görmüştün.*
  - ▸ **[Kurnazlık]** “Gülek Hanı defterlerinin parafı. Aynı el: Zümrüt.” → `n18a`  *etki:* Kurnazlık +2
  - ▸ **[Hikmet]** “Davet kâğıdı. ‘Biz’ diye yazan el: Zümrüt.” → `n18b`  *etki:* Hikmet +2
`n18a` **Murad:** “Evet. Zümrüt. O zaman genç bir kâtipti; eli o zaman da ölçülüydü. Kalbi değil.”  → `n19`
`n18b` **Murad:** “Evet. ‘Biz’ diye yazar, ‘ben’ diye düşünür. Hep böyleydi. Kâtiptir; el, onun kendisidir.”  → `n19`
`n19` *Altıncı: KEFALET. ‘Kefil bedeli görür; bedeli görmeyen kefil olamaz.’ İstanbul: Emine’nin tezgâhı.*  → `n20`
`n20` **Defne:** “Her satır bir kapı. Murad ahdin her satırına bir bekçi yerleştirdi. Kekik de altı yaprak gibi: biri eksik, koku eksik.”  → `n21`

**Sahne 3 — Hatanın tarihçesi**

`n21` *Murad örsün kenarına tutunuyor. Defne yanında duruyor, ellerini uzatmıyor; uzatmaması da bir uzatma.*  → `n22`
`n22` **Murad:** “Kara Kış. Yirmi dört kış önce. Heyet’in genç kâtibi eski levhalardan bir küçük mühür öğrenmişti: ambar ahdi.”  → `n23`
`n23` **Murad:** “Altı gönüllü kefil lazımdı: bedeli avuçlarında taşıyacak, uykuya yatacak olanlar. Zehra… elini ilk kaldıran oldu.”  → `n24`
`n24` **Murad:** “Karım. (Susar.) Bu sözcüğü üç yıldır yüksek sesle ilk kez söylüyorum.”  → `n25`
`n25` **Murad:** “‘Süre yaz’ dedim. Ahit de demir gibi: tavı yoksa çatlar. Süre, ahdin tavıdır. Dinlemediler. Dinletemedim.”  → `n26`
`n26` *Murad susuyor. Kazanın buharı kapağın üstünden çekiliyor; yazı yavaş yavaş sönüyor, ama zihninde kalıyor.*
  - ▸ **[Merhamet]** “Altı gönüllü kimdi?” *(bir kez)* → `n30`
  - ▸ **[Hikmet]** “Zümrüt neden ‘doyana dek’ yazdı?” *(bir kez)* → `n40`
  - ▸ **[Yiğitlik]** “Sen neden yazdırmadın? Elin vardı, ağzın vardı.” *(bir kez)* → `n50`
  - ▸ “Hatayı anladım. Şimdi ne yapacağız?” → `n60`
`n30` **Murad:** “Zehra, Nare, bir ebe, bir fırıncı, iki çoban. Adlarını Mühürhane tutar; ben ancak ikisini yüzümle bilirim.”  → `n31`
`n31` **Murad:** “Nare, Zümrüt’ün kızıydı. On yedi yaşında. Zümrüt ‘gönüllü yok’ dedi; kızı elini kaldırdı. Zümrüt ‘hayır’ diyemedi.”  → `n32`
`n32` **Defne:** “Her akşam alt kata taze bir bardak çay iniyor. O bardak Nare’nin.”  
  ↳ *etki:* ipucu `clue_nare_zumrut`  → `n33`
`n33` *Zümrüt’ün ‘biz içmeyiz; çay onun hakkı’ dediği çay, bir kızın hakkıymış. ‘Biz’ dilinin altındaki ağırlık şimdi başka tartılıyor.*  → `n26`
`n40` **Murad:** “‘Doyana dek’ bir söz; ‘şu güne dek’ bir yük. Birini yazarsan kimseyi geri çekmezsin; ötekini yazarsan kendi kızını da.”  → `n41`
`n41` **Murad:** “Yanlış hesap. Ama anne hesabı. Ben de aynı hatayı yaptım: ‘tek başıma taşırım’ dedim; ucunu ben de açık bıraktım.”  → `n26`
`n50` **Murad:** “Vardı. Ağzım yoktu. ‘Süre yaz’ dedim, bir kez. İkinci kez söyleyemedim. Sonra… kaçtım.”  → `n51`
`n51` **Defne:** “Bir kez yetmez. Kekik bile üç suda yıkanır.”  → `n26`
`n60` *Kapak soğuyor, yazı siliniyor. Altı satırın ağırlığı odada kalıyor. İçinden bir ses, hükmünü tartıyor.*
  - ▸ **[Merhamet]** “Zümrüt yalnız hasım değil; bir anne. Bunu unutmamalıyım.” → `n61a`  *etki:* Merhamet +2
  - ▸ **[Hikmet]** “Hata satırda başladı; satırı düzeltmeden kimseyi suçlamam.” → `n61b`  *etki:* Hikmet +2
`n61a` *Düşmanı iki parçaya ayırmak zor: kefen gibi bir sessizlik ve bir bardak sıcak çay. İkisi de aynı ellerden.*  → `n62`
`n61b` *Kefaleti düzeltmek için önce ahdin ucunu bulmak gerek. Uç hâlâ açık; ama artık nerede olduğunu biliyorsun.*  → `n62`
`n62` **Murad:** “Süresiz ahdi yalnız bitirenler bitirir. Biz hâlâ onu bitirmedik.”  
  ↳ *etki:* **Perde biter** `sp_46_ahit_metni`

#### `dlg_sp47_sofranin_hesabi` — Sofranın Hesabı

*Perde:* `sp_47_sofranin_hesabi` · *Yer:* `node_goreme` · *Başlangıç:* `n01` · *37 düğüm, 9 seçenek, 622 sözcük (≈ 4.3 dk)* · Sofra odası: Murad’ın belinde Emine’nin kefalet kuşağı (KANAL); Matteo Murad’a rota satışını itiraf eder (‘silme; borcun adı kalsın, ödemesi sofrada olsun’); Matteo’nun defteri: altı han × 140 kişi = 840 kâse + somun, toplam 5.400 akçe, nakit açığı 800 (seçim: halk / Venedik kredisi / kefil payı) [Sofra bütçesi → P56]; Murad ilkesi ‘rıza olmadan sofra ahdi yerine getirmez’ (clue_sofra_sarti), çıkar çatışması (Matteo ‘önce mal, sonra imza’ ↔ Murad ‘oy önce’ ↔ Defne ‘Murad’ın nefesi kısa’) → 3 çözüm; altı kefilin sofra görevi; Murad’ın çorbası (‘tuzu yetmedi’ = altıncı kaşık) ve baharat işaret dili; riskler: kış, Konsey; Kerem Galata’dan ayrıldı (‘Af dilemek için geç mi?’); kanca: ‘Hesabı yaptım. Sorun hesapta değil; insanlarda.’


**Sahne 1 — Matteo’nun defteri**

`n01` *Sofra odası: uzun bir taş masa, başında Murad; Defne bir adım arkada, elinde kekik çayı. Kapıda Matteo, defteri göğsüne bastırmış.*  → `n01b`
`n01b` *Murad’ın belinde sık dokunmuş bir kuşak. Çözgüsü Kapalıçarşı usulü; tanıyorsun: Emine’nin tezgâhı.*  → `n02`
`n02` **Matteo Conti:** “Usta… Ben şunu biliyorum: seni burada görmeyi çok istedim. Çok da korktum.”  → `n03`
`n03` **Murad:** “Aldo’nun oğlu. Gel… şey, otur. Defterini getirmişsin. Aldo da getirirdi; yatağa bile.”  → `n04`
`n04` **Matteo Conti:** “Güzel kuşak, Usta. Defterime yazarım: çözgü iki kat, fiyat dört kat. (Gülmeye çalışır; olmuyor.)”  → `n04b`
`n04b` **Murad:** “Emine dokudu: ‘kefil de belini bağlar.’ Hediye değil; borç. Her kefalet bir borçtur, Matteo.”  → `n05`
`n05` **Matteo Conti:** “Ben şunu biliyorum: rotanı sattım. On iki yıl önce, babamın borcu için, Rüstem’e. Bunu bu odada söyleyeceğimi sanmazdım.”  → `n06`
`n06` **Murad:** “Biliyordum. Kızmadım; asıl rotayı kimseye vermemiştim. Kopya, kopya kaldı.”  → `n07`
`n07` **Matteo Conti:** “Yine de deftere yazdım: ‘Murad Usta’ya borç: bir rota.’ Silmedim. Silemedim.”  → `n08`
`n08` **Murad:** “Silme. Borcun adı kalsın; ödemesi sofrada olsun.”  → `n09`
`n09` **Defne:** “Yarım saat. Sonra yatak. Murad’ın gücü bu masaya yetmeyecek; hesabı ona göre yap.”  → `n10`
`n10` **Matteo Conti:** “Defteri açıyorum. Altı han, han başı yüz kırk kişi: sekiz yüz kırk kâse çorba, sekiz yüz kırk somun. Tek gece.”  → `n11`
`n11` **Matteo Conti:** “Kâse üç akçe, somun iki; odun, taşıma, mum bin iki yüz. Toplam beş bin dört yüz. Ama bu parayı kimse cebinden vermez.”  → `n12`
`n12` **Matteo Conti:** “Hancı ocağını verir, köylü unu, Yörük odunu, mağara tuzu. Nakit açığı sekiz yüz akçe. Onu nasıl kapatırız, yoldaş?”
  - ▸ **[Hikmet]** “Halka açalım: herkes getirdiği kadar getirsin. (Yavaş; rızalı)” → `n13h`  *etki:* Hikmet +2
  - ▸ **[Kurnazlık]** “Defterini kefil göster: Venedik’ten kredi aç. (Hızlı; faiz görünür)” → `n13k`  *etki:* Kurnazlık +2
  - ▸ **[Merhamet]** “Altı kefil kendi payını getirsin; kimse yük sayılmasın. (Küçük; rızalı)” → `n13m`  *etki:* Merhamet +2
`n13h` **Matteo Conti:** “Halk… (Defteri çevirir.) Yavaş, ama defter bunu sever: kimse borçlu çıkmaz. On gün fazla; yarım kış fazla.”  → `n20`
`n13k` **Matteo Conti:** “Venedik faizi yüzde on iki. Ben şunu biliyorum: faiz de görünür bedeldir. Defterimde yazar; kimse saklamaz.”  → `n20`
`n13m` **Matteo Conti:** “Altı kefil, altı pay: yüz otuz üç akçe. Küçük; ama kimse ‘ben yüklendim’ demez. Defter bunu da yazar.”  → `n20`

**Sahne 2 — Murad’ın ilkesi**

`n20` **Murad:** “Doyurmak yetmez. Rızasız doyurmak zorla yedirmektir. Rıza, ahdin tavıdır: fazlası yakar, azı çiğ bırakır.”  → `n21`
`n21` **Murad:** “Altı han, aynı gece, altı ocak açık; kimse aç yatmasın. Ama her ocağın kefili ‘evet’ demeli. Önce oy; sonra sofra.”  
  ↳ *etki:* ipucu `clue_sofra_sarti`  → `n22`
`n22` **Matteo Conti:** “Yoldaş, defterden konuşuyorum: oy beklemek zaman. Kış kapıda. Hanlara önce haber salalım; kefiller sonra onaylar. Önce mal, sonra imza.”  → `n23`
`n23` **Murad:** “‘Önce mal, sonra imza.’ İlk Kara Kış’ın yöntemiydi: önce ambar açıldı, sonra kefiller uyutuldu. Ben aynı yoldan yürümem.”  → `n24`
`n24` **Defne:** “Murad’ın nefesi kısa. Bu gece karar verin; ama kısa.”  → `n25`
`n25` *Matteo defterin kenarını sıkıyor. Murad’a bakıyor; Defne’ye; sana. Karar masada, senin.*
  - ▸ **[Hikmet]** “Oy önce. Rıza olmadan sofra doyurmaz.” → `n26h`  *etki:* ilişki Murad +4; ilişki Matteo Conti -1; Hikmet +2
  - ▸ **[Kurnazlık]** “Hazırlık hemen başlasın; ilan oydan sonra. Hanlar hazır beklesin.” → `n26k`  *etki:* ilişki Matteo Conti +3; Kurnazlık +2
  - ▸ **[Merhamet]** “Murad’ı yormayalım. Plan yazılı gitsin; kefiller yüz yüze karar versin.” → `n26m`  *etki:* ilişki Defne +3; Merhamet +2
`n26h` **Murad:** “Oy önce. Evet. (Gözlerini sana kaldırır.) Mektupta bunu daha iyi söylerdim.”  → `n27`
`n26k` **Matteo Conti:** “Hazırlık, ilan değildir. Hesabı sevdim. Defterin sağ sayfasına hazırlık, sol sayfasına oy yazarım.”  → `n27`
`n26m` **Defne:** “Yazıyı ben yazarım: kekik mürekkebiyle; yalnız kefil okur. Murad söyler, buhar mühürler.”  → `n27`

**Sahne 3 — Plan ve riskler**

`n27` *Matteo defterin yeni bir sayfasına ‘Sofra’ yazıyor, altına altı sütun çiziyor. Murad kalemi bir an tutuyor, bırakıyor.*  → `n28`
`n28` **Matteo Conti:** “Altı kefil, altı görev: Hagop çayı kaynatır, Süleyman tartıyı tutar, Temel balığı getirir, Belkıs tuzu, Eleni ışığı, Emine kuşağı.”  → `n29`
`n29` **Murad:** “Çorba her handa aynı, aynı sıra. ‘Tuzu yetmedi’ derdim: tuz altıncı kaşıktı. Altıncı oy gelince tuz yeter.”  → `n30`
`n30` **Matteo Conti:** “Haber? Altı hana aynı gün mektup gitmez; Konsey okur. Baharat işaret dili: kimyon altı, sumak bir. Altı han, bir gece.”  → `n31`
`n31` **Defne:** “Riskler. Kış: yollar kapanır. Konsey: aynı gece ocak yakar, ahdi kendi bitirmek ister. Mühür kimin elinde kalır?”  → `n32`
`n32` **Murad:** “Kimsenin. Sofra şartı yerine getirir; ahdi çözmek ayrı iş. O da altı oyla. (Susar.) Sonrası… sonra anlatırım.”  → `n33`
`n33` **Matteo Conti:** “Bir şey daha. Kerem Galata’dan ayrılmış. Bana senin için bir not bırakmış: ‘Af dilemek için geç mi?’ Kime, yazmamış.”
  - ▸ **[Merhamet]** “Hiçbir şey için geç değil. Yaz ona.” → `n34m`  *etki:* Merhamet +2
  - ▸ **[Hikmet]** “Af, geç kalınca değer kazanır. Ama beklemesin.” → `n34h`  *etki:* Hikmet +2
  - ▸ **[Yiğitlik]** “Önce hesabı verecek. Sonra konuşuruz.” → `n34y`  *etki:* Yiğitlik +2
`n34m` **Matteo Conti:** “Yazarım. Defterin kenarına değil; kendi kâğıdıma. Ona ‘geç değil’ yazmak, bana da iyi gelecek.”  → `n35`
`n34h` **Matteo Conti:** “Geç kalan af, erken kalan kinden iyidir. Not ettim; defter ‘geç’ sözcüğünü sever.”  → `n35`
`n34y` **Matteo Conti:** “Önce hesap, sonra af. Defter bu sırayı sever; hesabı yazan kâtip de.”  → `n35`
`n35` **Matteo Conti:** “Hesabı yaptım. Sorun hesapta değil; insanlarda.”  
  ↳ *etki:* bayrak `flag_sofra_plani`; **Perde biter** `sp_47_sofranin_hesabi`

#### `dlg_sp48_goremede_gece` — Göreme’de Gece

*Perde:* `sp_48_goremede_gece` · *Yer:* `node_urgup` · *Başlangıç:* `n01` · *59 düğüm, 12 seçenek, 815 sözcük (≈ 5.6 dk)* · Gece uyarısı (Nuri: Aksaray yolunda meşaleler; kapılarda Üç Gün Kanunu mumları); Konsey’in ziyareti, D11’e göre: TAM → kâtip Zümrüt’ün kapak talebini okur (3 yanıt) / SAHTE → ‘kurşun parça’, yedi atlı (yol eşkıyası kılığında; dövüş ya da barışçıl yanıt) / ATEŞKES → Karakaş yalnız, ak damgalı avuçla denetime gelir; tanık düeti: Karakaş ↔ Murad (‘Rapor: Murad Usta üç yıl önce öldü’; ‘Zümrüt’e borcum var’; ‘Söyleme. Söylersen duyarım; duyarsam yazarım.’); çıkış: köy misafirliği (Üç Gün Kanunu, avuca un izi: flag_goreme_koylu_saklar) ya da Aksaray tüneli (flag_goreme_tunel_kacis); +60 akçe; kanca: Karakaş avuç izine bakar: ‘Bir kefil daha.’ (fs_karakas_bakis → P59).


**Sahne 1 — Gece uyarısı**

`n01` *Göreme’nin peribacaları ay ışığında bir kervan gibi sıralanmış. Köyün her kapısında bir mum: Üç Gün Kanunu’nun ışığı.*  → `n02`
`n02` **Galatalı Nuri:** “Ahbap, duydum ki… yok, söylememeliyim. Ama sen duy: Aksaray yolunda meşaleler. Yedi, sekiz atlı. Biri hiç konuşmuyor.”  → `n03`
`n03` **Defne:** “Kapıdaki mumlar köylünün. Kapıda mum varsa içeride misafir var; üç gün soru yok. Kanunu Yörüklerden almışlar.”  → `n04`
`n04` **Galatalı Nuri:** “Konuşmayan adamın omuzları hep bir hizada. Kara Kış kadar sessiz. Adını… ahbap, adını sen biliyorsun.”  → `n05`

**Sahne 2 — Konsey’in ziyareti**

`n05` *Meşaleler köy meydanına giriyor. Önde bir adam, elleri eyer başında; atlar yavaşlıyor, köpekler bile susuyor.*
  ↳ *yönlendirme:* bayrak `flag_rehine_tam` → `n10t` | bayrak `flag_rehine_sahte` → `n10s` | bayrak `flag_rehine_ateskes` → `n10a` | varsayılan → `n10t`
`n10t` **Muhafız-başı Karakaş Doğan:** “Rapor: Göreme. Kâtip, Zümrüt Hatun’un yazısını okuyacak. Dinleyin.”  → `n11t`
`n11t` *Yanındaki kâtip çırağı bir kâğıt açıyor. Sesi titrek ama harfler ölçülü: sola yatık bir elden.*  → `n12t`
`n12t` *‘Biz, rızayla verilen Parçaları kabul ettik. Şimdi Pusulanın kapağını da isteriz: ahdin metni bizim elimizden çıktı; bizde durmalı.’*  → `n13t`
`n13t` **Defne:** “Kapakta Ahit Metni var. Verirsen Murad’ın hatası da, Zümrüt’ün hatası da onun elinde kalır.”  → `n14t`
`n14t` *Karakaş soru sormuyor; yalnız bekliyor. Meşalelerin dumanı kekik kokusuyla karışıyor.*
  - ▸ **[Yiğitlik]** “Kapak bende. Zorla alınan söner; Rıza Kanunu bunu söyler.” → `n15ty`  *etki:* Yiğitlik +3
  - ▸ **[Kurnazlık]** “Kapağın kopyasını vereyim; aslı bende kalsın.” → `n15tk`  *etki:* Kurnazlık +3
  - ▸ **[Merhamet]** “Zümrüt’e söyle: beşinci satır ‘ucu açık kalmasın’ der. Nare için.” → `n15tm`  *etki:* Merhamet +3
`n15ty` **Muhafız-başı Karakaş Doğan:** “Rapor: ret. (Sessizlik.) Sabaha dek köyden çıkmam. Atlılar kapıda bekler.”  → `n20`
`n15tk` **Muhafız-başı Karakaş Doğan:** “Kopya… Rapor: kopya yetmez. Ama emir de yok. Bekleriz.”  → `n20`
`n15tm` **Muhafız-başı Karakaş Doğan:** “Nare. (Yutkunur.) Rapor: iletilecek. O adı bu meydanda kimse söylemezdi.”  → `n20`
`n10s` **Muhafız-başı Karakaş Doğan:** “Rapor: Bedesten’de teslim edilen Parçalar kurşun. İki ağırlık, iki yalan. Sahte.”  → `n11s`
`n11s` *Karakaş’ın arkasında yedi atlı; yol eşkıyası kılığında Konsey’in elleri. Meşaleler bir an titriyor.*  → `n12s`
`n12s` **Muhafız-başı Karakaş Doğan:** “Sahteyi veren el benimle gelir. Soru sormam. Emir veririm.”  → `n13s`
`n13s` **Galatalı Nuri:** “Ahbap… yedi atlı, bir muhafız. Sayıyı tart: bu köyün kapılarında kaç mum yanıyor, bir de onu say.”  → `n14s`
`n14s` *Meydan sessiz. Kapıların ardından nefes sesleri geliyor; köy seni izliyor.*
  - ▸ **[Yiğitlik]** “Meydanda yedi atlıya karşı dururum. (Tehlikeli; köy zarar görebilir)” → `n15sy`  *etki:* ipucu-sunum `yol_eskiyasi_dovus`; Yiğitlik +3
  - ▸ **[Merhamet]** “Sahteyi ben istedim; kimseyi suçlama. Hesabı ben öderim.” → `n15sm`  *etki:* Merhamet +3
  - ▸ **[Kurnazlık]** “Asıl Parçalar başka yerde. Beni götürürseniz hiçbirini bulamazsınız.” → `n15sk`  *etki:* Kurnazlık +3
`n15sy` *İlk iki atlı yere iniyor; çobanlar sopalarla meydana çıkıyor. Karakaş elini kaldırıyor: ‘Yeter.’ Kimse kanamadı; kimse de gülmüyor.*  → `n15sy2`
`n15sy2` **Muhafız-başı Karakaş Doğan:** “Rapor: yetmedi. Ama bu gece yeter. (Sessizlik.) Ben köylüyle dövüşmem.”  → `n20`
`n15sm` **Muhafız-başı Karakaş Doğan:** “Rapor: sorumlu belli. (Susar.) Dursun’un adını yazmayacağım. Rapor, bazı adları bilmeden de tamam olur.”  → `n20`
`n15sk` **Muhafız-başı Karakaş Doğan:** “Pazarlık. Soru sormam. Sabaha dek beklerim; sonra alırım.”  → `n20`
`n10a` **Muhafız-başı Karakaş Doğan:** “Rapor: denetim. Ateşkes metni yazılı: kefil, ahdin yerini görür.”  → `n11a`
`n11a` *Karakaş atından iniyor; yalnız. Avucundaki ak damga meşalede soluk, süt gibi: yirmi dört yıl sonra ilk kefaleti.*  
  ↳ *etki:* ipucu-sunum `karakas_ak_damga`  → `n12a`
`n12a` **Muhafız-başı Karakaş Doğan:** “Murad’ın yerini Konsey’e söylemem. Yalnız ahdi yerine getirecek elleri görmek isterim.”  → `n13a`
`n13a` **Defne:** “Denetim kısa olsun. Murad’ın nefesi kısa. Kekik bile uzun kaynatılınca acılaşır.”  → `n14a`
`n14a` *Atlılar köyün girişinde bekletiliyor. Karakaş’ın yalnız gelmesi, bir güven işareti; ama bir sınav gibi de duruyor.*
  - ▸ **[Merhamet]** “Hoş geldin, Karakaş. Kapıda mum yanıyor; sana da açık.” → `n15am`  *etki:* Merhamet +3
  - ▸ **[Kurnazlık]** “Denetim metnini bir kez daha okuyalım; eksik satır olmasın.” → `n15ak`  *etki:* Kurnazlık +3
  - ▸ **[Yiğitlik]** “Yalnız geldin. Kılıcı kapıda bırak; sonra konuşuruz.” → `n15ay`  *etki:* Yiğitlik +3
`n15am` **Muhafız-başı Karakaş Doğan:** “Mum… (Bakışı kapılara kayıyor.) Rapor: misafir. Kanun kanundur.”  → `n20`
`n15ak` **Muhafız-başı Karakaş Doğan:** “Rapor: metin. ‘Kefil ahdin yerini görür; açığa vurmaz.’ Eksik yok. Okumanı sevdim.”  → `n20`
`n15ay` **Muhafız-başı Karakaş Doğan:** “Rapor: kılıç kapıda. (Kılıcını eyerin yanına asar.) Soru sormam.”  → `n20`

**Sahne 3 — Karakaş ve Murad**

`n20` *Mağara ağzında bir gölge: Murad, bastonuna dayanmış, Defne’nin eli kolunda. Meşaleler yüzünü bir kâğıt gibi aydınlatıyor.*  → `n21`
`n21` **Muhafız-başı Karakaş Doğan:** “Murad.”  → `n22`
`n22` **Murad:** “Doğan. Ben… şey. Rapor mu yazıyorsun yine?”  → `n23`
`n23` **Muhafız-başı Karakaş Doğan:** “Rapor: Murad Usta, üç yıl önce öldü. Mühürhane kaydı kapalı.”  → `n24`
`n24` **Murad:** “Kayıt eskimiş. Kayıtlar hep geç kalır.”  → `n25`
`n25` **Muhafız-başı Karakaş Doğan:** “Yirmi dört yıl. (Yutar.) Ömer dağda. Hagop han tutuyor. Sen kaçtın.”  → `n26`
`n26` **Murad:** “Kaçtım. Sen kaldın. İkimiz de yanlış yerde durduk; tavı kaçmış iki demir gibi.”  → `n27`
`n27` *Karakaş’ın omuzları ilk kez bir hizadan sapıyor. Eli eyer başından kılıcın kabzasına kayıyor; bırakıyor.*  → `n28`
`n28` **Muhafız-başı Karakaş Doğan:** “Zümrüt’e borcum var. (Yutar.) Rapor: borç.”  → `n29`
`n29` **Murad:** “Ben sana bir şey diyecektim. Üç yıldır… şey. Yirmi dört yıldır.”  → `n30`
`n30` **Muhafız-başı Karakaş Doğan:** “Söyleme. Söylersen duyarım; duyarsam yazarım.”  → `n31`
`n31` **Galatalı Nuri:** “Duydum ki bu iki adam bir zamanlar aynı ateşin başında… yok. Söylemeyeyim. Gördüğüm yeter, ahbap.”  → `n32`
`n32` **Defne:** “Yeter. Murad içeri. Nöbet ayrı, hastalık ayrı.”  → `n33`
`n33` *Murad içeri çekiliyor; Karakaş gözüyle onu uğurluyor. Sonra sana dönüyor: sabaha dek bekleyecek. İki yol var.*
  - ▸ **[Merhamet]** “Köye sığın: kapıda mum senin için de yanıyor. (Üç Gün Kanunu)” → `n40`  *etki:* bayrak `flag_goreme_koylu_saklar`; Merhamet +3
  - ▸ **[Yiğitlik]** “Meydanda dururum; Karakaş sabah yüzüme baksın. (Köy yanımda durur)” → `n40y`  *etki:* bayrak `flag_goreme_koylu_saklar`; Yiğitlik +3
  - ▸ **[Kurnazlık]** “Aksaray tüneliyle çık; Karakaş sabah boş bir meydan bulsun. (Gizli)” → `n50`  *etki:* bayrak `flag_goreme_tunel_kacis`; Kurnazlık +3
`n40` *Yaşlı bir kadın kapısını açıyor: ‘Mum yanıyor, içeri.’ Sini, ekmek, tuz. Avucuna un bastırıyor: beyaz bir el izi.*  → `n41`
`n40y` *Meydanın ortasında duruyorsun. Köylüler kapılarından çıkıp arkana diziliyor; yaşlı bir kadın avucuna un bastırıyor: beyaz bir el izi.*  → `n41`
`n41` **Muhafız-başı Karakaş Doğan:** “Kanun kanundur. Rapor: misafir; üç gün. Köy kefil.”  → `n42`
`n42` *Karakaş giderken durup avucundaki un izine bakıyor; sonra kendi avucuna. Gözü bir an Murad’ın kapısına kayıyor.*  → `n43`
`n43` **Muhafız-başı Karakaş Doğan:** “Bir kefil daha.”  → `n44`
`n44` *Atlılar dönüyor. Köy üç gün sizindir: Üç Gün Kanunu, yirmi dört yıl sonra bir Konsey muhafızını meydanda durdurdu.*  
  ↳ *etki:* +60 akçe  → `n45`
`n45` **Defne:** “Üç gün. Murad ocağa dönmek istiyor. Pusulayı onaracağız; gücü yetsin diye kekik kaynatıyorum.”  
  ↳ *etki:* **Perde biter** `sp_48_goremede_gece`
`n50` **Galatalı Nuri:** “Ahbap, tünel dar ama Aksaray’a çıkar. Duydum ki… yok, söylemeyeyim: bu tüneli Murad kazdırdı.”  → `n51`
`n51` *Taş bir kapak kayıyor; tünel kekik ve nem kokuyor. Mumu yakmıyorsun; Nuri el yordamıyla yürüyor, sen onun omzunu tutuyorsun.*  → `n52`
`n52` *Tünelin ortasındaki demir kafesten meydan görünüyor: Karakaş mağara ağzında, yalnız. Murad’ın kapısına bakıyor; kimse çıkmıyor.*  → `n53`
`n53` *Karakaş avucunu meşalenin ışığına tutuyor.*
  ↳ *yönlendirme:* bayrak `flag_rehine_ateskes` → `n53a` | varsayılan → `n53b`
`n53a` *Soluk, süt gibi bir iz: yirmi dört yıl sonra ilk kefaleti. Parmağını izin üstünden geçiriyor; silinmiyor.*  → `n54`
`n53b` *Avucu boş: yalnız kılıç kabzasının nasırı. Çizgilere bakıyor; orada bir şey yazılı değil.*  → `n54`
`n54` **Muhafız-başı Karakaş Doğan:** “Bir kefil daha.”  → `n55`
`n55` *Sabaha dek orada kalıyor. Tünelin öbür ucunda Aksaray’ın sabahı bekliyor; Murad’ın kapısı kapalı kaldı, kimse uyanmadı.*  
  ↳ *etki:* +60 akçe; **Perde biter** `sp_48_goremede_gece`

#### `dlg_sp49_pusula_onarimi` — Pusula Onarımı

*Perde:* `sp_49_pusula_onarimi` · *Yer:* `node_goreme` · *Başlangıç:* `n01` · *42 düğüm, 9 seçenek, 719 sözcük (≈ 5.0 dk)* · Gecenin sabahı (köy misafirliği ya da tünel dönüşü); ocak üç yıl sonra ilk kez yanar; altı katman = altı Kapı (Hagop’un çayı, Süleyman’ın kefesi [Emek], Temel’in kayını, Belkıs’ın pulu, Eleni’nin gelgit çizelgesi [Vakit], Emine’nin çözgüsü); su verme (tav) seçimi; altı kefilin avucu ışık olur (`clue_kefil_pusulasi`); yedinci yuva boş = ‘ucu açık’ (fs_ucu_acik); Matteo’nun defteri; Zeynep kapıda (peçeli ulak); Murad ilk kez yarım bırakmadan, gözünün içine bakarak konuşur; MEKTUP L8 (Defne taşır): ‘Bedel görünür olduktan sonra güven başlar.’ Kanca: ‘Pusula Sivas’a dönüyor: Hagop ilk durak.’


**Sahne 1 — Atölye: altı katman**

`n01` *Sabah. Üç yıl sonra ocak ilk kez yanıyor; körük Defne’nin elinde, tartı Matteo’nun elinde, örs Murad’ın önünde.*
  ↳ *yönlendirme:* bayrak `flag_goreme_tunel_kacis` → `n01t` | bayrak `flag_goreme_koylu_saklar` → `n01k` | varsayılan → `n01k`
`n01k` *Avucundaki un izi terle karışmış, hâlâ seçiliyor. Yaşlı kadın sabahın ilk ekmeğini atölyenin eşiğine bırakıp gitmiş.*  → `n02`
`n01t` *Tünelin nemi hâlâ giysinde. Nuri bir köşede uyuyakalmış; meydandaki at izleri sabaha karşı silinmiş, geriye bir sessizlik kalmış.*  → `n02`
`n02` **Murad:** “Altı katman. Her kapı bir cila, bir yazı. Ben söylerim, sen yaparsın. Ocak başında sözcüklerim… şey, ocak başında bulunuyor.”  → `n03`
`n03` *Murad ocak başında bir başka adam: omuzları dik, elleri sakin, sesi düz. Cümleleri yarım kalmıyor.*  → `n04`
`n04` **Murad:** “Birinci: SÖZ. Hagop’un çayından bir damla, kapak bakırına. Yazı: ‘Söz kulakta kalır.’ Çay sıcak; bakır susar, sonra konuşur.”  → `n05`
`n05` **Murad:** “İkinci: EMEK. Süleyman’ın kefe terazisiyle denkleştir: iki kefe, bir ağırlık. Yazı: ‘Emek tartılır.’”  → `n06`
`n06` **Murad:** “Üçüncü: RIZA. Temel’in kayın kaması; damar yazının yönünde. Yazı: ‘Rıza zorlanmaz.’ Kayın bükülmez ama esner.”  → `n07`
`n07` **Murad:** “Dördüncü: SIR. Belkıs’ın yılan pulundan ince bir halka. Yazı: ‘Sır, bedelle birlikte saklanır.’”  → `n08`
`n08` **Murad:** “Beşinci: VAKİT. Eleni’nin gelgit çizelgesi: iki kabarma, iki çekilme. Dişli de iki ileri, iki geri. Yazı: ‘Vakit yazılır.’”  → `n09`
`n09` **Matteo Conti:** “Ben şunu biliyorum: çizelgeyle dişli tutuyor. (Tartıya bakar.) Defterim yalan söylemez; kefe de söylemez. İnsanlar… neyse.”  → `n10`
`n10` **Murad:** “Altıncı: KEFALET. Emine’nin kuşağından bir çözgü teli. Yazı: ‘Kefil bedeli görür.’ Kuşak biraz kısalır, kefalet biraz uzar.”  → `n11`
`n11` *Altı katman üst üste oturuyor; dişliler tek tek tıkırdıyor. Yedinci yuva boş kalıyor: dişsiz, yazısız, bir parmak çapında.*  → `n12`
`n12` **Murad:** “Yedinci yuva boş. Ucu açık bıraktım; bilerek. Bir ahdin ucu kapanacaksa, onu kapatacak olan sonradan gelir.”  → `n13`
`n13` *Su verme sırası. Murad sağ elini kaldırıyor; titriyor. Defne körüğü bırakıyor; Matteo nefesini tutuyor. Karar senin ellerinde.*
  - ▸ **[Hikmet]** “Yavaş soğut. Tav sabır ister; çabuk su verirsek kırılır.” → `n14h`  *etki:* Hikmet +3
  - ▸ **[Merhamet]** “Murad’ın elini tut; suyu birlikte verelim.” → `n14m`  *etki:* ilişki Murad +4; Merhamet +3
  - ▸ **[Yiğitlik]** “Şimdi su ver. Sert olsun; kırılırsa yeniden dökeriz.” → `n14y`  *etki:* Yiğitlik +3
`n14h` **Murad:** “Yavaş soğut… Evet. Tavı ben bilirim: sabırla soğuyan demir yıllarca gider. Ben acele ettim; demir yavaş.”  → `n15`
`n14m` **Murad:** “Birlikte… (Elini senin elinin üstüne koyuyor; ikisi de titriyor.) Tav iki elle olur. Bunu kendime hiç söylemedim.”  → `n15`
`n14y` **Murad:** “Sert… Evet, böyle de olur; ama kırılgan çıkar. Neyse, ben döküm bilirim; kırılırsa yeniden. Su ver.”  → `n15`
`n15` *Su tıslıyor, buhar kekik kokusuna karışıyor. Pusulanın kapağı kararıp parlıyor; iğne bir an titriyor, sonra altı noktaya birden bakıyor.*  
  ↳ *etki:* ipucu `clue_kefil_pusulasi`; ipucu-sunum `pusula_onarildi`  → `n16`
`n16` *Altı noktada altı soluk beyaz ışık: altı avuç. Hagop, Süleyman, Temel, Belkıs, Eleni, Emine. Pusula artık yön değil, insan gösteriyor.*  → `n17`
`n17` **Matteo Conti:** “Altı ışık, altı kefil, altı bedel. Ben şunu biliyorum: bu, benim defterlerimin en güzeli. Tek kusuru: borç satırları hâlâ açık.”  → `n18`
`n18` *Altı ışık odanın duvarlarında soluk beyaz noktalar bırakıyor. Hiçbiri aynı parlaklıkta değil.*
  - ▸ **[Hikmet]** “Işıklar neden farklı parlaklıkta?” *(bir kez)* → `n18a`
  - ▸ **[Merhamet]** “Yorgun görünüyorsun, Usta. Dinlen; gerisini biz yaparız.” *(bir kez)* → `n18b`
  - ▸ **[Kurnazlık]** “Matteo, ‘altı ışık, altı borç’ yaz. Hepsini ödeyebilir miyiz?” *(bir kez)* → `n18c`
  - ▸ “Yeter, Usta. Pusulayı alayım.” → `n20`
`n18a` **Murad:** “Parlaklık, bedelin görünürlüğü. Hagop üç yıldır sustu, taşıdı; ışığı en parlak. Belkıs’ınki en soluk: bedelini saklamayı bilir.”  → `n18a2`
`n18a2` **Matteo Conti:** “Defter ilkesi: en az görünen bedel, en çok tehlike. Soluk ışığı unutmayalım, yoldaş.”  → `n18`
`n18b` **Murad:** “Dinleneceğim. Ama dinlenmek başka, kaçmak başka. Aradaki farkı yeni öğreniyorum. Ben… eskiden ikisine de ‘nöbet’ derdim.”  → `n18b2`
`n18b2` **Defne:** “Fark kekikle ot arasındaki fark gibi: ikisi de yeşil. Biri koku bırakır.”  → `n18`
`n18c` **Matteo Conti:** “Ödeyebiliriz. Hepsini aynı gün ödemeliyiz; bu da bir sofra demek. Defter şu satırı seviyor: ‘altı ışık, bir gece, bir ocak’.”  → `n18`

**Sahne 2 — Yüz yüze**

`n20` *Murad pusulayı sana uzatıyor. Ellerini çekmiyor; gözlerini ellerinden çekiyor ve sana bakıyor. Uzun, yarım bırakmadan.*  
  ↳ *etki:* + `item_kefil_pusulasi`×1; bayrak `flag_pusula_onarildi`  → `n21`
`n21` **Murad:** “Gözünün içine bakarak söylüyorum: bu pusulayı sen onardın; ben yalnız tavı söyledim.”  → `n22`
`n22` **Murad:** “Seni çırak sandım. Kefil çıktın. Kefil, ustasından büyüktür. İyi ki geldin.”  → `n23`
`n23` *Hiçbir cümlesi yarım kalmıyor. Defne başını çeviriyor; Matteo defterine eğiliyormuş gibi yapıyor.*
  - ▸ **[Merhamet]** “Ben seni usta bildim, hâlâ bilirim.” → `n24m`  *etki:* ilişki Murad +4; Merhamet +2
  - ▸ **[Hikmet]** “Ustalık mektupla değil, ocak başında. Bugün ustalık yaptın.” → `n24h`  *etki:* Hikmet +2
`n24m` **Murad:** “Usta… (Gülümsemeye yakın bir şey yapıyor.) Bu sözcüğü hak etmek için üç yıl ocağa dönmem gerekti. Döndüm.”  → `n25`
`n24h` **Murad:** “Ocak başında konuşabiliyorum; masa başında konuşamıyorum. Demek ki… ocak masaya taşınmalı. (Susar.) Bunu not et, Matteo.”  → `n25`
`n25` **Matteo Conti:** “Not ettim. Defter şu satırı sever: ‘Murad Usta konuştu; ocak başında.’”  → `n30`

**Sahne 3 — Mektup 8**

`n30` **Defne:** “Kapıda peçeli ulak bekliyor. Zeynep. Yüzü hâlâ örtülü. Zarfı o getirdi; ama yazan Murad, taşıyan ben.”  → `n31`
`n31` *Defne zarfı sana uzatıyor. Mürekkep kekik kokuyor; buharda açıyorsun. Murad’ın el yazısı, bu kez çiziksiz.*  → `n32`
`n32` ✉ **Murad:** _Evlat, yüz yüze söyleyemeyeceklerimi yazıyorum. Ellerim yine konuşmadı; kalem konuştu._  → `n33`
`n33` ✉ **Murad:** _Muhakeme’nin bedelini saklamayacağım: ahit çözülürse Konsey’in imzası da çözülür. Zümrüt’ün, Karakaş’ın, benim saklanma hakkımın da._  → `n34`
`n34` ✉ **Murad:** _Kimse bedelsiz çıkmaz. Ama kefaletin ilk dersi şu: bedel görünür olduktan sonra güven başlar. Görünmeyen bedelle güven, kumardır._  → `n35`
`n35` ✉ **Murad:** _Pusula artık altı kefilin avucunu gösterir. Oy zamanı. İlk durak Sivas: Hagop’a ‘kapı açık’ de. — M._  
  ↳ *etki:* ipucu-sunum `mektup_l8`  → `n36`
`n36` *Pusulanın iğnesi dönüyor, titriyor, duruyor: kuzeye değil, Sivas’a. Hagop’un hanının üstündeki ışık en parlak.*  → `n37`
`n37` **Defne:** “Pusula Sivas’a dönüyor. Hagop ilk durak. Kekik yolluk; biz de buradayız, bu kez kapıyı kapatmadan.”  
  ↳ *etki:* **Perde biter** `sp_49_pusula_onarimi`

