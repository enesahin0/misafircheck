# -*- coding: utf-8 -*-
"""Karakter derinlik katmanı — Katman B (Konsey yüzleri + bölge karakterleri), Katman C (kameo) ve Hızır.
Tümü [Ö]. Alanlar A katmanından kısadır: fn, ans, ans_txt, blind, want, need, lie, ghost, tactics, tells, sig, sample, beats."""

B = {}


def card(tier, fn, ans, ans_txt, blind, want, need, lie, ghost, tactics, tells, sig, sample, beats, arc="", flaw="", secret=None):
    return dict(tier=tier, fn=fn, ans=ans, ans_txt=ans_txt, blind=blind, want=want, need=need, lie=lie, ghost=ghost,
                flaw=flaw, secret=secret, arc=arc, beats=beats, tactics=tactics, tells=tells, sig=sig, taboo=[], sample=sample)


# ------------------------------------------------------------------ Konsey yüzleri
B["npc_mahmut"] = card("B", "Konsey yüzü · Ruhsat", "Usul", "Usul beni de, düzeni de korur.",
    "Usul, kimin adına işlediğini sormayı unutturur.",
    "Emri usulüne uygun yerine getirmek.", "Vicdanının sesine kulak vermek (tanıklık).", "Usul beni korur.",
    "Küçük bir ‘hayır’ın bedelini bir komşusunda gördü; o günden sonra ‘usulen’ konuşur.",
    ["‘Usulen’ der ve kırmızı muma bakar", "Resmî ve kibar; kendi kararı gibi sunmaz"], ["Mumun kokusundan hoşlanmaz, burnunu çeker"],
    ["usulen"], ["Usulen bakacağız, yalnızca usulen — kimse suçlanmıyor.", "Bu benim kararım değil, yolcu; benim işim yalnızca okumaktır."],
    [(1, "sahne", "Ruhsat Heyeti Kâtibi: Hagop’un hanına ilk ziyaret, ‘usulen’"),
     (6, "sahne", "Kapı Taşı gecesi: Hatice’nin karşısında susar"),
     (50, "sahne", "Han Kanunu: Zümrüt’ün ön bildirimini okur"),
     (58, "sahne", "Tanıkların Sofrası: ‘Usulen tanık olacağım; ama usul de insan yapımıdır’")],
    arc="Sıradan memurdan tanığa", flaw="Sorumluluğu usule devretmek")

B["npc_rifat"] = card("B", "Konsey yüzü · Kızıl Ölçü", "Ölçü", "Ölçü herkese aynıysa adalet de aynıdır.",
    "Adil ölçü ile tek ölçüyü karıştırır; kefe, tartılanı görmez.",
    "Pazarı tek ölçüyle ‘adil’ kılmak.", "Adil ölçünün tek ölçü olmadığını görmek.", "Ölçü herkese aynıysa adalet de aynıdır.",
    "Pazarda dolandırılmış bir esnafın çocuğu; ‘ölçü’ onun intikamıdır.",
    ["Madde madde konuşur, her şeyi numaralandırır", "Kefeye bakar, kişiye bakmaz"], ["Parmakla sayar"],
    ["madde"], ["Birinci madde: ölçü bellidir. İkinci madde: ölçüye itiraz usulü bellidir.", "Üçüncü madde: kefe boşken de tartılır; adalet boşluğu da ölçer."],
    [(8, "sahne", "Ankara pazarında Kızıl Ölçü tebliği"), (10, "sahne", "Kızıl Ölçü: Süleyman’la karşılaşma"),
     (51, "sahne", "Ahi Terazisi: ölçü ile emek"), (60, "sahne", "İddia: ölçüyü savunur")],
    arc="Katı → ölçüsünü sorgulayan", flaw="Sayarken insanı kaçırır")

B["npc_hacibekir"] = card("B", "Konsey yüzü · Borç", "Borç", "Borç bir hayırdır; insanı bağlar, bağlanan düşmez.",
    "Bağlanan insan düşmez ama kımıldayamaz de.",
    "Borçla insan tutmak; tekne ağını korumak.", "Defteri yanınca ne kaldığını görmek.", "Borç bir hayırdır, insanı bağlar.",
    "Kendi babası borç yüzünden her şeyini yitirdi; ‘kimse bir daha çıplak kalmasın’ der.",
    ["Nasihatle başlar, tehditle biter; ‘evladım’", "Babacan görünür"], ["Tespih çekerken tehdit eder"],
    ["evladım"], ["Evladım, borç bir iptir; ip tutarsa kimse düşmez.", "Hayırla başladık, hayırla bitirelim; yalnız imzayı atmadan kalkma."],
    [(15, "sahne", "Samsun Limanı: tekne ağası"), (18, "sahne", "Borç Kayıkları: Temel’in defteri"),
     (21, "sahne", "Pruva Kutusu: rıza ile borç karşı karşıya"), (52, "sahne", "Rıza Kayığı: defterin kaderi")],
    arc="Defter → defteri kaybeden", flaw="İnsanı kayda çevirir")

B["npc_rustem"] = card("B", "Konsey yüzü · Sigorta", "Sigorta", "Riski yayarım; güveni ucuzlatırım.",
    "Primi, başkasının uykusuyla öder; ucuzlatılan şey güven değil, kefildir.",
    "Riski yaratıp sigortasını satmak.", "Hesabın kendi aleyhine döndüğünü görmek.", "Güven pahalı bir maldır; ben ucuzluyorum.",
    "Matteo’dan satın aldığı harita kopyasıyla ilk büyük riskini yarattı; ‘icat’ ettiği korkuya bağımlı.",
    ["Her cümleye bir fiyat ekler", "Korkunca aşırı kibarlaşır"], ["Para sayar gibi parmak ovuşturur"],
    ["prim"], ["Güven mi? Güven pahalı bir mal, dostum; ben ucuzluyorum — primi yalnızca simgesel.", "Korkulacak bir şey yok; korkmak için de sigorta var, hem ucuz."],
    [(24, "sahne", "Kızıl Mühür: adını söyler; Konsey’i ifşa eder (R4)"), (27, "sahne", "Gülek Hanı: Belkıs’la sır ↔ sigorta"),
     (28, "sahne", "Bağ Bozumu: F1 sahte mektubu meydanda okur"), (40, "sahne", "Mezat: Matteo’yla yüz yüze"),
     (60, "sahne", "İddia: Üç Damga Sigortası savunması")],
    arc="Satıcı → müflis", flaw="Korkuyu satarak yaşamak")

B["npc_nusret"] = card("B", "Konsey yüzü · Şifaiye", "Huzur", "Hastalarımız huzurla yatıyor; huzur da bir hizmettir.",
    "Huzur, sorulmamış sorunun sessizliğidir.",
    "Hastaların ‘huzur’unu savunmak; kayıtlarını düzenli tutmak.", "Eksik söylemenin de yalan olduğunu kabul etmek.", "Eksik söylemek yalan değildir.",
    "Bir hastasını ‘usulüne uygun’ yatağa yazdı; sonra adını unutamadı.",
    ["Hukuk terimleriyle kendini haklı çıkarır", "Yumuşak konuşur"], ["Gözlüğünü silerek zaman kazanır"],
    ["hukuken"], ["Hukuken kimse yatağa zorlanmadı; huzur da bir hizmettir.", "Yalan söylemedim, efendim; yalnızca her şeyi söylemedim."],
    [(32, "sahne", "Büyük Koğuş: ‘huzur’ turu"), (54, "sahne", "Vaktin Feneri: Kostas’ın kaydı"),
     (57, "sahne", "Muhakeme Çağrısı: hakim"), (61, "sahne", "Muhakeme II: safını değiştirir")],
    arc="Vicdanlı suç ortağı → tanık", flaw="Eksik söylemek")

# ------------------------------------------------------------------ Bölge karakterleri (B) ve kameo (C)
B["npc_boz_omer"] = card("B", "Rakip-dost · Kefilsizlerin sözcüsü", "Sürü", "Kurt sürüden ayrılmaz; sürünün dışına güvenmek pahalıdır.",
    "Sürü dışını düşman saymak, sürüyü de küçültür.",
    "Bozkır Kurtları’nı (kefilsizleri) korumak.", "Sürüden başkasına da güvenmek.", "Kurt sürüden ayrılmaz.",
    "Kefilsiz bırakıldı; Karakaş’ın eski silah arkadaşıydı.",
    ["Kısa konuşur; yardımı borç yapmaz", "‘Sürü’ sözcüğüyle kimliği tanımlar"], ["Ateşe bakar, sana bakmaz"],
    ["sürü"], ["Kurt sürüden ayrılmaz; ayrılanı da sürü bulur.", "Yardımın borç değil. Borç yazarsan geri al."],
    [(14, "sahne", "Bozkır Geçidi: kefilsizlerin sözü"), (51, "sahne", "Ahi Terazisi: Süleyman’la"), (59, "sahne", "Karakaş’la Gece: eski dostla yüzleşme")],
    arc="Sürü → sürüyü genişletme", flaw="Güvensizlik")

B["npc_mehmet"] = card("C", "Gerçek-söyleyen · Borç Defteri", "Hesap", "Rakamlar yalan söylemez; yazılmayan sayfa da bir hesaptır.",
    "Yazdığı kadar görür; yazmadığını saklar.",
    "Defteri kâr-zarar dengesinde tutmak.", "Yazılmayan sayfayı da hesaba katmak.", "Rakamlar yalan söylemez.",
    "Kefilsiz aileleri deftere geçirirken adlarını hiç silmedi.",
    ["Her şeyi kâr-zarar ile özetler", "Rakamı sesli sayar"], ["Deftere yazmadığı şeyi saklar"],
    ["kâr"], ["Kâr-zarar basit: ödemediğim borç, yazmadığım şeydir.", "Altı ay önce Tuz Gölü’nde elli altı dirhem pamuk, bir adam, bir kayıp — hepsini saydım."],
    [(9, "sahne", "Bozkırın Borç Defteri: defterini açar"), (11, "sahne", "Konya Kervan Köprüsü: kâr-zarar"), (14, "sahne", "Bozkır Geçidi: L3’ü verir")],
    arc="Hesap → vicdan", flaw="Yazdığı kadar vicdanlı")

B["npc_sivas_dursun"] = card("B", "Usta · Anahtar ve sahte parça", "Örs", "Örs yalan söylemez; dövenin eli söyler.",
    "Dövdüğü sahte parçayı ‘zanaat’ saymak, örsün doğruluğunu bozar.",
    "Kızının düğünü ile ocağı arasında denge kurmak.", "Ocak ile düğün arasında seçim yapmak.", "Zanaat tarafsızdır; kullanılış kullananın sorumluluğudur.",
    "Ocağını kaybetmemek için bir kez sahte kalıp döktü; ‘örs yalan söylemez’ demek zorlaşır.",
    ["Az konuşur, çekiçle noktalar", "Cümleyi çekiç sesiyle bitirir"], ["Elini örse koyar, sonra konuşur"],
    ["örs"], ["Örs yalan söylemez. Dövenin eli söyler.", "Anahtarı ben döverim; kapıyı sen açarsın."],
    [(4, "sahne", "Anahtarı Kendin Döv: anahtarı öğretir"), (7, "sahne", "Han Gecesi: kefalet tanığı"), (42, "sahne", "Rehine: sahte parça seçeneği; L7’yi verir")],
    arc="Usta → tanık", flaw="Zanaatı tarafsız saymak")

B["npc_akdeniz_defne_kuzeni"] = card("B", "Dürüst tüccar · Rüstem’in rakibi", "Dürüst ticaret", "Pazarlık bir tokalaşmadır; kemiği kırarsan el kalmaz.",
    "Dürüst ticaret de kendi ağırlığını başkasına taşıtabilir.",
    "Rüstem’in sigortasına karşı dürüst pazar kurmak.", "Kuzeni Defne’ye de güvenmek.", "Dürüst pazarlık yetmeye yeter.",
    "Defne’nin gizli ağını dışarıdan görüp sormadı; şimdi suçluluk duyuyor.",
    ["Pazarlıkçı; koku üzerinden insan okur", "Mizahı keskin"], ["Burnuyla karar verir"],
    ["baharat"], ["Baharat yalan söylemez; kokusu karşındakinin niyetini taşır.", "Pazarlık bir tokalaşmadır: sıkıp bırakmazsan kemik kırılır."],
    [(22, "sahne", "Mersin Limanı: baharat haritası"), (24, "sahne", "Kızıl Mühür: Rüstem’e karşı"), (25, "sahne", "Şahmaran’ın Gözcüsü: Defne’nin notunu iletir"), (53, "sahne", "Sırrın Sofrası")],
    arc="Rakip → müttefik", flaw="Kuzenini sorgulamamak")

B["npc_akdeniz_kaya_kardesi"] = card("B", "Konukseverlik · Geçidin hafızası", "Konukluk", "Misafir üç gün sorulmaz; dördüncü gün ocağın bedelini söyler.",
    "Konukluk, gelmeyeni (kefilsizi) davet etmeyi unutturabilir.",
    "Geçidin hafızasını ve konukluk geleneğini korumak.", "Konukluğu Konsey’e karşı bir kefalet olarak görmek.", "Misafir kutsaldır; kapı kapanmaz.",
    "Kara Kış’ta geçidi açık tuttu; bunun bedelini oğlunun uykusu ile ödedi (söylemez).",
    ["Yavaş, hayvan benzetmeleri; ‘misafir’ sözcüğünü ciddiye alır"], ["Cevap vermeden önce hayvanın yelesini okşar gibi eliyle havayı sıvazlar"],
    ["misafir"], ["Misafir üç gün sorulmaz; dördüncü gün ocağın bedelini söyler.", "At yorulur, yol yorulmaz; misafir yorulursa ev utanır."],
    [(22, "sahne", "Mersin: Gülek yolu kılavuzu"), (23, "sahne", "Torosların Misafiri: Üç Gün Kanunu"), (53, "sahne", "Sırrın Sofrası: tanık")],
    arc="Gelenek → tanık", flaw="Kapıyı yalnız gelene açmak")

B["npc_ege_zeytin"] = card("B", "Hastabakıcı · Öfkeli", "Bakım", "Bakmak sevgidir; bakıp sormamak ise suskunluktur.",
    "Bakım, gerçeği bilmeyi ertelemek için sığınak olur.",
    "Hasan’ın ‘hastalığı’nın kaynağını bulmak.", "Öfkesini doğru yere yöneltmek.", "Bakmak, sormaktan iyidir.",
    "Üç yıl baktı, sormadı; ‘sormak suçmuş’ diyen çevreyle büyüdü.",
    ["İncir sunar; ses yükseltmez"], ["Kızınca elindeki işe daha dikkatli bakar"],
    ["incir"], ["Bir incir ye; sonra konuşuruz. Ben kızgınken ağzımdan çıkanlar sofraya yakışmaz.", "Üç yıl baktım. Üç yıl sormadım. Sormak suçmuş meğer."],
    [(29, "sahne", "Aydın Rıhtımı: Hasan’ın hikâyesi"), (31, "sahne", "Zeytin Sofrası: sessiz öfke"), (32, "sahne", "Büyük Koğuş: Hasan’ı görür"), (54, "sahne", "Vaktin Feneri")],
    arc="Bakım → tanıklık", flaw="Sormaktan kaçınmak")

B["npc_ankara_selma"] = card("B", "İşçi · Uyuyanın kızı", "Onur", "Dert anlatmam; iş anlatırım. İş onurdur.",
    "Onur, yardım istemeyi ağırlaştırır.",
    "Babasının yatak bedelini ödemek.", "Yardım kabul etmek.", "Dert anlatılmaz; iş yapılır.",
    "Babası uyuduğu gün annesi tiftiğe sarıldı; Selma ‘iş’ olarak büyüdü.",
    ["Yorgun ama neşeli; kumaş benzetmesi"], ["Elinden tiftik eksik olmaz"],
    ["tiftik"], ["Dert dediğin işin yanında durmaz; ben işi anlatırım, dert kendiliğinden anlaşılır.", "Tiftik gibi insan: taranmadan yumuşamaz."],
    [(8, "sahne", "Ankara Kalesi: tezgâhı"), (12, "sahne", "Hıdırellez: yan hikâye"), (14, "sahne", "Bozkır Geçidi"), (58, "sahne", "Tanıkların Sofrası: tanık")],
    arc="Onur → tanıklık", flaw="Yardım istememek")

B["npc_ferhat"] = card("B", "Gizli yol · Hayalet Kadırga", "Gizli yol", "Fenersiz geçmek için feneri iyi bilmek gerek.",
    "Gizli yolda herkes kefilsizdir; görünmezlik de bir tekeldir.",
    "Murad’ın deniz ağını sürdürmek; defterleri taşımak.", "Görünmezlikten çıkıp ad vermek.", "Fenersiz geçen, ışığı bilen kişidir.",
    "Kervancıydı; eski bir sis gecesi bir tayfasını kaybetti.",
    ["İşaret, fener, ses; az ve kısa"], ["Cümleleri fener sayısıyla bitirir"],
    ["fenersiz"], ["Fenersiz geçmek için feneri iyi bilmek gerek.", "Gece benim gündüzümdür. İki fener: tamam."],
    [(19, "sahne", "Sisteki Hayalet Kadırga: sınav"), (20, "sahne", "Seyir Defteri: gerçek"), (21, "sahne", "Pruva Kutusu: L4"), (52, "sahne", "Rıza Kayığı")],
    arc="Gölge → ad", flaw="Görünmezlik")

B["npc_yorgo"] = card("C", "Gölge liman tüccarı", "Gölge liman", "Kimsenin olmayan liman, herkesin yarısıdır.",
    "Gölge liman, bedeli görünmez kılar.",
    "Gölge liman ağını sürdürmek.", "Hikâyesinin gerçeğini söylemek.", "Korsanlık bitti; bitirdiğimi bilen yok.",
    "Eski bir korsan: adını silmek istedi; hikâyeler adının yerine geçti.",
    ["Şakacı, bol hikâye, abartılı; ciddileşince ad verir"], ["Hikâyesini her anlatışında bir gemi daha batırır"],
    ["bir keresinde"], ["Bir keresinde bir donanmayı tek bir fenerle yönlendirdim; donanma benden haber alamadı, ben de ondan.", "Korsanlığı bıraktım; bıraktığımı herkes bilmiyor — bu da ayrı bir iş."],
    [(30, "sahne", "Donanma Tedariki"), (35, "sahne", "Deniz İttifakı: Kurnazlık kapısı")],
    arc="Korsan → tüccar", flaw="Gerçeği hikâyeye boğmak")

B["npc_hatice"] = card("C", "Kapıda bekleyen anne", "Sebat", "Bedelsiz iyiliğe güvenmem; bedeli söylenen iyiliği kabul ederim.",
    "Bekleyişi, yardımı geç kabule dönüştürebilir.",
    "Kızı Sedef’i geri almak.", "Yardımı bedelini bilerek kabul etmek.", "Kapı açılmaz; ben de gitmem.",
    "Kızını ‘aile kefili’ olarak mum mührüne bastıran düzene karşı her sabah kapıda bekler.",
    ["Kısa, yorgun; küçük ayrıntılardan konuşur; kızını şimdiki zamanda anlatır"], ["Şalının ucunu elinde döndürür"],
    ["Sedef"], ["Sedef bu sabah da uyuyordu; ben gene şalımı kalınlaştırdım.", "Bana iyilik yapacaksan bedelini söyle; bedelsiz iyiliğe sırtım dönük."],
    [(6, "sahne", "Kapı Taşı: Mahmut’un karşısında bekleyişi"), (58, "sahne", "Tanıkların Sofrası: tanıklığa gelir")],
    arc="Bekleyiş → tanıklık", flaw="Güvensizlik")

B["npc_nuri"] = card("B", "Söylenti tüccarı", "Söylenti", "Her taraf bir söylentiye muhtaçtır; ben satıcıyım.",
    "İki tarafa satan, iki tarafın da güvenini yitirir.",
    "Her masada bilgi satmak.", "Tarafını seçmek.", "Söylenti kimseye ait değildir.",
    "Bir söylentinin yüzünden bir komşusu zarar gördü; sonra hiçbir söylentiyi geri alamadı.",
    ["Fısıltı, yarım cümle, ‘duydum ki’"], ["Etrafı kontrol eder; sözün sonunu yutar"],
    ["duydum ki"], ["Duydum ki… yok, söylememeliyim. Ama sen duydun, ben söylemedim.", "Bir tarafa sattığım şeyi öbür tarafa da satarım; sır diye bir şey kalmaz, fiyat kalır."],
    [(36, "sahne", "Galata’ya İniş: fısıltılar çarşısı"), (41, "sahne", "Gölge’nin Yüzü"), (55, "sahne", "Kefalet Bedesteni"), (57, "sahne", "Muhakeme Çağrısı")],
    arc="Muhbir → taraf seçen", flaw="Tarafsızlık adı altında kaçış")

B["npc_marmara_hagop_kuzeni"] = card("B", "Han-hub · Dedikoducu", "Cömertlik", "Her şeyin bir fiyatı vardır — bu çorbanın dışında.",
    "Cömertlik, bedeli kendi cebinden ödeyene yük olur.",
    "Hanı geçindirmek; Hagop’la aynı sözü taşımak.", "Fiyatını sormadan vermek.", "Her şeyin bir fiyatı vardır.",
    "Aile hanından Galata’ya taşındı; ‘fiyat’ sözcüğüne sığındı.",
    ["Dedikoducu şakacı; fiyat söyler, sonra bedava verir"], ["Tezgâhtan çıkarken eline bir şey tutuşturur"],
    ["fiyatı"], ["Her şeyin bir fiyatı vardır, canım. Bu çorbanın dışında.", "Hagop’a selam söyle; fiyatını sorma."],
    [(36, "sahne", "Galata’ya İniş: hanında karşılar"), (41, "sahne", "Gölge’nin Yüzü: tanık"), (55, "sahne", "Kefalet Bedesteni"), (58, "sahne", "Tanıkların Sofrası: ev sahibi")],
    arc="Dedikodu → ev sahipliği", flaw="Fiyat sözcüğüne sığınmak")

# ------------------------------------------------------------------ Hızır (sessiz tanık)
B["trv_yesil_dervis"] = dict(
    tier="H", fn="Tanık (sessiz) · Hızır izi", ans="Tanıklık",
    ans_txt="(Konuşmaz.) Tanıklık eder; bedeli göstermeye yardım eder, yerine ödemez.",
    blind="—", want="—", need="—", lie=None, ghost="—", flaw="—", secret=None,
    arc="Düz (dört iz: P1, P17, P34, P56)",
    beats=[(1, "sahne", "Yeşil Derviş han kapısında; ocağın yanında bir bardak çay bırakır"),
           (17, "sahne", "Er Meydanı: kalabalıkta bir an gözüne çarpar"),
           (34, "sahne", "Yedi Uyurlar masalı: kıssanın bir sözcüğünü tamamlar"),
           (56, "sahne", "Kefil Sofrası: sofrada boş bir yer bırakır")],
    tactics=["Konuşmaz; yalnız iz bırakır (çay, ayak izi, eksik bir yer)"], tells=["Hiçbir sahnede ikinci kez aynı yerde görünmez"],
    sig=[], taboo=["Konuşmak; açıklanmak"], sample=[],
)
