"""İ-sınıfı (çok renkli) PNG'ler için boyut bütçesi ölçümü: PNG optimize / WebP lossless / WebP lossy.
Kullanım: python3 -I size_budget.py <assets/images dizini>
Not: yalnızca bellekte yeniden kodlar; kaynak dosyaları değiştirmez."""
import sys, os, io
from PIL import Image

root = sys.argv[1]
rows = []
for fn in sorted(os.listdir(root)):
    if not fn.lower().endswith('.png'):
        continue
    p = os.path.join(root, fn)
    raw = os.path.getsize(p)
    im = Image.open(p)
    im.load()
    rgba = im.convert('RGBA')
    # renk sayısı (opak pikseller)
    cols = len({px for px in rgba.getdata() if px[3] > 0}) if rgba.width * rgba.height <= 2_000_000 else 99999
    def enc(fmt, **kw):
        b = io.BytesIO(); rgba.save(b, fmt, **kw); return b.tell()
    po = enc('PNG', optimize=True)
    wl = enc('WEBP', lossless=True, quality=100, method=6)
    wq = enc('WEBP', lossless=False, quality=90, method=6)
    rows.append((fn, raw, po, wl, wq, cols, im.size))

def tot(f, sel=lambda r: True):
    return sum(f(r) for r in rows if sel(r))

big = lambda r: r[5] > 1000
small = lambda r: r[5] <= 1000
print(f"dosya sayısı: {len(rows)}")
for name, sel in (("TÜMÜ", lambda r: True), ("İ sınıfı (>1000 renk)", big), ("P sınıfı (<=1000 renk)", small)):
    n = sum(1 for r in rows if sel(r))
    print(f"\n{name}: {n} dosya")
    print(f"  mevcut PNG       : {tot(lambda r: r[1], sel)/1e6:8.2f} MB")
    print(f"  PNG optimize     : {tot(lambda r: r[2], sel)/1e6:8.2f} MB")
    print(f"  WebP lossless    : {tot(lambda r: r[3], sel)/1e6:8.2f} MB")
    print(f"  WebP lossy q90   : {tot(lambda r: r[4], sel)/1e6:8.2f} MB")
# en büyük 8
print("\nEn büyük 8 dosya (mevcut → webp lossless → lossy q90):")
for r in sorted(rows, key=lambda r: -r[1])[:8]:
    print(f"  {r[0]:38s} {r[6][0]}x{r[6][1]:<5} {r[1]/1e3:8.0f} KB → {r[3]/1e3:7.0f} KB → {r[4]/1e3:7.0f} KB")
