# Yürütme komutu

Amaç: 53.000 parçanın tamamı yazılmış, denetleyiciden geçmiş ve `TESLIM.zip` olarak paketlenmiş olsun. Kullanıcı başında olmayabilir. Soru sorma, bitene kadar sürdür.

## 1. Hazırlık (bir kez)

1. `node --version` çalıştır. Yoksa ya da 18'den eskiyse kullanıcıya Node.js LTS kurması gerektiğini söyle ve dur. Tek duracağın yer burası.
2. `plan/ozet.json` yoksa `node araclar/planla.js` çalıştır. Son satır `Paket: 2033 Parça: 53000` olmalı. Varsa yeniden çalıştırma.
3. `belgeler/1-YAZIM.md`, `belgeler/2-BICIM.md`, `belgeler/ORNEKLER.txt` dosyalarını oku. Neyin iyi olduğunu bilmeden denetleyemezsin.

## 2. İlk dalga: deneme

1. `yaz` iş akışını argümansız başlat (`/yaz`, dosyası `.claude/workflows/yaz.js`). İlk dalga kendiliğinden küçüktür: 9 paket, her türden.
2. Bitince `node araclar/ornek.js 30` çalıştır ve otuzunu da **kendin** oku. Şunu sor: Bir insan bunu telefonda gülerek, merak ederek okur mu? Yoksa hepsi aynı kalemden mi çıkmış?
3. Gördüğün sorunları `cikti/DERS.md` dosyasına somut olarak ekle. Ciddi bir sorun varsa (hepsi kesik cümle, hepsi ders veriyor, küfür yumuşatılmış, herkes aynı konuşuyor) o paketleri `node araclar/sil.js HD-0001 HG-0001 ...` ile kenara al, dersi yaz, bir dalga daha dene. En çok üç kez.
4. Otuz örneği `cikti/DENEME.txt` dosyasına kaydet ve kullanıcıya tek cümleyle haber ver. Cevap bekleme, sürdür.

## 3. Asıl iş: dalga dalga

`bitti: true` gelene kadar tekrarla:

1. `/yaz` iş akışını başlat (varsayılan 60 paket). Sorunsuz gidiyorsa `/yaz 120` olabilir.
2. Bitince dönen özeti oku. `temiz` toplamdan azsa sorun değil, sonraki dalga onları kendisi onarır.
3. Her beş dalgada bir `node araclar/ornek.js 15` ile kendin de oku. Kalite düştüyse `cikti/DERS.md` dosyasına yaz.
4. Kullanıcıya her dalgada tek satır: "Dalga 7 bitti, 412 paket tamam, 1621 kaldı."

Sıra kendiliğindendir: önce hanın tamamı, sonra adanın tamamı. İki evren birbirine karışmaz.

## 4. Kesilirse

Kullanım sınırı, kapanan bilgisayar, kopan bağlantı işi bozmaz. Yazılan her paket diskte durur. Yeniden açıldığında, "devam" denince **3. adımdan** sürdür: yeni bir `/yaz` başlat. Eski çalıştırmayı kurtarmaya uğraşma. Yarım kalmış paketleri `siradaki.js` kendisi bulur.

`yaz` iş akışı bir hata yüzünden başlamıyorsa `/workflow-authoring` yardımıyla betiği düzelt, adımların anlamını değiştirme. İş akışları tümden kapalıysa aynı işi alt yazıcılarla yap: `node araclar/siradaki.js 12`, sonra her sıra için bir alt yazıcıya `node araclar/gorev.js <dalga> <sıra>`, ardından bir başkasına aynısının `goz` hali.

## 5. Teslim

1. `siradaki.js` `bitti: true` dedikten sonra `node araclar/topla.js` çalıştır.
2. "TAMAMLANMADI" derse kalanlar için 3. adıma dön. Sayılar tam tutmadan bitti deme.
3. `TESLIM.zip` çıkınca kullanıcıya söyle: dosyanın tam yolu, rapordaki dört sayı, kalan tekrar uyarısı sayısı. Bu zip oyunu yapan kişiye geri gidecek.

Kullanıcı yarıda "şimdiye kadarkini ver" derse: `node araclar/topla.js --eksik`, bu `ARA-TESLIM.zip` yapar.

## Değişmeyenler

- `siradaki.js`, `denetle.js --hepsi` ve `topla.js` sona doğru bir iki dakika sürebilir. Zaman sınırını 10 dakika ver, yarıda kesme.
- Sayı için kaliteden, kalite için sayıdan vazgeçilmez.
- Denetleyiciyi, planı, belgeleri işine gelsin diye değiştirme. Denetleyici açıkça yanılıyorsa (masum bir kelimeyi yakalıyorsa) o cümleyi başka türlü yaz, geç.
- Metin üretmek için program yazma.
- `belgeler/1-YAZIM.md` içindeki aşılmaz çizgi her şeyin üstündedir. Onun dışında sansür yok.
