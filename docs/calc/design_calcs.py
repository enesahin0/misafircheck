import json, statistics, sys
base=sys.argv[1]
ladder=[(1,1.14),(15,1.88),(30,3.06),(45,5.53),(60,9.78),(75,15.71),(90,23.33)]
def lad(lv):
    v=ladder[0][1]
    for l,x in ladder:
        if lv>=l: v=x
    return v
acts=json.load(open(base+'/actions_gather.json'))
recs=json.load(open(base+'/recipes.json'))
print("== Merdiven oranları (gerçek XP/sn ÷ madencilik merdiveni, aynı seviye aralığı)")
rows=[]
for a in acts:
    x=a['xpReward']/a['baseDurationSec']; r=x/lad(a['requiredLevel'])
    rows.append(('gather',a['id'],a['skill'],a['requiredLevel'],x,r))
for a in recs:
    x=a['xpReward']/a['baseDurationSec']; r=x/lad(a['requiredLevel'])
    rows.append(('craft',a['id'],a['skill'],a['requiredLevel'],x,r))
for k in ['gather','craft']:
    rr=[r[5] for r in rows if r[0]==k and not r[1].startswith('act_maden_') ] if k=='gather' else [r[5] for r in rows if r[0]==k]
    print(k, "n=%d min=%.1f med=%.1f max=%.1f"%(len(rr),min(rr),statistics.median(rr),max(rr)))
for r in sorted(rows,key=lambda z:-z[5])[:10]:
    print("  top: %-6s %-22s Lv%-3d xp/s=%.2f  x%.1f"%(r[0],r[1],r[3],r[4],r[5]))
print()
print("== ★ zaman çizgisi (saat = n_beceri × 232.3)")
H=232.31
pers={"Gündelik 3.3":3.3,"Düzenli 4.6":4.6,"Düzenli+ 8.2":8.2,"Hevesli 9.2":9.2}
cases=[("Han (2 beceri, 20★)",2,2),("Bedesten: harcama okuması (50★ kümülatif=5 beceri) / eşik okuması (3 beceri)",5,3),("Kale: harcama okuması (100★=10 beceri) / eşik okuması (5 beceri)",10,5)]
for name,sp,th in cases:
    print(name, "saat harcama=%.0f eşik=%.0f"%(sp*H,th*H))
    for p,h in pers.items():
        print("    %-14s harcama %5.0f gün | eşik %5.0f gün"%(p,sp*H/h,th*H/h))
print()
print("== E[T] (saat) = (1/p) × süre / 3600")
bands={"Ender 1/7–1/20":(1/7,1/20),"Nadir 1/35–1/100":(1/35,1/100),"Çok nadir 1/250–1/1000":(1/250,1/1000),"Efsanevi 1/2000–1/10000":(1/2000,1/10000)}
for n,(hi,lo) in bands.items():
    out=[]
    for sec in (3.5,12.0):
        a=(1/hi)*sec/3600; b=(1/lo)*sec/3600
        out.append("%.2f–%.2f sa @%.1fs"%(a,b,sec))
    print("%-26s %s"%(n,"  |  ".join(out)))
print()
print("== Mülk pasif geliri (Altın/gerçek saat) ve Lv90 aktif ham satış (1725/sa) oranı")
for n,v in [("Konak",4),("Han",18),("Bedesten",45),("Kale",120)]:
    h=v*60/50
    print("%-9s %5.1f Altın/sa  = %.1f%% of 1725"%(n,h,100*h/1725))
print()
print("== Hüner Ağacı düğümleri")
nodes=[
 ("EL1","EL",1,5,1),("EL2","EL",1,3,1),("EL3","EL",1,5,1),("EL4","EL",2,4,2),("EL5","EL",2,4,2),("EL6","EL",3,1,4),("EL7","EL",3,2,4),("EL8","EL",4,1,6),
 ("BEL1","BEL",1,5,1),("BEL2","BEL",1,4,1),("BEL3","BEL",1,5,1),("BEL4","BEL",2,2,3),("BEL5","BEL",2,3,2),("BEL6","BEL",2,2,2),("BEL7","BEL",3,1,4),("BEL8","BEL",4,1,6),
 ("DIL1","DIL",1,5,1),("DIL2","DIL",1,4,1),("DIL3","DIL",1,3,1),("DIL4","DIL",2,1,3),("DIL5","DIL",2,3,2),("DIL6","DIL",2,3,2),("DIL7","DIL",3,2,3),("DIL8","DIL",4,1,6)]
tot={}; tier={}
for n,b,t,mx,c in nodes:
    tot[b]=tot.get(b,0)+mx*c
    tier[(b,t)]=tier.get((b,t),0)+mx*c
print(tot, sum(tot.values()))
for b in ("EL","BEL","DIL"):
    print(b,[tier.get((b,t),0) for t in (1,2,3,4)])
print("Tier toplamları:",[sum(v for (b,t),v in tier.items() if t==k) for k in (1,2,3,4)])
# nişan kaynağı
print("tier-up (15/30/45/60/75/90/99?) 6 eşik + Lv99 = 7 × 16 =",7*16)
# Hüner çarpan kontrolü
spd=1/0.90; xp=1.05; odak=1.10
print("Maks hız×XP çarpanı (Odak dahil): %.3f ; Lv99 süresi %.0f sa (232.3 sa bazlı)"%(spd*xp*odak,232.31/(spd*xp*odak)))
print("Odaksız: %.3f ; %.0f sa"%(spd*xp,232.31/(spd*xp)))
