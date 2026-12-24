"""Örnek kare ile bizim kareyi yan yana koyar, en sık renkleri yazar.
Kullanım: python3 yanyana.py ornek.png bizim.png cikti.png   (örnek kareleri depoya koyma)"""
import sys
from collections import Counter
from PIL import Image

a, b, cikti = sys.argv[1:4]
kareler = [Image.open(p).convert('RGB') for p in (a, b)]
s = 900
tuval = Image.new('RGB', (s * 2 + 8, s))
for i, im in enumerate(kareler):
    tuval.paste(im.resize((s, int(s * im.height / im.width)), Image.NEAREST), (i * (s + 8), 0))
    kucuk = im.resize((240, 240), Image.NEAREST)
    ham = kucuk.tobytes()
    renk = Counter(tuple(v // 4 * 4 for v in ham[j:j + 3]) for j in range(0, len(ham), 3))
    print(('örnek', 'bizim')[i], renk.most_common(8))
tuval.save(cikti)
