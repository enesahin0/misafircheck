# -*- coding: utf-8 -*-
"""Ek MD parçaları (S02, S05, S06, S07, S08, S09, S10) — build_story.py sonunda çağrılır.

Hiçbir sayı elle yazılmaz: her tablo, `sd_*.py` veri modüllerinden ve kanon anlık görüntüsünden
(`data/canon/*`) hesaplanır. Üretilen parçalar `out/gen/*.md` dosyalarına yazılır.
"""
import collections
import json
import os
import re


def _p(n):
    return "P%02d" % n


def _pid(s):
    """'sp_05' ya da 'sp_05_adi' → 5"""
    m = re.match(r"sp_(\d+)", s or "")
    return int(m.group(1)) if m else None


def run(X):
    PERDES, PBY, KISIM = X["PERDES"], X["PBY"], X["KISIM"]
    C, M, S, OPS = X["C"], X["M"], X["S"], X["OPS"]
    _NAME, gen, table, kisim_of = X["NAME"], X["gen"], X["table"], X["kisim_of"]

    def NAME(n):  # build_story.NAME’de olmayan kimlikler için kadro adına düş
        r = _NAME(n)
        return C.CAST[n]["name"] if (r == n and n in C.CAST) else r

    SET_BY, READ_BY, ALL_FLAGS = X["SET_BY"], X["READ_BY"], X["ALL_FLAGS"]
    NPC_CANON, NODE, SCH, read_min = X["NPC_CANON"], X["NODE"], X["SCH"], X["read_min"]
    personas, CANON, OUT = X["personas"], X["CANON"], X["OUT"]
    out_stats = {}

    # ------------------------------------------------------------ 1) Altı Kapı (S05 §5.5)
    rows = []
    for g in C.KAPI:
        a, b = _pid(g["perde"]), _pid(g["handoff"])
        rows.append((g["no"], "**%s**" % g["fname"], "%s · `%s`" % (C.REGION_NAME[g["region"]], g["han"]),
                     "`%s`" % g["fragment"], "“%s”" % g["ahit"], g["lock"],
                     "`%s` ≥ %d (GDD adı: %s)" % (g["skill_now"], g["lock_lv"], g["skill_gdd"]),
                     NAME(g["kefil"]), NAME(g["council"]),
                     "%s (aynı Perde)" % _p(a) if a == b else "%s → %s" % (_p(a), _p(b))))
    gen("alti_kapi", table(["Kapı", "Değer", "Bölge · han", "Parça", "Ahit satırı", "Kilit (zanaat)", "Beceri kapısı", "Kefil", "Konsey yüzü", "Kilit Perde’si → Kefil devri"], rows))

    # ------------------------------------------------------------ 2) Kanon 16 adım (S02 §2.2)
    steps = []
    with open(os.path.join(CANON, "story_steps_extract.jsonl"), encoding="utf-8") as f:
        for ln in f:
            ln = ln.strip()
            if ln:
                steps.append(json.loads(ln))
    leg = {p["legacy"]: p["no"] for p in PERDES if p.get("legacy")}
    rows = []
    for i, s in enumerate(steps, 1):
        need = []
        if s.get("item"):
            need.append("`%s` ×%d%s" % (s["item"], s["qty"], " (tüketilir)" if s.get("cons") else "") if s.get("qty") else "— (`%s` ×0 kayıtlı)" % s["item"])
        if s.get("enemy"):
            need.append("düşman: `%s`" % s["enemy"])
        rew = []
        if s.get("rewItem"):
            rew.append("`%s`" % s["rewItem"])
        if s.get("traitGain"):
            tr = s.get("trait")
            rew.append("%s +%d" % (X["TRAIT_TR"][tr], s["traitGain"]) if tr in X["TRAIT_TR"] else "Hikmet +%d (varsayılan)" % s["traitGain"])
        unl = []
        if s.get("unlockRegion"):
            unl.append("bölge `%s`" % s["unlockRegion"].strip())
        nn = [x.strip() for x in (s.get("unlockNodes") or "").split(",") if x.strip()]
        if nn:
            unl.append("%d düğüm" % len(nn))
        rows.append((i, "`%s`" % s["id"], s["ch"], s["title"], s.get("npc", ""), C.REGION_NAME.get(s.get("region"), s.get("region", "")),
                     "; ".join(need) or "—", s["akce"], "; ".join(rew) or "—", " + ".join(unl) or "—", "✓" if s.get("perm") else "",
                     _p(leg[s["id"]]) if s["id"] in leg else "—"))
    gen("canon_adimlar", table(["#", "Adım", "Bölüm", "Başlık", "NPC", "Bölge", "Gereken", "Akçe", "Ödül (eşya / özellik)", "Açılan bölge · düğüm", "Kalıcı karar", "→ Perde"], rows))
    out_stats["canon_akce_total"] = sum(s["akce"] for s in steps)
    out_stats["canon_steps"] = len(steps)

    # ------------------------------------------------------------ 3) Bayrak grupları (S08)
    dec_flags = {o["flag"] for d in M.DECISIONS for o in d["opts"]}
    GROUPS = [
        ("Sonlar (D14 seçenekleri)", lambda f: f.startswith("flag_son_"),
         "A / B / C / C2 / D son kaydı."),
        ("Karar seçenekleri (D14 hariç)", lambda f: f in dec_flags,
         "Kalıcı kararın *hangi seçenek* olduğunu tutar; sonlarda, Muhakeme’de ve yankılarda okunur."),
        ("Kapı: Kefil teslimi · güven görevi · oy", lambda f: re.match(r"flag_(kefalet|qk|oy)_", f),
         "Altı Kefil’in parça teslimi, `q_kefalet_*` tamamlanışı ve K8 oyu (üçü ayrı bayraktır)."),
        ("Hızır izleri", lambda f: f.startswith("flag_hizir_"),
         "Dört iz; en az üçü gizli son D’nin şartı (§11.4). Hiçbir kapıyı kilitlemez."),
        ("Gönül kolu ve yoldaş güveni", lambda f: re.match(r"flag_(gonul|defne|matteo|kerem|nuri|murad|karakas)_", f),
         "Yoldaş/karşı-güç ilişki dalları: sır paylaşımı, af, ceza, taraf."),
        ("Yankı ve Ustalık görevleri", lambda f: re.match(r"flag_(yanki|ustalik)_", f),
         "Kararların sonrası (`q_yanki_*`) ve zanaat ustalık zinciri (`q_ustalik_*`)."),
        ("Rehine (P42)", lambda f: f.startswith("flag_rehine_"),
         "P42’de kimin rehine alındığı ve çözümün biçimi."),
        ("Muhakeme tanıkları ve deliller", lambda f: re.match(r"flag_(tanik|taniklar|defter|bekir|delil|selma|nusret|kogus|iddia)", f),
         "Büyük Muhakeme’de ağırlık taşıyan tanıklar/deliller (§11.3)."),
        ("Dilekler (Hıdırellez)", lambda f: f.startswith("flag_dilek_"),
         "Dört ton bayrağından biri; yalnız P63 epilogunda geri döner."),
    ]
    grp = collections.OrderedDict((g[0], []) for g in GROUPS)
    rest = []
    for f in ALL_FLAGS:
        for name, fn, _ in GROUPS:
            if fn(f):
                grp[name].append(f)
                break
        else:
            rest.append(f)
    rows = []
    for name, fn, why in GROUPS:
        fl = grp[name]
        rows.append((name, len(fl), ", ".join("`%s`" % x for x in fl[:4]) + (" …" if len(fl) > 4 else ""), why))
    rows.append(("Diğer: Perde içi ara durumlar", len(rest), ", ".join("`%s`" % x for x in rest[:4]) + (" …" if len(rest) > 4 else ""),
                 "Bir Perde’den sonrakine bilgi taşıyan tek seferlik bayraklar (keşif, okuma, hazırlık)."))
    rows.append(("**Toplam**", "**%d**" % len(ALL_FLAGS), "", ""))
    assert sum(len(v) for v in grp.values()) + len(rest) == len(ALL_FLAGS)
    gen("bayrak_gruplari", table(["Grup", "Adet", "Örnekler", "Ne işe yarar"], rows))
    out_stats["flag_groups"] = {k: len(v) for k, v in grp.items()}
    out_stats["flag_groups"]["diger"] = len(rest)

    # ------------------------------------------------------------ 4) Karar yankıları (S08)
    rows = []
    for d in M.DECISIONS:
        for i, o in enumerate(d["opts"]):
            readers = sorted(set(str(x) for x in READ_BY.get(o["flag"], [])))
            rows.append((d["no"] if i == 0 else "", ("P%02d" % d["perde"]) if i == 0 else "", d["title"] if i == 0 else "",
                         o["label"], "`%s`" % o["flag"], ", ".join(readers) if readers else "— (yalnız yankı/epilog)"))
    gen("karar_yankilari", table(["Karar", "Perde", "Başlık", "Seçenek", "Bayrak", "Okuyan (Perde / görev)"], rows))

    # ------------------------------------------------------------ 5) Kefil ilişki bütçesi (S10 §10.4)
    adds = {}
    pth = os.path.join(OUT, "data", "npcs_additions.json")
    if os.path.exists(pth):
        for n in json.load(open(pth, encoding="utf-8")):
            adds[n["id"]] = n
    rows = []
    need_map = {}
    for g in C.KAPI:
        kid = g["kefil"]
        rec = NPC_CANON.get(kid) or adds.get(kid) or {}
        rel0 = rec.get("initialRel")
        q = [s for s in S.SIDE if s["tip"] == "A" and s["giver"] == kid]
        qid = ", ".join("`%s`" % s["id"] for s in q) or "—"
        qp = ", ".join(_p(s["avail"]) for s in q) or "—"
        thr = 45
        need = max(0, thr - rel0) if rel0 is not None else None
        need_map[kid] = need
        src = "[P] kanon" if kid in NPC_CANON else "[Ö] yeni NPC"
        rows.append((NAME(kid), g["fname"], "—" if rel0 is None else rel0, src, thr,
                     "—" if need is None else ("**+%d**" % need if need else "0 (eşik üstünde)"), qid, qp))
    gen("kefil_iliski", table(["Kefil", "Kapı", "Başlangıç ilişki", "Kaynak", "Eşik", "Gerekli artış", "Görev", "Açılır"], rows))
    out_stats["kefil_need"] = need_map

    # ------------------------------------------------------------ 6) Presence ve kimlik uyumsuzlukları (S06 §6.5)
    rows = []
    n_conf = 0
    for nid, c in C.CAST.items():
        cn = NPC_CANON.get(nid)
        if nid == "player" or not cn:
            continue
        cnode = cn.get("nodeId", "")
        creg = cn.get("regionId")
        nreg = NODE.get(cnode, {}).get("regionId")
        ps = [p for p in PERDES if nid in p["npcs"]]
        away = [p for p in ps if p["node"] != cnode]
        yol = "Yoldaş" in c["role"]
        if not creg:
            durum = "**çelişki** — kanonda `regionId` yok" + ("" if cnode in NODE else "; `%s` nodes.json’da yok" % cnode)
            n_conf += 1
        elif nreg and creg != nreg:
            durum = "**çelişki** — kayıt kendi içinde tutarsız: `regionId` %s, düğümün bölgesi %s" % (creg, nreg)
            n_conf += 1
        elif yol:
            durum = "yoldaş: oyuncuyla seyahat eder (Perde geçersiz kılması)"
        elif away:
            durum = "ziyaret: Perde’ye göre geçici yer"
        else:
            durum = "ev düğümünde"
        rows.append((len(away), len(ps), c["name"], "`%s`" % nid, "`%s`" % cnode, creg or "—", "%d / %d" % (len(away), len(ps)), durum))
    rows.sort(key=lambda r: (-r[0], r[2]))
    gen("presence_tablosu",
        table(["Ad", "Kimlik", "Kanon ev düğümü", "Kanon bölge", "Ev dışı Perde / sahnelendiği Perde", "Durum"], [r[2:] for r in rows])
        + "\n\n*Yeni* NPC’ler (Kerem dahil 15 kişi) kanonda kayıtlı değildir; kayıtları `npcs_additions.json` ile eklenir (§14.3.1), bu yüzden yukarıdaki kanon karşılaştırmasına girmezler. Perde başına `nodeId`/`npcs` alanı kanon NPC kaydını **değiştirmeden** sahnenin yerini belirler (§14.2.3).\n\n"
        + "**Kimlik uyumsuzlukları** (kanon `st_*` hedefi ↔ kitap kimliği):\n\n"
        + table(["Kanon kimliği", "Kitap kimliği", "Neden"], [("`%s`" % a, "`%s`" % b, c_) for a, b, c_ in C.ID_MISMATCH]))
    out_stats["presence_rows"] = len(rows)
    out_stats["presence_conflicts"] = n_conf

    # ------------------------------------------------------------ 7) Ses kartları (S06 §6.3)
    rows = []
    for nid, c in C.CAST.items():
        arc = c.get("arc", "")
        voice = c.get("voice", "")
        if c.get("lines"):
            ln = "**Gündüz:** %s · **Gece:** %s · **Kış:** %s" % tuple(c["lines"])
        elif nid == "player":
            ln = "—"
        else:
            ln = "kanon satırları korunur [P]"
        rows.append((c["name"], c["role"], arc or "—", voice or "—", ln))
    gen("ses_kartlari", table(["Ad", "Rol", "Yay (yalan → hakikat)", "Ses", "Üç satır"], rows))

    # ------------------------------------------------------------ 8) Yan görevlerin Kısımlara dağılımı (S09)
    tips = [t for t in "KABCDEFG" if any(s["tip"] == t for s in S.SIDE)]
    rows = []
    for k in KISIM:
        a, b = k["perde"]
        sub = [s for s in S.SIDE if a <= s["avail"] <= b]
        cnt = collections.Counter(s["tip"] for s in sub)
        rows.append(("K%d %s" % (k["no"], k["name"]), "P%02d–P%02d" % (a, b)) + tuple(cnt.get(t, 0) or "" for t in tips) + ("**%d**" % len(sub),))
    tot = collections.Counter(s["tip"] for s in S.SIDE)
    rows.append(("**Toplam**", "") + tuple("**%d**" % tot[t] for t in tips) + ("**%d**" % len(S.SIDE),))
    gen("yan_gorev_kisim", table(["Kısım", "Perde"] + tips + ["Toplam"], rows))
    out_stats["side_by_kisim"] = {k["no"]: sum(1 for s in S.SIDE if k["perde"][0] <= s["avail"] <= k["perde"][1]) for k in KISIM}

    # ------------------------------------------------------------ 9) Kısım künyeleri (S07)
    first_p = {}
    for p in PERDES:
        for n in p["npcs"]:
            first_p.setdefault(n, p["no"])
    hk = []
    for ch in OPS.CHANNELS:
        m = re.match(r"Han Köşesi (\d+)", ch.get("gist", ""))
        if m:
            hk.append((int(m.group(1)), ch["p"]))
    hk = sorted(set(hk))
    dp = next(x for x in personas if x["id"] == "p1")["h_per_day"]
    for k in KISIM:
        a, b = k["perde"]
        rng = range(a, b + 1)
        hrs = SCH[b]["cum"] - (SCH[a - 1]["cum"] if a > 1 else 0)
        words = sum(PBY[n]["words"] for n in rng)
        rd = sum(read_min[n] for n in rng)
        decs = ["%s (%s)" % (d["no"], _p(d["perde"])) for d in M.DECISIONS if a <= d["perde"] <= b]
        revs = ["%s (%s)" % (r["id"], _p(r["perde"])) for r in M.REVEALS if a <= r["perde"] <= b]
        lets = ["%s (%s)" % (l_["id"], _p(l_["perde"])) for l_ in M.LETTERS if a <= l_["perde"] <= b]
        mys = ["%s (%s)" % (y["id"], _p(y["perde"])) for y in M.MYTHS if a <= y["perde"] <= b]
        newn = ["%s (%s)" % (NAME(n), _p(pn)) for n, pn in sorted(first_p.items(), key=lambda x: x[1]) if a <= pn <= b and n != "player"]
        skl = ["`%s` %d (%s)" % (g["id"], g["lv"], _p(p["no"])) for p in PERDES if a <= p["no"] <= b for g in p["needs"] if g["t"] == "skill"]
        kan = ["`%s`→%s" % (p["legacy"], _p(p["no"])) for p in PERDES if a <= p["no"] <= b and p.get("legacy")]
        hks = ["HK%d (%s)" % (i, _p(pn)) for i, pn in hk if a <= pn <= b]
        R = [
            ("Kimlik", "`%s` · Perde %s · Story Circle: %s" % (k["id"], k["act"], k["circle"])),
            ("Yer · mevsim · şenlik", "%s · %s · %s" % (C.REGION_NAME[k["region"]], k["season"], k["festival"])),
            ("Perde aralığı", "%s–%s (%d Perde)" % (_p(a), _p(b), b - a + 1)),
            ("Süre", "%.1f sim. saat ≈ %.0f gün (günde 1 oturum) · okuma ≈ %.0f dk · bütçe ≈ %d sözcük" % (hrs, hrs / dp, rd, words)),
            ("Perde arası boşluk (sim. saat)", " · ".join("%g" % g for g in k["gaps"])),
            ("Kararlar", ", ".join(decs) or "—"),
            ("İfşalar", ", ".join(revs) or "—"),
            ("Mektup · mit", ", ".join(lets + mys) or "—"),
            ("İlk kez sahnelenenler", ", ".join(newn) or "—"),
            ("Han Köşesi", ", ".join(hks) or "—"),
            ("Beceri kapısı", ", ".join(skl) or "—"),
            ("Kanon adım göçü", ", ".join(kan) or "—"),
        ]
        gen("kisim_kunye_%d" % k["no"], "**Künye (otomatik, veriden):**\n\n" + table(["Alan", "Değer"], R))
    out_stats["hk"] = hk
    return out_stats
