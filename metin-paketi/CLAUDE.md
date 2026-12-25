# Metin paketi

Burası bir oyunun metin atölyesidir. İki ayrı evren için toplam 53.000 parça yazılacak:

| Evren | Diyalog | İş, olay, haber |
|---|---|---|
| Han (inn) | 30.000 | 10.000 |
| Ada (island) | 10.000 | 3.000 |

Hepsi önce **İngilizce** yazılır, sonra Türkçe, İspanyolca, Fransızca, Almanca, Portekizce, İtalyanca ve Japoncaya **uyarlanır**.

- Nasıl yürütüleceği: `KOMUT.md`. Kullanıcı "başla" ya da "devam" derse onu uygula.
- Nasıl yazılacağı: `belgeler/`. Kurallar orada, burada tekrar edilmez.
- Durum yalnız diskten okunur: `node araclar/siradaki.js`. Hafızana güvenme.
- `plan/`, `belgeler/`, `veri/` içeriği değişmez. Yazılan her şey `cikti/<dil>/` içine gider.
- Metinleri yapay zekâ yazıcılar tek tek yazar. Şablon, kelime değiştirme ya da kod ile metin üretmek ve çevirmek yasaktır, sayı tutsa bile iş bozulmuş sayılır.
- Kullanıcıyla Türkçe, kısa ve sade konuş.
