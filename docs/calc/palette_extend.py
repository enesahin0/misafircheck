"""Düşük-renkli varlıklarda renk sayısı dağılımı + önerilen palet boşluk doldurucuları (OKLab).
Kullanım: python3 -I palette_extend.py <assets/images>
"""
import sys, glob, os, collections
import numpy as np
from PIL import Image
img_dir = sys.argv[1]
# (a) varlık başına renk sayısı (opak pikseller) — düşük-renkli kategoriler
cnt = collections.defaultdict(list)
for p in glob.glob(os.path.join(img_dir, '*.png')):
    cat = os.path.basename(p).split('_')[0]
    a = np.array(Image.open(p).convert('RGBA')); op = a[..., 3] >= 128
    n = len(np.unique(a[..., :3][op], axis=0))
    cnt[cat].append(n)
print('kategori  adet  medyan  p90  maks   (opak renk sayısı)')
for cat in ('ico','pet','chess','dama','ui','pebble','prop','veh','scene','bg','tab','ene','prt','map'):
    v = np.array(cnt[cat]); 
    if len(v): print(f'{cat:8s} {len(v):4d}  {np.median(v):6.0f} {np.percentile(v,90):5.0f} {v.max():6d}')
oldsc = [n for p, n in zip(sorted(glob.glob(os.path.join(img_dir,'scene_*.png'))), [0]*19)]  # yer tutucu
low_scene = []
for p in sorted(glob.glob(os.path.join(img_dir,'scene_c*.png'))):
    a = np.array(Image.open(p).convert('RGBA')); low_scene.append(len(np.unique(a[..., :3].reshape(-1,3), axis=0)))
print('eski yer tutucu sahneler (scene_craft/combat, 11 dosya) renk sayısı:', sorted(low_scene))

# (b) OKLab yardımcıları
def lin2srgb(x): return np.where(x <= 0.0031308, 12.92*x, 1.055*np.power(np.clip(x,0,None), 1/2.4)-0.055)
def srgb2lin(c): c = np.asarray(c)/255.0; return np.where(c <= 0.04045, c/12.92, ((c+0.055)/1.055)**2.4)
def to_oklab(rgb):
    r, g, b = srgb2lin(rgb)
    l = 0.4122214708*r + 0.5363325363*g + 0.0514459929*b
    m = 0.2119034982*r + 0.6806995451*g + 0.1073969566*b
    s = 0.0883024619*r + 0.2817188376*g + 0.6299787005*b
    l_, m_, s_ = np.cbrt(l), np.cbrt(m), np.cbrt(s)
    return np.array([0.2104542553*l_ + 0.7936177850*m_ - 0.0040720468*s_,
                     1.9779984951*l_ - 2.4285922050*m_ + 0.4505937099*s_,
                     0.0259040371*l_ + 0.7827717662*m_ - 0.8086757660*s_])
def from_oklch(L, C, h):
    a, b = C*np.cos(np.radians(h)), C*np.sin(np.radians(h))
    l_ = L + 0.3963377774*a + 0.2158037573*b
    m_ = L - 0.1055613458*a - 0.0638541728*b
    s_ = L - 0.0894841775*a - 1.2914855480*b
    l, m, s = l_**3, m_**3, s_**3
    r =  4.0767416621*l - 3.3077115913*m + 0.2309699292*s
    g = -1.2684380046*l + 2.6097574011*m - 0.3413193965*s
    bb = -0.0041960863*l - 0.7034186147*m + 1.7076147010*s
    rgb = lin2srgb(np.array([r, g, bb]))
    ok = bool(((rgb >= -0.002) & (rgb <= 1.002)).all())
    return '#%02X%02X%02X' % tuple(np.clip(np.round(rgb*255), 0, 255).astype(int)), ok
def lch(hexs):
    L, a, b = to_oklab(np.array([int(hexs[i:i+2], 16) for i in (1, 3, 5)], float))
    return L, float(np.hypot(a, b)), float(np.degrees(np.arctan2(b, a)) % 360)
print('\nÖnerilen boşluk doldurucular (OKLab; [L, C, h]):')
def show(name, hexs, L, C, h): 
    x, ok = from_oklch(L, C, h); print(f'  {name:14s} {x}  (taban {hexs}; L={L:.2f} C={C:.3f} h={h:.0f}°) gamut={"ok" if ok else "DIŞI"}')
bL, bC, bh = lch('#A64B32'); show('CLAY_LIGHT', '#A64B32', bL+0.13, bC*0.95, bh+4)
bL, bC, bh = lch('#84A94B'); show('OLIVE_HI', '#84A94B', bL+0.11, bC*0.9, bh-8)
cL, cC, ch = lch('#2572D1'); 
show('COBALT_DARK', '#2572D1', cL-0.20, cC*0.85, ch+6); show('COBALT_MID', '#2572D1', cL, cC, ch); show('COBALT_LIGHT', '#2572D1', cL+0.20, cC*0.65, ch-10)
print('  CYAN_HI        #A4E9F5  (varlıklardan)   FIRE_ORANGE #E5692E (varlıklardan)')
print('\nCilt rampları (3 adım: gölge/orta/ışık; mevcut = SKIN_* belge):')
for nm, Ls, Cs, hs in (('SKIN_PALE',(0.70,0.82,0.91),(0.060,0.055,0.045),(38,52,66)),
                       ('SKIN_OLIVE(belge)',None,None,None),
                       ('SKIN_BROWN',(0.43,0.56,0.69),(0.075,0.088,0.090),(42,50,58)),
                       ('SKIN_DEEP',(0.30,0.41,0.53),(0.055,0.070,0.080),(32,40,48))):
    if Ls is None: print(f'  {nm:18s} #A67556  #D4A37E  #ECC6A6'); continue
    xs = [from_oklch(L, C, h) for L, C, h in zip(Ls, Cs, hs)]
    print(f'  {nm:18s} ' + '  '.join(x for x, _ in xs) + ('' if all(o for _, o in xs) else '  (gamut dışı!)'))
