"""The neighbours who order. python people.py <name>[+] ...   (+ = happy face)  writes who_<name>.png / glad_<name>.png"""
from bake import *
def soft(P,n=8):
    """smooth profile through the points"""
    P=[np.array(p,float) for p in P]; P=[2*P[0]-P[1]]+P+[2*P[-1]-P[-2]]; o=[]
    for i in range(1,len(P)-2):
        for t in np.linspace(0,1,n+1)[:-1]: a,b,c,d=P[i-1:i+3]; q=.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3); o.append((max(0,q[0]),q[1]))
    return o+[tuple(P[-2])]
def person(n,glad=False):
    P=dict(
     nermin=dict(skin='#f3c3a0',top='#8f6bb8',hair='#d9d4d0'), can=dict(skin='#eab48c',top='#3f9bd8',hair='#5a3018'), riza=dict(skin='#e2a27a',top='#27476e',hair='#f4f0ea'), elif_=dict(skin='#d99a70',top='#3a6fc4',hair='#2b1a14'),
     hasan=dict(skin='#efb996',top='#6f8f4e',hair='#e9e4dc'), defne=dict(skin='#c98a62',top='#f2a23c',hair='#4a2414'), kemal=dict(skin='#e8ac84',top='#fbf6ec',hair='#7d7672'), sevgi=dict(skin='#f6cbb0',top='#d9536a',hair='#b5562a'))[n]
    sk=mat(P['skin'],.5,sss=.12); hr=mat(P['hair'],.55,sss=.04); tp=mat(P['top'],.65); bk=mat('#23130e',.08,coat=1); wh=mat('#ffffff',.2,coat=1); red=mat('#b8323a',.4); lip=mat('#a8443c',.4)
    H=empty((0,0,1.33),(0,0,0)); kid=n=='can'
    # body
    blob([((0,.05,-.55),(1.02,.62,.72)),((0,.02,.05),(.62,.46,.42)),((-.82,.05,-.55),(.36,.38,.62)),((.82,.05,-.55),(.36,.38,.62))],tp,.045,16)
    cyl(sk,(0,.02,.40),.30,.4,.05)
    # head
    R=(1.0,.92,.98) if not kid else (1.02,.94,.95); sphere(sk,(0,0,0),R,parent=H)
    if n!='kemal' or 1:
        for s in (-1,1): sphere(sk,(s*1.0,.05,-.08),(.17,.12,.22),parent=H)
    F=lambda x,z,o=0:(x,-R[1]*math.sqrt(max(0,1-(x/R[0])**2-(z/R[2])**2))-o,z)   # a point on the face
    for s in (-1,1):
        if glad: tube(bk,[F(s*.36-.13,.02,.0),F(s*.36,.13,.0),F(s*.36+.13,.02,.0)],.032,parent=H)
        else:
            e=F(s*.35,.05,-.03); sphere(bk,e,(.105,.07,.14),parent=H); sphere(wh,(e[0]+.035,e[1]-.065,e[2]+.055),.033,parent=H)
        c=F(s*.60,-.24,-.035); sphere(mat('#ef7f6c',.6,sss=.2),c,(.17,.06,.115),(0,0,s*.55),H)
    sphere(sk,F(0,-.13,.03),(.13,.12,.11) if n not in('riza','hasan') else (.19,.17,.15),parent=H)
    bw=hr if n not in ('defne','elif_') else mat('#1f120d',.6); up=.06 if glad else 0
    for s in (-1,1): tube(bw,[F(s*.20,.33+up,.01),F(s*.35,.39+up,.01),F(s*.51,.33+up,.01)],.036 if n not in('riza','hasan','kemal') else .062,parent=H,taper=[.7,1,.6])
    hidden=n in('riza',)
    if glad and not hidden:
        m=empty(F(0,-.42,-.045),(math.radians(24),0,0),1,H); shape2d(mat('#7c1f22',.5),[(.27*math.cos(a),.24*math.sin(a)) for a in np.linspace(math.pi,2*math.pi,24)],.02,.02,(0,0,.05),parent=m); sphere(mat('#ef7d7d',.4),(0,-.02,-.11),(.13,.03,.055),parent=m); box(wh,(0,-.03,.025),(.36,.02,.05),.01,parent=m)
    elif not hidden: tube(lip,[F(-.19,-.42,.0),F(0,-.50,.0),F(.19,-.42,.0)],.030,parent=H,taper=[.6,1,.6])
    B=lambda parts,m=hr,sm=10: blob(parts,m,.035,sm,None,H)
    if n=='nermin':
        B([((0,.22,.36),(1.06,.90,.76)),((0,-.40,.80),(.30,.34,.20)),((0,.10,1.22),(.42,.40,.36)),((-.40,-.50,.72),(.52,.34,.26),(0,.50,0)),((.40,-.50,.72),(.52,.34,.26),(0,-.50,0)),((-.80,-.34,.40),(.24,.32,.34),(0,.2,0)),((.80,-.34,.40),(.24,.32,.34),(0,-.2,0)),((-.95,.0,.10),(.18,.34,.36)),((.95,.0,.10),(.18,.34,.36))],sm=14)
        g=mat('#c8963c',.2,1)
        for s in (-1,1): c=F(s*.36,.03,.13); torus(g,c,.235,.024,(math.pi/2,0,s*.25),H)
        tube(g,[F(-.13,.06,.16),F(0,.10,.17),F(.13,.06,.16)],.022,parent=H); [sphere(wh,(x,-.50+.05*abs(x)*2,.30-.22*(1-abs(x)*1.8)),.065) for x in (-.42,-.28,-.14,0,.14,.28,.42)]
    if n=='can':
        c=mat('#e2453c',.55); B([((0,.24,.10),(1.05,.86,.74)),((-.86,-.30,.30),(.20,.30,.20)),((.86,-.30,.30),(.20,.30,.20)),((-.45,-.72,.40),(.26,.16,.13),(0,.3,0)),((.10,-.82,.44),(.30,.14,.12))]); lathe(c,soft([(1.10,0),(1.10,.20),(1.02,.46),(.80,.70),(.45,.84),(0,.89)]),(0,.06,.44),(math.radians(7),0,0),(1,.96,1),H); sphere(c,(0,-.04,1.33),.085,parent=H)
        blob([((0,-.98,.50),(.74,.50,.06),(math.radians(14),0,0))],c,.026,8,None,H); sphere(mat('#ffd23f',.5),(0,-.99,.86),(.17,.05,.17),parent=H); box(mat('#ffd23f',.6),(0,-.62,-.16),(.42,.06,.10),.04)
        for s in (-1,1): tube(mat('#e0a03a',.6),[(s*.42,-.30,.32),(s*.50,-.58,-.15),(s*.52,-.62,-.7)],.075)
    if n=='riza':
        beard=[((0,-.34,-.62),(.66,.54,.50)),((-.66,-.18,-.36),(.32,.42,.46)),((.66,-.18,-.36),(.32,.42,.46)),((0,-.56,-.86),(.40,.32,.34)),((0,.3,.1),(1.02,.76,.62))]; B(beard); B([((-.22,-.92,-.30),(.27,.13,.12),(0,.25,0)),((.22,-.92,-.30),(.27,.13,.12),(0,-.25,0))])
        if glad: sphere(mat('#7c1f22',.5),(0,-.93,-.47),(.15,.05,.09),parent=H)
        else: tube(lip,[(-.12,-.95,-.44),(0,-.97,-.48),(.12,-.95,-.44)],.03,parent=H)
        w=mat('#fbf7ee',.6); d=mat('#1d2f4c',.5); lathe(d,[(.98,0),(1.0,.26),(.98,.28)],(0,.04,.48),(math.radians(8),0,0),(1,.95,1),H); lathe(w,soft([(.98,.0),(1.16,.12),(1.24,.26),(1.14,.40),(.7,.50),(0,.52)]),(0,.02,.74),(math.radians(8),0,0),(1,.95,1),H); blob([((0,-.90,.54),(.62,.36,.05),(math.radians(14),0,0))],mat('#14202f',.15,coat=1),.028,6,None,H); sphere(mat('#e9b13a',.25,1),(0,-.95,.76),(.13,.05,.13),parent=H)
        for s in (-1,1): [sphere(mat('#e9b13a',.25,1),(s*.24,-.60,.0-.3*i),.06) for i in range(2)]
    if n=='elif_':
        c=mat('#2f62b8',.55); B([((0,.26,.18),(1.07,.86,.86)),((-.95,.1,-.45),(.26,.36,.66)),((.95,.1,-.45),(.26,.36,.66)),((-.80,-.42,.30),(.20,.24,.18)),((.80,-.42,.30),(.20,.24,.18))]); lathe(c,soft([(1.06,0),(1.10,.18),(1.02,.42),(.62,.60),(0,.66)]),(0,.08,.50),(math.radians(8),0,0),(1,.95,1),H); blob([((0,-.88,.55),(.60,.38,.05),(math.radians(14),0,0))],mat('#1d3d78',.3,coat=.6),.028,6,None,H)
        q=empty((0,-.90,.80),(math.radians(-6),0,0),1,H); box(mat('#fff6e2',.6),(0,0,0),(.34,.04,.22),.015,parent=q); tube(mat('#d9483f',.6),[(-.15,-.03,.09),(0,-.035,-.01),(.15,-.03,.09)],.014,parent=q); tube(mat('#7a4320',.6),[(-.62,-.34,.42),(-.1,-.62,-.1),(.60,-.55,-.8)],.07)
    if n=='hasan':
        B([((-.95,.14,-.02),(.17,.40,.40)),((.95,.14,-.02),(.17,.40,.40)),((0,.80,-.1),(.8,.25,.45))]); B([((-.24,-.93,-.30),(.32,.13,.13),(0,.30,0)),((.24,-.93,-.30),(.32,.13,.13),(0,-.30,0)),((0,-.95,-.27),(.15,.12,.11))])
        c=mat('#a98455',.8,bump=('n',40,.25)); blob([((0,.05,.68),(1.08,.98,.34)),((0,-.62,.60),(.66,.44,.12),(math.radians(14),0,0))],c,.03,12,None,H); sphere(c,(0,.02,1.02),.07,parent=H)
        for s in (-1,1): tube(mat('#55703a',.6),[(s*.10,-.42,.35),(s*.22,-.60,.0),(s*.12,-.66,-.7)],.05)
    if n=='defne':
        q=np.random.default_rng(4); L=[((0,.28,.30),(1.06,.84,.84))]
        for i in range(46): a=q.uniform(-.35,math.pi+.35); r=q.uniform(.98,1.22); L.append(((r*math.cos(a),q.uniform(-.25,.45),.16+r*math.sin(a)*.98),q.uniform(.24,.34)))
        L+=[((x,-.72+.25*abs(x),.66-.12*abs(x)),(.24,.2,.2)) for x in (-.6,-.3,0,.3,.6)]+[((s*1.02,.1,z),.3) for s in(-1,1) for z in(-.35,-.7)]; B(L,sm=6)
        f=empty((.70,-.70,.72),(math.radians(-25),0,math.radians(35)),1.15,H); [sphere(mat('#ff7fa8',.5,sss=.1),(.17*math.cos(a),0,.17*math.sin(a)),(.12,.05,.12),parent=f) for a in np.arange(6)*math.pi/3]; sphere(mat('#ffd23f',.5),(0,-.05,0),.09,parent=f); box(mat('#4f9a5a',.7),(0,-.50,-.62),(.95,.16,.9),.12)
        for s in (-1,1): tube(mat('#4f9a5a',.7),[(s*.34,-.30,.36),(s*.38,-.54,.0),(s*.38,-.56,-.3)],.07)
    if n=='kemal':
        w=mat('#fffaf0',.75,sss=.05); B([((-.92,.16,.02),(.2,.45,.46)),((.92,.16,.02),(.2,.45,.46))]); B([((-.22,-.92,-.31),(.30,.12,.11),(0,-.12,0)),((.22,-.92,-.31),(.30,.12,.11),(0,.12,0)),((-.50,-.80,-.25),(.10,.09,.09)),((.50,-.80,-.25),(.10,.09,.09))],sm=8)
        lathe(w,[(.90,0),(.93,.05),(.93,.50),(.90,.55)],(0,.05,.52),(math.radians(6),0,0),(1,.95,1),H); blob([((.62*math.cos(a),.05+.58*math.sin(a),1.36),(.46,.46,.40)) for a in np.arange(7)*2*math.pi/7]+[((0,.05,1.50),(.8,.8,.42))],w,.04,8,None,H)
        tube(mat('#d9483f',.6),[(-.40,-.28,.36),(0,-.56,.18),(.40,-.28,.36)],.12); [sphere(mat('#d9483f',.4),(s*.24,-.62,-.12-.32*i),.06) for s in(-1,1) for i in range(2)]
    if n=='sevgi':
        B([((0,.20,.26),(1.09,.90,.88)),((-.98,.05,-.30),(.26,.42,.56)),((.98,.05,-.30),(.26,.42,.56)),((-.92,-.1,-.70),(.30,.34,.24)),((.92,-.1,-.70),(.30,.34,.24)),((-.55,-.62,.54),(.42,.26,.24),(0,-.45,0)),((-.12,-.74,.62),(.42,.22,.22),(0,-.1,0)),((.42,-.68,.58),(.42,.24,.22),(0,.35,0)),((.78,-.44,.36),(.24,.28,.26),(0,.6,0))],sm=12)
        q=empty((0,.0,.18),(math.radians(-14),0,0),1,H); tube(mat('#2f9c8c',.35,coat=.6),[(1.13*math.cos(a),0,1.02*math.sin(a)) for a in np.linspace(.12,math.pi-.12,15)],.075,parent=q); blob([((s_*(.10+.22*t),-.02,.0),(.08,.07,.07+.10*t)) for s_ in (-1,1) for t in np.linspace(0,1,6)],mat('#2f9c8c',.35,coat=.6),.018,6,None,q,(.55,-.08,.93),(0,.55,0))
        [sphere(mat('#ffe9c8',.5),(s*.17,-.50,.30),(.20,.08,.13),(0,s*.5,0)) for s in(-1,1)]; tube(mat('#ffd23f',.4),[(.55,-.52,-.32),(.62,-.60,-.05),(.60,-.58,.18)],.045)
def chef(glad=False):
    """the old master, who teaches: one arm up, a finger in the air (glad: thumb up)"""
    person('kemal',glad); w=mat('#fbf6ec',.65); sk=mat('#e8ac84',.5,sss=.12); cuff=mat('#d9483f',.5)
    tube(w,[(.72,.0,-.30),(1.20,-.18,-.62),(1.52,-.42,-.42),(1.58,-.56,.02)],.27,taper=[1,1,.92,.84]); torus(cuff,(1.585,-.57,.06),.21,.06,(math.radians(-14),0,0))
    h=empty((1.60,-.62,.42),(0,math.radians(8),0)); sphere(sk,(0,0,0),(.27,.21,.25),parent=h)
    for i in range(3): sphere(sk,(-.02+.13*i-.10,-.17,.06-.035*i),(.095,.11,.12),parent=h)
    if glad: tube(sk,[(-.16,-.05,.12),(-.18,-.04,.32),(-.15,-.03,.50)],.095,parent=h); sphere(sk,(-.15,-.03,.50),.10,parent=h)
    else: tube(sk,[(-.10,-.02,.12),(-.10,-.02,.36),(-.09,-.03,.62)],.088,parent=h); sphere(sk,(-.09,-.03,.62),.09,parent=h); tube(sk,[(-.22,-.08,-.02),(-.12,-.22,.03),(.02,-.24,.02)],.08,parent=h)
    P=mat('#d9483f',.6); blob([((0,-.50,-.95),(.62,.18,.5))],P,.04,10)
def shot(n,glad):
    s=reset(480,480,int(__import__('os').environ.get('SPP','40'))); world('#fff3df','#c79a72',.6); area((-6,-8,8),(0,0,1.2),1500,3,'#ffe3b4'); area((7,-7,3),(0,0,1.2),420,6,'#ffe0d2'); area((2,6,7),(0,0,1.5),900,3,'#ffd9a0')
    if n=='face': person('kemal',glad); camera((0,-14,2.3),(0,0,1.62),ortho=3.62)   # the chef without his arm, for the round button and the speech strip
    elif n=='chef': chef(glad); camera((.35,-14,2.3),(.35,0,1.24),ortho=4.55)
    else: person(n,glad); camera((0,-14,2.3),(0,0,1.24),ortho=4.15)
    s.view_settings.look='None'; render('face_'+('glad' if glad else 'chef')+'.png' if n=='face' else ('glad_' if glad else 'who_')+n.strip('_')+'.png')
if __name__=='__main__':
    for a in sys.argv[1:]: shot(a.strip('+'),a.endswith('+'))
