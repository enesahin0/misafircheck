import sys, glob, os, collections
import numpy as np
from PIL import Image
d = sys.argv[1]
def block_uniform(a, k):
    h, w = a.shape[:2]
    if h % k or w % k: return False
    b = a.reshape(h//k, k, w//k, k, -1)
    first = b[:, :1, :, :1, :]
    return bool((b == first).all())
res = collections.defaultdict(list)
for p in sorted(glob.glob(os.path.join(d, '*.png'))):
    n = os.path.basename(p); cat = n.split('_')[0]
    a = np.array(Image.open(p).convert('RGBA'))
    best = 1
    for k in (16, 12, 10, 8, 6, 5, 4, 3, 2):
        if block_uniform(a, k): best = k; break
    h, w = a.shape[:2]
    res[cat].append((n, w, h, best))
print('kategori  adet  tam-blok (k>=2) olan  yerel ızgara (medyan)   örnekler')
for cat, rows in sorted(res.items(), key=lambda kv: -len(kv[1])):
    blk = [r for r in rows if r[3] >= 2]
    nat = sorted((r[1]//r[3], r[2]//r[3]) for r in blk)
    med = nat[len(nat)//2] if nat else None
    ks = collections.Counter(r[3] for r in rows)
    print(f"{cat:8s} {len(rows):4d}  {len(blk):4d}               {str(med):14s}  k-dağılımı {dict(ks)}")
