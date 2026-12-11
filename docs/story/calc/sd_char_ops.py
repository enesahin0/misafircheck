# -*- coding: utf-8 -*-
"""Karakter katmanı — düetler (DYADS), uzak varlık kanalları (CHANNELS), kilit sahne kipleri (SCENES), kip tanımları (MODES).
Tümü [Ö] tasarım. Perde numaraları ve kimlikler build_char.py ile gerçek veriye karşı denetlenir."""

# ---------------------------------------------------------------- varlık kuralı (en uzun sahne-dışı boşluk, Perde)
GAP_RULE = {"A-çekirdek": 8, "A-kefil": 14, "B": 20}
PRE_RULE = 10          # A-çekirdek için: ilk ‘silüet’ (kanal/mektup) bu Perde’den geç olamaz; sahneye dek aralık ≤ 10
NEW_PER_PERDE_MAX = 4  # bir Perde’de en çok 4 yeni isimli karakter girer (3’ten fazlası uyarıdır)
NEW_PER_KISIM_MAX = 6

# ---------------------------------------------------------------- kip tanımları
MODES = [
    dict(id="ikili", ad="İkili (Gezgin ↔ NPC)", ne="Bir NPC ile birebir; varsayılan kip.",
         kural="Her sahnenin tek amacı + tek engeli olur; seçenekler ton etiketli; sahne sonunda bir değer döner.",
         json="Ardışık düğümler; `speaker` = npcId | `narrator`; seçenekte `tone`.", pay="tüm sahnelerin ≈ %55–60’ı"),
    dict(id="tanık", ad="Tanıklı ikili (NPC ↔ NPC, Gezgin tanık)", ne="İki NPC birbirine konuşur; oyuncu dinler, en çok bir müdahale seçeneği vardır.",
         kural="İki ucun *farklı ve çatışan* amacı olur (düet kartı); müdahale sahneyi durdurmaz, yalnız sonu değiştirir.",
         json="Dialog düzeyinde `mode:\"tanik\"`; düğümde `listener` (karşı NPC); müdahale = tek `choices` düğümü.", pay="≈ %12–15"),
    dict(id="topluluk", ad="Topluluk (≥ 3 konuşan)", ne="Üç ya da daha çok kişinin konuştuğu masa/meclis sahnesi.",
         kural="Ekranda en çok 3 portre; her konuşanın bir amacı; ≥ 7 NPC’li sahnede *koro kuralı*: herkese en çok 1 satır.",
         json="`mode:\"topluluk\"`; düğümde `speaker` + isteğe bağlı `with:[npcId]` (ekranda kalanlar).", pay="≈ %10–12"),
    dict(id="solo_ic", ad="Solo — iç ses (Gezgin)", ne="Karar öncesi nefes: Gezgin kendi kendine konuşur.",
         kural="2. tekil şimdiki zaman; en çok 6 düğüm; seçenekler dört tonun iç seslerini taşır.",
         json="`speaker:\"narrator\"`; seçenek `tone` + `voice:\"merhamet|kurnazlik|yigitlik|hikmet\"`.", pay="≈ %6–8"),
    dict(id="solo_belge", ad="Solo — mektup/belge", ne="Yazarın sesi (Murad, Zümrüt tebliği, defter sayfası).",
         kural="Başlık-tarih-imza biçimi; ≤ 120 sözcük; yazarın sesi (zanaat benzetmesi / resmî dil); metin ekranda görünür.",
         json="`speaker:\"doc:<yazarNpcId>\"`; efekt `show_document` (mektup defterine düşer).", pay="≈ %4–5"),
    dict(id="solo_mono", ad="Solo — monolog", ne="Bir NPC konuşur; oyuncu dinler (itiraf, savunma, masal).",
         kural="≤ 150 sözcük; seçenek yok ya da yalnız ‘Devam’; ortasında *oyuncunun bakışını* anlatan bir narrator satırı.",
         json="Ardışık düğümlerde aynı `speaker`; `mode:\"solo\"`.", pay="≈ %2–4"),
    dict(id="koro", ad="Koro / kalabalık", ne="Festival, pazar, meclis arkası; anonim satırlar.",
         kural="Kişi başı en çok 1 satır, ≤ 60 krk; adı olmayan konuşan ‘bir kervancı’ gibi etiketlenir.",
         json="`speaker:\"crowd\"` + `tag` (örn. ‘Bir çocuk’).", pay="≈ %3"),
]
MODE_IDS = [m["id"] for m in MODES]

# ---------------------------------------------------------------- düetler
D = lambda i, a, b, clash, a_obj, b_obj, tone, scenes: dict(id=i, a=a, b=b, clash=clash, a_obj=a_obj, b_obj=b_obj, tone=tone, scenes=scenes)
DYADS = [
    D("d_hagop_mahmut", "npc_hanci_hagop", "npc_mahmut", "Söz ↔ Usul", "Mahmut’u eşikte tutup Kapı Taşı’ndan söz etmemek", "Hanı ‘usulen’ aramak ve kayıt almak", "kuru komedi", [2, 6]),
    D("d_hatice_mahmut", "npc_hatice", "npc_mahmut", "Bekleyiş ↔ Usul", "Kızını görmek; Mahmut’tan söz koparmak", "Hatice’yi usulen geri çevirmek", "sessiz suçluluk", [6]),
    D("d_hagop_murad", "npc_hanci_hagop", "npc_murad", "Kalan ↔ Giden", "‘Neden gittin?’ yanıtını almak", "Affı istemeden sözü hatırlatmak", "eski dostların yarım cümlesi", [56, 62, 63]),
    D("d_murad_zumrut", "npc_murad", "npc_zumrut", "Tek yük ↔ Güvence", "Hatanın sahibinin kim olduğunu söylemek", "Hatayı kurumdan ayırmak", "iki ağır sessizlik", [61, 62]),
    D("d_zumrut_karakas", "npc_zumrut", "npc_karakas", "İyi niyet ↔ Düzen", "Karakaş’ın sadakatini sınırsız tutmak", "Borcunu ödemek ama soru sormamak", "emir ve boşluk", [39, 42, 57, 61]),
    D("d_karakas_omer", "npc_karakas", "npc_boz_omer", "Düzen ↔ Sürü", "Ömer’i geri döndürmek, davayı kapatmak", "Eski dosta ‘nöbeti bırak’ dedirtmek", "eski silah arkadaşlarının suskunluğu", [59]),
    D("d_karakas_murad", "npc_karakas", "npc_murad", "Muhafız ↔ Mühürdar", "Murad’ı teslim etmek zorunda olduğunu söylemek", "Karakaş’ın sessizliğini bozmak", "gece, eski kervan", [48, 61]),
    D("d_matteo_kerem", "npc_matteo_conti", "npc_kerem", "İkinci şans ↔ Küçük ihanet", "Kerem’in yalanını görüp kapıyı kapatmamak", "Matteo’dan bilgi alıp kendini ele vermemek", "iki şakacının gerilimi", [29, 36]),
    D("d_matteo_rustem", "npc_matteo_conti", "npc_rustem", "Telafi ↔ Sigorta", "Haritanın bedelini ödeyip borcunu kapatmak", "Matteo’yu sigortalı ortağa çevirmek", "cömert görünen tehdit", [40]),
    D("d_matteo_emine", "npc_matteo_conti", "npc_marmara_emine", "Borçlu ↔ Kefil", "‘Hak ediyor muyum?’ sorusuna yanıt almak", "Kefaletin ağırlığını göstermek", "titiz, ölçülü", [37, 38, 40]),
    D("d_eleni_matteo", "npc_eleni", "npc_matteo_conti", "Özgürlük ↔ Defter", "Kimseye bağlanmamak", "İttifak kurup bağlayıcı bir kayıt yazmak", "iki sivri dil", [29, 35]),
    D("d_eleni_nusret", "npc_eleni", "npc_nusret", "Gemi ↔ Koğuş", "Kostas’ı koğuştan çıkarmak", "‘Huzur’ savunmasını sürdürmek", "sıkıştırma ve kibar kaçış", [32, 33, 34, 54]),
    D("d_suleyman_rifat", "npc_ankara_ahi", "npc_rifat", "Emek ↔ Ölçü", "İcazeti ruhsattan ayırmak", "Tek ölçüyü pazarda yürütmek", "yavaş atasözü ↔ madde madde", [8, 10, 51]),
    D("d_temel_bekir", "npc_karadeniz_temel", "npc_hacibekir", "Rıza ↔ Borç", "Tekneyi defterden çıkarmak", "Temel’i nasihatle bağlı tutmak", "babacan tehdit ↔ mizah", [15, 18, 21, 52]),
    D("d_belkis_rustem", "npc_belkis", "npc_rustem", "Sır ↔ Sigorta", "Şahmaran sırrını vermemek", "Sırrı sigortalanabilir mal yapmak", "fısıltı ↔ pazarlık", [27]),
    D("d_selin_rustem", "npc_akdeniz_defne_kuzeni", "npc_rustem", "Dürüst ticaret ↔ Sigorta", "Rüstem’in primini pazar önünde çürütmek", "Selin’i ucuzluğuyla susturmak", "pazar meydanı", [24, 28]),
    D("d_ayse_defne", "npc_ege_zeytin", "npc_defne", "Öfke ↔ Yarım yanıt", "Hasan hakkında gerçeği almak", "Sırrı korumak ama Ayşe’yi yaralamamak", "sessiz öfke ↔ sessiz kaçınma", [31, 32]),
    D("d_kerem_nuri", "npc_kerem", "npc_nuri", "Yazan ↔ Söyleyen", "Nuri’nin bilgisini kendi lehine kullanmak", "Kerem’i iki yönlü satmak", "iki yarım doğru", [36, 41]),
    D("d_kirkor_nuri", "npc_marmara_hagop_kuzeni", "npc_nuri", "Cömert ↔ Satıcı", "Fısıltıları han masasında yumuşatmak", "Kirkor’dan bilgi koparmak", "dedikodunun iki yüzü", [36, 41, 55]),
    D("d_defne_murad", "npc_defne", "npc_murad", "Bakıcı ↔ Hasta", "Murad’ı gelmeyecek kadar korumak", "Defne’yi yükten kurtarmak", "şefkat ve inat", [44, 45, 46, 47, 48, 49]),
    D("d_suleyman_omer", "npc_ankara_ahi", "npc_boz_omer", "Kural ↔ Kefilsiz", "Lonca kuralını korumak", "Kefilsizlere geçit/ocak açtırmak", "iki sert yüz", [14, 51]),
]

# ---------------------------------------------------------------- uzak varlık kanalları (sahne-dışı varlık)
# form: damla | not | belge | haber | nesne | söylenti | tanık ; via: o Perde’de sahnede olan taşıyıcı NPC (damla için None = han köşesi)
C = lambda p, who, form, via, gist: dict(p=p, who=who, form=form, via=via, gist=gist)
H = "npc_hanci_hagop"
CHANNELS = [
    # --- Hagop: Han Köşesi (her Kısım sonu hub damlası; Gezgin’in kararlarına karşılık verir ve kısa özet yapar)
    C(14, H, "damla", None, "Han Köşesi 1: Ankara dönüşünü sorar; Kısım 2 kararlarına tek cümleyle karşılık verir; özet."),
    C(21, H, "damla", None, "Han Köşesi 2: Karadeniz’den gelen kuru balık; ‘bedeli söyle’ öğüdü."),
    C(28, H, "damla", None, "Han Köşesi 3: sahte mektup söylentisi han masasında; han defterinden bir satır gösterir (kuyruksuz ‘ğ’ — F2 için adil ipucu)."),
    C(35, H, "damla", None, "Han Köşesi 4: Koğuş’u duyunca sessiz kalır, çaydanlığı unutur (sessizlik = tepki)."),
    C(42, H, "damla", None, "Han Köşesi 5: Rehine sonrası ‘kapı açık kalır’ der; hata payı bırakmaz."),
    C(49, H, "damla", None, "Han Köşesi 6: Göreme dönüşü; Murad’ın adını ilk kez yüksek sesle söyler (sır/kefalet farkı)."),
    # --- Defne
    C(18, "npc_defne", "not", "npc_karadeniz_zeynep", "Tonik şişesinin mantarına sarılı kekik notu: ‘Sedef iyi. Sen? — D.’ Yokluğu bir ipucudur."),
    C(25, "npc_defne", "haber", "npc_akdeniz_defne_kuzeni", "Selin, kuzeni Defne’nin gönderdiği baharat poşetini uzatır: ‘Karnını doyur, ahit sonra.’"),
    C(37, "npc_defne", "not", "npc_matteo_conti", "Matteo, Defne’nin notunu getirir: ‘Konuşmadığım şeyler için özür. Bir gün hepsini anlatırım.’"),
    # --- Matteo (sahneye dek ‘silüet’)
    C(9, "npc_matteo_conti", "nesne", "npc_mehmet", "Mehmet’in defterinde ‘Conti ve Ortakları’ satırları: Venedik kâğıdı, Murad’ın rotaları — adı ilk kez."),
    C(17, "npc_matteo_conti", "söylenti", "npc_kerem", "Er Meydanı’nda Kerem’in aktardığı söylenti: ‘Venedikli haritacı hâlâ borcunu ödüyor.’"),
    C(24, "npc_matteo_conti", "nesne", "npc_rustem", "Rüstem’in odasında Murad’ın rota haritasının kopyası; kenarında Conti işareti."),
    C(28, "npc_matteo_conti", "belge", "npc_rustem", "F1: ‘Matteo’nun itiraf mektubu’ — gerçek günaha sahte satırlar eklenmiş; adı suçlanır, yüzü yok."),
    C(56, "npc_matteo_conti", "haber", H, "Kefil Sofrası’nın erzağı: Matteo’nun kervanları ‘borç yazılmadan’ gelmiş."),
    # --- Zümrüt (sola yatık, ölçülü el yazısı; renk değil el: yeşil Murad/Hızır motifine ayrılmıştır)
    C(2, "npc_zumrut", "belge", "npc_mahmut", "Mahmut’un tebliğinin altında sola yatık, ölçülü bir paraf; kırmızı mumun altında; ad yok."),
    C(10, "npc_zumrut", "belge", "npc_rifat", "Kızıl Ölçü tebliğinde aynı el; Rıfat ‘Başkâtiplik’ten söz eder, ad yok."),
    C(18, "npc_zumrut", "belge", "npc_hacibekir", "Bekir’in sözleşmesinin son sayfasında aynı paraf; ‘onay’ satırı."),
    C(24, "npc_zumrut", "belge", "npc_rustem", "Rüstem’in prim cetvelinde aynı el: ‘Başkâtip onayladı’ (R4: Konsey adı açılır)."),
    C(32, "npc_zumrut", "belge", "npc_nusret", "Şifaiye kayıt defterinin kapağında aynı paraf; Nusret ‘Başkâtip’ten söz eder."),
    C(36, "npc_zumrut", "belge", "npc_nuri", "F2’nin muhatabı: mektup ‘Zümrüt Hatun’a’ yazılmıştır; ad ilk kez söylenir."),
    C(46, "npc_zumrut", "belge", "npc_murad", "Ahit Metni’nin 5. satırı (‘bütün aç doyana dek’) aynı elle yazılmış: hatanın sahibi belli olur."),
    C(50, "npc_zumrut", "belge", "npc_mahmut", "Han’a gelen ‘Büyük Muhakeme’ ön bildirimi; aynı el; Mahmut okur."),
    C(53, "npc_zumrut", "belge", "npc_belkis", "Sırrın Sofrası’na gelen ikinci tebliğ: Belkıs’a ‘ahitten çekilme’ teklifi; aynı el."),
    # --- Karakaş
    C(22, "npc_karakas", "belge", "npc_akdeniz_defne_kuzeni", "Mersin’de ‘Kefilsiz Avı’ emri, ‘M.-başı K.D.’ imzalı; Selin duvardan söker."),
    C(31, "npc_karakas", "belge", "npc_ege_zeytin", "Efes’e giden muhafız raporu: ‘tonik sandıkları izlensin’; imza K.D."),
    C(36, "npc_karakas", "söylenti", "npc_nuri", "Nuri: ‘Muhafız-başı İstanbul’da; kimseyle konuşmuyor’ — ilk kez bir yüz verilir."),
    C(52, "npc_karakas", "belge", "npc_hacibekir", "Bekir’in kapısındaki muhafız nöbet cetveli: ‘K.D. denetledi’."),
    # --- Kerem
    C(23, "npc_kerem", "not", "npc_akdeniz_kaya_kardesi", "Gülek yolundaki han duvarında Kerem’in fazla ayrıntılı yol notu; Ali gösterir."),
    C(47, "npc_kerem", "haber", "npc_matteo_conti", "Matteo: ‘Kerem Galata’dan ayrıldı’ — son notu: ‘Af dilemek için geç mi?’"),
    C(54, "npc_kerem", "belge", "npc_nusret", "Şifaiye makbuzu: Hümeyra’nın yatak bedeli hâlâ ödeniyor; ödeyen ‘Gölge’."),
    # --- Eleni
    C(43, "npc_eleni", "haber", "npc_defne", "Kapı Yolu’nda ışık işareti: Eleni’nin iki gemisi Ege kıyısında fener yakar."),
    C(49, "npc_eleni", "nesne", "npc_murad", "Pusula çarkı için Eleni’nin gelgit çizelgesi; Murad ‘Vakit’ dişlisini ona göre ayarlar."),
    # --- Zeynep (ulak; taşıyıcılığı kanalın kendisidir)
    C(1, "npc_karadeniz_zeynep", "haber", H, "Peçeli ulak Hagop’a zarfı bırakmıştır; yüzü görülmez, adı yok."),
    C(35, "npc_karadeniz_zeynep", "haber", "npc_eleni", "L6 Eleni’nin elindedir: ‘peçeli bir kadın bıraktı, adını vermedi’."),
    C(42, "npc_karadeniz_zeynep", "haber", "npc_sivas_dursun", "L7 Dursun’un elindedir: ‘peçeli ulak bıraktı; bir şarkı mırıldanıyordu’."),
    C(49, "npc_karadeniz_zeynep", "haber", "npc_defne", "Göreme kapısında bekleyen peçeli ulak; yüzü hâlâ örtülü."),
    C(14, "npc_karakas", "söylenti", "npc_boz_omer", "Boz Ömer: ‘Muhafızların başındaki adam konuşmaz; emir verir. Bir zamanlar aynı ateşin başında oturduk.’ Ad yok."),
    C(14, "npc_karadeniz_zeynep", "haber", "npc_mehmet", "L3’ü Mehmet’e ‘peçeli bir kadın’ bırakmıştır; bir yaylı şarkıyı mırıldanıp kaybolmuş."),
    # --- Kefiller ve diğer bölge yüzleri
    C(21, "npc_ankara_ahi", "nesne", "npc_ferhat", "Pruva Kutusu’nun kilidi Ankara usulü ‘ahi düğümü’yle bağlı; Ferhat: ‘Ankaralı usta yollamıştı’."),
    C(35, "npc_ankara_ahi", "belge", "npc_matteo_conti", "Galata lonca ilanında Ahi Baba’nın Rıfat’a cevabı: ‘İcazet ruhsat değildir.’"),
    C(42, "npc_ankara_ahi", "nesne", "npc_sivas_dursun", "Dursun’un çekicinin sapında Ankara Ahi damgası: çıraklığını Süleyman’ın yanında görmüş."),
    C(49, "npc_ankara_ahi", "nesne", "npc_murad", "Murad pusulanın ‘Emek’ dişlisini Süleyman’ın kefe terazisiyle denkleştirir."),
    C(30, "npc_karadeniz_temel", "haber", "npc_eleni", "Kuşadası’na Karadeniz’den kuru balık sandığı: ‘Rıza geri alınır, uşağum. — T.’"),
    C(41, "npc_karadeniz_temel", "haber", "npc_nuri", "Boğaz’da fenersiz geçen kadırga: Temel’in tayfası eşlik ediyor (Nuri anlatır)."),
    C(33, "npc_belkis", "nesne", "npc_eleni", "Kıyı Feneri Lensi’nin kutusunda Toros yılan-pulu şerit: ‘Kapıların ahdi tek ahittir.’"),
    C(44, "npc_belkis", "haber", "npc_murad", "Murad Belkıs’tan söz eder: ‘Mağara sözünü unutmaz; bir söz de ona.’"),
    C(47, "npc_marmara_emine", "nesne", "npc_murad", "Murad’ın belinde Emine’nin dokuduğu ‘kefalet kuşağı’; çözgüsü Kapalıçarşı usulü."),
    # --- Konsey yüzleri ve diğer B
    C(20, "npc_mahmut", "belge", "npc_ferhat", "Hayalet Kadırga seyir defterinin son sayfasında Ruhsat Heyeti onay mührü: Mahmut’un adıyla."),
    C(39, "npc_mahmut", "belge", "npc_zumrut", "Zümrüt’ün masasındaki dosya: Sivas kâtibi Mahmut’un ‘Kapı Taşı’ raporu."),
    C(50, "npc_rustem", "söylenti", "npc_hanci_hagop", "Hagop: ‘Prim toplayıcı Rüstem’in adamları han’a uğradı; kapıya bir ‘güvence’ levhası asmak istediler.’"),
    C(45, "npc_nusret", "belge", "npc_defne", "Defne’nin elindeki ‘evde bakım’ kâğıdı: Zehra Şifaiye defterinde ‘huzurlu’ yazılı ama adres hanesi bilerek boş bırakılmış; imza Nusret’in — Murad’ın yerini yazmamış (vicdanlı suç ortağının ilk izi)."),
    C(56, "npc_sivas_dursun", "nesne", "npc_hanci_hagop", "Sofra için Dursun’un dövdüğü demir kepçe; sapında ‘Örs yalan söylemez’ kazısı."),
    C(28, "npc_rifat", "belge", "npc_rustem", "Tarsus pazarı tebliği: ‘Kızıl Ölçü’ yeni madde; Rüstem sevinir."),
    C(43, "npc_rifat", "belge", "npc_defne", "Aksaray tüneli ağzında Kızıl Ölçü memurları: ‘ölçü dışı yük’ bahanesiyle yol kesmeye çalışırlar."),
    C(37, "npc_hacibekir", "belge", "npc_nuri", "İstanbul şubesinin borç defteri: Bekir’in imzası Galata’da da geçiyor."),
    C(33, "npc_boz_omer", "haber", "npc_eleni", "Bozkır’dan ateş haberi: kurtlar geçidi açık tutuyor; Eleni bir sinyal alır."),
    C(18, "npc_sivas_dursun", "haber", "npc_karadeniz_zeynep", "Dursun’un kızının düğün davetiyesi ocağın külüyle gelir: ‘düğünü ocak yüzünden erteledim’."),
    C(30, "npc_sivas_dursun", "nesne", "npc_eleni", "Dursun’dan Eleni’ye küçük bir çekiç: ‘anahtar usulü’ — kalıp hâlâ sahibinin."),
    C(38, "npc_akdeniz_defne_kuzeni", "söylenti", "npc_marmara_emine", "Galata’da bir baharatçı: ‘Mersinli kadının şifresi İstanbul’a ulaştı’."),
    C(41, "npc_akdeniz_kaya_kardesi", "haber", "npc_nuri", "Yörük göçerleri ‘misafir’ dedikleri kervanı Boğaz’a dek uğurlamış."),
    C(43, "npc_ege_zeytin", "haber", "npc_defne", "Ayşe’nin incir sandığı Göreme’ye gelir: ‘Hasan için tonik değil, soru gönderiyorum.’"),
    C(26, "npc_ankara_selma", "haber", "npc_akdeniz_defne_kuzeni", "Tiftik bohçası Gülek yolunda: babasının yatak bedeli son taksiti; Selin getirmiş."),
    C(40, "npc_ankara_selma", "not", "npc_nuri", "Kapalıçarşı mezadında tiftik şalı satışa çıkar: ‘babam için’ etiketi."),
    C(36, "npc_ferhat", "haber", "npc_matteo_conti", "Boğaz’da fenersiz kadırga haberi; Galata’da Matteo ve Nuri konuşur."),
    C(60, "npc_hatice", "tanık", "npc_nusret", "İddia salonunda Hatice’nin tanıklığı: mum mührüne basılan çocuk elinin tarifi."),
    C(58, "npc_mehmet", "belge", "npc_ankara_selma", "Tanıkların Sofrası’nda Mehmet’in defterinden ‘kefilsiz aileler’ listesi okunur."),
]


# ---------------------------------------------------------------- kilit sahne kipleri (Kısım başına ~5)
def S(p, mod, cast, shift, role, dyad=None, obj=None, note=""):
    return dict(p=p, mod=mod, cast=cast, shift=shift, role=role, dyad=dyad, obj=obj or {}, note=note)


SCENES = [
    # -------- K1
    S(1, "solo_ic", ["player"], "inkâr → merak", "iç ses; köken varyantı; pusulaya dokunma/dokunmama", note="Pusula ‘kimseye göstermem’ yalanını ilk kez sınar."),
    S(2, "tanık", ["npc_hanci_hagop", "npc_mahmut"], "güven → tedirginlik", "tanık + 1 müdahale (Kurnazlık/Merhamet)", dyad="d_hagop_mahmut", note="İkisi de asıl konuyu (Kapı Taşı) söylemez; Hagop bardağı doldurur."),
    S(6, "tanık", ["npc_hatice", "npc_mahmut"], "usul → vicdan", "tanık; Hatice’ye söz/eşya verme seçeneği", dyad="d_hatice_mahmut", note="Mahmut’un suskunluğu usulden vicdana ilk kayma."),
    S(7, "topluluk", ["npc_hanci_hagop", "npc_defne", "npc_sivas_dursun"], "yalnızlık → ortaklık", "katılır: avucunu basarsın",
      obj={"npc_hanci_hagop": "törene bedeli açıkça söyleterek yön vermek", "npc_defne": "gerginliği sakin tutmak", "npc_sivas_dursun": "anahtarı doğrulayıp az konuşmak"}, note="Her konuşan ‘rıza’ formülünün bir parçasını söyler."),
    S(3, "ikili", ["npc_defne"], "yabancı → yarı güven", "kaçamak yanıtları ayıklarsın; ‘Sedef’e bakmam lazım’", note="Defne’nin ilk tell’i: kızınca sessizleşir; kekikle ellerini meşgul eder."),
    S(4, "ikili", ["npc_sivas_dursun"], "usta → öğrenci", "göster-yapma sınavı; Dursun yardım etmez, gösterir", note="Zanaat dili: örs/çekiç; az konuşur."),
    # -------- K2
    S(8, "tanık", ["npc_ankara_ahi", "npc_rifat"], "gelenek → baskı", "tanık; Selma ve Kerem arka planda", dyad="d_suleyman_rifat", note="Atasözü ↔ madde madde."),
    S(9, "solo_belge", ["npc_mehmet"], "merak → ağırlık", "dinler: Borç Defteri sayfaları", note="Rakamlar konuşur; yazılmayan sayfa sezdirilir."),
    S(10, "topluluk", ["npc_rifat", "npc_ankara_ahi", "npc_kerem"], "tartışma → seçim", "katılır: Kızıl Ölçü kararı",
      obj={"npc_rifat": "tebliği madde madde kabul ettirmek", "npc_ankara_ahi": "icazeti ruhsata çevirmemek", "npc_kerem": "kimseyi kızdırmadan bilgi toplamak"}),
    S(12, "ikili", ["npc_defne"], "mesafe → yakınlık", "kalp 30: Kekik Kokusu", note="Şenlik Perde’si: çatışmasız (kishōtenketsu)."),
    S(12, "ikili", ["npc_kerem"], "tanıdık → dost", "kalp 30: Yol Notları", note="Kerem’in ‘ayrıntı çoğaltma’ tell’i ilk kez burada duyulur."),
    S(14, "solo_ic", ["player"], "yalnız → birlikte", "1. kırılma öncesi iç ses (dört ton)", note="Yalan: ‘tek geçerim’; alternatif: ‘birlikte geçerim’."),
    S(14, "topluluk", ["npc_boz_omer", "npc_ankara_ahi", "npc_ankara_selma", "npc_kerem", "npc_mehmet"], "ayrılık → geçit", "katılır: geçit kararı",
      dyad="d_suleyman_omer", obj={"npc_ankara_selma": "kurtlardan birine tiftik şal vermek (küçük cömertlik)", "npc_kerem": "konuşmayı not almak", "npc_mehmet": "kefilsiz sayısını hatırlatmak"}),
    # -------- K3
    S(16, "ikili", ["npc_karadeniz_zeynep"], "peçe → yarım yüz", "kalp 30: Peçenin Ardı"),
    S(18, "tanık", ["npc_karadeniz_temel", "npc_hacibekir"], "mizah → borç baskısı", "tanık; defterden ödeme seçeneği", dyad="d_temel_bekir"),
    S(20, "solo_belge", ["npc_ferhat"], "şüphe → gerçek", "dinler: Kadırganın Seyir Defteri", note="Ferhat’ın kısa, fener-sayılı cümleleri."),
    S(20, "ikili", ["npc_karadeniz_zeynep"], "sır → itiraf", "kalp 60: ‘ben getirdim’"),
    S(21, "topluluk", ["npc_karadeniz_temel", "npc_ferhat", "npc_hacibekir"], "borç → rıza", "katılır: Pruva Kutusu kararı",
      obj={"npc_karadeniz_temel": "rızayı geri almak", "npc_ferhat": "Pruva Kutusu’nu gizlilik içinde teslim etmek", "npc_hacibekir": "Temel’i nasihatle bağlamak"}),
    # -------- K4
    S(23, "ikili", ["npc_akdeniz_kaya_kardesi"], "yabancı → misafir", "Üç Gün Kanunu’nu ilk kez yaşar"),
    S(24, "tanık", ["npc_akdeniz_defne_kuzeni", "npc_rustem"], "pazarlık → ifşa", "tanık; Rüstem ‘Konsey’ der (R4)", dyad="d_selin_rustem"),
    S(24, "solo_ic", ["player"], "inanç → kuşku", "Konsey adı açıldı: iç ses; ‘Murad bunu biliyor muydu?’", note="R4 sonrası nefes; dört ton aynı cümleyi farklı yorumlar."),
    S(25, "ikili", ["npc_belkis"], "gözcü → paylaşım", "Şahmaran’ın Gözcüsü: sır ve bedel"),
    S(27, "tanık", ["npc_belkis", "npc_rustem"], "sır → yarım gerçek", "tanık + 1 müdahale", dyad="d_belkis_rustem"),
    S(28, "solo_belge", ["npc_rustem"], "güven → kuşku", "dinler/okur: F1 sahte mektup", note="Rüstem eliyle okunur; metin ekranda."),
    S(28, "topluluk", ["npc_akdeniz_defne_kuzeni", "npc_rustem", "npc_akdeniz_kaya_kardesi", "npc_karadeniz_zeynep"], "şenlik → şüphe", "katılır: sahte mektup meydanda",
      obj={"npc_akdeniz_defne_kuzeni": "mektubu doğrulatmak", "npc_rustem": "mektubu meydanda okutmak", "npc_akdeniz_kaya_kardesi": "misafirliğe dokunulmamasını sağlamak", "npc_karadeniz_zeynep": "L5’i sözsüz teslim etmek"}),
    # -------- K5
    S(29, "tanık", ["npc_eleni", "npc_matteo_conti"], "yabancı → ittifak adayı", "tanık; Kerem ve Ayşe arka planda", dyad="d_eleni_matteo"),
    S(31, "topluluk", ["npc_ege_zeytin", "npc_defne", "npc_eleni"], "öfke → yarım itiraf", "katılır", dyad="d_ayse_defne", obj={"npc_eleni": "araya girmeden Ayşe’yi tartmak"}),
    S(32, "solo_ic", ["player"], "temiz → dehşet → karar", "Büyük Koğuş: uyuyanlar kefil; ‘güvenmemek de bir bedel mi?’", note="Orta nokta; yalan ilk kez tersinden okunur."),
    S(32, "solo_mono", ["npc_nusret"], "temiz → dehşet", "dinler: ‘huzur’ turu", note="Her yatak numarası bir isimdir; Nusret rakam okur."),
    S(34, "solo_mono", ["npc_kerem"], "masal → hakikatin yarısı", "dinler: Yedi Uyurlar masalı (meddah)", note="Hızır sessiz; Kerem’in ayrıntıları çoğalır."),
    S(30, "ikili", ["npc_eleni"], "meydan okuma → ilk güven", "kalp 30: Fener Bekçisi; Kostas’ın adı ilk kez", note="Eleni’nin sivri dili; doğrudan sorar."),
    S(33, "ikili", ["npc_eleni"], "gurur → vakit", "kalp 60: Vakit; lensi ısıtırken konuşursunuz", note="Eleni teşekkür etmez; ‘kaç vakit?’ diye sorar."),
    S(35, "topluluk", ["npc_eleni", "npc_yorgo", "npc_matteo_conti"], "yalnızlık → ittifak", "katılır: Deniz İttifakı kararı",
      obj={"npc_eleni": "şartları kendi lehine bükmek", "npc_yorgo": "gölge limanı pazarlık nesnesi yapmak", "npc_matteo_conti": "kefaletini pazarlıkta ortaya koymak"}),
    # -------- K6
    S(36, "tanık", ["npc_matteo_conti", "npc_kerem"], "tanıdık → gerilim", "tanık; Gezgin ikisinin arasında yürür", dyad="d_matteo_kerem", note="Matteo ‘şaka’ yapar, Kerem ayrıntıyı çoğaltır."),
    S(37, "tanık", ["npc_matteo_conti", "npc_marmara_emine"], "borçlu → kefil adayı", "tanık → karar D08", dyad="d_matteo_emine"),
    S(40, "tanık", ["npc_matteo_conti", "npc_rustem"], "teklif → ret", "tanık; mezatta Rüstem Matteo’ya ‘sigortalı ortaklık’ sunar", dyad="d_matteo_rustem", note="Cömert görünen tehdit; Matteo defterini kapatır."),
    S(39, "ikili", ["npc_zumrut"], "düşman → ortaklık teklifi", "düşmanla masa; Karakaş sessiz üçüncü; karar D10"),
    S(41, "ikili", ["npc_kerem"], "dost → yüzleşme", "Gölge’nin yüzü; Nuri ve Kirkor arkada; karar D15"),
    S(41, "tanık", ["npc_kerem", "npc_nuri"], "ima → yüzleşme", "tanık; Nuri’nin bilgisi Kerem’in sırrına dokunur", dyad="d_kerem_nuri", note="İki yarım doğru; Gezgin müdahale ederse sahne kısalır."),
    S(42, "topluluk", ["npc_zumrut", "npc_karakas", "npc_nuri", "npc_sivas_dursun", "npc_matteo_conti"], "ümit → en dip", "katılır: karar D11",
      dyad="d_zumrut_karakas", obj={"npc_nuri": "iki yana satmak", "npc_sivas_dursun": "sahte parçayı vermeden önce vicdanla yüzleşmek", "npc_matteo_conti": "kefaletini önermek"}),
    S(42, "solo_ic", ["player"], "yalan geri döner", "Rehine sonrası: ‘yalnız yürürüm’ cümlesi; dört ton ona yanıt verir", note="En dip; yalan oyuncunun kendi sözcükleriyle tekrar edilir."),
    S(42, "solo_belge", ["npc_murad"], "kayıp → kapı", "okur: L7 ‘Eğer bunu okuyorsan sonuna geldin. Göreme.’", note="Dursun taşır; peçeli ulak bırakmıştır."),
    # -------- K7
    S(43, "ikili", ["npc_defne"], "güven → kırgınlık", "‘Gelmeni istedim ama inmeni istemedim’"),
    S(44, "ikili", ["npc_murad"], "kayıp → yüzleşme", "anahtar sahne", note="Alt metin: söyleyemediği cümleler; sözcük bulamama."),
    S(45, "ikili", ["npc_defne"], "sır → ortak yük", "kalp 60: Defne’nin Sırrı"),
    S(45, "tanık", ["npc_defne", "npc_murad"], "koruma → açılma", "tanık: Zehra konuşulur", dyad="d_defne_murad"),
    S(46, "solo_ic", ["player"], "yalan → hakikat", "kapak okunur: iç ses; Murad ve Defne tanık"),
    S(46, "solo_belge", ["npc_murad"], "hata → belge", "okur: Ahit Metni 5. satır", note="Sola yatık el (Zümrüt)."),
    S(47, "topluluk", ["npc_murad", "npc_matteo_conti", "npc_defne"], "plan → çıkar çatışması", "katılır: Sofranın Hesabı",
      obj={"npc_murad": "planı az sözle kurmak", "npc_matteo_conti": "sofranın hesabını yapmak", "npc_defne": "Murad’ın gücünü korumak"}),
    S(48, "tanık", ["npc_karakas", "npc_murad"], "eski dostluk → yarım çatışma", "tanık; Nuri’nin gözü", dyad="d_karakas_murad"),
    # -------- K8
    S(50, "ikili", ["npc_hanci_hagop"], "sır → kefalet", "Han Kanunu; Mahmut tanık"),
    S(51, "tanık", ["npc_ankara_ahi", "npc_boz_omer"], "kural → esneme", "tanık; Rıfat teraziyi tutar", dyad="d_suleyman_omer"),
    S(53, "topluluk", ["npc_belkis", "npc_akdeniz_defne_kuzeni", "npc_akdeniz_kaya_kardesi"], "sır → sofra", "katılır: Sırrın Sofrası",
      obj={"npc_belkis": "sırrın açılma bedelini tartmak", "npc_akdeniz_defne_kuzeni": "dürüst pazar için ağını sunmak", "npc_akdeniz_kaya_kardesi": "misafiri korumak"}),
    S(54, "tanık", ["npc_eleni", "npc_nusret"], "savunma → itiraf", "tanık: Kostas’ın yatak kaydı; Gezgin tek söz söyleyebilir", dyad="d_eleni_nusret", note="Kalp 90 sahnesi: Eleni ödemeyi birlikte yapmayı kabul eder."),
    S(55, "tanık", ["npc_marmara_hagop_kuzeni", "npc_nuri"], "tarafsızlık → taraf", "tanık: Kirkor Nuri’nin bilgisini yumuşatır; Nuri tarafını seçer", dyad="d_kirkor_nuri"),
    S(56, "topluluk", ["npc_hanci_hagop", "npc_murad", "npc_defne", "npc_ankara_ahi", "npc_karadeniz_temel", "npc_belkis", "npc_eleni", "npc_marmara_emine", "npc_karadeniz_zeynep"], "yalnızlık → altı kefil", "katılır: koro kuralı (her Kefil 1 satır)",
      obj={"npc_hanci_hagop": "ocağı açmak", "npc_murad": "çorbayı dağıtmak", "npc_defne": "uyuyanların nabzını izlemek", "npc_ankara_ahi": "emeğin sofrasını getirmek", "npc_karadeniz_temel": "rızayı kayıkla taşımak",
           "npc_belkis": "sırrın bir kısmını açmak", "npc_eleni": "feneri yakmak", "npc_marmara_emine": "kefalet kuşağını düğümlemek", "npc_karadeniz_zeynep": "peçesini indirmeden önce tek cümle söylemek"}),
    S(56, "solo_mono", ["npc_murad"], "kaçış → devir", "dinler: L9 ‘Artık bu kapıdan ben değil, sen geçeceksin.’ (canlı)"),
    # -------- K9
    S(57, "tanık", ["npc_zumrut", "npc_karakas"], "kabul → hazırlık", "tanık: Muhakeme çağrısı", dyad="d_zumrut_karakas"),
    S(58, "ikili", ["npc_hatice"], "bekleyiş → kabul", "Sedef’in annesi: yardımı bedelini bilerek kabul eder; tanıklığı P60’ta", note="Hatice’nin ‘bedelini söyle’ cümlesinin karşılığı; Gezgin bedeli açıkça söyler."),
    S(59, "tanık", ["npc_karakas", "npc_boz_omer"], "düzen → seçim", "arabulucu ya da tanık; flag_karakas_kazanildi", dyad="d_karakas_omer"),
    S(60, "topluluk", ["npc_zumrut", "npc_nusret", "npc_rustem", "npc_hacibekir", "npc_rifat", "npc_mahmut"], "iddia → baskı", "katılır: itirazlar; her konuşan bir ‘cevap’",
      obj={"npc_zumrut": "kurumu savunmak", "npc_nusret": "huzuru savunmak", "npc_rustem": "sigortayı savunmak", "npc_hacibekir": "borcu savunmak", "npc_rifat": "ölçüyü savunmak", "npc_mahmut": "usulü okumak"}),
    S(61, "solo_mono", ["npc_zumrut"], "savunma → çatlak", "dinler: karşı monolog 1", note="Nare’den söz ederken ses yükselmez, ritim bozulur."),
    S(61, "solo_mono", ["npc_murad"], "kaçış → sorumluluk", "dinler: karşı monolog 2", note="Zümrüt’ün monoloğuna yanıt değil, aynı olayın öteki yüzü."),
    S(62, "topluluk", ["npc_zumrut", "npc_murad", "npc_defne", "npc_hanci_hagop", "npc_matteo_conti"], "seçim → bedel", "katılır: Kadim Mühür kararı",
      dyad="d_murad_zumrut", obj={"npc_defne": "Zehra’nın uyanışını gözetmek", "npc_hanci_hagop": "hanı Üç Gün Kanunu’na açık tutmak", "npc_matteo_conti": "kefaletini sunmak"}),
    S(62, "solo_ic", ["player"], "bilgi → eylem", "Kadim Mühür öncesi son nefes; dört ton aynı bedeli dört biçimde söyler", note="Seçim sonraki düğümde; iç ses seçimi yorumlamaz, hazırlar."),
    S(63, "koro", ["npc_hanci_hagop", "npc_defne", "npc_murad", "npc_ankara_selma", "npc_ege_zeytin"], "son → yeni denge", "epilog; koro: anonim kalabalık satırları", dyad="d_hagop_murad", note="Hagop–Murad: ‘Çay soğudu’ geri çağrısı; Murad bu kez cümleyi bitirir."),
]

# ---------------------------------------------------------------- Kısım başına en az (kip → sayı)
MODE_QUOTA = {"solo": 1, "tanık": 1, "topluluk": 1, "ikili": 1}
