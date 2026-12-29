# Karınca Defteri

Mobil (Android) için 3D karınca yetiştirme oyunu. Three.js + Capacitor. İnternetsiz çalışır.

## Klasörler
- `www/js/veri.js`: türler, süreler, modüller, yemler (yeni içerik buraya eklenir)
- `www/js/sim.js`: oyun kuralları (ekrandan bağımsız, testli)
- `www/js/dunya.js`: 3D modüller, hortumlar, un kurdu kutusu
- `www/js/karinca.js`, `koloniSahnesi.js`: karınca modeli ve davranışları
- `www/js/arayuz.js`, `www/css/stil.css`: dokunmatik arayüz
- `android/`: APK projesi

## Komutlar
    npm install
    npm test          # oyun kuralları testleri
    npm run vendor    # three.js ve yazı tiplerini www/vendor'a kopyalar
    npm run apk       # debug APK (Android SDK 35 ve JDK 21 gerekir)

APK: `android/app/build/outputs/apk/debug/app-debug.apk`

Tarayıcıda denemek için `npm run vendor` sonrası `www` klasörünü bir yerel sunucuyla açın.

## Play Store için eksikler
İmzalı release paketi (AAB), kendi imza anahtarın, gizlilik politikası ve mağaza görselleri.
