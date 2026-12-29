# Blender'da arazi ışığı pişirme.  blender -b --factory-startup -P tools/bake.py -- [bölge...]
# Çıktı data/<bölge>_l.png : R = güneş (gölgeli), G = gökyüzü görünürlüğü
import bpy, math, sys, os, numpy as np, mathutils
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
DATA = os.path.join(ROOT, 'data')
N, M = 513, 1024
A, K, E = .55, 1636.0, 7000.0
Q = (E - K) / (1 - A) ** 2
# güneş: (azimut°, yükseklik°) — studio.js içindeki SUN ile aynı olmalı
SUN = {'kir': (-70, 14), 'vadi': (65, 27), 'orman': (-80, 16), 'kiyi': (75, 13), 'gecit': (-55, 24)}

def warp(t):
    a = np.abs(t); d = np.maximum(a - A, 0)
    return np.sign(t) * (K * a + Q * d * d)

def build(name):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    H = np.load(f'{DATA}/{name}.npy')
    xs = warp(np.linspace(-1, 1, N))
    X, Z = np.meshgrid(xs, xs)
    co = np.stack([X, -Z, H], 2).reshape(-1, 3)          # three (x,y,z) -> blender (x,-z,y)
    idx = np.arange(N * N).reshape(N, N)
    a, b, c, d = idx[:-1, :-1], idx[:-1, 1:], idx[1:, :-1], idx[1:, 1:]
    faces = np.stack([a, c, d, b], 2).reshape(-1, 4)
    me = bpy.data.meshes.new('t')
    me.from_pydata(co.tolist(), [], faces.tolist())
    me.shade_smooth()
    u = np.linspace(0, 1, N); U, V = np.meshgrid(u, u)
    uvs = np.stack([U, V], 2).reshape(-1, 2)[faces.ravel()]
    me.uv_layers.new(name='uv').data.foreach_set('uv', uvs.ravel().astype(np.float32))
    ob = bpy.data.objects.new('t', me); sc = bpy.context.scene; sc.collection.objects.link(ob)
    mat = bpy.data.materials.new('m'); mat.use_nodes = True; me.materials.append(mat)
    nt = mat.node_tree
    bsdf = nt.nodes.get('Principled BSDF')
    bsdf.inputs['Base Color'].default_value = (.22, .22, .2, 1); bsdf.inputs['Roughness'].default_value = 1
    bsdf.inputs['Specular IOR Level'].default_value = 0
    img = bpy.data.images.new('bake', M, M, alpha=False, float_buffer=True)
    tex = nt.nodes.new('ShaderNodeTexImage'); tex.image = img; nt.nodes.active = tex
    bpy.context.view_layer.objects.active = ob; ob.select_set(True)
    sc.render.engine = 'CYCLES'
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    bg = w.node_tree.nodes['Background']

    def bake(samples):
        sc.cycles.samples = samples
        bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, margin=2)
        px = np.empty(M * M * 4, np.float32); img.pixels.foreach_get(px)
        return px.reshape(M, M, 4)[:, :, 0].copy()

    az, el = map(math.radians, SUN[name])
    d = mathutils.Vector((math.cos(el) * math.sin(az), -math.cos(el) * math.cos(az), math.sin(el)))
    light = bpy.data.lights.new('s', 'SUN'); light.energy = math.pi; light.angle = math.radians(3)
    so = bpy.data.objects.new('s', light); sc.collection.objects.link(so)
    so.rotation_euler = d.to_track_quat('Z', 'Y').to_euler()
    bg.inputs[1].default_value = 0
    sun = bake(6)
    so.hide_render = True
    bg.inputs[0].default_value = (1, 1, 1, 1); bg.inputs[1].default_value = 1
    amb = bake(40)
    out = bpy.data.images.new('o', M, M, alpha=False)
    rgba = np.ones((M, M, 4), np.float32)
    rgba[:, :, 0] = np.sqrt(np.clip(sun, 0, 1)); rgba[:, :, 1] = np.sqrt(np.clip(amb, 0, 1)); rgba[:, :, 2] = 0
    out.pixels.foreach_set(rgba[::-1].ravel())          # dosyada satır 0 = z en küçük
    out.filepath_raw = f'{DATA}/{name}_l.png'; out.file_format = 'PNG'; out.save()
    print('BAKED', name, float(sun.mean()), float(amb.mean()), flush=True)

names = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
for n in names or SUN:
    build(n)
