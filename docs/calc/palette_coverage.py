"""Düşük-renkli varlık pikselleri için palet kapsama karşılaştırması: ANATOLIA-32 ↔ birleşik-46 ↔ önerilen-62.
Kullanım: python3 -I palette_coverage.py <GORSEL-REHBER.md> <anatolia_palette.dart> <assets/images>
"""
import sys, re, os, glob
import numpy as np
from PIL import Image
doc_p, dart_p, img_dir = sys.argv[1:4]
doc = open(doc_p, encoding='utf-8').read(); src = open(dart_p, encoding='utf-8').read()
sec = doc[doc.index('## 1. Kilitli'):doc.index('## 2. Çözünürlük')]
d32 = [h.upper() for _, h in re.findall(r'\| `([A-Z_]+)` \| `#([0-9A-Fa-f]{6})`', sec)]
a3 = [hx[2:].upper() for _, hx in re.findall(r'static const (\w+)\s*=\s*Color\(0x([0-9A-Fa-f]{8})\)', src)]
def lin(c):
    c = np.asarray(c, float)/255.0
    return np.where(c <= 0.04045, c/12.92, ((c+0.055)/1.055)**2.4)
def lab(rgb):
    M = np.array([[0.4124564,0.3575761,0.1804375],[0.2126729,0.7151522,0.0721750],[0.0193339,0.1191920,0.9503041]])
    xyz = lin(rgb) @ M.T / np.array([0.95047,1.0,1.08883])
    f = np.where(xyz > 216/24389, np.cbrt(xyz), (24389/27*xyz+16)/116)
    return np.stack([116*f[...,1]-16, 500*(f[...,0]-f[...,1]), 200*(f[...,1]-f[...,2])], -1)
H = lambda h: np.array([int(h[i:i+2],16) for i in (0,2,4)], float)
keep = list(a3)
for h in d32:
    if min(np.linalg.norm(lab(H(h))-lab(H(k))) for k in keep) > 8: keep.append(h)
extra = ['CE7556','B4C86F','0E3584','75B7F0','A4E9F5','E5692E',            # CLAY_LIGHT OLIVE_HI COBALT_D/L CYAN_HI FIRE_ORANGE (COBALT_MID=#2572D1 ekleniyor)
         '2572D1','C09284','E2BBA4','F7DCC3','72412E','9E6444','C68D62','45231C','6A3C2C','925D42']
P32 = np.array([H(h) for h in d32]); P46 = np.array([H(h) for h in keep]); P62 = np.array([H(h) for h in keep+extra])
print('palet boyutları: D32=%d  birleşik=%d  önerilen=%d' % (len(P32), len(P46), len(P62)))
low = ('ico','pet','chess','dama','ui','pebble','prop','veh')
pix = []
for p in glob.glob(os.path.join(img_dir,'*.png')):
    if os.path.basename(p).split('_')[0] not in low: continue
    a = np.array(Image.open(p).convert('RGBA')); pix.append(a[...,:3][a[...,3]>=128])
pix = np.concatenate(pix); u, c = np.unique(pix, axis=0, return_counts=True); L = lab(u); w = c/c.sum()
for nm, P in (('ANATOLIA-32 (belge)', P32), ('birleşik-46', P46), ('önerilen-62', P62)):
    d = np.sqrt(((L[:,None,:]-lab(P)[None])**2).sum(-1)).min(1)
    print(f'{nm:20s} ort ΔE={float((d*w).sum()):5.1f}  ΔE≤10: %{100*w[d<=10].sum():4.1f}  ΔE>20: %{100*w[d>20].sum():4.1f}  ΔE>30: %{100*w[d>30].sum():4.1f}')
# AI sahneleri: renk sayısı alt sınırı
cs = [len(np.unique(np.array(Image.open(f).convert('RGB')).reshape(-1,3), axis=0)) for f in sorted(glob.glob(os.path.join(img_dir,'scene_*.png')))]
names = [os.path.basename(f) for f in sorted(glob.glob(os.path.join(img_dir,'scene_*.png')))]
ai = [(n, k) for n, k in zip(names, cs) if k > 1000]
print('AI sahneleri (renk > 1000):', len(ai), ' min=%d maks=%d' % (min(k for _, k in ai), max(k for _, k in ai)))
