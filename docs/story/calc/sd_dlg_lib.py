# -*- coding: utf-8 -*-
"""Ana hikâye diyalogları için ortak yazım yardımcıları (sd_dlg_k1.py … sd_dlg_k9.py ve yan görevler sd_dlg_q*.py bunu içe aktarır).
DSL, dikey dilimdekiyle aynıdır (sd_dialogue.py); burada yalnız ‘ana’ grubuna kayıt ve doğrusal parça kısayolu vardır.
Yan görev dosyaları ek olarak görev tanımı kurucularını kullanır: quest / stage / branch / r_talk / r_all / r_wait."""
import sd_dialogue as _G
from sd_dialogue import (N, C, rel, flag, clue, advq, trait, give, take, gold, unlock, startq, pendq, cue, done, toast,  # noqa: F401
                         c_origin, c_item, c_flag, c_noflag, c_gold, c_skill, c_trait, c_rel, c_clue, bekle,
                         quest, stage, branch, r_talk, r_all, r_wait)

NAR = "narrator"


def AND(*cs):
    """Birden çok koşulu tek koşul sözlüğünde birleştirir (hepsi sağlanmalı); aynı anahtar iki kez kullanılamaz."""
    out = {}
    for c in cs:
        for k, v in c.items():
            assert k not in out, ("AND: aynı koşul anahtarı", k)
            out[k] = v
    return out


def new(did, short, npc, perde, title, node, start, note="", quest=None, mode=None):
    return _G.new(did, short, npc, perde, title, node, start, note, grp="ana", quest=quest, mode=mode)


def seq(d, pre, lines, then=None, ch=None, route=None):
    """Doğrusal parça: pre1, pre2, … düğümlerini zincirler ve ilk düğümün kimliğini döndürür.
    lines: (konuşan, metin) ya da (konuşan, metin, {eff:[…], scene:(no, ad), style:'letter'}).
    Son düğüm then / ch / route alır."""
    ids = ["%s%d" % (pre, i + 1) for i in range(len(lines))]
    for i, ln in enumerate(lines):
        spk, text = ln[0], ln[1]
        kw = ln[2] if len(ln) > 2 else {}
        last = i == len(lines) - 1
        nxt = then if last else ids[i + 1]
        if last and (ch or route):
            nxt = None
        N(d, ids[i], spk, text, then=nxt, ch=(ch if last else None), route=(route if last else None),
          eff=kw.get("eff"), style=kw.get("style"), scene=kw.get("scene"))
    return ids[0]
