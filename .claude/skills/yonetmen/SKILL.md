---
name: yonetmen
description: Bu depodaki izometrik piksel oyunumuzun sahnelerinden Instagram için sinematik video üretir. Reels, içerik, bölüm, tanıtım videosu, film planı, çekim, kadraj, mevsim, hava, gece gündüz ya da ışık istendiğinde; "içerik üret", "video çıkar", "yeni bölüm", "takvime ekle" dendiğinde kullan. Oyunun kendisini geliştirmek için değildir.
---

# Yönetmen

Oyunun kendi motoruyla içerik filmi çekeriz. Hazır bir ana video yoktur: her yer 0. saniyeden başlayan canlı bir akıştır, çekim bu akıştan bir parça alır (`an` nereden, `sure` ne kadar). Film bir plandır (JSON). Aynı plan her makinede aynı videoyu verir. Oyunun kodu başka sohbette gelişir: burada yalnız `karli-kavsak/film/` altına yaz. Motorda ya da sahnede bir eksik görürsen düzeltme, kullanıcıya söyle.

## Değişmeyen kurallar

0. **Her film aynı ayarda:** `k: [4.5]`, dikey karede 240 piksel genişlik. Küçük mekân yakından çekilmez, sahnesine `yogun: 2` yazılır. `cek.js` başka `k` görürse çekmez; `--serbest` yalnız kullanıcı açıkça yakın çekim isterse. Stilin tamamı depo kökündeki `CLAUDE.md` içinde.
1. **Açı tek:** hep aynı izometrik bakış. Göz hizası, kabin, başka yön yok, önerme de. Film baştan sona **tek geniş plan** çekilir: kesme ve yakınlaşma yalnız kullanıcı isterse.
2. **Zenginlik havadan ve ışıktan gelir:** mevsim, hava durumu, günün saati, lambalar. Her filmde bunlardan en az biri hikâyenin parçası olsun.
3. **Loş kal.** Karanlıkta bir iki sıcak ışık, gerisi gölge. Her yeri aydınlatma.
4. **Kamera sakin.** Kesmeli film istenirse çekim 3 ile 7 saniye. Bir çekimde ya kamera ya ışık değişsin, ikisi birden hızlı değişmesin.
5. İnce ayrıntı ara: çay tepsisi, buğulu cam, köpek, geç yanan pencere.
6. Gerçek kişi, marka, plaka, yaralı insan yok. Telifli müzik depoya girmez; şarkıyı kullanıcı verir, `--muzik` ile eklenir.
7. Yazı kısa ve gündelik Türkçe olur: "Saat dört." Büyük laf, ünlem, etiket yığını yok.

## İş sırası

1. `film/icerik/seriler.md` ve `film/icerik/takvim.md` oku. Yeni bölüm hangi seriye giriyor, son bölümde hangi yer ve hava kullanıldı? Üst üste aynı yeri ve aynı havayı verme.
2. Planı yaz: `film/planlar/<ad>.json`. Adını `film/planlar/liste.json` içine ekle, masada "Hazır filmler" altında görünür.
3. Önce kare bak: `node film/cek.js film/planlar/<ad>.json --bak --cikti /tmp/x.png`. Bir dakikadan kısa sürer. Kareyi gerçekten aç ve bak.
4. Düzelt, tekrar bak. En az iki tur. Bakılacaklar aşağıda.
5. Kullanıcıya önce bu kare tablosunu gönder. Beğenirse videoyu çek: `node film/cek.js film/planlar/<ad>.json --cikti <ad>.mp4`. Bir saniyelik video dört çekirdekte yaklaşık 15 saniye sürer, arkada çalıştır.
   Yalnız ses değişecekse görüntüyü yeniden çekme: `--yalnizses eski.mp4` 20 saniyede sesi baştan kurar. `--muzikses .5` müzik, `--ortamses 1` ortam; `--dokum` hangi sesin ne zaman çaldığını yazar. Karışım kendiliğinden -14 LUFS olur.
6. **Teslim her zaman üç parçadır: video, kapak, açıklama.** Kullanıcı ayrıca istemez, video bitince üçü birlikte gider (aşağıda).
7. Takvimde satırı güncelle. Paylaşımı kullanıcı yapar.

## Teslim: video + kapak + açıklama

**Kapak:** `node film/kapak.js film.mp4@72 "mustafa/keserli/geceler" kapak.png`. Düzen sabittir, değiştirme: solda logo, sağda üç satır ince yazı, altta karartı.
- Kare filmin en okunur anından: konu aydınlıkta ve yüzü bize dönük, tabela tam yazılı. Logo ve yazı y 1316 ile 1600 arasında, konu bunun üstünde kalmalı.
- Cümle üç satır, satır başına bir iki kelime, hepsi küçük harf, noktasız. Kullanıcı cümle verdiyse aynen o. Vermediyse sen yaz ve değiştirilebileceğini söyle. Örnekler: "dinlenme / tesisi / soğuğu", "bir zamanlar / anadoluda / dersin".

**Açıklama:** kopyalanacak kod bloğu içinde. En çok iki kısa satır, küçük harf, sade ve karanlık; kapak cümlesini tekrar etmez, videoyu anlatmaz, his bırakır. Altına `📍 yer`, sonra en çok dört etiket (`#pixelart #anatoliapix` ve konuya ait bir iki tane). Bir öneri, altına bir iki seçenek. Emoji ve ünlem yığını yok. Kullanıcı uzun ve süslü olanı beğenmedi.
- Örnek: "son şarkı derdi, / kimse kalkmazdı."
- Videoda telifli şarkı varsa Instagram'ın sesi kısabileceğini tek cümleyle hatırlat.

## Bakılacaklar

- [ ] Konu ortadaki üçte ikide mi? Reels üstten yüzde 13, alttan yüzde 20 yeri kapatır.
- [ ] İlk saniyede bir şey oluyor mu? İlk çekimde karanlıktan açılma en çok 0,7 saniye.
- [ ] Yazı parlak tabelanın üstüne gelmiyor mu? Gelirse `yer` ya da `bak` değiştir.
- [ ] Çok karanlık mı? Telefonda sokakta izlenecek. `gok` değerini 0,05 artır ya da `poz` 1,1 yap.
- [ ] Çekim doğru anı mı alıyor? Her yerin akışı `film/anlar/<sahne>.jpg` içinde, soldan sağa 10 saniyede bir kare (0 ile 170). Önce oradan bak, `an` değerini seç.
- [ ] İnsanlar yürüyor mu, yoksa o saniyede sahne boş mu? `an` değerini kaydır.

## Plan

```json
{ "ad": "Tipide mola", "boy": "9:16", "altyazi": true, "cekimler": [
  { "sahne": "tesis", "an": 6, "sure": 5, "k": [4.5], "bak": [1, -9],
    "isik": { "mevsimAd": "karakis", "hava": "tipi", "saat": 5.5 },
    "yazi": [{ "m": "Yol kapanmış.", "t": 1.2, "s": 3, "yer": "ust", "boy": "orta" }], "gir": "karart" } ] }
```

| Alan | Anlamı |
|---|---|
| `boy` | `9:16`, `4:5`, `1:1`, `16:9`, `21:9` |
| `sahne`, `vakit` | `sahneler/*.js` içindeki ad ve sahnenin kendi hâli (boşsa varsayılan) |
| `an` | Sahnenin kaçıncı saniyesinden başlasın. Önceki çekimin `an + sure` değeri verilirse olay kesintisiz sürer |
| `sure`, `hiz` | Saniye (en çok 180); hız 0.25, 0.5, 1, 2, 4 |
| `k` | Bir pikselin ekrandaki boyu. Hep `[4.5]` |
| `bak`, `bak2` | Kameranın baktığı yer (dünya x, y); `bak2` varsa oraya süzülür |
| `takip` | `{ "tur": "kisi" ya da "arac", "no": n }`. Numarayı masada dokunarak bul |
| `el`, `eg` | Elde kamera titremesi (0 ile 1); `duz` sabit hızda kayar |
| `gir`, `cik` | `karart` |
| `yazi` | `m` metin, `t` başlangıç, `s` süre, `yer` ust/orta/alt, `boy` kucuk/orta/buyuk |
| `isik`, `isik2` | Işık. `isik2` varsa çekim boyunca birinden ötekine kayar |
| `olay` | `mola`: tesise ikinci otobüs, koşan köpek, tuvalet molası veren araba |

## Işık, mevsim, hava

Üç katman üst üste biner, sonra tek tek ayar yazılabilir:

1. **Saat** `saat`: 0 ile 24. Güneş mevsime göre doğar ve batar (kışın 8.00 ile 17.24, yazın 5.24 ile 20.36), gölge döner, lambalar kendiliğinden yanar. `isik.saat` 5, `isik2.saat` 22 bütün bir günü geçirir.
2. **Mevsim** `mevsimAd`: taze, cicek, yaz, kurak, guz, dokum, ilkkar, kis, karakis, erime.
3. **Hava** `hava`: acik, bulutlu, kapali, pus, sisli, yersis, cise, saganak, firtina, sonrasi, ayaz, serpin, lapa, tipi, toz, sicak, ruzgarli.

Hazır ışık `recete` saatin yerine geçer: asil, safak, sabah, ogle, altin, kizil, mavi, gece, ay, tek, kapali, sisli, floresan, bozkir, firtina, siluet.

Tek tek: `gunYon` (0 sağdan, 90 arkadan, 180 soldan), `gunYuk` 4 ile 88, `gun`, `gunSicak` -1 ile 1, `gok`, `gokSicak`, `lamba`, `los` 0 ile 1, `sis`, `yerSis`, `kap` (kapalı gök), `toz`, `bulut`, `simsek`, `kar`, `iri`, `ortu`, `yagmur`, `islak`, `ruzgar`, `yaprak`, `poz`, `kon`, `doy`, `ton`, `vig`, `siyah`, `golge` (yok, mavi, petrol, yesil, mor, kahve).

Sahneye ışık koymak: `isiklar: [{ "x": 3, "y": -12, "z": 2.4, "r": 9, "guc": 1, "renk": "ampul" }]`. Renkler: ampul, mum, floresan, beyaz, ay, neon, kirmizi, yesil, ates, siren, tv.

İyi çalışanlar: güneş arkadan ve alçakta (`gunYon` 60 ile 120, `gunYuk` 10 ile 20). Yağmur sonrası gece neon. Kar yağarken tek sokak lambası. Kapalı havada tek sıcak pencere.

## Masa

`yonetmen.html` aynı planı elle kurdurur: kullanıcı orada ışığı ayarlar, Film sekmesinden kopyalayıp sohbete yapıştırır. Yapıştırılan planı olduğu gibi al, üstüne çalış.

Şarkı eski radyodan gelsin istenirse `cek.js` satırına `--radyo` ekle (dar bant, tek kanal, hafif cızırtı). Tesisin sonbahar hâli `"vakit": "guz"`, örnek plan `tesis-guz.json`.
