"""What the player hangs up in the shop, and what hangs there on a feast: every piece is a picture of its own with the size of st_room, and the room in front of it cuts it out. python deco.py lights plant ... -> st_d_<name>.png"""
import stall
from stall import *
from shapely.geometry import Point
FL=-3.9; WY=FAR+.05
def glow(c,k=1.6): return mat(c,.3,emit=k)
def shade(x,y,r): pass   # the floor catches the real shadows
def none(): pass
def garland(a,b,sag,n,f,line='#7a4320'):
    P=[np.array(a)*(1-t)+np.array(b)*t-np.array((0,0,sag*4*t*(1-t))) for t in np.linspace(0,1,2*n+1)]; tube(mat(line,.6),[tuple(p) for p in P],.022); [f(i,p) for i,p in enumerate(P[1::2])]
COL=('#ffd23f','#ff7fa8','#6fcaff','#9be37a')
def lights():
    f=lambda i,p: sphere(glow(COL[i%4]),(p[0],p[1]-.05,p[2]-.12),(.10,.10,.13))
    garland((-5.0,WY-.45,3.75),(.45,WY-.45,3.75),.28,13,f); garland((1.2,WY-.75,4.05),(1.2,WY-.75,-1.2),0,9,f); garland((4.92,WY-.75,4.05),(4.92,WY-.75,-1.2),0,9,f)
def plant():
    for x,z in ((-5.05,3.5),(.80,3.3)):
        tube(mat('#7a4320',.6),[(x,WY-.45,5.5),(x,WY-.45,z)],.03); lathe(mat('#fffaf0',.4,coat=.4),[(0,0),(.22,0),(.36,.42),(.30,.44),(0,.3)],(x,WY-.45,z-.4)); q=np.random.default_rng(int(x*7)+50)
        for i in range(9): a=i*.698; L=q.uniform(.8,1.9); blob([((x+.42*math.cos(a)*min(1,t*2),WY-.45+.32*math.sin(a)*min(1,t*2),z+.18-L*t*t),(.13,.10,.14)) for t in np.linspace(.2,1,8)],mat(('#5fae58','#7cc66a','#4f9a4c')[i%3],.75),.035,4)
def rug():
    q=empty((.55,8.2,FL+.015),(0,0,0),2.35); h=centre('heart',outline('heart')); 
    for m,b,z in ((mat('#e2333b',.95),0,.02),(mat('#fff3e0',.95),-.10,.028),(mat('#ff8fa8',.95),-.2,.036)): slab(m,h.buffer(b),0,z,.004,q)
def teddy():
    # it sits on the right chair of the front table
    s=.42; x,y,z=-1.52,9.0,-2.66; e=empty((x,y,z+1.2*s),(0,0,math.radians(6)),s); b=mat('#c98544',.85); l=mat('#f1d0a0',.85); k=mat('#2b1610',.2,coat=1)
    blob([((0,0,-.35),(.95,.7,.85)),((0,-.05,1.15),(.92,.78,.82)),((-.68,0,1.85),(.32,.24,.32)),((.68,0,1.85),(.32,.24,.32)),((-.95,-.35,-.05),(.3,.34,.45)),((.95,-.35,-.05),(.3,.34,.45)),((-.55,-.75,-.82),(.36,.55,.36)),((.55,-.75,-.82),(.36,.55,.36))],b,.04,10,None,e); sphere(l,(0,-.66,.95),(.42,.32,.33),parent=e); sphere(l,(0,-.52,-.3),(.6,.25,.55),parent=e); [sphere(k,(s_*.32,-.74,1.32),.09,parent=e) for s_ in (-1,1)]; sphere(k,(0,-.96,1.06),(.13,.08,.10),parent=e); [sphere(mat('#e8404b',.5),(s_*.27,-.72,.44),(.27,.12,.18),(0,s_*.3,0),e) for s_ in (-1,1)]
def neon():
    # a neon sign in the right half of the window, on two thin cords
    k=.60; o=(-1.02,WY-.42,1.15); P=[(x*k,-y*k) for x,y in centre('heart',outline('heart')).exterior.coords[::2]]
    for m,q,r in ((glow('#ff4f86',2.6),1,.065),(glow('#ffe27a',2.2),.58,.045)): tube(m,[(o[0]+x*q,o[1],o[2]-z*q) for x,z in P],r,cyclic=True)
    for d in (-.45,.45): z=max(o[2]-b for a,b in P if abs(a-d)<.12); tube(mat('#5a3a2c',.6),[(o[0]+d,o[1],z),(o[0]+d,o[1],3.12)],.014)
def cuckoo():
    e=empty((4.85,WY-.35,6.9),(0,0,0),.62); W_=mat('#a5683a',.6); R=mat('#e8404b',.5); box(W_,(0,0,-.2),(2.1,.9,2.0),.1,parent=e); [box(R,(s*.62,-.05,1.12),(1.75,1.3,.22),.06,(0,s*.72,0),e) for s in (-1,1)]; cyl(mat('#fffaf0',.4),(0,-.5,-.25),.72,.1,.03,(math.pi/2,0,0),e); [tube(mat('#3a2212'),[(0,-.58,-.25),p],.06,parent=e) for p in ((.3,-.58,.0),(-.05,-.58,.25))]; sphere(mat('#ffc93e'),(0,-.62,.82),.24,parent=e); [tube(mat('#efb52e'),[(x,0,-1.2),(x,0,-1.75-.3*x)],.035,parent=e) for x in (-.4,.4)]; [blob([((x,0,-1.9-.3*x),(.13,.13,.24))],W_,.04,4,None,e) for x in (-.4,.4)]
def aqua():
    x,y=4.86,14.4; w=mat('#fffaf0',.4,coat=.4); box(w,(x,y,-2.75),(1.44,2.6,.2),.06); [box(w,(x+a*.58,y+b*1.1,-3.38),(.2,.2,1.04),.04) for a in (-1,1) for b in (-1,1)]; box(w,(x,y,-2.55),(1.48,2.65,.2),.06); box(mat('#6fd0f7',.1,alpha=.55,coat=1),(x,y,-1.65),(1.30,2.4,1.6),.08); box(mat('#ffe2a8',.9),(x,y,-2.36),(1.22,2.3,.18),.04)
    for c,yy,z in (('#f79646',13.5,-1.6),('#ff7fa8',14.2,-1.25),('#ffd23f',14.9,-1.95)): sphere(mat(c,.4,coat=.5),(x-.67,yy,z),(.05,.28,.19)); blob([((x-.67,yy+.30,z),(.04,.10,.16))],mat(c,.4),.03,3); sphere(mat('#20140f'),(x-.72,yy-.13,z+.05),.04)
    for c,xx,z in (('#f79646',4.62,-1.4),('#ff7fa8',5.0,-1.9)): sphere(mat(c,.4,coat=.5),(xx,y-1.21,z),(.24,.05,.16)); blob([((xx+.26,y-1.21,z),(.09,.04,.14))],mat(c,.4),.03,3); sphere(mat('#20140f'),(xx-.12,y-1.27,z+.04),.035)
    [tube(mat('#58b368',.7),[(xx,y-1.18,-2.25),(xx+.08,y-1.18,-1.8),(xx-.05,y-1.18,-1.3)],.05) for xx in (4.36,4.85,5.32)]
def train():
    y=WY-.42; z=5.93; k=.62; q=empty((0,y,z),(0,0,0),1); box(mat('#d99a5c',.5),(0,WY-.36,5.66),(11.2,.66,.12),.04)
    for i,(x,c) in enumerate(((-.75,'#e8404b'),(.12,'#4a9de0'),(.87,'#ffc93e'),(1.62,'#58b368'))): box(mat(c,.4,coat=.5),(x,y,z+.24),(.66,.42,.36),.06); [cyl(mat('#46506b',.5),(x+d,y-.24,z-.02),.13,.08,.02,(math.pi/2,0,0)) for d in (-.18,.18)]
    cyl(mat('#e8404b',.4,coat=.5),(-.92,y,z+.52),.19,.4,.05,(0,math.pi/2,0)); box(mat('#e8404b',.4,coat=.5),(-.62,y,z+.66),(.30,.42,.55),.05); box(mat('#ffc93e',.4),(-.62,y,z+.97),(.42,.52,.08),.03); cyl(mat('#efb52e',.3),(-1.0,y,z+.82),.07,.26,.02); blob([((-.98,y,z+1.12),.13),((-.82,y,z+1.28),.16),((-.6,y,z+1.40),.12)],mat('#ffffff',.9),.04,5); [sphere(mat(c,.4,coat=.5),(x,y,z+.50),.14) for x,c in ((-.0,'#ff7fa8'),(.26,'#fffaf0'),(.75,'#9a7fe0'),(1.0,'#e8404b'),(1.5,'#ffc93e'),(1.76,'#6fcaff'))]
def balloons(*cs):
    x=.72; y=WY-.9
    for (dx,z),c in zip(((-.20,.55),(.24,1.05),(-.10,1.65)),cs): sphere(mat(c,.15,coat=1),(x+dx,y-.1,z),(.33,.33,.41)); tube(mat('#7a5a50',.6),[(x+dx,y-.1,z-.40),(x+dx*.6,y,z-1.4),(x,y,FL+.35)],.012)
    box(mat('#ffc93e',.5),(x,y,FL+.17),(.42,.42,.34),.06)
def bunting(cs,z=5.2,n=13): garland((-5.4,WY-.85,z),(5.4,WY-.85,z),.55,n,lambda i,p: slab(mat(cs[i%len(cs)],.7),Polygon([(-.38,0),(.38,0),(0,-.72)]),-.02,.03,.01,empty((p[0],p[1],p[2]),(math.pi/2,0,0))))
def world(): bunting(('#e8404b','#ffc93e','#58b368','#4a9de0','#9a7fe0','#f79646')); balloons('#ffc93e','#e8404b','#4a9de0')
def pumpkin(x,y,z,r,face_=1):
    o=mat('#f58a2c',.5,coat=.4); blob([((x+r*.52*math.cos(a),y+r*.52*math.sin(a),z+r*.72),(r*.50,r*.50,r*.72)) for a in np.arange(9)*2*math.pi/9],o,.03,9); tube(mat('#5e8a3c',.7),[(x,y,z+r*1.35),(x+r*.06,y,z+r*1.6),(x+r*.22,y,z+r*1.72)],r*.11)
    if face_:
        g=glow('#ffd45a',2.4); q=empty((x,y-r*.99,z+r*.74),(math.pi/2,0,0),r); [slab(g,Point(s*.34,.20).buffer(.13),-.06,.07,.02,q) for s in (-1,1)]; slab(g,Point(0,.02).buffer(.52,40).intersection(Polygon([(-1,-.12),(1,-.12),(1,-1),(-1,-1)])).difference(Polygon([(-.10,-.05),(.10,-.05),(.10,-.26),(-.10,-.26)])),-.06,.07,.02,q)
def ghost(p,k=1):
    x,y,z=p; w=mat('#ffffff',.8,emit=.18); b=mat('#3a2a4a',.4); blob([((x,y,z-.32*k),(.34*k,.24*k,.36*k)),((x,y,z-.62*k),(.36*k,.24*k,.26*k))]+[((x+s*.24*k,y,z-.86*k),(.13*k,.16*k,.15*k)) for s in (-1,0,1)],w,.035,7); [sphere(b,(x+s*.12*k,y-.25*k,z-.28*k),(.05*k,.04*k,.075*k)) for s in (-1,1)]; sphere(b,(x,y-.26*k,z-.46*k),(.06*k,.03*k,.05*k)); [sphere(mat('#ffb3c9',.7),(x+s*.21*k,y-.22*k,z-.40*k),(.05*k,.03*k,.035*k)) for s in (-1,1)]
def bat(p,k=.55):
    q=empty(p,(math.pi/2,0,0),k); slab(mat('#6b4fa0',.7),Polygon([(0,.32),(.12,.5),(.22,.28),(.55,.42),(1.1,.38),(.95,.02),(.66,.10),(.42,-.14),(.2,-.02),(0,-.42),(-.2,-.02),(-.42,-.14),(-.66,.10),(-.95,.02),(-1.1,.38),(-.55,.42),(-.22,.28),(-.12,.5)]),-.04,.05,.015,q)
def spooky():
    garland((-5.4,WY-.85,5.3),(5.4,WY-.85,5.3),.5,9,lambda i,p: ghost(p,1.0) if i%2==0 else bat((p[0],p[1],p[2]-.42)))
    for x,y,r in ((.42,16.6,.72),(-.40,16.1,.42)): shade(x,y,r*1.05); pumpkin(x,y,FL,r)
def harvest():
    leafs=('#e8743b','#ffc93e','#c94a3a','#a9b84a'); L=Polygon([(0,-1.3),(.75,-.75),(.55,-.6),(1.3,.1),(.85,.15),(1.0,.75),(.45,.6),(0,1.45),(-.45,.6),(-1.0,.75),(-.85,.15),(-1.3,.1),(-.55,-.6),(-.75,-.75)]).buffer(.07); garland((-5.4,WY-.85,5.25),(5.4,WY-.85,5.25),.55,15,lambda i,p: slab(mat(leafs[i%4],.7),L,-.06,.08,.03,empty((p[0],p[1]-.02*(i%2),p[2]-.30),(math.pi/2,0,math.radians(0)),.32)))
    for x,y,r in ((.42,16.6,.72),(-.40,16.1,.42)): shade(x,y,r*1.05); pumpkin(x,y,FL,r,0)
def party():
    cs=('#ffc93e','#4a9de0','#ff7fa8','#ffffff'); garland((-5.4,WY-.85,5.25),(5.4,WY-.85,5.25),.55,11,lambda i,p: slab(mat(cs[i%4],.35,coat=.6),centre('star',outline('star')),-.05,.07,.03,empty((p[0],p[1],p[2]-.36),(math.pi/2,0,0),.38))); balloons('#ffc93e','#4a9de0','#ffc93e'); q=np.random.default_rng(6)
    for i in range(60): x=q.uniform(-1.4,2.2); y=q.uniform(12,17.5); box(mat(cs[i%4],.6),(x,y,FL+.03),(.15,.09,.012),.003,(0,0,q.uniform(0,3)))
def egg(p,r,c,d): sphere(mat(c,.35,coat=.6),p,(r*.78,r*.78,r)); [sphere(mat(d,.4),(p[0]+r*.74*math.sin(a),p[1]-r*.70*math.cos(a),p[2]+h*r),(r*.12,r*.10,r*.12)) for a,h in ((-.7,.1),(0,-.12),(.7,.1),(-.35,.42),(.35,.42),(-.4,-.5),(.4,-.5))]
def eggs():
    cs=(('#ff9fc0','#ffffff'),('#ffe06a','#ff7fa8'),('#8fd4ff','#ffffff'),('#b7e69a','#ffd23f'),('#c9b0ff','#ffffff')); garland((-5.4,WY-.85,5.3),(5.4,WY-.85,5.3),.55,11,lambda i,p: egg((p[0],p[1],p[2]-.40),.38,*cs[i%5]))
    x,y=.2,16.6; lathe(mat('#d9a05a',.8,bump=('n',18,.4)),[(0,0),(.62,0),(.86,.62),(.78,.62),(.5,.1),(0,.1)],(x,y,FL)); tube(mat('#d9a05a',.8),[(x+.80*math.cos(a),y,FL+.55+1.05*math.sin(a)) for a in np.linspace(0,math.pi,14)],.06); [egg((x+dx,y+dy,FL+.72+dz),.36,*cs[i]) for i,(dx,dy,dz) in enumerate(((-.42,-.2,0),(.05,-.38,.03),(.46,-.12,0),(-.15,.25,.18),(.28,.28,.14)))]
def bloom():
    cs=('#ff8fb4','#ffd23f','#ffffff','#c9b0ff'); garland((-5.4,WY-.85,5.25),(5.4,WY-.85,5.25),.55,13,lambda i,p: ([sphere(mat(cs[i%4],.5),(p[0]+.19*math.cos(a),p[1]-.06,p[2]-.14+.19*math.sin(a)),(.15,.07,.15)) for a in np.arange(6)*1.047],sphere(mat('#f0a52e',.6),(p[0],p[1]-.14,p[2]-.14),.10),[sphere(mat('#6fbf62',.7),(p[0]+s*.42,p[1],p[2]-.04),(.20,.05,.10),(0,s*.3,0)) for s in (-1,1)])); balloons('#ff8fb4','#ffffff','#ff8fb4')
def pine():
    for a,b in (((-5.4,WY-.8,5.3),(0,WY-.8,5.3)),((0,WY-.8,5.3),(5.4,WY-.8,5.3))):
        P=fir(a,b,.45,38); [sphere(mat(('#e8404b','#ffc93e','#ffffff')[i%3],.2,coat=1),(p[0],p[1]-.18,p[2]-.08),.10) for i,p in enumerate(P[4::6])]
    for x in (-5.35,0,5.35): [sphere(mat('#e8404b',.5),(x+s_*.25,WY-1.05,5.32),(.25,.10,.17),(0,s_*.3,0)) for s_ in (-1,1)]; sphere(mat('#e8404b',.5),(x,WY-1.12,5.32),.10); [box(mat('#e8404b',.6),(x+s_*.13,WY-1.02,5.0),(.13,.05,.55),.02,(0,s_*-.22,0)) for s_ in (-1,1)]
    x,y=.12,16.6; cyl(mat('#a5683a',.7),(x,y,FL+.35),.18,.7,.03); lathe(mat('#e8404b',.5),[(0,0),(.5,0),(.62,.5),(.55,.5),(0,.4)],(x,y,FL)); g=mat('#3f9a5a',.85); [lathe(g,[(0,1.35),(.18,1.15),(r,.12),(r*.94,0),(0,.1)],(x,y,FL+.65+h)) for r,h in ((1.04,0),(.84,.85),(.62,1.65))]; q=np.random.default_rng(4)
    for r,h in ((1.02,0),(.83,.85),(.60,1.65)):
        for i in range(8): a=i*.785+h; sphere(glow(COL[i%4],1.0) if i%2 else mat(('#e8404b','#ffc93e')[i%4//2],.2,coat=1),(x+r*.93*math.cos(a),y+r*.93*math.sin(a),FL+.65+h+.14),.105)
    slab(glow('#ffd23f',1.2),centre('star',outline('star')),-.12,.12,.05,empty((x,y,FL+4.0),(math.pi/2,0,0),.36)); [ (box(mat(c,.6),(x+dx,y-1.1,FL+.28),(.56,.56,.52),.04),box(mat('#ffffff',.6),(x+dx,y-1.1,FL+.28),(.13,.58,.54),.02)) for dx,c in ((-.45,'#4a9de0'),(.35,'#ff7fa8'))]
    lights()
def hearts(): garland((-5.4,WY-.85,5.2),(5.4,WY-.85,5.2),.55,11,lambda i,p: slab(mat(('#e8404b','#ff8fb4','#ffffff')[i%3],.4,coat=.4),centre('heart',outline('heart')),-.05,.07,.03,empty((p[0],p[1],p[2]-.34),(math.pi/2,0,0),.36))); balloons('#ff8fb4','#e8404b','#ffc0d2')
def lanterns():
    for i,(x,y,z,c) in enumerate(((-4.6,17,4.6,'#ff8f4a'),(-3.3,17.6,3.9,'#ffd23f'),(-.1,17.4,4.5,'#ff7fa8'),(.95,17.8,3.5,'#6fcaff'),(4.6,17,4.7,'#9be37a'),(5.0,16,3.4,'#ff8f4a'))): tube(mat('#7a4320',.6),[(x,y,z+.4),(x,y,13)],.02); blob([((x,y,z),(.44,.44,.40))],mat(c,.6,emit=.7),.035,6); [cyl(mat('#efb52e',.4),(x,y,z+d),.17,.08,.02) for d in (-.40,.40)]
def base(): [box(mat(('#ee5f7c','#ffd23f','#7cc66a','#8f9bff')[i%4],.7),(-5+i*1.0,FAR+.2-.3,5.3-.3*math.sin(math.pi*i/10)),(.55,.05,.5),.03,(0,math.pi/4,0)) for i in range(11)]
def snow():
    # the street in the window and in the glass of the door, white all over
    w=mat('#fbfdff',.9,sss=.05); box(w,(0,34,-4.02),(90,30,.16),.05); q=np.random.default_rng(3); blob([((x,29+q.uniform(-1,3),-3.95),(q.uniform(1.3,2.3),1.1,q.uniform(1.75,2.5))) for x in np.arange(-14,15,1.5)],w,.06,6)
    for x,y,k in ((-6.5,31,1.1),): blob([((x+a*k,y-.9,-3.9+z*k),(r*k,.7*k,r*.55*k)) for a,z,r in ((0,4.6,1.0),(-.8,3.8,.8),(.8,3.7,.8),(-.3,3.2,.7),(.9,2.7,.6))],w,.06,6)
    for x in (wx for wx in (-3.75,-2.25,-.75)): blob([((x+d,FAR-.75,-1.22),(.34,.18,.10)) for d in (-.4,0,.4)],w,.02,5)
def fir(a,b,sag,n): P=[np.array(a)*(1-t)+np.array(b)*t-np.array((0,0,sag*4*t*(1-t))) for t in np.linspace(0,1,n)]; q=np.random.default_rng(1); blob([((p[0]+q.uniform(-.05,.05),p[1]+q.uniform(-.05,.05),p[2]+q.uniform(-.09,.09)),(.20,.16,.20)) for p in P],mat('#3f9a5a',.9),.035,4); return P
def branch(x,y,z,c='#ffb3cd',k=1):
    b=mat('#7a4a34',.8); q=np.random.default_rng(int(x*9)+40)
    for a,h in ((-.5,2.6),(.1,3.1),(.62,2.4)):
        p=[(x+a*k*t+.12*k*math.sin(t*5+a),y+.1*t,z+h*k*t) for t in np.linspace(0,1,7)]; tube(b,p,.05*k,taper=[1]*6+[.4])
        for t in p[2:]:
            for _ in range(3): u=(t[0]+q.uniform(-.24,.24)*k,t[1]-.05,t[2]+q.uniform(-.18,.18)*k); [sphere(mat(c,.6),(u[0]+.09*k*math.cos(g),u[1],u[2]+.09*k*math.sin(g)),(.075*k,.045*k,.075*k),seg=10) for g in np.arange(5)*1.257]; sphere(mat('#ffe27a',.6),(u[0],u[1]-.05*k,u[2]),.04*k,seg=8)
def vase(x,y,c): lathe(mat(c,.3,coat=.8),[(0,0),(.34,0),(.52,.42),(.40,.85),(.24,1.05),(.30,1.18),(.22,1.18),(0,.9)],(x,y,FL))
def lunar():
    r=mat('#e2333b',.55,emit=.35); g=mat('#efb52e',.3,.5)
    def lan(i,p):
        x,y,z=p[0],p[1]-.05,p[2]-.55; k=.9 if i%2 else 1.1; blob([((x,y,z),(.36*k,.36*k,.30*k))],r,.03,6); [cyl(g,(x,y,z+d*k),.15*k,.07,.02) for d in (-.30,.30)]; tube(g,[(x,y,z-.33*k),(x,y,z-.62*k)],.035); tube(g,[(x,y,z+.3*k),(x,y,p[2])],.018)
    garland((-5.4,WY-.85,5.35),(5.4,WY-.85,5.35),.5,9,lan); vase(.15,16.6,'#e2333b'); branch(.15,16.6,FL+1.0,'#ff8fb0')
def sakura():
    garland((-5.4,WY-.85,5.25),(5.4,WY-.85,5.25),.55,17,lambda i,p: ([sphere(mat(('#ffb3cd','#ffd3e1','#ff94b8')[i%3],.5),(p[0]+.17*math.cos(a),p[1]-.06,p[2]-.14+.17*math.sin(a)),(.135,.07,.135)) for a in np.arange(5)*1.257],sphere(mat('#ffe27a',.6),(p[0],p[1]-.13,p[2]-.14),.07))); vase(.15,16.6,'#fffaf0'); branch(.15,16.6,FL+1.0)
def petal():
    for x,y,k in ((-6.5,31,1.1),): blob([((x+a*k,y-1.1,-3.9+z*k),(r*k,.8*k,r*.9*k)) for a,z,r in ((0,4.4,1.05),(-.8,3.6,.9),(.8,3.5,.9),(-.2,3.0,.85),(.9,2.6,.7),(-.9,2.7,.7))],mat('#ffb9d0',.9),.06,8)
def boxes():
    # the day's deliveries, tied up, on the floor beside the way to the counter
    r=mat('#e2333b',.5); w=mat('#fff3df',.7)
    for x,y,z,a,k in ((4.55,8.0,FL,4,1.0),(4.65,8.1,FL+.92,-7,.86),(4.5,8.0,FL+1.71,9,.66)):
        e=empty((x,y,z),(0,0,math.radians(a)),k); box(w,(0,0,.44),(1.5,1.5,.86),.05,parent=e); box(r,(0,0,.80),(1.58,1.58,.22),.05,parent=e); box(mat('#ffc93e',.5),(0,0,.46),(.20,1.60,.94),.02,parent=e); q=empty((0,-.77,.36),(math.pi/2,0,0),.20,e); slab(mat('#ee5f7c',.4),centre('heart',outline('heart')),0,.10,.03,empty((.46,0,0),(0,0,0),1,empty((0,0,0),(0,0,0),1,q)))
    b=mat('#ffc93e',.5); [torus(b,(4.5+s*.17,8.0,FL+2.42),.15,.05,(math.pi/2,0,s*.4)) for s in (-1,1)]
def award():
    # the five stars of the city, on the shelf
    g=mat('#efb52e',.25,.6); x,y,z=3.35,WY-.36,5.73; cyl(mat('#7a4320',.5),(x,y,z+.13),.40,.26,.05); lathe(g,[(0,0),(.26,.0),(.09,.12),(.08,.42),(.30,.62),(.40,1.0),(.36,1.0),(.24,.68),(0,.6)],(x,y,z+.26)); [torus(g,(x+s*.42,y,z+1.02),.15,.04,(math.pi/2,0,0)) for s in (-1,1)]; slab(mat('#e2333b',.4,coat=.6),centre('star',outline('star')),0,.10,.03,empty((x,y-.36,z+1.0),(math.pi/2,0,0),.17))
A=dict(boxes=boxes,award=award,none=none,base=base,snow=snow,lunar=lunar,sakura=sakura,petal=petal,lights=lights,plant=plant,rug=rug,teddy=teddy,neon=neon,clock=cuckoo,aqua=aqua,train=train,world=world,spooky=spooky,harvest=harvest,party=party,eggs=eggs,bloom=bloom,pine=pine,hearts=hearts,lanterns=lanterns)
if __name__=='__main__':
    for n in sys.argv[1:]:
        # the room is built as always; its render call is caught, the new piece comes in, and everything else only cuts it out
        def shot(_,n=n):
            s=bpy.context.scene; old=[o for o in bpy.data.objects if o.type in ('MESH','CURVE')]
            for o in old:
                z=[(o.matrix_world@V(c)).z for c in o.bound_box]
                if max(z)<FL+.06 and min(z)>-4.4 and o.location.y<25: o.is_shadow_catcher=True
                else: o.is_holdout=True
            s.render.film_transparent=True; A[n](); s.cycles.samples=int(os.environ.get('SPP','40')); k=float(os.environ.get('RES','1')); s.render.resolution_percentage=int(100*k); render(f'st_d_{n}.png')
        stall.render=shot; stall.room()
