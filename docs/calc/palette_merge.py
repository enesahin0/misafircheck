"""A3 (kod, 22 sabit) ∪ ANATOLIA-32 (belge) birleşimi: ΔE76 ≤ eşik olanları tekilleştir; kalan listeyi yaz.
Kullanım: python3 -I palette_merge.py <GORSEL-REHBER.md> <anatolia_palette.dart> [eşik=8]
"""
import sys, re
import numpy as np
doc = open(sys.argv[1], encoding='utf-8').read()
src = open(sys.argv[2], encoding='utf-8').read()
thr = float(sys.argv[3]) if len(sys.argv) > 3 else 8.0
sec = doc[doc.index('## 1. Kilitli'):doc.index('## 2. Çözünürlük')]
doc32 = [(k, h.upper()) for k, h in re.findall(r'\| `([A-Z_]+)` \| `#([0-9A-Fa-f]{6})`', sec)]
a3 = [(n, hx[2:].upper()) for n, hx in re.findall(r'static const (\w+)\s*=\s*Color\(0x([0-9A-Fa-f]{8})\)', src)]
def srgb2lin(c):
    c = np.asarray(c, float) / 255.0
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
def lab(h):
    rgb = np.array([int(h[i:i+2], 16) for i in (0, 2, 4)], float)
    lin = srgb2lin(rgb)
    M = np.array([[0.4124564,0.3575761,0.1804375],[0.2126729,0.7151522,0.0721750],[0.0193339,0.1191920,0.9503041]])
    xyz = M @ lin / np.array([0.95047,1.0,1.08883])
    f = np.where(xyz > 216/24389, np.cbrt(xyz), (24389/27*xyz+16)/116)
    return np.array([116*f[1]-16, 500*(f[0]-f[1]), 200*(f[1]-f[2])])
keep = [(n, h, 'A3') for n, h in a3]
dropped = []
for n, h in doc32:
    d = min(np.linalg.norm(lab(h) - lab(k[1])) for k in keep)
    j = min(range(len(keep)), key=lambda i: np.linalg.norm(lab(h) - lab(keep[i][1])))
    if d <= thr:
        dropped.append((n, h, keep[j][0], round(float(d), 1)))
    else:
        keep.append((n, h, 'D32'))
print(f'eşik ΔE76 ≤ {thr}: A3 {len(a3)} + ANATOLIA-32 {len(doc32)} → birleşik {len(keep)} renk; {len(dropped)} belge rengi A3 ile çakıştığı için atıldı')
print('\nAtılan (A3 karşılığı):'); [print(f'  {n:13s} #{h} ≈ {m} (ΔE {d})') for n, h, m, d in dropped]
print('\nKalan birleşik palet (L* sırasıyla):')
for n, h, s in sorted(keep, key=lambda t: lab(t[1])[0]):
    L, a, b = lab(h)
    print(f'  {n:16s} #{h}  {s:3s}  L*={L:5.1f}  C={np.hypot(a,b):5.1f}  h={np.degrees(np.arctan2(b,a))%360:5.0f}°')
