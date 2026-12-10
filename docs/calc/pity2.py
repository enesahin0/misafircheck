import random, statistics
random.seed(11)
# Unified proposal: per-key counter; pity starts at k*E (E=1/p expected trials); extra chance ramps linearly to hard cap 3E.
def unified(p, k=1.5, hard=3.0, runs=40000):
    E = 1.0/p
    start = int(k*E); cap = int(hard*E)
    res=[]
    for _ in range(runs):
        n=0
        while True:
            n+=1
            eff=p
            if n>start:
                frac=min(1.0,(n-start)/max(1,(cap-start)))
                eff=p+(1.0-p)*frac*frac  # quadratic ramp to guarantee at cap
            if n>=cap: eff=1.0
            if random.random()<eff: break
        res.append(n)
    return res
def plain(p, runs=40000):
    res=[]
    for _ in range(runs):
        n=0
        while True:
            n+=1
            if random.random()<p: break
        res.append(n)
    return res
def summ(name,r,sec):
    r=sorted(r); n=len(r)
    q=lambda x:r[int(x*(n-1))]
    h=lambda x: x*sec/3600
    print(f"{name:34s} mean={statistics.mean(r):8.0f} ({h(statistics.mean(r)):5.1f} sa) p50={q(.5):7d} ({h(q(.5)):5.1f}) p90={q(.9):7d} ({h(q(.9)):5.1f}) p99={q(.99):7d} ({h(q(.99)):5.1f}) max={r[-1]:7d}")
for name,p,sec in [("oltu tasi p=0.008 @3.5s",0.008,3.5),("yoldas p=0.0012 @3.5s",0.0012,3.5),("yoldas p=0.0012 @12s",0.0012,12.0),("efsane p=0.0002 @12s",0.0002,12.0)]:
    summ(name+" saf şans",plain(p),sec)
    summ(name+" birleşik pity(1.5E,3E)",unified(p),sec)
