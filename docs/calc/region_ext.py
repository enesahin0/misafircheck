"""Bölge/DLC palet uzantısı önerileri (OKLCH -> sRGB, gamut denetimli). Kullanım: python3 -I region_ext.py"""
import numpy as np
def lin2srgb(x): return np.where(x <= 0.0031308, 12.92*x, 1.055*np.power(np.clip(x,0,None), 1/2.4)-0.055)
def from_oklch(L, C, h):
    a, b = C*np.cos(np.radians(h)), C*np.sin(np.radians(h))
    l_ = L + 0.3963377774*a + 0.2158037573*b; m_ = L - 0.1055613458*a - 0.0638541728*b; s_ = L - 0.0894841775*a - 1.2914855480*b
    l, m, s = l_**3, m_**3, s_**3
    rgb = lin2srgb(np.array([4.0767416621*l - 3.3077115913*m + 0.2309699292*s, -1.2684380046*l + 2.6097574011*m - 0.3413193965*s, -0.0041960863*l - 0.7034186147*m + 1.7076147010*s]))
    ok = bool(((rgb >= -0.002) & (rgb <= 1.002)).all())
    return '#%02X%02X%02X' % tuple(np.clip(np.round(rgb*255), 0, 255).astype(int)), ok
sets = {
 'KARADENIZ': [('SIS_ACIK',.78,.030,195),('SIS_ORTA',.62,.040,195),('CAM_YOSUN',.42,.080,160),('CAM_DERIN',.28,.050,175),('ISLAK_TAS',.45,.020,230)],
 'KIZIL_KRATER': [('BAZALT_KOYU',.30,.015,270),('BAZALT_ORTA',.48,.020,270),('METEOR_TURKUAZ',.78,.130,195),('METEOR_CEKIRDEK',.93,.050,190),('KRATER_KIZIL',.45,.130,28),('GOK_MOR',.35,.080,300)],
 'SAHMARAN': [('ZUMRUT_PUL',.60,.130,160),('ZUMRUT_KOYU',.35,.070,165),('KRISTAL',.85,.100,170),('MANTAR_ISIK',.80,.130,130),('MAGARA_KAHVE',.30,.035,60)],
 'ISTANBUL_HAYALET': [('SARNIC_SU',.30,.050,205),('HALIC_SIS',.62,.030,250),('YAGMUR_MAVI',.45,.060,250),('ISLAK_KALDIRIM',.38,.020,260)],
}
for k, items in sets.items():
    out = [(n,)+from_oklch(L,C,h) for n,L,C,h in items]
    print(k, '  '.join(f'{n} {hx}{"" if ok else " (GAMUT DIŞI)"}' for n,hx,ok in out))
