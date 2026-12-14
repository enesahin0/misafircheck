# -*- coding: utf-8 -*-
"""YAN GÖREVLER · Tip A — KEFALET (Kefil’in güvenini kazan) · 1/2: Sivas, Ankara, Samsun.
Her görevin tanımı (quest/stage) ve bağlı diyalogları buradadır; kart (sd_side.py) ile üçlü olarak D32–D38 denetimlerinden geçer.
Ana diyaloglarda bu görevlerin teklifi startq/pendq ile yapılır; buradaki ilk diyalog yeniden girilebilir ‘teklif/teslim’ diyaloğudur.
Heyet/Konsey: P24’ten önce açılan görevlerde ‘Konsey’ sözcüğü geçmez (D12); yerel makam ‘Ruhsat Heyeti’dir."""
from sd_dlg_lib import *  # noqa: F401,F403

HAG = "npc_hanci_hagop"
MAH = "npc_mahmut"
SUL = "npc_ankara_ahi"
RIF = "npc_rifat"
TEM = "npc_karadeniz_temel"

# =====================================================================================================
# q_kefalet_sivas — Hagop’un Eski Borcu (Sultan Hanı · P7)
# =====================================================================================================
quest("q_kefalet_sivas", "kefalet_sivas", "node_sultan_hani", [
    stage("st_1_borc", "Hagop’un Heyet’e olan eski borcunu dinle.", req=r_talk(HAG, "dlg_q_kefalet_sivas_hagop")),
    stage("st_2_odeme", "Borcu Kâtip Mahmut’a öde: 300 akçe ya da 9 Sivas böreği.", branches=[
        branch("akce", "300 akçe", r_all(MAH, "dlg_q_kefalet_sivas_mahmut", gold=300), flags=["flag_qk_sivas"], rep={HAG: 5}),
        branch("borek", "9 Sivas böreği", r_all(MAH, "dlg_q_kefalet_sivas_mahmut", items=[("item_sivas_boregi", 9)]),
               flags=["flag_qk_sivas"], rep={HAG: 5}),
    ]),
], pre={"minRelationship": {HAG: 45}}, cast=[HAG, MAH])

d = new("dlg_q_kefalet_sivas_hagop", "qks_hagop", HAG, "sp_07_ilk_soz", "Hagop’un Eski Borcu", "node_sultan_hani", "n01",
        "Han kapandıktan sonra Hagop, Kara Kış’tan kalma Heyet borcunu açar: üç yüz akçe ana para, faizi ‘kefilsiz konuk adları’; borcu Kâtip Mahmut’a ödemeyi önerir. "
        "Kabul = start_quest + st_2_odeme; ‘şimdi değil’ = görev bekler.", quest="q_kefalet_sivas", mode="ikili")
N(d, "n01", NAR, "Han kapandıktan sonra Hagop bardakları siler; bir bardağı bir türlü bırakmaz. Ocağın közü kızıl, kandil sönük.",
  eff=[cue("han_kapanis")], then="n02", scene=("1", "Kapanış saati"))
N(d, "n02", HAG, "Otur, evlat. Bir şey saklıyorum; saklamaktan yoruldum. Çay taze, söz eski.", then="n03")
N(d, "n03", NAR, "Hagop çay bardağının altından katlanmış, lekeli bir kâğıt çıkarır: kırmızı Heyet mührü, üç sütun, en altta bir toplam.", then="n04")
N(d, "n04", HAG, "Kara Kış’ta hanı açık tuttum. Heyet un verdi, odun verdi; karşılığında ‘kefalet’ yazdı: kefilsiz konuğun adı deftere.", then="n05")
N(d, "n05", HAG, "Yazan ‘borç’ der, yazılan ‘ihbar’ der. Üç yıldır tek ad vermedim. Borç da kapanmadı; faiz yürüyor.",
  ch=[C("Tutar kaç? Rakamı söyle, kapatalım.", "n06a", tone="yigitlik"),
      C("Kaç adı sakladın? Onlar şimdi nerede?", "n06b", tone="merhamet"),
      C("Defteri kim tutuyor? Kapatma yetkisi kimde?", "n06c", tone="kurnazlik"),
      C("Neden şimdi anlatıyorsun, Hagop?", "n06d", tone="hikmet")])
N(d, "n06a", HAG, "Üç yüz akçe ana para. Heyet ayniyatı da kabul eder. Alt masada Kâtip Mahmut alır; mührü o basar.", then="n07")
N(d, "n06b", HAG, "Hepsini. Çocukları, ihtiyarları, bir gece kalıp giden gezginleri. Adlarını yalnız ocak biliyor; ocak ihbar etmez.", then="n07")
N(d, "n06c", HAG, "Defter Heyet’in, mühür Mahmut’un. Adam kötü değil, kural kötü. Kötü kuralı kâtip yenmez, evlat; ödeyen yener.", then="n07")
N(d, "n06d", HAG, "Çay demlenince içilir. Sen kapıyı taşıdın, taşı bekledin, ocağı sönmekten kurtardın. Demlendin; söyleyebilirim.", then="n07")
N(d, "n07", HAG, "Borçlu el tam söz veremez. Yarın büyük bir kapı açılırsa ‘Hagop ne der?’ diye bakacaklar; bağlı elle bakmak istemem.",
  route=[dict(cond=c_flag("flag_ruhsat_hagop_kefil"), next="n07k"), dict(cond=None, next="n08")])
N(d, "n07k", HAG, "Üstelik ruhsatının kefili benim. Borcum duruyorsa ak damganın üstüne de kül düşer. Bu işi ikimiz kapatalım.", then="n08")
N(d, "n08", HAG, "Kasa boş, evlat: üç yıldır çayı bedava dolduruyorum. Mahmut’a gidip kapatır mısın? Bir kefilin kefili olmak ağırdır; bilirim.",
  ch=[C("Giderim. Borç kapanacak.", "n09", tone="yigitlik",
        eff=[startq("q_kefalet_sivas"), advq("q_kefalet_sivas", "st_2_odeme"), cue("gorev_basladi")]),
      C("Önce kesemi toplayayım; hazır olunca dönerim.", "n10", tone="hikmet")])
N(d, "n09", HAG, "Alt masa her akşam açık. Mahmut’un yüzüne değil mührüne bak, evlat; çay da götür, soğuk konuşmaz adam.", then=None)
N(d, "n10", HAG, "Acele yok. Faiz yürür ama han ayakta; çay ocakta, söz yerinde. Hazır olunca gel.", then=None)

d = new("dlg_q_kefalet_sivas_mahmut", "qks_mahmut", MAH, "sp_07_ilk_soz", "Alt Masada Ödeme", "node_sultan_hani", "n01",
        "Hanın alt masasında Kâtip Mahmut borcu usulen kapatır; ödeme ya üç yüz akçe ya da otuz altı akçelik dokuz Sivas böreği. Hagop çayla iner; "
        "ruhsat kefilliği varyantı. Sonuç: flag_qk_sivas, Hagop +5.", quest="q_kefalet_sivas", mode="ikili")
N(d, "n01", NAR, "Hanın alt masasında kırmızı mum, mürekkep hokkası, kapaklı bir defter. Kâtip Mahmut gözlüğünü siler; ayağa kalkmaz, usulen.",
  eff=[cue("alt_masa")], then="n02", scene=("1", "Alt masa"))
N(d, "n02", MAH, "Yolcu. Hancı Hagop’un borcu için geldiğinizi tahmin ediyorum. Usulen soruyorum: ertelemek mi, kapatmak mı?",
  ch=[C("Kapatmak. Tutarı söyleyin.", "n04", tone="yigitlik"),
      C("Defterin adlar sayfasında kimler yazılı?", "n03a", tone="merhamet", once=True),
      C("Bu borç hangi emirle doğdu? Mührü kim bastı?", "n03b", tone="kurnazlik", once=True),
      C("Bu borcu neden bu kadar kolay kapatıyorsunuz?", "n03c", tone="hikmet", once=True)])
N(d, "n03a", MAH, "Boş, yolcu. Üç yıldır tek kefilsiz konuk yazılmadı. Ben yazmadım; yazan da gelmedi. Bu kayıt değil, sessizlik; usulen.",
  then="n02")
N(d, "n03b", MAH, "Kara Kış ‘olağanüstü tedbir’ emri, yolcu; yukarıdan gelir. Kimin elinden çıktığını sormam, ben yalnız okurum. Usulen.", then="n02")
N(d, "n03c", MAH, "Kolay değil. Kural ‘ödenirse kapanır’ diyor; kapanmasını isteyen birini görünce… usulen sevinirim, yolcu.", then="n02")
N(d, "n04", MAH, "Üç yüz akçe; ya da tarifede otuz altı akçelik Sivas böreğinden dokuz adet. Yirmi dört akçelik fark hibe sayılır, usulen.",
  ch=[C("Üç yüz akçeyi sayıyorum.", "n06a", tone="yigitlik", cond=c_gold(300), lock="[300 akçe gerekir]", eff=[gold(-300)]),
      C("Dokuz Sivas böreği: sıcak, taze.", "n06b", tone="kurnazlik", cond=c_item("item_sivas_boregi", 9), lock="[9 Sivas böreği gerekir]",
        eff=[take("item_sivas_boregi", 9)]),
      C("Şimdi hazır değilim. Hazır olunca dönerim.", "n05x", tone="hikmet")])
N(d, "n05x", MAH, "Defter açık kalır, borç da. Hazır olunca gelin, yolcu; hancı yaşlanıyor. Usulen bir şey söylemem gerekirse: acele edin.", then=None)
N(d, "n06a", MAH, "Üç yüz akçe… saydım. Tamam. İmzanız şurada, yolcu; ‘borç kapanmıştır’ usulen yazılır.", then="n07")
N(d, "n06b", MAH, "Dokuz böreği tarttım… sıcak. Deftere ‘ayni ödeme, taze’ yazarım; Heyet’te ilk kez börek kayda geçiyor, usulen.", then="n07")
N(d, "n07", NAR, "Mahmut mührü kırmızı muma bastırır; ‘borç kapanmıştır’ satırının altında ince bir hilal belirir. Sonra defteri kapatır.",
  eff=[cue("muhur_basildi")], route=[dict(cond=c_flag("flag_ruhsat_hagop_kefil"), next="n08k"), dict(cond=None, next="n09")])
N(d, "n08k", MAH, "Hancı Hagop ruhsatın kefiliydi; borcun kapanmasıyla ak damga yükünüz de hafifledi, yolcu. İyi haber, usulen.", then="n09")
N(d, "n09", MAH, "Adlar sayfası boş kaldı; böyle kalsın. Kâtip olarak ben yalnız okurum, yolcu; ama bu sayfayı hiç okumak zorunda kalmadım.",
  then="n10")
N(d, "n10", NAR, "Merdivenden Hagop iner; elinde iki bardak çay. Birini Mahmut’a uzatır. Mahmut bir an duraklar ve bardağı alır.", then="n11")
N(d, "n11", HAG, "Kapandı mı? Kapandı. Evlat… ‘sağ ol’ demek az kalır, çok demek de yakışmaz. Çayını iç; bu kez ellerim titremiyor.",
  eff=[flag("flag_qk_sivas"), rel(HAG, 5), advq("q_kefalet_sivas", "st_3_done"), cue("borc_kapandi")], then=None)

# =====================================================================================================
# q_kefalet_ankara — Üç Soru, Üç Düğüm (Ahi loncası · P8)
# =====================================================================================================
quest("q_kefalet_ankara", "kefalet_ankara", "node_ankara", [
    stage("st_1_el", "Birinci düğüm: eline sahip ol. Süleyman’ın kilimine ilk düğümü at.", req=r_talk(SUL, "dlg_q_kefalet_ankara_el")),
    stage("st_2_bel", "İkinci düğüm: beline sahip ol. Loncada konuk karşıla.", req=r_talk(SUL, "dlg_q_kefalet_ankara_bel")),
    stage("st_3_dil", "Üçüncü düğüm: diline sahip ol. Denetimde doğruyu söyle, sonra söz ver.", req=r_talk(SUL, "dlg_q_kefalet_ankara_dil"),
          flags=["flag_qk_ankara", "flag_ahi_sinav_gecti"], rep={SUL: 5}),
], pre={"minRelationship": {SUL: 45}, "minSkill": {"ahilik": 15}}, cast=[SUL, RIF])

d = new("dlg_q_kefalet_ankara_el", "qka_el", SUL, "sp_08_ankara_kalesi", "Birinci Düğüm: El", "node_ankara", "n01",
        "Süleyman kilime üç düğüm atılacağını söyler (eline, beline, diline). Birinci: kervancıya on arşın çuha; ölçü çubuğu bir başparmak kısadır. "
        "Aleti ölçen geçer, aceleyle kesen yarın yeniden dener.", quest="q_kefalet_ankara", mode="ikili")
N(d, "n01", NAR, "Lonca avlusunda yarım bir kilim gerili; ortasında üç düğümsüz boşluk. Süleyman çözgüye avucunu dayamış, bekliyor.",
  eff=[cue("lonca_avlu")], then="n02", scene=("1", "Birinci düğüm: el"))
N(d, "n02", SUL, "Geldin, usta. Kapıdan geçmek bir şey, icazet başka. Kilime üç düğüm atılır: eline, beline, diline. Bugün birincisi.",
  then="n03")
N(d, "n03", SUL, "Elin işi söyler, dil söylemez. Şu kervancıya on arşın çuha keseceksin. Çubuk şurada; ben de buradayım, bakarım.",
  eff=[startq("q_kefalet_ankara")], then="n04")
N(d, "n04", NAR, "Tozlu bir kervancı tezgâha gelir: ‘On arşın, usta; akşam yola çıkıyorum.’ Çubuğun ucu parlak, ilk çentik tuhaf yakın.", then="n05")
N(d, "n05", NAR, "Duvarda, lonca kurulduğundan beri asılı duran pir çubuğu var. Kervancı sabırsızca omzundaki heybeyi düzeltiyor.",
  ch=[C("Önce çubuğu duvardaki pir çubuğuyla karşılaştırırım.", "n06a", tone="hikmet"),
      C("Çubuğa bakmam; elimin ölçüsü bellidir, parmakla keserim.", "n06b", tone="kurnazlik", cond=c_skill("ahilik", 20),
        lock="[Ahilik 20 gerekir]"),
      C("Süleyman Usta, bu çubuk kısa. Kim kısalttı?", "n06c", tone="yigitlik"),
      C("Kervancı yorgun; hızlı keseyim, yoluna çıksın.", "n06x")])
N(d, "n06a", SUL, "Pir çubuğu duvardan inmez, usta; ama senin eline iner. Aletin ölçüsünü bilmeyen el, dürüstlüğünü de bilmez.", then="n07")
N(d, "n06b", SUL, "Parmakla kesmek ustalıktır; kısa çubuk da senin parmağına yenildi. Eli çubuğa değil, işe emanet edenin elidir bu.",
  eff=[rel(SUL, 1)], then="n07")
N(d, "n06c", SUL, "Kısa, usta; bir başparmak boyu. Kısaltan bendim. Sesin yüksek çıktı ama yerini buldu; sorumluluk sormaktır.", then="n07")
N(d, "n06x", SUL, "Hızlı ölçmek merhamet değil, usta; yorgunun cebinden bir başparmak almaktır. Bilmeden de olsa… Yarın yine gel; çubuk yerinde.",
  then=None)
N(d, "n07", SUL, "Çubuğu ben kısalttım: bilerek de bilmeyerek de eksik ölçen el aynı yere varır. Sen önce aleti ölçtün.", then="n08")
N(d, "n08", NAR, "On arşın çuha tam ölçüyle kesilir. Kervancı şaşkın: ‘Her yerde bir parmak eksik alırım; burada tam!’ Başını eğip gider.", then="n09")
N(d, "n09", NAR, "Süleyman kilimin ortasına ilk düğümü atar; kırmızı yün, sıkı. İki düğümlük boşluk kalır.", then="n10")
N(d, "n10", SUL, "Birinci düğüm. İkincisi bel: beline sahip çıkmak elden zordur, usta. Vaktini sen bulursun.",
  eff=[rel(SUL, 2), advq("q_kefalet_ankara", "st_2_bel")], then=None)

d = new("dlg_q_kefalet_ankara_bel", "qka_bel", SUL, "sp_08_ankara_kalesi", "İkinci Düğüm: Bel", "node_ankara", "n01",
        "Süleyman perdenin arkasına çekilir; Kayserili bir tüccar ruhsatsız kilimlere lonca damgası basılması için keseyi tezgâha bırakır. "
        "Keseyi geri çeviren geçer; yarım pay kabul eden yarın yeniden dener.", quest="q_kefalet_ankara", mode="ikili")
N(d, "n01", NAR, "Aradan günler geçmiş. Avluda yine kilim gerili; birinci düğüm kırmızı. Süleyman bu kez tezgâhın başında değil, perdenin arkasında.",
  eff=[cue("lonca_avlu")], then="n02", scene=("1", "İkinci düğüm: bel"))
N(d, "n02", SUL, "Bugün konuşan ben değilim, usta. Konuk gelir; ben perdenin arkasında dokurum. Belin ne dediğini sen duyarsın.", then="n03")
N(d, "n03", NAR, "Kayserili bir tüccar girer: yağlı kürk, parmakta üç yüzük. Ağzına kadar dolu bir keseyi tezgâha usulca bırakır.", then="n04")
N(d, "n04", NAR, "‘Ustam, şu elli top kilim ruhsatsız. Lonca damgasını basarsan kapıdan geçer. İki yüz akçe; kimse görmez.’",
  ch=[C("Keseyi geri it: ‘Damga satılık değil.’", "n06a", tone="yigitlik"),
      C("Kilimlere bakarım. Ruhsatı çıkarırsan damga bedava basılır.", "n06b", tone="hikmet"),
      C("Adınız, tarih, tutar: kayda geçiyorum. Sonra gidebilirsiniz.", "n06c", tone="kurnazlik"),
      C("Ruhsat parası yoksa Ahi kasasından avans; ama damgayı sırayla basarız.", "n06d", tone="merhamet"),
      C("Yarısını alırım; kalanı lonca kasasına koyarsın. Herkes kazanır.", "n06x")])
N(d, "n06a", NAR, "Tüccarın yüzü kızarır; keseyi geri çeker. ‘Sert ustasın,’ der, çıkarken eşiğe takılır. Perdenin ardında mekik durmuş.", then="n07")
N(d, "n06b", NAR, "Tüccar duraksar, sonra güler. ‘Ruhsatı çıkarsam damganız bedava, öyle mi?’ Kese heybeye döner; gider.", then="n07")
N(d, "n06c", NAR, "Tüccar defteri görünce rengini kaybeder: ‘Yazmayın, ustam, şaka idi.’ Kese birden heybeye girer; adım sesleri hızlanır.", then="n07")
N(d, "n06d", NAR, "Tüccar şaşırır: ‘Avans mı? Ahi kasasından?’ Başını sallar. Kese ağzı kapalı döner; elli top kilim sıraya girer.", then="n07")
N(d, "n06x", SUL, "Yarısı yarım hırsızlıktır, usta. Belin eğildi; kese de eğildi. Kilim burada, düğüm de: yarın yeniden bak.", then=None)
N(d, "n07", NAR, "Kapı kapanır. Perdenin arkasından Süleyman çıkar; yüzünde ne övgü var ne ayıp, yalnız bir uzun nefes.", then="n08")
N(d, "n08", SUL, "Kese ağırdı, usta. Ağır olan kese değil, onu kabul etmeyen bel. Kuşak gevşer, söz gevşemez.", then="n09")
N(d, "n09", NAR, "Süleyman ikinci düğümü atar. Yün bu kez daha az parlak; ağırlık düğümün kendisinde.", then="n10")
N(d, "n10", SUL, "Üçüncüsü dil. Dile sahip çıkmak, keseyi reddetmekten zordur; kese bir yana bakar, dil her yana.",
  eff=[rel(SUL, 2), advq("q_kefalet_ankara", "st_3_dil")], then=None)

d = new("dlg_q_kefalet_ankara_dil", "qka_dil", SUL, "sp_08_ankara_kalesi", "Üçüncü Düğüm: Dil", "node_ankara", "n01",
        "Muhtesib Rıfat denetime gelir ve ‘ruhsatsız dokuma var mı?’ diye sorar; kilim tezgâhtadır. Doğru söyleyen ya da susan geçer, yalan söyleyen "
        "yarın yeniden dener. Sonra Süleyman’a söz: flag_qk_ankara + flag_ahi_sinav_gecti.", quest="q_kefalet_ankara", mode="tanik")
N(d, "n01", NAR, "Üçüncü gün lonca avlusunda alışılmadık sessizlik. Kapıdan Muhtesib Rıfat girer: kırmızı kuşak, elinde ölçü çubuğu, koltukta bir defter.",
  eff=[cue("rifat_denetim")], then="n02", scene=("1", "Üçüncü düğüm: dil"))
N(d, "n02", SUL, "Üçüncü düğüm dil, usta. Soruyu ben sormayacağım; sorulacak. Cevap senin, kilim de senin.", then="n03")
N(d, "n03", RIF, "Birinci madde: denetim haber vermez. İkinci madde: ruhsatsız dokuma el konulur. Üçüncü madde: soru bir kez sorulur.",
  route=[dict(cond=c_flag("flag_kefilsiz_ihbar"), next="n03i"), dict(cond=c_flag("flag_kefilsiz_siginak"), next="n03s"),
         dict(cond=None, next="n04")])
N(d, "n03i", RIF, "Aile işinde bize yardım etmiştiniz; yardımcı kişiyi unutmam. Dördüncü madde: dostun cevabı dosta yetmişse madde esner.",
  then="n04")
N(d, "n03s", RIF, "Aileyi barındırdınız; kayıtta var. Dördüncü madde: bir kusur daha çıkarsa lonca barınak yükü altında kapanır.", then="n04")
N(d, "n04", RIF, "Soru: bu loncada ruhsatsız dokuma yapılıyor mu? Şu tezgâhtaki kilim, mesela?",
  ch=[C("Evet. İcazet kilimi bu; satılık değil, usta ile çırak arasında.", "n05a", tone="hikmet"),
      C("Kilim burada, dokunuyor. Elinizi sürmeden önce ustaya sorun.", "n05b", tone="yigitlik"),
      C("Bu soruya usta cevap verir; ben yalnız çırağım.", "n05c", tone="kurnazlik"),
      C("Yaşlı bir kadının duasıyla dokunuyor; bitmeden sökmeyin lütfen.", "n05d", tone="merhamet"),
      C("Hayır. Burada ruhsatsız dokuma yok.", "n05x")])
N(d, "n05a", RIF, "Not alındı. Beşinci madde: satılık olmayan dokuma ‘gösteri’ sayılır; gösteri izne bağlıdır. Yarın bir kâğıt gelir.", then="n06")
N(d, "n05b", RIF, "Ustaya sormak ayrı, yazmak ayrı. Yazıldı: ‘kilim mevcut, itiraz yüksek sesli’. Altıncı madde: ses ölçüye girmez.", then="n06")
N(d, "n05c", RIF, "Cevapsızlık ret sayılmaz; ikinci kez sorarım. Yedinci madde: susan, ertelemiş olur. Ertelenen, birikir.", then="n06")
N(d, "n05d", RIF, "Dua ölçüye girmez; kilim girer. Sekizinci madde: dua kâğıda yazılırsa değerlenir. Yazın, yarın bakarız.", then="n06")
N(d, "n05x", RIF, "‘Hayır.’ Yazıldı. Dokuzuncu madde: yanlış beyan, beyan edenin ölçüsünü bozar. Kilim orada; ben gözle görürüm, usta.",
  then="n06x")
N(d, "n06x", SUL, "Dil yalan söyledi, usta; kilim ortada dururken. Kâğıt külde de durur; ama dilin yarasını kül gizlemez. Yarın yeniden.", then=None)
N(d, "n06", NAR, "Rıfat defteri kapatır, kuşağını düzeltir, kapıdan çıkar. Avluda yalnız mekiklerin tıkırtısı kalır.", then="n07")
N(d, "n07", SUL, "Doğruyu söylemek bedel ister, usta; susmak da. Ama yalan, bedeli kilime yükler. Dil ya doğru söyler ya susar.", then="n08")
N(d, "n08", NAR, "Süleyman üçüncü düğümü atar. Kilim bitmiştir: üç kırmızı düğüm, çözgüyü tutan atkı gibi, ortada yan yana.", then="n09")
N(d, "n09", SUL, "Üç düğüm atıldı. Bir söz kaldı: bu kilimin altına adını koyarken ne diyeceksin?",
  ch=[C("Eksik ölçmeyeceğim; bilmediğimi bilmiyorum diyeceğim.", "n10a", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("Kefilsiz kapıya ocak yakacağım; adını sormadan.", "n10b", tone="merhamet", eff=[trait("merhamet", 2)]),
      C("Kese çıkarsa kapıyı gösteririm; kim olursa olsun.", "n10c", tone="yigitlik", eff=[trait("yigitlik", 2)]),
      C("Kâğıdı okurum, ölçüsünü tartarım; imzayı ondan sonra atarım.", "n10d", tone="kurnazlik", eff=[trait("kurnazlik", 2)])])
N(d, "n10a", SUL, "Bilmediğini bilen, çubuğu da ölçer. Söz yerini buldu.", then="n11")
N(d, "n10b", SUL, "Ocak yakmak iş, adını sormamak ustalık. Söz yerini buldu.", then="n11")
N(d, "n10c", SUL, "Kapıyı göstermek de bir ev sahipliğidir. Söz yerini buldu.", then="n11")
N(d, "n10d", SUL, "Kâğıdın ölçüsü tartılmadan imza atılmaz; Rıfat Bey’e de aynı kefeden bakarsın. Söz yerini buldu.", then="n11")
N(d, "n11", SUL, "Eline, beline, diline sahip çıktın. Kuşağı bugün bağlamam: icazet törende bağlanır. Vakti gelince ben çağırırım, usta.",
  eff=[flag("flag_qk_ankara"), flag("flag_ahi_sinav_gecti"), rel(SUL, 5), advq("q_kefalet_ankara", "st_4_done"), cue("kilim_tamam")], then=None)

# =====================================================================================================
# q_kefalet_samsun — Fenersiz Gece (Samsun rıhtımı · P15/P18)
# =====================================================================================================
quest("q_kefalet_samsun", "kefalet_samsun", "node_samsun", [
    stage("st_1_fenersiz", "Temel’in teknesindeki borç levhasının hikâyesini dinle.", req=r_talk(TEM, "dlg_q_kefalet_samsun_temel")),
    stage("st_2_borc", "Levhayı indir: 240 akçe öde ya da Ahi mahkemesi kararını kullan.", branches=[
        branch("akce", "240 akçe", r_all(TEM, "dlg_q_kefalet_samsun_borc", gold=240), flags=["flag_qk_samsun"], rep={TEM: 6}),
        branch("mahkeme", "Ahi mahkemesi", r_talk(TEM, "dlg_q_kefalet_samsun_borc"), flags=["flag_qk_samsun"], rep={TEM: 6}),
    ]),
], pre={"minRelationship": {TEM: 45}}, cast=[TEM])

d = new("dlg_q_kefalet_samsun_temel", "qksam_temel", TEM, "sp_15_samsun_sis", "Fenersiz Gece", "node_samsun", "n01",
        "Rıhtımda Temel kıçtaki borç levhasını gösterir; babasının ‘fenersiz gece’de battığını, kalan 240 akçelik borcu ve iki yolu (öde / Ahi mahkemesi) anlatır. "
        "Kabul = start_quest + st_2_borc.", quest="q_kefalet_samsun", mode="ikili")
N(d, "n01", NAR, "Samsun rıhtımında sabah sisi; Temel’in teknesi dalgayla hafifçe sürtünüyor. Kıçta kenarları paslı, kırmızı boyalı bir levha var.",
  eff=[cue("samsun_sis")], then="n02", scene=("1", "Rıhtımda levha"))
N(d, "n02", TEM, "Ha, geldin uşağum. Şu levhaya bak: ‘Kefalet güvencesindedir.’ Tekne benim, kâğıt Bekir’in; ikimiz aynı kıçı taşıyoruz.",
  ch=[C("Levha ne zamandan beri orada?", "n03a", tone="hikmet", once=True),
      C("Tayfa ne diyor? Hepsi imzalı mı?", "n03b", tone="merhamet", once=True),
      C("Sökelim. Bir levhayı kıçtan indirmek zor değil.", "n03c", tone="yigitlik", once=True),
      C("Levhada damga var mı? Kimin elinden çıkmış?", "n03d", tone="kurnazlik", once=True),
      C("Borcun hesabını göster; konuşalım.", "n04")])
N(d, "n03a", TEM, "Babamdan kalma, uşağum. Babam fenersiz bir gecede battı: yağ parası taksite gitmişti. O geceye ‘Fenersiz Gece’ derler.", then="n02")
N(d, "n03b", TEM, "Yarısı imzalı. Ha, kimseyi suçlamam: ekmek isteyen kâğıt okumaz. Ben de okumadım; babam da okumadı.", then="n02")
N(d, "n03c", TEM, "Sökersen tekne alacağa geçer, uşağum. Levha ağırlık değil, zincir; çıkarırken kıçı da götürür. Hesabıyla inecek.", then="n02")
N(d, "n03d", TEM, "Köşede küçük bir paraf: sola yatık. Bekir’in değil, onun üstündekinin eli. Ağa yalnız taşıyor; o da biliyor.", then="n02")
N(d, "n04", TEM, "İki yüz kırk akçe kaldı. Hamsi sezonu uzun, Bekir’in sabrı kısa. Sezonu beklersem tekne gider; yağ da gider.", then="n05")
N(d, "n05", TEM, "İki yol var, uşağum: ya borcu sayarsın, ya Ahi’nin kapısını çalarsın. Ahi için kanıt lazım. Bekir’in defteri…",
  route=[dict(cond=c_flag("flag_bekir_defter_ahi"), next="n05a"), dict(cond=c_flag("flag_bekir_defter_yak"), next="n05y"),
         dict(cond=c_flag("flag_bekir_defter_sat"), next="n05s"), dict(cond=None, next="n06")])
N(d, "n05a", TEM, "Defteri Ahi’ye vermişsin; mahkeme okuyor, ha. O yol açık. Hem sayarsın hem sorarsın; hangisi gönlünce.", then="n07")
N(d, "n05y", TEM, "Defteri yaktın; Ahi yolu kapandı, uşağum. Ateş mahkeme değil, ama kimseye borç da yazmaz. Sayarız.", then="n07")
N(d, "n05s", TEM, "Defteri Rüstem’e satmışsın. Ağzım dua ediyor, kalbim tutmuyor. Sayarız; levha insin da bakalım ne kalıyor.", then="n07")
N(d, "n06", TEM, "…nerede, kimde, bilmem. Bir gün Ahi’nin eline geçerse yol açılır. Şimdilik elimizde akçe var, yürek var, kâğıt yok.", then="n07")
N(d, "n07", TEM, "Dilim ‘evet’e kayar, uşağum; kürek gibi, kendiliğinden. Bu levhayı indirirsek belki ‘hayır’ı da öğrenirim. Bana yardım eder misin?",
  ch=[C("Levhayı indireceğim. Başlıyorum.", "n08", tone="yigitlik",
        eff=[startq("q_kefalet_samsun"), advq("q_kefalet_samsun", "st_2_borc"), cue("gorev_basladi")]),
      C("Önce Bekir’in defterinin nerede olduğunu öğreneyim.", "n09", tone="hikmet")])
N(d, "n08", TEM, "Eyvallah, uşağum. ‘Hayır’ demeyi öğrenmek bir tekne parası eder; ben ödemeye hazırım. Yazıhane sabah erken açılır.", then=None)
N(d, "n09", TEM, "Bakarsın. Ha, bir şey daha: Bekir’in tespihini sayma; taneleri hesaplı döner. Sis çekilince döner misin?", then=None)

d = new("dlg_q_kefalet_samsun_borc", "qksam_borc", TEM, "sp_15_samsun_sis", "Levhanın Hesabı", "node_samsun", "n01",
        "Bekir’in rıhtım yazıhanesinde levha kapatılır: ya 240 akçe sayılır ya da Ahi mahkemesinin kararı sunulur. Levha iner; yeni sözleşmeye "
        "Temel ilk kez ‘hayır’ der; fener yanar. Sonuç: flag_qk_samsun, Temel +6.", quest="q_kefalet_samsun", mode="ikili")
N(d, "n01", NAR, "Bekir’in rıhtım yazıhanesi: cilalı masa, tespih kokusu, kalın bir defter. Bekir yok; kâtibi var, kalemini ıslatıyor.",
  eff=[cue("yazihane")], then="n02", scene=("1", "Yazıhane"))
N(d, "n02", NAR, "Temel arkanda duruyor; eli, kıçtaki levhanın boyunu ölçer gibi havada. ‘Ha, uşağum, sen konuş. Dilim kayar.’", then="n03")
N(d, "n03", NAR, "Kâtip başını kaldırır: ‘Temel Reis’in kalan borcu iki yüz kırk akçe. Peşin ödeme mi, itiraz mı? Usul böyledir.’",
  ch=[C("İki yüz kırk akçeyi sayarım.", "n05a", tone="yigitlik", cond=c_gold(240), lock="[240 akçe gerekir]", eff=[gold(-240)]),
      C("İtiraz ediyorum: Ahi mahkemesinin kararı elimde.", "n05b", tone="hikmet", cond=c_flag("flag_bekir_defter_ahi"),
        lock="[Bekir’in defteri Ahi’ye verilmiş olmalı]"),
      C("Henüz hazır değilim.", "n04x")])
N(d, "n04x", NAR, "Kâtip omuz silker; kalem hokkaya döner. Temel kıçtaki levhaya bakıyor; levha da ona bakıyor.", then=None)
N(d, "n05a", NAR, "Kâtip akçeleri üç kez sayar; kalem sızdırır, ‘ibra’ satırı yazılır. Anahtarlı bir kutudan küçük bir mühür çıkar.", then="n06")
N(d, "n05b", NAR, "Karar masaya serilince kâtibin kalemi durur. Bir satır okunur: ‘Yatak bedeli maddesi batıldır; levha kaldırılır.’", then="n06")
N(d, "n06", NAR, "Rıhtıma çıkarsınız. Kâtibin yanındaki işçi levhanın vidalarını çözer; tahtadan kalkarken pas döküntüsü yağar.",
  route=[dict(cond=c_flag("flag_bekir_defter_sat"), next="n06s"), dict(cond=c_flag("flag_bekir_defter_yak"), next="n06y"),
         dict(cond=None, next="n07")])
N(d, "n06s", TEM, "Levha indi, uşağum; ama defteri Rüstem’e sattın. İmzalar o sandıkta. Dümen elimde, tayfanın ipi sende.", then="n07")
N(d, "n06y", TEM, "Levha indi, defter de yandı; kimse borçlandı sayılmadı, kimse borçlu çıkmadı. Ateş de bir hesap, ha.", then="n07")
N(d, "n07", TEM, "Kıçtaki izi gördün mü? Açık renkli dikdörtgen; on yıl güneş görmemiş tahta. Hamsi kokusu bile ona değmemiş.", then="n08")
N(d, "n08", NAR, "Kâtip son bir kâğıt uzatır: ‘Yeni sözleşme; yalnız kolaylık için, imza yeter.’ Temel kalemi alır, bir an titrer.", then="n09")
N(d, "n09", TEM, "Hayır. …Hayır dedim. Bak, dilim döndü uşağum; kürek gibi kendiliğinden değil, ben çevirdim.",
  eff=[flag("flag_qk_samsun"), rel(TEM, 6), advq("q_kefalet_samsun", "st_3_done"), cue("levha_indi")], then="n10")
N(d, "n10", NAR, "Kâtip kâğıdı geri çeker. Temel dümenin başına geçer; ilk kez sırtı dik. Direğe bir yağ kandili asılır; yanıyor.", then=None)
