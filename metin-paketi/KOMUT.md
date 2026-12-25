# Yürütme komutu

Amaç: 53.000 parçanın tamamı önce İngilizce yazılmış, sonra yedi dile uyarlanmış, denetleyiciden geçmiş ve `TESLIM.zip` olarak paketlenmiş olsun. Kullanıcı başında olmayabilir. Soru sorma, bitene kadar sürdür.

Sıra: İngilizce, Türkçe, İspanyolca, Fransızca, Almanca, Portekizce (Brezilya), İtalyanca, Japonca. Bir dil bitmeden öbürüne geçilmez, sırayı `siradaki.js` kendisi tutar.

## 1. Hazırlık (bir kez)

1. `node --version` çalıştır. Yoksa ya da 18'den eskiyse kullanıcıya Node.js LTS kurması gerektiğini söyle ve dur. Tek duracağın yer burası.
2. `plan/ozet.json` yoksa `node araclar/planla.js` çalıştır. Son satır `Paket: 2033 Parça: 53000` olmalı. Varsa yeniden çalıştırma.
3. `belgeler/1-WRITING.md`, `belgeler/2-FORMAT.md`, `belgeler/EXAMPLES.txt` dosyalarını oku. Neyin iyi olduğunu bilmeden denetleyemezsin.

## 2. İlk dalga: deneme

1. `yaz` iş akışını argümansız başlat (`/yaz`, dosyası `.claude/workflows/yaz.js`). İlk dalga kendiliğinden küçüktür: 9 paket, her türden.
2. Bitince `node araclar/ornek.js 30` çalıştır ve otuzunu da **kendin** oku. Şunu sor: Bir insan bunu telefonda gülerek, merak ederek okur mu? Yoksa hepsi aynı kalemden mi çıkmış?
3. Gördüğün sorunları `cikti/en/DERS.md` dosyasına somut olarak, İngilizce ekle. Ciddi bir sorun varsa (hepsi kesik cümle, hepsi ders veriyor, küfür yumuşatılmış, herkes aynı konuşuyor) o paketleri `node araclar/sil.js HD-0001 HG-0001 ...` ile kenara al, dersi yaz, bir dalga daha dene. En çok üç kez.
4. Otuz örneği `cikti/DENEME.txt` dosyasına kaydet. **Her birinin altına Türkçesini de yaz** (`belgeler/lang/tr.md` kurallarıyla, küfrü yumuşatmadan), çünkü kullanıcı Türkçesinden karar verecek. Kullanıcıya tek cümleyle haber ver. Cevap bekleme, sürdür.

## 3. Asıl iş: dalga dalga

`bitti: true` gelene kadar tekrarla:

1. `/yaz` iş akışını başlat (varsayılan 60 paket). Sorunsuz gidiyorsa `/yaz 120`, uyarlamada `/yaz 200` olabilir.
2. Bitince dönen özeti oku. `temiz` toplamdan azsa sorun değil, sonraki dalga onları kendisi onarır.
3. Her beş dalgada bir `node araclar/ornek.js 15` (uyarlamada `node araclar/ornek.js 15 es` gibi) ile kendin de oku. Kalite düştüyse o dilin `cikti/<dil>/DERS.md` dosyasına yaz.
4. `dilBitti: true` gelirse o dilin teslimini hazırla: `node araclar/topla.js en` (o dilin kısaltmasıyla). `TESLIM-en.zip` çıkar. Kullanıcıya haber ver ve durmadan `/yaz` ile sıradaki dile geç. "TAMAMLANMADI" derse o dil kendiliğinden yeniden açılır, `/yaz` ile sürdür.
5. Kullanıcıya her dalgada tek satır: "İspanyolca, dalga 41 bitti, 1620 paket tamam, 413 kaldı."

Her dilin ilk dalgası da küçüktür (9 paket). Onu `node araclar/ornek.js 15 <dil>` ile mutlaka kendin oku. Çeviri kokuyorsa ya da küfür yumuşamışsa `node araclar/sil.js <dil> HD-0001 ...` ile kenara al, dersi yaz, yeniden dene. En çok üç kez.

## 4. Kesilirse

Kullanım sınırı, kapanan bilgisayar, kopan bağlantı işi bozmaz. Yazılan her paket diskte durur. Yeniden açıldığında, "devam" denince **3. adımdan** sürdür: yeni bir `/yaz` başlat. Eski çalıştırmayı kurtarmaya uğraşma. Yarım kalmış paketleri `siradaki.js` kendisi bulur.

`yaz` iş akışı bir hata yüzünden başlamıyorsa betiği düzelt, adımların anlamını değiştirme. İş akışları tümden kapalıysa aynı işi alt yazıcılarla yap: `node araclar/siradaki.js 12`, sonra her sıra için bir alt yazıcıya `node araclar/gorev.js <dalga> <sıra>`, ardından bir başkasına aynısının `goz` hali.

## 5. Teslim

1. `siradaki.js` `bitti: true` dedikten sonra `node araclar/topla.js` çalıştır.
2. "TAMAMLANMADI" derse eksik görünen dil için `node araclar/topla.js <dil>` çalıştır (o dili yeniden açar), sonra 3. adıma dön. Sayılar tam tutmadan bitti deme.
3. `TESLIM.zip` çıkınca kullanıcıya söyle: dosyanın tam yolu, her dilin sayıları, kalan tekrar uyarısı sayısı. Bu zip oyunu yapan kişiye geri gidecek.

Kullanıcı yarıda "şimdiye kadarkini ver" derse: `node araclar/topla.js --eksik`, bu `ARA-TESLIM.zip` yapar.

## Değişmeyenler

- `siradaki.js`, `denetle.js --hepsi` ve `topla.js` birkaç dakika sürebilir. Zaman sınırını 10 dakika ver, yarıda kesme.
- Sayı için kaliteden, kalite için sayıdan vazgeçilmez.
- Uyarlama başladıktan sonra İngilizce paketlere dokunulmaz, bütün diller ona satır satır bağlıdır.
- Denetleyiciyi, planı, belgeleri işine gelsin diye değiştirme. Denetleyici açıkça yanılıyorsa (masum bir kelimeyi yakalıyorsa) o cümleyi başka türlü yaz, geç.
- Metin üretmek ya da çevirmek için program yazma.
- `belgeler/1-WRITING.md` içindeki aşılmaz çizgi (7. bölüm) her şeyin üstündedir. Onun dışında sansür yok.
