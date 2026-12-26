# İzometrik piksel motoru, atölye ve sahneler

Kütüphanesiz WebGL2. Dosyayı tarayıcıda açmak yeterli, kurulum yok. Sesin tam hali için klasörde `python3 -m http.server` çalıştırıp `localhost:8000` aç.

| Dosya | İş |
|---|---|
| `atolye.html` | Motor atölyesi: nesne, ağaç, çalı, sürü, çarpışma, lamba, araç ışığı ve yapı masaları |
| `index.html` | Karlı kavşak: kaza, yangın, gece ışığı |
| `bozkir.html` | Bozkır yamacı: sürü, çoban, rüzgâr, seyrek trafik |
| `sahneler.html` | On yedi yer, on yedi hikâye. Yol hikâyeleri: karlı geçit, göl dönemeci, eski köy, rampa, peri bacaları, patlayan tanker, çeşme başı, kasaba çarşısı, uzun yol (bitmez, arabanın içinden de izlenir). Yürünen yerlerin ilki dinlenme tesisi (gece dört, yaya oynanır: perona yanaşan otobüs, cam yıkayanlar, tepsili çaycı, tuvalet sırası). Yürünen yerler: dinlenme tesisi, taşra garı, kışın sahil, araba vapuru, hastane acili, sanayi sitesi, benzinlik ve kantar, otogar |
| `yonetmen.html` | Yönetmen masası: içerik filmleri için sahne, kadraj, günün saati, mevsim, hava, ışık, yazı. Planı kaydeder, videoyu çeker |
| `film/` | `film.js` film motoru, `cek.js` plandan mp4, `kapak.js` Reels kapağı, `planlar/` film planları, `icerik/` seriler ve takvim, `olay/` yalnız filmde olan olaylar. Kurallar: `.claude/skills/yonetmen/` |
| `arayuz.css`, `arayuz.js` | Dört sayfanın ortak arayüzü: üç simge, menü (M ya da Esc) ve dokunmatik pedallar |
| `motor/mesh.js` | Örgü, ezilebilir gövde, yaprak ve ot damgaları, yontulmuş kaya |
| `motor/grafik.js` | Çizim: G-tampon, gölgeli ışıklar, bulut gölgesi, kontur, piksel ölçekleme |
| `motor/fizik.js` | Katı cisim çözücü, süspansiyon, lastik sürtünmesi, ezilme bölgesi |
| `motor/araclar.js` | Araç modelleri ve yay ayarları |
| `motor/doga.js` | Meşe, sarıçam, ladin, kavak ve on çalı türü |
| `motor/nesne.js` | Kaya, levha, korkuluk, moloz, koyun, devrilen sokak lambası, beton bariyer, kendiliğinden katılaştırma |
| `motor/yapi.js` | Ev ve karlı çatı |
| `motor/arazi.js` | Yükseklik ızgarası, eğri yol, gürültü, asfalt ve fırça tonları |
| `motor/anadolu.js` | İnsan, eşek, at, çeşme, balon, peri bacası |
| `motor/mimari.js` | Konak, taş ev, toprak damlı ev, serander, avlu kapısı, cami |
| `senaryo.js`, `sahneler/*.js` | Ortak sahne iskeleti (trafik, su, kamera, insanlar) ve on yedi sahnenin tanımı |
| `motor/yaya.js` | Yürünen sahnelerin ortak iskeleti `yayaSahne(ad, {...})`: adım listeleri, pozlar, konuşma, kapı, koltuk, kamera, araç sürme |
| `motor/gar.js`, `deniz.js`, `vapur.js`, `hastane.js`, `sanayi.js`, `kantar.js`, `otogar.js` | O yerlerin yapı ve eşya kitaplıkları |
| `motor/koreo.js` | Koreografi: kalabalık salonda kimseye değmeyen yollar, önceden hesaplanan yürüyüşler |
| `motor/tesis.js` | Yol üstü tesisi: çatısı açılan lokanta, neon ve piksel yazı, tuvalet, lastikçi, tabela direği, ankesör, peron |
| `motor/akis.js` | Akan dünya: bitmeyen yol, 16 metrelik dilimler |
| `motor/cam.js` | Arabanın içinden bakış: aynı dünya, ön cam kamerası, silecek ve kabin |
| `motor/yasam.js` | İnsanların, köpeklerin ve kuşların ortak aklı: duyar, irkilir, kaçar, yardıma koşar, sohbet eder. Ayrıntı: skill içindeki `kaynak/yasam.md` |
| `motor/gunluk.js` | Günlük hayat: ihtiyaçlar, meslekler, yol bulma, kuyruk, top oyunu, yağmurdan kaçış, kediler |
| `motor/yapilar.js` | Yapı kitaplığı: dükkânlar, bölge evleri, hamam, han, saat kulesi, değirmenler, köprü, benzinlik |
| `motor/patlama.js` | Patlama, yanan gölcükler, parçalanan araç: `g.patla([x, y, z], güç)`. `oyun.js`'ten sonra yüklenir |
| `motor/ses.js`, `ses/` | Gerçek kayıtları çalan ses motoru ve CC0 kayıtlar (`ses/KAYNAKLAR.md`) |
| `atolye.js` | Deney masalarının kurulumu |
| `sahne.js`, `oyun.js` | Karlı kavşak ve ortak oyun döngüsü |
| `bozkir-sahne.js`, `bozkir.js` | Arazi, bitki örtüsü, sürü davranışı |

Çizim ve fizik kuralları: `.claude/skills/izometrik-piksel-motoru/`

Çizim dili FireOwl Games'in (@fireowlgames) paylaştığı videolardan esinlendi. Onların kodu ya da görselleri kullanılmadı.
