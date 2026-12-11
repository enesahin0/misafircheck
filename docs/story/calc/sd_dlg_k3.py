# -*- coding: utf-8 -*-
"""KISIM 3 · YAYLA GÖÇÜ (Karadeniz) — ana hikâye diyalogları P15–P21.
Samsun (sis, fener, borç), Yayla şifacısı Zeynep, Er Meydanı ve Hızır izi 2, Borç Kayıkları, Hayalet Kadırga,
Seyir Defteri (R3: peçeli ulak), Pruva Kutusu (Kapı III · Rıza) ve Karar D06 (Bekir’in defteri)."""
from sd_dlg_lib import *  # noqa: F401,F403

TEM = "npc_karadeniz_temel"
BEK = "npc_hacibekir"
ZEY = "npc_karadeniz_zeynep"
FER = "npc_ferhat"
KER = "npc_kerem"
MUR = "npc_murad"

# =====================================================================================================
# PERDE 15 — Samsun Limanı: Sis ve Söylenti (Temel’in lokantası; arma; Murad’ın emaneti; Bekir’in ‘hayır’ sözleşmesi)
# =====================================================================================================
d = new("dlg_sp15_samsun_sis", "sp15", TEM, "sp_15_samsun_sis", "Samsun Limanı: Sis ve Söylenti", "node_samsun", "n01",
        "Temel’in lokantasında hamsi ve söylenti; fenersiz kadırganın arması (yüzüğün silik izi) ve Murad’ın dümen göbeğindeki emaneti; "
        "Bekir’in kefaleti tersine çeviren ‘hayır’ sözleşmesi; kanca: ‘gecenin fenerini söndürürsen kadırga seni bulur’.")
N(d, "n01", NAR, "Samsun’a önce kokusuyla girersin: katran, tuz, kızaran hamsi. Sis rıhtımı yutmuş; yalnız bir lokantanın feneri seçiliyor.",
  eff=[cue("samsun_sis")], then="n02", scene=("1", "Temel’in lokantası"))
N(d, "n02", NAR, "Kapının üstünde dümen biçimli bir tabela sallanıyor. İçeriden kahkaha; tezgâhın ardında iri yarı biri hamsiyi havada çeviriyor.",
  then="n03")
N(d, "n03", TEM, "Hoş geldin uşağum! Sis seni de yutmadıysa içeri gir; hamsi sıcakken, sohbet soğumadan.", then="n04")
N(d, "n04", NAR, "Reis Temel tavayı bırakmadan sana yer gösterir. Duvarda küçük, ahşap bir dümen asılı; Temel konuşurken ona hiç bakmıyor.",
  then="n05")
N(d, "n05", TEM, "Uşağum, balık borç ödemez ama borcu olan balığa bakınca acıkır. Sen neye bakıp acıktın: hamsiye mi, söylentiye mi?",
  ch=[C("Söylentiye. Sisli limanda söylenti, balıktan çok kokar.", "n06a", tone="hikmet"),
      C("Hamsiye. Bu sis herkesi aç bırakmıştır.", "n06b", tone="merhamet"),
      C("Kadırgaya. Hamsi sonra.", "n06c", tone="yigitlik"),
      C("İkisine de; ama önce kimin kime borçlu olduğunu söyle.", "n06d", tone="kurnazlik")])
N(d, "n06a", TEM, "Söylenti dediğin balık gibidir: üç gün sonra kokar, ama herkes yine yer. Otur, ikisini de yersin.", then="n07")
N(d, "n06b", TEM, "Haklısın; üç gündür denize çıkan yok. Aç gelen konuk limanın misafiridir, uşağum. Ye, sonra anlatırım.",
  eff=[rel(TEM, 2)], then="n07")
N(d, "n06c", TEM, "Ha, kadırgayı biliyorsun demek. Acele eden sisi kovalar, uşağum; kadırga sisten hızlı değildir.", then="n07")
N(d, "n06d", TEM, "Ha! Bu limanda herkes herkese borçlu. Yalnız hamsi kimseye borçlu değil; o yüzden bu kadar güleç.", then="n07")
N(d, "n07", NAR, "Lokantada konuşmalar alçalır. Her masa bir kadırga anlatıyor: kürekçisiz olanı, kaptanı boğulmuş olanı, sandık taşıyanı.",
  then="n08")
N(d, "n08", TEM, "Üç gündür sis kalkmıyor. Ama gece, sisin en koyu yerinde, bir kadırga geçiyor: fenersiz, çansız, sessiz.", then="n09")
N(d, "n09", TEM, "Söylentinin yarısı balık hikâyesi; ben ayıklarım. Görmediğime inanmam; gördüğümü yeminle anlatırım.",
  ch=[C("Sen ne gördün? Baştan anlat.", "n10", tone="hikmet"),
      C("Korkmadın mı?", "n09b", tone="merhamet"),
      C("Yemin ucuz. Başka gören var mı?", "n09c", tone="kurnazlik")])
N(d, "n09b", TEM, "Korkmadım; sakinleştim. Korkunca sakinleşirim, uşağum; tayfa bunu bilir. Bilmeyen de benden öğrenir.", then="n10")
N(d, "n09c", TEM, "Tayfam gördü; hepsi yemin eder. Ucuz sanma: bu limanda yemin, borçtan pahalıdır.", then="n10")
N(d, "n10", NAR, "Temel sesini kısar. Parmağı masada ağır ağır daire çiziyor; bakışı bir an duvardaki küçük dümene kayıp dönüyor.",
  then="n11", scene=("2", "Kadırga hikâyesi: arma"))
N(d, "n11", TEM, "Bir gece sisin içinden kürek sesi geldi. Fener yok, çan yok; yalnız su yarılıyor. Sonra pruva bir an göründü.", then="n12")
N(d, "n12", TEM, "Boyası solmuş bir arma: bir sıra deve, hepsi aynı ipe bağlı. En öndeki devenin boynunda tek bir kandil. Tanıdım, uşağum.",
  then="n13")
N(d, "n13", TEM, "Çocukken limanda bu armayı katran fıçılarında görürdüm: Murad Usta’nın kervan armasıydı. Üç yıldır yoktur; arması denizde.",
  then="n14")
N(d, "n14", NAR, "Yüzüğü parmağından çıkarıp iç yüzünü ışığa tutarsın. Silik bir iz: bir sıra deve, en öndekinin boynunda tek bir nokta.",
  eff=[clue("clue_murad_arma")], then="n15")
N(d, "n15", NAR, "Yüzüğü Temel’e uzatırsın. Gülüş yüzünden siliniyor; tavayı ateşten çeker, ilk kez dümene uzun uzun bakar.", then="n16")
N(d, "n16", TEM, "Aynı. Bu yüzük, pruvadaki armanın küçüğü. Bu yüzük sende ne arıyor, uşağum?",
  ch=[C("Sivas’taki kazıdan çıktı. Sahibini arıyorum.", "n17a", tone="hikmet"),
      C("Murad’ın izini sürüyorum. Kadırga beni ona götürecek.", "n17b", tone="yigitlik"),
      C("Kimin olduğunu bilmiyorum. Sen söyle; bedelini ben öderim.", "n17c", tone="merhamet")])
N(d, "n17a", TEM, "Kazıdan mı? Toprak da bir şey hatırlıyor demek. Yüzüğün sahibi sorulur, uşağum; armanın sahibi bellidir.", then="n18")
N(d, "n17b", TEM, "Kadırga seni götürür, ama kaptan seni seçerse. Bulmak kolay, uşağum; seçilmek zor.", then="n18")
N(d, "n17c", TEM, "Bedel mi? Ha, şimdi konuşuyoruz. Bedel yok, uşağum; emanet bedelsizdir. Dur, sana bir şey vereceğim.",
  eff=[rel(TEM, 2)], then="n18")
N(d, "n18", NAR, "Temel duvara yürür, küçük dümenin göbeğini bir tur çevirir. Ahşabın içinden yağlı bezle sarılı bir kese çıkar.",
  eff=[cue("dumen_gobek")], then="n19")
N(d, "n19", TEM, "Murad Usta üç yıl önce dedi ki: ‘Armayı elinde taşıyan gelirse ver; sorma.’ Sorma kısmına uydum, uşağum.", then="n20")
N(d, "n20", TEM, "Dümene niye bakıp durduğumu merak ettiysen: vicdanım göbekte duruyor, uşağum. Bir akçe harcamadım.", then="n21")
N(d, "n21", TEM, "Bu limanda herkesin cebi borçla doludur, benimki de. Ama bu kese borç değil, emanet; emanet borçtan ağırdır.",
  ch=[C("Borcun var. Payını al; Murad affeder.", "n22a", tone="merhamet"),
      C("Üç yıl dokunmamak yürek ister. Sağ ol, Reis.", "n22b", tone="yigitlik"),
      C("Dümene bakınca vicdan kıpırdıyorsa, dümen iyi yönlendiriyor.", "n22c", tone="hikmet")])
N(d, "n22a", TEM, "Murad affeder, ben kendimi affetmem. Emanetin payı olmaz; ya tamamı gider ya hiç. Al, uşağum.",
  eff=[rel(TEM, 3), gold(150), cue("kese_aldin")], then="n23")
N(d, "n22b", TEM, "Yürek değil, inat; inadı da hayra yorarlar. Al bakalım; yüz elli akçe.",
  eff=[gold(150), cue("kese_aldin")], then="n23")
N(d, "n22c", TEM, "Ha, bu da dümene! Yönlendiren dümen değil, bakan göz. Yüz elli akçe: al, uşağum.",
  eff=[gold(150), cue("kese_aldin")], then="n23")
N(d, "n23", NAR, "Kese ağır. Bezde eski bir kekik kokusu var; üç yıl dümenin göbeğinde kalmış, solmamış.", then="n24")
N(d, "n24", NAR, "Kapı açılır, sis içeri girer; arkasından tespih sesi. Şık kaftanlı, babacan yüzlü yaşlı bir adam eşiği öper gibi eğilerek giriyor.",
  then="n25", scene=("3", "Bekir’in ‘hayır’ sözleşmesi"))
N(d, "n25", BEK, "Temel Reis, hayırlı akşamlar. Evladım, bu sofranın borcu da bende; yazdırmadım, hayır bu.", then="n26")
N(d, "n26", NAR, "Temel tavayı yavaşça bırakır; şakası gelmiyor. Gözü kapıyla dümen arasında gidip geliyor.", then="n27")
N(d, "n27", BEK, "Yeni misafirimiz demek. Ben Hacı Bekir. Bu limanda kayığı olmayana kayık, kefili olmayana kefil olurum. Hayır, evladım; yalnız hayır.",
  then="n28")
N(d, "n28", NAR, "Kaftanından ince bir sözleşme çıkarır. En üstte iki avuç içi damgası: kefaletin bildik mührü. Altında tek ad: Kefil, Hacı Bekir.",
  then="n29")
N(d, "n29", BEK, "Oku, evladım; imzalatmak için değil, hatırlatmak için. Hayırda acele olmaz. Yalnız son sayfa… o sonradan okunur.", then="n30")
N(d, "n30", NAR, "İlk iki sayfa elinde. Maddeler sade: kayık borca verilir, kefil Bekir’dir, ahit bozulursa bedeli borçludan alınır.",
  ch=[C("Kefaletin bedelini kefil öder. Burada borçlu ödüyor; bu kefalet değil.", "n31a", tone="hikmet"),
      C("İmzalamam. Kayığımı kendim bulurum.", "n31b", tone="yigitlik"),
      C("Bu kayıklar kimlerde? Hepsi memnun mu?", "n31c", tone="merhamet"),
      C("Sözleşmeyi alıp gece okuyayım.", "n31d", tone="kurnazlik")])
N(d, "n31a", BEK, "Evladım, hayırın da masrafı var. Bedeli ben bilirim; sizin bilmeniz gerekmez.", eff=[trait("hikmet", 2)], then="n32")
N(d, "n31b", BEK, "Zorla değil, evladım; hayır zorla olmaz. Kapım açık.", eff=[trait("yigitlik", 2)], then="n32")
N(d, "n31c", BEK, "Hepsi hayır görmüş. Balıkçı İsmail bile… zavallı hasta düştü; hayır onu da yalnız bırakmadı.",
  eff=[trait("merhamet", 2)], then="n32")
N(d, "n31d", BEK, "Elbette; hayır paylaştıkça büyür. Son sayfayı sabah ben okuturum, evladım.", eff=[trait("kurnazlik", 2)], then="n32")
N(d, "n32", NAR, "Bekir tespihin bir tanesini ilerletir, eğilir. Giderken kapıda durur; sis, kaftanının eteğinde oyalanıyor.", then="n33")
N(d, "n33", BEK, "Kapım açık, evladım. Ama kapının da kapısı vardır.", then="n34")
N(d, "n34", TEM, "Hayır zorla olmaz. Zorlayan da yok zaten; kimse ‘hayır’ diyemiyor, o kadar. Garip değil mi, uşağum?", then="n35")
N(d, "n35", NAR, "Pencereden rıhtımın başındaki ilan tahtası seçiliyor: kırk küsur kâğıt, hepsinin altında kırmızı bir çentik.", then="n36")
N(d, "n36", TEM, "Rıhtımın ucundaki çadıra uğra. Yayladan inen bir şifacı var, sis hummasına bakıyor. Kâğıtlara da onun gözü takılı.",
  eff=[unlock("node_amasya"), unlock("node_kavak"), unlock("node_ladik"), unlock("node_kastamonu_hani")], then="n37")
N(d, "n37", TEM, "Bir de şunu unutma: gecenin fenerini söndürürsen kadırga seni bulur, uşağum.", eff=[done("sp_15_samsun_sis")])

# =====================================================================================================
# PERDE 16 — Yayla Şifacısı (ikili: Zeynep; kemençe; mum kokusu; ilan tahtası)
# =====================================================================================================
d = new("dlg_sp16_yayla_sifacisi", "sp16", ZEY, "sp_16_yayla_sifasi", "Yayla Şifacısı", "node_samsun", "n01",
        "Sis humması çadırı (kekik, ıhlamur, ıslak bez); ateşsiz üç uyuyan; kemençe: ‘peçeli ulak’ sorusuna şarkıyla kaçamak, yay mumunun kokusu "
        "mektuplarla aynı; kalp 30: yarım yüz; ilan tahtası ve tersane çivisi; kanca: ‘Kâğıdı nerede buldun? — Yok, söyleme.’")
N(d, "n01", NAR, "Rıhtımın ucunda, sisin içinde bir çadır: önünde ateş, ateşin üstünde bakır bir kazan. Kazandan kekik ve yayla otu kokusu yükseliyor.",
  eff=[cue("cadir_kekik")], then="n02", scene=("1", "Sis humması çadırı"))
N(d, "n02", NAR, "Çadırın içinde altı hasır; altısında da ateşler içinde yatan balıkçılar. Peçeli bir kadın kâseden kâseye dolaşıyor, kemençe direğe yaslı.",
  then="n03")
N(d, "n03", TEM, "İşte uşağum, Yaylalı Zeynep. Yayladan indi; sis humması limana sofra kurdu, o da hastalara. Ben tayfaya bakayım.",
  eff=[cue("temel_gider")], then="n04")
N(d, "n04", ZEY, "Elin boşsa çadıra girme. Su getir, ateşi besle ya da çık. Kekik beklemez.",
  ch=[C("Su getiririm. Hasta başında beklemek bana yakışır.", "n05a", tone="merhamet"),
      C("Önce hastalara bakayım: humma mı bu, başka bir şey mi?", "n05b", tone="hikmet"),
      C("Karşılığında ne alırım? Kekik kolay bulunmaz.", "n05c", tone="kurnazlik"),
      C("Kazanı ben taşırım.", "n05d", tone="yigitlik")])
N(d, "n05a", ZEY, "Kova kapının önünde. Soğuk suyla ıslat, alna koy. Sıcak su yüzü yakar; yanan yüz bir daha ısınmaz.",
  eff=[rel(ZEY, 3)], then="n06")
N(d, "n05b", ZEY, "Humma ateşle gelir, ateşle gider. Gözün doğru yerde; şu üçüne bak, sonra konuşuruz.", eff=[rel(ZEY, 2)], then="n06")
N(d, "n05c", ZEY, "Kekiğin karşılığı olmaz. Karşılık isteyen kekikten anlamaz; yardım edeceksen et.", then="n06")
N(d, "n05d", ZEY, "Bez al. Yiğit, elini yakan değil, kazanı düşürmeyendir.", eff=[rel(ZEY, 2)], then="n06")
N(d, "n06", NAR, "Hastaları birlikte dolaşırsınız: alna ıslak bez, dile bir damla ıhlamur. Kemençe direkte, nemin ağırlığıyla hafifçe titreşiyor.",
  then="n07")
N(d, "n07", ZEY, "Humma ateşle gelir, ateşle gider. Şu üçünde ateş yok: soğuk, uykulu, uyandırılmıyor. Bu yıl limana bir şey daha geldi.",
  ch=[C("Ateşsiz hasta, ateşliden beterdir. Bunların avucuna baktın mı?", "n08a", tone="hikmet"),
      C("Onlar için ne yapabilirim?", "n08b", tone="merhamet")])
N(d, "n08a", ZEY, "Baktım. Yaşam çizgisinin üstünde süt rengi bir iz. Adını sen koyma; adı olan şey yayılır, derler.",
  eff=[trait("hikmet", 2)], then="n10")
N(d, "n08b", ZEY, "Isıt, bekle. Uyuyanı bazen yalnız bekleyen uyandırır. Bazen.", eff=[rel(ZEY, 2), trait("merhamet", 2)], then="n10")
N(d, "n10", NAR, "İş bitince Zeynep ateşin başına çöker, kemençeyi dizine yatırır. Yayın tüyüne parmağını sürer ve yayı tele koymadan önce durur.",
  then="n11", scene=("2", "Kemençe ve peçeli ulak"))
N(d, "n11", NAR, "Yay boyundaki mumdan tanıdık bir koku yükseliyor: kekik yeşili. Ferman tomarındaki, mektuplardaki koku.",
  eff=[clue("clue_kemence_mum")], then="n12")
N(d, "n12", ZEY, "Kemençe içimde çalıyor; dışarıdan duyulmasın diye mırıldanırım. Dinlersen dinle, sorarsan sorma.", then="n13")
N(d, "n13", NAR, "Yay telin üstünde yürür: kısa, yaylı bir ezgi. İkinci cümlede durur, üçüncüyü çalmaz. Kervancı Mehmet’in anlattığı şarkıya benziyor.",
  ch=[C("Mehmet’e mektup bırakan peçeli kadın da böyle bir şarkı mırıldanmış.", "n14a", tone="hikmet"),
      C("Güzel ezgi. Üçüncü cümleyi neden çalmadın?", "n14b", tone="merhamet"),
      C("Peçeli ulak kim? Yaylada herkes birini tanır.", "n14c", tone="kurnazlik")])
N(d, "n14a", ZEY, "Yaylada mırıldanan çok kadın var. Peçeli de çok. Söylemem.", then="n15")
N(d, "n14b", ZEY, "Üçüncü cümleyi yalnız dinleyen duyar; çalana ağır gelir. Söylemem.", eff=[rel(ZEY, 2)], then="n15")
N(d, "n14c", ZEY, "Söylemem. Soru yerinde sorulmuş; cevap bende, ve bende kalır.", then="n15")
N(d, "n15", NAR, "Zeynep ‘söylemem’ der; başka bir cümle kurmaz. Yayı yeniden teline koyar: ezgi bir soru gibi yükselir, cevaba varmadan düşer.",
  ch=[C("Söylemek zorunda değilsin. Ateş sıcak; bana yetiyor.", "n16a", tone="merhamet"),
      C("Peçe seni mi koruyor, sözünü mü?", "n16b", tone="hikmet"),
      C("Korktuğun biri varsa yanındayım.", "n16c", tone="yigitlik")])
N(d, "n16a", ZEY, "Ateş sıcak, evet. İnsana bunu söyleyen az; sıcaklığı olana söylenir.", eff=[rel(ZEY, 4)], then="n17")
N(d, "n16b", ZEY, "Yüzünü gösteren sözünü bozar derler. İkisini birden koruyan bir peçe yok; ben hangisini seçtiğimi söylemem.",
  eff=[rel(ZEY, 2)], then="n17")
N(d, "n16c", ZEY, "Korktuğum biri yok; korktuğum bir gün var. Yine de yanımda olacağını duydum; kemençe de duydu.",
  eff=[rel(ZEY, 3)], then="n17")
N(d, "n17", NAR, "Zeynep bir süre ateşe bakar; peçenin kenarını düzeltmek için elini kaldırır, sonra bırakır.",
  route=[dict(cond=c_rel(ZEY, 30), next="n18a"), dict(cond=None, next="n18b")])
N(d, "n18a", NAR, "Peçenin sol kenarını omzundan çözer: kaş, göz, yanağın yarısı. Öbür yarısı peçenin ardında. Bir yarım yüz.",
  eff=[startq("q_gonul_zeynep")], then="n18a2")
N(d, "n18a2", ZEY, "Yarısı sana, yarısı sözüme. Bugünlük bu kadar; gerisini sis kalkınca.", then="n20")
N(d, "n18b", NAR, "Zeynep peçenin kenarını düzeltir. ‘Başka bir akşam,’ der; yay, kemençeye döner.",
  eff=[pendq("q_gonul_zeynep")], then="n20")
N(d, "n20", NAR, "Sabaha karşı Zeynep seni rıhtımın başındaki ilan tahtasına götürür. Kırk küsur kâğıt; hepsinin altında kırmızı bir çentik: KEFİLSİZ.",
  then="n21", scene=("3", "İlan tahtası"))
N(d, "n21", ZEY, "Ankara’da da böyleymiş; yolda duydum. Aynı kâğıt, aynı çentik. Burada kefilsize kayık yok; kayığı olmayana ekmek yok.", then="n22")
N(d, "n22", ZEY, "Tahtaya yeni bir ilan çakmak istiyorum: ‘Tersane işçi arıyor.’ Çivi için beş parça demir cevheri lazım.",
  ch=[C("Cevheri bulurum. İlanı birlikte asarız.", "n23a", tone="merhamet", eff=[startq("sq_ilan_demir")]),
      C("Kırmızı çentikleri söküp atarım.", "n23b", tone="yigitlik", eff=[startq("sq_ilan_demir")]),
      C("Tersane gerçekten işçi alacak mı? Boş ilan kimseyi doyurmaz.", "n23c", tone="kurnazlik", eff=[startq("sq_ilan_demir")]),
      C("Şimdi değil; önce limanı tanıyayım.", "n23d", eff=[pendq("sq_ilan_demir")])])
N(d, "n23a", ZEY, "O zaman iki el, bir ilan. Cevher gelince çivi dövülür; çivi gelince ilan çakılır.", eff=[rel(ZEY, 2)], then="n24")
N(d, "n23b", ZEY, "Sökersen yenisi çakılır. Yerine bir şey koymak gerek; çivi de bunun için.", then="n24")
N(d, "n23c", ZEY, "Alacak; sözünü aldım. Söz yoksa çivi de yok; bunu da bilesin.", then="n24")
N(d, "n23d", ZEY, "Tahta yerinde, çentikler de. Hazır olunca gel.", then="n24")
N(d, "n24", ZEY, "Yaylalıların şifa payı bu: sis humması bu yıl bedava, bedelini yayla öder. Hastaya bakan eli boş göndermem.",
  eff=[gold(80), cue("sifa_payi")], then="n25")
N(d, "n25", NAR, "Keseyi uzatırken Zeynep’in gözü senin cebinden sarkan mektubun ucuna takılır. Eli havada kalır; peçenin ardında nefes kesilir.",
  then="n26")
N(d, "n26", ZEY, "O kâğıt. Mum kokuyor. Kâğıdı nerede buldun?",
  ch=[C("Kervancı Mehmet’in defterinin arasında; peçeli bir kadın—", "n27", tone="hikmet"),
      C("Söylersem ne olur?", "n27", tone="kurnazlik")])
N(d, "n27", ZEY, "Yok. Söyleme.", then="n28")
N(d, "n28", NAR, "Peçesinin kenarını düzeltir; kemençe tek bir notada durur. Sis, ilan tahtasındaki kırmızı çentikleri birer birer siler gibi.",
  eff=[done("sp_16_yayla_sifasi")])

# =====================================================================================================
# PERDE 17 — Yayla Göçü ve Er Meydanı (güreş / sofra / hakemlik; Kerem’in ‘tesadüfü’; Hızır izi 2)
# =====================================================================================================
d = new("dlg_sp17_yayla_gocu", "sp17", TEM, "sp_17_yayla_gocu", "Yayla Göçü ve Er Meydanı", "node_samsun", "n01",
        "Yayla göçü kefalet töreni gibi işler (herkes başkasının sürüsünü sayar); Er Meydanı: güreş / şenlik sofrası / hakemlik; Kerem ‘tesadüfen’ önde "
        "(ayrıntı çoğaltan yalan; fark edersen not düşer; Matteo söylentisi); gece ateşinde yeşil hırkalı yolcu (Hızır izi 2); kanca: ‘Yol bana kısa gelir.’")
N(d, "n01", NAR, "Sabah sis ilk kez yırtılıyor. Yayla alayı rıhtımdan yukarı kıvrılıyor: katırlarda kilim, omuzlarda çocuk, en önde zil sesi.",
  eff=[cue("yayla_alayi")], then="n02", scene=("1", "Yayla alayı ve Er Meydanı"))
N(d, "n02", TEM, "Yayla göçü, uşağum! Bir yıl aşağıda borç ederiz, bir yaz yukarıda unuturuz. Er Meydanı’nda yağlı güreş var; cazgır benim.",
  then="n03")
N(d, "n03", NAR, "Temel bağırmıyor, şaka yapıyor; meydan yine de susuyor. Alay tek bir sürü gibi yürüyor: herkes herkesin koyununu sayıyor.", then="n04")
N(d, "n04", TEM, "Göçün bir kuralı var: her aile bir başkasının sürüsünü sayar. Eksik çıkarsa sayan öder. Kefalet bu: başkasının bedelini bilerek saymak.",
  then="n05")
N(d, "n05", NAR, "Meydanda yağ kokusu, davul, hakem direği. Temel kürsüye çıkarken üç yol gösterir: güreşe çık, şenlik sofrasını kur ya da hakemliği al.",
  ch=[C("Güreşe çıkarım. (Bedel: omuz ağrısı; yenilirsen meydanın alayı)", "g1", tone="yigitlik"),
      C("Şenlik sofrasını kurarım. (Bedel: sahne senin olmaz)", "s1", tone="merhamet"),
      C("Hakemliği alırım. (Bedel: iki tarafın da gözü sende)", "h1", tone="kurnazlik")])
N(d, "g1", NAR, "Yağlı kispet, yağlı omuz. Karşına yaylalı bir çoban çıkar; kemerini sıkar, sana göz kırpar. Kalabalık nefesini tutuyor.", then="g2")
N(d, "g2", NAR, "Birinci tutuşta kayarsın, ikincide kavrarsın. Üçüncüde ikiniz de yağda kayıp yere düşersiniz; meydan soluksuz.", then="g3")
N(d, "g3", NAR, "Rakibin nefes nefese; hakem direkte bekliyor. Karar senin tutuşunda.",
  ch=[C("Üstüne çık; kazanmak da meydanın hakkı.", "g4a", tone="yigitlik", eff=[trait("yigitlik", 2)]),
      C("Önce rakibini kaldır; hakem beraberlik ilan etsin.", "g4b", tone="merhamet", eff=[trait("merhamet", 2)])])
N(d, "g4a", TEM, "Kazanan… sen, uşağum! Yağ sana yar oldu. Rakibin de düştüğü yerden alkış alır.", eff=[rel(TEM, 2)], then="n09")
N(d, "g4b", TEM, "Hak yenir, el kaldırılır: beraberlik! Bu meydanda kimse kazanmadan kazandı, uşağum.", eff=[rel(TEM, 3)], then="n09")
N(d, "s1", NAR, "Meydanın kıyısına uzun bir sofra bezi serersin. Her aile bir kâse getirir: yaylalılar süt, balıkçılar hamsi, kefilsizler boş ellerini.",
  then="s2")
N(d, "s2", TEM, "Sofranın ortası kefilsizin olsun, uşağum; kıyısı bizim. Böyle oturan aile birbirinin sürüsünü değil, birbirini sayar.", then="s3")
N(d, "s3", NAR, "İlk kâseyi kefilsiz bir ana uzatır: içinde bir tutam kuru kekik. Meydanın uğultusu bir an alçalır.",
  eff=[trait("merhamet", 2), rel(TEM, 3)], then="n09")
N(d, "h1", NAR, "Direğin altında iki güreşçi yerde yatıyor; kim kimin üstünde belli değil. Bahisçiler bağırışıyor, ortada bir kese akçe.", then="h2")
N(d, "h2", NAR, "‘Beraberlik!’ dersin; sesin direkte yankılanır. Bahis akçesi hayır kutusuna akar. Kimse kaybetmedi; yalnız bahisçiler.",
  eff=[trait("kurnazlik", 2)], then="h3")
N(d, "h3", TEM, "Hakem dediğin, kurala bakıp kuralın sahibini görendir. Yağ kayıyor, uşağum; sen kaymadın.", then="n09")
N(d, "n09", TEM, "Er Meydanı payı bu: güreşin, sofranın, hakemin hakkı aynı kutuda. Al, uşağum; yaylada kimse eli boş inmez.",
  eff=[gold(80), cue("meydan_payi")], then="n10")
N(d, "n10", NAR, "Kalabalığın kıyısında, defterini dizine yaslamış tanıdık bir yüz: Kerem.", scene=("2", "Kerem’in ‘tesadüfü’"),
  route=[dict(cond=c_flag("flag_kerem_yoldas"), next="n10a"), dict(cond=None, next="n10b")])
N(d, "n10a", NAR, "Bozkır Geçidi’nden sonra ‘kâğıt almam lazım’ deyip ayrılmıştı. Sen sisi yararak geldin; o, meydanın bir parçası olmuş.", then="n11")
N(d, "n10b", NAR, "Seni son Hıdırellez’de görmüştün. Şimdi burada oturuyor; sanki meydan onun yolunun bir durağı.", then="n11")
N(d, "n11", KER, "Gezgin! Meydanın en güzel yeri yağın kokusu; yazılmaz, hatırlanır. Yazılacak olanı da getirdim: bir söylenti.", then="n12")
N(d, "n12", KER, "Yol notu: söylenti bedavadır, doğrulaması pahalı. Venedikli bir haritacı varmış; hâlâ borcunu ödüyormuş. Kime, nasıl, bilinmez.",
  then="n13")
N(d, "n13", NAR, "Kerem’in orada olması tesadüf olabilir. Ama Ankara’da kapının önündeydi, Haymana’da han avlusunda; şimdi burada.",
  ch=[C("Nasıl hep önce varıyorsun? Yol senden kaçıyor mu?", "n14a", tone="hikmet"),
      C("Yorgun görünüyorsun. Ailenden haber var mı?", "n14b", tone="merhamet"),
      C("Samsun’a özel bir işin mi vardı? Ben de bakarım.", "n14c", tone="kurnazlik"),
      C("Seni izlemiyorum, Kerem. Sen mi beni izliyorsun?", "n14d", tone="yigitlik")])
N(d, "n14a", KER, "Yol bana ayak uydurur, gezgin. Kız kardeşim hasta; ilaç otu için uğradım. Saat tam altıydı — hayır, altıyı çeyrek geçiyordu.",
  then="n15")
N(d, "n14b", KER, "Kız kardeşim hasta, gezgin; ilacı için buradayım. Saat tam altıydı — hayır, altıyı çeyrek geçiyordu; mavi şişe, yeşil mantar.",
  eff=[rel(KER, 3)], then="n15")
N(d, "n14c", KER, "İş değil, ilaç: kız kardeşim hasta. Bir tüccar, mavi kapılı bir dükkân, saat tam altı — hayır, altıyı çeyrek geçiyordu.", then="n15")
N(d, "n14d", KER, "İzlemek başka meslek, gezgin; ben yazarım. Kız kardeşim hasta, ilaç için buradayım. Saat tam altı — hayır, altıyı çeyrek geçiyordu.",
  then="n15")
N(d, "n15", NAR, "Saat iki kez değişti; şişe, mantar, sabahın rengi eklendi. Doğru söyleyen birine fazla düzgün.",
  ch=[C("Deftere bir not düş: ‘Kerem hep bir adım önde.’", "n16a", tone="hikmet"),
      C("Notu düşme. Yorgun birine hesap sorulmaz.", "n16b", tone="merhamet")])
N(d, "n16a", NAR, "Defterine yazarsın: Ankara’da kapıda, Haymana’da han avlusunda, Samsun’da meydanda. Hep bir adım önde.",
  eff=[clue("clue_kerem_hep_once"), trait("hikmet", 2)], then="n20")
N(d, "n16b", NAR, "Kerem’e yorgun bir gülümseme uzatırsın; o da karşılık verir. Gülümsemesi tam yerine oturmuyor, ama yerinde duruyor.",
  eff=[rel(KER, 3)], then="n20")
N(d, "n20", NAR, "Gece Er Meydanı’nda ateş yakılır; her aile bir tepsi yayla böreği getirir. Sıra uzun; herkes tabağını elinde tutuyor.",
  then="n21", scene=("3", "Gece ateşi"))
N(d, "n21", NAR, "Kemençecilerin arasında peçeli bir kadın horon çalıyor. Yanından geçerken yavaşlarsın; Zeynep yayı kaldırmadan söyler.", then="n22")
N(d, "n22", ZEY, "Kalabalıktan yüz çevirmem; yüzümü göstermem. İkisi ayrı şey. Kemençe de böyledir: herkese çalar, kimseye bakmaz.", then="n23")
N(d, "n23", NAR, "Sıranın dışında, ateşin ışığının bittiği yerde yeşil hırkalı bir yolcu duruyor. Sıraya girmiyor; kimseye bakmıyor; bekliyor.",
  then="n24")
N(d, "n24", TEM, "Sıraya girmeyen börek yemez, uşağum; kural kural. Ama şu yolcuya bak: kural da bir yere kadar.", then="n25")
_c25m = C("Tabağımı ona götürürüm. (Bedel: sıraya yeniden girerim)", "h_m", tone="merhamet")
_c25y = C("Sıranın başına geçip onun için tabak isterim. (Bedel: homurtu)", "h_y", tone="yigitlik")
_c25k = C("Sıra herkese; yerimi korurum.", "h_k", tone="kurnazlik")
N(d, "n25", NAR, "Tabağın sıcak. Yolcunun hırkasının yeşili, ateşin ışığında hiç sararmıyor.",
  ch=[_c25m, _c25y, C("Yolcuya dikkatle bak.", "h_h", tone="hikmet"), _c25k])
N(d, "h_h", NAR, "Yolcu bir kez bile başını kaldırmıyor; ama ateşin sıcağı sanki ona doğru eğiliyor. Temel de aynı yöne bakıyor, sesi çıkmıyor.",
  then="n25b")
N(d, "n25b", NAR, "Sıra ilerliyor. Yolcu aynı yerde, aynı sessizlikte bekliyor.", ch=[_c25m, _c25y, _c25k])
N(d, "h_m", NAR, "Tabağı uzatırsın; yolcu başını kaldırmaz, ama börek ellerinden kaybolur. Sıraya yeniden girerken omzunun üstünden bakarsın: yolcu yok.",
  eff=[flag("flag_hizir_2"), trait("merhamet", 4), cue("hizir_iz")], then="n30")
N(d, "h_y", NAR, "Sıranın başına geçersin; homurtu yükselir. ‘Konuk önce,’ dersin, sesini yükseltmeden. Sıra susar; tabak elinde yolcuya yürürsün.",
  then="h_y2")
N(d, "h_y2", NAR, "Tabağı bırakırsın; yolcu başını kaldırmaz, ama börek ellerinden kaybolur. Döndüğünde yolcu yok.",
  eff=[flag("flag_hizir_2"), trait("yigitlik", 4), cue("hizir_iz")], then="n30")
N(d, "h_k", NAR, "Yerini korursun. Yolcu bir süre bekler; sonra sisin içine karışır. Çimde iz yok. Böreğin tadı ağzında eksik kalır.", then="n31")
N(d, "n30", NAR, "Çiğli çimde tek bir sıra ayak izi; her izin içinde bir tutam taze ot. Temel, dümene bakar gibi gökyüzüne bakıyor.", then="n31")
N(d, "n31", NAR, "Ateş kısılırken Kerem yanına oturur; defteri dizinde, kalemi kulağında.", then="n32")
N(d, "n32", KER, "Sabah yola çıkıyorsun, değil mi? Ben de. Ama senden önce varırım; şimdiden söyleyeyim.",
  ch=[C("Nasıl yapıyorsun bunu?", "n33", tone="hikmet"),
      C("Yarış mı bu?", "n33", tone="yigitlik"),
      C("Kız kardeşin için acele ediyorsundur.", "n33", tone="merhamet")])
N(d, "n33", KER, "Yol bana kısa gelir, bilirsin.", then="n34")
N(d, "n34", NAR, "Defterini kapatır. Ateşin yanında iki şey kalır: açık bir söylenti ve kapanmayan bir soru.", eff=[done("sp_17_yayla_gocu")])

# =====================================================================================================
# PERDE 18 — Borç Kayıkları (İsmail’in kulübesi; Bekir ↔ Temel [tanık]; defteri alma planı)
# =====================================================================================================
DUR = "npc_sivas_dursun"
DEF = "npc_defne"
d = new("dlg_sp18_borc_kayiklari", "sp18", TEM, "sp_18_borc_kayiklari", "Borç Kayıkları", "node_samsun", "n01",
        "İsmail’in kulübesi (Cemil’in feneri, uyuyan baba, ak damga); tanık sahnesi: Bekir ‘yatak bedeli’ maddesini açar, Temel Ahi’yi anar, geri adım atar "
        "(tek müdahale); defteri alma planı: zorla / hile / rıza; Defne’nin notu ve Dursun’un düğün davetiyesi; kanca: Cemil’in feneri.")
N(d, "n01", NAR, "Sabah sis ilk kez kalkmış; rıhtımda tayfa ilk avı boşaltıyor. Temel koşar adım gelir, elinde ağır bir kese.", then="n02",
  scene=("1", "İsmail’in kulübesi"))
N(d, "n02", TEM, "Sis yırtılalı beri tayfa denizde. İlk hamsi seninle ortak, uşağum: yüz akçe. Şimdi benimle gel; birini göstermem lazım.",
  eff=[gold(100), cue("hamsi_payi")], then="n03")
N(d, "n03", NAR, "Rıhtımın ardında bir kulübe. Kapıda bir fener yanıyor; gün ortası, ışığa gerek yok. Yine de yanıyor.", then="n04")
N(d, "n04", NAR, "İçeride ocak sönük. Hasırın üstünde derin bir uykuda adam; yanında on yaşlarında bir çocuk, fitili bıçak ucuyla düzeltiyor.", then="n05")
N(d, "n05", TEM, "Balıkçı İsmail. Üç haftadır uyuyor, uşağum; ateşi yok, yarası yok. Karısı da yok. Bir tek oğlu var: Cemil.", then="n06")
N(d, "n06", NAR, "Cemil başını kaldırmaz. Fitil düzelir, alev dikleşir; çocuk ocağı değil, ışığı koruyor.", then="n07")
N(d, "n07", NAR, "İsmail’in açık avucuna bakarsın: yaşam çizgisinin üstünde süt rengi bir iz. Ak damga.",
  ch=[C("Fenere ne kadar yağ kaldı?", "n08a", tone="merhamet"),
      C("Baban ne zaman uyudu?", "n08b", tone="hikmet"),
      C("Babana ne olduğunu söyle. Bulurum.", "n08c", tone="yigitlik")])
N(d, "n08a", NAR, "‘Üç gece,’ der çocuk, gözünü fenerden ayırmadan. Başka bir şey eklemiyor.", then="n09")
N(d, "n08b", NAR, "‘Bekir Ağa’nın kâğıdına avucunu bastığı akşamın üçüncü günü,’ der çocuk. Sayıyor; her günü sayıyor.", then="n09")
N(d, "n08c", NAR, "Çocuk omuz silker, fenerin camını bir bezle siler. ‘Bulunacak kimse yok’ der gibi; yalnız bekleyen bir ev var.", then="n09")
N(d, "n09", TEM, "Fener yağı çam reçinesinden olur; beş odun yeter. Cemil’in feneri üç gece idare eder, uşağum; sonrası kimsenin değil.",
  ch=[C("Beş çam odunu getiririm.", "n10a", tone="merhamet", eff=[startq("q_uyku_samsun")]),
      C("Önce sözleşmeyi göreyim; yağdan önce kâğıt.", "n10b", tone="kurnazlik", eff=[pendq("q_uyku_samsun")])])
N(d, "n10a", TEM, "Eyvallah, uşağum. Cemil’e söylemem; söylersem ‘borç’ sanır, o da bir şey ödemek ister.", eff=[rel(TEM, 3)], then="n11")
N(d, "n10b", TEM, "Haklısın; ışığı yakan kâğıdı okumaz, kâğıdı okuyan ışığı unutur. İkisini birden yapman gerek.", then="n11")
N(d, "n11", NAR, "Kapı vurulmadan açılır. Hacı Bekir ‘hayır ziyareti’ne gelmiş: tespih elinde, kaftanının altında kalın bir defter.",
  then="n12", scene=("2", "Bekir’in sözleşmesi: yatak bedeli"))
N(d, "n12", BEK, "İsmail’in hâlini duyunca yüreğim dayanmadı, evladım. Hayır, hayır… Yalnız bir kayıt: yatak bedeli.", then="n13")
N(d, "n13", NAR, "Temel dikleşir. Bu kez bakışı dümene gitmiyor; doğrudan Bekir’de.", then="n14")
N(d, "n14", TEM, "Yatak bedeli ne, Ağa? Sözleşmede böyle bir madde okumadım.", then="n15")
N(d, "n15", BEK, "Son sayfada, evladım. Kimse son sayfayı okumaz; ben de hatırlatmazdım, hayır bozulur diye.", then="n16")
N(d, "n16", BEK, "Madde sade: borçlu uykuya yatarsa yatak bedeli borca eklenir. Günlüğü bir akçe; ödenmezse kayık alacağa geçer.",
  eff=[clue("clue_yatak_bedeli_ismail")], then="n17")
N(d, "n17", NAR, "Kapıda Cemil fener gibi dikilmiş. Bekir’in sesi alçalıyor; tespih bir tane ilerliyor.", then="n18")
N(d, "n18", TEM, "Bu madde hayır değil, Ağa. İsmail uyumak için imza atmadı. Bunu Ahi mahkemesine götürürüm.", then="n19")
N(d, "n19", NAR, "Tespih durur. Babacan yüzün altından bir an başka bir yüz görünür: hesap yapan bir yüz.",
  eff=[clue("clue_bekir_panik")], then="n20")
N(d, "n20", BEK, "Ahi mahkemesi… Evladım, hayır mahkemelik olmaz. Babam borç yüzünden çıplak kaldı; kimse çıplak kalmasın diye yaparım bunu.",
  then="n21")
N(d, "n21", NAR, "Temel ilk kez dümen yerine yere bakıyor. Elleri masanın kenarında beyazlaşmış; yutkunur.", then="n22")
N(d, "n22", TEM, "Şaka yaptım, Ağa. Ahi’ye gitmem. İsmail’in bedelini benim hesabıma yaz.", then="n23")
N(d, "n23", NAR, "Temel’in söylediği bu değil, söyleyebildiği. Tek bir söz edebilirsin ya da yalnız tanık kalırsın.",
  ch=[C("Temel Reis, ‘hayır’ de. Ahi’ye gideriz; yanındayım. (Bedel: Bekir seni hatırlar)", "n24a", tone="yigitlik"),
      C("Yarısı benim hesabıma. (Bedel: adın deftere yazılır)", "n24b", tone="merhamet"),
      C("Madde kimin onayıyla yürüyor? Son sayfaya bakalım.", "n24c", tone="hikmet"),
      C("Bedeli yarına bırakalım; imzadan önce metni okurum.", "n24d", tone="kurnazlik"),
      C("Tanık kal. Bu sahnede konuşma.", "n24e")])
N(d, "n24a", TEM, "Ha… şimdi… şimdi değil, uşağum. Tayfa var, borç var. Sen yanımdasın, bunu bilmek bile bir şey.",
  eff=[rel(TEM, 3), trait("yigitlik", 2)], then="n25a")
N(d, "n25a", BEK, "Cesur çocuk. Cesaret de bir hayırdır, evladım; ama hayır zorla olmaz.", then="n30")
N(d, "n24b", BEK, "Hayırseverin adı da deftere yazılır, evladım. Üç kişiye yük olmaz; yazarım, yazarım.",
  eff=[rel(TEM, 4), trait("merhamet", 2)], then="n30")
N(d, "n24c", NAR, "Bekir isteksizce son sayfayı açar. Alt köşede, sola yatık, ölçülü bir paraf: Sivas’ta Mahmut’un tebliğinin altındakiyle aynı el.",
  eff=[trait("hikmet", 2)], then="n25c")
N(d, "n25c", BEK, "Başkâtiplik onaylar, evladım; herkes onaylanır. Kâğıtta sorulacak şey yoktur, yazılacak şey vardır.", then="n30")
N(d, "n24d", BEK, "Elbette, evladım. Ama hayır yarına kalmaz; İsmail’in yatağı yarın da soğuk olacak.", eff=[trait("kurnazlik", 2)], then="n25d")
N(d, "n25d", TEM, "Yarın başkasının hayrı olur, uşağum. Bugün benimki. Yaz, Ağa.", then="n30")
N(d, "n24e", NAR, "Tanık kalırsın. Bekir defteri açar; kalem kâğıtta gezerken odadaki tek ses o.", then="n30")
N(d, "n30", NAR, "Bekir Temel’in adının altına bir satır ekler. Giderken tespihi bir tane ilerletir: ‘Hayırlı olsun.’ Kapı kapanır; fener hâlâ yanıyor.",
  then="n31")
N(d, "n31", TEM, "Hayır demeyi unuttum, uşağum. Babam unuttu, ben ondan öğrendim. Dilim ‘evet’e doğru kayıyor; kürek gibi, kendiliğinden.",
  eff=[pendq("q_kefalet_samsun")], then="n32")
N(d, "n32", NAR, "Gece Temel’in lokantasında üçünüz kalırsınız. Zeynep kemençeyi bir kenara bırakmış; Temel dümene bakmıyor, kâseye bakıyor.",
  then="n33", scene=("3", "Defteri alma planı"))
N(d, "n33", ZEY, "Defter Bekir’in ambarında, kefalet damgalı bir sandıkta duruyor. İçinde yalnız İsmail yok; Samsun’un yarısı var.", then="n34")
N(d, "n34", ZEY, "Üç yol görüyorum; üçü de bir bedel ister. Birincisi zorla: tayfa kapıyı tutar, ben sandığı açarım.", then="n35")
N(d, "n35", ZEY, "İkincisi hile: kemençe kutusunun çift dibi var; defteri sahtesiyle değiştiririm. Üçüncüsü rıza: Bekir tanık önünde kendi defterini okusun.",
  then="n36")
N(d, "n36", ZEY, "Bekir önümüzdeki hafta Bafra Hanı’nda ‘hayır töreni’ yapacak; defter yanında olur. Üç yoldan biri orada işler.",
  ch=[C("Zorla. Kapıyı tutarız. (Bedel: tayfa kanunsuz kalır)", "n37a", tone="yigitlik"),
      C("Hile. Kemençe kutusu iş görür. (Bedel: güven kırılır)", "n37b", tone="kurnazlik"),
      C("Rıza. Bekir kendi ağzıyla okusun. (Bedel: zaman)", "n37c", tone="hikmet")])
N(d, "n37a", TEM, "Tayfanın yarısı Bekir’e borçlu, uşağum. Kapıyı tutarlar ama elleri titrer. Yine de en hızlısı bu; hızlı yol da yoldur.",
  eff=[trait("yigitlik", 2)], then="n38")
N(d, "n37b", ZEY, "Bir kâğıdı yirmi yıl taşıdım; çift dip bana yabancı değil. Ama sahte, gerçeğin yerine geçerse Bekir gerçeğini arar.",
  eff=[trait("kurnazlik", 2)], then="n38")
N(d, "n37c", TEM, "Ağa’yı rıza ile konuşturmak, kayığı elle çekmek gibi: yavaş, ama kürek senin. Böylesine kimse ‘zorladın’ diyemez.",
  eff=[trait("hikmet", 2)], then="n38")
N(d, "n38", ZEY, "Hangisini seçersek seçelim, Bafra’da görüşürüz. Bir şey daha: yolda iki şey bıraktılar bana; ikisi de senin.", then="n39")
N(d, "n39", NAR, "Zeynep önce kekik yeşili küçük bir kâğıt uzatır; tonik şişesinin mantarına sarılıymış.", then="n40")
N(d, "n40", DEF, "Sedef iyi. Sen? — D.", style="letter", then="n41")
N(d, "n41", NAR, "Notta ne Murad’ın adı var ne Göreme’nin. Defne söylediklerinin yanında söylemediklerini de yazıyor.", then="n42")
N(d, "n42", NAR, "İkincisi Sivas’tan, ocak küllüyle kirlenmiş bir zarf. Parmaklarında kül kalır; kâğıdın kenarı örs kokuyor.", then="n43")
N(d, "n43", DUR, "Çırak. Düğün ocakla aynı aya düştü; ocak yüzünden erteledim. Gelmezsen anlarım; gelirsen örs hazır. Tak.",
  style="letter", then="n44")
N(d, "n44", NAR, "Lokantadan çıkarken rıhtımın ucunda küçük bir ışık seçersin: Cemil, babasının fenerini ucundan ucuna taşıyor; sisin içinde tek sıcak nokta.",
  then="n45", scene=("4", "Cemil’in feneri"))
N(d, "n45", NAR, "Çocuk seni görünce durmaz; fenerin camını bir kez daha siler. ‘Babam uyandığında feneri yanık görsün.’",
  eff=[done("sp_18_borc_kayiklari")])

# =====================================================================================================
# PERDE 19 — Sisteki Hayalet Kadırga (sınav: savaş / barış; fener kodu köken varyantı)
# =====================================================================================================
d = new("dlg_sp19_hayalet_kadirga", "sp19", FER, "sp_19_hayalet_kadirga", "Sisteki Hayalet Kadırga", "node_samsun", "n01",
        "Üç feneri söndürüp kadırgayı beklerler; pruvada Murad’ın kervan arması; seçim: kılıç (dövüş) ya da fener kodu (köken varyantı: örs ritmi / kervan çanı / kekik) ve açık eller (barış); "
        "mürettebat eski kervancılar ve kefilsizler; Ferhat’ın kancası: seyir defteri yalnız sana.")
N(d, "n01", NAR, "Gece. Temel’in kayığı rıhtımdan açılmış; üç feneri de söndürülmüş. Sis o kadar koyu ki küreği suda değil, havada çekiyorsun sanırsın.",
  eff=[cue("fener_sondu")], then="n02", scene=("1", "Sis, fenersiz gölge, kürek sesi"))
N(d, "n02", TEM, "Ha, şimdi konuşuyoruz. Daha önce dinliyordum. Fener yok, ses yok; uşağum, bu gece nefes bile borçtur.", then="n03")
N(d, "n03", NAR, "Zeynep kıçta, kemençe kılıfını kucağına almış; peçesinin kenarı sisle ıslak. Parmakları kılıfın kenarında bir ezgiyi sayıyor.",
  then="n04")
N(d, "n04", NAR, "Önce kürek sesi: yavaş, düzenli, dinleyen. Sonra su yarılır. Sisin içinden kara bir gölge yükselir: ışıksız bir kadırga.", then="n05")
N(d, "n05", NAR, "Pruvada solmuş boya: bir sıra deve, hepsi aynı ipe bağlı; en öndekinin boynunda tek bir kandil. Kandil yanmıyor.", then="n05b")
N(d, "n05b", ZEY, "Otuzdan fazla kürek. Bunlar tekne değil, tayfa; sessizlikleri yılların işi. Hafif nefes al, ama dik dur.", then="n06")
N(d, "n06", TEM, "Korkma, sakinleş. Ben ikisini de aynı anda yaparım, uşağum.", then="n07")
N(d, "n07", FER, "Dur. Fenersiz gelen, fener bilir. Ad söyle. Bir fener: dur.", then="n08")
N(d, "n08", NAR, "Güvertede gölgeler: otuz kadar kişi, ellerinde ne olduğu seçilmeyen şeyler. Ferhat pruvada, tek başına, kıpırdamıyor.", then="n09")
_c09y = C("Kılıcı çek: ‘Biz sizi bulduk.’ (Bedel: dövüş; Ferhat’ın güveni gecikir)", "f1", tone="yigitlik")
_c09h = C("Fener kodunu çal: Murad’ın öğrettiği.", "n20", tone="hikmet", eff=[trait("hikmet", 2)])
_c09m = C("Silahları indir, elleri aç. (Bedel: ilk hamleyi onlara bırakırsın)", "m1", tone="merhamet", eff=[trait("merhamet", 2)])
N(d, "n09", ZEY, "Çabuk karar ver. Kürekler beklemez.",
  ch=[_c09y, _c09h, _c09m, C("Önce Temel konuşsun; ben arkada kalırım. (Bedel: Temel’in sırtına yük)", "k1", tone="kurnazlik")])
N(d, "k1", TEM, "Ha, ben mi? Tamam. Efendiler, biz hamsi tüccarıyız; bu sis de bizim malımız, kimseye satmıyoruz.", then="k2")
N(d, "k2", FER, "Fenersiz gelen şaka yapmaz. Ad söyle ya da kod. Bir fener dur der, iki fener tamam, üç fener tehlike.", then="k3")
N(d, "k3", NAR, "Temel dümene bakar gibi gökyüzüne bakıyor. Şaka tutmadı; ışığı açman gerek.", ch=[_c09y, _c09h, _c09m])
N(d, "f1", NAR, "Kılıcı çekersin; kayık sallanır. Sisin içinde kürekler kalkar, çelik çelikle buluşur.",
  eff=[flag("flag_kadirga_dovus"), cue("kadirga_savas")], then="f2")
N(d, "f2", NAR, "Kısa, adaletsiz bir çarpışma: kimse kimseyi seçemiyor, herkes sisle dövüşüyor. Düşen bir fenerin ışığında yüzüğün iç yüzü parlar.",
  then="f2b")
N(d, "f2b", NAR, "Tayfadan biri omzundan yaralanıp düşer. Zeynep kemençeyi bırakıp sargı bezine uzanır; elleri ilk kez peçeden hızlı.", then="f2c")
N(d, "f2c", TEM, "Ha, kavga ettik. Kimse kazanmadı, uşağum; sis kazandı.", then="f3")
N(d, "f3", FER, "Dur! Üç fener: tehlike. O iz… pruvadaki arma. Kılıcın iyi; elin, kervanın eli. Bu gece yeter.", eff=[trait("yigitlik", 2)], then="n30")
N(d, "m1", NAR, "Silahını kayığın dibine bırakırsın, ellerini açarsın. Temel küreği kaldırır; sular bir an durulur.", then="m2")
N(d, "m2", FER, "Elleri boş olan çok; adı olan az. Ad söylemem istemem. Kod. Bir fener: bekle.", then="n20")
N(d, "n20", NAR, "Kapaklı fenerin kapağını tutarsın. Murad’ın sana öğrettiği kod ışıkla söylenir: kaç kez, ne kadar uzun açacağın belli.",
  scene=("2", "Fener kodu: köken"),
  route=[dict(cond=c_origin("blacksmithApprentice"), next="o_d"), dict(cond=c_origin("youngCaravaneer"), next="o_k"),
         dict(cond=c_origin("travelingHerbalist"), next="o_s"), dict(cond=None, next="o_d")])
N(d, "o_d", NAR, "Örs ritmi: üç vuruş, bir bekleyiş. Kapağı üç kez açıp kapatır, dördüncüde karanlık bırakırsın. Murad’ın ocak başında öğrettiği ritim.",
  then="n21")
N(d, "o_k", NAR, "Kervan çanı: uzun, kısa, uzun. Kapağı yarım nefes açar, bir an kapatır, yeniden açarsın. Murad’ın seni yolda yetiştirdiği düzen.",
  then="n21")
N(d, "o_s", NAR, "Bir tutam kuru kekiği fenere atarsın; ışık yeşile döner, koku sisin içinden ışıktan önce varır. Murad’ın seni ot kokusuyla yetiştirdiği dil.",
  then="n21")
N(d, "n21", FER, "Kod… Kâğıtta yok; kulakta, gözde, burunda var. Bunu Murad’dan başkası öğretmez. İki fener: tamam.",
  eff=[flag("flag_kadirga_baris"), cue("fener_kodu")], then="n22")
N(d, "n22", NAR, "Kadırgada iki fener birden yanar; kürekler yatar. Sisin içinden sana doğru bir halat atılır.", then="n22b")
N(d, "n22b", TEM, "Ha, iki fener. Sonunda biri ‘tamam’ dedi. Bu gece nefes alabiliriz, uşağum.", then="n30")
N(d, "n30", NAR, "Güvertede otuz kadar yüz: eski kervancılar, hanı elinden alınmış hancılar, kefilsiz bir ebe. Hepsi fenersiz, hepsi sisin dilini bilir.",
  scene=("3", "Mürettebat"), then="n30b")
N(d, "n30b", NAR, "Yaşlı bir kürekçi yüzüğünü görünce şapkasını çıkarır; tek söz etmeden küreğine döner.", then="n31")
N(d, "n31", FER, "Murad’ın ağıdır bu kadırga; Heyet’in değil. Sandık taşırım, mektup taşırım, insan taşırım. Fenersiz, ama sahipsiz değil.", then="n32")
N(d, "n32", FER, "Pruvadaki arma Murad Usta’nın kervanından kalma. Boyayı sökmedim: tanıyan tanır. Üç yıldır tek kandil sönük.", then="n32h")
N(d, "n32h", FER, "Sor. Kısa sor; sis uzun soruya kızar.",
  ch=[C("Neden fenersiz geçiyorsunuz?", "h1", tone="hikmet", once=True),
      C("Bu insanlar kim? Hepsi senin tayfan mı?", "h2", tone="merhamet", once=True),
      C("Murad’ı en son ne zaman gördünüz?", "h3", tone="kurnazlik", once=True),
      C("Yeter. Temel bekliyor.", "n33")])
N(d, "h1", FER, "Fener ışık verir; ışık avcıyı çağırır. Heyet’in gözü fener sayar. Biz sis sayarız. Bir fener.", then="n32h")
N(d, "h2", FER, "Hancıdır, kervancıdır; kefili çekilmiş, hanı elinden alınmış insanlar. Murad hepsini bir ağa bağladı. Bir fener.", then="n32h")
N(d, "h3", FER, "Üç yıl önce, bu güvertede. Sandıkları yükledi, ‘fener yakmayın’ dedi. Sonra ses yok. İki fener.", eff=[rel(FER, 2)], then="n32h")
N(d, "n33", TEM, "Ha, demek benim gördüğüm hayalet buymuş. Hayalet bu kadar kalabalık olunca insan korkmaz, utanır, uşağum.", then="n34")
N(d, "n34", NAR, "Ferhat’ın bakışı bir an Zeynep’in peçesinde durur. Hiçbir şey demez; Zeynep peçesinin altında kısık bir ezgi mırıldanır.", then="n35")
N(d, "n35", FER, "Bu gece sandık taşımadık. Yol payı: tayfanın ortak kesesi. Murad’ın izini sürene eksik olmaz.",
  eff=[gold(95), cue("kese_aldin")], then="n36")
N(d, "n36", NAR, "Temel Ferhat’ın tayfasıyla tokalaşırken Ferhat sana eğilir; sesi sisin içinde ancak sana ulaşıyor.", then="n37")
N(d, "n37", FER, "Seyir defterini ancak sana veririm; Temel’in kulağı duymasın. Borcu olanın kulağı, alacaklının kulağıdır. İki fener.",
  eff=[done("sp_19_hayalet_kadirga")])

# =====================================================================================================
# PERDE 20 — Kadırganın Seyir Defteri (R3: peçeli ulak = Zeynep; sandıklar = Heyet’in gerçek kefalet defterleri)
# =====================================================================================================
d = new("dlg_sp20_seyir_defteri", "sp20", FER, "sp_20_seyir_defteri", "Kadırganın Seyir Defteri", "node_samsun", "n01",
        "Gizli koyda Ferhat seyir defterini kısa, fener-sayılı cümlelerle okur: sandıklar Heyet’in gerçek kefalet defterleri, Bafra’dan hanlar zinciriyle Gülek Hanı mahzenine; "
        "tonik şişeleri Göreme çıkışlı; son sayfada Mahmut’un adıyla Heyet onay mührü. Zeynep peçeli ulak olduğunu söyler (kalp 60: ‘ben getirdim’). "
        "Ferhat Deniz Yıldızı Pusulası’nı verir; kanca: ‘Göreme’ye uğra; Defne her şeyi söylemeyecek — suçlama onu.’")
N(d, "n01", NAR, "Sabaha karşı. Ferhat sizi kayalıkların ardındaki gizli bir koya getirmiş; kadırga gündüzleri burada sazlığa benziyor.",
  eff=[cue("gizli_koy")], then="n02", scene=("1", "Gizli koy: seyir defteri"))
N(d, "n02", NAR, "Temel tayfayla güvertede çay içiyor; Zeynep kıçta, kemençe kılıfının yanında. Ferhat seni kaptan kamarasına çağırır.", then="n03")
N(d, "n03", FER, "Fenersiz yolun defteri bu. Kısa okurum; uzun okuyan feneri görünür kılar. Dinle, sonra sorarsın.", then="n04")
N(d, "n04", NAR, "Defterin kapağı deri, kenarları tuz yemiş. Ferhat parmağını kapağın üstünde bir fener gibi tutar; sonra açar.",
  route=[dict(cond=c_flag("flag_kadirga_baris"), next="n04b"), dict(cond=c_flag("flag_kadirga_dovus"), next="n04a"), dict(cond=None, next="n04c")])
N(d, "n04a", FER, "Dün gece kılıç çektin. Kılıcı severim; ama defter kılıçla okunmaz. İki fener.", then="n05")
N(d, "n04b", FER, "Dün gece elini silaha götürmedin. Defter böyle ellere verilir. İki fener.", then="n05")
N(d, "n04c", FER, "Sisten çıkan, defteri de okur. Dinle. İki fener.", then="n05")
N(d, "n05", FER, "Birinci sayfa. Üç yıl önce, güz sonu: sekiz sandık, mühürsüz. Yükün adı kefalet defteri; Heyet’in gerçeği. Bir fener.", then="n06")
N(d, "n06", NAR, "Heyet’in gerçeği: halka gösterilen defterlerin altındaki asıl kayıtlar. Murad onları Heyet’in elinden çıkarmış.", then="n07")
N(d, "n07", FER, "İkinci sayfa. Bafra kıyısında indirdik. İki ulak vardı; biri peçeli. Yüzünü kimse görmedi. İki fener.", then="n08")
N(d, "n08", NAR, "‘Biri peçeli.’ Aklına kıçtaki kadın gelir. Ferhat bakışını defterden ayırmıyor; ayırmamakla bir şey söylüyor.", then="n09")
N(d, "n09", FER, "Üçüncü sayfa. Yol: Kızılırmak boyu, hanlar zinciri. Her handa bir kilit, bir söz. Son durak: Gülek Hanı, mahzen. Üç fener.", then="n10")
N(d, "n10", FER, "Dördüncü sayfa. Sandıkların arasında tonik şişeleri: yirmi şişe, Göreme çıkışlı. Neden, sormadım. İki fener.",
  ch=[C("Defne’nin toniğine benziyor. Mantarı yeşil iple sarılı mıydı?", "n10a", tone="hikmet"),
      C("İlaç yüküne Heyet bakmaz. Şişeler örtüydü.", "n10b", tone="kurnazlik"),
      C("Bu kadar yolu hastalar için mi çıktılar?", "n10c", tone="merhamet")])
N(d, "n10a", FER, "Yeşil iple sarılıydı; mantara kekik dokunmuştu. Şişeyi tanıyorsan, şişeyi gönderen de seni tanır. İki fener.", then="n11")
N(d, "n10b", FER, "Doğru. İlaç yükü açılmaz; hastalık korkusu mühürden güçlüdür. Murad bunu bilirdi. İki fener.", then="n11")
N(d, "n10c", FER, "Hastalar için de, örtü için de. Bir şişe iki iş görür; Murad iki işi bir araya koymayı severdi. İki fener.", then="n11")
N(d, "n11", FER, "Son sayfa. Ruhsat Heyeti onay mührü. Ad: Mahmut. ‘Usulen onaylanmıştır.’ Navlun Heyet’ten ödenmiş. Üç fener.", then="n12")
N(d, "n12", NAR, "Mahmut: Sivas’ta tebliği okuyan, her cümleyi ‘usulen’ diye bağlayan memur. Mührü şimdi gizli bir kadırganın defterinde.",
  eff=[clue("clue_seyir_defteri")],
  ch=[C("Heyet kendi defterlerinin kaçırılmasını mı onayladı?", "n12a", tone="hikmet"),
      C("Mahmut bunu bilerek mi imzaladı?", "n12b", tone="merhamet"),
      C("Mahmut’un karşısına çıkacağım. Mührün hesabını soracağım.", "n12c", tone="yigitlik")])
N(d, "n12a", FER, "Mühür gerçek, yük gerçek, niyet başkaydı. Murad, Heyet’in usulünü Heyet’e karşı kullanırdı. İki fener.", then="n13")
N(d, "n12b", FER, "Defter söylemez; ben de sormadım. Sorulacaksa Mahmut’a sorulur. Gözünü ondan ayırma. Üç fener.", then="n13")
N(d, "n12c", FER, "Çık. Ama önce sandıkların nerede olduğunu gör; mühür ona gider, yük sana. Sıra önemlidir. İki fener.", then="n13")
N(d, "n13", FER, "Navlun ödenmiş; artan para yük sahibinin. Yüzük sende, usul bu. Al: yüz seksen beş akçe. Bir fener.",
  eff=[gold(185), flag("flag_defter_sandik_yolu"), cue("kese_aldin")], then="n14")
N(d, "n14", NAR, "Ferhat defteri kapatır. Haritana yeni bir ad düşer: Gülek Hanı; güneyde, Toroslar’ın boğazında, sandıkların uyuduğu bir mahzen.",
  then="n20")

# --- Sahne 2: Zeynep'in itirafı
N(d, "n20", NAR, "Güvertede, kıçta Zeynep. Kemençe kılıfı dizinde; peçesinin kenarını iki parmağıyla düzeltiyor. Defter kapanınca ilk o konuşur.",
  then="n21", scene=("2", "Zeynep’in itirafı"))
N(d, "n21", ZEY, "Ferhat okurken bana baktı, ben de peçemin ardından ona. Defterde benden söz var, değil mi?",
  ch=[C("Peçeli ulak sensin. Mektubun mumu kekik kokuyordu; senin yay mumun gibi.", "n22a", tone="hikmet"),
      C("Seni suçlamaya gelmedim. Yükü yalnız taşımışsın.", "n22b", tone="merhamet", eff=[rel(ZEY, 3)]),
      C("Dolandırma. Sandıklar nerede, Murad nerede?", "n22c", tone="yigitlik"),
      C("Ferhat da sen de aynı ağdansınız. Bana neyi saklıyorsunuz?", "n22d", tone="kurnazlik")])
N(d, "n22a", ZEY, "Mektubu kemençe kutusunda taşıdım; koku kâğıda geçti. Murad’ın mumu da kekik yeşili: ikisini ancak burun ayırır.", then="n23")
N(d, "n22b", ZEY, "Yük yalnız taşınmaz; ama taşıyan yalnız kalır. Yine de duydum. Kemençe, dinleyene yay uzatır.", then="n23")
N(d, "n22c", ZEY, "Murad’ın nerede olduğunu söylemem. Yalan da söylemem; sorun bana dönerse susarım.", then="n23")
N(d, "n22d", ZEY, "Ağ geniş; ben yalnız bir ipin ucuyum. Ucu çekersen gerisi gelmez; ipin ucu kendini bilir.", then="n23")
N(d, "n23", NAR, "Zeynep kemençenin yayını kılıfa yatırır. Sesi alçalır; peçenin ardında bir nefes tutuyor, sonra bırakıyor.",
  route=[dict(cond=c_rel(ZEY, 60), next="n24"), dict(cond=None, next="n25")])
N(d, "n24", ZEY, "Peçeli ulak benim. Sandıkları kadırgaya ben getirdim: üç yıl, yayladan kıyıya, kemençe kutusunda. Ne taşıdığımı sormadım.", then="n24b")
N(d, "n24b", ZEY, "Murad bana ‘yüz açma’ dedi. Bir kez açtım; o gün taşıdığım mektup ele geçti. Bedelini başkası ödedi.", then="n24c")
N(d, "n24c", NAR, "Kemençenin tellerine dokunur ama çalmaz. Bazı sessizlikler, ezginin en ağır perdesidir.", then="n26")
N(d, "n25", ZEY, "Peçeli ulak benim. Murad bana ‘yüz açma’ dedi; ben de açmadım. Ötesini söylemem. Yalan da söylemem; reddederim.", then="n26")
N(d, "n26", NAR, "Zeynep peçesinin kenarını bir kez daha düzeltir. Parmaklarında ilk kez, itiraf etmiş bir elin sakinliği var.", then="n30")

# --- Sahne 3: Akdeniz yolu
N(d, "n30", NAR, "Gün ağarır. Kadırga koydan çıkmaya hazır; Temel kayığını yedeğe bağlatmış, tayfa halat çekiyor. Ferhat seni küpeşteye çağırır.",
  then="n31", scene=("3", "Akdeniz yolu: Gülek’e doğru"))
N(d, "n31", FER, "Önce Bafra: pruva kutusu orada. Kutu geçmedir; ağaç ‘evet’ demeden açılmaz. Ahşap bilen biri gerek. Bir fener.",
  ch=[C("Neden fenersiz geçiyorsun, Ferhat?", "n31a", tone="hikmet", once=True),
      C("Kutuyu açamazsam? (Bedel: Murad’ın bıraktığı yerinde kalır)", "n31b", tone="kurnazlik", once=True),
      C("Güneye sen de gel. Gülek’i tek başıma bulamam.", "n31c", tone="merhamet", once=True),
      C("Bafra’ya yol alalım.", "n32")])
N(d, "n31a", FER, "Eskiden kervancıydım. Sisli bir gecede tayfamı kaybettim; fener yoktu, ses yoktu. Fenersizliğin bedelini öğrendim.", then="n31a2")
N(d, "n31a2", FER, "Şimdi fenersiz geçerim; çünkü ışığı en iyi, onsuz kalan bilir. Kimse sisle yalnız kalmasın. Üç fener.", then="n31")
N(d, "n31b", FER, "Açılır. Geçme kızgınlıkla değil, damarla çözülür. Ağacın damarına inen, kutunun içine iner. İki fener.", then="n31")
N(d, "n31c", FER, "Ben denizin adamıyım; Gülek dağın. Ama ağımın ucu oraya uzanır. Seni orada fenerle karşılayan çıkar. Bir fener.",
  eff=[rel(FER, 3)], then="n31")
N(d, "n32", FER, "Murad’ın bıraktığı bu: Deniz Yıldızı Pusulası. Kapağında yıldız, iğnesinde sabır. Benim değil, senin. İki fener.",
  eff=[give("item_deniz_pusulasi", 1)], then="n33")
N(d, "n33", NAR, "Kapağı açarsın: iğne bir an titrer, sonra kuzeyde durur. İç yüzde sekiz uçlu bir yıldız kazılı.", then="n34")
N(d, "n34", TEM, "Ha, pusula! Kuzeyi gösterir, uşağum. Benim dümenim ise hep eve çeker; ikisi bir arada gidince yol şaşmaz.", then="n35")
N(d, "n35", TEM, "Kamarada ne konuşuldu, sormam. Bafra’da Bekir’in töreni de var; aynı rıhtım, iki iş. Sen yalnız gözünü aç.", then="n36")
N(d, "n36", NAR, "Zeynep yayla yoluna dönmeden önce kıyıda durur. Kemençe sırtında; rüzgâr peçesini bir an dalgalandırır, sonra yerine oturur.",
  then="n37")
N(d, "n37", ZEY, "Biz ‘söylemem’ diyenler yalan söylemeyiz; yalnız kapıyı aralık bırakırız. Kemençe yaylaya, sen güneye.", then="n38")
N(d, "n38", ZEY, "Göreme’ye uğra. Defne sana her şeyi söylemeyecek — suçlama onu.",
  eff=[clue("clue_zeynep_goreme"), done("sp_20_seyir_defteri")])

# =====================================================================================================
# PERDE 21 — Pruva Kutusu (Kapı III · Rıza; Temel’in kefaleti; Karar D06: Bekir’in defteri; L4)
# =====================================================================================================
d = new("dlg_sp21_pruva_kutusu", "sp21", TEM, "sp_21_pruva_kutusu", "Pruva Kutusu", "node_bafra_hani", "n01",
        "Zanaat sınavı (Kapı III): pruva kutusu çivisiz geçmedir; ahi düğümü çözülür, kama için doğru ağaç (kayın: buharla kendi isteğiyle bükülen) ve damar yönü seçilir; "
        "Parça III (RIZA) ve ağın kasası çıkar. Temel’in kefaleti taşta sessiz kalır; imzasını ve tayfasının borcunu açıkça söyler, Bekir’e ‘hayır’ der; "
        "Bekir kendi defterini okur; kefalet törenini tamamlar. Karar D06: defter tanığa teslim edilir (yak / sat / Ahi mahkemesi). Ferhat L4’ü verir.",
        mode="topluluk")
N(d, "n01", NAR, "Bafra Hanı kıyısı. Kadırga karaya çekilmiş; pruvasında, Murad’ın armasının altında, çivisiz bir ahşap kutu duruyor.",
  eff=[cue("bafra_kiyisi")], then="n02", scene=("1", "Pruva kutusu: kereste ve geçme"))
N(d, "n02", FER, "Pruva kutusu. Üç yıldır dokunulmadı. Çivi yok, menteşe yok, kilit yok; yalnız bir ip ve bir ahi düğümü. Bir fener.", then="n03")
N(d, "n03", FER, "Düğüm Ankara usulü; Ankaralı bir usta yollamıştı. Düğümü çözmek kolay. Zor olan, ağacın ‘evet’ demesi. İki fener.", then="n04")
N(d, "n04", NAR, "Düğüm, kilimde öğrendiğin düğüm: tut, bırak, sıkma. Parmakların yolunu kendiliğinden bulur; ip gevşer, kutunun ağzı görünür.", then="n06")
N(d, "n06", TEM, "Kutunun kaması kayıp; yerine ağaç gerek. Çivi çakılmaz burada: ağaç ağaca ‘evet’ der, öyle durur. Ormancılığın yirmiyi buldu mu?",
  eff=[startq("q_ustalik_ahsap")],
  ch=[C("Elimi sürerim. (Ormancılık 20)", "n07", cond=c_skill("forestry", 20), lock="[Ormancılık 20 gerekir]"),
      C("Önce ağaç bilgimi artırayım.", "n06x")])
N(d, "n06x", FER, "Ağaç beklemeyi bilir, kutu da. Hazır olunca gel; kıyıda kadırga, kadırgada fener. Bir fener.", eff=[bekle()])
N(d, "n07", NAR, "Üç ağaç kıyıya dizili: köknar, kayın, meşe. Temel her birine bir an dokunur; babasının ellerini taklit eder gibi.", then="n08")
N(d, "n08", TEM, "Köknar akıl, kayın gövde, meşe söz derler. Kama hangisinden olsun? Kutunun ‘evet’ diyeceği ağacı seç, uşağum.",
  ch=[C("Meşe. Sert, söz gibi; sözünden dönmez.", "n08a", tone="yigitlik", once=True),
      C("Köknar. Hafif, kolay işlenir; vakit kazanırız.", "n08b", tone="kurnazlik", once=True),
      C("Kayın. Buharla bükülür, bükülünce tutar.", "n09", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Üçünü de avucuma alıp dinlerim.", "n08c", tone="merhamet", eff=[trait("merhamet", 2)])])
N(d, "n08a", TEM, "Meşe söz tutar ama bükülmez, uşağum. Bükülmeyen ya kırar ya kırılır. Rıza, kırılganlık değildir.", then="n08")
N(d, "n08b", FER, "Köknar esner; fazla esner. Her ele ‘evet’ der. O ‘evet’ rıza değil, kolaylıktır. İki fener.", then="n08")
N(d, "n08c", NAR, "Üç ağacı avucuna alırsın. Köknar her sıcağa meyleder, meşe direnir; kayın ise elini tanır gibi hafifçe ısınır.", then="n09")
N(d, "n09", TEM, "Kayın. Kimse zorlamadı; buharla kendi isteğiyle döndü, döndüğü yerde durdu. Ağacın ‘evet’i böyle olur.", then="n10")
N(d, "n10", NAR, "Kamayı yuvaya oturtursun. Ters yönden bastırınca kıpırdamaz; kutu ‘hayır’ diyor. Damarın yönüne çevirirsin: ‘tık’. Hiçbir şey zorlanmadı.",
  eff=[cue("pruva_acildi")], then="n12")
N(d, "n12", NAR, "İçinde yağlı bir bezde gri-yeşil bir taş: Parça III. Yüzünde kayın damarı gibi dallanan ince bir desen; uyuyor.",
  eff=[give("item_parca_riza", 1), cue("parca_uykuda")], then="n13")
N(d, "n13", FER, "Taşın altında ağın kasası: her fenerden bir pay, toplam iki yüz akçe. Murad’ın değil, ağın. Ağ artık seninle. Bir fener.",
  eff=[gold(200), cue("kese_aldin")], then="n20")

# --- Sahne 2: Temel'in kefalet töreni (taş önce sessiz kalır)
N(d, "n20", NAR, "Akşam. Parça III Temel’in avucunda; kıyıda yalnız duruyor. Şakası yok, bakacak dümeni yok; yalnız dalga ve taş.",
  then="n21", scene=("2", "Temel’in kefalet töreni: ‘rıza’ tarifi"))
N(d, "n21", TEM, "Taş ‘rıza’ diyor, uşağum. Rıza, ‘hayır’ diyebilen birinin ‘evet’idir. Ben diyemedim. Benim ‘evet’im rıza sayılır mı?",
  ch=[C("Rıza geri alınabilir. ‘Hayır’ demek için geç değil.", "n21a", tone="merhamet", eff=[rel(TEM, 3)]),
      C("Taş sınar. Kefil olup olamayacağını o söylesin.", "n21b", tone="hikmet"),
      C("Bekir’e kıyıda ‘hayır’ de; tayfan arkanda. (Bedel: Bekir’le yüz yüze)", "n21c", tone="yigitlik")])
N(d, "n21a", TEM, "Geri alınır, ha? Hiç düşünmemiştim. Alırsam ilk geri alacağım şey, kendi imzam olur.", then="n22")
N(d, "n21b", TEM, "Sınasın bakalım. Ama taş yalan sevmez, uşağum; ben de ilk kez doğruyu sevmeye çalışıyorum.", then="n22")
N(d, "n21c", TEM, "Tayfa arkamda mı? Yarısı Bekir’in defterinde, uşağum. Yine de dik duracağım; sırtım yoksa dümene yaslanırım.", then="n22")
N(d, "n22", NAR, "Temel avucunu taşa bastırır. Bir an hiçbir şey olmaz; damar deseni yalnız titrer, kelime belirmez.", eff=[cue("parca_sessiz")], then="n23")
N(d, "n23", TEM, "Sessiz. Rızamın bir ucu Bekir’in defterinde, uşağum; taş onu duyuyor. Saklayarak kefil olunmaz.", then="n24")
N(d, "n24", TEM, "Hepinize söyleyeyim: imzam Bekir’in defterinde, tayfamın yarısınınki de. Şakayla örtmedim; şimdi söylüyorum.", then="n25")
N(d, "n25", NAR, "Yaşlı bir tayfa halatı bırakır: ‘Biliyorduk, Reis.’ Başka ses yok; bilmek de söylemek de ağırmış.", then="n26")
N(d, "n26", NAR, "Kıyıdan tespih sesi: Hacı Bekir iniyor; iki kâtip, koltuğunda kalın defter. Hayır töreni için gelmiş; gözü kıyıdaki kalabalıkta.", then="n27")
N(d, "n27", BEK, "Temel evladım, bu ne telaş? Kefalet de bir borçtur. Kendi yükünü taşıyamayan, başkasınınkini nasıl taşır?", then="n28")
N(d, "n28", NAR, "Temel’in dili ‘evet’e kayıyor; kürek gibi, kendiliğinden. Son an dişlerini sıkar; bu kez dümene değil, Bekir’e bakıyor.", then="n29")
N(d, "n29", TEM, "Hayır, Ağa. İmzamı geri alıyorum; tayfamınkini de, onlar isterse. O imzayı kimse zorlamadı, ama dileyerek de atmadım.", then="n30")
N(d, "n30", BEK, "İmza geri alınmaz, evladım. Kâğıt kâğıttır; borç da borç. Hayırla başladık, hayırla bitirelim.", then="n31")
N(d, "n31", NAR, "Kıyı susmuş. Tayfalar Bekir’le Temel arasında gidip geliyor; tanık sensin, söz senin.",
  ch=[C("Yatak bedeli saklandı. ‘Kimse saklamadı’ der kefalet; sözleşme baştan geçersiz.", "n32a", tone="hikmet"),
      C("Defterini bu kıyıda aç, Ağa. Herkesin önünde. (Bedel: Bekir seni hatırlar)", "n32b", tone="yigitlik"),
      C("Baban çıplak kaldı. ‘Kimse çıplak kalmasın’ dediğin bu muydu, Ağa?", "n32c", tone="merhamet"),
      C("Son sayfa sonradan okunurmuş. Şimdi okuyalım; kulağı çok olanın hesabı da çok olur.", "n32d", tone="kurnazlik")])
N(d, "n32a", BEK, "Yazılıydı, evladım; son sayfada. Okumayan, saklanmış sanır. Tespih ilerliyor, ama sesi öncekinden ince.", then="n33")
N(d, "n32b", BEK, "Gösteriş, evladım; hayır gösteriş istemez. Ama sen bu kıyının ahalisini sayıyorsun. Ben de seni sayıyorum.", then="n33")
N(d, "n32c", BEK, "Babamı bana hatırlatma, evladım. Çıplak kalan o idi; ben herkesi giydirdim. Kime ne yazdığımı sormadım, doğru.", then="n33")
N(d, "n32d", BEK, "Kulak çok olunca hesap da çok olur, evet. Yalnız hesap kimden sorulur, evladım: defterden mi, tutandan mı?", then="n33")
N(d, "n33", TEM, "‘Hayır zorla olmaz’ demiştin, Ağa. Kimse seni zorlamıyor. Defterini aç, kendi ağzınla oku.", then="n34")
N(d, "n34", NAR, "Bekir defteri açar. Her satırda kıyıdan bir ses: bir ad, bir ‘biliyorum’, bir ‘eyvah’. Yatak bedeli satırına gelince kimse nefes almaz.",
  then="n35")
N(d, "n35", BEK, "Altmış bir kayık. Yüz kırk imza. Günlüğü bir akçe… Bu kadar uzunmuş, evladım. Babam görse, kendi eliyle yırtardı.", then="n36")
N(d, "n36", NAR, "Temel yeniden avucunu taşa koyar. Bu kez elinde titreme yok.", then="n37")
N(d, "n37", TEM, "Bir: rızam var, kimse zorlamadı. İki: bedelini biliyorum, kimse saklamadı. Üç: tayfamın her ‘evet’i, ‘hayır’ diyebildiği gün başlar.",
  then="n38")
N(d, "n38", NAR, "Taşın damarları kayın dalı gibi dallanır; kelime kendiliğinden belirir: RIZA. Temel’in avucunda süt rengi bir iz doğar.",
  eff=[flag("flag_kefalet_samsun"), cue("parca_uyandi")], then="n39")
N(d, "n39", TEM, "Ha! Hayır demek, hamsi tavasından hafif çıktı, uşağum. Yalnız ağzım tuzlu; yarın şaka da edemeyebilirim.", then="n40")
N(d, "n40", FER, "Fenersiz tayfa da tanıktır; bugünün sözü uçmaz. Rıza, fener gibi: söner, yeniden yakılır. Bir fener.", then="n50")

# --- Sahne 3: Karar D06 ve mektup #4
N(d, "n50", NAR, "Tören bitince Bekir defteri kıyıdaki sandık kapağına bırakır. Elleri titremiyor; titreyecek hâli kalmamış.",
  then="n51", scene=("3", "Karar D06: Bekir’in defteri; mektup #4"))
N(d, "n51", BEK, "Kefalet töreninde eski yazı tanığa bırakılır, evladım; usul bu. Yak, sat, ver; ben bir daha dokunmam.", then="n52")
N(d, "n52", BEK, "Gülek’te sigorta satan bir Rüstem Ağa var; defterime hep göz dikti. Sana dört yüz akçe öder. Ben olsam alırdım.", then="n53")
N(d, "n53", TEM, "Kararı sen ver, uşağum. İmzam da içinde; yanarsa ilk ben hafiflerim, kalırsa ilk ben yorulurum.", then="n54")
N(d, "n54", NAR, "Defter kollarında ağır. Kıyıdakilerin kimi seni, kimi defterin kapağını izliyor; herkes bir şey bekliyor.",
  ch=[C("Yak. (Borçlular nefes alır; delil kalmaz)", "n60y", tone="yigitlik", eff=[flag("flag_bekir_defter_yak"), trait("yigitlik", 8)]),
      C("Rüstem’e sat. (+400 akçe; güven kaybı; Rüstem koz kazanır)", "n60s", tone="kurnazlik", eff=[flag("flag_bekir_defter_sat"), trait("kurnazlik", 8)]),
      C("Ahi mahkemesine ver. (Muhakeme’de delil +2; Bekir’in kini)", "n60a", tone="hikmet", eff=[flag("flag_bekir_defter_ahi"), trait("hikmet", 8)])])
N(d, "n60y", NAR, "Defteri sandık kapağında açıp çakmağı yaklaştırırsın. Sayfalar kıvrılır; yatak bedeli satırı en son yanar. Biri ağlıyor, biri gülüyor.",
  eff=[cue("defter_yandi")], then="n61y")
N(d, "n61y", BEK, "Defter yanınca ne kalırmış, evladım? Kül. Hep merak etmiştim. Bu kadar hafif olduğunu bilseydim, taşımazdım.", then="n62y")
N(d, "n62y", TEM, "İmzam da yandı, uşağum; ilk kez nefes aldım. Yalnız yarın biri ‘kanıt nerede?’ derse yüzümüze kül üfler.", then="n71")
N(d, "n60s", NAR, "Defteri bezle sarıp Ferhat’ın ulağına verirsin: Gülek’e, Rüstem Ağa’ya. Kıyıda tek ses, tespihin durması.", then="n61s")
N(d, "n61s", BEK, "Rüstem’e… İyi akıl, evladım. Ama güven bir kez satılınca iki kez ödenir. Hayırlı olsun.", then="n62s")
N(d, "n62s", TEM, "Sattın. Hesabı bilirsin, uşağum; yalnız defterde bizim adlarımız da var. Yüzüne bakmak için biraz zaman lazım; darılma.", then="n71")
N(d, "n60a", NAR, "Defteri bezle sarar, mühürlersin: Ankara’ya, Ahi mahkemesine. Kıyıdakiler nefesini bırakır; yaşlı bir kadın dizlerinin üstüne çöker.",
  then="n61a")
N(d, "n61a", BEK, "Ahi’ye. Süleyman’ın yanına… İyi. Hesap kapıdan sorulur, evladım; ben kapıya gelirim. Tespihim yanımda.", then="n71")
N(d, "n71", FER, "Pruva kutusu bu kıyıdan çıkmaz; konuşan olursa fener söner. Ama sana bir şey var: ‘Kutu açılırsa ver’ dedi Murad. Fenersiz taşıdım.",
  then="n72")
N(d, "n72", NAR, "Deri kılıflı, balmumu mühürlü bir mektup. Mühürün kokusu kekik değil; sıcak, kuru bir koku: kimyon.", then="n73")
N(d, "n73", MUR, "Evlat, güney kokuyla konuşur. Kimyon ‘geçit açık’ der, safran ‘tehlike’, karabiber ‘yalan’.", style="letter", then="n74")
N(d, "n74", MUR, "Her kokuyu aynı kâseye koyarsan hepsi yemek olur, hiçbiri anlam.", style="letter", then="n75")
N(d, "n75", MUR, "Gülek’te Belkıs var. Ona yalan söyleme; eksik söylersen anlar, yalan söylersen mağara unutmaz. — M.", style="letter", then="n76")
N(d, "n76", FER, "Güneye. Baharatın şifresi yolu açar. Fenerle değil, burunla okunur o yol. İki fener.",
  eff=[unlock("node_mersin"), unlock("node_tarsus"), unlock("node_liman_hani"), unlock("node_camliyayla"), done("sp_21_pruva_kutusu")])
