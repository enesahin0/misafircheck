# -*- coding: utf-8 -*-
"""KISIM 7 · DÖNÜŞ (Göreme) — ana hikâye diyalogları P43–P49.
Kapı Yolu ve Taş Bekçi, Murad yüz yüze (D12), Defne’nin sırrı, Ahit Metni, Sofranın Hesabı, Göreme’de Gece, Pusula Onarımı (L8)."""
from sd_dlg_lib import *  # noqa: F401,F403

DEF = "npc_defne"
MUR = "npc_murad"
MAT = "npc_matteo_conti"
KAR = "npc_karakas"
NUR = "npc_nuri"

# =====================================================================================================
# PERDE 43 — Kapı Yolu: Göreme’nin Altı (ikili; köken varyantı; Taş Bekçi: onar / dövüş)
# =====================================================================================================
d = new("dlg_sp43_kapi_yolu_goreme", "sp43", DEF, "sp_43_kapi_yolu_goreme", "Kapı Yolu: Göreme’nin Altı", "node_goreme", "n01",
        "Pusula altı hanı tek ışık yoluna bağlar (Kapı Yolu); Aksaray tüneli ağzında Kızıl Ölçü memurları ‘ölçü dışı yük’ der; Defne Rıfat’ın ‘madde on dört’ belgesiyle geçirir. "
        "İniş: Aydın’ın iki feneri (Eleni), Ayşe’nin ‘Hasan için tonik değil, soru’ kâğıdı; taze kekik–yağ kokusu (`clue_murad_hayatta`); ‘Gelmeni istedim ama inmeni istemedim’. "
        "Kadim Taş Bekçi (köken varyantı): kaideyi 2 demir külçeyle onar ya da devir; Murad’ın eski yol harçlığı +140; kandil yanıyor.",
        mode="ikili")
N(d, "n01", NAR, "Mektubu cebine koyup pusulayı açarsın: altı nokta yanıyor, aralarında ince bir ışık çizgisi. İğne Aksaray’a dönmüş.",
  eff=[cue("kapi_yolu")], then="n02", scene=("1", "Kapı Yolu: Aksaray’ın ağzı"))
N(d, "n02", NAR, "Sivas, Ankara, Samsun, Mersin, Aydın, İstanbul: altı kandil tek ipe dizili. Işık bir gecelik yolu bir adıma çeviriyor.", then="n02b")
N(d, "n02b", NAR, "Pusula açık kaldıkça altı handan birinin kandili yanıyorsa o kapıdan inip çıkabilirsin: Kapı Yolu artık senin yolun.", then="n03")
N(d, "n03", NAR, "Aksaray’ın taş ocağı yamacında bir tünel ağzı. İki Kızıl Ölçü memuru bir tartı çubuğunu kapının önüne germiş.", then="n04")
N(d, "n04", NAR, "‘Ölçü dışı yük,’ diyor biri; çubuğunu heybendeki pirinç gövdeye dayıyor. ‘Tartıya. Harç ödenmeden geçilmez.’",
  ch=[C("Hangi madde? Göster, okuyalım.", "n05a", tone="hikmet"),
      C("Çubuğu çek. Yük değil, yol bu.", "n05b", tone="yigitlik"),
      C("Kefilsiz yükü sayıyorsunuz; kefilli yükü kim sayıyor?", "n05c", tone="kurnazlik")])
N(d, "n05a", NAR, "Memur defterini karıştırıyor; madde bulamıyor, bulamayınca sesi yükseliyor. Yükselen ses madde yerine geçmiyor.", then="n06")
N(d, "n05b", NAR, "Çubuğa elini koyarsın. Memur bırakmıyor, bırakmayınca da kıpırdatamıyor; iki el bir süre öyle dikilir.", then="n06")
N(d, "n05c", NAR, "Memurun yüzü bir an çekiliyor: ‘kefil’ bu sabah anılmayacak sözlerden. Defterine bir şey yazıyor, gözünü kaldırmıyor.", then="n06")
N(d, "n06", NAR, "Yamaçtan kekik kokusu iniyor. Defne elinde mühürlü bir kâğıtla geliyor; sana bakmıyor, kâğıdı memurlara uzatıyor.", then="n07")
N(d, "n07", DEF, "Rıfat Bey’in yazısı. Madde on dört: altı kefilli yük ölçüye bağlı değil. Oku.", then="n08")
N(d, "n08", NAR, "Memurlar mührü ışığa tutuyor: Muhtesib’in mührü, Muhtesib’in ‘madde’si. Çubuk iniyor; biri Defne’ye bakıp başını eğiyor.", then="n08b")
N(d, "n08b", NAR, "Tünelin ağzı açık. Defne yine de kâğıdı katlamıyor; avucunda tutuyor.",
  ch=[C("Rıfat Bey bunu neden yazdı?", "n08c", tone="kurnazlik", once=True),
      C("Madde on dört gerçek mi, Defne?", "n08d", tone="hikmet", once=True),
      C("Yürüyelim.", "n09")])
N(d, "n08c", DEF, "Maddeye sığınan adam, bir kez maddenin iyi yanında durmak ister. Başkâtip duymasın.", then="n08b")
N(d, "n08d", DEF, "Gerçek. Rıfat Bey madde uydurmaz; yalnız hangisinin okunacağını seçer.", then="n08b")
N(d, "n09", NAR, "Tünele girersiniz. Defne bir adım önde yürüyor; seni beklemiyor, ama kapıyı da kapatmıyor.", then="n10")

N(d, "n10", NAR, "Tünel aşağı kıvrılıyor; yumuşak taşta kandil nişleri. Defne yürürken kekik ayıklıyor: eli dalgın, gözü sert.",
  then="n11", scene=("2", "Defne’nin bekleyişi"))
N(d, "n11", DEF, "Aydın’ın ışığı bu sabah iki kez yandı. Eleni’nin iki gemisi fener yakmış: Kapı Yolu’na ‘yoldasın’ diyor.", then="n12")
N(d, "n12", DEF, "Efes’ten bir sandık geldi. İncir. Altında kâğıt: ‘Hasan için tonik değil, soru gönderiyorum.’ Cevabı yazamadım.", then="n13")
N(d, "n13", NAR, "Tünelin dibinden bir koku geliyor: kekik, yağ, bu sabah doldurulmuş bir kandilin isi. Mektup bir şey; koku başka bir şey. Taze.",
  eff=[clue("clue_murad_hayatta")], then="n14")
N(d, "n14", DEF, "Gelmeni istedim. Ama inmeni istemedim.",
  ch=[C("Baştan beri biliyordun, Defne. Üç yıl.", "n15a", tone="yigitlik"),
      C("Neden inmemi istemedin? Aşağıda ne var?", "n15b", tone="hikmet"),
      C("Sustuğun her gün sana da ağır geldi.", "n15c", tone="merhamet", eff=[rel(DEF, 3)])])
N(d, "n15a", DEF, "Evet. Üç yıl. Kekik sıkılmaz, hafifçe ezilir; ben sıktım. Şimdi konuşmayalım.", then="n16")
N(d, "n15b", DEF, "Bir yatak var. Yanında başka bir yatak. Bunu şimdi sormanı istemiyorum. Sonra soracaksın, biliyorum.", then="n16")
N(d, "n15c", DEF, "Ağırdı. Sır kalbe de iner, ayağa da. Ben yürümeye devam ettim; durmayı bilmiyordum.", then="n16")
N(d, "n16", NAR, "Defne susuyor; susması bir kapı kapanır gibi. Aranızdaki sessizlik tünelden daha dar.", then="n20")

N(d, "n20", NAR, "Tünelin dibinde taş bir bekçi oturuyor: iki insan boyunda, yüzü rüzgârdan yenmiş. Sağ elinde kırık bir ölçü çubuğu.",
  then="n21", scene=("3", "Taş Bekçi"))
N(d, "n21", DEF, "Murad’ın son kilidi. Kadim Taş Bekçi. Kaidesi çatlak; yoksa çoktan çekilirdi.", then="n22")
N(d, "n22", NAR, "Bekçi’ye bakışın, kim olduğunu ele veriyor.",
  route=[dict(cond=c_origin("blacksmithApprentice"), next="o_d"), dict(cond=c_origin("youngCaravaneer"), next="o_k"),
         dict(cond=c_origin("travelingHerbalist"), next="o_s"), dict(cond=None, next="o_d")])
N(d, "o_d", NAR, "Çatlağa bir çırağın gözüyle bakarsın: sıcak dökülürse tutar, soğuk dökülürse çatlar. Taş demiri kabul eder.", then="n22d")
N(d, "n22d", DEF, "Murad da çatlağa böyle bakardı. Önce taşa, sonra insana.", then="n23")
N(d, "o_k", NAR, "Kaidenin kenarında deve ipine bağlı bir sıra çizgi: Altın Kervan’ın eski arması. Bekçi bir kervanın nöbetçisiymiş.", then="n22k")
N(d, "n22k", DEF, "Bu ipi bilirim; adını söylemem. Sormayı Murad’a bırak.", then="n23")
N(d, "o_s", NAR, "Bekçi’nin göğsünde kuru bir kekik demeti sıkışmış. Birisi taşa hep kekik bırakıyor: bu bekçiye iyi bakılıyor.", then="n22s")
N(d, "n22s", DEF, "Kekiği ben bırakıyorum, her hafta. Taş da bir hasta sayılır; nöbet tutan hasta.", then="n23")
N(d, "n23", NAR, "Çatlak iki külçeye yetecek genişlikte. Defne kenara çekilmiş, bekliyor.",
  route=[dict(cond=c_item("item_demir_kulce", 2), next="n25"), dict(cond=None, next="n24")])
N(d, "n24", DEF, "Külçen yok. Bende iki tane var; Murad her kapıya yedek demir bırakırdı. Al.",
  eff=[give("item_demir_kulce", 2)], then="n25")
N(d, "n25", NAR, "Bekçi kıpırdamıyor; yalnız sen kıpırdarsan kıpırdayacak gibi. Elindeki kırık çubuğun üstünde altı çentik var.",
  ch=[C("Çubuğa bak: Bekçi neyi ölçüyor?", "n26", tone="hikmet", once=True),
      C("Kaideyi demirle onar. (2 demir külçe)", "n30", tone="merhamet",
        eff=[take("item_demir_kulce", 2), flag("flag_tas_bekci_onar"), trait("merhamet", 6)]),
      C("Kaideyi kır; Bekçi devrilsin. (Dövüş)", "n40", tone="yigitlik",
        eff=[flag("flag_tas_bekci_dovus"), trait("yigitlik", 6), cue("tas_bekci_dovus")])])
N(d, "n26", NAR, "Çubuk Kızıl Ölçü’den eski; altı çentik, altı kapı. Bekçi ölçü bekçisi: ölçüleni değil, ölçülemeyeni koruyor.", then="n25")
N(d, "n30", NAR, "İki külçeyi Defne’nin körüğünde kızdırıp çatlağa dökersin. Demir taşa sızıyor, taş demiri içine alıyor.", then="n31")
N(d, "n31", NAR, "Bekçi’nin çenesinden toz dökülüyor. Bir şeyi bırakır gibi, yavaşça kenara çekiliyor.", then="n50")
N(d, "n40", NAR, "Çubuğu çatlağa saplarsın; çatlak yürüyor. Bekçi iki elini kaldırıyor; taş taşa vuruyor, tünel zangırdıyor.", then="n41")
N(d, "n41", NAR, "Üçüncü darbede kaide ayrılıyor. Bekçi yan yatıp devriliyor; Defne tek söz etmeden kekik torbasını göğsüne bastırıyor.", then="n50")
N(d, "n50", NAR, "Kaidenin altında yağlı bir bez kese: Murad’ın eski yol harçlığı. Üstünde tek satır: ‘Evlat, dönüşe.’",
  eff=[gold(140)], then="n51")
N(d, "n51", NAR, "Tünelin dibinde küçük bir kandil yanıyor. Birinin hâlâ ona yağ doldurduğu belli.", eff=[done("sp_43_kapi_yolu_goreme")])


# =====================================================================================================
# PERDE 44 — Murad (ikili; köken varyantı; KARAR D12: affet / yüzleş / şart koş)
# =====================================================================================================
d = new("dlg_sp44_murad", "sp44", MUR, "sp_44_murad", "Murad", "node_goreme", "n01",
        "Yeraltı odası: kekik demetleri, iki yatak (Zehra’nın avucundaki süt rengi iz = Büyük Koğuş’takiler; `clue_murad_zehra`); Murad’ın ilk cümlesi sessizlik, ikincisi ezberlediği tek cümle "
        "‘Seni çırak olarak değil, kefil olarak seçtim’, sonra sakarlık (‘Ben… şey. Önce otur.’); köken varyantı: örs / yol / ot, ortak sözcük ‘tav’; altı Parça altı kefile, Belkıs’a ayrı söz; "
        "pusula alarmdı (`clue_murad_alarm`); hub: Zehra, mektuplar önceden yazılmış (yalan itirafı), Altın Kervan (Hagop–Karakaş–Ömer–Aldo–Murad; Matteo’ya ima), Defne’nin sustuğu. "
        "KARAR D12: affet (merhamet +8) / yüzleş (yiğitlik +8) / şart koş (hikmet +10). Murad ilk iki sahne Perde’sinde ‘karım’ demez: yalnız ‘Zehra’. "
        "Kanca: ‘Ahit Metni kapağın altında. Önce Defne’yi dinle.’",
        mode="ikili")
# --- Sahne 1: Yeraltı odası
N(d, "n01", NAR, "Taş basamaklar bir odaya açılıyor. Tavan kekik demetlerinden yeşil bir gökyüzü; hava ılık, reçine ve süt kokuyor.",
  eff=[cue("murad_odasi")], then="n02", scene=("1", "Yeraltı odası"))
N(d, "n02", NAR, "İki yatak yan yana, ortalarında tek bir kandil. Soldaki yatakta bir kadın uyuyor; nefesi ancak seçiliyor.", then="n03")
N(d, "n03", NAR, "Avucundaki süt rengi iz, Büyük Koğuş’takilerin aynısı. Adı Zehra; Murad’ın eşi. Defne kapıda, elleri kekik ayıklıyor.",
  eff=[clue("clue_murad_zehra")], then="n04")
N(d, "n04", NAR, "Sağdaki yatakta oturan adam kâğıt gibi ince. Elleri dizinde, hâlâ demirci eli. Kalkmak istiyor; kalkamıyor.", then="n05")
N(d, "n05", DEF, "Murad. Geldi. Ben götürmedim; kendi indi.", then="n06")
N(d, "n06", NAR, "Uzun bir sessizlik. Murad ağzını açıp kapatıyor, ellerine bakıyor; sözcük orada yazılıymış gibi. Kandil çıtırdıyor.", then="n07")
N(d, "n07", MUR, "Seni çırak olarak değil… kefil olarak seçtim.", then="n07b")
N(d, "n07b", NAR, "Murad kendi sesini duyunca gözlerini kısıyor. Yıllarca ezberlediği tek cümle buydu; gerisi yok. Elleri dizinde kenetleniyor.", then="n07c")
N(d, "n07c", MUR, "Ben… şey. Bunu sonra söyleyecektim. Önce otur. Hayır, önce — sen neden geldin?",
  ch=[C("Seni görmeye. Mektubu sonra konuşuruz.", "n08a", tone="merhamet"),
      C("Cevap için. Üç yıldır kimse bana bir şey anlatmadı.", "n08b", tone="yigitlik"),
      C("Pusula çağırdı. Ama aramak başka; seni ben aradım.", "n08c", tone="hikmet")])
N(d, "n08a", MUR, "Sonra… evet. Hep bir sonra vardı. Otur, evlat; şu tabureye, ateşe yakın.", then="n09")
N(d, "n08b", MUR, "Haklısın. Cevabı kısa vermeyeceğim; kısa verirsem yine yalan olur. Otur.", then="n09")
N(d, "n08c", MUR, "Aramak başka, evet. Pusula çağırır; aramayı… şey, ancak insan yapar. Otur.", then="n09")
N(d, "n09", NAR, "Tabureye oturuyorsun. Murad’ın elleri dizinde titriyor: nasırlar yerinde, parmaklar incelmiş. Defne kapıdan ayrılmıyor.", then="n09b")
N(d, "n09b", MUR, "Büyümüşsün. Yani… yorgunsun; ama büyümüşsün. Mektupta bunu güzel yazardım. Burada… sözcükler dilimde dönüp duruyor.", then="n09c")
N(d, "n09c", DEF, "Her akşam kapıya baktı. Pusula döndüğü geceden beri. Bugün ilk kez yatağa değil, sana bakıyor.", then="n10")

# --- Sahne 2: Neden sen (köken varyantı)
N(d, "n10", MUR, "Çırak bir iş öğrenir; kefil bir ağırlık taşır. Seni ikincisi için seçtim. Nedenini… şey, ocaktan, yoldan, otlardan anlarsın.",
  route=[dict(cond=c_origin("blacksmithApprentice"), next="o_d"), dict(cond=c_origin("youngCaravaneer"), next="o_k"),
         dict(cond=c_origin("travelingHerbalist"), next="o_s"), dict(cond=None, next="o_d")], scene=("2", "Neden sen"))
N(d, "o_d", MUR, "Sana önce örsü verdim. Demir dövülmeden anlaşılmaz; insan da. Sana tavını anlatamadım, çünkü kendi tavımı bilmiyordum.", then="n11")
N(d, "o_k", MUR, "Seni yolda yetiştirdim. Yol insanı tavlar: ne ateşte kalır, ne soğukta. Ben soğuğa kaçtım; sen kaçma.", then="n11")
N(d, "o_s", MUR, "Sana ot kokusunu öğrettim. Ot da tavını bilir: ne çok ezilir, ne az. Ben çok ezdim… kendimi.", then="n11")
N(d, "n11", MUR, "Altı Parçayı altı kefile verdim: rıza onlarda kalsın diye. Hepsini bir elde toplayacak biri gerekti; zorlamadan, rızayla. Sen.", then="n12")
N(d, "n12", MUR, "Belkıs’a ayrı bir söz borçluyum. Ne olduğunu o söyler; sen dinle. Mağara sözünü unutmaz; bir söz de ona.", then="n13")
N(d, "n13", MUR, "Pusulayı alarm olarak kurdum: Kapı Taşı kazılırsa dönsün diye. Seni çağıran ben değildim, evlat; o aletti.",
  eff=[clue("clue_murad_alarm")], then="n14")
N(d, "n14", MUR, "Kazılmasaydı, Hagop’un hanında çay içerdin. İyi bir hayat. Seni ondan ben kopardım. Af dilemeyeceğim; dilesem ucuz kalır.", then="n14b")
N(d, "n14b", MUR, "Ellerim eskisi gibi değil. Tavı kaçmış demir gibi: sert, ama kırılgan. Defne her sabah kekikle ovuyor. Ocağa dönsem… belki.", then="n20")

# --- Sahne 3: sorular ve karar
N(d, "n20", NAR, "Zehra’nın nefesi odanın saati. Murad bekliyor; Defne bir adım geride, elleri kekiğe vermiş.",
  ch=[C("Zehra’yı anlat, usta.", "n21", tone="merhamet", once=True),
      C("Mektupların hepsi önceden mi yazıldı?", "n22", tone="kurnazlik", once=True),
      C("Altın Kervan kimdi? Karakaş’ı tanıyor muydun?", "n23", tone="yigitlik", once=True),
      C("Defne neden sustu?", "n24", tone="hikmet", once=True),
      C("Söyleyeceğimi söyleyeceğim.", "n30")], scene=("3", "Soru ve karar D12"))
N(d, "n21", MUR, "Zehra… Altı gönüllüden biri. Ben ‘acele etmeyelim’ dedim; o ‘açlar bekliyor’ dedi. Haklıydı da… yanılıyordu da.", then="n21b")
N(d, "n21b", MUR, "Onun uykusu derinleştikçe benim ellerim inceliyor. Hangisi sebep, hangisi sonuç, bilmiyorum. Mumumuz bir; ikimizin.", then="n21c")
N(d, "n21c", NAR, "Murad’ın bakışı yatağa dönüyor. Defne kekiği ayıklamayı bırakıyor; elleri bir an boşta kalıyor.", then="n21d")
N(d, "n21d", DEF, "Sabah önce Zehra’nın nefesini sayarım. Sonra onunkini. Sayılar aynıysa rahatlarım. Rahatlamamam gerek.", then="n20")
N(d, "n22", MUR, "Evet. Sorularını tahmin ettim, cevaplarını önceden yazdım. Yanındaymış gibi yaptım. Yanında olamadım, evlat.", then="n22b")
N(d, "n22b", MUR, "Yazarken yalan değildi. Sana ulaştığında yalan oldu. Kendime şunu söyledim: yükü tek başıma taşırsam kimse bir daha uyumaz.", then="n22c")
N(d, "n22c", NAR, "Murad ellerine bakıyor. Bu kez sözcük bulamıyor; Defne kapıdan hafifçe başını sallıyor: devam et.", then="n20")
N(d, "n23", MUR, "Beş kişiydik: Hagop, Karakaş, Ömer, Aldo, ben. Mühür taşımazdık; söz taşırdık. ‘Altın Kervan’ derlerdi. On altı yıl söz yetti.", then="n23b")
N(d, "n23b", MUR, "Kara Kış’ta yetmedi. Karakaş başka yola saptı, Ömer dağa çıktı, Aldo borca battı, Hagop han tuttu. Ben… buraya.", then="n23c")
N(d, "n23c", MUR, "Aldo’nun oğlu Matteo seninle mi? Rotamı sattığını biliyorum. Kızmadım; borç ağırdı, defter ağır. Ona söyle.", then="n20")
N(d, "n24", MUR, "Ona ben söyledim: ‘sır tutmak korur.’ Yanılmışım. Üç yıl tek başına taşıdı. Gerisini kendisi anlatsın; benim ağzımdan olmaz.", then="n20")

N(d, "n30", NAR, "Murad hükmünü bekliyor; Zehra’nın nefesi araya giriyor. Defne gözlerini kaçırmıyor, bu kez.",
  ch=[C("Affet: ‘Yükü birlikte taşırız.’ (Muhakeme’de tam tanıklık; Defne rahatlar)", "n40", tone="merhamet",
        eff=[flag("flag_murad_affet"), trait("merhamet", 8)]),
      C("Yüzleş: ‘Sen kaçarken biz uyuduk.’ (Tanıklık kısmî; Zehra konuşulmaz)", "n50", tone="yigitlik",
        eff=[flag("flag_murad_ceza"), trait("yigitlik", 8)]),
      C("Şart koş: ‘Muhakeme’de herkesin önünde durursun.’ (Af yarım kalır)", "n60", tone="hikmet",
        eff=[flag("flag_murad_sart"), trait("hikmet", 10)])])
N(d, "n40", MUR, "Af… Bu sözcüğü hak etmedim. Kapıya bırakılmış ekmek gibi alıyorum: yemek için, saklamak için değil.", then="n41")
N(d, "n41", NAR, "Murad ilk kez ayağa kalkmayı başarıyor. Elini omzuna koyuyor; eli titriyor, nasırlar yerinde.", then="n42")
N(d, "n42", MUR, "Muhakeme’de ne sorarlarsa anlatırım. Kaçışımı da. Tav tutmayan demir bir gün çatlar, evlat; ben çatladım.", then="n43")
N(d, "n43", DEF, "Ona böyle bir cümleyi üç yıldır kimse söylemedi. Söylemedim de.", then="n70")
N(d, "n50", MUR, "Evet. Ben kaçarken siz uyudunuz. Kaçarken mektup yazdım; mektup da bir kaçıştı.", then="n51")
N(d, "n51", NAR, "Murad başını eğiyor, ellerine bakıyor; bu kez bakışını kaldırmıyor. Defne tek söz etmiyor.", then="n52")
N(d, "n52", MUR, "Tanıklık edeceğim. Ama Zehra’yı konuşmam; adı benim hesabım değil. Tavımı ancak bu kadar tutabiliyorum.", then="n53")
N(d, "n53", NAR, "Defne’nin elleri kekikte duruyor. Haklı bulduğunu da, acıdığını da yüzünden okuyamıyorsun.", then="n70")
N(d, "n60", MUR, "Çıkarım. Bu odadan çıkar, herkesin önünde dururum. Af ise senin hakkın: sonra verirsin ya da vermezsin.", then="n61")
N(d, "n61", MUR, "Tav soğuyunca anlaşılır, evlat. Sıcakken verilen söz de, sıcakken verilen af da çatlar.", then="n62")
N(d, "n62", NAR, "Defne başını hafifçe sallıyor: ilk kez ‘evet’ der gibi. Murad havada yarım bir söz bırakıp yutuyor.", then="n70")

N(d, "n70", DEF, "Bir şey söylemem gerek. Ama bu odada değil; Zehra duyar. Duymaz, ama duyar.", then="n71")
N(d, "n71", MUR, "Ahit Metni kapağın altında. Önce Defne’yi dinle, evlat.", eff=[done("sp_44_murad")])


# =====================================================================================================
# PERDE 45 — Defne’nin Sırrı (ikili + tanık düeti; KALP 60 ‘Zehra’nın adı’; takip/güven bayrağına göre öfke/rahatlama)
# =====================================================================================================
d = new("dlg_sp45_defnenin_sirri", "sp45", DEF, "sp_45_defnenin_sirri", "Defne’nin Sırrı", "node_goreme", "n01",
        "KALP 60 ‘Zehra’nın adı’: mağara kandili; ‘Zehra’ya bakıyorum’ itirafı; Zehra Defne’nin teyzesi, ‘sus, korur’ evi; hub: çocukluk (merhamet) / Şifaiye mürekkebi = Murad’ın mektupları (hikmet) / "
        "tonik sandıkları = Murad’ın ağı (kurnazlık); S2: `flag_defne_takip` → öfke (Defne kapanır), `flag_defne_guven`/varsayılan → rahatlama; S3: Murad bastonla gelir (tanık düeti: Defne Murad’ın yarım cümlesini bitirir); "
        "KANAL Nusret kâğıdı (‘evde bakım’: Zehra ‘huzurlu’, adres boş, imza Nusret); ilişki seçimi: affet (barışma) / mesafe koy (barışma yok) / birlikte plan (barışma + ortak yük). "
        "Murad ‘karım’ demez (P44–P45). Kanca: ‘Bu kez sırrı birlikte taşıyalım.’",
        mode="ikili")
# --- Sahne 1: Mağara kandili
N(d, "n01", NAR, "Defne seni yatak odasından çıkarıp yan mağaraya götürüyor. Taş oyukta tek kandil; kurutma ipinde kekik, nane, civanperçemi.",
  then="n01b", scene=("1", "Mağara kandili"))
N(d, "n01b", NAR, "Oturmuyor. Elleri bir demet kekiği ayıklıyor; konuşacak bir şey arıyormuş gibi dalları tek tek eliyor.", then="n02")
N(d, "n02", DEF, "Zehra’ya bakıyorum.", then="n03")
N(d, "n03", DEF, "Üç yıldır her sabah. Avucundaki iz bu kış bileğine çıktı. Her yeni parmak boyu, benim bir gecem.", then="n04")
N(d, "n04", DEF, "Zehra benim teyzem. Adını bu mağarada ilk kez ‘teyzem’ diye söylüyorum.", eff=[clue("clue_defne_itiraf")], then="n05")
N(d, "n05", DEF, "Beni o büyüttü. Ben altı yaşındayken uykuya yattı. Evde herkes fısıldadı: ‘sus, korur.’ Neyi, kimden; söylemediler.", then="n06")
N(d, "n06", DEF, "Murad bana ‘sır tutmak korur’ dedi. Ben de korudum: onu, teyzemi, seni. Seni korurken sana yalan söyledim.", then="n07")
N(d, "n07", NAR, "Defne kekiğin dalını ezmeden bırakıyor. Konuşmak onu hafifletmemiş; yalnızca açığa çıkarmış.",
  ch=[C("Altı yaşında… O zaman seni kim avuttu?", "n10", tone="merhamet", once=True),
      C("Mektupların mürekkebi senden mi çıkıyordu?", "n11", tone="hikmet", once=True),
      C("Tonik sandıkları Murad’ın ağıydı, değil mi?", "n12", tone="kurnazlik", once=True),
      C("Devam et, Defne.", "n20")])
N(d, "n10", DEF, "Kimse. Bir kedi vardı; ona anlattım, kimseye söylemedi. Sır tutmayı ondan öğrendim.", then="n10b")
N(d, "n10b", DEF, "Kekiği de o evde sevdim. Tavanda kurur, altında büyürsün. Şimdi tavanı ben asıyorum.", then="n07")
N(d, "n11", DEF, "Benden. Şifaiye kâtipleri kekik buharında okunan mürekkep kullanır. Murad onu mektuba çevirdi; ben kaynatırım, ben katlarım.", then="n11b")
N(d, "n11b", DEF, "Gökçepınar’da zarfı buharda ben açtım; kimin eli olduğunu biliyordum. Biliyordum, sustum. Zincir: ben, Zeynep, Hagop.", then="n07")
N(d, "n12", DEF, "Evet. Her sandık bir yatak başına gider; bedelini ödeyemeyen ailelere. Şişe uyutmuyor, yaşatıyor. Tarif Murad’ın, eller benim.", then="n12b")
N(d, "n12b", DEF, "İzimi gizlemedim; kekik zaten kendini ele verir. Bilen biri bir gün gelirdi. Sen geldin.", then="n07")

# --- Sahne 2: takip / güven
N(d, "n20", NAR, "Defne kandile dönüyor. Han avlusundaki geceyi düşünüyor; sen de. Aranızda Gökçepınar’dan beri taşıdığı sessizlik duruyor.",
  route=[dict(cond=c_flag("flag_defne_takip"), next="n21t"), dict(cond=c_flag("flag_defne_guven"), next="n21g"),
         dict(cond=None, next="n21g")], scene=("2", "Takip ya da güven"))
N(d, "n21t", NAR, "Defne gözlerini kandilden ayırmıyor. Sesi yükselmiyor; yalnızca kısalıyor.", then="n22t")
N(d, "n22t", DEF, "Han avlusu. Sandığın arkası. Ayak sesin kekiğe karıştı. Bildim.", then="n23t")
N(d, "n23t", DEF, "Sustum. Sır bendeydi, kâğıt sende. Ama izlenmek… sırdan ağır geldi.", then="n24t")
N(d, "n24t", NAR, "Defne dalı eziyor; koku birden keskinleşiyor. Kızınca sessizleşen biri, sessizliğini kekiğe dökmüş.",
  ch=[C("Haklısın. Sormam gerekirdi. Özür dilerim.", "n25t1", tone="merhamet", eff=[rel(DEF, 4)]),
      C("İzledim; çünkü saklayan sendin. İkimiz de aynı hatadayız.", "n25t2", tone="yigitlik", eff=[rel(DEF, -3)]),
      C("Sormadan izlemek de, sormadan susmak da aynı hata. Konuşalım.", "n25t3", tone="hikmet", eff=[rel(DEF, 2)])])
N(d, "n25t1", DEF, "Özür kolay söylenir. Ama duydum. Kekik gibi: hemen değil, yavaş yavaş kokar.", then="n30")
N(d, "n25t2", DEF, "Aynı değil. Ben ağır olanı taşıdım. Ama konuşuyoruz; bugünlük bu yeter.", then="n30")
N(d, "n25t3", DEF, "Aynı hata. Belki. İlk adımı ben attım, itiraf ettim. İkincisi sende.", then="n30")
N(d, "n21g", NAR, "Defne omuzlarını indiriyor; ilk kez kekiği bırakıp ellerini açıyor. Avuçları boş ve ürkek.", then="n22g")
N(d, "n22g", DEF, "Kâğıdı bana verdin. Sormadın. Bir insanın en çok korktuğu şey, sorulmaktır.", then="n23g")
N(d, "n23g", DEF, "Rahatladım. Yalan söylemeyeceğim: korkuyordum. Sormadığın için konuşabiliyorum.", then="n24g")
N(d, "n24g", NAR, "Defne gülümsemeye yakın bir şey yapıyor; vazgeçiyor. Bekliyor.",
  ch=[C("Korkman gerekmiyordu. Sır senindi; ben yalnız bekledim.", "n25g1", tone="merhamet", eff=[rel(DEF, 4)]),
      C("Güven sorulmadan verilir. Bedelini sonra konuşuruz.", "n25g2", tone="hikmet", eff=[rel(DEF, 3)]),
      C("Sırrını taşıyabilirim. Taşıyamazsam söylerim.", "n25g3", tone="yigitlik", eff=[rel(DEF, 3)])])
N(d, "n25g1", DEF, "Bekledin. Bekleyen çok az. Çoğu ya sorar ya gider.", then="n30")
N(d, "n25g2", DEF, "Bedeli… biliyorum. Ben de ödemek istiyorum.", then="n30")
N(d, "n25g3", DEF, "Taşıyamazsan söylersin. Bu cümleyi bana kimse kurmamıştı.", then="n30")

# --- Sahne 3: tanık düeti (Defne ↔ Murad) · KANAL Nusret kâğıdı · ilişki seçimi
N(d, "n30", NAR, "Kapıda bir baston sesi. Murad duvara tutunarak geliyor; yüzü kandil ışığında bir kâğıt kadar ince.",
  then="n31", scene=("3", "Murad kapıda · Nusret’in kâğıdı"))
N(d, "n31", MUR, "Dinlemek istemedim. Kapı ince. Ben… şey, dinledim.", then="n32")
N(d, "n32", DEF, "Yatağına dön. Dinlenmen gerek.", then="n33")
N(d, "n33", MUR, "‘Sus, korur’ dediğimde sen küçüktün; ben büyüktüm. Yanılan… şey. Yanılan ben… Cümleyi sen bitir, Defne.", then="n34")
N(d, "n34", DEF, "Yanılan sendin. Ama korkan da sendin. Ben de. İkimiz birbirimizi korurken ikimizi de susturduk.", then="n35")
N(d, "n35", NAR, "Murad’ın bakışı ilk kez ellerinden ayrılıp Defne’nin yüzüne kayıyor. Orada kalıyor.", then="n36")
N(d, "n36", MUR, "Sana yük oldum. Tavı kaçan demir ocağa yaslanır; ocak da yanar. Özür dilerim, Defne.", then="n37")
N(d, "n37", DEF, "Özrü kabul ediyorum. Yükü değil. Yük paylaşılmadan kabul edilmez.", then="n40")
N(d, "n40", NAR, "Defne cebinden katlanmış bir kâğıt çıkarıyor; tereddüt ediyor, sonra masaya, kandilin altına koyuyor.",
  ch=[C("O kâğıt ne?", "n41", tone="hikmet", once=True),
      C("Nusret’i kullanabiliriz: Konsey’e karşı ilk çatlak bu.", "n42", tone="kurnazlik", once=True),
      C("Zehra uyandığında ona ne söylemek isterdin?", "n43", tone="merhamet", once=True),
      C("Söyleyecek başka şey yok. Kararımı vereyim.", "n50")])
N(d, "n41", DEF, "Şifaiye’nin ‘evde bakım’ kaydı. Zehra: ‘huzurlu’. Adres hanesi boş; bilerek. İmza: Nusret.", then="n41b")
N(d, "n41b", MUR, "Nusret… Adresi yazmadı; yazsaydı Konsey kapıyı çalardı. İmzayı kendi eliyle atmış, ama… vicdanı vardı galiba.", then="n40")
N(d, "n42", DEF, "Kekik sıkılmaz, hafifçe ezilir; kokusu kendiliğinden gelir. Nusret de öyle. Sıkarsan kırılır.", then="n40")
N(d, "n43", DEF, "‘Buradayım.’ Başka bir şey değil. Üç yıldır bunu söylüyorum; duyuyor mu, bilmiyorum.", then="n40")

N(d, "n50", NAR, "Üçünüz de susuyorsunuz. Kandil çıtırdıyor. Defne sana bakıyor: soru yok, yalnızca bekleyiş.",
  ch=[C("Affet: ‘Taşımak ağırdı; artık yalnız değilsin.’ (Barışma; Defne açılır)", "n51", tone="merhamet",
        eff=[flag("flag_defne_barisma"), rel(DEF, 10), trait("merhamet", 3)]),
      C("Mesafe koy: ‘Bundan sonra yarım cevap yok.’ (Barışma yok; Defne kapanır)", "n55", tone="yigitlik",
        eff=[rel(DEF, -4), trait("yigitlik", 3)]),
      C("Birlikte plan: ‘Sırrı üçümüz taşırız: kâğıt, ağ, Zehra.’ (Barışma; ortak yük)", "n58", tone="hikmet",
        eff=[flag("flag_defne_barisma"), rel(DEF, 8), trait("hikmet", 3)])])
N(d, "n51", DEF, "Yalnız değil. Bu cümleyi kendime hiç kuramadım. (Susar.) Sen kurdun.", then="n52")
N(d, "n52", NAR, "Defne kekiği bırakıyor; ellerini senin ellerinin yanına koyuyor, dokunmadan. Kekik kokusu mağarayı ısıtıyor.", then="n53")
N(d, "n53", DEF, "Bu kez sırrı birlikte taşıyalım.", eff=[done("sp_45_defnenin_sirri")])
N(d, "n55", DEF, "Tamam.", then="n56")
N(d, "n56", NAR, "Defne kekiği toplayıp kalkıyor. Kapıda duruyor; dönmüyor. Murad ona uzanıyor, elini havada bırakıyor.", then="n57")
N(d, "n57", MUR, "Zaman ver, evlat. Tav acele edilirse çatlar. Kekik de ezilince kokar; hemen değil.", then="n57b")
N(d, "n57b", DEF, "Yarım cevap yok. Soru da yok. Yanında yürürüm; sırrı ayrı taşırım.", eff=[done("sp_45_defnenin_sirri")])
N(d, "n58", DEF, "Üçümüz. Sırrın bir adı, bir yeri, bir sayısı var: Nusret’in kâğıdı, tonik ağı, Zehra. Birlikte.", then="n59")
N(d, "n59", MUR, "Ben yazarım. Adları, yolları, sayıları. Yazmayı bilirim; konuşmayı… (Ellerine bakar.) Yazmayı bilirim.", then="n60")
N(d, "n60", DEF, "Bu kez sırrı birlikte taşıyalım.", eff=[done("sp_45_defnenin_sirri")])


# =====================================================================================================
# PERDE 46 — Ahit Metni (solo_ic kapak okunur + solo_belge Ahit Metni 5. satır; R10–R11: ucu açık, Nare = Zümrüt’ün kızı)
# =====================================================================================================
d = new("dlg_sp46_ahit_metni", "sp46", MUR, "sp_46_ahit_metni", "Ahit Metni", "node_goreme", "n01",
        "Ocak odası: kekik buharıyla kapağın gizli yazısı (‘Kimseye güvenme — bedelini bilmeden’) [iç ses ×3]; altı satır = altı Kapı (Söz/Emek/Rıza/Sır/Vakit/Kefalet), 5. satır matbu ‘ucu açık kalmasın’ + "
        "sola yatık elle ‘— bütün aç doyana dek’ (Zümrüt’ün eli: Gülek defterleri / davet kâğıdı); Murad hatanın tarihçesini anlatır: Kara Kış, küçük mühür, altı gönüllü kefil, ‘süre yaz’; "
        "hub: altı kişi → Nare = Zümrüt’ün kızı, alt kattaki çay / ‘doyana dek’ nedeni / ‘neden yazdırmadın’; Murad ilk kez ‘karım’ der (P44–45’te yasaktı); "
        "kanca: ‘Süresiz ahdi yalnız bitirenler bitirir; biz hâlâ onu bitirmedik.’",
        mode="solo_ic")
# --- Sahne 1: kekik buharı altında kapağın gizli yazısı (iç ses)
N(d, "n01", NAR, "Murad’ın ocak odası: soğuk bir körük, kararmış bir örs, bakır bir kazan. Defne kazana bir avuç kekik atıyor; su fokurduyor.",
  then="n02", scene=("1", "Kekik buharı altında"))
N(d, "n02", NAR, "Pusulanın kapağı örsün üstünde, çiziklerle dolu. İlk günden beri kimseye bir şey söylemeyen o çizikler.",
  eff=[cue("kapak_buhar")], then="n03")
N(d, "n03", DEF, "Kapağa kekik mürekkebiyle yazdı; üstünü çizdi. Buhar çiziği değil, yazıyı kaldırır.", then="n04")
N(d, "n04", MUR, "Çizmek de bir saklamaktır. Ucuz saklamak. Ben… şey, hep ucuz sakladım.", then="n05")
N(d, "n05", NAR, "Kazanı örsün yanına çekiyorlar. Buhar kapağın üstünde dolaşıyor; çiziklerin altından yeşil harfler yüzüyor.", then="n06")
N(d, "n06", NAR, "Kapağın tam ortasında, Murad’ın el yazısıyla tek satır: ‘Kimseye güvenme — bedelini bilmeden.’", then="n07")
N(d, "n07", NAR, "Bir yıl boyunca yarım bir cümleyle yürüdüğünü anlıyorsun. İçinden bir ses konuşuyor.",
  ch=[C("Yarım okumuşum: güvensizlik değil, hesap istemiş.", "n08a", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Beni korumak için yazmış. Kırılmak değil, anlamak gerek.", "n08b", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("Yarısını saklayan yarısıyla yönetir. Bunu ona söyleyeceğim.", "n08c", tone="yigitlik", eff=[trait("yigitlik", 2)])])
N(d, "n08a", NAR, "Güven bir borçtur; bedeli bilinmeden imza atılmaz. Murad ilk dersi kapağa kazımış; ikinci yarısı çiziğin altındaymış.", then="n09")
N(d, "n08b", NAR, "Murad ‘güvenme’ dememiş; ‘körü körüne güvenme’ demiş. Cümleyi yarım okuyan yalnız sen değildin; yarım yazan da vardı.", then="n09")
N(d, "n08c", NAR, "Yarısını saklayan yarısıyla yönetir. Bunu ona söyleyeceksin; ama önce kapağın gerisini okumak gerek.", then="n09")

# --- Sahne 2: altı satır, altı Kapı (belge)
N(d, "n09", MUR, "Altında altı satır var. Gözlerim eskisi gibi değil; sen oku, ben tamamlarım.", then="n10", scene=("2", "Altı satır, altı Kapı"))
N(d, "n10", NAR, "Alt yarıda ince, düzgün harflerle altı satır; her satırın başında küçük bir daire. Kara Kış ahdinin metni.",
  eff=[clue("clue_ahit_metni"), flag("flag_ahit_metni_okundu")], then="n11")
N(d, "n11", NAR, "Birinci: SÖZ. ‘Ahit ağızdan çıkar; ağız verir, kulak tutar.’ Sivas’ın Kapısı: Hagop’un hanı, çayın başı.", then="n12")
N(d, "n12", NAR, "İkinci: EMEK. ‘Ahit elin işiyle ağırlaşır; ağırlığı ağaç da taşır, demir de.’ Ankara: Süleyman’ın kefesi.", then="n13")
N(d, "n13", NAR, "Üçüncü: RIZA. ‘Zorla verilen, verilmiş sayılmaz.’ Samsun: Temel’in kayığı, kayın bir kama.", then="n14")
N(d, "n14", NAR, "Dördüncü: SIR. ‘Ahdin yükünü bilenin ağzı mühürlüdür; bilmeyen sorar.’ Mersin: Belkıs’ın mağarası.", then="n15")
N(d, "n15", NAR, "Beşinci: VAKİT. Matbu satır: ‘Vakit yazılır; ahdin ucu açık kalmasın.’ Yanında, sola yatık bir elle: ‘— bütün aç doyana dek.’",
  eff=[clue("clue_ucu_acik")], then="n16")
N(d, "n16", MUR, "Şablon doğru. Doldurulan… yanlış. ‘Doyana dek’ bir tarih değil, bir umut. Umut ahdin ucunu açar; açık uç bitmez.", then="n17")
N(d, "n17", NAR, "Sola yatık el, ölçülü, hiç acele etmeyen. Bu yazıyı bir yerde görmüştün.",
  ch=[C("Gülek Hanı defterlerinin parafı. Aynı el: Zümrüt.", "n18a", tone="kurnazlik", eff=[trait("kurnazlik", 2)]),
      C("Davet kâğıdı. ‘Biz’ diye yazan el: Zümrüt.", "n18b", tone="hikmet", eff=[trait("hikmet", 2)])])
N(d, "n18a", MUR, "Evet. Zümrüt. O zaman genç bir kâtipti; eli o zaman da ölçülüydü. Kalbi değil.", then="n19")
N(d, "n18b", MUR, "Evet. ‘Biz’ diye yazar, ‘ben’ diye düşünür. Hep böyleydi. Kâtiptir; el, onun kendisidir.", then="n19")
N(d, "n19", NAR, "Altıncı: KEFALET. ‘Kefil bedeli görür; bedeli görmeyen kefil olamaz.’ İstanbul: Emine’nin tezgâhı.", then="n20")
N(d, "n20", DEF, "Her satır bir kapı. Murad ahdin her satırına bir bekçi yerleştirdi. Kekik de altı yaprak gibi: biri eksik, koku eksik.", then="n21")

# --- Sahne 3: hatanın tarihçesi (Murad)
N(d, "n21", NAR, "Murad örsün kenarına tutunuyor. Defne yanında duruyor, ellerini uzatmıyor; uzatmaması da bir uzatma.",
  then="n22", scene=("3", "Hatanın tarihçesi"))
N(d, "n22", MUR, "Kara Kış. Yirmi dört kış önce. Heyet’in genç kâtibi eski levhalardan bir küçük mühür öğrenmişti: ambar ahdi.", then="n23")
N(d, "n23", MUR, "Altı gönüllü kefil lazımdı: bedeli avuçlarında taşıyacak, uykuya yatacak olanlar. Zehra… elini ilk kaldıran oldu.", then="n24")
N(d, "n24", MUR, "Karım. (Susar.) Bu sözcüğü üç yıldır yüksek sesle ilk kez söylüyorum.", then="n25")
N(d, "n25", MUR, "‘Süre yaz’ dedim. Ahit de demir gibi: tavı yoksa çatlar. Süre, ahdin tavıdır. Dinlemediler. Dinletemedim.", then="n26")
N(d, "n26", NAR, "Murad susuyor. Kazanın buharı kapağın üstünden çekiliyor; yazı yavaş yavaş sönüyor, ama zihninde kalıyor.",
  ch=[C("Altı gönüllü kimdi?", "n30", tone="merhamet", once=True),
      C("Zümrüt neden ‘doyana dek’ yazdı?", "n40", tone="hikmet", once=True),
      C("Sen neden yazdırmadın? Elin vardı, ağzın vardı.", "n50", tone="yigitlik", once=True),
      C("Hatayı anladım. Şimdi ne yapacağız?", "n60")])
N(d, "n30", MUR, "Zehra, Nare, bir ebe, bir fırıncı, iki çoban. Adlarını Mühürhane tutar; ben ancak ikisini yüzümle bilirim.", then="n31")
N(d, "n31", MUR, "Nare, Zümrüt’ün kızıydı. On yedi yaşında. Zümrüt ‘gönüllü yok’ dedi; kızı elini kaldırdı. Zümrüt ‘hayır’ diyemedi.", then="n32")
N(d, "n32", DEF, "Her akşam alt kata taze bir bardak çay iniyor. O bardak Nare’nin.", eff=[clue("clue_nare_zumrut")], then="n33")
N(d, "n33", NAR, "Zümrüt’ün ‘biz içmeyiz; çay onun hakkı’ dediği çay, bir kızın hakkıymış. ‘Biz’ dilinin altındaki ağırlık şimdi başka tartılıyor.", then="n26")
N(d, "n40", MUR, "‘Doyana dek’ bir söz; ‘şu güne dek’ bir yük. Birini yazarsan kimseyi geri çekmezsin; ötekini yazarsan kendi kızını da.", then="n41")
N(d, "n41", MUR, "Yanlış hesap. Ama anne hesabı. Ben de aynı hatayı yaptım: ‘tek başıma taşırım’ dedim; ucunu ben de açık bıraktım.", then="n26")
N(d, "n50", MUR, "Vardı. Ağzım yoktu. ‘Süre yaz’ dedim, bir kez. İkinci kez söyleyemedim. Sonra… kaçtım.", then="n51")
N(d, "n51", DEF, "Bir kez yetmez. Kekik bile üç suda yıkanır.", then="n26")

N(d, "n60", NAR, "Kapak soğuyor, yazı siliniyor. Altı satırın ağırlığı odada kalıyor. İçinden bir ses, hükmünü tartıyor.",
  ch=[C("Zümrüt yalnız hasım değil; bir anne. Bunu unutmamalıyım.", "n61a", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("Hata satırda başladı; satırı düzeltmeden kimseyi suçlamam.", "n61b", tone="hikmet", eff=[trait("hikmet", 2)])])
N(d, "n61a", NAR, "Düşmanı iki parçaya ayırmak zor: kefen gibi bir sessizlik ve bir bardak sıcak çay. İkisi de aynı ellerden.", then="n62")
N(d, "n61b", NAR, "Kefaleti düzeltmek için önce ahdin ucunu bulmak gerek. Uç hâlâ açık; ama artık nerede olduğunu biliyorsun.", then="n62")
N(d, "n62", MUR, "Süresiz ahdi yalnız bitirenler bitirir. Biz hâlâ onu bitirmedik.", eff=[done("sp_46_ahit_metni")])


# =====================================================================================================
# PERDE 47 — Sofranın Hesabı (topluluk: Murad, Matteo, Defne; plan kurma; KANAL: Kerem haberi, Emine’nin kefalet kuşağı)
# =====================================================================================================
d = new("dlg_sp47_sofranin_hesabi", "sp47", MAT, "sp_47_sofranin_hesabi", "Sofranın Hesabı", "node_goreme", "n01",
        "Sofra odası: Murad’ın belinde Emine’nin kefalet kuşağı (KANAL); Matteo Murad’a rota satışını itiraf eder (‘silme; borcun adı kalsın, ödemesi sofrada olsun’); Matteo’nun defteri: altı han × 140 kişi = 840 kâse + somun, "
        "toplam 5.400 akçe, nakit açığı 800 (seçim: halk / Venedik kredisi / kefil payı) [Sofra bütçesi → P56]; Murad ilkesi ‘rıza olmadan sofra ahdi yerine getirmez’ (clue_sofra_sarti), "
        "çıkar çatışması (Matteo ‘önce mal, sonra imza’ ↔ Murad ‘oy önce’ ↔ Defne ‘Murad’ın nefesi kısa’) → 3 çözüm; altı kefilin sofra görevi; Murad’ın çorbası (‘tuzu yetmedi’ = altıncı kaşık) ve baharat işaret dili; "
        "riskler: kış, Konsey; Kerem Galata’dan ayrıldı (‘Af dilemek için geç mi?’); kanca: ‘Hesabı yaptım. Sorun hesapta değil; insanlarda.’",
        mode="topluluk")
# --- Sahne 1: Matteo’nun defteri
N(d, "n01", NAR, "Sofra odası: uzun bir taş masa, başında Murad; Defne bir adım arkada, elinde kekik çayı. Kapıda Matteo, defteri göğsüne bastırmış.",
  then="n01b", scene=("1", "Matteo’nun defteri"))
N(d, "n01b", NAR, "Murad’ın belinde sık dokunmuş bir kuşak. Çözgüsü Kapalıçarşı usulü; tanıyorsun: Emine’nin tezgâhı.", then="n02")
N(d, "n02", MAT, "Usta… Ben şunu biliyorum: seni burada görmeyi çok istedim. Çok da korktum.", then="n03")
N(d, "n03", MUR, "Aldo’nun oğlu. Gel… şey, otur. Defterini getirmişsin. Aldo da getirirdi; yatağa bile.", then="n04")
N(d, "n04", MAT, "Güzel kuşak, Usta. Defterime yazarım: çözgü iki kat, fiyat dört kat. (Gülmeye çalışır; olmuyor.)", then="n04b")
N(d, "n04b", MUR, "Emine dokudu: ‘kefil de belini bağlar.’ Hediye değil; borç. Her kefalet bir borçtur, Matteo.", then="n05")
N(d, "n05", MAT, "Ben şunu biliyorum: rotanı sattım. On iki yıl önce, babamın borcu için, Rüstem’e. Bunu bu odada söyleyeceğimi sanmazdım.", then="n06")
N(d, "n06", MUR, "Biliyordum. Kızmadım; asıl rotayı kimseye vermemiştim. Kopya, kopya kaldı.", then="n07")
N(d, "n07", MAT, "Yine de deftere yazdım: ‘Murad Usta’ya borç: bir rota.’ Silmedim. Silemedim.", then="n08")
N(d, "n08", MUR, "Silme. Borcun adı kalsın; ödemesi sofrada olsun.", then="n09")
N(d, "n09", DEF, "Yarım saat. Sonra yatak. Murad’ın gücü bu masaya yetmeyecek; hesabı ona göre yap.", then="n10")
N(d, "n10", MAT, "Defteri açıyorum. Altı han, han başı yüz kırk kişi: sekiz yüz kırk kâse çorba, sekiz yüz kırk somun. Tek gece.", then="n11")
N(d, "n11", MAT, "Kâse üç akçe, somun iki; odun, taşıma, mum bin iki yüz. Toplam beş bin dört yüz. Ama bu parayı kimse cebinden vermez.", then="n12")
N(d, "n12", MAT, "Hancı ocağını verir, köylü unu, Yörük odunu, mağara tuzu. Nakit açığı sekiz yüz akçe. Onu nasıl kapatırız, yoldaş?",
  ch=[C("Halka açalım: herkes getirdiği kadar getirsin. (Yavaş; rızalı)", "n13h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Defterini kefil göster: Venedik’ten kredi aç. (Hızlı; faiz görünür)", "n13k", tone="kurnazlik", eff=[trait("kurnazlik", 2)]),
      C("Altı kefil kendi payını getirsin; kimse yük sayılmasın. (Küçük; rızalı)", "n13m", tone="merhamet", eff=[trait("merhamet", 2)])])
N(d, "n13h", MAT, "Halk… (Defteri çevirir.) Yavaş, ama defter bunu sever: kimse borçlu çıkmaz. On gün fazla; yarım kış fazla.", then="n20")
N(d, "n13k", MAT, "Venedik faizi yüzde on iki. Ben şunu biliyorum: faiz de görünür bedeldir. Defterimde yazar; kimse saklamaz.", then="n20")
N(d, "n13m", MAT, "Altı kefil, altı pay: yüz otuz üç akçe. Küçük; ama kimse ‘ben yüklendim’ demez. Defter bunu da yazar.", then="n20")

# --- Sahne 2: Murad’ın ilkesi · çıkar çatışması
N(d, "n20", MUR, "Doyurmak yetmez. Rızasız doyurmak zorla yedirmektir. Rıza, ahdin tavıdır: fazlası yakar, azı çiğ bırakır.",
  then="n21", scene=("2", "Murad’ın ilkesi"))
N(d, "n21", MUR, "Altı han, aynı gece, altı ocak açık; kimse aç yatmasın. Ama her ocağın kefili ‘evet’ demeli. Önce oy; sonra sofra.",
  eff=[clue("clue_sofra_sarti")], then="n22")
N(d, "n22", MAT, "Yoldaş, defterden konuşuyorum: oy beklemek zaman. Kış kapıda. Hanlara önce haber salalım; kefiller sonra onaylar. Önce mal, sonra imza.", then="n23")
N(d, "n23", MUR, "‘Önce mal, sonra imza.’ İlk Kara Kış’ın yöntemiydi: önce ambar açıldı, sonra kefiller uyutuldu. Ben aynı yoldan yürümem.", then="n24")
N(d, "n24", DEF, "Murad’ın nefesi kısa. Bu gece karar verin; ama kısa.", then="n25")
N(d, "n25", NAR, "Matteo defterin kenarını sıkıyor. Murad’a bakıyor; Defne’ye; sana. Karar masada, senin.",
  ch=[C("Oy önce. Rıza olmadan sofra doyurmaz.", "n26h", tone="hikmet", eff=[rel(MUR, 4), rel(MAT, -1), trait("hikmet", 2)]),
      C("Hazırlık hemen başlasın; ilan oydan sonra. Hanlar hazır beklesin.", "n26k", tone="kurnazlik", eff=[rel(MAT, 3), trait("kurnazlik", 2)]),
      C("Murad’ı yormayalım. Plan yazılı gitsin; kefiller yüz yüze karar versin.", "n26m", tone="merhamet", eff=[rel(DEF, 3), trait("merhamet", 2)])])
N(d, "n26h", MUR, "Oy önce. Evet. (Gözlerini sana kaldırır.) Mektupta bunu daha iyi söylerdim.", then="n27")
N(d, "n26k", MAT, "Hazırlık, ilan değildir. Hesabı sevdim. Defterin sağ sayfasına hazırlık, sol sayfasına oy yazarım.", then="n27")
N(d, "n26m", DEF, "Yazıyı ben yazarım: kekik mürekkebiyle; yalnız kefil okur. Murad söyler, buhar mühürler.", then="n27")

# --- Sahne 3: plan ve riskler
N(d, "n27", NAR, "Matteo defterin yeni bir sayfasına ‘Sofra’ yazıyor, altına altı sütun çiziyor. Murad kalemi bir an tutuyor, bırakıyor.",
  then="n28", scene=("3", "Plan ve riskler"))
N(d, "n28", MAT, "Altı kefil, altı görev: Hagop çayı kaynatır, Süleyman tartıyı tutar, Temel balığı getirir, Belkıs tuzu, Eleni ışığı, Emine kuşağı.", then="n29")
N(d, "n29", MUR, "Çorba her handa aynı, aynı sıra. ‘Tuzu yetmedi’ derdim: tuz altıncı kaşıktı. Altıncı oy gelince tuz yeter.", then="n30")
N(d, "n30", MAT, "Haber? Altı hana aynı gün mektup gitmez; Konsey okur. Baharat işaret dili: kimyon altı, sumak bir. Altı han, bir gece.", then="n31")
N(d, "n31", DEF, "Riskler. Kış: yollar kapanır. Konsey: aynı gece ocak yakar, ahdi kendi bitirmek ister. Mühür kimin elinde kalır?", then="n32")
N(d, "n32", MUR, "Kimsenin. Sofra şartı yerine getirir; ahdi çözmek ayrı iş. O da altı oyla. (Susar.) Sonrası… sonra anlatırım.", then="n33")
N(d, "n33", MAT, "Bir şey daha. Kerem Galata’dan ayrılmış. Bana senin için bir not bırakmış: ‘Af dilemek için geç mi?’ Kime, yazmamış.",
  ch=[C("Hiçbir şey için geç değil. Yaz ona.", "n34m", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("Af, geç kalınca değer kazanır. Ama beklemesin.", "n34h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Önce hesabı verecek. Sonra konuşuruz.", "n34y", tone="yigitlik", eff=[trait("yigitlik", 2)])])
N(d, "n34m", MAT, "Yazarım. Defterin kenarına değil; kendi kâğıdıma. Ona ‘geç değil’ yazmak, bana da iyi gelecek.", then="n35")
N(d, "n34h", MAT, "Geç kalan af, erken kalan kinden iyidir. Not ettim; defter ‘geç’ sözcüğünü sever.", then="n35")
N(d, "n34y", MAT, "Önce hesap, sonra af. Defter bu sırayı sever; hesabı yazan kâtip de.", then="n35")
N(d, "n35", MAT, "Hesabı yaptım. Sorun hesapta değil; insanlarda.", eff=[flag("flag_sofra_plani"), done("sp_47_sofranin_hesabi")])


# =====================================================================================================
# PERDE 48 — Göreme’de Gece (tanık: Karakaş ↔ Murad; D11 sonuçlarına göre 3 varyant; köy misafirliği ya da Aksaray tüneli; kanca: ‘Bir kefil daha.’)
# =====================================================================================================
d = new("dlg_sp48_goremede_gece", "sp48", KAR, "sp_48_goremede_gece", "Göreme’de Gece", "node_urgup", "n01",
        "Gece uyarısı (Nuri: Aksaray yolunda meşaleler; kapılarda Üç Gün Kanunu mumları); Konsey’in ziyareti, D11’e göre: TAM → kâtip Zümrüt’ün kapak talebini okur (3 yanıt) / SAHTE → ‘kurşun parça’, yedi atlı "
        "(yol eşkıyası kılığında; dövüş ya da barışçıl yanıt) / ATEŞKES → Karakaş yalnız, ak damgalı avuçla denetime gelir; tanık düeti: Karakaş ↔ Murad (‘Rapor: Murad Usta üç yıl önce öldü’; ‘Zümrüt’e borcum var’; "
        "‘Söyleme. Söylersen duyarım; duyarsam yazarım.’); çıkış: köy misafirliği (Üç Gün Kanunu, avuca un izi: flag_goreme_koylu_saklar) ya da Aksaray tüneli (flag_goreme_tunel_kacis); +60 akçe; "
        "kanca: Karakaş avuç izine bakar: ‘Bir kefil daha.’ (fs_karakas_bakis → P59).",
        mode="tanik")
# --- Sahne 1: gece uyarısı
N(d, "n01", NAR, "Göreme’nin peribacaları ay ışığında bir kervan gibi sıralanmış. Köyün her kapısında bir mum: Üç Gün Kanunu’nun ışığı.",
  then="n02", scene=("1", "Gece uyarısı"))
N(d, "n02", NUR, "Ahbap, duydum ki… yok, söylememeliyim. Ama sen duy: Aksaray yolunda meşaleler. Yedi, sekiz atlı. Biri hiç konuşmuyor.", then="n03")
N(d, "n03", DEF, "Kapıdaki mumlar köylünün. Kapıda mum varsa içeride misafir var; üç gün soru yok. Kanunu Yörüklerden almışlar.", then="n04")
N(d, "n04", NUR, "Konuşmayan adamın omuzları hep bir hizada. Kara Kış kadar sessiz. Adını… ahbap, adını sen biliyorsun.", then="n05")
N(d, "n05", NAR, "Meşaleler köy meydanına giriyor. Önde bir adam, elleri eyer başında; atlar yavaşlıyor, köpekler bile susuyor.",
  route=[dict(cond=c_flag("flag_rehine_tam"), next="n10t"), dict(cond=c_flag("flag_rehine_sahte"), next="n10s"),
         dict(cond=c_flag("flag_rehine_ateskes"), next="n10a"), dict(cond=None, next="n10t")], scene=("2", "Konsey’in ziyareti"))
# --- Varyant: TAM teslim → Zümrüt kapağı ister
N(d, "n10t", KAR, "Rapor: Göreme. Kâtip, Zümrüt Hatun’un yazısını okuyacak. Dinleyin.", then="n11t")
N(d, "n11t", NAR, "Yanındaki kâtip çırağı bir kâğıt açıyor. Sesi titrek ama harfler ölçülü: sola yatık bir elden.", then="n12t")
N(d, "n12t", NAR, "‘Biz, rızayla verilen Parçaları kabul ettik. Şimdi Pusulanın kapağını da isteriz: ahdin metni bizim elimizden çıktı; bizde durmalı.’", then="n13t")
N(d, "n13t", DEF, "Kapakta Ahit Metni var. Verirsen Murad’ın hatası da, Zümrüt’ün hatası da onun elinde kalır.", then="n14t")
N(d, "n14t", NAR, "Karakaş soru sormuyor; yalnız bekliyor. Meşalelerin dumanı kekik kokusuyla karışıyor.",
  ch=[C("Kapak bende. Zorla alınan söner; Rıza Kanunu bunu söyler.", "n15ty", tone="yigitlik", eff=[trait("yigitlik", 3)]),
      C("Kapağın kopyasını vereyim; aslı bende kalsın.", "n15tk", tone="kurnazlik", eff=[trait("kurnazlik", 3)]),
      C("Zümrüt’e söyle: beşinci satır ‘ucu açık kalmasın’ der. Nare için.", "n15tm", tone="merhamet", eff=[trait("merhamet", 3)])])
N(d, "n15ty", KAR, "Rapor: ret. (Sessizlik.) Sabaha dek köyden çıkmam. Atlılar kapıda bekler.", then="n20")
N(d, "n15tk", KAR, "Kopya… Rapor: kopya yetmez. Ama emir de yok. Bekleriz.", then="n20")
N(d, "n15tm", KAR, "Nare. (Yutkunur.) Rapor: iletilecek. O adı bu meydanda kimse söylemezdi.", then="n20")
# --- Varyant: SAHTE parça → Karakaş’ın adamları
N(d, "n10s", KAR, "Rapor: Bedesten’de teslim edilen Parçalar kurşun. İki ağırlık, iki yalan. Sahte.", then="n11s")
N(d, "n11s", NAR, "Karakaş’ın arkasında yedi atlı; yol eşkıyası kılığında Konsey’in elleri. Meşaleler bir an titriyor.", then="n12s")
N(d, "n12s", KAR, "Sahteyi veren el benimle gelir. Soru sormam. Emir veririm.", then="n13s")
N(d, "n13s", NUR, "Ahbap… yedi atlı, bir muhafız. Sayıyı tart: bu köyün kapılarında kaç mum yanıyor, bir de onu say.", then="n14s")
N(d, "n14s", NAR, "Meydan sessiz. Kapıların ardından nefes sesleri geliyor; köy seni izliyor.",
  ch=[C("Meydanda yedi atlıya karşı dururum. (Tehlikeli; köy zarar görebilir)", "n15sy", tone="yigitlik", eff=[cue("yol_eskiyasi_dovus"), trait("yigitlik", 3)]),
      C("Sahteyi ben istedim; kimseyi suçlama. Hesabı ben öderim.", "n15sm", tone="merhamet", eff=[trait("merhamet", 3)]),
      C("Asıl Parçalar başka yerde. Beni götürürseniz hiçbirini bulamazsınız.", "n15sk", tone="kurnazlik", eff=[trait("kurnazlik", 3)])])
N(d, "n15sy", NAR, "İlk iki atlı yere iniyor; çobanlar sopalarla meydana çıkıyor. Karakaş elini kaldırıyor: ‘Yeter.’ Kimse kanamadı; kimse de gülmüyor.", then="n15sy2")
N(d, "n15sy2", KAR, "Rapor: yetmedi. Ama bu gece yeter. (Sessizlik.) Ben köylüyle dövüşmem.", then="n20")
N(d, "n15sm", KAR, "Rapor: sorumlu belli. (Susar.) Dursun’un adını yazmayacağım. Rapor, bazı adları bilmeden de tamam olur.", then="n20")
N(d, "n15sk", KAR, "Pazarlık. Soru sormam. Sabaha dek beklerim; sonra alırım.", then="n20")
# --- Varyant: ATEŞKES → Karakaş denetime gelir
N(d, "n10a", KAR, "Rapor: denetim. Ateşkes metni yazılı: kefil, ahdin yerini görür.", then="n11a")
N(d, "n11a", NAR, "Karakaş atından iniyor; yalnız. Avucundaki ak damga meşalede soluk, süt gibi: yirmi dört yıl sonra ilk kefaleti.",
  eff=[cue("karakas_ak_damga")], then="n12a")
N(d, "n12a", KAR, "Murad’ın yerini Konsey’e söylemem. Yalnız ahdi yerine getirecek elleri görmek isterim.", then="n13a")
N(d, "n13a", DEF, "Denetim kısa olsun. Murad’ın nefesi kısa. Kekik bile uzun kaynatılınca acılaşır.", then="n14a")
N(d, "n14a", NAR, "Atlılar köyün girişinde bekletiliyor. Karakaş’ın yalnız gelmesi, bir güven işareti; ama bir sınav gibi de duruyor.",
  ch=[C("Hoş geldin, Karakaş. Kapıda mum yanıyor; sana da açık.", "n15am", tone="merhamet", eff=[trait("merhamet", 3)]),
      C("Denetim metnini bir kez daha okuyalım; eksik satır olmasın.", "n15ak", tone="kurnazlik", eff=[trait("kurnazlik", 3)]),
      C("Yalnız geldin. Kılıcı kapıda bırak; sonra konuşuruz.", "n15ay", tone="yigitlik", eff=[trait("yigitlik", 3)])])
N(d, "n15am", KAR, "Mum… (Bakışı kapılara kayıyor.) Rapor: misafir. Kanun kanundur.", then="n20")
N(d, "n15ak", KAR, "Rapor: metin. ‘Kefil ahdin yerini görür; açığa vurmaz.’ Eksik yok. Okumanı sevdim.", then="n20")
N(d, "n15ay", KAR, "Rapor: kılıç kapıda. (Kılıcını eyerin yanına asar.) Soru sormam.", then="n20")

# --- Sahne 3: Karakaş ↔ Murad (tanık düeti)
N(d, "n20", NAR, "Mağara ağzında bir gölge: Murad, bastonuna dayanmış, Defne’nin eli kolunda. Meşaleler yüzünü bir kâğıt gibi aydınlatıyor.",
  then="n21", scene=("3", "Karakaş ve Murad"))
N(d, "n21", KAR, "Murad.", then="n22")
N(d, "n22", MUR, "Doğan. Ben… şey. Rapor mu yazıyorsun yine?", then="n23")
N(d, "n23", KAR, "Rapor: Murad Usta, üç yıl önce öldü. Mühürhane kaydı kapalı.", then="n24")
N(d, "n24", MUR, "Kayıt eskimiş. Kayıtlar hep geç kalır.", then="n25")
N(d, "n25", KAR, "Yirmi dört yıl. (Yutar.) Ömer dağda. Hagop han tutuyor. Sen kaçtın.", then="n26")
N(d, "n26", MUR, "Kaçtım. Sen kaldın. İkimiz de yanlış yerde durduk; tavı kaçmış iki demir gibi.", then="n27")
N(d, "n27", NAR, "Karakaş’ın omuzları ilk kez bir hizadan sapıyor. Eli eyer başından kılıcın kabzasına kayıyor; bırakıyor.", then="n28")
N(d, "n28", KAR, "Zümrüt’e borcum var. (Yutar.) Rapor: borç.", then="n29")
N(d, "n29", MUR, "Ben sana bir şey diyecektim. Üç yıldır… şey. Yirmi dört yıldır.", then="n30")
N(d, "n30", KAR, "Söyleme. Söylersen duyarım; duyarsam yazarım.", then="n31")
N(d, "n31", NUR, "Duydum ki bu iki adam bir zamanlar aynı ateşin başında… yok. Söylemeyeyim. Gördüğüm yeter, ahbap.", then="n32")
N(d, "n32", DEF, "Yeter. Murad içeri. Nöbet ayrı, hastalık ayrı.", then="n33")
N(d, "n33", NAR, "Murad içeri çekiliyor; Karakaş gözüyle onu uğurluyor. Sonra sana dönüyor: sabaha dek bekleyecek. İki yol var.",
  ch=[C("Köye sığın: kapıda mum senin için de yanıyor. (Üç Gün Kanunu)", "n40", tone="merhamet",
        eff=[flag("flag_goreme_koylu_saklar"), trait("merhamet", 3)]),
      C("Meydanda dururum; Karakaş sabah yüzüme baksın. (Köy yanımda durur)", "n40y", tone="yigitlik",
        eff=[flag("flag_goreme_koylu_saklar"), trait("yigitlik", 3)]),
      C("Aksaray tüneliyle çık; Karakaş sabah boş bir meydan bulsun. (Gizli)", "n50", tone="kurnazlik",
        eff=[flag("flag_goreme_tunel_kacis"), trait("kurnazlik", 3)])])
N(d, "n40", NAR, "Yaşlı bir kadın kapısını açıyor: ‘Mum yanıyor, içeri.’ Sini, ekmek, tuz. Avucuna un bastırıyor: beyaz bir el izi.", then="n41")
N(d, "n40y", NAR, "Meydanın ortasında duruyorsun. Köylüler kapılarından çıkıp arkana diziliyor; yaşlı bir kadın avucuna un bastırıyor: beyaz bir el izi.", then="n41")
N(d, "n41", KAR, "Kanun kanundur. Rapor: misafir; üç gün. Köy kefil.", then="n42")
N(d, "n42", NAR, "Karakaş giderken durup avucundaki un izine bakıyor; sonra kendi avucuna. Gözü bir an Murad’ın kapısına kayıyor.", then="n43")
N(d, "n43", KAR, "Bir kefil daha.", then="n44")
N(d, "n44", NAR, "Atlılar dönüyor. Köy üç gün sizindir: Üç Gün Kanunu, yirmi dört yıl sonra bir Konsey muhafızını meydanda durdurdu.",
  eff=[gold(60)], then="n45")
N(d, "n45", DEF, "Üç gün. Murad ocağa dönmek istiyor. Pusulayı onaracağız; gücü yetsin diye kekik kaynatıyorum.", eff=[done("sp_48_goremede_gece")])
N(d, "n50", NUR, "Ahbap, tünel dar ama Aksaray’a çıkar. Duydum ki… yok, söylemeyeyim: bu tüneli Murad kazdırdı.", then="n51")
N(d, "n51", NAR, "Taş bir kapak kayıyor; tünel kekik ve nem kokuyor. Mumu yakmıyorsun; Nuri el yordamıyla yürüyor, sen onun omzunu tutuyorsun.", then="n52")
N(d, "n52", NAR, "Tünelin ortasındaki demir kafesten meydan görünüyor: Karakaş mağara ağzında, yalnız. Murad’ın kapısına bakıyor; kimse çıkmıyor.", then="n53")
N(d, "n53", NAR, "Karakaş avucunu meşalenin ışığına tutuyor.",
  route=[dict(cond=c_flag("flag_rehine_ateskes"), next="n53a"), dict(cond=None, next="n53b")])
N(d, "n53a", NAR, "Soluk, süt gibi bir iz: yirmi dört yıl sonra ilk kefaleti. Parmağını izin üstünden geçiriyor; silinmiyor.", then="n54")
N(d, "n53b", NAR, "Avucu boş: yalnız kılıç kabzasının nasırı. Çizgilere bakıyor; orada bir şey yazılı değil.", then="n54")
N(d, "n54", KAR, "Bir kefil daha.", then="n55")
N(d, "n55", NAR, "Sabaha dek orada kalıyor. Tünelin öbür ucunda Aksaray’ın sabahı bekliyor; Murad’ın kapısı kapalı kaldı, kimse uyanmadı.",
  eff=[gold(60), done("sp_48_goremede_gece")])


# =====================================================================================================
# PERDE 49 — Pusula Onarımı (zanaat sınavı; altı katman; Murad’ın ilk tam cümlesi; MEKTUP L8; kanca: ‘Pusula Sivas’a dönüyor: Hagop ilk durak.’)
# =====================================================================================================
d = new("dlg_sp49_pusula_onarimi", "sp49", MUR, "sp_49_pusula_onarimi", "Pusula Onarımı", "node_goreme", "n01",
        "Gecenin sabahı (köy misafirliği ya da tünel dönüşü); ocak üç yıl sonra ilk kez yanar; altı katman = altı Kapı (Hagop’un çayı, Süleyman’ın kefesi [Emek], Temel’in kayını, Belkıs’ın pulu, "
        "Eleni’nin gelgit çizelgesi [Vakit], Emine’nin çözgüsü); su verme (tav) seçimi; altı kefilin avucu ışık olur (`clue_kefil_pusulasi`); yedinci yuva boş = ‘ucu açık’ (fs_ucu_acik); "
        "Matteo’nun defteri; Zeynep kapıda (peçeli ulak); Murad ilk kez yarım bırakmadan, gözünün içine bakarak konuşur; MEKTUP L8 (Defne taşır): ‘Bedel görünür olduktan sonra güven başlar.’ "
        "Kanca: ‘Pusula Sivas’a dönüyor: Hagop ilk durak.’",
        mode="ikili")
# --- Sahne 1: atölye, altı katman
N(d, "n01", NAR, "Sabah. Üç yıl sonra ocak ilk kez yanıyor; körük Defne’nin elinde, tartı Matteo’nun elinde, örs Murad’ın önünde.",
  route=[dict(cond=c_flag("flag_goreme_tunel_kacis"), next="n01t"), dict(cond=c_flag("flag_goreme_koylu_saklar"), next="n01k"),
         dict(cond=None, next="n01k")], scene=("1", "Atölye: altı katman"))
N(d, "n01k", NAR, "Avucundaki un izi terle karışmış, hâlâ seçiliyor. Yaşlı kadın sabahın ilk ekmeğini atölyenin eşiğine bırakıp gitmiş.", then="n02")
N(d, "n01t", NAR, "Tünelin nemi hâlâ giysinde. Nuri bir köşede uyuyakalmış; meydandaki at izleri sabaha karşı silinmiş, geriye bir sessizlik kalmış.", then="n02")
N(d, "n02", MUR, "Altı katman. Her kapı bir cila, bir yazı. Ben söylerim, sen yaparsın. Ocak başında sözcüklerim… şey, ocak başında bulunuyor.", then="n03")
N(d, "n03", NAR, "Murad ocak başında bir başka adam: omuzları dik, elleri sakin, sesi düz. Cümleleri yarım kalmıyor.", then="n04")
N(d, "n04", MUR, "Birinci: SÖZ. Hagop’un çayından bir damla, kapak bakırına. Yazı: ‘Söz kulakta kalır.’ Çay sıcak; bakır susar, sonra konuşur.", then="n05")
N(d, "n05", MUR, "İkinci: EMEK. Süleyman’ın kefe terazisiyle denkleştir: iki kefe, bir ağırlık. Yazı: ‘Emek tartılır.’", then="n06")
N(d, "n06", MUR, "Üçüncü: RIZA. Temel’in kayın kaması; damar yazının yönünde. Yazı: ‘Rıza zorlanmaz.’ Kayın bükülmez ama esner.", then="n07")
N(d, "n07", MUR, "Dördüncü: SIR. Belkıs’ın yılan pulundan ince bir halka. Yazı: ‘Sır, bedelle birlikte saklanır.’", then="n08")
N(d, "n08", MUR, "Beşinci: VAKİT. Eleni’nin gelgit çizelgesi: iki kabarma, iki çekilme. Dişli de iki ileri, iki geri. Yazı: ‘Vakit yazılır.’", then="n09")
N(d, "n09", MAT, "Ben şunu biliyorum: çizelgeyle dişli tutuyor. (Tartıya bakar.) Defterim yalan söylemez; kefe de söylemez. İnsanlar… neyse.", then="n10")
N(d, "n10", MUR, "Altıncı: KEFALET. Emine’nin kuşağından bir çözgü teli. Yazı: ‘Kefil bedeli görür.’ Kuşak biraz kısalır, kefalet biraz uzar.", then="n11")
N(d, "n11", NAR, "Altı katman üst üste oturuyor; dişliler tek tek tıkırdıyor. Yedinci yuva boş kalıyor: dişsiz, yazısız, bir parmak çapında.", then="n12")
N(d, "n12", MUR, "Yedinci yuva boş. Ucu açık bıraktım; bilerek. Bir ahdin ucu kapanacaksa, onu kapatacak olan sonradan gelir.",
  then="n13")
N(d, "n13", NAR, "Su verme sırası. Murad sağ elini kaldırıyor; titriyor. Defne körüğü bırakıyor; Matteo nefesini tutuyor. Karar senin ellerinde.",
  ch=[C("Yavaş soğut. Tav sabır ister; çabuk su verirsek kırılır.", "n14h", tone="hikmet", eff=[trait("hikmet", 3)]),
      C("Murad’ın elini tut; suyu birlikte verelim.", "n14m", tone="merhamet", eff=[rel(MUR, 4), trait("merhamet", 3)]),
      C("Şimdi su ver. Sert olsun; kırılırsa yeniden dökeriz.", "n14y", tone="yigitlik", eff=[trait("yigitlik", 3)])])
N(d, "n14h", MUR, "Yavaş soğut… Evet. Tavı ben bilirim: sabırla soğuyan demir yıllarca gider. Ben acele ettim; demir yavaş.", then="n15")
N(d, "n14m", MUR, "Birlikte… (Elini senin elinin üstüne koyuyor; ikisi de titriyor.) Tav iki elle olur. Bunu kendime hiç söylemedim.", then="n15")
N(d, "n14y", MUR, "Sert… Evet, böyle de olur; ama kırılgan çıkar. Neyse, ben döküm bilirim; kırılırsa yeniden. Su ver.", then="n15")
N(d, "n15", NAR, "Su tıslıyor, buhar kekik kokusuna karışıyor. Pusulanın kapağı kararıp parlıyor; iğne bir an titriyor, sonra altı noktaya birden bakıyor.",
  eff=[clue("clue_kefil_pusulasi"), cue("pusula_onarildi")], then="n16")
N(d, "n16", NAR, "Altı noktada altı soluk beyaz ışık: altı avuç. Hagop, Süleyman, Temel, Belkıs, Eleni, Emine. Pusula artık yön değil, insan gösteriyor.", then="n17")
N(d, "n17", MAT, "Altı ışık, altı kefil, altı bedel. Ben şunu biliyorum: bu, benim defterlerimin en güzeli. Tek kusuru: borç satırları hâlâ açık.", then="n18")
N(d, "n18", NAR, "Altı ışık odanın duvarlarında soluk beyaz noktalar bırakıyor. Hiçbiri aynı parlaklıkta değil.",
  ch=[C("Işıklar neden farklı parlaklıkta?", "n18a", tone="hikmet", once=True),
      C("Yorgun görünüyorsun, Usta. Dinlen; gerisini biz yaparız.", "n18b", tone="merhamet", once=True),
      C("Matteo, ‘altı ışık, altı borç’ yaz. Hepsini ödeyebilir miyiz?", "n18c", tone="kurnazlik", once=True),
      C("Yeter, Usta. Pusulayı alayım.", "n20")])
N(d, "n18a", MUR, "Parlaklık, bedelin görünürlüğü. Hagop üç yıldır sustu, taşıdı; ışığı en parlak. Belkıs’ınki en soluk: bedelini saklamayı bilir.", then="n18a2")
N(d, "n18a2", MAT, "Defter ilkesi: en az görünen bedel, en çok tehlike. Soluk ışığı unutmayalım, yoldaş.", then="n18")
N(d, "n18b", MUR, "Dinleneceğim. Ama dinlenmek başka, kaçmak başka. Aradaki farkı yeni öğreniyorum. Ben… eskiden ikisine de ‘nöbet’ derdim.", then="n18b2")
N(d, "n18b2", DEF, "Fark kekikle ot arasındaki fark gibi: ikisi de yeşil. Biri koku bırakır.", then="n18")
N(d, "n18c", MAT, "Ödeyebiliriz. Hepsini aynı gün ödemeliyiz; bu da bir sofra demek. Defter şu satırı seviyor: ‘altı ışık, bir gece, bir ocak’.", then="n18")

# --- Sahne 2: Murad’ın ilk yüz yüze cümlesi
N(d, "n20", NAR, "Murad pusulayı sana uzatıyor. Ellerini çekmiyor; gözlerini ellerinden çekiyor ve sana bakıyor. Uzun, yarım bırakmadan.",
  eff=[give("item_kefil_pusulasi", 1), flag("flag_pusula_onarildi")], then="n21", scene=("2", "Yüz yüze"))
N(d, "n21", MUR, "Gözünün içine bakarak söylüyorum: bu pusulayı sen onardın; ben yalnız tavı söyledim.", then="n22")
N(d, "n22", MUR, "Seni çırak sandım. Kefil çıktın. Kefil, ustasından büyüktür. İyi ki geldin.", then="n23")
N(d, "n23", NAR, "Hiçbir cümlesi yarım kalmıyor. Defne başını çeviriyor; Matteo defterine eğiliyormuş gibi yapıyor.",
  ch=[C("Ben seni usta bildim, hâlâ bilirim.", "n24m", tone="merhamet", eff=[rel(MUR, 4), trait("merhamet", 2)]),
      C("Ustalık mektupla değil, ocak başında. Bugün ustalık yaptın.", "n24h", tone="hikmet", eff=[trait("hikmet", 2)])])
N(d, "n24m", MUR, "Usta… (Gülümsemeye yakın bir şey yapıyor.) Bu sözcüğü hak etmek için üç yıl ocağa dönmem gerekti. Döndüm.", then="n25")
N(d, "n24h", MUR, "Ocak başında konuşabiliyorum; masa başında konuşamıyorum. Demek ki… ocak masaya taşınmalı. (Susar.) Bunu not et, Matteo.", then="n25")
N(d, "n25", MAT, "Not ettim. Defter şu satırı sever: ‘Murad Usta konuştu; ocak başında.’", then="n30")

# --- Sahne 3: Mektup 8
N(d, "n30", DEF, "Kapıda peçeli ulak bekliyor. Zeynep. Yüzü hâlâ örtülü. Zarfı o getirdi; ama yazan Murad, taşıyan ben.", then="n31", scene=("3", "Mektup 8"))
N(d, "n31", NAR, "Defne zarfı sana uzatıyor. Mürekkep kekik kokuyor; buharda açıyorsun. Murad’ın el yazısı, bu kez çiziksiz.", then="n32")
N(d, "n32", MUR, "Evlat, yüz yüze söyleyemeyeceklerimi yazıyorum. Ellerim yine konuşmadı; kalem konuştu.", style="letter", then="n33")
N(d, "n33", MUR, "Muhakeme’nin bedelini saklamayacağım: ahit çözülürse Konsey’in imzası da çözülür. Zümrüt’ün, Karakaş’ın, benim saklanma hakkımın da.", style="letter", then="n34")
N(d, "n34", MUR, "Kimse bedelsiz çıkmaz. Ama kefaletin ilk dersi şu: bedel görünür olduktan sonra güven başlar. Görünmeyen bedelle güven, kumardır.", style="letter", then="n35")
N(d, "n35", MUR, "Pusula artık altı kefilin avucunu gösterir. Oy zamanı. İlk durak Sivas: Hagop’a ‘kapı açık’ de. — M.", style="letter",
  eff=[cue("mektup_l8")], then="n36")
N(d, "n36", NAR, "Pusulanın iğnesi dönüyor, titriyor, duruyor: kuzeye değil, Sivas’a. Hagop’un hanının üstündeki ışık en parlak.", then="n37")
N(d, "n37", DEF, "Pusula Sivas’a dönüyor. Hagop ilk durak. Kekik yolluk; biz de buradayız, bu kez kapıyı kapatmadan.", eff=[done("sp_49_pusula_onarimi")])
