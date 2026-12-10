"""A3 vurgu renkleri ↔ ANATOLIA-32 uzaklığı + düşük-renkli varlıklarda palet dışı kalan renklerin kümelenmesi.
Kullanım: python3 -I palette_gap.py <GORSEL-REHBER.md> <assets/images> <anatolia_palette.dart>
"""
import sys, re, glob, os, collections
import numpy as np
from PIL import Image

doc_path, img_dir, dart_path = sys.argv[1:4]
doc = open(doc_path, encoding='utf-8').read()
sec = doc[doc.index('## 1. Kilitli'):doc.index('## 2. Çözünürlük')]
rows = re.findall(r'\| `([A-Z_]+)` \| `#([0-9A-Fa-f]{6})`', sec)
names = [k for k, _ in rows]
pal = np.array([[int(h[i:i+2], 16) for i in (0, 2, 4)] for _, h in rows], dtype=np.float64)

def srgb2lin(c):
    c = c / 255.0
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
def rgb2lab(rgb):
    lin = srgb2lin(np.asarray(rgb, dtype=np.float64))
    M = np.array([[0.4124564, 0.3575761, 0.1804375],[0.2126729, 0.7151522, 0.0721750],[0.0193339, 0.1191920, 0.9503041]])
    xyz = lin @ M.T / np.array([0.95047, 1.0, 1.08883])
    f = np.where(xyz > 216/24389, np.cbrt(xyz), (24389/27*xyz + 16)/116)
    return np.stack([116*f[...,1]-16, 500*(f[...,0]-f[...,1]), 200*(f[...,1]-f[...,2])], axis=-1)
pal_lab = rgb2lab(pal)

# 1) Belge başlığındaki A3 renkleri
hdr = doc[:doc.index('## 0.')]
a3 = sorted(set(h.upper() for h in re.findall(r'`#([0-9A-Fa-f]{6})`', hdr)))
print('Belge başlığındaki (A3 kararı) renkler → en yakın ANATOLIA-32:')
for h in a3:
    rgb = np.array([[int(h[i:i+2],16) for i in (0,2,4)]], dtype=np.float64)
    d = np.sqrt(((rgb2lab(rgb)[:,None,:]-pal_lab[None])**2).sum(-1))[0]
    j = d.argmin()
    print(f'  #{h}  en yakın {names[j]:13s} #{rows[j][1].upper()}  ΔE76={d[j]:5.1f}')

# 2) Koddaki AnatoliaPalette
src = open(dart_path, encoding='utf-8').read()
consts = re.findall(r'static const (\w+)\s*=\s*Color\(0x([0-9A-Fa-f]{8})\)', src)
print(f'\nAnatoliaPalette: {len(consts)} sabit; ANATOLIA-32 ile ΔE76:')
dd = []
for n, hx in consts:
    h = hx[2:].upper()
    rgb = np.array([[int(h[i:i+2],16) for i in (0,2,4)]], dtype=np.float64)
    d = np.sqrt(((rgb2lab(rgb)[:,None,:]-pal_lab[None])**2).sum(-1))[0]
    j = d.argmin(); dd.append(d[j])
    print(f'  {n:16s} #{h}  → {names[j]:13s} ΔE={d[j]:5.1f}')
print(f'  ortalama ΔE={np.mean(dd):.1f}; ΔE≤6 olan: {sum(x<=6 for x in dd)}; ΔE>12 olan: {sum(x>12 for x in dd)}')

# 3) Düşük renkli kategorilerde palet dışı (ΔE>20) piksellerin kümelenmesi
low = ('ico','pet','chess','dama','ui','pebble','prop','veh')
pix = []
for p in glob.glob(os.path.join(img_dir,'*.png')):
    if os.path.basename(p).split('_')[0] not in low: continue
    im = np.array(Image.open(p).convert('RGBA'))
    op = im[...,3] >= 128
    pix.append(im[...,:3][op])
pix = np.concatenate(pix)
uniq, cnt = np.unique(pix, axis=0, return_counts=True)
lab = rgb2lab(uniq)
d = np.sqrt(((lab[:,None,:]-pal_lab[None])**2).sum(-1)).min(1)
far = d > 20
print(f'\nDüşük-renkli kategorilerde toplam opak piksel: {cnt.sum():,}; ΔE>20 (palet dışı): {cnt[far].sum():,} (%{100*cnt[far].sum()/cnt.sum():.1f}); ΔE>30: %{100*cnt[d>30].sum()/cnt.sum():.1f}')
# basit k-means (k=10) palet dışı renkler üzerinde, Lab uzayında, sayıya göre ağırlıklı
X = lab[far]; W = cnt[far].astype(float)
rng = np.random.default_rng(1)
k = 10
C = X[rng.choice(len(X), k, replace=False, p=W/W.sum())]
for _ in range(40):
    dist = ((X[:,None,:]-C[None])**2).sum(-1)
    lab_i = dist.argmin(1)
    for i in range(k):
        m = lab_i == i
        if m.any(): C[i] = (X[m]*W[m,None]).sum(0)/W[m].sum()
share = [W[lab_i==i].sum()/cnt.sum()*100 for i in range(k)]
order = np.argsort(share)[::-1]
def lab2rgb(L):
    fy = (L[0]+16)/116; fx = fy + L[1]/500; fz = fy - L[2]/200
    f = np.array([fx,fy,fz])
    xyz = np.where(f**3 > 216/24389, f**3, (116*f-16)/(24389/27)) * np.array([0.95047,1.0,1.08883])
    M = np.array([[3.2404542,-1.5371385,-0.4985314],[-0.9692660,1.8760108,0.0415560],[0.0556434,-0.2040259,1.0572252]])
    lin = np.clip(M @ xyz, 0, 1)
    s = np.where(lin <= 0.0031308, 12.92*lin, 1.055*lin**(1/2.4)-0.055)
    return (np.clip(s,0,1)*255).round().astype(int)
print('Palet dışı renk kümeleri (Lab k-means, tüm düşük-renkli piksellere oranı):')
for i in order:
    r,g,b = lab2rgb(C[i])
    dn = np.sqrt(((rgb2lab(np.array([[r,g,b]],float))[:,None,:]-pal_lab[None])**2).sum(-1))[0]
    j = dn.argmin()
    print(f'  #{r:02X}{g:02X}{b:02X}  pay %{share[i]:.2f}   en yakın {names[j]} (ΔE {dn[j]:.1f})')
