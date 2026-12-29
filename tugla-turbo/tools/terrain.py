"""Bölge haritaları: yükseklik, yüzey maskesi, yol güzergâhı ve bitki yerleşimi.
Çalıştır: python3 tools/terrain.py  → data/<bölge>_{h.png,m.png,json} ve data/<bölge>.npy"""
import json, base64, os
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, gaussian_filter1d, zoom, distance_transform_edt

OUT = os.path.join(os.path.dirname(__file__), '..', 'data')
os.makedirs(OUT, exist_ok=True)

N = 513                       # yükseklik ızgarası (ağ ile aynı)
M = 1024                      # maske / ışık dokusu
A, K, E = .55, 1636.0, 7000.0 # merkez doğrusal, dışa doğru seyrelen ızgara
Q = (E - K) / (1 - A) ** 2

def warp(t):
    a = np.abs(t); d = np.maximum(a - A, 0)
    return np.sign(t) * (K * a + Q * d * d)

def unwarp(x):
    ax = np.abs(x)
    d = (-K + np.sqrt(K * K + 4 * Q * np.maximum(ax - K * A, 0))) / (2 * Q)
    return np.sign(x) * np.where(ax <= K * A, ax / K, A + d)

def _hash(ix, iy, seed):
    h = (ix * 374761393 + iy * 668265263 + seed * 2147483647) & 0xffffffff
    h = ((h ^ (h >> 13)) * 1274126177) & 0xffffffff
    return ((h ^ (h >> 16)) & 0xffffff) / float(0xffffff)

def noise(x, y, seed=0):
    ix, iy = np.floor(x).astype(np.int64), np.floor(y).astype(np.int64)
    fx, fy = x - ix, y - iy
    u, v = fx * fx * fx * (fx * (fx * 6 - 15) + 10), fy * fy * fy * (fy * (fy * 6 - 15) + 10)
    a, b = _hash(ix, iy, seed), _hash(ix + 1, iy, seed)
    c, d = _hash(ix, iy + 1, seed), _hash(ix + 1, iy + 1, seed)
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v

def fbm(x, y, oct=5, seed=0, gain=.5):
    s, amp, tot = 0, 1, 0
    for i in range(oct):
        s = s + amp * noise(x, y, seed + i * 17); tot += amp
        x, y = x * 1.97 * .8 - y * 1.97 * .6, x * 1.97 * .6 + y * 1.97 * .8
        amp *= gain
    return s / tot

def ridged(x, y, oct=6, seed=0):
    s, amp, prev, tot = 0, 1, 1, 0
    for i in range(oct):
        n = 1 - np.abs(noise(x, y, seed + i * 31) * 2 - 1)
        n = n * n
        s = s + n * amp * prev; tot += amp
        prev = np.clip(n * 1.6, 0, 1)
        x, y = x * 2.03 * .8 - y * 2.03 * .6, x * 2.03 * .6 + y * 2.03 * .8
        amp *= .52
    return s / tot

def smooth(a, b, v):
    t = np.clip((v - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)

def flow(h):
    """D8 akış birikimi: yamaçlardaki sel yarıkları için"""
    n = h.shape[0]
    flat = h.ravel()
    best = np.arange(n * n)
    bd = np.zeros(n * n)
    idx = np.arange(n * n).reshape(n, n)
    for dy, dx in [(-1, -1), (-1, 0), (-1, 1), (0, -1), (0, 1), (1, -1), (1, 0), (1, 1)]:
        src = idx[max(0, -dy):n - max(0, dy), max(0, -dx):n - max(0, dx)].ravel()
        dst = src + dy * n + dx
        drop = (flat[src] - flat[dst]) / np.hypot(dx, dy)
        m = drop > bd[src]
        bd[src[m]] = drop[m]; best[src[m]] = dst[m]
    acc = np.ones(n * n)
    bl = best.tolist(); al = acc.tolist()
    for i in np.argsort(-flat).tolist():
        j = bl[i]
        if j != i:
            al[j] += al[i]
    return np.array(al).reshape(n, n)

# ---------------------------------------------------------------- bölgeler
# tepe: (x, z, yükseklik, yarıçap_x, yarıçap_z, dönüş°, sertlik)
REGIONS = {
  'kir': dict(seed=11, radius=270, wig=.17, roll=26, sea=None, snow=None,
      peaks=[(150, -2300, 520, 520, 380, 0, 1.0), (-520, -2450, 430, 420, 320, 20, 1.2), (760, -2500, 390, 330, 300, -15, 1.3),
             (-1500, -2600, 300, 700, 500, 0, .8), (2500, -600, 380, 900, 600, 70, .8), (-2900, 700, 330, 900, 700, -40, .7),
             (900, 2900, 260, 1200, 700, 10, .6), (-3800, -2500, 520, 1400, 900, 30, .8), (4200, -3200, 600, 1600, 1100, -30, .8)],
      trees=250, pine=.8, bushes=2600, rocks=1100, dry=.72, heather=.45, green=.25),
  'vadi': dict(seed=23, radius=250, wig=.2, roll=16, sea=None, snow=None,
      peaks=[(-950, -850, 620, 430, 380, 25, 1.5), (-60, -1000, 700, 380, 420, -10, 1.6), (850, -900, 560, 420, 340, 15, 1.4),
             (1900, -1100, 500, 700, 500, 30, 1.0), (-2100, -900, 560, 800, 500, -20, 1.0),
             (-800, 980, 500, 900, 430, -8, 1.0), (600, 1050, 560, 900, 450, 10, 1.1), (2200, 900, 430, 900, 500, -25, .9),
             (-2600, 800, 450, 900, 600, 20, .8), (4200, 100, 480, 1500, 800, 90, .7), (-4600, -100, 520, 1600, 900, 85, .7)],
      trees=900, pine=.45, bushes=3200, rocks=1500, dry=.18, heather=.22, green=.85),
  'orman': dict(seed=37, radius=240, wig=.23, roll=30, sea=None, snow=None,
      peaks=[(-820, -1500, 540, 520, 430, 15, 1.3), (850, -1750, 500, 620, 420, -20, 1.0), (60, -2900, 420, 900, 600, 0, .8),
             (2200, -200, 340, 800, 600, 50, .8), (-2300, 300, 360, 900, 600, -60, .8), (300, 2300, 300, 1100, 700, 0, .6),
             (-3600, -2400, 500, 1400, 900, 30, .7), (3600, -2600, 460, 1300, 900, -20, .7)],
      trees=160, pine=.3, bushes=3400, rocks=1300, dry=.9, heather=.35, green=.12),
  'kiyi': dict(seed=51, radius=255, wig=.19, roll=22, sea=4.0, snow=None, aim=(-900, 420),
      peaks=[(1180, -350, 330, 260, 1300, -12, 1.7), (1000, -1500, 300, 220, 220, 0, 1.7), (1650, 600, 290, 500, 900, 25, 1.2),
             (1500, -2500, 420, 500, 700, -30, 1.1), (-2600, -2200, 240, 900, 500, 30, .8), (-3600, 900, 190, 800, 1200, 0, .7),
             (3600, -900, 450, 1400, 1600, 0, .7), (900, 3100, 330, 1500, 800, 10, .7)],
      trees=60, pine=.6, bushes=2400, rocks=1900, dry=.6, heather=.85, green=.3),
  'gecit': dict(seed=67, radius=280, wig=.13, roll=14, sea=None, snow=620,
      peaks=[(380, -2100, 640, 330, 380, -10, 1.6), (900, -2250, 700, 360, 360, 25, 1.6), (1420, -2150, 560, 400, 330, 0, 1.4),
             (-1250, -1900, 420, 560, 420, 15, 1.0), (-2300, -1300, 480, 650, 500, -35, .9), (2400, 300, 360, 900, 700, 65, .8),
             (-2500, 1500, 300, 900, 600, 40, .7), (500, 2900, 320, 1400, 700, -5, .6), (-200, -4300, 620, 1800, 900, 0, .8)],
      trees=40, pine=.7, bushes=2600, rocks=1500, dry=.82, heather=.5, green=.18),
}

def terrain(X, Z, R):
    s = R['seed']
    wx = X + (fbm(X / 420, Z / 420, 4, s + 1) - .5) * 260
    wz = Z + (fbm(X / 420, Z / 420, 4, s + 2) - .5) * 260
    h = 24 + (fbm(wx / 520, wz / 520, 4, s + 3) - .5) * R['roll'] * 2.6 + (fbm(wx / 110, wz / 110, 4, s + 4) - .5) * R['roll'] * .45
    mass = np.zeros_like(X)
    ring = np.random.default_rng(s + 5)                  # her yönde ufuk: dağ halkası
    extra = []
    for k in range(9):
        ang = k / 9 * 6.283 + ring.random() * .5
        d = 1500 + ring.random() * 900
        px, pz = np.cos(ang) * d, np.sin(ang) * d
        if R['sea'] is not None and px < -900: continue
        extra.append((px, pz, (230 + ring.random() * 260) * R.get('ringh', 1), 320 + ring.random() * 300, 260 + ring.random() * 220, ring.random() * 180, .9 + ring.random() * .6))
    for i, (px, pz, ph, rx, rz, rot, sharp) in enumerate(R['peaks'] + extra):
        c, sn = np.cos(np.radians(rot)), np.sin(np.radians(rot))
        dx, dz = wx - px, wz - pz
        lx, lz = (dx * c + dz * sn) / rx, (-dx * sn + dz * c) / rz
        r = np.sqrt(lx * lx + lz * lz)
        r = r * (.72 + .56 * fbm(wx / 300 + i * 3.1, wz / 300, 4, s + 9))
        body = np.clip(1 - r / 1.55, 0, 1)
        shape = smooth(0, 1, body) ** (1.55 - .35 * sharp) * (.62 + .38 * body)
        if sharp > 1.1:                                # sarp yüzler
            shape = shape + .17 * (sharp - 1) * smooth(.34, .52, body) * (1 - smooth(.8, 1, body))
        crag = ridged(wx / (170 + 30 * (i % 3)), wz / (170 + 30 * (i % 3)), 6, s + 20 + i)
        hh = ph * shape * (.78 + .36 * crag * sharp)
        mass = np.maximum(mass, shape)
        h = h + hh
    return h, mass

def make_track(R, hf):
    rng = np.random.default_rng(R['seed'])
    k1, k2 = 2 + rng.integers(2), 4 + rng.integers(2)
    p = rng.random(4) * 6.283
    a = np.linspace(0, 2 * np.pi, 28, endpoint=False)
    r = R['radius'] * (1 + R['wig'] * (np.sin(a * k1 + p[0]) * .65 + np.sin(a * k2 + p[1]) * .35))
    P = np.stack([np.cos(a) * r * 1.45, np.sin(a) * r], 1)
    pts = []
    for i in range(len(P)):                            # Catmull-Rom
        p0, p1, p2, p3 = P[i - 1], P[i], P[(i + 1) % len(P)], P[(i + 2) % len(P)]
        for t in np.linspace(0, 1, 24, endpoint=False):
            pts.append(.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3))
    pts = np.array(pts)
    seg = np.linalg.norm(np.roll(pts, -1, 0) - pts, axis=1)
    cum = np.concatenate([[0], np.cumsum(seg)])
    L = cum[-1]; n = int(round(L / 3)); ds = L / n
    s = np.arange(n) * ds
    closed = np.vstack([pts, pts[:1]])
    x, z = np.interp(s, cum, closed[:, 0]), np.interp(s, cum, closed[:, 1])
    ground = hf(x, z)
    y = gaussian_filter1d(ground, 18, mode='wrap')
    y += np.sin(s / L * 2 * np.pi * 5 + p[2]) * 3.2 + np.sin(s / L * 2 * np.pi * 3 + p[3]) * 4.5   # inişler çıkışlar
    for _ in range(400):                               # en fazla %11 eğim
        slope = (np.roll(y, -1) - y) / ds
        if np.abs(slope).max() < .11: break
        y = gaussian_filter1d(y, 2, mode='wrap')
    if R['sea'] is not None:
        y = y - y.min() + R['sea'] + 9
    return np.stack([x, y, z], 1), ds

def build(name, R):
    t = np.linspace(-1, 1, N)
    xs = warp(t)
    X, Z = np.meshgrid(xs, xs)                          # satır = z, sütun = x
    H, mass = terrain(X, Z, R)

    if R['sea'] is not None:                            # kıyı: batıya doğru denize iner
        low = smooth(-40, -330, X) * .9                 # batı yakası alçak: yoldan deniz görünsün
        H = H * (1 - low) + (R['sea'] + 4 + (fbm(X / 90, Z / 90, 4, R['seed'] + 43) - .5) * 9) * low
        coast = -430 + (fbm(Z / 300, X / 900, 5, R['seed'] + 40) - .5) * 260
        sea = 1 - smooth(coast - 60, coast + 90, X)
        H = H * (1 - sea) + (-14) * sea
        isl = smooth(.62, .8, fbm(X / 500, Z / 500, 5, R['seed'] + 41)) * smooth(-1100, -1900, X)
        H = H + isl * 130
        for lx, lz, lr in [(-330, 120, 90), (420, 480, 130), (200, -620, 110)]:   # göller
            d = np.hypot(X - lx, (Z - lz) * 1.5) + (fbm(X / 60, Z / 60, 4, 5) - .5) * 70
            H = np.where(d < lr * 1.5, H * smooth(lr * .7, lr * 1.5, d) + (R['sea'] - 3) * (1 - smooth(lr * .7, lr * 1.5, d)), H)

    # erozyon yarıkları: yalnız yamaçlarda
    acc = flow(gaussian_filter(H, 1.0))
    gully = gaussian_filter(np.clip(np.log(acc) - 2.2, 0, 5), .8)
    H = H - gully * smooth(.04, .5, mass) * 5.5

    def sample(G, x, z):
        u = (unwarp(x) + 1) / 2 * (G.shape[1] - 1); v = (unwarp(z) + 1) / 2 * (G.shape[0] - 1)
        i = np.clip(u.astype(int), 0, G.shape[1] - 2); j = np.clip(v.astype(int), 0, G.shape[0] - 2)
        fu, fv = u - i, v - j
        return (G[j, i] * (1 - fu) * (1 - fv) + G[j, i + 1] * fu * (1 - fv) + G[j + 1, i] * (1 - fu) * fv + G[j + 1, i + 1] * fu * fv)

    track, ds = make_track(R, lambda x, z: sample(H, x, z))
    # start: ana zirveye bakan düzlük
    hx, hz = R.get('aim', R['peaks'][0][:2])
    nxt = np.roll(track, -12, 0)
    tx0, tz0 = nxt[:, 0] - track[:, 0], nxt[:, 2] - track[:, 2]
    vx, vz = hx - track[:, 0], hz - track[:, 2]
    aim = (tx0 * vx + tz0 * vz) / np.hypot(tx0, tz0) / np.hypot(vx, vz)
    turn = np.abs(np.roll(tx0, -20) * tz0 - np.roll(tz0, -20) * tx0) / (np.hypot(tx0, tz0) ** 2 + 1e-6)
    track = np.roll(track, -int(np.argmax(aim - turn * .4)), 0)

    # yol koridorunu araziye işle
    near = (np.abs(X) < 800) & (np.abs(Z) < 800)
    dist = np.full(X.shape, 1e4); ry = H.copy()
    tx, tz = track[:, 0], track[:, 2]
    px, pz = X[near], Z[near]
    bd = np.full(px.shape, 1e18); by = np.zeros(px.shape)
    for c in range(0, len(tx), 64):
        d2 = (px[:, None] - tx[c:c + 64]) ** 2 + (pz[:, None] - tz[c:c + 64]) ** 2
        j = d2.argmin(1); m = d2[np.arange(len(px)), j]
        upd = m < bd; bd[upd] = m[upd]; by[upd] = track[c + j[upd], 1]
    dist[near] = np.sqrt(bd); ry[near] = by
    flat = 1 - smooth(14, 70, dist)
    hum = (fbm(X / 23, Z / 23, 3, R['seed'] + 50) - .5) * 4.5 * smooth(15, 34, dist) * (1 - smooth(200, 420, dist))  # tümsekler
    H = H * (1 - flat) + (ry - .45) * flat + hum

    # yüzey maskesi (M x M, ızgara uzayında)
    Hm = zoom(H, M / N, order=1)
    tm = np.linspace(-1, 1, M); xm = warp(tm); XM, ZM = np.meshgrid(xm, xm)
    gz = np.gradient(Hm, xm, axis=0); gx = np.gradient(Hm, xm, axis=1)
    slope = np.hypot(gx, gz)
    s = R['seed']
    n1 = fbm(XM / 140, ZM / 140, 5, s + 60); n2 = fbm(XM / 38, ZM / 38, 4, s + 61); n3 = fbm(XM / 260, ZM / 260, 5, s + 62)
    rock = smooth(.66, 1.05, slope + (n2 - .5) * .75 + (n1 - .5) * .35)
    rock = np.maximum(rock, smooth(380, 620, Hm + (n1 - .5) * 260) * smooth(.3, .6, slope))
    dry = smooth(.62 - R['dry'] * .34, .74 - R['dry'] * .2, n1 + (n2 - .5) * .3) * R['dry'] + smooth(150, 420, Hm) * .25
    heath = smooth(.66 - R['heather'] * .25, .76 - R['heather'] * .1, n3 + (n2 - .5) * .35) * R['heather']
    if R['sea'] is not None:
        rock = np.maximum(rock, 1 - smooth(R['sea'] + 1.0, R['sea'] + 4.5, Hm + (n2 - .5) * 4))
    mask = np.stack([np.clip(dry, 0, 1), np.clip(rock, 0, 1), np.clip(heath, 0, 1)], 2)
    Image.fromarray((mask * 255).astype(np.uint8)).save(f'{OUT}/{name}_m.png', optimize=True)

    # yükseklik: 16 bit, R=üst G=alt bayt
    lo, hi = float(H.min()), float(H.max())
    q = np.round((H - lo) / (hi - lo) * 65535).astype(np.uint32)
    Image.fromarray(np.stack([q >> 8, q & 255, np.zeros_like(q)], 2).astype(np.uint8)).save(f'{OUT}/{name}_h.png', optimize=True)
    np.save(f'{OUT}/{name}.npy', H.astype(np.float32))

    # bitkiler ve kayalar
    rng = np.random.default_rng(R['seed'] + 1)
    slopeN = np.hypot(np.gradient(H, xs, axis=1), np.gradient(H, xs, axis=0))
    def road_dist(x, z):
        out = np.full(len(x), 1e9)
        for c in range(0, len(tx), 64):
            out = np.minimum(out, ((x[:, None] - tx[c:c + 64]) ** 2 + (z[:, None] - tz[c:c + 64]) ** 2).min(1))
        return np.sqrt(out)
    def scatter(count, rmin, rmax, clump=None, max_slope=.7, max_h=330, power=1.6):
        out = []
        while sum(len(o) for o in out) < count:
            i = rng.integers(0, len(tx), 4000)
            ang = rng.random(4000) * 6.283
            d = rmin + rng.random(4000) ** power * (rmax - rmin)
            x, z = tx[i] + np.cos(ang) * d, tz[i] + np.sin(ang) * d
            y = sample(H, x, z)
            ok = (road_dist(x, z) > rmin) & (sample(slopeN, x, z) < max_slope) & (y < max_h)
            if R['sea'] is not None: ok &= y > R['sea'] + 1.2
            if clump: ok &= fbm(x / clump[0], z / clump[0], 4, s + 70 + int(clump[0])) > clump[1]
            out.append(np.stack([x, y, z, rng.random(4000)], 1)[ok])
            if len(out) > 80: break
        return np.concatenate(out)[:count]
    veg = {
        'trees': scatter(R['trees'], 17, 420, clump=(110, .56)),
        'far': scatter(R['trees'] * 3, 260, 1100, clump=(230, .57), max_h=260, power=1.0),
        'bushes': scatter(R['bushes'], 9.5, 170, clump=(45, .5)),
        'rocks': scatter(R['rocks'], 10.5, 420, clump=(70, .47), max_slope=1.4, max_h=500, power=1.4),
    }
    enc = {k: base64.b64encode(v.astype(np.float32).tobytes()).decode() for k, v in veg.items()}
    json.dump(dict(lo=lo, hi=hi, n=N, a=A, k=K, q=Q, sea=R['sea'], ds=ds, pine=R['pine'],
                   track=np.round(track, 2).ravel().tolist(), veg=enc),
              open(f'{OUT}/{name}.json', 'w'), separators=(',', ':'))
    sl = np.abs(np.diff(track[:, 1])) / ds
    print(name, 'h', round(lo), round(hi), 'track', round(len(track) * ds), 'm  maxslope', round(float(sl.max()), 3),
          {k: len(v) for k, v in veg.items()})

if __name__ == '__main__':
    import sys
    for name, R in REGIONS.items():
        if len(sys.argv) == 1 or name in sys.argv[1:]:
            build(name, R)
