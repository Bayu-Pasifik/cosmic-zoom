"""Titik galaksi Bima Sakti (bar + bulge + cakram spiral log + halo) -> public/data/milkyway.bin.
Jalankan di Blender: exec(open('D:/Coding/Web/cosmic-zoom/tools/blender/milkyway.py').read())

Satuan: 1 unit ~ 8,3 tahun cahaya; radius cakram 6000 unit (~50 rb ly); Matahari di x ~ 3300 (lengan Orion).
Format biner (little-endian) 'CZP1':
  uint32 N | float32 scale | N * int16[3] posisi (dibagi 32767 * scale) | N * uint8[4] (r, g, b, ukuran)
"""
import bpy, bmesh, math, random, struct, os
from mathutils import Vector, noise

ROOT = "D:/Coding/Web/cosmic-zoom/"
OUT = ROOT + "public/data/milkyway.bin"
R = 6000.0
SUN_X = 3300.0
N_BULGE, N_ARMS, N_DISK, N_HALO = 22000, 62000, 30000, 6000
ARMS, PITCH = 4, math.radians(13.0)


def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))


def gen():
    rnd = random.Random(2026)
    pts = []  # (x, y, z, r, g, b, size) ; y adalah sumbu vertikal (three), cakram di bidang xz

    # bulge / bar: elipsoid Gaussian memanjang, dirotasi 25 derajat
    ca, sa = math.cos(math.radians(25)), math.sin(math.radians(25))
    for _ in range(N_BULGE):
        x, y, z = rnd.gauss(0, 650), rnd.gauss(0, 260), rnd.gauss(0, 300)
        x, z = x * ca - z * sa, x * sa + z * ca
        d = clamp(math.sqrt(x * x + z * z) / 1400.0)
        c = (1.0, 0.80 - 0.10 * d, 0.50 - 0.12 * d)
        pts.append((x, y, z, *c, 0.35 + 0.65 * rnd.random() ** 3))

    # lengan spiral logaritmik: r = r0 * exp(theta * tan(pitch))
    k = math.tan(PITCH)
    for _ in range(N_ARMS):
        arm = rnd.randrange(ARMS)
        r = 700.0 + (-math.log(1.0 - rnd.random() * 0.97)) * 1900.0
        if r > R:
            r = rnd.uniform(1500, R)
        theta = math.log(r / 700.0) / k + arm * (2 * math.pi / ARMS)
        width = 0.07 * r + 60
        off = rnd.gauss(0, width)
        n = noise.noise(Vector((r * 0.002, theta * 0.7, 3.1)))
        a = theta + (off / max(r, 1.0)) + 0.06 * n
        x, z = math.cos(a) * r, math.sin(a) * r
        y = rnd.gauss(0, 40 + 0.006 * r)
        young = clamp(1.0 - r / 5200.0 + 0.35 * noise.noise(Vector((x * 0.002, z * 0.002, 9.0))))
        if rnd.random() < 0.05:  # daerah H II merah muda
            c = (1.0, 0.45, 0.62)
        else:
            c = (0.62 + 0.3 * (1 - young), 0.74 + 0.15 * (1 - young), 1.0 - 0.25 * (1 - young))
        pts.append((x, y, z, *c, 0.3 + 0.7 * rnd.random() ** 4))

    # cakram halus antar lengan, lebih kuning
    for _ in range(N_DISK):
        r = 500.0 + (-math.log(1.0 - rnd.random() * 0.97)) * 2300.0
        r = min(r, R)
        a = rnd.uniform(0, 2 * math.pi)
        pts.append((math.cos(a) * r, rnd.gauss(0, 55), math.sin(a) * r, 1.0, 0.86, 0.66, 0.25 + 0.5 * rnd.random() ** 3))

    # halo tua dan jarang
    for _ in range(N_HALO):
        d = Vector((rnd.gauss(0, 1), rnd.gauss(0, 1), rnd.gauss(0, 1))).normalized()
        rr = 300 + rnd.random() ** 1.4 * 5500
        pts.append((d.x * rr, d.y * rr * 0.8, d.z * rr, 1.0, 0.65, 0.45, 0.25 + 0.4 * rnd.random() ** 3))
    return pts


def write(pts):
    scale = max(max(abs(p[0]), abs(p[1]), abs(p[2])) for p in pts) * 1.001
    buf = bytearray(struct.pack("<If", len(pts), scale))
    for p in pts:
        buf += struct.pack("<3h", *[int(round(clamp(v / scale, -1, 1) * 32767)) for v in p[:3]])
    for p in pts:
        buf += struct.pack("<4B", *[int(clamp(v) * 255) for v in p[3:7]])
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "wb") as f:
        f.write(buf)
    return scale, len(buf)


def preview(pts):
    name = "MilkyWayPreview"
    old = bpy.data.scenes.get(name)
    if old:
        for o in list(old.objects):
            bpy.data.objects.remove(o, do_unlink=True)
        bpy.data.scenes.remove(old)
    sc = bpy.data.scenes.new(name)
    bpy.context.window.scene = sc
    me = bpy.data.meshes.new("MWP_mesh")
    me.from_pydata([(p[0], -p[2], p[1]) for p in pts[::4]], [], [])  # three (x,y,z) -> blender (x,-z,y)
    ob = bpy.data.objects.new("MilkyWayPoints", me)
    sc.collection.objects.link(ob)
    return sc


pts = gen()
scale, size = write(pts)
preview(pts)
print("RESULT", len(pts), "titik, scale", round(scale, 1), "bytes", size)
