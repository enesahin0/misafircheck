# Yapı, yol, nesne

## Bina (`ev()` ve `cati()`, `motor/yapi.js`)

- Pencere camı **2x4 piksel**. Söve yalnız **solda ve altta**, 1 piksel, açık. Yanan camda sağ söve de yok.
- Cam: sönük (58,64,76), yanan düz amber (240,192,112). Yanan oranı %35-50.
- Dipte 2 piksel koyu subasman, saçak altında koyu şerit.
- Ahşap hatıl **tam 1 piksel**, neredeyse siyah. Yatayları 2:1 merdiven yapar.
- Duvar düz renk. Tuğla dokusu bile ±%8'i geçmez. Renk değişimi lambadan gelsin.
- Çatı 2 piksellik hücrelerden: kar saçakta **yırtık** biter, altından 2-3 piksel koyu kiremit görünür, içeride tek tük koyu piksel kalır. Mahya kesikli çizgidir.
- Baca: karlı başlık, üstünde siyah anten.
- Vitrin: büyük açık sarı bloklar, çizgili tente, yere düşen kısa ışık.
- Evin dış çizgisi sert siyah olmaz (kimlik 8-127).

```js
const s = ev(m, x, y, 11, 6, { seed: 3, hatil: 1, kar: .9, isik: .5, id: 20 });
scene.chimneys.push(...s.baca);
```

## Yol

- Asfalt yol boyunca uzayan 1 piksellik çizikler, birkaç yuvarlak koyu leke, seyrek açık benek.
- Kenar çizgisi 1 piksel, kırık beyaz. Orta çizgi kesik.
- Karda: teker izi koyu, izlerin arası kirli gri, kenarda alçak yığın.

## Yol nesnesi (`NESNE`, `motor/nesne.js`)

En ince parça **.2 m** (1 piksel); daha incesi kaybolur ve titrer. İnce nesnede çizgi yok (kimlik 0-7), hacimlide yumuşak çizgi (8-127), araçta siyah (128+).

- Levha önü renkli, arkası gri. Üçgen kırmızı, içi tek iki beyaz piksel.
- Korkuluk: üst sıra beyaz, altı koyu.
- Ölçü sınaması: nesneyi atölyede tam tur döndür. Her açıdan okunuyorsa tamam.
