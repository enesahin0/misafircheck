"""Cuts the game's sounds out of real recordings (all CC0, from freesound.org; list in src/snd/CREDITS.md).
Use: python sounds.py <folder with the downloads as <id>.mp3> <hamur/src/snd>   needs numpy and ffmpeg"""
import subprocess, sys, os, numpy as np
SRC, OUT = sys.argv[1], sys.argv[2]; R = 44100; mem = {}
def raw(i, dn=False):
    if (i, dn) not in mem:
        f = ['-af', 'afftdn=nr=18:nf=-45'] if dn else []
        mem[i, dn] = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{SRC}/{i}.mp3', *f, '-f', 'f32le', '-ac', '1', '-ar', str(R), '-'], capture_output=True, check=True).stdout, np.float32).astype(float)
    return mem[i, dn]
def band(x, lo=0, hi=20000):
    """soft filter: rolls off smoothly below lo and above hi"""
    n = len(x); X = np.fft.rfft(x, n + R // 4); f = np.fft.rfftfreq(n + R // 4, 1 / R) + 1e-6; return np.fft.irfft(X / np.sqrt(1 + (lo / f) ** 6) / np.sqrt(1 + (f / hi) ** 5))[:n]
def cut(i, a, b, lo=70, hi=9000, pitch=1.0, fin=.003, fout=.08, dn=False, peak=1.0):
    x = raw(i, dn)[int(a * R):int(b * R)]; n = int(len(x) / pitch); x = np.interp(np.arange(n) * pitch, np.arange(len(x)), x); x = band(x, lo, hi)
    if fin < .005: x = x[max(0, int(np.argmax(abs(x) > abs(x).max() * .12)) - int(.0015 * R)):]  # a hit starts at once
    k = max(1, int(fin * R)); x[:k] *= np.linspace(0, 1, k); k = min(len(x), int(fout * R)); x[-k:] *= np.linspace(1, 0, k) ** 2; return x * peak / (abs(x).max() + 1e-9)
def lay(*parts):
    """parts: (sound, loudness, start in seconds)"""
    o = np.zeros(max(int(t * R) + len(x) for x, _, t in parts))
    for x, g, t in parts: s = int(t * R); o[s:s + len(x)] += x * g
    return o
def fall(x, t): return x * np.exp(-np.arange(len(x)) / R / t)
LOUD = dict(coin=-21, till=-20, cutter=-17, door=-20, shut=-17, icing=-23, no=-23, paper=-23, peel=-21, plop=-17, pop=-17, slap=-16, slide=-18, squish=-17, tick=-20, tock=-20, tray=-20, wood=-20, ring=-15, note=-14, oven=-34, rolling=-19, stretch=-20)
def loudest(x):
    """how loud the loudest tenth of a second is for the ear (roughly), in dB"""
    y = band(np.concatenate([x, np.zeros(4410)]), 400, 9000); return 10 * np.log10(np.convolve(y * y, np.ones(4410) / 4410, 'valid').max() + 1e-12)
def save(name, x, q='96k'):
    """every take of a sound gets the same loudness; peaks are rounded off softly"""
    x = x - x.mean(); x = x / (abs(x).max() + 1e-9); t = LOUD[name.rstrip('0123456789')]
    for _ in range(6): x = x * 10 ** ((t - loudest(np.tanh(x / .9) * .9)) / 20)
    x = np.tanh(x / .9) * .9
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '1', '-ar', str(R), '-i', '-', '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', q, f'{OUT}/{name}.mp3'], input=x.astype(np.float32).tobytes(), check=True)
def loop(x, f=.25):
    """folds the tail over the head, so the start and the end meet"""
    k = int(f * R); n = len(x) - k; q = x[:n].copy(); u = np.linspace(0, 1, k); q[:k] = x[:k] * np.sqrt(u) + x[n:] * np.sqrt(1 - u); return q
def even(x, w=.35, amount=.7):
    """takes the biggest ups and downs out of a loop"""
    k = int(w * R); e = np.sqrt(np.convolve(x * x, np.ones(k) / k, 'same')) + 1e-4; return x * (e.mean() / e) ** amount
if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True); body = lambda k, p=1.0: cut(241813, *[(1.44, 1.78), (2.78, 3.1), (4.31, 4.6), (14.86, 15.12)][k], 60, 900, p, fout=.16)
    # dough: real kneading, slime and dough falling on a table; the top end taken off so it is soft, not wet
    knead = [(5.01, 5.16), (6.38, 6.55), (6.65, 6.80), (5.01, 5.16), (6.38, 6.55)]; press = [(.72, .92), (1.65, 1.86), (2.04, 2.26), (7.78, 8.0), (1.17, 1.36)]
    for i in range(5): save(f'squish{i}', lay((cut(612769, *knead[i], 60, 1100, .72 + .05 * i, fout=.09), .85, 0), (cut(794270, *press[i], 150, 3400, .74 + .03 * i, .012, .1, True), .62, .008)))
    for i, (a, b) in enumerate([(6.94, 7.3), (5.52, 5.8), (2.45, 2.75), (4.3, 4.62)]): save(f'peel{i}', cut(794270, a, b, 200, 4200, .85, .01, .12, True))
    for i, (a, b) in enumerate([(1.635, 1.9), (4.595, 4.86), (6.025, 6.3)]): save(f'slap{i}', lay((cut(794272, a, b, 90, 2600, .68, .001, .15), .8, 0), (body(i, .8), .9, .002)))
    g = cut(612769, 15.0, 21.0, 90, 2600, .8, dn=True); w = cut(221089, .15, 2.3, 120, 2000, .62, .1); w = np.concatenate([w, w[::-1], w])[:len(g)]; g = g[:len(w)]
    save('stretch', loop(even(lay((even(g), .9, 0), (even(w), .6, 0)))), '64k')
    # rolling pin: two recordings of real pins
    a = cut(466277, 4.60, 7.12, 60, 3200, .85, dn=True); b = cut(241813, 7.98, 9.9, 60, 2600, .85, dn=True); k = int(.2 * R); a[-k:] *= np.linspace(1, 0, k); b[:k] *= np.linspace(0, 1, k); save('rolling', loop(even(lay((a, 1, 0), (b, 1, len(a) / R - .2)), .3, .8)), '64k')
    # cutter: into the dough, then a touch of metal on the wood
    for i in range(3): save(f'cutter{i}', lay((cut(794270, *press[i], 120, 2600, .9, .004, .1, True), .6, 0), (cut(704935, .835, 1.0, 80, 3500, .82 + .05 * i, fout=.08), .8, .045), (fall(cut([820059, 820062, 820060][i], 0, .5, 500, 7000, 1.5 + .08 * i), .07), .22, .047)))
    for i, t in enumerate((1.81, 7.69, 9.23, 3.53)): save(f'pop{i}', cut(325584, t, t + .14, 120, 6000, 1.0, .001, .07))
    for i, k in enumerate((820059, 820060, 820061, 820062)): save(f'tray{i}', fall(cut(k, 0, .75, 160, 5200, 1.12, .001, .2), .16))
    # oven: the tray goes in, the door, the clockwork, the bell
    save('slide', lay((cut(835789, 5.55, 6.85, 120, 5200, 1, .12, .3), .55, 0), (cut(835789, 8.82, 9.2, 90, 4200, .95, .002, .2), .5, 1.0)))
    save('door', cut(503477, .08, .75, 50, 5000, .95, .003, .3)); save('shut', cut(748764, 4.52, 5.75, 50, 5200, .92, .004, .5))
    for n, t in (('tick', 2.355), ('tock', 2.535)): save(n, lay((cut(468081, t, t + .075, 700, 9000, .8, .001, .04), .75, 0), (cut(878238, 0, .09, 200, 5000, 1.5 if n == 'tick' else 1.2, .001, .06), .5, .002)))
    save('ring', cut(468081, 13.05, 15.4, 300, 8000, .94, .002, .5))
    save('oven', loop(even(cut(659644, 20, 26, 80, 1500, 1, dn=False))), '64k')
    # icing, bowl, paper, wood, kalimba
    for i, (a, b) in enumerate(((.42, .62), (1.95, 2.17))): save(f'icing{i}', cut(846514, a, b, 300, 4200, 1.05, .02, .11))
    for i, p in enumerate((.72, .84, .95)): save(f'plop{i}', lay((cut(414384, .74, .9, 90, 3000, p, .001, .1), .9, 0), (body(i % 4, .9), .35, .01)))
    for i, (a, b) in enumerate(((.60, 1.2), (.40, .85))): save(f'paper{i}', cut(553018, a, b, 250, 5500, 1.1, .05, .25))
    save('wood', lay((cut(878238, 0, .2, 120, 6000, .92, .001, .1), .8, 0), (cut(704935, .835, .95, 80, 2500, 1.1, .001, .08), .4, 0)))
    t = cut(704935, .835, 1.0, 60, 1800, .55, .001, .12); save('no', lay((t, 1, 0), (cut(704935, .835, 1.0, 60, 1500, .46, .001, .14), .9, .13)))
    x = raw(683952)[int(3.75 * R):int(4.75 * R)]; f = np.abs(np.fft.rfft(x * np.hanning(len(x)), 8 * R)); h = np.fft.rfftfreq(8 * R, 1 / R); m = (h > 150) & (h < 2000); f0 = h[m][f[m].argmax()]; print('kalimba', f0); save('note', fall(cut(683952, 3.725, 4.93, 150, 8000, 523.25 / f0, .001, .35), .5))
    # money: single coins, and an old till that opens
    for i, (a, b) in enumerate(((.10, .42), (.86, 1.2), (1.66, 2.0))): save(f'coin{i}', fall(cut(174629, a, b, 400, 8000, .6, .001, .12), .16))
    save('till', lay((cut(584168, 10.5, 11.7, 200, 6500, 1.0, .003, .35), .9, 0), (fall(cut(174629, 5.15, 5.7, 400, 8000, .6, .002, .2), .3), .5, .12)))
