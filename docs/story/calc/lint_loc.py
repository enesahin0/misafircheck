# -*- coding: utf-8 -*-
"""Yerelleştirme lint'i (LT-loc, LT11, LT12). Kitap verisini kanon tr.json ile birleştirir ve denetler.

Kullanım (calc dizininden, `-I` ile):
    python3 -I lint_loc.py --canon-tr <kanon tr.json> --data <hikâye veri dizini> [--strict]

Çıkış kodu: HATA varsa 1, yoksa 0.  UYARI çıkış kodunu değiştirmez (--strict ile hata sayılır).
Bu betik *kendi projenizin birleştirilmiş* tr.json'una da uygulanabilir: --canon-tr yerine birleştirilmiş dosyayı verin
ve --data ile aynı kitap veri dizinini gösterin; çakışma denetimi (LOC01) bu durumda anlamsız olur, atlanır (--merged).
"""
import argparse
import json
import os
import re
import sys

ap = argparse.ArgumentParser()
ap.add_argument("--canon-tr", required=True)
ap.add_argument("--data", required=True)
ap.add_argument("--merged", action="store_true", help="--canon-tr zaten birleştirilmiş dosyadır; çakışma denetimini atla")
ap.add_argument("--strict", action="store_true")
ap.add_argument("--names", action="store_true", help="ad değişikliği için: NPC/eşya/tarif adlarının metinlerde nerede geçtiğini listele ve çık")
args = ap.parse_args()


def load(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def data(name):
    return load(os.path.join(args.data, name))


canon = load(args.canon_tr)
if args.names:
    # Ad değişikliği yardımcısı: kitap adlarının (tam ad ve son sözcük) hangi anahtarlarda geçtiğini sayar
    trs = load(os.path.join(args.data, "tr_story.json"))
    trd = load(os.path.join(args.data, "tr_dialogue_vs.json"))
    texts = {k: v for d_ in (trs, trd) for k, v in d_.items() if isinstance(v, str)}
    for k, v in sorted(trs.items()):
        if re.match(r"^(npc|item|rec)\.[a-z0-9_]+\.name$", k):
            last = v.replace("’", " ").split()[-1]
            full = [x for x, t in texts.items() if x != k and v in t]
            tail = [x for x, t in texts.items() if x != k and last in t]
            print("%-34s %-34s tam ad: %3d yer · son sözcük ‘%s’: %3d yer" % (k, v, len(full), last, len(tail)))
    sys.exit(0)
books = {"tr_story.json": data("tr_story.json"), "tr_dialogue_vs.json": data("tr_dialogue_vs.json")}
errors, warns = [], []


def err(code, msg):
    errors.append((code, msg))


def warn(code, msg):
    warns.append((code, msg))


# LOC01 — birleştirme çakışması: aynı anahtar, farklı değer
merged = dict(canon)
if not args.merged:
    for fn, tr in books.items():
        for k, v in tr.items():
            if k in canon and canon[k] != v:
                err("LOC01", "çakışma: %s (%s) kanonla farklı" % (k, fn))
            merged[k] = v
    for k, v in books["tr_dialogue_vs.json"].items():
        if k in books["tr_story.json"] and books["tr_story.json"][k] != v:
            err("LOC01", "çakışma: %s iki kitap dosyasında farklı" % k)
else:
    for tr in books.values():
        for k, v in tr.items():
            if merged.get(k) != v:
                err("LOC01", "birleştirilmiş dosyada kitap anahtarı eksik/farklı: %s" % k)

# LOC02 — başvurulan her anahtar var mı  (…Key ile biten her alan)
refs = {}


def collect(o, src):
    if isinstance(o, dict):
        for k, v in o.items():
            if isinstance(v, str) and k.endswith("Key"):
                refs.setdefault(v, src)
            else:
                collect(v, src)
    elif isinstance(o, list):
        for v in o:
            collect(v, src)


for fn in ("perde_catalog.json", "dialogues_vs.json", "quests_vs.json", "npcs_additions.json", "eklenen_esyalar.json", "eklenen_tarifler.json"):
    p = os.path.join(args.data, fn)
    if os.path.exists(p):
        collect(load(p), fn)
conv = {}
perdes = data("perde_catalog.json")
for p in perdes:
    for suf in ("title", "sum", "scene1", "scene2", "scene3", "info", "hook"):
        conv["story.%s.%s" % (p["id"], suf)] = "perde_catalog (kalıp)"
for d in data("kader_kararlari.json"):
    conv["story.decision.%s.q" % d["no"]] = "kader_kararlari (kalıp)"
    conv["story.decision.%s.title" % d["no"]] = "kader_kararlari (kalıp)"
    for o in d["opts"]:
        conv["story.decision.%s.%s" % (d["no"], o["id"])] = "kader_kararlari (kalıp)"
for k in data("kisim_catalog.json"):
    conv["story.kisim.%d.name" % k["no"]] = "kisim_catalog (kalıp)"
used = set(refs) | set(conv)
for k, src in {**refs, **conv}.items():
    if k not in merged:
        err("LOC02", "eksik anahtar: %s  (başvuran: %s)" % (k, src))

# LOC03 — kimsenin başvurmadığı kitap anahtarı
for fn, tr in books.items():
    for k in tr:
        if k not in used:
            warn("LOC03", "başvurulmayan anahtar: %s (%s)" % (k, fn))

# LOC04 — yer tutucu / boş değer
ID_LIKE = re.compile(r"^(item|npc|rec|flag|clue|q|sq|sp|sk|dlg)_[a-z0-9_]+$")
for fn, tr in books.items():
    for k, v in tr.items():
        if not isinstance(v, str) or not v.strip():
            err("LOC04", "boş değer: %s" % k)
        elif v == k or ID_LIKE.match(v) or re.search(r"\b(TODO|XXX|lorem|yer tutucu)\b", v, re.I):
            err("LOC04", "yer tutucu değer: %s = %r" % (k, v[:40]))

# LOC05 / LT12 — uzunluk sınırları
node_text, choice_text = set(), set()
for d in data("dialogues_vs.json"):
    for n in d["nodes"].values():
        node_text.add(n["textKey"])
        for c in n.get("choices", []):
            if c["textKey"] != "common.continue":
                choice_text.add(c["textKey"])
            if c.get("lockedTextKey"):
                choice_text.add(c["lockedTextKey"])
tr_all = merged
for k in sorted(tr_all):
    v = tr_all[k]
    if not isinstance(v, str) or k not in books["tr_story.json"] and k not in books["tr_dialogue_vs.json"]:
        continue
    if k.startswith("story.sp_") and k.endswith(".title") and len(v) > 40:
        err("LOC05", "başlık >40 krk: %s (%d)" % (k, len(v)))
    if k.startswith("story.sp_") and (k.endswith(".info") or k.endswith(".hook")) and len(v) > 140:
        err("LOC05", "bilgi/kanca >140 krk: %s (%d)" % (k, len(v)))
    if k.startswith("story.sp_") and k.endswith(".sum") and len(v.split()) > 62:
        err("LOC05", "özet >62 sözcük: %s (%d)" % (k, len(v.split())))
    if k in node_text and len(v) > 140:
        err("LOC05", "düğüm metni >140 krk: %s (%d)" % (k, len(v)))
    if k in choice_text and len(v) > 90:
        err("LOC05", "seçenek >90 krk: %s (%d)" % (k, len(v)))

# LOC06 — biçem: değişkenli cümle yok, tipografik tırnak, boşluk, üç nokta, bozuk karakter
BAD = [
    (re.compile(r"\{[^}]*\}|%[sd]|\$\{"), "yer tutucu (değişkenli cümle; Türkçe ek uyumu bozulur)"),
    (re.compile(r"[\"']"), "düz tırnak/kesme işareti (tipografik “ ” ’ kullanın)"),
    (re.compile(r"  +"), "çift boşluk"),
    (re.compile(r"\.\.\."), "üç nokta (… kullanın)"),
    (re.compile(r"Ã|Ä±|Å\x9f|â€"), "bozuk karakter (UTF-8 çift kodlama)"),
]
for fn, tr in books.items():
    for k, v in tr.items():
        if not isinstance(v, str):
            continue
        if v != v.strip():
            err("LOC06", "baş/son boşluk: %s" % k)
        for rx, why in BAD:
            if rx.search(v):
                err("LOC06", "%s: %s" % (why, k))
        if v.count("“") != v.count("”"):
            err("LOC06", "eşleşmeyen “ ”: %s" % k)

for c, m in errors:
    print("HATA   %s %s" % (c, m))
for c, m in warns:
    print("UYARI  %s %s" % (c, m))
print("Lint: %d anahtar birleşti, %d başvuru/kalıp denetlendi — hata: %d, uyarı: %d" % (len(merged), len(used), len(errors), len(warns)))
sys.exit(1 if errors or (args.strict and warns) else 0)
