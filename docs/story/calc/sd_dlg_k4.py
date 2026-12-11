# -*- coding: utf-8 -*-
"""KISIM 4 · BAĞ BOZUMU (Akdeniz) — ana hikâye diyalogları P22–P28.
Mersin (koku defteri, Üç Damga afişleri), Torosların Misafiri (Üç Gün Kanunu), Gülek Hanı’nda Kızıl Mühür ve Şahmaran’ın gözcüsü
(Karar D07), Baharat Şifresi sandığı (Kapı IV hazırlığı), Gülek’in sırrı (Kefil: Belkıs, Parça IV) ve Bağ Bozumu’nda sahte mektup (F1)."""
from sd_dlg_lib import *  # noqa: F401,F403

SEL = "npc_akdeniz_defne_kuzeni"
ALI = "npc_akdeniz_kaya_kardesi"
BEL = "npc_belkis"
RUS = "npc_rustem"
ZEY = "npc_karadeniz_zeynep"
MUR = "npc_murad"
MAT = "npc_matteo_conti"

# =====================================================================================================
# PERDE 22 — Mersin Limanı: Kokunun Haritası (Selin’in tezgâhı; Üç Damga afişleri; bakır havan; koku defteri; Yörük Ali; ‘Kefilsiz Avı’ ilanı)
# =====================================================================================================
d = new("dlg_sp22_kokunun_haritasi", "sp22", SEL, "sp_22_kokunun_haritasi", "Mersin Limanı: Kokunun Haritası", "node_mersin", "n01",
        "Selin’in baharat tezgâhı ve limanı saran ‘Üç Damga Sigortası’ afişleri; kırık bakır havanın onarımı (4 bakır cevheri), ilk partinin "
        "damgasız satışı (240 akçe) ve Murad’ın baharat adlarıyla yazılı sipariş işaretleri; Yörük Ali ile tanışma; kanca: ‘Kefilsiz Avı’ ilanı.",
        mode="ikili")
N(d, "n01", NAR, "Mersin’e burnundan girersin: kimyon, tuzlu balık, incir kabuğu. Rıhtımın duvarlarında her aralıkta aynı kâğıt var: üç hilal.",
  eff=[cue("mersin_liman")], then="n02", scene=("1", "Kokuların sokağı"))
N(d, "n02", NAR, "‘ÜÇ DAMGA SİGORTASI. Her yük, her yol, her kefil güvencede. Damgasız yük kapıdan geçmez.’ Altında üç küçük hilal.", then="n03")
N(d, "n03", NAR, "Kâğıtların altında bir tezgâh: sepetler, torbalar, tavandan sarkan kırmızı biberler. Arkasındaki biri burnunu havaya kaldırmış.",
  then="n04")
N(d, "n04", SEL, "Dur. Kekik… Sivas kekiği, üstünde bir elin sıcaklığı var. Kuzenim Defne’nin kokusunu bin adım öteden tanırım, kardeşim.",
  ch=[C("Defne’yi tanıyorsun demek. Nasıl biri bu kuzen?", "n05a", tone="merhamet"),
      C("Burnun mektuptan hızlı. Başka neyi okuyorsun benden?", "n05b", tone="kurnazlik"),
      C("Kekik benim. Kimsenin kuzenine borcum yok.", "n05c", tone="yigitlik"),
      C("Koku adres gibi bir şey. Ben nereye çıkıyorum?", "n05d", tone="hikmet")])
N(d, "n05a", SEL, "Az konuşur, çok bilir. Ağını bana hiç açmadı; ben de sormadım. Sormak ucuz görünür kardeşim, sormamak sonra pahalıya çıkar.",
  eff=[rel(SEL, 2)], then="n06")
N(d, "n05b", SEL, "Terini, tuzunu, bir de yol yorgunluğunu. Yüzün susuyor, çantan konuşuyor. Pazarlığa bu kadarı yeter.", then="n06")
N(d, "n05c", SEL, "Ha! Borç dedin, hesap açıldı. Dostluk bedava, borç faizli; ikisini de ayrı tezgâhta satarım.", then="n06")
N(d, "n05d", SEL, "Yolda duran birine çıkıyorsun: ne gelmiş ne gitmiş. Kokun hep ‘henüz’ diyor. İyi koku, kötü müşteri.", then="n06")
N(d, "n06", SEL, "Ben Selin. Burada koku ölçer, fiyat biçerim. Baharat yalan söylemez; kokusu karşındakinin niyetini taşır. Senin niyetin ne?",
  ch=[C("Murad’ın mektubu kimyonla, safranla konuştu. O dili öğrenmeye geldim.", "n07a", tone="hikmet"),
      C("Murad’ın izini sürüyorum. Güney yolu beni sana getirdi.", "n07b", tone="yigitlik"),
      C("Önce şu çatlak havana bakayım; gözüm ona takıldı.", "n07c", tone="merhamet")])
N(d, "n07a", SEL, "Murad’ın adı… Bu tezgâhta üç yıldır anılmadı. Kimyon, safran, karabiber: onun dili. Defterimde duruyor; ama önce bir iş var.",
  then="n08")
N(d, "n07b", SEL, "Murad Usta’yı arayan çok, bulan yok. Ben de bulmadım; yalnız defterim bir şey saklıyor. Önce küçük bir iş, kardeşim.",
  then="n08")
N(d, "n07c", SEL, "Gözün keskin; çoğu bir şey görmeden geçer. O havan benim ninemin. Dilsiz kalmasının tek sebebi o çatlak.", then="n08")
N(d, "n08", NAR, "Tezgâhın ucunda kırık bir bakır havan duruyor: ortadan çatlamış, ağzı kıl payı kapalı. Çatlaktan kimyon kokusu sızıyor.",
  then="n09")
N(d, "n09", SEL, "Çatlayalı beri baharatı sepette dövüyorum; koku dağılıyor, fiyat düşüyor. Kokusu dağılan baharat yarı fiyata gider.",
  then="n10")
N(d, "n10", SEL, "Dört bakır cevheri getir, havanı onar. İlk partiyi öğütelim; kâr yarı yarıya. Pazarlık tokalaşmadır: sıkıp bırakmazsan kemik kırılır.",
  ch=[C("Getirdim. (4 bakır cevheri)", "n12", cond=c_item("item_bakir_cevheri", 4), lock="[4 bakır cevheri gerekir]"),
      C("Cevheri ben getiriyorum; payın üçte ikisi benim olsun.", "n10b", tone="kurnazlik", once=True),
      C("Henüz değil. Bakırı nerede bulurum?", "n11x")])
N(d, "n10b", SEL, "Üçte iki! Kemik kırılır dedim. Yarı yarıya; havanın da bir payı var, o da benim ninem.", then="n10")
N(d, "n11x", SEL, "Bakır Küre ocaklarında, Kastamonu yolunda; dört parça yeter. Havan beklemeyi bilir, ben bilmem. Çabuk dön.", eff=[bekle()])

# --- Sahne 2: Havan ve ilk parti
N(d, "n12", NAR, "Cevherleri küçük ocağa atarsın; Selin körüğü tezgâhın ardından çeker. Bakır önce kızarır, sonra bal gibi akar.",
  eff=[take("item_bakir_cevheri", 4), cue("havan_dokum")], then="n13", scene=("2", "Havan ve ilk parti"))
N(d, "n13", NAR, "Bakır çatlağa dolarken kimyon kokusu metalin kokusuna karışır: sıcak, kuru. Ferhat’ın verdiği mektubun mührüyle aynı koku.",
  then="n14")
N(d, "n14", SEL, "İşte! Havan ‘evet’ dedi. Kimyonla sumağı yedi parmakla öğüteceğiz; sesini dinle, bakırın şarkısı bu.", then="n15")
N(d, "n15", NAR, "Havan gümbürdüyor, koku sokağa taşıyor. Kapıya bir kuyruk diziliyor: iki balıkçı, yelkenci bir kadın, parmak ucunda yükselen bir çocuk.",
  ch=[C("Çocuğa bir tutam bedava ver.", "n15a", tone="merhamet"),
      C("İyi öğütülene iyi fiyat. Kuyruğa fiyatı sen söyle.", "n15b", tone="kurnazlik"),
      C("Sırayı bozan balıkçıya sert çık.", "n15c", tone="yigitlik")])
N(d, "n15a", SEL, "Bedava mı? Peki; bu tutam senin payından düşer. Çocuğun gülüşü bana kalır, o ücretsiz.", eff=[trait("merhamet", 2)], then="n16")
N(d, "n15b", SEL, "Sen tezgâh başında doğmuşsun! Fiyatı koku söyler, ben yalnız tekrar ederim.", eff=[trait("kurnazlik", 2)], then="n16")
N(d, "n15c", SEL, "Balıkçı geri çekildi, sıra düzeldi. Tezgâhıma bekçi almışım da haberim yokmuş!", eff=[trait("yigitlik", 2)], then="n16")
N(d, "n16", SEL, "Üç saatte bitti! Bu partiyi damgasız sattım, kardeşim; Üç Damga duymasın. Payın yarısı burada: iki yüz kırk akçe.",
  eff=[gold(240), cue("kese_aldin")], then="n17")
N(d, "n17", SEL, "Prim yirmide bir; ben ödemiyorum. Ödemeyenin kapısına mühür basılır. Sigorta dedikleri şey kapıyı kilitleyen anahtar.", then="n18")
N(d, "n18", SEL, "Primi Rüstem Ağa’nın kâtipleri toplar; kendisi Gülek’te oturur, bizim gibi kokulu işlere gelmez. Poliçeyi kırmızı mumla mühürler.",
  then="n20")

# --- Sahne 3: Koku defteri
N(d, "n20", SEL, "Şimdi asıl hesabı ödeyeyim. Murad Usta bana ‘çorba malzemesi’ siparişi verirdi; ama kimse bu kadar azıyla çorba yapamaz.",
  then="n21", scene=("3", "Koku defteri"))
N(d, "n21", NAR, "Tezgâhın altından yağlı kapaklı bir defter çıkar. Sayfalar kokulu; her satırın yanında küçük bir burun çizimi var.", then="n22")
N(d, "n22", SEL, "Gülek’e: kimyon iki. Silifke’ye: safran bir, karabiber sıfır. Çamlıyayla’ya: sumak üç. Gülek’te kimyon yetişmez. Oku bakalım.",
  ch=[C("Kimyon geçit açık demek. İki: iki gün açık kalır.", "n23a", tone="hikmet", once=True),
      C("Safran bir, karabiber sıfır: tuzak tek ve gerçek.", "n23b", tone="kurnazlik", once=True),
      C("Sumak üç: Çamlıyayla’da üç gün sofra açık.", "n23c", tone="merhamet", once=True),
      C("Anladım. Haritayı kokudan çıkardım.", "n24")])
N(d, "n23a", SEL, "Doğru: kimyon geçit açar, sayı kaç gün açık kalacağını söyler. Sen kokuyu okurken ben sayıyı unutuyordum.", then="n22")
N(d, "n23b", SEL, "Karabiber sıfır: yalan yok. Safran bir: tek tehlike. Murad böyle konuşurdu; az, ama yerli yerinde.", then="n22")
N(d, "n23c", SEL, "Sumak üç: üç gün su, üç gün sofra. Yörüklerin kanunu bu; Ali’yi tanıyınca anlarsın.", then="n22")
N(d, "n24", SEL, "Kokunun haritası bu: yolun yarısı koku, yarısı sayı. Murad sipariş defterimi haritaya çevirmiş, ben bilmeden doldurmuşum.",
  eff=[clue("clue_baharat_isaretleri")], then="n25")
N(d, "n25", SEL, "Üç Damga’nın adamları defterimi iki kez karıştırdı; bir şey bulamadılar. Burun yazısı mürekkeple okunmaz. Bir de bilmecem var.",
  then="n26")
N(d, "n26", SEL, "Sofraya üç tat gelir: tatlı, tuzlu, acı. Dördüncüsünü kimse getirmez; sofradan çıkarken götürürsün. Nedir o?",
  ch=[C("Sofrada olmayan bir tat… Düşüneceğim.", "n26a", tone="hikmet", eff=[startq("q_ustalik_baharat")]),
      C("Cevabı şimdi söyle; ücretini sonra konuşuruz.", "n26b", tone="kurnazlik", eff=[startq("q_ustalik_baharat")])])
N(d, "n26a", SEL, "İşte usta adayı. Cevabı söylemem; söylersem tat olmaz, söz olur.", then="n30")
N(d, "n26b", SEL, "Bu mal veresiye satılmaz, kardeşim. Kendin bulacaksın; o zaman damağında kalır.", then="n30")

# --- Sahne 4: Yörük Ali ve kapıdaki ilan
N(d, "n30", NAR, "Kapıya bir gölge düşer: iri, ağır adımlı biri. Elini havada, görünmez bir hayvanın sırtını okşar gibi gezdiriyor.",
  then="n31", scene=("4", "Yörük Ali ve kapıdaki ilan"))
N(d, "n31", ALI, "Selin. Sumak hazır mı? Kuzular yamaçta beklemez.", then="n32")
N(d, "n32", SEL, "Hazır, Ali Ağa. Bu da Sivas’tan gelen biri; Gülek’e çıkacak. Yolu sen bilirsin.", then="n33")
N(d, "n33", ALI, "Misafir… Koç bile ilk gün yabancıya boynuz vurmaz. Çadırım var, sofram var. Soru yok.",
  ch=[C("Sofrana yük olmam. Karşılığında iş görürüm.", "n34a", tone="merhamet"),
      C("Kestirme yol biliyorsan konuşalım.", "n34b", tone="kurnazlik"),
      C("Yolun zor yerini ben alırım.", "n34c", tone="yigitlik"),
      C("Neden soru yok?", "n34d", tone="hikmet")])
N(d, "n34a", ALI, "Misafir çalışırsa ev sahibi utanır. Yine de yağmur sürüyü dağıttı; bir elim eksik. Gel, utanma payı bende kalsın.", then="n35")
N(d, "n34b", ALI, "Kestirme dağdan geçer. Dağ aceleciyi sever, misafir; kemiğini bile saklar. Ben yolu sürerim, sen yürürsün.", then="n35")
N(d, "n34c", ALI, "Cesur kuzu uçuruma ilk gider. Zor yeri ben alırım; sen arkadan gel, sırtını sürüye ver.", then="n35")
N(d, "n34d", ALI, "Konağımda anlatırım, misafir. Hayvan yolda su içmez; evde içer.", then="n35")
N(d, "n35", SEL, "Gülek’e Ali götürür; ama önce kapıdaki ilanı oku.", then="n36")
N(d, "n36", NAR, "Kapıya çıkarsın. Bir saat önce orada olmayan yeni bir kâğıt var: kalın, ezilmiş, kenarında kırmızı bir mum damlası.", then="n37")
N(d, "n37", NAR, "‘KEFİLSİZ AVI. Kefili bulunmayan yabancı bildirilecek, ilk durakta tutulacak.’ İmza: ‘M.-başı K.D.’ Ad yok, yüz yok.",
  then="n38")
N(d, "n38", NAR, "Selin arkandan gelir, kâğıdı tek hamlede söker ve burnuna götürür. Mürekkep yeni, mum eski.", then="n39")
N(d, "n39", SEL, "Hep böyle başlar, kardeşim: önce kâğıt, sonra kapı. Okudun; ben okumadım, sen de görmedin.", then="n40")
N(d, "n40", ALI, "Kâğıt yırtılır, yol kalır. Gün doğmadan çıkarız, misafir.",
  eff=[unlock("node_gulek_hani"), unlock("node_silifke"), unlock("node_alanya"), unlock("node_mut"), done("sp_22_kokunun_haritasi")])

# =====================================================================================================
# PERDE 23 — Torosların Misafiri (Ali’nin konağı; Üç Gün Kanunu; Kara Kış’ın halk hafızası; kayada Şahmaran izi; Belkıs’ın silueti; Kerem’in yol notu)
# =====================================================================================================
d = new("dlg_sp23_toroslarda_uc_gun", "sp23", ALI, "sp_23_toroslarda_uc_gun", "Torosların Misafiri", "node_camliyayla", "n01",
        "Ali’nin kıl çadırında üç gün soru sorulmaz (Üç Gün Kanunu); üçüncü gece Ali’nin Kara Kış anlatısı (‘hanlar kapı açıktı; sonra kâğıt geldi’); "
        "gece yürüyüşünde kayada Şahmaran izi ve uzaktan Belkıs’ın silueti; dördüncü gün ‘ocağın bedeli’; Kerem’in yol notu; kanca: Gülek’te sigorta tabelası.",
        mode="ikili")
N(d, "n01", NAR, "Ali’yle Torosların eteğinden çıkarsın. Yamaçta kıl çadırlar, koyun çanları, ateş kokusu: Çamlıyayla yaylası, Ali’nin konağı.",
  eff=[cue("camliyayla_konak")], then="n02", scene=("1", "Yörük konağı: ilk sofra"))
N(d, "n02", NAR, "Çadırın eşiğinde Ali durur ve elini havada gezdirir; görünmez bir atın yelesini okşar gibi. Sonra yol verir.", then="n03")
N(d, "n03", ALI, "Eşik. Sağ ayakla geç, misafir. Bu kapı sana üç gün soru sormaz; ben de sormam.",
  ch=[C("Sağ ayakla geçerim. Ocağa selam olsun.", "n04a", tone="merhamet"),
      C("Üç gün sonra sorarsan, cevabım hazır olur.", "n04b", tone="kurnazlik"),
      C("Soru sormamak, birini tanımaya yeter mi?", "n04c", tone="hikmet")])
N(d, "n04a", ALI, "Ocak selamı duyar; kapı da duyar. Selam veren kapıya borçlu kalmaz, misafir; kapı ona borçlu kalır.", then="n05")
N(d, "n04b", ALI, "Hazır cevap tazı gibidir; çabuk koşar, hep yanlış tavşanı yakalar. Üç gün bekle, tavşan kendi gelir.", then="n05")
N(d, "n04c", ALI, "Soru kapıyı çalar. Sormamak kapıyı açık bırakır; içeri kim girerse kendi ayağıyla girer.", then="n05")
N(d, "n05", NAR, "Çadırın içi sıcak: kilimler, ocak, bir köşede sessizce yufka açan kadın. Öbür köşede uyuyan genç bir adam; avucunda soluk süt rengi bir iz.",
  then="n06")
N(d, "n06", NAR, "Sini kurulur: sıcak yufka, yoğurt, tereyağı, bal. Kadın tek söz etmeden tabağını önüne iter. Ali ilk lokmayı senden önce yemez.",
  then="n07")
N(d, "n07", ALI, "Ye, misafir. Ekmek soru sormaz, tuz da sormaz. Sorular sofra kalkınca başlar; o da dördüncü gün.",
  ch=[C("Köşedeki genç kim?", "n07a", tone="merhamet", once=True),
      C("Samsun’da Temel’den hamsi tarifi aldım. Sofraya yakışır mı?", "n07b", tone="hikmet", once=True),
      C("Doydum. Teşekkür ederim, ev sahibi.", "n10")])
N(d, "n07a", ALI, "Üç gün dolmadı. Bu senin kusurun değil, ocağımın kuralı. Ye; dördüncü gün ocak kendi konuşur.", then="n07")
N(d, "n07b", ALI, "Deniz balığı dağa çıkmaz, tarif çıkar. Misafirin getirdiği tarif, sofraya konmuş ekmek gibidir; kadın bilsin.", then="n07")

# --- Sahne 2: Üç gün ve Kara Kış anlatısı
N(d, "n10", NAR, "Üç gün geçer. Birincide koyun sağarsın, ikincide direk onarırsın, üçüncüde hiçbir şey yapmazsın. Kimse sormaz; garip bir hafiflik.",
  then="n11", scene=("2", "Üçüncü gece: Kara Kış"))
N(d, "n11", NAR, "Üçüncü gece ocak başında hikâye saati. Kadın yün eğirir, genç adam yerinde uyur. Ali elini havada gezdirip başlar.", then="n12")
N(d, "n12", ALI, "Hikâye armağandır, soru değil. Yirmi dört yıl önce dağ üç ay kapandı, misafir. Kar çadır direğini gömdü.", then="n13")
N(d, "n13", ALI, "Koyun yem bulamadı, insan ekmek. Aşağıda hanlar vardı. O kış hancılar kimseye ‘kefilin kim’ demedi; kapı açıktı.", then="n14")
N(d, "n14", ALI, "Ocak başında yüz kişi yattı; kimi tanıdık, kimi yabancı. Kış bitti, kar çözüldü. Sonra kâğıt geldi.", then="n15")
N(d, "n15", ALI, "‘Ruhsat’ dediler. Han kapısına levha asıldı: ruhsatsız konuk alınmaz. Kapı yine açıktı; yalnız aralığı daraldı.",
  ch=[C("Önce herkes kefildi; sonra kefil bir kâğıda yazıldı.", "n16a", tone="hikmet"),
      C("O kış senin kapın da açık mıydı?", "n16b", tone="merhamet"),
      C("Kâğıdı kim çıkardı? Kimin adına?", "n16c", tone="kurnazlik"),
      C("O levhaları indiren çıkmadı mı?", "n16d", tone="yigitlik")])
N(d, "n16a", ALI, "Sözü iyi tartıyorsun. Kış boyu bir söz yürüdü; bahar gelince sözün üstüne mühür bastılar. Söz yürür, kâğıt durur.", then="n17")
N(d, "n16b", ALI, "Açıktı. Çamlıyayla geçidini yirmi dört kış açık tuttum, ruhsatsız. Bedelini kimse sormaz; ben de söylemem.", then="n17")
N(d, "n16c", ALI, "Kâtipler geldi, kâğıt gösterdi. Altında ad yoktu; yalnız kırmızı bir mühür. Ad sormak rüzgâra sormaktır.", then="n17")
N(d, "n16d", ALI, "Çıktı. Levhayı indirenin kapısı ‘kâğıtsız’ yazıldı. Yürek bir günlüktür, misafir; kapı ise yıllarca ayakta durmalı.", then="n17")
N(d, "n17", ALI, "Yirmi dört yıl geçti; geçit hâlâ açık. Ama hanlara uğrasam yüzüme bakmazlar. Orada ruhsatsız at bile su içemiyor.",
  eff=[clue("clue_kara_kis_ali")], then="n18")
N(d, "n18", ALI, "Sofraya bir kez oturan o ocağın borcunu bilir. Yarın dördüncü gün; ocak bedelini söyler, misafir.", then="n20")

# --- Sahne 3: Gece yürüyüşü
N(d, "n20", NAR, "Uyku gelmez. Çadırdan çıkıp yamaca yürürsün; yıldızlar alçakta, bir kangal köpek sessizce peşinden geliyor.",
  then="n21", scene=("3", "Gece yürüyüşü: kayada iz"))
N(d, "n21", NAR, "Yamaçtaki kayaya kazınmış bir iz: kadın gövdesi, belden aşağısı sarmal yılan. Yosun çökmemiş; biri temiz tutuyor. Elin kabartmaya uzanır.",
  then="n22")
N(d, "n22", NAR, "Yukarıda, kayanın en yüksek yerinde bir siluet. Kıpırdamıyor; gözü yarı kısık, seni yıldızlar gibi sayıyor.", then="n23")
N(d, "n23", BEL, "Elini izden çek. Bu iz bakanın gözüne bakar; dokunanın dilini ister.",
  ch=[C("Belkıs? Murad senden söz etmişti.", "n24a", tone="hikmet"),
      C("Kimsin sen? Aşağı in, yüzünü göster.", "n24b", tone="yigitlik"),
      C("Rahatsız etmek istemedim. Gidiyorum.", "n24c", tone="merhamet")])
N(d, "n24a", BEL, "Adımı yel taşımış. Mağara sözünü unutmaz; ben de unutmam. Gülek’te konuşuruz; anlatırım, hepsini değil.", then="n25")
N(d, "n24b", BEL, "Yüzüm Gülek’te. Yukarıda durmak gözcülüğümdür; aşağıda yılan konuşur, ben değil. Mağara acele edeni sevmez.", then="n25")
N(d, "n24c", BEL, "Soru sormadan çekilen, mağaranın hoşuna gider. Dön yatağına; dağ geceleri susar, gündüz anlatır.", then="n25")
N(d, "n25", NAR, "Siluet gölgeye karışır. Dönerken ocak başında Ali’yi görürsün: elini havada gezdiriyor; uyumamış, gözcüyü o da biliyor.", then="n30")

# --- Sahne 4: Dördüncü gün ve Gülek yolu
N(d, "n30", NAR, "Dördüncü sabah ateş harlanır. Sen yüzünü yıkarken Ali elini havada gezdirir ve sesini alçaltır.",
  then="n31", scene=("4", "Dördüncü gün: ocağın bedeli"))
N(d, "n31", ALI, "Dördüncü gün. Ocak bedelini söyler, misafir: kapına bir gün yabancı gelirse, ona da üç gün soru sormazsın.",
  ch=[C("Söz. Bir ocağın bedeli, başka bir ocağı yakmak olsun.", "n32a", tone="hikmet", eff=[rel(ALI, 3)]),
      C("Kefilsiz biri gelirse sofram ona da açık.", "n32b", tone="merhamet", eff=[rel(ALI, 3)]),
      C("Kapıyı kırmaya gelene de mi?", "n32c", tone="yigitlik"),
      C("Karşılığında sen bana ne borçlusun?", "n32d", tone="kurnazlik")])
N(d, "n32a", ALI, "Söz yürür, misafir; yüküne al. Bu kapıdan çıkan söz, başka kapıda ocak olur.", then="n33")
N(d, "n32b", ALI, "Kefilsiz… Bu sözü dağda duymak güzel. Kapının aralığı biraz daha açıldı.", then="n33")
N(d, "n32c", ALI, "Kırmaya gelen çalmaz; çalmayan misafir değildir. Ona soru sorulur, çekiçle. Ama önce çalıp çalmadığına bak.", then="n33")
N(d, "n32d", ALI, "Yol. Geçidi ben bilirim; sen yürürsün, ben açık tutarım. Borç, karşılıklı yürümektir.", then="n33")
N(d, "n33", ALI, "Koyun sağdın, direk onardın, yük taşıdın. Misafirden iş istemedim, sen yaptın. Emek kapıda kalmaz; al.",
  eff=[gold(60), cue("kese_aldin")], then="n34")
N(d, "n34", NAR, "Gülek yolunda gün ısınır. Bir yol hanının duvarında tebeşirle yazılmış uzun bir not: kenarlarında oklar, satır aralarında düzeltmeler.",
  then="n35")
N(d, "n35", NAR, "‘Gezgin: Gülek’e iki saat. Tam iki saat; hayır, iki saat on dakika. Sağda yeşil kapılı ev; hayır, mavi. Köpek yok; hayır, var, uyuyor.’",
  then="n36")
N(d, "n36", ALI, "Yola geçen biri bırakmış. Çok yazmış; ya çok yürümüş ya hiç yürümemiş. Köpek gerçekten uyuyor, ona bakma.",
  ch=[C("Bu el Kerem’in. Hep bir adım önümüzde.", "n37a", tone="hikmet", cond=c_clue("clue_kerem_hep_once"),
        lock="[Kerem hakkında bir ipucu gerekir]"),
      C("Doğruysa işe yarar; yalan ayrıntıya güvenmem.", "n37b", tone="kurnazlik"),
      C("Yolun önünü ben tutarım; köpek uyanırsa ben dururum.", "n37c", tone="yigitlik")])
N(d, "n37a", ALI, "Önde yürüyen izini bırakır, misafir. Dost mu av mı, iz söylemez; ayak söyler. Ayağına dikkat et.", then="n40")
N(d, "n37b", ALI, "Yalan ayrıntı uzun yazılır, doğru ayrıntı kısa. Bu uzun; ama köpek uyuyor. İkisini de tartarız.", then="n40")
N(d, "n37c", ALI, "Köpek uyanmaz, misafir; uyanan kapı olur. Dağda köpek ısırır, kapı kilitler. Hangisi tehlikeli, görürsün.", then="n40")
N(d, "n40", NAR, "Öğleye doğru Gülek Hanı görünür: taş duvarlar, geniş avlu. Bacası tütmüyor. Kapıda yepyeni bir tabela asılı.", then="n41")
N(d, "n41", NAR, "Kenarında kırmızı balmumu damlaları: ‘GEÇİT SİGORTA BÜROSU’. Altında üç küçük hilal. Damlalar hâlâ yumuşak, mum yeni.", then="n42")
N(d, "n42", ALI, "Bu kapı eskiden tabelasızdı. Kapı tabelalı olunca ocak soğur, misafir. Ben buraya kadar; gerisi senin.",
  eff=[done("sp_23_toroslarda_uc_gun")])

# =====================================================================================================
# PERDE 24 — Gülek Hanı: Kızıl Mühür (Geçit Sigorta Bürosu; Rüstem; Konsey adı — R4; kırmızı mum/avuç izi; prim cetveli; Selin’in tezgâhına mühür; pusula kapağı pazarlığı)
# =====================================================================================================
d = new("dlg_sp24_kizil_muhur", "sp24", RUS, "sp_24_kizil_muhur", "Gülek Hanı: Kızıl Mühür", "node_gulek_hani", "n01",
        "Gülek Hanı’nın avlusunda ‘Geçit Sigorta Bürosu’; Rüstem’in sunumu ve ‘Kızıl Mühür Konseyi’ adı (R4); mühürdeki parmaksız avuç izi ve ‘Başkâtip onayladı’ parafı; "
        "Murad’ın rota haritasının çapa işaretli kopyası; R4 sonrası dört sesli iç ses; Selin’in mühürlenen tezgâhı (tanık); pusula kapağı pazarlığı (göster / sakla / sahte); kanca: ücretsiz mahzen.",
        mode="tanik")
N(d, "n01", NAR, "Gülek Hanı’nın avlusu bir büroya dönmüş: sıra sıra masalar, kâtipler, tavandan sarkan poliçe çekmeceleri, her masada bir mum ısıtıcısı.",
  eff=[cue("gulek_buro")], then="n02", scene=("1", "Geçit Sigorta Bürosu"))
N(d, "n02", NAR, "Hava sıcak mum, ıslak mürekkep ve ucuz gül yağı kokuyor. Duvarda üç hilal; altında bir söz: ‘Güven pahalıdır; biz ucuzluyoruz.’", then="n03")
N(d, "n03", NAR, "Orta masada parmaklarını ovuşturan yuvarlak yüzlü biri kalkar. Gülümsemesi vitrindeki bir mal gibi: etiketi görünmüyor ama var.",
  then="n04")
N(d, "n04", RUS, "Hoş geldiniz dostum! Kapıdan giren her ayağa prim ayırdık. Çay bedava, yalnız kaşığı ücretli. Şaka, kaşık da bedava!",
  ch=[C("Sigorta almaya gelmedim. Murad’ın izini sürüyorum.", "n05a", tone="yigitlik"),
      C("Kapınızdaki tabela yeni. Bu han eskiden tabelasızdı.", "n05b", tone="hikmet"),
      C("Önce poliçelerinizi göstersenize; neyi güvenceye alıyorsunuz?", "n05c", tone="kurnazlik")])
N(d, "n05a", RUS, "Murad Usta mı? Bu handa adı fısıltıyla anılır dostum; yüksek sesle anılınca prim yükselir. Önce oturun.", then="n06")
N(d, "n05b", RUS, "Tabelasız kapı, sigortasız kapıdır dostum. Eski kapı herkese açıktı; herkesin başına dert de açtı. Biz kilidi ucuza veriyoruz.", then="n06")
N(d, "n05c", RUS, "Merak edeni severim! Yükü, yolu, kefili: üçü bir poliçe, üç damga. Prim yirmide bir; yalnızca simgesel.", then="n06")
N(d, "n06", RUS, "Sizi bir yerden tanıyorum, dostum. Bafra tarafından haber geldi…",
  route=[dict(cond=c_flag("flag_bekir_defter_sat"), next="n06s"), dict(cond=c_flag("flag_bekir_defter_yak"), next="n06y"),
         dict(cond=c_flag("flag_bekir_defter_ahi"), next="n06a"), dict(cond=None, next="n06d")])
N(d, "n06s", RUS, "Bekir Ağa’nın defterini bana ulaştıran sizsiniz! Güveninize prim ödemeliyim: ömür boyu yüzde beş indirim, dostum.", then="n07")
N(d, "n06y", RUS, "Bekir Ağa’nın defterini yaktığınızı duydum. Yazık; kâğıt güvencedir. Yangın poliçesi de satarız, hem ucuza.", then="n07")
N(d, "n06a", RUS, "Defteri Ankara’ya, Ahi mahkemesine vermişsiniz. Cesaret! Ankara uzak, dostum; ama uzaklığın da primi var.", then="n07")
N(d, "n06d", RUS, "Haberin yarısını duydum, dostum; yarısını da siz anlatırsınız. Adınızı henüz kayda geçirmedim, bu sefer.", then="n07")
N(d, "n07", NAR, "Rüstem sol elini masaya vurur; kâtipler aynı anda mum ısıtıcılarını tutuşturur. Odaya ağır bir koku yayılır: yanık donyağı, kırmızı.",
  then="n10")

# --- Sahne 2: Rüstem’in sunumu — Konsey adı (R4)
N(d, "n10", RUS, "Sistemi iki cümleyle anlatayım dostum. Üç Damga: yükünüz, yolunuz, kefiliniz güvencede. Prim yirmide bir; yalnızca simgesel.",
  ch=[C("Güvence veren kim? Kefil kim?", "n11a", tone="kurnazlik"),
      C("Güvenin fiyatı olur mu, Rüstem Ağa?", "n11b", tone="hikmet"),
      C("Korkutmadan satamıyor musunuz?", "n11c", tone="yigitlik")], scene=("2", "Rüstem’in sunumu: Konsey"))
N(d, "n11a", RUS, "Kefil kim? Ağır soru, ucuz cevap: havuz. Gönüllülerin havuzu. Kefillerimiz rahat uyusun, biz de rahat uyuruz.", then="n12")
N(d, "n11b", RUS, "Güven pahalı bir mal, dostum; ben ucuzluyorum. Toptan alır, perakende veririm. Yarısı sevgi, yarısı prim.", then="n12")
N(d, "n11c", RUS, "Korku bedava dostum; satılan şey korkudan kurtulmak. Ben yalnız kurtuluşu ucuzlatıyorum.", then="n12")
N(d, "n12", RUS, "Merak etmeyin, poliçeyi ben satarım; mührü ben basmam. Mührü Kızıl Mühür Konseyi basar: tek dükkân, bin güvence.",
  eff=[flag("flag_konsey_bilinen"), cue("konsey_adi")], then="n13")
N(d, "n13", NAR, "‘Kızıl Mühür Konseyi.’ Adı alçak sesle değil, vitrine yazar gibi yüksek sesle söyler. Kâtipler başlarını kaldırmadan yazmayı sürdürüyor.",
  ch=[C("Konsey mi? Bunu ilk kez duyuyorum.", "n14a", tone="hikmet"),
      C("Konsey’in mührünü yakından görebilir miyim?", "n14b", tone="kurnazlik"),
      C("Konsey kim ki hanları kilitliyor?", "n14c", tone="yigitlik")])
N(d, "n14a", RUS, "Duymamanız doğal; reklam yapmayız. İyi mal reklamsız satılır dostum, korkulan mal kendini anlatır.", then="n15")
N(d, "n14b", RUS, "Elbette, elbette! Bakmak mührü eskitmez. Yalnız dokunmak ücretli; ilk bakış size ücretsiz.", then="n15")
N(d, "n14c", RUS, "Ben… kilitlemiyorum dostum, kapıyı yalnızca güvenceye alıyorum. Konsey ne kadar güvenceyse o kadar. Hay hay… çay?", then="n15")
N(d, "n15", NAR, "Poliçelerin altındaki mühür yakından görünür: kırmızı balmumu, üzerinde düz, parmaksız bir avuç izi. Mahmut’un makbuzundaki iz.",
  eff=[clue("clue_kizil_mum_konsey")], then="n16")
N(d, "n16", NAR, "Prim cetvelinin altında ‘Başkâtip onayladı’ yazıyor. Sola yatık, ölçülü bir paraf: Bekir’in defterinin son sayfasındaki el.",
  eff=[clue("clue_ucdamga_sigorta")], then="n17")
N(d, "n17", NAR, "Rüstem’in arkasında çerçeveli eski bir harita asılı: Murad’ın yol çizgileri. Kenarda küçük bir çapa işareti; mürekkep kekik kokmuyor, kopya.",
  ch=[C("O harita nereden geldi?", "n17a", tone="hikmet", once=True),
      C("Çapa işaretini tanıyorum.", "n17b", tone="kurnazlik", once=True),
      C("Haritaya sonra bakarım.", "n20")])
N(d, "n17a", RUS, "Satın aldım dostum, pahalıya. Kimden aldığımı söylersem prim yükselir. Ama çapayı tanıyan, kimden aldığımı da bilir.", then="n17")
N(d, "n17b", RUS, "Tanıyorsanız ne âlâ. Sır tutmak ücretli dostum; sır açmak daha ücretli. Haritaya dokunmayın, yalnız bakın.", then="n17")

# --- Sahne 3: R4 sonrası nefes — dört ses (solo iç ses)
N(d, "n20", NAR, "Bir an kulakların çınlar; Konsey adı kafanda yankılanır. Dört ses aynı soruyu soruyor: Murad bunu biliyor muydu?",
  then="n21", scene=("3", "R4 sonrası nefes: iç ses"))
N(d, "n21", NAR, "Hikmet: ‘Bilmiyordu denemez. Alarm kuran, bir düzenin varlığını bilir.’", then="n22")
N(d, "n22", NAR, "Merhamet: ‘Biliyordu ve susmak zorunda kaldı. İnsan kimin için susar?’", then="n23")
N(d, "n23", NAR, "Kurnazlık: ‘Biliyordu; yoksa bu dili sana öğretmezdi. Düşmanın dilini bilen, dost dilini de bilir.’", then="n24")
N(d, "n24", NAR, "Yiğitlik: ‘Bilse de bilmese de, Konsey karşında. Adı olan şey bulunur.’", then="n25")
N(d, "n25", NAR, "Aynı cümle dört yana çekiliyor. Hangi sesin omzuna yaslanacaksın?",
  ch=[C("Hikmet’in sesine.", "n26a", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Merhamet’in sesine.", "n26b", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("Kurnazlık’ın sesine.", "n26c", tone="kurnazlik", eff=[trait("kurnazlik", 2)]),
      C("Yiğitlik’in sesine.", "n26d", tone="yigitlik", eff=[trait("yigitlik", 2)])])
N(d, "n26a", NAR, "Alarm kuran bilir, evet. Asıl soru: neden bilip de saklandı? Cevap, saklanan yerdedir.", then="n27")
N(d, "n26b", NAR, "Suskunluk bazen sevgidir. Ama yüze söylenmeyen şeyin faturası başkasına kesilir.", then="n27")
N(d, "n26c", NAR, "Yalnız kokuyla anlatmış sana. Ne kadarını söylediğini bilirsin; ne kadarını sakladığını henüz bilmezsin.", then="n27")
N(d, "n26d", NAR, "Ad artık elinde. Adı olan şeyin bir gün yüzü de olur; o gün ne yapacağına şimdiden karar ver.", then="n27")
N(d, "n27", NAR, "Dört sesin ortak cümlesi kalır: Murad’ın susması bir ders miydi, yoksa saklama mı? Cevap bu hanın altında olabilir.",
  then="n30")

# --- Sahne 4: Selin’in mühürlü tezgâhı (tanık; en çok bir müdahale)
N(d, "n30", NAR, "Avluda bir gürültü: bir sepet yere çarpar. Selin kapıdan dalar; elinde mühürlü bir kâğıt, yüzü öfkeden kızarmış, burnu havada.",
  then="n31", scene=("4", "Selin ve Rüstem: tanık"))
N(d, "n31", SEL, "Rüstem Ağa! Tezgâhımın kapısına mühür basmışsın; kokum içeride, ben dışarıda. Baharat sigorta istemez, prim de istemez!", then="n32")
N(d, "n32", RUS, "Selin Hanım, canım dostum, ödenmemiş prim yedi gündür kayıtlı. Mühür bir hatırlatma; açtırması yalnızca beş akçe.", then="n33")
N(d, "n33", SEL, "Hatırlatma! Mührün kokusunu aldım: sığır donyağı, ucuz boya. Kırmızı mumu bile taklit ediyorsun. Ne zaman çıraklığa başladın?", then="n34")
N(d, "n34", RUS, "Taklit ayıp söz, canım. Kızıl mum Konsey’in; ben yalnız taşıyıcıyım. Taşıyıcının payı da prim olur, o kadar.", then="n35")
N(d, "n35", SEL, "Konsey, Konsey! Her duvar ‘Konsey’ diyor, ben görmedim; kokusunu da almadım. Tokalaşıp bırakmıyorsun Rüstem, kemik kırılıyor.", then="n36")
N(d, "n36", NAR, "İkisi birden sana döner: Selin tanık arıyor, Rüstem müşteri. Kâtipler yazmayı bırakmış; mum ısıtıcıları çıtırdıyor.",
  ch=[C("Selin’in mührü kalkmadan poliçe almam.", "n37a", tone="yigitlik"),
      C("Mührü kim kaldırır? Konsey mi, siz mi? Yazılı yetki gösterin.", "n37b", tone="kurnazlik"),
      C("Mühür kokuyu kapatmaz. Sepeti içeri alın; kimse ceza kesmesin.", "n37c", tone="hikmet")])
N(d, "n37a", RUS, "Tabii tabii! Kimse kimseyi mecbur etmez dostum. Mührü kaldırırım… yarın sabah, kâtip uyandığında.", then="n38")
N(d, "n37b", RUS, "Yetki mi? ‘Başkâtip onayladı’ yazısı yetkidir dostum. Ben imza atmam, yalnız satarım; imzayı satmak ayrı bir iş.", then="n38")
N(d, "n37c", RUS, "Kokuyu kapatamaz, doğru dostum. Ama kayıtlı olan sepettir, koku değil. Mührü yarın değerlendiririz.", then="n38")
N(d, "n38", SEL, "Yarın! Yarın tezgâhım olacak mı, onu da söylesene. Kardeşim, bu adamın ‘yarın’ı bir kilit, anahtarı da kendinde.", then="n40")

# --- Sahne 5: pusula kapağı pazarlığı
N(d, "n40", RUS, "Selin Hanım’ın durumu bir örnek dostum: sigortasız kapanır; sigortasız ve kefilsiz olana başka daire bakar. Asıl işe gelelim.",
  then="n41", scene=("5", "Pusula kapağı pazarlığı"))
N(d, "n41", RUS, "Elinizde Murad’ın pusulası var; kapağındaki iğne bir kapı kazılınca döner. Alarm, değil mi? Görmeden poliçe yazılmaz.", then="n42")
N(d, "n42", RUS, "Gösterin, kayda geçsin. Göstermezseniz o da kayda geçer; prim yükselir. Seçim sizin dostum, her seçimin fiyatı var.",
  ch=[C("Göster. ‘Bak, ama dokunma.’", "n43a", tone="yigitlik"),
      C("Sakla. ‘Bu kapak bir sözün; benim değil.’", "n43b", tone="hikmet"),
      C("Sahte kapak göster: tezgâhtan bir bakır kazan kapağı al.", "n43c", tone="kurnazlik")])
N(d, "n43a", NAR, "Kapağı avucunda tutup uzatırsın. İğne titrer, sonra yere, avlu taşlarının altına doğru eğilir. Rüstem’in gözü bir an parlar, sonra söner.",
  then="n44a")
N(d, "n44a", RUS, "Aşağıyı gösteriyor dostum… Demek mahzende hâlâ bir şey var. Çok güzel haber; sizinle dostluk kâr getirir.", then="n45")
N(d, "n43b", NAR, "Kapağı avucunda sıkıca tutarsın. Rüstem gülümsemesini bozmaz; yalnız parmakları masada hesap sayar gibi hızlanır.", then="n44b")
N(d, "n44b", RUS, "Söz mü, dostum? Söz sigortalanmaz ama denemeyi severim. Fikriniz değişirse indirimli.", then="n45")
N(d, "n43c", NAR, "Tezgâhtan bir bakır kazan kapağı uzatırsın. Rüstem çevirir, kulağına dayar, ucunda iğne arar gibi bakar.", then="n44c")
N(d, "n44c", RUS, "Kazan kapağı… Güzel; yalnız çorbası eksik. Sahteyi gösteren, gerçeğini değerli bulur dostum. Prim iki katı.", then="n45")
N(d, "n45", RUS, "Bu da hoş geldin primi: kırk akçe. Geri istemem; dostluk bedelli, ama ilk el bedava.",
  eff=[gold(40), cue("kese_aldin")], then="n46")
N(d, "n46", NAR, "Selin parayı, sonra Rüstem’in gülümsemesini koklar gibi süzer. Hiçbir şey demez; burnu söylüyor.", then="n47")
N(d, "n47", RUS, "Bu hanın altını size ücretsiz göstereceğim dostum. Yeter ki yarın yine gelin.", eff=[done("sp_24_kizil_muhur")])

# =====================================================================================================
# PERDE 25 — Şahmaran’ın Gözcüsü (mağara kapısı; Muhafız — Karar D07: kılıç / şifa iksiri / sır sözü; ‘sır ≠ yalan’; Defne’nin poşeti; Parça IV’ün sandığı)
# =====================================================================================================
d = new("dlg_sp25_sahmaranin_gozcusu", "sp25", BEL, "sp_25_sahmaranin_gozcusu", "Şahmaran’ın Gözcüsü", "node_gulek_hani", "n01",
        "Gülek Hanı’nın arkasında yılan pulundan kapı; Belkıs’ın fısıltısı ve Şahmaran Muhafızı (Karar D07: kılıç / 1 şifa iksiri / sır sözü); "
        "‘sır saklamak yalan söylemek değildir’; Selin Defne’nin baharat poşetini uzatır; kanca: ‘Sandık benim ninemin. Anahtarı yemekte.’; Ege açılır.",
        mode="ikili")
N(d, "n01", NAR, "Gülek Hanı’nın arkasındaki yamaçta bir kapı: ne demir ne ağaç; üst üste binmiş binlerce taş pul, nefes alır gibi kıpırdıyor.",
  eff=[cue("magara_kapi")], then="n02", scene=("1", "Mağara girişi"))
N(d, "n02", SEL, "Burnum kapanıyor, kardeşim. Baharat bile kokusunu içine çeker burada: soğuk taş, eski yılan, ürkmüş hayvan. Bu kapı bekçisiz değil.", then="n03")
N(d, "n03", NAR, "Pulların arasındaki bir yarıktan fısıltı gelir; yakından mı uzaktan mı, belli değil. Biri gözünü yarı kısıp seni süzüyor.", then="n04")
N(d, "n04", BEL, "Dağın sesini tanıdın, geldin. Mağara konuşanı değil, dinleyeni sever. Adım Belkıs; Murad söylemiş, yel de söylemiş.",
  ch=[C("Murad yalan söylememi yasaklamıştı. Sana yalan söylemem.", "n05a", tone="hikmet"),
      C("Murad’ı arıyorum. Bildiğini anlat.", "n05b", tone="yigitlik"),
      C("Burada bir bekçi varmış. Kimseyi incitmek istemem.", "n05c", tone="merhamet")])
N(d, "n05a", BEL, "Yalan söylememek her şeyi söylemek değildir; bunu da öğreneceksin. Mağara hepsini bir kerede vermez; ben de vermem.", then="n06")
N(d, "n05b", BEL, "Bildiğimi anlatırım; hepsini değil. Önce kapı: bekçi seni sayacak, ben tartacağım.", then="n06")
N(d, "n05c", BEL, "İncitmemek bir başlangıç, yetmez. Bekçi niyete bakar; ama niyetin ağırlığını elinde de arar.", then="n06")
N(d, "n06", BEL, "Altı kapının dördüncüsünü ben tutarım: Sır. Şahmaran ahdi şu: yer, ad ve kapı bir kez saklanırsa bir daha ele verilmez.", then="n06b")
N(d, "n06b", BEL, "Kapının önünde ahdin muhafızı yatar; ahit bozulunca uyanır. Onu yenmeni değil, anlamanı isterim. Sır, yılan gibidir.", then="n06c")
N(d, "n06c", BEL, "Sıkı tutarsan ısırır, gevşek tutarsan kaçar. Doğru tutmayı yalnız bedelini bilen öğrenir.", then="n07")
N(d, "n07", NAR, "Pulların içinden iri bir gövde sıyrılır: taş gibi gri, kalın, gözleri iki kor. Nefesinde toprak sesi, ıslık değil.", then="n10")

# --- Sahne 2: Muhafız (Karar D07)
N(d, "n10", NAR, "Muhafız önünde durur. Arkanda Selin nefesini tutmuş. Bekçiyi geçmenin üç yolu var; üçünün bedeli de ayrı.",
  then="n10b", scene=("2", "Muhafız: Karar D07"))
N(d, "n10b", SEL, "Kardeşim, baharatçı olarak söylüyorum: tadını bilmediğin şeye kılıç çekme. Çorba bozulur, tuz gider, yara kalır.", then="n11")
N(d, "n11", BEL, "Seç. Yılan seçimini tartar: kılıç, merhem ya da söz. Seçtiğin, seninle yürür.",
  ch=[C("Kılıçla geç. (Belkıs’ın güveni azalır; ‘oy’ için ek görev gerekir)", "n20y", tone="yigitlik",
        eff=[flag("flag_sahmaran_oldur"), trait("yigitlik", 8), rel(BEL, -10), pendq("q_kefalet_mersin")]),
      C("1 şifa iksiri sun. (Belkıs’ın güveni artar; muhafızın pulu sende kalır)", "n20p", tone="merhamet", cond=c_item("item_pot_sifa", 1),
        lock="[1 şifa iksiri gerekir]", eff=[take("item_pot_sifa", 1), flag("flag_sahmaran_panzehir"), trait("merhamet", 8), rel(BEL, 10), startq("q_kefalet_mersin")]),
      C("Sır sözü ver. (Mağarayı söylemezsin; Muhakeme’de Belkıs’ı yalnız rızasıyla çağırırsın)", "n20s", tone="hikmet",
        eff=[flag("flag_sahmaran_soz"), trait("hikmet", 8), rel(BEL, 8), startq("q_kefalet_mersin")])])
N(d, "n20y", NAR, "Kılıcı çekersin. Muhafız ağır ama çevik; üç savuruşta taş pulları dökülür, gövdesi eşiğe yığılır. Mağaradan uzun bir ıslık yükselir.",
  eff=[cue("muhafiz_dustu")], then="n21y")
N(d, "n21y", BEL, "Yılan söylemeden öldü. Mağara bunu unutmaz, ben de unutmam. Oyum için bir bedel ödeyeceksin; ödemeden yürümezsin.", then="n22y")
N(d, "n22y", BEL, "Muhakeme günü oyum bir koşula bağlı: kefilsiz bir aileye bir gece kapını aç. Yılanın borcunu insanın kapısı öder.", then="n23y")
N(d, "n23y", SEL, "Kılıç hızlı kardeşim, pazarlık yavaş. Yavaşlar genelde hızlıdan uzun yaşar. Not ettim.", then="n30")
N(d, "n20p", NAR, "Şişeyi açarsın; kızıl iksirin buharı havaya karışır. Muhafız başını kaldırır, kıpırdamadan koklar. Gözlerindeki kor soluklaşır.",
  eff=[cue("muhafiz_yatti")], then="n21p")
N(d, "n21p", NAR, "Taş pulların çatlaklarına iksir damlar. Muhafız başını yere bırakır; boynundan soğuk, mat yeşil bir pul düşer, avucuna yuvarlanır.", then="n22p")
N(d, "n22p", BEL, "İyi. Yılan yaralıydı, sen yarasına baktın. Mağara bunu da unutmaz. Pulu sakla; mağaranın dilinde ‘geçti’ demek.", then="n22p2")
N(d, "n22p2", BEL, "Gülek’te her yılan seni tanıyacak. İnsanlar tanımaz, yazık; insanın burnu yılandan körelmiştir.", then="n23p")
N(d, "n23p", SEL, "Yılanı kokuyla değil yarasıyla tanırlarmış. Bunu bilmiyordum kardeşim; pazarlığa da yarar.", then="n30")
N(d, "n20s", NAR, "Elini kalbine koyarsın. Muhafız başını eğer; pulların ucunda tek tek soluk ışıklar yanar, söz her pula yazılıyor gibi.",
  eff=[cue("muhafiz_soz")], then="n21s")
N(d, "n21s", BEL, "Mağaranın yerini, kapısını, yılanını kimseye söylemeyeceksin. Ne rüşvetle, ne korkuyla, ne sevgiyle. Söyle, ben duyayım.", then="n22s")
N(d, "n22s", NAR, "Cümleyi sen söylersin; kelimeleri tartarak, hiçbirini düşürmeden. Muhafız gözünü yumar; ışıklar bir bir söner.", then="n23s")
N(d, "n23s", BEL, "Söz. Yılan duydu, pullar duydu. Sözün ağırlığını omzunda taşıyacaksın; Hagop’un masalını bilirsin.", then="n23s2")
N(d, "n23s2", BEL, "Bir şey daha: Muhakeme’de beni tanık çağırırsan rızam gerekir. Sözün bedeli budur; bedeli bilen yürür.", then="n24s")
N(d, "n24s", SEL, "Duyduğum her sözün fiyatı olur; bunun fiyatı yok, o yüzden en pahalısı. Ben duymadım kardeşim; görmedim, tadına bakmadım.", then="n30")

# --- Sahne 3: Sır ve yalan
N(d, "n30", NAR, "Pullar aralanır; içeriden soğuk, kuru bir nefes gelir. Belkıs ilk kez yüzünü gösterir: gri gözler, elinde yağlı bir fener.",
  then="n31", scene=("3", "Belkıs: sır ile yalan"))
N(d, "n31", BEL, "İçeri girmeyeceksin, henüz. Önce şunu duy: sır saklamak yalan söylemek değildir; yalan söylemek de sır saklamak değildir.", then="n32")
N(d, "n32", BEL, "Sır kapıyı kapalı tutar; yalan kapıyı yok sayar. Biri güveni korur, öbürü güveni yer. Murad bunu bilirdi; bazen unuturdu.",
  ch=[C("Saklanan şey de bir yalan değil mi?", "n33a", tone="kurnazlik"),
      C("Camsab sözünü tutsaydı Şahmaran yaşar mıydı?", "n33b", tone="hikmet"),
      C("Kapı kapalıysa kefilsizler nereye gider?", "n33c", tone="merhamet")])
N(d, "n33a", BEL, "Saklamak başka, yok saymak başka. Kapıyı örtersin; kilitlemezsin, yok da saymazsın. Örtülü kapı tıklanınca açılır.", then="n34")
N(d, "n33b", BEL, "Pullu Hanım, Camsab, Kor. Sözün ağırlığını omuzlayan yatar. Camsab yatmadı; yatan başkası oldu. Sözü tutan sağ kalır mı, bilemem.",
  then="n34")
N(d, "n33c", BEL, "Mağara yalnız ahit saklamaz; canını yakacak şeyleri de saklar. Zamanı gelince anlatırım. Hepsini değil.", then="n34")
N(d, "n34", BEL, "Bir gün biri sana mağarayı sorarsa ‘bilmiyorum’ deme; o yalan olur. ‘Söyleyemem’ de; o sır olur. Yılan farkı duyar.", then="n40")

# --- Sahne 4: Bekçi payı, Defne’nin poşeti, kanca
N(d, "n40", BEL, "Bekçi payı: muhafızı geçene mağara yol parası verir, eski âdet. Bir de panzehir: muhafızın zehri öldürmez, uyutur. Taşı; Ege’de lazım olur.",
  eff=[gold(360), give("item_pot_panzehir", 1), cue("kese_aldin")], then="n41", scene=("4", "Poşet ve sandık"))
N(d, "n41", SEL, "Kuzenimin ulağı sabah geldi, kardeşim. Bir poşet baharat: kimyon, sumak, kuru nane. Bir de not: ‘Karnını doyur, ahit sonra.’ Haklı.", then="n42")
N(d, "n42", NAR, "Selin poşeti burnuna götürüp kokladıktan sonra sana uzatır. Bezin kenarına küçük bir kekik dalı işlenmiş: Defne’nin işareti.",
  ch=[C("Defne iyi mi? Başka bir şey yazmamış mı?", "n43a", tone="merhamet"),
      C("Poşetin ağzını kim açtı? Ulak mühürsüz mü geldi?", "n43b", tone="kurnazlik"),
      C("Poşeti al. Yola çıkmadan karnımı doyururum.", "n44")])
N(d, "n43a", SEL, "İyi demek istiyor ama iyi yazmıyor; yazısı kekik gibi: yarısı yaprak, yarısı dal. Ağını hâlâ sormadım, kardeşim.", then="n44")
N(d, "n43b", SEL, "Mührü sağlam, ağzı sağlam. Kokusunu da aldım; kekik, Defne, bir de yol tozu. Başka koku yok. Merak etme.", then="n44")
N(d, "n44", BEL, "Sandık benim ninemin. Anahtarı yemekte.",
  eff=[unlock("node_aydin"), unlock("node_kusadasi"), unlock("node_soke_hani"), unlock("node_efes"), done("sp_25_sahmaranin_gozcusu")])

# =====================================================================================================
# PERDE 26 — Baharat Şifresi (Belkıs’ın ninesinden kalma sandık: tatlı, tuzlu, acı, ‘kendi tadın’; Murad’ın çorbası; köken varyantı; Selma’nın tiftik bohçası)
# =====================================================================================================
d = new("dlg_sp26_baharat_sifresi", "sp26", BEL, "sp_26_baharat_sifresi", "Baharat Şifresi", "node_gulek_hani", "n01",
        "Mağaranın ağzındaki küçük mutfakta Belkıs’ın ninesinden kalma sandık: dört kabartma (tatlı, tuzlu, acı, ‘kendi tadın’); kapı: Aşçılık 22 + ay şerbeti + Sivas böreği + 3 dağ kekiği (tüketilir); "
        "köken varyantı (dördüncü tat: ocak / yol / ot); sandıkta Murad’ın pişirme notu; Selin’in getirdiği Selma haberi; kanca: ‘Hana inecek merdiven sağdaki raf.’",
        mode="ikili")
N(d, "n01", NAR, "Belkıs seni mağaranın ağzındaki küçük bir mutfağa alır: taş ocak, kalaylı kazan, duvarda kuru otlar. Ortada eski, kapaklı bir sandık.",
  eff=[cue("magara_mutfak")], then="n02", scene=("1", "Sandık kapağı: dört tat"))
N(d, "n02", NAR, "Kapakta dört kabartma: bal peteği, tuz kristali, yaprak ve bomboş bir yuva. Silik yazı: tatlı, tuzlu, acı… dördüncüsünde yazı yok.",
  then="n03")
N(d, "n03", BEL, "Ninemin sandığı. Dört tat ister: tatlı, tuzlu, acı. Dördüncüsünü sandık yazmaz; o tat senin. Mağara onu senden alır.", then="n04")
N(d, "n04", SEL, "Benim bilmecem de bu, kardeşim. Cevabı bir sandıkta çıkacak diye aklıma gelmezdi. Baharat yalan söylemez; sandık da söylermiş.",
  then="n05")
N(d, "n05", NAR, "Murad’ın çorbasını hatırlarsın: her handa, her ocakta aynı kazan, aynı sıra. Her seferinde ‘tuzu yetmedi’ derdi; o zaman sormamıştın.",
  ch=[C("Hep aynı sırayla pişirirdi. Sırayı ben de ezberledim.", "n06a", tone="hikmet"),
      C("‘Tuzu yetmedi’ derdi ama kimse bir şey eklemezdi.", "n06b", tone="merhamet"),
      C("Demek çorba bir şifreydi; her ocakta aynı anahtar.", "n06c", tone="kurnazlik")])
N(d, "n06a", BEL, "Sıra, kilidin dişidir. Murad dişi çorbayla öğretmiş; yazıyla öğretseydi ele geçerdi. Yazı ele geçer, tat geçmez.", then="n07")
N(d, "n06b", BEL, "Yetmeyen tuz olmayabilir. Murad’ın kazanında bazen eksik olan, sofradaki boş yerdi. Mağara boş yerleri sayar.", then="n07")
N(d, "n06c", BEL, "Şifreye benzemez, yemeğe benzer: en iyi saklanan kapı sofradaki kapıdır. Murad ihtiyatlıydı; bunu bilirsin.", then="n07")

# --- Sahne 2: Pişirme sınavı (kapı: Aşçılık 22 + üç malzeme)
N(d, "n07", BEL, "Malzeme sende mi? Ay şerbeti, bir sıcak Sivas böreği, üç dal dağ kekiği: tatlı, tuzlu, acı. Elin de yirmi iki aşçılığı bulmalı.",
  ch=[C("Pişirmeye başlayayım. (Aşçılık 22; şerbet, börek, 3 kekik)", "n08", cond=c_skill("cooking", 22), lock="[Aşçılık 22 gerekir]"),
      C("Henüz hazır değilim.", "n07x")], scene=("2", "Pişirme sınavı"))
N(d, "n07x", BEL, "Mağara beklemeyi bilir. Malzemeni topla, elini yetiştir; kazan soğumaz, sandık da kaçmaz.", eff=[bekle()])
N(d, "n08", SEL, "Önce tezgâha dizelim: neyin var, neyin yok? Burun yalan söylemez; baharat da söylemez.",
  route=[dict(cond=c_item("item_ay_serbeti", 1), next="n09"), dict(cond=None, next="n08a")])
N(d, "n08a", SEL, "Tatlı eksik, kardeşim. Ay şerbeti getir; Ege’nin hancıları satar, ya da kendin yap. Sandık beklemeyi bilir.", eff=[bekle()])
N(d, "n09", NAR, "Ay şerbetinin kavanozu mum gibi parlıyor; kokusu bal ve gül suyu. Tatlı hazır.",
  route=[dict(cond=c_item("item_sivas_boregi", 1), next="n10"), dict(cond=None, next="n09a")])
N(d, "n09a", SEL, "Tuz eksik. Sıcak bir Sivas böreği olmalı; tuz sıcakta konuşur, soğukta susar. Taze bir tane getir.", eff=[bekle()])
N(d, "n10", NAR, "Sivas böreği hâlâ buharlı, kenarları çıtır. Tuzlu hazır.",
  route=[dict(cond=c_item("item_dag_kekigi", 3), next="n11"), dict(cond=None, next="n10a")])
N(d, "n10a", BEL, "Acı eksik: üç dal dağ kekiği. Kekik acıdır ama sadık acıdır; dilini yakmaz, seni uyarır. Üç dal getir.", eff=[bekle()])
N(d, "n11", NAR, "Üç dal dağ kekiği kuru ve yeşil kokuyor. Üç tat hazır; dördüncüsü sende.", then="n12")
N(d, "n12", NAR, "Kazanı ocağa koyarsın. Belkıs elini ocağa tutup ısıyı ölçer; Selin burnunu kazana yaklaştırıp gözünü kısar.",
  eff=[take("item_ay_serbeti", 1), take("item_sivas_boregi", 1), take("item_dag_kekigi", 3), cue("corba_kazan")], then="n13")
N(d, "n13", BEL, "Murad’ın sırası yoktu, eli vardı. Önce neyi ısıtırsın? Dilin değil, elin bilsin.",
  ch=[C("Kekiği: acı önce uyarsın, çorba uyanık kalsın.", "n14a", tone="yigitlik"),
      C("Böreği ufalarım; tuz sıcak girsin.", "n14b", tone="merhamet"),
      C("Önce koku dinlenir; sıra kendiliğinden gelir.", "n14c", tone="hikmet"),
      C("Şerbeti sona bırakırım; tatlı son sözdür.", "n14d", tone="kurnazlik")])
N(d, "n14a", BEL, "Acı önce konuşur, kapı önce uyarır. Yalnız uyarı uzarsa kimse kapıya gelmez. Ölçülü ol.", then="n15")
N(d, "n14b", BEL, "Tuz sıcakta konuşur, doğru. Murad bu yüzden hep sıcak yedirirdi; soğuk börek yalnız karın doyurur.", then="n15")
N(d, "n14c", BEL, "Koku sırayı fısıldar; dinleyen kazanı yakmaz. Murad’ın tek öğüdü buydu: sabret.", then="n15")
N(d, "n14d", SEL, "Tatlı son söz, evet; ama son sözü beğenmeyen ilk sözü de unutur. Dikkat et kardeşim, baharat sabırsızı sevmez.", then="n15")
N(d, "n15", BEL, "Üç tat kaynıyor. Dördüncüsü sende: cebinden, elinden, geçmişinden, senden olanı kat. Ne olduğunu ben bilemem.",
  route=[dict(cond=c_origin("blacksmithApprentice"), next="o_d"), dict(cond=c_origin("youngCaravaneer"), next="o_k"),
         dict(cond=c_origin("travelingHerbalist"), next="o_s"), dict(cond=None, next="o_d")])
N(d, "o_d", NAR, "Cebinden ocak külü ve bir kor çıkarırsın; kapağın kenarına, dumanı çorbaya sızacak biçimde koyarsın. Duman, demir, ateş: ocağın tadı.",
  then="n16")
N(d, "o_k", NAR, "Tulumundan son yudum yol suyunu, avucundan bir tutam yol tuzunu dökersin. Deri, toz, tuz: kervanın tadı.", then="n16")
N(d, "o_s", NAR, "Çantandan yalnız senin bildiğin bir otu, sabah toplanmış acımsı civanperçemini kazana bırakırsın. Çiğ, toprak, yaprak: yeşilin tadı.",
  then="n16")
N(d, "n16", NAR, "Kapağı kapatırsın. Buhar üç kez yükselip iner; kapaktan dört ayrı koku sızıyor ve hiçbiri ötekine karışmıyor.", then="n17")
N(d, "n17", SEL, "Dört koku ayrı ayrı duruyor, karışmadan. Murad’ın çorbası böyleydi: dört yabancı, bir sofra. Baharatla olmaz bu; elle olur.", then="n18")

# --- Sahne 3: Sandık açılır; Murad’ın notu; Selma haberi; kanca
N(d, "n18", NAR, "Çorbadan dört damla kabartmalara indirirsin: petekte bal, kristalde tuz, yaprakta acı, boş yuvada senin tadın. Kapak içten ‘tık’ der.",
  then="n19", scene=("3", "Sandık açılır"))
N(d, "n19", BEL, "Tadını tanıdı. Sandık yalnız sana açılırdı, Murad öyle kurmuş. Çorba şifreydi ama asıl ihtiyattı.", then="n20")
N(d, "n20", NAR, "Kapak yavaşça kalkar. İçinde yağlı bir bez; bezin üstünde, Murad’ın el yazısıyla katlanmış bir not.",
  eff=[clue("clue_murad_corba")], then="n21")
N(d, "n21", MUR, "Evlat, çorba dört tattır: tatlı kapıyı yumuşatır, tuz kapıyı korur, acı kapıyı uyarır. Dördüncüsünü ben koymadım; o senin.",
  style="letter", then="n22")
N(d, "n22", MUR, "‘Tuzu yetmedi’ dediğimde yetmeyen tuz değildi; sofradaki boş yerdi. Tadı yazıya dökmedim: yazı ele geçer, tat geçmez. — M.",
  style="letter", then="n23")
N(d, "n23", NAR, "Notun altında deri bir kese: yüz yirmi akçe ve üstünde ‘yol parası’ yazılı bir etiket. Murad seni hiç aç yola çıkarmazdı.",
  eff=[gold(120), cue("kese_aldin")], then="n24")
N(d, "n24", SEL, "Bir de benden. Ankara’dan Selma Hanım’ın tiftik bohçası geldi; atkı sana. Kâğıdında babasının yatak bedelinin son taksitini ödemiş.",
  then="n25")
N(d, "n25", SEL, "Makbuzun altına Şifaiye ‘devam eder’ diye not düşmüş. Son taksit ödenince bedel bitmez demek. Bu hesap burnuma yalan koktu.",
  ch=[C("Makbuzu sakla. Bu satır bir gün delil olur.", "n26a", tone="kurnazlik"),
      C("Selma’ya yaz: yatak bedeli bitmedi ama yalnız değil.", "n26b", tone="merhamet")])
N(d, "n26a", SEL, "Saklarım. Makbuz yalan söylemez; yalan söyleyen onu yazan eldir. Kardeşim, kâğıt da koku bırakır.", then="n30")
N(d, "n26b", SEL, "Yazarım. Selma Hanım ‘yalnız değilsin’ cümlesini bohçada atkıyla saklar; ikisi de sıcak tutar.", then="n30")
N(d, "n30", NAR, "Sandığın dibinde bir kâğıt daha: Murad’ın eski yazısıyla tek satır: ‘Hana inecek merdiven sağdaki raf.’",
  eff=[done("sp_26_baharat_sifresi")])

# =====================================================================================================
# PERDE 27 — Gülek Hanı: Sır (mahzende sekiz sandık; defter: çal / kopyala / bırak; Belkıs ↔ Rüstem: sır ↔ sigorta; ‘Murad bir zamanlar kırmızı mum yakardı’ — R12;
#            Belkıs’ın kefaleti ve Parça IV)
# =====================================================================================================
d = new("dlg_sp27_gulek_sir", "sp27", BEL, "sp_27_gulek_sir", "Gülek Hanı: Sır", "node_gulek_hani", "n01",
        "Rüstem’in ‘ücretsiz’ mahzen turu: sekiz sandık, kâtipler yokken defter (çal / kopyala / bırak); Belkıs sağdaki raftan çıkar, sır ↔ sigorta düeti ve Rüstem’in ağız kayması (tanık + 1 müdahale: ‘söyleyemem’ ile ‘bilmiyorum’); "
        "Belkıs’ın sorusu (sır ile yalan), R12: ‘Murad bir zamanlar kırmızı mum yakardı’; kefalet töreni, Ahit’in 4. satırı, Parça IV; kanca: ‘Gerçeği hâlâ sen seçersin.’",
        mode="tanik")
N(d, "n01", NAR, "Rüstem sözünü tutar: seni kendi eliyle hanın altına indirir. Merdivenin sonunda geniş bir tonoz; ortada sekiz kalın sandık.",
  eff=[cue("gulek_mahzen")], then="n01b", scene=("1", "Mahzen: defterler"))
N(d, "n01b", NAR, "Ferhat’ın seyir defterindeki sekiz sandık: tam sekiz. Üç yıl önce mühürsüzdüler; şimdi her kapakta taze kırmızı mum.", then="n02")
N(d, "n02", RUS, "İşte sözüm dostum: hanın altı ücretsiz! Sekiz sandık, sekiz bölge. Her kefilin adı, her borcun tarihi burada. Kimse bu defterden kaçamaz.",
  then="n03")
N(d, "n03", NAR, "Kâtiplerin masaları boş, mangallar sönük: öğle paydosu. Sağdaki rafın arkası duvarın öbür yerlerinden soğuk; tozunda eski bir el izi var.",
  then="n04")
N(d, "n04", RUS, "Bir saniye dostum! Üst katta bir poliçe bekliyor. Dokunmayın; bakmak ücretsiz. Bakmak da kayda geçer tabii, şaka şaka!", then="n05")
N(d, "n05", NAR, "Ayak sesleri uzaklaşır. Sandıklardan birinin mührü çatlak; kapağı bir parmak aralık, içinde yağlı deri ciltli bir defter görünüyor.",
  then="n06")
N(d, "n06", NAR, "Sayfalarda adlar, tarihler; bir sütunda kefil, bir sütunda ‘yatak’ ve bir sayı. Her satırın sonunda sola yatık, ölçülü bir paraf.",
  eff=[clue("clue_gulek_defterleri")], then="n07")
N(d, "n07", NAR, "Rüstem dönmeden birkaç dakikan var. Ne yaparsın?",
  ch=[C("Defteri koltuğuna sok. (Alarm çalabilir; Rüstem’in güveni kırılır)", "n10y", tone="yigitlik"),
      C("Sayfaları kendi defterine kopyala. (Zaman alır; fark edilmezsen delil olur)", "n10k", tone="kurnazlik", eff=[flag("flag_defter_kopya")]),
      C("Dokunma, kapağı örtüp bırak. (Eli boş çıkarsın; güven kalır)", "n10b", tone="hikmet")])
N(d, "n10y", NAR, "Defteri çekersin; kapağın altında gizli bir tel gerilir. Tavandaki küçük çan tek, tiz bir vuruşla çalar.",
  eff=[cue("mahzen_cani"), rel(RUS, -4)], then="n11y")
N(d, "n11y", NAR, "Defteri geri bırakırsın; tel gevşer, çan susar. Ama üst katta kapı çarpıldı: merdivende ayak sesleri hızlanıyor.", then="n12")
N(d, "n10k", NAR, "Kendi defterini sandığa yaslarsın; sayfa sayfa adlar, tarihler, yatak sayıları. Kalemin sesi taş tonoza karışıyor.", then="n11k")
N(d, "n11k", NAR, "Son sayfayı bitirdiğin an merdivende ayak sesleri duyulur. Defteri kapatır, mührün çatlağını parmağınla örtersin.", then="n12")
N(d, "n10b", NAR, "Kapağı örtüp elini çekersin. Bazı kapılar kapalı kaldığı için güvendir; sandıkların soğuğu biraz daha hafifler.",
  eff=[rel(BEL, 3)], then="n12")

# --- Sahne 2: Belkıs ↔ Rüstem düeti (tanık)
N(d, "n12", NAR, "Rüstem dönüyor. Aynı anda sağdaki raf gıcırdayarak yana kayar; fenerini kaldırmış Belkıs arkasından çıkar.",
  then="n13", scene=("2", "Sır ile sigorta: Belkıs ve Rüstem"))
N(d, "n13", RUS, "Hanım Belkıs! Davetsiz… yani sürpriz. Mahzen kayıtlı alandır; sizin raflarınız ruhsatsız, hanımefendi.", then="n14")
N(d, "n14", BEL, "Bu hanın altı davetsiz de olsa ayağımı tanır. Mağara kayda geçmez, Rüstem; rafın arkası senin kâğıdına yazılmaz.", then="n15")
N(d, "n15", RUS, "Kayda geçmeyen şey korunamaz hanım. Yazarım ki kaybolmasın, sigortalarım ki çalınmasın. Prim yalnızca simgesel.", then="n16")
N(d, "n16", BEL, "Kayıt koruma değil, saymaktır. Sayılan bir gün satılır. Sır sayılmaz, Rüstem; sır tutulur. Güveni ucuzlatan, güvenenin uykusunu ucuzlatır.",
  then="n17")
N(d, "n17", RUS, "Kırmızı mum bizim değil hanım, eski bir ustanın kalıbı. Biz yalnız eritip basıyoruz; usta kalıbını bırakıp da…", then="n18")
N(d, "n18", BEL, "Rüstem.", then="n19")
N(d, "n19", RUS, "…Kabalık ettim. Fiyatsız konuşunca dilim hep kayar.", then="n20")
N(d, "n20", RUS, "Dostum, siz tanıksınız: hanımın mağarasını kayda almalıyım, konum için. Gördünüz mü bu mağarayı? Yazmam gerek.",
  ch=[C("Söyleyemem.", "n21a", tone="hikmet"),
      C("Hanımın sırrını sormak ayıptır, Rüstem Ağa.", "n21b", tone="merhamet"),
      C("Bilmiyorum. (Rüstem’i atlatırsın; Belkıs yalanı duyar)", "n21c", tone="kurnazlik"),
      C("Siz söyleyin: o kalıbı kim yaptı, Rüstem Ağa?", "n21d", tone="yigitlik")])
N(d, "n21a", BEL, "Doğru söz: ‘söyleyemem’. Yalan değil, sır. Bu farkı yılan da duyar, mağara da.", eff=[rel(BEL, 5)], then="n21a2")
N(d, "n21a2", RUS, "Söyleyemem mi? Defterde ‘söyleyemem’ diye sütun yok dostum! Sütun açmak da prim ister, hay hay.", then="n22")
N(d, "n21b", BEL, "Ayıptır, evet. Eski bir söz bu; eskiliği değeri. Sırrı da kibarlığı da kayda geçirmek isteyen ikisini birden yitirir.",
  eff=[rel(BEL, 5)], then="n22")
N(d, "n21c", BEL, "‘Bilmiyorum’ mu? Yalan; yılan duydu, ben de duydum. Bilmeyen bunu der; bilip diyen kapıyı yok sayar.",
  eff=[rel(BEL, -5)], then="n22")
N(d, "n21d", RUS, "Kalıp mı? Ben… ustamızın… Hay Allah, çay! Çay söyleyeyim size dostum, çay da ücretsiz, hesapta yok.", then="n21d2")
N(d, "n21d2", BEL, "Soru yerini buldu. Rüstem korkunca çay ısmarlar; ne kadar korktuysa çay o kadar sıcak olur.", eff=[rel(BEL, 3)], then="n22")
N(d, "n22", NAR, "Üst kattan bir kâtip seslenir: ‘Ağam, Mersin’den biri mühür davası için bekliyor!’ Rüstem ellerini ovuşturup merdivene yönelir.", then="n23")
N(d, "n23", RUS, "Müşteri bekletilmez. Siz tanıksınız dostum: hanım sigortasız, ben suçsuz. Prim, gelecek sefere.", then="n30")

# --- Sahne 3: Belkıs’ın sorusu; R12
N(d, "n30", NAR, "Rüstem’in ayak sesi merdivende kaybolur. Belkıs rafı geri iter; taş taşa oturur. Mahzenin soğuğu mağaranın soğuğuna benzer.",
  route=[dict(cond=c_flag("flag_defter_kopya"), next="n30k"), dict(cond=None, next="n31")], scene=("3", "Belkıs’ın sorusu: sır ve yalan"))
N(d, "n30k", BEL, "Mürekkep taze kokuyor; kopya sende. Sır kopyalanınca çoğalır, bir tarafı hep sızar. Kimin eline vereceğini iyi tart.",
  eff=[rel(BEL, 2)], then="n31")
N(d, "n31", BEL, "Rüstem’in dili ucuz, sorusu pahalıydı. Şimdi benimkini soracağım: sır ile yalan arasındaki fark, sence ne?",
  ch=[C("Sır güveni korur; yalan güveni harcar.", "n32a", tone="hikmet"),
      C("Sır birini korumak için susmaktır; yalan kendini korumak için konuşmak.", "n32b", tone="merhamet"),
      C("Sır yakalanınca bedel getirir; yalan yakalanınca utanç.", "n32c", tone="kurnazlik")])
N(d, "n32a", BEL, "Doğru ama yarım. Sır kimin güvenini korur? Sahibi belli olmayan sır, sır değil, hapistir.", eff=[rel(BEL, 2)], then="n33")
N(d, "n32b", BEL, "Korunan kim, o önemli. Kendini koruyan susarsa yalan söylemiş olur. Doğru tarafa yaklaştın.", eff=[rel(BEL, 3)], then="n33")
N(d, "n32c", BEL, "Bedel ve utanç: ikisini ayıran sensin. Utanç yalandan doğar, bedel sırdan. Bunu bilen fısıldamayı bilir.", eff=[rel(BEL, 2)], then="n33")
N(d, "n33", BEL, "Parçayı vermeden önce sana bir şey söyleyeceğim: sır değil, gerçeğin yarısı. Murad bir zamanlar kırmızı mum yakardı.",
  eff=[clue("clue_murad_muhurdar")], then="n34")
N(d, "n34", BEL, "Sivas’ta Heyet’in Mühürdarı’ydı; o Heyet bugün Konsey. Mum, mühür, kalıp onun elindeydi. Rüstem’in bastığı kalıp hâlâ onun kalıbı.", then="n35")
N(d, "n35", BEL, "Bir kış mumu söndürdü ve gitti. Nedenini bilirim; yarısını söylerim. Öbür yarısı Murad’ın ağzında, sana borcu.",
  ch=[C("Rüstem’in kalıbı Murad’ın kalıbı… Demek her şeyi o kurmuş.", "n36a", tone="kurnazlik"),
      C("Bunu bana neden söylemedi? Mektuplarında bile yoktu.", "n36b", tone="merhamet"),
      C("Mum yakan da söndüren de aynı el olabilir.", "n36c", tone="hikmet"),
      C("Bulduğumda yüzüne söylerim. Kaçacak yeri kalmadı.", "n36d", tone="yigitlik")])
N(d, "n36a", BEL, "Kurmadı; öğretti. Kalıp, kuranın değil kullananın olur. Murad bunu bilir; bu yüzden gitti.", then="n40")
N(d, "n36b", BEL, "Sır saklamak yalan söylemek değildir; ama sevene saklanan sır da yara açar. Murad bunu bilirdi, bazen unuturdu.", then="n40")
N(d, "n36c", BEL, "Aynı el… Doğru. O el hâlâ ürküyor. Yarasını belki sen kapatacaksın; belki başkası.", then="n40")
N(d, "n36d", BEL, "Yüzüne söylersin. Ama önce dinlersin; Murad’ın yarım bıraktığı cümleyi sen tamamlama.", then="n40")

# --- Sahne 4: Belkıs’ın kefaleti ve Parça IV
N(d, "n40", NAR, "Belkıs fenerini yere koyar; koynundan yağlı bezli koyu yeşil bir taş çıkarır. Yüzünde yılan pulu gibi desen var; taş uyur gibi sessiz.",
  then="n41", scene=("4", "Parça IV: Belkıs’ın kefaleti"))
N(d, "n41", BEL, "Kefaleti söylemeden önce kapıdaki muhafızı anacağım. Çünkü bu taş, kapının rızasıyla verilir.",
  route=[dict(cond=c_flag("flag_sahmaran_oldur"), next="n41y"), dict(cond=c_flag("flag_sahmaran_panzehir"), next="n41p"),
         dict(cond=c_flag("flag_sahmaran_soz"), next="n41s"), dict(cond=None, next="n42")])
N(d, "n41y", BEL, "Yılanı kılıçla geçtin. Taşı yine de veriyorum: kapının rızası kılıca değil, kapıya bağlı. Oyum ayrı; onu hâlâ kazanacaksın.",
  then="n42")
N(d, "n41p", BEL, "Yılanın yarasını gördün; muhafız bunu mağaraya fısıldadı. Taş sana sıcak duracak.", then="n42")
N(d, "n41s", BEL, "Yılana söz verdin; sözün ağırlığı omzunda. Bu taşı da o ağırlığa bağlıyorum: rıza sır gibi ağırdır.", then="n42")
N(d, "n42", BEL, "Kefalet üç sözdür. Bir: rızam var, kimse zorlamadı. İki: bedelini biliyorum, kimse saklamadı.", then="n43")
N(d, "n43", BEL, "Üç: mağarama sığınan her sır, sahibinin rızasıyla konuşur. Rıza vermeyenin sırrı bende kalır, yalan söylemeden.", then="n44")
N(d, "n44", BEL, "Dördüncü kapının ahdi bu: ‘Sırrı sakladım; yüzümü açmadım, yalan söylemedim.’ Taş yalnız bunu duyunca uyanır.",
  eff=[flag("flag_kefalet_mersin"), cue("parca_uyandi")], then="n45")
N(d, "n45", NAR, "Taşın pulları sırayla ışıldar; tonozdan bir yılan fısıltısı geçer. Belkıs’ın avucunda ak bir iz belirir; süt gibi, ince.", then="n46")
N(d, "n46", BEL, "Parça IV senin. Sır kapıyı kapatmaz; doğru kapıda açar. Avucumdaki iz de bedelimi gizlemez: ‘kefilim’ diyen yüzünü saklayamaz.",
  eff=[give("item_parca_sir", 1)], then="n47")
N(d, "n47", BEL, "Bir de kefilin payı: mağara sandığından yüz otuz akçe. Geri istenmez. Sırdan kâr olmaz, ama emek olur.",
  eff=[gold(130), cue("kese_aldin")], then="n48")
N(d, "n48", NAR, "Taş avucunda soğuk ve ağır; bir yılan gibi kendi kendine sarılıp uyuyor. Aklında tek cümle kalır: Murad bir zamanlar mum yakardı.",
  then="n49")
N(d, "n49", BEL, "Güvenini kaybettiysen, gerçeği hâlâ sen seçersin.", eff=[done("sp_27_gulek_sir")])

# =====================================================================================================
# PERDE 28 — Bağ Bozumu ve Sahte Mektup (festival; Rüstem ‘yanlışlıkla’ F1’i okur; Zeynep’in kemençesiyle L5; Hızır izi YOK)
# =====================================================================================================
d = new("dlg_sp28_bag_bozumu", "sp28", SEL, "sp_28_bag_bozumu", "Bağ Bozumu ve Sahte Mektup", "node_tarsus", "n01",
        "Tarsus’ta Bağ Bozumu: pekmez kazanı, halay, ortak sofra; Rıfat’ın ‘Kızıl Ölçü’ tebliği ve Rüstem’in bağ primi. Rüstem ‘yanlışlıkla’ düşürdüğü F1’i (sahte Matteo mektubu) meydanda okur; "
        "Selin burnuna, Ali misafirliğe, Zeynep kemençeye sığınır. Gece Zeynep L5’i sözsüz teslim eder. Kanca: kâğıttaki üç hilal filigranı mum ışığında görünmeyebilir. Hızır izi yok (kasıtlı boşluk).",
        mode="topluluk")
N(d, "n01", NAR, "Tarsus’ta bağ bozumu: küfeler sırtta, sepetler dolu. Meydanın ortasında bakır bir kazanda şıra köpürüyor; hava üzüm ve duman kokuyor.",
  then="n02", scene=("1", "Bağ Bozumu: kazan, halay, sofra"))
N(d, "n02", SEL, "Kardeşim, burnuma güven: bu şıra yarın pekmez olur. Tezgâhımı mühürlediler ama sofraya mühür vuramadılar; bugün baharat bile gerekmiyor.",
  then="n03")
N(d, "n03", NAR, "Kışlağa inen Yörük kafilesi meydanın kıyısında. Ali kazanın başındaki kalabalığı süzüyor, eliyle havayı sıvazlıyor; sürüsünü sayar gibi.",
  then="n04")
N(d, "n04", ALI, "Misafir, bağ bozumunda kimse elini kucağında oturmaz. Kazan, halay, tebliğ: hangisi eline yakışırsa onu tut; sofra herkese yer ayırır.",
  then="n05")
N(d, "n05", NAR, "Bağ bozumunun üç yüzü var: emek, eğlence, ölçü. Gün batmadan birinden başlamalısın.",
  ch=[C("Kazan başına geç, köpüğü al. (Elin yanar; sofrada yerin olur)", "n10m", tone="merhamet"),
      C("Halayın başına geç. (Yorulursun; meydan seni tanır)", "n10y", tone="yigitlik"),
      C("Direkteki tebliğe bak. (Eğlence kaçar; bilgi kalır)", "n10k", tone="kurnazlik")])
N(d, "n10m", NAR, "Kazanın dibini tahta kürekle karıştırırsın; şıra koyulaştıkça köpük kenara yığılır. Ali sessizce yanında durup elinin temposunu izliyor.",
  then="n11m")
N(d, "n11m", ALI, "Ocağın bedeli bu, misafir: sıcağa yakın duran soğuğa da dayanır. İlk kâse komşuya gider; komşunun kâsesi boşsa bağ bozulur.",
  eff=[rel(ALI, 3)], then="n20")
N(d, "n10y", NAR, "Halay dönmeye başlar; omuz omuza, adımlar tek vücut. Kenarda bir kemençe halayı sürüklüyor: peçesini düzelten çalgıcı tanıdık, Zeynep.",
  then="n11y")
N(d, "n11y", SEL, "Kardeşim, ayağın hızlı; pazarlıkta da öyle ol, Rüstem’in fiyatları halaydan çabuk döner. Kemençeci peçesini açmaz ama ritmi herkese verir.",
  then="n20")
N(d, "n10k", NAR, "Direğe yeni tebliğ çakılı: ‘KIZIL ÖLÇÜ — her kazan ölçülü, her küfe damgalı.’ Altında Rıfat’ın mührü ve bir prim cetveli: dolu, kuş, hırsız.",
  then="n11k")
N(d, "n11k", NAR, "Cetvelin son satırı: ‘Üçü birden: kefil şartı.’ İhtiyar bir bağcı parmağını satırda gezdirip mırıldanıyor: ‘Kefil ne ola ki, evlat?’",
  eff=[trait("kurnazlik", 2)], then="n20")
N(d, "n20", NAR, "Akşama doğru bağ sahibi herkese pay dağıtır: bozum herkesin işidir. Gören de gösteren de bağın misafiridir. Sana yetmiş akçe düşer.",
  eff=[gold(70), cue("kese_aldin")], then="n21")

# --- Sahne 2: düşen mektup
N(d, "n21", NAR, "Güneş eğilirken Rüstem kazanın yanındaki sandığa çıkar; kâtipleri yelpaze gibi çevresine açılmış, parmakları para sayar gibi ovuşuyor.",
  then="n22", scene=("2", "Düşen mektup"))
N(d, "n22", RUS, "Sevgili Tarsuslular! Kızıl Ölçü’nün yeni maddesiyle her küfe ölçülü, her kazan damgalı. Prim yalnızca simgesel, hay hay, simgesel!",
  then="n23")
N(d, "n23", SEL, "Simgesel. Rüstem’in ağzında ‘simgesel’ pahalının başka adıdır.", then="n24")
N(d, "n24", NAR, "Rüstem mendilini çıkarırken cebinden katlanmış kalın bir kâğıt kayar; kazanın yanındaki taşın üstünde, herkesin gözü önünde açılır.",
  then="n25")
N(d, "n25", RUS, "Aman! Yanlışlıkla… Sakın okumayın, mahrem yazışma! Yani… okuyacaksanız birlikte okuyalım, kimse tek başına yanlış anlamasın.",
  then="n26")
N(d, "n26", NAR, "Kalabalık yaklaşır. Bir ihtiyar bağcı kâğıdı kapıp Rüstem’e uzatır: ‘Sen oku Ağa, bizim gözümüz görmez.’ Rüstem boğazını temizler.",
  then="n27")
N(d, "n27", RUS, "Madem ısrar ediyorsunuz. Okuyorum; ama sorumluluk benim değil, kâğıdın. Prim ödenmemiş sır herkesin sırrıdır.", then="n28")
N(d, "n28", MAT, "Aziz dostum Rüstem Ağa,", style="letter", then="n29")
N(d, "n29", MAT, "Murad Usta’nın eski rota haritasının kopyasını geçen sonbahar size gönderdim;", style="letter", then="n30")
N(d, "n30", MAT, "bundan sonra da izini bildireceğim, tek şartım borcumun silinmesi.", style="letter", then="n31")
N(d, "n31", MAT, "Son haber: parçalar Sivas’tan çıktı. Saygılarımla, M. Conti", style="letter",
  eff=[flag("flag_f1_okundu"), clue("clue_f1_mektup")], then="n32")
N(d, "n32", NAR, "Meydan susar; kemençe de. İlk cümle tanıdık: Gülek’teki haritanın köşesinde çapa vardı. Son cümle yabancı geliyor: hangi parçalar?",
  then="n33")
N(d, "n33", RUS, "Sizi uyarmak boynumun borcu dostum, ücretsiz. Matteo Conti ‘izini bildiririm’ diyor; kimin izini, siz düşünün. Kâğıt sizde kalsın.",
  then="n34")
N(d, "n34", ALI, "Sürüye kurt girince ilk iş sürüyü sayarlar, kurdu sonra ararlar. Bu sofrada kimse sayılmaz, yokken kimse suçlanmaz.", then="n35")
N(d, "n35", NAR, "Kâğıt elinde: kalın, krem rengi, dokusu sert. Kalabalık nefesini tutmuş seni bekliyor. Sofranın başına bir söz bırakmalısın.",
  ch=[C("Matteo burada değil. Yokken hükmetmek haksızlık olur.", "n40m", tone="merhamet"),
      C("Doğruysa hesabı bana verecek. Matteo’yu ben bulurum.", "n40y", tone="yigitlik"),
      C("Kâğıdı ışığa tutayım. Bir de ulak kimmiş, Rüstem Ağa?", "n40k", tone="kurnazlik"),
      C("Yarısı doğru olabilir. Eklenen yarıyı kim yazdı?", "n40h", tone="hikmet")])
N(d, "n40m", ALI, "Yokluk da bir misafirliktir. Kapıdan girmeyene kapı kapatılmaz; sen bunu bildin, misafir.", eff=[rel(ALI, 3)], then="n45")
N(d, "n40y", RUS, "Elbette, elbette dostum! Hesap sizin hakkınız; ben yalnızca sigortalarım. Bu hesapta prim yok, hiç yok.", then="n40y2")
N(d, "n40y2", SEL, "Kardeşim, ‘bulurum’ diye başlayan cümle çoğu zaman Rüstem’in işine yarar. Önce kâğıt kimden gelmiş, ona bak.", then="n45")
N(d, "n40k", RUS, "Ulak mı? Yağmur gibi gelen biri dostum; adını sormadım, sormak ücretli. Işığa tutun, tutun; prim yok.", then="n41k")
N(d, "n41k", NAR, "Kâğıdı kazanın közüne yaklaştırırsın; alev oynar, gölgeler harflerin üstünden kayar. Son satırlar daha koyu gibi; emin olamazsın.",
  eff=[trait("kurnazlik", 2)], then="n45")
N(d, "n40h", SEL, "İşte bu, kardeşim. Yarım doğruyu yutan yarım yalanı da yutar; baharatta da bir tutam fazlası bütün yemeği bozar.",
  eff=[trait("hikmet", 2)], then="n45")
N(d, "n45", SEL, "Ver şu kâğıdı bir koklayayım… Kırmızı mum, eski sandık. Gemici mektubu tuz kokar, katran kokar; bunda baharat da yok, tuz hiç yok.",
  then="n45b")
N(d, "n45b", SEL, "Sormadan hüküm vermek pahalıya patlar kardeşim; kuzenime sormadım, bedelini hâlâ öderim. Matteo’ya da yüz yüze sorulur.", then="n46")
N(d, "n46", ALI, "Sofra hazır, misafir: kâğıt cebe, tabak ele. Kâğıt sabahın işidir, sofra akşamın; birini ötekine kurban etme.", then="n47")
N(d, "n47", SEL, "Ege’ye iniyorsan Aydın’a uğra; Ayşe Hanım’ın incir yarışı var, gülmeyi unutmuş bir kadın. Sivas böreği götüren olursa güler derler.",
  eff=[pendq("q_incir_yarisi")], then="n50")

# --- Sahne 3: gece — kemençe, L5
N(d, "n50", NAR, "Gece ocak sönerken Yörükler kilimlerini serer; çadır direğinde tek mum yanıyor. Zeynep kemençeyi dizine almış, tellerden biri susuyor.",
  then="n51", scene=("3", "Gece: kemençe"))
N(d, "n51", NAR, "Peçeli kadın sap yuvasından üzüm sapıyla bağlı yağlı bir kâğıt çıkarıp sana uzatır; gözü yerde. Tek kelime etmez, yayını havada bekletir.",
  ch=[C("Teşekkür ederim, Zeynep. Bu yük seni de yoruyor.", "n52m", tone="merhamet", eff=[rel(ZEY, 3)]),
      C("Murad’ı en son ne zaman gördün?", "n52k", tone="kurnazlik"),
      C("Çalmadığında da konuşuyorsun; bunu duyuyorum.", "n52h", tone="hikmet")])
N(d, "n52m", ZEY, "Kemençe yorulmaz; yorulan yoldur. Sen mektubu oku, ben şarkıyı bitireyim.", then="n53")
N(d, "n52k", ZEY, "Söylemem. Mektup söyler, ben yalnız taşırım.", then="n53")
N(d, "n52h", NAR, "Peçesi hafifçe kıpırdar; bir şarkının ilk dizesini mırıldanıp keser. Cevap yerine yayı tele indirir.", eff=[rel(ZEY, 2)], then="n53")
N(d, "n53", NAR, "Üzüm sapını çözersin: yağlı bezin içinde tanıdık el, iki satır.", then="n54")
N(d, "n54", MUR, "Evlat. Ege. Eleni.", style="letter", then="n55")
N(d, "n55", MUR, "Fener yanmıyorsa nedenini sor; yanıyorsa daha çok sor. — M.", style="letter", eff=[cue("mektup_l5")], then="n56")
N(d, "n56", NAR, "Bir elinde Murad’ın iki satırı, öbüründe Rüstem’in kâğıdı: biri Eleni’ye çağırıyor, öbürü Matteo’yu karalıyor. İkisi de Ege’yi gösteriyor.",
  ch=[C("Önce ikisini de tart; sonra yürü.", "n57h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Matteo’yu dinlemeden hükmetme.", "n57m", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("İkisi de bir oyunun parçası olabilir. Kâğıdın sahibini bul.", "n57k", tone="kurnazlik", eff=[trait("kurnazlik", 2)]),
      C("Ege’ye git; sorular orada yüz yüze sorulur.", "n57y", tone="yigitlik", eff=[trait("yigitlik", 2)])])
N(d, "n57h", NAR, "İki kâğıt aynı elden çıkmadı; bunu bilmek bile bir başlangıç. Tartı, yolda sürer.", then="n60")
N(d, "n57m", NAR, "Yüzünü görmediğin birine kızmak kolay, onu dinlemek zor. Sen zor olanı seçersin.", then="n60")
N(d, "n57k", NAR, "Bir kâğıt sahibini ele verir; yeter ki doğru ışıkta tutulsun. Işığı sen seçeceksin.", then="n60")
N(d, "n57y", NAR, "Yolun ucunda bir fener var; yanıyorsa sormak için, yanmıyorsa nedenini bulmak için. İki halde de gidilir.", then="n60")
N(d, "n60", NAR, "Rüstem’in kâğıdını katlarken mum titrer. Mektubun kâğıdında üç hilal filigranı var; ama sen mumun ışığında bunu görmeyebilirsin.",
  eff=[done("sp_28_bag_bozumu")])
