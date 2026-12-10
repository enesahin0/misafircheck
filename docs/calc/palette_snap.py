"""ANATOLIA-32 'palet kilidi' simülasyonu + ışık yönü / dış çizgi sezgisel ölçümleri.
Kullanım: python3 -I palette_snap.py <GORSEL-REHBER.md> <assets/images dizini>
Çıktı: kategori başına ΔE76, piksel payları, ışık-yönü ve dış-çizgi oranları (stdout).
"""
import sys, re, glob, os, collections
import numpy as np
from PIL import Image

doc_path, img_dir = sys.argv[1], sys.argv[2]
doc = open(doc_path, encoding='utf-8').read()
sec = doc[doc.index('## 1. Kilitli'):doc.index('## 2. Çözünürlük')]
rows = re.findall(r'\| `([A-Z_]+)` \| `#([0-9A-Fa-f]{6})`', sec)
assert len(rows) == 32, len(rows)
names = [k for k, _ in rows]
pal = np.array([[int(h[i:i+2], 16) for i in (0, 2, 4)] for _, h in rows], dtype=np.float64)

def srgb2lin(c):
    c = c / 255.0
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)

def rgb2lab(rgb):
    lin = srgb2lin(rgb.astype(np.float64))
    M = np.array([[0.4124564, 0.3575761, 0.1804375],
                  [0.2126729, 0.7151522, 0.0721750],
                  [0.0193339, 0.1191920, 0.9503041]])
    xyz = lin @ M.T
    xyz /= np.array([0.95047, 1.0, 1.08883])
    f = np.where(xyz > 216 / 24389, np.cbrt(xyz), (24389 / 27 * xyz + 16) / 116)
    L = 116 * f[..., 1] - 16
    a = 500 * (f[..., 0] - f[..., 1])
    b = 200 * (f[..., 1] - f[..., 2])
    return np.stack([L, a, b], axis=-1)

pal_lab = rgb2lab(pal)
OUT = np.array([0x1A, 0x12, 0x0E], dtype=np.float64)

cats = collections.defaultdict(list)
for p in sorted(glob.glob(os.path.join(img_dir, '*.png'))):
    cats[os.path.basename(p).split('_')[0]].append(p)

def analyse(path):
    im = np.array(Image.open(path).convert('RGBA'))
    a = im[..., 3]
    rgb = im[..., :3]
    op = a >= 128
    if op.sum() == 0:
        return None
    px = rgb[op]
    # benzersiz renklerle hızlandır
    uniq, inv, cnt = np.unique(px, axis=0, return_inverse=True, return_counts=True)
    lab = rgb2lab(uniq)
    d = np.sqrt(((lab[:, None, :] - pal_lab[None, :, :]) ** 2).sum(-1))
    nn = d.argmin(1)
    dmin = d.min(1)
    w = cnt.astype(np.float64)
    mean = float((dmin * w).sum() / w.sum())
    p10 = float(w[dmin <= 10].sum() / w.sum())
    p20 = float(w[dmin <= 20].sum() / w.sum())
    p30 = float(w[dmin > 30].sum() / w.sum())
    used = len(set(nn.tolist()))
    # ışık yönü: parlaklık ağırlıklı ağırlık merkezi - maske ağırlık merkezi
    ys, xs = np.nonzero(op)
    lum = rgb2lab(rgb[op])[:, 0]
    wgt = np.clip(lum, 0, 100) + 1e-6
    cx, cy = xs.mean(), ys.mean()
    bx = (xs * wgt).sum() / wgt.sum()
    by = (ys * wgt).sum() / wgt.sum()
    h, w_ = op.shape
    bw = xs.max() - xs.min() + 1
    bh = ys.max() - ys.min() + 1
    dx, dy = (bx - cx) / bw, (by - cy) / bh
    # dış çizgi: sınır pikselleri (opak ve 4-komşudan biri saydam/dışarıda)
    pad = np.pad(op, 1, constant_values=False)
    nb = pad[:-2, 1:-1] & pad[2:, 1:-1] & pad[1:-1, :-2] & pad[1:-1, 2:]
    border = op & ~nb
    if border.sum() > 0:
        bl = rgb2lab(rgb[border])
        dark = float((bl[:, 0] < 25).mean())      # L* < 25 -> koyu
        dout = np.sqrt(((bl - rgb2lab(OUT[None, :])) ** 2).sum(-1))
        near = float((dout < 12).mean())
    else:
        dark = near = float('nan')
    full_opaque = bool((a == 255).all())
    return dict(mean=mean, p10=p10, p20=p20, p30=p30, used=used, ncol=len(uniq),
                dx=float(dx), dy=float(dy), dark=dark, near=near, full=full_opaque)

print('kat   n   ΔE76ort  ≤10   ≤20   >30   snap-sonrası renk(ort)  | ışık: sol-üst%  üst%  sol%  | dış çizgi: koyu%  #1A120E-yakın%  tam-opak%')
for cat, files in sorted(cats.items()):
    R = [analyse(f) for f in files]
    R = [r for r in R if r]
    if not R:
        continue
    g = lambda k: np.nanmean([r[k] for r in R])
    tl = np.mean([(r['dx'] < 0 and r['dy'] < 0) for r in R]) * 100
    top = np.mean([r['dy'] < 0 for r in R]) * 100
    left = np.mean([r['dx'] < 0 for r in R]) * 100
    full = np.mean([r['full'] for r in R]) * 100
    print(f"{cat:6s}{len(R):3d}  {g('mean'):6.1f}  {g('p10')*100:4.0f}% {g('p20')*100:4.0f}% {g('p30')*100:4.0f}%   {g('used'):5.1f}                 | {tl:5.0f}%  {top:5.0f}% {left:5.0f}%  | {g('dark')*100:5.0f}%  {g('near')*100:5.0f}%  {full:5.0f}%")
