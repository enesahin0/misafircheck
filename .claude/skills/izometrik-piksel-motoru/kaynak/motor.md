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
- Dünya 128x128 m.
- Işık başına bir tam geçiş var. Ekranda 40 ışığı geçme.
