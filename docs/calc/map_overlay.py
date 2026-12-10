#!/usr/bin/env python3
"""map_overlay.py <imgdir> <regions_world.json> <outdir> : draw node hotspots over each region map + water-component map."""
import sys, os, json
import numpy as np
from PIL import Image, ImageDraw
imgdir, regjson, outdir = sys.argv[1:4]
os.makedirs(outdir, exist_ok=True)
d = json.load(open(regjson, encoding='utf-8'))
col = {'castle': (255, 0, 80), 'town': (255, 255, 0), 'inn': (0, 255, 255), 'village': (255, 255, 255)}
tiles = []
for r in d['regions']:
    fn = os.path.basename(r['mapAsset'])
    im = Image.open(os.path.join(imgdir, fn)).convert('RGB')
    W, H = im.size
    dr = ImageDraw.Draw(im)
    for n in r['nodes']:
        x, y = n['x']*W, n['y']*H
        c = col.get(n['kind'], (255, 255, 255))
        dr.ellipse((x-7, y-7, x+7, y+7), outline=(0, 0, 0), width=4)
        dr.ellipse((x-7, y-7, x+7, y+7), outline=c, width=2)
        dr.text((x+9, y-6), n['name'].split()[0], fill=(0, 0, 0))
        dr.text((x+8, y-7), n['name'].split()[0], fill=c)
    tiles.append((r['id'], im))
cw, ch = 448, 700
S = Image.new('RGB', (cw*3, ch*2+16), (30, 30, 30))
dd = ImageDraw.Draw(S)
for i, (rid, im) in enumerate(tiles):
    S.paste(im, ((i % 3)*cw, (i//3)*ch+16))
    dd.text(((i % 3)*cw+4, (i//3)*ch+2), rid, fill=(255, 255, 255))
S.save(os.path.join(outdir, 'map_nodes_overlay.png')); print(S.size)
