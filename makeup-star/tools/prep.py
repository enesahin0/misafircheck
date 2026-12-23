"""Turn an aligned set of portraits into game data.

  prep.py <in dir> <name> <seed> <out dir> <face.task> <depth.onnx>

Reads  <name>_<seed>.png (portrait), <name>_{eye,lip}.png (close-ups), <name>_{shut,lopen,lshut}.png (lids shut,
       then both states wearing mascara) and <name>_rect.json (where the close-ups sit)
Writes <out>/<name>/{open,shut,lopen,lshut}.jpg, geo.png, mask.png, zone.png, meta.json
"""
import sys, os, json
import numpy as np, cv2
import scipy.ndimage as nd
import mediapipe as mp, onnxruntime as ort

src, name, seed, out, task, depth_model = sys.argv[1:7]
out = os.path.join(out, name); os.makedirs(out, exist_ok=True)
# the portrait at double size, with separately photographed close-ups laid in for the eyes and lips
base = cv2.imread(f'{src}/{name}_{seed}.png'); base = cv2.resize(base, None, fx=2, fy=2, interpolation=cv2.INTER_LANCZOS4); R = json.load(open(f'{src}/{name}_rect.json'))
rng = np.random.default_rng(1); fine = cv2.GaussianBlur(rng.normal(0, 1, base.shape[:2]).astype(np.float32), (0, 0), .8); base = np.clip(base + fine[..., None] * 5.0, 0, 255).astype(np.uint8)      # the close-ups carry finer grain
def lay(full, crop, r, f=(.05, .09)):
    x, y, w, h = [v * 2 for v in r]; c = cv2.imread(crop).astype(np.float32); t = full[y:y + h, x:x + w].astype(np.float32); u, v = np.meshgrid((np.arange(w) + .5) / w, (np.arange(h) + .5) / h); st = lambda a, e: (lambda q: q * q * (3 - 2 * q))(np.clip(a / e, 0, 1))
    k = (st(np.minimum(u, 1 - u), f[0]) * st(np.minimum(v, 1 - v), f[1]))[..., None]; lo = lambda a: cv2.GaussianBlur(a, (0, 0), w / 9.); c = c + (lo(t) - lo(c)) * (1 if 'lip' in crop else 0)
    full = full.copy(); full[y:y + h, x:x + w] = np.clip(t * (1 - k) + c * k, 0, 255).astype(np.uint8); return full
face = lay(base, f'{src}/{name}_lip.png', R['lip']); im = {'open': lay(face, f'{src}/{name}_eye.png', R['eye'])}
for k in ('shut', 'lopen', 'lshut'): im[k] = lay(face, f'{src}/{name}_{k}.png', R['eye'])
band = [v * 2 for v in R['eye']]
H, W = im['open'].shape[:2]
g = lambda a, s: nd.gaussian_filter(a.astype(np.float32), s)

# ---- landmarks ------------------------------------------------------------------------------------
O = mp.tasks.vision.FaceLandmarkerOptions(base_options=mp.tasks.BaseOptions(model_asset_path=task), num_faces=1)
det = mp.tasks.vision.FaceLandmarker.create_from_options(O)
def marks(a):
    r = det.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(a, cv2.COLOR_BGR2RGB)))
    return np.array([[p.x * W, p.y * H] for p in r.face_landmarks[0]], np.float32)
A, B = marks(im['open']), marks(im['shut'])
LO = [61, 146, 91, 181, 84, 17, 314, 405, 321, 375, 291, 409, 270, 269, 267, 0, 37, 39, 40, 185]
LI = [78, 95, 88, 178, 87, 14, 317, 402, 318, 324, 308, 415, 310, 311, 312, 13, 82, 81, 80, 191]
EU = [[133, 173, 157, 158, 159, 160, 161, 246, 33], [362, 398, 384, 385, 386, 387, 388, 466, 263]]      # inner → outer
EL = [[133, 155, 154, 153, 145, 144, 163, 7, 33], [362, 382, 381, 380, 374, 373, 390, 249, 263]]
BU = [[107, 66, 105, 63, 70], [336, 296, 334, 293, 300]]; BL = [[55, 65, 52, 53, 46], [285, 295, 282, 283, 276]]
OV = [10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109]
def smooth(p, n=240):                                    # closed Catmull-Rom through the points
    p = np.asarray(p, np.float32); k = len(p); r = []
    for i in range(k):
        a, b, c, d = p[i - 1], p[i], p[(i + 1) % k], p[(i + 2) % k]
        for t in np.linspace(0, 1, n // k, endpoint=False): r.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return np.array(r)
def fill(p): m = np.zeros((H, W), np.uint8); cv2.fillPoly(m, [np.round(p * 16).astype(np.int32)], 255, cv2.LINE_AA, 4); return m / 255.

lab = cv2.cvtColor(im['open'], cv2.COLOR_BGR2LAB).astype(np.float32)
# the detector follows the pink of the lip; some upper lips carry a darker rim above it
LIFT = dict(amara=24).get(name, 0)
for i, k in zip([185, 40, 39, 37, 0, 267, 269, 270, 409], [.45, .85, 1, 1, 1, 1, 1, .85, .45]): A[i][1] -= LIFT * k
# ---- lips: landmark shape, then pulled to the real vermilion edge by colour --------------------------
lip0 = fill(smooth(A[LO])); inner = fill(smooth(A[LI]))
core = nd.binary_erosion(lip0 > .5, iterations=max(2, W // 180)); near = nd.binary_dilation(lip0 > .5, iterations=W // 60)
ring = nd.binary_dilation(lip0 > .5, iterations=W // 34) & ~near
ab = np.stack([g(lab[..., i], 1.2) for i in range(3)], -1); mu1, mu0 = ab[core].mean(0), ab[ring].mean(0); d = mu1 - mu0; d[0] *= .35
score = ((ab - (mu1 + mu0) / 2) @ d) / (d @ d + 1e-6)                                                    # -.5 skin .. +.5 lip
dist = nd.distance_transform_edt(lip0 > .5) - nd.distance_transform_edt(lip0 <= .5); dist /= W / 120.
sc = np.clip(g(score, W / 260.), -.6, .6); hard = g(((dist * .9 + sc * .7 + .7) > 0).astype(np.float32) * near, W / 230.) > .5       # landmark outline, nudged to the colour edge, then faired
lb, n = nd.label(hard); hard = nd.binary_fill_holes(lb == 1 + int(np.argmax(nd.sum(hard, lb, range(1, n + 1))))); gap = nd.binary_erosion(inner > .5, iterations=2) & (g(lab[..., 0], 1) < np.percentile(lab[..., 0][core], 6) * .8)
lip = g(hard.astype(np.float32), W / 700.) * (1 - .75 * g(gap.astype(np.float32), 1.2))

# ---- eyes ------------------------------------------------------------------------------------------
eyes, rows = [], []
S = np.linspace(0, 1, 64)
def along(P, ids, x):
    p = P[ids]; o = np.argsort(p[:, 0]); from scipy.interpolate import PchipInterpolator as C; q = p[o]; keep = np.r_[True, np.diff(q[:, 0]) > .3]
    return C(q[keep, 0], q[keep, 1], extrapolate=True)(x)
L = g(cv2.cvtColor(im['shut'], cv2.COLOR_BGR2GRAY), 1.0)
for e in range(2):
    xi, xo = A[EU[e][0]][0], A[EU[e][-1]][0]; x = xi + (xo - xi) * S
    up, lo = along(A, EU[e], x), along(A, EL[e], x); u2, l2 = along(B, EU[e], x), along(B, EL[e], x); sh = (u2 + l2) / 2
    # snap the closed line to the darkest row of the lash line, smoothed
    eh = float(np.max(lo - up)); y = []
    for i in range(64):
        c = np.arange(int(sh[i] - eh * .35), int(sh[i] + eh * .45)); v = L[c, int(np.clip(x[i], 0, W - 1))] + 26 * ((c - sh[i]) / (eh * .5)) ** 2; y.append(c[np.argmin(v)])
    sh = nd.gaussian_filter1d(nd.median_filter(np.array(y, float), 9, mode='nearest'), 4, mode='nearest')
    br = np.interp(S, np.linspace(0, 1, 5), A[BL[e]][:, 1]) - H * .002
    eyes.append([float(xi / W), float(xo / W), 0, 0]); rows.append(np.stack([up / H, lo / H, sh / H, br / H], -1))
iris = [[*(A[c] / [W, H]).tolist(), float(np.linalg.norm(A[c] - A[c + 1]) / H)] for c in (468, 473)]

# ---- regions --------------------------------------------------------------------------------------
brow = np.zeros((H, W)); shadow = np.zeros((H, W)); eyeball = np.zeros((H, W)); X = np.arange(W)
for e in range(2):
    brow = np.maximum(brow, fill(smooth(np.r_[A[BU[e]], A[BL[e]][::-1]], 200))); eyeball = np.maximum(eyeball, fill(np.r_[A[EU[e]], A[EL[e]][::-1]]))
    xi, xo = eyes[e][0] * W, eyes[e][1] * W; s = (X - xi) / (xo - xi); row = rows[e]
    f = lambda k: np.interp(np.clip(s, 0, 1), S, row[:, k]) * H
    h = (f(2)[None] - np.arange(H)[:, None]) / np.maximum(f(2) - f(3), 1)[None]
    w = np.clip((s + .10) / .16, 0, 1) * np.clip((1.36 - s) / .46, 0, 1)
    shadow = np.maximum(shadow, w[None] * np.clip((h + .16) / .08, 0, 1) * np.clip((1.02 - h) / .30, 0, 1))
    # under the lower lashes, a little
    lo = f(1); k = (np.arange(H)[:, None] - lo[None]) / (H * .012); shadow = np.maximum(shadow, .32 * w[None] * np.clip(k + .2, 0, 1) * np.clip(1.6 - k, 0, 1) * (np.clip((s - .35) / .4, 0, 1))[None])
brow = np.clip(g(brow, W / 160.) * 1.3, 0, 1)
bgr = im['open'].astype(np.float32); edge = np.r_[bgr[: H // 14].reshape(-1, 3), bgr[: H // 3, : W // 16].reshape(-1, 3), bgr[: H // 3, -W // 16:].reshape(-1, 3)]
# backdrop: flood from the borders over smooth, backdrop-coloured pixels
med = np.median(edge, 0); dif = np.linalg.norm(cv2.cvtColor(np.clip(bgr, 0, 255).astype(np.uint8), cv2.COLOR_BGR2LAB).astype(np.float32)[..., 1:] - cv2.cvtColor(np.uint8([[med]]), cv2.COLOR_BGR2LAB).astype(np.float32)[..., 1:], axis=-1); det_ = np.abs(bgr.mean(-1) - g(bgr.mean(-1), 3))
Lm = bgr.mean(-1); low = (g(dif, 2) < 9) & (g(det_, 2) < 2.2) & (np.abs(g(Lm, 2) - med.mean()) < 60); lb, _ = nd.label(low); ids = set(np.unique(np.r_[lb[0], lb[: H // 2, 0], lb[: H // 2, -1]])) - {0}; bg = np.isin(lb, list(ids)); bg = nd.binary_opening(bg, iterations=2)
lb, n = nd.label(~bg); bg = lb != 1 + int(np.argmax(nd.sum(~bg, lb, range(1, n + 1))))
# strands and soft edges: how much of the (locally extrapolated) backdrop colour is left in each pixel near the outline
full = cv2.cvtColor(im['open'], cv2.COLOR_BGR2LAB).astype(np.float32); sure = nd.binary_erosion(bg, iterations=W // 170).astype(np.float32); nb = g(sure, W / 45.) + 1e-4; loc = np.dstack([g(full[..., i] * sure, W / 45.) / nb for i in range(3)])
sm = np.dstack([g(full[..., i], 1.) for i in range(3)]); dE = np.sqrt(((sm - loc) * [1, 3.2, 3.2]) ** 2 @ np.ones(3)); reach = nd.distance_transform_edt(sure < .5); like = np.clip(1.25 - dE / 26., 0, 1) * np.clip(2.2 - reach / (W / 26.), 0, 1)
face_in = nd.binary_erosion(fill(smooth(A[OV])) > .5, iterations=W // 70); bg = np.where(sure > .5, 1, like) * (~face_in); bg = np.clip(g(bg, W / 1400.), 0, 1)
oval = fill(smooth(A[OV]))
sk = ab[(oval > .5) & (lip < .1) & (eyeball < .1) & (brow < .1)]; mu, sd = np.median(sk, 0), sk.std(0) + np.array([14, 3, 3]); z = np.sqrt((((ab - mu) / sd / 2.6) ** 2).sum(-1))
skin = np.clip(1.6 - z, 0, 1) * (1 - bg); skin = np.maximum(skin * (np.arange(H)[:, None] > A[10][1] - H * .07), (g(oval, W / 90.) > .72) * 1.) ; skin = np.clip(g(skin, W / 260.), 0, 1) * (1 - g(eyeball, 1.)) * (1 - lip)

# ---- shape: monocular depth, smoothed, to normals ----------------------------------------------------
s = ort.InferenceSession(depth_model, providers=['CPUExecutionProvider']); dh, dw = 14 * round(H / W * 37), 14 * 37
t = cv2.resize(cv2.cvtColor(im['open'], cv2.COLOR_BGR2RGB), (dw, dh), interpolation=cv2.INTER_AREA).astype(np.float32) / 255; t = ((t - [.485, .456, .406]) / [.229, .224, .225]).transpose(2, 0, 1)[None].astype(np.float32)
D = s.run(None, {s.get_inputs()[0].name: t})[0][0]; D = cv2.resize(D, (W, H), interpolation=cv2.INTER_CUBIC); q = D[(oval > .5)]; lo_, hi = np.percentile(D[bg < .5], 1), q.max(); D = np.clip((D - lo_) / (hi - lo_), 0, 1)
Ds = g(D, W / 150.); gy, gx = np.gradient(Ds); k = W * .55; nx, ny = -gx * k, gy * k; nz = np.ones_like(nx); n = np.sqrt(nx ** 2 + ny ** 2 + 1); nx, ny = nx / n * (1 - bg), ny / n * (1 - bg)
png = lambda f, *c: cv2.imwrite(f'{out}/{f}', cv2.resize(np.dstack([np.clip(x * 255, 0, 255).astype(np.uint8) for x in c[::-1]]), (W // 2, H // 2), interpolation=cv2.INTER_AREA))
png('geo.png', nx * .5 + .5, ny * .5 + .5, g(D, W / 220.)); png('mask.png', lip, skin, brow); png('zone.png', np.clip(g(shadow, W / 260.), 0, 1), bg, g(eyeball, .8))
cv2.imwrite(f'{out}/open.jpg', im['open'], [cv2.IMWRITE_JPEG_QUALITY, 88]); bx, by, bw, bh = band
# mascara only ever adds lashes: outside the lash zone the pictures are identical
Y, XX = np.mgrid[0:H, 0:W]
def lashzone(shut):
    m = np.zeros((H, W), np.float32)
    for e in range(2):
        xi, xo = eyes[e][0] * W, eyes[e][1] * W; s_ = (X - xi) / (xo - xi); row = rows[e]; f = lambda k: np.interp(np.clip(s_, 0, 1), S, row[:, k]) * H; eh = float(np.max(row[:, 1] - row[:, 0]) * H); wx = np.clip((s_ + .12) / .12, 0, 1) * np.clip((1.42 - s_) / .16, 0, 1)
        if shut: d = Y - f(2)[None]; v = np.clip(d / (eh * .10) + 1.0, 0, 1) * np.clip((eh * 1.35 - d) / (eh * .3), 0, 1)
        else: d0, d1 = f(0)[None] - Y, Y - f(1)[None]; v = np.clip((eh * 1.15 - np.maximum(d0, 0)) / (eh * .3), 0, 1) * np.clip((eh * .85 - np.maximum(d1, 0)) / (eh * .3), 0, 1)
        m = np.maximum(m, v * wx[None])
    return m
def lashes(a, b, z): a, b = a.astype(np.float32), b.astype(np.float32); la, lb = a.mean(-1), b.mean(-1); d = np.clip(la - lb, 0, None) - 10; k = np.clip(d / 26, 0, 1) * z; k = np.clip(g(k, .7) * 1.1, 0, 1)[..., None]; return np.clip(a * (1 - k) + np.minimum(a, b) * k, 0, 255).astype(np.uint8)
# shut lids come back with a hint of shadow and full lashes: bring them to bare skin and thin the lashes
raw = im['shut'].astype(np.float32); Z = np.zeros((H, W), np.float32)
for e in range(2):
    xi, xo = eyes[e][0] * W, eyes[e][1] * W; s_ = (X - xi) / (xo - xi); row = rows[e]; f = lambda k: np.interp(np.clip(s_, 0, 1), S, row[:, k]) * H; h = (f(2)[None] - Y) / np.maximum(f(2) - f(3), 1)[None]
    Z = np.maximum(Z, np.clip((h + .02) / .06, 0, 1) * np.clip((1.0 - h) / .5, 0, 1) * (np.clip((s_ + .15) / .25, 0, 1) * np.clip((1.40 - s_) / .4, 0, 1))[None])
Z = g(Z, 5) * (1 - np.clip(g(brow, 3) * 1.5, 0, 1)); ll = cv2.cvtColor(im['shut'], cv2.COLOR_BGR2LAB).astype(np.float32); ref = np.median(cv2.cvtColor(im['open'], cv2.COLOR_BGR2LAB)[(oval > .5) & (lip < .1) & (eyeball < .1) & (brow < .1)], 0); lo = np.dstack([g(ll[..., i], 16) for i in range(3)]); fine_ = np.dstack([g(ll[..., i], 1.1) for i in range(3)])
t = ll.copy(); t[..., 0] = lo[..., 0] + (fine_[..., 0] - lo[..., 0]) * .75 + (ll[..., 0] - fine_[..., 0]) * .45 + np.clip(ref[0] - 10 - lo[..., 0], -4, 14) * .6; t[..., 1:] = ll[..., 1:] + (ref[1:] + [1.5, -1.0] - lo[..., 1:]) * .72
ll = ll * (1 - Z[..., None]) + t * Z[..., None]; bare = cv2.cvtColor(np.clip(ll, 0, 255).astype(np.uint8), cv2.COLOR_LAB2BGR).astype(np.float32)
lz = lashzone(True)[..., None] * .62; closed_ = np.dstack([nd.grey_closing(bare[..., i], size=(3, 15)) for i in range(3)]); bare = bare * (1 - lz) + closed_ * lz; im['shut'] = np.clip(bare, 0, 255).astype(np.uint8); im['lshut'] = np.minimum(im['lshut'], raw).astype(np.uint8)
im['lopen'] = lashes(im['open'], im['lopen'], lashzone(False)); im['lshut'] = lashes(im['shut'], im['lshut'], lashzone(True))
for k in ('shut', 'lopen', 'lshut'): cv2.imwrite(f'{out}/{k}.jpg', im[k][by:by + bh, bx:bx + bw], [cv2.IMWRITE_JPEG_QUALITY, 92])
cw = int(H * .42); cx = int(A[168][0]); cv2.imwrite(f'{out}/cover.jpg', cv2.resize(im['open'][int(H * .10):int(H * .86), cx - cw // 2:cx + cw // 2], (int(1300 * .42 / .76), 1300), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_JPEG_QUALITY, 84])

lin = (bgr[..., ::-1] / 255.) ** 2.2; lum = lin @ [.2126, .7152, .0722]; cheeks = (oval > .5) & (lip < .1) & (eyeball < .1) & (brow < .1)
v = lum[cheeks]; hi = cheeks & (lum > np.percentile(v, 45)) & (lum < np.percentile(v, 92)); lp = (lip > .9) & (inner < .5)
json.dump(dict(band=[bx / W, by / H, bw / W, bh / H], w=W, h=H, asp=W / H, mid=float((A[168][0] + A[2][0] + A[152][0]) / 3 / W), eye=eyes, lid=np.concatenate(rows).round(5).tolist(), iris=iris, lumSkin=float(np.median(lum[hi])), lumLip=float(np.median(lum[lp])), skin=np.median(lin[hi], 0).round(4).tolist(),
               lipBox=[float(A[LO][:, 0].min() / W), float(A[LO][:, 1].min() / H), float(A[LO][:, 0].max() / W), float(A[LO][:, 1].max() / H)], top=float(A[10][1] / H), chin=float(A[152][1] / H), cheek=(A[[50, 280]] / [W, H]).tolist()), open(f'{out}/meta.json', 'w'))
# contact sheet for a human check
v = im['open'].copy().astype(np.float32); v[..., 2] += lip * 90; v[..., 1] += shadow * 70; v[..., 0] += brow * 90; v = np.hstack([np.clip(v, 0, 255), np.dstack([skin * 255] * 3), np.dstack([(ny * .5 + .5) * 255, (nx * .5 + .5) * 255, D * 255]), np.dstack([bg * 255] * 3)]).astype(np.uint8)
for e in range(2):
    for k, c in ((0, (0, 255, 0)), (1, (255, 255, 0)), (2, (0, 0, 255)), (3, (255, 0, 255))):
        x = eyes[e][0] + (eyes[e][1] - eyes[e][0]) * S; cv2.polylines(v, [np.round(np.c_[x * W, rows[e][:, k] * H]).astype(np.int32)], False, c, 1, cv2.LINE_AA)
cv2.imwrite(f'{src}/{name}_check.jpg', v); print(name, W, H, json.load(open(f'{out}/meta.json'))['lumSkin'])
