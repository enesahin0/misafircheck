#!/usr/bin/env python3
"""gen_palette_json.py <rapor.md> <çıktı.json>
Rapor §9.2.2 tablosundan ANATOLIA-SUN-64 ana paletini ve §9.7.2'den bölge/DLC uzantılarını okuyup
`assets/palette/anatolia_sun.json` önerisini üretir; sayı ve biçim denetimi yapar."""
import sys, re, json, collections

_a = sys.argv[1:]
if len(_a) == 2:            # <rapor.md> <çıktı.json>
    p09a = p09c = _a[0]
    out = _a[1]
else:                       # <p09a.md> <p09c.md> <çıktı.json> (parça dosyaları)
    p09a, p09c, out = _a[0:3]
HEX = re.compile(r"#([0-9A-Fa-f]{6})\b")

# --- ana palet ---------------------------------------------------------------------------
rows = []
inside = False
for line in open(p09a, encoding="utf-8"):
    if line.startswith("| Rampa | Adımlar"):
        inside = True
        continue
    if inside:
        if not line.startswith("|"):
            break
        if line.startswith("|---"):
            continue
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        rows.append(cells)

KEY = {
    "NÖTR": "NOTR", "AHŞAP (bal)": "AHSAP", "AHŞAP-SÖNÜK": "AHSAP_SONUK", "KIZIL TOPRAK": "KIZIL_TOPRAK",
    "SAFRAN/ALTIN": "SAFRAN", "PARŞÖMEN/FİLDİŞİ": "PARSOMEN", "ZEYTİN (doğa)": "ZEYTIN",
    "ZÜMRÜT (canlı)": "ZUMRUT", "NAR/MERCAN": "NAR", "ATEŞ": "ATES", "TURKUAZ (İznik)": "TURKUAZ",
    "**KOBALT (yeni)**": "KOBALT", "MOR": "MOR", "ÇELİK/TAŞ": "CELIK", "**CİLT ×4 (yeni 3)**": "CILT",
}
ramps = collections.OrderedDict()
for cells in rows:
    name = cells[0]
    hexes = ["#" + h.upper() for h in HEX.findall(cells[1])]
    key = KEY.get(name)
    if key is None:
        raise SystemExit(f"bilinmeyen rampa: {name}")
    if key == "CILT":
        assert len(hexes) == 12, len(hexes)
        for tag, i in (("ACIK", 0), ("BUGDAY", 3), ("BAL_KAHVE", 6), ("KOYU", 9)):
            ramps["CILT_" + tag] = hexes[i:i + 3]
    else:
        ramps[key] = hexes

all_hex = [h for v in ramps.values() for h in v]
assert len(all_hex) == 62, f"62 renk beklenirdi: {len(all_hex)}"
assert len(set(all_hex)) == len(all_hex), "yinelenen renk: " + str([h for h, c in collections.Counter(all_hex).items() if c > 1])

# --- uzantılar -------------------------------------------------------------------------------
ext = collections.OrderedDict()
ext["akdeniz"] = ["#F78CA7"]  # gül pembesi (§9.7.2, bölge 6)
names = {"Karadeniz'in Gölgesi": "dlc_karadeniz", "Şahmaran'ın Bahçesi": "dlc_sahmaran",
         "İstanbul'un Hayaleti": "dlc_istanbul", "Gökten Düşen: Kızıl Krater": "dlc_krater"}
for line in open(p09c, encoding="utf-8"):
    m = re.match(r"^\| \*\*(.+?)\*\* \|", line)
    if m and m.group(1) in names:
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        hexes = ["#" + h.upper() for h in HEX.findall(cells[2])]
        ext[names[m.group(1)]] = hexes
assert set(ext) == {"akdeniz", *names.values()}, list(ext)
for k, v in ext.items():
    assert 1 <= len(v) <= 8, (k, len(v))

doc = collections.OrderedDict()
doc["name"] = "ANATOLIA-SUN-64"
doc["version"] = 1
doc["outline"] = "#2E160B"
doc["outline_deep"] = "#1A120E"
doc["ramps"] = ramps
doc["reserved_slots"] = 2
doc["region_ext"] = ext
doc["rules"] = {"max_region_ext": 8, "max_colors_per_scene": 40}
text = json.dumps(doc, ensure_ascii=False, indent=2)
# kısa renk dizilerini tek satıra topla (okunabilirlik)
text = re.sub(r'\[\s+("#[0-9A-F]{6}"(?:,\s+"#[0-9A-F]{6}")*)\s+\]',
              lambda m: "[" + re.sub(r"\s+", " ", m.group(1)) + "]", text)
assert json.loads(text) == json.loads(json.dumps(doc)), "biçimleme veriyi bozdu"
open(out, "w", encoding="utf-8").write(text + "\n")
print("renk:", len(all_hex), "rampa:", len(ramps), "uzantı kümeleri:", {k: len(v) for k, v in ext.items()})
