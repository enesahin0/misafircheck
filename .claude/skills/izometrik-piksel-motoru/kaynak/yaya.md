# Yaya sahne (`sahneler/tesis.js`, `motor/tesis.js`)

Oyuncu araba değil insandır. Örnek: dinlenme tesisi, gece dört.

## Sahne anahtarları

| Anahtar | İş |
|---|---|
| `yurur: 1` | Araba sürüşü kapanır, sayfa yürüme tuşlarını ve eylem düğmesini açar |
| `devral(g)` | Oyuncu kontrolü alınca. Sahne kendi kahramanını (`D.ben`) serbest bırakır |
| `eylem(g)`, `hedef(g, x, y)` | E tuşu ya da düğme; zemine dokununca yürünecek yer |
| `buz: 1` | Islak zemin donuk parlar, yağmur halkası çizilmez |
| `vakit.x.kar: 1600` | Sayı yazılırsa o kadar kar tanesi |

`g.eylemS = [ad, iş]` düğmenin yazısıdır; yakında iş yoksa boş kalır. `g.soz(metin, saniye)` altyazıdır.

## Çatısı açılan bina

Üst duvar ve çatı `S.ustM` örgüsüne, alt duvar, zemin ve eşya `S.m` örgüsüne kurulur. `g.acikCati = 1` olunca üst katman çizilmez. Lambalar gölge atmaya devam eder. Çatıya ait yazı, neon ve kar da bu bayrağa bakmalı.

## Adım listesi

`p.isL = [{git: [x, y], h, sn, poz, esya, soz, f}, {kol: koltuk, ...}]`. Yol `YolAgi` ile bulunur, kapıdan geçer. Pozlar: `cay, cayli, sigara, isin, ahize, cep, ovus, camsil`.

Tuvalet adımı: `{wc: 0 | 1, sn}`. Kişi yürür, varınca sıraya girer, kapı boşalınca girer, çıkınca parasını verip kolonyasını alır. Kapı durumu `D.wc[i] = {sira, ic, kapi, oyn}`. `birak(p)` kişiyi sıradan da çıkarır.

## Yükseltilmiş zemin (peron)

`SN.ust(x, y)` yüksekliği verir, `peron(S, x0, y0, x1, y1, tabelalar)` çizer. İnsan, bank ve yol ağı bu yüksekliği kendisi kullanır. Aracın tekerleği adaya girmemeli: kenar, park etmiş gövdeden en az .3 metre uzakta.

## Birlikte çalışan ekip

Peron görevlisi, iki cam yıkayıcı ve tepsili çaycı ayrı durum makineleridir (`valeIs`, `yikama`, `cayciIs`). Hepsi otobüsün haline (`D.hal`, `D.cagri`) bakar, çağrıda işi bırakıp toparlanır. Ekip birbirini bekletir: köpük, fırçanın geçtiği camda; durulama, fırçanın iki metre arkasında. Camdaki çamur, köpük ve su otobüsün kimliğiyle (`m.id = b.id`) çizilir.

## Dersler

- Sıraya yürürken değil **varınca** yazılır. Yoksa uzaktan gelen, kapıdakinin yerini tutar ve kimse giremez.
- Işıksız iş görünmez: yıkama gibi asıl olayın üstüne kendi lambasını koy, ama gövdeyi patlatma.
- Yakın direk, bayrak ve tabela kapıyı örtmesin. Kamera (-1, -1) yönündedir; o yönde boş bırak.

- **Yazı ve neon panelden en az .1 metre önde** ya da panelle aynı kimlikte olmalı. Yoksa dış çizgi harfi yer.
- 3x5 harfte M ve W okunmaz: beş piksel genişlik ver.
- Gece ile şafak yan yana konunca bir bakışta ayrılmalı. Yalnız renk değil, gök ışığı da en az bir buçuk kat açılmalı.
- Büyük araç dar kavisi yalnız direksiyonla izleyemez: yanal kaymayı söndür, dönüşü yolun kıvrımından besle.
- Oyuncu kontrolü alınca beklemesin: sırada öne geçir.
- Kar yağan vakitte yer de örtülmeli; iki zemin bir kez boyanır, geçişte değişir.
- Yalnızlık boşlukla kurulur: az insan, az söz, uzak lamba, gidip gelmeyen otobüs. Eşyayla doldurma.

## Yeni yürünen yer kurmak: `yayaSahne(ad, T)` (`motor/yaya.js`)

Tesis elle yazıldı; ondan sonraki yedi yer (gar, sahil, vapur, hastane, sanayi, kantar, otogar) bu iskeletle kurulur. Eşyası `motor/ad.js`, hikâyesi `sahneler/ad.js`.

| Anahtar | İş |
|---|---|
| `sinir`, `icler`, `kamS` | Yürünen alan, çatısı açılacak iç mekânlar `[x0, y0, x1, y1]`, kamera sınırı |
| `kur(S)` / `kurD(g, D)` | Duran yapı / insan, araç, durum. `D.hal` ile `D.ht` olay zincirini tutar |
| `olay(g, D, dt, ben)` | Zinciri yürütür. Seyir kipinde `D.bitti = 1` başa sarar; oyuncu kipinde ikinci tur kurulur |
| `benimIs()` / `isler(g, D, p, ek, poz)` | Seyirde kahramanın adımları / oyuncunun yapabildikleri: `ek(x, y, r, ad, iş)` |
| `kam`, `muzik`, `sesler`, `ciz` | Seyir kamerası, radyo yeri `{x, v, ic}`, ortam sesi, her karede oynayan parça ve lambalar |

`ver(p, [adımlar], döngü)`: `{git, kol, h, hiz, sn, poz, esya, egil, giz, otur, bekle(g, D, p), f(g, p)}`. Konuşma `D.kon = [[kişi, söz, bekleme, koşul]]`.

Araç: `arac(g, tür, x, y, yön, {...})`, `sur(g, b, yol([[x, y, R], ...]), {v, geri, son})`. Dünya duvarı 63,6 metrede: uzun araç kenardan yarı boyu kadar içeride doğar, içerideyken silinir.

### Yolu kesmek

Oyuncu yürüyen aracın önünde durursa `YAYA.kesme` devreye girer: kısa korna ve selektör, camdan laf, uzun korna, sonra şoför iner, konuşur, oyuncuyu kolundan kenara alır ve yoluna gider. Düğme "Yol ver", şoför inince "Özür dile" olur. Sözler araç türüne göre `KES` içinde; ikinci kesişte başka söz söylenir. Sahne kendi tepkisini `kesen(g, D, b, p)` ile ekler (otogarda değnekçi koşar). Kendi sürücüsünü yazan araç `b.yolda = 1` demeli ve `b.bekler` iken durmalı. Oyuncunun tepki beklediği yerde sessizce durmak eksik iştir.

### Yazı

`pikselYazi` harfi `yayaSahne` içinde dik basılır (`SN.dik`): harf kendi içinde kırılmaz, yalnız harften harfe basamak olur. Harf aralığı küçük yazıda .2828, büyük tabelada .5657. Başka aralıkta piksel ızgarası kayar ve harf bozulur.

### Yedi yerden kalan dersler

- Her yerin **tek bir olayı** olsun, gerisi onu beklesin: kaçan tren, kapanan rampa, gelen ambulans, kapanan kepenk, tartılan tır, su dökülen otobüs.
- Olay bitince boşluk bırak. Kimsenin karşılamadığı yolcu, dolu perondan çok şey söyler.
- Otobüsün kapısı sağda. Burnu -y'ye bakan otobüste kapı ve bagaj -x yüzünde, yani görünen yüzdedir.
- Kapı noktası (`kapiYeri`) araç yokken boş döner; adım listesine sabit nokta yaz.
- Park etmiş aracın camı gece yanmaz: `b.icKapali = 1`.
- İnsanların yol ağı araçları bilmez. Dolanacakları noktayı elle ver ve araçla yol arasında iki metre bırak.
- Ön plandaki tel ve direk resmi keser; teli arka caddenin ötesine at.
- Düz duvara vuran geniş lamba hareli iz bırakır; aşağı bakan koni kullan.
- Geçen araç da iş gören araçla çarpışır: yola çıkmadan önce yolun boşalmasını bekle.
- Aynı cümle ikinci turda sıkar. Söze sayaç koy, ikinci tura başka sözler yaz.
