#!/usr/bin/env python3
"""set_sheets.py <imgdir> <audit_csv> <outdir>  -> contact sheets for the set-cohesion section."""
import sys, os, csv
from PIL import Image, ImageDraw
imgdir, csvp, outdir = sys.argv[1:4]
os.makedirs(outdir, exist_ok=True)
rows = {r['file']: r for r in csv.DictReader(open(csvp, encoding='utf-8'))}

def sheet(files, out, cell, cols, label_fn, bg=(40, 40, 46), nearest=False):
    rowsn = (len(files)+cols-1)//cols
    S = Image.new('RGB', (cols*cell, rowsn*(cell+30)), bg)
    d = ImageDraw.Draw(S)
    for i, f in enumerate(files):
        im = Image.open(os.path.join(imgdir, f)).convert('RGBA')
        sc = min((cell-8)/im.width, (cell-8)/im.height)
        nw, nh = max(1, int(im.width*sc)), max(1, int(im.height*sc))
        im = im.resize((nw, nh), Image.NEAREST if (nearest or im.width <= 64) else Image.LANCZOS)
        x = (i % cols)*cell + (cell-nw)//2
        y = (i//cols)*(cell+30) + 2
        S.paste(im, (x, y), im)
        t = label_fn(f)
        d.text(((i % cols)*cell+3, (i//cols)*(cell+30)+cell+2), t[0], fill=(255, 255, 255))
        d.text(((i % cols)*cell+3, (i//cols)*(cell+30)+cell+14), t[1], fill=(190, 190, 120))
    S.save(os.path.join(outdir, out))
    print(out, S.size)

prt = sorted(f for f in rows if f.startswith('prt_') and not f.endswith('_blink.png'))
small = [f for f in prt if rows[f]['w'] == '160']
big = [f for f in prt if rows[f]['w'] == '256']
lab = lambda f: (f[4:-4], f"{rows[f]['w']}px c={int(rows[f]['uniq'])//1000}k spk={rows[f]['speckle']}")
sheet(small + big, 'set_audit_portraits.png', 160, 7, lab)

ene = sorted(f for f in rows if f.startswith('ene_'))
veh = sorted(f for f in rows if f.startswith('veh_'))
tab = sorted(f for f in rows if f.startswith('tab_'))
pet = sorted(f for f in rows if f.startswith('pet_'))[:8]
lab2 = lambda f: (f[:-4], f"{rows[f]['w']}x{rows[f]['h']} c={rows[f]['uniq']} spk={rows[f]['speckle']}")
sheet(ene + tab + veh, 'set_audit_enemy_tab_veh.png', 128, 10, lab2)

ico = sorted((f for f in rows if f.startswith('ico_')), key=lambda f: int(rows[f]['uniq']))
sheet(ico[-18:], 'set_audit_icons_noisy.png', 96, 9, lab2, nearest=True)
sheet(ico[:18], 'set_audit_icons_clean.png', 96, 9, lab2, nearest=True)
