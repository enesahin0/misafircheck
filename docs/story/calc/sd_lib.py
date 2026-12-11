# -*- coding: utf-8 -*-
"""Yardımcı kurucular. Saf veri; dış bağımlılık yok."""

TRAITS = ["yigitlik", "hikmet", "merhamet", "kurnazlik"]
TRAIT_TR = {"yigitlik": "Yiğitlik", "hikmet": "Hikmet", "merhamet": "Merhamet", "kurnazlik": "Kurnazlık"}

KIND_TR = {
    "sahne": "Sahne", "zanaat": "Zanaat sınavı", "yolculuk": "Yolculuk", "karar": "Kalıcı karar",
    "festival": "Şenlik/Festival", "bulmaca": "Soruşturma", "kirilma": "Kırılma", "final": "Final",
    "iliski": "İlişki", "arastirma": "Araştırma", "macera": "Macera", "kesif": "Keşif",
    "yuzlesme": "Yüzleşme", "kefil": "Kefil görevi",
}


def P(no, slug, title, region, node, npcs, kind, beat, sum, scenes, info, hook, *, k=None, needs=None,
      decision=None, sets=None, reads=None, clues=None, plants=None, payoffs=None, side=None,
      unlock=None, words=800, origin=False, hizir=False, letter=None, legacy=None, reward=None,
      tone=None, enemy=None, rehine=False, recap=None, give=None):
    """Bir Perde (ana hikâye adımı) kaydı üretir."""
    return dict(
        no=no, id="sp_%02d_%s" % (no, slug), slug=slug, title=title, region=region, node=node,
        npcs=list(npcs), kind=kind, beat=beat, sum=sum, scenes=list(scenes), info=info, hook=hook,
        needs=needs or [], decision=decision, sets=sets or [], reads=reads or [], clues=clues or [],
        plants=plants or [], payoffs=payoffs or [], side=side or [], unlock=unlock, words=words,
        origin=origin, hizir=hizir, letter=letter, legacy=legacy, reward=reward or {},
        tone=tone or [], enemy=enemy, rehine=rehine, recap=recap or info, give=give or [],
    )


def skill(sid, lv):
    return dict(t="skill", id=sid, lv=lv)


def item(iid, qty, consume=False):
    return dict(t="item", id=iid, qty=qty, consume=consume)


def flag(fid):
    return dict(t="flag", id=fid)


def rel(npc, mn):
    return dict(t="rel", npc=npc, min=mn)


def gold(n):
    return dict(t="gold", n=n)


def trait(tid, mn):
    return dict(t="trait", id=tid, min=mn)
