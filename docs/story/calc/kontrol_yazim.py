#!/usr/bin/env python3
"""Yazım kapısı: oyuncuya görünen diyalog metni "alttan açılan kutucuk" kurallarına uyuyor mu?

Kullanım (hepsi `python3 -I` ile):
  kontrol_yazim.py                          # mevcut ana diyaloglar: taban ölçümü
  kontrol_yazim.py --dlg X.json --tr Y.json [--only dlg_id]
  kontrol_yazim.py --kart sahne.md          # sahne kartı (docs/story/YAZIM_AYARI.md §5)

Çıkış kodu: HATA varsa 1, yoksa 0.
SINIR: yalnız BİÇİMİ ve kelime desenlerini denetler. Cümlenin anlamlı olup olmadığını,
hikâyenin anlaşılır olup olmadığını denetleyemez: bunu insan (sahne başına bir okuma) yapar.
Eşikler aşağıdaki AYAR/YASAK/KISITLI tablosundadır; YAZIM_AYARI.md ile aynı olmak zorundadır.
"""
import argparse, collections, json, os, re, sys

AYAR = dict(KUTU=110, SECIM_UYARI=70, SECIM_HATA=90, CUMLE=2, CUMLE_KELIME=14, SAHNE=14, ANLATICI=60)
YASAK = ("ahit", "ahd", "rıza", "damga", "şerbet")        # oyuncu dilinde yok -> HATA
KISITLI = ("kefil", "mühür", "bedel", "konsey")             # kutuda >1 ya da sahnede >3 -> UYARI
JEST = re.compile(r"çömel|gezdir|omuz sil|iç çek|gülümse|başını|elini|gözlerini|yaklaşıyor|uzanıyor|"
                  r"dönüyor|titriyor|parlıyor|kokuyor|ışığ|gölge|sessizlik")
VECIZE = (re.compile(r"\w+(?:dır|dir|dur|dür|tır|tir)\s*[.!?]"), re.compile(r"olmaz ama .{3,45} olur"))
META = ("yer", "kim var", "amaç", "görev", "ödül", "not", "bayrak", "eşya")
ANL = ("narrator", "anlatıcı", "anlatici")


def tl(s):
    return s.replace("İ", "i").replace("I", "ı").lower()


def cumleler(t):
    return [c for c in re.split(r"(?<=[.!?…])\s+", t.strip()) if c]


def yukle_proje(dlg, tr, only):
    D = json.load(open(dlg, encoding="utf-8"))
    T = json.load(open(tr, encoding="utf-8"))
    out = []
    for d in D:
        if only and d["id"] != only:
            continue
        kut, sec = [], []
        for nid, n in d["nodes"].items():
            k = n.get("textKey", "")
            if k and k != "common.continue" and T.get(k):
                kut.append((nid, n.get("speaker", "?"), T[k]))
            for c in n.get("choices", []):
                ck = c.get("textKey", "")
                if ck and ck != "common.continue" and T.get(ck):
                    sec.append((nid, T[ck]))
        out.append((d["id"], kut, sec))
    return out


def yukle_kart(yol):
    out, ad, kut, sec = [], os.path.basename(yol), [], []
    for i, ham in enumerate(open(yol, encoding="utf-8"), 1):
        s = ham.strip()
        if not s:
            continue
        if s.startswith("# "):
            if kut or sec:
                out.append((ad, kut, sec))
            ad, kut, sec = s[2:].strip(), [], []
        elif s.startswith(("> ", "? ")):
            sec.append((f"satır{i}", s[2:].strip()))
        else:
            m = re.match(r"^([^:]{1,30}):\s*(.+)$", s)
            if m and tl(m.group(1).strip()) not in META:
                kut.append((f"satır{i}", m.group(1).strip(), m.group(2).strip()))
    if kut or sec:
        out.append((ad, kut, sec))
    return out


def denetle(sahneler):
    bulgu = []

    def metin(sid, nid, t, anl=False, secim=False):
        lt = tl(t)
        b = lambda kural, cid: bulgu.append((sid, nid, kural, cid, t))
        if secim:
            if len(t) > AYAR["SECIM_HATA"]:
                b("K1 seçenek >90 karakter", "HATA")
            elif len(t) > AYAR["SECIM_UYARI"]:
                b("K1 seçenek >70 karakter", "UYARI")
        elif len(t) > AYAR["KUTU"]:
            b("K1 kutu >110 karakter", "HATA")
        cs = cumleler(t)
        if not secim and len(cs) > AYAR["CUMLE"]:
            b("K2 kutuda >2 cümle", "HATA")
        if any(len(c.split()) > AYAR["CUMLE_KELIME"] for c in cs):
            b("K3 cümle >14 kelime", "UYARI")
        if ";" in t:
            b("K4 noktalı virgül (vecize ritmi)", "HATA")
        if anl:
            if len(t) > AYAR["ANLATICI"] or JEST.search(lt):
                b("K5 anlatıcı/sinematik kutu", "HATA")
            else:
                b("K5 anlatıcı kutusu (kısa)", "UYARI")
        if any(re.search(r"\b" + y, lt) for y in YASAK):
            b("K6 yasak kelime", "HATA")
        n_k = sum(len(re.findall(r"\b" + k, lt)) for k in KISITLI)
        if n_k > 1:
            b("K7 kutuda 2+ kısıtlı terim", "UYARI")
        if any(v.search(lt) for v in VECIZE):
            b("K8 vecize kalıbı", "UYARI")
        return n_k

    for sid, kut, sec in sahneler:
        terim = 0
        for nid, kim, t in kut:
            terim += metin(sid, nid, t, anl=tl(kim) in ANL)
        for nid, t in sec:
            terim += metin(sid, nid, t, secim=True)
        if terim > 3:
            bulgu.append((sid, "-", "K7 sahnede >3 kısıtlı terim", "UYARI", f"{terim} adet"))
        if len(kut) > AYAR["SAHNE"]:
            bulgu.append((sid, "-", "K9 sahne >14 kutu", "UYARI", f"{len(kut)} kutu"))
    return bulgu


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    kok = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data")
    ap.add_argument("--dlg", default=os.path.join(kok, "dialogues_ana.json"))
    ap.add_argument("--tr", default=os.path.join(kok, "tr_dialogue_ana.json"))
    ap.add_argument("--only")
    ap.add_argument("--kart")
    ap.add_argument("--ornek", type=int, default=3, help="kural başına gösterilecek örnek (kısa dosyada hepsi)")
    a = ap.parse_args()
    sahneler = yukle_kart(a.kart) if a.kart else yukle_proje(a.dlg, a.tr, a.only)
    bulgu = denetle(sahneler)
    n_kutu = sum(len(k) for _, k, _ in sahneler)
    n_sec = sum(len(s) for _, _, s in sahneler)
    bozuk = {(s, n, t) for s, n, _, c, t in bulgu if c == "HATA"}
    hata = sum(1 for b in bulgu if b[3] == "HATA")
    uyari = len(bulgu) - hata
    print(f"Denetlenen: {len(sahneler)} sahne · {n_kutu} kutu · {n_sec} seçenek")
    top = n_kutu + n_sec
    if top:
        print(f"HATA veren kutu/seçenek: {len(bozuk)} (%{100 * len(bozuk) / top:.0f}) → kurallara uyan: %{100 - 100 * len(bozuk) / top:.0f}")
    say = collections.Counter((b[2], b[3]) for b in bulgu)
    for (k, c), n in sorted(say.items()):
        print(f"  {c:5s} {k}: {n}")
    tam = len(bulgu) <= 40
    gor = collections.defaultdict(int)
    for s, n, k, c, t in bulgu:
        if tam or gor[k] < a.ornek:
            gor[k] += 1
            print(f"    [{c}] {k} · {s}/{n}: {t[:150]}")
    print("KARAR:", "KALDI" if hata else "GEÇTİ", f"({hata} hata, {uyari} uyarı)")
    sys.exit(1 if hata else 0)


if __name__ == "__main__":
    main()
