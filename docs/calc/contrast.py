# WCAG 2.x contrast ratio for colour pairs taken from lib/theme/anatolia_palette.dart and widget code.
def lin(c):
    c = c/255
    return c/12.92 if c <= 0.03928 else ((c+0.055)/1.055)**2.4
def lum(h):
    h = h.lstrip('#'); r,g,b = (int(h[i:i+2],16) for i in (0,2,4))
    return 0.2126*lin(r)+0.7152*lin(g)+0.0722*lin(b)
def cr(a,b):
    la,lb = lum(a),lum(b)
    if la<lb: la,lb = lb,la
    return (la+0.05)/(lb+0.05)

P = dict(outline='#2E160B', woodDeep='#5E3219', woodMain='#8B5228', woodHoney='#B87032',
         parchmentCard='#F9EED2', ivoryBright='#FFF9EB', goldBright='#FFCC29', goldAmber='#E59B24',
         goldDeep='#A86414', emeraldBright='#22B85B', emeraldDeep='#137A3B', coralHeart='#EB4E4E',
         coralDeep='#A82B2B', seaTurquoise='#2DB6C9', seaDeep='#197A8C', steelMid='#7D8B99',
         plumBright='#9C52B8', plumDeep='#5D2A73', meadowGreen='#47B342')
tabs = dict(HAN='#4A1C14', ZANAAT='#1F381D', KARAKTER='#401018', PAZAR='#54350A', HARITA='#5E3219')

pairs = [
 ('Metin: outline / parchmentCard (balon metni)', 'outline','parchmentCard', 14),
 ('Metin: woodMain / parchmentCard (offline alt başlık, 12 dp)', 'woodMain','parchmentCard', 12),
 ('Metin: woodMain / ivoryBright (ayar alt başlığı, 10,5 dp)', 'woodMain','ivoryBright', 10.5),
 ('Metin: woodDeep / parchmentCard (etiket, 11,5 dp)', 'woodDeep','parchmentCard', 11.5),
 ('Etiket/Toast: ivoryBright / emeraldBright', 'ivoryBright','emeraldBright', 13),
 ('Etiket/Toast: ivoryBright / coralHeart', 'ivoryBright','coralHeart', 13),
 ('Etiket/Toast: ivoryBright / goldAmber', 'ivoryBright','goldAmber', 13),
 ('Etiket/Toast: ivoryBright / seaDeep', 'ivoryBright','seaDeep', 13),
 ('Etiket/Toast: ivoryBright / plumBright', 'ivoryBright','plumBright', 13),
 ('Etiket/Toast: ivoryBright / coralDeep', 'ivoryBright','coralDeep', 13),
 ('Etiket (miniTag): ivoryBright / goldDeep', 'ivoryBright','goldDeep', 11),
 ('Etiket (miniTag): ivoryBright / emeraldDeep', 'ivoryBright','emeraldDeep', 11),
 ('Etiket (miniTag): ivoryBright / seaDeep', 'ivoryBright','seaDeep', 11),
 ('Düğme: ivoryBright / steelMid (KAPALI)', 'ivoryBright','steelMid', 11),
 ('Düğme: ivoryBright / woodHoney (pasif hız düğmesi)', 'ivoryBright','woodHoney', 11.5),
 ('Üst çubuk: goldBright / woodDeep (başlık)', 'goldBright','woodDeep', 15),
]
print(f"{'Çift':62s} {'Oran':>6s}  4,5:1  3:1")
for name,a,b,sz in pairs:
    r = cr(P[a],P[b]); print(f"{name:62s} {r:6.2f}  {'OK ' if r>=4.5 else 'YOK'}   {'OK' if r>=3 else 'YOK'}")
print()
for t,bg in tabs.items():
    print(f"ivoryBright / {t} outerBackdrop {bg}: {cr(P['ivoryBright'],bg):.2f}   goldBright / same: {cr(P['goldBright'],bg):.2f}")
# Red/green pair separation for colour-blind note: luminance of coralHeart vs emeraldBright
print('\nLuminance coralHeart %.3f vs emeraldBright %.3f (ratio %.2f)' % (lum(P['coralHeart']), lum(P['emeraldBright']), cr(P['coralHeart'],P['emeraldBright'])))
print('Luminance coralDeep %.3f vs emeraldDeep %.3f (ratio %.2f)' % (lum(P['coralDeep']), lum(P['emeraldDeep']), cr(P['coralDeep'],P['emeraldDeep'])))
