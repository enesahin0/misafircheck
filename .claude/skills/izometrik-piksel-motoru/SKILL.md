---
name: izometrik-piksel-motoru
description: Karanlık, sinematik, izometrik piksel sahneleri (araba, kaza, köy, orman, bozkır, sokak lambası, yangın) bu depodaki kendi WebGL2 motorumuzla kurar ya da düzeltir. Yeni sahne, araç, bina, ağaç, yol nesnesi, ışık, duman veya kaza fiziği istendiğinde; "motorumuzla yap", "aynı çizim tarzı", "yeni sahne kur", "piksel oyun" dendiğinde kullan.
---

# İzometrik piksel motoru

Motor `karli-kavsak/` klasöründe. Tarz, bir geliştiricinin herkese açık deney videoları piksel piksel ölçülerek çıkarıldı. Çizim, model ve kod bizim; başkasının karesi, dokusu ya da kodu depoya girmez.

## Önce bunlar: bozulursa tarz gider

1. **Ölçek sabittir: 1 metre = 8,57 piksel** (`PPM = 60 / 7`, ilk ölçünün alanca 3 katı; kullanıcı 2, 3 ve 4 kat arasından bunu seçti). Araba hep yaklaşık 36x15 piksel. Yakınlaşınca detay artmaz, aynı pikseller büyür. `PPM` değiştirilmez, `zoom` yalnız büyütme katıdır. Piksel cinsinden yazılan her sayı `KAT` (8,57 / 5) ile çarpılır; metre cinsinden yazılana dokunulmaz. Aşağıdaki kaynaklarda "piksel" diye geçen eski ölçüler 5 px/m içindir, 1,7 ile çarp. Küçük iç mekânda sahneye `yogun: 2` yazılır (17,14 piksel/m); film karesi her zaman 240 piksel genişliktedir. O sahnelerde insan ve yumuşak eşya kutu değil `m.yumru`, `m.halka`, `m.sac` ile kurulur.
2. **Kamera:** ortografik, 30 derece yukarıdan. Zemin derinliği x0,5, yükseklik x0,866. **Açı tektir ve değişmez:** oyunda da içerikte de hep bu izometrik bakış, yön -45 derece. Göz hizası, kabin bakışı, başka yön önerilmez; kullanıcı bunu açıkça istemedi. Çeşitlilik yakınlıktan, kaymadan, ışıktan, mevsimden ve havadan gelir. (Uzun yoldaki ön cam bakışı tek istisnadır, kullanıcı istedi.)
3. **Her şey 3B modeldir**, hazır resim yoktur. Piksel, düşük çözünürlüklü çizimden doğar. Tek istisna yaprak damgalarıdır.
4. **Dış çizgi 1 piksel ve gövdenin DIŞINDA.** Araçta sabit koyu (22,24,20), gece gündüz aynı. Kaya, boru, evde kendi renginin koyusu. Bitki, ince levha, direk ve hayvanda hiç yok.
5. **Üst yüzler açık, yan yüzler çok koyu.** Üst kenar pikseli yaklaşık %17 daha açık. Hacmi bu verir, doku değil.
6. **Işık kısık.** Lambanın altındaki kar bile en çok (170,150,130) civarı. Sahne patlıyorsa lambayı kıs, ortam ışığını yükselt.
7. **Az parça.** Kazada 10-20 adet 1 piksellik parça (kamyonda 40-80). Yüzlerce parça hemen sahte durur.
8. **Doku yok denecek kadar az.** Duvar düz renk, zemin 4-5 düz ton ve kısa yatay fırça vuruşu.

## İş sırası

1. İstenen sahneyi parçalarına ayır, ilgili kaynağı oku:
   - renk, lamba, far, gölge, duman, ateş: [kaynak/isik.md](kaynak/isik.md)
   - ağaç, çalı, ot, kaya, arazi: [kaynak/doga.md](kaynak/doga.md)
   - bina, çatı, pencere, yol, tabela: [kaynak/yapi-yol.md](kaynak/yapi-yol.md)
   - araç, çarpışma, kapak, süspansiyon: [kaynak/arac-fizik.md](kaynak/arac-fizik.md)
   - insan, hayvan, tepki, sohbet: [kaynak/yasam.md](kaynak/yasam.md)
   - oyuncunun **yürüdüğü** sahne, içine girilen bina, adım listesi, altyazı: [kaynak/yaya.md](kaynak/yaya.md)
   - ses, kayıt ekleme, sahnenin ortam sesi: [kaynak/ses.md](kaynak/ses.md)
   - dosyalar, sınıflar: [kaynak/motor.md](kaynak/motor.md)
   - **yeni yer kurmak**, dağ, göl, köy, rampa, balon: [kaynak/senaryo.md](kaynak/senaryo.md)
2. Yeni nesneyi **önce atölyede** (`atolye.html`) yalın dama zeminde kur. Sahneye ancak orada okunur hale gelince koy.
3. Ekran görüntüsü al, varsa örnek kareyle yan yana koy. **Önce gözle, sonra sayıyla** bak: `betik/goruntu.js`, `betik/yanyana.py`.
4. Farkları yaz, en büyük üçünü düzelt, tekrar bak. En az iki tur.
5. Testler: `node --check`, 2-4 dakikalık sakin çalışma (kaza 0 olmalı), her düğme, 390 piksel genişlik.

## Teslimden önce bak

- [ ] Araba 36 piksel civarı mı, tekerlekler dış çizgiyle birleşen koyu çıkıntı mı?
- [ ] Gölgeler tek yöne mi, morumsu gri mi, nesnenin dibine değiyor mu?
- [ ] Yanan lamba kendi havuzunu gölgeliyor mu? (Gölgelememeli.)
- [ ] Işık havuzları üst üste binince beyaza ya da sarıya patlıyor mu? (Patlamamalı.)
- [ ] Ot konfeti gibi mi? Kontrastı düşür.
- [ ] Uzaktan bakınca her canlı ve nesne ne olduğunu belli ediyor mu?
- [ ] Referans kareler depoya girmedi, değil mi?
