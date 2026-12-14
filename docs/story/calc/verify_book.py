# -*- coding: utf-8 -*-
"""Birleşik Hikâye Kitabı denetimi.

Kullanım:  python3 -I verify_book.py <kitap.md> <out_dizini> <parts_dizini>
Çıkış kodu: HATA varsa 1, yoksa 0 (UYARI çıkış kodunu değiştirmez).

Ne denetler (hepsi *biçim ve iç tutarlılık*; içeriğin doğruluğunu ya da kalitesini ölçmez):
  B01 yer tutucu kalmadı · B02 bölüm sırası ve çapalar · B03 içindekiler bağlantıları · B04 tablo sütun sayıları
  B05 kod blokları ve JSON geçerliliği · B06 bağlantı sözdizimi (parantez dengesi, yazım hatası alan adları)
  B07 S17–S19’da yeni (başka yerde geçmeyen) dış kaynak yok · B08 §-başvuruları gerçek başlıklara çıkıyor
  B09 kişisel veri / sır / model adı taraması · B10 §17.7’deki damla uzunluğu iddiası yeniden hesaplanır
  B11 eskimiş ifadeler · B12 63 Perde kartı + 9 Kısım künyesi · B13 dosya/betik adı başvuruları
  B14 JSON veri dosyaları geçerli · B15 kaynakça tablosu = gövdedeki bağlantılar
"""
import glob
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from sd_links import iter_links  # noqa: E402

if len(sys.argv) != 4:
    print(__doc__)
    sys.exit(2)
BOOK, OUT, PARTS = sys.argv[1:4]
text = open(BOOK, encoding="utf-8").read()
lines = text.split("\n")
res = []  # (kod, başlık, durum, ayrıntı)


def rec(code, title, ok, detail="", warn=False):
    res.append((code, title, "OK" if ok else ("UYARI" if warn else "HATA"), detail))


HEAD = re.compile(r"^(#{2,4})\s+(\d+(?:\.\d+){0,3})\.?\s+(.*)$")
heads = []  # (satır, seviye, numara, başlık)
for i, ln in enumerate(lines):
    m = HEAD.match(ln)
    if m:
        heads.append((i + 1, len(m.group(1)), m.group(2), m.group(3)))
head_nums = [h[2] for h in heads]

# kod bloklarının içi (başlık/§ taramasında yok sayılır)
in_fence = []
f = False
for ln in lines:
    if ln.lstrip().startswith("```"):
        f = not f
        in_fence.append(True)
    else:
        in_fence.append(f)

# ---------------------------------------------------------------- B01
ALLOWED_LIT = ["{{VAL}}", "{{GEN}}", "{{VAL:anahtar}}", "{{VAL:…}}", "{{GEN:…}}"]
probe = text
for a in ALLOWED_LIT:
    probe = probe.replace(a, "")
left = [m.start() for m in re.finditer(r"\{\{|\}\}", probe)]
rec("B01", "Çözülmemiş {{…}} yer tutucu kalmadı (S21’deki bilerek yazılmış örnekler hariç)", not left,
    "" if not left else probe[max(0, left[0] - 40): left[0] + 60].replace("\n", " "))

# ---------------------------------------------------------------- B02
tops = [h for h in heads if h[1] == 2]
nums = [int(h[2].split(".")[0]) for h in tops]
anch = re.findall(r'<a id="(s\d+)"></a>', text)
ok_seq = nums == list(range(0, len(nums)))
ok_anch = sorted(anch, key=lambda s: int(s[1:])) == ["s%d" % n for n in nums] and len(set(anch)) == len(anch)
dups = [n for n in set(head_nums) if head_nums.count(n) > 1]
rec("B02", "## N. bölümleri 0…%d ardışık, her biri benzersiz çapaya sahip, başlık numarası tekrarı yok" % (len(nums) - 1),
    ok_seq and ok_anch and not dups, "bölüm=%d çapa=%d tekrar=%s" % (len(nums), len(anch), sorted(dups)[:6]))

# ---------------------------------------------------------------- B03
toc_targets = re.findall(r"\]\(#(s\d+)\)", text)
miss = [t for t in toc_targets if t not in anch]
rec("B03", "İçindekiler: her bağlantının çapası var, her bölüm listede", not miss and sorted(set(toc_targets), key=lambda s: int(s[1:])) == sorted(anch, key=lambda s: int(s[1:])),
    "bağlantı=%d eksik=%s" % (len(toc_targets), miss[:6]))


# ---------------------------------------------------------------- B04
def split_cells(row):
    row = row.strip()
    if row.startswith("|"):
        row = row[1:]
    if row.endswith("|") and not row.endswith("\\|"):
        row = row[:-1]
    return re.split(r"(?<!\\)\|", row)


bad_tab = []
ntab = 0
i = 0
while i < len(lines):
    if lines[i].lstrip().startswith("|") and not in_fence[i]:
        j = i
        while j < len(lines) and lines[j].lstrip().startswith("|") and not in_fence[j]:
            j += 1
        blk = lines[i:j]
        if len(blk) >= 2 and re.match(r"^\s*\|?\s*:?-{3,}", blk[1]):
            ntab += 1
            w = len(split_cells(blk[0]))
            for k, r in enumerate(blk):
                if len(split_cells(r)) != w:
                    bad_tab.append((i + k + 1, w, len(split_cells(r))))
                    break
        i = j
    else:
        i += 1
rec("B04", "Tüm tablolarda her satırın sütun sayısı başlıkla aynı (%d tablo)" % ntab, not bad_tab, "ilk bozuk: %s" % bad_tab[:5])

# ---------------------------------------------------------------- B05
nf = sum(1 for ln in lines if ln.lstrip().startswith("```"))
bad_json = []
for m in re.finditer(r"```json\n(.*?)\n```", text, re.S):
    try:
        json.loads(m.group(1))
    except Exception as e:
        bad_json.append((text[: m.start()].count("\n") + 2, str(e)[:60]))
rec("B05", "Kod çitleri çift sayıda; ```json blokları geçerli JSON", nf % 2 == 0 and not bad_json, "çit=%d bozuk_json=%s" % (nf, bad_json[:4]))

# ---------------------------------------------------------------- B06
body = text
parsed = [(t, u, p) for t, u, p in iter_links(body)]
raw_cnt = len(re.findall(r"\]\(https?://", body))
typo = [u for _, u, _ in parsed if re.search(r"(?:^|\.)wikipedia\.com/|www\.wikipedia\.com", u)]
spaced = [u for _, u, _ in parsed if " " in u]
rec("B06", "Dış bağlantılar: tüm `](http…` kalıpları dengeli ayrıştırılıyor; `wikipedia.com` yazım hatası yok", raw_cnt == len(parsed) and not typo and not spaced,
    "kalıp=%d ayrışan=%d typo=%s boşluklu=%s" % (raw_cnt, len(parsed), typo[:3], spaced[:3]))

# ---------------------------------------------------------------- B07
def part_links(prefixes):
    s = set()
    for fp in sorted(glob.glob(os.path.join(PARTS, "S*.md"))):
        if os.path.basename(fp).startswith(prefixes):
            s |= {u for _, u, _ in iter_links(open(fp, encoding="utf-8").read())}
    return s


new_in_late = part_links(("S17", "S18", "S19")) - part_links(tuple("S%02d" % n for n in range(0, 17)) + ("S04b", "S06b", "S14b"))
rec("B07", "S17–S19’daki her dış bağlantı daha önceki bölümlerde de geçiyor (yeni kaynak uydurulmadı)", not new_in_late, "yeni=%s" % sorted(new_in_late)[:4])

# ---------------------------------------------------------------- B08
EXT_DOC = re.compile(r"(Rapor|DUNYA|VERI-SEMALARI|GDD|TEKNIK|GORSEL|Araştırma)", re.I)
refs = []
for i, ln in enumerate(lines):
    if in_fence[i]:
        continue
    for m in re.finditer(r"§\s?(\d+(?:\.\d+){0,3})", ln):
        pre = ln[max(0, m.start() - 34): m.start()]
        if EXT_DOC.search(pre):
            continue
        refs.append((i + 1, m.group(1)))
        # aralık: §6.7–§6.18 ya da §14.9.1–14.9.3 → ikinci uç da denetlenir
        tail = ln[m.end(): m.end() + 12]
        m2 = re.match(r"[–-]§?\s?(\d+(?:\.\d+){0,3})", tail)
        if m2:
            refs.append((i + 1, m2.group(1)))
hs = set(head_nums)
unres = sorted({(r[1]) for r in refs if r[1] not in hs and r[1].split(".")[0] not in ("",) and r[1] not in {h.split(".")[0] for h in hs if "." not in h}},
               key=lambda s: tuple(int(x) for x in s.split(".")))
# yalnız bölüm numarası (§19) için ## N. yeterli; alt numaralar için başlık gerekir
unres = [u for u in unres if u not in hs]
first = {}
for ln_, r in refs:
    if r in unres and r not in first:
        first[r] = ln_
rec("B08", "Tüm §-başvuruları gerçek bir başlığa çıkıyor (%d başvuru; başka belgeye ait olanlar hariç)" % len(refs), not unres,
    "çözülemeyen=%s" % ["§%s (satır %d)" % (u, first[u]) for u in unres[:12]])

# ---------------------------------------------------------------- B09
# Model/araç adları bilerek parçalı yazılmıştır: bu dosya (ve onu içeren paket) kendi taramasında isabet vermesin.
_MODEL_RE = "|".join(["Cla" + "ude", "Anthr" + "opic", "Son" + "net", "Op" + r"us\b", "Hai" + "ku", "Fab" + "le", "cla" + "ude-", "Co-Auth" + "ored"])
PII = [("e-posta", r"[\w.+-]+@[\w-]+\.[\w.-]+"), ("posta sağlayıcısı", r"gmail|hotmail|outlook|yahoo"), ("API anahtarı", r"sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}"),
       ("özel anahtar", r"-----BEGIN [A-Z ]*PRIVATE"), ("model/araç adı", _MODEL_RE)]
hits = []
for name, pat in PII:
    for m in re.finditer(pat, text):
        hits.append((name, text[:m.start()].count("\n") + 1, text[max(0, m.start() - 20): m.end() + 20].replace("\n", " ")))
rec("B09", "Kişisel veri, sır ve model/araç adı taraması (e-posta, posta sağlayıcısı, anahtar, model/araç adları)", not hits, "isabet=%s" % hits[:4])

# ---------------------------------------------------------------- B10
def drips():
    s = text.index("### 16.9")
    e = text.index("### 16.10")
    return [m.group(1) for m in re.finditer(r"^\d+\. \*\[[^\]]*\]\* “(.*)”\s*$", text[s:e], re.M)]


try:
    dl = [len(x) for x in drips()]
    claim = re.search(r"§16\.9’daki (\d+) damla \*\*(\d+)–(\d+)\*\* karakterdir, ortalama ≈ \*\*(\d+)\*\*", text)
    got = (len(dl), min(dl), max(dl), round(sum(dl) / len(dl)))
    want = tuple(int(x) for x in claim.groups()) if claim else None
    rec("B10", "§17.7’deki damla uzunluğu iddiası (adet, en kısa–en uzun, ortalama) §16.9’dan yeniden hesaplanınca tutuyor", want == got, "iddia=%s ölçülen=%s" % (want, got))
except Exception as e:  # noqa: BLE001
    rec("B10", "Damla uzunluğu iddiası", False, "hesaplanamadı: %s" % e)

# ---------------------------------------------------------------- B11
STALE = ["35–53", "yalnız dört ekleme (M-07)", "Mevcut görev modeli (VERI-SEMALARI", "kodda var)",
         # P04–P63 yazıldıktan sonra yanlış kalan cümleler
         "3 ana Perde + 2 yan görev", "P1–P3 + 2 yan görev", "P04–P63 diyalogları yazılmamı", "P4–P63 diyalogları (60 Perde)"]
st = [s for s in STALE if s in text]
# bu sayılar kitapta doğrudur ama {{VAL:…}} ile verilir; düzyazı parçasına elle yazılırsa veri değişince eskir → parçalarda aranır
STALE_PARTS = ["126 düğüm", "1760 sözcük", "1.760 sözcük"]
raw_parts = "\n".join(open(f_, encoding="utf-8").read() for f_ in sorted(glob.glob(os.path.join(PARTS, "S*.md"))))
stp = [s for s in STALE_PARTS if s in raw_parts]
rec("B11", "Eskimiş/yanlış kalmış ifadeler yok; sayılar düzyazıya elle yazılmamış", not st and not stp, "bulunan=%s elle_yazılmış_sayı=%s" % (st, stp))

# ---------------------------------------------------------------- B12
cards = re.findall(r"^#### P(\d\d) · ", text, re.M)
kun = text.count("**Künye (otomatik, veriden):**")
rec("B12", "63 Perde kartı (P01…P63 birer kez) ve 9 Kısım künyesi", sorted(cards) == ["%02d" % n for n in range(1, 64)] and kun == 9, "kart=%d benzersiz=%d künye=%d" % (len(cards), len(set(cards)), kun))

# ---------------------------------------------------------------- B13
DATA = os.path.join(OUT, "data")
canon = os.path.join(os.path.dirname(os.path.abspath(OUT)), "data", "canon")
have_data = set(os.listdir(DATA)) if os.path.isdir(DATA) else set()
have_canon = set(os.listdir(canon)) if os.path.isdir(canon) else set()
have_calc = set(os.listdir(HERE))
# VERI-SEMALARI / DUNYA-HIKAYE’de adı geçen ama bu pakette olmayan (planlı ya da başka proje) dosya adları
EXT_OK = {"quests.json", "dialogues.json", "world_events.json", "manifest.json", "tr.json", "pubspec.yaml", "game_engine.dart", "story_quest_models.dart",
          "DUNYA-HIKAYE.md", "VERI-SEMALARI.md", "TEKNIK.md", "GORSEL-REHBER.md", "anatolia_catalogs.dart", "content_registry.dart", "settings.json",
          "dialogues_vs.json", "npcs.json", "items.json", "nodes.json", "recipes.json", "enemies.json", "routes.json", "properties.json",
          "actions_gather.json", "regions_world.json", "world_living_models.dart", "tr_dialogue_vs.json", "pubspec.lock", "chess_game.dart"}
# kullanıcının projesindeki gerçek dosyalar (Drive kopyasında doğrulandı): uygulama girişi, diyalog çubuğu bileşeni, ana hikâye tasarım belgesi
EXT_OK |= {"main.dart", "dialogue_bar_overlay.dart", "ana_hikaye_tasarimi.md"}
# betikler çalıştırılınca out/ altında OLUŞAN dosyalar (pakette gönderilmez; §21.2) ve planlı/yazılmamış veri
BUILD_OUT = {"report.json", "report.md", "char_report.json", "char_report.md", "char_stats.json", "dilim_report.json", "ana_report.json", "extra_stats.json", "book_stats.json", "book_report.json", "lint_loc_report.txt"}
PLANNED = {"damlalar.json"}
EXT_OK |= BUILD_OUT | PLANNED
bad_files = set()
for m in re.finditer(r"`([\w./-]+\.(?:json|jsonl|py|md|dart|yaml))`", text):
    name = os.path.basename(m.group(1))
    if name in have_data or name in have_canon or name in have_calc or name in EXT_OK:
        continue
    if re.match(r"^(S\d+[a-z]?_|IDLE_ANATOLIA|README)", name):
        continue
    bad_files.add(m.group(1))
rec("B13", "`dosya.json` / `betik.py` başvuruları pakette ya da bilinen dış/planlı dosyalar arasında", not bad_files, "bilinmeyen=%s" % sorted(bad_files)[:10], warn=True)

# ---------------------------------------------------------------- B14
bad = []
for fp in sorted(glob.glob(os.path.join(DATA, "*.json"))):
    try:
        json.load(open(fp, encoding="utf-8"))
    except Exception as e:  # noqa: BLE001
        bad.append((os.path.basename(fp), str(e)[:50]))
rec("B14", "out/data/*.json hepsi geçerli JSON (%d dosya)" % len(glob.glob(os.path.join(DATA, "*.json"))), not bad, str(bad[:4]))

# ---------------------------------------------------------------- B15
sec20 = text.index("### 20.5")
sec206 = text.index("### 20.6")
tab = text[sec20:sec206]
tab_urls = [u for _, u, _ in iter_links(tab)]
body_urls = []
seen = set()
for t_, u, p in parsed:
    if p < sec20 or p > sec206:
        if u not in seen:
            seen.add(u)
            body_urls.append(u)
rec("B15", "§20.5 kaynakça tablosu = gövdedeki benzersiz bağlantılar (kümesi ve sayısı aynı)", set(tab_urls) == set(body_urls) and len(tab_urls) == len(set(tab_urls)),
    "tablo=%d gövde=%d" % (len(tab_urls), len(body_urls)))

# ---------------------------------------------------------------- özet
print("Kitap: %s — %d satır, %d başlık, %d tablo, %d bağlantı" % (os.path.basename(BOOK), len(lines), len(heads), ntab, len(parsed)))
for c, t_, s_, d_ in res:
    print("%s %-6s %s%s" % (c, s_, t_, ("  → " + d_) if d_ and s_ != "OK" else ("  [%s]" % d_ if d_ else "")))
nerr = sum(1 for r in res if r[2] == "HATA")
nwarn = sum(1 for r in res if r[2] == "UYARI")
print("Sonuç: %d denetim, %d hata, %d uyarı" % (len(res), nerr, nwarn))
if os.environ.get("VERIFY_BOOK_NO_REPORT") != "1":  # mut_book.py raporu ezmesin diye
    with open(os.path.join(OUT, "book_report.json"), "w", encoding="utf-8") as fh:
        json.dump([dict(code=c, title=t_, status=s_, detail=d_) for c, t_, s_, d_ in res], fh, ensure_ascii=False, indent=1)
sys.exit(1 if nerr else 0)
