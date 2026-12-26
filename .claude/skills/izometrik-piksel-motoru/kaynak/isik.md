# Işık, renk, duman, ateş

Renkler 0-255. Işık değerleri albedoyu çarpan RGB'dir (1 = olduğu gibi).

## Ortam

| Hava | gök (`sky`) | alt yüz (`gnd`) | güneş (`sunC`) |
|---|---|---|---|
| Atölye gündüz | .70 .695 .735 | .40 .39 .43 | .40 .405 .36 |
| Atölye gece | .345 .455 .62 | 0 .05 .17 | .05 .06 .07 |
| Karlı akşam | .375 .365 .405 | .19 .18 .21 | .05 .05 .06 |

- Dama zemin gündüz açık (142,144,143), koyu (112,113,115). Gece açık (55,71,96), koyu (38,54,76). Yeni ortamı bu zemine karşı ayarla.
- Alt/üst karışımı `pow(.5+.5*n.z, 1.6)`: yan yüzler bilerek çok koyu.
- Güneş **arkadan ve soldan** gelir (ekran ekseninde sağ -.34, uzak +.63, yukarı .70). Gölge öne ve sağa düşer.
- Gölge zemini yaklaşık x0,70 yapar, morumsu kalır, kenarı 1-2 piksel yumuşaktır.

- **İnce levha gölge haritasında kaybolur.** `golge()` ile görünmeyen, daha kalın bir hacim ekle (`MAT.GOLGE`): yalnız gölge verir, kendisi çizilmez.
- **Gölge haritasında boş yer arazinin altında olmalı** (-30). Sıfır kalırsa sıfırın altındaki vadide her şey kendi gölgesinde kalır: üst yüzler kararır, yalnız uzak kenarda 1 piksel açık kalır.

## Lamba

- Havuz geniş, düz bir **plato**; uzak kenarı hızlı, yakın kenarı yavaş söner. Formül `1 - d²/r²`, ters kare değil.
- **Sodyum lambası maviyi yutar.** Işık rengi eksi mavilidir: `[1.75, .62, -.42]`. Sonuç dama üstünde (255,155,55) ve (233,119,0).
- Köy lambası krem ve kısıktır: `KASABA = [.38,.26,.11]`, her yöne yayılır, duvara yumuşak geçişle vurur.
- Toplam ışık 1,9'u geçerse renk korunarak kısılır (`l /= max(1, max(r,g)/1.9)`).
- Direk 1-2 piksel, kafa 4x3 piksel, hale 2-3 piksel.
- **Yanan lamba gölge haritasına yazılmaz.** Yazılırsa dibinde koyu halka çıkar.
- Kırılınca: ışık **aynı karede** söner, dipten mavi ark (.9,1.25,1.7) 1 saniye çakar, 15-25 kıvılcım çıkar, direk dibinden menteşeli devrilir.

## Araç ışıkları

| Işık | Renk | Biçim |
|---|---|---|
| Far | 1.15 .84 .20 | Arabanın 1-2 piksel önünde başlar, keskin kenarlı koni, 19 m boyunca neredeyse eşit |
| Fren | 2.7 -.05 -.42 | Arkaya yapışık yarım elips, yaklaşık 12-20 piksel |
| Arka lamba | aynısı x.45 | 4-7 piksel |
| Sinyal, dörtlü | 1.35 .62 -.34 | Dört köşede havuz, kaput ve bagajı da boyar, kabin mavi kalır |
| Geri vites | 1.05 .90 .55 | Arkada kısa, haki beyaz |

Gündüz hepsi üçte bire iner.

## Ateş ve duman

- Alev 1-2 piksellik karelerdir: çekirdek krem (255,238,204), sonra (252,206,98), (252,160,48), (252,110,28), kenarda koyu kırmızı.
- Sıra: ince açık buhar, yuvarlak gri kütle, rüzgâr altında **neredeyse siyah damar**, yukarı doğru genişleyen sütun.
- Duman 4 düz tondan oluşur, saydam yığın değildir. Ateş dumanın altını ısıtır.
- Gündüz yangın zemini çok az ısıtır (gecenin %30'u).

## Patlama (`motor/patlama.js`)

- `const e = g.patla([x, y, z], güç)`; güç 1 varil, 2,5 tanker. Sonra `e.yak(p, boy, süre, duman, {govde, l, isik, yog})` ile yanan gölcük, `paramparca(g, b)` ile aracın yırtılması. Yalnız yangın gerekiyorsa `new Yangin(g)` kurup `g.etki` listesine koy.
- **Ateş topu tek kütledir.** 60 topun önce hepsinin is katı, sonra hepsinin kızılı, turuncusu, sarısı, kremi çizilir. Toplar tek tek çizilirse balon yığını gibi durur. İçteki katlar aşağı kayar: ateş altta, is üstte.
- Duman topları ise tek tek, üç tonla çizilir: koyu etek, gövde, açık tepe. Tek ton leke gibi görünür.
- Öne 8 tane erken kararan top koy. Daha fazlası ateşi örter.
- Parlama ekranı en çok .13 açar, .1 saniye sürer; asıl etki ışıktır: 60 m menzilli, sonra 1,5/sn hızla söner. Kaynağı yerden 5 m yukarı ve `near` 4,4 al, yoksa aracın kendi gölgesi ekranın yarısını karartır.
- Dumanın ateşten aldığı ışık .85'te kesilir. Kesilmezse alev hattındaki beyaz buhar lamba gibi yanar.
- Sıra gerilimi kurar: kıvılcım, sızan iz, yürüyen alev, kısa sessizlik, patlama, savrulan parçalar, kara duman, su ve beyaz buhar.

## Uzaklıkla sönen gece ışığı

Gece ortam ışığı her yerde aynı değildir. `Renderer.isikAlani` çevredeki lambaları toplar (en güçlü 32), `pSun` ortam ışığını lambalara uzaklığın karesiyle söndürür; lambasız yer koyu ve hafif mavi kalır, sis de aynı oranda kararır. Gece lambasının kendi eğrisi de böyledir: dibi parlak, ucu yumuşak.
Kendiliğinden çalışır: gündüz, kuvvetli güneş ya da ay altında ve lambasız sahnede etkisizdir. Ortamda `uzak: 0` kapatır, `dip` en karanlık yerin parlaklığıdır (.215).

## Camdan vuran ışık

Lambası sönük odada ışığı pencere verir. `L.push({ p, d, r, c, cam: [eksen, yarımEn, yarımBoy, enGöz, boyGöz] })`: `p` camın ortası, `d` ışığın gittiği birim yön, `eksen` 0 ise cam x duvarında, 1 ise y duvarında. Cam ve kayıtları yere, masaya, rafa kendi şekliyle düşer. Cam kadrajın dışındaki duvarda da olabilir. Yanına aynı renkte, çok kısık bir nokta ışık koy ki odanın gerisi seçilsin. Örnek: `sahneler/okul.js`.
