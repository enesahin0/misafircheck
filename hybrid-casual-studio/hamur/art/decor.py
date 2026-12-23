"""Things for icing cookies by hand: the piping bag, the sprinkle tin and the plate. python decor.py bag tin plate"""
from ui import *
def turned(m,prof,fold,loc,d,parent=None,seg=120):
    """a turned body with soft folds: prof = (radius, height, how deep the folds are); d = where its axis points"""
    n=len(prof); v=[]; f=[]
    for r,z,k in prof:
        for i in range(seg): a=2*math.pi*i/seg; q=r*(1+k*math.sin(fold*a+z*.9)+k*.5*math.sin((fold*2-3)*a+1.3+z)); v.append((q*math.cos(a),q*math.sin(a),z))
    for j in range(n-1):
        for i in range(seg): b=(i+1)%seg; f.append((j*seg+i,j*seg+b,(j+1)*seg+b,(j+1)*seg+i))
    e=bpy.data.meshes.new('t'); e.from_pydata(v,[],f); e.update()
    for p in e.polygons: p.use_smooth=True
    o=bpy.data.objects.new('t',e); bpy.context.collection.objects.link(o); e.materials.append(m); o.location=loc; o.rotation_euler=V(d).to_track_quat('Z','Y').to_euler(); return o
def curve(P,n=8):
    P=np.array(P,float); o=[]
    for i in range(len(P)-1):
        a,b,c,d=P[max(0,i-1)],P[i],P[i+1],P[min(len(P)-1,i+2)]
        for t in np.linspace(0,1,n,endpoint=False): o.append(tuple(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3)))
    return o+[tuple(P[-1])]
D=(.52,.62,.42)
def bag():
    """the tip is at 0,0,0"""
    steel=mat('#d9dde2',.16,1,coat=.5); turned(steel,curve([(.075,0,0),(.10,.12,0),(.20,.50,0),(.27,.80,0),(.30,.86,0)]),8,(0,0,0),D)
    turned(mat(RED,.25,coat=1),curve([(.30,.76,0),(.36,.80,0),(.37,.98,0),(.33,1.04,0)],5),8,(0,0,0),D)
    cloth=mat('#fff6e6',.62,coat=.15,sss=.08,bump=('n',26,.05)); turned(cloth,curve([(.30,1.0,0),(.40,1.12,.01),(.60,1.6,.02),(.76,2.1,.025),(.80,2.5,.03),(.70,2.85,.05),(.42,3.10,.10),(.22,3.24,.14),(.20,3.32,.14),(.36,3.50,.16),(.56,3.72,.17),(.60,3.80,.17)]),7,(0,0,0),D)
    u=V(D).normalized()
    for h,r,w in ((3.27,.235,.075),): 
        t=torus(mat(RED,.3,coat=.8),tuple(u*h),r,w); (t or bpy.context.object or bpy.data.objects[-1]).rotation_euler=V(D).to_track_quat('Z','Y').to_euler()
def tin():
    """upside down over the cookie: the holes are at 0,0,0"""
    turned(mat('#d9dde2',.18,1,coat=.5),curve([(0,0,0),(.30,.03,0),(.52,.14,0),(.62,.30,0),(.64,.42,0)],6),8,(0,0,0),D)
    turned(mat('#fff8ea',.25,coat=1),curve([(.60,.40,0),(.66,.42,0),(.67,.9,0),(.67,1.5,0),(.67,2.0,0),(.66,2.10,0),(.60,2.16,0),(0,2.17,0)],6),8,(0,0,0),D)
    for z,w in ((.52,.10),(2.0,.10)): turned(mat(RED,.25,coat=1),[(.675,z-w,0),(.695,z-w+.02,0),(.695,z+w-.02,0),(.675,z+w,0)],8,(0,0,0),D)
    q=V(D).to_track_quat('Z','Y'); R=np.random.default_rng(5); P=[]
    for i in range(400):
        a,z=R.uniform(0,6.28),R.uniform(.76,1.80)
        if all((min(abs(a-b),6.28-abs(a-b))*.67)**2+(z-y)**2>.052 for b,y in P): P.append((a,z))
    for i,(a,z) in enumerate(P): o=sphere(mat(SPR[i%4],.2,coat=1),tuple(q@V((.665*math.cos(a),.665*math.sin(a),z))),(.085,.085,.085))
    for i in range(9): a=i*.7+.3; r=.12+.2*(i%2); sphere(mat('#4a4f57',.6),tuple(q@V((r*math.cos(a),r*math.sin(a),.05))),(.035,.035,.03))
def plate():
    c=mat('#fffaf0',.16,coat=1,sss=.04); lathe(c,[(0,0),(1.3,0),(1.42,.03),(1.85,.12),(2.10,.20),(2.13,.24),(2.10,.27),(1.84,.19),(1.42,.09),(1.30,.06),(0,.06)],seg=160)
    for r,z,w in ((1.98,.243,.055),(1.66,.155,.018)): torus(mat(RED,.2,coat=1),(0,0,z),r,w)
if __name__=='__main__':
    for a in sys.argv[1:]:
        if a=='plate': sheet(a,plate,5.4,5.2)
        else: sheet(a,{'bag':bag,'tin':tin}[a],7.6,7.8,unit=110,shadow=False)
        # small file: cut to the picture; TIP = where the nozzle or the holes are in it (used in src/ice.ts)
        from PIL import Image
        im=Image.open(a+'.png').convert('RGBA'); w,h=im.size; b=im.getchannel('A').point(lambda v:255 if v>6 else 0).getbbox(); c=im.crop(b); print(a,'TIP',round((w/2-b[0])/c.width,4),round((h/2-b[1])/c.height,4),'units wide',round(c.width/w*(7.6 if a!='plate' else 5.4),3),c.size)
        if len(sys.argv)>2 and os.environ.get('OUT'): c.save(os.path.join(os.environ['OUT'],a+'.webp'),quality=88,method=6,alpha_quality=92)
