"""Turn an aligned set of portraits into game data.

  prep.py <in dir> <name> <shift> <out dir> <face.task>

Reads  <name>_c.png (portrait, moved down by <shift> px), <name>_mesh.npz (head/fuse.py), <name>_{eye,lip}.png (close-ups), <name>_{shut,lopen,lshut}.png (lids shut,
       then both states wearing mascara) and <name>_rect.json (where the close-ups sit)
Writes <out>/<name>/{open,shut,iris}.jpg, mask.png, zone.png, left.jpg, right.jpg, head.json, meta.json
"""
import sys, os, json, base64
import numpy as np, cv2
import scipy.ndimage as nd
import mediapipe as mp

src, name, shift, out, task = sys.argv[1:6]
out = os.path.join(out, name); os.makedirs(out, exist_ok=True)
# the portrait at double size, with separately photographed close-ups laid in for the eyes and lips
base = cv2.imread(f'{src}/{name}_c.png'); base = cv2.resize(base, None, fx=2, fy=2, interpolation=cv2.INTER_LANCZOS4); R = {k: [x, y + int(shift), w, h] for k, (x, y, w, h) in json.load(open(f'{src}/{name}_rect.json')).items()}
rng = np.random.default_rng(1); fine = cv2.GaussianBlur(rng.normal(0, 1, base.shape[:2]).astype(np.float32), (0, 0), .8); base = np.clip(base + fine[..., None] * 5.0, 0, 255).astype(np.uint8)      # the close-ups carry finer grain
def lay(full, crop, r, f=(.05, .09)):
    x, y, w, h = [v * 2 for v in r]; c = cv2.imread(crop).astype(np.float32); t = full[y:y + h, x:x + w].astype(np.float32); u, v = np.meshgrid((np.arange(w) + .5) / w, (np.arange(h) + .5) / h); st = lambda a, e: (lambda q: q * q * (3 - 2 * q))(np.clip(a / e, 0, 1))
    k = (st(np.minimum(u, 1 - u), f[0]) * st(np.minimum(v, 1 - v), f[1]))[..., None]; lo = lambda a: cv2.GaussianBlur(a, (0, 0), w / 9.); c = c + (lo(t) - lo(c)) * (1 if 'lip' in crop else 0)
    full = full.copy(); full[y:y + h, x:x + w] = np.clip(t * (1 - k) + c * k, 0, 255).astype(np.uint8); return full
# macro shots of forehead, cheeks and chin: their pores go over the portrait's own tones, so no seam can show
if os.path.exists(f'{src}/{name}_bands.json'):
    acc = np.zeros(base.shape, np.float32); wsum = np.zeros(base.shape[:2], np.float32)
    for k, (x, y, w, h) in json.load(open(f'{src}/{name}_bands.json')).items():
        if not os.path.exists(f'{src}/{name}_{k}.png'): continue
        x, y, w, h = x * 2, y * 2, w * 2, h * 2; c = cv2.imread(f'{src}/{name}_{k}.png').astype(np.float32); hf = c - cv2.GaussianBlur(c, (0, 0), 9); u = np.minimum.outer(np.minimum(np.arange(h), np.arange(h)[::-1]), np.full(w, 1e9)); v = np.minimum(np.arange(w), np.arange(w)[::-1])[None]; k_ = np.clip((np.minimum(u, v) - 16) / 44., 0, 1); acc[y:y + h, x:x + w] += hf * k_[..., None]; wsum[y:y + h, x:x + w] += k_
    t_ = base.astype(np.float32); own = t_ - cv2.GaussianBlur(t_, (0, 0), 9); k_ = np.clip(wsum, 0, 1)[..., None]; base = np.clip(t_ - own * k_ + acc / np.maximum(wsum, 1)[..., None], 0, 255).astype(np.uint8)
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

# ---- shape: the fused head (tools/head.py) ----------------------------------------------------------
DIST = 4.5; m = np.load(f'{src}/{name}_mesh.npz'); V_, F_, N_, C_, cams = m['V'], m['F'], m['N'], m['C'], m['cams']; Zf = m['Z'].astype(np.float32); hh, hw = Zf.shape
P_ = np.dstack([((np.arange(hw) + .5) / hw - .5)[None] * Zf / DIST, (np.arange(hh) + .5 - hh / 2)[:, None] / hw * Zf / DIST, Zf]); P_ = np.dstack([cv2.GaussianBlur(P_[..., i], (0, 0), 1.6) for i in range(3)]); Nf = np.cross(np.gradient(P_, axis=1), np.gradient(P_, axis=0)); Nf /= np.linalg.norm(Nf, axis=-1, keepdims=True) + 1e-12; Nf *= -np.sign(Nf[..., 2:])
views = os.environ.get('VIEWS', 'L42,R42').split(','); pics = [cv2.imread(f'{src}/{name}_{v}.png') for v in views]; uvw, wts, bodies = [], [], []
def look(M): P = (V_ @ M[:, :3].T + M[:, 3]); return P, (P[:, 0] / P[:, 2] * DIST + .5) * hw, P[:, 1] / P[:, 2] * DIST * hw + hh / 2
for k, (M, Zv) in enumerate(zip(cams, [Zf] + [m['Z_' + v] for v in views])):
    P, x, y = look(M); NN = N_ @ M[:, :3].T; q = np.clip(-(NN * P).sum(1) / np.linalg.norm(P, axis=1), 0, 1); zz = nd.map_coordinates(Zv, [y - .5, x - .5], order=1, mode='nearest'); vis = np.clip(1.6 - np.abs(zz - P[:, 2]) / .025, 0, 1); ins = np.clip(np.minimum(np.minimum(x, hw - x), np.minimum(y, hh - y)) / 14, 0, 1)
    sees = globals().setdefault('sees', []); sees.append(np.clip(1.5 - np.abs(zz - P[:, 2]) / .02, 0, 1) * (q > .12))
    if k:                                                                               # backdrop that leaked onto the body counts as unseen
        lab_ = cv2.cvtColor(np.clip(cv2.GaussianBlur(pics[k - 1].astype(np.float32), (0, 0), 1.5), 0, 255).astype(np.uint8), cv2.COLOR_BGR2LAB).astype(np.float32); b0 = np.median(lab_[int(hh * .3):int(hh * .5), [*range(8, 40), *range(hw - 40, hw - 8)]].reshape(-1, 3), 0); gy_ = (np.hypot(lab_[..., 1] - b0[1], lab_[..., 2] - b0[2]) < 6) & (lab_[..., 0] > b0[0] - 45); gy_ = cv2.GaussianBlur(cv2.dilate(cv2.morphologyEx(gy_.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)), np.ones((19, 19), np.uint8)).astype(np.float32), (0, 0), 3); bodies.append((Zv < DIST + 1.2) & (gy_ < .3)); vis = vis * np.clip(1.2 - 1.4 * nd.map_coordinates(gy_, [y - .5, x - .5], order=1, mode='nearest'), 0, 1)
    else:                                                                               # ears, jaw underside and neck belong to the side pictures as soon as the head turns
        own = fill(smooth(A[OV])).astype(np.float32); top_ = np.arange(H)[:, None] < (A[127][1] + A[356][1]) / 2 - H * .035; ear_ = np.arange(H)[:, None] < A[13][1] - H * .02; own = np.where(ear_, cv2.erode((own > .5).astype(np.float32), np.ones((1, int(W * .044)))), (own > .5) * 1.); own = np.maximum(own, top_ * 1.); own = cv2.GaussianBlur(own.astype(np.float32), (0, 0), W * .006); vis = vis * (.01 + .99 * nd.map_coordinates(own, [y * 2 - .5, x * 2 - .5], order=1, mode='nearest'))
        vis = vis * np.clip(1.15 - 1.6 * nd.map_coordinates(cv2.GaussianBlur(cv2.dilate(bg.astype(np.float32), np.ones((9, 9))), (0, 0), 3), [y * 2 - .5, x * 2 - .5], order=1, mode='nearest'), 0, 1)
    wts.append(np.clip((q - (.34 if k == 0 else .22)) / .30, 0, 1) ** 1.5 * vis * ins * (3. if k == 0 else 1.))
w = np.array(wts); known = np.clip(w.max(0) / .06, 0, 1); w = w / w.sum(0).clip(1e-6); ych = (A[152][1] / 2 - hh / 2) / hw
Nu = N_.copy(); Eu = np.r_[F_[:, [0, 1]], F_[:, [1, 2]], F_[:, [2, 0]]]; from scipy.sparse import coo_matrix, diags
Au = coo_matrix((np.ones(len(Eu) * 2), (np.r_[Eu[:, 0], Eu[:, 1]], np.r_[Eu[:, 1], Eu[:, 0]])), shape=(len(V_),) * 2).tocsr(); Au.data[:] = 1; Au = diags(1 / np.asarray(Au.sum(1)).ravel()) @ Au
for _ in range(12): Nu = .4 * Nu + .6 * (Au @ Nu)
low_ = np.clip((Nu[:, 1] / np.linalg.norm(Nu, axis=1).clip(1e-6) - .42) / .3, 0, 1) * (V_[:, 1] > ych - .07) * (V_[:, 1] < ych + .12) * (V_[:, 2] < DIST + .30)                         # the underside of the chin: no picture shows it, only stretched edges
for _ in range(10): low_ = .5 * low_ + .5 * (Au @ low_)
known = known * (1 - np.clip(low_ * 1.5, 0, 1))
bk = f'{src}/{name}_B78'; hasb = os.path.exists(bk + '.png')
if hasb:                                                                              # the painted profile takes over behind the ears; the other side wears its mirror image
    bv = np.load(bk + '_v.npz'); MB = bv['M']; bx0, by0 = int(bv['x0']), int(bv['y0']); Vm, Nm_ = V_.copy(), N_.copy(); fl = V_[:, 0] > C_[0]; Vm[fl, 0] = 2 * C_[0] - V_[fl, 0]; Nm_[fl, 0] *= -1; PB = Vm @ MB[:, :3].T + MB[:, 3]; xb, yb = (PB[:, 0] / PB[:, 2] * DIST + .5) * hw - bx0, PB[:, 1] / PB[:, 2] * DIST * hw + hh / 2 - by0; qb = np.clip(-((Nm_ @ MB[:, :3].T) * PB).sum(1) / np.linalg.norm(PB, axis=1), 0, 1)
    ql = np.max([np.clip(-((N_ @ cams[k][:, :3].T) * look(cams[k])[0]).sum(1) / np.linalg.norm(look(cams[k])[0], axis=1), 0, 1) for k in (1, 2)], 0); known = known * (1 - np.clip((qb - ql + .22) * 3, 0, 1) * np.clip((V_[:, 2] - C_[2] - .02) / .05, 0, 1))
under = np.clip((N_[:, 1] - .15) / .3, 0, 1) * (V_[:, 1] > ych - .22) * (V_[:, 1] < ych + .16) * (V_[:, 2] < DIST + .22); side_ = np.clip((V_[:, 0] - C_[0]) / .10 * .5 + .5, 0, 1)
if not hasb: w = w * known + np.array([np.zeros(len(V_)), 1 - side_, side_]) * (1 - known); known = np.where(low_ > .05, known, np.maximum(known, 1 - under))      # the back of the head borrows from the nearer side view
from scipy.sparse import coo_matrix, diags                                          # let the seams melt into each other
E_ = np.r_[F_[:, [0, 1]], F_[:, [1, 2]], F_[:, [2, 0]]]; Aj = coo_matrix((np.ones(len(E_) * 2), (np.r_[E_[:, 0], E_[:, 1]], np.r_[E_[:, 1], E_[:, 0]])), shape=(len(V_),) * 2).tocsr(); Aj.data[:] = 1; Aj = diags(1 / np.asarray(Aj.sum(1)).ravel()) @ Aj
hard = w.copy()
for _ in range(6): w = .5 * w + .5 * (Aj @ w.T).T; w = np.where(hard < .002, np.minimum(w, .0), w)
_, xq, yq = look(cams[0]); ovq = nd.map_coordinates(cv2.GaussianBlur((fill(smooth(A[OV])) > .5).astype(np.float32), (0, 0), W * .008), [yq * 2 - .5, xq * 2 - .5], order=1, mode='nearest') * (V_[:, 2] < DIST + .16); nq = np.clip((yq * 2 - (A[132][1] + A[361][1]) / 2 - H * .02) / (H * .03), 0, 1) * np.clip(1 - ovq * 1.3, 0, 1)      # neck: no patchwork, one long blend
sm_ = w / w.sum(0).clip(1e-9); sm_[0] = np.maximum(sm_[0], np.clip(1.1 - np.abs(V_[:, 0] - C_[0]) / .13, 0, 1) * nq * sees[0])
for _ in range(110): sm_ = .4 * sm_ + .6 * (Aj @ sm_.T).T
w = w * (1 - nq) + sm_ * nq; known = known * (1 - nq) + nq * np.clip((sm_ * np.array(sees)).sum(0) * 1.8 - .4, 0, 1) * np.clip(1 - low_ * 1.5, 0, 1)
w /= w.sum(0).clip(1e-9)
for _ in range(8): known = .5 * known + .5 * (Aj @ known)
# the two sides were painted separately: match their colour to the front where they overlap
for k, v in enumerate(views):
    P, x, y = look(cams[k + 1]); _, x0, y0 = look(cams[0]); s_ = (hard[0] > .5) & (np.array(wts)[k + 1] > .3); f = lambda im_, x, y, sc: np.stack([nd.map_coordinates(cv2.GaussianBlur(im_[..., c].astype(np.float32), (0, 0), 3 * sc), [y[s_] * sc - .5, x[s_] * sc - .5], order=1) for c in range(3)], -1); a, b = f(im['open'], x0, y0, 2), f(pics[k], x, y, 1); r = np.log((a + 4) / (b + 4)); gain = np.exp(np.median(r, 0)); print(v, 'colour gain', gain.round(3)); pics[k] = np.clip(pics[k].astype(np.float32) * gain, 0, 255)
    both = np.minimum(np.array(wts)[0] / 3, np.array(wts)[k + 1]); s_ = both > .02; a, b = f(im['open'], x0, y0, 2), f(pics[k], x, y, 1); r = np.clip(np.log((a + 6) / (b + 6)), -.7, .7); den = np.zeros((hh, hw), np.float32); num = np.zeros((hh, hw, 3), np.float32); xi, yi = np.clip(x[s_].astype(int), 0, hw - 1), np.clip(y[s_].astype(int), 0, hh - 1); np.add.at(den, (yi, xi), both[s_]); np.add.at(num, (yi, xi), r * both[s_][:, None]); fld = np.zeros_like(num)
    for sg in (90, 40, 16): d_ = cv2.GaussianBlur(den, (0, 0), sg); q_ = cv2.GaussianBlur(num, (0, 0), sg) / (d_[..., None] + 1e-6); cf = np.clip(d_ / (den.mean() * .5), 0, 1)[..., None]; fld = fld * (1 - cf) + q_ * cf         # and then place by place, so light on the neck and jaw carries round the corner
    pics[k] = np.clip(pics[k] * np.exp(cv2.GaussianBlur(fld, (0, 0), 8)), 0, 255)
    fgk = nd.binary_erosion(bodies[k], iterations=5); lb_, n_ = nd.label(fgk); fgk = lb_ == 1 + int(np.argmax(nd.sum(fgk, lb_, range(1, n_ + 1)))); dd, (iy, ix) = nd.distance_transform_edt(~fgk, return_indices=True); Yq, Xq = np.mgrid[0:hh, 0:hw]; t_ = 70 - np.abs(np.mod(dd, 140) - 70) + 3; un = np.maximum(dd, 1e-3); mx, my = ix + (ix - Xq) / un * t_, iy + (iy - Yq) / un * t_; ok_ = nd.map_coordinates(fgk.astype(np.float32), [my, mx], order=1) > .5; mx, my = np.where(ok_, mx, ix), np.where(ok_, my, iy)
    ext = cv2.remap(pics[k].astype(np.float32), mx.astype(np.float32), my.astype(np.float32), cv2.INTER_LINEAR); a_ = np.clip(dd / 5, 0, 1)[..., None]; pics[k] = pics[k] * (1 - a_) + ext * a_                                      # past the outline the hair carries on, mirrored, so the fuller skull has something to wear
    up = cv2.resize(pics[k], None, fx=1.5, fy=1.5, interpolation=cv2.INTER_LANCZOS4); up += cv2.GaussianBlur(rng.normal(0, 1, up.shape[:2]).astype(np.float32), (0, 0), .8)[..., None] * 5; 
    if k == 0 and hasb:
        pb = cv2.imread(bk + '.png').astype(np.float32); hb, wb = pb.shape[:2]; lb0 = cv2.cvtColor(np.clip(cv2.GaussianBlur(pb, (0, 0), 1.5), 0, 255).astype(np.uint8), cv2.COLOR_BGR2LAB).astype(np.float32); sky = nd.binary_erosion(~bv['on'], iterations=14); b0 = np.median(lb0[sky], 0); like_ = (np.hypot(lb0[..., 1] - b0[1], lb0[..., 2] - b0[2]) < 6) & (np.abs(lb0[..., 0] - b0[0]) < 40); lq, nq_ = nd.label(like_ | sky); like_ = np.isin(lq, np.unique(lq[sky])) & (lq > 0); on_ = nd.binary_erosion(bv['on'] & ~like_, iterations=6); dd, (iy, ix) = nd.distance_transform_edt(~on_, return_indices=True); a_ = np.clip(dd / 3, 0, 1)[..., None]; pb = pb * (1 - a_) + pb[iy, ix] * a_; ab_ = np.clip((dd - 3) / 22, 0, 1)[..., None]; pb = pb * (1 - ab_) + cv2.GaussianBlur(pb, (0, 0), 20) * ab_; ub = cv2.resize(pb, None, fx=1.5, fy=1.5, interpolation=cv2.INTER_LANCZOS4); ub += cv2.GaussianBlur(rng.normal(0, 1, ub.shape[:2]).astype(np.float32), (0, 0), .8)[..., None] * 4
        uh, uw = up.shape[:2]; at_ = np.zeros((uh, uw + ub.shape[1], 3), np.float32); at_[:, :uw] = up; at_[:, uw:] = cv2.resize(ub[-1:], (ub.shape[1], uh)); at_[:ub.shape[0], uw:] = ub; aw = at_.shape[1]; back_ = dict(camB=None, mapB=[hw * 1.5 / aw, (uw - bx0 * 1.5) / aw, hh * 1.5 / uh, -by0 * 1.5 / uh], mapL=uw / aw); up = at_
    cv2.imwrite(f"{out}/{('left', 'right')[k]}.jpg", np.clip(up, 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 85])
# fourth byte: skin (1) or hair (0), from the pictures themselves
ref_ = cv2.cvtColor(im['open'], cv2.COLOR_BGR2LAB).astype(np.float32); sk_ = np.median(ref_[(oval > .5) & (lip < .1) & (eyeball < .1) & (brow < .1)], 0); col = np.zeros((len(V_), 3), np.float32)
for k, (M, pc, sc) in enumerate(zip(cams, [im['open'], *pics], (2, 1, 1))):
    P, x, y = look(M); L_ = cv2.cvtColor(np.clip(cv2.GaussianBlur(pc.astype(np.float32), (0, 0), 2.5 * sc), 0, 255).astype(np.uint8), cv2.COLOR_BGR2LAB).astype(np.float32); col += np.stack([nd.map_coordinates(L_[..., c], [y * sc - .5, x * sc - .5], order=1, mode='nearest') for c in range(3)], -1) * w[k][:, None]
if hasb: L_ = cv2.cvtColor(np.clip(cv2.GaussianBlur(pb, (0, 0), 2.5), 0, 255).astype(np.uint8), cv2.COLOR_BGR2LAB).astype(np.float32); col = col * known[:, None] + np.stack([nd.map_coordinates(L_[..., c], [yb - .5, xb - .5], order=1, mode='nearest') for c in range(3)], -1) * (1 - known)[:, None]
chroma = np.hypot(col[:, 1] - 128, col[:, 2] - 128); cs = np.hypot(*(sk_[1:] - 128)); isskin = np.clip((chroma / cs - .52) / .2, 0, 1) * np.clip((col[:, 0] - sk_[0] * .28) / (sk_[0] * .2), 0, 1); yc = A[152][1] / 2 / hw - hh / hw / 2; isskin = np.where(V_[:, 1] > yc + .03, 1, isskin)
ov_ = cv2.GaussianBlur(cv2.dilate(oval.astype(np.float32), np.ones((25, 25))), (0, 0), 6); _, x0, y0 = look(cams[0]); infront = np.abs(nd.map_coordinates(Zf, [y0 - .5, x0 - .5], order=1, mode='nearest') - V_[:, 2]) < .05; isskin = np.maximum(isskin, (nd.map_coordinates(ov_, [y0 * 2 - .5, x0 * 2 - .5], order=1, mode='nearest') > .4) & infront)
for _ in range(3): isskin = .5 * isskin + .5 * (Aj @ isskin)
t_ = (w[0] > .5).astype(np.float32); m_ = t_.copy()                                            # where two views were joined the surface has a faint ridge that raking light would find
for _ in range(70): m_ = .5 * m_ + .5 * (Aj @ m_)
m_ = np.clip((1 - np.abs(2 * m_ - 1)) * 4, 0, 1)[:, None]; sm = N_.copy()
for _ in range(260): sm = .3 * sm + .7 * (Aj @ sm)
N_ = N_ * (1 - m_) + sm * m_; N_ /= np.linalg.norm(N_, axis=1, keepdims=True).clip(1e-6)
# front and side pictures never agree to the pixel about an ear or a jaw. Find out how far apart they are, so that one can glide into the other while the head turns
sys.path.insert(0, os.environ.get('HEADLIB', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'head'))); import lib as hl
Sv = hl.proj(V_.astype(np.float32), hw, hh); it_, b_, _ = hl.rast(Sv, F_, hw, hh); frt = cv2.resize(im['open'], (hw, hh), interpolation=cv2.INTER_AREA).astype(np.float32); OF = np.zeros((len(V_), 4), np.float32); dis = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); dis.setFinestScale(1); dis.setPatchSize(12)
inn_ = np.clip(cv2.distanceTransform((fill(smooth(A[OV])) > .5).astype(np.uint8), cv2.DIST_L2, 5) / (W * .05), 0, 1); inn_ = cv2.resize(1 - inn_, (hw, hh)).astype(np.float32); inn_ *= np.clip((A[152][1] / 2 + hh * .08 - np.arange(hh)[:, None]) / 40, 0, 1)
for k in (0, 1):
    _, xs, ys = look(cams[k + 1]); wv_ = np.array(wts)[k + 1]; at_ = hl.interp(np.c_[xs, ys, np.clip(wv_ * 12, 0, 1)].astype(np.float32), F_, it_, b_); half = (np.arange(hw)[None] < A[168][0] / 2) if k == 0 else (np.arange(hw)[None] >= A[168][0] / 2); val_ = cv2.GaussianBlur((at_[..., 2] * half).astype(np.float32), (0, 0), 2)[..., None]; syn = cv2.remap(pics[k].astype(np.float32), at_[..., 0].astype(np.float32) - .5, at_[..., 1].astype(np.float32) - .5, cv2.INTER_LINEAR); syn = syn * val_ + frt * (1 - val_)
    g8 = lambda a: cv2.createCLAHE(3., (8, 8)).apply(cv2.cvtColor(np.clip(a, 0, 255).astype(np.uint8), cv2.COLOR_BGR2GRAY)); ga, gb = g8(frt), g8(syn); gate = cv2.GaussianBlur(np.clip(val_[..., 0] * 1.5, 0, 1) * inn_, (0, 0), 5)
    fl = [cv2.GaussianBlur(np.clip(cv2.medianBlur(dis.calc(p_, q_, None).astype(np.float32), 5), -36, 36), (0, 0), 5) * gate[..., None] for p_, q_ in ((ga, gb), (gb, ga))]; sx, sy = Sv[:, 0], Sv[:, 1]; get = lambda a, x, y: nd.map_coordinates(a, [np.clip(y - .5, 0, hh - 1), np.clip(x - .5, 0, hw - 1)], order=1); mine = (V_[:, 0] < C_[0]) == (k == 0)
    gx, gy2 = get(fl[0][..., 0], sx, sy), get(fl[0][..., 1], sx, sy); vx, vy = [cv2.GaussianBlur(np.where(it_ >= 0, at_[..., c], 0).astype(np.float32), (0, 0), 1) for c in (0, 1)]; dsx, dsy = get(vx, sx + gx, sy + gy2) - get(vx, sx, sy), get(vy, sx + gx, sy + gy2) - get(vy, sx, sy); on2 = mine & (np.hypot(dsx, dsy) < 60)
    OF[:, 0] += np.where(mine, get(fl[1][..., 0], sx, sy) / hw, 0); OF[:, 1] += np.where(mine, get(fl[1][..., 1], sx, sy) / hh, 0); OF[:, 2] += np.where(on2, dsx / hw, 0); OF[:, 3] += np.where(on2, dsy / hh, 0); warp_ = cv2.remap(syn, (np.arange(hw)[None] + fl[0][..., 0]).astype(np.float32), (np.arange(hh)[:, None] + fl[0][..., 1]).astype(np.float32), cv2.INTER_LINEAR); print('side', k, 'mismatch', float((np.abs(syn - frt).mean(-1) * gate).sum() / gate.sum()), '->', float((np.abs(warp_ - frt).mean(-1) * gate).sum() / gate.sum())); os.environ.get('DBG') and cv2.imwrite(f"{os.environ['DBG']}_{k}.jpg", np.hstack([frt, syn, warp_]))
for _ in range(4): OF = .5 * OF + .5 * (Aj @ OF)
body_ = nd.binary_opening(cv2.resize((bg < .5).astype(np.uint8), (hw, hh), interpolation=cv2.INTER_AREA) > 0, iterations=11); solid = cv2.GaussianBlur(nd.binary_erosion(nd.binary_fill_holes(body_), iterations=7).astype(np.float32), (0, 0), 3); _, xq, yq = look(cams[0]); solid = nd.map_coordinates(solid, [yq - .5, xq - .5], order=1, mode='nearest')          # where the front picture is all head and no backdrop between the hairs
nv, nt = len(V_), len(F_); vb = np.zeros((nv, 24), np.uint8); vb[:, 15] = np.round(solid * 127).astype(np.uint8); vb[:, 20:24] = np.clip(np.round(OF / .06 * 127), -127, 127).astype(np.int8).view(np.uint8); vb[:, :12] = V_.astype('<f4').view(np.uint8).reshape(nv, 12); vb[:, 12:15] = np.clip(np.round(N_ * 127), -127, 127).astype(np.int8).view(np.uint8); vb[:, 16:19] = np.round(w.T * known[:, None] * 255).astype(np.uint8); vb[:, 19] = np.round(isskin * 255)
gw, gh = 416, 624; Zg = cv2.resize(Zf, (gw, gh), interpolation=cv2.INTER_NEAREST) if 0 else cv2.resize(Zf, (gw, gh), interpolation=cv2.INTER_AREA); Ng_ = cv2.resize(Nf.astype(np.float32), (gw, gh), interpolation=cv2.INTER_AREA)
json.dump(dict(b=base64.b64encode(vb.tobytes() + F_.astype('<u4').tobytes() + np.clip((Zg - DIST) * 20000, -32000, 32000).astype('<i2').tobytes() + np.clip(np.round(np.dstack([Ng_[..., 0], -Ng_[..., 1]]) * 127), -127, 127).astype(np.int8).tobytes()).decode()), open(f'{out}/head.json', 'w'))
def lobe(k, px, py): P, x, y = look(cams[k + 1]); d_ = np.hypot(x - px, y - py) + 1e3 * (np.array(wts)[k + 1] < .02); return V_[int(np.argmin(d_))].astype(float).round(5).tolist()      # where the ring hangs, picked in the side view
m4 = lambda M: np.r_[M, [[0, 0, 0, 1]]].T.ravel().round(6).tolist(); at = lambda i: (lambda x, y: [float((x / W - .5) * Zf[int(y / 2), int(x / 2)] / DIST), float((y - H / 2) / W * Zf[int(y / 2), int(x / 2)] / DIST), float(Zf[int(y / 2), int(x / 2)])])(*A[i])
bgl = lambda y0, y1: np.median((np.r_[im['open'][int(H * y0):int(H * y1), 10:60].reshape(-1, 3), im['open'][int(H * y0):int(H * y1), -60:-10].reshape(-1, 3)][:, ::-1] / 255.) ** 2.2, 0).round(4).tolist()
hairc = np.median((im['open'][int(H * .085):int(H * .13), int(W * .40):int(W * .60)].reshape(-1, 3)[:, ::-1] / 255.) ** 2.2, 0); nk_ = im['open'][int(A[152][1] + H * .022):int(A[152][1] + H * .05), int(A[152][0] - W * .09):int(A[152][0] + W * .09)].reshape(-1, 3)[:, ::-1]; nk_ = (np.median(nk_, 0) / 255.) ** 2.2; extra = dict(neck=(nk_).round(4).tolist(), **(dict(back_, camB=m4(MB)) if hasb else {}), hair=(hairc * .8).round(4).tolist(), nv=nv, nt=nt, grid=[gw, gh], pivot=C_.astype(float).round(5).tolist(), camL=m4(cams[1]), camR=m4(cams[2]), bg=[(np.array(bgl(.45, .55)) * 1.10).round(4).tolist(), (np.array(bgl(.08, .16)) * .80).round(4).tolist()], nose=(A[4] / [W, H]).tolist(), **(lambda j: dict(jewel=j['jewel'], lobe=[[float((x / hw - .5) * Zf[y, x] / DIST), float((y - hh / 2) / hw * Zf[y, x] / DIST), float(Zf[y, x])] for x, y in j.get('lobe_px', [])] if 'lobe_side' not in j else [lobe(i, *q) for i, q in enumerate(j['lobe_side'])]))(json.load(open(f'{src}/{name}_jewel.json'))))
png = lambda f, *c: cv2.imwrite(f'{out}/{f}', cv2.resize(np.dstack([np.clip(x * 255, 0, 255).astype(np.uint8) for x in c[::-1]]), (W // 2, H // 2), interpolation=cv2.INTER_AREA))
png('mask.png', lip, skin, brow); png('zone.png', np.clip(g(shadow, W / 260.), 0, 1), bg, g(eyeball, .8))
OPEN_ = im['open'].copy()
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
lz = lashzone(True)[..., None] * .92; closed_ = np.dstack([nd.grey_closing(bare[..., i], size=(3, 15)) for i in range(3)]); bare = bare * (1 - lz) + closed_ * lz; im['shut'] = np.clip(bare, 0, 255).astype(np.uint8); im['lshut'] = np.minimum(im['lshut'], raw).astype(np.uint8)
# the strands are real geometry in the game, so the printed ones go
z_ = lashzone(False) * (1 - np.clip(g(brow, 3) * 1.5, 0, 1)); a_ = im['open'].astype(np.float32); disc = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (17, 17)); cl_ = np.dstack([cv2.GaussianBlur(cv2.morphologyEx(cv2.GaussianBlur(a_[..., i], (0, 0), .8), cv2.MORPH_CLOSE, disc), (0, 0), 2.2) for i in range(3)]); hf = a_ - np.dstack([g(a_[..., i], 2.2) for i in range(3)]); cl_ = np.clip(cl_ + np.clip(hf, -5, 9) * .7, 0, 255)
drk = g(np.clip((cl_.mean(-1) - a_.mean(-1) - 5) / 14, 0, 1), 1.4)[..., None]; k_ = np.clip(g(z_ * (1 - eyeball), 1.2), 0, 1)[..., None] * np.clip(drk * 1.5, 0, 1); noeye = a_ * (1 - k_) + cl_ * k_; im['open'] = np.clip(noeye, 0, 255).astype(np.uint8); cv2.imwrite(f'{out}/open.jpg', im['open'], [cv2.IMWRITE_JPEG_QUALITY, 88])
# iris: unrolled from the half the lids and the catchlight leave clear, then laid out as a full disc
pupil = []; discs = []
for e in range(2):
    x, y, r_ = iris[e][0] * W, iris[e][1] * H, iris[e][2] * H; gy_ = g(cv2.cvtColor(OPEN_, cv2.COLOR_BGR2GRAY), 1.); Yp, Xp = np.mgrid[0:H, 0:W][:, int(y - r_ * .9):int(y + r_ * .7), int(x - r_ * .6):int(x + r_ * .6)]; v_ = gy_[Yp, Xp]; row = rows[e]; sx = (Xp - eyes[e][0] * W) / ((eyes[e][1] - eyes[e][0]) * W); ins_ = Yp > np.interp(sx, S, row[:, 0]) * H + 5; th = np.percentile(v_[ins_], 9); d_ = (v_ <= th + 4) & ins_; lb_, n_ = nd.label(d_); b_ = lb_ == 1 + int(np.argmax(nd.sum(d_, lb_, range(1, n_ + 1)))); px, py = float(Xp[b_].mean()), float(Yp[b_].mean()); px = np.clip(px, x - r_ * .15, x + r_ * .15); py = np.clip(py, y - r_ * .32, y + r_ * .1); pupil.append([px / W, py / H])
    n_ = 384; q_ = (np.arange(n_) + .5) / n_ * 2.3 - 1.15; XX_, YY_ = np.meshgrid(q_, q_); rr = np.hypot(XX_, YY_); tt = np.arctan2(YY_, XX_); acc = np.zeros((n_, n_, 3)); ww = np.zeros((n_, n_)); hot = g(((gy_ > np.percentile(v_[ins_], 88) * 1.25)).astype(np.float32), 2.5)
    for th_, w0 in ((tt, 1.), (-tt, .15), (np.pi - tt, .15), (tt + np.pi, .12), (tt + 1.3, .02), (tt - 1.3, .02), (tt + 2.4, .01), (tt - 2.4, .01)):
        xs, ys_ = px + np.cos(th_) * rr * r_, py + np.sin(th_) * rr * r_; s_ = (xs - eyes[e][0] * W) / ((eyes[e][1] - eyes[e][0]) * W); lo_, up_ = np.interp(s_, S, row[:, 1]) * H, np.interp(s_, S, row[:, 0]) * H; ok_ = np.clip((ys_ - up_ - 13) / 9, 0, 1) * np.clip((lo_ - ys_ - 3) / 4, 0, 1) * np.clip(1 - nd.map_coordinates(hot, [ys_, xs], order=1) * np.where(rr < .9, 5, 0), 0, 1); wgt = w0 * ok_ ** 2 + 1e-7 * w0
        acc += np.dstack([nd.map_coordinates(OPEN_[..., c].astype(np.float32), [ys_, xs], order=3) for c in range(3)]) * wgt[..., None]; ww += wgt
    discs.append((acc / ww[..., None], ww))
D_, _ = max(discs, key=lambda q: np.minimum(q[1], 1).sum()); rad = np.clip(rr * 40, 0, 63); mean_ = lambda a: np.array([[a[(rad.astype(int) == i)][..., c].mean() for c in range(3)] for i in range(47)])
an = (tt + np.pi) / (2 * np.pi); f_ = np.zeros_like(rr)                                          # finer fibres than the camera resolved
for k, (fa, fr, am) in enumerate(((90, 2.5, .10), (170, 4, .09), (300, 6, .07))): t_ = cv2.resize(rng.normal(0, 1, (int(fr * 3), fa)).astype(np.float32), (1536, 512), interpolation=cv2.INTER_CUBIC); t_ = np.roll(t_, 0); f_ += am * nd.map_coordinates(t_, [np.clip(rr / 1.15, 0, 1) * 511, an * 1535], order=1, mode='wrap')
fib = np.clip((rr - .34) / .08, 0, 1) * np.clip((.97 - rr) / .08, 0, 1); D_ = D_ * (1 + (f_ * fib)[..., None]); D_ = np.where((rr < .27)[..., None], D_ * .35 + 3, D_); cv2.imwrite(f'{out}/iris.jpg', np.clip(D_, 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 93])
ss_ = []
for e in range(2):
    xs = (eyes[e][0] + (eyes[e][1] - eyes[e][0]) * np.linspace(.22, .9, 160)) * W; s_ = np.linspace(.22, .9, 160)
    for f__ in (.45, .6, .75): ys_ = (np.interp(s_, S, rows[e][:, 0]) * (1 - f__) + np.interp(s_, S, rows[e][:, 1]) * f__) * H; k_ = np.hypot(xs - pupil[e][0] * W, ys_ - pupil[e][1] * H) > iris[e][2] * H * 1.12; ss_.append(OPEN_[ys_[k_].astype(int), xs[k_].astype(int)])
ss_ = np.concatenate(ss_).astype(np.float32); ss_ = ss_[ss_.mean(-1) >= np.percentile(ss_.mean(-1), 55)]; extra.update(pupil=pupil, sclera=(((np.median(ss_, 0)[::-1] / 255.) ** 2.2) * 1.12).round(4).tolist())
im['lopen'] = lashes(im['open'], im['lopen'], lashzone(False)); im['lshut'] = lashes(im['shut'], im['lshut'], lashzone(True))
for k in ('shut',): cv2.imwrite(f'{out}/{k}.jpg', im[k][by:by + bh, bx:bx + bw], [cv2.IMWRITE_JPEG_QUALITY, 92])
cw = int(H * .42); cx = int(A[168][0]); cv2.imwrite(f'{out}/cover.jpg', cv2.resize(im['open'][int(H * .10):int(H * .86), cx - cw // 2:cx + cw // 2], (int(1300 * .42 / .76), 1300), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_JPEG_QUALITY, 84])

lin = (bgr[..., ::-1] / 255.) ** 2.2; lum = lin @ [.2126, .7152, .0722]; cheeks = (oval > .5) & (lip < .1) & (eyeball < .1) & (brow < .1)
v = lum[cheeks]; hi = cheeks & (lum > np.percentile(v, 45)) & (lum < np.percentile(v, 92)); lp = (lip > .9) & (inner < .5)
json.dump(dict(**extra, band=[bx / W, by / H, bw / W, bh / H], w=W, h=H, asp=W / H, mid=float((A[168][0] + A[2][0] + A[152][0]) / 3 / W), eye=eyes, lid=np.concatenate(rows).round(5).tolist(), iris=iris, lumSkin=float(np.median(lum[hi])), lumLip=float(np.median(lum[lp])), skin=np.median(lin[hi], 0).round(4).tolist(),
               lipBox=[float(A[LO][:, 0].min() / W), float(A[LO][:, 1].min() / H), float(A[LO][:, 0].max() / W), float(A[LO][:, 1].max() / H)], top=float(A[10][1] / H), chin=float(A[152][1] / H), cheek=(A[[50, 280]] / [W, H]).tolist()), open(f'{out}/meta.json', 'w'))
# contact sheet for a human check
v = im['open'].copy().astype(np.float32); v[..., 2] += lip * 90; v[..., 1] += shadow * 70; v[..., 0] += brow * 90; v = np.hstack([np.clip(v, 0, 255), np.dstack([skin * 255] * 3), cv2.resize(np.abs(Nf * 255).astype(np.float32), (W, H)), np.dstack([bg * 255] * 3)]).astype(np.uint8)
for e in range(2):
    for k, c in ((0, (0, 255, 0)), (1, (255, 255, 0)), (2, (0, 0, 255)), (3, (255, 0, 255))):
        x = eyes[e][0] + (eyes[e][1] - eyes[e][0]) * S; cv2.polylines(v, [np.round(np.c_[x * W, rows[e][:, k] * H]).astype(np.int32)], False, c, 1, cv2.LINE_AA)
cv2.imwrite(f'{src}/{name}_check.jpg', v); print(name, W, H, json.load(open(f'{out}/meta.json'))['lumSkin'])
