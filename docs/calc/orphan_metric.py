"""Yetim piksel (4 komşusunun hepsinden farklı renkte olan piksel) oranı: benek/gürültü ölçüsü.
Kullanım: python3 -I orphan_metric.py <GORSEL-REHBER.md> <anatolia_palette.dart> <assets/images>
Karşılaştırma: yerli-ızgara ikon/yoldaş/eski sahne (referans) ↔ kutu-örnekleme + palet kilidi sonuçları.
"""
import sys, re, os, glob
import numpy as np
from PIL import Image
doc_p, dart_p, img_dir = sys.argv[1:4]
doc = open(doc_p, encoding='utf-8').read(); src = open(dart_p, encoding='utf-8').read()
sec = doc[doc.index('## 1. Kilitli'):doc.index('## 2. Çözünürlük')]
d32 = [h.upper() for _, h in re.findall(r'\| `([A-Z_]+)` \| `#([0-9A-Fa-f]{6})`', sec)]
a3 = [hx[2:].upper() for _, hx in re.findall(r'static const (\w+)\s*=\s*Color\(0x([0-9A-Fa-f]{8})\)', src)]
def lin(c):
    c = np.asarray(c, float)/255.0
    return np.where(c <= 0.04045, c/12.92, ((c+0.055)/1.055)**2.4)
def lab(rgb):
    M = np.array([[0.4124564,0.3575761,0.1804375],[0.2126729,0.7151522,0.0721750],[0.0193339,0.1191920,0.9503041]])
    xyz = lin(rgb) @ M.T / np.array([0.95047,1.0,1.08883])
    f = np.where(xyz > 216/24389, np.cbrt(xyz), (24389/27*xyz+16)/116)
    return np.stack([116*f[...,1]-16, 500*(f[...,0]-f[...,1]), 200*(f[...,1]-f[...,2])], -1)
H = lambda h: np.array([int(h[i:i+2],16) for i in (0,2,4)], float)
P32 = np.array([H(h) for h in d32]); keep = list(a3)
for h in d32:
    if min(np.linalg.norm(lab(H(h))-lab(H(k))) for k in keep) > 8: keep.append(h)
P46 = np.array([H(h) for h in keep])
def snap(rgb, pal):
    flat = rgb.reshape(-1,3); u, inv = np.unique(flat, axis=0, return_inverse=True)
    j = ((lab(u)[:,None,:]-lab(pal)[None])**2).sum(-1).argmin(1)
    return pal[j][inv.ravel()].reshape(rgb.shape).astype(np.uint8)
def orphan(rgb, mask=None):
    k = (rgb[...,0].astype(np.int32)<<16)|(rgb[...,1].astype(np.int32)<<8)|rgb[...,2].astype(np.int32)
    c = k[1:-1,1:-1]
    diff = (c!=k[:-2,1:-1])&(c!=k[2:,1:-1])&(c!=k[1:-1,:-2])&(c!=k[1:-1,2:])
    if mask is not None:
        m = mask[1:-1,1:-1]&mask[:-2,1:-1]&mask[2:,1:-1]&mask[1:-1,:-2]&mask[1:-1,2:]
        return float(diff[m].mean()) if m.any() else float('nan')
    return float(diff.mean())
def load(fn, stride=1, crop=None):
    im = Image.open(os.path.join(img_dir, fn)).convert('RGBA')
    if crop: im = im.crop(crop)
    a = np.array(im)
    if stride>1: a = a[stride//2::stride, stride//2::stride]
    return a
res = {}
# referans: yerli ızgara
res['ico (yerli 32×32, 4× depolu)'] = np.nanmean([orphan(a[...,:3], a[...,3]>=128) for a in (load(os.path.basename(f), 4) for f in sorted(glob.glob(os.path.join(img_dir,'ico_*.png'))) if Image.open(f).size==(128,128))])
res['pet (yerli 32×32, 4× depolu)'] = np.nanmean([orphan(a[...,:3], a[...,3]>=128) for a in (load(os.path.basename(f), 4) for f in sorted(glob.glob(os.path.join(img_dir,'pet_*.png'))))])
res['eski sahne (yerli 256×128, 3× depolu)'] = np.nanmean([orphan(load(os.path.basename(f),3)[...,:3]) for f in sorted(glob.glob(os.path.join(img_dir,'scene_craft_*.png')))+sorted(glob.glob(os.path.join(img_dir,'scene_combat_*.png')))])
jobs = [('scene_bazaar_1_square.png',(192,108),None),('scene_sultan_hani.png',(192,96),(0,0,768,384)),('scene_galata.png',(192,100),None),
        ('prt_local_emine.png',(64,64),None),('prt_rare_ozan.png',(64,64),None),('ene_bozkir_kurdu.png',(64,64),None),('ene_kadim_tas_bekci.png',(64,64),None)]
rows = []
for fn,(gw,gh),crop in jobs:
    im = Image.open(os.path.join(img_dir,fn)).convert('RGBA')
    if crop: im = im.crop(crop)
    a = np.array(im.resize((gw,gh), Image.BOX))
    mask = a[...,3]>=128
    rgb = a[...,:3]
    rows.append((fn, orphan(rgb,mask), orphan(snap(rgb,P32),mask), orphan(snap(rgb,P46),mask),
                 float(np.sqrt(((lab(rgb[mask].astype(float))-lab(snap(rgb,P32)[mask].astype(float)))**2).sum(-1)).mean()),
                 float(np.sqrt(((lab(rgb[mask].astype(float))-lab(snap(rgb,P46)[mask].astype(float)))**2).sum(-1)).mean())))
for k,v in res.items(): print(f'{k:40s} yetim piksel oranı = {v*100:5.2f}%')
print('\ndosya                         kutu-örnek  D32-kilit  46-kilit   | ΔE(D32)  ΔE(46)  (yalnız opak pikseller)')
for fn,o0,o1,o2,e1,e2 in rows: print(f'{fn:28s}  {o0*100:6.2f}%   {o1*100:6.2f}%   {o2*100:6.2f}%   |  {e1:5.1f}   {e2:5.1f}')
