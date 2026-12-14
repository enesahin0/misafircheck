# -*- coding: utf-8 -*-
"""YAN GÖREVLER · Tip A — KEFALET (Kefil’in güvenini kazan) · 2/2: Mersin, Aydın, İstanbul.
Bu üç görev P24’ten sonra açılır; ‘oy’ ve ‘Muhakeme’ sözcükleri ana hikâyede bu noktada bilinir (Belkıs, P25).
Ana diyaloglardaki teklif startq/pendq ile yapılır (Aydın: P33, İstanbul: P38, Mersin: P25 D07); buradaki ilk diyalog yeniden girilebilir teklif/teslim diyaloğudur."""
from sd_dlg_lib import *  # noqa: F401,F403

BEL = "npc_belkis"
ELE = "npc_eleni"
EMI = "npc_marmara_emine"

# =====================================================================================================
# q_kefalet_mersin — Yılanın Sözü (Gülek Hanı · P24/P25/P27)
# =====================================================================================================
quest("q_kefalet_mersin", "kefalet_mersin", "node_gulek_hani", [
    stage("st_1_soz", "Belkıs’a söz ver: Rüstem’in gözcüsüne ‘bilmiyorum’ değil, ‘söyleyemem’ diyeceksin.", req=r_talk(BEL, "dlg_q_kefalet_mersin_soz")),
    stage("st_2_casus", "Gülek Hanı’nda Rüstem’in casusunun sorusuna ‘söyleyemem’ de; yalan söyleme.", req=r_talk(BEL, "dlg_q_kefalet_mersin_casus")),
    stage("st_3_kapi", "Belkıs’a dön ve sınavı kapat (muhafızı öldürdüysen bir gece kapını kefilsiz aileye aç).", req=r_talk(BEL, "dlg_q_kefalet_mersin_kapi"),
          flags=["flag_qk_mersin"], rep={BEL: 6}),
], pre={"minRelationship": {BEL: 45}}, cast=[BEL])

d = new("dlg_q_kefalet_mersin_soz", "qkm_soz", BEL, "sp_24_kizil_muhur", "Yılanın Sözü", "node_gulek_hani", "n01",
        "Belkıs mahzenin raf arkasında sınavı açar: Rüstem’in gözü handa, biri mağarayı soracak; doğru cevap ‘söyleyemem’ (sır), ‘bilmiyorum’ yalandır. "
        "D07 bayraklarına göre açılış (öldürme / söz / şifa). Söz verilirse start_quest + st_2_casus.", quest="q_kefalet_mersin", mode="ikili")
N(d, "n01", NAR, "Gülek Hanı’nın mahzeninde sağdaki raf kayar. Belkıs fenerini kısmış; gri gözleri karanlıkta iki soluk nokta.",
  eff=[cue("gulek_mahzen")], then="n02", scene=("1", "Raf arkası"))
N(d, "n02", BEL, "Yaklaş, sesini alçalt. Mağara kulağı olmayan duvarı sever. Sana bir şey soracağım; cevabın yılanın kulağına gider.",
  route=[dict(cond=c_flag("flag_sahmaran_oldur"), next="n02o"), dict(cond=c_flag("flag_sahmaran_soz"), next="n02s"),
         dict(cond=c_flag("flag_sahmaran_panzehir"), next="n02p"), dict(cond=None, next="n03")])
N(d, "n02o", BEL, "Muhafızı kılıçla geçtin; mağara öfkelenmez, hesap tutar. Oyum iki koşula bağlı: söz ve kapı. Önce sözü sınarım.", then="n03")
N(d, "n02s", BEL, "Mağaranın yerini kimseye söylemeyeceğine söz verdin. Söz, sınanmadıkça ağırlaşmaz; sınayacağım.", then="n03")
N(d, "n02p", BEL, "Yılanın yarasına baktın; mağara bunu unutmaz. Yine de kolay yol veremem: yılan kolayı sevmez.", then="n03")
N(d, "n03", BEL, "Rüstem’in gözü bu handa. Yarın biri gelir, tatlı konuşur, mağarayı sorar. O gün ağzından ne çıkacak?",
  ch=[C("Bilmiyorum derim; en kolayı bu.", "n04a", tone="kurnazlik", once=True),
      C("Söyleyemem derim. Bildiğimi saklamak, yok saymak değildir.", "n04b", tone="hikmet"),
      C("Susarım; yüzüne bile bakmam.", "n04c", tone="yigitlik", once=True),
      C("Orada yaşayanları korumak için söyleyemem derim.", "n04d", tone="merhamet")])
N(d, "n04a", BEL, "‘Bilmiyorum’ yalandır; yılan duyar. Bilmeyen bunu der, bilip diyen kapıyı yok sayar. Bir daha düşün.", then="n03")
N(d, "n04b", BEL, "Doğru söz. Saklamak başka, yok saymak başka: kapıyı örtersin, kilitlemezsin; örtülü kapı tıklanınca açılır.", then="n05")
N(d, "n04c", BEL, "Sessizlik de cevaptır, ama yazılır: ‘cevap yok’ satırında senin adın durur. Ağzı kapatma, kapıyı ört.", then="n03")
N(d, "n04d", BEL, "Niyet güzel. Yalnız gerekçeni anlatma: gerekçe, sorana ikinci kapıdır. ‘Söyleyemem’ yeter.", then="n05")
N(d, "n05", BEL, "‘Söyleyemem.’ İki kelime; ağırlığı bir dağ. Yalan söylemeden saklamak: mağaranın bütün sanatı bu.", then="n06")
N(d, "n06", BEL, "Bir söz isterim: o gün ‘söyleyemem’ diyeceksin, ‘bilmiyorum’ demeyeceksin. Verirsen adamı ben bulurum; gelince hazır ol.",
  ch=[C("Söz. ‘Söyleyemem’ diyeceğim.", "n07", tone="hikmet",
        eff=[startq("q_kefalet_mersin"), advq("q_kefalet_mersin", "st_2_casus"), cue("gorev_basladi")]),
      C("Sınamadan önce mağarayı göster; neyi sakladığımı bileyim.", "n08", tone="kurnazlik"),
      C("Henüz hazır değilim.", "n09", tone="merhamet")])
N(d, "n07", BEL, "Söz yürüdü. Yılan duydu, mağara duydu. Adam gelince tanırsın: çok gülümseyen, az soran.", then=None)
N(d, "n08", BEL, "Bilmek sırrı ağırlaştırır; ağırlığı taşımadan bilgi hak edilmez. Önce söz, sonra mağara. Bu sıra değişmez.", then="n06")
N(d, "n09", BEL, "Yılan acele etmez. Hazır olunca raf yine kayar; sen yalnız sesini alçaltmayı unutma.", then=None)

d = new("dlg_q_kefalet_mersin_casus", "qkm_casus", BEL, "sp_24_kizil_muhur", "Avluda Yabancı", "node_gulek_hani", "n01",
        "Gülek Hanı’nın avlusunda Rüstem’in casusu (anlatıcı sesi) çay ısmarlar ve mağarayı sorar: ‘söyleyemem’ geçer; ‘bilmiyorum’ yalandır. "
        "İkinci sınav: ‘defterde söyleyemem sütunu yok’ diyerek ‘bilmiyorum’ imzası ister. Belkıs gölgeden dinler.", quest="q_kefalet_mersin", mode="tanik")
N(d, "n01", NAR, "Akşam, Gülek Hanı’nın avlusu: develer çöküyor, kâtipler mum yakıyor. Köşede çay içen biri seni süzüyor; yeleği temiz, parmakları mürekkepli.",
  eff=[cue("gulek_avlu")], then="n02", scene=("1", "Avluda yabancı"))
N(d, "n02", NAR, "‘Selam, yabancı. Çay ısmarlayayım; Toros’tan geliyorsun, belli. Yorgun yol ağır ağız yapar; konuşmak iyi gelir.’ Bardağı sana kaydırır.",
  then="n03")
N(d, "n03", NAR, "‘Şu dağın ardında eski bir mağara varmış; yılanlı, deyim yerindeyse. Yolunu bilen var mı? Karşılığı hoş olur.’",
  ch=[C("Söyleyemem.", "n04a", tone="hikmet"),
      C("Bir yılanın evini sormak, bir insanın yatağını sormak gibi. Söyleyemem.", "n04b", tone="merhamet"),
      C("Dağda yüz mağara var; hangisini soruyorsun? Cevap benden değil.", "n04c", tone="kurnazlik"),
      C("Bilmiyorum.", "n04x")])
N(d, "n04a", NAR, "Adam gülümser, bardağı çevirir. ‘Söyleyemem, ha. Güzel söz; defterde karşılığı yok.’ Bir şey yazmaz ama gözleri yazıyor.", then="n05")
N(d, "n04b", NAR, "Adam bir an susar. ‘İnsan yatağı… Güzel benzetme; yazılmaz, ama akılda kalır.’ Kaşını kaldırır; bardağı dudağına götürmez.",
  then="n05")
N(d, "n04c", NAR, "Adam kıkırdar: ‘Yüz mağara! Doğru söylüyorsun.’ Doğruydu; yalan değildi, cevap da değildi. Gözleri bir an keskinleşir.", then="n05")
N(d, "n04x", NAR, "Adam başını sallar: ‘Bilmiyorsun, öyle mi?’ Arkadaki karanlıkta bir ıslık gibi nefes duyulur.", then="n04y")
N(d, "n04y", BEL, "Yılan duydu: ‘bilmiyorum’ yalandı. Mağara yalanı unutmaz, ama yarın yeni bir bardak gelir; yeniden dene.", then=None)
N(d, "n05", NAR, "Adam sesini alçaltır: ‘‘Söyleyemem’ yazılmıyor, dostum; defterde sütunu yok. Şuraya ‘mağarayı bilmiyorum’ yaz, imzala; kimse zarar görmez.’",
  ch=[C("İmzalamam. ‘Bilmiyorum’ yazmam; ‘söyleyemem’ yazarım.", "n06a", tone="hikmet"),
      C("Kâğıdı yırtarım. Sütun yoksa defteri değiştirin.", "n06b", tone="yigitlik"),
      C("Yazarım ama kendi cümlemle: ‘mağara hakkında söyleyecek sözüm yok’.", "n06c", tone="kurnazlik"),
      C("Yaz, imzala, kurtul: ‘bilmiyorum’.", "n06x")])
N(d, "n06a", NAR, "Adam kâğıda bakar: ‘Sütun yok.’ ‘Açın,’ dersin. Kalem havada durur; kâğıt boş kalır. Yeleğinin altından ter kokusu yükselir.", then="n07")
N(d, "n06b", NAR, "Kâğıdı ikiye yırtarsın. Avlu bir an daha sessizleşir. Adam parçaları toplar, yutkunur: ‘Ağam şaşırır.’", then="n07")
N(d, "n06c", NAR, "Adam cümleyi okur, dudağı kıpırdar: ‘söyleyecek sözüm yok’. Yalan değil, cevap da değil. Kâğıdı katlar; imza kuru kalır.", then="n07")
N(d, "n06x", NAR, "İmza atılır; ‘bilmiyorum’ kâğıtta kalır. Adam kâğıdı kurutur. Karanlıktan ince bir fısıltı: ‘Yazı kalır, söz gider.’", then="n06y")
N(d, "n06y", BEL, "Yılan kâğıdı da duyar. ‘Bilmiyorum’ yazıldı; yarın yeniden: mağara sabırlıdır, kâğıt değil.", then=None)
N(d, "n07", NAR, "Adam kalkar, şapkasını düzeltir. ‘Güzel sohbetti. Yarın başka biri gelir; ben yorulurum, Ağam yorulmaz.’ Avludan çıkar.", then="n08")
N(d, "n08", BEL, "Duydum. ‘Söyleyemem’ dedin; yalan söylemedin, ele de vermedin. Rüstem’in gözü yarın başka yüzle gelir; sözün yürüdü.",
  eff=[rel(BEL, 3), advq("q_kefalet_mersin", "st_3_kapi")], then="n09")
N(d, "n09", NAR, "Belkıs gölgeden çıkmaz; yalnız rafın gıcırtısı duyulur, taş taşa oturur. Avluda yarım içilmiş bir çay kalır.", then=None)

d = new("dlg_q_kefalet_mersin_kapi", "qkm_kapi", BEL, "sp_24_kizil_muhur", "Kapı Gecesi", "node_gulek_hani", "n01",
        "Belkıs sınavı kapatır. Muhafız öldürüldüyse (flag_sahmaran_oldur) önce ‘kapı gecesi’: kefilsiz bir aile gece yarısı kapıyı çalar; açmak geçer, çevirmek geçmez. "
        "Sonra ortak kapanış: Belkıs’a üç soru (hepsini söylemez), flag_qk_mersin.", quest="q_kefalet_mersin", mode="ikili")
N(d, "n01", NAR, "Belkıs seni Gülek Hanı’nın damına çağırır; yıldızlar alçakta, yağlı fener çatı kirişine asılı. Aşağıda avlu uyuyor.",
  route=[dict(cond=c_flag("flag_sahmaran_oldur"), next="n02o"), dict(cond=None, next="n02")], scene=("1", "Damda"))
N(d, "n02o", BEL, "Muhafızı kılıçla geçtin. Yılanın borcunu insanın kapısı öder: bu gece birileri kapını çalacak.", then="n03o")
N(d, "n03o", BEL, "Açıp açmamak sende; ben damdan seyredeceğim, yılan gibi. Soru sorma; sorarsan kapı kapanır.", then="n04o")
N(d, "n04o", NAR, "Gece yarısı odanın kapısı vurulur: üç kısık vuruş. Eşikte baba, ana ve kucakta uyuyan bir çocuk; sırtlarında kefil damgası olmayan bir yük.",
  then="n05o", scene=("2", "Kapı gecesi"))
N(d, "n05o", NAR, "Baba başını eğer: ‘Hanlar kapıyı kapattı. Kefilimiz yok; yalnız bir gecelik çatı arıyoruz.’ Ana çocuğu daha sıkı sarar.",
  ch=[C("Girin. Üç gün kimse soru sormaz.", "n06a", tone="hikmet"),
      C("Çocuğu ocağın başına yatırın; çorba ısıtıyorum.", "n06b", tone="merhamet"),
      C("Kapıda ben nöbet tutarım; kimse içeri bakamaz.", "n06c", tone="yigitlik"),
      C("Ahırın arka kapısından geçin; kâtipler görmez.", "n06d", tone="kurnazlik"),
      C("Kefiliniz yoksa kapı benim sorumluluğum değil.", "n06x")])
N(d, "n06a", NAR, "Ocağı harlarsın; ‘üç gün’ dersin. Baba omuzlarını indirir: soru gelmeyeceğini bilmek de bir ekmektir.", then="n07o")
N(d, "n06b", NAR, "Çorbayı ocağa koyarsın; çocuk uykusunda burnunu çeker. Ana ilk kez tabağa uzanır, başını kaldırmadan yer.", then="n07o")
N(d, "n06c", NAR, "Eşikte sırtını duvara verirsin. Koridordan adım sesleri gelip geçer; kimse kapıya bakmaz, bakmayı göze almaz.", then="n07o")
N(d, "n06d", NAR, "Ahırın arka kapısından geçirirsin; samanlıkta kuru bir köşe var. Kâtiplerin feneri avluda gezer, ahırın önünden döner.", then="n07o")
N(d, "n06x", BEL, "Kapı kapandı; yılanın borcu kapıda kaldı. Aile avlunun soğuğuna karıştı. Mağara sayar; bir daha çalınırsa yeniden bakarız.", then=None)
N(d, "n07o", NAR, "Sabaha dek ocak yanar. Baba eşikte oturur, eli kılıçsız; ana ilk kez ağlamadan uyur. Çocuk gün ağarırken gülümser.", then="n08o")
N(d, "n08o", BEL, "Gördüm. Yılan kapıdan değil, kapıyı açandan korkar. Kılıcın borcu bu gece ödendi; mağara ‘yeter’ diyor.", then="n03")
N(d, "n02", BEL, "‘Söyleyemem’ dedin, yılan duydu. Sır tuttun, yalan söylemedin. Yürüyen söz durmuş sözden hafiftir; oyum artık yürür.", then="n03")
N(d, "n03", BEL, "Bir şey sorabilirsin; hepsini söylemem. Mağara yalnız ahit saklamaz.",
  ch=[C("Mağarada ne saklıyorsun?", "n04a", tone="kurnazlik", once=True),
      C("Rüstem’in adamı bir daha gelir mi?", "n04b", tone="yigitlik", once=True),
      C("Sana nasıl karşılık veririm?", "n04c", tone="merhamet", once=True),
      C("Pulun anlamı neydi? ‘Geçti’ demek miydi?", "n04d", tone="hikmet", once=True, cond=c_flag("flag_sahmaran_panzehir"),
        lock="[Muhafızı şifa iksiriyle yatıştırmış olmalısın]"),
      C("Gidiyorum.", "n05")])
N(d, "n04a", BEL, "Bir kapı, bir ahit, bir uyuyan. Dördüncüsünü söylemem; sır ile yalan arasındaki çizgi tam orada.", then="n03")
N(d, "n04b", BEL, "Gelir. Başka yüzle, başka çayla. Sen ‘söyleyemem’i öğrendin; kalanı sayma meselesi.", then="n03")
N(d, "n04c", BEL, "Yılan karşılık almaz, borç da yazmaz. Kapıyı bir gün bir başkasına aç; mağara bunu sayar.", then="n03")
N(d, "n04d", BEL, "Öyle: mağaranın dilinde ‘geçti’. Pulu sakla; bir gün birini geçirir, ben de görmemiş olurum.", then="n03")
N(d, "n05", BEL, "Git; oyum seninle. Mağaranın dilinde buna ‘söz yürüdü’ denir.",
  eff=[flag("flag_qk_mersin"), rel(BEL, 6), advq("q_kefalet_mersin", "st_4_done"), cue("soz_yurudu")], then=None)

# =====================================================================================================
# q_kefalet_aydin — Fener Yağı (Kıyı Feneri · P29/P33)
# =====================================================================================================
quest("q_kefalet_aydin", "kefalet_aydin", "node_aydin", [
    stage("st_1_yag", "Eleni’yle fenerin yağını ve fitilini hazırla; üç gecelik nöbeti başlat.", req=r_talk(ELE, "dlg_q_kefalet_aydin_yag")),
    stage("st_2_nobet", "Fener üç gece yanık kalsın (3 simüle gün).", req=r_wait(3)),
    stage("st_3_sabah", "Üçüncü sabah Eleni’yle fenerin başında konuş.", req=r_talk(ELE, "dlg_q_kefalet_aydin_sabah"),
          flags=["flag_qk_aydin"], rep={ELE: 6}),
], pre={"minRelationship": {ELE: 45}, "minSkill": {"alchemy": 20}}, cast=[ELE])

d = new("dlg_q_kefalet_aydin_yag", "qka_yag", ELE, "sp_29_kiyi_fenerinin_sirri", "Fener Yağı", "node_aydin", "n01",
        "Eleni fener kulesinde üç gecelik nöbeti anlatır (yağ, fitil, nöbet); oyuncu alchemy ile yağı süzer, fitili ölçer; Eleni süreyi ‘ucu bağlı’ koyar (Parça V cümlesi). "
        "Kabul = start_quest + st_2_nobet (3 gün bekleme).", quest="q_kefalet_aydin", mode="ikili")
N(d, "n01", NAR, "Akşama doğru fener kulesi: lensin çatlağı kurşunla kapatılmış, kandil tablası boş. Eleni merdiven başında, kollarını kavuşturmuş.",
  eff=[cue("fener_kule")], then="n02", scene=("1", "Kule: yağ ve fitil"))
N(d, "n02", ELE, "Geldin, yabancı. Üç gece, üç gün. Yağ, fitil, nöbet. Güverteden bakınca kolay görünür; kuleden bakınca değil.", then="n03")
N(d, "n03", ELE, "Kaç vakit uyuyabileceğini hesapla. Ben yirmi yıldır hesaplıyorum; sonuç hep aynı: yetmiyor.", then="n04")
N(d, "n04", ELE, "İlk iş yağ. Çam reçinesi, zeytin tortusu, bir tutam kekik; elinin simyaya yatkın olduğunu duydum. Kurum fitili boğar.",
  ch=[C("Yağı iki kez süzerim; kurum fitili boğmasın.", "n05a", tone="hikmet"),
      C("Nöbet çizelgesini sana göre yaparım: sen uyuyacaksın.", "n05b", tone="merhamet"),
      C("İlk nöbeti ben alırım; kuleye ilk ben çıkarım.", "n05c", tone="yigitlik"),
      C("Fitilin yarısını kısa keserim; sabaha yağ artar, hesap tutar.", "n05d", tone="kurnazlik")])
N(d, "n05a", ELE, "Süzgeç, saat, sabır. Güvertede buna ‘titizlik’ demezler, ‘sağ kalma’ derler. Devam.", then="n06")
N(d, "n05b", ELE, "Kaptana ayrıcalık gemiyi yavaşlatır. Çizelgeyi vakte göre yap, bana göre değil; iyilik hesabı sonra gelir.", then="n06")
N(d, "n05c", ELE, "İlk nöbet en uzun gecedir; seçtiysen yürü. Gururunu kandile bırakma, yabancı: yanar.", then="n06")
N(d, "n05d", ELE, "Fitili kısarsan ışık kısılır; kısık ışık gemiyi kayaya çağırır. Hesap tutar, ışık tutmaz. Ama düşünmen hoşuma gitti.", then="n06")
N(d, "n06", NAR, "Yağı süzersin; fitili kalınlıkta üçe bölüp tablaya dizersin. Eleni fitili parmağıyla ölçer, tek söz etmeden bir kenara çeker.", then="n07")
N(d, "n07", ELE, "Üç gün. Ucunu şimdi bağlıyorum: üçüncü sabah bu merdivenden iner, bakarız. Ucu açık söz vakti yutar; Efes’te öğrendim.", then="n08")
N(d, "n08", ELE, "Kimseye borcum yok, derdim. Bu üç gece borç değil, ödünç de değil. Adını koymadım; kaç vakit olduğunu sen say.",
  ch=[C("Üç gece. Başlıyoruz.", "n09", tone="hikmet",
        eff=[startq("q_kefalet_aydin"), advq("q_kefalet_aydin", "st_2_nobet"), cue("gorev_basladi")]),
      C("Önce çizelgeyi hazırlayayım; yarın başlarız.", "n10", tone="kurnazlik")])
N(d, "n09", NAR, "Fitil tutuşur; lens ışığı karanlığa uzanır. Eleni ‘Birinci gece’ der. Sesinde ne sevinç ne yorgunluk var; yalnız sayı.",
  eff=[cue("fener_yandi")], then=None)
N(d, "n10", ELE, "Çizelgesiz yanmaz fener, yabancı. Hazır ol: ışık beklemez, ben beklerim; ikisi de uzun sürmez.", then=None)

d = new("dlg_q_kefalet_aydin_sabah", "qka_sabah", ELE, "sp_29_kiyi_fenerinin_sirri", "Üçüncü Sabah", "node_aydin", "n01",
        "Üç gece sonra: Eleni kule basamağında uyuyakalmıştır; fener yanıktır. Eleni övgüyü hakaret gibi yapar; ‘yardım’ yerine ‘vakit verdi’ der. "
        "Sonuç: flag_qk_aydin, Eleni +6.", quest="q_kefalet_aydin", mode="ikili")
N(d, "n01", NAR, "Üçüncü sabah. Fener hâlâ yanıyor; fitil kısalmış, tabla bal rengi. Eleni, ilk kez, kule basamağında uyuyakalmış.",
  eff=[cue("fener_sabah")], then="n02", scene=("1", "Üçüncü sabah"))
N(d, "n02", NAR, "Basamağa oturursun. Eleni gözünü açmadan konuşur: ‘Kaç vakit uyudum?’ Sesinde ayıp mı şaşkınlık mı, belli değil.",
  ch=[C("Gece boyunca. Fener sensiz yandı.", "n03a", tone="yigitlik"),
      C("Kendini yormayı bıraktın; vakit bu.", "n03b", tone="hikmet"),
      C("Sessiz kal. Işığa bak, sabah onu söylesin.", "n03c", tone="merhamet"),
      C("Üç gece, iki kâse çorba, bir lens. Hesap tamam.", "n03d", tone="kurnazlik")])
N(d, "n03a", ELE, "Sensiz mi? Fener kuleyle yanar, yabancı; kule de ikimizle. Aferin yok. Fena da değildi.", then="n04")
N(d, "n03b", ELE, "Vakit… Üstüne borç yazmadım; ödenmiş sayarım. Güvertede bunun adı ‘olur’dur. Olur.", then="n04")
N(d, "n03c", ELE, "Işık bakana bakar, bakma. Üç gece ayakta kalan konuşur; sen konuşmadın. Hoşuma gitti, bunu hakaret say.", then="n04")
N(d, "n03d", ELE, "Hesap tamam diyen çok görürüm. Borcum yok derdim; yağın borcu varmış. Sen yaktın, ben yaktım: ikimiz de kandile borçluyuz.",
  then="n04")
N(d, "n04", ELE, "Üç gün söz verdim, üç gün yandı. Ucunu bağladım: bundan sonrası ya kararla yanar ya hiç. Kandilin ucu açık kalmaz.", then="n05")
N(d, "n05", ELE, "Muhakeme günü oyum tartılırken ‘vakit verdi’ diyeceğim. ‘Yardım etti’ demem; yardım, borcun nazik adı.", then="n06")
N(d, "n06", NAR, "Eleni ayağa kalkar, kuşağını bağlar. Gün ışığı lensin son ışığına karışır; fitili söndürmeden önce bir an bekler.", then="n07")
N(d, "n07", ELE, "Güverteye dön, yabancı. Vakit kısa, iş uzun. Kule bu gece yine yanar; bu kez ucunu ben bağlarım.",
  eff=[flag("flag_qk_aydin"), rel(ELE, 6), advq("q_kefalet_aydin", "st_4_done"), cue("fener_tamam")], then=None)

# =====================================================================================================
# q_kefalet_istanbul — Çözgü ve Atkı (Kapalıçarşı · P36/P38)
# =====================================================================================================
quest("q_kefalet_istanbul", "kefalet_istanbul", "node_istanbul", [
    stage("st_1_cozgu", "Emine Hanım’ın tezgâhında çözgüyü kur ve ilk düğümü söyle.", req=r_talk(EMI, "dlg_q_kefalet_istanbul_cozgu")),
    stage("st_2_atki", "Kendi hikâyeni anlatan motifin atkısını at; Emine Hanım ölçsün.", req=r_talk(EMI, "dlg_q_kefalet_istanbul_atki"),
          flags=["flag_qk_istanbul"], rep={EMI: 6}),
], pre={"minRelationship": {EMI: 45}, "minSkill": {"tailoring": 20}}, cast=[EMI])

d = new("dlg_q_kefalet_istanbul_cozgu", "qki_cozgu", EMI, "sp_36_galataya_inis", "Çözgü Kurulur", "node_istanbul", "n01",
        "Emine Hanım çözgüyü (söz) ve atkıyı (hikâye) anlatır; ‘ilk düğümü kim attı?’ diye sorar. Oyuncunun cevabı kararlara göre açılır (Matteo’ya kefil / kefilsiz aileye kefil / Hagop’un kapısı / Murad’ın mührü). "
        "Kabul = start_quest + st_2_atki.", quest="q_kefalet_istanbul", mode="ikili")
N(d, "n01", NAR, "Kapalıçarşı’nın iç sokağında Emine Hanım’ın tezgâhı: tavanda iplik yumakları, ortada boş bir çerçeve; çözgüler gergin, uçları sıralı.",
  eff=[cue("carsi_tezgah")], then="n02", scene=("1", "Çözgü kurulur"))
N(d, "n02", EMI, "Geldiniz, kefil adayı. Ölçülü el çerçevede sınanır. Çözgüyü ben kurdum; atkıyı siz atacaksınız.", then="n03")
N(d, "n03", EMI, "Çözgü, taşıyan ipliktir: söz gibi, görünmez ama bozulursa her şey kayar. Atkı yürüyen ipliktir: hikâyedir. Sizinkini dokuyacağız.", then="n04")
N(d, "n04", EMI, "Her motifin bir ilk düğümü vardır. Çözgüyü başkası kurmuş olabilir; ilk düğümü kim attı? Bunu söylemeden atkıya başlayamam.",
  ch=[C("Hagop’un kapısını taşıdım; ilk söz oradan düğümlendi.", "n05a", tone="yigitlik"),
      C("Matteo’ya kefil oldum; bir yabancının sözünü ilk ben tuttum.", "n05b", tone="hikmet", cond=c_flag("flag_matteo_kefil_evet"),
        lock="[Matteo’ya kefil olmuş olmalısın]"),
      C("Kefilsiz bir aileye kefil oldum; adlarını sormadan.", "n05c", tone="merhamet", cond=c_flag("flag_kefilsiz_kefil"),
        lock="[Kefilsiz aileye kefil olmuş olmalısın]"),
      C("Murad’ın mührünü kendi elimle taşıdım; kimse zorlamadı.", "n05d", tone="kurnazlik")])
N(d, "n05a", EMI, "Kapı… Eşik atkı olur; ilk sıra kapı geçidini çizer. Sağlam bir başlangıç, kefil adayı.", then="n06")
N(d, "n05b", EMI, "Bir yabancıya ilk güven. Çözgünün en zor yeri: iki tarafın ağırlığını aynı düğümde tutmak.", then="n06")
N(d, "n05c", EMI, "Adı sorulmayan düğüm en sağlam düğümdür; çözmek için bir ad arar, bulamaz. Zor ama güzel bir ilk düğüm.", then="n06")
N(d, "n05d", EMI, "Emanet de bir ilk düğümdür: elinizdekini siz seçmediniz, taşımayı siz seçtiniz. O fark çözgüde ince bir pay bırakır.", then="n06")
N(d, "n06", EMI, "Çözgü kuruldu, ilk düğüm söylendi. Atkıyı bugün atmayın; dokuma sabır ister. Hazır olunca gelin, mekik sizde.",
  ch=[C("Hazırım; yarın atkıya başlarım.", "n07", tone="hikmet",
        eff=[startq("q_kefalet_istanbul"), advq("q_kefalet_istanbul", "st_2_atki"), cue("gorev_basladi")]),
      C("Önce başka işlerimi bitireyim.", "n08", tone="kurnazlik")])
N(d, "n07", EMI, "Yarın erken gelin: ışık sabah en dürüsttür. Mekiği bu akşam elinizden bırakmayın; el ağırlığını öğrensin.", then=None)
N(d, "n08", EMI, "İpler beklemez ama dokumayı da kırmaz. Çözgü gergin kalsın diye her sabah yoklarım; siz hazır olunca gelin.", then=None)

d = new("dlg_q_kefalet_istanbul_atki", "qki_atki", EMI, "sp_36_galataya_inis", "Atkı Atılır", "node_istanbul", "n01",
        "Emine Hanım’la dokuma: üç sahne (başlangıç, ağırlık, dönüş) seçilir, atkı sıklığı sınanır (acele edilirse ölçü kaçar), ölçü iki kez alınır. "
        "Sonuç: motif Bedesten’de asılacak; flag_qk_istanbul, Emine +6.", quest="q_kefalet_istanbul", mode="ikili")
N(d, "n01", NAR, "Tezgâh sabah ışığında: çözgü gergin, mekik sende. Emine Hanım ölçü şeridini boynuna asmış; gözü ellerde, dili sessiz.",
  eff=[cue("carsi_tezgah")], then="n02", scene=("1", "Atkı atılır"))
N(d, "n02", EMI, "Mekik soldan sağa, sağdan sola; her geçişte bir cümle. Hikâyenizin üç sahnesini seçeceğiz: başlangıç, ağırlık, dönüş.", then="n03")
N(d, "n03", EMI, "Başlangıç. Sizi yola çıkaran ilk sahne hangisi?",
  ch=[C("Pusulanın döndüğü gece.", "n04a", tone="hikmet"),
      C("Sivas’ta kapı taşı.", "n04b", tone="yigitlik"),
      C("Murad’ın çağrısı.", "n04c", tone="merhamet")])
N(d, "n04a", EMI, "Pusula… Merkeze oturur; tüm atkı ona doğru bükülür. Yönü bilen motif, kaybolmaz.", then="n05")
N(d, "n04b", EMI, "Taş ağır bir atkıdır, kefil adayı; sıkı dokuyun, gevşerse kapı da gevşer.", then="n05")
N(d, "n04c", EMI, "Çağrı ince bir iplik; kopmaz ama görünmez. Onu arkadan dokuyun, çözgüyü örtmeden.", then="n05")
N(d, "n05", EMI, "Ağırlık. En ağır düğümünüz hangisiydi?",
  ch=[C("Kefil olmak: başkasının yükünü almak.", "n06a", tone="merhamet"),
      C("Söz vermek: yolu sözün ağırlığıyla yürümek.", "n06b", tone="hikmet"),
      C("Sır saklamak: bilip söylememek.", "n06c", tone="kurnazlik"),
      C("Bedel ödemek: kaybettiklerimin hesabı.", "n06d", tone="yigitlik")])
N(d, "n06a", EMI, "Kefalet çözgüyü tutan atkıdır: kendisi görünmez, kesilirse bez dağılır. Ortaya koyun.", then="n07")
N(d, "n06b", EMI, "Söz çözgüdür, düğüm değil; düğüm sözün verildiği yerdir. İkisini ayırın, ikisini de bağlayın.", then="n07")
N(d, "n06c", EMI, "Sır dokunmuş yüzün arkasıdır; önü güzel görünür, arkası düğümlü. Bez ters çevrilince hikâye okunur.", then="n07")
N(d, "n06d", EMI, "Bedel kırmızı bir sıra olur; sık dokunmazsa lekelenir, çok sıkı dokunursa yırtar. Ölçüyü siz bulun.", then="n07")
N(d, "n07", EMI, "Dönüş. Atkıyı kaç sıra sık atacaksınız? Fazlası hikâyeyi boğar, azı düşürür.",
  ch=[C("Altı sıra; ölçü şeridini her sıradan sonra yoklarım.", "n08a", tone="hikmet"),
      C("İki sıra sık, bir sıra seyrek: nefes alsın.", "n08b", tone="merhamet"),
      C("Usta eli: gözüm ölçer, şeride bakmam.", "n08c", tone="kurnazlik", cond=c_skill("tailoring", 30), lock="[Terzilik 30 gerekir]"),
      C("Çabuk atayım; akşama kadar bitsin.", "n08x")])
N(d, "n08a", EMI, "Yoklayan el yanılmaz; yanılsa bile izi görür. Doğru yol: yavaş, ölçülü, görünür.", then="n09")
N(d, "n08b", EMI, "Nefes payı… Hikâyeye boşluk bırakmak cesaret ister. Boşluğu doğru yere koydunuz.", then="n09")
N(d, "n08c", EMI, "Gözle ölçmek ustalıktır; yanılma payı da ustaya aittir. Bu kez yanılmadınız. Şeride yine de bakacağım.", then="n09")
N(d, "n08x", EMI, "Çabuk dokuyan ölçüyü yutar. Atkı kaymış; çözün, ben çözgüyü yeniden geririm. Yarın aynı saatte gelin.", then=None)
N(d, "n09", NAR, "Mekik son kez geçer; Emine Hanım ölçü şeridini motifin üstünde gezdirir. Bir kez ölçer, durur, ikinci kez ölçer.", then="n10")
N(d, "n10", EMI, "Ölçü doğru. İlk düğümü kimseden devralmamışsınız; çözgü sağlam. Motifi çerçeveye alıyorum: Bedesten’de asılacak.", then="n11")
N(d, "n11", EMI, "Kefalet günü yuva ölçüyü kendisi okur; çözgü sağlamsa bez de sağlamdır. Daha fazlasını söylemem, kefil adayı.",
  eff=[flag("flag_qk_istanbul"), rel(EMI, 6), advq("q_kefalet_istanbul", "st_3_done"), cue("motif_tamam")], then=None)
