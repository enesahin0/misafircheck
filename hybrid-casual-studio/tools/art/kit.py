import bpy, math, os, sys, time, bmesh
import numpy as np
from mathutils import Vector, Matrix, Euler
V=Vector
def reset(w,h,samples=48,transparent=True,look='Khronos PBR Neutral'):
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles; c.samples=samples; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=6; c.caustics_reflective=False; c.caustics_refractive=False
    s.render.resolution_x=w; s.render.resolution_y=h; s.render.film_transparent=transparent; s.view_settings.view_transform=look; s.render.image_settings.color_mode='RGBA'; return s
def lin(h):
    h=h.lstrip('#'); f=lambda v:(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4); return tuple(f(int(h[i:i+2],16)/255) for i in (0,2,4))
def mat(col='#ffffff',rough=.45,metal=0,coat=0,sss=0,emit=0,vcol=False,trans=0,alpha=1,bump=None,name='m',ecol=None):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; b=next(x for x in n if x.type=='BSDF_PRINCIPLED'); i=b.inputs; c=lin(col)
    i['Base Color'].default_value=(*c,1); i['Roughness'].default_value=rough; i['Metallic'].default_value=metal; i['Coat Weight'].default_value=coat; i['Coat Roughness'].default_value=.08
    if sss: i['Subsurface Weight'].default_value=sss; i['Subsurface Radius'].default_value=(1,.45,.25); i['Subsurface Scale'].default_value=.12
    if emit: i['Emission Color'].default_value=(*lin(ecol or col),1); i['Emission Strength'].default_value=emit
    if trans: i['Transmission Weight'].default_value=trans; i['IOR'].default_value=1.3
    if vcol: a=n.new('ShaderNodeVertexColor'); a.layer_name='col'; l.new(a.outputs['Color'],i['Base Color'])
    if bump:
        kind,scale,st=bump; t=n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=scale; t.inputs['Detail'].default_value=3; tc=n.new('ShaderNodeTexCoord'); mp=n.new('ShaderNodeMapping'); l.new(tc.outputs['Object'],mp.inputs['Vector']); l.new(mp.outputs['Vector'],t.inputs['Vector'])
        if kind=='wood': mp.inputs['Scale'].default_value=(1,9,9)
        bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=st; bp.inputs['Distance'].default_value=.05; l.new(t.outputs[0],bp.inputs['Height']); l.new(bp.outputs['Normal'],i['Normal'])
        if kind=='wood':
            r=n.new('ShaderNodeMix'); r.data_type='RGBA'; r.inputs[6].default_value=(*[x*.55 for x in c],1); r.inputs[7].default_value=(*[min(1,x*1.25) for x in c],1); l.new(t.outputs[0],r.inputs[0]); l.new(r.outputs[2],i['Base Color'])
    return m
def link(o): bpy.context.scene.collection.objects.link(o); return o
def obj(me,m=None,loc=(0,0,0),rot=(0,0,0),scale=(1,1,1),parent=None,smooth=True):
    o=link(bpy.data.objects.new('o',me)); o.location=loc; o.rotation_euler=rot; o.scale=scale if hasattr(scale,'__len__') else (scale,)*3
    if m: me.materials.clear(); me.materials.append(m)
    if smooth and hasattr(me,'polygons'): me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    if parent: o.parent=parent
    return o
def fromb(f):
    b=bmesh.new(); f(b); me=bpy.data.meshes.new('x'); b.to_mesh(me); b.free(); return me
def sphere(m,loc,r=1,rot=(0,0,0),parent=None,seg=48): r=r if hasattr(r,'__len__') else (r,)*3; return obj(fromb(lambda b:bmesh.ops.create_uvsphere(b,u_segments=seg,v_segments=seg//2,radius=1)),m,loc,rot,r,parent)
def box(m,loc,size,bev=.05,rot=(0,0,0),parent=None,seg=5):
    me=fromb(lambda b:bmesh.ops.create_cube(b,size=1)); me.transform(Matrix.Diagonal((*size,1))); o=obj(me,m,loc,rot,1,parent)
    if bev: q=o.modifiers.new('b','BEVEL'); q.width=bev; q.segments=seg; q.limit_method='NONE'
    return o
def lathe(m,pts,loc=(0,0,0),rot=(0,0,0),scale=1,parent=None,seg=64,bev=0):
    vs=[];fs=[];n=len(pts)
    for i in range(seg):
        a=2*math.pi*i/seg; vs+=[(r*math.cos(a),r*math.sin(a),z) for r,z in pts]
    for i in range(seg):
        for j in range(n-1): a=i*n+j; b=((i+1)%seg)*n+j; fs.append((a,b,b+1,a+1))
    me=bpy.data.meshes.new('l'); me.from_pydata(vs,[],fs); me.update(); b=bmesh.new(); b.from_mesh(me); bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-5); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(me); b.free(); o=obj(me,m,loc,rot,scale,parent)
    if bev: q=o.modifiers.new('b','BEVEL'); q.width=bev; q.segments=4; q.angle_limit=.6
    return o
def cyl(m,loc,r,h,bev=.04,rot=(0,0,0),parent=None,seg=64): return lathe(m,[(0,-h/2),(r-bev,-h/2)]+[(r-bev+bev*math.sin(a),-h/2+bev-bev*math.cos(a)) for a in np.linspace(0,math.pi/2,6)[1:]]+[(r-bev+bev*math.cos(a),h/2-bev+bev*math.sin(a)) for a in np.linspace(0,math.pi/2,6)]+[(0,h/2)],loc,rot,1,parent,seg)
def tube(m,pts,r,loc=(0,0,0),rot=(0,0,0),scale=1,parent=None,cyclic=False,taper=None):
    c=bpy.data.curves.new('c','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=8; c.resolution_u=16; c.use_fill_caps=True; s=c.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1); s.use_cyclic_u=cyclic
    for i,(b,p) in enumerate(zip(s.bezier_points,pts)): b.co=p; b.handle_left_type=b.handle_right_type='AUTO'; b.radius=taper[i] if taper else 1
    o=obj(c,None,loc,rot,scale,parent,False); c.materials.append(m); return o
def torus(m,loc,R,r,rot=(0,0,0),parent=None,scale=1):
    return lathe(m,[(R+r*math.cos(a),r*math.sin(a)) for a in np.linspace(0,2*math.pi,25)],loc,rot,scale,parent)
def shape2d(m,outline,depth,bev,loc=(0,0,0),rot=(math.pi/2,0,0),scale=1,parent=None,holes=()):
    c=bpy.data.curves.new('s','CURVE'); c.dimensions='2D'; c.fill_mode='BOTH'; c.extrude=depth; c.bevel_depth=bev; c.bevel_resolution=6; c.offset=-bev
    for ol in (outline,*holes):
        s=c.splines.new('POLY'); s.points.add(len(ol)-1); s.use_cyclic_u=True
        for p,(x,y) in zip(s.points,ol): p.co=(x,y,0,1)
    o=obj(c,None,loc,rot,scale,parent,False); c.materials.append(m); return o
def _tone(me2,color): n=len(me2.vertices); co=np.empty(n*3); me2.vertices.foreach_get('co',co); co=co.reshape(-1,3); col=np.ones((n,4)); col[:,:3]=color(co); a=me2.color_attributes.new('col','FLOAT_COLOR','POINT'); a.data.foreach_set('color',col.ravel())
def blob(parts,m,vox=.03,smooth=14,color=None,parent=None,loc=(0,0,0),rot=(0,0,0),scale=1):
    """ellipsoids (centre, radii, rotation) melted into one body, coloured per vertex"""
    # melting takes seconds and the same heads and jackets come in many pictures, so the result is kept on disk
    import hashlib,tempfile
    key=hashlib.sha1(repr(([[np.round(np.asarray(x,float),5).tolist() for x in p] for p in parts],vox,smooth,2)).encode()).hexdigest(); kept=os.path.join(os.environ.get('BLOBS') or os.path.join(tempfile.gettempdir(),'blobs'),key+'.npz')
    if os.path.exists(kept):
        z=np.load(kept); me2=bpy.data.meshes.new('b'); me2.vertices.add(len(z['v'])); me2.vertices.foreach_set('co',z['v'].ravel()); f=z['f']; me2.loops.add(f.size); me2.loops.foreach_set('vertex_index',f.ravel()); me2.polygons.add(len(f)); me2.polygons.foreach_set('loop_start',np.arange(len(f),dtype=np.int32)*4); me2.update(calc_edges=True)
        if color: _tone(me2,color)
        return obj(me2,m,loc,rot,scale,parent)
    b=bmesh.new()
    for p in parts:
        c,r=p[0],p[1]; ro=p[2] if len(p)>2 else (0,0,0); r=r if hasattr(r,'__len__') else (r,)*3
        sg=40 if max(r)>.45 else 20   # small balls need no more, the melting smooths them anyway
        bmesh.ops.create_uvsphere(b,u_segments=sg,v_segments=sg//2,radius=1,matrix=Matrix.Translation(c)@Euler(ro).to_matrix().to_4x4()@Matrix.Diagonal((*r,1)))
    me=bpy.data.meshes.new('b'); b.to_mesh(me); b.free(); o=link(bpy.data.objects.new('b',me)); q=o.modifiers.new('r','REMESH'); q.mode='VOXEL'; q.voxel_size=vox; q=o.modifiers.new('s','SMOOTH'); q.iterations=smooth; q.factor=.5
    dg=bpy.context.evaluated_depsgraph_get(); me2=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o)
    if all(len(p.vertices)==4 for p in me2.polygons):
        v=np.empty(len(me2.vertices)*3,dtype=np.float32); me2.vertices.foreach_get('co',v); f=np.empty(len(me2.loops),dtype=np.int32); me2.loops.foreach_get('vertex_index',f); os.makedirs(os.path.dirname(kept),exist_ok=True); tmp=f'{kept[:-4]}.{os.getpid()}.npz'; np.savez(tmp,v=v.reshape(-1,3),f=f.reshape(-1,4)); os.replace(tmp,kept)
    if color: _tone(me2,color)
    return obj(me2,m,loc,rot,scale,parent)
def paint(o,color):
    me=o.data; n=len(me.vertices); co=np.empty(n*3); me.vertices.foreach_get('co',co); co=co.reshape(-1,3); col=np.ones((n,4)); col[:,:3]=color(co); a=me.color_attributes.new('col','FLOAT_COLOR','POINT'); a.data.foreach_set('color',col.ravel())
sm=lambda a,b,x: (lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
mix=lambda a,b,t: a*(1-t[:,None])+b*t[:,None]
def empty(loc=(0,0,0),rot=(0,0,0),scale=1,parent=None): o=link(bpy.data.objects.new('e',None)); o.location=loc; o.rotation_euler=rot; o.scale=(scale,)*3; o.parent=parent; return o
def area(loc,to,power,size,col='#ffffff'):
    l=bpy.data.lights.new('l','AREA'); l.energy=power; l.size=size; l.color=lin(col); o=link(bpy.data.objects.new('l',l)); o.location=loc; o.rotation_euler=(V(to)-V(loc)).to_track_quat('-Z','Y').to_euler(); return o
def point(loc,power,r=.1,col='#ffffff'): l=bpy.data.lights.new('l','POINT'); l.energy=power; l.shadow_soft_size=r; l.color=lin(col); o=link(bpy.data.objects.new('l',l)); o.location=loc; return o
def world(top,bot,st=1):
    w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True; n=w.node_tree.nodes; l=w.node_tree.links; bg=next(x for x in n if x.type=='BACKGROUND'); bg.inputs[1].default_value=st; tc=n.new('ShaderNodeTexCoord'); sp=n.new('ShaderNodeSeparateXYZ'); r=n.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color=(*lin(bot),1); r.color_ramp.elements[0].position=.35; r.color_ramp.elements[1].color=(*lin(top),1); r.color_ramp.elements[1].position=.75
    mr=n.new('ShaderNodeMapRange'); mr.inputs[1].default_value=-1; l.new(tc.outputs['Generated'],sp.inputs[0]); l.new(sp.outputs[2],mr.inputs[0]); l.new(mr.outputs[0],r.inputs[0]); l.new(r.outputs[0],bg.inputs[0])
def camera(loc,to,lens=60,ortho=None,dof=None):
    c=bpy.data.cameras.new('c'); o=link(bpy.data.objects.new('c',c)); o.location=loc; o.rotation_euler=(V(to)-V(loc)).to_track_quat('-Z','Y').to_euler(); c.lens=lens; bpy.context.scene.camera=o; c.clip_end=500
    if ortho: c.type='ORTHO'; c.ortho_scale=ortho
    if dof: c.dof.use_dof=True; c.dof.focus_distance=dof[0]; c.dof.aperture_fstop=dof[1]
    return o
def render(path): t=time.time(); s=bpy.context.scene; s.render.filepath=path; bpy.ops.render.render(write_still=True); print('RENDER',path,round(time.time()-t,1),'s')
