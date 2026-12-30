# Motor

Ham WebGL2, kitaplık yok, düz `<script>`. Yükleme sırası önemlidir:
`mesh, grafik, fizik, araclar, doga, nesne, yapi, oyun, sahne`.

| Dosya | İş |
|---|---|
| `motor/mesh.js` | `Mesh` (`quad, box, beam, at`), `Shape`, damga atlası, `leaf`, `rock` |
| `motor/grafik.js` | `Renderer`: G-tampon, gölge, ışık, dış çizgi, tam sayı büyütme |
| `motor/fizik.js` | Katı cisim, süspansiyon, `crush` |
| `motor/araclar.js` | Araç kataloğu, `makeVehicle` |
| `motor/doga.js`, `nesne.js`, `yapi.js` | Hazır parça kütüphaneleri |
| `oyun.js` | `Game`: çarpışma sonuçları, ışık listesi, duman, döngü (ses: `motor/ses.js`) |
| `atolye.js` | Deney masaları (`MASA`) |

## Akış

G-tampon (renk+parlama, yön+kimlik, derinlik), tepeden yükseklik haritası, güneş, tek tek ışıklar, birleştirme (dış çizgi, üst kenar), duman, büyütme. Kamera piksele oturur, artık kısım büyütmede eklenir; bu yüzden kaydırırken titremez.

`Katman` düğmesi ara tamponları gösterir. Bozuk ışıkta önce oraya bak.

## Kimlikler

0-7 çizgisiz, 8-127 yumuşak çizgi, 128+ siyah çizgi. Yan yana iki nesneye aynı kimliği verme, aradaki çizgi kaybolur.

## Yeni sahne

Bir dosyada şunları tanımla: `groundH(x,y)`, `onRoad(x,y)`, `KAR` (tozun rengi), `paintGround()` (1024x1024 RGBA, 8 texel/m), `ESYA`, `GECIT`, `KASIS`, `YOL`, `makeProp` ve `class Scene { m, leaves, boxes, posts, lights, halos, chimneys }`. En kısa örnek `atolye.js`, en dolu örnek `bozkir-sahne.js`.

En hızlı yol artık `senaryo.js` iskeleti: ayrıntısı [senaryo.md](senaryo.md).

## Sahneye araç ve düğme

- `g.araba(tür, s, yön, hız, {no, yas, renk})` yoldaki araç, `g.park(tür, u, v, açı, o)` en yakın boş yere park.
- `dugme: [{ad, al, ver}]` sahneye özel aç-kapa düğmesi (örnek: Çeşme başı, Çoban). `ver` ekler, `al` kaldırır.
- `zoom` yalnız 760 pikselden geniş ekranda uygulanır.

## Bilinen sınırlar

- Yükseklik haritası tek katmanlıdır. Köprü altı ve saçak altı gölgesi yaklaşıktır; tabanı ve tepesi olan nesne dolu sütun sayılır.
- Sabit sahnede dünya 128x128 m. Daha uzunu için akan dünya (aşağıda).
- Işık başına bir tam geçiş var. Ekranda 40 ışığı geçme.

## Akan dünya (bitmeyen yol, `motor/akis.js`)

Örnek: `sahneler/yolculuk.js`. Pencere hep 128 m kalır; araç x=8'i geçince her şey 16 m geri alınır, arkadaki dilim silinir, önde yenisi örülür.

- Sahne `akis: { merkez(X), kot(X), ham(X, y, e), boya(X, y, d, s, g, x), *dilim(S, X, r) }` verir. X dünyadaki yer (hep artar), x penceredeki yer. Gürültü ve rastgelelik hep X'e bağlanır, x'e bağlanırsa kayarken görüntü zıplar.
- Yeni dilim kare aralarında 2 ms'lik parçalarla hazırlanır (`yield` ile bölünür), kayma tek karede olur.
- `dilim` içinde x 48..64 arasıdır. Sıra: önce direk ve yapı, sonra ot, en son `S.bos` ile ağaç. Tersi olursa ağaç evin içinden çıkar.
- İnsan ve hayvan `S.canli` listesine işlev olarak konur, dilim sahneye girince çağrılır.
- Oyuna konumu olan yeni bir şey eklenirse `Akis.tasi` onu da 16 m geri almalıdır.
- Ard arda giden araçlara `b.ai.kafile = 1` ver, yoksa öndekini duruyor sanıp yavaşlarlar.

## İçeriden bakış (`motor/cam.js`)

`g.icer = 1` kamerayı arabanın içine alır. Ayrı resim çizilmez: `grafik.js` içindeki gölgelendiriciler `#define PERS` ile ikinci kez derlenir, aynı dünya aynı iri pikselle perspektiften çizilir. Piksel boyu dışarıyla aynı kalmalı; ayrı çözünürlük verilirse görüntü netleşir ve tarz bozulur.

- Kamera ölçüleri `ICO` içinde: 47 derece görüş, 2,35 sinema oranı, ufuk %40, göz 1,35 m. Dik telefonda bant kareye yakındır.
- Derinlik perspektifte de metreyle doğrusal yazılır (`gl_FragDepth`), kontur ve ışık kuralları bu yüzden değişmeden çalışır.
- Zemin dokusu uzakta bakış yönünde 9 örnekle ortalanır, yoksa kaynar.
- Sis düz renge değil `uzak()` tepelerine erir. Düz gök rengi verilirse ufukta göl gibi bant çıkar.
- İçerideyken pencere daha geride tutulur (`Akis.adim`, x -20), önümüzde en az 84 m dünya olur; `icSis` bundan önce kapanmalı.
- `kabin()` damla, silecek, torpido, direksiyon ve aynayı çizer. Silecek saati `g.silT`; ses de aynı saatten çalınır.

## Kamp oyunu (`kamp.html`)

Tek sahnelik küçük açık dünya. Dosyalar: `sahneler/kamp.js` (arazi, göl, saat ışığı), `motor/kamp-esya.js` (minibüs, çadır, eşyalar, yemekler, hayvanlar), `motor/kamp-is.js` (iş yürütücü, yerleştirme, ateş, balık, ağaç, uyku), `motor/kamp-oyun.js` (döngü, eylem listesi, çizim), `motor/kamp-arayuz.js` (ekran).

- Yeni eylem: `kamp-oyun.js` içindeki `isler()` fonksiyonuna `ek('Ad', iş, öncelik)`. En yüksek öncelik büyük tuş olur.
- Yeni hareket: `K.yap(g, D, {git: [x, y], sn, poz, cok, egil, bak, ol: [[saniye, f]], bit})`. Ses ve kıymık `ol` anlarına bağlanır, poz `KP.t` saatini okur.
- Yeni eşya: `KE` sözlüğüne ad, ölçü, çizim; `BAGAJ` listesine adet. Taşıma, yer seçme, toplama kendiliğinden gelir.
- Işık saate bağlıdır: `anlar` tablosu. Bir oyun saati `SAAT` saniyedir.
- Dik ekranda kare hep 240 piksel eninde.
- Hava `motor/kamp-hava.js` içindedir. Yeni hava için `HV` sözlüğüne bir satır (bulut, yağmur, kar, rüzgâr, sis, derece, ardından gelebilecekler). İlk günün havası `ILK` listesidir. Işığı `isik`, birikmeyi ve erimeyi `adim`, sesi `sesler`, üşümeyi `beden` yürütür.
- Kar üç yerde durur: zeminde `g.ortu`, eşyada `g.esyaKar` (yalnız kimliği 60-99 ve 200 üstü; kuru eşya için `kopNo = 100`), izde zemin dokusunun dördüncü kanalı (`HAVA.iz`, `HAVA.disk`; 1 el değmemiş, 0 toprağa kadar açık). `vakit.kar` kullanılmaz, zemini baştan boyatır.
- Rüzgâr değişirken tane sıçramasın diye toplam yol `g.ruzI` ile verilir. `g.onu` oyuncunun önündeki yaprağı aralar.
- Ağaç zinciri: `kes`, `buda`, `bol`, `yar`, `odunTopla`, `istifle`. Her adım sıraya `git` işlevli hareketler dizer, kesilen yer `k.bud`, `k.kal` ile tutulur.
- Çadır kapısı `o.ka` (0 açık, 1 kapalı). Kapalıyken yol ağı da kapanır, içeri dokunulunca önce fermuar açılır.
- Kayıt `localStorage` içinde `kamp2`. Eşyaya yeni alan eklersen başka eşyayı gösteren alanlar sıra numarasına çevrilir, işlev koyma.
- Ölçek adamdır (1,6 m). Uzaktan seçilsin diye canlı büyütme: ördek 0,6 m, tavşan 0,5, tilki 0,8, domuz 1,5, kurt 1,75, geyik omuzu 1,2. Yeni canlıyı adamın yanına koyup karesine bak. Sudaki halka da ona göre: `g.halka.push({ ..., o: .3 })`.
- Oyuncunun bedeni `motor/kamp-insan.js` (`KISI`): adım `YK/YD/YB` (yürüyüş) ve `KK/KD/KB2` (koşu) eğrilerinden gelir, yani insan kalça, diz ve bilek açılarıdır. Bacak boyu sabittir, adım sıklığı hızdan hesaplanır. Ayağı dünyaya çakıp bacağı ona uzatma: yön değişince bacak uzar. Uzuv `KISI.boru` ile çizilir; görünen beden `p.gv`, hesaptaki yer `p.x, p.y`.
- Hareketi düz ve sabit hızda deneme. Gerçek parmak olaylarıyla dur, dön, geri dön, koş; kareleri yan yana diz ve öyle bak.
- Çadır türleri `motor/kamp-gece.js` içindeki `CTUR` listesinde, eşyada `o.tur`. Taban ölçüsü ve kapı yeri hepsinde aynıdır, yoksa içeri girme bozulur. Açık çizimde tavan `MAT.GOLGESIZ` olur, yoksa içerisi kararır.
- Gece: `GECE` kurtları, yaban domuzunu, tüfeği ve tenekeyi yürütür. Kurt halkası `D.krR` ateşe bağlıdır, sıradaki geliş `D.kurtS` ve `D.domuzS`. Hayvan vurulmaz, ürker; oyuncu yaralanmaz, en çok yiyecek ve ısı kaybeder.
- Gözün, küçük lambanın görünmesi için en az 0,1 metre olması gerekir (1 piksel 0,2 metre).
- Suda yüzen alçak şey (ördek) `id = 5` ve yukarı bakan yüzle çizilir; aksi çizilmez, yoksa kütük gibi durur.
- Referans çadırlar `motor/kamp-cadir.js` içindedir (`CTUR` 4-8). Marka logosu çizilmez. Çardağın önü `CADIR_ON`, yer ihtiyacı `CADIR_YER` ile bildirilir.
- Köpek `motor/kamp-yoldas.js` (`YOLDAS`): görünen hâli `D.kpk`, kayda giren hâli `D.kopek` (ad, güven, açlık, sahip). Yabancıyken güveni kadar yaklaşır; beslenince güven artar, 0,8'de okşanır ve kalır. Yeni huy `huy()` içine bir satır.
- Rastgele olaylar `motor/kamp-olay.js` (`OLAY.L`): her olay `{ ad, tur, w, kos, bas, adim, isler, ciz, son }`. Durum nesnesi `S`; `S.e` olayın kendisidir, başka şeye kullanılmaz. Seçici son 9 olayı ve aynı türü tekrar etmez, çok görüleni seyreltir. Olay ekranda görülmeli: dikey karede görünen alan oyuncunun yaklaşık 5 m sağı ve soludur.
- Kalıcı yeni bilgi `kamp-oyun.js` içindeki `BAY` listesine yazılmazsa kayıtta kaybolur.
- Dört ayaklı hayvanın bacağı elle sinüsle çizilmez: `motor/kamp-ayak.js` (`AYAK.oku` + `AYAK.bacaklar`). Basan ayak dünyada çakılıdır, kemik boyu sabittir, yürüyüş/tırıs/dörtnal hız ve bacak boyundan seçilir. Yeni hayvan için `AYAK.TUR` içine bir satır (omuz yüksekliği, ön ve arka bacak yeri, kalınlıklar). Bacak düz ve dolgun kalır: tek hafif büküm, en az 1,5 piksel kalınlık, tek renk (yalnız pati açık), uzak bacak koyu. Gövde boru olmaz: boyu omuz yüksekliğine yakın, göğüs derin, bel ince. Çok eklemli, ince ya da kırçıllı bacak bu boyda spagetti gibi görünür.
- Çanta, su, açlık `motor/kamp-azik.js` (`AZIK`): araba depodur, çanta 10 yer (balta, testere, kürek, tüfek 2 yer). Göl suyu `C.ham`, kaynamışı `C.su`. Ölmek yok; aç, susuz ya da karnı ağrıyan yavaşlar, bitkin olan ağır iş yapamaz. Yeni takım `TAKIM`, yeni yemek `YEM` listesine.
- `motor/kamp-yol.js`: kamp oyununun giriş yolculuğu (`YOLCU`). Kendi tuvalinde, perspektifli uzak bakış; 7 çekim `CEKIM` listesinde (arazi `H`, yol, ışık, kamera `kam`). `YOLCU.oyna(g, bit)` yalnız kayıt yokken ve "Baştan başla"da oynar, o sırada `g.giris` doludur ve oyun durur. Tek geniş izometrik açı kuralının tek istisnası budur, kullanıcı istedi. `ilk` çekimin kaçıncı saniyeden alındığı, `serit` arabanın sağa kayması, `karsi` karşıdan gelen araçtır (`tm` yan yana gelme anı; köprüde yok). Dağ `dag()` ile ve eşit gözlü ayrı ağla (`da`) kurulur: uzun gözlü ağ dağı çizgi çizgi, plastik gösterir. Güneşe karşı bakan çekimde `dagC` şart: dağ gökten koyu olur, yoksa pus onu gökle aynı renge boyar.
- **Titreme kuralı:** ekran pikseline göre seçilen her desen (sis kumu, yansıma satırı, tarama) `uIzg` (kameranın tam piksel yeri) eklenerek dünyaya bağlanır: `floor(uv/uPx)+uIzg`. Yoksa kamera kayınca kıpırdar. Perspektifli bakışta (`kamp-yol.js`) bir pikselden küçük doku iri dokuya geçer. Ölçü: sahne donuk, kamera kayar, kayma çıkarılınca belirgin değişen piksel %0,1'in altında kalmalı.
- Zaman `KAMP.SAAT` (bir oyun saati kaç saniye, 180). Uyku ve “Zaman geçsin” hızı buna oranlanır; bedene, ateşe, havaya süre verirken `dt * D.hizZ / SAAT` (oyun saati) kullan.
