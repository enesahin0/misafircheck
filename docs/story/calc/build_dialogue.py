# -*- coding: utf-8 -*-
"""Dikey dilim (P1–P3 + q_uyku_sivas) doğrulayıcı ve dışa aktarıcı.
Kullanım:  python3 -I build_dialogue.py <canon_dir> <out_dir>      (önce build_story.py çalışmış olmalı)
Üretir:   <out>/data/dialogues_vs.json, dialogues_vs_compat.json, tr_dialogue_vs.json, quests_vs.json
          <out>/gen/dilim.md, dilim_ozet.md, dilim_dogrulama.md ; <out>/dilim_report.json
Çıkış kodu 1 = en az bir denetim başarısız."""
import sys, os, json, re, collections

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import sd_dialogue as G  # noqa: E402
import sd_cast as C  # noqa: E402

canon, out = sys.argv[1], sys.argv[2]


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
COND_KEYS = {"origin", "hasItem", "worldFlag", "notWorldFlag", "minGold", "minSkill", "minTrait", "minRelationship"}
TRAITS = {"yigitlik", "hikmet", "merhamet", "kurnazlik"}
TONES = TRAITS | {None}
BANNED = ["seçilmiş kişi", "kehanet", "karanlık güçler", "ezelî", "ebedî düşman", "kutsal görev", "büyük kötülük", "Konsey"]
SPK_TR = {"narrator": "Anlatıcı"}
for k, v in C.CAST.items():
    SPK_TR[k] = v["name"].split("(")[0].strip()
SPK_TR.update({"npc_hanci_hagop": "Hagop", "npc_defne": "Defne", "npc_murad": "Murad (mektup)", "npc_mahmut": "Mahmut", "npc_hatice": "Hatice"})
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
for did, d in G.D.items():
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
    # karar bayrakları ve Perde ‘sets’ uyumu
    pid = d["perde"]
    psets = set(PERDES[pid]["setsFlags"]) if pid in PERDES else set()
    side_flags = {f for q in __import__("sd_side").SIDE if q["id"] == "q_uyku_sivas" for f in q["sets"]}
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
                      readMin=round(words / 145.0, 1), budget=PERDES.get(d["perde"], {}).get("wordsBudget")))

for code, title in [("D01", "Her ‘next’ hedefi var"), ("D02", "Her düğüm başlangıçtan erişilebilir"), ("D03", "Her düğümden bir çıkışa yol var (sonsuz döngü yok)"),
                    ("D04", "Düğüm metni ≤140, seçenek ≤90 karakter ve boş değil"), ("D05", "Konuşmacılar ‘narrator’ ya da bilinen NPC"),
                    ("D06", "Etkiler tanımlı tür ve bilinen kimliklere işaret eder (bayrak, ipucu, eşya, düğüm, görev, NPC, Perde)"),
                    ("D07", "Koşullar kapalı sözlükte ve bilinen kimlikleri kullanır"), ("D08", "Her ‘route’ koşulsuz bir varsayılanla biter ve seçenekle karışmaz"),
                    ("D09", "Düğüm başına ≤5 seçenek; ton etiketleri geçerli"), ("D10", "Kalıcı karar ve Perde bayrakları ilgili Perde’nin ‘sets’ alanında (ya da yan görev)"),
                    ("D12", "Yasaklı klişe/erken ‘Konsey’ adı yok (P24’e dek)")]:
    chk(code, title, not errs[code], str(errs[code][:6]))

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
gen("dilim_dogrulama.md", "\n".join(rows) + "\n")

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
jd("dialogues_vs.json", export)
jd("dialogues_vs_compat.json", compat)
jd("tr_dialogue_vs.json", tr)
jd("quests_vs.json", [quest])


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
for did, d in G.D.items():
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
gen("dilim.md", "\n".join(md) + "\n")
srows = ["| Diyalog | Perde | Düğüm | Seçenek | Sözcük | Okuma (dk) | Perde bütçesi (sözcük) |", "|---|---|---:|---:|---:|---:|---:|"]
for s in stats:
    srows.append("| `%s` | `%s` | %d | %d | %d | %.1f | %s |" % (s["id"], s["perde"], s["nodes"], s["choices"], s["words"], s["readMin"], s["budget"] if s["budget"] else "—"))
srows.append("| **Toplam** | | %d | %d | %d | %.1f | |" % (sum(s["nodes"] for s in stats), sum(s["choices"] for s in stats), tot_words, tot_words / 145.0))
gen("dilim_ozet.md", "\n".join(srows) + "\n")
json.dump(dict(checks=[dict(code=c[0], title=c[1], ok=c[2], detail=c[3]) for c in sorted(checks)], stats=stats, textKeys=len(tr)), open(os.path.join(out, "dilim_report.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("Dilim denetimi: %d, hata: %d" % (len(checks), len(fail)))
for c in sorted(checks):
    print(c[0], "OK" if c[2] else "HATA", "-", c[1], "|", c[3])
for s in stats:
    print(s)
print("tr anahtarı:", len(tr))
sys.exit(1 if fail else 0)
