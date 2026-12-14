<a id="s19"></a>
## 19. Açık kararlar, riskler ve cevapsız sorular

> **Bu bölüm neden en sonda ama en önemlilerden?** Bu paketin bütün sayıları ve kimlikleri betiklerle *iç tutarlılık* için denetlendi; ama paketin **senin vereceğin kararlara** ve **hiç yapılmamış testlere** bağlı yanları var. Burada hepsi tek yerde: kanonla çakışan ya da kanonda olmayan *kararlar* (§19.1–§19.3), tek tabloda *riskler* (§19.4), ve *cevapsız sorular* (§19.5). “Cevabı olmayan soru kitabın en değerli çıktısıdır” (§13); bir cevabı sana yetersiz geliyorsa buraya ekle.

### 19.1 Kullanıcıya bırakılan kararlar — kanonla çakışan ya da kanonda olmayan

| # | Karar | Durum | Kitabın önerisi **[Ö]** | Etkisi |
|---|---|---|---|---|
| **K-1 · E-09** | **★ kaynağı.** Kanonda A/B/C sonları **+10★** verir; GDD “★ başka yolla kazanılmaz” der | Çelişki **[P]**; kitap veri paketinde kanon değerini *aynen* taşır (D14 `opt_act3_*` her biri +10★) | Sonlardan ★ vermek yerine **Miras Mührü unvanı** ve *ilk Miras’ta* ★ bonusu (§11.1) | GDD ile uyum; ★ ekonomisini koruma |
| **K-2 · Bekçi sözü** | Murad–Zehra “bekçi sözü”: *“Uyanana dek senin bekçin olurum.”* Murad’ın neden hâlâ yaşadığını açıklar (§13.6) | Mekanizma GDD’de ve kanonda **yok**; kitabın kurgusu | Beğenilmezse Murad’ın saklanma nedeni yalnız *Konsey’den kaçış* olur; §13.6’daki “ömrü bağlı” cümlesi ve P44’teki yıpranma betimi çıkarılır | P44 ve P61 monologları, Murad kartı |
| **K-3 · Kadro ayrıntıları** | 15 yeni karakter ve kartların *içeriği* (ghost, secret, örnek satır) kitabın önerisidir; **kanonda olmayan ayrıntılar:** Süleyman’ın çırağı, Kostas’ın borcu, Temel’in imzası (§6.17, §6.18) | Onayına açık | Kartı *başlangıç* say; ilk okuma/oyun testinde ses ayrımı bozulursa **kart değişir, beat’ler değişmez** | NPC eklemeleri (`npcs_additions.json`), portreler (15) |
| **K-4 · Gizli son D** | *Üç Gün Kanunu* kanonda **yoktur**; 6 oy + Hızır izi ≥ 3 + Kerem affı + Murad affı + Karakaş kazanıldı şartlarıyla açılır (§11.2) | Kitabın kurgusu | İstenmezse P62’deki D seçeneği ve P63 epilog varyantı kaldırılır; A/B/C etkilenmez (D yalnız şartlar sağlanınca görünen *ek* bir seçenektir) | P62, Hızır’ın dört izi |
| **K-5 · Yedinci değer** | Yedinci Kapı’nın değeri (§18.5): *Af* ya da *Karşılık* | **Bilerek konmadı** | DLC yazarı seçer; “Miras” adı kullanılmaz (prestij sistemiyle çakışır) | Yalnız DLC |
| **K-6 · Göç armağanları** | Eski kayıtta *atlanan* Perde’lerin **Hızır izi, hikâye eşyaları ve ipuçları** yeni kayda *armağan* edilir (§14.8.3) | Kitabın önerisi; kanonda göç kuralı yok | “Armağan yok” seçeneği de çalışır, ama bazı kapılar (eşya) takılabilir; V34 bu eşyaları sınar | Eski kayıtlı oyuncular |
| **K-7 · Gerçek-zaman tabanı** | Her Perde için en az **2 gerçek saat** gibi isteğe bağlı bir fren | Önerilmedi, **seçenek** olarak listelendi (§3.5) | Hızlı oyuncu (Altın Mühür ≈ 16–17 gün, 7/24 sekme ≈ 10 gün) hikâyeyi çabuk bitirir; hikâye ödül olduğundan *sorun değil* | Retention, IAP dengesi |

### 19.2 Romantizm, evlilik ve Mehmet / Ayşe

**Zemin [P].** Kanonda **12 evlilik adayı** vardır (Matteo, Mehmet, Defne, Eleni, Dursun, Emine, Temel, Zeynep, Ayşe, Ali, Selin, Selma); kitap **Kerem**’i ekler (13). Kodda **yalnız karşı cinsiyet** evlenir; kural: `marriageable` + ilişki ≥ 90 + mülk `unlocksMarriage` (§6.1, §10.5). DLC Karadeniz’in kanonu bir yeni evlenilebilir aday daha öngörür (§18.3).

| # | Soru | Bulgu | Seçenekler | Kitabın önerisi **[Ö]** |
|---|---|---|---|---|
| **R-1** | **Ayşe**’nin kocası Hasan uyuyor (P31, P32, P54) | Kanonda Ayşe `marriageable`; hikâyede kocası var | Hikâye boyunca `marriageable=false` geçersiz kılma; Hasan uyanınca da kalıcı kapalı | Geçersiz kılma uygula; veri paketi her iki yönde çalışır |
| **R-2** | **Cinsiyet dengesi** | Kitabın romantik yayları: *kadın NPC* 3 (Defne, Eleni, Zeynep), *erkek NPC* 2 (Matteo, Kerem) → **erkek oyuncu 3 yay, kadın oyuncu 2 yay** | (a) Mehmet’e romantik yay · (b) Temel/Ali’ye ikincil kısa yay · (c) *aynı cinsiyet* modu (kodda yok) | Önce **(b)**: en düşük maliyet; (c) ayrı bir *motor kararı* olarak ele alınmalı |
| **R-3** | **Mehmet** | Kodda `marriageable: true`; kanon dokunulmaz; kitap ona *romantik yay yazmaz* | (a) yay ekle · (b) dostluk olarak bırak | Dost olarak bırak; (a) seçilirse yay ayrıca yazılmalıdır (kitapta yoktur) |
| **R-4** | **Evlilik erişimi** | `initialRel` 78 olan Defne, ≥ 90 + mülkle *hikâyeye girmeden* evlenebilir | Evlilik koşuluna `flag_gonul_<npc>` bayrağı ekle (motor değişikliği, §14.2) | Ekle (tek satır koşul) |
| **R-5** | **Rehine** (P42) | En yüksek ilişkili {Defne, Matteo, Eleni, Zeynep}, **cinsiyetten bağımsız** | — | Romantik zorunluluk yok; hepsi iki cinsiyet için de bir *yoldaş*tır |

> **Kitabın veri paketi *her iki yönde de* çalışır:** yaylar bayrak tabanlıdır; evlilik kuralı motor tarafında tek satırdır. Karar *senindir*; kitap romantizmi hikâyenin *zorunlu* bir parçası yapmaz.

### 19.3 Kültürel duyarlılık ve yerel okuma

**Zemin.** Kitap gerçek kültürel malzemeyi (Ahilik, Hızır/Hıdır, Şahmeran, Alkarısı, Yedi Uyurlar, hanlar) **esin** olarak alır; türetilen kurumlar (Mühür Kanunları, Kızıl Mühür Konseyi, ak damga) **kurmacadır [Ö]**, tarihî iddia değildir (§0.1, §4.4). Hızır **konuşmaz, mucize yapmaz**, yalnız misafirlik bağlamında anılır; Şahmeran/Alkarısı **halk anlatısı düzeyinde, saygıyla ve az** kullanılır (§4.6).

| Unsur | Kitapta nasıl | Risk | Önlem **[Ö]** |
|---|---|---|---|
| **Ermeni hancı (Hagop, Kirkor)** | Aksan yok; *çay-börek-sayım* işlevsel sözcük | “Cana yakın hancı” klişesi | Yayından önce yerel okuyucu; klişeyi sorgulayan iki-üç satır *aynı okumada* sorulur |
| **Rum kaptan (Eleni)** | *Güverte-meltem*, fener; yatak bedelini sessizce öder | Fedakâr denizci klişesi | Eleni’nin **sivri dili, gururu ve kendi hedefi** (kart + iki düet: Matteo, Nusret; §6.12) bilerek yazılıdır; yerel okuma |
| **Venedikli (Matteo)** | *Kâğıt-defter*; geçmiş günahı gerçek (P28) | “Kurnaz tüccar” klişesi | Matteo şüphesi “yarı gerçek”tir: “hain” ve “dost” demek *ikisi de kısmen haklıdır* (D08, §7); okuma |
| **Ahilik (Süleyman)** | “Eline, beline, diline” sınavı; Ahi Baba | Kurumun ve ahlakî ethosun yanlış ya da süslü temsili | Ahilik **zanaat/ahlak** olarak, dinî otorite olarak değil; yerel/uzman okuma |
| **Hızır** | Yeşil hırkalı, sessiz yolcu; dört iz | Kutsal figürün hafif kullanımı | Konuşturma, mucize yok; saygı kuralı §17.1.2’de (madde 4); **yerel/dinî duyarlılık okuması** |
| **Şahmeran, Alkarısı** | İz ve mahzen ruhu; “zorlu rızanın ruhu” | Lohusa/anne imgesi (Alkarısı) hassas olabilir | Korkutmak değil *tema* (zorlu rıza); fazla/ayrıntılı betimleme yok |
| **Uyku, yatak, Şifaiye** | “Uyku hastalığı” örtü hikâyesi; koğuş, yatak bedeli | Gerçek hastalık/bakım yükü yaşayan aileler için hassas | Gerçek bir hastalığa gönderme yok; *bakım yükü ve karar hakkı* teması saygıyla işlenir; okuma |

**Okuma protokolü [Ö].** (1) *Ne zaman:* iki kez — **Perde kartları aşamasında** (kimlik, rol, motifler) ve **metin aşamasında**. (2) *Kim:* ilgili her topluluktan en az bir yerel okuyucu. (3) *Ne sorulur:* klişe mi? küçümseyici/yanlış ayrıntı var mı? kutsal bir şey hafife mi alındı? eksik ya da silinen bir ses mi var? (4) *Çıktı:* değişiklik listesi; her unsur için “okundu / değişti” notu. **Bu kitap bir yerel okuma yaptırmadı**; öneri olarak vardır.

### 19.4 Risk tablosu

*Etki: **Y**üksek · **O**rta · **D**üşük. “Durum”: hâlihazırdaki önlem.*

#### Denge ve tempo

| Kod | Risk | Etki | Önlem / durum | Bölüm |
|---|---|---|---|---|
| **R-DENGE** | **Sonların ve arketiplerin sayısal dengesi ayarlanmadı.** Simülasyon yalnız *ulaşılabilirliği* ölçer (V24–V26): A (Altı Ahit) güçlü biçimi için oy gerekir; B (Altın Kervan) güçlü biçimine Kurnazlık ≥ 60 ve (Zümrüt’le ortaklık *ya da* ≤ 3 oy) ile *kolay* ulaşılır (bilerek “uyarı sonu”); C en kolay yoldur. **Ekonomi (akçe/saat) benzetimi yapılmadı** | O–Y | Eşikler veridir (W ağırlıkları, oy sayısı, Kurnazlık eşiği); kod değişmeden ayarlanır. **Faz-2:** gerçek akçe/saat benzetimi + oyuncu testi | §11.2, §12, §14.9 (LT-ekonomi) |
| **R-HIZ** | Zaman hedefi varsayımlara bağlı: *(a)* derleme varsayılanı **4×** ise hikâye ≈ 15 güne iner; *(b)* Altın Mühür (çevrimdışı 24 sa) ≈ 16–17 gün; *(c)* 7/24 sekme ≈ 10 gün | O | Üretimde hız **1×** olmalı (A-01); isteğe bağlı gerçek-zaman tabanı (K-7) | §3.2, §3.5 |
| **R-OTURUM** | 25 dk/gün varsayımı: mobil oturum medyanı 5–6 dk’dır **[W]**; Perde ≈ 6 dk okuma | D–O | Perde tek oturuma sığar (≤ 9 dk, V21); Defter “Şimdiye dek” kartı | §3.3, §17.4.4 |

#### Veri ve entegrasyon

| Kod | Risk | Etki | Önlem / durum | Bölüm |
|---|---|---|---|---|
| **R-KANON** | **Kanon ödül sadakati (N-8).** Kanon ödülü *iki katmanlıdır*: adım ve seçenek. Önceki bir okuma seçenek eşyalarını *adım ödülü* sandı; düzeltildi. Yanlış okunursa çifte ödül ya da kayıp | Y | V16, V34 ve `canon_secenekler.json`; mutasyon sınaması yapıldı (§14.9.1). **Kalan risk:** kanon anlık görüntüsü **statik okumayla elle** çıkarıldı (LT09’da otomatik Dart çıkarıcı yok) | §2.2, §14.8, §14.9 |
| **R-ŞEMA** | Yeni eşya/tarif/NPC kayıtları **kanon yükleyici şemasında olmalı**; ilk taslakta `nameKey` eksikti ve yer tutucu adlar vardı (düzeltildi: V35) | Y→D | V35 yeşil; **kalan risk:** yükleyici *kendi dalınızda* değiştiyse yeniden doğrulayın | §14.7.1, V35 |
| **R-GÖÇ** | Eski kayıtlar: 17 kanon ilerleme noktası → Perde; atlanan Perde’lerin armağanları (K-6) | O | `migration_states.json` + T4/T5 + dual-write | §14.8 |
| **R-ÇALIŞMA** | Motor eklemeleri (Perde durum makinesi, diyalog kipleri, damlalar, presence override, **aşamalı görev motoru**) **kodda yoktur**; LT14–LT17 yalnız şartname | O–Y | WP-1…WP-8 (tahmini **41–63 kişi-gün [Ö]**; ölçüm değil) | §14.10 |
| **R-DOĞRULAMA** | Doğrulayıcılar yalnız **iç tutarlılığı** ölçer; hiçbir şey derlenmedi/oynanmadı | Y | Mutasyon sınaması *kısmen* yapıldı (§20); sizin dalınızda yeniden çalıştırın | §14.9, §20 |

#### Yazım ve üretim

| Kod | Risk | Etki | Önlem / durum | Bölüm |
|---|---|---|---|---|
| **R-METIN** | **En büyük iş kalemi:** P04–P63 diyalogları **taslak olarak yazıldı** ama hiçbir insan okumadı (okuma ve elden geçirme işi duruyor); {{VAL:side_unwritten}} yan görev diyaloğu, 60 ipucu satırı, 11 mektubun JSON metni, damlalar (≈ 150–250) ve `reactiveGreetings` **yazılmadı**; 189 sahne satırı *künyedir*, metin değil | Y | Dilim şablonu (§15), atölye süreci (§17.10), Kısım Kısım okuma ve yazım | §14.10.2, §17.10.2 |
| **R-SES** | Ses ayrımı yalnız **sözcük ayrımı lint’iyle** (C14) ölçülür; *doğallık, mizah, “gerçek ses”* test edilmedi | O | Kör ses testi (§17.1.2); üç okuma (§17.10.1) | §6.16, §17 |
| **R-ISIM** | **P8’de 4 yeni isim** (Süleyman, Selma, Rıfat, Kerem) → isim bütçesi uyarısı (C17 danışma) | D–O | Kerem P8’de *adsız* yol arkadaşı, adı P9’da (§6.17) | §6.17 |
| **R-GECYUZ** | **Geç yüz:** Matteo ve Eleni’nin ilk sahnesi **P29**, Zümrüt ve Karakaş’ın **P39** — oyuncu bağı geç kurulabilir | O | İzler erken (P2 paraf, P9 defter, P14 ad; §13.19); kanallar (mektup, söylenti) ve Han Köşesi; *bağ* sorusu oyun testinde | §13.19, §6.13 |
| **R-BEKCI** | Bekçi sözü (K-2) kanonda yok | D | K-2’deki geri alma yolu | §13.6 |
| **R-RENK** | **Yeşil motif** Hızır’a (yeşil hırka/iplik) ve Murad’ın kekik ağına (kekik yeşili mum) ayrılır; başka bir yeşil dikkat dağıtır. Kerem’in yalan ayrıntısındaki papağan **sarıya çevrildi** (P41) | D | Renk motifi: kırmızı = Konsey, yeşil = Murad ağı ve Hızır, beyaz = ak damga | §5.3, §16.3 |

#### Sanat ve içerik

| Kod | Risk | Etki | Önlem / durum | Bölüm |
|---|---|---|---|---|
| **R-SANAT** | **13 yeni simge** (`ico_*`) ve **15 yeni portre** çizilmedi; `spriteId`/`portraitId` yer tutucu *adlardır*. Ak/kızıl damga arayüzü ve P63 epilog kareleri sanat gerektirir | O | Yer tutucu simge ve silüet portre ile yazım sürdürülebilir; sanat işi ayrı iş paketi | §14.10.2 |
| **R-TARIF** | `rec_kapi_kilimi` bir **Büyük Heybe** tüketir: kanonda tiftik/yün hammaddesi yoktur | D | Kanon tarif dengesi sizin dalınızda gözden geçirilir | §12.6 |
| **R-KULTUR** | §19.3 | O–Y | Yerel okuma protokolü; **yapılmadı** | §19.3 |
| **R-ESIN** | Edebî/folklorik esin: yalnız *soyut ilke*; ad, olay, sahne, cümle alınmadı | D–O | Kopya kontrol listesi (§4.6); yayından önce bağımsız editör okuması önerilir **[Ö]** | §4.5, §4.6 |
| **R-KAYNAK** | Web kaynakları **arama özeti düzeyinde**; tam metinler tek tek okunmadı | O | Her [W] kaynağı “yön gösterici” say; kritik karardan önce kaynağı kendin aç (§20) | §20 |

### 19.5 Cevapsız sorular

Kitabın cevaplayamadığı, kullanıcıya ya da ilk oyun/okuma testine kalan sorular:

1. **★ nereden gelir?** (K-1) — Sonlar mı, Miras Mührü mü?
2. **Murad neden hâlâ yaşıyor?** (K-2) — Bekçi sözü kalsın mı?
3. **Üç Gün Kanunu (D) gerçekten istenir mi?** (K-4) — Gizli son tasarımdaki ağırlığı taşır mı?
4. **Romantizm kapsamı** (R-1…R-5): dengeyi hangi yolla kurarız?
5. **Gerçek-zaman tabanı** (K-7): hikâyeyi *bilerek* yavaşlatmak istiyor muyuz?
6. **Hızlı oyuncu** için ifşa ritmi korunur mu? (“Her ifşadan önce ≥ 3 ipucu Perde’si” kuralı, §3.5; **oynanarak doğrulanmadı**.)
7. **Ton:** Hagop’un kuru mizahı ve Murad’ın zanaat benzetmeleri *Türkçe sesle* tutuyor mu? (**okunmadı**; §17.1.2 kör ses testi.)
8. **Yiğitlik dengesi** (§17.2.2 madde 9): savaş/yüzleşme Perde’lerinde dört ton dengelenir mi?
9. **Ekonomi:** akçe/saat eğrisi ve beceri kapıları (V22) gerçek oyuncuda *çeşni* gibi mi hissettiriyor, *duvar* gibi mi? (**benzetim yok**.)
10. **Yedinci değer** (K-5) ve DLC’lerin ses/türü ana hikâyenin Kanunlarına nasıl oturur? (**yazılmadı**.)
11. **Yerel okuma** (§19.3): kim yapar, ne zaman?
12. **Eski kayıt göçü** (K-6): armağanlar adil mi, gereksiz mi?

### 19.6 Karar sırası önerisi

| Sıra | Karar | Neden önce? | Kim |
|---|---|---|---|
| 1 | **K-1 (★)** ve **K-7 (gerçek-zaman tabanı)** | Ekonomi/IAP’i etkiler; sonra değişmesi pahalı | Ürün sahibi |
| 2 | **K-6 (göç armağanları)** | WP-2’yi (6–9 gün) belirler; eski kayıtlı oyuncu varsa kritik | Mühendis + ürün sahibi |
| 3 | **R-2 / R-4 (romantizm kapsamı, `flag_gonul_*`)** | Motor değişikliği ve NPC yaylarını etkiler | Ürün sahibi + yazar |
| 4 | **K-2 (bekçi sözü)** | P44 ve P61 taslağı **bekçi sözü cümlesini içermiyor** (Murad’ın yıpranma betimi de yok); karar verilince bu iki diyalog ve §13.6 buna göre düzeltilmeli | Yazar |
| 5 | **K-3 / K-4 (kadro ayrıntıları, gizli son D)** | Portre/sanat işini ve P62’yi belirler | Ürün sahibi + sanatçı |
| 6 | **Kültürel okuma planı** (§19.3) | Metinler yazılmadan *kart aşamasında* ilk okuma yapılırsa en ucuzu | Yayıncı |
| 7 | **K-5 (yedinci değer)** | Yalnız DLC’yi etkiler | DLC yazarı |
