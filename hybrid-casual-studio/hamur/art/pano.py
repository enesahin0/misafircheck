"""The whole Cookie Street in one long picture, seen straight from the front, in three states: python pano.py old|new|feast -> st_street_<state>.png. src/book.ts shows the new picture where the story has already opened a place. Every place is 11.2 wide: park, flowers, bakery, books, square"""
from tale2 import *
import tale
STEP=11.2; N=5; W_=STEP*N; H=13.4
def at(x,f):
    o=new(f); bpy.context.view_layer.update(); e=empty((x,0,0))
    for q in o:
        if not q.parent: q.parent=e
    return o
def shop(state):
    def f():
        before=set(bpy.data.objects); front(0); bpy.context.view_layer.update()
        for q in list(bpy.data.objects):
            if q.type!='MESH' or q in before: continue
            c=q.matrix_world.translation; d=max(q.dimensions)
            if (abs(c.x)>7.6 and c.y>.5) or d>30 or (c.z<-3.85 and q.dimensions.z<.4): bpy.data.objects.remove(q)
    return f
GREY=lambda c,k=.62: '#%02x%02x%02x'%tuple(int(v*(1-k)+ (sum(int(c[i:i+2],16) for i in (1,3,5))/3*.82)*k) for v in (int(c[i:i+2],16) for i in (1,3,5)))
def shut(kind):
    """closed for a long time: pale colours, boards on the window"""
    wall_,aw,door=(('#d8efd0','#58b368','#3f8f5a') if kind=='flowers' else ('#cfc4f2','#4a90d9','#3b5b85')); x=0; wl=brick(GREY(wall_),.9); trim=mat('#d9d2c6',.7); c1=mat(GREY(aw),.8); dr=mat(GREY(door),.8); glass=mat('#5a6478',.4); wood=mat('#8d745c',.85,bump=('wood',1,.2))
    box(wl,(x,1.2,2.6),(10.4,2,13),.15); box(dr,(x,.9,9.3),(11.0,2.8,.6),.2); box(trim,(x,.1,8.85),(10.7,.5,.3),.1)
    for q in (-3,0,3): box(trim,(q,.15,7.0),(1.9,.2,2.5),.08); box(glass,(q,.05,7.0),(1.55,.12,2.15),.05); box(trim,(q,0,7.0),(.1,.12,2.2),.03); box(dr,(q,-.1,5.65),(2.0,.5,.35),.08)
    box(trim,(1.75,.12,-.6),(6.2,.25,5.0),.12); box(glass,(1.75,.0,-.6),(5.7,.12,4.5),.05); box(wood,(1.75,-.35,-3.15),(6.5,.9,.3),.08); box(dr,(-3.35,.1,-.75),(2.9,.35,6.4),.12); box(glass,(-3.35,-.06,.2),(2.0,.12,3.7),.05)
    for i in range(5): box(wood,(1.75+.1*math.sin(i*5),-.22,-2.5+i*.95),(6.1,.14,.42),.05,(0,math.radians((-2,3,-1.5,2,-3)[i]),0))
    for i in range(11): c=c1 if i%2==0 else trim; q=-4.75+i*.95; box(c,(q,-1.15,3.05),(.95,3.0,.16),.05,(math.radians(24),0,0)); cyl(c,(q,-2.52,2.32),.475,.14,.05,(math.pi/2,0,0))
    box(wood,(0,-.15,4.55),(4.6,.35,1.5),.3,(math.radians(4),math.radians(-5),0))
def parkland(old):
    g=GREY if old else (lambda c,k=0:c); stall.houses(9,1.0,GROUND,cols=tuple(g(c) for c in ('#ffd9a8','#f7b7c2','#bfe3d2')),x0=-4.2,n=3); box(mat(g('#a8d98a'),.95),(0,1.4,-3.95),(STEP,14,.3),0); blob([((x,-3.2+.35*math.sin(x*1.4),-3.82),(1.2,.9,.06)) for x in np.arange(-5,5.1,1.1)],mat('#e6d3b8',.9),.06,4)
    if old: [ (tube(mat('#7d6552',.9),[(x,2.2,GROUND),(x,2.2,-.6)],.18),[tube(mat('#7d6552',.9),[(x,2.2,-1.4+.4*i),(x+s*.9,2.2,-.2+.5*i)],.09) for i,s in enumerate((-1,1,-.6,.8))]) for x in (-3.9,3.9)]
    else: tree(-3.9,2.2,1.35); tree(3.9,2.4,1.5,'#8fcf72'); [sphere(mat(c,.6),(x,y,-3.70),(.13,.13,.10)) for x,y,c in ((-4.6,-1.4,'#ff8fb4'),(-4.1,-1.0,'#ffd23f'),(-2.9,-.8,'#ffffff'),(3.0,-1.2,'#ff8fb4'),(3.7,-.7,'#ffd23f'),(4.7,-1.3,'#b68af0'))]
    w=mat('#8d745c' if old else '#d98a4a',.6,bump=('wood',1,.1)); m_=mat('#6f7a74' if old else '#3f8f5a',.5,.2)
    for i in range(3): box(w,(-.2,-1.75-.32*i,-2.72),(4.0,.27,.13),.04,(0,math.radians(5 if old and i==1 else 0),0))
    for i in range(3): 
        if not(old and i==1): box(w,(-.2,-1.25+.05*i,-2.15+.36*i),(4.0,.11,.29),.04,(0,math.radians(-7 if old and i==2 else 0),0))
    [ (box(m_,(x,-2.0,-3.33),(.16,.9,1.1),.04),box(m_,(x,-1.15,-2.5),(.16,.14,2.4),.04)) for x in (-1.9,1.5)]
def square(old):
    g=GREY if old else (lambda c,k=0:c); stall.houses(6,1.0,GROUND,cols=tuple(g(c) for c in ('#fff0c9','#cfc4f2','#f7b7c2')),x0=-4.2,n=3); w=mat(g('#e0a35c'),.6,bump=('wood',1,.1)); r=mat(g('#e2333b'),.6); t=mat(g('#fffaf0'),.6)
    if old: [box(mat('#a08a72',.9),(x,-1.5,z),(1.6,1.5,1.2),.06,(0,0,a)) for x,z,a in ((-1.2,-3.3,.2),(.7,-3.3,-.15),(-.3,-2.1,.05))]; return
    box(w,(0,-1.0,-3.45),(8.4,4.4,.9),.08); [tube(t,[(x,.8,-3),(x,.8,3.6)],.13) for x in (-3.9,3.9)]
    for i in range(9): q=-3.8+i*.95; box(r if i%2==0 else t,(q,-.2,3.65),(.95,3.0,.16),.05,(math.radians(20),0,0)); cyl(r if i%2==0 else t,(q,-1.6,3.05),.475,.14,.05,(math.pi/2,0,0))
    box(mat('#8f9bff',.8),(0,.95,.2),(7.8,.1,6.2),.02); [flat_star(x,z,s) for x,z,s in ((-2.6,1.6,.42),(-1.0,2.2,.3),(1.2,1.9,.38),(2.8,1.3,.3),(0,.9,.24))]
def flat_star(x,z,s): slab(mat('#ffe27a',.5,emit=.4),centre('star',outline('star')),0,.12,.04,empty((x,.86,z),(math.pi/2,0,0),s))
def main(state):
    old=state=='old'; s=reset(int(W_*62*RES),int(H*62*RES),SPP,False); s.view_settings.look='None'; SEEN.clear()
    world('#ffffff','#efcfb2',.55); [area((x-9,-16,15),(x,-2,-1),4200,3.2,'#ffe6bd') for x in (-20,0,20)]; [area((x+9,-14,6),(x,0,0),500,7,'#ffe9dc') for x in (-14,14)]
    box(mat('#bfd9e6' if old else '#a9e0f7',1,emit=.55),(0,24,8),(120,.2,60),0); box(mat('#c9a88d',.9),(0,-9,-4.06),(90,46,.3),0); q=np.random.default_rng(5); [box(mat(('#f3dfca','#ecd3ba','#f7e6d3')[q.integers(3)],.8),(x+(j%2)*.9,-4.5-j*1.5 if -33.7<x<-17 else -.95-j*1.5,-3.96),(1.76,1.46,.12),.05) for j in range(5) for x in np.arange(-30.6,30.7,1.8)]
    at(-2*STEP,lambda:parkland(old)); at(-STEP,(lambda:shut('flowers')) if old else (lambda:neighbour(0,'#d8efd0','#58b368','#3f8f5a','flowers'))); at(0,shop(state)); at(STEP,(lambda:shut('books')) if old else (lambda:neighbour(0,'#cfc4f2','#4a90d9','#3b5b85','books'))); at(2*STEP,lambda:square(old))
    london.tower(-26.4,12,-.6,.5); london.wheel(24.6,14,GROUND+1.2,5.4)
    if not old: london.phonebox(-17.35,-2.5,GROUND+.03,.92); london.postbox(16.95,-2.6,GROUND+.03,.92)
    if not old:
        [lamp(x,-3.6,.4) for x in (-5.6,5.6)]
        folk('ben',(-24.6,-4.6),6,WAVE); folk('max',(-21.6,-5.0),-6,UP); folk('rose',(-14.0,-4.6),8,WAVEL); [bucket(x,-2.6,GROUND+.03,c,.95) for x,c in ((-11.6,'#ff8fb4'),(-10.2,'#ffd23f'),(-8.8,'#b68af0'))]; chef((1.4,-4.6),0,WAVEL); folk('mia',(-1.0,-5.0),4,UP); folk('arthur',(8.7,-4.6),8,WAVEL); folk('zoe',(11.6,-5.0),-6,UP)
        folk('ruby',(21.2,-1.8),4,UP,ground=-2.99); folk('miles',(24.0,-1.8),-6,CLAP,ground=-2.99)
    if state=='feast':
        for i in range(5): x=(i-2)*STEP; flags((x-STEP/2,-3.4,4.9),(x+STEP/2,-3.4,4.9),.7,13); bulbs((x-STEP/2,-3.8,6.9),(x+STEP/2,-3.8,6.9),.8,12)
        folk('anna',(-17.6,-5.0),6,CLAP); folk('lin',(-4.0,-4.8),8,CLAP); folk('walter',(4.0,-4.8),-8,CLAP); folk('amara',(14.5,-4.8),-8,CLAP); folk('henry',(17.3,-4.6),6,CLAP); folk('sky',(26.6,-4.6),-10,WAVEL)
    c=camera((0,-60,9.0),(0,0,1.65),ortho=W_); c.data.clip_end=200; render(f'st_street_{state}.png')
if __name__=='__main__': [main(a) for a in sys.argv[1:]]
