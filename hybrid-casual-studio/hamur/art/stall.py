"""The stall of Cookie Mood: the wall with the door the guests come through (st_wall) and the counter with the sloping case (st_case); the deep room (st_room, st_open) and the pictures of the story (in_*). python stall.py room open case shop dark window street key"""
from bake import *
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
        x=x0+i*4.2*k; h=(7.5+1.8*((i*7)%3))*k; box(mat(cols[i%5],.8),(x,y,z+h/2),(4.0*k,2,h),.12); box(mat('#e2736a' if i%2 else '#7f9bd0',.7),(x,y-.1,z+h+.3*k),(4.4*k,2.5,.6*k),.2)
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
    box(mat('#bfe9ff',1,emit=1.0),(0,60,10),(120,.2,60),0); box(mat('#d8d2c6',.9),(0,38,-4.15),(90,34,.2),0); area((0,24,16),(0,42,1),16000,10,'#fff2dc'); houses(42,1.25); tree(-6.5,31,-3.9,1.1); tree(6.6,33,-3.9,1.2)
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
    for tx,ty,s_ in ((-3.3,14.6,1),(-3.7,8.6,1)):
        cyl(trim,(tx,ty,-1.95),1.12,.16,.07); cyl(red,(tx,ty,-2.05),1.16,.08,.03); cyl(trim,(tx,ty,-2.95),.12,1.9,.03); lathe(trim,[(0,.0),(.62,.0),(.55,.1),(.12,.2),(0,.2)],(tx,ty,-3.9))
        cyl(mat('#fffaf0',.3,coat=.8),(tx-.3,ty-.2,-1.72),.24,.32,.05); lathe(mat('#fffaf0',.3,coat=.8),[(0,0),(.36,.0),(.46,.07),(.42,.09),(0,.04)],(tx+.45,ty+.1,-1.87)); [sphere(mat('#d98a3a',.6),(tx+.45+.13*a,ty+.1,-1.76+.05*abs(a)),(.17,.17,.07)) for a in (-1,1)]
        for a in (-1,1):
            cx=tx+a*1.55; cyl(mat('#f08a9a',.7),(cx,ty+.1,-2.75),.52,.18,.08); [cyl(wood,(cx+u*.34,ty+.1+v*.34,-3.35),.06,1.1,.02) for u in (-1,1) for v in (-1,1)]; tube(wood,[(cx+a*.42,ty-.35,-2.7),(cx+a*.52,ty-.35,-1.7),(cx+a*.54,ty+.1,-1.45),(cx+a*.52,ty+.55,-1.7),(cx+a*.42,ty+.55,-2.7)],.07)
    lathe(mat('#fffaf0',.4,coat=.4),[(0,0),(.42,0),(.58,.85),(.52,.88),(0,.8)],(-4.9,18.2,-3.9)); blob([((-4.9+.45*math.cos(a),18.2+.3*math.sin(a),-2.3+.35*(i%3)),(.26,.2,.62),(0,.6*math.cos(a),0)) for i,a in enumerate(np.linspace(0,6.28,11))],mat('#5fae58',.75),.04,5)
    for lx,ly in ((-2.5,15),(2.0,15),(-2.9,8.5)): tube(mat('#7a4320',.5),[(lx,ly,13),(lx,ly,6.0)],.035); lathe(red,[(0,.55),(.14,.52),(.36,.36),(.80,.0),(.75,.0),(.30,.33),(0,.45)],(lx,ly,5.5)); sphere(mat('#fff3c4',.5,emit=5),(lx,ly,5.55),.2)
    # little flags along the wall
    for i in range(11): x=-5+i*1.0; z=5.3-.3*math.sin(math.pi*i/10); box(mat(('#ee5f7c','#ffd23f','#7cc66a','#8f9bff')[i%4],.7),(x,wy-.3,z),(.55,.05,.5),.03,(0,math.pi/4,0))
    c=camera((0,-14,2.6),(0,0,2.6)); c.data.sensor_fit='VERTICAL'; c.data.sensor_height=36; c.data.lens=36*14/10.2; c.data.shift_y=.3/10.2*(1428/1428); c.data.clip_end=200; render(name+'.png')
def open_(): room(100,'st_open')
# ---------- the story ----------
def shop(dark=0,name='in_shop'):
    """the shop from the street; dark = closed, in the evening"""
    s=reset(1000,1400,int(os.environ.get('SPP','44')),False); s.view_settings.look='None'; world(*(('#5b6fb5','#8a6a92',.55) if dark else ('#ffffff','#efcfb2',.62))); k=.42 if dark else 1
    area((-7,-14,13),(0,0,0),3100*k,5,'#9fb4ff' if dark else '#ffe9c4'); area((9,-12,6),(0,0,0),900*k,7,'#c5b5ff' if dark else '#ffe9dc')
    box(mat('#4a5a9c' if dark else '#a9e0f7',1,emit=.35 if dark else .55),(0,22,8),(60,.2,40),0); wall_=mat('#fbd9c0',.8); trim=mat('#fffaf0',.45); red=mat('#e2333b',.4,coat=.5); wood=mat('#c98544',.6,bump=('wood',1,.12)); glass=mat('#26305a' if dark else '#ffe6b0',.15,coat=1,emit=0 if dark else .55); gold=mat('#e9b13a',.25,1)
    for x in (-9.6,9.6): box(mat('#bfe3d2' if x<0 else '#cfc4f2',.8),(x,2.4,3),(7.4,3,13.8),.1)
    box(wall_,(0,1.2,2.6),(10.6,2,13),.15); box(red,(0,.9,9.3),(11.2,2.8,.6),.2); box(trim,(0,.1,8.85),(10.9,.5,.3),.1)
    for x in (-3,0,3): box(trim,(x,.15,7.0),(1.9,.2,2.5),.08); box(mat('#26305a',.2,coat=1) if dark else mat('#8fd0ee',.2,coat=1),(x,.05,7.0),(1.55,.12,2.15),.05); box(trim,(x,0,7.0),(.1,.12,2.2),.03); box(red,(x,-.1,5.65),(2.0,.5,.35),.08)
    # window and door
    box(trim,(-1.75,.12,-.6),(6.2,.25,5.0),.12); box(glass,(-1.75,.0,-.6),(5.7,.12,4.5),.05); box(trim,(-1.75,-.06,-.6),(.14,.12,4.5),.04); box(wood,(-1.75,-.35,-3.15),(6.5,.9,.3),.08); box(red,(3.35,.1,-.75),(2.9,.35,6.4),.12); box(glass,(3.35,-.06,.2),(2.0,.12,3.7),.05); cyl(gold,(4.5,-.3,-1.2),.08,.9,.03)
    if not dark:
        for i in range(4): q=empty((-3.7+i*1.3,-.35,-2.75),(math.pi/2-.35,0,0),.55 if i!=1 else .46); solid(bakedm(),centre(('heart','star','moon','heart')[i],outline(('heart','star','moon','heart')[i])),.36,.14,q); slab(ice(('#ff6fa5','#ffc93e','#8f9bff','#fffaf0')[i]),centre(('heart','star','moon','heart')[i],outline(('heart','star','moon','heart')[i])).buffer(-.16),.31,.43,.055,q)
        box(mat('#fff3e0',.5),(-1.75,-.3,-1.0),(5.3,.5,.12),.04); [sphere(mat(('#d98a3a','#ffd0dc','#8a4a24')[i%3],.6),(-3.9+i*.72,-.35,-.72),(.30,.25,.22)) for i in range(7)]
    else:
        for i in range(5): box(mat('#7c5638',.8,bump=('wood',1,.2)),(-1.75+.1*math.sin(i*5),-.22,-2.5+i*.95),(6.1,.14,.42),.05,(0,math.radians((-2,3,-1.5,2,-3)[i]),0))
        q=empty((3.35,-.3,.55),(math.radians(0),math.radians(-7),0)); box(mat('#fff3e0',.6),(0,0,0),(1.5,.1,.9),.06,parent=q); [tube(mat('#7a4320',.6),[(s_*.45,0,.45),(0,.05,1.1)],.025,parent=q) for s_ in (-1,1)]
        tube(mat('#b9342f',.5),[(-.42,-.09,-.2),(.42,-.09,.2)],.06,parent=q); tube(mat('#b9342f',.5),[(-.42,-.09,.2),(.42,-.09,-.2)],.06,parent=q)
    # awning
    for i in range(11): c=red if i%2==0 else trim; x=-4.75+i*.95; box(c,(x,-1.15,3.05),(.95,3.0,.16),.05,(math.radians(24),0,0)); cyl(c,(x,-2.52,2.32),.475,.14,.05,(math.pi/2,0,0))
    # sign with a cookie
    q=empty((0,-.15,4.55),(math.radians(4),0,0)); box(wood,(0,0,0),(4.6,.35,1.5),.3,parent=q); w=empty((0,-.22,0),(math.pi/2,0,0),.62,q)
    for x,z in ((-1.9,1),(0,1.25),(1.9,1)): e=empty((x*1.1,0,0),(0,0,0),z*.9,w); solid(bakedm(),Point(0,0).buffer(.8,40),.34,.13,e); [sphere(mat('#4a2212',.3,coat=.5),(.42*math.cos(a)*r_,.42*math.sin(a)*r_,.34),(.11,.11,.07),parent=e) for a,r_ in ((.3,1),(1.7,1.1),(2.9,.9),(4.1,1.15),(5.3,1),(0,.05))]
    # pavement, pots, a lamp
    box(mat('#8d8fb0' if dark else '#f1dcc6',.85),(0,-6,-4.05),(40,16,.3),.02); [box(mat('#7f82a6' if dark else '#e6cbb2',.85),(x,-6,-3.9),(.05,16,.02),.0) for x in np.arange(-9,9.1,1.8)]
    for x in (-5.9,5.6): lathe(mat('#c0504a',.6),[(0,0),(.45,0),(.62,.95),(.55,1.0),(0,.9)],(x,-1.2,-3.9)); blob([((x+.4*math.cos(a),-1.2+.3*math.sin(a),-2.6+.3*(i%3)),(.34,.3,.42)) for i,a in enumerate(np.linspace(0,6.28,9))],mat('#8a7a4e' if dark else '#5fae58',.8),.05,5)
    if dark:
        q=np.random.default_rng(3); [sphere(mat(('#c98544','#b5642a','#d9a441')[i%3],.8),(q.uniform(-5,5),q.uniform(-7,-1.8),-3.87),(.26,.15,.03),(0,0,q.uniform(0,3))) for i in range(22)]
    camera((0,-30,6.5),(0,0,2.1),ortho=14.6); render(name+'.png')
def dark(): shop(1,'in_dark')
def window():
    """from inside: the shop window with cookies on the sill; the glass is empty, a child stands behind it (in_win), and the street behind the child (in_street)"""
    s=reset(1000,1400,int(os.environ.get('SPP','44'))); s.view_settings.look='None'; world('#ffffff','#f0d9c0',.7); area((-6,-10,9),(0,0,0),1500,4,'#ffe9c4'); area((6,-9,3),(0,0,-1),500,5,'#ffe4d6')
    blue=mat('#a5dcf2',.75); red=mat('#e2333b',.35,coat=.6); wood=mat('#d99a5c',.5,bump=('wood',.8,.10))
    for a,b,c,d in ((-6,-3.6,-6,8),(3.6,6,-6,8),(-3.6,3.6,4.2,8),(-3.6,3.6,-6,-2.2)): box(blue,((a+b)/2,.3,(c+d)/2),(b-a,.4,d-c),.01)
    for x in (-3.6,3.6): box(red,(x,.1,1.0),(.42,.62,6.5),.1)
    for z in (-2.2,4.2): box(red,(0,.1,z),(7.6,.7,.42),.1)
    for s_ in (-1,1): blob([((s_*(3.05-.12*i),-.15,3.9-.62*i),(.62-.07*i,.16,.5)) for i in range(5)],mat('#ff9db0',.85),.05,6)
    for i in range(9): x=-3.4+i*.85; cyl(red if i%2==0 else mat('#fffaf0',.5),(x,-.35,3.95),.44,.14,.05,(math.pi/2,0,0))
    box(wood,(0,-1.0,-2.5),(9,2.6,.34),.12); white=mat('#fffaf0',.3,coat=.8)
    for x,k,c in ((-2.35,'heart','#ff6fa5'),(0,'star','#ffc93e'),(2.35,'moon','#8f9bff')):
        lathe(white,[(0,0),(.55,0),(.45,.10),(.12,.22),(.12,.62),(.3,.72),(1.02,.76),(1.08,.86),(1.02,.84),(0,.80)],(x,-1.1,-2.34)); g=centre(k,outline(k))
        for i,(a,b,t) in enumerate(((-.35,.25,-.2),(.38,.2,.3),(0,-.25,0))): q=empty((x+a,-1.1-b*0-.18*i,-1.52+.30),(math.radians(62),0,t),.44); solid(bakedm(),g,.36,.14,q); slab(ice(c),g.buffer(-.15),.31,.43,.055,q)
    camera((0,-20,2.4),(0,0,1.0),ortho=12.4); render('in_win.png')
def street():
    s=reset(700,980,int(os.environ.get('SPP','32')),False); s.view_settings.look='None'; world('#ffffff','#f3dcc4',.85); area((-7,-14,13),(0,0,0),3000,5,'#ffe9c4'); box(mat('#a9e0f7',1,emit=.6),(0,22,8),(60,.2,40),0); houses(9,1.0,-3.9,x0=-10,n=6); tree(-3.6,3,-3.9); box(mat('#f1dcc6',.85),(0,-3,-4.05),(40,24,.3),.02); camera((0,-30,4.5),(0,0,1.0),ortho=12.4); render('in_street.png')
def key():
    """the letter on the table: an envelope, a key with a heart, a card"""
    s=reset(1000,1400,int(os.environ.get('SPP','44')),False); s.view_settings.look='None'; light(1.0); W=mat('#d99a5c',.55,bump=('wood',.7,.12))
    for i in range(7): box(W,(-7.2+i*2.4,0,-.2),(2.36,24,.3),.04)
    P=empty((-.25,1.5,0),(0,0,math.radians(5))); box(mat('#fff1d6',.8),(0,0,.05),(6.2,4.3,.08),.03,parent=P); shape2d(mat('#ffe3bd',.8),[(-3.05,2.1),(3.05,2.1),(0,-.55)],.02,.03,(0,0,.13),(0,0,0),parent=P); q=empty((0,-.35,.17),(0,0,0),.62,P); slab(mat('#d9323f',.3,coat=.8),Point(0,0).buffer(.95,40),0,.18,.08,q); slab(mat('#b8202c',.3,coat=.8),affinity.scale(centre('heart',outline('heart')),.55,.55,origin=(0,0)),.16,.26,.04,q)
    C=empty((.2,-3.1,0),(0,0,math.radians(-7))); box(mat('#fffaf0',.8),(0,0,.09),(5.4,3.6,.05),.02,parent=C)
    for i,l in enumerate((3.6,4.1,2.4)): tube(mat('#8a6a5a',.8),[(-2.1,1.15-.55*i,.13)]+[(-2.1+l*t,1.15-.55*i+.07*math.sin(t*30+i),.13) for t in np.linspace(.03,1,60)],.028,parent=C)
    e=empty((1.6,-.95,.12),(0,0,.2),.62,C); g=centre('heart',outline('heart')); solid(bakedm(),g,.30,.12,e); slab(ice('#ff6fa5'),g.buffer(-.15),.26,.36,.05,e)
    gold=mat('#ffc23a',.3,.35,coat=1); K=empty((-1.0,-1.2,.42),(math.radians(4),0,math.radians(-28)),1.25); G=empty((0,0,0),(0,0,0),1,K); torus(gold,(-1.35,0,0),.52,.13,(0,0,0),G); tube(gold,[(-.85,0,0),(1.7,0,0)],.13,parent=G); [box(gold,(x,-.32,0),(.24,.52,.2),.05,parent=G) for x in (1.15,1.55)]
    tube(mat('#e2333b',.6),[(-1.75,.05,0),(-2.2,.5,-.05),(-2.75,.75,-.12),(-3.0,.35,-.15),(-2.6,.0,-.12),(-1.85,-.05,.05)],.05,parent=G)
    camera((0,-9,20),(0,-.7,0),ortho=12.6); render('in_key.png')
if __name__=='__main__':
    for a in sys.argv[1:]: {'wall':wall,'case':case,'room':room,'open':open_,'shop':shop,'dark':dark,'window':window,'street':street,'key':key}[a]()
