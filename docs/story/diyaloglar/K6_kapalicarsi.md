# Kısım 6 — Kapalıçarşı · ana diyaloglar

> **Bu dosya üretilmiştir** (`calc/sd_dlg_k6.py` → `build_dialogue.py ana`); düzenlemek için kaynak betiği düzenleyin. Taslak metindir **[Ö]**: oyun içinde oynanmadı, okuma testi yapılmadı.
> Düğüm kimlikleri (`n12`), seçenek etiketleri (**[Ton]**), koşullar ve etkiler (bayrak, ipucu, eşya, ilişki, özellik) veri paketindeki `dialogues_ana.json` ile birebirdir.
> Anlatıcı satırları *italik*, konuşmalar “tırnak içinde”, mektup ✉ ile gösterilir. 7 diyalog · 382 düğüm · 6038 sözcük (tüm dallar dahil).

#### `dlg_sp36_galataya_inis` — Galata’ya İniş

*Perde:* `sp_36_galataya_inis` · *Yer:* `node_istanbul` · *Başlangıç:* `n01` · *62 düğüm, 11 seçenek, 993 sözcük (≈ 6.8 dk)* · Galata rıhtımı, Kirkor’un hanı (çorba; D09 yankısı; duvarda Hagop’un çerçeveli mektubu); köşe masada Kerem ve Nuri ‘tanışmıyoruz’; Nuri’nin üç söylentisi (sancak = Hanım Başkâtip İstanbul’da; Muhafız-başı ‘kimseyle konuşmuyor’; Boğaz’da fenersiz kadırga = Ferhat). F2: ‘Zümrüt Hatun’a’ yazılı sahte Hagop mektubu (ad ilk kez), sınav: kuyruksuz ğ + ak damgasız avuç izi (‘kefaletim ayakta’ ⟂ temiz avuç); Kirkor’un uyarısı, +60; Kerem’in odası: alt kat penceresi, yatak 114 makbuzu; kanca: ‘Makbuzu görmedin, değil mi?’ — ve gülümser.


**Sahne 1 — Galata rıhtımı: Kirkor’un hanı**

`n01` *Galata’ya şafakla iniyorsun. Rıhtım yüz dil, yüz pazarlık; öte yakada, Bedesten’in üstünde kırmızı bir sancak dalgalanıyor.*  
  ↳ *etki:* ipucu-sunum `galata_iskelesi`  → `n02`
`n02` **Matteo Conti:** “Kırmızı sancak. Defterimde kırmızı mürekkep borç demek; şehrin kendine borç yazdığını görmek içimi rahatlatıyor, yoldaş.”  → `n03`
`n03` *Kerem’in notunda adres yoktu; çorba buharı yolu gösteriyor. Rıhtımın ucundaki hanın kapısı tütüyor.*  → `n04`
`n04` *Kapıda iri yarı, güleç bir adam kâseleri elden ele veriyor; tezgâhtan her çıkışında birinin avucuna bir şey bırakıyor.*  → `n05`
`n05` **Galatalı Hancı Kirkor:** “Kerem’in beklediği misafirler siz olmalısınız! Gel, canım. Çorba iki akçe… yok, dur. Her şeyin bir fiyatı vardır; bu çorbanın dışında.”
  ↳ *yönlendirme:* bayrak `flag_galata_ahi_denizci` → `n05a` | bayrak `flag_galata_venedik` → `n05v` | bayrak `flag_galata_baris` → `n05b` | varsayılan → `n06`
`n05a` **Galatalı Hancı Kirkor:** “Ahi–denizci sandığından geliyorsunuz, duydum. Sandığı olanın sofrası kalabalık olur; fiyatı da öyle, canım.”  → `n06`
`n05v` **Galatalı Hancı Kirkor:** “Gölge limandan geliyorsunuz; üstünüzde tuz değil, kâğıt kokusu var. Kâğıdın fiyatı denizinkinden yüksektir, canım.”  → `n06`
`n05b` **Galatalı Hancı Kirkor:** “Barış haritasıyla geliyorsunuz. Ben de iki tarafa çorba satarım; barışın fiyatı yüksektir, canım, ama peşin sorulmaz.”  → `n06`
`n06` *Kâse avucuna oturuyor; Hagop’un bardağıyla aynı sıcaklık. Tezgâhın üstünde çerçeveli, sararmış bir kâğıt asılı; el yazısı tanıdık.*  
  ↳ *etki:* ilişki Galatalı Hancı Kirkor +3  → `n06b`
`n06b` *‘Kuzen, Galata’da han açmışsın; sağ ol. Kapıyı doğru tut, çorbanın fiyatını sorma. — Hagop.’ Köşeli, sıkı, sabırlı bir el.*  → `n07`
`n07` **Galatalı Hancı Kirkor:** “Kuzenim Hagop’un ilk mektubu, tek mektubu. Çerçeveledim. Selamını getirdiysen çorbaya ekmek de koyarım; fiyatı yok.”  → `n08`
`n08` *Köşe masada Kerem, ince yüzlü bir adamla başbaşa. Seni görünce ikisi aynı anda ayrılıyor; fazla aynı anda.*  → `n09`
`n09` **Kerem:** “Gezgin! Bu bey rıhtımda tanıştığım biri: sabah beşe çeyrek vardı, yağmur kesilmişti, adam mavi şemsiyesini kapatıyordu…”  → `n10`
`n10` **Galatalı Nuri:** “Kimseyle tanışmam, ahbap; yalnız duyarım. Duydum ki… yok, söylememeliyim. Ama sen duydun, ben söylemedim.”  → `n11`
`n11` **Matteo Conti:** “Galata’da kimse kimseyi tanımaz; bu bir meslek, Kerem. Ben de yalnız defterimle tanışırım.”  → `n11b`
`n11b` *Nuri omzunun üstünden kapıya, kapıdan tavana, tavandan sana bakıyor; sözün ucunu yutmaya hazır.*  → `n12`
`n12` **Galatalı Nuri:** “Üç söylentim var, ahbap. Hangisini istersin? Bedelini sonra söylerim.”
  - ▸ **[Hikmet]** “Bedesten’deki kırmızı sancak neyin işareti?” *(bir kez)* → `n13a`
  - ▸ **[Kurnazlık]** “Muhafızların başındaki adam nerede?” *(bir kez)* → `n13b`
  - ▸ “Matteo, rıhtımda sen ne duymuştun?” *(bir kez)* → `n13c`
  - ▸ **[Yiğitlik]** “Yeter söylenti. Asıl getirdiğini göster.” → `n20`
`n13a` **Galatalı Nuri:** “Duydum ki sancak ‘Hanım Başkâtip İstanbul’da’ demek. Her akşam alt kata iniyormuş; orada kim var, ben bilmem. Yok, söylemem.”  → `n12`
`n13b` **Galatalı Nuri:** “Muhafız-başı İstanbul’da; kimseyle konuşmuyor. Yüzünü gördüm, ahbap: ne gülüyor ne kızıyor, defter sayfası gibi. Okuyan olmamış.”  → `n12`
`n13c` **Matteo Conti:** “Rıhtımda bir şey kulağıma çalındı: Boğaz’da fenersiz bir kadırga geziyormuş. Nuri, sen duymuşsundur; defterine yazmışsındır.”  → `n14c`
`n14c` **Galatalı Nuri:** “Duydum ki geceleri tek fener yakmıyor; sabaha balıkçılar ağlarında Karadeniz düğümleri buluyor. Ben bir şey söylemedim.”  → `n15c`
`n15c` *Fenersiz kadırga, Karadeniz düğümü: Karadeniz’den aklında kalan kaptan. Ferhat Reis.*  → `n16c`
`n16c` **Matteo Conti:** “Ben şunu biliyorum: fener yakmayan ya saklanıyordur ya da biri onu arıyordur. İkincisi şaka kaldırmaz.”  → `n12`

**Sahne 2 — F2: Hagop’un mektubu**

`n20` **Galatalı Nuri:** “Asıl… Hanım’a giden bir mektup kuryenin cebinden düştü, tezgâhın altına. Düşeni bulan bulur, ahbap. Bedeli: ağzını tutmak.”  → `n21`
`n21` *Katlı kâğıdı tezgâhın altından alırsın. Dışında temiz bir kâtip eliyle: ‘Zümrüt Hatun’a.’ Mühür yok; yalnız mum izi.*  → `n22`
`n22` **Galatalı Nuri:** “‘Zümrüt Hatun’a.’ Hanım Başkâtip’in adı; yüksek sesle söylenmez. Ben söylemedim, kâğıt söyledi.”  → `n23`
`n23` *Zümrüt. Parafla, kırmızı mumla tanıdığın Başkâtip’in adı; ilk kez bir ağızdan duyuyorsun.*  → `n24`
`n24` *İçinde kısa bir yazı: ‘Hanım Başkâtip, parçanın yerini söylerim; yeter ki hancının sözü bir kâğıda geçsin. Kefaletim hâlâ ayakta.’*  → `n25`
`n25` *İmza: ‘Hagop.’ Altında mürekkeple basılmış bir avuç izi: tam, düzgün, kusursuz.*  → `n26`
`n26` **Matteo Conti:** “Bir mektup daha. Bana yalnız bir tane yazmışlardı; defterim kıskanacak. Şaka. Ben şunu biliyorum: bunu okuyan Hagop’tan şüphelenir.”  → `n27`
`n27` **Kerem:** “Üç hilal, gezgin; Konsey kâğıdı. Yol notu: Tersane Caddesi’nde mavi kapılı bir kâğıtçı var; saat tam üçtü — hayır, üçe on vardı.”  → `n28`
`n28` *Üç göz kâğıdın üstünde: Kerem’in kâğıda, Matteo’nun imzaya, Nuri’nin kapıya. Sen neye bakarsın?*
  - ▸ **[Hikmet]** “Yazının kendisine: harflerin kuyruğuna, el alışkanlığına.” → `n29h`
  - ▸ **[Kurnazlık]** “Kerem’e: ‘Kâğıtçının adı ne? Birlikte gidelim.’” → `n29k`
  - ▸ **[Yiğitlik]** “Nuri’ye: ‘Bunu kim yazdırdı?’ (Nuri kapanır)” → `n29y`  *etki:* ilişki Galatalı Nuri -3
  - ▸ **[Merhamet]** “Hagop’a güvenirim. Önce o ne diyecek, bakalım.” → `n29m`  *etki:* ilişki Galatalı Hancı Kirkor +2
`n29h` *Harfler eşit, kâtip temizliğinde. ‘Kâğıda’daki ğ uzun kuyruklu, yaylı. Sivas’taki han defterinde Hagop’un ğ’lerinin kuyruğu yoktu.*  
  ↳ *etki:* Hikmet +2  → `n34`
`n29k` **Kerem:** “Adı… Boğos Usta; yok, Agop; Tersane’de değil, Karaköy’de — mavi kapı, kapıda çan yok, çan vardı… Gitmeyelim, kapalıdır.”  
  ↳ *etki:* Kurnazlık +2  → `n30k`
`n30k` **Matteo Conti:** “Kâğıtçının adı üç kez değişiyorsa defterime ‘seyyar kâğıtçı’ yazarım. Not düştüm, Kerem; kızma.”  → `n34`
`n29y` **Galatalı Nuri:** “Yakamı bırak, ahbap! Ben taşırım, yazmam. Yazdıran para saydı, ben ad sormadım. Ad sorana… yok, söylemem.”  → `n30y`
`n30y` **Galatalı Hancı Kirkor:** “Bırak adamı, canım; korkunun fiyatı yüksektir, kimseye yetmez. Ver şu kâğıdı bana, ben bakayım.”  → `n34`
`n29m` **Matteo Conti:** “Güvenmek güzel, yoldaş; ama defter kanıt ister. Güven kapıyı açar, kanıt içeri alır.”  → `n30m`
`n30m` **Galatalı Hancı Kirkor:** “Yazmaz elbette, canım; ama bunu ben değil, kâğıt söylesin. Ver şunu.”  → `n34`

**Sahne 3 — Kirkor’un uyarısı**

`n34` *Kirkor mektubu duvardaki çerçevenin yanına tutuyor. ‘Sağ’, ‘doğru’: ğ’ler tek çentik. Mektuptaki ‘kâğıda’nın ğ’si yaylı ve uzun kuyruklu.*  
  ↳ *etki:* ipucu `clue_f2_kuyruksuz_g`  → `n35`
`n35` **Galatalı Hancı Kirkor:** “Kuzen ğ’yi altmış yıldır çentikle yazar; yazı hocası bile vazgeçti. Bu kâtip eli, canım. Üstelik Hagop ‘yeter ki’ demez: verir ya da vermez.”  → `n36`
`n36` *Avuç izine yeniden bakarsın: bütün, çizgiler yerinde. Sivas’ta Hagop’un avucundaki süt rengi iz mürekkebi tutmazdı; orası boş kalmalıydı.*  → `n37`
`n37` **Matteo Conti:** “‘Kefaletim ayakta’ diyen elin ak damgası olur; bu iz temiz. Mektup kendini yalanlıyor. Ben şunu biliyorum: seni Hagop’tan ayırıyor.”  → `n37b`
`n37b` *Mektup sahte. Biri Hagop’un adını ödünç almış; amaç parçayı bulmak değil, seninle Hagop’un arasına girmek.*  
  ↳ *etki:* bayrak `flag_f2_sahte_anladi`  → `n38`
`n38` **Galatalı Nuri:** “Bunu sana sattığımı Hanım’ın adamlarına da satacağım, ahbap. Bir tarafa sattığımı öbür tarafa da satarım; sır kalmaz, fiyat kalır.”  → `n38b`
`n38b` *Nuri’nin gözü Kerem’e kayıyor; Kerem defterine eğilmiş. İkisi de hiçbir şey bilmiyormuş gibi sessiz.*  → `n39`
`n39` **Galatalı Hancı Kirkor:** “Çorbasını da verdim, canım. Dedikoduyu satanın da karnı acıkır; fiyatı yok.”  → `n40`
`n40` **Galatalı Hancı Kirkor:** “Hanı bıraktım, Galata’yı seçtim; Hagop kaldı, ocağı yaktı. Ona ödeyemediğim fiyatı sana ödüyorum: altmış akçe. Sorma.”  → `n41`
`n41` *Kese avucuna oturuyor, ağzı sıkı bağlı. Kirkor omuz silkip tezgâha dönüyor; kazanın buharına yüzünü saklıyor.*  
  ↳ *etki:* +60 akçe; ipucu-sunum `kese_aldin`  → `n42`
`n42` **Galatalı Hancı Kirkor:** “Hagop’a selam söyle; fiyatını sorma.”  → `n45`

**Sahne 4 — Kerem’in odası**

`n45` **Kerem:** “Odam yukarda, gezgin; yol notlarım orada. Merdiven on yedi basamak — hayır, on dokuz, ikisi kırık.”  → `n46`
`n46` **Matteo Conti:** “Basamak sayısı değişen merdiven güvenilmez, Kerem. Defterime ‘kefilsiz merdiven’ yazıyorum.”  → `n47`
`n47` *Oda küçük; pencere Bedesten’in arka sokağına bakıyor. Kerem yol notlarını aramak için sırtını dönüyor, masada defterler üst üste.*  → `n48`
`n48` *Pencerede Mühürhane’nin alt katı: gündüz bile kandil yanan tek pencere. Yeşil kuşaklı biri örtülü tepsiyle iniyor; kapı kapanıyor.*  
  ↳ *etki:* ipucu `clue_zumrut_alt_kat`  → `n49`
`n49` *Defterlerin arasından bir kâğıt kayıp masaya yatıyor: basılı bir makbuz. ‘Efes Şifaiyesi · Büyük Koğuş.’ Kerem’in sırtı hâlâ dönük.*  → `n50`
`n50` *‘Yatak 114 · Hümeyra · üç aylık bakiye.’ Altına kısa bir not düşülmüş: ‘Ödenmedi.’ Kerem’in kalemi.*  
  ↳ *etki:* ipucu `clue_yatak_makbuzu`
  - ▸ **[Merhamet]** “Okuyup yerine bırakırsın: sahibinden habersiz bir adı kurcalamazsın.” → `n51m`
  - ▸ **[Kurnazlık]** “Ad ve numarayı ezberlersin; yüzünde hiçbir şey yok.” → `n51k`
  - ▸ **[Yiğitlik]** “Makbuzu elinde tutarsın; Kerem dönünce görsün.” → `n51y`
`n51m` *Makbuzu defterin altına geri iliştirirsin. Elin titremiyor; ama ad gözünün arkasında kalıyor.*  → `n52`
`n51k` *Ad, numara, tarih: üç satırı bir nefeste ezberlersin. Makbuzu eski yerine, aynı eğimle bırakırsın.*  → `n52`
`n51y` *Makbuzu avucunda tutarsın. Kerem dönüp önce elindeki kâğıda, sonra sana bakıyor; yüzünde bir şey kıpırdamıyor.*  → `n52`
`n52` **Kerem:** “Yol notlarım… buradaydı, mavi kapaklı, köşesi yanık, pencerenin yanında — hayır, yatağın altında… Bulamadım.”  → `n53`
`n53` **Kerem:** “Makbuzu görmedin, değil mi?”  → `n54`
`n54` *Gülümsüyor. Gülümsemesi tam yerinde duruyor; gözlerine varmıyor.*  
  ↳ *etki:* **Perde biter** `sp_36_galataya_inis`

#### `dlg_sp37_matteonun_kefili` — Matteo’nun Kefili

*Perde:* `sp_37_matteonun_kefili` · *Yer:* `node_istanbul` · *Başlangıç:* `n01` · *51 düğüm, 14 seçenek, 794 sözcük (≈ 5.5 dk)* · Bedesten kapısı: ‘yabancı tüccara yerel kefil’ şartı; Nuri: kefilin avucu açık defterdir + Hacı Bekir’in imzası İstanbul şubesinin borç defterinde; Emine’nin tezgâhı (çözgü/atkı; ‘kefalet ödünç alınan ağırlıktır’; teminat 200 akçe + ak damga); Matteo’nun itirafı (flag_matteo_itiraf ise yazılı telafi, değilse şimdi) ve isteği; Defne’nin notu; KARAR D08: kefil ol (merhamet +8; üç damga, kendi yemin) / Emine kefil olsun (kurnazlık +8) / reddet (hikmet +6). Kanca: bekçi avucundaki izi görüp başını eğer.


**Sahne 1 — Esnaf kapısı**

`n01` *Bedesten’in taş kapısında uzun bir kuyruk var. Sakallı bir bekçi her yabancı tüccarın adını iri bir deftere geçiriyor.*  
  ↳ *etki:* ipucu-sunum `bedesten_kapisi`  → `n02`
`n02` *Sıra Matteo’ya geliyor. Bekçi başını kaldırmadan soruyor: ‘Yabancı tüccar. Yerel kefilin?’ Matteo’nun eli defterinde bir an duruyor.*  → `n03`
`n03` **Matteo Conti:** “Kefil şartı. Defterimde bu satırın adı ‘kapıdaki borç’: ödemeden içeri girilmiyor, yoldaş.”  → `n04`
`n04` **Galatalı Nuri:** “Duydum ki bu yıl yirmi yabancı geri çevrilmiş. Kefilin avucu açık bir defterdir, ahbap; bekçi onu da okur. Yok… söylemedim.”  → `n05`
`n05` **Galatalı Nuri:** “Bir de şu: İstanbul şubesinin borç defteri. Duydum ki… yok, kendin gör. Ben göstermedim.”  → `n05b`
`n05b` *Nuri ince bir yaprak gösteriyor: ‘Galata Şubesi — borç.’ En altta Hacı Bekir’in titrek imzası; Samsun’daki borç Galata’da da yazılı.*  → `n06`
`n06` *Bekçi bekliyor; Matteo sana bakmıyor, arkadaki kuyruk söyleniyor. Ne yaparsın?*
  - ▸ **[Yiğitlik]** “Fermanı göster: ‘Ahi icazetim var; yerli sayılmaz mıyım?’” → `n07y`
  - ▸ **[Hikmet]** “Bekçiye sor: ‘Kefil neyi taşır?’” → `n07h`
  - ▸ “Matteo’yla kenara çekilirsin.” → `n08`
`n07y` *Fermanı uzatırsın. Bekçi mühürlü kâğıdı çevirip bakıyor; kaşı kalkıyor: ‘Ahi icazeti geçer. Ama kefil, damgasız girmez.’*  → `n08`
`n07h` *Bekçi gözünü defterden kaldırmadan okur gibi söylüyor: ‘Yabancının borcunu, sözünü, gecikmesini. Bozarsa avucu söyler.’*  → `n08`
`n08` *Kapının yanında ipek ve yün makaralı bir tezgâh var. Arkasında, parmakları durmadan düğüm atan bir kadın oturuyor.*  → `n09`

**Sahne 2 — Emine’nin tezgâhı**

`n09` **İpekçi Emine Hanım:** “Gelecek biri olduğunu bir mektup söylemişti, kefil adayı. Vaktinde geldiniz; ölçtüm. Oturun. Conti, siz de.”  → `n10`
`n10` **İpekçi Emine Hanım:** “Kefil isteyen, ağırlığını önce söyler. Ağırlığınız ne, Conti?”  → `n11`
`n11` **Matteo Conti:** “İki kilo kâğıt, Hanımefendi; kefilsiz.”  → `n12`
`n12` **İpekçi Emine Hanım:** “Şaka, ölçü değildir.”
  ↳ *yönlendirme:* bayrak `flag_matteo_itiraf` → `n13a` | varsayılan → `n13b`
`n13a` **Matteo Conti:** “Ben şunu biliyorum: on iki yıl önce babamın borcu için bir rota haritası sattım. Yoldaşım bunu duydu; defterimin ilk sayfasında yazılı.”  → `n14`
`n13b` **Matteo Conti:** “Ben şunu biliyorum: on iki yıl önce babamın borcu için bir rota haritası sattım. Yoldaşıma söylememiştim; şimdi söylüyorum.”  → `n14`
`n14` **İpekçi Emine Hanım:** “Telafi?”  → `n15`
`n15` **Matteo Conti:** “Yazılı. Her sabah okuyorum; silmedim.”  → `n16`
`n16` **İpekçi Emine Hanım:** “Okumak taşımak değildir, Conti. Kefalet bir düğümdür: çözgüyü tutan atkıdır, atkıyı tutan çözgü.”  → `n17`
`n17` *Emine’nin parmakları ipeği düğüme, düğümü sıraya çeviriyor. Kilimin kenarında ince, düzenli düğümler: her biri bir harfe benziyor.*  → `n18`
`n18` **İpekçi Emine Hanım:** “Kefalet, ödünç alınan bir ağırlıktır, kefil adayı. Sigortalarsanız ağırlık kaybolmaz; yalnız el değiştirir.”  → `n19`
`n19` **İpekçi Emine Hanım:** “Bedel: iki yüz akçe teminat ve avucunuza basılan bir ak damga. Söz bozulursa teminat yanar; damga, söz sürdükçe silinmez.”  → `n20`
`n20` **Matteo Conti:** “Ben şunu biliyorum: hak etmediğimi düşünürüm. Bu kez düşünmeyi bırakıp istiyorum. Kefilim ol, yoldaş; bedelini bilerek.”  → `n20b`
`n20b` **Matteo Conti:** “Bir şey daha, kapı açılmadan: Defne’den bir not. Murad’ın ulağıyla geldi; adresi bana, içi sana.”  → `n20c`
`n20c` *Katlı kâğıtta Defne’nin düz, kısa yazısı: ‘Konuşmadığım şeyler için özür. Bir gün hepsini anlatırım.’*  → `n21`
`n21` **İpekçi Emine Hanım:** “Sorunuz varsa şimdi sorun; düğüm atıldıktan sonra çözmek ağırlaştırır.”
  - ▸ **[Hikmet]** “Ak damga acıtır mı?” *(bir kez)* → `n22a`
  - ▸ **[Merhamet]** “Matteo’ya güveniyor musunuz, Emine Hanım?” *(bir kez)* → `n22b`
  - ▸ **[Kurnazlık]** “İki yüz akçe nereye gider?” *(bir kez)* → `n22c`
  - ▸ “Soracağım kalmadı.” → `n30`
`n22a` **İpekçi Emine Hanım:** “Acıtmaz; hatırlatır. Süt rengi, mum gibi, yaşam çizgisinin üstüne oturur; kefil oldukça yıkamakla çıkmaz.”  → `n22a2`
`n22a2` *Avucunu açıyor: yaşam çizgisinin üstünde soluk, süt rengi bir iz. Hagop’unkinin ikizi.*  → `n21`
`n22b` **İpekçi Emine Hanım:** “Güvenmem, ölçerim. Ağırlığını saklamıyor, gözünü defterden kaçırmıyor. İki ölçü doğru çıktı; üçüncüsü sizin elinizde.”  → `n21`
`n22c` **İpekçi Emine Hanım:** “Loncanın teminat sandığına. Conti sözünü bozarsa oradan ödenir; bozmazsa ahit bitince size döner. Sigorta değil, emanettir.”  → `n21`

**Sahne 3 — Karar: Matteo’nun kefili**

`n30` *Bekçi kapıdan sabırsızca bakıyor. Matteo defterinin kapağını okşuyor, bir şey söylemiyor. Emine avucunu açmış, bekliyor.*
  - ▸ **[Merhamet]** “Kefil olurum. (200 akçe teminat; avucuma kalıcı bir ak damga)” → `n31e`  *etki:* bayrak `flag_matteo_kefil_evet`; Merhamet +8
  - ▸ **[Kurnazlık]** “Emine Hanım kefil olsun; bedelini ben öderim. (200 akçe)” → `n31m`  *etki:* bayrak `flag_matteo_kefil_emine`; Kurnazlık +8
  - ▸ **[Hikmet]** “Kefil olmam. Matteo kendi yolunu bulsun. (Ateşkes kapısı kapanır)” → `n31h`  *etki:* bayrak `flag_matteo_kefil_hayir`; Hikmet +6
`n31e` *Emine avucunu uzatıyor; Matteo defterini iki elinizin arasına koyuyor. İlk iki sözü söylersin:*  → `n31e2`
`n31e2` *‘Bir: rızam var, kimse zorlamadı. İki: bedelini biliyorum, kimse saklamadı.’*  → `n31e3`
`n31e3` **İpekçi Emine Hanım:** “Üçüncü damga sizin yeminiz, kefil adayı. Kendi sözünüzle söyleyin.”
  - ▸ **[Merhamet]** “Üç: Bozarsa bedeli benim; ama bozmayacağını biliyorum.” → `n32m`  *etki:* ilişki Matteo Conti +4
  - ▸ **[Kurnazlık]** “Üç: Her satırına iki imza atarız; yazılmamış sözü saymam.” → `n32k`  *etki:* ilişki Matteo Conti +2
  - ▸ **[Yiğitlik]** “Üç: Yolun ortasında bırakmam. Bırakırsam avucum söylesin.” → `n32y`  *etki:* ilişki Matteo Conti +3
  - ▸ **[Hikmet]** “Üç: Süresi bellidir; ucu açık kalmasın. Telafi bitince kefalet de biter.” → `n32h`  *etki:* ilişki Matteo Conti +3
`n32m` **Matteo Conti:** “Bozmayacağım. Yine de bozarsam, bu söz defterimin ilk satırı olsun; ikinci satırı kendi aleyhime ben yazarım.”  → `n33`
`n32k` **Matteo Conti:** “Bu söz benim kalemime yakışır. İki imza, iki defter; biri senin.”  → `n33`
`n32y` **Matteo Conti:** “Avuç söylesin… Bu cümleyi saklayacağım, yoldaş. Bozmamak için daha iyi sebep bilmiyorum.”  → `n33`
`n32h` **İpekçi Emine Hanım:** “Süre yazılı olmalı. Ucu açık bırakılan düğüm, bir gün kendi ayağına dolanır; siz bunu bilerek söylediniz.”  → `n33`
`n33` *Emine avucunu avucuna bastırıyor. Sıcaklık yayılıyor; yaşam çizgisinin üstünde süt rengi bir iz beliriyor, Hagop’unkinin ikizi.*  
  ↳ *etki:* ipucu-sunum `ak_damga`; ilişki Matteo Conti +10; ilişki İpekçi Emine Hanım +5  → `n34`
`n34` **İpekçi Emine Hanım:** “Artık adayı değil, kefilsiniz. Ağırlık size ödünç verildi; geri vermeyi unutmayın.”  → `n35`
`n35` **Matteo Conti:** “Defterime yazdım: ‘Kefil var.’ İlk kez kendi lehime bir satır. Hak etmediğimi düşünüyorum; yine de yazdım.”  → `n36`
`n36` **Galatalı Nuri:** “Duydum ki kefil avuçları Hanım’ın defterine geçer. Yarın bu iz de orada… Ben söylemedim.”  → `n37`
`n37` *Kapıya yürürsün. Bekçi avucundaki izi görüp başını eğiyor; kuyruk ikiye ayrılıyor. Matteo arkandan, adımını saymadan geliyor.*  
  ↳ *etki:* **Perde biter** `sp_37_matteonun_kefili`
`n31m` **İpekçi Emine Hanım:** “Kefil olurum. Ağırlık bende, hesabı sizde: iki yüz akçe karşılık, yarın tezgâhıma. Ağırlık omuzda değil, düğümde taşınır.”  → `n31m2`
`n31m2` **Matteo Conti:** “Ben şunu biliyorum: bu kefalet senin değil, Emine Hanım’ın. Defterime iki satır yazıyorum: borcum Hanım’a, borcum sana.”  → `n31m3`
`n31m3` *Emine avucunu bekçiye açıyor: soluk, eski bir iz. Bekçi deftere ‘Kefil: İpekçi Emine’ yazıyor; kapı Matteo’ya açılıyor.*  
  ↳ *etki:* ilişki Matteo Conti +3; ilişki İpekçi Emine Hanım +2; ipucu-sunum `kefil_emine`  → `n31m4`
`n31m4` *Kapıya yürürsünüz. Bekçi Emine’nin avucundaki izi görüp başını eğiyor; sana bir bakış bile ayırmıyor.*  
  ↳ *etki:* **Perde biter** `sp_37_matteonun_kefili`
`n31h` **Matteo Conti:** “Anlıyorum. Reddedilmek de bir satırdır; kendi aleyhime yazarım. Bunu senin kusurun yapmayacağım.”  → `n31h2`
`n31h2` **İpekçi Emine Hanım:** “Ağırlığı ödünç vermemek de bir ölçüdür, Conti. Ama kapı bir daha kefilsiz açılmaz.”  → `n31h3`
`n31h3` *Matteo bekçiye ‘geçici misafir’ vergisini sayıyor; kapının kenarına kırmızı tebeşirle bir çarpı çiziliyor. Bekçi sana bakmıyor bile.*  
  ↳ *etki:* ilişki Matteo Conti -6  → `n31h4`
`n31h4` *Matteo tek başına içeri giriyor, defterini göğsüne bastırarak. Kapı arkasından gürültüyle kapanıyor.*  
  ↳ *etki:* **Perde biter** `sp_37_matteonun_kefili`

#### `dlg_sp38_bedesten_mahzeni` — Bedesten Mahzeninin Gölgesi

*Perde:* `sp_38_bedesten_mahzeni` · *Yer:* `node_istanbul` · *Başlangıç:* `n01` · *49 düğüm, 7 seçenek, 768 sözcük (≈ 5.3 dk)* · Mühürhane’nin demir kapısı: ahi düğümü sınavı (ahilik 25) ve altı avuç yuvası (beş kapı kefili: Hagop/Süleyman/Temel/Belkıs/Eleni; altıncısı Emine; D08 yankısı); mahzenden taze mürekkep kokusu; Gece Alkarısı = zorlu rızanın ruhu (adı kazınmış); Oltu taşıyla mühürle (merhamet +8) ya da kılıçla bastır (yiğitlik +8); Emine’nin üç sözü, Parça VI + Eski Bedesten Anahtarı, +420; Selin’in şifresi İstanbul’da; q_kefalet_istanbul; kanca: ‘Parçaları bir arada tutma. Birlikte olmaları bile bir ahittir.’


**Sahne 1 — Mühürhane kapısı: altı avuç yuvası**

`n01` *Bedesten’in altına iniyorsunuz. Mühürhane’nin kapısı demirden, tek parça; ortasında iki sıra, altı avuç oyuğu. Emine önde, Matteo arkada.*  
  ↳ *etki:* ipucu-sunum `muhurhane_kapisi`  → `n02`
`n02` **İpekçi Emine Hanım:** “Altı yuva, altı kefil. Beşi sizde, altıncı bende. Yuva ölçüsüz eli reddeder; önce ustalığınıza bakacağım, kefil adayı.”  → `n03`
`n03` *Emine bir ip uzatıyor: ahi düğümü, çift sargılı, ucu içte. ‘Zorlamadan çözün.’*
  ↳ *yönlendirme:* minSkill={'ahilik': 25} → `n04` | varsayılan → `n03x`
`n03x` **İpekçi Emine Hanım:** “Zorluyorsunuz; düğüm zorlayanı sever. Ahilikte biraz daha yoğrulun, kefil adayı. Kapı sabırlıdır.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`
`n04` *Düğüm tek hareketle açılıyor; ip kendiliğinden bir halka oluyor. Emine başını bir parmak eğiyor: ölçü doğru.*  → `n05`
`n05` *Birinci yuva: Sivas. İlk parçayı oyuğa tutarsın; Hagop’un geniş, nasırlı avucunun ölçüsü ısınıyor.*
  ↳ *yönlendirme:* bayrak `flag_kefalet_sivas` → `n06` | varsayılan → `n05x`
`n06` *İkinci yuva: Ankara. Süleyman Usta’nın düğümlü, sert elinin ölçüsü; oyuk sıcacık.*
  ↳ *yönlendirme:* bayrak `flag_kefalet_ankara` → `n07` | varsayılan → `n05x`
`n07` *Üçüncü yuva: Samsun. Temel’in dümen tutan avucu; oyuk, tuzlu bir rüzgâr gibi serin.*
  ↳ *yönlendirme:* bayrak `flag_kefalet_samsun` → `n08` | varsayılan → `n05x`
`n08` *Dördüncü yuva: Mersin. Belkıs’ın serin, kuru avucu; oyuk bir mağara gibi sessiz.*
  ↳ *yönlendirme:* bayrak `flag_kefalet_mersin` → `n09` | varsayılan → `n05x`
`n09` *Beşinci yuva: Aydın. Eleni’nin halattan nasırlı avucu; oyuk deniz tuzu kokuyor.*
  ↳ *yönlendirme:* bayrak `flag_kefalet_aydin` → `n10` | varsayılan → `n05x`
`n05x` *Yuvalardan biri soğuk kalıyor: bir kapının kefili parçasını henüz vermemiş. Eksik kapıya dön; Mühürhane beklemeyi bilir.*  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`
`n10` **İpekçi Emine Hanım:** “Altıncı yuva benim.”
  ↳ *yönlendirme:* bayrak `flag_matteo_kefil_evet` → `n10a` | bayrak `flag_matteo_kefil_emine` → `n10b` | varsayılan → `n10c`
`n10a` **İpekçi Emine Hanım:** “Avucunuzdaki iz kapıyı ısıtıyor; kefil olan el yuvayı kolay bulur. Conti’nin ağırlığı sizde, yine de kendi ağırlığınızı taşıyacaksınız.”  → `n11`
`n10b` **İpekçi Emine Hanım:** “Conti’nin ağırlığı bende; kapı bunu bilir, sizden iz beklemez. Bugün yalnız kendi kefaletinizi taşıyacaksınız.”  → `n11`
`n10c` **İpekçi Emine Hanım:** “Conti’nin ağırlığını taşımadınız; kapı bunu da bilir, yadırgamaz. Kapı yalnız taşıdığınızı tanır.”  → `n11`
`n11` *Emine avucunu altıncı yuvaya bastırıyor. Demir uğulduyor; kanatlar içeri açılıyor. Aşağıdan soğuk, mum ve taze mürekkep kokusu yükseliyor.*  
  ↳ *etki:* ipucu `clue_taze_murekkep`  → `n12`
`n12` **Matteo Conti:** “Taze mürekkep. Bu kadar eski bir yerde bu kadar taze… Defterlerin en eskisi bile böyle kokmaz, Hanımefendi.”  → `n13`
`n13` **İpekçi Emine Hanım:** “Mühürhane’nin kâtipleri her gün yazar; mürekkep hep taze olur, Conti. Aşağı inin; ağırlık beklemez.”  → `n20`

**Sahne 2 — Mahzen bekçisi: zorlu rızanın hatırası**

`n20` *Mahzenin ortasında kırmızı bir sis dönüyor. İçinde küçük bir el, mumun içine bastırılmış gibi, bırakmıyor.*  → `n21`
`n21` **İpekçi Emine Hanım:** “Gece Alkarısı derler; adı değil, işidir. Birinin elini tutup mumuna bastırırlar: harf tamam olur, ruh çiğnenir.”  → `n22`
`n22` *Sisten bir ses değil, bir nefes geliyor: ‘Evet… evet… evet…’ Her ‘evet’ bir ‘hayır’ın üstüne yapıştırılmış gibi.*  
  ↳ *etki:* ipucu `clue_zorlu_riza_ruhu`  → `n23`
`n23` **Matteo Conti:** “‘Rıza’ sütunu dolu görünür, içi boş. Rüstem’in poliçelerinde de böyle satırlar vardı, yoldaş: imza yerinde, istek yok.”  → `n24`
`n24` *Sis avucunun çevresinde yavaşça dönüyor; ‘evet’ ağırlaşıyor. Emine geri çekilmiş, bekliyor. Ne yaparsın?*
  - ▸ **[Hikmet]** “Ruha sor: ‘Seni kim zorladı?’ (Dinlemek vakit alır)” *(bir kez)* → `n25h`
  - ▸ **[Merhamet]** “Oltu taşını uzat: ‘Zorlama bitti; hayır diyebilirsin.’ (1 Oltu taşı)” *(koşul: eşya `item_oltu_tasi`×1)* → `n26m`  *etki:* − `item_oltu_tasi`×1; bayrak `flag_alkarisi_muhurlendi`; Merhamet +8
  - ▸ **[Yiğitlik]** “Kılıcı çek; mahzeni susturmadan geri gitmem.” → `n26y`  *etki:* bayrak `flag_alkarisi_dovus`; Yiğitlik +8; ipucu-sunum `alkarisi_dovus`
`n25h` *Sis bir an duruyor. Mumun içindeki küçük el gevşiyor; mumun yüzünde bir ad kazınmış, üstü kırmızı mumla örtülmüş.*  
  ↳ *etki:* Hikmet +2  → `n25h2`
`n25h2` **İpekçi Emine Hanım:** “Adı silinmiş; kâtipler silmiş, kefiller değil. Oltu, rızanın tersidir: ‘hayır’ diyebilen taş. Onunla mühürlenen ruh susmaz, dinlenir.”  → `n24`
`n26m` *Oltu taşını sisin ortasına tutarsın. Koyu, sıcak bir taş; içinde zayıf bir ışık. ‘Hayır’ deme hakkını ona geri veriyorsun.*  → `n26m2`
`n26m2` *Küçük el mumdan ayrılıyor. Sis dağılmıyor, yalnız yavaşlıyor; ‘evet’ bir iç çekişe dönüşüp mahzenin zeminine iniyor.*  → `n27a`
`n26y` *Kılıcı çekersin. Sis kılıçtan kaçıp demirin dibinden dönüyor; ilk darbede yalnız soğuk yarılıyor. Mum bir an kızarıyor.*  → `n26y2`
`n26y2` *Üçüncü darbe sisi köşeye sıkıştırıyor. Ruh çöküyor ama susmuyor; mumun içindeki el hâlâ bırakmıyor.*  → `n27b`
`n27a` **İpekçi Emine Hanım:** “Rızanın tersini yine rıza kapatır. Susturmadınız, dinlendirdiniz. Bu ağırlık size ödünç yazıldı.”  → `n28`
`n27b` **İpekçi Emine Hanım:** “Demirle susan ruh, bir gün aynı demire döner. Ağırlık arttı, kefil adayı; bilerek taşıyın.”  → `n28`
`n28` **Matteo Conti:** “Ben şunu biliyorum: bu ruh kendi kendine doğmadı. Biri yazdı; biri hâlâ yazıyor olabilir, yoldaş.”  → `n30`

**Sahne 3 — Emine’nin kefalet töreni**

`n30` *Mahzenin ucunda taş bir tezgâhın üstünde altı oyuklu bir tabla var. Emine ipek bir ipi altı düğüme bağlıyor; her düğüm bir kapı.*  → `n31`
`n31` **İpekçi Emine Hanım:** “Kefalet üç sözdür. Bir: rızam var, kimse zorlamadı. İki: bedelini biliyorum, kimse saklamadı.”  → `n32`
`n32` **İpekçi Emine Hanım:** “Üç: ağırlığı bilerek taşımaya devam edeceğim. Düğümü kendi elimle atarım; kimseye attırmam.”  → `n33`
`n33` *Emine avucunu tablaya bastırıyor; altıncı oyuk ısınıyor. Parça VI avucuna düşüyor: altı düğümlü ince bir şerit işli, ağır, sıcak taş.*  
  ↳ *etki:* + `item_parca_kefalet`×1; bayrak `flag_kefalet_istanbul`; ipucu-sunum `parca_uyandi`  → `n33b`
`n33b` **İpekçi Emine Hanım:** “Düğüm atıldı. Sorunuz varsa şimdi sorun, kefil; ağırlık sorusuz taşınmaz.”
  - ▸ **[Merhamet]** “Siz neden kefil oldunuz, Emine Hanım?” *(bir kez)* → `n33m`
  - ▸ **[Kurnazlık]** “Konsey bu mahzeni ne için tutuyor?” *(bir kez)* → `n33k`
  - ▸ **[Hikmet]** “Altı parçayla ne yapacağız?” *(bir kez)* → `n33h`
  - ▸ “Soracağım kalmadı.” → `n34`
`n33m` **İpekçi Emine Hanım:** “Bir borçluya kefil oldum; öldü, borcunu ben ödedim. Ağırlığı o gün öğrendim. Sigorta o gün bana yalan göründü, bugün de görünüyor.”  → `n33b`
`n33k` **İpekçi Emine Hanım:** “Burası Mühürhane’nin vicdanı. Konsey yazar, kefil taşır; ikisi aynı odada olunca mürekkep taze kalır, ruhlar da burada kalır.”  → `n33b`
`n33h` **İpekçi Emine Hanım:** “Altısı da birer söz: Söz, Emek, Rıza, Sır, Vakit, Kefalet. Tek tek taşınır; yan yana ağırlaşır. Bunu bir ustadan öğrendim.”  → `n33b`
`n34` **İpekçi Emine Hanım:** “Bir de şu: Eski Bedesten Anahtarı. Kimsenin bilmediği bir kapıyı açar. Sizde kalsın; Konsey’in elinde olmasın.”  
  ↳ *etki:* + `item_bedesten_anahtari`×1  → `n35`
`n35` **İpekçi Emine Hanım:** “Kefil sandığının payı: dört yüz yirmi akçe. Altı kapıyı taşıyanın hakkı; ödünç değil.”  
  ↳ *etki:* +420 akçe; ipucu-sunum `kese_aldin`  → `n36`
`n36` *Altı parça tablanın üstünde yan yana: altı taş, altı ahit satırı. Aynı anda hafifçe ısınıp soğuyorlar; sanki nefes alıyorlar.*  → `n37`
`n37` **İpekçi Emine Hanım:** “Galata’da bir baharatçı anlatıyor: ‘Mersinli kadının şifresi İstanbul’a ulaştı’, diyor. Şifre ağırlığa benzer; kimin omzunda durduğu önemli.”  → `n38`
`n38` **İpekçi Emine Hanım:** “Çözgüyü ve atkıyı anlamak isterseniz tezgâhım açık. Kendi hikâyenizi bir motife dokumayı öğretirim.”
  ↳ *yönlendirme:* minRelationship={'npc_marmara_emine': 45} → `n38a` | varsayılan → `n38b`
`n38a` *Emine bir ip makarası uzatıyor; düğüm sırasının başına bir iplik ilişiyor. Çıraklık başlıyor.*  
  ↳ *etki:* görev başlar `q_kefalet_istanbul`  → `n39`
`n38b` *Emine makarayı yerine koyuyor: ‘Vakit gelince. Ağırlığı ölçmeden düğüm atılmaz.’*  
  ↳ *etki:* görev ertelenir `q_kefalet_istanbul`  → `n39`
`n39` *Mühürhane’den çıkarken Marmara kıyısının yolları önünde açılıyor: İzmit, Bilecik, Yalova, Mudanya, Sapanca.*  
  ↳ *etki:* açılır `node_izmit_hani`; açılır `node_bilecik_hani`; açılır `node_yalova`; açılır `node_mudanya`; açılır `node_sapanca`  → `n40`
`n40` **İpekçi Emine Hanım:** “Parçaları bir arada tutma, kefil. Birlikte olmaları bile bir ahittir.”  
  ↳ *etki:* **Perde biter** `sp_38_bedesten_mahzeni`

#### `dlg_sp39_zumrutun_cayi` — Zümrüt Hatun’un Çayı

*Perde:* `sp_39_zumrutun_cayi` · *Yer:* `node_istanbul` · *Başlangıç:* `n01` · *47 düğüm, 14 seçenek, 700 sözcük (≈ 4.8 dk)* · Davet kâğıdı (sola yatık el); Karakaş Doğan’ın sessiz nöbeti (adı ilk kez; ‘M.-başı K.D.’); köşkte Zümrüt: ‘biz’ dili, çayı içmez (her akşam alt kata taze bardak); masada Mahmut’un ‘Kapı Taşı’ raporu; teklif: Mühür birlikte tamamlansın, kızım uyansın, düzen kalsın; D10 reddet / oyala (arşivden Parça doğrulama ölçüsü) / geçici ortak (Defne ve Hagop −10, arşiv anahtarı); kanca: ‘Kızımın adı Nare. Kimse bir kez bile sormadı.’


**Sahne 1 — Köşkün kapısı: Karakaş’ın nöbeti**

`n01` *Bedesten’in kapısında bir kâtip çırağı yolunu kesiyor; elinde tek satırlık bir kâğıt: ‘Çaya bekleriz.’*  
  ↳ *etki:* ipucu-sunum `davet_kagidi`  → `n02`
`n02` *İmza yok. Sola yatık, ölçülü el: Bekir’in defterinin son sayfası, Rüstem’in cetveli, Mahmut’un tebliği. Artık bir adı var: Zümrüt.*  → `n03`
`n03` *Matteo’yu Kirkor’un hanına gönderiyorsun; davet tek kişilik. Köşk, arka avluda bir çınarın altında. Kapıda bir adam bekliyor.*  → `n04`
`n04` *Duvar gibi dik, elleri arkada; koltuğunun altında kapaklı küçük bir defter. Yüzü bir defter sayfası: okunuyor, anlaşılmıyor.*  → `n05`
`n05` **Muhafız-başı Karakaş Doğan:** “Silah… kapıda kalır. Rapor yazılacak; adın dahil.”
  - ▸ **[Hikmet]** “Kılıcı bırak: ‘Çaya kılıçla gelinmez.’” → `n05a`
  - ▸ **[Yiğitlik]** “Kılıç omzumda kalır; çay sıcakken kimseye dönmez.” → `n05b`
  - ▸ **[Kurnazlık]** “Muhafız-başı, Boz Ömer sizi aynı ateşin başında anıyor.” → `n05c`
`n05a` **Muhafız-başı Karakaş Doğan:** “Rapor: silahsız giriş.”  → `n06`
`n05b` **Muhafız-başı Karakaş Doğan:** “…Rapor: silahlı misafir. Geç.”  → `n06`
`n05c` *Karakaş’ın kalemi kâğıtta duruyor. İlk kez gözü kapıdan ayrılıp yüzüne geliyor; çenesinde bir kas oynuyor.*  → `n05d`
`n05d` **Muhafız-başı Karakaş Doğan:** “…Rapor sabaha. Kapı açık.”  → `n06`
`n06` **Başkâtip Zümrüt Hatun:** “Karakaş, misafirimizi ayakta bekletme. Biz çayı doldurduk bile.”  → `n10`

**Sahne 2 — Zümrüt’ün teklifi: ‘Ortak ol’**

`n10` *Köşk küçük: ıhlamur, mum, kömür kokusu. Pencere önünde yeşil kuşaklı, gümüş saçlı bir kadın; iki bardağa çay doldurmuş.*  
  ↳ *etki:* ipucu-sunum `kosk_ici`  → `n11`
`n11` *Kendi bardağını iki avucuyla sarıyor; içmiyor. Duvarda alçak bir kapı var; aşağı inen merdivenin ışığı altından sızıyor.*  → `n12`
`n12` **Başkâtip Zümrüt Hatun:** “Hoş geldiniz. Biz sizi hesap sormak için çağırmadık; hesap Mühürhane’de görülür. Buyurun, çay taze.”
  ↳ *yönlendirme:* bayrak `flag_matteo_kefil_evet` → `n12a` | varsayılan → `n13`
`n12a` **Başkâtip Zümrüt Hatun:** “Avucunuzdaki iz yeni; Conti’nin ağırlığını siz taşıyorsunuz. Kefil olmak pahalıdır, biz bunu biliriz.”  → `n13`
`n13` **Başkâtip Zümrüt Hatun:** “Muhafız-başımız Karakaş Doğan. Konuşmaz; dinler. Biz konuşuruz.”  → `n14`
`n14` *‘M.-başı K.D.’: Kefilsiz Avı emrinin ve incir kâğıdındaki notun imzası. Harfler yerine oturuyor.*  → `n15`
`n15` *Masada kırmızı mumla kapalı bir dosya: ‘Sivas — Kapı Taşı’. Alt köşede Mahmut’un düz el yazısı: ‘Tanık: Hatice Hanım. Usulen.’*  → `n16`
`n16` **Başkâtip Zümrüt Hatun:** “Kâtibimiz yalnız gördüğünü yazar; yorum bizim işimiz. Kapı Taşı’nı yazdı, ‘kapı’nın ne olduğunu yazmadı. Siz biliyorsunuz, değil mi?”
  - ▸ **[Hikmet]** “Bunu bana neden gösteriyorsunuz?” → `n17a`
  - ▸ **[Kurnazlık]** “Kâtibiniz bir tanık yazmış. Titiz mi, vicdanlı mı?” → `n17b`
  - ▸ **[Merhamet]** “Hatice’nin kızı Sedef de uyuyor. Onları kim uyandıracak?” → `n17c`
`n17a` **Başkâtip Zümrüt Hatun:** “Saklamak güven vermez. Güvenmek isteyen önce göstereceğini gösterir; biz de gösteriyoruz.”  → `n20`
`n17b` **Başkâtip Zümrüt Hatun:** “Tanık yazan kâtip ya titizdir ya vicdanlı. İkisi de bu şehirde pahalıdır; biz ikisini de korumaya çalışırız.”  → `n20`
`n17c` **Başkâtip Zümrüt Hatun:** “Biz uyandıracağız. Kızım da aynı yatakların birinde uyuyor; konuşmamızın sebebi bu.”  → `n20`
`n20` **Başkâtip Zümrüt Hatun:** “Yirmi dört yıl önce ambarlar boşalınca bir ahit yazdık: bütün aç doyana dek. Yüz bin kişi doydu; ahit hâlâ doymamış gibi davranıyor.”  → `n21`
`n21` **Başkâtip Zümrüt Hatun:** “Biz kimseyi uyutmak istemedik. Biz yalnızca kimsenin aç yatmamasını istedik.”  → `n22`
`n22` **Başkâtip Zümrüt Hatun:** “Ahit süresiz yazıldı; süresiz ahdi yalnız tam Mühür çözer. Altı parça şu an heybenizde. Kapıları siz açtınız.”  → `n23`
`n23` **Başkâtip Zümrüt Hatun:** “Ortak olun. Mühür birlikte tamamlansın: uyuyanların hepsi uyanır, kızım da. Ahit kapanır, düzen yerinde kalır.”  → `n24`
`n24` *Zümrüt alçak kapıya bir an bakıyor. Karakaş kapının yanında kıpırdamıyor; kalemi bile susuyor.*  → `n25`
`n25` **Başkâtip Zümrüt Hatun:** “Ortaklık geçici olur; ahit kapandığı gün biter. Parçalar Mühürhane’de birleşir. Emine Hanım kapıyı tutar, Karakaş yolu.”  → `n26`
`n26` **Başkâtip Zümrüt Hatun:** “Sorunuz varsa sorun. Soru sormaya alışığız; yanıtlamayı da öğreniriz.”
  - ▸ **[Hikmet]** “Düzen derken yatak bedellerini mi kastediyorsunuz?” *(bir kez)* → `n27a`
  - ▸ **[Merhamet]** “Çayınızı neden içmiyorsunuz?” *(bir kez)* → `n27b`
  - ▸ **[Kurnazlık]** “Parçalar sizde birleşirse bize ne kalır?” *(bir kez)* → `n27c`
  - ▸ **[Hikmet]** “O kış gerçekten ne oldu, Hatun?” *(bir kez)* → `n27d`
  - ▸ “Kararımı vereyim.” → `n30`
`n27a` **Başkâtip Zümrüt Hatun:** “Yatak bedeli ambarın kirasıdır. Kaldırırsanız ambar kapanır, kış kendi hesabını açar. Biz ekmeğin hesabını tutarız.”  → `n26`
`n27b` **Başkâtip Zümrüt Hatun:** “Kızım çayı sıcak severdi. Her akşam aşağıya taze bir bardak indiririz. Biz içmeyiz; çay onun hakkı.”  → `n26`
`n27c` **Başkâtip Zümrüt Hatun:** “Kefiller yerinde kalır; ağırlık Konsey’le paylaşılır. Paylaşılan ağırlık hafifler. Güven, güvenceyle ayakta kalır.”  → `n26`
`n27d` **Başkâtip Zümrüt Hatun:** “Ambarlar boşaldı, kapıya çocuklar geldi. Çocuk ‘aç’ demez, ‘soğuk’ der. O gece biz ahdi yazdık; tek kalemle.”  → `n27e`
`n27e` **Başkâtip Zümrüt Hatun:** “Doğru yaptık. Yalnız doğru başlamak, doğru bitirmek demek değildir; bunu geç öğrendik.”  → `n26`

**Sahne 3 — Karar: reddet / oyala / ortak ol**

`n30` **Başkâtip Zümrüt Hatun:** “Cevabınızı bekliyoruz. ‘Hayır’ da bir cevaptır; biz ikisine de aynı kibarlıkla karşılık veririz.”
  - ▸ **[Yiğitlik]** “Reddet: ‘Parçalar bu masaya gelmez.’ (Karakaş sizi rapora yazar)” → `n31r`  *etki:* bayrak `flag_zumrut_red`; Yiğitlik +8
  - ▸ **[Kurnazlık]** “Oyala: ‘Düşüneyim; önce arşivinizden bir sayfa.’ (kimseye söz vermezsin)” → `n31o`  *etki:* bayrak `flag_zumrut_oyala`; Kurnazlık +8
  - ▸ **[Hikmet]** “Geçici ortaklık: ‘Mühür birlikte tamamlansın.’ (Defne ve Hagop’un güveni −10)” → `n31k`  *etki:* bayrak `flag_zumrut_ortak`; Hikmet +8; ilişki Defne -10; ilişki Hagop -10
`n31r` **Başkâtip Zümrüt Hatun:** “Sesimi yükseltmeyeceğim. Haklı olduğumda buna ihtiyacım olmaz.”  → `n31r2`
`n31r2` **Başkâtip Zümrüt Hatun:** “‘Hayır’ı kibarca söyleyene saygı duyarız. Bedelini yazan biz değiliz; zaman yazar.”  → `n32r`
`n32r` *Karakaş’ın kalemi ilk kez hızlanıyor: iki satır, bir çizgi. Sana bakmıyor; bakmasına gerek yok.*  → `n40`
`n31o` **Başkâtip Zümrüt Hatun:** “Düşünmek hakkınızdır; biz beklemeyi biliriz. Güvencenin ilk adımı: arşivimizden bir sayfa, Parça doğrulaması.”  → `n32o`
`n32o` *Kâğıtta üç ölçü: ağırlık, avuçta ısınma süresi, damar yönü. ‘Gerçek parça yüz nefeste ısınır; damarı kapıya bakar.’*  → `n33o`
`n33o` *Üçünü ölçen gerçeği ayırır. Üçünü bilen bir demirci de sahtesini döker; sayfayı aklına yazıyorsun.*  → `n34o`
`n34o` **Başkâtip Zümrüt Hatun:** “Üç gün bekleriz; kış beklemez. Karakaş, misafirimizi kapıya.”  → `n35o`
`n35o` **Muhafız-başı Karakaş Doğan:** “Rapor: düşünüyor.”  → `n40`
`n31k` **Başkâtip Zümrüt Hatun:** “Güvence ilk adımdır: arşivimizin kapısı bundan sonra size de açık. Karakaş, anahtarı.”  → `n32k`
`n32k` *Karakaş belindeki halkadan ince bir anahtarı çıkarıp masaya bırakıyor: Konsey arşivinin kapısı. Bu kez rapor yazmıyor.*  
  ↳ *etki:* ipucu-sunum `arsiv_anahtari`  → `n33k`
`n33k` *Heybedeki Parçalar bir an soğuyor. Hagop’un çayı çevirişi, Defne’nin kekik ezen elleri gözünün önünden geçiyor.*  → `n40`
`n40` *Zümrüt seni kapıya kadar geçiriyor. Alçak kapının altından sızan ışık yeşil kuşağına vuruyor; bardağı hâlâ avucunda, içilmemiş.*  → `n41`
`n41` **Başkâtip Zümrüt Hatun:** “Kızımın adı Nare. Kimse bir kez bile sormadı.”  
  ↳ *etki:* ipucu `clue_nare_adi`; **Perde biter** `sp_39_zumrutun_cayi`

#### `dlg_sp40_kapalicarsi_mezadi` — Kapalıçarşı Mezadı

*Perde:* `sp_40_kapalicarsi_mezadi` · *Yer:* `node_istanbul` · *Başlangıç:* `n01` · *41 düğüm, 8 seçenek, 717 sözcük (≈ 4.9 dk)* · Mezat taşı: Nusret’in vekili dellal; Nuri’nin listesinde Selma’nın tiftik şalı (‘babam için’, KANAL notu; isteğe bağlı +rel); Rüstem Matteo’ya ‘sigortalı ortaklık’ sunar, Matteo defterini kapatır (tanık + tek müdahale); yedinci sıra: Altın Kervan armalı pusula gövdesi — Konsey kimin el kaldıracağını görmek ister; ödeme: altın (300; yiğitlik) / Matteo’nun imzalı haritası (hikmet) / Nuri’nin ağı (kurnazlık); gövde kapağa oturur: iğne döner, Kapı Yolu (altı nokta, Aksaray yönü), kapakta altı sıra çizik; Rüstem korkar; Bedesten’in üstüne altı kırmızı sancak.


**Sahne 1 — Mezat taşı: Rüstem, Nusret’in vekili ve Nuri**

`n01` *Kapalıçarşı’nın mezat taşı sabahtan kalabalık: yüz tezgâh, bin ayak sesi. Kürsüde Nusret’in vekili ince sesle sıra okuyor.*  
  ↳ *etki:* ipucu-sunum `mezat_salonu`  → `n02`
`n02` *Matteo önünde yürüyor; bir adım gerisinde Emine, ellerini kuşağının önünde kavuşturmuş, çarşıyı ölçer gibi bakıyor.*  → `n03`
`n03` **Galatalı Nuri:** “Duydum ki… yok, söylemeyeyim. Ama sen duydun: yedinci sırada ‘kayıt dışı Altın Kervan malı’ var, ahbap. Etrafına bak.”  → `n04`
`n04` *Nuri mezat listesini uzatıyor. Üçüncü kalem: Ankara tiftiğinden bir şal; kenarda kurşun kalemle bir not: ‘babam için.’*  → `n05`
`n05` **Galatalı Nuri:** “Duydum ki… şalın sahibi Ankaralı bir kadınmış. Efes’teki yatağın bedeli bitmiyormuş; şal da o bedelden bir parça.”
  - ▸ **[Merhamet]** “Şalı al: Selma’nın babası için. (40 akçe)” *(koşul: ≥40 akçe)* → `n05a`  *etki:* -40 akçe; ilişki Sofçu Selma +4
  - ▸ “Şal bekleyebilir; sıra gövdede.” → `n06`
`n05a` *Çekiç üçüncü sırada iniyor. Şalın ucundaki ‘babam için’ etiketini kesip cebine koyuyorsun; tiftik avucunda sıcak.*  → `n06`
`n06` *Ön sırada abaküsünü dizine koymuş Rüstem Ağa; sizi görünce kalkıyor. Gülümsemesi para sayar gibi: iki parmağı birbirini ovuşturuyor.*  → `n07`
`n07` **Sarraf Rüstem Ağa:** “Conti Efendi! Ne güzel tesadüf, dostum. Size bir şey önereyim, hiç acelesi yok: sigortalı ortaklık. Primi yalnızca simgesel.”  → `n08`
`n08` **Sarraf Rüstem Ağa:** “Haritanın yarısı bizde zaten. Siz yarısını getirin; borcunuz silinir, adınız yeniden yazılır. Cömertlik de bir sigortadır.”  → `n09`
`n09` **Matteo Conti:** “Ben şunu biliyorum: her defterin son satırı bir toplamdır. Sizinki kefillerin uykusu. Defterimin bu sayfası kapalı, Ağa.”  → `n10`
`n10` *Matteo defterini kapatıyor; kapak sesi tokat gibi. Rüstem’in gülümsemesi yerinde kalıyor, gözleri kayıyor. Sana dönüyor.*
  - ▸ **[Yiğitlik]** “Defter kapandı, Ağa. Söz de bitti.” → `n11y`  *etki:* ilişki Matteo Conti +2
  - ▸ **[Kurnazlık]** “Primi kim ödüyor, Ağa? Kefilin uykusu mu?” → `n11k`
  - ▸ **[Hikmet]** “Sus; Matteo’nun kapağı yeter.” → `n11h`  *etki:* ilişki Matteo Conti +3
`n11y` **Sarraf Rüstem Ağa:** “Elbette, dostum, elbette. Korkulacak bir şey yok. Primi… yok, hiç söz etmeyelim.”  → `n12`
`n11k` **Sarraf Rüstem Ağa:** “Prim… ödeyen uyuyan değil, korunan. Yani… yanlış anlaşıldı. Yanlış anlaşıldı, dostum; çok kibarca rica ederim.”  → `n12`
`n11h` *Matteo’nun omzu bir parmak gevşiyor. Rüstem yalnız ona bakıyor; bir şeyi ölçüp tarttıktan sonra geri çekiliyor.*  → `n12`
`n12` **İpekçi Emine Hanım:** “Çözgü gerilmeden atkı sıkılmaz, Ağa. Zorla örülen kilim ilk yıkamada büzülür; sigorta da öyle.”  → `n20`

**Sahne 2 — Teklif: altın / harita / Nuri’nin ağı**

`n20` *Dellal yedinci sırayı okuyor: ‘Pusula gövdesi, pirinç, iğnesiz. Altın Kervan malı, kayıt dışı. Açılış üç yüz akçe.’*  → `n21`
`n21` *‘Ya da aynı değerde rota haritası. Mezat taşında kâğıt da altın sayılır.’ Salon uğulduyor; Rüstem sessiz, gözü kasada.*  → `n22`
`n22` *Kasanın iç yüzünde silik bir arma: bir sıra deve, hepsi aynı ipe bağlı; en öndekinin boynunda tek kandil. Murad’ın armasının aynısı.*  → `n23`
`n23` **Galatalı Nuri:** “Duydum ki… bu lotu Konsey çıkarttı, ahbap. Kim el kaldırırsa Karakaş’ın defterine yazılır; kapağın sahibini görmek istiyorlar.”
  ↳ *yönlendirme:* bayrak `flag_zumrut_ortak` → `n23o` | bayrak `flag_zumrut_red` → `n23r` | bayrak `flag_zumrut_oyala` → `n23d` | varsayılan → `n24`
`n23o` **Galatalı Nuri:** “Başkâtip’le ortak olduğunu da duydum ki… Bu lot, ortaklığın ilk sınavı olabilir, ahbap.”  → `n24`
`n23r` **Galatalı Nuri:** “Başkâtip’e ‘hayır’ dediğini de duydum ki… Bu lot onun cevabı olabilir, ahbap.”  → `n24`
`n23d` **Galatalı Nuri:** “Başkâtip’i oyaladığını da duydum ki… Oyalamak bir lotla sınanır; bu lot o sınav olabilir, ahbap.”  → `n24`
`n24` **Matteo Conti:** “Tuzak kokuyor, yoldaş; ama gövde olmadan kapak yarım pusuladır, yarım pusula yalan söyler. Bir bedel seçeceğiz.”  → `n25`
`n25` **İpekçi Emine Hanım:** “Üç yol var. Hangisini seçerseniz seçin, kefil, ağırlığı görünür taşıyın.”
  - ▸ **[Yiğitlik]** “Elini kaldır: 300 akçe, peşin. (Konsey yüzünü görür)” *(koşul: ≥300 akçe)* → `n30a`  *etki:* -300 akçe; bayrak `flag_mezat_altin`
  - ▸ **[Hikmet]** “Matteo çizsin: ‘Haritacının parası haritadır.’ (Matteo’nun bir gecesi)” → `n30b`  *etki:* bayrak `flag_mezat_harita`
  - ▸ **[Kurnazlık]** “Nuri’nin ağına gir: üç el senin adına kalkar. (Nuri’ye bir iyilik borcu)” → `n30c`  *etki:* bayrak `flag_mezat_nuri`; ilişki Galatalı Nuri +3
`n30a` *Elini kaldırıyorsun. Salon susuyor; dellal çekici ‘bir’, ‘iki’ demeden indiriyor: ‘Satıldı. Peşin, mezat taşına.’*  → `n31a`
`n31a` *Kese hafifliyor. Arka sırada bir kalem hızla kâğıda iniyor: Karakaş’ın adamı, yüzünü ezberliyor.*  → `n40`
`n30b` **Matteo Conti:** “Haritacının parası haritadır, yoldaş. Bir mürekkep, iki mum, bir gece. Defterime bir satır daha: bu sefer doğru yönde.”  → `n31b`
`n31b` *Matteo mezat taşında herkesin önünde kıyı çiziyor: Marmara, altı liman, güvenli sığınaklar. Köşeye ‘Conti’ yazıyor; kalem titriyor.*  → `n32b`
`n32b` *Dellal haritayı ışığa tutuyor, fiyatını mırıldanıyor. Ön sırada Rüstem çenesini ovuyor: eski bir elin çizgisini tanımış.*  → `n33b`
`n33b` **Matteo Conti:** “On iki yıl sonra bir haritaya ilk kez ‘Conti’ yazdım. Defterimde bir satır kapandı, yoldaş; öbürü açık kalsın.”  → `n40`
`n30c` **Galatalı Nuri:** “Duydum ki… yok. Duymadım; sen de duymadın. Üç el kalkacak, hiçbiri senin değil. Karşılığını sonra konuşuruz, ahbap.”  → `n31c`
`n31c` *Salonun üç köşesinde üç el kalkıyor: bir hamal, bir kâğıtçı çırağı, bir çaycı. Dellal çekici indiriyor; kimse sana bakmıyor.*  → `n32c`
`n32c` **Galatalı Nuri:** “Bir iyilik borcu, ahbap: bir gün sana bir şey soracağım, ‘hayır’ demeyeceksin. Ağzımı tutarım; ama herkesin kulağı bir, benimki iki.”  → `n40`

**Sahne 3 — Gövde kapağa oturur: Kapı Yolu ve alarm**

`n40` *Gövdeyi Emine’nin tezgâhında, fener ışığında kapağa oturtuyorsun. Halka altı kez dönüp kilitleniyor; pirinç pirince giriyor.*  
  ↳ *etki:* + `item_pusula_govdesi`×1; bayrak `flag_kapi_yolu`  → `n41`
`n41` *İğne bir tur dönüp Aksaray yönüne doğrulup duruyor. Kasanın içinde altı nokta yanıyor; ince bir çizgi hepsini bağlıyor.*  → `n42`
`n42` **İpekçi Emine Hanım:** “Altı nokta, bir çizgi: çözgü altı, atkı bir. Bu bir yol değil, bir kuşak; kapıları birbirine bağlıyor.”  → `n43`
`n43` *Kapağın iç yüzünde ince çizikler var; yazıya benziyor, mezat ışığında okunmuyor. Emine parmağını gezdiriyor: ‘Altı sıra.’*  → `n44`
`n44` **Sarraf Rüstem Ağa:** “Efendim… o kapağı bir an ışığa… yok yok, korkulacak bir şey yok. Çok güzel bir parça. Başkâtip’e… yani sigorta için, tabii.”  → `n45`
`n45` *Rüstem geri geri gidiyor, adım sayar gibi. Kapıda bir çocuk koşuyor; Bedesten tarafında bir boru ötüyor.*  → `n46`
`n46` **Galatalı Nuri:** “Duydum ki… duymadım. Ama bu boru ‘kapak göründü’ demek, ahbap. Çıkmamız lazım; bir iki dakika.”  → `n47`
`n47` *Dışarıda Bedesten’in tepesine kırmızı sancaklar çekiliyor: biri, ikisi, altısı. Çarşı nefesini tutuyor.*  
  ↳ *etki:* ipucu-sunum `alarm_borusu`; **Perde biter** `sp_40_kapalicarsi_mezadi`

#### `dlg_sp41_golgenin_yuzu` — Gölge’nin Yüzü

*Perde:* `sp_41_golgenin_yuzu` · *Yer:* `node_istanbul` · *Başlangıç:* `n01` · *43 düğüm, 15 seçenek, 760 sözcük (≈ 5.2 dk)* · Galata, Kirkor’un hanı, gece: mercimek çorbası (‘kimse aç yargılanmaz’); D05 varyantı (yoldaş ya da ‘tesadüfen’ gelen Kerem); Nuri’nin yarım doğruları (+KANAL: fenersiz kadırga + Temel’in tayfası, Yörükler ‘misafir’i Boğaz’a dek uğurlamış); dört iz sırayla (üç hilal kâğıt, hep önce varış, yatak 114 makbuzu, taze mürekkep; elde olmayan iz atlanır); papağan yalanı; ‘Yalan söylerken ayrıntı artırıyorsun, Kerem.’; itiraf (Gölge, Hümeyra, F1/F2’yi yazdı, parçayı hiç söylemedi, yatak bedeli = rehin); D15 af / ceza / çift ajan; kanca: ‘Bana son bir görev ver; ya da hiç verme.’


**Sahne 1 — Kanıt masası: dört iz**

`n01` *Galata’da gece. Kirkor’un hanı boşaltılmış; masada bir mum, bir kâse mercimek çorbası. Kirkor kapıya yakın, kollarını kavuşturmuş.*  
  ↳ *etki:* ipucu-sunum `kirkor_han_gece`  → `n02`
`n02` **Galatalı Hancı Kirkor:** “Kimse aç yargılanmaz, canım. Önce çorba, sonra hüküm. Kâsenin fiyatı yok; hükmün fiyatını sizler bilirsiniz.”  → `n03`
`n03` *Kapıda Nuri omzunu duvara yaslamış; fısıltısını tutmaya çalışıyor, tutamıyor. İçeri Kerem giriyor, koltuğunun altında yol notları defteri.*
  ↳ *yönlendirme:* bayrak `flag_kerem_yoldas` → `n04y` | bayrak `flag_kerem_reddedildi` → `n04r` | varsayılan → `n04r`
`n04y` **Kerem:** “Çorbayı sensiz içmem, gezgin; yol notu: sofra yolun yarısıdır. Saat tam dokuzdu — hayır, dokuza çeyrek vardı — buraya gelirken.”  → `n05`
`n04r` **Kerem:** “Tesadüf, gezgin! Saat tam dokuzdu — hayır, dokuza çeyrek vardı — Galata’dan geçiyordum, çorba kokusu yakaladı. Oturabilir miyim?”  → `n05`
`n05` *Kerem karşına oturuyor, katlı bir notu masaya sürüyor: ‘Sabah yazdım, gezgin.’ Yüzü gülüyor. Bu gece soru sorma sırası sende.*  → `n05b`
`n05b` **Galatalı Nuri:** “Duydum ki… yok, söylememeliyim. Ama Başkâtip’in bir ‘Gölge’si varmış, ahbap; Galata’dan yazıyormuş. Adını bilen yok.”  → `n05c`
`n05c` **Kerem:** “Her şehrin bir gölgesi vardır, Nuri. Bazıları da yalnızca ışığa yakın durur. Çorbanı iç, gezgin; yol notu: sıcak yemek, soğuk hüküm.”
  - ▸ **[Kurnazlık]** “Nuri, devam et. Ücretsiz bir haber de ver.” → `n05d`
  - ▸ **[Yiğitlik]** “Nuri, sus. Masada izler konuşacak.” → `n06`
`n05d` **Galatalı Nuri:** “Karşılıksız bir haber, ahbap: Boğaz’dan fenersiz bir kadırga geçmiş; yanında Samsun’dan Temel’in tayfası, ışıksız eşlik etmiş.”  → `n05e`
`n05e` **Galatalı Nuri:** “Bir de Yörükler, ‘misafir’ dedikleri bir kervanı Boğaz’a dek uğurlamış. Duydum ki… yok, bu kadar. Gerisini sen çıkar.”  → `n06`
`n06` *Cebindeki izleri tek tek masaya koyuyorsun.*
  ↳ *yönlendirme:* hasClue=clue_kerem_kagit → `n07` | hasClue=clue_kerem_hep_once → `n13` | hasClue=clue_yatak_makbuzu → `n19` | hasClue=clue_taze_murekkep → `n24` | varsayılan → `n30z`
`n07` *İlki, Kerem’in defterinden yırtılmış bir sayfa. Mum ışığında üç hilal filigranı beliriyor; sahte Matteo mektubundakinin aynısı.*
  - ▸ **[Hikmet]** “Sayfayı ışığa tut: ‘Aynı kâğıt, Kerem.’” → `n08`
  - ▸ **[Yiğitlik]** “Sayfayı masaya vur: ‘Bu kimin kâğıdı?’” → `n08`  *etki:* ilişki Kerem -1
`n08` **Kerem:** “Herkes aynı kâğıdı kullanır; Tersane Caddesi’nde mavi kapılı bir kâğıtçı… yeşil kapılı, hayır, mavi. Yol notu: ucuz kâğıt ortak kâğıttır.”
  ↳ *yönlendirme:* hasClue=clue_kerem_hep_once → `n13` | hasClue=clue_yatak_makbuzu → `n19` | hasClue=clue_taze_murekkep → `n24` | varsayılan → `n30`
`n13` *İkincisi, varış çizelgesi: Haymana, Gülek, Efes, İstanbul. Gittiğin her yerde Kerem bir adım önce oradaydı.*  → `n14`
`n14` **Kerem:** “Kâtibin yolu yoldan önce başlar, gezgin. Yol notu tutan, gideceği yeri önceden bilir; bu suç değil, meslek.”
  ↳ *yönlendirme:* hasClue=clue_yatak_makbuzu → `n19` | hasClue=clue_taze_murekkep → `n24` | varsayılan → `n30`
`n19` *Üçüncüsü, Efes Şifaiyesi’nden bir makbuz: Büyük Koğuş, yatak 114, Hümeyra. ‘Üç aylık bakiye… Ödenmedi.’*  → `n19b`
`n19b` *Kenarda sola yatık bir paraf; Büyük Defter’deki 187’nin, 212’nin, 340’ın eli. Kostas, Hasan, Selma’nın babası, şimdi Hümeyra: aynı sütun.*  → `n20`
`n20` **Kerem:** “Makbuz mu? Beypazarı’nda bir sahaf var; sarı bir papağanı var, adı Çiğdem. Papağan bir kitabın arasından düşürdü, ben aldım.”  → `n21`
`n21` **Kerem:** “Papağanın sol ayağında bakır bir halka vardı — sağ ayağında, hayır. Sahafın bıyığı kırıktı; yağmur batıdan esiyordu… doğudan.”  → `n22`
`n22` *Anlattıkça ayrıntı çoğalıyor: halka, bıyık, yağmurun yönü. Gülümsemesi aynı yerde duruyor; gözleri durmuyor.*
  ↳ *yönlendirme:* hasClue=clue_taze_murekkep → `n24` | varsayılan → `n30`
`n24` *Dördüncüsü, bu akşamki not: ‘Sabah yazdım.’ Parmağını sürüyorsun; leke bırakıyor. Koku tanıdık: Mühürhane mahzeninin mürekkebi.*  → `n25`
`n25` **Kerem:** “Sabah yazdım, gezgin: saat tam altıydı — hayır, altıyı çeyrek geçiyordu. Mürekkep gölgede geç kurur; nem, yağmur…”  → `n30`
`n30z` *Masaya koyacak iz bulamıyorsun. Ama Kerem konuştukça ayrıntı çoğalıyor: saat, renk, ad. Bu başlı başına bir iz.*  → `n30`
`n30` *Kerem’in anlatısı masaya dökülmüş: ayrıntı üstüne ayrıntı. Gülümsemesi yerinde; ona tutunan yalnız ayrıntılar.*
  - ▸ **[Hikmet]** “Yalan söylerken ayrıntı artırıyorsun, Kerem.” → `n40`
  - ▸ **[Yiğitlik]** “Yeter. Ayrıntı da yalan, gülümseme de; Gölge sensin.” → `n40`
  - ▸ **[Merhamet]** “Kerem… kimin için yazıyorsun?” → `n40`

**Sahne 2 — Kerem’in itirafı**

`n40` *Kerem’in gülümsemesi bir saniye daha sürüyor; sonra tutunamıyor. Kaşığı bırakıyor. Sesi hiç yükselmiyor.*  
  ↳ *etki:* ipucu `clue_golge_birlesik`  → `n41`
`n41` **Kerem:** “Yol notlarımda her sayfanın sonunda bir satır boş bırakırım. Kendime ayırdığım satır: ‘Bugün kimi sattım?’”  → `n42`
`n42` **Kerem:** “Hümeyra’nın adı o satırda yedi yıldır yazılı. Kız kardeşim. Efes’te, Büyük Koğuş’ta, yüz on dördüncü yatak.”  → `n43`
`n43` **Kerem:** “Gölge benim. Konsey’e yazan el. Her rapor yatak bedelini bir mevsim ucuzlatıyor; yazmazsam yatak boşaltılıyor.”  → `n44`
`n44` **Kerem:** “Matteo’nun mektubunu da Hagop’unkini de ben yazdım. ‘Seni yoldaşlarından ayır’ dediler. Hagop’un ğ’sini taklit edemedim; elim ağırlaştı.”  → `n45`
`n45` **Kerem:** “Parçaların yerini hiç söylemedim. Söylemedim, çünkü sen bana hiç söylemedin. Bunu bir erdem sanma; bir eksiklikti.”  → `n46`
`n46` *Kirkor sessizce bir bardak çay getirip bırakıyor, geri çekiliyor.*  → `n46b`
`n46b` *Nuri’nin gölgesi kapıdan siliniyor: bu gece ilk kez kimseye bir şey fısıldamayacak.*  → `n47`
`n47` **Kerem:** “Sor, gezgin. Bu gece yalan söylemeyeceğim; ayrıntı da artırmayacağım.”
  - ▸ **[Hikmet]** “Konsey seni nasıl bağladı?” *(bir kez)* → `n47a`
  - ▸ **[Merhamet]** “Hümeyra nasıl biri?” *(bir kez)* → `n47b`
  - ▸ **[Kurnazlık]** “Hagop’un ğ’sini neden yaylı yazdın?” *(bir kez)* → `n47c`
  - ▸ **[Yiğitlik]** “Matteo’ya ve Hagop’a bunu kim söyleyecek?” *(bir kez)* → `n47d`
  - ▸ “Hükmümü vereyim.” → `n50`
`n47a` **Kerem:** “Yatak bedeli. Başkâtip’in kâtibi her rapora bir mevsim yazar, her sessizliğe bir mevsim siler. Kefil dedikleri bu: sevenin eli.”  → `n47`
`n47c` **Kerem:** “Elim yazmadı, gezgin; ya da ben yazdırmadım. İkisinin farkını bilmiyorum. Bir kâtip bilmeli, değil mi?”  → `n47`
`n47d` **Kerem:** “Ben. Yüz yüze; mektup kâğıttır, kâğıt yalan söyler. Önce kendi kulağım duysun diye sana söyledim.”  → `n47`
`n47b` **Kerem:** “Gülerdi. Yol notlarımın ilk okuyucusuydu; ‘ayrıntı artırma, Kerem’ derdi. Yedi yıldır kimse bana öyle seslenmedi.”  → `n47`

**Sahne 3 — Karar: affet / cezalandır / çift ajan**

`n50` **Galatalı Hancı Kirkor:** “Çorba bitti, canım; hüküm soğumasın. Kimse aç yargılanmaz demiştim; şimdi tok yargıla, ama yavaş.”  → `n51`
`n51` *Kerem seni bekliyor; yüzünde gülümseme yok, yüzü ilk kez çıplak. Hüküm sende.*
  - ▸ **[Merhamet]** “Affet: ‘Yazılmamış satırı beraber yazarız.’ (Muhakeme’de Kerem’in itirafı ağırlık kazanır)” → `n60a`  *etki:* bayrak `flag_kerem_af`; Merhamet +8; ilişki Kerem +8
  - ▸ **[Yiğitlik]** “Cezalandır: ‘Bir daha bana yaklaşmayacaksın.’ (Kerem Konsey’e döner; yatak bedeli artar)” → `n60b`  *etki:* bayrak `flag_kerem_ceza`; Yiğitlik +8; ilişki Kerem -15
  - ▸ **[Kurnazlık]** “Çift ajan: ‘Konsey’e yazmaya devam et; ama ben dikte edeyim.’ (Sahte raporlar, büyük risk)” → `n60c`  *etki:* bayrak `flag_kerem_cift_ajan`; Kurnazlık +10; ilişki Kerem +3
`n60a` **Kerem:** “Yazılmamış satır… Bu, bugüne dek duyduğum en ağır cümle, gezgin. Kalemi sen tut; ben yalnız okuyayım.”  → `n90`
`n60b` **Kerem:** “Haklısın. Yarın Mühürhane’ye bu kez doğruyu yazarım: yoldaşım kalmadı. Yatak bedeli artacak. Artsın; hakkım yok.”  → `n90`
`n60c` **Kerem:** “Dikte edersen yazarım: kalemin bir ucu yalan, bir ucu hakikat. Hangisi hangisi olacak, ben bile şaşacağım.”  → `n90`
`n90` **Kerem:** “Bana son bir görev ver; ya da hiç verme.”  
  ↳ *etki:* **Perde biter** `sp_41_golgenin_yuzu`

#### `dlg_sp42_rehine` — Rehine

*Perde:* `sp_42_rehine` · *Yer:* `node_istanbul` · *Başlangıç:* `n01` · *89 düğüm, 22 seçenek, 1306 sözcük (≈ 9.0 dk)* · Topluluk → solo iç ses → solo belge: Bedesten’de tuzak (mezat alarmı; Nuri’nin yarım uyarısı); rehine = en yüksek ilişkili {Defne, Matteo, Eleni, Zeynep}, varsayılan Hagop (eşik zinciri 70/50/30; gerçek motor max alır); Zümrüt’ün şartı (D10 bayraklarına göre üç açılış; ‘zorlu rıza da rızadır’), Karakaş’ın kaçan gözü; danışma (Matteo / Dursun / Nuri); KARAR D11 (tam teslim / sahte parça / karşılıklı ahit); ‘yalnız yürürüm’ iç sesi (dört ton); Dursun L7’yi demir tartı kütüğünün (örs) üstüne sessizce bırakır: Göreme.


**Sahne 1 — Bedesten’de tuzak: rehinenin yüzü**

`n01` *Altı kırmızı sancak mezattan beri inmedi. Bedesten’in kubbesi gece yarısı bile alarm gibi kızıl; han kapısında bir kâtip çırağı bekliyor.*  
  ↳ *etki:* ipucu-sunum `bedesten_sancak`  → `n02`
`n02` *Çırak mühürsüz bir kâğıt uzatır. Sola yatık el: ‘Çay soğudu. Yoldaşınız bizimle çay içiyor. Bedesten, şimdi.’*  → `n03`
`n03` *Mezatın alarmı bu avluyu kurmuş; sütunlardan altı muhafız çıkıyor. Nuri bir sütuna yapışmış, sana değil çevresine bakıyor.*  → `n04`
`n04` **Galatalı Nuri:** “Duydum ki… yok, söylememeliyim. Ama masada iki bardak var, ahbap; ikincisinin sahibi sana yakın biri.”
  - ▸ **[Hikmet]** “Girelim. Tuzağın kapısı da bir kapıdır.” → `n04a`
  - ▸ **[Kurnazlık]** “Kapıyı sen mi gösterdin, Nuri?” → `n04b`
  - ▸ **[Merhamet]** “Yoldaşım sağ mı?” → `n04c`
  - ▸ **[Yiğitlik]** “Kılıcımı bırakmıyorum.” → `n04d`
`n04a` **Galatalı Nuri:** “Güzel söz. Bunu kimseye satmayacağım, ahbap; ilk kez bedava söylüyorum.”  → `n05`
`n04b` **Galatalı Nuri:** “Kapıyı ben göstermedim. Yerini sordular, ‘bilmem’ demedim. Aradaki fark bir kelime; fiyatı bir kese.”  → `n05`
`n04c` **Galatalı Nuri:** “Sağ. Çorba içti, kimse dokunmadı; ben baktım. Bakmak benim işim.”  → `n05`
`n04d` **Galatalı Nuri:** “Karakaş kılıçla uğraşmaz, kâğıtla uğraşır. Kılıç taşırsan rapora bir satır eklenir; o kadar.”  → `n05`
`n05` *Sancakların altında tek masa: Zümrüt başında, öbür ucunda iki muhafızın arasında biri oturuyor.*  → `n06`
`n06` *Yüzünü görmeden önce duruşunu tanırsın.*
  ↳ *yönlendirme:* minRelationship={'npc_defne': 70} → `n07d` | minRelationship={'npc_matteo_conti': 70} → `n07m` | minRelationship={'npc_eleni': 70} → `n07e` | minRelationship={'npc_karadeniz_zeynep': 70} → `n07z` | minRelationship={'npc_defne': 50} → `n07d` | minRelationship={'npc_matteo_conti': 50} → `n07m` | minRelationship={'npc_eleni': 50} → `n07e` | minRelationship={'npc_karadeniz_zeynep': 50} → `n07z` | minRelationship={'npc_defne': 30} → `n07d` | minRelationship={'npc_matteo_conti': 30} → `n07m` | minRelationship={'npc_eleni': 30} → `n07e` | minRelationship={'npc_karadeniz_zeynep': 30} → `n07z` | varsayılan → `n07h`
`n07d` *Defne. Bağlı değil; iki muhafızın arasında dik oturuyor. Parmaklarında bir dal kekik: ezmemiş, kurutmamış, tutuyor.*  
  ↳ *etki:* bayrak `flag_rehine_kisi_defne`  → `n08`
`n07m` *Matteo. Ceketi ilikli, defterini göğsüne bastırmış; gülümsemeye çalışıyor, vazgeçiyor.*  
  ↳ *etki:* bayrak `flag_rehine_kisi_matteo`  → `n07m2`
`n07m2` **Matteo Conti:** “Defterim sağ, ben de, yoldaş. Ben şunu biliyorum: bu sefer hesabı kapatmayı sana bırakmıyorum.”  → `n08`
`n07e` *Eleni. Bileğindeki ip bir güverte düğümü; kendi düğümünü tanımış, çözmeye uğraşmıyor. Gözü sende.*  
  ↳ *etki:* bayrak `flag_rehine_kisi_eleni`  → `n08`
`n07z` *Zeynep. Peçesi yerinde, elleri hâlâ yay tutar gibi kıvrık. Kemençesiz bir horonu dudağının içinde mırıldanıyor.*  
  ↳ *etki:* bayrak `flag_rehine_kisi_zeynep`  → `n08`
`n07h` *Hagop. Boş bir çay bardağını avucundan bırakmamış; kimse alamamış. ‘Gel evlat’ diyecek gibi bakıyor, diyemiyor.*  
  ↳ *etki:* bayrak `flag_rehine_kisi_hagop`  → `n08`
`n08` *Yüzünde korku yok. Başını yalnızca bir parmak sağa sola sallıyor: ‘Verme.’ Sesi çıkmıyor; gözleri çıkarıyor.*  → `n10`

**Sahne 2 — Zümrüt’ün şartı; Karakaş’ın sessizliği**

`n10` *Zümrüt kendi bardağını rehinenin bardağının yanına koyar. İkisi de soğumuş; ikisini de kimse içmeyecek.*
  ↳ *yönlendirme:* bayrak `flag_zumrut_ortak` → `n11o` | bayrak `flag_zumrut_red` → `n11r` | bayrak `flag_zumrut_oyala` → `n11d` | varsayılan → `n12`
`n11o` **Başkâtip Zümrüt Hatun:** “Ortaklık dediniz. Ortaklık yazıya dökülmeden sınanmaz; kurum bu gece bir güvence istedi.”  → `n12`
`n11r` **Başkâtip Zümrüt Hatun:** “‘Hayır’ dediniz. Kurum hayırı rehinle yanıtlar; bu cümleyi biz yazmadık, imzaladık.”  → `n12`
`n11d` **Başkâtip Zümrüt Hatun:** “Üç gün istediniz; kurum üç günü bekleyemedi. Bekleyemeyen ahit, güvenceye sarılır.”  → `n12`
`n12` **Başkâtip Zümrüt Hatun:** “Şartımız yazılı değil ama açık: altı Parça bu masaya, dostunuz bu kapıdan. Sabah ezanına dek vaktiniz var.”  → `n13`
`n13` **Başkâtip Zümrüt Hatun:** “Rıza verildiği anda geçerlidir; kurum ‘nasıl’ diye sormaz. Zorlukla verilen rıza da rızadır.”  → `n14`
`n14` *Karakaş emri izlerken gözünü rehineden bir adım yana kaçırıyor: sancağa, duvara, senin omzunun ardına.*  → `n15`
`n15` **Başkâtip Zümrüt Hatun:** “Karakaş, misafirimize dostunun hâlini bildirin.”  → `n16`
`n16` **Muhafız-başı Karakaş Doğan:** “Sağ. Yara yok. Üç öğün. Rapor: aç bırakılmadı.”  → `n17`
`n17` **Başkâtip Zümrüt Hatun:** “Aç bırakılmadı. Biz kimseyi aç yatırmayız; bunu bilirsiniz.”
  - ▸ **[Hikmet]** “Zorla alınan rıza söner, Hatun. Kanun bunu yazar.” → `n18a`
  - ▸ **[Yiğitlik]** “Dostuma dokunursanız bu avludan çıkamazsınız.” → `n18b`
  - ▸ **[Kurnazlık]** “Parçalar bende değil, dersem?” → `n18c`
  - ▸ **[Merhamet]** “Dostum üşüyor mu? Ona bir şey götürebilir miyim?” → `n18d`
`n18a` **Başkâtip Zümrüt Hatun:** “Kanun rızanın verilmesini arar; sönmesini kurum hesaba kattı. Söneni yeniden yakmayı da biliriz.”  → `n19`
`n18b` **Başkâtip Zümrüt Hatun:** “Sesinizi yükseltmediniz; bunun için teşekkürler. Kimse kimseye dokunmadı. Kurum öldürmez.”  → `n18b2`
`n18b2` **Muhafız-başı Karakaş Doğan:** “Rapor: kavga yok.”  → `n19`
`n18c` **Başkâtip Zümrüt Hatun:** “Heybenizin ağırlığı konuşuyor. Kurum yalan söyletmez; ağırlıkla ölçer.”  → `n19`
`n18d` **Başkâtip Zümrüt Hatun:** “Battaniye verildi. Çayını sıcak tutuyoruz; sıcak severmiş.”  → `n19`
`n19` *Zümrüt saatini çevirir: ‘Danışmak isterseniz kurum kapıyı kapatmaz.’ Rehine olduğu yerden kıpırdamıyor.*  → `n20`
`n20` *Dursun avlunun kenarından yaklaşıyor; önlüğü isli. Çekicinin sapında Ankara Ahi damgası: çıraklığını Süleyman Usta’nın ocağında görmüş.*  → `n21`
`n21` **Demirci Dursun Usta:** “Bir şey taşıyorum, çırak. Peçeli ulak ocağıma bıraktı; kemençeli bir horon mırıldanıyordu. ‘Sonuna gelince ver’ dedi.”  → `n30`

**Sahne 3 — Danışma ve karar D11**

`n30` *Avlunun kenarında üç ses sana yaklaşıyor. Mum yarıya inmiş; ezana saatler var.*
  - ▸ **[Hikmet]** “Matteo’yla konuş.” *(bir kez)* → `n31`
  - ▸ **[Kurnazlık]** “Dursun’la konuş.” *(bir kez)* → `n32`
  - ▸ **[Yiğitlik]** “Nuri’yi köşeye sıkıştır: ‘Kimi sattın?’” *(bir kez)* → `n33`
  - ▸ “Kararımı veriyorum.” → `n50`
`n31` *Matteo yanına yaklaşıyor; Karakaş’ın adamı bir adım geriden ikinizi de izliyor. Parmakları havada hesap yapıyor.*
  ↳ *yönlendirme:* bayrak `flag_matteo_kefil_evet` → `n31e` | bayrak `flag_matteo_kefil_hayir` → `n31h` | varsayılan → `n31d`
`n31e` **Matteo Conti:** “Avucundaki ak damga benim borcum, yoldaş. Bu gece ödeyeceğim: karşılıklı ahit öner; ben senin, Karakaş onların kefili olsun.”  → `n31e2`
`n31e2` **Matteo Conti:** “Zümrüt kâğıda tapar; iki taraflı yazıyı reddedemez. Bedel ağır: ahit bozulursa kefil uyur. Defterime yazdım.”  → `n30`
`n31h` **Matteo Conti:** “Bana kefil olmamıştın; defterde yazılı, kırgınlık değil muhasebe. Bu gece kefalet sunamam; sunsam kâğıt yalan olur.”  → `n30`
`n31d` **Matteo Conti:** “Kefilim Emine Hanım’dı, sen değil; sana kefalet sunamam. Ama bu gece yanındayım, defterin dışında.”  → `n30`
`n32` **Demirci Dursun Usta:** “Sonun nerede olduğunu bilmiyorum. Örs bilir diye bakıyorum; söylemiyor.”
  ↳ *yönlendirme:* bayrak `flag_sahte_parca_hazir` → `n32c` | varsayılan → `n32d`
`n32c` **Demirci Dursun Usta:** “Kalıp hazır. Altı döküm bu gece Tophane’de, sabaha biter. Örs yalan söylemez; dövenin eli söyler.”  → `n30`
`n32d` **Demirci Dursun Usta:** “Kalıbı çıkarmadın, çırak; sahte parça bir gecede olmaz. Örs gerçeği döver, gerisi vakit ister.”  → `n30`
`n33` **Galatalı Nuri:** “Herkesi sattım, ahbap; mesleğin adı bu. Ama sana borcum var: duydum ki Karakaş yirmi dört yıldır kimseye kefil olmadı.”  → `n33b`
`n33b` **Galatalı Nuri:** “Avucunda tek ak damga yok. Neden? Söylemem. Bir tarafa sattığımı öbür tarafa da satarım; sır kalmaz, fiyat kalır.”  → `n33c`
`n33c` *Nuri sütunun gölgesine çekiliyor. Karakaş’ın yirmi dört yıllık boş avucu aklında kalıyor.*  → `n30`
`n50` *Gece ilerliyor. Zümrüt bekliyor; Karakaş duvara bakıyor; rehine başını bir parmak sallıyor: ‘Verme.’*
  - ▸ **[Merhamet]** “Tam teslim: altı Parçayı masaya diz. (Rehine serbest; zorlu rıza Konsey’de kalır)” → `n60`  *etki:* bayrak `flag_rehine_tam`; Merhamet +6
  - ▸ **[Kurnazlık]** “Dursun’un sahte parçalarını ver. (Rehine serbest; sahte birkaç gün tutar)” *(koşul: bayrak `flag_sahte_parca_hazir`)* → `n70`  *etki:* bayrak `flag_rehine_sahte`; Kurnazlık +8
  - ▸ **[Hikmet]** “Karşılıklı ahit: Matteo senin, Karakaş onların kefili. (Bozulursa kefil uyur)” *(koşul: bayrak `flag_matteo_kefil_evet`)* → `n80`  *etki:* bayrak `flag_rehine_ateskes`; Hikmet +8
`n60` *Parçaları masaya birer birer dizersin. Her biri soğuyor; altıncıda heybenin içi buz gibi.*  → `n61`
`n61` **Başkâtip Zümrüt Hatun:** “Teşekkürler. Kurum Parçaları kaydetti; taşıma izni sizde kalır. Mum damgası kâtipte, rıza belgesi bizde.”  → `n62`
`n62` *Kâtip altı Parçaya kırmızı mum damgası basıyor, senden avuç izi alıyor: ‘rıza belgesi’. Avucun soğuk.*  → `n63`
`n63` *Rehine serbest. Karakaş’ın bakışı ilk kez rehineye değiyor; hemen kaçıyor.*  → `n64`
`n64` **Başkâtip Zümrüt Hatun:** “Güven, güvenceyle ayakta kalır. Bu gece biz güvence aldık, siz dostunuzu.”  → `n64b`
`n64b` **Başkâtip Zümrüt Hatun:** “Pusulanın kapağını bu gece istemiyoruz. Önce söz, sonra eşya.”  → `n90`
`n70` *Tophane’de gece boyu bir ocak yanıyor. Dursun örsün başında, sen körüğün; altı döküm tek tek soğuyor.*  → `n71`
`n71` **Demirci Dursun Usta:** “Bir kez ocağım yanmasın diye sahte kalıp döktüm, çırak. O günden beri ‘örs yalan söylemez’ demek ağırıma gidiyor.”  → `n72`
`n72` **Demirci Dursun Usta:** “Bu kez dövüyorum ama saklanmıyorum. Yalanı veren sen olacaksın; yüzüne bakarak ver, benim gibi örsün arkasına saklanma.”
  - ▸ **[Yiğitlik]** “Yalan benim, bedeli de benim, usta.” → `n73a`  *etki:* ilişki Demirci Dursun Usta +3
  - ▸ **[Merhamet]** “Kızının düğününü düşün; bu yalan seni de onu da korusun.” → `n73b`
  - ▸ **[Hikmet]** “Taşı sen döküyorsun, tartıyı ben tutuyorum. Yük ikimizin.” → `n73c`
`n73a` **Demirci Dursun Usta:** “Bedel görünür olsun. Avucuma bak: çekicin izi. Senin avucunda da bir iz kalacak; bunu bilerek ver.”  → `n74`
`n73b` **Demirci Dursun Usta:** “Düğün… Kızım yalanın üstüne gelin olmasın istiyorum. Yine de dövdüm. İkisi aynı elin işi.”  → `n74`
`n73c` **Demirci Dursun Usta:** “Doğru. İki el, tek yalan; payımız eşit. Eşit yük, örsü hafifletmez ama yalnız bırakmaz.”  → `n74`
`n74` *Sabah ezanı Bedesten’in kubbesinde dolaşırken altı sahte Parçayı masaya dizersin. Kâtip bir bir tartıyor.*
  ↳ *yönlendirme:* bayrak `flag_zumrut_oyala` → `n75o` | varsayılan → `n75d`
`n75o` *Arşiv sayfasındaki üç ölçü: ağırlık, ısınma, damar. Dursun üçünü de tutturmuş; kâtibin kaşı bile kalkmıyor.*  → `n76`
`n75d` *Kâtip tartıyor, avucunda ısıtıyor, damarına bakıyor. İki ölçü tutuyor; üçüncüde duraklıyor.*  → `n76`
`n76` **Başkâtip Zümrüt Hatun:** “Yeter. Altı Parça kayda geçti; dostunuz serbest. Biz nezaketi unutmayız.”  → `n77`
`n77` *Karakaş sahtelerden birini avucunda tartıyor; gözün gözüne değiyor. Hiçbir şey söylemiyor.*  → `n78`
`n78` **Muhafız-başı Karakaş Doğan:** “Rapor: ağırlık tamam.”  → `n90`
`n80` *Zümrüt’e tek sayfa uzatırsın: iki avuç, iki kefil, bir söz. Rehine serbest, Parçalar yerinde, Muhakeme’de iki taraf dinlenir.*  → `n81`
`n81` **Başkâtip Zümrüt Hatun:** “Karşılıklı ahit. Kurum kâğıda saygı duyar. Kanun üç damga ister: iki avuç ve bir kefil. Siz iki kefil öneriyorsunuz.”  → `n82`
`n82` *Zümrüt kâğıdı mum alevine tutup mürekkebini kurutuyor. Sıra kefillerde.*
  ↳ *yönlendirme:* bayrak `flag_rehine_kisi_matteo` → `n83m` | varsayılan → `n83`
`n83` **Matteo Conti:** “Ben şunu biliyorum: ahit bozulursa uyuyan ben olacağım. Adımı bunun için mürekkeple yazdım; kurşunla değil.”  → `n84`
`n83m` **Matteo Conti:** “Rehin iken kefil de olabilirim, değil mi? Bir satır iki işe yarasın. Ben şunu biliyorum: bozulursa uyuyan benim.”  → `n84`
`n84` *Karakaş’ın çenesi kasılıyor. Yirmi dört yıldır boş duran avucunu bir an kapatıyor, sonra yavaşça açıyor.*  → `n85`
`n85` **Muhafız-başı Karakaş Doğan:** “Rapor: kefil. Soru sormam.”  → `n86`
`n86` *Matteo ile Karakaş avuçlarını kâğıdın iki yanına basıyor. İkisinin avucunda da aynı soluk beyaz iz beliriyor: ak damga.*  → `n87`
`n87` **Başkâtip Zümrüt Hatun:** “Dostunuz serbest. Karakaş bir kez, haber vererek, Parçalara bakacak. Bozulursa kefiller uyur; biz bunu bilerek imzaladık.”  → `n88`
`n88` *Karakaş avucuna bakıyor; yirmi dört yıldır ilk kez bir şey ağırlaşmış gibi. Gözü, ilk kez, doğrudan sana değiyor.*  → `n90`

**Sahne 4 — Yalnız yürürüm; mektup yedi**

`n90` *Bedesten boşalıyor. Yoldaşın sağ salim kapıdan çıkıyor; geçerken omzuna bir an dokunuyor, arkana bakmadan han yoluna dönüyor.*  → `n91`
`n91` *Pusula kapağındaki söz aklına geliyor: KİMSEYE GÜVENME. Sonra kendi cümlen: ‘Yalnız yürürüm.’ Boş avluda yankılanıyor.*  → `n92`
`n92` *Dört ses bu cümleye cevap veriyor. Hangisini dinleyeceksin?*
  - ▸ **[Yiğitlik]** “Haklıydım. Yalnız yürüyen kimseyi tehlikeye atmaz.” → `n93y`  *etki:* Yiğitlik +2
  - ▸ **[Hikmet]** “Yalnız yürüyen, kurtaracağını kimseyle taşıyamaz.” → `n93h`  *etki:* Hikmet +2
  - ▸ **[Kurnazlık]** “Yalnız yürürüm; ama kiminle yürüdüğümü herkes bilsin.” → `n93k`  *etki:* Kurnazlık +2
  - ▸ **[Merhamet]** “Yoldaşım ‘Verme’ dedi. Yalnız yürümek ona haksızlık olur.” → `n93m`  *etki:* Merhamet +2
`n93y` *Cümle hoşuna gidiyor; yankısı ise şunu soruyor: ‘Peki bu gece masada kim vardı?’*  → `n94`
`n93h` *Doğru; ama doğru söz kimseyi çözmüyor. Rehinenin sessiz ‘Verme’si hâlâ kulağında.*  → `n94`
`n93k` *Avluda gölgeler kımıldıyor: Nuri’nin, kâtibin, belki Karakaş’ın. Herkes biliyor; bu seni korumuyor.*  → `n94`
`n93m` *Yoldaşın tek kelime etmeden bir şey söyledi: ‘Kimseyi bırakma.’ Yalnızlık bu cümlenin tersidir.*  → `n94`
`n94` *‘Kimseye güvenmeyen zarar görmez.’ Kendi cümlen. Bu gece zarar gören, güvendiğin biri oldu; sen sağ salimsin.*  → `n95`
`n95` *Arkanda ağır bir ayak sesi; çekiç sapı kadar ağır. Dursun avlunun ortasındaki demir tartı kütüğüne, Bedesten’in örsüne elini koyuyor.*  → `n96`
`n96` *Hiçbir şey söylemeden koynundan mühürlü bir zarf çıkarıp kütüğün üstüne bırakıyor. Mühür kekik mumundan.*  → `n97`
`n97` *Çekicinin sapı kütüğe bir kez vuruyor. Dursun karanlığa karışıyor; zarf örsün üstünde, senin açmanı bekliyor.*  → `n98`
`n98` ✉ **Murad (mektup):** _Eğer bunu okuyorsan sonuna geldin. Sonlar kapı gibidir; arkasını bilen azdır._  → `n99`
`n99` ✉ **Murad (mektup):** _Göreme. Öbür yarıyı hâlâ yazmadım; yüz yüze yazarız. — M._  
  ↳ *etki:* ipucu-sunum `mektup_l7`; **Perde biter** `sp_42_rehine`

