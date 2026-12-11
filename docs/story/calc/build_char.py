# -*- coding: utf-8 -*-
"""Idle Anatolia — Karakter Kitabı doğrulayıcısı ve üreticisi.
Girdi : sd_cast, sd_char_a, sd_char_b, sd_char_ops  +  <out>/data/*.json (build_story.py çıktısı)
Çıktı : <out>/data/karakter_kitabi.json , <out>/gen/kk_*.md , <out>/char_report.json , <out>/char_report.md , <out>/char_stats.json
Kullanım: python3 -I build_char.py <out_dizini>
Tümü [Ö] tasarım; denetimler yalnız iç tutarlılığı (kimlik, Perde, sahne varlığı, kota, ses imzası) sınar, oyun hissini DEĞİL."""
import collections
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "..", "out")

import sd_cast as C            # noqa: E402
import sd_char_a as CA         # noqa: E402
import sd_char_b as CB         # noqa: E402
import sd_char_ops as OPS      # noqa: E402

os.makedirs(os.path.join(OUT, "gen"), exist_ok=True)
os.makedirs(os.path.join(OUT, "data"), exist_ok=True)

# ----------------------------------------------------------------------------- yardımcılar
def esc(t):
    return str(t).replace("|", "\\|").replace("\n", " ")


def table(headers, rows):
    out = ["| " + " | ".join(headers) + " |", "|" + "|".join(["---"] * len(headers)) + "|"]
    for r in rows:
        out.append("| " + " | ".join(esc(c) for c in r) + " |")
    return "\n".join(out)


def gen(name, text):
    with open(os.path.join(OUT, "gen", name + ".md"), "w", encoding="utf-8") as f:
        f.write(text.strip() + "\n")


def jload(name):
    with open(os.path.join(OUT, "data", name), encoding="utf-8") as f:
        return json.load(f)


def tl(s):
    """Türkçe duyarlı küçük harf."""
    return s.replace("İ", "i").replace("I", "ı").lower()


def has_word_prefix(text, token):
    return re.search(r"(?<!\w)" + re.escape(tl(token)), tl(text)) is not None


checks = []


def chk(code, title, ok, detail=""):
    checks.append((code, title, "OK" if ok else "HATA", detail))
    return ok


warns = []

# ----------------------------------------------------------------------------- veri
PC = {p["no"]: p for p in jload("perde_catalog.json")}
SIDE = jload("yan_gorevler.json")
LETTERS = jload("mektuplar.json")
ARCS = jload("iliski_yaylari.json")
KISIM = C.KISIM
CAST = C.CAST
HIZIR = "trv_yesil_dervis"


def kisim_no(p):
    for k in KISIM:
        if k["perde"][0] <= p <= k["perde"][1]:
            return k["no"]
    return None


CARDS = {}
CARDS.update(CA.A)
CARDS.update(CB.B)
NAME = {k: v["name"] for k, v in CAST.items()}
NAME["player"] = "Gezgin (oyuncu)"
NAME[HIZIR] = "Yeşil Hırkalı Yolcu (Hızır)"
TIER_ORDER = ["A-çekirdek", "A-kefil", "B", "C", "H"]
TIER_LABEL = {"A-çekirdek": "A · çekirdek", "A-kefil": "A · kefil", "B": "B", "C": "C · kameo", "H": "H · sessiz tanık"}
MODES = {m["id"]: m for m in OPS.MODES}
DYADS = {d["id"]: d for d in OPS.DYADS}
CHANNELS = OPS.CHANNELS
SCENES = OPS.SCENES
FORMS = {"damla", "not", "belge", "haber", "nesne", "söylenti", "tanık"}
FORM_TR = {"damla": "Han Köşesi damlası", "not": "not", "belge": "belge", "haber": "haber", "nesne": "nesne", "söylenti": "söylenti", "tanık": "tanıklık"}
MODE_TR = {m["id"]: m["ad"] for m in OPS.MODES}
MODE_SHORT = {"ikili": "İkili", "tanık": "Tanık", "topluluk": "Topluluk", "solo_ic": "Solo·iç ses", "solo_belge": "Solo·belge", "solo_mono": "Solo·monolog", "koro": "Koro"}

# ----------------------------------------------------------------------------- varlık hesabı
STAGE = collections.defaultdict(set)
for p in PC.values():
    for n in p["npcs"]:
        STAGE[n].add(p["no"])
SQ = collections.defaultdict(set)
for q in SIDE:
    av = q["avail"]
    for a in (av if isinstance(av, list) else [av]):
        SQ[q["giver"]].add(a)
LET = collections.defaultdict(set)
for m in LETTERS:
    LET[m["carrier"]].add(m["perde"])
    if m["kind"] == "Murad":
        LET["npc_murad"].add(m["perde"])
CHAN = collections.defaultdict(set)
for c in CHANNELS:
    CHAN[c["who"]].add(c["p"])

N_PERDE = 63


def gap_info(pr):
    pr = sorted(pr)
    if not pr:
        return dict(first=None, last=None, max=None, a=None, b=None, tail=None)
    best, ba, bb = 0, None, None
    for a, b in zip(pr, pr[1:]):
        if b - a > best:
            best, ba, bb = b - a, a, b
    return dict(first=pr[0], last=pr[-1], max=best, a=ba, b=bb, tail=N_PERDE - pr[-1])


def presence(c):
    st = set(STAGE[c])
    mid = st | SQ[c] | LET[c]
    al = mid | CHAN[c]
    return dict(stage=sorted(st), mid=sorted(mid), all=sorted(al), g_stage=gap_info(st), g_mid=gap_info(mid), g_all=gap_info(al))


PRES = {c: presence(c) for c in CARDS if c != "player"}

# ----------------------------------------------------------------------------- C01 kadro tamlığı
missing = [c for c in CAST if c not in CARDS]
extra = [c for c in CARDS if c not in CAST and c != HIZIR]
chk("C01", "Her kadro kimliğinin bir karakter kartı var (31 kimlik + Hızır = 32 kart)", not missing and not extra and len(CARDS) == 32,
    "kart=%d eksik=%s fazla=%s" % (len(CARDS), missing, extra))

# ----------------------------------------------------------------------------- C02 zorunlu alanlar
REQ = ["tier", "fn", "ans", "ans_txt", "blind", "want", "need", "ghost", "flaw", "arc", "beats", "tactics", "tells", "sig", "taboo", "sample"]
bad = []
for cid, k in CARDS.items():
    if k["tier"] == "H":
        continue
    for f in REQ:
        if f not in k or k[f] in (None, "", []) and f not in ("sig", "taboo", "sample", "tells"):
            bad.append((cid, f))
    if cid != "player":
        if not k.get("lie") and not str(k["arc"]).startswith("Düz"):
            bad.append((cid, "lie(None yalnız Düz yay)"))
        if k["tier"] in ("A-çekirdek", "A-kefil") and not k.get("secret"):
            bad.append((cid, "secret"))
        if k["tier"] in ("A-çekirdek", "A-kefil", "B") and not k["tells"]:
            bad.append((cid, "tells"))
        if not k["sig"]:
            bad.append((cid, "sig"))
        if len(k["sample"]) < 2:
            bad.append((cid, "sample<2"))
    if k["tier"] not in TIER_ORDER:
        bad.append((cid, "tier"))
chk("C02", "Kartların zorunlu alanları dolu (yalnız düz yaylarda ‘yalan’ boş olabilir; A kartlarında sır var)", not bad, str(bad[:8]))

# ----------------------------------------------------------------------------- C03 cevap anahtarı benzersizliği
seen = {}
dup = []
for cid, k in CARDS.items():
    a = tl(k["ans"]).strip()
    if not a:
        dup.append((cid, "boş"))
    if a in seen:
        dup.append((cid, seen[a]))
    seen[a] = cid
chk("C03", "‘Tema sorusuna cevap’ anahtarları benzersiz (Truby karakter ağı artıklık denetimi)", not dup, "n=%d çakışma=%s" % (len(seen), dup))

# ----------------------------------------------------------------------------- C04–C07 beat'ler
MINB = {"A-çekirdek": 6, "A-kefil": 5, "B": 3, "C": 2, "H": 4}
bad4, bad5, bad6, bad7 = [], [], [], []
chan_set = {(c["who"], c["p"]) for c in CHANNELS}
letter_set = {(m["perde"]) for m in LETTERS if m["kind"] == "Murad"}
for cid, k in CARDS.items():
    prev = 0
    if len(k["beats"]) < MINB[k["tier"]]:
        bad4.append((cid, "az beat %d<%d" % (len(k["beats"]), MINB[k["tier"]])))
    for (p, kind, txt) in k["beats"]:
        if not (1 <= p <= 63) or kind not in ("sahne", "mektup", "kanal") or not txt:
            bad4.append((cid, p, kind))
        if p < prev:
            bad4.append((cid, "sıra", p))
        prev = p
        if kind == "sahne" and cid != "player" and cid not in PC[p]["npcs"]:
            bad5.append((cid, p))
        if kind == "kanal" and (cid, p) not in chan_set:
            bad6.append((cid, p, "kanal yok"))
        if kind == "mektup" and not (cid == "npc_murad" and p in letter_set):
            bad6.append((cid, p, "mektup yok"))
chk("C04", "Beat’ler: Perde 1–63, tür ∈ {sahne,mektup,kanal}, sıralı, katman başına asgari sayıda", not bad4, str(bad4[:6]))
chk("C05", "‘sahne’ beat’leri karakterin gerçekten sahnede olduğu Perde’lerde", not bad5, str(bad5[:8]))
chk("C06", "‘kanal’ beat’leri CHANNELS ile, ‘mektup’ beat’leri Murad mektuplarıyla eşleşir", not bad6, str(bad6[:8]))
for arc in ARCS:
    cid = arc["npc"]
    have = {b[0] for b in CARDS[cid]["beats"]}
    for kp in arc["key"]:
        if kp not in have:
            bad7.append((cid, kp))
chk("C07", "İlişki yaylarının anahtar Perde’leri kartların beat’lerinde var (%d yay)" % len(ARCS), not bad7, str(bad7))

# ----------------------------------------------------------------------------- C08 kanallar
bad8 = []
seen_ch = set()
han_k = [k["perde"][1] for k in KISIM][1:7]
hk = []
via_count = collections.Counter()
per_p = collections.Counter()
for c in CHANNELS:
    who, p, form, via = c["who"], c["p"], c["form"], c["via"]
    if who not in CARDS or who == "player" or CARDS[who]["tier"] == "H":
        bad8.append((who, p, "geçersiz karakter"))
        continue
    if not (1 <= p <= 63) or form not in FORMS or not c["gist"]:
        bad8.append((who, p, "biçim/Perde/içerik"))
    if (who, p) in seen_ch:
        bad8.append((who, p, "yinelenen"))
    seen_ch.add((who, p))
    if who in PC[p]["npcs"]:
        bad8.append((who, p, "kanal ama sahnede"))
    if form == "damla":
        if who != "npc_hanci_hagop" or via is not None:
            bad8.append((who, p, "damla yalnız Hagop/Han Köşesi"))
        hk.append(p)
    else:
        if via is None or via not in PC[p]["npcs"]:
            bad8.append((who, p, "via sahnede değil: %s" % via))
        via_count[(via, p)] += 1
    per_p[p] += 1
    if p < 24 and "Konsey" in c["gist"]:
        bad8.append((who, p, "Konsey adı P24’ten önce"))
if sorted(hk) != han_k:
    bad8.append(("han_kosesi", sorted(hk), han_k))
over_via = [(k, v) for k, v in via_count.items() if v > 3]
if over_via:
    bad8.append(("via>3", over_via))
dense = [(p, n) for p, n in per_p.items() if n > 4]
if dense:
    warns.append("Perde başına >4 kanal: %s" % dense)
chk("C08", "Uzak varlık kanalları: karakter o Perde’de sahnede DEĞİL; taşıyıcı sahnede; Han Köşesi her Kısım sonunda (K2–K7); ≤3 kanal/taşıyıcı/Perde; P24’ten önce ‘Konsey’ yok",
    not bad8, "kanal=%d han_kosesi=%s %s" % (len(CHANNELS), sorted(hk), bad8[:6]))

# ----------------------------------------------------------------------------- C09 varlık boşluk kuralları
bad9 = []
gap_rows = []
for cid, k in CARDS.items():
    if cid == "player" or k["tier"] in ("C", "H"):
        continue
    R = OPS.GAP_RULE[k["tier"]]
    g = PRES[cid]["g_all"]
    mx = max(g["max"] or 0, g["tail"] or 0)
    if mx > R:
        bad9.append((cid, "maks boşluk %d>%d (%s→%s, kuyruk %s)" % (mx, R, g["a"], g["b"], g["tail"])))
    if k["tier"] == "A-çekirdek" and (g["first"] is None or g["first"] > OPS.PRE_RULE):
        bad9.append((cid, "ilk varlık P%s > P%d" % (g["first"], OPS.PRE_RULE)))
chk("C09", "Varlık boşluğu kuralı (sahne ∪ yan görev ∪ mektup ∪ kanal): A-çekirdek ≤ %d, A-kefil ≤ %d, B ≤ %d Perde; çekirdeğin ilk görünüşü ≤ P%d"
    % (OPS.GAP_RULE["A-çekirdek"], OPS.GAP_RULE["A-kefil"], OPS.GAP_RULE["B"], OPS.PRE_RULE), not bad9, str(bad9[:8]))

# ----------------------------------------------------------------------------- C10 düetler
bad10 = []
pairs = set()
for d in OPS.DYADS:
    a, b = d["a"], d["b"]
    key = frozenset((a, b))
    if a not in CAST or b not in CAST or a == b or key in pairs:
        bad10.append((d["id"], "kimlik/yineleme"))
    pairs.add(key)
    for f in ("clash", "a_obj", "b_obj", "tone"):
        if not d[f]:
            bad10.append((d["id"], f))
    if d["a_obj"] == d["b_obj"]:
        bad10.append((d["id"], "amaçlar aynı"))
    if not d["scenes"]:
        bad10.append((d["id"], "sahne yok"))
    for p in d["scenes"]:
        if not (a in PC[p]["npcs"] and b in PC[p]["npcs"]):
            bad10.append((d["id"], "P%d’de ikisi birlikte sahnede değil" % p))
chk("C10", "Düetler (%d): benzersiz çift, karşıt amaçlar, sahneleri iki ucun da sahnede olduğu Perde’ler" % len(OPS.DYADS), not bad10, str(bad10[:8]))

# ----------------------------------------------------------------------------- C11–C13 sahne kartları
bad11, used_dyads = [], set()
for s in SCENES:
    p, mod, cast = s["p"], s["mod"], s["cast"]
    if not (1 <= p <= 63) or mod not in MODES:
        bad11.append((p, mod, "Perde/kip"))
        continue
    npcs = [c for c in cast if c != "player"]
    for c in cast:
        if c not in CAST:
            bad11.append((p, mod, "bilinmeyen " + c))
    if mod in ("ikili", "tanık", "topluluk", "koro", "solo_mono"):
        for c in npcs:
            if c not in PC[p]["npcs"]:
                bad11.append((p, mod, "%s P%d sahnesinde değil" % (c, p)))
    if mod == "solo_belge":
        # belge sahibi sahnede değilse yalnız Murad olabilir (Murad mektubu); diğerleri taşıyıcıdır ve sahnede olmalı
        for c in npcs:
            if c not in PC[p]["npcs"] and c != "npc_murad":
                bad11.append((p, mod, "belge sahibi sahnede değil: " + c))
    if mod == "tanık":
        if len(npcs) != 2 or not s["dyad"]:
            bad11.append((p, mod, "tanık: 2 NPC + düet gerekir"))
    if mod == "topluluk":
        if len(npcs) < 3:
            bad11.append((p, mod, "topluluk ≥3 NPC"))
        lim = 9 if "koro kuralı" in s["role"] else 6
        if len(npcs) > lim:
            bad11.append((p, mod, "%d konuşan > %d" % (len(npcs), lim)))
    if mod == "solo_mono" and len(npcs) != 1:
        bad11.append((p, mod, "monolog tek NPC"))
    if mod in ("solo_ic",) and cast != ["player"]:
        bad11.append((p, mod, "iç ses yalnız Gezgin"))
    if mod == "ikili" and len(npcs) != 1:
        bad11.append((p, mod, "ikili tek NPC"))
    if mod == "koro" and len(npcs) < 3:
        bad11.append((p, mod, "koro ≥3"))
    if s["dyad"]:
        d = DYADS.get(s["dyad"])
        if not d:
            bad11.append((p, mod, "düet yok " + s["dyad"]))
        else:
            used_dyads.add(s["dyad"])
            if p not in d["scenes"]:
                bad11.append((p, mod, "P%d düetin sahneleri dışında (%s)" % (p, s["dyad"])))
            if not {d["a"], d["b"]} <= set(cast):
                bad11.append((p, mod, "düet üyeleri kadroda değil"))
    for c, o in s["obj"].items():
        if c not in cast:
            bad11.append((p, mod, "amaç sahibi kadroda değil " + c))
    if mod in ("topluluk",) and s["obj"] and set(s["obj"]) != set(npcs) and s["dyad"] is None and len(s["obj"]) < len(npcs) - 1:
        warns.append("P%d topluluk: amaç yazılmayan konuşanlar var" % p)
chk("C11", "Sahne kartları (%d): kip tanımlı, kadro Perde’de sahnede (solo_ic/solo_belge istisna), tanık=2 NPC+düet, topluluk ≥3 (>6 ise koro kuralı)" % len(SCENES), not bad11, str(bad11[:8]))
unused = [d for d in DYADS if d not in used_dyads]
chk("C12", "Her düet en az bir sahne kartında kullanılır", not unused, "kullanılmayan=%s" % unused)

kq = collections.defaultdict(collections.Counter)
for s in SCENES:
    k = kisim_no(s["p"])
    kq[k][s["mod"]] += 1
    kq[k]["solo*"] += 1 if s["mod"].startswith("solo") else 0
bad13 = []
for k in range(1, 10):
    for need, label in (("solo*", "solo"), ("tanık", "tanık"), ("topluluk", "topluluk"), ("ikili", "ikili")):
        if kq[k][need] < 1:
            bad13.append((k, label))
chk("C13", "Her Kısım’da en az bir solo, tanık, topluluk ve ikili sahne kartı", not bad13, str(bad13))

# ----------------------------------------------------------------------------- C14–C16 ses
sig_owner = {}
bad14 = []
for cid, k in CARDS.items():
    for t in k["sig"]:
        tt = tl(t)
        for oc, ot in sig_owner.items():
            if oc != cid and (ot.startswith(tt) or tt.startswith(ot)):
                bad14.append((cid, oc, "imza çakışması/önek: %s ~ %s" % (t, ot)))
        sig_owner[cid + "§" + t] = tt
# yukarıdaki sözlük anahtarı karakter+imza; çakışma denetimini yeniden, düz biçimde yap
toks = [(cid, tl(t)) for cid, k in CARDS.items() for t in k["sig"]]
bad14 = []
for i, (c1, t1) in enumerate(toks):
    for (c2, t2) in toks[i + 1:]:
        if c1 != c2 and (t1.startswith(t2) or t2.startswith(t1)):
            bad14.append(("imza önek çakışması", c1, c2, t1, t2))
for cid, k in CARDS.items():
    for t in k["sig"]:
        if not any(has_word_prefix(s, t) for s in k["sample"]):
            bad14.append((cid, "imza kendi örneğinde yok", t))
        for oc, ok in CARDS.items():
            if oc == cid:
                continue
            for s in ok["sample"]:
                if has_word_prefix(s, t):
                    bad14.append((oc, "başkasının imzasını kullanıyor", t, "sahibi " + cid))
chk("C14", "Ses imzası ayrımı: her imza yalnız sahibinin örneklerinde geçer; imzalar arası önek çakışması yok", not bad14, str(bad14[:8]))

bad15 = []
for cid, k in CARDS.items():
    for s in k["sample"]:
        if len(s) > 140:
            bad15.append((cid, len(s)))
chk("C15", "Örnek satırlar ≤ 140 karakter", not bad15, str(bad15))

first_stage = {c: min(STAGE[c]) for c in CARDS if c != "player" and STAGE[c]}
bad16 = []
for cid, k in CARDS.items():
    if cid == "player":
        continue
    if first_stage.get(cid, 99) < 24:
        for s in k["sample"]:
            if "konsey" in tl(s):
                bad16.append((cid, s[:30]))
chk("C16", "P24’ten önce sahneye çıkan karakterlerin örnek satırlarında ‘Konsey’ yok (adlandırma kuralı)", not bad16, str(bad16))

# ----------------------------------------------------------------------------- C17 yeni isim bütçesi
new_by_p = collections.defaultdict(list)
for cid, p in sorted(first_stage.items(), key=lambda x: (x[1], x[0])):
    new_by_p[p].append(cid)
new_by_k = collections.Counter()
for p, lst in new_by_p.items():
    new_by_k[kisim_no(p)] += len(lst)
bad17 = []
for p, lst in new_by_p.items():
    if len(lst) > OPS.NEW_PER_PERDE_MAX:
        bad17.append(("Perde", p, len(lst)))
    elif len(lst) > 3:
        warns.append("P%d’de %d yeni isim (>3 uyarı): %s" % (p, len(lst), ", ".join(NAME[c] for c in lst)))
for k, n in new_by_k.items():
    if n > OPS.NEW_PER_KISIM_MAX:
        bad17.append(("Kısım", k, n))
chk("C17", "Yeni isim bütçesi: Perde başına ≤ %d, Kısım başına ≤ %d (ilk sahne görünüşüne göre)" % (OPS.NEW_PER_PERDE_MAX, OPS.NEW_PER_KISIM_MAX), not bad17,
    "Kısım dağılımı=%s" % dict(sorted(new_by_k.items())))

# ----------------------------------------------------------------------------- C18 Hızır ve C19 Hatice
chk("C18", "Hızır yalnız P1, P17, P34, P56’da sahnede; karakter kartında konuşma örneği yok; kanalı yok",
    sorted(STAGE[HIZIR]) == [1, 17, 34, 56] and not CARDS[HIZIR]["sample"] and not CHAN[HIZIR], str(sorted(STAGE[HIZIR])))
hat_ok = 58 in STAGE["npc_hatice"] and any(c["who"] == "npc_hatice" and c["p"] == 60 and c["form"] == "tanık" for c in CHANNELS)
chk("C19", "Hatice: P6’da kapıda, P58’de sahnede, P60’ta tanıklık kanalı (Sedef bağı kapanır)", 6 in STAGE["npc_hatice"] and hat_ok, str(sorted(STAGE["npc_hatice"])))

# ----------------------------------------------------------------------------- C20 gizlilik taraması (üretim sonrası ayrıca)
# (aşağıda, fragmanlar üretildikten sonra)

# ----------------------------------------------------------------------------- İSTATİSTİK
tier_count = collections.Counter(k["tier"] for k in CARDS.values())
sc_modes = collections.Counter(s["mod"] for s in SCENES)
perde_with_scene = len({s["p"] for s in SCENES})
npc_per_perde = [len([n for n in PC[p]["npcs"]]) for p in range(1, 64)]
stats = dict(
    cards=len(CARDS), tiers=dict(tier_count), dyads=len(OPS.DYADS), channels=len(CHANNELS), han_kosesi=len(hk), scenes=len(SCENES),
    scene_modes=dict(sc_modes), perde_with_scene=perde_with_scene, modes=len(OPS.MODES),
    npc_per_perde_max=max(npc_per_perde), npc_per_perde_avg=round(sum(npc_per_perde) / 63.0, 2),
    max_stage_gap=max((PRES[c]["g_stage"]["max"] or 0) for c in PRES if CARDS[c]["tier"] in ("A-çekirdek", "A-kefil", "B")),
    max_all_gap=max(max(PRES[c]["g_all"]["max"] or 0, PRES[c]["g_all"]["tail"] or 0) for c in PRES if CARDS[c]["tier"] in ("A-çekirdek", "A-kefil", "B")),
)
# kural dışı boşluk sayısı: sahne-yalnız ve tüm kanallarla
viol_stage = 0
viol_mid = 0
for cid, k in CARDS.items():
    if cid == "player" or k["tier"] in ("C", "H"):
        continue
    R = OPS.GAP_RULE[k["tier"]]
    gs = PRES[cid]["g_stage"]
    gm = PRES[cid]["g_mid"]
    if max(gs["max"] or 0, gs["tail"] or 0) > R:
        viol_stage += 1
    if max(gm["max"] or 0, gm["tail"] or 0) > R:
        viol_mid += 1
stats["viol_stage"] = viol_stage
stats["viol_mid"] = viol_mid
stats["rule_subjects"] = sum(1 for cid, k in CARDS.items() if cid != "player" and k["tier"] in ("A-çekirdek", "A-kefil", "B"))
stats["tanik_pct"] = int(round(100.0 * sc_modes["tanık"] / max(1, len(SCENES))))
stats["solo_pct"] = int(round(100.0 * sum(v for m, v in sc_modes.items() if m.startswith("solo")) / max(1, len(SCENES))))

# ----------------------------------------------------------------------------- ÜRETİM — fragmanlar
def order_key(cid):
    k = CARDS[cid]
    fs = first_stage.get(cid, 0)
    return (TIER_ORDER.index(k["tier"]), fs, cid)


ORDER = sorted(CARDS, key=order_key)
NPC_ORDER = [c for c in ORDER if c != "player"]

# kk_cevap_matrisi
rows = []
for cid in ORDER:
    k = CARDS[cid]
    rows.append([NAME[cid], TIER_LABEL[k["tier"]], "**%s**" % k["ans"], k["ans_txt"], k["blind"] if k["blind"] != "—" else "—"])
gen("kk_cevap_matrisi", table(["Karakter", "Katman", "Anahtar cevap", "Tema sorusuna cevabı", "Kör noktası"], rows))

# kk_kartlar_A
L = []
for cid in ORDER:
    k = CARDS[cid]
    if k["tier"] not in ("A-çekirdek", "A-kefil"):
        continue
    first = ("P%d" % first_stage[cid]) if cid in first_stage else "—"
    L.append("#### %s — %s" % (NAME[cid], k["fn"]))
    L.append("")
    L.append("*Katman: %s · ilk sahne: %s · anahtar cevap: **%s** · yay: %s*" % (TIER_LABEL[k["tier"]], first, k["ans"], k["arc"]))
    L.append("")
    rows = [["Tema yanıtı", k["ans_txt"]], ["Kör nokta", k["blind"]], ["İstek (want)", k["want"]], ["İhtiyaç (need)", k["need"]],
            ["Yalan", k["lie"] or "— (düz yay: sınanan hakikat)"], ["Yara (ghost)", k["ghost"]], ["Kusur", k["flaw"]], ["Sır", k["secret"] or "—"],
            ["Taktik", " · ".join(k["tactics"])], ["İşaret (tell)", " · ".join(k["tells"])],
            ["Ses imzası", (", ".join("`%s`" % t for t in k["sig"]) if k["sig"] else "—") + ((" — yasak: " + "; ".join(k["taboo"])) if k["taboo"] else "")],
            ["Örnek satır", " · ".join("“%s”" % s for s in k["sample"]) if k["sample"] else "(Gezgin’in sesi dört tonla kurulur)"]]
    L.append(table(["Alan", "İçerik"], rows))
    L.append("")
    L.append("**Kırılma noktaları (beat):**")
    L.append("")
    for (p, kind, txt) in k["beats"]:
        L.append("- P%d · %s — %s" % (p, {"sahne": "sahne", "mektup": "mektup", "kanal": "kanal"}[kind], txt))
    L.append("")
gen("kk_kartlar_A", "\n".join(L))

# kk_kartlar_B
L = []
for cid in ORDER:
    k = CARDS[cid]
    if k["tier"] not in ("B", "C", "H"):
        continue
    first = ("P%d" % first_stage[cid]) if cid in first_stage else "—"
    L.append("##### %s — %s (%s · ilk sahne %s)" % (NAME[cid], k["fn"], TIER_LABEL[k["tier"]], first))
    L.append("")
    if k["tier"] == "H":
        L.append("- **Cevap:** %s — %s" % (k["ans"], k["ans_txt"]))
        L.append("- **Kural:** konuşmaz; her görünüşü bir *iz*dir; ikinci kez aynı yerde görünmez. Beat’ler: " + "; ".join("P%d %s" % (p, t) for (p, kd, t) in k["beats"]))
        L.append("")
        continue
    L.append("- **Cevap:** **%s** — %s · *Kör nokta:* %s" % (k["ans"], k["ans_txt"], k["blind"]))
    L.append("- **İstek → ihtiyaç:** %s → %s" % (k["want"], k["need"]))
    L.append("- **Yalan ← yara:** %s ← %s" % (k["lie"] or "—", k["ghost"]))
    L.append("- **Taktik / işaret:** %s · %s" % (" · ".join(k["tactics"]), " · ".join(k["tells"])))
    L.append("- **Ses:** imza `%s` — %s" % ("`, `".join(k["sig"]), " · ".join("“%s”" % s for s in k["sample"])))
    L.append("- **Kırılma noktaları:** " + "; ".join("P%d %s" % (p, t) for (p, kd, t) in k["beats"]))
    L.append("")
gen("kk_kartlar_B", "\n".join(L))

# kk_varlik_matrisi
def strip(cid):
    out = []
    for k in KISIM:
        a, b = k["perde"]
        if any(a <= p <= b for p in PRES[cid]["stage"]):
            out.append("●")
        elif any(a <= p <= b for p in PRES[cid]["all"]):
            out.append("○")
        else:
            out.append("·")
    return out


rows = []
for cid in NPC_ORDER:
    k = CARDS[cid]
    if k["tier"] == "H":
        rows.append([NAME[cid], "H"] + strip(cid) + ["P1·P17·P34·P56", "—", "—", "—"])
        continue
    g0, g2 = PRES[cid]["g_stage"], PRES[cid]["g_all"]
    R = OPS.GAP_RULE.get(k["tier"])
    f = lambda g: "%d (P%d→P%d)" % (g["max"], g["a"], g["b"]) if g["max"] else "—"
    ok = "—" if R is None else ("✔" if max(g2["max"] or 0, g2["tail"] or 0) <= R else "✘")
    rows.append([NAME[cid], TIER_LABEL[k["tier"]].split(" ")[0] + (" çek." if k["tier"] == "A-çekirdek" else " kef." if k["tier"] == "A-kefil" else "")] + strip(cid) +
                [f(g0), f(g2), "≤ %d" % R if R else "—", ok])
heads = ["Karakter", "Kat."] + ["K%d" % k["no"] for k in KISIM] + ["En uzun boşluk: yalnız sahne", "…kanal+yan görev+mektupla", "Kural", "Durum"]
legend = "● = Kısım içinde sahnede · ○ = yalnız uzak varlık (kanal/yan görev/mektup) · · = hiç yok. ‘Kat.’: A çek. = çekirdek, A kef. = kefil."
gen("kk_varlik_matrisi", legend + "\n\n" + table(heads, rows))

# kk_uzak_varlik
rows = []
by_who = collections.defaultdict(list)
for c in CHANNELS:
    by_who[c["who"]].append(c)
for cid in NPC_ORDER:
    for c in sorted(by_who.get(cid, []), key=lambda x: x["p"]):
        via = "Han Köşesi (hub)" if c["via"] is None else NAME[c["via"]]
        rows.append([NAME[cid], "P%d" % c["p"], FORM_TR[c["form"]], via, c["gist"]])
gen("kk_uzak_varlik", table(["Karakter", "Perde", "Biçim", "Taşıyıcı (sahnede)", "Ne görünür / ne duyulur"], rows))

# kk_ciftler
rows = []
for d in OPS.DYADS:
    rows.append([NAME[d["a"]] + " ↔ " + NAME[d["b"]], d["clash"], d["a_obj"], d["b_obj"], ", ".join("P%d" % p for p in d["scenes"]), d["tone"]])
gen("kk_ciftler", table(["Düet", "Çatışma (A ↔ B)", "A’nın sahne amacı", "B’nin sahne amacı", "Perde’ler", "Ton"], rows))

# kk_sahne_kipleri
rows = []
for s in sorted(SCENES, key=lambda x: (x["p"], MODE_SHORT[x["mod"]])):
    nm = ", ".join(NAME[c] for c in s["cast"])
    rows.append(["P%d" % s["p"], "K%d" % kisim_no(s["p"]), PC[s["p"]]["title"], MODE_SHORT[s["mod"]], nm, s["shift"], s["role"] + ((" — " + s["note"]) if s["note"] else "")])
gen("kk_sahne_kipleri", table(["Perde", "Kısım", "Perde adı", "Kip", "Kadro", "Dönüş", "Oyuncunun rolü / not"], rows))

# kk_kip_dagilimi
cols = ["ikili", "tanık", "topluluk", "solo_ic", "solo_belge", "solo_mono", "koro"]
rows = []
tot = collections.Counter()
for k in KISIM:
    c = kq[k["no"]]
    rows.append(["K%d %s" % (k["no"], k["name"])] + [c[m] for m in cols] + [sum(c[m] for m in cols)])
    for m in cols:
        tot[m] += c[m]
rows.append(["**Toplam**"] + ["**%d**" % tot[m] for m in cols] + ["**%d**" % sum(tot.values())])
gen("kk_kip_dagilimi", table(["Kısım"] + [MODE_SHORT[m] for m in cols] + ["Toplam"], rows))

# kk_modlar
rows = []
for m in OPS.MODES:
    rows.append([m["ad"], m["ne"], m["kural"], m["json"], m["pay"]])
gen("kk_modlar", table(["Kip", "Ne", "Yazım kuralı", "JSON karşılığı [Ö]", "Tüm sahnelerde payı (hedef)"], rows))

# kk_ses_ayrimi
rows = []
for cid in NPC_ORDER:
    k = CARDS[cid]
    if k["tier"] == "H":
        continue
    rows.append([NAME[cid], ", ".join("`%s`" % t for t in k["sig"]), " · ".join(k["tactics"][:1]), " · ".join(k["tells"][:1]), "; ".join(k["taboo"]) or "—"])
gen("kk_ses_ayrimi", table(["Karakter", "İmza sözcük/kalıp", "Konuşma taktiği", "İşaret (tell)", "Yasak"], rows))

# kk_yeni_isim_butcesi
rows = []
for p in sorted(new_by_p):
    rows.append(["P%d" % p, "K%d" % kisim_no(p), len(new_by_p[p]), ", ".join(NAME[c] for c in new_by_p[p])])
tot_rows = [[("K%d %s" % (k["no"], k["name"])), new_by_k.get(k["no"], 0)] for k in KISIM]
gen("kk_yeni_isim_butcesi", table(["Perde", "Kısım", "Yeni isim", "İsimler (ilk sahne görünüşü)"], rows) + "\n\n" + table(["Kısım", "Yeni isim toplamı (≤ %d)" % OPS.NEW_PER_KISIM_MAX], tot_rows))

# kk_dyad_kullanim özet (düet → sahne kartı)
rows = []
for d in OPS.DYADS:
    used = sorted({s["p"] for s in SCENES if s["dyad"] == d["id"]})
    rows.append([d["id"], ", ".join("P%d" % p for p in used) or "—"])
gen("kk_dyad_kullanim", table(["Düet kimliği", "Sahne kartı olan Perde"], rows))

# kk_kadro_yogunlugu
dens = collections.Counter(npc_per_perde)
rows = [[n, dens[n], ", ".join("P%d" % p for p in range(1, 64) if len(PC[p]["npcs"]) == n)] for n in sorted(dens)]
gen("kk_kadro_yogunlugu", table(["Sahnedeki NPC sayısı", "Perde adedi", "Perde’ler"], rows))

# ----------------------------------------------------------------------------- C20 gizlilik/kimlik taraması
blob = ""
for fn in os.listdir(os.path.join(OUT, "gen")):
    if fn.startswith("kk_"):
        blob += open(os.path.join(OUT, "gen", fn), encoding="utf-8").read()
blob += json.dumps({k: v for k, v in CARDS.items()}, ensure_ascii=False)
# model adları parçalı yazılmıştır: bu dosya kendi taramasında isabet vermesin
_MODEL_WORDS = "|".join(["anthr" + "opic", "cla" + "ude", "son" + "net", "op" + "us", "hai" + "ku", "fab" + "le"])
pat = re.compile(r"@|gmail|http://|https://|" + _MODEL_WORDS, re.I)
hits = sorted(set(m.group(0) for m in pat.finditer(blob)))
chk("C20", "Üretilen karakter metinlerinde e-posta/bağlantı/model adı yok", not hits, str(hits))

stats["checks"] = len(checks)
gen("kk_dogrulama", table(["Kod", "Denetim", "Durum"], [[c, t, s] for c, t, s, d in checks]))

# ----------------------------------------------------------------------------- JSON
out_json = dict(
    surum="1.0", etiket="[Ö] tasarım önerisi — oyun kodunda karşılığı yoktur; yalnız hikâye kitabı ve içerik üretim hattı içindir",
    kurallar=dict(varlik_bosluk_perde=OPS.GAP_RULE, ilk_gorunus_cekirdek=OPS.PRE_RULE, yeni_isim_perde_en_cok=OPS.NEW_PER_PERDE_MAX, yeni_isim_kisim_en_cok=OPS.NEW_PER_KISIM_MAX),
    kipler=OPS.MODES,
    karakterler={cid: dict(ad=NAME[cid], **{k: v for k, v in CARDS[cid].items()},
                           ilk_sahne=first_stage.get(cid), sahne_perdeleri=PRES[cid]["stage"] if cid in PRES else [], varlik_perdeleri=PRES[cid]["all"] if cid in PRES else [])
                 for cid in ORDER},
    cevap_anahtarlari={cid: CARDS[cid]["ans"] for cid in ORDER},
    cifter=OPS.DYADS, kanallar=CHANNELS, sahne_kartlari=SCENES,
)
with open(os.path.join(OUT, "data", "karakter_kitabi.json"), "w", encoding="utf-8") as f:
    json.dump(out_json, f, ensure_ascii=False, indent=2)
with open(os.path.join(OUT, "char_stats.json"), "w", encoding="utf-8") as f:
    json.dump(stats, f, ensure_ascii=False, indent=2)

# ----------------------------------------------------------------------------- rapor
report = [dict(code=c, title=t, status=s, detail=d) for c, t, s, d in checks]
with open(os.path.join(OUT, "char_report.json"), "w", encoding="utf-8") as f:
    json.dump(dict(checks=report, warnings=warns, stats=stats), f, ensure_ascii=False, indent=2)
with open(os.path.join(OUT, "char_report.md"), "w", encoding="utf-8") as f:
    f.write("# Karakter katmanı denetim raporu\n\n")
    f.write(table(["Kod", "Denetim", "Durum", "Ayrıntı"], [[c, t, s, d] for c, t, s, d in checks]) + "\n\n")
    if warns:
        f.write("## Uyarılar (hata değil)\n\n" + "\n".join("- " + w for w in warns) + "\n\n")
    f.write("## İstatistik\n\n```json\n" + json.dumps(stats, ensure_ascii=False, indent=2) + "\n```\n")

errs = [c for c in checks if c[2] != "OK"]
print("Karakter denetimi: %d, hata: %d" % (len(checks), len(errs)))
for c in checks:
    print("  %s %-5s %s" % (c[0], c[2], ("— " + c[3][:200]) if c[2] != "OK" else ""))
for w in warns:
    print("  UYARI:", w)
print("İstatistik:", json.dumps(stats, ensure_ascii=False))
sys.exit(1 if errs else 0)
