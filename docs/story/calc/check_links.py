# -*- coding: utf-8 -*-
"""Kitaptaki dış bağlantıların erişilebilirlik denetimi (ağ gerektirir).

Kullanım:  python3 -I check_links.py <md_veya_parca_dizini> <cikti.json>

- Girdi: tek bir .md dosyası ya da S*.md parçalarının bulunduğu dizin.
- Her benzersiz `[metin](http…)` bağlantısı `curl` ile (yönlendirmeleri izleyerek) denenir; adresteki
  parantezler DENGELİ ayrıştırılır (`…_(novel)` gibi Vikipedi adresleri kesilmez: sd_links.py).
- Çıktı: her bağlantı için {url, code, final, ms, class}. Sınıflar:
    ok       2xx (yönlendirmeden sonra)
    engelli  401/403/429/999 (çoğunlukla bot engeli: bağlantı büyük olasılıkla vardır, doğrulanamadı)
    olu      404/410 (kaynak yok görünüyor)
    hata     diğer kodlar, zaman aşımı, ağ hatası (000)
- Bu betik içerik DOĞRULAMAZ; yalnızca sunucunun yanıt verdiğini söyler.
"""
import concurrent.futures as cf
import glob
import json
import os
import re
import subprocess
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from sd_links import urls_of  # noqa: E402

UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"


def collect(path):
    files = [path] if os.path.isfile(path) else sorted(glob.glob(os.path.join(path, "S*.md")))
    urls = []
    seen = set()
    for f in files:
        with open(f, encoding="utf-8") as fh:
            for u in urls_of(fh.read()):
                if u not in seen:
                    seen.add(u)
                    urls.append(u)
    return urls


def probe(url, max_time=20):
    t0 = time.time()
    try:
        p = subprocess.run(
            ["curl", "-s", "-o", "/dev/null", "-L", "--max-time", str(max_time), "--connect-timeout", "10",
             "-A", UA, "-w", "%{http_code}|%{url_effective}", url],
            capture_output=True, text=True, timeout=max_time + 20)
        out = (p.stdout or "").strip()
        code_s, _, final = out.partition("|")
        code = int(code_s) if code_s.isdigit() else 0
    except Exception:
        code, final = 0, ""
    ms = int((time.time() - t0) * 1000)
    if 200 <= code < 300:
        cls = "ok"
    elif code in (401, 403, 429, 999):
        cls = "engelli"
    elif code in (404, 410):
        cls = "olu"
    else:
        cls = "hata"
    return {"url": url, "code": code, "final": final, "ms": ms, "class": cls}


def main():
    if len(sys.argv) != 3:
        print(__doc__)
        sys.exit(2)
    urls = collect(sys.argv[1])
    print("denenecek bağlantı:", len(urls))
    res = []
    with cf.ThreadPoolExecutor(max_workers=8) as ex:
        for r in ex.map(probe, urls):
            res.append(r)
    # ikinci tur: ağ hatası/zaman aşımı olanları bir kez daha dene
    retry = [i for i, r in enumerate(res) if r["class"] == "hata"]
    if retry:
        with cf.ThreadPoolExecutor(max_workers=4) as ex:
            for i, r in zip(retry, ex.map(lambda u: probe(u, 45), [res[i]["url"] for i in retry])):
                res[i] = r
    cnt = {}
    for r in res:
        cnt[r["class"]] = cnt.get(r["class"], 0) + 1
    out = {"tarih": time.strftime("%Y-%m-%d"), "toplam": len(res), "sayim": cnt, "sonuc": res}
    with open(sys.argv[2], "w", encoding="utf-8") as fh:
        json.dump(out, fh, ensure_ascii=False, indent=1)
    print("sayım:", cnt)


if __name__ == "__main__":
    main()
