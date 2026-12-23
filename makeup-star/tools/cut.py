"""Cut the product photographs out of their white backdrop.  cut.py <in dir> <web/data>"""
import sys, os, json, glob
import numpy as np, cv2, scipy.ndimage as nd
src, out = sys.argv[1:3]; os.makedirs(out + '/ui', exist_ok=True); info = {}
def cut(p, t=16):
    a = cv2.imread(p).astype(np.float32); H, W = a.shape[:2]; bg = np.median(np.r_[a[:12].reshape(-1, 3), a[:, :8].reshape(-1, 3), a[:, -8:].reshape(-1, 3)], 0); a = np.clip(a * (255 / np.maximum(bg, 200)), 0, 255)
    d = 255 - a.min(-1); sat = a.max(-1) - a.min(-1); open_ = (d < t) & (sat < 10); lb, _ = nd.label(open_); ids = set(np.unique(np.r_[lb[0], lb[-1], lb[:, 0], lb[:, -1]])) - {0}; back = np.isin(lb, list(ids)); obj = nd.binary_opening(~back, iterations=1)
    lb, n = nd.label(nd.binary_dilation(obj, iterations=3)); sz = nd.sum(obj, lb, range(1, n + 1)); obj &= np.isin(lb, [i + 1 for i in range(n) if sz[i] > .04 * max(sz)]); obj = nd.binary_fill_holes(obj)
    return a, obj
def alpha(obj): return np.clip(nd.gaussian_filter(nd.binary_erosion(obj, iterations=1).astype(np.float32), 1.0) * 1.15, 0, 1)
def save(f, rgba): cv2.imwrite(f'{out}/ui/{f}.webp', np.clip(rgba, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 88])
for p in sorted(glob.glob(src + '/[pt]_*.png')):
    k = os.path.basename(p)[:-4]
    if k == 't_clean2': continue
    a, obj = cut(p, 4 if 'clean' in p else 16)
    if k[0] == 't':                    # turned objects are symmetric; their cast shadow is not
        hard = obj & ((a.max(-1) - a.min(-1) > 22) | (a.mean(-1) < 110)); Yh, Xh = np.where(hard); m = np.polyfit(Yh, Xh, 1, w=np.ones(len(Yh))); yy, xx = np.mgrid[0:a.shape[0], 0:a.shape[1]]; mir = nd.map_coordinates(obj.astype(np.float32), [yy, 2 * (m[0] * yy + m[1]) - xx], order=1) > .5
        obj &= mir
        if k == 't_base': a, obj = a[::-1], obj[::-1]                                # work with the round end
    y, x = np.where(obj); y0, y1, x0, x1 = max(y.min() - 4, 0), min(y.max() + 5, a.shape[0]), max(x.min() - 4, 0), min(x.max() + 5, a.shape[1]); al = alpha(obj)
    if k[0] == 't' or k == 'p_clean':
        # pull the object's own colour out over the soft edge so no white rim shows
        inside = nd.binary_erosion(obj, iterations=3); i = nd.distance_transform_edt(~inside, return_distances=False, return_indices=True); c = np.where(inside[..., None], a, a[i[0], i[1]]); r = np.dstack([c, al * 255])[y0:y1, x0:x1]
        o = obj[y0:y1, x0:x1]; top = np.where(o[4:10].any(0))[0]; tipx = float(top.mean() / o.shape[1]) if len(top) else .5
        info[k] = dict(asp=round((x1 - x0) / (y1 - y0), 4), an=[round(tipx, 4), .012] if k[0] == 't' else [.5, .5])
        if k[0] == 't': save(k, cv2.resize(r, None, fx=min(1, 1024 / r.shape[0]), fy=min(1, 1024 / r.shape[0]), interpolation=cv2.INTER_AREA)); continue
    r = np.dstack([a, al * 255])[y0:y1, x0:x1]; f = min(1, 360 / r.shape[0]); save(k, cv2.resize(r, None, fx=f, fy=f, interpolation=cv2.INTER_AREA))
if os.path.exists(src + '/t_clean2.png'):          # the pad in the hand, shot on black: brightness is its own matte
    a = cv2.imread(src + '/t_clean2.png').astype(np.float32); m = nd.gaussian_filter(a.mean(-1), 2) > 70; lb, n = nd.label(m); m = nd.binary_fill_holes(lb == 1 + int(np.argmax(nd.sum(m, lb, range(1, n + 1))))); y, x = np.where(m); y0, y1, x0, x1 = y.min() - 3, y.max() + 4, x.min() - 3, x.max() + 4; al = alpha(nd.binary_erosion(m, iterations=2)); i = nd.distance_transform_edt(~nd.binary_erosion(m, iterations=5), return_distances=False, return_indices=True); a = a[i[0], i[1]]
    save('t_clean', np.dstack([np.clip(a * 1.02, 0, 250), al * 255])[y0:y1, x0:x1]); info['t_clean'] = dict(asp=round((x1 - x0) / (y1 - y0), 4), an=[.5, .5])
for p in glob.glob(src + '/x_*.png'):
    k = os.path.basename(p)[:-4]; a = cv2.cvtColor(cv2.imread(p), cv2.COLOR_BGR2GRAY).astype(np.float32); a = a - nd.gaussian_filter(a, 90) ; a = a / (np.percentile(np.abs(a), 97) + 1e-3) * 24 + 234; cv2.imwrite(f'{out}/ui/{k}.webp', cv2.resize(np.clip(a, 0, 255).astype(np.uint8), (320, 320), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 86])
json.dump(info, open(out + '/tools.json', 'w')); print(info)
