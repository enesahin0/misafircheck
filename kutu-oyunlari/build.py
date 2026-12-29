"""src/ altındaki parçaları tek bir index.html dosyasında birleştirir."""
from pathlib import Path

src = Path(__file__).parent / "src"
css = (src / "style.css").read_text(encoding="utf-8")
names = ["core", "fx", "semt", "ray", "koloni", "sefer", "carsi", "cini", "renk", "konak"]
js = "\n".join((src / f"{n}.js").read_text(encoding="utf-8") for n in names)
js += """
window.claude?.hot?.snapshot(() => cur ? { id: cur.g.id, s: cur.s } : {});
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data);
"""
html = f"""<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Kutu Kutu</title>
<meta name="claude:search" content="Kutu Kutu is a Turkish-language collection of eight original board games played on a phone against bots, with a guided first turn. Genres: property trading, route building, resource gathering, area control, engine building, tile patterns, card shedding and detective deduction.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,900&display=swap">
<style>
{css}</style>
</head>
<body>
<div id="app"></div>
<script>
{js}</script>
</body>
</html>
"""
(Path(__file__).parent / "index.html").write_text(html, encoding="utf-8")
print(len(html), "bayt")
