# Önce bunu oku

Bu klasör öbür bilgisayardaki Claude'a verilecek. İçinde ne yazacağı, nasıl yazacağı ve kendi kendini nasıl denetleyeceği var.

## Hazırlık

1. **Claude Code** kurulu ve giriş yapılmış olsun. Terminalde `claude update` ile güncelle.
2. **Node.js** kurulu olsun (nodejs.org, LTS yazan). Terminalde `node --version` bir sayı göstermeli.
3. Zip'i bir klasöre aç. İçindeki `.claude` klasörü gizli görünebilir, o da orada olmalı.
4. Pro planındaysan: Claude Code'da `/config` yaz, **Dynamic workflows** satırını aç.

## Başlatma

Terminalde bu klasöre gir ve sırayla:

```
claude --effort ultracode
```

Klasöre güvenip güvenmediğini sorarsa evet de. Sonra şunu yaz:

```
ultracode: KOMUT.md dosyasını oku ve sonuna kadar uygula
```

Bilgisayar açık kalsın, uykuya geçmesin, pencereyi kapatma.

## Durursa

Kullanım sınırına takılabilir ya da bilgisayar kapanabilir. **Yazılanlar kaybolmaz.** Sınır yenilenince aynı klasörde yine `claude --effort ultracode` aç ve yaz:

```
ultracode: devam, KOMUT.md
```

## Kontrol

İlk dalga bitince `cikti/DENEME.txt` çıkar, 30 örnek vardır. Beğenmezsen `Esc` ile durdur, neyi beğenmediğini yaz.

## Bitince

Klasörde `TESLIM.zip` oluşur. Onu buraya geri getir. Yarıda görmek istersen "şimdiye kadarkini ver" yaz, `ARA-TESLIM.zip` yapar.
