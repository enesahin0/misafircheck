<a id="s10"></a>
## 10. İlişki yayları ve evlilik uyumu

> **İlke:** Bir yoldaşın yayı, ana temanın (*güven garanti edilemez; bedel paylaşılarak verilebilir*) **bir yüzüdür**. Her yoldaş kendi **Yalan**ını taşır ve oyuncu onunla ilişkisini derinleştirdikçe o Yalan, bir **Hakikat**e dönüşür. Böylece romantik/dostluk kolları “ana hikâyeden kopuk eğlence” değil, **temanın altı ayrı sınavıdır**.

### 10.1 Aşama sistemi: “Kalp 30 / 60 / 90”

Kodda ilişki puanı **0–100** arasındadır ve evlilik için `ilişki ≥ 90`, `marriageable`, karşı cinsiyet ve mülkte `unlocksMarriage` gerekir [P]. Kitap bu skalaya **üç adlandırılmış aşama** ekler [Ö]:

| Aşama | Anlamı | Sahnesi |
|---|---|---|
| **Kalp 30** | Güven eşiği: yoldaş seninle *ilk kişisel şeyini* paylaşır | Küçük bir **ortak eylem** (kekik toplamak, fener nöbeti, yol notu) |
| **Kalp 60** | Yalanın çatladığı an: yoldaşın *neden öyle olduğu* görünür | Hikâyenin **kritik Perde’sinde** bir yüzleşme/itiraf |
| **Kalp 90** | Hakikat: yoldaş **bedeli paylaşmayı** seçer | Karara bağlı bir **bağ sahnesi**; evlilik adaylığı yolu açılır |

**Kural (N-3 gereği):** Aşama = **hikâye bayrağı ∧ ilişki eşiği**. Sebebi: kanon `initialRel` değerleri yüksektir (Defne **78**, Matteo **76**, Eleni **72**, Mehmet **62**); salt sayıya bağlı aşama oyunun *ilk saatinde* aşılırdı. Hikâye bu dört kişiyi **“ilk tanışma” değil “yeniden buluşma”** olarak sahneler (ör. P03’te Defne oyuncuyu *tanır*: “Han ocağı kokuyorsun”); aşamayı **bayrak** belirler, sayı yalnızca *tabandır*. İlişkisi düşük başlayanlarda (Zeynep 22, Kerem 10) sayı da gerçekten kazanılmalıdır.

### 10.2 Altı yay — bir bakışta

{{GEN:iliski}}

### 10.3 Yay kartları

**Defne — “Sır saklamak korur” → “Sır paylaşılınca yük hafifler”** *(kadın · evlilik adayı: erkek oyuncu)*
- **Neden bu yay?** Defne, ana sırrın (*Murad yaşıyor*) **taşıyıcısıdır**; oyuncunun öfkesi ona yönelmeden önce P03’te sempatiyle kurulur.
- **Yol:** P03 (kekik buharı; Murad’ın adını anarken sesi kısılır) → P09 (tonik; kekik kokusu eşleşir) → **P12 Kalp 30 “Kekik Kokusu”** (Hıdırellez gece yürüyüşü) → P31 (tonik sandığını *izlemek* ya da *izlememek*) → **P45 Kalp 60 “Zehra’nın adı”** (Zehra onun teyzesidir) → **Kalp 90 “Birlikte sır”** (`flag_defne_barisma` ∧ `q_gonul_defne`).
- **Yanlış hamle:** P31’de sandığı gizlice izlemek güveni çatlatır ama gerçeği erken öğretir — iki yol da *geçerlidir* (bedelleri farklıdır).

**Matteo — “Bir kez yanlış yapan hep yanlıştır” → “Bedelini bilerek yeniden güven”** *(erkek · evlilik adayı: kadın oyuncu)*
- **Yol:** P28 (Rüstem’in düşürdüğü sahte mektup) → **P29 Kalp 30 “Defterdeki Satır”** (yumuşak yaklaşırsan Matteo *gerçek günahını* itiraf eder: `flag_matteo_itiraf`; sert yaklaşırsan susar) → **P37 Kalp 60 “Kefil olmak”** (D08: ≈200 akçe + avucuna ak damga) → **P42/P57 Kalp 90 “Ateşkes kefaleti”** (D11).
- **Yanlış hamle:** P29’da sert olmak yayı kapatmaz; D08 hâlâ açıktır (Emine’ye yönlendirme).
- **Muhakeme:** tanık ağırlığı **+2** (`flag_matteo_kefil_evet`).

**Kaptan Eleni — “Özgürlük kimseye bağlanmamaktır” → “Özgürlük, bedeli paylaşabilmektir”** *(kadın · erkek oyuncu)*
- **Yol:** P29 (fener sönük, “fener vergisi”) → **P30 Kalp 30 “Fener Bekçisi”** (sigortasız filo; tunç külçe — **E-01 yaması burada**) → **P33 Kalp 60 “Vakit”** (lens; *bir kefilin bedeli zamandır*) → **P54 Kalp 90 “Fener ve Koğuş”** (Kostas’ın ve Hasan’ın yatakları ilk kez sayılır).
- **Temel sahne:** Eleni’nin “kimseye bağlanmam” cümlesi P33’te *vakit vermesiyle* yer değiştirir.

**Yaylalı Zeynep — “Yüzünü gösteren sözünü bozar” → “Yüzünü açmak da bir güvendir”** *(kadın · erkek oyuncu)*
- **Yol:** P16 (kemençe; mektup kâğıdının kokusunu tanır, susar) → **P16 Kalp 30 “Peçenin Ardı”** → P17 (şenlik) → **P20 Kalp 60 “Ulak itirafı”** (“*Murad bana yüz açma dedi*”) → **P56 sonrası Kalp 90 “Peçe iner”** (Ahit’in dördüncü satırı *Sır*, peçeyi Kefil Sofrası’na dek tutar).
- **Ayrıntı:** peçe bir *mahremiyet* simgesi değil, Murad’ın emridir; Zeynep’in aşk yayı *“sözünü bozmak”* ile *“yüz açmak”* arasındaki farkı öğrenir.

**Kerem — “Küçük ihanetler büyük bedelden ucuzdur” → “Bedeli paylaşmadan sır tutmak ihanettir”** *(erkek · evlilik adayı: kadın oyuncu; yalnız **Af** ile)*
- **Yol:** P08 (yol notları) → P09 (D05 yoldaş) → **P12 Kalp 30 “Yol Notları”** → P17, P29, P34 (hep önce varan adım; kâğıt eşleşmesi) → **P41 Kalp 60 “Gölge’nin yüzü”** (R9) → **D15 Kalp 90 “Af ya da kopuş”** → P61 (Af verildiyse tanıklık).
- **Kural:** yalnız **Af** (`flag_kerem_af`) evlilik yolunu açar [P veri: “Af gerekir”]. *Ceza* (`flag_kerem_ceza`) yayı kapatır; *çift ajan* arkadaşlığı korur ama romantik yolu açmaz [Ö].

**Kervancı Mehmet — “Rakamlar yalan söylemez” → “Yazılmayan sayfa da bir hesaptır”** *(erkek · yay **dostlukla biter**)*
- **Yol:** **P09 Kalp 30 “Rakam ve Sır”** (defterini açar; altı ay önce Tuz Gölü hanında Murad’ı gördü) → **P14 Kalp 60 “Borç Defteri”** (kefilsiz çocukların listesi).
- **Not:** Mehmet kodda `marriageable: true`’dur ve **kanon dokunulmaz**; kitap ona *romantik yay yazmaz* (§19.2’deki açık karar).

### 10.4 Kefillerle ilişki bütçesi

Altı Kefil’in oyu `q_kefalet_*` görevlerine bağlıdır ve her birinin eşiği **ilişki ≥45**tir (§9.2, Tip A). Başlangıç ilişkileri çok farklı olduğundan *oyuncunun emeği* eşit değildir:

{{GEN:kefil_iliski}}

> **Okuma.** Hagop ve Eleni zaten eşiğin üstünde başlar; **Belkıs +35** ile en yüksek *emeği* ister ve hikâyede bunun *karşılığı* da vardır: P23 (Yörük misafirliği), P25 (Şahmaran), P26 (dördüncü tat) ve P27 (kırmızı mum) Perde’lerinde Belkıs’a *yakın* sahneler üretir. Temel (+21) ve Emine (+25) de Kısım içi sahnelerle beslenir. **Bu bütçe, test planında “kefil oy erişilebilirliği” kontrolüdür** (§14.9, LT13).

### 10.5 Evlilik uyumu — denetim

Kanonda **12 evlilik adayı** vardır [P]: Matteo, Mehmet, Defne, Eleni, Dursun, Emine, Temel, Zeynep, Ayşe, Ali, Selin, Selma. Kitap bir de **Kerem**’i ekler (13). Kodda **yalnız karşı cinsiyet** evlenir [P].

| Kontrol | Bulgu | Öneri [Ö] |
|---|---|---|
| **Ayşe’nin kocası Hasan uyuyor** | Kanonda Ayşe `marriageable`; hikâyede kocası var (uykuda) | Hikâye boyunca `marriageable=false` **geçersiz kılma**; Hasan uyanınca da kalıcı kapalı (açık karar §19.2) |
| **Cinsiyet dengesi** | Kitabın yayları: *kadın NPC* 3 (Defne, Eleni, Zeynep) · *erkek NPC* 2 romantik (Matteo, Kerem) + Mehmet (dost) → **erkek oyuncu 3 yay, kadın oyuncu 2 yay** | (a) Mehmet’e romantik yay; ya da (b) Temel/Ali’ye ikincil kısa yay; ya da (c) *aynı cinsiyet* modu (kodda yok; §19.2) |
| **Rehine** | P42’de rehine = en yüksek ilişkili {Defne, Matteo, Eleni, Zeynep}, **cinsiyetten bağımsız** | Hepsi iki cinsiyet için de bir *yoldaştır*; romantik zorunluluk yok |
| **Evlilik erişimi** | `initialRel` 78 olan Defne, `≥90` + mülk ile *hikâyeye girmeden* evlenebilir | Evlilik koşuluna `flag_gonul_<npc>` bayrağı ekle (motor değişikliği; §14.2) |
| **Aşırı hızlı yay** | Zeynep (22) ve Kerem (10) ilişkisi düşük başlar; eşiğe *emekle* ulaşılır | Perde sahneleri +ilişki verir; hediye kaynakları kodda mevcut [P] |

**Açık karar (§19.2):** Cinsiyet dengesi, aynı cinsiyet romantizmi ve Ayşe’nin durumu **kullanıcıya bırakılmıştır**. Kitabın veri paketi *her iki yönde de* çalışır: yayları bayrak tabanlıdır, evlilik kuralı motor tarafında tek satırdır.

### 10.6 Hikâyeye dönüş: ilişkinin *işe yaradığı* yerler

| Nerede | İlişki ne yapar? |
|---|---|
| **P42 Rehine** | En yüksek ilişkili yoldaş *rehin alınır* — emeğin bedeli |
| **P47 Plan** | Matteo’nun sofra bütçesi; Defne’nin tonik stoku; Eleni’nin taşıma sözü |
| **P56 Kefil Sofrası** | Zeynep’in peçesi, Kerem’in tanıklığı |
| **P61 Muhakeme** | Kerem (Af), Matteo, Nuri (taraf), Karakaş (D13) tanık olur |
| **P63 Epilog** | Her yay için `flag_gonul_<npc>` okunur: yay tamamlandıysa yoldaşın epilog karesi *yakın* (aynı kadrajda), tamamlanmadıysa *uzak* (mektup, uzak liman) gösterilir [Ö] |
