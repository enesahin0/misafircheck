from kit import *
import sys
from cat import rocket
G='#ffb81c'
def star(r1,r2,n=5,rnd=.16):
    p=[np.array([math.cos(i*math.pi/n+math.pi/2),math.sin(i*math.pi/n+math.pi/2)])*(r1 if i%2==0 else r2) for i in range(2*n)]; out=[]
    for i,q in enumerate(p):
        a,b=p[i-1],p[(i+1)%len(p)]; k=rnd*(1 if i%2==0 else .5); u=q+(a-q)/np.linalg.norm(a-q)*k; v=q+(b-q)/np.linalg.norm(b-q)*k
        for t in np.linspace(0,1,9): out.append(tuple(u*(1-t)**2+2*q*t*(1-t)+v*t*t))
    return out
def rr(w,h,r,n=12):
    o=[]; 
    for cx,cy,a0 in ((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for t in np.linspace(0,90,n): a=math.radians(a0+t); o.append((cx+r*math.cos(a),cy+r*math.sin(a)))
    return o
circ=lambda r,x=0,y=0,n=48:[(x+r*math.cos(2*math.pi*i/n),y+r*math.sin(2*math.pi*i/n)) for i in range(n)]
gold=lambda:mat(G,.24,.65,coat=.6)
def i_star(R): shape2d(mat('#ffb30f',.28,.1,coat=1,sss=.1),star(1.12,.60,rnd=.34),.10,.20,parent=R); shape2d(mat('#ffd95a',.3,coat=1),star(.72,.40,rnd=.22),.05,.07,(0,-.27,0),parent=R)
def i_gem(R):
    m=mat('#1fb6ff',.06,coat=1,sss=0,trans=.25,emit=.18); top=[(math.cos(math.radians(a))*.62,math.sin(math.radians(a))*.62,.42) for a in range(0,360,45)]; mid=[(math.cos(math.radians(a+22.5))*1.02,math.sin(math.radians(a+22.5))*1.02,.08) for a in range(0,360,45)]
    vs=top+mid+[(0,0,-1.02)]; fs=[tuple(range(8))]
    for i in range(8): j=(i+1)%8; fs+=[(i,8+i,j),(j,8+i,8+j),(8+i,16,8+j)]
    me=bpy.data.meshes.new('g'); me.from_pydata(vs,[],fs); cs=['#8fe6ff','#2fb2ff','#0f86ea','#5fd0ff','#1a9bf5']; me.materials.clear(); [me.materials.append(mat(q,.08,coat=1,emit=.12)) for q in cs]
    for i,pl in enumerate(me.polygons): pl.material_index=0 if i==0 else 1+(i*7%4)
    o=obj(me,None,(0,0,.12),(math.radians(24),0,math.radians(10)),1.08,R,False); q=o.modifiers.new('b','BEVEL'); q.width=.035; q.segments=3
def i_coin(R): lathe(gold(),[(0,-.14),(.95,-.14),(1.02,-.08),(1.02,.10),(.95,.16),(.80,.16),(.76,.09),(0,.09)],(0,0,0),(math.radians(90),0,0),1,R); shape2d(mat('#ffd34d',.25,.5,coat=.6),star(.52,.27,rnd=.14),.05,.05,(0,-.14,0),parent=R)
def i_gift(R):
    r=mat('#e8322c',.4,coat=.6,sss=.1); y=mat('#ffc42e',.3,coat=.8); e=empty((0,0,-.12),(math.radians(16),0,math.radians(28)),1,R); box(r,(0,0,-.25),(1.35,1.35,1.05),.10,parent=e); box(mat('#ff4a3d',.4,coat=.6),(0,0,.36),(1.52,1.52,.30),.09,parent=e)
    box(y,(0,0,-.25),(.34,1.39,1.06),.04,parent=e); box(y,(0,0,-.25),(1.39,.34,1.06),.04,parent=e); box(y,(0,0,.365),(.36,1.56,.32),.05,parent=e); box(y,(0,0,.365),(1.56,.36,.32),.05,parent=e)
    for s in (-1,1): o=torus(y,(s*.34,-.05,.74),.25,.11,(math.radians(90),0,0),e,(1.25,1.0,1.2)); o.rotation_euler=(math.radians(90),s*-.45,math.radians(-28))
    sphere(y,(0,-.05,.62),(.17,.17,.14),parent=e)
def i_globe(R):
    def c(p):
        n=p/np.linalg.norm(p,axis=1)[:,None]; f=sum(np.sin(n@np.array(k)+q)*w for k,q,w in (((3.1,1.2,2.2),.4,1),((-2.2,3.6,1.1),1.9,.9),((1.2,-4.5,3.7),.3,.6),((6.1,2.3,-5.2),2.,.35),((-7,5,6),1.,.25))); W=np.array(lin('#1f9be8')); L=np.array(lin('#54c04a')); return mix(np.tile(W,(len(p),1)),L,sm(.28,.36,f))
    e=empty((0,0,.18),(math.radians(8),math.radians(18),0),1,R); s=sphere(mat('#ffffff',.3,vcol=True,coat=.8),(0,0,0),.86,parent=e,seg=160); paint(s,c); b=gold(); torus(b,(0,0,0),1.02,.05,(math.radians(90),0,0),e); cyl(b,(0,0,1.02),.07,.18,.02,parent=e); cyl(b,(0,0,-1.02),.07,.18,.02,parent=e)
    lathe(b,[(0,-1.18),(.52,-1.18),(.56,-1.12),(.48,-1.04),(.16,-.98),(.10,-.80),(0,-.80)],parent=R)
def i_bag(R):
    a=mat('#ff8a1f',.42,coat=.6,sss=.1); d=mat('#d9480f',.45,coat=.5); e=empty((0,0,-.18),(math.radians(8),0,math.radians(-22)),1,R)
    me=fromb(lambda b:bmesh.ops.create_cube(b,size=1)); 
    for v in me.vertices: v.co=(v.co.x*(1.7 if v.co.z<0 else 1.38),v.co.y*(.92 if v.co.z<0 else .72),v.co.z*1.5)
    o=obj(me,a,parent=e); q=o.modifiers.new('b','BEVEL'); q.width=.16; q.segments=6; q.limit_method='NONE'
    for y in (-.33,.33): tube(d,[(-.40,y,.62),(-.36,y,1.12),(0,y,1.34),(.36,y,1.12),(.40,y,.62)],.075,parent=e)
    shape2d(mat('#fff3dc',.4,coat=.5),star(.40,.21,rnd=.11),.03,.05,(0,-.43,-.08),(math.radians(84),0,0),parent=e)
def i_ticket(R):
    e=empty((0,0,0),(math.radians(4),math.radians(-14),math.radians(12)),1,R); w,h,r=2.05,1.22,.22; o=[]
    for sx,sy in ((1,1),(-1,1),(-1,-1),(1,-1)):
        cx,cy=sx*w/2,sy*h/2; t=np.linspace(0,1,9); a0={(1,1):180,(-1,1):270,(-1,-1):0,(1,-1):90}[(sx,sy)]; pts=[(cx+r*math.cos(math.radians(a0+90*k)),cy+r*math.sin(math.radians(a0+90*k))) for k in t]; o+=pts[::-1]
    shape2d(mat('#8b45e0',.42,coat=.6,sss=.1),o,.07,.05,parent=e); shape2d(mat('#ffd25a',.4,coat=.5),rr(1.38,.80,.12),.01,.03,(0,-.11,0),parent=e); shape2d(mat('#8b45e0',.4,coat=.6),star(.30,.15,rnd=.08),.02,.03,(0,-.15,0),parent=e)
def i_gear(R):
    n=8; o=[]
    for i in range(n):
        for a,r in ((-.30,.72),(-.19,1.0),(.19,1.0),(.30,.72)): t=2*math.pi*(i+a)/n; o.append((r*math.cos(t),r*math.sin(t)))
    shape2d(mat('#cfd9ee',.3,.35,coat=.6),o,.12,.09,parent=R,holes=(circ(.30)[::-1],)); torus(mat('#8fa2c8',.3,.4),(0,-.17,0),.44,.045,(math.radians(90),0,0),R)
def i_home(R):
    e=empty((0,0,-.05),(math.radians(10),0,math.radians(26)),1,R); w=mat('#fff0d4',.5,sss=.1); r=mat('#e8432e',.42,coat=.5); box(w,(0,0,-.38),(1.25,1.15,1.0),.07,parent=e); 
    me=bpy.data.meshes.new('r'); me.from_pydata([(-.86,-.80,0),(.86,-.80,0),(.86,.80,0),(-.86,.80,0),(0,-.80,.86),(0,.80,.86)],[],[(0,1,4),(1,2,5,4),(2,3,5),(3,0,4,5),(0,3,2,1)]); o=obj(me,r,(0,0,.08),parent=e,smooth=True); q=o.modifiers.new('b','BEVEL'); q.width=.09; q.segments=5; q.limit_method='NONE'
    box(mat('#8a4a22',.5),(0,-.58,-.55),(.40,.10,.64),.05,parent=e); box(mat('#ffcf4a',.4,emit=.6),(0,-.62,.30),(.26,.08,.26),.05,parent=e); box(mat('#c9d3e6',.5),(.42,.2,.72),(.24,.24,.50),.04,parent=e)
def i_rocket(R): rocket(R,(-.12,0,.18),(0,math.radians(36),0),1.45)
def i_undo(R):
    m=mat('#ffffff',.35,coat=.7); pts=[(.62*math.cos(math.radians(a)),0,.62*math.sin(math.radians(a))) for a in np.linspace(-120,140,12)]; o=tube(mat('#35a7ff',.35,coat=.8),pts,.19,parent=R); a=math.radians(148); shape2d(mat('#35a7ff',.35,coat=.8),[(-.52,0),(.10,.52),(.26,-.50)],.10,.10,(-.50,0,.38),(math.radians(90),math.radians(28),0),parent=R)
def i_tube(R):
    e=empty((0,0,0),(math.radians(12),math.radians(12),0),1,R); lathe(mat('#e23a2e',.4,coat=.7),[(0,-1.0),(.42,-1.0),(.48,-.94),(.48,.86),(.55,.90),(.55,1.02),(.50,1.05),(.38,1.05),(.38,.2),(0,.2)],parent=e); 
    for z in (-.62,.42): torus(gold(),(0,0,z),.48,.055,parent=e)
    p=gold(); c=empty((.55,-.55,-.55),(0,0,0),1,R); g=mat('#35c04a',.35,coat=.8); box(g,(0,0,0),(.74,.24,.24),.08,parent=c); box(g,(0,0,0),(.24,.24,.74),.08,parent=c)
def i_mix(R):
    for k in (0,1):
        s=1 if k==0 else -1; m=mat('#a04bf0' if k==0 else '#ffb21f',.35,coat=.8); pts=[(-.95,s*.12,-.48*s),(-.40,s*.12,-.46*s),(.05,s*.1,0),(.38,s*.12,.46*s),(.62,s*.12,.48*s)]; tube(m,pts,.145,parent=R); shape2d(m,[(-.05,.36),(-.05,-.36),(.46,0)],.08,.08,(.62,s*.12,.48*s),parent=R)
SH=[('#ff3b4e','heart'),('#ffb300','star'),('#2f6bff','square'),('#14b8ff','drop'),('#ff4fb0','flower'),('#8f45ff','moon'),('#23c552','clover')]
def sym(k):
    if k=='heart': return [(.62*(16*math.sin(t)**3)/17,.62*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))/17+.04) for t in np.linspace(0,2*math.pi,61)[:-1]]
    if k=='star': return star(.64,.33,rnd=.17)
    if k=='square': return [(x*.5**.5-y*.5**.5,x*.5**.5+y*.5**.5) for x,y in rr(.80,.80,.16)]
    if k=='drop': return [(.42*math.sin(t)*math.sin(t/2)**1.1*1.15,-.06+.60*math.cos(t)) for t in np.linspace(0,2*math.pi,61)[:-1]]
    if k=='flower': return [((.44+.15*math.cos(5*t))*math.sin(t),(.44+.15*math.cos(5*t))*math.cos(t)) for t in np.linspace(0,2*math.pi,91)[:-1]]
    if k=='moon': a=[(.58*math.cos(t)-.02,.58*math.sin(t)) for t in np.linspace(math.radians(62),math.radians(298),44)]; b=[(.46*math.cos(t)+.21,.46*math.sin(t)) for t in np.linspace(math.radians(272),math.radians(88),40)]; return a+b
    if k=='clover': return [(lambda r:(r*math.sin(t),r*math.cos(t)))((lambda a:.31*math.cos(a)+math.sqrt(.085-.0961*math.sin(a)**2))((t+math.pi/4)%(math.pi/2)-math.pi/4)) for t in np.linspace(0,2*math.pi,121)[:-1]]
def shell(i):
    def f(R):
        c,k=SH[i]; m=mat(c,.32,coat=.9,sss=.12); dk=mat(c,.45,coat=.4); shape2d(m,rr(1.98,1.98,.66,16),.22,.30,(0,0,0),parent=R); shape2d(mat('#fff8ea',.38,coat=.6,sss=.1),sym(k),.05,.06,(0,-.56,0),parent=R)
    return f
A={k[2:]:v for k,v in list(globals().items()) if k.startswith('i_')}; A.update({f'shell{i}':shell(i) for i in range(7)})
def lights():
    world('#dfe8ff','#a89ac8',.75); area((-3.5,-5,6),(0,0,0),620,2.6,'#fff6e6'); area((4,-3,1),(0,0,0),130,3,'#ffe0c8'); area((3,3,4),(0,0,0),420,2,'#cfe0ff'); area((0,-4,-4),(0,0,0),70,4,'#ffd9b8')
if __name__=='__main__':
    names=sys.argv[1:] or list(A)
    for k in names:
        s=reset(256,256,40); lights(); R=empty(); A[k](R); camera((0,-12,0),(0,0,0),ortho=2.75); render(f'i_{k}.png')
