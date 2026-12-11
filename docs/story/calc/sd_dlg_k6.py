# -*- coding: utf-8 -*-
"""KISIM 6 · KAPALIÇARŞI (Marmara) — ana hikâye diyalogları P36–P42.
Galata’ya iniş (F2 sahte Hagop mektubu, Zümrüt’ün adı, yatak makbuzu), Matteo’nun kefili (D08), Bedesten mahzeni (Kapı VI),
Zümrüt Hatun’un çayı (D10), Kapalıçarşı mezadı, Gölge’nin yüzü (D15) ve Rehine (D11, L7)."""
from sd_dlg_lib import *  # noqa: F401,F403

KIR = "npc_marmara_hagop_kuzeni"
NUR = "npc_nuri"
MAT = "npc_matteo_conti"
KER = "npc_kerem"

# =====================================================================================================
# PERDE 36 — Galata’ya İniş (Kirkor’un hanı; Nuri’nin üç söylentisi; F2 sahte Hagop mektubu: kuyruksuz ğ + avuç izi; yatak 114 makbuzu)
# =====================================================================================================
d = new("dlg_sp36_galataya_inis", "sp36", KIR, "sp_36_galataya_inis", "Galata’ya İniş", "node_istanbul", "n01",
        "Galata rıhtımı, Kirkor’un hanı (çorba; D09 yankısı; duvarda Hagop’un çerçeveli mektubu); köşe masada Kerem ve Nuri ‘tanışmıyoruz’; Nuri’nin üç söylentisi "
        "(sancak = Hanım Başkâtip İstanbul’da; Muhafız-başı ‘kimseyle konuşmuyor’; Boğaz’da fenersiz kadırga = Ferhat). F2: ‘Zümrüt Hatun’a’ yazılı sahte Hagop mektubu (ad ilk kez), "
        "sınav: kuyruksuz ğ + ak damgasız avuç izi (‘kefaletim ayakta’ ⟂ temiz avuç); Kirkor’un uyarısı, +60; Kerem’in odası: alt kat penceresi, yatak 114 makbuzu; "
        "kanca: ‘Makbuzu görmedin, değil mi?’ — ve gülümser.",
        mode="tanik")
N(d, "n01", NAR, "Galata’ya şafakla iniyorsun. Rıhtım yüz dil, yüz pazarlık; öte yakada, Bedesten’in üstünde kırmızı bir sancak dalgalanıyor.",
  eff=[cue("galata_iskelesi")], then="n02", scene=("1", "Galata rıhtımı: Kirkor’un hanı"))
N(d, "n02", MAT, "Kırmızı sancak. Defterimde kırmızı mürekkep borç demek; şehrin kendine borç yazdığını görmek içimi rahatlatıyor, yoldaş.", then="n03")
N(d, "n03", NAR, "Kerem’in notunda adres yoktu; çorba buharı yolu gösteriyor. Rıhtımın ucundaki hanın kapısı tütüyor.", then="n04")
N(d, "n04", NAR, "Kapıda iri yarı, güleç bir adam kâseleri elden ele veriyor; tezgâhtan her çıkışında birinin avucuna bir şey bırakıyor.", then="n05")
N(d, "n05", KIR, "Kerem’in beklediği misafirler siz olmalısınız! Gel, canım. Çorba iki akçe… yok, dur. Her şeyin bir fiyatı vardır; bu çorbanın dışında.",
  route=[dict(cond=c_flag("flag_galata_ahi_denizci"), next="n05a"),
         dict(cond=c_flag("flag_galata_venedik"), next="n05v"),
         dict(cond=c_flag("flag_galata_baris"), next="n05b"),
         dict(cond=None, next="n06")])
N(d, "n05a", KIR, "Ahi–denizci sandığından geliyorsunuz, duydum. Sandığı olanın sofrası kalabalık olur; fiyatı da öyle, canım.", then="n06")
N(d, "n05v", KIR, "Gölge limandan geliyorsunuz; üstünüzde tuz değil, kâğıt kokusu var. Kâğıdın fiyatı denizinkinden yüksektir, canım.", then="n06")
N(d, "n05b", KIR, "Barış haritasıyla geliyorsunuz. Ben de iki tarafa çorba satarım; barışın fiyatı yüksektir, canım, ama peşin sorulmaz.", then="n06")
N(d, "n06", NAR, "Kâse avucuna oturuyor; Hagop’un bardağıyla aynı sıcaklık. Tezgâhın üstünde çerçeveli, sararmış bir kâğıt asılı; el yazısı tanıdık.",
  eff=[rel(KIR, 3)], then="n06b")
N(d, "n06b", NAR, "‘Kuzen, Galata’da han açmışsın; sağ ol. Kapıyı doğru tut, çorbanın fiyatını sorma. — Hagop.’ Köşeli, sıkı, sabırlı bir el.", then="n07")
N(d, "n07", KIR, "Kuzenim Hagop’un ilk mektubu, tek mektubu. Çerçeveledim. Selamını getirdiysen çorbaya ekmek de koyarım; fiyatı yok.", then="n08")

N(d, "n08", NAR, "Köşe masada Kerem, ince yüzlü bir adamla başbaşa. Seni görünce ikisi aynı anda ayrılıyor; fazla aynı anda.", then="n09")
N(d, "n09", KER, "Gezgin! Bu bey rıhtımda tanıştığım biri: sabah beşe çeyrek vardı, yağmur kesilmişti, adam mavi şemsiyesini kapatıyordu…", then="n10")
N(d, "n10", NUR, "Kimseyle tanışmam, ahbap; yalnız duyarım. Duydum ki… yok, söylememeliyim. Ama sen duydun, ben söylemedim.", then="n11")
N(d, "n11", MAT, "Galata’da kimse kimseyi tanımaz; bu bir meslek, Kerem. Ben de yalnız defterimle tanışırım.", then="n11b")
N(d, "n11b", NAR, "Nuri omzunun üstünden kapıya, kapıdan tavana, tavandan sana bakıyor; sözün ucunu yutmaya hazır.", then="n12")
N(d, "n12", NUR, "Üç söylentim var, ahbap. Hangisini istersin? Bedelini sonra söylerim.",
  ch=[C("Bedesten’deki kırmızı sancak neyin işareti?", "n13a", tone="hikmet", once=True),
      C("Muhafızların başındaki adam nerede?", "n13b", tone="kurnazlik", once=True),
      C("Matteo, rıhtımda sen ne duymuştun?", "n13c", once=True),
      C("Yeter söylenti. Asıl getirdiğini göster.", "n20", tone="yigitlik")])
N(d, "n13a", NUR, "Duydum ki sancak ‘Hanım Başkâtip İstanbul’da’ demek. Her akşam alt kata iniyormuş; orada kim var, ben bilmem. Yok, söylemem.", then="n12")
N(d, "n13b", NUR, "Muhafız-başı İstanbul’da; kimseyle konuşmuyor. Yüzünü gördüm, ahbap: ne gülüyor ne kızıyor, defter sayfası gibi. Okuyan olmamış.", then="n12")
N(d, "n13c", MAT, "Rıhtımda bir şey kulağıma çalındı: Boğaz’da fenersiz bir kadırga geziyormuş. Nuri, sen duymuşsundur; defterine yazmışsındır.", then="n14c")
N(d, "n14c", NUR, "Duydum ki geceleri tek fener yakmıyor; sabaha balıkçılar ağlarında Karadeniz düğümleri buluyor. Ben bir şey söylemedim.", then="n15c")
N(d, "n15c", NAR, "Fenersiz kadırga, Karadeniz düğümü: Karadeniz’den aklında kalan kaptan. Ferhat Reis.", then="n16c")
N(d, "n16c", MAT, "Ben şunu biliyorum: fener yakmayan ya saklanıyordur ya da biri onu arıyordur. İkincisi şaka kaldırmaz.", then="n12")

# --- Sahne 2: F2
N(d, "n20", NUR, "Asıl… Hanım’a giden bir mektup kuryenin cebinden düştü, tezgâhın altına. Düşeni bulan bulur, ahbap. Bedeli: ağzını tutmak.",
  then="n21", scene=("2", "F2: Hagop’un mektubu"))
N(d, "n21", NAR, "Katlı kâğıdı tezgâhın altından alırsın. Dışında temiz bir kâtip eliyle: ‘Zümrüt Hatun’a.’ Mühür yok; yalnız mum izi.", then="n22")
N(d, "n22", NUR, "‘Zümrüt Hatun’a.’ Hanım Başkâtip’in adı; yüksek sesle söylenmez. Ben söylemedim, kâğıt söyledi.", then="n23")
N(d, "n23", NAR, "Zümrüt. Parafla, kırmızı mumla tanıdığın Başkâtip’in adı; ilk kez bir ağızdan duyuyorsun.", then="n24")
N(d, "n24", NAR, "İçinde kısa bir yazı: ‘Hanım Başkâtip, parçanın yerini söylerim; yeter ki hancının sözü bir kâğıda geçsin. Kefaletim hâlâ ayakta.’",
  then="n25")
N(d, "n25", NAR, "İmza: ‘Hagop.’ Altında mürekkeple basılmış bir avuç izi: tam, düzgün, kusursuz.", then="n26")
N(d, "n26", MAT, "Bir mektup daha. Bana yalnız bir tane yazmışlardı; defterim kıskanacak. Şaka. Ben şunu biliyorum: bunu okuyan Hagop’tan şüphelenir.",
  then="n27")
N(d, "n27", KER, "Üç hilal, gezgin; Konsey kâğıdı. Yol notu: Tersane Caddesi’nde mavi kapılı bir kâğıtçı var; saat tam üçtü — hayır, üçe on vardı.",
  then="n28")
N(d, "n28", NAR, "Üç göz kâğıdın üstünde: Kerem’in kâğıda, Matteo’nun imzaya, Nuri’nin kapıya. Sen neye bakarsın?",
  ch=[C("Yazının kendisine: harflerin kuyruğuna, el alışkanlığına.", "n29h", tone="hikmet"),
      C("Kerem’e: ‘Kâğıtçının adı ne? Birlikte gidelim.’", "n29k", tone="kurnazlik"),
      C("Nuri’ye: ‘Bunu kim yazdırdı?’ (Nuri kapanır)", "n29y", tone="yigitlik", eff=[rel(NUR, -3)]),
      C("Hagop’a güvenirim. Önce o ne diyecek, bakalım.", "n29m", tone="merhamet", eff=[rel(KIR, 2)])])
N(d, "n29h", NAR, "Harfler eşit, kâtip temizliğinde. ‘Kâğıda’daki ğ uzun kuyruklu, yaylı. Sivas’taki han defterinde Hagop’un ğ’lerinin kuyruğu yoktu.",
  eff=[trait("hikmet", 2)], then="n34")
N(d, "n29k", KER, "Adı… Boğos Usta; yok, Agop; Tersane’de değil, Karaköy’de — mavi kapı, kapıda çan yok, çan vardı… Gitmeyelim, kapalıdır.",
  eff=[trait("kurnazlik", 2)], then="n30k")
N(d, "n30k", MAT, "Kâğıtçının adı üç kez değişiyorsa defterime ‘seyyar kâğıtçı’ yazarım. Not düştüm, Kerem; kızma.", then="n34")
N(d, "n29y", NUR, "Yakamı bırak, ahbap! Ben taşırım, yazmam. Yazdıran para saydı, ben ad sormadım. Ad sorana… yok, söylemem.", then="n30y")
N(d, "n30y", KIR, "Bırak adamı, canım; korkunun fiyatı yüksektir, kimseye yetmez. Ver şu kâğıdı bana, ben bakayım.", then="n34")
N(d, "n29m", MAT, "Güvenmek güzel, yoldaş; ama defter kanıt ister. Güven kapıyı açar, kanıt içeri alır.", then="n30m")
N(d, "n30m", KIR, "Yazmaz elbette, canım; ama bunu ben değil, kâğıt söylesin. Ver şunu.", then="n34")

# --- Sahne 3: Kirkor’un uyarısı
N(d, "n34", NAR, "Kirkor mektubu duvardaki çerçevenin yanına tutuyor. ‘Sağ’, ‘doğru’: ğ’ler tek çentik. Mektuptaki ‘kâğıda’nın ğ’si yaylı ve uzun kuyruklu.",
  eff=[clue("clue_f2_kuyruksuz_g")], then="n35", scene=("3", "Kirkor’un uyarısı"))
N(d, "n35", KIR, "Kuzen ğ’yi altmış yıldır çentikle yazar; yazı hocası bile vazgeçti. Bu kâtip eli, canım. Üstelik Hagop ‘yeter ki’ demez: verir ya da vermez.",
  then="n36")
N(d, "n36", NAR, "Avuç izine yeniden bakarsın: bütün, çizgiler yerinde. Sivas’ta Hagop’un avucundaki süt rengi iz mürekkebi tutmazdı; orası boş kalmalıydı.",
  then="n37")
N(d, "n37", MAT, "‘Kefaletim ayakta’ diyen elin ak damgası olur; bu iz temiz. Mektup kendini yalanlıyor. Ben şunu biliyorum: seni Hagop’tan ayırıyor.",
  then="n37b")
N(d, "n37b", NAR, "Mektup sahte. Biri Hagop’un adını ödünç almış; amaç parçayı bulmak değil, seninle Hagop’un arasına girmek.",
  eff=[flag("flag_f2_sahte_anladi")], then="n38")
N(d, "n38", NUR, "Bunu sana sattığımı Hanım’ın adamlarına da satacağım, ahbap. Bir tarafa sattığımı öbür tarafa da satarım; sır kalmaz, fiyat kalır.",
  then="n38b")
N(d, "n38b", NAR, "Nuri’nin gözü Kerem’e kayıyor; Kerem defterine eğilmiş. İkisi de hiçbir şey bilmiyormuş gibi sessiz.", then="n39")
N(d, "n39", KIR, "Çorbasını da verdim, canım. Dedikoduyu satanın da karnı acıkır; fiyatı yok.", then="n40")
N(d, "n40", KIR, "Hanı bıraktım, Galata’yı seçtim; Hagop kaldı, ocağı yaktı. Ona ödeyemediğim fiyatı sana ödüyorum: altmış akçe. Sorma.", then="n41")
N(d, "n41", NAR, "Kese avucuna oturuyor, ağzı sıkı bağlı. Kirkor omuz silkip tezgâha dönüyor; kazanın buharına yüzünü saklıyor.",
  eff=[gold(60), cue("kese_aldin")], then="n42")
N(d, "n42", KIR, "Hagop’a selam söyle; fiyatını sorma.", then="n45")

# --- Sahne 3b: Kerem’in odası
N(d, "n45", KER, "Odam yukarda, gezgin; yol notlarım orada. Merdiven on yedi basamak — hayır, on dokuz, ikisi kırık.", then="n46",
  scene=("4", "Kerem’in odası"))
N(d, "n46", MAT, "Basamak sayısı değişen merdiven güvenilmez, Kerem. Defterime ‘kefilsiz merdiven’ yazıyorum.", then="n47")
N(d, "n47", NAR, "Oda küçük; pencere Bedesten’in arka sokağına bakıyor. Kerem yol notlarını aramak için sırtını dönüyor, masada defterler üst üste.",
  then="n48")
N(d, "n48", NAR, "Pencerede Mühürhane’nin alt katı: gündüz bile kandil yanan tek pencere. Yeşil kuşaklı biri örtülü tepsiyle iniyor; kapı kapanıyor.",
  eff=[clue("clue_zumrut_alt_kat")], then="n49")
N(d, "n49", NAR, "Defterlerin arasından bir kâğıt kayıp masaya yatıyor: basılı bir makbuz. ‘Efes Şifaiyesi · Büyük Koğuş.’ Kerem’in sırtı hâlâ dönük.",
  then="n50")
N(d, "n50", NAR, "‘Yatak 114 · Hümeyra · üç aylık bakiye.’ Altına kısa bir not düşülmüş: ‘Ödenmedi.’ Kerem’in kalemi.",
  eff=[clue("clue_yatak_makbuzu")],
  ch=[C("Okuyup yerine bırakırsın: sahibinden habersiz bir adı kurcalamazsın.", "n51m", tone="merhamet"),
      C("Ad ve numarayı ezberlersin; yüzünde hiçbir şey yok.", "n51k", tone="kurnazlik"),
      C("Makbuzu elinde tutarsın; Kerem dönünce görsün.", "n51y", tone="yigitlik")])
N(d, "n51m", NAR, "Makbuzu defterin altına geri iliştirirsin. Elin titremiyor; ama ad gözünün arkasında kalıyor.", then="n52")
N(d, "n51k", NAR, "Ad, numara, tarih: üç satırı bir nefeste ezberlersin. Makbuzu eski yerine, aynı eğimle bırakırsın.", then="n52")
N(d, "n51y", NAR, "Makbuzu avucunda tutarsın. Kerem dönüp önce elindeki kâğıda, sonra sana bakıyor; yüzünde bir şey kıpırdamıyor.", then="n52")
N(d, "n52", KER, "Yol notlarım… buradaydı, mavi kapaklı, köşesi yanık, pencerenin yanında — hayır, yatağın altında… Bulamadım.", then="n53")
N(d, "n53", KER, "Makbuzu görmedin, değil mi?", then="n54")
N(d, "n54", NAR, "Gülümsüyor. Gülümsemesi tam yerinde duruyor; gözlerine varmıyor.", eff=[done("sp_36_galataya_inis")])


# =====================================================================================================
# PERDE 37 — Matteo’nun Kefili (Bedesten kapısı; Emine’nin tezgâhı; Matteo’nun itirafı ve isteği; KARAR D08)
# =====================================================================================================
EMI = "npc_marmara_emine"
d = new("dlg_sp37_matteonun_kefili", "sp37", MAT, "sp_37_matteonun_kefili", "Matteo’nun Kefili", "node_istanbul", "n01",
        "Bedesten kapısı: ‘yabancı tüccara yerel kefil’ şartı; Nuri: kefilin avucu açık defterdir + Hacı Bekir’in imzası İstanbul şubesinin borç defterinde; "
        "Emine’nin tezgâhı (çözgü/atkı; ‘kefalet ödünç alınan ağırlıktır’; teminat 200 akçe + ak damga); Matteo’nun itirafı (flag_matteo_itiraf ise yazılı telafi, değilse şimdi) ve isteği; "
        "Defne’nin notu; KARAR D08: kefil ol (merhamet +8; üç damga, kendi yemin) / Emine kefil olsun (kurnazlık +8) / reddet (hikmet +6). Kanca: bekçi avucundaki izi görüp başını eğer.",
        mode="tanik")
N(d, "n01", NAR, "Bedesten’in taş kapısında uzun bir kuyruk var. Sakallı bir bekçi her yabancı tüccarın adını iri bir deftere geçiriyor.",
  eff=[cue("bedesten_kapisi")], then="n02", scene=("1", "Esnaf kapısı"))
N(d, "n02", NAR, "Sıra Matteo’ya geliyor. Bekçi başını kaldırmadan soruyor: ‘Yabancı tüccar. Yerel kefilin?’ Matteo’nun eli defterinde bir an duruyor.", then="n03")
N(d, "n03", MAT, "Kefil şartı. Defterimde bu satırın adı ‘kapıdaki borç’: ödemeden içeri girilmiyor, yoldaş.", then="n04")
N(d, "n04", NUR, "Duydum ki bu yıl yirmi yabancı geri çevrilmiş. Kefilin avucu açık bir defterdir, ahbap; bekçi onu da okur. Yok… söylemedim.", then="n05")
N(d, "n05", NUR, "Bir de şu: İstanbul şubesinin borç defteri. Duydum ki… yok, kendin gör. Ben göstermedim.", then="n05b")
N(d, "n05b", NAR, "Nuri ince bir yaprak gösteriyor: ‘Galata Şubesi — borç.’ En altta Hacı Bekir’in titrek imzası; Samsun’daki borç Galata’da da yazılı.",
  then="n06")
N(d, "n06", NAR, "Bekçi bekliyor; Matteo sana bakmıyor, arkadaki kuyruk söyleniyor. Ne yaparsın?",
  ch=[C("Fermanı göster: ‘Ahi icazetim var; yerli sayılmaz mıyım?’", "n07y", tone="yigitlik"),
      C("Bekçiye sor: ‘Kefil neyi taşır?’", "n07h", tone="hikmet"),
      C("Matteo’yla kenara çekilirsin.", "n08")])
N(d, "n07y", NAR, "Fermanı uzatırsın. Bekçi mühürlü kâğıdı çevirip bakıyor; kaşı kalkıyor: ‘Ahi icazeti geçer. Ama kefil, damgasız girmez.’", then="n08")
N(d, "n07h", NAR, "Bekçi gözünü defterden kaldırmadan okur gibi söylüyor: ‘Yabancının borcunu, sözünü, gecikmesini. Bozarsa avucu söyler.’", then="n08")
N(d, "n08", NAR, "Kapının yanında ipek ve yün makaralı bir tezgâh var. Arkasında, parmakları durmadan düğüm atan bir kadın oturuyor.", then="n09")

# --- Sahne 2: Emine’nin tezgâhı
N(d, "n09", EMI, "Gelecek biri olduğunu bir mektup söylemişti, kefil adayı. Vaktinde geldiniz; ölçtüm. Oturun. Conti, siz de.",
  then="n10", scene=("2", "Emine’nin tezgâhı"))
N(d, "n10", EMI, "Kefil isteyen, ağırlığını önce söyler. Ağırlığınız ne, Conti?", then="n11")
N(d, "n11", MAT, "İki kilo kâğıt, Hanımefendi; kefilsiz.", then="n12")
N(d, "n12", EMI, "Şaka, ölçü değildir.",
  route=[dict(cond=c_flag("flag_matteo_itiraf"), next="n13a"), dict(cond=None, next="n13b")])
N(d, "n13a", MAT, "Ben şunu biliyorum: on iki yıl önce babamın borcu için bir rota haritası sattım. Yoldaşım bunu duydu; defterimin ilk sayfasında yazılı.",
  then="n14")
N(d, "n13b", MAT, "Ben şunu biliyorum: on iki yıl önce babamın borcu için bir rota haritası sattım. Yoldaşıma söylememiştim; şimdi söylüyorum.", then="n14")
N(d, "n14", EMI, "Telafi?", then="n15")
N(d, "n15", MAT, "Yazılı. Her sabah okuyorum; silmedim.", then="n16")
N(d, "n16", EMI, "Okumak taşımak değildir, Conti. Kefalet bir düğümdür: çözgüyü tutan atkıdır, atkıyı tutan çözgü.", then="n17")
N(d, "n17", NAR, "Emine’nin parmakları ipeği düğüme, düğümü sıraya çeviriyor. Kilimin kenarında ince, düzenli düğümler: her biri bir harfe benziyor.", then="n18")
N(d, "n18", EMI, "Kefalet, ödünç alınan bir ağırlıktır, kefil adayı. Sigortalarsanız ağırlık kaybolmaz; yalnız el değiştirir.", then="n19")
N(d, "n19", EMI, "Bedel: iki yüz akçe teminat ve avucunuza basılan bir ak damga. Söz bozulursa teminat yanar; damga, söz sürdükçe silinmez.", then="n20")
N(d, "n20", MAT, "Ben şunu biliyorum: hak etmediğimi düşünürüm. Bu kez düşünmeyi bırakıp istiyorum. Kefilim ol, yoldaş; bedelini bilerek.", then="n20b")
N(d, "n20b", MAT, "Bir şey daha, kapı açılmadan: Defne’den bir not. Murad’ın ulağıyla geldi; adresi bana, içi sana.", then="n20c")
N(d, "n20c", NAR, "Katlı kâğıtta Defne’nin düz, kısa yazısı: ‘Konuşmadığım şeyler için özür. Bir gün hepsini anlatırım.’", then="n21")
N(d, "n21", EMI, "Sorunuz varsa şimdi sorun; düğüm atıldıktan sonra çözmek ağırlaştırır.",
  ch=[C("Ak damga acıtır mı?", "n22a", tone="hikmet", once=True),
      C("Matteo’ya güveniyor musunuz, Emine Hanım?", "n22b", tone="merhamet", once=True),
      C("İki yüz akçe nereye gider?", "n22c", tone="kurnazlik", once=True),
      C("Soracağım kalmadı.", "n30")])
N(d, "n22a", EMI, "Acıtmaz; hatırlatır. Süt rengi, mum gibi, yaşam çizgisinin üstüne oturur; kefil oldukça yıkamakla çıkmaz.", then="n22a2")
N(d, "n22a2", NAR, "Avucunu açıyor: yaşam çizgisinin üstünde soluk, süt rengi bir iz. Hagop’unkinin ikizi.", then="n21")
N(d, "n22b", EMI, "Güvenmem, ölçerim. Ağırlığını saklamıyor, gözünü defterden kaçırmıyor. İki ölçü doğru çıktı; üçüncüsü sizin elinizde.", then="n21")
N(d, "n22c", EMI, "Loncanın teminat sandığına. Conti sözünü bozarsa oradan ödenir; bozmazsa ahit bitince size döner. Sigorta değil, emanettir.", then="n21")

# --- Sahne 3: KARAR D08
N(d, "n30", NAR, "Bekçi kapıdan sabırsızca bakıyor. Matteo defterinin kapağını okşuyor, bir şey söylemiyor. Emine avucunu açmış, bekliyor.",
  scene=("3", "Karar: Matteo’nun kefili"),
  ch=[C("Kefil olurum. (200 akçe teminat; avucuma kalıcı bir ak damga)", "n31e", tone="merhamet",
        eff=[flag("flag_matteo_kefil_evet"), trait("merhamet", 8)]),
      C("Emine Hanım kefil olsun; bedelini ben öderim. (200 akçe)", "n31m", tone="kurnazlik",
        eff=[flag("flag_matteo_kefil_emine"), trait("kurnazlik", 8)]),
      C("Kefil olmam. Matteo kendi yolunu bulsun. (Ateşkes kapısı kapanır)", "n31h", tone="hikmet",
        eff=[flag("flag_matteo_kefil_hayir"), trait("hikmet", 6)])])

# --- evet: üç damga
N(d, "n31e", NAR, "Emine avucunu uzatıyor; Matteo defterini iki elinizin arasına koyuyor. İlk iki sözü söylersin:", then="n31e2")
N(d, "n31e2", NAR, "‘Bir: rızam var, kimse zorlamadı. İki: bedelini biliyorum, kimse saklamadı.’", then="n31e3")
N(d, "n31e3", EMI, "Üçüncü damga sizin yeminiz, kefil adayı. Kendi sözünüzle söyleyin.",
  ch=[C("Üç: Bozarsa bedeli benim; ama bozmayacağını biliyorum.", "n32m", tone="merhamet", eff=[rel(MAT, 4)]),
      C("Üç: Her satırına iki imza atarız; yazılmamış sözü saymam.", "n32k", tone="kurnazlik", eff=[rel(MAT, 2)]),
      C("Üç: Yolun ortasında bırakmam. Bırakırsam avucum söylesin.", "n32y", tone="yigitlik", eff=[rel(MAT, 3)]),
      C("Üç: Süresi bellidir; ucu açık kalmasın. Telafi bitince kefalet de biter.", "n32h", tone="hikmet", eff=[rel(MAT, 3)])])
N(d, "n32m", MAT, "Bozmayacağım. Yine de bozarsam, bu söz defterimin ilk satırı olsun; ikinci satırı kendi aleyhime ben yazarım.", then="n33")
N(d, "n32k", MAT, "Bu söz benim kalemime yakışır. İki imza, iki defter; biri senin.", then="n33")
N(d, "n32y", MAT, "Avuç söylesin… Bu cümleyi saklayacağım, yoldaş. Bozmamak için daha iyi sebep bilmiyorum.", then="n33")
N(d, "n32h", EMI, "Süre yazılı olmalı. Ucu açık bırakılan düğüm, bir gün kendi ayağına dolanır; siz bunu bilerek söylediniz.", then="n33")
N(d, "n33", NAR, "Emine avucunu avucuna bastırıyor. Sıcaklık yayılıyor; yaşam çizgisinin üstünde süt rengi bir iz beliriyor, Hagop’unkinin ikizi.",
  eff=[cue("ak_damga"), rel(MAT, 10), rel(EMI, 5)], then="n34")
N(d, "n34", EMI, "Artık adayı değil, kefilsiniz. Ağırlık size ödünç verildi; geri vermeyi unutmayın.", then="n35")
N(d, "n35", MAT, "Defterime yazdım: ‘Kefil var.’ İlk kez kendi lehime bir satır. Hak etmediğimi düşünüyorum; yine de yazdım.", then="n36")
N(d, "n36", NUR, "Duydum ki kefil avuçları Hanım’ın defterine geçer. Yarın bu iz de orada… Ben söylemedim.", then="n37")
N(d, "n37", NAR, "Kapıya yürürsün. Bekçi avucundaki izi görüp başını eğiyor; kuyruk ikiye ayrılıyor. Matteo arkandan, adımını saymadan geliyor.",
  eff=[done("sp_37_matteonun_kefili")])

# --- emine: kefalet ödünç
N(d, "n31m", EMI, "Kefil olurum. Ağırlık bende, hesabı sizde: iki yüz akçe karşılık, yarın tezgâhıma. Ağırlık omuzda değil, düğümde taşınır.", then="n31m2")
N(d, "n31m2", MAT, "Ben şunu biliyorum: bu kefalet senin değil, Emine Hanım’ın. Defterime iki satır yazıyorum: borcum Hanım’a, borcum sana.", then="n31m3")
N(d, "n31m3", NAR, "Emine avucunu bekçiye açıyor: soluk, eski bir iz. Bekçi deftere ‘Kefil: İpekçi Emine’ yazıyor; kapı Matteo’ya açılıyor.",
  eff=[rel(MAT, 3), rel(EMI, 2), cue("kefil_emine")], then="n31m4")
N(d, "n31m4", NAR, "Kapıya yürürsünüz. Bekçi Emine’nin avucundaki izi görüp başını eğiyor; sana bir bakış bile ayırmıyor.",
  eff=[done("sp_37_matteonun_kefili")])

# --- hayir: Matteo tek başına
N(d, "n31h", MAT, "Anlıyorum. Reddedilmek de bir satırdır; kendi aleyhime yazarım. Bunu senin kusurun yapmayacağım.", then="n31h2")
N(d, "n31h2", EMI, "Ağırlığı ödünç vermemek de bir ölçüdür, Conti. Ama kapı bir daha kefilsiz açılmaz.", then="n31h3")
N(d, "n31h3", NAR, "Matteo bekçiye ‘geçici misafir’ vergisini sayıyor; kapının kenarına kırmızı tebeşirle bir çarpı çiziliyor. Bekçi sana bakmıyor bile.",
  eff=[rel(MAT, -6)], then="n31h4")
N(d, "n31h4", NAR, "Matteo tek başına içeri giriyor, defterini göğsüne bastırarak. Kapı arkasından gürültüyle kapanıyor.",
  eff=[done("sp_37_matteonun_kefili")])


# =====================================================================================================
# PERDE 38 — Bedesten Mahzeninin Gölgesi (Kapı VI sınavı: altı avuç yuvası; Alkarısı = zorlu rızanın ruhu; Emine’nin kefalet töreni; Parça VI)
# =====================================================================================================
d = new("dlg_sp38_bedesten_mahzeni", "sp38", EMI, "sp_38_bedesten_mahzeni", "Bedesten Mahzeninin Gölgesi", "node_istanbul", "n01",
        "Mühürhane’nin demir kapısı: ahi düğümü sınavı (ahilik 25) ve altı avuç yuvası (beş kapı kefili: Hagop/Süleyman/Temel/Belkıs/Eleni; altıncısı Emine; D08 yankısı); mahzenden taze mürekkep kokusu; "
        "Gece Alkarısı = zorlu rızanın ruhu (adı kazınmış); Oltu taşıyla mühürle (merhamet +8) ya da kılıçla bastır (yiğitlik +8); Emine’nin üç sözü, Parça VI + Eski Bedesten Anahtarı, +420; "
        "Selin’in şifresi İstanbul’da; q_kefalet_istanbul; kanca: ‘Parçaları bir arada tutma. Birlikte olmaları bile bir ahittir.’",
        mode="ikili")
N(d, "n01", NAR, "Bedesten’in altına iniyorsunuz. Mühürhane’nin kapısı demirden, tek parça; ortasında iki sıra, altı avuç oyuğu. Emine önde, Matteo arkada.",
  eff=[cue("muhurhane_kapisi")], then="n02", scene=("1", "Mühürhane kapısı: altı avuç yuvası"))
N(d, "n02", EMI, "Altı yuva, altı kefil. Beşi sizde, altıncı bende. Yuva ölçüsüz eli reddeder; önce ustalığınıza bakacağım, kefil adayı.", then="n03")
N(d, "n03", NAR, "Emine bir ip uzatıyor: ahi düğümü, çift sargılı, ucu içte. ‘Zorlamadan çözün.’",
  route=[dict(cond=c_skill("ahilik", 25), next="n04"), dict(cond=None, next="n03x")])
N(d, "n03x", EMI, "Zorluyorsunuz; düğüm zorlayanı sever. Ahilikte biraz daha yoğrulun, kefil adayı. Kapı sabırlıdır.", eff=[bekle()])
N(d, "n04", NAR, "Düğüm tek hareketle açılıyor; ip kendiliğinden bir halka oluyor. Emine başını bir parmak eğiyor: ölçü doğru.", then="n05")
N(d, "n05", NAR, "Birinci yuva: Sivas. İlk parçayı oyuğa tutarsın; Hagop’un geniş, nasırlı avucunun ölçüsü ısınıyor.",
  route=[dict(cond=c_flag("flag_kefalet_sivas"), next="n06"), dict(cond=None, next="n05x")])
N(d, "n06", NAR, "İkinci yuva: Ankara. Süleyman Usta’nın düğümlü, sert elinin ölçüsü; oyuk sıcacık.",
  route=[dict(cond=c_flag("flag_kefalet_ankara"), next="n07"), dict(cond=None, next="n05x")])
N(d, "n07", NAR, "Üçüncü yuva: Samsun. Temel’in dümen tutan avucu; oyuk, tuzlu bir rüzgâr gibi serin.",
  route=[dict(cond=c_flag("flag_kefalet_samsun"), next="n08"), dict(cond=None, next="n05x")])
N(d, "n08", NAR, "Dördüncü yuva: Mersin. Belkıs’ın serin, kuru avucu; oyuk bir mağara gibi sessiz.",
  route=[dict(cond=c_flag("flag_kefalet_mersin"), next="n09"), dict(cond=None, next="n05x")])
N(d, "n09", NAR, "Beşinci yuva: Aydın. Eleni’nin halattan nasırlı avucu; oyuk deniz tuzu kokuyor.",
  route=[dict(cond=c_flag("flag_kefalet_aydin"), next="n10"), dict(cond=None, next="n05x")])
N(d, "n05x", NAR, "Yuvalardan biri soğuk kalıyor: bir kapının kefili parçasını henüz vermemiş. Eksik kapıya dön; Mühürhane beklemeyi bilir.", eff=[bekle()])
N(d, "n10", EMI, "Altıncı yuva benim.",
  route=[dict(cond=c_flag("flag_matteo_kefil_evet"), next="n10a"), dict(cond=c_flag("flag_matteo_kefil_emine"), next="n10b"), dict(cond=None, next="n10c")])
N(d, "n10a", EMI, "Avucunuzdaki iz kapıyı ısıtıyor; kefil olan el yuvayı kolay bulur. Conti’nin ağırlığı sizde, yine de kendi ağırlığınızı taşıyacaksınız.", then="n11")
N(d, "n10b", EMI, "Conti’nin ağırlığı bende; kapı bunu bilir, sizden iz beklemez. Bugün yalnız kendi kefaletinizi taşıyacaksınız.", then="n11")
N(d, "n10c", EMI, "Conti’nin ağırlığını taşımadınız; kapı bunu da bilir, yadırgamaz. Kapı yalnız taşıdığınızı tanır.", then="n11")
N(d, "n11", NAR, "Emine avucunu altıncı yuvaya bastırıyor. Demir uğulduyor; kanatlar içeri açılıyor. Aşağıdan soğuk, mum ve taze mürekkep kokusu yükseliyor.",
  eff=[clue("clue_taze_murekkep")], then="n12")
N(d, "n12", MAT, "Taze mürekkep. Bu kadar eski bir yerde bu kadar taze… Defterlerin en eskisi bile böyle kokmaz, Hanımefendi.", then="n13")
N(d, "n13", EMI, "Mühürhane’nin kâtipleri her gün yazar; mürekkep hep taze olur, Conti. Aşağı inin; ağırlık beklemez.", then="n20")

# --- Sahne 2: Alkarısı
N(d, "n20", NAR, "Mahzenin ortasında kırmızı bir sis dönüyor. İçinde küçük bir el, mumun içine bastırılmış gibi, bırakmıyor.",
  then="n21", scene=("2", "Mahzen bekçisi: zorlu rızanın hatırası"))
N(d, "n21", EMI, "Gece Alkarısı derler; adı değil, işidir. Birinin elini tutup mumuna bastırırlar: harf tamam olur, ruh çiğnenir.", then="n22")
N(d, "n22", NAR, "Sisten bir ses değil, bir nefes geliyor: ‘Evet… evet… evet…’ Her ‘evet’ bir ‘hayır’ın üstüne yapıştırılmış gibi.",
  eff=[clue("clue_zorlu_riza_ruhu")], then="n23")
N(d, "n23", MAT, "‘Rıza’ sütunu dolu görünür, içi boş. Rüstem’in poliçelerinde de böyle satırlar vardı, yoldaş: imza yerinde, istek yok.", then="n24")
N(d, "n24", NAR, "Sis avucunun çevresinde yavaşça dönüyor; ‘evet’ ağırlaşıyor. Emine geri çekilmiş, bekliyor. Ne yaparsın?",
  ch=[C("Ruha sor: ‘Seni kim zorladı?’ (Dinlemek vakit alır)", "n25h", tone="hikmet", once=True),
      C("Oltu taşını uzat: ‘Zorlama bitti; hayır diyebilirsin.’ (1 Oltu taşı)", "n26m", tone="merhamet", cond=c_item("item_oltu_tasi", 1),
        lock="[1 Oltu taşı gerekir]", eff=[take("item_oltu_tasi", 1), flag("flag_alkarisi_muhurlendi"), trait("merhamet", 8)]),
      C("Kılıcı çek; mahzeni susturmadan geri gitmem.", "n26y", tone="yigitlik",
        eff=[flag("flag_alkarisi_dovus"), trait("yigitlik", 8), cue("alkarisi_dovus")])])
N(d, "n25h", NAR, "Sis bir an duruyor. Mumun içindeki küçük el gevşiyor; mumun yüzünde bir ad kazınmış, üstü kırmızı mumla örtülmüş.",
  eff=[trait("hikmet", 2)], then="n25h2")
N(d, "n25h2", EMI, "Adı silinmiş; kâtipler silmiş, kefiller değil. Oltu, rızanın tersidir: ‘hayır’ diyebilen taş. Onunla mühürlenen ruh susmaz, dinlenir.",
  then="n24")
N(d, "n26m", NAR, "Oltu taşını sisin ortasına tutarsın. Koyu, sıcak bir taş; içinde zayıf bir ışık. ‘Hayır’ deme hakkını ona geri veriyorsun.", then="n26m2")
N(d, "n26m2", NAR, "Küçük el mumdan ayrılıyor. Sis dağılmıyor, yalnız yavaşlıyor; ‘evet’ bir iç çekişe dönüşüp mahzenin zeminine iniyor.", then="n27a")
N(d, "n26y", NAR, "Kılıcı çekersin. Sis kılıçtan kaçıp demirin dibinden dönüyor; ilk darbede yalnız soğuk yarılıyor. Mum bir an kızarıyor.", then="n26y2")
N(d, "n26y2", NAR, "Üçüncü darbe sisi köşeye sıkıştırıyor. Ruh çöküyor ama susmuyor; mumun içindeki el hâlâ bırakmıyor.", then="n27b")
N(d, "n27a", EMI, "Rızanın tersini yine rıza kapatır. Susturmadınız, dinlendirdiniz. Bu ağırlık size ödünç yazıldı.", then="n28")
N(d, "n27b", EMI, "Demirle susan ruh, bir gün aynı demire döner. Ağırlık arttı, kefil adayı; bilerek taşıyın.", then="n28")
N(d, "n28", MAT, "Ben şunu biliyorum: bu ruh kendi kendine doğmadı. Biri yazdı; biri hâlâ yazıyor olabilir, yoldaş.", then="n30")

# --- Sahne 3: kefalet töreni
N(d, "n30", NAR, "Mahzenin ucunda taş bir tezgâhın üstünde altı oyuklu bir tabla var. Emine ipek bir ipi altı düğüme bağlıyor; her düğüm bir kapı.",
  then="n31", scene=("3", "Emine’nin kefalet töreni"))
N(d, "n31", EMI, "Kefalet üç sözdür. Bir: rızam var, kimse zorlamadı. İki: bedelini biliyorum, kimse saklamadı.", then="n32")
N(d, "n32", EMI, "Üç: ağırlığı bilerek taşımaya devam edeceğim. Düğümü kendi elimle atarım; kimseye attırmam.", then="n33")
N(d, "n33", NAR, "Emine avucunu tablaya bastırıyor; altıncı oyuk ısınıyor. Parça VI avucuna düşüyor: altı düğümlü ince bir şerit işli, ağır, sıcak taş.",
  eff=[give("item_parca_kefalet", 1), flag("flag_kefalet_istanbul"), cue("parca_uyandi")], then="n33b")
N(d, "n33b", EMI, "Düğüm atıldı. Sorunuz varsa şimdi sorun, kefil; ağırlık sorusuz taşınmaz.",
  ch=[C("Siz neden kefil oldunuz, Emine Hanım?", "n33m", tone="merhamet", once=True),
      C("Konsey bu mahzeni ne için tutuyor?", "n33k", tone="kurnazlik", once=True),
      C("Altı parçayla ne yapacağız?", "n33h", tone="hikmet", once=True),
      C("Soracağım kalmadı.", "n34")])
N(d, "n33m", EMI, "Bir borçluya kefil oldum; öldü, borcunu ben ödedim. Ağırlığı o gün öğrendim. Sigorta o gün bana yalan göründü, bugün de görünüyor.", then="n33b")
N(d, "n33k", EMI, "Burası Mühürhane’nin vicdanı. Konsey yazar, kefil taşır; ikisi aynı odada olunca mürekkep taze kalır, ruhlar da burada kalır.", then="n33b")
N(d, "n33h", EMI, "Altısı da birer söz: Söz, Emek, Rıza, Sır, Vakit, Kefalet. Tek tek taşınır; yan yana ağırlaşır. Bunu bir ustadan öğrendim.", then="n33b")
N(d, "n34", EMI, "Bir de şu: Eski Bedesten Anahtarı. Kimsenin bilmediği bir kapıyı açar. Sizde kalsın; Konsey’in elinde olmasın.",
  eff=[give("item_bedesten_anahtari", 1)], then="n35")
N(d, "n35", EMI, "Kefil sandığının payı: dört yüz yirmi akçe. Altı kapıyı taşıyanın hakkı; ödünç değil.",
  eff=[gold(420), cue("kese_aldin")], then="n36")
N(d, "n36", NAR, "Altı parça tablanın üstünde yan yana: altı taş, altı ahit satırı. Aynı anda hafifçe ısınıp soğuyorlar; sanki nefes alıyorlar.", then="n37")
N(d, "n37", EMI, "Galata’da bir baharatçı anlatıyor: ‘Mersinli kadının şifresi İstanbul’a ulaştı’, diyor. Şifre ağırlığa benzer; kimin omzunda durduğu önemli.",
  then="n38")
N(d, "n38", EMI, "Çözgüyü ve atkıyı anlamak isterseniz tezgâhım açık. Kendi hikâyenizi bir motife dokumayı öğretirim.",
  route=[dict(cond=c_rel(EMI, 45), next="n38a"), dict(cond=None, next="n38b")])
N(d, "n38a", NAR, "Emine bir ip makarası uzatıyor; düğüm sırasının başına bir iplik ilişiyor. Çıraklık başlıyor.",
  eff=[startq("q_kefalet_istanbul")], then="n39")
N(d, "n38b", NAR, "Emine makarayı yerine koyuyor: ‘Vakit gelince. Ağırlığı ölçmeden düğüm atılmaz.’", eff=[pendq("q_kefalet_istanbul")], then="n39")
N(d, "n39", NAR, "Mühürhane’den çıkarken Marmara kıyısının yolları önünde açılıyor: İzmit, Bilecik, Yalova, Mudanya, Sapanca.",
  eff=[unlock("node_izmit_hani"), unlock("node_bilecik_hani"), unlock("node_yalova"), unlock("node_mudanya"), unlock("node_sapanca")], then="n40")
N(d, "n40", EMI, "Parçaları bir arada tutma, kefil. Birlikte olmaları bile bir ahittir.", eff=[done("sp_38_bedesten_mahzeni")])

# =====================================================================================================
# PERDE 39 — Zümrüt Hatun’un Çayı (düşmanla masa; D10 reddet / oyala / geçici ortak; ‘Kızımın adı Nare’)
# =====================================================================================================
ZUM = "npc_zumrut"
KAR = "npc_karakas"
DEF = "npc_defne"
HAG = "npc_hanci_hagop"
d = new("dlg_sp39_zumrutun_cayi", "sp39", ZUM, "sp_39_zumrutun_cayi", "Zümrüt Hatun’un Çayı", "node_istanbul", "n01",
        "Davet kâğıdı (sola yatık el); Karakaş Doğan’ın sessiz nöbeti (adı ilk kez; ‘M.-başı K.D.’); köşkte Zümrüt: ‘biz’ dili, çayı içmez (her akşam alt kata taze bardak); "
        "masada Mahmut’un ‘Kapı Taşı’ raporu; teklif: Mühür birlikte tamamlansın, kızım uyansın, düzen kalsın; D10 reddet / oyala (arşivden Parça doğrulama ölçüsü) / "
        "geçici ortak (Defne ve Hagop −10, arşiv anahtarı); kanca: ‘Kızımın adı Nare. Kimse bir kez bile sormadı.’",
        mode="ikili")
N(d, "n01", NAR, "Bedesten’in kapısında bir kâtip çırağı yolunu kesiyor; elinde tek satırlık bir kâğıt: ‘Çaya bekleriz.’",
  eff=[cue("davet_kagidi")], then="n02", scene=("1", "Köşkün kapısı: Karakaş’ın nöbeti"))
N(d, "n02", NAR, "İmza yok. Sola yatık, ölçülü el: Bekir’in defterinin son sayfası, Rüstem’in cetveli, Mahmut’un tebliği. Artık bir adı var: Zümrüt.", then="n03")
N(d, "n03", NAR, "Matteo’yu Kirkor’un hanına gönderiyorsun; davet tek kişilik. Köşk, arka avluda bir çınarın altında. Kapıda bir adam bekliyor.", then="n04")
N(d, "n04", NAR, "Duvar gibi dik, elleri arkada; koltuğunun altında kapaklı küçük bir defter. Yüzü bir defter sayfası: okunuyor, anlaşılmıyor.", then="n05")
N(d, "n05", KAR, "Silah… kapıda kalır. Rapor yazılacak; adın dahil.",
  ch=[C("Kılıcı bırak: ‘Çaya kılıçla gelinmez.’", "n05a", tone="hikmet"),
      C("Kılıç omzumda kalır; çay sıcakken kimseye dönmez.", "n05b", tone="yigitlik"),
      C("Muhafız-başı, Boz Ömer sizi aynı ateşin başında anıyor.", "n05c", tone="kurnazlik")])
N(d, "n05a", KAR, "Rapor: silahsız giriş.", then="n06")
N(d, "n05b", KAR, "…Rapor: silahlı misafir. Geç.", then="n06")
N(d, "n05c", NAR, "Karakaş’ın kalemi kâğıtta duruyor. İlk kez gözü kapıdan ayrılıp yüzüne geliyor; çenesinde bir kas oynuyor.", then="n05d")
N(d, "n05d", KAR, "…Rapor sabaha. Kapı açık.", then="n06")
N(d, "n06", ZUM, "Karakaş, misafirimizi ayakta bekletme. Biz çayı doldurduk bile.", then="n10")

# --- Sahne 2: teklif
N(d, "n10", NAR, "Köşk küçük: ıhlamur, mum, kömür kokusu. Pencere önünde yeşil kuşaklı, gümüş saçlı bir kadın; iki bardağa çay doldurmuş.",
  eff=[cue("kosk_ici")], then="n11", scene=("2", "Zümrüt’ün teklifi: ‘Ortak ol’"))
N(d, "n11", NAR, "Kendi bardağını iki avucuyla sarıyor; içmiyor. Duvarda alçak bir kapı var; aşağı inen merdivenin ışığı altından sızıyor.", then="n12")
N(d, "n12", ZUM, "Hoş geldiniz. Biz sizi hesap sormak için çağırmadık; hesap Mühürhane’de görülür. Buyurun, çay taze.",
  route=[dict(cond=c_flag("flag_matteo_kefil_evet"), next="n12a"), dict(cond=None, next="n13")])
N(d, "n12a", ZUM, "Avucunuzdaki iz yeni; Conti’nin ağırlığını siz taşıyorsunuz. Kefil olmak pahalıdır, biz bunu biliriz.", then="n13")
N(d, "n13", ZUM, "Muhafız-başımız Karakaş Doğan. Konuşmaz; dinler. Biz konuşuruz.", then="n14")
N(d, "n14", NAR, "‘M.-başı K.D.’: Kefilsiz Avı emrinin ve incir kâğıdındaki notun imzası. Harfler yerine oturuyor.", then="n15")
N(d, "n15", NAR, "Masada kırmızı mumla kapalı bir dosya: ‘Sivas — Kapı Taşı’. Alt köşede Mahmut’un düz el yazısı: ‘Tanık: Hatice Hanım. Usulen.’", then="n16")
N(d, "n16", ZUM, "Kâtibimiz yalnız gördüğünü yazar; yorum bizim işimiz. Kapı Taşı’nı yazdı, ‘kapı’nın ne olduğunu yazmadı. Siz biliyorsunuz, değil mi?",
  ch=[C("Bunu bana neden gösteriyorsunuz?", "n17a", tone="hikmet"),
      C("Kâtibiniz bir tanık yazmış. Titiz mi, vicdanlı mı?", "n17b", tone="kurnazlik"),
      C("Hatice’nin kızı Sedef de uyuyor. Onları kim uyandıracak?", "n17c", tone="merhamet")])
N(d, "n17a", ZUM, "Saklamak güven vermez. Güvenmek isteyen önce göstereceğini gösterir; biz de gösteriyoruz.", then="n20")
N(d, "n17b", ZUM, "Tanık yazan kâtip ya titizdir ya vicdanlı. İkisi de bu şehirde pahalıdır; biz ikisini de korumaya çalışırız.", then="n20")
N(d, "n17c", ZUM, "Biz uyandıracağız. Kızım da aynı yatakların birinde uyuyor; konuşmamızın sebebi bu.", then="n20")
N(d, "n20", ZUM, "Yirmi dört yıl önce ambarlar boşalınca bir ahit yazdık: bütün aç doyana dek. Yüz bin kişi doydu; ahit hâlâ doymamış gibi davranıyor.", then="n21")
N(d, "n21", ZUM, "Biz kimseyi uyutmak istemedik. Biz yalnızca kimsenin aç yatmamasını istedik.", then="n22")
N(d, "n22", ZUM, "Ahit süresiz yazıldı; süresiz ahdi yalnız tam Mühür çözer. Altı parça şu an heybenizde. Kapıları siz açtınız.", then="n23")
N(d, "n23", ZUM, "Ortak olun. Mühür birlikte tamamlansın: uyuyanların hepsi uyanır, kızım da. Ahit kapanır, düzen yerinde kalır.", then="n24")
N(d, "n24", NAR, "Zümrüt alçak kapıya bir an bakıyor. Karakaş kapının yanında kıpırdamıyor; kalemi bile susuyor.", then="n25")
N(d, "n25", ZUM, "Ortaklık geçici olur; ahit kapandığı gün biter. Parçalar Mühürhane’de birleşir. Emine Hanım kapıyı tutar, Karakaş yolu.", then="n26")
N(d, "n26", ZUM, "Sorunuz varsa sorun. Soru sormaya alışığız; yanıtlamayı da öğreniriz.",
  ch=[C("Düzen derken yatak bedellerini mi kastediyorsunuz?", "n27a", tone="hikmet", once=True),
      C("Çayınızı neden içmiyorsunuz?", "n27b", tone="merhamet", once=True),
      C("Parçalar sizde birleşirse bize ne kalır?", "n27c", tone="kurnazlik", once=True),
      C("O kış gerçekten ne oldu, Hatun?", "n27d", tone="hikmet", once=True),
      C("Kararımı vereyim.", "n30")])
N(d, "n27a", ZUM, "Yatak bedeli ambarın kirasıdır. Kaldırırsanız ambar kapanır, kış kendi hesabını açar. Biz ekmeğin hesabını tutarız.", then="n26")
N(d, "n27b", ZUM, "Kızım çayı sıcak severdi. Her akşam aşağıya taze bir bardak indiririz. Biz içmeyiz; çay onun hakkı.", then="n26")
N(d, "n27c", ZUM, "Kefiller yerinde kalır; ağırlık Konsey’le paylaşılır. Paylaşılan ağırlık hafifler. Güven, güvenceyle ayakta kalır.", then="n26")
N(d, "n27d", ZUM, "Ambarlar boşaldı, kapıya çocuklar geldi. Çocuk ‘aç’ demez, ‘soğuk’ der. O gece biz ahdi yazdık; tek kalemle.", then="n27e")
N(d, "n27e", ZUM, "Doğru yaptık. Yalnız doğru başlamak, doğru bitirmek demek değildir; bunu geç öğrendik.", then="n26")

# --- Sahne 3: karar D10
N(d, "n30", ZUM, "Cevabınızı bekliyoruz. ‘Hayır’ da bir cevaptır; biz ikisine de aynı kibarlıkla karşılık veririz.",
  ch=[C("Reddet: ‘Parçalar bu masaya gelmez.’ (Karakaş sizi rapora yazar)", "n31r", tone="yigitlik",
        eff=[flag("flag_zumrut_red"), trait("yigitlik", 8)]),
      C("Oyala: ‘Düşüneyim; önce arşivinizden bir sayfa.’ (kimseye söz vermezsin)", "n31o", tone="kurnazlik",
        eff=[flag("flag_zumrut_oyala"), trait("kurnazlik", 8)]),
      C("Geçici ortaklık: ‘Mühür birlikte tamamlansın.’ (Defne ve Hagop’un güveni −10)", "n31k", tone="hikmet",
        eff=[flag("flag_zumrut_ortak"), trait("hikmet", 8), rel(DEF, -10), rel(HAG, -10)])],
  scene=("3", "Karar: reddet / oyala / ortak ol"))
N(d, "n31r", ZUM, "Sesimi yükseltmeyeceğim. Haklı olduğumda buna ihtiyacım olmaz.", then="n31r2")
N(d, "n31r2", ZUM, "‘Hayır’ı kibarca söyleyene saygı duyarız. Bedelini yazan biz değiliz; zaman yazar.", then="n32r")
N(d, "n32r", NAR, "Karakaş’ın kalemi ilk kez hızlanıyor: iki satır, bir çizgi. Sana bakmıyor; bakmasına gerek yok.", then="n40")
N(d, "n31o", ZUM, "Düşünmek hakkınızdır; biz beklemeyi biliriz. Güvencenin ilk adımı: arşivimizden bir sayfa, Parça doğrulaması.", then="n32o")
N(d, "n32o", NAR, "Kâğıtta üç ölçü: ağırlık, avuçta ısınma süresi, damar yönü. ‘Gerçek parça yüz nefeste ısınır; damarı kapıya bakar.’", then="n33o")
N(d, "n33o", NAR, "Üçünü ölçen gerçeği ayırır. Üçünü bilen bir demirci de sahtesini döker; sayfayı aklına yazıyorsun.", then="n34o")
N(d, "n34o", ZUM, "Üç gün bekleriz; kış beklemez. Karakaş, misafirimizi kapıya.", then="n35o")
N(d, "n35o", KAR, "Rapor: düşünüyor.", then="n40")
N(d, "n31k", ZUM, "Güvence ilk adımdır: arşivimizin kapısı bundan sonra size de açık. Karakaş, anahtarı.", then="n32k")
N(d, "n32k", NAR, "Karakaş belindeki halkadan ince bir anahtarı çıkarıp masaya bırakıyor: Konsey arşivinin kapısı. Bu kez rapor yazmıyor.",
  eff=[cue("arsiv_anahtari")], then="n33k")
N(d, "n33k", NAR, "Heybedeki Parçalar bir an soğuyor. Hagop’un çayı çevirişi, Defne’nin kekik ezen elleri gözünün önünden geçiyor.", then="n40")
N(d, "n40", NAR, "Zümrüt seni kapıya kadar geçiriyor. Alçak kapının altından sızan ışık yeşil kuşağına vuruyor; bardağı hâlâ avucunda, içilmemiş.", then="n41")
N(d, "n41", ZUM, "Kızımın adı Nare. Kimse bir kez bile sormadı.", eff=[clue("clue_nare_adi"), done("sp_39_zumrutun_cayi")])

# =====================================================================================================
# PERDE 40 — Kapalıçarşı Mezadı (pusula gövdesi: altın / Matteo’nun haritası / Nuri’nin ağı; Rüstem’in ‘sigortalı ortaklık’ı; Kapı Yolu; alarm)
# =====================================================================================================
RUS = "npc_rustem"
SEL = "npc_ankara_selma"
d = new("dlg_sp40_kapalicarsi_mezadi", "sp40", NUR, "sp_40_kapalicarsi_mezadi", "Kapalıçarşı Mezadı", "node_istanbul", "n01",
        "Mezat taşı: Nusret’in vekili dellal; Nuri’nin listesinde Selma’nın tiftik şalı (‘babam için’, KANAL notu; isteğe bağlı +rel); Rüstem Matteo’ya ‘sigortalı ortaklık’ sunar, Matteo defterini kapatır "
        "(tanık + tek müdahale); yedinci sıra: Altın Kervan armalı pusula gövdesi — Konsey kimin el kaldıracağını görmek ister; ödeme: altın (300; yiğitlik) / Matteo’nun imzalı haritası (hikmet) / "
        "Nuri’nin ağı (kurnazlık); gövde kapağa oturur: iğne döner, Kapı Yolu (altı nokta, Aksaray yönü), kapakta altı sıra çizik; Rüstem korkar; Bedesten’in üstüne altı kırmızı sancak.",
        mode="tanik")
N(d, "n01", NAR, "Kapalıçarşı’nın mezat taşı sabahtan kalabalık: yüz tezgâh, bin ayak sesi. Kürsüde Nusret’in vekili ince sesle sıra okuyor.",
  eff=[cue("mezat_salonu")], then="n02", scene=("1", "Mezat taşı: Rüstem, Nusret’in vekili ve Nuri"))
N(d, "n02", NAR, "Matteo önünde yürüyor; bir adım gerisinde Emine, ellerini kuşağının önünde kavuşturmuş, çarşıyı ölçer gibi bakıyor.", then="n03")
N(d, "n03", NUR, "Duydum ki… yok, söylemeyeyim. Ama sen duydun: yedinci sırada ‘kayıt dışı Altın Kervan malı’ var, ahbap. Etrafına bak.", then="n04")
N(d, "n04", NAR, "Nuri mezat listesini uzatıyor. Üçüncü kalem: Ankara tiftiğinden bir şal; kenarda kurşun kalemle bir not: ‘babam için.’", then="n05")
N(d, "n05", NUR, "Duydum ki… şalın sahibi Ankaralı bir kadınmış. Efes’teki yatağın bedeli bitmiyormuş; şal da o bedelden bir parça.",
  ch=[C("Şalı al: Selma’nın babası için. (40 akçe)", "n05a", tone="merhamet", cond=c_gold(40), lock="[40 akçe gerekir]",
        eff=[gold(-40), rel(SEL, 4)]),
      C("Şal bekleyebilir; sıra gövdede.", "n06")])
N(d, "n05a", NAR, "Çekiç üçüncü sırada iniyor. Şalın ucundaki ‘babam için’ etiketini kesip cebine koyuyorsun; tiftik avucunda sıcak.", then="n06")
N(d, "n06", NAR, "Ön sırada abaküsünü dizine koymuş Rüstem Ağa; sizi görünce kalkıyor. Gülümsemesi para sayar gibi: iki parmağı birbirini ovuşturuyor.", then="n07")
N(d, "n07", RUS, "Conti Efendi! Ne güzel tesadüf, dostum. Size bir şey önereyim, hiç acelesi yok: sigortalı ortaklık. Primi yalnızca simgesel.", then="n08")
N(d, "n08", RUS, "Haritanın yarısı bizde zaten. Siz yarısını getirin; borcunuz silinir, adınız yeniden yazılır. Cömertlik de bir sigortadır.", then="n09")
N(d, "n09", MAT, "Ben şunu biliyorum: her defterin son satırı bir toplamdır. Sizinki kefillerin uykusu. Defterimin bu sayfası kapalı, Ağa.", then="n10")
N(d, "n10", NAR, "Matteo defterini kapatıyor; kapak sesi tokat gibi. Rüstem’in gülümsemesi yerinde kalıyor, gözleri kayıyor. Sana dönüyor.",
  ch=[C("Defter kapandı, Ağa. Söz de bitti.", "n11y", tone="yigitlik", eff=[rel(MAT, 2)]),
      C("Primi kim ödüyor, Ağa? Kefilin uykusu mu?", "n11k", tone="kurnazlik"),
      C("Sus; Matteo’nun kapağı yeter.", "n11h", tone="hikmet", eff=[rel(MAT, 3)])])
N(d, "n11y", RUS, "Elbette, dostum, elbette. Korkulacak bir şey yok. Primi… yok, hiç söz etmeyelim.", then="n12")
N(d, "n11k", RUS, "Prim… ödeyen uyuyan değil, korunan. Yani… yanlış anlaşıldı. Yanlış anlaşıldı, dostum; çok kibarca rica ederim.", then="n12")
N(d, "n11h", NAR, "Matteo’nun omzu bir parmak gevşiyor. Rüstem yalnız ona bakıyor; bir şeyi ölçüp tarttıktan sonra geri çekiliyor.", then="n12")
N(d, "n12", EMI, "Çözgü gerilmeden atkı sıkılmaz, Ağa. Zorla örülen kilim ilk yıkamada büzülür; sigorta da öyle.", then="n20")

# --- Sahne 2: gövde mezada çıkar
N(d, "n20", NAR, "Dellal yedinci sırayı okuyor: ‘Pusula gövdesi, pirinç, iğnesiz. Altın Kervan malı, kayıt dışı. Açılış üç yüz akçe.’",
  then="n21", scene=("2", "Teklif: altın / harita / Nuri’nin ağı"))
N(d, "n21", NAR, "‘Ya da aynı değerde rota haritası. Mezat taşında kâğıt da altın sayılır.’ Salon uğulduyor; Rüstem sessiz, gözü kasada.", then="n22")
N(d, "n22", NAR, "Kasanın iç yüzünde silik bir arma: bir sıra deve, hepsi aynı ipe bağlı; en öndekinin boynunda tek kandil. Murad’ın armasının aynısı.", then="n23")
N(d, "n23", NUR, "Duydum ki… bu lotu Konsey çıkarttı, ahbap. Kim el kaldırırsa Karakaş’ın defterine yazılır; kapağın sahibini görmek istiyorlar.",
  route=[dict(cond=c_flag("flag_zumrut_ortak"), next="n23o"), dict(cond=c_flag("flag_zumrut_red"), next="n23r"),
         dict(cond=c_flag("flag_zumrut_oyala"), next="n23d"), dict(cond=None, next="n24")])
N(d, "n23o", NUR, "Başkâtip’le ortak olduğunu da duydum ki… Bu lot, ortaklığın ilk sınavı olabilir, ahbap.", then="n24")
N(d, "n23r", NUR, "Başkâtip’e ‘hayır’ dediğini de duydum ki… Bu lot onun cevabı olabilir, ahbap.", then="n24")
N(d, "n23d", NUR, "Başkâtip’i oyaladığını da duydum ki… Oyalamak bir lotla sınanır; bu lot o sınav olabilir, ahbap.", then="n24")
N(d, "n24", MAT, "Tuzak kokuyor, yoldaş; ama gövde olmadan kapak yarım pusuladır, yarım pusula yalan söyler. Bir bedel seçeceğiz.", then="n25")
N(d, "n25", EMI, "Üç yol var. Hangisini seçerseniz seçin, kefil, ağırlığı görünür taşıyın.",
  ch=[C("Elini kaldır: 300 akçe, peşin. (Konsey yüzünü görür)", "n30a", tone="yigitlik", cond=c_gold(300), lock="[300 akçe gerekir]",
        eff=[gold(-300), flag("flag_mezat_altin")]),
      C("Matteo çizsin: ‘Haritacının parası haritadır.’ (Matteo’nun bir gecesi)", "n30b", tone="hikmet", eff=[flag("flag_mezat_harita")]),
      C("Nuri’nin ağına gir: üç el senin adına kalkar. (Nuri’ye bir iyilik borcu)", "n30c", tone="kurnazlik",
        eff=[flag("flag_mezat_nuri"), rel(NUR, 3)])])
N(d, "n30a", NAR, "Elini kaldırıyorsun. Salon susuyor; dellal çekici ‘bir’, ‘iki’ demeden indiriyor: ‘Satıldı. Peşin, mezat taşına.’", then="n31a")
N(d, "n31a", NAR, "Kese hafifliyor. Arka sırada bir kalem hızla kâğıda iniyor: Karakaş’ın adamı, yüzünü ezberliyor.", then="n40")
N(d, "n30b", MAT, "Haritacının parası haritadır, yoldaş. Bir mürekkep, iki mum, bir gece. Defterime bir satır daha: bu sefer doğru yönde.", then="n31b")
N(d, "n31b", NAR, "Matteo mezat taşında herkesin önünde kıyı çiziyor: Marmara, altı liman, güvenli sığınaklar. Köşeye ‘Conti’ yazıyor; kalem titriyor.", then="n32b")
N(d, "n32b", NAR, "Dellal haritayı ışığa tutuyor, fiyatını mırıldanıyor. Ön sırada Rüstem çenesini ovuyor: eski bir elin çizgisini tanımış.", then="n33b")
N(d, "n33b", MAT, "On iki yıl sonra bir haritaya ilk kez ‘Conti’ yazdım. Defterimde bir satır kapandı, yoldaş; öbürü açık kalsın.", then="n40")
N(d, "n30c", NUR, "Duydum ki… yok. Duymadım; sen de duymadın. Üç el kalkacak, hiçbiri senin değil. Karşılığını sonra konuşuruz, ahbap.", then="n31c")
N(d, "n31c", NAR, "Salonun üç köşesinde üç el kalkıyor: bir hamal, bir kâğıtçı çırağı, bir çaycı. Dellal çekici indiriyor; kimse sana bakmıyor.", then="n32c")
N(d, "n32c", NUR, "Bir iyilik borcu, ahbap: bir gün sana bir şey soracağım, ‘hayır’ demeyeceksin. Ağzımı tutarım; ama herkesin kulağı bir, benimki iki.", then="n40")

# --- Sahne 3: gövde kapağa oturur
N(d, "n40", NAR, "Gövdeyi Emine’nin tezgâhında, fener ışığında kapağa oturtuyorsun. Halka altı kez dönüp kilitleniyor; pirinç pirince giriyor.",
  eff=[give("item_pusula_govdesi", 1), flag("flag_kapi_yolu")], then="n41", scene=("3", "Gövde kapağa oturur: Kapı Yolu ve alarm"))
N(d, "n41", NAR, "İğne bir tur dönüp Aksaray yönüne doğrulup duruyor. Kasanın içinde altı nokta yanıyor; ince bir çizgi hepsini bağlıyor.", then="n42")
N(d, "n42", EMI, "Altı nokta, bir çizgi: çözgü altı, atkı bir. Bu bir yol değil, bir kuşak; kapıları birbirine bağlıyor.", then="n43")
N(d, "n43", NAR, "Kapağın iç yüzünde ince çizikler var; yazıya benziyor, mezat ışığında okunmuyor. Emine parmağını gezdiriyor: ‘Altı sıra.’", then="n44")
N(d, "n44", RUS, "Efendim… o kapağı bir an ışığa… yok yok, korkulacak bir şey yok. Çok güzel bir parça. Başkâtip’e… yani sigorta için, tabii.", then="n45")
N(d, "n45", NAR, "Rüstem geri geri gidiyor, adım sayar gibi. Kapıda bir çocuk koşuyor; Bedesten tarafında bir boru ötüyor.", then="n46")
N(d, "n46", NUR, "Duydum ki… duymadım. Ama bu boru ‘kapak göründü’ demek, ahbap. Çıkmamız lazım; bir iki dakika.", then="n47")
N(d, "n47", NAR, "Dışarıda Bedesten’in tepesine kırmızı sancaklar çekiliyor: biri, ikisi, altısı. Çarşı nefesini tutuyor.",
  eff=[cue("alarm_borusu"), done("sp_40_kapalicarsi_mezadi")])

# =====================================================================================================
# PERDE 41 — Gölge’nin Yüzü (D15 affet / cezalandır / çift ajan; dört iz; Hümeyra; Kirkor’un çorbası)
# =====================================================================================================
d = new("dlg_sp41_golgenin_yuzu", "sp41", KER, "sp_41_golgenin_yuzu", "Gölge’nin Yüzü", "node_istanbul", "n01",
        "Galata, Kirkor’un hanı, gece: mercimek çorbası (‘kimse aç yargılanmaz’); D05 varyantı (yoldaş ya da ‘tesadüfen’ gelen Kerem); Nuri’nin yarım doğruları (+KANAL: fenersiz kadırga + Temel’in tayfası, "
        "Yörükler ‘misafir’i Boğaz’a dek uğurlamış); dört iz sırayla (üç hilal kâğıt, hep önce varış, yatak 114 makbuzu, taze mürekkep; elde olmayan iz atlanır); papağan yalanı; ‘Yalan söylerken ayrıntı artırıyorsun, Kerem.’; "
        "itiraf (Gölge, Hümeyra, F1/F2’yi yazdı, parçayı hiç söylemedi, yatak bedeli = rehin); D15 af / ceza / çift ajan; kanca: ‘Bana son bir görev ver; ya da hiç verme.’",
        mode="ikili")
N(d, "n01", NAR, "Galata’da gece. Kirkor’un hanı boşaltılmış; masada bir mum, bir kâse mercimek çorbası. Kirkor kapıya yakın, kollarını kavuşturmuş.",
  eff=[cue("kirkor_han_gece")], then="n02", scene=("1", "Kanıt masası: dört iz"))
N(d, "n02", KIR, "Kimse aç yargılanmaz, canım. Önce çorba, sonra hüküm. Kâsenin fiyatı yok; hükmün fiyatını sizler bilirsiniz.", then="n03")
N(d, "n03", NAR, "Kapıda Nuri omzunu duvara yaslamış; fısıltısını tutmaya çalışıyor, tutamıyor. İçeri Kerem giriyor, koltuğunun altında yol notları defteri.",
  route=[dict(cond=c_flag("flag_kerem_yoldas"), next="n04y"), dict(cond=c_flag("flag_kerem_reddedildi"), next="n04r"), dict(cond=None, next="n04r")])
N(d, "n04y", KER, "Çorbayı sensiz içmem, gezgin; yol notu: sofra yolun yarısıdır. Saat tam dokuzdu — hayır, dokuza çeyrek vardı — buraya gelirken.", then="n05")
N(d, "n04r", KER, "Tesadüf, gezgin! Saat tam dokuzdu — hayır, dokuza çeyrek vardı — Galata’dan geçiyordum, çorba kokusu yakaladı. Oturabilir miyim?", then="n05")
N(d, "n05", NAR, "Kerem karşına oturuyor, katlı bir notu masaya sürüyor: ‘Sabah yazdım, gezgin.’ Yüzü gülüyor. Bu gece soru sorma sırası sende.", then="n05b")
N(d, "n05b", NUR, "Duydum ki… yok, söylememeliyim. Ama Başkâtip’in bir ‘Gölge’si varmış, ahbap; Galata’dan yazıyormuş. Adını bilen yok.", then="n05c")
N(d, "n05c", KER, "Her şehrin bir gölgesi vardır, Nuri. Bazıları da yalnızca ışığa yakın durur. Çorbanı iç, gezgin; yol notu: sıcak yemek, soğuk hüküm.",
  ch=[C("Nuri, devam et. Ücretsiz bir haber de ver.", "n05d", tone="kurnazlik"),
      C("Nuri, sus. Masada izler konuşacak.", "n06", tone="yigitlik")])
N(d, "n05d", NUR, "Karşılıksız bir haber, ahbap: Boğaz’dan fenersiz bir kadırga geçmiş; yanında Samsun’dan Temel’in tayfası, ışıksız eşlik etmiş.", then="n05e")
N(d, "n05e", NUR, "Bir de Yörükler, ‘misafir’ dedikleri bir kervanı Boğaz’a dek uğurlamış. Duydum ki… yok, bu kadar. Gerisini sen çıkar.", then="n06")
N(d, "n06", NAR, "Cebindeki izleri tek tek masaya koyuyorsun.",
  route=[dict(cond=c_clue("clue_kerem_kagit"), next="n07"), dict(cond=c_clue("clue_kerem_hep_once"), next="n13"),
         dict(cond=c_clue("clue_yatak_makbuzu"), next="n19"), dict(cond=c_clue("clue_taze_murekkep"), next="n24"), dict(cond=None, next="n30z")])
N(d, "n07", NAR, "İlki, Kerem’in defterinden yırtılmış bir sayfa. Mum ışığında üç hilal filigranı beliriyor; sahte Matteo mektubundakinin aynısı.",
  ch=[C("Sayfayı ışığa tut: ‘Aynı kâğıt, Kerem.’", "n08", tone="hikmet"),
      C("Sayfayı masaya vur: ‘Bu kimin kâğıdı?’", "n08", tone="yigitlik", eff=[rel(KER, -1)])])
N(d, "n08", KER, "Herkes aynı kâğıdı kullanır; Tersane Caddesi’nde mavi kapılı bir kâğıtçı… yeşil kapılı, hayır, mavi. Yol notu: ucuz kâğıt ortak kâğıttır.",
  route=[dict(cond=c_clue("clue_kerem_hep_once"), next="n13"), dict(cond=c_clue("clue_yatak_makbuzu"), next="n19"),
         dict(cond=c_clue("clue_taze_murekkep"), next="n24"), dict(cond=None, next="n30")])
N(d, "n13", NAR, "İkincisi, varış çizelgesi: Haymana, Gülek, Efes, İstanbul. Gittiğin her yerde Kerem bir adım önce oradaydı.", then="n14")
N(d, "n14", KER, "Kâtibin yolu yoldan önce başlar, gezgin. Yol notu tutan, gideceği yeri önceden bilir; bu suç değil, meslek.",
  route=[dict(cond=c_clue("clue_yatak_makbuzu"), next="n19"), dict(cond=c_clue("clue_taze_murekkep"), next="n24"), dict(cond=None, next="n30")])
N(d, "n19", NAR, "Üçüncüsü, Efes Şifaiyesi’nden bir makbuz: Büyük Koğuş, yatak 114, Hümeyra. ‘Üç aylık bakiye… Ödenmedi.’", then="n19b")
N(d, "n19b", NAR, "Kenarda sola yatık bir paraf; Büyük Defter’deki 187’nin, 212’nin, 340’ın eli. Kostas, Hasan, Selma’nın babası, şimdi Hümeyra: aynı sütun.", then="n20")
N(d, "n20", KER, "Makbuz mu? Beypazarı’nda bir sahaf var; sarı bir papağanı var, adı Çiğdem. Papağan bir kitabın arasından düşürdü, ben aldım.", then="n21")
N(d, "n21", KER, "Papağanın sol ayağında bakır bir halka vardı — sağ ayağında, hayır. Sahafın bıyığı kırıktı; yağmur batıdan esiyordu… doğudan.", then="n22")
N(d, "n22", NAR, "Anlattıkça ayrıntı çoğalıyor: halka, bıyık, yağmurun yönü. Gülümsemesi aynı yerde duruyor; gözleri durmuyor.",
  route=[dict(cond=c_clue("clue_taze_murekkep"), next="n24"), dict(cond=None, next="n30")])
N(d, "n24", NAR, "Dördüncüsü, bu akşamki not: ‘Sabah yazdım.’ Parmağını sürüyorsun; leke bırakıyor. Koku tanıdık: Mühürhane mahzeninin mürekkebi.", then="n25")
N(d, "n25", KER, "Sabah yazdım, gezgin: saat tam altıydı — hayır, altıyı çeyrek geçiyordu. Mürekkep gölgede geç kurur; nem, yağmur…", then="n30")
N(d, "n30z", NAR, "Masaya koyacak iz bulamıyorsun. Ama Kerem konuştukça ayrıntı çoğalıyor: saat, renk, ad. Bu başlı başına bir iz.", then="n30")
N(d, "n30", NAR, "Kerem’in anlatısı masaya dökülmüş: ayrıntı üstüne ayrıntı. Gülümsemesi yerinde; ona tutunan yalnız ayrıntılar.",
  ch=[C("Yalan söylerken ayrıntı artırıyorsun, Kerem.", "n40", tone="hikmet"),
      C("Yeter. Ayrıntı da yalan, gülümseme de; Gölge sensin.", "n40", tone="yigitlik"),
      C("Kerem… kimin için yazıyorsun?", "n40", tone="merhamet")])

# --- Sahne 2: itiraf
N(d, "n40", NAR, "Kerem’in gülümsemesi bir saniye daha sürüyor; sonra tutunamıyor. Kaşığı bırakıyor. Sesi hiç yükselmiyor.",
  eff=[clue("clue_golge_birlesik")], then="n41", scene=("2", "Kerem’in itirafı"))
N(d, "n41", KER, "Yol notlarımda her sayfanın sonunda bir satır boş bırakırım. Kendime ayırdığım satır: ‘Bugün kimi sattım?’", then="n42")
N(d, "n42", KER, "Hümeyra’nın adı o satırda yedi yıldır yazılı. Kız kardeşim. Efes’te, Büyük Koğuş’ta, yüz on dördüncü yatak.", then="n43")
N(d, "n43", KER, "Gölge benim. Konsey’e yazan el. Her rapor yatak bedelini bir mevsim ucuzlatıyor; yazmazsam yatak boşaltılıyor.", then="n44")
N(d, "n44", KER, "Matteo’nun mektubunu da Hagop’unkini de ben yazdım. ‘Seni yoldaşlarından ayır’ dediler. Hagop’un ğ’sini taklit edemedim; elim ağırlaştı.", then="n45")
N(d, "n45", KER, "Parçaların yerini hiç söylemedim. Söylemedim, çünkü sen bana hiç söylemedin. Bunu bir erdem sanma; bir eksiklikti.", then="n46")
N(d, "n46", NAR, "Kirkor sessizce bir bardak çay getirip bırakıyor, geri çekiliyor.", then="n46b")
N(d, "n46b", NAR, "Nuri’nin gölgesi kapıdan siliniyor: bu gece ilk kez kimseye bir şey fısıldamayacak.", then="n47")
N(d, "n47", KER, "Sor, gezgin. Bu gece yalan söylemeyeceğim; ayrıntı da artırmayacağım.",
  ch=[C("Konsey seni nasıl bağladı?", "n47a", tone="hikmet", once=True),
      C("Hümeyra nasıl biri?", "n47b", tone="merhamet", once=True),
      C("Hagop’un ğ’sini neden yaylı yazdın?", "n47c", tone="kurnazlik", once=True),
      C("Matteo’ya ve Hagop’a bunu kim söyleyecek?", "n47d", tone="yigitlik", once=True),
      C("Hükmümü vereyim.", "n50")])
N(d, "n47a", KER, "Yatak bedeli. Başkâtip’in kâtibi her rapora bir mevsim yazar, her sessizliğe bir mevsim siler. Kefil dedikleri bu: sevenin eli.", then="n47")
N(d, "n47c", KER, "Elim yazmadı, gezgin; ya da ben yazdırmadım. İkisinin farkını bilmiyorum. Bir kâtip bilmeli, değil mi?", then="n47")
N(d, "n47d", KER, "Ben. Yüz yüze; mektup kâğıttır, kâğıt yalan söyler. Önce kendi kulağım duysun diye sana söyledim.", then="n47")
N(d, "n47b", KER, "Gülerdi. Yol notlarımın ilk okuyucusuydu; ‘ayrıntı artırma, Kerem’ derdi. Yedi yıldır kimse bana öyle seslenmedi.", then="n47")

# --- Sahne 3: karar D15
N(d, "n50", KIR, "Çorba bitti, canım; hüküm soğumasın. Kimse aç yargılanmaz demiştim; şimdi tok yargıla, ama yavaş.", then="n51", scene=("3", "Karar: affet / cezalandır / çift ajan"))
N(d, "n51", NAR, "Kerem seni bekliyor; yüzünde gülümseme yok, yüzü ilk kez çıplak. Hüküm sende.",
  ch=[C("Affet: ‘Yazılmamış satırı beraber yazarız.’ (Muhakeme’de Kerem’in itirafı ağırlık kazanır)", "n60a", tone="merhamet",
        eff=[flag("flag_kerem_af"), trait("merhamet", 8), rel(KER, 8)]),
      C("Cezalandır: ‘Bir daha bana yaklaşmayacaksın.’ (Kerem Konsey’e döner; yatak bedeli artar)", "n60b", tone="yigitlik",
        eff=[flag("flag_kerem_ceza"), trait("yigitlik", 8), rel(KER, -15)]),
      C("Çift ajan: ‘Konsey’e yazmaya devam et; ama ben dikte edeyim.’ (Sahte raporlar, büyük risk)", "n60c", tone="kurnazlik",
        eff=[flag("flag_kerem_cift_ajan"), trait("kurnazlik", 10), rel(KER, 3)])])
N(d, "n60a", KER, "Yazılmamış satır… Bu, bugüne dek duyduğum en ağır cümle, gezgin. Kalemi sen tut; ben yalnız okuyayım.", then="n90")
N(d, "n60b", KER, "Haklısın. Yarın Mühürhane’ye bu kez doğruyu yazarım: yoldaşım kalmadı. Yatak bedeli artacak. Artsın; hakkım yok.", then="n90")
N(d, "n60c", KER, "Dikte edersen yazarım: kalemin bir ucu yalan, bir ucu hakikat. Hangisi hangisi olacak, ben bile şaşacağım.", then="n90")
N(d, "n90", KER, "Bana son bir görev ver; ya da hiç verme.", eff=[done("sp_41_golgenin_yuzu")])


# =====================================================================================================
# PERDE 42 — Rehine (en dip; D11: tam teslim / sahte parça / Matteo’nun kefaletiyle ateşkes; L7 → Göreme)
# =====================================================================================================
MUR = "npc_murad"
DUR = "npc_sivas_dursun"
ELE = "npc_eleni"
ZEY = "npc_karadeniz_zeynep"

d = new("dlg_sp42_rehine", "sp42", ZUM, "sp_42_rehine", "Rehine", "node_istanbul", "n01",
        "Topluluk → solo iç ses → solo belge: Bedesten’de tuzak (mezat alarmı; Nuri’nin yarım uyarısı); rehine = en yüksek ilişkili {Defne, Matteo, Eleni, Zeynep}, "
        "varsayılan Hagop (eşik zinciri 70/50/30; gerçek motor max alır); Zümrüt’ün şartı (D10 bayraklarına göre üç açılış; ‘zorlu rıza da rızadır’), "
        "Karakaş’ın kaçan gözü; danışma (Matteo / Dursun / Nuri); KARAR D11 (tam teslim / sahte parça / karşılıklı ahit); "
        "‘yalnız yürürüm’ iç sesi (dört ton); Dursun L7’yi demir tartı kütüğünün (örs) üstüne sessizce bırakır: Göreme.",
        mode="topluluk")

# --- Sahne 1: Bedesten’de tuzak — rehinenin yüzü
N(d, "n01", NAR, "Altı kırmızı sancak mezattan beri inmedi. Bedesten’in kubbesi gece yarısı bile alarm gibi kızıl; han kapısında bir kâtip çırağı bekliyor.",
  eff=[cue("bedesten_sancak")], then="n02", scene=("1", "Bedesten’de tuzak: rehinenin yüzü"))
N(d, "n02", NAR, "Çırak mühürsüz bir kâğıt uzatır. Sola yatık el: ‘Çay soğudu. Yoldaşınız bizimle çay içiyor. Bedesten, şimdi.’", then="n03")
N(d, "n03", NAR, "Mezatın alarmı bu avluyu kurmuş; sütunlardan altı muhafız çıkıyor. Nuri bir sütuna yapışmış, sana değil çevresine bakıyor.", then="n04")
N(d, "n04", NUR, "Duydum ki… yok, söylememeliyim. Ama masada iki bardak var, ahbap; ikincisinin sahibi sana yakın biri.",
  ch=[C("Girelim. Tuzağın kapısı da bir kapıdır.", "n04a", tone="hikmet"),
      C("Kapıyı sen mi gösterdin, Nuri?", "n04b", tone="kurnazlik"),
      C("Yoldaşım sağ mı?", "n04c", tone="merhamet"),
      C("Kılıcımı bırakmıyorum.", "n04d", tone="yigitlik")])
N(d, "n04a", NUR, "Güzel söz. Bunu kimseye satmayacağım, ahbap; ilk kez bedava söylüyorum.", then="n05")
N(d, "n04b", NUR, "Kapıyı ben göstermedim. Yerini sordular, ‘bilmem’ demedim. Aradaki fark bir kelime; fiyatı bir kese.", then="n05")
N(d, "n04c", NUR, "Sağ. Çorba içti, kimse dokunmadı; ben baktım. Bakmak benim işim.", then="n05")
N(d, "n04d", NUR, "Karakaş kılıçla uğraşmaz, kâğıtla uğraşır. Kılıç taşırsan rapora bir satır eklenir; o kadar.", then="n05")
N(d, "n05", NAR, "Sancakların altında tek masa: Zümrüt başında, öbür ucunda iki muhafızın arasında biri oturuyor.", then="n06")

# rehine = en yüksek ilişkili {Defne, Matteo, Eleni, Zeynep}; varsayılan Hagop. Eşik zinciri: önce yüksek eşikler.
_RH = []
for _th in (70, 50, 30):
    for _npc, _k in ((DEF, "d"), (MAT, "m"), (ELE, "e"), (ZEY, "z")):
        _RH.append(dict(cond=c_rel(_npc, _th), next="n07" + _k))
_RH.append(dict(cond=None, next="n07h"))
N(d, "n06", NAR, "Yüzünü görmeden önce duruşunu tanırsın.", route=_RH)
N(d, "n07d", NAR, "Defne. Bağlı değil; iki muhafızın arasında dik oturuyor. Parmaklarında bir dal kekik: ezmemiş, kurutmamış, tutuyor.",
  eff=[flag("flag_rehine_kisi_defne")], then="n08")
N(d, "n07m", NAR, "Matteo. Ceketi ilikli, defterini göğsüne bastırmış; gülümsemeye çalışıyor, vazgeçiyor.",
  eff=[flag("flag_rehine_kisi_matteo")], then="n07m2")
N(d, "n07m2", MAT, "Defterim sağ, ben de, yoldaş. Ben şunu biliyorum: bu sefer hesabı kapatmayı sana bırakmıyorum.", then="n08")
N(d, "n07e", NAR, "Eleni. Bileğindeki ip bir güverte düğümü; kendi düğümünü tanımış, çözmeye uğraşmıyor. Gözü sende.",
  eff=[flag("flag_rehine_kisi_eleni")], then="n08")
N(d, "n07z", NAR, "Zeynep. Peçesi yerinde, elleri hâlâ yay tutar gibi kıvrık. Kemençesiz bir horonu dudağının içinde mırıldanıyor.",
  eff=[flag("flag_rehine_kisi_zeynep")], then="n08")
N(d, "n07h", NAR, "Hagop. Boş bir çay bardağını avucundan bırakmamış; kimse alamamış. ‘Gel evlat’ diyecek gibi bakıyor, diyemiyor.",
  eff=[flag("flag_rehine_kisi_hagop")], then="n08")
N(d, "n08", NAR, "Yüzünde korku yok. Başını yalnızca bir parmak sağa sola sallıyor: ‘Verme.’ Sesi çıkmıyor; gözleri çıkarıyor.", then="n10")

# --- Sahne 2: Zümrüt’ün şartı; Karakaş’ın sessizliği
N(d, "n10", NAR, "Zümrüt kendi bardağını rehinenin bardağının yanına koyar. İkisi de soğumuş; ikisini de kimse içmeyecek.",
  route=[dict(cond=c_flag("flag_zumrut_ortak"), next="n11o"), dict(cond=c_flag("flag_zumrut_red"), next="n11r"),
         dict(cond=c_flag("flag_zumrut_oyala"), next="n11d"), dict(cond=None, next="n12")],
  scene=("2", "Zümrüt’ün şartı; Karakaş’ın sessizliği"))
N(d, "n11o", ZUM, "Ortaklık dediniz. Ortaklık yazıya dökülmeden sınanmaz; kurum bu gece bir güvence istedi.", then="n12")
N(d, "n11r", ZUM, "‘Hayır’ dediniz. Kurum hayırı rehinle yanıtlar; bu cümleyi biz yazmadık, imzaladık.", then="n12")
N(d, "n11d", ZUM, "Üç gün istediniz; kurum üç günü bekleyemedi. Bekleyemeyen ahit, güvenceye sarılır.", then="n12")
N(d, "n12", ZUM, "Şartımız yazılı değil ama açık: altı Parça bu masaya, dostunuz bu kapıdan. Sabah ezanına dek vaktiniz var.", then="n13")
N(d, "n13", ZUM, "Rıza verildiği anda geçerlidir; kurum ‘nasıl’ diye sormaz. Zorlukla verilen rıza da rızadır.", then="n14")
N(d, "n14", NAR, "Karakaş emri izlerken gözünü rehineden bir adım yana kaçırıyor: sancağa, duvara, senin omzunun ardına.", then="n15")
N(d, "n15", ZUM, "Karakaş, misafirimize dostunun hâlini bildirin.", then="n16")
N(d, "n16", KAR, "Sağ. Yara yok. Üç öğün. Rapor: aç bırakılmadı.", then="n17")
N(d, "n17", ZUM, "Aç bırakılmadı. Biz kimseyi aç yatırmayız; bunu bilirsiniz.",
  ch=[C("Zorla alınan rıza söner, Hatun. Kanun bunu yazar.", "n18a", tone="hikmet"),
      C("Dostuma dokunursanız bu avludan çıkamazsınız.", "n18b", tone="yigitlik"),
      C("Parçalar bende değil, dersem?", "n18c", tone="kurnazlik"),
      C("Dostum üşüyor mu? Ona bir şey götürebilir miyim?", "n18d", tone="merhamet")])
N(d, "n18a", ZUM, "Kanun rızanın verilmesini arar; sönmesini kurum hesaba kattı. Söneni yeniden yakmayı da biliriz.", then="n19")
N(d, "n18b", ZUM, "Sesinizi yükseltmediniz; bunun için teşekkürler. Kimse kimseye dokunmadı. Kurum öldürmez.", then="n18b2")
N(d, "n18b2", KAR, "Rapor: kavga yok.", then="n19")
N(d, "n18c", ZUM, "Heybenizin ağırlığı konuşuyor. Kurum yalan söyletmez; ağırlıkla ölçer.", then="n19")
N(d, "n18d", ZUM, "Battaniye verildi. Çayını sıcak tutuyoruz; sıcak severmiş.", then="n19")
N(d, "n19", NAR, "Zümrüt saatini çevirir: ‘Danışmak isterseniz kurum kapıyı kapatmaz.’ Rehine olduğu yerden kıpırdamıyor.", then="n20")
N(d, "n20", NAR, "Dursun avlunun kenarından yaklaşıyor; önlüğü isli. Çekicinin sapında Ankara Ahi damgası: çıraklığını Süleyman Usta’nın ocağında görmüş.", then="n21")
N(d, "n21", DUR, "Bir şey taşıyorum, çırak. Peçeli ulak ocağıma bıraktı; kemençeli bir horon mırıldanıyordu. ‘Sonuna gelince ver’ dedi.", then="n30")

# --- Sahne 3: danışma (hub) ve KARAR D11
N(d, "n30", NAR, "Avlunun kenarında üç ses sana yaklaşıyor. Mum yarıya inmiş; ezana saatler var.",
  ch=[C("Matteo’yla konuş.", "n31", tone="hikmet", once=True),
      C("Dursun’la konuş.", "n32", tone="kurnazlik", once=True),
      C("Nuri’yi köşeye sıkıştır: ‘Kimi sattın?’", "n33", tone="yigitlik", once=True),
      C("Kararımı veriyorum.", "n50")], scene=("3", "Danışma ve karar D11"))
N(d, "n31", NAR, "Matteo yanına yaklaşıyor; Karakaş’ın adamı bir adım geriden ikinizi de izliyor. Parmakları havada hesap yapıyor.",
  route=[dict(cond=c_flag("flag_matteo_kefil_evet"), next="n31e"), dict(cond=c_flag("flag_matteo_kefil_hayir"), next="n31h"),
         dict(cond=None, next="n31d")])
N(d, "n31e", MAT, "Avucundaki ak damga benim borcum, yoldaş. Bu gece ödeyeceğim: karşılıklı ahit öner; ben senin, Karakaş onların kefili olsun.", then="n31e2")
N(d, "n31e2", MAT, "Zümrüt kâğıda tapar; iki taraflı yazıyı reddedemez. Bedel ağır: ahit bozulursa kefil uyur. Defterime yazdım.", then="n30")
N(d, "n31h", MAT, "Bana kefil olmamıştın; defterde yazılı, kırgınlık değil muhasebe. Bu gece kefalet sunamam; sunsam kâğıt yalan olur.", then="n30")
N(d, "n31d", MAT, "Kefilim Emine Hanım’dı, sen değil; sana kefalet sunamam. Ama bu gece yanındayım, defterin dışında.", then="n30")
N(d, "n32", DUR, "Sonun nerede olduğunu bilmiyorum. Örs bilir diye bakıyorum; söylemiyor.",
  route=[dict(cond=c_flag("flag_sahte_parca_hazir"), next="n32c"), dict(cond=None, next="n32d")])
N(d, "n32c", DUR, "Kalıp hazır. Altı döküm bu gece Tophane’de, sabaha biter. Örs yalan söylemez; dövenin eli söyler.", then="n30")
N(d, "n32d", DUR, "Kalıbı çıkarmadın, çırak; sahte parça bir gecede olmaz. Örs gerçeği döver, gerisi vakit ister.", then="n30")
N(d, "n33", NUR, "Herkesi sattım, ahbap; mesleğin adı bu. Ama sana borcum var: duydum ki Karakaş yirmi dört yıldır kimseye kefil olmadı.", then="n33b")
N(d, "n33b", NUR, "Avucunda tek ak damga yok. Neden? Söylemem. Bir tarafa sattığımı öbür tarafa da satarım; sır kalmaz, fiyat kalır.", then="n33c")
N(d, "n33c", NAR, "Nuri sütunun gölgesine çekiliyor. Karakaş’ın yirmi dört yıllık boş avucu aklında kalıyor.", then="n30")

N(d, "n50", NAR, "Gece ilerliyor. Zümrüt bekliyor; Karakaş duvara bakıyor; rehine başını bir parmak sallıyor: ‘Verme.’",
  ch=[C("Tam teslim: altı Parçayı masaya diz. (Rehine serbest; zorlu rıza Konsey’de kalır)", "n60", tone="merhamet",
        eff=[flag("flag_rehine_tam"), trait("merhamet", 6)]),
      C("Dursun’un sahte parçalarını ver. (Rehine serbest; sahte birkaç gün tutar)", "n70", tone="kurnazlik",
        cond=c_flag("flag_sahte_parca_hazir"), lock="[sahte parça kalıbı gerekir]",
        eff=[flag("flag_rehine_sahte"), trait("kurnazlik", 8)]),
      C("Karşılıklı ahit: Matteo senin, Karakaş onların kefili. (Bozulursa kefil uyur)", "n80", tone="hikmet",
        cond=c_flag("flag_matteo_kefil_evet"), lock="[Matteo’ya kefil olmuş olmak gerekir]",
        eff=[flag("flag_rehine_ateskes"), trait("hikmet", 8)])])

# D11a — tam teslim
N(d, "n60", NAR, "Parçaları masaya birer birer dizersin. Her biri soğuyor; altıncıda heybenin içi buz gibi.", then="n61")
N(d, "n61", ZUM, "Teşekkürler. Kurum Parçaları kaydetti; taşıma izni sizde kalır. Mum damgası kâtipte, rıza belgesi bizde.", then="n62")
N(d, "n62", NAR, "Kâtip altı Parçaya kırmızı mum damgası basıyor, senden avuç izi alıyor: ‘rıza belgesi’. Avucun soğuk.", then="n63")
N(d, "n63", NAR, "Rehine serbest. Karakaş’ın bakışı ilk kez rehineye değiyor; hemen kaçıyor.", then="n64")
N(d, "n64", ZUM, "Güven, güvenceyle ayakta kalır. Bu gece biz güvence aldık, siz dostunuzu.", then="n64b")
N(d, "n64b", ZUM, "Pusulanın kapağını bu gece istemiyoruz. Önce söz, sonra eşya.", then="n90")

# D11b — sahte parça (Dursun’un döküm gecesi, vicdan, sabah tartısı)
N(d, "n70", NAR, "Tophane’de gece boyu bir ocak yanıyor. Dursun örsün başında, sen körüğün; altı döküm tek tek soğuyor.", then="n71")
N(d, "n71", DUR, "Bir kez ocağım yanmasın diye sahte kalıp döktüm, çırak. O günden beri ‘örs yalan söylemez’ demek ağırıma gidiyor.", then="n72")
N(d, "n72", DUR, "Bu kez dövüyorum ama saklanmıyorum. Yalanı veren sen olacaksın; yüzüne bakarak ver, benim gibi örsün arkasına saklanma.",
  ch=[C("Yalan benim, bedeli de benim, usta.", "n73a", tone="yigitlik", eff=[rel(DUR, 3)]),
      C("Kızının düğününü düşün; bu yalan seni de onu da korusun.", "n73b", tone="merhamet"),
      C("Taşı sen döküyorsun, tartıyı ben tutuyorum. Yük ikimizin.", "n73c", tone="hikmet")])
N(d, "n73a", DUR, "Bedel görünür olsun. Avucuma bak: çekicin izi. Senin avucunda da bir iz kalacak; bunu bilerek ver.", then="n74")
N(d, "n73b", DUR, "Düğün… Kızım yalanın üstüne gelin olmasın istiyorum. Yine de dövdüm. İkisi aynı elin işi.", then="n74")
N(d, "n73c", DUR, "Doğru. İki el, tek yalan; payımız eşit. Eşit yük, örsü hafifletmez ama yalnız bırakmaz.", then="n74")
N(d, "n74", NAR, "Sabah ezanı Bedesten’in kubbesinde dolaşırken altı sahte Parçayı masaya dizersin. Kâtip bir bir tartıyor.",
  route=[dict(cond=c_flag("flag_zumrut_oyala"), next="n75o"), dict(cond=None, next="n75d")])
N(d, "n75o", NAR, "Arşiv sayfasındaki üç ölçü: ağırlık, ısınma, damar. Dursun üçünü de tutturmuş; kâtibin kaşı bile kalkmıyor.", then="n76")
N(d, "n75d", NAR, "Kâtip tartıyor, avucunda ısıtıyor, damarına bakıyor. İki ölçü tutuyor; üçüncüde duraklıyor.", then="n76")
N(d, "n76", ZUM, "Yeter. Altı Parça kayda geçti; dostunuz serbest. Biz nezaketi unutmayız.", then="n77")
N(d, "n77", NAR, "Karakaş sahtelerden birini avucunda tartıyor; gözün gözüne değiyor. Hiçbir şey söylemiyor.", then="n78")
N(d, "n78", KAR, "Rapor: ağırlık tamam.", then="n90")

# D11c — karşılıklı ahit (Matteo senin, Karakaş onların kefili)
N(d, "n80", NAR, "Zümrüt’e tek sayfa uzatırsın: iki avuç, iki kefil, bir söz. Rehine serbest, Parçalar yerinde, Muhakeme’de iki taraf dinlenir.", then="n81")
N(d, "n81", ZUM, "Karşılıklı ahit. Kurum kâğıda saygı duyar. Kanun üç damga ister: iki avuç ve bir kefil. Siz iki kefil öneriyorsunuz.", then="n82")
N(d, "n82", NAR, "Zümrüt kâğıdı mum alevine tutup mürekkebini kurutuyor. Sıra kefillerde.",
  route=[dict(cond=c_flag("flag_rehine_kisi_matteo"), next="n83m"), dict(cond=None, next="n83")])
N(d, "n83", MAT, "Ben şunu biliyorum: ahit bozulursa uyuyan ben olacağım. Adımı bunun için mürekkeple yazdım; kurşunla değil.", then="n84")
N(d, "n83m", MAT, "Rehin iken kefil de olabilirim, değil mi? Bir satır iki işe yarasın. Ben şunu biliyorum: bozulursa uyuyan benim.", then="n84")
N(d, "n84", NAR, "Karakaş’ın çenesi kasılıyor. Yirmi dört yıldır boş duran avucunu bir an kapatıyor, sonra yavaşça açıyor.", then="n85")
N(d, "n85", KAR, "Rapor: kefil. Soru sormam.", then="n86")
N(d, "n86", NAR, "Matteo ile Karakaş avuçlarını kâğıdın iki yanına basıyor. İkisinin avucunda da aynı soluk beyaz iz beliriyor: ak damga.", then="n87")
N(d, "n87", ZUM, "Dostunuz serbest. Karakaş bir kez, haber vererek, Parçalara bakacak. Bozulursa kefiller uyur; biz bunu bilerek imzaladık.", then="n88")
N(d, "n88", NAR, "Karakaş avucuna bakıyor; yirmi dört yıldır ilk kez bir şey ağırlaşmış gibi. Gözü, ilk kez, doğrudan sana değiyor.", then="n90")

# --- Sahne 4: ‘yalnız yürürüm’ (iç ses) ve L7
N(d, "n90", NAR, "Bedesten boşalıyor. Yoldaşın sağ salim kapıdan çıkıyor; geçerken omzuna bir an dokunuyor, arkana bakmadan han yoluna dönüyor.",
  then="n91", scene=("4", "Yalnız yürürüm; mektup yedi"))
N(d, "n91", NAR, "Pusula kapağındaki söz aklına geliyor: KİMSEYE GÜVENME. Sonra kendi cümlen: ‘Yalnız yürürüm.’ Boş avluda yankılanıyor.", then="n92")
N(d, "n92", NAR, "Dört ses bu cümleye cevap veriyor. Hangisini dinleyeceksin?",
  ch=[C("Haklıydım. Yalnız yürüyen kimseyi tehlikeye atmaz.", "n93y", tone="yigitlik", eff=[trait("yigitlik", 2)]),
      C("Yalnız yürüyen, kurtaracağını kimseyle taşıyamaz.", "n93h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Yalnız yürürüm; ama kiminle yürüdüğümü herkes bilsin.", "n93k", tone="kurnazlik", eff=[trait("kurnazlik", 2)]),
      C("Yoldaşım ‘Verme’ dedi. Yalnız yürümek ona haksızlık olur.", "n93m", tone="merhamet", eff=[trait("merhamet", 2)])])
N(d, "n93y", NAR, "Cümle hoşuna gidiyor; yankısı ise şunu soruyor: ‘Peki bu gece masada kim vardı?’", then="n94")
N(d, "n93h", NAR, "Doğru; ama doğru söz kimseyi çözmüyor. Rehinenin sessiz ‘Verme’si hâlâ kulağında.", then="n94")
N(d, "n93k", NAR, "Avluda gölgeler kımıldıyor: Nuri’nin, kâtibin, belki Karakaş’ın. Herkes biliyor; bu seni korumuyor.", then="n94")
N(d, "n93m", NAR, "Yoldaşın tek kelime etmeden bir şey söyledi: ‘Kimseyi bırakma.’ Yalnızlık bu cümlenin tersidir.", then="n94")
N(d, "n94", NAR, "‘Kimseye güvenmeyen zarar görmez.’ Kendi cümlen. Bu gece zarar gören, güvendiğin biri oldu; sen sağ salimsin.", then="n95")
N(d, "n95", NAR, "Arkanda ağır bir ayak sesi; çekiç sapı kadar ağır. Dursun avlunun ortasındaki demir tartı kütüğüne, Bedesten’in örsüne elini koyuyor.", then="n96")
N(d, "n96", NAR, "Hiçbir şey söylemeden koynundan mühürlü bir zarf çıkarıp kütüğün üstüne bırakıyor. Mühür kekik mumundan.", then="n97")
N(d, "n97", NAR, "Çekicinin sapı kütüğe bir kez vuruyor. Dursun karanlığa karışıyor; zarf örsün üstünde, senin açmanı bekliyor.", then="n98")
N(d, "n98", MUR, "Eğer bunu okuyorsan sonuna geldin. Sonlar kapı gibidir; arkasını bilen azdır.", style="letter", then="n99")
N(d, "n99", MUR, "Göreme. Öbür yarıyı hâlâ yazmadım; yüz yüze yazarız. — M.", style="letter", eff=[cue("mektup_l7"), done("sp_42_rehine")])
