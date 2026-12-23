# Make-Up Star (deneme sürümü)

Telefonda ve masaüstünde tarayıcıda çalışan, fotoğraf gerçekliğinde makyaj oyunu denemesi. Her kadının başı gerçek bir 3D yüzeydir: ön ve iki yan portre bu yüzeye yansıtılır, baş çevrilebilir ve ışık yüzeyin eğimine göre hesaplanır. Göz küresi (derindeki iris, ıslak kornea), kirpikler, kaş telleri, uçuşan saçlar ve küpeler ayrı geometridir. Pigment, cildin kendi ışığına göre karıştığı için gözenekler ve dudak çizgileri korunur.

## Çalıştırma

    cd web && python3 -m http.server 8000

## Yapı

- `web/index.html`: arayüz
- `web/js/engine.js`: WebGL 2 boyama katmanları, geri alma
- `web/js/face.js`: son görüntü (göz küresi, göz kapağı hareketi, pigment, ışık)
- `web/js/lash.js`, `hair.js`, `jewels.js`: kirpik ve kaş telleri, uçuşan saçlar, sallanan küpeler
- `web/js/tools.js`: fırçalar, esneme, pudra tozu
- `web/js/main.js`: kamera, dokunma, arayüz akışı
- `web/js/products.js`: kadınlar, ürünler, renkler, ışıklar (yeni renk eklemek için burası)
- `web/data/`: portreler, maskeler, 3D baş (`head.json`), ürün görselleri
- `tools/prep.py`: portreden maske, derinlik ve göz kapağı verisi çıkarır
- `tools/head/`: portreden 3D baş. Sıra: `geo.py` (derinlik), `fit.py` (yüz noktaları), `side.py` (±42° görünüm ve boyanacak yerler), yan görünümlerin üretilmesi, tekrar `geo.py`, `fuse.py` (tek kapalı yüzey, dış hattı fotoğrafla aynı), `back.py` (başın arkası, profilden boyanacak yerler), `skin.py` (cilt yakın çekimleri), en son `tools/prep.py`
- `tools/cut.py`: ürün fotoğraflarını beyaz fondan ayırır

## Kaynaklar

- Portreler ve ürün görselleri Z-Image-Turbo (Apache-2.0) ile üretildi. Kadınlar gerçek kişiler değildir.
- Yüz noktaları: MediaPipe Face Landmarker (Apache-2.0). Derinlik: Depth Anything 3 Mono Large (Apache-2.0).
- Yazı tipi: Jost (SIL OFL).
