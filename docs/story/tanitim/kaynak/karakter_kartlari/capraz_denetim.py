# -*- coding: utf-8 -*-
"""Karakter kartları ↔ yazılı diyaloglar çapraz denetimi.

Kullanım:  python3 -I capraz_denetim.py        (docs/story/data/ okunur; hiçbir şey yazılmaz)

Denetler:
  1. Yazılı diyaloglarda (mektup/not satırları hariç) konuşan her karakterin kartı var mı?
  2. Kartın `sahne_perdeleri` listesi == karakterin konuştuğu Perde'ler mi? (yan görev diyalogları — kimliği `dlg_q_`/`dlg_sq_`
     ile başlayanlar — sahne varlığına sayılmaz; ayrıca raporlanır)
  3. [bilgi] Mektup/not satırı olup kartın `varlik_perdeleri`/`sahne_perdeleri` listesinde olmayan Perde'ler
     (PDF'te şeritte nokta olarak gösterilir).
  4. [bilgi] Hızır: kartın izleri ile Perde kataloğundaki `hizir` alanı ve `hizir_iz` sunum ipuçları.
Çıkış kodu 1 = madde 1 ya da 2'de uyuşmazlık var."""
import json
import os
import sys
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "..", "..", "..", "data")


def L(name):
    with open(os.path.join(DATA, name), encoding="utf-8") as f:
        return json.load(f)


kk = L("karakter_kitabi.json")["karakterler"]
num_of = {p["id"]: p["no"] for p in L("perde_catalog.json")}
catalog = L("perde_catalog.json")
dialogs = L("dialogues_ana.json") + L("dialogues_vs.json")

stage, letter, quest = defaultdict(set), defaultdict(set), defaultdict(set)
speakers, hizir_cue = set(), set()
for d in dialogs:
    n = num_of[d["perdeId"]]
    is_quest = d["id"].startswith(("dlg_q_", "dlg_sq_"))
    for nd in d["nodes"].values():
        for e in nd.get("effects", []) or []:
            if e.get("type") == "cue" and e.get("id") == "hizir_iz":
                hizir_cue.add(n)
        sp = nd.get("speaker")
        if not sp or sp == "narrator":
            continue
        speakers.add(sp)
        if nd.get("style") == "letter":
            letter[sp].add(n)
        elif is_quest:
            quest[sp].add(n)
        else:
            stage[sp].add(n)

bad = 0
no_card = sorted(speakers - set(kk))
print("1. kartı olmayan konuşmacı:", no_card or "yok")
bad += len(no_card)

mism = []
for k, c in kk.items():
    if k in ("player", "trv_yesil_dervis"):      # Sen: her Perde'de; Hızır konuşmaz
        continue
    a, b = set(c["sahne_perdeleri"]), stage.get(k, set())
    if a != b:
        mism.append((k, "yalnız kartta", sorted(a - b), "yalnız diyalogda", sorted(b - a)))
print("2. sahne uyuşmazlığı olan karakter: %d / %d" % (len(mism), len(kk) - 2))
for m in mism:
    print("   ", m)
bad += len(mism)

extra = []
for k, c in kk.items():
    seen = set(c["varlik_perdeleri"]) | set(c["sahne_perdeleri"])
    e = letter.get(k, set()) - seen
    if e:
        extra.append((k, sorted(e)))
print("3. [bilgi] mektup/not satırı olup kartın izlerinde olmayan:", extra or "yok")

hz = kk["trv_yesil_dervis"]
cat_h = sorted(p["no"] for p in catalog if p.get("hizir"))
print("4. [bilgi] Hızır: kart izleri %s | katalog `hizir` %s | `hizir_iz` sunum ipucu %s" % (
    sorted(hz["varlik_perdeleri"]), cat_h, sorted(hizir_cue)))
print("   yan görev diyaloglarında konuşan karakter sayısı:", len(quest))
print("SONUÇ:", "UYUŞMAZLIK VAR" if bad else "kart ↔ diyalog tutarlı")
sys.exit(1 if bad else 0)
