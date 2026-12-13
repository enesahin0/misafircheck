# -*- coding: utf-8 -*-
"""Kararlar, ifşalar, ipucu kipleri, bayrak/öncül açıklamaları, sonlar, Muhakeme tanıkları, ilişki yayları, DLC kancaları,
geçiş (migration) haritası, arketip ve persona tanımları. Saf veri."""

# ------------------------------------------------------------------ Kararlar (15)
# opt: id, label, trait(+gain), flag, cost, effect (kanon bonusları [P] ile işaretli), echo
def O(oid, label, trait, flag, effect, cost="—", echo=None, requires=None, gain=8):
    return dict(id=oid, label=label, trait=trait, gain=gain, flag=flag, cost=cost, effect=effect, echo=echo, requires=requires)

DECISIONS = [
 dict(no="D01", key="act1_bozkir_gecidi", perde=14, canon=True, perm=True, title="Bozkır Geçidi",
      q="Kefilsizlerin tuttuğu geçit kapalı. Köprüyü mü onaracaksın, Boz Ömer’le anlaşacak mısın, yoksa geçidi mi zorlayacaksın?",
      opts=[O("kopru", "Köylülerle köprüyü onar", "merhamet", "flag_gecit_kopru", "Zanaat hızı +%8 [P kanon]", echo="q_yanki_kopru"),
            O("anlasma", "Boz Ömer’le gizli geçit anlaşması", "kurnazlik", "flag_gecit_anlasma", "Pazar kârı +%8 [P kanon]", echo="q_yanki_anlasma"),
            O("kilic", "Geçidi kılıçla aç", "yigitlik", "flag_gecit_kilic", "Savaş +4 [P kanon]", echo="q_yanki_kilic")]),
 dict(no="D02", key="d_han_ruhsati", perde=2, canon=False, perm=False, title="Han ruhsatı",
      q="Mahmut Efendi Sultan Hanı’nın ruhsat sayımında seni ‘kefilsiz’ ilan etmekle tehdit ediyor.",
      opts=[O("ode", "Harcı öde", "kurnazlik", "flag_ruhsat_ode", "Konsey dikkati artmaz; Hagop’a borç yok", cost="60 akçe"),
            O("hagop_kefil", "Hagop’un kefaletini kabul et", "merhamet", "flag_ruhsat_hagop_kefil", "Hagop ilişkisi +10; Hagop’un avucunda ak damga", cost="Hagop’un bedeli (görünür)"),
            O("direnis", "Ruhsatı reddet", "yigitlik", "flag_ruhsat_direnis", "Konsey dikkati +1 (P24, P36 izleri); Mahmut rapor tutar")]),
 dict(no="D03", key="d_kurt", perde=5, canon=False, perm=False, title="Bozkır kurdu",
      q="Demir Sandık’ın başında bekleyen kurt kapağın kekik kokusunu tanıyor.",
      opts=[O("borek", "1 sıcak börek ver (barışçıl) [P enemies.json]", "merhamet", "flag_kurt_borek", "Kurt yatışır; Boz Ömer bunu duyar (P14)", cost="item_sivas_boregi×1"),
            O("dovus", "Dövüş", "yigitlik", "flag_kurt_dovus", "Kurt ölür; Boz Ömer’in ilk tepkisi sertleşir (P14)"),
            O("koku", "Kapağı göster (kekik kokusu)", "hikmet", "flag_kurt_koku", "Kurt geri çekilir; ‘kekik’ ipucu pekişir", requires="clue_kekik_murekkep")]),
 dict(no="D04", key="d_kefilsiz_aile", perde=10, canon=False, perm=False, title="Kefilsiz aile",
      q="Rıfat Bey’in Kızıl Ölçü tebliği günü, kefilsiz bir anne ve iki çocuk Ahi loncasına sığınıyor.",
      opts=[O("siginak", "Sığındır", "merhamet", "flag_kefilsiz_siginak", "Lonca baskı altında; Süleyman ilişkisi +", echo="q_yanki_kefilsiz_aile"),
            O("kefil", "Kefil ol", "hikmet", "flag_kefilsiz_kefil", "İlk ak damganı taşırsın (portre işareti)", cost="Kefil yükü (görünür)", echo="q_yanki_kefilsiz_aile"),
            O("ihbar", "Rıfat’a bildir", "kurnazlik", "flag_kefilsiz_ihbar", "Rıfat güveni kazanılır; Muhakeme’de aile karşı tanık", echo="q_yanki_kefilsiz_aile")]),
 dict(no="D05", key="d_kerem_yoldas", perde=9, canon=False, perm=False, title="Kerem yoldaş olsun mu?",
      q="Gezgin kâtip Kerem ‘aynı yöne gidiyoruz’ diyerek yoldaşlık teklif ediyor.",
      opts=[O("yoldas", "Yoldaş al", "merhamet", "flag_kerem_yoldas", "Kerem yoldaşın olur; P41 yüzleşmesi ağırlaşır", gain=6),
            O("reddet", "Reddet", "hikmet", "flag_kerem_reddedildi", "Kerem yine seni izler; P41 farklı sahne (uzaktan izlendin)", gain=6)]),
 dict(no="D06", key="d_bekir_defteri", perde=21, canon=False, perm=False, title="Hacı Bekir’in defteri",
      q="Borç kayıklarının defteri elinde: yak, sat ya da Ahi mahkemesine ver?",
      opts=[O("yak", "Yak", "yigitlik", "flag_bekir_defter_yak", "Borçlular nefes alır; delil kalmaz", echo="q_yanki_bekir_defter"),
            O("sat", "Rüstem’e sat", "kurnazlik", "flag_bekir_defter_sat", "+400 akçe; Rüstem koz kazanır (Muhakeme’de karşı delil)", cost="güven kaybı", echo="q_yanki_bekir_defter"),
            O("ahi", "Ahi mahkemesine ver", "hikmet", "flag_bekir_defter_ahi", "Muhakeme’de delil (+2 ağırlık)", echo="q_yanki_bekir_defter")]),
 dict(no="D07", key="d_sahmaran_muhafizi", perde=25, canon=False, perm=False, title="Şahmaran Muhafızı",
      q="Belkıs’ın mağarasının bekçisi seni durduruyor.",
      opts=[O("oldur", "Kılıçla geç", "yigitlik", "flag_sahmaran_oldur", "Belkıs ilişkisi −; ‘oy’ için ekstra görev gerekir"),
            O("panzehir", "1 şifa iksiri sun (barışçıl) [P enemies.json]", "merhamet", "flag_sahmaran_panzehir", "Belkıs ilişkisi +; Şahmaran Pulu Tılsımı", cost="item_pot_sifa×1"),
            O("soz", "Sır sözü ver", "hikmet", "flag_sahmaran_soz", "Mağaranın yerini asla ifşa etmeyeceksin; Belkıs ilişkisi +", cost="Muhakeme’de Belkıs tanığını ancak kendi rızasıyla çağırırsın")]),
 dict(no="D08", key="d_matteo_kefil", perde=37, canon=False, perm=False, title="Matteo’nun kefili",
      q="Matteo Bedesten’e girmek için yerel kefil istiyor.",
      opts=[O("kefil_ol", "Kefil ol", "merhamet", "flag_matteo_kefil_evet", "Avucunda ak damga; P42 ateşkes seçeneği açılır", cost="≈200 akçe + görünür bedel"),
            O("emine", "Emine’ye yönlendir", "kurnazlik", "flag_matteo_kefil_emine", "Emine kefil olur; senden 200 akçe karşılık ister", cost="200 akçe"),
            O("hayir", "Reddet", "hikmet", "flag_matteo_kefil_hayir", "Matteo tek başına girer; P42 ateşkes seçeneği kapanır", gain=6)]),
 dict(no="D09", key="act2_galata_loncasi", perde=35, canon=True, perm=True, title="Galata Loncası",
      q="İstanbul’a hangi ittifakla gideceksin?",
      opts=[O("ahi_denizci", "Ahi–denizci birliği", "merhamet", "flag_galata_ahi_denizci", "Zanaat hızı +%12 [P kanon]", echo="q_yanki_galata_ahi"),
            O("venedik", "Venedik gölge limanları", "kurnazlik", "flag_galata_venedik", "Pazar kârı +%12 [P kanon]", echo="q_yanki_galata_venedik"),
            O("baris", "Barış haritası", "hikmet", "flag_galata_baris", "Zanaat +%6 ve pazar +%6 [P kanon]", echo="q_yanki_galata_baris")]),
 dict(no="D10", key="d_zumrut_teklifi", perde=39, canon=False, perm=False, title="Zümrüt’ün teklifi",
      q="Başkâtip Zümrüt ortaklık öneriyor.",
      opts=[O("red", "Reddet", "yigitlik", "flag_zumrut_red", "Zümrüt saygı duyar; Karakaş dikkati artar"),
            O("oyala", "Oyala (gizli bilgi topla)", "kurnazlik", "flag_zumrut_oyala", "Konsey arşivinden bir ipucu; P42’de sahte parça daha kolay"),
            O("ortak", "Geçici ortaklık", "hikmet", "flag_zumrut_ortak", "Konsey arşivi açılır; Defne ve Hagop güveni sarsılır (−10)", cost="güven")]),
 dict(no="D11", key="d_rehine_takasi", perde=42, canon=False, perm=False, title="Rehine takası",
      q="Dostun Konsey’in elinde; Zümrüt altı parçayı istiyor.",
      opts=[O("tam", "Tam teslim", "merhamet", "flag_rehine_tam", "Rehine hemen serbest; Konsey Mühür’ü zorlu rızayla elde tutar; P48 baskın sertleşir", gain=6),
            O("sahte", "Sahte parça", "kurnazlik", "flag_rehine_sahte", "Rehine serbest; sahte parça birkaç gün tutar; P48 baskın", requires="flag_sahte_parca_hazir"),
            O("ateskes", "Matteo’nun kefaletiyle ateşkes", "hikmet", "flag_rehine_ateskes", "Karşılıklı ahit: rehine serbest, Muhakeme garanti; Karakaş’ın kefaleti", requires="flag_matteo_kefil_evet")]),
 dict(no="D12", key="d_murad_affi", perde=44, canon=False, perm=False, title="Murad’ın affı",
      q="Murad üç yıl önce ölüp ortadan kayboldu; neden?",
      opts=[O("affet", "Affet", "merhamet", "flag_murad_affet", "Muhakeme’de Murad’ın tanıklığı tam (+3 ağırlık); C2 alt sonu açılır"),
            O("ceza", "Yüzleş / cezalandır", "yigitlik", "flag_murad_ceza", "Murad suçunu kabul eder; tanıklık sınırlı (+1)"),
            O("sart", "Şart koş (Muhakeme’de tanıklık)", "hikmet", "flag_murad_sart", "Murad Muhakeme’ye çıkmayı kabul eder (+2); aff yarım", gain=10)]),
 dict(no="D13", key="d_karakas", perde=59, canon=False, perm=False, title="Karakaş",
      q="Karakaş yarın hangi tarafta duracağını bilmiyor.",
      opts=[O("kazan", "Yanına çek (Kara Kış’ı birlikte an)", "merhamet", "flag_karakas_kazanildi", "Muhakeme’de Karakaş tanığı (+2); D sonu şartı", requires="Boz Ömer: köprü ya da anlaşma yolu ya da ateşkes"),
            O("tarafsiz", "Tarafsız bırak", "hikmet", "flag_karakas_tarafsiz", "Karakaş salonu terk eder (+1)"),
            O("dusman", "Düşman kal", "yigitlik", "flag_karakas_dusman", "Karakaş savunma tarafında; Muhakeme zorlaşır (−1)", gain=6)]),
 dict(no="D14", key="act3_kadim_muhur", perde=62, canon=True, perm=True, title="Kadim Mühür",
      q="Altı parça ve kapak tek Mühür’de birleşti. Kim taşıyacak, hangi bedelle?",
      opts=[O("a", "Altı Ahit — Özgür Loncalar", "merhamet", "flag_son_a", "Zanaat hızı +%15 [P kanon]; ★ konusu açık karar", echo="Güçlü: ≥4 oy + Ahi icazeti"),
            O("b", "Altın Kervan İmparatorluğu", "kurnazlik", "flag_son_b", "Pazar kârı +%15 [P kanon]", echo="Güçlü: Kurnazlık ≥60 ve (Zümrüt ortaklığı ya da ≤3 oy)"),
            O("c", "Kadim Muhafız — Uyuyan Bekçi", "yigitlik", "flag_son_c", "Savaş +10 ve Horasan Karaçelik Miğferi [P kanon]", echo="C2: Murad affedildiyse bedeli Murad paylaşır (flag_son_c2)"),
            O("d", "Üç Gün Kanunu (gizli)", "hikmet", "flag_son_d", "Hızır’ın Kıymığı Tılsımı; han konukseverliği (öneri: +%5 zanaat +%5 pazar) [Ö]", requires="6 oy + Hızır izi ≥3 + Kerem affı + Murad affı + Karakaş kazanıldı", gain=25)]),
 dict(no="D15", key="d_kerem_hukmu", perde=41, canon=False, perm=False, title="Kerem’in hükmü",
      q="Gölge’nin ardında Kerem var; kız kardeşi Hümeyra Efes’te uyuyor.",
      opts=[O("af", "Affet", "merhamet", "flag_kerem_af", "Muhakeme’de Kerem’in itirafı (+2); D sonu şartı"),
            O("ceza", "Cezalandır", "yigitlik", "flag_kerem_ceza", "Kerem Konsey’e döner; Hümeyra’nın yatak bedeli artar"),
            O("cift_ajan", "Çift ajan yap", "kurnazlik", "flag_kerem_cift_ajan", "Kerem sahte rapor yazar; Muhakeme’de itirafı (+2)", gain=10)]),
]

# ------------------------------------------------------------------ İfşalar ve ipucu kipleri (Üç İpucu Kuralı)
CLUE_MOD = {
 "clue_pusula_isinir": "nesne", "clue_kapak_cizik": "nesne", "clue_murad_el_yazisi": "belge", "clue_ruhsat_damgasi": "nesne", "clue_pecel_ulak": "gözlem",
 "clue_kekik_murekkep": "duyusal", "clue_defne_kacamak_a": "diyalog", "clue_kurt_koku": "duyusal", "clue_ak_damga_sedef": "gözlem", "clue_kapak_halka": "nesne",
 "clue_kefilsiz_ilan": "belge", "clue_borc_defteri": "belge", "clue_defne_tonik": "nesne", "clue_kizil_olcu": "belge", "clue_kerem_kagit": "nesne",
 "clue_selma_baba": "belge", "clue_kurt_izi": "diyalog", "clue_aksaray_tunel": "yer", "clue_murad_arma": "nesne", "clue_kemence_mum": "duyusal",
 "clue_kerem_hep_once": "gözlem", "clue_yatak_bedeli_ismail": "belge", "clue_bekir_panik": "diyalog", "clue_seyir_defteri": "belge", "clue_zeynep_goreme": "diyalog",
 "clue_baharat_isaretleri": "nesne", "clue_kara_kis_ali": "diyalog", "clue_kizil_mum_konsey": "nesne", "clue_ucdamga_sigorta": "belge", "clue_murad_corba": "duyusal",
 "clue_murad_muhurdar": "diyalog", "clue_gulek_defterleri": "belge", "clue_f1_mektup": "belge", "clue_f1_filigran": "nesne", "clue_kerem_kagit_b": "nesne",
 "clue_kostas_uyku": "diyalog", "clue_tonik_kekik_muhur": "nesne", "clue_hasan_uyku": "gözlem", "clue_buyuk_kogus": "yer", "clue_ak_damga_hepsi": "gözlem",
 "clue_nusret_ziyaret": "belge", "clue_vakit_halka": "nesne", "clue_m2_orte": "diyalog", "clue_f2_kuyruksuz_g": "belge", "clue_yatak_makbuzu": "belge",
 "clue_zumrut_alt_kat": "gözlem", "clue_zorlu_riza_ruhu": "gözlem", "clue_taze_murekkep": "duyusal", "clue_nare_adi": "diyalog", "clue_golge_birlesik": "belge",
 "clue_murad_hayatta": "gözlem", "clue_murad_zehra": "gözlem", "clue_murad_alarm": "diyalog", "clue_defne_itiraf": "diyalog", "clue_ahit_metni": "belge", "clue_alti_kapi_sozu": "diyalog",
 "clue_ucu_acik": "belge", "clue_nare_zumrut": "diyalog", "clue_sofra_sarti": "diyalog", "clue_kefil_pusulasi": "nesne",
}

REVEALS = [
 dict(id="R1", perde=7, title="Mektup gerçek", truth="Murad’ın mektubu sahte değil; pusulanın dönmesi gerçek bir alarm.",
      clues=["clue_pusula_isinir", "clue_murad_el_yazisi", "clue_kekik_murekkep", "clue_kapak_halka"]),
 dict(id="R2", perde=14, title="Kurtlar kefilsiz bırakılmış insanlar", truth="Bozkır Kurtları eşkıya değil; Konsey’in ruhsat düzeninde kefili düşenler.",
      clues=["clue_kurt_koku", "clue_kefilsiz_ilan", "clue_borc_defteri", "clue_kizil_olcu", "clue_kurt_izi"]),
 dict(id="R3", perde=20, title="Peçeli ulak Zeynep", truth="Murad’ın mektuplarını taşıyan peçeli ulak Zeynep’tir.",
      clues=["clue_pecel_ulak", "clue_murad_arma", "clue_kemence_mum", "clue_zeynep_goreme"]),
 dict(id="R4", perde=24, title="Kızıl Mühür Konseyi", truth="Ruhsatı, ölçüyü, borcu ve sigortayı tek elden yöneten bir düzen var: Kızıl Mühür Konseyi.",
      clues=["clue_ruhsat_damgasi", "clue_kizil_olcu", "clue_bekir_panik", "clue_kara_kis_ali", "clue_kizil_mum_konsey"]),
 dict(id="R5", perde=29, title="Matteo’nun mektubu sahte", truth="F1 mektubu Matteo’nun değil; yarı gerçeğe sahte satırlar eklenmiş, kâğıt Kerem’in defteriyle aynı.",
      clues=["clue_kerem_kagit", "clue_gulek_defterleri", "clue_f1_mektup", "clue_f1_filigran"]),
 dict(id="R6", perde=32, title="Uyku hastalığı yok: uyuyanlar kefil", truth="Uyuyanlar ahdi bozulan kefillerdir; Konsey bir ‘uyku ekonomisi’ kurmuştur.",
      clues=["clue_ak_damga_sedef", "clue_selma_baba", "clue_yatak_bedeli_ismail", "clue_kostas_uyku", "clue_hasan_uyku", "clue_tonik_kekik_muhur", "clue_buyuk_kogus"]),
 dict(id="R7", perde=46, title="Zümrüt’ün kızı Nare uyuyor", truth="Başkâtip Zümrüt’ün kızı Nare, Kara Kış ahdinin altı kefilinden biridir.",
      clues=["clue_nusret_ziyaret", "clue_zumrut_alt_kat", "clue_nare_adi", "clue_nare_zumrut"]),
 dict(id="R8", perde=43, title="Murad yaşıyor, Defne biliyordu", truth="Murad Göreme yeraltında yaşıyor; Defne ona bakıyor.",
      clues=["clue_defne_kacamak_a", "clue_defne_tonik", "clue_aksaray_tunel", "clue_zeynep_goreme", "clue_tonik_kekik_muhur", "clue_murad_hayatta"]),
 dict(id="R9", perde=41, title="‘Gölge’ Kerem’dir", truth="Konsey’in muhbiri ‘Gölge’ Kerem’dir; sebebi kız kardeşi Hümeyra’nın yatak bedeli.",
      clues=["clue_kerem_kagit", "clue_kerem_hep_once", "clue_gulek_defterleri", "clue_yatak_makbuzu", "clue_taze_murekkep", "clue_golge_birlesik"]),
 dict(id="R10", perde=46, title="Kapak, Ahit Metni’dir", truth="Pusula kapağının altındaki yazı altı satırlık Ahit Metni’dir; her satır bir Kapı’dır.",
      clues=["clue_kapak_cizik", "clue_kapak_halka", "clue_alti_kapi_sozu", "clue_vakit_halka", "clue_ahit_metni"]),
 dict(id="R11", perde=46, title="Kara Kış ahdi ‘ucu açık’", truth="Zümrüt’ün çizim hatası: ‘bütün aç doyana dek’ süresiz ahittir; ancak şartı yerine gelirse biter.",
      clues=["clue_murad_muhurdar", "clue_vakit_halka", "clue_m2_orte", "clue_nare_adi", "clue_ucu_acik"]),
 dict(id="R12", perde=27, title="Murad Konsey’in eski Mühürdarıydı", truth="Murad Kara Kış’tan önce Konsey’in Sivas Mühürdarı’ydı; ahdi uyarmış, dinlenmemiş, ayrılmış.",
      clues=["clue_ruhsat_damgasi", "clue_murad_arma", "clue_seyir_defteri", "clue_murad_muhurdar"]),
]

# ------------------------------------------------------------------ Foreshadow açıklamaları (id → anlam)
FS_DOC = {
 "fs_pusula_doner": "Pusula iğnesi dönüyor → P40’ta gövde ve Kapı Yolu", "fs_kapak_cizik": "Kapak çiziği → P46’da kekik buharıyla okunan yazı",
 "fs_hizir_han": "Yeşil hırkalı yolcuya börek → Hızır izi 1 → D sonu", "fs_ruhsat_mumu": "Kırmızı balmumu → Kızıl Mühür Konseyi",
 "fs_kimseye_guvenme": "‘Kimseye güvenme’ notunun ilk yarısı → P46’da ‘bedelini bilmeden’", "fs_ruhsat_damgasi": "Ruhsat damgası = ilk ak damga",
 "fs_hagop_ak_damga": "Hagop’un avucundaki izler → P36 F2 sahtecilik sınavı", "fs_defne_sir": "Defne’nin kaçamak bakışı → P45 itirafı",
 "fs_sifaiye_murekkebi": "Şifaiye mürekkebi → Murad’ın mektupları", "fs_dursun_taklit": "Dursun’un taklit dersi → P42 sahte parça",
 "fs_pence_izi": "Ağaç gövdesinde pençe izi → Kurtların işareti (P14)", "fs_kurt_koku": "Kurtlar kekik kokusunu tanır → Murad ağı",
 "fs_kapi_tasi": "Sultan Hanı Kapı Taşı → P50 Han Kanunu", "fs_ak_damga": "Soluk beyaz avuç izi → P32 Büyük Koğuş",
 "fs_altin_kervan_adi": "‘Altın Kervan’ adı → P44 Murad’ın geçmişi", "fs_ilk_soz": "M1 İlk Söz → P50, P63 M3", "fs_kefilsiz_ilan": "Kefilsiz ilanları → P14 R2",
 "fs_kerem_not": "Kerem’in yol notları → P41 Gölge’nin kanıtı", "fs_defne_tonik": "Tonik sandıkları → P32 Murad’ın ağı", "fs_kerem_kagit": "Üç hilal filigranı → P29, P41",
 "fs_selma_baba": "Selma’nın babası uyuyor → P32 R6, P63 uyanış", "fs_yatak_bedeli": "Yatak bedeli makbuzu → P32 uyku ekonomisi", "fs_dilek": "Hıdırellez dilek bezi → P63",
 "fs_aksaray_tunel": "Aksaray tüneli → P43 Göreme’ye giriş", "fs_ahi_kefalet": "Süleyman’ın kefalet töreni → P51 Ahi Terazisi", "fs_kadirga_arma": "Kadırga arması → P19 Murad’ın ağı",
 "fs_bekir_borc": "Bekir’in borç sözleşmesi → P21 defter", "fs_zeynep_mum": "Mektubun mum kokusu → P20 Zeynep", "fs_kerem_hep_once": "Kerem hep önce varır → P41",
 "fs_hizir_yayla": "Hızır izi 2 → D sonu", "fs_defter_sandiklari": "Sandıklar Gülek’e taşındı → P27", "fs_bekir_defteri": "Defter → P52, P60",
 "fs_baharat_kodu": "Baharat işaret dili → P47, P56", "fs_ucdamga_afis": "Sigorta afişleri → P24 Kızıl Mühür", "fs_uc_gun": "Üç gün kanunu → P50, P63 M3",
 "fs_sahmaran_izi": "Kayada Şahmaran izi → P25 Belkıs", "fs_ali_misafir": "Ali’nin misafirliği → P53", "fs_hagop_el": "Hagop’un han defterindeki kuyruksuz ‘ğ’ → P36 F2’nin sahteliği", "fs_rustem_sigorta": "Üç Damga Sigortası → P60 iddia",
 "fs_gulek_mahzen": "Gülek mahzeni → P27 defterler", "fs_belkis_sir": "Belkıs’ın sır tarifi → P53", "fs_murad_corba": "Murad’ın çorbası → P26, P56",
 "fs_defter_kopya": "Defter kopyası → P60 delil", "fs_f1_kagit": "F1’in kâğıdı → P29", "fs_matteo_itiraf": "Matteo’nun itirafı → P37 kefil", "fs_kostas": "Kostas Efes’te uyuyor → P32, P63",
 "fs_yorgo_golge_liman": "Yorgo’nun gölge limanları → P35 D09", "fs_hasan_uyku": "Hasan’ın uykusu → P32, P63", "fs_nusret_vicdan": "Nusret’in vicdanı → P54, P61", "fs_uyanis_riski": "Uyandırma riski → P56, P62",
 "fs_vakit": "Vakit parçası → P54", "fs_hizir_efes": "Hızır izi 3", "fs_m2_orte": "M2 örtü hikâyesi → P61 çürütülür", "fs_galata_karar": "D09 → P60 echo", "fs_nuri_iki_yuz": "Nuri’nin iki yüzü → P55, P59, P61",
 "fs_makbuz": "Yatak makbuzu → P41", "fs_matteo_kefil_ak_damga": "Matteo kefili ak damga → P42 ateşkes", "fs_alkarisi_isim": "Alkarısı’nın adı → P55, P61", "fs_taze_murekkep": "Taze mürekkep → P41",
 "fs_nare": "Nare’nin adı → P46, P61, P63", "fs_zumrut_cay": "Zümrüt’ün çayı → P46, P61", "fs_kapi_yolu": "Kapı Yolu → P43", "fs_mezat_alarm": "Mezat alarmı → P42",
 "fs_ateskes_kefil": "Ateşkes kefaleti → P48, P57, P59", "fs_tas_bekci": "Taş Bekçi → Murad’ın son kilidi", "fs_sofra_butcesi": "Sofra bütçesi → P56", "fs_ucu_acik": "‘Ucu açık’ → P49, P62",
 "fs_karakas_bakis": "Karakaş’ın bakışı → P59", "fs_kefil_pusulasi": "Kefil Pusulası → P50–55",
}

# ------------------------------------------------------------------ Bayrak açıklamaları (manuel; kalıplar build_story.py içinde)
FLAG_DOC = {
 "flag_konsey_dikkat_1": "Ruhsat direnişi: Konsey seni izlemeye aldı", "flag_ruhsat_ode": "Han ruhsat harcı ödendi", "flag_ruhsat_hagop_kefil": "Hagop ruhsatın kefili oldu (ak damga)",
 "flag_ruhsat_direnis": "Ruhsat reddedildi", "flag_anahtar_hazir": "Sivas Kapısı demir anahtarı döküldü", "flag_kurt_borek": "Kurt böreğe yatıştı", "flag_kurt_dovus": "Kurt dövüşle alt edildi",
 "flag_kurt_koku": "Kurt kapağın kekik kokusunu tanıdı", "flag_m1_dinledi": "Ocak Gecesi’nde M1 ‘İlk Söz’ dinlendi", "flag_kerem_yoldas": "Kerem yoldaş alındı",
 "flag_kerem_reddedildi": "Kerem’in teklifi reddedildi", "flag_kefilsiz_siginak": "Kefilsiz aile Ahi loncasına sığındırıldı", "flag_kefilsiz_kefil": "Kefilsiz aileye kefil olundu",
 "flag_kefilsiz_ihbar": "Kefilsiz aile Rıfat’a bildirildi", "flag_gecit_kopru": "D01: köprü yolu", "flag_gecit_anlasma": "D01: gizli anlaşma yolu", "flag_gecit_kilic": "D01: kılıç yolu",
 "flag_kadirga_baris": "Hayalet Kadırga barışla geçildi", "flag_kadirga_dovus": "Hayalet Kadırga dövüşle geçildi", "flag_defter_sandik_yolu": "Sandıkların Gülek yolu öğrenildi",
 "flag_bekir_defter_yak": "D06: Bekir’in defteri yakıldı", "flag_bekir_defter_sat": "D06: defter Rüstem’e satıldı", "flag_bekir_defter_ahi": "D06: defter Ahi mahkemesine verildi",
 "flag_konsey_bilinen": "Kızıl Mühür Konseyi’nin adı öğrenildi (R4)", "flag_sahmaran_oldur": "D07: muhafız öldürüldü", "flag_sahmaran_panzehir": "D07: muhafız şifa iksiriyle yatıştırıldı",
 "flag_sahmaran_soz": "D07: mağara sırrı için söz verildi", "flag_defter_kopya": "Gülek kefalet defterinin kopyası alındı", "flag_f1_okundu": "F1 sahte Matteo mektubu okundu",
 "flag_matteo_itiraf": "Matteo rota haritası günahını kendi isteğiyle itiraf etti", "flag_defne_takip": "Defne’nin tonik sandıkları izlendi", "flag_defne_guven": "Defne’ye güvenildi, izlenmedi",
 "flag_kogus_goruldu": "Efes Büyük Koğuşu görüldü (R6)", "flag_yedi_uyur_cevap": "Yedi Uyurlar anma gecesindeki M2 yalanına cevap verildi", "flag_f2_sahte_anladi": "F2 sahte Hagop mektubu çözüldü",
 "flag_alkarisi_muhurlendi": "Alkarısı Oltu taşıyla mühürlendi", "flag_alkarisi_dovus": "Alkarısı dövüşle bastırıldı", "flag_kapi_yolu": "Pusula gövdesi alındı; Kapı Yolu açıldı",
 "flag_mezat_altin": "Pusula gövdesi altınla alındı", "flag_mezat_harita": "Pusula gövdesi harita takasıyla alındı", "flag_mezat_nuri": "Pusula gövdesi Nuri’nin ağıyla alındı",
 "flag_rehine_tam": "D11: tam teslim", "flag_rehine_sahte": "D11: sahte parça", "flag_rehine_ateskes": "D11: Matteo kefaletli ateşkes",
 "flag_tas_bekci_onar": "Taş Bekçi’nin kaidesi onarıldı", "flag_tas_bekci_dovus": "Taş Bekçi devrildi", "flag_defne_barisma": "Defne ile P45’te barışıldı",
 "flag_ahit_metni_okundu": "Ahit Metni okundu (R10–R11)", "flag_sofra_plani": "Kefil Sofrası planı kuruldu", "flag_goreme_koylu_saklar": "Göreme köylüsü misafirlik sığınağı verdi",
 "flag_goreme_tunel_kacis": "Aksaray tüneliyle kaçıldı", "flag_pusula_onarildi": "Kefil Pusulası onarıldı", "flag_ahi_icazeti": "Ahi icazeti (A sonu şartı)", "flag_nusret_kayit_acti": "Nusret yatak kayıtlarını açtı",
 "flag_nuri_taraf_ahit": "Nuri Ahit tarafını seçti", "flag_nuri_taraf_konsey": "Nuri Konsey tarafında kaldı", "flag_hizir_1": "Hızır izi 1 (misafirperver seçenek)", "flag_hizir_2": "Hızır izi 2", "flag_hizir_3": "Hızır izi 3", "flag_hizir_4": "Hızır izi 4",
 "flag_sofra_yapildi": "Kefil Sofrası yapıldı", "flag_muhakeme_acildi": "Büyük Muhakeme toplandı", "flag_taniklar_toplandi": "Tanıklar toplandı", "flag_iddia_okundu": "Muhakeme I tamam", "flag_muhakeme_tamam": "Muhakeme II tamam",
 "flag_karakas_kazanildi": "D13: Karakaş kazanıldı", "flag_karakas_tarafsiz": "D13: Karakaş tarafsız", "flag_karakas_dusman": "D13: Karakaş düşman", "flag_son_a": "D14: Altı Ahit", "flag_son_b": "D14: Altın Kervan",
 "flag_son_c": "D14: Uyuyan Bekçi", "flag_son_c2": "D14: Murad’ın Fedası (C alt sonu)", "flag_son_d": "D14: Üç Gün Kanunu (gizli)", "flag_selma_tanik": "Selma Muhakeme tanığı", "flag_dugun_yapildi": "Dursun’un kızının düğünü yapıldı",
 "flag_ahi_sinav_gecti": "Ahi üç soru sınavı geçildi", "flag_tanik_sedef": "Sedef’in annesi tanık", "flag_tanik_cemil": "Cemil tanık", "flag_tanik_ali": "Yörük Ali tanık", "flag_tanik_ayse": "Ayşe tanık",
 "flag_nare_gordu": "Nare’nin odası görüldü", "flag_tanik_kefilsiz": "Kefilsiz aile tanık", "flag_delil_bekir": "Bekir deliller Ahi’de", "flag_sahte_parca_hazir": "Sahte parça kalıbı hazır", "flag_yuzuk_teslim": "Çatlak Mühür Yüzüğü teslim edildi",
 "flag_kerem_af": "D15: Kerem affedildi", "flag_kerem_ceza": "D15: Kerem cezalandırıldı", "flag_kerem_cift_ajan": "D15: Kerem çift ajan", "flag_murad_affet": "D12: Murad affedildi", "flag_murad_ceza": "D12: Murad cezalandırıldı", "flag_murad_sart": "D12: şartlı af",
 "flag_zumrut_red": "D10: ortaklık reddedildi", "flag_zumrut_oyala": "D10: Zümrüt oyalandı", "flag_zumrut_ortak": "D10: geçici ortaklık", "flag_matteo_kefil_evet": "D08: Matteo’ya kefil olundu", "flag_matteo_kefil_emine": "D08: Emine kefil oldu",
 "flag_matteo_kefil_hayir": "D08: Matteo’ya kefil olunmadı", "flag_galata_ahi_denizci": "D09: Ahi–denizci birliği", "flag_galata_venedik": "D09: Venedik gölge limanları", "flag_galata_baris": "D09: barış haritası", "flag_m2_dinledi": "Ocak Geceleri’nde M2 ‘Uyuyan Kefiller’ dinlendi",
}

# Diğer bayrakları OKUYAN kayıtlar: flag → [Perde no | "yan:id" | "son" | "muhakeme"]  (Perde 'reads' ve karar/yan görev 'reads' ayrıca sayılır)
EXTRA_READS = {
 "flag_konsey_dikkat_1": [24, 36], "flag_anahtar_hazir": [5], "flag_kurt_borek": [14], "flag_kurt_dovus": [14], "flag_kurt_koku": [14], "flag_defter_sandik_yolu": [27],
 "flag_konsey_bilinen": [36, 57], "flag_f1_okundu": [29], "flag_f2_sahte_anladi": [42], "flag_kapi_yolu": [43, 56], "flag_mezat_altin": [59], "flag_mezat_harita": [59],
 "flag_mezat_nuri": [42, 59], "flag_rehine_kisi_defne": [44, 48, 57], "flag_rehine_kisi_hagop": [44, 48, 57], "flag_rehine_kisi_eleni": [44, 48, 57], "flag_rehine_kisi_zeynep": [44, 48, 57],
 "flag_rehine_kisi_matteo": [44, 48, 57], "flag_tas_bekci_onar": [44], "flag_tas_bekci_dovus": [44], "flag_ahit_metni_okundu": [47, 62], "flag_goreme_koylu_saklar": [49], "flag_goreme_tunel_kacis": [49],
 "flag_pusula_onarildi": [50], "flag_nuri_taraf_ahit": [59, 61], "flag_nuri_taraf_konsey": [59, 61], "flag_muhakeme_acildi": [58, 60], "flag_iddia_okundu": [61], "flag_muhakeme_tamam": [62],
 
 "flag_yanki_galata_ahi": [60], "flag_yanki_galata_venedik": [60], "flag_yanki_galata_baris": [60],
 "flag_ustalik_demir": [63], "flag_ustalik_dokuma": [63], "flag_ustalik_ahsap": [63], "flag_ustalik_baharat": [47, 63], "flag_ustalik_cam": [63], "flag_ustalik_motif": [63],
 "flag_gonul_defne": [63], "flag_gonul_matteo": [63], "flag_gonul_eleni": [63], "flag_gonul_zeynep": [63], "flag_gonul_kerem": [63], "flag_gonul_mehmet": [63],
 "flag_sahte_parca_hazir": [42], "flag_yuzuk_teslim": [63], "flag_selma_tanik": ["muhakeme"], "flag_dugun_yapildi": ["muhakeme", 63], "flag_tanik_sedef": ["muhakeme"], "flag_tanik_cemil": ["muhakeme"],
 "flag_tanik_ali": ["muhakeme"], "flag_tanik_ayse": ["muhakeme"], "flag_nare_gordu": ["muhakeme"], "flag_tanik_kefilsiz": ["muhakeme"], "flag_delil_bekir": ["muhakeme"],
 "flag_matteo_kefil_hayir": [42, 57], "flag_m2_dinledi": [61], "flag_son_a": [63], "flag_son_b": [63], "flag_son_c": [63], "flag_son_c2": [63], "flag_son_d": [63], "flag_kerem_ceza": [61], "flag_murad_ceza": [61],
 "flag_kefilsiz_siginak": [51, 58],
}

# ------------------------------------------------------------------ Mektuplar
LETTERS = [
 dict(id="L1", carrier="npc_hanci_hagop", perde=2, kind="Murad", tone="Kuru şefkat; zanaat benzetmesi", gist="Yola çıkma; kapılar kazılıyor; Defne’ye git; Kurtlar’a güvenme (yarı yanlış)."),
 dict(id="L2", carrier="npc_hanci_hagop", perde=7, kind="Murad", tone="Emir gibi öneri", gist="Ankara’da Ahi Baba’ya fermanı göster; kimseye anlatma."),
 dict(id="L3", carrier="npc_mehmet", perde=14, kind="Murad", tone="Sis ve fener benzetmesi", gist="Kuzeye, sisin içine; Kadırga seni bulur."),
 dict(id="L4", carrier="npc_ferhat", perde=21, kind="Murad", tone="Baharat benzetmesi", gist="Güneye; baharatın şifresi yolu açar."),
 dict(id="L5", carrier="npc_karadeniz_zeynep", perde=28, kind="Murad", tone="Kısa", gist="Ege’de Eleni’ye git; fener yanmıyorsa nedenini sor."),
 dict(id="L6", carrier="npc_eleni", perde=35, kind="Murad", tone="Utangaç", gist="Bedesten’de Emine var; kimseye güvenme, ama Emine’nin tezgâhında bekle."),
 dict(id="L7", carrier="npc_sivas_dursun", perde=42, kind="Murad", tone="Sakin", gist="Eğer bunu okuyorsan sonuna geldin. Göreme."),
 dict(id="L8", carrier="npc_defne", perde=49, kind="Murad", tone="Açık", gist="Bedel görünür olduktan sonra güven başlar."),
 dict(id="L9", carrier="npc_murad", perde=56, kind="Murad", tone="Veda", gist="Artık bu kapıdan ben değil, sen geçeceksin."),
 dict(id="F1", carrier="npc_rustem", perde=28, kind="Sahte (Gölge/Kerem, Rüstem eliyle)", tone="Matteo taklidi", gist="Matteo’nun gerçek günahına (rota satışı) sahte ‘Konsey’e rapor’ satırları eklenmiş; üç hilal filigranı."),
 dict(id="F2", carrier="npc_nuri", perde=36, kind="Sahte (Gölge/Kerem)", tone="Hagop taklidi", gist="Hagop’un ağzından Zümrüt’e ‘parça yerini söylerim’; ğ’ler kuyruklu (Hagop kuyruksuz yazar)."),
]

MYTHS = [
 dict(id="M1", perde=7, title="İlk Söz", gist="Şahmeran–Camsab motifinin Sultan Hanı versiyonu: ilk ahit karşılıklı rızayla bir öğün paylaşmaktır; ihanet ‘söz’ü değil ‘kefil’i uyutur. [W Şahmeran: Tarsus, Camsab/Cemşab, Lokman Hekim]"),
 dict(id="M2", perde=34, title="Uyuyan Kefiller", gist="Konsey’in propaganda masalı: Yedi Uyurlar’ın lütfu; uyuyanlar ‘seçilmiş’tir. [W Yedi Uyurlar: Efes/Tarsus tartışmalı]"),
 dict(id="M3", perde=63, title="Üç Gün Kanunu", gist="Han hikâyesi: Sultan’ın hanında ilk üç gün soru yok; güven bu üç günde bedelsiz ödünçle başlar. [W Kervansaray üç gün konaklama vakıf geleneği]"),
]

# ------------------------------------------------------------------ Sonlar
ENDINGS = [
 dict(id="A", name="Altı Ahit — Özgür Loncalar", trait="merhamet", canon="Merhamet +%15 zanaat hızı, +10★ (kanon [P])",
      idea="Yetki altı Kefil’e dağılır; her bölge kendi sınırlı süreli ahidini kurar; süresiz ahit yasaklanır; Konsey bir danışma kurulu olur.",
      strong="≥4 oy bayrağı + Ahi icazeti", weak="Reformlar bir on yılda aşınır; Rüstem’in sigortası kara borsada sürer.",
      sleepers="Bir mevsimde kademeli uyanış", cost="Altı bölge her yıl bir Kefil Sofrası düzenler (ritüel yük)"),
 dict(id="B", name="Altın Kervan İmparatorluğu", trait="kurnazlik", canon="Kurnazlık +%15 pazar kârı, +10★ (kanon [P])",
      idea="Konsey makinesini devralırsın; gönüllü ve ücretli kefil rotasyonu kurulur; refah ve düzen gelir, örtük bedel sürer.",
      strong="Kurnazlık ≥60 ve (Zümrüt ortaklığı ya da ≤3 oy)", weak="Makine seni yutar: Rüstem’in sigortası senin adına satılır.",
      sleepers="Ahit sahipleri uyanır; Zehra yönetilen uykuda kalır", cost="Her mevsim bir kefil rotasyonu seçersin"),
 dict(id="C", name="Kadim Muhafız — Uyuyan Bekçi", trait="yigitlik", canon="Yiğitlik/Hikmet: Savaş +10, Horasan Karaçelik Miğferi, +10★ (kanon [P])",
      idea="Bütün bedeli sen alırsın: ahdin kefili olursun ve her Zemheri’de uyursun; diğerleri hemen uyanır.",
      strong="Yiğitlik ya da Hikmet ≥60 (her zaman seçilebilir); C2 için Murad affı", weak="Tek kişilik bedel: kış uykusu mekaniği (öneri)",
      sleepers="Hepsi hemen uyanır", cost="Her kış 7 simüle gün uyku (yalnız hafif mekanik: öneri)"),
 dict(id="C2", name="Murad’ın Fedası (C alt sonu)", trait="merhamet", canon="C ile aynı kanon bonusu",
      idea="Murad affedildiyse bedelin yarısını o üstlenir; yıllık uyku nöbeti ikiye bölünür.",
      strong="flag_murad_affet", weak="—", sleepers="Hepsi hemen uyanır", cost="Kış uykusu yarıya iner"),
 dict(id="D", name="Üç Gün Kanunu — Açık Yol (gizli)", trait="hikmet", canon="Kanonda yok [Ö]: Hızır’ın Kıymığı Tılsımı + han bonusu",
      idea="Mühür kırılmaz ve tutulmaz: han misafirperverliğine dağılır; garanti biter, güven yeniden risk olur.",
      strong="6 oy + Hızır izi ≥3 + Kerem affı + Murad affı + Karakaş kazanıldı", weak="—",
      sleepers="Bir yılda yavaş uyanış; kimse zorlanmaz", cost="Bedel tek kişide değil, tüm yolcularda: ‘herkes biraz’"),
]

# ------------------------------------------------------------------ Muhakeme tanıkları (gizli 'Tanıklık Ağırlığı' W)
HEARING = [
 dict(id="w_defter_kopya", name="Gülek defter kopyası", flag="flag_defter_kopya", w=2, proves="uyku ekonomisinin kayıtları"),
 dict(id="w_bekir_defter", name="Bekir’in defteri", flag="flag_bekir_defter_ahi", w=2, proves="borç tuzağı ve yatak bedeli", neg="flag_bekir_defter_sat"),
 dict(id="w_selma", name="Selma", flag="flag_selma_tanik", w=1, proves="gece şifası ve yatak bedeli"),
 dict(id="w_sedef", name="Sedef’in annesi", flag="flag_tanik_sedef", w=1, proves="Sivas Şifaiyesi’ndeki uyku"),
 dict(id="w_cemil", name="Cemil", flag="flag_tanik_cemil", w=1, proves="Bekir sözleşmesi ve ak damga"),
 dict(id="w_ali", name="Yörük Ali", flag="flag_tanik_ali", w=1, proves="Kara Kış’ta hanların açık kapısı"),
 dict(id="w_ayse", name="Ayşe", flag="flag_tanik_ayse", w=1, proves="‘hastalık’ yalanı"),
 dict(id="w_kefilsiz", name="Kefilsiz aile", flag="flag_tanik_kefilsiz", w=1, proves="kefilsiz sınıfının oluşumu"),
 dict(id="w_nusret", name="Nusret Efendi", flag="flag_nusret_kayit_acti", w=2, proves="Şifaiye kayıtları (iç tanık)"),
 dict(id="w_kerem", name="Kerem", flag="flag_kerem_af", w=2, proves="Gölge’nin itirafı", alt="flag_kerem_cift_ajan"),
 dict(id="w_murad", name="Murad", flag="flag_murad_affet", w=3, proves="Mühürdarlık geçmişi ve ahit hatası", alt="flag_murad_sart"),
 dict(id="w_karakas", name="Karakaş", flag="flag_karakas_kazanildi", w=2, proves="Kara Kış’ta kervan ve kefilsiz avı", alt="flag_karakas_tarafsiz"),
 dict(id="w_nare", name="Nare’nin eli (Sofra etkisi)", flag="flag_sofra_yapildi", w=2, proves="ahit şartı yerine geliyor"),
 dict(id="w_nare_oda", name="Nare’nin odası", flag="flag_nare_gordu", w=1, proves="Zümrüt’ün gerçek sebebi"),
 dict(id="w_nuri", name="Nuri", flag="flag_nuri_taraf_ahit", w=1, proves="Konsey’in dedikodu ağı"),
 dict(id="w_matteo", name="Matteo", flag="flag_matteo_kefil_evet", w=2, proves="rota haritası ve kefil bedeli", alt="flag_matteo_itiraf"),
 dict(id="w_dugun", name="Düğün konukları", flag="flag_dugun_yapildi", w=1, proves="iyilik tanıklığı"),
]
HEARING_TIERS = [(16, "Konsey ilkeden mahkûm", "Konsey meşruiyetini yitirir (halk önünde mahkûm); epilogda uyanışlar törenle anılır"),
                 (8, "Islah kararı", "Konsey meşruiyeti sarsılır; yetkisi kısıtlanır"),
                 (0, "Konsey direnir", "Konsey meşruiyetini korur; epilog notu ‘Muhakeme tartışmalı’, uyanışlar itirazlı geçer")]

# ------------------------------------------------------------------ İlişki yayları (yoldaşlar)
ARCS = [
 dict(npc="npc_defne", name="Şifacı Defne", lie="Sır saklamak korur.", truth="Sır paylaşılınca yük hafifler.", key=[3, 9, 31, 45], heart30="Kekik Kokusu (P12)", heart60="Zehra’nın adı (P45)", heart90="Birlikte sır (flag_defne_barisma + q_gonul_defne)", end="Evlilik adayı (kadın NPC; erkek oyuncu)"),
 dict(npc="npc_matteo_conti", name="Matteo Conti", lie="Bir kez yanlış yapan hep yanlıştır.", truth="Bedelini bilerek yeniden güven.", key=[28, 29, 37, 42], heart30="Defterdeki Satır (P29)", heart60="Kefil olmak (P37)", heart90="Ateşkes kefaleti (P42/P57)", end="Evlilik adayı (erkek NPC; kadın oyuncu)"),
 dict(npc="npc_eleni", name="Kaptan Eleni", lie="Özgürlük kimseye bağlanmamaktır.", truth="Özgürlük, bedeli paylaşabilmektir.", key=[29, 30, 33, 54], heart30="Fener Bekçisi (P30)", heart60="Vakit (P33)", heart90="Fener ve Koğuş (P54)", end="Evlilik adayı (kadın NPC; erkek oyuncu)"),
 dict(npc="npc_karadeniz_zeynep", name="Yaylalı Zeynep", lie="Yüzünü gösteren sözünü bozar.", truth="Yüzünü açmak da bir güvendir.", key=[16, 17, 20, 56], heart30="Peçenin Ardı (P16)", heart60="Ulak itirafı (P20)", heart90="Peçe iner (P56 sonrası)", end="Evlilik adayı (kadın NPC; erkek oyuncu)"),
 dict(npc="npc_kerem", name="Kerem", lie="Küçük ihanetler büyük bedelden ucuzdur.", truth="Bedeli paylaşmadan sır tutmak ihanettir.", key=[8, 9, 17, 29, 41, 61], heart30="Yol Notları (P12)", heart60="Gölge’nin yüzü (P41)", heart90="Af ya da kopuş (D15)", end="Evlilik adayı yalnız karşı cins (kodda erkek NPC; kadın oyuncu); Af gerekir"),
 dict(npc="npc_mehmet", name="Kervancı Mehmet", lie="Rakamlar yalan söylemez.", truth="Yazılmayan sayfa da bir hesaptır.", key=[9, 14], heart30="Rakam ve Sır (P9)", heart60="Borç Defteri (P14)", heart90="—", end="Dost (evlilik adayı değil)"),
]

# ------------------------------------------------------------------ DLC kancaları (başlık kodda planlı [P]; bağ önerisi [Ö])
DLC = [
 dict(id="dlc_karadeniz_obur", name="Karadeniz’in Gölgesi (Obur)", hook="Kefilsizler/Zigana: uyku ekonomisinden kaçan kefilsizlerin sığınağı Karadeniz yaylalarında; ‘obur’ halk dilinde Kara Kış’ın aç hayaleti.", tie="P15–P21 yan kolu; D06 sonucu etkiler", w="[Ö]"),
 dict(id="dlc_kizil_krater", name="Gökten Düşen: Kızıl Krater", hook="Temel oyunda uzay/göktaşı yok [P GDD §3]: Mühür parçaları DÜNYASAL madenlerden (Kadim Oltu-Altın, Horasan çeliği); DLC yalnız ‘farklı bir mühür’ dokunuşu olarak göktaşı ekler.", tie="Bağ yok (kasıtlı) — çakışma önlenir", w="[P kısıt] [Ö bağ]"),
 dict(id="dlc_istanbul_hayaleti", name="İstanbul’un Hayaleti", hook="Alkarısı’nın adı (P38) ve Bedesten mahzeni; D14 sonuna göre mahzenin sakinleri değişir.", tie="P38, P62 sonrası", w="[Ö]"),
 dict(id="dlc_sahmaran_bahcesi", name="Şahmaran’ın Bahçesi", hook="İlk ahdin yeri: Belkıs’ın mağarası; M1’in ‘ilk öğün’ yeri; D07 kararına göre giriş şartı değişir.", tie="P23–P27, P53", w="[Ö]"),
 dict(id="dlc_yedinci_kapi", name="Yedinci Kapı (devam kancası)", hook="DUNYA-HIKAYE’deki 7. bölge (Fırat & Güneydoğu): P62 sonunda Kapı Taşı’nda çatlak, P63’te pusula yeni yöne döner.", tie="P62–P63", w="[P 7. bölge bilgisi] [Ö bağ]"),
]

# ------------------------------------------------------------------ Kanon karar seçenekleri (Dart StoryChoiceOption) ↔ kitap seçenekleri
CANON_OPT_MAP = {
 ("D01", "kopru"): "opt_act1_bridge", ("D01", "anlasma"): "opt_act1_bandit_deal", ("D01", "kilic"): "opt_act1_sword",
 ("D09", "ahi_denizci"): "opt_act2_ahi", ("D09", "venedik"): "opt_act2_venice", ("D09", "baris"): "opt_act2_scholar",
 ("D14", "a"): "opt_act3_seal", ("D14", "b"): "opt_act3_empire", ("D14", "c"): "opt_act3_awaken",
}

# ------------------------------------------------------------------ Eski adım → yeni Perde (kanon uyumu)
MIGRATION = [
 ("st_1_hagop_zarf", "sp_02_muhurlu_zarf"), ("st_2_gokcepinar_iz", "sp_03_kekik_murekkep"), ("st_3_bozkir_pusu", "sp_05_demir_sandik"),
 ("st_4_divrigi_ferman", "sp_07_ilk_soz"), ("st_5_ankara_mehmet", "sp_09_borc_defteri"), ("st_6_bozkir_erzak", "sp_11_kopru_kerestesi"),
 ("st_7_bozkir_karar", "sp_14_bozkir_gecidi"), ("st_8_samsun_temel", "sp_15_samsun_sis"), ("st_9_samsun_defter", "sp_20_seyir_defteri"),
 ("st_10_mersin_selin", "sp_22_kokunun_haritasi"), ("st_11_mersin_ihanet", "sp_25_sahmaranin_gozcusu"), ("st_12_ege_eleni", "sp_29_kiyi_fenerinin_sirri"),
 ("st_13_ege_liman", "sp_30_donanma_tedariki"), ("st_14_ege_ittifak", "sp_35_deniz_ittifaki"), ("st_15_istanbul_galata", "sp_38_bedesten_mahzeni"),
 ("st_16_istanbul_final", "sp_62_kadim_muhur"),
]

# ------------------------------------------------------------------ Persona (simülasyon) ve arketipler
PERSONAS = [
 dict(id="p1", name="Gündelik (günde 1 oturum, 25 dk)", h_per_day=4.0, note="0,42 sa canlı + 3,6 sa çevrimdışı (0,60×6 sa tavan) [P N-2]"),
 dict(id="p2", name="Düzenli (günde 2 oturum)", h_per_day=7.6, note="2×0,42 + 2×3,6 sa"),
 dict(id="p3", name="Hevesli (günde 3 oturum)", h_per_day=11.2, note="3×0,42 + 3×3,6 sa"),
 dict(id="p4", name="Haftasonu (2 gün × 3 oturum)", h_per_day=3.2, note="haftada 22,4 sa ÷ 7"),
 dict(id="p5", name="7/24 açık (sekme açık)", h_per_day=24.0, note="1 mevsim=1 hafta varsayımı bu kipte geçerli"),
]
# arketip: karar seçimleri (opt id), yan görev bayrakları, oy koşulları
ARCHETYPES = [
 dict(id="merhametli", name="Merhametli Usta", pref="merhamet",
      picks=dict(D01="kopru", D02="hagop_kefil", D03="borek", D04="siginak", D05="yoldas", D06="ahi", D07="panzehir", D08="kefil_ol", D09="ahi_denizci", D10="red",
                 D11="ateskes", D12="affet", D13="kazan", D14="a", D15="af"),
      side="all", hizir=4, qk=["sivas", "ankara", "samsun", "mersin", "aydin", "istanbul"], ahi_sinav=True, ustalik=6, tanik="all", sahte_parca=False, sofra=True),
 dict(id="kurnaz", name="Kurnaz Tüccar", pref="kurnazlik",
      picks=dict(D01="anlasma", D02="ode", D03="koku", D04="ihbar", D05="reddet", D06="sat", D07="soz", D08="emine", D09="venedik", D10="ortak",
                 D11="sahte", D12="sart", D13="tarafsiz", D14="b", D15="cift_ajan"),
      side="some", hizir=1, qk=["sivas", "mersin"], ahi_sinav=False, ustalik=2, tanik="few", sahte_parca=True, sofra=True),
 dict(id="yigit", name="Yiğit Muhafız", pref="yigitlik",
      picks=dict(D01="kilic", D02="direnis", D03="dovus", D04="ihbar", D05="reddet", D06="yak", D07="oldur", D08="hayir", D09="baris", D10="red",
                 D11="tam", D12="ceza", D13="dusman", D14="c", D15="ceza"),
      side="some", hizir=1, qk=["samsun", "ankara"], ahi_sinav=False, ustalik=2, tanik="few", sahte_parca=False, sofra=True),
 dict(id="hikmet", name="Hikmet Âlimi", pref="hikmet",
      picks=dict(D01="kopru", D02="hagop_kefil", D03="koku", D04="kefil", D05="yoldas", D06="ahi", D07="soz", D08="kefil_ol", D09="baris", D10="ortak",
                 D11="ateskes", D12="sart", D13="kazan", D14="c", D15="af"),
      side="most", hizir=3, qk=["sivas", "ankara", "samsun", "mersin", "aydin"], ahi_sinav=True, ustalik=4, tanik="most", sahte_parca=False, sofra=True),
 dict(id="hizir", name="Hızır’ın Misafiri (kusursuz yol)", pref="merhamet",
      picks=dict(D01="kopru", D02="hagop_kefil", D03="borek", D04="kefil", D05="yoldas", D06="ahi", D07="panzehir", D08="kefil_ol", D09="baris", D10="red",
                 D11="ateskes", D12="affet", D13="kazan", D14="d", D15="af"),
      side="all", hizir=4, qk=["sivas", "ankara", "samsun", "mersin", "aydin", "istanbul"], ahi_sinav=True, ustalik=6, tanik="all", sahte_parca=False, sofra=True),
 dict(id="acele", name="Acele Eden (yan görevsiz)", pref="yigitlik",
      picks=dict(D01="kilic", D02="ode", D03="dovus", D04="ihbar", D05="reddet", D06="yak", D07="oldur", D08="hayir", D09="venedik", D10="red",
                 D11="tam", D12="ceza", D13="dusman", D14="b", D15="ceza"),
      side="none", hizir=0, qk=[], ahi_sinav=False, ustalik=0, tanik="none", sahte_parca=False, sofra=False),
 dict(id="yalniz", name="Yalnız Kurt (yoldaşları reddeder)", pref="yigitlik",
      picks=dict(D01="anlasma", D02="direnis", D03="dovus", D04="ihbar", D05="reddet", D06="sat", D07="oldur", D08="hayir", D09="venedik", D10="oyala",
                 D11="sahte", D12="ceza", D13="tarafsiz", D14="c", D15="ceza"),
      side="few", hizir=0, qk=[], ahi_sinav=False, ustalik=1, tanik="none", sahte_parca=True, sofra=False),
]
