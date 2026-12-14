# -*- coding: utf-8 -*-
"""YAN GÖREVLER · Tip B — UYKU (tanık toplama): Samsun/Cemil, Mersin/Ali, Aydın/Ayşe, İstanbul/Nare.
Her görev, Büyük Muhakeme’de (P58–P60) okunan bir tanık bayrağını kurar (flag_tanik_*; İstanbul’da flag_nare_gordu).
Anlatıcı sesli kişiler (CAST dışı): Cemil, Rüstem’e bağlı kâtipler… Tanık rızası zorlanmaz: baskı seçeneği başarısız dal olarak yazılmıştır."""
from sd_dlg_lib import *  # noqa: F401,F403

TEM = "npc_karadeniz_temel"
ALI = "npc_akdeniz_kaya_kardesi"
AYS = "npc_ege_zeytin"
ZUM = "npc_zumrut"

# =====================================================================================================
# q_uyku_samsun — Cemil’in Feneri (Samsun · P18)
# =====================================================================================================
quest("q_uyku_samsun", "uyku_samsun", "node_samsun", [
    stage("st_1_yag", "Temel’e 5 çam odunu getir: Cemil’in fener yağı için.", req=r_all(TEM, "dlg_q_uyku_samsun_yag", items=[("item_cam_odunu", 5)])),
    stage("st_2_cemil", "Temel’le Cemil’in evine git, fenerini yak, Bekir’in sözleşmesini oku.", req=r_talk(TEM, "dlg_q_uyku_samsun_cemil"),
          flags=["flag_tanik_cemil"], rep={TEM: 3}),
], cast=[TEM])

d = new("dlg_q_uyku_samsun_yag", "qus_yag", TEM, "sp_18_borc_kayiklari", "Fener Yağı İçin Odun", "node_samsun", "n01",
        "Temel, Cemil’in feneri için beş çam odunu ister (reçineden yağ). Odun elde yoksa teklif (kabul = start_quest, ‘önce sözleşmeyi göreyim’ = bekler); "
        "elde varsa teslim: take_item ×5, Temel Cemil’in evine götürür.", quest="q_uyku_samsun", mode="ikili")
N(d, "n01", NAR, "Akşam Samsun rıhtımı; tekneler birbirine sürtünüyor. Temel’in lokantasının önünde bir kazan, içinde kararmış eski reçine.",
  eff=[cue("samsun_aksam")], then="n02", scene=("1", "Rıhtım: çam odunu"))
N(d, "n02", TEM, "Ha, geldin uşağum. Cemil’in feneri… Dağdan inen çam, reçine verir; reçine yağ olur, yağ gece olur.",
  route=[dict(cond=c_item("item_cam_odunu", 5), next="n10"), dict(cond=None, next="n03")])
N(d, "n03", TEM, "Cemil’in feneri üç gece idare eder, sonrası kimsenin değil. Fener yağı çam reçinesinden olur: beş odun yeter.", then="n04")
N(d, "n04", TEM, "Odunu dağdan indirenler pazarda satar; sen bulursun. Bulunca gel; reçineyi ben eritirim, ha, fitili sen götürürsün.",
  ch=[C("Beş çam odunu getiririm.", "n05", tone="merhamet", eff=[startq("q_uyku_samsun"), cue("gorev_basladi")]),
      C("Önce sözleşmeyi göreyim; yağdan önce kâğıt.", "n06", tone="kurnazlik")])
N(d, "n05", TEM, "Eyvallah, uşağum. Cemil’e söylemem; söylersem ‘borç’ sanır, o da bir şey ödemek ister.", then=None)
N(d, "n06", TEM, "Haklısın; ışığı yakan kâğıdı okumaz, kâğıdı okuyan ışığı unutur. İkisini birden yapman gerek. Odunla gel.", then=None)
N(d, "n10", NAR, "Beş çam odununu tezgâha dizersin; reçine kokusu lokantaya yayılır. Temel birini kırıp damarına bakar.",
  eff=[take("item_cam_odunu", 5), startq("q_uyku_samsun"), cue("odun_teslim")], then="n11")
N(d, "n11", TEM, "Düz damarlı, kurumuş… Eyvallah, uşağum. Reçineyi bu gece eritirim; yarın ilk iş fitille bulaşırız.", then="n12")
N(d, "n12", TEM, "Cemil’in evi şu sokağın sonunda: bir feneri var, bir de babası. Gel, götüreyim; çocuk senden korkmaz, benden de korkmaz.",
  eff=[advq("q_uyku_samsun", "st_2_cemil")], then=None)

d = new("dlg_q_uyku_samsun_cemil", "qus_cemil", TEM, "sp_18_borc_kayiklari", "Cemil’in Feneri", "node_samsun", "n01",
        "Balıkçı mahallesinde İsmail’in evi: baba uyuyor, oğlu Cemil fenerini yakıyor. Oyuncu yağı döker, sözleşmenin son sayfasını okur "
        "(kefil: İsmail; imza yok, yalnız avuç izi; yatak bedeli; kayık alacağa geçti). Cemil’den tanıklık rızası alınır; baskı seçeneği başarısızdır.",
        quest="q_uyku_samsun", mode="ikili")
N(d, "n01", NAR, "Balıkçı mahallesinde dar bir sokak; sonunda alçak bir ev. Pencerede fener: camı silinmiş, fitili kısık, yağı dibe vurmuş.",
  eff=[cue("cemil_evi")], then="n02", scene=("1", "Cemil’in evi"))
N(d, "n02", NAR, "Cemil kapıda, elinde bez. Arkasında içeride bir yatak: İsmail yatıyor, yüzü rahat, avucu açık; ak iz, çizgiye aynı yerden düşmüş.",
  then="n03")
N(d, "n03", TEM, "Cemil, sana bir misafir getirdim. Yağ getirdi; yanında ben de varım. Korkma, ha.", then="n04")
N(d, "n04", NAR, "‘Üç gece daha yeter,’ der çocuk, gözünü fenerden ayırmadan. ‘Babam fenersiz evde uyumaz derdi.’",
  ch=[C("Yağı birlikte dökelim; sen fitili tut.", "n05a", tone="merhamet"),
      C("Önce babanın hâlini bana anlat; dinlerim.", "n05b", tone="hikmet"),
      C("Bekir’in kâğıdını gösterir misin? Okumam gerek.", "n05c", tone="kurnazlik"),
      C("Kimse sana bir şey yaptırmaz; ben buradayım.", "n05d", tone="yigitlik")])
N(d, "n05a", NAR, "Çocuk fenerin tablasını tutar; reçine yağını ince ince dökersin. İkiniz de nefesinizi tutuyorsunuz; fitil tutuşunca çocuk gözlerini kapatır.",
  then="n06")
N(d, "n05b", NAR, "‘Üçüncü gün uyudu,’ der çocuk. ‘Önce elini kaldırdı, sonra gözünü kapattı. Hiç acımadı gibi.’ Her günü sayıyor.", then="n06")
N(d, "n05c", NAR, "Çocuk dolabı açar; ıslak bezle sarılı bir kâğıt çıkarır. ‘Babam çok okumazdı,’ der. ‘Ama avucunu bastı.’", then="n06")
N(d, "n05d", NAR, "Çocuk omzunu silker; ama gözleri sana döner. Bir yetişkin sesi, ilk kez, ona ‘buradayım’ demiş.", then="n06")
N(d, "n06", NAR, "Sözleşmenin son sayfası: ‘Kefil: İsmail. Borçlu uykuya yatarsa yatak bedeli borca eklenir; ödenmezse kayık alacağa geçer.’",
  eff=[clue("clue_yatak_bedeli_ismail")], then="n07")
N(d, "n07", NAR, "İmza yerinde mürekkep yok; yalnız bir avuç izi. Altına, sola yatık, ölçülü bir paraf: ‘Başkâtiplik onaylar.’", then="n08")
N(d, "n08", TEM, "İsmail kefildi, uşağum. Borçlu başka bir tekneciydi; o kaçtı, İsmail kaldı. Kâğıda adı yazılmadı, avucu yazıldı.", then="n09")
N(d, "n09", NAR, "‘Kayık gitti,’ der çocuk. ‘Bekir Ağa geldi, iskeleyi bağladı. Yatak bedeli, dedi: her gün bir akçe.’ Fener elinde titremiyor.",
  ch=[C("Bir gün birileri bunu soracak: sen anlatır mısın?", "n10a", tone="hikmet"),
      C("Fener sönmesin; ben yağ getiririm.", "n10b", tone="merhamet"),
      C("Bekir’in önüne ben çıkarım; sen yalnız tanık ol.", "n10c", tone="yigitlik"),
      C("Gelmezsen yatak bedeli artar.", "n10x")])
N(d, "n10a", NAR, "Çocuk uzun susar. ‘Anlatırım,’ der. ‘Fener elimde olursa.’", then="n11")
N(d, "n10b", NAR, "‘Sönmesin,’ der çocuk. ‘Babam uyanınca görsün diye yakıyorum. Sen de gel, görürsün.’", then="n11")
N(d, "n10c", NAR, "Çocuk başını eğer. ‘Gelirim,’ der. ‘Korkarım ama gelirim.’", then="n11")
N(d, "n10x", NAR, "Çocuk bezi sıkı tutar, bir adım geri çekilir. ‘Gitsene,’ der. Temel sana bakıyor; bakışı ağır.", then="n10y")
N(d, "n10y", TEM, "Çocuğa baskı olmaz, uşağum. Kapıdan çık; yarın yeniden dene, bu kez doğru yoldan.", then=None)
N(d, "n11", TEM, "Cemil, fener elinde olsun. Hesap gününde yanında ben de olurum, ha. Kimse seni tek bırakmaz.", then="n12")
N(d, "n12", NAR, "Fener yanıyor; İsmail’in avucundaki ak iz bir an ışığı yakalıyor, sonra soluyor. Çocuk ilk kez gülümsüyor.",
  eff=[flag("flag_tanik_cemil"), rel(TEM, 3), advq("q_uyku_samsun", "st_3_done"), cue("fener_yandi")], then=None)

# =====================================================================================================
# q_uyku_mersin — Kaya Kardeşin Yaylası (Çamlıyayla · P23)
# =====================================================================================================
quest("q_uyku_mersin", "uyku_mersin", "node_camliyayla", [
    stage("st_1_misafir", "Ali’nin çadırına misafir ol: eşikten geç, soru sormayacağına söz ver.", req=r_talk(ALI, "dlg_q_uyku_mersin_misafir")),
    stage("st_2_uc_gun", "Üç gün (3 simüle gün) ocağın misafiri ol; kimse soru sormaz.", req=r_wait(3)),
    stage("st_3_dorduncu", "Dördüncü gün Ali’yi dinle: ocağın bedeli ve oğlunun kâğıda bastığı avuç.", req=r_talk(ALI, "dlg_q_uyku_mersin_dorduncu"),
          flags=["flag_tanik_ali"], rep={ALI: 6}),
], cast=[ALI])

d = new("dlg_q_uyku_mersin_misafir", "qum_misafir", ALI, "sp_23_toroslarda_uc_gun", "İkinci Konak", "node_camliyayla", "n01",
        "Ali oyuncuyu ikinci kez konuk eder (‘ikinci kez gelen akrabadır’); üç gün soru sorulmaz kuralı yinelenir, oyuncu çadırdaki uyuyan oğul hakkında soru sormadan "
        "yalnız oturmak isteyebilir. Kabul = start_quest + st_2_uc_gun (üç gün bekleme).", quest="q_uyku_mersin", mode="ikili")
N(d, "n01", NAR, "Çamlıyayla yamaçları: kıl çadırlar, koyun çanları, ateş kokusu. Ali çadırın önünde, elini havada gezdiriyor.",
  eff=[cue("camliyayla_konak")], then="n02", scene=("1", "Eşik"))
N(d, "n02", ALI, "Misafir… Bir kez gelen misafirdir; ikinci kez gelen akraba. Eşik açık. Sağ ayakla geç.", then="n03")
N(d, "n03", NAR, "Çadırda yufka kokusu. Köşede genç bir adam uyuyor, avucunda soluk süt rengi bir iz. Kimse ona bakmıyor; bakmak istemiyor da.",
  then="n04")
N(d, "n04", ALI, "Üç gün soru yok, misafir; sen sormazsın, ben sormam. Dördüncü gün ocak konuşur. Kalır mısın?",
  ch=[C("Kalırım. Üç gün soru sormam.", "n05a", tone="hikmet"),
      C("Kalırım; sürüye de bir el olurum.", "n05b", tone="yigitlik"),
      C("Kalırım. Çadırdaki gencin yanında oturabilir miyim? Soru değil, dilek.", "n05c", tone="merhamet"),
      C("Şimdi değil; dönerim.", "n06", tone="kurnazlik")])
N(d, "n05a", ALI, "Söz yürür, misafir; sahibi taşır. Ocak seni tanıdı, kapı da tanıdı.", then="n07")
N(d, "n05b", ALI, "Misafir çalışırsa ev sahibi utanır; yine de yağmur sürüyü dağıtmış. Utanma payı bende kalsın.", then="n07")
N(d, "n05c", ALI, "Sormadın, diledin; dilek soru değildir. Otur, misafir. Uyuyan kimseyi kovmaz, kimseyi bekletmez.", then="n07")
N(d, "n06", ALI, "Kapı açık, misafir; ocak sönmez. Sağ ayakla yine gelirsin, ben yine ekmeği bölerim.", then=None)
N(d, "n07", NAR, "Üç gün başlar: koyun sağarsın, direk onarırsın, çanları dinlersin. Kimse sormaz. Geceleri ocağın çıtırtısı, gündüzleri kangal köpeğin gölgesi.",
  eff=[startq("q_uyku_mersin"), advq("q_uyku_mersin", "st_2_uc_gun"), cue("uc_gun_basliyor")], then=None)

d = new("dlg_q_uyku_mersin_dorduncu", "qum_dorduncu", ALI, "sp_23_toroslarda_uc_gun", "Dördüncü Gün", "node_camliyayla", "n01",
        "Üç günün sonunda Ali oğlunun hikâyesini anlatır (kâtiplerin ikinci gelişi, ‘bir kefil avucunu bassın’, oğlun ‘kapı açık kalsın’ demesi, üçüncü gün uyuması). "
        "Tanıklık zorlanmaz; Ali kendi rızasıyla gelir. Sonuç: flag_tanik_ali, Ali +6.", quest="q_uyku_mersin", mode="ikili")
N(d, "n01", NAR, "Dördüncü sabah ateş harlanır. Ali elini havada gezdirir; sesi alçak, yüzü ciddi.", eff=[cue("dorduncu_gun")], then="n02",
  scene=("1", "Dördüncü gün"))
N(d, "n02", ALI, "Dördüncü gün, misafir. Ocak bedelini söyler. Üç gün sormadın; şimdi ben anlatırım, sen dinlersin.", then="n03")
N(d, "n03", ALI, "Çadırdaki genç oğlum. Kara Kış geçti, kâğıt geldi. Kâtipler iki kez geldi; birincide yalnız baktılar, saydılar, gittiler.", then="n04")
N(d, "n04", ALI, "İkincide şart koştular: kapı açık kalabilir, ama bir kefilin avucu kâğıda basılacak. Altında ad yoktu; kırmızı bir mühür.", then="n05")
N(d, "n05", ALI, "Ben ‘basmam’ dedim. Gece oğlum çadıra girdi, elinde kâğıt, kırmızı mum. ‘Baba, kapı açık kalsın,’ dedi.", then="n06")
N(d, "n06", ALI, "Avucunu bastı. Üçüncü gün uyudu. Yirmi dört yıldır yoğurt suyuyla yaşıyor; ocak onu bırakmıyor, ben de bırakmıyorum.",
  ch=[C("Sana kimse kızmadı mı? Kendine?", "n07a", tone="merhamet"),
      C("Kâğıdı getirenin yüzünü hatırlıyor musun?", "n07b", tone="kurnazlik"),
      C("Kapıyı sen tutmadın; oğlun kapıyı sana bıraktı.", "n07c", tone="hikmet"),
      C("Yük yalnız senin değil. Birlikte taşırız.", "n07d", tone="yigitlik")])
N(d, "n07a", ALI, "Kendime her gün, misafir. Kapıyı tutan kızmaya vakit bulamaz; gece olunca kızarım. Ocak bunu bilir.", then="n08")
N(d, "n07b", ALI, "Kâtipler yüz taşımaz, el taşır. Elleri soğuktu; kokuları aklımda: balmumu, mürekkep. Yüzler kayboldu, misafir.", then="n08")
N(d, "n07c", ALI, "Dilin ağırlık biliyor. ‘Kapı için oğul sattım’ demekten korkarım; ‘kapı oğlumun armağanı’ demek de bir korku.", then="n08")
N(d, "n07d", ALI, "Birlikte taşımak… Yirmi dört kışta bunu ilk kez duydum, misafir. Taşıyacaksan hesap gününde yanımda dur.", then="n08")
N(d, "n08", ALI, "Hesap gününde tanık çağırırlarsa gelirim. Misafir tanıktır; ocak şahit. Yeter ki beni zorlamayacağını bileyim.",
  ch=[C("Zorlamam. Gelirsen gel; gelmezsen yine misafirimsin.", "n09a", tone="merhamet"),
      C("Söz: anlattığını eksiksiz taşıyacağım.", "n09b", tone="hikmet")])
N(d, "n09a", ALI, "Zorlamayan çağrıdan çok kazanır. Ocağın bedelini söyledim, sen ödedin; kapı açık kalsın, misafir.", then="n10")
N(d, "n09b", ALI, "Söz yürür; eksiksiz taşıyan, taşıyanın yükünü hafifletir. Ocağın bedelini söyledim, sen ödedin; kapı açık kalsın.", then="n10")
N(d, "n10", NAR, "Ali elini havada gezdirir, sonra çadırın içindeki uykuya bakar. Genç adamın avucundaki iz bir an ateşin ışığını yakalıyor.",
  eff=[flag("flag_tanik_ali"), rel(ALI, 6), advq("q_uyku_mersin", "st_4_done"), cue("ocak_soz")], then=None)

# =====================================================================================================
# q_uyku_aydin — Hasan’ın Yatağı (Aydın · P31/P32)
# =====================================================================================================
quest("q_uyku_aydin", "uyku_aydin", "node_aydin", [
    stage("st_1_borek", "Ayşe’ye 1 sıcak Sivas böreği götür: Hasan’ın aylık günü için.", req=r_all(AYS, "dlg_q_uyku_aydin_borek", items=[("item_sivas_boregi", 1)])),
    stage("st_2_ofke", "Efes’te Koğuş’u gördükten sonra Ayşe’yle konuş; öfkesini kime yönelteceğini seç.", req=r_talk(AYS, "dlg_q_uyku_aydin_ofke"),
          flags=["flag_tanik_ayse"], rep={AYS: 5}),
], cast=[AYS])

d = new("dlg_q_uyku_aydin_borek", "quа_borek".replace("а", "a"), AYS, "sp_31_zeytin_sofrasi", "Hasan’ın Günü", "node_aydin", "n01",
        "Ayşe, ay dolarken Hasan’ın günü için sıcak Sivas böreği ister (P32’deki ilk börek sahnesinden bağımsız: ayda bir ziyaret). Elde börek yoksa teklif; "
        "elde varsa teslim (take_item ×1) ve Hasan’ın uykusunun öyküsü.", quest="q_uyku_aydin", mode="ikili")
N(d, "n01", NAR, "Ayşe’nin avlusu öğleden sonra: incir ağacının gölgesi, çamaşır ipine asılı bir gömlek, ocakta reçel kazanı.",
  eff=[cue("incir_avlu")], then="n02", scene=("1", "Hasan’ın günü"))
N(d, "n02", AYS, "Yavrum, ay doluyor; Hasan’ın günü yaklaşıyor. Her ay aynı sofra, aynı yol, aynı incir.",
  route=[dict(cond=c_item("item_sivas_boregi", 1), next="n10"), dict(cond=None, next="n03")])
N(d, "n03", AYS, "Hasan sıcak börek severdi; soğuk olursa ‘soğuk’ der gibi bakardı. Bulursan başucuna koyarız. Sivas böreği olsun.",
  ch=[C("Bulurum. (Görev: 1 sıcak Sivas böreği)", "n04", tone="merhamet", eff=[startq("q_uyku_aydin"), cue("gorev_basladi")]),
      C("Önce Efes’e varalım; sonra bakarım.", "n05", tone="hikmet")])
N(d, "n04", AYS, "Sağ ol yavrum. Börek ocaktan çıkınca ilk lokma Hasan’ın olur.", then=None)
N(d, "n05", AYS, "Haklısın; Efes bir kapıdır, önce o açılsın. Börek bekler, Hasan bekler, incir de bekler.", then=None)
N(d, "n10", NAR, "Böreği ocağa yaklaştırırsın; buhar kalkıyor. Ayşe parmağıyla sıcağı yoklar, gözleri doluyor.",
  eff=[take("item_sivas_boregi", 1), startq("q_uyku_aydin"), cue("borek_teslim")], then="n11")
N(d, "n11", AYS, "Sıcak… Hasan hep sıcağı sever. Üç yıl önce bir sabah kalktı, ‘başım’ dedi; öğlen avucunda iz vardı; akşam uyudu.", then="n12")
N(d, "n12", AYS, "Şifaiye ‘hastalık’ dedi. Bakım şişesi verdiler, ayda bir. Okumam bilmem yavrum; kâğıdı okuyan ‘hasta’ demiş.",
  ch=[C("Şişeyi hiç tartmadın mı? İçinde ne var?", "n13a", tone="kurnazlik"),
      C("Yalnız yürüdün; kimse sana eşlik etmedi mi?", "n13b", tone="merhamet"),
      C("Kâğıdı birlikte okuyalım; bundan sonra bilmeden imza yok.", "n13c", tone="hikmet"),
      C("Şişeyi veren kim? Bir dahaki ay ben giderim.", "n13d", tone="yigitlik")])
N(d, "n13a", AYS, "Tartmadım, yavrum; ama koku bile ‘uyku’ diyor. Doktor ‘hastalık’ der, ben ‘unutma’ derim; incir hep ikisini aynı sofraya koyar.",
  then="n14")
N(d, "n13b", AYS, "Eleni Kaptan bir kez geldi; ama kendi yükünü taşıyor, benimkine bakamaz. Sen ilk kez böyle soruyorsun.", then="n14")
N(d, "n13c", AYS, "Birlikte okumak… Üç yıldır tek başıma ‘hasta’ okudum. Yarın sen oku; ben incirleri toplarım.", then="n14")
N(d, "n13d", AYS, "Şifaiye kapısındaki memur. Adı yok, yüzü var: Nusret Efendi’nin kâtibi. İncirsiz gitme; kimseye yüzsüz gitme.", then="n14")
N(d, "n14", AYS, "Efes’e gittiğinde Büyük Koğuş’u da gör. Orada anlarsın; ben söylemem, görmek başka. Sonra yine gel, yavrum; incir hep taze.",
  eff=[advq("q_uyku_aydin", "st_2_ofke")], then=None)

d = new("dlg_q_uyku_aydin_ofke", "qua_ofke", AYS, "sp_31_zeytin_sofrasi", "Öfkenin Adresi", "node_aydin", "n01",
        "Efes’te Koğuş görüldükten sonra (flag_kogus_goruldu) Ayşe, ‘hasta’ sözünün çöktüğünü söyler ve öfkesini kime yönelteceğini oyuncuya sorar "
        "(oyuncuya / Nusret’e / Muhakeme’ye / önce Nusret’le konuşmaya). Her yol tanıklık verir. Koğuş görülmediyse Ayşe bekler.",
        quest="q_uyku_aydin", mode="ikili")
N(d, "n01", NAR, "Ayşe’nin sofrası akşamüstü: incir reçeli, ekmek, zeytin. Çamaşır ipinde Hasan’ın gömleği, rüzgârda hafifçe sallanıyor.",
  eff=[cue("incir_sofra")], then="n02", scene=("1", "Sofra"))
N(d, "n02", AYS, "Gel yavrum, otur. Reçel taze, ben bayat.",
  route=[dict(cond=c_flag("flag_kogus_goruldu"), next="n03"), dict(cond=None, next="n02x")])
N(d, "n02x", AYS, "Hasan’ı Efes’te gördün mü, yavrum? Koğuş’u görmeden anlatamam. Görürsen gel; incir pişirir, konuşuruz.", then=None)
N(d, "n03", AYS, "Koğuş’u gördün. Sıra sıra yatak, sıra sıra avuç, kapıda ‘hasta’ yazısı. Üç yıl ‘hasta’ dedim; hastalık yokmuş, kâğıt varmış.", then="n04")
N(d, "n04", AYS, "Şişeyi her ay içirdim. ‘Bakım’ dediler, ‘yatak’ dediler. Okumam bilmem; kâğıt bilirmiş, yavrum, kâğıt hep bilirmiş.", then="n05")
N(d, "n05", AYS, "İçim kaynıyor ama kime kızacağımı bilemiyorum. Üç yıl kızacak biri yoktu; şimdi iki yüz var: biri sen, biri Nusret.",
  ch=[C("Bana kız: haberi ben getirdim; yükü ben taşırım.", "n06a", tone="merhamet", eff=[rel(AYS, 3)]),
      C("Nusret’e kız: yazan o, saklayan o.", "n06b", tone="yigitlik"),
      C("Şimdi kimseye kızma; kâğıdın karşısında anlat.", "n06c", tone="hikmet"),
      C("Nusret’le önce konuş; belki o da yorgun.", "n06d", tone="kurnazlik")])
N(d, "n06a", AYS, "Sana kızsam kolay olur yavrum; ama olmaz. İncir de ağaca kızmaz, rüzgâra kızar. Yine de omzun için sağ ol.", then="n07")
N(d, "n06b", AYS, "Yazan el, okuyan göz: ikisi de Nusret mi? Ona kızmak kolay; ama kâğıdın üstündeki mühür onun elinde değil, yavrum.", then="n07")
N(d, "n06c", AYS, "Kâğıdın karşısında anlatırım. Soramadığım üç yılı o gün soracağım. Sesim yükselmez; incir de yükselmez.", then="n07")
N(d, "n06d", AYS, "Nusret mi? Yorgunsa bir bardak su veririm; ama sormaktan vazgeçmem. Gözlüğünü silen adamın cevabı da silinir, yavrum.", then="n07")
N(d, "n07", AYS, "Hasan’ın gömleği ipte; rüzgâr dokununca incir kokuyor. Hesap günü yanımda ol; gömleği ben getiririm.", then="n08")
N(d, "n08", NAR, "Ayşe reçele bir kaşık daldırıp sana uzatır. ‘Ye,’ der; kaşıktan reçel damlar, kimse silmez.",
  eff=[flag("flag_tanik_ayse"), rel(AYS, 5), advq("q_uyku_aydin", "st_3_done"), cue("incir_tatli")], then=None)

# =====================================================================================================
# q_uyku_istanbul — Nare’nin Odası (Mühürhane · P39)
# =====================================================================================================
quest("q_uyku_istanbul", "uyku_istanbul", "node_istanbul", [
    stage("st_1_oda", "Mühürhane’nin alt katında Nare’nin odasını gör: Zümrüt’ün davetiyle ya da gizlice.", req=r_talk(ZUM, "dlg_q_uyku_istanbul_oda"),
          flags=["flag_nare_gordu"], rep={ZUM: 4}),
], cast=[ZUM])

d = new("dlg_q_uyku_istanbul_oda", "qui_oda", ZUM, "sp_39_zumrutun_cayi", "Nare’nin Odası", "node_istanbul", "n01",
        "Akşam çayı saati: Zümrüt aşağıya her akşam inen taze bardağı gösterir. Oyuncu odayı üç yoldan görür: ortaklık (flag_zumrut_ortak) ya da güven sayesinde Zümrüt’le, "
        "ya da Bedesten anahtarıyla gizlice (kurnazlık). Oda: kireç beyazı, uyuyan on yedi yaşında bir kız, sönmeyen ak damga, soğumuş dünkü çay. "
        "Sonuç: flag_nare_gordu; Zümrüt ‘biz’ dilinde, ‘Ben’ ile başlamaz.", quest="q_uyku_istanbul", mode="ikili")
N(d, "n01", NAR, "Mühürhane’nin akşam saati: kâtipler mum söndürüyor, avluda bir tepsi hazırlanıyor. Üç bardak: ikisi masada, biri tepside.",
  eff=[cue("muhurhane_aksam")], then="n02", scene=("1", "Çay saati"))
N(d, "n02", ZUM, "Hoş geldiniz. Biz çay vaktini bozmayız; her akşam aynı saatte aşağıya bir bardak inecektir. Buyurun, sizin için de var.", then="n03")
N(d, "n03", NAR, "Tepsideki bardaktan buhar yükseliyor. Zümrüt bardağa bakıyor, sana bakmıyor.",
  ch=[C("O bardak kimin için?", "n04", tone="merhamet"),
      C("Nare’yi görmek istiyorum.", "n05", tone="hikmet"),
      C("Anahtarım var; kapıyı kendim açarım.", "n06s", tone="kurnazlik", cond=c_item("item_bedesten_anahtari"),
        lock="[Bedesten anahtarı gerekir]"),
      C("Çay için sağ olun; gidiyorum.", "n07x")])
N(d, "n04", ZUM, "Kızımız için. Adı Nare. Kimse sormadı demiştik; siz sordunuz. Biz bunu not ederiz.", then="n05")
N(d, "n05", ZUM, "Aşağıdaki oda güvenin gösterildiği yerdir; güvenin kendisi değil. Biz kimseyi çağırmayız; çağrılanlar kendi ayaklarıyla gelmiştir.",
  route=[dict(cond=c_flag("flag_zumrut_ortak"), next="n05o"), dict(cond=c_rel(ZUM, 30), next="n05o"), dict(cond=None, next="n05n")])
N(d, "n05o", ZUM, "Ortaklarımıza kapımız açılır. Sessiz yürüyün; kapının eşiğinde ayakkabı çıkarılır. Biz sizinle inelim.", then="n10")
N(d, "n05n", ZUM, "Henüz değil. Güvenin sınandığı yerde çaba gösterilir; siz çabayı gösterdiniz, biz de gördük. Çay soğumadan yeniden gelin.", then="n07x")
N(d, "n07x", NAR, "Zümrüt bardağı tepsiye yerleştirir. Gözlerini bardaktan ayırmadan başını eğer; görüşme biter.", then=None)
N(d, "n06s", NAR, "Gece yarısı arka merdiven. Anahtar kilitte iki kez döner; kapı sessiz açılır. Aşağıdan tahta, kireç ve sıcak çay kokusu yükselir.",
  then="n11", scene=("2", "Gizli giriş"))
N(d, "n10", NAR, "Zümrüt öne geçer; elinde tepsi, adımları duyulmayacak kadar yumuşak. Mühürhane’nin alt katına inersiniz; en sondaki kapının kilidi yağlı.",
  then="n11", scene=("2", "Alt kat"))
N(d, "n11", NAR, "Oda küçük, kireç beyazı; tek pencere iç avluya açılıyor. Yatakta on yedi yaşında bir kız: saçları örülü, avucu açık.", then="n12")
N(d, "n12", NAR, "Avucunda süt rengi bir iz; sönmeden, durgun ışıldıyor. Başucundaki taburede dünkü çay, buz gibi, bir yudum eksilmemiş.",
  eff=[cue("nare_odasi")],
  ch=[C("Sessizce yanına otur; avucuna bakma.", "n13a", tone="merhamet"),
      C("Dünkü bardağı al, yerine sıcağını koy.", "n13b", tone="hikmet"),
      C("Duvardaki notlara bak: tarih, gün sayısı, yatak bedeli.", "n13c", tone="kurnazlik"),
      C("Kapıda nöbet tut; bu odaya kimse girmesin.", "n13d", tone="yigitlik")])
N(d, "n13a", NAR, "Yatağın kenarına ilişirsin, elinle sesi yok edersin. Kızın nefesi düzenli; yüzünde ne acı var ne huzur, yalnız bekleyiş.", then="n14")
N(d, "n13b", NAR, "Bardağı alırsın; soğuk, yapışkan. Sıcağını koyarsın; buhar kızın yüzüne kadar yükselir, sonra dağılır.", then="n14")
N(d, "n13c", NAR, "Duvarda kömürle çizilmiş çizgiler, yan yana beşer beşer; her kümenin altında bir sayı, en altta ‘yatak bedeli: ödendi’.", then="n14")
N(d, "n13d", NAR, "Kapının yanında sırtını duvara verirsin. Koridorda bir kâtibin adımı yaklaşır, durur, geri döner; odada kimse bilmez.", then="n14")
N(d, "n14", NAR, "Kızın yüzü, uyuyan her yüz gibi, birine benziyor: kaşları Zümrüt’ünki. Başucunda kurutulmuş bir yaprak, kitaba ayraç.",
  route=[dict(cond=c_item("item_bedesten_anahtari"), next="n15"), dict(cond=None, next="n15")])
N(d, "n15", NAR, "Kapıda hafif bir ses. Zümrüt eşikte durmuş; elinde yeni tepsi.", then="n16")
N(d, "n16", ZUM, "Biz çayı her akşam bu saatte getiririz. İçilmez, biliyoruz; ama bırakmadığımız gün, ahit bizden bir şey almış olur.", then="n17")
N(d, "n17", ZUM, "Avucundaki iz bir gün bile sönmedi. Hiçbir uyuyanda böyle değildir; biz bunu uyanabileceğine yoruyoruz.",
  ch=[C("Sönmeyen iz, vazgeçmeyen bir söz olabilir.", "n18a", tone="hikmet"),
      C("Onu uyandırmak için ahdi bozmak gerekebilir.", "n18b", tone="yigitlik"),
      C("Bir akşam çayı ben de getireyim.", "n18c", tone="merhamet"),
      C("Bu odayı görmem sizin için bir risk değil mi?", "n18d", tone="kurnazlik")])
N(d, "n18a", ZUM, "Söz… Evet, bir söz yazdık biz. Yalnız yazarken ucunu açık bıraktığımızı geç fark ettik.", then="n19")
N(d, "n18b", ZUM, "Bozmak. Biz bu kelimeyi odanın dışında bırakırız. Burada yalnız sabır konuşur.", then="n19")
N(d, "n18c", ZUM, "Çay vakti akşamdır; saat bizimdir. Yine de bir akşam bırakmanızı kabul ederiz, bu bir istisna olur.", then="n19")
N(d, "n18d", ZUM, "Risk görmeden kimseyi çağırmayız. Gizlice gelen de misafirdir; yalnız kapıyı çalmayı ihmal etmiştir.", then="n19")
N(d, "n19", ZUM, "Burada ses yükselmez. Çıkarken kapıyı yavaş çekin; kız uyumuyor, bekliyor.",
  eff=[flag("flag_nare_gordu"), rel(ZUM, 4), advq("q_uyku_istanbul", "st_2_done"), cue("nare_kapi")], then=None)
