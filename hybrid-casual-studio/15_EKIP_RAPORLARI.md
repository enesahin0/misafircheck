# 15 — Ekip raporları (Cookie Mood, 23 Aralık)

14 uzman ajanın raporları, geldiği gibi. Karar ve sıra: `14_STUDYO_INCELEMESI.md`. Oyuncu paneli canlandırmadır, gerçek insan değildir. Resim adları deneme klasörüne aittir, depoda yoktur.


---

# Baş oyun tasarımcısı

**BAŞ OYUN TASARIMCISI RAPORU**

**1. Puan: 6/10.** Kesme gerçek bir oyun. Diğer dört adımda oyuncu karar vermiyor, söyleneni yapıyor. 30. bölüm 5. bölümden daha uzun, ama düşündürdüğü şey neredeyse aynı.

| Adım | Karar var mı? | Tahmini süre |
|---|---|---|
| Açma | Yok | 3-6 sn |
| Kesme | **Var: yer ve sıra** | Kurabiye başı 3-4 sn |
| Yoğurma | Az: ne zaman | 10-12 sn (toplama ve açma dahil) |
| Fırın | Yok, refleks | 9-12 sn (oyuncunun payı 2 sn) |
| Süsleme | Yok, alan doldurma | Kurabiye başı 13-17 sn |

Süreler koddan hesaplandı, insanla ölçülmedi.

**2. İyi olan**
- **Kesme bulmacası çalışıyor.** Kaba denememde rastgele kesen oyuncu, kesme mührünün şartını 4. bölümde 6 denemede 0, 40. bölümde 2 kez tutturdu. Dikkatli oyuncu ikisinde de tutturdu.
- **İki renkli hamur en iyi fikir.** Önce düz renkleri kesip sonra ebruli yoğurmak gerçek bir plan (l9_08–l9_13).
- **Ceza yumuşak.** Kötü iş bölümü kaybettirmiyor, az kazandırıyor.

**3. Sorunlar**

1. **Süsleme oyunu yutuyor** (hand.ts:164, icetable.ts:70).
   - Her kurabiyede aynı iş var: torbayı tut, 1 sn bekle, doldur, kutuyu tut, 1 sn bekle, serp.
   - Tahminim 5. bölümde 49, 30'da 67, 50'de 95 sn; ileride bölümün yarısından fazlası.
   - Çözüm: şekeri her kurabiyeye değil, siparişin istediği 1-2 kurabiyeye koymak. İlk kurabiyeden sonra beklemeyi 0,4 sn'ye indirmek.
   - *Orta, kritik.*

2. **Oyunun kalbi olan yoğurma ceza gibi sunuluyor.**
   - Kart "Hiç yoğurmadan" ya da "En çok 1 yoğurmayla" diyor; fazlası −3 para (l10_01, l10_06).
   - 4, 7, 10 ve 21. bölümlerde yoğurmak mührü kaybettiriyor. 1. bölümde tek kurabiye var, yani yoğurma hiç yaşanmıyor.
   - Çözüm: her bölüme kısa bir yoğurmayla başlamak, bunu hakka saymamak. Hedefi "hamuru iyi kullan" diye yazmak.
   - *Küçük-orta, kritik.*

3. **32. bölümden sonra yeni bir şey yok** (order.ts:6, hand.json).
   - Sekiz kalıbın hepsi 22'ye kadar, son merdane 32'de geliyor. Kalan 26 bölüm aynı parçaların karışımı.
   - Çözüm: aşağıdaki mekanikleri 12, 22 ve 34'te açmak; sonra her 6-8 bölümde küçük bir yenilik.
   - *Orta, kritik.*

4. **"Bir bölüm daha" isteği yarıda sönüyor.**
   - Hesabıma göre 15 dükkân parçası, kusursuz oyuncuda 24, ortalama oyuncuda 31. bölümde bitiyor. Sonra paranın işi kalmıyor.
   - Sonuç kartı sıradaki yeniliği de göstermiyor (bolum30_22).
   - Çözüm: parayla krema rengi ve şeker çeşidi açmak; karta "2 bölüm sonra: …" satırı eklemek.
   - *Orta, önemli.*

5. **Açmanın sonucu hiçbir şeyi değiştirmiyor** (hand.ts:59, 144).
   - Kaç çekiş yaparsan yap aynı hamur çıkıyor. "Mükemmel/Kötü" yazısı mührü de parayı da etkilemiyor.
   - Çözüm: "Kötü"yü kaldırmak, yalnız övmek. Asıl derinlik için aşağıdaki B.
   - *Küçük, önemli.*

6. **Fırın rahatlatmıyor, refleks istiyor** (main.ts:267).
   - 22. bölümden sonra yeşilde yaklaşık yarım saniye var; ilk iki pişirmede 1,1 sn idi. Üstelik 7 sn'den fazlası izleme.
   - Çözüm: ibrenin hızını 1,5'te sabitlemek. 5. pişirmeden sonra kapı ve tepsi hareketlerini %35 kısaltmak.
   - *Küçük, önemli.*

**Önerdiğim 3 mekanik**
- **A. Süsünü sen seç (12. bölüm).** Masada üç krema rengi durur; sipariş bazen rengi söyler, bazen "sen seç" der. Şimdi renk kalıba bağlı: düz hamurda kalp hep kırmızı-pembe (icetable.ts:8). *Küçük-orta.*
- **B. Hamura biçim ver (22. bölüm).** Açmadan önce uzun, geniş ya da yuvarlak çizgiden biri seçilir. Hamur miktarı aynı, sığan kalıplar farklı; açma kesme bulmacasına bağlanır. Bölümler yeniden ayarlanmalı. *Orta.*
- **C. Ebruliyi sen durdur (34. bölüm).** Az yoğurursan iri damar, çok yoğurursan ince damar çıkar. Sipariş bazen "iri damarlı" ister; yanlışı yok, isteğe uyana bahşiş var. *Orta.*

**4. Tek değişiklik:** Süslemeyi kısaltıp seçim eklemek: şeker yalnız istenen 1-2 kurabiyeye, renk oyuncudan. En uzun angarya, en kişisel ana dönüşür.

**5. Bakamadıklarım**
- Telefonda hissi, sesi ve titreşimi deneyemedim.
- Gerçek oyuncu süresi yok; oyunu kendim oynamadım, resimlere ve koda baktım.
- Kesme denemem küçük: bölüm başına 6 rastgele oyun, yalnız tek renkli hamur.
- Para hesabımda ortalama oyuncu, işin %85'ini doğru yapan ve her bölümü bir kez oynayan biri.
- 32'den sonrasını yalnız bölüm listesinden inceledim.


---

# Bölüm ve denge tasarımcısı

**BÖLÜM VE DENGE (denge)**

**1. Puan: 4/10.** İlk 12 bölüm yeniliklerle dolu, sonrası büyük ölçüde aynı bölümün tekrarı; zorluk da oyuncuya neredeyse hiç dokunmuyor.

**2. İyi olan**
- İlk 12 bölümde neredeyse her bölüm bir yenilik getiriyor.
- İki renkli hamur gerçek bir karar: önce düz renkleri kes, sonra yoğur (`l9_05cut0`).
- Hamur miktarı taklit oyuncuyla ayarlanmış (`tune.ts`).

**Ne zaman ne geliyor?**

| Bölüm | Yeni olan |
|---|---|
| 1-3 | kalp, ay, bilmece |
| 4-6 | havuç, şeker, açık renk pişirme; aklında tut; koyu renk pişirme |
| 7-10 | kakaolu hamur; ağaç; ebruli ve iki tepsi; yıldız |
| 12 | orta merdane, 5 kurabiye |
| **13-20** | **hiçbir şey (8 bölüm)** |
| 21-22 | adam, taç |
| 26-28 | sarı/mavi/yeşil hamur, 6 kurabiye |
| 32 | büyük merdane |
| **33-56** | **hiçbir şey (24 bölüm)** |
| 57 | 7 kurabiye |

**Zorluk eğrisi.** Taklit oyuncunun kesme mührünü alma oranı (bölüm başına 12-30 deneme, kabaca okunmalı):

| Bölümler | Oran |
|---|---|
| 1-6 | %97 |
| 7-11 | %90 |
| 12-20 | %86 |
| 21-31 | %71 |
| 32-42 | %64 |
| 43-48 | %51 |
| 49-57 | %87 |
| 58 | yaklaşık %30-40 |

Sona doğru oyun kolaylaşıyor, son bölüm birden zorlaşıyor.

**3. Sorunlar**

1. **33-56 arası boş.** `hand.json`: yeni şekil, hamur ya da alet yok. Oyuncu "hepsini gördüm" der. *Çözüm:* aşağıdaki plan. **Büyük, kritik.**

2. **Dükkân yarı yolda bitiyor (doğrulandı).** `tests/hamur-street.test.ts:6` kurabiye yerine tepsi sayıyor. Gerçek sayıyla dükkân dikkatli oyuncuda 25., normalde 29., zayıfta 37. bölümde bitiyor. Normal oyuncunun elinde 58. bölümde 2.180 boş para kalıyor. *Çözüm:* testte `l.t.flat().length`. Yeni fiyatlar: 6, 25, 45, 75, 110, 140, 170, 195, 220, 250, 280, 310, 340, 370, 430. Hesabımla bitiş 44. / 51. bölüm, en uzun bekleme 6 bölüm. Zayıf oyuncu son parçayı 58'e kadar alamıyor. **Küçük, kritik.**

3. **Dinlenme bölümü yok.** `tune.ts` her beşinci bölümü kolay kuruyor, ama sonradan araya giren 18 iki renkli bölüm bu sırayı bozmuş. 28'den sonra yalnız 30. bölüm 4 kurabiyeli, kalanlar 5-7. Sadece süsleme, hiç duraksamayan elle, bölüm başına 18 saniyeden (1-11) 37 saniyeye (32-58) çıkıyor; gerçek oyuncuda daha uzun. *Çözüm:* her 5. bölüm 2-3 kurabiye, her 10. bölüm bir gösteri kurabiyesi. **Orta, önemli.**

4. **Aynı süsleme 279 kez.** Krema alanı ve süs yeri yalnız şekle bağlı (`ice.ts` `PART`), krema rengi de sabit (`icetable.ts` `LOOK`; üç renkli hamur istisnası var). Kalp 51, şeker 45, yıldız 44 kez geliyor. *Çözüm:* şekil başına 3 süs düzeni (tam, kenar, iki renk). **Orta, önemli.**

5. **24 ve 30 aynı bölüm.** İki adam, taç, şeker; hamur 19 ve 19,1; ikisi de koyu pişiyor. Ayrıca açılan hamur her bölümde aynı yuvarlak dikdörtgen (`hand.ts:60`, `sheet(area, 1)`); yalnız boyu değişiyor. *Çözüm:* 30'u değiştir; 4-5 hamur biçimi ekle (uzun, yuvarlak, yarım ay), ardından `tune.ts` ile yeniden ölç. **Orta, önemli.**

6. **Zorluk hissedilmiyor.** Sakar taklit oyuncu bile kurabiyeleri ortalama %96-99 dolu kesiyor. Fazla yoğurma yalnız 3 para, bölüm ise 40-60 kazandırıyor. Can geri gelmesin; fark ödülle gelsin: yoğurmadan bitirene "Tek hamur" bahşişi +%25. **Küçük, güzel olur.**

**Zayıf yerler için plan.** İşaretli (✓) olanların resmi oyunda var, elle sürümde kullanılmıyor; kodu yine yazılacak.

| Bölüm | Yeni |
|---|---|
| 14 | Damla çikolatalı hamur ✓: kalıbı damlaların üstüne koy |
| 17 | Küçük yuvarlak kurabiye ✓: dar boşluğa sığar (kalıp çizgisi eksik) |
| 20 | Dinlenme: 2 kurabiye |
| 24 | "Ya bu ya o": iki kalıptan birini seç |
| 30 | Tek dev kalp, uzun süsleme |
| 35 | Krema rengini oyuncu seçer |
| 40 | Dinlenme: tek dev adam |
| 44 | Pencereli kurabiye: ortasından küçük kalp çıkar |
| 48 | Damla çikolata ve ebruli birlikte |
| 52 | Serbest gün: kalıpları oyuncu seçer |
| 55 | Dinlenme: 2 kurabiye |
| 58 | Büyük final: dev kurabiye ve 3 küçük |

Böylece 13'ten sonra yeni bir şey için en uzun bekleme 5 bölüm olur.

**4. Tek değişiklik:** 33-56 arasını bu planla doldurmak. Aynı gün yapılacak küçük iş: dükkân fiyatları.

**5. Bakamadıklarım**
- Gerçek oyuncu verisi yok; sayılar taklit oyuncudan. Kaçıncı bölümde bırakıldığını bilmiyorum.
- Parmakla kesme ve süsleme zorluğunu telefonda denemedim; bölümün toplam süresini ölçmedim.
- Yeni fiyatları yalnız hesapla denedim, hediye kutusunun parası dahil değil.
- Plandaki yeni bölümler oynanmadı.

Hesap dosyaları: `denge/` (`stat.ts`, `sim.ts`, `sim.jsonl`, `eco.ts`, `eco2.ts`, `ice.ts`). Depoda hiçbir şey değiştirmedim.


---

# Arayüz tasarımcısı

**ARAYÜZ RAPORU (UI/UX lideri)**

**1. Puan: 7/10.** Görünüş üst düzey ve tutarlı. Puanı düşüren, tek dokunuşla kaybolan emek, kartın dışına taşan yazı ve anlatılmayan ödüller.

**2. İyi olan**
- Tek dil: ana düğmeler kırmızı ve büyük (80 px), altta, başparmağın yerinde. Pano, tente ve tepsi her ekranda aynı.
- Fırın ekranı (`bolum01_07clock`): tek iş, büyük saat, yeşil alan. Okumadan anlaşılıyor.
- Görev kartı ile sonuç kartı aynı üç satırı, aynı sırayla kullanıyor.

**3. Sorunlar**

1. **Ev düğmesi emeği siliyor. KRİTİK, küçük-orta iş.**
   - Nerede: `main.ts:40` ve `115`. Bölüm içinde eve tek dokunuş, sormadan menüye atıyor. Telefonun geri tuşu da öyle (`main.ts:456-462`; fırın sırasında geri tuşu kapalı). Yarım bölüm hiçbir yerde saklanmıyor (`main.ts:24`).
   - Neden: 4. kurabiyeyi süslerken yanlış dokunan her şeyi kaybeder. Kurucunun "emeğini elinden alma" ölçüsüne ters.
   - Çözüm: ilk kesimden sonra küçük kart çıksın: "Devam et" (kırmızı) / "Menüye dön". Ayarlardaki "Baştan başla" da sorsun. Daha iyisi (orta iş): yarım bölümü saklamak.

2. **Kartın dışına taşan satır yalnız hediye kutusunda değil. KRİTİK, küçük iş.**
   - Nerede: `siparis_kutusu`. Sebep `style.css:105`: uçan hediye resmi için yazılan `.gift` kuralı, aynı adı taşıyan kart satırını da yerinden oynatıyor.
   - "Yeni merdane!" satırı da aynı adı kullanıyor (`main.ts:132`). Yani **12. ve 32. bölümde** her oyuncuda bozuk olmalı. Bunu koddan çıkardım, resmi yok.
   - Çözüm: kuralı `.pal .gift` yapmak, sonra 12, 32 ve kutu kartının resmini çekmek.

3. **Mühür ve çubuklar anlatılmıyor. ÖNEMLİ, küçük iş.**
   - Nerede: `bolum01_14end`. Altta bir desen "6/6", gri bir gölge "3/5". Neyin 3'ü, belli değil. Görev kartındaki boş yuvarlakların mühür olduğu da yazmıyor. `l9_24end`'de pişirme %76, mühür yok, sebebi de yok.
   - Çözüm: çubukların üstüne "Yeni zemin" ve "Poğaça", sayıların yanına para ve mühür resmi. Boş yuvarlakta soluk mühür izi. İlk sonuçta aşçıdan tek cümle: "Mühürler yeni ekmek açar."

4. **Hamur yetmeyince ekran çelişiyor. ÖNEMLİ, küçük iş.**
   - Nerede: `bolum03_07stuck`. Kırmızı düğme "Yoğur" diyor, eldiven ise kalıbı gösterip eksik kesmeyi öğretiyor (`hand.ts:198-205`). Aşçı konuşunca yoğurma hakkı sayacı da gizleniyor (`style.css:25`), tam gerektiği anda.
   - Çözüm: tam yer kalmadıysa eldiven "Yoğur"a gitsin. Sayaç konuşma sırasında da görünsün.

5. **Süslemede ekranın altı boş, iş yukarıda. ÖNEMLİ, orta iş.**
   - Nerede: `bolum01_09plate`. Tabak 165-475. pikselde, altındaki 316 piksel (ekranın %37'si) boş tepsi ve tezgâh. En ince iş, tek elle tutarken en zor uzanılan yerde.
   - Çözüm: merdanede olduğu gibi tepsi aşağı insin (`hand.css`'teki %38 kayma). Tabak yaklaşık 70 piksel aşağı gelsin, eni 340'tan 375'e çıksın. Yer hesabı `hand.ts:159`.

6. **Dükkânda isimler ve okunurluk. GÜZEL OLUR, küçük iş.**
   - Aynı yer menüde "Dükkân", tabelada "Fırınım", aşçıda "fırın". "Vitrin" hem 75 paralık eşya hem ekmek ekranı; ona "Ekmekler" etiketi götürüyor.
   - Yeşil üstüne beyaz fiyat ve etiketin kontrastı 2,7. Bu boyda en az 4,5 gerekir.
   - Çözüm: yer adı her yerde "Fırınım", ekmek ekranı "Ekmekler". Yeşili `#14803c` yapmak (yaklaşık 5).

**Bölümler arası dokunuş:** düz durumda 2 (Devam, Hadi), iyi. Ekmek açılıp eşyaya da para yetiyorsa, satın almadan bile 4. Alınabilecek eşya varken sonuç kartında doğrudan "sonraki bölüm" yok. Biriktirmek isteyen her seferinde dükkâna uğruyor. Küçük bir "Sonraki bölüm" yazısı yeter.

**4. Tek değişiklik:** Eve dönmeden önce sormak. Diğer kusurlar kafa karıştırır, bu oyuncuyu kaybettirir.

**5. Bakamadıklarım**
- Gerçek telefonda parmağın neyi kapattığı, titreşim, ses, geçişlerin akışı.
- 12. ve 32. bölümün kartı, tablet, 360x640'ta kesme ve süsleme.
- `rawb_02`'de "Çiğ kaldı" kartının arkasında çiğ kurabiye yerine boş kalıp görünüyor. Resmi çeken betiğin işi olabilir, elle bakılmalı.


---

# Sanat yönetmeni

**SANAT YÖNETMENİ RAPORU**

**1. Puan: 6,5 / 10.** Renkler ve malzemeler tek elden çıkmış. Ama en önemli nesne olan hamur, ekranın en az iştah açan şeyi.

**2. İyi olan**
- **Tek dünya:** Kırmızı-krem-nane renkleri ve parlak oyuncak dokusu tabelada, fırında, saatte, tepside ve odada aynı.
- **En güçlü resim `bolum01_12strewing`:** Krema ıslak ve kalın, şekerler gerçekten üstünde duruyor.
- **Karakterler ve bitmiş oda (`oda_15parca_bitti`):** Yedi müşteri ve usta tek bakışta ayırt ediliyor. Eski/yeni oda farkı çok net.

**3. Sorunlar**

1. **Hamur patates gibi duruyor (kritik, orta).**
   - **Nerede:** En zayıf resim `bolum01_06ready`; ayrıca `bolum03_08heaped`.
   - **Neden:** Hamur ile un aynı parlaklıkta (kontrast 1,19; tahtayla 1,11). Alt kenarı kirli kahveye dönüyor (188,147,100). Kesik yerler yuvarlanıp sümüklü böceğe benziyor. Kenar tırtıklı: `dough.ts:54` pikseli "ya var ya yok" diye kesiyor (`discard`).
   - **Çözüm:** Rengi sıcak kreme çek (yaklaşık #FBE6BC). Lekeleri yarıya indir. Alt gölgeyi şeftali yap (#E3B47C). Hafif ipeksi parlaklık ekle. Kalıbın kestiği kenarı dik ve temiz bırak. Dış kenarı yumuşat.

2. **Müşteri masanın içinden çıkıyor (önemli, orta).**
   - **Nerede:** `bolum01_14end`, `l9_24end`.
   - **Neden:** Masaya tepeden, insana karşıdan bakıyoruz; baş tahtadan bitmiş gibi. Kaptanın şapkası da karta yapışık. Ödül anı ucuz görünüyor.
   - **Çözüm:** Sonuçta masa aşağı insin, arkada fırın ekranının mavi duvarı görünsün (`ov_wall` hazır). Müşteri tezgâhın arkasında, omuzları görünür dursun. Kartla arasında en az 12 piksel kalsın.

3. **Kartta yazı taşıyor: gerçek hata (önemli, küçük).**
   - **Nerede:** `siparis_kutusu`. "Fırına yeni tabela" sol alta düşmüş, çerçevenin üstüne binmiş.
   - **Neden:** `style.css:105` içindeki `.gift` kuralı, ikram resmi için yazılmış. `main.ts:132` aynı adı kart satırına da veriyor.
   - **Dikkat:** Aynı kod 12. ve 32. bölümde büyük merdane satırında da çalışıyor. Orada da bozuk olmalı; resmini görmedim.
   - **Çözüm:** İki addan birini değiştir.

4. **Masa kirli görünüyor (önemli, küçük).**
   - **Nerede:** `counter.webp`, yani bütün masa ekranları.
   - **Neden:** Pencere çubuğu gölgesi (`art/kitchen.py`, "window bars") hamurun altında çapraz leke gibi. Un da beyaz değil, pembe kum (236,190,158).
   - **Çözüm:** Çubuk gölgelerini kaldır. Unu #FFF6EA yap, kenarlarda yoğun, ortada seyrek olsun. Tahtayı biraz koyult. Hamur kendiliğinden öne çıkar.

5. **Süslemede ekranın üçte birinden fazlası boş (önemli, orta).**
   - **Nerede:** `bolum01_09plate`, `bolum01_13iced`. Boş tepsi ve nane tezgâh, yüksekliğin %37'si.
   - **Neden:** En güzel an küçük kalıyor.
   - **Çözüm:** Süslemede tepsi yarıya kadar aşağı insin, tabak yaklaşık %15 büyüsün. Biten kurabiye hemen tepsideki yerine dönsün.

6. **Yarım kalmış küçük çizimler (güzel olur, küçük).**
   - `br_ev`: Kurabiye evin çatısı ve bacası düz kesilmiş. Bu, 112 mühürlük son ödül. Kamerayı uzaklaştırıp yeniden çiz (3,9 yerine yaklaşık 4,8).
   - `pi_mikser`: Tabanı alttan kesik.
   - `ov_body`: Fırının ayakları yarı saydam plastik gibi. Parlaklığını kıs, mat krem yap.
   - `l9_25after`: Ekmek kabı tepeden çizilmiş, fırının önünde tabak gibi dik duruyor. Yandan bakışla yeniden çiz.
   - `bolum01_06ready`: "Fırına ver" düğmesinde iki ince dikey ek çizgisi var. Parça payını bir piksel bindir.

**Not:** Tepsideki kurabiye gölgeleri masadakinden koyu ve keskin (`l10_08ready`). Kurucu sert gölge sevmiyor; aynı işte yumuşatılmalı.

**Sanatçı için sıra:** Birinci gün 3 ve 6. İkinci gün masa. Sonra hamur, onu yeni masanın üstünde ayarlayarak.

**4. Tek değişiklik:** Hamurun görünüşü: açık krem renk, temiz kesik kenar, sıcak gölge. Oyuncu bölümün büyük kısmında ona bakıyor.

**5. Bakamadıklarım**
- Hareketi, sesi ve gerçek telefonu göremedim. Resimler düşük çözünürlükte alınmış. Tırtık ve düğme çizgileri telefonda daha az görünebilir; ikisine de telefonda bakılmalı.
- `burn_01` ve `rawb_02` resimlerinde kurabiyeler hâlâ kalıbın içinde. Bunun deneme betiğinden mi oyundan mı geldiğini doğrulayamadım.
- 30. bölümün süsleme ve sonuç resimleri yoktu.


---

# Animasyon ve oyun hissi

**ANİMASYON VE OYUN HİSSİ**

**1. Puan: 6/10.** Hamur, kesme ve satın alma anları iyi çalışılmış. Ama en çok yapılan hareket (açma) titreşimsiz, her başarı aynı kutlamayı alıyor ve bir bölümde uzun süre beklemek gerekiyor.

**2. İyi olan**
- **Kesme sahneli:** kalıp iner, burgulanır, kırıntı sıçrar, kurabiye kalıpla kalkıp tepsiye düşer (hand.ts:100-108).
- **Saat dokunuşa hemen cevap veriyor:** ölçtüm, zil ve güçlü titreşim 4 ms içinde geliyor.
- **Dükkânda alışveriş ödül gibi:** karolar dalga dalga dönüyor, konfeti yağıyor (`oda_alis_1`, `oda_alis_2`). Diğer parçalar kutuyla iniyor, sallanıyor, açılıyor (front.ts:65).

**3. Sorunlar**

**1) Merdane elde hissedilmiyor. (kritik, küçük)**
- **Nerede:** hand.ts:71 `pass()`. Çekiş sayılınca yalnız üstteki yazı değişiyor. Kayıtta açma boyunca sürtünme sesi vardı, titreşim hiç yoktu; ilk titreşim en sondaki "Mükemmel"de geldi.
- **Zararı:** oyunun kalbi olan hareket sessizce sayılıyor.
- **Çözüm:** her çekişte 15 ms titreşim, giderek incelen kısa bir "pof" ve sayaçta küçük zıplama. Hamur tam açılınca tok bir ses ve 25 ms titreşim.

**2) Bölümde yaklaşık 21 saniye oyuncu hiçbir şey yapamıyor. (kritik, orta)**
- **Hesap (koddaki sürelerden; 4 kurabiye, 1 yoğurma):** başlangıç 0,8 + kesme 4,2 + yoğurma sonu 0,9 + fırına giriş 3,4 + fırından çıkış 4,2 + süsleme araları 6,8 + bitiş 0,8. Torba ve kutudaki 1'er saniyelik beklemeler buna 8 saniye daha ekliyor.
- **Nerede:** main.ts:293-307, hand.ts:100-108 ve 169-170.
- **Çözüm:** fırın gelişi 620→350 ms, saat kapak kapanırken çıksın, zil sonrası 1080→450 ms. Fırın bölümü 7,6'dan yaklaşık 5 saniyeye iner.

**3) Kalıbı bırakınca his geç geliyor, sıradaki kalıp da tutulamıyor. (önemli, küçük)**
- **Nerede:** hand.ts:102-108. İlk ses 190 ms, asıl kesme 400 ms sonra. Yeni kalıp 1,06 saniye kilitli; bu sırada dokunuş boşa gidiyor.
- **Çözüm:** iniş 190→90 ms, burgu 210→140 ms. Kilit, kurabiye tepsiye uçarken değil, kesme bitince açılsın.

**4) Her başarı aynı kutlama. (önemli, küçük)**
- **Nerede:** hand.ts:48 `shout`. Açma, kesme ve süsleme aynı 4 notayı, 14 konfetiyi ve yazıyı kullanıyor. 5 kurabiyelik bölümde 12 keze kadar tekrar edebilir. "İyi" sonucunda titreşim hiç yok.
- **Zararı:** kutlama değersizleşiyor, sakin oyunda yoruyor.
- **Çözüm:** kurabiyede tek nota, her başarıda bir basamak yukarı (eski süslemede vardı, main.ts:327). Konfeti yalnız tepsinin son kurabiyesinde. "İyi"ye 15 ms titreşim.

**5) Pişirme sonucu 2,6 saniye geç öğreniliyor. (önemli, küçük)**
- **Nerede:** main.ts:302-303. Yeşilde de yanıkta da aynı zil ve aynı titreşim var; "Tam rengi!" ölçümde 2,67 saniye sonra çıktı.
- **Zararı:** iyi zamanlamanın sevinci dokunuştan kopuyor.
- **Çözüm:** dokunduğu anda yeşil dilim parlasın, zafer notası çalsın. Sarıda yumuşak tek ses, yanıkta tok ses. Yazı yerinde kalabilir.

**6) Titreşimlerin çoğu çok kısa. (önemli, küçük)**
- **Nerede:** krema 5 ms, saat 4 ms, kalıbı alma 6 ms, tepsiye düşme 8 ms (icetable.ts:72, main.ts:299, hand.ts:185 ve 108).
- **Neden:** [Android rehberi](https://developer.android.com/develop/ui/views/haptics/actuators) net bir "tık" için 10-20 ms diyor. Bunlar birçok telefonda hissedilmeyebilir.
- **Çözüm:** en az 12 ms; üç basamak: hafif 12, orta 20, güçlü 35. Saatin her tıkında titreşim olmasın, yalnız yeşile girerken olsun.

**Küçük notlar**
- İkinci tepsi yandan kayarak geliyor (hand.ts:111); kurucu bunu sevmiyor. Tepsi yukarıdan insin.
- Torba tutulurken geçen 1 saniye sessiz; yeşil halka dolarken hafif bir sıkma sesi iyi olur.

**4. Tek değişiklik:** merdanenin her çekişine titreşim, yükselen ses ve sayaç zıplaması. Az iş, en çok yapılan harekete etki eder.

**5. Bakamadıklarım**
- Gerçek telefonda titreşimi hissedemedim, sesleri duyamadım. Yalnız ne zaman tetiklendiklerini kaydettim.
- Test bilgisayarı yavaştı; açma ve kesme süreleri koddan, fırın süreleri hem koddan hem ölçümden.
- Hamurun akıcılığını, yoğurmayı ve kremayı canlı izlemedim; koddan ve resimlerden değerlendirdim.


---

# Ses tasarımcısı

**SES RAPORU** (48 ses dosyasını ölçtüm ve koddaki bütün çalma satırlarını okudum. Duyamam; yargılarım ölçüm ve koddan geliyor.)

Sayılar LUFS, yani kulağın algıladığı yükseklik. 0'a yakın olan daha yüksektir, 10 birim fark kabaca iki kat duyulur. "Telefon" sütunu, 500 Hz altını kısan bir küçük hoparlör tahminidir.

### 1. Puan: 6/10
Kayıtlar temiz ve doğru seçilmiş. Ama krema sesi kopuk, alarm sert ve seslerin altı bomboş.

### 2. İyi olan
- **Parmağı izleyen sesler:** Merdane ve yoğurma sesi parmağın hızına göre yükselip alçalıyor (`hand.ts:191`).
- **Temiz kesim:** Patlayan örnek yok, vuruşlar hemen başlıyor. Hamura basmanın 5, tepsinin 4 kaydı var ve aynı kayıt art arda gelmiyor.
- **Lisans temiz:** Listedeki 24 sayfanın hepsini açtım, hepsinde CC0 yazıyor. Satılan oyunda kullanılabilir.

### 3. Sorunlar

**1. Krema akarken ses kopuk (kritik, orta iş).**
- Nerede: `icetable.ts:72`. Krema sürekli akıyor, ses ise 0,42 saniyede bir çalan 0,17-0,19 saniyelik iki kısa kayıt. Sürenin yaklaşık %70'i sessiz ve çok kısık (-30).
- Neden: En çok el emeği isteyen an "pıt… pıt…" diye duyulur.
- Çözüm: 4-6 saniyelik gerçek sıkma kaydından kesintisiz döngü. Hızı ve sesi parmağı izlesin, yükseklik -22 civarı olsun. İlk 1 saniyelik beklemeye hafif bir torba gıcırtısı eklensin; orada şimdi ses yok.

**2. Fırın alarmı rahatlatan oyuna sert (önemli, küçük iş).**
- Nerede: `main.ts:302`. Alarm 2,5 saniye, tiz ve -11,6. Tik-tak -17,3, para -22,3. Telefonda oyunun en yüksek sesi ve her pişirmede çalıyor.
- Çözüm: `v: 0.4`, süre 1 saniye, tizi yumuşatılsın. Saat ve zil fikri kalsın.

**3. Müzik ve oda sesi yok (önemli, orta iş).**
- Nerede: `sound.ts` içinde hiç yok. Parmak durunca tam sessizlik oluyor. Fırın uğultusu da tahminime göre telefonda duyulmuyor (-49).
- Kararım: İkisi de gerekli, ama müzik az olmalı. Tarif aşağıda.

**4. Aynı dört nota her başarıda (önemli, küçük iş).**
- Nerede: `hand.ts:48`, `main.ts:145` ve `303`. Kesme, krema, merdane, pişirme ve bilmece aynı ezgiyi çalıyor.
- Neden: 5 kurabiyelik kusursuz bir bölümde ezgi 12 kez gelir. Tek nota kaydı toplamda 70 kez kadar çalar, ödül hissi aşınır.
- Çözüm: Kesmede tek nota olsun, her kurabiyede bir basamak yükselsin. Kremada iki nota, pişirmede tam ezgi. Ayrıca 3-4 ayrı kalimba kaydı.

**5. Kulaklıkta ani "güm"ler (önemli, küçük iş).**
- Nerede: `peel1.mp3`, diğer üç "hamur bırakma" kaydından 11-13 birim yüksek. Fırın kapısı (-10) ve `slap1` (-6) da öyle. Telefonda fark çok azalır.
- Sebep: `art/sounds.py:26` yüksekliği ölçerken 400 Hz altını saymıyor.
- Çözüm: Kalın sesler de ölçülsün. `peel1` 10, kapı 5, `slap1` 4 birim kısılsın.

**6. Bir ses çok fazla işe koşuluyor (güzel olur, orta iş).**
- "no": eksik kesim, boşa bırakılan kalıp, taşan krema, yetmeyen para ve yanık tepsi.
- "tray": tepsinin yanında kalıbı ve krema torbasını tutmak.
- "wood": bütün düğmeler, tek kayıt.
- Çözüm: Torbaya bez, kalıba ince bakır, taşmaya yumuşak "şlop" sesi. Düğmeye 3 kayıt.

### Müzik tarifi
- **Oda sesi:** Sabah mutfağı, uzakta kuş, hafif pencere havası. 60-90 saniyelik döngü, -42 civarı, hep açık.
- **Müzik:** Kalimba, keçeli piyano ve naylon telli gitar. Davul ve söz yok. Dakikada 65-75 vuruş, Do majör, çünkü oyunun notaları da Do üzerine kurulu.
- **Düzen:** 90-120 saniyelik 3 parça, aralarında 20-40 saniye sessizlik.
- **Yükseklik:** Menü, fırıncı dükkânı ve sonuç kartında -28. Hamur işinde -36 ya da hiç; hamur sesi önde kalmalı.
- **Ayar:** "Müzik" düğmesi ayrı olsun; şimdi tek "Ses" düğmesi var. Birçok oyuncu sesi kapalı oynar, o yüzden hiçbir bilgi yalnız sese bağlanmasın.

### 4. Tek değişiklik
Krema için parmağı izleyen kesintisiz ses.

### 5. Bakamadıklarım
- Hiçbir sesi duymadım. Kayıtların güzelliğine bir insan kulaklıkla ve telefonda karar vermeli.
- Gerçek telefonda gecikmeyi ve oyuncunun kendi müziği çalarken ne olduğunu denemedim.
- Sesi kapalı oynayanların oranı için kaynaklar çelişkili; sayı vermiyorum.

---

### EK: hareket → ses tablosu (istenen ölçüm; 550 kelimenin dışında)

Yükseklik, oyundaki ses ayarıyla en yüksek 0,1 saniyedir. Aralık, kayıtlar arası farktır; tek sayı o sesin bir kaydından ölçüldü.

| Hareket | Ses | Kayıt | Tam ses | Telefon |
|---|---|---|---|---|
| Bölüm başı, hamur düşer | slap | 3 | -8 (en yüksek kayıt) | -17 |
| Merdaneyi tutmak | wood | 1 | -32 | -32 |
| Merdane (hızlı / orta) | rolling | döngü | -18 / -24 | -18 / -24 |
| Kalıbı tutmak | tray | 4 | -27 | -30 |
| Kesmek (kusursuz) | cutter + ezgi | 3 + 1 | -14 | -16 |
| Kurabiye tepsiye | tray | 4 | -17 | -21 |
| Hamura basmak | squish | 5 | -12…-18 | -16…-20 |
| Yoğurmak (hızlı) | stretch | döngü | -20 | -20 |
| Hamuru bırakmak | peel | 4 | -14…-27 | -25…-28 |
| Krema | icing | 2 | -30 | -30 |
| Şeker serpmek | tick (tiz) | 1 | -32 | -32 |
| Fırın kapısı açılır / kapanır | door / shut | 1 / 1 | -11 / -15 | -21 / -17 |
| Tepsi fırına | slide | 1 | -17 | -18 |
| Fırın uğultusu | oven | döngü | -28 | -49 |
| Saat | tick / tock | 1 / 1 | -17 | -17 |
| Alarm | ring | 1 | -12 | -12 |
| Mühür | plop + nota | 3 + 1 | -15 | -17 |
| Para | coin | 3 | -22 | -22 |
| Satın alma | till | 1 | -21 | -22 |
| Düğme | wood | 1 | -23 | -23 |
| Şefin sözü | paper | 2 | -30 | -30 |
| Hata (kötü kesim) | no | 1 | -20 | -28 |

**Sesi olmayanlar:**
- Merdanenin her çekişinin sayılması (`hand.ts`, `pass()`).
- Krema ve şekerden önceki 1 saniyelik bekleme (yalnız titreşim var).
- Şeker kutusunun sallanması (yalnız düşen taneler duyuluyor).

**Dosyalar:** Hepsi 44,1 kHz, tek kanal, 96 kbit/s; üç döngü 64 kbit/s.

Ölçüm betikleri: `ses/m.py`, `ses/mix.py` ve `ses/p.py`. Depoda hiçbir şey değiştirmedim.


---

# Ekonomi ve gelir

**GELİR VE EKONOMİ**

**1. Puan: 5/10.** Kazan-al döngüsü sağlam. Ama alınacak şey yolun ortasında bitiyor ve oyunun henüz hiç geliri yok.

58 bölümün hesabı (oyuncu tiplerini ben varsaydım):

| Oyuncu | Kazanç | Yıldızların geldiği bölüm | 58 sonunda boşta kalan |
|---|---|---|---|
| Özenli | 4586 | 3, 7, 11, 17, **24** | 3090 |
| Normal | 3607 | 3, 8, 13, 20, **29** | 2111 |
| Dikkatsiz | 2396 | 4, 11, 18, 29, **41** | 900 |

15 parçanın toplamı 1496 para. İlk parça her durumda en geç 2. bölümde alınıyor.

**2. İyi olan**
- Başlangıç cömert: ilk 5 bölümde 4-5 parça alınıyor.
- Kötü oynayan da ilerliyor, kimse cezalanmıyor.
- Aynı bölümü tekrar oynayıp para biriktirmek kazandırmıyor (`street.ts`, `pay`).

**3. Sorunlar**

1. **Fiyatlar yanlış sayımla doğrulanmış.** (kritik, küçük)
   - `tests/hamur-street.test.ts:6` kurabiyeyi değil **tepsiyi** sayıyor: 279 yerine 102. Test bu yüzden "5. yıldız 45-53. bölümde" diyor, gerçekte 24-29.
   - Düzeltme: testte `l.t.flat().length`. Yeni fiyatlar: 6, 20, 35, 55, 80, 110, 140, 170, 200, 240, 270, 300, 330, 370, 450.
   - Hesapladım: beşinci yıldız özenlide 40, normalde 49. bölümde gelir. En uzun bekleme 6 bölüm. Dikkatsiz oyuncu 58'de 14 parçada kalır.

2. **15. parçadan sonra para işe yaramıyor.** (kritik, büyük)
   - `oda_15parca_bitti`: 300 para duruyor, alınacak şey yok. Sonuç kartındaki hedef çubuğu da kayboluyor (`main.ts:354`). 58'den sonra bölümler dönüyor, para birikmeye devam ediyor.
   - Düzeltme: ikinci mekân (bahçe ya da çay köşesi, 12-15 parça). O gelene kadar parayla alınan duvar, zemin ve tabela renkleri (orta iş).

3. **İyi işin karşılığı görünmüyor.** (önemli, küçük)
   - 5 kurabiyede dikkatsiz 45, normal 60, özenli 65, üç mühürle 78 para. Özensizlikle fark belli, "iyi" ile "çok iyi" arası zayıf.
   - `l10_16end` yalnız "Bahşiş 13" diyor. Bunun 10'u üç mühürden geliyor ama yazmıyor.
   - Düzeltme: ayrı satır, "Üç mühür +10". Payı da %25'ten %50'ye çıkarın (`street.ts`, `bill`).

4. **Un parası özenliyi cezalandırıyor.** (güzel olur, küçük)
   - Tek kurabiyeyi %60 yerine tam kesmek 1-2 para kazandırıyor, un 3 para. Ek yoğurma yalnız kurabiye hiç çıkmayacaksa kârlı.
   - Düzeltme: un 1 para olsun.

5. **Ölçüm yok.** (önemli, orta) Kaçıncı bölümde bırakıldığı bilinmeden gelir ayarlanamaz. Düzeltme: yayından önce, izinli ve kimliksiz birkaç sayaç.

**Nasıl para kazanmalı (önerim)**
- **İsteğe bağlı ödüllü reklam, iki yerde:**
  - Sonuç kartında, para sayıldıktan sonra küçük bir düğme: "Bahşişi ikiye katla". 8. bölümden sonra, en çok 3 bölümde bir.
  - Dükkânda, kartların üstünde günde bir "un teslimatı".
- **Tek seferlik "Fırın Dostu" paketi:** özel renk ve tabela takımı, ayrıca ödüller reklamsız gelir. Yeri dükkân. Fiyat tahminim 3-5 dolar.
- Sonra: yalnız görünüşle ilgili mevsim takımları.
- **Asla:** bölüm arası zorla reklam, alt bant, can, geri sayım, yanık tepsi ya da un için reklam, parayla mühür, rastgele kutu.

**Kaynaklı bilgiler**
- Pizza dükkânı oyununun kurucusu gelirin yaklaşık %60'ının reklam, %40'ının satın alma olduğunu söylüyor ([GamesBeat](https://gamesbeat.com/?p=239227); sayfa açılmadı, arama özetinden).
- [Mağaza sayfasında](https://apps.apple.com/us/app/good-pizza-great-pizza/id911121200) bir oyuncu "istemezsen reklam yok" diyor. Puanı 4,7, paketleri 0,99-9,99 dolar.
- Benzer bir [rahatlama oyunu](https://apps.apple.com/us/app/id1581431235) 30 günlük reklamsızlığı 2,99 dolara satıyor.
- Google, bölüm başında beklenmedik tam ekran reklamı [yasaklıyor](https://support.google.com/googleplay/android-developer/answer/12271244?hl=en).
- Hedef kitlede çocuk seçilirse reklam kuralları [sıkılaşıyor](https://support.google.com/googleplay/android-developer/answer/9893335?hl=en). Bu görünümle önemli bir risk.

**Tahminim:** Günde 1000 oyuncunun %30'u 2 reklam izlerse ve 1000 izlenme 10 dolar getirirse günde yaklaşık 6 dolar eder. ABD için bulduğum değerler kabaca 9-16 dolar; Türkiye rakamı bulamadım, daha düşük bekliyorum. Az oyuncuyla gelir küçük kalır; önce oyuncunun geri gelmesi gerekir.

**4. Tek değişiklik:** 15. parçadan sonrasına paranın gideceği yeni bir yer. Testi ve fiyatları düzeltmek bunun ucuz ilk adımı.

**5. Bakamadıklarım:** Gerçek oyuncu verisi, bir bölümün süresi, Türkiye reklam fiyatı, telefonda his. Testi çalıştırmadım; aynı hesabı kendi dosyamda yaptım: `gelir/` (`sim.ts`, `test_check.ts`, `fiyat.ts`). Yeni fiyatlar oyunda denenmedi.


---

# Oyuncu tutma

**TUTMA VE OYUNCU PSİKOLOJİSİ (ilk deneyim dahil)**

**1. Puan: 5/10.** İlk iki dakika sıcak ve eliyle anlaşılıyor. Ama yarın dönmek için kurulmuş bir sebep yok, oda da 23.-30. bölümde bitiyor.

**İlk 5 dakika** (saniyeler tahminim)
- **0-5 sn:** Hamur ve BAŞLA var, net.
- **5-10 sn:** Üç görevli kart geliyor. İlk cümle "En çok 1 yoğurmayla tam kes". Oyuncu yoğurmayı henüz bilmiyor, okumadan anlaşılmaz.
- **10-30 sn:** Merdane ve kesme. Beyaz el gösteriyor, okumadan anlaşılır. **İlk keyif**, kurabiyenin hamurdan çıkması.
- **30-60 sn:** Fırın ve süsleme anlaşılıyor.
- **~70 sn:** **İlk ödül**, 16 para ve yeni zemin.
- **İlk gerçek seçim:** Sunulmuyor. Zemin rengi gizli, krema rengi sabit, 3. bölüm bilmecesinin tek doğru cevabı var.

**2. İyi olan**
- 1. bölüm parası ilk eşyaya yetiyor (`bolum01_15after`).
- Gri, eski oda "bunu düzelteyim" dedirtiyor (`oda_0parca`).
- Can, ceza ve suçluluk yok.

**3. Sorunlar**

**① Yarın için sebep yok. (kritik, orta)**
Kodda tarih hiç okunmuyor. "Günün lezzeti" bile günle değişmiyor. Bir araştırma derlemesi, insanların başladığı işe dönme eğilimini doğruluyor (Ghibellini ve Meier, 2025; özetinden okudum).
*Çözüm, "Dinlenen hamur":*
- Günün 3. bölümü bitince sonuç kartından sonra bir top hamur gelir. Oyuncu 3 kez yoğurur, kâseye koyar, bez örtülür. Aşçı: "Yarına kabarır."
- `save.rest = bugünün tarihi` yazılır.
- Tarih değişince menüdeki hamurun yerinde kabarmış kâse durur. Dokununca bez açılır, hamur puflar, 15 para gelir ve süslemesi serbest tek bir kurabiye yapılır.
- Kâse süresiz bekler. Seri, sayaç, bildirim yok.

**② Yaptığı kurabiye ona ait değil. (kritik, orta)**
Krema rengi şekle göre sabit (`icetable.ts:9-14`). Süslenen kurabiye bölümden sonra yok oluyor.
*Çözüm, "Krema seçimi + kurabiye defteri":*
- Süslerken alttaki boş yeşil alanda (`bolum01_10piping`) 3 krema torbası durur: pembe, sarı, mavi. Biri seçili gelir, dokununca renk değişir. Puanı etkilemez. İki renkli hamurda kapalı.
- Dükkâna "Defterim" tuşu: 8 şekil × 6 renk = 48 yer, boşlar gri gölge. Her yerde oyuncunun **kendi yaptığı** en iyi kurabiyenin küçük resmi durur.
- Diğer 3 renk parayla: 80, 160, 300.

**③ Amaç erken bitiyor, menüde de görünmüyor. (kritik, küçük)**
- Hesabım: kusursuz oyuncu odayı 23., iyi oyuncu 30. bölümde bitiriyor; kabaca bir saatlik oyun. 58. bölümde elde 2.000-3.200 boş para kalıyor.
- Son yeni şekil 22. bölümde geliyor.
- Menüde yalnız sarı nokta var (`bolum03_00menu`).

*Çözüm:* BAŞLA'nın üstüne tek satır: sıradaki eşyanın resmi, dolan çubuk, "20/35". Oda bitince aynı yerde "Defter 17/48" yazar. Dokununca oraya gider.

**4. İlk dakika karışık. (önemli, küçük)**
- 1. bölümde görev kartını atla, doğrudan merdaneye geç.
- İlk alınan eşya hep zemin, ama renk seçimi açılmıyor (`front.ts:52`, `oda_alis_4`); yıldız yazısı onun yerini alıyor. Önce rengi aç, "Tamam"dan sonra yazıyı göster.

**5. Ev tuşu emeği sormadan siliyor. (önemli, orta)**
Bölüm ortasında ev simgesine basınca bölüm baştan başlıyor (`main.ts:40, 57, 115`). Android oyunu kapatırsa da aynısı olur. Bu, "emeğini elinden alma" kuralınıza ters.
*Çözüm:* Kesme sonunda, fırından sonra ve her süslenen kurabiyede durumu kaydet. Menü "Devam et" desin.

**6. Karttaki ekmek çubuğu anlaşılmıyor. (güzel olur, küçük)**
Gri gölge ve "3/5" yazıyor; neyin 3'ü olduğu belli değil. Açıklaması bu sürümde kapatılmış (`main.ts:355`).
*Çözüm:* "3/5" yanına mühür simgesi koy, her mühür basılınca oraya uçsun.

**Oyuncuyu ne geri getirir?**

| Ne zaman | Bugün | Öneriyle |
|---|---|---|
| Yarın | Sıradaki eşya, zayıf | Kabaran hamur |
| 1 hafta | Oda biterse hiçbir şey | Defter |
| 1 ay | Kalan ekmekler | Defterin son sayfaları, yeni renkler |

**Yapım sırası:** 4 ve ③ → ② → ①. En küçük üçlü ①②③; 4'ü yanında bedava sayın.

**4. Tek değişiklik:** ② Krema seçimi ve defter. İlk dakikada seçim, haftalarca hedef ve boş paraya iş veriyor.

**5. Bakamadıklarım**
- Gerçek oyuncu, telefon hissi ve ses.
- Geri dönüş oranı: oyunda ölçüm yok, bu yüzden önerilerin etkisi tahmin. Yayından önce en az "bölüm bitti" ve "gün açıldı" sayılmalı. Kaba kıyas: ortanca oyunda ilk gün dönüş ~%22, yedinci gün ~%4 (GameAnalytics, ikinci elden).
- Para hesabı ortalama puanla yapılmış benzetme; gerçek oyuncu farklı çıkabilir.


---

# Pazar analisti

**Rol: Pazar, mağaza ve oyuncu kazanımı**

**1. Puan: 4/10.** Hamur ve krema videoda iyi durur. Ama pazar kalabalık, asıl fark 7. bölüme saklanmış ve ölçülmüş tek oyuncu verisi yok.

**Rakipler** (indirmeler Google Play, 23 Aralık)

| Oyun | İndirme | Övülen / kızılan |
|---|---|---|
| [Good Pizza, Great Pizza](https://play.google.com/store/apps/details?id=com.tapblaze.pizzabusiness) | 100M+ | çizim, mizah / tekrar |
| [Cookingdom](https://play.google.com/store/apps/details?id=com.abi.cook.chill) | 50M+ | tatmin / sayaç, takılma |
| [Bake it](https://play.google.com/store/apps/details?id=com.kwalee.bakeit) | 50M+ | pişirme / her adımda reklam |
| [Cookzii](https://play.google.com/store/apps/details?id=com.joyboy.cookzy) | 5M+ | sakinlik / reklam, 160. bölümden sonrası yok |
| [Icing Cookie](https://play.google.com/store/apps/details?id=jp.co.dwango.HcgMAGI002IcingCookie) | 500B+ | **aynı dört adım: yoğur, kes, pişir, süsle** / reklam, donma |
| [Bitty Bakery](https://play.google.com/store/apps/details?id=com.nornworks.bittybakery) (Kasım) | 100+ | küçük ekip, yorum yok |

**Farkımız:** elde şekil değiştiren hamur, yoğurunca mermerleşen iki renk, gerçekten bozulabilen krema.
**Elli oyunla aynı:** dört adım, para, dükkân yenileme, yüzlü kurabiye.

**2. İyi olan**
- Mermer hamur (`l9_06`→`l9_12`→`l9_19`): baktığım rakip sayfalarında görmedim.
- Can ve sipariş sayacı yok. Rakip yorumlarında en sık iki şikâyetten biri sayaç, öbürü reklam.
- Krema ekranı (`bolum01_10`) sessiz ve yazısız da anlaşılıyor.

**3. Sorunlar**
1. **Ölçüm yok** (kritik, orta). Oyuncunun nerede bıraktığını bilmeden reklama para verilmez. Çözüm: izinli, isimsiz ölçüm (bölüm başı/sonu, 1. ve 7. gün dönüş).
2. **Fark geç geliyor** (önemli, küçük-orta). İki renk ilk kez 7. bölümde (`hand.json`). Reklamda mermeri gören, altı bölüm düz hamur oynar. Çözüm: 2. ya da 3. bölüme kolay bir iki renkli hamur.
3. **"Rahatlatıcı" sözü fırında bozuluyor** (önemli, küçük). 22. bölümden sonra yeşil 0,42 saniye sürüyor, tepsi yaklaşık 3 saniyede yanıyor (`main.ts:263-267`). Bir [rakibe](https://play.google.com/store/apps/details?id=com.cooking.yum.cozy.chef.dom.relaxing.asmr.game) "reklam sayaç yok diyor, yalan" yazılmış. Çözüm: hızı 1,7'de tut; mağazada "sayaç yok" değil "can yok" yaz.
4. **Çocuk oyunu sanılabilir** (önemli, küçük). "Kurabiye yapma oyunu" aramasında çoğunlukla çocuk oyunları çıkıyor. Google, çocuk çeken görsellerde [hedef yaşı sorgulayabiliyor](https://support.google.com/googleplay/android-developer/answer/9893335). Çözüm: simge ve ilk görsellerde yüz değil, hamur ve krema.
5. **İçerik az** (önemli, büyük). 58 bölümden sonra eskiler dönüyor (`main.ts:20`). Çözüm: ölçüm iyi çıkarsa yeni hamur ve kalıp paketi.
6. **Gelir yolu yok** (önemli, orta). Çözüm: bölüm içinde asla reklam yok; isteğe bağlı ödüllü reklam ve tek seferlik "reklamsız" satın alma.

**Üç reklam videosu (10-15 sn, müziksiz, gerçek sesle)**
1. İki renk → yoğurma → mermer → kalp kesimi. Merak: "içinden ne çıkacak?"
2. Taşan krema, "Kötü" (`l9_23`), sonra kusursuzu. "Ben daha iyi yaparım" dedirtir.
3. Merdane, bakır kalıp, bütün çıkan kalp (`bolum01_03`→`06`). Tatmin videosu; eldeki en ucuz deneme.

**Mağaza**
- Kategori: Simülasyon (Cookingdom ve Cookzii de orada). Hedef yaş 13+.
- Türkçe: hamur oyunu, kurabiye yapma, kurabiye süsleme, fırın oyunu, rahatlatıcı oyun, pişirme ASMR. "Hamur oyunu"nda oyun hamuru uygulamaları çıkıyor; **boşluk burada**.
- İngilizce: cookie decorating, dough game, cozy baking, baking ASMR, icing cookies. Tek başına "cookie" CookieRun ve Cookie Clicker'ın elinde.
- İlk 3 görsel: (1) yakın plan krema, "Kendi elinle süsle"; (2) mermer hamur ve kalıp, "Yoğur, renkler karışsın"; (3) dükkânın gri ve renkli hâli, "Eski fırını canlandır".

**Dürüst şans (tahminim)**
- Bütçesiz çıkarsa en olası sonuç birkaç yüz ile birkaç bin indirme; büyük hit ihtimali %1-2.
- ABD Android'de simülasyon oyuncusu [2,50 $; 7. gün %5,9'u kalıyor](https://www.appsflyer.com/blog/measurement-analytics/gaming-app-market-benchmarks-q3/). Yani 5.000 $ ≈ 2.000 oyuncu, 7. günde yaklaşık 118 kişi.
- Şunlar doğru olmalı: 1. gün dönüş en az %30, 7. gün en az %7 ([en iyi çeyrek](https://gamedevreports.substack.com/p/gameanalytics-mobile-and-pc-game) civarı; ikinci elden özet), bir videonun kendiliğinden yayılması ve düzenli yeni içerik.
- **Patrona önerim:** büyük bütçe verme. Önce ölçüm, sonra üç videoyla küçük deneme; sayılar tutmazsa dur.

**4. Tek değişiklik:** Mermer hamuru ilk üç bölüme al; reklamın, mağazanın ve oyunun ilk sözü aynı olsun.

**5. Bakamadıklarım**
- Ses, titreşim ve gerçek telefon.
- Oyunun adı başkasında var mı (aramam yasaktı); **yayından önce şart**.
- Arama hacimleri ve Türkiye'de oyuncu maliyeti: veri bulamadım.
- Yorumlar sayfa başına 3-4 örnek, istatistik değil. Rakipleri oynamadım. Arama sıraları Türkiye'deki telefonda farklı olabilir.


---

# Hikâye ve metin

**METİN, HİKÂYE VE DİL RAPORU** (Ana rapor kısa. İstenen eski → yeni cümleler sondaki ekte.)

**1. Puan: 6/10.** Aşçının cümleleri kısa ve sıcak. Ama aynı şeyin birkaç adı var, "Kötü" sakin oyuna uymuyor, hikâye de tek cümle.

**2. İyi olan**
- Aşçı hep ne yapılacağını söylüyor, azarlamıyor: "Boş kalan yerleri de doldur!"
- Bilmeceler nesneyi anlatıyor. 64 bilmecenin çoğu tek kalıba uyuyor: "Düğmesi var, gömleği yok."
- "Bu eski fırın artık senin!" doğru bir tohum.

**3. Sorunlar**

1. **Doğru cevap yanlış sayılıyor.** (`main.ts:147`, kodda okudum, oynayarak denemedim)
   - Kartta iki bilmece varken (11. bölümden sonra) yalnız işaretli satırın cevabı kabul ediliyor. Önce ikinciyi çözen "yanlış" sesi duyuyor ve %25 ek bahşişi kaybediyor.
   - Düzeltme: açık bilmecelerden herhangi birinin cevabı kabul edilsin.
   - Küçük, kritik.

2. **"Kötü" damgası.** (`l9_23iced`: güzel görünen kalbin üstünde kocaman kırmızı "Kötü", %65 süs)
   - Dinlenmeye gelen oyuncuyu kırıyor.
   - Düzeltme: "Mükemmel! / Güzel! / İdare eder". Kırmızı yerine turuncu.
   - Küçük, önemli.

3. **Görev cümleleri belirsiz.** (`bolum01_01brief`)
   - "En çok 1 yoğurmayla tam kes" zor anlaşılıyor, üstelik doğru değil: %86 dolu kurabiye de mührü alıyor (`free.ts:43`). "Özenle süsle" de neyin yeteceğini söylemiyor.
   - Düzeltme: "Güzel kes, en çok 1 kez yoğur" ve "Hepsini güzel süsle". Böylece kart, ekrandaki "Güzel!" sözüne bağlanır.
   - Küçük, önemli.

4. **Aynı yerin çok adı var.** (`bolum01_00menu`, `oda_4parca`, `vitrin`)
   - Menüde "Dükkân", duvarda "Fırınım". "Fırın" aynı zamanda ocağın adı.
   - "Ekmekler" düğmesi "Vitrin" ekranını açıyor. "Vitrin" ayrıca 75 paralık eşya.
   - Bütün bölümler bitince çıkan "Vitrin" düğmesi dükkâna götürüyor (`main.ts:122`).
   - Düzeltme: yer = Dükkân, ocak = Fırın, ekmek ekranı = Ekmekler, eşya = Cam dolap.
   - Küçük, önemli.

5. **Taşan yazı ve açık kalmış deneme menüsü.**
   - `siparis_kutusu`: "Fırına yeni tabela" kartın sol altından taşıyor. Sebep `style.css:105`, `.gift` kuralı. 12. ve 32. bölümdeki "Yeni merdane!" satırı aynı sınıfı kullanıyor, orada da taşması beklenir (resmini görmedim).
   - `main.ts:23`: menüde bölüm yazısına yarım saniye basınca "Deneme" açılıyor. İçinde "300 para ekle" ve "Her şeyi sıfırla" var.
   - Düzeltme: kural yalnız ikram resmine uygulansın, yayında deneme kapatılsın.
   - Küçük, yayından önce kritik.

6. **"Neden" zayıf.**
   - Oyuncu ilk bölüme sebepsiz başlıyor. Fırını kimin, niye bıraktığı hiç söylenmiyor. 58 bölüm boyunca müşteriler iki sözü sırayla söylüyor.
   - Düzeltme: aşağıdaki çerçeve.
   - Orta, önemli.

**Hikâye önerisi: "Ustanın anahtarı"**

Aşçı yaşlı fırıncıdır, anahtarı oyuncuya bırakır. Sokak, Kurabiye Şenliği'ne hazırlanır. Her yıldızda dükkân biraz canlanır. Yalnız aşçı konuşur, hep dükkândan söz eder. Müşteri yalnız teşekkür eder, kural bozulmaz.

- İlk açılış: "Kırk yıllık dükkânın anahtarı artık sende. Haydi, ilk kurabiyeyi yapalım!"
- 1. yıldız: "Camdan yine güneş giriyor."
- 2. yıldız: "Fırın yandı, koku sokağın başına vardı."
- 3. yıldız: "Un geldi, raflar doldu."
- 4. yıldız: "Kasa yine çınlıyor!"
- 5. yıldız: "Masalar hazır. Kurabiye Şenliği başlasın!"
- Müşteri havuzu: "Teşekkürler!", "Ellerine sağlık!", "Bereketli olsun!", "Kolay gelsin!", "Hayırlı işler!"

**4. Tek değişiklik:** Aşçının açılış cümlesi ve beş yıldız sözü. Yedi cümleden az yazı, bütün oyuna sebep verir.

**5. Bakamadıklarım:** Gerçek telefon, sesler, 10 ve 60 yaşında gerçek okuyucu, anadili İngilizce olan biri. 12. ve 32. bölüm kartlarını ekranda görmedim. Yeni cümlelerin kutulara sığdığını denemedim.

---

**EK: ESKİ → YENİ**

**Bilmeceler (`order.ts`).** 64'ünü 8 şekle karşı çözdüm.

| Kalıp | Eski | Yeni | Neden |
|---|---|---|---|
| Ağaç TR | Kökü yerde, tepesi sivri. | Gövdesi odun, dalları iğne iğne. | **Havuç da uyuyor** |
| Ağaç EN | Roots in the ground, a pointed top. | A wooden trunk, and needles for leaves. | Aynı |
| Şeker TR | Kavanozda durur, rengârenk, tatlı mı tatlı. | Ağızda yavaş yavaş erir. | Kavanozda kurabiye de durur |
| Şeker EN | It lives in a jar, colourful and very sweet. | It melts slowly on your tongue. | "Cookie jar" kurabiye adamı düşündürür |
| Yıldız TR | Beş köşesi var, gökte binlercesi. | Beş ucu var, gökte binlercesi. | Beş uçlu yıldızın on köşesi var |
| Taç TR | …başa takılır, altındandır. | …başa takılır, altından yapılır. | "Alttan" diye okunabiliyor |
| Kurabiye adam TR | Masalda fırından kaçan odur. | Kolları açık, yüzü güler, fırından çıkar. | Masal Türkiye'de az bilinir |
| Kalp EN | Couples carve it into bark. | Couples carve it into a tree trunk. | "Bark" havlama da demek |

**Türkçe**

| Yer | Eski | Yeni |
|---|---|---|
| hCut0 | Hiç yoğurmadan tam kes | Güzel kes, hiç yoğurma |
| noRoom | Tam sığan yer kalmadı. Yoğur ya da eksik kes! | Kalıp tam sığmıyor. Yoğur ya da böyle kes! |
| costs | Tam sığan yer yok. Eksik kes ya da un parasını ver, yoğur! | Kalıp tam sığmıyor. Böyle kes ya da 3 paraya un al, yoğur! |
| gone | Hamur bitti! Kalan kurabiye çıkmadı. | Hamur bitti. Eldekileri pişirelim! |
| pipe | Torbayı basılı tut, işaretli yeri doldur, taşırma! | Torbayı basılı tut, krema gelsin. İşaretli yeri doldur! |
| holdBag / holdTin | …torbasından tut! / …kutusundan tut! | Krema torbasını tut! / Şeker kutusunu tut! |
| helpB | ekstra bahşiş gider | ek bahşiş olmaz |
| memoryR | Aklında tut siparişi | Hafıza siparişi |
| memoryQ | Neler istemişti? | Siparişte neler vardı? |
| boxNew | Bir sipariş geldi! | Özel sipariş geldi! |
| againPay | Tekrar | Bu seferki kazanç |
| reward | Fırına yeni tabela | Dükkâna yeni tabela |
| bakery | Fırınım | Dükkânım |
| yours | Bu eski fırın artık senin!… | Bu eski dükkân artık senin!… |
| shopTip, starN, fiveStars, allDone | fırın | dükkân |
| shop, pieces.vitrin | Vitrin | Ekmekler, Cam dolap |
| placed | Vitrine kondu | Rafa kondu |
| breads | Kurabiye ev | Kurabiyeden ev |

**İngilizce**

| Yer | Eski | Yeni |
|---|---|---|
| good / bad | Good / Bad | Nice! / So-so |
| hCut | Cut whole, knead at most #× | Cut them nicely, knead #× at most |
| hCut0 | Cut whole without kneading | Cut them nicely, no kneading |
| hIce | Ice them with care | Ice every cookie nicely |
| hPin | New pin! Rolls out in # | New rolling pin! Pulls needed: # |
| opened | Rolled in # | Pulls: # |
| noRoom | …Knead, or cut with a gap! | The cutter doesn't quite fit. Knead, or cut anyway! |
| costs | …or pay for more flour! | It doesn't quite fit. Cut anyway, or buy flour for 3 coins and knead! |
| gone | No dough left! The last cookie is missing. | The dough is used up. Let's bake what we have! |
| marble (iki yerde) | …the two colours turn to marble! ("mermere dönüşür" gibi okunuyor) | Now knead: the two colours will swirl together! |
| back | Too far! Stay inside the marked place. | Spilling over! Stay inside the marked area. |
| pipe, strew | marked place | marked area |
| helpB | costs the extra tip | no extra tip |
| newBread | Opened with your seals | Baked with your seals |
| shop | Window ("Clean window" ile karışıyor) | Breads |
| breads | Cookie house | Gingerbread house |

**Kalıntılar**
- `text.ts` içinde hiç kullanılmayan yazılar: `rushGo` ("Acele et, müşteri bekliyor!", kalkan özellikten), `tryAgain`, `goals`, `shopBody`, `full`. Silinebilir.
- `index.html:8` tanıtımı eski: "puzzle game", "56 levels", "leftover dough fills a bakery window". Doğrusu 58 bölüm ve sakin, elle oynanan bir oyun.
- `front.ts:82`: ekran okuyucu renk adlarını İngilizcede de Türkçe söylüyor ("mavi").


---

# Test sorumlusu

Resimler: `test/` (sadece dosya adı yazdıklarım orada).

**1. Puan: 7/10.** Oynarken kilitlenme ya da çökme bulamadım. Ama yarım bölüm korunmuyor ve üç kartta gözle görülen hata var.

**2. İyi olan**
- Hızlı çift dokunma, iki parmak, kalıbı ekran dışına sürükleme: takılma yok, kalıp yerine dönüyor.
- Fırın çalarken oyunu 5 saniye dondurdum. İbre ileri atlamadı, kurabiye boşuna yanmadı.
- Üst üste iki kez çiğ çıkarma ve iki kez yakma sorunsuz. 15 parçanın hepsini çift dokunarak aldım: para doğru düştü.

**3. Sorunlar**
1. **Yarım bölüm sormadan siliniyor (kritik, orta iş).**
   - 12. bölümde 5 kurabiyenin 2'si süslüyken ev düğmesine bir kez dokundum: doğrudan menü (`sus_04_home.jpg`). Android geri komutu da aynısını yapıyor.
   - 4. bölümde dört kurabiye kesikken oyunu yeniden açtım: hepsi gitti (`yenile_00`, `yenile_02`).
   - Yer: `main.ts:40` ve `:456`.
   - Çözüm: önce "Çıkarsan bu tepsi gider" kartı (küçük). Sonra her adımın sonunda bölümü kaydetmek (orta).
2. **Deneme kartı açık duruyor (yayından önce kritik, küçük iş).**
   - Menüde bölüm yazısına yarım saniyeden biraz uzun basınca açılıyor. Bölüm atlatıyor, 300 para veriyor.
   - "Her şeyi sıfırla" sormadan siliyor: 30 bölüm, 9 parça, 140 para gitti (`deneme_00_card.jpg`, `deneme_01_wiped.jpg`).
   - Çözüm: `main.ts:23`, `TRIAL = false`.
3. **"Yeni merdane!" ve "Fırına yeni tabela" karttan taşıyor (önemli, küçük iş).**
   - 12. ve 32. bölümde ve hediye kutusunda. Yazı sol alta düşüyor, "Hadi!" düğmesine biniyor (`pin12_00_brief.jpg`, `pin32_00_brief.jpg`, `box390_00_brief.jpg`). Kutu kartını dört ekran boyunda denedim, hepsinde aynı.
   - Neden: `style.css:105`'teki `.gift` kuralı ikram ekmeği için yazılmış, bu satırları da tutuyor.
   - Çözüm: kuralı `.pal .gift` yapmak.
4. **İki bilmecede doğru kalıp yanlış sayılıyor (önemli, küçük iş).**
   - 11. bölüm: ikinci bilmecenin doğru cevabı olan ay'a önce dokundum. "Yanlış" sayıldı, ekstra bahşiş gitti (`slip11_01_second_first.jpg`).
   - Çözüm: `main.ts:147`, açık bilmecelerden herhangi birine uyan kalıbı kabul etmek.
5. **Hafıza siparişinde bedava kopya (güzel olur, küçük iş).**
   - 9. bölümde resimler kapanınca çark, "Tamam", "Hadi!": resimler yeniden görünüyor, bahşiş durmaya devam ediyor (`hafiza_02_seen_again.jpg`).
   - Çözüm: ayarlardan dönünce kart kaldığı yerden sürsün.
6. **Oyun bitince düğme yanlış yeri söylüyor (güzel olur, küçük iş).**
   - "Bütün bölümler bitti!" kartında "Vitrin" yazıyor ama dükkân açılıyor (`bitti_02_onward.jpg`, `bitti_03_then.jpg`).
   - Çözüm: `main.ts:122`, yazı "Dükkân" olsun.

**Ekibin dört şüphesi**

| Şüphe | Sonuç |
|---|---|
| (1) "Yeni merdane!" taşıyor | Doğru, 12 ve 32'de |
| (2) İkinci bilmece önce seçilince yanlış | Doğru. Kalıp kapanmıyor, ama ekstra bahşiş gidiyor |
| (3) Ev düğmesi sormadan siliyor | Doğru |
| (4) Çiğ/yanık kartında boş kalıplar | **Yanlış.** Fareyle gerçekten kesilen bölümlerde çiğ kartında hamur, yanık kartında kömür kurabiye var (`raw_03_raw_card.jpg`, `raw_05_burnt_card.jpg`). Boş kalıp, `film.cjs` kısayolunun yan etkisi olmalı |

**4. Tek değişiklik:** Yarım bölümü kaydetmek. Telefon çalınca ya da yanlış dokununca emek gitmemeli. Yayına çıkılacaksa deneme kartı aynı gün kapatılmalı.

**5. Bakamadıklarım**
- Gerçek telefon, ses, titreşim, ısınma, pil. Geri hareketini telefonda değil, oyunun geri komutunu çağırarak denedim.
- Arka plana alma: gerçek geçiş yerine oyunu dondurdum.
- Üçüncü yakma: tepsi fırına yeniden girdi, süre dolduğu için sonunu görmedim.
- Hediye kutusunu sonuna kadar götürdüm (`kutu_00_end.jpg`, `kutu_01_unveil.jpg`), ama kesme ve süsleme puanlarını testle doldurdum. 12. bölümdeki iki süs de öyle.
- Bozuk kayıt: çoğu sorunsuz açılıyor. Elle bozduğum iki kayıtta (parça ya da mühür listesi boş değer) menü açılışta hata verdi. Oyuncunun başına gelmesi zor, sıraya almadım.
- 320x568'de menüden süslemeye ve odaya kadar taşma görmedim (kutu kartı hariç). Tablette kesmeye kadar baktım, sonrası eksik. "Hareketi azalt" ayarını yalnız odada denedim.


---

# Teknik direktör

**TEKNİK DİREKTÖR RAPORU**

**1. Puan: 5/10.** Temeli mağazaya çıkabilecek kadar sağlam. Ama gerçek telefonda hiç denenmemiş, hata olunca haber veren bir sistemi yok ve bekleme anında boşuna çalışıyor.

**2. İyi olan**
- **Boyut sorun değil.** 13 MB yalnızca deneme sayfasında. İçinde resimler 7,9, 3B oda modeli 3,7, sesler 0,6 MB. Android için ayrı dosyalı sürüm hazır: 10,1 MB.
- **Açılış hızlı, menü tutumlu.** Menü bilgisayarda 0,4 sn'de, 6 kat yavaşlatılmış işlemcide 2,9 sn'de geldi. Menüde hamur dururken hiç çizim yapılmıyor. Arka planda ses susuyor, fırın saati duruyor (kodda gördüm).
- **Android tarafı güncel.** Hedef sürüm 37, geri tuşu ve simgeler hazır. Kod tip denetiminden hatasız geçiyor.

**3. Sorunlar**

1. **Hamur kaybolabiliyor.** Android, arka plandaki oyunun ekran kartı belleğini geri alabilir. Bunu taklit ettim: dönünce menüdeki hamur yok oldu.
   - Yer: `dough.ts:114`. Oda bunu yakalıyor (`room.ts`), hamur yakalamıyor. Resim: `teknik/ctx_after.jpg`
   - Zarar: Oyuncu boş tezgâh görür, oyunu bozuk sanır.
   - Çözüm: "webglcontextrestored" gelince `awake = 1`.
   - İş: küçük. **Kritik.**

2. **Oyuncu beklerken telefon ısınır.** Merdane ekranında kimse dokunmazken saniyede 60 çizim yapılıyor. Her biri 134 bin üçgen, gölge ve 4,3 ms hesap. 6 kat yavaş işlemcide hesap 25-27 ms'ye çıkıyor, hız 28 kareye düşüyor. Buna ekran kartı süresi dahil değil.
   - Yer: `dough.ts:114` ("spread" ve "heap" hiç uyumuyor). Zayıf telefona göre kalite düşürme de yok.
   - Zarar: Dinlendirici oyunda pil, ısı ve takılma.
   - Çözüm: Hareket yoksa çizme (küçük). Kare süresini ölç, gerekirse çözünürlüğü, gölgeyi ve 184×184 ağı düşür (orta).
   - **Kritik.**

3. **Körüz.** Analiz ve çökme raporu yok; genel hata yakalama da yok. 3B açılamazsa oyun düğmesiz bir ekranda kalıyor (denedim).
   - Yer: `main.ts` açılışı.
   - Zarar: Oyuncunun nerede bıraktığını ve neden çöktüğünü öğrenemeyiz.
   - Çözüm: Bölüm başı/sonu olayları, çökme raporu, gereken izin ekranı, "yeniden dene" kartı.
   - İş: orta. **Kritik (kapalı testten önce).**

4. **Mağaza paketi eksik.** Bölüm yazısına basılı tutunca bölüm atlama, 300 para ve her şeyi silme kartı çıkıyor (`main.ts:23`, `TRIAL = true`). Test komutları da açıkta (`__h`). Gizlilik metni, mağaza görselleri ve otomatik paketleme yalnızca kardeş oyun Sortacular için var. İmzalı paket yok.
   - Zarar: Oyuncu yanlışlıkla ilerlemesini silebilir.
   - Çözüm: Mağaza derlemesinde bunları kapat, açık kalırsa paketleme dursun. Kendi gizlilik sayfasını, görsellerini ve imzasını hazırla.
   - İş: orta. **Kritik (yayından önce).**

5. **Kayıt kırılgan.** Kayıt bölüm sonunda yapılıyor; telefon oyunu kapatırsa yarım bölüm gider. Kesik kayıt verdiğimde oyun uyarmadan 1. bölümden başladı. Eksik alanlı kayıtta ise menü düğmesiz kaldı.
   - Yer: `main.ts:24-25`.
   - Zarar: Emek ve dükkân kaybolur. Bozuk kayıt nadirdir, yarım bölüm sık yaşanır.
   - Çözüm: Son sağlam kaydın yedeği ve alan denetimi (küçük). Kesim, pişirme ve süsleme sonrası ara kayıt (orta).
   - **Önemli.**

6. **Kod büyütmeye hazır değil.** `main.ts` 465 satırda 95 KB; 75 satırı 400 harften uzun. İki oyun tek anahtarla iç içe (dosyada 50 kez `HAND`). 68 test var ama hepsi kuralları deniyor; hiçbiri oyunu baştan sona oynamıyor.
   - Zarar: Her değişiklik başka yeri bozabilir; yeni yazılımcı zor girer.
   - Çözüm: Eski oyunu ayır; akış, fırın, sonuç ve kaydı ayrı dosyalara böl; bir bölümü oynayan otomatik test ekle.
   - İş: büyük. **Önemli.**

**4. Tek değişiklik**
Önce 1. sorunu düzelt ve beklerken çizimi durdur; ikisi de küçük iş, aynı satırda. Sonra oyunu ucuz bir Android telefonda 20 dakika oynat; ısıyı, pili ve kare hızını yaz.

**5. Bakamadıklarım**
- Gerçek telefon, ısı, pil ve gerçek ekran kartı hızı. Buradaki ekran kartı yazılımla taklit ediliyor; o süreler anlamsız.
- Ekran kartı belleğinin gerçek telefonda ne sıklıkla geri alındığı.
- Uzun oyunda bellek artışı. Kodda yalnızca küçük bir sızıntı gördüm: oda tabelası her açılışta eski resmini bırakmıyor (`room.ts`, `label`).
- Güncel paketi derlemedim. Eldeki deneme paketi 11,5 MB ve 3B odadan önceki sürüm.
- Birim testlerini çalıştırmadım, yalnızca okudum.
- iPhone: `hamur` içinde iOS projesi yok.


---

# Erişilebilirlik ve mağaza kuralları

**ERİŞİLEBİLİRLİK, MAĞAZA KURALLARI, LİSANS** (hukuki görüş değildir)

**1. Puan: 5/10.** Veri toplamayan, temiz bir oyun; ama mağaza evrakı yok ve rahat oyunun fırını hızlı refleks istiyor.

**2. İyi olan**
- Renk körlüğü denemesinde saat okunuyor: yeşilin beyaz çerçevesi ve kurabiyesi var. Sarı ve yeşil hamur çok benzeşiyor ama aynı tepside hiç birlikte istenmiyor.
- Krema titreyen eli affediyor: kodla yaptığım sanal denemede 4 mm titreme bile en az %95 aldı (gerçek el değil). Parmağı kaldırıp devam edilebiliyor.
- 24 sesin 24'ü bugün kendi sayfasında CC0 (serbest); listede eksik yok. Hedef Android 37, [istenen en az 36](https://support.google.com/googleplay/android-developer/answer/11926878?hl=en).

**3. Sorunlar**

1. **Mağaza dosyası yok.** `store/` klasörü başka oyunun (Sortacular). Oradaki gizlilik taslağı reklam ve satın alma anlatıyor; bu oyun için yanlış olur. `hamur:apk` yalnız deneme paketi üretiyor. *Çözüm:* aşağıdaki liste. **Orta, kritik (yayın için).**

2. **Fırın saati yavaş eller için çok hızlı** (`main.ts:267`). Yeşilde kalma süresi: ilk iki pişirme 1,04 sn, 9-21. bölüm 0,53 sn, 22'den sonra **0,42 sn**. 22'den sonra yaklaşık 2,7 saniyede kurabiyeler yanıyor. Hızı kurucu istedi; varsayılan kalsın. *Çözüm:* Ayarlar'a "Sakin saat" (`pace()` = 1; yeşil yaklaşık 1 sn). Aynı düğme akılda tutma fişindeki süreyi de kaldırsın (`main.ts:150`, 3 çeşitte 3,5 sn). **Küçük, önemli.**

3. **Lisans yazıları oyunda yok.** Three.js ve Capacitor (MIT) ile iki yazı tipi (OFL) telif ve lisans metnini ister. Derlenen sayfada Three.js notu silinmiş; yazı tiplerinin içinde yalnız telif adı ve bağlantı var. [OFL açıklaması](https://openfontlicense.org/ofl-faq/) yalnız bağlantıyı önermiyor. *Çözüm:* Ayarlar'a "Lisanslar ve gizlilik" sayfası. **Küçük, kritik (yayın için).**

4. **Solaklar yaptıkları yeri göremeyebilir** (`bolum01_10piping`, `icetable.ts` `down`/`rest`). Torba hep sağda bekliyor; ucundan tutulunca uç parmağın sol altına geliyor, yani sol elin altına. *Çözüm:* "Sol el" seçeneği: torba, kutu ve bekleme yeri aynalansın. **Orta, önemli.**

5. **Soluk yazılar.** Büyük ve kalın yazıda en az 3, küçükte 4,5 beklenir. Ayar düğmeleri 2,76; yeşil fiyat ve "Ekmekler" 2,74; turuncu "İyi" 2,59; alınamayan fiyat 3,66. *Çözüm:* aynı renklerin koyusu: yeşil `#14803c`, turkuaz `#1a7f6d`, turuncu `#a85f00`. **Küçük, önemli.**

6. **Telefonun büyük yazı ayarı ekranı bozabilir.** Android bu ayarı [oyunun içindeki yazılara da uygular](https://capacitorjs.com/docs/apis/text-zoom); düğmeler sabit boylu ve tek satır, kodda önlem yok. *Çözüm:* %130 yazıyla telefonda deneyin; taşarsa büyümeyi sınırlayın. **Küçük, önemli (denenmedi).**

**Yayından önce: Google**
- **Yaş kararı:** önerim 13 ve üstü, yetişkin havalı tanıtım. Yüzlü fırın ve kurabiyeler çocuksu görünüyor; tanıtım çocuk işi sayılırsa [Google reddedebilir](https://support.google.com/googleplay/android-developer/answer/9867159?hl=en). 13 yaş altı seçilirse [Aile kuralları](https://support.google.com/googleplay/android-developer/answer/9893335?hl=en) başlar; reklam yalnız onaylı ağlardan olur.
- **Veri formu ve gizlilik sayfası:** [veri toplamayan oyun için de zorunlu](https://support.google.com/googleplay/android-developer/answer/10787469?hl=en).
- [Yaş derecelendirme anketi](https://support.google.com/googleplay/android-developer/answer/9859655?hl=en); imzalı mağaza paketi (AAB).
- Yeni kişisel hesapsa [12 denemeci, kesintisiz 14 gün](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en).

**Yayından önce: Apple** (iOS projesi henüz yok)
- [Xcode 26, yeni yaş soruları, gizlilik bildirimi](https://developer.apple.com/news/upcoming-requirements/).
- ["Paketlenmiş web sitesi" kuralı (4.2)](https://developer.apple.com/app-store/review/guidelines/): gerçek ve telefonda duran oyun olduğu için riski düşük görüyorum.

**Avukata sorulacaklar**
- "Cookie Mood" marka kaydı (notlarda "bakılmadı").
- Türkiye'nin [1 Kasım 2026 oyun kuralları](https://cms.law/en/tur/legal-updates/tuerkiye-s-amends-internet-law-with-new-framework-for-digital-game-platforms-and-enhanced-obligations-for-social-network-providers): yük platformlarda, derecesiz oyun en yüksek yaşa düşüyor.
- [Teksas yaş yasası](https://www.mofo.com/resources/insights/251111-texas-targets-app-stores-with-new-accountability-law): Haziran'da yürürlükteydi, sonrasını doğrulayamadım.
- Reklam veya ölçüm eklenirse çocuk verisi yasaları (COPPA, GDPR, KVKK).

**4. Tek değişiklik:** Ayarlar'a "Sakin saat".

**5. Bakamadıklarım:** gerçek telefon, gerçek titreyen veya sol el, sesler, titreşim, büyük yazı ayarı, mağaza hesabının türü. Renk körlüğü bilgisayar benzetimi: `kural/cvd.png`


---

# Oyuncu paneli (canlandırma)

**Oyuncu paneli (SİMÜLASYON: beş oyuncuyu da ben canlandırdım, gerçek insan değiller. Bunlar kanıt değil, tahmindir.)**

**1. Puan: 6/10.** İlk 10 dakika sıcak ve anlaşılır. Sonrasında oyuncu kendinden bir şey katamadığı için aynı işi tekrarlıyor.

**2. Beş oyuncu**

| Oyuncu | Gülümsediği yer | Takıldığı yer | Telefonu bıraktığı an | Yarın açar mı? |
|---|---|---|---|---|
| 34, ofis | Ebruli hamur (l9_13) | "Dinlenmeye geldim, bana Kötü dedi" (l9_23) | 9. bölüm sonu, keyfi kaçınca | Evet |
| 58, gözlüklü | Teşekkür eden müşteri | "Yoğurma" hedefi; beyaz krema üstünde beyaz çizgi (bolum30_19) | 9. bölüm: üç resim 3,5 saniyede kapanıyor | Belki |
| 24, seçici | Dükkânın renklenmesi | "Kalbim neden hep pembe?" | 10. bölüm: iki kalp aynı | Bir kez |
| 13, sabırsız | Hamur kesmek | 1. bölümde tek kurabiye için 5 çekiş | 3. bölüm, bilmece yazısı | Hayır |
| 41, otobüste | Büyük düğmeler, saatin sessizken de okunması | Sarsıntıda krema taşırmak | Durağa gelince bölüm yarım kalıyor | Evet, bölüm kısaysa |

**Ortak olanlar:** Hamur ve ebruli çekici (4/5). Süsleme önce güzel, sonra tekrar (4/5). "Kötü" yazısı kırıcı (3/5).
**Kişisel zevk:** Bilmeceyi sıkıcı bulmak (13), daha çok derinlik istemek (24), hafıza süresinin kısalığı (58).

**3. Sorunlar**
1. **Süslemede seçim yok.** Her şeklin rengi ve şekeri sabit (`icetable.ts:9`; bolum03_22, l10_16). En uzun el işi bu, ama sonuç "benim" olmuyor. Hesabımda kusursuz bir el bile kurabiye başına 5-14 saniye harcıyor. *Çözüm:* tabağın yanına 3 krema rengi koyun, puanı etkilemesin. Orta, **kritik**.
2. **Kırmızı "Kötü" yazısı** (l9_23; `ice.ts:28`, %75 altı). Hata kalsın, ama söz dinlendirici oyuna uymuyor. *Çözüm:* yalnız süslemede "Taştı!" deyin, yüzde kalsın. Küçük, **önemli**.
3. **Çay saati kartında yazı taşıyor** (siparis_kutusu). "Fırına yeni tabela" sol altta kartın dışına çıkıyor. Nedeni `style.css:105`: müşteriye uçan hediyenin `.gift` kuralı bu satıra da uygulanıyor. Koda göre 12. ve 32. bölümdeki "Yeni merdane" satırı da aynı kurala giriyor, resmini görmedim. *Çözüm:* kuralı `.pal .gift` gibi daraltın (önce hediyenin yerini doğrulayın). Küçük, **önemli**.
4. **İlk kart öğretilmemiş bir işi istiyor.** "En çok 1 yoğurmayla tam kes" (bolum01_01), ama tek kalpte yoğurma gerekmiyor. 10. bölümdeki "0/0" sayacı da anlamsız (l10_04). *Çözüm:* 1-2. bölümde "Kalıbı tam oturt" yazın; hak sıfırsa sayacı gizleyin. Küçük, **önemli**.
5. **Yarım bölüm saklanmıyor.** Kayıtta bölüm içi durum yok (`main.ts:24`). Telefon uygulamayı kapatırsa hamur baştan başlar. *Çözüm:* kesme, pişirme ve her süslemeden sonra kaydedin. Orta, **önemli**.
6. **Ödüller oyundan önce bitiyor.** Hesabıma göre kusursuz oyuncu dükkânı 24. bölümde, zayıf oyuncu 34. civarında tamamlıyor. Son ekmek 112 mühürde, yani en erken 38. bölümde açılıyor; bölüm sayısı 58. *Çözüm:* sonraki bölümlere yeni krema rengi, tabak ve kalıp ödülleri. Büyük, **önemli**.

**Gerçek oyunculara 5 soru** (yardım etmeden izleyin, 5-8 kişi)
1. *Görev: 1. bölümü oyna.* "Bu kart senden ne istiyor?" İlk takıldığı saniyeyi yazın.
2. *Görev: 3. bölüme kadar oyna.* "Bilmece hoşuna mı gitti, yolunu mu kesti?"
3. *Görev: 4 kurabiyeyi süsle.* "Dördüncüde ne hissettin?" Yüzüne ve hızına bakın.
4. *Görev: Kremayı bilerek taşır.* "Çıkan yazı sana ne dedi?" Tekrar deniyor mu?
5. *Görev: Telefonu evine götür, hatırlatma yapma.* Ertesi gün: "Açtın mı? Neden?"

**4. Tek değişiklik:** Krema rengini oyuncu seçsin.

**5. Bakamadıklarım:** Ses, titreşim ve gerçek parmak hissi; tek elle ya da otobüste oynama; gerçek bölüm süresi; uygulama kapanınca telefonda ne olduğu. Resimleri bir betik oynadığı için oyuncu hatalarının sıklığını bilemem. Süre ve para hesapları kodla yapılmış tahmindir.
