# -*- coding: utf-8 -*-
"""KISIM 2 · HIDIRELLEZ (İç Anadolu) — ana hikâye diyalogları P08–P14.
Ankara (Ahi loncası ↔ Kızıl Ölçü), Kerem’le tanışma (D05), kefilsiz aile (D04), Hıdırellez dilekleri, Kapı II (Emek), Bozkır Geçidi (D01)."""
from sd_dlg_lib import *  # noqa: F401,F403

SUL = "npc_ankara_ahi"
SEL = "npc_ankara_selma"
RIF = "npc_rifat"
KER = "npc_kerem"
MEH = "npc_mehmet"
DEF = "npc_defne"
OMR = "npc_boz_omer"
MUR = "npc_murad"

# =====================================================================================================
# PERDE 8 — Ankara Kalesi’ne Varış (tanık: Süleyman ↔ Rıfat; Kerem’in yol notu)
# =====================================================================================================
d = new("dlg_sp08_ankara_kalesi", "sp08", SUL, "sp_08_ankara_kalesi", "Ankara Kalesi’ne Varış", "node_ankara", "n01",
        "Ahi kapısında ferman ve üç soru (eline, beline, diline); pazarda Kızıl Ölçü tebliği ve kefilsiz ilanı (tanık: Süleyman ↔ Rıfat); Kerem’in ilk yol notu; kanca: ‘birlikte gitmeyelim mi?’.")
N(d, "n01", NAR, "Ankara Kalesi’nin eteğinde, kar suyuyla kararmış taşların arasında Ahi loncasının kapısı: meşe, pirinç halkalı.",
  eff=[cue("ankara_kapi")], then="n02", scene=("1", "Ahi lonca kapısı"))
N(d, "n02", NAR, "Eşikte bir terazi duruyor; kefelerinden birinde bir tutam kül. Yaşlı bir adam kefeye bakıyor, sana değil.", then="n03")
N(d, "n03", SUL, "Kapıyı çalan çok, tokmağı tanıyan az. Sen iki vuruşta bıraktın; yol bilirsin. Ferman, usta.", then="n04")
N(d, "n04", NAR, "Zarfı uzatırsın. Süleyman kekik yeşili mumun kırığını baş parmağıyla yoklar; okurken sakalını sıvazlar.",
  route=[dict(cond=c_flag("flag_ruhsat_direnis"), next="n05a"), dict(cond=c_flag("flag_ruhsat_hagop_kefil"), next="n05b"),
         dict(cond=c_flag("flag_ruhsat_ode"), next="n05c"), dict(cond=None, next="n05d")])
N(d, "n05a", SUL, "Sivas Sultan Hanı’nın ruhsatını reddetmişsin; kâğıda kâğıtla değil, kapıyla karşılık vermişsin. Bu eşik böylelerini bilir.", then="n06")
N(d, "n05b", SUL, "Hagop kefil olmuş. O adamın kimseye kefalet yazdığını kırk yıldır duymamıştım. Yük hafif değil, usta.", then="n06")
N(d, "n05c", SUL, "Harcı ödemişsin; kayıt temiz. Temiz kâğıt temiz elin kanıtı olmaz, ama iyi bir başlangıçtır.", then="n06")
N(d, "n05d", SUL, "Sivas’tan, Hagop’un kapısından, Murad’ın elinden. Üç el bir sandığı tutmuş; sandık da seni.", then="n06")
N(d, "n06", SUL, "Ferman geçerli; usta ise henüz geçmedi. Üç soru soracağım. Cevap dilde değil, elde saklanır; elini göster.", then="n06b")
N(d, "n06b", NAR, "Avucunu açarsın.",
  route=[dict(cond=c_origin("blacksmithApprentice"), next="n06c"), dict(cond=c_origin("youngCaravaneer"), next="n06d"),
         dict(cond=c_origin("travelingHerbalist"), next="n06e"), dict(cond=None, next="n06c")])
N(d, "n06c", NAR, "Parmak köklerinde örs nasırı, bileğinde kor lekesi. Süleyman nasırı baş parmağıyla yoklar, bir şey demeden bırakır.", then="n07")
N(d, "n06d", NAR, "Avucunda halat izi, parmaklarında kervan yükünün kalın çizgileri. Süleyman çizgileri okuyormuş gibi bakar.", then="n07")
N(d, "n06e", NAR, "Parmak uçların ot yeşili, tırnak dibinde kekik tozu. Süleyman burnunu çekmeden kokuyu alır; bir şey demez.", then="n07")
N(d, "n07", SUL, "Birinci: eline sahip ol. Elin neye layık?",
  ch=[C("Yaptığımın sonunu görmeye. Başlayan çok, bitiren az.", "n07a", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Yük paylaşmaya. Tek elin işi yarım kalır.", "n07b", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("İşe yarayana. Gerisi süstür.", "n07c", tone="kurnazlik", eff=[trait("kurnazlik", 2)]),
      C("Tuttuğunu bırakmamaya.", "n07d", tone="yigitlik", eff=[trait("yigitlik", 2)])])
N(d, "n07a", SUL, "Başlayan çok, bitiren az; eski sözdür. Elin sözü iştir, usta; söz ele geçince ağırlaşır.", then="n08")
N(d, "n07b", SUL, "Tek el yarım iştir; iki el kapı açar. Eli ele katan, belini de bağlamış olur.", eff=[rel(SUL, 2)], then="n08")
N(d, "n07c", SUL, "Süs de iştir, usta; ama önce iş. Not ettim: hesaplı el.", then="n08")
N(d, "n07d", SUL, "Tutan çok, bırakmayan az. Ama bazen bırakmak da bir tutuştur; bunu kapıda öğrenirsin.", then="n08")
N(d, "n08", SUL, "İkinci: beline sahip ol. Belin neye bağlı?",
  ch=[C("Verdiğim söze. Sözün düğümü kuşaktan sıkıdır.", "n09a", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Kapıma gelenin bir gece payına. Gerisine sonra bakarım.", "n09b", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("Rüşvete kapalıyım, pazarlığa açığım. İkisi aynı kapı değil.", "n09c", tone="kurnazlik", eff=[trait("kurnazlik", 2)]),
      C("Kimseye eğilmem; söze eğilirim.", "n09d", tone="yigitlik", eff=[trait("yigitlik", 2)])])
N(d, "n09a", SUL, "Kuşak gevşer, söz gevşemez. Böyle bilen belini kolay çözdürmez.", then="n10")
N(d, "n09b", SUL, "Bir gece payı: küçük ölçü, büyük kapı. Ahi’nin eşiği de bu ölçüyle yapılmış.", eff=[rel(SUL, 2)], then="n10")
N(d, "n09c", SUL, "İnce çizgi. Pazarlığın bittiği yerde rüşvet başlar; çizgiyi her sabah yeniden çizersin.", then="n10")
N(d, "n09d", SUL, "Söze eğilen bel kırılmaz, usta; yalnız eğilir. Bu kapıdan geçenlerin hepsi böyle eğilmiştir.", then="n10")
N(d, "n10", SUL, "Üçüncü: diline sahip ol. Dilin neyi taşır?",
  ch=[C("Bildiğimi. Bilmediğime ‘bilmiyorum’ derim.", "n11a", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Söylenenden çok söylenmeyeni. Kimsenin yükünü anlatmam.", "n11b", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("Doğruyu; yalnız sırasını ben seçerim.", "n11c", tone="kurnazlik", eff=[trait("kurnazlik", 2)]),
      C("Yüzüne diyemeyeceğimi arkasından demem.", "n11d", tone="yigitlik", eff=[trait("yigitlik", 2)])])
N(d, "n11a", SUL, "‘Bilmiyorum’ diyebilen usta olur. Bu kapıda en zor söylenen söz odur.", then="n12")
N(d, "n11b", SUL, "Başkasının yükünü anlatmayan dil, kendi yükünü de hafifletir. Yeter.", then="n12")
N(d, "n11c", SUL, "Sırasını seçmek ustalıktır; ama sırası gelmeyen doğru, geciken yalana benzer. Dikkat, usta.", then="n12")
N(d, "n11d", SUL, "Yüzüne diyen çok; arkasından susan az. İkisini birden yapan kapıdan geçer.", then="n12")
N(d, "n12", SUL, "Eline, beline, diline sahip ol: üçü de varsa kapı açılır. Cevaplar yerinde; kapı açıldı.", then="n13")
N(d, "n13", SUL, "Kapıdan geçmek bir şey, icazet başka: icazet kapıdan ağırdır. Üç düğüm, bir kilim, bir söz. Vaktini sen bulursun.",
  eff=[pendq("q_kefalet_ankara")], then="n14")
N(d, "n14", SUL, "Konuğa üç gün sofra, bir kese yol harcı: altmış akçe. Ödeyene borç yazılır; verene yazılmaz.", eff=[gold(60)], then="n15")
N(d, "n15", NAR, "Ocağın külünde, kimsenin görmesini istemediği bir yerde parmakla yazılmış bir ad var. Süleyman külü ayağıyla karıştırır.",
  then="n16")
N(d, "n16", NAR, "Kapıdan çıkarken pazarın gürültüsü yüzüne vurur. Meydanda bir halka; ortasında çuha cüppeli, parmakları kırmızı mum lekeli bir adam.",
  then="n17", scene=("2", "Pazar: Kızıl Ölçü"))
N(d, "n17", NAR, "Elinde ince bir kâğıt var; satırlara değil, parmağındaki sayıya bakıyor. Her maddede bir parmak kapanıyor.", then="n18")
N(d, "n18", RIF, "Birinci madde: ölçü bellidir. İkinci madde: itiraz usulü bellidir. Üçüncü madde: ölçüsüz tartı bu pazardan kalkar.", then="n19")
N(d, "n19", NAR, "Süleyman halkaya girmez, kıyısında durur. İkisi de aynı terazinin kefesine bakıyor: biri elinden tartıyor, biri kâğıdından.",
  then="n20")
N(d, "n20", SUL, "Tartı doğru olur, Rıfat Bey; tartan eğri olursa? Kefe tartar, adaleti kefe kurmaz.", then="n21")
N(d, "n21", RIF, "Dördüncü madde: el yanılır, kâğıt yanılmaz. Beşinci madde: kâğıt herkese aynı davranır.", then="n22")
N(d, "n22", SUL, "Herkese aynı davranır; çünkü kimseyi tanımaz. Tanımayan tartmaz, usta; sayar.", then="n23")
N(d, "n23", RIF, "Altıncı madde: adalet, tanımamaktır. Tanıdığına kıyak geçen terazi, tanımadığını ezer. Yedinci madde: ezilen, tanınmayandır.",
  then="n24")
N(d, "n24", NAR, "Rıfat bunu inanmış bir adamın sıkıntısıyla söylüyor; kefeden gözünü ayırmıyor. Süleyman karşılık veremez: cümlenin yarısı doğru.",
  then="n25")
N(d, "n25", NAR, "Tahtaya yeni bir ilan çakılıyor: kırk iki ad, her adın yanında kırmızı bir çentik. Başlık tek sözcük: KEFİLSİZ.",
  eff=[clue("clue_kefilsiz_ilan")], then="n26")
N(d, "n26", RIF, "Sekizinci madde: kefilsiz esnaf pazarda tezgâh açamaz. Dokuzuncu madde: kefilsizin ölçüsü alınmaz.", then="n27")
N(d, "n27", NAR, "Halkanın kıyısındasın; bir söz edebilirsin ya da yalnız dinler, tanıklık edersin.",
  ch=[C("Ölçü kimin? Kâğıtta imza yok.", "n28a", tone="hikmet"),
      C("Kefilsizin çocuğu da pazarlık eder, efendi. Onları tezgâhsız mı bırakacaksınız?", "n28b", tone="merhamet"),
      C("İtiraz yazılıysa, yazı hangi kapıya gider?", "n28c", tone="kurnazlik"),
      C("Ahi’nin kapısı ilandan önce açıldı; ilan kimseyi kapıdan çeviremez.", "n28d", tone="yigitlik"),
      C("Dinlemekle yetin.", "n29")])
N(d, "n28a", RIF, "On birinci madde: imza sorulmaz. Ölçü, yazanın değil, uygulayanın adıyla anılır; uygulayan benim.", then="n29")
N(d, "n28b", RIF, "On ikinci madde: çocuk, ana babasının ölçüsünü taşır. Üzgünüm; madde böyle.", then="n29")
N(d, "n28c", RIF, "Yazı bana verilir; ben iletirim. Nereye gittiği, ölçünün değil, kâğıdın meselesi.", then="n29")
N(d, "n28d", RIF, "On üçüncü madde: kapıyı ilan değil, ruhsat açar. Ruhsatınız var mı?", eff=[trait("yigitlik", 2)], then="n29")
N(d, "n29", NAR, "Halkanın ucunda, tezgâhının arkasında genç bir kadın tiftik topuna sarılmış; maddelerin her birinde kaşı biraz daha yükseliyor.",
  then="n30")
N(d, "n30", SEL, "Tiftik gibi insan: taranmadan yumuşamaz. Bu maddeler beni tarıyor; bakalım yumuşar mıyım.", then="n31")
N(d, "n31", SEL, "Selma’yım. Tiftik satarım; dert sorma, iş sor. Dert dediğin işin yanında durmaz.",
  ch=[C("Tiftik alırım; omzun yorgun görünüyor.", "n32a", tone="merhamet"),
      C("Rıfat Bey’in ölçüsü tezgâhına ne yapar?", "n32b", tone="hikmet")])
N(d, "n32a", SEL, "Omzum tiftikten yorulmaz. Ama alırsan iş döner, iş dönerse dert uyur. Yarım top yeter.", eff=[rel(SEL, 3)], then="n33")
N(d, "n32b", SEL, "On iki arşını on bire düşürür; kâr da tiftik gibi inceleşir. Söyleme, ben bakarım.", then="n33")
N(d, "n33", NAR, "Pazarın kenarında sırtını duvara vermiş bir genç, defterini dizine yaslamış; gelene geçene yazılı kâğıt uzatıyor.",
  then="n34", scene=("3", "Kerem’in yol notları"))
N(d, "n34", KER, "Yol notu, gezgin: her han bir hikâyenin ortasında kurulmuş, gezgin ortasından geçer. Biri bedava, ikincisi şerefime.",
  ch=[C("Bedava ise ikisini de alırım.", "n35a", tone="kurnazlik"),
      C("Bu notları kim için yazıyorsun?", "n35b", tone="hikmet"),
      C("Yol notuyla mı geçiniyorsun?", "n35c", tone="merhamet")])
N(d, "n35a", KER, "Güzel pazarlık: bedavayı aldın, şerefi ödedin. Ben de ikisini de yazdım.", then="n36")
N(d, "n35b", KER, "Yol için. Yol okumaz ama unutmaz; ben unutulmasın diye yazarım.", then="n36")
N(d, "n35c", KER, "Notla, kâğıtla, dostlukla. En çok dostlukla; ama dostluk pazarda pahalı.", then="n36")
N(d, "n36", NAR, "Kerem krem renkli, cilalı gibi parlayan ince bir kâğıda iki satır yazar, katlayıp uzatır. Mürekkebi daha kurumamış.", then="n37")
N(d, "n37", KER, "Yol notu: Haymana geçidi kapalı. Kervancı Mehmet o yolu sayar; han avlusunda bulursun. Kefilsizlerin sırası Mehmet’e kadar uzar.",
  eff=[cue("kerem_not")], then="n38")
N(d, "n38", KER, "Aynı yöne gidiyoruz gibi, gezgin. Neden birlikte gitmeyelim?",
  ch=[C("Önce notun doğru çıksın; sonra konuşuruz.", "n39a", tone="hikmet"),
      C("Yalnız yürümek yorar. Düşünürüm.", "n39b", tone="merhamet"),
      C("Yarın konuşuruz.", "n39c")])
N(d, "n39a", KER, "Adil. Doğru çıkmazsa not benden, hata senden değil.", then="n40")
N(d, "n39b", KER, "Düşün. Düşünmek senin işin; ben yazarım.", then="n40")
N(d, "n39c", KER, "Yarın kapıdayım. Çoğu zaman kapının önündeyim.", then="n40")
N(d, "n40", NAR, "Cebindeki not hafif; taşıdığın şey ağır: kırk iki ad, kırmızı çentikler, bir terazi, bir kâğıt.", eff=[done("sp_08_ankara_kalesi")])

# =====================================================================================================
# PERDE 9 — Bozkırın Borç Defteri (solo-belge: Mehmet; Defne’nin toniği; Karar D05)
# =====================================================================================================
d = new("dlg_sp09_borc_defteri", "sp09", MEH, "sp_09_borc_defteri", "Bozkırın Borç Defteri", "node_ankara", "n01",
        "Solo-belge: defter sesli sayılır, yazılmayan sayfa sezdirilir; Murad’ın görüldüğü söylentisi; Defne’nin toniği; Karar D05 (Kerem yoldaşlığı).")
N(d, "n01", NAR, "Ankara hanının avlusunda tek lamba yanıyor. Kervancı Mehmet kalın cildli bir defteri dizlerine yaymış; parmağı satırları sayıyor.",
  then="n02", scene=("1", "Mehmet’in defteri"))
N(d, "n02", MEH, "Gel dost, otur. Kâr-zarar basit: ödemediğim borç, yazmadığım şeydir. Bugün yazdıklarımı sesli sayacağım.", then="n03")
N(d, "n03", MEH, "Birinci sayfa: kefilsiz kalan aileler. Bir, iki, üç… otuz yedi. Otuz yedi aile, yüz altmış üç kişi; ikinci kez sayıyorum, eksilen yok.",
  then="n04")
N(d, "n04", NAR, "Satır sonlarında ince kırmızı çentikler var. Mehmet her çentikte parmağını bir an durduruyor; saymak bir tür dua gibi.",
  ch=[C("Bu aileler neden kefilsiz kaldı?", "n05a", tone="hikmet", once=True),
      C("Birinden başla, Mehmet. Adlarıyla oku.", "n05b", tone="merhamet", once=True),
      C("Bu defterin bir değeri olmalı. Satılık mı?", "n05c", tone="kurnazlik", once=True),
      C("Devam et, Mehmet.", "n06")])
N(d, "n05a", MEH, "Kefilleri düştü: biri öldü, biri taşındı, biri ‘hastalandı’. Kefili düşenin ruhsatı da düşer.", then="n05a2")
N(d, "n05a2", MEH, "Ruhsatsız kervan geçidi geçemez; geçemeyen borçlanır; borçlanan kefil bulamaz. Döngü böyle kapanır.", then="n04")
N(d, "n05b", MEH, "Kerim oğlu Hasan: kilimci, beş çocuk. Kefili kışın öldü. Çentik kırmızı.", then="n05b2")
N(d, "n05b2", MEH, "Ayşe Hatun: dul hancı. Kapısına kazma indi: ‘ruhsatsız han, han değildir.’ Çentik kırmızı.", then="n05b3")
N(d, "n05b3", MEH, "Sarı Yusuf: katırcı, iki katır, bir oğul. Oğul Kurtlara katılmış; katırlar hâlâ kervanın arkasından yürür. Çentik… kırmızı.",
  then="n04")
N(d, "n05c", MEH, "Defter satılmaz; ödenir. Ama okunur. Oku, sonra söyle: kâr kimde, zarar kimde?", then="n04")
N(d, "n06", MEH, "Bozkırda ‘Kurtlar’ derler bunların bir kısmına. Eskiden hepsi kervancıydı: ruhsatları, kefilleri vardı. Düzen onları kapı dışı etti.",
  eff=[clue("clue_borc_defteri")], then="n07")
N(d, "n07", NAR, "Bir sayfada ‘Conti ve Ortakları’: Venedik kâğıdı, on iki top, filigranı çapa; imza Matteo Conti. Kenarda kekik kokulu mürekkeple rotalar.",
  then="n08")
N(d, "n08", MEH, "Conti, Murad’ın ortağıydı; hâlâ mıdır, bilmem. Bir de yazmadığım bir sayfa var. Yazmadığımı hesaba katarım, deftere geçirmem.",
  ch=[C("O sayfada ne var, Mehmet?", "n09", tone="hikmet"),
      C("Kimi korumak için yazmıyorsun?", "n09", tone="merhamet")])
N(d, "n09", MEH, "Altı ay önce Tuz Gölü hanındaydım. Kapı açık, sofrada altı kâse, hiçbiri dolu değil. Geçit kapalıydı.", then="n10",
  scene=("2", "Tuz Gölü hanı"))
N(d, "n10", MEH, "Ambarda elli altı dirhem pamuk, odada bir adam, hancıdan geriye bir kayıp: üçünü de saydım. Adam tek mum yakmıştı; mum kekik kokuyordu.",
  then="n11")
N(d, "n11", MEH, "Sırtını gördüm, yüzünü değil. Elinde demirci nasırı vardı; pencere taşına üç vuruş, bir bekleyiş vuruyordu.", then="n12")
N(d, "n12", NAR, "Üç vuruş, bir bekleyiş. Bu ritmi bir yerden biliyorsun: Dursun’un örsünden. Mehmet’in sesi bir an defterden ayrılır.",
  ch=[C("Murad mıydı?", "n13a", tone="hikmet"),
      C("Üç yıl sonra bunu söylemek kolay olmamış.", "n13b", tone="merhamet"),
      C("Bunu başka biri duydu mu?", "n13c", tone="kurnazlik")])
N(d, "n13a", MEH, "Yüzünü görmedim; yazmadım. Emin olmadığım şeyi deftere geçirmem. Ölü saydığın bir adamı yazarsan, onu ikinci kez öldürürsün.",
  then="n14")
N(d, "n13b", MEH, "Kolay olsaydı yazardım. Kâr-zarar basit: söylersem bir şey kaybederim; susarsam bir adam daha kaybolur.", then="n14")
N(d, "n13c", MEH, "Duyan olmadı. Duyarlarsa mahzene kazma iner; defterime de bir kırmızı çentik.", then="n14")
N(d, "n14", NAR, "Üç yıldır yas diye taşıdığın şey bir an ağırlığını değiştirir. Heybendeki pusula kapağı, bir kez, sanki ağırlaşır.", then="n15")
N(d, "n15", NAR, "Avlu kapısından bir kekik kokusu girer: Defne, koluna astığı sepette mantarı yeşil iple sarılı küçük şişeler.", then="n16",
  scene=("3", "Defne’nin toniği"))
N(d, "n16", DEF, "Seni burada bulacağımı bilmiyordum; hoş buldum. Yolda kekik toplamak da bir iş oldu.", then="n17")
N(d, "n17", DEF, "Bu şişe Selma’nın babasına. Yatağından kalkamıyor; kapıya bırakma, elden ver.", then="n18")
N(d, "n18", NAR, "Şişeyi elinde çevirirsin. Mantarın kokusu, pusula kapağının altından gelen kekik kokusuyla aynı.",
  eff=[clue("clue_defne_tonik")],
  ch=[C("Bu tonik senin mi, Defne?", "n19a", tone="hikmet", once=True),
      C("Selma’nın babası ne zamandır yatıyor?", "n19b", tone="merhamet", once=True),
      C("Bu koku kapakta da var; seni nereden tanıyorum acaba?", "n19c", tone="kurnazlik", once=True),
      C("Şişeyi Selma’ya iletirim.", "n20")])
N(d, "n19a", DEF, "Kekik bir ilaçtır; ilacın sahibi olmaz. Elden ele geçer.", then="n18")
N(d, "n19b", DEF, "Üç kış. Bunu sormanı istemiyordum; sormana da kızmıyorum.", then="n18")
N(d, "n19c", DEF, "Kekik de seni tanıyor. Ötesini sonra konuşuruz; şimdi çorba var.", then="n18")
N(d, "n20", NAR, "Avlu kapısında yol tozlu bir gölge: Kerem. Gülümseyerek yaklaşıyor, defteri koltuğunun altında.", then="n21",
  scene=("4", "Kerem’in teklifi"))
N(d, "n21", KER, "Dinlemedim, dinlemedim; kapının önündeydim ama dinlemedim. Yol notu: kapının önü hanın en doğru yeridir.", then="n22")
N(d, "n22", KER, "Haymana’ya yürüyeceksen yürüyoruz demektir. Kâtip yanında yük değil, kalemdir. Bir yoldaş ister misin?",
  ch=[C("Yürüyelim, Kerem. (Bedel: kalemi her gördüğünü yazar.)", "n23a", tone="merhamet",
        eff=[flag("flag_kerem_yoldas"), trait("merhamet", 6), rel(KER, 5)]),
      C("Yolu yalnız yürüyeceğim. (Bedel: yükü de yolu da tek başına.)", "n23b", tone="hikmet",
        eff=[flag("flag_kerem_reddedildi"), trait("hikmet", 6)])])
N(d, "n23a", KER, "Anlaştık. Ben yazarım, sen yürürsün; yol bizi biraz ödeşir.", then="n24")
N(d, "n23b", KER, "Yalnız yürümek bir tercihtir; saygı duyarım. Yol herkesindir, gezgin; ben de o yoldayım.", then="n24")
N(d, "n24", MEH, "Bu akşam sesli saydığımız yük kâr çıktı: yüz seksen akçe, dinleyenin payı. Haymana, Aksaray, Ürgüp, Göreme: rotalarım.",
  eff=[gold(180), unlock("node_haymana"), unlock("node_aksaray_kervansaray"), unlock("node_urgup"), unlock("node_goreme")], then="n25")
N(d, "n25", MEH, "Bir şey daha: defteri sana verirsem kefilim kim olur? Düşün.", then="n26")
N(d, "n26", NAR, "Defter kapanır; satır sonlarındaki kırmızı çentikler kapağın altında kalır. Lamba bir an titrer.", eff=[done("sp_09_borc_defteri")])

# =====================================================================================================
# PERDE 10 — Kızıl Ölçü (Karar D04: kefilsiz aile; topluluk kipi; üç hilal filigranı)
# =====================================================================================================
d = new("dlg_sp10_kizil_olcu", "sp10", RIF, "sp_10_kizil_olcu", "Kızıl Ölçü", "node_ankara", "n01",
        "Topluluk: Rıfat madde madde, Süleyman atasözüyle; Karar D04 (sığındır / kefil ol / bildir); Kerem’in defterinde üç hilal filigranı.")
N(d, "n01", NAR, "Ahi loncasının geniş odasında kırmızı mum yanıyor; esnaf duvar dibinde sıralanmış, şapkalar ellerde.", then="n02",
  scene=("1", "Rıfat’ın tebliği"))
N(d, "n02", NAR, "Rıfat Bey masanın başında, ölçü kaplarını tek tek parmağıyla sayıyor; her kabın kenarında taze bir kırmızı mum damlası.", then="n03")
N(d, "n03", RIF, "Birinci madde: lonca ölçüleri bugünden itibaren Kızıl Ölçü’dür. İkinci madde: eski ölçüyle tartan esnafın ruhsatı iptal edilir.", then="n04")
N(d, "n04", SUL, "Ölçü elde doğar, Rıfat Bey; kâğıtta yalnız yazılır. İcazeti ruhsata çevirmem.", then="n05")
N(d, "n05", RIF, "Üçüncü madde: icazet ayrı, ruhsat ayrı. Dördüncü madde: ruhsatsız lonca, lonca değildir; topluluktur.", then="n06")
N(d, "n06", SUL, "Kırk yıldır bu odada ocak yanar. Topluluk dediğin, ocağın etrafına dizilen insandır; ocak ruhsat sormaz.", then="n07")
N(d, "n07", RIF, "Beşinci madde: ocağın külü ölçü değildir. Altıncı madde: ölçüsüz esnaf, ilk dolandırıcıya karşı korunmasızdır.", then="n08")
N(d, "n08", SUL, "Korunmak ile kayıt altına alınmak ayrı iş, Rıfat Bey. Kayıt altındakini bulmak kolay; korumak ise zordur.", then="n09")
N(d, "n09", NAR, "Köşede Kerem defterine bir şey yazıyor; kimseyi kızdırmadan, kalemi kâğıdın üstünde hiç ses çıkarmadan.", then="n09b")
N(d, "n09b", KER, "Madde numaralarını yazıyorum, Rıfat Bey; kaçıncıya kadar gideceksiniz? Defterimde yer ayırayım.", then="n09c")
N(d, "n09c", RIF, "Kırk dokuzuncuya. Elli madde olursa kimse okumaz; kırk dokuz olursa herkes sayar.", then="n10")
N(d, "n10", NAR, "Tebliğin altında kırmızı mum mührü: düz, parmaksız bir avuç izi. Mahmut’un makbuzundaki ruhsat damgasının aynısı; yalnız rengi kızıl.",
  eff=[clue("clue_kizil_olcu")], then="n11")
N(d, "n11", RIF, "Yedinci madde: itiraz yazılıdır; yazı Başkâtiplik’e gider. Sekizinci madde: kimse Başkâtiplik’in adını sormaz.", then="n12")
N(d, "n12", SUL, "Eline, beline, diline sahip olan, kâğıda da sahip olur. Kâğıt ona sahip olmaz.", then="n13")
N(d, "n13", NAR, "Kapı çalınır. Tokmakla değil, avuç içiyle: bir el, kapının tahtasına çekinerek vuruyor.", then="n14", scene=("2", "Sığınma talebi"))
N(d, "n14", NAR, "Eşikte yüzü yol tozu ve kar suyuyla karışmış bir kadın: kucağında bir bebek, eteğinde on yaşlarında bir oğlan.", then="n15")
N(d, "n15", NAR, "‘Bir gece,’ der kadın. ‘Yalnız bir gece, ocağın yanında. Adım Hanife; bu Yakup, bu da Nur.’ Soyadı yok; kefili de yok.", then="n16")
N(d, "n16", RIF, "Dokuzuncu madde: kefilsizi barındıran, kefilsizin borcunu üstlenir. Onuncu madde: bildirmeyen, ortak sayılır.", then="n17")
N(d, "n17", NAR, "Kadın bu cümleleri ilk kez duymuyor; başını eğiyor. Yakup annesinin eteğini bırakmıyor. Odada tokmak sesi bile susmuş.", then="n18")
N(d, "n18", SUL, "Kural taştır, usta. Eşikten kimse çevrilmez derler; kapıyı da kapatırlar. Çevrilenin adı külde kalır.", then="n19")
N(d, "n19", SUL, "Yük ya loncanın olur ya senin. Kararı sen ver; ben kefeye bakarım.", then="n20")
N(d, "n20", NAR, "Süleyman sana bakmıyor; terazinin kefesine bakıyor. Eli sakalında değil, külün kenarında duruyor. Yakup ağlamaya hazırlanıyor, vazgeçiyor.",
  ch=[C("Sığınsınlar. (Bedel: lonca baskı altında kalır.)", "n21a", tone="merhamet",
        eff=[flag("flag_kefilsiz_siginak"), trait("merhamet", 8), rel(SUL, 5)]),
      C("Kefil olurum. (Bedel: avucumda ak damga; yük görünür.)", "n21b", tone="hikmet",
        eff=[flag("flag_kefilsiz_kefil"), trait("hikmet", 8)]),
      C("Kapıda kefilsiz bir aile var; bildiriyorum. (Bedel: Süleyman’ın güveni.)", "n21c", tone="kurnazlik",
        eff=[flag("flag_kefilsiz_ihbar"), trait("kurnazlik", 8)])])
N(d, "n21a", NAR, "Kadın eşikten içeri girer; sessizce, ses çıkarmak da bir borçmuş gibi. Yakup ayakkabılarıyla ocağın taşına oturur.", then="n21a2")
N(d, "n21a2", NAR, "Süleyman kendi çorbasını Yakup’un eline verir. Külün kenarındaki elini çeker; bu gece o külde yeni bir ad yok.", then="n21a2b")
N(d, "n21a2b", NAR, "Hanife adını sorar; söylersin. Kadın bir kez tekrar eder, unutmamak ister gibi. Bebek ocağın sıcağında ilk kez uyur.", then="n21a3")
N(d, "n21a3", RIF, "Not alındı: lonca barınak olmuştur. On birinci madde: barınak denetlenir. Madde madde hesap sorulacak.", then="n22")
N(d, "n21b", NAR, "Hagop’un sözünü hatırlarsın; aynı sırayla söylersin: rızan var, bedelini biliyorsun, ahit bozulursa ödeyecek olan sensin.", then="n21b2")
N(d, "n21b2", NAR, "Avucunun ortasında, yaşam çizgisinin üstünde süt rengi bir iz belirir. Elini cebine saklarsın; iz saklanmaz.",
  eff=[cue("ak_damga_oyuncu")], then="n21b3")
N(d, "n21b3", SUL, "Duydum. Yük görünürse yük olur, usta; saklasan da ağırlığı azalmaz. Eline sahip ol.", then="n21b4")
N(d, "n21b4", KER, "Yazdım. Şahidim.", then="n21b5")
N(d, "n21b5", RIF, "Kefalet yazıldı. On ikinci madde: kefilin borcu, kefilindir. Ailenin adı kayıtlı değildir; kefilin adı kayıtlıdır.", then="n21b6")
N(d, "n21b6", NAR, "Hanife ‘Neden?’ diye sorar; ağlamıyor, yalnız soruyor. Verdiğin cevabı yalnız sen ve o bilirsiniz. Yakup annesinin eteğini bırakır.",
  then="n22")
N(d, "n21c", RIF, "Aferin. Bildiren korunur. On üçüncü madde: kayıtlı kefilsiz, kayıtsız kefilsizden iyidir. Kızıl Ölçü’nün yurdunda üç yatak var.",
  then="n21c2")
N(d, "n21c2", NAR, "Hanife başını kaldırmaz. Süleyman yüzünü ocağa çevirir; külün kenarındaki eli bir şey yazıyor gibi kımıldar.", then="n21c3")
N(d, "n21c3", NAR, "Yakup gözünü senden ayırmıyor. Ağlamıyor; ağlamayı öğrenmiş çocukların bakışı bu. O bakışı bir süre taşıyacaksın.", then="n21c4")
N(d, "n21c4", NAR, "Kapıdan çıkarlarken Hanife durur, sana bakmadan bir şey söyler: ‘Bildirdiğin kişiyi unutma; o seni unutmayacak.’", then="n22")
N(d, "n22", NAR, "Oda dağılırken Kerem defterini pencerenin ışığına çevirir. Işık sayfadan geçince kâğıdın içinde soluk bir iz belirir: iç içe üç hilal.",
  eff=[clue("clue_kerem_kagit")], then="n23", scene=("3", "Kerem’in defteri"))
N(d, "n23", NAR, "Kerem seni gördüğünü fark eder; defteri usulca kapatıp gülümser.",
  ch=[C("Defterinin kâğıdı güzel. Nereden?", "n24a", tone="hikmet"),
      C("Yazdıkların o aileye zarar verir mi?", "n24b", tone="merhamet"),
      C("Bir şey sormadan geç.", "n25")])
N(d, "n24a", KER, "Galata’dan. Kâğıdın iyisi yol notunu da taşır; kötüsü yolda dağılır.", then="n25")
N(d, "n24b", KER, "Unutulmasın diye yazıyorum. Unutulan, kefilsizden de kefilsizdir.", then="n25")
N(d, "n25", SUL, "Sığınan kapıdan çevrilmez; ama kapıyı da kapatırlar. Bu kış uzun, usta. Tebliğe tanıklık edenin payı doksan akçe; alırken sayma.",
  eff=[gold(90)], then="n26")
N(d, "n26", NAR, "Lonca kapısı arkandan kapanır. Kırmızı mum kokusu içeride, kar kokusu dışarıda kalır.", eff=[done("sp_10_kizil_olcu")])

# =====================================================================================================
# PERDE 11 — Konya Kervan Köprüsü Kerestesi (kapı: 5 çam odunu; Selma’nın babası)
# =====================================================================================================
d = new("dlg_sp11_kopru_kerestesi", "sp11", SEL, "sp_11_kopru_kerestesi", "Konya Kervan Köprüsü Kerestesi", "node_ankara", "n01",
        "Çam odunu teslimi (5, tüketilir); Ahi köprüyü loncaya bağlar; Selma’nın babası: ak damga ve yatak bedeli makbuzu; sq_gece_sifasi ve q_ustalik_dokuma teklifleri.")
N(d, "n01", NAR, "Selma’nın tezgâhında tiftik topları yığılmış; sevkiyat çuvalları kapıda, geçit kapalı. Selma bir yandan tarıyor, bir yandan sayıyor.",
  then="n02", scene=("1", "Selma’nın tezgâhı"))
N(d, "n02", SEL, "Yirmi çuval, on bir gündür kapıda. İş kumaş gibidir: çözgü kopmadan atkı tutmaz. Burada çözgü yol, atkı biziz.", then="n03")
N(d, "n03", MEH, "Kâr-zarar: yirmi çuval, on bir gün bekleme, çuval başına iki akçe zarar. Konya yolundaki kervan köprüsü bahar suyuna yenildi.", then="n04")
N(d, "n04", SEL, "Köprü çamdan olur. Süleyman Usta’nın loncası beş kütük bekliyor; ormanda çam bol, kütüğü kesen köprüyü de kesmiş olur.",
  ch=[C("Beş kütük çam odunu getirdim. (5 çam odunu)", "n05", cond=c_item("item_cam_odunu", 5), lock="[5 çam odunu gerekir]"),
      C("Henüz değil.", "n04x")])
N(d, "n04x", SEL, "Beşini getir; geçit bekler, tiftik bekler. Ben de beklerim, başka çarem yok. Tezgâh yerinde.", eff=[bekle()])
N(d, "n05", NAR, "Beş kütüğü tezgâhın önüne sıralarsın; reçine kokusu tiftik kokusuna karışır. Süleyman gelir, kütüklere parmak vurur.",
  eff=[take("item_cam_odunu", 5)], then="n06", scene=("2", "Çam odunu teslimi"))
N(d, "n06", SUL, "Çam, damarı düz olanı seçer; eğri kütük suyun ilk sınavında kırılır. Bunlar düz. Kimin eli?",
  ch=[C("Gövdeyi dinleyerek kestim; her biri farklı ses verdi.", "n07a", tone="hikmet"),
      C("Yamaçtaki köylülerle birlikte; yarısını onlar taşıdı.", "n07b", tone="merhamet"),
      C("En kolay yerdeki en düz ağaçları seçtim.", "n07c", tone="kurnazlik"),
      C("Hepsini tek başıma taşıdım.", "n07d", tone="yigitlik")])
N(d, "n07a", SUL, "Ses veren ağaç, söz veren insan gibidir; yalnız bilene söyler.", then="n07e")
N(d, "n07b", SUL, "Yükü bölen yolu da kısaltır. Köprüyü kuracak olanlar da böyle yapacak.", eff=[rel(SUL, 2)], then="n07e")
N(d, "n07c", SUL, "Kolay yolu bulmak da hünerdir; yalnız köprü kolay yoldan kurulmaz, usta.", then="n07e")
N(d, "n07d", SUL, "Köprü bir elin işi değil; ama ilk kütüğü kaldıran el hep tek eldir.", then="n07e")
N(d, "n07e", SUL, "En kalın kütüğe ‘kefil kütük’ derler: ötekiler ona yaslanır. O çatlarsa köprü çatlar; o dayanırsa köprü yürür.", then="n08")
N(d, "n08", SUL, "Köprü loncanın olacak, geçit herkesin. Eline, beline, diline sahip olanın köprüsü, başkasının kapısıdır; Ahi’nin şartı bu.", then="n09")
N(d, "n09", MEH, "Beş kütük, iki yüz on akçe: lonca köprü fonundan. Kâr bizde, ad ortakta. Konya, Niğde, Karapınar hatlarını da haritana çizdim.",
  eff=[gold(210), unlock("node_konya"), unlock("node_nigde"), unlock("node_karapinar")], then="n10")
N(d, "n10", SUL, "Köprü bitince Selma’nın sevkiyatı da geçer. Üç düğüm deseni bir kilim ister; kilimi Selma öğretir.",
  eff=[startq("q_ustalik_dokuma")], then="n11")
N(d, "n11", SEL, "Çam için sağ ol. İş konuşacağız; yürürken. Tezgâhı komşuya emanet ettim.", then="n12", scene=("3", "Selma’nın babası"))
N(d, "n12", NAR, "Ankara Şifaiyesi’nin uzun koğuşu: taş duvarlar, yarım ışık, iki sıra yatak. Çoğu yatakta bir gövde; hiçbiri horlamıyor.", then="n13")
N(d, "n13", SEL, "Babam. Üç kıştır böyle. Çorba içtiğinde gülümser; beni tanıdığı için mi, çorba sıcak olduğu için mi, bilmiyorum.",
  then="n14")
N(d, "n14", NAR, "Yaşlı adamın elleri yorganın üstünde, avuçları açık. Sağ avucunda soluk, süt rengi bir iz. Bir yerden tanıdık; nereden, çıkaramazsın.",
  then="n15")
N(d, "n15", SEL, "Her sabah iki iş var: tiftik taramak, babamın ellerini ovmak. İkincisini de iş sayıyorum; yoksa taşıyamam.", then="n15b")
N(d, "n15b", SEL, "Taramayı bana o öğretti: ‘Kıl da tel de aynı yöne yatmadan yumuşamaz.’ Şimdi ben tarıyorum, o yatıyor; yön aynı.", then="n16")
N(d, "n16", NAR, "Yatağın başucunda tahta bir levha, üstünde bir kâğıt: Ankara Şifaiyesi — Yatak Bedeli. Altında rakamlar, kırmızı bir çentik.",
  eff=[clue("clue_selma_baba")],
  ch=[C("Defne gönderdi. (Tonik şişesini uzat.)", "n16a", tone="merhamet", cond=c_clue("clue_defne_tonik"), lock="[Defne’nin toniği gerekir]"),
      C("Makbuza bakabilir miyim?", "n16b", tone="hikmet"),
      C("Bedeli kim ödüyor?", "n16c", tone="kurnazlik")])
N(d, "n16a", SEL, "Defne mi? Kekik kokusundan tanırım; bu şişe babama ilk kez gelmiyor. Kim gönderdiyse, bilerek göndermiş.", eff=[rel(SEL, 3)],
  then="n17")
N(d, "n16b", SEL, "Bak. Aylık on iki akçe; bir ay geciktirirsen alt koğuşa. Kâğıt, kâğıttır; babam kâğıttan bir şey anlamaz.", then="n17")
N(d, "n16c", SEL, "Ben. Her ay. Kâğıdın üstünde yazan kadarını; yazmayanı da.", then="n17")
N(d, "n17", SEL, "Bu ay yatak bedelini ödeyemezsem babam alt koğuşa alınırmış. Kür için üç demet dağ kekiği gerek; ucuz, ama bende yok.",
  ch=[C("Kekiği getiririm. (Görev: 3 dağ kekiği)", "n18a", tone="merhamet", eff=[startq("sq_gece_sifasi")]),
      C("Şimdi değil; ama aklımda.", "n18b", eff=[pendq("sq_gece_sifasi")])])
N(d, "n18a", SEL, "Tiftik bir elden yumuşamaz ama bir elden başlar. Teşekkür ederim; dert yazmam, iş yazarım: kekik, üç demet.", eff=[rel(SEL, 3)],
  then="n19")
N(d, "n18b", SEL, "Anlaşıldı. Kürün kekiği bekler; babam da bekler. İş anlatırım, ben beklemeyi bilirim.", then="n19")
N(d, "n19", NAR, "Selma babasının elini kaldırıp bir tiftik parçasını avucuna yerleştirir. Parmaklar kımıldamaz; yüzü, bir an, çorba içmiş gibi yumuşar.",
  eff=[done("sp_11_kopru_kerestesi")])

# =====================================================================================================
# PERDE 12 — Hıdırellez (şenlik; dört dilek; ikili: Defne ve Kerem — kalp 30)
# =====================================================================================================
d = new("dlg_sp12_hidirellez", "sp12", SUL, "sp_12_hidirellez", "Hıdırellez", "node_ankara", "n01",
        "Şenlik Perde’si (çatışmasız): dilek ağacı (4 huy, 4 bayrak); Kurtların elçisi; akşam ateşi: Defne ve Kerem (ilişki eşiği 30); Kerem’in ‘ayrıntı çoğaltma’ ipucu ilk kez.")
N(d, "n01", NAR, "Hıdırellez sabahı. Ankara surlarının dibinde şenlik kurulmuş: gül dalları, kuzu kokusu, rüzgârla dalgalanan renkli bezler.",
  eff=[cue("hidirellez_sabah")], then="n02", scene=("1", "Dilek ağacı"))
N(d, "n02", SUL, "Hıdır payı, usta: ocağın dışında yenen ilk lokma. Bugün ne dilersen yıl onu hatırlar; dilek bezi bir yıl dalda kalır.", then="n03")
N(d, "n03", NAR, "Dalda yüzlerce bez: kimi solmuş, kimi taze. Çocuklar ateşin üzerinden atlıyor; Selma bir tiftik şerit, Defne bir kekik dalı bağlıyor.",
  then="n04")
N(d, "n04", SEL, "Bez bağlarken eşya dilemezler, usta; huy dilerler. Dilek, hangi huyu en çok istediğinin sözüdür. Seninki ne olacak?",
  ch=[C("Kimseye boyun eğmeyen kollar.", "n05a", tone="yigitlik", eff=[flag("flag_dilek_yigitlik"), trait("yigitlik", 3)]),
      C("Doğruyu yanlıştan ayıran bir göz.", "n05b", tone="hikmet", eff=[flag("flag_dilek_hikmet"), trait("hikmet", 3)]),
      C("Kimsenin yükünü yalnız bırakmayan eller.", "n05c", tone="merhamet", eff=[flag("flag_dilek_merhamet"), trait("merhamet", 3)]),
      C("Hiçbir kapıda tıkanmayan bir akıl.", "n05d", tone="kurnazlik", eff=[flag("flag_dilek_kurnazlik"), trait("kurnazlik", 3)])])
N(d, "n05a", SUL, "Kol kuvveti de bir ahittir, usta; ahit unutulmaz. Bezi sıkı bağla.", then="n06")
N(d, "n05b", SUL, "Göz yanılır; ama yanıldığını bilen göz yanılmaz. Güzel dilek.", then="n06")
N(d, "n05c", SEL, "Yük paylaşılırsa tiftik gibi hafifler. Ben de aynısını bağladım; kimseye söyleme.", then="n06")
N(d, "n05d", KER, "Akıl kapıyı bulur; ardında kimin beklediğini sormak da ona düşer. İyi dilek, gezgin.", then="n06")
N(d, "n06", NAR, "Bezi dala bağlarsın. Rüzgâr bir an durur; bez kımıldamadan bekler. Bu dilek yıl dönene dek orada kalacak.", then="n07")
N(d, "n07", NAR, "Şenliğin ortasında çalı gibi sert yüzlü biri beliriyor; omzunda Bozkır Kurtları’nın üç çizgi işareti.", then="n08",
  scene=("2", "Kurtların elçisi"))
N(d, "n08", NAR, "Elçi çevreye bakar, yalnız sana konuşur: ‘Geçidi açan kefilini gösterir.’", eff=[clue("clue_kurt_izi")], then="n09")
N(d, "n09", SUL, "Kefilini gösterir. Kurt dilinin bu kadarı yeter, usta; kalanını Haymana’da öğrenirsin. Eline, beline, diline sahip ol.",
  ch=[C("Kefil dediği geçidin kefili mi, benim mi?", "n10a", tone="hikmet"),
      C("Elçiye ayran ikram edeyim; kimin adına geldiğini öğrenirim.", "n10b", tone="kurnazlik"),
      C("Haymana’ya vardığımda kapı açık olsun.", "n10c", tone="yigitlik"),
      C("Bir kâse çorba verelim; yüzü yorgun.", "n10d", tone="merhamet"),
      C("Gönlünüzce, Süleyman Usta.", "n11")])
N(d, "n10a", SUL, "Önce kendine kefil ol, usta; ardından geçide.", then="n11")
N(d, "n10b", NAR, "Elçi ayranı içmez ama kabı elinde bir süre tutar. ‘Sürünün adına,’ der; başka bir şey demez.", then="n11")
N(d, "n10c", NAR, "Elçi başını eğmez, kapıyı da vaat etmez. Gözleri bir an ateş gibi parlar.", then="n11")
N(d, "n10d", NAR, "Elçi çorbayı alır, ilk kaşığı tadarak değil, bakarak içer. ‘Kurtlar çorbayı unutmaz,’ der.", then="n11")
N(d, "n11", NAR, "Kalabalığa karışırken son sözünü bırakır: ‘Bozkırın sesi üç gün sonra Haymana’da.’", then="n12")
N(d, "n12", NAR, "Akşam ateşi yanıyor; kuzu kokusu, kemençe sesi. Herkes ateşin çevresine dağılmış; yanına oturacağın biri var.", then="n13",
  scene=("3", "Akşam ateşi"))
N(d, "n13", NAR, "Defne bir tarafta kekik ayıklıyor; Kerem öbür tarafta defterini dizinde dengeliyor. Süleyman ocağın başında sessiz.",
  ch=[C("Defne’nin yanına otur.", "n14", tone="merhamet", once=True),
      C("Kerem’in yanına otur.", "n20", tone="hikmet", once=True),
      C("Ateşten uzaklaş; yılı dinle.", "n30")])
N(d, "n14", DEF, "Kekik sıkılmaz, hafifçe ezilir; kokusu kendiliğinden gelir. İnsan da öyle.", then="n15")
N(d, "n15", DEF, "Ben de bir bez bağladım: kimse yalnız uyumasın. Neden dediğimi sorma.",
  ch=[C("Sormayacağım. Yalnız uyuyan biri mi var?", "n16a", tone="merhamet"),
      C("Kekik kokun hâlâ aynı: sıcak.", "n16b", tone="hikmet")])
N(d, "n16a", DEF, "Bunu şimdi sormanı istemiyorum. Sonra soracaksın, biliyorum.", eff=[rel(DEF, 4)], then="n17")
N(d, "n16b", DEF, "Kekik benden önce de buradaydı; ben yalnız koklamasını bilirim.", eff=[rel(DEF, 4)], then="n17")
N(d, "n17", NAR, "Çocuklar ateşin üzerinden atlıyor; kıvılcımlar bezlerin altında uçuşuyor. Defne ateşe bakıyor, sonra sana.",
  route=[dict(cond=c_rel(DEF, 30), next="n17a"), dict(cond=None, next="n17b")])
N(d, "n17a", DEF, "Gel. Üç adım geri, bir adım ileri; ateşin tam üstünde elini bırak. Bırakınca düşmezsin.", then="n17a2")
N(d, "n17a2", NAR, "Elini tutar, birlikte atlarsınız. Ateşin sıcaklığı bir an yüzünü yalar; indiğinizde ikiniz de nefes nefese kalırsınız.",
  eff=[startq("q_gonul_defne"), rel(DEF, 5)], then="n13")
N(d, "n17b", DEF, "Atlamayacağım; bu yıl değil. Ama kekiğin kokusunu al, hepsi bu. Bir dal da sana.", then="n17b2")
N(d, "n17b2", NAR, "Defne sana bir kekik dalı uzatır; yakınlık dediğin bazen bir dal kekiktir. Alırsın.", eff=[pendq("q_gonul_defne")], then="n13")
N(d, "n20", KER, "Yol notu: ateş başı sohbeti, hanın en az yazılan, en çok hatırlanan sayfasıdır. Nereden geldiğimi mi soracaktın?",
  route=[dict(cond=c_flag("flag_kerem_yoldas"), next="n20a"), dict(cond=None, next="n21")])
N(d, "n20a", KER, "Yoldaş olduk ya, bir şey ödünç vereyim: ilk kez kimseye söylemedim bunu.", then="n21")
N(d, "n21", KER, "Tokat’tan. Saat tam ikiydi — hayır, ikiyi on geçiyordu — mavi kapılı bir evin önünde, yağmur… yağmur kesiliyordu.",
  ch=[C("Saat, kapı, yağmur… Ayrıntıyı çoğaltıyorsun, Kerem.", "n22a", tone="hikmet"),
      C("O evi özlüyor musun?", "n22b", tone="merhamet")])
N(d, "n22a", KER, "Kâtibim ben; ayrıntı mesleğim. Yalan söyleyene ayrıntı kalmaz, doğru söyleyene fazla gelir.", eff=[rel(KER, 3)], then="n23")
N(d, "n22b", KER, "Evi değil… yolu. Ev yolun başladığı yerdir; ben başladığım yerde kalmadım.", eff=[rel(KER, 4)], then="n23")
N(d, "n23", NAR, "Kerem kâğıdını katlayıp sana uzatır. İlk satır ‘yol notu’; ikincisi okunmuyor, mürekkep kâğıtta fazla hızlı kuruyor.",
  route=[dict(cond=c_rel(KER, 30), next="n23a"), dict(cond=None, next="n23b")])
N(d, "n23a", KER, "Bir kız kardeşim var; yolda yazdığım her şey onun için yazılmış sayılır. Daha fazlasını söylemem; söylersem notlarım şaşar.",
  eff=[startq("q_gonul_kerem")], then="n13")
N(d, "n23b", KER, "Notum bu kadar, gezgin. Gerisini yol söyler; ben yalnız yazarım.", eff=[pendq("q_gonul_kerem")], then="n13")
N(d, "n30", NAR, "Ateşin ışığı dilek ağacına vurur. Yüzlerce bez aynı rüzgârda aynı yöne çekilir; kendi bezini bile seçemezsin.", then="n31")
N(d, "n31", NAR, "Mehmet’in avlu lambası bu gece de yanıyor; yazılmayan sayfanın seni beklediğini biliyorsun.", eff=[pendq("q_gonul_mehmet")],
  then="n32")
N(d, "n32", SUL, "Hıdır payı: kapıdan ne çıkarsa kısmettir. Seksen akçe; yarın Kapı Kilimi seni bekler, usta.", eff=[gold(80)], then="n33")
N(d, "n33", NAR, "Ateş külüne düşerken bezler sallanır. Rüzgâr kuzeyden eser: Haymana’dan.", eff=[done("sp_12_hidirellez")])

# =====================================================================================================
# PERDE 13 — Kapı Kilimi (Kapı II · Emek; kapı: terzilik ≥ 15 + Kapı Kilimi)
# =====================================================================================================
d = new("dlg_sp13_kapi_kilimi", "sp13", SUL, "sp_13_kapi_kilimi", "Kapı Kilimi", "node_aksaray_kervansaray", "n01",
        "Zanaat sınavı (Kapı II): boş han, tünel işareti (Göreme); ‘üç düğüm’ deseni; kilim çekirdeğinde Parça II (EMEK).")
N(d, "n01", NAR, "Aksaray Kervansarayı’nın taş kapısı açık; avluda tek bir kuş. Hancının levhası yerinde ama adı kazınmış.", then="n02",
  scene=("1", "Boş han"))
N(d, "n02", SEL, "Hancı ‘kayıp’ diyorlar. Kayıp, kaybedilenin kibar adıdır, usta. Ocak da soğuk; han sönmüş.", then="n02b")
N(d, "n02b", SUL, "Salih Usta bu ocağı kırk yıl söndürmedi. Söndüren eli bulmak, kapanan kapıyı açmaktan zor olabilir.", then="n03")
N(d, "n03", SUL, "Mahzene bakalım. Kazılmış izini görüyorum; yeni değil, eski.", then="n04")
N(d, "n04", NAR, "Mahzenin toprağı savrulmuş; kazma izleri düzgün, hesaplı: Heyet’in kazısı. Kuzeydoğu duvarında tebeşirle küçük bir işaret var.", then="n05")
N(d, "n05", NAR, "Bir kaya kovuğu, altında bir ok. Tebeşir eski ama silinmemiş; birinin silmeye kıyamadığı bir çizgi.",
  eff=[clue("clue_aksaray_tunel")], then="n05b")
N(d, "n05b", SEL, "Hep ‘Heyet’ diyorlar. Kim gönderdi diye soran yok; sorsam tiftik satamam, o da var.", then="n05c")
N(d, "n05c", SUL, "Soran yok; çünkü cevap yazılı gelir, yazılı gelen cevaba itiraz edilmez. Rıfat’ın maddeleri gibi.", then="n06")
N(d, "n06", SUL, "Eski bir tünelin işareti. Bozkırın altından Göreme’ye uzanır derler. Ahi çocukken duyar, ihtiyarken unutur.",
  ch=[C("Göreme’de ne var?", "n07a", tone="hikmet", once=True),
      C("Heyet burayı kazmış; neden tüneli bulamamışlar?", "n07b", tone="kurnazlik", once=True),
      C("Kilime dönelim.", "n08")])
N(d, "n07a", SUL, "Kaya, yeraltı şehri, bir de sessizlik. Orada kimse acele etmez, usta.", then="n06")
N(d, "n07b", SUL, "Aradıkları tünel değil, kapı. Ama tünel kapıya çıkar; kazıcı bunu geç öğrenir.", then="n06")
N(d, "n08", NAR, "Hanın tahta eyvanında bir dokuma tezgâhı kurulmuş. Selma tiftik yığınını yanına koymuş; Süleyman çözgü iplerini sayıyor.",
  then="n09", scene=("2", "Üç düğüm deseni"))
N(d, "n09", SUL, "Üç düğüm deseni: birinci düğüm söz, ikincisi emek, üçüncüsü iz. Söz havada kalır, emek elde, iz kilimde.", then="n10")
N(d, "n10", SEL, "Çözgü dik duran ip, atkı gelip geçen. Çözgü kefil, atkı hikâye. Taramayı ben bilirim; düğümü Süleyman Usta atar.", then="n11")
N(d, "n11", SUL, "‘Emeğimi koydum; elimin işi tanığımdır.’ Bu sözü bir kez söyledim, kırk yıl önce, bir kış gecesi.",
  ch=[C("Hagop da bu sözü anmıştı, Kapı Taşı’nın dibinde.", "n12a", tone="hikmet"),
      C("O gece neydi, Süleyman Usta?", "n12b", tone="merhamet")])
N(d, "n12a", SUL, "Hagop… eski dost. İlk üç sözü ezbere bilir; ikincisi benim kapımdır. Söz onda, emek bende; gerisi başkalarında.", then="n13")
N(d, "n12b", SUL, "Bir çıraktı. Kapıda… bu başka vakit. Kilimi dokuyalım, usta; el, anlatmadan da konuşur.", then="n13")
N(d, "n13", SUL, "Dokuma sınavı: kilim kendi çekirdeğini ister. Tiftik, el, bir de kilim.",
  ch=[C("Dokumaya hazırım. (Terzilik 15; Kapı Kilimi)", "n14", cond=AND(c_skill("tailoring", 15), c_item("item_kapi_kilimi", 1)),
        lock="[Terzilik 15 ve Kapı Kilimi gerekir]"),
      C("Önce hazırlanayım.", "n13x")])
N(d, "n13x", SUL, "El de iplik gibi; eğirilmeden sağlam olmaz. Hazır olunca gel, usta. Tezgâh yerinde.", eff=[bekle()])
N(d, "n14", NAR, "Çözgüye ilk atkıyı atarsın. Selma taraktan tutar; Süleyman söylemez, gösterir: düğüm üçte biter, ikide sıkılır.",
  eff=[take("item_kapi_kilimi", 1)], then="n15", scene=("3", "Dokuma sınavı"))
N(d, "n15", SUL, "Tut. Bırak. Sıkma. Düğüm elin ritmini ister, öfkesini değil. Üçüncü düğümde bir yol seç.",
  ch=[C("Düğümü sıkmadan önce tiftiği dinlerim.", "n16a", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Selma’ya da bir düğüm attırırım; eli iyi.", "n16b", tone="merhamet", eff=[trait("merhamet", 2), rel(SEL, 3)]),
      C("Çift iplik kullanırım; sağlam olur, vakit kazanırım.", "n16c", tone="kurnazlik", eff=[trait("kurnazlik", 2)]),
      C("Sıkı çekerim; tiftik direnmesin.", "n16d", tone="yigitlik", eff=[trait("yigitlik", 2)])])
N(d, "n16a", NAR, "Tiftik parmaklarının arasında hafifçe gerilir; düğüm kendi ritmini bulur. Süleyman bir şey söylemez ama kefeye bakmayı bırakır.",
  then="n17")
N(d, "n16b", SEL, "Beni mi? Ben yalnız tarar, düğüm atmazdım… Haydi. Usta, gözün kapalı olsun.", then="n16b2")
N(d, "n16b2", NAR, "Selma’nın düğümü eğri çıkar; kilim yine de tutar. Süleyman düğüme bakıp başını sallar: ‘Emek eğri de olsa emektir.’", then="n17")
N(d, "n16c", SUL, "Çift iplik bir kış dayanır, usta; kilim kırk kış ister. Yine de sağlam atmışsın; düğüm tutuyor.", then="n17")
N(d, "n16d", SUL, "Direnen tiftik sıkıştırılmaz, ikna edilir. Ama elin güçlü; düğüm yerinde.", then="n17")
N(d, "n17", NAR, "Üçüncü düğüm tamamlanırken kilimin ortasında bir sertlik. Çekirdek: çözgülerin arasına gömülmüş, tiftikle sarılı gri bir taş.", then="n18")
N(d, "n18", NAR, "Parça II. Yüzünde üç düğümün kabartması; kenarı pürüzsüz, uyku gibi serin.", eff=[give("item_parca_emek", 1), cue("parca_uykuda")],
  then="n18b")
N(d, "n18b", SUL, "Parça uyur. Uyuyanı yalnız kefil uyandırır; kefil de bedelini bilen biri olur.", then="n18c")
N(d, "n18c", SEL, "Taş da uyuyor demek. Babam gibi. Hayır, saçmaladım; yorgunum. Tiftiği toplayayım, iş yapınca geçer.", then="n19")
N(d, "n19", SUL, "Emek, kuraldan önce gelir; kural emeği korusun diye. Bunu ben unutmuş olabilirim, usta.", then="n20")
N(d, "n20", SEL, "Taşı tutarken eli titredi, gördün mü? Usta ağlamaz; bakışı yumuşar, tiftik gibi. Gördüm.", then="n21")
N(d, "n21", SUL, "Eline, beline, diline sahip olmak kolay; kalbine sahip olmak ustalık. Haymana’da kalbim sınanacak.", then="n22")
N(d, "n22", NAR, "Parça II avucunda, ama geçit hâlâ kapalı: Haymana’da kurtlar ve rüzgâr bekliyor.", eff=[gold(120), done("sp_13_kapi_kilimi")])

# =====================================================================================================
# PERDE 14 — Bozkır Geçidi (1. Kırılma: Karar D01; Süleyman’ın kefaleti; L3 → Karadeniz)
# =====================================================================================================
d = new("dlg_sp14_bozkir_gecidi", "sp14", OMR, "sp_14_bozkir_gecidi", "Bozkır Geçidi", "node_haymana", "n01",
        "Solo iç ses (dört huy) → topluluk: Boz Ömer’in ‘kefilsiz’ tarifi (D03 sonucuna göre karşılama); Karar D01 (köprü / anlaşma / kılıç); Süleyman’ın kefalet töreni, Parça II uyanır; L3; Karadeniz açılır.")
N(d, "n01", NAR, "Haymana’nın rüzgârı yataydır; taşları değil sözleri savurur. Geçidin ağzında durursun: ardında yol, önünde barikat.",
  eff=[cue("haymana_ruzgar")], then="n02", scene=("1", "Geçit öncesi: iç ses"))
N(d, "n02", NAR, "Merhamet fısıldar: ‘Kapıdakilerin de karnı aç. Önce onlara bak.’", then="n03")
N(d, "n03", NAR, "Kurnazlık: ‘Konuşan kapı açar; konuşmayan duvara toslar.’", then="n04")
N(d, "n04", NAR, "Yiğitlik: ‘Geçit kimsenin değil; açan hakkını alır.’", then="n05")
N(d, "n05", NAR, "Hikmet: ‘Tek geçersen, geçtiğin yer sana yabancı kalır.’", then="n06")
N(d, "n06", NAR, "Dört ses de bir şey söylüyor; hangisini dinleyeceksin?",
  ch=[C("Merhamet’i dinlerim.", "n07a", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("Kurnazlık’ı dinlerim.", "n07b", tone="kurnazlik", eff=[trait("kurnazlik", 2)]),
      C("Yiğitlik’i dinlerim.", "n07c", tone="yigitlik", eff=[trait("yigitlik", 2)]),
      C("Hikmet’i dinlerim.", "n07d", tone="hikmet", eff=[trait("hikmet", 2)])])
N(d, "n07a", NAR, "Karnı aç olan seni dinler mi, yoksa tabağa mı bakar? Yine de önce onlara bakacaksın.", then="n08")
N(d, "n07b", NAR, "Kapı konuşanı seçer; ama konuşan, kapının arkasındakini de duymak zorundadır.", then="n08")
N(d, "n07c", NAR, "Hak, açan elde durur; ama elin ne kadarını sürüklediğini ancak sonra anlarsın.", then="n08")
N(d, "n07d", NAR, "Yabancı kalmak, geçmeden önce de olur. Yürümek yalnız ayak işi değil.", then="n08")
N(d, "n08", NAR, "Dört sesin ortak bir cümlesi kalır: ‘tek geçerim’ diyen yalan söyler, ‘birlikte geçerim’ diyen yük taşır.", then="n09")
N(d, "n09", NAR, "Barikatın arkasında ateş yanıyor. Boz Ömer kürkünü omzuna atmış, ateşe bakıyor, sana değil. Arkanda Süleyman, Selma, Mehmet.",
  route=[dict(cond=c_flag("flag_kurt_dovus"), next="n10a"), dict(cond=c_flag("flag_kurt_borek"), next="n10b"),
         dict(cond=c_flag("flag_kurt_koku"), next="n10c"), dict(cond=None, next="n11")], scene=("2", "Geçitte Boz Ömer"))
N(d, "n10a", OMR, "Galerideki kurt sürüden biriydi; sandığın bekçisi. Kanını sürüye bırakmışsın. Sürü unutmaz.", then="n11")
N(d, "n10b", OMR, "Kurda börek vermişsin. Sürü bunu duydu; kurt kimseye minnet borcu bırakmaz ama anlar.", then="n11")
N(d, "n10c", OMR, "Pusula kapağının kokusunu tanıdık: kekik, Murad’ın kokusu. Sürü seni o kokunun arkasında kabul etti.", then="n11")
N(d, "n11", OMR, "Geçit kapalı. Çünkü açık kapılar bizi saymaz. Kefilsiz kim, biliyor musun?", then="n12")
N(d, "n12", OMR, "Adı olan, sözü geçmeyen adam. Sofrada yeri sayılmayan; öldüğünde defterden silinen. Biz silinmedik; geçidi tuttuk.", then="n13")
N(d, "n13", MEH, "Otuz yedi aile, yüz altmış üç kişi; defterde yazılı. Kurt dediğiniz bir zamanlar kervancıydı. Kâr-zarar basit: zarar onlara yazılmış.",
  then="n14")
N(d, "n14", OMR, "Üç çizgi: biri geçen, biri kalan, biri yazılmayan. Ağaçlara bunu çizeriz; Ankara tahtasındaki adların da çoğu bizden.", then="n15")
N(d, "n15", OMR, "Bir şey daha: bizi kovalayan Muhafızların başındaki adam konuşmaz, emir verir. Bir zamanlar aynı ateşin başında oturduk; adını söylemem.", then="n16")
N(d, "n16", SUL, "Kural taştır, Ömer. Taşı bükmezsin; ama yolunu değiştirirsin.", then="n17")
N(d, "n17", OMR, "Taş da yol kapatır. Yardımın borç değil; borç yazarsan geri al.", then="n17q")
N(d, "n17q", NAR, "Ömer ateşe bakmaya devam ediyor ama sorulara kapalı değil. Bir iki soru sorabilirsin; üçüncüde sabrı biter.",
  ch=[C("Sürü kaç kişi?", "n17q1", tone="hikmet", once=True),
      C("Çocuklar nerede kalıyor?", "n17q2", tone="merhamet", once=True),
      C("Geçidi tutmanın karşılığı ne?", "n17q3", tone="kurnazlik", once=True),
      C("Yeter. Karara geçelim.", "n18")])
N(d, "n17q1", OMR, "Sayılmaz. Sayılırsan yazılırsın; yazılırsan bulunursun. Mehmet’in defterinde olmayanlar da bizimle.", then="n17q")
N(d, "n17q2", OMR, "Yaylada. Kışın ahırlarda. Ahır han olmaz ama sıcak olur; çocuk sıcağı tanır, ruhsat sormaz.", then="n17q")
N(d, "n17q3", OMR, "Gümrük değil; sır. Yol verdiğimizi kimseye söyleme. Söylenen yol, kapanan yoldur.", then="n17q")
N(d, "n18", NAR, "Selma geçitteki genç bir kurda tiftik bir şal uzatır. Kurt bakar, almadan geri çekilir; ama şal yerde kalır.", then="n18b")
N(d, "n18b", SEL, "Üşüyen kurt da üşüyen insan gibi; tiftik ikisini de ayırmaz. Alsın almasın, yerde dursun.", then="n19")
N(d, "n19", NAR, "Kerem defterine bir şey yazıyor; kapatırken gözüne bakmadan göz kırpar.",
  route=[dict(cond=c_flag("flag_kerem_yoldas"), next="n19a"), dict(cond=None, next="n20")])
N(d, "n19a", KER, "Yol notu: geçit, bir ilişkinin ortasında kurulur; geçenle bekleyen arasında. Yanındayım.", then="n20")
N(d, "n20", OMR, "Üç yol var, tek geçit. Köprüyü köylüyle onarırsan sürü bekler; anlaşma yaparsan sürü susar; kılıç çekersen sürü konuşur.",
  eff=[clue("clue_kurt_izi")], then="n21", scene=("3", "Üç yol (D01)"))
N(d, "n21", NAR, "Süleyman sana bakar, Ömer ateşe. Karar senin.",
  ch=[C("Köylülerle köprüyü onaralım. (Bedel: günler, sabır.)", "n22a", tone="merhamet",
        eff=[flag("flag_gecit_kopru"), trait("merhamet", 15)]),
      C("Ömer, aramızda gizli bir geçit olsun. (Bedel: bir borç, adı yazılmaz.)", "n22b", tone="kurnazlik",
        eff=[flag("flag_gecit_anlasma"), trait("kurnazlik", 15)]),
      C("Geçidi kılıçla açarım. (Bedel: kan; sürü unutmaz.)", "n22c", tone="yigitlik",
        eff=[flag("flag_gecit_kilic"), trait("yigitlik", 15), cue("yol_eskiyasi")])])
N(d, "n22a", NAR, "Köylüler gece sabaha dek taş taşır; Kurtlar kütükleri omuzlar. Mehmet kütükleri sesli sayar; Selma çay getirir.", then="n22a2")
N(d, "n22a2", OMR, "Sürü köprü kurmayı bilmez; ama sürüye köprü gösteren el kıymetli. Yardımın borç değil.", then="n22a3")
N(d, "n22a3", SUL, "Eline, beline, diline sahip olmak üç iştir, usta; dördüncüsü kapıyı birlikte tutmaktır. Bunu bugün öğrendim.", then="n23")
N(d, "n22b", NAR, "Ömer ateşten sana döner; ilk kez bakar. Aranızda tek söz: ‘Bir gece açık, bir gece kapalı. Kefilsiz gelirse çevirmeyeceksin.’", then="n22b2")
N(d, "n22b2", SUL, "Gizli anlaşma, usta. Kapıya kilit vurur; ama kilit sessiz dönerse anahtar doğrudur. Umarım doğrudur.", then="n22b3")
N(d, "n22b3", OMR, "Anlaştık. Sürü senin gümrüğünü yazmaz; sen de bizim adlarımızı kimseye yazma.", then="n23")
N(d, "n22c", NAR, "Barikatın başında yol eşkıyaları ortaya çıkar; kimi kürklü, kimi çıplak elli. Ömer ateşten kalkmaz.", then="n22c2")
N(d, "n22c2", NAR, "Çatışma kısa sürer. Barikat devrilir; geçit açılır. Kan, bozkırın tozuna karışır.", then="n22c3")
N(d, "n22c3", OMR, "Geçit açıldı; kanla. Sürü bunu unutmaz. Bir gün bu yoldan döneceksin.", then="n22c4")
N(d, "n22c4", SUL, "Kural taştır, usta; ama taş da kanı içer. Bugün, ilk kez, kuralıma soru sordum.", then="n23")
N(d, "n23", NAR, "Gün akşama yaklaşırken Süleyman sana yürür. Cüppesinin altından Parça II’yi çıkarmanı ister.", then="n24")
N(d, "n24", SUL, "Üç şey söyleyeceğim. Bir: rızam var. İki: bedelini biliyorum. Üç: kefilsizlere geçit verdiğim her yük benim.", then="n25")
N(d, "n25", NAR, "Süleyman avucunu taşa bastırır. Taşın yüzündeki üç düğüm ışıldar; kelime kendiliğinden belirir: EMEK.", eff=[flag("flag_kefalet_ankara")], then="n26")
N(d, "n26", NAR, "Avucunda süt rengi bir iz belirir; sakalını sıvazlar gibi yapıp elini cüppesinin altına saklar.", then="n26b")
N(d, "n26b", SUL, "Kırk yıl önce, bu kışa benzer bir gece, kapıma bir çırak geldi. Adı Kemal’di. İcazeti yoktu.", then="n26c")
N(d, "n26c", SUL, "Kural ‘icazetsiz girmez’ diyordu. Ben kuralı uyguladım. Sabah, eşiğinde buz tutmuş buldum.", then="n26d")
N(d, "n26d", SUL, "Her kış külüne adını yazarım. Bugün kuralı ilk kez eğdim; adı yazmak da silmek de istemiyorum.",
  ch=[C("Adı külde kalmasın; hatırlanan biri olsun.", "n26e", tone="merhamet"),
      C("Kural senin değildi; ama kapıyı tutan eldi.", "n26f", tone="hikmet"),
      C("Bugün kapıyı açtın. O ad bugün yazılmaz.", "n26g", tone="yigitlik")])
N(d, "n26e", SUL, "Hatırlamak da bir kefalettir, usta. Bunu kabul ediyorum.", eff=[rel(SUL, 3)], then="n27")
N(d, "n26f", SUL, "Doğru. Elin payını inkâr etmem; yalnız bu akşam kendime biraz kefil oldum.", then="n27")
N(d, "n26g", SUL, "Bugün yazılmaz. Teşekkür ederim, usta; sen bilmeden bir yük aldın.", eff=[rel(SUL, 3)], then="n27")
N(d, "n27", MEH, "Mektup sana. Peçeli bir kadın bıraktı; yaylı bir şarkı mırıldanıp gözden kayboldu. Okumadım; yazılmayan sayfanın arasındaydı.", then="n28")
N(d, "n28", MUR, "Evlat, Bozkır’ı geçtiysen ya köprü kurdun ya anlaşma yaptın ya kılıç çektin. Hangisi olduğunu bilmeden yazıyorum.",
  style="letter", then="n29")
N(d, "n29", MUR, "Çünkü hangisi olsa aynı şeyi söylerdim: kuzeye git. Karadeniz’de sis fener gibidir; neyi göstermediği, neyi gösterdiğinden önemlidir.",
  style="letter", then="n30")
N(d, "n30", MUR, "Fenersiz bir kadırga seni bulur; kaptanı fenersiz seyreden birini tanır, sen de tanırsın.",
  style="letter", then="n30b")
N(d, "n30b", MUR, "Korkma; sisin içinde herkes birbirine eşit uzaklıkta durur. — M.", style="letter", then="n31")
N(d, "n31", NAR, "Süleyman kuzeye döner; rüzgâr seni arkadan iter. Haymana’nın ardında yol var; yolun ardında sis.",
  eff=[gold(220), unlock("node_samsun"), unlock("node_sinop"), unlock("node_bafra_hani"), unlock("node_alacam"), done("sp_14_bozkir_gecidi")])
