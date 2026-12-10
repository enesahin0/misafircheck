import re, sys, json
p = sys.argv[1]
t = open(p, encoding="utf-8").read()
# split steps
steps = re.split(r"\n    LivingStoryStep\(", t)
rows = []
for s in steps[1:]:
    def g(name, default=""):
        m = re.search(name + r":\s*'([^']*)'", s)
        return m.group(1) if m else default
    def gi(name, default=0):
        m = re.search(name + r":\s*(-?\d+)", s)
        return int(m.group(1)) if m else default
    sid = g("id")
    ch = gi("chapterNum")
    title = g("stepTitle")
    region = g("targetRegionId")
    npc = g("targetNpcName")
    item = g("requiredItemId")
    qty = gi("requiredItemQty")
    cons = "consumeRequiredItem: true" in s
    enemy = g("requiredEnemyKillOrClearId")
    rew = gi("rewardAkce")
    rit = g("rewardItemId")
    tr = re.search(r"rewardTrait:\s*CharacterTrait\.(\w+)", s)
    trg = gi("rewardTraitGain", 6)
    ur = g("unlocksRegionId")
    un = re.findall(r"unlocksNodeIds:\s*\[([^\]]*)\]", s)
    nlines = len(re.findall(r"DialogueLine\(", s))
    perm = "permanentChoices" in s and "StoryChoiceOption(" in s
    rows.append(dict(id=sid, ch=ch, title=title, region=region, npc=npc, item=item, qty=qty, cons=cons,
                     enemy=enemy, akce=rew, rewItem=rit, trait=tr.group(1) if tr else "(default hikmet)", traitGain=trg,
                     unlockRegion=ur, unlockNodes=un[0].replace("'", "").replace(" ", "") if un else "", lines=nlines, perm=perm))
for r in rows:
    print(json.dumps(r, ensure_ascii=False))
