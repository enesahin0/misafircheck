# Karlı kavşak

Tarayıcıda çalışan izometrik piksel sanatı araba motoru ve örnek sahnesi. Kütüphane ve görsel dosyası yok, her şey kodla üretilir. `index.html` dosyasını açmak yeter (WebGL2 gerekir).

| Dosya | İşi |
| --- | --- |
| `motor/mesh.js` | Geometri, ezilebilir gövde ızgaraları |
| `motor/grafik.js` | G-tampon, ışıklar, yükseklik haritasında gölge, kontur, piksel büyütme |
| `motor/fizik.js` | Katı cisim, çarpışma, süspansiyon, lastik, ezilme |
| `motor/araclar.js` | Araç kataloğu (`KATALOG`) |
| `sahne.js` | Kasaba: evler, ağaçlar, zemin, sokak eşyası (`ESYA`) |
| `oyun.js` | Trafik, kaza yönetmeni, parçacıklar, ışık kurulumları (`ORTAM`), ses |

Tuşlar: WASD/oklar sürüş, boşluk el freni, K korna, C kamyon, R baştan, tekerlek yakınlık.

Görsel yaklaşım FireOwl Games'in (Instagram: fireowlgames) paylaştığı videolardan esinlendi. Kod, modeller ve kasaba özgündür, o oyundan dosya içermez.
