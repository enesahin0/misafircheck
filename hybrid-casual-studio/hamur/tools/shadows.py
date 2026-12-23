"""Gives the pictures of buttons, signs, the clock and the oven a soft shadow made from their own outline.
The rendered shadows ended at the edge of the picture and looked like boxes. Can be run again and again.
python3 hamur/tools/shadows.py [source folder]"""
import sys, pathlib
import numpy as np
from PIL import Image, ImageFilter
ART = pathlib.Path(__file__).parent.parent / 'src/art'; SRC = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ART
# name: size of the shadow as a part of the smaller side of the picture
JOBS = {'red': .06, 'cream': .06, 'mint': .06, 'sign': .07, 'signg': .07, 'pill': .07, 'board': .03, 'disc_c': .055, 'disc_r': .055, 'tm_body': .034, 'ov_body': .03, 'rnd_gear': .045, 'rnd_shop': .045, 'play_tr': .045, 'play_en': .045, 'tray': .03, 'tabela0': .028, 'tabela2': .028, 'title': .035,
        'br_pogaca': .035, 'br_simit': .035, 'br_baget': .035, 'br_kruvasan': .035, 'br_corek': .035, 'br_pide': .035, 'br_ekmek': .035, 'br_ev': .035, 'bowl4': .035}
blur = lambda m, s: np.asarray(Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(s)), dtype=float) / 255
def move(m, dx, dy):
    o = np.zeros_like(m); h, w = m.shape; o[dy:, dx:] = m[:h - dy, :w - dx]; return o
for name, k in JOBS.items():
    im = np.asarray(Image.open(SRC / f'{name}.webp').convert('RGBA')).astype(float); a = im[..., 3] / 255; h, w = a.shape; u = k * min(h, w)
    rgb = im[..., :3].copy(); lum = rgb @ [.3, .59, .11]; solid = a > .985
    o = np.where(solid, 1, np.clip((a - .74) / .24, 0, 1) * np.clip((lum - 40) / 40, 0, 1)); o = np.where(blur(o, .8) < .999, np.minimum(1, blur(o, .7) * 1.06), 1)  # deep black that is not solid is old shadow
    for _ in range(4):  # the rim of the object takes the colour of what lies next to it, not of the old shadow
        s = np.zeros((h, w, 3)); n = np.zeros((h, w))
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)): q = np.roll(solid, (dy, dx), (0, 1)); s += np.roll(rgb, (dy, dx), (0, 1)) * q[..., None]; n += q
        new = ~solid & (n > 0); rgb[new] = s[new] / n[new][:, None]; solid = solid | new
    d = max(1, round(u * .62)); far = blur(move(o, d, round(d * 1.15)), u * .85); near = blur(move(o, max(1, d // 3), max(1, d // 2)), max(.8, u * .28)); sh = 1 - (1 - .40 * far) * (1 - .30 * near)
    y, x = np.mgrid[0:h, 0:w]; e = np.minimum.reduce([x, y, w - 1 - x, h - 1 - y]) / max(2., u * .5); sh *= np.clip(e, 0, 1)
    A = o + sh * (1 - o); C = (rgb * o[..., None] + np.array([64, 22, 8.]) * (sh * (1 - o))[..., None]) / np.maximum(A, 1e-4)[..., None]
    Image.fromarray(np.dstack([np.clip(C, 0, 255), A * 255]).round().astype('uint8')).save(ART / f'{name}.webp', quality=90, method=6)
