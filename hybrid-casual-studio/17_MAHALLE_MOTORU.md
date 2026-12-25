# Dough Tycoon (eski adı Cookie Mood): sokak motoru, hikâye ve mevsimler (24 Aralık 2026)

Hedef oyuncu ABD ve Avrupa'dır; asıl dil İngilizcedir (`/CLAUDE.md`). Motor cihazda çalışır, internet ya da canlı yapay zekâ istemez. Bütün kartlar önceden yazılıdır.

## Bir günde ne değişti
1. **Sabah:** sırası geldiyse hikâyenin yeni sahnesi, yoksa günün kartı. Bir sabah en fazla biri gelir, bazı sabahlar hiçbiri gelmez.
2. **Kart** bir resim, bir cümle ve etkisidir: aranan kurabiye, daha çok ya da az müşteri, daha iyi ödeme, birkaç altın, kutulu sipariş.
3. **Kutulu sipariş:** süresi yoktur. Uyan ve iyi yapılmış (0,55 üstü) kurabiye kendiliğinden kutuya girer. Kutu dolunca dükkân açılır açılmaz sahibi alır, tek tek satıştan fazla öder.
4. **Tanıdıklar:** 14 komşu tekrar tekrar gelir, son aldığını hatırlar, beş adımda kendi hikâyesini anlatır, sonunda hatıra verir.
5. **Akşam:** sokağın neşesi ve (3. günden sonra) dükkân süsleri.

## Motorun kuralları (`hamur/src/life.ts`)
- Aynı kart arka arkaya gelmez, dinlenme süresi vardır, çok görülen seyrekleşir.
- Yapılamayacak şey istenmez. Kalabalık günden sonra yine kalabalık kart gelmez.
- Neşe her satılan kurabiyenin yıldızından gelir; süsler her gün birer neşe ekler. Neşe yeni sahneyi açar (20 sahne; son üçü Roma yolu, `18_BOLUM_PLANI.md`). İki sahne arasında en az iki gün vardır.
- Benzetim: yeni süreler `18_BOLUM_PLANI.md` dosyasında. Sonrasında kartlar, siparişler, mevsimler ve albüm sürer.

## Mevsimler (`hamur/src/season.ts`)
Gerçek takvime bakar, her yıl kendiliğinden gelir.

| Dönem | Tarih | Dükkânda |
|---|---|---|
| Christmas | 1–26 Aralık | çam, çelenk, dışarıda kar, Noel şapkaları, gingerbread kalıbı hediye |
| New Year | 27 Aralık – 4 Ocak | balonlar, parti şapkası |
| Valentine's Day | 9–14 Şubat | kalpler |
| Lunar New Year | tarih tablosu 2026–2036 | fenerler, çiçek dalı |
| Easter | bayramdan 12 gün önce başlar | yumurtalar, tavşan kulağı, havuç kalıbı hediye |
| Kiraz çiçeği | 20 Mart – 20 Nisan | pembe dallar, uçuşan yapraklar |
| Mother's Day | mayısın ikinci pazarı ve öncesi | çiçekler |
| Yaz şenliği | 20 Haziran – 14 Temmuz | kâğıt fenerler |
| Kurabiye partisi | 1–14 Ağustos | renkli bayraklar |
| Okula dönüş | 22 Ağustos – 12 Eylül | kart |
| Halloween | 8–31 Ekim | hayalet, yarasa, balkabağı, cadı şapkası, şeker kalıbı hediye |
| Thanksgiving | 8 Kasım – bayramın ertesi (ABD, Kanada) | sonbahar yaprakları, balkabağı; başka ülkede "hasat" |

Hepsi aynı anda menüyü (süs ve kar), dükkânı, pencerenin dışını, müşterilerin şapkasını ve sabah kartını değiştirir.

**Denemek:** Ayarlar'da "Mevsim (deneme)" düğmesi ya da adrese `?date=2027-10-31`. Düğme yayından önce kalkar.

**Yeni dönem eklemek (güncelleme ile):**
1. `season.ts` içine bir satır: tarih, süsün adı, istenirse hava, şapka, hediye kalıp.
2. `cards.ts` içine `f_<ad>` kartı (İngilizce ve Türkçe metin, simge).
3. `hamur/art/deco.py` içine süsün çizimi, `python deco.py <ad>`, sonra `pack2.py deco <klasör>`.
4. `npx vitest run tests/hamur-life.test.ts`: kart, resim ya da tarih eksikse test söyler.

## Yeni işler
- **Süs seçimi:** yıldız, kalp, damla çikolata, fıstık. Kremadan sonra düğmeyle seçilir.
- **Sandviç kurabiye:** iki eş kurabiye kesilir, arasına krema sürülür, biri ötekine kapanır; 1,7 kat değer.
- **Fırın zili:** yeşil aralık genişler. **Cam fanus:** kurabiye bir gün geç bayatlar.

## Sokağım (`hamur/src/book.ts`)
Menüdeki düğme. **Street:** sokağın uzun resmi, bölümler ilerledikçe parça parça canlanır; sahneler yeniden izlenir. **Friends:** komşular ve hatıraları. **Album:** 14 şekil × 6 hamur = 84 çeşit, her 10 yeni çeşitte 30 altın.

## Çizim
Komşular `hamur/art/folk.py`, vücut `crowd.py` (24 Aralık'ta baştan: gövde ve bacak eşit boyda, belli bel, serbest kollar), sahneler `tale2.py`, sokak `pano.py`, süsler `deco.py`, simgeler `icons.py`, paketleme `pack2.py`. Sahnelerde kimin kime değdiği `check()` ile hesaplanır.

## Yayından önce
"Her şeyi aç" ve "Mevsim" deneme düğmeleri kalkar. Almanca, Fransızca, İspanyolca, İtalyanca metin eklenir. Hedef yaş kararı gelir hesabını etkiler: oyun çocuklara yönelik sayılırsa kişiye özel reklam gösterilemez.
