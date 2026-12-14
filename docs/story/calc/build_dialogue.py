# -*- coding: utf-8 -*-
"""Diyalog doğrulayıcı ve dışa aktarıcı (iki küme).
Kullanım:  python3 -I build_dialogue.py <canon_dir> <out_dir> [vs|ana]      (önce build_story.py çalışmış olmalı)

  vs  (varsayılan)  Dikey dilim: P1–P3 + q_uyku_sivas (sd_dialogue.py) — D01–D13
      Üretir: <out>/data/dialogues_vs.json, dialogues_vs_compat.json, tr_dialogue_vs.json, quests_vs.json
              <out>/gen/dilim.md, dilim_ozet.md, dilim_dogrulama.md ; <out>/dilim_report.json
  ana               Ana hikâye diyalogları P04–P63 (sd_dlg_k*.py) ve yan görev diyalogları (sd_dlg_q*.py) —
                    D01–D10, D12 + kapsama/ses denetimleri D14–D31 + yan görev denetimleri D32–D38
      Üretir: <out>/data/dialogues_ana.json, dialogues_ana_compat.json, tr_dialogue_ana.json, quests_ana.json
              <out>/gen/ana_ozet.md, ana_dogrulama.md ; <out>/ana_report.json ;
              <out>/diyaloglar/K*.md (ana senaryo) ve Y_yan_gorevler.md (yan görev senaryosu)
Çıkış kodu 1 = en az bir denetim başarısız."""
import sys, os, json, re, collections

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import sd_dialogue as G  # noqa: E402
import sd_cast as C  # noqa: E402

canon, out = sys.argv[1], sys.argv[2]
GRP = sys.argv[3] if len(sys.argv) > 3 else "vs"
assert GRP in ("vs", "ana"), "üçüncü bağımsız değişken vs ya da ana olmalı"
if GRP == "ana":
    import glob as _glob
    import importlib
    for _pat in ("sd_dlg_k*.py", "sd_dlg_q*.py"):   # önce ana Perde diyalogları, sonra yan görevler
        for _f in sorted(_glob.glob(os.path.join(HERE, _pat))):
            importlib.import_module(os.path.basename(_f)[:-3])
DS = {k: v for k, v in G.D.items() if v.get("grp", "vs") == GRP}
SUF = "vs" if GRP == "vs" else "ana"


def jl(p):
    return json.load(open(p, encoding="utf-8"))


def jd(name, obj):
    with open(os.path.join(out, "data", name), "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=1)


def gen(name, text):
    with open(os.path.join(out, "gen", name), "w", encoding="utf-8") as f:
        f.write(text)


FLAGS = {x["id"] for x in jl(os.path.join(out, "data", "bayrak_sozlugu.json"))}
CLUES = {x["id"] for x in jl(os.path.join(out, "data", "ipuclari.json"))}
SIDE = {x["id"] for x in jl(os.path.join(out, "data", "yan_gorevler.json"))}
PERDES = {x["id"]: x for x in jl(os.path.join(out, "data", "perde_catalog.json"))}
NEWITEMS = {x["id"] for x in jl(os.path.join(out, "data", "eklenen_esyalar.json"))}
ITEMS = {x["id"] for x in jl(os.path.join(canon, "items.json"))} | set(jl(os.path.join(canon, "dart_item_ids.json"))) | NEWITEMS
NODES = {x["id"] for x in jl(os.path.join(canon, "nodes.json"))}
NPC_CANON = {x["id"] for x in jl(os.path.join(canon, "npcs.json"))}
NPCS = NPC_CANON | set(C.CAST.keys()) | {"narrator"}
DEC = {o["flag"]: (d["no"], o["id"]) for d in __import__("sd_misc").DECISIONS for o in d["opts"]}

EFFECT_TYPES = {"add_relationship", "set_world_flag", "add_clue", "advance_quest", "add_trait", "give_item", "take_item", "add_gold", "unlock_node",
                "start_quest", "pend_quest", "cue", "complete_perde", "toast"}
COND_KEYS = {"origin", "hasItem", "hasClue", "worldFlag", "notWorldFlag", "minGold", "minSkill", "minTrait", "minRelationship"}
TRAITS = {"yigitlik", "hikmet", "merhamet", "kurnazlik"}
TONES = TRAITS | {None}
BANNED = ["seçilmiş kişi", "kehanet", "karanlık güçler", "ezelî", "ebedî düşman", "kutsal görev", "büyük kötülük", "Konsey"]
SPK_TR = {"narrator": "Anlatıcı"}
for k, v in C.CAST.items():
    SPK_TR[k] = v["name"].split("(")[0].strip()
SPK_TR.update({"npc_hanci_hagop": "Hagop", "npc_defne": "Defne", "npc_murad": "Murad", "npc_mahmut": "Mahmut", "npc_hatice": "Hatice"})
TONE_TR = {"merhamet": "Merhamet", "kurnazlik": "Kurnazlık", "hikmet": "Hikmet", "yigitlik": "Yiğitlik", None: ""}

checks = []


def chk(code, title, ok, detail=""):
    checks.append((code, title, bool(ok), detail))


def targets(n):
    t = []
    if n["then"]:
        t.append(n["then"])
    for c in n["ch"]:
        if c["next"]:
            t.append(c["next"])
    for r in (n["route"] or []):
        t.append(r["next"])
    return t


errs = collections.defaultdict(list)
tr = {"common.continue": "Devam"}
export, compat = [], []
stats = []
for did, d in DS.items():
    N = d["nodes"]
    short = d["short"]
    # ---- yapı denetimleri
    for nid, n in N.items():
        for t in targets(n):
            if t not in N:
                errs["D01"].append((did, nid, t))
        if n["route"]:
            if n["route"][-1]["cond"] is not None:
                errs["D08"].append((did, nid))
            if n["ch"] or n["then"]:
                errs["D08"].append((did, nid, "route + choices"))
        if len(n["ch"]) > 5:
            errs["D09"].append((did, nid))
        for c in n["ch"]:
            if c["tone"] not in TONES:
                errs["D09"].append((did, nid, c["tone"]))
    # erişilebilirlik
    seen, stack = set(), [d["start"]]
    while stack:
        x = stack.pop()
        if x in seen or x not in N:
            continue
        seen.add(x)
        stack.extend(targets(N[x]))
    for nid in N:
        if nid not in seen:
            errs["D02"].append((did, nid))
    # her düğümden bir çıkışa yol (sonlanma)
    terminal = {nid for nid, n in N.items() if (not n["then"] and not n["ch"] and not n["route"]) or any(c["next"] is None for c in n["ch"])}
    can_end = set(terminal)
    ch_ = True
    while ch_:
        ch_ = False
        for nid, n in N.items():
            if nid not in can_end and any(t in can_end for t in targets(n)):
                can_end.add(nid)
                ch_ = True
    for nid in N:
        if nid in seen and nid not in can_end:
            errs["D03"].append((did, nid))
    # ---- metin ve alan denetimleri
    for nid, n in N.items():
        if not n["text"] or len(n["text"]) > 140:
            errs["D04"].append((did, nid, len(n["text"])))
        if n["speaker"] not in NPCS:
            errs["D05"].append((did, nid, n["speaker"]))
        for c in n["ch"]:
            if len(c["text"]) > 90:
                errs["D04"].append((did, nid, "choice", len(c["text"])))
        for b in BANNED:
            if b == "Konsey" and PERDES.get(d["perde"], {}).get("no", 0) >= 24:
                continue
            if b.lower() in n["text"].lower() or any(b.lower() in c["text"].lower() for c in n["ch"]):
                errs["D12"].append((did, nid, b))
        effs = list(n["eff"]) + [e for c in n["ch"] for e in c["eff"]]
        conds = [c["cond"] for c in n["ch"] if c["cond"]] + [r["cond"] for r in (n["route"] or []) if r["cond"]]
        for e in effs:
            t = e["type"]
            if t not in EFFECT_TYPES:
                errs["D06"].append((did, nid, t))
            if t == "set_world_flag" and e["flag"] not in FLAGS:
                errs["D06"].append((did, nid, e["flag"]))
            if t == "add_clue" and e["clueId"] not in CLUES:
                errs["D06"].append((did, nid, e["clueId"]))
            if t in ("give_item", "take_item") and e["itemId"] not in ITEMS:
                errs["D06"].append((did, nid, e["itemId"]))
            if t == "unlock_node" and e["nodeId"] not in NODES:
                errs["D06"].append((did, nid, e["nodeId"]))
            if t in ("advance_quest", "start_quest", "pend_quest") and e["questId"] not in SIDE:
                errs["D06"].append((did, nid, e["questId"]))
            if t == "add_relationship" and e["npcId"] not in NPCS:
                errs["D06"].append((did, nid, e["npcId"]))
            if t == "add_trait" and e["trait"] not in TRAITS:
                errs["D06"].append((did, nid, e["trait"]))
            if t == "complete_perde" and e["perdeId"] not in PERDES:
                errs["D06"].append((did, nid, e["perdeId"]))
        for cnd in conds:
            for k, v in cnd.items():
                if k not in COND_KEYS:
                    errs["D07"].append((did, nid, k))
                if k in ("worldFlag", "notWorldFlag") and v not in FLAGS:
                    errs["D07"].append((did, nid, v))
                if k == "hasItem" and v["itemId"] not in ITEMS:
                    errs["D07"].append((did, nid, v["itemId"]))
                if k == "hasClue" and v not in CLUES:
                    errs["D07"].append((did, nid, v))
    # karar bayrakları ve Perde ‘sets’ uyumu
    pid = d["perde"]
    psets = set(PERDES[pid]["setsFlags"]) if pid in PERDES else set()
    side_flags = {f for q in __import__("sd_side").SIDE if q["id"] == (d.get("quest") or "q_uyku_sivas") for f in q["sets"]}
    for nid, n in N.items():
        for e in list(n["eff"]) + [e for c in n["ch"] for e in c["eff"]]:
            if e["type"] == "set_world_flag":
                f = e["flag"]
                if f in DEC:
                    if f not in psets:
                        errs["D10"].append((did, nid, f))
                elif f not in psets and f not in side_flags:
                    errs["D10"].append((did, nid, f))
    # ---- dışa aktar
    nodes_out, nodes_compat = {}, {}
    for nid in d["order"]:
        n = N[nid]
        key = "dlg.%s.%s" % (short, nid)
        tr[key] = n["text"]
        base = dict(speaker=n["speaker"], textKey=key)
        if n["style"]:
            base["style"] = n["style"]
        if n["eff"]:
            base["effects"] = n["eff"]
        ch_out = []
        if n["ch"]:
            for i, c in enumerate(n["ch"], 1):
                ck = c["tk"] or ("dlg.%s.%s.c%d" % (short, nid, i))
                tr[ck] = c["text"]
                o = dict(textKey=ck, next=c["next"])
                if c["tone"]:
                    o["tone"] = c["tone"]
                if c["cond"]:
                    o["conditions"] = c["cond"]
                if c["lock"]:
                    lk = ck + ".lock"
                    tr[lk] = c["lock"]
                    o["lockedTextKey"] = lk
                if c["eff"]:
                    o["effects"] = c["eff"]
                if c["once"]:
                    o["once"] = True
                ch_out.append(o)
        elif n["then"] or not n["route"]:
            ch_out = [dict(textKey="common.continue", next=n["then"])]
        out_n = dict(base)
        out_c = dict(base)
        if n["route"]:
            out_n["route"] = [dict(({"conditions": r["cond"]} if r["cond"] else {}), next=r["next"]) for r in n["route"]]
            out_c["choices"] = [dict(textKey="common.continue", next=r["next"], **({"conditions": r["cond"]} if r["cond"] else {})) for r in n["route"]]
            out_n["choices"] = []
        else:
            out_n["choices"] = ch_out
            out_c["choices"] = ch_out
        nodes_out[nid] = out_n
        nodes_compat[nid] = out_c
    head = dict(id=did, npcId=d["npcId"], perdeId=d["perde"], nodeId=d["nodeId"], startNode=d["start"])
    export.append(dict(head, nodes=nodes_out))
    compat.append(dict(head, nodes=nodes_compat))
    # istatistik
    words = sum(len(n["text"].split()) for n in N.values()) + sum(len(c["text"].split()) for n in N.values() for c in n["ch"])
    stats.append(dict(id=did, perde=d["perde"], nodes=len(N), choices=sum(len(n["ch"]) for n in N.values()), words=words,
                      readMin=round(words / 145.0, 1), budget=(None if d.get("quest") else PERDES.get(d["perde"], {}).get("wordsBudget"))))

# ---------------------------------------------------------------------------------------------- ana: kapsama ve ses denetimleri
warns = []
ANA_LIST = []
if GRP == "ana":
    import sd_misc as _M
    KKJ = jl(os.path.join(out, "data", "karakter_kitabi.json"))
    PNO = {pid_: p_["no"] for pid_, p_ in PERDES.items()}
    DEC_OF = collections.defaultdict(list)
    # kanon seçeneklerinin özellik kazancı build_story.py’deki gibi uygulanır (karar tablosu = kitap = veri)
    _CS = {(c_["decisionNo"], c_["bookOption"]): c_["traitGain"] for c_ in jl(os.path.join(out, "data", "canon_secenekler.json"))}
    for dd_ in _M.DECISIONS:
        for o_ in dd_["opts"]:
            if (dd_["no"], o_["id"]) in _CS:
                o_["gain"] = _CS[(dd_["no"], o_["id"])]
        DEC_OF[dd_["perde"]].append(dd_)
    byp = collections.defaultdict(list)
    for did_, d_ in DS.items():
        if not d_.get("quest"):
            byp[d_["perde"]].append(d_)

    def units(d_):
        """(düğüm, etki listesi) birimleri: düğüm etkileri ve her seçeneğin etkileri ayrı birimdir."""
        for nid_, n_ in d_["nodes"].items():
            yield nid_, n_["eff"]
            for c_ in n_["ch"]:
                yield nid_, c_["eff"]

    def all_effs(ds_):
        return [e_ for d_ in ds_ for _, es_ in units(d_) for e_ in es_]

    def all_conds(ds_):
        out_ = []
        for d_ in ds_:
            for n_ in d_["nodes"].values():
                out_ += [c_["cond"] for c_ in n_["ch"] if c_["cond"]]
                out_ += [r_["cond"] for r_ in (n_["route"] or []) if r_["cond"]]
        return out_

    MURAD_FIRST = set(KKJ["karakterler"]["npc_murad"]["sahne_perdeleri"][:2])
    # (desen, ilk Perde, son Perde, atlanacak Perde’ler, açıklama) — kartlardaki sözcük yasakları
    VT = {"npc_hanci_hagop": [(r"yolcu", 0, 99, set(), "‘yolcu’ Mahmut’un sözcüğüdür")],
          "npc_karadeniz_zeynep": [(r"\bbilmem\b", 0, 99, set(), "bilen biri ‘bilmem’ demez")],
          "npc_kerem": [(r"Hümeyra", 0, 40, set(), "P41’den önce kız kardeşinin adını söylemez")],
          "npc_karakas": [(r"özür", 0, 99, {59}, "P59 dışında özür dilemez")],
          "npc_zumrut": [(r"^Ben\b", 0, 99, {61}, "‘ben’ ile başlayan itiraf yalnız P61’de")],
          "npc_murad": [(r"\bkarım\b", 0, 99, set(), "ilk iki sahnede Zehra’dan ‘karım’ diye söz etmez")]}
    def voice_check(d_, pno_):
        """D18 ses: kartlardaki sözcük yasakları + ses imzası. pno_ = diyaloğun bağlı olduğu Perde’nin sırası
        (yan görev diyaloğunda kartın ‘avail’ Perde’si)."""
        by_spk = collections.defaultdict(list)
        for nid_, n_ in d_["nodes"].items():
            by_spk[n_["speaker"]].append((nid_, n_["text"]))
        for spk_, lines_ in by_spk.items():
            for pat_, lo_, hi_, skip_, why_ in VT.get(spk_, []):
                if spk_ == "npc_murad":
                    act_ = pno_ in MURAD_FIRST
                else:
                    act_ = lo_ <= pno_ <= hi_ and pno_ not in skip_
                if act_:
                    for nid_, t_ in lines_:
                        if re.search(pat_, t_, re.I if spk_ != "npc_zumrut" else 0):
                            errs["D18"].append((d_["id"], nid_, spk_, why_))
            card_ = KKJ["karakterler"].get(spk_)
            if card_ and card_.get("sig") and len(lines_) >= 6:
                blob_ = " ".join(t_ for _, t_ in lines_).lower()
                if not any(s_.lower() in blob_ for s_ in card_["sig"]):
                    errs["D18"].append((d_["id"], spk_, "imza sözcüğü yok: %s" % card_["sig"]))

    for pid, ds_ in sorted(byp.items(), key=lambda kv: PNO.get(kv[0], 0)):
        if pid not in PERDES:
            errs["D14"].append((pid, "katalogda yok"))
            continue
        p_ = PERDES[pid]
        effs = all_effs(ds_)
        # D14 bayrak kapsamı · D15 ipucu kapsamı · D16 eşya/ödül kapsamı
        setf = {e_["flag"] for e_ in effs if e_["type"] == "set_world_flag"}
        miss = [f_ for f_ in p_["setsFlags"] if f_ not in setf]
        if miss:
            errs["D14"].append((pid, miss))
        setc = {e_["clueId"] for e_ in effs if e_["type"] == "add_clue"}
        miss = [c_ for c_ in p_["clues"] if c_ not in setc]
        if miss:
            errs["D15"].append((pid, miss))
        gv = {e_["itemId"] for e_ in effs if e_["type"] == "give_item"}
        miss = [g_["id"] for g_ in p_["giveItems"] if g_["id"] not in gv]
        rw = p_["reward"] or {}
        if rw.get("item") and rw["item"] not in gv:
            miss.append(rw["item"])
        if rw.get("akce") and not any(e_["type"] == "add_gold" and e_["value"] == rw["akce"] for e_ in effs):
            miss.append("akce=%s" % rw["akce"])
        if miss:
            errs["D16"].append((pid, miss))
        # D17 Perde’nin açtığı düğümler diyalogda unlock_node ile açılır
        unl_ = set((p_["unlocks"] or {}).get("nodes", []))
        got_u = {e_["nodeId"] for e_ in effs if e_["type"] == "unlock_node"}
        if unl_ - got_u:
            errs["D17"].append((pid, sorted(unl_ - got_u)))
        # D21 her uç düğüm Perde’yi bitirir ve yalnız kendi Perde’sini
        for d_ in ds_:
            for nid_, n_ in d_["nodes"].items():
                term = (not n_["then"] and not n_["ch"] and not n_["route"]) or any(c_["next"] is None for c_ in n_["ch"])
                dn = [e_ for e_ in n_["eff"] if e_["type"] == "complete_perde"] + [e_ for c_ in n_["ch"] for e_ in c_["eff"] if e_["type"] == "complete_perde"]
                wt = [e_ for e_ in n_["eff"] if e_["type"] == "cue" and e_["id"] == "perde_bekliyor"] + [e_ for c_ in n_["ch"] for e_ in c_["eff"] if e_["type"] == "cue" and e_["id"] == "perde_bekliyor"]
                if wt and not ((p_["gate"] or {}).get("needs") or (p_["gate"] or {}).get("reads")):
                    errs["D30"].append((d_["id"], nid_, "bekleme çıkışı yalnız kapılı (gate) Perde’de olur"))
                if term and not dn and not wt:
                    errs["D21"].append((d_["id"], nid_, "uç düğüm Perde’yi bitirmiyor"))
                if any(e_["perdeId"] != pid for e_ in dn):
                    errs["D21"].append((d_["id"], nid_, "başka Perde’yi bitiriyor"))
        # D22 köken varyantı
        if p_["originVariants"]:
            got_o = {v_ for c_ in all_conds(ds_) for k_, v_ in c_.items() if k_ == "origin"}
            if got_o != {"blacksmithApprentice", "youngCaravaneer", "travelingHerbalist"}:
                errs["D22"].append((pid, sorted(got_o)))
        # D23 mektup
        if p_["letter"] and not any(n_["style"] == "letter" for d_ in ds_ for n_ in d_["nodes"].values()):
            errs["D23"].append((pid, p_["letter"]))
        # D24 karar kapsamı ve etki tutarlılığı
        for dd_ in DEC_OF.get(p_["no"], []):
            optf = {o_["flag"]: o_ for o_ in dd_["opts"]}
            seen_f = set()
            for d_ in ds_:
                for nid_, es_ in units(d_):
                    for e_ in es_:
                        if e_["type"] == "set_world_flag" and e_["flag"] in optf:
                            o_ = optf[e_["flag"]]
                            seen_f.add(e_["flag"])
                            tr_ = [x_ for x_ in es_ if x_["type"] == "add_trait"]
                            if not any(x_["trait"] == o_["trait"] and x_["value"] == o_["gain"] for x_ in tr_):
                                errs["D24"].append((d_["id"], nid_, e_["flag"], "özellik %s +%s bekleniyordu" % (o_["trait"], o_["gain"])))
            for f_ in optf:
                if f_ not in seen_f:
                    errs["D24"].append((pid, f_, "karar seçeneği diyalogda yok"))
        # D26 bütçe
        words = sum(s_["words"] for s_ in stats if s_["perde"] == pid and not DS[s_["id"]].get("quest"))
        if p_["wordsBudget"] and words < 0.5 * p_["wordsBudget"]:
            errs["D26"].append((pid, words, p_["wordsBudget"]))
        # D29 konuşmacılar Perde kadrosunda
        allowed = set(p_["npcs"]) | {"narrator"}
        for d_ in ds_:
            for nid_, n_ in d_["nodes"].items():
                if n_["speaker"] not in allowed and not (n_["style"] == "letter"):
                    errs["D29"].append((d_["id"], nid_, n_["speaker"]))
        spoken = {n_["speaker"] for d_ in ds_ for n_ in d_["nodes"].values()}
        silent = [x_ for x_ in p_["npcs"] if x_ not in spoken and x_ != "trv_yesil_dervis"]  # Hızır konuşmaz (kanon)
        if silent:
            warns.append(("D29", pid, "sessiz kadro: %s" % silent))
        # D27 (uyarı) okur bayraklar koşulda geçiyor mu
        condflags = {v_ for c_ in all_conds(ds_) for k_, v_ in c_.items() if k_ in ("worldFlag", "notWorldFlag")}
        unread = [f_ for f_ in p_["readsFlags"] if f_ not in condflags]
        if unread:
            warns.append(("D27", pid, "koşulda kullanılmayan okur bayrak: %s" % unread))
        # D31 koşulda okunan her bayrak Perde kartında ‘reads’ (ya da kendi ‘sets’) alanında bildirilmiş olmalı
        undeclared = sorted(f_ for f_ in condflags if f_ not in p_["readsFlags"] and f_ not in p_["setsFlags"])
        if undeclared:
            errs["D31"].append((pid, "Perde kartında (reads) bildirilmemiş okunan bayrak: %s" % undeclared))
        # D18 ses: yasaklı sözcükler + imza
        for d_ in ds_:
            voice_check(d_, p_["no"])
    # ---------------------------------------------------------------------------------- yan görev denetimleri (D32–D38)
    # Görev tanımı (sd_dialogue.QD) + kart (sd_side.SIDE) + diyaloglar üçlüsünün birbiriyle tutarlılığı; ana diyaloglarla bayrak sözleşmesi.
    import sd_side as _S
    CARD = {q_["id"]: q_ for q_ in _S.SIDE}
    NODEREG = {x_["id"]: x_["regionId"] for x_ in jl(os.path.join(canon, "nodes.json"))}
    PBYNO = {p_["no"]: pid_ for pid_, p_ in PERDES.items()}
    QD = G.QD
    QDLG = collections.defaultdict(list)
    for d_ in DS.values():
        if d_.get("quest"):
            QDLG[d_["quest"]].append(d_)

    def effs_of(d_):
        return [e_ for _, es_ in units(d_) for e_ in es_]

    def leaves(req_):
        """gereksinimden (npc, diyalog) çiftleri; wait_days diyalog taşımaz"""
        if req_["type"] == "talk_npc":
            return [(req_["npcId"], req_["dialogueId"])]
        if req_["type"] == "all_of":
            return [(req_["talk"]["npcId"], req_["talk"]["dialogueId"])]
        return []

    def req_holders(s_):
        """aşamanın (gereksinim, ödül/bayrak taşıyıcı) çiftleri: tek gereksinim ya da any_of dalları"""
        return [(s_["req"], s_)] if s_["req"] else [(b_["req"], b_) for b_ in s_["branches"]]

    for qid_ in QDLG:
        if qid_ not in QD:
            errs["D32"].append((qid_, "diyaloğu var ama görev tanımı (quest()) yok"))
    for qid_, q_ in QD.items():
        c_ = CARD.get(qid_)
        ds_q = QDLG.get(qid_, [])
        if not c_:
            errs["D32"].append((qid_, "yan görev kartı yok"))
            continue
        # D32 tanım ↔ kart ↔ diyalog yerleşimi
        if not ds_q:
            errs["D32"].append((qid_, "görev tanımlı ama diyaloğu yok"))
        if q_["node"] not in NODES or NODEREG.get(q_["node"]) != c_["region"]:
            errs["D32"].append((qid_, "veren düğümü kart bölgesinde değil", q_["node"], c_["region"]))
        if not q_["stages"] or not q_["stages"][0]["req"]:
            errs["D32"].append((qid_, "ilk aşama tek gereksinimli olmalı"))
            continue
        offer = leaves(q_["stages"][0]["req"])
        if not offer or offer[0][0] != c_["giver"]:
            errs["D32"].append((qid_, "ilk aşama verenle (%s) konuşma olmalı" % c_["giver"]))
        for d_ in ds_q:
            if d_["perde"] != PBYNO.get(c_["avail"]):
                errs["D32"].append((d_["id"], "Perde kartın açılış (avail=%s) Perde’si değil" % c_["avail"], d_["perde"]))
            if d_["nodeId"] != q_["node"]:
                errs["D32"].append((d_["id"], "düğüm tanımdakiyle aynı değil", d_["nodeId"], q_["node"]))
        # D33 aşama zinciri
        st_ = q_["stages"]
        ids_ = [s_["id"] for s_ in st_]
        done_ = "st_%d_done" % (len(ids_) + 1)
        if len(set(ids_)) != len(ids_):
            errs["D33"].append((qid_, "yinelenen aşama kimliği"))
        for i_, s_ in enumerate(st_, 1):
            if not re.match(r"^st_%d_[a-z0-9_]+$" % i_, s_["id"]) or s_["id"] == done_:
                errs["D33"].append((qid_, s_["id"], "kimlik st_<sıra>_<ad> biçiminde değil"))
        adv_ = collections.Counter()
        for d_ in ds_q:
            for e_ in effs_of(d_):
                if e_["type"] in ("advance_quest", "start_quest", "pend_quest") and e_["questId"] != qid_:
                    errs["D33"].append((d_["id"], "başka görevi (%s) etkiliyor" % e_["questId"]))
                if e_["type"] == "advance_quest" and e_["questId"] == qid_:
                    adv_[e_["toStage"]] += 1
                    if e_["toStage"] not in ids_[1:] + [done_]:
                        errs["D33"].append((d_["id"], "bilinmeyen aşama", e_["toStage"]))
        for i_ in range(1, len(ids_) + 1):
            tgt_ = ids_[i_] if i_ < len(ids_) else done_
            auto_ = all(r_["type"] == "wait_days" for r_, _ in req_holders(st_[i_ - 1]))   # bekleme aşaması süre dolunca kendiliğinden biter
            if i_ == len(ids_) and auto_:
                errs["D33"].append((qid_, "son aşama bekleme olamaz"))
            elif not adv_[tgt_] and not auto_:
                errs["D33"].append((qid_, "bu aşamaya varan advance_quest yok", tgt_))
        offer_d = DS.get(offer[0][1]) if offer else None
        if offer_d and not any(e_["type"] == "start_quest" and e_["questId"] == qid_ for e_ in effs_of(offer_d)):
            errs["D33"].append((qid_, "teklif diyaloğunda start_quest yok", offer_d["id"]))
        # D34 aşama ↔ diyalog bağı
        bound = set()
        for i_, s_ in enumerate(st_):
            nxt_ = ids_[i_ + 1] if i_ + 1 < len(ids_) else done_
            for req_, _ in req_holders(s_):
                for npc_, dlg_ in leaves(req_):
                    bound.add(dlg_)
                    dd_ = DS.get(dlg_)
                    if not dd_ or dd_.get("quest") != qid_:
                        errs["D34"].append((qid_, s_["id"], "diyalog yok ya da bu göreve ait değil", dlg_))
                        continue
                    if dd_["npcId"] != npc_:
                        errs["D34"].append((qid_, s_["id"], "diyalog NPC’si gereksinimdekinden farklı", dlg_))
                    if not any(e_["type"] == "advance_quest" and e_["questId"] == qid_ and e_["toStage"] == nxt_ for e_ in effs_of(dd_)):
                        errs["D34"].append((qid_, s_["id"], "diyalog %s aşamasına ilerletmiyor" % nxt_, dlg_))
        for d_ in ds_q:
            if d_["id"] not in bound:
                errs["D34"].append((d_["id"], "hiçbir aşama gereksinimine bağlı değil"))
        # D35 bayrak sözleşmesi (görev içi): kart ‘sets’ = tanımdaki setWorldFlags = diyalogların kurduğu bayraklar
        reg_flags = set()
        for s_ in st_:
            for _, h_ in req_holders(s_):
                reg_flags |= set(h_["flags"])
        dlg_flags = {e_["flag"] for d_ in ds_q for e_ in effs_of(d_) if e_["type"] == "set_world_flag"}
        if set(c_["sets"]) != dlg_flags:
            errs["D35"].append((qid_, "kart ‘sets’ ≠ diyalogların kurduğu bayraklar", sorted(set(c_["sets"]) ^ dlg_flags)))
        if reg_flags != set(c_["sets"]):
            errs["D35"].append((qid_, "tanımdaki setWorldFlags ≠ kart ‘sets’", sorted(reg_flags ^ set(c_["sets"]))))
        for s_ in st_:
            for req_, h_ in req_holders(s_):
                for _, dlg_ in leaves(req_):
                    dd_ = DS.get(dlg_)
                    got_ = {e_["flag"] for e_ in effs_of(dd_) if e_["type"] == "set_world_flag"} if dd_ else set()
                    if set(h_["flags"]) - got_:
                        errs["D35"].append((qid_, s_["id"], "aşama bayrağını bağlı diyalog kurmuyor", sorted(set(h_["flags"]) - got_)))
        # D36 gereksinim ve ödül ↔ diyalog etkileri (çifte kayıt: tanım da diyalog da aynı sayıyı söyler)
        for s_ in st_:
            for req_, h_ in req_holders(s_):
                lv_ = leaves(req_)
                dd_ = DS.get(lv_[0][1]) if lv_ else None
                if not dd_:
                    continue
                ef_ = effs_of(dd_)
                for it_ in req_.get("items", []):
                    if not any(e_["type"] == "take_item" and e_["itemId"] == it_["itemId"] and e_["qty"] == it_["qty"] for e_ in ef_):
                        errs["D36"].append((qid_, s_["id"], "teslim edilen eşya diyalogda take_item ile alınmıyor", it_))
                if req_.get("gold") and not any(e_["type"] == "add_gold" and e_["value"] == -req_["gold"] for e_ in ef_):
                    errs["D36"].append((qid_, s_["id"], "akçe bedeli diyalogda add_gold(-n) ile alınmıyor", req_["gold"]))
                for npc_, v_ in h_["rep"].items():
                    if not any(e_["type"] == "add_relationship" and e_["npcId"] == npc_ and e_["value"] == v_ for e_ in ef_):
                        errs["D36"].append((qid_, s_["id"], "ilişki ödülü diyalogda yok", npc_, v_))
                for t_, v_ in h_["traits"].items():
                    if not any(e_["type"] == "add_trait" and e_["trait"] == t_ and e_["value"] == v_ for e_ in ef_):
                        errs["D36"].append((qid_, s_["id"], "özellik ödülü diyalogda yok", t_, v_))
                for i_, n_ in h_["items"]:
                    if not any(e_["type"] == "give_item" and e_["itemId"] == i_ and e_["qty"] == n_ for e_ in ef_):
                        errs["D36"].append((qid_, s_["id"], "eşya ödülü diyalogda give_item ile verilmiyor", i_, n_))
                if h_["gold"] and not any(e_["type"] == "add_gold" and e_["value"] == h_["gold"] for e_ in ef_):
                    errs["D36"].append((qid_, s_["id"], "akçe ödülü diyalogda yok", h_["gold"]))
        # D37 konuşanlar: görev kadrosu (cast) + anlatıcı
        cast_ = set(q_["cast"]) | {"narrator"}
        for x_ in q_["cast"]:
            if x_ not in NPCS:
                errs["D37"].append((qid_, "kadroda bilinmeyen NPC", x_))
        if c_["giver"] not in q_["cast"]:
            errs["D37"].append((qid_, "veren kadroda yok", c_["giver"]))
        for d_ in ds_q:
            for nid_, n_ in d_["nodes"].items():
                if n_["speaker"] not in cast_:
                    errs["D37"].append((d_["id"], nid_, n_["speaker"]))
            voice_check(d_, c_["avail"])      # D18 yan görevde de geçerli (Perde sırası = kartın avail alanı)
        # D39 (uyarı) kartın ‘reads’ bayrakları diyalog koşullarında kullanılıyor mu · gövde boyutu
        cf_ = {v_ for c2_ in all_conds(ds_q) for k_, v_ in c2_.items() if k_ in ("worldFlag", "notWorldFlag")}
        if [f_ for f_ in c_["reads"] if f_ not in cf_]:
            warns.append(("D39", qid_, "kartın ‘reads’ bayrağı diyalog koşulunda yok: %s" % [f_ for f_ in c_["reads"] if f_ not in cf_]))
        w_q = sum(s2_["words"] for s2_ in stats if DS[s2_["id"]].get("quest") == qid_)
        if ds_q and not (150 <= w_q <= 1500):
            warns.append(("D39", qid_, "gövde %d sözcük (beklenen 150–1500)" % w_q))
    # D35 (görevler arası): ana diyaloglarda okunan her yan görev bayrağı bir diyalogda kurulur (kanon ‘legacy’ görevler hariç)
    side_sets = {f_ for c_ in CARD.values() if not c_.get("legacy") for f_ in c_["sets"]}
    legacy_sets = {f_ for c_ in CARD.values() if c_.get("legacy") for f_ in c_["sets"]}
    set_anywhere = {e_["flag"] for d_ in G.D.values() for e_ in effs_of(d_) if e_["type"] == "set_world_flag"}   # dikey dilimdeki q_uyku_sivas da sayılır
    main_read = {v_ for c_ in all_conds([d_ for d_ in DS.values() if not d_.get("quest")]) for k_, v_ in c_.items() if k_ in ("worldFlag", "notWorldFlag")}
    for f_ in sorted(main_read & side_sets):
        if f_ not in set_anywhere:
            errs["D35"].append((f_, "ana diyalog okuyor ama hiçbir diyalog kurmuyor"))
    for f_ in sorted(main_read & legacy_sets):
        warns.append(("D35", f_, "kanon ‘legacy’ yan görev bayrağı; bu hatta diyaloğu yazılmaz"))
    # D38 kısa adlar benzersiz (metin anahtarı çakışması sessiz olurdu) · hedef metni uzunluğu
    sh_ = collections.Counter(d_["short"] for d_ in DS.values()) + collections.Counter("quest." + q_["short"] for q_ in QD.values())
    for k_, v_ in sh_.items():
        if v_ > 1:
            errs["D38"].append((k_, "kısa ad %d kez kullanılmış" % v_))
    for q_ in QD.values():
        for s_ in q_["stages"]:
            if not (8 <= len(s_["obj"]) <= 110):
                errs["D38"].append((q_["id"], s_["id"], "hedef metni 8–110 karakter olmalı", len(s_["obj"])))

    # D19 ton dengesi · D20 kapsam (yalnız tam yapılışta); ton payı ana Perde diyaloglarındandır (yan görevler ayrı raporlanır)
    tones = collections.Counter(c_["tone"] for d_ in DS.values() if not d_.get("quest") for n_ in d_["nodes"].values() for c_ in n_["ch"] if c_["tone"])
    tot_t = sum(tones.values()) or 1
    TONE_SHARE = {k_: round(100.0 * v_ / tot_t, 1) for k_, v_ in tones.items()}
    tones_q = collections.Counter(c_["tone"] for d_ in DS.values() if d_.get("quest") for n_ in d_["nodes"].values() for c_ in n_["ch"] if c_["tone"])
    TONE_SHARE_Q = {k_: round(100.0 * v_ / (sum(tones_q.values()) or 1), 1) for k_, v_ in tones_q.items()}
    partial = os.environ.get("ANA_PARTIAL") == "1"
    if not partial:
        for t_ in TRAITS:
            if not (0.15 <= tones.get(t_, 0) / float(tot_t) <= 0.40):
                errs["D19"].append((t_, TONE_SHARE.get(t_)))
        want_p = set(range(4, 64))
        have_p = {PNO[x_] for x_ in byp if x_ in PNO}
        if want_p - have_p:
            errs["D20"].append(("eksik Perde", sorted(want_p - have_p)))
    ANA_LIST = [("D14", "Perde ‘sets’ bayraklarının hepsi diyalogda set edilir"), ("D15", "Perde ipuçlarının hepsi diyalogda eklenir (add_clue)"),
                ("D16", "Perde ödülü ve verilen eşyalar diyalogda verilir (add_gold / give_item)"), ("D17", "Perde’nin açtığı düğümler diyalogta unlock_node ile açılır"), ("D18", "Ses: kartlardaki sözcük yasakları ve ses imzası (≥ 6 satırlık konuşanda)"),
                ("D19", "Ton dengesi: dört ton da seçeneklerin %15–40’ı arasında (tam yapılışta)"), ("D20", "P04–P63’ün hepsinin ana diyaloğu var (tam yapılışta)"),
                ("D21", "Her uç düğüm yalnız kendi Perde’sini bitirir (complete_perde)"), ("D22", "Köken varyantlı Perde’lerde üç köken de yönlendirilir"),
                ("D23", "Mektup taşıyan Perde’de mektup düğümü (style=letter) var"), ("D24", "Karar seçenekleri diyalogda var; bayrak + özellik kazanımı karar tablosuyla aynı"),
                ("D26", "Her ana Perde diyaloğu (tüm dallar dahil) Perde sözcük bütçesinin ≥ %50’si"), ("D29", "Konuşanlar Perde kadrosundadır (mektup yazarı hariç)"),
                ("D30", "Bekleme çıkışı (perde_bekliyor) yalnız kapılı Perde’de; kapısız Perde’nin her uç düğümü Perde’yi bitirir"),
                ("D31", "Koşulda okunan her bayrak Perde kartının ‘reads’ (ya da ‘sets’) alanında bildirilmiş"),
                ("D32", "Yan görev: tanım ↔ kart ↔ diyalog yerleşimi (veren, bölge, açılış Perde’si, düğüm)"),
                ("D33", "Yan görev: aşama kimlikleri, advance_quest hedefleri, her aşamaya varış, teklifte start_quest"),
                ("D34", "Yan görev: her aşama gereksinimi var olan, göreve ait, doğru NPC’li ve sonraki aşamaya ilerleten diyalogla bağlı"),
                ("D35", "Yan görev bayrakları: kart ‘sets’ = tanım = diyalog; ana diyalogların okuduğu her yan görev bayrağı bir yerde kurulur"),
                ("D36", "Yan görev: teslim edilen eşya/akçe ve ödüller tanım ile diyalog etkilerinde aynı sayılarla"),
                ("D37", "Yan görev: konuşanlar görev kadrosunda (veren dahil); ses yasakları yan görevde de geçerli"),
                ("D38", "Kısa adlar (metin anahtarı ad alanları) benzersiz; görev hedef metinleri 8–110 karakter")]

CHK_LIST = [("D01", "Her ‘next’ hedefi var"), ("D02", "Her düğüm başlangıçtan erişilebilir"), ("D03", "Her düğümden bir çıkışa yol var (sonsuz döngü yok)"),
                    ("D04", "Düğüm metni ≤140, seçenek ≤90 karakter ve boş değil"), ("D05", "Konuşmacılar ‘narrator’ ya da bilinen NPC"),
                    ("D06", "Etkiler tanımlı tür ve bilinen kimliklere işaret eder (bayrak, ipucu, eşya, düğüm, görev, NPC, Perde)"),
                    ("D07", "Koşullar kapalı sözlükte ve bilinen kimlikleri kullanır"), ("D08", "Her ‘route’ koşulsuz bir varsayılanla biter ve seçenekle karışmaz"),
                    ("D09", "Düğüm başına ≤5 seçenek; ton etiketleri geçerli"), ("D10", "Kalıcı karar ve Perde bayrakları ilgili Perde’nin ‘sets’ alanında (ya da yan görev)"),
                    ("D12", "Yasaklı klişe/erken ‘Konsey’ adı yok (P24’e dek)")]
for code, title in CHK_LIST + ANA_LIST:
    chk(code, title, not errs[code], str(errs[code][:6]))

tot_words = sum(s_["words"] for s_ in stats)
if GRP == "vs":
    # karar D02 üç seçeneği bayrak ve özellik kazanımı kanonla uyumlu mu
    dm = {d_["no"]: d_ for d_ in __import__("sd_misc").DECISIONS}
    d02 = {o["flag"]: o for o in dm["D02"]["opts"]}
    d02_ok = True
    for e_ in G.D["dlg_sp02_muhurlu_zarf"]["nodes"].values():
        for ef in e_["eff"]:
            if ef["type"] == "add_trait":
                pass
    want = {"flag_ruhsat_ode": ("kurnazlik", 8), "flag_ruhsat_hagop_kefil": ("merhamet", 8), "flag_ruhsat_direnis": ("yigitlik", 8)}
    got = {}
    nodes2 = G.D["dlg_sp02_muhurlu_zarf"]["nodes"]
    for nid in ("n15a2", "n15b3", "n15c2"):
        fl = [e["flag"] for e in nodes2[nid]["eff"] if e["type"] == "set_world_flag"][0]
        tg = [(e["trait"], e["value"]) for e in nodes2[nid]["eff"] if e["type"] == "add_trait"][0]
        got[fl] = tg
    for f_, (t_, v_) in want.items():
        o = d02[f_]
        if got.get(f_) != (t_, v_) or o["trait"] != t_ or o["gain"] != v_:
            d02_ok = False
    chk("D11", "D02 seçenek bayrakları, özellik ve kazanım değerleri karar tablosuyla aynı", d02_ok, str(got))
    # toplam diyalog
    tot_words = sum(s["words"] for s in stats)
    ratio = {s_["perde"]: round(s_["words"] / float(s_["budget"]), 2) for s_ in stats[:3]}
    chk("D13", "Üç ana Perde diyaloğu (tüm dallar dahil) Perde sözcük bütçesinin ≥ %50’si", all(v >= 0.5 for v in ratio.values()), "toplam=%d; oran=%s" % (tot_words, ratio))

fail = [c for c in checks if not c[2]]
rows = ["| Kod | Denetim | Durum | Ayrıntı |", "|---|---|---|---|"] + ["| %s | %s | %s | %s |" % (c[0], c[1], "OK" if c[2] else "HATA", c[3].replace("|", "/")) for c in sorted(checks)]
gen("dilim_dogrulama.md" if GRP == "vs" else "ana_dogrulama.md", "\n".join(rows) + "\n")

if GRP == "vs":
    # ---- kest: yan görev q_uyku_sivas (VERI-SEMALARI §7 biçiminde; ‘npc_offered’ türü [Ö])
    quest = dict(id="q_uyku_sivas", titleKey="quest.uyku_sivas.title", type="npc_offered",
                 prerequisites=dict(storyPerde="sp_06_kapi_tasi", visitedNodes=["node_sivas"]),
                 stages=[dict(stageId="st_1_defne", objectiveKey="quest.uyku_sivas.st1", requirement=dict(type="talk_npc", npcId="npc_defne", dialogueId="dlg_q_uyku_sivas_defne")),
                         dict(stageId="st_2_hatice", objectiveKey="quest.uyku_sivas.st2", completionMode="any_of",
                              branches=[dict(branchId="hatice_tanik", pathLabel="peaceful_craft",
                                             requirement=dict(type="all_of", items=[dict(itemId="item_pot_sifa", qty=2)], talk=dict(npcId="npc_hatice", dialogueId="dlg_q_uyku_sivas_hatice")),
                                             setWorldFlags=["flag_tanik_sedef"],
                                             rewards=dict(reputation={"npc_hatice": 20}, alignment=dict(mercy=0, wisdom=0)))])])
    tr.update({"quest.uyku_sivas.title": "Sedef’in Annesi", "quest.uyku_sivas.st1": "Şifaiye bahçesinde Defne ile konuş.",
               "quest.uyku_sivas.st2": "Hatice’ye 2 şifa iksiri götür; bedelini açıkça söyle ve hikâyesini dinle."})
    quest["stages"][1]["branches"][0]["rewards"]["alignment"] = dict(mercy=0, wisdom=8)
if GRP == "ana":
    # ---- yan görev tanımları → quests_ana.json: quests_vs.json ile aynı iskelet; ödül ekseni 4 özellik (alignment{mercy,cunning,valor,wisdom}) [Ö, M-12]
    AXIS = {"merhamet": "mercy", "kurnazlik": "cunning", "yigitlik": "valor", "hikmet": "wisdom"}

    def rewards_of(h_):
        r_ = {}
        if h_["rep"]:
            r_["reputation"] = dict(h_["rep"])
        if h_["traits"]:
            r_["alignment"] = {AXIS[t_]: v_ for t_, v_ in h_["traits"].items()}
        if h_["items"]:
            r_["items"] = [dict(itemId=i_, qty=n_) for i_, n_ in h_["items"]]
        if h_["gold"]:
            r_["gold"] = h_["gold"]
        return r_

    quests_out = []
    for qid_, q_ in G.QD.items():
        c_ = CARD.get(qid_)
        if not c_:
            continue
        tk_ = "quest.%s." % q_["short"]
        tr[tk_ + "title"] = c_["title"]
        pre_ = dict(storyPerde=PBYNO[c_["avail"]], visitedNodes=[q_["node"]])
        for k_ in ("minRelationship", "minSkill", "requiresFlags"):
            if q_["pre"].get(k_):
                pre_[k_] = q_["pre"][k_]
        stages_out = []
        for i_, s_ in enumerate(q_["stages"], 1):
            ok_ = "%sst%d" % (tk_, i_)
            tr[ok_] = s_["obj"]
            so_ = dict(stageId=s_["id"], objectiveKey=ok_)
            if s_["req"]:
                so_["requirement"] = s_["req"]
                if s_["flags"]:
                    so_["setWorldFlags"] = list(s_["flags"])
                rw_ = rewards_of(s_)
                if rw_:
                    so_["rewards"] = rw_
            else:
                so_["completionMode"] = "any_of"
                so_["branches"] = []
                for b_ in s_["branches"]:
                    bo_ = dict(branchId=b_["id"], pathLabel=b_["label"], requirement=b_["req"])
                    if b_["flags"]:
                        bo_["setWorldFlags"] = list(b_["flags"])
                    rw_ = rewards_of(b_)
                    if rw_:
                        bo_["rewards"] = rw_
                    so_["branches"].append(bo_)
            stages_out.append(so_)
        quests_out.append(dict(id=qid_, titleKey=tk_ + "title", type="npc_offered", prerequisites=pre_, stages=stages_out))
jd("dialogues_%s.json" % SUF, export)
jd("dialogues_%s_compat.json" % SUF, compat)
jd("tr_dialogue_%s.json" % SUF, tr)
if GRP == "vs":
    jd("quests_vs.json", [quest])
else:
    jd("quests_ana.json", quests_out)


# ---- Markdown: senaryo görünümü
def fx(e):
    t = e["type"]
    if t == "set_world_flag":
        return "bayrak `%s`" % e["flag"]
    if t == "add_clue":
        return "ipucu `%s`" % e["clueId"]
    if t == "add_trait":
        return "%s %+d" % (TONE_TR[e["trait"]], e["value"])
    if t == "add_relationship":
        return "ilişki %s %+d" % (SPK_TR.get(e["npcId"], e["npcId"]), e["value"])
    if t == "give_item":
        return "+ `%s`×%d" % (e["itemId"], e["qty"])
    if t == "take_item":
        return "− `%s`×%d" % (e["itemId"], e["qty"])
    if t == "add_gold":
        return "%+d akçe" % e["value"]
    if t == "unlock_node":
        return "açılır `%s`" % e["nodeId"]
    if t == "start_quest":
        return "görev başlar `%s`" % e["questId"]
    if t == "pend_quest":
        return "görev ertelenir `%s`" % e["questId"]
    if t == "advance_quest":
        return "görev `%s` → `%s`" % (e["questId"], e["toStage"])
    if t == "cue":
        return "ipucu-sunum `%s`" % e["id"]
    if t == "complete_perde":
        return "**Perde biter** `%s`" % e["perdeId"]
    return t


def cx(cnd):
    parts = []
    for k, v in cnd.items():
        if k == "origin":
            parts.append("köken=%s" % v)
        elif k == "hasItem":
            parts.append("eşya `%s`×%d" % (v["itemId"], v["qty"]))
        elif k == "worldFlag":
            parts.append("bayrak `%s`" % v)
        elif k == "notWorldFlag":
            parts.append("bayrak YOK `%s`" % v)
        elif k == "minGold":
            parts.append("≥%d akçe" % v)
        else:
            parts.append("%s=%s" % (k, v))
    return ", ".join(parts)


md = []
md_by = collections.defaultdict(list)
md_q = collections.defaultdict(list)     # yan görev diyalogları görev kimliğine göre
for did, d in DS.items():
    md = md_by["vs"] if GRP == "vs" else (md_q[d["quest"]] if d.get("quest") else md_by[PERDES[d["perde"]]["kisim"]])
    N = d["nodes"]
    st = [s for s in stats if s["id"] == did][0]
    md.append("#### `%s` — %s" % (did, d["title"]))
    md.append("")
    md.append("*Perde:* `%s` · *Yer:* `%s` · *Başlangıç:* `%s` · *%d düğüm, %d seçenek, %d sözcük (≈ %.1f dk)* · %s" % (d["perde"], d["nodeId"], d["start"], st["nodes"], st["choices"], st["words"], st["readMin"], d["note"]))
    md.append("")
    for nid in d["order"]:
        n = N[nid]
        if n["scene"]:
            md.append("")
            md.append("**Sahne %s — %s**" % n["scene"])
            md.append("")
        spk = SPK_TR.get(n["speaker"], n["speaker"])
        if n["speaker"] == "narrator":
            line = "`%s` *%s*" % (nid, n["text"])
        elif n["style"] == "letter":
            line = "`%s` ✉ **%s:** _%s_" % (nid, spk, n["text"])
        else:
            line = "`%s` **%s:** “%s”" % (nid, spk, n["text"])
        eff = ["%s" % fx(e) for e in n["eff"]]
        md.append(line + ("  \n  ↳ *etki:* " + "; ".join(eff) if eff else "") + ("" if n["ch"] or not n["then"] else "  → `%s`" % n["then"]))
        if n["route"]:
            md.append("  ↳ *yönlendirme:* " + " | ".join(("%s → `%s`" % (cx(r["cond"]), r["next"])) if r["cond"] else ("varsayılan → `%s`" % r["next"]) for r in n["route"]))
        for c in n["ch"]:
            tag = ("**[%s]** " % TONE_TR[c["tone"]]) if c["tone"] else ""
            cond = (" *(koşul: %s)*" % cx(c["cond"])) if c["cond"] else ""
            ef = ("  *etki:* " + "; ".join(fx(e) for e in c["eff"])) if c["eff"] else ""
            once = " *(bir kez)*" if c["once"] else ""
            md.append("  - ▸ %s“%s”%s%s → %s%s" % (tag, c["text"], cond, once, ("`%s`" % c["next"]) if c["next"] else "**çıkış**", ef))
    md.append("")
if GRP == "vs":
    gen("dilim.md", "\n".join(md) + "\n")
else:
    os.makedirs(os.path.join(out, "diyaloglar"), exist_ok=True)
    KIS = {k_["id"]: k_ for k_ in jl(os.path.join(out, "data", "kisim_catalog.json"))}
    for kid_, lines_ in sorted(md_by.items()):
        k_ = KIS.get(kid_, {})
        no_ = int(kid_.split("_")[1])
        ds_k = [d_ for d_ in DS.values() if PERDES[d_["perde"]]["kisim"] == kid_ and not d_.get("quest")]
        st_k = [x_ for x_ in stats if PERDES[x_["perde"]]["kisim"] == kid_ and not DS[x_["id"]].get("quest")]
        head_ = ["# Kısım %d — %s · ana diyaloglar" % (no_, k_.get("name") or kid_), "",
                 "> **Bu dosya üretilmiştir** (`calc/sd_dlg_k%d.py` → `build_dialogue.py ana`); düzenlemek için kaynak betiği düzenleyin. Taslak metindir **[Ö]**: oyun içinde oynanmadı, okuma testi yapılmadı." % no_,
                 "> Düğüm kimlikleri (`n12`), seçenek etiketleri (**[Ton]**), koşullar ve etkiler (bayrak, ipucu, eşya, ilişki, özellik) veri paketindeki `dialogues_ana.json` ile birebirdir.",
                 "> Anlatıcı satırları *italik*, konuşmalar “tırnak içinde”, mektup ✉ ile gösterilir. %d diyalog · %d düğüm · %d sözcük (tüm dallar dahil)." % (len(st_k), sum(x_["nodes"] for x_ in st_k), sum(x_["words"] for x_ in st_k)), ""]
        fn_ = "K%d_%s.md" % (no_, re.sub(r"[^a-z0-9]+", "_", kid_.split("_", 2)[2]))
        with open(os.path.join(out, "diyaloglar", fn_), "w", encoding="utf-8") as fh_:
            fh_.write("\n".join(head_ + lines_) + "\n")
    if md_q:
        def req_md(r_):
            t_ = r_["type"]
            if t_ == "talk_npc":
                return "konuş: %s (`%s`)" % (SPK_TR.get(r_["npcId"], r_["npcId"]), r_["dialogueId"])
            if t_ == "wait_days":
                return "%d simüle gün bekle (kendiliğinden biter)" % r_["days"]
            bits_ = ["%d× `%s`" % (it_["qty"], it_["itemId"]) for it_ in r_.get("items", [])] + (["%d akçe" % r_["gold"]] if r_.get("gold") else [])
            return "teslim: %s; konuş: %s (`%s`)" % (", ".join(bits_) or "—", SPK_TR.get(r_["talk"]["npcId"], r_["talk"]["npcId"]), r_["talk"]["dialogueId"])

        def pre_md(pre_):
            """ön koşul sözlüğünü okunur metne çevirir (ilişki, beceri, bayrak)"""
            bits_ = ["%s ilişkisi ≥ %d" % (SPK_TR.get(n_, n_), v_) for n_, v_ in pre_.get("minRelationship", {}).items()]
            bits_ += ["%s becerisi ≥ %d" % (n_, v_) for n_, v_ in pre_.get("minSkill", {}).items()]
            bits_ += ["bayrak `%s`" % f_ for f_ in pre_.get("requiresFlags", [])]
            return "".join(" · %s" % b_ for b_ in bits_)

        sw_ = {qid_: sum(x_["words"] for x_ in stats if DS[x_["id"]].get("quest") == qid_) for qid_ in md_q}
        yh_ = ["# Yan görev diyalogları (kritik yol) · ana diyaloglar", "",
               "> **Bu dosya üretilmiştir** (`calc/sd_dlg_q*.py` → `build_dialogue.py ana`); düzenlemek için kaynak betiği düzenleyin. Taslak metindir **[Ö]**: oyun içinde oynanmadı, okuma testi yapılmadı.",
               "> Bunlar, ana hikâyenin okuduğu bayrakları kuran yan görevlerdir (görev tanımı ve aşamaları `quests_ana.json`, diyaloglar `dialogues_ana.json` içindedir). "
               "Hiçbir yan görev ana hikâyeyi kilitlemez: oynanmazsa ilgili ana sahne varsayılan dalına düşer.",
               "> %d görev · %d diyalog · %d düğüm · %d sözcük (tüm dallar dahil)." % (len(md_q), sum(1 for d_ in DS.values() if d_.get("quest")),
                                                                                sum(x_["nodes"] for x_ in stats if DS[x_["id"]].get("quest")), sum(sw_.values())), "",
               "| Görev | Başlık | Tip | Veren | Açılış Perde | Aşama | Diyalog | Sözcük |", "|---|---|---|---|---:|---:|---:|---:|"]
        for qid_ in md_q:
            c_, q_ = CARD[qid_], G.QD[qid_]
            yh_.append("| `%s` | %s | %s | %s | P%02d | %d | %d | %d |" % (qid_, c_["title"], c_["tip"], SPK_TR.get(c_["giver"], c_["giver"]), c_["avail"],
                                                                      len(q_["stages"]), len(QDLG[qid_]), sw_[qid_]))
        yh_.append("")
        for qid_, lines_ in md_q.items():
            c_, q_ = CARD[qid_], G.QD[qid_]
            yh_ += ["### `%s` — %s" % (qid_, c_["title"]), "", "*Kart özeti:* %s" % c_["sum"], "",
                    "*Ön koşul:* P%02d bitmiş · düğüm `%s`%s" % (c_["avail"], q_["node"], pre_md(q_["pre"])), "",
                    "**Aşamalar**", ""]
            for s_ in q_["stages"]:
                if s_["req"]:
                    yh_.append("1. `%s` — %s *(%s)*" % (s_["id"], s_["obj"], req_md(s_["req"])))
                else:
                    yh_.append("1. `%s` — %s *(biri yeter)*" % (s_["id"], s_["obj"]))
                    for b_ in s_["branches"]:
                        yh_.append("    - `%s` (%s): %s" % (b_["id"], b_["label"], req_md(b_["req"])))
            yh_.append("")
            yh_ += lines_
        with open(os.path.join(out, "diyaloglar", "Y_yan_gorevler.md"), "w", encoding="utf-8") as fh_:
            fh_.write("\n".join(yh_) + "\n")
main_st = [s for s in stats if not DS[s["id"]].get("quest")]
side_st = [s for s in stats if DS[s["id"]].get("quest")]
tot_words = sum(s["words"] for s in main_st)
srows = ["| Diyalog | Perde | Düğüm | Seçenek | Sözcük | Okuma (dk) | Perde bütçesi (sözcük) |", "|---|---|---:|---:|---:|---:|---:|"]
for s in main_st:
    srows.append("| `%s` | `%s` | %d | %d | %d | %.1f | %s |" % (s["id"], s["perde"], s["nodes"], s["choices"], s["words"], s["readMin"], s["budget"] if s["budget"] else "—"))
srows.append("| **Toplam** | | %d | %d | %d | %.1f | |" % (sum(s["nodes"] for s in main_st), sum(s["choices"] for s in main_st), tot_words, tot_words / 145.0))
if side_st:
    srows += ["", "Yan görev diyalogları (Perde sütunu: kartın açılış Perde’si; sözcük bütçesi yoktur):", "",
              "| Diyalog | Görev | Perde | Düğüm | Seçenek | Sözcük | Okuma (dk) |", "|---|---|---|---:|---:|---:|---:|"]
    for s in side_st:
        srows.append("| `%s` | `%s` | `%s` | %d | %d | %d | %.1f |" % (s["id"], DS[s["id"]]["quest"], s["perde"], s["nodes"], s["choices"], s["words"], s["readMin"]))
    sw = sum(s["words"] for s in side_st)
    srows.append("| **Toplam** | | | %d | %d | %d | %.1f |" % (sum(s["nodes"] for s in side_st), sum(s["choices"] for s in side_st), sw, sw / 145.0))
gen("dilim_ozet.md" if GRP == "vs" else "ana_ozet.md", "\n".join(srows) + "\n")
qsum = [dict(id=q_, dialogues=sum(1 for s in side_st if DS[s["id"]]["quest"] == q_), words=sum(s["words"] for s in side_st if DS[s["id"]]["quest"] == q_),
             stages=len(G.QD[q_]["stages"]), waitDays=[r_["days"] for st_ in G.QD[q_]["stages"] for r_, _ in ([(st_["req"], st_)] if st_["req"] else [(b_["req"], b_) for b_ in st_["branches"]]) if r_["type"] == "wait_days"])
        for q_ in (G.QD if GRP == "ana" else {})]
json.dump(dict(group=GRP, checks=[dict(code=c[0], title=c[1], ok=c[2], detail=c[3]) for c in sorted(checks)], warnings=[list(w_) for w_ in warns], toneShare=(TONE_SHARE if GRP == "ana" else None),
               toneShareQuest=(TONE_SHARE_Q if GRP == "ana" else None), quests=qsum, stats=stats, textKeys=len(tr)),
          open(os.path.join(out, "dilim_report.json" if GRP == "vs" else "ana_report.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("Diyalog denetimi (%s): %d, hata: %d, uyarı: %d" % (GRP, len(checks), len(fail), len(warns)))
for w_ in warns:
    print("UYARI", *w_)
for c in sorted(checks):
    print(c[0], "OK" if c[2] else "HATA", "-", c[1], "|", c[3])
for s in stats:
    print(s)
print("tr anahtarı:", len(tr))
sys.exit(1 if fail else 0)
