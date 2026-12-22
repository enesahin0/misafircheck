from kit import *
def cat(parent=None,loc=(0,0,0),rot=(0,0,0),scale=1,look=(.0,.0),goggles=True):
    R=empty(loc,rot,scale,parent); fur=mat('#ffffff',.62,vcol=True,sss=.12,name='fur'); O=np.array(lin('#f08a24')); O2=np.array(lin('#c9560f')); C=np.array(lin('#fff0d6')); P=np.array(lin('#f59a96'))
    brass=mat('#e9a93a',.22,1); dark=mat('#2a1a1c',.35,coat=.6); red=mat('#d92b2b',.6,sss=.1); leather=mat('#6b3518',.55,bump=('n',30,.15))
    # body, legs, arms
    def cb(p):
        x,y,z=p.T; c=np.tile(O,(len(p),1)); st=sm(.55,.75,np.sin(z*13+np.abs(x)*3.2)); st*=sm(-.10,.25,y+np.abs(x)*.55); c=mix(c,O2,st*.85)
        c=mix(c,C,sm(1.12,.94,np.sqrt((x/.40)**2+((z-.78)/.55)**2))*sm(.0,-.22,y)); c=mix(c,C,sm(.26,.20,z)); return c
    blob([((0,0,.95),(.60,.52,.66)),((0,-.02,.62),(.66,.58,.48)),((-.33,-.10,.26),(.27,.34,.26)),((.33,-.10,.26),(.27,.34,.26)),((-.34,-.30,.16),(.25,.32,.16)),((.34,-.30,.16),(.25,.32,.16))],fur,.032,16,cb,R)
    def arm(ps):
        def ca(p): d=np.linalg.norm(p-np.array(ps[-1][0]),axis=1); c=np.tile(O,(len(p),1)); t=np.linalg.norm(p-np.array(ps[0][0]),axis=1); c=mix(c,O2,sm(.5,.8,np.sin(t*19))*.8); return mix(c,C,sm(.27,.20,d))
        blob(ps,fur,.026,12,ca,R)
    lerp=lambda a,b,r0,r1,n: [(tuple(np.array(a)*(1-t)+np.array(b)*t),r0*(1-t)+r1*t) for t in np.linspace(0,1,n)]
    arm(lerp((.50,-.05,1.28),(.98,-.22,1.52),.17,.15,7)+lerp((.98,-.22,1.52),(1.10,-.36,1.98),.15,.15,6)+[((1.10,-.40,2.06),.20)])
    arm(lerp((-.50,-.08,1.25),(-.80,-.42,.98),.17,.15,7)+lerp((-.80,-.42,.98),(-.56,-.74,1.0),.15,.15,5)+[((-.50,-.78,1.02),.20)])
    # tail
    tp=[(.35,.42,.45),(.95,.62,.45),(1.25,.62,.95),(1.10,.60,1.45),(1.34,.58,1.80)]; b=bpy.data.curves.new('t','CURVE'); pts=[]; 
    P0=[V(p) for p in tp]
    def cr(t): i=min(int(t),len(P0)-2); f=t-i; a,b_,c_,d=P0[max(i-1,0)],P0[i],P0[i+1],P0[min(i+2,len(P0)-1)]; return .5*((2*b_)+(c_-a)*f+(2*a-5*b_+4*c_-d)*f*f+(3*b_-a-3*c_+d)*f**3)
    T=[(tuple(cr(t)),.13+.03*math.sin(t/4*math.pi)) for t in np.linspace(0,3.999,40)]; TP=np.array([t[0] for t in T])
    def ct(p): i=np.argmin(((p[:,None]-TP[None])**2).sum(2),1); c=np.tile(O,(len(p),1)); c=mix(c,O2,sm(.3,.6,np.sin(i*.95))); return mix(c,C,sm(33,35,i.astype(float)))
    blob(T,fur,.028,8,ct,R)
    # head
    H=empty((0,-.04,2.05),(math.radians(-4)+look[0],math.radians(5),look[1]),1,R)
    def ch(p):
        x,y,z=p.T; ax=np.abs(x); c=np.tile(O,(len(p),1))
        f=sm(.25,.45,z)*sm(.10,-.2,y); s1=sm(.075,.045,ax)*sm(.36,.44,z); s2=sm(.065,.035,np.abs(ax-.24-.1*(z-.5)))*sm(.40,.48,z); c=mix(c,O2,np.maximum(s1,s2)*sm(.35,.0,y)*.9)
        ck=sm(.55,.8,np.sin(z*20+1.2))*sm(.72,.86,ax)*sm(.1,.0,z)*sm(-.45,-.3,z); c=mix(c,O2,ck*.85); bk=sm(.55,.8,np.sin(z*11))*sm(.1,.4,y); c=mix(c,O2,bk*.8)
        m=np.sqrt((x/.50)**2+((z+.33)/.30)**2); c=mix(c,C,sm(1.06,.92,m)*sm(-.2,-.45,y)); bl=np.sqrt((x/.11)**2+((z+.02)/.26)**2); c=mix(c,C,sm(1.1,.8,bl)*sm(-.4,-.6,y))
        e=np.sqrt(((ax-.665)/.17)**2+((z-.86)/.27)**2); c=mix(c,P,sm(1.05,.85,e)*sm(.02,-.06,y+.02)); return c
    ear=lambda s:[((s*(.60+.12*t),.04,.55+.66*t),(.33*(1-t)+.05,.15*(1-t)+.045,.11),(0,s*.25,0)) for t in np.linspace(0,1,10)]
    blob([((0,0,0),(.98,.84,.82)),((-.44,-.22,-.24),(.50,.55,.44)),((.44,-.22,-.24),(.50,.55,.44)),((-.17,-.80,-.27),(.24,.20,.19)),((.17,-.80,-.27),(.24,.20,.19)),((0,-.66,-.42),(.24,.22,.16))]+ear(-1)+ear(1),fur,.03,12,ch,H)
    W=mat('#ffffff',.12,coat=1,vcol=True); G1=np.array(lin('#2fb36a')); G2=np.array(lin('#0d5a3c')); K=np.array(lin('#0b0a10')); WH=np.array(lin('#ffffff'))
    for s in (-1,1):
        e=sphere(W,(s*.375,-.735,.10),(.235,.17,.285),(math.radians(-6),0,s*.18),H,128); cx=-s*.10+look[1]*.4
        def ce(p):
            x,y,z=p.T; d=np.sqrt(((x-cx)*.95)**2+((z+.02)*1.10)**2); c=np.tile(WH,(len(p),1)); g=G2*(1-sm(-.5,.5,-z)[:,None])+G1*sm(-.5,.5,-z)[:,None]; t=sm(.70,.67,d)*(y<0); c=c*(1-t[:,None])+(g*sm(.70,.58,d)[:,None]*.6+g*.4)*t[:,None]; return mix(c,K,sm(.44,.41,d)*(y<0))
        paint(e,ce); hl=mat('#ffffff',.3,emit=3)
        sphere(hl,(s*.375-.055,-.912,.20),(.056,.02,.062),(0,0,0),H); sphere(hl,(s*.375+.065,-.905,.02),(.026,.012,.028),(0,0,0),H)
        lid=mat('#e07a18',.6,sss=.1); q=sphere(lid,(s*.375,-.715,.125),(.262,.19,.292),(math.radians(-4),0,s*.18),H,64); bm=bmesh.new(); bm.from_mesh(q.data); bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,0,.88),plane_no=(s*.10,-.22,1),clear_inner=True); bm.to_mesh(q.data); bm.free(); so=q.modifiers.new('s','SOLIDIFY'); so.thickness=.06
        tube(mat('#7a2f0c',.6),[(s*.22,-.845,.45),(s*.39,-.80,.525),(s*.57,-.69,.485)],.034,parent=H,taper=[.7,1.2,.5])
        for k in (-1,0,1): tube(mat('#fff6e6',.4),[(s*.36,-.93,-.24+k*.045),(s*.72,-.98,-.20+k*.10),(s*1.12,-.84,-.22+k*.17)],.0095,parent=H,taper=[1.2,1,.3])
        for k in ((.20,-.24),(.28,-.30),(.19,-.33)): sphere(mat('#d9a06a',.6),(s*k[0],-.985+abs(k[0]-.2)*.4,k[1]),.013,parent=H,seg=12)
    n=blob([((-.05,0,.02),(.07,.05,.042)),((.05,0,.02),(.07,.05,.042)),((0,0,-.025),(.05,.045,.045))],mat('#e8606a',.25,coat=1,sss=.2),.009,6,None,H,(0,-1.0,-.13))
    mo=sphere(mat('#5a1220',.5),(0,-.905,-.47),(.165,.085,.125),(.25,0,0),H); sphere(mat('#f0707c',.35,coat=.5,sss=.2),(0,-.935,-.54),(.10,.05,.055),(.25,0,0),H)
    tube(mat('#8a3b22',.5),[(-.21,-.965,-.355),(-.11,-1.00,-.40),(0,-1.005,-.345),(.11,-1.00,-.40),(.21,-.965,-.355)],.0095,parent=H,taper=[.4,1,1,1,.4])
    sphere(mat('#ffffff',.2,coat=1),(-.07,-.975,-.425),(.026,.02,.045),parent=H); sphere(mat('#ffffff',.2,coat=1),(.07,-.975,-.425),(.026,.02,.045),parent=H)
    if goggles:
        G=empty((0,0,.55),(math.radians(-13),0,0),1,H); st=torus(leather,(0,0,0),.80,.05,(0,0,0),G,(1.0,.86,1.5))
        for s in (-1,1):
            g=empty((s*.25,-.70,.06),(math.radians(-22),0,s*.26),.86,G); lathe(brass,[(.17,.0),(.255,.0),(.27,.03),(.27,.12),(.245,.15),(.205,.15),(.19,.12),(.19,.05)],(0,0,0),(math.radians(90),0,0),1,g); lathe(leather,[(.0,-.06),(.25,-.06),(.262,.0),(0,.0)],(0,0,0),(math.radians(90),0,0),1,g)
            sphere(mat('#1fa0c9',.05,coat=1,metal=.3),(0,-.10,0),(.195,.07,.195),(0,0,0),g); sphere(mat('#ffffff',.3,emit=1.5),(-.07,-.165,.08),(.045,.008,.028),(0,.7,0),g)
        cyl(brass,(0,-.79,.09),.032,.14,.012,(0,math.radians(90),0),G)
    # neckerchief
    torus(red,(0,-.02,1.42),.50,.115,(math.radians(8),0,0),R,(1,.93,1)); 
    sphere(red,(0,-.56,1.36),(.12,.10,.10),parent=R)
    for s in (-1,1): blob([((s*(.04+.30*t),-.02*t,-.05-.22*t),(.07+.05*t,.035,.075+.045*t)) for t in np.linspace(0,1,8)],red,.018,8,None,R,(0,-.585,1.36),(math.radians(-12),0,0))
    return R
def rocket(parent=None,loc=(0,0,0),rot=(0,0,0),scale=1,col='#e23a2e',col2='#fff3dc'):
    r=empty(loc,rot,scale,parent); a=mat(col,.35,coat=.8); b=mat(col2,.45,coat=.4); y=mat('#f7b52c',.35,coat=.8)
    cyl(b,(0,0,0),.20,.62,.03,parent=r); cyl(a,(0,0,.17),.207,.12,.01,parent=r); cyl(a,(0,0,-.17),.207,.12,.01,parent=r); lathe(a,[(0,.76),(.03,.745),(.10,.60),(.235,.34),(.245,.31),(.22,.295),(0,.295)],parent=r); sphere(y,(0,0,.77),.045,parent=r)
    cyl(mat('#c08a4e',.7),(.0,.215,-.62),.026,1.5,.01,parent=r); st=[(math.cos(i*math.pi/5+math.pi/2)*(.10 if i%2==0 else .043),math.sin(i*math.pi/5+math.pi/2)*(.10 if i%2==0 else .043)) for i in range(10)]; shape2d(y,st,.012,.008,(0,-.205,0),parent=r); return r
def sparkler(parent,loc,rot=(0,0,0)):
    r=empty(loc,rot,1,parent); cyl(mat('#8a8f99',.3,1),(0,0,.28),.014,.95,.004,parent=r); cyl(mat('#4a4650',.7),(0,0,.52),.03,.45,.01,parent=r); hot=mat('#fff2c0',.5,emit=26,ecol='#ffd27a'); sphere(hot,(0,0,.78),.055,parent=r); rng=np.random.default_rng(4)
    for i in range(46):
        d=rng.normal(size=3); d/=np.linalg.norm(d); L=rng.uniform(.16,.46); a=d*.05; b=d*L; tube(mat('#ffd68a',.5,emit=14,ecol='#ffbe5a'),[tuple(a),tuple((a+b)/2+np.array([0,0,.02])),tuple(b+np.array([0,0,-.03]))],.006,(0,0,.78),parent=r,taper=[1.3,.9,.2])
        if i%3==0: sphere(hot,tuple(b*1.12+np.array([0,0,.76])),.011,parent=r,seg=10)
    point((0,0,0),60,.08,'#ffbf66').parent=r; return r
if __name__=='__main__':
    reset(700,800,40); world('#9fb4e8','#5a4a78',.55); R=cat(rot=(0,0,math.radians(-8))); sparkler(R,(1.10,-.42,2.10),(math.radians(-8),math.radians(10),0)); rocket(R,(-.44,-.80,1.12),(math.radians(-10),math.radians(-24),0),.95)
    area((-3,-5,5),(0,0,1.5),420,2.5,'#fff0dc'); area((4,2,4),(0,0,1.8),330,2,'#ffb08a'); area((-4,3,3),(0,0,1.5),350,2,'#8fb4ff'); area((2,-5,1),(0,0,1.4),70,4,'#ffd9b0')
    camera((0,-11,2.0),(.05,0,1.62),78); render('cat2.png')
