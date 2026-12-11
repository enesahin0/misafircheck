# Kısım 1 — Zemheri · ana diyaloglar

> **Bu dosya üretilmiştir** (`calc/sd_dlg_k1.py` → `build_dialogue.py ana`); düzenlemek için kaynak betiği düzenleyin. Taslak metindir **[Ö]**: oyun içinde oynanmadı, okuma testi yapılmadı.
> Düğüm kimlikleri (`n12`), seçenek etiketleri (**[Ton]**), koşullar ve etkiler (bayrak, ipucu, eşya, ilişki, özellik) veri paketindeki `dialogues_ana.json` ile birebirdir.
> Anlatıcı satırları *italik*, konuşmalar “tırnak içinde”, mektup ✉ ile gösterilir. 4 diyalog · 183 düğüm · 2676 sözcük (tüm dallar dahil).

#### `dlg_sp04_anahtari_kendin_dov` — Anahtarı Kendin Döv

*Perde:* `sp_04_anahtari_kendin_dov` · *Yer:* `node_sivas` · *Başlangıç:* `n01` · *39 düğüm, 16 seçenek, 510 sözcük (≈ 3.5 dk)* · Zanaat sınavı: demircilik ≥ 8 ve 2 demir külçe (tüketilir); eksikse bekletir. Kalite = kilidin sessizliği; taklit tohumu (fs_dursun_taklit); düğün böreği teklifi.


**Sahne 1 — Dursun’un ocağı**

`n01` *Demirciler Sokağı’nın dibinde tek ocak sabahtan beri yanıyor. Çekiç üç kez iner, bir kez bekler; sonra yine üç.*  
  ↳ *etki:* ipucu-sunum `ocak_ritmi`  → `n02`
`n02` *Duvarda içinde ince bir çan teli olan deneme kilidi asılı. Dursun çekici bırakır, elini örse koyar; konuşmadan önce örsü dinler.*  → `n03`
`n03` **Demirci Dursun Usta:** “Örs yalan söylemez. Dövenin eli söyler. Senin elin ne diyecek?”
  - ▸ **[Hikmet]** “Defne gönderdi. Bir anahtar dövmem gerek, Usta.” → `n04a`
  - ▸ **[Yiğitlik]** “Anahtarı dövmeye geldim. Örsü göster; gerisi bende.” → `n04b`
  - ▸ **[Merhamet]** “Önce biraz ısınayım. Ocağın sıcağı iyi geldi.” → `n04c`
`n04a` **Demirci Dursun Usta:** “Defne kekik gönderir; insan göndermez. Demek iş kekikten büyük. Tak.”  → `n05`
`n04b` **Demirci Dursun Usta:** “Gerisi sende demek. Gerisi çoğu zaman kül çıkar. Tak.”  → `n05`
`n04c` **Demirci Dursun Usta:** “Isın. Ocak kimseyi geri çevirmez; yalnız yalan söyleyeni sevmez.”  → `n05`
`n05` **Demirci Dursun Usta:** “Kural bir: yardım etmem, gösteririm. Kural iki: yanlışını saklama; örs saklamaz.”  → `n06`

**Sahne 2 — Anahtarın dövülmesi**

`n06` *Dursun iki demir parçasını ocağa sürer. Körük soluyor; demir kızıldan sarıya, sarıdan beyaza yakın bir renge geçiyor.*  → `n07`
`n07` **Demirci Dursun Usta:** “Sarı değil, beyaz değil: ikisinin arası. Kıvılcım yağmur gibi atarsa vakit geçmiştir.”  → `n08`
`n08` *Tak. Tak. Tak. İki parça tek parça olur; arada ne dikiş kalır ne iz.*  
  ↳ *etki:* ipucu-sunum `sicak_lehim`  → `n09`
`n09` **Demirci Dursun Usta:** “Sıcak lehim bu. Soru?”
  - ▸ **[Hikmet]** “Dikiş görünmüyor. Tuttuğunu nereden bilirim?” *(bir kez)* → `n10a`
  - ▸ **[Hikmet]** “Bir anahtardan bir tane daha çıkar mı?” *(bir kez)* → `n10b`
  - ▸ **[Merhamet]** “Murad Usta’yı tanır mıydın?” *(bir kez)* → `n10c`
  - ▸ **[Yiğitlik]** “Yeter. Külçeler hazır; ben döveceğim.” → `n11`
`n10a` **Demirci Dursun Usta:** “Kilit söyler. İyi anahtar kilidi konuşturmaz; kötüsü çan çaldırır.”  → `n09`
`n10b` **Demirci Dursun Usta:** “Çıkar. Kalıp alırsın, aynısını dökersin.”  → `n10b2`
`n10b2` *Elini örse koyar. Bir süre konuşmaz; çekicin sapındaki silik damgayı baş parmağıyla örter.*  → `n10b3`
`n10b3` **Demirci Dursun Usta:** “Dövdüğüm yalan söylemez, çırak. Döktüğüm söyler. Örs bunu bilir.”  → `n09`
`n10c` **Demirci Dursun Usta:** “Tanırdım. Dövdüğünü söylemezdi, söylediğini dövmezdi. Tak.”  → `n09`
`n11` **Demirci Dursun Usta:** “İki külçe. Bir ocak. Sekizinci basamakta bir el. Hangisi eksikse ocak boşa yanar.”
  - ▸ “Hazırım. (2 demir külçe; demircilik 8)” *(koşul: eşya `item_demir_kulce`×2, minSkill={'smithing': 8})* → `n12`
  - ▸ “Önce külçe ve el hazırlayayım.” → `n11x`
`n11x` **Demirci Dursun Usta:** “Külçe Sivas’ta bol; el ocak başında olgunlaşır. Hazır olunca gel. Ocak beklemeyi bilir.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`
`n12` *İki külçeyi ocağa verirsin. Körüğü Dursun çekmez; yalnız yanında durur ve izler.*  
  ↳ *etki:* − `item_demir_kulce`×2; ipucu-sunum `ocak_kor`  → `n13`
`n13` **Demirci Dursun Usta:** “Rengi bekle.”
  - ▸ **[Hikmet]** “Rengi bekliyorum.” → `n14a`
  - ▸ **[Yiğitlik]** “Vakit kaybı. Körüğü zorlarım.” → `n14b`
`n14a` *Demir, sarıdan beyaza bir soluk kala bakışını tutar gibi parlar. Çekici o an indirirsin.*  
  ↳ *etki:* Hikmet +3  → `n15`
`n14b` *Körüğü zorlarsın; kıvılcım yağmur gibi fışkırır, demir köpürür. Dursun yüzünü bile çevirmez.*  → `n14b2`
`n14b2` **Demirci Dursun Usta:** “Yanlış. Saklama; örs saklamaz. Yeniden.”  → `n14b3`
`n14b3` *Yeniden ısıtırsın. Bu kez rengi beklersin; demir sarıdan beyaza bir soluk kala parlar.*  
  ↳ *etki:* Yiğitlik +3  → `n15`
`n15` *Çekiç üç kez iner, bir kez bekler. Dursun’un ritmi elinde kendiliğinden bulunur; iki parça tek parça olur.*  → `n16`
`n16` *Dişleri törpülersin. Dursun tek söz etmeden deneme kilidini önüne çeker.*  → `n17`
`n17` *Anahtarı çevirirsin. Kilit sessiz döner; içindeki çan teli bir kez bile titremez.*  
  ↳ *etki:* ipucu-sunum `kilit_sessiz`; + `item_kapi_anahtari_demir`×1; bayrak `flag_anahtar_hazir`  → `n18`
`n18` **Demirci Dursun Usta:** “Sessiz. Tak. Anahtarı bu sefer sen döndün; kapıyı da sen açacaksın.”  → `n19`
`n19` **Demirci Dursun Usta:** “Ocak sıcakken kırk nal çivisi çek. Han için sipariş; hakkı yetmiş akçe.”  → `n20`
`n20` *Çivileri çekersin. Dursun saymaz; ocak sayar. Yetmiş akçe avucuna düşer, üstünde kömür tozu.*  
  ↳ *etki:* +70 akçe  → `n21`

**Sahne 3 — Düğün hazırlığı**

`n21` *Ocağın öte yanında kesilmiş bir gelinlik kumaşı, dizilmiş yeni bakır tepsiler var. Düğün telaşı kapıdan içeri sızmış.*  → `n22`
`n22` **Demirci Dursun Usta:** “Kızım Nazlı’nın düğünü ocakla aynı aya düştü. Ocağı bırakamam; düğünü de. Tak.”  → `n23`
`n23` **Demirci Dursun Usta:** “Börek isterim: iki tane, sıcak, Sivas usulü. Düğün sofrası eksik kalmasın.”
  - ▸ **[Merhamet]** “Getiririm Usta. (Görev: 2 sıcak Sivas böreği)” → `n24a`  *etki:* görev başlar `sq_dugun_hazirligi`
  - ▸ **[Kurnazlık]** “Börek ucuz değil. Karşılığında ne var?” → `n24b`
  - ▸ “Şimdi değil, Usta.” → `n24c`  *etki:* görev ertelenir `sq_dugun_hazirligi`
`n24a` **Demirci Dursun Usta:** “Fırından kapıya, sıcak sıcak. Soğuk börek düğün bozar.”  → `n25`
`n24b` **Demirci Dursun Usta:** “Düğün sofrasında başköşe. Gerisini örs tartar; eksik tartmaz.”  → `n24b2`
`n24b2` **Demirci Dursun Usta:** “Getirir misin?”
  - ▸ “Getiririm. (Görev: 2 sıcak Sivas böreği)” → `n24a`  *etki:* görev başlar `sq_dugun_hazirligi`
  - ▸ “Düşüneyim.” → `n24c`  *etki:* görev ertelenir `sq_dugun_hazirligi`
`n24c` **Demirci Dursun Usta:** “Düğün bekler, börek beklemez. Ne zaman gelirsen kapı açık. Tak.”  → `n25`
`n25` **Demirci Dursun Usta:** “Anahtar birinci çekiç. İkincisini sandığın başında konuşuruz; sandığa birlikte gideceğiz.”  
  ↳ *etki:* görev başlar `q_ustalik_demir`  → `n26`
`n26` *Anahtar heybende; sıcaklığı hâlâ avucunda. Dışarıda Sivas’ın kar kokusu, içeride demir. Galeri artık seni çağırıyor.*  
  ↳ *etki:* **Perde biter** `sp_04_anahtari_kendin_dov`

#### `dlg_sp05_demir_sandik` — Bozkır Kurdu ve Demir Sandık

*Perde:* `sp_05_demir_sandik` · *Yer:* `node_gokcepinar` · *Başlangıç:* `n01` · *40 düğüm, 12 seçenek, 591 sözcük (≈ 4.1 dk)* · Karar D03 (börek / dövüş / kekik kokusu); 6 demir cevheri kılıca dönüşür, anahtar tüketilir; Parça I uykuda; kanca: Hagop’un avucu kadar oyuk.


**Sahne 1 — Galeri girişi**

`n01` *Gökçepınar’ın eski galerisi kar altında. Girişteki çam gövdesinde taze pençe izi var: üç çizgi, ortadaki derin.*  
  ↳ *etki:* ipucu-sunum `pence_izi`
  ↳ *yönlendirme:* bayrak `flag_anahtar_hazir` → `n02` | varsayılan → `n01x`
`n01x` **Defne:** “Anahtarsız sandığa varmak sandığa küsmektir. Dursun Usta’nın örsüne dön; kekik de seni orada bekler.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`
`n02` *Defne bir demet kekiği parmaklarının arasında ezer. Dursun omzundaki körüğü karın üstüne indirir; ikisi de izden gözünü ayırmaz.*  → `n03`
`n03` **Demirci Dursun Usta:** “Kurt pençesi, ama fazla düzgün. Kurt böyle çizmez; biri çizmiş. Tak.”  → `n04`
`n04` **Defne:** “Bozkır Kurtları’nın işareti. Geçeni saymak için bırakırlar. Bu yamaçta herkes sayılır.”
  - ▸ **[Hikmet]** “Sayılmak istemem. Kim bu Kurtlar?” *(bir kez)* → `n05a`
  - ▸ **[Yiğitlik]** “Sayılırsak sayılalım; sandık bizim.” → `n05b`
  - ▸ **[Merhamet]** “Önce şu körüğü kuralım; eller üşüyor.” → `n06`
`n05a` **Defne:** “Kim olduklarını bilmem. Kekiğe saygı duyduklarını bilirim. Ötesini dağ söylesin.”  → `n04`
`n05b` **Demirci Dursun Usta:** “Sandık kimsenin değil. Anahtar senin; örs bunu bilir.”  → `n06`
`n06` **Demirci Dursun Usta:** “Sandık demir, kurt demirden korkmaz; kılıçtan korkar. Altı cevher getirdin mi?”
  - ▸ “Getirdim. (6 demir cevheri)” *(koşul: eşya `item_demir_cevheri`×6)* → `n07`
  - ▸ “Henüz değil.” → `n06x`
`n06x` **Demirci Dursun Usta:** “Cevher Sivas’ta bol. Altısını getir; kılıcı yolda dökeriz. Sandık beklemeyi bilir.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`
`n07` *Altı cevheri körüğün kıvına dökersin. Dursun çekici alır; Defne kar üstüne kekik serer. Güneş bir karış yürür.*  
  ↳ *etki:* − `item_demir_cevheri`×6; ipucu-sunum `korek_dokum`  → `n08`
`n08` **Demirci Dursun Usta:** “Kılıç senin. Kullanmazsan kınında paslanmaz. Tak.”  
  ↳ *etki:* + `item_demir_kilic`×1  → `n09`
`n09` *İki fener galeriye girer. Dursun körüğün başında kalır, Defne kekik torbasının yanında; son yirmi adımı yalnız yürürsün.*  → `n10`

**Sahne 2 — Kurt karşılaşması**

`n10` *Üçüncü kirişin altında demir sandık duruyor. Üstünde bozkır kurdu: kış tüyü, bakır gözler, kıpırdamayan kuyruk.*  → `n11`
`n11` *Kurt hırlamaz. Başını sandığa dayamış, yalnız burnu havada; seni ölçüyor. Aranızda üç adım var.*  → `n12`
`n12` *Elin heybene mi, kabzaya mı, kapağa mı gidiyor?*
  - ▸ **[Merhamet]** “Sıcak böreği kurda uzat. (1 sıcak Sivas böreği)” *(koşul: eşya `item_sivas_boregi`×1)* → `n13a`  *etki:* − `item_sivas_boregi`×1; bayrak `flag_kurt_borek`; Merhamet +8
  - ▸ **[Yiğitlik]** “Kılıcı çek; kurdu sandığın başından kaldır.” → `n13b`  *etki:* bayrak `flag_kurt_dovus`; Yiğitlik +8; ipucu-sunum `kurt_dovus`
  - ▸ **[Hikmet]** “Pusula kapağını kurda göster.” *(koşul: hasClue=clue_kekik_murekkep)* → `n13c`  *etki:* bayrak `flag_kurt_koku`; Hikmet +8
`n13a` *Böreği avucunda açıp uzatırsın. Kurt önce kokuyu tartar, sonra böreği, sonra seni; ağzının kenarıyla usulca alır.*  → `n13a2`
`n13a2` *Heybedeki kapak kıpırdar; kurt burnunu oraya çevirir, uzun uzun koklar. Kekik. Kuyruğu bir kez yere değer.*  → `n13a3`
`n13a3` *Kurt sandıktan iner, galerinin girişine yatar. Nöbeti bırakmış değil; yalnız yerini değiştirmiş.*  
  ↳ *etki:* ipucu `clue_kurt_koku`  → `n14`
`n13b` *Kılıcı çekersin. Kurt hırlamadan sıçrar; ilk darbede yalnız gölgesini bulursun. Galeri tonozu iki ses arasında inler.*  → `n13b2`
`n13b2` *İkinci darbe işini görür. Kurt sandığın dibine çöker; son nefesini heybendeki kapağa doğru verir.*  → `n13b3`
`n13b3` **Defne:** “Hırlamadı. Hırlayan kurt tehdit eder; susan kurt bekler. Bu, sana değil, heybendeki kapağa bakıyordu.”  → `n13b4`
`n13b4` *Tüyünde kekik kokusu var. Yalnız şimdi, ölmüş bir hayvanın yanında fark edersin. Dursun hiçbir şey demez.*  
  ↳ *etki:* ipucu `clue_kurt_koku`  → `n14`
`n13c` *Pirinç kapağı fenerin ışığına tutarsın. Kekik mürekkebinin kokusu galeriye yayılır; kurdun kulakları ileri döner.*  → `n13c2`
`n13c2` *Kurt sandıktan iner. Burnunu kapağa bir kez, uzun uzun dayar; sonra yan çekilir, yol verir. Kuyruğu yere sessizce değer.*  → `n13c3`
`n13c3` **Defne:** “Kurt kekiği tanıdı. Kekiğin kimin elinden çıktığını da tanır; ben yalnız bunu bilirim.”  
  ↳ *etki:* ipucu `clue_kurt_koku`  → `n14`

**Sahne 3 — Demir sandık**

`n14` *Dursun ve Defne fenerlerle yanına gelir. Dursun sandığın pasına elini koyar, sonra çekilir.*  → `n15`
`n15` **Demirci Dursun Usta:** “Anahtar senin. Yalan söyleyen kilit tutmaz; kilit sessiz dönerse anahtar doğrudur.”  → `n16`
`n16` *Anahtarı sokarsın. Kilit sessiz döner; pas kırılmaz, demir ses vermez. Anahtar avucunda bir kez soğur.*  
  ↳ *etki:* − `item_kapi_anahtari_demir`×1; ipucu-sunum `kilit_sessiz`  → `n17`
`n17` **Demirci Dursun Usta:** “Sessiz. Tak.”  → `n18`
`n18` *Kapak kalkar. İçinde yağlı bezle sarılı bir taş, kekik yeşili mumla mühürlü bir ferman tomarı, bir kese ve bir bez parçası var.*  → `n19`
`n19` *Bezin üstünde Murad’ın tek satırı: ‘Fermanı sakla. İkinci mektup Hagop’tadır; ocak gecesi verir.’ Keseden yüz altmış beş akçe çıkar.*  
  ↳ *etki:* +165 akçe  → `n20`
`n20` *Parça avucuna sığar: gri bir taş, bir kenarı kırık. Soğuk; ağırlığı taşın ağırlığı değil, bir sözün ağırlığı gibi.*  
  ↳ *etki:* + `item_parca_soz`×1; ipucu-sunum `parca_uykuda`  → `n21`
`n21` **Defne:** “Uyuyor. Kök gibi: kışın ölü görünür, içi yaşar. Ama bahar bir elden gelir.”  → `n22`
`n22` *Taşın yüzünde yaşam çizgisine kadar işlenmiş bir avuç oyuğu var. Ölçüsü, tezgâhta bardağı çeviren o geniş, nasırlı avucun ölçüsü: Hagop’un.*  → `n23`
`n23` **Demirci Dursun Usta:** “Menteşe çürük. Onu yenilemek sekizin üstü iş; elin yükselince gelirsin. Örs bekler.”  → `n24`
`n24` **Defne:** “Soru biriktirmişsin; görüyorum. Birini sor. Ötekini sonraya bırak.”
  - ▸ **[Hikmet]** “Kurt kekiği nereden tanıyor?” *(bir kez)* → `n25a`
  - ▸ **[Merhamet]** “Dursun Usta, kurdu görünce korktun mu?” *(bir kez)* → `n25b`
  - ▸ **[Kurnazlık]** “Fermanı kim okuyabilir, Defne?” *(bir kez)* → `n25c`
  - ▸ “Hagop’a dönelim.” → `n26`
`n25a` **Defne:** “Kekik dağda herkesin. Kimin elinden çıktığını bilen bilir; ben yarısını bilirim.”  → `n24`
`n25b` **Demirci Dursun Usta:** “Korkarım. Kurt da korkar. Örs ikimizi de bilir.”  → `n24`
`n25c` **Defne:** “Mühür Ahilerin; mum kekikten. Ankara’da okunur, Sivas’ta saklanır.”  → `n24`
`n26` *Galeriden çıkarken kar dinmiş. Haritada Divriği ve Kangal Hanı yolları kardan açılır; pusula bir an Sultan Hanı’na dönüp sabitlenir.*  
  ↳ *etki:* açılır `node_divrigi`; açılır `node_kangal_hani`; **Perde biter** `sp_05_demir_sandik`

#### `dlg_sp06_kapi_tasi` — Kapı Taşı

*Perde:* `sp_06_kapi_tasi` · *Yer:* `node_sultan_hani` · *Başlangıç:* `n01` · *54 düğüm, 21 seçenek, 810 sözcük (≈ 5.6 dk)* · Tanık kipi: Mahmut’un suskunluğu usulden vicdana ilk kayma; ‘kapı’ sözcüğü ilk kez açıkça; altı kapı sözü yarım; Çatlak Mühür Yüzüğü (ALTIN KERVAN); kanca: ‘önce bana inan’.


**Sahne 1 — Mahzende kazı**

`n01` *Gece yarısı Sultan Hanı’nın zemini içeriden vuruluyor: kazma, bir sessizlik, yine kazma. Ocak közde; semaverdeki çay unutulmuş.*  
  ↳ *etki:* ipucu-sunum `kazi_sesi`  → `n02`
`n02` *Heybedeki Parça bir an ısınır gibi olur, sonra vazgeçer. Ağırlığı yer değiştirmiş; seni mahzene doğru çekiyor.*  → `n03`
`n03` **Hagop:** “Çay soğuyor, evlat. Aşağıda Heyet kazıyor, yukarıda ben bardak siliyorum. İkimiz de birinin sabrının bitmesini bekliyoruz.”
  - ▸ **[Hikmet]** “Ne arıyorlar, Hagop Usta?” → `n04a`
  - ▸ **[Kurnazlık]** “Kazmaya izin veren sen miydin?” → `n04b`
  - ▸ **[Merhamet]** “Elin titriyor. Bardakları ben silerim.” → `n04c`
`n04a` **Hagop:** “Ne aradıklarını sorma. Neyi bulamamalarını iste. Ben ikincisini üç yıldır yapıyorum.”  → `n05`
`n04b` **Hagop:** “Heyet izin istemez, bildirir. Ben de çay doldurdum; bedeli bu. Bedelsiz kapı yoktur.”  → `n05`
`n04c` **Hagop:** “Titremiyor, bekliyor. Titreyen el bardak düşürür; bekleyen el düşürmez. Ver şu bezi.”  
  ↳ *etki:* ilişki Hagop +2  → `n05`
`n05` **Hagop:** “Terleyen işçi soru sormaz. Şu tepsiyi aşağı götür; hakkını da yazarım.”  → `n06`
`n06` *Çay tepsisiyle üst mahzene inersin. Fener ışığında iki işçi toprak taşıyor; kırmızı mumun yanında Mahmut defterine eğilmiş.*  → `n07`
`n07` **Mahmut:** “Yolcu. Gecenin bu saatinde mahzende ne arıyorsunuz? Usulen soruyorum, yalnızca usulen.”
  - ▸ **[Hikmet]** “Çay getirdim. Siz neyin sondajını yapıyorsunuz?” → `n08a`
  - ▸ **[Kurnazlık]** “Çay getirdim. Kazı izni kimin imzasını taşıyor?” → `n08b`
  - ▸ **[Merhamet]** “Çay getirdim; gece uzun, eliniz üşümüştür.” → `n08c`
`n08a` **Mahmut:** “Zemin çökmesi ihbarı. İhbar eden adına saklıdır; usulen.”  → `n09`
`n08b` **Mahmut:** “İmza kırmızı mühürlüdür. Kimin elinden çıktığını okuyan bilir; ben yalnızca okurum.”  → `n09`
`n08c` **Mahmut:** “Teşekkür ederim. Çay kayda geçmez, usulen; ama sıcaktır.”  
  ↳ *etki:* ilişki Mahmut +2  → `n09`
`n09` *Mahmut kırmızı mumun kokusundan hoşlanmaz gibi burnunu çeker; yine de gözünü ondan ayırmaz. Tepsiyi bırakıp merdivene dönersin.*  → `n10`

**Sahne 2 — Kapı Taşı**

`n10` *Üstte Hagop merdivenin başında bekliyor. Parmağını dudağına götürür, ocağın yan taşını bir pervaz gibi kaldırır.*  → `n11`
`n11` *Dar bir merdiven aşağı iner. Kazma sesi tavandan toz gibi dökülür; ocağın sıcağı üstünüzde, bir kalp gibi atar.*  → `n12`
`n12` *Kapı Taşı ocağın tam altında: kara, düz, insan boyu. Yüzünde altı çentik, hepsi aynı hizada.*  → `n12b`
`n12b` *Ortada yarım bırakılmış bir yuva var; içinde süt rengi, soluk bir film. Parçanın kırık kenarının ters kalıbı gibi.*  → `n13`
`n13` **Hagop:** “Üç yıldır bu taşa bakıyorum, evlat. Adını yüksek sesle hiç söylemedim. Kapı. İşte, söyledim.”  → `n14`
`n14` *Heybedeki Parça kırık kenarıyla yuvaya yönelir gibi titrer. Dokunmazsın; Hagop da dokunmaz.*  → `n15`
`n15` **Hagop:** “Altı kapı var. Altısının da eşiği bir taşa, bir sandığa, bir kilide dayanır. Ben yalnız birinin eşiğini bekliyorum.”  → `n16`
`n16` **Hagop:** “Yuvanın bir aynası da yukarıda, ocağın dibinde. Han bu taşın üstüne kuruldu; taş çıkarsa ocak çöker, kapı açılır.”
  - ▸ **[Hikmet]** “Kapı açılırsa ne olur?” *(bir kez)* → `n17a`
  - ▸ **[Kurnazlık]** “Heyet neden bu taşı istiyor?” *(bir kez)* → `n17b`
  - ▸ “Sözünü söyle, Hagop Usta. Eskiler kapıları nasıl sayardı?” → `n18`
`n17a` **Hagop:** “Bilmem, evlat; bilen kimse dönmedi. Ama bir kapı açılırsa öbürleri de çağırılır.”  → `n16`
`n17b` **Hagop:** “Heyet emir okur, emri yazan taşı ister. Yazanın adını yüksek sesle söylemem.”  → `n16`
`n18` **Hagop:** “Eskiler sayardı: ‘Söz verdim; sözümün ağırlığı omzumda. Emeğimi koydum; elimin işi tanığımdır.’”  → `n19`
`n19` **Hagop:** “‘Kimse zorlamadı; dilediğim için dedim.’ Gerisini… saymam. Çay bardağını bir daha çevirir.”  
  ↳ *etki:* ipucu `clue_alti_kapi_sozu`  → `n20`
`n20` *Hagop çay bardağını çevirir; cevabı geciktirir. Yalan söylemez, sadece geciktirir.*
  - ▸ **[Hikmet]** “Hatırlamıyor musun, söylemiyor musun?” → `n21a`
  - ▸ **[Merhamet]** “Şimdilik bu kadar yeter, Hagop Usta.” → `n21b`
  - ▸ **[Kurnazlık]** “Gerisini söylemezsen başkasından öğrenirim.” → `n21c`
`n21a` **Hagop:** “Söylemiyorum. Bedeli ağır; payı senin değil, benim.”  → `n22`
`n21b` **Hagop:** “Sağ ol, evlat. Sabır bedava gelmiyor ama senden alırım.”  
  ↳ *etki:* ilişki Hagop +3  → `n22`
`n21c` **Hagop:** “Öğrenirsin; yalnız başkasından öğrenmek ucuza gelir, ucuz bilgi pahalıya patlar.”  → `n22`

**Sahne 3 — Çatlak yüzük ve Sedef**

`n22` *Yukarı çıkarsınız; kazma sesi kesilmiş. Son kova boşaltılır, toprağın içinden bakır bir halka yuvarlanıp ayağının dibinde durur.*  → `n23`
`n23` *Eğilip alırsın: çatlak bir mühür yüzüğü. İç yüzünde silik harfler: ALTIN KERVAN. Hagop adı duyunca elindeki bardak bir an durur.*  → `n23b`
`n23b` *Kimse bir şey sormaz. Hagop da söylemez; yalnız çayı çevirir.*  → `n24`
`n24` **Mahmut:** “Yolcu, elinizdeki eşya usulen kayıt altına alınır. Yüzüğü bana veriniz.”
  - ▸ **[Kurnazlık]** “Kayıtta olmayan şey usulen yoktur, efendi. Yüzük benim.” → `n25a`
  - ▸ **[Hikmet]** “Tutanağa ‘han mahzeninden’ yazın; sahibine ulaştıracağım.” → `n25b`
  - ▸ **[Merhamet]** “Önce şu kadına bakın efendi; yüzük bekler.” → `n25c`
`n25a` **Mahmut:** “…Kendi kuralımı bana karşı kullandınız. Kayıtta yok; usulen yok. Alınız, yolcu.”  
  ↳ *etki:* + `item_catlak_muhur_yuzugu`×1  → `n26`
`n25b` **Mahmut:** “Usulen yazılır: ‘bulundu, teslim edildi’. İmza şurada. Yarın sabah defterime işlenir.”  
  ↳ *etki:* + `item_catlak_muhur_yuzugu`×1  → `n26`
`n25c` **Mahmut:** “Hangi kadın? …Ha, evet. Yüzüğü alın, yolcu; usulen sonra yazarız.”  
  ↳ *etki:* + `item_catlak_muhur_yuzugu`×1  → `n26`
`n26` *Ocağın başında yün şalına sarınmış bir kadın oturuyor. Mahmut’a bakıyor; konuşmuyor. Beklemesi, konuşmasından yüksek sesli.*  → `n27`
`n27` **Hatice:** “Sedef bu sabah da uyuyordu. Ben gene şalımı kalınlaştırdım.”  → `n28`
`n28` **Mahmut:** “Hanımefendi… usulen… aile kefilliği kayıtlarda… kayıtta…”  → `n29`
`n29` *Mahmut’un ağzı açık kalır. Kırmızı muma bakar; mum ona bir şey söylemez. Defterini kapatır.*  → `n30`
`n30` **Mahmut:** “Bu benim kararım değil. Yarın… usulen bakılır. Kış sert, hanımefendi. Ocağa yakın oturun.”
  - ▸ **[Kurnazlık]** “Efendi, yarın bakılacağını tutanağa yazar mısınız?” → `n31a`
  - ▸ **[Merhamet]** “Hatice’ye ocaktan sıcak çorba ver.” → `n31b`
  - ▸ **[Hikmet]** “Hatice, yarın Şifaiye’ye gelirim; bana kızını anlat.” → `n31c`
`n31a` **Mahmut:** “…Yazarım. Usulen. Tarih, saat, ad. Hanımefendi tanıktır.”  → `n32`
`n31b` **Hatice:** “Bedelini söyle. Bedelsiz çorba içmem; kızım ‘ücretsiz’ diye bir kapıdan girdi.”  
  ↳ *etki:* ilişki Hatice +3  → `n32`
`n31c` **Hatice:** “Gel. Sedef sarı çiçeği sever; bir tane getir. Bedeli bu.”  
  ↳ *etki:* ilişki Hatice +3  → `n32`
`n32` *Mahmut mumunu alıp çıkar. Ocağın başında Defne, Hatice’nin soğuk ellerini avuçlarına almış; kekik ezen parmakları bu kez boş.*  → `n33`
`n33` **Defne:** “Sedef’in avucunda bir iz var. Süt rengi, mum gibi; yaşam çizgisinin tam üstünde. Başka uyuyanlarda da aynısı.”  → `n34`
`n34` *Aşağıdaki taşın yuvasındaki beyaz film gözünün önüne gelir: aynı renk, avucun aynı yeri.*  
  ↳ *etki:* ipucu `clue_ak_damga_sedef`  → `n35`
`n35` **Defne:** “Yarın Şifaiye bahçesine gel. Kapıdaki bir kadına götürülecek bir şey var; kekik de var.”  → `n36`
`n36` **Hagop:** “Parçayı bana getir, evlat. Ocak gecesi, yılın en uzun gecesi. Ama önce bana inan.”
  - ▸ **[Merhamet]** “Sana inanıyorum, Hagop Usta.” → `n37a`
  - ▸ **[Hikmet]** “Neye inanmam gerek? Yarım bıraktığın söze mi?” → `n37b`
  - ▸ **[Kurnazlık]** “İnanmak bedava değil. Karşılığı?” → `n37c`
`n37a` **Hagop:** “Fazla inanma; az tut. Çok inanan çok kırılır.”  
  ↳ *etki:* ilişki Hagop +3  → `n38`
`n37b` **Hagop:** “Yarım söze değil. Kalanını söylemeye bir gün hakkım olacak; o gün sorarsın.”  → `n38`
`n37c` **Hagop:** “Bedelini söyleyeyim: iki gün, bir söz, bir de kapının açık kalması. Fazlası yok.”  → `n38`
`n38` *Han uykuya yatar. Gece boyunca tepsiyi taşıyan sendin; Hagop yetmiş akçeyi masaya bırakır, defterine yazmadan.*  
  ↳ *etki:* +70 akçe  → `n39`
`n39` *Ocağın altında, taşın yuvasında, soluk film bir kez parlar ve söner. Yukarıda kimse duymaz.*  
  ↳ *etki:* ipucu-sunum `film_isik`; **Perde biter** `sp_06_kapi_tasi`

#### `dlg_sp07_ilk_soz` — Han Gecesi: İlk Söz

*Perde:* `sp_07_ilk_soz` · *Yer:* `node_sultan_hani` · *Başlangıç:* `n01` · *50 düğüm, 11 seçenek, 765 sözcük (≈ 5.3 dk)* · Topluluk kipi: Ocak Gecesi; M1 (Şahmeran–Camsab); kefalet töreni (rıza, bedel görünürlüğü, kefilin üstlenmesi); ilk halka; mektup L2; Kısım 1 sonu.


**Sahne 1 — Ocak Gecesi**

`n01` *Yılın en uzun gecesi. Sultan Hanı’nın ocağına kimse yalnız odun atmaz; herkes bir kütük getirir. Sen ıhlamur kökü yongası bırakırsın.*  
  ↳ *etki:* ipucu-sunum `ocak_gecesi`  → `n02`
`n02` *Dursun bir avuç demir tufalı, Defne bir demet kekik atar. Ateş, her armağanda bir tık yükselir.*  → `n03`
`n03` *Han dolu: kemençeci, iki çoban kardeş, Sivas’tan inen bir kilimci, Hagop’un sırtı dönükken saydığı on bir kâse.*  → `n03b`
`n03b` *Mahmut’un adamları bu gece mahzene inemez: han geleneği der ki ocak gecesinde ocağa dokunan, hana dokunmuş sayılır.*  → `n04`
`n04` **Hagop:** “Bu gece soru yok evlat; hikâye var. Ocak gecesi kuralı: önce hikâye, sonra hesap.”  → `n05`
`n05` **Hagop:** “Evvel zaman içinde, kalbur saman içinde, develer tellal, pireler berber iken… Yol ilk açıldığında han yoktu; yalnız bir kuyu vardı.”  → `n06`
`n06` **Hagop:** “Kuyunun dibinde Pullu Hanım yaşardı: yarı kadın, yarı yılan, bütün sözlerin anası. Bir gezgin düştü kuyuya: Camsab.”  → `n07`
`n07` **Hagop:** “‘Yol ver,’ dedi gezgin. Hanım dedi ki: ‘Veririm; yerimi kimseye söylemeyeceksin.’ Camsab: ‘Söz.’ Hanım bir somunu ikiye böldü.”  → `n08`
`n08` **Hagop:** “‘İkimiz de yedik, ikimiz de bağlıyız.’ Camsab’ın bir çoban dostu vardı, adı Kor. ‘Camsab sözünü tutar; ben kefilim,’ dedi.”  → `n09`
`n09` **Hagop:** “Avucunu kuyunun taşına bastı. Yıllar geçti. Vezir hastalandı; derdine ‘Pullu Hanım’ın eti’ deva dendi. Camsab sıkıştırıldı; yeri söyledi.”  → `n10`
`n10` **Hagop:** “Hanım sözü değil kefili cezalandırdı. Kor uyudu; bugüne dek uyuyor. Camsab utancından bir daha dönmedi.”  → `n11`
`n11` **Hagop:** “O günden beri hanlarda ilk üç gün soru sorulmaz: Camsab dönsün, Kor uyansın diye her konuk kefilsiz karşılanır.”  → `n12`
`n12` **Hagop:** “Eskiler bu yüzden kefil olmadan önce bedelini sorar. Sözü bozan yürür gider; sözün ağırlığını omuzlayan yatar.”  → `n13`
`n13` *Ocağın dibinde Dursun kimseye bakmadan ‘Örs yalan söylemez,’ diye mırıldanır.*  
  ↳ *etki:* bayrak `flag_m1_dinledi`  → `n13b`
`n13b` *Defne gözlerini kapamıştır; dudakları masalın sözcüklerini değil, başka bir şeyi sayıyor gibi kıpırdar.*  → `n14`
`n14` **Hagop:** “Gökten üç elma düştü: biri anlatana, biri dinleyene, biri gönlünden geçene. Soru yok. Sofra var; çorbayı ben getiriyorum.”
  - ▸ **[Merhamet]** “Hikâyeyi bir daha anlat, Hagop Usta. Kor’un uyanması var mı?” *(bir kez)* → `n15a`
  - ▸ **[Hikmet]** “Hanım neden kefili cezalandırdı da sözü bozanı değil?” *(bir kez)* → `n15b`
  - ▸ **[Kurnazlık]** “Bu masal gerçek bir şeye benziyor.” *(bir kez)* → `n15c`
  - ▸ “Sofraya geçelim.” → `n16`
`n15a` **Hagop:** “Masal bitti evlat. ‘Uyanır’ dersem yalan olur, ‘uyanmaz’ dersem de. Bilmiyorum.”  → `n14`
`n15b` **Hagop:** “Çünkü söz havada kalır, avuç yerde. Ceza, yerde kalanı bulur.”  → `n14`
`n15c` **Hagop:** “Masallar eskiden yürüyen şeylerdir. Biri durmuş, taş olmuş, ‘han’ demişler.”  → `n14`

**Sahne 2 — Hagop’un kefaleti**

`n16` *Hagop çay bardağını tezgâha bırakır, ayağa kalkar. Elini uzatır. ‘Parçayı.’*  → `n17`
`n17` *Demir sandıktan çıkardığın taşı alırsın: avuç içi kadar, gri, bir kenarı kırık. Ocağın taşındaki oyuğa yerleştirirsin; oyuk tam bu şekilde.*  
  ↳ *etki:* ipucu-sunum `parca_yuvada`  → `n18`
`n18` **Hagop:** “Üç şey söyleyeceğim, hepsini aynı sırayla; aynı sırayla söylenen sözü kimse unutmaz.”  → `n19`
`n19` **Hagop:** “Bir: rızam var, kimse zorlamadı. İki: bedelini biliyorum, kimse saklamadı.”  → `n20`
`n20` **Hagop:** “Üç: pişman olursam bunu söylemek hakkımdır; ama ahit bozulursa bedeli ben öderim, sen değil.”
  - ▸ “Hagop Usta, bunu yapmak zorunda değilsin.” *(bir kez)* → `n21`
  - ▸ **[Merhamet]** “Bedel sana yük olmasın; olursa önce ben taşırım.” → `n22a`  *etki:* Merhamet +3
  - ▸ **[Hikmet]** “Sözümü kâğıda değil, yapılacak işe bağlıyorum.” → `n22b`  *etki:* Hikmet +3
  - ▸ **[Yiğitlik]** “Taşı sonuna götüreceğim.” → `n22c`  *etki:* Yiğitlik +3
`n21` **Hagop:** “Zorunda değilim. ‘Rıza’ diye bir kelimenin bulunmasının sebebi bu.”  → `n20`
`n22a` **Hagop:** “Fazla söz verme; az tut. Çok söz veren az tutar.”  → `n23`
`n22b` **Hagop:** “Bu cümleyi Murad da kurardı. Ondan öğrenmedin; bende kaydı var.”  → `n23`
`n22c` **Hagop:** “Sonu görüp konuşmak kolay; sonu görmeden söylemek senin meziyetin.”  → `n23`
`n23` **Defne:** “Duydum. Kimse zorlamadı; ben tanığım. Kekik sıkılmaz, hafifçe ezilir; söz de.”  → `n24`
`n24` **Demirci Dursun Usta:** “Gördüm. Anahtar sessiz döndü, sandık sessiz açıldı. Şahidim. Tak.”  → `n25`
`n25` *Hagop avucunu taşın üstüne bastırır. Ocak bir an söndü sanırsın; sönmez. Alevler yerlerinde donar.*  
  ↳ *etki:* ipucu-sunum `kefalet_an`  → `n26`
`n26` *Kıpırdayan tek şey, Hagop’un parmak aralarından sızan süt rengi ışık. Avucunun ortasına, yaşam çizgisinin üstüne bir iz oturur.*  → `n27`
`n27` *Taşın yüzünde, bir kalemle yazılıyormuş gibi, tek bir kelime belirir: SÖZ.*  
  ↳ *etki:* bayrak `flag_kefalet_sivas`  → `n28`
`n28` *Üç damga: senin avucunun sıcaklığı, Hagop’un avucundaki beyaz iz, taşın üstündeki kelime. İki avuç, bir kefil.*  → `n28b`
`n28b` *Taşı oyuktan geri alırsın. Avucunda bu kez sıcak; yaşayan bir şey gibi ağır.*  → `n29`

**Sahne 3 — Pusulanın ilk halkası**

`n29` *Mahmut’un makbuzundaki düz, parmaksız avuç izi aklına gelir: aynı çizgiler, yalnız renk ters. Kemençeci kazara bir nota çalar; kimse gülmez.*  → `n30`
`n30` *Heybendeki kapak titrer. Çıkardığında, iğnenin çevresinde ince bir çizik sandığın şey altın bir halka olarak yanıyor: ilk halka.*  
  ↳ *etki:* ipucu `clue_kapak_halka`; ipucu-sunum `ilk_halka`  → `n31`
`n31` *Yalnız sen ve Hagop görürsünüz. Defne ocağa bakıyor gibi yapar; Dursun gözlerini kaçırır.*  → `n32`
`n32` *Han yatağa çekilince Hagop avucunu çeşmenin altına tutar, sabunla ovar. Çıkmaz.*  → `n32b`
`n32b` *Sonra han defterine kefaleti yazar. Yazısında ‘ğ’lerin kuyruğu yok; altmış yıllık alışkanlık.*  
  ↳ *etki:* ipucu-sunum `han_defteri`  → `n33`
`n33` **Hagop:** “Çıkmayacağını biliyordum; ahit sürdükçe çıkmaz. Kınaya benziyor; sorarlarsa ‘kına’ de.”
  - ▸ **[Yiğitlik]** “Mahmut ne olacak?” → `n34a`
  - ▸ **[Merhamet]** “Acıyor mu avucun?” → `n34b`
  - ▸ **[Hikmet]** “Taş neden senin avucunu seçti?” → `n34c`
`n34a` **Hagop:** “Mahmut yarın sabah ocağın üstüne bir yazı yazacak; ocak bir şey demeyecek. Ben kırk yıldır bu handayım; o yazıdan çok soğuk kış gördüm.”  → `n35`
`n34b` **Hagop:** “Yük, taşımayı bilene hafif gelir. Bilmeyene… sormayana bile ağır. Sağ ol, evlat.”  
  ↳ *etki:* ilişki Hagop +3  → `n35`
`n34c` **Hagop:** “Taş seçmez; kefil ‘ben varım’ der, taş bunu duyar. Seçen bendim. Bedelini de ben yazdım.”  → `n35`
`n35` *Hagop cebinden ikinci mektubu çıkarır. Zarfın üstünde Murad’ın yazısı: ‘Ocak gecesi, ilk halka yanınca ver.’*  → `n36`
`n36` ✉ **Murad (mektup):** _Evlat, Hagop avucundaki izi gizlemeye çalışacak; sen görmemiş ol. Görmüş olmak, bir borcu hatırlamaktır._  → `n37`
`n37` ✉ **Murad (mektup):** _Ankara’ya git. Sandıktan çıkan geçiş fermanını Ahi Baba Süleyman’a göster; ‘eline, beline, diline’ sınavından geçmeden kapı açılmaz._  → `n38`
`n38` ✉ **Murad (mektup):** _Kimseye anlatma. Anlatırsan söz havaya, havadan kulağa, kulaktan deftere geçer. — M._  → `n39`
`n39` *Dışarıda kar, Sivas’a, Gökçepınar’a, Ankara yoluna aynı yumuşaklıkla yağıyor.*  → `n40`
`n40` *İlk halka yanıyor; beşi karanlık. Her biri başka birinin avucuna bağlı.*  
  ↳ *etki:* +210 akçe; açılır `node_ankara`; açılır `node_kizilcahamam_hani`; açılır `node_polatli`; açılır `node_beypazari`; **Perde biter** `sp_07_ilk_soz`

