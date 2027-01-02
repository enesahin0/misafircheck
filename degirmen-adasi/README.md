# Değirmen Adası

Tarayıcıda çalışan, döndürülebilir izometrik 3D piksel diorama. Derleme adımı yok: `index.html` dosyasını aç (three.js CDN'den gelir).

Oyunun bütün sistemi, olayları ve mekanikleri: [OYUN-SISTEMI.md](OYUN-SISTEMI.md)

| Dosya | İş |
|---|---|
| `js/boya.js` | Boya takımı: her malzemenin fırça rengi |
| `js/mevsim.js` | On iki ay, on beş çeşit hava: sıcaklık, biriken ve eriyen kar, buz, yaprak, çiçek, sis, şimşek |
| `js/render.js` | Piksel hattı: düşük çözünürlük, kontur, ton bantları, su malzemesi |
| `js/imar.js`, `js/insa.js`, `js/agac.js` | Yaşayan köy: evler ve ağaçlar yapılır, eskir, yanar, yıkılır, büyür, kesilir; her evin içi |
| `js/land.js` | Arazi ve sığ su simülasyonu |
| `js/physics.js` | İp, kumaş, katı cisim çözücüsü |
| `js/flora.js` | Ot yay alanı, eklemli ağaç |
| `js/house.js`, `js/dyn.js` | Ev, eşyalar, fiziksel nesneler |
| `js/konusma.js` | Kim kiminle ne zaman konuşur, ne öğrenir; sıradaki iş; alttaki söz şeridi ve defter |
| `js/eylem.js` | Sahne hareketleri: söylenen şeyin dünyada yapılması, elden ele geçen eşya, toplanıp asılan çamaşır |
| `metin/` | 281 konuşma, 81 gündelik iş (yazım biçimi: `metin/OKU.md`), denetim: `node dene.js` |
| `js/people.js` | Halk, günlük program, olta |
| `js/barinak.js` | Kümes, ördek evi, ahır, ağıl, ağaç ev, sincap kovuğu; kapı yolları |
| `js/hayvan.js` | Bütün hayvanlar: huyları, yuvaları, gecesi, kışı; süt sağma ve ağaç eve çıkma |
| `js/main.js` | Döngü, girdi, arayüz |
