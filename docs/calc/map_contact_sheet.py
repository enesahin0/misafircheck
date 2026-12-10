import sys, os
from PIL import Image, ImageDraw
src = sys.argv[1]; out = sys.argv[2]
names = sorted(f for f in os.listdir(src) if f.startswith('map_') and f.endswith('.png'))
W, H = 300, 230
cols = 4
rows = (len(names)+cols-1)//cols
sheet = Image.new('RGB', (cols*W, rows*(H+18)), (30,30,30))
d = ImageDraw.Draw(sheet)
for i, n in enumerate(names):
    im = Image.open(os.path.join(src, n)).convert('RGB')
    im.thumbnail((W-6, H-6), Image.NEAREST if im.width<700 else Image.LANCZOS)
    x = (i%cols)*W + 3; y = (i//cols)*(H+18) + 3
    sheet.paste(im, (x, y+16))
    d.text((x, y), n.replace('map_','').replace('.png',''), fill=(255,255,255))
sheet.save(out)
print(len(names), sheet.size)
