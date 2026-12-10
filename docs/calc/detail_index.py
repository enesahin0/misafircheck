#!/usr/bin/env python3
"""detail_index.py <imgdir> <prefix> [skip_suffix]  : Detail density index (DDI).
Resize to 128x128 (box filter), quantise to 20 colours (median cut), count 4-connected same-colour regions with area >= 3 px.
Fewer regions = chunkier / simpler drawing. Used as a *relative* outlier metric inside one category, not an absolute quality score."""
import sys, os
import numpy as np
from PIL import Image
d, prefix = sys.argv[1], sys.argv[2]
skip = sys.argv[3] if len(sys.argv) > 3 else '_blink.png'
def regions(lab):
    H, W = lab.shape; seen = np.zeros((H, W), bool); n = 0
    for y in range(H):
        for x in range(W):
            if seen[y, x]: continue
            c = lab[y, x]; st = [(y, x)]; seen[y, x] = True; area = 0
            while st:
                cy, cx = st.pop(); area += 1
                for ny, nx in ((cy+1, cx), (cy-1, cx), (cy, cx+1), (cy, cx-1)):
                    if 0 <= ny < H and 0 <= nx < W and not seen[ny, nx] and lab[ny, nx] == c:
                        seen[ny, nx] = True; st.append((ny, nx))
            if area >= 3: n += 1
    return n
rows = []
for fn in sorted(os.listdir(d)):
    if not fn.startswith(prefix) or not fn.endswith('.png') or fn.endswith(skip): continue
    im = Image.open(os.path.join(d, fn)).convert('RGB').resize((128, 128), Image.BOX)
    q = im.quantize(20, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    lab = np.array(q)
    rows.append((regions(lab), fn))
rows.sort()
for n, fn in rows: print(f"{n:5d}  {fn}")
import statistics
print('medyan', statistics.median(r[0] for r in rows), 'min', rows[0][0], 'maks', rows[-1][0])
