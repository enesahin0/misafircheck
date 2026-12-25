# Yaşayan dünya: insan, hayvan, tepki

`motor/yasam.js`. `oyun.js` ve `patlama.js`'ten sonra, `senaryo.js`'ten önce yüklenir. `senaryo.js` onu kendisi kurar; sahne yalnız kişi ve hayvan ekler.

## Kişi eklemek

`g.kisiEkle(u, v, {ust, alt, bas, kasket, etek, yazma, otur}, {h, ...})`. Ek alanlar:

| Alan | Etkisi |
|---|---|
| `miz` | `sakin`, `merakli`, `urkek`, `cesur`. Tepkiyi bu belirler; verilmezse rastgele |
| `rol: 1` | Sahne kendi yürütür, ortak akıl yalnız başını çevirir |
| `cocuk: 1, f: kucukF(.72)` | Çocuk |
| `ham: 1, r, hizli` | Hayvan (koyun, tavuk): kaçar, konuşmaz |
| `pz, pcok, pegil` | Dururken tutulacak poz (`yasla`, `sigara`, `bel`, `su`, `goster`), çömelme, eğilme |
| `esya` | `baston`, `tufek`, `fener`, `telefon`, `bardak` |
| `sus: 1` | Sohbete girmez |

Hazırlar: `g.yasam.kopek(u, v, {takip, alan})`, `g.yasam.kuslar(u, v, n, {c, h, R})`, `g.yasam.indir(araba, n)`.

## Tepki zinciri

`g.yasam.duy(tür, [x, y, z], güç, {b})`. Türler: `tak, fren, korna, bagir, su, kaza, patlama`. Motor bunları kendisi çağırır. Sıra: irkil, sonra mizaca göre kaç, yat, yaklaş, yardım et ya da bak, sonra işine dön. Ses uzağa geç varır, bu yüzden herkes aynı anda irkilmez.

Ezilip duran arabadan sürücü iner. Sahnede hikâye kendi indiriyorsa `b.indi = 1`; oyuncu devralınca bu sıfırlanır. Köyde evlerin kapısı açılır, içeridekiler çıkar.

## Dersler

- **Adım, gerçek yer değiştirmeden ölçülür.** Süreye bağlanırsa ayak kayar.
- **İnsan aklının rastgele sayısı ayrıdır** (`this.r`). Ortak `g.rnd` kullanılırsa hikâyenin zamanlaması kayar; göl, rampa ve tanker eskisiyle birebir aynı kalmalı.
- **Kimse görünür biçimde yaralanmaz.** Araba gelirken yana atlar, sonra kızar.
- İlk kare adım atılmadan çizilir: `p.ak` yoksa çizim çökmemeli.
- Yola çıkan insan trafiği durdurur; sakin koşuda kazaya ve yığılmaya bak.
- Karşıdan gelen varken sürücü kendi kenarına çekilir (`ai.kay`), virajda yavaşlar. Yoksa karda içe kayıp sürtünür.
- Yokuşta başlayan araba zemine paralel doğmalı, yoksa burnunu vurur (`cesme.js`, `A`).
- Park eden araç: `b.park = 1` fren lambasını söndürür.
- Kavakta `seyrek: 1` boşluklu, uzun gövdeli bozkır kavağı verir.
