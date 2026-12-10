"""GORSEL-REHBER 'Adım C' (pixelize + palet kilidi) deneyi: kutu-örnekleme ile hedef ızgaraya indir, palete kilitle.
Kullanım: python3 -I pixelize_trial.py <GORSEL-REHBER.md> <anatolia_palette.dart> <assets/images> <çıktı.png>
"""
import sys, re, os
import numpy as np
from PIL import Image, ImageDraw

doc_p, dart_p, img_dir, out_p = sys.argv[1:5]
doc = open(doc_p, encoding='utf-8').read(); src = open(dart_p, encoding='utf-8').read()
sec = doc[doc.index('## 1. Kilitli'):doc.index('## 2. Çözünürlük')]
d32 = [h.upper() for _, h in re.findall(r'\| `([A-Z_]+)` \| `#([0-9A-Fa-f]{6})`', sec)]
a3 = [hx[2:].upper() for _, hx in re.findall(r'static const (\w+)\s*=\s*Color\(0x([0-9A-Fa-f]{8})\)', src)]

def lin(c):
    c = np.asarray(c, float) / 255.0
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
def lab(rgb):
    M = np.array([[0.4124564,0.3575761,0.1804375],[0.2126729,0.7151522,0.0721750],[0.0193339,0.1191920,0.9503041]])
    xyz = lin(rgb) @ M.T / np.array([0.95047,1.0,1.08883])
    f = np.where(xyz > 216/24389, np.cbrt(xyz), (24389/27*xyz+16)/116)
    return np.stack([116*f[...,1]-16, 500*(f[...,0]-f[...,1]), 200*(f[...,1]-f[...,2])], -1)
H = lambda h: np.array([int(h[i:i+2], 16) for i in (0, 2, 4)], float)

P32 = np.array([H(h) for h in d32])
keep = [h for h in a3]
for h in d32:
    if min(np.linalg.norm(lab(H(h)) - lab(H(k))) for k in keep) > 8: keep.append(h)
P46 = np.array([H(h) for h in keep])
print('palet boyutları:', len(P32), len(P46))

def snap(rgb, pal):
    flat = rgb.reshape(-1, 3)
    u, inv = np.unique(flat, axis=0, return_inverse=True)
    d = ((lab(u)[:, None, :] - lab(pal)[None, :, :]) ** 2).sum(-1)
    j = d.argmin(1)
    err = np.sqrt(d.min(1))[inv.ravel()]
    out = pal[j][inv.ravel()].reshape(rgb.shape).astype(np.uint8)
    return out, float(err.mean())

def box(im, w, h):
    return im.resize((w, h), Image.BOX)

jobs = [  # dosya, hedef ızgara (w,h), kırp (opsiyonel)
    ('scene_bazaar_1_square.png', (192, 108), None),
    ('scene_sultan_hani.png', (192, 96), (0, 0, 768, 384)),
    ('scene_galata.png', (192, 100), None),
    ('prt_local_emine.png', (64, 64), None),
    ('prt_rare_ozan.png', (64, 64), None),
    ('ene_bozkir_kurdu.png', (64, 64), None),
    ('ene_kadim_tas_bekci.png', (64, 64), None),
]
cell_h = 288
sheet_rows = []
for fn, (gw, gh), crop in jobs:
    im = Image.open(os.path.join(img_dir, fn)).convert('RGBA')
    if crop: im = im.crop(crop)
    bg = Image.new('RGBA', im.size, (200, 0, 200, 255))      # saydamlığı magenta ile göster
    flat = Image.alpha_composite(bg, im).convert('RGB')
    small = box(flat, gw, gh)
    arr = np.array(small)
    s32, e32 = snap(arr, P32)
    s46, e46 = snap(arr, P46)
    n32 = len(np.unique(s32.reshape(-1, 3), axis=0)); n46 = len(np.unique(s46.reshape(-1, 3), axis=0))
    print(f'{fn:28s} ızgara {gw}x{gh}  kutu-örnek renk={len(np.unique(arr.reshape(-1,3),axis=0)):5d} | D32: {n32:2d} renk ΔE={e32:4.1f} | birleşik46: {n46:2d} renk ΔE={e46:4.1f}')
    scale = max(1, cell_h // gh)
    def up(a): return Image.fromarray(a).resize((gw * scale, gh * scale), Image.NEAREST)
    o = flat.resize((int(flat.width * (gh * scale) / flat.height), gh * scale), Image.LANCZOS)
    row = [o, up(arr), up(s32), up(s46)]
    W = sum(r.width for r in row) + 8 * (len(row) + 1); Hh = max(r.height for r in row) + 16
    canvas = Image.new('RGB', (W, Hh), (30, 30, 30)); x = 8
    for r in row:
        canvas.paste(r, (x, 8)); x += r.width + 8
    sheet_rows.append(canvas)
W = max(r.width for r in sheet_rows); Ht = sum(r.height for r in sheet_rows)
sheet = Image.new('RGB', (W, Ht), (30, 30, 30)); y = 0
for r in sheet_rows:
    sheet.paste(r, (0, y)); y += r.height
sheet.save(out_p)
print('kaydedildi', out_p, sheet.size)
