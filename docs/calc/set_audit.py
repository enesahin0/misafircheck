#!/usr/bin/env python3
"""set_audit.py <imgdir> <outdir>
Set-cohesion audit: per image metrics, per category summary, outliers.
Metrics: size, uniq colours, flat share, pixel-grid k (+score), background type,
speckle (3x3 median deviation), outline ratio (RGBA), dark share.
Only numpy + Pillow. Run with: python3 -I set_audit.py <imgdir> <outdir>
"""
import sys, os, csv, json, statistics, collections
import numpy as np
from PIL import Image

imgdir, outdir = sys.argv[1], sys.argv[2]
os.makedirs(outdir, exist_ok=True)

def luma(a):
    return 0.299*a[...,0] + 0.587*a[...,1] + 0.114*a[...,2]

def grid_score(L, k):
    """share of horizontal+vertical gradient energy located on k-block boundaries,
    normalised so that random = 0 and perfectly k-upscaled = 1; best offset."""
    best = 0.0
    for axis in (0, 1):
        g = np.abs(np.diff(L, axis=axis))
        prof = g.sum(axis=1-axis)  # energy per row/col boundary index
        tot = prof.sum()
        if tot <= 0: continue
        sc = 0.0
        for off in range(k):
            share = prof[off::k].sum()/tot
            sc = max(sc, (share-1.0/k)/(1.0-1.0/k))
        best += sc
    return best/2.0

def best_grid(L):
    h, w = L.shape
    res = []
    for k in range(2, 13):
        if min(h, w) < 6*k: continue
        res.append((grid_score(L, k), k))
    if not res: return 1, 0.0
    sc, k = max(res)
    # prefer the smallest k whose score is within 3 % of the best (avoid multiples)
    for s2, k2 in sorted(res, key=lambda t: t[1]):
        if s2 >= sc*0.97:
            sc, k = s2, k2
            break
    return (k, sc) if sc >= 0.30 else (1, sc)

def median3(L):
    p = np.pad(L, 1, mode='edge')
    stack = [p[i:i+L.shape[0], j:j+L.shape[1]] for i in range(3) for j in range(3)]
    return np.median(np.stack(stack), axis=0)

rows = []
for fn in sorted(os.listdir(imgdir)):
    if not fn.lower().endswith('.png'): continue
    cat = fn.split('_')[0]
    im = Image.open(os.path.join(imgdir, fn))
    rgba = np.array(im.convert('RGBA'))
    h, w = rgba.shape[:2]
    alpha = rgba[...,3]
    opaque = alpha > 0
    rgb = rgba[...,:3].astype(np.int32)
    L = luma(rgb.astype(np.float32))
    flat_pairs = []
    for ax in (0, 1):
        a = rgba[:-1] if ax == 0 else rgba[:, :-1]
        b = rgba[1:] if ax == 0 else rgba[:, 1:]
        m = (a[...,3] > 0) & (b[...,3] > 0)
        eq = (a == b).all(axis=-1)
        flat_pairs.append(eq[m].mean() if m.any() else 0.0)
    flat = float(np.mean(flat_pairs))
    flat_px = rgb[opaque]
    uniq = int(len(np.unique(flat_px[:,0]*65536+flat_px[:,1]*256+flat_px[:,2])))
    k, ks = best_grid(L)
    # background ring
    r = max(3, int(0.06*min(h, w)))
    ring = np.zeros((h, w), bool); ring[:r,:] = ring[-r:,:] = ring[:,:r] = ring[:,-r:] = True
    ringpx = rgb[ring & opaque]
    if len(ringpx) == 0:
        bg_type, bg_uniq, bg_std = 'transparent', 0, 0.0
    else:
        bg_uniq = int(len(np.unique(ringpx[:,0]*65536+ringpx[:,1]*256+ringpx[:,2])))
        bg_std = float(luma(ringpx.astype(np.float32)).std())
        bg_type = 'flat' if (bg_uniq <= 8 and bg_std < 10) else ('soft' if bg_std < 25 else 'scene')
        if (alpha[ring] == 0).mean() > 0.5: bg_type = 'transparent'
    # speckle
    med = median3(L)
    speck = float(np.abs(L - med)[opaque].mean())
    # outline ratio for RGBA sprites: boundary pixels that are dark
    outline = None
    if (alpha == 0).any():
        solid = alpha > 127
        nb = np.zeros_like(solid)
        nb[1:,:] |= ~solid[:-1,:]; nb[:-1,:] |= ~solid[1:,:]
        nb[:,1:] |= ~solid[:,:-1]; nb[:,:-1] |= ~solid[:,1:]
        edge = solid & nb
        outline = float((L[edge] < 70).mean()) if edge.any() else None
    dark = float((L[opaque] < 50).mean())
    rows.append(dict(file=fn, cat=cat, w=int(w), h=int(h), alpha_share=round(float((alpha == 0).mean()), 3), uniq=int(uniq),
                     flat=round(float(flat), 3), grid_k=int(k), grid_score=round(float(ks), 2), bg=bg_type, bg_uniq=int(bg_uniq),
                     bg_std=round(float(bg_std), 1), speckle=round(float(speck), 2), outline=None if outline is None else round(float(outline), 2),
                     dark=round(float(dark), 3)))

with open(os.path.join(outdir, 'set_audit.csv'), 'w', newline='', encoding='utf-8') as f:
    wr = csv.DictWriter(f, fieldnames=list(rows[0].keys())); wr.writeheader(); wr.writerows(rows)

def summ(vals):
    vals = [v for v in vals if v is not None]
    if not vals: return '-'
    return f"{statistics.median(vals):.3g} [{min(vals):.3g}–{max(vals):.3g}]"

bycat = collections.defaultdict(list)
for r in rows:
    bycat[r['cat']].append(r)
print(f"{'kat':7s} {'n':>3s} {'boyut':>16s} {'uniq medyan[min–maks]':>26s} {'flat':>20s} {'speckle':>20s} {'outline':>18s}")
for cat, rs in sorted(bycat.items(), key=lambda kv: -len(kv[1])):
    sizes = collections.Counter((r['w'], r['h']) for r in rs).most_common(2)
    print(f"{cat:7s} {len(rs):3d} {str(sizes[0][0]):>16s} {summ([r['uniq'] for r in rs]):>26s} {summ([r['flat'] for r in rs]):>20s} {summ([r['speckle'] for r in rs]):>20s} {summ([r['outline'] for r in rs]):>18s}")
json.dump(rows, open(os.path.join(outdir, 'set_audit.json'), 'w'), ensure_ascii=False)
print('toplam', len(rows), 'dosya')
