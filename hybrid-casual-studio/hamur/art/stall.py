"""The stall of Cookie Mood: the wall with the door the guests come through (st_wall) and the counter with the sloping case (st_case); the deep room (st_room, st_open). The pictures of the story are in tale.py. python stall.py room open case"""
from bake import *
import london; from london import brick
def wall():
    s=reset(900,1300,int(os.environ.get('SPP','40')),False); world('#ffffff','#e9dccb',.75); area((-5,-9,9),(0,0,3),900,4,'#fff0d8'); area((6,-8,5),(0,0,3),380,5,'#ffe9e0')
    blue=mat('#a5dcf2',.7); trim=mat('#fffaf0',.4,coat=.3); red=mat('#e2333b',.35,coat=.6); wood=mat('#c98544',.5,bump=('wood',3,.15)); gold=mat('#e9b13a',.2,1)
    box(blue,(0,.6,4),(14,.2,14),.01)
    for x in np.arange(-6,6.1,.75): box(mat('#b4e4f6',.7),(x,.47,1.0),(.69,.10,3.4),.05)
    box(trim,(0,.42,2.78),(14,.22,.20),.05); box(mat('#e9b88a',.6),(0,-1,-1.0),(14,4,.2),.01)
    # the door, a little open, with daylight behind it
    dx=1.05; box(red,(dx,.42,2.35),(3.0,.24,6.0),.10); box(mat('#cdf0ff',.9,emit=.9),(dx,.34,2.35),(2.5,.14,5.55),.02)
    g=mat('#7cc66a',.9,emit=.35); blob([((dx-.8+i*.40,.24,.35+.14*math.sin(i*2.1)),(.36,.04,.55)) for i in range(5)],g,.04,5); blob([((dx+.5,.24,4.3),(.42,.03,.16)),((dx+.2,.24,4.22),(.28,.03,.13)),((dx+.8,.24,4.22),(.28,.03,.12))],mat('#ffffff',.9,emit=.9),.03,5)
    for x in (-1.12,1.12): box(red,(dx+x,.20,2.35),(.34,.18,5.6),.07)
    for z in (-.25,1.45,4.98): box(red,(dx,.235,z),(2.2,.18,.34),.05)
    cyl(gold,(dx-1.12,.02,2.1),.10,.14,.03,(math.pi/2,0,0)); sphere(gold,(dx-1.12,-.10,2.1),.13)
    # an open sign on the door: only a heart cookie, so no words are needed
    slab(mat('#fff6e2',.5),centre('heart',outline('heart')).buffer(.10),0,.10,.04,empty((dx,.12,3.35),(math.pi/2,0,0),.42)); slab(mat('#ee5f7c',.25,coat=1),centre('heart',outline('heart')).buffer(-.10),.10,.18,.03,empty((dx,.12,3.35),(math.pi/2,0,0),.42)); tube(wood,[(dx-.22,.1,3.68),(dx,.1,4.10),(dx+.22,.1,3.68)],.018)
    # the bell over the door
    lathe(gold,[(0,.30),(.10,.29),(.17,.18),(.21,.02),(.27,-.06),(.24,-.07),(0,-.02)],(dx,-.05,5.62)); sphere(gold,(dx,-.05,5.54),.07); tube(mat('#7a4320',.5),[(dx,.35,6.0),(dx,.0,6.05),(dx,-.05,5.90)],.03)
    # a shelf with jars at the left
    for z,js in ((3.55,(('#ee5f7c',-3.0),('#ffd23f',-2.35),('#7cc66a',-1.70))),(5.0,(('#8a4a24',-2.95),('#8f9bff',-2.2)))):
        box(wood,(-2.35,.15,z),(2.5,.75,.13),.05); [box(wood,(x,.25,z-.17),(.12,.5,.24),.04) for x in (-3.2,-1.5)]
        for c,x in js: cyl(mat('#f4fbff',.05,trans=.0,alpha=1,coat=1),(x,.10,z+.36),.27,.58,.10); q=np.random.default_rng(int(abs(x)*10)); [sphere(mat(c,.3,coat=.6),(x+.21*math.sin(a),.10-.24*math.cos(a),z+.12+.10*k),.072) for k in range(5) for a in np.linspace(-1.2,1.2,6)+q.uniform(-.1,.1)]; cyl(red,(x,.10,z+.70),.25,.14,.04)
    for x in (-1.45,): lathe(mat('#fffaf0',.4),[(0,0),(.20,0),(.27,.34),(.24,.36),(0,.32)],(x,.10,5.08)); blob([((x+.13*math.cos(a),.08+.1*math.sin(a),5.55+.10*(i%3)),(.10,.09,.17),(0,.5*math.cos(a),0)) for i,a in enumerate(np.linspace(0,6.28,10))],mat('#5fae58',.7),.025,4)
    # lamps
    for x in (-2.3,): tube(mat('#7a4320',.5),[(x,-.8,9),(x,-.8,7.5)],.025); lathe(red,[(0,.55),(.14,.52),(.30,.36),(.62,.0),(.58,.0),(.26,.33),(0,.45)],(x,-.8,7.0)); sphere(mat('#fff3c4',.5,emit=4),(x,-.8,7.05),.17)
    camera((-.35,-16,4.2),(-.35,0,3.7),ortho=9.3); s.view_settings.look='None'; render('st_wall.png')
def case():
    """seen from the seller's side of the shop window: a wooden top where the guest stands, below it a sloping tray with places for eight cookies"""
    s=reset(1080,980,int(os.environ.get('SPP','40'))); world('#fff6ea','#d9b79a',.7); area((-6,-6,10),(0,0,0),1300,4,'#fff0d8'); area((6,-6,5),(0,0,0),360,6,'#ffe4d6')
    wood=mat('#e8b070',.5,coat=.3,bump=('wood',.9,.05)); red=mat('#e2333b',.35,coat=.6); cream=mat('#f7bfa9',.6); mint=mat('#4fc3a5',.4,coat=.4)
    E=math.radians(65); cam=empty()
    # the table lies flat, the camera looks at it like at every cookie, so cookies lie right on it
    box(wood,(0,3.18,.18),(10.9,1.5,.42),.12); box(red,(0,2.36,.10),(10.9,.20,.46),.08)
    box(mint,(0,-.35,-.25),(10.5,5.4,.5),.18); box(cream,(0,-.35,.0),(9.95,4.85,.14),.10)
    for x in range(4):
        for y in range(2): lathe(mat('#ffffff',.25,coat=.8),[(0,.03),(.86,.03),(1.0,.10),(1.08,.13),(1.06,.17),(.96,.13),(.84,.075),(0,.07)],(-3.72+x*2.48,.92-y*2.42,.06)); 
    box(red,(0,-3.15,-.1),(10.9,.42,.7),.14)
    d=20; camera((0,-d*math.cos(E),d*math.sin(E)),(0,0.02,0),ortho=10.9); s.view_settings.look='None'; render('st_case.png')
def tree(x,y,z,k=1):
    tube(mat('#8a5a34',.8),[(x,y,z),(x,y,z+1.6*k)],.16*k); blob([((x+dx*k,y,z+dz*k),r*k) for dx,dz,r in ((0,2.5,.95),(-.6,2.0,.7),(.62,2.05,.72),(.1,3.1,.6))],mat('#7cc66a',.85),.07*k,8)
def houses(y,k=1,z=-3.9,cols=('#ffd9a8','#f7b7c2','#fff0c9','#bfe3d2','#cfc4f2'),x0=-14,n=7,lit=0):
    """the other side of the street"""
    for i in range(n):
        x=x0+i*4.2*k; h=(7.5+1.8*((i*7)%3))*k; box(brick(cols[i%5],.8,1.1*k,.45*k),(x,y,z+h/2),(4.0*k,2,h),.12); london.chimney(x+(-1 if i%2 else 1)*.95*k,y,z+h+.55*k,.8*k); box(mat('#c9705c' if i%2 else '#6f83a8',.7),(x,y-.1,z+h+.3*k),(4.4*k,2.5,.6*k),.2)
        for a in (-1,1):
            for b in range(2): box(mat('#fff8e8',.5),(x+a*.95*k,y-1.02,z+(3.9+b*2.4)*k),(1.15*k,.12,1.5*k),.06); box(mat('#ffd86b',.5,emit=1.5) if lit else mat('#8fd0ee',.2,coat=.6),(x+a*.95*k,y-1.09,z+(3.9+b*2.4)*k),(.9*k,.08,1.25*k),.04)
        box(mat(('#c0504a','#4f9a8c','#c98544')[i%3],.5),(x+.6*k,y-1.02,z+1.25*k),(1.3*k,.14,2.5*k),.08)
def leaf(red,gold,dx,y,open_):
    """the door with its glass; open = turned into the shop"""
    e=empty((dx-1.42,y,0),(0,0,-math.radians(open_)))
    for x in (.17,2.67): box(red,(x,0,-.35),(.36,.22,6.9),.08,parent=e)
    for z in (-3.45,-1.7,2.9): box(red,(1.42,.01,z),(2.6,.17,.44 if z>-3 else .9),.07,parent=e)
    box(red,(1.42,.02,-2.6),(2.4,.10,1.6),.05,parent=e); cyl(gold,(2.62,-.18,-.75),.07,.8,.03,parent=e)
    q=empty((1.42,-.16,.95),(math.pi/2,0,0),.44,e); slab(mat('#fff6e2',.5),centre('heart',outline('heart')).buffer(.10),0,.10,.04,q); slab(mat('#ee5f7c',.25,coat=1),centre('heart',outline('heart')).buffer(-.10),.10,.18,.03,q); tube(mat('#7a4320',.5),[(1.18,-.12,1.3),(1.42,-.12,1.75),(1.66,-.12,1.3)],.02,parent=e)
FAR=19.3   # how far away the back wall is: a guest at the door is .42 as big as one at the counter
def room(open_=0,name='st_room'):
    """what the seller sees over the counter: the whole shop, with the door at its far end. One unit is one unit of the guests (crowd.py), the floor is at -3.9, the eye at 2.6"""
    s=reset(1260,1428,int(os.environ.get('SPP','48')),False); world('#ffffff','#f3e2cf',.62); s.view_settings.look='None'
    blue=mat('#a5dcf2',.75); trim=mat('#fffaf0',.4,coat=.3); red=mat('#e2333b',.35,coat=.6); wood=mat('#d99a5c',.5,bump=('wood',1.2,.10)); gold=mat('#e9b13a',.2,1); X=5.7; dx=3.05
    for y in (3,11): area((0,y,10.5),(0,y+1,0),1500,7,'#fff2dc')
    area((-3,-9,8),(0,6,0),900,5,'#ffeedd'); 
    # floor: cream and pink tiles
    A=mat('#fff3e2',.35,coat=.5); B_=mat('#f6b9ad',.35,coat=.5); t=1.9
    for i in range(-3,3):
        for j in range(0,14): box(A if (i+j)%2 else B_,((i+.5)*t,-4+(j+.5)*t,-4.0),(t-.03,t-.03,.2),.03)
    # back wall with holes for the window and the door
    wy=FAR+.2; wx,ww,z0,z1=-2.25,4.9,-1.35,3.1
    for a,b,c,d in ((-X-1,wx-ww/2,-4,14),(wx+ww/2,dx-1.6,-4,14),(dx+1.6,X+1,-4,14),(wx-ww/2,wx+ww/2,-4,z0),(wx-ww/2,wx+ww/2,z1,14),(dx-1.6,dx+1.6,3.45,14)): box(blue,((a+b)/2,wy,(c+d)/2),(b-a,.3,d-c),.005)
    for x in np.arange(-X,dx-1.7,.62): box(mat('#c6ebf8',.7),(x,wy-.18,-2.75),(.56,.10,2.3),.04)
    box(trim,((-X+dx-1.7)/2,wy-.22,-1.52),(X+dx-1.7,.22,.18),.05); box(trim,(0,wy-.2,5.6),(12,.3,.25),.08)
    # window, a sill with flowers, the street
    for x in (wx-ww/2,wx,wx+ww/2): box(red,(x,wy-.1,(z0+z1)/2),(.22,.34,z1-z0+.1),.06)
    for z in (z0,z1): box(red,(wx,wy-.1,z),(ww+.25,.4,.22),.06)
    box(trim,(wx,wy-.45,z0-.1),(ww+.7,.8,.16),.06)
    for i,c in enumerate(('#ff8fb4','#ffd23f','#ff8fb4')):
        px=wx-1.5+i*1.5; lathe(mat('#e2333b',.4,coat=.4),[(0,0),(.22,0),(.30,.42),(.26,.44),(0,.4)],(px,wy-.55,z0)); blob([((px+.2*math.cos(a),wy-.55+.15*math.sin(a),z0+.62+.08*(k%2)),.16) for k,a in enumerate(np.arange(6)*1.05)],mat('#6fbf5a',.8),.03,4); [sphere(mat(c,.6),(px+.22*math.cos(a),wy-.72,z0+.72+.16*math.sin(a)),.09) for a in (0.3,1.5,2.7,4.4)]
    box(mat('#bfe9ff',1,emit=1.0),(0,60,10),(120,.2,60),0); box(mat('#d8d2c6',.9),(0,38,-4.15),(90,34,.2),0); area((0,24,16),(0,42,1),16000,10,'#fff2dc'); houses(42,1.25); tree(-6.5,31,-3.9,1.1); london.bus(-2.7,37,-3.95,.88); london.phonebox(4.95,31,-3.95,.95)
    # the door in its frame
    for x in (-1.62,1.62): box(red,(dx+x,wy-.12,-.2),(.26,.5,7.5),.08)
    box(red,(dx,wy-.12,3.5),(3.56,.56,.34),.08); leaf(red,gold,dx,wy,open_)
    blob([((dx,wy+1.6,-3.93),(1.5,.8,.06))],mat('#c98c6a',.9),.05,3); box(mat('#c0504a',.95,bump=('n',14,.4)),(dx,wy-2.1,-3.88),(2.7,1.9,.08),.04); box(mat('#fff0d6',.95),(dx,wy-2.1,-3.86),(2.2,1.4,.08),.04)
    lathe(gold,[(0,.30),(.10,.29),(.17,.18),(.21,.02),(.27,-.06),(.24,-.07),(0,-.02)],(dx,wy-.6,3.95),(0,0,0),1.4); tube(mat('#7a4320',.5),[(dx,wy,4.5),(dx,wy-.6,4.55),(dx,wy-.6,4.3)],.04)
    # side walls with shelves
    for sx in (-1,1):
        box(blue,(sx*(X+.15),7,5),(.3,26,18),.005); box(trim,(sx*(X-.02),7,-1.52),(.2,26,.18),.05); box(mat('#c6ebf8',.7),(sx*(X-.02),7,-2.75),(.12,26,2.3),.02)
    for z in (.4,2.3):
        box(wood,(X-.55,14.2,z),(1.0,6.4,.14),.05)
        for i in range(5): y=11.7+i*1.25; c=('#ee5f7c','#ffd23f','#7cc66a','#8f9bff','#f79646')[(i+int(z))%5]; cyl(mat(c,.35,coat=.8),(X-.55,y,z+.45),.36,.72,.10); cyl(mat('#fff8ec',.4),(X-.55,y,z+.88),.38,.16,.05)
    # small round tables with chairs, a plant
    for tx,ty,s_ in ((-2.95,15.0,1),(-3.05,9.0,1)):   # a chair with its back needs 2.2 to the wall
        cyl(trim,(tx,ty,-1.95),1.12,.16,.07); cyl(red,(tx,ty,-2.05),1.16,.08,.03); cyl(trim,(tx,ty,-2.95),.12,1.9,.03); lathe(trim,[(0,.0),(.62,.0),(.55,.1),(.12,.2),(0,.2)],(tx,ty,-3.9))
        cyl(mat('#fffaf0',.3,coat=.8),(tx-.3,ty-.2,-1.72),.24,.32,.05); lathe(mat('#fffaf0',.3,coat=.8),[(0,0),(.36,.0),(.46,.07),(.42,.09),(0,.04)],(tx+.45,ty+.1,-1.87)); [sphere(mat('#d98a3a',.6),(tx+.45+.13*a,ty+.1,-1.76+.05*abs(a)),(.17,.17,.07)) for a in (-1,1)]
        for a in (-1,1):
            cx=tx+a*1.55; cyl(mat('#f08a9a',.7),(cx,ty+.1,-2.75),.52,.18,.08); [cyl(wood,(cx+u*.34,ty+.1+v*.34,-3.35),.06,1.1,.02) for u in (-1,1) for v in (-1,1)]; tube(wood,[(cx+a*.42,ty-.35,-2.7),(cx+a*.52,ty-.35,-1.7),(cx+a*.54,ty+.1,-1.45),(cx+a*.52,ty+.55,-1.7),(cx+a*.42,ty+.55,-2.7)],.07)
    lathe(mat('#fffaf0',.4,coat=.4),[(0,0),(.42,0),(.58,.85),(.52,.88),(0,.8)],(-4.9,18.2,-3.9)); blob([((-4.9+.45*math.cos(a),18.2+.3*math.sin(a),-2.3+.35*(i%3)),(.26,.2,.62),(0,.6*math.cos(a),0)) for i,a in enumerate(np.linspace(0,6.28,11))],mat('#5fae58',.75),.04,5)
    for lx,ly in ((-2.5,15),(2.0,15),(-2.9,8.5)): tube(mat('#7a4320',.5),[(lx,ly,13),(lx,ly,6.0)],.035); lathe(red,[(0,.55),(.14,.52),(.36,.36),(.80,.0),(.75,.0),(.30,.33),(0,.45)],(lx,ly,5.5)); sphere(mat('#fff3c4',.5,emit=5),(lx,ly,5.55),.2)
    # what hangs along the wall is a picture of its own: the little flags of every day, or the feast of the season (deco.py)
    c=camera((0,-14,2.6),(0,0,2.6)); c.data.sensor_fit='VERTICAL'; c.data.sensor_height=36; c.data.lens=36*14/10.2; c.data.shift_y=.3/10.2*(1428/1428); c.data.clip_end=200; render(name+'.png')
def open_(): room(100,'st_open')
if __name__=='__main__':
    for a in sys.argv[1:]: {'wall':wall,'case':case,'room':room,'open':open_}[a]()
