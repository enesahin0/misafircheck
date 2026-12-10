#!/usr/bin/env python3
"""map_lint_proto.py <imgdir> <regions_world.json> [outdir]
Prototype of the map linter described in the report (section 9.10).
Checks per region map (a3 family):
  M1 frame / UI-bar leftovers at the image edges
  M2 node hotspot terrain class (water / mountain / snow ...) from pixel colour
  M3 water components: area, touches border?, enclosed?  (enclosed water that is large = lake or pond)
  M4 file usage (referenced in regions_world.json or not)
Only numpy + Pillow. Run with python3 -I.
"""
import sys, os, json, collections
import numpy as np
from PIL import Image

imgdir, regjson = sys.argv[1], sys.argv[2]
d = json.load(open(regjson, encoding='utf-8'))
ref = {os.path.basename(d['overworldAsset'])}
for r in d['regions']:
    ref.add(os.path.basename(r['mapAsset']))

def hsv(a):
    a = a.astype(np.float32)/255.0
    mx = a.max(axis=-1); mn = a.min(axis=-1); df = mx-mn+1e-9
    r, g, b = a[...,0], a[...,1], a[...,2]
    h = np.where(mx == r, ((g-b)/df) % 6, np.where(mx == g, (b-r)/df+2, (r-g)/df+4))*60
    s = np.where(mx > 0, df/(mx+1e-9), 0)
    return h, s, mx

def water_mask(rgb):
    h, s, v = hsv(rgb)
    return (h >= 165) & (h <= 215) & (s >= 0.45) & (v >= 0.45)

def snow_mask(rgb):
    h, s, v = hsv(rgb)
    return (s < 0.18) & (v > 0.85)

def components(mask):
    H, W = mask.shape
    lab = np.zeros((H, W), np.int32); n = 0; info = []
    for y in range(H):
        for x in range(W):
            if mask[y, x] and lab[y, x] == 0:
                n += 1; stack = [(y, x)]; lab[y, x] = n; area = 0; border = False
                while stack:
                    cy, cx = stack.pop(); area += 1
                    if cy in (0, H-1) or cx in (0, W-1): border = True
                    for ny, nx in ((cy+1, cx), (cy-1, cx), (cy, cx+1), (cy, cx-1)):
                        if 0 <= ny < H and 0 <= nx < W and mask[ny, nx] and lab[ny, nx] == 0:
                            lab[ny, nx] = n; stack.append((ny, nx))
                info.append((n, area, border))
    return lab, info

print('M4 kullanım: referanslı dosyalar =', sorted(ref))
tot_unref = 0; tot_all = 0
for fn in sorted(os.listdir(imgdir)):
    if fn.startswith('map_') and fn.endswith('.png'):
        sz = os.path.getsize(os.path.join(imgdir, fn)); tot_all += sz
        if fn not in ref: tot_unref += sz
print(f"   map_* toplam {tot_all/1e6:.2f} MB; referanssız {tot_unref/1e6:.2f} MB ({100*tot_unref/tot_all:.0f} %)")

for r in d['regions']:
    fn = os.path.basename(r['mapAsset'])
    im = Image.open(os.path.join(imgdir, fn)).convert('RGB')
    a = np.array(im); H, W = a.shape[:2]
    L = a.astype(np.float32)@np.array([0.299, 0.587, 0.114], np.float32)
    # M1: dark bands on edges
    bands = {}
    for name, sl in (('üst', L[:60, :]), ('alt', L[-60:, :][::-1]), ('sol', L[:, :60].T), ('sağ', L[:, -60:][:, ::-1].T)):
        t = 0
        for row in sl:
            if row.mean() < 70 and row.std() < 25: t += 1
            else: break
        bands[name] = t
    wm = water_mask(a)
    lab, info = components(wm)
    big = sorted(((ar, b) for _, ar, b in info if ar >= 400), reverse=True)
    print(f"\n[{fn}] {W}×{H} su payı %{100*wm.mean():.1f}; koyu kenar bandı (px) {bands}; büyük su bileşenleri (≥400 px) = {[(ar, 'kenara değiyor' if b else 'KAPALI') for ar, b in big]}")
    for n in r['nodes']:
        px, py = int(n['x']*W), int(n['y']*H)
        y0, y1, x0, x1 = max(0, py-6), min(H, py+7), max(0, px-6), min(W, px+7)
        wf = wm[y0:y1, x0:x1].mean()
        sf = snow_mask(a[y0:y1, x0:x1]).mean()
        flag = 'SU ÜSTÜNDE' if wf > 0.5 else ('kısmen su' if wf > 0.15 else '')
        if flag: print(f"   {n['id']:26s} ({px:3d},{py:3d}) su payı {wf:.2f} {flag}")
