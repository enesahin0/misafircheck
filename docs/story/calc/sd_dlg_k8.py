# -*- coding: utf-8 -*-
"""KISIM 8 · ALTI KEFİL — ana hikâye diyalogları P50–P56.
Her Perde bir Kefil’in oyu (Söz, Emek, Rıza, Sır, Vakit, Kefalet); P56’da ortak Kefil Sofrası ve L9."""
from sd_dlg_lib import *  # noqa: F401,F403

HAG = "npc_hanci_hagop"
MAH = "npc_mahmut"
DEF = "npc_defne"
MUR = "npc_murad"
SUL = "npc_ankara_ahi"
RIF = "npc_rifat"
OME = "npc_boz_omer"

# =====================================================================================================
# PERDE 50 — Han Kanunu (Kefil I: Söz) · ikili · kapı: 20 sıcak Sivas böreği (tüketilir) · oy: eski borç (q_kefalet_sivas) kapalıysa ‘evet’
# =====================================================================================================
d = new("dlg_sp50_han_kanunu", "sp50", HAG, "sp_50_han_kanunu", "Han Kanunu", "node_sultan_hani", "n01",
        "Han ocağı: Üç Gün Kanunu geri geliyor; ‘sofra denemesi’ için 20 sıcak Sivas böreği (tüketilir). "
        "Mahmut ruhsat bayraklarına göre sayım yapar ve Zümrüt’ün Büyük Muhakeme ön bildirimini okur (aynı sola yatık el). "
        "Kapı Taşı’nda Hagop bedelini sayar (sır ≠ kefalet); eski borç kapalıysa ‘Bedelini biliyorum; evet’ (`flag_oy_sivas`), açıksa çekimser. "
        "Kanca: ‘Bir han tek başına ahit olmaz; ama bir han başlatır.’", mode="ikili")

# --- Sahne 1: Han ocağı — Üç Gün Kanunu
N(d, "n01", NAR, "Sultan Hanı’nın kapı pervazında kömürle çekilmiş üç çizgi: silinmiş, yeniden çizilmiş. İçeriden börek ve kekik kokusu geliyor.",
  then="n02", scene=("1", "Han ocağı: Üç Gün Kanunu"))
N(d, "n02", HAG, "Pusulan yeniden yanıyor, sen de dönmüşsün. Çay yeni demlendi, evlat; kapıdaki çizgiler de yeni. Üç Gün Kanunu geri geliyor.", then="n03")
N(d, "n03", HAG, "İlk üç gün soru yok: ad yok, kefil yok, ‘nerelisin’ yok. Karnı doyan adını kendisi söyler. Heyet kapıyı sayar; ben karınları.", then="n04")
N(d, "n04", HAG, "Sor bakalım, evlat. Sen üç günü çoktan doldurdun; sana kanun işlemez.",
  ch=[C("Üç gün neden, Hagop Usta? Camsab’ın masalı mı bu?", "n05a", tone="hikmet", once=True),
      C("Rüstem’in adamları hana uğramış, diyorlar.", "n05b", tone="kurnazlik", once=True),
      C("Zümrüt’e yazılan ‘Hagop mektubu’ sahteydi, ğ’lerin kuyruksuz.", "n05c", tone="hikmet", cond=c_flag("flag_f2_sahte_anladi"), once=True),
      C("Elin yorgun görünüyor. Han ağırlaştı mı?", "n05d", tone="merhamet", once=True),
      C("Sofraya geçelim.", "n06")])
N(d, "n05a", HAG, "Masal yolu gösterir, kural yolu açar. Camsab dönsün, Kor uyansın diye üç gün soru yok. Kor hâlâ uyuyor; kapı hâlâ açık.", then="n04")
N(d, "n05b", HAG, "Kapıya ‘güvence’ levhası asmaya geldiler. Levha meşeymiş; iyi yandı, ocak o akşam tatlı çekti. Çayı da üstünde kaynattım.", then="n04")
N(d, "n05c", HAG, "‘Kefaletim ayakta’ yazmış, avucumu temiz basmış. Ayakta kefalet avucu temiz bırakmaz, evlat. Üstüne ğ’yi de yaylı çizmiş.", then="n04")
N(d, "n05d", HAG, "Çay çevirmekten el yorulmaz. Yoran, çevirdiğin şeyin ne olduğunu söylememek. Bugün söyleyeceğim; sofradan sonra.", then="n04")

# --- Eski borç (q_kefalet_sivas): oyun koşulu açıkça söylenir
N(d, "n06", HAG, "Sofradan önce açık söyleyeyim, evlat: saklamayı bırakıyorum. Heyet’e eski borcum var.",
  route=[dict(cond=c_flag("flag_qk_sivas"), next="n07q"), dict(cond=None, next="n07d")])
N(d, "n07q", HAG, "Borcum kapanmış; defterde adım temiz. Kimin sayesinde olduğunu ikimiz de biliriz. Sağ ol, evlat.", eff=[rel(HAG, 3)], then="n08")
N(d, "n07d", HAG, "Kara Kış’ta hanı açık tuttum. Heyet borç verdi; faizi ‘kefalet’ dedi: kefilsiz her konuğun adı onların defterine yazılır.", then="n07d2")
N(d, "n07d2", HAG, "O borç duruyor. Adlar sorulmazsa han elden gider; oyum da bu yüzden titrer. ‘Evet’ diyebilmem için borç kapanmalı.",
  ch=[C("Borcu kapatmadan oy istemem; kapatıp dönerim.", "n07dx", tone="yigitlik"),
      C("Sofrayı yine de kuralım. (Hagop’un oyu bugün çekimser kalır)", "n08", tone="merhamet")])
N(d, "n07dx", HAG, "Doğru söz. Kapanınca gel; çay bekler, çizgiler silinmez.", eff=[bekle()])

# --- Kapı: 20 sıcak Sivas böreği
N(d, "n08", HAG, "Sofra denemesi için yirmi sıcak Sivas böreği lazım: yirmi konuk, yirmi kâse. Sende var mı, yoksa ocağı mı harlayalım?",
  ch=[C("Yirmi böreği getirdim. (20 sıcak Sivas böreği)", "n09", tone="merhamet", cond=c_item("item_sivas_boregi", 20),
        lock="[20 sıcak Sivas böreği gerekir]"),
      C("Henüz hazır değilim.", "n08x")])
N(d, "n08x", HAG, "Hamur acele sevmez, ocak da. Hazır olunca gel; kapı açık, üç çizgi yerinde.", eff=[bekle()])

# --- Sahne 2: Sofra denemesi ve Mahmut’un sayımı
N(d, "n09", NAR, "Yirmi börek tepsilere dizilir; kenarları altın, buharı tavana çıkar. Kapı açılır, kâseler dolaşır; kimse kimseye ad sormaz.",
  eff=[take("item_sivas_boregi", 20), cue("sofra_denemesi")], then="n10", scene=("2", "Sofra denemesi ve sayım"))
N(d, "n10", NAR, "İki çoban, bir kilimci, bir ebe, yolunu şaşırmış kervancılar. Hatice kâsesini bitirir, bedelini küpe bırakır: tek bir bakır.", then="n11")
N(d, "n11", DEF, "Kekik kaynıyor, kâseler boşalıyor, kimse kimsenin kefilini sormuyor. Bu han şimdi yeryüzünün en hafif yeri.", then="n12")
N(d, "n12", HAG, "Hafif değil, Defne; yük aynı, yalnız sormuyoruz. Soru dördüncü güne kalıyor; çay her gün sıcak.", then="n13")
N(d, "n13", NAR, "Merdivende usulen bir öksürük. Mahmut Efendi koltuğunda kırmızı mumlu bir tomarla iniyor; burnunu çekiyor, kokuyu yine sevmedi.", then="n14")
N(d, "n14", MAH, "Yolcu. Han kalabalık, kefil sütunu boş: yirmi kişi, sıfır kefil. Usulen sayıyorum; yalnızca usulen.",
  route=[dict(cond=c_flag("flag_ruhsat_hagop_kefil"), next="n15h"),
         dict(cond=c_flag("flag_ruhsat_direnis"), next="n15d"),
         dict(cond=c_flag("flag_ruhsat_ode"), next="n15o"),
         dict(cond=None, next="n15o")])
N(d, "n15o", MAH, "Ruhsatınız kayıtlı, yolcu; sizi ilgilendirmez. Ama han sayımı kefil ister; sütunlar doldurulsun, usulen.", then="n16")
N(d, "n15h", MAH, "Kefiliniz Hancı Hagop. Kayıtlı bir kefilin hanında yirmi kefilsiz konuk: avucu bu kadar bedeli taşır mı, usulen soruyorum.", then="n15h2")
N(d, "n15h2", HAG, "Taşır, Mahmut Efendi. Avucum geniş; çaya yetiyorsa böreğe de yeter.", then="n16")
N(d, "n15d", MAH, "Ruhsatı reddetmiştiniz, yolcu; raporunuz duruyor. Bu sayım bir lütuf: yirmi kişi, sıfır kefil, tutanak kendini yazar, usulen.", then="n15d2")
N(d, "n15d2", HAG, "Ruhsatsız han kefilsiz han demek değil, efendi. Kefil sofrada oturuyor; adını sormadığınız için göremiyorsunuz.", then="n16")
N(d, "n16", NAR, "Mahmut kalemini mürekkebe daldırır; sütun bekliyor. Hagop bardağı çevirir, cevabı sana bırakır.",
  ch=[C("Hangi madde ad istiyor, efendi? ‘Aç gitmesin’ diyen madde yok mu?", "n17a", tone="hikmet"),
      C("Sayın; ama sofradan kimse kalkmayacak, Mahmut Efendi.", "n17b", tone="yigitlik"),
      C("Boş sütun da kayıttır. Yazın: ‘han gelenekle ağırladı, soru sorulmadı’.", "n17c", tone="kurnazlik")])
N(d, "n17a", MAH, "Madde… ‘kefil yazılsın’ der, ‘aç gitmesin’ demez. Ama yasaklamaz da, usulen. Bunu not alıyorum.", then="n18")
N(d, "n17b", MAH, "Kimse kaldırılmıyor. Sayarım, yazarım, giderim. Sofraya karışmak usulde yok, yolcu.", then="n18")
N(d, "n17c", MAH, "Gelenek diye yazılabilir: ruhsat değildir ama tutanak kabul eder. ‘Soru sorulmadı.’ Usulen yazıyorum; köşedeki Hanımefendi tanıktır.", then="n18")
N(d, "n18", NAR, "Mahmut tomarın arasından bir kâğıt daha çıkarır: kırmızı mumsuz ama el tanıdık, sola yatık ve ölçülü. Bedesten’deki çay davetinin eli.",
  eff=[cue("zumrut_el")], then="n19")
N(d, "n19", MAH, "Bu sayımın parçası değil; ama okumak yine benim işim. Usulen, aynen okuyorum.", then="n20")
N(d, "n20", MAH, "‘Altı Kapı kefilinin açık ve adlı oyu, Konsey kanunu uyarınca Büyük Muhakeme talebi sayılır.’", then="n21")
N(d, "n21", MAH, "‘Talep eden kefilin adı ve bedeli Başkâtiplik defterine yazılır; gizli oy geçmez. Muhakeme, Bedesten salonunda toplanır.’", then="n22")
N(d, "n22", MAH, "Okudum. ‘Bedel’ sözcüğünü Konsey kâğıdında ilk kez görüyorum. Tehdit mi davet mi, bilmem; okumak işimdi, bilmek değil.", then="n23")
N(d, "n23", HAG, "Davet, efendi. Kapıyı çalıp ‘gel’ diyen davet eder; hangi elle çaldığını sonra konuşuruz. Çayınız soğuyor.", then="n24")
N(d, "n24", MAH, "Çay… usulen reddedilir. Bu kez reddetmiyorum: bir yudum. Tebliğ de burada kalsın; tebliğ edilmiştir.", then="n25")
N(d, "n25", NAR, "Mahmut çayı ayakta, çabucak içer; bardağı bırakırken kimseye bakmaz. Kâğıdı tezgâhta bırakıp çıkar; mum kokusu bir süre kalır.", then="n30")

# --- Sahne 3: Kapı Taşı — Hagop’un oyu
N(d, "n30", NAR, "Mahmut’un adımları merdivende söner. Hagop ocağın yan taşını kaldırır; Defne kekik demetini bırakıp ardınızdan gelir.",
  then="n31", scene=("3", "Kapı Taşı: Hagop’un oyu"))
N(d, "n31", NAR, "Kapı Taşı karanlıkta duruyor: altı çentik, ortada yarım yuva. Hagop avucunu ışığa çevirir; ak iz yaşam çizgisinin üstünde.",
  route=[dict(cond=c_flag("flag_kefalet_sivas"), next="n31a"), dict(cond=None, next="n31b")])
N(d, "n31a", NAR, "Taşın yüzünde SÖZ yazısı hâlâ kor gibi; yuvadaki süt rengi film, avucundaki izle aynı hızda atıyor.", then="n32")
N(d, "n31b", NAR, "Yazı sönük, film durgun. Taş bekliyor: kefilin ağzından çıkmamış söz taşta da yoktur.", then="n32")
N(d, "n32", HAG, "Bedelimi sayayım, evlat; bu kez saklamıyorum. Bir: han. Konsey adımı yazarsa kapıma kırmızı mum dayanır.", then="n33")
N(d, "n33", HAG, "İki: avucum. Ahit bozulursa uyuyan ilk ben olurum. Üç: sessizliğim. Muhakemede üç yıl sakladığımı yüksek sesle söyleyeceğim.", then="n34")
N(d, "n34", HAG, "Gerçeği geciktirdim; bedeli senin payına düştü. Sırla kefaleti karıştırdım: kefil saklamaz, evlat; kefil ‘buradayım’ der.", then="n34b")
N(d, "n34b", NAR, "Defne’nin eli kekik demetinde durur. ‘Sus, korur’ diye büyümüş biri bu cümleyi iki kez duyuyormuş gibi dinler.", then="n35")
N(d, "n35", HAG, "Sor, evlat. Saklayacak şey kalmadı; çay da soğumadı.",
  ch=[C("Altın Kervan’da senin yerin neydi, Hagop Usta?", "n36a", tone="hikmet"),
      C("Geciktirdin ama buradasın. Bu da bir ‘buradayım’.", "n36b", tone="merhamet", eff=[rel(HAG, 3)]),
      C("Borç mu, Kervan mı, taş mı? Seni en çok hangisi sustu?", "n36c", tone="kurnazlik")])
N(d, "n36a", HAG, "Armayı bilirsin: bir sıra deve, hepsi aynı ipte, en önde tek kandil. Kandil Murad’ındı; ipin ucu benim.", then="n36a2")
N(d, "n36a2", HAG, "Doğan yolu tuttu, Ömer sürüyü, Aldo haritayı. İp koptu; ucu elimde kaldı. Ben de kaldım.", then="n36a3")
N(d, "n36a3", HAG, "Kalmak da bir kaçıştır, evlat; yalnız çayı sıcak olur. Han tuttum, ucu bırakmadım diye övündüm. Övünç değil, korkuymuş.", then="n37")
N(d, "n36b", HAG, "Geç gelen ‘buradayım’ soğuk çay gibidir; içilir ama yüzü ekşitir. Yine de içerim. Sağ ol, evlat.", then="n37")
N(d, "n36c", HAG, "Borç, hanı açık tutmanın faturasıydı; utanç, kalmanın. İkisini aynı deftere yazdım; defterin adı ‘fedakârlık’ idi.", then="n37")
N(d, "n37", NAR, "Hagop avucunu yuvaya bastırır. Parmak aralarından süt rengi ışık sızar; Defne soluğunu tutmuştur.",
  route=[dict(cond=c_flag("flag_qk_sivas"), next="n38e"), dict(cond=None, next="n38c")])

# oy: evet
N(d, "n38e", HAG, "Oyumu veriyorum. Bir: rızam var, kimse zorlamadı. İki: bedelimi biliyorum, kimse saklamadı.", then="n38e2")
N(d, "n38e2", HAG, "Üç: bu han ilk üç gün soru sormadan açık kalır; ahit bozulursa bedeli ben öderim. Bedelini biliyorum: evet.",
  eff=[flag("flag_oy_sivas"), cue("oy_sivas")], then="n38e3")
N(d, "n38e3", DEF, "Duydum. Kimse zorlamadı; ben tanığım. Kekik sıkılmaz, hafifçe ezilir; oy da.", then="n38e4")
N(d, "n38e4", NAR, "Taşın yüzündeki SÖZ bir an kapı ışığı gibi parlar. Heybendeki pusulada Hagop’un ışığı bir kat güçlenir; öbür beşi soluk.", then="n39e")
N(d, "n39e", HAG, "Kırmızı mum kapıma gelirse ocak yine yanar. Sen ne dersin, evlat?",
  ch=[C("Mum gelirse ocağın başında ben dururum.", "n39e1", tone="yigitlik", eff=[rel(HAG, 3)]),
      C("Adın deftere yazılacak. Yazılmadan hanını yedeğe al.", "n39e2", tone="kurnazlik"),
      C("Bedelin yalnız senin olmasın; biz de taşırız.", "n39e3", tone="merhamet", eff=[rel(HAG, 3)])])
N(d, "n39e1", HAG, "Dur ama kılıcı kapıda bırak; bu ocak sofrayla korunur, kılıçla değil.", then="n40")
N(d, "n39e2", HAG, "Yedek mi? Çuvalı çatıya, kâseyi mahzene taşıdım bile. Hancı en iyi kaçış yolunu bilir.", then="n40")
N(d, "n39e3", HAG, "‘Taşırız’ sözünü yıllardır duymamıştım. Duymak iyi geliyormuş, evlat.", then="n40")

# oy: çekimser
N(d, "n38c", HAG, "Evet diyemiyorum, evlat. ‘Evet’ dersem hanı Heyet alır; ‘hayır’ dersem seni kaybederim. İkisi de yalan olur.", then="n38c2")
N(d, "n38c2", HAG, "Çekimserim. Muhakeme defterinde adım ‘katılmadı’ diye yazılsın; yazsın. Sofram açık kalır, kanun yerinde. Bedeli bu.", then="n38c3")
N(d, "n38c3", DEF, "Duydum. Çekimser söz de dürüst söz, Hagop. Kekik acıdır ama yalan söylemez.", then="n38c4")
N(d, "n38c4", NAR, "Taş susar; yuvadaki film durgun. Pusulada Hagop’un ışığı ne parlar ne söner: bekliyor.",
  ch=[C("Seni zora koşmam. Han açık kaldıkça yeter.", "n39c1", tone="merhamet", eff=[rel(HAG, 3)]),
      C("Çekimser ‘karşı’ demek değildir. Öyle yazılsın.", "n39c2", tone="hikmet")])
N(d, "n39c1", HAG, "Hana ‘yeter’ diyen az çıkar. Sağ ol, evlat; borç bir gün kapanır, çay hep kalır.", then="n40")
N(d, "n39c2", HAG, "Yazarlar, yazmazlar; ben ‘karşı’ olmadığımı biliyorum. Taş da biliyor. Gerisi deftere kalmış.", then="n40")

# --- kapanış
N(d, "n40", HAG, "Yirmi böreğin hakkı: yüz akçe. Konuk değilsin, ortaksın; ortağın payı sofradan önce ödenir.", eff=[gold(100)], then="n41")
N(d, "n41", HAG, "Bir han tek başına ahit olmaz; ama bir han başlatır. Sıradaki kapı Ankara: Süleyman seni bekliyor. Çay yanında gitsin.",
  eff=[done("sp_50_han_kanunu")])


# =====================================================================================================
# PERDE 51 — Ahi Terazisi (Kefil II: Emek) · tanık · kapı: 6 demir külçe (tüketilir) · oy + icazet: q_kefalet_ankara kapalıysa ‘evet’
# =====================================================================================================
d = new("dlg_sp51_ahi_terazisi", "sp51", SUL, "sp_51_ahi_terazisi", "Ahi Terazisi", "node_ankara", "n01",
        "Lonca meydanı: Kızıl Ölçü tebliği, kefilsizlerin sırası (D04 yansıması). Üç Soru sınavı (q_kefalet_ankara) açıksa Süleyman çekimser kalır. "
        "6 demir külçeden altı ağırlık dökülür; altıncı ağırlığa Kemal’in adı dökülür; Rıfat teraziyi tutar, mühür basmaz. "
        "Boz Ömer sürü adına tanıklık eder (D01 + Yankı görevleri); Süleyman bedelini sayar (‘kuralı esnetmek de bir bedeldir’): `flag_oy_ankara` + `flag_ahi_icazeti`. "
        "Kanca: ‘Eline, beline, diline sahip ol. Şimdi bir de kapına.’", mode="tanik")

# --- Sahne 1: Lonca meydanı — Kızıl Ölçü ve kefilsizlerin sırası
N(d, "n01", NAR, "Ankara lonca meydanı. Bir yanda Kızıl Ölçü’nün mumlu levhası, öbür yanda kapının önünde uzayan sessiz bir sıra: kefilsizler.",
  then="n02", scene=("1", "Lonca meydanı: Kızıl Ölçü ve kefilsizlerin sırası"))
N(d, "n02", RIF, "Birinci madde: lonca ölçüleri Kızıl Ölçü’dür. İkinci madde: eski ölçüyle tartan esnafın ruhsatı iptal edilir.", then="n03")
N(d, "n03", RIF, "Üçüncü madde: lonca kendi ağırlığını dökerse Muhtesib tartar. Bugün tartmaya geldim; ölçü doğruysa susarım.", then="n04")
N(d, "n04", SUL, "Susmak da ölçüdür, Rıfat Bey. Dökülmemiş ağırlığı tartamazsın; önce demir, sonra madde.", then="n05")
N(d, "n05", NAR, "Sıranın başında tanıdık yüzler: Hanife, oğlu Yakup, kucakta bebek Nur.",
  route=[dict(cond=c_flag("flag_kefilsiz_kefil"), next="n05k"),
         dict(cond=c_flag("flag_kefilsiz_ihbar"), next="n05i"),
         dict(cond=c_flag("flag_kefilsiz_siginak"), next="n05s"),
         dict(cond=None, next="n05s")])
N(d, "n05s", NAR, "Ahi kapısı onlara kış boyu ocak verdi; ama kapının içi hâlâ ‘kefilli’ bekliyor. Hanife bunu bilir, başını eğmeden sırada durur.", then="n06")
N(d, "n05k", NAR, "Hanife seni görünce başını eğer: ‘Kefilim.’ Avucundaki ak iz bir an ısınır; sıradaki herkes o avuca bakar.", then="n06")
N(d, "n05i", NAR, "Hanife seni görür, görmemiş gibi yapar. Yurt kaydında üç yatak, üç madde. ‘Bildirdiğin kişiyi unutma,’ demişti; unutmuyorsun.", then="n06")
N(d, "n06", SUL, "Eline, beline, diline sahip ol, derim. Kapı bunları ister; sıradakilerin elinde, belinde, dilinde eksik yok. Eksik olan kefil.",
  ch=[C("Emek, kefilin yerini tutabilir mi, Ahi Baba?", "n06a", tone="hikmet"),
      C("Soğuk bekletmez; önce sırayı içeri alalım.", "n06b", tone="merhamet"),
      C("Kural taştır; taşı oyan el de sizin.", "n06c", tone="yigitlik")])
N(d, "n06a", SUL, "İşte terazinin sorusu, usta. Emek tartılırsa kefil gerekmez; tartılamazsa kefil şart olur. Önce tartıyı dökeceğiz.", then="n07")
N(d, "n06b", SUL, "İçeri alırım; ama içeri almak icazet değil. Ocak verir, çıraklık veremem. Terazi bu boşluğu dolduracak.", then="n07")
N(d, "n06c", SUL, "Taşı oyan el kırk yıl titredi, usta. Bugün oyarsam titremeyi seçiyorum. Sen demiri getir.", then="n07")
N(d, "n07", SUL, "Bir şey daha: oy verilmeden önce kefil tartılır. Ben seni tartarım, sen beni.",
  route=[dict(cond=c_flag("flag_qk_ankara"), next="n07q"), dict(cond=None, next="n07d")])
N(d, "n07q", SUL, "Üç soruyu geçtin: elin, belin, dilin. Tartın tamam; yalnız demir eksik.", then="n08")
N(d, "n07d", SUL, "Üç soru yarım: elin, belin, dilin tartılmadı. Tartılmamış ağırlığa ‘tamam’ denmez; terazi dökülür, oyum dökülmez.",
  ch=[C("Sınavı bitirmeden oy istemem; bitirip dönerim.", "n07dx", tone="yigitlik"),
      C("Terazi yine de dökülsün. (Süleyman’ın oyu bugün çekimser kalır)", "n08", tone="merhamet")])
N(d, "n07dx", SUL, "Doğru söz, usta. Düğümler beklemeyi bilir; kilim de, kuşak da.", eff=[bekle()])

# --- Kapı: 6 demir külçe
N(d, "n08", SUL, "Altı külçe, altı ağırlık; kalıplar ocağın yanında hazır. Sende altı demir külçe var mı, yoksa kalıplar soğuk mu kalsın?",
  ch=[C("Altı külçe getirdim. (6 demir külçe)", "n09", cond=c_item("item_demir_kulce", 6), lock="[6 demir külçe gerekir]"),
      C("Henüz hazır değilim.", "n08x")])
N(d, "n08x", SUL, "Demir ocakta olgunlaşır, usta; acele döken, iki kez döker. Hazır olunca gel; kalıplar yerinde.", eff=[bekle()])

# --- Sahne 2: Ahi Terazisi — döküm
N(d, "n09", NAR, "Altı külçeyi kazana bırakırsın. Ocak gürler; demir önce kızıl, sonra sarı akar. Terazinin direği, eski kefilsiz ilan tahtasından kesilmiş.",
  eff=[take("item_demir_kulce", 6), cue("terazi_dokum")], then="n09b", scene=("2", "Ahi Terazisi: döküm"))
N(d, "n09b", SUL, "Tahta adları sayardı; şimdi ağırlık taşıyacak. Demir bir kez söyler, usta: tek dökümde doğru olur ya da hiç.", then="n10")
N(d, "n10", NAR, "Beş kalıp dolar. Rıfat teraziyi iki parmağıyla tutar; her ağırlık kefeye düştükçe bir madde sayar gibi dudak kıpırdatır.", then="n11")
N(d, "n11", RIF, "Beş ağırlık tam; bir hata yok. Madde diyorum ki: hatasız ağırlık, kimin elinden çıktığını sormaz.", then="n12")
N(d, "n12", SUL, "Altıncı kalıp boş. Ad külde silinir, demirde kalır; bu kış külden başka yere bir ad yazmak istiyorum.",
  ch=[C("Altıncı ağırlığa Kemal’in adını dök, Ahi Baba.", "n12a", tone="merhamet"),
      C("Her tartı ona başlasın: Kemal ağırlığı hep ilk kefeye konsun.", "n12b", tone="hikmet"),
      C("Adı yüksek sesle söyle; demir duysun.", "n12c", tone="yigitlik")])
N(d, "n12a", SUL, "Kemal… Ağzımdan ağır çıkıyordu; demire hafif gidiyor. Dök, usta.", eff=[rel(SUL, 3)], then="n13")
N(d, "n12b", SUL, "İlk ağırlık Kemal’in. Kefilsiz birini tartmadan çeviren, ona hesap verir. Bu bir kanun olur.", eff=[rel(SUL, 3)], then="n13")
N(d, "n12c", SUL, "Kemal. (Sesi kırılır.) Kırk yılda ilk kez yüksek söyledim. Külden duyan olmadı; demir duyar.", then="n13")
N(d, "n13", NAR, "Altıncı kalıp dolar. Demir soğurken yüzünde bir ad belirir: KEMAL. Süleyman bu kış külüne yazmayacak.", then="n14")
N(d, "n14", RIF, "Altı ağırlık, hepsi doğru. Ama mühür Heyet’indir. Kızıl mühür basarsam Ahi Terazisi Kızıl Ölçü’nün şubesi olur; basmazsam…",
  ch=[C("Mühür basma; yalnız tut. Terazi mührünü ağırlığıyla taşır.", "n14a", tone="hikmet"),
      C("Ölçüye bu kadar inanan biri ölçüsüzlükten yara almıştır. Kim soyuldu, Rıfat Bey?", "n14b", tone="merhamet"),
      C("Bir yanda dur, Muhtesib: ya içinde ya dışında.", "n14c", tone="yigitlik")])
N(d, "n14a", RIF, "Tutmak onaylamak değildir; şahitlik de usulde var. Tutarım. Altıncı madde: adalet tanımamaktır; Kemal’i de tanımadan tartarım.", eff=[rel(RIF, 3)], then="n15")
N(d, "n14b", RIF, "…Babam. Ölçüsüz bir tartıyla soyuldu; ben çocuktum. Ölçüyü bu yüzden sayarım.", eff=[rel(RIF, 5)], then="n14b2")
N(d, "n14b2", RIF, "Mühür basmam; teraziyi tutarım. Yanlış tartan olursa, kim olursa olsun, ilk ben bağırırım.", then="n15")
N(d, "n14c", RIF, "Dışında dururum; ölçmek için içeriden bakmak gerekmez. Teraziyi tutarım, mühür basmam. Yedinci madde: tanık taraf değildir.", eff=[rel(RIF, 2)], then="n15")

# --- Sahne 3: Süleyman’ın oyu; Boz Ömer’in tanıklığı
N(d, "n15", NAR, "Terazi meydanın ortasına konur. Sıra kıpırdar. Boz Ömer ateşin yanından ilk kez öne çıkar; gözünü kefeye diker.",
  then="n16", scene=("3", "Süleyman’ın oyu ve sürünün tanıklığı"))
N(d, "n16", OME, "Sürü sayılmaz. Bugün sayılacak mı?",
  route=[dict(cond=c_flag("flag_yanki_kopru"), next="n16ak"),
         dict(cond=c_flag("flag_yanki_anlasma"), next="n16ba"),
         dict(cond=c_flag("flag_yanki_kilic"), next="n16ck"),
         dict(cond=c_flag("flag_gecit_kopru"), next="n16a"),
         dict(cond=c_flag("flag_gecit_anlasma"), next="n16b"),
         dict(cond=c_flag("flag_gecit_kilic"), next="n16c"),
         dict(cond=None, next="n16a")])
N(d, "n16ak", OME, "Köprüyü hatırlarız. Bekçimiz her bahar onu yeniliyor; sürü köprüden yürümeyi öğrendi. Yardımın borç değil.", then="n17")
N(d, "n16a", OME, "Köprüyü hatırlarız. Sürü köprüden geçti, kimse saymadı. Köprü yol açar; kapı kimseyi içeri almadı.", then="n17")
N(d, "n16ba", OME, "Anlaşmayı hatırlarız. Geçitte gümrük alıyoruz: ilk ay kâr, ikinci ay Rüstem’in gözü. Sürü yazılmadan kazandı; yazılırsa kaybeder.", then="n17")
N(d, "n16b", OME, "Anlaşmayı hatırlarız. Bir gece açık, bir gece kapalı; sürü kâğıtsız geçti. Sır, gümrükten ağırdır.", then="n17")
N(d, "n16ck", OME, "Kılıcı hatırlarız. Sürü geri çekildi, intikamını bekliyor; Karakaş’ın avı sertleşti. Yine de bu kapıya geldim.", then="n17")
N(d, "n16c", OME, "Kılıcı hatırlarız. Kanla açılan geçit kanla kapanmaz; sürü unutmaz. Ama bugün buradayım, bu da bir şey.", then="n17")
N(d, "n17", SUL, "Sayılacak, Ömer; kefilsiz diye değil, ağırlığıyla. Bu terazi kimin kefili olduğunu sormaz.", then="n18")
N(d, "n18", OME, "Sürü ağırlıkla yazılmaz. Sürü sayılmaz.", then="n19")
N(d, "n19", SUL, "Sayılmayan donar.", then="n20")
N(d, "n20", OME, "Donan bizdik.", then="n21")
N(d, "n21", NAR, "Ömer bıçağıyla direğe üç çizgi çeker: biri geçen, biri kalan, biri yazılmayan. Süleyman çizgilere elini sürer; meydan susar.",
  eff=[cue("pence_izi")], then="n22")
N(d, "n22", SUL, "Üçüncü çizgi bu terazide yazılacak, Ömer. Yazılmayan, tartılmayan demektir; bundan sonra kimse tartılmadan geri çevrilmeyecek.", then="n23")
N(d, "n23", NAR, "Süleyman avucunu terazinin direğine koyar; sakalını sıvazlar gibi yapıp Kapı Taşı’nın üç düğümünü hatırlar.",
  route=[dict(cond=c_flag("flag_kefalet_ankara"), next="n24"), dict(cond=None, next="n24x")])
N(d, "n24", NAR, "Avucundaki ak iz, kefelerle aynı hızda yanıp sönüyor.",
  route=[dict(cond=c_flag("flag_qk_ankara"), next="n25e"), dict(cond=None, next="n25c")])
N(d, "n24x", NAR, "Avucunda iz yok gibi; yalnız söz var, ağır. Süleyman elini direkten çekmeden bekler.",
  route=[dict(cond=c_flag("flag_qk_ankara"), next="n25e"), dict(cond=None, next="n25c")])

# oy: evet
N(d, "n25e", SUL, "Oyumu veriyorum. Bir: rızam var, kimse zorlamadı. İki: bedelimi biliyorum, kimse saklamadı.", then="n25e1")
N(d, "n25e1", SUL, "Bedelim şu: meclis kuralı esneten Baba’yı azleder. Unvanım gider, kapı kalır.", then="n25e2")
N(d, "n25e2", SUL, "Üç: kefilsizlere geçit verdiğim her yük benim; bugünden sonra kapı da benim. Kuralı esnetmek de bir bedeldir. Evet.",
  eff=[flag("flag_oy_ankara"), cue("oy_ankara")], then="n25e3")
N(d, "n25e3", OME, "Duydum. Sürü şahit.", then="n25e4")
N(d, "n25e4", NAR, "Kefeler bir an aynı hizaya gelir; Ahi Baba’nın avucundaki iz direğe yayılır. Sıra, ilk kez, bir adım ilerler.",
  route=[dict(cond=c_flag("flag_ahi_sinav_gecti"), next="n26i"), dict(cond=None, next="n27")])
N(d, "n26i", SUL, "Sana icazet kuşağı veririm. Üç düğüm hazır: el, bel, dil. Dördüncüsünü sen bağlarsın, usta: kapıya.",
  eff=[flag("flag_ahi_icazeti"), cue("ahi_kusagi")], then="n26i2")
N(d, "n26i2", NAR, "Kuşağı beline sararsın. Dördüncü düğümü bağlarken kefilsizler sırasında kimse konuşmaz; Hanife başını ilk kez kaldırır.", then="n27")

# oy: çekimser
N(d, "n25c", SUL, "Evet diyemiyorum, usta. Tartılmamış ağırlığa ‘tamam’ yazmam. Çekimserim; ama terazi dökülmüş, kapı açık.", then="n25c2")
N(d, "n25c2", SUL, "Çekimser oy da bir tartıdır; yalnız hafif gelir. Bunu bedelim sayarım: tartıyı bitirmeden hüküm vermedim.", then="n25c3")
N(d, "n25c3", OME, "Gördüm. Sürü hafif tartıya bir şey demez; ağırlığı bekler.",
  ch=[C("Terazi dökülmüş olması yeter; oy vaktini bulur.", "n25c4", tone="merhamet", eff=[rel(SUL, 3)]),
      C("Hafif tartı da kayda geçer: ‘kefe boş’ değil, ‘kefe bekliyor’.", "n25c5", tone="hikmet")])
N(d, "n25c4", SUL, "Vakit bulmayı bilir, usta; yeter ki kefe boş kalmasın. Kuşak da bekler, düğüm de.", then="n27")
N(d, "n25c5", SUL, "‘Bekliyor’ yazılırsa razıyım. ‘Karşı’ yazılırsa itiraz ederim. Kural taştır; taşın da yazısı olur.", then="n27")

# --- kapanış
N(d, "n27", SUL, "Ahi kasasından yüz on akçe: elinin hakkı. Hak ödenmeden emek tartılmaz, usta.", eff=[gold(110)], then="n28")
N(d, "n28", SUL, "Eline, beline, diline sahip ol. Şimdi bir de kapına.", eff=[done("sp_51_ahi_terazisi")])


# =====================================================================================
# P52 · RIZA KAYIĞI — Kefil III: Rıza (Samsun tersanesi)
# =====================================================================================
TEM = "npc_karadeniz_temel"; BEK = "npc_hacibekir"; FER = "npc_ferhat"

d = new("dlg_sp52_riza_kayigi", "sp52", TEM, "sp_52_riza_kayigi", "Rıza Kayığı", "node_samsun", "n01",
        "Samsun tersanesi: yedi borç levhasını tayfa kendi eliyle söker (ihtiyar tayfa ‘sökmeme’ hakkını kullanabilir; D06 sonucu levhaların anlamını değiştirir). "
        "Temel Rıza Kayığı’nı tarif eder: ücretsiz geçiş, çünkü ücret alınırsa binen ‘mecbur’ kalır. ‘Fenersiz Gece’ (q_kefalet_samsun) bitmemişse Temel çekimser kalır; "
        "defter Rüstem’e satıldıysa Rıza Kanunu gereği oy her koşulda çekimserdir (ihanet istisnası). 20 çam odunuyla kayık kurulur (ilk çivi: seçimli); "
        "Bekir ‘hayır’ sözcüğünün iki anlamıyla oynar; Temel Kapı Taşı’nda oyunu verir (`flag_oy_samsun`); Ferhat tanıktır, kadırga bayrakları yankılanır. "
        "Kanca: ‘Gecenin fenerini yakalım, uşağum; kadırga bu kez bizi bulsun.’", mode="topluluk")

# --- Sahne 1: Tersane — borç levhalarının sökümü
N(d, "n01", NAR, "Samsun tersanesi, gün ağarırken. Katran, yaş çam, ıslak halat kokusu; kızakta yedi kayık, her kıçta zift karası bir tahta.",
  then="n02", scene=("1", "Tersane: borç kayıklarının sökümü"))
N(d, "n02", NAR, "Tahtalarda Bekir’in mührü, altında numara; en alta silik harflerle ‘günlüğü bir akçe’ kazınmış. Borç kıçtan tutar, ip gibi.", then="n03")
N(d, "n03", TEM, "Hoş geldin, uşağum. Tersane, kayığın da borcun da çürüdüğü yerdir; kayık önce çürür, borç sonra.", then="n04")
N(d, "n04", TEM, "Bunlar borç levhası. Bugün söküyoruz; yalnız bir kuralımız var: levhayı sahibi sökecek. Ben kimsenin kıçına zorla dokunmam.",
  route=[dict(cond=c_flag("flag_bekir_defter_sat"), next="n05s"),
         dict(cond=c_flag("flag_bekir_defter_ahi"), next="n05a"),
         dict(cond=c_flag("flag_bekir_defter_yak"), next="n05y"),
         dict(cond=None, next="n05y")])
N(d, "n05y", NAR, "Defter yandı; levhalar kaldı. Zift karası tahtalar şimdi yalnız tahta, ama kıçlarda hâlâ bir ağırlık gibi duruyor.", then="n06y")
N(d, "n06y", TEM, "Kâğıt gitti, çivi kaldı, ha. Borç da böyledir uşağum: yazısı gider, izi kalır. İzi söküp atmak da bize düştü.", then="n07")
N(d, "n05a", NAR, "Levhaların kenarına mavi boyayla bir çizgi çekilmiş: Ahi’nin ‘ölçüldü’ işareti. Defter Ankara’da; levhalar daha burada.", then="n06a")
N(d, "n06a", TEM, "Defter Ahi’de, levha bizde. Usta ‘ölçüldü’ demiş; sökmek yasak değil. Sayılmış şeyi sökmek kolay, uşağum.", then="n07")
N(d, "n05s", NAR, "Her levhanın altına yeni bir tahta çakılmış: ‘Alacak devredildi — Gülek’. Rüstem’in kâtibi, sen gelmeden kıçları saymış.", then="n06s")
N(d, "n06s", TEM, "Sattın, uşağum. ‘Yüzüne bakmak için zaman lazım’ demiştim; bakıyorum işte. Levha sökülür, borç sökülmez; borç şimdi Gülek’te.", then="n06s2")
N(d, "n06s2", TEM, "Yine de söküyoruz. Kıç çıplak kalsın ki herkes ipin nerede olduğunu görsün. Gözün gördüğüne ‘hayır’ demek kolaylaşır.", then="n07")
N(d, "n07", NAR, "Tayfa kıçlara çıkar; her biri kendi levhasının çivisine kanca takar. Çiviler inler; ilk tahta kuru bir ‘tak’la düşer.", then="n08")
N(d, "n08", NAR, "Altı levha iner. Yedincinin başında ihtiyar bir tayfa kancayı tutuyor ama çekmiyor; başparmağı numaranın üstünde.", then="n09")
N(d, "n09", TEM, "Dayı, kimse sana ‘sök’ demiyor. Levha senin; sökmek de senin, sökmemek de.", then="n10")
N(d, "n10", NAR, "İhtiyar tayfa numarayı yoklar: ‘Babamın imzası bu. Kayığı ondan aldım, borcu da. Sökersem babamı sökerim.’",
  ch=[C("Dursun levha, Dayı. Sökmemek de bir ‘hayır’dır; bu kıyıda hakkı var.", "n10m", tone="merhamet"),
      C("Kancayı birlikte tutalım. İstediğin an bırak; ben bırakmam.", "n10y", tone="yigitlik"),
      C("Numarayı çizerim; levha dursun, kayıt bende kalsın.", "n10k", tone="kurnazlik"),
      C("Levha borcun adı, babanın değil. Babanı levhada değil, omurgada ararsın.", "n10h", tone="hikmet")])
N(d, "n10m", TEM, "Ha, bu doğru: ‘hayır’ın da hakkı var. Babama bu hakkı kimse tanımadı; Dayı’ya tanıyalım, uşağum.", eff=[rel(TEM, 3)], then="n11")
N(d, "n10y", NAR, "Kancayı birlikte çekersiniz. Tahta düşer; ihtiyar tayfa gözünü ovuşturur. ‘Toz,’ der. Kimse tozu sormaz.", eff=[rel(TEM, 2)], then="n11")
N(d, "n10k", TEM, "Çiz bakalım. Yalnız çizdiğin kâğıt kimseyi bağlamasın, uşağum; Bekir de kâğıttan başladı.", then="n11")
N(d, "n10h", NAR, "İhtiyar tayfa uzun susar; kancayı bırakır, levhaya dokunmadan başını sallar: ‘Sonra,’ der. ‘Bir gün.’ Yeter bu.", eff=[rel(TEM, 2)], then="n11")
N(d, "n11", TEM, "Kıçlar kimi çıplak, kimi levhalı; hepsi kendi seçimi. Asıl iş şimdi: borç kayıklarının yerine borçsuz bir kayık. Adı Rıza Kayığı.", then="n12")
N(d, "n12", TEM, "Borç kayığı borcu taşır; bu yolcuyu taşıyacak. Binen adını söylemez, ücret ödemez. Ücret alırsam binen mecbur kalır; mecbur ‘evet’ sayılmaz.", then="n13")
N(d, "n13", TEM, "Soracağın var mı, uşağum? Zift soğumadan sor.",
  ch=[C("Ücret yoksa kayık nasıl yürür?", "n13a", once=True, tone="hikmet"),
      C("Bekir bunu ‘hayır’ diye kendi defterine yazarsa?", "n13b", once=True, tone="kurnazlik"),
      C("Başlayalım.", "n14")])
N(d, "n13a", TEM, "Gidişte yolcu, dönüşte hamsi. Hamsi borç tanımaz, uşağum; kayık da tanımaz. Ücret yok ama kayık aç değil.", then="n13")
N(d, "n13b", TEM, "‘Hayır’ iki kelime, uşağum: biri sadaka, biri ‘olmaz’. Bekir birincisini deftere yazar; ben ikincisini kayığa.", then="n13")
N(d, "n14", TEM, "Rüzgâr Sivas’tan, Ankara’dan haber getirdi; sıra bende. Önce kayık, sonra oy, uşağum. Oy sözle değil, elle verilir.",
  route=[dict(cond=c_flag("flag_bekir_defter_sat"), next="n16s"),
         dict(cond=c_flag("flag_qk_samsun"), next="n16q"),
         dict(cond=None, next="n16d")])
N(d, "n16q", NAR, "Temel’in teknesinin kıçında levha yok; ahşapta açık renkli bir dikdörtgen kalmış. Tekne borçsuz, suya hafif oturuyor.", then="n16q2")
N(d, "n16q2", TEM, "‘Fenersiz Gece’ bitti, tekne nefes alıyor. Oyum bu yüzden rıza olur, ‘mecbur’ karışmaz. Yine de önce kayık, ha.", then="n17")
N(d, "n16d", NAR, "Temel’in teknesinin kıçında levha duruyor; Temel gözünü ondan kaçırıyor. Tayfanın yarısı hâlâ imzalı.", then="n16d2")
N(d, "n16d2", TEM, "Teknem levhalı, uşağum; ‘Fenersiz Gece’ bitmedi. Borçlunun ‘evet’i rıza sayılmaz; Rıza Kanunu böyle der. Oy bekleyebilir.",
  ch=[C("‘Fenersiz Gece’yi bitirmeden oy istemem; bitirip dönerim.", "n16dx", tone="yigitlik"),
      C("Kayığı yine de kuralım. (Temel’in oyu bugün çekimser kalır)", "n17", tone="merhamet")])
N(d, "n16dx", TEM, "Doğru söz, uşağum. Tekne borçtan çıkınca gel; kayık kızakta bekler, kalafat sıcak.", eff=[bekle()])
N(d, "n16s", TEM, "Oyuma gelince, uşağum: tayfamın imzaları Rüstem’in sandığında; ip onun elinde. Zorlanabilen ‘evet’ Mühür’de geçmez.", then="n16s2")
N(d, "n16s2", TEM, "Rıza Kanunu der: zorla alınan söner. Bu muhakemede oyum olmayacak. Kayık ayrı iş; onu yine kurarız.",
  ch=[C("Oy ayrı, rıza ayrı. Kayık yine de sizin; yanındayım.", "n16sm", tone="merhamet", eff=[rel(TEM, 2)]),
      C("Çekimser de bir kayıttır. ‘Neden’ diye sorulacak; cevabı Rüstem verecek.", "n16sk", tone="kurnazlik")])
N(d, "n16sm", TEM, "Yanımda durmak yeter. Mühür yanında duranı saymaz, ben sayarım, uşağum.", then="n17")
N(d, "n16sk", TEM, "Ha! Bir ‘çekimserim’i bile hesaba çevirdin. İyi öğrenci; kötü ustaya benzemesin yeter, uşağum.", then="n17")
N(d, "n17", TEM, "Kayığın gövdesi çamdan: reçine kendi derzini kapatır. Yirmi çam odunu lazım, uşağum; kızak boş, kalafat hazır.",
  ch=[C("Yirmi çam odunu getirdim. (20 çam odunu)", "n18", cond=c_item("item_cam_odunu", 20), lock="[20 çam odunu gerekir]"),
      C("Henüz hazır değilim.", "n17x")])
N(d, "n17x", TEM, "Çam rüzgârı sever, uşağum; acele eden kuru odun toplar. Yirmisi tamam olunca gel; kızak yerinde.", eff=[bekle()])

# --- Sahne 2: Rıza Kayığı’nın inşası
N(d, "n18", NAR, "Yirmi odunu kızağa dizersiniz. Balta, rende, buhar kazanı; ilk tahta ısınınca reçine kokusu bütün tersaneyi sarar.",
  eff=[take("item_cam_odunu", 20), cue("kayik_insa")], then="n19", scene=("2", "Rıza Kayığı’nın inşası"))
N(d, "n19", TEM, "Çam kayın gibi bükülmez ama kendini kapatır: reçine derzi doldurur, kimse ‘kapat’ demeden. Rıza da böyle olmalı, ha.", then="n19b")
N(d, "n19b", NAR, "Kızağın başında Cemil, babasının fenerini yanına koymuş, kıpırdamadan seyrediyor. Fener gündüz de yanıyor.", then="n20")
N(d, "n20", NAR, "Omurga kızağa yatar. Temel çekici bir elden öbürüne geçirip sana bakar: ‘İlk çiviyi kim çakacak, uşağum?’",
  ch=[C("İhtiyar Dayı çaksın; levhası yerinde ama eli omurgada.", "n20m", tone="merhamet"),
      C("Sen çak, Temel. ‘Hayır’ı ilk diyen el ilk çiviyi hak eder.", "n20y", tone="yigitlik"),
      C("Cemil çaksın. Çocuk eline kimse ‘zorladılar’ diyemez.", "n20k", tone="kurnazlik")])
N(d, "n20m", NAR, "Dayı çiviyi alır, durur; Temel bu kez sormaz, gözüyle sorar. İhtiyar başını sallar; çivi tek vuruşta oturur.", then="n21")
N(d, "n20y", TEM, "Ben mi? ‘Hayır’ı bu ağızdan ilk kez duydular, ha. Çivi de ilk kez bu elden çıksın. Ver çekici, uşağum.", then="n21")
N(d, "n20k", TEM, "Kurnazlık bile iyiliğe çalışıyor bu kayıkta, ha. Cemil, gel oğlum; çivi senin, ‘evet’ de senin.", then="n20k2")
N(d, "n20k2", NAR, "Cemil çekici iki eliyle kaldırır. Çivi girer; çocuk fenere dönüp bakar, babasına haber verir gibi.", then="n21")
N(d, "n21", NAR, "Sonra her tayfa bir kaburga oturtur; çiviyi çakmadan önce Temel sorar: ‘İstiyor musun?’ İstemeyen çekilir; kimse bir şey demez.", then="n21b")
N(d, "n21b", TEM, "Soruyorum, uşağum: rıza yalnız imzada olmaz, çivide de olur. İstemeyenin elinde çivi yalpalar; kayık da bunu duyar.", then="n23")
N(d, "n23", NAR, "Öğleden önce bordalar tamam. Reçine kalafata sürülür; kayığın kıçı bembeyaz ahşap: ne numara var, ne mühür.", then="n24")
N(d, "n24", TEM, "Kıç boş kalacak, uşağum. Bekir boş yerden korkar; yazı olmayan yerde kayıt da olmaz. Bana en güzel yer o.", then="n30")

# --- Sahne 3: Temel’in oyu; Bekir defterinin yankısı
N(d, "n30", NAR, "Akşamüstü Rıza Kayığı kızakta ışıldıyor; tayfa kıyıda toplanmış. Gerilerde, ışık almayan bir köşede Ferhat Reis bekliyor.",
  then="n30b", scene=("3", "Temel’in oyu; Bekir defterinin yankısı"))
N(d, "n30b", NAR, "İskelenin ucunda tespih sesi: Hacı Bekir, iki kâtibiyle. Kayığa uzun uzun bakar; bakışı boş kıçta takılır.", then="n31")
N(d, "n31", BEK, "Güzel kayık olmuş, evladım. Hayra el uzatan bu kıyıda ben varım; bu da hayırdan sayılır. Yalnız bir usul meselesi.", then="n32")
N(d, "n32", BEK, "Kayık bir hayır kurumuysa kayda geçsin: binen adını yazsın, ben gerekeni yapayım. Hayır kayıtsız olmaz, evladım.", then="n33")
N(d, "n33", TEM, "Hayır, Ağa.", then="n34")
N(d, "n34", BEK, "Hayırı geri çevirene ‘hayırsız’ derler, evladım. Ben sana demem; yalnız yazarım.", then="n35")
N(d, "n35", TEM, "Aynı kelime, iki mânâ, Ağa. Senin hayrın deftere yazılır; benimki kayığa: ‘Binen adını yazmaz.’ Kıç bu yüzden boş.", then="n36")
N(d, "n36", BEK, "Kefiller oy veriyormuş, evladım. Oy da bir imza; imza da borçtur. Bu kez hangi deftere yazılacaksın?", then="n37")
N(d, "n37", TEM, "Bu imzanın alacaklısı yok, Ağa. Avucumdaki ak iz kimseye borç yazmaz; bedelini ben ödüyorum, kimse bana yazmıyor.", then="n40")
N(d, "n40", NAR, "Pruva halatı rıhtımın ucundaki bağlama taşına dolanmış: Kapı Taşı. Altı çentik, ortada yarım yuva. Temel avucunu ışığa çevirir.",
  route=[dict(cond=c_flag("flag_kefalet_samsun"), next="n41a"), dict(cond=None, next="n41b")])
N(d, "n41a", NAR, "Taşın yüzünde RIZA yazısı kayın damarı gibi dallanmış; yuvadaki süt rengi film, avucundaki izle aynı hızda atıyor.", then="n42")
N(d, "n41b", NAR, "Yazı sönük, film durgun. Taş bekliyor: kefilin ağzından çıkmamış söz taşta da yoktur.", then="n42")
N(d, "n42", TEM, "Bedelimi sayayım, uşağum; bu kez şakasız. Birincisi: teknem. Bekir’in hışmı ilk ona çarpar.", then="n43")
N(d, "n43", TEM, "İkincisi: tayfam. Yarısı bana küsebilir; ‘kefil olma’ diyenin hakkı var. Üçüncüsü: şakam. Muhakemede şakayla kaçamayacağım.", then="n44")
N(d, "n44", NAR, "Temel gülümsemeye çalışır; olmaz. Dümene bakmaz, avucunu yuvaya bastırır. Süt rengi ışık parmak aralarından sızar.",
  route=[dict(cond=c_flag("flag_bekir_defter_sat"), next="n46s"),
         dict(cond=c_flag("flag_qk_samsun"), next="n46e"),
         dict(cond=None, next="n46c")])
# oy: evet
N(d, "n46e", TEM, "Oyumu veriyorum. Bir: rızam var, kimse zorlamadı. İki: bedelimi biliyorum, kimse saklamadı.", then="n46e2")
N(d, "n46e2", TEM, "Üç: bu kayıkta ‘evet’ ile ‘hayır’ aynı iskelede bekler; ikisini de taşırım. Bedelimi biliyorum: evet.",
  eff=[flag("flag_oy_samsun"), cue("oy_samsun")], then="n46e3")
N(d, "n46e3", FER, "Duydum. Fenersiz tayfa da tanıktır. İki fener.", then="n46e4")
N(d, "n46e4", NAR, "Taşın yüzünde RIZA bir an kayın dalı gibi dallanır. Heybendeki pusulada Temel’in ışığı bir kat güçlenir; Bekir’in tespihi tek tane ilerler.", then="n47")
# oy: çekimser (levhalı tekne)
N(d, "n46c", TEM, "Evet diyemiyorum, uşağum. Levhalı teknenin ‘evet’i ‘mecbur’a benzer; böylesi rıza olmaz.", then="n46c2")
N(d, "n46c2", TEM, "Çekimserim. Defterde adım ‘katılmadı’ yazsın; yazsın. Kayık kızakta, taş yerinde. Bedeli bu.", then="n46c3")
N(d, "n46c3", FER, "Duydum. Çekimser de söz. İki fener.", then="n46c4")
N(d, "n46c4", NAR, "Taş susar; yuvadaki film durgun. Pusulada Temel’in ışığı ne parlar ne söner: bekliyor.",
  ch=[C("Seni zora koşmam. Kayık yürüdükçe yeter.", "n46c5", tone="merhamet", eff=[rel(TEM, 3)]),
      C("Çekimser ‘karşı’ demek değildir. Öyle yazılsın.", "n46c6", tone="hikmet")])
N(d, "n46c5", TEM, "Sağ ol, uşağum. Borç bir gün kapanır; kayık hep yürür.", then="n47")
N(d, "n46c6", TEM, "Yazarlar, yazmazlar; ben ‘karşı’ olmadığımı biliyorum. Taş da biliyor, ha. Gerisi deftere kalmış.", then="n47")
# oy: çekimser (defter satıldı — ihanet istisnası)
N(d, "n46s", TEM, "Evet diyemiyorum, uşağum; Rüstem’in sandığında imzalarım var. Zorlanabilen ‘evet’ Mühür’de geçmez: çekimserim.", then="n46s2")
N(d, "n46s2", FER, "Duydum. Sandıkta imza var, kayıkta söz. İki fener.", then="n46s3")
N(d, "n46s3", NAR, "Taş susar; yuvadaki film durgun. Pusulada Temel’in ışığı ne parlar ne söner. Bekir’in tespihi tek tane ilerler.", then="n47")
N(d, "n47", TEM, "Yüz on akçe, uşağum: çamın, emeğin, kızağın hakkı. Fener yağına da pay ayırdım; yağ çamdan çıkar.",
  eff=[gold(110)], then="n48")
# Bekir’in yankısı (D06)
N(d, "n48", NAR, "Bekir tespihi ilerletir; kıyının bakışı üzerinde. Gitmeden birkaç söz bırakır, yalnız Temel’e değil, hepsine.",
  route=[dict(cond=c_flag("flag_bekir_defter_sat"), next="n49s"),
         dict(cond=c_flag("flag_bekir_defter_ahi"), next="n49a"),
         dict(cond=c_flag("flag_bekir_defter_yak"), next="n49y"),
         dict(cond=None, next="n49y")])
N(d, "n49y", BEK, "Defter yanalı günler oldu, evladım. Dün biri kapıma geldi: ‘Ağa, kalan üç akçem.’ Defter yok, o geldi. Bunu hesaba yazamadım.", then="n49y2")
N(d, "n49y2", TEM, "Yazma, Ağa. Yazılmayan hayır da hayırdır; belki ilk gerçek hayır budur.", then="n49y3")
N(d, "n49y3", BEK, "Muhakemede ‘defter nerede’ derlerse ‘yandı’ derim. Kim yalanlayacak, evladım?", then="n49y4")
N(d, "n49y4", TEM, "Cemil’in feneri yanıyor, İsmail uyuyor. Yazılmayan, olmayan demek değildir, Ağa.", then="n50")
N(d, "n49a", BEK, "Defter Ankara’da, Süleyman Usta’da. Hesap kapıdan sorulur; ben kapıya gelirim, evladım. Tespihim yanımda.", then="n49a2")
N(d, "n49a2", BEK, "Bilesin, evladım: ‘evladım’ dediklerimin hepsini kayda çevirmedim. Birkaçını sevdim. Temel’i de.", then="n49a3")
N(d, "n49a3", TEM, "Seviyorsan bırak, Ağa. Sevgi kayıt tutmaz; tutarsa tahsildar olur.", then="n50")
N(d, "n49s", BEK, "Defter Gülek’te, evladım. Rüstem Ağa benden iyi okuyor; tayfanın adları ona daha tatlı geliyor. Ben yalnız dostum artık.", then="n49s2")
N(d, "n49s2", TEM, "‘Yalnız dostum’ diyen, defterin yanına oturandır, Ağa. İki kâtip bir sandıkta; sandık da sigortalı.", then="n49s3")
N(d, "n49s3", NAR, "Bekir cevap vermez; tespih bir tane ilerler, sonra durur. Kâtipleriyle iskeleyi terk eder.", then="n50")
# Ferhat — kadırga yankısı
N(d, "n50", NAR, "Bekir’in kâtipleri iskeleden çekilir; tespih sesi karanlığa karışır. Geride kalan gölge ilerler: Ferhat, elinde söndürülmüş bir fener.",
  route=[dict(cond=c_flag("flag_kadirga_baris"), next="n51b"),
         dict(cond=c_flag("flag_kadirga_dovus"), next="n51d"),
         dict(cond=None, next="n51n")])
N(d, "n51b", FER, "Fener koduyla geldin, el açtın. Fenersiz unutmaz. İki fener.", then="n52")
N(d, "n51d", FER, "Kılıç çektin, geçtin. Fenersiz unutmaz; ama Temel seni kayığa aldı. İki fener.", then="n52")
N(d, "n51n", FER, "Seni sisten tanırım. Fenersiz unutmaz. İki fener.", then="n52")
N(d, "n52", FER, "Kadırga her gece fenersiz yürür. Bir sis gecesi tayfam ‘mecburum’ dedi, çıktı; dönmedi. Üç fener.", then="n52b")
N(d, "n52b", FER, "Bu kayıkta ücret yok. İyi. ‘Mecburum’ diyen binmesin. Bir fener.", then="n53")
N(d, "n53", FER, "Gizli yol kefilsizdir; Rıza Kayığı açık yol. Kadırga yanında yürürse görünmesi gerek. Görünmek tehlikedir. Üç fener.",
  ch=[C("Gizli yol da bir defter: kimin geçtiğini yalnız sen bilirsin. Bir gece açık yürü.", "n53h", tone="hikmet"),
      C("Bu gece yak. Yanında dururum.", "n53y", tone="yigitlik"),
      C("Kadırgada her kürek yerinin bir adı var mı, Ferhat?", "n53m", tone="merhamet")])
N(d, "n53h", FER, "Doğru. Görünmezlik de tekeldir. İki fener.", then="n54")
N(d, "n53y", FER, "Yanımda durmak. İlk kez. Bir fener.", then="n54")
N(d, "n53m", FER, "Her kürek yerinin adı var; bir tanesi hariç. Onu kimseye vermedim. Bir fener.", then="n54")
N(d, "n54", NAR, "Akşam çöker. Rıza Kayığı kızaktan kayar; su, boş kıçı ilk kez yutar. Cemil, babasının fenerinden yakılmış bir fitili pruvaya uzatır.", then="n55")
N(d, "n55", TEM, "Gecenin fenerini yakalım, uşağum; kadırga bu kez bizi bulsun.", eff=[done("sp_52_riza_kayigi")])


# =====================================================================================
# P53 · SIRRIN SOFRASI — Kefil IV: Sır (Gülek Hanı, mağara ağzı)
# =====================================================================================
BEL = "npc_belkis"; SEL = "npc_akdeniz_defne_kuzeni"; ALI = "npc_akdeniz_kaya_kardesi"

d = new("dlg_sp53_sirrin_sofrasi", "sp53", BEL, "sp_53_sirrin_sofrasi", "Sırrın Sofrası", "node_gulek_hani", "n01",
        "Mağara ağzında alçak sofra (boş minder = uyuyanlar). Belkıs ‘sır mı şifa mı’ sorusunu sorar; sır / yalan / rıza ağırlıkları; Selin’in Defne sorusu (‘söyleyemem’ ≠ ‘bilmiyorum’); "
        "ikinci tebliğ (ahitten çekilme + Üç Damga Sigortası; aynı el) ‘Söyleyemem.’ ile yanıtlanır; ‘Yılanın Sözü’ (q_kefalet_mersin) bitmemişse Belkıs çekimser kalır "
        "(muhafız öldürüldüyse ek koşul: kefilsiz bir aileye bir gece kapı). 30 dağ kekiği + 5 ay çiçeğiyle şerbet pişer; Şahmaran izi D07 sonucuna göre belirir. "
        "Belkıs eşik taşında oyunu verir (`flag_oy_mersin`); Ali tanıktır ve dördüncü günün sözünü söyler (oğlu kapı için avucunu bastı); Murad’ın Belkıs’a borcu sofrada ödenecek. "
        "Kanca: ‘Mağara sözünü unutmaz; ama paylaşılan söz unutulmaz.’", mode="topluluk")

# --- Sahne 1: Mağara sofrası — Belkıs’ın tarif sorusu
N(d, "n01", NAR, "Gülek Hanı’nın arkası. Pullu kapının önüne alçak bir sofra kurulmuş: dört minder, bir boş yer, ortada soğuk bir bakır kazan.",
  then="n02", scene=("1", "Mağara sofrası: Belkıs’ın tarif sorusu"))
N(d, "n02", BEL, "Otur. Boş minder uyuyanların; dolu olanlar tanık. Mağara bugün konuşuyor, bu kez ben de.", then="n03")
N(d, "n03", SEL, "Kazan soğuk ama ortalık sıcak, kardeşim. Belkıs yirmi dört yılda ilk kez bir şey vermeye hazırlanıyor; baharat bile heyecanlı.", then="n04")
N(d, "n04", ALI, "Hoş geldin, misafir. Yol atı da bekler, sofra da. Önce Belkıs söylesin; ocağın bedelini sona saklarım.", then="n05")
N(d, "n05", BEL, "Bir tarifim var: uyuyanı aç bırakmayan şerbet. Ay çiçeği, dağ kekiği, bir de ninemden kalan el. Yirmi dört yıldır yalnız benim dilimde.", then="n06")
N(d, "n06", BEL, "Saklarsam uyuyanlar tek tek solar. Verirsem Rüstem’in kâtibi yazar, sigortalar, satar. Sır mı şifa mı: hangisine borçluyum?",
  ch=[C("Sır da şifa da seni değil, uyuyanı bağlar. Tarif kimin malı? Önce onu çöz.", "n06h", tone="hikmet"),
      C("Uyuyan sır beklemez. Ver; Rüstem’i ben karşılarım.", "n06m", tone="merhamet"),
      C("Rüstem’e eksik tarif ver, tamamını uyuyanlara sakla. (Yarım doğru söylersin)", "n06k", tone="kurnazlik"),
      C("Rüstem’in kâtibi kapıya gelirse geri çeviririm. Sen yalnız ver.", "n06y", tone="yigitlik")])
N(d, "n06h", BEL, "‘Kimin malı’… Ninem derdi: emanet taşıyanda durur, sahibi muhtaçtır. Ben taşıyanım; sahibi uyuyanlar. Kimse bunu hatırlatmamıştı.", then="n07")
N(d, "n06m", BEL, "Karşılamak kolay söylenir; Rüstem’in kâğıdı koşar, merhamet yürür. Yine de niyetini tarttım, hafif gelmedi.", eff=[rel(BEL, 2)], then="n07")
N(d, "n06k", BEL, "Parça ayırmak sanatım; eksiği tam diye sunmak yalandır. Eksik olduğunu söyleyerek verirsem sır olur, söylemezsem yalan. Yılan farkı duyar.", then="n07")
N(d, "n06y", BEL, "Kapıyı tutmak senin işin, vermek benim. Vermek, saklamayı bilen için saklamaktan zordur.", then="n07")
N(d, "n07", BEL, "Üç ağırlık var: sırrı çalarsan hırsızlık, zorla alırsan eziyet, rızayla verirsem sofra. Yılan üçünü de ayırır.", then="n08")
N(d, "n08", SEL, "Benim de bir sırrım var, canım. Kuzenim Defne’nin ulakları yıllardır kapımdan geçti: poşet, not, kekik kokusu. Burnum bildi, ağzım sormadı.", then="n09")
N(d, "n09", SEL, "Sen biliyorsun, değil mi? Yüzünde ‘biliyorum’ var. ‘Sormadım’ yükünü artık taşıyamıyorum. Anlat bana.",
  ch=[C("Biliyorum. Söyleyemem; sır onun. Ona sor, o anlatsın.", "n09h", tone="hikmet"),
      C("Sormadığın için değil, korumak istediği için söylemedi.", "n09m", tone="merhamet"),
      C("Bilmiyorum. (Selin’i atlatırsın; Belkıs yalanı duyar)", "n09k", tone="kurnazlik")])
N(d, "n09h", SEL, "‘Söyleyemem’… ‘Bilmiyorum’ deseydin kırılırdım. Güzel söz, kardeşim. Sormak bana düşüyor; burnum yerine ağzımı kullanacağım.", eff=[rel(SEL, 3)], then="n09h2")
N(d, "n09h2", BEL, "Doğru söz. Yılan da duydu.", eff=[rel(BEL, 3)], then="n10")
N(d, "n09m", SEL, "Korumak… Saklamakla çoğu zaman aynı şey; dışarıda kalan için hiç değil. Yine de sağ ol, kardeşim; yarım da olsa su gibi geldi.", eff=[rel(SEL, 2)], then="n10")
N(d, "n09k", SEL, "Bilmiyorsun. Kokun öyle demiyor, kardeşim; ama sormamayı öğrendim, saygı duyarım.", then="n09k2")
N(d, "n09k2", BEL, "‘Bilmiyorum’ yalandır; ‘söyleyemem’ sırdır. Aradaki farkı bilirdin. Bu kez seçmedin.", eff=[rel(BEL, -3)], then="n10")
N(d, "n10", NAR, "Pullu kapıda bir şey çınlar. Gülek Hanı’nın kapıcısı, kırmızı balmumlu bir zarfla sofranın eşiğinde durur; içeri adım atmaz.", then="n11")
N(d, "n11", NAR, "Belkıs zarfı koklar, mührü bir kez çevirir. İçinde altı satır: sola yatık, ölçülü bir el. Aynı el.", then="n12")
N(d, "n12", BEL, "‘Şahmaran ahdinden çekilen kefilin adı ve mağarası Üç Damga Sigortası kapsamına alınır; liste Başkâtiplik sandığında saklanır.’", then="n13")
N(d, "n13", BEL, "Liste. Yirmi dört yıl kimsenin eline geçmedi; şimdi sandık, sigorta, mühür. ‘Koruma’ diyorlar. Sayılan bir gün satılır.",
  ch=[C("Cevabın ‘söyleyemem’ olsun: yalan değil, sır.", "n13h", tone="hikmet"),
      C("Zarfı kapıcının yüzüne fırlat. (Konsey’e meydan okursun)", "n13y", tone="yigitlik"),
      C("Çekilmiş gibi yap, listeyi başka yere sakla. (Yılan yalanı duyar)", "n13k", tone="kurnazlik"),
      C("Listede aileler var. Önce onlara sor.", "n13m", tone="merhamet")])
N(d, "n13h", BEL, "‘Söyleyemem.’ Kısa, doğru, kimseyi yalancı etmeyen cevap. Mağara bunu sever.", then="n14")
N(d, "n13y", BEL, "Fırlatmak gürültüdür; sır sessizdir. Kapıcı kâğıdın kuludur, sahibi değil. Cevabı sessizce yazarım.", then="n14")
N(d, "n13k", BEL, "Çekilmiş gibi yapmak yalan; yalanla korunan sır, sırrın ölüsüdür. Yazmam. Cevabım yine ‘söyleyemem’.", eff=[rel(BEL, -3)], then="n14")
N(d, "n13m", BEL, "Liste benim değil, onlarındır. Her kapıyı tek tek çalacağım; adını verenin adı çıkar, vermeyenin adı mağarada kalır.", eff=[rel(BEL, 3)], then="n14")
N(d, "n14", NAR, "Belkıs zarfın arkasına tek satır yazar: ‘Söyleyemem. — B.’ Kapıcı mührüne bakmadan geri çekilir.",
  route=[dict(cond=c_flag("flag_defter_kopya"), next="n14c"), dict(cond=None, next="n15")])
N(d, "n14c", BEL, "Gülek’te kopyaladığın defter sende: Konsey’in saydıkları sende, sayılmayanlar bende. İkisi birleşirse tablo tamam; benimki rızayla.",
  ch=[C("Önce onların rızası; kopya bekler.", "n14h", tone="hikmet", eff=[rel(BEL, 2)]),
      C("Kopyayı Muhakeme’ye ben taşırım; liste sende kalsın.", "n14y", tone="yigitlik")])
N(d, "n14h", BEL, "Beklemek de taşımaktır. Yılan bunu bilir.", then="n15")
N(d, "n14y", BEL, "Taşırsın. Yalnız dikkat: kopya kimin elindeyse onun tarafı olur; sırrın tarafı yoktur.", then="n15")
N(d, "n15", BEL, "Şerbeti vereceğim. Mağara, ad ve kapı yine saklı kalacak. Şifa paylaşılır, kapı saklanır; ikisi çelişmez.", then="n16")
N(d, "n16", BEL, "Şerbet bir iş, oy ayrı iş. Oyumu söz tartar; sözü yürüyen kefile oy da yürür.",
  route=[dict(cond=c_flag("flag_qk_mersin"), next="n16q"),
         dict(cond=c_flag("flag_sahmaran_oldur"), next="n16do"),
         dict(cond=None, next="n16dd")])
N(d, "n16q", BEL, "Rüstem’in casusuna ‘söyleyemem’ dediğini duydum; yılan da duydu. Söz yürümüş. Oyumu tartmaya hazırım.", then="n17")
N(d, "n16dd", BEL, "‘Yılanın Sözü’ bitmedi: Rüstem’in casusuna ‘söyleyemem’ demeden oy yürümez. Şerbeti yine veririm; oy bekler.",
  ch=[C("Sözü yürütmeden oy istemem; yürütüp dönerim.", "n16dx", tone="yigitlik"),
      C("Uyuyanlar beklemesin; şerbeti pişirelim. (Belkıs’ın oyu bugün çekimser kalır)", "n17", tone="merhamet")])
N(d, "n16do", BEL, "Muhafızı öldürdün; koşulum duruyor: kefilsiz bir aileye bir gece kapını aç. O kapı açılmadan oy tartılmaz; şerbet tartılır.",
  ch=[C("Kapıyı açmadan oy istemem; açıp dönerim.", "n16dx", tone="yigitlik"),
      C("Uyuyanlar beklemesin; şerbeti pişirelim. (Belkıs’ın oyu bugün çekimser kalır)", "n17", tone="merhamet")])
N(d, "n16dx", BEL, "Doğru söz. Söz yürüyünce gel; mağara bekler, ben de. Kazan yerinde.", eff=[bekle()])
N(d, "n17", BEL, "Kazan hazır. Ay çiçeği beş dal, dağ kekiği otuz dal; ikisi de eksiksiz gelmeli.",
  route=[dict(cond=c_item("item_ay_cicegi", 5), next="n17g"), dict(cond=None, next="n17e")])
N(d, "n17g", BEL, "Ay çiçeği tamam. Kekik otuz dal olmalı; ne bir fazla ne bir eksik.",
  ch=[C("Otuz dal dağ kekiği getirdim. (30 dağ kekiği; 5 ay çiçeği)", "n18", cond=c_item("item_dag_kekigi", 30), lock="[30 dağ kekiği gerekir]"),
      C("Henüz hazır değilim.", "n17x")])
N(d, "n17e", BEL, "Ay çiçeği eksik: beş dal gerek; kekik de otuz dal. İkisi tamam olunca gel; kazan yerinde, mağara da.", eff=[bekle()])
N(d, "n17x", BEL, "Kekik sabırsızı sevmez, ay çiçeği hiç sevmez. Otuz dal, beş çiçek; hazır olunca gel.", eff=[bekle()])

# --- Sahne 2: Şerbet pişirme
N(d, "n18", NAR, "Otuz dal kekiği ve beş ay çiçeğini kazanın yanına dizersin. Belkıs ateşi üfler; mağaranın nefesi alevi yatırıp kaldırır.",
  eff=[take("item_dag_kekigi", 30), take("item_ay_cicegi", 5), cue("serbet_kazan")], then="n19", scene=("2", "Şerbet pişirme"))
N(d, "n19", BEL, "Kekik ezilir, kırılmaz: kırarsan acısı çıkar, ezersen kokusu. Sır da böyle taşınır; sıkarsan ısırır, gevşetirsen kaçar.", then="n20")
N(d, "n20", BEL, "Ay çiçeği ışık görmeden doğranır; açığa çıkarsa şifası uçar. Şifa da saklanır, evet, ama yalnız pişene kadar.", then="n21")
N(d, "n21", BEL, "Karıştıran şerbetin ilk tanığıdır. Kim karıştıracak?",
  ch=[C("Ateşi ben tutarım; karıştırmayı sen yap, Belkıs.", "n21y", tone="yigitlik"),
      C("Selin tatsın; burnu yalan kaldırmaz.", "n21k", tone="kurnazlik"),
      C("Ali karıştırsın; çadırındaki uyuyan için.", "n21m", tone="merhamet"),
      C("Tarif dille mi öğrenilir, elle mi? Önce onu söyle.", "n21h", tone="hikmet")])
N(d, "n21y", BEL, "Ateş tutmak da karıştırmaktır. Yılan sabırsız eli sevmez ama sağlam eli sever.", then="n22")
N(d, "n21k", SEL, "Baharat yalan söylemez, ben de: tuz bir tutam fazla, bal bir damla eksik. Düzeltmem, canım; ninenin eli böyle konuşmuş.", then="n22")
N(d, "n21m", ALI, "Çadırdaki için mi? Bildin, misafir. Karıştırırım; elim titrer ama şerbet titrek olmaz, ocak bilir.", eff=[rel(ALI, 3)], then="n22")
N(d, "n21h", BEL, "Elle; dil unutur, el unutmaz. Herkes elle öğrenecek: sırrı anlatarak değil yaptırarak vermek, ahdin en eski usulü.", then="n22")
N(d, "n22", NAR, "Kazanın yüzü önce ay gibi donuk, sonra sedefin içi gibi parlar. Buhar yukarı çıkarken pul pul dizilir: Şahmaran’ın izi.",
  route=[dict(cond=c_flag("flag_sahmaran_panzehir"), next="n22p"),
         dict(cond=c_flag("flag_sahmaran_soz"), next="n22s"),
         dict(cond=c_flag("flag_sahmaran_oldur"), next="n22o"),
         dict(cond=None, next="n22d")])
N(d, "n22p", NAR, "Cebindeki mat yeşil pul ısınır; kazandaki desene kendiliğinden oturur. Mağara seni muhafızın şifacısı diye tanıdı.", then="n23")
N(d, "n22s", NAR, "Pullu kapının ardından uzun, yumuşak bir ıslık yükselir: mağara sözü hatırlıyor, sen de. Söz yürüyor.", then="n23")
N(d, "n22o", NAR, "Desen yarım kalır; pulların bir yanı sönük. Belkıs bakmaz bile ama eli kazanın kenarında uzun kalır.", then="n23")
N(d, "n22d", NAR, "Desen bir an görünür, buharla dağılır. Belkıs ‘geçici’ der; mağara beklemeyi bilir.", then="n23")
N(d, "n23", SEL, "Tadına baktım, kardeşim: tatlı, tuzlu, acı, bir de kendi tadı. Bu şerbette kendi tadı ‘paylaşılmış olmak’. Baharat bunu bilir.", then="n24")
N(d, "n24", BEL, "Tarif artık yalnız benim değil. Kâğıda geçmez; elden ele, ağızdan ağıza gider. Yazılan satılır; yapılan çoğalır.", then="n25")
N(d, "n25", BEL, "Saklamak yalan değildi, paylaşmak da değil. Yalan, paylaştım deyip saklamak ya da sakladım deyip satmaktır. Ben bugün paylaşırım.", then="n30")

# --- Sahne 3: Belkıs’ın oyu; Ali’nin misafirlik hikâyesi
N(d, "n30", NAR, "Akşam çöker. Pullu kapının eşiğinde bir taş: altı çentik, ortada yarım yuva. Belkıs avucunu ışığa çevirir; ak iz yaşam çizgisinin üstünde.",
  route=[dict(cond=c_flag("flag_kefalet_mersin"), next="n31a"), dict(cond=None, next="n31b")],
  scene=("3", "Belkıs’ın oyu; Ali’nin misafirlik hikâyesi"))
N(d, "n31a", NAR, "Taşın yüzünde SIR yazısı pul pul parlıyor; yuvadaki süt rengi film, avucundaki izle aynı hızda atıyor.", then="n32")
N(d, "n31b", NAR, "Yazı sönük, film durgun. Taş bekliyor: kefilin ağzından çıkmamış söz taşta da yoktur.", then="n32")
N(d, "n32", BEL, "Bedelimi sayarım, saklamam. Birincisi: tarif. Rüstem’in kâtibi de yazacak; yazılanın satılacağını bilerek veriyorum.", then="n33")
N(d, "n33", BEL, "İkincisi: mağaranın sessizliği; pullar ilk kez oy gürültüsü duyacak. Üçüncüsü: liste; adı yalnız sahibinin rızasıyla çıkar.", then="n34")
N(d, "n34", NAR, "Belkıs avucunu yuvaya bastırır. Süt rengi ışık parmak aralarından sızar; Ali elini havada gezdirir, Selin soluğunu tutar.",
  route=[dict(cond=c_flag("flag_qk_mersin"), next="n34q"), dict(cond=None, next="n35c")])
N(d, "n34q", NAR, "Taş ağır ağır ısınır; yılan bekler.",
  route=[dict(cond=c_flag("flag_sahmaran_oldur"), next="n35eo"), dict(cond=None, next="n35e")])
N(d, "n35eo", BEL, "Muhafızı öldürdün, kapıyı da açtın. İkisi de mağarada kalır, birbirine yaslı. Tartıldı; oyum verilir.", then="n35e")
N(d, "n35e", BEL, "Oyumu veriyorum. Bir: rızam var, kimse zorlamadı. İki: bedelimi biliyorum, kimse saklamadı.", then="n35e2")
N(d, "n35e2", BEL, "Üç: sır artık benim değil, rızanın; rızayla açılan kapıya ‘kilit’ denmez, ‘eşik’ denir. Muhakeme gelsin.",
  eff=[flag("flag_oy_mersin"), cue("oy_mersin")], then="n35e3")
N(d, "n35e3", ALI, "Duydum. Misafir tanıktır; yılan da. Kimse zorlamadı, ocak şahit.", then="n35e4")
N(d, "n35e4", NAR, "Taşın yüzündeki SIR pul pul parlar; mağaranın derininden uzun bir nefes çıkar. Pusulada Belkıs’ın ışığı, en soluk olan, artık soluk değil.", then="n36")
N(d, "n35c", BEL, "Oyumu veremem. Yılan söz yürümeden oy yürütmez; yarım söz yarım oydur, yarım oy ahdi bozar.", then="n35c2")
N(d, "n35c2", BEL, "Çekimserim. Deftere ‘katılmadı’ yazsınlar. Şerbet verildi, kapı örtülü kaldı; bedeli bu.", then="n35c3")
N(d, "n35c3", ALI, "Duydum. Çekimser de söz, misafir. Ocak ağırlar, hesap sormaz.", then="n35c4")
N(d, "n35c4", NAR, "Taş susar; yuvadaki film durgun. Pusulada Belkıs’ın ışığı ne parlar ne söner: bekliyor.",
  ch=[C("Seni zora koşmam. Şerbet de bir yürek sayılır.", "n35c5", tone="merhamet", eff=[rel(BEL, 3)]),
      C("Çekimser ‘karşı’ demek değildir. Öyle yazılsın.", "n35c6", tone="hikmet")])
N(d, "n35c5", BEL, "Şerbet oy olmaz ama yürek olur. Kabul ettim; yılan yüreği sayar.", then="n36")
N(d, "n35c6", BEL, "Yazarlar, yazmazlar. Ben karşı olmadığımı biliyorum, taş da biliyor. Gerisi deftere kalmış.", then="n36")
N(d, "n36", SEL, "Ben de söz vereyim: tarif tezgâhlarımdan fiyatsız yürür; ilk kâse Defne’ye. Soracağım: ‘ne yapıyorsun’ değil, ‘nasıl yardım edeyim’.", then="n36b")
N(d, "n36b", NAR, "Ali bakırın yanına çömelir; elini yine havada gezdirir, görünmez bir yele okşar gibi.",
  route=[dict(cond=c_flag("flag_tanik_ali"), next="n37a"), dict(cond=None, next="n37b")])
N(d, "n37a", ALI, "Dördüncü günü sana anlatmıştım, misafir. Belkıs’la Selin de duysun; tanık çoğaldıkça yük hafifler. Misafire üç gün sorulmaz.", then="n38")
N(d, "n37b", ALI, "Çadırdaki uyuyanı andın, sormadın. Misafire üç gün sorulmaz; o üç gün kapı onun kefilidir. Bu sofrada söyleyeyim.", then="n38")
N(d, "n38", ALI, "Konsey kefili yazar, kapıyı yazmaz. Kara Kış’tan sonra kâtipler ikinci kez geldi: ‘Kapı açık kalabilir; bir kefil avucunu bassın.’", then="n39")
N(d, "n39", ALI, "Ben ‘basmam’ dedim. Oğlum benden önce davrandı: ‘Baba, kapı açık kalsın.’ Avucunu bastı. Üçüncü gün uyudu.", then="n40")
N(d, "n40", ALI, "Kapıyı açık tuttum; bedelini söylemedim. Söylersem ‘kapı için oğul sattım’ demiş olurum. Sattım mı, misafir? Hâlâ tartıyorum.",
  ch=[C("Kimse ona ‘istiyor musun’ diye sormadı. Yük sana da haksız bindi.", "n40m", tone="merhamet"),
      C("Kapıyı kâğıt değil, o avuç açık tuttu. Bedel onun, borç kâğıdın.", "n40h", tone="hikmet"),
      C("O kâğıdı bastıran eli Muhakeme’de bulacağım.", "n40y", tone="yigitlik"),
      C("Kâğıtta hangi mühür vardı? Muhakeme’de işe yarar.", "n40k", tone="kurnazlik")])
N(d, "n40m", ALI, "Sormadılar… Belkıs’ın sofrasında bu soru var; kâtibin kâğıdında yoktu. Bunu bir kez duymak, yirmi dört kışa değdi.", eff=[rel(ALI, 3)], then="n41")
N(d, "n40h", ALI, "Bedel onun, borç kâğıdın… Bir kez daha söyle, misafir; kulağım alışsın.", eff=[rel(ALI, 2)], then="n41")
N(d, "n40y", ALI, "Bul; ama önce şerbeti götür. Hesap yarın, uyku bugün.", then="n41")
N(d, "n40k", ALI, "Kırmızı; altında ad yoktu. Kokusu bende kaldı: balmumu, mürekkep, soğuk bir el. Muhakeme’de bunu söylerim.", then="n41")
N(d, "n41", ALI, "Şerbetten bir kâse götürürüm. Yirmi dört yıldır yoğurt suyuyla yaşıyor; ilk kez tatlı bir şey tadacak. Kapıda mum yanık kalır.", then="n42")
N(d, "n42", BEL, "Murad bana bir söz borçlu: sırrı yalnız taşıttı, ‘yanında duracağım’ dedi, duramadı. Borç sofrada ödenir; bir minder ona ayrılacak.", then="n43")
N(d, "n43", BEL, "Şerbetin payı yüz on akçe: kazanın, kekiğin, sabrın hakkı. Ortaktan pay alınmaz, ortağa pay verilir; sen bu sofranın ortağısın.",
  eff=[gold(110)], then="n44")
N(d, "n44", BEL, "Mağara sözünü unutmaz; ama paylaşılan söz unutulmaz.", eff=[done("sp_53_sirrin_sofrasi")])


# =====================================================================================
# P54 · VAKTİN FENERİ — Kefil V: Vakit (Aydın, Kıyı Feneri)
# =====================================================================================
ELE = "npc_eleni"; NUS = "npc_nusret"; AYS = "npc_ege_zeytin"

d = new("dlg_sp54_vaktin_feneri", "sp54", ELE, "sp_54_vaktin_feneri", "Vaktin Feneri", "node_aydin", "n01",
        "Fener kulesinin dibinde 6 tunç külçeyle kafes dökümü; Eleni’nin ‘tek başına’ yalanı çatlar. ‘Fener Yağı’ (q_kefalet_aydin) bitmemişse Eleni’nin oyu çekimser kalır. "
        "Gece Nusret ile Ayşe fenere çıkar; oyuncu tek söz söyler (tanık sahnesi) ve Nusret Büyük Defter’i açar: 187 Kostas (‘hayırsever’ = Eleni; aynı sütunda 61 ‘hayırsever’ daha), "
        "212 Hasan (bakım şişesine örtülü bedel), 114 Hümeyra (ödeyen ‘Gölge’), 129 Rabia (Nusret’in yarası), kenar notu ‘komşu payı’ (uyanış riski). "
        "Eleni bedeli birlikte ödemeyi kabul eder (‘Kostas’ın tayfaları’); oyunu verir (`flag_oy_aydin`); Nusret ilk kez kendi adıyla tanık imzalar. "
        "Kanca: ‘Hastalarımız huzurda diye düşünmek kolaydı.’", mode="tanik")

# --- Sahne 1: Fenerin donanımı
N(d, "n01", NAR, "Aydın rıhtımı. Fener kulesinin dibinde küçük bir döküm ocağı: altı kalıp, bir kova su, tebeşirle çizilmiş bir kafes planı.",
  eff=[cue("aydin_rihtim")], then="n02", scene=("1", "Fenerin donanımı: 6 tunç külçe"))
N(d, "n02", ELE, "Geldin. Şu sahanlığa güverte diyorum; güvertede yalan söylenmez, çıkarken ayakkabını sil.", then="n03")
N(d, "n03", ELE, "Fener yanıyor ama kafesi ince. Rüzgâr tuz taşır, tuz tunçtan başka her şeyi yer. Altı külçe lazım.",
  route=[dict(cond=c_rel(ELE, 60), next="n03a"), dict(cond=None, next="n03b")])
N(d, "n03a", ELE, "Bu kafes sensiz dökülmez, tayfa. Kimseye borcum yok, derdim; kafese bakınca o söz de çatlıyor.", then="n05")
N(d, "n03b", ELE, "Bu kafes sensiz dökülmez, yabancı. Kimseye borcum yok, derdim; kafese bakınca o söz de çatlıyor.", then="n05")
N(d, "n05", NAR, "Eleni eldivenini çıkarır. Dümen kabzasının bastığı yerde, yaşam çizgisini kesen soluk beyaz bir iz var: Kefil’in avucu.", then="n06")
N(d, "n06", ELE, "Dökümden önce oyum için bir hesap: fenerin üç gecesi. Sayalım.",
  route=[dict(cond=c_flag("flag_qk_aydin"), next="n06q"), dict(cond=None, next="n06d")])
N(d, "n06q", ELE, "Üç gece yandı: yağı sen getirdin, fitili sen ayarladın, nöbeti yarı yarıya tuttuk. İlk kez sabaha kadar uyudum.", then="n10")
N(d, "n06d", ELE, "Üç gece tamam değil: yağ var, fitil var, nöbet hâlâ tek kişilik. Fener üç gün yanık kalmadan oyum tartılmaz.",
  ch=[C("Fener üç gün yanmadan oy istemem; yağla fitili getirip dönerim.", "n06dx", tone="yigitlik"),
      C("Fener beklemesin; dökelim. (Eleni’nin oyu bugün çekimser kalır)", "n10", tone="merhamet")])
N(d, "n06dx", ELE, "Doğru söz. Yağ iskelede, fitil sandıkta; nöbet tek olmasın. Ocak yerinde, ben de.", eff=[bekle()])
N(d, "n10", ELE, "Altı külçe tunç. Kalıplar hazır; külçe ocağa girince geri dönüş yok.",
  ch=[C("Altı külçe tunçla geldim. (6 tunç külçe)", "n11", cond=c_item("item_tunc_kulce", 6), lock="[6 tunç külçe gerekir]"),
      C("Henüz hazır değilim.", "n10x")])
N(d, "n10x", ELE, "Tunç sabırsızı beklemez; ocak da. Külçeler tamam olunca gel.", eff=[bekle()])
N(d, "n11", NAR, "Altı külçeyi ocağa bırakırsın. Eleni körüğe asılır; kızıl bir nehir kalıplara akar, kıyıdaki martılar susar.",
  eff=[take("item_tunc_kulce", 6), cue("tunc_dokum")], then="n12")
N(d, "n12", ELE, "Tunç ısınırken konuşulur, soğurken susulur. Biri ‘neden tek başına’ diye sorsaydı, ‘kimseye yük olmak istemem’ derdim.", then="n13")
N(d, "n13", ELE, "Yanlış cevapmış. Yük olmaktan değil, yük vermekten korkuyormuşum: verirsem borç doğar sanıyordum.",
  route=[dict(cond=c_flag("flag_matteo_itiraf"), next="n13a"), dict(cond=None, next="n13b")])
N(d, "n13a", ELE, "Matteo kendi yükünü kendi ağzıyla söyledi. Ben kendiminkini saklıyorum. Güvertede ayıp bende.", then="n14")
N(d, "n13b", ELE, "Matteo yükünü isteyerek söylemedi; ben de söylemedim. Aynı halatın iki ucuyuz, ikimiz de çözülmekten korkuyoruz.", then="n14")
N(d, "n14", ELE, "Kalıplar dolana dek vakit var. Sor; ama kısa sor, tunç beklemez.",
  ch=[C("Kostas nasıl biriydi?", "n20k", tone="merhamet", once=True),
      C("Neden tunç? Demir daha ucuz.", "n20t", tone="hikmet", once=True),
      C("Nusret bu gece neden gelecek?", "n20n", tone="kurnazlik", once=True),
      C("Gelmezse onu ben götürüp getiririm.", "n20y", tone="yigitlik", once=True),
      C("Kalıplar doldu; devam edelim.", "n21")])
N(d, "n20k", ELE, "Kostas yelkeni toplar, ben dümeni tutardım. Gece nöbetinde hep aynı türküyü mırıldanırdı; sözünü bilmem. Hâlâ kulağımda.", then="n14")
N(d, "n20t", ELE, "Demir pas tutar; tunç tuzla yaşlanır ama kırılmaz. Kefil gibi: eskir, taşır, yük aldıkça sesi güzelleşir.", then="n14")
N(d, "n20n", ELE, "Kefil adını yazan el, yatak adını da yazar. Nusret iki satırı aynı mürekkeple yazdığını bu gece görecek.", then="n14")
N(d, "n20y", ELE, "Getirmene gerek yok. Dik merdiveni kendi ayağıyla çıkan, kendi sözünü de çıkarır.", then="n14")
N(d, "n21", NAR, "Kalıplar soğuyunca tunç kafesi kuleye vidalarsın. Fener ilk kez kendi gövdesine yaslanır gibi parlar; ışık rıhtımı tarar.", then="n30")

# --- Sahne 2: Nusret’le gece görüşmesi (tanık sahnesi: oyuncu tek söz söyler)
N(d, "n30", NAR, "Gece. Merdivenden ağır nefes ve kâğıt hışırtısı: Nusret defterini göğsüne bastırmış çıkıyor; arkasında incir sepetiyle Ayşe.",
  then="n31", scene=("2", "Nusret’le gece görüşmesi: kayıtları aç ya da kapat"))
N(d, "n31", NUS, "Hukuken fener tebliği için geldim, Kaptan: kefil adı yerinde mi? Merdivenin bu kadar dik olduğunu kimse söylemedi.", then="n32")
N(d, "n32", ELE, "Güverteye hoş geldin, Efendi. Burada yalan söylenmez; soluk alamayan zaten söyleyemez.", then="n33")
N(d, "n33", AYS, "Efendi’nin fenere çıktığını gördüm, yavrum; peşinden geldim. İncir getirdim: sofrasız konuşma yarım kalır.", then="n34")
N(d, "n34", ELE, "Efendi, Koğuş’ta rakam okudun, ad okumadın. Yüz seksen yedi: adıyla, sesli oku; kulağım duysun.",
  route=[dict(cond=c_flag("flag_kogus_goruldu"), next="n34a"), dict(cond=None, next="n34b")])
N(d, "n34a", NUS, "Koğuşu gördünüz, efendim; hukuken sorulacak bir şey kalmadı sanırdım.", then="n35")
N(d, "n34b", NUS, "Koğuşu görmediyseniz anlatmam gerekir, efendim; hukuken görmeyen soramaz.", then="n35")
N(d, "n35", NUS, "Hukuken kayıt ailesine açıktır, Kaptan; siz Kostas’ın ailesi değilsiniz. Defter Başkâtip’in; ben yalnız uygularım.", then="n36")
N(d, "n36", ELE, "Kaç vakit daha ‘hukuken’ diyeceksin, Efendi? Kostas’la aynı yelkenin altında on yıl yattım; vicdanen tek ailesiyim.", then="n37")
N(d, "n37", NAR, "Nusret gözlüğünü çıkarıp siler; camı değil zamanı siler. Ayşe ona bir incir uzatır; almaz.", then="n38")
N(d, "n38", NUS, "Huzur bir hizmettir, Kaptan. Sayfalar açılırsa huzur bozulur. Eksik söylemek yalan değildir.", then="n39")
N(d, "n39", NAR, "Ayşe incirleri tek tek sayıyor; sesi hiç yükselmiyor.", then="n39b")
N(d, "n39b", AYS, "Üç yıl baktım, Efendi; bakmanın bedelini de ödediğimi bilmiyordum. Bir incir ye; sonra konuşuruz.", then="n39c")
N(d, "n39c", NUS, "Anma gecesinden beri kulağımda bir cümle var, efendim.",
  route=[dict(cond=c_flag("flag_yedi_uyur_cevap"), next="n39d"), dict(cond=None, next="n39e")])
N(d, "n39d", NUS, "Kürsüye verdiğiniz cevap: ‘aç doyana dek’ ile ‘doydu’ aynı cümlede olamaz. Hukuken haklıydınız; kimseye söylemedim.", then="n40")
N(d, "n39e", NUS, "Meddahın ‘kendi rızalarıyla’ masalı: o satırı defterde bulamadım. Bulamayınca da susamadım, efendim.", then="n40")
N(d, "n40", NAR, "Herkes sana bakıyor. Nusret’in elini deftere götürecek tek bir söz söyleyebilirsin.",
  ch=[C("Yüz yirmi dokuzun bir adı vardı. Onun için aç.", "n41m", tone="merhamet"),
      C("Eksik söylemek de yalandır, Efendi. Tamamlamak sana kalıyor.", "n41h", tone="hikmet"),
      C("Okumazsan Muhakeme’de başkası okur; senin sesin olmadan.", "n41y", tone="yigitlik"),
      C("‘Açmak’ değil ‘okumak’. Aradaki hukuki farkı sen bilirsin.", "n41k", tone="kurnazlik")])
N(d, "n41m", NUS, "Adı vardı… evet. Onu sona sakladım; sırası gelince söylerim. Hukuken değil, vicdanen açıyorum.", eff=[rel(NUS, 4)], then="n42")
N(d, "n41h", NUS, "‘Her şeyi söylemedim’ demek kolay; ‘yalan söyledim’ demek zor. Aradaki sayfayı okuyacağım, efendim.",
  eff=[rel(NUS, 3), trait("hikmet", 2)], then="n42")
N(d, "n41y", NUS, "Başkası okursa daha çok acır, biliyorum. Okuyacağım; zorla değil, kaçamadığım için.", eff=[rel(NUS, -2), trait("yigitlik", 2)], then="n42")
N(d, "n41k", NUS, "‘Okumak’… Hukuken kulak da bir tanıktır. Başkâtip’e ‘okundu’ yazarım, ‘açıldı’ yazmam. Yalan değil; yalnızca her şey değil.",
  eff=[trait("kurnazlik", 2)], then="n42")
N(d, "n42", NAR, "Nusret defteri açar. Sayfalar hışırdar; rakamlar ilk kez ses alır. Fener ışığı sütunları tarar: YATAK, KEFİL, AHİT, BEDEL.",
  eff=[flag("flag_nusret_kayit_acti"), cue("kayit_acildi")], then="n43")
N(d, "n43", NUS, "Yüz seksen yedi: Kostas, tayfa. Kefil: kendisi. Ahit: Kaptan Eleni’nin vadesi. Bedel: ‘hayırsever’, her ay.", then="n44")
N(d, "n44", ELE, "Biliyordum, Efendi. Bunu bana okumana gerek yoktu; her ayın birinde o parayı ben saydım.", then="n45")
N(d, "n45", NUS, "Okumam gerekiyordu, Kaptan: ‘hayırsever’ aynı sütunda altmış bir satır daha. Altmış bir ödeyen, altmış bir sır.", then="n46")
N(d, "n46", NUS, "Hepsi sizin gibi: adı yazılmasın, yük paylaşılmasın. Gönül borcu faizsizdir, hukuken; ama yalnızdır.", then="n47")
N(d, "n47", ELE, "Altmış bir fener, aynı denizde, her biri kendi karanlığında… Kendimi tek sandım. Tek değilmişim; yalnızmışım.", then="n48")
N(d, "n48", NAR, "Eleni korkuluğa yaslanır. Fener ışığı yüzünü tarar; saklayacak bir şeyi kalmamış bir yüz.", then="n49")
N(d, "n49", ELE, "Bedeli birlikte öderiz: bu ay ben, gelecek ay sen, sonraki ay Ayşe. Ad ‘hayırsever’ olmasın; ‘Kostas’ın tayfaları’ olsun.", then="n50")
N(d, "n50", NAR, "Nusret kalemi mürekkebe batırır; ‘hayırsever’i çizer, yanına kendi eliyle yazar: Kostas’ın tayfaları. Başkâtip’in izni yok.", then="n51")
N(d, "n51", AYS, "İki yüz on iki, Efendi. Hasan’ınkini de oku.", then="n52")
N(d, "n52", NUS, "İki yüz on iki: Hasan, Aydın. Bedel ‘bakım şişesi’ ücretine örtülü, ilk günden beri. Şişenin yarısı yataktı, hanımefendi.", then="n53")
N(d, "n53", AYS, "Üç yıl şişe taşıdım; içinde Hasan’ın yatağı varmış. Yatağın parasını da kendi elimle ödemişim, yavrum.",
  route=[dict(cond=c_flag("flag_tanik_ayse"), next="n53a"), dict(cond=None, next="n53c")])
N(d, "n53a", AYS, "Muhakeme günü bunu ben anlatacağım. Üç yıl sormadım; o gün sorarım.", then="n53c")
N(d, "n53c", AYS, "Hasan’ınkini de aynı listeye yaz, Efendi: ‘bakım şişesi’ değil, ‘Hasan’ın tayfaları’.", then="n54")
N(d, "n54", NUS, "Yüz on dört: Hümeyra, yedi yıl. Makbuzdaki imza ‘Gölge’; bu ay da ödenmiş. İmzanın sahibini Başkâtip’e yazmadım; yazmayacağım.", then="n55")
N(d, "n55", NAR, "Kerem’in takma adı, ilk kez kimsenin ağzında suçlama olmadan söylenir. Yedi yıldır kız kardeşinin yatağı onun cebinden ödeniyor.", then="n56")
N(d, "n56", NUS, "Kenarda Başkâtip’in tek satırlık bir notu daha var: ‘Ahit bitmeden uyanan kefilin bedeli komşu yatağa geçer.’", then="n57")
N(d, "n57", ELE, "Bir kefili uyandırırsak yanındaki daha derin uyur. Kimin ahdi yanar sorusunun cevabı: komşunun.", then="n58")
N(d, "n58", AYS, "Yani tek tek değil, hep birlikte uyandırılır. Bedeli herkes taşırsa komşu ezilmez, yavrum.", then="n59")
N(d, "n59", NUS, "Yüz yirmi dokuz: Rabia. Samsun’dan bir dikişçi; kefilinin vadesi geçti, ben ‘hasta’ yazdım. Usulüne uygun. Usul, adını unutturmadı.", then="n60")
N(d, "n60", NAR, "Nusret gözlüğünü çıkarır ve bu kez silmez. Gözlüksüz yüzü, deftere hiç bakmamış bir adamınki gibi çıplak.", then="n70")

# --- Sahne 3: Eleni’nin oyu
N(d, "n70", NAR, "Gece yarısı. Nusret merdivenin başında bekler: oyun tanığı o olacak. Ayşe fener ışığında incir sepetini kucaklamış oturur.",
  then="n71", scene=("3", "Eleni’nin oyu: ‘Vaktimi veriyorum; sen de ver’"))
N(d, "n71", ELE, "Bedelimi sayarım, saklamam. Birincisi: gururum. ‘Kimseye borcum yok’ demek bitti; yüksek sesle söylüyorum.", then="n72")
N(d, "n72", ELE, "İkincisi: gemim; Kostas’ın bedelinde artık ortağım var. Üçüncüsü: fener; nöbet çizelgesi herkese açık.", then="n72b")
N(d, "n72b", ELE, "Halkada ‘Süresi yazılmayan söz, vakti yutar’ yazıyordu. Süresini yazdım: Muhakeme gününe dek; ucunu ben bağlarım.", then="n73")
N(d, "n73", NAR, "Kulenin tabanında kum saati biçimli bir yuva. Eleni avucunu bastırır; ak iz, kum gibi yukarıdan aşağı yavaşça akar.",
  route=[dict(cond=c_flag("flag_kefalet_aydin"), next="n74a"), dict(cond=None, next="n74b")])
N(d, "n74a", NAR, "Taşın yüzünde VAKİT yazısı parlıyor; cebindeki kum saati biçimli Parça, avucundaki izle aynı hızda atıyor.", then="n75")
N(d, "n74b", NAR, "Yazı sönük, kum durgun. Taş bekliyor: kefilin ağzından çıkmamış söz taşta da yoktur.", then="n75")
N(d, "n75", NAR, "Nusret kalemini hazırlar. Hukuken tanık imzası, oyun altına atılacak.",
  route=[dict(cond=c_flag("flag_qk_aydin"), next="n75e"), dict(cond=None, next="n75c")])
N(d, "n75e", ELE, "Oyumu veriyorum. Bir: rızam var, kimse zorlamadı. İki: bedelimi biliyorum, kimse saklamadı.", then="n75e2")
N(d, "n75e2", ELE, "Üç: vaktimi veriyorum; sen de ver. Bedeli paylaşan fener tek başına yanmaz. Muhakeme günü ben de varım.",
  eff=[flag("flag_oy_aydin"), cue("oy_aydin")], then="n75e3")
N(d, "n75e3", NUS, "Tanık: Nusret. ‘Başkâtip onayladı’ yazmıyorum; kendi adımı yazıyorum, ilk kez. Hukuken tanık ben, vicdanen de.", then="n75e4")
N(d, "n75e4", NAR, "Taşın yüzündeki VAKİT parlar; kum saatinin üst yarısı boşalır, alt yarısı dolar. Pusulada Eleni’nin ışığı sabitlenir.", then="n80")
N(d, "n75c", ELE, "Oyumu bugün veremem. Fenerin üç gecesi yarım; vaktin yarısı bende, yarısı sende. Yarım vakit yarım oy eder.", then="n75c2")
N(d, "n75c2", NUS, "Hukuken çekimser tamdır, Kaptan: ‘katılmadı’ yazılır. Eksik değil; yalnızca henüz.", then="n75c3")
N(d, "n75c3", NAR, "Taş susar; kum saati durgun. Pusulada Eleni’nin ışığı ne yanar ne söner: bekliyor.",
  ch=[C("Seni zora koşmam. Fener bir yürek sayılır.", "n75c4", tone="merhamet", eff=[rel(ELE, 3)]),
      C("Çekimser ‘hayır’ demek değildir. Öyle yazılsın.", "n75c5", tone="hikmet")])
N(d, "n75c4", ELE, "Yürek oy sayılmaz, yabancı; ama gemiye alınır. Fener yanık kalacak; oy, fener yanınca.", then="n80")
N(d, "n75c5", ELE, "Yazarlar, yazmazlar. Ben ‘hayır’ demediğimi biliyorum; deniz de biliyor.", then="n80")
N(d, "n80", ELE, "Sen de ver, dedim. Vakit paylaşınca çoğalır. Sen neyle vereceksin?",
  ch=[C("Kostas’ın bedelinden bu ayın yarısı bende. Adımı yaz.", "n81m", tone="merhamet", eff=[rel(ELE, 3)]),
      C("Nöbet çizelgesi yazılsın: herkesin adı olsun, yalnız kalan çıkmasın.", "n81h", tone="hikmet", eff=[trait("hikmet", 2)]),
      C("İlk nöbeti ben tutarım. Sen sabaha kadar uyu.", "n81y", tone="yigitlik", eff=[rel(ELE, 2)]),
      C("Fener primini Nusret ödesin: kefil adını yazan el, yağını da yazsın.", "n81k", tone="kurnazlik")])
N(d, "n81m", ELE, "Yazılsın: Kostas’ın tayfaları, bir de adın. Güverte bunu unutmaz.", then="n84")
N(d, "n81h", ELE, "Çizelge yazılırsa fener unutulmaz; fener unutulmazsa kimse karanlıkta tek başına çapa atmaz.", then="n84")
N(d, "n81y", ELE, "Sabaha kadar uyumak… Üç gecedir hayal ediyorum. Kabul; ama güverteden kımıldamam.", then="n84")
N(d, "n81k", NUS, "Hukuken itiraz edemiyorum. Fener primini ben karşılarım; ‘hayırsever’ yazarım, ama bu kez adımla.", then="n84")
N(d, "n84", NAR, "Eleni bir süre denize bakar; söyleyeceği şey gemiden ağırmış gibi.",
  route=[dict(cond=c_rel(ELE, 90), next="n84h"), dict(cond=None, next="n85")])
N(d, "n84h", ELE, "Sağ ol demeyi bilmem, tayfa. Pruvaya adını yazdım; gelgit silmez.", then="n85")
N(d, "n85", ELE, "Kafesin payı: yüz on akçe. Güvertede iş yapan, güverteden pay alır.", eff=[gold(110)], then="n86")
N(d, "n86", NAR, "Ayşe sepetini açar; herkese birer incir, Nusret’e de. Bu kez Nusret alır ve yer.", then="n87")
N(d, "n87", NUS, "Hastalarımız huzurda diye düşünmek kolaydı, efendim. Bu geceden sonra kolay düşünmeyeceğim.", eff=[done("sp_54_vaktin_feneri")])


# =====================================================================================
# P55 · KEFALET BEDESTENİ — Kefil VI: Kefalet (Kapalıçarşı Bedesten, Emine’nin tezgâhı)
# =====================================================================================
EMI = "npc_marmara_emine"; NUR = "npc_nuri"; KIR = "npc_marmara_hagop_kuzeni"

d = new("dlg_sp55_kefalet_bedesteni", "sp55", EMI, "sp_55_kefalet_bedesteni", "Kefalet Bedesteni", "node_istanbul", "n01",
        "Emine’nin tezgâh direğinde Konsey himayesini simgeleyen kırmızı iplik; oy vermek onu kendi elleriyle çözmek demektir. ‘Çözgü ve Atkı’ (q_kefalet_istanbul) bitmemişse Emine’nin oyu çekimser kalır. "
        "6 büyük heybe sökülür; Altı Ahit Kilimi: altı motif (Söz, Emek, Rıza, Sır, Vakit, Kefalet); çözgünün yarısı kefilsiz ailelerin adı (sırrı açılır; her aileye sorulmuş: iki ‘hayır’ boş yer); "
        "altıncı motif oyuncunun avucuyla (D08 ak iz yankısı); Alkarısı’nın adı çözgüde kapalı bir düğümdür (rızasız ad söylenmez; P61’e açık). Kirkor çorbayla gelir, Nuri haberi getirir; Emine oyunu verir (`flag_oy_istanbul`); "
        "sancaklı kâtip ‘altı rengin altı sahibi’ni sorar, oyuncunun tek sözüyle Nuri tarafını seçer (`flag_nuri_taraf_ahit` / `flag_nuri_taraf_konsey`). Kirkor hanını açar. "
        "Kanca: ‘Kefalet ödünç alınmış ağırlıktır; bu kez ödünç vereni biliyorum.’", mode="tanik")

# --- Sahne 1: Emine’nin tezgâhı: himaye ve çözgü
N(d, "n01", NAR, "Kapalıçarşı’nın Bedesten kapısı. Altı kırmızı sancak hâlâ direklerde; Emine’nin tezgâh direğinde de kırmızı bir iplik var: düğümlü, sıkı.",
  eff=[cue("bedesten_kapisi")], then="n02", scene=("1", "Emine’nin tezgâhı: himaye ve çözgü ilişkisi"))
N(d, "n02", EMI, "Kefil. Ölçüyü bir kez aldım, bir kez daha alacağım. Oturun; çözgü acele edenin elinde kopar.", then="n03")
N(d, "n03", EMI, "Direkteki kırmızı iplik himayedir: tezgâhı korur, atkıyı bağlar. Konsey ‘koruma’ der; ben ‘sormadan bağlanmış çözgü’ derim.", then="n04")
N(d, "n04", EMI, "Oy vermek, bu ipi kendi elimle çözmek demek. Önce motifinize bakmam gerek: ‘Çözgü ve Atkı’, kendi hikâyeniz.",
  route=[dict(cond=c_flag("flag_qk_istanbul"), next="n04q"), dict(cond=None, next="n04d")])
N(d, "n04q", EMI, "Motifinizi gördüm: ilk düğümü kimse atmadı, siz attınız. Ölçü doğru; iki kez baktım. Oya hazırım.", then="n10")
N(d, "n04d", EMI, "Motifiniz henüz dokunmadı; hikâyesini dokumayan kefilin oyunu tartamam. Kilimi yine de dokuruz; oy beklerse bekler.",
  ch=[C("Motifimi dokuyup dönerim; oy sana ait, acele yok.", "n04dx", tone="yigitlik"),
      C("Kilim beklemesin; dokuyalım. (Emine’nin oyu bugün çekimser kalır)", "n10", tone="merhamet")])
N(d, "n04dx", EMI, "Doğru ölçü. İpi yerinde bırakıyorum; çözgü sabırlıdır, ben de.", eff=[bekle()])
N(d, "n10", EMI, "Altı büyük heybe, altı ahdin ipliği. Heybe taşıma kesesidir; sökersek taşıdığımız ağırlık ip olur.",
  ch=[C("Altı büyük heybeyi getirdim. (6 büyük heybe)", "n11", cond=c_item("item_buyuk_heybe", 6), lock="[6 büyük heybe gerekir]"),
      C("Henüz hazır değilim.", "n10x")])
N(d, "n10x", EMI, "Ağırlık hazırlıksız taşınmaz. Heybeler tamam olunca gelin; tezgâh yerinde.", eff=[bekle()])

# --- Sahne 2: Altı Ahit Kilimi
N(d, "n11", NAR, "Altı heybeyi tezgâha dizersin. Emine dikişleri tek tek söker; her heybeden bir renk, bir yün, bir ağırlık dökülür.",
  eff=[take("item_buyuk_heybe", 6), cue("kilim_sokum")], then="n12", scene=("2", "Altı Ahit Kilimi: altı motif"))
N(d, "n12", EMI, "Altı ahit, altı renk. Çözgüyü ben gererim: kırk yedi kök. Her kök bir ad taşır; ben yazmam, düğümle söylerim.", then="n13")
N(d, "n13", NAR, "Emine her kökü parmağında çevirip bir düğüm atıyor. Düğümler gözle bir sıra yün; elle yoklayınca harf.", then="n14")
N(d, "n14", EMI, "Dokuduğum motiflerin yarısı kefilsiz ailelerin adı. Konsey motif sanıyor; ben defter tutuyorum.", then="n15")
N(d, "n15", NAR, "Emine motifleri tezgâha çiziyor.",
  route=[dict(cond=c_flag("flag_ustalik_motif"), next="n15a"), dict(cond=None, next="n15b")])
N(d, "n15a", NAR, "Altı Motif’i ezbere biliyorsun: Söz, Emek, Rıza, Sır, Vakit, Kefalet. Çizgileri sen tamamlıyorsun; Emine ikinci kez ölçmüyor.", then="n16")
N(d, "n15b", NAR, "Altı motifi tek tek çiziyor: Söz, Emek, Rıza, Sır, Vakit, Kefalet. Çizgilerin adlarını ilk kez duyuyorsun.", then="n16")
N(d, "n16", EMI, "Birinci: Söz. Hagop’un kapısı: bir eşik, üç gün. Eşiğin üstünde bir çay bardağı; kapı açık, bardak boş değil.", then="n17")
N(d, "n17", EMI, "İkinci: Emek. Ahi terazisi, üç çizgi: eline, beline, diline. Terazinin kolu düz; ölçü iki kez alınır.", then="n18")
N(d, "n18", EMI, "Üçüncü: Rıza. İki kürek; arkada mühür yok. Boş yer de motiftir: çözgüde boşluk bırakmak, dokumanın en zor yeridir.", then="n19")
N(d, "n19", EMI, "Dördüncü: Sır. Pul pul bir kapı; kapalıdır ama duvar değildir. Beşinci: Vakit; kum saati, üstünde fener.", then="n20")
N(d, "n20", EMI, "Altıncı: Kefalet. Düğüm. Çözgüyü tutan atkıdır, atkıyı tutan çözgü. Bunu ben dokumam; kefalete kefil dokur.",
  route=[dict(cond=c_flag("flag_matteo_kefil_evet"), next="n21a"), dict(cond=c_flag("flag_matteo_kefil_emine"), next="n21b"), dict(cond=None, next="n21c")])
N(d, "n21a", EMI, "Avucunuzdaki ak iz Conti’nin ağırlığı. Düğümün çekirdeği o iz olsun: ödünç alınan, görünür olan.", then="n22")
N(d, "n21b", EMI, "Conti’nin ağırlığı bende; avucunuz temiz. Temiz avuç da düğüm atar: taşımayı öğrenen el.", then="n22")
N(d, "n21c", EMI, "Avucunuz temiz. Temiz avuç da düğüm atar, yeter ki ölçüyü bilsin.", then="n22")
N(d, "n22", NAR, "Çözgüye avucunu bastırırsın; Emine parmaklarını senin parmaklarının üstüne koyar. Düğümü ikiniz birlikte atıyorsunuz.", then="n23")
N(d, "n23", EMI, "Düğümün içine bir imge girecek, kefil: kefaletin sizdeki yüzü. Ne dokuyalım?",
  ch=[C("Açık bir kapı; eşikte, sahibini bekleyen bir çift ayakkabı.", "n23m", tone="merhamet"),
      C("İki eşit ip: biri kefil, biri borçlu. Ortada düğüm yok; yan yana.", "n23h", tone="hikmet"),
      C("Bir omuz, üstünde yük; yanında ikinci bir omuz.", "n23y", tone="yigitlik"),
      C("Yüzeyde süs motifi; çözgüde yalnız okuyanın bildiği bir ad.", "n23k", tone="kurnazlik")])
N(d, "n23m", EMI, "Ayakkabı… bekleyen eşiği iyi bilirsiniz. Dokuyorum; sahibi gelince ayak izi de eklenir.", eff=[rel(EMI, 3)], then="n30")
N(d, "n23h", EMI, "Yan yana iki ip, düğümsüz. Ölçüsü zor ama doğru: kefalet bağlamak değil, birlikte durmaktır.", eff=[trait("hikmet", 2)], then="n30")
N(d, "n23y", EMI, "İkinci omuz… Ağırlığı paylaşan, ağırlığa omuz verir. Aldığım ölçüyü yazıyorum.", eff=[rel(EMI, 2)], then="n30")
N(d, "n23k", EMI, "Okuyanın bildiği ad… benim usulüm bu. Motifi seviyorum, kefil; yalnız ad rızalı olsun.", eff=[trait("kurnazlik", 2)], then="n30")
N(d, "n30", EMI, "Bir şey daha: çözgüde kapalı bir düğüm var. Mahzendeki ruhun adı. Kâtipler mumdan kazıyınca ustam çözgüye dokudu.",
  route=[dict(cond=c_flag("flag_alkarisi_muhurlendi"), next="n31a"), dict(cond=c_flag("flag_alkarisi_dovus"), next="n31b"), dict(cond=None, next="n31c")])
N(d, "n31a", NAR, "Düğüm parmağının altında ılık; mahzendeki ruhu dinlendirmişsin, düğüm de bunu biliyor.", then="n32")
N(d, "n31b", NAR, "Düğüm sıkı ve soğuk; demirle susan ruh, düğümde de demir tadı bırakmış.", then="n32")
N(d, "n31c", NAR, "Düğüm sıkı; ne ılık ne soğuk. Kapalı kalmaya alışmış.", then="n32")
N(d, "n32", EMI, "Çözmeyeceğim. Rızasız ad, rızasız imza gibidir; sahibi söylemeden kimse söylemesin. Muhakeme günü ruh izin verirse çözerim.", then="n40")

# --- Sahne 3: Emine’nin oyu; Nuri’nin iki yüzünün sonu
N(d, "n40", NAR, "Akşam. Kilim tezgâhta bitmek üzere; Bedesten’de kandiller yanıyor. Kapıdan önce çorba kokusu girer, sonra Kirkor; arkasında Nuri.",
  then="n41", scene=("3", "Emine’nin oyu; Nuri’nin iki yüzünün sonu"))
N(d, "n41", KIR, "Çorbanın fiyatı iki akçe, canım; söyledim, şimdi bedava. Nuri’yi de getirdim; gitmesin, elindeki haber soğur.", then="n42")
N(d, "n42", NUR, "Emine Hanım, ahbap; duydum ki… yok, söylememeliyim. Ama sen duydun, ben söylemedim.", then="n43")
N(d, "n43", KIR, "Söyle, Nuri; yarım cümle çorbayı soğutur. Yumuşat da: Emine Hanım’ın eli çözgüde, sesin sert olursa ip kopar.", then="n44")
N(d, "n44", NUR, "Haber şu: yarın himaye yenileniyor, imzasız tezgâh mühürleniyor. Sancaklı kâtip bu gece bir tur atacak.",
  route=[dict(cond=c_flag("flag_zumrut_ortak"), next="n44o"), dict(cond=c_flag("flag_zumrut_red"), next="n44r"),
         dict(cond=c_flag("flag_zumrut_oyala"), next="n44y"), dict(cond=None, next="n44y")])
N(d, "n44o", NUR, "Duydum ki Zümrüt Hatun seninle çay içmiş, ‘ortak’ demiş. Kâtipler seni onlardan sayıyor; Emine Hanım’ı da seninle.", then="n45")
N(d, "n44r", NUR, "Duydum ki Zümrüt Hatun’un ortaklığını geri çevirmişsin. Kâtipler seni ‘inatçı’ yazmış; Emine Hanım’ı da seninle.", then="n45")
N(d, "n44y", NUR, "Duydum ki Zümrüt Hatun’un çayı soğuyor: seni mi oyalıyor, sen mi onu, kâtipler karar verememiş.", then="n45")
N(d, "n45", KIR, "Nuri iki yüzlü değil canım, iki cepli: bir cebinde Ahit’in sözü, bir cebinde Konsey’in fiyatı. Bu gece cepler boşalıyor.", then="n46")
N(d, "n46", EMI, "Seçmek ağırlığı bilmektir, kefil. Kilim bitti; oy ya düğüm olur ya boş çözgü kalır.",
  route=[dict(cond=c_flag("flag_qk_istanbul"), next="n47e"), dict(cond=None, next="n47c")])
N(d, "n47e", EMI, "Bedelimi sayarım, saklamam. Birincisi: himaye. Kırmızı iplik bu direkte son gecesini geçiriyor.", then="n47e2")
N(d, "n47e2", EMI, "İkincisi: tezgâh. Çırakların belgesi Başkâtiplik’te; mühürcü gelirse belgeler gider. Üçüncüsü: kilim serilince adlar görünür olur.", then="n47e3")
N(d, "n47e3", EMI, "Kilimde adı geçen kırk yedi kişinin her birine sordum. Kırk beşi ‘evet’ dedi; ikisi ‘hayır’. Onların düğümünü çözdüm, yerleri boş kaldı.", then="n49e")
N(d, "n49e", NAR, "Emine kırmızı ipi direkten çözer; düğüm parmaklarında iki kez dönüp gevşer. Sonra avucunu kilimin son düğümüne bastırır.",
  route=[dict(cond=c_flag("flag_kefalet_istanbul"), next="n49ea"), dict(cond=None, next="n49eb")])
N(d, "n49ea", NAR, "Kilimin ucundaki düğümde KEFALET yazısı pul pul parlıyor; yanındaki Parça aynı hızda atıyor.", then="n50e")
N(d, "n49eb", NAR, "Düğüm sönük; yazı çözgüde uyuyor. Kilim bekliyor: kefilin ağzından çıkmamış söz düğümde de yoktur.", then="n50e")
N(d, "n50e", EMI, "Oyumu veriyorum. Bir: rızam var, kimse zorlamadı. İki: bedelimi biliyorum, kimse saklamadı.", then="n50e2")
N(d, "n50e2", EMI, "Üç: ağırlığı bilerek taşımaya devam edeceğim. Düğümü kendi elimle atarım; kimseye attırmam.",
  eff=[flag("flag_oy_istanbul"), cue("oy_istanbul")], then="n50e3")
N(d, "n50e3", NAR, "Düğüm atıldı. Kilimin altı rengi aynı anda ısınır; Emine’nin avucundaki ak iz çözgüye geçip yerine döner. Pusulada altıncı ışık yanar.", then="n55")
N(d, "n47c", EMI, "Oyumu bugün veremem: ‘Çözgü ve Atkı’ dokunmadı, hikâyeniz kilimde yok. Yarım motifle düğüm atılmaz; ipi çözmüyorum.", then="n47c2")
N(d, "n47c2", NAR, "Emine ipe dokunmaz; himaye direkte kalır. Son düğüm çözgüde açık bir göz gibi bekliyor. Pusulada altıncı ışık ne yanar ne söner.",
  ch=[C("Seni zora koşmam. Kilim de bir yürek sayılır.", "n47c3", tone="merhamet", eff=[rel(EMI, 3)]),
      C("Çekimser ‘hayır’ demek değildir. Öyle yazılsın.", "n47c4", tone="hikmet")])
N(d, "n47c3", EMI, "Kilim oy olmaz, kefil; ama ağırlığa omuz olur. Kabul. Düğüm, motifiniz dokununca atılacak.", then="n55")
N(d, "n47c4", EMI, "Yazarlar, yazmazlar. Ben ‘hayır’ demedim; çözgü de bunu biliyor.", then="n55")
N(d, "n55", NAR, "Kapıda kırmızı sancaklı bir kâtip, iki mühürcü iki adım geride. İpten çok kilime bakıyor; sonra Nuri’ye: ‘Altı rengin altı sahibi kim?’", then="n56")
N(d, "n56", NAR, "Nuri sözün sonunu yutuyor; Kirkor kepçeyi bırakmış, Emine ipi parmağına dolamış. Herkes sana bakıyor: Nuri’ye tek bir söz söyleyebilirsin.",
  ch=[C("Bir söylenti yüzünden komşun zarar görmüştü. Bu kez zarar vermeyecek olanı söyle.", "n57m", tone="merhamet"),
      C("Tarafsızlık da bir taraftır, Nuri: susan, satan tarafa yazılır.", "n57h", tone="hikmet"),
      C("Fiyatını söyle: kâtibe sattığının iki katı benden. (Parayla alınan taraf kalıcı olmaz)", "n57k", tone="kurnazlik"),
      C("Kâtibe ağzını açarsan hiçbir masada oturamazsın. (Korkuyla alınan taraf kalıcı olmaz)", "n57y", tone="yigitlik")])
N(d, "n57m", NUR, "Komşum… Bir söylentiyi geri alamadım, ahbap. Bu kez söylemeyeceğim: söylenmemiş söz geri alınmaz.", eff=[rel(NUR, 4)], then="n58a")
N(d, "n57h", NUR, "Susan satan tarafa yazılır… Bunu yüzüme kimse söylememişti. Tarafımı seçiyorum, ahbap.", eff=[rel(NUR, 3)], then="n58a")
N(d, "n57k", NUR, "Fiyat… iyi söyledin, ahbap. Kâtibe yarım söylerim, sana tamamını; iki masada oturmaya devam ederiz.",
  route=[dict(cond=c_flag("flag_mezat_nuri"), next="n57b"), dict(cond=None, next="n58k")])
N(d, "n57y", NUR, "Tehditle taraf seçilmez, ahbap; yalnız korkulur. Korktum bile.",
  route=[dict(cond=c_flag("flag_mezat_nuri"), next="n57b"), dict(cond=None, next="n58k")])
N(d, "n57b", NUR, "Dur. Mezat’ta ağımı sana açmıştım: iyilik borcu. Borç, korkuyla da yarımla da ödenmez. Ahit’teyim.", eff=[rel(NUR, 2)], then="n58a")
N(d, "n58a", NUR, "Altı sahibi mi, kâtip bey? Duydum ki… yok. Hiçbir şey duymadım. Kilim ustanın işi; ustanın da adı yok.",
  eff=[flag("flag_nuri_taraf_ahit")], then="n59a")
N(d, "n59a", NAR, "Kâtip önce Nuri’ye, sonra ipe, sonra kilime bakıyor. Yazacak bir şey bulamayıp dönüyor; mühürcüler mumlarını yakmadan çıkıyor.", then="n60")
N(d, "n58k", NUR, "Altı sahibi mi, kâtip bey? Duydum ki… üçünü zaten biliyorsunuz: Sivas, Ankara, Samsun. Gerisi yarın, fiyatı konuşunca.",
  eff=[flag("flag_nuri_taraf_konsey")], then="n59k")
N(d, "n59k", NAR, "Kâtip defterine üç satır yazıp ‘yarın’ diyerek çıkıyor. Nuri sana bakmıyor; çorbanın kepçesine bakıyor.", then="n60")
N(d, "n60", KIR, "Bedesten’de sancak varsa han da vardır, canım. Hanın kapısı gece gündüz açık; fiyatı mı? Yok. Bu kez sormayın.", then="n61")
N(d, "n61", NAR, "Kirkor çıkarken eline sıcak bir ekmek tutuşturuyor; fiyatı yazılmamış. Emine kilimin saçağını düzeltiyor, ölçüyü bir kez daha alıyor.", then="n62")
N(d, "n62", EMI, "Kilimin payı yüz on akçe, kefil. Ödünç değil; ödünç yalnız ağırlıktır.", eff=[gold(110)], then="n63")
N(d, "n63", EMI, "Kefalet ödünç alınmış ağırlıktır; bu kez ödünç vereni biliyorum.", eff=[done("sp_55_kefalet_bedesteni")])


# =====================================================================================
# P56 · KEFİL SOFRASI — Altı han, bir gece (Sultan Hanı ana sofra; Murad’ın çorbası; L9)
# =====================================================================================
ZEY = "npc_karadeniz_zeynep"

d = new("dlg_sp56_kefil_sofrasi", "sp56", HAG, "sp_56_kefil_sofrasi", "Kefil Sofrası", "node_sultan_hani", "n01",
        "Altı han, aynı gece altı ocak; ana sofra Sultan Hanı’nda. Üç adımlı kapı: 60 sıcak Sivas böreği + 30 şifalı ay şerbeti + 20 kızıl şifa iksiri tüketilir. "
        "Kefiller Kapı Yolu’yla gelir (her biri 1 satır); Murad ilk kez hepsinin önünde konuşur (oyuncu yardım eder); D12 duruşu (affet/şart/ceza; ceza ⇒ ayakta kalır); "
        "Belkıs’ın borcu: örtülü minder ve mağara tuzu (‘tuz altıncı kaşık’ ⇒ `flag_oy_istanbul`); ilk dilim boş misafir yerine (İlk Söz yankısı); sofra çevresi (4 isteğe bağlı sahne). "
        "Gece yarısı: oy veren kefilin avucundaki ak damga uyuyanın nabzını duyar, çekimser kefil duymaz (6 oy bayrağı); Defne yükü ilk kez paylaşır; uyanış riski (komşu yatağa geçer); "
        "pusulanın yedinci yuvasında kırmızı nokta (Konsey/Bedesten); yeşil hırkalı yolcu (Hızır izi 4: çorbadan pay → `flag_hizir_4`; izler 1–3 yankılanır); Zeynep peçe inmeden önce tek cümle; "
        "Hagop sofra bütçesini kapatır (+200 akçe). L9: Murad söyler, Defne yazar, buhar mühürler; kanca ‘Artık bu kapıdan ben değil, sen geçeceksin.’", mode="topluluk")

# --- Sahne 1: Altı handa ocak
N(d, "n01", NAR, "Sultan Hanı’nın büyük salonu: uzun bir sofra, ortada bakır kazan, başında örtülü bir minder. Pusulan altı ışıkla ısınıyor.",
  eff=[cue("sofra_kuruluyor")], then="n02", scene=("1", "Altı handa ocak: Kapı Yolu’yla gelen kefiller"))
N(d, "n02", HAG, "Geldin, evlat. Çay taze. Bu gece altı handa aynı ocak yanıyor; ana sofra bizde, kazan Murad’ın.", then="n03")
N(d, "n03", HAG, "Altı han, tek gece: sekiz yüz kırk kâse, sekiz yüz kırk somun. Matteo’nun kervanları borç yazılmadan geldi.",
  route=[dict(cond=c_flag("flag_sofra_plani"), next="n03a"), dict(cond=None, next="n03b")])
N(d, "n03a", HAG, "Matteo’nun defteri kapandı, açık yok; ‘kâr’ da yazmadı, ilk kez. Murad çorbayı yapar, sen geri kalanı.", then="n04")
N(d, "n03b", HAG, "Plan kâğıdı yok; hesabı kömürle tezgâha yazdım, tutuyor. Murad çorbayı yapar, sen geri kalanı.", then="n04")
N(d, "n04", HAG, "Sofra üç şeyle kurulur: börek, şerbet, şifa. Önce börek: altmış tepsi, altı ocağa on tepsi.",
  ch=[C("Altmış böreği getirdim. (60 sıcak Sivas böreği)", "n05", cond=c_item("item_sivas_boregi", 60), lock="[60 sıcak Sivas böreği gerekir]"),
      C("Henüz hazır değilim.", "n04x")])
N(d, "n04x", HAG, "Çay da ocak da bekler; yalnız açlık beklemez. Hazır olunca gel, evlat.", eff=[bekle()])
N(d, "n05", HAG, "Börek tamam; kokusu avluya taştı. Şimdi şerbet: otuz testi, Belkıs’ın tarifi. Uyuyanların dudağına birer damla.",
  ch=[C("Otuz testi getirdim. (30 şifalı ay şerbeti)", "n06", cond=c_item("item_ay_serbeti", 30), lock="[30 şifalı ay şerbeti gerekir]"),
      C("Henüz hazır değilim.", "n04x")])
N(d, "n06", HAG, "Şerbet de tamam. Son olarak şifa: yirmi şişe kızıl iksir. Mantarlarda kekik olsun; Defne öyle ister.",
  ch=[C("Yirmi şişe getirdim. (20 kızıl şifa iksiri)", "n07", cond=c_item("item_pot_sifa", 20), lock="[20 kızıl şifa iksiri gerekir]"),
      C("Henüz hazır değilim.", "n04x")])
N(d, "n07", NAR, "Altmış tepsi, otuz testi, yirmi şişe: sofra başında diziliyor. Börek buharı tavana çıkıyor; şerbetin ay rengi bakıra vuruyor.",
  eff=[take("item_sivas_boregi", 60), take("item_ay_serbeti", 30), take("item_pot_sifa", 20), cue("sofra_erzak")], then="n08")
N(d, "n08", HAG, "Üç yıl bu kapının ardında bir söz taşıdım: ‘pusula dönmeden söyleme.’ Pusula döndü, evlat.",
  route=[dict(cond=c_flag("flag_oy_sivas"), next="n08e"), dict(cond=None, next="n08c")])
N(d, "n08e", HAG, "Oyum kayıtta; sakladığım bir şey kalmadı. Ocak herkesin bu gece: kefile de, kefilsize de.", then="n09")
N(d, "n08c", HAG, "Oyum yazılmadı; ama sakladığım bir şey de kalmadı. Ocak herkesin bu gece: kefile de, kefilsize de.", then="n09")
N(d, "n09", HAG, "Han kanunu: ilk üç gün soru yok. Bu gece de soru yok; yalnız çorba. Kapılar açılıyor, evlat; yer aç.", then="n10")
N(d, "n10", NAR, "Salonun duvarındaki altı kandil birer birer parlıyor; her birinin altında bir eşik açılıyor: Kapı Yolu.",
  eff=[cue("kapi_yolu_acildi")], then="n11")
N(d, "n11", NAR, "Ankara kandili: Süleyman eşikten geçiyor, kolunda bir terazi, kefelerinde birer somun. Teraziyi kazanın yanına koyuyor.", then="n12")
N(d, "n12", SUL, "Tartı düz, usta. Her kâseye bir ölçü. Eline, beline, diline sahip olan hem doyar hem doyurur.", then="n13")
N(d, "n13", NAR, "Samsun kandilinden tuz ve katran kokusu: Temel iki küreği omzunda, belinde bir hamsi sepetiyle giriyor.", then="n14")
N(d, "n14", TEM, "Kayık yüklendi, uşağum. Hamsi taze, borç yok. Evet de hayır da aynı iskelede; bu gece ikisi de yemek yer.", then="n15")
N(d, "n15", NAR, "Mersin kandilinin altından fısıltı kadar hafif bir ayak sesi: Belkıs, mağara tuzu torbasını iki eliyle tutuyor.", then="n16")
N(d, "n16", BEL, "Tuz mağaradan; verilen, alınmayan. Örtülü minder benim: Murad’a ayrılan yer. Borç sofrada ödenir.", then="n17")
N(d, "n17", NAR, "Aydın kandili iki kez yanıp sönüyor. Eleni yakılmamış bir gemi fenerini kaldırıp gökyüzüne bakıyor, sonra salona giriyor.", then="n18")
N(d, "n18", ELE, "Güverteyi bıraktım; fener sabaha kadar yanar. Kaç vakit? Bu gece hepimizin.", then="n19")
N(d, "n19", NAR, "İstanbul kandili: Emine katlı bir kilim taşıyor, belinde çözgü ipinden örülmüş bir kuşak. Kilimi sofraya seriyor.", then="n20")
N(d, "n20", EMI, "Altı Ahit Kilimi, kefil: altı motif, kırk yedi ad. İki boş yer de motiftir. Bu gece sofra bezi.", then="n21")
N(d, "n21", NAR, "Köşede bir kemençe sesi: Zeynep peçesinin kenarını düzeltip yayı tutuyor. Defne kazanın başında kekik ayıklıyor, gözü kapıda.", then="n22")
N(d, "n22", DEF, "Ayak sesi kısa, nefes düzensiz; kapının ardında üç kez durdu. Kapıda bekletme. Kekik gibi: hafifçe.", then="n23")
N(d, "n23", NAR, "Son eşik: Göreme kandili. Murad pervaza tutunmuş duruyor; bir eliyle belindeki kuşağı sıkıyor. Salon susuyor.",
  eff=[cue("murad_geldi")], then="n24")
N(d, "n24", HAG, "Hoş geldin, Usta. Çay demli, kapı açık. Üç yıl geç; han kanunu geç gelene de yer ayırır.", then="n25")
N(d, "n25", MUR, "Hagop… Ben şey… Önce kazan. Evet, kazan.", then="n30")

# --- Sahne 2: Murad’ın çorbası ve ilk dilim
N(d, "n30", NAR, "Murad kazanın başına geçiyor. Elinde Dursun’un dövdüğü demir kepçe; sapında bir kazı: ‘Örs yalan söylemez.’",
  then="n31", scene=("2", "Murad’ın çorbası ve ilk dilim"))
N(d, "n31", NAR, "Murad kepçeyi bırakıp başını kaldırıyor. Altı kefile, Defne’ye, sana bakıyor; ağzı açılıyor, sözcükler gelmiyor.", then="n32")
N(d, "n32", MUR, "Ben… şey. Hepinize… Mektupta kolaydı. Demir dövülür; söz… Söz tavını bulmuyor.",
  ch=[C("Kepçeyi tut, Usta. Elin demirdeyken söz de tutunur.", "n33m", tone="merhamet"),
      C("Kalabalığa bakma. Bana söyle; ben dinliyorum.", "n33y", tone="yigitlik"),
      C("Yazdığını düşün: kâğıdın sesi senin sesin.", "n33h", tone="hikmet"),
      C("Sofra susunca kimse yutkunmaz; önce bir lokma, Usta.", "n33k", tone="kurnazlik")])
N(d, "n33m", MUR, "Kepçe… (Elini sapa koyuyor; titremesi azalıyor.) Demir böyle: elim sıcakken tav tutar. Söz de olur belki.",
  eff=[rel(MUR, 3)], then="n34")
N(d, "n33y", MUR, "Sana… (Gözlerini sana dikiyor.) Peki. Sana söylüyorum; ötekiler duysun, ben görmeyeyim.", eff=[rel(MUR, 3)], then="n34")
N(d, "n33h", MUR, "Kâğıdın sesi… evet; kâğıt beni saklar. Bu kez saklamasın. (Derin bir nefes alıyor.)", eff=[trait("hikmet", 2)], then="n34")
N(d, "n33k", HAG, "Evlat haklı, Usta: börek soğuyor. Bir lokma al; yutkun, sonra konuş.", then="n33k2")
N(d, "n33k2", MUR, "Lokma… (Çiğniyor; gülmeye benzer bir ses çıkarıyor.) Tav tutarmış demek. Peki.", eff=[trait("kurnazlik", 2)], then="n34")
N(d, "n34", MUR, "Bu çorba üç yıl gecikti. Tuzu Belkıs’ın, kepçesi Dursun’un, sıcağı hepinizin. Benim yalnız… elim.", then="n35")
N(d, "n35", MUR, "Altı kez ‘bedelim bu’ dediniz. Ben bir kez demedim; üç yıl mektupla ‘sonra’ dedim.", then="n36")
N(d, "n36", MUR, "Bu sofra af değil, borç. Ama borcu aç karnına konuşmayız. Önce çorba, sonra hesap.", then="n40")
N(d, "n40", NAR, "Murad ilk kez gözlerini kaldırıp kefillere tek tek bakıyor; kimse bakışını kaçırmıyor.",
  route=[dict(cond=c_flag("flag_murad_affet"), next="n40a"), dict(cond=c_flag("flag_murad_sart"), next="n40s"),
         dict(cond=c_flag("flag_murad_ceza"), next="n40c"), dict(cond=None, next="n40d")])
N(d, "n40a", HAG, "Evlat seni affetmiş, Usta; ben affetmedim demedim, yalnız çayı tazelemedim. Şimdi taze. Otur.", then="n41")
N(d, "n40s", HAG, "Evlat sana şart koşmuş, Usta; şart iyidir, sınırı bilirsin. Otur; şartlar çorbadan sonra.", then="n41")
N(d, "n40c", HAG, "Evlat seninle hesaplaşmış, Usta; hesap açık dursun, sofra hesap yeri değil. Otur, ya da kepçeyi tut.", then="n41")
N(d, "n40d", HAG, "Çay taze, Usta. Soru yok. Otur.", then="n41")
N(d, "n41", NAR, "Murad örtülü minderin yanında duruyor.",
  route=[dict(cond=c_flag("flag_murad_ceza"), next="n41c"), dict(cond=None, next="n41o")])
N(d, "n41o", NAR, "Bezi kaldırıp ilk kez oturuyor; kepçeyi yine de yanından ayırmıyor.", then="n42")
N(d, "n41c", MUR, "Oturmam, Hagop. Hesabım kapanmadı; kepçe bende kalsın. Muhakeme’den sonra otururum.", then="n42")
N(d, "n42", BEL, "Murad Usta. Bende bir sözün var: ‘yanında duracağım’ demiştin; sırrı yalnız taşıttın, duramadın. Mağara sözü unutmaz.", then="n43")
N(d, "n43", NAR, "Belkıs tuz torbasını örtülü minderin yanına bırakıp bekliyor. Gözü yarı kısık; cevabı kulağıyla tartıyor.",
  route=[dict(cond=c_flag("flag_murad_ceza"), next="n43c"), dict(cond=None, next="n43o")])
N(d, "n43o", MUR, "Yanındayım, Belkıs. Geç kaldım. Kâsemi senin yanında içeceğim; söz bu kez minderde.", then="n44")
N(d, "n43c", MUR, "Minder durur, Belkıs; ben ayaktayım. Hesabım kapanınca yanına otururum. O güne dek ayakta öderim.", then="n43c2")
N(d, "n43c2", BEL, "Mağara bekler. Beklemek de bir sözdür; ben bu sözü geri çevirmem.", then="n44")
N(d, "n44", BEL, "Sırrın bir kısmı bu sofranın: her kâseye bir tutam mağara tuzu. Paylaşılan söz unutulmaz, Murad Usta; hafifler.", then="n45")
N(d, "n45", NAR, "Belkıs altıncı kaşık tuzu kazana bırakıyor. Murad’ın gözü çorbanın yüzüne takılıyor.",
  route=[dict(cond=c_flag("flag_oy_istanbul"), next="n45e"), dict(cond=None, next="n45c")])
N(d, "n45e", NAR, "Çorba bir an durulaşıyor; buharı altı renge bölünüyor.", then="n45e2")
N(d, "n45e2", MUR, "Altıncı oy gelince tuz yeter, derdim. Yetti. (Sesi çatlıyor.) Yetti, Belkıs.", then="n46")
N(d, "n45c", NAR, "Çorba durulaşmıyor; tuz hafif kalıyor. Murad kazana bir kaşık daha atmıyor.", then="n45c2")
N(d, "n45c2", MUR, "Altıncı oy gelince tuz yeter, derdim. Eksik. Eksiği sofrada tamamlarız; kimse tuzsuz kalkmaz.", then="n46")
N(d, "n46", NAR, "Murad ilk tepsiden ilk dilimi kesiyor; sofranın başındaki boş yere, kimsenin oturmadığı yere bırakıyor.", then="n47")
N(d, "n47", MUR, "İlk dilim sofrada olmayanın. Hagop’un kanunu: her sofrada bir yer misafire boş kalır.", then="n48")
N(d, "n48", HAG, "İlk Söz’ü bu salonda söylemiştin, evlat: rıza, bedel, kendi yeminin. Bu gece altı kapı aynı soruyu sordu.", then="n49")
N(d, "n49", HAG, "İlk lokma o sözün. Kimse zorlanmadı, kimse saklamadı. Afiyet olsun; soru yok.", then="n60")
N(d, "n60", NAR, "Çorba dağıtılmış; sofra ısınıyor. Kimi kâsesine eğilmiş, kimi sohbette; kemençenin yayı hâlâ havada.",
  ch=[C("Hagop ile Murad’ın yanına otur.", "h1", tone="merhamet", once=True),
      C("Temel ile Eleni’nin masasına geç.", "h2", tone="yigitlik", once=True),
      C("Emine’nin serdiği kilime bak.", "h3", tone="hikmet", once=True),
      C("Zeynep’in kemençesini dinle.", "h4", tone="merhamet", once=True),
      C("Gece yarısına dek sofrada kal.", "n80")])
N(d, "h1", NAR, "Hagop bardağı Murad’ın önüne itiyor; çay çoktan ılımış. Murad bardağa dokunmadan bakıyor.", then="h1a")
N(d, "h1a", HAG, "Üç yıl, Usta. Her akşam bir bardak fazla doldurdum; içen olmadı. Çay soğar, söz soğumaz.", then="h1b")
N(d, "h1b", MUR, "İçerim. Soğumuş olsun, içerim. (Bir yudum alıyor.) İp koptu; ucu sende kaldı, Hagop.", then="h1c")
N(d, "h1c", HAG, "Ucunu tut, Usta. Ben tuttum, yoruldum. Altın Kervan’ın ipi iki elle taşınır.", eff=[rel(HAG, 3)], then="n60")
N(d, "h2", TEM, "Kaptan, sizin güverteye benim kayık sığar mı? Bizim kayığın güvertesi yok, uşağum; yalnız yoldaş.", then="h2a")
N(d, "h2a", ELE, "Kayığın borcu yok, benim vadem var. Güvertem sağlam; bilançoda en iyi sen çıkıyorsun, kayıkçı.", then="h2b")
N(d, "h2b", TEM, "Bilanço… (Güler.) Hesabı sofrada tutmam, uşağum; çorba soğur.", then="h2c")
N(d, "h2c", ELE, "Fener lazım olursa iki gemim var. Bir de seni çekecek ip; atarım.", eff=[rel(ELE, 2)], then="n60")
N(d, "h3", EMI, "Altı Ahit Kilimi bu gece sofra bezi. Şu iki boş yer ‘hayır’ diyen iki ailenin; kâseleri de konuldu.", then="h3a")
N(d, "h3a", NAR, "Kilimin iki boş yerinde birer kâse duruyor; kimse dokunmuyor, kimse kaldırmıyor.", then="h3b")
N(d, "h3b", EMI, "Rıza kapıyı kapatmak değil, zorlamamaktır. Çözgü sabırlıdır: gelen olursa düğüm atılır, kefil.", eff=[trait("hikmet", 2)], then="n60")
N(d, "h4", NAR, "Zeynep yayı hafifçe çekiyor; sözsüz bir yayla türküsü. Temel’in ayağı, kendi de bilmeden, ritme uyuyor.", then="h4a")
N(d, "h4a", ZEY, "Kemençe içimde çalıyor; bu gece ilk kez dışarıdan da duyuluyor. Çalmak da bir yüz göstermektir, belki.", then="h4b")
N(d, "h4b", NAR, "Peçenin kenarına gitmeden duruyor; elini yaya geri koyuyor.", eff=[rel(ZEY, 3)], then="n60")

# --- Sahne 3: Gece yarısı — ak damga titrer
N(d, "n80", NAR, "Gece yarısı. Kâseler boş, kazanın dibinde son kaşık sesi. Altı kandilin alevi aynı anda bir yana eğiliyor.",
  eff=[cue("gece_yarisi")], then="n81", scene=("3", "Gece yarısı: ak damga titrer"))
N(d, "n81", DEF, "Dinleyin. (Kekiği bırakıp ellerini açıyor.) Yıllarca nabızları tek başıma okudum. Bu gece okumak sizin işiniz.", then="n82")
N(d, "n82", DEF, "Kekik sıkılmaz, hafifçe ezilir. Avucunuzu da sıkmayın: açın. Kim ne duyarsa yüksek söylesin.", then="n83")
N(d, "n83", NAR, "Altı kefil avucunu açıyor. Ak izler ocağın ışığında süt rengi; sonra, aynı anda, ikinci bir nabız gibi titremeye başlıyor.", then="n84")
N(d, "n84", NAR, "Hagop avucunu kandile tutuyor; dudakları kımıldıyor.",
  route=[dict(cond=c_flag("flag_oy_sivas"), next="n84e"), dict(cond=None, next="n84c")])
N(d, "n84e", HAG, "Sedef… Küçücük bir atış, evlat. Annesi hâlâ bekliyor; keşke duysa.", then="n85")
N(d, "n84c", HAG, "Avucum sessiz, evlat. Oyum yazılmadı; Sedef’in nabzını duyamıyorum. Adil.", then="n85")
N(d, "n85", NAR, "Süleyman teraziyi bırakıp avucunu açık tutuyor.",
  route=[dict(cond=c_flag("flag_oy_ankara"), next="n85e"), dict(cond=None, next="n85c")])
N(d, "n85e", SUL, "Selma’nın babası: bir atış, bir atış daha. Tartı şaştı, usta; nabız şaşmadı.", then="n86")
N(d, "n85c", SUL, "Avucum sessiz, usta. Oy vermeyen ölçüyü başkasından işitir. Ağır, ama doğru.", then="n86")
N(d, "n86", NAR, "Temel şakayı bırakmış; avucunu iki eliyle tutuyor.",
  route=[dict(cond=c_flag("flag_oy_samsun"), next="n86e"), dict(cond=None, next="n86c")])
N(d, "n86e", TEM, "İsmail Usta… Atıyor, uşağum; ince, ama atıyor. Cemil görse…", then="n87")
N(d, "n86c", TEM, "Hiçbir şey, uşağum. Şaka yapacak halim yok: oyum yazılmadı, nabız da.", then="n87")
N(d, "n87", NAR, "Belkıs gözünü yarı kısıp avucuna kulak veriyor.",
  route=[dict(cond=c_flag("flag_oy_mersin"), next="n87e"), dict(cond=None, next="n87c")])
N(d, "n87e", BEL, "Çadırdaki genç… Mağara dinliyor; nabız bir an mağaranın ritmine uydu.", then="n88")
N(d, "n87c", BEL, "Mağara dinliyor, avucum dinlemiyor. Oyumu vermeden nabzı duyamam.", then="n88")
N(d, "n88", NAR, "Eleni elini yumruk yapıp yavaşça açıyor.",
  route=[dict(cond=c_flag("flag_oy_aydin"), next="n88e"), dict(cond=None, next="n88c")])
N(d, "n88e", ELE, "Hasan… Kostas… İki yatak, iki atış. Güverte sallanıyor; ben de.", then="n89")
N(d, "n88c", ELE, "Güverte sessiz. Kostas’ın nabzını duyamıyorum. (Dişini sıkıyor.) Deftere yazarım: duymadım.", then="n89")
N(d, "n89", NAR, "Emine avucunu çözgüye bakar gibi inceliyor.",
  route=[dict(cond=c_flag("flag_oy_istanbul"), next="n89e"), dict(cond=None, next="n89c")])
N(d, "n89e", EMI, "Nare. Çözgü bir kez atladı; düğüm gevşemedi. Sonra yeniden: bir atış, bir atış.", then="n90")
N(d, "n89c", EMI, "Düğüm sessiz. Nare’nin nabzını ölçemiyorum; ölçü iki kez alınır, bu kez ikisi de boş.", then="n90")
N(d, "n90", NAR, "Murad avucunu açmıyor; belindeki kuşağa bastırıyor. Ağzından tek bir ad çıkıyor.", then="n91")
N(d, "n91", MUR, "Zehra.", then="n92")
N(d, "n92", DEF, "Nabızlar sofraya karşılık veriyor. (Sesi kısılıyor.) Sofra çalışıyor. Uyanmadılar; ama kıpırdadılar.",
  eff=[flag("flag_sofra_yapildi")], then="n93")
N(d, "n93", TEM, "Kıpırdadılarsa uyandıralım, uşağum. Bir tanesini bile; çorba sıcakken, hemen.", then="n94")
N(d, "n94", ELE, "Başkâtip’in kenar notu: ‘Ahit bitmeden uyanan kefilin bedeli komşu yatağa geçer.’ Birini uyandırırsak yanındaki daha derin uyur.", then="n95")
N(d, "n95", DEF, "Ayşe haklıydı: hep birlikte uyandırılırlar; bedeli herkes taşırsa komşu ezilmez. Ama bunun yolu ahdin biçimi.", then="n96")
N(d, "n96", NAR, "Hagop çayını bırakıyor; herkes sana bakıyor. Sofra şartı yerine geldi. Biçimi, yani bedeli kimin taşıyacağını, kim seçecek?",
  ch=[C("Hepsini birlikte uyandıralım; tek bir yatak bile komşunun bedelini taşımasın.", "n97m", tone="merhamet"),
      C("Biçim seçilmeden kimse uyanmaz. Biçim, bedeli kimin taşıyacağını söyler.", "n97h", tone="hikmet"),
      C("Komşu yatağın bedelini ben taşırım.", "n97y", tone="yigitlik"),
      C("Notu Konsey yazdı. Uyanışı yazdıysa anahtarını da yazmıştır: yazanı bulalım.", "n97k", tone="kurnazlik")])
N(d, "n97m", DEF, "Hep birlikte: ben de bunu istiyorum. Ama ‘hep birlikte’ bir söz değil, bir biçim; seçmesi kolay değil.", eff=[rel(DEF, 3)], then="n98")
N(d, "n97h", MUR, "Biçim… evet. Tav gibi: süre, ısı, su. Hangisini, ne zaman; sonra konuşacağız. Doğru söyledin.", eff=[trait("hikmet", 2)], then="n98")
N(d, "n97y", DEF, "Hayır. Tek başına taşıma. (Murad’a bakmıyor; bakmaması bir bakış.)", eff=[trait("yigitlik", 2)], then="n97y2")
N(d, "n97y2", NAR, "Murad’ın eli kuşağa gidiyor; bir şey söylemek istiyor, söylemiyor. Defne’nin sözü sofranın ortasında kalıyor.", then="n98")
N(d, "n97k", ELE, "Not Başkâtip’in adıyla yazılmış; eli kâtip eli değil. Muhakeme’de soracağız: kim yazdı, kimin için?", eff=[trait("kurnazlik", 2)], then="n98")
N(d, "n98", NAR, "Pusulanın yedinci yuvasında, boş yerde, kırmızı bir nokta yanıp sönüyor. Kandiller bir an titriyor: bu ışık hanlardan değil.",
  eff=[cue("pusula_kirmizi")], then="n99")
N(d, "n99", HAG, "Bedesten. Konsey bu geceyi biliyor, evlat; altı oyu da. Kanunları bizi de bağlar: salonlarını hazırlıyorlar.", then="n100")
N(d, "n100", MUR, "Sofra şartı yerine getirir; ahdi çözmez. Konsey’in düzeni sürüyor. Ama bu gece… bu gece ilk kez eksik değildik.", then="n101")
N(d, "n101", NAR, "Salon susmuş. İlk dilimin konduğu boş yerde yeşil hırkalı bir yolcu oturuyor: kimse getirmedi, kimse gelişini görmedi.", then="n102")
N(d, "n102", NAR, "Başını kaldırmıyor; elleri dizlerinde, hırkası kupkuru.",
  route=[dict(cond=c_flag("flag_hizir_1"), next="n102a"), dict(cond=None, next="n103")])
N(d, "n102a", NAR, "Tabağın kenarında kıştan kalma bir yeşil filiz: bu salonun köşesinde bir böreğe karşılık bırakılmıştı.", then="n103")
N(d, "n103", NAR, "Sofranın ışığı ona doğru eğiliyor; kimse itmiyor, kimse çağırmıyor.",
  route=[dict(cond=c_flag("flag_hizir_2"), next="n103a"), dict(cond=None, next="n104")])
N(d, "n103a", NAR, "Hırkasının yeşili ocakta sararmıyor; yaylada, sıranın dışında bekleyen de aynı yeşildi.", then="n104")
N(d, "n104", NAR, "Önündeki tabakta ilk dilim, dokunulmamış.",
  route=[dict(cond=c_flag("flag_hizir_3"), next="n104a"), dict(cond=None, next="n105")])
N(d, "n104a", NAR, "Avucunu kapalı tutuyor: yedinci çakıl orada. Altısı Efes’te külün kenarında kalmıştı.", then="n105")
N(d, "n105", HAG, "Han kanunu: misafirin yeri hep boş kalır. Soru yok, evlat; ama çorbasız kalkmaz.", then="n106")
N(d, "n106", NAR, "Hagop kepçeyi sana uzatıyor. Altı kefil susuyor; Murad gözünü yolcudan ayırmıyor.",
  ch=[C("Kâsemi ona uzatırım; çorbadan payımı yesin. (Bedel: kâsesiz kalırım)", "h_m", tone="merhamet"),
      C("Kefillerin önünde onun için kâse isterim. (Homurtu çıkar)", "h_y", tone="yigitlik"),
      C("Yolcuya dikkatle bak.", "h_h", tone="hikmet"),
      C("Sofra kefillerin; payımı korurum.", "h_k", tone="kurnazlik")])
N(d, "h_h", NAR, "Kâseden buhar çıkmıyor; ama kazandaki çorba ona doğru eğiliyor. Altı kefil de aynı yöne bakıyor, ses çıkarmadan.", then="n106b")
N(d, "n106b", NAR, "Yolcu bekliyor.",
  ch=[C("Kâsemi ona uzatırım; çorbadan payımı yesin. (Bedel: kâsesiz kalırım)", "h_m", tone="merhamet"),
      C("Kefillerin önünde onun için kâse isterim. (Homurtu çıkar)", "h_y", tone="yigitlik"),
      C("Sofra kefillerin; payımı korurum.", "h_k", tone="kurnazlik")])
N(d, "h_m", NAR, "Kâseni uzatırsın; yolcu başını kaldırmaz, ama çorba ellerinden kaybolur. Sofraya dönerken omzunun üstünden bakarsın: oturduğu yer boş.",
  eff=[flag("flag_hizir_4"), trait("merhamet", 4), cue("hizir_iz")], then="n110")
N(d, "h_y", NAR, "Kâse istersin; homurtu yükseliyor. ‘Konuk önce,’ dersin, sesini yükseltmeden. Homurtu susuyor; Hagop kâseyi dolduruyor.", then="h_y2")
N(d, "h_y2", NAR, "Kâseyi yolcunun önüne bırakırsın; başını kaldırmaz, ama çorba ellerinden kaybolur. Döndüğünde oturduğu yer boş.",
  eff=[flag("flag_hizir_4"), trait("yigitlik", 4), cue("hizir_iz")], then="n110")
N(d, "h_k", NAR, "Payını korursun. Yolcu bir süre bekliyor; sonra kandil ışığının bittiği yerde karanlığa karışıyor. Boş yer soğuk kalıyor.", then="n110")
N(d, "n110", NAR, "Boş yer boş kalıyor; Hagop kimsenin oturmasına izin vermiyor.",
  route=[dict(cond=c_flag("flag_hizir_4"), next="n110a"), dict(cond=None, next="n110b")])
N(d, "n110a", NAR, "Kâsenin kenarında ince bir yeşil iplik kalmış; Hagop dokunmuyor.", then="n111")
N(d, "n110b", NAR, "Tabak dokunulmamış, ilk dilim soğumuş; Hagop yine de kaldırmıyor.", then="n111")
N(d, "n111", NAR, "Zeynep kemençeyi dizine bırakıyor. Peçenin kenarını düzeltmiyor; elleri ilk kez boşta.", then="n112")
N(d, "n112", ZEY, "Ahdin dördüncü satırı peçemi bağlamıştı. Sofra o düğümü gevşetti; inmesine, kimin önünde ineceğine ben karar vereceğim.", then="n113")
N(d, "n113", HAG, "Defter kapandı, evlat: kâr yok, açık yok. Artan iki yüz akçe sofranın ortağına yazıldı; ortak sensin.", eff=[gold(200)], then="n114")
N(d, "n114", NAR, "Kefiller kapılara dağılıyor; kandiller birer birer sönerken Kapı Yolu’nun ışığı sende kalıyor. Murad eşikte son kez duruyor.", then="n115")
N(d, "n115", NAR, "Defne kekik mürekkebini açıp kâğıdı dizine alıyor. Murad söyleyecek, Defne yazacak, buhar mühürleyecek.", then="n116")
N(d, "n116", MUR, "Evlat, bu mektubu sofradan kalkmadan söylüyorum; Defne yazıyor, buhar mühürlüyor. İlk kez taşıyıcısı da benim.", style="letter", then="n117")
N(d, "n117", MUR, "Üç yıl mektupla yönettim. Buna yöntem dedim; kaçıştı. Mektup soruya cevap vermez; sofra verir, bu gece verdi.", style="letter", then="n118")
N(d, "n118", MUR, "Altı kapı açıldı; altısı da bedelini sayarak karşıladı: han, unvan, kayık, sır, vakit, himaye. Ben hiçbirini sayamazdım.", style="letter", then="n119")
N(d, "n119", MUR, "Uyuyanlar kıpırdadılar; uyanmadılar. Şart yerine geldi, ahit değişmedi. Konsey bu farkı bizden önce biliyor.", style="letter", then="n120")
N(d, "n120", MUR, "Ahit demir gibi: tavı yoksa çatlar. Sofra su vermedir; çatlamadı. Su verilen demir kılıç da olur, mandal da: biçimi sen seç.", style="letter", then="n121")
N(d, "n121", MUR, "Göreme’nin kapısını üç yıl Taş Bekçi tuttu; son kilit bendeydi. Bu gece kilidi açık bıraktım.", style="letter", then="n122")
N(d, "n122", MUR, "Kapıdan geçen yükü taşır; eşikte duran yalnız tanık olur. Ben üç yıl eşikte durdum.", style="letter", then="n123")
N(d, "n123", MUR, "Artık bu kapıdan ben değil, sen geçeceksin. — M.", style="letter", eff=[cue("mektup_l9"), done("sp_56_kefil_sofrasi")])
