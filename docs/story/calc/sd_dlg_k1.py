# -*- coding: utf-8 -*-
"""KISIM 1 · ZEMHERİ (Sivas) — ana hikâye diyalogları P04–P07 (P01–P03 dikey dilimdedir: sd_dialogue.py).
Kurallar: kitap §17; her satır ≤ 140, her seçenek ≤ 90 karakter; anlatıcı ikinci tekil şahıs, şimdiki zaman, ad/cinsiyet belirtmez.
Her uç düğüm kendi Perde’sini bitirir (done) ya da kapı eksikse bekletir (bekle)."""
from sd_dlg_lib import *  # noqa: F401,F403

DUR = "npc_sivas_dursun"
HAG = "npc_hanci_hagop"
DEF = "npc_defne"
MAH = "npc_mahmut"
HAT = "npc_hatice"
MUR = "npc_murad"

# =====================================================================================================
# PERDE 4 — Anahtarı Kendin Döv (Dursun; zanaat sınavı; kapı: demircilik ≥ 8 + 2 demir külçe)
# =====================================================================================================
d = new("dlg_sp04_anahtari_kendin_dov", "sp04", DUR, "sp_04_anahtari_kendin_dov", "Anahtarı Kendin Döv", "node_sivas", "n01",
        "Zanaat sınavı: demircilik ≥ 8 ve 2 demir külçe (tüketilir); eksikse bekletir. Kalite = kilidin sessizliği; taklit tohumu (fs_dursun_taklit); düğün böreği teklifi.")
N(d, "n01", NAR, "Demirciler Sokağı’nın dibinde tek ocak sabahtan beri yanıyor. Çekiç üç kez iner, bir kez bekler; sonra yine üç.",
  eff=[cue("ocak_ritmi")], then="n02", scene=("1", "Dursun’un ocağı"))
N(d, "n02", NAR, "Duvarda içinde ince bir çan teli olan deneme kilidi asılı. Dursun çekici bırakır, elini örse koyar; konuşmadan önce örsü dinler.", then="n03")
N(d, "n03", DUR, "Örs yalan söylemez. Dövenin eli söyler. Senin elin ne diyecek?",
  ch=[C("Defne gönderdi. Bir anahtar dövmem gerek, Usta.", "n04a", tone="hikmet"),
      C("Anahtarı dövmeye geldim. Örsü göster; gerisi bende.", "n04b", tone="yigitlik"),
      C("Önce biraz ısınayım. Ocağın sıcağı iyi geldi.", "n04c", tone="merhamet")])
N(d, "n04a", DUR, "Defne kekik gönderir; insan göndermez. Demek iş kekikten büyük. Tak.", then="n05")
N(d, "n04b", DUR, "Gerisi sende demek. Gerisi çoğu zaman kül çıkar. Tak.", then="n05")
N(d, "n04c", DUR, "Isın. Ocak kimseyi geri çevirmez; yalnız yalan söyleyeni sevmez.", then="n05")
N(d, "n05", DUR, "Kural bir: yardım etmem, gösteririm. Kural iki: yanlışını saklama; örs saklamaz.", then="n06")
N(d, "n06", NAR, "Dursun iki demir parçasını ocağa sürer. Körük soluyor; demir kızıldan sarıya, sarıdan beyaza yakın bir renge geçiyor.",
  then="n07", scene=("2", "Anahtarın dövülmesi"))
N(d, "n07", DUR, "Sarı değil, beyaz değil: ikisinin arası. Kıvılcım yağmur gibi atarsa vakit geçmiştir.", then="n08")
N(d, "n08", NAR, "Tak. Tak. Tak. İki parça tek parça olur; arada ne dikiş kalır ne iz.", eff=[cue("sicak_lehim")], then="n09")
N(d, "n09", DUR, "Sıcak lehim bu. Soru?",
  ch=[C("Dikiş görünmüyor. Tuttuğunu nereden bilirim?", "n10a", tone="hikmet", once=True),
      C("Bir anahtardan bir tane daha çıkar mı?", "n10b", tone="hikmet", once=True),
      C("Murad Usta’yı tanır mıydın?", "n10c", tone="merhamet", once=True),
      C("Yeter. Külçeler hazır; ben döveceğim.", "n11", tone="yigitlik")])
N(d, "n10a", DUR, "Kilit söyler. İyi anahtar kilidi konuşturmaz; kötüsü çan çaldırır.", then="n09")
N(d, "n10b", DUR, "Çıkar. Kalıp alırsın, aynısını dökersin.", then="n10b2")
N(d, "n10b2", NAR, "Elini örse koyar. Bir süre konuşmaz; çekicin sapındaki silik damgayı baş parmağıyla örter.", then="n10b3")
N(d, "n10b3", DUR, "Dövdüğüm yalan söylemez, çırak. Döktüğüm söyler. Örs bunu bilir.", then="n09")
N(d, "n10c", DUR, "Tanırdım. Dövdüğünü söylemezdi, söylediğini dövmezdi. Tak.", then="n09")
N(d, "n11", DUR, "İki külçe. Bir ocak. Sekizinci basamakta bir el. Hangisi eksikse ocak boşa yanar.",
  ch=[C("Hazırım. (2 demir külçe; demircilik 8)", "n12", cond=AND(c_item("item_demir_kulce", 2), c_skill("smithing", 8)),
        lock="[2 demir külçe ve demircilik 8 gerekir]"),
      C("Önce külçe ve el hazırlayayım.", "n11x")])
N(d, "n11x", DUR, "Külçe Sivas’ta bol; el ocak başında olgunlaşır. Hazır olunca gel. Ocak beklemeyi bilir.", eff=[bekle()])
N(d, "n12", NAR, "İki külçeyi ocağa verirsin. Körüğü Dursun çekmez; yalnız yanında durur ve izler.", eff=[take("item_demir_kulce", 2), cue("ocak_kor")], then="n13")
N(d, "n13", DUR, "Rengi bekle.",
  ch=[C("Rengi bekliyorum.", "n14a", tone="hikmet"),
      C("Vakit kaybı. Körüğü zorlarım.", "n14b", tone="yigitlik")])
N(d, "n14a", NAR, "Demir, sarıdan beyaza bir soluk kala bakışını tutar gibi parlar. Çekici o an indirirsin.", eff=[trait("hikmet", 3)], then="n15")
N(d, "n14b", NAR, "Körüğü zorlarsın; kıvılcım yağmur gibi fışkırır, demir köpürür. Dursun yüzünü bile çevirmez.", then="n14b2")
N(d, "n14b2", DUR, "Yanlış. Saklama; örs saklamaz. Yeniden.", then="n14b3")
N(d, "n14b3", NAR, "Yeniden ısıtırsın. Bu kez rengi beklersin; demir sarıdan beyaza bir soluk kala parlar.", eff=[trait("yigitlik", 3)], then="n15")
N(d, "n15", NAR, "Çekiç üç kez iner, bir kez bekler. Dursun’un ritmi elinde kendiliğinden bulunur; iki parça tek parça olur.", then="n16")
N(d, "n16", NAR, "Dişleri törpülersin. Dursun tek söz etmeden deneme kilidini önüne çeker.", then="n17")
N(d, "n17", NAR, "Anahtarı çevirirsin. Kilit sessiz döner; içindeki çan teli bir kez bile titremez.",
  eff=[cue("kilit_sessiz"), give("item_kapi_anahtari_demir", 1), flag("flag_anahtar_hazir")], then="n18")
N(d, "n18", DUR, "Sessiz. Tak. Anahtarı bu sefer sen döndün; kapıyı da sen açacaksın.", then="n19")
N(d, "n19", DUR, "Ocak sıcakken kırk nal çivisi çek. Han için sipariş; hakkı yetmiş akçe.", then="n20")
N(d, "n20", NAR, "Çivileri çekersin. Dursun saymaz; ocak sayar. Yetmiş akçe avucuna düşer, üstünde kömür tozu.", eff=[gold(70)], then="n21")
N(d, "n21", NAR, "Ocağın öte yanında kesilmiş bir gelinlik kumaşı, dizilmiş yeni bakır tepsiler var. Düğün telaşı kapıdan içeri sızmış.",
  then="n22", scene=("3", "Düğün hazırlığı"))
N(d, "n22", DUR, "Kızım Nazlı’nın düğünü ocakla aynı aya düştü. Ocağı bırakamam; düğünü de. Tak.", then="n23")
N(d, "n23", DUR, "Börek isterim: iki tane, sıcak, Sivas usulü. Düğün sofrası eksik kalmasın.",
  ch=[C("Getiririm Usta. (Görev: 2 sıcak Sivas böreği)", "n24a", tone="merhamet", eff=[startq("sq_dugun_hazirligi")]),
      C("Börek ucuz değil. Karşılığında ne var?", "n24b", tone="kurnazlik"),
      C("Şimdi değil, Usta.", "n24c", eff=[pendq("sq_dugun_hazirligi")])])
N(d, "n24a", DUR, "Fırından kapıya, sıcak sıcak. Soğuk börek düğün bozar.", then="n25")
N(d, "n24b", DUR, "Düğün sofrasında başköşe. Gerisini örs tartar; eksik tartmaz.", then="n24b2")
N(d, "n24b2", DUR, "Getirir misin?",
  ch=[C("Getiririm. (Görev: 2 sıcak Sivas böreği)", "n24a", eff=[startq("sq_dugun_hazirligi")]),
      C("Düşüneyim.", "n24c", eff=[pendq("sq_dugun_hazirligi")])])
N(d, "n24c", DUR, "Düğün bekler, börek beklemez. Ne zaman gelirsen kapı açık. Tak.", then="n25")
N(d, "n25", DUR, "Anahtar birinci çekiç. İkincisini sandığın başında konuşuruz; sandığa birlikte gideceğiz.", eff=[startq("q_ustalik_demir")], then="n26")
N(d, "n26", NAR, "Anahtar heybende; sıcaklığı hâlâ avucunda. Dışarıda Sivas’ın kar kokusu, içeride demir. Galeri artık seni çağırıyor.",
  eff=[done("sp_04_anahtari_kendin_dov")])

# =====================================================================================================
# PERDE 5 — Bozkır Kurdu ve Demir Sandık (Karar D03 d_kurt; kapı: 6 demir cevheri + anahtar)
# =====================================================================================================
d = new("dlg_sp05_demir_sandik", "sp05", DUR, "sp_05_demir_sandik", "Bozkır Kurdu ve Demir Sandık", "node_gokcepinar", "n01",
        "Karar D03 (börek / dövüş / kekik kokusu); 6 demir cevheri kılıca dönüşür, anahtar tüketilir; Parça I uykuda; kanca: Hagop’un avucu kadar oyuk.")
N(d, "n01", NAR, "Gökçepınar’ın eski galerisi kar altında. Girişteki çam gövdesinde taze pençe izi var: üç çizgi, ortadaki derin.",
  route=[dict(cond=c_flag("flag_anahtar_hazir"), next="n02"), dict(cond=None, next="n01x")], eff=[cue("pence_izi")], scene=("1", "Galeri girişi"))
N(d, "n01x", DEF, "Anahtarsız sandığa varmak sandığa küsmektir. Dursun Usta’nın örsüne dön; kekik de seni orada bekler.", eff=[bekle()])
N(d, "n02", NAR, "Defne bir demet kekiği parmaklarının arasında ezer. Dursun omzundaki körüğü karın üstüne indirir; ikisi de izden gözünü ayırmaz.", then="n03")
N(d, "n03", DUR, "Kurt pençesi, ama fazla düzgün. Kurt böyle çizmez; biri çizmiş. Tak.", then="n04")
N(d, "n04", DEF, "Bozkır Kurtları’nın işareti. Geçeni saymak için bırakırlar. Bu yamaçta herkes sayılır.",
  ch=[C("Sayılmak istemem. Kim bu Kurtlar?", "n05a", tone="hikmet", once=True),
      C("Sayılırsak sayılalım; sandık bizim.", "n05b", tone="yigitlik"),
      C("Önce şu körüğü kuralım; eller üşüyor.", "n06", tone="merhamet")])
N(d, "n05a", DEF, "Kim olduklarını bilmem. Kekiğe saygı duyduklarını bilirim. Ötesini dağ söylesin.", then="n04")
N(d, "n05b", DUR, "Sandık kimsenin değil. Anahtar senin; örs bunu bilir.", then="n06")
N(d, "n06", DUR, "Sandık demir, kurt demirden korkmaz; kılıçtan korkar. Altı cevher getirdin mi?",
  ch=[C("Getirdim. (6 demir cevheri)", "n07", cond=c_item("item_demir_cevheri", 6), lock="[6 demir cevheri gerekir]"),
      C("Henüz değil.", "n06x")])
N(d, "n06x", DUR, "Cevher Sivas’ta bol. Altısını getir; kılıcı yolda dökeriz. Sandık beklemeyi bilir.", eff=[bekle()])
N(d, "n07", NAR, "Altı cevheri körüğün kıvına dökersin. Dursun çekici alır; Defne kar üstüne kekik serer. Güneş bir karış yürür.",
  eff=[take("item_demir_cevheri", 6), cue("korek_dokum")], then="n08")
N(d, "n08", DUR, "Kılıç senin. Kullanmazsan kınında paslanmaz. Tak.", eff=[give("item_demir_kilic", 1)], then="n09")
N(d, "n09", NAR, "İki fener galeriye girer. Dursun körüğün başında kalır, Defne kekik torbasının yanında; son yirmi adımı yalnız yürürsün.",
  then="n10")
N(d, "n10", NAR, "Üçüncü kirişin altında demir sandık duruyor. Üstünde bozkır kurdu: kış tüyü, bakır gözler, kıpırdamayan kuyruk.",
  then="n11", scene=("2", "Kurt karşılaşması"))
N(d, "n11", NAR, "Kurt hırlamaz. Başını sandığa dayamış, yalnız burnu havada; seni ölçüyor. Aranızda üç adım var.", then="n12")
N(d, "n12", NAR, "Elin heybene mi, kabzaya mı, kapağa mı gidiyor?",
  ch=[C("Sıcak böreği kurda uzat. (1 sıcak Sivas böreği)", "n13a", tone="merhamet", cond=c_item("item_sivas_boregi", 1),
        lock="[1 sıcak Sivas böreği gerekir]", eff=[take("item_sivas_boregi", 1), flag("flag_kurt_borek"), trait("merhamet", 8)]),
      C("Kılıcı çek; kurdu sandığın başından kaldır.", "n13b", tone="yigitlik",
        eff=[flag("flag_kurt_dovus"), trait("yigitlik", 8), cue("kurt_dovus")]),
      C("Pusula kapağını kurda göster.", "n13c", tone="hikmet", cond=c_clue("clue_kekik_murekkep"),
        lock="[Kekik mürekkebini okumuş olmak gerekir]", eff=[flag("flag_kurt_koku"), trait("hikmet", 8)])])
N(d, "n13a", NAR, "Böreği avucunda açıp uzatırsın. Kurt önce kokuyu tartar, sonra böreği, sonra seni; ağzının kenarıyla usulca alır.", then="n13a2")
N(d, "n13a2", NAR, "Heybedeki kapak kıpırdar; kurt burnunu oraya çevirir, uzun uzun koklar. Kekik. Kuyruğu bir kez yere değer.", then="n13a3")
N(d, "n13a3", NAR, "Kurt sandıktan iner, galerinin girişine yatar. Nöbeti bırakmış değil; yalnız yerini değiştirmiş.", eff=[clue("clue_kurt_koku")], then="n14")
N(d, "n13b", NAR, "Kılıcı çekersin. Kurt hırlamadan sıçrar; ilk darbede yalnız gölgesini bulursun. Galeri tonozu iki ses arasında inler.", then="n13b2")
N(d, "n13b2", NAR, "İkinci darbe işini görür. Kurt sandığın dibine çöker; son nefesini heybendeki kapağa doğru verir.", then="n13b3")
N(d, "n13b3", DEF, "Hırlamadı. Hırlayan kurt tehdit eder; susan kurt bekler. Bu, sana değil, heybendeki kapağa bakıyordu.", then="n13b4")
N(d, "n13b4", NAR, "Tüyünde kekik kokusu var. Yalnız şimdi, ölmüş bir hayvanın yanında fark edersin. Dursun hiçbir şey demez.",
  eff=[clue("clue_kurt_koku")], then="n14")
N(d, "n13c", NAR, "Pirinç kapağı fenerin ışığına tutarsın. Kekik mürekkebinin kokusu galeriye yayılır; kurdun kulakları ileri döner.", then="n13c2")
N(d, "n13c2", NAR, "Kurt sandıktan iner. Burnunu kapağa bir kez, uzun uzun dayar; sonra yan çekilir, yol verir. Kuyruğu yere sessizce değer.", then="n13c3")
N(d, "n13c3", DEF, "Kurt kekiği tanıdı. Kekiğin kimin elinden çıktığını da tanır; ben yalnız bunu bilirim.",
  eff=[clue("clue_kurt_koku")], then="n14")
N(d, "n14", NAR, "Dursun ve Defne fenerlerle yanına gelir. Dursun sandığın pasına elini koyar, sonra çekilir.", then="n15", scene=("3", "Demir sandık"))
N(d, "n15", DUR, "Anahtar senin. Yalan söyleyen kilit tutmaz; kilit sessiz dönerse anahtar doğrudur.", then="n16")
N(d, "n16", NAR, "Anahtarı sokarsın. Kilit sessiz döner; pas kırılmaz, demir ses vermez. Anahtar avucunda bir kez soğur.",
  eff=[take("item_kapi_anahtari_demir", 1), cue("kilit_sessiz")], then="n17")
N(d, "n17", DUR, "Sessiz. Tak.", then="n18")
N(d, "n18", NAR, "Kapak kalkar. İçinde yağlı bezle sarılı bir taş, kekik yeşili mumla mühürlü bir ferman tomarı, bir kese ve bir bez parçası var.", then="n19")
N(d, "n19", NAR, "Bezin üstünde Murad’ın tek satırı: ‘Fermanı sakla. İkinci mektup Hagop’tadır; ocak gecesi verir.’ Keseden yüz altmış beş akçe çıkar.",
  eff=[gold(165)], then="n20")
N(d, "n20", NAR, "Parça avucuna sığar: gri bir taş, bir kenarı kırık. Soğuk; ağırlığı taşın ağırlığı değil, bir sözün ağırlığı gibi.",
  eff=[give("item_parca_soz", 1), cue("parca_uykuda")], then="n21")
N(d, "n21", DEF, "Uyuyor. Kök gibi: kışın ölü görünür, içi yaşar. Ama bahar bir elden gelir.", then="n22")
N(d, "n22", NAR, "Taşın yüzünde yaşam çizgisine kadar işlenmiş bir avuç oyuğu var. Ölçüsü, tezgâhta bardağı çeviren o geniş, nasırlı avucun ölçüsü: Hagop’un.",
  then="n23")
N(d, "n23", DUR, "Menteşe çürük. Onu yenilemek sekizin üstü iş; elin yükselince gelirsin. Örs bekler.", then="n24")
N(d, "n24", DEF, "Soru biriktirmişsin; görüyorum. Birini sor. Ötekini sonraya bırak.",
  ch=[C("Kurt kekiği nereden tanıyor?", "n25a", tone="hikmet", once=True),
      C("Dursun Usta, kurdu görünce korktun mu?", "n25b", tone="merhamet", once=True),
      C("Fermanı kim okuyabilir, Defne?", "n25c", tone="kurnazlik", once=True),
      C("Hagop’a dönelim.", "n26")])
N(d, "n25a", DEF, "Kekik dağda herkesin. Kimin elinden çıktığını bilen bilir; ben yarısını bilirim.", then="n24")
N(d, "n25b", DUR, "Korkarım. Kurt da korkar. Örs ikimizi de bilir.", then="n24")
N(d, "n25c", DEF, "Mühür Ahilerin; mum kekikten. Ankara’da okunur, Sivas’ta saklanır.", then="n24")
N(d, "n26", NAR, "Galeriden çıkarken kar dinmiş. Haritada Divriği ve Kangal Hanı yolları kardan açılır; pusula bir an Sultan Hanı’na dönüp sabitlenir.",
  eff=[unlock("node_divrigi"), unlock("node_kangal_hani"), done("sp_05_demir_sandik")])

# =====================================================================================================
# PERDE 6 — Kapı Taşı (Hagop; Mahmut–Hatice tanıklığı; altı kapı sözü yarım; Çatlak Mühür Yüzüğü)
# =====================================================================================================
d = new("dlg_sp06_kapi_tasi", "sp06", HAG, "sp_06_kapi_tasi", "Kapı Taşı", "node_sultan_hani", "n01",
        "Tanık kipi: Mahmut’un suskunluğu usulden vicdana ilk kayma; ‘kapı’ sözcüğü ilk kez açıkça; altı kapı sözü yarım; Çatlak Mühür Yüzüğü (ALTIN KERVAN); kanca: ‘önce bana inan’.")
N(d, "n01", NAR, "Gece yarısı Sultan Hanı’nın zemini içeriden vuruluyor: kazma, bir sessizlik, yine kazma. Ocak közde; semaverdeki çay unutulmuş.",
  eff=[cue("kazi_sesi")], then="n02", scene=("1", "Mahzende kazı"))
N(d, "n02", NAR, "Heybedeki Parça bir an ısınır gibi olur, sonra vazgeçer. Ağırlığı yer değiştirmiş; seni mahzene doğru çekiyor.", then="n03")
N(d, "n03", HAG, "Çay soğuyor, evlat. Aşağıda Heyet kazıyor, yukarıda ben bardak siliyorum. İkimiz de birinin sabrının bitmesini bekliyoruz.",
  ch=[C("Ne arıyorlar, Hagop Usta?", "n04a", tone="hikmet"),
      C("Kazmaya izin veren sen miydin?", "n04b", tone="kurnazlik"),
      C("Elin titriyor. Bardakları ben silerim.", "n04c", tone="merhamet")])
N(d, "n04a", HAG, "Ne aradıklarını sorma. Neyi bulamamalarını iste. Ben ikincisini üç yıldır yapıyorum.", then="n05")
N(d, "n04b", HAG, "Heyet izin istemez, bildirir. Ben de çay doldurdum; bedeli bu. Bedelsiz kapı yoktur.", then="n05")
N(d, "n04c", HAG, "Titremiyor, bekliyor. Titreyen el bardak düşürür; bekleyen el düşürmez. Ver şu bezi.", eff=[rel(HAG, 2)], then="n05")
N(d, "n05", HAG, "Terleyen işçi soru sormaz. Şu tepsiyi aşağı götür; hakkını da yazarım.", then="n06")
N(d, "n06", NAR, "Çay tepsisiyle üst mahzene inersin. Fener ışığında iki işçi toprak taşıyor; kırmızı mumun yanında Mahmut defterine eğilmiş.",
  then="n07")
N(d, "n07", MAH, "Yolcu. Gecenin bu saatinde mahzende ne arıyorsunuz? Usulen soruyorum, yalnızca usulen.",
  ch=[C("Çay getirdim. Siz neyin sondajını yapıyorsunuz?", "n08a", tone="hikmet"),
      C("Çay getirdim. Kazı izni kimin imzasını taşıyor?", "n08b", tone="kurnazlik"),
      C("Çay getirdim; gece uzun, eliniz üşümüştür.", "n08c", tone="merhamet")])
N(d, "n08a", MAH, "Zemin çökmesi ihbarı. İhbar eden adına saklıdır; usulen.", then="n09")
N(d, "n08b", MAH, "İmza kırmızı mühürlüdür. Kimin elinden çıktığını okuyan bilir; ben yalnızca okurum.", then="n09")
N(d, "n08c", MAH, "Teşekkür ederim. Çay kayda geçmez, usulen; ama sıcaktır.", eff=[rel(MAH, 2)], then="n09")
N(d, "n09", NAR, "Mahmut kırmızı mumun kokusundan hoşlanmaz gibi burnunu çeker; yine de gözünü ondan ayırmaz. Tepsiyi bırakıp merdivene dönersin.",
  then="n10")
N(d, "n10", NAR, "Üstte Hagop merdivenin başında bekliyor. Parmağını dudağına götürür, ocağın yan taşını bir pervaz gibi kaldırır.",
  then="n11", scene=("2", "Kapı Taşı"))
N(d, "n11", NAR, "Dar bir merdiven aşağı iner. Kazma sesi tavandan toz gibi dökülür; ocağın sıcağı üstünüzde, bir kalp gibi atar.", then="n12")
N(d, "n12", NAR, "Kapı Taşı ocağın tam altında: kara, düz, insan boyu. Yüzünde altı çentik, hepsi aynı hizada.", then="n12b")
N(d, "n12b", NAR, "Ortada yarım bırakılmış bir yuva var; içinde süt rengi, soluk bir film. Parçanın kırık kenarının ters kalıbı gibi.", then="n13")
N(d, "n13", HAG, "Üç yıldır bu taşa bakıyorum, evlat. Adını yüksek sesle hiç söylemedim. Kapı. İşte, söyledim.", then="n14")
N(d, "n14", NAR, "Heybedeki Parça kırık kenarıyla yuvaya yönelir gibi titrer. Dokunmazsın; Hagop da dokunmaz.", then="n15")
N(d, "n15", HAG, "Altı kapı var. Altısının da eşiği bir taşa, bir sandığa, bir kilide dayanır. Ben yalnız birinin eşiğini bekliyorum.", then="n16")
N(d, "n16", HAG, "Yuvanın bir aynası da yukarıda, ocağın dibinde. Han bu taşın üstüne kuruldu; taş çıkarsa ocak çöker, kapı açılır.",
  ch=[C("Kapı açılırsa ne olur?", "n17a", tone="hikmet", once=True),
      C("Heyet neden bu taşı istiyor?", "n17b", tone="kurnazlik", once=True),
      C("Sözünü söyle, Hagop Usta. Eskiler kapıları nasıl sayardı?", "n18")])
N(d, "n17a", HAG, "Bilmem, evlat; bilen kimse dönmedi. Ama bir kapı açılırsa öbürleri de çağırılır.", then="n16")
N(d, "n17b", HAG, "Heyet emir okur, emri yazan taşı ister. Yazanın adını yüksek sesle söylemem.", then="n16")
N(d, "n18", HAG, "Eskiler sayardı: ‘Söz verdim; sözümün ağırlığı omzumda. Emeğimi koydum; elimin işi tanığımdır.’", then="n19")
N(d, "n19", HAG, "‘Kimse zorlamadı; dilediğim için dedim.’ Gerisini… saymam. Çay bardağını bir daha çevirir.", eff=[clue("clue_alti_kapi_sozu")], then="n20")
N(d, "n20", NAR, "Hagop çay bardağını çevirir; cevabı geciktirir. Yalan söylemez, sadece geciktirir.",
  ch=[C("Hatırlamıyor musun, söylemiyor musun?", "n21a", tone="hikmet"),
      C("Şimdilik bu kadar yeter, Hagop Usta.", "n21b", tone="merhamet"),
      C("Gerisini söylemezsen başkasından öğrenirim.", "n21c", tone="kurnazlik")])
N(d, "n21a", HAG, "Söylemiyorum. Bedeli ağır; payı senin değil, benim.", then="n22")
N(d, "n21b", HAG, "Sağ ol, evlat. Sabır bedava gelmiyor ama senden alırım.", eff=[rel(HAG, 3)], then="n22")
N(d, "n21c", HAG, "Öğrenirsin; yalnız başkasından öğrenmek ucuza gelir, ucuz bilgi pahalıya patlar.", then="n22")
N(d, "n22", NAR, "Yukarı çıkarsınız; kazma sesi kesilmiş. Son kova boşaltılır, toprağın içinden bakır bir halka yuvarlanıp ayağının dibinde durur.",
  then="n23", scene=("3", "Çatlak yüzük ve Sedef"))
N(d, "n23", NAR, "Eğilip alırsın: çatlak bir mühür yüzüğü. İç yüzünde silik harfler: ALTIN KERVAN. Hagop adı duyunca elindeki bardak bir an durur.",
  then="n23b")
N(d, "n23b", NAR, "Kimse bir şey sormaz. Hagop da söylemez; yalnız çayı çevirir.", then="n24")
N(d, "n24", MAH, "Yolcu, elinizdeki eşya usulen kayıt altına alınır. Yüzüğü bana veriniz.",
  ch=[C("Kayıtta olmayan şey usulen yoktur, efendi. Yüzük benim.", "n25a", tone="kurnazlik"),
      C("Tutanağa ‘han mahzeninden’ yazın; sahibine ulaştıracağım.", "n25b", tone="hikmet"),
      C("Önce şu kadına bakın efendi; yüzük bekler.", "n25c", tone="merhamet")])
N(d, "n25a", MAH, "…Kendi kuralımı bana karşı kullandınız. Kayıtta yok; usulen yok. Alınız, yolcu.", eff=[give("item_catlak_muhur_yuzugu", 1)], then="n26")
N(d, "n25b", MAH, "Usulen yazılır: ‘bulundu, teslim edildi’. İmza şurada. Yarın sabah defterime işlenir.", eff=[give("item_catlak_muhur_yuzugu", 1)], then="n26")
N(d, "n25c", MAH, "Hangi kadın? …Ha, evet. Yüzüğü alın, yolcu; usulen sonra yazarız.", eff=[give("item_catlak_muhur_yuzugu", 1)], then="n26")
N(d, "n26", NAR, "Ocağın başında yün şalına sarınmış bir kadın oturuyor. Mahmut’a bakıyor; konuşmuyor. Beklemesi, konuşmasından yüksek sesli.",
  then="n27")
N(d, "n27", HAT, "Sedef bu sabah da uyuyordu. Ben gene şalımı kalınlaştırdım.", then="n28")
N(d, "n28", MAH, "Hanımefendi… usulen… aile kefilliği kayıtlarda… kayıtta…", then="n29")
N(d, "n29", NAR, "Mahmut’un ağzı açık kalır. Kırmızı muma bakar; mum ona bir şey söylemez. Defterini kapatır.", then="n30")
N(d, "n30", MAH, "Bu benim kararım değil. Yarın… usulen bakılır. Kış sert, hanımefendi. Ocağa yakın oturun.",
  ch=[C("Efendi, yarın bakılacağını tutanağa yazar mısınız?", "n31a", tone="kurnazlik"),
      C("Hatice’ye ocaktan sıcak çorba ver.", "n31b", tone="merhamet"),
      C("Hatice, yarın Şifaiye’ye gelirim; bana kızını anlat.", "n31c", tone="hikmet")])
N(d, "n31a", MAH, "…Yazarım. Usulen. Tarih, saat, ad. Hanımefendi tanıktır.", then="n32")
N(d, "n31b", HAT, "Bedelini söyle. Bedelsiz çorba içmem; kızım ‘ücretsiz’ diye bir kapıdan girdi.", eff=[rel(HAT, 3)], then="n32")
N(d, "n31c", HAT, "Gel. Sedef sarı çiçeği sever; bir tane getir. Bedeli bu.", eff=[rel(HAT, 3)], then="n32")
N(d, "n32", NAR, "Mahmut mumunu alıp çıkar. Ocağın başında Defne, Hatice’nin soğuk ellerini avuçlarına almış; kekik ezen parmakları bu kez boş.",
  then="n33")
N(d, "n33", DEF, "Sedef’in avucunda bir iz var. Süt rengi, mum gibi; yaşam çizgisinin tam üstünde. Başka uyuyanlarda da aynısı.", then="n34")
N(d, "n34", NAR, "Aşağıdaki taşın yuvasındaki beyaz film gözünün önüne gelir: aynı renk, avucun aynı yeri.",
  eff=[clue("clue_ak_damga_sedef")], then="n35")
N(d, "n35", DEF, "Yarın Şifaiye bahçesine gel. Kapıdaki bir kadına götürülecek bir şey var; kekik de var.", then="n36")
N(d, "n36", HAG, "Parçayı bana getir, evlat. Ocak gecesi, yılın en uzun gecesi. Ama önce bana inan.",
  ch=[C("Sana inanıyorum, Hagop Usta.", "n37a", tone="merhamet"),
      C("Neye inanmam gerek? Yarım bıraktığın söze mi?", "n37b", tone="hikmet"),
      C("İnanmak bedava değil. Karşılığı?", "n37c", tone="kurnazlik")])
N(d, "n37a", HAG, "Fazla inanma; az tut. Çok inanan çok kırılır.", eff=[rel(HAG, 3)], then="n38")
N(d, "n37b", HAG, "Yarım söze değil. Kalanını söylemeye bir gün hakkım olacak; o gün sorarsın.", then="n38")
N(d, "n37c", HAG, "Bedelini söyleyeyim: iki gün, bir söz, bir de kapının açık kalması. Fazlası yok.", then="n38")
N(d, "n38", NAR, "Han uykuya yatar. Gece boyunca tepsiyi taşıyan sendin; Hagop yetmiş akçeyi masaya bırakır, defterine yazmadan.",
  eff=[gold(70)], then="n39")
N(d, "n39", NAR, "Ocağın altında, taşın yuvasında, soluk film bir kez parlar ve söner. Yukarıda kimse duymaz.",
  eff=[cue("film_isik"), done("sp_06_kapi_tasi")])

# =====================================================================================================
# PERDE 7 — Han Gecesi: İlk Söz (Kısım 1’in kapanışı; M1; üçlü kefalet sözü; L2)
# =====================================================================================================
d = new("dlg_sp07_ilk_soz", "sp07", HAG, "sp_07_ilk_soz", "Han Gecesi: İlk Söz", "node_sultan_hani", "n01",
        "Topluluk kipi: Ocak Gecesi; M1 (Şahmeran–Camsab); kefalet töreni (rıza, bedel görünürlüğü, kefilin üstlenmesi); ilk halka; mektup L2; Kısım 1 sonu.")
N(d, "n01", NAR, "Yılın en uzun gecesi. Sultan Hanı’nın ocağına kimse yalnız odun atmaz; herkes bir kütük getirir. Sen ıhlamur kökü yongası bırakırsın.",
  eff=[cue("ocak_gecesi")], then="n02", scene=("1", "Ocak Gecesi"))
N(d, "n02", NAR, "Dursun bir avuç demir tufalı, Defne bir demet kekik atar. Ateş, her armağanda bir tık yükselir.", then="n03")
N(d, "n03", NAR, "Han dolu: kemençeci, iki çoban kardeş, Sivas’tan inen bir kilimci, Hagop’un sırtı dönükken saydığı on bir kâse.", then="n03b")
N(d, "n03b", NAR, "Mahmut’un adamları bu gece mahzene inemez: han geleneği der ki ocak gecesinde ocağa dokunan, hana dokunmuş sayılır.", then="n04")
N(d, "n04", HAG, "Bu gece soru yok evlat; hikâye var. Ocak gecesi kuralı: önce hikâye, sonra hesap.", then="n05")
N(d, "n05", HAG, "Evvel zaman içinde, kalbur saman içinde, develer tellal, pireler berber iken… Yol ilk açıldığında han yoktu; yalnız bir kuyu vardı.", then="n06")
N(d, "n06", HAG, "Kuyunun dibinde Pullu Hanım yaşardı: yarı kadın, yarı yılan, bütün sözlerin anası. Bir gezgin düştü kuyuya: Camsab.", then="n07")
N(d, "n07", HAG, "‘Yol ver,’ dedi gezgin. Hanım dedi ki: ‘Veririm; yerimi kimseye söylemeyeceksin.’ Camsab: ‘Söz.’ Hanım bir somunu ikiye böldü.", then="n08")
N(d, "n08", HAG, "‘İkimiz de yedik, ikimiz de bağlıyız.’ Camsab’ın bir çoban dostu vardı, adı Kor. ‘Camsab sözünü tutar; ben kefilim,’ dedi.", then="n09")
N(d, "n09", HAG, "Avucunu kuyunun taşına bastı. Yıllar geçti. Vezir hastalandı; derdine ‘Pullu Hanım’ın eti’ deva dendi. Camsab sıkıştırıldı; yeri söyledi.", then="n10")
N(d, "n10", HAG, "Hanım sözü değil kefili cezalandırdı. Kor uyudu; bugüne dek uyuyor. Camsab utancından bir daha dönmedi.", then="n11")
N(d, "n11", HAG, "O günden beri hanlarda ilk üç gün soru sorulmaz: Camsab dönsün, Kor uyansın diye her konuk kefilsiz karşılanır.", then="n12")
N(d, "n12", HAG, "Eskiler bu yüzden kefil olmadan önce bedelini sorar. Sözü bozan yürür gider; sözün ağırlığını omuzlayan yatar.", then="n13")
N(d, "n13", NAR, "Ocağın dibinde Dursun kimseye bakmadan ‘Örs yalan söylemez,’ diye mırıldanır.", eff=[flag("flag_m1_dinledi")], then="n13b")
N(d, "n13b", NAR, "Defne gözlerini kapamıştır; dudakları masalın sözcüklerini değil, başka bir şeyi sayıyor gibi kıpırdar.", then="n14")
N(d, "n14", HAG, "Gökten üç elma düştü: biri anlatana, biri dinleyene, biri gönlünden geçene. Soru yok. Sofra var; çorbayı ben getiriyorum.",
  ch=[C("Hikâyeyi bir daha anlat, Hagop Usta. Kor’un uyanması var mı?", "n15a", tone="merhamet", once=True),
      C("Hanım neden kefili cezalandırdı da sözü bozanı değil?", "n15b", tone="hikmet", once=True),
      C("Bu masal gerçek bir şeye benziyor.", "n15c", tone="kurnazlik", once=True),
      C("Sofraya geçelim.", "n16")])
N(d, "n15a", HAG, "Masal bitti evlat. ‘Uyanır’ dersem yalan olur, ‘uyanmaz’ dersem de. Bilmiyorum.", then="n14")
N(d, "n15b", HAG, "Çünkü söz havada kalır, avuç yerde. Ceza, yerde kalanı bulur.", then="n14")
N(d, "n15c", HAG, "Masallar eskiden yürüyen şeylerdir. Biri durmuş, taş olmuş, ‘han’ demişler.", then="n14")
N(d, "n16", NAR, "Hagop çay bardağını tezgâha bırakır, ayağa kalkar. Elini uzatır. ‘Parçayı.’",
  then="n17", scene=("2", "Hagop’un kefaleti"))
N(d, "n17", NAR, "Demir sandıktan çıkardığın taşı alırsın: avuç içi kadar, gri, bir kenarı kırık. Ocağın taşındaki oyuğa yerleştirirsin; oyuk tam bu şekilde.",
  eff=[cue("parca_yuvada")], then="n18")
N(d, "n18", HAG, "Üç şey söyleyeceğim, hepsini aynı sırayla; aynı sırayla söylenen sözü kimse unutmaz.", then="n19")
N(d, "n19", HAG, "Bir: rızam var, kimse zorlamadı. İki: bedelini biliyorum, kimse saklamadı.", then="n20")
N(d, "n20", HAG, "Üç: pişman olursam bunu söylemek hakkımdır; ama ahit bozulursa bedeli ben öderim, sen değil.",
  ch=[C("Hagop Usta, bunu yapmak zorunda değilsin.", "n21", once=True),
      C("Bedel sana yük olmasın; olursa önce ben taşırım.", "n22a", tone="merhamet", eff=[trait("merhamet", 3)]),
      C("Sözümü kâğıda değil, yapılacak işe bağlıyorum.", "n22b", tone="hikmet", eff=[trait("hikmet", 3)]),
      C("Taşı sonuna götüreceğim.", "n22c", tone="yigitlik", eff=[trait("yigitlik", 3)])])
N(d, "n21", HAG, "Zorunda değilim. ‘Rıza’ diye bir kelimenin bulunmasının sebebi bu.", then="n20")
N(d, "n22a", HAG, "Fazla söz verme; az tut. Çok söz veren az tutar.", then="n23")
N(d, "n22b", HAG, "Bu cümleyi Murad da kurardı. Ondan öğrenmedin; bende kaydı var.", then="n23")
N(d, "n22c", HAG, "Sonu görüp konuşmak kolay; sonu görmeden söylemek senin meziyetin.", then="n23")
N(d, "n23", DEF, "Duydum. Kimse zorlamadı; ben tanığım. Kekik sıkılmaz, hafifçe ezilir; söz de.", then="n24")
N(d, "n24", DUR, "Gördüm. Anahtar sessiz döndü, sandık sessiz açıldı. Şahidim. Tak.", then="n25")
N(d, "n25", NAR, "Hagop avucunu taşın üstüne bastırır. Ocak bir an söndü sanırsın; sönmez. Alevler yerlerinde donar.", eff=[cue("kefalet_an")], then="n26")
N(d, "n26", NAR, "Kıpırdayan tek şey, Hagop’un parmak aralarından sızan süt rengi ışık. Avucunun ortasına, yaşam çizgisinin üstüne bir iz oturur.",
  then="n27")
N(d, "n27", NAR, "Taşın yüzünde, bir kalemle yazılıyormuş gibi, tek bir kelime belirir: SÖZ.", eff=[flag("flag_kefalet_sivas")], then="n28")
N(d, "n28", NAR, "Üç damga: senin avucunun sıcaklığı, Hagop’un avucundaki beyaz iz, taşın üstündeki kelime. İki avuç, bir kefil.",
  then="n28b")
N(d, "n28b", NAR, "Taşı oyuktan geri alırsın. Avucunda bu kez sıcak; yaşayan bir şey gibi ağır.", then="n29")
N(d, "n29", NAR, "Mahmut’un makbuzundaki düz, parmaksız avuç izi aklına gelir: aynı çizgiler, yalnız renk ters. Kemençeci kazara bir nota çalar; kimse gülmez.",
  then="n30", scene=("3", "Pusulanın ilk halkası"))
N(d, "n30", NAR, "Heybendeki kapak titrer. Çıkardığında, iğnenin çevresinde ince bir çizik sandığın şey altın bir halka olarak yanıyor: ilk halka.",
  eff=[clue("clue_kapak_halka"), cue("ilk_halka")], then="n31")
N(d, "n31", NAR, "Yalnız sen ve Hagop görürsünüz. Defne ocağa bakıyor gibi yapar; Dursun gözlerini kaçırır.", then="n32")
N(d, "n32", NAR, "Han yatağa çekilince Hagop avucunu çeşmenin altına tutar, sabunla ovar. Çıkmaz.", then="n32b")
N(d, "n32b", NAR, "Sonra han defterine kefaleti yazar. Yazısında ‘ğ’lerin kuyruğu yok; altmış yıllık alışkanlık.", eff=[cue("han_defteri")], then="n33")
N(d, "n33", HAG, "Çıkmayacağını biliyordum; ahit sürdükçe çıkmaz. Kınaya benziyor; sorarlarsa ‘kına’ de.",
  ch=[C("Mahmut ne olacak?", "n34a", tone="yigitlik"),
      C("Acıyor mu avucun?", "n34b", tone="merhamet"),
      C("Taş neden senin avucunu seçti?", "n34c", tone="hikmet")])
N(d, "n34a", HAG, "Mahmut yarın sabah ocağın üstüne bir yazı yazacak; ocak bir şey demeyecek. Ben kırk yıldır bu handayım; o yazıdan çok soğuk kış gördüm.",
  then="n35")
N(d, "n34b", HAG, "Yük, taşımayı bilene hafif gelir. Bilmeyene… sormayana bile ağır. Sağ ol, evlat.", eff=[rel(HAG, 3)], then="n35")
N(d, "n34c", HAG, "Taş seçmez; kefil ‘ben varım’ der, taş bunu duyar. Seçen bendim. Bedelini de ben yazdım.", then="n35")
N(d, "n35", NAR, "Hagop cebinden ikinci mektubu çıkarır. Zarfın üstünde Murad’ın yazısı: ‘Ocak gecesi, ilk halka yanınca ver.’", then="n36")
N(d, "n36", MUR, "Evlat, Hagop avucundaki izi gizlemeye çalışacak; sen görmemiş ol. Görmüş olmak, bir borcu hatırlamaktır.", style="letter", then="n37")
N(d, "n37", MUR, "Ankara’ya git. Sandıktan çıkan geçiş fermanını Ahi Baba Süleyman’a göster; ‘eline, beline, diline’ sınavından geçmeden kapı açılmaz.",
  style="letter", then="n38")
N(d, "n38", MUR, "Kimseye anlatma. Anlatırsan söz havaya, havadan kulağa, kulaktan deftere geçer. — M.", style="letter", then="n39")
N(d, "n39", NAR, "Dışarıda kar, Sivas’a, Gökçepınar’a, Ankara yoluna aynı yumuşaklıkla yağıyor.", then="n40")
N(d, "n40", NAR, "İlk halka yanıyor; beşi karanlık. Her biri başka birinin avucuna bağlı.",
  eff=[gold(210), unlock("node_ankara"), unlock("node_kizilcahamam_hani"), unlock("node_polatli"), unlock("node_beypazari"),
       done("sp_07_ilk_soz")])
