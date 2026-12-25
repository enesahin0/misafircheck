# Dosya biçimi

Paket dosyası düz metindir (UTF-8). JSON yazma, kart bilgilerini tekrar etme, başlık ya da açıklama ekleme. Her parça `@KİMLİK` ile başlar.

## Diyalog (HD, AD)

```
@HD-00000
A: Söz.
B: Söz.
* A tabağı {B'ye} doğru iter.
A: Söz.
~ ilişki B>A +1: hatırı sorulunca yumuşadı
~ hatırlar B: çorbanın parasını onun ödediğini
```

- Konuşan yalnız karttaki harflerdir (A, B, C, D). Herkes en az bir kez konuşur ya da `*` satırında adıyla geçer.
- `*` satırı bir hareket ya da sessizliktir. Geniş zamanla, tek cümle. Konuşma başına en çok üç tane.
- Bir söz en çok 90 kelime. Daha uzunsa böl, araya biri girsin.
- **Uzunluklar** (yalnız sözler sayılır):

| boy | söz sayısı | toplam kelime | ayrıca |
|---|---|---|---|
| kısa | 2-6 | 18-80 | |
| orta | 4-10 | 55-170 | |
| uzun | 6-16 | 120-300 | en az bir söz 25+ kelime |
| anlatı | 5-16 | 180-420 | anlatanın sözleri toplam 110+ kelime, dinleyenler araya girer |

- Orta, uzun ve anlatıda sözlerin en çok üçte biri 3 kelime ya da daha kısa olabilir.

### Etki satırları `~`

Oyunun hafızası bunlardır. Her diyalogda 1-4 tane, biri mutlaka karttaki "etki" türünden.

| yazılış | anlamı |
|---|---|
| `~ öğrenir A: ...` | bilgi. Yanlışsa başına `(yanlış)` koy |
| `~ hatırlar A: ...` | ileride hatırlayacağı şey |
| `~ ilişki A>B +2: sebep` | A'nın B'ye bakışı, -3 ile +3 arası, 0 olmaz |
| `~ haber: ...` | yayılabilecek haber ya da söylenti, bir cümle |
| `~ niyet A: ...` | yapmaya niyetlendiği şey |
| `~ söz A: ...` | verdiği söz |
| `~ sır A: ...` | açılan ya da sezilen sır |

Etki kısa, somut ve oyunun kullanabileceği gibi olsun: "insanlara güvenmemeyi" değil, "Kırkgemili satıcıya peşin para verilmeyeceğini".

## İsimler ve ekler

**Kimseye isim uydurma.** İsimleri oyun verir. Kullanabileceklerin:

- `{A}` `{B}` `{C}` ... : konuşmadaki kişiler
- `{X}` : orada olmayan bir erkek, `{Y}` : orada olmayan bir kadın. Sen kullanınca oyun o kişiyi gerçekten yaratır, o yüzden gerçek biriymiş gibi yaz.
- `{KOY}` : konuşanın kendi köyü ya da memleketi (yalnız han)
- `{HAN}` : hanın adı. Oyuncu koyar, sen uydurma (yalnız han)

Ek gerekirse yalnız şu altı biçim: `{A'nın}` `{A'ya}` `{A'yı}` `{A'da}` `{A'dan}` `{A'yla}`. Oyun eki isme göre düzeltir. (`{X'in}` yazma, `{X'nın}` yaz.)

İnsanlar çoğu zaman isim kullanmaz: "ağa", "usta", "kızım", "hemşerim", "delikanlı" der ya da hiç seslenmez. Yeni tanışanlar birbirinin adını bilmez.

## Gündelik iş (HG, AG)

```
@HG-00000
ad: İşin kısa, kendine özgü adı
adım: yürü kuyu; çek ip; düş kova; bak kuyu; bağla ip
olur: İş bittiğinde günlüğe yazılacak 1-3 cümle, geçmiş zaman, {A} ile.
aksar: Ters giderse yazılacak 1-2 cümle.
~ niyet A: ...
```

- `adım`: 3-8 adım, noktalı virgülle ayrılır. Her adım **şu hareketlerden biriyle başlar**, ardından gerekirse nesne ya da yer gelir. Bunların görüntüsü çizilecek, başka hareket yazma:
  `yürü koş dur otur kalk eğil uzan yat uyu uyan bak dinle konuş fısılda bağır gül ağla sarıl it vur düş kaç saklan bekle ver al tut bırak taşı koy aç kapat çek yak söndür dök doldur iç ye pişir karıştır kes doğra kaz ek sula topla biç süpür sil yıka as dik onar çak yont say yaz oku çal söyle danset tımarla bağla çöz bin in ara bul göster titre öksür`
- `balon: ...` isteğe bağlı: iş sırasında kendi kendine ya da yanındakine söylediği söz.
- Kart "ikinci kişi" derse işe `{B}` katılır, adımda `B: tut merdiven` diye yazılır.
- `ad` işin adını tekrar etmez, o günkü halini söyler: "Kuyudan su çekmek" değil, "Kopan ipi çorapla bağlamak".
- `~` satırı en çok iki tane, zorunlu değil. Gündelik iş gündelik kalabilir.

## Olay (HO, AO)

```
@HO-00000
ad: Olayın adı
adım: A: aç kapı; B: düş eşik; A: tut B; C: kalk masa
olur: Olayın kendisi, 3-6 cümle, geçmiş zaman.
yol 1: Olabilecek bir devam, 1-3 cümle.
yol 2: Bambaşka bir devam.
~ ...
```

- Kartta olmayan ama olayın gerektirdiği biri (mahkûm, yargıç, kayıp anne) `{X}` ya da `{Y}` olur, adımda `X: gir` değil listedeki bir hareketle `X: yürü kapı` diye geçer. A, B, C olayı yaşayan ve görenlerdir. Kart uygunsa olayın gereken kişisi doğrudan onlardan biri olsun.
- `yol` 2 ya da 3 tane. Hangisinin olacağını oyun seçer. Biri iyi biri kötü diye bölme, ikisi de hayat gibi olsun.
- Kart "oyuncuya sorulur" derse dört satır daha:
  `soru:` hancının (adada: evdekilerin) oyuncuya sorusu, konuşma diliyle, bir cümle.
  `evet:` ne olur. `hayır:` ne olur. `kendi:` cevap gelmezse kendi kararı ve sebebi.
- Her olayda en az bir `~` etki satırı.

## Haber (HB)

Beş haber bir zincirdir: aynı olay, beş zaman. Beşini birlikte düşün, birbirini tutsun.

```
@HB-00000
ad: Haberin adı
gerçek: O aşamada gerçekten olan, 1-2 cümle. Oyuncuya söylenmez.
ilk: Hana ilk getiren kişinin ağzından, 2-5 cümle, konuşma diliyle.
sonra: Aynı haber üç ağız sonra. Değişmiş, büyümüş ya da kırpılmış. 1-4 cümle.
getirir: Bu yüzden hana kim gelebilir ya da ne değişir, 1 cümle.
~ haber: tek cümlelik özet
```

- Anlatan yalnız bilebileceğini bilir. Kapıcı kralın düşüncesini bilemez, ama bilirmiş gibi konuşabilir.
- `gerçek` satırı karttaki "gerçeği" ile tutarlı olsun. "cidden öyle" ise açıklama uydurma, yalnız olanı yaz.
