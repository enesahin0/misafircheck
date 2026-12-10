#!/usr/bin/env python3
"""map_water_figure.py <map_png> <out_png> : colour water components - border-touching (sea/river) = blue tint, enclosed >=400 px = red tint."""
import sys
import numpy as np
from PIL import Image
src, out = sys.argv[1:3]
im = Image.open(src).convert('RGB'); a = np.array(im)
af = a.astype(np.float32)/255.0
mx = af.max(-1); mn = af.min(-1); df = mx-mn+1e-9
r, g, b = af[..., 0], af[..., 1], af[..., 2]
h = np.where(mx == r, ((g-b)/df) % 6, np.where(mx == g, (b-r)/df+2, (r-g)/df+4))*60
s = np.where(mx > 0, df/(mx+1e-9), 0)
wm = (h >= 165) & (h <= 215) & (s >= 0.45) & (mx >= 0.45)
H, W = wm.shape; lab = np.zeros((H, W), np.int32); comps = []
for y in range(H):
    for x in range(W):
        if wm[y, x] and lab[y, x] == 0:
            n = len(comps)+1; st = [(y, x)]; lab[y, x] = n; area = 0; border = False
            while st:
                cy, cx = st.pop(); area += 1
                if cy in (0, H-1) or cx in (0, W-1): border = True
                for ny, nx in ((cy+1, cx), (cy-1, cx), (cy, cx+1), (cy, cx-1)):
                    if 0 <= ny < H and 0 <= nx < W and wm[ny, nx] and lab[ny, nx] == 0:
                        lab[ny, nx] = n; st.append((ny, nx))
            comps.append((area, border))
o = a.copy().astype(np.float32)
for i, (area, border) in enumerate(comps, start=1):
    if area < 400: continue
    m = lab == i
    tint = np.array([0, 90, 255] if border else [255, 0, 0], np.float32)
    o[m] = o[m]*0.35 + tint*0.65
Image.fromarray(o.astype(np.uint8)).resize((W*2, H*2), Image.NEAREST).save(out)
print([(ar, 'sınır' if b else 'KAPALI') for ar, b in comps if ar >= 400])
