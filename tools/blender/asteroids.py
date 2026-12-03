"""6 varian asteroid bermesh detail (noise fraktal + kawah) dengan 3 tingkat LOD.
Jalankan di Blender: exec(open('D:/Coding/Web/cosmic-zoom/tools/blender/asteroids.py').read())
Keluaran: blender/export/asteroids.glb, objek 'ast{0..5}_LOD{0..2}', radius rata-rata ~1 unit, tanpa material.
Detail ada di geometri (LOD0 20k segitiga) sehingga tidak perlu normal map.
"""
import bpy, bmesh, math, os, random
from mathutils import Vector, noise

ROOT = "D:/Coding/Web/cosmic-zoom/"
OUT = ROOT + "blender/export/asteroids.glb"
NAME = "Asteroids"
VARIANTS = 6
SUBDIV = [6, 4, 2]  # LOD0..2: 20480 / 1280 / 80 segitiga (create_icosphere: 20 * 4^(n-1))


def fresh_scene():
    old = bpy.data.scenes.get(NAME)
    if old:
        for o in list(old.objects):
            bpy.data.objects.remove(o, do_unlink=True)
        bpy.data.scenes.remove(old)
    for m in list(bpy.data.meshes):
        if m.name.startswith("AS_"):
            bpy.data.meshes.remove(m)
    sc = bpy.data.scenes.new(NAME)
    bpy.context.window.scene = sc
    return sc


def shape_fn(seed):
    """Mengembalikan f(unit_vector) -> radius. Bentuk lonjong + noise fraktal + kawah."""
    r = random.Random(seed)
    stretch = Vector((r.uniform(0.75, 1.15), r.uniform(0.6, 1.0), r.uniform(0.7, 1.05)))
    off = Vector((r.uniform(-50, 50), r.uniform(-50, 50), r.uniform(-50, 50)))
    craters = []
    for _ in range(r.randint(6, 12)):
        d = Vector((r.gauss(0, 1), r.gauss(0, 1), r.gauss(0, 1))).normalized()
        craters.append((d, r.uniform(0.12, 0.38), r.uniform(0.05, 0.12)))  # arah, radius sudut, kedalaman

    def f(v):
        p = Vector((v.x * stretch.x, v.y * stretch.y, v.z * stretch.z))
        base = 1.0 + 0.35 * noise.fractal(p * 1.2 + off, 1.0, 2.0, 5) + 0.07 * noise.fractal(p * 6.0 + off, 1.0, 2.0, 3)
        for d, ang, depth in craters:
            a = math.acos(max(-1.0, min(1.0, v.dot(d))))
            if a < ang * 1.25:
                t = a / ang
                if t < 1.0:
                    base -= depth * (1.0 - t * t)  # mangkuk
                else:
                    base += depth * 0.35 * (1.0 - (t - 1.0) / 0.25)  # tepi kawah
        return base * 0.9

    return f, stretch


def build(sc, name, seed, subdiv, fn, stretch):
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=subdiv, radius=1.0)
    for v in bm.verts:
        d = v.co.normalized()
        v.co = Vector((d.x * stretch.x, d.y * stretch.y, d.z * stretch.z)) * fn(d)
    me = bpy.data.meshes.new("AS_" + name)
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = True
    ob = bpy.data.objects.new(name, me)
    sc.collection.objects.link(ob)
    return ob


def run():
    sc = fresh_scene()
    stats = {}
    for i in range(VARIANTS):
        fn, stretch = shape_fn(100 + i)
        for lod, sd in enumerate(SUBDIV):
            ob = build(sc, f"ast{i}_LOD{lod}", i, sd, fn, stretch)
            stats[ob.name] = len(ob.data.polygons)
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    for o in sc.objects:
        o.select_set(True)
    kw = dict(filepath=OUT, export_format="GLB", use_selection=True, export_apply=True)
    props = bpy.ops.export_scene.gltf.get_rna_type().properties
    if "export_materials" in props:
        kw["export_materials"] = "NONE"
    if "use_active_scene" in props:
        kw["use_active_scene"] = True
    bpy.ops.export_scene.gltf(**kw)
    return stats, os.path.getsize(OUT)


print("RESULT", run())
