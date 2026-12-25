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
