# Kısım 4 — Bağ Bozumu · ana diyaloglar

> **Bu dosya üretilmiştir** (`calc/sd_dlg_k4.py` → `build_dialogue.py ana`); düzenlemek için kaynak betiği düzenleyin. Taslak metindir **[Ö]**: oyun içinde oynanmadı, okuma testi yapılmadı.
> Düğüm kimlikleri (`n12`), seçenek etiketleri (**[Ton]**), koşullar ve etkiler (bayrak, ipucu, eşya, ilişki, özellik) veri paketindeki `dialogues_ana.json` ile birebirdir.
> Anlatıcı satırları *italik*, konuşmalar “tırnak içinde”, mektup ✉ ile gösterilir. 7 diyalog · 349 düğüm · 6132 sözcük (tüm dallar dahil).

#### `dlg_sp22_kokunun_haritasi` — Mersin Limanı: Kokunun Haritası

*Perde:* `sp_22_kokunun_haritasi` · *Yer:* `node_mersin` · *Başlangıç:* `n01` · *52 düğüm, 23 seçenek, 931 sözcük (≈ 6.4 dk)* · Selin’in baharat tezgâhı ve limanı saran ‘Üç Damga Sigortası’ afişleri; kırık bakır havanın onarımı (4 bakır cevheri), ilk partinin damgasız satışı (240 akçe) ve Murad’ın baharat adlarıyla yazılı sipariş işaretleri; Yörük Ali ile tanışma; kanca: ‘Kefilsiz Avı’ ilanı.


**Sahne 1 — Kokuların sokağı**

`n01` *Mersin’e burnundan girersin: kimyon, tuzlu balık, incir kabuğu. Rıhtımın duvarlarında her aralıkta aynı kâğıt var: üç hilal.*  
  ↳ *etki:* ipucu-sunum `mersin_liman`  → `n02`
`n02` *‘ÜÇ DAMGA SİGORTASI. Her yük, her yol, her kefil güvencede. Damgasız yük kapıdan geçmez.’ Altında üç küçük hilal.*  → `n03`
`n03` *Kâğıtların altında bir tezgâh: sepetler, torbalar, tavandan sarkan kırmızı biberler. Arkasındaki biri burnunu havaya kaldırmış.*  → `n04`
`n04` **Baharatçı Selin:** “Dur. Kekik… Sivas kekiği, üstünde bir elin sıcaklığı var. Kuzenim Defne’nin kokusunu bin adım öteden tanırım, kardeşim.”
  - ▸ **[Merhamet]** “Defne’yi tanıyorsun demek. Nasıl biri bu kuzen?” → `n05a`
  - ▸ **[Kurnazlık]** “Burnun mektuptan hızlı. Başka neyi okuyorsun benden?” → `n05b`
  - ▸ **[Yiğitlik]** “Kekik benim. Kimsenin kuzenine borcum yok.” → `n05c`
  - ▸ **[Hikmet]** “Koku adres gibi bir şey. Ben nereye çıkıyorum?” → `n05d`
`n05a` **Baharatçı Selin:** “Az konuşur, çok bilir. Ağını bana hiç açmadı; ben de sormadım. Sormak ucuz görünür kardeşim, sormamak sonra pahalıya çıkar.”  
  ↳ *etki:* ilişki Baharatçı Selin +2  → `n06`
`n05b` **Baharatçı Selin:** “Terini, tuzunu, bir de yol yorgunluğunu. Yüzün susuyor, çantan konuşuyor. Pazarlığa bu kadarı yeter.”  → `n06`
`n05c` **Baharatçı Selin:** “Ha! Borç dedin, hesap açıldı. Dostluk bedava, borç faizli; ikisini de ayrı tezgâhta satarım.”  → `n06`
`n05d` **Baharatçı Selin:** “Yolda duran birine çıkıyorsun: ne gelmiş ne gitmiş. Kokun hep ‘henüz’ diyor. İyi koku, kötü müşteri.”  → `n06`
`n06` **Baharatçı Selin:** “Ben Selin. Burada koku ölçer, fiyat biçerim. Baharat yalan söylemez; kokusu karşındakinin niyetini taşır. Senin niyetin ne?”
  - ▸ **[Hikmet]** “Murad’ın mektubu kimyonla, safranla konuştu. O dili öğrenmeye geldim.” → `n07a`
  - ▸ **[Yiğitlik]** “Murad’ın izini sürüyorum. Güney yolu beni sana getirdi.” → `n07b`
  - ▸ **[Merhamet]** “Önce şu çatlak havana bakayım; gözüm ona takıldı.” → `n07c`
`n07a` **Baharatçı Selin:** “Murad’ın adı… Bu tezgâhta üç yıldır anılmadı. Kimyon, safran, karabiber: onun dili. Defterimde duruyor; ama önce bir iş var.”  → `n08`
`n07b` **Baharatçı Selin:** “Murad Usta’yı arayan çok, bulan yok. Ben de bulmadım; yalnız defterim bir şey saklıyor. Önce küçük bir iş, kardeşim.”  → `n08`
`n07c` **Baharatçı Selin:** “Gözün keskin; çoğu bir şey görmeden geçer. O havan benim ninemin. Dilsiz kalmasının tek sebebi o çatlak.”  → `n08`
`n08` *Tezgâhın ucunda kırık bir bakır havan duruyor: ortadan çatlamış, ağzı kıl payı kapalı. Çatlaktan kimyon kokusu sızıyor.*  → `n09`
`n09` **Baharatçı Selin:** “Çatlayalı beri baharatı sepette dövüyorum; koku dağılıyor, fiyat düşüyor. Kokusu dağılan baharat yarı fiyata gider.”  → `n10`
`n10` **Baharatçı Selin:** “Dört bakır cevheri getir, havanı onar. İlk partiyi öğütelim; kâr yarı yarıya. Pazarlık tokalaşmadır: sıkıp bırakmazsan kemik kırılır.”
  - ▸ “Getirdim. (4 bakır cevheri)” *(koşul: eşya `item_bakir_cevheri`×4)* → `n12`
  - ▸ **[Kurnazlık]** “Cevheri ben getiriyorum; payın üçte ikisi benim olsun.” *(bir kez)* → `n10b`
  - ▸ “Henüz değil. Bakırı nerede bulurum?” → `n11x`
`n10b` **Baharatçı Selin:** “Üçte iki! Kemik kırılır dedim. Yarı yarıya; havanın da bir payı var, o da benim ninem.”  → `n10`
`n11x` **Baharatçı Selin:** “Bakır Küre ocaklarında, Kastamonu yolunda; dört parça yeter. Havan beklemeyi bilir, ben bilmem. Çabuk dön.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`

**Sahne 2 — Havan ve ilk parti**

`n12` *Cevherleri küçük ocağa atarsın; Selin körüğü tezgâhın ardından çeker. Bakır önce kızarır, sonra bal gibi akar.*  
  ↳ *etki:* − `item_bakir_cevheri`×4; ipucu-sunum `havan_dokum`  → `n13`
`n13` *Bakır çatlağa dolarken kimyon kokusu metalin kokusuna karışır: sıcak, kuru. Ferhat’ın verdiği mektubun mührüyle aynı koku.*  → `n14`
`n14` **Baharatçı Selin:** “İşte! Havan ‘evet’ dedi. Kimyonla sumağı yedi parmakla öğüteceğiz; sesini dinle, bakırın şarkısı bu.”  → `n15`
`n15` *Havan gümbürdüyor, koku sokağa taşıyor. Kapıya bir kuyruk diziliyor: iki balıkçı, yelkenci bir kadın, parmak ucunda yükselen bir çocuk.*
  - ▸ **[Merhamet]** “Çocuğa bir tutam bedava ver.” → `n15a`
  - ▸ **[Kurnazlık]** “İyi öğütülene iyi fiyat. Kuyruğa fiyatı sen söyle.” → `n15b`
  - ▸ **[Yiğitlik]** “Sırayı bozan balıkçıya sert çık.” → `n15c`
`n15a` **Baharatçı Selin:** “Bedava mı? Peki; bu tutam senin payından düşer. Çocuğun gülüşü bana kalır, o ücretsiz.”  
  ↳ *etki:* Merhamet +2  → `n16`
`n15b` **Baharatçı Selin:** “Sen tezgâh başında doğmuşsun! Fiyatı koku söyler, ben yalnız tekrar ederim.”  
  ↳ *etki:* Kurnazlık +2  → `n16`
`n15c` **Baharatçı Selin:** “Balıkçı geri çekildi, sıra düzeldi. Tezgâhıma bekçi almışım da haberim yokmuş!”  
  ↳ *etki:* Yiğitlik +2  → `n16`
`n16` **Baharatçı Selin:** “Üç saatte bitti! Bu partiyi damgasız sattım, kardeşim; Üç Damga duymasın. Payın yarısı burada: iki yüz kırk akçe.”  
  ↳ *etki:* +240 akçe; ipucu-sunum `kese_aldin`  → `n17`
`n17` **Baharatçı Selin:** “Prim yirmide bir; ben ödemiyorum. Ödemeyenin kapısına mühür basılır. Sigorta dedikleri şey kapıyı kilitleyen anahtar.”  → `n18`
`n18` **Baharatçı Selin:** “Primi Rüstem Ağa’nın kâtipleri toplar; kendisi Gülek’te oturur, bizim gibi kokulu işlere gelmez. Poliçeyi kırmızı mumla mühürler.”  → `n20`

**Sahne 3 — Koku defteri**

`n20` **Baharatçı Selin:** “Şimdi asıl hesabı ödeyeyim. Murad Usta bana ‘çorba malzemesi’ siparişi verirdi; ama kimse bu kadar azıyla çorba yapamaz.”  → `n21`
`n21` *Tezgâhın altından yağlı kapaklı bir defter çıkar. Sayfalar kokulu; her satırın yanında küçük bir burun çizimi var.*  → `n22`
`n22` **Baharatçı Selin:** “Gülek’e: kimyon iki. Silifke’ye: safran bir, karabiber sıfır. Çamlıyayla’ya: sumak üç. Gülek’te kimyon yetişmez. Oku bakalım.”
  - ▸ **[Hikmet]** “Kimyon geçit açık demek. İki: iki gün açık kalır.” *(bir kez)* → `n23a`
  - ▸ **[Kurnazlık]** “Safran bir, karabiber sıfır: tuzak tek ve gerçek.” *(bir kez)* → `n23b`
  - ▸ **[Merhamet]** “Sumak üç: Çamlıyayla’da üç gün sofra açık.” *(bir kez)* → `n23c`
  - ▸ “Anladım. Haritayı kokudan çıkardım.” → `n24`
`n23a` **Baharatçı Selin:** “Doğru: kimyon geçit açar, sayı kaç gün açık kalacağını söyler. Sen kokuyu okurken ben sayıyı unutuyordum.”  → `n22`
`n23b` **Baharatçı Selin:** “Karabiber sıfır: yalan yok. Safran bir: tek tehlike. Murad böyle konuşurdu; az, ama yerli yerinde.”  → `n22`
`n23c` **Baharatçı Selin:** “Sumak üç: üç gün su, üç gün sofra. Yörüklerin kanunu bu; Ali’yi tanıyınca anlarsın.”  → `n22`
`n24` **Baharatçı Selin:** “Kokunun haritası bu: yolun yarısı koku, yarısı sayı. Murad sipariş defterimi haritaya çevirmiş, ben bilmeden doldurmuşum.”  
  ↳ *etki:* ipucu `clue_baharat_isaretleri`  → `n25`
`n25` **Baharatçı Selin:** “Üç Damga’nın adamları defterimi iki kez karıştırdı; bir şey bulamadılar. Burun yazısı mürekkeple okunmaz. Bir de bilmecem var.”  → `n26`
`n26` **Baharatçı Selin:** “Sofraya üç tat gelir: tatlı, tuzlu, acı. Dördüncüsünü kimse getirmez; sofradan çıkarken götürürsün. Nedir o?”
  - ▸ **[Hikmet]** “Sofrada olmayan bir tat… Düşüneceğim.” → `n26a`  *etki:* görev başlar `q_ustalik_baharat`
  - ▸ **[Kurnazlık]** “Cevabı şimdi söyle; ücretini sonra konuşuruz.” → `n26b`  *etki:* görev başlar `q_ustalik_baharat`
`n26a` **Baharatçı Selin:** “İşte usta adayı. Cevabı söylemem; söylersem tat olmaz, söz olur.”  → `n30`
`n26b` **Baharatçı Selin:** “Bu mal veresiye satılmaz, kardeşim. Kendin bulacaksın; o zaman damağında kalır.”  → `n30`

**Sahne 4 — Yörük Ali ve kapıdaki ilan**

`n30` *Kapıya bir gölge düşer: iri, ağır adımlı biri. Elini havada, görünmez bir hayvanın sırtını okşar gibi gezdiriyor.*  → `n31`
`n31` **Toroslu Yörük Ali:** “Selin. Sumak hazır mı? Kuzular yamaçta beklemez.”  → `n32`
`n32` **Baharatçı Selin:** “Hazır, Ali Ağa. Bu da Sivas’tan gelen biri; Gülek’e çıkacak. Yolu sen bilirsin.”  → `n33`
`n33` **Toroslu Yörük Ali:** “Misafir… Koç bile ilk gün yabancıya boynuz vurmaz. Çadırım var, sofram var. Soru yok.”
  - ▸ **[Merhamet]** “Sofrana yük olmam. Karşılığında iş görürüm.” → `n34a`
  - ▸ **[Kurnazlık]** “Kestirme yol biliyorsan konuşalım.” → `n34b`
  - ▸ **[Yiğitlik]** “Yolun zor yerini ben alırım.” → `n34c`
  - ▸ **[Hikmet]** “Neden soru yok?” → `n34d`
`n34a` **Toroslu Yörük Ali:** “Misafir çalışırsa ev sahibi utanır. Yine de yağmur sürüyü dağıttı; bir elim eksik. Gel, utanma payı bende kalsın.”  → `n35`
`n34b` **Toroslu Yörük Ali:** “Kestirme dağdan geçer. Dağ aceleciyi sever, misafir; kemiğini bile saklar. Ben yolu sürerim, sen yürürsün.”  → `n35`
`n34c` **Toroslu Yörük Ali:** “Cesur kuzu uçuruma ilk gider. Zor yeri ben alırım; sen arkadan gel, sırtını sürüye ver.”  → `n35`
`n34d` **Toroslu Yörük Ali:** “Konağımda anlatırım, misafir. Hayvan yolda su içmez; evde içer.”  → `n35`
`n35` **Baharatçı Selin:** “Gülek’e Ali götürür; ama önce kapıdaki ilanı oku.”  → `n36`
`n36` *Kapıya çıkarsın. Bir saat önce orada olmayan yeni bir kâğıt var: kalın, ezilmiş, kenarında kırmızı bir mum damlası.*  → `n37`
`n37` *‘KEFİLSİZ AVI. Kefili bulunmayan yabancı bildirilecek, ilk durakta tutulacak.’ İmza: ‘M.-başı K.D.’ Ad yok, yüz yok.*  → `n38`
`n38` *Selin arkandan gelir, kâğıdı tek hamlede söker ve burnuna götürür. Mürekkep yeni, mum eski.*  → `n39`
`n39` **Baharatçı Selin:** “Hep böyle başlar, kardeşim: önce kâğıt, sonra kapı. Okudun; ben okumadım, sen de görmedin.”  → `n40`
`n40` **Toroslu Yörük Ali:** “Kâğıt yırtılır, yol kalır. Gün doğmadan çıkarız, misafir.”  
  ↳ *etki:* açılır `node_gulek_hani`; açılır `node_silifke`; açılır `node_alanya`; açılır `node_mut`; **Perde biter** `sp_22_kokunun_haritasi`

#### `dlg_sp23_toroslarda_uc_gun` — Torosların Misafiri

*Perde:* `sp_23_toroslarda_uc_gun` · *Yer:* `node_camliyayla` · *Başlangıç:* `n01` · *47 düğüm, 20 seçenek, 863 sözcük (≈ 6.0 dk)* · Ali’nin kıl çadırında üç gün soru sorulmaz (Üç Gün Kanunu); üçüncü gece Ali’nin Kara Kış anlatısı (‘hanlar kapı açıktı; sonra kâğıt geldi’); gece yürüyüşünde kayada Şahmaran izi ve uzaktan Belkıs’ın silueti; dördüncü gün ‘ocağın bedeli’; Kerem’in yol notu; kanca: Gülek’te sigorta tabelası.


**Sahne 1 — Yörük konağı: ilk sofra**

`n01` *Ali’yle Torosların eteğinden çıkarsın. Yamaçta kıl çadırlar, koyun çanları, ateş kokusu: Çamlıyayla yaylası, Ali’nin konağı.*  
  ↳ *etki:* ipucu-sunum `camliyayla_konak`  → `n02`
`n02` *Çadırın eşiğinde Ali durur ve elini havada gezdirir; görünmez bir atın yelesini okşar gibi. Sonra yol verir.*  → `n03`
`n03` **Toroslu Yörük Ali:** “Eşik. Sağ ayakla geç, misafir. Bu kapı sana üç gün soru sormaz; ben de sormam.”
  - ▸ **[Merhamet]** “Sağ ayakla geçerim. Ocağa selam olsun.” → `n04a`
  - ▸ **[Kurnazlık]** “Üç gün sonra sorarsan, cevabım hazır olur.” → `n04b`
  - ▸ **[Hikmet]** “Soru sormamak, birini tanımaya yeter mi?” → `n04c`
`n04a` **Toroslu Yörük Ali:** “Ocak selamı duyar; kapı da duyar. Selam veren kapıya borçlu kalmaz, misafir; kapı ona borçlu kalır.”  → `n05`
`n04b` **Toroslu Yörük Ali:** “Hazır cevap tazı gibidir; çabuk koşar, hep yanlış tavşanı yakalar. Üç gün bekle, tavşan kendi gelir.”  → `n05`
`n04c` **Toroslu Yörük Ali:** “Soru kapıyı çalar. Sormamak kapıyı açık bırakır; içeri kim girerse kendi ayağıyla girer.”  → `n05`
`n05` *Çadırın içi sıcak: kilimler, ocak, bir köşede sessizce yufka açan kadın. Öbür köşede uyuyan genç bir adam; avucunda soluk süt rengi bir iz.*  → `n06`
`n06` *Sini kurulur: sıcak yufka, yoğurt, tereyağı, bal. Kadın tek söz etmeden tabağını önüne iter. Ali ilk lokmayı senden önce yemez.*  → `n07`
`n07` **Toroslu Yörük Ali:** “Ye, misafir. Ekmek soru sormaz, tuz da sormaz. Sorular sofra kalkınca başlar; o da dördüncü gün.”
  - ▸ **[Merhamet]** “Köşedeki genç kim?” *(bir kez)* → `n07a`
  - ▸ **[Hikmet]** “Samsun’da Temel’den hamsi tarifi aldım. Sofraya yakışır mı?” *(bir kez)* → `n07b`
  - ▸ “Doydum. Teşekkür ederim, ev sahibi.” → `n10`
`n07a` **Toroslu Yörük Ali:** “Üç gün dolmadı. Bu senin kusurun değil, ocağımın kuralı. Ye; dördüncü gün ocak kendi konuşur.”  → `n07`
`n07b` **Toroslu Yörük Ali:** “Deniz balığı dağa çıkmaz, tarif çıkar. Misafirin getirdiği tarif, sofraya konmuş ekmek gibidir; kadın bilsin.”  → `n07`

**Sahne 2 — Üçüncü gece: Kara Kış**

`n10` *Üç gün geçer. Birincide koyun sağarsın, ikincide direk onarırsın, üçüncüde hiçbir şey yapmazsın. Kimse sormaz; garip bir hafiflik.*  → `n11`
`n11` *Üçüncü gece ocak başında hikâye saati. Kadın yün eğirir, genç adam yerinde uyur. Ali elini havada gezdirip başlar.*  → `n12`
`n12` **Toroslu Yörük Ali:** “Hikâye armağandır, soru değil. Yirmi dört yıl önce dağ üç ay kapandı, misafir. Kar çadır direğini gömdü.”  → `n13`
`n13` **Toroslu Yörük Ali:** “Koyun yem bulamadı, insan ekmek. Aşağıda hanlar vardı. O kış hancılar kimseye ‘kefilin kim’ demedi; kapı açıktı.”  → `n14`
`n14` **Toroslu Yörük Ali:** “Ocak başında yüz kişi yattı; kimi tanıdık, kimi yabancı. Kış bitti, kar çözüldü. Sonra kâğıt geldi.”  → `n15`
`n15` **Toroslu Yörük Ali:** “‘Ruhsat’ dediler. Han kapısına levha asıldı: ruhsatsız konuk alınmaz. Kapı yine açıktı; yalnız aralığı daraldı.”
  - ▸ **[Hikmet]** “Önce herkes kefildi; sonra kefil bir kâğıda yazıldı.” → `n16a`
  - ▸ **[Merhamet]** “O kış senin kapın da açık mıydı?” → `n16b`
  - ▸ **[Kurnazlık]** “Kâğıdı kim çıkardı? Kimin adına?” → `n16c`
  - ▸ **[Yiğitlik]** “O levhaları indiren çıkmadı mı?” → `n16d`
`n16a` **Toroslu Yörük Ali:** “Sözü iyi tartıyorsun. Kış boyu bir söz yürüdü; bahar gelince sözün üstüne mühür bastılar. Söz yürür, kâğıt durur.”  → `n17`
`n16b` **Toroslu Yörük Ali:** “Açıktı. Çamlıyayla geçidini yirmi dört kış açık tuttum, ruhsatsız. Bedelini kimse sormaz; ben de söylemem.”  → `n17`
`n16c` **Toroslu Yörük Ali:** “Kâtipler geldi, kâğıt gösterdi. Altında ad yoktu; yalnız kırmızı bir mühür. Ad sormak rüzgâra sormaktır.”  → `n17`
`n16d` **Toroslu Yörük Ali:** “Çıktı. Levhayı indirenin kapısı ‘kâğıtsız’ yazıldı. Yürek bir günlüktür, misafir; kapı ise yıllarca ayakta durmalı.”  → `n17`
`n17` **Toroslu Yörük Ali:** “Yirmi dört yıl geçti; geçit hâlâ açık. Ama hanlara uğrasam yüzüme bakmazlar. Orada ruhsatsız at bile su içemiyor.”  
  ↳ *etki:* ipucu `clue_kara_kis_ali`  → `n18`
`n18` **Toroslu Yörük Ali:** “Sofraya bir kez oturan o ocağın borcunu bilir. Yarın dördüncü gün; ocak bedelini söyler, misafir.”  → `n20`

**Sahne 3 — Gece yürüyüşü: kayada iz**

`n20` *Uyku gelmez. Çadırdan çıkıp yamaca yürürsün; yıldızlar alçakta, bir kangal köpek sessizce peşinden geliyor.*  → `n21`
`n21` *Yamaçtaki kayaya kazınmış bir iz: kadın gövdesi, belden aşağısı sarmal yılan. Yosun çökmemiş; biri temiz tutuyor. Elin kabartmaya uzanır.*  → `n22`
`n22` *Yukarıda, kayanın en yüksek yerinde bir siluet. Kıpırdamıyor; gözü yarı kısık, seni yıldızlar gibi sayıyor.*  → `n23`
`n23` **Şahmaran İzci Belkıs:** “Elini izden çek. Bu iz bakanın gözüne bakar; dokunanın dilini ister.”
  - ▸ **[Hikmet]** “Belkıs? Murad senden söz etmişti.” → `n24a`
  - ▸ **[Yiğitlik]** “Kimsin sen? Aşağı in, yüzünü göster.” → `n24b`
  - ▸ **[Merhamet]** “Rahatsız etmek istemedim. Gidiyorum.” → `n24c`
`n24a` **Şahmaran İzci Belkıs:** “Adımı yel taşımış. Mağara sözünü unutmaz; ben de unutmam. Gülek’te konuşuruz; anlatırım, hepsini değil.”  → `n25`
`n24b` **Şahmaran İzci Belkıs:** “Yüzüm Gülek’te. Yukarıda durmak gözcülüğümdür; aşağıda yılan konuşur, ben değil. Mağara acele edeni sevmez.”  → `n25`
`n24c` **Şahmaran İzci Belkıs:** “Soru sormadan çekilen, mağaranın hoşuna gider. Dön yatağına; dağ geceleri susar, gündüz anlatır.”  → `n25`
`n25` *Siluet gölgeye karışır. Dönerken ocak başında Ali’yi görürsün: elini havada gezdiriyor; uyumamış, gözcüyü o da biliyor.*  → `n30`

**Sahne 4 — Dördüncü gün: ocağın bedeli**

`n30` *Dördüncü sabah ateş harlanır. Sen yüzünü yıkarken Ali elini havada gezdirir ve sesini alçaltır.*  → `n31`
`n31` **Toroslu Yörük Ali:** “Dördüncü gün. Ocak bedelini söyler, misafir: kapına bir gün yabancı gelirse, ona da üç gün soru sormazsın.”
  - ▸ **[Hikmet]** “Söz. Bir ocağın bedeli, başka bir ocağı yakmak olsun.” → `n32a`  *etki:* ilişki Toroslu Yörük Ali +3
  - ▸ **[Merhamet]** “Kefilsiz biri gelirse sofram ona da açık.” → `n32b`  *etki:* ilişki Toroslu Yörük Ali +3
  - ▸ **[Yiğitlik]** “Kapıyı kırmaya gelene de mi?” → `n32c`
  - ▸ **[Kurnazlık]** “Karşılığında sen bana ne borçlusun?” → `n32d`
`n32a` **Toroslu Yörük Ali:** “Söz yürür, misafir; yüküne al. Bu kapıdan çıkan söz, başka kapıda ocak olur.”  → `n33`
`n32b` **Toroslu Yörük Ali:** “Kefilsiz… Bu sözü dağda duymak güzel. Kapının aralığı biraz daha açıldı.”  → `n33`
`n32c` **Toroslu Yörük Ali:** “Kırmaya gelen çalmaz; çalmayan misafir değildir. Ona soru sorulur, çekiçle. Ama önce çalıp çalmadığına bak.”  → `n33`
`n32d` **Toroslu Yörük Ali:** “Yol. Geçidi ben bilirim; sen yürürsün, ben açık tutarım. Borç, karşılıklı yürümektir.”  → `n33`
`n33` **Toroslu Yörük Ali:** “Koyun sağdın, direk onardın, yük taşıdın. Misafirden iş istemedim, sen yaptın. Emek kapıda kalmaz; al.”  
  ↳ *etki:* +60 akçe; ipucu-sunum `kese_aldin`  → `n34`
`n34` *Gülek yolunda gün ısınır. Bir yol hanının duvarında tebeşirle yazılmış uzun bir not: kenarlarında oklar, satır aralarında düzeltmeler.*  → `n35`
`n35` *‘Gezgin: Gülek’e iki saat. Tam iki saat; hayır, iki saat on dakika. Sağda yeşil kapılı ev; hayır, mavi. Köpek yok; hayır, var, uyuyor.’*  → `n36`
`n36` **Toroslu Yörük Ali:** “Yola geçen biri bırakmış. Çok yazmış; ya çok yürümüş ya hiç yürümemiş. Köpek gerçekten uyuyor, ona bakma.”
  - ▸ **[Hikmet]** “Bu el Kerem’in. Hep bir adım önümüzde.” *(koşul: hasClue=clue_kerem_hep_once)* → `n37a`
  - ▸ **[Kurnazlık]** “Doğruysa işe yarar; yalan ayrıntıya güvenmem.” → `n37b`
  - ▸ **[Yiğitlik]** “Yolun önünü ben tutarım; köpek uyanırsa ben dururum.” → `n37c`
`n37a` **Toroslu Yörük Ali:** “Önde yürüyen izini bırakır, misafir. Dost mu av mı, iz söylemez; ayak söyler. Ayağına dikkat et.”  → `n40`
`n37b` **Toroslu Yörük Ali:** “Yalan ayrıntı uzun yazılır, doğru ayrıntı kısa. Bu uzun; ama köpek uyuyor. İkisini de tartarız.”  → `n40`
`n37c` **Toroslu Yörük Ali:** “Köpek uyanmaz, misafir; uyanan kapı olur. Dağda köpek ısırır, kapı kilitler. Hangisi tehlikeli, görürsün.”  → `n40`
`n40` *Öğleye doğru Gülek Hanı görünür: taş duvarlar, geniş avlu. Bacası tütmüyor. Kapıda yepyeni bir tabela asılı.*  → `n41`
`n41` *Kenarında kırmızı balmumu damlaları: ‘GEÇİT SİGORTA BÜROSU’. Altında üç küçük hilal. Damlalar hâlâ yumuşak, mum yeni.*  → `n42`
`n42` **Toroslu Yörük Ali:** “Bu kapı eskiden tabelasızdı. Kapı tabelalı olunca ocak soğur, misafir. Ben buraya kadar; gerisi senin.”  
  ↳ *etki:* **Perde biter** `sp_23_toroslarda_uc_gun`

#### `dlg_sp24_kizil_muhur` — Gülek Hanı: Kızıl Mühür

*Perde:* `sp_24_kizil_muhur` · *Yer:* `node_gulek_hani` · *Başlangıç:* `n01` · *61 düğüm, 22 seçenek, 1036 sözcük (≈ 7.1 dk)* · Gülek Hanı’nın avlusunda ‘Geçit Sigorta Bürosu’; Rüstem’in sunumu ve ‘Kızıl Mühür Konseyi’ adı (R4); mühürdeki parmaksız avuç izi ve ‘Başkâtip onayladı’ parafı; Murad’ın rota haritasının çapa işaretli kopyası; R4 sonrası dört sesli iç ses; Selin’in mühürlenen tezgâhı (tanık); pusula kapağı pazarlığı (göster / sakla / sahte); kanca: ücretsiz mahzen.


**Sahne 1 — Geçit Sigorta Bürosu**

`n01` *Gülek Hanı’nın avlusu bir büroya dönmüş: sıra sıra masalar, kâtipler, tavandan sarkan poliçe çekmeceleri, her masada bir mum ısıtıcısı.*  
  ↳ *etki:* ipucu-sunum `gulek_buro`  → `n02`
`n02` *Hava sıcak mum, ıslak mürekkep ve ucuz gül yağı kokuyor. Duvarda üç hilal; altında bir söz: ‘Güven pahalıdır; biz ucuzluyoruz.’*  → `n03`
`n03` *Orta masada parmaklarını ovuşturan yuvarlak yüzlü biri kalkar. Gülümsemesi vitrindeki bir mal gibi: etiketi görünmüyor ama var.*  → `n04`
`n04` **Sarraf Rüstem Ağa:** “Hoş geldiniz dostum! Kapıdan giren her ayağa prim ayırdık. Çay bedava, yalnız kaşığı ücretli. Şaka, kaşık da bedava!”
  - ▸ **[Yiğitlik]** “Sigorta almaya gelmedim. Murad’ın izini sürüyorum.” → `n05a`
  - ▸ **[Hikmet]** “Kapınızdaki tabela yeni. Bu han eskiden tabelasızdı.” → `n05b`
  - ▸ **[Kurnazlık]** “Önce poliçelerinizi göstersenize; neyi güvenceye alıyorsunuz?” → `n05c`
`n05a` **Sarraf Rüstem Ağa:** “Murad Usta mı? Bu handa adı fısıltıyla anılır dostum; yüksek sesle anılınca prim yükselir. Önce oturun.”  → `n06`
`n05b` **Sarraf Rüstem Ağa:** “Tabelasız kapı, sigortasız kapıdır dostum. Eski kapı herkese açıktı; herkesin başına dert de açtı. Biz kilidi ucuza veriyoruz.”  → `n06`
`n05c` **Sarraf Rüstem Ağa:** “Merak edeni severim! Yükü, yolu, kefili: üçü bir poliçe, üç damga. Prim yirmide bir; yalnızca simgesel.”  → `n06`
`n06` **Sarraf Rüstem Ağa:** “Sizi bir yerden tanıyorum, dostum. Bafra tarafından haber geldi…”
  ↳ *yönlendirme:* bayrak `flag_bekir_defter_sat` → `n06s` | bayrak `flag_bekir_defter_yak` → `n06y` | bayrak `flag_bekir_defter_ahi` → `n06a` | varsayılan → `n06d`
`n06s` **Sarraf Rüstem Ağa:** “Bekir Ağa’nın defterini bana ulaştıran sizsiniz! Güveninize prim ödemeliyim: ömür boyu yüzde beş indirim, dostum.”  → `n07`
`n06y` **Sarraf Rüstem Ağa:** “Bekir Ağa’nın defterini yaktığınızı duydum. Yazık; kâğıt güvencedir. Yangın poliçesi de satarız, hem ucuza.”  → `n07`
`n06a` **Sarraf Rüstem Ağa:** “Defteri Ankara’ya, Ahi mahkemesine vermişsiniz. Cesaret! Ankara uzak, dostum; ama uzaklığın da primi var.”  → `n07`
`n06d` **Sarraf Rüstem Ağa:** “Haberin yarısını duydum, dostum; yarısını da siz anlatırsınız. Adınızı henüz kayda geçirmedim, bu sefer.”  → `n07`
`n07` *Rüstem sol elini masaya vurur; kâtipler aynı anda mum ısıtıcılarını tutuşturur. Odaya ağır bir koku yayılır: yanık donyağı, kırmızı.*  → `n10`

**Sahne 2 — Rüstem’in sunumu: Konsey**

`n10` **Sarraf Rüstem Ağa:** “Sistemi iki cümleyle anlatayım dostum. Üç Damga: yükünüz, yolunuz, kefiliniz güvencede. Prim yirmide bir; yalnızca simgesel.”
  - ▸ **[Kurnazlık]** “Güvence veren kim? Kefil kim?” → `n11a`
  - ▸ **[Hikmet]** “Güvenin fiyatı olur mu, Rüstem Ağa?” → `n11b`
  - ▸ **[Yiğitlik]** “Korkutmadan satamıyor musunuz?” → `n11c`
`n11a` **Sarraf Rüstem Ağa:** “Kefil kim? Ağır soru, ucuz cevap: havuz. Gönüllülerin havuzu. Kefillerimiz rahat uyusun, biz de rahat uyuruz.”  → `n12`
`n11b` **Sarraf Rüstem Ağa:** “Güven pahalı bir mal, dostum; ben ucuzluyorum. Toptan alır, perakende veririm. Yarısı sevgi, yarısı prim.”  → `n12`
`n11c` **Sarraf Rüstem Ağa:** “Korku bedava dostum; satılan şey korkudan kurtulmak. Ben yalnız kurtuluşu ucuzlatıyorum.”  → `n12`
`n12` **Sarraf Rüstem Ağa:** “Merak etmeyin, poliçeyi ben satarım; mührü ben basmam. Mührü Kızıl Mühür Konseyi basar: tek dükkân, bin güvence.”  
  ↳ *etki:* bayrak `flag_konsey_bilinen`; ipucu-sunum `konsey_adi`  → `n13`
`n13` *‘Kızıl Mühür Konseyi.’ Adı alçak sesle değil, vitrine yazar gibi yüksek sesle söyler. Kâtipler başlarını kaldırmadan yazmayı sürdürüyor.*
  - ▸ **[Hikmet]** “Konsey mi? Bunu ilk kez duyuyorum.” → `n14a`
  - ▸ **[Kurnazlık]** “Konsey’in mührünü yakından görebilir miyim?” → `n14b`
  - ▸ **[Yiğitlik]** “Konsey kim ki hanları kilitliyor?” → `n14c`
`n14a` **Sarraf Rüstem Ağa:** “Duymamanız doğal; reklam yapmayız. İyi mal reklamsız satılır dostum, korkulan mal kendini anlatır.”  → `n15`
`n14b` **Sarraf Rüstem Ağa:** “Elbette, elbette! Bakmak mührü eskitmez. Yalnız dokunmak ücretli; ilk bakış size ücretsiz.”  → `n15`
`n14c` **Sarraf Rüstem Ağa:** “Ben… kilitlemiyorum dostum, kapıyı yalnızca güvenceye alıyorum. Konsey ne kadar güvenceyse o kadar. Hay hay… çay?”  → `n15`
`n15` *Poliçelerin altındaki mühür yakından görünür: kırmızı balmumu, üzerinde düz, parmaksız bir avuç izi. Mahmut’un makbuzundaki iz.*  
  ↳ *etki:* ipucu `clue_kizil_mum_konsey`  → `n16`
`n16` *Prim cetvelinin altında ‘Başkâtip onayladı’ yazıyor. Sola yatık, ölçülü bir paraf: Bekir’in defterinin son sayfasındaki el.*  
  ↳ *etki:* ipucu `clue_ucdamga_sigorta`  → `n17`
`n17` *Rüstem’in arkasında çerçeveli eski bir harita asılı: Murad’ın yol çizgileri. Kenarda küçük bir çapa işareti; mürekkep kekik kokmuyor, kopya.*
  - ▸ **[Hikmet]** “O harita nereden geldi?” *(bir kez)* → `n17a`
  - ▸ **[Kurnazlık]** “Çapa işaretini tanıyorum.” *(bir kez)* → `n17b`
  - ▸ “Haritaya sonra bakarım.” → `n20`
`n17a` **Sarraf Rüstem Ağa:** “Satın aldım dostum, pahalıya. Kimden aldığımı söylersem prim yükselir. Ama çapayı tanıyan, kimden aldığımı da bilir.”  → `n17`
`n17b` **Sarraf Rüstem Ağa:** “Tanıyorsanız ne âlâ. Sır tutmak ücretli dostum; sır açmak daha ücretli. Haritaya dokunmayın, yalnız bakın.”  → `n17`

**Sahne 3 — R4 sonrası nefes: iç ses**

`n20` *Bir an kulakların çınlar; Konsey adı kafanda yankılanır. Dört ses aynı soruyu soruyor: Murad bunu biliyor muydu?*  → `n21`
`n21` *Hikmet: ‘Bilmiyordu denemez. Alarm kuran, bir düzenin varlığını bilir.’*  → `n22`
`n22` *Merhamet: ‘Biliyordu ve susmak zorunda kaldı. İnsan kimin için susar?’*  → `n23`
`n23` *Kurnazlık: ‘Biliyordu; yoksa bu dili sana öğretmezdi. Düşmanın dilini bilen, dost dilini de bilir.’*  → `n24`
`n24` *Yiğitlik: ‘Bilse de bilmese de, Konsey karşında. Adı olan şey bulunur.’*  → `n25`
`n25` *Aynı cümle dört yana çekiliyor. Hangi sesin omzuna yaslanacaksın?*
  - ▸ **[Hikmet]** “Hikmet’in sesine.” → `n26a`  *etki:* Hikmet +2
  - ▸ **[Merhamet]** “Merhamet’in sesine.” → `n26b`  *etki:* Merhamet +2
  - ▸ **[Kurnazlık]** “Kurnazlık’ın sesine.” → `n26c`  *etki:* Kurnazlık +2
  - ▸ **[Yiğitlik]** “Yiğitlik’in sesine.” → `n26d`  *etki:* Yiğitlik +2
`n26a` *Alarm kuran bilir, evet. Asıl soru: neden bilip de saklandı? Cevap, saklanan yerdedir.*  → `n27`
`n26b` *Suskunluk bazen sevgidir. Ama yüze söylenmeyen şeyin faturası başkasına kesilir.*  → `n27`
`n26c` *Yalnız kokuyla anlatmış sana. Ne kadarını söylediğini bilirsin; ne kadarını sakladığını henüz bilmezsin.*  → `n27`
`n26d` *Ad artık elinde. Adı olan şeyin bir gün yüzü de olur; o gün ne yapacağına şimdiden karar ver.*  → `n27`
`n27` *Dört sesin ortak cümlesi kalır: Murad’ın susması bir ders miydi, yoksa saklama mı? Cevap bu hanın altında olabilir.*  → `n30`

**Sahne 4 — Selin ve Rüstem: tanık**

`n30` *Avluda bir gürültü: bir sepet yere çarpar. Selin kapıdan dalar; elinde mühürlü bir kâğıt, yüzü öfkeden kızarmış, burnu havada.*  → `n31`
`n31` **Baharatçı Selin:** “Rüstem Ağa! Tezgâhımın kapısına mühür basmışsın; kokum içeride, ben dışarıda. Baharat sigorta istemez, prim de istemez!”  → `n32`
`n32` **Sarraf Rüstem Ağa:** “Selin Hanım, canım dostum, ödenmemiş prim yedi gündür kayıtlı. Mühür bir hatırlatma; açtırması yalnızca beş akçe.”  → `n33`
`n33` **Baharatçı Selin:** “Hatırlatma! Mührün kokusunu aldım: sığır donyağı, ucuz boya. Kırmızı mumu bile taklit ediyorsun. Ne zaman çıraklığa başladın?”  → `n34`
`n34` **Sarraf Rüstem Ağa:** “Taklit ayıp söz, canım. Kızıl mum Konsey’in; ben yalnız taşıyıcıyım. Taşıyıcının payı da prim olur, o kadar.”  → `n35`
`n35` **Baharatçı Selin:** “Konsey, Konsey! Her duvar ‘Konsey’ diyor, ben görmedim; kokusunu da almadım. Tokalaşıp bırakmıyorsun Rüstem, kemik kırılıyor.”  → `n36`
`n36` *İkisi birden sana döner: Selin tanık arıyor, Rüstem müşteri. Kâtipler yazmayı bırakmış; mum ısıtıcıları çıtırdıyor.*
  - ▸ **[Yiğitlik]** “Selin’in mührü kalkmadan poliçe almam.” → `n37a`
  - ▸ **[Kurnazlık]** “Mührü kim kaldırır? Konsey mi, siz mi? Yazılı yetki gösterin.” → `n37b`
  - ▸ **[Hikmet]** “Mühür kokuyu kapatmaz. Sepeti içeri alın; kimse ceza kesmesin.” → `n37c`
`n37a` **Sarraf Rüstem Ağa:** “Tabii tabii! Kimse kimseyi mecbur etmez dostum. Mührü kaldırırım… yarın sabah, kâtip uyandığında.”  → `n38`
`n37b` **Sarraf Rüstem Ağa:** “Yetki mi? ‘Başkâtip onayladı’ yazısı yetkidir dostum. Ben imza atmam, yalnız satarım; imzayı satmak ayrı bir iş.”  → `n38`
`n37c` **Sarraf Rüstem Ağa:** “Kokuyu kapatamaz, doğru dostum. Ama kayıtlı olan sepettir, koku değil. Mührü yarın değerlendiririz.”  → `n38`
`n38` **Baharatçı Selin:** “Yarın! Yarın tezgâhım olacak mı, onu da söylesene. Kardeşim, bu adamın ‘yarın’ı bir kilit, anahtarı da kendinde.”  → `n40`

**Sahne 5 — Pusula kapağı pazarlığı**

`n40` **Sarraf Rüstem Ağa:** “Selin Hanım’ın durumu bir örnek dostum: sigortasız kapanır; sigortasız ve kefilsiz olana başka daire bakar. Asıl işe gelelim.”  → `n41`
`n41` **Sarraf Rüstem Ağa:** “Elinizde Murad’ın pusulası var; kapağındaki iğne bir kapı kazılınca döner. Alarm, değil mi? Görmeden poliçe yazılmaz.”  → `n42`
`n42` **Sarraf Rüstem Ağa:** “Gösterin, kayda geçsin. Göstermezseniz o da kayda geçer; prim yükselir. Seçim sizin dostum, her seçimin fiyatı var.”
  - ▸ **[Yiğitlik]** “Göster. ‘Bak, ama dokunma.’” → `n43a`
  - ▸ **[Hikmet]** “Sakla. ‘Bu kapak bir sözün; benim değil.’” → `n43b`
  - ▸ **[Kurnazlık]** “Sahte kapak göster: tezgâhtan bir bakır kazan kapağı al.” → `n43c`
`n43a` *Kapağı avucunda tutup uzatırsın. İğne titrer, sonra yere, avlu taşlarının altına doğru eğilir. Rüstem’in gözü bir an parlar, sonra söner.*  → `n44a`
`n44a` **Sarraf Rüstem Ağa:** “Aşağıyı gösteriyor dostum… Demek mahzende hâlâ bir şey var. Çok güzel haber; sizinle dostluk kâr getirir.”  → `n45`
`n43b` *Kapağı avucunda sıkıca tutarsın. Rüstem gülümsemesini bozmaz; yalnız parmakları masada hesap sayar gibi hızlanır.*  → `n44b`
`n44b` **Sarraf Rüstem Ağa:** “Söz mü, dostum? Söz sigortalanmaz ama denemeyi severim. Fikriniz değişirse indirimli.”  → `n45`
`n43c` *Tezgâhtan bir bakır kazan kapağı uzatırsın. Rüstem çevirir, kulağına dayar, ucunda iğne arar gibi bakar.*  → `n44c`
`n44c` **Sarraf Rüstem Ağa:** “Kazan kapağı… Güzel; yalnız çorbası eksik. Sahteyi gösteren, gerçeğini değerli bulur dostum. Prim iki katı.”  → `n45`
`n45` **Sarraf Rüstem Ağa:** “Bu da hoş geldin primi: kırk akçe. Geri istemem; dostluk bedelli, ama ilk el bedava.”  
  ↳ *etki:* +40 akçe; ipucu-sunum `kese_aldin`  → `n46`
`n46` *Selin parayı, sonra Rüstem’in gülümsemesini koklar gibi süzer. Hiçbir şey demez; burnu söylüyor.*  → `n47`
`n47` **Sarraf Rüstem Ağa:** “Bu hanın altını size ücretsiz göstereceğim dostum. Yeter ki yarın yine gelin.”  
  ↳ *etki:* **Perde biter** `sp_24_kizil_muhur`

#### `dlg_sp25_sahmaranin_gozcusu` — Şahmaran’ın Gözcüsü

*Perde:* `sp_25_sahmaranin_gozcusu` · *Yer:* `node_gulek_hani` · *Başlangıç:* `n01` · *42 düğüm, 12 seçenek, 761 sözcük (≈ 5.2 dk)* · Gülek Hanı’nın arkasında yılan pulundan kapı; Belkıs’ın fısıltısı ve Şahmaran Muhafızı (Karar D07: kılıç / 1 şifa iksiri / sır sözü); ‘sır saklamak yalan söylemek değildir’; Selin Defne’nin baharat poşetini uzatır; kanca: ‘Sandık benim ninemin. Anahtarı yemekte.’; Ege açılır.


**Sahne 1 — Mağara girişi**

`n01` *Gülek Hanı’nın arkasındaki yamaçta bir kapı: ne demir ne ağaç; üst üste binmiş binlerce taş pul, nefes alır gibi kıpırdıyor.*  
  ↳ *etki:* ipucu-sunum `magara_kapi`  → `n02`
`n02` **Baharatçı Selin:** “Burnum kapanıyor, kardeşim. Baharat bile kokusunu içine çeker burada: soğuk taş, eski yılan, ürkmüş hayvan. Bu kapı bekçisiz değil.”  → `n03`
`n03` *Pulların arasındaki bir yarıktan fısıltı gelir; yakından mı uzaktan mı, belli değil. Biri gözünü yarı kısıp seni süzüyor.*  → `n04`
`n04` **Şahmaran İzci Belkıs:** “Dağın sesini tanıdın, geldin. Mağara konuşanı değil, dinleyeni sever. Adım Belkıs; Murad söylemiş, yel de söylemiş.”
  - ▸ **[Hikmet]** “Murad yalan söylememi yasaklamıştı. Sana yalan söylemem.” → `n05a`
  - ▸ **[Yiğitlik]** “Murad’ı arıyorum. Bildiğini anlat.” → `n05b`
  - ▸ **[Merhamet]** “Burada bir bekçi varmış. Kimseyi incitmek istemem.” → `n05c`
`n05a` **Şahmaran İzci Belkıs:** “Yalan söylememek her şeyi söylemek değildir; bunu da öğreneceksin. Mağara hepsini bir kerede vermez; ben de vermem.”  → `n06`
`n05b` **Şahmaran İzci Belkıs:** “Bildiğimi anlatırım; hepsini değil. Önce kapı: bekçi seni sayacak, ben tartacağım.”  → `n06`
`n05c` **Şahmaran İzci Belkıs:** “İncitmemek bir başlangıç, yetmez. Bekçi niyete bakar; ama niyetin ağırlığını elinde de arar.”  → `n06`
`n06` **Şahmaran İzci Belkıs:** “Altı kapının dördüncüsünü ben tutarım: Sır. Şahmaran ahdi şu: yer, ad ve kapı bir kez saklanırsa bir daha ele verilmez.”  → `n06b`
`n06b` **Şahmaran İzci Belkıs:** “Kapının önünde ahdin muhafızı yatar; ahit bozulunca uyanır. Onu yenmeni değil, anlamanı isterim. Sır, yılan gibidir.”  → `n06c`
`n06c` **Şahmaran İzci Belkıs:** “Sıkı tutarsan ısırır, gevşek tutarsan kaçar. Doğru tutmayı yalnız bedelini bilen öğrenir.”  → `n07`
`n07` *Pulların içinden iri bir gövde sıyrılır: taş gibi gri, kalın, gözleri iki kor. Nefesinde toprak sesi, ıslık değil.*  → `n10`

**Sahne 2 — Muhafız: Karar D07**

`n10` *Muhafız önünde durur. Arkanda Selin nefesini tutmuş. Bekçiyi geçmenin üç yolu var; üçünün bedeli de ayrı.*  → `n10b`
`n10b` **Baharatçı Selin:** “Kardeşim, baharatçı olarak söylüyorum: tadını bilmediğin şeye kılıç çekme. Çorba bozulur, tuz gider, yara kalır.”  → `n11`
`n11` **Şahmaran İzci Belkıs:** “Seç. Yılan seçimini tartar: kılıç, merhem ya da söz. Seçtiğin, seninle yürür.”
  - ▸ **[Yiğitlik]** “Kılıçla geç. (Belkıs’ın güveni azalır; ‘oy’ için ek görev gerekir)” → `n20y`  *etki:* bayrak `flag_sahmaran_oldur`; Yiğitlik +8; ilişki Şahmaran İzci Belkıs -10; görev ertelenir `q_kefalet_mersin`
  - ▸ **[Merhamet]** “1 şifa iksiri sun. (Belkıs’ın güveni artar; muhafızın pulu sende kalır)” *(koşul: eşya `item_pot_sifa`×1)* → `n20p`  *etki:* − `item_pot_sifa`×1; bayrak `flag_sahmaran_panzehir`; Merhamet +8; ilişki Şahmaran İzci Belkıs +10; görev başlar `q_kefalet_mersin`
  - ▸ **[Hikmet]** “Sır sözü ver. (Mağarayı söylemezsin; Muhakeme’de Belkıs’ı yalnız rızasıyla çağırırsın)” → `n20s`  *etki:* bayrak `flag_sahmaran_soz`; Hikmet +8; ilişki Şahmaran İzci Belkıs +8; görev başlar `q_kefalet_mersin`
`n20y` *Kılıcı çekersin. Muhafız ağır ama çevik; üç savuruşta taş pulları dökülür, gövdesi eşiğe yığılır. Mağaradan uzun bir ıslık yükselir.*  
  ↳ *etki:* ipucu-sunum `muhafiz_dustu`  → `n21y`
`n21y` **Şahmaran İzci Belkıs:** “Yılan söylemeden öldü. Mağara bunu unutmaz, ben de unutmam. Oyum için bir bedel ödeyeceksin; ödemeden yürümezsin.”  → `n22y`
`n22y` **Şahmaran İzci Belkıs:** “Muhakeme günü oyum bir koşula bağlı: kefilsiz bir aileye bir gece kapını aç. Yılanın borcunu insanın kapısı öder.”  → `n23y`
`n23y` **Baharatçı Selin:** “Kılıç hızlı kardeşim, pazarlık yavaş. Yavaşlar genelde hızlıdan uzun yaşar. Not ettim.”  → `n30`
`n20p` *Şişeyi açarsın; kızıl iksirin buharı havaya karışır. Muhafız başını kaldırır, kıpırdamadan koklar. Gözlerindeki kor soluklaşır.*  
  ↳ *etki:* ipucu-sunum `muhafiz_yatti`  → `n21p`
`n21p` *Taş pulların çatlaklarına iksir damlar. Muhafız başını yere bırakır; boynundan soğuk, mat yeşil bir pul düşer, avucuna yuvarlanır.*  → `n22p`
`n22p` **Şahmaran İzci Belkıs:** “İyi. Yılan yaralıydı, sen yarasına baktın. Mağara bunu da unutmaz. Pulu sakla; mağaranın dilinde ‘geçti’ demek.”  → `n22p2`
`n22p2` **Şahmaran İzci Belkıs:** “Gülek’te her yılan seni tanıyacak. İnsanlar tanımaz, yazık; insanın burnu yılandan körelmiştir.”  → `n23p`
`n23p` **Baharatçı Selin:** “Yılanı kokuyla değil yarasıyla tanırlarmış. Bunu bilmiyordum kardeşim; pazarlığa da yarar.”  → `n30`
`n20s` *Elini kalbine koyarsın. Muhafız başını eğer; pulların ucunda tek tek soluk ışıklar yanar, söz her pula yazılıyor gibi.*  
  ↳ *etki:* ipucu-sunum `muhafiz_soz`  → `n21s`
`n21s` **Şahmaran İzci Belkıs:** “Mağaranın yerini, kapısını, yılanını kimseye söylemeyeceksin. Ne rüşvetle, ne korkuyla, ne sevgiyle. Söyle, ben duyayım.”  → `n22s`
`n22s` *Cümleyi sen söylersin; kelimeleri tartarak, hiçbirini düşürmeden. Muhafız gözünü yumar; ışıklar bir bir söner.*  → `n23s`
`n23s` **Şahmaran İzci Belkıs:** “Söz. Yılan duydu, pullar duydu. Sözün ağırlığını omzunda taşıyacaksın; Hagop’un masalını bilirsin.”  → `n23s2`
`n23s2` **Şahmaran İzci Belkıs:** “Bir şey daha: Muhakeme’de beni tanık çağırırsan rızam gerekir. Sözün bedeli budur; bedeli bilen yürür.”  → `n24s`
`n24s` **Baharatçı Selin:** “Duyduğum her sözün fiyatı olur; bunun fiyatı yok, o yüzden en pahalısı. Ben duymadım kardeşim; görmedim, tadına bakmadım.”  → `n30`

**Sahne 3 — Belkıs: sır ile yalan**

`n30` *Pullar aralanır; içeriden soğuk, kuru bir nefes gelir. Belkıs ilk kez yüzünü gösterir: gri gözler, elinde yağlı bir fener.*  → `n31`
`n31` **Şahmaran İzci Belkıs:** “İçeri girmeyeceksin, henüz. Önce şunu duy: sır saklamak yalan söylemek değildir; yalan söylemek de sır saklamak değildir.”  → `n32`
`n32` **Şahmaran İzci Belkıs:** “Sır kapıyı kapalı tutar; yalan kapıyı yok sayar. Biri güveni korur, öbürü güveni yer. Murad bunu bilirdi; bazen unuturdu.”
  - ▸ **[Kurnazlık]** “Saklanan şey de bir yalan değil mi?” → `n33a`
  - ▸ **[Hikmet]** “Camsab sözünü tutsaydı Şahmaran yaşar mıydı?” → `n33b`
  - ▸ **[Merhamet]** “Kapı kapalıysa kefilsizler nereye gider?” → `n33c`
`n33a` **Şahmaran İzci Belkıs:** “Saklamak başka, yok saymak başka. Kapıyı örtersin; kilitlemezsin, yok da saymazsın. Örtülü kapı tıklanınca açılır.”  → `n34`
`n33b` **Şahmaran İzci Belkıs:** “Pullu Hanım, Camsab, Kor. Sözün ağırlığını omuzlayan yatar. Camsab yatmadı; yatan başkası oldu. Sözü tutan sağ kalır mı, bilemem.”  → `n34`
`n33c` **Şahmaran İzci Belkıs:** “Mağara yalnız ahit saklamaz; canını yakacak şeyleri de saklar. Zamanı gelince anlatırım. Hepsini değil.”  → `n34`
`n34` **Şahmaran İzci Belkıs:** “Bir gün biri sana mağarayı sorarsa ‘bilmiyorum’ deme; o yalan olur. ‘Söyleyemem’ de; o sır olur. Yılan farkı duyar.”  → `n40`

**Sahne 4 — Poşet ve sandık**

`n40` **Şahmaran İzci Belkıs:** “Bekçi payı: muhafızı geçene mağara yol parası verir, eski âdet. Bir de panzehir: muhafızın zehri öldürmez, uyutur. Taşı; Ege’de lazım olur.”  
  ↳ *etki:* +360 akçe; + `item_pot_panzehir`×1; ipucu-sunum `kese_aldin`  → `n41`
`n41` **Baharatçı Selin:** “Kuzenimin ulağı sabah geldi, kardeşim. Bir poşet baharat: kimyon, sumak, kuru nane. Bir de not: ‘Karnını doyur, ahit sonra.’ Haklı.”  → `n42`
`n42` *Selin poşeti burnuna götürüp kokladıktan sonra sana uzatır. Bezin kenarına küçük bir kekik dalı işlenmiş: Defne’nin işareti.*
  - ▸ **[Merhamet]** “Defne iyi mi? Başka bir şey yazmamış mı?” → `n43a`
  - ▸ **[Kurnazlık]** “Poşetin ağzını kim açtı? Ulak mühürsüz mü geldi?” → `n43b`
  - ▸ “Poşeti al. Yola çıkmadan karnımı doyururum.” → `n44`
`n43a` **Baharatçı Selin:** “İyi demek istiyor ama iyi yazmıyor; yazısı kekik gibi: yarısı yaprak, yarısı dal. Ağını hâlâ sormadım, kardeşim.”  → `n44`
`n43b` **Baharatçı Selin:** “Mührü sağlam, ağzı sağlam. Kokusunu da aldım; kekik, Defne, bir de yol tozu. Başka koku yok. Merak etme.”  → `n44`
`n44` **Şahmaran İzci Belkıs:** “Sandık benim ninemin. Anahtarı yemekte.”  
  ↳ *etki:* açılır `node_aydin`; açılır `node_kusadasi`; açılır `node_soke_hani`; açılır `node_efes`; **Perde biter** `sp_25_sahmaranin_gozcusu`

#### `dlg_sp26_baharat_sifresi` — Baharat Şifresi

*Perde:* `sp_26_baharat_sifresi` · *Yer:* `node_gulek_hani` · *Başlangıç:* `n01` · *40 düğüm, 11 seçenek, 717 sözcük (≈ 4.9 dk)* · Mağaranın ağzındaki küçük mutfakta Belkıs’ın ninesinden kalma sandık: dört kabartma (tatlı, tuzlu, acı, ‘kendi tadın’); kapı: Aşçılık 22 + ay şerbeti + Sivas böreği + 3 dağ kekiği (tüketilir); köken varyantı (dördüncü tat: ocak / yol / ot); sandıkta Murad’ın pişirme notu; Selin’in getirdiği Selma haberi; kanca: ‘Hana inecek merdiven sağdaki raf.’


**Sahne 1 — Sandık kapağı: dört tat**

`n01` *Belkıs seni mağaranın ağzındaki küçük bir mutfağa alır: taş ocak, kalaylı kazan, duvarda kuru otlar. Ortada eski, kapaklı bir sandık.*  
  ↳ *etki:* ipucu-sunum `magara_mutfak`  → `n02`
`n02` *Kapakta dört kabartma: bal peteği, tuz kristali, yaprak ve bomboş bir yuva. Silik yazı: tatlı, tuzlu, acı… dördüncüsünde yazı yok.*  → `n03`
`n03` **Şahmaran İzci Belkıs:** “Ninemin sandığı. Dört tat ister: tatlı, tuzlu, acı. Dördüncüsünü sandık yazmaz; o tat senin. Mağara onu senden alır.”  → `n04`
`n04` **Baharatçı Selin:** “Benim bilmecem de bu, kardeşim. Cevabı bir sandıkta çıkacak diye aklıma gelmezdi. Baharat yalan söylemez; sandık da söylermiş.”  → `n05`
`n05` *Murad’ın çorbasını hatırlarsın: her handa, her ocakta aynı kazan, aynı sıra. Her seferinde ‘tuzu yetmedi’ derdi; o zaman sormamıştın.*
  - ▸ **[Hikmet]** “Hep aynı sırayla pişirirdi. Sırayı ben de ezberledim.” → `n06a`
  - ▸ **[Merhamet]** “‘Tuzu yetmedi’ derdi ama kimse bir şey eklemezdi.” → `n06b`
  - ▸ **[Kurnazlık]** “Demek çorba bir şifreydi; her ocakta aynı anahtar.” → `n06c`
`n06a` **Şahmaran İzci Belkıs:** “Sıra, kilidin dişidir. Murad dişi çorbayla öğretmiş; yazıyla öğretseydi ele geçerdi. Yazı ele geçer, tat geçmez.”  → `n07`
`n06b` **Şahmaran İzci Belkıs:** “Yetmeyen tuz olmayabilir. Murad’ın kazanında bazen eksik olan, sofradaki boş yerdi. Mağara boş yerleri sayar.”  → `n07`
`n06c` **Şahmaran İzci Belkıs:** “Şifreye benzemez, yemeğe benzer: en iyi saklanan kapı sofradaki kapıdır. Murad ihtiyatlıydı; bunu bilirsin.”  → `n07`

**Sahne 2 — Pişirme sınavı**

`n07` **Şahmaran İzci Belkıs:** “Malzeme sende mi? Ay şerbeti, bir sıcak Sivas böreği, üç dal dağ kekiği: tatlı, tuzlu, acı. Elin de yirmi iki aşçılığı bulmalı.”
  - ▸ “Pişirmeye başlayayım. (Aşçılık 22; şerbet, börek, 3 kekik)” *(koşul: minSkill={'cooking': 22})* → `n08`
  - ▸ “Henüz hazır değilim.” → `n07x`
`n07x` **Şahmaran İzci Belkıs:** “Mağara beklemeyi bilir. Malzemeni topla, elini yetiştir; kazan soğumaz, sandık da kaçmaz.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`
`n08` **Baharatçı Selin:** “Önce tezgâha dizelim: neyin var, neyin yok? Burun yalan söylemez; baharat da söylemez.”
  ↳ *yönlendirme:* eşya `item_ay_serbeti`×1 → `n09` | varsayılan → `n08a`
`n08a` **Baharatçı Selin:** “Tatlı eksik, kardeşim. Ay şerbeti getir; Ege’nin hancıları satar, ya da kendin yap. Sandık beklemeyi bilir.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`
`n09` *Ay şerbetinin kavanozu mum gibi parlıyor; kokusu bal ve gül suyu. Tatlı hazır.*
  ↳ *yönlendirme:* eşya `item_sivas_boregi`×1 → `n10` | varsayılan → `n09a`
`n09a` **Baharatçı Selin:** “Tuz eksik. Sıcak bir Sivas böreği olmalı; tuz sıcakta konuşur, soğukta susar. Taze bir tane getir.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`
`n10` *Sivas böreği hâlâ buharlı, kenarları çıtır. Tuzlu hazır.*
  ↳ *yönlendirme:* eşya `item_dag_kekigi`×3 → `n11` | varsayılan → `n10a`
`n10a` **Şahmaran İzci Belkıs:** “Acı eksik: üç dal dağ kekiği. Kekik acıdır ama sadık acıdır; dilini yakmaz, seni uyarır. Üç dal getir.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`
`n11` *Üç dal dağ kekiği kuru ve yeşil kokuyor. Üç tat hazır; dördüncüsü sende.*  → `n12`
`n12` *Kazanı ocağa koyarsın. Belkıs elini ocağa tutup ısıyı ölçer; Selin burnunu kazana yaklaştırıp gözünü kısar.*  
  ↳ *etki:* − `item_ay_serbeti`×1; − `item_sivas_boregi`×1; − `item_dag_kekigi`×3; ipucu-sunum `corba_kazan`  → `n13`
`n13` **Şahmaran İzci Belkıs:** “Murad’ın sırası yoktu, eli vardı. Önce neyi ısıtırsın? Dilin değil, elin bilsin.”
  - ▸ **[Yiğitlik]** “Kekiği: acı önce uyarsın, çorba uyanık kalsın.” → `n14a`
  - ▸ **[Merhamet]** “Böreği ufalarım; tuz sıcak girsin.” → `n14b`
  - ▸ **[Hikmet]** “Önce koku dinlenir; sıra kendiliğinden gelir.” → `n14c`
  - ▸ **[Kurnazlık]** “Şerbeti sona bırakırım; tatlı son sözdür.” → `n14d`
`n14a` **Şahmaran İzci Belkıs:** “Acı önce konuşur, kapı önce uyarır. Yalnız uyarı uzarsa kimse kapıya gelmez. Ölçülü ol.”  → `n15`
`n14b` **Şahmaran İzci Belkıs:** “Tuz sıcakta konuşur, doğru. Murad bu yüzden hep sıcak yedirirdi; soğuk börek yalnız karın doyurur.”  → `n15`
`n14c` **Şahmaran İzci Belkıs:** “Koku sırayı fısıldar; dinleyen kazanı yakmaz. Murad’ın tek öğüdü buydu: sabret.”  → `n15`
`n14d` **Baharatçı Selin:** “Tatlı son söz, evet; ama son sözü beğenmeyen ilk sözü de unutur. Dikkat et kardeşim, baharat sabırsızı sevmez.”  → `n15`
`n15` **Şahmaran İzci Belkıs:** “Üç tat kaynıyor. Dördüncüsü sende: cebinden, elinden, geçmişinden, senden olanı kat. Ne olduğunu ben bilemem.”
  ↳ *yönlendirme:* köken=blacksmithApprentice → `o_d` | köken=youngCaravaneer → `o_k` | köken=travelingHerbalist → `o_s` | varsayılan → `o_d`
`o_d` *Cebinden ocak külü ve bir kor çıkarırsın; kapağın kenarına, dumanı çorbaya sızacak biçimde koyarsın. Duman, demir, ateş: ocağın tadı.*  → `n16`
`o_k` *Tulumundan son yudum yol suyunu, avucundan bir tutam yol tuzunu dökersin. Deri, toz, tuz: kervanın tadı.*  → `n16`
`o_s` *Çantandan yalnız senin bildiğin bir otu, sabah toplanmış acımsı civanperçemini kazana bırakırsın. Çiğ, toprak, yaprak: yeşilin tadı.*  → `n16`
`n16` *Kapağı kapatırsın. Buhar üç kez yükselip iner; kapaktan dört ayrı koku sızıyor ve hiçbiri ötekine karışmıyor.*  → `n17`
`n17` **Baharatçı Selin:** “Dört koku ayrı ayrı duruyor, karışmadan. Murad’ın çorbası böyleydi: dört yabancı, bir sofra. Baharatla olmaz bu; elle olur.”  → `n18`

**Sahne 3 — Sandık açılır**

`n18` *Çorbadan dört damla kabartmalara indirirsin: petekte bal, kristalde tuz, yaprakta acı, boş yuvada senin tadın. Kapak içten ‘tık’ der.*  → `n19`
`n19` **Şahmaran İzci Belkıs:** “Tadını tanıdı. Sandık yalnız sana açılırdı, Murad öyle kurmuş. Çorba şifreydi ama asıl ihtiyattı.”  → `n20`
`n20` *Kapak yavaşça kalkar. İçinde yağlı bir bez; bezin üstünde, Murad’ın el yazısıyla katlanmış bir not.*  
  ↳ *etki:* ipucu `clue_murad_corba`  → `n21`
`n21` ✉ **Murad (mektup):** _Evlat, çorba dört tattır: tatlı kapıyı yumuşatır, tuz kapıyı korur, acı kapıyı uyarır. Dördüncüsünü ben koymadım; o senin._  → `n22`
`n22` ✉ **Murad (mektup):** _‘Tuzu yetmedi’ dediğimde yetmeyen tuz değildi; sofradaki boş yerdi. Tadı yazıya dökmedim: yazı ele geçer, tat geçmez. — M._  → `n23`
`n23` *Notun altında deri bir kese: yüz yirmi akçe ve üstünde ‘yol parası’ yazılı bir etiket. Murad seni hiç aç yola çıkarmazdı.*  
  ↳ *etki:* +120 akçe; ipucu-sunum `kese_aldin`  → `n24`
`n24` **Baharatçı Selin:** “Bir de benden. Ankara’dan Selma Hanım’ın tiftik bohçası geldi; atkı sana. Kâğıdında babasının yatak bedelinin son taksitini ödemiş.”  → `n25`
`n25` **Baharatçı Selin:** “Makbuzun altına Şifaiye ‘devam eder’ diye not düşmüş. Son taksit ödenince bedel bitmez demek. Bu hesap burnuma yalan koktu.”
  - ▸ **[Kurnazlık]** “Makbuzu sakla. Bu satır bir gün delil olur.” → `n26a`
  - ▸ **[Merhamet]** “Selma’ya yaz: yatak bedeli bitmedi ama yalnız değil.” → `n26b`
`n26a` **Baharatçı Selin:** “Saklarım. Makbuz yalan söylemez; yalan söyleyen onu yazan eldir. Kardeşim, kâğıt da koku bırakır.”  → `n30`
`n26b` **Baharatçı Selin:** “Yazarım. Selma Hanım ‘yalnız değilsin’ cümlesini bohçada atkıyla saklar; ikisi de sıcak tutar.”  → `n30`
`n30` *Sandığın dibinde bir kâğıt daha: Murad’ın eski yazısıyla tek satır: ‘Hana inecek merdiven sağdaki raf.’*  
  ↳ *etki:* **Perde biter** `sp_26_baharat_sifresi`

#### `dlg_sp27_gulek_sir` — Gülek Hanı: Sır

*Perde:* `sp_27_gulek_sir` · *Yer:* `node_gulek_hani` · *Başlangıç:* `n01` · *56 düğüm, 14 seçenek, 951 sözcük (≈ 6.6 dk)* · Rüstem’in ‘ücretsiz’ mahzen turu: sekiz sandık, kâtipler yokken defter (çal / kopyala / bırak); Belkıs sağdaki raftan çıkar, sır ↔ sigorta düeti ve Rüstem’in ağız kayması (tanık + 1 müdahale: ‘söyleyemem’ ile ‘bilmiyorum’); Belkıs’ın sorusu (sır ile yalan), R12: ‘Murad bir zamanlar kırmızı mum yakardı’; kefalet töreni, Ahit’in 4. satırı, Parça IV; kanca: ‘Gerçeği hâlâ sen seçersin.’


**Sahne 1 — Mahzen: defterler**

`n01` *Rüstem sözünü tutar: seni kendi eliyle hanın altına indirir. Merdivenin sonunda geniş bir tonoz; ortada sekiz kalın sandık.*  
  ↳ *etki:* ipucu-sunum `gulek_mahzen`  → `n01b`
`n01b` *Ferhat’ın seyir defterindeki sekiz sandık: tam sekiz. Üç yıl önce mühürsüzdüler; şimdi her kapakta taze kırmızı mum.*  → `n02`
`n02` **Sarraf Rüstem Ağa:** “İşte sözüm dostum: hanın altı ücretsiz! Sekiz sandık, sekiz bölge. Her kefilin adı, her borcun tarihi burada. Kimse bu defterden kaçamaz.”  → `n03`
`n03` *Kâtiplerin masaları boş, mangallar sönük: öğle paydosu. Sağdaki rafın arkası duvarın öbür yerlerinden soğuk; tozunda eski bir el izi var.*  → `n04`
`n04` **Sarraf Rüstem Ağa:** “Bir saniye dostum! Üst katta bir poliçe bekliyor. Dokunmayın; bakmak ücretsiz. Bakmak da kayda geçer tabii, şaka şaka!”  → `n05`
`n05` *Ayak sesleri uzaklaşır. Sandıklardan birinin mührü çatlak; kapağı bir parmak aralık, içinde yağlı deri ciltli bir defter görünüyor.*  → `n06`
`n06` *Sayfalarda adlar, tarihler; bir sütunda kefil, bir sütunda ‘yatak’ ve bir sayı. Her satırın sonunda sola yatık, ölçülü bir paraf.*  
  ↳ *etki:* ipucu `clue_gulek_defterleri`  → `n07`
`n07` *Rüstem dönmeden birkaç dakikan var. Ne yaparsın?*
  - ▸ **[Yiğitlik]** “Defteri koltuğuna sok. (Alarm çalabilir; Rüstem’in güveni kırılır)” → `n10y`
  - ▸ **[Kurnazlık]** “Sayfaları kendi defterine kopyala. (Zaman alır; fark edilmezsen delil olur)” → `n10k`  *etki:* bayrak `flag_defter_kopya`
  - ▸ **[Hikmet]** “Dokunma, kapağı örtüp bırak. (Eli boş çıkarsın; güven kalır)” → `n10b`
`n10y` *Defteri çekersin; kapağın altında gizli bir tel gerilir. Tavandaki küçük çan tek, tiz bir vuruşla çalar.*  
  ↳ *etki:* ipucu-sunum `mahzen_cani`; ilişki Sarraf Rüstem Ağa -4  → `n11y`
`n11y` *Defteri geri bırakırsın; tel gevşer, çan susar. Ama üst katta kapı çarpıldı: merdivende ayak sesleri hızlanıyor.*  → `n12`
`n10k` *Kendi defterini sandığa yaslarsın; sayfa sayfa adlar, tarihler, yatak sayıları. Kalemin sesi taş tonoza karışıyor.*  → `n11k`
`n11k` *Son sayfayı bitirdiğin an merdivende ayak sesleri duyulur. Defteri kapatır, mührün çatlağını parmağınla örtersin.*  → `n12`
`n10b` *Kapağı örtüp elini çekersin. Bazı kapılar kapalı kaldığı için güvendir; sandıkların soğuğu biraz daha hafifler.*  
  ↳ *etki:* ilişki Şahmaran İzci Belkıs +3  → `n12`

**Sahne 2 — Sır ile sigorta: Belkıs ve Rüstem**

`n12` *Rüstem dönüyor. Aynı anda sağdaki raf gıcırdayarak yana kayar; fenerini kaldırmış Belkıs arkasından çıkar.*  → `n13`
`n13` **Sarraf Rüstem Ağa:** “Hanım Belkıs! Davetsiz… yani sürpriz. Mahzen kayıtlı alandır; sizin raflarınız ruhsatsız, hanımefendi.”  → `n14`
`n14` **Şahmaran İzci Belkıs:** “Bu hanın altı davetsiz de olsa ayağımı tanır. Mağara kayda geçmez, Rüstem; rafın arkası senin kâğıdına yazılmaz.”  → `n15`
`n15` **Sarraf Rüstem Ağa:** “Kayda geçmeyen şey korunamaz hanım. Yazarım ki kaybolmasın, sigortalarım ki çalınmasın. Prim yalnızca simgesel.”  → `n16`
`n16` **Şahmaran İzci Belkıs:** “Kayıt koruma değil, saymaktır. Sayılan bir gün satılır. Sır sayılmaz, Rüstem; sır tutulur. Güveni ucuzlatan, güvenenin uykusunu ucuzlatır.”  → `n17`
`n17` **Sarraf Rüstem Ağa:** “Kırmızı mum bizim değil hanım, eski bir ustanın kalıbı. Biz yalnız eritip basıyoruz; usta kalıbını bırakıp da…”  → `n18`
`n18` **Şahmaran İzci Belkıs:** “Rüstem.”  → `n19`
`n19` **Sarraf Rüstem Ağa:** “…Kabalık ettim. Fiyatsız konuşunca dilim hep kayar.”  → `n20`
`n20` **Sarraf Rüstem Ağa:** “Dostum, siz tanıksınız: hanımın mağarasını kayda almalıyım, konum için. Gördünüz mü bu mağarayı? Yazmam gerek.”
  - ▸ **[Hikmet]** “Söyleyemem.” → `n21a`
  - ▸ **[Merhamet]** “Hanımın sırrını sormak ayıptır, Rüstem Ağa.” → `n21b`
  - ▸ **[Kurnazlık]** “Bilmiyorum. (Rüstem’i atlatırsın; Belkıs yalanı duyar)” → `n21c`
  - ▸ **[Yiğitlik]** “Siz söyleyin: o kalıbı kim yaptı, Rüstem Ağa?” → `n21d`
`n21a` **Şahmaran İzci Belkıs:** “Doğru söz: ‘söyleyemem’. Yalan değil, sır. Bu farkı yılan da duyar, mağara da.”  
  ↳ *etki:* ilişki Şahmaran İzci Belkıs +5  → `n21a2`
`n21a2` **Sarraf Rüstem Ağa:** “Söyleyemem mi? Defterde ‘söyleyemem’ diye sütun yok dostum! Sütun açmak da prim ister, hay hay.”  → `n22`
`n21b` **Şahmaran İzci Belkıs:** “Ayıptır, evet. Eski bir söz bu; eskiliği değeri. Sırrı da kibarlığı da kayda geçirmek isteyen ikisini birden yitirir.”  
  ↳ *etki:* ilişki Şahmaran İzci Belkıs +5  → `n22`
`n21c` **Şahmaran İzci Belkıs:** “‘Bilmiyorum’ mu? Yalan; yılan duydu, ben de duydum. Bilmeyen bunu der; bilip diyen kapıyı yok sayar.”  
  ↳ *etki:* ilişki Şahmaran İzci Belkıs -5  → `n22`
`n21d` **Sarraf Rüstem Ağa:** “Kalıp mı? Ben… ustamızın… Hay Allah, çay! Çay söyleyeyim size dostum, çay da ücretsiz, hesapta yok.”  → `n21d2`
`n21d2` **Şahmaran İzci Belkıs:** “Soru yerini buldu. Rüstem korkunca çay ısmarlar; ne kadar korktuysa çay o kadar sıcak olur.”  
  ↳ *etki:* ilişki Şahmaran İzci Belkıs +3  → `n22`
`n22` *Üst kattan bir kâtip seslenir: ‘Ağam, Mersin’den biri mühür davası için bekliyor!’ Rüstem ellerini ovuşturup merdivene yönelir.*  → `n23`
`n23` **Sarraf Rüstem Ağa:** “Müşteri bekletilmez. Siz tanıksınız dostum: hanım sigortasız, ben suçsuz. Prim, gelecek sefere.”  → `n30`

**Sahne 3 — Belkıs’ın sorusu: sır ve yalan**

`n30` *Rüstem’in ayak sesi merdivende kaybolur. Belkıs rafı geri iter; taş taşa oturur. Mahzenin soğuğu mağaranın soğuğuna benzer.*
  ↳ *yönlendirme:* bayrak `flag_defter_kopya` → `n30k` | varsayılan → `n31`
`n30k` **Şahmaran İzci Belkıs:** “Mürekkep taze kokuyor; kopya sende. Sır kopyalanınca çoğalır, bir tarafı hep sızar. Kimin eline vereceğini iyi tart.”  
  ↳ *etki:* ilişki Şahmaran İzci Belkıs +2  → `n31`
`n31` **Şahmaran İzci Belkıs:** “Rüstem’in dili ucuz, sorusu pahalıydı. Şimdi benimkini soracağım: sır ile yalan arasındaki fark, sence ne?”
  - ▸ **[Hikmet]** “Sır güveni korur; yalan güveni harcar.” → `n32a`
  - ▸ **[Merhamet]** “Sır birini korumak için susmaktır; yalan kendini korumak için konuşmak.” → `n32b`
  - ▸ **[Kurnazlık]** “Sır yakalanınca bedel getirir; yalan yakalanınca utanç.” → `n32c`
`n32a` **Şahmaran İzci Belkıs:** “Doğru ama yarım. Sır kimin güvenini korur? Sahibi belli olmayan sır, sır değil, hapistir.”  
  ↳ *etki:* ilişki Şahmaran İzci Belkıs +2  → `n33`
`n32b` **Şahmaran İzci Belkıs:** “Korunan kim, o önemli. Kendini koruyan susarsa yalan söylemiş olur. Doğru tarafa yaklaştın.”  
  ↳ *etki:* ilişki Şahmaran İzci Belkıs +3  → `n33`
`n32c` **Şahmaran İzci Belkıs:** “Bedel ve utanç: ikisini ayıran sensin. Utanç yalandan doğar, bedel sırdan. Bunu bilen fısıldamayı bilir.”  
  ↳ *etki:* ilişki Şahmaran İzci Belkıs +2  → `n33`
`n33` **Şahmaran İzci Belkıs:** “Parçayı vermeden önce sana bir şey söyleyeceğim: sır değil, gerçeğin yarısı. Murad bir zamanlar kırmızı mum yakardı.”  
  ↳ *etki:* ipucu `clue_murad_muhurdar`  → `n34`
`n34` **Şahmaran İzci Belkıs:** “Sivas’ta Heyet’in Mühürdarı’ydı; o Heyet bugün Konsey. Mum, mühür, kalıp onun elindeydi. Rüstem’in bastığı kalıp hâlâ onun kalıbı.”  → `n35`
`n35` **Şahmaran İzci Belkıs:** “Bir kış mumu söndürdü ve gitti. Nedenini bilirim; yarısını söylerim. Öbür yarısı Murad’ın ağzında, sana borcu.”
  - ▸ **[Kurnazlık]** “Rüstem’in kalıbı Murad’ın kalıbı… Demek her şeyi o kurmuş.” → `n36a`
  - ▸ **[Merhamet]** “Bunu bana neden söylemedi? Mektuplarında bile yoktu.” → `n36b`
  - ▸ **[Hikmet]** “Mum yakan da söndüren de aynı el olabilir.” → `n36c`
  - ▸ **[Yiğitlik]** “Bulduğumda yüzüne söylerim. Kaçacak yeri kalmadı.” → `n36d`
`n36a` **Şahmaran İzci Belkıs:** “Kurmadı; öğretti. Kalıp, kuranın değil kullananın olur. Murad bunu bilir; bu yüzden gitti.”  → `n40`
`n36b` **Şahmaran İzci Belkıs:** “Sır saklamak yalan söylemek değildir; ama sevene saklanan sır da yara açar. Murad bunu bilirdi, bazen unuturdu.”  → `n40`
`n36c` **Şahmaran İzci Belkıs:** “Aynı el… Doğru. O el hâlâ ürküyor. Yarasını belki sen kapatacaksın; belki başkası.”  → `n40`
`n36d` **Şahmaran İzci Belkıs:** “Yüzüne söylersin. Ama önce dinlersin; Murad’ın yarım bıraktığı cümleyi sen tamamlama.”  → `n40`

**Sahne 4 — Parça IV: Belkıs’ın kefaleti**

`n40` *Belkıs fenerini yere koyar; koynundan yağlı bezli koyu yeşil bir taş çıkarır. Yüzünde yılan pulu gibi desen var; taş uyur gibi sessiz.*  → `n41`
`n41` **Şahmaran İzci Belkıs:** “Kefaleti söylemeden önce kapıdaki muhafızı anacağım. Çünkü bu taş, kapının rızasıyla verilir.”
  ↳ *yönlendirme:* bayrak `flag_sahmaran_oldur` → `n41y` | bayrak `flag_sahmaran_panzehir` → `n41p` | bayrak `flag_sahmaran_soz` → `n41s` | varsayılan → `n42`
`n41y` **Şahmaran İzci Belkıs:** “Yılanı kılıçla geçtin. Taşı yine de veriyorum: kapının rızası kılıca değil, kapıya bağlı. Oyum ayrı; onu hâlâ kazanacaksın.”  → `n42`
`n41p` **Şahmaran İzci Belkıs:** “Yılanın yarasını gördün; muhafız bunu mağaraya fısıldadı. Taş sana sıcak duracak.”  → `n42`
`n41s` **Şahmaran İzci Belkıs:** “Yılana söz verdin; sözün ağırlığı omzunda. Bu taşı da o ağırlığa bağlıyorum: rıza sır gibi ağırdır.”  → `n42`
`n42` **Şahmaran İzci Belkıs:** “Kefalet üç sözdür. Bir: rızam var, kimse zorlamadı. İki: bedelini biliyorum, kimse saklamadı.”  → `n43`
`n43` **Şahmaran İzci Belkıs:** “Üç: mağarama sığınan her sır, sahibinin rızasıyla konuşur. Rıza vermeyenin sırrı bende kalır, yalan söylemeden.”  → `n44`
`n44` **Şahmaran İzci Belkıs:** “Dördüncü kapının ahdi bu: ‘Sırrı sakladım; yüzümü açmadım, yalan söylemedim.’ Taş yalnız bunu duyunca uyanır.”  
  ↳ *etki:* bayrak `flag_kefalet_mersin`; ipucu-sunum `parca_uyandi`  → `n45`
`n45` *Taşın pulları sırayla ışıldar; tonozdan bir yılan fısıltısı geçer. Belkıs’ın avucunda ak bir iz belirir; süt gibi, ince.*  → `n46`
`n46` **Şahmaran İzci Belkıs:** “Parça IV senin. Sır kapıyı kapatmaz; doğru kapıda açar. Avucumdaki iz de bedelimi gizlemez: ‘kefilim’ diyen yüzünü saklayamaz.”  
  ↳ *etki:* + `item_parca_sir`×1  → `n47`
`n47` **Şahmaran İzci Belkıs:** “Bir de kefilin payı: mağara sandığından yüz otuz akçe. Geri istenmez. Sırdan kâr olmaz, ama emek olur.”  
  ↳ *etki:* +130 akçe; ipucu-sunum `kese_aldin`  → `n48`
`n48` *Taş avucunda soğuk ve ağır; bir yılan gibi kendi kendine sarılıp uyuyor. Aklında tek cümle kalır: Murad bir zamanlar mum yakardı.*  → `n49`
`n49` **Şahmaran İzci Belkıs:** “Güvenini kaybettiysen, gerçeği hâlâ sen seçersin.”  
  ↳ *etki:* **Perde biter** `sp_27_gulek_sir`

#### `dlg_sp28_bag_bozumu` — Bağ Bozumu ve Sahte Mektup

*Perde:* `sp_28_bag_bozumu` · *Yer:* `node_tarsus` · *Başlangıç:* `n01` · *51 düğüm, 14 seçenek, 873 sözcük (≈ 6.0 dk)* · Tarsus’ta Bağ Bozumu: pekmez kazanı, halay, ortak sofra; Rıfat’ın ‘Kızıl Ölçü’ tebliği ve Rüstem’in bağ primi. Rüstem ‘yanlışlıkla’ düşürdüğü F1’i (sahte Matteo mektubu) meydanda okur; Selin burnuna, Ali misafirliğe, Zeynep kemençeye sığınır. Gece Zeynep L5’i sözsüz teslim eder. Kanca: kâğıttaki üç hilal filigranı mum ışığında görünmeyebilir. Hızır izi yok (kasıtlı boşluk).


**Sahne 1 — Bağ Bozumu: kazan, halay, sofra**

`n01` *Tarsus’ta bağ bozumu: küfeler sırtta, sepetler dolu. Meydanın ortasında bakır bir kazanda şıra köpürüyor; hava üzüm ve duman kokuyor.*  → `n02`
`n02` **Baharatçı Selin:** “Kardeşim, burnuma güven: bu şıra yarın pekmez olur. Tezgâhımı mühürlediler ama sofraya mühür vuramadılar; bugün baharat bile gerekmiyor.”  → `n03`
`n03` *Kışlağa inen Yörük kafilesi meydanın kıyısında. Ali kazanın başındaki kalabalığı süzüyor, eliyle havayı sıvazlıyor; sürüsünü sayar gibi.*  → `n04`
`n04` **Toroslu Yörük Ali:** “Misafir, bağ bozumunda kimse elini kucağında oturmaz. Kazan, halay, tebliğ: hangisi eline yakışırsa onu tut; sofra herkese yer ayırır.”  → `n05`
`n05` *Bağ bozumunun üç yüzü var: emek, eğlence, ölçü. Gün batmadan birinden başlamalısın.*
  - ▸ **[Merhamet]** “Kazan başına geç, köpüğü al. (Elin yanar; sofrada yerin olur)” → `n10m`
  - ▸ **[Yiğitlik]** “Halayın başına geç. (Yorulursun; meydan seni tanır)” → `n10y`
  - ▸ **[Kurnazlık]** “Direkteki tebliğe bak. (Eğlence kaçar; bilgi kalır)” → `n10k`
`n10m` *Kazanın dibini tahta kürekle karıştırırsın; şıra koyulaştıkça köpük kenara yığılır. Ali sessizce yanında durup elinin temposunu izliyor.*  → `n11m`
`n11m` **Toroslu Yörük Ali:** “Ocağın bedeli bu, misafir: sıcağa yakın duran soğuğa da dayanır. İlk kâse komşuya gider; komşunun kâsesi boşsa bağ bozulur.”  
  ↳ *etki:* ilişki Toroslu Yörük Ali +3  → `n20`
`n10y` *Halay dönmeye başlar; omuz omuza, adımlar tek vücut. Kenarda bir kemençe halayı sürüklüyor: peçesini düzelten çalgıcı tanıdık, Zeynep.*  → `n11y`
`n11y` **Baharatçı Selin:** “Kardeşim, ayağın hızlı; pazarlıkta da öyle ol, Rüstem’in fiyatları halaydan çabuk döner. Kemençeci peçesini açmaz ama ritmi herkese verir.”  → `n20`
`n10k` *Direğe yeni tebliğ çakılı: ‘KIZIL ÖLÇÜ — her kazan ölçülü, her küfe damgalı.’ Altında Rıfat’ın mührü ve bir prim cetveli: dolu, kuş, hırsız.*  → `n11k`
`n11k` *Cetvelin son satırı: ‘Üçü birden: kefil şartı.’ İhtiyar bir bağcı parmağını satırda gezdirip mırıldanıyor: ‘Kefil ne ola ki, evlat?’*  
  ↳ *etki:* Kurnazlık +2  → `n20`
`n20` *Akşama doğru bağ sahibi herkese pay dağıtır: bozum herkesin işidir. Gören de gösteren de bağın misafiridir. Sana yetmiş akçe düşer.*  
  ↳ *etki:* +70 akçe; ipucu-sunum `kese_aldin`  → `n21`

**Sahne 2 — Düşen mektup**

`n21` *Güneş eğilirken Rüstem kazanın yanındaki sandığa çıkar; kâtipleri yelpaze gibi çevresine açılmış, parmakları para sayar gibi ovuşuyor.*  → `n22`
`n22` **Sarraf Rüstem Ağa:** “Sevgili Tarsuslular! Kızıl Ölçü’nün yeni maddesiyle her küfe ölçülü, her kazan damgalı. Prim yalnızca simgesel, hay hay, simgesel!”  → `n23`
`n23` **Baharatçı Selin:** “Simgesel. Rüstem’in ağzında ‘simgesel’ pahalının başka adıdır.”  → `n24`
`n24` *Rüstem mendilini çıkarırken cebinden katlanmış kalın bir kâğıt kayar; kazanın yanındaki taşın üstünde, herkesin gözü önünde açılır.*  → `n25`
`n25` **Sarraf Rüstem Ağa:** “Aman! Yanlışlıkla… Sakın okumayın, mahrem yazışma! Yani… okuyacaksanız birlikte okuyalım, kimse tek başına yanlış anlamasın.”  → `n26`
`n26` *Kalabalık yaklaşır. Bir ihtiyar bağcı kâğıdı kapıp Rüstem’e uzatır: ‘Sen oku Ağa, bizim gözümüz görmez.’ Rüstem boğazını temizler.*  → `n27`
`n27` **Sarraf Rüstem Ağa:** “Madem ısrar ediyorsunuz. Okuyorum; ama sorumluluk benim değil, kâğıdın. Prim ödenmemiş sır herkesin sırrıdır.”  → `n28`
`n28` ✉ **Matteo Conti:** _Aziz dostum Rüstem Ağa,_  → `n29`
`n29` ✉ **Matteo Conti:** _Murad Usta’nın eski rota haritasının kopyasını geçen sonbahar size gönderdim;_  → `n30`
`n30` ✉ **Matteo Conti:** _bundan sonra da izini bildireceğim, tek şartım borcumun silinmesi._  → `n31`
`n31` ✉ **Matteo Conti:** _Son haber: parçalar Sivas’tan çıktı. Saygılarımla, M. Conti_  
  ↳ *etki:* bayrak `flag_f1_okundu`; ipucu `clue_f1_mektup`  → `n32`
`n32` *Meydan susar; kemençe de. İlk cümle tanıdık: Gülek’teki haritanın köşesinde çapa vardı. Son cümle yabancı geliyor: hangi parçalar?*  → `n33`
`n33` **Sarraf Rüstem Ağa:** “Sizi uyarmak boynumun borcu dostum, ücretsiz. Matteo Conti ‘izini bildiririm’ diyor; kimin izini, siz düşünün. Kâğıt sizde kalsın.”  → `n34`
`n34` **Toroslu Yörük Ali:** “Sürüye kurt girince ilk iş sürüyü sayarlar, kurdu sonra ararlar. Bu sofrada kimse sayılmaz, yokken kimse suçlanmaz.”  → `n35`
`n35` *Kâğıt elinde: kalın, krem rengi, dokusu sert. Kalabalık nefesini tutmuş seni bekliyor. Sofranın başına bir söz bırakmalısın.*
  - ▸ **[Merhamet]** “Matteo burada değil. Yokken hükmetmek haksızlık olur.” → `n40m`
  - ▸ **[Yiğitlik]** “Doğruysa hesabı bana verecek. Matteo’yu ben bulurum.” → `n40y`
  - ▸ **[Kurnazlık]** “Kâğıdı ışığa tutayım. Bir de ulak kimmiş, Rüstem Ağa?” → `n40k`
  - ▸ **[Hikmet]** “Yarısı doğru olabilir. Eklenen yarıyı kim yazdı?” → `n40h`
`n40m` **Toroslu Yörük Ali:** “Yokluk da bir misafirliktir. Kapıdan girmeyene kapı kapatılmaz; sen bunu bildin, misafir.”  
  ↳ *etki:* ilişki Toroslu Yörük Ali +3  → `n45`
`n40y` **Sarraf Rüstem Ağa:** “Elbette, elbette dostum! Hesap sizin hakkınız; ben yalnızca sigortalarım. Bu hesapta prim yok, hiç yok.”  → `n40y2`
`n40y2` **Baharatçı Selin:** “Kardeşim, ‘bulurum’ diye başlayan cümle çoğu zaman Rüstem’in işine yarar. Önce kâğıt kimden gelmiş, ona bak.”  → `n45`
`n40k` **Sarraf Rüstem Ağa:** “Ulak mı? Yağmur gibi gelen biri dostum; adını sormadım, sormak ücretli. Işığa tutun, tutun; prim yok.”  → `n41k`
`n41k` *Kâğıdı kazanın közüne yaklaştırırsın; alev oynar, gölgeler harflerin üstünden kayar. Son satırlar daha koyu gibi; emin olamazsın.*  
  ↳ *etki:* Kurnazlık +2  → `n45`
`n40h` **Baharatçı Selin:** “İşte bu, kardeşim. Yarım doğruyu yutan yarım yalanı da yutar; baharatta da bir tutam fazlası bütün yemeği bozar.”  
  ↳ *etki:* Hikmet +2  → `n45`
`n45` **Baharatçı Selin:** “Ver şu kâğıdı bir koklayayım… Kırmızı mum, eski sandık. Gemici mektubu tuz kokar, katran kokar; bunda baharat da yok, tuz hiç yok.”  → `n45b`
`n45b` **Baharatçı Selin:** “Sormadan hüküm vermek pahalıya patlar kardeşim; kuzenime sormadım, bedelini hâlâ öderim. Matteo’ya da yüz yüze sorulur.”  → `n46`
`n46` **Toroslu Yörük Ali:** “Sofra hazır, misafir: kâğıt cebe, tabak ele. Kâğıt sabahın işidir, sofra akşamın; birini ötekine kurban etme.”  → `n47`
`n47` **Baharatçı Selin:** “Ege’ye iniyorsan Aydın’a uğra; Ayşe Hanım’ın incir yarışı var, gülmeyi unutmuş bir kadın. Sivas böreği götüren olursa güler derler.”  
  ↳ *etki:* görev ertelenir `q_incir_yarisi`  → `n50`

**Sahne 3 — Gece: kemençe**

`n50` *Gece ocak sönerken Yörükler kilimlerini serer; çadır direğinde tek mum yanıyor. Zeynep kemençeyi dizine almış, tellerden biri susuyor.*  → `n51`
`n51` *Peçeli kadın sap yuvasından üzüm sapıyla bağlı yağlı bir kâğıt çıkarıp sana uzatır; gözü yerde. Tek kelime etmez, yayını havada bekletir.*
  - ▸ **[Merhamet]** “Teşekkür ederim, Zeynep. Bu yük seni de yoruyor.” → `n52m`  *etki:* ilişki Yaylalı Zeynep +3
  - ▸ **[Kurnazlık]** “Murad’ı en son ne zaman gördün?” → `n52k`
  - ▸ **[Hikmet]** “Çalmadığında da konuşuyorsun; bunu duyuyorum.” → `n52h`
`n52m` **Yaylalı Zeynep:** “Kemençe yorulmaz; yorulan yoldur. Sen mektubu oku, ben şarkıyı bitireyim.”  → `n53`
`n52k` **Yaylalı Zeynep:** “Söylemem. Mektup söyler, ben yalnız taşırım.”  → `n53`
`n52h` *Peçesi hafifçe kıpırdar; bir şarkının ilk dizesini mırıldanıp keser. Cevap yerine yayı tele indirir.*  
  ↳ *etki:* ilişki Yaylalı Zeynep +2  → `n53`
`n53` *Üzüm sapını çözersin: yağlı bezin içinde tanıdık el, iki satır.*  → `n54`
`n54` ✉ **Murad (mektup):** _Evlat. Ege. Eleni._  → `n55`
`n55` ✉ **Murad (mektup):** _Fener yanmıyorsa nedenini sor; yanıyorsa daha çok sor. — M._  
  ↳ *etki:* ipucu-sunum `mektup_l5`  → `n56`
`n56` *Bir elinde Murad’ın iki satırı, öbüründe Rüstem’in kâğıdı: biri Eleni’ye çağırıyor, öbürü Matteo’yu karalıyor. İkisi de Ege’yi gösteriyor.*
  - ▸ **[Hikmet]** “Önce ikisini de tart; sonra yürü.” → `n57h`  *etki:* Hikmet +2
  - ▸ **[Merhamet]** “Matteo’yu dinlemeden hükmetme.” → `n57m`  *etki:* Merhamet +2
  - ▸ **[Kurnazlık]** “İkisi de bir oyunun parçası olabilir. Kâğıdın sahibini bul.” → `n57k`  *etki:* Kurnazlık +2
  - ▸ **[Yiğitlik]** “Ege’ye git; sorular orada yüz yüze sorulur.” → `n57y`  *etki:* Yiğitlik +2
`n57h` *İki kâğıt aynı elden çıkmadı; bunu bilmek bile bir başlangıç. Tartı, yolda sürer.*  → `n60`
`n57m` *Yüzünü görmediğin birine kızmak kolay, onu dinlemek zor. Sen zor olanı seçersin.*  → `n60`
`n57k` *Bir kâğıt sahibini ele verir; yeter ki doğru ışıkta tutulsun. Işığı sen seçeceksin.*  → `n60`
`n57y` *Yolun ucunda bir fener var; yanıyorsa sormak için, yanmıyorsa nedenini bulmak için. İki halde de gidilir.*  → `n60`
`n60` *Rüstem’in kâğıdını katlarken mum titrer. Mektubun kâğıdında üç hilal filigranı var; ama sen mumun ışığında bunu görmeyebilirsin.*  
  ↳ *etki:* **Perde biter** `sp_28_bag_bozumu`

