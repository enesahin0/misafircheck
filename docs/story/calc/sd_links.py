# -*- coding: utf-8 -*-
"""Markdown bağlantı çıkarıcı (ortak modül) — `[metin](adres)` kalıplarını bulur.

Neden ayrı modül? `https://en.wikipedia.org/wiki/The_Fifth_Season_(novel)` gibi adresler
KAPANIŞ PARANTEZİ İÇERİR; `[^)]+` ile yapılan basit bir regex bu adresi `…(novel` diye keser
ve sahte bir "404" üretir. Bu modül parantezleri dengeli sayar (CommonMark ile aynı kural).
Hem `check_links.py` hem `assemble_story.py` hem `verify_book.py` bunu kullanır.
"""
import re

_OPEN = re.compile(r"\[([^\]\n]*)\]\((?=https?://)")


def iter_links(text):
    """(metin, adres, başlangıç_konumu) üretir; yalnız http/https bağlantıları."""
    for m in _OPEN.finditer(text):
        i = m.end()
        depth = 1
        j = i
        n = len(text)
        while j < n:
            ch = text[j]
            if ch in " \t\r\n":
                break
            if ch == "(":
                depth += 1
            elif ch == ")":
                depth -= 1
                if depth == 0:
                    break
            j += 1
        if j < n and text[j] == ")" and depth == 0:
            yield m.group(1), text[i:j], m.start()


def links_of(text):
    return [(t, u) for t, u, _ in iter_links(text)]


def urls_of(text):
    return [u for _, u, _ in iter_links(text)]


if __name__ == "__main__":  # küçük kendi sınaması
    s = "a [Vikipedi](https://en.wikipedia.org/wiki/The_Fifth_Season_(novel)) b [x](https://a.b/c) c [y](https://a.b/d_(e)_(f))."
    got = urls_of(s)
    assert got == ["https://en.wikipedia.org/wiki/The_Fifth_Season_(novel)", "https://a.b/c",
                   "https://a.b/d_(e)_(f)"], got
    print("sd_links: kendi sınaması geçti")
