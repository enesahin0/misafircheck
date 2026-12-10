"""Kayıplı WebP (q85/q90) için PSNR ölçümü — örnek dosyalar. Kullanım: python3 -I webp_psnr.py <assets/images>"""
import sys, os, io, math
from PIL import Image
try:
    import numpy as np
except Exception as e:
    print("numpy yok:", e); sys.exit(1)
root = sys.argv[1]
names = ["prt_local_emine.png","prt_rare_ozan.png","ene_bozkir_kurdu.png","ene_kadim_tas_bekci.png",
         "scene_sultan_hani.png","scene_galata.png","map_anatolia_overworld_a3.png","bg_kingdom_panorama_8bit.png"]
def psnr(a,b):
    mse=((a.astype('float64')-b.astype('float64'))**2).mean()
    return 99.0 if mse==0 else 10*math.log10(255*255/mse)
print(f"{'dosya':34s} {'q':>3s} {'boyut KB':>9s} {'PSNR dB':>8s} {'maks.ΔRGB':>9s}")
for fn in names:
    p=os.path.join(root,fn)
    if not os.path.exists(p): print(fn,"yok"); continue
    im=Image.open(p).convert('RGBA'); a=np.asarray(im)
    for q in (80,85,90,95):
        b=io.BytesIO(); im.save(b,'WEBP',quality=q,method=6); b.seek(0)
        d=np.asarray(Image.open(b).convert('RGBA'))
        m=a[...,3]>0
        rgb_a=a[...,:3][m]; rgb_d=d[...,:3][m]
        print(f"{fn:34s} {q:3d} {b.getbuffer().nbytes/1e3:9.0f} {psnr(rgb_a,rgb_d):8.1f} {int(abs(rgb_a.astype(int)-rgb_d.astype(int)).max()):9d}")
