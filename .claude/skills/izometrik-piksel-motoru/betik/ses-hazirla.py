#!/usr/bin/env python3
"""Gerçek ses kayıtlarını indirir, keser, dengeler: karli-kavsak/ses/*.mp3 ve ses/KAYNAKLAR.md
Kullanım: ses-hazirla.py INDIRME_KLASORU CIKIS_KLASORU [ad ...]   (ffmpeg gerekir)
Yalnız CC0 kaynak eklenir. B: bigsoundbank.com numarası, O: opengameart.org dosyası (zip içi yol '!' ile)."""
import subprocess, sys, os, zipfile, urllib.parse
B = lambda n: ('B', n)
O = lambda f: ('O', f)
F = lambda f: ('F', f)  # Freesound önizlemesi: 'ses_kullanıcı' numaraları. Yalnız sayfasında CC0 yazan kayıt alınır
BANG, KIR, SCR = '25-CC0-bang-sfx.zip!', 'sfx_breaking_and_falling.zip!', 'slightscreams.7z!'
# ad: ([(kaynak, başlangıç, süre, dB, ek süzgeç, gecikme ms)], ortalama ya da tepe hedefi)
D = {  # döngüler: kesintisiz dönsün diye motor.ses uçlarını birbirine karıştırır
 'motor_benzin': [(B('0966'), 9, 7)], 'motor_dizel': [(B('0967'), 12, 7)], 'motor_kamyon': [(B('1145'), 8, 7)], 'motor_delik': [(B('0675'), 43.1, 2.9)],
 'yol_asfalt': [(B('0505'), 6, 12)], 'yol_toprak': [(B('1284'), 9.5, 7.5)], 'ates': [(B('0988'), 4, 14)], 'cesme': [(B('0913'), 10, 12)], 'dalga': [(B('1447'), 0, 16)],
 'ruzgar': [(B('0146'), 37, 18, 0, 'lowpass=2400')], 'kir_gunduz': [(B('1911'), 10, 16)], 'kus_aksam': [(B('1859'), 28, 18)], 'gece': [(B('1880'), 0, 16)],
 'kalabalik': [(B('0684'), 2, 14, 0, 'lowpass=1500')], 'tavuk': [(B('0282'), 9, 8)], 'alev': [(B('0930'), 8, 3)], 'siren': [(B('2731'), 40, 8.2)],
 'yagmur': [(B('1019'), 2, 16)], 'cark': [(B('2768'), 20, 14)], 'oyun': [(B('0370'), 3, 20)],
 'florasan': [(B('2120'), 1, 8)], 'direk_ruzgar': [(B('2443'), 8, 20)], 'hortum': [(B('0702'), 10, 12)],  # rüzgârda uğuldayan direkler
 'loko': [(B('0369'), 5, 14)], 'ray': [(B('0900'), 5, 9)], 'deniz': [(B('0698'), 20, 18)], 'deniz_sakin': [(B('0915'), 30, 18)], 'marti': [(B('2573'), 10, 20)], 'gemi': [(B('0695'), 20, 14)], 'pat_pat': [(B('0586'), 3, 16)],
 'kaynak': [(B('0950'), 4, 12, 0, 'dynaudnorm=f=150:g=5')], 'taslama': [(B('1118'), 6, 12)], 'saat': [(B('1567'), 2, 14)], 'havalandirma': [(B('0032'), .6, 7)], 'kizartma': [(B('0145'), .3, 4.6)], 'yagmur_sac': [(B('1291'), 10, 18)], 'soba': [(B('0933'), 20, 18, 0, 'dynaudnorm=f=150:g=5')],
 # dinlenme tesisi: cırcır böcekleri, çay başı sohbeti, çatal bıçak, sünger, su damlası, neon, uzak yol, soluyan köpek
 'agac_ruzgar': [(B('0904'), 30, 18)], 'radyo': [(B('2512'), .5, 6)],
 'circir': [(B('1020'), 0, 12)], 'bocek': [(B('3090'), 0, 16)], 'sohbet': [(B('3094'), 24, 20, 0, 'highpass=160,lowpass=2100')], 'catal': [(B('1193'), 44, 17, 0, 'dynaudnorm=f=200:g=7')], 'sunger': [(B('0778'), 0, 9)],
 'damla': [(B('1384'), 3, 16)], 'neon': [(B('2118'), .5, 8)], 'otoyol': [(B('0122'), 8, 18, 0, 'lowpass=1100')], 'nefes': [(B('1547'), 3, 11)],
 # kamp: kaynayan çaydanlık, göl kurbağaları, sabah kuşları
 'solu': [(F('181767_3153523'), 3, 16)], 'cingirak': [(F('402638_2978349'), 1, 24)], 'dortnal': [(F('165532_1799601'), .2, 10.6)],
 'kaynar': [(B('0149'), .5, 11)], 'kurbaga': [(B('0998'), 20, 20)], 'sabah_kus': [(B('0999'), 30, 20)],
 'cadir_yagmur': [(B('0820'), 100, 20)], 'tipi': [(B('0147'), 44, 24, 0, 'lowpass=3400')], 'bez_ruzgar': [(B('1632'), 98, 20)], 'testere': [(B('0559'), 4, 7)],  # çadır bezine yağmur, uğuldayan tipi, rüzgârda çırpan bez, el testeresi
 'gicirti': [(B('3323'), 1, 16)], 'horultu': [(B('0170'), 4, 24)], 'salon': [(B('2562'), 60, 18, 0, 'lowpass=2600')],
}
T = {  # tek seslikler
 'sifon': [(B('0838'), 0, 5)], # havalı fren: önce kısa "hşş", sonra uzun "hşşşş"; altında valfin tok vuruşu
 'hava_fren': [(F('454420_612689'), 4.3, 3.6, 0, 'afade=t=in:d=0.05,afade=t=out:st=1.5:d=2')], 'hava_kapi': [(F('454420_612689'), 10.9, 1.7, 0, 'afade=t=out:st=0.9:d=0.8')],
 'havla1': [(B('2954'), 0, 2.3)], 'havla2': [(B('2353'), .6, 2.4)], 'havla3': [(B('0288'), .9, 2.6)], 'havla4': [(B('2954'), 7.8, 1.6)], 'havla5': [(B('2353'), 5, 1.4)], 'adim1': [(B('3216'), 2.24, .5)], 'adim2': [(B('3216'), 3, .5)], 'adim3': [(B('3216'), 4.28, .5)], 'adim4': [(B('3216'), 5.08, .5)],
 'cakmak': [(B('2131'), 0, .7)], 'oksuruk1': [(B('2181'), 0, .98)], 'oksuruk2': [(B('2189'), 0, 1.4)], 'para': [(B('0339'), 0, .8)],
 'silecek': [(B('3111'), 2.36, 1.5)],  # bir gidiş bir geliş; oyundaki silişle aynı anda çalınır
 'korna1': [(B('0258'), 0, 1.6)], 'korna2': [(B('0257'), 0, .6)], 'korna3': [(B('0969'), 0, 2)], 'korna_kamyon': [(B('2721'), 0, 1.4)],
 'fren1': [(B('2368'), 0, 2.2)], 'fren2': [(B('2369'), 0, 2.2)], 'fren3': [(B('2371'), 4.4, 2.2)],
 'kapi_ac': [(B('0971'), 1.9, 1.2)], 'kapi_kapa': [(B('0971'), 3.9, 1.1)], 'mars': [(B('0966'), 2.4, 2.2)], 'mars_zor': [(B('0872'), 6.4, 5.4)],
 'carpma1': [(O(KIR + 'bfh1_metal_falling_02.ogg'), 0, 1.2, 0), (B('0119'), 0, .5, 2, 'asetrate=30000,aresample=44100'), (B('1777'), 0, 1.6, -9, 'lowpass=3000'), (B('0771'), 0, .8, -5, '', 70), (O(BANG + 'bang_03.ogg'), 0, 1, -2, 'lowpass=900')],
 'carpma2': [(O(KIR + 'bfh1_metal_hit_02.ogg'), 0, 1, 0), (B('0119'), 0, .5, 3, 'asetrate=27000,aresample=44100'), (B('1774'), 0, 1.6, -11, 'lowpass=2600'), (O('glass_breaking.wav'), 0, 1.3, -6, '', 50), (O(BANG + 'bang_09.ogg'), 0, 1, -2, 'lowpass=800')],
 'tak1': [(O(KIR + 'bfh1_metal_hit_04.ogg'), 0, .8)], 'tak2': [(O(KIR + 'bfh1_metal_falling_03.ogg'), 0, 1)], 'tak3': [(B('0119'), 0, .5)], 'tahta': [(O(KIR + 'bfh1_wood_breaking_02.ogg'), 0, 1), (B('1300'), 0, 1, -3)],
 'cam': [(O('glass_breaking.wav'), 0, 1.3), (B('0771'), 6, 1, -4, '', 60)],
 'patlama': [(O(BANG + 'fw_04.ogg'), 0, 2.4, 0, 'asetrate=26000,aresample=44100'), (O('Chunky%20Explosion.mp3'), 0, 5.4, 0), (B('3113'), 0, 5, -5, 'lowpass=700', 350)],
 'su_buyuk': [(B('1521'), 0, 3, 0), (B('1520'), 0, 3, -4, 'asetrate=30000,aresample=44100', 60)], 'su_kucuk': [(B('1519'), 0, 1.4)],
 'karga1': [(B('3464'), 0, 1.6)], 'karga2': [(B('3463'), 0, 1.4)], 'kanat': [(B('1067'), 7.5, 2.6)],
 'kopek1': [(B('2954'), 0, .9)], 'kopek2': [(B('2954'), 8, .8)], 'kopek3': [(B('2353'), 0, 1.3)], 'horoz': [(B('0440'), 0, 2.2)], 'tavuk_kac': [(B('1040'), 5, 1.1)],
 'koyun1': [(B('2344'), 0, 1)], 'koyun2': [(B('2348'), 0, 1)], 'koyun3': [(B('2349'), 0, 1)], 'at': [(B('0284'), 0, 1.8)],
 'saskin': [(B('3534'), 0, 1.6)], 'cocuk': [(B('1681'), 0, 1.8)], 'adam1': [(O(SCR + 'slightscream-10.flac'), 0, .8)], 'adam2': [(O(SCR + 'slightscream-14.flac'), 0, .7)], 'adam3': [(O(SCR + 'slightscream-15.flac'), 0, .9)],
 'gok1': [(B('2718'), 0, 12)], 'gok2': [(B('3115'), 0, 12)], 'zar1': [(B('0581'), 4, .9)], 'zar2': [(B('0582'), 4.7, 1)], 'top1': [(B('1044'), 2.1, .5)], 'top2': [(B('1045'), 2.9, .5)],
 'kedi1': [(B('0098'), 0, .8)], 'kedi2': [(B('0903'), 2.4, .9)], 'supurge': [(B('0163'), 5.8, 1.7)], 'kepenk': [(B('0918'), 4, 2.6)], 'can': [(B('0830'), 14.85, 2.6)], 'bisiklet': [(B('1042'), 0, 1.4)], 'ordek': [(B('0276'), .1, 2)], 'ors': [(B('3589'), 13, 1.4)], 'bardak': [(B('0410'), 0, 1.5)],
 'tren_duduk': [(B('2846'), 0, 4)], 'tren_buhar': [(B('0228'), 0, 5)], 'tren_buhar2': [(B('0227'), 0, 3.6)], 'tren_kapi': [(B('3343'), 0, 2.4)], 'vapur_dudugu': [(B('0262'), 0, 6)], 'sis_dudugu': [(B('1048'), 0, 3.4)], 'ambulans': [(B('1463'), 2, 7)],
 'cay_doldur': [(B('1155'), 1, 4.2)], 'karistir1': [(B('0410'), 5.5, 2)], 'karistir2': [(B('0410'), 24.3, 2.2)], 'karistir3': [(B('0410'), 14.6, 1.8)], 'neon_tik': [(B('2144'), 0, 1)], 'kopek_uzak': [(B('2352'), 0, 5.6, 0, 'lowpass=1500')], 'bardak_koy': [(B('1205'), 6.1, 1.2)],
 'yuru1': [(B('1117'), 71.78, .42)], 'yuru2': [(B('1117'), 45.94, .42)], 'yuru3': [(B('1117'), 19.64, .42)], 'yuru4': [(B('1117'), 82.86, .42)], 'yuru5': [(B('1117'), 76.26, .42)], 'yuru6': [(B('1117'), 43.54, .42)],
 'cekic': [(B('0005'), 1, 2.4)], 'bijon': [(B('0964'), 1, 1.8)], 'kepenk_in': [(B('2475'), .4, 7)], 'anons': [(B('0088'), 0, 3)], 'dukkan_can': [(B('3588'), 0, 2.4)], 'korna_otobus': [(B('3594'), 0, 1.6)], 'zincir': [(B('0359'), 0, 2.6)], 'bavul': [(B('0802'), 1, 1.6)], 'iskele': [(B('1841'), 0, 1)],
 'baykus1': [(B('1764'), 0, 2.4)], 'baykus2': [(B('1763'), 0, 2.2)], 'fermuar': [(B('0014'), 1.35, 1.1)], 'makara': [(B('1435'), .3, 1.7)], 'deklansor': [(B('0011'), 1.1, .9)], 'bicak1': [(B('2068'), 4.1, .5)], 'bicak2': [(B('2068'), 5.2, .5)], 'kumas': [(B('0013'), 1.8, 2.4)], 'isir': [(B('1114'), .2, 1)],
 'ot1': [(B('1253'), 12.8, .45)], 'ot2': [(B('1253'), 14.5, .45)], 'ot3': [(B('1253'), 19.45, .45)], 'ot4': [(B('1253'), 22.55, .45)], 'cizirti': [(B('1695'), 0, 2)], 'surgu_ac': [(B('1510'), 0, 2.3)], 'surgu_kapa': [(B('1511'), 0, 1.8)],
 'balta': [(B('1588'), 0, .3, 0, 'asetrate=27000,aresample=44100'), (B('1300'), .1, .4, -4)], 'dal1': [(B('1299'), 1.05, .4)], 'dal2': [(B('1299'), 3.65, .5)], 'agac_gicir': [(B('1051'), 4, 2.6)], 'su_adim1': [(B('1532'), 0, .8)], 'su_adim2': [(B('1533'), 0, .8)],
 'kar1': [(B('3363'), 3.94, .42)], 'kar2': [(B('3363'), 5.7, .42)], 'kar3': [(B('3363'), 14.94, .42)], 'kar4': [(B('3363'), 16.66, .42)], 'kar5': [(B('3363'), 20.06, .42)], 'kar6': [(B('3363'), 27.62, .42)], 'kurek1': [(B('1305'), 24.4, 1.2)], 'kurek2': [(B('1305'), 54.25, 1.2)], 'sayfa': [(B('2210'), 0, 1.2)],
 # kamp gecesi: uzakta uluyan kurt, hırlama, yaban domuzu, av tüfeği ve sürgüsü
 'kurt1': [(F('500646_339183'), 1.6, 9.8, 0, 'afade=t=out:st=8.6:d=1.2')], 'kurt2': [(F('500646_339183'), 29, 9.6, 0, 'afade=t=out:st=8.2:d=1.4')], 'hirla1': [(F('122183_71257'), 7.6, 2.2)], 'hirla2': [(F('122183_71257'), 12.6, 2.6)], 'domuz1': [(B('1659'), .5, 1.6)], 'domuz2': [(B('1659'), 3.6, 2.4)], 'tufek': [(B('0397'), .9, 2.3)], 'surgu': [(F('267895_4174990'), .95, 1.5)],
 # kamp yoldaşı ve sürprizler: inleyen köpek, turna, at, ayı, balon alevi, uzaktan tren
 'inilti1': [(F('462660_9159316'), .4, .9)], 'inilti2': [(F('462660_9159316'), 1.45, 2)], 'turna1': [(F('548491_2762515'), 3.8, 2.6, 0, 'afade=t=out:st=1.8:d=0.8')], 'turna2': [(F('548491_2762515'), 34.6, 2.6, 0, 'afade=t=out:st=1.8:d=0.8')], 'kisne': [(F('437111_2524442'), .4, 1)], 'at_solu': [(F('437111_2524442'), 6.1, .9)], 'ayi1': [(F('519599_7143328'), 9.1, 4.9)], 'ayi2': [(F('519599_7143328'), 24.2, 5)], 'balon': [(F('778358_6921828'), 12.7, 5, 0, 'afade=t=out:st=4.2:d=0.8')], 'tren_uzak': [(F('332072_1050391'), 4.6, 15.4, 0, 'afade=t=out:st=13.6:d=1.8')],
 'geri_bip': [(B('1298'), 0, 4)], 'bip': [(B('1616'), 0, .5)], 'oto_kapi': [(B('1803'), 0, 3.6)], 'fis': [(B('3264'), 0, 1.2)], 'bebek': [(B('0233'), 4, 3.4)], 'kaynak_kisa': [(B('0952'), .4, 1.6, 0, 'dynaudnorm=f=150:g=5')], 'oksuruk3': [(B('0654'), 0, 1.4)], 'halat': [(B('0554'), 3, 1.6)],
}
def bul(src, K):
    k, a = src; kap, _, ic = a.partition('!'); f = os.path.join(K, (a + '.mp3') if k in 'BF' else kap)
    if not os.path.exists(f):
        subprocess.run(['curl', '-sfL', '-o', f, 'https://bigsoundbank.com/UPLOAD/mp3/' + a + '.mp3' if k == 'B' else f'https://cdn.freesound.org/previews/{int(a.split("_")[0]) // 1000}/{a}-hq.mp3' if k == 'F' else 'https://opengameart.org/sites/default/files/' + kap], check=True)
    if not ic: return f
    h = os.path.join(K, 'x_' + kap.rsplit('.', 1)[0])
    if not os.path.isdir(h):
        os.makedirs(h)
        if kap.endswith('.zip'): zipfile.ZipFile(f).extractall(h)
        else: import py7zr; py7zr.SevenZipFile(f).extractall(h)
    return next(os.path.join(r, ic) for r, _, L in os.walk(h) if ic in L)
def olc(f):
    s = subprocess.run(['ffmpeg', '-i', f, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return [float(s.split(k + ': ')[1].split(' dB')[0]) for k in ('mean_volume', 'max_volume')]
def yap(ad, L, dongu, K, C):
    a, s = ['ffmpeg', '-v', 'error', '-y'], []
    for i, p in enumerate(L):
        src, t0, d, db, sz, gec = (list(p) + [0, '', 0][len(p) - 3:])[:6]
        a += ['-ss', str(t0), '-t', str(d), '-i', bul(src, K)]; f = 'aformat=sample_rates=44100:channel_layouts=mono'
        if not dongu: f += ',silenceremove=start_periods=1:start_threshold=-45dB'
        s.append(f'[{i}]{f}{"," + sz if sz else ""},loudnorm=I=-16:TP=-1.5,aresample=44100,volume={db}dB,adelay={gec}[a{i}]' if len(L) > 1 else f'[{i}]{f}{"," + sz if sz else ""}[a{i}]')
    t = f'{C}/_{ad}.wav'; s.append(''.join(f'[a{i}]' for i in range(len(L))) + f'amix=inputs={len(L)}:normalize=0[o]'); subprocess.run(a + ['-filter_complex', ';'.join(s), '-map', '[o]', t], check=True)
    ort, tepe = olc(t); kaz = min(-20 - ort, -2 - tepe + (8 if dongu else 0)) if dongu else -1.5 - tepe
    son = f'volume={kaz}dB,alimiter=limit=0.84:level=0' + ('' if dongu else ',areverse,afade=d=0.12,areverse')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', t, '-af', son, '-ar', '32000', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '56k' if dongu else '64k', '-map_metadata', '-1', f'{C}/{ad}.mp3'], check=True); os.remove(t)
if __name__ == '__main__':
    K, C, sec = sys.argv[1], sys.argv[2], sys.argv[3:]; os.makedirs(C, exist_ok=True); os.makedirs(K, exist_ok=True); H = {**D, **T}
    from concurrent.futures import ThreadPoolExecutor as P
    for L in ([H[a] for a in sec] or H.values()):
        for p in L: bul(p[0], K)
    with P(4) as p: list(p.map(lambda ad: yap(ad, H[ad], ad in D, K, C), sec or H))
    with open(f'{C}/KAYNAKLAR.md', 'w') as f:
        f.write('# Seslerin kaynağı\n\nHepsi gerçek kayıt ve hepsi CC0 (kamu malı): ticari kullanım, değiştirme ve dağıtma serbest, isim vermek zorunlu değil.\n\n- **BigSoundBank**, kaydeden Joseph Sardin: https://bigsoundbank.com/licenses.html\n- **OpenGameArt**: rubberduck (75 CC0 breaking / falling / hit sfx, 25 CC0 bang / firework SFX), Till Behrend (Glass Break), Joth (Chunky Explosion), qubodup (15 vocal male strain sounds)\n- **Freesound**, CC0: kyles (bus coach ext pull up brake air release idle) https://freesound.org/s/454420/\n\nDosyaları yeniden üretmek için: `betik/ses-hazirla.py` (skill klasöründe).\n\n| Dosya | Kayıtlar |\n|---|---|\n')
        for ad, L in H.items(): f.write(f'| `{ad}.mp3` | ' + ', '.join(('BigSoundBank ' + p[0][1]) if p[0][0] == 'B' else ('Freesound ' + p[0][1].split('_')[0]) if p[0][0] == 'F' else 'OpenGameArt ' + urllib.parse.unquote(p[0][1].split('!')[-1]) for p in L) + ' |\n')
