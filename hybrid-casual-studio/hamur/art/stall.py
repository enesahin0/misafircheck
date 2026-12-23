"""The stall of Cookie Mood: the wall with the door the guests come through (st_wall) and the counter with the sloping case (st_case). python stall.py wall case"""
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
if __name__=='__main__':
    for a in sys.argv[1:]: {'wall':wall,'case':case}[a]()
