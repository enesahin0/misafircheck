"""semt-ornek.png içinden oyunda kullanılan parçaları keser ve src/semt_assets.js üretir."""
import base64, io
from pathlib import Path
from PIL import Image, ImageDraw

here = Path(__file__).parent
im = Image.open(here / "semt-ornek.png").convert("RGB")


def uri(img, fmt="JPEG"):
    b = io.BytesIO()
    img.save(b, fmt, **({"quality": 86} if fmt != "PNG" else {}))
    return f"data:image/{fmt.lower()};base64," + base64.b64encode(b.getvalue()).decode()


parts = {}
for name, (x, y, r) in {"p0": (113, 196, 73), "p1": (113, 386, 71), "p2": (113, 607, 72)}.items():
    parts[name] = uri(im.crop((x - r, y - r, x + r, y + r)))
# ortadaki şehir: baklava biçiminde, dışı saydam
box = (322, 182, 1014, 628)
poly = [(340, 398), (572, 276), (598, 240), (640, 224), (648, 188), (682, 188), (696, 228), (738, 244), (766, 272), (994, 394), (668, 610)]
city = im.crop(box).convert("RGBA")
mask = Image.new("L", city.size, 0)
ImageDraw.Draw(mask).polygon([(x - box[0], y - box[1]) for x, y in poly], fill=255)
city.putalpha(mask)
parts["city"] = uri(city, "WEBP")
parts["logo"] = uri(im.crop((546, 10, 800, 108)))
for i, b in enumerate([(1083, 154, 1290, 364), (612, 214, 732, 312), (380, 305, 540, 439), (650, 345, 820, 488), (806, 300, 940, 412), (525, 470, 705, 620)]):
    parts[f"card{i}"] = uri(im.crop(b))
(here.parent / "src" / "semt_assets.js").write_text("const IMG = " + repr(parts).replace("'", '"') + ";\n")
