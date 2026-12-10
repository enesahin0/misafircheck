#!/usr/bin/env python3
"""pixel_density_probe.py <imgdir> name1 name2 ... : reconstruction error E(k) of block-down/up sampling,
normalised by E(k) of a Gaussian-blurred control, to estimate the visible pixel size of an image.
E(k): mean abs error between the image and its k x k block-mean upsample (crop to multiple of k)."""
import sys, os
import numpy as np
from PIL import Image, ImageFilter
d = sys.argv[1]; names = sys.argv[2:]
def E(a, k):
    h, w = (a.shape[0]//k)*k, (a.shape[1]//k)*k
    a = a[:h, :w].astype(np.float32)
    b = a.reshape(h//k, k, w//k, k, -1).mean(axis=(1, 3))
    up = np.repeat(np.repeat(b, k, axis=0), k, axis=1)
    return float(np.abs(a-up).mean())
print(f"{'dosya':26s}" + ''.join(f"  k={k}" for k in range(2, 9)) + "   (E(k) / E(1.0 yumuşak kontrol))")
for n in names:
    im = Image.open(os.path.join(d, n)).convert('RGB')
    a = np.array(im)
    ctrl = np.array(im.filter(ImageFilter.GaussianBlur(1.5)))
    row = []
    for k in range(2, 9):
        row.append(E(a, k)/max(E(ctrl, k), 1e-6))
    print(f"{n:26s}" + ''.join(f" {v:5.2f}" for v in row))
