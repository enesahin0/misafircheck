"""The parts the guests of the stall are put together from (src/crowd.ts). Everything that gets its colour in the game is drawn in pale grey.
python crowd.py <part> ...   writes gu_<part>.png in the current folder; without a name: all parts"""
from bake import *
W='#f4f4f4'
R=(1.0,.92,.98)
F=lambda x,z,o=0:(x,-R[1]*math.sqrt(max(0,1-(x/R[0])**2-(z/R[2])**2))-o,z)
P={}
def part(f): P[f.__name__.strip('_')]=f; return f
def hold(o):
    for x in (o if isinstance(o,(list,tuple)) else [o]): x.is_holdout=True
def m(r=.6,c=W,**k): return mat(c,r,**k)
def soft(P_,n=8):
    Q=[np.array(p,float) for p in P_]; Q=[2*Q[0]-Q[1]]+Q+[2*Q[-1]-Q[-2]]; o=[]
    for i in range(1,len(Q)-2):
        for t in np.linspace(0,1,n+1)[:-1]: a,b,c,d=Q[i-1:i+3]; q=.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3); o.append((max(0,q[0]),q[1]))
    return o+[tuple(Q[-2])]
def head(mt,H): return [sphere(mt,(0,0,0),R,parent=H)]+[sphere(mt,(s*1.0,.05,-.08),(.17,.12,.22),parent=H) for s in (-1,1)]
def H_(): return empty((0,0,1.33))
def nohead(): H=H_(); hold(head(m(),H)); return H
def torso(mt,g=0,sleeve=True):
    """shoulders, chest and both arms hanging down; g = how much thicker"""
    B=[((0,.05,-.62),(.90+g,.60+g,.80+g)),((0,.04,-1.7),(.86+g,.58+g,1.1)),((0,.02,.05),(.56+g*.6,.44+g,.40+g*.4)),((-.74,.05,-.32),(.36+g,.36+g,.36+g)),((.74,.05,-.32),(.36+g,.36+g,.36+g))]
    if sleeve: B+=[((s*(.90+.018*i),.02-.008*i,-.50-.13*i),(.29+g,.31+g,.34)) for s in (-1,1) for i in range(14)]
    return blob(B,mt,.045,14)
def fold(mt): # small seam at the arms, so the arm is seen as an arm
    for s in (-1,1): tube(mt,[(s*.66,-.42,-.72),(s*.70,-.46,-1.2),(s*.72,-.46,-2.0)],.022,taper=[.2,1,1])
def hand(mt): [blob([((s*1.08,-.10,-2.52),(.22,.20,.24)),((s*.97,-.24,-2.50),(.09,.09,.13))],mt,.03,6) for s in (-1,1)]
# ---------- what is seen of them while they are still far away from the counter ----------
@part
def hands(): hand(m(.5))
@part
def l_bare(): [tube(m(.5),[(s*.42,.05,-2.5),(s*.43,.05,-3.1),(s*.43,.02,-3.6)],.24) for s in (-1,1)]
@part
def l_pants():
    mt=m(.8); blob([((0,.05,-2.45),(.84,.55,.42))]+[((s*.43,.05,-2.5-.12*i),(.37-.006*i,.38-.006*i,.2)) for s in (-1,1) for i in range(9)],mt,.035,8); [torus(m(.8,'#d6d6d6'),(s*.43,.05,-3.50),.31,.05) for s in (-1,1)]
@part
def l_skirt(): mt=m(.75); lathe(mt,soft([(.70,-2.0),(.86,-2.35),(1.02,-2.8),(1.14,-3.18),(1.08,-3.22),(.9,-2.9)]),(0,.04,0),(0,0,0),(1,.72,1)); [tube(m(.8,'#d2d2d2'),[(x*.72,-.62*math.sqrt(1-(x*.8)**2)-.02,-2.4),(x*1.0,-.80*math.sqrt(1-(x*.8)**2)-.03,-3.16)],.018) for x in (-.75,-.38,0,.38,.75)]
@part
def l_shoes(): [ (blob([((s*.45,-.12,-3.74),(.33,.50,.20)),((s*.45,.10,-3.60),(.28,.28,.24))],m(.45,coat=.4),.03,8), blob([((s*.45,-.12,-3.88),(.35,.52,.07))],m(.6,'#fffaf0'),.02,4)) for s in (-1,1)]
# ---------- the old master who teaches ----------
def cloth(mt,w0,w1,z0,z1,out=0,n=40):
    """a piece of cloth that lies around the belly and falls down from it"""
    vs=[];fs=[]
    for i in range(n+1):
        t=i/n; z=z0+(z1-z0)*t; w=w0+(w1-w0)*t; r=min(1,(1-t)*4)
        for k in range(n+1):
            u=2*k/n-1; x=u*w*(1 if t<.9 else 1-.10*((t-.9)/.1)**2); y=.04-(.70+.06*t+out)*math.sqrt(max(.05,1-(x/1.02)**2))-.022*t*math.sin(u*9); vs.append((x,y,z))
    for i in range(n):
        for k in range(n): a=i*(n+1)+k; fs.append((a,a+1,a+n+2,a+n+1))
    me=bpy.data.meshes.new('c'); me.from_pydata(vs,[],fs); me.update(); o=obj(me,mt); q=o.modifiers.new('s','SOLIDIFY'); q.thickness=.05; q.offset=0; q=o.modifiers.new('b','BEVEL'); q.width=.02; q.segments=3; return o
def apron(c,dark):
    cloth(c,.74,.80,-1.10,-2.86); tube(mat('#b8323a',.6),[(x,.04-.75*math.sqrt(1-(x/1.02)**2),-1.10) for x in np.linspace(-.80,.80,9)],.055)
    cloth(mat('#e2594f',.7),.36,.34,-1.62,-2.12,.05,20); tube(mat('#fff1d6',.6),[(x,.04-.795*math.sqrt(1-(x/1.02)**2),-1.63) for x in np.linspace(-.35,.35,7)],.022)
@part
def c_jacket():
    w=mat('#fbf6ec',.65); r_=mat('#d9483f',.5); torso(w,.05); fold(m(.8,'#d9d0c4')); [sphere(r_,(s*.24,-.72,z),(.06,.04,.06)) for s in (-1,1) for z in (-.15,-.5,-.85)]
    tube(r_,[(-.40,-.28,.36),(0,-.56,.18),(.40,-.28,.36)],.12); blob([((0,-.62,.02),(.13,.08,.14))],r_,.02,5)
    apron(mat('#d9483f',.7),r_)
@part
def c_hat():
    H=nohead(); w=mat('#fffaf0',.75,sss=.05); lathe(w,[(.90,0),(.93,.05),(.93,.50),(.90,.55)],(0,.05,.52),(math.radians(6),0,0),(1,.95,1),H); blob([((.62*math.cos(a),.05+.58*math.sin(a),1.36),(.46,.46,.40)) for a in np.arange(7)*2*math.pi/7]+[((0,.05,1.50),(.8,.8,.42)),((0,.05,1.10),(.86,.82,.24))],w,.04,8,None,H)
@part
def c_hair():
    H=nohead(); h=mat('#8a827c',.55); blob([((s*.94,.10,.02),(.2,.42,.44)) for s in (-1,1)],h,.035,8,None,H); blob([((s*.23,-.92,-.31),(.30,.12,.12),(0,s*.12,0)) for s in (-1,1)]+[((s*.50,-.80,-.25),(.11,.09,.09)) for s in (-1,1)],h,.025,8,None,H)
# ---------- from behind, when they walk away ----------
@part
def b_torso(): mt=m(.7); torso(mt,.07); fold(m(.8,'#d0d0d0')); tube(m(.8,'#dadada'),[(-.40,-.40,.24),(0,-.52,.16),(.40,-.40,.24)],.05)
@part
def b_hair(): H=H_(); B(H,[((0,-.02,.10),(1.10,.98,1.02)),((0,-.40,-.42),(.86,.58,.50)),((-.80,-.10,-.40),(.30,.5,.42)),((.80,-.10,-.40),(.30,.5,.42))],10); [tube(m(.8,'#d0d0d0'),[(x*.5,-.98,.55),(x*.8,-1.02,-.1),(x*.78,-.92,-.75)],.02,parent=H) for x in (-.7,-.25,.25,.7)]
@part
def b_long(): H=H_(); B(H,[((0,-.02,.10),(1.10,.98,1.02))]+[((0,-.42+.008*i,-.35-.10*i),(.98-.018*i,.52,.40)) for i in range(14)],10); [tube(m(.8,'#d0d0d0'),[(x*.5,-1.0,.45),(x*.9,-1.0,-.4),(x*.8,-.92,-1.5)],.02,parent=H) for x in (-.7,-.25,.25,.7)]
@part
def b_scarf(): H=H_(); mt=m(.7); blob([((0,.0,.05),(1.10,1.02,1.08)),((0,-.10,-.75),(.88,.72,.42)),((0,-.16,-1.05),(1.02,.72,.36)),((0,-.30,-1.45),(.70,.56,.62)),((0,-.34,-1.95),(.34,.46,.38))],mt,.035,14,None,H); [tube(m(.75,'#d4d4d4'),[(s*.75,-.62,-.72),(s*.3,-.86,-1.05),(s*.08,-.90,-1.7)],.03,parent=H,taper=[.2,1,.2]) for s in (-1,1)]
# ---------- skin ----------
@part
def b_head(): mt=m(.5); H=H_(); sphere(mt,(0,0,0),R,parent=H); [sphere(mt,(s*.985,.06,-.04),(.13,.10,.18),parent=H) for s in (-1,1)]; cyl(mt,(0,.02,.40),.30,.5,.05)
@part
def b_short(): H=H_(); B(H,[((0,.0,.14),(1.05,.98,.98)),((0,-.42,-.10),(.84,.60,.62)),((0,-.52,-.48),(.60,.44,.30))],10); [tube(m(.8,'#d0d0d0'),[(x*.4,-1.00,.50),(x*.62,-1.04,.05),(x*.52,-.98,-.45)],.018,parent=H) for x in (-.6,-.2,.2,.6)]
@part
def b_bun(): H=H_(); B(H,[((0,.0,.12),(1.06,.98,1.0)),((0,-.42,-.20),(.86,.58,.62)),((0,-.10,1.22),(.36,.36,.34))],10); [tube(m(.8,'#d0d0d0'),[(x*.9,-.86,-.45),(x*.7,-1.0,.15),(x*.3,-.72,.80)],.018,parent=H) for x in (-.8,-.35,.35,.8)]
def ring(n): return [(math.cos(i*2.39996)*math.sqrt(1-z*z),math.sin(i*2.39996)*math.sqrt(1-z*z),z) for i in range(n) for z in [1-(2*i+1)/n]]
@part
def b_curl():
    H=H_(); q=np.random.default_rng(4); L=[((0,-.02,.12),(1.06,.94,1.0)),((0,-.40,-.35),(.86,.52,.52))]
    L+=[((x*1.12,y*1.0,.14+z*1.10),q.uniform(.25,.34)) for x,y,z in ring(100) if y<.25 and z>-.72]
    B(H,L+[((s*1.02,.0,z),.3) for s in (-1,1) for z in (.2,-.1,-.4,-.7)],5)
@part
def b_curlm():
    H=H_(); q=np.random.default_rng(8); L=[((0,.0,.14),(1.02,.94,.94)),((0,-.42,-.12),(.80,.54,.56))]
    L+=[((x*1.0,y*.98,.16+z*.98),q.uniform(.17,.24)) for x,y,z in ring(170) if y<.25 and z>-.55]
    B(H,L,3)
@part
def b_two():
    H=H_(); B(H,[((0,.0,.14),(1.05,.98,.98)),((0,-.42,-.10),(.84,.60,.62))]+[((s*.95,-.10,.10),(.18,.36,.36)) for s in (-1,1)]+[((s*(1.16+.05*i),-.10-.02*i,-.32-.30*i),(.23-.02*i,.22-.02*i,.21)) for s in (-1,1) for i in range(5)],4); tube(m(.8,'#c4c4c4'),[(0,-.55,1.02),(0,-.90,.72),(0,-1.04,.2),(0,-.98,-.55)],.022,parent=H)
@part
def b_tail():
    H=H_(); B(H,[((0,.0,.14),(1.05,.98,.98)),((0,-.42,-.10),(.84,.60,.62)),((-1.02,-.30,.70),(.34,.30,.32)),((-1.36,-.34,.36),(.30,.28,.42),(0,.35,0)),((-1.46,-.34,-.14),(.24,.24,.40),(0,-.1,0)),((-1.36,-.32,-.52),(.13,.15,.24),(0,-.4,0))],8); [tube(m(.8,'#d0d0d0'),[(.6-x*.2,-.98,-.45),(.1-x*.4,-1.06,.15),(-.62,-.70,.62)],.018,parent=H) for x in (0,1,2)]
@part
def skin():
    mt=m(.5); H=H_(); head(mt,H); sphere(mt,F(0,-.13,.03),(.13,.12,.11),parent=H); cyl(mt,(0,.02,.40),.30,.5,.05)
@part
def skinv():   # under a headscarf no ears are seen
    mt=m(.5); H=H_(); sphere(mt,(0,0,0),R,parent=H); sphere(mt,F(0,-.13,.03),(.13,.12,.11),parent=H); cyl(mt,(0,.02,.40),.30,.5,.05)
@part
def skinb():
    mt=m(.5); H=H_(); head(mt,H); sphere(mt,F(0,-.13,.03),(.19,.17,.15),parent=H); cyl(mt,(0,.02,.40),.30,.5,.05)
@part
def arms():
    mt=m(.5); [tube(mt,[(s*.88,.02,-.5),(s*.98,-.02,-1.1),(s*1.05,-.08,-2.30)],.21) for s in (-1,1)]; hand(mt)
# ---------- worn inside ----------
@part
def tee():
    mt=m(.75); torso(mt,0,False); blob([((s*.86,.03,-.52),(.36,.37,.36),(0,s*-.25,0)) for s in (-1,1)],mt,.04,8); torus(m(.7,'#dcdcdc'),(0,.02,.33),.37,.055,(math.radians(8),0,0))
@part
def shirt():
    mt=m(.6); torso(mt); fold(m(.8,'#cfcfcf'))
    for s in (-1,1): blob([((s*.20,-.47,.26),(.24,.07,.13),(.35,s*.55,s*.25))],mt,.02,5)
    tube(m(.7,'#d8d8d8'),[(0,-.52,.12),(0,-.68,-.4),(0,-.69,-1.2),(0,-.66,-2.1),(0,-.52,-2.6)],.03)
    for z in (-.12,-.52,-.92,-1.32): sphere(m(.3,'#a9a9a9'),(0,-.62-(.08 if z<-.3 else 0),z),(.055,.04,.055))
@part
def knit():
    mt=mat(W,.9,bump=('n',22,.5)); torso(mt,.05); fold(m(.9,'#cdcdcd')); [torus(mt,(0,.02,.36+.10*i),.36-.012*i,.085) for i in range(2)]
    tube(m(.9,'#e2e2e2'),[(-.66,-.42,-.55),(-.33,-.66,-.62),(0,-.72,-.64),(.33,-.66,-.62),(.66,-.42,-.55)],.03)
@part
def blouse():
    mt=m(.6); torso(mt); fold(m(.8,'#cfcfcf')); blob([((.25*math.cos(a)*1.55,.02+.25*math.sin(a)*1.75,.30),(.17,.15,.09)) for a in np.arange(11)*2*math.pi/11],m(.6,'#ffffff'),.02,5)
# ---------- worn over it ----------
def cutfront(o,top=.30,low=.34,z0=.5):
    """opens a coat at the front"""
    me=bpy.data.meshes.new('k'); b=bmesh.new(); v=[b.verts.new((x,y,z)) for y in (-3,-.0) for x,z in ((-top,z0),(top,z0),(low,-3),(-low,-3))]
    for f in ((0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)): b.faces.new([v[i] for i in f])
    bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(me); b.free(); k=link(bpy.data.objects.new('k',me)); k.hide_render=True; q=o.modifiers.new('c','BOOLEAN'); q.object=k; q.operation='DIFFERENCE'; q.solver='EXACT'
def lapel(mt,w=.20):
    for s in (-1,1): blob([((s*(.36+.02*i),-.60-.05*min(i,2),.20-.17*i),(w-.022*i,.07,.15),(0,s*.25,s*.25)) for i in range(5)],mt,.025,6)
def edge(mt,r=.05):
    for s in (-1,1): tube(mt,[(s*.33,-.52,.28),(s*.35,-.70,-.3),(s*.355,-.74,-1.0),(s*.36,-.72,-2.2),(s*.36,-.56,-2.68)],r)
def inside(): hold(torso(m(),.03))   # what is worn under it is another picture
@part
def coat():
    nohead(); inside(); mt=m(.7); o=torso(mt,.12); cutfront(o); lapel(m(.7,'#e6e6e6'),.23); edge(m(.7,'#dedede'),.045); fold(m(.8,'#c6c6c6'))
    for z in (-.75,-1.25): sphere(m(.3,'#8d8d8d'),(.50,-.76,z),(.075,.04,.075))
@part
def puffer():
    nohead(); inside(); mt=m(.35,coat=.3); B=[((0,.02,.05),(.68,.58,.45)),((-.74,.05,-.32),(.48,.48,.46)),((.74,.05,-.32),(.48,.48,.46))]+[((0,.04,-.42-.36*i),(1.02,.76,.235)) for i in range(7)]+[((s*(.92+.045*i),.0,-.55-.34*i),(.44,.46,.215)) for s in (-1,1) for i in range(6)]
    o=blob(B,mt,.035,3); cutfront(o); edge(m(.4,'#eeeeee'),.075); blob([((s*(.24+.12*i),-.44+.17*i,.36),(.17,.15,.19)) for s in (-1,1) for i in range(4)],mt,.03,8)
@part
def denim():
    nohead(); inside(); mt=mat(W,.85,bump=('n',60,.2)); o=torso(mt,.09); cutfront(o,.34,.40); st=m(.6,'#ffffff'); edge(m(.8,'#e0e0e0'),.05); fold(m(.8,'#c0c0c0'))
    for s in (-1,1): blob([((s*.36,-.50,.20),(.24,.08,.14),(.2,s*.5,s*.3))],mt,.02,5); box(m(.8,'#dadada'),(s*.62,-.66,-.72),(.32,.06,.12),.03,(0,0,s*.45)); sphere(m(.3,'#8d8d8d'),(s*.62,-.71,-.74),.04)
@part
def cardi():
    nohead(); inside(); mt=mat(W,.95,bump=('n',26,.5)); o=torso(mt,.08); cutfront(o,.22,.36); edge(mat('#e6e6e6',.95,bump=('n',26,.5)),.085); fold(m(.9,'#c6c6c6')); [sphere(m(.4,'#8d8d8d'),(.36,-.80,z),(.06,.04,.06)) for z in (-.8,-1.25)]
# ---------- hair: drawn without what the head hides ----------
def B(H,parts,sm=10,v=.035): return blob(parts,mat(W,.55),v,sm,None,H)
TOP=[((0,-.26,.66),(.78,.58,.40))]   # no bare skin between the hair and the fringe
def fringe(H,n=5): return [((x,-.72+.22*abs(x),.62-.16*abs(x)),(.26,.20,.17),(0,x*.8,0)) for x in np.linspace(-.62,.62,n)]
@part
def h_bob():
    H=nohead(); B(H,TOP+[((0,.20,.26),(1.09,.90,.88)),((-.98,.05,-.30),(.26,.42,.56)),((.98,.05,-.30),(.26,.42,.56)),((-.92,-.1,-.70),(.30,.34,.24)),((.92,-.1,-.70),(.30,.34,.24)),((-.55,-.62,.54),(.42,.26,.24),(0,-.45,0)),((-.12,-.74,.62),(.42,.22,.22),(0,-.1,0)),((.42,-.68,.58),(.42,.24,.22),(0,.35,0)),((.78,-.44,.36),(.24,.28,.26),(0,.6,0))],12)
@part
def h_long():
    H=nohead(); B(H,TOP+[((0,.22,.24),(1.10,.90,.90))]+[((s*(1.0+.04*i),.02-.03*i,-.15-.36*i),(.25,.34,.34)) for s in (-1,1) for i in range(5)]+[((-.40,-.66,.60),(.48,.24,.22),(0,-.5,0)),((.40,-.66,.60),(.48,.24,.22),(0,.5,0)),((-.82,-.40,.28),(.22,.28,.30)),((.82,-.40,.28),(.22,.28,.30))],12)
@part
def h_bun():
    H=nohead(); B(H,[((0,.22,.32),(1.07,.90,.80)),((0,.10,1.26),(.42,.40,.38)),((0,-.40,.84),(.34,.34,.18)),((-.46,-.60,.64),(.50,.26,.24),(0,-.5,0)),((.46,-.60,.64),(.50,.26,.24),(0,.5,0)),((-.95,.0,.10),(.18,.34,.36)),((.95,.0,.10),(.18,.34,.36))],14)
@part
def h_tail():
    H=nohead(); B(H,TOP+[((0,.20,.28),(1.07,.88,.84))]+fringe(H)+[((-.94,-.05,.12),(.18,.36,.36)),((.94,-.05,.12),(.18,.36,.36)),((1.12,.20,.70),(.34,.30,.32)),((1.42,.16,.36),(.30,.28,.42),(0,-.35,0)),((1.50,.10,-.14),(.24,.24,.40),(0,.1,0)),((1.40,.06,-.52),(.13,.15,.24),(0,.4,0))],10)
@part
def h_two():
    H=nohead(); B(H,TOP+[((0,.20,.28),(1.07,.88,.84))]+fringe(H)+[((s*.95,-.02,.10),(.18,.36,.36)) for s in (-1,1)]+[((s*(1.16+.05*i),-.05-.05*i,-.32-.30*i),(.23-.02*i,.22-.02*i,.21)) for s in (-1,1) for i in range(5)],4)
@part
def h_curl():
    H=nohead(); q=np.random.default_rng(4); L=TOP+[((0,.28,.30),(1.06,.84,.84))]
    for i in range(46): a=q.uniform(-.35,math.pi+.35); r=q.uniform(.98,1.22); L.append(((r*math.cos(a),q.uniform(-.25,.45),.16+r*math.sin(a)*.98),q.uniform(.24,.34)))
    L+=[((x,-.72+.25*abs(x),.66-.12*abs(x)),(.24,.2,.2)) for x in (-.6,-.3,0,.3,.6)]+[((s*1.02,.1,z),.3) for s in(-1,1) for z in(-.35,-.7)]; B(H,L,6)
@part
def h_short():
    H=nohead(); B(H,TOP+[((0,.24,.26),(1.05,.88,.84)),((-.94,-.02,.12),(.15,.34,.32)),((.94,-.02,.12),(.15,.34,.32)),((-.52,-.60,.62),(.38,.26,.22),(0,-.5,0)),((-.05,-.70,.76),(.52,.24,.20),(0,-.12,0)),((.48,-.60,.66),(.42,.26,.20),(0,.45,0))],12)
@part
def h_quiff():
    H=nohead(); B(H,[((0,.26,.28),(1.05,.86,.82)),((-.94,.02,.10),(.14,.32,.30)),((.94,.02,.10),(.14,.32,.30)),((-.42,-.44,.90),(.46,.36,.26),(0,-.35,0)),((.06,-.52,1.04),(.52,.34,.28),(0,.05,0)),((.52,-.44,.90),(.38,.34,.24),(0,.5,0)),((.30,-.55,1.18),(.30,.24,.18),(0,.3,0))],9)
@part
def h_curlm():
    H=nohead(); q=np.random.default_rng(8); L=TOP+[((0,.26,.28),(1.04,.84,.80))]
    for i in range(40): a=q.uniform(.12,math.pi-.12); r=q.uniform(.94,1.10); L.append(((r*math.cos(a),q.uniform(-.45,.3),.16+r*math.sin(a)),q.uniform(.17,.24)))
    L+=[((x,-.70+.25*abs(x),.68-.14*abs(x)),.19) for x in (-.6,-.36,-.12,.12,.36,.6)]; B(H,L,3)
@part
def h_crop():
    H=nohead(); B(H,[((0,.16,.20),(1.03,.92,.86)),((0,-.46,.66),(.66,.42,.24))],14)
@part
def h_bald():
    H=nohead(); B(H,[((-.95,.14,-.02),(.17,.40,.40)),((.95,.14,-.02),(.17,.40,.40)),((0,.80,-.1),(.8,.25,.45))])
@part
def h_scarf():
    """a soft headscarf: one smooth hood with an oval opening for the face, laid once around the neck and falling over the chest"""
    H=nohead(); mt=m(.7); o=sphere(mt,(0,.10,.03),(1.09,1.04,1.10),parent=H); k=sphere(mt,(0,-1.05,-.10),(.79,.80,.86),parent=H); k.hide_render=True; q=o.modifiers.new('c','BOOLEAN'); q.object=k; q.operation='DIFFERENCE'; q.solver='EXACT'
    P=[]
    for a in np.linspace(0,2*math.pi,49)[:-1]:
        c,s_=math.cos(a),math.sin(a); lo,hi=.2,1.2
        for _ in range(30):   # where the hood and the opening meet
            t=(lo+hi)/2; x,z=t*.79*c,t*.86*s_-.10; y1=.10-1.04*math.sqrt(max(0,1-(x/1.09)**2-((z-.03)/1.10)**2)); y2=-1.05+.80*math.sqrt(max(0,1-min(1,t*t)))
            if y2>y1: lo=t
            else: hi=t
        P.append((x,y1+.02,z))
    tube(m(.7,'#e9e9e9'),P,.062,parent=H,cyclic=True)
    blob([((0,.02,.36),(.80,.68,.30)),((0,-.10,.10),(.92,.70,.36)),((0,-.20,-.20),(.94,.64,.40)),((0,-.34,-.50),(.76,.46,.40)),((.08,-.40,-.80),(.50,.34,.34))],mt,.035,16)
    for A in ([(-.80,-.40,.42),(-.35,-.78,.10),(.25,-.92,-.12),(.80,-.62,-.10)],[(-.92,-.42,.12),(-.45,-.84,-.24),(.15,-.95,-.42),(.72,-.68,-.36)],[(.70,-.52,.44),(.30,-.76,.30),(-.10,-.80,.26)]): tube(m(.75,'#d4d4d4'),A,.045,taper=[.2,1,1,.2][:len(A)] if len(A)==4 else [.2,1,.2])
@part
def f_must():
    H=nohead(); B(H,[((-.22,-.92,-.31),(.28,.13,.12),(0,.25,0)),((.22,-.92,-.31),(.28,.13,.12),(0,-.25,0))],8,.025)
@part
def f_beard():
    H=H_(); hold(head(m(),H)); B(H,[((0,-.34,-.62),(.64,.52,.42)),((-.66,-.18,-.36),(.32,.42,.46)),((.66,-.18,-.36),(.32,.42,.46)),((0,-.56,-.84),(.38,.30,.26)),((-.22,-.92,-.30),(.26,.12,.11),(0,.25,0)),((.22,-.92,-.30),(.26,.12,.11),(0,-.25,0))])
# ---------- the face ----------
def eyes(k):
    H=nohead(); bk=mat('#1c0f0c',.08,coat=1); wh=mat('#ffffff',.2,coat=1); 
    for s in (-1,1):
        e=F(s*.35,.05,-.03)
        if k=='iris': sphere(m(.25,coat=1),e,(.135,.075,.165),parent=H)
        if k=='pup': hold(sphere(m(),(e[0],e[1]+.02,e[2]),(.135,.075,.165),parent=H)) if False else None; sphere(bk,(e[0],e[1]-.025,e[2]),(.088,.07,.112),parent=H); sphere(wh,(e[0]+.040,e[1]-.095,e[2]+.055),.036,parent=H)
@part
def e_iris(): eyes('iris')
@part
def e_pup(): eyes('pup')
@part
def e_lash():
    H=nohead(); bk=mat('#23130e',.3)
    for s in (-1,1): tube(bk,[F(s*.35-.14,.10,.055),F(s*.35,.215,.055),F(s*.35+.14,.10,.055)],.026,parent=H,taper=[.6,1,.6]); [tube(bk,[F(s*(.35+a),b,.05),F(s*(.35+a*1.9),b+.07,.07)],.018,parent=H,taper=[1,.3]) for a,b in ((.10,.17),(.135,.11))]
@part
def e_glad():
    H=nohead(); bk=mat('#23130e',.1,coat=1); [tube(bk,[F(s*.36-.14,.01,.0),F(s*.36,.13,.0),F(s*.36+.14,.01,.0)],.034,parent=H) for s in (-1,1)]
def brow(up,tilt):
    H=nohead(); [tube(mat('#e4e4e4',.6),[F(s*.20,.35+up+tilt,.01),F(s*.35,.42+up,.01),F(s*.51,.36+up-tilt*.6,.01)],.044,parent=H,taper=[.7,1,.6]) for s in (-1,1)]
@part
def b_calm(): brow(0,0)
@part
def b_glad(): brow(.07,0)
@part
def b_sad(): brow(.05,.10)
lip=lambda: mat('#a8443c',.4)
@part
def m_smile(): H=nohead(); tube(lip(),[F(-.19,-.42,.0),F(0,-.50,.0),F(.19,-.42,.0)],.030,parent=H,taper=[.6,1,.6])
@part
def m_flat(): H=nohead(); tube(lip(),[F(-.17,-.49,.0),F(-.05,-.44,.0),F(.06,-.455,.0),F(.18,-.50,.0)],.030,parent=H,taper=[.6,1,1,.6])
@part
def m_laugh():
    H=nohead(); q=empty(F(0,-.40,-.045),(math.radians(24),0,0),1,H); shape2d(mat('#7c1f22',.5),[(.27*math.cos(a),.24*math.sin(a)) for a in np.linspace(math.pi,2*math.pi,24)],.02,.02,(0,0,.05),parent=q); sphere(mat('#ef7d7d',.4),(0,-.02,-.11),(.13,.03,.055),parent=q); box(mat('#ffffff',.2,coat=1),(0,-.03,.025),(.36,.02,.05),.01,parent=q)
@part
def x_cheek(): H=nohead(); [sphere(mat('#ef7f6c',.6,sss=.2),F(s*.60,-.24,-.035),(.17,.06,.115),(0,0,s*.55),H) for s in (-1,1)]
@part
def x_freck(): H=nohead(); [sphere(mat('#a5603a',.7),F(s*x,z,-.002),.022,parent=H) for s in (-1,1) for x,z in ((.42,-.20),(.54,-.14),(.62,-.24),(.50,-.28),(.70,-.17))]
@part
def x_old(): H=nohead(); mt=mat('#b5714f',.7); [tube(mt,[F(s*.60,.12,-.012),F(s*.70,.16+.05,-.012)],.013,parent=H) for s in (-1,1)]; [tube(mt,[F(s*.62,.05,-.012),F(s*.73,.05,-.012)],.013,parent=H) for s in (-1,1)]; [tube(mt,[F(s*.27,-.24,-.012),F(s*.33,-.36,-.012),F(s*.33,-.46,-.012)],.013,parent=H) for s in (-1,1)]
# ---------- things they wear ----------
def rims(H,sq):
    g=mat(W,.25,.0,coat=1)
    for s in (-1,1):
        c=F(s*.36,.03,.13)
        if sq: q=empty(c,(0,0,s*.25),1,H); a,b=.25,.19; tube(g,[(-a,0,-b*.7),(-a,0,b*.8),(-a*.8,0,b),(a*.8,0,b),(a,0,b*.8),(a,0,-b*.7),(a*.7,0,-b),(-a*.7,0,-b)],.034,parent=q,cyclic=True)
        else: torus(g,c,.235,.028,(math.pi/2,0,s*.25),H)
        tube(g,[F(s*.60,.08,.14),(s*.90,-.30,.10),(s*1.0,.02,.06)],.022,parent=H)
    tube(g,[F(-.13,.06,.16),F(0,.10,.17),F(.13,.06,.16)],.024,parent=H)
@part
def a_round(): rims(nohead(),0)
@part
def a_square(): rims(nohead(),1)
def dome(mt,H,z=.42,top=.90): return lathe(mt,soft([(1.10,0),(1.12,.18),(1.04,.44),(.80,top*.78),(.45,top*.95),(0,top)]),(0,.06,z),(math.radians(7),0,0),(1,.96,1),H)
@part
def a_cap():
    H=nohead(); c=m(.55); dome(c,H); sphere(c,(0,-.04,1.33),.085,parent=H); blob([((0,-.98,.50),(.74,.50,.06),(math.radians(14),0,0))],m(.55,'#e4e4e4'),.026,8,None,H)
@part
def a_beanie():
    H=nohead(); c=mat(W,.9,bump=('n',24,.5)); dome(c,H,.46,1.0); blob([((1.08*math.cos(a),.04+1.02*math.sin(a),.52-.10*math.sin(a+math.pi)*-1),(.20,.20,.17)) for a in np.arange(26)*2*math.pi/26],mat('#ffffff',.9,bump=('n',24,.5)),.03,5,None,H); q=np.random.default_rng(2); blob([((.20*math.cos(a)*math.sin(b),.20*math.sin(a)*math.sin(b),1.60+.20*math.cos(b)),.10) for a,b in zip(q.uniform(0,6.28,60),q.uniform(0,3.14,60))],mat('#ffffff',.9),.02,2,None,H)
@part
def a_beret():
    H=nohead(); c=m(.8); blob([((.10,.10,.86),(1.10,.98,.34),(0,.16,0)),((0,.05,.62),(1.02,.90,.22))],c,.03,12,None,H); tube(c,[(.16,.05,1.12),(.17,.05,1.30)],.05,parent=H)
@part
def a_straw():
    H=nohead(); c=mat(W,.8,bump=('n',40,.35)); lathe(c,[(0,.0),(1.62,-.10),(1.68,-.05),(1.62,.02),(1.0,.12)],(0,.02,.56),(math.radians(10),0,0),1,H); dome(c,H,.56,.62); torus(m(.6,'#8f8f8f'),(0,.05,.70),1.10,.07,(math.radians(8),0,0),H,(1,.96,1.6))
@part
def a_scarf():
    H=H_(); hold(head(m(),H)); c=mat(W,.95,bump=('n',20,.5)); [torus(c,(0,.02,.22+.13*i),.50-.05*i,.17,(math.radians(6),0,0)) for i in range(2)]; tube(c,[(.30,-.50,.18),(.38,-.80,-.3),(.36,-.86,-.95)],.17,taper=[1,1,.9]); [tube(c,[(.36+x,-.86,-.95),(.36+x*1.2,-.87,-1.18)],.035) for x in (-.12,-.04,.04,.12)]
@part
def a_band(): H=nohead(); q=empty((0,.0,.18),(math.radians(-14),0,0),1,H); c=m(.35,coat=.6); tube(c,[(1.15*math.cos(a),0,1.10*math.sin(a)) for a in np.linspace(.12,math.pi-.12,15)],.085,parent=q); blob([((s*(.10+.22*t),-.02,.0),(.08,.07,.07+.10*t)) for s in (-1,1) for t in np.linspace(0,1,6)],c,.018,6,None,q,(.55,-.08,1.0),(0,.55,0))
@part
def a_flower(): H=nohead(); f=empty((.70,-.72,.72),(math.radians(-25),0,math.radians(35)),1.15,H); [sphere(m(.5),(.17*math.cos(a),0,.17*math.sin(a)),(.12,.05,.12),parent=f) for a in np.arange(6)*math.pi/3]; sphere(m(.5,'#ffd23f'),(0,-.05,0),.09,parent=f)
@part
def a_pearl(): [sphere(mat('#fffaf0',.2,coat=1),(.52*math.sin(a),.02-.56*math.cos(a),.16-.16*math.cos(a)),.07) for a in np.linspace(-1.25,1.25,13)]
@part
def a_ear(): H=nohead(); [ (sphere(m(.15,'#ffd257',metal=1),(s*1.05,-.06,-.34),.075,parent=H)) for s in (-1,1)]
@part
def a_bag():
    c=m(.55); tube(c,[(-.62,-.36,.10),(-.1,-.80,-.55),(.55,-.80,-1.35),(.80,-.70,-1.8)],.065); box(c,(.86,-.72,-2.15),(.78,.30,.66),.12,(0,0,.4)); box(m(.55,'#dcdcdc'),(.80,-.88,-2.02),(.78,.06,.34),.05,(0,0,.4))
@part
def a_phones(): H=nohead(); c=m(.3,coat=.6); tube(c,[(1.13*math.cos(a),.05,1.18*math.sin(a)) for a in np.linspace(.0,math.pi,15)],.085,parent=H); [blob([((s*1.12,.02,-.05),(.15,.28,.32))],c,.03,4,None,H) for s in (-1,1)]
TALL='b_torso b_long b_scarf hands l_bare l_pants l_skirt l_shoes c_jacket arms tee shirt knit blouse coat puffer denim cardi a_bag a_scarf'.split()   # down to the shoes; everything else ends at the counter
def shot(n):
    big=n in TALL; s=reset(440,840 if big else 560,int(os.environ.get('SPP','28'))); world('#fff6ea','#cdb9a8',.62); area((-6,-8,8),(0,0,1.2),1500,3,'#fff1dc'); area((7,-7,3),(0,0,1.2),420,6,'#ffeee6'); area((2,6,7),(0,0,1.5),900,3,'#ffe9cc'); camera((0,-14,1.93-1.25*big),(0,0,.80-1.25*big),ortho=7.5 if big else 5.0)
    s.view_settings.look='None'; P[n](); render('gu_'+n+'.png')
if __name__=='__main__':
    for a in sys.argv[1:] or P: shot(a)
