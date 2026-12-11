# -*- coding: utf-8 -*-
"""KISIM 5 · OCAK GECELERİ (Ege) — ana hikâye diyalogları P29–P35.
Aydın Rıhtımı’nda sönük fener ve sahte mektup yüzleşmesi, Kuşadası tersanesi (Kostas’ın adı), Zeytin Sofrası (Defne’nin toniği), Büyük Koğuş (R6: uyuyanlar kefil),
Kıyı Feneri Lensi (Kapı V · Vakit), Yedi Uyurlar anması (Hızır izi 3) ve Deniz İttifakı (Karar D09, L6)."""
from sd_dlg_lib import *  # noqa: F401,F403

ELE = "npc_eleni"
MAT = "npc_matteo_conti"
AYS = "npc_ege_zeytin"
KER = "npc_kerem"
MUR = "npc_murad"
YOR = "npc_yorgo"
DEF = "npc_defne"
NUS = "npc_nusret"

# =====================================================================================================
# PERDE 29 — Aydın Rıhtımı: Kıyı Fenerinin Sırrı (sönük fener; iki fenerle kılavuzluk; Matteo ↔ Eleni; F1 yüzleşmesi; üç hilal karşılaştırması)
# =====================================================================================================
d = new("dlg_sp29_kiyi_fenerinin_sirri", "sp29", ELE, "sp_29_kiyi_fenerinin_sirri", "Aydın Rıhtımı: Kıyı Fenerinin Sırrı", "node_aydin", "n01",
        "Eleni’nin söndürülmüş feneri (fener primi, çatlak lens); iki el fenerini hizalayıp Matteo’nun gemisine kılavuzluk (fener kodu); Ayşe’nin incir tezgâhı ve ‘sormak suçmuş’; "
        "Eleni ↔ Matteo düeti (tanık, tek müdahale): F1 yüzleşmesi yumuşak / sessiz / sert; Matteo’nun itirafı (rota haritası, on iki yıl önce); üç hilal filigranı: Kerem’in defteriyle aynı kâğıt; "
        "kanca: ‘Fenerin lensini sana vereceğim. Önce Efes’e uğra; sonra konuşuruz.’",
        mode="tanik")
N(d, "n01", NAR, "Aydın rıhtımına akşam iniyor. İskelenin ucundaki fener kulesi karanlık; kıyıdaki tek ışık, bir incir tezgâhında yanan küçük kandil.",
  eff=[cue("aydin_rihtim")], then="n02", scene=("1", "İskele: sönük fener"))
N(d, "n02", NAR, "Kulenin dibinde sivri bakışlı bir kadın halat sayıyor, eldivenleri tuzdan sert. Halat kazığına oturmuş Kerem defterine bir şeyler karalıyor.",
  then="n03")
N(d, "n03", KER, "Gezgin! Yol notu: Aydın’ın iki ünü var, zeytini ve Kaptan Eleni’nin inadı. Fener ikincisi yüzünden yanmıyor, diye yazdım; silmezse kalır.",
  then="n04")
N(d, "n04", ELE, "Kaç vakit bakacaksın şu kuleye? Yanmıyor, yanmayacak. Sormadan önce rıhtımın yarısı sordu; cevap hep aynı: yakmam, yabancı.",
  then="n05")
N(d, "n05", NAR, "Kadının sesi sert ama gözü kuleye kayıyor. Murad’ın mektubu aklında: ‘Fener yanmıyorsa nedenini sor.’",
  ch=[C("Neden yakmıyorsun, Kaptan?", "n06h", tone="hikmet"),
      C("Vergiyi kim topluyor? Makbuzunu görebilir miyim?", "n06k", tone="kurnazlik"),
      C("Yalnız görünüyorsun. Yardım gerekiyorsa söyle.", "n06m", tone="merhamet")])
N(d, "n06h", ELE, "Yanarsa vergi, yanmazsa kayalık. Konsey her fener için bir kefil adı ister; yazacak adım yok. Kimseye borcum yok.", then="n07")
N(d, "n06k", ELE, "Makbuz mu? ‘Fener Primi’ diye bir kâğıt geldi: imza yok, yalnız kırmızı mum ve üç hilal. Kefil adı yazmayan fener ‘kaçak’ sayılırmış.",
  then="n07")
N(d, "n06m", ELE, "Yardım, borcun nazik adıdır. Kimseye borcum yok. Kaç vakit var elinde? Yoksa fener yanmıyor diye ağlama, git.", then="n07")
N(d, "n07", ELE, "Bir de lens çatlak. Yanarsa yamalı ışık yanlış kıyıyı gösterir; ışıksız kıyı hiç değilse yalan söylemez.", then="n08")
N(d, "n08", AYS, "Bir incir ye yavrum. Kocam Hasan üç yıl önce bir sabah kalkmadı; hekim ‘hasta’ dedi, ben baktım. Sormadım; sormak suçmuş meğer.",
  ch=[C("Üzüldüm. Hasan’ın yanına uğrayabilir miyim?", "n08a", tone="merhamet", eff=[rel(AYS, 3)]),
      C("Hekim tam olarak ne dedi?", "n08b", tone="hikmet")])
N(d, "n08a", AYS, "Yarın, yavrum. Ben kızgınken ağzımdan çıkanlar sofraya yakışmaz; sofra kurulunca gel, kendi elimle bir incir reçeli koyarım.", then="n09")
N(d, "n08b", AYS, "‘Uyku’ dedi, ‘geçer’ dedi. Üç yıl geçmedi. Hekimler de sormaz oldu, ben de; bu rıhtımda herkes bir şeyi sormamayı öğrendi.", then="n09")
N(d, "n09", NAR, "Dalgakıranın ardında çapa bayraklı bir gemi sise giriyor. Kıyıyı gösterecek ışık yok; direk fenerleri kayalığın hemen yanından geçiyor.",
  then="n10")
N(d, "n10", ELE, "Çapa bayraklı, Venedikli. Kanalı bilmeyen kayaya gider. Işık yakmam, söz verdim; ama rıhtımıma enkaz yazılmasın. Kaç vakit var? Yarım saat.",
  then="n11")
N(d, "n11", NAR, "Gemi kıyıya yaklaşıyor. Eleni kollarını kavuşturmuş seni bekliyor; Kerem’in kalemi bile durdu.",
  ch=[C("Fener yakma. İki el feneri, hizalı: kanal gösterir. (Murad’ın kodu: iki fener ‘tamam’)", "n12h", tone="hikmet"),
      C("Kayığa atlarım; gemiyi kanala elimle çekerim. (Islanırsın; kürek yorar)", "n12y", tone="yigitlik"),
      C("Çatlak lens fener sayılmaz. Vergi fenere işler, el fenerine değil.", "n12k", tone="kurnazlik")])
N(d, "n12h", ELE, "Hizaya sokma… Bu Murad’ın kodu. Kimden öğrendin, yabancı? Neyse, sorular sonra. İki fener, ikisi de güverteden: al.",
  eff=[rel(ELE, 5)], then="n13")
N(d, "n12y", ELE, "Kayık gelgitte devrilir; devrilmeyi bilen kürek çeker. Al şu küreği. İki feneri ben tutarım. Tayfa gibi atlayan, tayfa gibi döner.",
  eff=[rel(ELE, 3)], then="n13y")
N(d, "n12k", ELE, "Hukuk! Hukukla gemi kurtarırsan Ayşe’ye incir borcum olur. Çabuk, iki fener; hukuku sonra yazarız.", eff=[rel(ELE, 3)], then="n13")
N(d, "n13", NAR, "İki fener hizada: biri iskelenin ucunda, biri kulenin dibinde. Gemi iki ışığı tek çizgi görüp kanala sokuluyor; kayalığı sıyırıp geçiyor.",
  then="n20")
N(d, "n13y", NAR, "Küreklerle gemiyi kanalın ağzına çekersin; omuzların yanıyor. Arkanda Eleni’nin iki feneri hizada, önünde kayalık. Gemi kanala giriyor.",
  then="n20")

# --- Sahne 2: Matteo’nun gelişi, F1 yüzleşmesi (tanık)
N(d, "n20", NAR, "Kayık iskeleye yanaşır. Kürekçiler halatı atar; elinde kalın bir defterle ince bir adam çıkar, ayağıyla taşı yoklayarak: Matteo Conti.",
  then="n21", scene=("2", "Çapa bayraklı misafir"))
N(d, "n21", MAT, "Fenersiz limana inmek, defteri kapatmadan uyumak gibi: sabah hesap kendini yazıyor. Beni kim kurtardıysa borçluyum, Kaptan.", then="n22")
N(d, "n22", ELE, "Borcu bu yabancıya yaz, bana değil. Kalın defter, çapa bayrağı: ya borç tutuyorsun ya harita çiziyorsun. Hangisi?", then="n23")
N(d, "n23", MAT, "İkisi de, Kaptan. Defterim temiz sayılmaz; ama satırlarım doğrudur, en azından kendi aleyhime. Kılavuzluk borcum da yazılı.", then="n24")
N(d, "n24", NAR, "Kemerinden sayılı, sıkı bağlı bir kese çıkarıp sana uzatır: ‘İki yüz kırk akçe, yoldaş. Borcu defterde bırakmak, kapıyı açık bırakmaktır.’",
  eff=[gold(240), cue("kese_aldin")], then="n25")
N(d, "n25", ELE, "Tarsus’tan dönen sandalcı anlattı: Rüstem Ağa bir mektup okutmuş, imza Conti. Bir haritacı kaç vakit iki tarafa yazar?", then="n26")
N(d, "n26", MAT, "Rüstem’in okuttuğu mektup mu? Ben şunu biliyorum: bu hafta hiçbir kâğıda adımı koymadım. Elinde olan varsa göstersin; okurum, hesaplaşırım.",
  then="n27")
N(d, "n27", NAR, "Cebindeki kalın kâğıt ağırlaşıyor. Üç göz üstünde: Eleni sert, Matteo dikkatli, Kerem defterine gömülü. Kâğıdı nasıl uzatırsın?",
  ch=[C("Kâğıdı uzat: ‘Önce seni dinlemek isterim.’ (Matteo açılır; Eleni sabırsızlanır)", "n30m", tone="merhamet", eff=[rel(MAT, 8)]),
      C("Kâğıdı göğsüne bastır: ‘İzimizi kime bildiriyorsun?’ (Eleni dinler; Matteo kapanır)", "n30y", tone="yigitlik", eff=[rel(MAT, -6)]),
      C("Kâğıdı sessizce uzat; konuşmasını bekle. (Zaman alır; sözü kendi söyler)", "n30h", tone="hikmet", eff=[rel(MAT, 5)])])
N(d, "n30m", NAR, "Matteo kâğıdı alıp okur; parmakları havada bir toplama yapıp duruyor. Sonra kâğıdı sana değil, kendi defterine doğru tutar.", then="n31")
N(d, "n30h", NAR, "Matteo kâğıdı alıp okur. Sessizlik uzar; Eleni’nin sabrı kuleye bakıyor, Matteo’nun parmakları havada bir toplama yapıp duruyor.", then="n31")
N(d, "n31", MAT, "Ben şunu biliyorum: haritayı sattım. Bir kez, on iki yıl önce, babamın borcu için. ‘Geçen sonbahar’ yazıyor; o yalan.",
  eff=[flag("flag_matteo_itiraf")], then="n32")
N(d, "n32", MAT, "‘Bundan sonra da izini bildireceğim’ satırını yazmadım. Satırlarım kendi aleyhime yazılır; başkasının lehine olan benim kalemimden çıkmaz.",
  then="n33")
N(d, "n33", ELE, "Bir kez satan yine satar mı? Defter bunu yazmaz, haritacı. Yazılı bir telafi göster; güverte sözü kâğıttan çok ister.", then="n33b")
N(d, "n33b", MAT, "Defterimin ilk sayfası, Kaptan: ‘Murad Usta’nın haritasını sattım; borç: bir harita.’ Her sabah okurum; silmedim, silmem.", then="n40")
N(d, "n30y", MAT, "Bu soruyu bana soran herkes cevabı bildiğini sanıyor. Cevabı bilen birine cevap vermem; defter kapanıyor.", then="n30y2")
N(d, "n30y2", ELE, "Güverteye çıkmadan bağırma, yabancı. Sert söz kapıyı kapatır, açmaz. Haritacı sustu; susturan sensin.", then="n40")

# --- Sahne 3: üç hilal
N(d, "n40", NAR, "İki fener hâlâ hizada yanıyor. Kâğıdı ikisinin arasına tutarsın: kalın, krem; ışıkta soluk bir iz beliriyor, iç içe üç hilal.",
  eff=[clue("clue_f1_filigran")], then="n41", scene=("3", "Üç hilal"))
N(d, "n41", NAR, "Mehmet’in defterindeki Conti kâğıdının filigranı çapaydı. Bu kâğıtta çapa yok: Matteo’nun kâğıdı değil.", then="n42")
N(d, "n42", ELE, "Üç hilal… Fener Primi’ndeki iz. Bu kâğıdı kim yazdıysa Konsey’in kâtip kâğıdına yazmış, yabancı.",
  route=[dict(cond=c_flag("flag_matteo_itiraf"), next="n43a"), dict(cond=None, next="n43b")])
N(d, "n43a", MAT, "Kâğıdım çapalı, suçum kendi defterimde. Sahte satırı yazanın kalemi de kâğıdı da başka, yoldaş.", then="n44")
N(d, "n43b", MAT, "Kâğıdım çapalı. Bunu önce sorsaydın söylerdim.", then="n44")
N(d, "n44", NAR, "Aynı iz Kerem’in defterinde de vardı: Ankara’da pencere ışığında görmüştün. O defter şimdi tam yanında, iki fenerin ışığında.",
  eff=[clue("clue_kerem_kagit_b")],
  ch=[C("Bir yaprak ver Kerem, yol notu yazacağım. (Gülümser; yaprağı ışığa tutarsın)", "n45k", tone="kurnazlik"),
      C("Aynı kâğıt. Kâtip kâğıdı sende ne arıyor, Kerem?", "n45y", tone="yigitlik"),
      C("Galata’da herkes aynı kâğıdı kullanır; kâğıt kimseyi ele vermez.", "n45h", tone="hikmet")])
N(d, "n45k", KER, "Yaprak mı? Buyur gezgin! Yol notu: Galata, Tersane Caddesi, saat tam üçtü — hayır, üçe on vardı — mavi kapılı bir kâğıtçı…", then="n45k2")
N(d, "n45k2", NAR, "Yaprağı ışığa tutarsın: üç hilal, Rüstem’in kâğıdıyla aynı dokuda. Kerem hâlâ kâğıtçının kapısını anlatıyor; gözü sende değil, defterinde.",
  eff=[trait("kurnazlik", 2)], then="n47")
N(d, "n45y", KER, "Kâtip kâğıdı mı? Galata’dan, gezgin, her kâtip alır! Tersane Caddesi’nde mavi kapılı bir kâğıtçı, saat tam üçtü — hayır, üçe on vardı…",
  eff=[trait("yigitlik", 2)], then="n47")
N(d, "n45h", KER, "Haklısın gezgin, kâğıt kimseyi ele vermez. Galata’da her kâtip aynı kâğıtçıdan alır; yol notu da öyle.", eff=[trait("hikmet", 2)], then="n47")
N(d, "n47", NAR, "Kerem’in gözü ne Eleni’de ne Matteo’da; yalnız defterinin kenarında. Kalemi kıpırdamıyor; yazmıyor, sayıyor gibi.",
  route=[dict(cond=c_flag("flag_matteo_itiraf"), next="n48a"), dict(cond=None, next="n48b")])
N(d, "n48a", ELE, "Haritacı sözünü yazılı tuttu; güvertemde ona yer var. Yarım bir doğruyu tam bir yalandan ayıran da bu.", then="n49")
N(d, "n48b", ELE, "Haritacı kapandı, ben de kapandım. Ama bu kâğıt Konsey’in elinden çıkmış; yarısını sen çözeceksin.", then="n49")
N(d, "n49", ELE, "Fenerin lensini sana vereceğim. Önce Efes’e uğra; sonra konuşuruz.",
  eff=[unlock("node_izmir"), unlock("node_tire_hani"), unlock("node_odemis"), unlock("node_nazilli"), done("sp_29_kiyi_fenerinin_sirri")])


# =====================================================================================================
# PERDE 30 — Kuşadası Tersanesi: Donanma Tedariki (sigortasız filo; Yorgo’nun hikâyeleri; tunç külçe kapısı; Kostas’ın adı; güvertede itiraf)
# =====================================================================================================
d = new("dlg_sp30_donanma_tedariki", "sp30", ELE, "sp_30_donanma_tedariki", "Donanma Tedariki", "node_kusadasi", "n01",
        "Eleni’nin sigortasız filosu (Konsey mührü/prim/kefil adı yok); Yorgo’nun her anlatışta bir gemi batıran hikâyeleri ve gölge limanları (Kara Burun, Ayı Koyu; ‘kimsenin olmayan liman’); "
        "3 tunç külçe kapısı (tüketilir) ve ödeme (290 akçe); Dursun’un çekici (‘anahtar usulü’) ve Temel’in kuru balık sandığı (‘Rıza geri alınır’); "
        "güvertede itiraf: Kostas’ın kefilliği, uykusu, gizli yatak bedeli; kalp ≥30 → q_gonul_eleni; kanca: ‘Yarın Efes’e gidiyoruz; Kostas’ı görmeni istiyorum.’",
        mode="ikili")
N(d, "n01", NAR, "Kuşadası tersanesinde ocaklar kışın bile sönmez. Kızakta üç yarım gövde; yanında bir kadın tahtaya tebeşirle sayı çiziyor: Eleni.",
  eff=[cue("kusadasi_tersane")], then="n02", scene=("1", "Kızak: sigortasız filo"))
N(d, "n02", ELE, "Geldin demek, yabancı. Bu tersanede bedavaya duran olmaz: ya halat tut ya ocağa bak. Güverte tembel kaldırmaz.", then="n03")
N(d, "n03", ELE, "Üç gövde, sigortasız. Konsey mührü olmayan gemiyi hiçbir iskele almıyor: prim öde, kefil adı yaz. Ben ne primi öderim ne adı yazarım.",
  then="n04")
N(d, "n04", NAR, "Tebeşiri ağzında çeviriyor. Gövdelerden biri kaburgalı, biri yarım, biri yalnız omurga; sigortasız bir filo için fazla çıplaklar.",
  ch=[C("Konsey iskeleyi kapatırsa gemiyi zorla sokarız.", "n05y", tone="yigitlik"),
      C("Mührü olmayan gemiye gizli bir iskele de vardır, değil mi?", "n05k", tone="kurnazlik"),
      C("Tayfan ne diyor? Primsiz çıkmak onların canı.", "n05m", tone="merhamet")])
N(d, "n05y", ELE, "Zorla giren iskeleden zorla çıkar. Deniz yiğitlikle değil, vakitle yenilir: kaç vakit, kaç külçe, kaç tayfa?", eff=[rel(ELE, 3)], then="n06")
N(d, "n05k", ELE, "Var. Adını ağzıma almam; ama adını bilen biri bu tersanede ve kulağı sende.", eff=[rel(ELE, 3)], then="n06")
N(d, "n05m", ELE, "Tayfa azaldı. Kalanlar benden önce ölür, benden önce konuşmaz. Soruyu bana sor, yabancı; tayfama değil.", eff=[rel(ELE, 4)], then="n06")
N(d, "n06", NAR, "Ocağın dumanı bir kahkahayla yarılır. Mavi şapkalı, yüzü tuzdan çatlamış bir adam kızağa tırmanıyor: Yorgo, Ege’nin eski korsanı.",
  then="n07")
N(d, "n07", YOR, "Sigortasız mı! Bir keresinde sigortasız bir filo yürüttüm, yârenim: yedi gemi, tek fener. Biri battı, altısı limana girdi.", then="n08")
N(d, "n08", ELE, "Yorgo, hikâye değil hesap lazım. Konuşmakla perçin çakılmaz. Hikâyen varsa ocağa anlat; ben gövdeye bakıyorum.", then="n09")
N(d, "n09", YOR, "Kış denizinde yalnız aptallar ve ben yüzerim. Kostas olsa kaburgayı gözüyle ölçerdi; ama o bu kış da uyku hastalığıyla Efes’te yatıyor.",
  then="n10")
N(d, "n10", NAR, "Eleni’nin tebeşiri tahtada ikiye kırılır. Yorgo şapkasını eğiyor; ocakta bir kütük çatırdıyor, kimse ses çıkarmıyor.", then="n11")
N(d, "n11", ELE, "O adı güvertede söylerim, yerde değil. Yerde söylenen söz yalan olur. Akşam güverteye çık, yabancı. Şimdi iş.", then="n12")
N(d, "n12", NAR, "Eleni sırtını dönmüş ama omuzları sert. Yorgo’nun şakası yerine oturmadı; kızakta kimse kımıldamıyor.",
  ch=[C("Akşam güverteye çıkarım. Dinlemek isterim.", "n13m", tone="merhamet"),
      C("Uyku hastalığı mı, vade mi? Yorgo ne biliyor?", "n13k", tone="kurnazlik"),
      C("Bırakalım. İş: perçin için ne lazım?", "n13y", tone="yigitlik")])
N(d, "n13m", ELE, "Dinlemek… Merhametini kapıda bırak; güvertede işe yaramaz, yalnız ağırlık yapar. Ama gel.", eff=[rel(ELE, 3)], then="n14")
N(d, "n13k", ELE, "Yorgo bildiğini hikâyeye boğar; ben bildiğimi güvertede söylerim. Soruyu akşama sakla; kaç vakit var, hepsi sende.", then="n14")
N(d, "n13y", ELE, "İşe dönüş. İlk aklı başında sözü söyledin; bunu iltifat sanma. Perçine tunç lazım.", eff=[rel(ELE, 3)], then="n14")
N(d, "n14", ELE, "Üç külçe tunç lazım. Konsey’in damgalı tunçu kefil adı ister. Sivas’ta anahtar dövdüğünü duydum; damgasızını da dökersin.", then="n15")
N(d, "n15", NAR, "Eleni elini uzatır. Üç külçe: eksiği perçini gevşetir, gevşeyen perçin gemiyi batırır.",
  ch=[C("Getirdim. (3 tunç külçe)", "n20", cond=c_item("item_tunc_kulce", 3), lock="[3 tunç külçe gerekir]"),
      C("Henüz değil. Hazırlayıp dönerim.", "n15x")])
N(d, "n15x", ELE, "Tunç cevheri, çam odunu, bir de ocak; demircilik on basamak ister. Hazır olunca gel; tebeşir bekler, kızak da.", eff=[bekle()])

# --- Sahne 2: perçin, hikâyeler, gölge liman, armağan ve sandık
N(d, "n20", NAR, "Üç külçeyi ocak başına dizersin. Eleni her birini tırnağıyla yoklar, tınlamasını dinler; perçinler kor içinde parlamaya başlıyor.",
  eff=[take("item_tunc_kulce", 3), cue("ocak_kor")], then="n21", scene=("2", "Ocak başı: perçin ve hikâyeler"))
N(d, "n21", ELE, "Tın, tın, tın… Temiz. Sen iyi bir tayfasın dersem şaşırma, yabancı; kötü bir kaptan olduğumu da eklerim.", then="n22")
N(d, "n22", ELE, "Aydın’daki iki fener, tersanedeki üç külçe: hepsi bu kesede. Say; kimseye borcum yok, gece uyurken bile.",
  eff=[gold(290)], then="n25")
N(d, "n25", YOR, "Perçin kızarırken hikâyeyi bitireyim yârenim: bir keresinde yedi gemiyle çıktım; ikisi battı, beşi limana girdi. Konsey bile dinledi.",
  then="n26")
N(d, "n26", ELE, "Az önce biri batmıştı, Yorgo. Hikâyen her anlatışta bir gemi yiyor; bu gidişle donanman hikâye bitmeden kalmaz.", then="n27")
N(d, "n27", YOR, "Hikâyeyi sigortalayan yoktur, kaptan. Üçüncüde üç batar, dördüncüde dört; sonunda ben kalırım, hikâyeyle baş başa.", then="n28")
N(d, "n28", ELE, "Hikâyesiz söyle, Yorgo: sigortasız filom nereye yanaşacak? Adını koy, yerini koy; kaç vakit ocakta bekleyeceğiz?", then="n29")
N(d, "n29", YOR, "Tamam, ciddiyim. Kara Burun’da ambar var, Ayı Koyu’nda iki iskele. Konsey’in kâtibi oralara uğramaz; mühür sorulmaz, kefil sorulmaz.",
  then="n30")
N(d, "n30", YOR, "Kimsenin olmayan liman, herkesin yarısıdır. Gemi girer, yük girer; kâğıt girmez. Bedelini de kimse yazmaz.", then="n31")
N(d, "n31", ELE, "Yazılmayan bedel birikir, Yorgo. Deniz defteri geç yazar ama yazar. Ben ne gölgeye girerim ne gölgeden borçlanırım.", then="n32")
N(d, "n32", NAR, "İki ses arasında filonun yolu ayrılıyor: gölgede saklanmak ya da açıkta kâğıtsız durmak. Ocak iki sese de aynı sıcaklıkta yanıyor.",
  ch=[C("Gölge limanı deneyelim; ama payı baştan yazalım.", "n33k", tone="kurnazlik"),
      C("İlk gemi Konsey’in iskelesine girsin; kâğıt isteyen çıksın karşıma.", "n33y", tone="yigitlik"),
      C("Önce tayfaya sorulsun. Kâr da bedel de paylaşılsın.", "n33m", tone="merhamet")])
N(d, "n33k", YOR, "Hesap! İşte sevdiğim tüccar. Pay baştan yazılır; kâğıt yoksa kulağa fısıldanır, kulak da unutmaz.", eff=[rel(YOR, 4)], then="n34")
N(d, "n33y", ELE, "Kapıya dayanan kapıyı yer, ama ilk gemide ben varım. Kıyı kararını Konsey’e değil, bana sorar.", eff=[rel(ELE, 4)], then="n34")
N(d, "n33m", ELE, "Tayfaya sorulur, ama bölüşülen bedel bölüşülen borçtur. Ben borç yazmam, yabancı; sen bunu da aklında tut.",
  eff=[rel(ELE, 3), rel(YOR, 2)], then="n34")
N(d, "n34", NAR, "Tersane kapısında bir arabacı bağırır: kıyı kervanıyla iki yük gelmiş. Biri küçük bir bohça, öteki kuru balık kokan bir sandık.",
  then="n35")
N(d, "n35", NAR, "Bohça Eleni’ye: küçük bir perçin çekici. Sapına iki satır kazınmış, damgası silik; aynısını Dursun’un örs başındaki çekicinde görmüştün.",
  then="n36")
N(d, "n36", ELE, "‘Anahtar usulü; kalıp hâlâ sahibinin.’ Tanımadığım bir demirci çekiç yolluyor. Armağan borçtur; yollayan bunu bilmiyor mu?",
  then="n37")
N(d, "n37", NAR, "Eleni çekici avucunda tartar; ağırlığını değil, borcunu tartıyor gibi. Parmakları silik damgada duruyor.",
  ch=[C("Dursun Usta armağanı borç yazmaz. Çekici al.", "n38y", tone="yigitlik"),
      C("‘Kalıp sahibinin’: perçin kalıbını kimseye emanet etme.", "n38k", tone="kurnazlik"),
      C("Armağan bazen yalnızca ‘yalnız değilsin’ demektir.", "n38m", tone="merhamet")])
N(d, "n38y", ELE, "Alırım; ama defterime ‘armağan’ yazarım, ‘borç’ değil. Bu tersanenin kuralı yenilendi, yabancı.", eff=[rel(ELE, 3)], then="n39")
N(d, "n38k", ELE, "Kalıp bende kalır, perçin benim elimde: ‘sahibinin’ budur. Akıllıca; bunu övgü sanma.", eff=[rel(ELE, 3)], then="n39")
N(d, "n38m", ELE, "Yalnızlık benim işim. Çekici tutarım; tutmak borçlanmak değildir, değil mi?", eff=[rel(ELE, 4)], then="n39")
N(d, "n39", NAR, "Sandığın kapağında kazıma bir not: ‘Rıza geri alınır, uşağum. — T.’ Temel’in el yazısı; sandık kuru balık ve tuz kokuyor.", then="n40")
N(d, "n40", ELE, "Rıza geri alınır. Karadenizli kısa yazar, uzun düşündürür. Kostas rızasını geri alamadan uyudu, yabancı. Güverteye gel; söyleyeceğim.",
  then="n50")

# --- Sahne 3: güvertede itiraf
N(d, "n50", NAR, "Akşam güverte tahtası ıslak soğuk kokuyor. Eleni’nin gemisi rıhtımda bağlı; kıçı yamalı, ama dümeni cilalı.",
  then="n51", scene=("3", "Güverte"))
N(d, "n51", ELE, "Güverteye çıkmadan konuşma, demiştim. Çıktın. Dinle; ikinci kez söylemem, sormayı da sonraya bırak.", then="n52")
N(d, "n52", ELE, "Kostas benim ilk tayfam: on yıl dümende, bir kez yalan söylemedi. Aydın’da bir onarım borcu vardı; ben ‘kimseye borcum yok’ dedim.",
  then="n53")
N(d, "n53", ELE, "Borç gemiye yazılıymış meğer. Konsey kâğıdında kefil satırında Kostas’ın adı vardı; ben görmeden o imzalamış: ‘kaptan batmasın’ diye.",
  then="n54")
N(d, "n54", ELE, "Vade geldi, ödenmedi. O sabah dümene geçmedi. Hekim ‘uyku’ dedi; ben ‘vade’ dedim. İkimizi de kimse dinlemedi.",
  eff=[clue("clue_kostas_uyku")], then="n55")
N(d, "n55", NAR, "Eleni’nin sesi sertliğini bırakmıyor ama gözü bordadaki ışığa kaymış.",
  ch=[C("Suç sende değil. İmzayı o attı; senin yükünü taşıdı.", "n56m", tone="merhamet"),
      C("Kâğıdı gördün mü? Mum, mühür, makbuz: hangisi sende?", "n56k", tone="kurnazlik"),
      C("Kostas’ı uyandırmanın yolunu bulacağız. Söz.", "n56y", tone="yigitlik")])
N(d, "n56m", ELE, "Suç hesapta bile kendini ister, yabancı. Ben kendimi hesapla bağışlamam; yine de söylemen… kötü olmadı.", eff=[rel(ELE, 5)], then="n57")
N(d, "n56k", ELE, "Kaç vakit soracaksın bunu? Makbuz Efes’te: kırmızı mum, üç hilal. Fener Primi’ndeki iz aynı; tesadüf demiyorum, kanıt da demiyorum.",
  eff=[rel(ELE, 4)], then="n57")
N(d, "n56y", ELE, "Söz verme, yabancı. Söz omuzda yük; tutmak vakit ister. Önce Kostas’ı gör, sonra ver; sözü yakışıklı olan çok, tutan az.",
  eff=[rel(ELE, 4)], then="n57")
N(d, "n57", ELE, "Şimdi Efes Şifaiyesi’nde yatıyor. Yatak bedeli her ay bu gemiden gidiyor. Konsey kâğıdında ‘hayırsever’ yazıyor; benim adım yok.",
  then="n58")
N(d, "n58", ELE, "Prim ödersem Kostas’a para kalmaz. Bu yüzden sigortasız filo, bu yüzden tunç. Yorgo yarısını biliyor; sana tamamını söylüyorum.",
  then="n59")
N(d, "n59", ELE, "Uyuyan her adamın bir imzası var mı, diye hiç sormadım. Sormak bu kıyıda suç; Ayşe de bilir. Sen sor, yabancı: ben soramıyorum.",
  then="n60")
N(d, "n60", NAR, "Dalga halatı gıcırdatıyor. Eleni bordaya yaslanıp ilk kez sana tam bakıyor; uzun, kısa değil.",
  route=[dict(cond=c_rel(ELE, 30), next="n61a"), dict(cond=None, next="n61b")])
N(d, "n61a", ELE, "Tayfa. İlk kez söylüyorum; ikinci kez demem. Fener bekçisi sönükken de bekçidir; sen bekçinin yanında durmayı biliyorsun.",
  eff=[startq("q_gonul_eleni"), rel(ELE, 5)], then="n62")
N(d, "n61b", ELE, "Yabancı. Henüz tayfa demem; ama güverteme çıktın, bu az şey değil. Fener bekçisi gece de bekler; akşamlara uğra.",
  eff=[pendq("q_gonul_eleni")], then="n62")
N(d, "n62", ELE, "Yarın Efes’e gidiyoruz; Kostas’ı görmeni istiyorum.",
  eff=[unlock("node_didim"), unlock("node_sultanhisar"), unlock("node_bozdogan"), unlock("node_mugla_hani"), done("sp_30_donanma_tedariki")])


# =====================================================================================================
# PERDE 31 — Zeytin Sofrası ve Yarım Sır (Ayşe’nin sofrası; Defne’nin tonik sandıkları; Muhafız raporu; izle / güven; kekik mührü)
# =====================================================================================================
d = new("dlg_sp31_zeytin_sofrasi", "sp31", AYS, "sp_31_zeytin_sofrasi", "Zeytin Sofrası ve Yarım Sır", "node_aydin", "n01",
        "Ayşe’nin sofrası (boş sandalye, Hasan’ın bakım şişesi, avucundaki soluk iz); sıcak Sivas böreği armağanı (q_incir_yarisi); Defne kekik kokulu sandıklarla gelir: Ayşe sessizce sorar, Defne yarım yanıtlar "
        "(‘bir dostum yolluyor; şişe uyutmuyor, yaşatıyor’); Muhafız raporu incir paketinde (‘tonik sandıkları izlensin’, K.D.); seçim: sandığı izle (flag_defne_takip) / güven (flag_defne_guven); "
        "yeşil mum mührü: bir sıra deve, en öndekinin boynunda tek nokta (Murad’ın kekik mührü); Ayşe 50 akçe yol payı verir; Eleni araya girmeden tartar.",
        mode="topluluk")
N(d, "n01", NAR, "Aydın’ın dışında, incir bahçesinin kenarında taş bir ev. Sofra kurulmuş: dört kâse, bir reçel kavanozu; birinin önünde boş bir sandalye.",
  eff=[cue("ayse_sofra")], then="n02", scene=("1", "Ayşe’nin sofrası"))
N(d, "n02", AYS, "Gel yavrum, otur. Bir incir ye; sonra konuşuruz. Ben kızgınken ağzımdan çıkanlar sofraya yakışmaz.", then="n03")
N(d, "n03", ELE, "Bu sofra güverteden dik duruyor. Otururum, yabancı; ama kimse benden akıl danışmasın, ben yalnız tartarım.", then="n04")
N(d, "n04", NAR, "Ayşe reçeli kâselere eşit bölüyor; kaşık elinde titremiyor, bakışı kaşıktan ayrılmıyor. Kızdıkça işine daha dikkatli bakan biri.", then="n05")
N(d, "n05", NAR, "Dördüncü kâse boş sandalyenin önünde. Ayşe onu doldururken kimseye bakmıyor; kâse dolunca elini kaşıktan çekiyor.",
  ch=[C("Sıcak Sivas böreği getirdim. (1 sıcak Sivas böreği)", "n06a", tone="merhamet", cond=c_item("item_sivas_boregi", 1),
        lock="[1 sıcak Sivas böreği gerekir]"),
      C("Elim boş geldim; sofrana ortak olurum.", "n06b")])
N(d, "n06a", NAR, "Böreği ortadaki tabağa koyarsın; buharı kâsenin üstünde tütüyor. Ayşe bir lokma alıyor; yüzündeki sertlik bir an çözülüyor.",
  eff=[take("item_sivas_boregi", 1), startq("q_incir_yarisi"), rel(AYS, 5)], then="n06a2")
N(d, "n06a2", AYS, "Hasan olsaydı iki kâse yerdi. İşte gülüyorum, kendimi bile yadırgadım. Bu yıl incir yarışına ben gireceğim, yavrum.", then="n07")
N(d, "n06b", AYS, "Boş el, dolu gönül. Otur; incir bahçede bitmez.", then="n07")
N(d, "n07", AYS, "Hasan’ın sandalyesi. Üç yıldır her akşam kâsesini koyarım; sabah soğuk kaldırırım. Efes’te yatıyor; ayda bir giderim.", then="n08")
N(d, "n08", AYS, "Şifaiye bir ‘bakım şişesi’ verir; başucunda kendi elimle içiririm. Avucunda soluk, süt rengi bir iz var. Her ay biraz yayılıyor.",
  then="n09")
N(d, "n09", NAR, "Ayşe avucunda yaşam çizgisini parmağıyla yokluyor: ‘Tam burada.’ Selma’nın babasındaki, sis çadırındaki uyuyanlardaki aynı soluk beyaz.",
  eff=[clue("clue_hasan_uyku")],
  ch=[C("Hasan’ın hekimi kim? Adı, mührü hatırında mı?", "n10k", tone="kurnazlik"),
      C("Üç yıl yalnız taşıdın. Ağlamak istersen buradayım.", "n10m", tone="merhamet"),
      C("O şişenin kokusunu hiç düşündün mü?", "n10h", tone="hikmet")])
N(d, "n10k", AYS, "Hekim adını söylemedi; kâğıdında kırmızı mum vardı. Sormadım… sormak suçmuş meğer, ben de sustum.", then="n11")
N(d, "n10m", AYS, "Ağlamam yavrum; kâseyi elimden bırakırsam tutacak kimse yok. Ama oturman iyi geldi.", eff=[rel(AYS, 3)], then="n11")
N(d, "n10h", AYS, "Kekik. Her ay aynı koku, kekik. Ben ‘hekim bitkisi’ sandım. Ya değilse?", then="n11")
N(d, "n11", ELE, "Üç yıl baktı, üç yıl sormadı. Tanıdık bir rota bu. Susuyorum, yabancı; tartmak sessizlik ister.", then="n20")

# --- Sahne 2: Defne ve sandıkları
N(d, "n20", NAR, "Dışarıda tekerlek sesi. Kapı aralanınca içeri nemli ahşap ve kekik kokusu doluyor; eşikte kolunda sepetiyle Defne duruyor.",
  eff=[cue("defne_sandik")], then="n21", scene=("2", "Kekik kokulu sandıklar"))
N(d, "n21", DEF, "Sedef iyi. Sen? Mektubuma cevap gelmedi; yolum buradan geçiyordu, kendim sorayım dedim.",
  ch=[C("İyiyim. Mektubun yol boyu yanımdaydı.", "n22m", tone="merhamet", eff=[rel(DEF, 3)]),
      C("İyiyim. Bu sandıklar Efes’e mi gidiyor, Defne?", "n22k", tone="kurnazlik")])
N(d, "n22m", DEF, "İyi. Yol yorar; yanında kekik taşıyan hafif yürür.", then="n23")
N(d, "n22k", DEF, "Bunu şimdi sormanı istemiyorum. Sonra soracaksın, biliyorum.", eff=[rel(DEF, -2)], then="n23")
N(d, "n23", NAR, "Ayşe’nin kaşığı havada kalıyor; burnu kapıya dönmüş, tanımak istemediği bir kokuyu tanımış gibi.", then="n24")
N(d, "n24", AYS, "Bu koku… Hasan’ın şişesi. Hanım, sandıklarında ne taşıyorsun?", then="n25")
N(d, "n25", DEF, "Defne. Şifacıyım. Tonik taşıyorum; Efes yolunda, yaşlılar için, hastalar için.", then="n26")
N(d, "n26", AYS, "Hasan Efes’te yatıyor. Her ay başucunda kekik kokulu bir şişe var; bedelini sormayan, adını yazmayan bir şişe. Kimden, Defne?", then="n27")
N(d, "n27", NAR, "Defne’nin elleri kekik ayıklamayı bırakıyor. Eleni kaşını oynatmadan Ayşe’ye bakıyor; kolları kavuşuk, dili tutulu.", then="n28")
N(d, "n28", DEF, "Bir dostum yolluyor; bedelsiz. Şişe uyutmuyor, Ayşe Hanım. Yaşatıyor. Gerisini söyleyemem.", then="n29")
N(d, "n29", NAR, "‘Yaşatıyor’ derken Defne’nin gözü Ayşe’den kaçıp kapıya, sandıklara, sonra sana kayıyor; hiçbirinde durmuyor.", then="n30")
N(d, "n30", AYS, "Üç yıl sormadım. Şimdi soruyorum: kimin dostu, kimin bedeli, kimin hesabı? Bana saklanan her şey kocamın üstünde duruyor.", then="n31")
N(d, "n31", NAR, "Ayşe’nin sesi yükselmiyor; kaşığı bile bırakmıyor. Defne’nin sessizliği kapanıp duran bir kapı gibi. İkisinin arasına konuşacak olan sensin.",
  ch=[C("Soru hakkın, Ayşe. Ama Defne yalnız bir yük taşıyor.", "n32m", tone="merhamet"),
      C("Yarım söz de söz. Yarısını birlikte çözeriz.", "n32k", tone="kurnazlik"),
      C("Ayşe’nin hakkı var, Defne. Adı söylemesen de kimin için olduğunu söyle.", "n32y", tone="yigitlik")])
N(d, "n32m", DEF, "Yalnız taşımayı ben seçmedim; öyle öğrettiler. Ama bugün ilk kez ağır geliyor.", eff=[rel(DEF, 3), rel(AYS, 2)], then="n33")
N(d, "n32k", DEF, "Çözmek kolay; çözülen ipi geri sarmak zor. Hazır mıyız?", then="n33")
N(d, "n32y", DEF, "Kekik sıkılmaz, hafifçe ezilir; kokusu kendiliğinden gelir. İnsan da öyle. Uyuyanlar için, o kadar.", eff=[rel(DEF, -3)], then="n33")
N(d, "n33", AYS, "Anladım: kapı kapalıysa tokmak yok. Hasan’ın şişesini yarın yine ben içireceğim, kimden gelirse gelsin. Ama sormaktan vazgeçmem.",
  then="n34")
N(d, "n34", AYS, "Bir şey daha: dün bir Muhafız incir aldı, paketin kâğıdını unutmuş. Okuma bilmem; sen oku yavrum. Defne, sen arabaya bak.",
  then="n35")
N(d, "n35", NAR, "Defne sepetini alıp sessizce avluya çıkıyor; kapı arkasından yarı açık kalıyor. Ayşe incir kâğıdını sofranın üstüne düzleştirir.", then="n36")
N(d, "n36", NAR, "Kâğıdın ucunda koyu bir mühür; altına ‘M.-başı K.D.’ yazılmış. Satırlar sert, düz ve dar.", then="n37")
N(d, "n37", NAR, "‘Efes’e giden tonik sandıkları izlensin. Yük, mühür, arabacı kaydedilsin; kimse uyarılmasın.’", then="n38")
N(d, "n38", ELE, "Muhafız başının imzası; ismini kimse ağzına almaz. Sandıklar kayıtta, yabancı. İzlenen yük mü, taşıyan mı: onu sen çöz.", then="n39")
N(d, "n39", AYS, "Yarın Efes’e gidiyorum, Hasan’ın günü; sizinle gelirim. Hasan sıcak börek severdi: bulursan başucuna koyarız.",
  ch=[C("Bulurum. (Görev: 1 sıcak Sivas böreği)", "n40a", eff=[startq("q_uyku_aydin")]),
      C("Önce Efes’e varalım.", "n40b", eff=[pendq("q_uyku_aydin")])])
N(d, "n40a", AYS, "Sağ ol yavrum. Börek ocaktan çıkınca ilk lokma Hasan’ın olur.", then="n41")
N(d, "n40b", AYS, "Haklısın; Efes bir kapıdır, önce o açılsın.", then="n41")
N(d, "n41", AYS, "Al şunu: bu hafta incirden kalan. Yol parası; sofradan aç, cepten boş kalkma.", eff=[gold(50)], then="n42")

# --- Sahne 3: sandığın mührü
N(d, "n42", NAR, "Avluya çıkarsın. Araba çatının altında, üç sandık yağmurlukla örtülü; Defne beygirin yanında, yemini veriyor ama kulağı sende.",
  then="n43", scene=("3", "Sandığın mührü"))
N(d, "n43", NAR, "Cebindeki kâğıt ağırlaşıyor. İki yol var; ikisinin de bedeli yazılmamış.",
  ch=[C("Kâğıdı Defne’ye göster: ‘Muhafızlar sandıklarını izliyor.’ (Sorusuz güven)", "n44g", tone="hikmet"),
      C("Arabaya ben eşlik ederim; Muhafız yaklaşırsa önce bana uğrasın.", "n44gy", tone="yigitlik"),
      C("Kâğıdı sakla; arabayı gizlice izle. (Güven kırılabilir; gerçek hızlanır)", "n44t", tone="kurnazlik")])
N(d, "n44g", NAR, "Kâğıdı Defne’ye uzatırsın. Okurken yüzü kıpırdamıyor; yalnız parmakları kâğıdın kenarını ezip bırakıyor.",
  eff=[flag("flag_defne_guven"), rel(DEF, 8)], then="n45g")
N(d, "n44gy", NAR, "Kâğıdı ve niyetini birlikte uzatırsın. Defne kâğıdı okuyup gülümsemeye yakın bir şey kıpırdatıyor yüzünde.",
  eff=[flag("flag_defne_guven"), rel(DEF, 8)], then="n45g")
N(d, "n45g", DEF, "Bana vermek zorunda değildin. Verdin. Karşılığında bir şey göstereceğim: sormadan.", then="n46g")
N(d, "n46g", NAR, "Ortadaki sandığın kapağını bir karış kaldırıyor. Payandada yeşil mum mühür: bir sıra deve, en öndekinin boynunda tek nokta.",
  eff=[clue("clue_tonik_kekik_muhur")], then="n47g")
N(d, "n47g", DEF, "Yüzüğünün iç yüzü… Ben söylemedim; sen gördün. Gerisi zamanı gelince; sözüm sözdür.", then="n50")
N(d, "n44t", NAR, "Kâğıdı cebinde saklarsın. Şafakta araba kalkınca Eleni’yle uzaktan izliyorsunuz; Defne dönüp bakmıyor, ama yürüyüşü yavaşlıyor.",
  eff=[flag("flag_defne_takip"), rel(DEF, -8)], then="n45t")
N(d, "n45t", ELE, "Kerteriz almak gemicinin işi, yabancı; ama kerterize alınan da seni görür. Handa duracaklar; arkadan süzül.", then="n46t")
N(d, "n46t", NAR, "Han avlusunda araba durunca sandıkların arkasına süzülürsün. Payandada yeşil mum mühür: bir sıra deve, en öndekinin boynunda tek nokta.",
  eff=[clue("clue_tonik_kekik_muhur")], then="n47t")
N(d, "n47t", DEF, "Kekik izini hep belli eder; ben de seni gördüm. Kızmadım, kapandım. Gördüğünü kimseye söyleme.", then="n50")
N(d, "n50", NAR, "Yağmur kesiliyor. Kekik kokusu avluda asılı kalıyor; yarın bu koku seni Efes’in kapısına kadar izleyecek.",
  route=[dict(cond=c_flag("flag_defne_takip"), next="n51a"), dict(cond=None, next="n51b")])
N(d, "n51a", ELE, "Rota kısaldı, güven de kısaldı. Kerteriz ucuzdur, yabancı; bedelini sonra ödersin.", then="n52")
N(d, "n51b", ELE, "Sormadan güvendin. Kaç vakit dayanır bilmem; ama bugün dümen düz.", then="n52")
N(d, "n52", NAR, "Sandıklardan birinde Murad’ın kekik mührü var.", eff=[done("sp_31_zeytin_sofrasi")])


# =====================================================================================================
# PERDE 32 — Büyük Koğuş (ORTA NOKTA · R6: uyuyanlar kefil; yüzlerce ak damga; Nusret’in defteri; tonik sandıkları = Murad’ın ağı; ‘güvenmemek de bir bedel mi?’)
# =====================================================================================================
d = new("dlg_sp32_buyuk_kogus", "sp32", NUS, "sp_32_buyuk_kogus", "Büyük Koğuş", "node_efes", "n01",
        "Efes Şifaiyesi’nin Büyük Koğuşu: yüzlerce yatak, aynı anda yanıp sönen ak damgalar; Ayşe Hasan’ı, Eleni Kostas’ı bulur (‘fenere yağ almaya geldiğimi sanıyordu’); "
        "Nusret’in defteri: sütunlar YATAK · KEFİL · AHİT · BEDEL, Başkâtip’in parafı, rakam okuyuşu (yüz yirmi dokuz); R6 = uyku hastalığı yok, kefiller uyuyor; "
        "yük masası: on dört tonik sandığı (Murad’ın ağı uyuyanları yaşatıyor, makineye yağ oluyor); dört ses: güvenmemek de bir bedel mi; "
        "kanca: ‘Bir kefili uyandırırsak kimin ahdi yanar?’",
        mode="solo_ic")
N(d, "n01", NAR, "Efes Şifaiyesi’nin Büyük Koğuşu eski bir bazilikanın tonozları altında. Duvarda solmuş bir fresk: yedi genç, bir mağara, yedisi de uykuda.",
  eff=[cue("efes_kogus"), clue("clue_buyuk_kogus")], then="n02", scene=("1", "Koğuş turu"))
N(d, "n02", NUS, "Efes’in uyuyanlara hep bir yatağı olmuştur. Biz yalnızca geleneği sürdürüyoruz.", then="n03")
N(d, "n03", NAR, "Kadı Nusret freskin önünde, bir müşteriyi vitrine getirir gibi duruyor. Ayşe, Eleni ve sen sessizce arkasında yürüyorsunuz.", then="n04")
N(d, "n04", NUS, "Hukuken ziyaret günü; hukuken herkesin görmeye hakkı var. Buyurun, ama sessiz olun: huzur bir hizmettir.", then="n05")
N(d, "n05", NAR, "Sıra sıra yüzlerce yatak; her yatağın başında küçük bir kandil, her yatakta bir uyuyan. Yastıklar düzgün, gömlekler ütülü.", then="n06")
N(d, "n06", NAR, "Her uyuyanın açık avucunda, aynı yerde, süt rengi soluk bir iz. Kandil sanırsın; sonra izler nabız gibi, hepsi aynı anda yanıp sönüyor.",
  eff=[clue("clue_ak_damga_hepsi")], then="n07")
N(d, "n07", NAR, "Yüzlerce avuç, tek bir kalbin ritmiyle. Gözün nereye gidecek?",
  ch=[C("Yatakları say. Sayı da bir tanıktır.", "n08h", tone="hikmet"),
      C("Avuçlara bak: iz çizgiye aynı yerden mi düşmüş?", "n08k", tone="kurnazlik"),
      C("Ayşe’nin yanında yürü; omzun omzuna değsin.", "n08m", tone="merhamet", eff=[rel(AYS, 3)])])
N(d, "n08h", NAR, "Saymaya başlarsın; dokuz yüzü geçince bırakırsın. Sayı büyüdükçe adlar küçülüyor; ikisini birden tutamıyorsun.", then="n09")
N(d, "n08k", NAR, "Hepsi yaşam çizgisinin üstünde, parmak boyu. Aynı elden çıkmış bir imza gibi: biri yazmış, hepsine.", then="n09")
N(d, "n08m", NAR, "Ayşe’nin omzuna omzunu değdirirsin; kadın başını sallıyor ama adımları yine de hızlanıyor.", then="n09")
N(d, "n09", NAR, "Ayşe sıraların arasında bir yüz arıyor; buluyor, adımları yavaşlıyor. Hasan: yastığa bırakılmış gibi, gömleği düzgün, avucu açık.", then="n10")
N(d, "n10", NAR, "Ayşe Hasan’ın elini tutuyor. Avucundaki iz, onun dokunuşunda bir kez daha parlıyor.", then="n11")
N(d, "n11", AYS, "Beni tanıyor.", then="n12")
N(d, "n12", NUS, "Hepsi tanır, hanımefendi; kimse uyanmaz. Bu hastalığın en merhametsiz yanı.", then="n13")
N(d, "n13", NAR, "Ayşe başucuna incir reçeli kavanozunu bırakıyor; kapağını açmıyor, yalnız Hasan’ın avucunun yanına koyuyor.",
  ch=[C("Böreği başucuna bırak. (1 sıcak Sivas böreği)", "n13a", tone="merhamet", cond=c_item("item_sivas_boregi", 1),
        lock="[1 sıcak Sivas böreği gerekir]"),
      C("Ayşe’yi yalnız bırakma; bir adım geride bekle.", "n13b")])
N(d, "n13a", NAR, "Böreği reçelin yanına koyarsın. Ayşe gözlerini kapatıyor; ‘Hasan sıcağı severdi’ demek istiyor, diyemiyor.",
  eff=[take("item_sivas_boregi", 1), rel(AYS, 4)], then="n14")
N(d, "n13b", NAR, "Bir adım geride beklersin. Ayşe’nin omuzları titremiyor; yalnız parmakları Hasan’ın parmaklarını bırakmıyor.", then="n14")
N(d, "n14", NAR, "Üç yatak ötede Eleni bir yatağın başında; ellerini arkasına bağlamış, sallanan bir güverteye karşı dengesini korur gibi.", then="n15")
N(d, "n15", NAR, "Yatakta Kostas: yüzü düzgün, sakalı kısa, avucu açık; iz aynı yerde, aynı ritimde.", then="n16")
N(d, "n16", ELE, "Nusret Efendi fenere yağ almaya geldiğimi sanıyordu. Ben Kostas’ın yatağının kirasını getiriyordum.", then="n17")
N(d, "n17", NUS, "Biliyordum, Kaptan. Hukuken bilmem gerekmiyordu; deftere ‘hayırsever’ yazdım, vicdanıma da ‘sonra’ dedim.", then="n18")
N(d, "n18", ELE, "Güvertede yerin duruyor, Kostas. Dümen sende; ben yalnız tutuyorum.", then="n19")
N(d, "n19", NUS, "Defteri göstereyim. Yazılı olan hukuken söylenmiş sayılır; sözlü olan unutulur.", then="n20")

# --- Sahne 2: Nusret’in savunması (solo_mono: rakam okur)
N(d, "n20", NAR, "Koğuşun ortasında bir okuma masası. Nusret kalın bir defteri açıyor; sayfaların kenarı kırmızı balmumuyla mühürlü.",
  then="n21", scene=("2", "Nusret’in savunması"))
N(d, "n21", NUS, "Hastalarımız huzurla yatıyor. Yatak bedelini ailesi öder; ödeyemeyenin yatağı kapanır.", then="n22")
N(d, "n22", NUS, "Kapanan yatak, kimsenin uyanması demek değildir: uykusu beslenmeden sürer. Biz bu insanları ölümden tutuyoruz.", then="n23")
N(d, "n23", NUS, "Kadınlar için, çocuklar için, kimsenin bilmediği bir borcun karşılığında. Siz buna makine diyeceksiniz. Ben hizmet diyorum.", then="n24")
N(d, "n24", NAR, "Defterin kapağında sola yatık bir paraf: Gülek Hanı mahzenindeki defterlerin aynısı. Nusret ona bakmıyor; elleri sayfada.", then="n25")
N(d, "n25", NUS, "Bu defter bütün Şifaiyelerin: Sivas, Ankara, Samsun, Efes. Başkâtip’in parafı kapatır; ben hukuken uygularım.", then="n26")
N(d, "n26", NAR, "Sütun başlıkları: YATAK, KEFİL, AHİT, BEDEL. ‘Hasta’ diye bir sütun yok.", eff=[clue("clue_nusret_ziyaret")], then="n27")
N(d, "n27", NAR, "Her satırın sonunda küçük bir ak damga çizimi ve bir yatak numarası. Hiçbir satır ‘uyandırma’ masrafı yazmıyor.", then="n27b")
N(d, "n27b", NAR, "En eski altı satırın AHİT sütununda yalnız üç sözcük var, hepsinde aynı: ‘aç doyana dek’. KEFİL sütunu bu satırlarda boş.", then="n28")
N(d, "n28", NAR, "Uyku hastalığı yok. Yatan her adam bir ahdin kefili; ahit bozulunca uyuyor. Yüzlerce kefil, yüzlerce bozulmuş söz.",
  eff=[flag("flag_kogus_goruldu")], then="n29")
N(d, "n29", NUS, "Yüz seksen yedi: hayırsever, her ay. İki yüz on iki: Aydın’dan, bedel düzenli. Üç yüz kırk: Ankara, ayda on iki akçe, bu ay gecikmiş.", then="n29b")
N(d, "n29b", NAR, "Ankara, ayda on iki akçe: Selma’nın babası. Bir rakamın arkasından bir yüz çıkıyor; Selma’yı hatırlıyorsun.", then="n30")
N(d, "n30", NUS, "Her rakam bir isimdir, hanımefendi; ben isimleri ezberlemem, rakamları okurum. İsimlerle yaşanmaz.", then="n31")
N(d, "n31", NAR, "Bir rakamda sesi takılıyor. Gözlüğünü çıkarıp siliyor; cam zaten temizdi.", then="n32")
N(d, "n32", NUS, "Yüz yirmi dokuz. Usulüne uygun yazmıştım. Neyse… devam etmeyelim.", then="n33")
N(d, "n33", NAR, "Eleni’nin çenesi sertleşmiş; Ayşe defterde Hasan’ın numarasını arıyor. İkisi de sana bakıyor.",
  ch=[C("Bedel yalnız ailelere mi yazılı?", "n34", tone="merhamet", eff=[rel(NUS, 2)]),
      C("Uyuyanlar kimin için uyuyor, Efendi?", "n34", tone="hikmet"),
      C("Bu defteri başka bir yerde okutacağım.", "n34", tone="yigitlik", eff=[rel(NUS, -3)])])
N(d, "n34", NAR, "Nusret cevap vermez. Defteri kapatır; sonra kapağı yeniden açıp çok yavaş bir sayfa çevirir, gözü sayfada değil.", then="n35")
N(d, "n35", NUS, "Yalan söylemedim, efendim; yalnızca her şeyi söylemedim.", then="n36")
N(d, "n36", AYS, "Üç yıl ‘hasta’ dedim. Hasta değilmiş; kefilmiş. Kime kızacağım, yavrum: sana mı, ona mı, kendime mi?",
  ch=[C("Bana kız. Yarısını biz de yeni öğrendik.", "n37m", tone="merhamet", eff=[rel(AYS, 4)]),
      C("Öfken kapıya gitsin: Nusret’in, düzenin kapısına.", "n37y", tone="yigitlik", eff=[rel(AYS, 2), rel(NUS, -2)]),
      C("Kızma, sor. Soru öfkeden uzun yaşar.", "n37h", tone="hikmet", eff=[rel(AYS, 3)])])
N(d, "n37m", AYS, "Kızamam sana, yavrum; sen de yeni öğrendin. Ama bundan sonra yarım yarım söyleme.", then="n40")
N(d, "n37y", AYS, "Kapı o kapı; ama tokmak elimde değil. Bulacağım yavrum: tokmağı da, kapıyı da.", then="n40")
N(d, "n37h", AYS, "Soru… evet. Üç yıl sormadığım soruları bu gece bir bir yazacağım.", then="n40")

# --- Sahne 3: tonik sandıkları (R6’nın ikinci yarısı)
N(d, "n40", NAR, "Koğuşun arka kapısında bir yük masası. Defne arabayı yanaştırmış; on dört sandık sıra sıra duruyor. Sen iki sandığın kulpunu tutuyorsun.",
  then="n41", scene=("3", "Tonik sandıkları"))
N(d, "n41", NAR, "Sandıklar kekik yeşili mumla mühürlü; kapaklarda yanık bir damga: bir örs, üç çizgi. Murad’ın usta damgası.", then="n42")
N(d, "n42", DEF, "Taşıyıcı payı. Şişe bedelsiz; yük taşıyan el aç kalmaz.", eff=[gold(60)], then="n43")
N(d, "n43", NAR, "Defne bir şişeyi burnuna tutuyor: kekik, ay çiçeği, bir damla bal. Elleri ayıklayacak yaprak bulamıyor.",
  route=[dict(cond=c_flag("flag_defne_takip"), next="n44t"), dict(cond=c_flag("flag_defne_guven"), next="n44g"), dict(cond=None, next="n44g")])
N(d, "n44g", DEF, "Sana söyleyecektim; söyleyemedim. Yük masasından öteye hiç girmedim: burayı ilk kez görüyorum.", then="n45")
N(d, "n44t", DEF, "Peşimden geldiğini biliyordum; kekik kokusu insanı ele verir. Yük masasından öteye girmedim: burayı ilk kez görüyorum.", then="n45")
N(d, "n45", DEF, "On dört sandık. Her kış. Ben hazırladım… ne işe yaradığını bilmeden. Bilmek istemeden, daha doğrusu.", then="n46")
N(d, "n46", NAR, "Murad’ın ağı yıllardır uyuyanları yaşatıyor. Yatak bedelleri düzenli ödeniyor, düzen kesintisiz işliyor. İyilik, makineye yağ olmuş.", then="n47")
N(d, "n47", NAR, "Defne şişeyi masaya bırakıyor. İçinde dört ses aynı soruyu soruyor: kimseye güvenmemek bunca uykudan kurtarır mıydı?",
  then="n48")
N(d, "n48", NAR, "Hikmet: ‘Hayır. Murad kimseye güvenmedi; ağı yatakları besledi, yatakları çoğalttı. Sır da bir kefildir; bedelini başkası öder.’", then="n49")
N(d, "n49", NAR, "Merhamet: ‘Biri uyandırılırsa kimin nefesi kesilir? Yüzlerce yüze bakmak, tek bir yüze bakmaktan zordur.’", then="n50")
N(d, "n50", NAR, "Kurnazlık: ‘Defterdeki paraf, kırmızı mum: aynı el. Makine tek elin işi; elin sahibi sayıyı biliyor.’", then="n51")
N(d, "n51", NAR, "Yiğitlik: ‘Biri uyanmalı. Hasan, Kostas, Sedef, Selma’nın babası… Sıra aramak, uyandırmamak için bahanedir.’", then="n52")
N(d, "n52", NAR, "Aynı soru dört yana çekiliyor. Hangi sesin omzuna yaslanacaksın?",
  ch=[C("Hikmet’in sesine.", "n53a", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Merhamet’in sesine.", "n53b", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("Kurnazlık’ın sesine.", "n53c", tone="kurnazlik", eff=[trait("kurnazlik", 2)]),
      C("Yiğitlik’in sesine.", "n53d", tone="yigitlik", eff=[trait("yigitlik", 2)])])
N(d, "n53a", NAR, "Güvenmemek korumadı; yalnız bedeli başkasına yazdı. Bunu bilmek, kendi yalanını ilk kez tersinden okumaktır.", then="n60")
N(d, "n53b", NAR, "Uyandırmanın bedeli de sevenlerin avucunda. Merhamet, yüzlerce yüzü tek tek tutmayı göze almak demektir.", then="n60")
N(d, "n53c", NAR, "Elin izini sürersen sayıya varırsın; sayıyı bulduğunda kapı kendiliğinden aralanır.", then="n60")
N(d, "n53d", NAR, "Sıra aramak bahanedir. Yarın bir yatak seçeceksin; ama önce kimin ahdinin yandığını bilmen gerek.", then="n60")
N(d, "n60", NAR, "Eleni koğuşun kapısında duruyor; ağır bir limana girerken konuşan biri gibi.", then="n61")
N(d, "n61", ELE, "Bir kefili uyandırırsak kimin ahdi yanar?", then="n62")
N(d, "n62", NAR, "Kimse cevap vermez. Soru, sorulduğu andan itibaren hikâyenin geri kalan yarısıdır.", eff=[done("sp_32_buyuk_kogus")])


# =====================================================================================================
# PERDE 33 — Kıyı Feneri Lensi (Kapı V · Vakit; alchemy 28 sınavı; Parça V; Eleni’nin kefaleti; Nusret fener kefil adı; Boz Ömer ateşleri)
# =====================================================================================================
d = new("dlg_sp33_kiyi_feneri_lensi", "sp33", ELE, "sp_33_kiyi_feneri_lensi", "Kıyı Feneri Lensi", "node_soke_hani", "n01",
        "Söke Hanı’ndan kıyıya: sis, sönük fener, çatlak lens; Eleni’nin tek tuttuğu nöbet (‘fener tek başına yanmaz’); Belkıs’ın yılan-pulu şeridi (‘Kapıların ahdi tek ahittir’); "
        "Nusret’in fener primi tebliği (bu gece kefil adı yoksa ‘kaçak ışık’). Simya sınavı: Civa Rüzgârı ×1 ısıtır, Kızıl Şifa ×2 soğutur; ısınırken sohbet (gurur → vakit). "
        "Parça V halkadan çıkar (‘süresi yazılmayan söz vakti yutar’); Eleni’nin kefaleti: ‘Vakit, verilen sözün para birimi’. Nusret kefil adını yazar; Boz Ömer’in ateş zinciri. "
        "Kanca: ‘Uyuyanları uyandırmak için Bedesten’e gitmeliyiz.’",
        mode="ikili")
N(d, "n01", NAR, "Söke Hanı’ndan kıyıya yarım gün yol. Sis denizden yürüyerek geliyor; taş fener kulesinin tepesi görünmüyor.",
  eff=[cue("kiyi_feneri")], then="n02", scene=("1", "Kıyı Feneri: çatlak lens, deniz sisi"))
N(d, "n02", ELE, "Üç gece sis, üç gece karanlık. Beş gemi kerteriz bulamayıp pruvayı açığa çevirdi. Yirmi altı basamak: say, yoksa düşersin.", then="n03")
N(d, "n03", NAR, "Tepede lens: bronz kenet halkasının içinde koca bir cam göz; tam ortasından kıl gibi bir çatlak geçiyor. Kandil soğuk, fitil kararmış.", then="n04")
N(d, "n04", ELE, "Nöbet iki kişiyle tutulur: biri bekler, biri uyur. Kostas’tan beri yalnız tuttum. Üç gece önce göz kapağım indi, fitil söndü, cam soğudu.", then="n05")
N(d, "n05", ELE, "Soğuk cam kırılır. Güvertede hata bağışlanır; fenerde bağışlanmaz.",
  ch=[C("Nöbeti paylaşmak ayıp mı, Kaptan? (Eleni çenesini sıkar)", "n06m", tone="merhamet"),
      C("Çatlak derin mi, yüzeyde mi? Dokunmadan söyle.", "n06h", tone="hikmet"),
      C("Çatlak lensle yakarım. Fitili ver. (Cam patlayabilir)", "n06y", tone="yigitlik"),
      C("Fener primi kimin adına yazılı? Önce kâğıdı çözelim.", "n06k", tone="kurnazlik")])
N(d, "n06m", ELE, "Ayıp değil; zor. ‘Yardım isteyen kaptan dümeni bırakır’ derler. Yalan; ama yirmi yıl o laf güvertemde yaşadı.", eff=[rel(ELE, 2)], then="n07")
N(d, "n06h", ELE, "Dokunma; cam dokunuşa küser. Derin değil ama uzun. Uzun çatlak yavaş yürür, bir gece ansızın bitirir.", then="n07")
N(d, "n06y", ELE, "Cesaret güverteye yakışır; cam başka terbiye ister. Fitil bende kalır, kule yanmasın.", eff=[rel(ELE, 1)], then="n07")
N(d, "n06k", ELE, "Kefil adı boş. Önce cam, sonra kâğıt: ışık yanmadan kimse benimle hukuk konuşmasın.", then="n07")
N(d, "n07", NAR, "Köşede lensin eski tahta kutusu. Kapağına yılan pulu desenli yeşil bir şerit dikilmiş; üstünde tek satır yazı var.", then="n08")
N(d, "n08", ELE, "Toros’tan bir kervancı bırakmış: ‘Kapıların ahdi tek ahittir.’ Anlamadım. Denizci kapıyı bilmez; kapıdan geçer, o kadar.", then="n09")
N(d, "n09", NAR, "Pulların dizilişi Mersin’deki mağarayı hatırlatıyor: Belkıs’ın işi. Altı kapının altı ahdi var; ‘tek ahit’ ne demek?", then="n10")
N(d, "n10", NAR, "Kule kapısında nal sesi. Sisten çıkan Kadı Nusret, atından inerken gözlüğünü siliyor; elinde kırmızı mumlu bir tebliğ var.", then="n11")
N(d, "n11", NUS, "Hukuken tebliğ, Kaptan: fener primi, üçüncü ihtar. Kefil adı yazılı olmayan fener bu gece yanarsa ‘kaçak ışık’ sayılır.", then="n12")
N(d, "n12", ELE, "Bu gece yanacak. Yanan fenere mum yapışmaz, Kadı. Kal; kulede tanık gerekir, hukuk da tanıkla yazılır.", then="n13")
N(d, "n13", NUS, "Kalırım. Tebliğ hukuken yapılmış sayılır; tanıklık ayrı iş. Fener yanarsa… konuşuruz.", then="n14")
N(d, "n14", ELE, "Gün batımına kaç vakit var, bakalım. Isıtırsın, soğutursun, beklersin. Lens vakit ister; bol ister.", then="n20")

# --- Sahne 2: alchemy sınavı (Civa Rüzgârı ısıtır, Kızıl Şifa soğutur; ısınırken sohbet)
N(d, "n20", NAR, "Kulenin ocak odası demirci ocağına benziyor; ağzı lensin halkasına bakıyor. Kum, kül, kireç: cam dökümünün üç harcı hazır.",
  then="n21", scene=("2", "Lens onarımı: ısıt, soğut"))
N(d, "n21", ELE, "Cam vakti tutar: ısıyı da, hatayı da. Hızla ısıtılır, yavaş soğutulur. Sıra karışırsa lens patlar, kulenin yarısı da gider.", then="n22")
N(d, "n22", NAR, "Tezgâhta iki sıra boş yer bekliyor. Önce ısıtmak için ne koyacaksın?",
  ch=[C("Isıtmaya hazırım. (Simya 28; 1 Civa Rüzgârı iksiri)", "n23", cond=AND(c_skill("alchemy", 28), c_item("item_pot_hiz", 1)),
        lock="[Simya 28 ve 1 Civa Rüzgârı iksiri gerekir]"),
      C("Henüz değil.", "n22x")])
N(d, "n22x", ELE, "Cam bekler, beklemeyi bilir. Civa Rüzgârı için üç dağ kekiği, bir bakır cevheri; simya yirmi sekizi bulunca dön.", eff=[bekle()])
N(d, "n23", NAR, "Civa Rüzgârı şişede berrak; içinde bir kıpırtı var: ısıyı rüzgâr gibi ocağın dibine taşıyacak. Sıra soğutmada.", then="n24")
N(d, "n24", NAR, "İkinci sıra: ısı yükselince cam kendi yarasını açar; kapatacak olan Kızıl Şifa.",
  ch=[C("Soğutmaya da hazırım. (2 Kızıl Şifa iksiri)", "n25", cond=c_item("item_pot_sifa", 2), lock="[2 Kızıl Şifa iksiri gerekir]"),
      C("Henüz değil.", "n24x")])
N(d, "n24x", ELE, "Soğutmasız ısı yangındır. Kızıl Şifa için iki dağ kekiği yeter; ocağa vakit ayır, iki şişeyle dön.", eff=[bekle()])
N(d, "n25", NAR, "Ocak önce kızıla, sonra beyaza dönüyor. Civa Rüzgârı ısıyı kaldırdıkça cam, bir nefes tutuyor gibi; çatlak karıncalanıyor.",
  eff=[take("item_pot_hiz", 1), take("item_pot_sifa", 2), startq("q_ustalik_cam")], then="n26")
N(d, "n26", ELE, "Kaç vakit var elinde? Isı iyi giderse üç nefes, kötü giderse bir ömür. Konuş; susarsak süre uzar.", then="n27")
N(d, "n27", NAR, "Ocağın uğultusu konuşmayı kolaylaştırıyor. Eleni gözünü camdan ayırmadan bekliyor. Ne söylersin?",
  ch=[C("Kostas’tan söz et, Kaptan.", "n28m", tone="merhamet"),
      C("Fener kimin için yanıyor?", "n28h", tone="hikmet"),
      C("Gururun ocaktan sıcak; bir kere indir.", "n28y", tone="yigitlik"),
      C("Ücretli bir ikinci nöbetçi tut. Borç değil, iş.", "n28k", tone="kurnazlik")])
N(d, "n28m", ELE, "Kostas yelkeni toplardı, ben dümeni tutardım. Yelkenci uyudu, dümeni bırakamadım; nöbet de tek kaldı.", eff=[rel(ELE, 3)], then="n29")
N(d, "n28h", ELE, "Gemiler için. Sonra düşünürsem Kostas için: fener onun nöbetiydi, ben ikinci nöbetçiydim. Öyle başlamıştı.", eff=[rel(ELE, 3)], then="n29")
N(d, "n28y", ELE, "Güvertede kimse bana böyle konuşmaz; ocakta olur. İyi çalışıyorsun dersem şaşırma; kötü kaptan olduğumu da eklerim.", eff=[rel(ELE, 2)], then="n29")
N(d, "n28k", ELE, "Ücretli… Parası belli, ucu belli: borca benzemiyor. Hesabı bu gece yaparım; gurur da biraz kâğıt ister.", eff=[rel(ELE, 2)], then="n29")
N(d, "n29", NAR, "Cam beyazlıyor. Kızıl Şifa’yı çatlağın iki ucundan akıtıyorsun; cam sızlıyor, kenarlar birbirine doğru uzanıyor.", then="n30")
N(d, "n30", ELE, "Şimdi bekle. Beklemek de iştir. Acele işleyen çabuk unutur; unutulan işi dalga hatırlatır.", then="n31")
N(d, "n31", NAR, "Gün batmaya az var. Cam nasıl soğuyacak: sabırla mı, çabukça mı, elinle mi, yoksa yalnız bekleyerek mi?",
  ch=[C("Gün batımına dek bekle. (Cam ağır soğur, sağlam kapanır)", "n32h", tone="hikmet"),
      C("Islak keten sar, soğutmayı hızlandır. (Çıtırdar; kıl iz kalır)", "n32k", tone="kurnazlik"),
      C("Çatlağı çıplak elle sıkıştır. (Elin yanar; cam hızla kapanır)", "n32y", tone="yigitlik"),
      C("Eleni’yle yan yana bekle; konuşma, yalnız bekle.", "n32m", tone="merhamet", eff=[rel(ELE, 3)])])
N(d, "n32h", NAR, "Ocağı ağır ağır sönmeye bırakıyorsun; elini çatlağa dokunmadan yaklaştırıp çekiyorsun. Gün batarken cam ilk ışığı su gibi içiyor.", then="n33")
N(d, "n32k", NAR, "Islak ketene sarılan lens bir kez çıtırdıyor, tutuyor. Çatlak saç teli kalınlığında bir iz olarak kalıyor; ışığı bozmuyor.", then="n33")
N(d, "n32y", NAR, "Avucun cama yapışıp yanıyor; çatlak elinin altında kapanıyor. Eleni sessizce ıslak bir bez uzatıyor.", then="n33")
N(d, "n32m", NAR, "İkiniz de ocağa bakıyorsunuz. Gün batarken Eleni’nin omzu omzuna değiyor; çekilmiyor, siz de çekilmiyorsunuz.", then="n33")
N(d, "n33", NAR, "Cam kapanıyor. Kenet halkası, soğudukça kendiliğinden gevşiyor.", then="n40")

# --- Sahne 3: Parça V ve Eleni’nin kefaleti
N(d, "n40", NAR, "Halkanın içinde saç teli kalınlığında bir oluk açılıyor; oluktan deniz camı rengi, kum saati biçimli bir parça avucuna kayıyor: Parça V.",
  then="n41", scene=("3", "Parça V ve kefalet"))
N(d, "n41", NAR, "Halkanın iç yüzünde ince bir yazı: ‘Süresi yazılmayan söz, vakti yutar.’ Süre belli olmayan ahit, ahit değil; tuzaktır.",
  eff=[clue("clue_vakit_halka")], then="n42")
N(d, "n42", ELE, "Babam derdi: fener bekçisi iki şeyi bilir; ne zaman yakacağını, ne zaman söndüreceğini. Sonsuz yanan ışık gemiyi kurtarmaz, gözü kör eder.", then="n43")
N(d, "n43", NAR, "Eleni lensin yanına çıkıyor; elleri arkasında değil, ilk kez önünde. Sesi kuleyi doldurmadan, ağırlığıyla konuşuyor.",
  route=[dict(cond=c_rel(ELE, 30), next="n43a"), dict(cond=None, next="n43b")])
N(d, "n43a", ELE, "Tayfa, şahit ol. Vakit, verilen sözün para birimi: altın harcanır, söz harcanmaz; vakit ikisini de öder.", then="n44")
N(d, "n43b", ELE, "Yabancı, şahit ol. Vakit, verilen sözün para birimi: altın harcanır, söz harcanmaz; vakit ikisini de öder.", then="n44")
N(d, "n44", ELE, "Kefalet üç sözdür. Bir: rızam var, kimse zorlamadı. İki: bedelini biliyorum, kimse saklamadı.", then="n45")
N(d, "n45", ELE, "Üç: fener, hiçbir geminin karanlıkta tek başına çapa atmadığı güne dek yanar. O gün gelince söndürürüm; ucunu ben bağlarım.", then="n46")
N(d, "n46", ELE, "Beşinci kapının ahdi bu: ‘Vaktimi verdim; süresi bellidir, ucu açık kalmasın.’ Parça yalnız bunu duyunca uyanır.",
  eff=[flag("flag_kefalet_aydin"), cue("parca_uyandi")], then="n47")
N(d, "n47", NAR, "Parçanın içindeki kum dalga gibi ışıldıyor; duvara saat biçimli bir gölge düşüyor. Eleni’nin avucunda süt rengi, ince bir iz beliriyor.", then="n48")
N(d, "n48", ELE, "Parça V senin. Vaktinden önce satma; vakit satılınca geri alınmaz.", eff=[give("item_parca_vakit", 1)], then="n49")
N(d, "n49", ELE, "Kimseye borcum yok, derdim. Yalandı; borcum varmış, adı vakit. Lens işi için yüz kırk akçe: ücret bu, borç değil.",
  eff=[gold(140), cue("kese_aldin")], then="n50")
N(d, "n50", NAR, "Fitil tutuşuyor; lens ışığı dalgaların üstüne çiziyor. Sis ışığı yutamıyor, kırıp savuruyor. Dalgakıranın ucunda bir kandil cevap veriyor.",
  eff=[cue("fener_yandi")], then="n51")
N(d, "n51", ELE, "Fener yandı. Yirmi yıl tek başıma yaktım; ışık yalnız yanar sandım.", then="n52")
N(d, "n52", NUS, "Fener yanıyor; hukuken bir kefili olmalı. Tebliğe ‘kefil: Eleni, fener bekçisi’ yazarsam ışık kaçak sayılmaz. Yazayım mı, Kaptan?", then="n53")
N(d, "n53", ELE, "Yaz. Mürekkeple yaz, mühürsüz. Adım kurşunla yazılacak bir şey değil.", then="n54")
N(d, "n54", NAR, "Nusret gözlüğünü çıkarıp siliyor; cam zaten temiz. Kalem kâğıda inmeden önce bir an havada kalıyor.", then="n55")
N(d, "n55", NUS, "Koğuştaki ‘hayırsever’ satırı da hukuken doğruydu. Hukuken doğru olan her şey adil midir… Bu soruya henüz cevabım yok.", then="n56")
N(d, "n56", NAR, "Doğuda dağ sırtlarında bir ateş zinciri uzanıyor; sonuncusu üç alev: ikisi uzun, biri kısa.", then="n57")
N(d, "n57", ELE, "Boz Ömer’in ateşleri, sırttan sırta buraya kadar gelir: ‘Kurtlar geçidi açık tutuyor.’ Fenerler konuşur; yeter ki biri yansın.", then="n58")
N(d, "n58", NAR, "Eleni lens halkasını sıvazlıyor; sesinde ilk kez bir ricaya benzeyen bir şey var.",
  route=[dict(cond=c_rel(ELE, 45), next="n59a"), dict(cond=None, next="n59b")])
N(d, "n59a", ELE, "Fenerin yağını, fitilini, nöbetini üç gün benimle tutar mısın? İki kişi yakarsak vakit paylaşılır.", eff=[startq("q_kefalet_aydin")], then="n60")
N(d, "n59b", ELE, "Fener nöbetini seninle tutmayı denemek isterim. Hazır olunca söylersin; kulede yer var.", eff=[pendq("q_kefalet_aydin")], then="n60")
N(d, "n60", ELE, "Uyuyanları uyandırmak için Bedesten’e gitmeliyiz.", eff=[done("sp_33_kiyi_feneri_lensi")])


# =====================================================================================================
# PERDE 34 — Ocak Geceleri: Yedi Uyurlar (Efes anması; M2 ‘Uyuyan Kefiller’ meddah masalı; Kerem’in çoğalan ayrıntıları; Hızır izi 3: yedi çakıl, altısı dizilir)
# =====================================================================================================
d = new("dlg_sp34_ocak_geceleri", "sp34", KER, "sp_34_ocak_geceleri", "Ocak Geceleri: Yedi Uyurlar", "node_efes", "n01",
        "Efes’te Ocak Geceleri anması: kandil duvarı (seksen ailesiz kandil → ocak payı), Konsey meddahının ‘Uyuyan Kefiller’ masalı (M2: ‘kendi rızalarıyla… aç doyana dek’), "
        "Kerem’in çoğalan yol notları; masalın kendi çelişkisi (‘yüz bin kişi doydu’ / ‘aç doyana dek uyuyacak’ → clue_m2_orte). Dört cevap: açık çürütme / kanıtla çürütme / "
        "ailelere destek / yalandan faydalanma. Ateş başında yeşil hırkalı yolcu (Hızır izi 3: yedi çakıl, altısı dizilir; ‘yedinci kim?’). "
        "Kanca: Kerem ‘Yarın İstanbul’a gideceğimi söylemeliyim; yalnız gitmen iyi olmaz.’",
        mode="solo_mono")
N(d, "n01", NAR, "Efes’te Ocak Geceleri. Kandil duvarında dokuz yüz kırk bir kandil; altlarında yatak numarası, bazılarında ailelerin kömürle eklediği bir ad.",
  eff=[cue("ocak_gecesi")], then="n02", scene=("1", "Anma gecesi: Uyuyan Kefiller"))
N(d, "n02", NAR, "Duvarın yaşlı bekçisi sana bir sepet uzatıyor: ‘Ailesi gelemeyen seksen yatak var. Yakana ocak payı: kandil başına bir akçe.’", then="n03")
N(d, "n03", NAR, "Seksen kandili tek tek yakıyorsun. Altlarında yalnız numara; ad yok, kömür yok. Seksen küçük ışık, seksen kimsesiz isim.",
  eff=[gold(80), cue("kese_aldin")], then="n04")
N(d, "n04", NAR, "Ayşe uzaktan Hasan’ın kandilini yakıyor. Eleni yüz seksen yedinci kandilin önünde duruyor; ağzı kıpırdamıyor, eli fitil tutar gibi sakin.", then="n05")
N(d, "n05", KER, "Yol notu: meddah kürsüsü meşe, dört basamak, hayır üç; şal kızıl ya da bordo, kandilde ayırt edilmez. Ocak Geceleri yirmi dört yıllık.", then="n06")
N(d, "n06", NAR, "Kürsüde meddah, arkasında Kızıl Mühür bayrağı. Ön sırada Kadı Nusret gözlüğünü siliyor; kalabalık nefesini tutuyor.", then="n07")
N(d, "n07", NAR, "Meddah: ‘Efes’in dağında bir mağara, mağarada yedi genç; Kara Kış’ın acısını yüklenmiş, kendi rızalarıyla uyumuş.’", then="n08")
N(d, "n08", NAR, "Meddah: ‘Onlar seçilmiştir. Onların uykusu bir lütuftur. Kıtlık bitti; ambarlar doldu; yüz bin kişi doydu.’", then="n09")
N(d, "n09", KER, "Yol notu: ‘rıza’ dedi, ‘lütuf’ dedi. Kürsünün sol ayağı kısa; mum üç dal; saat dokuza çeyrek… elim neden titriyor, bilmiyorum.", then="n10")
N(d, "n10", NAR, "Meddah: ‘Bu yüzden uyuyanları kimse uyandırmaz: uykuları bir ibadettir. Ve bilin ki onlar, aç doyana dek uyuyacak.’", then="n11")
N(d, "n11", NAR, "Kalabalık nakaratı tek ağızdan tekrarlıyor: ‘Aç doyana dek.’ Nusret’in eli gözlüğünde duruyor; cam hâlâ silinmedi.", then="n12")
N(d, "n12", NAR, "Aynı soluk iki şeyi söyledi: ‘yüz bin kişi doydu’ ve ‘aç doyana dek uyuyacak’. İkisi birlikte doğru olamaz; biri örtü.",
  eff=[clue("clue_m2_orte"), flag("flag_m2_dinledi")], then="n13")
N(d, "n13", ELE, "Rıza güvertede sorulur, yatakta sorulmaz. Kostas’a kimse sormadı. Doymuş yüz bin kişi, o yatağı bir gün olsun yoklamış mı?", then="n14")
N(d, "n14", KER, "Dokuz yüz kırk bir kandil, gezgin; iki kez saydım. Meddah ‘yedi genç’ dedi: yedi.", then="n20")

# --- Sahne 2: yalana cevap
N(d, "n20", NAR, "Meddah son nakaratı bekletiyor; kalabalık tekrar etmeye hazır. Biri cevap vermezse bu söz yarın herkesin ağzında gerçek olacak.",
  then="n21", scene=("2", "Seçim: yalana cevap"))
N(d, "n21", NAR, "Ne yaparsın?",
  ch=[C("Kürsüye çık, herkesin önünde karşı çık. (Kalabalık bölünür; kâtip adını yazar)", "n30y", tone="yigitlik"),
      C("Nusret’e AHİT sütununu hatırlat; yalanı kanıtla çürüt.", "n30h", tone="hikmet", cond=c_clue("clue_nusret_ziyaret"),
        lock="[Büyük Koğuş defterini görmek gerekir]"),
      C("Ailelerin yanına otur; yalanı değil yükü paylaş. (Yalan kalır, aileler yalnız kalmaz)", "n30m", tone="merhamet"),
      C("Meddaha katılır gibi yap; kâtibin güvenini kazan. (Yalana ortak olursun)", "n30k", tone="kurnazlik")])
# yiğitlik: açık çürütme
N(d, "n30y", NAR, "Kürsünün önüne çıkıyorsun. ‘Yüz bin kişi doydu dediniz. Doyduysa, kimin uykusu hâlâ sürüyor?’ Kalabalıkta bir nefes kesiliyor.", then="n31y")
N(d, "n31y", ELE, "Güverteye çıktıysan ben de çıkarım. Yüz seksen yedinci kandil Kostas’ın: o da dinliyor.", eff=[rel(ELE, 3)], then="n32y")
N(d, "n32y", NAR, "Kalabalık yarılıyor: bir anne kandilini göğsüne bastırıyor, bir adam sırtını dönüyor. Kürsünün arkasındaki kâtip adını deftere yazıyor.",
  eff=[trait("yigitlik", 3)], then="n33y")
N(d, "n33y", NUS, "Hukuken söz hakkı kürsünündür, efendim; ben yazmak istemedim. Siz tutanağa geçtiniz; ben yalnız tutanağı tutuyorum.",
  eff=[rel(NUS, -3)], then="n40")
# hikmet: kanıtla çürütme
N(d, "n30h", NAR, "Meddah inince Nusret’i kürsünün arkasında buluyorsun. Aklında Büyük Defter’in AHİT sütunu: en eski altı satır, hep aynı üç sözcük.", then="n31h")
N(d, "n31h", NUS, "Doğru hatırlıyorsunuz, efendim: ‘aç doyana dek’. Meddahın nakaratı o satırlardan kopya; kürsü, defterin süsü.", then="n32h")
N(d, "n32h", NAR, "Nusret gözlüğünü siliyor. Yüz yirmi dokuzuncu kandile bakıyor; baktığını sanmıyor.", then="n33h")
N(d, "n33h", NUS, "Hukuken kürsüde yalan yok. Yalnız ‘doydu’ ile ‘uyuyacak’ aynı cümlede durmamalıydı. Bunu bana siz söylettiniz, bilin.",
  eff=[rel(NUS, 3), trait("hikmet", 3)], then="n40")
# merhamet: ailelere destek
N(d, "n30m", NAR, "Kürsüyü bırakıp kandil duvarına iniyorsun. Kömürle yazılmış adlar okunuyor: Hasan, Kostas, Sedef, Selma’nın babası.", then="n31m")
N(d, "n31m", NAR, "Meddah yedi dedi; duvar dokuz yüz kırk bir kandille cevap veriyor. Her aile kendi adını yüksek sesle okuyor; kürsüye kimse bakmıyor.",
  eff=[trait("merhamet", 3)], then="n32m")
N(d, "n32m", NAR, "Kerem bir kandile uzanıyor, elini geri çekiyor. Altında yalnız numara; kömürsüz, adsız. Kimse sormuyor.", eff=[rel(KER, 3)], then="n40")
# kurnazlık: yalandan faydalanma
N(d, "n30k", NAR, "Meddaha katılır gibi başını sallıyorsun. Kürsünün arkasındaki kâtip seni ‘seçilmişlerin ailesi’ sanıp bağış sandığını uzatıyor.", then="n31k")
N(d, "n31k", NAR, "Sandığa bir mum bırakıyorsun; kâtip güvenip sesini alçaltıyor: ‘Metni Başkâtip gönderdi. “Aç doyana dek” kısmına kimse dokunmaz.’",
  eff=[trait("kurnazlik", 3)], then="n32k")
N(d, "n32k", ELE, "Yalan ucuz demirdir: tutar gibi görünür, fırtınada sürüklenir. Kâtiple işin bittiyse gel; ateş soğuyor.", eff=[rel(ELE, -2)], then="n40")
N(d, "n40", NAR, "Anma bitiyor; kalabalık ateşin çevresine çekiliyor. Kandil duvarı sabaha dek yanık kalacak; kürsüden kalan söz herkesin kulağında.",
  eff=[flag("flag_yedi_uyur_cevap")], then="n41")

# --- Sahne 3: ateş başı, Hızır izi 3
N(d, "n41", NAR, "Ateşin halkası dolu; yalnız ışığın bittiği yerde bir boşluk var. Orada yeşil hırkalı bir yolcu duruyor: yine.",
  then="n42", scene=("3", "Ateş başı: yeşil hırkalı yolcu"))
N(d, "n42", NAR, "Hırkasının yeşili ateşte sararmıyor. Elinde tek bardak çay; buhar yukarı değil, ateşe doğru eğiliyor.", then="n43")
N(d, "n43", KER, "Yol notu: yeşil hırka… Sivas’ta mıydı, Er Meydanı’nda mı? Yağmur vardı, hayır, yoktu. Bu adam her yolun ortasında, gezgin.", then="n44")
_c44m = C("Yerini ona bırak; sen ayakta kal. (Soğuk; ama yer onun)", "h_m", tone="merhamet")
_c44y = C("Halkayı sık, ona geniş yer aç. (Homurtu çıkar)", "h_y", tone="yigitlik")
_c44k = C("Yerini koru; uzaktan izle.", "h_k", tone="kurnazlik")
N(d, "n44", NAR, "Halka yolcuya yer vermiyor; kimse itmiyor, kimse çağırmıyor. Ateş ona doğru eğiliyor.",
  ch=[_c44m, _c44y, C("Yolcuya dikkatle bak.", "h_h", tone="hikmet"), _c44k])
N(d, "h_h", NAR, "Yolcu başını kaldırmıyor; ama bardaktaki çay hiç soğumuyor. Kerem’in kalemi kâğıdın üstünde asılı kalmış.", then="n44b")
N(d, "n44b", NAR, "Halka hâlâ ona yer vermiyor. Yolcu bekliyor.", ch=[_c44m, _c44y, _c44k])
N(d, "h_m", NAR, "Yerini bırakıyorsun; yolcu başını kaldırmıyor, ama oturduğu taş ısınıyor. Yanında, kimsenin getirmediği bir bardak çay duruyor.",
  eff=[flag("flag_hizir_3"), trait("merhamet", 4), cue("hizir_iz")], then="n50")
N(d, "h_y", NAR, "Omuzlarını açıyorsun; halka genişliyor, homurtu çıkıyor. ‘Konuk önce,’ diyorsun, sesini yükseltmeden. Halka susuyor; ona geniş yer kalıyor.",
  eff=[flag("flag_hizir_3"), trait("yigitlik", 4), cue("hizir_iz")], then="n50")
N(d, "h_k", NAR, "Yerini koruyorsun. Yolcu bir süre bekliyor; sonra halkanın dışında karanlığa karışıyor. Boş yer soğuk kalıyor.", then="n51b")
N(d, "n50", NAR, "Yolcu yerden yedi çakıl alıyor; altısını külün kenarına yan yana diziyor. Yedincisini avucunda saklıyor, kimseye göstermiyor.", then="n51")
N(d, "n51", NAR, "Meddah ‘yedi genç’ demişti. Çakıllar altı. Yedinci kim? Yolcu kalkıyor; arkasında altı çakıl ve bir boş yer kalıyor.", then="n52")
N(d, "n52", KER, "Yol notu: altı çakıl. Altı. Meddah yedi demişti. Ben yazarım, gezgin; anlamak senin işin.", then="n60")
N(d, "n51b", KER, "Yol notu: yeşil hırka kayboldu. Bir dakika önce… hayır, yarım dakika. Yoksa hiç yok muydu? Ayrıntılar kafamda çoğalıyor.", then="n60")
N(d, "n60", NAR, "Ateş kısılırken Kerem yanına oturuyor; defteri kapalı, kalemi cebinde. Bu kez cümleleri kısa.", then="n61")
N(d, "n61", KER, "Bu gece defterime yazacak ayrıntı bulamadım. Kısa olan doğrudur, derler; bilmem, ben kısa yazmayı hiç öğrenmedim.",
  route=[dict(cond=c_rel(KER, 30), next="n62a"), dict(cond=None, next="n62b")])
N(d, "n62a", KER, "Yarın İstanbul’a gideceğimi söylemeliyim. Yalnız gitmen iyi olmaz.", eff=[startq("q_gonul_kerem"), done("sp_34_ocak_geceleri")])
N(d, "n62b", KER, "Yarın İstanbul’a gideceğimi söylemeliyim. Yalnız gitmen iyi olmaz.", eff=[pendq("q_gonul_kerem"), done("sp_34_ocak_geceleri")])


# =====================================================================================================
# PERDE 35 — Deniz İttifakı: Galata Loncası (KARAR D09: Ahi–denizci / Venedik gölge limanları / barış haritası; Marmara açılır; L6)
# =====================================================================================================
d = new("dlg_sp35_deniz_ittifaki", "sp35", ELE, "sp_35_deniz_ittifaki", "Deniz İttifakı: Galata Loncası", "node_kusadasi", "n01",
        "Kuşadası’nda sabah: Kerem önden İstanbul’a gitmiş (yol notu). Galata Loncası’nın üç kapısı, üç masa: Eleni’nin Ahi–denizci birliği (ortak sandık; ilk satır Kostas’ın yatağı — şartı bükmesi), "
        "Yorgo’nun Venedik gölge limanları (üçüncü anlatışta üç gemi batar; ciddileşince ad: Mustafa), Matteo’nun barış haritası (kefaletini yazılı koyar; ‘İcazet ruhsat değildir’ ilanı). "
        "KARAR D09: ahi_denizci (merhamet +18) / venedik (kurnazlık +18) / baris (hikmet +20). Marmara kapısı açılır; L6: Murad’ın mektubu (peçeli kadın bıraktı).",
        mode="topluluk")
N(d, "n01", NAR, "Kuşadası’nda sabah: iskelede çıplak direkler, martı çığlığı. Kerem’in yatağı boş; masada tek satır: ‘Yol notu: Galata’da görüşürüz.’",
  eff=[cue("kusadasi")], then="n02", scene=("1", "Eleni’nin masası: Ahi–denizci birliği"))
N(d, "n02", NAR, "Galata Loncası İstanbul’a girişi üç kapıdan veriyor; her kapının bir sahibi var. İskelede üç masa kurulmuş: Eleni, Yorgo, Matteo.", then="n03")
N(d, "n03", ELE, "Güverteye çıkmadan konuşma, derler; bu masa güverte sayılır. Birinci kapı benim: Ahi–denizci birliği. Ustalar tunç verir, gemiler yük taşır.", then="n04")
N(d, "n04", ELE, "Ortak bir sandık kurulur; kimse kefilsiz demir atmaz. Zanaatta hızın yüzde on iki artar. Kâr artmaz, ama kimse yalnız kalmaz.", then="n05")
N(d, "n05", NAR, "Eleni ‘sandık’ derken gözü uzağa kayıyor. Şartların bir ucunu elinde saklıyor gibi.",
  ch=[C("Sandığın ilk gideri ne, Kaptan?", "n06h", tone="hikmet"),
      C("Kuralı biz yazarız. Birlik sensiz de kurulur. (Eleni sertleşir)", "n06y", tone="yigitlik"),
      C("Kimse yalnız kalmasın; yeter ki sen de ‘yardım’ de.", "n06m", tone="merhamet"),
      C("Şartları yazıya dök; kâğıt kimseyi bükmez.", "n06k", tone="kurnazlik")])
N(d, "n06h", ELE, "Kostas’ın yatağı. Evet, ortak sandıktan. Şartı kendi lehime büktüm. Bükmeyi biliyorum; yardım istemeyi öğreniyorum.", eff=[rel(ELE, 3)], then="n10")
N(d, "n06y", ELE, "Sensiz kurulur, doğru. Ama ben içinde değilsem fener tek yanar. Güvertede kimse tek başına yelken açmaz; bunu geç öğrendim.",
  eff=[rel(ELE, 1)], then="n06y2")
N(d, "n06y2", ELE, "Sandığın ilk satırı Kostas’ın yatağı. Saklamayacağım.", then="n10")
N(d, "n06m", ELE, "Yardım. Dedim işte; bir daha söyletme, ağzım hâlâ tuz kokuyor. Sandığın ilk satırı Kostas’ın yatağı, bil.", eff=[rel(ELE, 3)], then="n10")
N(d, "n06k", ELE, "Kâğıt bükülmez, yazan bükülür. Yine de yaz: ilk satır Kostas’ın yatak bedeli. Bunu saklamayacağım.", eff=[rel(ELE, 2)], then="n10")

# --- Sahne 2: Yorgo
N(d, "n10", NAR, "İkinci masada Yorgo bir deniz haritasının üstüne oturmuş; ağzında kuru incir, gözünde ışıltı.", then="n11", scene=("2", "Yorgo’nun masası: Venedik gölge limanları"))
N(d, "n11", YOR, "Yârenim! Bir keresinde yedi gemiyle Kara Burun’a girdim: tek fener, sis. Üçü battı, dördü limana girdi; kimse sormadı, ben söylemedim.", then="n12")
N(d, "n12", ELE, "Üçüncüde üç batar, dedin. Dördüncüde dört; sonunda sen kalırsın, hikâyenin dümeninde.", then="n13")
N(d, "n13", YOR, "Gölge limanlar: Kara Burun, Ayı Koyu. Venedik kâğıdıyla giren adını bile söylemez. Pazar kârın yüzde on iki artar; kâr için ad lazım değil.", then="n14")
N(d, "n14", NAR, "Gölge limanda gümrük yok, kayıt yok; pazarlık rahat. Peki kayıt yoksa, kaybolanı kim sayar?",
  ch=[C("Gölge limanda kaybolanı kim sayar, Yorgo?", "n15h", tone="hikmet"),
      C("Hikâyeyi bırak. Kaç gemi gerçekten batmıştı?", "n15y", tone="yigitlik"),
      C("Kayıt yoksa vergi de yok; kârı kim hesaplar?", "n15k", tone="kurnazlik")])
N(d, "n15h", YOR, "Kimse sayamaz. Tayfamdı Mustafa; Kara Burun’a girdi, çıkmadı. Defterde adı yok; ‘kayıp’ diye bir satır bile yok.", then="n16")
N(d, "n15y", YOR, "Bir tane, yârenim. Mustafa; tayfamdı, Kara Burun’dan çıkmadı. Hikâyede üç dedim, çünkü birini söyleyemiyordum.", then="n16")
N(d, "n15k", YOR, "Ben hesaplarım, kâr benim kalemimde. Ama hesap hesapsızı örter: Mustafa. Tayfamdı; Kara Burun’dan çıkmadı, defter de yok.", then="n16")
N(d, "n16", NAR, "Yorgo bir an hikâyesiz kalıyor. Kuru incir ağzında durmuş; harita elinde titremiyor, yalnız sesi alçalmış.", then="n17")
N(d, "n17", YOR, "Bunu hikâye sanma. Pazarlık kolay, hesap ağır: gölge limanın bedeli yazılmaz, ödenir. Seçersen bunu bilerek seç.", then="n20")

# --- Sahne 3: Matteo
N(d, "n20", NAR, "Üçüncü masada Matteo defter değil, kâğıt rulosu açmış: iki limanı da kollayan, tarafsız bir rota.", then="n21", scene=("3", "Matteo’nun masası: barış haritası"))
N(d, "n21", MAT, "Defterime bu rotanın adını ‘barış haritası’ yazdım; bedelini de. Zanaatta yüzde altı, pazarda yüzde altı: kimse tam kazanmaz, kimse ezilmez.", then="n22")
N(d, "n22", NAR, "Matteo şaka yapacakken vazgeçiyor; parmakları hesap yapmayı bırakıyor.", then="n23")
N(d, "n23", MAT, "Ben şunu biliyorum: haritanın her satırına kefilim. Yanlışsa bedelini ben öderim; yazılı, imzalı.", then="n24")
N(d, "n24", NAR, "Masada bir lonca ilanı açık: Ahi Baba’nın Rıfat’a cevabı. Altı çizili tek satır: ‘İcazet ruhsat değildir.’", then="n25")
N(d, "n25", MAT, "Ahiler Konsey’den ruhsat dilemiyor, yoldaş; kendi icazetini taşıyor. Hangisini seçersen seç, bu satırı unutma: yarın pazarlık ondan çıkar.", then="n26")
N(d, "n26", NAR, "Matteo kefaletini masaya koyuyor; hak etmediğini düşündüğü bir ağırlık bu. Ne söylersin?",
  ch=[C("Kefaletini ciddiye alıyorum. Hak edip etmediğini sonra konuşuruz.", "n27m", tone="merhamet"),
      C("Rotanın en zayıf yeri neresi? Önce onu yaz.", "n27h", tone="hikmet"),
      C("Yarım kazanç, yarım yük mü? Bana tam yük ver.", "n27y", tone="yigitlik")])
N(d, "n27m", MAT, "Hak etmediğimi düşünürüm, yoldaş; ama ağırlığı reddetmem. Defterime ‘ciddiye alındı’ yazıyorum. İlk kez.", eff=[rel(MAT, 3)], then="n30")
N(d, "n27h", MAT, "En zayıf yer benim: kefilim, yanılabilirim. Defterin ilk satırına ‘yanılabilirim’ yazdım; dürüst olmak istedim.", eff=[rel(MAT, 2)], then="n30")
N(d, "n27y", MAT, "Yarım kazanç yarım borçtur; yarım borç bile yazılır. Tam yük istersen Eleni’nin masasına bak: orada ağırlık bol.", then="n30")

# --- KARAR D09
N(d, "n30", NAR, "Üç masa, üç kapı. Galata Loncası’nın girişi kalıcı açılır; seçtiğin ittifak her pazarlıkta seninle gelir. Hangisini seçersin?",
  ch=[C("Ahi–denizci birliği. (Zanaat hızı +%12; pazar kârı artmaz)", "n31a", tone="merhamet",
        eff=[flag("flag_galata_ahi_denizci"), trait("merhamet", 18)]),
      C("Venedik gölge limanları. (Pazar kârı +%12; bedeller deftere geçmez)", "n31v", tone="kurnazlik",
        eff=[flag("flag_galata_venedik"), trait("kurnazlik", 18)]),
      C("Barış haritası. (Zanaat +%6, pazar +%6; kimse tam memnun olmaz)", "n31b", tone="hikmet",
        eff=[flag("flag_galata_baris"), trait("hikmet", 20)])])
N(d, "n31a", ELE, "Ortak sandık açıldı. İlk satır Kostas’ın yatağı. ‘Kimseye borcum yok’ demeyi bıraktım; ‘bize borcum var’ demeyi öğreniyorum.", then="n32a")
N(d, "n32a", YOR, "Gölge limanlar bekler, yârenim; liman sabırlıdır. Hikâye daha da.", then="n40")
N(d, "n31v", YOR, "Bir keresinde… yok, bu kez hikâye yok: Kara Burun açık, kâğıt Venedik’ten. İlk gemiyi ben yürütürüm; adını söyleme, yazma.", then="n32v")
N(d, "n32v", ELE, "Gölge limanda bir gemi kaybolursa, adını fenerde ben yazarım, Yorgo. Kimse numarasız batmaz.", then="n40")
N(d, "n31b", MAT, "Ben şunu biliyorum: bu güveni hak etmediğimi düşünüyorum. Yine de imzamı atıyorum; yanılırsam bedelini yazılı öderim.", then="n32b")
N(d, "n32b", ELE, "Haritaya yelken açmam; ama rotaya bakarım. Kefil dediğin dümen gibidir: yanlış çevirirsen hepimiz batarız.", then="n40")
N(d, "n40", NAR, "Galata Loncası’nın kâtibi giriş payını sayıyor: üç yüz akçe. Marmara kıyısı, İznik, Gebze, Bursa: yollar açılıyor.",
  eff=[gold(300), unlock("node_istanbul"), unlock("node_iznik"), unlock("node_gebze_hani"), unlock("node_bursa"), cue("kese_aldin")], then="n41")
N(d, "n41", ELE, "Bir şey daha var. Peçeli bir kadın bıraktı; adını vermedi, kemençe kutusu taşıyordu. Mühür kekik mumu.", then="n42")
N(d, "n42", NAR, "Zarfın kapağında kekik kokulu mum; içinde tek yaprak kâğıt, acele etmeden yazılmış bir mektup.", then="n43")
N(d, "n43", MUR, "Evlat. Bunu yazmak kolay değil… İstanbul’a varınca Bedesten’e git.", style="letter", then="n44")
N(d, "n44", MUR, "Bedesten’de Emine var. Kimseye güvenme; ama Emine’nin tezgâhında bekle. — M.", style="letter", eff=[cue("mektup_l6"), done("sp_35_deniz_ittifaki")])
