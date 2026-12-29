# Kuzey Yolu

İskoç kırlarından esinlenen beş rotada 3D yarış oyunu. Telefonda yatay oynanır.

## Çalıştırma
Harita dosyaları `fetch` ile yüklendiği için bir sunucu gerekir: `python3 -m http.server`, sonra `http://localhost:8000`.

## Oynanış
- 5 bölge, 15 yarış. İlk 3'e girersen sıradaki yarış açılır; birinci olursan parça kazanırsın.
- Atölye: burun, kabin, arka, kanat, tampon, teker, sürücü ve renk seç; "Kendin Ekle" ile tuğla diz.
- ◀ ▶ direksiyon, GAZ, FREN (durunca geri), EL FRENİ. Klavye: oklar / WASD, Boşluk, R.

## Dosyalar
- `world.js` arazi, yol, gökyüzü, bitki örtüsü (gölgelendiriciler) · `race.js` araç fiziği ve yarış
- `parts.js` parçalar ve araba modeli · `garage.js` atölye · `main.js` menü ve kontroller
- `data/` harita verileri ve pişirilmiş ışık · `assets/` gökyüzü, zemin dokuları, bitki atlası
- `tools/` haritaları üretir: `terrain.py` (arazi, yol, bitki yerleşimi), `bake.py` (Blender ile ışık pişirme),
  `pack.py`. Yeniden üretmek için: `tools/build.sh <blender> <ham varlık klasörü>`.

## Varlık kaynakları
Gökyüzü fotoğrafları, zemin dokuları ve taranmış ağaç/ot/kaya modelleri: Poly Haven (polyhaven.com), CC0.
