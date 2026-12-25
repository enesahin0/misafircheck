"""How the story goes on (src/tale.ts): seventeen pictures, one after the other, while the joy comes back to Cookie Street. Same rules as tale.py: whole scenes, everybody stands on the ground, clash() says what runs into what.
python tale2.py lamps florist ... -> s_01.png .. s_17.png"""
import json
from tale import *
import tale, stall
from folk import FOLK,one
FOLK['nina']=one('young','f','#eeb590','#4a2a1c','h_tail','shirt','#fbf3e4',low=('l_pants','#4f8f5a'),shoe='#c0504a',neck='#e2333b',mood='kind')
HOLD={1:[(1.10,-.45,-.95),(.80,-.92,-.75),(.72,-1.10,-.66)]}; HOLDL={-1:[(-1.10,-.45,-.95),(-.80,-.92,-.75),(-.72,-1.10,-.66)]}
WAVE={1:[(1.36,-.10,-.62),(1.62,-.22,.30),(1.62,-.26,.62)]}; WAVEL={-1:[(-1.36,-.10,-.62),(-1.62,-.22,.30),(-1.62,-.26,.62)]}; UP={**WAVE,**WAVEL}
TABLE={-1:[(-1.12,-.62,-.90),(-.72,-1.42,-1.02),(-.62,-1.66,-.99)],1:[(1.12,-.62,-.90),(.74,-1.42,-1.02),(.64,-1.66,-.99)]}
CLAP={-1:[(-1.12,-.55,-1.0),(-.62,-1.02,-.72),(-.30,-1.14,-.56)],1:[(1.12,-.55,-1.0),(.62,-1.02,-.72),(.30,-1.14,-.56)]}
def parts(k,l='glad'):
    f=FOLK[k]; o=[]
    for p in f['layers']:
        if p[0]=='*face': o+=face(l,f['eyes'],f['brows'],f['lash'])
        else: o.append((p[0],p[1],p[2]) if len(p)>2 else (p[0],p[1]) if p[1] else p[0])
    return o
def back(k): return [(p[0],p[1],p[2]) if len(p)>2 else (p[0],p[1]) if p[1] else p[0] for p in FOLK[k]['back']]
KIDS=('mia','max','zoe')
def folk(k,at,yaw=0,arms=None,l='glad',s=None,**o): return person(k,parts(k,l),at,s or (.63 if k in KIDS else .84 if FOLK[k]['age']=='old' else .88),yaw,arms,**o)
def chef(at,yaw=0,arms=None,l='glad',s=.88,**o): return person('master',master(l),at,s,yaw,arms,**o)
def check(*skip):
    n=[k for k in SEEN if k not in ('back',)]; clash(*[(a,b) for i,a in enumerate(n) for b in n[i+1:] if not {a,b}&set(skip) and not (a in LAND and b in LAND)])
LAND={'shop','room','things','table','land','lamp','lights','cookies'}
def give(root,k,c,name,side=1,s=.38): hold_(root,(side*.72,-1.15,-.66),k,c,s,name,lift=.12)
def day(sky=1): set_(); world('#ffffff','#efcfb2',.55); area((-9,-16,15),(0,-2,-1),4200,3.2,'#ffe6bd'); area((9,-14,6),(0,0,0),700,7,'#ffe9dc')
def night(): set_(); world('#6a78c4','#a0769c',.50); area((-9,-16,15),(0,-2,-1),1500,3.2,'#b9c3ff'); area((9,-14,6),(0,0,0),420,7,'#ffc5b0')
def cam(tall=14.4,x=0,z=1.35): eye((x,-34,5.6),(x,0,z),tall)
def sky(c,e=.4): box(mat(c,1,emit=e),(0,20.5,8),(60,.2,40),0)
def lamp(x,y,on=1):
    m_=mat('#3a3f5c',.4,.4); cyl(m_,(x,y,GROUND+.145),.30,.28,.05); tube(m_,[(x,y,GROUND+.2),(x,y,2.6)],.085); lathe(m_,[(0,.50),(.12,.48),(.55,.06),(.50,.04),(0,.10)],(x,y,3.25)); lathe(mat('#ffe2a0',.4,emit=5*on),[(0,0),(.24,.02),(.42,.62),(0,.62)],(x,y,2.65))
    if on: point((x,y-1,2.7),420,.3,'#ffc070')
def bulbs(a,b,sag=.9,n=9,z0=0,cols=('#ffd86b','#ff8fa8','#8fd8ff','#a8e87a')):
    P_=[np.array(a)*(1-t)+np.array(b)*t-np.array((0,0,sag*4*t*(1-t))) for t in np.linspace(0,1,n*2+1)]; tube(mat('#5a3a2c',.6),[tuple(p) for p in P_],.03)
    for i,p in enumerate(P_[1::2]): sphere(mat(cols[i%len(cols)],.4,emit=3.2),(p[0],p[1],p[2]-.17),.16)
def flags(a,b,sag=.7,n=10):
    P_=[np.array(a)*(1-t)+np.array(b)*t-np.array((0,0,sag*4*t*(1-t))) for t in np.linspace(0,1,n*2+1)]; tube(mat('#fffaf0',.6),[tuple(p) for p in P_],.03)
    for i,p in enumerate(P_[1::2]): shape2d(mat(('#ee5f7c','#ffd23f','#58b368','#4a90d9','#f79646')[i%5],.7),[(-.30,0),(.30,0),(0,-.62)],.03,.01,(p[0],p[1],p[2]),(math.pi/2,0,0))
def neighbour(x,wallc,aw,door,kind,night_=0):
    """another shop of the street, x = its middle"""
    wl=brick(wallc); trim=mat('#fffaf0',.45); c1=mat(aw,.4,coat=.5); dr=mat(door,.4,coat=.5); glass=mat('#ffe6b0' if kind else '#8fd0ee',.15,coat=1,emit=.55); wood=mat('#c98544',.6,bump=('wood',1,.12)); gold=mat('#e9b13a',.25,1)
    box(wl,(x,1.2,2.6),(10.4,2,13),.15); box(dr,(x,.9,9.3),(11.0,2.8,.6),.2); box(trim,(x,.1,8.85),(10.7,.5,.3),.1)
    for q in (-3,0,3): box(trim,(x+q,.15,7.0),(1.9,.2,2.5),.08); box(mat('#8fd0ee',.2,coat=1),(x+q,.05,7.0),(1.55,.12,2.15),.05); box(trim,(x+q,0,7.0),(.1,.12,2.2),.03); box(dr,(x+q,-.1,5.65),(2.0,.5,.35),.08)
    box(trim,(x+1.75,.12,-.6),(6.2,.25,5.0),.12); box(glass,(x+1.75,.0,-.6),(5.7,.12,4.5),.05); box(trim,(x+1.75,-.06,-.6),(.14,.12,4.5),.04); box(wood,(x+1.75,-.35,-3.15),(6.5,.9,.3),.08); box(dr,(x-3.35,.1,-.75),(2.9,.35,6.4),.12); box(glass,(x-3.35,-.06,.2),(2.0,.12,3.7),.05); cyl(gold,(x-4.5,-.3,-1.2),.08,.9,.03)
    for i in range(11): c=c1 if i%2==0 else trim; q=x-4.75+i*.95; box(c,(q,-1.15,3.05),(.95,3.0,.16),.05,(math.radians(24),0,0)); cyl(c,(q,-2.52,2.32),.475,.14,.05,(math.pi/2,0,0))
    e=empty((x,-.15,4.55),(math.radians(4),0,0)); box(wood,(0,0,0),(4.6,.35,1.5),.3,parent=e); w=empty((0,-.22,0),(math.pi/2,0,0),.62,e)
    q=np.random.default_rng(4)
    if kind=='flowers':
        for u in (-1.7,0,1.7): slab(mat(('#ff8fb4','#ffd23f','#b68af0')[int(u/1.7)+1],.4,coat=.5),affinity.scale(centre('flower',outline('flower')),.62,.62,origin=(0,0)),0,.2,.06,empty((u,0,0),(0,0,0),1,w)); sphere(mat('#fffaf0',.4),(u,0,.2),(.2,.2,.08),parent=w)
        for i in range(4): bucket(x-.5+i*1.5,-.35,-2.98,('#ff8fb4','#ffd23f','#ffffff','#b68af0')[i],.62)
    else:
        for u in (-1.75,-.6,.6,1.75): box(mat(('#e8505b','#4a90d9','#58b368','#ffc93e')[int(u*1.3+3)%4],.5,coat=.4),(u,0,.12),(.62,1.4,.24),.05,(0,0,.08*u),w)
        for r in range(3):
            box(wood,(x+1.75,-.22,-2.0+r*1.35),(5.5,.35,.10),.03); X=x-.85
            while X<x+4.35: b=q.uniform(.16,.30); h=q.uniform(.75,1.05); box(mat(('#e8505b','#4a90d9','#58b368','#ffc93e','#8f6bb8','#fbf3e4','#2fa7a0')[q.integers(7)],.6),(X+b/2,-.24,-1.94+r*1.35+h/2),(b,.26,h),.03); X+=b+.02
def bucket(x,y,z,c,k=1):
    lathe(mat('#9fc7d8',.35,.3),[(0,0),(.40*k,0),(.56*k,.95*k),(.50*k,.95*k),(0,.85*k)],(x,y,z)); q=np.random.default_rng(int(abs(x*7+y*3))+1)
    for i in range(9):
        a=i*2.4; r=.42*k*math.sqrt((i+.5)/9); p=(x+r*math.cos(a),y+r*math.sin(a),z+(1.45+q.uniform(-.1,.25))*k); tube(mat('#5fae58',.8),[(x+r*.5*math.cos(a),y+r*.5*math.sin(a),z+.8*k),p],.035*k); [sphere(mat(c,.6),(p[0]+.15*k*math.cos(t),p[1]-.03,p[2]+.15*k*math.sin(t)),(.105*k,.06*k,.105*k)) for t in np.arange(5)*1.257]; sphere(mat('#ffc93e' if c!='#ffd23f' else '#a8622a',.6),(p[0],p[1]-.09*k,p[2]),.08*k)
def ground(night_=0):
    box(mat('#6f7296' if night_ else '#c9a88d',.9),(0,-14,-4.06),(80,34,.3),0); q=np.random.default_rng(5); [box(mat((('#8d8fb0','#8487aa','#9698b8') if night_ else ('#f3dfca','#ecd3ba','#f7e6d3'))[q.integers(3)],.8),(x+(j%2)*.9,-.95-j*1.5,-3.96),(1.76,1.46,.12),.05) for j in range(12) for x in np.arange(-15.3,15.4,1.8)]
def bakery(night_=0,sk=None):
    """the front of tale.py; at night with its lights on"""
    front(0)
    if sk: sky(sk,.5)
def table(x0,x1,y=-6.0,top=-1.55,cloth='#fffaf0'):
    W_=x1-x0; box(mat(cloth,.8),((x0+x1)/2,y,top-.10),(W_,2.1,.20),.08); box(mat(cloth,.85),((x0+x1)/2,y-1.02,top-.62),(W_-.04,.08,1.0),.03); [box(mat('#ee5f7c',.8),((x0+x1)/2,y-1.07,top-.28-.44*i),(W_-.04,.03,.16),.01) for i in (0,1)]
    [box(mat('#c98544',.6),(x,yy,(top-.2+GROUND)/2),(.24,.24,top-.2-GROUND),.03) for x in (x0+.35,x1-.35) for yy in (y-.75,y+.75)]; return top
def plate(x,y,z,ks,s=.34):
    lathe(mat('#ffffff',.3,coat=.8),[(0,0),(.45,0),(.80,.07),(.84,.14),(.78,.12),(0,.06)],(x,y,z))
    for i,(k,c) in enumerate(ks): stand(k,c,(x+(i-(len(ks)-1)/2)*.52,y+.05,z+.10),s,'cookies')
PINK,YEL,LILA,CREAM,CHOC,BLUE='#ff6fa5','#ffc93e','#8f9bff','#fffaf0','#7a4326','#54aef2'
# ---------- chapter 1: the lights ----------
def lamps():
    night(); note('shop',new(lambda:bakery(1,'#565fae'))); note('lamp',new(lambda:lamp(-4.0,-3.6))); note('lamp',new(lambda:lamp(4.6,-3.6)))
    chef((.6,-4.4),-4,WAVEL); folk('henry',(3.0,-6.0),-14); folk('mia',(-1.75,-5.4),12,HOLD); cam(); check(); render('s_01.png')
def florist():
    day(); note('shop',new(lambda:(box(mat('#a9e0f7',1,emit=.55),(0,22,8),(80,.2,40),0),neighbour(0,'#d8efd0','#58b368','#3f8f5a','flowers'),ground())))
    note('land',new(lambda:[bucket(x,y,GROUND+.02,c,1.0) for x,y,c in ((-1.3,-2.5,'#ff8fb4'),(.35,-2.6,'#ffd23f'),(2.0,-2.5,'#b68af0'),(3.7,-2.6,'#ffffff'))]))
    a=folk('rose',(-2.55,-5.0),10,HOLD); give(a,'flower',PINK,'c1'); folk('max',(.9,-6.4),-10,WAVE); cam(); check(); render('s_02.png')
def park():
    day(); note('land',new(lambda:(box(mat('#a9e0f7',1,emit=.55),(0,40,10),(120,.2,60),0),box(mat('#a8d98a',.95),(0,4,-4.05),(80,60,.3),0),stall.houses(30,1.2,GROUND,x0=-15,n=8),tree(-4.6,3.5,1.25),tree(4.9,5,1.35,'#8fcf72'),london.tower(.25,37,GROUND,1.02),london.phonebox(4.6,-.4,GROUND,1.0),blob([((x,-1.5+.5*math.sin(x),-3.93),(1.6,1.1,.05)) for x in np.arange(-12,13,1.6)],mat('#f0d9b8',.9),.06,4))))
    def bench():
        w=mat('#d98a4a',.55,bump=('wood',1,.1)); g=mat('#3f8f5a',.5,.2)
        for i in range(3): box(w,(-1.0,-1.75-.32*i,-2.72),(4.6,.27,.13),.04)
        for i in range(3): box(w,(-1.0,-1.25+.05*i,-2.15+.36*i),(4.6,.11,.29),.04)
        for x in (-2.9,.9): box(g,(x,-2.0,-3.33),(.16,.9,1.1),.04); box(g,(x,-1.15,-2.5),(.16,.14,2.4),.04)
    note('things',new(bench)); m_=folk('ben',(2.75,-3.0),-16,WAVEL)
    h=spot(m_,(-1.62,-.26,.62)); note('hammer',new(lambda:(tube(mat('#c98544',.6),[(h.x,h.y-.18,h.z-.25),(h.x,h.y-.18,h.z+.95)],.07),box(mat('#8c97a8',.3,.7),(h.x,h.y-.18,h.z+1.0),(.62,.24,.26),.05))))
    folk('mia',(-2.6,-4.6),16,UP); folk('max',(.35,-5.0),-14,WAVE); note('ball',new(lambda:sphere(mat('#ffc93e',.4,coat=.6),(-1.05,-6.0,GROUND+.12+.5),.5)))
    cam(13.6,0,.9); check('hammer'); render('s_03.png')
def dinner():
    night(); note('shop',new(lambda:bakery(1,'#4b549f'))); note('lights',new(lambda:(bulbs((-7,-2.9,5.4),(7,-2.9,5.6),1.0,11),bulbs((-7,-5.2,6.7),(7,-5.2,6.2),1.1,11))))
    t=[0]
    note('table',new(lambda:t.__setitem__(0,table(-4.7,4.7,-7.4)))); point((0,-7.6,3.6),700,1.5,'#ffcf90')
    folk('arthur',(-4.1,-5.0),8,CLAP); folk('anna',(-1.55,-4.9),4,CLAP); chef((1.35,-4.9),-4,WAVEL); folk('walter',(4.0,-5.0),-8,CLAP)
    for x,ks in ((-2.9,(('heart',PINK),('star',YEL))),(0,(('flower',CREAM),('moon',LILA))),(2.9,(('star',YEL),('heart',CHOC)))): note('things',new(lambda:plate(x,-7.5,t[0],ks)))
    cam(15.8,0,1.7); check('things','cookies'); render('s_04.png')
# ---------- chapter 2: the neighbours ----------
def books():
    day(); note('shop',new(lambda:(box(mat('#a9e0f7',1,emit=.55),(0,22,8),(80,.2,40),0),neighbour(0,'#cfc4f2','#4a90d9','#3b5b85','books'),ground())))
    def st():
        q=np.random.default_rng(8)
        for x,y,n in ((2.5,-2.7,6),(3.8,-2.7,4)):
            for i in range(n): box(mat(('#e8505b','#ffc93e','#58b368','#8f6bb8')[(i+int(x))%4],.6),(x+q.uniform(-.08,.08),y,GROUND+.03+.15+i*.29),(1.1,.85,.27),.04,(0,0,q.uniform(-.2,.2)))
    note('things',new(st)); folk('arthur',(-2.5,-4.9),10,WAVEL); a=folk('zoe',(.9,-6.0),-8,CLAP)
    h=spot(a,(0,-1.24,-.46)); note('book',new(lambda:box(mat('#e8505b',.5,coat=.4),(h.x,h.y-.02,h.z+.18),(.62,.12,.80),.03,(math.radians(-14),0,0)))); cam(); check('book'); render('s_05.png')
def post():
    day(); note('shop',new(lambda:bakery())); r=mat('#2fa7a0',.35,coat=.7); k_=mat('#3a3f52',.6)
    def bike():
        y=-6.7; Z=GROUND+.03
        for x in (-.4,3.0): torus(k_,(x,y,Z+.93),.84,.09,(math.pi/2,0,0)); [tube(mat('#cfd6dd',.4,.4),[(x-.8*math.cos(a),y,Z+.93-.8*math.sin(a)),(x+.8*math.cos(a),y,Z+.93+.8*math.sin(a))],.015) for a in np.arange(5)*.628]
        for p in ([(-.4,y,Z+.93),(1.1,y,Z+.95),(2.4,y,Z+2.1),(.55,y,Z+2.15),(1.1,y,Z+.95)],[(-.4,y,Z+.93),(.55,y,Z+2.15),(.45,y,Z+2.5)],[(3.0,y,Z+.93),(2.35,y,Z+2.45)]): tube(r,p,.085)
        tube(k_,[(2.35,y-.55,Z+2.55),(2.35,y,Z+2.5),(2.35,y+.55,Z+2.55)],.07); blob([((.45,y,Z+2.6),(.42,.24,.13)),((.75,y,Z+2.6),(.24,.13,.10))],k_,.03,4)
        for q in (-.3,.3): tube(k_,[(2.46,y+q*.3,Z+2.18),(2.6,y+q,Z+2.18),(3.45,y+q,Z+2.18)],.05); tube(k_,[(3.0,y+q*.6,Z+.93),(3.36,y+q,Z+2.18)],.04) # the rack that carries the box
        box(mat('#d9a066',.8),(2.99,y,Z+2.55),(.95,.95,.65),.08); [box(mat(c,.7),(2.79+i*.2,y-.05*i,Z+2.98),(.10,.62,.42),.02,(0,.12*i-.1,0)) for i,c in enumerate(('#fffaf0','#ffd9e4','#d9efff'))]
    note('things',new(bike)); a=folk('henry',(.6,-4.6),-6,HOLD); h=spot(a,(.72,-1.15,-.66)); note('letter',new(lambda:(box(mat('#fffaf0',.7),(h.x+.02,h.y-.12,h.z+.38),(.95,.05,.62),.02,(math.radians(-10),0,.05)),box(mat('#e8505b',.5),(h.x+.02,h.y-.16,h.z+.38),(.2,.03,.2),.05,(math.radians(-10),0,.05)))))
    chef((-2.5,-4.7),12,CLAP); note('things',new(lambda:london.postbox(4.15,-3.0,GROUND+.03,1.22))); cam(); check('letter'); render('s_06.png')
def kitchen(old=0,table_=1):
    """the room of the first cookie (tale.first), as a place for other scenes"""
    set_(); world('#ffffff','#f3dcc2',.55); area((-7,-9,10),(0,0,0),1700,3.5,'#ffe6bd'); area((7,-9,4),(0,0,0),420,6,'#ffe4d6'); blue=mat('#a5dcf2',.75); red=mat('#e2333b',.35,coat=.6); wood=mat('#d99a5c',.5,bump=('wood',.8,.10)); trim=mat('#fffaf0',.4,coat=.3)
    def room_():
        box(blue,(0,6.2,3),(30,.4,20),.004); box(trim,(0,5.9,-1.4),(30,.3,.2),.05); [box(mat('#c6ebf8',.7),(x,5.93,-2.7),(.74,.14,2.4),.04) for x in np.arange(-12,12.1,.8)]; [box(mat('#fff3e2' if (i+j)%2 else '#f6b9ad',.4,coat=.4),((i+.5)*1.9,-10+(j+.5)*1.9,-4.0),(1.88,1.88,.2),.02) for i in range(-6,6) for j in range(9)]
    note('room',new(room_)); return blue,red,wood,trim
def win(red,x,sk,w=3.6,h=3.8,z=2.9): box(red,(x,5.9,z),(w,.5,h),.12); box(mat(sk,.9,emit=.8),(x,5.66,z),(w-.6,.1,h-.6),.02); box(red,(x,5.6,z),(.16,.14,h-.5),.04); box(red,(x,5.6,z),(w-.5,.12,.16),.04)
def oven(red,trim,x=3.9): gold=mat('#e9b13a',.25,1); box(red,(x,4.2,-.9),(3.9,2.6,6.0),.45); box(trim,(x,2.84,-.75),(3.1,.2,2.5),.25); box(mat('#ff9a2a',.3,emit=.9),(x,2.72,-.6),(2.3,.12,1.4),.2); tube(gold,[(x-1,2.55,.55),(x,2.35,.55),(x+1,2.55,.55)],.09); [cyl(gold,(x-.9+i*.6,2.84,1.35),.17,.2,.05,(math.pi/2,0,0)) for i in range(4)]; point((x,1.8,-.5),45,.5,'#ff9a3a')
def shelf(wood,x=-3.7,z=4.1): box(wood,(x,5.4,z),(4.6,1.2,.16),.05); [ (cyl(mat(c,.35,coat=.8),(x-1.7+i*.86,5.4,z+.48),.34,.80,.10),cyl(mat('#fff8ec',.4),(x-1.7+i*.86,5.4,z+.96),.36,.16,.05)) for i,c in enumerate(('#ee5f7c','#ffd23f','#7cc66a','#8f9bff','#f79646'))]
def rain():
    blue,red,wood,trim=kitchen()
    def more():
        win(red,-1.9,'#7f95b8',5.6,4.4,3.1); q=np.random.default_rng(2); [tube(mat('#dcecff',.2,emit=.5),[(x,5.55,z),(x-.10,5.55,z-.38)],.022) for x,z in zip(q.uniform(-4.2,.5,46),q.uniform(1.6,5.0,46))]; oven(red,trim)
        # umbrellas in their stand
        cyl(mat('#8a5a34',.6),(-3.85,-1.6,-3.35),.52,1.0,.06); [ (tube(mat(c,.6),[(-3.85+dx,-1.6+dy,-3.6),(-3.85+dx*1.5,-1.6+dy*1.5,-1.35)],.13,taper=[.4,1]),tube(mat('#7a4320',.5),[(-3.85+dx*1.5,-1.6+dy*1.5,-1.4),(-3.85+dx*1.7,-1.6+dy*1.7,-.75),(-3.65+dx*1.7,-1.6+dy*1.7,-.62)],.05)) for c,dx,dy in (('#e8505b',-.2,.05),('#ffc93e',.2,.12),('#4a90d9',.02,-.2))]
        cyl(trim,(.3,-2.9,-1.75),1.35,.18,.07); cyl(red,(.3,-2.9,-1.86),1.39,.08,.03); cyl(trim,(.3,-2.9,-2.8),.14,1.95,.03); lathe(trim,[(0,0),(.8,0),(.7,.12),(.14,.24),(0,.24)],(.3,-2.9,-3.9))
        for x in (-.45,.95): cyl(mat('#fffaf0',.3,coat=.8),(x,-3.3,-1.48),.26,.36,.06); tube(mat('#ffffff',.9,emit=.3),[(x,-3.3,-1.15),(x+.10,-3.3,-.95),(x-.06,-3.3,-.72),(x+.05,-3.3,-.5)],.045,taper=[.4,1,1,.2])
        plate(.25,-2.6,-1.66,(('heart',PINK),('star',YEL)),.30)
    note('things',new(more)); a=folk('anna',(-2.15,-.6),14,CLAP); folk('walter',(2.7,-.9),-16,CLAP); b=folk('mia',(.3,.55),0,WAVE,s=.80)
    h=spot(a,(0,-1.24,-.46)); note('wool',new(lambda:(sphere(mat('#e8505b',.95),(h.x+.05,h.y-.12,h.z+.10),.30),[tube(mat('#f7a0a8',.9),[(h.x+.05+.31*math.cos(t+u),h.y-.12-.2,h.z+.10+.24*math.sin(t+u)) for t in np.linspace(0,1.6,6)],.02) for u in (0,1.5,3)]))); eye((0,-24,4.6),(0,0,.55),12.8); check('wool','cookies'); render('s_07.png')
def music():
    day(); note('shop',new(lambda:neighbour(0,'#cfc4f2','#4a90d9','#3b5b85','books'))); note('land',new(lambda:(ground(),box(mat('#a9e0f7',1,emit=.55),(0,22,8),(80,.2,40),0)))); note('lights',new(lambda:flags((-7,-2.9,5.3),(7,-2.9,5.0),.8,12)))
    a=folk('ruby',(-.15,-4.3),0,{1:[(1.10,-.35,-1.0),(.72,-1.02,-1.30),(.30,-1.42,-1.36)],-1:[(-1.26,-.35,-.72),(-1.42,-1.05,-.62),(-1.52,-1.36,-.40)]})
    def guitar():
        w=mat('#d98a3a',.35,coat=.8,bump=('wood',1.5,.05)); q=empty((-.15,-5.48,-1.45),(math.pi/2,0,0),.80); g=empty((0,0,0),(0,0,math.radians(152)),1,q)
        slab(w,unary_union([Point(-.62,0).buffer(.72,40),Point(.38,0).buffer(.56,40),sbox(-.6,-.42,.4,.42)]).buffer(-.05).buffer(.05),-.17,.17,.06,g); cyl(mat('#4a2212',.5),(.02,0,.18),.21,.04,.01,parent=g); box(mat('#7a4320',.5),(1.75,0,.14),(2.0,.22,.12),.03,parent=g); box(mat('#5a2c14',.5),(2.95,0,.12),(.5,.36,.12),.04,parent=g); box(mat('#5a2c14',.5),(-.72,0,.19),(.12,.5,.05),.02,parent=g); [tube(mat('#fff6d8',.3,.5),[(-.72,.03*i,.235),(2.8,.03*i,.215)],.008,parent=g) for i in (-2,-1,1,2)]
    note('guitar',new(guitar)); folk('max',(-3.1,-6.0),18,CLAP); folk('lin',(2.95,-5.0),-14,CLAP)
    q=np.random.default_rng(3); note('notes',new(lambda:[(sphere(mat(c,.4,coat=.5),(x,-5.4,z),(.20,.08,.15),(0,.3,0)),tube(mat(c,.4),[(x+.17,-5.4,z),(x+.17,-5.4,z+.68),(x+.42,-5.4,z+.52)],.04)) for x,z,c in ((-1.9,1.5,'#ee5f7c'),(1.45,1.75,'#4a90d9'),(1.85,.75,'#ffc93e'))])); cam(); check('guitar','notes'); render('s_08.png')
# ---------- chapter 3: the lost recipe ----------
def chest():
    s=reset(1000,1400,int(os.environ.get('SPP','44')),False); s.view_settings.look='None'; light(1.0); W_=mat('#c08a58',.6,bump=('wood',.7,.14)); SEEN.clear()
    for i in range(7): box(W_,(-7.2+i*2.4,0,-.2),(2.36,24,.3),.04)
    old=mat('#8a5230',.55,bump=('wood',1.2,.16)); gold=mat('#e9b13a',.3,1); q=empty((-.1,3.2,0),(0,0,math.radians(-4)))
    box(old,(0,0,.12),(7.2,4.4,.2),.05,parent=q); [box(old,(x,0,.75),(.26,4.4,1.4),.05,parent=q) for x in (-3.5,3.5)]; [box(old,(0,y,.75),(7.2,.26,1.4),.05,parent=q) for y in (-2.1,2.1)]; [box(gold,(x,y,.80),(.55,.55,1.36),.06,parent=q) for x in (-3.42,3.42) for y in (-2.02,2.02)]
    box(mat('#b9d3a8',.95),(0,0,.24),(6.7,3.9,.06),.02,parent=q)
    p=empty((-1.75,.15,.32),(0,0,math.radians(10)),.72,q); slab(mat('#e08a4a',.35,.3),centre('heart',outline('heart')).buffer(.06).difference(centre('heart',outline('heart')).buffer(-.06)),0,.6,.03,p)
    p=empty((.55,-.2,.32),(0,0,math.radians(-14)),.62,q); slab(mat('#c9d3da',.3,.7),centre('star',outline('star')).buffer(.06).difference(centre('star',outline('star')).buffer(-.06)),0,.6,.03,p)
    e=empty((2.5,.1,.5),(0,0,math.radians(75)),1,q); cyl(W_,(0,0,0),.24,1.7,.06,(0,math.pi/2,0),e); [cyl(mat('#b9342f',.5),(s_*1.12,0,0),.10,.5,.05,(0,math.pi/2,0),e) for s_ in (-1,1)]
    b=empty((-.3,-2.9,0),(0,0,math.radians(6))); box(mat('#a83a48',.6),(0,0,.12),(6.4,4.5,.18),.10,parent=b)
    for s_ in (-1,1): box(mat('#fff3da',.85),(s_*1.52,0,.30),(2.98,4.15,.22),.05,parent=b)
    ink=mat('#7a4a34',.8)
    for i in range(6): tube(ink,[(.42+2.1*t*(1 if i%3 else .8),1.45-.42*i-.55*(i>2)*0+.03*math.sin(t*28+i),.425) for t in np.linspace(0,1,40)],.022,parent=b)
    p=empty((-1.5,.35,.42),(0,0,math.radians(5)),.80,b); slab(mat('#e2849a',.8),centre('heart',outline('heart')).buffer(-.02),0,.03,.01,p); slab(mat('#fff3da',.85),centre('heart',outline('heart')).buffer(-.13),.03,.045,.005,p); [tube(ink,[(-2.4+1.8*t,-1.35-.36*i+.03*math.sin(t*22),.425) for t in np.linspace(0,1,36)],.022,parent=b) for i in range(2)]
    tube(mat('#4a90d9',.6),[(0,2.05,.42),(.05,.5,.44),(-.02,-1.6,.44),(.12,-2.9,.14),(.0,-3.5,.10)],.07,parent=b); r=np.random.default_rng(2); [sphere(mat('#fffdf8',.95),(r.uniform(-4,4),r.uniform(-7,-5.4),.0),(.10,.10,.02),seg=10) for _ in range(26)]
    camera((0,-9,20),(0,-.7,0),ortho=12.6); render('s_09.png')
def gran():
    blue,red,wood,trim=kitchen(); 
    def more(): win(red,-3.7,'#ffe9b8'); oven(red,trim); shelf(wood,2.2,4.6); box(wood,(0,-1.2,-1.58),(8.4,3.6,.32),.12); [box(trim,(x,y,-2.82),(.4,.4,2.15),.06) for x in (-3.8,3.8) for y in (-2.6,.2)]; cyl(mat('#f08a9a',.7),(1.9,1.75,-2.45),.92,.26,.1); [cyl(wood,(1.9+u*.55,1.75+v*.55,-3.24),.09,1.32,.02) for u in (-1,1) for v in (-1,1)]
    note('things',new(more)); note('dough',new(lambda:blob([((-.1+.7*math.cos(a),-1.75+.5*math.sin(a),-1.32),(.5,.4,.14)) for a in np.arange(10)*.628]+[((-.1,-1.75,-1.32),(.8,.6,.14))],mat('#efc27e',.6,sss=.1),.035,8))); stand('heart',PINK,(-2.6,-2.0,-1.42),.42,'cookies')
    person('gran',[('l_skirt','#5b6fa8'),('l_shoes','#7a3b30'),('hands',SK),('blouse','#e9b8c4'),('skinb',SK),'x_cheek','x_old']+face('glad','#3f7fc0','#cfc8c2',True)+[('h_bun','#e4ddd6')],(-1.6,2.05),.92,6,TABLE,nod=5,look=10)
    person('boy',[('l_pants','#6b4a36'),('l_shoes','#4a322a'),('hands',SK),('shirt','#fbf3e4'),('skin',SK),'x_cheek','x_freck']+face('glad','#3f7fc0','#a87838')+[('h_quiff','#d9a850')],(1.9,1.72),.66,-10,{1:TABLE[1],-1:WAVEL[-1]},look=-8,ground=-2.315); eye((0,-24,4.6),(0,0,.55),12.8); check('dough','cookies'); render('s_10.png')
def school():
    set_(); world('#ffffff','#f3dcc2',.58); area((-7,-9,10),(0,0,0),1700,3.5,'#ffe6bd'); area((7,-9,4),(0,0,0),420,6,'#ffe4d6'); wood=mat('#d99a5c',.5,bump=('wood',.8,.10)); trim=mat('#fffaf0',.4,coat=.3)
    def room_():
        box(mat('#ffe3a8',.8),(0,6.2,3),(30,.4,20),.004); box(mat('#f5c98a',.7),(0,5.95,-2.6),(30,.2,2.7),.02); box(trim,(0,5.85,-1.2),(30,.3,.2),.05); [box(mat(('#e2b07a','#dba770','#e8b984')[(i*3)%3],.6,bump=('wood',.6,.08)),(-12+i*1.6,-2,-4.0),(1.56,20,.2),.02) for i in range(16)]
        box(wood,(0,5.85,2.9),(8.4,.3,4.4),.1); box(mat('#3f7a5e',.9),(0,5.68,2.9),(7.8,.1,3.8),.03); ch=mat('#f6fff6',.95)
        for x,k in ((-2.4,'heart'),(0,'star'),(2.4,'flower')): p=[(x+a*.62,5.6,3.3-b*.62) for a,b in centre(k,outline(k)).exterior.coords]; tube(ch,p,.045)
        for x,w in ((-2.4,1.5),(0,1.7),(2.4,1.3)): tube(ch,[(x-w/2+w*t,5.6,1.75+.07*math.sin(t*26)) for t in np.linspace(0,1,40)],.035)
        [box(mat(c,.8),(x,5.8,6.2),(1.1,.06,1.3),.03,(0,r_,0)) for x,c,r_ in ((-4,'#ffb3c6',.05),(-2.6,'#bfe3ff',-.06),(2.6,'#c9f0b8',.04),(4,'#ffe08a',-.05))]
    note('room',new(room_)); note('table',new(lambda:(box(trim,(0,-1.6,-2.05),(8.6,2.8,.26),.1),[box(mat('#4a90d9',.5),(x,y,-3.05),(.28,.28,1.76),.05) for x in (-3.9,3.9) for y in (-2.6,-.6)])))
    folk('lin',(-3.35,2.7),10,CLAP); chef((3.3,2.8),-10,WAVE)
    for k,x,yw,a in (('mia',-1.95,4,CLAP),('zoe',.0,0,CLAP),('max',1.95,-6,CLAP)): folk(k,(x,1.0),yw,a,s=.64)
    def th(): 
        blob([((.1+.9*math.cos(a),-1.7+.5*math.sin(a),-1.83),(.5,.4,.12)) for a in np.arange(10)*.628]+[((.1,-1.7,-1.83),(1.0,.6,.12))],mat('#ff9fb4',.6,sss=.1),.035,8); r=np.random.default_rng(1); [sphere(mat('#fffdf8',.95),(r.uniform(-3.8,3.8),r.uniform(-2.8,-.6),-1.915),(.05,.05,.012),seg=10) for _ in range(50)]
    note('dough',new(th)); [stand(k,c,(x,-2.4,-1.92),.36,'cookies') for k,c,x in (('flower',YEL,-3.3),('heart',PINK,-2.3),('star',BLUE,2.7),('fish',CREAM,3.5))]; eye((0,-24,4.6),(0,0,.55),12.8); check('dough','cookies'); render('s_11.png')
def birthday():
    blue,red,wood,trim=kitchen()
    def more(): win(red,-3.7,'#ffd9a0'); win(red,3.7,'#ffd9a0'); flags((-6,4.8,6.6),(6,4.8,6.6),.8,12); box(trim,(0,-1.4,-1.58),(8.4,3.0,.28),.12); box(mat('#ee5f7c',.6),(0,-2.92,-1.9),(8.2,.08,.55),.03); [box(wood,(x,y,-2.8),(.36,.36,2.18),.06) for x in (-3.8,3.8) for y in (-2.5,-.3)]
    note('things',new(more)); T_=-1.44
    def tower():
        lathe(mat('#ffffff',.3,coat=.8),[(0,0),(.6,0),(.2,.10),(.2,.34),(1.35,.42),(1.4,.52),(1.32,.50),(0,.46)],(0,-1.9,T_))
        for i,r_ in enumerate((1.02,.78,.54)): b=affinity.scale(Point(0,0).buffer(1,64),r_,r_); solid(bakedm(),b,.30,.12,empty((0,-1.9,T_+.47+.34*i))); slab(ice((PINK,CREAM,YEL)[i]),b.buffer(-.09),.26,.35,.05,empty((0,-1.9,T_+.47+.34*i)))
        z=T_+.47+.34*2+.33; cyl(mat('#fffaf0',.5),(0,-1.9,z+.28),.07,.56,.02); sphere(mat('#ffc04a',.4,emit=9),(0,-1.9,z+.70),(.08,.08,.16)); point((0,-2.6,z+.9),60,.2,'#ffb85a')
    note('cake',new(tower)); chef((0,.95),0,CLAP); folk('rose',(-3.0,1.35),10,CLAP); folk('henry',(2.95,1.05),-10,WAVE)
    [stand(k,c,(x,-2.1,T_),.42,'cookies') for k,c,x in (('heart',PINK,-3.0),('star',YEL,-1.95),('flower',CREAM,1.95),('bear',CHOC,3.0))]; eye((0,-24,4.6),(0,0,.55),12.8); check('cake','cookies'); render('s_12.png')
# ---------- chapter 4: the feast ----------
def ladder(x,y,h):
    w=mat('#e0a35c',.6); [tube(w,[(x+s_*.62,y-.55,GROUND+.05),(x+s_*.42,y+.75,h)],.09) for s_ in (-1,1)]; [tube(w,[(x-.60+.2*t,y-.55+1.3*t,GROUND+.05+(h-GROUND)*t),(x+.60-.2*t,y-.55+1.3*t,GROUND+.05+(h-GROUND)*t)],.07) for t in np.linspace(.12,.92,7)]
def ready_():
    day(); note('shop',new(lambda:bakery())); note('lights',new(lambda:(flags((-7,-3.0,5.0),(7,-3.0,5.4),.7,13),flags((-7,-4.6,6.5),(7,-4.6,6.1),.8,13))))
    def easel():
        w=mat('#b9743a',.6); [tube(w,[(x,-6.0,GROUND+.03),(1.05+(x-1.05)*.45,-5.7,.6)],.08) for x in (.2,1.9)]; tube(w,[(1.05,-4.8,GROUND+.03),(1.05,-5.62,.3)],.08); box(w,(1.05,-5.98,-2.15),(2.3,.24,.12),.03); q=empty((1.05,-5.98,-1.05),(math.radians(-8)+math.pi/2,0,0)); box(mat('#fffaf0',.8),(0,0,0),(2.4,2.0,.10),.03,parent=q); slab(mat('#ff7fa5',.6),affinity.scale(centre('heart',outline('heart')),.5,.5,origin=(0,0)),.05,.09,.02,q)
        for i in range(8): a=i*.785; sphere(mat(('#ffd23f','#58b368','#4a90d9')[i%3],.6),(.95*math.cos(a),.78*math.sin(a),.06),(.09,.09,.03),parent=q)
    note('easel',new(easel)); note('ladder',new(lambda:ladder(3.6,-3.6,2.3))); a=folk('sky',(-1.55,-5.2),18,{1:[(1.30,-.35,-.66),(1.66,-.80,-.52),(1.80,-.98,-.42)]}); h=spot(a,(1.80,-.98,-.42)); note('brush',new(lambda:(tube(mat('#c98544',.6),[(h.x-.05,h.y,h.z-.25),(h.x+.12,h.y-.18,h.z+.35)],.04),sphere(mat('#ff7fa5',.6),(h.x+.15,h.y-.20,h.z+.45),(.08,.08,.14)))))
    folk('ben',(4.05,-6.0),-14,WAVEL); folk('zoe',(-3.95,-6.2),12,UP); cam(15.8,0,1.7); check('brush'); render('s_13.png')
def giant():
    day(); note('shop',new(lambda:bakery())); t=[0]; note('table',new(lambda:t.__setitem__(0,table(-4.2,4.2,-6.6,-1.9))))
    def big():
        q=empty((0,-6.30,t[0]+.34),(math.radians(24),0,0),1.36); q2=q; g=centre('heart',outline('heart')); solid(bakedm(),g,.34,.14,q); slab(ice(PINK),g.buffer(-.13),.30,.42,.055,q); r=np.random.default_rng(6); [sphere(mat(('#ffffff','#ffd23f','#8fd8ff')[i%3],.4,coat=.6),(x,y,.43),.055,parent=q) for i,(x,y) in enumerate(zip(r.uniform(-.9,.9,120),r.uniform(-.9,.9,120))) if g.buffer(-.26).contains(Point(x,y))]
        box(mat('#e2333b',.5),(0,-5.72,t[0]+.42),(1.6,.25,.84),.05)
    note('big',new(big)); chef((-2.95,-4.2),10,WAVEL); folk('amara',(.0,-4.1),0,UP,s=.86); folk('walter',(2.95,-4.2),-10,CLAP); [stand(k,c,(x,-7.1,t[0]),.36,'cookies') for k,c,x in (('star',YEL,-3.3),('flower',CREAM,-2.4),('moon',LILA,2.4),('fish',BLUE,3.3))]; cam(); check('big','cookies'); render('s_14.png')
def feast():
    night(); note('shop',new(lambda:bakery(1,'#424b9a'))); note('lights',new(lambda:(bulbs((-9,-2.9,5.2),(9,-2.9,5.4),1.1,14),bulbs((-9,-4.4,6.9),(9,-4.4,6.5),1.2,14),bulbs((-9,-6.0,8.3),(9,-6.0,8.6),1.2,14))))
    def paper():
        for x,z,c in ((-3.7,7.6,'#ff8fa8'),(-1.2,6.0,'#ffd86b'),(1.6,7.4,'#8fd8ff'),(3.9,6.2,'#c9a5ff')): blob([((x,-6.4,z),(.52,.52,.46))],mat(c,.6,emit=2.2),.04,6); [cyl(mat('#e9b13a',.4),(x,-6.4,z+d),.20,.10,.02) for d in (-.46,.46)]; tube(mat('#5a3a2c',.6),[(x,-6.4,z+.5),(x,-6.2,z+3)],.02)
    note('lights',new(paper)); point((0,-9,4),900,2,'#ffcf90')
    folk('rose',(-4.1,-5.0),8,WAVEL); folk('arthur',(-2.1,-3.8),4,CLAP); chef((0,-5.2),0,CLAP); folk('lin',(2.1,-3.8),-4,CLAP); folk('miles',(4.1,-5.0),-8,WAVE); a=folk('mia',(-2.15,-7.4),8,HOLD); give(a,'heart',PINK,'c1',s=.34); folk('max',(0,-7.8),0,UP); b=folk('zoe',(2.15,-7.4),-8,HOLD); give(b,'star',YEL,'c2',s=.34); cam(16.2,0,1.9); check(); render('s_15.png')
def hat():
    set_(); world('#fff3e0','#f3c7a6',.55); area((-12,-12,9),(0,-2,-1),4600,3,'#ffd08a'); area((9,-14,7),(0,0,0),700,7,'#ffd9e4'); note('shop',new(lambda:bakery()))
    person('you',[('l_pants','#3f5f94'),('l_shoes','#8a4a2c'),('hands',KID),('b_torso','#fbf6ec'),('b_head',KID),('b_short','#6b3d20'),'c_hat'],(-1.45,-5.9),.84,0,WAVEL,back=True)
    m_=[('l_pants','#3b3f55'),('l_shoes','#4a322a'),('hands',SK),('shirt','#a9d4f5'),('skinb',SK),('cardi','#c8873f'),'x_cheek','x_old']+face('glad','#3f7fc0','#d5cdc4')+['c_hair',('h_crop','#e4ddd4'),('a_beret','#a83a48')]; person('master',m_,(1.9,-4.2),.88,-8,WAVE); cam(); check(); render('s_16.png')
def again_():
    tale.child=lambda l: parts('zoe',l); tale.render=lambda n: render('s_17.png'); tale.window()
# ---------- after the feast: the way to Rome ----------
def pizza(at,r,rot=(0,0,0),parent=None,seed=1):
    """dough with a brown edge, tomato, cheese, basil: lies flat, looks up"""
    e=empty(at,rot,r,parent); q=np.random.default_rng(seed); C=Point(0,0).buffer(1,64); solid(bakedm(),C,.20,.09,e); torus(bakedm(),(0,0,.16),.86,.14,(0,0,0),e); slab(mat('#e2452f',.4,coat=.5),C.buffer(-.20),.16,.24,.03,e)
    P=[]
    for _ in range(900):
        p=q.uniform(-.7,.7,2)
        if np.hypot(*p)<.62 and len(P)<11 and all(np.hypot(*(p-o))>.30 for o in P): P.append(p)
    for i,p in enumerate(P):
        if i%3<2: blob([((p[0]+.05*math.cos(a),p[1]+.05*math.sin(a),.25),(.13,.12,.045)) for a in (0,2,4)],mat('#fff6df',.45,coat=.4),.02,5,None,e)
        else: [sphere(mat('#3f9a4a',.6),(p[0]+s*.08,p[1],.29),(.12,.065,.025),(0,0,s*.5),e,seg=16) for s in (-1,1)]
    return e
def cypress(x,y,k=1): tube(mat('#8a5a34',.8),[(x,y,GROUND),(x,y,GROUND+1.2*k)],.14*k); blob([((x,y,GROUND+z*k),(r*k,r*k,.95*k)) for z,r in ((1.6,.62),(2.8,.72),(4.0,.62),(5.1,.42),(6.0,.22))],mat('#4f8a4a',.85),.08*k,8)
def pizzeria(dusty=1):
    """the shop in Rome: warm plaster, green shutters, a round oven behind the glass"""
    wl=mat('#f2b36e',.85,bump=('n',2.2,.25)); trim=mat('#fff3df',.5); gr=mat('#4f9a5a',.5,coat=.3); wood=mat('#a5683a',.6,bump=('wood',1,.12)); roof=mat('#c8623c',.7); glass=mat('#ffd9a0',.2,coat=1,emit=.45)
    box(mat('#a9dff7',1,emit=.55),(0,22,8),(80,.2,40),0); box(wl,(0,1.2,2.6),(10.4,2,13),.15); box(roof,(0,.8,9.35),(11.4,3.0,.4),.1); [cyl(roof,(q,-.75,9.35),.30,.8,.05,(math.pi/2,0,0)) for q in np.arange(-5.4,5.5,.6)]
    for s,c in ((-1,'#e58f5e'),(1,'#f6d08a')): box(mat(c,.85),(s*9.6,2.4,3),(7.4,3,13.8),.1)
    for q in (-3,0,3): box(trim,(q,.15,7.0),(1.5,.2,2.5),.08); box(mat('#8fd0ee',.2,coat=1),(q,.05,7.0),(1.2,.12,2.2),.05); [box(gr,(q+s*1.02,-.02,7.0),(.62,.16,2.5),.05) for s in (-1,1)]; [box(mat('#3f8248',.6),(q+s*1.02,-.12,6.05+i*.38),(.48,.05,.08),.02) for s in (-1,1) for i in range(6)]
    # an arch with the oven behind it, and the door
    A_=Polygon([(-2.6,-3.0),(2.6,-3.0),(2.6,.2)]+[(2.6*math.cos(a),.2+1.75*math.sin(a)) for a in np.linspace(0,math.pi,30)]+[(-2.6,.2)]); q=empty((-1.75,.15,0),(math.pi/2,0,0)); slab(trim,A_.buffer(.24),0,.22,.06,q); slab(glass,A_,.10,.26,.03,q)
    o=empty((-1.75,-.12,-2.9),(0,0,0)); blob([((0,.15,.75),(1.55,.22,1.35))],mat('#e6b48c',.8),.05,8,None,o); slab(mat('#7a3d28',.8),affinity.scale(Point(0,0).buffer(1,40),.72,.62),0,.12,.03,empty((0,-.06,.85),(math.pi/2,0,0),1,o)); slab(mat('#3a1c14',.9),affinity.scale(Point(0,0).buffer(1,40),.58,.48),0,.15,.02,empty((0,-.08,.85),(math.pi/2,0,0),1,o)); box(wood,(-1.75,-.35,-3.12),(5.9,.9,.28),.08)
    box(gr,(3.35,.1,-.75),(2.7,.35,6.4),.12); box(glass,(3.35,-.06,.3),(1.8,.12,3.5),.05); cyl(mat('#e9b13a',.25,1),(2.35,-.3,-1.2),.08,.9,.03)
    for i in range(11): c=gr if i%2==0 else trim; u=-4.75+i*.95; box(c,(u,-1.15,3.05),(.95,3.0,.16),.05,(math.radians(24),0,0)); cyl(c,(u,-2.52,2.32),.475,.14,.05,(math.pi/2,0,0))
    e=empty((0,-.15,4.55),(math.radians(4),0,0)); box(wood,(0,0,0),(4.6,.35,1.6),.3,parent=e); [pizza((u,-.2,0),.60,(math.pi/2,0,0),e,i+3) for i,u in enumerate((-1.45,0,1.45))]
    if dusty: d=mat('#e9e2d8',.9); [tube(d,[(x0+dx*t,-.45,z0+dz*t+.25*4*t*(t-1)) for t in np.linspace(0,1,8)],.02) for x0,z0,dx,dz in ((-4.2,1.6,1.3,.3),(-4.3,.9,1.5,1.0))]
    ground(); [ (lathe(mat('#d2794a',.7),[(0,0),(.50,0),(.70,1.05),(.60,1.1),(0,1.0)],(x,-1.3,-3.9)),blob([((x+.4*math.cos(a),-1.3+.3*math.sin(a),-2.45+.35*(i%3)),(.34,.3,.40)) for i,a in enumerate(np.linspace(0,6.28,9))],mat('#6fae5a',.8),.05,5),[sphere(mat('#ffd23f',.4),(x+.45*math.cos(a),-1.65,-2.2+.5*math.sin(a)),.15) for a in (.4,1.7,2.9,4.4)]) for x in (-4.6,)]
def postcard():
    s=reset(1000,1400,int(os.environ.get('SPP','44')),False); s.view_settings.look='None'; light(1.0); s.render.resolution_percentage=int(100*RES); W_=mat('#d99a5c',.55,bump=('wood',.7,.12))
    for i in range(7): box(W_,(-7.2+i*2.4,0,-.2),(2.36,24,.3),.04)
    paper=mat('#fffdf6',.7); P_=empty((-.1,1.9,0),(0,0,math.radians(5))); box(paper,(0,0,.06),(8.0,5.6,.10),.04,parent=P_); F=empty((0,0,.12),(0,0,0),1,P_); S=lambda c,p,z=0,t=.05: slab(mat(c,.7),(Polygon(p) if isinstance(p,list) else p).intersection(sbox(-3.7,-2.5,3.7,2.5)),z,z+t,.012,F)
    S('#9fdcf5',sbox(-3.7,-2.5,3.7,2.5)); S('#ffe08a',Point(2.35,1.45).buffer(.62,40),.05); S('#8fc46a',affinity.scale(Point(-1.5,-3.6).buffer(1,60),5.4,2.3),.05); S('#a9d47e',affinity.scale(Point(2.6,-3.8).buffer(1,60),4.2,2.2),.09)
    # the round arena with its rows of arches
    g=affinity.scale(Point(0,0).buffer(1,60),2.35,1.9).intersection(sbox(-3,-1.2,3,3)); w=Polygon([(-2.3,-1.65),(2.3,-1.65),(2.3,.35),(1.2,.35),(.9,.95),(-2.3,.95)]); S('#eec08c',w,.13,.10)
    for r_,(z,n) in enumerate(((-1.35,7),(-.55,7),(.25,5))):
        for i in range(n): x=-1.95+i*.65; S('#b5764a',sbox(x-.17,z,x+.17,z+.30).union(Point(x,z+.30).buffer(.17,16)),.23,.03)
    for x in (-3.15,3.1): S('#5e9a52',affinity.scale(Point(x,-.55).buffer(1,40),.28,1.15),.16,.06); S('#8a5a34',sbox(x-.05,-1.95,x+.05,-1.55),.13,.05)
    # the stamp, the lines of the second card, a small pizza drawn by hand
    C=empty((.5,-3.5,0),(0,0,math.radians(-7))); box(paper,(0,0,.20),(7.2,4.5,.10),.04,parent=C); ink=mat('#7a5a4a',.8); tube(mat('#d9c0a8',.8),[(.35,1.9,.27),(.35,-1.9,.27)],.018,parent=C)
    for i,l in enumerate((2.9,3.1,2.7,3.0,1.8)): tube(ink,[(-3.2+l*t,1.45-.55*i+.06*math.sin(t*26+i),.27) for t in np.linspace(0,1,50)],.026,parent=C)
    for i,l in enumerate((2.3,2.0)): tube(ink,[(.85+l*t,-.75-.55*i+.05*math.sin(t*24),.27) for t in np.linspace(0,1,40)],.026,parent=C)
    G=empty((2.55,1.15,.26),(0,0,.06),1,C); box(mat('#4f9a5a',.7),(0,0,0),(1.35,1.6,.04),.02,parent=G); box(mat('#fff3df',.7),(0,0,.02),(1.12,1.36,.04),.02,parent=G); pizza((0,0,.05),.46,(0,0,0),G,2); [torus(mat('#b9342f',.7),(1.35,1.25,.33),r_,.022,parent=C) for r_ in (.62,.48)]
    camera((0,-9,20),(0,-.7,0),ortho=12.6); render('s_18.png')
def rome():
    day(); note('shop',new(pizzeria)); folk('nina',(.7,-4.7),-4,{1:[(1.12,-.45,-.95),(.86,-.98,-.80),(.78,-1.16,-.70)],-1:WAVEL[-1]}) if 0 else None
    a=person('nina',parts('nina','glad'),(.55,-4.7),.88,-4,WAVEL)
    def broom(): tube(mat('#c98544',.6),[(3.75,-3.3,GROUND+.75),(3.95,-2.75,1.3)],.07); blob([((3.72+u*.16,-3.34,GROUND+.42),(.13,.17,.40)) for u in (-2,-1,0,1,2)],mat('#e8c06a',.9),.04,5)
    note('broom',new(broom)); cam(); check('broom'); render('s_19.png')
def farewell():
    """on the platform: the train waits, Zoe has the key, the chef waves"""
    day(); br=brick('#e3a88a'); t=mat('#fff3df',.5); g=mat('#2f7f78',.35,coat=.8); gl=mat('#ffe9b8',.2,coat=1,emit=.5); gold=mat('#e9b13a',.3,.6); d=mat('#2b2f3d',.6)
    def hall():
        box(br,(0,8,6),(44,.5,24),.02); [ (slab(t,(lambda A:A.buffer(.35).difference(A))(affinity.scale(Point(0,0).buffer(1,60),2.6,3.4)),0,.3,.05,empty((x,7.7,7.2),(math.pi/2,0,0))),slab(mat('#cfeffb',.4,emit=.55),affinity.scale(Point(0,0).buffer(1,60),2.6,3.4),0,.1,.02,empty((x,7.7,7.2),(math.pi/2,0,0)))) for x in (-6.3,6.3)]
        cyl(gold,(0,7.4,6.1),1.55,.3,.08,(math.pi/2,0,0)); cyl(mat('#fffaf0',.4,emit=.3),(0,7.25,6.1),1.35,.2,.05,(math.pi/2,0,0)); [sphere(d,(1.1*math.sin(a),7.12,6.1+1.1*math.cos(a)),.07) for a in np.arange(12)*.5236]; [tube(d,[(0,7.08,6.1),p],.07) for p in ((.6,7.08,6.45),(0,7.08,7.0))]
        box(mat('#d8c6b2',.9),(0,-10,-4.05),(60,24,.3),0); [box(mat(('#efe0cc','#e6d3bc')[(i+j)%2],.8),(-15+i*2.2,-1.0-j*2.2,-3.95),(2.16,2.16,.12),.03) for i in range(15) for j in range(8)]; box(mat('#ffd23f',.7),(0,.35,-3.93),(60,.45,.12),.02); box(d,(0,3.6,-4.4),(60,5,.4),0)
    note('shop',new(hall))
    def train():
        box(g,(0,2.6,-.35),(40,3.2,6.0),.5); box(mat('#fff3df',.4,coat=.5),(0,2.6,-1.55),(40.1,3.26,.28),.05); box(mat('#3a4a5a',.5),(0,2.6,2.85),(40,2.9,.7),.3)
        for x in (-6.6,-3.4,3.9,7.1): box(t,(x,.98,.65),(2.6,.12,2.4),.15); box(gl,(x,.90,.65),(2.25,.12,2.05),.12)
        box(mat('#256a64',.4,coat=.7),(.25,.94,-.55),(2.2,.14,5.2),.12); box(gl,(.25,.84,.75),(1.5,.12,2.0),.12); cyl(gold,(1.05,.75,-.9),.07,.7,.03)
    note('train',new(train))
    you=person('you',[('l_pants','#3f5f94'),('l_shoes','#8a4a2c'),('hands',KID),('b_torso','#fbf6ec'),('b_head',KID),('b_short','#6b3d20'),'c_hat'],(-2.35,-5.6),.84,0,WAVEL,back=True)
    def case_(): r=mat('#c8743a',.55,coat=.4); box(r,(-.62,-6.3,GROUND+.92),(1.5,.62,1.65),.16); [box(mat('#7a4320',.6),(-.62+s*.42,-6.31,GROUND+.92),(.16,.68,1.68),.04) for s in (-1,1)]; tube(mat('#7a4320',.6),[(-.92,-6.3,GROUND+1.72),(-.92,-6.3,GROUND+2.0),(-.32,-6.3,GROUND+2.0),(-.32,-6.3,GROUND+1.72)],.07); slab(mat('#ee5f7c',.4),centre('heart',outline('heart')),0,.06,.02,empty((-.62,-6.62,GROUND+.95),(math.pi/2,0,0),.20))
    note('case',new(case_)); chef((3.45,-3.9),-10,WAVE); z=folk('zoe',(1.35,-5.6),-8,HOLD); h=spot(z,(.72,-1.15,-.66)); K=empty((h.x,h.y-.10,h.z+.75),(math.pi/2,-math.pi/2,0),.34); G=mat('#ffc23a',.3,.35,coat=1); note('key',new(lambda:(torus(G,(1.35,0,0),.50,.15,parent=K),tube(G,[(.85,0,0),(-1.5,0,0)],.15,parent=K),[box(G,(x,-.32,0),(.26,.52,.24),.05,parent=K) for x in (-1.0,-1.4)])))
    cam(); check('key'); render('s_20.png')
SC=dict(postcard=postcard,rome=rome,farewell=farewell,lamps=lamps,florist=florist,park=park,dinner=dinner,books=books,post=post,rain=rain,music=music,chest=chest,gran=gran,school=school,birthday=birthday,ready=ready_,giant=giant,feast=feast,hat=hat,again=again_)
if __name__=='__main__':
    for a in sys.argv[1:]: SC[a]()
