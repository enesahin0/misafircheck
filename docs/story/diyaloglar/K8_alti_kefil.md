# Kısım 8 — Altı Kefil · ana diyaloglar

> **Bu dosya üretilmiştir** (`calc/sd_dlg_k8.py` → `build_dialogue.py ana`); düzenlemek için kaynak betiği düzenleyin. Taslak metindir **[Ö]**: oyun içinde oynanmadı, okuma testi yapılmadı.
> Düğüm kimlikleri (`n12`), seçenek etiketleri (**[Ton]**), koşullar ve etkiler (bayrak, ipucu, eşya, ilişki, özellik) veri paketindeki `dialogues_ana.json` ile birebirdir.
> Anlatıcı satırları *italik*, konuşmalar “tırnak içinde”, mektup ✉ ile gösterilir. 7 diyalog · 633 düğüm · 9913 sözcük (tüm dallar dahil).

#### `dlg_sp50_han_kanunu` — Han Kanunu

*Perde:* `sp_50_han_kanunu` · *Yer:* `node_sultan_hani` · *Başlangıç:* `n01` · *69 düğüm, 20 seçenek, 1172 sözcük (≈ 8.1 dk)* · Han ocağı: Üç Gün Kanunu geri geliyor; ‘sofra denemesi’ için 20 sıcak Sivas böreği (tüketilir). Mahmut ruhsat bayraklarına göre sayım yapar ve Zümrüt’ün Büyük Muhakeme ön bildirimini okur (aynı sola yatık el). Kapı Taşı’nda Hagop bedelini sayar (sır ≠ kefalet); eski borç kapalıysa ‘Bedelini biliyorum; evet’ (`flag_oy_sivas`), açıksa çekimser. Kanca: ‘Bir han tek başına ahit olmaz; ama bir han başlatır.’


**Sahne 1 — Han ocağı: Üç Gün Kanunu**

`n01` *Sultan Hanı’nın kapı pervazında kömürle çekilmiş üç çizgi: silinmiş, yeniden çizilmiş. İçeriden börek ve kekik kokusu geliyor.*  → `n02`
`n02` **Hagop:** “Pusulan yeniden yanıyor, sen de dönmüşsün. Çay yeni demlendi, evlat; kapıdaki çizgiler de yeni. Üç Gün Kanunu geri geliyor.”  → `n03`
`n03` **Hagop:** “İlk üç gün soru yok: ad yok, kefil yok, ‘nerelisin’ yok. Karnı doyan adını kendisi söyler. Heyet kapıyı sayar; ben karınları.”  → `n04`
`n04` **Hagop:** “Sor bakalım, evlat. Sen üç günü çoktan doldurdun; sana kanun işlemez.”
  - ▸ **[Hikmet]** “Üç gün neden, Hagop Usta? Camsab’ın masalı mı bu?” *(bir kez)* → `n05a`
  - ▸ **[Kurnazlık]** “Rüstem’in adamları hana uğramış, diyorlar.” *(bir kez)* → `n05b`
  - ▸ **[Hikmet]** “Zümrüt’e yazılan ‘Hagop mektubu’ sahteydi, ğ’lerin kuyruksuz.” *(koşul: bayrak `flag_f2_sahte_anladi`)* *(bir kez)* → `n05c`
  - ▸ **[Merhamet]** “Elin yorgun görünüyor. Han ağırlaştı mı?” *(bir kez)* → `n05d`
  - ▸ “Sofraya geçelim.” → `n06`
`n05a` **Hagop:** “Masal yolu gösterir, kural yolu açar. Camsab dönsün, Kor uyansın diye üç gün soru yok. Kor hâlâ uyuyor; kapı hâlâ açık.”  → `n04`
`n05b` **Hagop:** “Kapıya ‘güvence’ levhası asmaya geldiler. Levha meşeymiş; iyi yandı, ocak o akşam tatlı çekti. Çayı da üstünde kaynattım.”  → `n04`
`n05c` **Hagop:** “‘Kefaletim ayakta’ yazmış, avucumu temiz basmış. Ayakta kefalet avucu temiz bırakmaz, evlat. Üstüne ğ’yi de yaylı çizmiş.”  → `n04`
`n05d` **Hagop:** “Çay çevirmekten el yorulmaz. Yoran, çevirdiğin şeyin ne olduğunu söylememek. Bugün söyleyeceğim; sofradan sonra.”  → `n04`
`n06` **Hagop:** “Sofradan önce açık söyleyeyim, evlat: saklamayı bırakıyorum. Heyet’e eski borcum var.”
  ↳ *yönlendirme:* bayrak `flag_qk_sivas` → `n07q` | varsayılan → `n07d`
`n07q` **Hagop:** “Borcum kapanmış; defterde adım temiz. Kimin sayesinde olduğunu ikimiz de biliriz. Sağ ol, evlat.”  
  ↳ *etki:* ilişki Hagop +3  → `n08`
`n07d` **Hagop:** “Kara Kış’ta hanı açık tuttum. Heyet borç verdi; faizi ‘kefalet’ dedi: kefilsiz her konuğun adı onların defterine yazılır.”  → `n07d2`
`n07d2` **Hagop:** “O borç duruyor. Adlar sorulmazsa han elden gider; oyum da bu yüzden titrer. ‘Evet’ diyebilmem için borç kapanmalı.”
  - ▸ **[Yiğitlik]** “Borcu kapatmadan oy istemem; kapatıp dönerim.” → `n07dx`
  - ▸ **[Merhamet]** “Sofrayı yine de kuralım. (Hagop’un oyu bugün çekimser kalır)” → `n08`
`n07dx` **Hagop:** “Doğru söz. Kapanınca gel; çay bekler, çizgiler silinmez.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`
`n08` **Hagop:** “Sofra denemesi için yirmi sıcak Sivas böreği lazım: yirmi konuk, yirmi kâse. Sende var mı, yoksa ocağı mı harlayalım?”
  - ▸ **[Merhamet]** “Yirmi böreği getirdim. (20 sıcak Sivas böreği)” *(koşul: eşya `item_sivas_boregi`×20)* → `n09`
  - ▸ “Henüz hazır değilim.” → `n08x`
`n08x` **Hagop:** “Hamur acele sevmez, ocak da. Hazır olunca gel; kapı açık, üç çizgi yerinde.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`

**Sahne 2 — Sofra denemesi ve sayım**

`n09` *Yirmi börek tepsilere dizilir; kenarları altın, buharı tavana çıkar. Kapı açılır, kâseler dolaşır; kimse kimseye ad sormaz.*  
  ↳ *etki:* − `item_sivas_boregi`×20; ipucu-sunum `sofra_denemesi`  → `n10`
`n10` *İki çoban, bir kilimci, bir ebe, yolunu şaşırmış kervancılar. Hatice kâsesini bitirir, bedelini küpe bırakır: tek bir bakır.*  → `n11`
`n11` **Defne:** “Kekik kaynıyor, kâseler boşalıyor, kimse kimsenin kefilini sormuyor. Bu han şimdi yeryüzünün en hafif yeri.”  → `n12`
`n12` **Hagop:** “Hafif değil, Defne; yük aynı, yalnız sormuyoruz. Soru dördüncü güne kalıyor; çay her gün sıcak.”  → `n13`
`n13` *Merdivende usulen bir öksürük. Mahmut Efendi koltuğunda kırmızı mumlu bir tomarla iniyor; burnunu çekiyor, kokuyu yine sevmedi.*  → `n14`
`n14` **Mahmut:** “Yolcu. Han kalabalık, kefil sütunu boş: yirmi kişi, sıfır kefil. Usulen sayıyorum; yalnızca usulen.”
  ↳ *yönlendirme:* bayrak `flag_ruhsat_hagop_kefil` → `n15h` | bayrak `flag_ruhsat_direnis` → `n15d` | bayrak `flag_ruhsat_ode` → `n15o` | varsayılan → `n15o`
`n15o` **Mahmut:** “Ruhsatınız kayıtlı, yolcu; sizi ilgilendirmez. Ama han sayımı kefil ister; sütunlar doldurulsun, usulen.”  → `n16`
`n15h` **Mahmut:** “Kefiliniz Hancı Hagop. Kayıtlı bir kefilin hanında yirmi kefilsiz konuk: avucu bu kadar bedeli taşır mı, usulen soruyorum.”  → `n15h2`
`n15h2` **Hagop:** “Taşır, Mahmut Efendi. Avucum geniş; çaya yetiyorsa böreğe de yeter.”  → `n16`
`n15d` **Mahmut:** “Ruhsatı reddetmiştiniz, yolcu; raporunuz duruyor. Bu sayım bir lütuf: yirmi kişi, sıfır kefil, tutanak kendini yazar, usulen.”  → `n15d2`
`n15d2` **Hagop:** “Ruhsatsız han kefilsiz han demek değil, efendi. Kefil sofrada oturuyor; adını sormadığınız için göremiyorsunuz.”  → `n16`
`n16` *Mahmut kalemini mürekkebe daldırır; sütun bekliyor. Hagop bardağı çevirir, cevabı sana bırakır.*
  - ▸ **[Hikmet]** “Hangi madde ad istiyor, efendi? ‘Aç gitmesin’ diyen madde yok mu?” → `n17a`
  - ▸ **[Yiğitlik]** “Sayın; ama sofradan kimse kalkmayacak, Mahmut Efendi.” → `n17b`
  - ▸ **[Kurnazlık]** “Boş sütun da kayıttır. Yazın: ‘han gelenekle ağırladı, soru sorulmadı’.” → `n17c`
`n17a` **Mahmut:** “Madde… ‘kefil yazılsın’ der, ‘aç gitmesin’ demez. Ama yasaklamaz da, usulen. Bunu not alıyorum.”  → `n18`
`n17b` **Mahmut:** “Kimse kaldırılmıyor. Sayarım, yazarım, giderim. Sofraya karışmak usulde yok, yolcu.”  → `n18`
`n17c` **Mahmut:** “Gelenek diye yazılabilir: ruhsat değildir ama tutanak kabul eder. ‘Soru sorulmadı.’ Usulen yazıyorum; köşedeki Hanımefendi tanıktır.”  → `n18`
`n18` *Mahmut tomarın arasından bir kâğıt daha çıkarır: kırmızı mumsuz ama el tanıdık, sola yatık ve ölçülü. Bedesten’deki çay davetinin eli.*  
  ↳ *etki:* ipucu-sunum `zumrut_el`  → `n19`
`n19` **Mahmut:** “Bu sayımın parçası değil; ama okumak yine benim işim. Usulen, aynen okuyorum.”  → `n20`
`n20` **Mahmut:** “‘Altı Kapı kefilinin açık ve adlı oyu, Konsey kanunu uyarınca Büyük Muhakeme talebi sayılır.’”  → `n21`
`n21` **Mahmut:** “‘Talep eden kefilin adı ve bedeli Başkâtiplik defterine yazılır; gizli oy geçmez. Muhakeme, Bedesten salonunda toplanır.’”  → `n22`
`n22` **Mahmut:** “Okudum. ‘Bedel’ sözcüğünü Konsey kâğıdında ilk kez görüyorum. Tehdit mi davet mi, bilmem; okumak işimdi, bilmek değil.”  → `n23`
`n23` **Hagop:** “Davet, efendi. Kapıyı çalıp ‘gel’ diyen davet eder; hangi elle çaldığını sonra konuşuruz. Çayınız soğuyor.”  → `n24`
`n24` **Mahmut:** “Çay… usulen reddedilir. Bu kez reddetmiyorum: bir yudum. Tebliğ de burada kalsın; tebliğ edilmiştir.”  → `n25`
`n25` *Mahmut çayı ayakta, çabucak içer; bardağı bırakırken kimseye bakmaz. Kâğıdı tezgâhta bırakıp çıkar; mum kokusu bir süre kalır.*  → `n30`

**Sahne 3 — Kapı Taşı: Hagop’un oyu**

`n30` *Mahmut’un adımları merdivende söner. Hagop ocağın yan taşını kaldırır; Defne kekik demetini bırakıp ardınızdan gelir.*  → `n31`
`n31` *Kapı Taşı karanlıkta duruyor: altı çentik, ortada yarım yuva. Hagop avucunu ışığa çevirir; ak iz yaşam çizgisinin üstünde.*
  ↳ *yönlendirme:* bayrak `flag_kefalet_sivas` → `n31a` | varsayılan → `n31b`
`n31a` *Taşın yüzünde SÖZ yazısı hâlâ kor gibi; yuvadaki süt rengi film, avucundaki izle aynı hızda atıyor.*  → `n32`
`n31b` *Yazı sönük, film durgun. Taş bekliyor: kefilin ağzından çıkmamış söz taşta da yoktur.*  → `n32`
`n32` **Hagop:** “Bedelimi sayayım, evlat; bu kez saklamıyorum. Bir: han. Konsey adımı yazarsa kapıma kırmızı mum dayanır.”  → `n33`
`n33` **Hagop:** “İki: avucum. Ahit bozulursa uyuyan ilk ben olurum. Üç: sessizliğim. Muhakemede üç yıl sakladığımı yüksek sesle söyleyeceğim.”  → `n34`
`n34` **Hagop:** “Gerçeği geciktirdim; bedeli senin payına düştü. Sırla kefaleti karıştırdım: kefil saklamaz, evlat; kefil ‘buradayım’ der.”  → `n34b`
`n34b` *Defne’nin eli kekik demetinde durur. ‘Sus, korur’ diye büyümüş biri bu cümleyi iki kez duyuyormuş gibi dinler.*  → `n35`
`n35` **Hagop:** “Sor, evlat. Saklayacak şey kalmadı; çay da soğumadı.”
  - ▸ **[Hikmet]** “Altın Kervan’da senin yerin neydi, Hagop Usta?” → `n36a`
  - ▸ **[Merhamet]** “Geciktirdin ama buradasın. Bu da bir ‘buradayım’.” → `n36b`  *etki:* ilişki Hagop +3
  - ▸ **[Kurnazlık]** “Borç mu, Kervan mı, taş mı? Seni en çok hangisi sustu?” → `n36c`
`n36a` **Hagop:** “Armayı bilirsin: bir sıra deve, hepsi aynı ipte, en önde tek kandil. Kandil Murad’ındı; ipin ucu benim.”  → `n36a2`
`n36a2` **Hagop:** “Doğan yolu tuttu, Ömer sürüyü, Aldo haritayı. İp koptu; ucu elimde kaldı. Ben de kaldım.”  → `n36a3`
`n36a3` **Hagop:** “Kalmak da bir kaçıştır, evlat; yalnız çayı sıcak olur. Han tuttum, ucu bırakmadım diye övündüm. Övünç değil, korkuymuş.”  → `n37`
`n36b` **Hagop:** “Geç gelen ‘buradayım’ soğuk çay gibidir; içilir ama yüzü ekşitir. Yine de içerim. Sağ ol, evlat.”  → `n37`
`n36c` **Hagop:** “Borç, hanı açık tutmanın faturasıydı; utanç, kalmanın. İkisini aynı deftere yazdım; defterin adı ‘fedakârlık’ idi.”  → `n37`
`n37` *Hagop avucunu yuvaya bastırır. Parmak aralarından süt rengi ışık sızar; Defne soluğunu tutmuştur.*
  ↳ *yönlendirme:* bayrak `flag_qk_sivas` → `n38e` | varsayılan → `n38c`
`n38e` **Hagop:** “Oyumu veriyorum. Bir: rızam var, kimse zorlamadı. İki: bedelimi biliyorum, kimse saklamadı.”  → `n38e2`
`n38e2` **Hagop:** “Üç: bu han ilk üç gün soru sormadan açık kalır; ahit bozulursa bedeli ben öderim. Bedelini biliyorum: evet.”  
  ↳ *etki:* bayrak `flag_oy_sivas`; ipucu-sunum `oy_sivas`  → `n38e3`
`n38e3` **Defne:** “Duydum. Kimse zorlamadı; ben tanığım. Kekik sıkılmaz, hafifçe ezilir; oy da.”  → `n38e4`
`n38e4` *Taşın yüzündeki SÖZ bir an kapı ışığı gibi parlar. Heybendeki pusulada Hagop’un ışığı bir kat güçlenir; öbür beşi soluk.*  → `n39e`
`n39e` **Hagop:** “Kırmızı mum kapıma gelirse ocak yine yanar. Sen ne dersin, evlat?”
  - ▸ **[Yiğitlik]** “Mum gelirse ocağın başında ben dururum.” → `n39e1`  *etki:* ilişki Hagop +3
  - ▸ **[Kurnazlık]** “Adın deftere yazılacak. Yazılmadan hanını yedeğe al.” → `n39e2`
  - ▸ **[Merhamet]** “Bedelin yalnız senin olmasın; biz de taşırız.” → `n39e3`  *etki:* ilişki Hagop +3
`n39e1` **Hagop:** “Dur ama kılıcı kapıda bırak; bu ocak sofrayla korunur, kılıçla değil.”  → `n40`
`n39e2` **Hagop:** “Yedek mi? Çuvalı çatıya, kâseyi mahzene taşıdım bile. Hancı en iyi kaçış yolunu bilir.”  → `n40`
`n39e3` **Hagop:** “‘Taşırız’ sözünü yıllardır duymamıştım. Duymak iyi geliyormuş, evlat.”  → `n40`
`n38c` **Hagop:** “Evet diyemiyorum, evlat. ‘Evet’ dersem hanı Heyet alır; ‘hayır’ dersem seni kaybederim. İkisi de yalan olur.”  → `n38c2`
`n38c2` **Hagop:** “Çekimserim. Muhakeme defterinde adım ‘katılmadı’ diye yazılsın; yazsın. Sofram açık kalır, kanun yerinde. Bedeli bu.”  → `n38c3`
`n38c3` **Defne:** “Duydum. Çekimser söz de dürüst söz, Hagop. Kekik acıdır ama yalan söylemez.”  → `n38c4`
`n38c4` *Taş susar; yuvadaki film durgun. Pusulada Hagop’un ışığı ne parlar ne söner: bekliyor.*
  - ▸ **[Merhamet]** “Seni zora koşmam. Han açık kaldıkça yeter.” → `n39c1`  *etki:* ilişki Hagop +3
  - ▸ **[Hikmet]** “Çekimser ‘karşı’ demek değildir. Öyle yazılsın.” → `n39c2`
`n39c1` **Hagop:** “Hana ‘yeter’ diyen az çıkar. Sağ ol, evlat; borç bir gün kapanır, çay hep kalır.”  → `n40`
`n39c2` **Hagop:** “Yazarlar, yazmazlar; ben ‘karşı’ olmadığımı biliyorum. Taş da biliyor. Gerisi deftere kalmış.”  → `n40`
`n40` **Hagop:** “Yirmi böreğin hakkı: yüz akçe. Konuk değilsin, ortaksın; ortağın payı sofradan önce ödenir.”  
  ↳ *etki:* +100 akçe  → `n41`
`n41` **Hagop:** “Bir han tek başına ahit olmaz; ama bir han başlatır. Sıradaki kapı Ankara: Süleyman seni bekliyor. Çay yanında gitsin.”  
  ↳ *etki:* **Perde biter** `sp_50_han_kanunu`

#### `dlg_sp51_ahi_terazisi` — Ahi Terazisi

*Perde:* `sp_51_ahi_terazisi` · *Yer:* `node_ankara` · *Başlangıç:* `n01` · *63 düğüm, 15 seçenek, 969 sözcük (≈ 6.7 dk)* · Lonca meydanı: Kızıl Ölçü tebliği, kefilsizlerin sırası (D04 yansıması). Üç Soru sınavı (q_kefalet_ankara) açıksa Süleyman çekimser kalır. 6 demir külçeden altı ağırlık dökülür; altıncı ağırlığa Kemal’in adı dökülür; Rıfat teraziyi tutar, mühür basmaz. Boz Ömer sürü adına tanıklık eder (D01 + Yankı görevleri); Süleyman bedelini sayar (‘kuralı esnetmek de bir bedeldir’): `flag_oy_ankara` + `flag_ahi_icazeti`. Kanca: ‘Eline, beline, diline sahip ol. Şimdi bir de kapına.’


**Sahne 1 — Lonca meydanı: Kızıl Ölçü ve kefilsizlerin sırası**

`n01` *Ankara lonca meydanı. Bir yanda Kızıl Ölçü’nün mumlu levhası, öbür yanda kapının önünde uzayan sessiz bir sıra: kefilsizler.*  → `n02`
`n02` **Muhtesib Rıfat Bey:** “Birinci madde: lonca ölçüleri Kızıl Ölçü’dür. İkinci madde: eski ölçüyle tartan esnafın ruhsatı iptal edilir.”  → `n03`
`n03` **Muhtesib Rıfat Bey:** “Üçüncü madde: lonca kendi ağırlığını dökerse Muhtesib tartar. Bugün tartmaya geldim; ölçü doğruysa susarım.”  → `n04`
`n04` **Ahi Baba Süleyman:** “Susmak da ölçüdür, Rıfat Bey. Dökülmemiş ağırlığı tartamazsın; önce demir, sonra madde.”  → `n05`
`n05` *Sıranın başında tanıdık yüzler: Hanife, oğlu Yakup, kucakta bebek Nur.*
  ↳ *yönlendirme:* bayrak `flag_kefilsiz_kefil` → `n05k` | bayrak `flag_kefilsiz_ihbar` → `n05i` | bayrak `flag_kefilsiz_siginak` → `n05s` | varsayılan → `n05s`
`n05s` *Ahi kapısı onlara kış boyu ocak verdi; ama kapının içi hâlâ ‘kefilli’ bekliyor. Hanife bunu bilir, başını eğmeden sırada durur.*  → `n06`
`n05k` *Hanife seni görünce başını eğer: ‘Kefilim.’ Avucundaki ak iz bir an ısınır; sıradaki herkes o avuca bakar.*  → `n06`
`n05i` *Hanife seni görür, görmemiş gibi yapar. Yurt kaydında üç yatak, üç madde. ‘Bildirdiğin kişiyi unutma,’ demişti; unutmuyorsun.*  → `n06`
`n06` **Ahi Baba Süleyman:** “Eline, beline, diline sahip ol, derim. Kapı bunları ister; sıradakilerin elinde, belinde, dilinde eksik yok. Eksik olan kefil.”
  - ▸ **[Hikmet]** “Emek, kefilin yerini tutabilir mi, Ahi Baba?” → `n06a`
  - ▸ **[Merhamet]** “Soğuk bekletmez; önce sırayı içeri alalım.” → `n06b`
  - ▸ **[Yiğitlik]** “Kural taştır; taşı oyan el de sizin.” → `n06c`
`n06a` **Ahi Baba Süleyman:** “İşte terazinin sorusu, usta. Emek tartılırsa kefil gerekmez; tartılamazsa kefil şart olur. Önce tartıyı dökeceğiz.”  → `n07`
`n06b` **Ahi Baba Süleyman:** “İçeri alırım; ama içeri almak icazet değil. Ocak verir, çıraklık veremem. Terazi bu boşluğu dolduracak.”  → `n07`
`n06c` **Ahi Baba Süleyman:** “Taşı oyan el kırk yıl titredi, usta. Bugün oyarsam titremeyi seçiyorum. Sen demiri getir.”  → `n07`
`n07` **Ahi Baba Süleyman:** “Bir şey daha: oy verilmeden önce kefil tartılır. Ben seni tartarım, sen beni.”
  ↳ *yönlendirme:* bayrak `flag_qk_ankara` → `n07q` | varsayılan → `n07d`
`n07q` **Ahi Baba Süleyman:** “Üç soruyu geçtin: elin, belin, dilin. Tartın tamam; yalnız demir eksik.”  → `n08`
`n07d` **Ahi Baba Süleyman:** “Üç soru yarım: elin, belin, dilin tartılmadı. Tartılmamış ağırlığa ‘tamam’ denmez; terazi dökülür, oyum dökülmez.”
  - ▸ **[Yiğitlik]** “Sınavı bitirmeden oy istemem; bitirip dönerim.” → `n07dx`
  - ▸ **[Merhamet]** “Terazi yine de dökülsün. (Süleyman’ın oyu bugün çekimser kalır)” → `n08`
`n07dx` **Ahi Baba Süleyman:** “Doğru söz, usta. Düğümler beklemeyi bilir; kilim de, kuşak da.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`
`n08` **Ahi Baba Süleyman:** “Altı külçe, altı ağırlık; kalıplar ocağın yanında hazır. Sende altı demir külçe var mı, yoksa kalıplar soğuk mu kalsın?”
  - ▸ “Altı külçe getirdim. (6 demir külçe)” *(koşul: eşya `item_demir_kulce`×6)* → `n09`
  - ▸ “Henüz hazır değilim.” → `n08x`
`n08x` **Ahi Baba Süleyman:** “Demir ocakta olgunlaşır, usta; acele döken, iki kez döker. Hazır olunca gel; kalıplar yerinde.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`

**Sahne 2 — Ahi Terazisi: döküm**

`n09` *Altı külçeyi kazana bırakırsın. Ocak gürler; demir önce kızıl, sonra sarı akar. Terazinin direği, eski kefilsiz ilan tahtasından kesilmiş.*  
  ↳ *etki:* − `item_demir_kulce`×6; ipucu-sunum `terazi_dokum`  → `n09b`
`n09b` **Ahi Baba Süleyman:** “Tahta adları sayardı; şimdi ağırlık taşıyacak. Demir bir kez söyler, usta: tek dökümde doğru olur ya da hiç.”  → `n10`
`n10` *Beş kalıp dolar. Rıfat teraziyi iki parmağıyla tutar; her ağırlık kefeye düştükçe bir madde sayar gibi dudak kıpırdatır.*  → `n11`
`n11` **Muhtesib Rıfat Bey:** “Beş ağırlık tam; bir hata yok. Madde diyorum ki: hatasız ağırlık, kimin elinden çıktığını sormaz.”  → `n12`
`n12` **Ahi Baba Süleyman:** “Altıncı kalıp boş. Ad külde silinir, demirde kalır; bu kış külden başka yere bir ad yazmak istiyorum.”
  - ▸ **[Merhamet]** “Altıncı ağırlığa Kemal’in adını dök, Ahi Baba.” → `n12a`
  - ▸ **[Hikmet]** “Her tartı ona başlasın: Kemal ağırlığı hep ilk kefeye konsun.” → `n12b`
  - ▸ **[Yiğitlik]** “Adı yüksek sesle söyle; demir duysun.” → `n12c`
`n12a` **Ahi Baba Süleyman:** “Kemal… Ağzımdan ağır çıkıyordu; demire hafif gidiyor. Dök, usta.”  
  ↳ *etki:* ilişki Ahi Baba Süleyman +3  → `n13`
`n12b` **Ahi Baba Süleyman:** “İlk ağırlık Kemal’in. Kefilsiz birini tartmadan çeviren, ona hesap verir. Bu bir kanun olur.”  
  ↳ *etki:* ilişki Ahi Baba Süleyman +3  → `n13`
`n12c` **Ahi Baba Süleyman:** “Kemal. (Sesi kırılır.) Kırk yılda ilk kez yüksek söyledim. Külden duyan olmadı; demir duyar.”  → `n13`
`n13` *Altıncı kalıp dolar. Demir soğurken yüzünde bir ad belirir: KEMAL. Süleyman bu kış külüne yazmayacak.*  → `n14`
`n14` **Muhtesib Rıfat Bey:** “Altı ağırlık, hepsi doğru. Ama mühür Heyet’indir. Kızıl mühür basarsam Ahi Terazisi Kızıl Ölçü’nün şubesi olur; basmazsam…”
  - ▸ **[Hikmet]** “Mühür basma; yalnız tut. Terazi mührünü ağırlığıyla taşır.” → `n14a`
  - ▸ **[Merhamet]** “Ölçüye bu kadar inanan biri ölçüsüzlükten yara almıştır. Kim soyuldu, Rıfat Bey?” → `n14b`
  - ▸ **[Yiğitlik]** “Bir yanda dur, Muhtesib: ya içinde ya dışında.” → `n14c`
`n14a` **Muhtesib Rıfat Bey:** “Tutmak onaylamak değildir; şahitlik de usulde var. Tutarım. Altıncı madde: adalet tanımamaktır; Kemal’i de tanımadan tartarım.”  
  ↳ *etki:* ilişki Muhtesib Rıfat Bey +3  → `n15`
`n14b` **Muhtesib Rıfat Bey:** “…Babam. Ölçüsüz bir tartıyla soyuldu; ben çocuktum. Ölçüyü bu yüzden sayarım.”  
  ↳ *etki:* ilişki Muhtesib Rıfat Bey +5  → `n14b2`
`n14b2` **Muhtesib Rıfat Bey:** “Mühür basmam; teraziyi tutarım. Yanlış tartan olursa, kim olursa olsun, ilk ben bağırırım.”  → `n15`
`n14c` **Muhtesib Rıfat Bey:** “Dışında dururum; ölçmek için içeriden bakmak gerekmez. Teraziyi tutarım, mühür basmam. Yedinci madde: tanık taraf değildir.”  
  ↳ *etki:* ilişki Muhtesib Rıfat Bey +2  → `n15`

**Sahne 3 — Süleyman’ın oyu ve sürünün tanıklığı**

`n15` *Terazi meydanın ortasına konur. Sıra kıpırdar. Boz Ömer ateşin yanından ilk kez öne çıkar; gözünü kefeye diker.*  → `n16`
`n16` **Boz Ömer:** “Sürü sayılmaz. Bugün sayılacak mı?”
  ↳ *yönlendirme:* bayrak `flag_yanki_kopru` → `n16ak` | bayrak `flag_yanki_anlasma` → `n16ba` | bayrak `flag_yanki_kilic` → `n16ck` | bayrak `flag_gecit_kopru` → `n16a` | bayrak `flag_gecit_anlasma` → `n16b` | bayrak `flag_gecit_kilic` → `n16c` | varsayılan → `n16a`
`n16ak` **Boz Ömer:** “Köprüyü hatırlarız. Bekçimiz her bahar onu yeniliyor; sürü köprüden yürümeyi öğrendi. Yardımın borç değil.”  → `n17`
`n16a` **Boz Ömer:** “Köprüyü hatırlarız. Sürü köprüden geçti, kimse saymadı. Köprü yol açar; kapı kimseyi içeri almadı.”  → `n17`
`n16ba` **Boz Ömer:** “Anlaşmayı hatırlarız. Geçitte gümrük alıyoruz: ilk ay kâr, ikinci ay Rüstem’in gözü. Sürü yazılmadan kazandı; yazılırsa kaybeder.”  → `n17`
`n16b` **Boz Ömer:** “Anlaşmayı hatırlarız. Bir gece açık, bir gece kapalı; sürü kâğıtsız geçti. Sır, gümrükten ağırdır.”  → `n17`
`n16ck` **Boz Ömer:** “Kılıcı hatırlarız. Sürü geri çekildi, intikamını bekliyor; Karakaş’ın avı sertleşti. Yine de bu kapıya geldim.”  → `n17`
`n16c` **Boz Ömer:** “Kılıcı hatırlarız. Kanla açılan geçit kanla kapanmaz; sürü unutmaz. Ama bugün buradayım, bu da bir şey.”  → `n17`
`n17` **Ahi Baba Süleyman:** “Sayılacak, Ömer; kefilsiz diye değil, ağırlığıyla. Bu terazi kimin kefili olduğunu sormaz.”  → `n18`
`n18` **Boz Ömer:** “Sürü ağırlıkla yazılmaz. Sürü sayılmaz.”  → `n19`
`n19` **Ahi Baba Süleyman:** “Sayılmayan donar.”  → `n20`
`n20` **Boz Ömer:** “Donan bizdik.”  → `n21`
`n21` *Ömer bıçağıyla direğe üç çizgi çeker: biri geçen, biri kalan, biri yazılmayan. Süleyman çizgilere elini sürer; meydan susar.*  
  ↳ *etki:* ipucu-sunum `pence_izi`  → `n22`
`n22` **Ahi Baba Süleyman:** “Üçüncü çizgi bu terazide yazılacak, Ömer. Yazılmayan, tartılmayan demektir; bundan sonra kimse tartılmadan geri çevrilmeyecek.”  → `n23`
`n23` *Süleyman avucunu terazinin direğine koyar; sakalını sıvazlar gibi yapıp Kapı Taşı’nın üç düğümünü hatırlar.*
  ↳ *yönlendirme:* bayrak `flag_kefalet_ankara` → `n24` | varsayılan → `n24x`
`n24` *Avucundaki ak iz, kefelerle aynı hızda yanıp sönüyor.*
  ↳ *yönlendirme:* bayrak `flag_qk_ankara` → `n25e` | varsayılan → `n25c`
`n24x` *Avucunda iz yok gibi; yalnız söz var, ağır. Süleyman elini direkten çekmeden bekler.*
  ↳ *yönlendirme:* bayrak `flag_qk_ankara` → `n25e` | varsayılan → `n25c`
`n25e` **Ahi Baba Süleyman:** “Oyumu veriyorum. Bir: rızam var, kimse zorlamadı. İki: bedelimi biliyorum, kimse saklamadı.”  → `n25e1`
`n25e1` **Ahi Baba Süleyman:** “Bedelim şu: meclis kuralı esneten Baba’yı azleder. Unvanım gider, kapı kalır.”  → `n25e2`
`n25e2` **Ahi Baba Süleyman:** “Üç: kefilsizlere geçit verdiğim her yük benim; bugünden sonra kapı da benim. Kuralı esnetmek de bir bedeldir. Evet.”  
  ↳ *etki:* bayrak `flag_oy_ankara`; ipucu-sunum `oy_ankara`  → `n25e3`
`n25e3` **Boz Ömer:** “Duydum. Sürü şahit.”  → `n25e4`
`n25e4` *Kefeler bir an aynı hizaya gelir; Ahi Baba’nın avucundaki iz direğe yayılır. Sıra, ilk kez, bir adım ilerler.*
  ↳ *yönlendirme:* bayrak `flag_ahi_sinav_gecti` → `n26i` | varsayılan → `n27`
`n26i` **Ahi Baba Süleyman:** “Sana icazet kuşağı veririm. Üç düğüm hazır: el, bel, dil. Dördüncüsünü sen bağlarsın, usta: kapıya.”  
  ↳ *etki:* bayrak `flag_ahi_icazeti`; ipucu-sunum `ahi_kusagi`  → `n26i2`
`n26i2` *Kuşağı beline sararsın. Dördüncü düğümü bağlarken kefilsizler sırasında kimse konuşmaz; Hanife başını ilk kez kaldırır.*  → `n27`
`n25c` **Ahi Baba Süleyman:** “Evet diyemiyorum, usta. Tartılmamış ağırlığa ‘tamam’ yazmam. Çekimserim; ama terazi dökülmüş, kapı açık.”  → `n25c2`
`n25c2` **Ahi Baba Süleyman:** “Çekimser oy da bir tartıdır; yalnız hafif gelir. Bunu bedelim sayarım: tartıyı bitirmeden hüküm vermedim.”  → `n25c3`
`n25c3` **Boz Ömer:** “Gördüm. Sürü hafif tartıya bir şey demez; ağırlığı bekler.”
  - ▸ **[Merhamet]** “Terazi dökülmüş olması yeter; oy vaktini bulur.” → `n25c4`  *etki:* ilişki Ahi Baba Süleyman +3
  - ▸ **[Hikmet]** “Hafif tartı da kayda geçer: ‘kefe boş’ değil, ‘kefe bekliyor’.” → `n25c5`
`n25c4` **Ahi Baba Süleyman:** “Vakit bulmayı bilir, usta; yeter ki kefe boş kalmasın. Kuşak da bekler, düğüm de.”  → `n27`
`n25c5` **Ahi Baba Süleyman:** “‘Bekliyor’ yazılırsa razıyım. ‘Karşı’ yazılırsa itiraz ederim. Kural taştır; taşın da yazısı olur.”  → `n27`
`n27` **Ahi Baba Süleyman:** “Ahi kasasından yüz on akçe: elinin hakkı. Hak ödenmeden emek tartılmaz, usta.”  
  ↳ *etki:* +110 akçe  → `n28`
`n28` **Ahi Baba Süleyman:** “Eline, beline, diline sahip ol. Şimdi bir de kapına.”  
  ↳ *etki:* **Perde biter** `sp_51_ahi_terazisi`

#### `dlg_sp52_riza_kayigi` — Rıza Kayığı

*Perde:* `sp_52_riza_kayigi` · *Yer:* `node_samsun` · *Başlangıç:* `n01` · *100 düğüm, 21 seçenek, 1595 sözcük (≈ 11.0 dk)* · Samsun tersanesi: yedi borç levhasını tayfa kendi eliyle söker (ihtiyar tayfa ‘sökmeme’ hakkını kullanabilir; D06 sonucu levhaların anlamını değiştirir). Temel Rıza Kayığı’nı tarif eder: ücretsiz geçiş, çünkü ücret alınırsa binen ‘mecbur’ kalır. ‘Fenersiz Gece’ (q_kefalet_samsun) bitmemişse Temel çekimser kalır; defter Rüstem’e satıldıysa Rıza Kanunu gereği oy her koşulda çekimserdir (ihanet istisnası). 20 çam odunuyla kayık kurulur (ilk çivi: seçimli); Bekir ‘hayır’ sözcüğünün iki anlamıyla oynar; Temel Kapı Taşı’nda oyunu verir (`flag_oy_samsun`); Ferhat tanıktır, kadırga bayrakları yankılanır. Kanca: ‘Gecenin fenerini yakalım, uşağum; kadırga bu kez bizi bulsun.’


**Sahne 1 — Tersane: borç kayıklarının sökümü**

`n01` *Samsun tersanesi, gün ağarırken. Katran, yaş çam, ıslak halat kokusu; kızakta yedi kayık, her kıçta zift karası bir tahta.*  → `n02`
`n02` *Tahtalarda Bekir’in mührü, altında numara; en alta silik harflerle ‘günlüğü bir akçe’ kazınmış. Borç kıçtan tutar, ip gibi.*  → `n03`
`n03` **Reis Temel:** “Hoş geldin, uşağum. Tersane, kayığın da borcun da çürüdüğü yerdir; kayık önce çürür, borç sonra.”  → `n04`
`n04` **Reis Temel:** “Bunlar borç levhası. Bugün söküyoruz; yalnız bir kuralımız var: levhayı sahibi sökecek. Ben kimsenin kıçına zorla dokunmam.”
  ↳ *yönlendirme:* bayrak `flag_bekir_defter_sat` → `n05s` | bayrak `flag_bekir_defter_ahi` → `n05a` | bayrak `flag_bekir_defter_yak` → `n05y` | varsayılan → `n05y`
`n05y` *Defter yandı; levhalar kaldı. Zift karası tahtalar şimdi yalnız tahta, ama kıçlarda hâlâ bir ağırlık gibi duruyor.*  → `n06y`
`n06y` **Reis Temel:** “Kâğıt gitti, çivi kaldı, ha. Borç da böyledir uşağum: yazısı gider, izi kalır. İzi söküp atmak da bize düştü.”  → `n07`
`n05a` *Levhaların kenarına mavi boyayla bir çizgi çekilmiş: Ahi’nin ‘ölçüldü’ işareti. Defter Ankara’da; levhalar daha burada.*  → `n06a`
`n06a` **Reis Temel:** “Defter Ahi’de, levha bizde. Usta ‘ölçüldü’ demiş; sökmek yasak değil. Sayılmış şeyi sökmek kolay, uşağum.”  → `n07`
`n05s` *Her levhanın altına yeni bir tahta çakılmış: ‘Alacak devredildi — Gülek’. Rüstem’in kâtibi, sen gelmeden kıçları saymış.*  → `n06s`
`n06s` **Reis Temel:** “Sattın, uşağum. ‘Yüzüne bakmak için zaman lazım’ demiştim; bakıyorum işte. Levha sökülür, borç sökülmez; borç şimdi Gülek’te.”  → `n06s2`
`n06s2` **Reis Temel:** “Yine de söküyoruz. Kıç çıplak kalsın ki herkes ipin nerede olduğunu görsün. Gözün gördüğüne ‘hayır’ demek kolaylaşır.”  → `n07`
`n07` *Tayfa kıçlara çıkar; her biri kendi levhasının çivisine kanca takar. Çiviler inler; ilk tahta kuru bir ‘tak’la düşer.*  → `n08`
`n08` *Altı levha iner. Yedincinin başında ihtiyar bir tayfa kancayı tutuyor ama çekmiyor; başparmağı numaranın üstünde.*  → `n09`
`n09` **Reis Temel:** “Dayı, kimse sana ‘sök’ demiyor. Levha senin; sökmek de senin, sökmemek de.”  → `n10`
`n10` *İhtiyar tayfa numarayı yoklar: ‘Babamın imzası bu. Kayığı ondan aldım, borcu da. Sökersem babamı sökerim.’*
  - ▸ **[Merhamet]** “Dursun levha, Dayı. Sökmemek de bir ‘hayır’dır; bu kıyıda hakkı var.” → `n10m`
  - ▸ **[Yiğitlik]** “Kancayı birlikte tutalım. İstediğin an bırak; ben bırakmam.” → `n10y`
  - ▸ **[Kurnazlık]** “Numarayı çizerim; levha dursun, kayıt bende kalsın.” → `n10k`
  - ▸ **[Hikmet]** “Levha borcun adı, babanın değil. Babanı levhada değil, omurgada ararsın.” → `n10h`
`n10m` **Reis Temel:** “Ha, bu doğru: ‘hayır’ın da hakkı var. Babama bu hakkı kimse tanımadı; Dayı’ya tanıyalım, uşağum.”  
  ↳ *etki:* ilişki Reis Temel +3  → `n11`
`n10y` *Kancayı birlikte çekersiniz. Tahta düşer; ihtiyar tayfa gözünü ovuşturur. ‘Toz,’ der. Kimse tozu sormaz.*  
  ↳ *etki:* ilişki Reis Temel +2  → `n11`
`n10k` **Reis Temel:** “Çiz bakalım. Yalnız çizdiğin kâğıt kimseyi bağlamasın, uşağum; Bekir de kâğıttan başladı.”  → `n11`
`n10h` *İhtiyar tayfa uzun susar; kancayı bırakır, levhaya dokunmadan başını sallar: ‘Sonra,’ der. ‘Bir gün.’ Yeter bu.*  
  ↳ *etki:* ilişki Reis Temel +2  → `n11`
`n11` **Reis Temel:** “Kıçlar kimi çıplak, kimi levhalı; hepsi kendi seçimi. Asıl iş şimdi: borç kayıklarının yerine borçsuz bir kayık. Adı Rıza Kayığı.”  → `n12`
`n12` **Reis Temel:** “Borç kayığı borcu taşır; bu yolcuyu taşıyacak. Binen adını söylemez, ücret ödemez. Ücret alırsam binen mecbur kalır; mecbur ‘evet’ sayılmaz.”  → `n13`
`n13` **Reis Temel:** “Soracağın var mı, uşağum? Zift soğumadan sor.”
  - ▸ **[Hikmet]** “Ücret yoksa kayık nasıl yürür?” *(bir kez)* → `n13a`
  - ▸ **[Kurnazlık]** “Bekir bunu ‘hayır’ diye kendi defterine yazarsa?” *(bir kez)* → `n13b`
  - ▸ “Başlayalım.” → `n14`
`n13a` **Reis Temel:** “Gidişte yolcu, dönüşte hamsi. Hamsi borç tanımaz, uşağum; kayık da tanımaz. Ücret yok ama kayık aç değil.”  → `n13`
`n13b` **Reis Temel:** “‘Hayır’ iki kelime, uşağum: biri sadaka, biri ‘olmaz’. Bekir birincisini deftere yazar; ben ikincisini kayığa.”  → `n13`
`n14` **Reis Temel:** “Rüzgâr Sivas’tan, Ankara’dan haber getirdi; sıra bende. Önce kayık, sonra oy, uşağum. Oy sözle değil, elle verilir.”
  ↳ *yönlendirme:* bayrak `flag_bekir_defter_sat` → `n16s` | bayrak `flag_qk_samsun` → `n16q` | varsayılan → `n16d`
`n16q` *Temel’in teknesinin kıçında levha yok; ahşapta açık renkli bir dikdörtgen kalmış. Tekne borçsuz, suya hafif oturuyor.*  → `n16q2`
`n16q2` **Reis Temel:** “‘Fenersiz Gece’ bitti, tekne nefes alıyor. Oyum bu yüzden rıza olur, ‘mecbur’ karışmaz. Yine de önce kayık, ha.”  → `n17`
`n16d` *Temel’in teknesinin kıçında levha duruyor; Temel gözünü ondan kaçırıyor. Tayfanın yarısı hâlâ imzalı.*  → `n16d2`
`n16d2` **Reis Temel:** “Teknem levhalı, uşağum; ‘Fenersiz Gece’ bitmedi. Borçlunun ‘evet’i rıza sayılmaz; Rıza Kanunu böyle der. Oy bekleyebilir.”
  - ▸ **[Yiğitlik]** “‘Fenersiz Gece’yi bitirmeden oy istemem; bitirip dönerim.” → `n16dx`
  - ▸ **[Merhamet]** “Kayığı yine de kuralım. (Temel’in oyu bugün çekimser kalır)” → `n17`
`n16dx` **Reis Temel:** “Doğru söz, uşağum. Tekne borçtan çıkınca gel; kayık kızakta bekler, kalafat sıcak.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`
`n16s` **Reis Temel:** “Oyuma gelince, uşağum: tayfamın imzaları Rüstem’in sandığında; ip onun elinde. Zorlanabilen ‘evet’ Mühür’de geçmez.”  → `n16s2`
`n16s2` **Reis Temel:** “Rıza Kanunu der: zorla alınan söner. Bu muhakemede oyum olmayacak. Kayık ayrı iş; onu yine kurarız.”
  - ▸ **[Merhamet]** “Oy ayrı, rıza ayrı. Kayık yine de sizin; yanındayım.” → `n16sm`  *etki:* ilişki Reis Temel +2
  - ▸ **[Kurnazlık]** “Çekimser de bir kayıttır. ‘Neden’ diye sorulacak; cevabı Rüstem verecek.” → `n16sk`
`n16sm` **Reis Temel:** “Yanımda durmak yeter. Mühür yanında duranı saymaz, ben sayarım, uşağum.”  → `n17`
`n16sk` **Reis Temel:** “Ha! Bir ‘çekimserim’i bile hesaba çevirdin. İyi öğrenci; kötü ustaya benzemesin yeter, uşağum.”  → `n17`
`n17` **Reis Temel:** “Kayığın gövdesi çamdan: reçine kendi derzini kapatır. Yirmi çam odunu lazım, uşağum; kızak boş, kalafat hazır.”
  - ▸ “Yirmi çam odunu getirdim. (20 çam odunu)” *(koşul: eşya `item_cam_odunu`×20)* → `n18`
  - ▸ “Henüz hazır değilim.” → `n17x`
`n17x` **Reis Temel:** “Çam rüzgârı sever, uşağum; acele eden kuru odun toplar. Yirmisi tamam olunca gel; kızak yerinde.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`

**Sahne 2 — Rıza Kayığı’nın inşası**

`n18` *Yirmi odunu kızağa dizersiniz. Balta, rende, buhar kazanı; ilk tahta ısınınca reçine kokusu bütün tersaneyi sarar.*  
  ↳ *etki:* − `item_cam_odunu`×20; ipucu-sunum `kayik_insa`  → `n19`
`n19` **Reis Temel:** “Çam kayın gibi bükülmez ama kendini kapatır: reçine derzi doldurur, kimse ‘kapat’ demeden. Rıza da böyle olmalı, ha.”  → `n19b`
`n19b` *Kızağın başında Cemil, babasının fenerini yanına koymuş, kıpırdamadan seyrediyor. Fener gündüz de yanıyor.*  → `n20`
`n20` *Omurga kızağa yatar. Temel çekici bir elden öbürüne geçirip sana bakar: ‘İlk çiviyi kim çakacak, uşağum?’*
  - ▸ **[Merhamet]** “İhtiyar Dayı çaksın; levhası yerinde ama eli omurgada.” → `n20m`
  - ▸ **[Yiğitlik]** “Sen çak, Temel. ‘Hayır’ı ilk diyen el ilk çiviyi hak eder.” → `n20y`
  - ▸ **[Kurnazlık]** “Cemil çaksın. Çocuk eline kimse ‘zorladılar’ diyemez.” → `n20k`
`n20m` *Dayı çiviyi alır, durur; Temel bu kez sormaz, gözüyle sorar. İhtiyar başını sallar; çivi tek vuruşta oturur.*  → `n21`
`n20y` **Reis Temel:** “Ben mi? ‘Hayır’ı bu ağızdan ilk kez duydular, ha. Çivi de ilk kez bu elden çıksın. Ver çekici, uşağum.”  → `n21`
`n20k` **Reis Temel:** “Kurnazlık bile iyiliğe çalışıyor bu kayıkta, ha. Cemil, gel oğlum; çivi senin, ‘evet’ de senin.”  → `n20k2`
`n20k2` *Cemil çekici iki eliyle kaldırır. Çivi girer; çocuk fenere dönüp bakar, babasına haber verir gibi.*  → `n21`
`n21` *Sonra her tayfa bir kaburga oturtur; çiviyi çakmadan önce Temel sorar: ‘İstiyor musun?’ İstemeyen çekilir; kimse bir şey demez.*  → `n21b`
`n21b` **Reis Temel:** “Soruyorum, uşağum: rıza yalnız imzada olmaz, çivide de olur. İstemeyenin elinde çivi yalpalar; kayık da bunu duyar.”  → `n23`
`n23` *Öğleden önce bordalar tamam. Reçine kalafata sürülür; kayığın kıçı bembeyaz ahşap: ne numara var, ne mühür.*  → `n24`
`n24` **Reis Temel:** “Kıç boş kalacak, uşağum. Bekir boş yerden korkar; yazı olmayan yerde kayıt da olmaz. Bana en güzel yer o.”  → `n30`

**Sahne 3 — Temel’in oyu; Bekir defterinin yankısı**

`n30` *Akşamüstü Rıza Kayığı kızakta ışıldıyor; tayfa kıyıda toplanmış. Gerilerde, ışık almayan bir köşede Ferhat Reis bekliyor.*  → `n30b`
`n30b` *İskelenin ucunda tespih sesi: Hacı Bekir, iki kâtibiyle. Kayığa uzun uzun bakar; bakışı boş kıçta takılır.*  → `n31`
`n31` **Tekne Ağası Hacı Bekir:** “Güzel kayık olmuş, evladım. Hayra el uzatan bu kıyıda ben varım; bu da hayırdan sayılır. Yalnız bir usul meselesi.”  → `n32`
`n32` **Tekne Ağası Hacı Bekir:** “Kayık bir hayır kurumuysa kayda geçsin: binen adını yazsın, ben gerekeni yapayım. Hayır kayıtsız olmaz, evladım.”  → `n33`
`n33` **Reis Temel:** “Hayır, Ağa.”  → `n34`
`n34` **Tekne Ağası Hacı Bekir:** “Hayırı geri çevirene ‘hayırsız’ derler, evladım. Ben sana demem; yalnız yazarım.”  → `n35`
`n35` **Reis Temel:** “Aynı kelime, iki mânâ, Ağa. Senin hayrın deftere yazılır; benimki kayığa: ‘Binen adını yazmaz.’ Kıç bu yüzden boş.”  → `n36`
`n36` **Tekne Ağası Hacı Bekir:** “Kefiller oy veriyormuş, evladım. Oy da bir imza; imza da borçtur. Bu kez hangi deftere yazılacaksın?”  → `n37`
`n37` **Reis Temel:** “Bu imzanın alacaklısı yok, Ağa. Avucumdaki ak iz kimseye borç yazmaz; bedelini ben ödüyorum, kimse bana yazmıyor.”  → `n40`
`n40` *Pruva halatı rıhtımın ucundaki bağlama taşına dolanmış: Kapı Taşı. Altı çentik, ortada yarım yuva. Temel avucunu ışığa çevirir.*
  ↳ *yönlendirme:* bayrak `flag_kefalet_samsun` → `n41a` | varsayılan → `n41b`
`n41a` *Taşın yüzünde RIZA yazısı kayın damarı gibi dallanmış; yuvadaki süt rengi film, avucundaki izle aynı hızda atıyor.*  → `n42`
`n41b` *Yazı sönük, film durgun. Taş bekliyor: kefilin ağzından çıkmamış söz taşta da yoktur.*  → `n42`
`n42` **Reis Temel:** “Bedelimi sayayım, uşağum; bu kez şakasız. Birincisi: teknem. Bekir’in hışmı ilk ona çarpar.”  → `n43`
`n43` **Reis Temel:** “İkincisi: tayfam. Yarısı bana küsebilir; ‘kefil olma’ diyenin hakkı var. Üçüncüsü: şakam. Muhakemede şakayla kaçamayacağım.”  → `n44`
`n44` *Temel gülümsemeye çalışır; olmaz. Dümene bakmaz, avucunu yuvaya bastırır. Süt rengi ışık parmak aralarından sızar.*
  ↳ *yönlendirme:* bayrak `flag_bekir_defter_sat` → `n46s` | bayrak `flag_qk_samsun` → `n46e` | varsayılan → `n46c`
`n46e` **Reis Temel:** “Oyumu veriyorum. Bir: rızam var, kimse zorlamadı. İki: bedelimi biliyorum, kimse saklamadı.”  → `n46e2`
`n46e2` **Reis Temel:** “Üç: bu kayıkta ‘evet’ ile ‘hayır’ aynı iskelede bekler; ikisini de taşırım. Bedelimi biliyorum: evet.”  
  ↳ *etki:* bayrak `flag_oy_samsun`; ipucu-sunum `oy_samsun`  → `n46e3`
`n46e3` **Ferhat Reis:** “Duydum. Fenersiz tayfa da tanıktır. İki fener.”  → `n46e4`
`n46e4` *Taşın yüzünde RIZA bir an kayın dalı gibi dallanır. Heybendeki pusulada Temel’in ışığı bir kat güçlenir; Bekir’in tespihi tek tane ilerler.*  → `n47`
`n46c` **Reis Temel:** “Evet diyemiyorum, uşağum. Levhalı teknenin ‘evet’i ‘mecbur’a benzer; böylesi rıza olmaz.”  → `n46c2`
`n46c2` **Reis Temel:** “Çekimserim. Defterde adım ‘katılmadı’ yazsın; yazsın. Kayık kızakta, taş yerinde. Bedeli bu.”  → `n46c3`
`n46c3` **Ferhat Reis:** “Duydum. Çekimser de söz. İki fener.”  → `n46c4`
`n46c4` *Taş susar; yuvadaki film durgun. Pusulada Temel’in ışığı ne parlar ne söner: bekliyor.*
  - ▸ **[Merhamet]** “Seni zora koşmam. Kayık yürüdükçe yeter.” → `n46c5`  *etki:* ilişki Reis Temel +3
  - ▸ **[Hikmet]** “Çekimser ‘karşı’ demek değildir. Öyle yazılsın.” → `n46c6`
`n46c5` **Reis Temel:** “Sağ ol, uşağum. Borç bir gün kapanır; kayık hep yürür.”  → `n47`
`n46c6` **Reis Temel:** “Yazarlar, yazmazlar; ben ‘karşı’ olmadığımı biliyorum. Taş da biliyor, ha. Gerisi deftere kalmış.”  → `n47`
`n46s` **Reis Temel:** “Evet diyemiyorum, uşağum; Rüstem’in sandığında imzalarım var. Zorlanabilen ‘evet’ Mühür’de geçmez: çekimserim.”  → `n46s2`
`n46s2` **Ferhat Reis:** “Duydum. Sandıkta imza var, kayıkta söz. İki fener.”  → `n46s3`
`n46s3` *Taş susar; yuvadaki film durgun. Pusulada Temel’in ışığı ne parlar ne söner. Bekir’in tespihi tek tane ilerler.*  → `n47`
`n47` **Reis Temel:** “Yüz on akçe, uşağum: çamın, emeğin, kızağın hakkı. Fener yağına da pay ayırdım; yağ çamdan çıkar.”  
  ↳ *etki:* +110 akçe  → `n48`
`n48` *Bekir tespihi ilerletir; kıyının bakışı üzerinde. Gitmeden birkaç söz bırakır, yalnız Temel’e değil, hepsine.*
  ↳ *yönlendirme:* bayrak `flag_bekir_defter_sat` → `n49s` | bayrak `flag_bekir_defter_ahi` → `n49a` | bayrak `flag_bekir_defter_yak` → `n49y` | varsayılan → `n49y`
`n49y` **Tekne Ağası Hacı Bekir:** “Defter yanalı günler oldu, evladım. Dün biri kapıma geldi: ‘Ağa, kalan üç akçem.’ Defter yok, o geldi. Bunu hesaba yazamadım.”  → `n49y2`
`n49y2` **Reis Temel:** “Yazma, Ağa. Yazılmayan hayır da hayırdır; belki ilk gerçek hayır budur.”  → `n49y3`
`n49y3` **Tekne Ağası Hacı Bekir:** “Muhakemede ‘defter nerede’ derlerse ‘yandı’ derim. Kim yalanlayacak, evladım?”  → `n49y4`
`n49y4` **Reis Temel:** “Cemil’in feneri yanıyor, İsmail uyuyor. Yazılmayan, olmayan demek değildir, Ağa.”  → `n50`
`n49a` **Tekne Ağası Hacı Bekir:** “Defter Ankara’da, Süleyman Usta’da. Hesap kapıdan sorulur; ben kapıya gelirim, evladım. Tespihim yanımda.”  → `n49a2`
`n49a2` **Tekne Ağası Hacı Bekir:** “Bilesin, evladım: ‘evladım’ dediklerimin hepsini kayda çevirmedim. Birkaçını sevdim. Temel’i de.”  → `n49a3`
`n49a3` **Reis Temel:** “Seviyorsan bırak, Ağa. Sevgi kayıt tutmaz; tutarsa tahsildar olur.”  → `n50`
`n49s` **Tekne Ağası Hacı Bekir:** “Defter Gülek’te, evladım. Rüstem Ağa benden iyi okuyor; tayfanın adları ona daha tatlı geliyor. Ben yalnız dostum artık.”  → `n49s2`
`n49s2` **Reis Temel:** “‘Yalnız dostum’ diyen, defterin yanına oturandır, Ağa. İki kâtip bir sandıkta; sandık da sigortalı.”  → `n49s3`
`n49s3` *Bekir cevap vermez; tespih bir tane ilerler, sonra durur. Kâtipleriyle iskeleyi terk eder.*  → `n50`
`n50` *Bekir’in kâtipleri iskeleden çekilir; tespih sesi karanlığa karışır. Geride kalan gölge ilerler: Ferhat, elinde söndürülmüş bir fener.*
  ↳ *yönlendirme:* bayrak `flag_kadirga_baris` → `n51b` | bayrak `flag_kadirga_dovus` → `n51d` | varsayılan → `n51n`
`n51b` **Ferhat Reis:** “Fener koduyla geldin, el açtın. Fenersiz unutmaz. İki fener.”  → `n52`
`n51d` **Ferhat Reis:** “Kılıç çektin, geçtin. Fenersiz unutmaz; ama Temel seni kayığa aldı. İki fener.”  → `n52`
`n51n` **Ferhat Reis:** “Seni sisten tanırım. Fenersiz unutmaz. İki fener.”  → `n52`
`n52` **Ferhat Reis:** “Kadırga her gece fenersiz yürür. Bir sis gecesi tayfam ‘mecburum’ dedi, çıktı; dönmedi. Üç fener.”  → `n52b`
`n52b` **Ferhat Reis:** “Bu kayıkta ücret yok. İyi. ‘Mecburum’ diyen binmesin. Bir fener.”  → `n53`
`n53` **Ferhat Reis:** “Gizli yol kefilsizdir; Rıza Kayığı açık yol. Kadırga yanında yürürse görünmesi gerek. Görünmek tehlikedir. Üç fener.”
  - ▸ **[Hikmet]** “Gizli yol da bir defter: kimin geçtiğini yalnız sen bilirsin. Bir gece açık yürü.” → `n53h`
  - ▸ **[Yiğitlik]** “Bu gece yak. Yanında dururum.” → `n53y`
  - ▸ **[Merhamet]** “Kadırgada her kürek yerinin bir adı var mı, Ferhat?” → `n53m`
`n53h` **Ferhat Reis:** “Doğru. Görünmezlik de tekeldir. İki fener.”  → `n54`
`n53y` **Ferhat Reis:** “Yanımda durmak. İlk kez. Bir fener.”  → `n54`
`n53m` **Ferhat Reis:** “Her kürek yerinin adı var; bir tanesi hariç. Onu kimseye vermedim. Bir fener.”  → `n54`
`n54` *Akşam çöker. Rıza Kayığı kızaktan kayar; su, boş kıçı ilk kez yutar. Cemil, babasının fenerinden yakılmış bir fitili pruvaya uzatır.*  → `n55`
`n55` **Reis Temel:** “Gecenin fenerini yakalım, uşağum; kadırga bu kez bizi bulsun.”  
  ↳ *etki:* **Perde biter** `sp_52_riza_kayigi`

#### `dlg_sp53_sirrin_sofrasi` — Sırrın Sofrası

*Perde:* `sp_53_sirrin_sofrasi` · *Yer:* `node_gulek_hani` · *Başlangıç:* `n01` · *89 düğüm, 29 seçenek, 1539 sözcük (≈ 10.6 dk)* · Mağara ağzında alçak sofra (boş minder = uyuyanlar). Belkıs ‘sır mı şifa mı’ sorusunu sorar; sır / yalan / rıza ağırlıkları; Selin’in Defne sorusu (‘söyleyemem’ ≠ ‘bilmiyorum’); ikinci tebliğ (ahitten çekilme + Üç Damga Sigortası; aynı el) ‘Söyleyemem.’ ile yanıtlanır; ‘Yılanın Sözü’ (q_kefalet_mersin) bitmemişse Belkıs çekimser kalır (muhafız öldürüldüyse ek koşul: kefilsiz bir aileye bir gece kapı). 30 dağ kekiği + 5 ay çiçeğiyle şerbet pişer; Şahmaran izi D07 sonucuna göre belirir. Belkıs eşik taşında oyunu verir (`flag_oy_mersin`); Ali tanıktır ve dördüncü günün sözünü söyler (oğlu kapı için avucunu bastı); Murad’ın Belkıs’a borcu sofrada ödenecek. Kanca: ‘Mağara sözünü unutmaz; ama paylaşılan söz unutulmaz.’


**Sahne 1 — Mağara sofrası: Belkıs’ın tarif sorusu**

`n01` *Gülek Hanı’nın arkası. Pullu kapının önüne alçak bir sofra kurulmuş: dört minder, bir boş yer, ortada soğuk bir bakır kazan.*  → `n02`
`n02` **Şahmaran İzci Belkıs:** “Otur. Boş minder uyuyanların; dolu olanlar tanık. Mağara bugün konuşuyor, bu kez ben de.”  → `n03`
`n03` **Baharatçı Selin:** “Kazan soğuk ama ortalık sıcak, kardeşim. Belkıs yirmi dört yılda ilk kez bir şey vermeye hazırlanıyor; baharat bile heyecanlı.”  → `n04`
`n04` **Toroslu Yörük Ali:** “Hoş geldin, misafir. Yol atı da bekler, sofra da. Önce Belkıs söylesin; ocağın bedelini sona saklarım.”  → `n05`
`n05` **Şahmaran İzci Belkıs:** “Bir tarifim var: uyuyanı aç bırakmayan şerbet. Ay çiçeği, dağ kekiği, bir de ninemden kalan el. Yirmi dört yıldır yalnız benim dilimde.”  → `n06`
`n06` **Şahmaran İzci Belkıs:** “Saklarsam uyuyanlar tek tek solar. Verirsem Rüstem’in kâtibi yazar, sigortalar, satar. Sır mı şifa mı: hangisine borçluyum?”
  - ▸ **[Hikmet]** “Sır da şifa da seni değil, uyuyanı bağlar. Tarif kimin malı? Önce onu çöz.” → `n06h`
  - ▸ **[Merhamet]** “Uyuyan sır beklemez. Ver; Rüstem’i ben karşılarım.” → `n06m`
  - ▸ **[Kurnazlık]** “Rüstem’e eksik tarif ver, tamamını uyuyanlara sakla. (Yarım doğru söylersin)” → `n06k`
  - ▸ **[Yiğitlik]** “Rüstem’in kâtibi kapıya gelirse geri çeviririm. Sen yalnız ver.” → `n06y`
`n06h` **Şahmaran İzci Belkıs:** “‘Kimin malı’… Ninem derdi: emanet taşıyanda durur, sahibi muhtaçtır. Ben taşıyanım; sahibi uyuyanlar. Kimse bunu hatırlatmamıştı.”  → `n07`
`n06m` **Şahmaran İzci Belkıs:** “Karşılamak kolay söylenir; Rüstem’in kâğıdı koşar, merhamet yürür. Yine de niyetini tarttım, hafif gelmedi.”  
  ↳ *etki:* ilişki Şahmaran İzci Belkıs +2  → `n07`
`n06k` **Şahmaran İzci Belkıs:** “Parça ayırmak sanatım; eksiği tam diye sunmak yalandır. Eksik olduğunu söyleyerek verirsem sır olur, söylemezsem yalan. Yılan farkı duyar.”  → `n07`
`n06y` **Şahmaran İzci Belkıs:** “Kapıyı tutmak senin işin, vermek benim. Vermek, saklamayı bilen için saklamaktan zordur.”  → `n07`
`n07` **Şahmaran İzci Belkıs:** “Üç ağırlık var: sırrı çalarsan hırsızlık, zorla alırsan eziyet, rızayla verirsem sofra. Yılan üçünü de ayırır.”  → `n08`
`n08` **Baharatçı Selin:** “Benim de bir sırrım var, canım. Kuzenim Defne’nin ulakları yıllardır kapımdan geçti: poşet, not, kekik kokusu. Burnum bildi, ağzım sormadı.”  → `n09`
`n09` **Baharatçı Selin:** “Sen biliyorsun, değil mi? Yüzünde ‘biliyorum’ var. ‘Sormadım’ yükünü artık taşıyamıyorum. Anlat bana.”
  - ▸ **[Hikmet]** “Biliyorum. Söyleyemem; sır onun. Ona sor, o anlatsın.” → `n09h`
  - ▸ **[Merhamet]** “Sormadığın için değil, korumak istediği için söylemedi.” → `n09m`
  - ▸ **[Kurnazlık]** “Bilmiyorum. (Selin’i atlatırsın; Belkıs yalanı duyar)” → `n09k`
`n09h` **Baharatçı Selin:** “‘Söyleyemem’… ‘Bilmiyorum’ deseydin kırılırdım. Güzel söz, kardeşim. Sormak bana düşüyor; burnum yerine ağzımı kullanacağım.”  
  ↳ *etki:* ilişki Baharatçı Selin +3  → `n09h2`
`n09h2` **Şahmaran İzci Belkıs:** “Doğru söz. Yılan da duydu.”  
  ↳ *etki:* ilişki Şahmaran İzci Belkıs +3  → `n10`
`n09m` **Baharatçı Selin:** “Korumak… Saklamakla çoğu zaman aynı şey; dışarıda kalan için hiç değil. Yine de sağ ol, kardeşim; yarım da olsa su gibi geldi.”  
  ↳ *etki:* ilişki Baharatçı Selin +2  → `n10`
`n09k` **Baharatçı Selin:** “Bilmiyorsun. Kokun öyle demiyor, kardeşim; ama sormamayı öğrendim, saygı duyarım.”  → `n09k2`
`n09k2` **Şahmaran İzci Belkıs:** “‘Bilmiyorum’ yalandır; ‘söyleyemem’ sırdır. Aradaki farkı bilirdin. Bu kez seçmedin.”  
  ↳ *etki:* ilişki Şahmaran İzci Belkıs -3  → `n10`
`n10` *Pullu kapıda bir şey çınlar. Gülek Hanı’nın kapıcısı, kırmızı balmumlu bir zarfla sofranın eşiğinde durur; içeri adım atmaz.*  → `n11`
`n11` *Belkıs zarfı koklar, mührü bir kez çevirir. İçinde altı satır: sola yatık, ölçülü bir el. Aynı el.*  → `n12`
`n12` **Şahmaran İzci Belkıs:** “‘Şahmaran ahdinden çekilen kefilin adı ve mağarası Üç Damga Sigortası kapsamına alınır; liste Başkâtiplik sandığında saklanır.’”  → `n13`
`n13` **Şahmaran İzci Belkıs:** “Liste. Yirmi dört yıl kimsenin eline geçmedi; şimdi sandık, sigorta, mühür. ‘Koruma’ diyorlar. Sayılan bir gün satılır.”
  - ▸ **[Hikmet]** “Cevabın ‘söyleyemem’ olsun: yalan değil, sır.” → `n13h`
  - ▸ **[Yiğitlik]** “Zarfı kapıcının yüzüne fırlat. (Konsey’e meydan okursun)” → `n13y`
  - ▸ **[Kurnazlık]** “Çekilmiş gibi yap, listeyi başka yere sakla. (Yılan yalanı duyar)” → `n13k`
  - ▸ **[Merhamet]** “Listede aileler var. Önce onlara sor.” → `n13m`
`n13h` **Şahmaran İzci Belkıs:** “‘Söyleyemem.’ Kısa, doğru, kimseyi yalancı etmeyen cevap. Mağara bunu sever.”  → `n14`
`n13y` **Şahmaran İzci Belkıs:** “Fırlatmak gürültüdür; sır sessizdir. Kapıcı kâğıdın kuludur, sahibi değil. Cevabı sessizce yazarım.”  → `n14`
`n13k` **Şahmaran İzci Belkıs:** “Çekilmiş gibi yapmak yalan; yalanla korunan sır, sırrın ölüsüdür. Yazmam. Cevabım yine ‘söyleyemem’.”  
  ↳ *etki:* ilişki Şahmaran İzci Belkıs -3  → `n14`
`n13m` **Şahmaran İzci Belkıs:** “Liste benim değil, onlarındır. Her kapıyı tek tek çalacağım; adını verenin adı çıkar, vermeyenin adı mağarada kalır.”  
  ↳ *etki:* ilişki Şahmaran İzci Belkıs +3  → `n14`
`n14` *Belkıs zarfın arkasına tek satır yazar: ‘Söyleyemem. — B.’ Kapıcı mührüne bakmadan geri çekilir.*
  ↳ *yönlendirme:* bayrak `flag_defter_kopya` → `n14c` | varsayılan → `n15`
`n14c` **Şahmaran İzci Belkıs:** “Gülek’te kopyaladığın defter sende: Konsey’in saydıkları sende, sayılmayanlar bende. İkisi birleşirse tablo tamam; benimki rızayla.”
  - ▸ **[Hikmet]** “Önce onların rızası; kopya bekler.” → `n14h`  *etki:* ilişki Şahmaran İzci Belkıs +2
  - ▸ **[Yiğitlik]** “Kopyayı Muhakeme’ye ben taşırım; liste sende kalsın.” → `n14y`
`n14h` **Şahmaran İzci Belkıs:** “Beklemek de taşımaktır. Yılan bunu bilir.”  → `n15`
`n14y` **Şahmaran İzci Belkıs:** “Taşırsın. Yalnız dikkat: kopya kimin elindeyse onun tarafı olur; sırrın tarafı yoktur.”  → `n15`
`n15` **Şahmaran İzci Belkıs:** “Şerbeti vereceğim. Mağara, ad ve kapı yine saklı kalacak. Şifa paylaşılır, kapı saklanır; ikisi çelişmez.”  → `n16`
`n16` **Şahmaran İzci Belkıs:** “Şerbet bir iş, oy ayrı iş. Oyumu söz tartar; sözü yürüyen kefile oy da yürür.”
  ↳ *yönlendirme:* bayrak `flag_qk_mersin` → `n16q` | bayrak `flag_sahmaran_oldur` → `n16do` | varsayılan → `n16dd`
`n16q` **Şahmaran İzci Belkıs:** “Rüstem’in casusuna ‘söyleyemem’ dediğini duydum; yılan da duydu. Söz yürümüş. Oyumu tartmaya hazırım.”  → `n17`
`n16dd` **Şahmaran İzci Belkıs:** “‘Yılanın Sözü’ bitmedi: Rüstem’in casusuna ‘söyleyemem’ demeden oy yürümez. Şerbeti yine veririm; oy bekler.”
  - ▸ **[Yiğitlik]** “Sözü yürütmeden oy istemem; yürütüp dönerim.” → `n16dx`
  - ▸ **[Merhamet]** “Uyuyanlar beklemesin; şerbeti pişirelim. (Belkıs’ın oyu bugün çekimser kalır)” → `n17`
`n16do` **Şahmaran İzci Belkıs:** “Muhafızı öldürdün; koşulum duruyor: kefilsiz bir aileye bir gece kapını aç. O kapı açılmadan oy tartılmaz; şerbet tartılır.”
  - ▸ **[Yiğitlik]** “Kapıyı açmadan oy istemem; açıp dönerim.” → `n16dx`
  - ▸ **[Merhamet]** “Uyuyanlar beklemesin; şerbeti pişirelim. (Belkıs’ın oyu bugün çekimser kalır)” → `n17`
`n16dx` **Şahmaran İzci Belkıs:** “Doğru söz. Söz yürüyünce gel; mağara bekler, ben de. Kazan yerinde.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`
`n17` **Şahmaran İzci Belkıs:** “Kazan hazır. Ay çiçeği beş dal, dağ kekiği otuz dal; ikisi de eksiksiz gelmeli.”
  ↳ *yönlendirme:* eşya `item_ay_cicegi`×5 → `n17g` | varsayılan → `n17e`
`n17g` **Şahmaran İzci Belkıs:** “Ay çiçeği tamam. Kekik otuz dal olmalı; ne bir fazla ne bir eksik.”
  - ▸ “Otuz dal dağ kekiği getirdim. (30 dağ kekiği; 5 ay çiçeği)” *(koşul: eşya `item_dag_kekigi`×30)* → `n18`
  - ▸ “Henüz hazır değilim.” → `n17x`
`n17e` **Şahmaran İzci Belkıs:** “Ay çiçeği eksik: beş dal gerek; kekik de otuz dal. İkisi tamam olunca gel; kazan yerinde, mağara da.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`
`n17x` **Şahmaran İzci Belkıs:** “Kekik sabırsızı sevmez, ay çiçeği hiç sevmez. Otuz dal, beş çiçek; hazır olunca gel.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`

**Sahne 2 — Şerbet pişirme**

`n18` *Otuz dal kekiği ve beş ay çiçeğini kazanın yanına dizersin. Belkıs ateşi üfler; mağaranın nefesi alevi yatırıp kaldırır.*  
  ↳ *etki:* − `item_dag_kekigi`×30; − `item_ay_cicegi`×5; ipucu-sunum `serbet_kazan`  → `n19`
`n19` **Şahmaran İzci Belkıs:** “Kekik ezilir, kırılmaz: kırarsan acısı çıkar, ezersen kokusu. Sır da böyle taşınır; sıkarsan ısırır, gevşetirsen kaçar.”  → `n20`
`n20` **Şahmaran İzci Belkıs:** “Ay çiçeği ışık görmeden doğranır; açığa çıkarsa şifası uçar. Şifa da saklanır, evet, ama yalnız pişene kadar.”  → `n21`
`n21` **Şahmaran İzci Belkıs:** “Karıştıran şerbetin ilk tanığıdır. Kim karıştıracak?”
  - ▸ **[Yiğitlik]** “Ateşi ben tutarım; karıştırmayı sen yap, Belkıs.” → `n21y`
  - ▸ **[Kurnazlık]** “Selin tatsın; burnu yalan kaldırmaz.” → `n21k`
  - ▸ **[Merhamet]** “Ali karıştırsın; çadırındaki uyuyan için.” → `n21m`
  - ▸ **[Hikmet]** “Tarif dille mi öğrenilir, elle mi? Önce onu söyle.” → `n21h`
`n21y` **Şahmaran İzci Belkıs:** “Ateş tutmak da karıştırmaktır. Yılan sabırsız eli sevmez ama sağlam eli sever.”  → `n22`
`n21k` **Baharatçı Selin:** “Baharat yalan söylemez, ben de: tuz bir tutam fazla, bal bir damla eksik. Düzeltmem, canım; ninenin eli böyle konuşmuş.”  → `n22`
`n21m` **Toroslu Yörük Ali:** “Çadırdaki için mi? Bildin, misafir. Karıştırırım; elim titrer ama şerbet titrek olmaz, ocak bilir.”  
  ↳ *etki:* ilişki Toroslu Yörük Ali +3  → `n22`
`n21h` **Şahmaran İzci Belkıs:** “Elle; dil unutur, el unutmaz. Herkes elle öğrenecek: sırrı anlatarak değil yaptırarak vermek, ahdin en eski usulü.”  → `n22`
`n22` *Kazanın yüzü önce ay gibi donuk, sonra sedefin içi gibi parlar. Buhar yukarı çıkarken pul pul dizilir: Şahmaran’ın izi.*
  ↳ *yönlendirme:* bayrak `flag_sahmaran_panzehir` → `n22p` | bayrak `flag_sahmaran_soz` → `n22s` | bayrak `flag_sahmaran_oldur` → `n22o` | varsayılan → `n22d`
`n22p` *Cebindeki mat yeşil pul ısınır; kazandaki desene kendiliğinden oturur. Mağara seni muhafızın şifacısı diye tanıdı.*  → `n23`
`n22s` *Pullu kapının ardından uzun, yumuşak bir ıslık yükselir: mağara sözü hatırlıyor, sen de. Söz yürüyor.*  → `n23`
`n22o` *Desen yarım kalır; pulların bir yanı sönük. Belkıs bakmaz bile ama eli kazanın kenarında uzun kalır.*  → `n23`
`n22d` *Desen bir an görünür, buharla dağılır. Belkıs ‘geçici’ der; mağara beklemeyi bilir.*  → `n23`
`n23` **Baharatçı Selin:** “Tadına baktım, kardeşim: tatlı, tuzlu, acı, bir de kendi tadı. Bu şerbette kendi tadı ‘paylaşılmış olmak’. Baharat bunu bilir.”  → `n24`
`n24` **Şahmaran İzci Belkıs:** “Tarif artık yalnız benim değil. Kâğıda geçmez; elden ele, ağızdan ağıza gider. Yazılan satılır; yapılan çoğalır.”  → `n25`
`n25` **Şahmaran İzci Belkıs:** “Saklamak yalan değildi, paylaşmak da değil. Yalan, paylaştım deyip saklamak ya da sakladım deyip satmaktır. Ben bugün paylaşırım.”  → `n30`

**Sahne 3 — Belkıs’ın oyu; Ali’nin misafirlik hikâyesi**

`n30` *Akşam çöker. Pullu kapının eşiğinde bir taş: altı çentik, ortada yarım yuva. Belkıs avucunu ışığa çevirir; ak iz yaşam çizgisinin üstünde.*
  ↳ *yönlendirme:* bayrak `flag_kefalet_mersin` → `n31a` | varsayılan → `n31b`
`n31a` *Taşın yüzünde SIR yazısı pul pul parlıyor; yuvadaki süt rengi film, avucundaki izle aynı hızda atıyor.*  → `n32`
`n31b` *Yazı sönük, film durgun. Taş bekliyor: kefilin ağzından çıkmamış söz taşta da yoktur.*  → `n32`
`n32` **Şahmaran İzci Belkıs:** “Bedelimi sayarım, saklamam. Birincisi: tarif. Rüstem’in kâtibi de yazacak; yazılanın satılacağını bilerek veriyorum.”  → `n33`
`n33` **Şahmaran İzci Belkıs:** “İkincisi: mağaranın sessizliği; pullar ilk kez oy gürültüsü duyacak. Üçüncüsü: liste; adı yalnız sahibinin rızasıyla çıkar.”  → `n34`
`n34` *Belkıs avucunu yuvaya bastırır. Süt rengi ışık parmak aralarından sızar; Ali elini havada gezdirir, Selin soluğunu tutar.*
  ↳ *yönlendirme:* bayrak `flag_qk_mersin` → `n34q` | varsayılan → `n35c`
`n34q` *Taş ağır ağır ısınır; yılan bekler.*
  ↳ *yönlendirme:* bayrak `flag_sahmaran_oldur` → `n35eo` | varsayılan → `n35e`
`n35eo` **Şahmaran İzci Belkıs:** “Muhafızı öldürdün, kapıyı da açtın. İkisi de mağarada kalır, birbirine yaslı. Tartıldı; oyum verilir.”  → `n35e`
`n35e` **Şahmaran İzci Belkıs:** “Oyumu veriyorum. Bir: rızam var, kimse zorlamadı. İki: bedelimi biliyorum, kimse saklamadı.”  → `n35e2`
`n35e2` **Şahmaran İzci Belkıs:** “Üç: sır artık benim değil, rızanın; rızayla açılan kapıya ‘kilit’ denmez, ‘eşik’ denir. Muhakeme gelsin.”  
  ↳ *etki:* bayrak `flag_oy_mersin`; ipucu-sunum `oy_mersin`  → `n35e3`
`n35e3` **Toroslu Yörük Ali:** “Duydum. Misafir tanıktır; yılan da. Kimse zorlamadı, ocak şahit.”  → `n35e4`
`n35e4` *Taşın yüzündeki SIR pul pul parlar; mağaranın derininden uzun bir nefes çıkar. Pusulada Belkıs’ın ışığı, en soluk olan, artık soluk değil.*  → `n36`
`n35c` **Şahmaran İzci Belkıs:** “Oyumu veremem. Yılan söz yürümeden oy yürütmez; yarım söz yarım oydur, yarım oy ahdi bozar.”  → `n35c2`
`n35c2` **Şahmaran İzci Belkıs:** “Çekimserim. Deftere ‘katılmadı’ yazsınlar. Şerbet verildi, kapı örtülü kaldı; bedeli bu.”  → `n35c3`
`n35c3` **Toroslu Yörük Ali:** “Duydum. Çekimser de söz, misafir. Ocak ağırlar, hesap sormaz.”  → `n35c4`
`n35c4` *Taş susar; yuvadaki film durgun. Pusulada Belkıs’ın ışığı ne parlar ne söner: bekliyor.*
  - ▸ **[Merhamet]** “Seni zora koşmam. Şerbet de bir yürek sayılır.” → `n35c5`  *etki:* ilişki Şahmaran İzci Belkıs +3
  - ▸ **[Hikmet]** “Çekimser ‘karşı’ demek değildir. Öyle yazılsın.” → `n35c6`
`n35c5` **Şahmaran İzci Belkıs:** “Şerbet oy olmaz ama yürek olur. Kabul ettim; yılan yüreği sayar.”  → `n36`
`n35c6` **Şahmaran İzci Belkıs:** “Yazarlar, yazmazlar. Ben karşı olmadığımı biliyorum, taş da biliyor. Gerisi deftere kalmış.”  → `n36`
`n36` **Baharatçı Selin:** “Ben de söz vereyim: tarif tezgâhlarımdan fiyatsız yürür; ilk kâse Defne’ye. Soracağım: ‘ne yapıyorsun’ değil, ‘nasıl yardım edeyim’.”  → `n36b`
`n36b` *Ali bakırın yanına çömelir; elini yine havada gezdirir, görünmez bir yele okşar gibi.*
  ↳ *yönlendirme:* bayrak `flag_tanik_ali` → `n37a` | varsayılan → `n37b`
`n37a` **Toroslu Yörük Ali:** “Dördüncü günü sana anlatmıştım, misafir. Belkıs’la Selin de duysun; tanık çoğaldıkça yük hafifler. Misafire üç gün sorulmaz.”  → `n38`
`n37b` **Toroslu Yörük Ali:** “Çadırdaki uyuyanı andın, sormadın. Misafire üç gün sorulmaz; o üç gün kapı onun kefilidir. Bu sofrada söyleyeyim.”  → `n38`
`n38` **Toroslu Yörük Ali:** “Konsey kefili yazar, kapıyı yazmaz. Kara Kış’tan sonra kâtipler ikinci kez geldi: ‘Kapı açık kalabilir; bir kefil avucunu bassın.’”  → `n39`
`n39` **Toroslu Yörük Ali:** “Ben ‘basmam’ dedim. Oğlum benden önce davrandı: ‘Baba, kapı açık kalsın.’ Avucunu bastı. Üçüncü gün uyudu.”  → `n40`
`n40` **Toroslu Yörük Ali:** “Kapıyı açık tuttum; bedelini söylemedim. Söylersem ‘kapı için oğul sattım’ demiş olurum. Sattım mı, misafir? Hâlâ tartıyorum.”
  - ▸ **[Merhamet]** “Kimse ona ‘istiyor musun’ diye sormadı. Yük sana da haksız bindi.” → `n40m`
  - ▸ **[Hikmet]** “Kapıyı kâğıt değil, o avuç açık tuttu. Bedel onun, borç kâğıdın.” → `n40h`
  - ▸ **[Yiğitlik]** “O kâğıdı bastıran eli Muhakeme’de bulacağım.” → `n40y`
  - ▸ **[Kurnazlık]** “Kâğıtta hangi mühür vardı? Muhakeme’de işe yarar.” → `n40k`
`n40m` **Toroslu Yörük Ali:** “Sormadılar… Belkıs’ın sofrasında bu soru var; kâtibin kâğıdında yoktu. Bunu bir kez duymak, yirmi dört kışa değdi.”  
  ↳ *etki:* ilişki Toroslu Yörük Ali +3  → `n41`
`n40h` **Toroslu Yörük Ali:** “Bedel onun, borç kâğıdın… Bir kez daha söyle, misafir; kulağım alışsın.”  
  ↳ *etki:* ilişki Toroslu Yörük Ali +2  → `n41`
`n40y` **Toroslu Yörük Ali:** “Bul; ama önce şerbeti götür. Hesap yarın, uyku bugün.”  → `n41`
`n40k` **Toroslu Yörük Ali:** “Kırmızı; altında ad yoktu. Kokusu bende kaldı: balmumu, mürekkep, soğuk bir el. Muhakeme’de bunu söylerim.”  → `n41`
`n41` **Toroslu Yörük Ali:** “Şerbetten bir kâse götürürüm. Yirmi dört yıldır yoğurt suyuyla yaşıyor; ilk kez tatlı bir şey tadacak. Kapıda mum yanık kalır.”  → `n42`
`n42` **Şahmaran İzci Belkıs:** “Murad bana bir söz borçlu: sırrı yalnız taşıttı, ‘yanında duracağım’ dedi, duramadı. Borç sofrada ödenir; bir minder ona ayrılacak.”  → `n43`
`n43` **Şahmaran İzci Belkıs:** “Şerbetin payı yüz on akçe: kazanın, kekiğin, sabrın hakkı. Ortaktan pay alınmaz, ortağa pay verilir; sen bu sofranın ortağısın.”  
  ↳ *etki:* +110 akçe  → `n44`
`n44` **Şahmaran İzci Belkıs:** “Mağara sözünü unutmaz; ama paylaşılan söz unutulmaz.”  
  ↳ *etki:* **Perde biter** `sp_53_sirrin_sofrasi`

#### `dlg_sp54_vaktin_feneri` — Vaktin Feneri

*Perde:* `sp_54_vaktin_feneri` · *Yer:* `node_aydin` · *Başlangıç:* `n01` · *92 düğüm, 19 seçenek, 1388 sözcük (≈ 9.6 dk)* · Fener kulesinin dibinde 6 tunç külçeyle kafes dökümü; Eleni’nin ‘tek başına’ yalanı çatlar. ‘Fener Yağı’ (q_kefalet_aydin) bitmemişse Eleni’nin oyu çekimser kalır. Gece Nusret ile Ayşe fenere çıkar; oyuncu tek söz söyler (tanık sahnesi) ve Nusret Büyük Defter’i açar: 187 Kostas (‘hayırsever’ = Eleni; aynı sütunda 61 ‘hayırsever’ daha), 212 Hasan (bakım şişesine örtülü bedel), 114 Hümeyra (ödeyen ‘Gölge’), 129 Rabia (Nusret’in yarası), kenar notu ‘komşu payı’ (uyanış riski). Eleni bedeli birlikte ödemeyi kabul eder (‘Kostas’ın tayfaları’); oyunu verir (`flag_oy_aydin`); Nusret ilk kez kendi adıyla tanık imzalar. Kanca: ‘Hastalarımız huzurda diye düşünmek kolaydı.’


**Sahne 1 — Fenerin donanımı: 6 tunç külçe**

`n01` *Aydın rıhtımı. Fener kulesinin dibinde küçük bir döküm ocağı: altı kalıp, bir kova su, tebeşirle çizilmiş bir kafes planı.*  
  ↳ *etki:* ipucu-sunum `aydin_rihtim`  → `n02`
`n02` **Kaptan Eleni:** “Geldin. Şu sahanlığa güverte diyorum; güvertede yalan söylenmez, çıkarken ayakkabını sil.”  → `n03`
`n03` **Kaptan Eleni:** “Fener yanıyor ama kafesi ince. Rüzgâr tuz taşır, tuz tunçtan başka her şeyi yer. Altı külçe lazım.”
  ↳ *yönlendirme:* minRelationship={'npc_eleni': 60} → `n03a` | varsayılan → `n03b`
`n03a` **Kaptan Eleni:** “Bu kafes sensiz dökülmez, tayfa. Kimseye borcum yok, derdim; kafese bakınca o söz de çatlıyor.”  → `n05`
`n03b` **Kaptan Eleni:** “Bu kafes sensiz dökülmez, yabancı. Kimseye borcum yok, derdim; kafese bakınca o söz de çatlıyor.”  → `n05`
`n05` *Eleni eldivenini çıkarır. Dümen kabzasının bastığı yerde, yaşam çizgisini kesen soluk beyaz bir iz var: Kefil’in avucu.*  → `n06`
`n06` **Kaptan Eleni:** “Dökümden önce oyum için bir hesap: fenerin üç gecesi. Sayalım.”
  ↳ *yönlendirme:* bayrak `flag_qk_aydin` → `n06q` | varsayılan → `n06d`
`n06q` **Kaptan Eleni:** “Üç gece yandı: yağı sen getirdin, fitili sen ayarladın, nöbeti yarı yarıya tuttuk. İlk kez sabaha kadar uyudum.”  → `n10`
`n06d` **Kaptan Eleni:** “Üç gece tamam değil: yağ var, fitil var, nöbet hâlâ tek kişilik. Fener üç gün yanık kalmadan oyum tartılmaz.”
  - ▸ **[Yiğitlik]** “Fener üç gün yanmadan oy istemem; yağla fitili getirip dönerim.” → `n06dx`
  - ▸ **[Merhamet]** “Fener beklemesin; dökelim. (Eleni’nin oyu bugün çekimser kalır)” → `n10`
`n06dx` **Kaptan Eleni:** “Doğru söz. Yağ iskelede, fitil sandıkta; nöbet tek olmasın. Ocak yerinde, ben de.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`
`n10` **Kaptan Eleni:** “Altı külçe tunç. Kalıplar hazır; külçe ocağa girince geri dönüş yok.”
  - ▸ “Altı külçe tunçla geldim. (6 tunç külçe)” *(koşul: eşya `item_tunc_kulce`×6)* → `n11`
  - ▸ “Henüz hazır değilim.” → `n10x`
`n10x` **Kaptan Eleni:** “Tunç sabırsızı beklemez; ocak da. Külçeler tamam olunca gel.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`
`n11` *Altı külçeyi ocağa bırakırsın. Eleni körüğe asılır; kızıl bir nehir kalıplara akar, kıyıdaki martılar susar.*  
  ↳ *etki:* − `item_tunc_kulce`×6; ipucu-sunum `tunc_dokum`  → `n12`
`n12` **Kaptan Eleni:** “Tunç ısınırken konuşulur, soğurken susulur. Biri ‘neden tek başına’ diye sorsaydı, ‘kimseye yük olmak istemem’ derdim.”  → `n13`
`n13` **Kaptan Eleni:** “Yanlış cevapmış. Yük olmaktan değil, yük vermekten korkuyormuşum: verirsem borç doğar sanıyordum.”
  ↳ *yönlendirme:* bayrak `flag_matteo_itiraf` → `n13a` | varsayılan → `n13b`
`n13a` **Kaptan Eleni:** “Matteo kendi yükünü kendi ağzıyla söyledi. Ben kendiminkini saklıyorum. Güvertede ayıp bende.”  → `n14`
`n13b` **Kaptan Eleni:** “Matteo yükünü isteyerek söylemedi; ben de söylemedim. Aynı halatın iki ucuyuz, ikimiz de çözülmekten korkuyoruz.”  → `n14`
`n14` **Kaptan Eleni:** “Kalıplar dolana dek vakit var. Sor; ama kısa sor, tunç beklemez.”
  - ▸ **[Merhamet]** “Kostas nasıl biriydi?” *(bir kez)* → `n20k`
  - ▸ **[Hikmet]** “Neden tunç? Demir daha ucuz.” *(bir kez)* → `n20t`
  - ▸ **[Kurnazlık]** “Nusret bu gece neden gelecek?” *(bir kez)* → `n20n`
  - ▸ **[Yiğitlik]** “Gelmezse onu ben götürüp getiririm.” *(bir kez)* → `n20y`
  - ▸ “Kalıplar doldu; devam edelim.” → `n21`
`n20k` **Kaptan Eleni:** “Kostas yelkeni toplar, ben dümeni tutardım. Gece nöbetinde hep aynı türküyü mırıldanırdı; sözünü bilmem. Hâlâ kulağımda.”  → `n14`
`n20t` **Kaptan Eleni:** “Demir pas tutar; tunç tuzla yaşlanır ama kırılmaz. Kefil gibi: eskir, taşır, yük aldıkça sesi güzelleşir.”  → `n14`
`n20n` **Kaptan Eleni:** “Kefil adını yazan el, yatak adını da yazar. Nusret iki satırı aynı mürekkeple yazdığını bu gece görecek.”  → `n14`
`n20y` **Kaptan Eleni:** “Getirmene gerek yok. Dik merdiveni kendi ayağıyla çıkan, kendi sözünü de çıkarır.”  → `n14`
`n21` *Kalıplar soğuyunca tunç kafesi kuleye vidalarsın. Fener ilk kez kendi gövdesine yaslanır gibi parlar; ışık rıhtımı tarar.*  → `n30`

**Sahne 2 — Nusret’le gece görüşmesi: kayıtları aç ya da kapat**

`n30` *Gece. Merdivenden ağır nefes ve kâğıt hışırtısı: Nusret defterini göğsüne bastırmış çıkıyor; arkasında incir sepetiyle Ayşe.*  → `n31`
`n31` **Kadı Nusret Efendi:** “Hukuken fener tebliği için geldim, Kaptan: kefil adı yerinde mi? Merdivenin bu kadar dik olduğunu kimse söylemedi.”  → `n32`
`n32` **Kaptan Eleni:** “Güverteye hoş geldin, Efendi. Burada yalan söylenmez; soluk alamayan zaten söyleyemez.”  → `n33`
`n33` **Zeytinci Ayşe:** “Efendi’nin fenere çıktığını gördüm, yavrum; peşinden geldim. İncir getirdim: sofrasız konuşma yarım kalır.”  → `n34`
`n34` **Kaptan Eleni:** “Efendi, Koğuş’ta rakam okudun, ad okumadın. Yüz seksen yedi: adıyla, sesli oku; kulağım duysun.”
  ↳ *yönlendirme:* bayrak `flag_kogus_goruldu` → `n34a` | varsayılan → `n34b`
`n34a` **Kadı Nusret Efendi:** “Koğuşu gördünüz, efendim; hukuken sorulacak bir şey kalmadı sanırdım.”  → `n35`
`n34b` **Kadı Nusret Efendi:** “Koğuşu görmediyseniz anlatmam gerekir, efendim; hukuken görmeyen soramaz.”  → `n35`
`n35` **Kadı Nusret Efendi:** “Hukuken kayıt ailesine açıktır, Kaptan; siz Kostas’ın ailesi değilsiniz. Defter Başkâtip’in; ben yalnız uygularım.”  → `n36`
`n36` **Kaptan Eleni:** “Kaç vakit daha ‘hukuken’ diyeceksin, Efendi? Kostas’la aynı yelkenin altında on yıl yattım; vicdanen tek ailesiyim.”  → `n37`
`n37` *Nusret gözlüğünü çıkarıp siler; camı değil zamanı siler. Ayşe ona bir incir uzatır; almaz.*  → `n38`
`n38` **Kadı Nusret Efendi:** “Huzur bir hizmettir, Kaptan. Sayfalar açılırsa huzur bozulur. Eksik söylemek yalan değildir.”  → `n39`
`n39` *Ayşe incirleri tek tek sayıyor; sesi hiç yükselmiyor.*  → `n39b`
`n39b` **Zeytinci Ayşe:** “Üç yıl baktım, Efendi; bakmanın bedelini de ödediğimi bilmiyordum. Bir incir ye; sonra konuşuruz.”  → `n39c`
`n39c` **Kadı Nusret Efendi:** “Anma gecesinden beri kulağımda bir cümle var, efendim.”
  ↳ *yönlendirme:* bayrak `flag_yedi_uyur_cevap` → `n39d` | varsayılan → `n39e`
`n39d` **Kadı Nusret Efendi:** “Kürsüye verdiğiniz cevap: ‘aç doyana dek’ ile ‘doydu’ aynı cümlede olamaz. Hukuken haklıydınız; kimseye söylemedim.”  → `n40`
`n39e` **Kadı Nusret Efendi:** “Meddahın ‘kendi rızalarıyla’ masalı: o satırı defterde bulamadım. Bulamayınca da susamadım, efendim.”  → `n40`
`n40` *Herkes sana bakıyor. Nusret’in elini deftere götürecek tek bir söz söyleyebilirsin.*
  - ▸ **[Merhamet]** “Yüz yirmi dokuzun bir adı vardı. Onun için aç.” → `n41m`
  - ▸ **[Hikmet]** “Eksik söylemek de yalandır, Efendi. Tamamlamak sana kalıyor.” → `n41h`
  - ▸ **[Yiğitlik]** “Okumazsan Muhakeme’de başkası okur; senin sesin olmadan.” → `n41y`
  - ▸ **[Kurnazlık]** “‘Açmak’ değil ‘okumak’. Aradaki hukuki farkı sen bilirsin.” → `n41k`
`n41m` **Kadı Nusret Efendi:** “Adı vardı… evet. Onu sona sakladım; sırası gelince söylerim. Hukuken değil, vicdanen açıyorum.”  
  ↳ *etki:* ilişki Kadı Nusret Efendi +4  → `n42`
`n41h` **Kadı Nusret Efendi:** “‘Her şeyi söylemedim’ demek kolay; ‘yalan söyledim’ demek zor. Aradaki sayfayı okuyacağım, efendim.”  
  ↳ *etki:* ilişki Kadı Nusret Efendi +3; Hikmet +2  → `n42`
`n41y` **Kadı Nusret Efendi:** “Başkası okursa daha çok acır, biliyorum. Okuyacağım; zorla değil, kaçamadığım için.”  
  ↳ *etki:* ilişki Kadı Nusret Efendi -2; Yiğitlik +2  → `n42`
`n41k` **Kadı Nusret Efendi:** “‘Okumak’… Hukuken kulak da bir tanıktır. Başkâtip’e ‘okundu’ yazarım, ‘açıldı’ yazmam. Yalan değil; yalnızca her şey değil.”  
  ↳ *etki:* Kurnazlık +2  → `n42`
`n42` *Nusret defteri açar. Sayfalar hışırdar; rakamlar ilk kez ses alır. Fener ışığı sütunları tarar: YATAK, KEFİL, AHİT, BEDEL.*  
  ↳ *etki:* bayrak `flag_nusret_kayit_acti`; ipucu-sunum `kayit_acildi`  → `n43`
`n43` **Kadı Nusret Efendi:** “Yüz seksen yedi: Kostas, tayfa. Kefil: kendisi. Ahit: Kaptan Eleni’nin vadesi. Bedel: ‘hayırsever’, her ay.”  → `n44`
`n44` **Kaptan Eleni:** “Biliyordum, Efendi. Bunu bana okumana gerek yoktu; her ayın birinde o parayı ben saydım.”  → `n45`
`n45` **Kadı Nusret Efendi:** “Okumam gerekiyordu, Kaptan: ‘hayırsever’ aynı sütunda altmış bir satır daha. Altmış bir ödeyen, altmış bir sır.”  → `n46`
`n46` **Kadı Nusret Efendi:** “Hepsi sizin gibi: adı yazılmasın, yük paylaşılmasın. Gönül borcu faizsizdir, hukuken; ama yalnızdır.”  → `n47`
`n47` **Kaptan Eleni:** “Altmış bir fener, aynı denizde, her biri kendi karanlığında… Kendimi tek sandım. Tek değilmişim; yalnızmışım.”  → `n48`
`n48` *Eleni korkuluğa yaslanır. Fener ışığı yüzünü tarar; saklayacak bir şeyi kalmamış bir yüz.*  → `n49`
`n49` **Kaptan Eleni:** “Bedeli birlikte öderiz: bu ay ben, gelecek ay sen, sonraki ay Ayşe. Ad ‘hayırsever’ olmasın; ‘Kostas’ın tayfaları’ olsun.”  → `n50`
`n50` *Nusret kalemi mürekkebe batırır; ‘hayırsever’i çizer, yanına kendi eliyle yazar: Kostas’ın tayfaları. Başkâtip’in izni yok.*  → `n51`
`n51` **Zeytinci Ayşe:** “İki yüz on iki, Efendi. Hasan’ınkini de oku.”  → `n52`
`n52` **Kadı Nusret Efendi:** “İki yüz on iki: Hasan, Aydın. Bedel ‘bakım şişesi’ ücretine örtülü, ilk günden beri. Şişenin yarısı yataktı, hanımefendi.”  → `n53`
`n53` **Zeytinci Ayşe:** “Üç yıl şişe taşıdım; içinde Hasan’ın yatağı varmış. Yatağın parasını da kendi elimle ödemişim, yavrum.”
  ↳ *yönlendirme:* bayrak `flag_tanik_ayse` → `n53a` | varsayılan → `n53c`
`n53a` **Zeytinci Ayşe:** “Muhakeme günü bunu ben anlatacağım. Üç yıl sormadım; o gün sorarım.”  → `n53c`
`n53c` **Zeytinci Ayşe:** “Hasan’ınkini de aynı listeye yaz, Efendi: ‘bakım şişesi’ değil, ‘Hasan’ın tayfaları’.”  → `n54`
`n54` **Kadı Nusret Efendi:** “Yüz on dört: Hümeyra, yedi yıl. Makbuzdaki imza ‘Gölge’; bu ay da ödenmiş. İmzanın sahibini Başkâtip’e yazmadım; yazmayacağım.”  → `n55`
`n55` *Kerem’in takma adı, ilk kez kimsenin ağzında suçlama olmadan söylenir. Yedi yıldır kız kardeşinin yatağı onun cebinden ödeniyor.*  → `n56`
`n56` **Kadı Nusret Efendi:** “Kenarda Başkâtip’in tek satırlık bir notu daha var: ‘Ahit bitmeden uyanan kefilin bedeli komşu yatağa geçer.’”  → `n57`
`n57` **Kaptan Eleni:** “Bir kefili uyandırırsak yanındaki daha derin uyur. Kimin ahdi yanar sorusunun cevabı: komşunun.”  → `n58`
`n58` **Zeytinci Ayşe:** “Yani tek tek değil, hep birlikte uyandırılır. Bedeli herkes taşırsa komşu ezilmez, yavrum.”  → `n59`
`n59` **Kadı Nusret Efendi:** “Yüz yirmi dokuz: Rabia. Samsun’dan bir dikişçi; kefilinin vadesi geçti, ben ‘hasta’ yazdım. Usulüne uygun. Usul, adını unutturmadı.”  → `n60`
`n60` *Nusret gözlüğünü çıkarır ve bu kez silmez. Gözlüksüz yüzü, deftere hiç bakmamış bir adamınki gibi çıplak.*  → `n70`

**Sahne 3 — Eleni’nin oyu: ‘Vaktimi veriyorum; sen de ver’**

`n70` *Gece yarısı. Nusret merdivenin başında bekler: oyun tanığı o olacak. Ayşe fener ışığında incir sepetini kucaklamış oturur.*  → `n71`
`n71` **Kaptan Eleni:** “Bedelimi sayarım, saklamam. Birincisi: gururum. ‘Kimseye borcum yok’ demek bitti; yüksek sesle söylüyorum.”  → `n72`
`n72` **Kaptan Eleni:** “İkincisi: gemim; Kostas’ın bedelinde artık ortağım var. Üçüncüsü: fener; nöbet çizelgesi herkese açık.”  → `n72b`
`n72b` **Kaptan Eleni:** “Halkada ‘Süresi yazılmayan söz, vakti yutar’ yazıyordu. Süresini yazdım: Muhakeme gününe dek; ucunu ben bağlarım.”  → `n73`
`n73` *Kulenin tabanında kum saati biçimli bir yuva. Eleni avucunu bastırır; ak iz, kum gibi yukarıdan aşağı yavaşça akar.*
  ↳ *yönlendirme:* bayrak `flag_kefalet_aydin` → `n74a` | varsayılan → `n74b`
`n74a` *Taşın yüzünde VAKİT yazısı parlıyor; cebindeki kum saati biçimli Parça, avucundaki izle aynı hızda atıyor.*  → `n75`
`n74b` *Yazı sönük, kum durgun. Taş bekliyor: kefilin ağzından çıkmamış söz taşta da yoktur.*  → `n75`
`n75` *Nusret kalemini hazırlar. Hukuken tanık imzası, oyun altına atılacak.*
  ↳ *yönlendirme:* bayrak `flag_qk_aydin` → `n75e` | varsayılan → `n75c`
`n75e` **Kaptan Eleni:** “Oyumu veriyorum. Bir: rızam var, kimse zorlamadı. İki: bedelimi biliyorum, kimse saklamadı.”  → `n75e2`
`n75e2` **Kaptan Eleni:** “Üç: vaktimi veriyorum; sen de ver. Bedeli paylaşan fener tek başına yanmaz. Muhakeme günü ben de varım.”  
  ↳ *etki:* bayrak `flag_oy_aydin`; ipucu-sunum `oy_aydin`  → `n75e3`
`n75e3` **Kadı Nusret Efendi:** “Tanık: Nusret. ‘Başkâtip onayladı’ yazmıyorum; kendi adımı yazıyorum, ilk kez. Hukuken tanık ben, vicdanen de.”  → `n75e4`
`n75e4` *Taşın yüzündeki VAKİT parlar; kum saatinin üst yarısı boşalır, alt yarısı dolar. Pusulada Eleni’nin ışığı sabitlenir.*  → `n80`
`n75c` **Kaptan Eleni:** “Oyumu bugün veremem. Fenerin üç gecesi yarım; vaktin yarısı bende, yarısı sende. Yarım vakit yarım oy eder.”  → `n75c2`
`n75c2` **Kadı Nusret Efendi:** “Hukuken çekimser tamdır, Kaptan: ‘katılmadı’ yazılır. Eksik değil; yalnızca henüz.”  → `n75c3`
`n75c3` *Taş susar; kum saati durgun. Pusulada Eleni’nin ışığı ne yanar ne söner: bekliyor.*
  - ▸ **[Merhamet]** “Seni zora koşmam. Fener bir yürek sayılır.” → `n75c4`  *etki:* ilişki Kaptan Eleni +3
  - ▸ **[Hikmet]** “Çekimser ‘hayır’ demek değildir. Öyle yazılsın.” → `n75c5`
`n75c4` **Kaptan Eleni:** “Yürek oy sayılmaz, yabancı; ama gemiye alınır. Fener yanık kalacak; oy, fener yanınca.”  → `n80`
`n75c5` **Kaptan Eleni:** “Yazarlar, yazmazlar. Ben ‘hayır’ demediğimi biliyorum; deniz de biliyor.”  → `n80`
`n80` **Kaptan Eleni:** “Sen de ver, dedim. Vakit paylaşınca çoğalır. Sen neyle vereceksin?”
  - ▸ **[Merhamet]** “Kostas’ın bedelinden bu ayın yarısı bende. Adımı yaz.” → `n81m`  *etki:* ilişki Kaptan Eleni +3
  - ▸ **[Hikmet]** “Nöbet çizelgesi yazılsın: herkesin adı olsun, yalnız kalan çıkmasın.” → `n81h`  *etki:* Hikmet +2
  - ▸ **[Yiğitlik]** “İlk nöbeti ben tutarım. Sen sabaha kadar uyu.” → `n81y`  *etki:* ilişki Kaptan Eleni +2
  - ▸ **[Kurnazlık]** “Fener primini Nusret ödesin: kefil adını yazan el, yağını da yazsın.” → `n81k`
`n81m` **Kaptan Eleni:** “Yazılsın: Kostas’ın tayfaları, bir de adın. Güverte bunu unutmaz.”  → `n84`
`n81h` **Kaptan Eleni:** “Çizelge yazılırsa fener unutulmaz; fener unutulmazsa kimse karanlıkta tek başına çapa atmaz.”  → `n84`
`n81y` **Kaptan Eleni:** “Sabaha kadar uyumak… Üç gecedir hayal ediyorum. Kabul; ama güverteden kımıldamam.”  → `n84`
`n81k` **Kadı Nusret Efendi:** “Hukuken itiraz edemiyorum. Fener primini ben karşılarım; ‘hayırsever’ yazarım, ama bu kez adımla.”  → `n84`
`n84` *Eleni bir süre denize bakar; söyleyeceği şey gemiden ağırmış gibi.*
  ↳ *yönlendirme:* minRelationship={'npc_eleni': 90} → `n84h` | varsayılan → `n85`
`n84h` **Kaptan Eleni:** “Sağ ol demeyi bilmem, tayfa. Pruvaya adını yazdım; gelgit silmez.”  → `n85`
`n85` **Kaptan Eleni:** “Kafesin payı: yüz on akçe. Güvertede iş yapan, güverteden pay alır.”  
  ↳ *etki:* +110 akçe  → `n86`
`n86` *Ayşe sepetini açar; herkese birer incir, Nusret’e de. Bu kez Nusret alır ve yer.*  → `n87`
`n87` **Kadı Nusret Efendi:** “Hastalarımız huzurda diye düşünmek kolaydı, efendim. Bu geceden sonra kolay düşünmeyeceğim.”  
  ↳ *etki:* **Perde biter** `sp_54_vaktin_feneri`

#### `dlg_sp55_kefalet_bedesteni` — Kefalet Bedesteni

*Perde:* `sp_55_kefalet_bedesteni` · *Yer:* `node_istanbul` · *Başlangıç:* `n01` · *73 düğüm, 14 seçenek, 1184 sözcük (≈ 8.2 dk)* · Emine’nin tezgâh direğinde Konsey himayesini simgeleyen kırmızı iplik; oy vermek onu kendi elleriyle çözmek demektir. ‘Çözgü ve Atkı’ (q_kefalet_istanbul) bitmemişse Emine’nin oyu çekimser kalır. 6 büyük heybe sökülür; Altı Ahit Kilimi: altı motif (Söz, Emek, Rıza, Sır, Vakit, Kefalet); çözgünün yarısı kefilsiz ailelerin adı (sırrı açılır; her aileye sorulmuş: iki ‘hayır’ boş yer); altıncı motif oyuncunun avucuyla (D08 ak iz yankısı); Alkarısı’nın adı çözgüde kapalı bir düğümdür (rızasız ad söylenmez; P61’e açık). Kirkor çorbayla gelir, Nuri haberi getirir; Emine oyunu verir (`flag_oy_istanbul`); sancaklı kâtip ‘altı rengin altı sahibi’ni sorar, oyuncunun tek sözüyle Nuri tarafını seçer (`flag_nuri_taraf_ahit` / `flag_nuri_taraf_konsey`). Kirkor hanını açar. Kanca: ‘Kefalet ödünç alınmış ağırlıktır; bu kez ödünç vereni biliyorum.’


**Sahne 1 — Emine’nin tezgâhı: himaye ve çözgü ilişkisi**

`n01` *Kapalıçarşı’nın Bedesten kapısı. Altı kırmızı sancak hâlâ direklerde; Emine’nin tezgâh direğinde de kırmızı bir iplik var: düğümlü, sıkı.*  
  ↳ *etki:* ipucu-sunum `bedesten_kapisi`  → `n02`
`n02` **İpekçi Emine Hanım:** “Kefil. Ölçüyü bir kez aldım, bir kez daha alacağım. Oturun; çözgü acele edenin elinde kopar.”  → `n03`
`n03` **İpekçi Emine Hanım:** “Direkteki kırmızı iplik himayedir: tezgâhı korur, atkıyı bağlar. Konsey ‘koruma’ der; ben ‘sormadan bağlanmış çözgü’ derim.”  → `n04`
`n04` **İpekçi Emine Hanım:** “Oy vermek, bu ipi kendi elimle çözmek demek. Önce motifinize bakmam gerek: ‘Çözgü ve Atkı’, kendi hikâyeniz.”
  ↳ *yönlendirme:* bayrak `flag_qk_istanbul` → `n04q` | varsayılan → `n04d`
`n04q` **İpekçi Emine Hanım:** “Motifinizi gördüm: ilk düğümü kimse atmadı, siz attınız. Ölçü doğru; iki kez baktım. Oya hazırım.”  → `n10`
`n04d` **İpekçi Emine Hanım:** “Motifiniz henüz dokunmadı; hikâyesini dokumayan kefilin oyunu tartamam. Kilimi yine de dokuruz; oy beklerse bekler.”
  - ▸ **[Yiğitlik]** “Motifimi dokuyup dönerim; oy sana ait, acele yok.” → `n04dx`
  - ▸ **[Merhamet]** “Kilim beklemesin; dokuyalım. (Emine’nin oyu bugün çekimser kalır)” → `n10`
`n04dx` **İpekçi Emine Hanım:** “Doğru ölçü. İpi yerinde bırakıyorum; çözgü sabırlıdır, ben de.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`
`n10` **İpekçi Emine Hanım:** “Altı büyük heybe, altı ahdin ipliği. Heybe taşıma kesesidir; sökersek taşıdığımız ağırlık ip olur.”
  - ▸ “Altı büyük heybeyi getirdim. (6 büyük heybe)” *(koşul: eşya `item_buyuk_heybe`×6)* → `n11`
  - ▸ “Henüz hazır değilim.” → `n10x`
`n10x` **İpekçi Emine Hanım:** “Ağırlık hazırlıksız taşınmaz. Heybeler tamam olunca gelin; tezgâh yerinde.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`

**Sahne 2 — Altı Ahit Kilimi: altı motif**

`n11` *Altı heybeyi tezgâha dizersin. Emine dikişleri tek tek söker; her heybeden bir renk, bir yün, bir ağırlık dökülür.*  
  ↳ *etki:* − `item_buyuk_heybe`×6; ipucu-sunum `kilim_sokum`  → `n12`
`n12` **İpekçi Emine Hanım:** “Altı ahit, altı renk. Çözgüyü ben gererim: kırk yedi kök. Her kök bir ad taşır; ben yazmam, düğümle söylerim.”  → `n13`
`n13` *Emine her kökü parmağında çevirip bir düğüm atıyor. Düğümler gözle bir sıra yün; elle yoklayınca harf.*  → `n14`
`n14` **İpekçi Emine Hanım:** “Dokuduğum motiflerin yarısı kefilsiz ailelerin adı. Konsey motif sanıyor; ben defter tutuyorum.”  → `n15`
`n15` *Emine motifleri tezgâha çiziyor.*
  ↳ *yönlendirme:* bayrak `flag_ustalik_motif` → `n15a` | varsayılan → `n15b`
`n15a` *Altı Motif’i ezbere biliyorsun: Söz, Emek, Rıza, Sır, Vakit, Kefalet. Çizgileri sen tamamlıyorsun; Emine ikinci kez ölçmüyor.*  → `n16`
`n15b` *Altı motifi tek tek çiziyor: Söz, Emek, Rıza, Sır, Vakit, Kefalet. Çizgilerin adlarını ilk kez duyuyorsun.*  → `n16`
`n16` **İpekçi Emine Hanım:** “Birinci: Söz. Hagop’un kapısı: bir eşik, üç gün. Eşiğin üstünde bir çay bardağı; kapı açık, bardak boş değil.”  → `n17`
`n17` **İpekçi Emine Hanım:** “İkinci: Emek. Ahi terazisi, üç çizgi: eline, beline, diline. Terazinin kolu düz; ölçü iki kez alınır.”  → `n18`
`n18` **İpekçi Emine Hanım:** “Üçüncü: Rıza. İki kürek; arkada mühür yok. Boş yer de motiftir: çözgüde boşluk bırakmak, dokumanın en zor yeridir.”  → `n19`
`n19` **İpekçi Emine Hanım:** “Dördüncü: Sır. Pul pul bir kapı; kapalıdır ama duvar değildir. Beşinci: Vakit; kum saati, üstünde fener.”  → `n20`
`n20` **İpekçi Emine Hanım:** “Altıncı: Kefalet. Düğüm. Çözgüyü tutan atkıdır, atkıyı tutan çözgü. Bunu ben dokumam; kefalete kefil dokur.”
  ↳ *yönlendirme:* bayrak `flag_matteo_kefil_evet` → `n21a` | bayrak `flag_matteo_kefil_emine` → `n21b` | varsayılan → `n21c`
`n21a` **İpekçi Emine Hanım:** “Avucunuzdaki ak iz Conti’nin ağırlığı. Düğümün çekirdeği o iz olsun: ödünç alınan, görünür olan.”  → `n22`
`n21b` **İpekçi Emine Hanım:** “Conti’nin ağırlığı bende; avucunuz temiz. Temiz avuç da düğüm atar: taşımayı öğrenen el.”  → `n22`
`n21c` **İpekçi Emine Hanım:** “Avucunuz temiz. Temiz avuç da düğüm atar, yeter ki ölçüyü bilsin.”  → `n22`
`n22` *Çözgüye avucunu bastırırsın; Emine parmaklarını senin parmaklarının üstüne koyar. Düğümü ikiniz birlikte atıyorsunuz.*  → `n23`
`n23` **İpekçi Emine Hanım:** “Düğümün içine bir imge girecek, kefil: kefaletin sizdeki yüzü. Ne dokuyalım?”
  - ▸ **[Merhamet]** “Açık bir kapı; eşikte, sahibini bekleyen bir çift ayakkabı.” → `n23m`
  - ▸ **[Hikmet]** “İki eşit ip: biri kefil, biri borçlu. Ortada düğüm yok; yan yana.” → `n23h`
  - ▸ **[Yiğitlik]** “Bir omuz, üstünde yük; yanında ikinci bir omuz.” → `n23y`
  - ▸ **[Kurnazlık]** “Yüzeyde süs motifi; çözgüde yalnız okuyanın bildiği bir ad.” → `n23k`
`n23m` **İpekçi Emine Hanım:** “Ayakkabı… bekleyen eşiği iyi bilirsiniz. Dokuyorum; sahibi gelince ayak izi de eklenir.”  
  ↳ *etki:* ilişki İpekçi Emine Hanım +3  → `n30`
`n23h` **İpekçi Emine Hanım:** “Yan yana iki ip, düğümsüz. Ölçüsü zor ama doğru: kefalet bağlamak değil, birlikte durmaktır.”  
  ↳ *etki:* Hikmet +2  → `n30`
`n23y` **İpekçi Emine Hanım:** “İkinci omuz… Ağırlığı paylaşan, ağırlığa omuz verir. Aldığım ölçüyü yazıyorum.”  
  ↳ *etki:* ilişki İpekçi Emine Hanım +2  → `n30`
`n23k` **İpekçi Emine Hanım:** “Okuyanın bildiği ad… benim usulüm bu. Motifi seviyorum, kefil; yalnız ad rızalı olsun.”  
  ↳ *etki:* Kurnazlık +2  → `n30`
`n30` **İpekçi Emine Hanım:** “Bir şey daha: çözgüde kapalı bir düğüm var. Mahzendeki ruhun adı. Kâtipler mumdan kazıyınca ustam çözgüye dokudu.”
  ↳ *yönlendirme:* bayrak `flag_alkarisi_muhurlendi` → `n31a` | bayrak `flag_alkarisi_dovus` → `n31b` | varsayılan → `n31c`
`n31a` *Düğüm parmağının altında ılık; mahzendeki ruhu dinlendirmişsin, düğüm de bunu biliyor.*  → `n32`
`n31b` *Düğüm sıkı ve soğuk; demirle susan ruh, düğümde de demir tadı bırakmış.*  → `n32`
`n31c` *Düğüm sıkı; ne ılık ne soğuk. Kapalı kalmaya alışmış.*  → `n32`
`n32` **İpekçi Emine Hanım:** “Çözmeyeceğim. Rızasız ad, rızasız imza gibidir; sahibi söylemeden kimse söylemesin. Muhakeme günü ruh izin verirse çözerim.”  → `n40`

**Sahne 3 — Emine’nin oyu; Nuri’nin iki yüzünün sonu**

`n40` *Akşam. Kilim tezgâhta bitmek üzere; Bedesten’de kandiller yanıyor. Kapıdan önce çorba kokusu girer, sonra Kirkor; arkasında Nuri.*  → `n41`
`n41` **Galatalı Hancı Kirkor:** “Çorbanın fiyatı iki akçe, canım; söyledim, şimdi bedava. Nuri’yi de getirdim; gitmesin, elindeki haber soğur.”  → `n42`
`n42` **Galatalı Nuri:** “Emine Hanım, ahbap; duydum ki… yok, söylememeliyim. Ama sen duydun, ben söylemedim.”  → `n43`
`n43` **Galatalı Hancı Kirkor:** “Söyle, Nuri; yarım cümle çorbayı soğutur. Yumuşat da: Emine Hanım’ın eli çözgüde, sesin sert olursa ip kopar.”  → `n44`
`n44` **Galatalı Nuri:** “Haber şu: yarın himaye yenileniyor, imzasız tezgâh mühürleniyor. Sancaklı kâtip bu gece bir tur atacak.”
  ↳ *yönlendirme:* bayrak `flag_zumrut_ortak` → `n44o` | bayrak `flag_zumrut_red` → `n44r` | bayrak `flag_zumrut_oyala` → `n44y` | varsayılan → `n44y`
`n44o` **Galatalı Nuri:** “Duydum ki Zümrüt Hatun seninle çay içmiş, ‘ortak’ demiş. Kâtipler seni onlardan sayıyor; Emine Hanım’ı da seninle.”  → `n45`
`n44r` **Galatalı Nuri:** “Duydum ki Zümrüt Hatun’un ortaklığını geri çevirmişsin. Kâtipler seni ‘inatçı’ yazmış; Emine Hanım’ı da seninle.”  → `n45`
`n44y` **Galatalı Nuri:** “Duydum ki Zümrüt Hatun’un çayı soğuyor: seni mi oyalıyor, sen mi onu, kâtipler karar verememiş.”  → `n45`
`n45` **Galatalı Hancı Kirkor:** “Nuri iki yüzlü değil canım, iki cepli: bir cebinde Ahit’in sözü, bir cebinde Konsey’in fiyatı. Bu gece cepler boşalıyor.”  → `n46`
`n46` **İpekçi Emine Hanım:** “Seçmek ağırlığı bilmektir, kefil. Kilim bitti; oy ya düğüm olur ya boş çözgü kalır.”
  ↳ *yönlendirme:* bayrak `flag_qk_istanbul` → `n47e` | varsayılan → `n47c`
`n47e` **İpekçi Emine Hanım:** “Bedelimi sayarım, saklamam. Birincisi: himaye. Kırmızı iplik bu direkte son gecesini geçiriyor.”  → `n47e2`
`n47e2` **İpekçi Emine Hanım:** “İkincisi: tezgâh. Çırakların belgesi Başkâtiplik’te; mühürcü gelirse belgeler gider. Üçüncüsü: kilim serilince adlar görünür olur.”  → `n47e3`
`n47e3` **İpekçi Emine Hanım:** “Kilimde adı geçen kırk yedi kişinin her birine sordum. Kırk beşi ‘evet’ dedi; ikisi ‘hayır’. Onların düğümünü çözdüm, yerleri boş kaldı.”  → `n49e`
`n49e` *Emine kırmızı ipi direkten çözer; düğüm parmaklarında iki kez dönüp gevşer. Sonra avucunu kilimin son düğümüne bastırır.*
  ↳ *yönlendirme:* bayrak `flag_kefalet_istanbul` → `n49ea` | varsayılan → `n49eb`
`n49ea` *Kilimin ucundaki düğümde KEFALET yazısı pul pul parlıyor; yanındaki Parça aynı hızda atıyor.*  → `n50e`
`n49eb` *Düğüm sönük; yazı çözgüde uyuyor. Kilim bekliyor: kefilin ağzından çıkmamış söz düğümde de yoktur.*  → `n50e`
`n50e` **İpekçi Emine Hanım:** “Oyumu veriyorum. Bir: rızam var, kimse zorlamadı. İki: bedelimi biliyorum, kimse saklamadı.”  → `n50e2`
`n50e2` **İpekçi Emine Hanım:** “Üç: ağırlığı bilerek taşımaya devam edeceğim. Düğümü kendi elimle atarım; kimseye attırmam.”  
  ↳ *etki:* bayrak `flag_oy_istanbul`; ipucu-sunum `oy_istanbul`  → `n50e3`
`n50e3` *Düğüm atıldı. Kilimin altı rengi aynı anda ısınır; Emine’nin avucundaki ak iz çözgüye geçip yerine döner. Pusulada altıncı ışık yanar.*  → `n55`
`n47c` **İpekçi Emine Hanım:** “Oyumu bugün veremem: ‘Çözgü ve Atkı’ dokunmadı, hikâyeniz kilimde yok. Yarım motifle düğüm atılmaz; ipi çözmüyorum.”  → `n47c2`
`n47c2` *Emine ipe dokunmaz; himaye direkte kalır. Son düğüm çözgüde açık bir göz gibi bekliyor. Pusulada altıncı ışık ne yanar ne söner.*
  - ▸ **[Merhamet]** “Seni zora koşmam. Kilim de bir yürek sayılır.” → `n47c3`  *etki:* ilişki İpekçi Emine Hanım +3
  - ▸ **[Hikmet]** “Çekimser ‘hayır’ demek değildir. Öyle yazılsın.” → `n47c4`
`n47c3` **İpekçi Emine Hanım:** “Kilim oy olmaz, kefil; ama ağırlığa omuz olur. Kabul. Düğüm, motifiniz dokununca atılacak.”  → `n55`
`n47c4` **İpekçi Emine Hanım:** “Yazarlar, yazmazlar. Ben ‘hayır’ demedim; çözgü de bunu biliyor.”  → `n55`
`n55` *Kapıda kırmızı sancaklı bir kâtip, iki mühürcü iki adım geride. İpten çok kilime bakıyor; sonra Nuri’ye: ‘Altı rengin altı sahibi kim?’*  → `n56`
`n56` *Nuri sözün sonunu yutuyor; Kirkor kepçeyi bırakmış, Emine ipi parmağına dolamış. Herkes sana bakıyor: Nuri’ye tek bir söz söyleyebilirsin.*
  - ▸ **[Merhamet]** “Bir söylenti yüzünden komşun zarar görmüştü. Bu kez zarar vermeyecek olanı söyle.” → `n57m`
  - ▸ **[Hikmet]** “Tarafsızlık da bir taraftır, Nuri: susan, satan tarafa yazılır.” → `n57h`
  - ▸ **[Kurnazlık]** “Fiyatını söyle: kâtibe sattığının iki katı benden. (Parayla alınan taraf kalıcı olmaz)” → `n57k`
  - ▸ **[Yiğitlik]** “Kâtibe ağzını açarsan hiçbir masada oturamazsın. (Korkuyla alınan taraf kalıcı olmaz)” → `n57y`
`n57m` **Galatalı Nuri:** “Komşum… Bir söylentiyi geri alamadım, ahbap. Bu kez söylemeyeceğim: söylenmemiş söz geri alınmaz.”  
  ↳ *etki:* ilişki Galatalı Nuri +4  → `n58a`
`n57h` **Galatalı Nuri:** “Susan satan tarafa yazılır… Bunu yüzüme kimse söylememişti. Tarafımı seçiyorum, ahbap.”  
  ↳ *etki:* ilişki Galatalı Nuri +3  → `n58a`
`n57k` **Galatalı Nuri:** “Fiyat… iyi söyledin, ahbap. Kâtibe yarım söylerim, sana tamamını; iki masada oturmaya devam ederiz.”
  ↳ *yönlendirme:* bayrak `flag_mezat_nuri` → `n57b` | varsayılan → `n58k`
`n57y` **Galatalı Nuri:** “Tehditle taraf seçilmez, ahbap; yalnız korkulur. Korktum bile.”
  ↳ *yönlendirme:* bayrak `flag_mezat_nuri` → `n57b` | varsayılan → `n58k`
`n57b` **Galatalı Nuri:** “Dur. Mezat’ta ağımı sana açmıştım: iyilik borcu. Borç, korkuyla da yarımla da ödenmez. Ahit’teyim.”  
  ↳ *etki:* ilişki Galatalı Nuri +2  → `n58a`
`n58a` **Galatalı Nuri:** “Altı sahibi mi, kâtip bey? Duydum ki… yok. Hiçbir şey duymadım. Kilim ustanın işi; ustanın da adı yok.”  
  ↳ *etki:* bayrak `flag_nuri_taraf_ahit`  → `n59a`
`n59a` *Kâtip önce Nuri’ye, sonra ipe, sonra kilime bakıyor. Yazacak bir şey bulamayıp dönüyor; mühürcüler mumlarını yakmadan çıkıyor.*  → `n60`
`n58k` **Galatalı Nuri:** “Altı sahibi mi, kâtip bey? Duydum ki… üçünü zaten biliyorsunuz: Sivas, Ankara, Samsun. Gerisi yarın, fiyatı konuşunca.”  
  ↳ *etki:* bayrak `flag_nuri_taraf_konsey`  → `n59k`
`n59k` *Kâtip defterine üç satır yazıp ‘yarın’ diyerek çıkıyor. Nuri sana bakmıyor; çorbanın kepçesine bakıyor.*  → `n60`
`n60` **Galatalı Hancı Kirkor:** “Bedesten’de sancak varsa han da vardır, canım. Hanın kapısı gece gündüz açık; fiyatı mı? Yok. Bu kez sormayın.”  → `n61`
`n61` *Kirkor çıkarken eline sıcak bir ekmek tutuşturuyor; fiyatı yazılmamış. Emine kilimin saçağını düzeltiyor, ölçüyü bir kez daha alıyor.*  → `n62`
`n62` **İpekçi Emine Hanım:** “Kilimin payı yüz on akçe, kefil. Ödünç değil; ödünç yalnız ağırlıktır.”  
  ↳ *etki:* +110 akçe  → `n63`
`n63` **İpekçi Emine Hanım:** “Kefalet ödünç alınmış ağırlıktır; bu kez ödünç vereni biliyorum.”  
  ↳ *etki:* **Perde biter** `sp_55_kefalet_bedesteni`

#### `dlg_sp56_kefil_sofrasi` — Kefil Sofrası

*Perde:* `sp_56_kefil_sofrasi` · *Yer:* `node_sultan_hani` · *Başlangıç:* `n01` · *147 düğüm, 26 seçenek, 2066 sözcük (≈ 14.2 dk)* · Altı han, aynı gece altı ocak; ana sofra Sultan Hanı’nda. Üç adımlı kapı: 60 sıcak Sivas böreği + 30 şifalı ay şerbeti + 20 kızıl şifa iksiri tüketilir. Kefiller Kapı Yolu’yla gelir (her biri 1 satır); Murad ilk kez hepsinin önünde konuşur (oyuncu yardım eder); D12 duruşu (affet/şart/ceza; ceza ⇒ ayakta kalır); Belkıs’ın borcu: örtülü minder ve mağara tuzu (‘tuz altıncı kaşık’ ⇒ `flag_oy_istanbul`); ilk dilim boş misafir yerine (İlk Söz yankısı); sofra çevresi (4 isteğe bağlı sahne). Gece yarısı: oy veren kefilin avucundaki ak damga uyuyanın nabzını duyar, çekimser kefil duymaz (6 oy bayrağı); Defne yükü ilk kez paylaşır; uyanış riski (komşu yatağa geçer); pusulanın yedinci yuvasında kırmızı nokta (Konsey/Bedesten); yeşil hırkalı yolcu (Hızır izi 4: çorbadan pay → `flag_hizir_4`; izler 1–3 yankılanır); Zeynep peçe inmeden önce tek cümle; Hagop sofra bütçesini kapatır (+200 akçe). L9: Murad söyler, Defne yazar, buhar mühürler; kanca ‘Artık bu kapıdan ben değil, sen geçeceksin.’


**Sahne 1 — Altı handa ocak: Kapı Yolu’yla gelen kefiller**

`n01` *Sultan Hanı’nın büyük salonu: uzun bir sofra, ortada bakır kazan, başında örtülü bir minder. Pusulan altı ışıkla ısınıyor.*  
  ↳ *etki:* ipucu-sunum `sofra_kuruluyor`  → `n02`
`n02` **Hagop:** “Geldin, evlat. Çay taze. Bu gece altı handa aynı ocak yanıyor; ana sofra bizde, kazan Murad’ın.”  → `n03`
`n03` **Hagop:** “Altı han, tek gece: sekiz yüz kırk kâse, sekiz yüz kırk somun. Matteo’nun kervanları borç yazılmadan geldi.”
  ↳ *yönlendirme:* bayrak `flag_sofra_plani` → `n03a` | varsayılan → `n03b`
`n03a` **Hagop:** “Matteo’nun defteri kapandı, açık yok; ‘kâr’ da yazmadı, ilk kez. Murad çorbayı yapar, sen geri kalanı.”  → `n04`
`n03b` **Hagop:** “Plan kâğıdı yok; hesabı kömürle tezgâha yazdım, tutuyor. Murad çorbayı yapar, sen geri kalanı.”  → `n04`
`n04` **Hagop:** “Sofra üç şeyle kurulur: börek, şerbet, şifa. Önce börek: altmış tepsi, altı ocağa on tepsi.”
  - ▸ “Altmış böreği getirdim. (60 sıcak Sivas böreği)” *(koşul: eşya `item_sivas_boregi`×60)* → `n05`
  - ▸ “Henüz hazır değilim.” → `n04x`
`n04x` **Hagop:** “Çay da ocak da bekler; yalnız açlık beklemez. Hazır olunca gel, evlat.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`
`n05` **Hagop:** “Börek tamam; kokusu avluya taştı. Şimdi şerbet: otuz testi, Belkıs’ın tarifi. Uyuyanların dudağına birer damla.”
  - ▸ “Otuz testi getirdim. (30 şifalı ay şerbeti)” *(koşul: eşya `item_ay_serbeti`×30)* → `n06`
  - ▸ “Henüz hazır değilim.” → `n04x`
`n06` **Hagop:** “Şerbet de tamam. Son olarak şifa: yirmi şişe kızıl iksir. Mantarlarda kekik olsun; Defne öyle ister.”
  - ▸ “Yirmi şişe getirdim. (20 kızıl şifa iksiri)” *(koşul: eşya `item_pot_sifa`×20)* → `n07`
  - ▸ “Henüz hazır değilim.” → `n04x`
`n07` *Altmış tepsi, otuz testi, yirmi şişe: sofra başında diziliyor. Börek buharı tavana çıkıyor; şerbetin ay rengi bakıra vuruyor.*  
  ↳ *etki:* − `item_sivas_boregi`×60; − `item_ay_serbeti`×30; − `item_pot_sifa`×20; ipucu-sunum `sofra_erzak`  → `n08`
`n08` **Hagop:** “Üç yıl bu kapının ardında bir söz taşıdım: ‘pusula dönmeden söyleme.’ Pusula döndü, evlat.”
  ↳ *yönlendirme:* bayrak `flag_oy_sivas` → `n08e` | varsayılan → `n08c`
`n08e` **Hagop:** “Oyum kayıtta; sakladığım bir şey kalmadı. Ocak herkesin bu gece: kefile de, kefilsize de.”  → `n09`
`n08c` **Hagop:** “Oyum yazılmadı; ama sakladığım bir şey de kalmadı. Ocak herkesin bu gece: kefile de, kefilsize de.”  → `n09`
`n09` **Hagop:** “Han kanunu: ilk üç gün soru yok. Bu gece de soru yok; yalnız çorba. Kapılar açılıyor, evlat; yer aç.”  → `n10`
`n10` *Salonun duvarındaki altı kandil birer birer parlıyor; her birinin altında bir eşik açılıyor: Kapı Yolu.*  
  ↳ *etki:* ipucu-sunum `kapi_yolu_acildi`  → `n11`
`n11` *Ankara kandili: Süleyman eşikten geçiyor, kolunda bir terazi, kefelerinde birer somun. Teraziyi kazanın yanına koyuyor.*  → `n12`
`n12` **Ahi Baba Süleyman:** “Tartı düz, usta. Her kâseye bir ölçü. Eline, beline, diline sahip olan hem doyar hem doyurur.”  → `n13`
`n13` *Samsun kandilinden tuz ve katran kokusu: Temel iki küreği omzunda, belinde bir hamsi sepetiyle giriyor.*  → `n14`
`n14` **Reis Temel:** “Kayık yüklendi, uşağum. Hamsi taze, borç yok. Evet de hayır da aynı iskelede; bu gece ikisi de yemek yer.”  → `n15`
`n15` *Mersin kandilinin altından fısıltı kadar hafif bir ayak sesi: Belkıs, mağara tuzu torbasını iki eliyle tutuyor.*  → `n16`
`n16` **Şahmaran İzci Belkıs:** “Tuz mağaradan; verilen, alınmayan. Örtülü minder benim: Murad’a ayrılan yer. Borç sofrada ödenir.”  → `n17`
`n17` *Aydın kandili iki kez yanıp sönüyor. Eleni yakılmamış bir gemi fenerini kaldırıp gökyüzüne bakıyor, sonra salona giriyor.*  → `n18`
`n18` **Kaptan Eleni:** “Güverteyi bıraktım; fener sabaha kadar yanar. Kaç vakit? Bu gece hepimizin.”  → `n19`
`n19` *İstanbul kandili: Emine katlı bir kilim taşıyor, belinde çözgü ipinden örülmüş bir kuşak. Kilimi sofraya seriyor.*  → `n20`
`n20` **İpekçi Emine Hanım:** “Altı Ahit Kilimi, kefil: altı motif, kırk yedi ad. İki boş yer de motiftir. Bu gece sofra bezi.”  → `n21`
`n21` *Köşede bir kemençe sesi: Zeynep peçesinin kenarını düzeltip yayı tutuyor. Defne kazanın başında kekik ayıklıyor, gözü kapıda.*  → `n22`
`n22` **Defne:** “Ayak sesi kısa, nefes düzensiz; kapının ardında üç kez durdu. Kapıda bekletme. Kekik gibi: hafifçe.”  → `n23`
`n23` *Son eşik: Göreme kandili. Murad pervaza tutunmuş duruyor; bir eliyle belindeki kuşağı sıkıyor. Salon susuyor.*  
  ↳ *etki:* ipucu-sunum `murad_geldi`  → `n24`
`n24` **Hagop:** “Hoş geldin, Usta. Çay demli, kapı açık. Üç yıl geç; han kanunu geç gelene de yer ayırır.”  → `n25`
`n25` **Murad:** “Hagop… Ben şey… Önce kazan. Evet, kazan.”  → `n30`

**Sahne 2 — Murad’ın çorbası ve ilk dilim**

`n30` *Murad kazanın başına geçiyor. Elinde Dursun’un dövdüğü demir kepçe; sapında bir kazı: ‘Örs yalan söylemez.’*  → `n31`
`n31` *Murad kepçeyi bırakıp başını kaldırıyor. Altı kefile, Defne’ye, sana bakıyor; ağzı açılıyor, sözcükler gelmiyor.*  → `n32`
`n32` **Murad:** “Ben… şey. Hepinize… Mektupta kolaydı. Demir dövülür; söz… Söz tavını bulmuyor.”
  - ▸ **[Merhamet]** “Kepçeyi tut, Usta. Elin demirdeyken söz de tutunur.” → `n33m`
  - ▸ **[Yiğitlik]** “Kalabalığa bakma. Bana söyle; ben dinliyorum.” → `n33y`
  - ▸ **[Hikmet]** “Yazdığını düşün: kâğıdın sesi senin sesin.” → `n33h`
  - ▸ **[Kurnazlık]** “Sofra susunca kimse yutkunmaz; önce bir lokma, Usta.” → `n33k`
`n33m` **Murad:** “Kepçe… (Elini sapa koyuyor; titremesi azalıyor.) Demir böyle: elim sıcakken tav tutar. Söz de olur belki.”  
  ↳ *etki:* ilişki Murad +3  → `n34`
`n33y` **Murad:** “Sana… (Gözlerini sana dikiyor.) Peki. Sana söylüyorum; ötekiler duysun, ben görmeyeyim.”  
  ↳ *etki:* ilişki Murad +3  → `n34`
`n33h` **Murad:** “Kâğıdın sesi… evet; kâğıt beni saklar. Bu kez saklamasın. (Derin bir nefes alıyor.)”  
  ↳ *etki:* Hikmet +2  → `n34`
`n33k` **Hagop:** “Evlat haklı, Usta: börek soğuyor. Bir lokma al; yutkun, sonra konuş.”  → `n33k2`
`n33k2` **Murad:** “Lokma… (Çiğniyor; gülmeye benzer bir ses çıkarıyor.) Tav tutarmış demek. Peki.”  
  ↳ *etki:* Kurnazlık +2  → `n34`
`n34` **Murad:** “Bu çorba üç yıl gecikti. Tuzu Belkıs’ın, kepçesi Dursun’un, sıcağı hepinizin. Benim yalnız… elim.”  → `n35`
`n35` **Murad:** “Altı kez ‘bedelim bu’ dediniz. Ben bir kez demedim; üç yıl mektupla ‘sonra’ dedim.”  → `n36`
`n36` **Murad:** “Bu sofra af değil, borç. Ama borcu aç karnına konuşmayız. Önce çorba, sonra hesap.”  → `n40`
`n40` *Murad ilk kez gözlerini kaldırıp kefillere tek tek bakıyor; kimse bakışını kaçırmıyor.*
  ↳ *yönlendirme:* bayrak `flag_murad_affet` → `n40a` | bayrak `flag_murad_sart` → `n40s` | bayrak `flag_murad_ceza` → `n40c` | varsayılan → `n40d`
`n40a` **Hagop:** “Evlat seni affetmiş, Usta; ben affetmedim demedim, yalnız çayı tazelemedim. Şimdi taze. Otur.”  → `n41`
`n40s` **Hagop:** “Evlat sana şart koşmuş, Usta; şart iyidir, sınırı bilirsin. Otur; şartlar çorbadan sonra.”  → `n41`
`n40c` **Hagop:** “Evlat seninle hesaplaşmış, Usta; hesap açık dursun, sofra hesap yeri değil. Otur, ya da kepçeyi tut.”  → `n41`
`n40d` **Hagop:** “Çay taze, Usta. Soru yok. Otur.”  → `n41`
`n41` *Murad örtülü minderin yanında duruyor.*
  ↳ *yönlendirme:* bayrak `flag_murad_ceza` → `n41c` | varsayılan → `n41o`
`n41o` *Bezi kaldırıp ilk kez oturuyor; kepçeyi yine de yanından ayırmıyor.*  → `n42`
`n41c` **Murad:** “Oturmam, Hagop. Hesabım kapanmadı; kepçe bende kalsın. Muhakeme’den sonra otururum.”  → `n42`
`n42` **Şahmaran İzci Belkıs:** “Murad Usta. Bende bir sözün var: ‘yanında duracağım’ demiştin; sırrı yalnız taşıttın, duramadın. Mağara sözü unutmaz.”  → `n43`
`n43` *Belkıs tuz torbasını örtülü minderin yanına bırakıp bekliyor. Gözü yarı kısık; cevabı kulağıyla tartıyor.*
  ↳ *yönlendirme:* bayrak `flag_murad_ceza` → `n43c` | varsayılan → `n43o`
`n43o` **Murad:** “Yanındayım, Belkıs. Geç kaldım. Kâsemi senin yanında içeceğim; söz bu kez minderde.”  → `n44`
`n43c` **Murad:** “Minder durur, Belkıs; ben ayaktayım. Hesabım kapanınca yanına otururum. O güne dek ayakta öderim.”  → `n43c2`
`n43c2` **Şahmaran İzci Belkıs:** “Mağara bekler. Beklemek de bir sözdür; ben bu sözü geri çevirmem.”  → `n44`
`n44` **Şahmaran İzci Belkıs:** “Sırrın bir kısmı bu sofranın: her kâseye bir tutam mağara tuzu. Paylaşılan söz unutulmaz, Murad Usta; hafifler.”  → `n45`
`n45` *Belkıs altıncı kaşık tuzu kazana bırakıyor. Murad’ın gözü çorbanın yüzüne takılıyor.*
  ↳ *yönlendirme:* bayrak `flag_oy_istanbul` → `n45e` | varsayılan → `n45c`
`n45e` *Çorba bir an durulaşıyor; buharı altı renge bölünüyor.*  → `n45e2`
`n45e2` **Murad:** “Altıncı oy gelince tuz yeter, derdim. Yetti. (Sesi çatlıyor.) Yetti, Belkıs.”  → `n46`
`n45c` *Çorba durulaşmıyor; tuz hafif kalıyor. Murad kazana bir kaşık daha atmıyor.*  → `n45c2`
`n45c2` **Murad:** “Altıncı oy gelince tuz yeter, derdim. Eksik. Eksiği sofrada tamamlarız; kimse tuzsuz kalkmaz.”  → `n46`
`n46` *Murad ilk tepsiden ilk dilimi kesiyor; sofranın başındaki boş yere, kimsenin oturmadığı yere bırakıyor.*  → `n47`
`n47` **Murad:** “İlk dilim sofrada olmayanın. Hagop’un kanunu: her sofrada bir yer misafire boş kalır.”  → `n48`
`n48` **Hagop:** “İlk Söz’ü bu salonda söylemiştin, evlat: rıza, bedel, kendi yeminin. Bu gece altı kapı aynı soruyu sordu.”  → `n49`
`n49` **Hagop:** “İlk lokma o sözün. Kimse zorlanmadı, kimse saklamadı. Afiyet olsun; soru yok.”  → `n60`
`n60` *Çorba dağıtılmış; sofra ısınıyor. Kimi kâsesine eğilmiş, kimi sohbette; kemençenin yayı hâlâ havada.*
  - ▸ **[Merhamet]** “Hagop ile Murad’ın yanına otur.” *(bir kez)* → `h1`
  - ▸ **[Yiğitlik]** “Temel ile Eleni’nin masasına geç.” *(bir kez)* → `h2`
  - ▸ **[Hikmet]** “Emine’nin serdiği kilime bak.” *(bir kez)* → `h3`
  - ▸ **[Merhamet]** “Zeynep’in kemençesini dinle.” *(bir kez)* → `h4`
  - ▸ “Gece yarısına dek sofrada kal.” → `n80`
`h1` *Hagop bardağı Murad’ın önüne itiyor; çay çoktan ılımış. Murad bardağa dokunmadan bakıyor.*  → `h1a`
`h1a` **Hagop:** “Üç yıl, Usta. Her akşam bir bardak fazla doldurdum; içen olmadı. Çay soğar, söz soğumaz.”  → `h1b`
`h1b` **Murad:** “İçerim. Soğumuş olsun, içerim. (Bir yudum alıyor.) İp koptu; ucu sende kaldı, Hagop.”  → `h1c`
`h1c` **Hagop:** “Ucunu tut, Usta. Ben tuttum, yoruldum. Altın Kervan’ın ipi iki elle taşınır.”  
  ↳ *etki:* ilişki Hagop +3  → `n60`
`h2` **Reis Temel:** “Kaptan, sizin güverteye benim kayık sığar mı? Bizim kayığın güvertesi yok, uşağum; yalnız yoldaş.”  → `h2a`
`h2a` **Kaptan Eleni:** “Kayığın borcu yok, benim vadem var. Güvertem sağlam; bilançoda en iyi sen çıkıyorsun, kayıkçı.”  → `h2b`
`h2b` **Reis Temel:** “Bilanço… (Güler.) Hesabı sofrada tutmam, uşağum; çorba soğur.”  → `h2c`
`h2c` **Kaptan Eleni:** “Fener lazım olursa iki gemim var. Bir de seni çekecek ip; atarım.”  
  ↳ *etki:* ilişki Kaptan Eleni +2  → `n60`
`h3` **İpekçi Emine Hanım:** “Altı Ahit Kilimi bu gece sofra bezi. Şu iki boş yer ‘hayır’ diyen iki ailenin; kâseleri de konuldu.”  → `h3a`
`h3a` *Kilimin iki boş yerinde birer kâse duruyor; kimse dokunmuyor, kimse kaldırmıyor.*  → `h3b`
`h3b` **İpekçi Emine Hanım:** “Rıza kapıyı kapatmak değil, zorlamamaktır. Çözgü sabırlıdır: gelen olursa düğüm atılır, kefil.”  
  ↳ *etki:* Hikmet +2  → `n60`
`h4` *Zeynep yayı hafifçe çekiyor; sözsüz bir yayla türküsü. Temel’in ayağı, kendi de bilmeden, ritme uyuyor.*  → `h4a`
`h4a` **Yaylalı Zeynep:** “Kemençe içimde çalıyor; bu gece ilk kez dışarıdan da duyuluyor. Çalmak da bir yüz göstermektir, belki.”  → `h4b`
`h4b` *Peçenin kenarına gitmeden duruyor; elini yaya geri koyuyor.*  
  ↳ *etki:* ilişki Yaylalı Zeynep +3  → `n60`

**Sahne 3 — Gece yarısı: ak damga titrer**

`n80` *Gece yarısı. Kâseler boş, kazanın dibinde son kaşık sesi. Altı kandilin alevi aynı anda bir yana eğiliyor.*  
  ↳ *etki:* ipucu-sunum `gece_yarisi`  → `n81`
`n81` **Defne:** “Dinleyin. (Kekiği bırakıp ellerini açıyor.) Yıllarca nabızları tek başıma okudum. Bu gece okumak sizin işiniz.”  → `n82`
`n82` **Defne:** “Kekik sıkılmaz, hafifçe ezilir. Avucunuzu da sıkmayın: açın. Kim ne duyarsa yüksek söylesin.”  → `n83`
`n83` *Altı kefil avucunu açıyor. Ak izler ocağın ışığında süt rengi; sonra, aynı anda, ikinci bir nabız gibi titremeye başlıyor.*  → `n84`
`n84` *Hagop avucunu kandile tutuyor; dudakları kımıldıyor.*
  ↳ *yönlendirme:* bayrak `flag_oy_sivas` → `n84e` | varsayılan → `n84c`
`n84e` **Hagop:** “Sedef… Küçücük bir atış, evlat. Annesi hâlâ bekliyor; keşke duysa.”  → `n85`
`n84c` **Hagop:** “Avucum sessiz, evlat. Oyum yazılmadı; Sedef’in nabzını duyamıyorum. Adil.”  → `n85`
`n85` *Süleyman teraziyi bırakıp avucunu açık tutuyor.*
  ↳ *yönlendirme:* bayrak `flag_oy_ankara` → `n85e` | varsayılan → `n85c`
`n85e` **Ahi Baba Süleyman:** “Selma’nın babası: bir atış, bir atış daha. Tartı şaştı, usta; nabız şaşmadı.”  → `n86`
`n85c` **Ahi Baba Süleyman:** “Avucum sessiz, usta. Oy vermeyen ölçüyü başkasından işitir. Ağır, ama doğru.”  → `n86`
`n86` *Temel şakayı bırakmış; avucunu iki eliyle tutuyor.*
  ↳ *yönlendirme:* bayrak `flag_oy_samsun` → `n86e` | varsayılan → `n86c`
`n86e` **Reis Temel:** “İsmail Usta… Atıyor, uşağum; ince, ama atıyor. Cemil görse…”  → `n87`
`n86c` **Reis Temel:** “Hiçbir şey, uşağum. Şaka yapacak halim yok: oyum yazılmadı, nabız da.”  → `n87`
`n87` *Belkıs gözünü yarı kısıp avucuna kulak veriyor.*
  ↳ *yönlendirme:* bayrak `flag_oy_mersin` → `n87e` | varsayılan → `n87c`
`n87e` **Şahmaran İzci Belkıs:** “Çadırdaki genç… Mağara dinliyor; nabız bir an mağaranın ritmine uydu.”  → `n88`
`n87c` **Şahmaran İzci Belkıs:** “Mağara dinliyor, avucum dinlemiyor. Oyumu vermeden nabzı duyamam.”  → `n88`
`n88` *Eleni elini yumruk yapıp yavaşça açıyor.*
  ↳ *yönlendirme:* bayrak `flag_oy_aydin` → `n88e` | varsayılan → `n88c`
`n88e` **Kaptan Eleni:** “Hasan… Kostas… İki yatak, iki atış. Güverte sallanıyor; ben de.”  → `n89`
`n88c` **Kaptan Eleni:** “Güverte sessiz. Kostas’ın nabzını duyamıyorum. (Dişini sıkıyor.) Deftere yazarım: duymadım.”  → `n89`
`n89` *Emine avucunu çözgüye bakar gibi inceliyor.*
  ↳ *yönlendirme:* bayrak `flag_oy_istanbul` → `n89e` | varsayılan → `n89c`
`n89e` **İpekçi Emine Hanım:** “Nare. Çözgü bir kez atladı; düğüm gevşemedi. Sonra yeniden: bir atış, bir atış.”  → `n90`
`n89c` **İpekçi Emine Hanım:** “Düğüm sessiz. Nare’nin nabzını ölçemiyorum; ölçü iki kez alınır, bu kez ikisi de boş.”  → `n90`
`n90` *Murad avucunu açmıyor; belindeki kuşağa bastırıyor. Ağzından tek bir ad çıkıyor.*  → `n91`
`n91` **Murad:** “Zehra.”  → `n92`
`n92` **Defne:** “Nabızlar sofraya karşılık veriyor. (Sesi kısılıyor.) Sofra çalışıyor. Uyanmadılar; ama kıpırdadılar.”  
  ↳ *etki:* bayrak `flag_sofra_yapildi`  → `n93`
`n93` **Reis Temel:** “Kıpırdadılarsa uyandıralım, uşağum. Bir tanesini bile; çorba sıcakken, hemen.”  → `n94`
`n94` **Kaptan Eleni:** “Başkâtip’in kenar notu: ‘Ahit bitmeden uyanan kefilin bedeli komşu yatağa geçer.’ Birini uyandırırsak yanındaki daha derin uyur.”  → `n95`
`n95` **Defne:** “Ayşe haklıydı: hep birlikte uyandırılırlar; bedeli herkes taşırsa komşu ezilmez. Ama bunun yolu ahdin biçimi.”  → `n96`
`n96` *Hagop çayını bırakıyor; herkes sana bakıyor. Sofra şartı yerine geldi. Biçimi, yani bedeli kimin taşıyacağını, kim seçecek?*
  - ▸ **[Merhamet]** “Hepsini birlikte uyandıralım; tek bir yatak bile komşunun bedelini taşımasın.” → `n97m`
  - ▸ **[Hikmet]** “Biçim seçilmeden kimse uyanmaz. Biçim, bedeli kimin taşıyacağını söyler.” → `n97h`
  - ▸ **[Yiğitlik]** “Komşu yatağın bedelini ben taşırım.” → `n97y`
  - ▸ **[Kurnazlık]** “Notu Konsey yazdı. Uyanışı yazdıysa anahtarını da yazmıştır: yazanı bulalım.” → `n97k`
`n97m` **Defne:** “Hep birlikte: ben de bunu istiyorum. Ama ‘hep birlikte’ bir söz değil, bir biçim; seçmesi kolay değil.”  
  ↳ *etki:* ilişki Defne +3  → `n98`
`n97h` **Murad:** “Biçim… evet. Tav gibi: süre, ısı, su. Hangisini, ne zaman; sonra konuşacağız. Doğru söyledin.”  
  ↳ *etki:* Hikmet +2  → `n98`
`n97y` **Defne:** “Hayır. Tek başına taşıma. (Murad’a bakmıyor; bakmaması bir bakış.)”  
  ↳ *etki:* Yiğitlik +2  → `n97y2`
`n97y2` *Murad’ın eli kuşağa gidiyor; bir şey söylemek istiyor, söylemiyor. Defne’nin sözü sofranın ortasında kalıyor.*  → `n98`
`n97k` **Kaptan Eleni:** “Not Başkâtip’in adıyla yazılmış; eli kâtip eli değil. Muhakeme’de soracağız: kim yazdı, kimin için?”  
  ↳ *etki:* Kurnazlık +2  → `n98`
`n98` *Pusulanın yedinci yuvasında, boş yerde, kırmızı bir nokta yanıp sönüyor. Kandiller bir an titriyor: bu ışık hanlardan değil.*  
  ↳ *etki:* ipucu-sunum `pusula_kirmizi`  → `n99`
`n99` **Hagop:** “Bedesten. Konsey bu geceyi biliyor, evlat; altı oyu da. Kanunları bizi de bağlar: salonlarını hazırlıyorlar.”  → `n100`
`n100` **Murad:** “Sofra şartı yerine getirir; ahdi çözmez. Konsey’in düzeni sürüyor. Ama bu gece… bu gece ilk kez eksik değildik.”  → `n101`
`n101` *Salon susmuş. İlk dilimin konduğu boş yerde yeşil hırkalı bir yolcu oturuyor: kimse getirmedi, kimse gelişini görmedi.*  → `n102`
`n102` *Başını kaldırmıyor; elleri dizlerinde, hırkası kupkuru.*
  ↳ *yönlendirme:* bayrak `flag_hizir_1` → `n102a` | varsayılan → `n103`
`n102a` *Tabağın kenarında kıştan kalma bir yeşil filiz: bu salonun köşesinde bir böreğe karşılık bırakılmıştı.*  → `n103`
`n103` *Sofranın ışığı ona doğru eğiliyor; kimse itmiyor, kimse çağırmıyor.*
  ↳ *yönlendirme:* bayrak `flag_hizir_2` → `n103a` | varsayılan → `n104`
`n103a` *Hırkasının yeşili ocakta sararmıyor; yaylada, sıranın dışında bekleyen de aynı yeşildi.*  → `n104`
`n104` *Önündeki tabakta ilk dilim, dokunulmamış.*
  ↳ *yönlendirme:* bayrak `flag_hizir_3` → `n104a` | varsayılan → `n105`
`n104a` *Avucunu kapalı tutuyor: yedinci çakıl orada. Altısı Efes’te külün kenarında kalmıştı.*  → `n105`
`n105` **Hagop:** “Han kanunu: misafirin yeri hep boş kalır. Soru yok, evlat; ama çorbasız kalkmaz.”  → `n106`
`n106` *Hagop kepçeyi sana uzatıyor. Altı kefil susuyor; Murad gözünü yolcudan ayırmıyor.*
  - ▸ **[Merhamet]** “Kâsemi ona uzatırım; çorbadan payımı yesin. (Bedel: kâsesiz kalırım)” → `h_m`
  - ▸ **[Yiğitlik]** “Kefillerin önünde onun için kâse isterim. (Homurtu çıkar)” → `h_y`
  - ▸ **[Hikmet]** “Yolcuya dikkatle bak.” → `h_h`
  - ▸ **[Kurnazlık]** “Sofra kefillerin; payımı korurum.” → `h_k`
`h_h` *Kâseden buhar çıkmıyor; ama kazandaki çorba ona doğru eğiliyor. Altı kefil de aynı yöne bakıyor, ses çıkarmadan.*  → `n106b`
`n106b` *Yolcu bekliyor.*
  - ▸ **[Merhamet]** “Kâsemi ona uzatırım; çorbadan payımı yesin. (Bedel: kâsesiz kalırım)” → `h_m`
  - ▸ **[Yiğitlik]** “Kefillerin önünde onun için kâse isterim. (Homurtu çıkar)” → `h_y`
  - ▸ **[Kurnazlık]** “Sofra kefillerin; payımı korurum.” → `h_k`
`h_m` *Kâseni uzatırsın; yolcu başını kaldırmaz, ama çorba ellerinden kaybolur. Sofraya dönerken omzunun üstünden bakarsın: oturduğu yer boş.*  
  ↳ *etki:* bayrak `flag_hizir_4`; Merhamet +4; ipucu-sunum `hizir_iz`  → `n110`
`h_y` *Kâse istersin; homurtu yükseliyor. ‘Konuk önce,’ dersin, sesini yükseltmeden. Homurtu susuyor; Hagop kâseyi dolduruyor.*  → `h_y2`
`h_y2` *Kâseyi yolcunun önüne bırakırsın; başını kaldırmaz, ama çorba ellerinden kaybolur. Döndüğünde oturduğu yer boş.*  
  ↳ *etki:* bayrak `flag_hizir_4`; Yiğitlik +4; ipucu-sunum `hizir_iz`  → `n110`
`h_k` *Payını korursun. Yolcu bir süre bekliyor; sonra kandil ışığının bittiği yerde karanlığa karışıyor. Boş yer soğuk kalıyor.*  → `n110`
`n110` *Boş yer boş kalıyor; Hagop kimsenin oturmasına izin vermiyor.*
  ↳ *yönlendirme:* bayrak `flag_hizir_4` → `n110a` | varsayılan → `n110b`
`n110a` *Kâsenin kenarında ince bir yeşil iplik kalmış; Hagop dokunmuyor.*  → `n111`
`n110b` *Tabak dokunulmamış, ilk dilim soğumuş; Hagop yine de kaldırmıyor.*  → `n111`
`n111` *Zeynep kemençeyi dizine bırakıyor. Peçenin kenarını düzeltmiyor; elleri ilk kez boşta.*  → `n112`
`n112` **Yaylalı Zeynep:** “Ahdin dördüncü satırı peçemi bağlamıştı. Sofra o düğümü gevşetti; inmesine, kimin önünde ineceğine ben karar vereceğim.”  → `n113`
`n113` **Hagop:** “Defter kapandı, evlat: kâr yok, açık yok. Artan iki yüz akçe sofranın ortağına yazıldı; ortak sensin.”  
  ↳ *etki:* +200 akçe  → `n114`
`n114` *Kefiller kapılara dağılıyor; kandiller birer birer sönerken Kapı Yolu’nun ışığı sende kalıyor. Murad eşikte son kez duruyor.*  → `n115`
`n115` *Defne kekik mürekkebini açıp kâğıdı dizine alıyor. Murad söyleyecek, Defne yazacak, buhar mühürleyecek.*  → `n116`
`n116` ✉ **Murad:** _Evlat, bu mektubu sofradan kalkmadan söylüyorum; Defne yazıyor, buhar mühürlüyor. İlk kez taşıyıcısı da benim._  → `n117`
`n117` ✉ **Murad:** _Üç yıl mektupla yönettim. Buna yöntem dedim; kaçıştı. Mektup soruya cevap vermez; sofra verir, bu gece verdi._  → `n118`
`n118` ✉ **Murad:** _Altı kapı açıldı; altısı da bedelini sayarak karşıladı: han, unvan, kayık, sır, vakit, himaye. Ben hiçbirini sayamazdım._  → `n119`
`n119` ✉ **Murad:** _Uyuyanlar kıpırdadılar; uyanmadılar. Şart yerine geldi, ahit değişmedi. Konsey bu farkı bizden önce biliyor._  → `n120`
`n120` ✉ **Murad:** _Ahit demir gibi: tavı yoksa çatlar. Sofra su vermedir; çatlamadı. Su verilen demir kılıç da olur, mandal da: biçimi sen seç._  → `n121`
`n121` ✉ **Murad:** _Göreme’nin kapısını üç yıl Taş Bekçi tuttu; son kilit bendeydi. Bu gece kilidi açık bıraktım._  → `n122`
`n122` ✉ **Murad:** _Kapıdan geçen yükü taşır; eşikte duran yalnız tanık olur. Ben üç yıl eşikte durdum._  → `n123`
`n123` ✉ **Murad:** _Artık bu kapıdan ben değil, sen geçeceksin. — M._  
  ↳ *etki:* ipucu-sunum `mektup_l9`; **Perde biter** `sp_56_kefil_sofrasi`

