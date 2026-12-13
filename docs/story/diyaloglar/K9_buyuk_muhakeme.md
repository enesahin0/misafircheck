# Kısım 9 — Büyük Muhakeme · ana diyaloglar

> **Bu dosya üretilmiştir** (`calc/sd_dlg_k9.py` → `build_dialogue.py ana`); düzenlemek için kaynak betiği düzenleyin. Taslak metindir **[Ö]**: oyun içinde oynanmadı, okuma testi yapılmadı.
> Düğüm kimlikleri (`n12`), seçenek etiketleri (**[Ton]**), koşullar ve etkiler (bayrak, ipucu, eşya, ilişki, özellik) veri paketindeki `dialogues_ana.json` ile birebirdir.
> Anlatıcı satırları *italik*, konuşmalar “tırnak içinde”, mektup ✉ ile gösterilir. 7 diyalog · 503 düğüm · 6637 sözcük (tüm dallar dahil).

#### `dlg_sp57_muhakeme_cagrisi` — Muhakeme Çağrısı

*Perde:* `sp_57_muhakeme_cagrisi` · *Yer:* `node_istanbul` · *Başlangıç:* `n01` · *54 düğüm, 4 seçenek, 631 sözcük (≈ 4.4 dk)* · Bedesten’in büyük salonu: altı kırmızı sancak, altı kandil (oy bayraklarına göre yanık/sönük), yedinci kandil Parça taşıyıcısının. Karakaş D11 sonucuna göre mesafe koyar (ateşkes: avucunda ak iz); Nusret ‘ya hakikat ya hapis’ der (kayıt açıldıysa ‘sustuğu yerler’); Zümrüt kanuna uyar ve D10’u anar; Nuri tarafını söyler (P55 bayrakları). Kanca: ‘İki taraf da bana ödeme yaptı; ama bu kez tarafımı seçtim.’


**Sahne 1 — Bedesten’in büyük salonu**

`n01` *Bedesten’in büyük salonu: kubbenin altında Muhakeme kürsüsü, duvarlarda altı kırmızı sancak. Pusulan yedinci yuvada titriyor.*  → `n02`
`n02` *Kürsünün önünde altı kandil sıralı; her birinin dibinde bir Kapı’nın adı. Yedinci kandil boş bir yuvada, yanmadan bekliyor.*  → `n03`
`n03` *Kapıda Karakaş: omzu duvarla aynı hizada, eli kılıcın değil, rapor yazan kalemin yanında.*  → `n04`
`n04` **Muhafız-başı Karakaş Doğan:** “Rapor: nöbet iki kat. Salon sabaha dek benim.”
  ↳ *yönlendirme:* bayrak `flag_rehine_ateskes` → `n04a` | bayrak `flag_rehine_sahte` → `n04s` | bayrak `flag_rehine_tam` → `n04t` | varsayılan → `n04t`
`n04a` **Muhafız-başı Karakaş Doğan:** “Avucumda ak iz var: ateşkes bozulursa kefil uyur. Kefil benim. (Susar.) Bu salonda kimse tutuklanmaz.”  → `n05`
`n04s` **Muhafız-başı Karakaş Doğan:** “Sahte Parça kayıtlı. (Susar.) Gerçekleri taşıyan avuç bu salona girer. Soru sormam.”  → `n05`
`n04t` **Muhafız-başı Karakaş Doğan:** “Parçalar kayıtlı, mühür kâtipte. Taşıma izni sende. Soru sormam; yalnız bakarım.”  → `n05`
`n05` *Kadı Nusret Efendi kürsüye çıkıyor; gözlüğünü çıkarıp siliyor, yeniden takıyor. Salon kendiliğinden susuyor.*  → `n06`
`n06` **Kadı Nusret Efendi:** “Efendim, Muhakeme’nin hukuku şudur: iddia eden ispat eder. İspat edilmeyen iddia iftiradır.”  → `n07`
`n07` **Kadı Nusret Efendi:** “İftiranın cezası hapistir. Hukuken iki yol var: ya hakikat ya hapis. Üçüncüsü yazılı değil.”  → `n08`
`n08` *Nusret gözlüğünü bir kez daha siliyor; bu kez elleri defterin üstünde duruyor.*
  ↳ *yönlendirme:* bayrak `flag_nusret_kayit_acti` → `n08a` | varsayılan → `n08b`
`n08a` **Kadı Nusret Efendi:** “Şifaiye kayıtlarını bir kez bana açtırdınız. Hâkim hukuken konuşur; sustuğu yerleri siz bilirsiniz.”  → `n09`
`n08b` **Kadı Nusret Efendi:** “Şifaiye kayıtları Başkâtiplik’indir; hukuken Muhakeme’de de öyle kalır. Sorunuz varsa, efendim, cevabım hazır.”  → `n09`
`n09` **Kadı Nusret Efendi:** “Şimdi sorun, efendim; Muhakeme başlayınca soru kürsüden gelir.”
  - ▸ **[Hikmet]** “Hakikat ispat ister, Kadı Efendi; ben de ispatla geldim.” → `n09h`
  - ▸ **[Kurnazlık]** “Hapis iki yönlüdür, Kadı Efendi: iftira da, saklanan kayıt da yazılıdır.” → `n09k`
`n09h` **Kadı Nusret Efendi:** “Kâğıt ve tanık, efendim. Hangisini önce çağıracağınız size ait. Hukuken adil olan bu.”  
  ↳ *etki:* Hikmet +2  → `n10`
`n09k` **Kadı Nusret Efendi:** “(Gözlüğünü bir kez daha siler.) Yazılıdır, efendim. Ama yazılanı hâkim değil, kâğıt tutar. Devam edelim.”  
  ↳ *etki:* Kurnazlık +2  → `n10`

**Sahne 2 — Zümrüt’ün kabulü**

`n10` *Yan kapıdan Zümrüt giriyor: yeşil kuşak, gümüş saç; elinde ısınmak için tuttuğu, içilmeyen bir çay bardağı.*  → `n11`
`n11` **Başkâtip Zümrüt Hatun:** “Hoş geldiniz. Biz kanunu yazdık; kendimize uygulanacağını kimse düşünmedi, biz de düşünmedik.”  → `n12`
`n12` **Başkâtip Zümrüt Hatun:** “Aramızda bir geçmiş var; Muhakeme onu da okuyacak.”
  ↳ *yönlendirme:* bayrak `flag_zumrut_ortak` → `n12a` | bayrak `flag_zumrut_red` → `n12r` | bayrak `flag_zumrut_oyala` → `n12o` | varsayılan → `n12o`
`n12a` **Başkâtip Zümrüt Hatun:** “Ortaklık teklifimiz geçiciydi; geçici olan bu gece bitiyor. Karşı karşıyayız. Çay yine de taze.”  → `n13`
`n12r` **Başkâtip Zümrüt Hatun:** “‘Hayır’ demiştiniz. Kurum hayırı rehinle yanıtlamıştı; bu salonda ikimiz de cevap vereceğiz.”  → `n13`
`n12o` **Başkâtip Zümrüt Hatun:** “Üç gün istemiştiniz; üç gün doldu. Kurum bekleyemedi. Muhakeme beklemez, ama dinler.”  → `n13`
`n13` **Başkâtip Zümrüt Hatun:** “Kanun şöyle: altı Kapı’nın açık ve adlı oyu, Büyük Muhakeme talebidir. Kâtip kandilleri sırayla yakıyor.”  → `n14`
`n14` **Muhafız-başı Karakaş Doğan:** “Rapor: Sivas.”
  ↳ *yönlendirme:* bayrak `flag_oy_sivas` → `n14y` | varsayılan → `n14n`
`n14y` *Birinci kandil tutuşuyor; dibinde Hagop’un adı, hanı ve bedeli yazılı.*  → `n15`
`n14n` *Birinci kandil sönük kalıyor; dibinde kâtibin tek satırı: ‘katılmadı’.*  → `n15`
`n15` **Muhafız-başı Karakaş Doğan:** “Rapor: Ankara.”
  ↳ *yönlendirme:* bayrak `flag_oy_ankara` → `n15y` | varsayılan → `n15n`
`n15y` *İkinci kandil tutuşuyor; dibinde Süleyman’ın imzası: üç düğüm, bir terazi.*  → `n16`
`n15n` *İkinci kandil sönük kalıyor; dibinde kâtibin tek satırı: ‘katılmadı’.*  → `n16`
`n16` **Muhafız-başı Karakaş Doğan:** “Rapor: Samsun.”
  ↳ *yönlendirme:* bayrak `flag_oy_samsun` → `n16y` | varsayılan → `n16n`
`n16y` *Üçüncü kandil tutuşuyor; dibinde Temel’in adı ve iki küreğin işareti.*  → `n17`
`n16n` *Üçüncü kandil sönük kalıyor; dibinde kâtibin tek satırı: ‘katılmadı’.*  → `n17`
`n17` **Muhafız-başı Karakaş Doğan:** “Rapor: Mersin.”
  ↳ *yönlendirme:* bayrak `flag_oy_mersin` → `n17y` | varsayılan → `n17n`
`n17y` *Dördüncü kandil tutuşuyor; dibinde ad yok, bir tutam mağara tuzu: söz yetiyor.*  → `n18`
`n17n` *Dördüncü kandil sönük kalıyor; dibinde kâtibin tek satırı: ‘katılmadı’.*  → `n18`
`n18` **Muhafız-başı Karakaş Doğan:** “Rapor: Aydın.”
  ↳ *yönlendirme:* bayrak `flag_oy_aydin` → `n18y` | varsayılan → `n18n`
`n18y` *Beşinci kandil tutuşuyor; dibinde Eleni’nin adı ve bir fener halkası.*  → `n19`
`n18n` *Beşinci kandil sönük kalıyor; dibinde kâtibin tek satırı: ‘katılmadı’.*  → `n19`
`n19` **Muhafız-başı Karakaş Doğan:** “Rapor: İstanbul.”
  ↳ *yönlendirme:* bayrak `flag_oy_istanbul` → `n19y` | varsayılan → `n19n`
`n19y` *Altıncı kandil tutuşuyor; dibinde Emine’nin çözgü teli, düğümlü.*  → `n20`
`n19n` *Altıncı kandil sönük kalıyor; dibinde kâtibin tek satırı: ‘katılmadı’.*  → `n20`
`n20` *Yanan her kandilin altına bir sandalye konuyor; sönenlerin yeri boş kalıyor. Salonun sağ safı, oy kadar dolu.*  → `n21`
`n21` **Başkâtip Zümrüt Hatun:** “Yedinci kandil kimsenin değil, taşıyıcınındır: altı Parça kimin avucundaysa, oy gelmese de talep ondadır.”  → `n22`
`n22` *Yedinci kandil avucunun üstünde kendiliğinden tutuşuyor. Salondan bir iki kişi nefesini tutuyor.*  → `n30`

**Sahne 3 — Karşılıklı hazırlık**

`n30` **Başkâtip Zümrüt Hatun:** “Muhakeme yarın gün doğarken açılır. İddianameyi siz yazın; biz savunmamızı yazarız. Tanık getirmek hakkınızdır.”  → `n31`
`n31` **Başkâtip Zümrüt Hatun:** “Yalnız bir şey: Konsey kimseyi tanıktan alıkoymaz. Alıkoyan kurum, kendi sözünü yalanlar.”
  - ▸ **[Hikmet]** “Tanıkları saklayan kurum kendi sözünü yalanlar, Hatun. Bunu deftere yazın.” → `n31h`
  - ▸ **[Kurnazlık]** “O hâlde nöbetçilere söyleyin: tanıkların yolu açık, kimse geç kalmasın.” → `n31k`
`n31h` **Başkâtip Zümrüt Hatun:** “Yazıldı. Defter Başkâtiplik’indir; satır bizim de aleyhimize işler. Bunu da biliyoruz.”  
  ↳ *etki:* Hikmet +2  → `n32`
`n31k` **Muhafız-başı Karakaş Doğan:** “Rapor: yol açık. Gelenler yazılır; gelmeyenler de.”  
  ↳ *etki:* Kurnazlık +2  → `n32`
`n32` *Zümrüt bardağı kürsünün kenarına bırakıyor; buhar tek bir ince çizgi. Gözü bir an, alt kata inen merdivene kayıyor.*  → `n33`
`n33` **Galatalı Nuri:** “Duydum ki Kapalıçarşı bu gece uyumuyor, ahbap. Sancaklar altı, kandiller yedi; hesap tutmuyor ama şehir seviyor.”  → `n34`
`n34` *Nuri sesini alçaltıp bir sütunun dibine çekiliyor; gözü iki kapıyı birden tutuyor.*
  ↳ *yönlendirme:* bayrak `flag_nuri_taraf_ahit` → `n34a` | bayrak `flag_nuri_taraf_konsey` → `n34k` | varsayılan → `n34k`
`n34a` **Galatalı Nuri:** “Kâtibe ‘hiçbir şey duymadım’ dedim, ahbap. Yalan sayılmaz: duyduğumu söylememiştim. Yarın söylerim; sana.”  → `n35`
`n34k` **Galatalı Nuri:** “Sivas, Ankara, Samsun’u söyledim, ahbap; gerisini ‘yarın’ dedim. Yarın gelmeyecek. Bu gece kendimden hoşlanmıyorum.”  → `n35`
`n35` **Galatalı Nuri:** “İki taraf da bana ödeme yaptı; ama bu kez tarafımı seçtim.”  
  ↳ *etki:* bayrak `flag_muhakeme_acildi`; **Perde biter** `sp_57_muhakeme_cagrisi`

#### `dlg_sp58_taniklarin_sofrasi` — Tanıkların Sofrası

*Perde:* `sp_58_taniklarin_sofrasi` · *Yer:* `node_istanbul` · *Başlangıç:* `n01` · *71 düğüm, 17 seçenek, 897 sözcük (≈ 6.2 dk)* · Kirkor’un hanında tanıklar toplanır: Cemil, Ali ve kefilsiz aile yalnız sofrada görünür (bayrağa göre); Hatice, Selma, Ayşe ‘bedelini söyle’ der — oyuncu bedeli açıkça sayar (merhamet/hikmet/kurnazlık); tanık bayrağı varsa gelir, yoksa susar (ana hikâye yan göreve bağımlı değil). Mahmut delil sayımı yapar (defter kopyası, Bekir defteri, ruhsat, Nusret kaydı). Kanca: ‘Usulen tanık olacağım; ama usul de insan yapımıdır.’


**Sahne 1 — Han avlusu: tanıkların karşılaması**

`n01` *Kirkor’un hanı, Galata: avluda uzun bir sofra, bakır kazanlar, her sandalyenin önünde boş bir kâse. Duvarda çerçeveli bir mektup.*  → `n02`
`n02` **Galatalı Hancı Kirkor:** “Hoş geldin, canım! Çorbanın fiyatı yok, sandalyenin yok. Bu han yarın Muhakeme’ye tanık gönderiyor; kimse aç gitmesin.”  → `n03`
`n03` **Galatalı Hancı Kirkor:** “Kimse aç yargılanmaz, canım; aç tanık da konuşmaz. Gelmeyenin kâsesini de koydum; boş sofra yalan söylemez.”  → `n04`
`n04` *Avluya birer birer fenerler giriyor. Kirkor gelenlerin adını yüksek sesle söylemiyor; yalnız kâselerini dolduruyor.*  → `n05`
`n05` *Samsun yolundan bir fener görünüyor.*
  ↳ *yönlendirme:* bayrak `flag_tanik_cemil` → `n05a` | varsayılan → `n05b`
`n05a` *Cemil giriyor; elinde babası İsmail’in feneri, fitil sıcak. Kimseye bakmadan sofranın ucuna oturuyor.*  → `n06`
`n05b` *Fener avluya girmiyor. Sofranın ucunda Samsun’a ayrılmış bir kâse var; buharı yok.*  → `n06`
`n06` *Avlunun kenarında bir keçe serili.*
  ↳ *yönlendirme:* bayrak `flag_tanik_ali` → `n06a` | varsayılan → `n06b`
`n06a` *Yörük Ali çadırını han avlusuna kurmuş; ocağın başında, gözü kapıda, misafir bekliyor.*  → `n07`
`n06b` *Keçe boş; yanında Ali’den kalma bir tutam kıl. Haber yok.*  → `n07`
`n07` *Kapı eşiğinde bir gölge.*
  ↳ *yönlendirme:* bayrak `flag_tanik_kefilsiz` → `n07a` | bayrak `flag_kefilsiz_ihbar` → `n07i` | bayrak `flag_kefilsiz_siginak` → `n07s` | varsayılan → `n07n`
`n07a` *Eşikte kefilsiz bir aile: baba, ana, iki çocuk. Çorba istemeden duruyorlar; Kirkor kâseyi eşiğe taşıyor.*  → `n10`
`n07i` *Eşik boş. Rıfat’ın listesine yazılan aile gelemedi; Kirkor yine de eşiğe bir kâse bırakıyor.*  → `n10`
`n07s` *Eşik boş. Ahi’nin sığındırdığı aile uzakta; kimse onlara ‘tanık ol’ diyecek kadar yakın olmamış.*  → `n10`
`n07n` *Eşik boş. Kefilsiz aileler bu han kapısını henüz bilmiyor.*  → `n10`
`n10` **Galatalı Hancı Kirkor:** “Sofra kuruldu. Tanıkların her biri bir şey taşıyor, canım; bedeli önce sen söyle, sonra Konsey söylemesin.”
  - ▸ **[Merhamet]** “Hatice’nin yanına otur.” *(bir kez)* → `wh1`
  - ▸ **[Hikmet]** “Selma’nın tiftik şalına bak.” *(bir kez)* → `ws1`
  - ▸ **[Kurnazlık]** “Ayşe’ye Konsey’in ‘hastalık’ raporunu sor.” *(bir kez)* → `wa1`
  - ▸ **[Hikmet]** “Mahmut’un tutanağına bak.” *(bir kez)* → `wm1`
  - ▸ “Sofrada herkese konuş.” → `n90`

**Sahne 2 — Hatice: ‘bedelini söyle’**

`wh1` *Hatice masanın ucunda; kâsesi dolu, eli kâsede değil. Gözü kapıda, Sivas yolunda.*  → `wh2`
`wh2` **Hatice:** “Gezgin. Sedef için geldim.”
  ↳ *yönlendirme:* bayrak `flag_tanik_sedef` → `wh2a` | varsayılan → `wh2n`
`wh2a` **Hatice:** “Kızıma iksiri getirdin, kapıma oturdun. Yarın salonda anlatırım; kâtip adımı yazsın, yazsın.”  → `wh3`
`wh2n` **Hatice:** “Konuşursam yatak kirası artarsa kim öder? Kimse bana ‘ben öderim’ demedi.”  → `wh3`
`wh3` **Hatice:** “Bir şey soracağım: bedelini söyle. Konuşursam bana ne olur, Sedef’e ne olur?”
  - ▸ **[Merhamet]** “Adın deftere yazılır, kira artabilir. Ama Sedef bu kez adıyla anılır.” → `wh3m`  *etki:* ilişki Hatice +3
  - ▸ **[Hikmet]** “Üç bedel: adın yazılır, kira artabilir, uyku sürebilir. Üçünü de saklamıyorum.” → `wh3h`  *etki:* Hikmet +2
  - ▸ **[Kurnazlık]** “Konsey seni zaten yazıyor. Benim defterimde kendi cümlenle yazılırsın.” → `wh3k`  *etki:* Kurnazlık +2
`wh3m` **Hatice:** “Herkes ‘uyuyan kız’ dedi; kimse Sedef demedi. Bu bedel ağır değil.”  → `wh4`
`wh3h` **Hatice:** “Üçü de ağır; ama sayıldı, sayılan şey taşınır. Saklanan bedel kadar yük yok, gezgin.”  → `wh4`
`wh3k` **Hatice:** “Kendi cümlemle… Konsey’in kâtibi hep benim ağzımdan yazdı. Bu kez ben yazarım.”  → `wh4`
`wh4` *Hatice kâsesine ilk kez dokunuyor.*
  ↳ *yönlendirme:* bayrak `flag_tanik_sedef` → `wh4a` | varsayılan → `wh4n`
`wh4a` **Hatice:** “Yarın yanındayım. Sözümü kısa tutarım; mum mührüne basılan o küçük eli de anlatırım.”  → `n10`
`wh4n` **Hatice:** “Sağ ol, gezgin; ama bedeli söylemek yetmiyor. Yarın kapıda beklerim; içeri girip girmeyeceğimi bilmiyorum.”  → `n10`

**Sahne 3 — Selma: tezgâh mı, yatak mı**

`ws1` *Selma sofranın öbür ucunda; omzunda tiftik bir şal, parmakları kâseden çok şalın saçağında.*  → `ws2`
`ws2` **Sofçu Selma:** “Babam için geldim.”
  ↳ *yönlendirme:* bayrak `flag_selma_tanik` → `ws2a` | varsayılan → `ws2n`
`ws2a` **Sofçu Selma:** “Gece şifasını sen getirdin; kâse boş gitmedi. Yarın Konsey’e söylerim: babam yatak bedeli ödeyen değil, ödetilen.”  → `ws3`
`ws2n` **Sofçu Selma:** “Konuşmaya hazır değilim. Tiftik tezgâhı benim, ekmek oradan; konuşursam tezgâh mühürlenir.”  → `ws3`
`ws3` **Sofçu Selma:** “Bedelimi söyle. Tezgâhım ya da babamın yatağı: hangisi gider?”
  - ▸ **[Merhamet]** “Tezgâhına mühür gelebilir. Ama babanın yatağı artık yalnız değil.” → `ws3m`  *etki:* ilişki Sofçu Selma +3
  - ▸ **[Hikmet]** “Tezgâh, ad, söz: üçü de yazılır. Ben sayıyorum; kimse sana ‘hesap’ söylemesin.” → `ws3h`  *etki:* Hikmet +2
  - ▸ **[Kurnazlık]** “Mühür gelirse Ahi’de kayıtlı çırak sayılırsın; Süleyman’ın kapısı açık.” → `ws3k`  *etki:* Kurnazlık +2
`ws3m` **Sofçu Selma:** “Yalnız değil… (Şalı omzunda sıkıyor.) Tiftik kopar, ip kopmaz. Tamam.”  → `ws4`
`ws3h` **Sofçu Selma:** “Sayılmış bedel borç olmaz, yük olur. Yükü ben taşırım; sayan sen ol.”  → `ws4`
`ws3k` **Sofçu Selma:** “Süleyman Usta kapısını açık tutuyorsa ben tezgâhı açık tutarım. İki kapı bir mühürden iyi.”  → `ws4`
`ws4` *Selma şalı omzundan indirip dizine koyuyor.*
  ↳ *yönlendirme:* bayrak `flag_selma_tanik` → `ws4a` | varsayılan → `ws4n`
`ws4a` **Sofçu Selma:** “Yarın salonda ilk ben dururum. Babam hep ‘önce misafir’ derdi; bu Muhakeme’de misafir kim, göreceğiz.”  → `n10`
`ws4n` **Sofçu Selma:** “Yarın dinlerim. Konuşup konuşmayacağımı salonun havası söyler; ‘hayır’ da tiftik gibi yumuşak başlar.”  → `n10`

**Sahne 4 — Ayşe: ‘hastalık’ yalanı**

`wa1` *Ayşe sofranın ortasında; kucağında bir incir sepeti, gözü herkesin kâsesinde.*  → `wa2`
`wa2` **Zeytinci Ayşe:** “Bir incir al yavrum.”
  ↳ *yönlendirme:* bayrak `flag_tanik_ayse` → `wa2a` | varsayılan → `wa2n`
`wa2a` **Zeytinci Ayşe:** “Hasta yalanını yarın ben anlatırım. İncir yarışına girecektim; Muhakeme’ye de girerim.”  → `wa3`
`wa2n` **Zeytinci Ayşe:** “Sormayı bırakmadım ama ‘tanığım’ diyecek kâğıdım yok; kimse benim sorumu deftere geçirmedi.”  → `wa3`
`wa3` *Ayşe sepetten bir incir seçip Hasan’ın kâsesine bırakır gibi elini sofraya uzatıyor.*
  ↳ *yönlendirme:* bayrak `flag_kogus_goruldu` → `wa3a` | varsayılan → `wa3n`
`wa3a` **Zeytinci Ayşe:** “Seni Büyük Koğuş’ta gördüm; Hasan’ın elini tuttuğumda yanımdaydın. Yalanı ikimiz biliyoruz: yatan hasta değil, kefil.”  → `wa4`
`wa3n` **Zeytinci Ayşe:** “Büyük Koğuş’u görmedin; ben anlatırım. Yüz yatak, yüz avuç, hepsinde aynı soluk iz.”  → `wa4`
`wa4` **Zeytinci Ayşe:** “Bedelimi sen söyle, yavrum. Konuşursam bana ne olur, Hasan’a ne olur?”
  - ▸ **[Merhamet]** “Adın yazılır, Hasan’ın bakım şişesi bir kez daha sorgulanır. Ben yanındayım.” → `wa4m`  *etki:* ilişki Zeytinci Ayşe +3
  - ▸ **[Hikmet]** “Adın yazılır, kaydı açılır, şişenin sahibi sorulur. Üçü de ortaya çıkar.” → `wa4h`  *etki:* Hikmet +2
  - ▸ **[Kurnazlık]** “Konsey ‘hastalık’ yazıyor, sen ‘kefil’ diyorsun; kâtip ikisini de yazmak zorunda.” → `wa4k`  *etki:* Kurnazlık +2
`wa4m` **Zeytinci Ayşe:** “Yanımdasın demek; incir de bunu bilir. Hasan’ın şişesini kimden gelirse gelsin içiririm, yavrum.”  → `wa5`
`wa4h` **Zeytinci Ayşe:** “Şişenin sahibi sorulursa Defne’nin adı da konuşulur. Onun sırrını ben açmam; yalnız soruyu açarım.”  → `wa5`
`wa4k` **Zeytinci Ayşe:** “İki satır… (Gülüyor.) Kâtibin kalemi iki satırda dönemeç alır. İyi, yavrum.”  → `wa5`
`wa5` *Ayşe incirlerden birini sana uzatıyor; öbürünü kâsesine koyuyor.*  → `n10`

**Sahne 5 — Mahmut: usulen sayım**

`wm1` *Mahmut köşede bir sandığın üstünde: kalemi kuru, defteri açık. Tutanağı yazmıyor, ezberliyor.*  → `wm2`
`wm2` **Mahmut:** “Yolcu. Usulen sayıyorum: kim geldi, kimin yanında, hangi kâğıtla. Okumak benim işim; hükmetmek değil.”  → `wm3`
`wm3` **Mahmut:** “Önce delil.”
  ↳ *yönlendirme:* bayrak `flag_defter_kopya` → `wm3a` | varsayılan → `wm3n`
`wm3a` **Mahmut:** “Gülek defterinin kopyası sandıkta, mühürlü. Usulen delil.”  → `wm4`
`wm3n` **Mahmut:** “Gülek defterinin kopyası yok. Usulen delil sayılmaz; hatıra yazılır, delil yazılmaz.”  → `wm4`
`wm4` **Mahmut:** “Bekir’in defteri.”
  ↳ *yönlendirme:* bayrak `flag_bekir_defter_ahi` → `wm4a` | varsayılan → `wm4n`
`wm4a` **Mahmut:** “Ahi mahkemesinde, mühürlü: iki makamın kâğıdı. Muhakeme’de ‘okundu’ yazılır.”  → `wm5`
`wm4n` **Mahmut:** “Ahi’de değil. Yandıysa kül, satıldıysa sandık; ikisi de usulen ‘eksik’.”  → `wm5`
`wm5` **Mahmut:** “Sultan Hanı’nın ruhsatı.”
  ↳ *yönlendirme:* bayrak `flag_ruhsat_hagop_kefil` → `wm5a` | varsayılan → `wm5n`
`wm5a` **Mahmut:** “Kefillidir; Hagop Usta’nın avucunda iz var. Bu kayıt Muhakeme’nin kenarına yazılmıştır.”  → `wm6`
`wm5n` **Mahmut:** “Kefil satırı boş. Usulen mesele değil; yalnız boş.”  → `wm6`
`wm6` **Mahmut:** “Kadı Efendi’nin yatak kayıtları.”
  ↳ *yönlendirme:* bayrak `flag_nusret_kayit_acti` → `wm6a` | varsayılan → `wm6n`
`wm6a` **Mahmut:** “Bir kez açıldığı tutanakta: kendi eliyle imzalı. Hâkim kendi imzasını inkâr edemez, yolcu.”  → `wm7`
`wm6n` **Mahmut:** “Kapalı. Usulen kapalı; Muhakeme açmazsa kapalı kalır.”  → `wm7`
`wm7` **Mahmut:** “Sayım bu. Şimdi sizin sorunuz, yolcu: usulün sorusu.”
  - ▸ **[Hikmet]** “Usul kimin elindeyse onun mudur, Mahmut?” → `wm7h`  *etki:* Hikmet +2
  - ▸ **[Merhamet]** “Tutanağa tanığın korkusu da yazılır mı?” → `wm7m`  *etki:* ilişki Mahmut +3
  - ▸ **[Kurnazlık]** “Tutanağın bir nüshası bende kalsın; kopya, eksiğe karşı usuldür.” → `wm7k`  *etki:* Kurnazlık +2
`wm7h` **Mahmut:** “Usul, kâğıdı tutan elin değil, kâğıda yazanın. Bunu bugün öğrendim; usulen söylemiyorum, yalnız söylüyorum.”  → `n10`
`wm7m` **Mahmut:** “Korku usulde yok. (Duraksıyor.) Dipnot olarak yazarım; dipnot da usuldür.”  → `n10`
`wm7k` **Mahmut:** “Usulen iki nüsha çıkar: biri Başkâtiplik’in, biri talep edenin. Hukuk bunu yasaklamaz.”  → `n10`
`n90` **Galatalı Hancı Kirkor:** “Sofra bitti, canım. Kim konuştuysa konuştu; kim sustuysa kâsesi dolu. Yarın salonda bu masanın sesi duyulacak.”  → `n91`
`n91` *Kapıdan çıkarken sofranın ışığı arkanda kalıyor. Mahmut sandığın kapağını kapatıp yanına geliyor.*  → `n92`
`n92` **Mahmut:** “Usulen tanık olacağım; ama usul de insan yapımıdır.”  
  ↳ *etki:* bayrak `flag_taniklar_toplandi`; **Perde biter** `sp_58_taniklarin_sofrasi`

#### `dlg_sp59_karakasla_gece` — Karakaş’la Gece

*Perde:* `sp_59_karakasla_gece` · *Yer:* `node_istanbul` · *Başlangıç:* `n01` · *46 düğüm, 12 seçenek, 617 sözcük (≈ 4.3 dk)* · Galata sahilinde Karakaş rapor yazmaz: ‘koruyan kapıda durur, kefil içeride uyur’; ateşkes izi ve Matteo kefaleti avuçlarda. Boz Ömer D01 yoluna göre gelir ve ilk kez ‘Doğan’ der; Karakaş Kefilsiz Avı listesinin son sayfasını boş bıraktığını söyler ve tek özrünü dilemeler (P59 dışında yasak). D13: kazan (köprü ya da anlaşma ya da ateşkes gerekir) / tarafsız / düşman. Kanca: ‘Yarın salonda hangi tarafta duracağımı bilmiyorum.’


**Sahne 1 — Galata sahili: sessizlik**

`n01` *Galata sahili, gece yarısına yakın. Dalga iskeleyi yalıyor; Karakaş bir halat taşının yanında duruyor, sırtı şehre dönük.*  → `n02`
`n02` *Kalemi cebinde, defteri kapalı: ilk kez bir şey yazmıyor. Yanına gelişini duymuş olmalı; dönmüyor.*  → `n03`
`n03` **Muhafız-başı Karakaş Doğan:** “Bu gece rapor yazmıyorum. (Susar.) Yürüyelim.”  → `n04`
`n04` *Dalgakıran boyunca yan yana yürüyorsunuz. Sustukça Karakaş’ın adımları sana uyuyor; ya da sen onunkine.*  → `n05`
`n05` **Muhafız-başı Karakaş Doğan:** “Yirmi dört yıl kimseye kefil olmadım.”
  ↳ *yönlendirme:* bayrak `flag_rehine_ateskes` → `n05a` | varsayılan → `n05b`
`n05a` **Muhafız-başı Karakaş Doğan:** “Bu yıl oldum. Avucumdaki iz sıcak; ateşkes bozulursa ben uyurum. İlk kez bir şeyin içindeyim.”  → `n06`
`n05b` **Muhafız-başı Karakaş Doğan:** “Kapıda durdum; içeri girmedim. Koruyan kapıda durur, kefil içeride uyur. İkisini karıştırdım.”  → `n06`
`n06` *Karakaş durup senin avucuna bakıyor.*
  ↳ *yönlendirme:* bayrak `flag_matteo_kefil_evet` → `n06a` | varsayılan → `n06b`
`n06a` **Muhafız-başı Karakaş Doğan:** “Seninki de ak. Aynı soluk: ikimiz de bir yabancının borcunu taşıyoruz.”  → `n07`
`n06b` *Avucun boş; bakışını denize çeviriyor.*  → `n07`
`n07` **Muhafız-başı Karakaş Doğan:** “Kara Kış. Kervan dağ yolunda karda kaldı: Hagop ocağı, Murad pusulayı, Aldo haritayı, Ömer sürüyü tuttu. Ben nöbeti.”  → `n08`
`n08` **Muhafız-başı Karakaş Doğan:** “Nöbette uyumadım. (Susar.) Uyumadım ama bakmadım da. Kar yağıyordu; kapıya baktım, içeriye bakmadım.”  → `n09`
`n09` **Muhafız-başı Karakaş Doğan:** “Ambar boşaldı. Kervan dağıldı. Zümrüt Hatun ambarı açtı; muhafızlarım doydu. Ekmeğin borcunu o gün yazdım.”  → `n10`
`n10` **Muhafız-başı Karakaş Doğan:** “Kapıda kalmış adam, içeriden çıkanı yargılar. Yirmi dört yıl yargıladım. Murad’ı, Hagop’u, Ömer’i.”  → `n11`
`n11` **Muhafız-başı Karakaş Doğan:** “Galatalı Nuri her akşam kapıma bir haber bırakır; karşılığında bir şey istemez. İstemeyen satıcıdan korkarım.”
  - ▸ **[Hikmet]** “Nuri iki cepli, Karakaş; ikisinin de parası benim değil, senin değil.” *(bir kez)* → `n11h`
  - ▸ **[Merhamet]** “Alt kata her akşam inen sensin. Nare’nin kapısını sen tutuyorsun.” *(bir kez)* → `n11m`
  - ▸ “Yürüyelim.” → `n12`
`n11h` **Muhafız-başı Karakaş Doğan:** “İki cepli. (Susar.) Rapor: biri Zümrüt Hatun’un, biri senin. İkisi de boş çıkarsa Nuri kendi cebine koyar.”  → `n11`
`n11m` **Muhafız-başı Karakaş Doğan:** “Her gece. Kapıdayım; içeri girmem. Zümrüt Hatun girer, ben nöbet tutarım. Kızın nefesini kapıdan sayarım.”  → `n11`

**Sahne 2 — Boz Ömer’in tanıklığı**

`n12` *Dalgakıranın ucunda bir gölge: geniş omuzlu, ağır adımlı; katran, yün ve soğuk toprak kokusu önden geliyor.*  → `n13`
`n13` **Boz Ömer:** “Muhakeme’ye tanık gerek, dediler. Muhafız-başı orada olacak, dediler. Ben de geldim; sürüyü geride bıraktım.”
  ↳ *yönlendirme:* bayrak `flag_gecit_kopru` → `n13a` | bayrak `flag_gecit_anlasma` → `n13b` | bayrak `flag_gecit_kilic` → `n13c` | varsayılan → `n13c`
`n13a` **Boz Ömer:** “Köprüyü hatırlarız. Sürü hâlâ üstünden yürüyor. Seninle konuşurum.”  → `n14`
`n13b` **Boz Ömer:** “Anlaşmayı hatırlarız. Sürü kâğıtsız geçiyor, gümrük susuyor. Seninle konuşurum.”  → `n14`
`n13c` **Boz Ömer:** “Kılıcı hatırlarız; sürü unutmaz. Ama bu gece kılıç yok. Seninle konuşurum.”  → `n14`
`n14` **Muhafız-başı Karakaş Doğan:** “Ömer.”  → `n15`
`n15` **Boz Ömer:** “Adını söylemem demiştim. (Sessizlik.) Söylüyorum: Doğan.”  → `n16`
`n16` *Karakaş’ın omuzları ilk kez Muhafız-başı gibi dik değil; bir adamın omuzları gibi iniyor.*  → `n17`
`n17` *Ateş yok; yalnız iki adam, bir dalgakıran, bir de aralarındaki yirmi dört yıl. Sözü kim açacak?*
  - ▸ **[Merhamet]** “Sus ve bekle; sözü onlara bırak.” → `n18m`
  - ▸ **[Hikmet]** “Bir liste yazan el son sayfayı boş bırakıyorsa, onu birine ayırmıştır.” → `n18h`
  - ▸ **[Yiğitlik]** “Yüzüne bak, Karakaş. Kılıcı bırak, sözünü çek.” → `n18y`
`n18m` **Boz Ömer:** “Sürü beklemeyi bilir. (Susar.) Listede adım yoktu, Doğan. Neden yoktu.”  
  ↳ *etki:* Merhamet +2  → `n19`
`n18h` **Muhafız-başı Karakaş Doğan:** “Son sayfa. (Sessizlik.) Evet.”  
  ↳ *etki:* Hikmet +2  → `n19`
`n18y` **Muhafız-başı Karakaş Doğan:** “Kılıcım yok. (Susar.) Söz de çekilmez; söz bırakılır.”  
  ↳ *etki:* Yiğitlik +2  → `n19`
`n19` **Muhafız-başı Karakaş Doğan:** “Kefilsiz Avı listesi. Her sayfa dolu; son sayfa boş. Orada senin adın olacaktı, Ömer. Yazmadım.”  → `n20`
`n20` **Muhafız-başı Karakaş Doğan:** “Emir ‘ilk yazılan Ömer’ idi. Kalemi bıraktım, sonra aldım; hep başka ad yazdım. Bu da bir suç.”  → `n21`
`n21` **Muhafız-başı Karakaş Doğan:** “Özür dilerim, Ömer.”  → `n22`
`n22` **Boz Ömer:** “Sürü özrü saymaz. (Susar.) Ama ben sayarım. Boş sayfa bir ad değil; bir şey.”  → `n23`
`n23` **Boz Ömer:** “Yarın salonda ne yapacaksan yap. Bu geceyi sayıyorum.”  → `n24`
`n24` *Boz Ömer çuvalını omzuna alıp dalgakıranın karanlığına dönüyor. Karakaş arkasından bakıyor; elini ne kaldırıyor ne indiriyor.*  → `n30`

**Sahne 3 — Karar: hangi tarafta**

`n30` *Dalga iskeleyi yalıyor. Karakaş avucuna bakıyor, sonra gözünü şehre, Bedesten’in kırmızı sancaklarına çeviriyor.*  → `n31`
`n31` **Muhafız-başı Karakaş Doğan:** “Yarın salonda hangi tarafta duracağımı bilmiyorum.”
  ↳ *yönlendirme:* bayrak `flag_gecit_kopru` → `n32a` | bayrak `flag_gecit_anlasma` → `n32a` | bayrak `flag_rehine_ateskes` → `n32a` | varsayılan → `n32b`
`n32a` *Karakaş cevabını bekliyor; sana bakmıyor, sancaklara bakıyor. Ne söyleyeceksin?*
  - ▸ **[Merhamet]** “Yanımızda dur. Kara Kış’ı birlikte anarız; borç Zümrüt’e değil, sofraya kalsın.” → `k_kazan`  *etki:* bayrak `flag_karakas_kazanildi`; Merhamet +8
  - ▸ **[Hikmet]** “Tarafsız kal. Salonu terk et; kimse seni bir yana zorlamasın.” → `k_tarafsiz`  *etki:* bayrak `flag_karakas_tarafsiz`; Hikmet +8
  - ▸ **[Yiğitlik]** “Konsey’in yanında dur. Düşmanız; ama düşmanlığı yüzüne söylerim.” → `k_dusman`  *etki:* bayrak `flag_karakas_dusman`; Yiğitlik +6
`n32b` *Karakaş cevabını bekliyor; sana bakmıyor, sancaklara bakıyor. Ne söyleyeceksin?*
  - ▸ **[Merhamet]** “Yanımızda dur. Kara Kış’ı birlikte anarız; borç Zümrüt’e değil, sofraya kalsın.” *(koşul: bayrak `flag_gecit_kopru`)* → `k_kazan`  *etki:* bayrak `flag_karakas_kazanildi`; Merhamet +8
  - ▸ **[Hikmet]** “Tarafsız kal. Salonu terk et; kimse seni bir yana zorlamasın.” → `k_tarafsiz`  *etki:* bayrak `flag_karakas_tarafsiz`; Hikmet +8
  - ▸ **[Yiğitlik]** “Konsey’in yanında dur. Düşmanız; ama düşmanlığı yüzüne söylerim.” → `k_dusman`  *etki:* bayrak `flag_karakas_dusman`; Yiğitlik +6
`k_kazan` **Muhafız-başı Karakaş Doğan:** “Kara Kış’ı birlikte anmak… (Susar.) Rapor: yarın sağ safta. Tanık olarak.”  → `k_kazan2`
`k_kazan2` **Muhafız-başı Karakaş Doğan:** “Zümrüt Hatun’a borcum ekmekle ödenir; susmakla ödenmez. Bunu geç yazdım.”  → `k_kazan3`
`k_kazan3` *Karakaş defterini açıyor; ilk kez kendi adının altına bir satır yazıyor: ‘kefil’.*  
  ↳ *etki:* **Perde biter** `sp_59_karakasla_gece`
`k_tarafsiz` **Muhafız-başı Karakaş Doğan:** “Tarafsız. (Sessizlik.) Rapor: salonu terk ediyorum. Soru sormam; cevap da vermem.”  → `k_tarafsiz2`
`k_tarafsiz2` *Defterini kapatıp halat taşının üstüne bırakıyor. Yarın sabah kürsünün gölgesinde olmayacak.*  
  ↳ *etki:* **Perde biter** `sp_59_karakasla_gece`
`k_dusman` **Muhafız-başı Karakaş Doğan:** “Düşman. Anlaşıldı. (Susar.) Rapor: savunma tarafı. Kılıcım sana çekilmez; sözüm salonda durur.”  → `k_dusman2`
`k_dusman2` *Karakaş şehre doğru yürüyor; Bedesten’in sancakları rüzgârda onu bekliyor.*  
  ↳ *etki:* **Perde biter** `sp_59_karakasla_gece`

#### `dlg_sp60_muhakeme_iddia` — Muhakeme I: İddia

*Perde:* `sp_60_muhakeme_iddia` · *Yer:* `node_istanbul` · *Başlangıç:* `n01` · *82 düğüm, 20 seçenek, 1238 sözcük (≈ 8.5 dk)* · Salon dolar; Kadı Nusret iddiayı altı başlıkta okur: zorla rıza (Zümrüt + Mahmut; Hatice’nin ifadesi), borç tuzakları (Rüstem + Bekir; defter kopyası, Bekir’in defteri, Cemil; D09 yankısı), yatak bedeli (Nusret; Selma, Ayşe), kefilsiz avı (Rıfat; kefilsiz aile, Ali, ruhsat), rehine (Zümrüt), örtü hikâyesi (Mahmut; Koğuş, Ayşe). Defter yalnızca ‘çağrıldı ✓’ der; ağırlığı kimse söylemez. Kanca: ‘Savunmamı yarın yapacağım. Bu gece salonu yalnız bırakın.’


**Sahne 1 — İddianame**

`n01` *Bedesten’in büyük salonu gün doğarken dolmuş: sol safta Konsey kâtipleri, sağ safta altı kefil koltuğu, arkada ayakta tanıklar.*
  ↳ *yönlendirme:* bayrak `flag_taniklar_toplandi` → `n01a` | varsayılan → `n01b`
`n01a` *Kirkor’un sofrasından gelenler arka sırada ayakta; birinin omzunda tiftik şal, birinin kucağında incir sepeti.*  → `n02`
`n01b` *Arka sıra seyrek; tanıklar toplanmamış, kâtip adları tek tek arıyor.*  → `n02`
`n02` **Kadı Nusret Efendi:** “Büyük Muhakeme açılmıştır. İddia sahibi: Parça taşıyıcısı, efendim. İddia altı başlıkta okunur; tanık ve delil sırayla çağrılır.”  → `n03`
`n03` **Kadı Nusret Efendi:** “Hukuken sıra şudur: başlık okunur, delil sunulur, Konsey cevap verir. Defter yalnız ‘çağrıldı’ yazar; tartıyı Muhakeme yapar.”  → `n10`

**Sahne 2 — Birinci başlık: zorla rıza**

`n10` **Kadı Nusret Efendi:** “Birinci başlık: zorla rıza. Kefaletler yatak başında, kâtip huzurunda, avuç bastırılarak alınmıştır.”  → `n11`
`n11` *Kürsünün önüne bir mum mührü konuyor: içinde küçük bir el izi, altında kazınmış, okunmaz bir ad.*
  ↳ *yönlendirme:* bayrak `flag_tanik_sedef` → `n12a` | varsayılan → `n12b`
`n12a` **Kadı Nusret Efendi:** “Çağrıldı: Hatice, Sivas. Defter ✓ yazdı. Kızı Sedef’in kaydı okunuyor, efendim.”  
  ↳ *etki:* ipucu-sunum `defter_tik_hatice`  → `n12a2`
`n12a2` **Kadı Nusret Efendi:** “Kız ‘ücretsiz’ diye alınmış; avucuna iz basılmış. Ne kıza sorulmuş ne anaya. Annenin imzası yok, efendim.”  → `n13`
`n12b` **Kadı Nusret Efendi:** “Tanık yok, efendim; delil yalnız mumdur. Mum, hukuken, konuşmaz.”  → `n13`
`n13` **Başkâtip Zümrüt Hatun:** “Rıza verildiği anda geçerlidir; kurum ‘nasıl’ diye sormaz. Zorlukla verilen rıza da rızadır.”  → `n14`
`n14` **Mahmut:** “Usulen avuç izi belgeyi tamamlar, yolcu. İznin nasıl alındığı belgenin kenarına yazılmaz.”
  - ▸ **[Hikmet]** “Kenara yazılmayan olmamış sayılmaz. Kenar boşsa kayıt eksiktir.” → `n14h`  *etki:* Hikmet +2
  - ▸ **[Merhamet]** “Mumdaki eli kim tuttu? Kız ‘hayır’ dediyse o izin sahibi kimdir?” → `n14m`  *etki:* Merhamet +2
  - ▸ **[Yiğitlik]** “O kâtibi salona çağırın. Elini mumun içine kendi bastırsın.” → `n14y`  *etki:* Yiğitlik +2
`n14h` **Başkâtip Zümrüt Hatun:** “Eksik kayıt kâtibin kusurudur, kurumun değil. Biz eksiği değil, düzeni savunuyoruz.”  → `n20`
`n14m` **Başkâtip Zümrüt Hatun:** “Kâtip kurumun elidir; el yargılanmaz, emri yerine getirir. Emri verene sorun.”  → `n20`
`n14y` **Kadı Nusret Efendi:** “Kâtip salonda değil, efendim. Hukuken kurum, emri yerine getireni korur.”  → `n20`

**Sahne 3 — İkinci başlık: borç tuzakları**

`n20` **Kadı Nusret Efendi:** “İkinci başlık: borç tuzakları. Üç Damga Sigortası ve Gülek kefalet defteri: faiz yerine ‘kefalet’, kefalet yerine uyku.”  → `n21`
`n21` *Kürsüye bir sandık konuyor.*
  ↳ *yönlendirme:* bayrak `flag_defter_kopya` → `n21a` | varsayılan → `n21b`
`n21a` *Gülek defterinin kopyası: her satırda borcun yanında bir kefil adı, kefilin yanında bir yatak numarası. ✓*  
  ↳ *etki:* ipucu-sunum `defter_tik_kopya`  → `n22`
`n21b` *Sandık boş: kopya yok. İddia yalnız hatıraya yaslanıyor.*  → `n22`
`n22` **Sarraf Rüstem Ağa:** “Sigorta bir korumadır dostum: ödeyen uyuyan değil, korunan. Prim uykunun değil, güvencenin bedelidir.”  → `n23`
`n23` **Sarraf Rüstem Ağa:** “Bir de şu var, dostum.”
  ↳ *yönlendirme:* bayrak `flag_galata_ahi_denizci` → `n23a` | bayrak `flag_galata_venedik` → `n23v` | bayrak `flag_galata_baris` → `n23b` | varsayılan → `n23b`
`n23a` **Sarraf Rüstem Ağa:** “Ahi ve denizciler kendi sigortasını kurdu; prim yarıya indi. İyi mi kötü mü, söylemem; yalnız hesapta var.”  → `n24`
`n23v` **Sarraf Rüstem Ağa:** “Venedik’in gölge limanları sigortalı; poliçeler Muhakeme’den önce satıldı. Korunan iş konuşulmaz, dostum.”  → `n24`
`n23b` **Sarraf Rüstem Ağa:** “Barış haritası… (Gülümsüyor.) Harita sigortalı değil. Barışın primi yok; pazarlığı da yok, dostum.”  → `n24`
`n24` *Salonun yan kapısından tespihini sayan yaşlı bir adam çıkıyor: Hacı Bekir.*
  ↳ *yönlendirme:* bayrak `flag_bekir_defter_ahi` → `n24a` | bayrak `flag_bekir_defter_yak` → `n24y` | bayrak `flag_bekir_defter_sat` → `n24s` | varsayılan → `n24y`
`n24a` **Tekne Ağası Hacı Bekir:** “Defterim Ahi’de, evladım. Kapıya geldim, tespihim yanımda. Yazdığım her satır doğru; yalnız sevdiklerimi yazmadım.”  
  ↳ *etki:* ipucu-sunum `defter_tik_bekir`  → `n25`
`n24y` **Tekne Ağası Hacı Bekir:** “Defter yandı, evladım. (Tespihi sayıyor.) Sorarlarsa ‘yandı’ derim; yalanlayan çıkmaz sanıyorum.”  → `n25`
`n24s` **Tekne Ağası Hacı Bekir:** “Ben yalnız dostum artık, evladım. Defter Rüstem Ağa’da; ona sorun.”  → `n25`
`n25` *Salonun arkasında bir fener kıpırdıyor.*
  ↳ *yönlendirme:* bayrak `flag_tanik_cemil` → `n25a` | varsayılan → `n25b`
`n25a` **Kadı Nusret Efendi:** “Çağrıldı: Cemil, Samsun. Defter ✓ yazdı. ‘Sözleşmede kefil imzası yok; yalnız avuç izi var.’”  
  ↳ *etki:* ipucu-sunum `defter_tik_cemil`  → `n26`
`n25b` *Fener sönük; kimse ayağa kalkmıyor. Yazılmayan, olmayan demek değil; ama okunan da değil.*  → `n26`
`n26` **Sarraf Rüstem Ağa:** “Hukuken kâğıt kâğıttır dostum. Kimin elinde olduğu sigortayı değiştirmez; yalnız primi.”
  - ▸ **[Hikmet]** “Prim ödeyen koruma almaz, muhafız alır. Sigorta kimi koruyor: ödeyeni mi, ödeteni mi?” → `n26h`  *etki:* Hikmet +2
  - ▸ **[Merhamet]** “Faize ‘kefalet’ yazılınca kefil uyuyor. Satırın başına yatak numarasını da yazın.” → `n26m`  *etki:* Merhamet +2
  - ▸ **[Yiğitlik]** “Ödeyenin uykusu primde yazılı mı? Yoksa prim ile uyku aynı kalem mi, Rüstem Ağa?” → `n26y`  *etki:* Yiğitlik +2
`n26h` **Sarraf Rüstem Ağa:** “Ödeteni. (Gülümsüyor.) Korumanın kimi koruduğu, kimin ceplerinden korkulduğuyla ölçülür dostum; ben ölçmem, satarım.”  → `n30`
`n26m` **Sarraf Rüstem Ağa:** “Yatak numarası kefilin değil, sigortanın kodudur dostum. Ama bu salonda söyleyeceğim: aynı rakam, iki kâğıtta.”  → `n30`
`n26y` **Sarraf Rüstem Ağa:** “Aynı kalem… (Susuyor.) Defterlerde böyle yazılır dostum; Muhakeme’de böyle okunmaz.”  → `n30`

**Sahne 4 — Üçüncü başlık: yatak bedeli**

`n30` **Kadı Nusret Efendi:** “Üçüncü başlık: yatak bedeli. Kefillerin bakımı için ödenen yıllık kira; yüz yirmi dokuz yatak, bir ambar hesabı.”  → `n31`
`n31` *Salonun arkasında tiftik bir şal kıpırdıyor.*
  ↳ *yönlendirme:* bayrak `flag_selma_tanik` → `n31a` | varsayılan → `n31b`
`n31a` **Kadı Nusret Efendi:** “Çağrıldı: Selma, Ankara. Defter ✓ yazdı. ‘Babam yatak bedeli ödeyen değil, ödetilen.’”  
  ↳ *etki:* ipucu-sunum `defter_tik_selma`  → `n32`
`n31b` *Şal yerinde kıpırdıyor ama ayağa kalkmıyor; kâtip adı bir kez okuyor, cevap gelmiyor.*  → `n32`
`n32` *Sağ safta bir incir kokusu.*
  ↳ *yönlendirme:* bayrak `flag_tanik_ayse` → `n32a` | varsayılan → `n32b`
`n32a` **Kadı Nusret Efendi:** “Çağrıldı: Ayşe, Aydın. Defter ✓ yazdı. ‘Hasta yazılan Hasan hasta değil; kefil. Yatağın adı hastalık, parası kira.’”  
  ↳ *etki:* ipucu-sunum `defter_tik_ayse`  → `n33`
`n32b` *Ayşe ayağa kalkıyor, ama sorusu deftere geçmiyor; ‘tanık’ sıfatı yazılmamış.*  → `n33`
`n33` **Kadı Nusret Efendi:** “Hukuken kimse yatağa zorlanmadı. Hastalarımız huzurla yatıyor; huzur da bir hizmettir.”  → `n34`
`n34` *Nusret gözlüğünü siliyor; bu kez bezi bir an elinde kalıyor.*
  ↳ *yönlendirme:* bayrak `flag_nusret_kayit_acti` → `n34a` | varsayılan → `n34b`
`n34a` **Kadı Nusret Efendi:** “Kayıtlarımın bir kısmı efendinin elindedir; bunu inkâr etmem. Hâkim hukuken konuşur; hukuk her şeyi söylemez.”
  - ▸ **[Hikmet]** “Hâkimle savunma aynı elde durmaz, Kadı Efendi. Huzur değil, kuşku doğar.” → `n34h`  *etki:* Hikmet +2
  - ▸ **[Merhamet]** “Her yatağın başına bir ad yazılı. Hangisinin adını yüksek okursunuz?” → `n34m`  *etki:* Merhamet +2
  - ▸ **[Yiğitlik]** “Defterinizi açın. Zorlanmadıysa her ad bir kefil olmalı; saymak bir dakika sürmez.” → `n34y`  *etki:* Yiğitlik +2
`n34b` **Kadı Nusret Efendi:** “Kayıtlarım Başkâtiplik’indir; hukuken Muhakeme’de de öyle kalır. Soruyu kürsüden değil, tanıktan sorun.”
  - ▸ **[Hikmet]** “Hâkimle savunma aynı elde durmaz, Kadı Efendi. Huzur değil, kuşku doğar.” → `n34h`  *etki:* Hikmet +2
  - ▸ **[Merhamet]** “Her yatağın başına bir ad yazılı. Hangisinin adını yüksek okursunuz?” → `n34m`  *etki:* Merhamet +2
  - ▸ **[Yiğitlik]** “Defterinizi açın. Zorlanmadıysa her ad bir kefil olmalı; saymak bir dakika sürmez.” → `n34y`  *etki:* Yiğitlik +2
`n34h` **Kadı Nusret Efendi:** “Kuşku… (Gözlüğünü yeniden takıyor.) Not edilir, efendim. Hukuken ayrım ince; vicdanen kalın.”  → `n40`
`n34m` **Kadı Nusret Efendi:** “Yüz yirmi dokuz ad var, efendim. Hukuken hepsi yüksek okunamaz. (Duraksıyor.) Birini biliyorum: Hümeyra.”  → `n40`
`n34y` **Kadı Nusret Efendi:** “Dakikada sayılmaz, efendim; ama açılır. (Defteri kapatmıyor, açık bırakıyor.) Bugünlük bu kadar.”  → `n40`

**Sahne 5 — Dördüncü başlık: kefilsiz avı**

`n40` **Kadı Nusret Efendi:** “Dördüncü başlık: kefilsiz avı. Kefilsiz sayılan ailelerin kayıt dışı ilan edilip avlanması; kefilsiz konuk ağırlayan hanların cezası.”  → `n41`
`n41` **Muhtesib Rıfat Bey:** “Birinci madde: kefilsiz yük ölçüsüzdür. İkinci madde: ölçüsüz yük avlanır. Üçüncü madde: ölçü kanundur.”  → `n42`
`n42` *Eşikte bir aile.*
  ↳ *yönlendirme:* bayrak `flag_tanik_kefilsiz` → `n42a` | bayrak `flag_kefilsiz_siginak` → `n42s` | varsayılan → `n42n`
`n42a` **Kadı Nusret Efendi:** “Çağrıldı: kefilsiz aile, Ahi sığınağı. Defter ✓ yazdı. Baba: ‘Çocuklarım ölçüsüz değil, ağırdı. Taşımayı bilen yoktu.’”  
  ↳ *etki:* ipucu-sunum `defter_tik_kefilsiz`  → `n43`
`n42s` *Ahi’nin sığındırdığı aile eşikte duruyor; ‘tanık’ diye çağıran olmamış, kâtip adı okumuyor.*  → `n43`
`n42n` *Eşik boş. Kefilsizler bu salonun kapısını bilmiyor; avlanan, kendi adını anlatamıyor.*  → `n43`
`n43` *Yan sırada yün kokulu bir keçe kıpırdıyor.*
  ↳ *yönlendirme:* bayrak `flag_tanik_ali` → `n43a` | varsayılan → `n43b`
`n43a` **Kadı Nusret Efendi:** “Çağrıldı: Yörük Ali, Mersin yaylası. Defter ✓ yazdı. ‘Kara Kış’ta han kapıları açıktı; kapatan, Konsey’in kâğıdıydı.’”  
  ↳ *etki:* ipucu-sunum `defter_tik_ali`  → `n44`
`n43b` *Keçe boş; kâtip adı iki kez okuyor, cevap gelmiyor.*  → `n44`
`n44` **Muhtesib Rıfat Bey:** “Yedinci madde: kefilsiz konuk ağırlayan hanın ruhsatı iptaldir. Madde yazılıdır; ölçü kimseye göz kırpmaz.”
  ↳ *yönlendirme:* bayrak `flag_ruhsat_hagop_kefil` → `n44a` | varsayılan → `n44b`
`n44a` **Mahmut:** “Usulen Sultan Hanı’nın ruhsatı kefillidir, Rıfat Bey. Kefilli ruhsat iptal edilemez: kendi maddeniz, on birinci.”  → `n45`
`n44b` **Mahmut:** “Usulen ruhsatta kefil satırı boş; madde iptal der. Ben okurum, yolcu; hükmetmem.”  → `n45`
`n45` **Muhtesib Rıfat Bey:** “Madde on dört: altı kefilli yük ölçüye bağlı değildir. Kefilsiz için böyle bir madde yazılmadı. Yazılmayan, yok sayılır.”
  - ▸ **[Hikmet]** “Yazılmayanı yok sayan ölçü, ölçü değildir; körlüktür. Madde on beşi yazın, Rıfat Bey.” → `n45h`  *etki:* Hikmet +2
  - ▸ **[Merhamet]** “Ölçüsüz denen ailenin çocukları bugün salonda. Önce onların adını yazın.” → `n45m`  *etki:* Merhamet +2
  - ▸ **[Yiğitlik]** “Madde on dört yazıldıysa, madde on dördü yazanın adı da yazılıdır. Okuyun.” → `n45y`  *etki:* Yiğitlik +2
`n45h` **Muhtesib Rıfat Bey:** “Madde on beşi ben yazamam. Yazmak meclisin işidir; ben yalnız ölçerim. Bunu bugün söylemek, ilk kez ağır geldi.”  → `n50`
`n45m` **Muhtesib Rıfat Bey:** “Adı yazılmış, ölçüsü yazılmamış. (Duraksıyor.) Ölçü çocuğa göre değil, babaya göre alınır; madde böyle. Üzgünüm.”  → `n50`
`n45y` **Muhtesib Rıfat Bey:** “Yazanın adı Başkâtiplik. Kâğıt bunu yazıyor; sesli okumak benim işim değil, ama kâğıt okunur.”  → `n50`

**Sahne 6 — Beşinci ve altıncı başlık: rehine ve örtü**

`n50` **Kadı Nusret Efendi:** “Beşinci başlık: rehine. Kurum, bir yoldaşı rıza sağlamak için alıkoymuştur.”  → `n51`
`n51` **Başkâtip Zümrüt Hatun:** “Aç bırakılmadı. Battaniye verildi, çay sıcak tutuldu. Biz kimseyi aç yatırmayız.”  → `n52`
`n52` **Mahmut:** “Usulen rehin ‘misafir’ yazılmıştır. Kâğıtta ‘rehin’ sözcüğü yok. Okumak benim işim, yolcu.”
  - ▸ **[Hikmet]** “Zorla alınan rıza söner. Rehin tutulan yoldaş ‘evet’ derse, o ‘evet’ nereye söner?” → `n52h`  *etki:* Hikmet +2
  - ▸ **[Merhamet]** “Misafirin kapısı dışarıdan kilitlenir mi? Çayı sıcak tutan, kapıyı da sıcak tutar mı?” → `n52m`  *etki:* Merhamet +2
`n52h` **Başkâtip Zümrüt Hatun:** “Rıza verildiği anda geçerlidir. Sönmesini kurum hesaba kattı; söneni yeniden yakmayı da biliriz.”  → `n60`
`n52m` **Başkâtip Zümrüt Hatun:** “Kapı kilitli değildi; nöbetçi duruyordu. Kapı ile nöbetçi arasındaki farkı kurum bilir; salon da bilir.”  → `n60`
`n60` **Kadı Nusret Efendi:** “Altıncı başlık: örtü hikâyesi. Uykuya ‘hastalık’ denmiştir. Uyku hastalığı yoktur; kefiller uyuyor.”  → `n61`
`n61` *Bir sandık kürsüye konuyor: ‘Uyku Hastalığı Raporu’, mührü kırmızı, onay satırı sola yatık bir elle yazılmış.*  → `n62`
`n62` *Sen Büyük Koğuş’u anlatmaya başlıyorsun.*
  ↳ *yönlendirme:* bayrak `flag_kogus_goruldu` → `n62a` | varsayılan → `n62b`
`n62a` *Yüz yatak, yüz avuç, hepsinde aynı soluk iz; sen gördüğünü sayıyorsun. Salonda kimse kımıldamıyor.*  → `n63`
`n62b` *Koğuş’u görmedin; anlattığın başkasının sözü. Salon dinliyor, ama kimse inanmak zorunda hissetmiyor.*  → `n63`
`n63` **Başkâtip Zümrüt Hatun:** “‘Hasta’ demek ‘ağır’ demekti. Ağır olan yatağa konur, huzurla. Biz yalan söylemedik; yalnız her şeyi söylemedik.”
  - ▸ **[Hikmet]** “‘Her şeyi söylememek’ de bir yalan türü. Raporun onay satırı kimin elinden çıktı?” → `n63h`  *etki:* Hikmet +2
  - ▸ **[Merhamet]** “Ağır olan yatağa konur. Peki yataktakilere ‘uyanabilirsiniz’ diyen oldu mu?” → `n63m`  *etki:* Merhamet +2
  - ▸ **[Yiğitlik]** “Rapor yalan sayılsın ya da sayılmasın: kefiller uyanana dek Muhakeme sürsün.” → `n63y`  *etki:* Yiğitlik +2
`n63h` **Mahmut:** “Usulen onay satırı sola yatık, ölçülü bir el: Başkâtiplik’in. Ad yazılmamış; yazılmamak da usuldür.”  → `n70`
`n63m` **Başkâtip Zümrüt Hatun:** “Biz uyanabilirsiniz diyemedik. Kimseye vaat veremezdik; vaat veren, tutmak zorundadır.”  → `n70`
`n63y` **Kadı Nusret Efendi:** “Muhakeme sürer, efendim. Hukuken bu ikisi bir arada: sürmek de bitmek de.”  → `n70`

**Sahne 8 — Kapanış**

`n70` **Kadı Nusret Efendi:** “İddia altı başlıkta okunmuş, tanıklar sırayla dinlenmiştir. Yarın savunma. Kâtip kayıt edecektir.”  → `n71`
`n71` *Salon boşalıyor; kâtipler defterleri topluyor. Zümrüt kürsünün yanından kalkmıyor, avucundaki çay bardağı soğumuş.*  → `n72`
`n72` **Başkâtip Zümrüt Hatun:** “Savunmamı yarın yapacağım. Bu gece salonu yalnız bırakın.”  
  ↳ *etki:* bayrak `flag_iddia_okundu`; **Perde biter** `sp_60_muhakeme_iddia`

#### `dlg_sp61_muhakeme_savunma` — Muhakeme II: Savunma

*Perde:* `sp_61_muhakeme_savunma` · *Yer:* `node_istanbul` · *Başlangıç:* `n01` · *71 düğüm, 15 seçenek, 1072 sözcük (≈ 7.4 dk)* · İkinci sabah. Zümrüt ‘güvence olmadan güven olmaz’ diye savunur; üç tonlu sorgu (düzen, süre, Nare) ‘biz’ dilini çatlatır ve yalnız burada ‘Ben’ ile başlayan satırlar gelir: süreyi, kenar notunu, ‘hayır’ diyememeyi kabul eder. Sonra Murad (D12), Kerem (D15), Karakaş (D13) ve Nusret tanıklık eder; Nare’nin eli kıpırdar (Sofra). Kanca: ‘Mühürü bana ya da size verme. Kimseye de bırakma.’


**Sahne 1 — Savunma: ‘Güvence olmadan güven olmaz’**

`n01` *İkinci sabah. Zümrüt geceyi salonda geçirmiş: aynı yer, aynı bardak; kandilin fitili bir parmak kalmış.*  → `n02`
`n02` **Kadı Nusret Efendi:** “Savunma sırası Başkâtip Zümrüt Hatun’da, efendim. Hukuken savunma kesintisiz dinlenir; Defter yazar.”  → `n03`
`n03` **Başkâtip Zümrüt Hatun:** “Güvence olmadan güven olmaz. Bunu biz yazdık, yirmi dört yıl önce; bugün de savunuyoruz.”  → `n04`
`n04` **Başkâtip Zümrüt Hatun:** “Kara Kış’ta ambarlar kapalıydı. Kimse kimseye ekmek vermiyordu; çünkü kimse kimseye güvenmiyordu.”  → `n05`
`n05` **Başkâtip Zümrüt Hatun:** “Biz bir kâğıt yazdık. Altı kişi kefil oldu; ambarlar açıldı. Yüz bin kişi o kışı çıkardı.”  → `n06`
`n06` **Başkâtip Zümrüt Hatun:** “Bedel bir yerde durur; güven onun üstünde yürür. Bedelsiz güven kumardır. Hangi yerde yanlış söyledik?”
  - ▸ **[Hikmet]** “Bedel Koğuş’ta duruyor ve kimse görmüyor. Görünmeyen bedelle güven de kumardır.” → `n06h`  *etki:* Hikmet +2
  - ▸ **[Merhamet]** “Bedelin durduğu yerde altı insan var. Adlarını söyleyin, Hanım Başkâtip.” → `n06m`  *etki:* Merhamet +2
  - ▸ **[Kurnazlık]** “Bedelin durduğu yer kâğıt mı, el mi? Kâğıt kimin elinde, Hanım Başkâtip?” → `n06k`  *etki:* Kurnazlık +2
`n06h` **Başkâtip Zümrüt Hatun:** “Bedeli gören ödemez. Görünür kılsaydık kimse yatağa yazılmazdı; ambarlar kapalı kalırdı.”  → `n10`
`n06m` **Başkâtip Zümrüt Hatun:** “Zehra. Nare. Bir ebe, bir fırıncı, iki çoban. (Adları aynı sesle sayıyor; ikincisinde nefesi bir an kesiliyor.)”  → `n10`
`n06k` **Başkâtip Zümrüt Hatun:** “Kâğıt Başkâtiplik’tedir; el, kâğıdın hizmetindedir. Düzen, kâğıdı tutan elin güvencesidir.”  → `n10`

**Sahne 2 — Süre: ‘bütün aç doyana dek’**

`n10` **Kadı Nusret Efendi:** “Defter beşinci satırı okuyor, efendim: ‘bütün aç doyana dek’. İddia sahibinin sorusu var mı?”
  - ▸ **[Hikmet]** “Yüz bin kişi doydu; ama ‘bütün aç doyana dek’ yazdınız. İki cümle birlikte yaşamaz.” → `n10h`  *etki:* Hikmet +2
  - ▸ **[Merhamet]** “Altı kişi yirmi dört yıldır uyuyor. Süre kaç yıl, Hanım Başkâtip?” → `n10m`  *etki:* Merhamet +2
  - ▸ **[Kurnazlık]** “Süre satırını kim yazdı? Murad ‘süre yaz’ demişti; siz ne yazdınız?” → `n10k`  *etki:* Kurnazlık +2
`n10h` **Başkâtip Zümrüt Hatun:** “Açlık bitmez; bunu biliyorduk. Bir aç bile kalsa söz bozulmasın diye yazdık.”  → `n20`
`n10m` **Başkâtip Zümrüt Hatun:** “Kaç yıl… (Susuyor.) Biz süreyi yıl olarak yazmadık. Yazılan şuydu: ‘bütün aç doyana dek’.”  → `n20`
`n10k` **Başkâtip Zümrüt Hatun:** “Murad ‘süre yaz’ dedi. Yazıldı: ‘bütün aç doyana dek’. Murad’ın istediği bu değildi.”  → `n20`

**Sahne 3 — Nare**

`n20` *Zümrüt ilk kez ‘biz’ demeden başlıyor. Sesi yükselmiyor; cümlelerinin arası uzuyor.*  → `n21`
`n21` **Başkâtip Zümrüt Hatun:** “Ben kızımdan söz etmeyecektim. Defterde yeri yok; düzenin dışında kalır.”
  - ▸ **[Merhamet]** “Kızınız çayı sıcak severdi. O bardak hâlâ elinizde. Anlatın.” → `n21m`  *etki:* Merhamet +2
  - ▸ **[Hikmet]** “‘Gönüllü yok’ dediniz; kızınız elini kaldırdı. O ‘evet’ rıza mıydı?” → `n21h`  *etki:* Hikmet +2
  - ▸ **[Kurnazlık]** “Düzen kızınızla başladı. Salon bunu bilmeli; ya siz söyleyin ya Defter yazsın.” → `n21k`  *etki:* Kurnazlık +2
`n21m` *Bardağı çevirmeden tutuyor; gözünü ilk kez salondan alıp bardağa dikiyor.*
  ↳ *yönlendirme:* bayrak `flag_nare_gordu` → `n21ma` | varsayılan → `n21mb`
`n21ma` **Başkâtip Zümrüt Hatun:** “Odayı gördünüz. Çayı her akşam taze koydururum; içilmez, biliyorum. Yine de koydururum.”  → `n30`
`n21mb` **Başkâtip Zümrüt Hatun:** “Kızım çayı sıcak severdi. Soğuk çaydan nefret ederdi. Aşağıya her akşam taze bardak gönderirim.”  → `n30`
`n21h` **Başkâtip Zümrüt Hatun:** “Rıza mıydı, bilmiyorum. Elini kaldırdığında gözlerini kapattı; bunu yirmi dört yıldır görüyorum.”  → `n30`
`n21k` **Başkâtip Zümrüt Hatun:** “Düzen kızımla başladı. Başladığı gün ‘gönüllü yok’ demiştim; sonra elini gördüm.”  → `n30`
`n30` **Başkâtip Zümrüt Hatun:** “Ben ‘gönüllü yok’ dedim. Kızım elini kaldırdı. Ben ‘hayır’ diyemedim.”  → `n31`
`n31` **Başkâtip Zümrüt Hatun:** “Hayır dersem beşi de çekilirdi, ambarlar kapanırdı. Ben kızımı ahde yazdım; kendi elimle.”  → `n32`
`n32` **Başkâtip Zümrüt Hatun:** “Süreyi de ben yazdım. Murad bir kez ‘süre yaz’ dedi; ben ‘bütün aç doyana dek’ yazdım. Bitmeyen süre, süresizdir.”  → `n33`
`n33` **Başkâtip Zümrüt Hatun:** “Kenar notu da benim elimdi: ‘Ahit bitmeden uyanan kefilin bedeli komşu yatağa geçer.’ Yalan değildi; eksikti.”  → `n34`
`n34` **Başkâtip Zümrüt Hatun:** “Eksik olan ‘birlikte’ydi. Tek tek yazdım; çünkü altı kişinin kendi rızasıyla yük alacağına inanmadım.”
  - ▸ **[Hikmet]** “Birlikte uyandırılırsa komşu yoktur. Eksik cümleyi yarın biz yazacağız.” → `n34h`  *etki:* Hikmet +2
  - ▸ **[Merhamet]** “İnanmadınız; ama altı kapı açıldı. Altısı da kendi rızasıyla.” → `n34m`  *etki:* Merhamet +2
  - ▸ **[Kurnazlık]** “‘Birlikte’ yazsaydınız çıkış yolunu da yazmış olurdunuz. Konsey bunu istemezdi.” → `n34k`  *etki:* Kurnazlık +2
`n34h` **Başkâtip Zümrüt Hatun:** “Yazın. (Susuyor.) Yazılırsa… kızımın adını da o satırın başına koyabilir miyim?”  → `n40`
`n34m` **Başkâtip Zümrüt Hatun:** “Açıldı. Ben güven göstermeyi bilmedim; güvence yazdım. Altı kapı bana bunu öğretti.”  → `n40`
`n34k` **Başkâtip Zümrüt Hatun:** “Doğru. Çıkış yolu yazılsaydı ahit biterdi; ahit bitseydi Konsey de biterdi. Ben Konsey’i seçtim.”  → `n40`

**Sahne 4 — ‘Zorlukla verilen rıza’ · mumdaki el**

`n40` **Başkâtip Zümrüt Hatun:** “‘Zorlukla verilen rıza da rızadır.’ Yirmi dört yıl söyledim. Kızım zorlukla verdi. Rıza muydu, bilmiyorum.”  → `n40b`
`n40b` **Başkâtip Zümrüt Hatun:** “Meddahın masalı da bizim kaleminden çıktı: ‘seçilmiştir, lütuftur’. Altı kişi seçilmedi; altı kişi gönüllü sayıldı.”  → `n41`
`n41` **Başkâtip Zümrüt Hatun:** “Mumdaki küçük el… Adını kazıtan bendim. Söylemeyeceğim; rızası olmadan adını bir kez daha kullanmam.”  → `n42`
`n42` *Arka sırada Emine çözgü ipini parmaklarına sarıyor. Kapalı düğüm kıpırdıyor; çözülmüyor. Ruh henüz izin vermemiş.*  → `n43`
`n43` *Nuri, iki cüzdanını da dizlerine koymuş; birini kâtiplere, birini kefillere uzatıyor. Alan yok.*  → `n50`

**Sahne 5 — Tanıklar: Murad, Kerem, Karakaş, Nusret**

`n50` **Kadı Nusret Efendi:** “Defter tanıkları sırayla çağırıyor, efendim. Önce Mühürdar.”  → `n51`
`n51` *Arka kapı açılıyor; bir adam giriyor. Üç yıl önce ölü ilan edilen adam, salonun ortasında duruyor.*
  ↳ *yönlendirme:* bayrak `flag_murad_affet` → `n52a` | bayrak `flag_murad_sart` → `n52s` | bayrak `flag_murad_ceza` → `n52c` | varsayılan → `n52c`
`n52a` **Murad:** “Adım Murad. Mühürü ben dövdüm. Ahdi Zümrüt yazdı, altına mührü ben bastım. Hata ikimizin.”  
  ↳ *etki:* ipucu-sunum `defter_tik_murad`  → `n53a`
`n53a` **Murad:** “‘Süre yaz’ dedim, bir kez; ikincisini demedim. Ahit de demir gibi: tavı yoksa çatlar. Süre, ahdin tavıdır.”  → `n54a`
`n54a` **Murad:** “Zehra, karım. Altı gönüllüden biri. ‘Açlar bekliyor’ dedi; ben ‘acele etmeyelim’ dedim, sonra sustum.”  → `n55`
`n52s` **Murad:** “Adım Murad. (Oturmuyor; kapının yanında dikiliyor.) Mühürü ben dövdüm. ‘Süre yaz’ dedim; bir kez. Tav yoksa ahit çatlar.”  
  ↳ *etki:* ipucu-sunum `defter_tik_murad`  → `n55`
`n52c` **Murad:** “Adım Murad. Sorulana cevap veririm, sorulmayana vermem. Mühür benim elimden çıktı; süre satırı benim susmamdan.”  
  ↳ *etki:* ipucu-sunum `defter_tik_murad`  → `n53c`
`n53c` **Murad:** “Zehra için konuşmayacağım. O benim bedelim; sizin sorunuz değil.”  → `n55`
`n55` *Murad ile Zümrüt bir an göz göze geliyor. İkisi de ilk gözünü kaçıran olmak istemiyor.*  → `n60`
`n60` *Defter ‘Gölge’yi çağırıyor. Salonun gölgesinden ince yüzlü biri ayrılıyor.*
  ↳ *yönlendirme:* bayrak `flag_kerem_af` → `n61a` | bayrak `flag_kerem_cift_ajan` → `n61c` | bayrak `flag_kerem_ceza` → `n61n` | varsayılan → `n61n`
`n61a` **Kerem:** “Adım Kerem. Gölge benim. İki mektubu ben yazdım: biri Matteo’yu, biri Hagop’u taklit eden. Konsey’in akçesiyle.”  
  ↳ *etki:* ipucu-sunum `defter_tik_kerem`  → `n62a`
`n62a` **Kerem:** “Hümeyra yatak yüz on dörtte; yedi yıldır. Yatağın parasını Gölge ödedi. Kız kardeşimin uykusunu başkasının kefaletine sattım.”  → `n63a`
`n63a` **Kerem:** “Yol notu: ayrıntı yok, gezgin; yalnız gerçek. Son notum şu: af dilemek için geç mi?”
  - ▸ **[Merhamet]** “Geç değil. Geç kalan yalnız yatakta yatanlar; onlar için başlıyoruz.” → `n63m`  *etki:* Merhamet +2; ilişki Kerem +4
  - ▸ **[Hikmet]** “Af geç kalınca ucuzlamaz, pahalılaşır. Bedelini bugün öde; Defter yazsın.” → `n63h`  *etki:* Hikmet +2; ilişki Kerem +2
  - ▸ **[Kurnazlık]** “Af dilemeyi bırak. Defter’e doğruyu yaz; gerisi Hümeyra’nın uykusuna bağlı.” → `n63k`  *etki:* Kurnazlık +2; ilişki Kerem +2
`n63m` **Kerem:** “Başlıyoruz… (Gülüyor.) Çoğul kullandın, gezgin. Çoğul bana uzun zamandır söylenmemişti.”  → `n70`
`n63h` **Kerem:** “Bugün öderim, gezgin. Hesap benim; yatağın parasını bundan sonra kendi adımla yazarım.”  → `n70`
`n63k` **Kerem:** “Doğruyu yazarım. Gerisini… (Duruyor.) Gerisini yazamam; o kısım yatakta.”  → `n70`
`n61c` **Kerem:** “Yarı yüzümle geldim, gezgin. Konsey’e yazdıklarımın yarısı gerçekti, yarısı sana yazdığım. Hangisi hangisi, Defter söylemez.”  
  ↳ *etki:* ipucu-sunum `defter_tik_kerem`  → `n70`
`n61n` *Gölge’nin yeri boş. Kâtip adı üç kez okuyor; kimse kalkmıyor. Bu kez gölge salona gelmemeyi seçmiş.*  → `n70`
`n70` *Defter ‘Muhafız-başı’nı çağırıyor.*
  ↳ *yönlendirme:* bayrak `flag_karakas_kazanildi` → `n71a` | bayrak `flag_karakas_tarafsiz` → `n71t` | bayrak `flag_karakas_dusman` → `n71d` | varsayılan → `n71d`
`n71a` **Muhafız-başı Karakaş Doğan:** “Rapor: Muhafız-başı Karakaş. Rapor: Kefilsiz Avı listesini yirmi dört yıl ben yürüttüm. Emri veren Başkâtip, uygulayan ben.”  
  ↳ *etki:* ipucu-sunum `defter_tik_karakas`  → `n72a`
`n72a` **Muhafız-başı Karakaş Doğan:** “Rapor: listenin son sayfası boş kaldı. Rapor: bu salonda rapor artık kimseye değil, Defter’e yazılır.”  → `n80`
`n71t` *Karakaş salonda ama kapının yanında, sırtı duvara; ne içeri giriyor ne çıkıyor.*  → `n72t`
`n72t` **Muhafız-başı Karakaş Doğan:** “Rapor: Muhafız-başı bu salonda taraf tutmaz. Rapor: yazılacak bir şey yok.”  → `n80`
`n71d` *Karakaş Zümrüt’ün yanında, bir adım arkada. Silahı kapıda değil; kınında.*  → `n72d`
`n72d` **Muhafız-başı Karakaş Doğan:** “Rapor: Başkâtip yirmi dört yıl düzeni korudu. Rapor: Muhafız-başı savunma tarafındadır.”  → `n80`
`n80` *Nusret kalemi bırakıyor.*
  ↳ *yönlendirme:* bayrak `flag_nusret_kayit_acti` → `n81a` | varsayılan → `n81b`
`n81a` **Kadı Nusret Efendi:** “Kürsüden iniyorum, efendim. Kayıtları açan el, hukuken tanıktır. Yüz yirmi dokuzu bu sefer yüksek sesle okuyorum: Rabia.”  
  ↳ *etki:* ipucu-sunum `defter_tik_nusret`  → `n82a`
`n82a` **Kadı Nusret Efendi:** “Kürsü boş kalsın. Hukuken ilk kez kâğıt hâkim olsun; Defter kimsenin elini tutmadan yazsın.”  → `n90`
`n81b` **Kadı Nusret Efendi:** “Not ediyorum, efendim. Hukuken ben kürsüdeyim; ama ‘hukuken’ sözü bu salonda bana artık yetmiyor.”  → `n82b`
`n82b` **Kadı Nusret Efendi:** “Kayıtlar Başkâtiplik’in. Bugün yalnız şunu söyleyebilirim: okumaktan korkmadım; yazmaktan korktum.”  → `n90`

**Sahne 6 — Nare’nin eli**

`n90` *Salonun kapısı sertçe açılıyor: aşağı kattan çıkan bir kâtip, nefes nefese, elinde boş bir bardak.*
  ↳ *yönlendirme:* bayrak `flag_sofra_yapildi` → `n91a` | varsayılan → `n91b`
`n91a` *Kâtip fısıldıyor: ‘Hanım Başkâtip… Nare Hanım’ın sağ eli bardağa doğru kıvrıldı.’*  
  ↳ *etki:* ipucu-sunum `defter_tik_nare`  → `n92a`
`n92a` **Başkâtip Zümrüt Hatun:** “Hâlâ burada. Sofra… altı ocak, aynı gece. Kızım ekmek kokusunu hatırlıyor.”  → `n93a`
`n93a` *Zümrüt bardağı ilk kez dudağına götürüyor; soğuk çayı sonuna kadar içiyor. Kimse gülmüyor, kimse bakmıyor.*  → `n95`
`n91b` *Kâtip kapıda durup başını sallıyor: haber yok. Zümrüt bardağa bakıyor; bardak soğuk.*  → `n92b`
`n92b` **Başkâtip Zümrüt Hatun:** “Aşağıya götürün. Sıcak olsun. Kızım soğuk çayı sevmezdi.”  → `n95`

**Sahne 7 — Kapanış**

`n95` **Kadı Nusret Efendi:** “Savunma tamamdır, efendim. Defter kapanıyor; hüküm, Mühür başında verilecek.”  → `n96`
`n96` **Başkâtip Zümrüt Hatun:** “Yarın kararı siz vereceksiniz. Bunu bilerek söylüyorum: Mühürü bana ya da size vermeyin. Kimseye de bırakmayın.”  
  ↳ *etki:* bayrak `flag_muhakeme_tamam`; **Perde biter** `sp_61_muhakeme_savunma`

#### `dlg_sp62_kadim_muhur` — Kadim Mühür

*Perde:* `sp_62_kadim_muhur` · *Yer:* `node_istanbul` · *Başlangıç:* `n01` · *80 düğüm, 14 seçenek, 1005 sözcük (≈ 6.9 dk)* · Muhakeme biter; hüküm kâğıda değil Mühür’ün tartısına yazılır. Altı Parça + kapak örs üstünde birleşir; yedinci yuva (‘ucu açık’) ahdin SÜRESİdir. Murad ‘tek başına taşıma’ yalanını bırakır; Zümrüt (B), Hagop (A), Defne (Zehra: bedeli kâğıda yaz), Murad (C/C2), Matteo (görünür defter) konuşur. Gizli şart zinciri (altı oy, Kerem affı, Murad affı, Karakaş, Hızır ≥3) yalnız sağlanırsa D açılır. D14: A/B/C(+C2)/D; kanca: Kapı Taşı’nda çatlak — ‘Yedinci Kapı’.


**Sahne 1 — Altı Parça, bir kapak**

`n01` *Muhakeme’nin son sayfası çevrilmiş. Hüküm bu kez bir kâğıda değil, Mühür’ün tartısına yazılacak.*  → `n02`
`n02` *Salonun ortasına bir örs konuyor: Murad’ın getirdiği, demir tartı kütüğü kadar kalın. Altı kefil çevresinde duruyor.*  → `n03`
`n03` **Murad:** “Altı Parça, bir kapak. Demir ister ama bu kez demiri avuç tutacak. Her kefil kendi halkasını koysun.”  → `n04`
`n04` *Hagop SÖZ’ü koyuyor; çayının buharı demire değiyor. Süleyman EMEK’i, Temel RIZA’yı koyuyor; kefe bir an sallanıyor.*  → `n05`
`n05` *Belkıs SIR’ı, Eleni VAKİT’i, Emine KEFALET’i koyuyor. Altı halka kenetleniyor; kapak üstlerine iniyor.*  
  ↳ *etki:* ipucu-sunum `muhur_birlesti`  → `n06`
`n06` *Kapakta kekik buharıyla yazılı: ‘Kimseye güvenme — bedelini bilmeden.’ Altıncı halkanın yanında yedinci yuva boş; kırmızı bir nokta gibi.*  → `n07`
`n07` **Murad:** “Yedinci yuvayı bilerek boş bıraktım: ‘ucu açık.’ Onu kapatacak olan sonradan gelirdi. Sonradan gelen sensin.”  → `n08`
`n08` **Başkâtip Zümrüt Hatun:** “Süreyi yanlış yazdım; bu yuva onu düzeltme yeri. Süreyi yazan, ahdi taşır.”  → `n10`

**Sahne 2 — Sesler**

`n10` *Mühür örsün üstünde sabırla dönüyor. Yuvayı kapatmadan önce kimi dinlersin?*
  - ▸ **[Kurnazlık]** “Zümrüt’e sor: makine ne olacak?” *(bir kez)* → `z1`
  - ▸ **[Merhamet]** “Hagop’a sor: hanın bir sözü var mı?” *(bir kez)* → `h1`
  - ▸ **[Merhamet]** “Defne’ye sor: Zehra için ne diyorsun?” *(bir kez)* → `f1`
  - ▸ **[Yiğitlik]** “Murad’a sor: ‘tek başına taşıma’ ne oldu?” *(bir kez)* → `m1`
  - ▸ “Konuşacak kimse kalmadı; Mühür’ü tartıya koy.” → `mt1`
`z1` **Başkâtip Zümrüt Hatun:** “Düzen çatladı ama kırılmadı. Kâtipler, rotasyon, mühür damgaları: biz hâlâ çalışıyoruz.”  → `z2`
`z2` **Başkâtip Zümrüt Hatun:** “Devralırsanız her mevsim bir gönüllü seçersiniz; adları siz yazarsınız. Gönüllülüğün tanığı olursunuz.”  → `z3`
`z3` **Başkâtip Zümrüt Hatun:** “Bir şey daha.”
  ↳ *yönlendirme:* bayrak `flag_zumrut_ortak` → `z3a` | varsayılan → `z3b`
`z3a` **Başkâtip Zümrüt Hatun:** “Arşivin anahtarı sizdeydi; çarkların dişlisini biliyorsunuz. Makine sizi yutmaz; yutturmam.”  → `n10`
`z3b` **Başkâtip Zümrüt Hatun:** “Makine sizi yutabilir. Yutulmamanın yolu: her ay kendi adınızı kefil satırına yazmak.”  → `n10`
`h1` **Hagop:** “Han tuttum, evlat; yol göstermedim. Mühür taşımak benim işim değil, kapıyı açık tutmak benim işim.”  → `h2`
`h2` **Hagop:** “Altı kapı, altı kefil. Yetkiyi dağıtırsan hepimiz yük taşırız; yük bölününce kimse çökmez. Çay da öyle: bir bardak değil, altı.”  → `n10`
`f1` **Defne:** “Zehra teyzem. ‘Sus, korur’ diyen bir evde büyüdüm. Sır korumuyor; uyutuyor.”  → `f2`
`f2` **Defne:** “Hangisini seçersen seç, bedeli kâğıda yaz. Görünmeyen bedelle güven kumardır; Murad’ın mektuplarında kekik kokusu vardı, bedel yoktu.”  → `f3`
`f3` **Defne:** “Zehra’yı bugün uyandır demeyeceğim. Ama ‘ne zaman’ yazsın; ‘belki’ yazmasın.”  → `n10`
`m1` **Murad:** “Yirmi dört yıl ‘tek başıma taşırım’ dedim. Mektupları da öyle yazdım. Yalandı.”  → `m2`
`m2` **Murad:** “Tek başına taşıyan ya çöker ya kaçar; ben kaçtım. Ahdin tavı paylaşmaktır.”  → `m3`
`m3` **Murad:** “Bir şey daha.”
  ↳ *yönlendirme:* bayrak `flag_murad_affet` → `m3a` | varsayılan → `m3b`
`m3a` **Murad:** “Taşıyıcı olmak istersen nöbeti ikiye bölerim. Üç yıl ölü kalmayı bildim; bir kış uyumayı da bilirim.”  → `n10`
`m3b` **Murad:** “Senden af beklemiyorum. Taşıyıcı olursan yanında dururum; yarısını alamam, hakkım yok.”  → `n10`
`mt1` **Matteo Conti:** “Ben şunu biliyorum: bu salonda defter tutan bir tek benim. Mühür’ün de bir defteri olmalı.”  → `mt2`
`mt2` **Matteo Conti:** “Bir şey daha, yoldaş.”
  ↳ *yönlendirme:* bayrak `flag_rehine_ateskes` → `mt2a` | varsayılan → `mt2b`
`mt2a` **Matteo Conti:** “Ateşkes ahdimiz Muhakeme gününe kadardı; bugün bitiyor. Beni de yeni süreye yaz; hangi süreyse defterime işlerim.”  → `s1`
`mt2b` **Matteo Conti:** “Kefaletim yok; ama defterim var. Kim, ne zaman, neyi bıraktı: ilk gün yazılsın. Görünmeyen defter, yoktur.”  → `s1`

**Sahne 3 — Son nefes**

`s1` *İçinde dört ses konuşuyor. Birincisi yumuşak: ‘Hepsi uyansın; bedelini sonra konuşuruz.’*  → `s2`
`s2` *İkincisi hesapçı: ‘Makine elinde. Çarkı kıran değil, yağlayan kazanır.’*  → `s3`
`s3` *Üçüncüsü sert: ‘Yük sende. Herkes yatağından kalksın; sen yat.’*  → `s4`
`s4` *Dördüncüsü yavaş: ‘Süre yazılmadan hiçbir ahit bitmez. Hangi süreyi yazarsan, onu kim taşır?’*  → `r0`

**Sahne 4 — Tartı**

`r0` *Mühür yuvası kapanmadan tartıya konuyor; kandiller sırayla ona doğru eğiliyor.*  → `r1`
`r1` *Sivas kandili.*
  ↳ *yönlendirme:* bayrak `flag_oy_sivas` → `r2` | varsayılan → `nd_abc`
`r2` *Ankara kandili.*
  ↳ *yönlendirme:* bayrak `flag_oy_ankara` → `r3` | varsayılan → `nd_abc`
`r3` *Samsun kandili.*
  ↳ *yönlendirme:* bayrak `flag_oy_samsun` → `r4` | varsayılan → `nd_abc`
`r4` *Mersin kandili.*
  ↳ *yönlendirme:* bayrak `flag_oy_mersin` → `r5` | varsayılan → `nd_abc`
`r5` *Aydın kandili.*
  ↳ *yönlendirme:* bayrak `flag_oy_aydin` → `r6` | varsayılan → `nd_abc`
`r6` *İstanbul kandili.*
  ↳ *yönlendirme:* bayrak `flag_oy_istanbul` → `r7` | varsayılan → `nd_abc`
`r7` *Sıra Gölge’nin avucunda.*
  ↳ *yönlendirme:* bayrak `flag_kerem_af` → `r8` | varsayılan → `nd_abc`
`r8` *Sıra Mühürdar’ın avucunda.*
  ↳ *yönlendirme:* bayrak `flag_murad_affet` → `r9` | varsayılan → `nd_abc`
`r9` *Sıra Muhafız-başı’nın avucunda.*
  ↳ *yönlendirme:* bayrak `flag_karakas_kazanildi` → `hz0` | varsayılan → `nd_abc`
`hz0` *Son olarak yeşil izler: han.*
  ↳ *yönlendirme:* bayrak `flag_hizir_1` → `hzA1` | varsayılan → `hzB1`
`hzA1` *Yayla.*
  ↳ *yönlendirme:* bayrak `flag_hizir_2` → `hzA2` | varsayılan → `hzB2`
`hzB1` *Yayla.*
  ↳ *yönlendirme:* bayrak `flag_hizir_2` → `hzB2` | varsayılan → `nd_abc`
`hzA2` *Kandil.*
  ↳ *yönlendirme:* bayrak `flag_hizir_3` → `dgo` | varsayılan → `hzB3`
`hzB2` *Kandil.*
  ↳ *yönlendirme:* bayrak `flag_hizir_3` → `hzB3` | varsayılan → `nd_abc`
`hzB3` *Sofra.*
  ↳ *yönlendirme:* bayrak `flag_hizir_4` → `dgo` | varsayılan → `nd_abc`
`dgo` *Mühür bu kez soğumuyor. Altı kandil, üç el, yeşil izler: tartı dengede duruyor.*  → `dg1`
`dg1` **Hagop:** “Evlat… (Çay bardağını yere koyuyor.) Bir yol daha var. Han kanunu: ilk üç gün soru yok.”  → `dg2`
`dg2` **Hagop:** “Mühürü kırma, tutma da. Konuk say. Üç gün ağırla; sonra yoluna gitsin. Garanti biter; güven yeniden risk olur.”  → `dg3`
`dg3` **Murad:** “Bedel tek elde durmaz; ‘herkes biraz’ olur: yolculara, hanlara, sana. Bunu bilerek söylüyorum.”  → `nd_abcd`

**Sahne 5 — Karar: ahdin süresi**

`nd_abc` *Yedinci yuva boş: ahdin süresi. Süreyi yazan, ahdi taşır. Hangi süreyi yazarsın?*
  - ▸ **[Merhamet]** “Altı Ahit: yetkiyi dağıt. (Zanaat hızı +%15; her yıl bir Kefil Sofrası)” → `nA1`  *etki:* bayrak `flag_son_a`; Merhamet +25
  - ▸ **[Kurnazlık]** “Altın Kervan: makineyi devral. (Pazar kârı +%15; her mevsim bir kefil rotasyonu)” → `nB1`  *etki:* bayrak `flag_son_b`; Kurnazlık +25
  - ▸ **[Yiğitlik]** “Uyuyan Bekçi: bedeli sen al. (Savaş +10, miğfer; her kış yedi gün uyku)” → `nC0`
`nd_abcd` *Yedinci yuva boş: ahdin süresi. Süreyi yazan, ahdi taşır. Hangi süreyi yazarsın?*
  - ▸ **[Merhamet]** “Altı Ahit: yetkiyi dağıt. (Zanaat hızı +%15; her yıl bir Kefil Sofrası)” → `nA1`  *etki:* bayrak `flag_son_a`; Merhamet +25
  - ▸ **[Kurnazlık]** “Altın Kervan: makineyi devral. (Pazar kârı +%15; her mevsim bir kefil rotasyonu)” → `nB1`  *etki:* bayrak `flag_son_b`; Kurnazlık +25
  - ▸ **[Yiğitlik]** “Uyuyan Bekçi: bedeli sen al. (Savaş +10, miğfer; her kış yedi gün uyku)” → `nC0`
  - ▸ **[Hikmet]** “Üç Gün Kanunu: Mühür han kanununa dağılır. (Tılsım; bedel herkeste: ‘herkes biraz’)” → `nD1`  *etki:* bayrak `flag_son_d`; Hikmet +25
`nA1` *Mühür altıya ayrılıyor; her halka kendi kefilinin avucuna dönüyor. Yedinci yuvaya tek satır yazılıyor: ‘Süreli. Yazılı. Görünür.’*  → `nA2`
`nA2` *Süleyman’ın kefesi Altı Ahit’in üstüne iniyor.*
  ↳ *yönlendirme:* bayrak `flag_ahi_icazeti` → `nA2a` | varsayılan → `nA2b`
`nA2a` *Ahi’nin icazeti var: süre satırlarına lonca mührü basılıyor. Altı ahit, altı bölgede sağlam duruyor.*  → `nA3`
`nA2b` *Ahi’nin icazeti yok: süre satırları yazılı ama lonca mührü eksik. Altı ahit duruyor; aşınmaya da açık.*  → `nA3`
`nA3` **Defne:** “Kademeli… (Susuyor.) Zehra bir mevsimde uyanacak. Bu kış değil; bu yıl. ‘Belki’ değil, yazılı.”  → `nA4`
`nA4` **Hagop:** “Kapı açık, evlat. Altı ocak, altı bardak. Çay soğumadan bir başkası doldurur.”  → `e1`
`nB1` *Mühür Konsey’in damgalı sandığına giriyor; yedinci yuvaya ‘rotasyon’ yazılıyor: her mevsim yeni bir kefil, yeni bir ad.*  → `nB2`
`nB2` *Zümrüt çarkların başına geçiyor.*
  ↳ *yönlendirme:* bayrak `flag_zumrut_ortak` → `nB2a` | varsayılan → `nB2b`
`nB2a` **Başkâtip Zümrüt Hatun:** “Dişlileri biliyorsunuz; bu, yutulmamanın yarısı. Öbür yarısı: her mevsim adları yüksek sesle okumak.”  → `nB3`
`nB2b` **Başkâtip Zümrüt Hatun:** “Makine sizi yutabilir. Rüstem’in sigortası sizin adınıza satılırsa, ilk itirazı ben yazarım.”  → `nB3`
`nB3` **Defne:** “Zehra yönetilen uykuda kalıyor. (Sesi düz.) ‘Yönetilen’ yazmışsın. Okudum. Unutmayacağım.”  → `nB4`
`nB4` **Murad:** “Çarkı yağlayan, çarkın parçası olur. Bunu bilerek seçtin; ben kınamam. Yalnız tavına bak.”  → `e1`
`nC0` *Mühür örsün üstünde tek avuçta toplanıyor: seninkinde. Yedinci yuva senin adınla kapanıyor.*
  ↳ *yönlendirme:* bayrak `flag_murad_affet` → `nCs` | varsayılan → `nC1`
`nCs` **Murad:** “Yarısını ben alırım. Bir kış sen, bir kış ben; ikimiz aynı kış uyumayız. Ne dersin?”
  - ▸ **[Merhamet]** “Nöbeti böl: iki kış, iki nöbetçi. (Yiğitlik +25; kış uykusu yarıya iner)” → `nCs2`  *etki:* bayrak `flag_son_c`; bayrak `flag_son_c2`; Yiğitlik +25
  - ▸ **[Yiğitlik]** “Tek başıma taşırım. (Yiğitlik +25; her Zemheri yedi gün uyku)” → `nCs1`  *etki:* bayrak `flag_son_c`; Yiğitlik +25
`nCs2` **Murad:** “İki kış. Biri uyurken öbürü örsün başında; süre ikiye bölündü: üç buçuk gün, üç buçuk gün.”  → `nC3`
`nCs1` **Murad:** “Tek başına… (Başını sallıyor.) Yalanımı sen doğru yapmak istiyorsun. Peki: ben yine de örsün başında olacağım.”  → `nC3`
`nC1` *Süre yazıldı: bir kış, her yıl yedi gün. Senin uykun ahdin tavı oldu.*  
  ↳ *etki:* bayrak `flag_son_c`; Yiğitlik +25  → `nC3`
`nC3` **Defne:** “Hepsi hemen uyanacak… Zehra… (Ses çıkaramıyor.) ‘Hemen’ yazdın. Hemen uyanıyor.”  → `nC4`
`nC4` **Hagop:** “Yük sende, evlat; ama hanın çayı sende de sıcak olacak. Her Zemheri kapıda bir bardak.”  → `e1`
`nD1` **Hagop:** “Üç gün, evlat. Sorusuz. Mühür misafir olsun; üçüncü günün sonunda yoluna gitsin.”  → `nD2`
`nD2` *Mühür örsün üstünde sessizce gevşiyor; halkalar ince bir toza dönüyor. Hagop tozu avucuna alıp deriye sarıyor: Sultan Hanı’na gidecek.*  → `nD3`
`nD3` **Başkâtip Zümrüt Hatun:** “Güvence olmadan güven olmaz, dedik. (Duruyor.) Şimdi güvencesiz bir güven deneyeceğiz. Bakalım kimi taşır.”  → `nD4`
`nD4` **Defne:** “Zehra bir yılda uyanacak, yavaş yavaş. Kimse zorlanmıyor. (Gülümsüyor.) Bu sefer sırrı kimse taşımıyor.”  → `e1`

**Sahne 6 — Çatlak**

`e1` *Mühür’ün ışığı söndüğünde, çok uzaktan, yeraltından ince bir çatlama sesi geliyor. Hagop başını kaldırıyor.*  → `e2`
`e2` **Hagop:** “Taş, evlat. Kapı Taşı çatladı. (Duruyor.) Bir kapı daha var; adı henüz yazılmamış.”  → `e3`
`e3` *Pusulanın kapağı aralanıyor; yedinci yuvadaki kırmızı nokta yanıp sönüyor: ‘Yedinci Kapı.’*  
  ↳ *etki:* +500 akçe; ipucu-sunum `yedinci_kapi`; **Perde biter** `sp_62_kadim_muhur`

#### `dlg_sp63_uc_gun_epilog` — Üç Gün: Epilog

*Perde:* `sp_63_uc_gun_epilog` · *Yer:* `node_sultan_hani` · *Başlangıç:* `n01` · *99 düğüm, 5 seçenek, 1177 sözcük (≈ 8.1 dk)* · Büyük Zemheri’nin ilk gecesi Sultan Hanı’nın kapısı açık. Seçilen sona (A/B/C/C2/D) göre Kostas, Selma’nın babası, Hasan ve Zehra’nın durumu; altı bölgenin hazır/hazırlıksız kareleri (oy bayrakları); Hızır izleri (≥3 yeşil iplik, 4 boş yer); M1/M2 anıları ve Hagop’un M3 ‘Üç Gün Kanunu’ masalı; dilek bezi; Defne–Murad; Hagop–Murad ‘çay’ geri çağrısı; köken varyantı; kanca: pusula kapağı artık bir davet — iğne yedinci kapıya döner.


**Sahne 1 — Büyük Zemheri: han kapısı**

`n01` *Büyük Zemheri’nin ilk gecesi. Sultan Hanı’nın kapısı açık; eşikte kimsenin silmediği kar izleri.*  → `n02`
`n02` **Hagop:** “Kapıyı kapatmadım, evlat. Zemherinin her gecesi açık kalacak; gelen çay içer.”  → `n03`
`n03` *Ocağın başında bir sıra insan: Defne, Murad, Selma, Ayşe. Çay buharı tavana kadar çıkıyor; kimse soru sormuyor.*  → `k0`
`k0` *Efes’ten gelen ulak, karlı pelerinini silkeleyip fener mektubunu okuyor.*
  ↳ *yönlendirme:* bayrak `flag_son_d` → `kD` | bayrak `flag_son_c2` → `kC` | bayrak `flag_son_c` → `kC` | bayrak `flag_son_b` → `kB` | bayrak `flag_son_a` → `kA` | varsayılan → `kA`
`kA` *‘İki kısa, bir uzun.’ Kostas’ın eski işareti. Eleni bu kez yanıt beklemeden değil, yanıt bekleyerek yakmış.*  → `h0`
`kB` *‘Kostas gemiye çıktı.’ Eleni imzalamamış: ‘Ahdi bozmuyorum; yalnız kendi vademi yazıyorum.’*  → `h0`
`kC` *‘Fener üç kez çift yandı: Kostas ayakta.’ Eleni’nin gemisine ilk kez iki kaptan basıyor.*  → `h0`
`kD` *‘Bir uzun, sonra bekleyiş.’ Eleni demiri atmamış; Kostas kendi zamanında uyanacak.*  → `h0`

**Sahne 2 — Uyuyanlar ve uyananlar**

`h0` *Ocağın çevresinde herkes bir şey anlatmak için sana bakıyor. Önce kime kulak verirsin?*
  - ▸ **[Merhamet]** “Selma’ya babasını sor.” *(bir kez)* → `sm0`
  - ▸ **[Merhamet]** “Ayşe’ye Hasan’ı sor.” *(bir kez)* → `ay0`
  - ▸ **[Hikmet]** “Defne’ye Zehra’yı sor.” *(bir kez)* → `df0`
  - ▸ **[Hikmet]** “Murad’a sor: örsünü ne yapacak?” *(bir kez)* → `mu0`
  - ▸ “Ocağın başına geç; ulak altı bölgeyi okuyacak.” → `g0`
`sm0` *Selma tiftik şalını omzundan indirmeden sana dönüyor.*
  ↳ *yönlendirme:* bayrak `flag_son_d` → `smD` | bayrak `flag_son_c2` → `smC` | bayrak `flag_son_c` → `smC` | bayrak `flag_son_b` → `smB` | bayrak `flag_son_a` → `smA` | varsayılan → `smA`
`smA` **Sofçu Selma:** “Babamın sağ elinin parmakları kıpırdadı. Tiftik şalın ucunu tuttu, bırakmadı. Bir mevsim daha; ama artık ‘belki’ yok.”  → `h0`
`smB` **Sofçu Selma:** “Babam uyandı. Tiftik şalı tanıdı, beni tanımakta zorlandı. Kâğıdında ‘rotasyon, beşinci sıra’ yazıyor; ‘gönüllü ücretli mi olur’ diye sordu.”  → `h0`
`smC` **Sofçu Selma:** “Babam kapıda yürüdü. Tiftik şalı kendi boynuna sardı; ‘soğuk’ dedi. Bu kelimeyi ondan duymayalı kaç yıl oldu, saymıyorum.”  → `h0`
`smD` **Sofçu Selma:** “Babam gözlerini açtı, bir an. ‘Sabah mı?’ dedi. ‘Üç gün’ dedim. Güldü, yine uyudu. Üç gün sonra yine açacak.”  → `h0`
`ay0` *Ayşe incir sepetini kucağından indirmiyor.*
  ↳ *yönlendirme:* bayrak `flag_son_d` → `ayD` | bayrak `flag_son_c2` → `ayC` | bayrak `flag_son_c` → `ayC` | bayrak `flag_son_b` → `ayB` | bayrak `flag_son_a` → `ayA` | varsayılan → `ayA`
`ayA` **Zeytinci Ayşe:** “Hasan’ın dudağı kıpırdadı, yavrum. ‘İncir’ dedi sandım; belki ‘incinme’ dedi. Bir mevsim sabırla.”  → `h0`
`ayB` **Zeytinci Ayşe:** “Hasan uyandı. İlk sözü ‘aç değilim’ oldu, yavrum. Kâğıdında ‘rotasyon’ yazıyor; incirimizi o kâğıtta aradım, bulamadım.”  → `h0`
`ayC` **Zeytinci Ayşe:** “Hasan incir istedi! Doyana kadar yedi, yavrum. Sonra bana ‘kızma’ dedi; kızmadım. Kızacak vaktim yok.”  → `h0`
`ayD` **Zeytinci Ayşe:** “Hasan uyanıp uyanıp uyuyor; bir yıl sürecek, yavrum. Kimse acele etmiyor; ilk kez ben de.”  → `h0`
`df0` *Defne elindeki kekik demetini bırakıp sana yaklaşıyor.*
  ↳ *yönlendirme:* bayrak `flag_son_d` → `dfD` | bayrak `flag_son_c2` → `dfC` | bayrak `flag_son_c` → `dfC` | bayrak `flag_son_b` → `dfB` | bayrak `flag_son_a` → `dfA` | varsayılan → `dfA`
`dfA` **Defne:** “Zehra teyzemin nabzı mevsim mevsim hızlanıyor. ‘Bir mevsim’ yazdın; ben kekiği mevsim mevsim sayıyorum.”  → `h0`
`dfB` **Defne:** “Zehra yönetilen uykuda; sırasını bekleyen demek. Ben sırayı beklemeyeceğim: her mevsim bir saksı kekik ekeceğim.”  → `h0`
`dfC` **Defne:** “Zehra teyzem uyandı. (Boğazı düğümleniyor.) ‘Hemen’ dedin, hemen oldu. Bedelini sana sormadım; şimdi soruyorum.”  → `h0`
`dfD` **Defne:** “Zehra bir yılda uyanacak. Bu kez ‘sus, korur’ yok; ‘söyle, taşırız’ var. Kekik de aynı fikirde.”  → `h0`
`mu0` *Murad ocağın yanındaki soğuk örsün yüzüne elini koyuyor.*
  ↳ *yönlendirme:* bayrak `flag_son_d` → `muD` | bayrak `flag_son_c2` → `muC2` | bayrak `flag_son_c` → `muC` | bayrak `flag_son_b` → `muB` | bayrak `flag_son_a` → `muA` | varsayılan → `muA`
`muA` **Murad:** “Altı kapı, altı örs. Her birine süre satırının tavını ben vereceğim; çatlayan olursa dövüp yeniden vereceğim.”  → `h0`
`muB` **Murad:** “Rotasyon defteri… (Susuyor.) Çarkı yağlayanlardan olmayacağım. Son sayfaya adımı yazdım: ‘gönüllü, ücretsiz’.”  → `h0`
`muC` **Murad:** “Her Zemheri örsün başında olacağım; sen uyurken. Yalanımı doğru yapmak, yirmi dört yıl geç de olsa mümkünmüş.”  → `h0`
`muC2` **Murad:** “İki kış: biri sen, biri ben. İlk kış bende; sen ocağın yanında uyu. Tav tutarsa kırılmayız.”  → `h0`
`muD` **Murad:** “Mühürsüz kaldım; ellerim hafif. Çorba kazanına döneceğim ama bu kez Hagop’un ocağına, kilitsiz.”  → `h0`

**Sahne 3 — Altı bölge**

`g0` *Ulak altı bölgeyi okuyor. Kefili oy vermiş bölge bu geceye hazırlanmış; vermemişse… ulak da biliyor.*  → `g1`
`g1` *Sivas.*
  ↳ *yönlendirme:* bayrak `flag_oy_sivas` → `g1a` | varsayılan → `g1b`
`g1a` *Sultan Hanı’nın avlusu kar altında ama kapı açık; ilk konuk gün batmadan geldi.*  → `g2`
`g1b` *Han doldu ama kimse neden geldiğini bilmiyor; çay iki kez bitti.*  → `g2`
`g2` *Ankara.*
  ↳ *yönlendirme:* bayrak `flag_oy_ankara` → `g2a` | varsayılan → `g2b`
`g2a` *Ahi loncası tartıyı sabaha kadar dengede tuttu; çırakların elleri titremedi.*  → `g3`
`g2b` *Tartılar bir hafta dengesiz kaldı; çırakların elleri titredi, usta sustu.*  → `g3`
`g3` *Samsun.*
  ↳ *yönlendirme:* bayrak `flag_oy_samsun` → `g3a` | varsayılan → `g3b`
`g3a` *Kayıklar kış fırtınasına yan yana girdi; hiçbiri yalnız dönmedi.*  → `g4`
`g3b` *Bir kayık yalnız çıktı; döndü ama ağın yarısı denizde kaldı.*  → `g4`
`g4` *Mersin.*
  ↳ *yönlendirme:* bayrak `flag_oy_mersin` → `g4a` | varsayılan → `g4b`
`g4a` *Mağaranın kapısına taze kekik bırakılmış; sır, bu kış anlatılan bir sır oldu.*  → `g5`
`g4b` *Mağaranın önünde yılan pulları bir gece boyunca ışıdı; kimse yaklaşmadı.*  → `g5`
`g5` *Efes kıyısı.*
  ↳ *yönlendirme:* bayrak `flag_oy_aydin` → `g5a` | varsayılan → `g5b`
`g5a` *Fener sabaha dek yandı; nöbet çizelgesi herkese açık.*  → `g6`
`g5b` *Fener iki gece sönük kaldı; nöbet çizelgesi boş.*  → `g6`
`g6` *İstanbul.*
  ↳ *yönlendirme:* bayrak `flag_oy_istanbul` → `g6a` | varsayılan → `g6b`
`g6a` *Emine’nin çözgüsüne altı yeni ip eklendi; kilim yarısına geldi.*  → `g7`
`g6b` *Çözgü tezgâhı boş; Emine her sabah ipi yeniden seçiyor.*  → `g7`
`g7` **Hagop:** “Hazır olan da, olmayan da kapıyı çaldı, evlat. Han kapısı ikisine de açık.”  → `z0`

**Sahne 4 — Yeşil iplik**

`z0` *Rüzgâr kâseleri tek tek dolaşıyor: bir…*
  ↳ *yönlendirme:* bayrak `flag_hizir_1` → `zA1` | varsayılan → `zB1`
`zA1` *…iki…*
  ↳ *yönlendirme:* bayrak `flag_hizir_2` → `zA2` | varsayılan → `zB2`
`zB1` *…iki…*
  ↳ *yönlendirme:* bayrak `flag_hizir_2` → `zB2` | varsayılan → `m0`
`zA2` *…üç…*
  ↳ *yönlendirme:* bayrak `flag_hizir_3` → `zA3` | varsayılan → `zB3`
`zB2` *…üç…*
  ↳ *yönlendirme:* bayrak `flag_hizir_3` → `zB3` | varsayılan → `m0`
`zA3` *…dört.*
  ↳ *yönlendirme:* bayrak `flag_hizir_4` → `zAll` | varsayılan → `zYes`
`zB3` *…dört.*
  ↳ *yönlendirme:* bayrak `flag_hizir_4` → `zYes` | varsayılan → `m0`
`zYes` *Kâselerden birinin kenarında yeşil bir iplik duruyor; kimse getirmemiş.*  → `zH`
`zAll` *Kâselerden birinin kenarında yeşil bir iplik; ocağın başında da kimsenin oturmadığı bir yer, minderi hâlâ sıcak.*  → `zH`
`zH` **Hagop:** “Hızır uğramış, evlat. Biz sormadık; üç gün kuralı herkese işler.”  → `m0`

**Sahne 5 — Masallar**

`m0` *Çocuklar ocağın çevresine toplanıyor; Hagop bardağı ortaya koyuyor. Bu gece üç masal var; sonuncusu han masalı.*
  ↳ *yönlendirme:* bayrak `flag_m1_dinledi` → `m1a` | varsayılan → `m1b`
`m1a` **Hagop:** “İlk Söz’ü dinlemiştin, evlat: ilk ahit bir öğün, karşılıklı rıza. İhanet sözü uyutmaz; kefili uyutur. Üç Gün Kanunu onun han hâli.”  → `m2`
`m1b` **Hagop:** “İlk Söz’ü hiç dinlemedin, evlat: ilk ahit bir öğün, karşılıklı rıza. İhanet sözü uyutmaz; kefili uyutur. Sonrası onun hâli.”  → `m2`
`m2` *Defne meddahın masalını anıyor.*
  ↳ *yönlendirme:* bayrak `flag_m2_dinledi` → `m2a` | varsayılan → `m2b`
`m2a` **Defne:** “Efes’te meddahı dinlemiştin: ‘seçilmiştir, lütuftur’. Bu kış çocuklar ‘aç doyana dek’ kısmında soru soruyor.”  → `m3`
`m2b` **Defne:** “Konsey’in masalı hâlâ dolaşıyor: ‘seçilmiştir’. Bu kış çocuklara başka bir masal anlatıyoruz.”  → `m3`
`m3` **Hagop:** “Eskiden bir Sultan yol üstüne bir han yaptırmış, evlat. Kapısına bir levha asmış: ‘İlk üç gün soru yok.’”  → `m3b`
`m3b` **Hagop:** “Konuk kim, ne ister, nereden gelir: üç gün sorulmaz. Çorba, yatak, ateş bedelsiz. Bedel de soru gibi, üçüncü günden sonra gelir.”  → `m3c`
`m3c` **Hagop:** “Biri sormuş: ‘Zarar etmez misiniz?’ Hanın ilk sahibi: ‘Güven bedelsiz bir ödünçle başlar. Tartıya girmeden hiçbir şey tartılmaz.’”  → `m3d`
`m3d` **Hagop:** “Üç gün sonra konuk gider ya da kalır; ama ilk üç gün, ikisi de aynı şeyi bilir: karşısındaki ona güvendi.”  → `m3e`
`m3e` **Defne:** “Yani ‘kimseye güvenme’ yarım cümleymiş. (Gülümsüyor.) Devamı: bedelini bildikten sonra güven.”  → `w0`

**Sahne 6 — Dilek bezi**

`w0` *Avlunun ucundaki dilek ağacında senin bezin hâlâ asılı; Hıdırellez’den kalma, solmuş.*
  ↳ *yönlendirme:* bayrak `flag_dilek_merhamet` → `wm` | bayrak `flag_dilek_hikmet` → `wh` | bayrak `flag_dilek_yigitlik` → `wy` | bayrak `flag_dilek_kurnazlik` → `wk` | varsayılan → `wm`
`wm` *Bezde ‘Kimsenin yükünü yalnız bırakmayan eller’ yazıyor. Altı kefilin avucu aynı gece aynı kâseye uzanmıştı.*  → `w9`
`wh` *Bezde ‘Doğruyu yanlıştan ayıran bir göz’ yazıyor. Bu kış gözü açan şey, bedeli görünür kılmak oldu.*  → `w9`
`wy` *Bezde ‘Kimseye boyun eğmeyen kollar’ yazıyor. Kollar bu kış kimseye boyun eğmedi; yalnız birbirine omuz verdi.*  → `w9`
`wk` *Bezde ‘Hiçbir kapıda tıkanmayan bir akıl’ yazıyor. Yedinci kapı henüz tıkalı değil; ama açık da değil.*  → `w9`
`w9` **Hagop:** “Dilek ağaçta durur, evlat; yürüyen, dilediğin şeyin ardına düşendir. Bez rüzgârda kalsın.”  → `y0`

**Sahne 7 — Çay**

`y0` *Defne ile Murad ocağın iki yanında oturuyor.*
  ↳ *yönlendirme:* bayrak `flag_defne_barisma` → `y1a` | varsayılan → `y1b`
`y1a` **Defne:** “Çorbanı içtim, usta. Bu kez sır yok, tuz var. Zehra uyanınca ilk onu içecek.”  → `y2`
`y1b` *Defne bir adım geride; kâseyi Murad’a uzatmıyor, ama geri de çevirmiyor. Murad kâseyi alıyor, bekliyor.*  → `y2`
`y2` **Hagop:** “Çay soğar…”  → `y3`
`y3` **Murad:** “…söz soğumaz. Biliyorum, Hagop. Üç yıl bir bardak fazla doldurdun; bu kış ben dolduruyorum.”  → `y4`
`y4` *Murad kendi bardağını Hagop’un bardağının yanına koyuyor. İkisi de aynı ocaktan, aynı sıcaklıkta.*  → `y5`
`y5` *Hagop bir şey söylemek istiyor; sonra yalnızca çayı içiyor.*
  ↳ *yönlendirme:* bayrak `flag_son_d` → `yD` | bayrak `flag_son_c2` → `yC2` | bayrak `flag_son_c` → `yC` | bayrak `flag_son_b` → `yB` | bayrak `flag_son_a` → `yA` | varsayılan → `yA`
`yA` **Hagop:** “Altı kapı, altı kefil. Her yıl bir sofra; bu yılın ilki bu han, evlat.”  → `o0`
`yB` **Hagop:** “Rotasyon defterini ocağa asmayacağım, evlat. Ama kapıyı da kapatmayacağım; ikisi bir arada yaşar mı, göreceğiz.”  → `o0`
`yC` **Hagop:** “Yedi gün, evlat. Ocağın yanına yer ayırdım; battaniye kekikli. Uyursan çay beklemez ama bardak hep dolu kalır.”  → `o0`
`yC2` **Hagop:** “İki nöbetçi, iki kış, evlat. İlk bardak Murad’ın, ikincisi senin; çay sırayla soğur.”  → `o0`
`yD` **Hagop:** “Üç gün, evlat. Sorusuz. Bu han senden bedel istemez; yalnız kapıyı açık tutmayı.”  → `o0`

**Sahne 8 — Pusula**

`o0` *Gecenin sonunda pusulayı avucuna alıyorsun. Kapak ısınıyor; kapağa bakışın kim olduğunu ele veriyor.*
  ↳ *yönlendirme:* köken=blacksmithApprentice → `o_d` | köken=youngCaravaneer → `o_k` | köken=travelingHerbalist → `o_s` | varsayılan → `o_d`
`o_d` *Çırağın gözüyle bakarsın: halkalar tavında, kapak sıcak; demir hiç bu kadar sabırlı kenetlenmemişti.*  → `o_dm`
`o_dm` **Murad:** “Tav tuttu. Kapağı sen bastırdın; ben yalnız örsü tuttum.”  → `p1`
`o_k` *Yolcunun gözüyle bakarsın: iğne bir yöne değil, uzun bir yola bakıyor; yolun sonu henüz haritada yok.*  → `o_kh`
`o_kh` **Hagop:** “Yol, ucu açık bir iptir, evlat; tutarsan seni götürür, bırakırsan sana kalır.”  → `p1`
`o_s` *Otçunun burnuyla bakarsın: kapaktan kekik buharı, altında ilk kez taze bir ot kokusu yükseliyor.*  → `o_sd`
`o_sd` **Defne:** “Yedinci Kapı’nın kokusu bu olmalı. Ben bir saksı ayırdım; ne çıkarsa çıksın, ilk dalı sana.”  → `p1`
`p1` *Kapakta kekik buharıyla yazılı: ‘Kimseye güvenme — bedelini bilmeden.’ Bu gece cümle yarım okunmuyor: ‘…bildikten sonra güven.’*  → `p2`
`p2` *İğne Sivas’ı bırakıyor; haritada olmayan bir yöne dönüyor. Yedinci yuvadaki kırmızı nokta, artık bir ucun değil, bir davetin işareti.*  → `p3`
`p3` **Hagop:** “Kapı açık, evlat. Gelen çay içer; giden, kapıyı açık bırakır. Üç gün sonra konuşuruz.”  
  ↳ *etki:* **Perde biter** `sp_63_uc_gun_epilog`

