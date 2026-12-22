"""The little oven with a face, its kitchen wall, the bell timer, and the plain buttons. python oven.py <name> ..."""
from ui import *
OW,OH=7.0,8.2; HINGE=-2.55   # canvas of the oven in units; y where the door is hinged
R=lambda w,h,r,x=0,y=0: affinity.translate(Polygon(rr_(w,h,r)),x,y)
DOOR=dict(w=4.0,h=2.7,x=0,y=HINGE+1.35)
def lump(m,g,z0,z1,b): slab(m,g,z0,z1,b)
WHITE='#fffdf8'
def ov_body():
    m=mat(RED,.16,coat=1); cr=mat(WHITE,.22,coat=1); cu=mat('#f2b070',.2,1,coat=.4); dk=mat('#4a1a14',.6)
    for s in (-1,1): lump(cr,R(.66,.8,.27,s*1.75,-3.35),0,.7,.2)                                  # feet
    lump(cr,R(.72,1.5,.2,1.55,3.0),0,.62,.24); lump(m,R(1.08,.40,.18,1.55,3.72),0,.85,.17)        # chimney
    hole=R(3.55,2.25,.35,0,HINGE+1.36); body=R(5.5,6.1,1.25,0,-.15); lump(m,body.difference(hole),0,1.5,.30)
    lump(cr,R(5.76,.70,.33,0,2.42),0,1.74,.28)
    for i in range(7): lump(m if i%2 else cr,Point((i-3)*.76,2.06).buffer(.38,32).intersection(sbox(-3,1.2,3,2.2)),1.40,1.62,.07)   # a small scalloped edge
    lump(dk,R(3.7,2.4,.3,0,HINGE+1.36),0,.12,.03); g=mat('#ff8a2e',.6,emit=2.2,ecol='#ff8a2e'); tube(g,[(-1.35,HINGE+.42,.3),(1.35,HINGE+.42,.3)],.07); tube(g,[(-1.35,HINGE+2.3,.3),(1.35,HINGE+2.3,.3)],.05)
    point((0,HINGE+1.3,.8),60,.5,'#ff8a30')
    for y in (.75,1.15): tube(cu,[(-1.6,HINGE+y,.35),(1.6,HINGE+y,.35)],.03)
    for s in (-1,1): sphere(mat('#ff9d96',.6,sss=.2),(s*1.72,.66,1.47),(.36,.22,.07))                   # cheeks
def ov_door():
    cr=mat(WHITE,.22,coat=1); cu=mat('#f2b070',.2,1,coat=.4); r=mat(RED,.16,coat=1); d=DOOR; g=R(d['w'],d['h'],.5,d['x'],d['y']); win=R(2.3,1.15,.45,0,d['y']-.32)
    lump(cr,g,1.42,1.85,.16); wall(r,win,1.86,.02,.095)
    lump(mat('#ffc060',.25,coat=1,emit=.8,ecol='#ffa838'),win,1.80,1.90,.04)
    for x in (-.45,-.15): tube(mat('#fff3d0',.2,emit=1.2,ecol='#fff0c8'),[(x,d['y']-.05,1.93),(x-.35,d['y']-.60,1.93)],.05)
    P=[(1.15*math.sin(a),d['y']+1.24-.42*math.cos(a),2.12) for a in np.linspace(-1.15,1.15,15)]; tube(r,P,.125)   # the handle is the smile
    for q in (P[0],P[-1]): sphere(cu,(q[0],q[1],2.0),(.19,.19,.22))
def ov_open():
    cr=mat(WHITE,.25,coat=1); cu=mat('#f2b070',.35,1); y=HINGE
    lump(cr,Polygon([(-1.98,y+.05),(1.98,y+.05),(2.24,y-.95),(-2.24,y-.95)]).buffer(.08),1.25,1.50,.08); lump(cu,Polygon([(-1.6,y-.10),(1.6,y-.10),(1.80,y-.74),(-1.80,y-.74)]).buffer(.05),1.45,1.55,.03)
    lump(cr,R(4.62,.30,.14,0,y-1.02),1.2,1.72,.12)
def ov_eye(): sphere(mat('#23130e',.06,coat=1),(0,0,.2),(.30,.40,.22)); sphere(mat('#ffffff',.2,emit=.6),(.10,.15,.40),(.10,.11,.05)); sphere(mat('#ffffff',.2,emit=.5),(-.09,-.16,.40),(.05,.05,.03))
WALLS=dict(mavi=('#a9dcf5','#9bd4f1','#b8e3f8','#eef9ff'),nane=('#aee6d3','#a0dfca','#bdecdc','#effcf7'),sari=('#ffe08f','#ffd97d','#ffe7a6','#fffaea'),pembe=('#ffc4cf','#ffb8c5','#ffd0d9','#fff3f5'),lila=('#d3c6f5','#c8b9f1','#ddd2f8','#f7f3ff'))
def ov_wall():
    """plain glazed tiles in one soft colour (WALL=mavi|nane|sari|pembe|lila), a light maple worktop"""
    q=np.random.default_rng(2); c=WALLS[os.environ.get('WALL','mavi')]; T=[mat(k,.16,coat=1) for k in c[:3]]; box(mat(c[3],.8),(0,0,-.05),(40,60,.1),0)
    for r in range(-9,14):
        for k in range(-7,8): box(T[q.integers(3)],(k*1.62+(r%2)*.81,r*.98,.1),(1.55,.91,.3),.09,(math.radians(q.uniform(-1,1)),math.radians(q.uniform(-1,1)),0))
    for k in range(4): box(woodm('#f2bd80','#e3a262',.5,.4,'x',.35),(0,-2.95-k*2.35,.9),(24,2.33,1.9),.10)
    box(mat(WHITE,.25,coat=1),(0,-1.55,.95),(24,.34,2.1),.12)
def timer():
    r=mat(RED,.16,coat=1); cu=mat('#f7bd6a',.16,1,coat=.5); cr=mat('#ffffff',.40,coat=.4); br=mat('#9a4a34',.4)
    for s in (-1,1):
        e=empty((s*1.15,1.95,.7),(0,0,math.radians(-s*32))); lathe(cu,[(.80,0),(.82,.10),(.74,.36),(.50,.60),(.20,.70),(0,.72)],(0,0,0),(-math.pi/2,0,0),(1,1,1),e); sphere(r,(0,.80,0),.13,parent=e); tube(cu,[(0,-.5,0),(0,.05,0)],.10,parent=e)
        lump(cu,affinity.rotate(R(.42,.8,.18,s*1.35,-2.05),s*28,origin=(s*1.35,-2.05)),0,.6,.18)
    tube(cu,[(0,1.9,.7),(0,2.55,.7)],.07); sphere(cu,(0,2.62,.7),(.24,.17,.17))
    lathe(r,[(0,0),(1.9,0),(2.12,.2),(2.16,.55),(2.05,.85),(1.86,.98),(1.80,.90),(0,.90)],seg=128); torus(cu,(0,0,.98),1.84,.075); lathe(cr,[(0,.88),(1.80,.88),(1.80,.92),(0,.92)],seg=128)
    for i in range(31):
        a=math.radians(90-(-150+i*10)); k=i%5==0; R1,R2=(1.02,1.16) if k else (1.07,1.14); tube(br,[(math.cos(a)*R1,math.sin(a)*R1,.93),(math.cos(a)*R2,math.sin(a)*R2,.93)],.030 if k else .017)
def tm_hand(): 
    r=mat(RED,.16,coat=1); slab(r,rnd(Polygon([(-.13,-.3),(.13,-.3),(.05,1.25),(-.05,1.25)]).buffer(.05),.03),.1,.28,.06); lathe(mat('#f7bd6a',.16,1,coat=.5),[(0,0),(.32,0),(.33,.3),(.26,.42),(0,.45)])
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
        elif a=='ov_wall': s=reset(int(900*Q),int(1800*Q),26 if Q==1 else 16,False); light(); ov_wall(); cam(9.2,18.4); s.camera.data.ortho_scale=18.4; render(a+'.png')
        elif a=='tm_body': flat(a,timer,5.4,6.0,unit=130)
        elif a=='tm_hand': flat(a,tm_hand,3.0,3.0,spp=50,shadow=False)
        elif a in('red','mint','cream'): sheet(a,lambda:candy(*{'red':(RED,'#9c1218'),'mint':('#34ad99','#1f7a6b'),'cream':('#ffffff','#f0a08c')}[a]),4.5,1.9)
