# -*- coding: utf-8 -*-
"""Tanıtım PDF'leri için yazı tipi: Fraunces + Source Sans 3 (ikisi de SIL Open Font License 1.1).

@fontsource paketlerini şu sırayla arar: FONTSOURCE ortam değişkeni, sonra <kaynak>/node_modules/@fontsource
(`npm install` bu klasörde çalıştırılırsa oraya iner). Bulunan woff2 dosyalarını derleme klasörüne kopyalar ve
@font-face CSS'ini döndürür. latin + latin-ext alt kümeleri kullanılır (ğ ş İ ı gibi Türkçe harfler için ikisi de gerekir)."""
import os
import shutil
import sys

HERE = os.path.dirname(os.path.abspath(__file__))

LATIN = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD"
LATIN_EXT = "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF"

# (paket, aile, ağırlık, stil)
FACES = [
    ("fraunces", "Fraunces", 400, "italic"),
    ("fraunces", "Fraunces", 600, "normal"),
    ("fraunces", "Fraunces", 700, "normal"),
    ("source-sans-3", "Source Sans 3", 400, "normal"),
    ("source-sans-3", "Source Sans 3", 400, "italic"),
    ("source-sans-3", "Source Sans 3", 600, "normal"),
    ("source-sans-3", "Source Sans 3", 700, "normal"),
]


def fontsource_dir():
    d = os.environ.get("FONTSOURCE") or os.path.join(HERE, "node_modules", "@fontsource")
    if not os.path.isdir(d):
        sys.exit("@fontsource bulunamadı: %s\n  Çözüm: %s klasöründe `npm install` çalıştırın ya da FONTSOURCE ortam değişkenini verin." % (d, HERE))
    return d


def fonts_css(dst_dir):
    """woff2 dosyalarını dst_dir/'a kopyalar; css içinde göreli `fonts/…` yolu kullanılır (dst_dir = <derleme klasörü>/fonts)."""
    src_root = fontsource_dir()
    os.makedirs(dst_dir, exist_ok=True)
    css = []
    for pkg, fam, wt, st in FACES:
        for sub, rng in (("latin", LATIN), ("latin-ext", LATIN_EXT)):
            fn = "%s-%s-%d-%s.woff2" % (pkg, sub, wt, st)
            src = os.path.join(src_root, pkg, "files", fn)
            if not os.path.isfile(src):
                sys.exit("yazı tipi dosyası yok: %s" % src)
            shutil.copyfile(src, os.path.join(dst_dir, fn))
            css.append("@font-face{font-family:'%s';font-style:%s;font-weight:%d;font-display:block;src:url('fonts/%s') format('woff2');unicode-range:%s}" % (fam, st, wt, fn, rng))
    return "\n".join(css)
