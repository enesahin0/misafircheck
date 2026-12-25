# Senaryo iskeleti

Yeni yer kurmanın en kısa yolu: `sahneler/ad.js` içinde `SAHNE.ad = {...}` yaz, `sahneler.html` listesine ekle. Düğme, vakit seçimi, trafik, su, kamera ve sürüş hazır gelir.

| Alan | İş |
|---|---|
| `yol` | `[u, v, z]` noktaları; `araziKur` eğriyi ve yol kenarı yamacını kurar |
| `yari, serit, banket, sev` | Yol yarı genişliği, şerit ortası, düz kenar, yamaç genişliği (m) |
| `ham(u,v)` | Yolsuz arazi yüksekliği. `son(z,u,v,d,s)` yol sonrası düzeltme (kar yığını, meydan, hendek) |
| `boya(u,v,x,y,d,s,g)` | Zemin rengi 0-255. `firca(besTon,u,v,g)` ve `asfaltla(d,s,g,yari)` kullan |
| `kur(S)` | Durağan her şey: `S.agac, S.cali, S.kaya, S.nesne, S.ot, S.takim`, yapılar (`motor/mimari.js`) |
| `basla(g)` / `yasa(g,dt)` / `folk(g,m,soft,L)` | Oyuncular, her adım davranış, her kare çizim |
| `vakit`, `mode` | Işık takımları. Aynı sahnedeki takımların anahtarları aynı olmalı |
| `trafik {tur,en,hiz,ara,izin}` | Yolu izleyen arabalar |
| `kamera(g)`, `agir(g)`, `sure` | Takip, ağır çekim katsayısı, başa sarma saniyesi |
| `su` | Su kotu. Yüzey, yansıma, kaldırma kuvveti, sıçrama ve halkalar kendiliğinden gelir |
| `ust(x,y)` | Arazinin üstüne basılabilir yüzey (rampa, iskele) |

u ekranda sağa, v uzağa. Köşeler: |u|+|v| 88'i geçen yer boşluktur, kamerayı ona göre sınırla.

## Denenmiş dersler

- **Dağ**: gürültüyle yükselen yamaç dağ gibi okunmaz. Tek tek doruk koy (`ZIRVE`), yarıçapı açıya göre dalgalandır; sırt ve oluk oluşur. Dik yere kaya, yatığa kar boya. Doruk ekrandan taşmasın: v/2 + 0,866z hesabını yap.
- **Kızıllık**: güneş soldan ve alçak (z .3), rengi (1.18,.52,.27); gök mavi-mor (.37,.37,.53). Kontrastı bu ikisi verir, doygunluk değil.
- **Dağ gölgesi**: `R.setArazi` ızgarasından 90 m ışın yürür. Tepe haritası arazi gölgesi tutmaz.
- **Su**: dört düz ton + yatay kırıklar, yansıma `.52`. Düzenli sinüs şerit yapar, gürültü kullan. Kıyıda 1-2 piksel köpük.
- **Batan araba**: önce yüzer (kaldırma 1,75), 5-21 saniyede ağırlaşır, burnu önce iner. Sürücü kurtulup kıyıya yüzer.
- **Rampa**: 1,9 m yükseklik, 8,5 m boy, 20 m/s -> 28 m uçuş. Daha hızlısı ekrandan çıkar.
- **Viraj**: otobüs ve kamyon 11 m'den dar virajda karşı şeride taşar ve yolu tıkar. Böyle yolda trafiği kısa araçlardan kur, ek kural yazma.
- **Tıkanma**: kendiliğinden akışta bir araç 20 saniye takılırsa sahne başa sarılır.
- **Yürüyüş yolları**: bina taşıyınca insanların noktalarını da kontrol et, duvarın içinden yürümesinler.
- **Köy**: evler aynı yöne bakar, aralığı ve boyu değişir. Her evde baca tütmesin (üçte biri yeter). Dam üstü küçük eşya damla aynı kimliği taşısın, yoksa siyah benek olur.
- **Balon**: ışığı içten ver (`emis`), gölgesini `g.kure` ile düşür. Gövde gölge haritasına girmez.
- Kaza ve hikâye her başa sarışta aynı aksın diye `reset` rastgeleliği de sıfırlar.

- Sahne sözlüğünde `su` adı göl seviyesidir. Sayaç gibi başka işe kullanma: her şey suda yüzmeye başlar.
- Olay zinciri olan sahnede durum numarası tut (`this.d`, `this.td`) ve her durumu öncekinin bitişine bağla; sabit saniyelere bağlama. Oyuncu direksiyonu alınca da zincir yürür (tankeri çarpan da patlatır).
- `yeniS`: hikâye aracı hurdaya çıkınca oyuncuya verilen arabanın yol konumu. Duran trafiğin üstüne denk gelmesin.
