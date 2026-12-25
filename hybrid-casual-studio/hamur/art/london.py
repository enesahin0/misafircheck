"""London: painted brick, a red double decker, a phone box, a post box, a black cab, the clock tower, the big wheel. Everything stands on the z it is given; k = size. Used by stall.py (the street in the window), tale.py, tale2.py and pano.py"""
from bake import *
def brick(c,r=.8,w=1.05,h=.42):
    """painted brick on a wall that looks to the front: the courses follow x and z of the world"""
    m=mat(c,r); n=m.node_tree.nodes; l=m.node_tree.links; b=next(x for x in n if x.type=='BSDF_PRINCIPLED'); C=lin(c); g=n.new('ShaderNodeNewGeometry'); s=n.new('ShaderNodeSeparateXYZ'); q=n.new('ShaderNodeCombineXYZ'); t=n.new('ShaderNodeTexBrick'); l.new(g.outputs['Position'],s.inputs[0]); l.new(s.outputs[0],q.inputs[0]); l.new(s.outputs[2],q.inputs[1]); l.new(q.outputs[0],t.inputs['Vector'])
    f=lambda k: tuple(min(1,x*k) for x in C)+(1,); t.inputs['Color1'].default_value=f(.93); t.inputs['Color2'].default_value=f(1.06); t.inputs['Mortar'].default_value=tuple(x+(1-x)*.42 for x in C)+(1,); t.inputs['Scale'].default_value=1; t.inputs['Mortar Size'].default_value=.028; t.inputs['Mortar Smooth'].default_value=.4; t.inputs['Bias'].default_value=0; t.inputs['Brick Width'].default_value=w; t.inputs['Row Height'].default_value=h; l.new(t.outputs['Color'],b.inputs['Base Color']); return m
RED_='#d9202c'
def root(x,y,z,k,yaw=0): return empty((x,y,z),(0,0,math.radians(yaw)),k)
def bus(x,y,z,k=1,yaw=0):
    """9 long, 5 high, its side looks to -y, it drives to the right"""
    e=root(x,y,z,k,yaw); r=mat(RED_,.3,coat=.8); g=mat('#9fdcf5',.15,coat=1,emit=.12); w=mat('#fff6e6',.4,coat=.4); d=mat('#30364a',.6); s=mat('#cfd6dd',.35,.5)
    box(r,(0,0,2.75),(9,2.3,4.4),.42,parent=e); box(w,(0,0,2.84),(9.04,2.34,.20),.05,parent=e); box(d,(0,0,.62),(8.6,2.1,.3),.08,parent=e)
    for i in range(6): box(g,(-3.55+i*1.42,-1.13,4.0),(1.22,.10,1.10),.12,parent=e)
    for i in range(5): box(g,(-3.55+i*1.42,-1.13,2.02),(1.22,.10,1.15),.12,parent=e)
    box(g,(3.72,-1.13,1.70),(.95,.10,1.75),.10,parent=e); box(w,(3.72,-1.18,1.70),(.07,.05,1.75),.01,parent=e)
    for zz,h in ((4.0,1.1),(2.05,1.3)): box(g,(4.48,0,zz),(.10,1.8,h),.10,parent=e)
    for u in (-2.75,2.55): cyl(d,(u,-.98,.72),.72,.42,.12,(math.pi/2,0,0),e); cyl(s,(u,-1.17,.72),.36,.12,.05,(math.pi/2,0,0),e); cyl(d,(u,.98,.72),.72,.42,.12,(math.pi/2,0,0),e)
    for u in (-.7,.7): sphere(mat('#fff0b8',.3,emit=1.2),(4.50,u,.95),(.08,.2,.2),parent=e)
    return e
def cab(x,y,z,k=1,yaw=0):
    e=root(x,y,z,k,yaw); b=mat('#2b2f3d',.25,coat=1); g=mat('#9fdcf5',.15,coat=1,emit=.1); s=mat('#cfd6dd',.35,.5)
    blob([((q,yy,1.22),(.62,.62,.46)) for q in np.linspace(-1.75,1.95,7) for yy in (-.40,.40)]+[((q,yy,2.05),(.60,.55,.62)) for q in np.linspace(-1.25,.55,5) for yy in (-.32,.32)],b,.05,12,None,e)
    for q in (-1.05,.18): box(g,(q,-.86,2.10),(.98,.12,.62),.12,parent=e)
    box(mat('#ffb52e',.4,emit=1.4),(-.35,0,2.76),(.85,.4,.26),.08,parent=e)
    for u in (-1.35,1.6): cyl(mat('#1d2029',.6),(u,-.92,.56),.56,.34,.1,(math.pi/2,0,0),e); cyl(s,(u,-1.10,.56),.33,.1,.04,(math.pi/2,0,0),e)
    sphere(mat('#fff0b8',.3,emit=1.2),(2.52,-.5,1.28),(.10,.16,.16),parent=e); box(s,(.1,-1.0,1.05),(1.9,.08,.10),.03,parent=e); return e
def phonebox(x,y,z,k=1,yaw=0):
    """2 wide, 5.2 high"""
    e=root(x,y,z,k,yaw); r=mat(RED_,.3,coat=.8); g=mat('#cdeefb',.15,coat=1,emit=.25); w=mat('#fff6e6',.5)
    box(r,(0,0,.18),(2.1,2.1,.36),.06,parent=e); box(r,(0,0,2.4),(1.9,1.9,4.3),.08,parent=e); box(r,(0,0,4.62),(2.12,2.12,.34),.08,parent=e); blob([((0,0,4.78),(.98,.98,.36))],r,.04,6,None,e); box(w,(0,-1.0,4.30),(1.45,.10,.26),.03,parent=e)
    box(g,(0,-.95,2.35),(1.42,.08,3.25),.03,parent=e); [box(r,(q,-1.0,2.35),(.09,.07,3.25),.02,parent=e) for q in (-.26,.26)]; [box(r,(0,-1.0,.95+i*.56),(1.42,.07,.08),.02,parent=e) for i in range(6)]; return e
def postbox(x,y,z,k=1):
    """a round red pillar, 3 high"""
    e=root(x,y,z,k); r=mat(RED_,.3,coat=.8); d=mat('#2b2f3d',.5); cyl(d,(0,0,.16),.74,.32,.05,parent=e); cyl(r,(0,0,1.45),.66,2.4,.06,parent=e); cyl(r,(0,0,2.68),.80,.24,.08,parent=e); blob([((0,0,2.80),(.70,.70,.22))],r,.03,6,None,e); box(d,(0,-.66,2.18),(.72,.12,.15),.05,parent=e); box(mat('#fff6e6',.6),(0,-.64,1.55),(.50,.10,.62),.03,parent=e); return e
def tower(x,y,z,k=1,glow=0):
    """the clock tower: 3 wide, 20 high"""
    e=root(x,y,z,k); s=mat('#e6c48c',.75); t=mat('#f6e2b8',.7); r=mat('#5f8f86',.55,coat=.3); g=mat('#e9b13a',.3,.7); f=mat('#fffaf0',.4,emit=.35+1.6*glow); d=mat('#38415a',.5)
    box(s,(0,0,5.6),(3.0,3.0,11.2),.08,parent=e); [box(t,(q,0,5.6),(.34,3.2,11.2),.08,parent=e) for q in (-1.35,-.45,.45,1.35)]; [box(t,(0,0,q),(3.4,3.4,.34),.08,parent=e) for q in (.3,4.0,7.6,11.1)]
    [box(d,(q,-1.52,a),(.36,.10,1.5),.12,parent=e) for q in (-.9,0,.9) for a in (2.2,5.8,9.4)]
    box(s,(0,0,12.8),(3.5,3.5,3.2),.10,parent=e); cyl(g,(0,-1.76,12.8),1.38,.14,.05,(math.pi/2,0,0),e); cyl(f,(0,-1.82,12.8),1.20,.14,.05,(math.pi/2,0,0),e); [sphere(d,(1.0*math.sin(a),-1.90,12.8+1.0*math.cos(a)),.06,parent=e) for a in np.arange(12)*.5236]; [tube(d,[(0,-1.92,12.8),p],w_,parent=e) for p,w_ in (((.50,-1.92,13.25),.075),((-.12,-1.92,13.70),.055))]
    box(t,(0,0,14.55),(3.9,3.9,.36),.1,parent=e); lathe(r,[(0,3.6),(.10,3.5),(1.0,1.7),(1.9,.0),(0,0)],(0,0,14.7),(0,0,math.pi/4),1,e,seg=4); [lathe(g,[(0,1.0),(.10,.7),(.20,0),(0,0)],(a*1.7,b*1.7,14.7),parent=e) for a in (-1,1) for b in (-1,1)]; tube(g,[(0,0,18.2),(0,0,19.4)],.07,parent=e); sphere(g,(0,0,18.6),.2,parent=e); return e
def wheel(x,y,z,R=6,k=1):
    e=root(x,y,z,k); w=mat('#ffffff',.4,coat=.4); c=mat('#7ecbf0',.15,coat=1,emit=.2); h=R+1.2; [torus(w,(0,q,h),R,.13,(math.pi/2,0,0),e) for q in (-.35,.35)]; [tube(w,[(0,0,h),(R*math.cos(a),0,h+R*math.sin(a))],.04,parent=e) for a in np.arange(16)*math.pi/8]; [sphere(c,((R+.55)*math.cos(a),0,h+(R+.55)*math.sin(a)),(.52,.42,.38),parent=e) for a in np.arange(16)*math.pi/8]; sphere(w,(0,0,h),.5,parent=e); [tube(w,[(0,-.4,h),(s*2.6,-1.4,0)],.20,parent=e) for s in (-1,1)]; return e
def chimney(x,y,z,k=1,c='#c9785a'):
    e=root(x,y,z,k); box(brick(c),(0,0,.7),(1.5,.9,1.4),.05,parent=e); box(mat('#fff3e0',.6),(0,0,1.42),(1.7,1.1,.16),.04,parent=e); [cyl(mat('#d98a5a',.7),(q,0,1.78),.18,.6,.05,parent=e) for q in (-.42,.0,.42)]
def smoke(x,y,z,k=1): blob([((x,y,z),.30*k),((x+.30*k,y,z+.62*k),.42*k),((x+.12*k,y,z+1.35*k),.55*k)],mat('#ffffff',.95,emit=.15),.05,8)
