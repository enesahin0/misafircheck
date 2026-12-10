import math
G=1.112; MAX=15000000
raw=[45.0*G**(lv-2) for lv in range(2,100)]  # delta for lv=2..99
scale=MAX/sum(raw)
tot=[0]*100
acc=0.0
for lv in range(2,100):
    acc+=45.0*G**(lv-2)*scale
    tot[lv]=MAX if lv==99 else round(acc)
def xpnext(L): return tot[L+1]-tot[L]
mining=[(1,3.5,4),(15,4.8,9),(30,6.2,19),(45,7.6,42),(60,9.0,88),(75,10.5,165),(90,12.0,280)]
def best(L,acts):
    return max((x/s for lv,s,x in acts if lv<=L))
def hours_curve(acts):
    cum=[0.0]*100; per=[0.0]*100
    for L in range(1,99):
        t=xpnext(L)/best(L,acts)
        per[L]=t; cum[L+1]=cum[L]+t
    return cum,per
cum,per=hours_curve(mining)
# Şimdiki paket: anomali dahil (act_maden_oltu_kadim: Lv 60, 5,2 sn, 220 XP -> 42,3 XP/sn) — rapor B-01
mining_now = mining + [(60, 5.2, 220)]
cum_now, per_now = hours_curve(mining_now)
print("scale=%.4f total99=%d"%(scale,tot[99]))
print("Lv  totalXP   xp->next  best xp/s   sec/level   h cum")
for L in [1,5,10,15,20,25,30,40,45,50,60,70,75,80,90,95,98]:
    xps=best(L,mining)
    print("%2d %9d %9d %9.2f %11.0f %9.2f"%(L,tot[L],xpnext(L),xps,per[L]*3600,cum[L]/3600))
print("\nHours to reach (anomaly-free mining):")
for L in [10,15,20,30,45,50,60,75,90,99]:
    print(L, round(cum[L]/3600,2))
print("\nHours to reach (anomali VAR — şimdiki paket, act_maden_oltu_kadim dahil):")
for L in [10,20,30,45,50,60,75,90,99]:
    print(L, round(cum_now[L]/3600,1))
# share of time by tier
bounds=[1,15,30,45,60,75,90,99]
print("\nTier blocks: levels, hours, share")
T=cum[99]/3600
for a,b in zip(bounds[:-1],bounds[1:]):
    h=(cum[b]-cum[a])/3600
    print("Lv %2d->%2d  %7.1f h  %5.1f%%"%(a,b,h,100*h/T))
# minutes between level-ups table
print("\nMinutes between level-ups at Lv:")
for L in [5,10,15,20,30,40,50,60,70,80,90,95,98]:
    print(L, round(per[L]/60,1),"dk" if per[L]<3600*2 else "", round(per[L]/3600,2),"sa")
# persona days
pers={"Gündelik 3.3":3.3,"Düzenli 4.6":4.6,"Hevesli 9.2":9.2,"Düzenli maks 8.2":8.2}
print("\nGün sayısı (tek beceri odaklı):")
for name,h in pers.items():
    row=[]
    for L in [30,60,75,90,99]:
        row.append("Lv%d=%.1f"%(L,cum[L]/3600/h))
    print(name, row, " Han(2x99)=%.0f"%(2*cum[99]/3600/h))
# with Miras multipliers (time for re-leveling same skill)
print("\nRe-level time with Miras multipliers (XP x):")
for m,name in [(1.0,"ilk tur"),(1.12,"1. Miras sonrası"),(1.18,"2."),(1.21,"3."),(1.22,"4.")]:
    print(name, round(cum[99]/3600/m,1),"sa")
# a 'ladder' alternative: xp/s growth per tier g with base r0 -> hours
def total_hours(r0,g):
    t=0
    for L in range(1,99):
        tier=min(6,(L-1)//15) if L<90 else 6
        tier=0 if L<15 else 1 if L<30 else 2 if L<45 else 3 if L<60 else 4 if L<75 else 5 if L<90 else 6
        xps=r0*g**tier
        t+=xpnext(L)/xps
    return t/3600
for g in [1.5,1.65,1.8,2.0,2.5,3.0,4.0,4.97]:
    # solve r0 for 250 h
    lo,hi=0.01,500
    for _ in range(60):
        mid=(lo+hi)/2
        if total_hours(mid,g)>250: lo=mid
        else: hi=mid
    r0=(lo+hi)/2
    # time-per-level at lv98 and lv10
    tier6=r0*g**6
    print("g=%.2f r0=%.2f  xps tier7=%.1f  last-level hours=%.1f  Lv10 level time=%.0f s"%(g,r0,tier6,xpnext(98)/tier6/3600,xpnext(10)/r0))
