# Kısım 2 — Hıdırellez · ana diyaloglar

> **Bu dosya üretilmiştir** (`calc/sd_dlg_k2.py` → `build_dialogue.py ana`); düzenlemek için kaynak betiği düzenleyin. Taslak metindir **[Ö]**: oyun içinde oynanmadı, okuma testi yapılmadı.
> Düğüm kimlikleri (`n12`), seçenek etiketleri (**[Ton]**), koşullar ve etkiler (bayrak, ipucu, eşya, ilişki, özellik) veri paketindeki `dialogues_ana.json` ile birebirdir.
> Anlatıcı satırları *italik*, konuşmalar “tırnak içinde”, mektup ✉ ile gösterilir. 7 diyalog · 304 düğüm · 4668 sözcük (tüm dallar dahil).

#### `dlg_sp08_ankara_kalesi` — Ankara Kalesi’ne Varış

*Perde:* `sp_08_ankara_kalesi` · *Yer:* `node_ankara` · *Başlangıç:* `n01` · *65 düğüm, 25 seçenek, 964 sözcük (≈ 6.6 dk)* · Ahi kapısında ferman ve üç soru (eline, beline, diline); pazarda Kızıl Ölçü tebliği ve kefilsiz ilanı (tanık: Süleyman ↔ Rıfat); Kerem’in ilk yol notu; kanca: ‘birlikte gitmeyelim mi?’.


**Sahne 1 — Ahi lonca kapısı**

`n01` *Ankara Kalesi’nin eteğinde, kar suyuyla kararmış taşların arasında Ahi loncasının kapısı: meşe, pirinç halkalı.*  
  ↳ *etki:* ipucu-sunum `ankara_kapi`  → `n02`
`n02` *Eşikte bir terazi duruyor; kefelerinden birinde bir tutam kül. Yaşlı bir adam kefeye bakıyor, sana değil.*  → `n03`
`n03` **Ahi Baba Süleyman:** “Kapıyı çalan çok, tokmağı tanıyan az. Sen iki vuruşta bıraktın; yol bilirsin. Ferman, usta.”  → `n04`
`n04` *Zarfı uzatırsın. Süleyman kekik yeşili mumun kırığını baş parmağıyla yoklar; okurken sakalını sıvazlar.*
  ↳ *yönlendirme:* bayrak `flag_ruhsat_direnis` → `n05a` | bayrak `flag_ruhsat_hagop_kefil` → `n05b` | bayrak `flag_ruhsat_ode` → `n05c` | varsayılan → `n05d`
`n05a` **Ahi Baba Süleyman:** “Sivas Sultan Hanı’nın ruhsatını reddetmişsin; kâğıda kâğıtla değil, kapıyla karşılık vermişsin. Bu eşik böylelerini bilir.”  → `n06`
`n05b` **Ahi Baba Süleyman:** “Hagop kefil olmuş. O adamın kimseye kefalet yazdığını kırk yıldır duymamıştım. Yük hafif değil, usta.”  → `n06`
`n05c` **Ahi Baba Süleyman:** “Harcı ödemişsin; kayıt temiz. Temiz kâğıt temiz elin kanıtı olmaz, ama iyi bir başlangıçtır.”  → `n06`
`n05d` **Ahi Baba Süleyman:** “Sivas’tan, Hagop’un kapısından, Murad’ın elinden. Üç el bir sandığı tutmuş; sandık da seni.”  → `n06`
`n06` **Ahi Baba Süleyman:** “Ferman geçerli; usta ise henüz geçmedi. Üç soru soracağım. Cevap dilde değil, elde saklanır; elini göster.”  → `n06b`
`n06b` *Avucunu açarsın.*
  ↳ *yönlendirme:* köken=blacksmithApprentice → `n06c` | köken=youngCaravaneer → `n06d` | köken=travelingHerbalist → `n06e` | varsayılan → `n06c`
`n06c` *Parmak köklerinde örs nasırı, bileğinde kor lekesi. Süleyman nasırı baş parmağıyla yoklar, bir şey demeden bırakır.*  → `n07`
`n06d` *Avucunda halat izi, parmaklarında kervan yükünün kalın çizgileri. Süleyman çizgileri okuyormuş gibi bakar.*  → `n07`
`n06e` *Parmak uçların ot yeşili, tırnak dibinde kekik tozu. Süleyman burnunu çekmeden kokuyu alır; bir şey demez.*  → `n07`
`n07` **Ahi Baba Süleyman:** “Birinci: eline sahip ol. Elin neye layık?”
  - ▸ **[Hikmet]** “Yaptığımın sonunu görmeye. Başlayan çok, bitiren az.” → `n07a`  *etki:* Hikmet +2
  - ▸ **[Merhamet]** “Yük paylaşmaya. Tek elin işi yarım kalır.” → `n07b`  *etki:* Merhamet +2
  - ▸ **[Kurnazlık]** “İşe yarayana. Gerisi süstür.” → `n07c`  *etki:* Kurnazlık +2
  - ▸ **[Yiğitlik]** “Tuttuğunu bırakmamaya.” → `n07d`  *etki:* Yiğitlik +2
`n07a` **Ahi Baba Süleyman:** “Başlayan çok, bitiren az; eski sözdür. Elin sözü iştir, usta; söz ele geçince ağırlaşır.”  → `n08`
`n07b` **Ahi Baba Süleyman:** “Tek el yarım iştir; iki el kapı açar. Eli ele katan, belini de bağlamış olur.”  
  ↳ *etki:* ilişki Ahi Baba Süleyman +2  → `n08`
`n07c` **Ahi Baba Süleyman:** “Süs de iştir, usta; ama önce iş. Not ettim: hesaplı el.”  → `n08`
`n07d` **Ahi Baba Süleyman:** “Tutan çok, bırakmayan az. Ama bazen bırakmak da bir tutuştur; bunu kapıda öğrenirsin.”  → `n08`
`n08` **Ahi Baba Süleyman:** “İkinci: beline sahip ol. Belin neye bağlı?”
  - ▸ **[Hikmet]** “Verdiğim söze. Sözün düğümü kuşaktan sıkıdır.” → `n09a`  *etki:* Hikmet +2
  - ▸ **[Merhamet]** “Kapıma gelenin bir gece payına. Gerisine sonra bakarım.” → `n09b`  *etki:* Merhamet +2
  - ▸ **[Kurnazlık]** “Rüşvete kapalıyım, pazarlığa açığım. İkisi aynı kapı değil.” → `n09c`  *etki:* Kurnazlık +2
  - ▸ **[Yiğitlik]** “Kimseye eğilmem; söze eğilirim.” → `n09d`  *etki:* Yiğitlik +2
`n09a` **Ahi Baba Süleyman:** “Kuşak gevşer, söz gevşemez. Böyle bilen belini kolay çözdürmez.”  → `n10`
`n09b` **Ahi Baba Süleyman:** “Bir gece payı: küçük ölçü, büyük kapı. Ahi’nin eşiği de bu ölçüyle yapılmış.”  
  ↳ *etki:* ilişki Ahi Baba Süleyman +2  → `n10`
`n09c` **Ahi Baba Süleyman:** “İnce çizgi. Pazarlığın bittiği yerde rüşvet başlar; çizgiyi her sabah yeniden çizersin.”  → `n10`
`n09d` **Ahi Baba Süleyman:** “Söze eğilen bel kırılmaz, usta; yalnız eğilir. Bu kapıdan geçenlerin hepsi böyle eğilmiştir.”  → `n10`
`n10` **Ahi Baba Süleyman:** “Üçüncü: diline sahip ol. Dilin neyi taşır?”
  - ▸ **[Hikmet]** “Bildiğimi. Bilmediğime ‘bilmiyorum’ derim.” → `n11a`  *etki:* Hikmet +2
  - ▸ **[Merhamet]** “Söylenenden çok söylenmeyeni. Kimsenin yükünü anlatmam.” → `n11b`  *etki:* Merhamet +2
  - ▸ **[Kurnazlık]** “Doğruyu; yalnız sırasını ben seçerim.” → `n11c`  *etki:* Kurnazlık +2
  - ▸ **[Yiğitlik]** “Yüzüne diyemeyeceğimi arkasından demem.” → `n11d`  *etki:* Yiğitlik +2
`n11a` **Ahi Baba Süleyman:** “‘Bilmiyorum’ diyebilen usta olur. Bu kapıda en zor söylenen söz odur.”  → `n12`
`n11b` **Ahi Baba Süleyman:** “Başkasının yükünü anlatmayan dil, kendi yükünü de hafifletir. Yeter.”  → `n12`
`n11c` **Ahi Baba Süleyman:** “Sırasını seçmek ustalıktır; ama sırası gelmeyen doğru, geciken yalana benzer. Dikkat, usta.”  → `n12`
`n11d` **Ahi Baba Süleyman:** “Yüzüne diyen çok; arkasından susan az. İkisini birden yapan kapıdan geçer.”  → `n12`
`n12` **Ahi Baba Süleyman:** “Eline, beline, diline sahip ol: üçü de varsa kapı açılır. Cevaplar yerinde; kapı açıldı.”  → `n13`
`n13` **Ahi Baba Süleyman:** “Kapıdan geçmek bir şey, icazet başka: icazet kapıdan ağırdır. Üç düğüm, bir kilim, bir söz. Vaktini sen bulursun.”  
  ↳ *etki:* görev ertelenir `q_kefalet_ankara`  → `n14`
`n14` **Ahi Baba Süleyman:** “Konuğa üç gün sofra, bir kese yol harcı: altmış akçe. Ödeyene borç yazılır; verene yazılmaz.”  
  ↳ *etki:* +60 akçe  → `n15`
`n15` *Ocağın külünde, kimsenin görmesini istemediği bir yerde parmakla yazılmış bir ad var. Süleyman külü ayağıyla karıştırır.*  → `n16`

**Sahne 2 — Pazar: Kızıl Ölçü**

`n16` *Kapıdan çıkarken pazarın gürültüsü yüzüne vurur. Meydanda bir halka; ortasında çuha cüppeli, parmakları kırmızı mum lekeli bir adam.*  → `n17`
`n17` *Elinde ince bir kâğıt var; satırlara değil, parmağındaki sayıya bakıyor. Her maddede bir parmak kapanıyor.*  → `n18`
`n18` **Muhtesib Rıfat Bey:** “Birinci madde: ölçü bellidir. İkinci madde: itiraz usulü bellidir. Üçüncü madde: ölçüsüz tartı bu pazardan kalkar.”  → `n19`
`n19` *Süleyman halkaya girmez, kıyısında durur. İkisi de aynı terazinin kefesine bakıyor: biri elinden tartıyor, biri kâğıdından.*  → `n20`
`n20` **Ahi Baba Süleyman:** “Tartı doğru olur, Rıfat Bey; tartan eğri olursa? Kefe tartar, adaleti kefe kurmaz.”  → `n21`
`n21` **Muhtesib Rıfat Bey:** “Dördüncü madde: el yanılır, kâğıt yanılmaz. Beşinci madde: kâğıt herkese aynı davranır.”  → `n22`
`n22` **Ahi Baba Süleyman:** “Herkese aynı davranır; çünkü kimseyi tanımaz. Tanımayan tartmaz, usta; sayar.”  → `n23`
`n23` **Muhtesib Rıfat Bey:** “Altıncı madde: adalet, tanımamaktır. Tanıdığına kıyak geçen terazi, tanımadığını ezer. Yedinci madde: ezilen, tanınmayandır.”  → `n24`
`n24` *Rıfat bunu inanmış bir adamın sıkıntısıyla söylüyor; kefeden gözünü ayırmıyor. Süleyman karşılık veremez: cümlenin yarısı doğru.*  → `n25`
`n25` *Tahtaya yeni bir ilan çakılıyor: kırk iki ad, her adın yanında kırmızı bir çentik. Başlık tek sözcük: KEFİLSİZ.*  
  ↳ *etki:* ipucu `clue_kefilsiz_ilan`  → `n26`
`n26` **Muhtesib Rıfat Bey:** “Sekizinci madde: kefilsiz esnaf pazarda tezgâh açamaz. Dokuzuncu madde: kefilsizin ölçüsü alınmaz.”  → `n27`
`n27` *Halkanın kıyısındasın; bir söz edebilirsin ya da yalnız dinler, tanıklık edersin.*
  - ▸ **[Hikmet]** “Ölçü kimin? Kâğıtta imza yok.” → `n28a`
  - ▸ **[Merhamet]** “Kefilsizin çocuğu da pazarlık eder, efendi. Onları tezgâhsız mı bırakacaksınız?” → `n28b`
  - ▸ **[Kurnazlık]** “İtiraz yazılıysa, yazı hangi kapıya gider?” → `n28c`
  - ▸ **[Yiğitlik]** “Ahi’nin kapısı ilandan önce açıldı; ilan kimseyi kapıdan çeviremez.” → `n28d`
  - ▸ “Dinlemekle yetin.” → `n29`
`n28a` **Muhtesib Rıfat Bey:** “On birinci madde: imza sorulmaz. Ölçü, yazanın değil, uygulayanın adıyla anılır; uygulayan benim.”  → `n29`
`n28b` **Muhtesib Rıfat Bey:** “On ikinci madde: çocuk, ana babasının ölçüsünü taşır. Üzgünüm; madde böyle.”  → `n29`
`n28c` **Muhtesib Rıfat Bey:** “Yazı bana verilir; ben iletirim. Nereye gittiği, ölçünün değil, kâğıdın meselesi.”  → `n29`
`n28d` **Muhtesib Rıfat Bey:** “On üçüncü madde: kapıyı ilan değil, ruhsat açar. Ruhsatınız var mı?”  
  ↳ *etki:* Yiğitlik +2  → `n29`
`n29` *Halkanın ucunda, tezgâhının arkasında genç bir kadın tiftik topuna sarılmış; maddelerin her birinde kaşı biraz daha yükseliyor.*  → `n30`
`n30` **Sofçu Selma:** “Tiftik gibi insan: taranmadan yumuşamaz. Bu maddeler beni tarıyor; bakalım yumuşar mıyım.”  → `n31`
`n31` **Sofçu Selma:** “Selma’yım. Tiftik satarım; dert sorma, iş sor. Dert dediğin işin yanında durmaz.”
  - ▸ **[Merhamet]** “Tiftik alırım; omzun yorgun görünüyor.” → `n32a`
  - ▸ **[Hikmet]** “Rıfat Bey’in ölçüsü tezgâhına ne yapar?” → `n32b`
`n32a` **Sofçu Selma:** “Omzum tiftikten yorulmaz. Ama alırsan iş döner, iş dönerse dert uyur. Yarım top yeter.”  
  ↳ *etki:* ilişki Sofçu Selma +3  → `n33`
`n32b` **Sofçu Selma:** “On iki arşını on bire düşürür; kâr da tiftik gibi inceleşir. Söyleme, ben bakarım.”  → `n33`

**Sahne 3 — Kerem’in yol notları**

`n33` *Pazarın kenarında sırtını duvara vermiş bir genç, defterini dizine yaslamış; gelene geçene yazılı kâğıt uzatıyor.*  → `n34`
`n34` **Kerem:** “Yol notu, gezgin: her han bir hikâyenin ortasında kurulmuş, gezgin ortasından geçer. Biri bedava, ikincisi şerefime.”
  - ▸ **[Kurnazlık]** “Bedava ise ikisini de alırım.” → `n35a`
  - ▸ **[Hikmet]** “Bu notları kim için yazıyorsun?” → `n35b`
  - ▸ **[Merhamet]** “Yol notuyla mı geçiniyorsun?” → `n35c`
`n35a` **Kerem:** “Güzel pazarlık: bedavayı aldın, şerefi ödedin. Ben de ikisini de yazdım.”  → `n36`
`n35b` **Kerem:** “Yol için. Yol okumaz ama unutmaz; ben unutulmasın diye yazarım.”  → `n36`
`n35c` **Kerem:** “Notla, kâğıtla, dostlukla. En çok dostlukla; ama dostluk pazarda pahalı.”  → `n36`
`n36` *Kerem krem renkli, cilalı gibi parlayan ince bir kâğıda iki satır yazar, katlayıp uzatır. Mürekkebi daha kurumamış.*  → `n37`
`n37` **Kerem:** “Yol notu: Haymana geçidi kapalı. Kervancı Mehmet o yolu sayar; han avlusunda bulursun. Kefilsizlerin sırası Mehmet’e kadar uzar.”  
  ↳ *etki:* ipucu-sunum `kerem_not`  → `n38`
`n38` **Kerem:** “Aynı yöne gidiyoruz gibi, gezgin. Neden birlikte gitmeyelim?”
  - ▸ **[Hikmet]** “Önce notun doğru çıksın; sonra konuşuruz.” → `n39a`
  - ▸ **[Merhamet]** “Yalnız yürümek yorar. Düşünürüm.” → `n39b`
  - ▸ “Yarın konuşuruz.” → `n39c`
`n39a` **Kerem:** “Adil. Doğru çıkmazsa not benden, hata senden değil.”  → `n40`
`n39b` **Kerem:** “Düşün. Düşünmek senin işin; ben yazarım.”  → `n40`
`n39c` **Kerem:** “Yarın kapıdayım. Çoğu zaman kapının önündeyim.”  → `n40`
`n40` *Cebindeki not hafif; taşıdığın şey ağır: kırk iki ad, kırmızı çentikler, bir terazi, bir kâğıt.*  
  ↳ *etki:* **Perde biter** `sp_08_ankara_kalesi`

#### `dlg_sp09_borc_defteri` — Bozkırın Borç Defteri

*Perde:* `sp_09_borc_defteri` · *Yer:* `node_ankara` · *Başlangıç:* `n01` · *36 düğüm, 15 seçenek, 592 sözcük (≈ 4.1 dk)* · Solo-belge: defter sesli sayılır, yazılmayan sayfa sezdirilir; Murad’ın görüldüğü söylentisi; Defne’nin toniği; Karar D05 (Kerem yoldaşlığı).


**Sahne 1 — Mehmet’in defteri**

`n01` *Ankara hanının avlusunda tek lamba yanıyor. Kervancı Mehmet kalın cildli bir defteri dizlerine yaymış; parmağı satırları sayıyor.*  → `n02`
`n02` **Kervancı Mehmet:** “Gel dost, otur. Kâr-zarar basit: ödemediğim borç, yazmadığım şeydir. Bugün yazdıklarımı sesli sayacağım.”  → `n03`
`n03` **Kervancı Mehmet:** “Birinci sayfa: kefilsiz kalan aileler. Bir, iki, üç… otuz yedi. Otuz yedi aile, yüz altmış üç kişi; ikinci kez sayıyorum, eksilen yok.”  → `n04`
`n04` *Satır sonlarında ince kırmızı çentikler var. Mehmet her çentikte parmağını bir an durduruyor; saymak bir tür dua gibi.*
  - ▸ **[Hikmet]** “Bu aileler neden kefilsiz kaldı?” *(bir kez)* → `n05a`
  - ▸ **[Merhamet]** “Birinden başla, Mehmet. Adlarıyla oku.” *(bir kez)* → `n05b`
  - ▸ **[Kurnazlık]** “Bu defterin bir değeri olmalı. Satılık mı?” *(bir kez)* → `n05c`
  - ▸ “Devam et, Mehmet.” → `n06`
`n05a` **Kervancı Mehmet:** “Kefilleri düştü: biri öldü, biri taşındı, biri ‘hastalandı’. Kefili düşenin ruhsatı da düşer.”  → `n05a2`
`n05a2` **Kervancı Mehmet:** “Ruhsatsız kervan geçidi geçemez; geçemeyen borçlanır; borçlanan kefil bulamaz. Döngü böyle kapanır.”  → `n04`
`n05b` **Kervancı Mehmet:** “Kerim oğlu Hasan: kilimci, beş çocuk. Kefili kışın öldü. Çentik kırmızı.”  → `n05b2`
`n05b2` **Kervancı Mehmet:** “Ayşe Hatun: dul hancı. Kapısına kazma indi: ‘ruhsatsız han, han değildir.’ Çentik kırmızı.”  → `n05b3`
`n05b3` **Kervancı Mehmet:** “Sarı Yusuf: katırcı, iki katır, bir oğul. Oğul Kurtlara katılmış; katırlar hâlâ kervanın arkasından yürür. Çentik… kırmızı.”  → `n04`
`n05c` **Kervancı Mehmet:** “Defter satılmaz; ödenir. Ama okunur. Oku, sonra söyle: kâr kimde, zarar kimde?”  → `n04`
`n06` **Kervancı Mehmet:** “Bozkırda ‘Kurtlar’ derler bunların bir kısmına. Eskiden hepsi kervancıydı: ruhsatları, kefilleri vardı. Düzen onları kapı dışı etti.”  
  ↳ *etki:* ipucu `clue_borc_defteri`  → `n07`
`n07` *Bir sayfada ‘Conti ve Ortakları’: Venedik kâğıdı, on iki top, filigranı çapa; imza Matteo Conti. Kenarda kekik kokulu mürekkeple rotalar.*  → `n08`
`n08` **Kervancı Mehmet:** “Conti, Murad’ın ortağıydı; hâlâ mıdır, bilmem. Bir de yazmadığım bir sayfa var. Yazmadığımı hesaba katarım, deftere geçirmem.”
  - ▸ **[Hikmet]** “O sayfada ne var, Mehmet?” → `n09`
  - ▸ **[Merhamet]** “Kimi korumak için yazmıyorsun?” → `n09`

**Sahne 2 — Tuz Gölü hanı**

`n09` **Kervancı Mehmet:** “Altı ay önce Tuz Gölü hanındaydım. Kapı açık, sofrada altı kâse, hiçbiri dolu değil. Geçit kapalıydı.”  → `n10`
`n10` **Kervancı Mehmet:** “Ambarda elli altı dirhem pamuk, odada bir adam, hancıdan geriye bir kayıp: üçünü de saydım. Adam tek mum yakmıştı; mum kekik kokuyordu.”  → `n11`
`n11` **Kervancı Mehmet:** “Sırtını gördüm, yüzünü değil. Elinde demirci nasırı vardı; pencere taşına üç vuruş, bir bekleyiş vuruyordu.”  → `n12`
`n12` *Üç vuruş, bir bekleyiş. Bu ritmi bir yerden biliyorsun: Dursun’un örsünden. Mehmet’in sesi bir an defterden ayrılır.*
  - ▸ **[Hikmet]** “Murad mıydı?” → `n13a`
  - ▸ **[Merhamet]** “Üç yıl sonra bunu söylemek kolay olmamış.” → `n13b`
  - ▸ **[Kurnazlık]** “Bunu başka biri duydu mu?” → `n13c`
`n13a` **Kervancı Mehmet:** “Yüzünü görmedim; yazmadım. Emin olmadığım şeyi deftere geçirmem. Ölü saydığın bir adamı yazarsan, onu ikinci kez öldürürsün.”  → `n14`
`n13b` **Kervancı Mehmet:** “Kolay olsaydı yazardım. Kâr-zarar basit: söylersem bir şey kaybederim; susarsam bir adam daha kaybolur.”  → `n14`
`n13c` **Kervancı Mehmet:** “Duyan olmadı. Duyarlarsa mahzene kazma iner; defterime de bir kırmızı çentik.”  → `n14`
`n14` *Üç yıldır yas diye taşıdığın şey bir an ağırlığını değiştirir. Heybendeki pusula kapağı, bir kez, sanki ağırlaşır.*  → `n15`

**Sahne 3 — Defne’nin toniği**

`n15` *Avlu kapısından bir kekik kokusu girer: Defne, koluna astığı sepette mantarı yeşil iple sarılı küçük şişeler.*  → `n16`
`n16` **Defne:** “Seni burada bulacağımı bilmiyordum; hoş buldum. Yolda kekik toplamak da bir iş oldu.”  → `n17`
`n17` **Defne:** “Bu şişe Selma’nın babasına. Yatağından kalkamıyor; kapıya bırakma, elden ver.”  → `n18`
`n18` *Şişeyi elinde çevirirsin. Mantarın kokusu, pusula kapağının altından gelen kekik kokusuyla aynı.*  
  ↳ *etki:* ipucu `clue_defne_tonik`
  - ▸ **[Hikmet]** “Bu tonik senin mi, Defne?” *(bir kez)* → `n19a`
  - ▸ **[Merhamet]** “Selma’nın babası ne zamandır yatıyor?” *(bir kez)* → `n19b`
  - ▸ **[Kurnazlık]** “Bu koku kapakta da var; seni nereden tanıyorum acaba?” *(bir kez)* → `n19c`
  - ▸ “Şişeyi Selma’ya iletirim.” → `n20`
`n19a` **Defne:** “Kekik bir ilaçtır; ilacın sahibi olmaz. Elden ele geçer.”  → `n18`
`n19b` **Defne:** “Üç kış. Bunu sormanı istemiyordum; sormana da kızmıyorum.”  → `n18`
`n19c` **Defne:** “Kekik de seni tanıyor. Ötesini sonra konuşuruz; şimdi çorba var.”  → `n18`

**Sahne 4 — Kerem’in teklifi**

`n20` *Avlu kapısında yol tozlu bir gölge: Kerem. Gülümseyerek yaklaşıyor, defteri koltuğunun altında.*  → `n21`
`n21` **Kerem:** “Dinlemedim, dinlemedim; kapının önündeydim ama dinlemedim. Yol notu: kapının önü hanın en doğru yeridir.”  → `n22`
`n22` **Kerem:** “Haymana’ya yürüyeceksen yürüyoruz demektir. Kâtip yanında yük değil, kalemdir. Bir yoldaş ister misin?”
  - ▸ **[Merhamet]** “Yürüyelim, Kerem. (Bedel: kalemi her gördüğünü yazar.)” → `n23a`  *etki:* bayrak `flag_kerem_yoldas`; Merhamet +6; ilişki Kerem +5
  - ▸ **[Hikmet]** “Yolu yalnız yürüyeceğim. (Bedel: yükü de yolu da tek başına.)” → `n23b`  *etki:* bayrak `flag_kerem_reddedildi`; Hikmet +6
`n23a` **Kerem:** “Anlaştık. Ben yazarım, sen yürürsün; yol bizi biraz ödeşir.”  → `n24`
`n23b` **Kerem:** “Yalnız yürümek bir tercihtir; saygı duyarım. Yol herkesindir, gezgin; ben de o yoldayım.”  → `n24`
`n24` **Kervancı Mehmet:** “Bu akşam sesli saydığımız yük kâr çıktı: yüz seksen akçe, dinleyenin payı. Haymana, Aksaray, Ürgüp, Göreme: rotalarım.”  
  ↳ *etki:* +180 akçe; açılır `node_haymana`; açılır `node_aksaray_kervansaray`; açılır `node_urgup`; açılır `node_goreme`  → `n25`
`n25` **Kervancı Mehmet:** “Bir şey daha: defteri sana verirsem kefilim kim olur? Düşün.”  → `n26`
`n26` *Defter kapanır; satır sonlarındaki kırmızı çentikler kapağın altında kalır. Lamba bir an titrer.*  
  ↳ *etki:* **Perde biter** `sp_09_borc_defteri`

#### `dlg_sp10_kizil_olcu` — Kızıl Ölçü

*Perde:* `sp_10_kizil_olcu` · *Yer:* `node_ankara` · *Başlangıç:* `n01` · *42 düğüm, 6 seçenek, 640 sözcük (≈ 4.4 dk)* · Topluluk: Rıfat madde madde, Süleyman atasözüyle; Karar D04 (sığındır / kefil ol / bildir); Kerem’in defterinde üç hilal filigranı.


**Sahne 1 — Rıfat’ın tebliği**

`n01` *Ahi loncasının geniş odasında kırmızı mum yanıyor; esnaf duvar dibinde sıralanmış, şapkalar ellerde.*  → `n02`
`n02` *Rıfat Bey masanın başında, ölçü kaplarını tek tek parmağıyla sayıyor; her kabın kenarında taze bir kırmızı mum damlası.*  → `n03`
`n03` **Muhtesib Rıfat Bey:** “Birinci madde: lonca ölçüleri bugünden itibaren Kızıl Ölçü’dür. İkinci madde: eski ölçüyle tartan esnafın ruhsatı iptal edilir.”  → `n04`
`n04` **Ahi Baba Süleyman:** “Ölçü elde doğar, Rıfat Bey; kâğıtta yalnız yazılır. İcazeti ruhsata çevirmem.”  → `n05`
`n05` **Muhtesib Rıfat Bey:** “Üçüncü madde: icazet ayrı, ruhsat ayrı. Dördüncü madde: ruhsatsız lonca, lonca değildir; topluluktur.”  → `n06`
`n06` **Ahi Baba Süleyman:** “Kırk yıldır bu odada ocak yanar. Topluluk dediğin, ocağın etrafına dizilen insandır; ocak ruhsat sormaz.”  → `n07`
`n07` **Muhtesib Rıfat Bey:** “Beşinci madde: ocağın külü ölçü değildir. Altıncı madde: ölçüsüz esnaf, ilk dolandırıcıya karşı korunmasızdır.”  → `n08`
`n08` **Ahi Baba Süleyman:** “Korunmak ile kayıt altına alınmak ayrı iş, Rıfat Bey. Kayıt altındakini bulmak kolay; korumak ise zordur.”  → `n09`
`n09` *Köşede Kerem defterine bir şey yazıyor; kimseyi kızdırmadan, kalemi kâğıdın üstünde hiç ses çıkarmadan.*  → `n09b`
`n09b` **Kerem:** “Madde numaralarını yazıyorum, Rıfat Bey; kaçıncıya kadar gideceksiniz? Defterimde yer ayırayım.”  → `n09c`
`n09c` **Muhtesib Rıfat Bey:** “Kırk dokuzuncuya. Elli madde olursa kimse okumaz; kırk dokuz olursa herkes sayar.”  → `n10`
`n10` *Tebliğin altında kırmızı mum mührü: düz, parmaksız bir avuç izi. Mahmut’un makbuzundaki ruhsat damgasının aynısı; yalnız rengi kızıl.*  
  ↳ *etki:* ipucu `clue_kizil_olcu`  → `n11`
`n11` **Muhtesib Rıfat Bey:** “Yedinci madde: itiraz yazılıdır; yazı Başkâtiplik’e gider. Sekizinci madde: kimse Başkâtiplik’in adını sormaz.”  → `n12`
`n12` **Ahi Baba Süleyman:** “Eline, beline, diline sahip olan, kâğıda da sahip olur. Kâğıt ona sahip olmaz.”  → `n13`

**Sahne 2 — Sığınma talebi**

`n13` *Kapı çalınır. Tokmakla değil, avuç içiyle: bir el, kapının tahtasına çekinerek vuruyor.*  → `n14`
`n14` *Eşikte yüzü yol tozu ve kar suyuyla karışmış bir kadın: kucağında bir bebek, eteğinde on yaşlarında bir oğlan.*  → `n15`
`n15` *‘Bir gece,’ der kadın. ‘Yalnız bir gece, ocağın yanında. Adım Hanife; bu Yakup, bu da Nur.’ Soyadı yok; kefili de yok.*  → `n16`
`n16` **Muhtesib Rıfat Bey:** “Dokuzuncu madde: kefilsizi barındıran, kefilsizin borcunu üstlenir. Onuncu madde: bildirmeyen, ortak sayılır.”  → `n17`
`n17` *Kadın bu cümleleri ilk kez duymuyor; başını eğiyor. Yakup annesinin eteğini bırakmıyor. Odada tokmak sesi bile susmuş.*  → `n18`
`n18` **Ahi Baba Süleyman:** “Kural taştır, usta. Eşikten kimse çevrilmez derler; kapıyı da kapatırlar. Çevrilenin adı külde kalır.”  → `n19`
`n19` **Ahi Baba Süleyman:** “Yük ya loncanın olur ya senin. Kararı sen ver; ben kefeye bakarım.”  → `n20`
`n20` *Süleyman sana bakmıyor; terazinin kefesine bakıyor. Eli sakalında değil, külün kenarında duruyor. Yakup ağlamaya hazırlanıyor, vazgeçiyor.*
  - ▸ **[Merhamet]** “Sığınsınlar. (Bedel: lonca baskı altında kalır.)” → `n21a`  *etki:* bayrak `flag_kefilsiz_siginak`; Merhamet +8; ilişki Ahi Baba Süleyman +5
  - ▸ **[Hikmet]** “Kefil olurum. (Bedel: avucumda ak damga; yük görünür.)” → `n21b`  *etki:* bayrak `flag_kefilsiz_kefil`; Hikmet +8
  - ▸ **[Kurnazlık]** “Kapıda kefilsiz bir aile var; bildiriyorum. (Bedel: Süleyman’ın güveni.)” → `n21c`  *etki:* bayrak `flag_kefilsiz_ihbar`; Kurnazlık +8
`n21a` *Kadın eşikten içeri girer; sessizce, ses çıkarmak da bir borçmuş gibi. Yakup ayakkabılarıyla ocağın taşına oturur.*  → `n21a2`
`n21a2` *Süleyman kendi çorbasını Yakup’un eline verir. Külün kenarındaki elini çeker; bu gece o külde yeni bir ad yok.*  → `n21a2b`
`n21a2b` *Hanife adını sorar; söylersin. Kadın bir kez tekrar eder, unutmamak ister gibi. Bebek ocağın sıcağında ilk kez uyur.*  → `n21a3`
`n21a3` **Muhtesib Rıfat Bey:** “Not alındı: lonca barınak olmuştur. On birinci madde: barınak denetlenir. Madde madde hesap sorulacak.”  → `n22`
`n21b` *Hagop’un sözünü hatırlarsın; aynı sırayla söylersin: rızan var, bedelini biliyorsun, ahit bozulursa ödeyecek olan sensin.*  → `n21b2`
`n21b2` *Avucunun ortasında, yaşam çizgisinin üstünde süt rengi bir iz belirir. Elini cebine saklarsın; iz saklanmaz.*  
  ↳ *etki:* ipucu-sunum `ak_damga_oyuncu`  → `n21b3`
`n21b3` **Ahi Baba Süleyman:** “Duydum. Yük görünürse yük olur, usta; saklasan da ağırlığı azalmaz. Eline sahip ol.”  → `n21b4`
`n21b4` **Kerem:** “Yazdım. Şahidim.”  → `n21b5`
`n21b5` **Muhtesib Rıfat Bey:** “Kefalet yazıldı. On ikinci madde: kefilin borcu, kefilindir. Ailenin adı kayıtlı değildir; kefilin adı kayıtlıdır.”  → `n21b6`
`n21b6` *Hanife ‘Neden?’ diye sorar; ağlamıyor, yalnız soruyor. Verdiğin cevabı yalnız sen ve o bilirsiniz. Yakup annesinin eteğini bırakır.*  → `n22`
`n21c` **Muhtesib Rıfat Bey:** “Aferin. Bildiren korunur. On üçüncü madde: kayıtlı kefilsiz, kayıtsız kefilsizden iyidir. Kızıl Ölçü’nün yurdunda üç yatak var.”  → `n21c2`
`n21c2` *Hanife başını kaldırmaz. Süleyman yüzünü ocağa çevirir; külün kenarındaki eli bir şey yazıyor gibi kımıldar.*  → `n21c3`
`n21c3` *Yakup gözünü senden ayırmıyor. Ağlamıyor; ağlamayı öğrenmiş çocukların bakışı bu. O bakışı bir süre taşıyacaksın.*  → `n21c4`
`n21c4` *Kapıdan çıkarlarken Hanife durur, sana bakmadan bir şey söyler: ‘Bildirdiğin kişiyi unutma; o seni unutmayacak.’*  → `n22`

**Sahne 3 — Kerem’in defteri**

`n22` *Oda dağılırken Kerem defterini pencerenin ışığına çevirir. Işık sayfadan geçince kâğıdın içinde soluk bir iz belirir: iç içe üç hilal.*  
  ↳ *etki:* ipucu `clue_kerem_kagit`  → `n23`
`n23` *Kerem seni gördüğünü fark eder; defteri usulca kapatıp gülümser.*
  - ▸ **[Hikmet]** “Defterinin kâğıdı güzel. Nereden?” → `n24a`
  - ▸ **[Merhamet]** “Yazdıkların o aileye zarar verir mi?” → `n24b`
  - ▸ “Bir şey sormadan geç.” → `n25`
`n24a` **Kerem:** “Galata’dan. Kâğıdın iyisi yol notunu da taşır; kötüsü yolda dağılır.”  → `n25`
`n24b` **Kerem:** “Unutulmasın diye yazıyorum. Unutulan, kefilsizden de kefilsizdir.”  → `n25`
`n25` **Ahi Baba Süleyman:** “Sığınan kapıdan çevrilmez; ama kapıyı da kapatırlar. Bu kış uzun, usta. Tebliğe tanıklık edenin payı doksan akçe; alırken sayma.”  
  ↳ *etki:* +90 akçe  → `n26`
`n26` *Lonca kapısı arkandan kapanır. Kırmızı mum kokusu içeride, kar kokusu dışarıda kalır.*  
  ↳ *etki:* **Perde biter** `sp_10_kizil_olcu`

#### `dlg_sp11_kopru_kerestesi` — Konya Kervan Köprüsü Kerestesi

*Perde:* `sp_11_kopru_kerestesi` · *Yer:* `node_ankara` · *Başlangıç:* `n01` · *29 düğüm, 11 seçenek, 510 sözcük (≈ 3.5 dk)* · Çam odunu teslimi (5, tüketilir); Ahi köprüyü loncaya bağlar; Selma’nın babası: ak damga ve yatak bedeli makbuzu; sq_gece_sifasi ve q_ustalik_dokuma teklifleri.


**Sahne 1 — Selma’nın tezgâhı**

`n01` *Selma’nın tezgâhında tiftik topları yığılmış; sevkiyat çuvalları kapıda, geçit kapalı. Selma bir yandan tarıyor, bir yandan sayıyor.*  → `n02`
`n02` **Sofçu Selma:** “Yirmi çuval, on bir gündür kapıda. İş kumaş gibidir: çözgü kopmadan atkı tutmaz. Burada çözgü yol, atkı biziz.”  → `n03`
`n03` **Kervancı Mehmet:** “Kâr-zarar: yirmi çuval, on bir gün bekleme, çuval başına iki akçe zarar. Konya yolundaki kervan köprüsü bahar suyuna yenildi.”  → `n04`
`n04` **Sofçu Selma:** “Köprü çamdan olur. Süleyman Usta’nın loncası beş kütük bekliyor; ormanda çam bol, kütüğü kesen köprüyü de kesmiş olur.”
  - ▸ “Beş kütük çam odunu getirdim. (5 çam odunu)” *(koşul: eşya `item_cam_odunu`×5)* → `n05`
  - ▸ “Henüz değil.” → `n04x`
`n04x` **Sofçu Selma:** “Beşini getir; geçit bekler, tiftik bekler. Ben de beklerim, başka çarem yok. Tezgâh yerinde.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`

**Sahne 2 — Çam odunu teslimi**

`n05` *Beş kütüğü tezgâhın önüne sıralarsın; reçine kokusu tiftik kokusuna karışır. Süleyman gelir, kütüklere parmak vurur.*  
  ↳ *etki:* − `item_cam_odunu`×5  → `n06`
`n06` **Ahi Baba Süleyman:** “Çam, damarı düz olanı seçer; eğri kütük suyun ilk sınavında kırılır. Bunlar düz. Kimin eli?”
  - ▸ **[Hikmet]** “Gövdeyi dinleyerek kestim; her biri farklı ses verdi.” → `n07a`
  - ▸ **[Merhamet]** “Yamaçtaki köylülerle birlikte; yarısını onlar taşıdı.” → `n07b`
  - ▸ **[Kurnazlık]** “En kolay yerdeki en düz ağaçları seçtim.” → `n07c`
  - ▸ **[Yiğitlik]** “Hepsini tek başıma taşıdım.” → `n07d`
`n07a` **Ahi Baba Süleyman:** “Ses veren ağaç, söz veren insan gibidir; yalnız bilene söyler.”  → `n07e`
`n07b` **Ahi Baba Süleyman:** “Yükü bölen yolu da kısaltır. Köprüyü kuracak olanlar da böyle yapacak.”  
  ↳ *etki:* ilişki Ahi Baba Süleyman +2  → `n07e`
`n07c` **Ahi Baba Süleyman:** “Kolay yolu bulmak da hünerdir; yalnız köprü kolay yoldan kurulmaz, usta.”  → `n07e`
`n07d` **Ahi Baba Süleyman:** “Köprü bir elin işi değil; ama ilk kütüğü kaldıran el hep tek eldir.”  → `n07e`
`n07e` **Ahi Baba Süleyman:** “En kalın kütüğe ‘kefil kütük’ derler: ötekiler ona yaslanır. O çatlarsa köprü çatlar; o dayanırsa köprü yürür.”  → `n08`
`n08` **Ahi Baba Süleyman:** “Köprü loncanın olacak, geçit herkesin. Eline, beline, diline sahip olanın köprüsü, başkasının kapısıdır; Ahi’nin şartı bu.”  → `n09`
`n09` **Kervancı Mehmet:** “Beş kütük, iki yüz on akçe: lonca köprü fonundan. Kâr bizde, ad ortakta. Konya, Niğde, Karapınar hatlarını da haritana çizdim.”  
  ↳ *etki:* +210 akçe; açılır `node_konya`; açılır `node_nigde`; açılır `node_karapinar`  → `n10`
`n10` **Ahi Baba Süleyman:** “Köprü bitince Selma’nın sevkiyatı da geçer. Üç düğüm deseni bir kilim ister; kilimi Selma öğretir.”  
  ↳ *etki:* görev başlar `q_ustalik_dokuma`  → `n11`

**Sahne 3 — Selma’nın babası**

`n11` **Sofçu Selma:** “Çam için sağ ol. İş konuşacağız; yürürken. Tezgâhı komşuya emanet ettim.”  → `n12`
`n12` *Ankara Şifaiyesi’nin uzun koğuşu: taş duvarlar, yarım ışık, iki sıra yatak. Çoğu yatakta bir gövde; hiçbiri horlamıyor.*  → `n13`
`n13` **Sofçu Selma:** “Babam. Üç kıştır böyle. Çorba içtiğinde gülümser; beni tanıdığı için mi, çorba sıcak olduğu için mi, bilmiyorum.”  → `n14`
`n14` *Yaşlı adamın elleri yorganın üstünde, avuçları açık. Sağ avucunda soluk, süt rengi bir iz. Bir yerden tanıdık; nereden, çıkaramazsın.*  → `n15`
`n15` **Sofçu Selma:** “Her sabah iki iş var: tiftik taramak, babamın ellerini ovmak. İkincisini de iş sayıyorum; yoksa taşıyamam.”  → `n15b`
`n15b` **Sofçu Selma:** “Taramayı bana o öğretti: ‘Kıl da tel de aynı yöne yatmadan yumuşamaz.’ Şimdi ben tarıyorum, o yatıyor; yön aynı.”  → `n16`
`n16` *Yatağın başucunda tahta bir levha, üstünde bir kâğıt: Ankara Şifaiyesi — Yatak Bedeli. Altında rakamlar, kırmızı bir çentik.*  
  ↳ *etki:* ipucu `clue_selma_baba`
  - ▸ **[Merhamet]** “Defne gönderdi. (Tonik şişesini uzat.)” *(koşul: hasClue=clue_defne_tonik)* → `n16a`
  - ▸ **[Hikmet]** “Makbuza bakabilir miyim?” → `n16b`
  - ▸ **[Kurnazlık]** “Bedeli kim ödüyor?” → `n16c`
`n16a` **Sofçu Selma:** “Defne mi? Kekik kokusundan tanırım; bu şişe babama ilk kez gelmiyor. Kim gönderdiyse, bilerek göndermiş.”  
  ↳ *etki:* ilişki Sofçu Selma +3  → `n17`
`n16b` **Sofçu Selma:** “Bak. Aylık on iki akçe; bir ay geciktirirsen alt koğuşa. Kâğıt, kâğıttır; babam kâğıttan bir şey anlamaz.”  → `n17`
`n16c` **Sofçu Selma:** “Ben. Her ay. Kâğıdın üstünde yazan kadarını; yazmayanı da.”  → `n17`
`n17` **Sofçu Selma:** “Bu ay yatak bedelini ödeyemezsem babam alt koğuşa alınırmış. Kür için üç demet dağ kekiği gerek; ucuz, ama bende yok.”
  - ▸ **[Merhamet]** “Kekiği getiririm. (Görev: 3 dağ kekiği)” → `n18a`  *etki:* görev başlar `sq_gece_sifasi`
  - ▸ “Şimdi değil; ama aklımda.” → `n18b`  *etki:* görev ertelenir `sq_gece_sifasi`
`n18a` **Sofçu Selma:** “Tiftik bir elden yumuşamaz ama bir elden başlar. Teşekkür ederim; dert yazmam, iş yazarım: kekik, üç demet.”  
  ↳ *etki:* ilişki Sofçu Selma +3  → `n19`
`n18b` **Sofçu Selma:** “Anlaşıldı. Kürün kekiği bekler; babam da bekler. İş anlatırım, ben beklemeyi bilirim.”  → `n19`
`n19` *Selma babasının elini kaldırıp bir tiftik parçasını avucuna yerleştirir. Parmaklar kımıldamaz; yüzü, bir an, çorba içmiş gibi yumuşar.*  
  ↳ *etki:* **Perde biter** `sp_11_kopru_kerestesi`

#### `dlg_sp12_hidirellez` — Hıdırellez

*Perde:* `sp_12_hidirellez` · *Yer:* `node_ankara` · *Başlangıç:* `n01` · *40 düğüm, 16 seçenek, 614 sözcük (≈ 4.2 dk)* · Şenlik Perde’si (çatışmasız): dilek ağacı (4 huy, 4 bayrak); Kurtların elçisi; akşam ateşi: Defne ve Kerem (ilişki eşiği 30); Kerem’in ‘ayrıntı çoğaltma’ ipucu ilk kez.


**Sahne 1 — Dilek ağacı**

`n01` *Hıdırellez sabahı. Ankara surlarının dibinde şenlik kurulmuş: gül dalları, kuzu kokusu, rüzgârla dalgalanan renkli bezler.*  
  ↳ *etki:* ipucu-sunum `hidirellez_sabah`  → `n02`
`n02` **Ahi Baba Süleyman:** “Hıdır payı, usta: ocağın dışında yenen ilk lokma. Bugün ne dilersen yıl onu hatırlar; dilek bezi bir yıl dalda kalır.”  → `n03`
`n03` *Dalda yüzlerce bez: kimi solmuş, kimi taze. Çocuklar ateşin üzerinden atlıyor; Selma bir tiftik şerit, Defne bir kekik dalı bağlıyor.*  → `n04`
`n04` **Sofçu Selma:** “Bez bağlarken eşya dilemezler, usta; huy dilerler. Dilek, hangi huyu en çok istediğinin sözüdür. Seninki ne olacak?”
  - ▸ **[Yiğitlik]** “Kimseye boyun eğmeyen kollar.” → `n05a`  *etki:* bayrak `flag_dilek_yigitlik`; Yiğitlik +3
  - ▸ **[Hikmet]** “Doğruyu yanlıştan ayıran bir göz.” → `n05b`  *etki:* bayrak `flag_dilek_hikmet`; Hikmet +3
  - ▸ **[Merhamet]** “Kimsenin yükünü yalnız bırakmayan eller.” → `n05c`  *etki:* bayrak `flag_dilek_merhamet`; Merhamet +3
  - ▸ **[Kurnazlık]** “Hiçbir kapıda tıkanmayan bir akıl.” → `n05d`  *etki:* bayrak `flag_dilek_kurnazlik`; Kurnazlık +3
`n05a` **Ahi Baba Süleyman:** “Kol kuvveti de bir ahittir, usta; ahit unutulmaz. Bezi sıkı bağla.”  → `n06`
`n05b` **Ahi Baba Süleyman:** “Göz yanılır; ama yanıldığını bilen göz yanılmaz. Güzel dilek.”  → `n06`
`n05c` **Sofçu Selma:** “Yük paylaşılırsa tiftik gibi hafifler. Ben de aynısını bağladım; kimseye söyleme.”  → `n06`
`n05d` **Kerem:** “Akıl kapıyı bulur; ardında kimin beklediğini sormak da ona düşer. İyi dilek, gezgin.”  → `n06`
`n06` *Bezi dala bağlarsın. Rüzgâr bir an durur; bez kımıldamadan bekler. Bu dilek yıl dönene dek orada kalacak.*  → `n07`

**Sahne 2 — Kurtların elçisi**

`n07` *Şenliğin ortasında çalı gibi sert yüzlü biri beliriyor; omzunda Bozkır Kurtları’nın üç çizgi işareti.*  → `n08`
`n08` *Elçi çevreye bakar, yalnız sana konuşur: ‘Geçidi açan kefilini gösterir.’*  
  ↳ *etki:* ipucu `clue_kurt_izi`  → `n09`
`n09` **Ahi Baba Süleyman:** “Kefilini gösterir. Kurt dilinin bu kadarı yeter, usta; kalanını Haymana’da öğrenirsin. Eline, beline, diline sahip ol.”
  - ▸ **[Hikmet]** “Kefil dediği geçidin kefili mi, benim mi?” → `n10a`
  - ▸ **[Kurnazlık]** “Elçiye ayran ikram edeyim; kimin adına geldiğini öğrenirim.” → `n10b`
  - ▸ **[Yiğitlik]** “Haymana’ya vardığımda kapı açık olsun.” → `n10c`
  - ▸ **[Merhamet]** “Bir kâse çorba verelim; yüzü yorgun.” → `n10d`
  - ▸ “Gönlünüzce, Süleyman Usta.” → `n11`
`n10a` **Ahi Baba Süleyman:** “Önce kendine kefil ol, usta; ardından geçide.”  → `n11`
`n10b` *Elçi ayranı içmez ama kabı elinde bir süre tutar. ‘Sürünün adına,’ der; başka bir şey demez.*  → `n11`
`n10c` *Elçi başını eğmez, kapıyı da vaat etmez. Gözleri bir an ateş gibi parlar.*  → `n11`
`n10d` *Elçi çorbayı alır, ilk kaşığı tadarak değil, bakarak içer. ‘Kurtlar çorbayı unutmaz,’ der.*  → `n11`
`n11` *Kalabalığa karışırken son sözünü bırakır: ‘Bozkırın sesi üç gün sonra Haymana’da.’*  → `n12`

**Sahne 3 — Akşam ateşi**

`n12` *Akşam ateşi yanıyor; kuzu kokusu, kemençe sesi. Herkes ateşin çevresine dağılmış; yanına oturacağın biri var.*  → `n13`
`n13` *Defne bir tarafta kekik ayıklıyor; Kerem öbür tarafta defterini dizinde dengeliyor. Süleyman ocağın başında sessiz.*
  - ▸ **[Merhamet]** “Defne’nin yanına otur.” *(bir kez)* → `n14`
  - ▸ **[Hikmet]** “Kerem’in yanına otur.” *(bir kez)* → `n20`
  - ▸ “Ateşten uzaklaş; yılı dinle.” → `n30`
`n14` **Defne:** “Kekik sıkılmaz, hafifçe ezilir; kokusu kendiliğinden gelir. İnsan da öyle.”  → `n15`
`n15` **Defne:** “Ben de bir bez bağladım: kimse yalnız uyumasın. Neden dediğimi sorma.”
  - ▸ **[Merhamet]** “Sormayacağım. Yalnız uyuyan biri mi var?” → `n16a`
  - ▸ **[Hikmet]** “Kekik kokun hâlâ aynı: sıcak.” → `n16b`
`n16a` **Defne:** “Bunu şimdi sormanı istemiyorum. Sonra soracaksın, biliyorum.”  
  ↳ *etki:* ilişki Defne +4  → `n17`
`n16b` **Defne:** “Kekik benden önce de buradaydı; ben yalnız koklamasını bilirim.”  
  ↳ *etki:* ilişki Defne +4  → `n17`
`n17` *Çocuklar ateşin üzerinden atlıyor; kıvılcımlar bezlerin altında uçuşuyor. Defne ateşe bakıyor, sonra sana.*
  ↳ *yönlendirme:* minRelationship={'npc_defne': 30} → `n17a` | varsayılan → `n17b`
`n17a` **Defne:** “Gel. Üç adım geri, bir adım ileri; ateşin tam üstünde elini bırak. Bırakınca düşmezsin.”  → `n17a2`
`n17a2` *Elini tutar, birlikte atlarsınız. Ateşin sıcaklığı bir an yüzünü yalar; indiğinizde ikiniz de nefes nefese kalırsınız.*  
  ↳ *etki:* görev başlar `q_gonul_defne`; ilişki Defne +5  → `n13`
`n17b` **Defne:** “Atlamayacağım; bu yıl değil. Ama kekiğin kokusunu al, hepsi bu. Bir dal da sana.”  → `n17b2`
`n17b2` *Defne sana bir kekik dalı uzatır; yakınlık dediğin bazen bir dal kekiktir. Alırsın.*  
  ↳ *etki:* görev ertelenir `q_gonul_defne`  → `n13`
`n20` **Kerem:** “Yol notu: ateş başı sohbeti, hanın en az yazılan, en çok hatırlanan sayfasıdır. Nereden geldiğimi mi soracaktın?”
  ↳ *yönlendirme:* bayrak `flag_kerem_yoldas` → `n20a` | varsayılan → `n21`
`n20a` **Kerem:** “Yoldaş olduk ya, bir şey ödünç vereyim: ilk kez kimseye söylemedim bunu.”  → `n21`
`n21` **Kerem:** “Tokat’tan. Saat tam ikiydi — hayır, ikiyi on geçiyordu — mavi kapılı bir evin önünde, yağmur… yağmur kesiliyordu.”
  - ▸ **[Hikmet]** “Saat, kapı, yağmur… Ayrıntıyı çoğaltıyorsun, Kerem.” → `n22a`
  - ▸ **[Merhamet]** “O evi özlüyor musun?” → `n22b`
`n22a` **Kerem:** “Kâtibim ben; ayrıntı mesleğim. Yalan söyleyene ayrıntı kalmaz, doğru söyleyene fazla gelir.”  
  ↳ *etki:* ilişki Kerem +3  → `n23`
`n22b` **Kerem:** “Evi değil… yolu. Ev yolun başladığı yerdir; ben başladığım yerde kalmadım.”  
  ↳ *etki:* ilişki Kerem +4  → `n23`
`n23` *Kerem kâğıdını katlayıp sana uzatır. İlk satır ‘yol notu’; ikincisi okunmuyor, mürekkep kâğıtta fazla hızlı kuruyor.*
  ↳ *yönlendirme:* minRelationship={'npc_kerem': 30} → `n23a` | varsayılan → `n23b`
`n23a` **Kerem:** “Bir kız kardeşim var; yolda yazdığım her şey onun için yazılmış sayılır. Daha fazlasını söylemem; söylersem notlarım şaşar.”  
  ↳ *etki:* görev başlar `q_gonul_kerem`  → `n13`
`n23b` **Kerem:** “Notum bu kadar, gezgin. Gerisini yol söyler; ben yalnız yazarım.”  
  ↳ *etki:* görev ertelenir `q_gonul_kerem`  → `n13`
`n30` *Ateşin ışığı dilek ağacına vurur. Yüzlerce bez aynı rüzgârda aynı yöne çekilir; kendi bezini bile seçemezsin.*  → `n31`
`n31` *Mehmet’in avlu lambası bu gece de yanıyor; yazılmayan sayfanın seni beklediğini biliyorsun.*  
  ↳ *etki:* görev ertelenir `q_gonul_mehmet`  → `n32`
`n32` **Ahi Baba Süleyman:** “Hıdır payı: kapıdan ne çıkarsa kısmettir. Seksen akçe; yarın Kapı Kilimi seni bekler, usta.”  
  ↳ *etki:* +80 akçe  → `n33`
`n33` *Ateş külüne düşerken bezler sallanır. Rüzgâr kuzeyden eser: Haymana’dan.*  
  ↳ *etki:* **Perde biter** `sp_12_hidirellez`

#### `dlg_sp13_kapi_kilimi` — Kapı Kilimi

*Perde:* `sp_13_kapi_kilimi` · *Yer:* `node_aksaray_kervansaray` · *Başlangıç:* `n01` · *34 düğüm, 11 seçenek, 529 sözcük (≈ 3.6 dk)* · Zanaat sınavı (Kapı II): boş han, tünel işareti (Göreme); ‘üç düğüm’ deseni; kilim çekirdeğinde Parça II (EMEK).


**Sahne 1 — Boş han**

`n01` *Aksaray Kervansarayı’nın taş kapısı açık; avluda tek bir kuş. Hancının levhası yerinde ama adı kazınmış.*  → `n02`
`n02` **Sofçu Selma:** “Hancı ‘kayıp’ diyorlar. Kayıp, kaybedilenin kibar adıdır, usta. Ocak da soğuk; han sönmüş.”  → `n02b`
`n02b` **Ahi Baba Süleyman:** “Salih Usta bu ocağı kırk yıl söndürmedi. Söndüren eli bulmak, kapanan kapıyı açmaktan zor olabilir.”  → `n03`
`n03` **Ahi Baba Süleyman:** “Mahzene bakalım. Kazılmış izini görüyorum; yeni değil, eski.”  → `n04`
`n04` *Mahzenin toprağı savrulmuş; kazma izleri düzgün, hesaplı: Heyet’in kazısı. Kuzeydoğu duvarında tebeşirle küçük bir işaret var.*  → `n05`
`n05` *Bir kaya kovuğu, altında bir ok. Tebeşir eski ama silinmemiş; birinin silmeye kıyamadığı bir çizgi.*  
  ↳ *etki:* ipucu `clue_aksaray_tunel`  → `n05b`
`n05b` **Sofçu Selma:** “Hep ‘Heyet’ diyorlar. Kim gönderdi diye soran yok; sorsam tiftik satamam, o da var.”  → `n05c`
`n05c` **Ahi Baba Süleyman:** “Soran yok; çünkü cevap yazılı gelir, yazılı gelen cevaba itiraz edilmez. Rıfat’ın maddeleri gibi.”  → `n06`
`n06` **Ahi Baba Süleyman:** “Eski bir tünelin işareti. Bozkırın altından Göreme’ye uzanır derler. Ahi çocukken duyar, ihtiyarken unutur.”
  - ▸ **[Hikmet]** “Göreme’de ne var?” *(bir kez)* → `n07a`
  - ▸ **[Kurnazlık]** “Heyet burayı kazmış; neden tüneli bulamamışlar?” *(bir kez)* → `n07b`
  - ▸ “Kilime dönelim.” → `n08`
`n07a` **Ahi Baba Süleyman:** “Kaya, yeraltı şehri, bir de sessizlik. Orada kimse acele etmez, usta.”  → `n06`
`n07b` **Ahi Baba Süleyman:** “Aradıkları tünel değil, kapı. Ama tünel kapıya çıkar; kazıcı bunu geç öğrenir.”  → `n06`

**Sahne 2 — Üç düğüm deseni**

`n08` *Hanın tahta eyvanında bir dokuma tezgâhı kurulmuş. Selma tiftik yığınını yanına koymuş; Süleyman çözgü iplerini sayıyor.*  → `n09`
`n09` **Ahi Baba Süleyman:** “Üç düğüm deseni: birinci düğüm söz, ikincisi emek, üçüncüsü iz. Söz havada kalır, emek elde, iz kilimde.”  → `n10`
`n10` **Sofçu Selma:** “Çözgü dik duran ip, atkı gelip geçen. Çözgü kefil, atkı hikâye. Taramayı ben bilirim; düğümü Süleyman Usta atar.”  → `n11`
`n11` **Ahi Baba Süleyman:** “‘Emeğimi koydum; elimin işi tanığımdır.’ Bu sözü bir kez söyledim, kırk yıl önce, bir kış gecesi.”
  - ▸ **[Hikmet]** “Hagop da bu sözü anmıştı, Kapı Taşı’nın dibinde.” → `n12a`
  - ▸ **[Merhamet]** “O gece neydi, Süleyman Usta?” → `n12b`
`n12a` **Ahi Baba Süleyman:** “Hagop… eski dost. İlk üç sözü ezbere bilir; ikincisi benim kapımdır. Söz onda, emek bende; gerisi başkalarında.”  → `n13`
`n12b` **Ahi Baba Süleyman:** “Bir çıraktı. Kapıda… bu başka vakit. Kilimi dokuyalım, usta; el, anlatmadan da konuşur.”  → `n13`
`n13` **Ahi Baba Süleyman:** “Dokuma sınavı: kilim kendi çekirdeğini ister. Tiftik, el, bir de kilim.”
  - ▸ “Dokumaya hazırım. (Terzilik 15; Kapı Kilimi)” *(koşul: minSkill={'tailoring': 15}, eşya `item_kapi_kilimi`×1)* → `n14`
  - ▸ “Önce hazırlanayım.” → `n13x`
`n13x` **Ahi Baba Süleyman:** “El de iplik gibi; eğirilmeden sağlam olmaz. Hazır olunca gel, usta. Tezgâh yerinde.”  
  ↳ *etki:* ipucu-sunum `perde_bekliyor`

**Sahne 3 — Dokuma sınavı**

`n14` *Çözgüye ilk atkıyı atarsın. Selma taraktan tutar; Süleyman söylemez, gösterir: düğüm üçte biter, ikide sıkılır.*  
  ↳ *etki:* − `item_kapi_kilimi`×1  → `n15`
`n15` **Ahi Baba Süleyman:** “Tut. Bırak. Sıkma. Düğüm elin ritmini ister, öfkesini değil. Üçüncü düğümde bir yol seç.”
  - ▸ **[Hikmet]** “Düğümü sıkmadan önce tiftiği dinlerim.” → `n16a`  *etki:* Hikmet +2
  - ▸ **[Merhamet]** “Selma’ya da bir düğüm attırırım; eli iyi.” → `n16b`  *etki:* Merhamet +2; ilişki Sofçu Selma +3
  - ▸ **[Kurnazlık]** “Çift iplik kullanırım; sağlam olur, vakit kazanırım.” → `n16c`  *etki:* Kurnazlık +2
  - ▸ **[Yiğitlik]** “Sıkı çekerim; tiftik direnmesin.” → `n16d`  *etki:* Yiğitlik +2
`n16a` *Tiftik parmaklarının arasında hafifçe gerilir; düğüm kendi ritmini bulur. Süleyman bir şey söylemez ama kefeye bakmayı bırakır.*  → `n17`
`n16b` **Sofçu Selma:** “Beni mi? Ben yalnız tarar, düğüm atmazdım… Haydi. Usta, gözün kapalı olsun.”  → `n16b2`
`n16b2` *Selma’nın düğümü eğri çıkar; kilim yine de tutar. Süleyman düğüme bakıp başını sallar: ‘Emek eğri de olsa emektir.’*  → `n17`
`n16c` **Ahi Baba Süleyman:** “Çift iplik bir kış dayanır, usta; kilim kırk kış ister. Yine de sağlam atmışsın; düğüm tutuyor.”  → `n17`
`n16d` **Ahi Baba Süleyman:** “Direnen tiftik sıkıştırılmaz, ikna edilir. Ama elin güçlü; düğüm yerinde.”  → `n17`
`n17` *Üçüncü düğüm tamamlanırken kilimin ortasında bir sertlik. Çekirdek: çözgülerin arasına gömülmüş, tiftikle sarılı gri bir taş.*  → `n18`
`n18` *Parça II. Yüzünde üç düğümün kabartması; kenarı pürüzsüz, uyku gibi serin.*  
  ↳ *etki:* + `item_parca_emek`×1; ipucu-sunum `parca_uykuda`  → `n18b`
`n18b` **Ahi Baba Süleyman:** “Parça uyur. Uyuyanı yalnız kefil uyandırır; kefil de bedelini bilen biri olur.”  → `n18c`
`n18c` **Sofçu Selma:** “Taş da uyuyor demek. Babam gibi. Hayır, saçmaladım; yorgunum. Tiftiği toplayayım, iş yapınca geçer.”  → `n19`
`n19` **Ahi Baba Süleyman:** “Emek, kuraldan önce gelir; kural emeği korusun diye. Bunu ben unutmuş olabilirim, usta.”  → `n20`
`n20` **Sofçu Selma:** “Taşı tutarken eli titredi, gördün mü? Usta ağlamaz; bakışı yumuşar, tiftik gibi. Gördüm.”  → `n21`
`n21` **Ahi Baba Süleyman:** “Eline, beline, diline sahip olmak kolay; kalbine sahip olmak ustalık. Haymana’da kalbim sınanacak.”  → `n22`
`n22` *Parça II avucunda, ama geçit hâlâ kapalı: Haymana’da kurtlar ve rüzgâr bekliyor.*  
  ↳ *etki:* +120 akçe; **Perde biter** `sp_13_kapi_kilimi`

#### `dlg_sp14_bozkir_gecidi` — Bozkır Geçidi

*Perde:* `sp_14_bozkir_gecidi` · *Yer:* `node_haymana` · *Başlangıç:* `n01` · *58 düğüm, 14 seçenek, 819 sözcük (≈ 5.6 dk)* · Solo iç ses (dört huy) → topluluk: Boz Ömer’in ‘kefilsiz’ tarifi (D03 sonucuna göre karşılama); Karar D01 (köprü / anlaşma / kılıç); Süleyman’ın kefalet töreni, Parça II uyanır; L3; Karadeniz açılır.


**Sahne 1 — Geçit öncesi: iç ses**

`n01` *Haymana’nın rüzgârı yataydır; taşları değil sözleri savurur. Geçidin ağzında durursun: ardında yol, önünde barikat.*  
  ↳ *etki:* ipucu-sunum `haymana_ruzgar`  → `n02`
`n02` *Merhamet fısıldar: ‘Kapıdakilerin de karnı aç. Önce onlara bak.’*  → `n03`
`n03` *Kurnazlık: ‘Konuşan kapı açar; konuşmayan duvara toslar.’*  → `n04`
`n04` *Yiğitlik: ‘Geçit kimsenin değil; açan hakkını alır.’*  → `n05`
`n05` *Hikmet: ‘Tek geçersen, geçtiğin yer sana yabancı kalır.’*  → `n06`
`n06` *Dört ses de bir şey söylüyor; hangisini dinleyeceksin?*
  - ▸ **[Merhamet]** “Merhamet’i dinlerim.” → `n07a`  *etki:* Merhamet +2
  - ▸ **[Kurnazlık]** “Kurnazlık’ı dinlerim.” → `n07b`  *etki:* Kurnazlık +2
  - ▸ **[Yiğitlik]** “Yiğitlik’i dinlerim.” → `n07c`  *etki:* Yiğitlik +2
  - ▸ **[Hikmet]** “Hikmet’i dinlerim.” → `n07d`  *etki:* Hikmet +2
`n07a` *Karnı aç olan seni dinler mi, yoksa tabağa mı bakar? Yine de önce onlara bakacaksın.*  → `n08`
`n07b` *Kapı konuşanı seçer; ama konuşan, kapının arkasındakini de duymak zorundadır.*  → `n08`
`n07c` *Hak, açan elde durur; ama elin ne kadarını sürüklediğini ancak sonra anlarsın.*  → `n08`
`n07d` *Yabancı kalmak, geçmeden önce de olur. Yürümek yalnız ayak işi değil.*  → `n08`
`n08` *Dört sesin ortak bir cümlesi kalır: ‘tek geçerim’ diyen yalan söyler, ‘birlikte geçerim’ diyen yük taşır.*  → `n09`

**Sahne 2 — Geçitte Boz Ömer**

`n09` *Barikatın arkasında ateş yanıyor. Boz Ömer kürkünü omzuna atmış, ateşe bakıyor, sana değil. Arkanda Süleyman, Selma, Mehmet.*
  ↳ *yönlendirme:* bayrak `flag_kurt_dovus` → `n10a` | bayrak `flag_kurt_borek` → `n10b` | bayrak `flag_kurt_koku` → `n10c` | varsayılan → `n11`
`n10a` **Boz Ömer:** “Galerideki kurt sürüden biriydi; sandığın bekçisi. Kanını sürüye bırakmışsın. Sürü unutmaz.”  → `n11`
`n10b` **Boz Ömer:** “Kurda börek vermişsin. Sürü bunu duydu; kurt kimseye minnet borcu bırakmaz ama anlar.”  → `n11`
`n10c` **Boz Ömer:** “Pusula kapağının kokusunu tanıdık: kekik, Murad’ın kokusu. Sürü seni o kokunun arkasında kabul etti.”  → `n11`
`n11` **Boz Ömer:** “Geçit kapalı. Çünkü açık kapılar bizi saymaz. Kefilsiz kim, biliyor musun?”  → `n12`
`n12` **Boz Ömer:** “Adı olan, sözü geçmeyen adam. Sofrada yeri sayılmayan; öldüğünde defterden silinen. Biz silinmedik; geçidi tuttuk.”  → `n13`
`n13` **Kervancı Mehmet:** “Otuz yedi aile, yüz altmış üç kişi; defterde yazılı. Kurt dediğiniz bir zamanlar kervancıydı. Kâr-zarar basit: zarar onlara yazılmış.”  → `n14`
`n14` **Boz Ömer:** “Üç çizgi: biri geçen, biri kalan, biri yazılmayan. Ağaçlara bunu çizeriz; Ankara tahtasındaki adların da çoğu bizden.”  → `n15`
`n15` **Boz Ömer:** “Bir şey daha: bizi kovalayan Muhafızların başındaki adam konuşmaz, emir verir. Bir zamanlar aynı ateşin başında oturduk; adını söylemem.”  → `n16`
`n16` **Ahi Baba Süleyman:** “Kural taştır, Ömer. Taşı bükmezsin; ama yolunu değiştirirsin.”  → `n17`
`n17` **Boz Ömer:** “Taş da yol kapatır. Yardımın borç değil; borç yazarsan geri al.”  → `n17q`
`n17q` *Ömer ateşe bakmaya devam ediyor ama sorulara kapalı değil. Bir iki soru sorabilirsin; üçüncüde sabrı biter.*
  - ▸ **[Hikmet]** “Sürü kaç kişi?” *(bir kez)* → `n17q1`
  - ▸ **[Merhamet]** “Çocuklar nerede kalıyor?” *(bir kez)* → `n17q2`
  - ▸ **[Kurnazlık]** “Geçidi tutmanın karşılığı ne?” *(bir kez)* → `n17q3`
  - ▸ “Yeter. Karara geçelim.” → `n18`
`n17q1` **Boz Ömer:** “Sayılmaz. Sayılırsan yazılırsın; yazılırsan bulunursun. Mehmet’in defterinde olmayanlar da bizimle.”  → `n17q`
`n17q2` **Boz Ömer:** “Yaylada. Kışın ahırlarda. Ahır han olmaz ama sıcak olur; çocuk sıcağı tanır, ruhsat sormaz.”  → `n17q`
`n17q3` **Boz Ömer:** “Gümrük değil; sır. Yol verdiğimizi kimseye söyleme. Söylenen yol, kapanan yoldur.”  → `n17q`
`n18` *Selma geçitteki genç bir kurda tiftik bir şal uzatır. Kurt bakar, almadan geri çekilir; ama şal yerde kalır.*  → `n18b`
`n18b` **Sofçu Selma:** “Üşüyen kurt da üşüyen insan gibi; tiftik ikisini de ayırmaz. Alsın almasın, yerde dursun.”  → `n19`
`n19` *Kerem defterine bir şey yazıyor; kapatırken gözüne bakmadan göz kırpar.*
  ↳ *yönlendirme:* bayrak `flag_kerem_yoldas` → `n19a` | varsayılan → `n20`
`n19a` **Kerem:** “Yol notu: geçit, bir ilişkinin ortasında kurulur; geçenle bekleyen arasında. Yanındayım.”  → `n20`

**Sahne 3 — Üç yol (D01)**

`n20` **Boz Ömer:** “Üç yol var, tek geçit. Köprüyü köylüyle onarırsan sürü bekler; anlaşma yaparsan sürü susar; kılıç çekersen sürü konuşur.”  
  ↳ *etki:* ipucu `clue_kurt_izi`  → `n21`
`n21` *Süleyman sana bakar, Ömer ateşe. Karar senin.*
  - ▸ **[Merhamet]** “Köylülerle köprüyü onaralım. (Bedel: günler, sabır.)” → `n22a`  *etki:* bayrak `flag_gecit_kopru`; Merhamet +15
  - ▸ **[Kurnazlık]** “Ömer, aramızda gizli bir geçit olsun. (Bedel: bir borç, adı yazılmaz.)” → `n22b`  *etki:* bayrak `flag_gecit_anlasma`; Kurnazlık +15
  - ▸ **[Yiğitlik]** “Geçidi kılıçla açarım. (Bedel: kan; sürü unutmaz.)” → `n22c`  *etki:* bayrak `flag_gecit_kilic`; Yiğitlik +15; ipucu-sunum `yol_eskiyasi`
`n22a` *Köylüler gece sabaha dek taş taşır; Kurtlar kütükleri omuzlar. Mehmet kütükleri sesli sayar; Selma çay getirir.*  → `n22a2`
`n22a2` **Boz Ömer:** “Sürü köprü kurmayı bilmez; ama sürüye köprü gösteren el kıymetli. Yardımın borç değil.”  → `n22a3`
`n22a3` **Ahi Baba Süleyman:** “Eline, beline, diline sahip olmak üç iştir, usta; dördüncüsü kapıyı birlikte tutmaktır. Bunu bugün öğrendim.”  → `n23`
`n22b` *Ömer ateşten sana döner; ilk kez bakar. Aranızda tek söz: ‘Bir gece açık, bir gece kapalı. Kefilsiz gelirse çevirmeyeceksin.’*  → `n22b2`
`n22b2` **Ahi Baba Süleyman:** “Gizli anlaşma, usta. Kapıya kilit vurur; ama kilit sessiz dönerse anahtar doğrudur. Umarım doğrudur.”  → `n22b3`
`n22b3` **Boz Ömer:** “Anlaştık. Sürü senin gümrüğünü yazmaz; sen de bizim adlarımızı kimseye yazma.”  → `n23`
`n22c` *Barikatın başında yol eşkıyaları ortaya çıkar; kimi kürklü, kimi çıplak elli. Ömer ateşten kalkmaz.*  → `n22c2`
`n22c2` *Çatışma kısa sürer. Barikat devrilir; geçit açılır. Kan, bozkırın tozuna karışır.*  → `n22c3`
`n22c3` **Boz Ömer:** “Geçit açıldı; kanla. Sürü bunu unutmaz. Bir gün bu yoldan döneceksin.”  → `n22c4`
`n22c4` **Ahi Baba Süleyman:** “Kural taştır, usta; ama taş da kanı içer. Bugün, ilk kez, kuralıma soru sordum.”  → `n23`
`n23` *Gün akşama yaklaşırken Süleyman sana yürür. Cüppesinin altından Parça II’yi çıkarmanı ister.*  → `n24`
`n24` **Ahi Baba Süleyman:** “Üç şey söyleyeceğim. Bir: rızam var. İki: bedelini biliyorum. Üç: kefilsizlere geçit verdiğim her yük benim.”  → `n25`
`n25` *Süleyman avucunu taşa bastırır. Taşın yüzündeki üç düğüm ışıldar; kelime kendiliğinden belirir: EMEK.*  
  ↳ *etki:* bayrak `flag_kefalet_ankara`  → `n26`
`n26` *Avucunda süt rengi bir iz belirir; sakalını sıvazlar gibi yapıp elini cüppesinin altına saklar.*  → `n26b`
`n26b` **Ahi Baba Süleyman:** “Kırk yıl önce, bu kışa benzer bir gece, kapıma bir çırak geldi. Adı Kemal’di. İcazeti yoktu.”  → `n26c`
`n26c` **Ahi Baba Süleyman:** “Kural ‘icazetsiz girmez’ diyordu. Ben kuralı uyguladım. Sabah, eşiğinde buz tutmuş buldum.”  → `n26d`
`n26d` **Ahi Baba Süleyman:** “Her kış külüne adını yazarım. Bugün kuralı ilk kez eğdim; adı yazmak da silmek de istemiyorum.”
  - ▸ **[Merhamet]** “Adı külde kalmasın; hatırlanan biri olsun.” → `n26e`
  - ▸ **[Hikmet]** “Kural senin değildi; ama kapıyı tutan eldi.” → `n26f`
  - ▸ **[Yiğitlik]** “Bugün kapıyı açtın. O ad bugün yazılmaz.” → `n26g`
`n26e` **Ahi Baba Süleyman:** “Hatırlamak da bir kefalettir, usta. Bunu kabul ediyorum.”  
  ↳ *etki:* ilişki Ahi Baba Süleyman +3  → `n27`
`n26f` **Ahi Baba Süleyman:** “Doğru. Elin payını inkâr etmem; yalnız bu akşam kendime biraz kefil oldum.”  → `n27`
`n26g` **Ahi Baba Süleyman:** “Bugün yazılmaz. Teşekkür ederim, usta; sen bilmeden bir yük aldın.”  
  ↳ *etki:* ilişki Ahi Baba Süleyman +3  → `n27`
`n27` **Kervancı Mehmet:** “Mektup sana. Peçeli bir kadın bıraktı; yaylı bir şarkı mırıldanıp gözden kayboldu. Okumadım; yazılmayan sayfanın arasındaydı.”  → `n28`
`n28` ✉ **Murad (mektup):** _Evlat, Bozkır’ı geçtiysen ya köprü kurdun ya anlaşma yaptın ya kılıç çektin. Hangisi olduğunu bilmeden yazıyorum._  → `n29`
`n29` ✉ **Murad (mektup):** _Çünkü hangisi olsa aynı şeyi söylerdim: kuzeye git. Karadeniz’de sis fener gibidir; neyi göstermediği, neyi gösterdiğinden önemlidir._  → `n30`
`n30` ✉ **Murad (mektup):** _Fenersiz bir kadırga seni bulur; kaptanı fenersiz seyreden birini tanır, sen de tanırsın._  → `n30b`
`n30b` ✉ **Murad (mektup):** _Korkma; sisin içinde herkes birbirine eşit uzaklıkta durur. — M._  → `n31`
`n31` *Süleyman kuzeye döner; rüzgâr seni arkadan iter. Haymana’nın ardında yol var; yolun ardında sis.*  
  ↳ *etki:* +220 akçe; açılır `node_samsun`; açılır `node_sinop`; açılır `node_bafra_hani`; açılır `node_alacam`; **Perde biter** `sp_14_bozkir_gecidi`

