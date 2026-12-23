# Make-Up Star (deneme sürümü)

Telefonda ve masaüstünde tarayıcıda çalışan, fotoğraf gerçekliğinde makyaj oyunu denemesi. Makyaj, 3D bir modele değil portre fotoğrafının üstüne sürülür; pigment fotoğrafın kendi ışığına göre hesaplandığı için gözenek, kirpik ve dudak çizgileri korunur.

## Çalıştırma

    cd web && python3 -m http.server 8000

## Yapı

- `web/index.html`: arayüz
- `web/js/engine.js`: WebGL 2 boyama katmanları, geri alma
- `web/js/face.js`: son görüntü (göz kapağı hareketi, pigment, ışık)
- `web/js/tools.js`: fırçalar, esneme, pudra tozu
- `web/js/main.js`: kamera, dokunma, arayüz akışı
- `web/js/products.js`: kadınlar, ürünler, renkler, ışıklar (yeni renk eklemek için burası)
- `web/data/`: portreler, maskeler, ürün görselleri
- `tools/prep.py`: portreden maske, derinlik ve göz kapağı verisi çıkarır
- `tools/cut.py`: ürün fotoğraflarını beyaz fondan ayırır

## Kaynaklar

- Portreler ve ürün görselleri Z-Image-Turbo (Apache-2.0) ile üretildi. Kadınlar gerçek kişiler değildir.
- Yüz noktaları: MediaPipe Face Landmarker (Apache-2.0). Derinlik: Depth Anything V2 Small (Apache-2.0).
- Yazı tipi: Jost (SIL OFL).
