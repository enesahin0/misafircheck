#!/usr/bin/env python3
"""Tek sayfa hikâye PDF'i için HTML üretir: yazı tiplerini kopyalar, mühür SVG'sini çizer, şablonu doldurur."""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
FONT_DIR = os.path.join(HERE, "fonts")


def _fontlar():
    """Ortak yazı tipi modülünü yoldan yükler (python -I, kardeş dizinleri sys.path'e eklemez)."""
    import importlib.util
    spec = importlib.util.spec_from_file_location("fontlar", os.path.join(HERE, "..", "fontlar.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def fonts_css():
    return _fontlar().fonts_css(FONT_DIR)


def seal_svg():
    cx = cy = 50.0
    r = 35.0
    slot = 360.0 / 7.0
    gap = 6.0

    def pt(rad, deg):
        a = math.radians(deg)
        return cx + rad * math.cos(a), cy + rad * math.sin(a)

    arcs, nums = [], []
    roman = ["I", "II", "III", "IV", "V", "VI"]
    for k in range(1, 7):
        c = -90.0 + slot * k
        a0 = c - slot / 2 + gap / 2
        a1 = c + slot / 2 - gap / 2
        x0, y0 = pt(r, a0)
        x1, y1 = pt(r, a1)
        arcs.append(
            f'<path d="M{x0:.2f} {y0:.2f} A{r} {r} 0 0 1 {x1:.2f} {y1:.2f}" fill="none" '
            f'stroke="#d8a23a" stroke-width="8" stroke-linecap="butt"/>'
        )
        tx, ty = pt(r, c)
        nums.append(
            f'<text x="{tx:.2f}" y="{ty:.2f}" text-anchor="middle" dominant-baseline="central" '
            f'font-family="Fraunces, Georgia, serif" font-weight="700" font-size="4.3" fill="#101530">{roman[k-1]}</text>'
        )

    ticks = []
    for i in range(16):
        a = math.radians(i * 22.5 - 90)
        r0, r1 = (19.2, 21.2) if i % 4 else (17.6, 21.2)
        ticks.append(
            f'<line x1="{cx + r0*math.cos(a):.2f}" y1="{cy + r0*math.sin(a):.2f}" '
            f'x2="{cx + r1*math.cos(a):.2f}" y2="{cy + r1*math.sin(a):.2f}" stroke="#d8a23a" stroke-width="{.55 if i % 4 == 0 else .3}" opacity=".85"/>'
        )

    return f"""<svg class="seal" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs><radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#d8a23a" stop-opacity=".30"/><stop offset="1" stop-color="#d8a23a" stop-opacity="0"/></radialGradient></defs>
<circle cx="50" cy="50" r="50" fill="url(#glow)"/>
<circle cx="50" cy="50" r="46.6" fill="none" stroke="#d8a23a" stroke-width=".5" opacity=".85"/>
<circle cx="50" cy="50" r="44.2" fill="none" stroke="#d8a23a" stroke-width=".8" stroke-dasharray=".5 1.5" opacity=".75"/>
{''.join(arcs)}
{''.join(nums)}
<circle cx="50" cy="50" r="28.6" fill="none" stroke="#d8a23a" stroke-width=".3" stroke-dasharray="1 1.4" opacity=".55"/>
<circle cx="50" cy="15" r="5.6" fill="none" stroke="#efd493" stroke-width=".5" stroke-dasharray="1.1 1.1"/>
<circle cx="50" cy="15" r="3.1" fill="#c8392e"/>
<circle cx="50" cy="50" r="22" fill="#0b0f24" stroke="#d8a23a" stroke-width=".7"/>
{''.join(ticks)}
<polygon points="50,29.5 54.2,50 45.8,50" fill="#c8392e"/>
<polygon points="50,70.5 54.2,50 45.8,50" fill="#f6efdf"/>
<circle cx="50" cy="50" r="2.3" fill="#d8a23a"/>
<circle cx="50" cy="50" r=".9" fill="#0b0f24"/>
</svg>"""


def main():
    tpl = open(os.path.join(HERE, "template.html"), encoding="utf-8").read()
    html = tpl.replace("{{FONTS}}", fonts_css()).replace("{{SEAL}}", seal_svg())
    out = os.path.join(HERE, "onepager.html")
    open(out, "w", encoding="utf-8").write(html)
    print("yazıldı:", out, len(html), "bayt")


if __name__ == "__main__":
    main()
