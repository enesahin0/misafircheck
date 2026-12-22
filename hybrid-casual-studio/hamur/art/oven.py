"""The little oven with a face, its kitchen wall, the bell timer, and the iced buttons of the menu. python oven.py <name> ..."""
from ui import *
OW,OH=7.0,8.2; HINGE=-2.55   # canvas of the oven in units; y where the door is hinged
R=lambda w,h,r,x=0,y=0: affinity.translate(Polygon(rr_(w,h,r)),x,y)
DOOR=dict(w=4.0,h=2.7,x=0,y=HINGE+1.35)
def lump(m,g,z0,z1,b): slab(m,g,z0,z1,b)
def ov_body():
    m=mat(MINT,.28,coat=1); cr=mat(CREAM,.35,coat=.8); cu=mat('#e8854a',.2,1,coat=.4); dk=mat('#3a1a10',.6)
    for s in (-1,1): lump(cu,R(.62,.8,.25,s*1.75,-3.35),0,.7,.2)                                  # feet
    lump(cu,R(.72,1.5,.2,1.55,3.0),0,.62,.24); lump(cu,R(1.08,.36,.17,1.55,3.72),0,.85,.16)       # chimney
    hole=R(3.55,2.25,.35,0,HINGE+1.36); body=R(5.5,6.1,1.25,0,-.15); lump(m,body.difference(hole),0,1.5,.30)
    lump(cr,R(5.72,.62,.30,0,2.42),0,1.72,.26)
    lump(dk,R(3.7,2.4,.3,0,HINGE+1.36),0,.12,.03); g=mat('#ff7a1e',.6,emit=2.2,ecol='#ff7a1e'); tube(g,[(-1.35,HINGE+.42,.3),(1.35,HINGE+.42,.3)],.07); tube(g,[(-1.35,HINGE+2.3,.3),(1.35,HINGE+2.3,.3)],.05)
    point((0,HINGE+1.3,.8),60,.5,'#ff8a30')
    for y in (.75,1.15): tube(cu,[(-1.6,HINGE+y,.35),(1.6,HINGE+y,.35)],.03)
    for s in (-1,1): sphere(mat('#f58f8f',.6,sss=.2),(s*1.62,.72,1.47),(.36,.22,.07))                   # cheeks
def ov_door():
    cr=mat(CREAM,.35,coat=.8); cu=mat('#e8854a',.2,1,coat=.4); d=DOOR; g=R(d['w'],d['h'],.5,d['x'],d['y']); win=R(2.3,1.15,.45,0,d['y']-.32)
    lump(cr,g,1.42,1.85,.16); wall(cu,win,1.86,.02,.085)
    lump(mat('#ffb040',.25,coat=1,emit=1.1,ecol='#ff9a28'),win,1.80,1.90,.04)
    for x in (-.45,-.15): tube(mat('#fff3d0',.2,emit=1.2,ecol='#fff0c8'),[(x,d['y']-.05,1.93),(x-.35,d['y']-.60,1.93)],.05)
    P=[(1.15*math.sin(a),d['y']+1.12-.42*math.cos(a)*1.0+.12,2.12) for a in np.linspace(-1.15,1.15,15)]; tube(mat(RED,.2,coat=1),P,.125)   # the handle is the smile
    for q in (P[0],P[-1]): sphere(cu,(q[0],q[1],2.0),(.19,.19,.22))
def ov_open():
    cr=mat(CREAM,.35,coat=.8); cu=mat('#c9773f',.35,1); y=HINGE
    lump(cr,Polygon([(-1.98,y+.05),(1.98,y+.05),(2.24,y-.95),(-2.24,y-.95)]).buffer(.08),1.25,1.50,.08); lump(cu,Polygon([(-1.6,y-.10),(1.6,y-.10),(1.80,y-.74),(-1.80,y-.74)]).buffer(.05),1.45,1.55,.03)
    lump(cr,R(4.62,.30,.14,0,y-1.02),1.2,1.72,.12)
def ov_eye(): sphere(mat('#23130e',.06,coat=1),(0,0,.2),(.30,.40,.22)); sphere(mat('#ffffff',.2,emit=.6),(.10,.15,.40),(.10,.11,.05)); sphere(mat('#ffffff',.2,emit=.5),(-.09,-.16,.40),(.05,.05,.03))
def ov_wall():
    q=np.random.default_rng(2); T=[mat(c,.16,coat=1) for c in ('#fdeed3','#fbe7c6','#fff2dc')]; G=mat(RED,.2,coat=1); M=mat(MINT,.2,coat=1)
    for r in range(-9,12):
        for c in range(-7,8):
            x=c*1.62+(r%2)*.81; y=r*.98; m=(G if (c+(r//1))%2 else T[2]) if r==5 else M if r in(4,6) else T[q.integers(3)]
            if r in (4,5,6) : box(m,(x,y,.1),(1.54,.90,.3),.09)
            else: box(m,(x,y,.1),(1.54,.90,.3),.09,(math.radians(q.uniform(-1.2,1.2)),math.radians(q.uniform(-1.2,1.2)),0))
    w=woodm('#c98448','#9a5a2c',.5,.4,'x',.35)   # the worktop the oven stands on; its edge is at 58% of the picture
    for k in range(4): box(w,(0,-2.95-k*2.35,.9),(24,2.33,1.9),.10)
    box(mat(CREAM,.3,coat=.8),(0,-1.55,.95),(24,.34,2.1),.12)
def timer():
    r=mat(RED,.16,coat=1); cu=mat('#eda15f',.16,1,coat=.5); cr=mat('#fff6e4',.45,coat=.4); br=mat('#7a3f1c',.4)
    for s in (-1,1):
        e=empty((s*1.15,1.95,.7),(0,0,math.radians(-s*32))); lathe(cu,[(.80,0),(.82,.10),(.74,.36),(.50,.60),(.20,.70),(0,.72)],(0,0,0),(-math.pi/2,0,0),(1,1,1),e); sphere(r,(0,.80,0),.13,parent=e); tube(cu,[(0,-.5,0),(0,.05,0)],.10,parent=e)
        lump(cu,affinity.rotate(R(.42,.8,.18,s*1.35,-2.05),s*28,origin=(s*1.35,-2.05)),0,.6,.18)
    tube(cu,[(0,1.9,.7),(0,2.55,.7)],.07); sphere(cu,(0,2.62,.7),(.24,.17,.17))
    lathe(r,[(0,0),(1.9,0),(2.12,.2),(2.16,.55),(2.05,.85),(1.86,.98),(1.80,.90),(0,.90)],seg=128); torus(cu,(0,0,.98),1.84,.075); lathe(cr,[(0,.88),(1.80,.88),(1.80,.92),(0,.92)],seg=128)
    for i in range(31):
        a=math.radians(90-(-150+i*10)); k=i%5==0; R1,R2=(1.02,1.16) if k else (1.07,1.14); tube(br,[(math.cos(a)*R1,math.sin(a)*R1,.93),(math.cos(a)*R2,math.sin(a)*R2,.93)],.030 if k else .017)
def tm_hand(): 
    r=mat(RED,.16,coat=1); slab(r,rnd(Polygon([(-.13,-.3),(.13,-.3),(.05,1.25),(-.05,1.25)]).buffer(.05),.03),.1,.28,.06); lathe(mat('#eda15f',.16,1,coat=.5),[(0,0),(.32,0),(.33,.3),(.26,.42),(0,.45)])
def drip(w,h,r,seed,amp=.16):
    """icing with a soft running lower edge"""
    q=np.random.default_rng(seed); g=R(w,h,r); n=int(w/.62); 
    for i in range(n): x=-w/2+r*.8+(w-1.6*r)*i/(n-1); l=q.uniform(.0,amp*1.7); g=g.union(R(.44,.5+l,.21,x,-h/2+.12-l/2))
    return rnd(g,.07)
def cookiebtn(w,h,col,seed=1,n=0):
    r=min(h/2-.02,.62); slab(bakedm(),R(w,h,r),0,.46,.17); g=drip(w-.34,h-.42,r-.14,seed).intersection(R(w-.2,h-.2,r-.08)); g=affinity.translate(g,0,.05); slab(ice(col),g,.36,.60,.09); return g
def play(txt,seed):
    g=cookiebtn(6.4,1.95,'#ff6fa5',seed); G=[glyph(c,.92) for c in txt]; sp=.13; W=sum(q.bounds[2]-q.bounds[0] for q in G)+sp*(len(G)-1); x=-W/2; m=ice('#fff7e8'); L=[]
    for i,q in enumerate(G): b=q.bounds; w=b[2]-b[0]; p=affinity.translate(q.buffer(.012,16),x+w/2,.07); L.append(p); slab(m,p,.60,.90,.05); x+=w+sp
    slab(mat('#a8264f',.3,coat=.8),unary_union(L).buffer(.13,24).buffer(.05).buffer(-.05),.50,.70,.05)
    q=np.random.default_rng(seed); no=unary_union(L).buffer(.24); I=g.buffer(-.15); ms=[mat(c,.3,coat=.8) for c in ('#fff3e0','#ffd23f','#3fc3f0','#6fdc7c')]; P=[]
    for _ in range(4000):
        p=(q.uniform(-3.1,3.1),q.uniform(-.9,.9))
        if len(P)<34 and I.contains(Point(p)) and not no.contains(Point(p)) and all(math.dist(p,o)>.26 for o in P): P.append(p); a=q.uniform(0,3.14); d=np.array([math.cos(a),math.sin(a),0])*.055; v=np.array([*p,.615]); tube(ms[len(P)%4],[tuple(v-d),tuple(v+d)],.033)
def rnd_btn(k):
    lathe_=Point(0,0).buffer(1.05,64); slab(bakedm(),lathe_,0,.42,.16); q=np.random.default_rng(len(k)); g=Point(0,0).buffer(.80,64)
    for i in range(9): a=i*2*math.pi/9+.2; g=g.union(Point(.74*math.cos(a),.74*math.sin(a)).buffer(.17+.05*q.random(),24))
    slab(ice('#fff3e0'),rnd(g,.06),.34,.56,.08); e=empty((0,0,.50),(0,0,0),.62); n0=set(bpy.data.objects); icon2('gear') if k=='gear' else icon('shop')
    for o in bpy.data.objects:
        if o not in n0 and o.parent is None: o.parent=e
def candy(face,edge):
    """a chunky button: a darker foot and a bright soft top, no thin lines"""
    slab(mat(edge,.3,coat=.8),R(4.0,1.35,.52,0,-.04),0,.26,.12); slab(mat(face,.2,coat=1),R(3.94,1.18,.48,0,.08),.10,.46,.17)
def flat(name,f,w,h,spp=30,unit=UNIT,shadow=True):
    s=reset(int(w*unit),int(h*unit),spp); light(); f()
    if shadow: g=box(mat('#c98a55',.7),(0,0,-.05),(60,60,.1),0); g.is_shadow_catcher=True
    camera((0,-.001,30),(0,0,0),ortho=max(w,h)); s.view_settings.look='None'; render(name+'.png')
O=dict(ov_body=(ov_body,True),ov_door=(ov_door,False),ov_open=(ov_open,False))
if __name__=='__main__':
    for a in sys.argv[1:]:
        if a in O: sheet(a,O[a][0],OW,OH,unit=140,spp=26,shadow=O[a][1])
        elif a=='ov_eye': sheet(a,ov_eye,1.0,1.2,spp=60,shadow=False)
        elif a=='ov_wall': s=reset(900,1800,26,False); light(); ov_wall(); cam(9.2,18.4); s.camera.data.ortho_scale=18.4; render(a+'.png')
        elif a=='tm_body': flat(a,timer,5.4,6.0,unit=130)
        elif a=='tm_hand': flat(a,tm_hand,3.0,3.0,spp=50,shadow=False)
        elif a[:5]=='play_': sheet(a,lambda:play({'tr':'BAŞLA','en':'PLAY'}[a[5:]],3),7.0,2.7,spp=40)
        elif a[:4]=='rnd_': sheet(a,lambda:rnd_btn(a[4:]),2.6,2.5,spp=40)
        elif a in('red','mint','cream'): sheet(a,lambda:candy(*{'red':('#f2503c','#a82a1c'),'mint':('#4fb898','#2b7a62'),'cream':('#fbe6bd','#cf9c5c')}[a]),4.5,1.9)
