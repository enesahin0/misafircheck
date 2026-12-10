import sys, glob, os, re, collections, statistics
import numpy as np
from PIL import Image
imgdir = sys.argv[1]; docpath = sys.argv[2]
doc = open(docpath, encoding='utf-8').read()
sec = doc[doc.index('## 1. Kilitli'):doc.index('## 2. Çözünürlük')]
pal32 = [tuple(int(h[i:i+2],16) for i in (0,2,4)) for h in re.findall(r'\| `[A-Z_]+` \| `#([0-9A-Fa-f]{6})`', sec)]
assert len(pal32) == 32, len(pal32)
P = np.array(pal32, dtype=np.int32)
cats = collections.defaultdict(list)
for p in sorted(glob.glob(os.path.join(imgdir, '*.png'))):
    name = os.path.basename(p)
    cat = name.split('_')[0]
    im = Image.open(p).convert('RGBA')
    a = np.array(im)
    mask = a[...,3] > 0
    px = a[...,:3][mask].astype(np.int32)
    if len(px) == 0: continue
    # unique colours (opaque pixels)
    flat = px[:,0]*65536 + px[:,1]*256 + px[:,2]
    uniq, counts = np.unique(flat, return_counts=True)
    # sample for nearest distance (cap for speed)
    u_rgb = np.stack([(uniq>>16)&255, (uniq>>8)&255, uniq&255], axis=1)
    d = np.sqrt(((u_rgb[:,None,:]-P[None,:,:])**2).sum(axis=2)).min(axis=1)
    near24 = counts[d<=24].sum()/counts.sum()
    near48 = counts[d<=48].sum()/counts.sum()
    exact = counts[d==0].sum()/counts.sum()
    cats[cat].append((name, im.size, len(uniq), exact, near24, near48, float((a[...,3]<255).mean())))
print(f"{'kategori':8s} {'adet':>4s} {'benz.renk medyan':>17s} {'min':>6s} {'maks':>7s} {'tam ANAT-32 %':>14s} {'<=24 %':>8s} {'<=48 %':>8s}")
allrows=[]
for cat, rows in sorted(cats.items(), key=lambda kv:-len(kv[1])):
    u = [r[2] for r in rows]
    print(f"{cat:8s} {len(rows):4d} {statistics.median(u):17.0f} {min(u):6d} {max(u):7d} {100*statistics.mean(r[3] for r in rows):14.2f} {100*statistics.mean(r[4] for r in rows):8.1f} {100*statistics.mean(r[5] for r in rows):8.1f}")
    allrows += rows
print('TOPLAM', len(allrows), 'medyan benzersiz renk', statistics.median(r[2] for r in allrows), 'tam eşleşen piksel oranı ort %', round(100*statistics.mean(r[3] for r in allrows),2))
# smallest/largest unique colour counts
allrows.sort(key=lambda r:r[2])
print('en az renk:', [(r[0], r[1], r[2]) for r in allrows[:6]])
print('en çok renk:', [(r[0], r[1], r[2]) for r in allrows[-6:]])
