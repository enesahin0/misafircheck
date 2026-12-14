# -*- coding: utf-8 -*-
"""Hikâye Kitabı birleştiricisi.

Kullanım:  python3 -I assemble_story.py <parts_dizini> <out_dizini> <çıktı.md>

- Girdi : <parts>/S*.md (düzyazı parçaları), <out>/data/*.json, <out>/gen/*.md, <out>/*.json
- İşlem : {{VAL:anahtar}} → veriden hesaplanan değer; {{GEN:ad}} → <out>/gen/ad.md ya da bu betikte üretilen parça.
          Tanımsız anahtar HATADIR (sessizce boş bırakılmaz).
- Çıktı : tek bir .md + <out>/book_stats.json

Hiçbir sayı elle yazılmaz; hepsi veri dosyalarından (JSON) hesaplanır.
"""
import collections
import glob
import json
import os
import re
import sys
import time
from urllib.parse import urlparse

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from sd_links import iter_links  # noqa: E402

PARTS, OUT, DEST = (sys.argv[1:4] + [None, None, None])[:3]
if not (PARTS and OUT and DEST):
    print(__doc__)
    sys.exit(2)
DATA = os.path.join(OUT, "data")
GEN = os.path.join(OUT, "gen")


# ----------------------------------------------------------------------------- yardımcılar
def jl(*p):
    with open(os.path.join(*p), encoding="utf-8") as f:
        return json.load(f)


def fnum(x, dec=0):
    """Türkçe sayı: ondalık virgül; 10.000 ve üstü tam sayılarda binlik noktası."""
    if dec == 0:
        n = int(round(x))
        s = "{:,}".format(n).replace(",", ".") if abs(n) >= 10000 else str(n)
        return s
    return ("%.*f" % (dec, x)).replace(".", ",")


def part_key(path):
    m = re.match(r"S(\d+)([a-z]?)_", os.path.basename(path))
    return (int(m.group(1)), m.group(2))


def esc(t):
    return str(t).replace("|", "\\|").replace("\n", " ")


def table(headers, rows):
    out = ["| " + " | ".join(headers) + " |", "|" + "|".join(["---"] * len(headers)) + "|"]
    for r in rows:
        out.append("| " + " | ".join(esc(c) for c in r) + " |")
    return "\n".join(out)


def vkey(s):
    return tuple(int(x) for x in s.split("."))


HEAD_RE = re.compile(r"^(#{2,4})\s+(\d+(?:\.\d+){0,3})\.?\s+(.*)$")

# ----------------------------------------------------------------------------- parçaları oku
files = sorted(glob.glob(os.path.join(PARTS, "S*.md")), key=part_key)
raw = {os.path.basename(f): open(f, encoding="utf-8").read() for f in files}


def sections_of_text(text):
    """Her satır için en yakın numaralı başlığın numarası (yoksa '')."""
    cur = ""
    res = []
    for ln in text.split("\n"):
        m = HEAD_RE.match(ln)
        if m:
            cur = m.group(2)
        res.append(cur)
    return res


# ----------------------------------------------------------------------------- VAL hesabı
def compute_vals():
    V = {}
    pc = jl(DATA, "perde_catalog.json")
    V["perde"] = len(pc)
    V["kisim"] = len(jl(DATA, "kisim_catalog.json"))
    V["flags"] = len(jl(DATA, "bayrak_sozlugu.json"))
    V["clues"] = len(jl(DATA, "ipuclari.json"))
    V["seeds"] = len(jl(DATA, "foreshadow_defteri.json"))
    V["side"] = len(jl(DATA, "yan_gorevler.json"))
    V["decisions"] = len(jl(DATA, "kader_kararlari.json"))
    V["reveals"] = len(jl(DATA, "ifsalar.json"))
    lt = jl(DATA, "mektuplar.json")
    V["letters_L"] = sum(1 for x in lt if x["id"].startswith("L"))
    V["letters_F"] = sum(1 for x in lt if x["id"].startswith("F"))
    V["myths"] = len(jl(DATA, "miths.json"))
    V["words_main"] = fnum(sum(p["wordsBudget"] for p in pc))
    ex = jl(OUT, "extra_stats.json")
    WPM = float(ex["wpm"])  # build_story.py ile aynı okuma hızı (sözcük/dk)
    rm = [p["wordsBudget"] / WPM for p in pc]
    V["read_avg"] = fnum(sum(rm) / len(rm), 1)
    V["read_max"] = fnum(max(rm), 1)
    tp = jl(DATA, "tempo_cizelgesi.json")
    sh = tp["totalSimHours"]
    V["sim_hours"] = fnum(sh, 1)
    V["sim_days"] = fnum(sh / 24.0, 1)
    pers = {x["id"]: x for x in tp["personas"]}
    V["days_p1"] = fnum(pers["p1"]["days"])
    V["days_p2"] = fnum(pers["p2"]["days"])
    V["days_p3"] = fnum(pers["p3"]["days"])
    sg = sum(g["hoursBestRate"] for g in tp["skillGates"])
    V["skill_gate_h"] = fnum(sg, 2)
    V["skill_gate_pct"] = fnum(100.0 * sg / sh, 1)
    active = pers["p1"]["days"] * 25.0 / 60.0
    readh = sum(rm) / 60.0
    V["active_hours"] = fnum(active, 1)
    V["read_hours"] = fnum(readh, 1)
    V["story_share"] = fnum(100.0 * readh / active)
    # diyalog dilimi
    dr = jl(OUT, "dilim_report.json")
    V["dlg_nodes"] = sum(s["nodes"] for s in dr["stats"])
    V["dlg_words"] = fnum(sum(s["words"] for s in dr["stats"]))
    V["dlg_read_min"] = fnum(sum(s["words"] for s in dr["stats"]) / WPM, 1)
    V["dlg_keys"] = dr["textKeys"]
    V["checks_dialogue"] = len(dr["checks"])
    D = jl(DATA, "dialogues_vs.json")
    T = jl(DATA, "tr_dialogue_vs.json")
    nt, ct, tones = [], [], collections.Counter()
    for d in D:
        for n in d["nodes"].values():
            nt.append(T[n["textKey"]])
            for c in n.get("choices", []):
                if c["textKey"] == "common.continue":
                    continue
                ct.append(T[c["textKey"]])
                if c.get("tone"):
                    tones[c["tone"]] += 1
    V["dlg_choices"] = len(ct)
    V["node_avg_chars"] = fnum(sum(map(len, nt)) / len(nt), 1)
    V["node_max_chars"] = max(map(len, nt))
    V["node_avg_words"] = fnum(sum(len(x.split()) for x in nt) / len(nt), 1)
    V["choice_avg_chars"] = fnum(sum(map(len, ct)) / len(ct), 1)
    V["choice_max_chars"] = max(map(len, ct))
    V["tone_total"] = sum(tones.values())
    V["tone_merhamet"] = tones["merhamet"]
    V["tone_kurnazlik"] = tones["kurnazlik"]
    V["tone_hikmet"] = tones["hikmet"]
    V["tone_yigitlik"] = tones["yigitlik"]
    # ana diyaloglar (P04–P63) ve yan görev diyalogları: build_dialogue.py … ana (kimliği `dlg_q_` ile başlayan = yan görev diyaloğu)
    ap = os.path.join(OUT, "ana_report.json")
    if not os.path.exists(ap):
        sys.exit("ana_report.json yok: önce build_char.py, sonra `build_dialogue.py <canon> <out> ana` çalıştırın (README, “Zinciri çalıştırmak”).")
    ar = jl(OUT, "ana_report.json")
    a_main = [s for s in ar["stats"] if not s["id"].startswith("dlg_q_")]
    a_side = [s for s in ar["stats"] if s["id"].startswith("dlg_q_")]
    v_side = [s for s in dr["stats"] if s["id"].startswith("dlg_q_")]
    a_words = sum(s["words"] for s in a_main)
    a_budget = sum(s["budget"] for s in a_main)
    V["ana_dlgs"] = len(a_main)
    V["ana_nodes"] = fnum(sum(s["nodes"] for s in a_main))
    V["ana_choices"] = fnum(sum(s["choices"] for s in a_main))
    V["ana_words"] = fnum(a_words)
    V["ana_budget"] = fnum(a_budget)
    V["ana_budget_pct"] = fnum(100.0 * a_words / a_budget, 1)
    V["ana_read_min_avg"] = fnum(sum(s["readMin"] for s in a_main) / len(a_main), 1)
    V["ana_keys"] = fnum(ar["textKeys"])
    V["checks_ana"] = len(ar["checks"])
    V["fail_ana"] = sum(1 for c in ar["checks"] if not c["ok"])
    V["warn_ana"] = len(ar["warnings"])
    for t_ in ("merhamet", "hikmet", "kurnazlik", "yigitlik"):
        V["ana_tone_" + t_] = fnum(ar["toneShare"][t_], 1)
    V["dlg_all_words"] = fnum(a_words + sum(s["words"] for s in dr["stats"]) + sum(s["words"] for s in a_side))
    # yan görev diyalogları: kart sayısı ve yazılanlar (kimlik kalıbı `dlg_<görev kimliği>_<npc>`)
    side_ids = [s["id"] for s in a_side + v_side]
    new_q = [q for q in jl(DATA, "yan_gorevler.json") if not q.get("legacy")]
    wr_q = [q for q in new_q if any(i.startswith("dlg_%s_" % q["id"]) for i in side_ids)]
    V["side_new"] = len(new_q)
    V["side_written"] = len(wr_q)
    V["side_unwritten"] = len(new_q) - len(wr_q)
    V["side_dlgs"] = len(side_ids)
    # metin anahtarları
    tr = jl(DATA, "tr_story.json")
    V["tr_keys_story"] = len(tr)
    V["tr_k_perde"] = sum(1 for k in tr if k.startswith("story.sp_"))
    V["tr_k_decision"] = sum(1 for k in tr if k.startswith("story.decision."))
    V["tr_k_kisim"] = sum(1 for k in tr if k.startswith("story.kisim."))
    V["tr_k_npc"] = sum(1 for k in tr if k.startswith("npc."))
    V["tr_k_item"] = sum(1 for k in tr if k.startswith("item."))
    V["tr_k_rec"] = sum(1 for k in tr if k.startswith("rec."))
    # kadro / eşya
    V["npc_new"] = len(jl(DATA, "npcs_additions.json"))
    V["npc_total"] = 15 + V["npc_new"]  # 15 kanon NPC [P] + yeni
    V["items_new"] = len(jl(DATA, "eklenen_esyalar.json"))
    V["recipes_new"] = len(jl(DATA, "eklenen_tarifler.json"))
    V["canon_akce_total"] = fnum(ex["canon_akce_total"])
    # denetim sayıları
    rj = jl(OUT, "report.json")
    V["checks_story"] = len(rj)
    V["fail_story"] = sum(1 for r in rj if r["status"] != "OK")
    V["fail_dialogue"] = sum(1 for c in dr["checks"] if not c["ok"])
    cr = jl(OUT, "char_report.json")
    V["fail_char"] = sum(1 for c in cr["checks"] if c["status"] != "OK")
    V["warn_char"] = len(cr["warnings"])
    lp = os.path.join(OUT, "lint_loc_report.txt")
    ll = [x for x in open(lp, encoding="utf-8").read().splitlines() if x.strip()] if os.path.exists(lp) else []
    V["lint_loc"] = (ll[-1].replace("Lint: ", "") if ll else "çalıştırılmadı [?]")
    cs = jl(OUT, "char_stats.json")
    V["kk_checks"] = cs["checks"]
    V["kk_cards"] = cs["cards"]
    V["kk_dyads"] = cs["dyads"]
    V["kk_channels"] = cs["channels"]
    V["kk_scenes"] = cs["scenes"]
    V["kk_modes"] = cs["modes"]
    V["kk_perde_with_scene"] = cs["perde_with_scene"]
    V["kk_npc_avg"] = fnum(cs["npc_per_perde_avg"], 2)
    V["kk_npc_max"] = cs["npc_per_perde_max"]
    V["kk_max_stage_gap"] = cs["max_stage_gap"]
    V["kk_max_all_gap"] = cs["max_all_gap"]
    V["kk_viol_stage"] = cs["viol_stage"]
    V["kk_rule_subjects"] = cs["rule_subjects"]
    V["kk_tanik_pct"] = cs["tanik_pct"]
    return {k: str(v) for k, v in V.items()}


# ----------------------------------------------------------------------------- kaynak katmanı (alan adına göre, kaba [Ö])
TIER_A = ("pub.dev", "github.com", "devdocs.xbox.com", "audiokinetic.com", "ich.unesco.org", "whc.unesco.org", "en.unesco.org",
          "unesco.org", "arts.gov", "metmuseum.org", "penn.museum", "sardisexpedition.org", "kayseri.bel.tr", "esnafkoop.ticaret.gov.tr",
          "gdconf.com", "gdcvault.com", "failbettergames.com", "brandonsanderson.com", "nkjemisin.com", "mckeestory.com",
          "johnyorkestory.com", "penguinrandomhouse.com", "macmillan.com", "simonandschuster.com", "dramatica.com", "storymind.com",
          "belleten.gov.tr", "istanbultarihi.ist")
TIER_B = ("wikipedia.org", "wikiwand.com", "britannica.com", "kureansiklopedi.com", "islamansiklopedisi.org.tr", "iranicaonline.org",
          "jewishencyclopedia.com", "worldhistory.org", "history.com", "ebsco.com", "dergipark.org.tr", "acikders.ankara.edu.tr",
          "acikerisim.fsm.edu.tr", "academicrepository.khas.edu.tr", "acikbilim.yok.gov.tr", "aaltodoc.aalto.fi", "publish.mersin.edu.tr",
          "sol.sbc.org.br", "archive.org", "archnet.org", "theconversation.com", "nybooks.com", "publishersweekly.com", "npr.org",
          "popmatters.com", "inverse.com", "kotaku.com", "gamespot.com", "pcgamer.com", "gamesradar.com", "gameinformer.com",
          "gamedeveloper.com", "siliconera.com", "rpgsite.net", "mcvuk.com", "superjumpmagazine.com", "hurriyet.com.tr", "ntv.com.tr",
          "haberturk.com", "blog.oup.com", "reactormag.com", "tor.com", "emshort.blog", "turkedebiyati.org", "scriptmag.com")


def tier_of(url):
    h = re.sub(r"^www\.", "", urlparse(url).netloc.lower())
    for d in TIER_A:
        if h == d or h.endswith("." + d):
            return "A"
    for d in TIER_B:
        if h == d or h.endswith("." + d):
            return "B"
    return "C"


def domain_of(url):
    return re.sub(r"^www\.", "", urlparse(url).netloc.lower())


# ----------------------------------------------------------------------------- üretilen parçalar
def link_status():
    p = os.path.join(DATA, "link_check.json")
    if not os.path.exists(p):
        return None
    lc = jl(p)
    return lc, {r["url"]: r for r in lc["sonuc"]}


def collect_links():
    """(url → {text, secs:set, first:(dosya,konum)}) — yalnız düzyazı parçalarından, S20 hariç."""
    res = collections.OrderedDict()
    for f in files:
        name = os.path.basename(f)
        if name.startswith("S20"):
            continue
        text = raw[name]
        secs = sections_of_text(text)
        starts = [0]
        for ln in text.split("\n"):
            starts.append(starts[-1] + len(ln) + 1)
        import bisect
        for txt, url, pos in iter_links(text):
            li = bisect.bisect_right(starts, pos) - 1
            e = res.setdefault(url, {"text": txt, "secs": set()})
            if secs[li]:
                e["secs"].add(secs[li])
    return res


def gen_kaynakca():
    L = collect_links()
    st = link_status()
    smap = st[1] if st else {}
    rows = []
    for i, (url, e) in enumerate(L.items(), 1):
        secs = sorted(e["secs"], key=vkey)
        sec_txt = ", ".join("§" + s for s in secs[:6]) + (" …(+%d)" % (len(secs) - 6) if len(secs) > 6 else "")
        r = smap.get(url)
        durum = (r["class"] if r else "—")
        title = e["text"].strip() or domain_of(url)
        rows.append((i, "[%s](%s)" % (title, url), domain_of(url), tier_of(url), sec_txt or "—", durum))
    return table(["#", "Bağlantı", "Alan adı", "Katman", "Bölümler", "Durum"], rows), L, smap


def gen_kaynak_ozet(L, smap):
    tiers = collections.Counter(tier_of(u) for u in L)
    total = len(L)
    names = {"A": "A — birincil / kurumsal", "B": "B — ansiklopedi, akademik, basın", "C": "C — blog, satıcı, topluluk wikisi, derleme"}
    rows = []
    for t in "ABC":
        urls = [u for u in L if tier_of(u) == t]
        cls = collections.Counter((smap.get(u) or {}).get("class", "—") for u in urls)
        top = collections.Counter(domain_of(u) for u in urls).most_common(4)
        rows.append((names[t], tiers[t], "%%%d" % round(100.0 * tiers[t] / total), cls.get("ok", 0), cls.get("engelli", 0), cls.get("olu", 0), cls.get("hata", 0),
                     ", ".join("%s (%d)" % (d, c) for d, c in top)))
    rows.append(("**Toplam**", "**%d**" % total, "%100", sum(1 for u in L if (smap.get(u) or {}).get("class") == "ok"),
                 sum(1 for u in L if (smap.get(u) or {}).get("class") == "engelli"), sum(1 for u in L if (smap.get(u) or {}).get("class") == "olu"),
                 sum(1 for u in L if (smap.get(u) or {}).get("class") == "hata"), ""))
    t = table(["Katman", "Adet", "Pay", "ok", "engelli", "ölü", "hata", "En çok geçen alan adları"], rows)
    return t


def link_check_text(L, smap):
    st = link_status()
    if not st:
        return "Bağlantı denetimi bu sürümde **çalıştırılmadı** [?]."
    lc, _ = st
    cnt = collections.Counter((smap.get(u) or {}).get("class", "—") for u in L)
    return ("`check_links.py` ile %s tarihinde bu kitaptaki **%d** benzersiz dış bağlantının her biri bir kez `curl` ile (yönlendirmeler izlenerek) denendi: "
            "**%d ok** (yanıt verdi), **%d engelli** (401/403/429 — çoğunlukla bot koruması; bağlantı büyük olasılıkla vardır ama doğrulanamadı), "
            "**%d ölü** (404/410), **%d hata** (zaman aşımı, 5xx, bağlantı sıfırlama, sertifika uyuşmazlığı — doğrulanamadı). "
            "**Bu denetim yalnız sunucunun yanıt verdiğini söyler; sayfanın kitaptaki iddiayı desteklediğini DOĞRULAMAZ.** "
            "Ağ, bu çalışma ortamının çıkış vekilinden geçti; “hata” ve “engelli” bağlantılar başka bir ağdan elle denenmelidir (durumları §20.5 tablosunda). "
            "İlk denemede parantezli iki Vikipedi adresi yanlış ayrıştırıldığı için sahte “ölü” çıkmıştı; ayrıştırıcı düzeltildi (`sd_links.py`) ve denetim yeniden çalıştırıldı."
            % (lc["tarih"], len(L), cnt.get("ok", 0), cnt.get("engelli", 0), cnt.get("olu", 0), cnt.get("hata", 0)))


def strip_links(s):
    out, last = [], 0
    for txt, url, pos in iter_links(s):
        end = pos + len("[%s](%s)" % (txt, url))
        out.append(s[last:pos])
        out.append(txt)
        last = end
    out.append(s[last:])
    return "".join(out)


def _clean(s):
    s = strip_links(s)
    parts_ = re.split(r"(`[^`]*`)", s)  # kod aralıklarındaki `*` korunur
    s = "".join(p_ if i % 2 else p_.replace("**", "").replace("*", "") for i, p_ in enumerate(parts_))
    return re.sub(r"\s+", " ", s).strip(" |·—-")


def _window(c, lim=320, after=70):
    j = c.index("[?]") + 3
    m = re.search(r"\s—\s", c[j:])  # işaretten sonra “— …” ile başlayan kaynak adı / ek açıklama kuyruğu atılır
    if m and m.start() < 60:
        c = c[: j + m.start()]
    if len(c) - j > after and len(c) > 120:
        c = c[: j + after].rstrip(" ·—-") + "…"
    if len(c) <= lim:
        return c
    a = max(0, j - lim // 2)
    return ("…" if a > 0 else "") + c[a:a + lim] + "…"


def gen_belirsizler():
    items = []
    for f in files:
        name = os.path.basename(f)
        if name.startswith(("S00", "S20", "S21")):  # etiket tanımı / sözlük bölümleri belirsizlik bildirmez
            continue
        text = raw[name]
        secs = sections_of_text(text)
        for i, ln in enumerate(text.split("\n")):
            if "[?]" not in ln:
                continue
            if ln.lstrip().startswith("|"):
                cells = [c for c in re.split(r"(?<!\\)\|", ln.strip().strip("|"))]
                hit = [k for k, c in enumerate(cells) if "[?]" in c]
                k = hit[0]
                body = _clean(cells[k])
                label = _clean(cells[0]) if k != 0 else ""
                c = (label + ": " + body) if label else body
            else:
                plain = _clean(ln)
                chunks = re.split(r"(?<=[.!?…])\s+", plain)
                hitc = [c_ for c_ in chunks if "[?]" in c_]
                c = hitc[0] if hitc else plain
            items.append((secs[i] or "?", _window(c)))
    items.sort(key=lambda x: vkey(x[0]) if x[0] != "?" else (999,))
    return "\n".join("- **§%s** — %s" % (s, c) for s, c in items), len(items)


FILE_DESC = {
    "perde_catalog.json": "63 Perde: bölge, düğüm, kişiler, kapı, ödül, karar/ipucu/tohum bağları, süre bütçesi",
    "kisim_catalog.json": "9 Kısım künyesi: mevsim, şenlik, soru/cevap, Perde arası boşluklar",
    "kader_kararlari.json": "D01–D15 kalıcı kararlar: seçenekler, bayraklar, etkiler, kanon karşılıkları",
    "canon_secenekler.json": "9 kanon seçeneğinin kitap karşılığı ve ödülü (N-8)",
    "ifsalar.json": "R1–R12 ifşalar ve ipucu zincirleri (Üç İpucu Kuralı)",
    "ipuclari.json": "60 ipucu: Perde, kip, bağlı ifşa",
    "foreshadow_defteri.json": "68 tohum: ekildiği ve meyve verdiği Perde",
    "bayrak_sozlugu.json": "146 bayrak: anlam, set eden, okuyan",
    "yan_gorevler.json": "42 yan görev: tip, veren, bölge, ana hat bağı, ödül",
    "iliski_yaylari.json": "6 yoldaş ilişki yayı (30/60/90 kalpte olaylar)",
    "sonlar.json": "A/B/C/C2/D sonları, güçlü/zayıf biçim koşulları",
    "muhakeme_taniklari.json": "Büyük Muhakeme tanıkları ve ağırlık katmanları",
    "mektuplar.json": "L1–L9 mektup ve F1/F2 sahte mektup künyeleri",
    "miths.json": "3 mit (masal) künyesi",
    "alti_kapi.json": "Altı Kapı: Parça, kilit, Kefil, Konsey yüzü, Perde",
    "tempo_cizelgesi.json": "Perde başı süre, persona günleri, beceri kapıları",
    "arketip_simulasyonu.json": "Oyuncu arketipi benzetimi: oy/ağırlık/son erişimi",
    "dlc_kancalari.json": "5 devam kancası (DLC)",
    "karakter_kitabi.json": "Karakter Kitabı: kartlar, düetler, kanallar, sahne kartları, kipler (yazım verisi; oyuna girmez)",
    "dialogues_vs.json": "Dikey dilim diyalogları (kitap biçimi)",
    "dialogues_vs_compat.json": "Dikey dilim diyalogları (kanon yükleyici uyumlu biçim)",
    "quests_vs.json": "Dikey dilim yan görev tanımı",
    "tr_dialogue_vs.json": "Dikey dilim Türkçe metinleri (anahtar → metin)",
    "dialogues_ana.json": "Ana hikâye diyalogları P04–P63 (taslak; kitap biçimi)",
    "dialogues_ana_compat.json": "Ana hikâye diyalogları (kanon yükleyici uyumlu biçim)",
    "tr_dialogue_ana.json": "Ana hikâye diyaloglarının Türkçe metinleri (anahtar → metin)",
    "tr_story.json": "Ana hat Türkçe metin anahtarları (Perde, karar, Kısım, NPC, eşya, tarif)",
    "npcs_additions.json": "15 yeni NPC (kanon NPC kaydı biçimi)",
    "eklenen_esyalar.json": "13 yeni eşya (kanon yükleyici biçimi)",
    "eklenen_tarifler.json": "4 yeni tarif (kanon yükleyici biçimi)",
    "migration_map.json": "16 kanon adım → Perde eşlemesi",
    "migration_states.json": "17 kanon ilerleme noktasının göç sonucu",
    "link_check.json": "Dış bağlantı denetimi sonucu (§20.3) — denetim verisi",
}
CANON_DESC = {
    "dart_item_ids.json": "Dart kodundaki eşya kimlikleri (anlık görüntü)",
    "enemies.json": "kanon düşmanlar",
    "initial_nodes.json": "başlangıçta açık düğümler",
    "items.json": "kanon eşyalar",
    "nodes.json": "kanon düğümler (han/şehir)",
    "npcs.json": "kanon NPC’ler (15)",
    "recipes.json": "kanon tarifler",
    "regions_world.json": "kanon bölgeler ve dünya",
    "story_options_extract.json": "3 kanon karar adımının seçenek anlık görüntüsü (Dart kodundan elle çıkarıldı)",
    "story_steps_extract.jsonl": "16 kanon hikâye adımı (Dart kodundan elle çıkarıldı)",
    "tr.json": "kanon Türkçe metin anahtarları",
}
SCRIPT_DESC = {
    "sd_lib.py": "ortak sabitler (özellikler, tür adları)",
    "sd_cast.py": "kadro, Altı Kapı, Kısım, yeni eşya/tarif verisi",
    "sd_perde_1.py": "Perde verisi P01–P21",
    "sd_perde_2.py": "Perde verisi P22–P42",
    "sd_perde_3.py": "Perde verisi P43–P63",
    "sd_side.py": "42 yan görev verisi",
    "sd_misc.py": "kararlar, ifşalar, mektuplar, sonlar, bayrak açıklamaları, DLC, benzetim verisi",
    "sd_dialogue.py": "diyalog yazım DSL’i ve dikey dilim diyalogları",
    "sd_dlg_lib.py": "ana diyaloglar için DSL kaplaması (grup `ana`, `AND`, `seq`)",
    "sd_dlg_k1.py": "ana diyaloglar K1 Zemheri (P04–P07)",
    "sd_dlg_k2.py": "ana diyaloglar K2 Hıdırellez (P08–P14)",
    "sd_dlg_k3.py": "ana diyaloglar K3 Yayla Göçü (P15–P21)",
    "sd_dlg_k4.py": "ana diyaloglar K4 Bağ Bozumu (P22–P28)",
    "sd_dlg_k5.py": "ana diyaloglar K5 Ocak Geceleri (P29–P35)",
    "sd_dlg_k6.py": "ana diyaloglar K6 Kapalıçarşı (P36–P42)",
    "sd_dlg_k7.py": "ana diyaloglar K7 Dönüş (P43–P49)",
    "sd_dlg_k8.py": "ana diyaloglar K8 Altı Kefil (P50–P56)",
    "sd_dlg_k9.py": "ana diyaloglar K9 Büyük Muhakeme (P57–P63)",
    "sd_char_a.py": "Karakter Kitabı kartları (katman A)",
    "sd_char_b.py": "Karakter Kitabı kartları (katman B, C, Hızır)",
    "sd_char_ops.py": "düetler, kanallar, sahne kartları, kipler",
    "sd_gen_extra.py": "Altı Kapı, kanon adım, bayrak grubu, Kısım künyesi vb. MD parçaları",
    "sd_links.py": "Markdown bağlantı çıkarıcı (parantez dengeli)",
    "build_story.py": "ana veri + V01–V35 denetimleri",
    "build_dialogue.py": "diyaloglar: dikey dilim + D01–D13 (varsayılan); `ana` kipinde ana hikâye diyalogları + ek denetimler (D14–D31)",
    "build_char.py": "Karakter Kitabı + C01–C20 denetimleri",
    "lint_loc.py": "yerelleştirme lint’i (LOC01–LOC06)",
    "check_links.py": "dış bağlantı denetimi (ağ ister)",
    "assemble_story.py": "kitabı parçalardan birleştirir (bu betik)",
    "verify_book.py": "birleşik kitabı denetler (B01–B15)",
    "mut_book.py": "verify_book.py’nin mutasyon sınaması (17 kasıtlı bozma)",
    "verify_ids.py": "metindeki kimlikleri veriyle eşler",
}


def gen_dosya_agaci():
    rows = []
    rows.append(("`IDLE_ANATOLIA_HIKAYE_KITABI.md`", "—", "bu kitap (kendi boyutu burada yazılmaz)"))
    rows.append(("`README.md`", "—", "paket özeti ve dizin yerleşimi"))
    pf = files
    rows.append(("`parts/S00 … S21` (%d dosya)" % len(pf), str(sum(os.path.getsize(f) for f in pf)), "kitabın düzyazı parçaları (\\{\\{VAL\\}\\}/\\{\\{GEN\\}\\} yer tutuculu) — düzenlemek için"))
    dd = os.path.join(OUT, "diyaloglar")
    if os.path.isdir(dd):
        dfs = sorted(f for f in os.listdir(dd) if f.endswith(".md"))
        rows.append(("`diyaloglar/K1 … K9` (%d dosya)" % len(dfs), str(sum(os.path.getsize(os.path.join(dd, f)) for f in dfs)),
                     "ana diyalogların okunabilir dökümü (betik üretir; elle düzenlenmez)"))
    for fn in sorted(os.listdir(DATA)):
        if fn.endswith(".json"):
            rows.append(("`data/%s`" % fn, str(os.path.getsize(os.path.join(DATA, fn))), FILE_DESC.get(fn, "—")))
    canon =os.path.join(os.path.dirname(os.path.abspath(OUT)), "data", "canon")
    if os.path.isdir(canon):
        for fn in sorted(os.listdir(canon)):
            rows.append(("`data/canon/%s`" % fn, str(os.path.getsize(os.path.join(canon, fn))), CANON_DESC.get(fn, "—") + " [P]"))
    for fn in sorted(os.listdir(HERE)):
        if fn.endswith(".py"):
            rows.append(("`calc/%s`" % fn, str(os.path.getsize(os.path.join(HERE, fn))), SCRIPT_DESC.get(fn, "—")))
    return table(["Dosya", "Boyut", "İçerik"], rows)


def gen_sema_ozet():
    rows = []
    for fn in sorted(os.listdir(DATA)):
        if not fn.endswith(".json"):
            continue
        d = jl(DATA, fn)
        if isinstance(d, list):
            keys = []
            for x in d[:5]:
                if isinstance(x, dict):
                    for k in x:
                        if k not in keys:
                            keys.append(k)
            kind, n = "liste", len(d)
        elif isinstance(d, dict):
            vals = list(d.values())
            if vals and all(isinstance(v, str) for v in vals):
                keys = ["<anahtar>: <metin>"]
                kind = "sözlük (metin)"
            else:
                keys = list(d.keys())
                kind = "nesne"
            n = len(d)
        else:
            keys, kind, n = [], type(d).__name__, 0
        txt = ", ".join("`%s`" % k if not k.startswith("<") else k for k in keys[:16])
        if len(keys) > 16:
            txt += ", … (+%d)" % (len(keys) - 16)
        rows.append(("`%s`" % fn, kind, n, txt or "—"))
    return table(["Dosya", "Tür", "Adet / alan", "Alanlar"], rows)


def gen_dilim_json():
    D = jl(DATA, "dialogues_vs.json")
    node = D[0]["nodes"]["n01"]
    obj = {"id": D[0]["id"], "startNode": D[0]["startNode"], "nodes": {"n01": node}}
    return "```json\n" + json.dumps(obj, ensure_ascii=False, indent=2) + "\n```"


def gen_toc(text_by_part, V=None):
    V = V or {}

    def fill(s):  # başlıktaki {{VAL:…}} değerle doldurulur (yoksa “…”)
        return re.sub(r"\{\{VAL:([^}]*)\}\}", lambda m: V.get(m.group(1), "…"), s)

    L = []
    for name in sorted(text_by_part, key=lambda n: part_key(n)):
        text = text_by_part[name]
        cur = None
        for ln in text.split("\n"):
            m = HEAD_RE.match(ln)
            if not m:
                continue
            lvl, num, title = len(m.group(1)), m.group(2), m.group(3).strip()
            if lvl == 2:
                cur = {"num": num, "title": title, "subs": []}
                L.append(cur)
            elif lvl == 3:
                if cur is None or not num.startswith(cur["num"] + "."):
                    # parça ## başlığı olmayan bir dosyada (S04b, S06b, S14b) başlıyorsa üst bölümü bul
                    for c in reversed(L):
                        if num.startswith(c["num"] + "."):
                            cur = c
                            break
                if cur is not None and num.startswith(cur["num"] + "."):
                    cur["subs"].append((num, title))
    lines = ["## İçindekiler", ""]
    for c in L:
        t = fill(c["title"])
        lines.append("- **[%s. %s](#s%s)**" % (c["num"], t, c["num"]))
        if c["subs"]:
            lines.append("  " + " · ".join("%s %s" % (n, fill(tt).replace("**", "")) for n, tt in c["subs"]))
    return "\n".join(lines)


# ----------------------------------------------------------------------------- birleştirme
def main():
    t0 = time.time()
    V = compute_vals()
    kaynakca, L, smap = gen_kaynakca()
    belirsiz, n_unv = gen_belirsizler()
    V["src_total"] = str(len(L))
    V["unv_count"] = str(n_unv)
    V["link_check"] = link_check_text(L, smap)
    G = {
        "kaynakca": kaynakca,
        "kaynak_ozet": gen_kaynak_ozet(L, smap),
        "belirsizler": belirsiz or "*(işaretli yer yok)*",
        "dilim_json_ornek": gen_dilim_json(),
        "icindekiler": gen_toc(raw, V),
        "dosya_agaci": gen_dosya_agaci(),
        "sema_ozet": gen_sema_ozet(),
    }
    miss_val, miss_gen = set(), set()

    def sub_val(m):
        k = m.group(1)
        if k not in V:
            miss_val.add(k)
            return m.group(0)
        return V[k]

    def sub_gen(m):
        k = m.group(1)
        if k in G:
            return G[k]
        p = os.path.join(GEN, k + ".md")
        if os.path.exists(p):
            return open(p, encoding="utf-8").read().strip()
        miss_gen.add(k)
        return m.group(0)

    parts = []
    for f in files:
        t = raw[os.path.basename(f)]
        t = re.sub(r"\{\{GEN:([\w]+)\}\}", sub_gen, t)
        t = re.sub(r"\{\{VAL:([\w]+)\}\}", sub_val, t)
        parts.append(t.strip("\n"))
    if miss_val or miss_gen:
        print("HATA: tanımsız VAL=%s GEN=%s" % (sorted(miss_val), sorted(miss_gen)))
        sys.exit(1)
    book = "\n\n".join(parts) + "\n"
    probe = book.replace("\\{\\{", "").replace("\\}\\}", "")  # \{\{ ... \}\} = bilerek yazılmış sabit yer tutucu örneği
    if "{{" in probe or "}}" in probe:
        i = probe.find("{{") if "{{" in probe else probe.find("}}")
        print("HATA: çözülmemiş yer tutucu kaldı:", probe[max(0, i - 60): i + 80].replace("\n", " "))
        sys.exit(1)
    book = book.replace("\\{\\{", "{{").replace("\\}\\}", "}}")
    with open(DEST, "w", encoding="utf-8") as f:
        f.write(book)
    stats = dict(tarih=time.strftime("%Y-%m-%d"), dosya=os.path.basename(DEST), satir=book.count("\n"), karakter=len(book),
                 sozcuk=len(book.split()), parca=len(files), kaynak=len(L), belirsiz=n_unv, val=V)
    stats["val"] = {k: (v if len(v) < 120 else v[:117] + "...") for k, v in V.items()}
    with open(os.path.join(OUT, "book_stats.json"), "w", encoding="utf-8") as f:
        json.dump(stats, f, ensure_ascii=False, indent=1)
    print("Birleştirildi: %s — %d satır, %d karakter, ≈%d sözcük, %d parça, %d dış kaynak, %d [?] yeri (%.1f sn)" % (
        DEST, stats["satir"], stats["karakter"], stats["sozcuk"], len(files), len(L), n_unv, time.time() - t0))
    for k in sorted(V):
        if k != "link_check":
            print("  VAL %-20s = %s" % (k, V[k]))


if __name__ == "__main__":
    main()
