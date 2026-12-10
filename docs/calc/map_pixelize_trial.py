#!/usr/bin/env python3
"""map_pixelize_trial.py <parts/p09a.md> <map_png> <out_png> : box-downsample a painted map by /2 and /3, snap to ANATOLIA-SUN palette (hexes parsed from the 9.2.2 table)."""
import sys, re
import numpy as np
from PIL import Image
md, src, out = sys.argv[1:4]
txt = open(md, encoding='utf-8').read()
sec = txt[txt.index('#### 9.2.2'):txt.index('**Neden cilt')]
hexes = sorted(set(h.upper() for h in re.findall(r'#([0-9A-Fa-f]{6})', sec)))
P = np.array([[int(h[i:i+2], 16) for i in (0, 2, 4)] for h in hexes], float)
print('palet rengi:', len(P))
def lin(c):
    c = np.asarray(c, float)/255.0
    return np.where(c <= 0.04045, c/12.92, ((c+0.055)/1.055)**2.4)
def lab(rgb):
    M = np.array([[0.4124564, 0.3575761, 0.1804375], [0.2126729, 0.7151522, 0.0721750], [0.0193339, 0.1191920, 0.9503041]])
    xyz = lin(rgb) @ M.T / np.array([0.95047, 1.0, 1.08883])
    f = np.where(xyz > 216/24389, np.cbrt(xyz), (24389/27*xyz+16)/116)
    return np.stack([116*f[..., 1]-16, 500*(f[..., 0]-f[..., 1]), 200*(f[..., 1]-f[..., 2])], -1)
LP = lab(P)
def snap(rgb):
    flat = rgb.reshape(-1, 3); u, inv = np.unique(flat, axis=0, return_inverse=True)
    d = ((lab(u)[:, None, :]-LP[None, :, :])**2).sum(-1); j = d.argmin(1)
    return P[j][inv.ravel()].reshape(rgb.shape).astype(np.uint8), float(np.sqrt(d.min(1))[inv.ravel()].mean())
im = Image.open(src).convert('RGB')
W, H = im.size
tiles = [im]
for f in (2, 3):
    small = im.resize((W//f, H//f), Image.BOX)
    arr, e = snap(np.array(small))
    n = len(np.unique(arr.reshape(-1, 3), axis=0))
    print(f'÷{f}: {small.size} renk={n} ΔE={e:.1f}')
    tiles.append(Image.fromarray(arr).resize((small.width*f, small.height*f), Image.NEAREST))
S = Image.new('RGB', (sum(t.width for t in tiles)+8*(len(tiles)+1), max(t.height for t in tiles)+16), (30, 30, 30))
x = 8
for t in tiles:
    S.paste(t, (x, 8)); x += t.width+8
S.save(out); print(S.size)
