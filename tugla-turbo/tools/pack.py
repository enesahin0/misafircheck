"""İndirilen/üretilen ham varlıkları oyunun kullandığı hale getirir.
python3 tools/pack.py <çalışma klasörü>   (assets/tex, assets/sky, out/ içeren)"""
import sys, json, base64, os
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
W = sys.argv[1]; ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
A, D = f'{ROOT}/assets', f'{ROOT}/data'
for k in ['vadi', 'kir', 'orman', 'kiyi', 'gecit']:
    im = Image.open(f'{W}/assets/sky/{k}_full.jpg').convert('RGB').resize((4096, 2048), Image.LANCZOS)
    im.crop((0, 0, 4096, 1152)).save(f'{A}/sky_{k}.jpg', quality=84, optimize=True)
    Image.open(f'{D}/{k}_l.png').convert('RGB').save(f'{D}/{k}_l.jpg', quality=90, subsampling=0)
    os.remove(f'{D}/{k}_l.png')
    j = json.load(open(f'{D}/{k}.json'))
    hp = np.array(Image.open(f'{D}/{k}_h.png'), np.uint16)
    q = (hp[:, :, 0] << 8 | hp[:, :, 1]).astype('<u2')
    j['h'] = base64.b64encode(q.tobytes()).decode()
    json.dump(j, open(f'{D}/{k}.json', 'w'), separators=(',', ':'))
    os.remove(f'{D}/{k}_h.png')
for out, src in [('grass', 'aerial_grass_rock'), ('cliff', 'aerial_rocks_02'), ('soil', 'grass_ground'), ('asphalt', 'asphalt_02'), ('gravel', 'rocky_trail')]:
    Image.open(f'{W}/assets/tex/{src}.jpg').convert('RGB').resize((1024, 1024), Image.LANCZOS).save(f'{A}/{out}.jpg', quality=86)
Image.open(f'{W}/out/veg.png').save(f'{A}/veg.png', optimize=True)
veg = json.load(open(f'{W}/out/veg.json'))
rocks = json.load(open(f'{W}/out/rocks.json'))
Image.open(f'{W}/out/rock0.png').convert('RGB').resize((512, 512)).save(f'{A}/rock.jpg', quality=88)
json.dump(dict(veg=veg, rocks=rocks[:3]), open(f'{D}/models.json', 'w'), separators=(',', ':'))
