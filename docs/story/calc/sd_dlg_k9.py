# -*- coding: utf-8 -*-
"""KISIM 9 · BÜYÜK MUHAKEME — ana hikâye diyalogları P57–P63.
P57 çağrı · P58 tanıklar · P59 Karakaş (D13) · P60 iddia · P61 savunma · P62 Kadim Mühür (D14) · P63 epilog."""
from sd_dlg_lib import *  # noqa: F401,F403

HAG = "npc_hanci_hagop"
MAH = "npc_mahmut"
DEF = "npc_defne"
MUR = "npc_murad"
ZUM = "npc_zumrut"
KAR = "npc_karakas"
NUR = "npc_nuri"
NUS = "npc_nusret"
KIR = "npc_marmara_hagop_kuzeni"
SMA = "npc_ankara_selma"
AYS = "npc_ege_zeytin"
HAT = "npc_hatice"
OME = "npc_boz_omer"
RUS = "npc_rustem"
BEK = "npc_hacibekir"
RIF = "npc_rifat"
KER = "npc_kerem"
MAT = "npc_matteo_conti"

# =====================================================================================================
# PERDE 57 — Muhakeme Çağrısı · tanık · Bedesten salonu; altı oy altı kandildir (yanık/sönük), yedinci kandil Parça taşıyıcısınındır
# =====================================================================================================
d = new("dlg_sp57_muhakeme_cagrisi", "sp57", ZUM, "sp_57_muhakeme_cagrisi", "Muhakeme Çağrısı", "node_istanbul", "n01",
        "Bedesten’in büyük salonu: altı kırmızı sancak, altı kandil (oy bayraklarına göre yanık/sönük), yedinci kandil Parça taşıyıcısının. "
        "Karakaş D11 sonucuna göre mesafe koyar (ateşkes: avucunda ak iz); Nusret ‘ya hakikat ya hapis’ der (kayıt açıldıysa ‘sustuğu yerler’); "
        "Zümrüt kanuna uyar ve D10’u anar; Nuri tarafını söyler (P55 bayrakları). Kanca: ‘İki taraf da bana ödeme yaptı; ama bu kez tarafımı seçtim.’", mode="tanik")

# --- Sahne 1: Bedesten’in büyük salonu
N(d, "n01", NAR, "Bedesten’in büyük salonu: kubbenin altında Muhakeme kürsüsü, duvarlarda altı kırmızı sancak. Pusulan yedinci yuvada titriyor.",
  then="n02", scene=("1", "Bedesten’in büyük salonu"))
N(d, "n02", NAR, "Kürsünün önünde altı kandil sıralı; her birinin dibinde bir Kapı’nın adı. Yedinci kandil boş bir yuvada, yanmadan bekliyor.", then="n03")
N(d, "n03", NAR, "Kapıda Karakaş: omzu duvarla aynı hizada, eli kılıcın değil, rapor yazan kalemin yanında.", then="n04")
N(d, "n04", KAR, "Rapor: nöbet iki kat. Salon sabaha dek benim.",
  route=[dict(cond=c_flag("flag_rehine_ateskes"), next="n04a"), dict(cond=c_flag("flag_rehine_sahte"), next="n04s"),
         dict(cond=c_flag("flag_rehine_tam"), next="n04t"), dict(cond=None, next="n04t")])
N(d, "n04a", KAR, "Avucumda ak iz var: ateşkes bozulursa kefil uyur. Kefil benim. (Susar.) Bu salonda kimse tutuklanmaz.", then="n05")
N(d, "n04s", KAR, "Sahte Parça kayıtlı. (Susar.) Gerçekleri taşıyan avuç bu salona girer. Soru sormam.", then="n05")
N(d, "n04t", KAR, "Parçalar kayıtlı, mühür kâtipte. Taşıma izni sende. Soru sormam; yalnız bakarım.", then="n05")
N(d, "n05", NAR, "Kadı Nusret Efendi kürsüye çıkıyor; gözlüğünü çıkarıp siliyor, yeniden takıyor. Salon kendiliğinden susuyor.", then="n06")
N(d, "n06", NUS, "Efendim, Muhakeme’nin hukuku şudur: iddia eden ispat eder. İspat edilmeyen iddia iftiradır.", then="n07")
N(d, "n07", NUS, "İftiranın cezası hapistir. Hukuken iki yol var: ya hakikat ya hapis. Üçüncüsü yazılı değil.", then="n08")
N(d, "n08", NAR, "Nusret gözlüğünü bir kez daha siliyor; bu kez elleri defterin üstünde duruyor.",
  route=[dict(cond=c_flag("flag_nusret_kayit_acti"), next="n08a"), dict(cond=None, next="n08b")])
N(d, "n08a", NUS, "Şifaiye kayıtlarını bir kez bana açtırdınız. Hâkim hukuken konuşur; sustuğu yerleri siz bilirsiniz.", then="n09")
N(d, "n08b", NUS, "Şifaiye kayıtları Başkâtiplik’indir; hukuken Muhakeme’de de öyle kalır. Sorunuz varsa, efendim, cevabım hazır.", then="n09")
N(d, "n09", NUS, "Şimdi sorun, efendim; Muhakeme başlayınca soru kürsüden gelir.",
  ch=[C("Hakikat ispat ister, Kadı Efendi; ben de ispatla geldim.", "n09h", tone="hikmet"),
      C("Hapis iki yönlüdür, Kadı Efendi: iftira da, saklanan kayıt da yazılıdır.", "n09k", tone="kurnazlik")])
N(d, "n09h", NUS, "Kâğıt ve tanık, efendim. Hangisini önce çağıracağınız size ait. Hukuken adil olan bu.", eff=[trait("hikmet", 2)], then="n10")
N(d, "n09k", NUS, "(Gözlüğünü bir kez daha siler.) Yazılıdır, efendim. Ama yazılanı hâkim değil, kâğıt tutar. Devam edelim.",
  eff=[trait("kurnazlik", 2)], then="n10")

# --- Sahne 2: Zümrüt’ün kabulü
N(d, "n10", NAR, "Yan kapıdan Zümrüt giriyor: yeşil kuşak, gümüş saç; elinde ısınmak için tuttuğu, içilmeyen bir çay bardağı.",
  then="n11", scene=("2", "Zümrüt’ün kabulü"))
N(d, "n11", ZUM, "Hoş geldiniz. Biz kanunu yazdık; kendimize uygulanacağını kimse düşünmedi, biz de düşünmedik.", then="n12")
N(d, "n12", ZUM, "Aramızda bir geçmiş var; Muhakeme onu da okuyacak.",
  route=[dict(cond=c_flag("flag_zumrut_ortak"), next="n12a"), dict(cond=c_flag("flag_zumrut_red"), next="n12r"),
         dict(cond=c_flag("flag_zumrut_oyala"), next="n12o"), dict(cond=None, next="n12o")])
N(d, "n12a", ZUM, "Ortaklık teklifimiz geçiciydi; geçici olan bu gece bitiyor. Karşı karşıyayız. Çay yine de taze.", then="n13")
N(d, "n12r", ZUM, "‘Hayır’ demiştiniz. Kurum hayırı rehinle yanıtlamıştı; bu salonda ikimiz de cevap vereceğiz.", then="n13")
N(d, "n12o", ZUM, "Üç gün istemiştiniz; üç gün doldu. Kurum bekleyemedi. Muhakeme beklemez, ama dinler.", then="n13")
N(d, "n13", ZUM, "Kanun şöyle: altı Kapı’nın açık ve adlı oyu, Büyük Muhakeme talebidir. Kâtip kandilleri sırayla yakıyor.", then="n14")
N(d, "n14", KAR, "Rapor: Sivas.", route=[dict(cond=c_flag("flag_oy_sivas"), next="n14y"), dict(cond=None, next="n14n")])
N(d, "n14y", NAR, "Birinci kandil tutuşuyor; dibinde Hagop’un adı, hanı ve bedeli yazılı.", then="n15")
N(d, "n14n", NAR, "Birinci kandil sönük kalıyor; dibinde kâtibin tek satırı: ‘katılmadı’.", then="n15")
N(d, "n15", KAR, "Rapor: Ankara.", route=[dict(cond=c_flag("flag_oy_ankara"), next="n15y"), dict(cond=None, next="n15n")])
N(d, "n15y", NAR, "İkinci kandil tutuşuyor; dibinde Süleyman’ın imzası: üç düğüm, bir terazi.", then="n16")
N(d, "n15n", NAR, "İkinci kandil sönük kalıyor; dibinde kâtibin tek satırı: ‘katılmadı’.", then="n16")
N(d, "n16", KAR, "Rapor: Samsun.", route=[dict(cond=c_flag("flag_oy_samsun"), next="n16y"), dict(cond=None, next="n16n")])
N(d, "n16y", NAR, "Üçüncü kandil tutuşuyor; dibinde Temel’in adı ve iki küreğin işareti.", then="n17")
N(d, "n16n", NAR, "Üçüncü kandil sönük kalıyor; dibinde kâtibin tek satırı: ‘katılmadı’.", then="n17")
N(d, "n17", KAR, "Rapor: Mersin.", route=[dict(cond=c_flag("flag_oy_mersin"), next="n17y"), dict(cond=None, next="n17n")])
N(d, "n17y", NAR, "Dördüncü kandil tutuşuyor; dibinde ad yok, bir tutam mağara tuzu: söz yetiyor.", then="n18")
N(d, "n17n", NAR, "Dördüncü kandil sönük kalıyor; dibinde kâtibin tek satırı: ‘katılmadı’.", then="n18")
N(d, "n18", KAR, "Rapor: Aydın.", route=[dict(cond=c_flag("flag_oy_aydin"), next="n18y"), dict(cond=None, next="n18n")])
N(d, "n18y", NAR, "Beşinci kandil tutuşuyor; dibinde Eleni’nin adı ve bir fener halkası.", then="n19")
N(d, "n18n", NAR, "Beşinci kandil sönük kalıyor; dibinde kâtibin tek satırı: ‘katılmadı’.", then="n19")
N(d, "n19", KAR, "Rapor: İstanbul.", route=[dict(cond=c_flag("flag_oy_istanbul"), next="n19y"), dict(cond=None, next="n19n")])
N(d, "n19y", NAR, "Altıncı kandil tutuşuyor; dibinde Emine’nin çözgü teli, düğümlü.", then="n20")
N(d, "n19n", NAR, "Altıncı kandil sönük kalıyor; dibinde kâtibin tek satırı: ‘katılmadı’.", then="n20")
N(d, "n20", NAR, "Yanan her kandilin altına bir sandalye konuyor; sönenlerin yeri boş kalıyor. Salonun sağ safı, oy kadar dolu.", then="n21")
N(d, "n21", ZUM, "Yedinci kandil kimsenin değil, taşıyıcınındır: altı Parça kimin avucundaysa, oy gelmese de talep ondadır.", then="n22")
N(d, "n22", NAR, "Yedinci kandil avucunun üstünde kendiliğinden tutuşuyor. Salondan bir iki kişi nefesini tutuyor.", then="n30")

# --- Sahne 3: karşılıklı hazırlık
N(d, "n30", ZUM, "Muhakeme yarın gün doğarken açılır. İddianameyi siz yazın; biz savunmamızı yazarız. Tanık getirmek hakkınızdır.",
  then="n31", scene=("3", "Karşılıklı hazırlık"))
N(d, "n31", ZUM, "Yalnız bir şey: Konsey kimseyi tanıktan alıkoymaz. Alıkoyan kurum, kendi sözünü yalanlar.",
  ch=[C("Tanıkları saklayan kurum kendi sözünü yalanlar, Hatun. Bunu deftere yazın.", "n31h", tone="hikmet"),
      C("O hâlde nöbetçilere söyleyin: tanıkların yolu açık, kimse geç kalmasın.", "n31k", tone="kurnazlik")])
N(d, "n31h", ZUM, "Yazıldı. Defter Başkâtiplik’indir; satır bizim de aleyhimize işler. Bunu da biliyoruz.", eff=[trait("hikmet", 2)], then="n32")
N(d, "n31k", KAR, "Rapor: yol açık. Gelenler yazılır; gelmeyenler de.", eff=[trait("kurnazlik", 2)], then="n32")
N(d, "n32", NAR, "Zümrüt bardağı kürsünün kenarına bırakıyor; buhar tek bir ince çizgi. Gözü bir an, alt kata inen merdivene kayıyor.", then="n33")
N(d, "n33", NUR, "Duydum ki Kapalıçarşı bu gece uyumuyor, ahbap. Sancaklar altı, kandiller yedi; hesap tutmuyor ama şehir seviyor.", then="n34")
N(d, "n34", NAR, "Nuri sesini alçaltıp bir sütunun dibine çekiliyor; gözü iki kapıyı birden tutuyor.",
  route=[dict(cond=c_flag("flag_nuri_taraf_ahit"), next="n34a"), dict(cond=c_flag("flag_nuri_taraf_konsey"), next="n34k"), dict(cond=None, next="n34k")])
N(d, "n34a", NUR, "Kâtibe ‘hiçbir şey duymadım’ dedim, ahbap. Yalan sayılmaz: duyduğumu söylememiştim. Yarın söylerim; sana.", then="n35")
N(d, "n34k", NUR, "Sivas, Ankara, Samsun’u söyledim, ahbap; gerisini ‘yarın’ dedim. Yarın gelmeyecek. Bu gece kendimden hoşlanmıyorum.", then="n35")
N(d, "n35", NUR, "İki taraf da bana ödeme yaptı; ama bu kez tarafımı seçtim.", eff=[flag("flag_muhakeme_acildi"), done("sp_57_muhakeme_cagrisi")])

# =====================================================================================================
# PERDE 58 — Tanıkların Sofrası · topluluk · Kirkor’un hanı; tanık bayrakları kimin geldiğini söyler; her tanığa ‘bedelini söyle’
# =====================================================================================================
d = new("dlg_sp58_taniklarin_sofrasi", "sp58", KIR, "sp_58_taniklarin_sofrasi", "Tanıkların Sofrası", "node_istanbul", "n01",
        "Kirkor’un hanında tanıklar toplanır: Cemil, Ali ve kefilsiz aile yalnız sofrada görünür (bayrağa göre); Hatice, Selma, Ayşe ‘bedelini söyle’ der — "
        "oyuncu bedeli açıkça sayar (merhamet/hikmet/kurnazlık); tanık bayrağı varsa gelir, yoksa susar (ana hikâye yan göreve bağımlı değil). "
        "Mahmut delil sayımı yapar (defter kopyası, Bekir defteri, ruhsat, Nusret kaydı). Kanca: ‘Usulen tanık olacağım; ama usul de insan yapımıdır.’", mode="topluluk")

# --- Sahne 1: Han avlusu: tanıkların karşılaması
N(d, "n01", NAR, "Kirkor’un hanı, Galata: avluda uzun bir sofra, bakır kazanlar, her sandalyenin önünde boş bir kâse. Duvarda çerçeveli bir mektup.",
  then="n02", scene=("1", "Han avlusu: tanıkların karşılaması"))
N(d, "n02", KIR, "Hoş geldin, canım! Çorbanın fiyatı yok, sandalyenin yok. Bu han yarın Muhakeme’ye tanık gönderiyor; kimse aç gitmesin.", then="n03")
N(d, "n03", KIR, "Kimse aç yargılanmaz, canım; aç tanık da konuşmaz. Gelmeyenin kâsesini de koydum; boş sofra yalan söylemez.", then="n04")
N(d, "n04", NAR, "Avluya birer birer fenerler giriyor. Kirkor gelenlerin adını yüksek sesle söylemiyor; yalnız kâselerini dolduruyor.", then="n05")
N(d, "n05", NAR, "Samsun yolundan bir fener görünüyor.",
  route=[dict(cond=c_flag("flag_tanik_cemil"), next="n05a"), dict(cond=None, next="n05b")])
N(d, "n05a", NAR, "Cemil giriyor; elinde babası İsmail’in feneri, fitil sıcak. Kimseye bakmadan sofranın ucuna oturuyor.", then="n06")
N(d, "n05b", NAR, "Fener avluya girmiyor. Sofranın ucunda Samsun’a ayrılmış bir kâse var; buharı yok.", then="n06")
N(d, "n06", NAR, "Avlunun kenarında bir keçe serili.",
  route=[dict(cond=c_flag("flag_tanik_ali"), next="n06a"), dict(cond=None, next="n06b")])
N(d, "n06a", NAR, "Yörük Ali çadırını han avlusuna kurmuş; ocağın başında, gözü kapıda, misafir bekliyor.", then="n07")
N(d, "n06b", NAR, "Keçe boş; yanında Ali’den kalma bir tutam kıl. Haber yok.", then="n07")
N(d, "n07", NAR, "Kapı eşiğinde bir gölge.",
  route=[dict(cond=c_flag("flag_tanik_kefilsiz"), next="n07a"), dict(cond=c_flag("flag_kefilsiz_ihbar"), next="n07i"),
         dict(cond=c_flag("flag_kefilsiz_siginak"), next="n07s"), dict(cond=None, next="n07n")])
N(d, "n07a", NAR, "Eşikte kefilsiz bir aile: baba, ana, iki çocuk. Çorba istemeden duruyorlar; Kirkor kâseyi eşiğe taşıyor.", then="n10")
N(d, "n07i", NAR, "Eşik boş. Rıfat’ın listesine yazılan aile gelemedi; Kirkor yine de eşiğe bir kâse bırakıyor.", then="n10")
N(d, "n07s", NAR, "Eşik boş. Ahi’nin sığındırdığı aile uzakta; kimse onlara ‘tanık ol’ diyecek kadar yakın olmamış.", then="n10")
N(d, "n07n", NAR, "Eşik boş. Kefilsiz aileler bu han kapısını henüz bilmiyor.", then="n10")

# --- Hub: tanıklar ve tutanak
N(d, "n10", KIR, "Sofra kuruldu. Tanıkların her biri bir şey taşıyor, canım; bedeli önce sen söyle, sonra Konsey söylemesin.",
  ch=[C("Hatice’nin yanına otur.", "wh1", tone="merhamet", once=True),
      C("Selma’nın tiftik şalına bak.", "ws1", tone="hikmet", once=True),
      C("Ayşe’ye Konsey’in ‘hastalık’ raporunu sor.", "wa1", tone="kurnazlik", once=True),
      C("Mahmut’un tutanağına bak.", "wm1", tone="hikmet", once=True),
      C("Sofrada herkese konuş.", "n90")])

# --- Hatice
N(d, "wh1", NAR, "Hatice masanın ucunda; kâsesi dolu, eli kâsede değil. Gözü kapıda, Sivas yolunda.", then="wh2",
  scene=("2", "Hatice: ‘bedelini söyle’"))
N(d, "wh2", HAT, "Gezgin. Sedef için geldim.",
  route=[dict(cond=c_flag("flag_tanik_sedef"), next="wh2a"), dict(cond=None, next="wh2n")])
N(d, "wh2a", HAT, "Kızıma iksiri getirdin, kapıma oturdun. Yarın salonda anlatırım; kâtip adımı yazsın, yazsın.", then="wh3")
N(d, "wh2n", HAT, "Konuşursam yatak kirası artarsa kim öder? Kimse bana ‘ben öderim’ demedi.", then="wh3")
N(d, "wh3", HAT, "Bir şey soracağım: bedelini söyle. Konuşursam bana ne olur, Sedef’e ne olur?",
  ch=[C("Adın deftere yazılır, kira artabilir. Ama Sedef bu kez adıyla anılır.", "wh3m", tone="merhamet", eff=[rel(HAT, 3)]),
      C("Üç bedel: adın yazılır, kira artabilir, uyku sürebilir. Üçünü de saklamıyorum.", "wh3h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Konsey seni zaten yazıyor. Benim defterimde kendi cümlenle yazılırsın.", "wh3k", tone="kurnazlik", eff=[trait("kurnazlik", 2)])])
N(d, "wh3m", HAT, "Herkes ‘uyuyan kız’ dedi; kimse Sedef demedi. Bu bedel ağır değil.", then="wh4")
N(d, "wh3h", HAT, "Üçü de ağır; ama sayıldı, sayılan şey taşınır. Saklanan bedel kadar yük yok, gezgin.", then="wh4")
N(d, "wh3k", HAT, "Kendi cümlemle… Konsey’in kâtibi hep benim ağzımdan yazdı. Bu kez ben yazarım.", then="wh4")
N(d, "wh4", NAR, "Hatice kâsesine ilk kez dokunuyor.",
  route=[dict(cond=c_flag("flag_tanik_sedef"), next="wh4a"), dict(cond=None, next="wh4n")])
N(d, "wh4a", HAT, "Yarın yanındayım. Sözümü kısa tutarım; mum mührüne basılan o küçük eli de anlatırım.", then="n10")
N(d, "wh4n", HAT, "Sağ ol, gezgin; ama bedeli söylemek yetmiyor. Yarın kapıda beklerim; içeri girip girmeyeceğimi bilmiyorum.", then="n10")

# --- Selma
N(d, "ws1", NAR, "Selma sofranın öbür ucunda; omzunda tiftik bir şal, parmakları kâseden çok şalın saçağında.", then="ws2",
  scene=("3", "Selma: tezgâh mı, yatak mı"))
N(d, "ws2", SMA, "Babam için geldim.",
  route=[dict(cond=c_flag("flag_selma_tanik"), next="ws2a"), dict(cond=None, next="ws2n")])
N(d, "ws2a", SMA, "Gece şifasını sen getirdin; kâse boş gitmedi. Yarın Konsey’e söylerim: babam yatak bedeli ödeyen değil, ödetilen.", then="ws3")
N(d, "ws2n", SMA, "Konuşmaya hazır değilim. Tiftik tezgâhı benim, ekmek oradan; konuşursam tezgâh mühürlenir.", then="ws3")
N(d, "ws3", SMA, "Bedelimi söyle. Tezgâhım ya da babamın yatağı: hangisi gider?",
  ch=[C("Tezgâhına mühür gelebilir. Ama babanın yatağı artık yalnız değil.", "ws3m", tone="merhamet", eff=[rel(SMA, 3)]),
      C("Tezgâh, ad, söz: üçü de yazılır. Ben sayıyorum; kimse sana ‘hesap’ söylemesin.", "ws3h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Mühür gelirse Ahi’de kayıtlı çırak sayılırsın; Süleyman’ın kapısı açık.", "ws3k", tone="kurnazlik", eff=[trait("kurnazlik", 2)])])
N(d, "ws3m", SMA, "Yalnız değil… (Şalı omzunda sıkıyor.) Tiftik kopar, ip kopmaz. Tamam.", then="ws4")
N(d, "ws3h", SMA, "Sayılmış bedel borç olmaz, yük olur. Yükü ben taşırım; sayan sen ol.", then="ws4")
N(d, "ws3k", SMA, "Süleyman Usta kapısını açık tutuyorsa ben tezgâhı açık tutarım. İki kapı bir mühürden iyi.", then="ws4")
N(d, "ws4", NAR, "Selma şalı omzundan indirip dizine koyuyor.",
  route=[dict(cond=c_flag("flag_selma_tanik"), next="ws4a"), dict(cond=None, next="ws4n")])
N(d, "ws4a", SMA, "Yarın salonda ilk ben dururum. Babam hep ‘önce misafir’ derdi; bu Muhakeme’de misafir kim, göreceğiz.", then="n10")
N(d, "ws4n", SMA, "Yarın dinlerim. Konuşup konuşmayacağımı salonun havası söyler; ‘hayır’ da tiftik gibi yumuşak başlar.", then="n10")

# --- Ayşe
N(d, "wa1", NAR, "Ayşe sofranın ortasında; kucağında bir incir sepeti, gözü herkesin kâsesinde.", then="wa2",
  scene=("4", "Ayşe: ‘hastalık’ yalanı"))
N(d, "wa2", AYS, "Bir incir al yavrum.",
  route=[dict(cond=c_flag("flag_tanik_ayse"), next="wa2a"), dict(cond=None, next="wa2n")])
N(d, "wa2a", AYS, "Hasta yalanını yarın ben anlatırım. İncir yarışına girecektim; Muhakeme’ye de girerim.", then="wa3")
N(d, "wa2n", AYS, "Sormayı bırakmadım ama ‘tanığım’ diyecek kâğıdım yok; kimse benim sorumu deftere geçirmedi.", then="wa3")
N(d, "wa3", NAR, "Ayşe sepetten bir incir seçip Hasan’ın kâsesine bırakır gibi elini sofraya uzatıyor.",
  route=[dict(cond=c_flag("flag_kogus_goruldu"), next="wa3a"), dict(cond=None, next="wa3n")])
N(d, "wa3a", AYS, "Seni Büyük Koğuş’ta gördüm; Hasan’ın elini tuttuğumda yanımdaydın. Yalanı ikimiz biliyoruz: yatan hasta değil, kefil.", then="wa4")
N(d, "wa3n", AYS, "Büyük Koğuş’u görmedin; ben anlatırım. Yüz yatak, yüz avuç, hepsinde aynı soluk iz.", then="wa4")
N(d, "wa4", AYS, "Bedelimi sen söyle, yavrum. Konuşursam bana ne olur, Hasan’a ne olur?",
  ch=[C("Adın yazılır, Hasan’ın bakım şişesi bir kez daha sorgulanır. Ben yanındayım.", "wa4m", tone="merhamet", eff=[rel(AYS, 3)]),
      C("Adın yazılır, kaydı açılır, şişenin sahibi sorulur. Üçü de ortaya çıkar.", "wa4h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Konsey ‘hastalık’ yazıyor, sen ‘kefil’ diyorsun; kâtip ikisini de yazmak zorunda.", "wa4k", tone="kurnazlik", eff=[trait("kurnazlik", 2)])])
N(d, "wa4m", AYS, "Yanımdasın demek; incir de bunu bilir. Hasan’ın şişesini kimden gelirse gelsin içiririm, yavrum.", then="wa5")
N(d, "wa4h", AYS, "Şişenin sahibi sorulursa Defne’nin adı da konuşulur. Onun sırrını ben açmam; yalnız soruyu açarım.", then="wa5")
N(d, "wa4k", AYS, "İki satır… (Gülüyor.) Kâtibin kalemi iki satırda dönemeç alır. İyi, yavrum.", then="wa5")
N(d, "wa5", NAR, "Ayşe incirlerden birini sana uzatıyor; öbürünü kâsesine koyuyor.", then="n10")

# --- Mahmut
N(d, "wm1", NAR, "Mahmut köşede bir sandığın üstünde: kalemi kuru, defteri açık. Tutanağı yazmıyor, ezberliyor.", then="wm2",
  scene=("5", "Mahmut: usulen sayım"))
N(d, "wm2", MAH, "Yolcu. Usulen sayıyorum: kim geldi, kimin yanında, hangi kâğıtla. Okumak benim işim; hükmetmek değil.", then="wm3")
N(d, "wm3", MAH, "Önce delil.",
  route=[dict(cond=c_flag("flag_defter_kopya"), next="wm3a"), dict(cond=None, next="wm3n")])
N(d, "wm3a", MAH, "Gülek defterinin kopyası sandıkta, mühürlü. Usulen delil.", then="wm4")
N(d, "wm3n", MAH, "Gülek defterinin kopyası yok. Usulen delil sayılmaz; hatıra yazılır, delil yazılmaz.", then="wm4")
N(d, "wm4", MAH, "Bekir’in defteri.",
  route=[dict(cond=c_flag("flag_bekir_defter_ahi"), next="wm4a"), dict(cond=None, next="wm4n")])
N(d, "wm4a", MAH, "Ahi mahkemesinde, mühürlü: iki makamın kâğıdı. Muhakeme’de ‘okundu’ yazılır.", then="wm5")
N(d, "wm4n", MAH, "Ahi’de değil. Yandıysa kül, satıldıysa sandık; ikisi de usulen ‘eksik’.", then="wm5")
N(d, "wm5", MAH, "Sultan Hanı’nın ruhsatı.",
  route=[dict(cond=c_flag("flag_ruhsat_hagop_kefil"), next="wm5a"), dict(cond=None, next="wm5n")])
N(d, "wm5a", MAH, "Kefillidir; Hagop Usta’nın avucunda iz var. Bu kayıt Muhakeme’nin kenarına yazılmıştır.", then="wm6")
N(d, "wm5n", MAH, "Kefil satırı boş. Usulen mesele değil; yalnız boş.", then="wm6")
N(d, "wm6", MAH, "Kadı Efendi’nin yatak kayıtları.",
  route=[dict(cond=c_flag("flag_nusret_kayit_acti"), next="wm6a"), dict(cond=None, next="wm6n")])
N(d, "wm6a", MAH, "Bir kez açıldığı tutanakta: kendi eliyle imzalı. Hâkim kendi imzasını inkâr edemez, yolcu.", then="wm7")
N(d, "wm6n", MAH, "Kapalı. Usulen kapalı; Muhakeme açmazsa kapalı kalır.", then="wm7")
N(d, "wm7", MAH, "Sayım bu. Şimdi sizin sorunuz, yolcu: usulün sorusu.",
  ch=[C("Usul kimin elindeyse onun mudur, Mahmut?", "wm7h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Tutanağa tanığın korkusu da yazılır mı?", "wm7m", tone="merhamet", eff=[rel(MAH, 3)]),
      C("Tutanağın bir nüshası bende kalsın; kopya, eksiğe karşı usuldür.", "wm7k", tone="kurnazlik", eff=[trait("kurnazlik", 2)])])
N(d, "wm7h", MAH, "Usul, kâğıdı tutan elin değil, kâğıda yazanın. Bunu bugün öğrendim; usulen söylemiyorum, yalnız söylüyorum.", then="n10")
N(d, "wm7m", MAH, "Korku usulde yok. (Duraksıyor.) Dipnot olarak yazarım; dipnot da usuldür.", then="n10")
N(d, "wm7k", MAH, "Usulen iki nüsha çıkar: biri Başkâtiplik’in, biri talep edenin. Hukuk bunu yasaklamaz.", then="n10")

# --- Kapanış
N(d, "n90", KIR, "Sofra bitti, canım. Kim konuştuysa konuştu; kim sustuysa kâsesi dolu. Yarın salonda bu masanın sesi duyulacak.", then="n91")
N(d, "n91", NAR, "Kapıdan çıkarken sofranın ışığı arkanda kalıyor. Mahmut sandığın kapağını kapatıp yanına geliyor.", then="n92")
N(d, "n92", MAH, "Usulen tanık olacağım; ama usul de insan yapımıdır.", eff=[flag("flag_taniklar_toplandi"), done("sp_58_taniklarin_sofrasi")])

# =====================================================================================================
# PERDE 59 — Karakaş’la Gece · ikili · Galata sahili · D13 (kazan / tarafsız / düşman) · Boz Ömer D01’e göre gelir
# =====================================================================================================
d = new("dlg_sp59_karakasla_gece", "sp59", KAR, "sp_59_karakasla_gece", "Karakaş’la Gece", "node_istanbul", "n01",
        "Galata sahilinde Karakaş rapor yazmaz: ‘koruyan kapıda durur, kefil içeride uyur’; ateşkes izi ve Matteo kefaleti avuçlarda. "
        "Boz Ömer D01 yoluna göre gelir ve ilk kez ‘Doğan’ der; Karakaş Kefilsiz Avı listesinin son sayfasını boş bıraktığını söyler ve tek özrünü dilemeler (P59 dışında yasak). "
        "D13: kazan (köprü ya da anlaşma ya da ateşkes gerekir) / tarafsız / düşman. Kanca: ‘Yarın salonda hangi tarafta duracağımı bilmiyorum.’", mode="ikili")

# --- Sahne 1: Galata sahili: sessizlik
N(d, "n01", NAR, "Galata sahili, gece yarısına yakın. Dalga iskeleyi yalıyor; Karakaş bir halat taşının yanında duruyor, sırtı şehre dönük.",
  then="n02", scene=("1", "Galata sahili: sessizlik"))
N(d, "n02", NAR, "Kalemi cebinde, defteri kapalı: ilk kez bir şey yazmıyor. Yanına gelişini duymuş olmalı; dönmüyor.", then="n03")
N(d, "n03", KAR, "Bu gece rapor yazmıyorum. (Susar.) Yürüyelim.", then="n04")
N(d, "n04", NAR, "Dalgakıran boyunca yan yana yürüyorsunuz. Sustukça Karakaş’ın adımları sana uyuyor; ya da sen onunkine.", then="n05")
N(d, "n05", KAR, "Yirmi dört yıl kimseye kefil olmadım.",
  route=[dict(cond=c_flag("flag_rehine_ateskes"), next="n05a"), dict(cond=None, next="n05b")])
N(d, "n05a", KAR, "Bu yıl oldum. Avucumdaki iz sıcak; ateşkes bozulursa ben uyurum. İlk kez bir şeyin içindeyim.", then="n06")
N(d, "n05b", KAR, "Kapıda durdum; içeri girmedim. Koruyan kapıda durur, kefil içeride uyur. İkisini karıştırdım.", then="n06")
N(d, "n06", NAR, "Karakaş durup senin avucuna bakıyor.",
  route=[dict(cond=c_flag("flag_matteo_kefil_evet"), next="n06a"), dict(cond=None, next="n06b")])
N(d, "n06a", KAR, "Seninki de ak. Aynı soluk: ikimiz de bir yabancının borcunu taşıyoruz.", then="n07")
N(d, "n06b", NAR, "Avucun boş; bakışını denize çeviriyor.", then="n07")
N(d, "n07", KAR, "Kara Kış. Kervan dağ yolunda karda kaldı: Hagop ocağı, Murad pusulayı, Aldo haritayı, Ömer sürüyü tuttu. Ben nöbeti.", then="n08")
N(d, "n08", KAR, "Nöbette uyumadım. (Susar.) Uyumadım ama bakmadım da. Kar yağıyordu; kapıya baktım, içeriye bakmadım.", then="n09")
N(d, "n09", KAR, "Ambar boşaldı. Kervan dağıldı. Zümrüt Hatun ambarı açtı; muhafızlarım doydu. Ekmeğin borcunu o gün yazdım.", then="n10")
N(d, "n10", KAR, "Kapıda kalmış adam, içeriden çıkanı yargılar. Yirmi dört yıl yargıladım. Murad’ı, Hagop’u, Ömer’i.", then="n11")
N(d, "n11", KAR, "Galatalı Nuri her akşam kapıma bir haber bırakır; karşılığında bir şey istemez. İstemeyen satıcıdan korkarım.",
  ch=[C("Nuri iki cepli, Karakaş; ikisinin de parası benim değil, senin değil.", "n11h", tone="hikmet", once=True),
      C("Alt kata her akşam inen sensin. Nare’nin kapısını sen tutuyorsun.", "n11m", tone="merhamet", once=True),
      C("Yürüyelim.", "n12")])
N(d, "n11h", KAR, "İki cepli. (Susar.) Rapor: biri Zümrüt Hatun’un, biri senin. İkisi de boş çıkarsa Nuri kendi cebine koyar.", then="n11")
N(d, "n11m", KAR, "Her gece. Kapıdayım; içeri girmem. Zümrüt Hatun girer, ben nöbet tutarım. Kızın nefesini kapıdan sayarım.", then="n11")

# --- Sahne 2: Boz Ömer’in tanıklığı
N(d, "n12", NAR, "Dalgakıranın ucunda bir gölge: geniş omuzlu, ağır adımlı; katran, yün ve soğuk toprak kokusu önden geliyor.",
  then="n13", scene=("2", "Boz Ömer’in tanıklığı"))
N(d, "n13", OME, "Muhakeme’ye tanık gerek, dediler. Muhafız-başı orada olacak, dediler. Ben de geldim; sürüyü geride bıraktım.",
  route=[dict(cond=c_flag("flag_gecit_kopru"), next="n13a"), dict(cond=c_flag("flag_gecit_anlasma"), next="n13b"),
         dict(cond=c_flag("flag_gecit_kilic"), next="n13c"), dict(cond=None, next="n13c")])
N(d, "n13a", OME, "Köprüyü hatırlarız. Sürü hâlâ üstünden yürüyor. Seninle konuşurum.", then="n14")
N(d, "n13b", OME, "Anlaşmayı hatırlarız. Sürü kâğıtsız geçiyor, gümrük susuyor. Seninle konuşurum.", then="n14")
N(d, "n13c", OME, "Kılıcı hatırlarız; sürü unutmaz. Ama bu gece kılıç yok. Seninle konuşurum.", then="n14")
N(d, "n14", KAR, "Ömer.", then="n15")
N(d, "n15", OME, "Adını söylemem demiştim. (Sessizlik.) Söylüyorum: Doğan.", then="n16")
N(d, "n16", NAR, "Karakaş’ın omuzları ilk kez Muhafız-başı gibi dik değil; bir adamın omuzları gibi iniyor.", then="n17")
N(d, "n17", NAR, "Ateş yok; yalnız iki adam, bir dalgakıran, bir de aralarındaki yirmi dört yıl. Sözü kim açacak?",
  ch=[C("Sus ve bekle; sözü onlara bırak.", "n18m", tone="merhamet"),
      C("Bir liste yazan el son sayfayı boş bırakıyorsa, onu birine ayırmıştır.", "n18h", tone="hikmet"),
      C("Yüzüne bak, Karakaş. Kılıcı bırak, sözünü çek.", "n18y", tone="yigitlik")])
N(d, "n18m", OME, "Sürü beklemeyi bilir. (Susar.) Listede adım yoktu, Doğan. Neden yoktu.", eff=[trait("merhamet", 2)], then="n19")
N(d, "n18h", KAR, "Son sayfa. (Sessizlik.) Evet.", eff=[trait("hikmet", 2)], then="n19")
N(d, "n18y", KAR, "Kılıcım yok. (Susar.) Söz de çekilmez; söz bırakılır.", eff=[trait("yigitlik", 2)], then="n19")
N(d, "n19", KAR, "Kefilsiz Avı listesi. Her sayfa dolu; son sayfa boş. Orada senin adın olacaktı, Ömer. Yazmadım.", then="n20")
N(d, "n20", KAR, "Emir ‘ilk yazılan Ömer’ idi. Kalemi bıraktım, sonra aldım; hep başka ad yazdım. Bu da bir suç.", then="n21")
N(d, "n21", KAR, "Özür dilerim, Ömer.", then="n22")
N(d, "n22", OME, "Sürü özrü saymaz. (Susar.) Ama ben sayarım. Boş sayfa bir ad değil; bir şey.", then="n23")
N(d, "n23", OME, "Yarın salonda ne yapacaksan yap. Bu geceyi sayıyorum.", then="n24")
N(d, "n24", NAR, "Boz Ömer çuvalını omzuna alıp dalgakıranın karanlığına dönüyor. Karakaş arkasından bakıyor; elini ne kaldırıyor ne indiriyor.", then="n30")

# --- Sahne 3: Karar (D13)
N(d, "n30", NAR, "Dalga iskeleyi yalıyor. Karakaş avucuna bakıyor, sonra gözünü şehre, Bedesten’in kırmızı sancaklarına çeviriyor.",
  then="n31", scene=("3", "Karar: hangi tarafta"))
N(d, "n31", KAR, "Yarın salonda hangi tarafta duracağımı bilmiyorum.",
  route=[dict(cond=c_flag("flag_gecit_kopru"), next="n32a"), dict(cond=c_flag("flag_gecit_anlasma"), next="n32a"),
         dict(cond=c_flag("flag_rehine_ateskes"), next="n32a"), dict(cond=None, next="n32b")])
N(d, "n32a", NAR, "Karakaş cevabını bekliyor; sana bakmıyor, sancaklara bakıyor. Ne söyleyeceksin?",
  ch=[C("Yanımızda dur. Kara Kış’ı birlikte anarız; borç Zümrüt’e değil, sofraya kalsın.", "k_kazan", tone="merhamet",
        eff=[flag("flag_karakas_kazanildi"), trait("merhamet", 8)]),
      C("Tarafsız kal. Salonu terk et; kimse seni bir yana zorlamasın.", "k_tarafsiz", tone="hikmet",
        eff=[flag("flag_karakas_tarafsiz"), trait("hikmet", 8)]),
      C("Konsey’in yanında dur. Düşmanız; ama düşmanlığı yüzüne söylerim.", "k_dusman", tone="yigitlik",
        eff=[flag("flag_karakas_dusman"), trait("yigitlik", 6)])])
N(d, "n32b", NAR, "Karakaş cevabını bekliyor; sana bakmıyor, sancaklara bakıyor. Ne söyleyeceksin?",
  ch=[C("Yanımızda dur. Kara Kış’ı birlikte anarız; borç Zümrüt’e değil, sofraya kalsın.", "k_kazan", tone="merhamet",
        cond=c_flag("flag_gecit_kopru"), lock="[Boz Ömer’in güveni gerekir: köprü, anlaşma ya da ateşkes]",
        eff=[flag("flag_karakas_kazanildi"), trait("merhamet", 8)]),
      C("Tarafsız kal. Salonu terk et; kimse seni bir yana zorlamasın.", "k_tarafsiz", tone="hikmet",
        eff=[flag("flag_karakas_tarafsiz"), trait("hikmet", 8)]),
      C("Konsey’in yanında dur. Düşmanız; ama düşmanlığı yüzüne söylerim.", "k_dusman", tone="yigitlik",
        eff=[flag("flag_karakas_dusman"), trait("yigitlik", 6)])])
N(d, "k_kazan", KAR, "Kara Kış’ı birlikte anmak… (Susar.) Rapor: yarın sağ safta. Tanık olarak.", then="k_kazan2")
N(d, "k_kazan2", KAR, "Zümrüt Hatun’a borcum ekmekle ödenir; susmakla ödenmez. Bunu geç yazdım.", then="k_kazan3")
N(d, "k_kazan3", NAR, "Karakaş defterini açıyor; ilk kez kendi adının altına bir satır yazıyor: ‘kefil’.", eff=[done("sp_59_karakasla_gece")])
N(d, "k_tarafsiz", KAR, "Tarafsız. (Sessizlik.) Rapor: salonu terk ediyorum. Soru sormam; cevap da vermem.", then="k_tarafsiz2")
N(d, "k_tarafsiz2", NAR, "Defterini kapatıp halat taşının üstüne bırakıyor. Yarın sabah kürsünün gölgesinde olmayacak.", eff=[done("sp_59_karakasla_gece")])
N(d, "k_dusman", KAR, "Düşman. Anlaşıldı. (Susar.) Rapor: savunma tarafı. Kılıcım sana çekilmez; sözüm salonda durur.", then="k_dusman2")
N(d, "k_dusman2", NAR, "Karakaş şehre doğru yürüyor; Bedesten’in sancakları rüzgârda onu bekliyor.", eff=[done("sp_59_karakasla_gece")])

# =====================================================================================================
# PERDE 60 — Muhakeme I: İddia · topluluk · altı başlık, her birinin savunucusu; tanık bayrakları ‘çağrıldı ✓’ der
# =====================================================================================================
d = new("dlg_sp60_muhakeme_iddia", "sp60", NUS, "sp_60_muhakeme_iddia", "Muhakeme I: İddia", "node_istanbul", "n01",
        "Salon dolar; Kadı Nusret iddiayı altı başlıkta okur: zorla rıza (Zümrüt + Mahmut; Hatice’nin ifadesi), borç tuzakları (Rüstem + Bekir; defter kopyası, Bekir’in defteri, Cemil; D09 yankısı), "
        "yatak bedeli (Nusret; Selma, Ayşe), kefilsiz avı (Rıfat; kefilsiz aile, Ali, ruhsat), rehine (Zümrüt), örtü hikâyesi (Mahmut; Koğuş, Ayşe). "
        "Defter yalnızca ‘çağrıldı ✓’ der; ağırlığı kimse söylemez. Kanca: ‘Savunmamı yarın yapacağım. Bu gece salonu yalnız bırakın.’", mode="topluluk")

# --- Sahne 1: İddianame
N(d, "n01", NAR, "Bedesten’in büyük salonu gün doğarken dolmuş: sol safta Konsey kâtipleri, sağ safta altı kefil koltuğu, arkada ayakta tanıklar.",
  route=[dict(cond=c_flag("flag_taniklar_toplandi"), next="n01a"), dict(cond=None, next="n01b")], scene=("1", "İddianame"))
N(d, "n01a", NAR, "Kirkor’un sofrasından gelenler arka sırada ayakta; birinin omzunda tiftik şal, birinin kucağında incir sepeti.", then="n02")
N(d, "n01b", NAR, "Arka sıra seyrek; tanıklar toplanmamış, kâtip adları tek tek arıyor.", then="n02")
N(d, "n02", NUS, "Büyük Muhakeme açılmıştır. İddia sahibi: Parça taşıyıcısı, efendim. İddia altı başlıkta okunur; tanık ve delil sırayla çağrılır.", then="n03")
N(d, "n03", NUS, "Hukuken sıra şudur: başlık okunur, delil sunulur, Konsey cevap verir. Defter yalnız ‘çağrıldı’ yazar; tartıyı Muhakeme yapar.", then="n10")

# --- Başlık 1: zorla rıza
N(d, "n10", NUS, "Birinci başlık: zorla rıza. Kefaletler yatak başında, kâtip huzurunda, avuç bastırılarak alınmıştır.", then="n11",
  scene=("2", "Birinci başlık: zorla rıza"))
N(d, "n11", NAR, "Kürsünün önüne bir mum mührü konuyor: içinde küçük bir el izi, altında kazınmış, okunmaz bir ad.",
  route=[dict(cond=c_flag("flag_tanik_sedef"), next="n12a"), dict(cond=None, next="n12b")])
N(d, "n12a", NUS, "Çağrıldı: Hatice, Sivas. Defter ✓ yazdı. Kızı Sedef’in kaydı okunuyor, efendim.", eff=[cue("defter_tik_hatice")], then="n12a2")
N(d, "n12a2", NUS, "Kız ‘ücretsiz’ diye alınmış; avucuna iz basılmış. Ne kıza sorulmuş ne anaya. Annenin imzası yok, efendim.", then="n13")
N(d, "n12b", NUS, "Tanık yok, efendim; delil yalnız mumdur. Mum, hukuken, konuşmaz.", then="n13")
N(d, "n13", ZUM, "Rıza verildiği anda geçerlidir; kurum ‘nasıl’ diye sormaz. Zorlukla verilen rıza da rızadır.", then="n14")
N(d, "n14", MAH, "Usulen avuç izi belgeyi tamamlar, yolcu. İznin nasıl alındığı belgenin kenarına yazılmaz.",
  ch=[C("Kenara yazılmayan olmamış sayılmaz. Kenar boşsa kayıt eksiktir.", "n14h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Mumdaki eli kim tuttu? Kız ‘hayır’ dediyse o izin sahibi kimdir?", "n14m", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("O kâtibi salona çağırın. Elini mumun içine kendi bastırsın.", "n14y", tone="yigitlik", eff=[trait("yigitlik", 2)])])
N(d, "n14h", ZUM, "Eksik kayıt kâtibin kusurudur, kurumun değil. Biz eksiği değil, düzeni savunuyoruz.", then="n20")
N(d, "n14m", ZUM, "Kâtip kurumun elidir; el yargılanmaz, emri yerine getirir. Emri verene sorun.", then="n20")
N(d, "n14y", NUS, "Kâtip salonda değil, efendim. Hukuken kurum, emri yerine getireni korur.", then="n20")

# --- Başlık 2: borç tuzakları
N(d, "n20", NUS, "İkinci başlık: borç tuzakları. Üç Damga Sigortası ve Gülek kefalet defteri: faiz yerine ‘kefalet’, kefalet yerine uyku.", then="n21",
  scene=("3", "İkinci başlık: borç tuzakları"))
N(d, "n21", NAR, "Kürsüye bir sandık konuyor.",
  route=[dict(cond=c_flag("flag_defter_kopya"), next="n21a"), dict(cond=None, next="n21b")])
N(d, "n21a", NAR, "Gülek defterinin kopyası: her satırda borcun yanında bir kefil adı, kefilin yanında bir yatak numarası. ✓", eff=[cue("defter_tik_kopya")], then="n22")
N(d, "n21b", NAR, "Sandık boş: kopya yok. İddia yalnız hatıraya yaslanıyor.", then="n22")
N(d, "n22", RUS, "Sigorta bir korumadır dostum: ödeyen uyuyan değil, korunan. Prim uykunun değil, güvencenin bedelidir.", then="n23")
N(d, "n23", RUS, "Bir de şu var, dostum.",
  route=[dict(cond=c_flag("flag_galata_ahi_denizci"), next="n23a"), dict(cond=c_flag("flag_galata_venedik"), next="n23v"),
         dict(cond=c_flag("flag_galata_baris"), next="n23b"), dict(cond=None, next="n23b")])
N(d, "n23a", RUS, "Galata’da Ahi–denizci sandığı kuruldu: ortak sandık prim ödemez dostum, birbirine kefil olur. Benim primim eridi.", then="n24")
N(d, "n23v", RUS, "Gölge limanlarda bedeller deftere geçmez dostum; geçmeyen bedelin primi de ödenmez. Bu iş hesabıma yazılmaz.", then="n24")
N(d, "n23b", RUS, "Barış haritası… (Gülümsüyor.) Kimse tam memnun değil dostum; sigorta tam da bu yüzden satılır.", then="n24")
N(d, "n24", NAR, "Salonun yan kapısından tespihini sayan yaşlı bir adam giriyor: Hacı Bekir.",
  route=[dict(cond=c_flag("flag_bekir_defter_ahi"), next="n24a"), dict(cond=c_flag("flag_bekir_defter_yak"), next="n24y"),
         dict(cond=c_flag("flag_bekir_defter_sat"), next="n24s"), dict(cond=None, next="n24y")])
N(d, "n24a", BEK, "Defterim Ahi mahkemesinde, evladım. Her borç, her yatak, her tarih yerinde; tespihim şahit. Kendi elimle yazdım.",
  eff=[cue("defter_tik_bekir")], then="n25")
N(d, "n24y", BEK, "Defter yandı, evladım. (Tespihi sayıyor.) Borçlular nefes aldı, delil de gitti; vebali bende, kimseye yüklemem.", then="n25")
N(d, "n24s", BEK, "Defter Rüstem Ağa’da, evladım. (Tespihi sayıyor.) Ben yalnız kaldım; sorarlarsa ona sorun.", then="n24s2")
N(d, "n24s2", RUS, "Defter bende dostum; Muhakeme’de de bende kalır. Okunursa, yalnız benim okuttuğum satırlar okunur.", then="n25")
N(d, "n25", NAR, "Salonun arkasında bir fener kıpırdıyor.",
  route=[dict(cond=c_flag("flag_tanik_cemil"), next="n25a"), dict(cond=None, next="n25b")])
N(d, "n25a", NUS, "Çağrıldı: Cemil, Samsun. Defter ✓ yazdı. Çocuk feneri elinde: babası sözleşmede kefildi; avucunda ak iz var, kayık alacağa geçti.",
  eff=[cue("defter_tik_cemil")], then="n26")
N(d, "n25b", NAR, "Fener sönük; kimse ayağa kalkmıyor. Yazılmayan, olmayan demek değil; ama okunan da değil.", then="n26")
N(d, "n26", RUS, "Hukuken kâğıt kâğıttır dostum. Kimin elinde olduğu sigortayı değiştirmez; yalnız primi.",
  ch=[C("Prim ödeyen koruma almaz, muhafız alır. Sigorta kimi koruyor: ödeyeni mi, ödeteni mi?", "n26h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Faize ‘kefalet’ yazılınca kefil uyuyor. Satırın başına yatak numarasını da yazın.", "n26m", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("Ödeyenin uykusu primde yazılı mı? Yoksa prim ile uyku aynı kalem mi, Rüstem Ağa?", "n26y", tone="yigitlik", eff=[trait("yigitlik", 2)])])
N(d, "n26h", RUS, "Ödeteni. (Gülümsüyor.) Korumanın kimi koruduğu, kimin cebinden korkulduğuyla ölçülür dostum; ben ölçmem, satarım.", then="n30")
N(d, "n26m", RUS, "Yatak numarası kefilin değil, sigortanın kodudur dostum. Ama bu salonda söyleyeceğim: aynı rakam, iki kâğıtta.", then="n30")
N(d, "n26y", RUS, "Aynı kalem… (Susuyor.) Defterlerde böyle yazılır dostum; Muhakeme’de böyle okunmaz.", then="n30")

# --- Başlık 3: yatak bedeli
N(d, "n30", NUS, "Üçüncü başlık: yatak bedeli. Kefillerin bakımı için ödenen aylık kira; üç yüzden fazla yatak, tek bir ambar hesabı.", then="n31",
  scene=("4", "Üçüncü başlık: yatak bedeli"))
N(d, "n31", NAR, "Salonun arkasında tiftik bir şal kıpırdıyor.",
  route=[dict(cond=c_flag("flag_selma_tanik"), next="n31a"), dict(cond=None, next="n31b")])
N(d, "n31a", NUS, "Çağrıldı: Selma, Ankara. Defter ✓ yazdı. Gece şifası denen tonik ve yatak bedeli, babası uyurken onun adına yazılmış.",
  eff=[cue("defter_tik_selma")], then="n33")
N(d, "n31b", NAR, "Şal yerinde kıpırdıyor ama ayağa kalkmıyor; kâtip adı bir kez okuyor, cevap gelmiyor.", then="n33")
N(d, "n33", NUS, "Hukuken kimse yatağa zorlanmadı. Hastalarımız huzurla yatıyor; huzur da bir hizmettir.", then="n34")
N(d, "n34", NAR, "Nusret gözlüğünü siliyor; bu kez bezi bir an elinde kalıyor.",
  route=[dict(cond=c_flag("flag_nusret_kayit_acti"), next="n34a"), dict(cond=None, next="n34b")])
N(d, "n34a", NUS, "Şifaiye kayıtlarının bir kısmı sizde, efendim; inkâr etmem. Kürsüde hukuk konuşur; tanık kürsüsünde belki başka bir şey.",
  ch=[C("Hâkimle savunma aynı elde durmaz, Kadı Efendi. Huzur değil, kuşku doğar.", "n34h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Her yatağın başında bir ad yazılı. Hangisinin adını yüksek okursunuz?", "n34m", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("Defterinizi açın. Zorlanmadıysa her ad bir kefil olmalı; saymak bir dakika sürmez.", "n34y", tone="yigitlik", eff=[trait("yigitlik", 2)])])
N(d, "n34b", NUS, "Kayıtlar Başkâtiplik’indir; hukuken Muhakeme’de de öyle kalır. Soruyu kürsüden değil, tanıktan sorun.",
  ch=[C("Hâkimle savunma aynı elde durmaz, Kadı Efendi. Huzur değil, kuşku doğar.", "n34h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Her yatağın başında bir ad yazılı. Hangisinin adını yüksek okursunuz?", "n34m", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("Defterinizi açın. Zorlanmadıysa her ad bir kefil olmalı; saymak bir dakika sürmez.", "n34y", tone="yigitlik", eff=[trait("yigitlik", 2)])])
N(d, "n34h", NUS, "Kuşku… (Gözlüğünü yeniden takıyor.) Not edilir, efendim. Hukuken ayrım ince; vicdanen kalın.", then="n40")
N(d, "n34m", NUS, "Üç yüzden fazla ad var, efendim; hukuken hepsi yüksek okunamaz. (Duraksıyor.) Biri okunur: yüz yirmi dokuz, Rabia. ‘Hasta’ yazan benim elimdi.", then="n40")
N(d, "n34y", NUS, "Bir dakikada sayılmaz, efendim; ama açılır. (Defteri kapatmıyor; açık bırakıyor.)", then="n40")

# --- Başlık 4: kefilsiz avı
N(d, "n40", NUS, "Dördüncü başlık: kefilsiz avı. Kefilsiz sayılan ailelerin kayıt dışı ilanı ve avı; kefilsiz konuk ağırlayan hanların cezası.", then="n41",
  scene=("5", "Dördüncü başlık: kefilsiz avı"))
N(d, "n41", RIF, "Birinci madde: kefilsiz yük ölçüsüzdür. İkinci madde: ölçüsüz yük avlanır. Üçüncü madde: ölçü kanundur.", then="n42")
N(d, "n42", NAR, "Eşikte bir aile.",
  route=[dict(cond=c_flag("flag_tanik_kefilsiz"), next="n42a"), dict(cond=c_flag("flag_kefilsiz_siginak"), next="n42s"), dict(cond=None, next="n42n")])
N(d, "n42a", NUS, "Çağrıldı: kefilsiz bir aile. Defter ✓ yazdı. Kefilleri Kara Kış’ta uyutulmuş; ardından ‘kefilsiz’ yazılmışlar.",
  eff=[cue("defter_tik_kefilsiz")], then="n43")
N(d, "n42s", NAR, "Ahi’nin sığındırdığı aile eşikte duruyor; kimse ‘tanık’ diye çağırmamış, kâtip adlarını okumuyor.", then="n43")
N(d, "n42n", NAR, "Eşik boş. Kefilsizler bu salonun kapısını bilmiyor; avlanan, kendi adını anlatamıyor.", then="n43")
N(d, "n43", NAR, "Yan sırada yün kokulu bir keçe kıpırdıyor.",
  route=[dict(cond=c_flag("flag_tanik_ali"), next="n43a"), dict(cond=None, next="n43b")])
N(d, "n43a", NUS, "Çağrıldı: Yörük Ali, Mersin yaylası. Defter ✓ yazdı. Kara Kış’ta hanların kapısı kefilsiz konuğa da açıktı; misafir misafirdir.",
  eff=[cue("defter_tik_ali")], then="n44")
N(d, "n43b", NAR, "Keçe boş; kâtip adı iki kez okuyor, cevap gelmiyor.", then="n44")
N(d, "n44", RIF, "Yedinci madde: kefilsiz konuk ağırlayan hanın ruhsatı iptaldir. Madde yazılıdır; ölçü kimseye göz kırpmaz.",
  route=[dict(cond=c_flag("flag_ruhsat_hagop_kefil"), next="n44a"), dict(cond=None, next="n44b")])
N(d, "n44a", MAH, "Usulen Sultan Hanı’nın ruhsatı kefillidir, Rıfat Bey; kendi on dördüncü maddeniz kefilli ruhsatı korur.", then="n45")
N(d, "n44b", MAH, "Usulen ruhsatta kefil satırı boş; madde iptal der. Ben okurum, yolcu; hükmetmem.", then="n45")
N(d, "n45", RIF, "Madde on dört: kefilli yük korunur. Kefilsiz yük için böyle bir madde yazılmadı. Yazılmayan, yok sayılır.",
  ch=[C("Yazılmayanı yok sayan ölçü, ölçü değildir; körlüktür. Madde on beşi yazın, Rıfat Bey.", "n45h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Ölçüsüz denen ailelerin çocukları da var. Önce onların adını yazın, Rıfat Bey.", "n45m", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("Madde on dördün altında bir imza var. Yüksek okuyun, Rıfat Bey.", "n45y", tone="yigitlik", eff=[trait("yigitlik", 2)])])
N(d, "n45h", RIF, "Madde on beşi ben yazamam. Yazmak meclisin işidir; ben yalnız ölçerim. Bunu bugün söylemek, ilk kez ağır geldi.", then="n50")
N(d, "n45m", RIF, "Çocukların adı yazılı değil, yazılmadı. (Duraksıyor.) Ölçü babaya göre alınır; madde böyle. Üzgünüm.", then="n50")
N(d, "n45y", RIF, "İmza Başkâtiplik’in. Kâğıt bunu yazıyor; sesli okumak benim işim değil, ama kâğıt okunur.", then="n50")

# --- Başlık 5: rehine
N(d, "n50", NUS, "Beşinci başlık: rehine. Kurum, bir yoldaşınızı rıza sağlamak için alıkoymuştur.", then="n51",
  scene=("6", "Beşinci başlık: rehine"))
N(d, "n51", ZUM, "Aç bırakılmadı; üç gün battaniye, sıcak çay. Biz konuğumuza bakarız.", then="n52")
N(d, "n52", MAH, "Usulen rehin ‘misafir’ yazılmıştır. Kâğıtta ‘rehin’ sözcüğü yok. Okumak benim işim, yolcu.",
  ch=[C("Rehineye ‘evet’ dedirtilirse, o ‘evet’ kimin rızası? Misafir mi söyledi, kapı mı?", "n52h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Kapı kilitli değilse neden dışarıda nöbetçi vardı? Misafir nöbetçiyle mi beklenir?", "n52m", tone="merhamet", eff=[trait("merhamet", 2)])])
N(d, "n52h", ZUM, "Misafir söyledi. Kapıya sormak kuruma düşmez.", then="n60")
N(d, "n52m", ZUM, "Nöbetçi dışarıdakilere karşıydı. İçeridekinin hissettiği, bizim kayıt konumuz değil.", then="n60")

# --- Başlık 6: örtü hikâyesi
N(d, "n60", NUS, "Altıncı başlık: örtü hikâyesi. Uykuya ‘hastalık’ denmiştir. Uyku hastalığı yoktur; kefiller uyuyor.", then="n61",
  scene=("7", "Altıncı başlık: örtü hikâyesi"))
N(d, "n61", NAR, "Bir sandık kürsüye konuyor: ‘Uyku Hastalığı Raporu’; mührü kırmızı, onay satırı sola yatık bir elle yazılmış.", then="n62")
N(d, "n62", NAR, "Sen Büyük Koğuş’u anlatmaya başlıyorsun.",
  route=[dict(cond=c_flag("flag_kogus_goruldu"), next="n62a"), dict(cond=None, next="n62b")])
N(d, "n62a", NAR, "Yüz yatak, yüz avuç, hepsinde aynı soluk iz; sen gördüğünü sayıyorsun. Salonda kimse kımıldamıyor.", then="n64")
N(d, "n62b", NAR, "Koğuş’u görmedin; anlattığın başkasının sözü. Salon dinliyor, ama kimse inanmak zorunda hissetmiyor.", then="n64")
N(d, "n64", NAR, "Sağ safta bir incir kokusu.",
  route=[dict(cond=c_flag("flag_tanik_ayse"), next="n64a"), dict(cond=None, next="n64b")])
N(d, "n64a", NUS, "Çağrıldı: Ayşe, Aydın. Defter ✓ yazdı. Kocası Hasan’a ‘hasta’ denmiş; kâğıtta bakım şişesi, kâğıdın altında yatak.",
  eff=[cue("defter_tik_ayse")], then="n63")
N(d, "n64b", NAR, "Ayşe ayağa kalkıyor, ama sorusu deftere geçmiyor; ‘tanık’ sıfatı yazılmamış.", then="n63")
N(d, "n63", ZUM, "‘Hasta’ demek ‘ağır’ demekti. Ağır olan yatağa konur, huzurla. Biz yalan söylemedik; yalnız her şeyi söylemedik.",
  ch=[C("‘Her şeyi söylememek’ de bir yalan türü. Raporun onay satırı kimin elinden çıktı?", "n63h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Ağır olan yatağa konur. Peki yataktakilere ‘uyanabilirsiniz’ diyen oldu mu?", "n63m", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("Rapor yalan sayılsın ya da sayılmasın: kefiller uyanana dek Muhakeme sürsün.", "n63y", tone="yigitlik", eff=[trait("yigitlik", 2)])])
N(d, "n63h", MAH, "Usulen onay satırı sola yatık, ölçülü bir el: Başkâtiplik’in. Ad yazılmamış; yazılmamak da usuldür.", then="n70")
N(d, "n63m", ZUM, "Biz ‘uyanabilirsiniz’ diyemedik. Kimseye vaat veremezdik; vaat veren, tutmak zorundadır.", then="n70")
N(d, "n63y", NUS, "Muhakeme hüküm çıkana dek sürer, efendim. Hukuken başka yol yok; bu kez ‘hukuken’ derken rahat değilim.", then="n70")

# --- Kapanış
N(d, "n90", KIR, "Sofra bitti, canım. Kim konuştuysa konuştu; kim sustuysa kâsesi dolu. Yarın salonda bu masanın sesi duyulacak.", then="n91")
N(d, "n91", NAR, "Kapıdan çıkarken sofranın ışığı arkanda kalıyor. Mahmut sandığın kapağını kapatıp yanına geliyor.", then="n92")
N(d, "n92", MAH, "Usulen tanık olacağım; ama usul de insan yapımıdır.", eff=[flag("flag_taniklar_toplandi"), done("sp_58_taniklarin_sofrasi")])

# =====================================================================================================
# PERDE 59 — Karakaş’la Gece · ikili · Galata sahili · D13 (kazan / tarafsız / düşman) · Boz Ömer D01’e göre gelir
# =====================================================================================================
d = new("dlg_sp59_karakasla_gece", "sp59", KAR, "sp_59_karakasla_gece", "Karakaş’la Gece", "node_istanbul", "n01",
        "Galata sahilinde Karakaş rapor yazmaz: ‘koruyan kapıda durur, kefil içeride uyur’; ateşkes izi ve Matteo kefaleti avuçlarda. "
        "Boz Ömer D01 yoluna göre gelir ve ilk kez ‘Doğan’ der; Karakaş Kefilsiz Avı listesinin son sayfasını boş bıraktığını söyler ve tek özrünü dilemeler (P59 dışında yasak). "
        "D13: kazan (köprü ya da anlaşma ya da ateşkes gerekir) / tarafsız / düşman. Kanca: ‘Yarın salonda hangi tarafta duracağımı bilmiyorum.’", mode="ikili")

# --- Sahne 1: Galata sahili: sessizlik
N(d, "n01", NAR, "Galata sahili, gece yarısına yakın. Dalga iskeleyi yalıyor; Karakaş bir halat taşının yanında duruyor, sırtı şehre dönük.",
  then="n02", scene=("1", "Galata sahili: sessizlik"))
N(d, "n02", NAR, "Kalemi cebinde, defteri kapalı: ilk kez bir şey yazmıyor. Yanına gelişini duymuş olmalı; dönmüyor.", then="n03")
N(d, "n03", KAR, "Bu gece rapor yazmıyorum. (Susar.) Yürüyelim.", then="n04")
N(d, "n04", NAR, "Dalgakıran boyunca yan yana yürüyorsunuz. Sustukça Karakaş’ın adımları sana uyuyor; ya da sen onunkine.", then="n05")
N(d, "n05", KAR, "Yirmi dört yıl kimseye kefil olmadım.",
  route=[dict(cond=c_flag("flag_rehine_ateskes"), next="n05a"), dict(cond=None, next="n05b")])
N(d, "n05a", KAR, "Bu yıl oldum. Avucumdaki iz sıcak; ateşkes bozulursa ben uyurum. İlk kez bir şeyin içindeyim.", then="n06")
N(d, "n05b", KAR, "Kapıda durdum; içeri girmedim. Koruyan kapıda durur, kefil içeride uyur. İkisini karıştırdım.", then="n06")
N(d, "n06", NAR, "Karakaş durup senin avucuna bakıyor.",
  route=[dict(cond=c_flag("flag_matteo_kefil_evet"), next="n06a"), dict(cond=None, next="n06b")])
N(d, "n06a", KAR, "Seninki de ak. Aynı soluk: ikimiz de bir yabancının borcunu taşıyoruz.", then="n07")
N(d, "n06b", NAR, "Avucun boş; bakışını denize çeviriyor.", then="n07")
N(d, "n07", KAR, "Kara Kış. Kervan dağ yolunda karda kaldı: Hagop ocağı, Murad pusulayı, Aldo haritayı, Ömer sürüyü tuttu. Ben nöbeti.", then="n08")
N(d, "n08", KAR, "Nöbette uyumadım. (Susar.) Uyumadım ama bakmadım da. Kar yağıyordu; kapıya baktım, içeriye bakmadım.", then="n09")
N(d, "n09", KAR, "Ambar boşaldı. Kervan dağıldı. Zümrüt Hatun ambarı açtı; muhafızlarım doydu. Ekmeğin borcunu o gün yazdım.", then="n10")
N(d, "n10", KAR, "Kapıda kalmış adam, içeriden çıkanı yargılar. Yirmi dört yıl yargıladım. Murad’ı, Hagop’u, Ömer’i.", then="n11")
N(d, "n11", KAR, "Galatalı Nuri her akşam kapıma bir haber bırakır; karşılığında bir şey istemez. İstemeyen satıcıdan korkarım.",
  ch=[C("Nuri iki cepli, Karakaş; ikisinin de parası benim değil, senin değil.", "n11h", tone="hikmet", once=True),
      C("Alt kata her akşam inen sensin. Nare’nin kapısını sen tutuyorsun.", "n11m", tone="merhamet", once=True),
      C("Yürüyelim.", "n12")])
N(d, "n11h", KAR, "İki cepli. (Susar.) Rapor: biri Zümrüt Hatun’un, biri senin. İkisi de boş çıkarsa Nuri kendi cebine koyar.", then="n11")
N(d, "n11m", KAR, "Her gece. Kapıdayım; içeri girmem. Zümrüt Hatun girer, ben nöbet tutarım. Kızın nefesini kapıdan sayarım.", then="n11")

# --- Sahne 2: Boz Ömer’in tanıklığı
N(d, "n12", NAR, "Dalgakıranın ucunda bir gölge: geniş omuzlu, ağır adımlı; katran, yün ve soğuk toprak kokusu önden geliyor.",
  then="n13", scene=("2", "Boz Ömer’in tanıklığı"))
N(d, "n13", OME, "Muhakeme’ye tanık gerek, dediler. Muhafız-başı orada olacak, dediler. Ben de geldim; sürüyü geride bıraktım.",
  route=[dict(cond=c_flag("flag_gecit_kopru"), next="n13a"), dict(cond=c_flag("flag_gecit_anlasma"), next="n13b"),
         dict(cond=c_flag("flag_gecit_kilic"), next="n13c"), dict(cond=None, next="n13c")])
N(d, "n13a", OME, "Köprüyü hatırlarız. Sürü hâlâ üstünden yürüyor. Seninle konuşurum.", then="n14")
N(d, "n13b", OME, "Anlaşmayı hatırlarız. Sürü kâğıtsız geçiyor, gümrük susuyor. Seninle konuşurum.", then="n14")
N(d, "n13c", OME, "Kılıcı hatırlarız; sürü unutmaz. Ama bu gece kılıç yok. Seninle konuşurum.", then="n14")
N(d, "n14", KAR, "Ömer.", then="n15")
N(d, "n15", OME, "Adını söylemem demiştim. (Sessizlik.) Söylüyorum: Doğan.", then="n16")
N(d, "n16", NAR, "Karakaş’ın omuzları ilk kez Muhafız-başı gibi dik değil; bir adamın omuzları gibi iniyor.", then="n17")
N(d, "n17", NAR, "Ateş yok; yalnız iki adam, bir dalgakıran, bir de aralarındaki yirmi dört yıl. Sözü kim açacak?",
  ch=[C("Sus ve bekle; sözü onlara bırak.", "n18m", tone="merhamet"),
      C("Bir liste yazan el son sayfayı boş bırakıyorsa, onu birine ayırmıştır.", "n18h", tone="hikmet"),
      C("Yüzüne bak, Karakaş. Kılıcı bırak, sözünü çek.", "n18y", tone="yigitlik")])
N(d, "n18m", OME, "Sürü beklemeyi bilir. (Susar.) Listede adım yoktu, Doğan. Neden yoktu.", eff=[trait("merhamet", 2)], then="n19")
N(d, "n18h", KAR, "Son sayfa. (Sessizlik.) Evet.", eff=[trait("hikmet", 2)], then="n19")
N(d, "n18y", KAR, "Kılıcım yok. (Susar.) Söz de çekilmez; söz bırakılır.", eff=[trait("yigitlik", 2)], then="n19")
N(d, "n19", KAR, "Kefilsiz Avı listesi. Her sayfa dolu; son sayfa boş. Orada senin adın olacaktı, Ömer. Yazmadım.", then="n20")
N(d, "n20", KAR, "Emir ‘ilk yazılan Ömer’ idi. Kalemi bıraktım, sonra aldım; hep başka ad yazdım. Bu da bir suç.", then="n21")
N(d, "n21", KAR, "Özür dilerim, Ömer.", then="n22")
N(d, "n22", OME, "Sürü özrü saymaz. (Susar.) Ama ben sayarım. Boş sayfa bir ad değil; bir şey.", then="n23")
N(d, "n23", OME, "Yarın salonda ne yapacaksan yap. Bu geceyi sayıyorum.", then="n24")
N(d, "n24", NAR, "Boz Ömer çuvalını omzuna alıp dalgakıranın karanlığına dönüyor. Karakaş arkasından bakıyor; elini ne kaldırıyor ne indiriyor.", then="n30")

# --- Sahne 3: Karar (D13)
N(d, "n30", NAR, "Dalga iskeleyi yalıyor. Karakaş avucuna bakıyor, sonra gözünü şehre, Bedesten’in kırmızı sancaklarına çeviriyor.",
  then="n31", scene=("3", "Karar: hangi tarafta"))
N(d, "n31", KAR, "Yarın salonda hangi tarafta duracağımı bilmiyorum.",
  route=[dict(cond=c_flag("flag_gecit_kopru"), next="n32a"), dict(cond=c_flag("flag_gecit_anlasma"), next="n32a"),
         dict(cond=c_flag("flag_rehine_ateskes"), next="n32a"), dict(cond=None, next="n32b")])
N(d, "n32a", NAR, "Karakaş cevabını bekliyor; sana bakmıyor, sancaklara bakıyor. Ne söyleyeceksin?",
  ch=[C("Yanımızda dur. Kara Kış’ı birlikte anarız; borç Zümrüt’e değil, sofraya kalsın.", "k_kazan", tone="merhamet",
        eff=[flag("flag_karakas_kazanildi"), trait("merhamet", 8)]),
      C("Tarafsız kal. Salonu terk et; kimse seni bir yana zorlamasın.", "k_tarafsiz", tone="hikmet",
        eff=[flag("flag_karakas_tarafsiz"), trait("hikmet", 8)]),
      C("Konsey’in yanında dur. Düşmanız; ama düşmanlığı yüzüne söylerim.", "k_dusman", tone="yigitlik",
        eff=[flag("flag_karakas_dusman"), trait("yigitlik", 6)])])
N(d, "n32b", NAR, "Karakaş cevabını bekliyor; sana bakmıyor, sancaklara bakıyor. Ne söyleyeceksin?",
  ch=[C("Yanımızda dur. Kara Kış’ı birlikte anarız; borç Zümrüt’e değil, sofraya kalsın.", "k_kazan", tone="merhamet",
        cond=c_flag("flag_gecit_kopru"), lock="[Boz Ömer’in güveni gerekir: köprü, anlaşma ya da ateşkes]",
        eff=[flag("flag_karakas_kazanildi"), trait("merhamet", 8)]),
      C("Tarafsız kal. Salonu terk et; kimse seni bir yana zorlamasın.", "k_tarafsiz", tone="hikmet",
        eff=[flag("flag_karakas_tarafsiz"), trait("hikmet", 8)]),
      C("Konsey’in yanında dur. Düşmanız; ama düşmanlığı yüzüne söylerim.", "k_dusman", tone="yigitlik",
        eff=[flag("flag_karakas_dusman"), trait("yigitlik", 6)])])
N(d, "k_kazan", KAR, "Kara Kış’ı birlikte anmak… (Susar.) Rapor: yarın sağ safta. Tanık olarak.", then="k_kazan2")
N(d, "k_kazan2", KAR, "Zümrüt Hatun’a borcum ekmekle ödenir; susmakla ödenmez. Bunu geç yazdım.", then="k_kazan3")
N(d, "k_kazan3", NAR, "Karakaş defterini açıyor; ilk kez kendi adının altına bir satır yazıyor: ‘kefil’.", eff=[done("sp_59_karakasla_gece")])
N(d, "k_tarafsiz", KAR, "Tarafsız. (Sessizlik.) Rapor: salonu terk ediyorum. Soru sormam; cevap da vermem.", then="k_tarafsiz2")
N(d, "k_tarafsiz2", NAR, "Defterini kapatıp halat taşının üstüne bırakıyor. Yarın sabah kürsünün gölgesinde olmayacak.", eff=[done("sp_59_karakasla_gece")])
N(d, "k_dusman", KAR, "Düşman. Anlaşıldı. (Susar.) Rapor: savunma tarafı. Kılıcım sana çekilmez; sözüm salonda durur.", then="k_dusman2")
N(d, "k_dusman2", NAR, "Karakaş şehre doğru yürüyor; Bedesten’in sancakları rüzgârda onu bekliyor.", eff=[done("sp_59_karakasla_gece")])

# =====================================================================================================
# PERDE 60 — Muhakeme I: İddia · topluluk · altı başlık, her birinin savunucusu; tanık bayrakları ‘çağrıldı ✓’ der
# =====================================================================================================
d = new("dlg_sp60_muhakeme_iddia", "sp60", NUS, "sp_60_muhakeme_iddia", "Muhakeme I: İddia", "node_istanbul", "n01",
        "Salon dolar; Kadı Nusret iddiayı altı başlıkta okur: zorla rıza (Zümrüt + Mahmut; Hatice’nin ifadesi), borç tuzakları (Rüstem + Bekir; defter kopyası, Bekir’in defteri, Cemil; D09 yankısı), "
        "yatak bedeli (Nusret; Selma, Ayşe), kefilsiz avı (Rıfat; kefilsiz aile, Ali, ruhsat), rehine (Zümrüt), örtü hikâyesi (Mahmut; Koğuş, Ayşe). "
        "Defter yalnızca ‘çağrıldı ✓’ der; ağırlığı kimse söylemez. Kanca: ‘Savunmamı yarın yapacağım. Bu gece salonu yalnız bırakın.’", mode="topluluk")

# --- Sahne 1: İddianame
N(d, "n01", NAR, "Bedesten’in büyük salonu gün doğarken dolmuş: sol safta Konsey kâtipleri, sağ safta altı kefil koltuğu, arkada ayakta tanıklar.",
  route=[dict(cond=c_flag("flag_taniklar_toplandi"), next="n01a"), dict(cond=None, next="n01b")], scene=("1", "İddianame"))
N(d, "n01a", NAR, "Kirkor’un sofrasından gelenler arka sırada ayakta; birinin omzunda tiftik şal, birinin kucağında incir sepeti.", then="n02")
N(d, "n01b", NAR, "Arka sıra seyrek; tanıklar toplanmamış, kâtip adları tek tek arıyor.", then="n02")
N(d, "n02", NUS, "Büyük Muhakeme açılmıştır. İddia sahibi: Parça taşıyıcısı, efendim. İddia altı başlıkta okunur; tanık ve delil sırayla çağrılır.", then="n03")
N(d, "n03", NUS, "Hukuken sıra şudur: başlık okunur, delil sunulur, Konsey cevap verir. Defter yalnız ‘çağrıldı’ yazar; tartıyı Muhakeme yapar.", then="n10")

# --- Başlık 1: zorla rıza
N(d, "n10", NUS, "Birinci başlık: zorla rıza. Kefaletler yatak başında, kâtip huzurunda, avuç bastırılarak alınmıştır.", then="n11",
  scene=("2", "Birinci başlık: zorla rıza"))
N(d, "n11", NAR, "Kürsünün önüne bir mum mührü konuyor: içinde küçük bir el izi, altında kazınmış, okunmaz bir ad.",
  route=[dict(cond=c_flag("flag_tanik_sedef"), next="n12a"), dict(cond=None, next="n12b")])
N(d, "n12a", NUS, "Çağrıldı: Hatice, Sivas. Defter ✓ yazdı. Kızı Sedef’in kaydı okunuyor, efendim.", eff=[cue("defter_tik_hatice")], then="n12a2")
N(d, "n12a2", NUS, "Kız ‘ücretsiz’ diye alınmış; avucuna iz basılmış. Ne kıza sorulmuş ne anaya. Annenin imzası yok, efendim.", then="n13")
N(d, "n12b", NUS, "Tanık yok, efendim; delil yalnız mumdur. Mum, hukuken, konuşmaz.", then="n13")
N(d, "n13", ZUM, "Rıza verildiği anda geçerlidir; kurum ‘nasıl’ diye sormaz. Zorlukla verilen rıza da rızadır.", then="n14")
N(d, "n14", MAH, "Usulen avuç izi belgeyi tamamlar, yolcu. İznin nasıl alındığı belgenin kenarına yazılmaz.",
  ch=[C("Kenara yazılmayan olmamış sayılmaz. Kenar boşsa kayıt eksiktir.", "n14h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Mumdaki eli kim tuttu? Kız ‘hayır’ dediyse o izin sahibi kimdir?", "n14m", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("O kâtibi salona çağırın. Elini mumun içine kendi bastırsın.", "n14y", tone="yigitlik", eff=[trait("yigitlik", 2)])])
N(d, "n14h", ZUM, "Eksik kayıt kâtibin kusurudur, kurumun değil. Biz eksiği değil, düzeni savunuyoruz.", then="n20")
N(d, "n14m", ZUM, "Kâtip kurumun elidir; el yargılanmaz, emri yerine getirir. Emri verene sorun.", then="n20")
N(d, "n14y", NUS, "Kâtip salonda değil, efendim. Hukuken kurum, emri yerine getireni korur.", then="n20")

# --- Başlık 2: borç tuzakları
N(d, "n20", NUS, "İkinci başlık: borç tuzakları. Üç Damga Sigortası ve Gülek kefalet defteri: faiz yerine ‘kefalet’, kefalet yerine uyku.", then="n21",
  scene=("3", "İkinci başlık: borç tuzakları"))
N(d, "n21", NAR, "Kürsüye bir sandık konuyor.",
  route=[dict(cond=c_flag("flag_defter_kopya"), next="n21a"), dict(cond=None, next="n21b")])
N(d, "n21a", NAR, "Gülek defterinin kopyası: her satırda borcun yanında bir kefil adı, kefilin yanında bir yatak numarası. ✓", eff=[cue("defter_tik_kopya")], then="n22")
N(d, "n21b", NAR, "Sandık boş: kopya yok. İddia yalnız hatıraya yaslanıyor.", then="n22")
N(d, "n22", RUS, "Sigorta bir korumadır dostum: ödeyen uyuyan değil, korunan. Prim uykunun değil, güvencenin bedelidir.", then="n23")
N(d, "n23", RUS, "Bir de şu var, dostum.",
  route=[dict(cond=c_flag("flag_galata_ahi_denizci"), next="n23a"), dict(cond=c_flag("flag_galata_venedik"), next="n23v"),
         dict(cond=c_flag("flag_galata_baris"), next="n23b"), dict(cond=None, next="n23b")])
N(d, "n23a", RUS, "Ahi ve denizciler kendi sigortasını kurdu; prim yarıya indi. İyi mi kötü mü, söylemem; yalnız hesapta var.", then="n24")
N(d, "n23v", RUS, "Venedik’in gölge limanları sigortalı; poliçeler Muhakeme’den önce satıldı. Korunan iş konuşulmaz, dostum.", then="n24")
N(d, "n23b", RUS, "Barış haritası… (Gülümsüyor.) Harita sigortalı değil. Barışın primi yok; pazarlığı da yok, dostum.", then="n24")
N(d, "n24", NAR, "Salonun yan kapısından tespihini sayan yaşlı bir adam çıkıyor: Hacı Bekir.",
  route=[dict(cond=c_flag("flag_bekir_defter_ahi"), next="n24a"), dict(cond=c_flag("flag_bekir_defter_yak"), next="n24y"),
         dict(cond=c_flag("flag_bekir_defter_sat"), next="n24s"), dict(cond=None, next="n24y")])
N(d, "n24a", BEK, "Defterim Ahi’de, evladım. Kapıya geldim, tespihim yanımda. Yazdığım her satır doğru; yalnız sevdiklerimi yazmadım.",
  eff=[cue("defter_tik_bekir")], then="n25")
N(d, "n24y", BEK, "Defter yandı, evladım. (Tespihi sayıyor.) Sorarlarsa ‘yandı’ derim; yalanlayan çıkmaz sanıyorum.", then="n25")
N(d, "n24s", BEK, "Ben yalnız dostum artık, evladım. Defter Rüstem Ağa’da; ona sorun.", then="n25")
N(d, "n25", NAR, "Salonun arkasında bir fener kıpırdıyor.",
  route=[dict(cond=c_flag("flag_tanik_cemil"), next="n25a"), dict(cond=None, next="n25b")])
N(d, "n25a", NUS, "Çağrıldı: Cemil, Samsun. Defter ✓ yazdı. ‘Sözleşmede kefil imzası yok; yalnız avuç izi var.’", eff=[cue("defter_tik_cemil")], then="n26")
N(d, "n25b", NAR, "Fener sönük; kimse ayağa kalkmıyor. Yazılmayan, olmayan demek değil; ama okunan da değil.", then="n26")
N(d, "n26", RUS, "Hukuken kâğıt kâğıttır dostum. Kimin elinde olduğu sigortayı değiştirmez; yalnız primi.",
  ch=[C("Prim ödeyen koruma almaz, muhafız alır. Sigorta kimi koruyor: ödeyeni mi, ödeteni mi?", "n26h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Faize ‘kefalet’ yazılınca kefil uyuyor. Satırın başına yatak numarasını da yazın.", "n26m", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("Ödeyenin uykusu primde yazılı mı? Yoksa prim ile uyku aynı kalem mi, Rüstem Ağa?", "n26y", tone="yigitlik", eff=[trait("yigitlik", 2)])])
N(d, "n26h", RUS, "Ödeteni. (Gülümsüyor.) Korumanın kimi koruduğu, kimin ceplerinden korkulduğuyla ölçülür dostum; ben ölçmem, satarım.", then="n30")
N(d, "n26m", RUS, "Yatak numarası kefilin değil, sigortanın kodudur dostum. Ama bu salonda söyleyeceğim: aynı rakam, iki kâğıtta.", then="n30")
N(d, "n26y", RUS, "Aynı kalem… (Susuyor.) Defterlerde böyle yazılır dostum; Muhakeme’de böyle okunmaz.", then="n30")

# --- Başlık 3: yatak bedeli
N(d, "n30", NUS, "Üçüncü başlık: yatak bedeli. Kefillerin bakımı için ödenen yıllık kira; yüz yirmi dokuz yatak, bir ambar hesabı.", then="n31",
  scene=("4", "Üçüncü başlık: yatak bedeli"))
N(d, "n31", NAR, "Salonun arkasında tiftik bir şal kıpırdıyor.",
  route=[dict(cond=c_flag("flag_selma_tanik"), next="n31a"), dict(cond=None, next="n31b")])
N(d, "n31a", NUS, "Çağrıldı: Selma, Ankara. Defter ✓ yazdı. ‘Babam yatak bedeli ödeyen değil, ödetilen.’", eff=[cue("defter_tik_selma")], then="n32")
N(d, "n31b", NAR, "Şal yerinde kıpırdıyor ama ayağa kalkmıyor; kâtip adı bir kez okuyor, cevap gelmiyor.", then="n32")
N(d, "n32", NAR, "Sağ safta bir incir kokusu.",
  route=[dict(cond=c_flag("flag_tanik_ayse"), next="n32a"), dict(cond=None, next="n32b")])
N(d, "n32a", NUS, "Çağrıldı: Ayşe, Aydın. Defter ✓ yazdı. ‘Hasta yazılan Hasan hasta değil; kefil. Yatağın adı hastalık, parası kira.’", eff=[cue("defter_tik_ayse")], then="n33")
N(d, "n32b", NAR, "Ayşe ayağa kalkıyor, ama sorusu deftere geçmiyor; ‘tanık’ sıfatı yazılmamış.", then="n33")
N(d, "n33", NUS, "Hukuken kimse yatağa zorlanmadı. Hastalarımız huzurla yatıyor; huzur da bir hizmettir.", then="n34")
N(d, "n34", NAR, "Nusret gözlüğünü siliyor; bu kez bezi bir an elinde kalıyor.",
  route=[dict(cond=c_flag("flag_nusret_kayit_acti"), next="n34a"), dict(cond=None, next="n34b")])
N(d, "n34a", NUS, "Kayıtlarımın bir kısmı efendinin elindedir; bunu inkâr etmem. Hâkim hukuken konuşur; hukuk her şeyi söylemez.",
  ch=[C("Hâkimle savunma aynı elde durmaz, Kadı Efendi. Huzur değil, kuşku doğar.", "n34h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Her yatağın başına bir ad yazılı. Hangisinin adını yüksek okursunuz?", "n34m", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("Defterinizi açın. Zorlanmadıysa her ad bir kefil olmalı; saymak bir dakika sürmez.", "n34y", tone="yigitlik", eff=[trait("yigitlik", 2)])])
N(d, "n34b", NUS, "Kayıtlarım Başkâtiplik’indir; hukuken Muhakeme’de de öyle kalır. Soruyu kürsüden değil, tanıktan sorun.",
  ch=[C("Hâkimle savunma aynı elde durmaz, Kadı Efendi. Huzur değil, kuşku doğar.", "n34h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Her yatağın başına bir ad yazılı. Hangisinin adını yüksek okursunuz?", "n34m", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("Defterinizi açın. Zorlanmadıysa her ad bir kefil olmalı; saymak bir dakika sürmez.", "n34y", tone="yigitlik", eff=[trait("yigitlik", 2)])])
N(d, "n34h", NUS, "Kuşku… (Gözlüğünü yeniden takıyor.) Not edilir, efendim. Hukuken ayrım ince; vicdanen kalın.", then="n40")
N(d, "n34m", NUS, "Yüz yirmi dokuz ad var, efendim. Hukuken hepsi yüksek okunamaz. (Duraksıyor.) Birini biliyorum: Hümeyra.", then="n40")
N(d, "n34y", NUS, "Dakikada sayılmaz, efendim; ama açılır. (Defteri kapatmıyor, açık bırakıyor.) Bugünlük bu kadar.", then="n40")

# --- Başlık 4: kefilsiz avı
N(d, "n40", NUS, "Dördüncü başlık: kefilsiz avı. Kefilsiz sayılan ailelerin kayıt dışı ilan edilip avlanması; kefilsiz konuk ağırlayan hanların cezası.", then="n41",
  scene=("5", "Dördüncü başlık: kefilsiz avı"))
N(d, "n41", RIF, "Birinci madde: kefilsiz yük ölçüsüzdür. İkinci madde: ölçüsüz yük avlanır. Üçüncü madde: ölçü kanundur.", then="n42")
N(d, "n42", NAR, "Eşikte bir aile.",
  route=[dict(cond=c_flag("flag_tanik_kefilsiz"), next="n42a"), dict(cond=c_flag("flag_kefilsiz_siginak"), next="n42s"), dict(cond=None, next="n42n")])
N(d, "n42a", NUS, "Çağrıldı: kefilsiz aile, Ahi sığınağı. Defter ✓ yazdı. Baba: ‘Çocuklarım ölçüsüz değil, ağırdı. Taşımayı bilen yoktu.’", eff=[cue("defter_tik_kefilsiz")], then="n43")
N(d, "n42s", NAR, "Ahi’nin sığındırdığı aile eşikte duruyor; ‘tanık’ diye çağıran olmamış, kâtip adı okumuyor.", then="n43")
N(d, "n42n", NAR, "Eşik boş. Kefilsizler bu salonun kapısını bilmiyor; avlanan, kendi adını anlatamıyor.", then="n43")
N(d, "n43", NAR, "Yan sırada yün kokulu bir keçe kıpırdıyor.",
  route=[dict(cond=c_flag("flag_tanik_ali"), next="n43a"), dict(cond=None, next="n43b")])
N(d, "n43a", NUS, "Çağrıldı: Yörük Ali, Mersin yaylası. Defter ✓ yazdı. ‘Kara Kış’ta han kapıları açıktı; kapatan, Konsey’in kâğıdıydı.’", eff=[cue("defter_tik_ali")], then="n44")
N(d, "n43b", NAR, "Keçe boş; kâtip adı iki kez okuyor, cevap gelmiyor.", then="n44")
N(d, "n44", RIF, "Yedinci madde: kefilsiz konuk ağırlayan hanın ruhsatı iptaldir. Madde yazılıdır; ölçü kimseye göz kırpmaz.",
  route=[dict(cond=c_flag("flag_ruhsat_hagop_kefil"), next="n44a"), dict(cond=None, next="n44b")])
N(d, "n44a", MAH, "Usulen Sultan Hanı’nın ruhsatı kefillidir, Rıfat Bey. Kefilli ruhsat iptal edilemez: kendi maddeniz, on birinci.", then="n45")
N(d, "n44b", MAH, "Usulen ruhsatta kefil satırı boş; madde iptal der. Ben okurum, yolcu; hükmetmem.", then="n45")
N(d, "n45", RIF, "Madde on dört: altı kefilli yük ölçüye bağlı değildir. Kefilsiz için böyle bir madde yazılmadı. Yazılmayan, yok sayılır.",
  ch=[C("Yazılmayanı yok sayan ölçü, ölçü değildir; körlüktür. Madde on beşi yazın, Rıfat Bey.", "n45h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Ölçüsüz denen ailenin çocukları bugün salonda. Önce onların adını yazın.", "n45m", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("Madde on dört yazıldıysa, madde on dördü yazanın adı da yazılıdır. Okuyun.", "n45y", tone="yigitlik", eff=[trait("yigitlik", 2)])])
N(d, "n45h", RIF, "Madde on beşi ben yazamam. Yazmak meclisin işidir; ben yalnız ölçerim. Bunu bugün söylemek, ilk kez ağır geldi.", then="n50")
N(d, "n45m", RIF, "Adı yazılmış, ölçüsü yazılmamış. (Duraksıyor.) Ölçü çocuğa göre değil, babaya göre alınır; madde böyle. Üzgünüm.", then="n50")
N(d, "n45y", RIF, "Yazanın adı Başkâtiplik. Kâğıt bunu yazıyor; sesli okumak benim işim değil, ama kâğıt okunur.", then="n50")

# --- Başlık 5: rehine
N(d, "n50", NUS, "Beşinci başlık: rehine. Kurum, bir yoldaşı rıza sağlamak için alıkoymuştur.", then="n51",
  scene=("6", "Beşinci ve altıncı başlık: rehine ve örtü"))
N(d, "n51", ZUM, "Aç bırakılmadı. Battaniye verildi, çay sıcak tutuldu. Biz kimseyi aç yatırmayız.", then="n52")
N(d, "n52", MAH, "Usulen rehin ‘misafir’ yazılmıştır. Kâğıtta ‘rehin’ sözcüğü yok. Okumak benim işim, yolcu.",
  ch=[C("Zorla alınan rıza söner. Rehin tutulan yoldaş ‘evet’ derse, o ‘evet’ nereye söner?", "n52h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Misafirin kapısı dışarıdan kilitlenir mi? Çayı sıcak tutan, kapıyı da sıcak tutar mı?", "n52m", tone="merhamet", eff=[trait("merhamet", 2)])])
N(d, "n52h", ZUM, "Rıza verildiği anda geçerlidir. Sönmesini kurum hesaba kattı; söneni yeniden yakmayı da biliriz.", then="n60")
N(d, "n52m", ZUM, "Kapı kilitli değildi; nöbetçi duruyordu. Kapı ile nöbetçi arasındaki farkı kurum bilir; salon da bilir.", then="n60")

# --- Başlık 6: örtü hikâyesi
N(d, "n60", NUS, "Altıncı başlık: örtü hikâyesi. Uykuya ‘hastalık’ denmiştir. Uyku hastalığı yoktur; kefiller uyuyor.", then="n61")
N(d, "n61", NAR, "Bir sandık kürsüye konuyor: ‘Uyku Hastalığı Raporu’, mührü kırmızı, onay satırı sola yatık bir elle yazılmış.", then="n62")
N(d, "n62", NAR, "Sen Büyük Koğuş’u anlatmaya başlıyorsun.",
  route=[dict(cond=c_flag("flag_kogus_goruldu"), next="n62a"), dict(cond=None, next="n62b")])
N(d, "n62a", NAR, "Yüz yatak, yüz avuç, hepsinde aynı soluk iz; sen gördüğünü sayıyorsun. Salonda kimse kımıldamıyor.", then="n63")
N(d, "n62b", NAR, "Koğuş’u görmedin; anlattığın başkasının sözü. Salon dinliyor, ama kimse inanmak zorunda hissetmiyor.", then="n63")
N(d, "n63", ZUM, "‘Hasta’ demek ‘ağır’ demekti. Ağır olan yatağa konur, huzurla. Biz yalan söylemedik; yalnız her şeyi söylemedik.",
  ch=[C("‘Her şeyi söylememek’ de bir yalan türü. Raporun onay satırı kimin elinden çıktı?", "n63h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Ağır olan yatağa konur. Peki yataktakilere ‘uyanabilirsiniz’ diyen oldu mu?", "n63m", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("Rapor yalan sayılsın ya da sayılmasın: kefiller uyanana dek Muhakeme sürsün.", "n63y", tone="yigitlik", eff=[trait("yigitlik", 2)])])
N(d, "n63h", MAH, "Usulen onay satırı sola yatık, ölçülü bir el: Başkâtiplik’in. Ad yazılmamış; yazılmamak da usuldür.", then="n70")
N(d, "n63m", ZUM, "Biz uyanabilirsiniz diyemedik. Kimseye vaat veremezdik; vaat veren, tutmak zorundadır.", then="n70")
N(d, "n63y", NUS, "Muhakeme sürer, efendim. Hukuken bu ikisi bir arada: sürmek de bitmek de.", then="n70")

# --- Kapanış
N(d, "n70", NUS, "İddia altı başlıkta okunmuş, tanıklar sırayla dinlenmiştir. Yarın savunma. Kâtip kayıt edecektir.", then="n71",
  scene=("8", "Kapanış"))
N(d, "n71", NAR, "Salon boşalıyor; kâtipler defterleri topluyor. Zümrüt kürsünün yanından kalkmıyor, avucundaki çay bardağı soğumuş.", then="n72")
N(d, "n72", ZUM, "Savunmamı yarın yapacağım. Bu gece salonu yalnız bırakın.", eff=[flag("flag_iddia_okundu"), done("sp_60_muhakeme_iddia")])

# =====================================================================================================
# PERDE 61 — Muhakeme II: Savunma · solo_mono · ‘biz’ dili çatlar; yalnız burada ‘Ben…’ satırları; Murad/Kerem/Karakaş/Nusret; Nare’nin eli
# =====================================================================================================
d = new("dlg_sp61_muhakeme_savunma", "sp61", ZUM, "sp_61_muhakeme_savunma", "Muhakeme II: Savunma", "node_istanbul", "n01",
        "İkinci sabah. Zümrüt ‘güvence olmadan güven olmaz’ diye savunur; üç tonlu sorgu (düzen, süre, Nare) ‘biz’ dilini çatlatır ve yalnız burada ‘Ben’ ile başlayan satırlar gelir: "
        "süreyi, kenar notunu, ‘hayır’ diyememeyi kabul eder. Sonra Murad (D12), Kerem (D15), Karakaş (D13) ve Nusret tanıklık eder; Nare’nin eli kıpırdar (Sofra). "
        "Kanca: ‘Mühürü bana ya da size verme. Kimseye de bırakma.’", mode="solo_mono")

# --- Sahne 1: Savunma
N(d, "n01", NAR, "İkinci sabah. Zümrüt geceyi salonda geçirmiş: aynı yer, aynı bardak; kandilin fitili bir parmak kalmış.", then="n02",
  scene=("1", "Savunma: ‘Güvence olmadan güven olmaz’"))
N(d, "n02", NUS, "Savunma sırası Başkâtip Zümrüt Hatun’da, efendim. Hukuken savunma kesintisiz dinlenir; Defter yazar.", then="n03")
N(d, "n03", ZUM, "Güvence olmadan güven olmaz. Bunu biz yazdık, yirmi dört yıl önce; bugün de savunuyoruz.", then="n04")
N(d, "n04", ZUM, "Kara Kış’ta ambarlar kapalıydı. Kimse kimseye ekmek vermiyordu; çünkü kimse kimseye güvenmiyordu.", then="n05")
N(d, "n05", ZUM, "Biz bir kâğıt yazdık. Altı kişi kefil oldu; ambarlar açıldı. Yüz bin kişi o kışı çıkardı.", then="n06")
N(d, "n06", ZUM, "Bedel bir yerde durur; güven onun üstünde yürür. Bedelsiz güven kumardır. Hangi yerde yanlış söyledik?",
  ch=[C("Bedel Koğuş’ta duruyor ve kimse görmüyor. Görünmeyen bedelle güven de kumardır.", "n06h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Bedelin durduğu yerde altı insan var. Adlarını söyleyin, Hanım Başkâtip.", "n06m", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("Bedelin durduğu yer kâğıt mı, el mi? Kâğıt kimin elinde, Hanım Başkâtip?", "n06k", tone="kurnazlik", eff=[trait("kurnazlik", 2)])])
N(d, "n06h", ZUM, "Bedeli gören ödemez. Görünür kılsaydık kimse yatağa yazılmazdı; ambarlar kapalı kalırdı.", then="n10")
N(d, "n06m", ZUM, "Zehra. Nare. Bir ebe, bir fırıncı, iki çoban. (Adları aynı sesle sayıyor; ikincisinde nefesi bir an kesiliyor.)", then="n10")
N(d, "n06k", ZUM, "Kâğıt Başkâtiplik’tedir; el, kâğıdın hizmetindedir. Düzen, kâğıdı tutan elin güvencesidir.", then="n10")

# --- Sahne 2: Süre
N(d, "n10", NUS, "Defter beşinci satırı okuyor, efendim: ‘bütün aç doyana dek’. İddia sahibinin sorusu var mı?", scene=("2", "Süre: ‘bütün aç doyana dek’"),
  ch=[C("Yüz bin kişi doydu; ama ‘bütün aç doyana dek’ yazdınız. İki cümle birlikte yaşamaz.", "n10h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Altı kişi yirmi dört yıldır uyuyor. Süre kaç yıl, Hanım Başkâtip?", "n10m", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("Süre satırını kim yazdı? Murad ‘süre yaz’ demişti; siz ne yazdınız?", "n10k", tone="kurnazlik", eff=[trait("kurnazlik", 2)])])
N(d, "n10h", ZUM, "Açlık bitmez; bunu biliyorduk. Bir aç bile kalsa söz bozulmasın diye yazdık.", then="n20")
N(d, "n10m", ZUM, "Kaç yıl… (Susuyor.) Biz süreyi yıl olarak yazmadık. Yazılan şuydu: ‘bütün aç doyana dek’.", then="n20")
N(d, "n10k", ZUM, "Murad ‘süre yaz’ dedi. Yazıldı: ‘bütün aç doyana dek’. Murad’ın istediği bu değildi.", then="n20")

# --- Sahne 3: Nare
N(d, "n20", NAR, "Zümrüt ilk kez ‘biz’ demeden başlıyor. Sesi yükselmiyor; cümlelerinin arası uzuyor.", then="n21", scene=("3", "Nare"))
N(d, "n21", ZUM, "Ben kızımdan söz etmeyecektim. Defterde yeri yok; düzenin dışında kalır.",
  ch=[C("Kızınız çayı sıcak severdi. O bardak hâlâ elinizde. Anlatın.", "n21m", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("‘Gönüllü yok’ dediniz; kızınız elini kaldırdı. O ‘evet’ rıza mıydı?", "n21h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Düzen kızınızla başladı. Salon bunu bilmeli; ya siz söyleyin ya Defter yazsın.", "n21k", tone="kurnazlik", eff=[trait("kurnazlik", 2)])])
N(d, "n21m", NAR, "Bardağı çevirmeden tutuyor; gözünü ilk kez salondan alıp bardağa dikiyor.",
  route=[dict(cond=c_flag("flag_nare_gordu"), next="n21ma"), dict(cond=None, next="n21mb")])
N(d, "n21ma", ZUM, "Odayı gördünüz. Çayı her akşam taze koydururum; içilmez, biliyorum. Yine de koydururum.", then="n30")
N(d, "n21mb", ZUM, "Kızım çayı sıcak severdi. Soğuk çaydan nefret ederdi. Aşağıya her akşam taze bardak gönderirim.", then="n30")
N(d, "n21h", ZUM, "Rıza mıydı, bilmiyorum. Elini kaldırdığında gözlerini kapattı; bunu yirmi dört yıldır görüyorum.", then="n30")
N(d, "n21k", ZUM, "Düzen kızımla başladı. Başladığı gün ‘gönüllü yok’ demiştim; sonra elini gördüm.", then="n30")
N(d, "n30", ZUM, "Ben ‘gönüllü yok’ dedim. Kızım elini kaldırdı. Ben ‘hayır’ diyemedim.", then="n31")
N(d, "n31", ZUM, "Hayır dersem beşi de çekilirdi, ambarlar kapanırdı. Ben kızımı ahde yazdım; kendi elimle.", then="n32")
N(d, "n32", ZUM, "Süreyi de ben yazdım. Murad bir kez ‘süre yaz’ dedi; ben ‘bütün aç doyana dek’ yazdım. Bitmeyen süre, süresizdir.", then="n33")
N(d, "n33", ZUM, "Kenar notu da benim elimdi: ‘Ahit bitmeden uyanan kefilin bedeli komşu yatağa geçer.’ Yalan değildi; eksikti.", then="n34")
N(d, "n34", ZUM, "Eksik olan ‘birlikte’ydi. Tek tek yazdım; çünkü altı kişinin kendi rızasıyla yük alacağına inanmadım.",
  ch=[C("Birlikte uyandırılırsa komşu yoktur. Eksik cümleyi yarın biz yazacağız.", "n34h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("İnanmadınız; ama altı kapı açıldı. Altısı da kendi rızasıyla.", "n34m", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("‘Birlikte’ yazsaydınız çıkış yolunu da yazmış olurdunuz. Konsey bunu istemezdi.", "n34k", tone="kurnazlik", eff=[trait("kurnazlik", 2)])])
N(d, "n34h", ZUM, "Yazın. (Susuyor.) Yazılırsa… kızımın adını da o satırın başına koyabilir miyim?", then="n40")
N(d, "n34m", ZUM, "Açıldı. Ben güven göstermeyi bilmedim; güvence yazdım. Altı kapı bana bunu öğretti.", then="n40")
N(d, "n34k", ZUM, "Doğru. Çıkış yolu yazılsaydı ahit biterdi; ahit bitseydi Konsey de biterdi. Ben Konsey’i seçtim.", then="n40")

# --- Sahne 4: Zorlukla verilen rıza · Alkarısı
N(d, "n40", ZUM, "‘Zorlukla verilen rıza da rızadır.’ Yirmi dört yıl söyledim. Kızım zorlukla verdi. Rıza muydu, bilmiyorum.", then="n40b",
  scene=("4", "‘Zorlukla verilen rıza’ · mumdaki el"))
N(d, "n40b", ZUM, "Meddahın masalı da bizim kaleminden çıktı: ‘seçilmiştir, lütuftur’. Altı kişi seçilmedi; altı kişi gönüllü sayıldı.", then="n41")
N(d, "n41", ZUM, "Mumdaki küçük el… Adını kazıtan bendim. Söylemeyeceğim; rızası olmadan adını bir kez daha kullanmam.", then="n42")
N(d, "n42", NAR, "Arka sırada Emine çözgü ipini parmaklarına sarıyor. Kapalı düğüm kıpırdıyor; çözülmüyor. Ruh henüz izin vermemiş.", then="n43")
N(d, "n43", NAR, "Nuri, iki cüzdanını da dizlerine koymuş; birini kâtiplere, birini kefillere uzatıyor. Alan yok.", then="n50")

# --- Sahne 5: Tanıklar
N(d, "n50", NUS, "Defter tanıkları sırayla çağırıyor, efendim. Önce Mühürdar.", then="n51", scene=("5", "Tanıklar: Murad, Kerem, Karakaş, Nusret"))
N(d, "n51", NAR, "Arka kapı açılıyor; bir adam giriyor. Üç yıl önce ölü ilan edilen adam, salonun ortasında duruyor.",
  route=[dict(cond=c_flag("flag_murad_affet"), next="n52a"), dict(cond=c_flag("flag_murad_sart"), next="n52s"),
         dict(cond=c_flag("flag_murad_ceza"), next="n52c"), dict(cond=None, next="n52c")])
N(d, "n52a", MUR, "Adım Murad. Mühürü ben dövdüm. Ahdi Zümrüt yazdı, altına mührü ben bastım. Hata ikimizin.",
  eff=[cue("defter_tik_murad")], then="n53a")
N(d, "n53a", MUR, "‘Süre yaz’ dedim, bir kez; ikincisini demedim. Ahit de demir gibi: tavı yoksa çatlar. Süre, ahdin tavıdır.", then="n54a")
N(d, "n54a", MUR, "Zehra, karım. Altı gönüllüden biri. ‘Açlar bekliyor’ dedi; ben ‘acele etmeyelim’ dedim, sonra sustum.", then="n55")
N(d, "n52s", MUR, "Adım Murad. (Oturmuyor; kapının yanında dikiliyor.) Mühürü ben dövdüm. ‘Süre yaz’ dedim; bir kez. Tav yoksa ahit çatlar.",
  eff=[cue("defter_tik_murad")], then="n55")
N(d, "n52c", MUR, "Adım Murad. Sorulana cevap veririm, sorulmayana vermem. Mühür benim elimden çıktı; süre satırı benim susmamdan.",
  eff=[cue("defter_tik_murad")], then="n53c")
N(d, "n53c", MUR, "Zehra için konuşmayacağım. O benim bedelim; sizin sorunuz değil.", then="n55")
N(d, "n55", NAR, "Murad ile Zümrüt bir an göz göze geliyor. İkisi de ilk gözünü kaçıran olmak istemiyor.", then="n60")

N(d, "n60", NAR, "Defter ‘Gölge’yi çağırıyor. Salonun gölgesinden ince yüzlü biri ayrılıyor.",
  route=[dict(cond=c_flag("flag_kerem_af"), next="n61a"), dict(cond=c_flag("flag_kerem_cift_ajan"), next="n61c"),
         dict(cond=c_flag("flag_kerem_ceza"), next="n61n"), dict(cond=None, next="n61n")])
N(d, "n61a", KER, "Adım Kerem. Gölge benim. İki mektubu ben yazdım: biri Matteo’yu, biri Hagop’u taklit eden. Konsey’in akçesiyle.",
  eff=[cue("defter_tik_kerem")], then="n62a")
N(d, "n62a", KER, "Hümeyra yatak yüz on dörtte; yedi yıldır. Yatağın parasını Gölge ödedi. Kız kardeşimin uykusunu başkasının kefaletine sattım.", then="n63a")
N(d, "n63a", KER, "Yol notu: ayrıntı yok, gezgin; yalnız gerçek. Son notum şu: af dilemek için geç mi?",
  ch=[C("Geç değil. Geç kalan yalnız yatakta yatanlar; onlar için başlıyoruz.", "n63m", tone="merhamet", eff=[trait("merhamet", 2), rel(KER, 4)]),
      C("Af geç kalınca ucuzlamaz, pahalılaşır. Bedelini bugün öde; Defter yazsın.", "n63h", tone="hikmet", eff=[trait("hikmet", 2), rel(KER, 2)]),
      C("Af dilemeyi bırak. Defter’e doğruyu yaz; gerisi Hümeyra’nın uykusuna bağlı.", "n63k", tone="kurnazlik", eff=[trait("kurnazlik", 2), rel(KER, 2)])])
N(d, "n63m", KER, "Başlıyoruz… (Gülüyor.) Çoğul kullandın, gezgin. Çoğul bana uzun zamandır söylenmemişti.", then="n70")
N(d, "n63h", KER, "Bugün öderim, gezgin. Hesap benim; yatağın parasını bundan sonra kendi adımla yazarım.", then="n70")
N(d, "n63k", KER, "Doğruyu yazarım. Gerisini… (Duruyor.) Gerisini yazamam; o kısım yatakta.", then="n70")
N(d, "n61c", KER, "Yarı yüzümle geldim, gezgin. Konsey’e yazdıklarımın yarısı gerçekti, yarısı sana yazdığım. Hangisi hangisi, Defter söylemez.",
  eff=[cue("defter_tik_kerem")], then="n70")
N(d, "n61n", NAR, "Gölge’nin yeri boş. Kâtip adı üç kez okuyor; kimse kalkmıyor. Bu kez gölge salona gelmemeyi seçmiş.", then="n70")

N(d, "n70", NAR, "Defter ‘Muhafız-başı’nı çağırıyor.",
  route=[dict(cond=c_flag("flag_karakas_kazanildi"), next="n71a"), dict(cond=c_flag("flag_karakas_tarafsiz"), next="n71t"),
         dict(cond=c_flag("flag_karakas_dusman"), next="n71d"), dict(cond=None, next="n71d")])
N(d, "n71a", KAR, "Rapor: Muhafız-başı Karakaş. Rapor: Kefilsiz Avı listesini yirmi dört yıl ben yürüttüm. Emri veren Başkâtip, uygulayan ben.",
  eff=[cue("defter_tik_karakas")], then="n72a")
N(d, "n72a", KAR, "Rapor: listenin son sayfası boş kaldı. Rapor: bu salonda rapor artık kimseye değil, Defter’e yazılır.", then="n80")
N(d, "n71t", NAR, "Karakaş salonda ama kapının yanında, sırtı duvara; ne içeri giriyor ne çıkıyor.", then="n72t")
N(d, "n72t", KAR, "Rapor: Muhafız-başı bu salonda taraf tutmaz. Rapor: yazılacak bir şey yok.", then="n80")
N(d, "n71d", NAR, "Karakaş Zümrüt’ün yanında, bir adım arkada. Silahı kapıda değil; kınında.", then="n72d")
N(d, "n72d", KAR, "Rapor: Başkâtip yirmi dört yıl düzeni korudu. Rapor: Muhafız-başı savunma tarafındadır.", then="n80")

N(d, "n80", NAR, "Nusret kalemi bırakıyor.",
  route=[dict(cond=c_flag("flag_nusret_kayit_acti"), next="n81a"), dict(cond=None, next="n81b")])
N(d, "n81a", NUS, "Kürsüden iniyorum, efendim. Kayıtları açan el, hukuken tanıktır. Yüz yirmi dokuzu bu sefer yüksek sesle okuyorum: Rabia.",
  eff=[cue("defter_tik_nusret")], then="n82a")
N(d, "n82a", NUS, "Kürsü boş kalsın. Hukuken ilk kez kâğıt hâkim olsun; Defter kimsenin elini tutmadan yazsın.", then="n90")
N(d, "n81b", NUS, "Not ediyorum, efendim. Hukuken ben kürsüdeyim; ama ‘hukuken’ sözü bu salonda bana artık yetmiyor.", then="n82b")
N(d, "n82b", NUS, "Kayıtlar Başkâtiplik’in. Bugün yalnız şunu söyleyebilirim: okumaktan korkmadım; yazmaktan korktum.", then="n90")

# --- Sahne 6: Nare’nin eli
N(d, "n90", NAR, "Salonun kapısı sertçe açılıyor: aşağı kattan çıkan bir kâtip, nefes nefese, elinde boş bir bardak.", scene=("6", "Nare’nin eli"),
  route=[dict(cond=c_flag("flag_sofra_yapildi"), next="n91a"), dict(cond=None, next="n91b")])
N(d, "n91a", NAR, "Kâtip fısıldıyor: ‘Hanım Başkâtip… Nare Hanım’ın sağ eli bardağa doğru kıvrıldı.’", eff=[cue("defter_tik_nare")], then="n92a")
N(d, "n92a", ZUM, "Hâlâ burada. Sofra… altı ocak, aynı gece. Kızım ekmek kokusunu hatırlıyor.", then="n93a")
N(d, "n93a", NAR, "Zümrüt bardağı ilk kez dudağına götürüyor; soğuk çayı sonuna kadar içiyor. Kimse gülmüyor, kimse bakmıyor.", then="n95")
N(d, "n91b", NAR, "Kâtip kapıda durup başını sallıyor: haber yok. Zümrüt bardağa bakıyor; bardak soğuk.", then="n92b")
N(d, "n92b", ZUM, "Aşağıya götürün. Sıcak olsun. Kızım soğuk çayı sevmezdi.", then="n95")

# --- Sahne 7: Kapanış
N(d, "n95", NUS, "Savunma tamamdır, efendim. Defter kapanıyor; hüküm, Mühür başında verilecek.", then="n96", scene=("7", "Kapanış"))
N(d, "n96", ZUM, "Yarın kararı siz vereceksiniz. Bunu bilerek söylüyorum: Mühürü bana ya da size vermeyin. Kimseye de bırakmayın.",
  eff=[flag("flag_muhakeme_tamam"), done("sp_61_muhakeme_savunma")])

# =====================================================================================================
# PERDE 62 — Kadim Mühür · topluluk · altı Parça + kapak birleşir; yedinci yuva = ahdin süresi; D14 (A/B/C/C2/D-gizli)
# =====================================================================================================
d = new("dlg_sp62_kadim_muhur", "sp62", MUR, "sp_62_kadim_muhur", "Kadim Mühür", "node_istanbul", "n01",
        "Muhakeme biter; hüküm kâğıda değil Mühür’ün tartısına yazılır. Altı Parça + kapak örs üstünde birleşir; yedinci yuva (‘ucu açık’) ahdin SÜRESİdir. "
        "Murad ‘tek başına taşıma’ yalanını bırakır; Zümrüt (B), Hagop (A), Defne (Zehra: bedeli kâğıda yaz), Murad (C/C2), Matteo (görünür defter) konuşur. "
        "Gizli şart zinciri (altı oy, Kerem affı, Murad affı, Karakaş, Hızır ≥3) yalnız sağlanırsa D açılır. D14: A/B/C(+C2)/D; kanca: Kapı Taşı’nda çatlak — ‘Yedinci Kapı’.", mode="topluluk")

# --- Sahne 1: Altı Parça, bir kapak
N(d, "n01", NAR, "Muhakeme’nin son sayfası çevrilmiş. Hüküm bu kez bir kâğıda değil, Mühür’ün tartısına yazılacak.", then="n02",
  scene=("1", "Altı Parça, bir kapak"))
N(d, "n02", NAR, "Salonun ortasına bir örs konuyor: Murad’ın getirdiği, demir tartı kütüğü kadar kalın. Altı kefil çevresinde duruyor.", then="n03")
N(d, "n03", MUR, "Altı Parça, bir kapak. Demir ister ama bu kez demiri avuç tutacak. Her kefil kendi halkasını koysun.", then="n04")
N(d, "n04", NAR, "Hagop SÖZ’ü koyuyor; çayının buharı demire değiyor. Süleyman EMEK’i, Temel RIZA’yı koyuyor; kefe bir an sallanıyor.", then="n05")
N(d, "n05", NAR, "Belkıs SIR’ı, Eleni VAKİT’i, Emine KEFALET’i koyuyor. Altı halka kenetleniyor; kapak üstlerine iniyor.",
  eff=[cue("muhur_birlesti")], then="n06")
N(d, "n06", NAR, "Kapakta kekik buharıyla yazılı: ‘Kimseye güvenme — bedelini bilmeden.’ Altıncı halkanın yanında yedinci yuva boş; kırmızı bir nokta gibi.", then="n07")
N(d, "n07", MUR, "Yedinci yuvayı bilerek boş bıraktım: ‘ucu açık.’ Onu kapatacak olan sonradan gelirdi. Sonradan gelen sensin.", then="n08")
N(d, "n08", ZUM, "Süreyi yanlış yazdım; bu yuva onu düzeltme yeri. Süreyi yazan, ahdi taşır.", then="n10")

# --- Sahne 2: Sesler (hub)
N(d, "n10", NAR, "Mühür örsün üstünde sabırla dönüyor. Yuvayı kapatmadan önce kimi dinlersin?", scene=("2", "Sesler"),
  ch=[C("Zümrüt’e sor: makine ne olacak?", "z1", tone="kurnazlik", once=True),
      C("Hagop’a sor: hanın bir sözü var mı?", "h1", tone="merhamet", once=True),
      C("Defne’ye sor: Zehra için ne diyorsun?", "f1", tone="merhamet", once=True),
      C("Murad’a sor: ‘tek başına taşıma’ ne oldu?", "m1", tone="yigitlik", once=True),
      C("Konuşacak kimse kalmadı; Mühür’ü tartıya koy.", "mt1")])
N(d, "z1", ZUM, "Düzen çatladı ama kırılmadı. Kâtipler, rotasyon, mühür damgaları: biz hâlâ çalışıyoruz.", then="z2")
N(d, "z2", ZUM, "Devralırsanız her mevsim bir gönüllü seçersiniz; adları siz yazarsınız. Gönüllülüğün tanığı olursunuz.", then="z3")
N(d, "z3", ZUM, "Bir şey daha.",
  route=[dict(cond=c_flag("flag_zumrut_ortak"), next="z3a"), dict(cond=None, next="z3b")])
N(d, "z3a", ZUM, "Arşivin anahtarı sizdeydi; çarkların dişlisini biliyorsunuz. Makine sizi yutmaz; yutturmam.", then="n10")
N(d, "z3b", ZUM, "Makine sizi yutabilir. Yutulmamanın yolu: her ay kendi adınızı kefil satırına yazmak.", then="n10")
N(d, "h1", HAG, "Han tuttum, evlat; yol göstermedim. Mühür taşımak benim işim değil, kapıyı açık tutmak benim işim.", then="h2")
N(d, "h2", HAG, "Altı kapı, altı kefil. Yetkiyi dağıtırsan hepimiz yük taşırız; yük bölününce kimse çökmez. Çay da öyle: bir bardak değil, altı.", then="n10")
N(d, "f1", DEF, "Zehra teyzem. ‘Sus, korur’ diyen bir evde büyüdüm. Sır korumuyor; uyutuyor.", then="f2")
N(d, "f2", DEF, "Hangisini seçersen seç, bedeli kâğıda yaz. Görünmeyen bedelle güven kumardır; Murad’ın mektuplarında kekik kokusu vardı, bedel yoktu.", then="f3")
N(d, "f3", DEF, "Zehra’yı bugün uyandır demeyeceğim. Ama ‘ne zaman’ yazsın; ‘belki’ yazmasın.", then="n10")
N(d, "m1", MUR, "Yirmi dört yıl ‘tek başıma taşırım’ dedim. Mektupları da öyle yazdım. Yalandı.", then="m2")
N(d, "m2", MUR, "Tek başına taşıyan ya çöker ya kaçar; ben kaçtım. Ahdin tavı paylaşmaktır.", then="m3")
N(d, "m3", MUR, "Bir şey daha.",
  route=[dict(cond=c_flag("flag_murad_affet"), next="m3a"), dict(cond=None, next="m3b")])
N(d, "m3a", MUR, "Taşıyıcı olmak istersen nöbeti ikiye bölerim. Üç yıl ölü kalmayı bildim; bir kış uyumayı da bilirim.", then="n10")
N(d, "m3b", MUR, "Senden af beklemiyorum. Taşıyıcı olursan yanında dururum; yarısını alamam, hakkım yok.", then="n10")

# --- Matteo: görünür defter
N(d, "mt1", MAT, "Ben şunu biliyorum: bu salonda defter tutan bir tek benim. Mühür’ün de bir defteri olmalı.", then="mt2")
N(d, "mt2", MAT, "Bir şey daha, yoldaş.",
  route=[dict(cond=c_flag("flag_rehine_ateskes"), next="mt2a"), dict(cond=None, next="mt2b")])
N(d, "mt2a", MAT, "Ateşkes ahdimiz Muhakeme gününe kadardı; bugün bitiyor. Beni de yeni süreye yaz; hangi süreyse defterime işlerim.", then="s1")
N(d, "mt2b", MAT, "Kefaletim yok; ama defterim var. Kim, ne zaman, neyi bıraktı: ilk gün yazılsın. Görünmeyen defter, yoktur.", then="s1")

# --- Sahne 3: Son nefes
N(d, "s1", NAR, "İçinde dört ses konuşuyor. Birincisi yumuşak: ‘Hepsi uyansın; bedelini sonra konuşuruz.’", then="s2", scene=("3", "Son nefes"))
N(d, "s2", NAR, "İkincisi hesapçı: ‘Makine elinde. Çarkı kıran değil, yağlayan kazanır.’", then="s3")
N(d, "s3", NAR, "Üçüncüsü sert: ‘Yük sende. Herkes yatağından kalksın; sen yat.’", then="s4")
N(d, "s4", NAR, "Dördüncüsü yavaş: ‘Süre yazılmadan hiçbir ahit bitmez. Hangi süreyi yazarsan, onu kim taşır?’", then="r0")

# --- Sahne 4: Tartı (gizli şart zinciri; başarısızlık sessizdir)
N(d, "r0", NAR, "Mühür yuvası kapanmadan tartıya konuyor; kandiller sırayla ona doğru eğiliyor.", then="r1", scene=("4", "Tartı"))
N(d, "r1", NAR, "Sivas kandili.", route=[dict(cond=c_flag("flag_oy_sivas"), next="r2"), dict(cond=None, next="nd_abc")])
N(d, "r2", NAR, "Ankara kandili.", route=[dict(cond=c_flag("flag_oy_ankara"), next="r3"), dict(cond=None, next="nd_abc")])
N(d, "r3", NAR, "Samsun kandili.", route=[dict(cond=c_flag("flag_oy_samsun"), next="r4"), dict(cond=None, next="nd_abc")])
N(d, "r4", NAR, "Mersin kandili.", route=[dict(cond=c_flag("flag_oy_mersin"), next="r5"), dict(cond=None, next="nd_abc")])
N(d, "r5", NAR, "Aydın kandili.", route=[dict(cond=c_flag("flag_oy_aydin"), next="r6"), dict(cond=None, next="nd_abc")])
N(d, "r6", NAR, "İstanbul kandili.", route=[dict(cond=c_flag("flag_oy_istanbul"), next="r7"), dict(cond=None, next="nd_abc")])
N(d, "r7", NAR, "Sıra Gölge’nin avucunda.", route=[dict(cond=c_flag("flag_kerem_af"), next="r8"), dict(cond=None, next="nd_abc")])
N(d, "r8", NAR, "Sıra Mühürdar’ın avucunda.", route=[dict(cond=c_flag("flag_murad_affet"), next="r9"), dict(cond=None, next="nd_abc")])
N(d, "r9", NAR, "Sıra Muhafız-başı’nın avucunda.", route=[dict(cond=c_flag("flag_karakas_kazanildi"), next="hz0"), dict(cond=None, next="nd_abc")])
N(d, "hz0", NAR, "Son olarak yeşil izler: han.", route=[dict(cond=c_flag("flag_hizir_1"), next="hzA1"), dict(cond=None, next="hzB1")])
N(d, "hzA1", NAR, "Yayla.", route=[dict(cond=c_flag("flag_hizir_2"), next="hzA2"), dict(cond=None, next="hzB2")])
N(d, "hzB1", NAR, "Yayla.", route=[dict(cond=c_flag("flag_hizir_2"), next="hzB2"), dict(cond=None, next="nd_abc")])
N(d, "hzA2", NAR, "Kandil.", route=[dict(cond=c_flag("flag_hizir_3"), next="dgo"), dict(cond=None, next="hzB3")])
N(d, "hzB2", NAR, "Kandil.", route=[dict(cond=c_flag("flag_hizir_3"), next="hzB3"), dict(cond=None, next="nd_abc")])
N(d, "hzB3", NAR, "Sofra.", route=[dict(cond=c_flag("flag_hizir_4"), next="dgo"), dict(cond=None, next="nd_abc")])

# gizli yol: yalnız tüm şartlar tamsa
N(d, "dgo", NAR, "Mühür bu kez soğumuyor. Altı kandil, üç el, yeşil izler: tartı dengede duruyor.", then="dg1")
N(d, "dg1", HAG, "Evlat… (Çay bardağını yere koyuyor.) Bir yol daha var. Han kanunu: ilk üç gün soru yok.", then="dg2")
N(d, "dg2", HAG, "Mühürü kırma, tutma da. Konuk say. Üç gün ağırla; sonra yoluna gitsin. Garanti biter; güven yeniden risk olur.", then="dg3")
N(d, "dg3", MUR, "Bedel tek elde durmaz; ‘herkes biraz’ olur: yolculara, hanlara, sana. Bunu bilerek söylüyorum.", then="nd_abcd")

# --- Sahne 5: Karar (D14)
N(d, "nd_abc", NAR, "Yedinci yuva boş: ahdin süresi. Süreyi yazan, ahdi taşır. Hangi süreyi yazarsın?", scene=("5", "Karar: ahdin süresi"),
  ch=[C("Altı Ahit: yetkiyi dağıt. (Zanaat hızı +%15; her yıl bir Kefil Sofrası)", "nA1", tone="merhamet", eff=[flag("flag_son_a"), trait("merhamet", 25)]),
      C("Altın Kervan: makineyi devral. (Pazar kârı +%15; her mevsim bir kefil rotasyonu)", "nB1", tone="kurnazlik", eff=[flag("flag_son_b"), trait("kurnazlik", 25)]),
      C("Uyuyan Bekçi: bedeli sen al. (Savaş +10, miğfer; her kış yedi gün uyku)", "nC0", tone="yigitlik")])
N(d, "nd_abcd", NAR, "Yedinci yuva boş: ahdin süresi. Süreyi yazan, ahdi taşır. Hangi süreyi yazarsın?",
  ch=[C("Altı Ahit: yetkiyi dağıt. (Zanaat hızı +%15; her yıl bir Kefil Sofrası)", "nA1", tone="merhamet", eff=[flag("flag_son_a"), trait("merhamet", 25)]),
      C("Altın Kervan: makineyi devral. (Pazar kârı +%15; her mevsim bir kefil rotasyonu)", "nB1", tone="kurnazlik", eff=[flag("flag_son_b"), trait("kurnazlik", 25)]),
      C("Uyuyan Bekçi: bedeli sen al. (Savaş +10, miğfer; her kış yedi gün uyku)", "nC0", tone="yigitlik"),
      C("Üç Gün Kanunu: Mühür han kanununa dağılır. (Tılsım; bedel herkeste: ‘herkes biraz’)", "nD1", tone="hikmet", eff=[flag("flag_son_d"), trait("hikmet", 25)])])

# A — Altı Ahit
N(d, "nA1", NAR, "Mühür altıya ayrılıyor; her halka kendi kefilinin avucuna dönüyor. Yedinci yuvaya tek satır yazılıyor: ‘Süreli. Yazılı. Görünür.’", then="nA2")
N(d, "nA2", NAR, "Süleyman’ın kefesi Altı Ahit’in üstüne iniyor.",
  route=[dict(cond=c_flag("flag_ahi_icazeti"), next="nA2a"), dict(cond=None, next="nA2b")])
N(d, "nA2a", NAR, "Ahi’nin icazeti var: süre satırlarına lonca mührü basılıyor. Altı ahit, altı bölgede sağlam duruyor.", then="nA3")
N(d, "nA2b", NAR, "Ahi’nin icazeti yok: süre satırları yazılı ama lonca mührü eksik. Altı ahit duruyor; aşınmaya da açık.", then="nA3")
N(d, "nA3", DEF, "Kademeli… (Susuyor.) Zehra bir mevsimde uyanacak. Bu kış değil; bu yıl. ‘Belki’ değil, yazılı.", then="nA4")
N(d, "nA4", HAG, "Kapı açık, evlat. Altı ocak, altı bardak. Çay soğumadan bir başkası doldurur.", then="e1")

# B — Altın Kervan
N(d, "nB1", NAR, "Mühür Konsey’in damgalı sandığına giriyor; yedinci yuvaya ‘rotasyon’ yazılıyor: her mevsim yeni bir kefil, yeni bir ad.", then="nB2")
N(d, "nB2", NAR, "Zümrüt çarkların başına geçiyor.",
  route=[dict(cond=c_flag("flag_zumrut_ortak"), next="nB2a"), dict(cond=None, next="nB2b")])
N(d, "nB2a", ZUM, "Dişlileri biliyorsunuz; bu, yutulmamanın yarısı. Öbür yarısı: her mevsim adları yüksek sesle okumak.", then="nB3")
N(d, "nB2b", ZUM, "Makine sizi yutabilir. Rüstem’in sigortası sizin adınıza satılırsa, ilk itirazı ben yazarım.", then="nB3")
N(d, "nB3", DEF, "Zehra yönetilen uykuda kalıyor. (Sesi düz.) ‘Yönetilen’ yazmışsın. Okudum. Unutmayacağım.", then="nB4")
N(d, "nB4", MUR, "Çarkı yağlayan, çarkın parçası olur. Bunu bilerek seçtin; ben kınamam. Yalnız tavına bak.", then="e1")

# C — Uyuyan Bekçi (C2: Murad affedildiyse)
N(d, "nC0", NAR, "Mühür örsün üstünde tek avuçta toplanıyor: seninkinde. Yedinci yuva senin adınla kapanıyor.",
  route=[dict(cond=c_flag("flag_murad_affet"), next="nCs"), dict(cond=None, next="nC1")])
N(d, "nCs", MUR, "Yarısını ben alırım. Bir kış sen, bir kış ben; ikimiz aynı kış uyumayız. Ne dersin?",
  ch=[C("Nöbeti böl: iki kış, iki nöbetçi. (Yiğitlik +25; kış uykusu yarıya iner)", "nCs2", tone="merhamet",
        eff=[flag("flag_son_c"), flag("flag_son_c2"), trait("yigitlik", 25)]),
      C("Tek başıma taşırım. (Yiğitlik +25; her Zemheri yedi gün uyku)", "nCs1", tone="yigitlik",
        eff=[flag("flag_son_c"), trait("yigitlik", 25)])])
N(d, "nCs2", MUR, "İki kış. Biri uyurken öbürü örsün başında; süre ikiye bölündü: üç buçuk gün, üç buçuk gün.", then="nC3")
N(d, "nCs1", MUR, "Tek başına… (Başını sallıyor.) Yalanımı sen doğru yapmak istiyorsun. Peki: ben yine de örsün başında olacağım.", then="nC3")
N(d, "nC1", NAR, "Süre yazıldı: bir kış, her yıl yedi gün. Senin uykun ahdin tavı oldu.",
  eff=[flag("flag_son_c"), trait("yigitlik", 25)], then="nC3")
N(d, "nC3", DEF, "Hepsi hemen uyanacak… Zehra… (Ses çıkaramıyor.) ‘Hemen’ yazdın. Hemen uyanıyor.", then="nC4")
N(d, "nC4", HAG, "Yük sende, evlat; ama hanın çayı sende de sıcak olacak. Her Zemheri kapıda bir bardak.", then="e1")

# D — Üç Gün Kanunu (gizli)
N(d, "nD1", HAG, "Üç gün, evlat. Sorusuz. Mühür misafir olsun; üçüncü günün sonunda yoluna gitsin.", then="nD2")
N(d, "nD2", NAR, "Mühür örsün üstünde sessizce gevşiyor; halkalar ince bir toza dönüyor. Hagop tozu avucuna alıp deriye sarıyor: Sultan Hanı’na gidecek.", then="nD3")
N(d, "nD3", ZUM, "Güvence olmadan güven olmaz, dedik. (Duruyor.) Şimdi güvencesiz bir güven deneyeceğiz. Bakalım kimi taşır.", then="nD4")
N(d, "nD4", DEF, "Zehra bir yılda uyanacak, yavaş yavaş. Kimse zorlanmıyor. (Gülümsüyor.) Bu sefer sırrı kimse taşımıyor.", then="e1")

# --- Sahne 6: Çatlak
N(d, "e1", NAR, "Mühür’ün ışığı söndüğünde, çok uzaktan, yeraltından ince bir çatlama sesi geliyor. Hagop başını kaldırıyor.", then="e2",
  scene=("6", "Çatlak"))
N(d, "e2", HAG, "Taş, evlat. Kapı Taşı çatladı. (Duruyor.) Bir kapı daha var; adı henüz yazılmamış.", then="e3")
N(d, "e3", NAR, "Pusulanın kapağı aralanıyor; yedinci yuvadaki kırmızı nokta yanıp sönüyor: ‘Yedinci Kapı.’",
  eff=[gold(500), cue("yedinci_kapi"), done("sp_62_kadim_muhur")])

# =====================================================================================================
# PERDE 63 — Üç Gün: Epilog · koro · Sultan Hanı, Büyük Zemheri; sona göre uyanış; altı bölge; Hızır; M3; dilek bezi; Yedinci Kapı
# =====================================================================================================
d = new("dlg_sp63_uc_gun_epilog", "sp63", HAG, "sp_63_uc_gun_epilog", "Üç Gün: Epilog", "node_sultan_hani", "n01",
        "Büyük Zemheri’nin ilk gecesi Sultan Hanı’nın kapısı açık. Seçilen sona (A/B/C/C2/D) göre Kostas, Selma’nın babası, Hasan ve Zehra’nın durumu; altı bölgenin hazır/hazırlıksız kareleri (oy bayrakları); "
        "Hızır izleri (≥3 yeşil iplik, 4 boş yer); M1/M2 anıları ve Hagop’un M3 ‘Üç Gün Kanunu’ masalı; dilek bezi; Defne–Murad; Hagop–Murad ‘çay’ geri çağrısı; köken varyantı; "
        "kanca: pusula kapağı artık bir davet — iğne yedinci kapıya döner.", mode="koro")

# --- Sahne 1: Büyük Zemheri
N(d, "n01", NAR, "Büyük Zemheri’nin ilk gecesi. Sultan Hanı’nın kapısı açık; eşikte kimsenin silmediği kar izleri.", then="n02",
  scene=("1", "Büyük Zemheri: han kapısı"))
N(d, "n02", HAG, "Kapıyı kapatmadım, evlat. Zemherinin her gecesi açık kalacak; gelen çay içer.", then="n03")
N(d, "n03", NAR, "Ocağın başında bir sıra insan: Defne, Murad, Selma, Ayşe. Çay buharı tavana kadar çıkıyor; kimse soru sormuyor.", then="k0")
N(d, "k0", NAR, "Efes’ten gelen ulak, karlı pelerinini silkeleyip fener mektubunu okuyor.",
  route=[dict(cond=c_flag("flag_son_d"), next="kD"), dict(cond=c_flag("flag_son_c2"), next="kC"), dict(cond=c_flag("flag_son_c"), next="kC"),
         dict(cond=c_flag("flag_son_b"), next="kB"), dict(cond=c_flag("flag_son_a"), next="kA"), dict(cond=None, next="kA")])
N(d, "kA", NAR, "‘İki kısa, bir uzun.’ Kostas’ın eski işareti. Eleni bu kez yanıt beklemeden değil, yanıt bekleyerek yakmış.", then="h0")
N(d, "kB", NAR, "‘Kostas gemiye çıktı.’ Eleni imzalamamış: ‘Ahdi bozmuyorum; yalnız kendi vademi yazıyorum.’", then="h0")
N(d, "kC", NAR, "‘Fener üç kez çift yandı: Kostas ayakta.’ Eleni’nin gemisine ilk kez iki kaptan basıyor.", then="h0")
N(d, "kD", NAR, "‘Bir uzun, sonra bekleyiş.’ Eleni demiri atmamış; Kostas kendi zamanında uyanacak.", then="h0")

# --- Sahne 2: Uyuyanlar (hub)
N(d, "h0", NAR, "Ocağın çevresinde herkes bir şey anlatmak için sana bakıyor. Önce kime kulak verirsin?", scene=("2", "Uyuyanlar ve uyananlar"),
  ch=[C("Selma’ya babasını sor.", "sm0", tone="merhamet", once=True),
      C("Ayşe’ye Hasan’ı sor.", "ay0", tone="merhamet", once=True),
      C("Defne’ye Zehra’yı sor.", "df0", tone="hikmet", once=True),
      C("Murad’a sor: örsünü ne yapacak?", "mu0", tone="hikmet", once=True),
      C("Ocağın başına geç; ulak altı bölgeyi okuyacak.", "g0")])
N(d, "sm0", NAR, "Selma tiftik şalını omzundan indirmeden sana dönüyor.",
  route=[dict(cond=c_flag("flag_son_d"), next="smD"), dict(cond=c_flag("flag_son_c2"), next="smC"), dict(cond=c_flag("flag_son_c"), next="smC"),
         dict(cond=c_flag("flag_son_b"), next="smB"), dict(cond=c_flag("flag_son_a"), next="smA"), dict(cond=None, next="smA")])
N(d, "smA", SMA, "Babamın sağ elinin parmakları kıpırdadı. Tiftik şalın ucunu tuttu, bırakmadı. Bir mevsim daha; ama artık ‘belki’ yok.", then="h0")
N(d, "smB", SMA, "Babam uyandı. Tiftik şalı tanıdı, beni tanımakta zorlandı. Kâğıdında ‘rotasyon, beşinci sıra’ yazıyor; ‘gönüllü ücretli mi olur’ diye sordu.", then="h0")
N(d, "smC", SMA, "Babam kapıda yürüdü. Tiftik şalı kendi boynuna sardı; ‘soğuk’ dedi. Bu kelimeyi ondan duymayalı kaç yıl oldu, saymıyorum.", then="h0")
N(d, "smD", SMA, "Babam gözlerini açtı, bir an. ‘Sabah mı?’ dedi. ‘Üç gün’ dedim. Güldü, yine uyudu. Üç gün sonra yine açacak.", then="h0")
N(d, "ay0", NAR, "Ayşe incir sepetini kucağından indirmiyor.",
  route=[dict(cond=c_flag("flag_son_d"), next="ayD"), dict(cond=c_flag("flag_son_c2"), next="ayC"), dict(cond=c_flag("flag_son_c"), next="ayC"),
         dict(cond=c_flag("flag_son_b"), next="ayB"), dict(cond=c_flag("flag_son_a"), next="ayA"), dict(cond=None, next="ayA")])
N(d, "ayA", AYS, "Hasan’ın dudağı kıpırdadı, yavrum. ‘İncir’ dedi sandım; belki ‘incinme’ dedi. Bir mevsim sabırla.", then="h0")
N(d, "ayB", AYS, "Hasan uyandı. İlk sözü ‘aç değilim’ oldu, yavrum. Kâğıdında ‘rotasyon’ yazıyor; incirimizi o kâğıtta aradım, bulamadım.", then="h0")
N(d, "ayC", AYS, "Hasan incir istedi! Doyana kadar yedi, yavrum. Sonra bana ‘kızma’ dedi; kızmadım. Kızacak vaktim yok.", then="h0")
N(d, "ayD", AYS, "Hasan uyanıp uyanıp uyuyor; bir yıl sürecek, yavrum. Kimse acele etmiyor; ilk kez ben de.", then="h0")
N(d, "df0", NAR, "Defne elindeki kekik demetini bırakıp sana yaklaşıyor.",
  route=[dict(cond=c_flag("flag_son_d"), next="dfD"), dict(cond=c_flag("flag_son_c2"), next="dfC"), dict(cond=c_flag("flag_son_c"), next="dfC"),
         dict(cond=c_flag("flag_son_b"), next="dfB"), dict(cond=c_flag("flag_son_a"), next="dfA"), dict(cond=None, next="dfA")])
N(d, "dfA", DEF, "Zehra teyzemin nabzı mevsim mevsim hızlanıyor. ‘Bir mevsim’ yazdın; ben kekiği mevsim mevsim sayıyorum.", then="h0")
N(d, "dfB", DEF, "Zehra yönetilen uykuda; sırasını bekleyen demek. Ben sırayı beklemeyeceğim: her mevsim bir saksı kekik ekeceğim.", then="h0")
N(d, "dfC", DEF, "Zehra teyzem uyandı. (Boğazı düğümleniyor.) ‘Hemen’ dedin, hemen oldu. Bedelini sana sormadım; şimdi soruyorum.", then="h0")
N(d, "dfD", DEF, "Zehra bir yılda uyanacak. Bu kez ‘sus, korur’ yok; ‘söyle, taşırız’ var. Kekik de aynı fikirde.", then="h0")
N(d, "mu0", NAR, "Murad ocağın yanındaki soğuk örsün yüzüne elini koyuyor.",
  route=[dict(cond=c_flag("flag_son_d"), next="muD"), dict(cond=c_flag("flag_son_c2"), next="muC2"), dict(cond=c_flag("flag_son_c"), next="muC"),
         dict(cond=c_flag("flag_son_b"), next="muB"), dict(cond=c_flag("flag_son_a"), next="muA"), dict(cond=None, next="muA")])
N(d, "muA", MUR, "Altı kapı, altı örs. Her birine süre satırının tavını ben vereceğim; çatlayan olursa dövüp yeniden vereceğim.", then="h0")
N(d, "muB", MUR, "Rotasyon defteri… (Susuyor.) Çarkı yağlayanlardan olmayacağım. Son sayfaya adımı yazdım: ‘gönüllü, ücretsiz’.", then="h0")
N(d, "muC", MUR, "Her Zemheri örsün başında olacağım; sen uyurken. Yalanımı doğru yapmak, yirmi dört yıl geç de olsa mümkünmüş.", then="h0")
N(d, "muC2", MUR, "İki kış: biri sen, biri ben. İlk kış bende; sen ocağın yanında uyu. Tav tutarsa kırılmayız.", then="h0")
N(d, "muD", MUR, "Mühürsüz kaldım; ellerim hafif. Çorba kazanına döneceğim ama bu kez Hagop’un ocağına, kilitsiz.", then="h0")

# --- Sahne 3: Altı bölge (oy bayrağına göre)
N(d, "g0", NAR, "Ulak altı bölgeyi okuyor. Kefili oy vermiş bölge bu geceye hazırlanmış; vermemişse… ulak da biliyor.", then="g1",
  scene=("3", "Altı bölge"))
N(d, "g1", NAR, "Sivas.", route=[dict(cond=c_flag("flag_oy_sivas"), next="g1a"), dict(cond=None, next="g1b")])
N(d, "g1a", NAR, "Sultan Hanı’nın avlusu kar altında ama kapı açık; ilk konuk gün batmadan geldi.", then="g2")
N(d, "g1b", NAR, "Han doldu ama kimse neden geldiğini bilmiyor; çay iki kez bitti.", then="g2")
N(d, "g2", NAR, "Ankara.", route=[dict(cond=c_flag("flag_oy_ankara"), next="g2a"), dict(cond=None, next="g2b")])
N(d, "g2a", NAR, "Ahi loncası tartıyı sabaha kadar dengede tuttu; çırakların elleri titremedi.", then="g3")
N(d, "g2b", NAR, "Tartılar bir hafta dengesiz kaldı; çırakların elleri titredi, usta sustu.", then="g3")
N(d, "g3", NAR, "Samsun.", route=[dict(cond=c_flag("flag_oy_samsun"), next="g3a"), dict(cond=None, next="g3b")])
N(d, "g3a", NAR, "Kayıklar kış fırtınasına yan yana girdi; hiçbiri yalnız dönmedi.", then="g4")
N(d, "g3b", NAR, "Bir kayık yalnız çıktı; döndü ama ağın yarısı denizde kaldı.", then="g4")
N(d, "g4", NAR, "Mersin.", route=[dict(cond=c_flag("flag_oy_mersin"), next="g4a"), dict(cond=None, next="g4b")])
N(d, "g4a", NAR, "Mağaranın kapısına taze kekik bırakılmış; sır, bu kış anlatılan bir sır oldu.", then="g5")
N(d, "g4b", NAR, "Mağaranın önünde yılan pulları bir gece boyunca ışıdı; kimse yaklaşmadı.", then="g5")
N(d, "g5", NAR, "Efes kıyısı.", route=[dict(cond=c_flag("flag_oy_aydin"), next="g5a"), dict(cond=None, next="g5b")])
N(d, "g5a", NAR, "Fener sabaha dek yandı; nöbet çizelgesi herkese açık.", then="g6")
N(d, "g5b", NAR, "Fener iki gece sönük kaldı; nöbet çizelgesi boş.", then="g6")
N(d, "g6", NAR, "İstanbul.", route=[dict(cond=c_flag("flag_oy_istanbul"), next="g6a"), dict(cond=None, next="g6b")])
N(d, "g6a", NAR, "Emine’nin çözgüsüne altı yeni ip eklendi; kilim yarısına geldi.", then="g7")
N(d, "g6b", NAR, "Çözgü tezgâhı boş; Emine her sabah ipi yeniden seçiyor.", then="g7")
N(d, "g7", HAG, "Hazır olan da, olmayan da kapıyı çaldı, evlat. Han kapısı ikisine de açık.", then="z0")

# --- Sahne 4: Hızır izleri (≥3 yeşil iplik, 4 boş yer)
N(d, "z0", NAR, "Rüzgâr kâseleri tek tek dolaşıyor: bir…", scene=("4", "Yeşil iplik"),
  route=[dict(cond=c_flag("flag_hizir_1"), next="zA1"), dict(cond=None, next="zB1")])
N(d, "zA1", NAR, "…iki…", route=[dict(cond=c_flag("flag_hizir_2"), next="zA2"), dict(cond=None, next="zB2")])
N(d, "zB1", NAR, "…iki…", route=[dict(cond=c_flag("flag_hizir_2"), next="zB2"), dict(cond=None, next="m0")])
N(d, "zA2", NAR, "…üç…", route=[dict(cond=c_flag("flag_hizir_3"), next="zA3"), dict(cond=None, next="zB3")])
N(d, "zB2", NAR, "…üç…", route=[dict(cond=c_flag("flag_hizir_3"), next="zB3"), dict(cond=None, next="m0")])
N(d, "zA3", NAR, "…dört.", route=[dict(cond=c_flag("flag_hizir_4"), next="zAll"), dict(cond=None, next="zYes")])
N(d, "zB3", NAR, "…dört.", route=[dict(cond=c_flag("flag_hizir_4"), next="zYes"), dict(cond=None, next="m0")])
N(d, "zYes", NAR, "Kâselerden birinin kenarında yeşil bir iplik duruyor; kimse getirmemiş.", then="zH")
N(d, "zAll", NAR, "Kâselerden birinin kenarında yeşil bir iplik; ocağın başında da kimsenin oturmadığı bir yer, minderi hâlâ sıcak.", then="zH")
N(d, "zH", HAG, "Hızır uğramış, evlat. Biz sormadık; üç gün kuralı herkese işler.", then="m0")

# --- Sahne 5: Masallar (M1, M2, M3)
N(d, "m0", NAR, "Çocuklar ocağın çevresine toplanıyor; Hagop bardağı ortaya koyuyor. Bu gece üç masal var; sonuncusu han masalı.", scene=("5", "Masallar"),
  route=[dict(cond=c_flag("flag_m1_dinledi"), next="m1a"), dict(cond=None, next="m1b")])
N(d, "m1a", HAG, "İlk Söz’ü dinlemiştin, evlat: ilk ahit bir öğün, karşılıklı rıza. İhanet sözü uyutmaz; kefili uyutur. Üç Gün Kanunu onun han hâli.", then="m2")
N(d, "m1b", HAG, "İlk Söz’ü hiç dinlemedin, evlat: ilk ahit bir öğün, karşılıklı rıza. İhanet sözü uyutmaz; kefili uyutur. Sonrası onun hâli.", then="m2")
N(d, "m2", NAR, "Defne meddahın masalını anıyor.",
  route=[dict(cond=c_flag("flag_m2_dinledi"), next="m2a"), dict(cond=None, next="m2b")])
N(d, "m2a", DEF, "Efes’te meddahı dinlemiştin: ‘seçilmiştir, lütuftur’. Bu kış çocuklar ‘aç doyana dek’ kısmında soru soruyor.", then="m3")
N(d, "m2b", DEF, "Konsey’in masalı hâlâ dolaşıyor: ‘seçilmiştir’. Bu kış çocuklara başka bir masal anlatıyoruz.", then="m3")
N(d, "m3", HAG, "Eskiden bir Sultan yol üstüne bir han yaptırmış, evlat. Kapısına bir levha asmış: ‘İlk üç gün soru yok.’", then="m3b")
N(d, "m3b", HAG, "Konuk kim, ne ister, nereden gelir: üç gün sorulmaz. Çorba, yatak, ateş bedelsiz. Bedel de soru gibi, üçüncü günden sonra gelir.", then="m3c")
N(d, "m3c", HAG, "Biri sormuş: ‘Zarar etmez misiniz?’ Hanın ilk sahibi: ‘Güven bedelsiz bir ödünçle başlar. Tartıya girmeden hiçbir şey tartılmaz.’", then="m3d")
N(d, "m3d", HAG, "Üç gün sonra konuk gider ya da kalır; ama ilk üç gün, ikisi de aynı şeyi bilir: karşısındaki ona güvendi.", then="m3e")
N(d, "m3e", DEF, "Yani ‘kimseye güvenme’ yarım cümleymiş. (Gülümsüyor.) Devamı: bedelini bildikten sonra güven.", then="w0")

# --- Sahne 6: Dilek bezi
N(d, "w0", NAR, "Avlunun ucundaki dilek ağacında senin bezin hâlâ asılı; Hıdırellez’den kalma, solmuş.", scene=("6", "Dilek bezi"),
  route=[dict(cond=c_flag("flag_dilek_merhamet"), next="wm"), dict(cond=c_flag("flag_dilek_hikmet"), next="wh"),
         dict(cond=c_flag("flag_dilek_yigitlik"), next="wy"), dict(cond=c_flag("flag_dilek_kurnazlik"), next="wk"), dict(cond=None, next="wm")])
N(d, "wm", NAR, "Bezde ‘Kimsenin yükünü yalnız bırakmayan eller’ yazıyor. Altı kefilin avucu aynı gece aynı kâseye uzanmıştı.", then="w9")
N(d, "wh", NAR, "Bezde ‘Doğruyu yanlıştan ayıran bir göz’ yazıyor. Bu kış gözü açan şey, bedeli görünür kılmak oldu.", then="w9")
N(d, "wy", NAR, "Bezde ‘Kimseye boyun eğmeyen kollar’ yazıyor. Kollar bu kış kimseye boyun eğmedi; yalnız birbirine omuz verdi.", then="w9")
N(d, "wk", NAR, "Bezde ‘Hiçbir kapıda tıkanmayan bir akıl’ yazıyor. Yedinci kapı henüz tıkalı değil; ama açık da değil.", then="w9")
N(d, "w9", HAG, "Dilek ağaçta durur, evlat; yürüyen, dilediğin şeyin ardına düşendir. Bez rüzgârda kalsın.", then="y0")

# --- Sahne 7: Han ocağı: Defne–Murad, çay
N(d, "y0", NAR, "Defne ile Murad ocağın iki yanında oturuyor.", scene=("7", "Çay"),
  route=[dict(cond=c_flag("flag_defne_barisma"), next="y1a"), dict(cond=None, next="y1b")])
N(d, "y1a", DEF, "Çorbanı içtim, usta. Bu kez sır yok, tuz var. Zehra uyanınca ilk onu içecek.", then="y2")
N(d, "y1b", NAR, "Defne bir adım geride; kâseyi Murad’a uzatmıyor, ama geri de çevirmiyor. Murad kâseyi alıyor, bekliyor.", then="y2")
N(d, "y2", HAG, "Çay soğar…", then="y3")
N(d, "y3", MUR, "…söz soğumaz. Biliyorum, Hagop. Üç yıl bir bardak fazla doldurdun; bu kış ben dolduruyorum.", then="y4")
N(d, "y4", NAR, "Murad kendi bardağını Hagop’un bardağının yanına koyuyor. İkisi de aynı ocaktan, aynı sıcaklıkta.", then="y5")
N(d, "y5", NAR, "Hagop bir şey söylemek istiyor; sonra yalnızca çayı içiyor.",
  route=[dict(cond=c_flag("flag_son_d"), next="yD"), dict(cond=c_flag("flag_son_c2"), next="yC2"), dict(cond=c_flag("flag_son_c"), next="yC"),
         dict(cond=c_flag("flag_son_b"), next="yB"), dict(cond=c_flag("flag_son_a"), next="yA"), dict(cond=None, next="yA")])
N(d, "yA", HAG, "Altı kapı, altı kefil. Her yıl bir sofra; bu yılın ilki bu han, evlat.", then="o0")
N(d, "yB", HAG, "Rotasyon defterini ocağa asmayacağım, evlat. Ama kapıyı da kapatmayacağım; ikisi bir arada yaşar mı, göreceğiz.", then="o0")
N(d, "yC", HAG, "Yedi gün, evlat. Ocağın yanına yer ayırdım; battaniye kekikli. Uyursan çay beklemez ama bardak hep dolu kalır.", then="o0")
N(d, "yC2", HAG, "İki nöbetçi, iki kış, evlat. İlk bardak Murad’ın, ikincisi senin; çay sırayla soğur.", then="o0")
N(d, "yD", HAG, "Üç gün, evlat. Sorusuz. Bu han senden bedel istemez; yalnız kapıyı açık tutmayı.", then="o0")

# --- Sahne 8: Pusula (köken varyantı) ve Yedinci Kapı
N(d, "o0", NAR, "Gecenin sonunda pusulayı avucuna alıyorsun. Kapak ısınıyor; kapağa bakışın kim olduğunu ele veriyor.", scene=("8", "Pusula"),
  route=[dict(cond=c_origin("blacksmithApprentice"), next="o_d"), dict(cond=c_origin("youngCaravaneer"), next="o_k"),
         dict(cond=c_origin("travelingHerbalist"), next="o_s"), dict(cond=None, next="o_d")])
N(d, "o_d", NAR, "Çırağın gözüyle bakarsın: halkalar tavında, kapak sıcak; demir hiç bu kadar sabırlı kenetlenmemişti.", then="o_dm")
N(d, "o_dm", MUR, "Tav tuttu. Kapağı sen bastırdın; ben yalnız örsü tuttum.", then="p1")
N(d, "o_k", NAR, "Yolcunun gözüyle bakarsın: iğne bir yöne değil, uzun bir yola bakıyor; yolun sonu henüz haritada yok.", then="o_kh")
N(d, "o_kh", HAG, "Yol, ucu açık bir iptir, evlat; tutarsan seni götürür, bırakırsan sana kalır.", then="p1")
N(d, "o_s", NAR, "Otçunun burnuyla bakarsın: kapaktan kekik buharı, altında ilk kez taze bir ot kokusu yükseliyor.", then="o_sd")
N(d, "o_sd", DEF, "Yedinci Kapı’nın kokusu bu olmalı. Ben bir saksı ayırdım; ne çıkarsa çıksın, ilk dalı sana.", then="p1")
N(d, "p1", NAR, "Kapakta kekik buharıyla yazılı: ‘Kimseye güvenme — bedelini bilmeden.’ Bu gece cümle yarım okunmuyor: ‘…bildikten sonra güven.’", then="p2")
N(d, "p2", NAR, "İğne Sivas’ı bırakıyor; haritada olmayan bir yöne dönüyor. Yedinci yuvadaki kırmızı nokta, artık bir ucun değil, bir davetin işareti.", then="p3")
N(d, "p3", HAG, "Kapı açık, evlat. Gelen çay içer; giden, kapıyı açık bırakır. Üç gün sonra konuşuruz.",
  eff=[done("sp_63_uc_gun_epilog")])
