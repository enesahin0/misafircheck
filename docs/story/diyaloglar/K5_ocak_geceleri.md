# Kısım 5 — Ocak Geceleri · ana diyaloglar

> **Bu dosya üretilmiştir** (`calc/sd_dlg_k5.py` → `build_dialogue.py ana`); düzenlemek için kaynak betiği düzenleyin. Taslak metindir **[Ö]**: oyun içinde oynanmadı, okuma testi yapılmadı.
> Düğüm kimlikleri (`n12`), seçenek etiketleri (**[Ton]**), koşullar ve etkiler (bayrak, ipucu, eşya, ilişki, özellik) veri paketindeki `dialogues_ana.json` ile birebirdir.
> Anlatıcı satırları *italik*, konuşmalar “tırnak içinde”, mektup ✉ ile gösterilir. 7 diyalog · 384 düğüm · 6520 sözcük (tüm dallar dahil).

#### `dlg_sp29_kiyi_fenerinin_sirri` — Aydın Rıhtımı: Kıyı Fenerinin Sırrı

*Perde:* `sp_29_kiyi_fenerinin_sirri` · *Yer:* `node_aydin` · *Başlangıç:* `n01` · *50 düğüm, 14 seçenek, 965 sözcük (≈ 6.7 dk)* · Eleni’nin söndürülmüş feneri (fener primi, çatlak lens); iki el fenerini hizalayıp Matteo’nun gemisine kılavuzluk (fener kodu); Ayşe’nin incir tezgâhı ve ‘sormak suçmuş’; Eleni ↔ Matteo düeti (tanık, tek müdahale): F1 yüzleşmesi yumuşak / sessiz / sert; Matteo’nun itirafı (rota haritası, on iki yıl önce); üç hilal filigranı: Kerem’in defteriyle aynı kâğıt; kanca: ‘Fenerin lensini sana vereceğim. Önce Efes’e uğra; sonra konuşuruz.’


**Sahne 1 — İskele: sönük fener**

`n01` *Aydın rıhtımına akşam iniyor. İskelenin ucundaki fener kulesi karanlık; kıyıdaki tek ışık, bir incir tezgâhında yanan küçük kandil.*  
  ↳ *etki:* ipucu-sunum `aydin_rihtim`  → `n02`
`n02` *Kulenin dibinde sivri bakışlı bir kadın halat sayıyor, eldivenleri tuzdan sert. Halat kazığına oturmuş Kerem defterine bir şeyler karalıyor.*  → `n03`
`n03` **Kerem:** “Gezgin! Yol notu: Aydın’ın iki ünü var, zeytini ve Kaptan Eleni’nin inadı. Fener ikincisi yüzünden yanmıyor, diye yazdım; silmezse kalır.”  → `n04`
`n04` **Kaptan Eleni:** “Kaç vakit bakacaksın şu kuleye? Yanmıyor, yanmayacak. Sormadan önce rıhtımın yarısı sordu; cevap hep aynı: yakmam, yabancı.”  → `n05`
`n05` *Kadının sesi sert ama gözü kuleye kayıyor. Murad’ın mektubu aklında: ‘Fener yanmıyorsa nedenini sor.’*
  - ▸ **[Hikmet]** “Neden yakmıyorsun, Kaptan?” → `n06h`
  - ▸ **[Kurnazlık]** “Vergiyi kim topluyor? Makbuzunu görebilir miyim?” → `n06k`
  - ▸ **[Merhamet]** “Yalnız görünüyorsun. Yardım gerekiyorsa söyle.” → `n06m`
`n06h` **Kaptan Eleni:** “Yanarsa vergi, yanmazsa kayalık. Konsey her fener için bir kefil adı ister; yazacak adım yok. Kimseye borcum yok.”  → `n07`
`n06k` **Kaptan Eleni:** “Makbuz mu? ‘Fener Primi’ diye bir kâğıt geldi: imza yok, yalnız kırmızı mum ve üç hilal. Kefil adı yazmayan fener ‘kaçak’ sayılırmış.”  → `n07`
`n06m` **Kaptan Eleni:** “Yardım, borcun nazik adıdır. Kimseye borcum yok. Kaç vakit var elinde? Yoksa fener yanmıyor diye ağlama, git.”  → `n07`
`n07` **Kaptan Eleni:** “Bir de lens çatlak. Yanarsa yamalı ışık yanlış kıyıyı gösterir; ışıksız kıyı hiç değilse yalan söylemez.”  → `n08`
`n08` **Zeytinci Ayşe:** “Bir incir ye yavrum. Kocam Hasan üç yıl önce bir sabah kalkmadı; hekim ‘hasta’ dedi, ben baktım. Sormadım; sormak suçmuş meğer.”
  - ▸ **[Merhamet]** “Üzüldüm. Hasan’ın yanına uğrayabilir miyim?” → `n08a`  *etki:* ilişki Zeytinci Ayşe +3
  - ▸ **[Hikmet]** “Hekim tam olarak ne dedi?” → `n08b`
`n08a` **Zeytinci Ayşe:** “Yarın, yavrum. Ben kızgınken ağzımdan çıkanlar sofraya yakışmaz; sofra kurulunca gel, kendi elimle bir incir reçeli koyarım.”  → `n09`
`n08b` **Zeytinci Ayşe:** “‘Uyku’ dedi, ‘geçer’ dedi. Üç yıl geçmedi. Hekimler de sormaz oldu, ben de; bu rıhtımda herkes bir şeyi sormamayı öğrendi.”  → `n09`
`n09` *Dalgakıranın ardında çapa bayraklı bir gemi sise giriyor. Kıyıyı gösterecek ışık yok; direk fenerleri kayalığın hemen yanından geçiyor.*  → `n10`
`n10` **Kaptan Eleni:** “Çapa bayraklı, Venedikli. Kanalı bilmeyen kayaya gider. Işık yakmam, söz verdim; ama rıhtımıma enkaz yazılmasın. Kaç vakit var? Yarım saat.”  → `n11`
`n11` *Gemi kıyıya yaklaşıyor. Eleni kollarını kavuşturmuş seni bekliyor; Kerem’in kalemi bile durdu.*
  - ▸ **[Hikmet]** “Fener yakma. İki el feneri, hizalı: kanal gösterir. (Murad’ın kodu: iki fener ‘tamam’)” → `n12h`
  - ▸ **[Yiğitlik]** “Kayığa atlarım; gemiyi kanala elimle çekerim. (Islanırsın; kürek yorar)” → `n12y`
  - ▸ **[Kurnazlık]** “Çatlak lens fener sayılmaz. Vergi fenere işler, el fenerine değil.” → `n12k`
`n12h` **Kaptan Eleni:** “Hizaya sokma… Bu Murad’ın kodu. Kimden öğrendin, yabancı? Neyse, sorular sonra. İki fener, ikisi de güverteden: al.”  
  ↳ *etki:* ilişki Kaptan Eleni +5  → `n13`
`n12y` **Kaptan Eleni:** “Kayık gelgitte devrilir; devrilmeyi bilen kürek çeker. Al şu küreği. İki feneri ben tutarım. Tayfa gibi atlayan, tayfa gibi döner.”  
  ↳ *etki:* ilişki Kaptan Eleni +3  → `n13y`
`n12k` **Kaptan Eleni:** “Hukuk! Hukukla gemi kurtarırsan Ayşe’ye incir borcum olur. Çabuk, iki fener; hukuku sonra yazarız.”  
  ↳ *etki:* ilişki Kaptan Eleni +3  → `n13`
`n13` *İki fener hizada: biri iskelenin ucunda, biri kulenin dibinde. Gemi iki ışığı tek çizgi görüp kanala sokuluyor; kayalığı sıyırıp geçiyor.*  → `n20`
`n13y` *Küreklerle gemiyi kanalın ağzına çekersin; omuzların yanıyor. Arkanda Eleni’nin iki feneri hizada, önünde kayalık. Gemi kanala giriyor.*  → `n20`

**Sahne 2 — Çapa bayraklı misafir**

`n20` *Kayık iskeleye yanaşır. Kürekçiler halatı atar; elinde kalın bir defterle ince bir adam çıkar, ayağıyla taşı yoklayarak: Matteo Conti.*  → `n21`
`n21` **Matteo Conti:** “Fenersiz limana inmek, defteri kapatmadan uyumak gibi: sabah hesap kendini yazıyor. Beni kim kurtardıysa borçluyum, Kaptan.”  → `n22`
`n22` **Kaptan Eleni:** “Borcu bu yabancıya yaz, bana değil. Kalın defter, çapa bayrağı: ya borç tutuyorsun ya harita çiziyorsun. Hangisi?”  → `n23`
`n23` **Matteo Conti:** “İkisi de, Kaptan. Defterim temiz sayılmaz; ama satırlarım doğrudur, en azından kendi aleyhime. Kılavuzluk borcum da yazılı.”  → `n24`
`n24` *Kemerinden sayılı, sıkı bağlı bir kese çıkarıp sana uzatır: ‘İki yüz kırk akçe, yoldaş. Borcu defterde bırakmak, kapıyı açık bırakmaktır.’*  
  ↳ *etki:* +240 akçe; ipucu-sunum `kese_aldin`  → `n25`
`n25` **Kaptan Eleni:** “Tarsus’tan dönen sandalcı anlattı: Rüstem Ağa bir mektup okutmuş, imza Conti. Bir haritacı kaç vakit iki tarafa yazar?”  → `n26`
`n26` **Matteo Conti:** “Rüstem’in okuttuğu mektup mu? Ben şunu biliyorum: bu hafta hiçbir kâğıda adımı koymadım. Elinde olan varsa göstersin; okurum, hesaplaşırım.”  → `n27`
`n27` *Cebindeki kalın kâğıt ağırlaşıyor. Üç göz üstünde: Eleni sert, Matteo dikkatli, Kerem defterine gömülü. Kâğıdı nasıl uzatırsın?*
  - ▸ **[Merhamet]** “Kâğıdı uzat: ‘Önce seni dinlemek isterim.’ (Matteo açılır; Eleni sabırsızlanır)” → `n30m`  *etki:* ilişki Matteo Conti +8
  - ▸ **[Yiğitlik]** “Kâğıdı göğsüne bastır: ‘İzimizi kime bildiriyorsun?’ (Eleni dinler; Matteo kapanır)” → `n30y`  *etki:* ilişki Matteo Conti -6
  - ▸ **[Hikmet]** “Kâğıdı sessizce uzat; konuşmasını bekle. (Zaman alır; sözü kendi söyler)” → `n30h`  *etki:* ilişki Matteo Conti +5
`n30m` *Matteo kâğıdı alıp okur; parmakları havada bir toplama yapıp duruyor. Sonra kâğıdı sana değil, kendi defterine doğru tutar.*  → `n31`
`n30h` *Matteo kâğıdı alıp okur. Sessizlik uzar; Eleni’nin sabrı kuleye bakıyor, Matteo’nun parmakları havada bir toplama yapıp duruyor.*  → `n31`
`n31` **Matteo Conti:** “Ben şunu biliyorum: haritayı sattım. Bir kez, on iki yıl önce, babamın borcu için. ‘Geçen sonbahar’ yazıyor; o yalan.”  
  ↳ *etki:* bayrak `flag_matteo_itiraf`  → `n32`
`n32` **Matteo Conti:** “‘Bundan sonra da izini bildireceğim’ satırını yazmadım. Satırlarım kendi aleyhime yazılır; başkasının lehine olan benim kalemimden çıkmaz.”  → `n33`
`n33` **Kaptan Eleni:** “Bir kez satan yine satar mı? Defter bunu yazmaz, haritacı. Yazılı bir telafi göster; güverte sözü kâğıttan çok ister.”  → `n33b`
`n33b` **Matteo Conti:** “Defterimin ilk sayfası, Kaptan: ‘Murad Usta’nın haritasını sattım; borç: bir harita.’ Her sabah okurum; silmedim, silmem.”  → `n40`
`n30y` **Matteo Conti:** “Bu soruyu bana soran herkes cevabı bildiğini sanıyor. Cevabı bilen birine cevap vermem; defter kapanıyor.”  → `n30y2`
`n30y2` **Kaptan Eleni:** “Güverteye çıkmadan bağırma, yabancı. Sert söz kapıyı kapatır, açmaz. Haritacı sustu; susturan sensin.”  → `n40`

**Sahne 3 — Üç hilal**

`n40` *İki fener hâlâ hizada yanıyor. Kâğıdı ikisinin arasına tutarsın: kalın, krem; ışıkta soluk bir iz beliriyor, iç içe üç hilal.*  
  ↳ *etki:* ipucu `clue_f1_filigran`  → `n41`
`n41` *Mehmet’in defterindeki Conti kâğıdının filigranı çapaydı. Bu kâğıtta çapa yok: Matteo’nun kâğıdı değil.*  → `n42`
`n42` **Kaptan Eleni:** “Üç hilal… Fener Primi’ndeki iz. Bu kâğıdı kim yazdıysa Konsey’in kâtip kâğıdına yazmış, yabancı.”
  ↳ *yönlendirme:* bayrak `flag_matteo_itiraf` → `n43a` | varsayılan → `n43b`
`n43a` **Matteo Conti:** “Kâğıdım çapalı, suçum kendi defterimde. Sahte satırı yazanın kalemi de kâğıdı da başka, yoldaş.”  → `n44`
`n43b` **Matteo Conti:** “Kâğıdım çapalı. Bunu önce sorsaydın söylerdim.”  → `n44`
`n44` *Aynı iz Kerem’in defterinde de vardı: Ankara’da pencere ışığında görmüştün. O defter şimdi tam yanında, iki fenerin ışığında.*  
  ↳ *etki:* ipucu `clue_kerem_kagit_b`
  - ▸ **[Kurnazlık]** “Bir yaprak ver Kerem, yol notu yazacağım. (Gülümser; yaprağı ışığa tutarsın)” → `n45k`
  - ▸ **[Yiğitlik]** “Aynı kâğıt. Kâtip kâğıdı sende ne arıyor, Kerem?” → `n45y`
  - ▸ **[Hikmet]** “Galata’da herkes aynı kâğıdı kullanır; kâğıt kimseyi ele vermez.” → `n45h`
`n45k` **Kerem:** “Yaprak mı? Buyur gezgin! Yol notu: Galata, Tersane Caddesi, saat tam üçtü — hayır, üçe on vardı — mavi kapılı bir kâğıtçı…”  → `n45k2`
`n45k2` *Yaprağı ışığa tutarsın: üç hilal, Rüstem’in kâğıdıyla aynı dokuda. Kerem hâlâ kâğıtçının kapısını anlatıyor; gözü sende değil, defterinde.*  
  ↳ *etki:* Kurnazlık +2  → `n47`
`n45y` **Kerem:** “Kâtip kâğıdı mı? Galata’dan, gezgin, her kâtip alır! Tersane Caddesi’nde mavi kapılı bir kâğıtçı, saat tam üçtü — hayır, üçe on vardı…”  
  ↳ *etki:* Yiğitlik +2  → `n47`
`n45h` **Kerem:** “Haklısın gezgin, kâğıt kimseyi ele vermez. Galata’da her kâtip aynı kâğıtçıdan alır; yol notu da öyle.”  
  ↳ *etki:* Hikmet +2  → `n47`
`n47` *Kerem’in gözü ne Eleni’de ne Matteo’da; yalnız defterinin kenarında. Kalemi kıpırdamıyor; yazmıyor, sayıyor gibi.*
  ↳ *yönlendirme:* bayrak `flag_matteo_itiraf` → `n48a` | varsayılan → `n48b`
`n48a` **Kaptan Eleni:** “Haritacı sözünü yazılı tuttu; güvertemde ona yer var. Yarım bir doğruyu tam bir yalandan ayıran da bu.”  → `n49`
`n48b` **Kaptan Eleni:** “Haritacı kapandı, ben de kapandım. Ama bu kâğıt Konsey’in elinden çıkmış; yarısını sen çözeceksin.”  → `n49`
`n49` **Kaptan Eleni:** “Fenerin lensini sana vereceğim. Önce Efes’e uğra; sonra konuşuruz.”  
  ↳ *etki:* açılır `node_izmir`; açılır `node_tire_hani`; açılır `node_odemis`; açılır `node_nazilli`; **Perde biter** `sp_29_kiyi_fenerinin_sirri`

#### `dlg_sp30_donanma_tedariki` — Donanma Tedariki

*Perde:* `sp_30_donanma_tedariki` · *Yer:* `node_kusadasi` · *Başlangıç:* `n01` · *59 düğüm, 17 seçenek, 1067 sözcük (≈ 7.4 dk)* · Eleni’nin sigortasız filosu (Konsey mührü/prim/kefil adı yok); Yorgo’nun her anlatışta bir gemi batıran hikâyeleri ve gölge limanları (Kara Burun, Ayı Koyu; ‘kimsenin olmayan liman’); 3 tunç külçe kapısı (tüketilir) ve ödeme (290 akçe); Dursun’un çekici (‘anahtar usulü’) ve Temel’in kuru balık sandığı (‘Rıza geri alınır’); güvertede itiraf: Kostas’ın kefilliği, uykusu, gizli yatak bedeli; kalp ≥30 → q_gonul_eleni; kanca: ‘Yarın Efes’e gidiyoruz; Kostas’ı görmeni istiyorum.’


**Sahne 1 — Kızak: sigortasız filo**

`n01` *Kuşadası tersanesinde ocaklar kışın bile sönmez. Kızakta üç yarım gövde; yanında bir kadın tahtaya tebeşirle sayı çiziyor: Eleni.*  
  ↳ *etki:* ipucu-sunum `kusadasi_tersane`  → `n02`
`n02` **Kaptan Eleni:** “Geldin demek, yabancı. Bu tersanede bedavaya duran olmaz: ya halat tut ya ocağa bak. Güverte tembel kaldırmaz.”  → `n03`
`n03` **Kaptan Eleni:** “Üç gövde, sigortasız. Konsey mührü olmayan gemiyi hiçbir iskele almıyor: prim öde, kefil adı yaz. Ben ne primi öderim ne adı yazarım.”  → `n04`
`n04` *Tebeşiri ağzında çeviriyor. Gövdelerden biri kaburgalı, biri yarım, biri yalnız omurga; sigortasız bir filo için fazla çıplaklar.*
  - ▸ **[Yiğitlik]** “Konsey iskeleyi kapatırsa gemiyi zorla sokarız.” → `n05y`
  - ▸ **[Kurnazlık]** “Mührü olmayan gemiye gizli bir iskele de vardır, değil mi?” → `n05k`
  - ▸ **[Merhamet]** “Tayfan ne diyor? Primsiz çıkmak onların canı.” → `n05m`
`n05y` **Kaptan Eleni:** “Zorla giren iskeleden zorla çıkar. Deniz yiğitlikle değil, vakitle yenilir: kaç vakit, kaç külçe, kaç tayfa?”  
  ↳ *etki:* ilişki Kaptan Eleni +3  → `n06`
`n05k` **Kaptan Eleni:** “Var. Adını ağzıma almam; ama adını bilen biri bu tersanede ve kulağı sende.”  
  ↳ *etki:* ilişki Kaptan Eleni +3  → `n06`
`n05m` **Kaptan Eleni:** “Tayfa azaldı. Kalanlar benden önce ölür, benden önce konuşmaz. Soruyu bana sor, yabancı; tayfama değil.”  
  ↳ *etki:* ilişki Kaptan Eleni +4  → `n06`
`n06` *Ocağın dumanı bir kahkahayla yarılır. Mavi şapkalı, yüzü tuzdan çatlamış bir adam kızağa tırmanıyor: Yorgo, Ege’nin eski korsanı.*  → `n07`
`n07` **Korsan Eskisi Yorgo:** “Sigortasız mı! Bir keresinde sigortasız bir filo yürüttüm, yârenim: yedi gemi, tek fener. Biri battı, altısı limana girdi.”  → `n08`
`n08` **Kaptan Eleni:** “Yorgo, hikâye değil hesap lazım. Konuşmakla perçin çakılmaz. Hikâyen varsa ocağa anlat; ben gövdeye bakıyorum.”  → `n09`
`n09` **Korsan Eskisi Yorgo:** “Kış denizinde yalnız aptallar ve ben yüzerim. Kostas olsa kaburgayı gözüyle ölçerdi; ama o bu kış da uyku hastalığıyla Efes’te yatıyor.”  → `n10`
`n10` *Eleni’nin tebeşiri tahtada ikiye kırılır. Yorgo şapkasını eğiyor; ocakta bir kütük çatırdıyor, kimse ses çıkarmıyor.*  → `n11`
`n11` **Kaptan Eleni:** “O adı güvertede söylerim, yerde değil. Yerde söylenen söz yalan olur. Akşam güverteye çık, yabancı. Şimdi iş.”  → `n12`
`n12` *Eleni sırtını dönmüş ama omuzları sert. Yorgo’nun şakası yerine oturmadı; kızakta kimse kımıldamıyor.*
  - ▸ **[Merhamet]** “Akşam güverteye çıkarım. Dinlemek isterim.” → `n13m`
  - ▸ **[Kurnazlık]** “Uyku hastalığı mı, vade mi? Yorgo ne biliyor?” → `n13k`
  - ▸ **[Yiğitlik]** “Bırakalım. İş: perçin için ne lazım?” → `n13y`
`n13m` **Kaptan Eleni:** “Dinlemek… Merhametini kapıda bırak; güvertede işe yaramaz, yalnız ağırlık yapar. Ama gel.”  
  ↳ *etki:* ilişki Kaptan Eleni +3  → `n14`
`n13k` **Kaptan Eleni:** “Yorgo bildiğini hikâyeye boğar; ben bildiğimi güvertede söylerim. Soruyu akşama sakla; kaç vakit var, hepsi sende.”  → `n14`
`n13y` **Kaptan Eleni:** “İşe dönüş. İlk aklı başında sözü söyledin; bunu iltifat sanma. Perçine tunç lazım.”  
  ↳ *etki:* ilişki Kaptan Eleni +3  → `n14`
`n14` **Kaptan Eleni:** “Üç külçe tunç lazım. Konsey’in damgalı tunçu kefil adı ister. Sivas’ta anahtar dövdüğünü duydum; damgasızını da dökersin.”  → `n15`
`n15` *Eleni elini uzatır. Üç külçe: eksiği perçini gevşetir, gevşeyen perçin gemiyi batırır.*
  - ▸ “Getirdim. (3 tunç külçe)” *(koşul: eşya `item_tunc_kulce`×3)* → `n20`
  - ▸ “Henüz değil. Hazırlayıp dönerim.” → `n15x`
`n15x` **Kaptan Eleni:** “Tunç cevheri, çam odunu, bir de ocak; demircilik on basamak ister. Hazır olunca gel; tebeşir bekler, kızak da.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`

**Sahne 2 — Ocak başı: perçin ve hikâyeler**

`n20` *Üç külçeyi ocak başına dizersin. Eleni her birini tırnağıyla yoklar, tınlamasını dinler; perçinler kor içinde parlamaya başlıyor.*  
  ↳ *etki:* − `item_tunc_kulce`×3; ipucu-sunum `ocak_kor`  → `n21`
`n21` **Kaptan Eleni:** “Tın, tın, tın… Temiz. Sen iyi bir tayfasın dersem şaşırma, yabancı; kötü bir kaptan olduğumu da eklerim.”  → `n22`
`n22` **Kaptan Eleni:** “Aydın’daki iki fener, tersanedeki üç külçe: hepsi bu kesede. Say; kimseye borcum yok, gece uyurken bile.”  
  ↳ *etki:* +290 akçe  → `n25`
`n25` **Korsan Eskisi Yorgo:** “Perçin kızarırken hikâyeyi bitireyim yârenim: bir keresinde yedi gemiyle çıktım; ikisi battı, beşi limana girdi. Konsey bile dinledi.”  → `n26`
`n26` **Kaptan Eleni:** “Az önce biri batmıştı, Yorgo. Hikâyen her anlatışta bir gemi yiyor; bu gidişle donanman hikâye bitmeden kalmaz.”  → `n27`
`n27` **Korsan Eskisi Yorgo:** “Hikâyeyi sigortalayan yoktur, kaptan. Üçüncüde üç batar, dördüncüde dört; sonunda ben kalırım, hikâyeyle baş başa.”  → `n28`
`n28` **Kaptan Eleni:** “Hikâyesiz söyle, Yorgo: sigortasız filom nereye yanaşacak? Adını koy, yerini koy; kaç vakit ocakta bekleyeceğiz?”  → `n29`
`n29` **Korsan Eskisi Yorgo:** “Tamam, ciddiyim. Kara Burun’da ambar var, Ayı Koyu’nda iki iskele. Konsey’in kâtibi oralara uğramaz; mühür sorulmaz, kefil sorulmaz.”  → `n30`
`n30` **Korsan Eskisi Yorgo:** “Kimsenin olmayan liman, herkesin yarısıdır. Gemi girer, yük girer; kâğıt girmez. Bedelini de kimse yazmaz.”  → `n31`
`n31` **Kaptan Eleni:** “Yazılmayan bedel birikir, Yorgo. Deniz defteri geç yazar ama yazar. Ben ne gölgeye girerim ne gölgeden borçlanırım.”  → `n32`
`n32` *İki ses arasında filonun yolu ayrılıyor: gölgede saklanmak ya da açıkta kâğıtsız durmak. Ocak iki sese de aynı sıcaklıkta yanıyor.*
  - ▸ **[Kurnazlık]** “Gölge limanı deneyelim; ama payı baştan yazalım.” → `n33k`
  - ▸ **[Yiğitlik]** “İlk gemi Konsey’in iskelesine girsin; kâğıt isteyen çıksın karşıma.” → `n33y`
  - ▸ **[Merhamet]** “Önce tayfaya sorulsun. Kâr da bedel de paylaşılsın.” → `n33m`
`n33k` **Korsan Eskisi Yorgo:** “Hesap! İşte sevdiğim tüccar. Pay baştan yazılır; kâğıt yoksa kulağa fısıldanır, kulak da unutmaz.”  
  ↳ *etki:* ilişki Korsan Eskisi Yorgo +4  → `n34`
`n33y` **Kaptan Eleni:** “Kapıya dayanan kapıyı yer, ama ilk gemide ben varım. Kıyı kararını Konsey’e değil, bana sorar.”  
  ↳ *etki:* ilişki Kaptan Eleni +4  → `n34`
`n33m` **Kaptan Eleni:** “Tayfaya sorulur, ama bölüşülen bedel bölüşülen borçtur. Ben borç yazmam, yabancı; sen bunu da aklında tut.”  
  ↳ *etki:* ilişki Kaptan Eleni +3; ilişki Korsan Eskisi Yorgo +2  → `n34`
`n34` *Tersane kapısında bir arabacı bağırır: kıyı kervanıyla iki yük gelmiş. Biri küçük bir bohça, öteki kuru balık kokan bir sandık.*  → `n35`
`n35` *Bohça Eleni’ye: küçük bir perçin çekici. Sapına iki satır kazınmış, damgası silik; aynısını Dursun’un örs başındaki çekicinde görmüştün.*  → `n36`
`n36` **Kaptan Eleni:** “‘Anahtar usulü; kalıp hâlâ sahibinin.’ Tanımadığım bir demirci çekiç yolluyor. Armağan borçtur; yollayan bunu bilmiyor mu?”  → `n37`
`n37` *Eleni çekici avucunda tartar; ağırlığını değil, borcunu tartıyor gibi. Parmakları silik damgada duruyor.*
  - ▸ **[Yiğitlik]** “Dursun Usta armağanı borç yazmaz. Çekici al.” → `n38y`
  - ▸ **[Kurnazlık]** “‘Kalıp sahibinin’: perçin kalıbını kimseye emanet etme.” → `n38k`
  - ▸ **[Merhamet]** “Armağan bazen yalnızca ‘yalnız değilsin’ demektir.” → `n38m`
`n38y` **Kaptan Eleni:** “Alırım; ama defterime ‘armağan’ yazarım, ‘borç’ değil. Bu tersanenin kuralı yenilendi, yabancı.”  
  ↳ *etki:* ilişki Kaptan Eleni +3  → `n39`
`n38k` **Kaptan Eleni:** “Kalıp bende kalır, perçin benim elimde: ‘sahibinin’ budur. Akıllıca; bunu övgü sanma.”  
  ↳ *etki:* ilişki Kaptan Eleni +3  → `n39`
`n38m` **Kaptan Eleni:** “Yalnızlık benim işim. Çekici tutarım; tutmak borçlanmak değildir, değil mi?”  
  ↳ *etki:* ilişki Kaptan Eleni +4  → `n39`
`n39` *Sandığın kapağında kazıma bir not: ‘Rıza geri alınır, uşağum. — T.’ Temel’in el yazısı; sandık kuru balık ve tuz kokuyor.*  → `n40`
`n40` **Kaptan Eleni:** “Rıza geri alınır. Karadenizli kısa yazar, uzun düşündürür. Kostas rızasını geri alamadan uyudu, yabancı. Güverteye gel; söyleyeceğim.”  → `n50`

**Sahne 3 — Güverte**

`n50` *Akşam güverte tahtası ıslak soğuk kokuyor. Eleni’nin gemisi rıhtımda bağlı; kıçı yamalı, ama dümeni cilalı.*  → `n51`
`n51` **Kaptan Eleni:** “Güverteye çıkmadan konuşma, demiştim. Çıktın. Dinle; ikinci kez söylemem, sormayı da sonraya bırak.”  → `n52`
`n52` **Kaptan Eleni:** “Kostas benim ilk tayfam: on yıl dümende, bir kez yalan söylemedi. Aydın’da bir onarım borcu vardı; ben ‘kimseye borcum yok’ dedim.”  → `n53`
`n53` **Kaptan Eleni:** “Borç gemiye yazılıymış meğer. Konsey kâğıdında kefil satırında Kostas’ın adı vardı; ben görmeden o imzalamış: ‘kaptan batmasın’ diye.”  → `n54`
`n54` **Kaptan Eleni:** “Vade geldi, ödenmedi. O sabah dümene geçmedi. Hekim ‘uyku’ dedi; ben ‘vade’ dedim. İkimizi de kimse dinlemedi.”  
  ↳ *etki:* ipucu `clue_kostas_uyku`  → `n55`
`n55` *Eleni’nin sesi sertliğini bırakmıyor ama gözü bordadaki ışığa kaymış.*
  - ▸ **[Merhamet]** “Suç sende değil. İmzayı o attı; senin yükünü taşıdı.” → `n56m`
  - ▸ **[Kurnazlık]** “Kâğıdı gördün mü? Mum, mühür, makbuz: hangisi sende?” → `n56k`
  - ▸ **[Yiğitlik]** “Kostas’ı uyandırmanın yolunu bulacağız. Söz.” → `n56y`
`n56m` **Kaptan Eleni:** “Suç hesapta bile kendini ister, yabancı. Ben kendimi hesapla bağışlamam; yine de söylemen… kötü olmadı.”  
  ↳ *etki:* ilişki Kaptan Eleni +5  → `n57`
`n56k` **Kaptan Eleni:** “Kaç vakit soracaksın bunu? Makbuz Efes’te: kırmızı mum, üç hilal. Fener Primi’ndeki iz aynı; tesadüf demiyorum, kanıt da demiyorum.”  
  ↳ *etki:* ilişki Kaptan Eleni +4  → `n57`
`n56y` **Kaptan Eleni:** “Söz verme, yabancı. Söz omuzda yük; tutmak vakit ister. Önce Kostas’ı gör, sonra ver; sözü yakışıklı olan çok, tutan az.”  
  ↳ *etki:* ilişki Kaptan Eleni +4  → `n57`
`n57` **Kaptan Eleni:** “Şimdi Efes Şifaiyesi’nde yatıyor. Yatak bedeli her ay bu gemiden gidiyor. Konsey kâğıdında ‘hayırsever’ yazıyor; benim adım yok.”  → `n58`
`n58` **Kaptan Eleni:** “Prim ödersem Kostas’a para kalmaz. Bu yüzden sigortasız filo, bu yüzden tunç. Yorgo yarısını biliyor; sana tamamını söylüyorum.”  → `n59`
`n59` **Kaptan Eleni:** “Uyuyan her adamın bir imzası var mı, diye hiç sormadım. Sormak bu kıyıda suç; Ayşe de bilir. Sen sor, yabancı: ben soramıyorum.”  → `n60`
`n60` *Dalga halatı gıcırdatıyor. Eleni bordaya yaslanıp ilk kez sana tam bakıyor; uzun, kısa değil.*
  ↳ *yönlendirme:* minRelationship={'npc_eleni': 30} → `n61a` | varsayılan → `n61b`
`n61a` **Kaptan Eleni:** “Tayfa. İlk kez söylüyorum; ikinci kez demem. Fener bekçisi sönükken de bekçidir; sen bekçinin yanında durmayı biliyorsun.”  
  ↳ *etki:* görev başlar `q_gonul_eleni`; ilişki Kaptan Eleni +5  → `n62`
`n61b` **Kaptan Eleni:** “Yabancı. Henüz tayfa demem; ama güverteme çıktın, bu az şey değil. Fener bekçisi gece de bekler; akşamlara uğra.”  
  ↳ *etki:* görev ertelenir `q_gonul_eleni`  → `n62`
`n62` **Kaptan Eleni:** “Yarın Efes’e gidiyoruz; Kostas’ı görmeni istiyorum.”  
  ↳ *etki:* açılır `node_didim`; açılır `node_sultanhisar`; açılır `node_bozdogan`; açılır `node_mugla_hani`; **Perde biter** `sp_30_donanma_tedariki`

#### `dlg_sp31_zeytin_sofrasi` — Zeytin Sofrası ve Yarım Sır

*Perde:* `sp_31_zeytin_sofrasi` · *Yer:* `node_aydin` · *Başlangıç:* `n01` · *56 düğüm, 15 seçenek, 878 sözcük (≈ 6.1 dk)* · Ayşe’nin sofrası (boş sandalye, Hasan’ın bakım şişesi, avucundaki soluk iz); sıcak Sivas böreği armağanı (q_incir_yarisi); Defne kekik kokulu sandıklarla gelir: Ayşe sessizce sorar, Defne yarım yanıtlar (‘bir dostum yolluyor; şişe uyutmuyor, yaşatıyor’); Muhafız raporu incir paketinde (‘tonik sandıkları izlensin’, K.D.); seçim: sandığı izle (flag_defne_takip) / güven (flag_defne_guven); yeşil mum mührü: bir sıra deve, en öndekinin boynunda tek nokta (Murad’ın kekik mührü); Ayşe 50 akçe yol payı verir; Eleni araya girmeden tartar.


**Sahne 1 — Ayşe’nin sofrası**

`n01` *Aydın’ın dışında, incir bahçesinin kenarında taş bir ev. Sofra kurulmuş: dört kâse, bir reçel kavanozu; birinin önünde boş bir sandalye.*  
  ↳ *etki:* ipucu-sunum `ayse_sofra`  → `n02`
`n02` **Zeytinci Ayşe:** “Gel yavrum, otur. Bir incir ye; sonra konuşuruz. Ben kızgınken ağzımdan çıkanlar sofraya yakışmaz.”  → `n03`
`n03` **Kaptan Eleni:** “Bu sofra güverteden dik duruyor. Otururum, yabancı; ama kimse benden akıl danışmasın, ben yalnız tartarım.”  → `n04`
`n04` *Ayşe reçeli kâselere eşit bölüyor; kaşık elinde titremiyor, bakışı kaşıktan ayrılmıyor. Kızdıkça işine daha dikkatli bakan biri.*  → `n05`
`n05` *Dördüncü kâse boş sandalyenin önünde. Ayşe onu doldururken kimseye bakmıyor; kâse dolunca elini kaşıktan çekiyor.*
  - ▸ **[Merhamet]** “Sıcak Sivas böreği getirdim. (1 sıcak Sivas böreği)” *(koşul: eşya `item_sivas_boregi`×1)* → `n06a`
  - ▸ “Elim boş geldim; sofrana ortak olurum.” → `n06b`
`n06a` *Böreği ortadaki tabağa koyarsın; buharı kâsenin üstünde tütüyor. Ayşe bir lokma alıyor; yüzündeki sertlik bir an çözülüyor.*  
  ↳ *etki:* − `item_sivas_boregi`×1; görev başlar `q_incir_yarisi`; ilişki Zeytinci Ayşe +5  → `n06a2`
`n06a2` **Zeytinci Ayşe:** “Hasan olsaydı iki kâse yerdi. İşte gülüyorum, kendimi bile yadırgadım. Bu yıl incir yarışına ben gireceğim, yavrum.”  → `n07`
`n06b` **Zeytinci Ayşe:** “Boş el, dolu gönül. Otur; incir bahçede bitmez.”  → `n07`
`n07` **Zeytinci Ayşe:** “Hasan’ın sandalyesi. Üç yıldır her akşam kâsesini koyarım; sabah soğuk kaldırırım. Efes’te yatıyor; ayda bir giderim.”  → `n08`
`n08` **Zeytinci Ayşe:** “Şifaiye bir ‘bakım şişesi’ verir; başucunda kendi elimle içiririm. Avucunda soluk, süt rengi bir iz var. Her ay biraz yayılıyor.”  → `n09`
`n09` *Ayşe avucunda yaşam çizgisini parmağıyla yokluyor: ‘Tam burada.’ Selma’nın babasındaki, sis çadırındaki uyuyanlardaki aynı soluk beyaz.*  
  ↳ *etki:* ipucu `clue_hasan_uyku`
  - ▸ **[Kurnazlık]** “Hasan’ın hekimi kim? Adı, mührü hatırında mı?” → `n10k`
  - ▸ **[Merhamet]** “Üç yıl yalnız taşıdın. Ağlamak istersen buradayım.” → `n10m`
  - ▸ **[Hikmet]** “O şişenin kokusunu hiç düşündün mü?” → `n10h`
`n10k` **Zeytinci Ayşe:** “Hekim adını söylemedi; kâğıdında kırmızı mum vardı. Sormadım… sormak suçmuş meğer, ben de sustum.”  → `n11`
`n10m` **Zeytinci Ayşe:** “Ağlamam yavrum; kâseyi elimden bırakırsam tutacak kimse yok. Ama oturman iyi geldi.”  
  ↳ *etki:* ilişki Zeytinci Ayşe +3  → `n11`
`n10h` **Zeytinci Ayşe:** “Kekik. Her ay aynı koku, kekik. Ben ‘hekim bitkisi’ sandım. Ya değilse?”  → `n11`
`n11` **Kaptan Eleni:** “Üç yıl baktı, üç yıl sormadı. Tanıdık bir rota bu. Susuyorum, yabancı; tartmak sessizlik ister.”  → `n20`

**Sahne 2 — Kekik kokulu sandıklar**

`n20` *Dışarıda tekerlek sesi. Kapı aralanınca içeri nemli ahşap ve kekik kokusu doluyor; eşikte kolunda sepetiyle Defne duruyor.*  
  ↳ *etki:* ipucu-sunum `defne_sandik`  → `n21`
`n21` **Defne:** “Sedef iyi. Sen? Mektubuma cevap gelmedi; yolum buradan geçiyordu, kendim sorayım dedim.”
  - ▸ **[Merhamet]** “İyiyim. Mektubun yol boyu yanımdaydı.” → `n22m`  *etki:* ilişki Defne +3
  - ▸ **[Kurnazlık]** “İyiyim. Bu sandıklar Efes’e mi gidiyor, Defne?” → `n22k`
`n22m` **Defne:** “İyi. Yol yorar; yanında kekik taşıyan hafif yürür.”  → `n23`
`n22k` **Defne:** “Bunu şimdi sormanı istemiyorum. Sonra soracaksın, biliyorum.”  
  ↳ *etki:* ilişki Defne -2  → `n23`
`n23` *Ayşe’nin kaşığı havada kalıyor; burnu kapıya dönmüş, tanımak istemediği bir kokuyu tanımış gibi.*  → `n24`
`n24` **Zeytinci Ayşe:** “Bu koku… Hasan’ın şişesi. Hanım, sandıklarında ne taşıyorsun?”  → `n25`
`n25` **Defne:** “Defne. Şifacıyım. Tonik taşıyorum; Efes yolunda, yaşlılar için, hastalar için.”  → `n26`
`n26` **Zeytinci Ayşe:** “Hasan Efes’te yatıyor. Her ay başucunda kekik kokulu bir şişe var; bedelini sormayan, adını yazmayan bir şişe. Kimden, Defne?”  → `n27`
`n27` *Defne’nin elleri kekik ayıklamayı bırakıyor. Eleni kaşını oynatmadan Ayşe’ye bakıyor; kolları kavuşuk, dili tutulu.*  → `n28`
`n28` **Defne:** “Bir dostum yolluyor; bedelsiz. Şişe uyutmuyor, Ayşe Hanım. Yaşatıyor. Gerisini söyleyemem.”  → `n29`
`n29` *‘Yaşatıyor’ derken Defne’nin gözü Ayşe’den kaçıp kapıya, sandıklara, sonra sana kayıyor; hiçbirinde durmuyor.*  → `n30`
`n30` **Zeytinci Ayşe:** “Üç yıl sormadım. Şimdi soruyorum: kimin dostu, kimin bedeli, kimin hesabı? Bana saklanan her şey kocamın üstünde duruyor.”  → `n31`
`n31` *Ayşe’nin sesi yükselmiyor; kaşığı bile bırakmıyor. Defne’nin sessizliği kapanıp duran bir kapı gibi. İkisinin arasına konuşacak olan sensin.*
  - ▸ **[Merhamet]** “Soru hakkın, Ayşe. Ama Defne yalnız bir yük taşıyor.” → `n32m`
  - ▸ **[Kurnazlık]** “Yarım söz de söz. Yarısını birlikte çözeriz.” → `n32k`
  - ▸ **[Yiğitlik]** “Ayşe’nin hakkı var, Defne. Adı söylemesen de kimin için olduğunu söyle.” → `n32y`
`n32m` **Defne:** “Yalnız taşımayı ben seçmedim; öyle öğrettiler. Ama bugün ilk kez ağır geliyor.”  
  ↳ *etki:* ilişki Defne +3; ilişki Zeytinci Ayşe +2  → `n33`
`n32k` **Defne:** “Çözmek kolay; çözülen ipi geri sarmak zor. Hazır mıyız?”  → `n33`
`n32y` **Defne:** “Kekik sıkılmaz, hafifçe ezilir; kokusu kendiliğinden gelir. İnsan da öyle. Uyuyanlar için, o kadar.”  
  ↳ *etki:* ilişki Defne -3  → `n33`
`n33` **Zeytinci Ayşe:** “Anladım: kapı kapalıysa tokmak yok. Hasan’ın şişesini yarın yine ben içireceğim, kimden gelirse gelsin. Ama sormaktan vazgeçmem.”  → `n34`
`n34` **Zeytinci Ayşe:** “Bir şey daha: dün bir Muhafız incir aldı, paketin kâğıdını unutmuş. Okuma bilmem; sen oku yavrum. Defne, sen arabaya bak.”  → `n35`
`n35` *Defne sepetini alıp sessizce avluya çıkıyor; kapı arkasından yarı açık kalıyor. Ayşe incir kâğıdını sofranın üstüne düzleştirir.*  → `n36`
`n36` *Kâğıdın ucunda koyu bir mühür; altına ‘M.-başı K.D.’ yazılmış. Satırlar sert, düz ve dar.*  → `n37`
`n37` *‘Efes’e giden tonik sandıkları izlensin. Yük, mühür, arabacı kaydedilsin; kimse uyarılmasın.’*  → `n38`
`n38` **Kaptan Eleni:** “Muhafız başının imzası; ismini kimse ağzına almaz. Sandıklar kayıtta, yabancı. İzlenen yük mü, taşıyan mı: onu sen çöz.”  → `n39`
`n39` **Zeytinci Ayşe:** “Yarın Efes’e gidiyorum, Hasan’ın günü; sizinle gelirim. Hasan sıcak börek severdi: bulursan başucuna koyarız.”
  - ▸ “Bulurum. (Görev: 1 sıcak Sivas böreği)” → `n40a`  *etki:* görev başlar `q_uyku_aydin`
  - ▸ “Önce Efes’e varalım.” → `n40b`  *etki:* görev ertelenir `q_uyku_aydin`
`n40a` **Zeytinci Ayşe:** “Sağ ol yavrum. Börek ocaktan çıkınca ilk lokma Hasan’ın olur.”  → `n41`
`n40b` **Zeytinci Ayşe:** “Haklısın; Efes bir kapıdır, önce o açılsın.”  → `n41`
`n41` **Zeytinci Ayşe:** “Al şunu: bu hafta incirden kalan. Yol parası; sofradan aç, cepten boş kalkma.”  
  ↳ *etki:* +50 akçe  → `n42`

**Sahne 3 — Sandığın mührü**

`n42` *Avluya çıkarsın. Araba çatının altında, üç sandık yağmurlukla örtülü; Defne beygirin yanında, yemini veriyor ama kulağı sende.*  → `n43`
`n43` *Cebindeki kâğıt ağırlaşıyor. İki yol var; ikisinin de bedeli yazılmamış.*
  - ▸ **[Hikmet]** “Kâğıdı Defne’ye göster: ‘Muhafızlar sandıklarını izliyor.’ (Sorusuz güven)” → `n44g`
  - ▸ **[Yiğitlik]** “Arabaya ben eşlik ederim; Muhafız yaklaşırsa önce bana uğrasın.” → `n44gy`
  - ▸ **[Kurnazlık]** “Kâğıdı sakla; arabayı gizlice izle. (Güven kırılabilir; gerçek hızlanır)” → `n44t`
`n44g` *Kâğıdı Defne’ye uzatırsın. Okurken yüzü kıpırdamıyor; yalnız parmakları kâğıdın kenarını ezip bırakıyor.*  
  ↳ *etki:* bayrak `flag_defne_guven`; ilişki Defne +8  → `n45g`
`n44gy` *Kâğıdı ve niyetini birlikte uzatırsın. Defne kâğıdı okuyup gülümsemeye yakın bir şey kıpırdatıyor yüzünde.*  
  ↳ *etki:* bayrak `flag_defne_guven`; ilişki Defne +8  → `n45g`
`n45g` **Defne:** “Bana vermek zorunda değildin. Verdin. Karşılığında bir şey göstereceğim: sormadan.”  → `n46g`
`n46g` *Ortadaki sandığın kapağını bir karış kaldırıyor. Payandada yeşil mum mühür: bir sıra deve, en öndekinin boynunda tek nokta.*  
  ↳ *etki:* ipucu `clue_tonik_kekik_muhur`  → `n47g`
`n47g` **Defne:** “Yüzüğünün iç yüzü… Ben söylemedim; sen gördün. Gerisi zamanı gelince; sözüm sözdür.”  → `n50`
`n44t` *Kâğıdı cebinde saklarsın. Şafakta araba kalkınca Eleni’yle uzaktan izliyorsunuz; Defne dönüp bakmıyor, ama yürüyüşü yavaşlıyor.*  
  ↳ *etki:* bayrak `flag_defne_takip`; ilişki Defne -8  → `n45t`
`n45t` **Kaptan Eleni:** “Kerteriz almak gemicinin işi, yabancı; ama kerterize alınan da seni görür. Handa duracaklar; arkadan süzül.”  → `n46t`
`n46t` *Han avlusunda araba durunca sandıkların arkasına süzülürsün. Payandada yeşil mum mühür: bir sıra deve, en öndekinin boynunda tek nokta.*  
  ↳ *etki:* ipucu `clue_tonik_kekik_muhur`  → `n47t`
`n47t` **Defne:** “Kekik izini hep belli eder; ben de seni gördüm. Kızmadım, kapandım. Gördüğünü kimseye söyleme.”  → `n50`
`n50` *Yağmur kesiliyor. Kekik kokusu avluda asılı kalıyor; yarın bu koku seni Efes’in kapısına kadar izleyecek.*
  ↳ *yönlendirme:* bayrak `flag_defne_takip` → `n51a` | varsayılan → `n51b`
`n51a` **Kaptan Eleni:** “Rota kısaldı, güven de kısaldı. Kerteriz ucuzdur, yabancı; bedelini sonra ödersin.”  → `n52`
`n51b` **Kaptan Eleni:** “Sormadan güvendin. Kaç vakit dayanır bilmem; ama bugün dümen düz.”  → `n52`
`n52` *Sandıklardan birinde Murad’ın kekik mührü var.*  
  ↳ *etki:* **Perde biter** `sp_31_zeytin_sofrasi`

#### `dlg_sp32_buyuk_kogus` — Büyük Koğuş

*Perde:* `sp_32_buyuk_kogus` · *Yer:* `node_efes` · *Başlangıç:* `n01` · *66 düğüm, 15 seçenek, 972 sözcük (≈ 6.7 dk)* · Efes Şifaiyesi’nin Büyük Koğuşu: yüzlerce yatak, aynı anda yanıp sönen ak damgalar; Ayşe Hasan’ı, Eleni Kostas’ı bulur (‘fenere yağ almaya geldiğimi sanıyordu’); Nusret’in defteri: sütunlar YATAK · KEFİL · AHİT · BEDEL, Başkâtip’in parafı, rakam okuyuşu (yüz yirmi dokuz); R6 = uyku hastalığı yok, kefiller uyuyor; yük masası: on dört tonik sandığı (Murad’ın ağı uyuyanları yaşatıyor, makineye yağ oluyor); dört ses: güvenmemek de bir bedel mi; kanca: ‘Bir kefili uyandırırsak kimin ahdi yanar?’


**Sahne 1 — Koğuş turu**

`n01` *Efes Şifaiyesi’nin Büyük Koğuşu eski bir bazilikanın tonozları altında. Duvarda solmuş bir fresk: yedi genç, bir mağara, yedisi de uykuda.*  
  ↳ *etki:* ipucu-sunum `efes_kogus`; ipucu `clue_buyuk_kogus`  → `n02`
`n02` **Kadı Nusret Efendi:** “Efes’in uyuyanlara hep bir yatağı olmuştur. Biz yalnızca geleneği sürdürüyoruz.”  → `n03`
`n03` *Kadı Nusret freskin önünde, bir müşteriyi vitrine getirir gibi duruyor. Ayşe, Eleni ve sen sessizce arkasında yürüyorsunuz.*  → `n04`
`n04` **Kadı Nusret Efendi:** “Hukuken ziyaret günü; hukuken herkesin görmeye hakkı var. Buyurun, ama sessiz olun: huzur bir hizmettir.”  → `n05`
`n05` *Sıra sıra yüzlerce yatak; her yatağın başında küçük bir kandil, her yatakta bir uyuyan. Yastıklar düzgün, gömlekler ütülü.*  → `n06`
`n06` *Her uyuyanın açık avucunda, aynı yerde, süt rengi soluk bir iz. Kandil sanırsın; sonra izler nabız gibi, hepsi aynı anda yanıp sönüyor.*  
  ↳ *etki:* ipucu `clue_ak_damga_hepsi`  → `n07`
`n07` *Yüzlerce avuç, tek bir kalbin ritmiyle. Gözün nereye gidecek?*
  - ▸ **[Hikmet]** “Yatakları say. Sayı da bir tanıktır.” → `n08h`
  - ▸ **[Kurnazlık]** “Avuçlara bak: iz çizgiye aynı yerden mi düşmüş?” → `n08k`
  - ▸ **[Merhamet]** “Ayşe’nin yanında yürü; omzun omzuna değsin.” → `n08m`  *etki:* ilişki Zeytinci Ayşe +3
`n08h` *Saymaya başlarsın; dokuz yüzü geçince bırakırsın. Sayı büyüdükçe adlar küçülüyor; ikisini birden tutamıyorsun.*  → `n09`
`n08k` *Hepsi yaşam çizgisinin üstünde, parmak boyu. Aynı elden çıkmış bir imza gibi: biri yazmış, hepsine.*  → `n09`
`n08m` *Ayşe’nin omzuna omzunu değdirirsin; kadın başını sallıyor ama adımları yine de hızlanıyor.*  → `n09`
`n09` *Ayşe sıraların arasında bir yüz arıyor; buluyor, adımları yavaşlıyor. Hasan: yastığa bırakılmış gibi, gömleği düzgün, avucu açık.*  → `n10`
`n10` *Ayşe Hasan’ın elini tutuyor. Avucundaki iz, onun dokunuşunda bir kez daha parlıyor.*  → `n11`
`n11` **Zeytinci Ayşe:** “Beni tanıyor.”  → `n12`
`n12` **Kadı Nusret Efendi:** “Hepsi tanır, hanımefendi; kimse uyanmaz. Bu hastalığın en merhametsiz yanı.”  → `n13`
`n13` *Ayşe başucuna incir reçeli kavanozunu bırakıyor; kapağını açmıyor, yalnız Hasan’ın avucunun yanına koyuyor.*
  - ▸ **[Merhamet]** “Böreği başucuna bırak. (1 sıcak Sivas böreği)” *(koşul: eşya `item_sivas_boregi`×1)* → `n13a`
  - ▸ “Ayşe’yi yalnız bırakma; bir adım geride bekle.” → `n13b`
`n13a` *Böreği reçelin yanına koyarsın. Ayşe gözlerini kapatıyor; ‘Hasan sıcağı severdi’ demek istiyor, diyemiyor.*  
  ↳ *etki:* − `item_sivas_boregi`×1; ilişki Zeytinci Ayşe +4  → `n14`
`n13b` *Bir adım geride beklersin. Ayşe’nin omuzları titremiyor; yalnız parmakları Hasan’ın parmaklarını bırakmıyor.*  → `n14`
`n14` *Üç yatak ötede Eleni bir yatağın başında; ellerini arkasına bağlamış, sallanan bir güverteye karşı dengesini korur gibi.*  → `n15`
`n15` *Yatakta Kostas: yüzü düzgün, sakalı kısa, avucu açık; iz aynı yerde, aynı ritimde.*  → `n16`
`n16` **Kaptan Eleni:** “Nusret Efendi fenere yağ almaya geldiğimi sanıyordu. Ben Kostas’ın yatağının kirasını getiriyordum.”  → `n17`
`n17` **Kadı Nusret Efendi:** “Biliyordum, Kaptan. Hukuken bilmem gerekmiyordu; deftere ‘hayırsever’ yazdım, vicdanıma da ‘sonra’ dedim.”  → `n18`
`n18` **Kaptan Eleni:** “Güvertede yerin duruyor, Kostas. Dümen sende; ben yalnız tutuyorum.”  → `n19`
`n19` **Kadı Nusret Efendi:** “Defteri göstereyim. Yazılı olan hukuken söylenmiş sayılır; sözlü olan unutulur.”  → `n20`

**Sahne 2 — Nusret’in savunması**

`n20` *Koğuşun ortasında bir okuma masası. Nusret kalın bir defteri açıyor; sayfaların kenarı kırmızı balmumuyla mühürlü.*  → `n21`
`n21` **Kadı Nusret Efendi:** “Hastalarımız huzurla yatıyor. Yatak bedelini ailesi öder; ödeyemeyenin yatağı kapanır.”  → `n22`
`n22` **Kadı Nusret Efendi:** “Kapanan yatak, kimsenin uyanması demek değildir: uykusu beslenmeden sürer. Biz bu insanları ölümden tutuyoruz.”  → `n23`
`n23` **Kadı Nusret Efendi:** “Kadınlar için, çocuklar için, kimsenin bilmediği bir borcun karşılığında. Siz buna makine diyeceksiniz. Ben hizmet diyorum.”  → `n24`
`n24` *Defterin kapağında sola yatık bir paraf: Gülek Hanı mahzenindeki defterlerin aynısı. Nusret ona bakmıyor; elleri sayfada.*  → `n25`
`n25` **Kadı Nusret Efendi:** “Bu defter bütün Şifaiyelerin: Sivas, Ankara, Samsun, Efes. Başkâtip’in parafı kapatır; ben hukuken uygularım.”  → `n26`
`n26` *Sütun başlıkları: YATAK, KEFİL, AHİT, BEDEL. ‘Hasta’ diye bir sütun yok.*  
  ↳ *etki:* ipucu `clue_nusret_ziyaret`  → `n27`
`n27` *Her satırın sonunda küçük bir ak damga çizimi ve bir yatak numarası. Hiçbir satır ‘uyandırma’ masrafı yazmıyor.*  → `n27b`
`n27b` *En eski altı satırın AHİT sütununda yalnız üç sözcük var, hepsinde aynı: ‘aç doyana dek’. KEFİL sütunu bu satırlarda boş.*  → `n28`
`n28` *Uyku hastalığı yok. Yatan her adam bir ahdin kefili; ahit bozulunca uyuyor. Yüzlerce kefil, yüzlerce bozulmuş söz.*  
  ↳ *etki:* bayrak `flag_kogus_goruldu`  → `n29`
`n29` **Kadı Nusret Efendi:** “Yüz seksen yedi: hayırsever, her ay. İki yüz on iki: Aydın’dan, bedel düzenli. Üç yüz kırk: Ankara, ayda on iki akçe, bu ay gecikmiş.”  → `n29b`
`n29b` *Ankara, ayda on iki akçe: Selma’nın babası. Bir rakamın arkasından bir yüz çıkıyor; Selma’yı hatırlıyorsun.*  → `n30`
`n30` **Kadı Nusret Efendi:** “Her rakam bir isimdir, hanımefendi; ben isimleri ezberlemem, rakamları okurum. İsimlerle yaşanmaz.”  → `n31`
`n31` *Bir rakamda sesi takılıyor. Gözlüğünü çıkarıp siliyor; cam zaten temizdi.*  → `n32`
`n32` **Kadı Nusret Efendi:** “Yüz yirmi dokuz. Usulüne uygun yazmıştım. Neyse… devam etmeyelim.”  → `n33`
`n33` *Eleni’nin çenesi sertleşmiş; Ayşe defterde Hasan’ın numarasını arıyor. İkisi de sana bakıyor.*
  - ▸ **[Merhamet]** “Bedel yalnız ailelere mi yazılı?” → `n34`  *etki:* ilişki Kadı Nusret Efendi +2
  - ▸ **[Hikmet]** “Uyuyanlar kimin için uyuyor, Efendi?” → `n34`
  - ▸ **[Yiğitlik]** “Bu defteri başka bir yerde okutacağım.” → `n34`  *etki:* ilişki Kadı Nusret Efendi -3
`n34` *Nusret cevap vermez. Defteri kapatır; sonra kapağı yeniden açıp çok yavaş bir sayfa çevirir, gözü sayfada değil.*  → `n35`
`n35` **Kadı Nusret Efendi:** “Yalan söylemedim, efendim; yalnızca her şeyi söylemedim.”  → `n36`
`n36` **Zeytinci Ayşe:** “Üç yıl ‘hasta’ dedim. Hasta değilmiş; kefilmiş. Kime kızacağım, yavrum: sana mı, ona mı, kendime mi?”
  - ▸ **[Merhamet]** “Bana kız. Yarısını biz de yeni öğrendik.” → `n37m`  *etki:* ilişki Zeytinci Ayşe +4
  - ▸ **[Yiğitlik]** “Öfken kapıya gitsin: Nusret’in, düzenin kapısına.” → `n37y`  *etki:* ilişki Zeytinci Ayşe +2; ilişki Kadı Nusret Efendi -2
  - ▸ **[Hikmet]** “Kızma, sor. Soru öfkeden uzun yaşar.” → `n37h`  *etki:* ilişki Zeytinci Ayşe +3
`n37m` **Zeytinci Ayşe:** “Kızamam sana, yavrum; sen de yeni öğrendin. Ama bundan sonra yarım yarım söyleme.”  → `n40`
`n37y` **Zeytinci Ayşe:** “Kapı o kapı; ama tokmak elimde değil. Bulacağım yavrum: tokmağı da, kapıyı da.”  → `n40`
`n37h` **Zeytinci Ayşe:** “Soru… evet. Üç yıl sormadığım soruları bu gece bir bir yazacağım.”  → `n40`

**Sahne 3 — Tonik sandıkları**

`n40` *Koğuşun arka kapısında bir yük masası. Defne arabayı yanaştırmış; on dört sandık sıra sıra duruyor. Sen iki sandığın kulpunu tutuyorsun.*  → `n41`
`n41` *Sandıklar kekik yeşili mumla mühürlü; kapaklarda yanık bir damga: bir örs, üç çizgi. Murad’ın usta damgası.*  → `n42`
`n42` **Defne:** “Taşıyıcı payı. Şişe bedelsiz; yük taşıyan el aç kalmaz.”  
  ↳ *etki:* +60 akçe  → `n43`
`n43` *Defne bir şişeyi burnuna tutuyor: kekik, ay çiçeği, bir damla bal. Elleri ayıklayacak yaprak bulamıyor.*
  ↳ *yönlendirme:* bayrak `flag_defne_takip` → `n44t` | bayrak `flag_defne_guven` → `n44g` | varsayılan → `n44g`
`n44g` **Defne:** “Sana söyleyecektim; söyleyemedim. Yük masasından öteye hiç girmedim: burayı ilk kez görüyorum.”  → `n45`
`n44t` **Defne:** “Peşimden geldiğini biliyordum; kekik kokusu insanı ele verir. Yük masasından öteye girmedim: burayı ilk kez görüyorum.”  → `n45`
`n45` **Defne:** “On dört sandık. Her kış. Ben hazırladım… ne işe yaradığını bilmeden. Bilmek istemeden, daha doğrusu.”  → `n46`
`n46` *Murad’ın ağı yıllardır uyuyanları yaşatıyor. Yatak bedelleri düzenli ödeniyor, düzen kesintisiz işliyor. İyilik, makineye yağ olmuş.*  → `n47`
`n47` *Defne şişeyi masaya bırakıyor. İçinde dört ses aynı soruyu soruyor: kimseye güvenmemek bunca uykudan kurtarır mıydı?*  → `n48`
`n48` *Hikmet: ‘Hayır. Murad kimseye güvenmedi; ağı yatakları besledi, yatakları çoğalttı. Sır da bir kefildir; bedelini başkası öder.’*  → `n49`
`n49` *Merhamet: ‘Biri uyandırılırsa kimin nefesi kesilir? Yüzlerce yüze bakmak, tek bir yüze bakmaktan zordur.’*  → `n50`
`n50` *Kurnazlık: ‘Defterdeki paraf, kırmızı mum: aynı el. Makine tek elin işi; elin sahibi sayıyı biliyor.’*  → `n51`
`n51` *Yiğitlik: ‘Biri uyanmalı. Hasan, Kostas, Sedef, Selma’nın babası… Sıra aramak, uyandırmamak için bahanedir.’*  → `n52`
`n52` *Aynı soru dört yana çekiliyor. Hangi sesin omzuna yaslanacaksın?*
  - ▸ **[Hikmet]** “Hikmet’in sesine.” → `n53a`  *etki:* Hikmet +2
  - ▸ **[Merhamet]** “Merhamet’in sesine.” → `n53b`  *etki:* Merhamet +2
  - ▸ **[Kurnazlık]** “Kurnazlık’ın sesine.” → `n53c`  *etki:* Kurnazlık +2
  - ▸ **[Yiğitlik]** “Yiğitlik’in sesine.” → `n53d`  *etki:* Yiğitlik +2
`n53a` *Güvenmemek korumadı; yalnız bedeli başkasına yazdı. Bunu bilmek, kendi yalanını ilk kez tersinden okumaktır.*  → `n60`
`n53b` *Uyandırmanın bedeli de sevenlerin avucunda. Merhamet, yüzlerce yüzü tek tek tutmayı göze almak demektir.*  → `n60`
`n53c` *Elin izini sürersen sayıya varırsın; sayıyı bulduğunda kapı kendiliğinden aralanır.*  → `n60`
`n53d` *Sıra aramak bahanedir. Yarın bir yatak seçeceksin; ama önce kimin ahdinin yandığını bilmen gerek.*  → `n60`
`n60` *Eleni koğuşun kapısında duruyor; ağır bir limana girerken konuşan biri gibi.*  → `n61`
`n61` **Kaptan Eleni:** “Bir kefili uyandırırsak kimin ahdi yanar?”  → `n62`
`n62` *Kimse cevap vermez. Soru, sorulduğu andan itibaren hikâyenin geri kalan yarısıdır.*  
  ↳ *etki:* **Perde biter** `sp_32_buyuk_kogus`

#### `dlg_sp33_kiyi_feneri_lensi` — Kıyı Feneri Lensi

*Perde:* `sp_33_kiyi_feneri_lensi` · *Yer:* `node_soke_hani` · *Başlangıç:* `n01` · *63 düğüm, 16 seçenek, 1075 sözcük (≈ 7.4 dk)* · Söke Hanı’ndan kıyıya: sis, sönük fener, çatlak lens; Eleni’nin tek tuttuğu nöbet (‘fener tek başına yanmaz’); Belkıs’ın yılan-pulu şeridi (‘Kapıların ahdi tek ahittir’); Nusret’in fener primi tebliği (bu gece kefil adı yoksa ‘kaçak ışık’). Simya sınavı: Civa Rüzgârı ×1 ısıtır, Kızıl Şifa ×2 soğutur; ısınırken sohbet (gurur → vakit). Parça V halkadan çıkar (‘süresi yazılmayan söz vakti yutar’); Eleni’nin kefaleti: ‘Vakit, verilen sözün para birimi’. Nusret kefil adını yazar; Boz Ömer’in ateş zinciri. Kanca: ‘Uyuyanları uyandırmak için Bedesten’e gitmeliyiz.’


**Sahne 1 — Kıyı Feneri: çatlak lens, deniz sisi**

`n01` *Söke Hanı’ndan kıyıya yarım gün yol. Sis denizden yürüyerek geliyor; taş fener kulesinin tepesi görünmüyor.*  
  ↳ *etki:* ipucu-sunum `kiyi_feneri`  → `n02`
`n02` **Kaptan Eleni:** “Üç gece sis, üç gece karanlık. Beş gemi kerteriz bulamayıp pruvayı açığa çevirdi. Yirmi altı basamak: say, yoksa düşersin.”  → `n03`
`n03` *Tepede lens: bronz kenet halkasının içinde koca bir cam göz; tam ortasından kıl gibi bir çatlak geçiyor. Kandil soğuk, fitil kararmış.*  → `n04`
`n04` **Kaptan Eleni:** “Nöbet iki kişiyle tutulur: biri bekler, biri uyur. Kostas’tan beri yalnız tuttum. Üç gece önce göz kapağım indi, fitil söndü, cam soğudu.”  → `n05`
`n05` **Kaptan Eleni:** “Soğuk cam kırılır. Güvertede hata bağışlanır; fenerde bağışlanmaz.”
  - ▸ **[Merhamet]** “Nöbeti paylaşmak ayıp mı, Kaptan? (Eleni çenesini sıkar)” → `n06m`
  - ▸ **[Hikmet]** “Çatlak derin mi, yüzeyde mi? Dokunmadan söyle.” → `n06h`
  - ▸ **[Yiğitlik]** “Çatlak lensle yakarım. Fitili ver. (Cam patlayabilir)” → `n06y`
  - ▸ **[Kurnazlık]** “Fener primi kimin adına yazılı? Önce kâğıdı çözelim.” → `n06k`
`n06m` **Kaptan Eleni:** “Ayıp değil; zor. ‘Yardım isteyen kaptan dümeni bırakır’ derler. Yalan; ama yirmi yıl o laf güvertemde yaşadı.”  
  ↳ *etki:* ilişki Kaptan Eleni +2  → `n07`
`n06h` **Kaptan Eleni:** “Dokunma; cam dokunuşa küser. Derin değil ama uzun. Uzun çatlak yavaş yürür, bir gece ansızın bitirir.”  → `n07`
`n06y` **Kaptan Eleni:** “Cesaret güverteye yakışır; cam başka terbiye ister. Fitil bende kalır, kule yanmasın.”  
  ↳ *etki:* ilişki Kaptan Eleni +1  → `n07`
`n06k` **Kaptan Eleni:** “Kefil adı boş. Önce cam, sonra kâğıt: ışık yanmadan kimse benimle hukuk konuşmasın.”  → `n07`
`n07` *Köşede lensin eski tahta kutusu. Kapağına yılan pulu desenli yeşil bir şerit dikilmiş; üstünde tek satır yazı var.*  → `n08`
`n08` **Kaptan Eleni:** “Toros’tan bir kervancı bırakmış: ‘Kapıların ahdi tek ahittir.’ Anlamadım. Denizci kapıyı bilmez; kapıdan geçer, o kadar.”  → `n09`
`n09` *Pulların dizilişi Mersin’deki mağarayı hatırlatıyor: Belkıs’ın işi. Altı kapının altı ahdi var; ‘tek ahit’ ne demek?*  → `n10`
`n10` *Kule kapısında nal sesi. Sisten çıkan Kadı Nusret, atından inerken gözlüğünü siliyor; elinde kırmızı mumlu bir tebliğ var.*  → `n11`
`n11` **Kadı Nusret Efendi:** “Hukuken tebliğ, Kaptan: fener primi, üçüncü ihtar. Kefil adı yazılı olmayan fener bu gece yanarsa ‘kaçak ışık’ sayılır.”  → `n12`
`n12` **Kaptan Eleni:** “Bu gece yanacak. Yanan fenere mum yapışmaz, Kadı. Kal; kulede tanık gerekir, hukuk da tanıkla yazılır.”  → `n13`
`n13` **Kadı Nusret Efendi:** “Kalırım. Tebliğ hukuken yapılmış sayılır; tanıklık ayrı iş. Fener yanarsa… konuşuruz.”  → `n14`
`n14` **Kaptan Eleni:** “Gün batımına kaç vakit var, bakalım. Isıtırsın, soğutursun, beklersin. Lens vakit ister; bol ister.”  → `n20`

**Sahne 2 — Lens onarımı: ısıt, soğut**

`n20` *Kulenin ocak odası demirci ocağına benziyor; ağzı lensin halkasına bakıyor. Kum, kül, kireç: cam dökümünün üç harcı hazır.*  → `n21`
`n21` **Kaptan Eleni:** “Cam vakti tutar: ısıyı da, hatayı da. Hızla ısıtılır, yavaş soğutulur. Sıra karışırsa lens patlar, kulenin yarısı da gider.”  → `n22`
`n22` *Tezgâhta iki sıra boş yer bekliyor. Önce ısıtmak için ne koyacaksın?*
  - ▸ “Isıtmaya hazırım. (Simya 28; 1 Civa Rüzgârı iksiri)” *(koşul: minSkill={'alchemy': 28}, eşya `item_pot_hiz`×1)* → `n23`
  - ▸ “Henüz değil.” → `n22x`
`n22x` **Kaptan Eleni:** “Cam bekler, beklemeyi bilir. Civa Rüzgârı için üç dağ kekiği, bir bakır cevheri; simya yirmi sekizi bulunca dön.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`
`n23` *Civa Rüzgârı şişede berrak; içinde bir kıpırtı var: ısıyı rüzgâr gibi ocağın dibine taşıyacak. Sıra soğutmada.*  → `n24`
`n24` *İkinci sıra: ısı yükselince cam kendi yarasını açar; kapatacak olan Kızıl Şifa.*
  - ▸ “Soğutmaya da hazırım. (2 Kızıl Şifa iksiri)” *(koşul: eşya `item_pot_sifa`×2)* → `n25`
  - ▸ “Henüz değil.” → `n24x`
`n24x` **Kaptan Eleni:** “Soğutmasız ısı yangındır. Kızıl Şifa için iki dağ kekiği yeter; ocağa vakit ayır, iki şişeyle dön.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`
`n25` *Ocak önce kızıla, sonra beyaza dönüyor. Civa Rüzgârı ısıyı kaldırdıkça cam, bir nefes tutuyor gibi; çatlak karıncalanıyor.*  
  ↳ *etki:* − `item_pot_hiz`×1; − `item_pot_sifa`×2; görev başlar `q_ustalik_cam`  → `n26`
`n26` **Kaptan Eleni:** “Kaç vakit var elinde? Isı iyi giderse üç nefes, kötü giderse bir ömür. Konuş; susarsak süre uzar.”  → `n27`
`n27` *Ocağın uğultusu konuşmayı kolaylaştırıyor. Eleni gözünü camdan ayırmadan bekliyor. Ne söylersin?*
  - ▸ **[Merhamet]** “Kostas’tan söz et, Kaptan.” → `n28m`
  - ▸ **[Hikmet]** “Fener kimin için yanıyor?” → `n28h`
  - ▸ **[Yiğitlik]** “Gururun ocaktan sıcak; bir kere indir.” → `n28y`
  - ▸ **[Kurnazlık]** “Ücretli bir ikinci nöbetçi tut. Borç değil, iş.” → `n28k`
`n28m` **Kaptan Eleni:** “Kostas yelkeni toplardı, ben dümeni tutardım. Yelkenci uyudu, dümeni bırakamadım; nöbet de tek kaldı.”  
  ↳ *etki:* ilişki Kaptan Eleni +3  → `n29`
`n28h` **Kaptan Eleni:** “Gemiler için. Sonra düşünürsem Kostas için: fener onun nöbetiydi, ben ikinci nöbetçiydim. Öyle başlamıştı.”  
  ↳ *etki:* ilişki Kaptan Eleni +3  → `n29`
`n28y` **Kaptan Eleni:** “Güvertede kimse bana böyle konuşmaz; ocakta olur. İyi çalışıyorsun dersem şaşırma; kötü kaptan olduğumu da eklerim.”  
  ↳ *etki:* ilişki Kaptan Eleni +2  → `n29`
`n28k` **Kaptan Eleni:** “Ücretli… Parası belli, ucu belli: borca benzemiyor. Hesabı bu gece yaparım; gurur da biraz kâğıt ister.”  
  ↳ *etki:* ilişki Kaptan Eleni +2  → `n29`
`n29` *Cam beyazlıyor. Kızıl Şifa’yı çatlağın iki ucundan akıtıyorsun; cam sızlıyor, kenarlar birbirine doğru uzanıyor.*  → `n30`
`n30` **Kaptan Eleni:** “Şimdi bekle. Beklemek de iştir. Acele işleyen çabuk unutur; unutulan işi dalga hatırlatır.”  → `n31`
`n31` *Gün batmaya az var. Cam nasıl soğuyacak: sabırla mı, çabukça mı, elinle mi, yoksa yalnız bekleyerek mi?*
  - ▸ **[Hikmet]** “Gün batımına dek bekle. (Cam ağır soğur, sağlam kapanır)” → `n32h`
  - ▸ **[Kurnazlık]** “Islak keten sar, soğutmayı hızlandır. (Çıtırdar; kıl iz kalır)” → `n32k`
  - ▸ **[Yiğitlik]** “Çatlağı çıplak elle sıkıştır. (Elin yanar; cam hızla kapanır)” → `n32y`
  - ▸ **[Merhamet]** “Eleni’yle yan yana bekle; konuşma, yalnız bekle.” → `n32m`  *etki:* ilişki Kaptan Eleni +3
`n32h` *Ocağı ağır ağır sönmeye bırakıyorsun; elini çatlağa dokunmadan yaklaştırıp çekiyorsun. Gün batarken cam ilk ışığı su gibi içiyor.*  → `n33`
`n32k` *Islak ketene sarılan lens bir kez çıtırdıyor, tutuyor. Çatlak saç teli kalınlığında bir iz olarak kalıyor; ışığı bozmuyor.*  → `n33`
`n32y` *Avucun cama yapışıp yanıyor; çatlak elinin altında kapanıyor. Eleni sessizce ıslak bir bez uzatıyor.*  → `n33`
`n32m` *İkiniz de ocağa bakıyorsunuz. Gün batarken Eleni’nin omzu omzuna değiyor; çekilmiyor, siz de çekilmiyorsunuz.*  → `n33`
`n33` *Cam kapanıyor. Kenet halkası, soğudukça kendiliğinden gevşiyor.*  → `n40`

**Sahne 3 — Parça V ve kefalet**

`n40` *Halkanın içinde saç teli kalınlığında bir oluk açılıyor; oluktan deniz camı rengi, kum saati biçimli bir parça avucuna kayıyor: Parça V.*  → `n41`
`n41` *Halkanın iç yüzünde ince bir yazı: ‘Süresi yazılmayan söz, vakti yutar.’ Süre belli olmayan ahit, ahit değil; tuzaktır.*  
  ↳ *etki:* ipucu `clue_vakit_halka`  → `n42`
`n42` **Kaptan Eleni:** “Babam derdi: fener bekçisi iki şeyi bilir; ne zaman yakacağını, ne zaman söndüreceğini. Sonsuz yanan ışık gemiyi kurtarmaz, gözü kör eder.”  → `n43`
`n43` *Eleni lensin yanına çıkıyor; elleri arkasında değil, ilk kez önünde. Sesi kuleyi doldurmadan, ağırlığıyla konuşuyor.*
  ↳ *yönlendirme:* minRelationship={'npc_eleni': 30} → `n43a` | varsayılan → `n43b`
`n43a` **Kaptan Eleni:** “Tayfa, şahit ol. Vakit, verilen sözün para birimi: altın harcanır, söz harcanmaz; vakit ikisini de öder.”  → `n44`
`n43b` **Kaptan Eleni:** “Yabancı, şahit ol. Vakit, verilen sözün para birimi: altın harcanır, söz harcanmaz; vakit ikisini de öder.”  → `n44`
`n44` **Kaptan Eleni:** “Kefalet üç sözdür. Bir: rızam var, kimse zorlamadı. İki: bedelini biliyorum, kimse saklamadı.”  → `n45`
`n45` **Kaptan Eleni:** “Üç: fener, hiçbir geminin karanlıkta tek başına çapa atmadığı güne dek yanar. O gün gelince söndürürüm; ucunu ben bağlarım.”  → `n46`
`n46` **Kaptan Eleni:** “Beşinci kapının ahdi bu: ‘Vaktimi verdim; süresi bellidir, ucu açık kalmasın.’ Parça yalnız bunu duyunca uyanır.”  
  ↳ *etki:* bayrak `flag_kefalet_aydin`; ipucu-sunum `parca_uyandi`  → `n47`
`n47` *Parçanın içindeki kum dalga gibi ışıldıyor; duvara saat biçimli bir gölge düşüyor. Eleni’nin avucunda süt rengi, ince bir iz beliriyor.*  → `n48`
`n48` **Kaptan Eleni:** “Parça V senin. Vaktinden önce satma; vakit satılınca geri alınmaz.”  
  ↳ *etki:* + `item_parca_vakit`×1  → `n49`
`n49` **Kaptan Eleni:** “Kimseye borcum yok, derdim. Yalandı; borcum varmış, adı vakit. Lens işi için yüz kırk akçe: ücret bu, borç değil.”  
  ↳ *etki:* +140 akçe; ipucu-sunum `kese_aldin`  → `n50`
`n50` *Fitil tutuşuyor; lens ışığı dalgaların üstüne çiziyor. Sis ışığı yutamıyor, kırıp savuruyor. Dalgakıranın ucunda bir kandil cevap veriyor.*  
  ↳ *etki:* ipucu-sunum `fener_yandi`  → `n51`
`n51` **Kaptan Eleni:** “Fener yandı. Yirmi yıl tek başıma yaktım; ışık yalnız yanar sandım.”  → `n52`
`n52` **Kadı Nusret Efendi:** “Fener yanıyor; hukuken bir kefili olmalı. Tebliğe ‘kefil: Eleni, fener bekçisi’ yazarsam ışık kaçak sayılmaz. Yazayım mı, Kaptan?”  → `n53`
`n53` **Kaptan Eleni:** “Yaz. Mürekkeple yaz, mühürsüz. Adım kurşunla yazılacak bir şey değil.”  → `n54`
`n54` *Nusret gözlüğünü çıkarıp siliyor; cam zaten temiz. Kalem kâğıda inmeden önce bir an havada kalıyor.*  → `n55`
`n55` **Kadı Nusret Efendi:** “Koğuştaki ‘hayırsever’ satırı da hukuken doğruydu. Hukuken doğru olan her şey adil midir… Bu soruya henüz cevabım yok.”  → `n56`
`n56` *Doğuda dağ sırtlarında bir ateş zinciri uzanıyor; sonuncusu üç alev: ikisi uzun, biri kısa.*  → `n57`
`n57` **Kaptan Eleni:** “Boz Ömer’in ateşleri, sırttan sırta buraya kadar gelir: ‘Kurtlar geçidi açık tutuyor.’ Fenerler konuşur; yeter ki biri yansın.”  → `n58`
`n58` *Eleni lens halkasını sıvazlıyor; sesinde ilk kez bir ricaya benzeyen bir şey var.*
  ↳ *yönlendirme:* minRelationship={'npc_eleni': 45} → `n59a` | varsayılan → `n59b`
`n59a` **Kaptan Eleni:** “Fenerin yağını, fitilini, nöbetini üç gün benimle tutar mısın? İki kişi yakarsak vakit paylaşılır.”  
  ↳ *etki:* görev başlar `q_kefalet_aydin`  → `n60`
`n59b` **Kaptan Eleni:** “Fener nöbetini seninle tutmayı denemek isterim. Hazır olunca söylersin; kulede yer var.”  
  ↳ *etki:* görev ertelenir `q_kefalet_aydin`  → `n60`
`n60` **Kaptan Eleni:** “Uyuyanları uyandırmak için Bedesten’e gitmeliyiz.”  
  ↳ *etki:* **Perde biter** `sp_33_kiyi_feneri_lensi`

#### `dlg_sp34_ocak_geceleri` — Ocak Geceleri: Yedi Uyurlar

*Perde:* `sp_34_ocak_geceleri` · *Yer:* `node_efes` · *Başlangıç:* `n01` · *48 düğüm, 11 seçenek, 829 sözcük (≈ 5.7 dk)* · Efes’te Ocak Geceleri anması: kandil duvarı (seksen ailesiz kandil → ocak payı), Konsey meddahının ‘Uyuyan Kefiller’ masalı (M2: ‘kendi rızalarıyla… aç doyana dek’), Kerem’in çoğalan yol notları; masalın kendi çelişkisi (‘yüz bin kişi doydu’ / ‘aç doyana dek uyuyacak’ → clue_m2_orte). Dört cevap: açık çürütme / kanıtla çürütme / ailelere destek / yalandan faydalanma. Ateş başında yeşil hırkalı yolcu (Hızır izi 3: yedi çakıl, altısı dizilir; ‘yedinci kim?’). Kanca: Kerem ‘Yarın İstanbul’a gideceğimi söylemeliyim; yalnız gitmen iyi olmaz.’


**Sahne 1 — Anma gecesi: Uyuyan Kefiller**

`n01` *Efes’te Ocak Geceleri. Kandil duvarında dokuz yüz kırk bir kandil; altlarında yatak numarası, bazılarında ailelerin kömürle eklediği bir ad.*  
  ↳ *etki:* ipucu-sunum `ocak_gecesi`  → `n02`
`n02` *Duvarın yaşlı bekçisi sana bir sepet uzatıyor: ‘Ailesi gelemeyen seksen yatak var. Yakana ocak payı: kandil başına bir akçe.’*  → `n03`
`n03` *Seksen kandili tek tek yakıyorsun. Altlarında yalnız numara; ad yok, kömür yok. Seksen küçük ışık, seksen kimsesiz isim.*  
  ↳ *etki:* +80 akçe; ipucu-sunum `kese_aldin`  → `n04`
`n04` *Ayşe uzaktan Hasan’ın kandilini yakıyor. Eleni yüz seksen yedinci kandilin önünde duruyor; ağzı kıpırdamıyor, eli fitil tutar gibi sakin.*  → `n05`
`n05` **Kerem:** “Yol notu: meddah kürsüsü meşe, dört basamak, hayır üç; şal kızıl ya da bordo, kandilde ayırt edilmez. Ocak Geceleri yirmi dört yıllık.”  → `n06`
`n06` *Kürsüde meddah, arkasında Kızıl Mühür bayrağı. Ön sırada Kadı Nusret gözlüğünü siliyor; kalabalık nefesini tutuyor.*  → `n07`
`n07` *Meddah: ‘Efes’in dağında bir mağara, mağarada yedi genç; Kara Kış’ın acısını yüklenmiş, kendi rızalarıyla uyumuş.’*  → `n08`
`n08` *Meddah: ‘Onlar seçilmiştir. Onların uykusu bir lütuftur. Kıtlık bitti; ambarlar doldu; yüz bin kişi doydu.’*  → `n09`
`n09` **Kerem:** “Yol notu: ‘rıza’ dedi, ‘lütuf’ dedi. Kürsünün sol ayağı kısa; mum üç dal; saat dokuza çeyrek… elim neden titriyor, bilmiyorum.”  → `n10`
`n10` *Meddah: ‘Bu yüzden uyuyanları kimse uyandırmaz: uykuları bir ibadettir. Ve bilin ki onlar, aç doyana dek uyuyacak.’*  → `n11`
`n11` *Kalabalık nakaratı tek ağızdan tekrarlıyor: ‘Aç doyana dek.’ Nusret’in eli gözlüğünde duruyor; cam hâlâ silinmedi.*  → `n12`
`n12` *Aynı soluk iki şeyi söyledi: ‘yüz bin kişi doydu’ ve ‘aç doyana dek uyuyacak’. İkisi birlikte doğru olamaz; biri örtü.*  
  ↳ *etki:* ipucu `clue_m2_orte`; bayrak `flag_m2_dinledi`  → `n13`
`n13` **Kaptan Eleni:** “Rıza güvertede sorulur, yatakta sorulmaz. Kostas’a kimse sormadı. Doymuş yüz bin kişi, o yatağı bir gün olsun yoklamış mı?”  → `n14`
`n14` **Kerem:** “Dokuz yüz kırk bir kandil, gezgin; iki kez saydım. Meddah ‘yedi genç’ dedi: yedi.”  → `n20`

**Sahne 2 — Seçim: yalana cevap**

`n20` *Meddah son nakaratı bekletiyor; kalabalık tekrar etmeye hazır. Biri cevap vermezse bu söz yarın herkesin ağzında gerçek olacak.*  → `n21`
`n21` *Ne yaparsın?*
  - ▸ **[Yiğitlik]** “Kürsüye çık, herkesin önünde karşı çık. (Kalabalık bölünür; kâtip adını yazar)” → `n30y`
  - ▸ **[Hikmet]** “Nusret’e AHİT sütununu hatırlat; yalanı kanıtla çürüt.” *(koşul: hasClue=clue_nusret_ziyaret)* → `n30h`
  - ▸ **[Merhamet]** “Ailelerin yanına otur; yalanı değil yükü paylaş. (Yalan kalır, aileler yalnız kalmaz)” → `n30m`
  - ▸ **[Kurnazlık]** “Meddaha katılır gibi yap; kâtibin güvenini kazan. (Yalana ortak olursun)” → `n30k`
`n30y` *Kürsünün önüne çıkıyorsun. ‘Yüz bin kişi doydu dediniz. Doyduysa, kimin uykusu hâlâ sürüyor?’ Kalabalıkta bir nefes kesiliyor.*  → `n31y`
`n31y` **Kaptan Eleni:** “Güverteye çıktıysan ben de çıkarım. Yüz seksen yedinci kandil Kostas’ın: o da dinliyor.”  
  ↳ *etki:* ilişki Kaptan Eleni +3  → `n32y`
`n32y` *Kalabalık yarılıyor: bir anne kandilini göğsüne bastırıyor, bir adam sırtını dönüyor. Kürsünün arkasındaki kâtip adını deftere yazıyor.*  
  ↳ *etki:* Yiğitlik +3  → `n33y`
`n33y` **Kadı Nusret Efendi:** “Hukuken söz hakkı kürsünündür, efendim; ben yazmak istemedim. Siz tutanağa geçtiniz; ben yalnız tutanağı tutuyorum.”  
  ↳ *etki:* ilişki Kadı Nusret Efendi -3  → `n40`
`n30h` *Meddah inince Nusret’i kürsünün arkasında buluyorsun. Aklında Büyük Defter’in AHİT sütunu: en eski altı satır, hep aynı üç sözcük.*  → `n31h`
`n31h` **Kadı Nusret Efendi:** “Doğru hatırlıyorsunuz, efendim: ‘aç doyana dek’. Meddahın nakaratı o satırlardan kopya; kürsü, defterin süsü.”  → `n32h`
`n32h` *Nusret gözlüğünü siliyor. Yüz yirmi dokuzuncu kandile bakıyor; baktığını sanmıyor.*  → `n33h`
`n33h` **Kadı Nusret Efendi:** “Hukuken kürsüde yalan yok. Yalnız ‘doydu’ ile ‘uyuyacak’ aynı cümlede durmamalıydı. Bunu bana siz söylettiniz, bilin.”  
  ↳ *etki:* ilişki Kadı Nusret Efendi +3; Hikmet +3  → `n40`
`n30m` *Kürsüyü bırakıp kandil duvarına iniyorsun. Kömürle yazılmış adlar okunuyor: Hasan, Kostas, Sedef, Selma’nın babası.*  → `n31m`
`n31m` *Meddah yedi dedi; duvar dokuz yüz kırk bir kandille cevap veriyor. Her aile kendi adını yüksek sesle okuyor; kürsüye kimse bakmıyor.*  
  ↳ *etki:* Merhamet +3  → `n32m`
`n32m` *Kerem bir kandile uzanıyor, elini geri çekiyor. Altında yalnız numara; kömürsüz, adsız. Kimse sormuyor.*  
  ↳ *etki:* ilişki Kerem +3  → `n40`
`n30k` *Meddaha katılır gibi başını sallıyorsun. Kürsünün arkasındaki kâtip seni ‘seçilmişlerin ailesi’ sanıp bağış sandığını uzatıyor.*  → `n31k`
`n31k` *Sandığa bir mum bırakıyorsun; kâtip güvenip sesini alçaltıyor: ‘Metni Başkâtip gönderdi. “Aç doyana dek” kısmına kimse dokunmaz.’*  
  ↳ *etki:* Kurnazlık +3  → `n32k`
`n32k` **Kaptan Eleni:** “Yalan ucuz demirdir: tutar gibi görünür, fırtınada sürüklenir. Kâtiple işin bittiyse gel; ateş soğuyor.”  
  ↳ *etki:* ilişki Kaptan Eleni -2  → `n40`
`n40` *Anma bitiyor; kalabalık ateşin çevresine çekiliyor. Kandil duvarı sabaha dek yanık kalacak; kürsüden kalan söz herkesin kulağında.*  
  ↳ *etki:* bayrak `flag_yedi_uyur_cevap`  → `n41`

**Sahne 3 — Ateş başı: yeşil hırkalı yolcu**

`n41` *Ateşin halkası dolu; yalnız ışığın bittiği yerde bir boşluk var. Orada yeşil hırkalı bir yolcu duruyor: yine.*  → `n42`
`n42` *Hırkasının yeşili ateşte sararmıyor. Elinde tek bardak çay; buhar yukarı değil, ateşe doğru eğiliyor.*  → `n43`
`n43` **Kerem:** “Yol notu: yeşil hırka… Sivas’ta mıydı, Er Meydanı’nda mı? Yağmur vardı, hayır, yoktu. Bu adam her yolun ortasında, gezgin.”  → `n44`
`n44` *Halka yolcuya yer vermiyor; kimse itmiyor, kimse çağırmıyor. Ateş ona doğru eğiliyor.*
  - ▸ **[Merhamet]** “Yerini ona bırak; sen ayakta kal. (Soğuk; ama yer onun)” → `h_m`
  - ▸ **[Yiğitlik]** “Halkayı sık, ona geniş yer aç. (Homurtu çıkar)” → `h_y`
  - ▸ **[Hikmet]** “Yolcuya dikkatle bak.” → `h_h`
  - ▸ **[Kurnazlık]** “Yerini koru; uzaktan izle.” → `h_k`
`h_h` *Yolcu başını kaldırmıyor; ama bardaktaki çay hiç soğumuyor. Kerem’in kalemi kâğıdın üstünde asılı kalmış.*  → `n44b`
`n44b` *Halka hâlâ ona yer vermiyor. Yolcu bekliyor.*
  - ▸ **[Merhamet]** “Yerini ona bırak; sen ayakta kal. (Soğuk; ama yer onun)” → `h_m`
  - ▸ **[Yiğitlik]** “Halkayı sık, ona geniş yer aç. (Homurtu çıkar)” → `h_y`
  - ▸ **[Kurnazlık]** “Yerini koru; uzaktan izle.” → `h_k`
`h_m` *Yerini bırakıyorsun; yolcu başını kaldırmıyor, ama oturduğu taş ısınıyor. Yanında, kimsenin getirmediği bir bardak çay duruyor.*  
  ↳ *etki:* bayrak `flag_hizir_3`; Merhamet +4; ipucu-sunum `hizir_iz`  → `n50`
`h_y` *Omuzlarını açıyorsun; halka genişliyor, homurtu çıkıyor. ‘Konuk önce,’ diyorsun, sesini yükseltmeden. Halka susuyor; ona geniş yer kalıyor.*  
  ↳ *etki:* bayrak `flag_hizir_3`; Yiğitlik +4; ipucu-sunum `hizir_iz`  → `n50`
`h_k` *Yerini koruyorsun. Yolcu bir süre bekliyor; sonra halkanın dışında karanlığa karışıyor. Boş yer soğuk kalıyor.*  → `n51b`
`n50` *Yolcu yerden yedi çakıl alıyor; altısını külün kenarına yan yana diziyor. Yedincisini avucunda saklıyor, kimseye göstermiyor.*  → `n51`
`n51` *Meddah ‘yedi genç’ demişti. Çakıllar altı. Yedinci kim? Yolcu kalkıyor; arkasında altı çakıl ve bir boş yer kalıyor.*  → `n52`
`n52` **Kerem:** “Yol notu: altı çakıl. Altı. Meddah yedi demişti. Ben yazarım, gezgin; anlamak senin işin.”  → `n60`
`n51b` **Kerem:** “Yol notu: yeşil hırka kayboldu. Bir dakika önce… hayır, yarım dakika. Yoksa hiç yok muydu? Ayrıntılar kafamda çoğalıyor.”  → `n60`
`n60` *Ateş kısılırken Kerem yanına oturuyor; defteri kapalı, kalemi cebinde. Bu kez cümleleri kısa.*  → `n61`
`n61` **Kerem:** “Bu gece defterime yazacak ayrıntı bulamadım. Kısa olan doğrudur, derler; bilmem, ben kısa yazmayı hiç öğrenmedim.”
  ↳ *yönlendirme:* minRelationship={'npc_kerem': 30} → `n62a` | varsayılan → `n62b`
`n62a` **Kerem:** “Yarın İstanbul’a gideceğimi söylemeliyim. Yalnız gitmen iyi olmaz.”  
  ↳ *etki:* görev başlar `q_gonul_kerem`; **Perde biter** `sp_34_ocak_geceleri`
`n62b` **Kerem:** “Yarın İstanbul’a gideceğimi söylemeliyim. Yalnız gitmen iyi olmaz.”  
  ↳ *etki:* görev ertelenir `q_gonul_kerem`; **Perde biter** `sp_34_ocak_geceleri`

#### `dlg_sp35_deniz_ittifaki` — Deniz İttifakı: Galata Loncası

*Perde:* `sp_35_deniz_ittifaki` · *Yer:* `node_kusadasi` · *Başlangıç:* `n01` · *42 düğüm, 13 seçenek, 734 sözcük (≈ 5.1 dk)* · Kuşadası’nda sabah: Kerem önden İstanbul’a gitmiş (yol notu). Galata Loncası’nın üç kapısı, üç masa: Eleni’nin Ahi–denizci birliği (ortak sandık; ilk satır Kostas’ın yatağı — şartı bükmesi), Yorgo’nun Venedik gölge limanları (üçüncü anlatışta üç gemi batar; ciddileşince ad: Mustafa), Matteo’nun barış haritası (kefaletini yazılı koyar; ‘İcazet ruhsat değildir’ ilanı). KARAR D09: ahi_denizci (merhamet +18) / venedik (kurnazlık +18) / baris (hikmet +20). Marmara kapısı açılır; L6: Murad’ın mektubu (peçeli kadın bıraktı).


**Sahne 1 — Eleni’nin masası: Ahi–denizci birliği**

`n01` *Kuşadası’nda sabah: iskelede çıplak direkler, martı çığlığı. Kerem’in yatağı boş; masada tek satır: ‘Yol notu: Galata’da görüşürüz.’*  
  ↳ *etki:* ipucu-sunum `kusadasi`  → `n02`
`n02` *Galata Loncası İstanbul’a girişi üç kapıdan veriyor; her kapının bir sahibi var. İskelede üç masa kurulmuş: Eleni, Yorgo, Matteo.*  → `n03`
`n03` **Kaptan Eleni:** “Güverteye çıkmadan konuşma, derler; bu masa güverte sayılır. Birinci kapı benim: Ahi–denizci birliği. Ustalar tunç verir, gemiler yük taşır.”  → `n04`
`n04` **Kaptan Eleni:** “Ortak bir sandık kurulur; kimse kefilsiz demir atmaz. Zanaatta hızın yüzde on iki artar. Kâr artmaz, ama kimse yalnız kalmaz.”  → `n05`
`n05` *Eleni ‘sandık’ derken gözü uzağa kayıyor. Şartların bir ucunu elinde saklıyor gibi.*
  - ▸ **[Hikmet]** “Sandığın ilk gideri ne, Kaptan?” → `n06h`
  - ▸ **[Yiğitlik]** “Kuralı biz yazarız. Birlik sensiz de kurulur. (Eleni sertleşir)” → `n06y`
  - ▸ **[Merhamet]** “Kimse yalnız kalmasın; yeter ki sen de ‘yardım’ de.” → `n06m`
  - ▸ **[Kurnazlık]** “Şartları yazıya dök; kâğıt kimseyi bükmez.” → `n06k`
`n06h` **Kaptan Eleni:** “Kostas’ın yatağı. Evet, ortak sandıktan. Şartı kendi lehime büktüm. Bükmeyi biliyorum; yardım istemeyi öğreniyorum.”  
  ↳ *etki:* ilişki Kaptan Eleni +3  → `n10`
`n06y` **Kaptan Eleni:** “Sensiz kurulur, doğru. Ama ben içinde değilsem fener tek yanar. Güvertede kimse tek başına yelken açmaz; bunu geç öğrendim.”  
  ↳ *etki:* ilişki Kaptan Eleni +1  → `n06y2`
`n06y2` **Kaptan Eleni:** “Sandığın ilk satırı Kostas’ın yatağı. Saklamayacağım.”  → `n10`
`n06m` **Kaptan Eleni:** “Yardım. Dedim işte; bir daha söyletme, ağzım hâlâ tuz kokuyor. Sandığın ilk satırı Kostas’ın yatağı, bil.”  
  ↳ *etki:* ilişki Kaptan Eleni +3  → `n10`
`n06k` **Kaptan Eleni:** “Kâğıt bükülmez, yazan bükülür. Yine de yaz: ilk satır Kostas’ın yatak bedeli. Bunu saklamayacağım.”  
  ↳ *etki:* ilişki Kaptan Eleni +2  → `n10`

**Sahne 2 — Yorgo’nun masası: Venedik gölge limanları**

`n10` *İkinci masada Yorgo bir deniz haritasının üstüne oturmuş; ağzında kuru incir, gözünde ışıltı.*  → `n11`
`n11` **Korsan Eskisi Yorgo:** “Yârenim! Bir keresinde yedi gemiyle Kara Burun’a girdim: tek fener, sis. Üçü battı, dördü limana girdi; kimse sormadı, ben söylemedim.”  → `n12`
`n12` **Kaptan Eleni:** “Üçüncüde üç batar, dedin. Dördüncüde dört; sonunda sen kalırsın, hikâyenin dümeninde.”  → `n13`
`n13` **Korsan Eskisi Yorgo:** “Gölge limanlar: Kara Burun, Ayı Koyu. Venedik kâğıdıyla giren adını bile söylemez. Pazar kârın yüzde on iki artar; kâr için ad lazım değil.”  → `n14`
`n14` *Gölge limanda gümrük yok, kayıt yok; pazarlık rahat. Peki kayıt yoksa, kaybolanı kim sayar?*
  - ▸ **[Hikmet]** “Gölge limanda kaybolanı kim sayar, Yorgo?” → `n15h`
  - ▸ **[Yiğitlik]** “Hikâyeyi bırak. Kaç gemi gerçekten batmıştı?” → `n15y`
  - ▸ **[Kurnazlık]** “Kayıt yoksa vergi de yok; kârı kim hesaplar?” → `n15k`
`n15h` **Korsan Eskisi Yorgo:** “Kimse sayamaz. Tayfamdı Mustafa; Kara Burun’a girdi, çıkmadı. Defterde adı yok; ‘kayıp’ diye bir satır bile yok.”  → `n16`
`n15y` **Korsan Eskisi Yorgo:** “Bir tane, yârenim. Mustafa; tayfamdı, Kara Burun’dan çıkmadı. Hikâyede üç dedim, çünkü birini söyleyemiyordum.”  → `n16`
`n15k` **Korsan Eskisi Yorgo:** “Ben hesaplarım, kâr benim kalemimde. Ama hesap hesapsızı örter: Mustafa. Tayfamdı; Kara Burun’dan çıkmadı, defter de yok.”  → `n16`
`n16` *Yorgo bir an hikâyesiz kalıyor. Kuru incir ağzında durmuş; harita elinde titremiyor, yalnız sesi alçalmış.*  → `n17`
`n17` **Korsan Eskisi Yorgo:** “Bunu hikâye sanma. Pazarlık kolay, hesap ağır: gölge limanın bedeli yazılmaz, ödenir. Seçersen bunu bilerek seç.”  → `n20`

**Sahne 3 — Matteo’nun masası: barış haritası**

`n20` *Üçüncü masada Matteo defter değil, kâğıt rulosu açmış: iki limanı da kollayan, tarafsız bir rota.*  → `n21`
`n21` **Matteo Conti:** “Defterime bu rotanın adını ‘barış haritası’ yazdım; bedelini de. Zanaatta yüzde altı, pazarda yüzde altı: kimse tam kazanmaz, kimse ezilmez.”  → `n22`
`n22` *Matteo şaka yapacakken vazgeçiyor; parmakları hesap yapmayı bırakıyor.*  → `n23`
`n23` **Matteo Conti:** “Ben şunu biliyorum: haritanın her satırına kefilim. Yanlışsa bedelini ben öderim; yazılı, imzalı.”  → `n24`
`n24` *Masada bir lonca ilanı açık: Ahi Baba’nın Rıfat’a cevabı. Altı çizili tek satır: ‘İcazet ruhsat değildir.’*  → `n25`
`n25` **Matteo Conti:** “Ahiler Konsey’den ruhsat dilemiyor, yoldaş; kendi icazetini taşıyor. Hangisini seçersen seç, bu satırı unutma: yarın pazarlık ondan çıkar.”  → `n26`
`n26` *Matteo kefaletini masaya koyuyor; hak etmediğini düşündüğü bir ağırlık bu. Ne söylersin?*
  - ▸ **[Merhamet]** “Kefaletini ciddiye alıyorum. Hak edip etmediğini sonra konuşuruz.” → `n27m`
  - ▸ **[Hikmet]** “Rotanın en zayıf yeri neresi? Önce onu yaz.” → `n27h`
  - ▸ **[Yiğitlik]** “Yarım kazanç, yarım yük mü? Bana tam yük ver.” → `n27y`
`n27m` **Matteo Conti:** “Hak etmediğimi düşünürüm, yoldaş; ama ağırlığı reddetmem. Defterime ‘ciddiye alındı’ yazıyorum. İlk kez.”  
  ↳ *etki:* ilişki Matteo Conti +3  → `n30`
`n27h` **Matteo Conti:** “En zayıf yer benim: kefilim, yanılabilirim. Defterin ilk satırına ‘yanılabilirim’ yazdım; dürüst olmak istedim.”  
  ↳ *etki:* ilişki Matteo Conti +2  → `n30`
`n27y` **Matteo Conti:** “Yarım kazanç yarım borçtur; yarım borç bile yazılır. Tam yük istersen Eleni’nin masasına bak: orada ağırlık bol.”  → `n30`
`n30` *Üç masa, üç kapı. Galata Loncası’nın girişi kalıcı açılır; seçtiğin ittifak her pazarlıkta seninle gelir. Hangisini seçersin?*
  - ▸ **[Merhamet]** “Ahi–denizci birliği. (Zanaat hızı +%12; pazar kârı artmaz)” → `n31a`  *etki:* bayrak `flag_galata_ahi_denizci`; Merhamet +18
  - ▸ **[Kurnazlık]** “Venedik gölge limanları. (Pazar kârı +%12; bedeller deftere geçmez)” → `n31v`  *etki:* bayrak `flag_galata_venedik`; Kurnazlık +18
  - ▸ **[Hikmet]** “Barış haritası. (Zanaat +%6, pazar +%6; kimse tam memnun olmaz)” → `n31b`  *etki:* bayrak `flag_galata_baris`; Hikmet +20
`n31a` **Kaptan Eleni:** “Ortak sandık açıldı. İlk satır Kostas’ın yatağı. ‘Kimseye borcum yok’ demeyi bıraktım; ‘bize borcum var’ demeyi öğreniyorum.”  → `n32a`
`n32a` **Korsan Eskisi Yorgo:** “Gölge limanlar bekler, yârenim; liman sabırlıdır. Hikâye daha da.”  → `n40`
`n31v` **Korsan Eskisi Yorgo:** “Bir keresinde… yok, bu kez hikâye yok: Kara Burun açık, kâğıt Venedik’ten. İlk gemiyi ben yürütürüm; adını söyleme, yazma.”  → `n32v`
`n32v` **Kaptan Eleni:** “Gölge limanda bir gemi kaybolursa, adını fenerde ben yazarım, Yorgo. Kimse numarasız batmaz.”  → `n40`
`n31b` **Matteo Conti:** “Ben şunu biliyorum: bu güveni hak etmediğimi düşünüyorum. Yine de imzamı atıyorum; yanılırsam bedelini yazılı öderim.”  → `n32b`
`n32b` **Kaptan Eleni:** “Haritaya yelken açmam; ama rotaya bakarım. Kefil dediğin dümen gibidir: yanlış çevirirsen hepimiz batarız.”  → `n40`
`n40` *Galata Loncası’nın kâtibi giriş payını sayıyor: üç yüz akçe. Marmara kıyısı, İznik, Gebze, Bursa: yollar açılıyor.*  
  ↳ *etki:* +300 akçe; açılır `node_istanbul`; açılır `node_iznik`; açılır `node_gebze_hani`; açılır `node_bursa`; ipucu-sunum `kese_aldin`  → `n41`
`n41` **Kaptan Eleni:** “Bir şey daha var. Peçeli bir kadın bıraktı; adını vermedi, kemençe kutusu taşıyordu. Mühür kekik mumu.”  → `n42`
`n42` *Zarfın kapağında kekik kokulu mum; içinde tek yaprak kâğıt, acele etmeden yazılmış bir mektup.*  → `n43`
`n43` ✉ **Murad (mektup):** _Evlat. Bunu yazmak kolay değil… İstanbul’a varınca Bedesten’e git._  → `n44`
`n44` ✉ **Murad (mektup):** _Bedesten’de Emine var. Kimseye güvenme; ama Emine’nin tezgâhında bekle. — M._  
  ↳ *etki:* ipucu-sunum `mektup_l6`; **Perde biter** `sp_35_deniz_ittifaki`

