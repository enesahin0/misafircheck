"""Turns the things of room.py into light 3D models with the light and the shadows already painted on them.
python room_bake.py <name> ...   -> m_<name>.npz (points, triangles), t_<name>.png (picture on it), s_<name>_<floor|back|top>.png + .json (its shadow on what it stands on)
names: zemin zemin0 duvarB duvarL duvarR duvar0B duvar0L duvar0R and everything in room.AT.  Q=.5 = small and fast"""
import time
from room import *
from mathutils.bvhtree import BVHTree
Q=float(os.environ.get('Q',1)); TINT='#f4f4f4'
def alpha(m): b=[x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED']; return b[0].inputs['Alpha'].default_value if b else 1
def shine(m):
    i=next(x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED').inputs; r=i['Roughness'].default_value; me=i['Metallic'].default_value; return min(1,max(i['Coat Weight'].default_value*.9,(1-r)*.55,me)),me
def flat(objs,dg,budget=1.0):
    """one mesh in room coordinates; small things get few triangles; 'oc' keeps the coordinates the patterns were made for"""
    out=[]
    for o in objs:
        for md in o.modifiers:
            if md.type=='BEVEL': md.segments=2 if max(o.dimensions)<1.6 else 3
        if o.type=='CURVE': o.data.bevel_resolution=min(o.data.bevel_resolution,3); o.data.resolution_u=min(o.data.resolution_u,5)
    bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get()
    for o in objs:
        me=bpy.data.meshes.new_from_object(o.evaluated_get(dg),depsgraph=dg); me.calc_loop_triangles(); n=len(me.loop_triangles)
        if not n: continue
        M=o.matrix_world.copy(); co=np.empty(len(me.vertices)*3); me.vertices.foreach_get('co',co); w=co.reshape(-1,3)@np.array(M)[:3,:3].T; d=float(np.linalg.norm(w.max(0)-w.min(0))); t=int(max(10,budget*np.clip(30+620*d,40,1700)))
        if n>t*1.15:
            k=link(bpy.data.objects.new('k',me)); q=k.modifiers.new('d','DECIMATE'); q.ratio=t/n; me=bpy.data.meshes.new_from_object(k.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(k)
        co=np.empty(len(me.vertices)*3,'f'); me.vertices.foreach_get('co',co); a=me.attributes.new('oc','FLOAT_VECTOR','POINT'); a.data.foreach_set('vector',co)
        me.transform(M); 
        if M.determinant()<0: me.flip_normals()
        if not me.materials: me.materials.append(o.material_slots[0].material if o.material_slots else mat())
        me.polygons.foreach_set('use_smooth',[True]*len(me.polygons)); out.append(link(bpy.data.objects.new('f',me)))
    bpy.ops.object.select_all(action='DESELECT')
    for o in out: o.select_set(True)
    bpy.context.view_layer.objects.active=out[0]
    if len(out)>1: bpy.ops.object.join()
    return bpy.context.view_layer.objects.active
def cull(o,drop=False):
    """what can never be seen from where the player looks is thrown away"""
    me=o.data; E=[V((math.sin(y)*math.cos(e),-math.cos(y)*math.cos(e),math.sin(e)))*18+V((0,0,1)) for y in np.radians((-42,-21,0,21,42)) for e in np.radians((26,44,60))]
    b=bmesh.new(); b.from_mesh(me); bmesh.ops.triangulate(b,faces=b.faces); T=BVHTree.FromBMesh(b); keep=set(); b.faces.ensure_lookup_table()
    for f in b.faces:
        c=f.calc_center_median(); P=[c]+[c.lerp(v.co,.8) for v in f.verts]; hit=False
        if f.calc_area()>.01 and len(f.verts)==3: q=[v.co for v in f.verts]; P+=[q[0]*a+q[1]*b_+q[2]*(1-a-b_) for a in np.linspace(.02,.96,9) for b_ in np.linspace(.02,.96,9) if a+b_<.99]   # a big face may only show a strip
        for p in P:
            for e in E:
                d=e-p; 
                if d.dot(f.normal)<=-.02*d.length: continue
                d.normalize()
                if T.ray_cast(p+f.normal*.004+d*.006,d,40)[0] is None: hit=True; break
            if hit: keep.add(f); break
    bmesh.ops.delete(b,geom=[f for f in b.faces if f not in keep or drop and f.normal.z>.9 and f.calc_center_median().z<-.15],context='FACES'); n=len(b.faces); b.to_mesh(me); b.free(); return n   # drop = the slab under the tiles
def unwrap(o):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
    if not o.data.uv_layers: o.data.uv_layers.new(name='uv')
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(60),island_margin=.004,area_weight=.2,correct_aspect=True,scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
def paint_light(o,name,px):
    im=bpy.data.images.new('b',px,px,alpha=False,float_buffer=True); seen_=set()
    for sl in o.material_slots:
        m=sl.material
        if m in seen_: continue
        seen_.add(m); nt=m.node_tree; i=next(x for x in nt.nodes if x.type=='BSDF_PRINCIPLED').inputs; i['Metallic'].default_value=0
        for l in [l for l in nt.links if l.from_node.type=='TEX_COORD' and l.from_socket.name=='Object']:
            a=nt.nodes.new('ShaderNodeAttribute'); a.attribute_name='oc'; to=l.to_socket; nt.links.remove(l); nt.links.new(a.outputs['Vector'],to)
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=im; nt.nodes.active=t; t.select=True
    s=bpy.context.scene; s.cycles.samples=(96 if px<=512 else 64) if Q==1 else 20; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
    bpy.ops.object.bake(type='COMBINED',pass_filter={'EMIT','DIRECT','INDIRECT','DIFFUSE'},margin=8,use_clear=True); s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGB'; im.save_render(f't_{name}.png',scene=s)
def arrays(o,tint):
    me=o.data; me.calc_loop_triangles(); L=len(me.loops); n=np.empty(L*3,'f'); me.corner_normals.foreach_get('vector',n); vi=np.empty(L,'i'); me.loops.foreach_get('vertex_index',vi); co=np.empty(len(me.vertices)*3,'f'); me.vertices.foreach_get('co',co); co=co.reshape(-1,3); uv=np.zeros(L*2,'f')
    if me.uv_layers: me.uv_layers[0].uv.foreach_get('vector',uv)
    T=np.empty(len(me.loop_triangles)*3,'i'); me.loop_triangles.foreach_get('loops',T); mi=np.empty(len(me.loop_triangles),'i'); me.loop_triangles.foreach_get('material_index',mi); g=[shine(m) for m in me.materials]; tm=[m.name.startswith('TINT') for m in me.materials]; mk=np.zeros((L,3),'f'); mk[T]=np.repeat(np.array([[*g[i],tm[i]] for i in mi],'f'),3,0); return dict(p=co[vi],n=n.reshape(-1,3),uv=uv.reshape(-1,2),m=mk,t=T)
def shade(name,where,box_,z,objs):
    """the shadow alone, as seen from straight above (floor, top) or from the front (back wall)"""
    s=bpy.context.scene; x0,y0,x1,y1=box_; w,h=x1-x0,y1-y0; k=40
    for o in bpy.data.objects:
        if o.type in('MESH','CURVE'): o.hide_render=True
    for o in objs: o.hide_render=False; o.visible_camera=False
    if where=='back': c=box(mat('#ffffff',.8),(0,z+.05,(y0+y1)/2),(40,.1,40),0); camera(((x0+x1)/2,-30,(y0+y1)/2),((x0+x1)/2,0,(y0+y1)/2),ortho=1)
    else: c=box(mat('#ffffff',.8),(0,0,z-.05),(40,40,.1),0); o=camera(((x0+x1)/2,(y0+y1)/2,30),((x0+x1)/2,(y0+y1)/2,0),ortho=1); o.rotation_euler=(0,0,0)
    c.is_shadow_catcher=True; s.camera.data.ortho_scale=max(w,h); s.render.film_transparent=True; s.render.resolution_x=int(w*k); s.render.resolution_y=int(h*k); s.cycles.samples=int(48*Q) if Q==1 else 12; s.render.image_settings.color_mode='RGBA'; render(f's_{name}_{where}.png'); json.dump([x0,y0,x1,y1,z],open(f's_{name}_{where}.json','w'))
def make(name):
    t0=time.time(); old=name[-1]=='0' or name[:6]=='duvar0'; tint=name[:5] in('duvar','zemin') and not old; r=Room(W_,D_,H_,old); reset(100,100,32); s=bpy.context.scene; s.view_settings.look='None'; s.cycles.use_denoising=False; sun(.85 if old else 1)
    WALLC['_']=FLOORC['_']=TINT; r.shell(wall_='_' if tint else 'mavi',floor_='_' if tint else 'pembe')
    for m in bpy.data.materials:
        c=[x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED']
        if tint and c and tuple(round(v,3) for v in c[0].inputs['Base Color'].default_value[:3])==tuple(round(v,3) for v in lin(TINT)): m.name='TINT'
    if name[:5]=='zemin' or name[-1]=='B':   # the side walls go out of sight when the room turns, so they must not leave black edges
        for k,dx in (('L',-.45),('R',.45)): r.sides[k].location.x+=dx
    if name in LOOSE:
        for o in r.parts['wall']: o.hide_render=True
        e=grab(LOOSE[name],(0,0,2 if name=='rulo' else .02)); O=kids(e); bpy.context.view_layer.update()
        for o in O:
            for sl in o.material_slots:
                if name=='rulo' and tuple(round(v,3) for v in next(x for x in sl.material.node_tree.nodes if x.type=='BSDF_PRINCIPLED').inputs['Base Color'].default_value[:3])==tuple(round(v,3) for v in lin(TINT)): sl.material.name='TINT'
    elif name[:5]=='zemin': O=[o for o in r.parts['floor']]
    elif name[:5]=='duvar': O=kids(r.sides[name[-1]])
    else:
        if name[:2]=='ek': bake_all([BREADS[int(name[2:])]])
        b=AT[name][4] if len(AT[name])>4 else None
        if b: stand(r,b); 
        e=stand(r,name); bpy.context.view_layer.update(); O=kids(e)
    O=[o for o in O if o.type in('MESH','CURVE')]; bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); gl=[o for o in O if o.type=='MESH' and o.data.materials and alpha(o.data.materials[0])<1]; so=[o for o in O if o not in gl]; bb=np.concatenate([pts(o,dg) for o in O]); lo,hi=bb.min(0),bb.max(0)
    f=flat(so,dg,(2.2 if name=='hali' else 2.6) if name in('hali','levha') else 1.2 if name[:2]!='ek' else .3); G=flat(gl,dg) if gl else None
    for o in O: o.hide_render=True
    if name=='hali':   # it is rolled out in the game, so it needs enough lines to bend along
        b=bmesh.new(); b.from_mesh(f.data)
        for y in np.arange(lo[1]+.1,hi[1],.1): bmesh.ops.bisect_plane(b,geom=b.verts[:]+b.edges[:]+b.faces[:],plane_co=(0,y,0),plane_no=(0,1,0))
        b.to_mesh(f.data); b.free()
    n=cull(f,name[:5]=='zemin') if name not in LOOSE else len(f.data.polygons); unwrap(f); f.data.calc_loop_triangles(); area_=sum(p.area for p in f.data.polygons); uv=np.empty(len(f.data.loops)*2,'f'); f.data.uv_layers[0].uv.foreach_get('vector',uv); dens=(82 if name[:5] not in('duvar',) else 60)*Q; px=math.sqrt(area_*dens**2/.5); px=int(min(1024,max(96,round(px/64)*64)))
    if G: G.hide_render=True
    paint_light(f,name,px); A=arrays(f,tint or name=='rulo'); 
    if G: B=arrays(G,False); A.update({'g_'+k:v for k,v in B.items()})
    np.savez(f'm_{name}.npz',**A,lo=lo,hi=hi); print('BAKED',name,'tris',n,'px',px,round(time.time()-t0,1),'s',flush=True)
    if name[:5] in('duvar','zemin') or name[:2]=='ek' or name in LOOSE: return
    M=1.4; cl=lambda x0,y0,x1,y1,b:(max(b[0],x0),max(b[1],y0),min(b[2],x1),min(b[3],y1)); objs=[f]; q=AT[name]
    if q[1]=='L': return
    if q[2]=='W': shade(name,'back',cl(lo[0]-M,lo[2]-M,hi[0]+M,hi[2]+.5,(-4,0,4,4.3)),K,objs); return
    if len(q)>4: P=np.load(f'm_{q[4]}.npz') if os.path.exists(f'm_{q[4]}.npz') else None; bx={'tezgah':(.25,3.68,3.65,4.82),'vitrin':(.45,-1.95,3.45,-.75)}[q[4]]; shade(name,'top',cl(lo[0]-M,lo[1]-M,hi[0]+M,hi[1]+M,bx),lo[2],objs); return
    shade(name,'floor',cl(lo[0]-M,lo[1]-M,hi[0]+M,hi[1]+M,(-4,-5,4,5)),.056 if name=='kafe' else 0,objs)
    if hi[1]>3: shade(name,'back',cl(lo[0]-M,0,hi[0]+M,hi[2]+1,(-4,0,4,4.3)),K,objs)
if __name__=='__main__':
    for a in sys.argv[1:]: make(a)
