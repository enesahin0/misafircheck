# -*- coding: utf-8 -*-
"""Idle Anatolia — Hikâye Kitabı derleyicisi.
Veri modüllerini (sd_*.py) okur; doğrular; JSON dışa aktarımlarını ve MD tablo parçalarını üretir.
Kullanım:  python3 -I build_story.py <canon_dizini> <çıktı_dizini>
Çıktılar:  <çıktı>/data/*.json , <çıktı>/gen/*.md , <çıktı>/report.json , <çıktı>/report.md"""
import json
import math
import os
import re
import sys
import collections

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
CANON = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "..", "data", "canon")
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, "..", "out")

import sd_cast as C           # noqa: E402
import sd_perde_1 as P1       # noqa: E402
import sd_perde_2 as P2       # noqa: E402
import sd_perde_3 as P3       # noqa: E402
import sd_side as S           # noqa: E402
import sd_misc as M           # noqa: E402
import sd_char_ops as OPS   # noqa: E402
import sd_gen_extra as GX   # noqa: E402
from sd_lib import TRAITS, TRAIT_TR, KIND_TR  # noqa: E402

PERDES = P1.PERDES_1 + P2.PERDES_2 + P3.PERDES_3
PBY = {p["no"]: p for p in PERDES}
KISIM = C.KISIM
os.makedirs(os.path.join(OUT, "data"), exist_ok=True)
os.makedirs(os.path.join(OUT, "gen"), exist_ok=True)

# ----------------------------------------------------------------- yardımcılar
def esc(t):
    return str(t).replace("|", "\\|").replace("\n", " ")


def table(headers, rows, aligns=None):
    out = ["| " + " | ".join(headers) + " |", "|" + "|".join(["---"] * len(headers)) + "|"]
    for r in rows:
        out.append("| " + " | ".join(esc(c) for c in r) + " |")
    return "\n".join(out)


def jdump(name, obj):
    with open(os.path.join(OUT, "data", name), "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=2)


def gen(name, text):
    with open(os.path.join(OUT, "gen", name + ".md"), "w", encoding="utf-8") as f:
        f.write(text.strip() + "\n")


def load(name):
    with open(os.path.join(CANON, name), encoding="utf-8") as f:
        return json.load(f)


def kisim_of(no):
    for k in KISIM:
        if k["perde"][0] <= no <= k["perde"][1]:
            return k
    return None


# ----------------------------------------------------------------- kanon verisi
npcs_canon = load("npcs.json")
npcs_canon = npcs_canon.get("npcs", npcs_canon) if isinstance(npcs_canon, dict) else npcs_canon
NPC_CANON = {n["id"]: n for n in npcs_canon}
nodes_canon = load("nodes.json")
nodes_canon = nodes_canon.get("nodes", nodes_canon) if isinstance(nodes_canon, dict) else nodes_canon
NODE = {n["id"]: n for n in nodes_canon}
items_canon = load("items.json")
items_canon = items_canon.get("items", items_canon) if isinstance(items_canon, dict) else items_canon
ITEM_IDS = {i["id"] for i in items_canon}
try:
    ITEM_IDS |= set(load("dart_item_ids.json"))
except Exception:
    pass
ENEMY_IDS = {e["id"] for e in (load("enemies.json").get("enemies", load("enemies.json")) if isinstance(load("enemies.json"), dict) else load("enemies.json"))}
steps = []
try:
    with open(os.path.join(CANON, "story_steps_extract.jsonl"), encoding="utf-8") as f:
        for ln in f:
            ln = ln.strip()
            if ln.startswith("{"):
                steps.append(json.loads(ln))
except Exception:
    pass
STEP = {s["id"]: s for s in steps}
# Kanon karar seçenekleri (Dart StoryChoiceOption; statik okuma [P]): özellik kazancı ve ödüller kanondan alınır
try:
    COPT = {o["id"]: o for o in load("story_options_extract.json")}
except Exception:
    COPT = {}
canon_opt_err = []
for _d in M.DECISIONS:
    for _o in _d["opts"]:
        _cid = M.CANON_OPT_MAP.get((_d["no"], _o["id"]))
        if not _cid:
            continue
        _c = COPT.get(_cid)
        if not _c or _c["decision"] != _d["key"] or _c["trait"] != _o["trait"]:
            canon_opt_err.append((_d["no"], _o["id"], _cid))
            continue
        _o["gain"] = _c["traitGain"]
        _o["canon"] = dict(opt=_cid, akce=_c["akce"], stars=_c["stars"], item=_c["item"], combat=_c["combat"], craftPct=_c["craftPct"], marketPct=_c["marketPct"])
for _key in {_d["key"] for _d in M.DECISIONS if _d["canon"]}:
    _cids = {_c["id"] for _c in COPT.values() if _c["decision"] == _key}
    _mapped = {M.CANON_OPT_MAP[(_d["no"], _o["id"])] for _d in M.DECISIONS if _d["key"] == _key for _o in _d["opts"] if (_d["no"], _o["id"]) in M.CANON_OPT_MAP}
    if _cids != _mapped:
        canon_opt_err.append((_key, "kapsam", sorted(_cids ^ _mapped)))
SKILLS = {"mining", "forestry", "herbalism", "smithing", "cooking", "tailoring", "alchemy", "caravan", "ahilik"}
NEW_ITEM_IDS = {i["id"] for i in C.NEW_ITEMS}
ALL_ITEMS = ITEM_IDS | NEW_ITEM_IDS
# Kanon şemasına çıkarım: ItemDef.fromJson / RecipeDef.fromJson zorunlu alanları [P]
def _canon_item(i_):
    d_ = {"id": i_["id"], "nameKey": "item.%s.name" % i_["id"].replace("item_", ""), "category": i_["cat"], "rarity": i_["rarity"], "tier": i_["tier"],
          "baseValue": i_["base"], "stackable": i_["stack"], "weight": i_["weight"]}
    if i_["nontrade"]:
        d_["nonTradable"] = True
    d_["tags"] = list(i_["tags"])
    d_["spriteId"] = "ico_" + i_["id"].replace("item_", "")
    return d_
def _canon_recipe(r_):
    return {"id": r_["id"], "nameKey": "rec.%s.name" % r_["id"].replace("rec_", ""), "skill": r_["skill"], "requiredLevel": r_["lv"], "baseDurationSec": r_["dur"],
            "xpReward": r_["xp"], "inputs": [{"itemId": a_, "qty": b_} for a_, b_ in r_["inputs"]], "outputItemId": r_["out"], "outputQty": 1}
CANON_NEW_ITEMS = [_canon_item(i_) for i_ in C.NEW_ITEMS]
CANON_NEW_RECIPES = [_canon_recipe(r_) for r_ in C.NEW_RECIPES]
NEW_NPC_IDS = {k for k, v in C.CAST.items() if v["status"] == "yeni"}
SPECIAL_NPC = {"trv_yesil_dervis"}
ALL_NPCS = set(NPC_CANON) | NEW_NPC_IDS | SPECIAL_NPC

# ----------------------------------------------------------------- bayrak toplama
SET_BY = collections.defaultdict(list)
READ_BY = collections.defaultdict(list)
for p in PERDES:
    for f in p["sets"]:
        SET_BY[f].append("P%02d" % p["no"])
    for f in p["reads"]:
        READ_BY[f].append("P%02d" % p["no"])
    for g in p["needs"]:
        if g["t"] == "flag":
            READ_BY[g["id"]].append("P%02d" % p["no"])
for d in M.DECISIONS:
    for o in d["opts"]:
        SET_BY[o["flag"]].append(d["no"])
        if o.get("requires") and str(o["requires"]).startswith("flag_"):
            READ_BY[o["requires"]].append(d["no"])
for s in S.SIDE:
    for f in s["sets"]:
        SET_BY[f].append(s["id"])
    for f in s["reads"]:
        READ_BY[f].append(s["id"])
for f, lst in M.EXTRA_READS.items():
    for r in lst:
        READ_BY[f].append(("P%02d" % r) if isinstance(r, int) else ("Muhakeme" if r == "muhakeme" else str(r)))
for h in M.HEARING:
    READ_BY[h["flag"]].append("Muhakeme")
    for k in ("alt", "neg"):
        if h.get(k):
            READ_BY[h[k]].append("Muhakeme")
for e in M.ENDINGS:
    pass
ALL_FLAGS = sorted(set(SET_BY) | set(READ_BY))


def flag_desc(f):
    if f in M.FLAG_DOC:
        return M.FLAG_DOC[f]
    m = re.match(r"flag_kefalet_(\w+)$", f)
    if m:
        return "Kapı Kefil’i parçayı teslim etti (%s)" % m.group(1)
    m = re.match(r"flag_oy_(\w+)$", f)
    if m:
        return "K8 oyu: %s Kefil’i Muhakeme talebine ‘evet’ dedi" % m.group(1)
    m = re.match(r"flag_dilek_(\w+)$", f)
    if m:
        return "Hıdırellez dileği: %s" % TRAIT_TR.get(m.group(1), m.group(1))
    m = re.match(r"flag_qk_(\w+)$", f)
    if m:
        return "q_kefalet_%s tamamlandı (Kefil güveni)" % m.group(1)
    m = re.match(r"flag_yanki_(\w+)$", f)
    if m:
        return "Yankı görevi tamamlandı: %s" % m.group(1)
    m = re.match(r"flag_ustalik_(\w+)$", f)
    if m:
        return "Ustalık zinciri tamamlandı: %s" % m.group(1)
    m = re.match(r"flag_gonul_(\w+)$", f)
    if m:
        return "Gönül kolu açıldı/tamamlandı: %s" % m.group(1)
    m = re.match(r"flag_rehine_kisi_(\w+)$", f)
    if m:
        return "P42 rehinesi: %s" % m.group(1)
    return "(açıklama eksik)"


# ----------------------------------------------------------------- doğrulamalar
checks = []   # (kod, başlık, durum, ayrıntı)


def chk(code, title, ok, detail=""):
    checks.append((code, title, "OK" if ok else "HATA", detail))
    return ok


# V01 numaralandırma / kimlik
nums = [p["no"] for p in PERDES]
chk("V01", "63 Perde, 1..63 sıralı, kimlikler benzersiz", nums == list(range(1, 64)) and len({p["id"] for p in PERDES}) == 63, "n=%d" % len(PERDES))
chk("V02", "Kimlikler yalnız ASCII (a-z0-9_)",
    all(re.fullmatch(r"[a-z0-9_]+", p["id"]) for p in PERDES) and all(re.fullmatch(r"flag_[a-z0-9_]+", f) for f in ALL_FLAGS),
    "bayrak=%d" % len(ALL_FLAGS))
bad_ids = [f for f in ALL_FLAGS if not re.fullmatch(r"flag_[a-z0-9_]+", f)]
if bad_ids:
    checks[-1] = ("V02", checks[-1][1], "HATA", "kötü kimlik: %s" % bad_ids)

# V03 NPC / düğüm / eşya / düşman varlığı
miss = []
for p in PERDES:
    for n in p["npcs"]:
        if n not in ALL_NPCS:
            miss.append(("npc", p["no"], n))
    if p["node"] not in NODE:
        miss.append(("node", p["no"], p["node"]))
    for g in p["needs"] + p["give"]:
        if g["t"] == "item" and g["id"] not in ALL_ITEMS:
            miss.append(("item", p["no"], g["id"]))
        if g["t"] == "skill" and g["id"] not in SKILLS:
            miss.append(("skill", p["no"], g["id"]))
    if p["enemy"] and p["enemy"] not in ENEMY_IDS:
        miss.append(("enemy", p["no"], p["enemy"]))
    if p["reward"].get("item") and p["reward"]["item"] not in ALL_ITEMS:
        miss.append(("rewitem", p["no"], p["reward"]["item"]))
    if p["unlock"]:
        for nd in p["unlock"].get("nodes", []):
            if nd not in NODE:
                miss.append(("unlocknode", p["no"], nd))
chk("V03", "NPC, düğüm, eşya, düşman, beceri kimlikleri kanonda ya da yeni listede var", not miss, str(miss[:8]))

# V04 bölge-düğüm uyumu ve bölge kilidi zamanı
unlocked = {"sivas"}
reg_err = []
for p in PERDES:
    nd = NODE.get(p["node"])
    if nd and nd["regionId"] != p["region"]:
        # Defne Göreme: ic_anadolu; hikâyede bölge alanı = düğümün bölgesi olmalı
        reg_err.append((p["no"], p["node"], nd["regionId"], p["region"]))
    if p["region"] not in unlocked:
        reg_err.append((p["no"], "bölge henüz açık değil", p["region"]))
    if p["unlock"] and p["unlock"].get("region"):
        unlocked.add(p["unlock"]["region"])
chk("V04", "Perde düğümü kendi bölgesinde ve bölge o Perde’ye dek açılmış", not reg_err, str(reg_err[:6]))

# V05 düğüm açılımı: Perde düğümü o ana dek açık mı (kanon başlangıç düğümleri + önceki Perde açılımları)
init_nodes = set()
try:
    init_nodes = set(load("initial_nodes.json"))
except Exception:
    init_nodes = {"node_sivas", "node_sultan_hani", "node_gokcepinar"}
open_nodes = set(init_nodes)
node_err = []
for p in PERDES:
    if p["node"] not in open_nodes and p["node"] not in {CASTLE for CASTLE in C.CASTLE.values()}:
        node_err.append((p["no"], p["node"]))
    if p["node"] in C.CASTLE.values() and p["region"] != "sivas":
        pass
    if p["unlock"]:
        open_nodes |= set(p["unlock"].get("nodes", []))
chk("V05", "Perde düğümü o ana dek açık (kale düğümleri bölge açılınca açık sayılır)", not node_err, str(node_err[:8]))

# V06 bayraklar: set edilen okunuyor, okunan set ediliyor
unread = sorted(f for f in SET_BY if f not in READ_BY)
unset = sorted(f for f in READ_BY if f not in SET_BY)
chk("V06", "Her set edilen bayrak en az bir yerde okunuyor (LT10)", not unread, str(unread[:12]))
chk("V07", "Her okunan bayrak bir yerde set ediliyor", not unset, str(unset[:12]))

# V08 okuma sırası: Perde okuyucusu bayrağı kendisinden önce (ya da karar/yan görev) set edilmiş mi
order_err = []
first_set_perde = {}
for p in PERDES:
    for f in p["sets"]:
        first_set_perde.setdefault(f, p["no"])
for p in PERDES:
    for f in p["reads"]:
        fs = first_set_perde.get(f)
        if fs is None:
            continue    # yan görev bayrağı vb.
        if fs >= p["no"]:
            order_err.append((p["no"], f, fs))
    for g in p["needs"]:
        if g["t"] == "flag":
            fs = first_set_perde.get(g["id"])
            if fs is not None and fs >= p["no"]:
                order_err.append((p["no"], g["id"], fs))
# karar bayrakları: D bayrağının set edildiği Perde
chk("V08", "Perde, bayrağı yalnız kendinden ÖNCE set edilmiş olandan okur", not order_err, str(order_err[:8]))

# V09 Üç İpucu Kuralı
clue_perde = {}
for p in PERDES:
    for c in p["clues"]:
        clue_perde.setdefault(c, p["no"])
reveal_rows = []
rule_err = []
for r in M.REVEALS:
    cl = [(c, clue_perde.get(c)) for c in r["clues"]]
    miss_c = [c for c, n in cl if n is None]
    earlier = [(c, n) for c, n in cl if n is not None and n < r["perde"]]
    mods = {M.CLUE_MOD.get(c, "?") for c, n in earlier}
    ok = (not miss_c) and len(earlier) >= 3 and len(mods) >= 2
    if not ok:
        rule_err.append((r["id"], "eksik:%s" % miss_c, "önceki:%d" % len(earlier), "kip:%s" % sorted(mods)))
    reveal_rows.append((r, cl, earlier, mods, ok))
chk("V09", "Her ifşa için ≥3 önceki ipucu ve ≥2 farklı kip (Üç İpucu Kuralı)", not rule_err, str(rule_err))
unmod = sorted(c for c in clue_perde if c not in M.CLUE_MOD)
chk("V10", "Her ipucunun kipi tanımlı", not unmod, str(unmod[:8]))

# V11 foreshadow defteri
plant_at = {}
payoff_at = collections.defaultdict(list)
for p in PERDES:
    for f in p["plants"]:
        plant_at.setdefault(f, p["no"])
    for f in p["payoffs"]:
        payoff_at[f].append(p["no"])
orph_plant = sorted(f for f in plant_at if f not in payoff_at)
orph_pay = sorted(f for f in payoff_at if f not in plant_at)
late_pay = sorted((f, plant_at[f], min(payoff_at[f])) for f in payoff_at if f in plant_at and min(payoff_at[f]) <= plant_at[f])
chk("V11", "Her tohum için bir meyve var (foreshadow → payoff)", not orph_plant, str(orph_plant[:12]))
chk("V12", "Her meyve önceden ekilmiş bir tohuma bağlı ve sonra geliyor", not orph_pay and not late_pay, str((orph_pay[:8], late_pay[:8])))

# V13 karar ↔ Perde bayrakları
dec_err = []
for d in M.DECISIONS:
    p = PBY[d["perde"]]
    keyp = p["decision"]
    if keyp != d["key"]:
        dec_err.append((d["no"], "Perde kararı", keyp, d["key"]))
    for o in d["opts"]:
        if o["flag"] not in p["sets"]:
            dec_err.append((d["no"], o["id"], o["flag"], "Perde sets içinde yok"))
chk("V13", "15 karar: seçenek bayrakları Perde ‘sets’ içinde", len(M.DECISIONS) == 15 and not dec_err, str(dec_err[:6]))

# V14 kanon adım eşleşmesi
mig_err = []
legacy_seen = collections.defaultdict(list)
for p in PERDES:
    if p["legacy"]:
        legacy_seen[p["legacy"]].append(p["no"])
for st in STEP:
    if st not in legacy_seen:
        mig_err.append(("eşleşmeyen kanon adımı", st))
for st, perdes in legacy_seen.items():
    if st not in STEP and STEP:
        mig_err.append(("bilinmeyen kanon adımı", st))
for old, new in M.MIGRATION:
    if old not in STEP and STEP:
        mig_err.append(("migration bilinmeyen", old))
chk("V14", "16 kanon adımının hepsi bir Perde’ye eşleniyor", len(M.MIGRATION) == 16 and not mig_err, str(mig_err[:6]))

# V15 kanon düğüm açılımı (st_* unlockNodes) = Perde unlock
unl_err = []
for p in PERDES:
    if p["legacy"] and p["legacy"] in STEP and p["unlock"]:
        st = STEP[p["legacy"]]
        canon_nodes = [x.strip() for x in str(st.get("unlockNodes", "")).replace("\n", ",").split(",") if x.strip()]
        mine = list(p["unlock"].get("nodes", []))
        if canon_nodes and sorted(canon_nodes) != sorted(mine):
            unl_err.append((p["no"], p["legacy"], canon_nodes, mine))
    if p["legacy"] and p["legacy"] in STEP:
        st = STEP[p["legacy"]]
        if st.get("unlockRegion") and (not p["unlock"] or p["unlock"].get("region") != st["unlockRegion"]):
            # P19/P20 gibi çok Perde’li adımlarda açılım diğer Perde’de olabilir
            if p["no"] in (19, 20):
                continue
            unl_err.append((p["no"], p["legacy"], "bölge", st["unlockRegion"]))
chk("V15", "Kanon adımlarının düğüm/bölge açılımı Perde ile aynı", not unl_err, str(unl_err[:6]))

# V16 kanon ödül uyumu (akçe, eşya)
rew_err = []
for st, perdes in legacy_seen.items():
    s = STEP.get(st)
    if not s:
        continue
    total_akce = sum(PBY[n]["reward"].get("akce", 0) for n in perdes)
    items = [PBY[n]["reward"].get("item") for n in perdes if PBY[n]["reward"].get("item")]
    if total_akce != s["akce"]:
        rew_err.append((st, "akçe", total_akce, s["akce"]))
    if (s.get("rewItem") or None) and s["rewItem"] not in items:
        rew_err.append((st, "eşya", items, s["rewItem"]))
chk("V16", "Kanon adım ödülleri (akçe + eşya) Perde ödülleriyle, kanon karar seçenekleri (kazanç, akçe, eşya, ★, bonus) kitap seçenekleriyle birebir", not rew_err and not canon_opt_err and len(COPT) == 9, str((rew_err + canon_opt_err)[:8]))

# V17 yan görev
side_err = []
sid = [s["id"] for s in S.SIDE]
if len(sid) != len(set(sid)):
    side_err.append("kimlik tekrarı")
for s in S.SIDE:
    g = s["giver"]
    if g not in ALL_NPCS:
        side_err.append((s["id"], "giver", g))
    for n in s["main"]:
        if not (1 <= n <= 63):
            side_err.append((s["id"], "main", n))
    if s["avail"] > max(s["main"]):
        side_err.append((s["id"], "avail>main", s["avail"], max(s["main"])))
chk("V17", "Yan görevler (42): kimlik benzersiz, veren NPC var, bağlı Perde aralığı geçerli", len(S.SIDE) == 42 and not side_err, str(side_err[:8]) + " n=%d" % len(S.SIDE))

# V18 yazı limitleri
lim_err = []
for p in PERDES:
    if len(p["title"]) > 40:
        lim_err.append((p["no"], "başlık", len(p["title"])))
    if len(p["sum"].split()) > 62:
        lim_err.append((p["no"], "özet", len(p["sum"].split())))
    if len(p["scenes"]) != 3:
        lim_err.append((p["no"], "sahne sayısı", len(p["scenes"])))
    if len(p["hook"]) > 140:
        lim_err.append((p["no"], "kanca", len(p["hook"])))
    if len(p["info"]) > 140:
        lim_err.append((p["no"], "bilgi", len(p["info"])))
chk("V18", "Başlık ≤40 krk, özet ≤62 sözcük, 3 sahne, bilgi/kanca ≤140 krk (LT12)", not lim_err, str(lim_err[:8]))

# ----------------------------------------------------------------- tempo modeli
GAP_OVERRIDE = {22: 5.0, 29: 4.5}
t = 0.0
sched = []
for p in PERDES:
    k = kisim_of(p["no"])
    idx = p["no"] - k["perde"][0]
    gap = GAP_OVERRIDE.get(p["no"], k["gaps"][idx])
    t += gap
    sched.append(dict(no=p["no"], gap=gap, cum=round(t, 2)))
TOTAL_H = t
SCH = {s["no"]: s for s in sched}
chk("V19", "Toplam simüle süre 200–300 saat aralığında", 200 <= TOTAL_H <= 300, "toplam=%.1f sa" % TOTAL_H)
personas = []
for pr in M.PERSONAS:
    days = TOTAL_H / pr["h_per_day"]
    personas.append(dict(id=pr["id"], name=pr["name"], h_per_day=pr["h_per_day"], days=round(days, 1), note=pr["note"]))
p1_days = [x for x in personas if x["id"] == "p1"][0]["days"]
chk("V20", "Gündelik oyuncu (günde 1 oturum) hikâyeyi yaklaşık 2 ayda bitirir (50–70 gün)", 50 <= p1_days <= 70, "p1=%.1f gün" % p1_days)

# okuma süresi
WPM = 145.0
read_min = {p["no"]: p["words"] / WPM for p in PERDES}
tot_words = sum(p["words"] for p in PERDES)
chk("V21", "Her Perde okuma süresi ≤ 9 dk (145 sözcük/dk)", all(v <= 9.0 for v in read_min.values()), "ort=%.1f dk, en uzun=%.1f dk" % (sum(read_min.values()) / 63, max(read_min.values())))

# beceri kapısı: tek beceri en iyi hızla seviyeye çıkış süresi (pacing.py madencilik eğrisi vekili) [Ö]
G = 1.112
MAXXP = 15000000
raw = [45.0 * G ** (lv - 2) for lv in range(2, 100)]
scale = MAXXP / sum(raw)
tot = [0] * 101
acc = 0.0
for lv in range(2, 100):
    acc += 45.0 * G ** (lv - 2) * scale
    tot[lv] = MAXXP if lv == 99 else round(acc)
mining = [(1, 3.5, 4), (15, 4.8, 9), (30, 6.2, 19), (45, 7.6, 42), (60, 9.0, 88), (75, 10.5, 165), (90, 12.0, 280)]


def best_xps(L):
    return max(x / s for lv, s, x in mining if lv <= L)


def hours_to(L):
    h = 0.0
    for lv in range(1, L):
        h += (tot[lv + 1] - tot[lv]) / best_xps(lv) / 3600.0
    return h


skill_gates = []
for p in PERDES:
    for g in p["needs"]:
        if g["t"] == "skill":
            skill_gates.append((p["no"], g["id"], g["lv"], hours_to(g["lv"]), SCH[p["no"]]["cum"]))
extra_gates = [  # yan görev beceri eşikleri (isteğe bağlı) — yalnız bilgi
]
detour_total = sum(x[3] for x in skill_gates)
detour_ok = all(x[3] <= 0.25 * x[4] and x[3] <= 2.0 for x in skill_gates)
chk("V22", "Beceri kapıları: tek beceri en-iyi-hız süresi ≤2 sa ve ≤ o ana dek geçen sürenin %25’i", detour_ok,
    "toplam=%.2f sa (toplam sürenin %%%.1f’i)" % (detour_total, 100 * detour_total / TOTAL_H))

# eşya yükü
item_load = collections.Counter()
for p in PERDES:
    for g in p["needs"]:
        if g["t"] == "item":
            item_load[g["id"]] += g["qty"]

# bölge/Kısım ritmi: bir Kısım içinde bir bölgeden fazla bölge geçişi yok (K8 hariç)
trip_err = []
for k in KISIM:
    regs = [PBY[n]["region"] for n in range(k["perde"][0], k["perde"][1] + 1)]
    if k["no"] not in (8, 9, 7) and len(set(regs)) > 1:
        trip_err.append((k["no"], sorted(set(regs))))
chk("V23", "Kısım 1–6 tek bölgede geçer (K7–K9 hariç)", not trip_err, str(trip_err))

# ----------------------------------------------------------------- arketip simülasyonu
DEC = {d["no"]: d for d in M.DECISIONS}
OPT = {}
for d in M.DECISIONS:
    for o in d["opts"]:
        OPT[(d["no"], o["id"])] = o
arch_rows = []
arch_err = []
for a in M.ARCHETYPES:
    flags = set()
    tr = {t_: 10 for t_ in TRAITS}
    for dno, oid in a["picks"].items():
        o = OPT[(dno, oid)]
        flags.add(o["flag"])
        tr[o["trait"]] += o["gain"]
    # Perde ton seçimleri: tercih edilen özellik tonda varsa +1 (yoksa +0); yan görev başına +1 (tercih edilen)
    for p in PERDES:
        if p["tone"] and a["pref"] in p["tone"]:
            tr[a["pref"]] += 1
    nsd = {"all": 42, "most": 30, "some": 16, "few": 6, "none": 0}[a["side"]]
    tr[a["pref"]] += nsd // 2
    for r in a["qk"]:
        flags.add("flag_qk_" + r)
    if a["ahi_sinav"]:
        flags.add("flag_ahi_sinav_gecti")
    for i in range(1, a["hizir"] + 1):
        flags.add("flag_hizir_%d" % i)
    # ana hikâye bayrakları: kefalet bayrakları her yolda alınır
    for r in ("sivas", "ankara", "samsun", "mersin", "aydin", "istanbul"):
        flags.add("flag_kefalet_" + r)
    # oy koşulları
    oy = []
    for r in ("sivas", "ankara", "samsun", "mersin", "aydin", "istanbul"):
        ok = ("flag_qk_" + r) in flags
        if r == "samsun" and "flag_bekir_defter_sat" in flags:
            ok = False
        if r == "mersin" and "flag_sahmaran_oldur" in flags:
            ok = False
        if ok:
            flags.add("flag_oy_" + r)
            oy.append(r)
    ahi_icazeti = ("flag_qk_ankara" in flags) and ("flag_oy_ankara" in flags)
    if ahi_icazeti:
        flags.add("flag_ahi_icazeti")
    # Muhakeme ağırlığı
    W = 0
    wl = []
    if a["tanik"] in ("all", "most") or a["side"] in ("all", "most"):
        for fl in ("flag_selma_tanik", "flag_tanik_sedef", "flag_tanik_cemil", "flag_tanik_ali", "flag_tanik_ayse", "flag_dugun_yapildi"):
            flags.add(fl)
    if a["tanik"] == "all":
        flags |= {"flag_tanik_kefilsiz", "flag_nare_gordu", "flag_defter_kopya", "flag_nusret_kayit_acti", "flag_nuri_taraf_ahit"}
    elif a["tanik"] == "most":
        flags |= {"flag_defter_kopya", "flag_nusret_kayit_acti"}
    elif a["tanik"] == "few":
        flags |= {"flag_selma_tanik"}
    if a["sofra"]:
        flags.add("flag_sofra_yapildi")
    for h in M.HEARING:
        v = 0
        if h["flag"] in flags:
            v = h["w"]
        elif h.get("alt") and h["alt"] in flags:
            v = max(1, h["w"] - 1) if h["id"] != "w_murad" else 2
        if h.get("neg") and h["neg"] in flags:
            v -= 1
        W += v
        if v:
            wl.append(h["id"])
    tier = [t_ for t_ in M.HEARING_TIERS if W >= t_[0]][0]
    # sonlar
    ends = {}
    ends["A"] = "Güçlü" if (len(oy) >= 4 and ahi_icazeti) else "Kırılgan"
    ends["B"] = "Güçlü" if (tr["kurnazlik"] >= 60 and ("flag_zumrut_ortak" in flags or len(oy) <= 3)) else "Kırılgan"
    ends["C"] = "Güçlü" if (tr["yigitlik"] >= 60 or tr["hikmet"] >= 60) else "Zayıf"
    ends["C2"] = "Açık" if "flag_murad_affet" in flags else "Kapalı"
    d_ok = (len(oy) == 6 and sum(1 for i in range(1, 5) if "flag_hizir_%d" % i in flags) >= 3 and "flag_kerem_af" in flags
            and ("flag_murad_affet" in flags) and "flag_karakas_kazanildi" in flags)
    ends["D"] = "Açık" if d_ok else "Kilitli"
    chosen = a["picks"]["D14"]
    if chosen == "d" and not d_ok:
        arch_err.append((a["id"], "D seçildi ama koşullar eksik"))
    arch_rows.append(dict(id=a["id"], name=a["name"], oy=len(oy), oy_list=oy, hizir=a["hizir"], W=W, tier=tier[1], traits=dict(tr), ends=ends, chosen=chosen,
                          flag_count=len(flags)))
chk("V24", "Arketip simülasyonu: her arketip bir sona ulaşır; gizli son (D) yalnız tüm koşullarla açılır", not arch_err and all(r["chosen"] in "abcd" for r in arch_rows), str(arch_err))
d_open = [r["id"] for r in arch_rows if r["ends"]["D"] == "Açık"]
chk("V25", "Gizli son (D) en az bir arketiple ulaşılabilir ve ‘Acele Eden’ ile kilitli", ("hizir" in d_open) and ("acele" not in d_open) and ("yalniz" not in d_open), "D açık: %s" % d_open)
a_strong = [r["id"] for r in arch_rows if r["ends"]["A"] == "Güçlü"]
b_strong = [r["id"] for r in arch_rows if r["ends"]["B"] == "Güçlü"]
c_strong = [r["id"] for r in arch_rows if r["ends"]["C"] == "Güçlü"]
nat_strong = {E: [r["id"] for r in arch_rows if r["chosen"] == E.lower() and r["ends"][E] == "Güçlü"] for E in ("A", "B", "C")}
weak_seen = {E: [r["id"] for r in arch_rows if r["ends"][E] != "Güçlü"] for E in ("A", "B", "C")}
chk("V26", "Her son (A, B, C) için o sonu seçen bir arketip onu ‘güçlü’ biçimde bitirir; ‘kırılgan/zayıf’ biçim de en az bir arketipte görülür",
    all(nat_strong[E] for E in nat_strong) and all(weak_seen[E] for E in weak_seen),
    "güçlü (kendi sonunu seçen) A:%s B:%s C:%s | tüm güçlü A:%s B:%s C:%s" % (nat_strong["A"], nat_strong["B"], nat_strong["C"], a_strong, b_strong, c_strong))

# V27–V31 yan görev ağı ve denge
reg_unlock_at = {"sivas": 0}
for p in PERDES:
    if p["unlock"] and p["unlock"].get("region"):
        reg_unlock_at.setdefault(p["unlock"]["region"], p["no"])
side_reg_err = [(s_["id"], s_["region"], s_["avail"]) for s_ in S.SIDE if reg_unlock_at.get(s_["region"], 99) >= s_["avail"] and s_["region"] != "sivas"]
side_reg_err = [x for x in side_reg_err if reg_unlock_at.get(x[1], 99) > x[2]]
chk("V27", "Yan görev bölgesi, görevin açıldığı Perde’ye dek açılmış", not side_reg_err, str(side_reg_err[:6]))
SIDE_IDS = {s_["id"] for s_ in S.SIDE}
ref_missing = sorted({(p["no"], q) for p in PERDES for q in p["side"] if q not in SIDE_IDS})
chk("V28", "Perde’lerin ‘yan görev bağı’ kimlikleri yan görev listesinde var", not ref_missing, str(ref_missing[:8]))
referenced = {q for p in PERDES for q in p["side"]}
orphans = sorted(SIDE_IDS - referenced)
# G (sıcak) görevler isteğe bağlı olarak Perde bağsız olabilir
orph_hard = [o for o in orphans if not o.startswith(("q_koy", "q_incir", "q_ipek", "q_hamsi"))]
chk("V29", "Her yan görev en az bir Perde’den bağlanıyor (Sıcak görevler hariç)", not orph_hard, str(orph_hard[:10]))
tone_cnt = collections.Counter(t_ for p in PERDES for t_ in p["tone"])
chk("V30", "Dört özellik de Perde tonlarında dengeli (her biri ≥ %30)", all(tone_cnt[t_] >= 0.30 * 63 for t_ in TRAITS), str(dict(tone_cnt)))
hz = [p["no"] for p in PERDES if p["hizir"]]
chk("V31", "Hızır izi: dört Perde (P1, P17, P34, P56) ve flag_hizir_1..4", hz == [1, 17, 34, 56] and all(("flag_hizir_%d" % i) in SET_BY for i in range(1, 5)), str(hz))

# V32 Oyuncuya görünen metinlerde ‘Konsey’ adı P24’e dek geçmez (R4 ifşası); NPC etiketleri de
leak = [(p["no"], f_) for p in PERDES if p["no"] < 24 for f_ in ("title", "sum", "hook", "recap") if "Konsey" in (p.get(f_) or "")]
first_seen = {}
for p in PERDES:
    for n_ in p["npcs"]:
        first_seen.setdefault(n_, p["no"])
leak += [(first_seen[n_], n_) for n_ in sorted(NEW_NPC_IDS) if first_seen.get(n_, 99) < 24 and "Konsey" in C.CAST[n_].get("tag", C.CAST[n_]["role"])]
chk("V32", "P24’e dek oyuncuya görünen metin ve NPC etiketlerinde ‘Konsey’ adı geçmez", not leak, str(leak[:8]))

# V33 Mektup taşıyıcısı o Perde’de sahnede bulunur
by_no = {p_["no"]: p_ for p_ in PERDES}
lt_err = [(l_["id"], l_["carrier"]) for l_ in M.LETTERS if l_["carrier"] not in by_no[l_["perde"]]["npcs"]]
chk("V33", "Her mektubun taşıyıcısı (carrier) mektubun geldiği Perde’de sahnededir", not lt_err, str(lt_err))

# V34 göç benzetimi: her kanon ilerleme indeksi (0–16) için göç sonrası durum
PNO = {p_["id"]: p_["no"] for p_ in PERDES}
recipes_canon_ = load("recipes.json")
recipes_canon_ = recipes_canon_.get("recipes", recipes_canon_) if isinstance(recipes_canon_, dict) else recipes_canon_
mig_states, mig_err2 = [], []
for idx in range(0, 17):
    last = max([PNO[new] for old, new in M.MIGRATION[:idx]] or [0])
    nxt = [p_["no"] for p_ in PERDES if p_["no"] > last]
    active = nxt[0] if nxt else None
    need_flags = sorted({n_["id"] for p_ in PERDES if p_["no"] > last for n_ in p_["needs"] if n_["t"] == "flag"})
    auto = [f_ for f_ in need_flags if any(f_ in p_["sets"] for p_ in PERDES if p_["no"] <= last)]
    unreachable = [f_ for f_ in need_flags if f_ not in auto and not any(f_ in p_["sets"] for p_ in PERDES if p_["no"] > last)]
    if unreachable:
        mig_err2.append((idx, "erişilemeyen kapı bayrağı", unreachable))
    if active is None:
        mig_err2.append((idx, "etkin Perde yok"))
    # göçte verilecek hikâye eşyaları: atlanan Perde’lerin ‘give’ eşyaları; kanon adım ödülü eşyaları (eski motor zaten verdi) ve kapıda tüketilen eşyalar hariç
    consumed_ = {n_["id"] for p_ in PERDES for n_ in p_["needs"] if n_["t"] == "item" and n_.get("consume")}
    canon_step_items_ = {STEP[o_].get("rewItem") for o_, n_ in M.MIGRATION[:idx] if STEP.get(o_, {}).get("rewItem")}
    grant_ = []
    for p_ in PERDES:
        if p_["no"] <= last:
            for g_ in p_["give"]:
                if g_["id"] not in consumed_ and g_["id"] not in canon_step_items_ and g_["id"] not in grant_:
                    grant_.append(g_["id"])
    auto_hizir_ = ["flag_hizir_%d" % (k_ + 1) for k_, pn_ in enumerate([1, 17, 34, 56]) if pn_ <= last]
    auto_clues_ = [c_ for p_ in PERDES if p_["no"] <= last for c_ in p_["clues"]]
    # kapıda gereken hikâye eşyası: ya sonraki bir Perde verir, ya tarifle üretilir, ya da göçte verilir
    rec_out_ = {r_["out"] for r_ in C.NEW_RECIPES} | {r_["outputItemId"] for r_ in recipes_canon_}
    for p_ in PERDES:
        if p_["no"] > last:
            for n_ in p_["needs"]:
                if n_["t"] == "item" and n_["id"] in NEW_ITEM_IDS and n_["id"] not in rec_out_:
                    givers_ = [q_["no"] for q_ in PERDES if any(g_["id"] == n_["id"] for g_ in q_["give"])]
                    if not any(gn_ > last and gn_ < p_["no"] for gn_ in givers_) and n_["id"] not in grant_:
                        mig_err2.append((idx, "kapıda gereken hikâye eşyası edinilemez", (p_["no"], n_["id"])))
    cdec = []
    for d_ in M.DECISIONS:
        if d_["canon"] and d_["perde"] <= last:
            cdec.append(dict(decision=d_["key"], options=[dict(canonOpt=M.CANON_OPT_MAP[(d_["no"], o_["id"])], flag=o_["flag"]) for o_ in d_["opts"] if (d_["no"], o_["id"]) in M.CANON_OPT_MAP]))
    mig_states.append(dict(canonIndex=idx, lastDoneCanonStep=(M.MIGRATION[idx - 1][0] if idx else None), completedThroughNo=last,
                           completedCount=last, activePerdeId=(PBY[active]["id"] if active else None), activePerdeNo=active, autoSetFlags=auto, autoHizirFlags=auto_hizir_,
                           grantItems=grant_, autoClueCount=len(auto_clues_), autoClues=auto_clues_, canonDecisionsDone=cdec))
chk("V34", "Göç benzetimi: her kanon indeksi (0–16) için etkin Perde var; kapı bayrakları ve kapıda gereken hikâye eşyaları edinilebilir", not mig_err2, str(mig_err2[:6]))

# V35 Yeni eşya/tarif/NPC kayıtları kanon şemasına uygun (yükleyici çökmesin) ve yer tutucu ad yok
RARITY_OK = {"common", "uncommon", "rare", "very_rare", "legendary", "legacy"}
CAT_OK = {i_["category"] for i_ in items_canon} | {"relic", "resource"}
recipes_canon = load("recipes.json")
recipes_canon = recipes_canon.get("recipes", recipes_canon) if isinstance(recipes_canon, dict) else recipes_canon
REC_KEYS = set().union(*[set(r_) for r_ in recipes_canon])
ITEM_REQ = {"id", "nameKey", "category", "rarity", "tier", "baseValue", "spriteId", "tags"}
REC_REQ = {"id", "nameKey", "skill", "requiredLevel", "baseDurationSec", "xpReward", "inputs", "outputItemId", "outputQty"}
NPC_REQ = set().union(*[set(n_) for n_ in npcs_canon])
schema_err = []
for i_ in CANON_NEW_ITEMS:
    if not ITEM_REQ <= set(i_):
        schema_err.append((i_["id"], "eksik alan", sorted(ITEM_REQ - set(i_))))
    if i_["rarity"] not in RARITY_OK:
        schema_err.append((i_["id"], "nadirlik", i_["rarity"]))
    if i_["category"] not in CAT_OK:
        schema_err.append((i_["id"], "kategori", i_["category"]))
    if not (isinstance(i_["tier"], int) and isinstance(i_["baseValue"], int)):
        schema_err.append((i_["id"], "tür", "tier/baseValue tamsayı olmalı"))
    if i_["id"] in ITEM_IDS:
        schema_err.append((i_["id"], "çakışma", "kanonda zaten var"))
for r_ in CANON_NEW_RECIPES:
    if set(r_) != REC_REQ or not REC_REQ <= REC_KEYS:
        schema_err.append((r_["id"], "alan kümesi", sorted(set(r_) ^ REC_REQ)))
    if r_["skill"] not in SKILLS:
        schema_err.append((r_["id"], "beceri", r_["skill"]))
    if r_["outputItemId"] not in ALL_ITEMS or any(x_["itemId"] not in ALL_ITEMS for x_ in r_["inputs"]):
        schema_err.append((r_["id"], "kimlik", "girdi/çıktı eşya yok"))
    if not (3.0 <= r_["baseDurationSec"] <= 10.0):
        schema_err.append((r_["id"], "süre", r_["baseDurationSec"]))
for i_ in C.NEW_ITEMS:
    if not i_["name"].strip() or i_["name"] == i_["id"]:
        schema_err.append((i_["id"], "ad", "yer tutucu"))
for r_ in C.NEW_RECIPES:
    if not r_["name"].strip():
        schema_err.append((r_["id"], "ad", "boş"))

# ----------------------------------------------------------------- JSON dışa aktarımları
perde_json = []
for p in PERDES:
    k = kisim_of(p["no"])
    perde_json.append(dict(
        id=p["id"], no=p["no"], kisim=k["id"], title=p["title"], titleKey="story.%s.title" % p["id"], summaryKey="story.%s.sum" % p["id"],
        regionId=p["region"], nodeId=p["node"], npcs=p["npcs"], kind=p["kind"], beat=p["beat"],
        gate=dict(afterSimHours=SCH[p["no"]]["gap"], cumSimHours=SCH[p["no"]]["cum"], needs=p["needs"], reads=p["reads"]),
        decisionId=p["decision"], setsFlags=p["sets"], readsFlags=p["reads"], clues=p["clues"], plants=p["plants"], payoffs=p["payoffs"],
        sideQuests=p["side"], unlocks=p["unlock"], enemyId=p["enemy"], hostage=p["rehine"], hizir=p["hizir"], originVariants=p["origin"], letter=p["letter"],
        legacyStepId=p["legacy"], reward=p["reward"], giveItems=p["give"], wordsBudget=p["words"], readMinutes=round(read_min[p["no"]], 1)))
jdump("perde_catalog.json", perde_json)
jdump("kisim_catalog.json", [dict(k, gaps=k["gaps"]) for k in KISIM])
jdump("alti_kapi.json", C.KAPI)
jdump("kader_kararlari.json", M.DECISIONS)
jdump("ifsalar.json", [dict(id=r["id"], perde=r["perde"], title=r["title"], truth=r["truth"], clues=[dict(id=c, perde=n, mode=M.CLUE_MOD.get(c)) for c, n in cl], ok=ok) for r, cl, e, mo, ok in reveal_rows])
jdump("ipuclari.json", [dict(id=c, perde=n, mode=M.CLUE_MOD.get(c)) for c, n in sorted(clue_perde.items(), key=lambda x: (x[1], x[0]))])
jdump("foreshadow_defteri.json", [dict(id=f, plantedAt=plant_at[f], payoffAt=payoff_at.get(f, []), meaning=M.FS_DOC.get(f, "")) for f in sorted(plant_at, key=lambda x: (plant_at[x], x))])
flag_json = []
for f in ALL_FLAGS:
    flag_json.append(dict(id=f, desc=flag_desc(f), setBy=sorted(set(SET_BY.get(f, []))), readBy=sorted(set(READ_BY.get(f, [])), key=str)))
jdump("bayrak_sozlugu.json", flag_json)
jdump("yan_gorevler.json", S.SIDE)
jdump("sonlar.json", M.ENDINGS)
jdump("muhakeme_taniklari.json", dict(witnesses=M.HEARING, tiers=[dict(min=a, name=b, note=c) for a, b, c in M.HEARING_TIERS]))
jdump("iliski_yaylari.json", M.ARCS)
jdump("dlc_kancalari.json", M.DLC)
jdump("migration_map.json", [dict(oldStepId=o, newPerdeId=n) for o, n in M.MIGRATION])
jdump("migration_states.json", mig_states)
jdump("canon_secenekler.json", [dict(decisionNo=d_["no"], decision=d_["key"], bookOption=o_["id"], flag=o_["flag"], **o_["canon"], traitGain=o_["gain"]) for d_ in M.DECISIONS for o_ in d_["opts"] if "canon" in o_])
jdump("mektuplar.json", M.LETTERS)
jdump("miths.json", M.MYTHS)
jdump("eklenen_esyalar.json", CANON_NEW_ITEMS)
jdump("eklenen_tarifler.json", CANON_NEW_RECIPES)
jdump("tempo_cizelgesi.json", dict(totalSimHours=round(TOTAL_H, 1), personas=personas, schedule=sched, skillGates=[dict(perde=a, skill=b, lv=c, hoursBestRate=round(d, 2), cumSimHours=e) for a, b, c, d, e in skill_gates]))
jdump("arketip_simulasyonu.json", arch_rows)

# NPC eklemeleri: mevcut düz npcs.json biçimi
LOVE = {"npc_murad": "item_sivas_boregi", "npc_zumrut": "item_has_ipek", "npc_rustem": "item_oltu_tasi", "npc_nusret": "item_pot_sifa", "npc_rifat": "item_demir_kulce",
        "npc_hacibekir": "item_sivas_boregi", "npc_mahmut": "item_dag_kekigi", "npc_karakas": "item_horasan_kilic", "npc_boz_omer": "item_sivas_boregi", "npc_belkis": "item_ay_cicegi",
        "npc_kerem": "item_oltu_tasi", "npc_ferhat": "item_deniz_pusulasi", "npc_yorgo": "item_has_ipek", "npc_nuri": "item_sivas_boregi"}
npc_add = []
for nid in sorted(NEW_NPC_IDS):
    c = C.CAST[nid]
    slug = nid.replace("npc_", "")
    gun, gece, kis = c["lines"] if "lines" in c else ("", "", "")
    npc_add.append(dict(id=nid, nameKey="npc.%s.name" % slug, originLabel=c.get("tag", c["role"]), nodeId=c["node"], regionId=NODE[c["node"]]["regionId"], roleTag=c.get("tag", c["role"]).split("·")[0].strip(),
                        portraitId="prt_%s" % slug, gender=c["gender"], marriageable=bool(c["marry"]), lovedItemId=LOVE.get(nid, "item_sivas_boregi"),
                        spouseDailyGold=15 if c["marry"] else 0, initialRel=10 if nid not in ("npc_murad",) else 0, dayLine=gun, nightLine=gece, winterLine=kis))
jdump("npcs_additions.json", npc_add)
for n_ in sorted(NEW_NPC_IDS):
    n_add = [x_ for x_ in npc_add if x_["id"] == n_]
    if not n_add or not NPC_REQ <= set(n_add[0]):
        schema_err.append((n_, "npc alan", sorted(NPC_REQ - set(n_add[0])) if n_add else "kayıt yok"))
chk("V35", "Yeni eşya/tarif/NPC kayıtları kanon yükleyici şemasına uygun; yer tutucu ad yok", not schema_err, str(schema_err[:6]))

# tr_story anahtarları
tr = {}
for p in PERDES:
    tr["story.%s.title" % p["id"]] = p["title"]
    tr["story.%s.sum" % p["id"]] = p["sum"]
    for i, sc in enumerate(p["scenes"], 1):
        tr["story.%s.scene%d" % (p["id"], i)] = sc
    tr["story.%s.info" % p["id"]] = p["info"]
    tr["story.%s.hook" % p["id"]] = p["hook"]
for d in M.DECISIONS:
    tr["story.decision.%s.q" % d["no"]] = d["q"]
    tr["story.decision.%s.title" % d["no"]] = d["title"]
    for o in d["opts"]:
        tr["story.decision.%s.%s" % (d["no"], o["id"])] = o["label"]
for nid in sorted(NEW_NPC_IDS):
    c = C.CAST[nid]
    tr["npc.%s.name" % nid.replace("npc_", "")] = c["name"]
for k in KISIM:
    tr["story.kisim.%d.name" % k["no"]] = k["name"]
for it in C.NEW_ITEMS:
    tr["item.%s.name" % it["id"].replace("item_", "")] = it["name"]
for rc in C.NEW_RECIPES:
    tr["rec.%s.name" % rc["id"].replace("rec_", "")] = rc["name"]
jdump("tr_story.json", tr)

# ----------------------------------------------------------------- MD parçaları
# 1) Kısım özeti
rows = []
for k in KISIM:
    a, b = k["perde"]
    hrs = SCH[b]["cum"] - (SCH[a - 1]["cum"] if a > 1 else 0)
    w = sum(PBY[n]["words"] for n in range(a, b + 1))
    rows.append(("K%d" % k["no"], k["name"], k["season"], C.REGION_NAME[k["region"]], "P%02d–P%02d" % (a, b), "Perde %s" % k["act"], k["circle"], "%.1f" % hrs, "%d" % w, k["festival"]))
gen("kisim_ozet", table(["Kısım", "Ad", "Mevsim (tat)", "Bölge", "Perde", "Perde-Perde", "Story Circle", "Sim. saat", "Sözcük", "Şenlik"], rows))

# 2) Perde kartları (Kısım başına)
def gate_text(g):
    if g["t"] == "skill":
        return "beceri: %s ≥ %d" % (g["id"], g["lv"])
    if g["t"] == "item":
        return "%s ×%d%s" % (g["id"], g["qty"], " (tüketilir)" if g.get("consume") else "")
    if g["t"] == "flag":
        return "bayrak: %s" % g["id"]
    if g["t"] == "gold":
        return "%d akçe" % g["n"]
    if g["t"] == "rel":
        return "ilişki: %s ≥ %d" % (g["npc"], g["min"])
    return str(g)


def npc_label(nid):
    if nid in C.CAST:
        return C.CAST[nid]["name"]
    if nid in NPC_CANON:
        key = NPC_CANON[nid].get("nameKey", nid)
        return key
    return nid


NPC_NAME = {
    "npc_hanci_hagop": "Hancı Hagop", "npc_defne": "Şifacı Defne", "npc_matteo_conti": "Matteo Conti", "npc_eleni": "Kaptan Eleni", "npc_ankara_ahi": "Ahi Baba Süleyman",
    "npc_karadeniz_temel": "Reis Temel", "npc_marmara_emine": "İpekçi Emine", "npc_karadeniz_zeynep": "Yaylalı Zeynep", "npc_mehmet": "Kervancı Mehmet", "npc_ankara_selma": "Sofçu Selma",
    "npc_sivas_dursun": "Dursun Usta", "npc_akdeniz_defne_kuzeni": "Baharatçı Selin", "npc_akdeniz_kaya_kardesi": "Yörük Ali", "npc_ege_zeytin": "Zeytinci Ayşe", "npc_marmara_hagop_kuzeni": "Hancı Kirkor",
    "npc_murad": "Murad", "npc_zumrut": "Zümrüt Hatun", "npc_rustem": "Rüstem Ağa", "npc_nusret": "Nusret Efendi", "npc_rifat": "Rıfat Bey", "npc_hacibekir": "Hacı Bekir", "npc_mahmut": "Mahmut Efendi",
    "npc_karakas": "Karakaş Doğan", "npc_boz_omer": "Boz Ömer", "npc_belkis": "Belkıs", "npc_kerem": "Kerem", "npc_ferhat": "Ferhat Reis", "npc_yorgo": "Yorgo", "npc_nuri": "Galatalı Nuri", "npc_hatice": "Hatice", "trv_yesil_dervis": "Yeşil Hırkalı Yolcu",
}
NAME = lambda n: NPC_NAME.get(n, n)
TONE_TR = TRAIT_TR


def perde_card(p):
    k = kisim_of(p["no"])
    s = SCH[p["no"]]
    L = []
    L.append("#### P%02d · %s" % (p["no"], p["title"]))
    meta = [
        "**Yer:** %s · `%s`" % (C.REGION_NAME[p["region"]], p["node"]),
        "**Kişiler:** " + ", ".join(NAME(n) for n in p["npcs"]),
        "**Tür / vuruş:** %s — %s" % (KIND_TR.get(p["kind"], p["kind"]), p["beat"]),
        "**Süre:** önceki Perde’den ≥ %.1f sim. saat sonra (kümülatif %.1f sa) · okuma ≈ %.1f dk" % (s["gap"], s["cum"], read_min[p["no"]]),
    ]
    L.append("  \n".join("- " + m for m in meta).replace("  \n", "\n"))
    L.append("")
    L.append("> %s" % p["sum"])
    L.append("")
    L.append("**Sahneler:** " + " · ".join("(%d) %s" % (i + 1, sc) for i, sc in enumerate(p["scenes"])))
    L.append("")
    L.append("**Oyuncu öğrenir:** %s  \n**Kanca:** %s" % (p["info"], p["hook"]))
    extra = []
    if p["needs"]:
        extra.append("**Kapı (mekanik):** " + "; ".join(gate_text(g) for g in p["needs"]))
    if p["decision"]:
        extra.append("**Karar:** `%s`" % p["decision"])
    if p["enemy"]:
        extra.append("**Düşman:** `%s` (barışçıl çözüm var [P])" % p["enemy"])
    if p["sets"]:
        extra.append("**Bayrak (set):** " + ", ".join("`%s`" % f for f in p["sets"]))
    if p["reads"]:
        extra.append("**Bayrak (okur):** " + ", ".join("`%s`" % f for f in p["reads"]))
    if p["clues"]:
        extra.append("**İpucu:** " + ", ".join("`%s`" % f for f in p["clues"]))
    if p["plants"]:
        extra.append("**Tohum:** " + ", ".join("`%s`" % f for f in p["plants"]))
    if p["payoffs"]:
        extra.append("**Meyve:** " + ", ".join("`%s`" % f for f in p["payoffs"]))
    if p["side"]:
        extra.append("**Yan görev bağı:** " + ", ".join("`%s`" % f for f in p["side"]))
    if p["unlock"]:
        un = []
        if p["unlock"].get("region"):
            un.append("bölge `%s`" % p["unlock"]["region"])
        if p["unlock"].get("nodes"):
            un.append("düğümler " + ", ".join("`%s`" % n for n in p["unlock"]["nodes"]))
        extra.append("**Açılır:** " + "; ".join(un))
    rw = p["reward"]
    if rw:
        parts = []
        if rw.get("akce"):
            parts.append("%d akçe" % rw["akce"])
        if rw.get("item"):
            parts.append("`%s`" % rw["item"])
        if parts:
            extra.append("**Ödül:** " + " + ".join(parts))
    if p["give"]:
        extra.append("**Verilen eşya:** " + ", ".join("`%s`" % g["id"] for g in p["give"]))
    if p["letter"]:
        extra.append("**Mektup:** %s" % p["letter"])
    flags = []
    if p["origin"]:
        flags.append("köken varyantı")
    if p["hizir"]:
        flags.append("Hızır izi")
    if p["rehine"]:
        flags.append("rehine")
    if p["legacy"]:
        flags.append("kanon adım `%s`" % p["legacy"])
    if flags:
        extra.append("**Not:** " + ", ".join(flags))
    if p["tone"]:
        extra.append("**Ton seçenekleri:** " + " / ".join(TONE_TR.get(t_, t_) for t_ in p["tone"]))
    L.extend("- " + e for e in extra)
    return "\n".join(L)


for k in KISIM:
    a, b = k["perde"]
    L = []
    for n in range(a, b + 1):
        L.append(perde_card(PBY[n]))
        L.append("")
    gen("perde_kisim_%d" % k["no"], "\n".join(L))

# 3) Kararlar
rows = []
for d in M.DECISIONS:
    for i, o in enumerate(d["opts"]):
        _ce = ""
        if "canon" in o:
            _c = o["canon"]
            _ce = "; +%d akçe" % _c["akce"] + ((", `%s`" % _c["item"]) if _c["item"] else "") + ((", +%d★" % _c["stars"]) if _c["stars"] else "") + " [P kanon]"
        rows.append((d["no"] if i == 0 else "", ("P%02d" % d["perde"]) if i == 0 else "", ("`%s`" % d["key"]) if i == 0 else "", d["title"] if i == 0 else "", o["label"],
                     TRAIT_TR[o["trait"]] + " +%d" % o["gain"], "`%s`" % o["flag"], o["effect"] + _ce, o["cost"], "✓ kanon" if d["canon"] and i == 0 else ""))
gen("kararlar", table(["#", "Perde", "Karar anahtarı", "Başlık", "Seçenek", "Özellik", "Bayrak", "Etki", "Bedel", "Kanon"], rows))
gen("karar_sorulari", "\n".join("- **%s · %s** (P%02d): %s" % (d["no"], d["title"], d["perde"], d["q"]) for d in M.DECISIONS))

# 4) İfşalar
rows = []
for r, cl, earlier, mods, ok in reveal_rows:
    rows.append((r["id"], "P%02d" % r["perde"], r["title"], r["truth"],
                 ", ".join("P%02d %s" % (n, M.CLUE_MOD.get(c, "?")) for c, n in earlier), "%d/%d" % (len(earlier), len(r["clues"])), "✓" if ok else "✗"))
gen("ifsalar", table(["#", "Perde", "İfşa", "Gerçek", "Önceki ipuçları (Perde, kip)", "Önce/Top.", "3-İpucu"], rows))
rows = [(c, "P%02d" % n, M.CLUE_MOD.get(c, "?"), ", ".join(r["id"] for r in M.REVEALS if c in r["clues"])) for c, n in sorted(clue_perde.items(), key=lambda x: (x[1], x[0]))]
gen("ipuclari", table(["İpucu", "Perde", "Kip", "Bağlı ifşa"], rows))

# 5) Foreshadow
rows = []
for f in sorted(plant_at, key=lambda x: (plant_at[x], x)):
    rows.append(("`%s`" % f, "P%02d" % plant_at[f], ", ".join("P%02d" % n for n in sorted(set(payoff_at.get(f, [])))), M.FS_DOC.get(f, "")))
gen("foreshadow", table(["Tohum", "Ekildi", "Meyve", "Anlam"], rows))

# 6) Bayrak sözlüğü
rows = []
for f in ALL_FLAGS:
    rows.append(("`%s`" % f, flag_desc(f), ", ".join(sorted(set(SET_BY.get(f, [])))), ", ".join(sorted(set(str(x) for x in READ_BY.get(f, []))))))
gen("bayraklar", table(["Bayrak", "Anlam", "Set eden", "Okuyan"], rows))

# 7) Yan görevler
rows = []
for s in S.SIDE:
    rows.append(("`%s`" % s["id"], s["tip"], s["title"], NAME(s["giver"]), C.REGION_NAME.get(s["region"], s["region"]), "P%02d" % s["avail"], ", ".join("P%02d" % n for n in s["main"]), s["sum"], s["reward"]))
gen("yan_gorevler", table(["Kimlik", "Tip", "Başlık", "Veren", "Bölge", "Açılır", "Ana bağ", "Özet", "Ödül"], rows))
cnt = collections.Counter(s["tip"] for s in S.SIDE)
gen("yan_gorev_ozet", table(["Tip", "Açıklama", "Adet"], [(k_, S.TIP[k_], cnt[k_]) for k_ in "KABCDEFG"] + [("", "**Toplam**", sum(cnt.values()))]))

# 8) Sonlar / Muhakeme / İlişki / DLC / Göç
gen("sonlar", table(["Son", "Ad", "Özellik", "Kanon bonusu", "Fikir", "Güçlü biçim şartı", "Zayıf biçim", "Uyuyanlar", "Bedel"],
                    [(e["id"], e["name"], TRAIT_TR.get(e["trait"], e["trait"]), e["canon"], e["idea"], e["strong"], e["weak"], e["sleepers"], e["cost"]) for e in M.ENDINGS]))
gen("muhakeme", table(["Tanık", "Bayrak", "Ağırlık", "Kanıtladığı", "Alternatif/Olumsuz"],
                      [(h["name"], "`%s`" % h["flag"], h["w"], h["proves"], ", ".join(x for x in (("`%s` (alt)" % h["alt"]) if h.get("alt") else "", ("`%s` (−1)" % h["neg"]) if h.get("neg") else "") if x)) for h in M.HEARING])
    + "\n\n" + table(["Ağırlık ≥", "Karar", "Sonuç"], [(a, b, c) for a, b, c in M.HEARING_TIERS]) + "\n\nEn yüksek toplam ağırlık: %d." % sum(h["w"] for h in M.HEARING))
gen("iliski", table(["Yoldaş", "Yalanı", "Hakikati", "Anahtar Perde", "30", "60", "90", "Son"],
                    [(a["name"], a["lie"], a["truth"], ", ".join("P%02d" % n for n in a["key"]), a["heart30"], a["heart60"], a["heart90"], a["end"]) for a in M.ARCS]))
gen("dlc", table(["Paket", "Ad", "Kanca", "Bağ", "Etiket"], [(d["id"], d["name"], d["hook"], d["tie"], d["w"]) for d in M.DLC]))
leg_rows = []
for old, new in M.MIGRATION:
    s = STEP.get(old, {})
    leg_rows.append(("`%s`" % old, s.get("title", ""), "`%s`" % new, s.get("akce", ""), s.get("rewItem", "") or "", "%s +%s" % (s.get("trait", ""), s.get("traitGain", "")) if s else "", ("bölge " + s["unlockRegion"]) if s and s.get("unlockRegion") else ""))
gen("migration", table(["Eski adım", "Eski başlık", "Yeni Perde", "Akçe", "Ödül eşyası", "Özellik", "Bölge"], leg_rows))
gen("migration_durumlari", table(["Kanon ilerleme (indeks)", "Son biten kanon adım", "Göçte ‘tamam’ sayılan Perde", "Etkin Perde", "Otomatik set: kapı bayrakları", "Otomatik set: Hızır izleri [Ö]", "Verilen hikâye eşyaları [Ö]", "Defter’e işlenen ipucu [Ö]"],
    [(m_["canonIndex"], ("`%s`" % m_["lastDoneCanonStep"]) if m_["lastDoneCanonStep"] else "—", "P01–P%02d" % m_["completedThroughNo"] if m_["completedThroughNo"] else "—",
      "`%s` (P%02d)" % (m_["activePerdeId"], m_["activePerdeNo"]), ", ".join("`%s`" % f_ for f_ in m_["autoSetFlags"]) or "—",
      ", ".join("`%s`" % f_.replace("flag_", "") for f_ in m_["autoHizirFlags"]) or "—", ", ".join("`%s`" % i_ for i_ in m_["grantItems"]) or "—", m_["autoClueCount"] or "—") for m_ in mig_states]))
_cs_rows = []
for d_ in M.DECISIONS:
    for o_ in d_["opts"]:
        if "canon" in o_:
            c_ = o_["canon"]
            bonus = ", ".join(x_ for x_ in (("zanaat hızı +%%%g" % c_["craftPct"]) if c_["craftPct"] else "", ("pazar kârı +%%%g" % c_["marketPct"]) if c_["marketPct"] else "", ("savaş +%d" % c_["combat"]) if c_["combat"] else "") if x_)
            _cs_rows.append((d_["no"], "`%s`" % d_["key"], "`%s`" % c_["opt"], o_["label"], "`%s`" % o_["flag"], "%s +%d" % (TRAIT_TR[o_["trait"]], o_["gain"]), c_["akce"],
                             ("`%s`" % c_["item"]) if c_["item"] else "—", ("+%d★" % c_["stars"]) if c_["stars"] else "—", bonus or "—"))
gen("canon_secenekler", table(["Karar", "Kanon karar anahtarı", "Kanon seçenek kimliği [P]", "Kitap seçeneği", "Kitap bayrağı", "Özellik", "Seçenek akçesi", "Seçenek eşyası", "★", "Kalıcı bonus"], _cs_rows))
gen("yeni_esyalar", table(["Kimlik", "Ad (tr)", "Tür", "Nadirlik", "Ticaret", "Not"], [("`%s`" % i["id"], i["name"], i["cat"], i["rarity"], "hayır" if i["nontrade"] else "evet (değer %d)" % i["base"], i["note"]) for i in C.NEW_ITEMS])
    + "\n\n" + table(["Tarif", "Ad (tr)", "Beceri", "Seviye", "Süre", "Girdiler", "Çıktı", "XP"], [("`%s`" % r["id"], r["name"], r["skill"], r["lv"], "%g sn" % r["dur"], ", ".join("%s×%d" % (a, b) for a, b in r["inputs"]), "`%s`" % r["out"], r["xp"]) for r in C.NEW_RECIPES]))

# kadro
rows = []
for nid, c in C.CAST.items():
    if nid == "player":
        continue
    cn = NPC_CANON.get(nid)
    ov = ""
    if cn:
        reg = cn.get("regionId")
        if not reg:
            ov = "regionId yok → sunum geçersiz kılma gerekir"
        elif reg != NODE.get(c["node"], {}).get("regionId"):
            ov = "kanon bölge %s ≠ hikâye bölgesi %s → geçersiz kılma" % (reg, NODE.get(c["node"], {}).get("regionId"))
    rows.append((c["name"], "`%s`" % nid, c["status"], c["role"], "`%s`" % c["node"], "E" if c["gender"] == "male" else ("K" if c["gender"] == "female" else "-"), "✓" if c["marry"] else "", ov))
gen("kadro", table(["Ad", "Kimlik", "Durum", "Rol", "Düğüm", "Cins.", "Evlilik adayı", "Not (varlık)"], rows))

# tempo
rows = []
for p in PERDES:
    s = SCH[p["no"]]
    rows.append(("P%02d" % p["no"], p["title"], "K%d" % kisim_of(p["no"])["no"], "%.1f" % s["gap"], "%.1f" % s["cum"],
                 "%d" % math.ceil(s["cum"] / 4.0), "%d" % math.ceil(s["cum"] / 7.6), "%d" % math.ceil(s["cum"] / 11.2), "%.1f" % read_min[p["no"]]))
gen("tempo_perde", table(["Perde", "Başlık", "Kısım", "Boşluk (sa)", "Kümülatif (sa)", "Gün (1 oturum)", "Gün (2 oturum)", "Gün (3 oturum)", "Okuma (dk)"], rows))
gen("tempo_persona", table(["Persona", "Sim. saat/gün", "Hikâye süresi (gün)", "Not"], [(x["name"], "%.1f" % x["h_per_day"], "%.0f" % x["days"], x["note"]) for x in personas]))
rows = [("P%02d" % a, b, c, "%.2f" % d, "%.1f" % e, "%.1f%%" % (100 * d / e)) for a, b, c, d, e in skill_gates]
gen("beceri_kapilari", table(["Perde", "Beceri", "Seviye", "Tek beceri en-iyi-hız (sa)", "O ana dek geçen sim. saat", "Oran"], rows)
    + "\n\nToplam beceri-kapısı yükü (çakışma yok varsayımıyla) ≈ %.2f sim. saat = hikâye süresinin %%%.1f’i." % (detour_total, 100 * detour_total / TOTAL_H))
rows = [("`%s`" % i, q) for i, q in sorted(item_load.items(), key=lambda x: -x[1])]
gen("esya_yuku", table(["Eşya", "Toplam gereken (hikâye kapıları)"], rows))
# sözcük bütçesi
rows = []
for k in KISIM:
    a, b = k["perde"]
    w = sum(PBY[n]["words"] for n in range(a, b + 1))
    rows.append(("K%d %s" % (k["no"], k["name"]), "%d" % w, "%.0f" % (w / WPM)))
rows.append(("**Toplam**", "**%d**" % tot_words, "**%.0f**" % (tot_words / WPM)))
gen("sozcuk_butcesi", table(["Kısım", "Sözcük bütçesi (ana)", "Okuma (dk)"], rows))
# arketip
rows = []
for r in arch_rows:
    rows.append((r["name"], r["oy"], r["hizir"], r["W"], r["tier"], TRAIT_TR["yigitlik"][:1] + "%d/" % r["traits"]["yigitlik"] + TRAIT_TR["hikmet"][:1] + "%d/" % r["traits"]["hikmet"] + TRAIT_TR["merhamet"][:1] + "%d/" % r["traits"]["merhamet"] + TRAIT_TR["kurnazlik"][:1] + "%d" % r["traits"]["kurnazlik"],
                 r["ends"]["A"], r["ends"]["B"], r["ends"]["C"], r["ends"]["C2"], r["ends"]["D"], r["chosen"].upper()))
gen("arketipler", table(["Arketip", "Oy", "Hızır", "Muhakeme W", "Karar", "Yiğ/Hik/Mer/Kur", "A", "B", "C", "C2", "D", "Seçilen"], rows))
# kimlik önekleri
pref = collections.Counter(re.match(r"([a-z]+)_", x).group(1) for x in list(ALL_FLAGS) + [p["id"] for p in PERDES] + sid)
gen("kimlik_sozlugu", table(["Önek", "Kullanım", "Örnek", "Adet"], [
    ("sp_", "Ana hikâye Perde’si (63)", "sp_22_kokunun_haritasi", len(PERDES)), ("sk_", "Kısım (9)", "sk_4_bag_bozumu", len(KISIM)),
    ("flag_", "Dünya bayrağı", "flag_oy_sivas", len(ALL_FLAGS)), ("clue_", "İpucu", "clue_kapak_cizik", len(clue_perde)),
    ("fs_", "Foreshadow tohumu", "fs_kapi_tasi", len(plant_at)), ("q_", "Yeni yan görev", "q_kefalet_sivas", sum(1 for s in S.SIDE if s["id"].startswith("q_"))),
    ("sq_", "Mevcut yan görev [P]", "sq_oltu_muhur", sum(1 for s in S.SIDE if s["id"].startswith("sq_"))), ("d_ / act*", "Kalıcı karar anahtarı", "d_matteo_kefil", len(M.DECISIONS)),
    ("R", "İfşa", "R6", len(M.REVEALS)), ("L / F", "Mektup / sahte mektup", "L5, F1", len(M.LETTERS)), ("M", "Mit (masal)", "M3", len(M.MYTHS)), ("story.* (tr)", "Yerelleştirme anahtarı", "story.sp_22_kokunun_haritasi.title", len(tr))]))

# ----------------------------------------------------------------- ek MD parçaları (sd_gen_extra.py)
EXTRA = GX.run(dict(PERDES=PERDES, PBY=PBY, KISIM=KISIM, C=C, M=M, S=S, OPS=OPS, NAME=NAME, gen=gen, table=table, kisim_of=kisim_of,
                    SET_BY=SET_BY, READ_BY=READ_BY, ALL_FLAGS=ALL_FLAGS, NPC_CANON=NPC_CANON, NODE=NODE, SCH=SCH, read_min=read_min,
                    personas=personas, CANON=CANON, OUT=OUT, TRAIT_TR=TRAIT_TR))
EXTRA["wpm"] = WPM
with open(os.path.join(OUT, "extra_stats.json"), "w", encoding="utf-8") as f:
    json.dump(EXTRA, f, ensure_ascii=False, indent=1)

# ----------------------------------------------------------------- rapor
report = [dict(code=c, title=t_, status=s_, detail=d_) for c, t_, s_, d_ in checks]
with open(os.path.join(OUT, "report.json"), "w", encoding="utf-8") as f:
    json.dump(report, f, ensure_ascii=False, indent=2)
rows = [(c, t_, s_, d_[:160]) for c, t_, s_, d_ in checks]
with open(os.path.join(OUT, "report.md"), "w", encoding="utf-8") as f:
    f.write(table(["Kod", "Denetim", "Durum", "Ayrıntı"], rows) + "\n")
gen("dogrulama", table(["Kod", "Denetim", "Durum", "Ayrıntı"], rows))
bad = [c for c in checks if c[2] != "OK"]
print("Denetim: %d, hata: %d" % (len(checks), len(bad)))
for c in checks:
    print(c[0], c[2], "-", c[1], "|", c[3][:200])
print("Toplam sim. saat: %.1f ; p1 gün: %.1f ; sözcük: %d ; bayrak: %d ; ipucu: %d ; tohum: %d" % (TOTAL_H, p1_days, tot_words, len(ALL_FLAGS), len(clue_perde), len(plant_at)))
for r in arch_rows:
    print(r["id"], "oy", r["oy"], "W", r["W"], r["tier"], r["ends"], "seçilen", r["chosen"], r["traits"])
miss_desc = [f for f in ALL_FLAGS if flag_desc(f) == "(açıklama eksik)"]
print("Açıklaması eksik bayrak:", miss_desc)
sys.exit(1 if bad else 0)
