"""src/ parçalarından index.html (bütün oyunlar) ve tek/<oyun>.html (her oyun ayrı) üretir."""
from pathlib import Path

root = Path(__file__).parent
src = root / "src"
read = lambda n: (src / n).read_text(encoding="utf-8")
css = read("style.css") + read("theme.css")
FONTS = ("https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,900&family=Alfa+Slab+One&family=Rye"
         "&family=Baloo+2:wght@500;800&family=Cinzel:wght@700;900&family=Rakkas&family=Marcellus&family=Fredoka:wght@500;700"
         "&family=Courier+Prime:wght@400;700&display=swap")
GAMES = {"semt": "Semt Kapışması", "ray": "Demir Ağlar", "koloni": "Yeni Ada", "sefer": "Ada Seferi",
         "carsi": "Usta Çarşısı", "cini": "Çini Ustası", "renk": "Renk Yağmuru", "konak": "Konak Sırrı"}
BOOT = """
window.claude?.hot?.snapshot(() => cur && cur.s ? { id: cur.g.id, s: cur.s } : {});
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data);
"""


def page(title, games, desc):
    js = "\n".join(read(f"{n}.js") for n in ["core", "fx", "art", "identity", *[m for g in games for m in (["semt3d", g] if g == "semt" else [g])]]) + BOOT
    three = (root / "vendor" / "three.min.js").read_text(encoding="utf-8") if "semt" in games else ""  # three.js, MIT
    return f"""<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>{title}</title>
<meta name="claude:search" content="{desc}">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
<link rel="stylesheet" href="{FONTS}">
<style>
{css}</style>
</head>
<body>
<div id="app"></div>
<script>
{three}</script>
<script>
{js}</script>
</body>
</html>
"""


html = page("Kutu Kutu", list(GAMES), "Kutu Kutu is a Turkish-language collection of eight original board games played on a phone against bots. Each game has its own art, theme, sounds and guide: property trading, route building, resource gathering, area control, engine building, tile patterns, card shedding and detective deduction.")
(root / "index.html").write_text(html, encoding="utf-8")
(root / "tek").mkdir(exist_ok=True)
for gid, name in GAMES.items():
    (root / "tek" / f"{gid}.html").write_text(page(name, [gid], f"{name} is an original Turkish-language board game played on a phone against bots."), encoding="utf-8")
print(len(html), "bayt,", len(GAMES), "tek oyun dosyası")
