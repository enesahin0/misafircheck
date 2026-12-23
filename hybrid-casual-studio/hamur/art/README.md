# Cookie Mood çizimleri

- `bake.py`: kalıplar, çiğ / pişmiş / süslü kurabiyeler, çikolatalılar, damla (`cut_heart`, `raw_heart`, `plain_heart`, `done_heart`, `choc_heart`, `chip_x`).
- Kakaolu ve ebruli kurabiyeler aynı komutun başına `c` ya da `m` konarak çizilir (`cdone_heart`, `mraw_star`).
- `people.py`: mahalleli; adın sonundaki `+` gülen yüz (`nermin`, `nermin+`).
- `ui.py`: tente (`awn`), tezgâh önü (`base`), panel, tabela, levha, tuşlar ve yeni simgeler. Aşçı: `people.py chef chef+`.
- `oven.py`: yüzlü fırın (gövde, kapak, açık kapak, göz), duvar, zilli saat, düz tuşlar (`red mint cream`). `logo.py`: `title`, `play_tr`, `play_en`, `rnd_gear`, `rnd_shop`.
- `kitchen.py`: tezgâh, tepsi, merdane, kap, ekmekler, vitrin ve beyaz gün ışığı (`light`). `Q=.4` küçük ve hızlı deneme çizer.
- `room.py`: fırının içi, tek gerçek oda. `check` gerçek ölçülere bakar: eşyalar birbirine girerse, havada kalırsa, odadan taşarsa durur. `cards` dükkân kartlarının resimlerini çizer.
- `room_bake.py <ad> ...`: odadaki eşyaları hafif 3B modele çevirir, ışığı ve gölgeyi üstlerine işler (adlar dosyanın başında; `Q=.5` hızlı taslak).
- Animasyonlar için oda dışında üç model daha var: `kutu`, `kapak` (hediye kutusu, eşyanın boyuna göre gerilir) ve `rulo` (boya rulosu).
- `room_pack.py <model klasörü> <kart klasörü> <hamur/src>`: `src/oda.bin`, `src/art/oda_*`, `os_*`, `pi_*` dosyalarını yazar.
- `pack.py <klasör>`: bulunduğu klasördeki PNG'leri oyunun küçük WebP dosyalarına çevirir.

Blender 5 Python modülü, `shapely`, `scipy`, `pillow` ve `fonttools` gerekir. PNG'ler çalıştırılan klasöre yazılır, depoya konmaz.

Yazı tipleri: Grandstander (`grand.ttf`, Türkçe harfler birleştirilmiş 900 kalınlık) ve Patrick Hand. İkisi de SIL Open Font License 1.1 ile dağıtılır; Grandstander lisansı `OFL-Grandstander.txt`, Patrick Hand lisansı `OFL-PatrickHand.txt`.
