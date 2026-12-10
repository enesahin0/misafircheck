import json, sys, math
base = sys.argv[1]
items = {i['id']: i for i in json.load(open(base + '/items.json'))} if isinstance(json.load(open(base + '/items.json')), list) else None
raw = json.load(open(base + '/items.json'))
if items is None:
    # dict form
    key = [k for k, v in raw.items() if isinstance(v, list)][0]
    items = {i['id']: i for i in raw[key]}
print("item keys sample:", list(next(iter(items.values())).keys()))
acts = json.load(open(base + '/actions_gather.json'))
print()
print("%-24s %-9s %4s %6s %5s %8s %9s %8s" % ("action", "skill", "Lv", "sec", "xp", "xp/s", "val/drop", "akce/h"))
for a in acts:
    d = a['primaryDrops']
    wsum = sum(x.get('weight',1) for x in d)
    ev_val = 0.0
    for x in d:
        it = items.get(x['itemId'], {})
        v = it.get('baseValue', 0)
        q = (x.get('minQty',1) + x.get('maxQty',1)) / 2
        ev_val += x.get('weight',1) / wsum * q * v
    xps = a['xpReward'] / a['baseDurationSec']
    akce_h = ev_val / a['baseDurationSec'] * 3600
    print("%-24s %-9s %4d %6.1f %5d %8.2f %9.1f %8.0f" % (a['id'], a['skill'], a['requiredLevel'], a['baseDurationSec'], a['xpReward'], xps, ev_val, akce_h))
