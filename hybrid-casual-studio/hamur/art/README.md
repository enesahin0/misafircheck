# Son Hamur çizimleri

- `bake.py`: kalıplar, çiğ / pişmiş / süslü kurabiyeler, çikolatalılar, damla (`cut_heart`, `raw_heart`, `plain_heart`, `done_heart`, `choc_heart`, `chip_x`).
- Kakaolu ve ebruli kurabiyeler aynı komutun başına `c` ya da `m` konarak çizilir (`cdone_heart`, `mraw_star`).
- `people.py`: mahalleli; adın sonundaki `+` gülen yüz (`nermin`, `nermin+`).
- `ui.py`: tente (`awn`), tezgâh önü (`base`), panel, tabela, levha, tuşlar ve yeni simgeler. Aşçı: `people.py chef chef+`.
- `kitchen.py`: tezgâh, tepsi, merdane, kap, fırın, ekmekler, logo, tuşlar, vitrin.
- `pack.py <klasör>`: bulunduğu klasördeki PNG'leri oyunun küçük WebP dosyalarına çevirir.

Blender 5 Python modülü, `shapely`, `scipy`, `pillow` ve `fonttools` gerekir. PNG'ler çalıştırılan klasöre yazılır, depoya konmaz.

Yazı tipleri: Grandstander (`grand.ttf`, Türkçe harfler birleştirilmiş 900 kalınlık) ve Patrick Hand. İkisi de SIL Open Font License 1.1 ile dağıtılır; Grandstander lisansı `OFL-Grandstander.txt`, Patrick Hand lisansı `OFL-PatrickHand.txt`.
