# Ses

**Kural: hiçbir ses kodla üretilmez.** Osilatör, gürültü, üretilmiş ton yok. Her ses gerçek kayıttır: `karli-kavsak/ses/*.mp3`, kaynak ve izin listesi `ses/KAYNAKLAR.md`. Yalnız CC0 kayıt alınır.

## Yeni kayıt ekleme

1. `betik/ses-hazirla.py` içindeki sözlüğe ekle: döngüler `D`, tek sesler `T`. Betik indirir, keser, düzeyler (döngü ortalama -20 dB, tek ses tepe -1,5 dB) ve kaynak listesini yazar. ffmpeg ister.
   `python3 betik/ses-hazirla.py <geçici klasör> karli-kavsak/ses [adlar]`
2. Adı `motor/ses.js` başındaki `SESLER` listesine ekle. Döngüler listenin başındaki 17 addır, sayıyı güncelle.
3. Kaydın gerçekten o şey gibi duyulduğunu bir ses sınıflandırıcıyla ya da kulakla doğrula.

## Kullanım (`S = g.sound`)

| Çağrı | İş |
|---|---|
| `S.cal(ad ya da liste, {x, v, hiz, gec, sure})` | Tek ses. `x` dünya konumu; yoksa ekran ortası |
| `S.don(anahtar, ad, v, {x, hiz})` | Döngü. Her karede yeniden istenir, istenmeyen kendiliğinden söner |
| `S.ort(ad, v)` | Ortam sesi: rüzgâr, gece, kuş |
| `S.nokta(ad, v, x)` | Yeri olan döngü: çeşme, kalabalık, siren |
| `S.ara(ad ya da liste, saniye, x, v)` | Arada bir: horoz, karga, koyun |

Sahne kendi ortamını `sesler(g, S)` içinde kurar. Yol asfaltsa sahneye `sertYol: 1` yaz: lastik ancak orada öter, toprakta hışırdar.

## Motorun kendiliğinden yaptıkları

- En yakın beş aracın motoru: benzinli, dizel, kamyon; boyası dökük (`yas` 2-3) olanda patlak egzoz. Devir hız ve vitesten gelir.
- Yol hışırtısı, fren, korna, marş (eski araçta zor marş), kapı, ateş, patlama, suya düşme, köpek, insan şaşkınlığı.
- Darbe katmanları (`carp`): hafifte tıkırtı, 2,4 üstünde sac, 4 üstünde cam.
- Dinleyici kameradır: uzak ses kısılır ve boğuklaşır, soldaki soldan gelir.

- Çarşı sesleri: yağmur, gök gürültüsü, su çarkı, çocuk oyunu, tavla zarı, çay kaşığı, top, kepenk, süpürge, örs, saat kulesi, kedi, ördek, bisiklet zili.
- Döngüler `SESLER` listesinin **ilk 23**'sidir; yeni döngü eklenince `DONGU` sayısı da artar.

## Bilinen sınırlar

- Ses ancak tıklamayla başlar: `g.sesAc(true)`.
- Sayfa `file://` ile açılırsa kayıtlar düz ses öğesiyle çalınır: motor devri ve sağ-sol ayrımı kabalaşır. Tam hali için `python3 -m http.server`.

## Sahne müziği

Her yürünen yerde müziğin bir kaynağı vardır (radyo, hoparlör, kasetçi): `muzik: (g, D) => ({x: [x, y], v, ic})`. Yaklaştıkça açılır, uzakta boğuklaşır. Kayıt `ses/muzik/<sahne>.mp3` olarak durur ve adı `motor/ses.js` içindeki `MUZIK` kümesine yazılınca çalar; küme boşsa hiçbir dosya istenmez. Telifli kayıt depoya girmez.
