"""Mesh benda Tata Surya: bola satuan dengan 3 tingkat LOD dan cakram cincin Saturnus.
Jalankan di Blender: exec(open('D:/Coding/Web/cosmic-zoom/tools/blender/solar_bodies.py').read())
Keluaran: blender/export/solar-bodies.glb (tanpa material; tekstur dipasang di runtime dari public/textures).

Konvensi: radius 1 unit; skala fisik/ilustrasi diatur di R3F. Sumbu kutub = +Z Blender -> +Y three (ekspor +Y up).
"""
import bpy, bmesh, math, os

ROOT = "D:/Coding/Web/cosmic-zoom/"
OUT = ROOT + "blender/export/solar-bodies.glb"
NAME = "SolarBodies"

# (nama, segmen, ring) => segitiga ~ segmen * (ring - 1) * 2
LODS = [("sphere_LOD0", 512, 256), ("sphere_LOD1", 256, 128), ("sphere_LOD2", 96, 48)]
RING_INNER, RING_OUTER = 1.24, 2.27  # rasio terhadap radius Saturnus (cincin A/B/C)


def fresh_scene():
    old = bpy.data.scenes.get(NAME)
    if old:
        for o in list(old.objects):
            bpy.data.objects.remove(o, do_unlink=True)
        bpy.data.scenes.remove(old)
    for m in list(bpy.data.meshes):
        if m.name.startswith("SB_"):
            bpy.data.meshes.remove(m)
    sc = bpy.data.scenes.new(NAME)
    bpy.context.window.scene = sc
    return sc


def make_obj(sc, name, bm):
    me = bpy.data.meshes.new("SB_" + name)
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = True
    ob = bpy.data.objects.new(name, me)
    sc.collection.objects.link(ob)
    return ob


def uv_sphere(seg, rings):
    """Bola radius 1 dengan UV equirectangular (u = bujur, v = lintang). Face yang melintasi jahitan
    (u tetap di [0,1]; titik jahitan diduplikasi per sisi); titik kutub memakai rata-rata u tetangganya."""
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=rings, radius=1.0, calc_uvs=False)
    uv = bm.loops.layers.uv.verify()
    for f in bm.faces:
        us, loops = [], list(f.loops)
        for l in loops:
            p = l.vert.co
            if abs(p.z) > 0.99999:
                us.append(None)
            else:
                us.append(math.atan2(p.y, p.x) / (2 * math.pi) + 0.5)
        known = [u for u in us if u is not None]
        if known and max(known) - min(known) > 0.5:
            # face melintasi jahitan: titik di jahitan (u ~ 0 atau 1) mengikuti sisi tempat titik lain berada, sehingga u tetap di [0,1]
            others = [u for u in known if 1e-6 < u < 1 - 1e-6]
            right = bool(others) and sum(others) / len(others) < 0.5
            us = [None if u is None else (u if 1e-6 < u < 1 - 1e-6 else (0.0 if right else 1.0)) for u in us]
        mean = sum(u for u in us if u is not None) / max(1, len([u for u in us if u is not None]))
        for l, u in zip(loops, us):
            p = l.vert.co
            l[uv].uv = (mean if u is None else u, math.asin(max(-1.0, min(1.0, p.z))) / math.pi + 0.5)
    return bm


def ring_disc(seg=256):
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new("UVMap")
    inner, outer = [], []
    for i in range(seg):
        a = 2 * math.pi * i / seg
        c, s = math.cos(a), math.sin(a)
        inner.append(bm.verts.new((c * RING_INNER, s * RING_INNER, 0)))
        outer.append(bm.verts.new((c * RING_OUTER, s * RING_OUTER, 0)))
    for i in range(seg):
        j = (i + 1) % seg
        f = bm.faces.new([inner[i], outer[i], outer[j], inner[j]])  # satu sisi; material DoubleSide di runtime
        for loop in f.loops:
            loop[uv].uv = (0.0 if loop.vert in inner else 1.0, 0.5)
    return bm


def run():
    sc = fresh_scene()
    stats = {}
    for name, seg, rings in LODS:
        ob = make_obj(sc, name, uv_sphere(seg, rings))
        stats[name] = len(ob.data.polygons) * 2 if False else sum(len(p.vertices) - 2 for p in ob.data.polygons)
    ring = make_obj(sc, "saturn_ring", ring_disc())
    stats["saturn_ring"] = sum(len(p.vertices) - 2 for p in ring.data.polygons)

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    for o in sc.objects:
        o.select_set(True)
    kw = dict(filepath=OUT, export_format="GLB", use_selection=True, export_apply=True)
    props = bpy.ops.export_scene.gltf.get_rna_type().properties
    if "export_materials" in props:
        kw["export_materials"] = "NONE"
    if "use_active_scene" in props:
        kw["use_active_scene"] = True  # jangan ikut mengekspor scene proyek lain di file yang sama
    if "export_yup" in props:
        kw["export_yup"] = True
    bpy.ops.export_scene.gltf(**kw)
    return stats, os.path.getsize(OUT)


print("RESULT", run())
