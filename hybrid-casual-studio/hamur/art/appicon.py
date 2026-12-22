"""The app icon: the bitten, winking cookie of the logo on cherry red. python appicon.py  -> icon.png (1024, Android may crop the outer sixth)"""
from logo import *
if __name__=='__main__':
    s=reset(1024,1024,28); light(1.05)
    c=[mat('#f0383a',.45,coat=.4),mat('#d81f27',.45,coat=.4)]
    for i in range(24): a,b=(i*math.pi/12-.13,(i+1)*math.pi/12-.13); slab(c[i%2],Polygon([(0,0),(9*math.cos(a),9*math.sin(a)),(9*math.cos(b),9*math.sin(b))]),-.3,0,0)
    cookieO(0,-.36,1.12,'wink',1,-.12,ICON); cam(4.0,4.0); render('icon.png')
