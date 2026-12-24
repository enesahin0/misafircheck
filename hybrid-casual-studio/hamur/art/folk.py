"""The people of Cookie Street who come back: the same parts and colours for the shop (src/crowd.ts) and for the pictures of the story (tale2.py). python folk.py -> src/folk.json"""
import json,os
A,B,C,D,E_,F,G,H=['#fbd9c3','#f6c8a8','#eeb590','#dfa07a','#c98a62','#a86c48','#855237','#65402c']
def one(age,sex,skin,hair,do,inner,ic,outer=None,oc=None,pat=None,low=('l_pants','#4a4f66'),shoe='#6b4028',ex=(),eyes='#5a3420',brow=None,beard=None,neck=None,freck=0,mood='fair',season=''):
    veil=do=='h_scarf'; o=[[low[0],low[1]]]; o=([['l_bare','#5b4a52' if veil else skin],['l_shoes',shoe],[low[0],low[1]]] if low[0]=='l_skirt' else [[low[0],low[1]],['l_shoes',shoe]])+[['hands',skin]]; L=list(o)
    L.append(['skinv' if veil else 'skinb' if age=='old' else 'skin',skin]); L.append([inner,ic]+([pat] if pat else []))
    if inner=='tee': L.insert(len(o),['arms',skin])
    if 'a_pearl' in ex: L.append(['a_pearl',None])
    if outer: L.append([outer,oc])
    if neck: L.append(['a_scarf',neck])
    L.append(['x_cheek',None])
    if freck: L.append(['x_freck',None])
    if age=='old': L.append(['x_old',None])
    L.append(['*face',None])
    if beard: L.append([beard,hair])
    L.append([do,hair]); top=[[e if isinstance(e,str) else e[0],None if isinstance(e,str) else e[1]] for e in ex if e!='a_pearl']; L+=top
    bk={'h_long':'b_long','h_bun':'b_bun','h_curl':'b_curl','h_curlm':'b_curlm','h_two':'b_two','h_tail':'b_tail','h_scarf':'b_scarf','h_bald':'h_bald','h_bob':'b_hair'}.get(do,'b_short'); hat=[t for t in top if t[0] in ('a_beanie','a_beret','a_straw','a_phones','a_cap')]
    return dict(age=age,sex=sex,eyes=eyes,brows=brow or hair,lash=sex=='f',mood=mood,layers=L,back=(o+[['arms',skin]] if inner=='tee' else o)+[['skinv' if veil else 'b_head',skin],[inner if inner=='tee' and not outer else 'b_torso',oc or ic]+([pat] if pat and not outer else []),[bk,hair]]+hat)
# people from everywhere: fair and dark, blond, ginger, brown and black hair
FOLK=dict(
 mia=one('kid','f',A,'#f0c56a','h_two','knit','#4f9ec4',pat='#fff6e6',low=('l_skirt','#ef7fa4'),shoe='#e8505b',freck=1,mood='kind',eyes='#3f7fc0',brow='#b98a45'),
 max=one('kid','m',A,'#d8692c','h_curlm','knit','#58b368',pat='#fff6e6',low=('l_pants','#46648f'),shoe='#e8505b',freck=1,mood='kind',eyes='#4f8f4c',brow='#a84f22'),
 henry=one('adult','m',B,'#c99a52','h_crop','shirt','#cfe4f7','denim','#4a78c2',low=('l_pants','#39506e'),ex=(['a_cap','#4a78c2'],),eyes='#3f7fc0',brow='#9c7434',mood='fair'),
 rose=one('old','f',A,'#efeae4','h_bun','blouse','#ef7fae','cardi','#7fbf8a',low=('l_skirt','#8f6bb8'),shoe='#7a3b30',ex=(['a_round','#c8963c'],),eyes='#4f8f4c',mood='kind',brow='#cfc6bc'),
 ben=one('adult','m',B,'#a8642c','h_short','shirt','#e8505b',low=('l_pants','#4a6da0'),shoe='#a8682c',beard='f_beard',eyes='#4f8f4c',mood='fair'),
 anna=one('old','f',C,'#d9d4d0','h_curl','knit','#f1c27a','cardi','#d9606e',low=('l_skirt','#5b6fa8'),ex=('a_pearl',),mood='kind',brow='#b9b2ac'),
 walter=one('old','m',A,'#f4efe8','h_short','knit','#5d7f9c','coat','#a8875c',low=('l_pants','#5b6070'),ex=(['a_beret','#6e7f8e'],),beard='f_must',eyes='#3f7fc0',mood='haggler',brow='#dcd5cc'),
 arthur=one('old','m',B,'#efeae4','h_bald','shirt','#fbf3e4','cardi','#4f7f6e',low=('l_pants','#7a6a55'),ex=(['a_square','#3a2a26'],),beard='f_beard',mood='fair',brow='#cfc6bc'),
 zoe=one('kid','f',F,'#2b1a14','h_tail','knit','#ffc93e',pat='#fffaf0',low=('l_skirt','#8f6bb8'),shoe='#4a90d9',mood='kind'),
 ruby=one('young','f',A,'#c9502a','h_long','knit','#8f6bb8',low=('l_pants','#46648f'),shoe='#3a3f52',ex=(['a_band','#ffc93e'],),eyes='#4f8f4c',freck=1,mood='kind',brow='#a0401f'),
 miles=one('young','m',G,'#2b1a14','h_curlm','tee','#ffb52e',low=('l_pants','#4a4f66'),shoe='#f4ede2',ex=(['a_phones','#e8505b'],),mood='fair'),
 lin=one('adult','f',A,'#241a1c','h_bob','blouse','#ff9fb8','cardi','#5aa7b8',low=('l_skirt','#3b5b85'),shoe='#e8505b',ex=(['a_round','#3a2a26'],),mood='fair'),
 amara=one('adult','f',G,'#2b1a14','h_curl','shirt','#7fd0c8','coat','#f7fafc',low=('l_pants','#2f8f97'),shoe='#f4ede2',ex=('a_ear',),mood='picky'),
 sky=one('young','f',B,'#53bfa8','h_bob','shirt','#ffc93e',low=('l_pants','#8fb0d6'),shoe='#e8505b',ex=(['a_flower','#ff8fb4'],),brow='#7a5a3a',eyes='#3f7fc0',mood='kind'))
if __name__=='__main__':
    p=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','folk.json'); json.dump({k:v for k,v in FOLK.items()},open(p,'w'),separators=(',',':')); print(len(FOLK))
