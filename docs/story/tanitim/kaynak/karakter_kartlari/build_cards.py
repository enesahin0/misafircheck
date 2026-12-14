#!/usr/bin/env python3
"""Karakter kartları: HTML (PDF için) ve Markdown üretir.

Kullanım:  python3 -I build_cards.py
Girdi : docs/story/data/*.json (karakter kitabı, Perde kataloğu, yazılı diyaloglar, altı kapı)
        cards_text.py (sade Türkçe kart metinleri), cards.css, ../tek_sayfa/template.html (mühür/kilim deseni)
Çıktı : ./cards.html (PDF için; git'e girmez), ../../Kervanin_Golgesi_Karakter_Kartlari.md
PDF   : node render_cards.js cards.html ../../Kervanin_Golgesi_Karakter_Kartlari.pdf   (README'ye bakın)
"""
import html
import importlib.util
import json
import math
import os
import re
import sys
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
KAYNAK = os.path.dirname(HERE)                                   # tanitim/kaynak
OUT = os.path.dirname(KAYNAK)                                    # tanitim/  (Markdown çıktısı buraya yazılır)
DATA = os.path.join(os.path.dirname(OUT), "data") + os.sep       # docs/story/data/
ONEPAGER = os.path.join(KAYNAK, "tek_sayfa")                     # mühür/kilim deseni şablondan alınır
os.makedirs(OUT, exist_ok=True)


def load_module(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


CT = load_module("cards_text", os.path.join(HERE, "cards_text.py"))
T, GRUP = CT.T, CT.GRUP


def J(name):
    with open(DATA + name, encoding="utf-8") as f:
        return json.load(f)


AR_R = ('<svg class="ar" viewBox="0 0 12 8" aria-hidden="true"><path d="M.7 4h9.4M7.3 1 10.5 4 7.3 7" fill="none" '
        'stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>')
AR_LR = ('<svg class="ar lr" viewBox="0 0 17 8" aria-hidden="true"><path d="M.7 4h15.6M3.6 1 .7 4l2.9 3M13.4 1l2.9 3-2.9 3" fill="none" '
         'stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>')


def esc(s):
    """HTML için kaçış; → ve ↔ yazı tipi alt kümesinde olmadığından satır içi çizim olur (MD kendi metnini kullanır)."""
    return html.escape(s, quote=False).replace("↔", AR_LR).replace("→", AR_R)


# ------------------------------------------------------------------ veri
kk = J("karakter_kitabi.json")["karakterler"]
pc = J("perde_catalog.json")
num_of = {p["id"]: p["no"] for p in pc}
kapilar = J("alti_kapi.json")
da, vs = J("dialogues_ana.json"), J("dialogues_vs.json")
trtxt = J("tr_dialogue_ana.json")
trtxt.update(J("tr_dialogue_vs.json"))

letters = defaultdict(set)      # mektup/not satırı olarak konuştuğu Perde'ler
mention = defaultdict(set)      # bir ad hangi Perde'lerde geçiyor
alltext = defaultdict(list)
for d in da + vs:
    n = num_of[d["perdeId"]]
    for nid, nd in d["nodes"].items():
        sp = nd.get("speaker")
        if sp and sp != "narrator" and nd.get("style") == "letter":
            letters[sp].add(n)
        tx = trtxt.get(nd.get("textKey", ""), "")
        if tx:
            alltext[n].append(tx)


def first_mention(word):
    hits = [n for n, lst in alltext.items() if any(word in t for t in lst)]
    return min(hits) if hits else None


# ------------------------------------------------------------------ denetimler (kart kümesi)
problems = []
if set(T) != set(kk):
    problems.append("T ile karakter_kitabi anahtarları farklı: %s" % sorted(set(T) ^ set(kk)))
paged = [k for _, _, _, ks in CT.SAYFALAR_L + CT.SAYFALAR_M for k in ks]
if sorted(paged) != sorted(kk):
    problems.append("sayfalarda eksik/çift kart: %s" % sorted(set(kk) ^ set(paged)) )
if len(paged) != len(set(paged)):
    problems.append("bir kart iki sayfada")

LIM = dict(kim=190, ister=100, yara=120, yanlis=70, dogru=110, gerek=100, huy=90, sir=130, ses=110, rol=58, ad=34)
for k, t in T.items():
    for f, m in LIM.items():
        v = t.get(f)
        if v and len(v) > m:
            problems.append("%s.%s %d > %d" % (k, f, len(v), m))
    for f, v in t.items():
        if isinstance(v, str) and ("'" in v or '"' in v):
            problems.append("%s.%s düz tırnak içeriyor" % (k, f))


# ------------------------------------------------------------------ yardımcılar
def fmt_ranges(nums):
    nums = sorted(nums)
    out, i = [], 0
    while i < len(nums):
        j = i
        while j + 1 < len(nums) and nums[j + 1] == nums[j] + 1:
            j += 1
        out.append("P%d" % nums[i] if i == j else "P%d–%d" % (nums[i], nums[j]))
        i = j + 1
    return ", ".join(out)


def strip_svg(on, trc, always=False):
    W, H = 630, 16
    parts = []
    for i in range(1, 64):
        x = (i - 1) * 10
        if i > 1 and (i - 1) % 7 == 0:
            parts.append('<line x1="%d" y1="0" x2="%d" y2="%d" class="sep"/>' % (x, x, H))
        if always or i in on:
            parts.append('<rect x="%.1f" y="1" width="7.2" height="11.4" rx="1.1" class="on"/>' % (x + 1.4))
        else:
            parts.append('<rect x="%.1f" y="12.2" width="7.2" height="2.2" class="off"/>' % (x + 1.4))
            if i in trc:
                parts.append('<circle cx="%.1f" cy="6.2" r="2.5" class="tr"/>' % (x + 5))
    return '<svg class="strip" viewBox="0 0 %d %d" preserveAspectRatio="none" aria-hidden="true">%s</svg>' % (W, H, "".join(parts))


def seal_svg(cls, uid):
    cx = cy = 50.0
    r = 35.0
    slot = 360.0 / 7.0
    gap = 6.0

    def pt(rad, deg):
        a = math.radians(deg)
        return cx + rad * math.cos(a), cy + rad * math.sin(a)

    arcs, nums = [], []
    roman = ["I", "II", "III", "IV", "V", "VI"]
    for k in range(1, 7):
        c = -90.0 + slot * k
        a0, a1 = c - slot / 2 + gap / 2, c + slot / 2 - gap / 2
        x0, y0 = pt(r, a0)
        x1, y1 = pt(r, a1)
        arcs.append('<path d="M%.2f %.2f A%s %s 0 0 1 %.2f %.2f" fill="none" stroke="#d8a23a" stroke-width="8" stroke-linecap="butt"/>' % (x0, y0, r, r, x1, y1))
        tx, ty = pt(r, c)
        nums.append('<text x="%.2f" y="%.2f" text-anchor="middle" dominant-baseline="central" font-family="Fraunces, Georgia, serif" font-weight="700" font-size="4.3" fill="#101530">%s</text>' % (tx, ty, roman[k - 1]))
    ticks = []
    for i in range(16):
        a = math.radians(i * 22.5 - 90)
        r0, r1 = (19.2, 21.2) if i % 4 else (17.6, 21.2)
        ticks.append('<line x1="%.2f" y1="%.2f" x2="%.2f" y2="%.2f" stroke="#d8a23a" stroke-width="%s" opacity=".85"/>' % (cx + r0 * math.cos(a), cy + r0 * math.sin(a), cx + r1 * math.cos(a), cy + r1 * math.sin(a), .55 if i % 4 == 0 else .3))
    return ('<svg class="%s" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
            '<defs><radialGradient id="glow%s" cx="50%%" cy="50%%" r="50%%"><stop offset="0" stop-color="#d8a23a" stop-opacity=".30"/><stop offset="1" stop-color="#d8a23a" stop-opacity="0"/></radialGradient></defs>'
            '<circle cx="50" cy="50" r="50" fill="url(#glow%s)"/>'
            '<circle cx="50" cy="50" r="46.6" fill="none" stroke="#d8a23a" stroke-width=".5" opacity=".85"/>'
            '<circle cx="50" cy="50" r="44.2" fill="none" stroke="#d8a23a" stroke-width=".8" stroke-dasharray=".5 1.5" opacity=".75"/>'
            '%s%s'
            '<circle cx="50" cy="50" r="28.6" fill="none" stroke="#d8a23a" stroke-width=".3" stroke-dasharray="1 1.4" opacity=".55"/>'
            '<circle cx="50" cy="15" r="5.6" fill="none" stroke="#efd493" stroke-width=".5" stroke-dasharray="1.1 1.1"/>'
            '<circle cx="50" cy="15" r="3.1" fill="#c8392e"/>'
            '<circle cx="50" cy="50" r="22" fill="#0b0f24" stroke="#d8a23a" stroke-width=".7"/>'
            '%s'
            '<polygon points="50,29.5 54.2,50 45.8,50" fill="#c8392e"/><polygon points="50,70.5 54.2,50 45.8,50" fill="#f6efdf"/>'
            '<circle cx="50" cy="50" r="2.3" fill="#d8a23a"/><circle cx="50" cy="50" r=".9" fill="#0b0f24"/></svg>'
            % (cls, uid, uid, "".join(arcs), "".join(nums), "".join(ticks)))


# ------------------------------------------------------------------ kart
def presence(key):
    c = kk[key]
    on = set(c["sahne_perdeleri"])
    trc = (set(c["varlik_perdeleri"]) | letters.get(key, set())) - on
    return on, trc


def rows_html(t, mini):
    r = []

    def row(label, text, cls="", q=False):
        r.append('<div class="r %s"><dt>%s</dt><dd%s>%s</dd></div>' % (cls, label, ' class="q"' if q else "", text))

    row("KİM", esc(t["kim"]))
    if t.get("ister"):
        row("İSTER", esc(t["ister"]))
    if not mini and t.get("yara"):
        row("YARASI", esc(t["yara"]))
    if t.get("yanlis"):
        row("İNANDIĞI YANLIŞ", "“%s”" % esc(t["yanlis"]), q=True)
    elif t.get("dogru"):
        row(t.get("dogru_etiket", "DOĞRU BİLDİĞİ"), esc(t["dogru"]))
    if not mini and t.get("gerek"):
        row("GEREKEN", esc(t["gerek"]))
    if not mini and t.get("huy"):
        row(t.get("huy_etiket", "HUYU"), esc(t["huy"]))
    if not mini and t.get("sir"):
        row("SIR<small>spoiler</small>", esc(t["sir"]), cls="sir")
    return '<dl class="rows">%s</dl>' % "".join(r)


def card_html(key, mini=False):
    t, c = T[key], kk[key]
    gcls = GRUP[t["grup"]][1]
    on, trc = presence(key)
    always = key == "player"
    num = '<i class="num">%s</i>' % t["kapi"] if t.get("kapi") else ""
    if key == "player":
        first = 'SAHNEDE<b>hep</b>'
    elif key == "trv_yesil_dervis":
        first = 'İLK İZ<b>P%d</b>' % c["ilk_sahne"]
    else:
        first = 'İLK SAHNE<b>P%d</b>' % c["ilk_sahne"]
    tags = '<span class="yol">%s</span>' % esc(t["yol"])
    if t.get("agiz"):
        tags += '<span class="agiz">ağzında: %s</span>' % esc(t["agiz"])
    say = ""
    if t.get("ses"):
        lab = t.get("ses_etiket", "SESİ")
        body = esc(t["ses"]) if t.get("ses_tirnak") is False else "“%s”" % esc(t["ses"])
        say = '<div class="say"><small>%s</small>%s</div>' % (lab, body)
    if always:
        lst = "her Perde’de"
    else:
        lst = fmt_ranges(on)
    strip = ('<div class="stripw">%s<div class="slab"><b>P1</b><span class="lst">%s</span><b>P63</b></div></div>'
             % (strip_svg(on, trc, always), esc(lst)))
    return ('<article class="card %s%s" id="c-%s"><div class="ch"><div class="mono">%s%s</div>'
            '<div class="ttl"><h3>%s</h3><div class="role">%s</div></div><div class="first">%s</div></div>'
            '<div class="tags">%s</div>%s%s%s</article>'
            % (gcls, " mini" if mini else "", key, esc(t["mono"]), num, esc(t["ad"]), esc(t["rol"]), first,
               tags, rows_html(t, mini), say, strip))


# ------------------------------------------------------------------ geniş kutular
KAPI_META = {
    "npc_hanci_hagop": ("Hagop", "Sultan Hanı hancısı"),
    "npc_ankara_ahi": ("Süleyman", "Ankara lonca reisi"),
    "npc_karadeniz_temel": ("Temel", "Samsun taka reisi"),
    "npc_belkis": ("Belkıs", "Toros mağara izcisi"),
    "npc_eleni": ("Eleni", "Ege kaptanı"),
    "npc_marmara_emine": ("Emine", "Kapalıçarşı dokumacısı"),
}
KAPI_YER = {"sivas": "Sivas", "ic_anadolu": "İç Anadolu", "karadeniz": "Karadeniz", "akdeniz": "Akdeniz", "ege": "Ege", "marmara": "İstanbul"}
KAPI_ZANAAT = {1: "Demircilik", 2: "Dokuma", 3: "Marangozluk", 4: "Aşçılık", 5: "Simya", 6: "Ahilik"}
KONSEY_YUZ = {"npc_mahmut": ("Mahmut", "ruhsat"), "npc_rifat": ("Rıfat", "ölçü"), "npc_hacibekir": ("Hacı Bekir", "borç"),
              "npc_rustem": ("Rüstem", "sigorta"), "npc_nusret": ("Nusret", "huzur"), "npc_zumrut": ("Zümrüt", "iyi niyet")}
ROMAN = ["I", "II", "III", "IV", "V", "VI"]


def kapi_tile():
    rows = ['<div class="kh"><span></span><span>PARÇA · KEFİLİN SÖZÜ</span><span>KEFİL</span><span>DÜZENİN YÜZÜ</span></div>']
    for k in kapilar:
        no = k["no"]
        who, desc = KAPI_META[k["kefil"]]
        cn, cw = KONSEY_YUZ[k["council"]]
        rows.append('<div class="kr"><div class="n">%s</div><div class="vow"><b>%s</b><i>“%s”</i></div>'
                    '<div class="who"><b>%s</b><span>%s · %s</span></div><div class="cn"><b>%s</b>%s</div></div>'
                    % (ROMAN[no - 1], esc(k["fname"]), esc(k["ahit"]), esc(who), esc(KAPI_YER[k["region"]]), esc(KAPI_ZANAAT[no]), esc(cn), esc(cw)))
    return ('<section class="tile" style="--tc:#d8a23a"><div class="th"><h3>Altı kapı, altı kefil</h3>'
            '<p>Her kapıyı bir kefil tutar; kapının karşısında düzenin bir yüzü durur.</p></div>'
            '<div class="map"><div>%s<div class="cap">Parça zorla alınmaz; kefil isteyerek vermelidir.<br>Yedinci yuva boştur: ahdin süresi.</div></div>'
            '<div class="kt">%s</div></div></section>' % (seal_svg("seal2", "k"), "".join(rows)))


def arms_tile():
    order = [("npc_mahmut", "ruhsat", "I"), ("npc_rifat", "ölçü", "II"), ("npc_hacibekir", "borç", "III"), ("npc_rustem", "sigorta", "IV"),
             ("npc_nusret", "huzur", "V"), ("npc_zumrut", "iyi niyet", "VI"), ("npc_karakas", "düzen", None)]
    chips = []
    short = {"npc_mahmut": "Mahmut", "npc_rifat": "Rıfat", "npc_hacibekir": "Hacı Bekir", "npc_rustem": "Rüstem",
             "npc_nusret": "Nusret", "npc_zumrut": "Zümrüt", "npc_karakas": "Karakaş"}
    for key, word, kapi in order:
        sub = ("Kapı %s · P%d" % (kapi, kk[key]["ilk_sahne"])) if kapi else ("kapısı yok · P%d" % kk[key]["ilk_sahne"])
        chips.append('<div class="arm"><b>%s</b><em>%s</em><span>%s</span></div>' % (esc(short[key]), esc(word), esc(sub)))
    return ('<section class="tile" style="--tc:#a5322c"><div class="th"><h3>Kızıl Mühür Konseyi: yedi kol, tek gövde</h3>'
            '<p>Oyuncu bunu P24’te anlar.</p></div><div class="arms"><div><div class="armtop">KIZIL MÜHÜR KONSEYİ<small>adı gizli kalır; P24’te Rüstem’den duyulur</small></div>'
            '<div class="armrow">%s</div></div>'
            '<div class="armnote"><b>Nasıl okunur?</b> Her kol düzeni tek bir sözcükle savunur: usul, ölçü, borç, sigorta, huzur, iyi niyet, düzen. '
            'Hiçbiri kötü adam değildir; hepsi “güvene garanti ver” der — ve kefilsizler bedelini öder.</div></div></section>' % "".join(chips))


MOON = '<svg class="mn" viewBox="0 0 20 20" aria-hidden="true"><path d="M13.5 2.2a8.2 8.2 0 1 0 4.3 14.9A7 7 0 0 1 13.5 2.2z" fill="currentColor"/></svg>'
SLEEP_KEY = {"Zehra": "Zehra", "Nare": "Nare", "Hümeyra": "Hümeyra", "Hasan": "Kocam Hasan", "Kostas": "Kostas", "Sedef": "Sedef", "İsmail": "İsmail"}


def sleep_tile():
    cells = []
    for ad, kim, yer in CT.UYUYANLAR:
        fm = first_mention(SLEEP_KEY[ad]) if ad in SLEEP_KEY else None
        extra = (" · ilk anılış P%d" % fm) if fm else ""
        cells.append('<div class="bed">%s<b>%s</b><span>%s</span><i>%s%s</i></div>' % (MOON, esc(ad), esc(kim), esc(yer), esc(extra)))
    return ('<section class="tile" style="--tc:#3a4a96"><div class="th"><h3>Konuşmayanlar: sekiz uyuyan</h3>'
            '<p>Hikâyeyi onlar taşır; her biri bir yatak numarası, bir ad, bir bedeldir.</p></div><div class="sleep">%s</div></section>' % "".join(cells))


def notes_tile():
    items = [
        "<b>Bu kartlar ne?</b> Hikâye kitabındaki Karakter Kitabı’nın (32 kart) sadeleştirilmiş hâlidir; ölçülü ve sadedir, kitaptaki tam kart daha ayrıntılıdır.",
        "<b>Kim yazdı?</b> Kart içerikleri kitabın önerisidir (K-3): kadro ayrıntıları kanonda olmayabilir. Ses ayrımı testi (kör okuma) yapılmadı.",
        "<b>Şeritler nereden?</b> Sahne listeleri Perde kataloğundan; yazılı 63 diyalogla karşılaştırıldı, 30 NPC için birebir aynı çıktı. Murad’ın P3 ve P26’daki not satırları kartın izleri arasında değildi; şeritte nokta olarak gösterildi.",
        "<b>Portre yok.</b> Daireler yer tutucudur; 15 yeni portre çizilmedi (kitap R-SANAT).",
        "<b>Spoiler.</b> Taralı SIR satırları hikâyeyi bozar; ilk oyundan önce atlayabilirsin. Hızır’ın dört izinden en az üçü, gizli sonun (D) şartlarından biridir.",
        "<b>Oyun henüz oynanmadı.</b> Kartlar yazılı metne dayanır; oyunda nasıl hissettirdiği test edilmedi.",
    ]
    return ('<section class="tile" style="--tc:#5d6070"><div class="th"><h3>Notlar ve dürüst sınırlar</h3></div><div class="notes">%s</div></section>'
            % "".join("<p>%s</p>" % i for i in items))


# ------------------------------------------------------------------ sayfalar
NP = 8


def page_wrap(n, head_title, head_sub, tag, body, extra=""):
    head = ('<div class="phead"><div><h2>%s</h2><p>%s</p></div><div class="tag">%s</div></div>' % (esc(head_title), esc(head_sub), tag)) if head_title else ""
    foot = ('<div class="pfoot"><div class="tx"><span>Kervanın Gölgesi · Karakter Kartları</span><span>sayfa %d / %d</span></div><div class="kb"></div></div>' % (n, NP))
    return '<section class="page" id="s%d">%s%s%s</section>' % (n, head, body, foot)


def page_tag(items_keys):
    gs = []
    for k in items_keys:
        g = GRUP[T[k]["grup"]][0]
        if g not in gs:
            gs.append(g)
    return ("KARTLAR · %d<i>%s</i>" % (len(items_keys), " · ".join(gs)))


NAME_GRP = {"Murad": "ag", "Hagop": "kefil", "Karakaş": "konsey", "Boz Ömer": "yol", "Aldo Conti": None, "Zehra": "ag", "Defne": "ag", "Selin": "yol",
            "Zümrüt": "konsey", "Nare": "konsey", "Hatice": "yol", "Sedef": "yol", "Kerem": "ag", "Hümeyra": "ag", "Zeynep": "ag", "Sen": "ag",
            "Kirkor": "yol", "Belkıs": "kefil", "Ali": "yol", "Mahmut": "konsey", "Rıfat": "konsey", "Bekir": "konsey", "Rüstem": "konsey", "Nusret": "konsey"}


def bond_html(title, dots, desc):
    ds = []
    for lab, sleeping in dots:
        g = NAME_GRP.get(lab)
        cls = "dot" + (" z" if sleeping else "") + (" " + GRUP[g][1] if g else "") + (" sen" if lab == "Sen" else "")
        ds.append('<span class="%s"><i>%s</i><em>%s</em></span>' % (cls, esc(lab[0]), esc(lab + (" (uyuyor)" if sleeping else ""))))
    return '<div class="bond"><h4>%s</h4><div class="dots">%s</div><p>%s</p></div>' % (esc(title), "".join(ds), esc(desc))


def cover():
    first_story = [("player", "Ustası ‘ölen’ zanaatkâr", 2), ("npc_murad", "‘Ölen’ usta", 2), ("npc_zumrut", "Ahdi kuran kâtip", 2),
                   ("npc_hanci_hagop", "İlk kapıdaki hancı", 2), ("npc_defne", "Sırrı saklayan şifacı", 3),
                   ("npc_matteo_conti", "Borcunu telafi eden haritacı", 3), ("npc_kerem", "Kardeşi uyuyan kâtip", 3)]
    st = []
    for k, d, pg in first_story:
        t = T[k]
        nm = {"player": "Sen", "npc_murad": "Murad", "npc_zumrut": "Zümrüt", "npc_hanci_hagop": "Hagop", "npc_defne": "Defne", "npc_matteo_conti": "Matteo", "npc_kerem": "Kerem"}[k]
        st.append('<div class="st %s"><div class="mono">%s</div><b>%s</b><span>%s</span><i>sayfa %d</i></div>' % (GRUP[t["grup"]][1], esc(t["mono"]), nm, esc(d), pg))
    bonds = "".join(bond_html(*b) for b in CT.BAGLAR)
    bonds += ('<div class="bond"><h4>Renkler</h4><div class="dots" style="flex-direction:column;align-items:flex-start;gap:1.2mm">%s</div>'
              '<p>Kart renkleri kişinin hangi tarafta durduğunu gösterir.</p></div>' % "".join(
                  '<span class="%s" style="font-size:7.8pt"><i class="sw" style="background:var(--gc)"></i>%s</span>' % (g[1], esc(g[0])) for g in GRUP.values()))
    demo_on = {3, 5, 6, 7, 12, 13, 14}
    demo_tr = {9, 10, 17}
    demo = '<span class="g-ag">%s</span>' % strip_svg(demo_on, demo_tr).replace('class="strip"', 'class="strip" style="width:15mm;height:5mm"')
    legend = ('<div class="legend">'
              '<div class="lg"><div class="ic g-ag">%s</div><div><b>Şerit = 63 Perde.</b> Dolu çubuk: kişi o Perde’de sahnede. Nokta: sahnede değil ama izi var (mektup, haber, söylenti).</div></div>'
              '<div class="lg"><div class="ic"><span style="display:block;width:13mm;height:6mm;border-left:.8mm solid #a5322c;background:repeating-linear-gradient(135deg,rgba(165,50,44,.12) 0 .55mm,transparent .55mm 1.7mm)"></span></div><div><b>Taralı satır = SIR.</b> Hikâyeyi bozar; ilk okumada atlayabilirsin.</div></div>'
              '<div class="lg"><div class="ic"><span style="display:block;width:8mm;height:8mm;border-radius:50%%;border:.35mm dashed #5d6070"></span></div><div><b>Daire = portre yer tutucusu.</b> Portreler henüz çizilmedi.</div></div>'
              '<div class="lg"><div class="ic"><b style="font-family:Fraunces,Georgia,serif;font-size:11pt;color:#98690f">P24</b></div><div><b>P = Perde</b> (bölüm). Oyun 9 Kısım × 7 Perde = 63 Perde’dir. Kartlar, oyunda ilk karşılaştığın sıraya göre dizili (Hızır hariç).</div></div>'
              '</div>' % demo)
    body = ('<div class="hero"><div class="pat"></div><div class="fade"></div>%s'
            '<div class="hero-in"><div class="eyebrow">KERVANIN GÖLGESİ · ANADOLU FANTASTİĞİ · ANA HİKÂYE</div>'
            '<h1>Karakter Kartları</h1><div class="sub">Kim kim? 32 kişi, tek bakışta.</div>'
            '<p class="lede">Hepsini ezberlemene gerek yok. <b>Önce şu yedi kişiyi tanı</b>: hikâye onların arasında düğümlenir. Gerisi yolda karşına çıkar.</p>'
            '<div class="chips"><span>32 kart</span><span>5 grup</span><span>63 Perde</span><span>portreler yer tutucu</span></div></div></div>'
            '<div class="kilim"></div>'
            '<div class="start"><div class="sec">ÖNCE BU YEDİSİ</div><div class="start-row">%s</div></div>'
            '<div class="start" style="margin-top:5.2mm"><div class="sec">KİM KİME BAĞLI?<small>kitap §6.6</small></div></div>'
            '<div class="bonds" style="margin-top:0">%s</div>'
            '<div class="start" style="margin-top:4.6mm"><div class="sec">KARTI NASIL OKURSUN?</div></div>%s'
            % (seal_svg("seal", "h"), "".join(st), bonds, legend))
    return page_wrap(1, None, None, None, body)


def build_html():
    pages = [cover()]
    n = 2
    for pid, title, sub, keys in CT.SAYFALAR_L:
        cards = "".join(card_html(k) for k in keys)
        if pid == "p5":
            cards += kapi_tile()
        pages.append(page_wrap(n, title, sub, page_tag(keys), '<div class="pgrid L">%s</div>' % cards))
        n += 1
    for pid, title, sub, keys in CT.SAYFALAR_M:
        cards = "".join(card_html(k, mini=True) for k in keys)
        if pid == "p6":
            cards = arms_tile() + cards
        if pid == "p8":
            cards += sleep_tile() + notes_tile()
        pages.append(page_wrap(n, title, sub, page_tag(keys), '<div class="pgrid M%s">%s</div>' % (" m8" if pid == "p8" else "", cards)))
        n += 1
    assert n - 1 == NP, "sayfa sayısı %d" % (n - 1)
    return "\n".join(pages)


def fonts_css():
    spec = importlib.util.spec_from_file_location("fontlar", os.path.join(KAYNAK, "fontlar.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.fonts_css(os.path.join(HERE, "fonts"))


def main():
    one = open(os.path.join(ONEPAGER, "template.html"), encoding="utf-8").read()
    pat = re.search(r"\.hero \.pat\{[^}]*\}", one).group(0)
    kil = re.search(r"\.kilim\{[^}]*\}", one).group(0)
    kb = re.search(r"\.foot \.kb\{[^}]*\}", one).group(0)
    kb_bg = re.search(r'background-image:url\("[^"]+"\)', kb).group(0)
    css = open(os.path.join(HERE, "cards.css"), encoding="utf-8").read()
    css = css.replace("{{FONTS}}", fonts_css()).replace("{{HERO_PAT}}", pat).replace("{{KILIM}}", kil)
    css += "\n.pfoot .kb{ %s; background-size:4.8mm 2mm; background-repeat:repeat-x }\n" % kb_bg
    body = build_html()
    doc = '<!DOCTYPE html>\n<html lang="tr">\n<head>\n<meta charset="utf-8">\n<title>Kervanın Gölgesi — Karakter Kartları</title>\n<style>\n%s\n</style>\n</head>\n<body>\n%s\n</body>\n</html>\n' % (css, body)
    with open(os.path.join(HERE, "cards.html"), "w", encoding="utf-8") as f:
        f.write(doc)
    print("HTML yazıldı:", len(doc), "bayt")
    write_md()
    if problems:
        print("UYARILAR (%d):" % len(problems))
        for p in problems:
            print("  -", p)
    else:
        print("kart kümesi denetimi: sorun yok")


# ------------------------------------------------------------------ Markdown
MDL = {"DOĞRU BİLDİĞİ": "Doğru bildiği", "GÖREVİ": "Görevi", "KUSURU": "Kusuru", "HUYU": "Huyu", "TAKTİĞİN": "Taktiğin", "SESİ": "Sesi"}


def write_md():
    L = []
    A = L.append
    A("# Kervanın Gölgesi — Karakter Kartları")
    A("")
    A("> **Kim kim? 32 kişi, tek bakışta.** Hepsini ezberlemene gerek yok: önce aşağıdaki yedi kişiyi tanı; hikâye onların arasında düğümlenir. Gerisi yolda karşına çıkar.")
    A("")
    A("**Nasıl okunur?** `P` = Perde (bölüm); oyun 9 Kısım × 7 Perde = 63 Perde’dir. **Sır** satırları hikâyeyi bozar (spoiler). Kartlar her bölümde oyunda ilk karşılaştığın sıraya göre dizilidir (Hızır hariç). Portreler henüz çizilmedi.")
    A("")
    A("## Önce bu yedisi")
    A("")
    A("| Kim | Ne |")
    A("|---|---|")
    for nm, d, k in [("Sen", "Ustası ‘ölen’ zanaatkâr", "player"), ("Murad", "‘Ölen’ usta", "npc_murad"), ("Zümrüt", "Ahdi kuran kâtip", "npc_zumrut"),
                     ("Hagop", "İlk kapıdaki hancı", "npc_hanci_hagop"), ("Defne", "Sırrı saklayan şifacı", "npc_defne"),
                     ("Matteo", "Borcunu telafi eden haritacı", "npc_matteo_conti"), ("Kerem", "Kardeşi uyuyan kâtip", "npc_kerem")]:
        A("| **%s** | %s |" % (nm, d))
    A("")
    A("## Kim kime bağlı?")
    A("")
    A("| Bağ | Kimler | Hikâyede |")
    A("|---|---|---|")
    for title, dots, desc in CT.BAGLAR:
        A("| **%s** | %s | %s |" % (title, " · ".join(l + (" (uyuyor)" if s else "") for l, s in dots), desc))
    A("")
    for pid, title, sub, keys in CT.SAYFALAR_L + CT.SAYFALAR_M:
        A("## %s" % title)
        A("")
        A("*%s*" % sub)
        A("")
        if pid == "p6":
            A("**Kızıl Mühür Konseyi: yedi kol, tek gövde.** Her kol düzeni tek bir sözcükle savunur: Mahmut — ruhsat, Rıfat — ölçü, Hacı Bekir — borç, Rüstem — sigorta, Nusret — huzur, Zümrüt — iyi niyet, Karakaş — düzen. Konsey’in adı gizli kalır; oyuncu P24’te Rüstem’den duyar.")
            A("")
        for k in keys:
            t, c = T[k], kk[k]
            on, trc = presence(k)
            A("### %s" % t["ad"])
            A("")
            A("*%s · %s · Yolu: %s*" % (t["rol"], GRUP[t["grup"]][0], t["yol"]))
            A("")
            A("- **Kim:** %s" % t["kim"])
            if t.get("ister"):
                A("- **İster:** %s" % t["ister"])
            if t.get("yara"):
                A("- **Yarası:** %s" % t["yara"])
            if t.get("yanlis"):
                A("- **İnandığı yanlış:** “%s”" % t["yanlis"])
            elif t.get("dogru"):
                A("- **%s:** %s" % (MDL[t.get("dogru_etiket", "DOĞRU BİLDİĞİ")], t["dogru"]))
            if t.get("gerek"):
                A("- **Gereken:** %s" % t["gerek"])
            if t.get("huy"):
                A("- **%s:** %s" % (MDL[t.get("huy_etiket", "HUYU")], t["huy"]))
            if t.get("sir"):
                A("- **Sır (spoiler):** %s" % t["sir"])
            if t.get("ses"):
                q = t["ses"] if t.get("ses_tirnak") is False else "“%s”" % t["ses"]
                A("- **%s:** %s" % (MDL[t.get("ses_etiket", "SESİ")], q))
            if t.get("agiz"):
                A("- **Ağzında:** %s" % t["agiz"])
            if k == "player":
                A("- **Sahnede:** her Perde’de")
            else:
                A("- **Sahnede:** %s" % fmt_ranges(on))
                if trc:
                    A("- **İzi var (mektup, haber, söylenti):** %s" % fmt_ranges(trc))
            A("")
        if pid == "p5":
            A("### Altı kapı, altı kefil")
            A("")
            A("| Kapı | Parça · kefilin sözü | Kefil | Bölge · zanaat | Düzenin yüzü |")
            A("|---|---|---|---|---|")
            for kp in kapilar:
                who, desc = KAPI_META[kp["kefil"]]
                cn, cw = KONSEY_YUZ[kp["council"]]
                A("| %s | **%s** — “%s” | %s (%s) | %s · %s | %s (%s) |" % (ROMAN[kp["no"] - 1], kp["fname"], kp["ahit"], who, desc, KAPI_YER[kp["region"]], KAPI_ZANAAT[kp["no"]], cn, cw))
            A("")
            A("Parça zorla alınmaz; kefil isteyerek vermelidir. Yedinci yuva boştur: ahdin süresi.")
            A("")
        if pid == "p8":
            A("## Konuşmayanlar: sekiz uyuyan")
            A("")
            A("Hikâyeyi onlar taşır; her biri bir yatak numarası, bir ad, bir bedeldir.")
            A("")
            A("| Uyuyan | Kim için | Nerede | Yazılı diyalogda ilk anılış |")
            A("|---|---|---|---|")
            for ad, kim, yer in CT.UYUYANLAR:
                fm = first_mention(SLEEP_KEY[ad]) if ad in SLEEP_KEY else None
                A("| **%s** | %s | %s | %s |" % (ad, kim, yer, ("P%d" % fm) if fm else "—"))
            A("")
    A("## Notlar ve dürüst sınırlar")
    A("")
    A("- Bu kartlar, hikâye kitabındaki Karakter Kitabı’nın (32 kart) sadeleştirilmiş hâlidir; tam kart daha ayrıntılıdır.")
    A("- Kart içerikleri kitabın önerisidir (K-3): kadro ayrıntıları kanonda olmayabilir. Ses ayrımı testi (kör okuma) yapılmadı.")
    A("- Sahne listeleri Perde kataloğundan alındı ve yazılı 63 diyalogla karşılaştırıldı: 30 NPC için birebir aynı çıktı. Murad’ın P3 ve P26’daki not satırları kartın izleri arasında yoktu; burada ‘izi var’ olarak eklendi.")
    A("- Portre yoktur; 15 yeni portre çizilmedi (kitap R-SANAT). Oyun henüz derlenip oynanmadı; kartlar yazılı metne dayanır.")
    A("")
    with open(os.path.join(OUT, "Kervanin_Golgesi_Karakter_Kartlari.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(L))
    print("MD yazıldı:", len("\n".join(L)), "karakter")


if __name__ == "__main__":
    main()
