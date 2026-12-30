"""Paints the wall, the rail and what hangs from it in the experience section.

    python tools/kitchen-painting/order_wall.py           everything
    python tools/kitchen-painting/order_wall.py wall rail only the ones named

Pictures are saved in assets/experience/. The lantern needs a Japanese font that
comes with Windows.
"""
import sys, math, numpy as np
from pathlib import Path
from PIL import ImageFont
from brush import *
OUT=Path(__file__).resolve().parents[2]/'assets'/'experience'
STEEL='#8d8478'; WOOD='#a4653a'
def lay(p,q,c,ink=3.6,**kw): p.shadow(p.mask(q),4,7,6,.42); return p.thing(q,c,ink,.8,**kw)
def turn(q,cx,cy,a): c,s=math.cos(a),math.sin(a); return [(cx+x*c-y*s,cy+x*s+y*c) for x,y in q]

def wall():
    p=Paint(1920,1300,1,41,'#5b3222'); r=p.R; x=-20; i=0
    while x<1920:                                                   # upright boards
        w=[112,128,104,120,134][i%5]; t=r.normal(0,.06); q=[(x,-9),(x+w,-9),(x+w,1309),(x,1309)]
        p.fill(p.mask(q),tuple(int(v*(1+t)) for v in (100,56,38)),shade=.05,mottle=.1,brush=p.strokeV,brushamt=.15,depth=8)
        p.line([(x,-9),(x,1309)],4.5,(44,20,14),.9,1.2); p.line([(x+4,-9),(x+4,1309)],2,(158,96,64),.34,1.2)
        for _ in range(4): a=x+r.uniform(18,w-14); b=r.uniform(0,1000); l=r.uniform(120,320); p.line(cr([(a,b),(a+r.normal(0,4),b+l*.5),(a+r.normal(0,3),b+l)],False),1.8,(58,28,19),.45)
        if i%3==1: a,b=x+w*.5,r.uniform(200,1100); [p.line(ell(a,b,4+3*z,11+6*z),1.8,(54,26,18),.5,1) for z in range(3)]
        x+=w; i+=1
    p.glow(960,430,1000,640,(255,186,104),.30,1.4); p.save(str(OUT/'wall.webp'),72,True)
def rail():
    p=Paint(1920,64,1.5,43); bar=p.wob([(-20,22),(1940,22),(1940,41),(-20,41)],.5,wave=90); p.shadow(p.mask(bar),0,11,5,.5)
    p.fill(p.mask(bar),STEEL,shade=.5,mottle=.1,depth=7,brush=p.strokeH,brushamt=.14); p.ink(bar,3.8); p.shine([(-10,27),(1930,27)],2.6,.5)
    for x in (52,560,1360,1868): lay(p,rr(x-15,10,30,43,8),'#6b4a38',3.6,shade=.3); [p.thing(ell(x,y,3.6,3.6),'#d79f43',2,.2) for y in (18,45)]
    p.save(str(OUT/'rail.webp'),82)
def hook(p,x,y=22,l=26): p.line(cr([(x-7,y-16),(x,y-23),(x+7,y-15),(x+4,y),(x,y+l)],False),5,(66,50,44),1,.2)
def pans():
    p=Paint(340,430,2,47)
    x=52; hook(p,x); lay(p,rr(x-6,44,12,150,5),WOOD,3.4,shade=.3); p.thing(ell(x,54,3,3),'#4a281b',0,.1); p.line([(x,192),(x,238)],7,(90,78,70),1,.2)      # ladle
    lay(p,cr([(x-34,236),(x+34,236),(x+30,262),(x+14,280),(x-14,280),(x-30,262)]),'#a39a8c',4,shade=.42); p.thing(ell(x,237,34,8),'#6f665c',3,.4,shade=.2); p.shine(cr([(x-22,250),(x-18,264),(x-9,271)],False),4.5,.5)
    x=134; hook(p,x); lay(p,rr(x-6,44,12,122,5),WOOD,3.4,shade=.3); p.thing(ell(x,54,3,3),'#4a281b',0,.1); p.line([(x,164),(x,206)],7,(90,78,70),1,.2)     # turner
    lay(p,cr([(x-19,206),(x+19,206),(x+27,284),(x+22,292),(x-22,292),(x-27,284)]),'#a39a8c',4,shade=.36); [p.thing(rr(x+d-3,224,6,46,3),'#4b2a1f',1.6,.3,shade=.1) for d in (-12,0,12)]
    x=244; hook(p,x); lay(p,cr([(x-8,44),(x+8,44),(x+9,150),(x-9,150)],n=3),WOOD,3.8,shade=.32); p.thing(ell(x,56,3.6,3.6),'#4a281b',0,.1)                 # frying pan
    p.thing(rr(x-11,140,22,26,4),'#6f665c',3.2,.4,shade=.3); lay(p,ell(x,232,73,73),'#4a4541',5,shade=.44,depth=24); p.thing(ell(x,232,57,57),'#35302e',3,.6,shade=.26,depth=20)
    p.shine(cr([(x-45,216),(x-34,194),(x-14,181)],False),6,.24); p.save(str(OUT/'pans.webp'),84)
def lantern():
    p=Paint(340,430,2,53); x=98; hook(p,x,22,20)
    p.glow(x,160,130,170,(255,196,110),.5,1.7); lay(p,cr([(x-34,72),(x+34,72),(x+62,112),(x+66,160),(x+60,208),(x+34,246),(x-34,246),(x-60,208),(x-66,160),(x-62,112)]),'#d2503a',4.6,shade=.36,depth=26)
    p.glow(x,160,50,80,(255,206,130),.42,1.4)
    for y,w in ((92,52),(114,62),(137,65),(160,66),(183,65),(206,61),(228,50)): p.line(cr([(x-w,y),(x,y+6),(x+w,y)],False),2.2,(120,34,24),.55,.3)
    for y in (56,240): lay(p,rr(x-36,y,72,20,6),'#4a281b',3.8,shade=.3); p.line([(x-28,y+6),(x+28,y+6)],2,(214,160,78),.7)
    p.line([(x,260),(x,282)],3,(214,160,78),1); lay(p,cr([(x-6,280),(x+6,280),(x+9,318),(x-9,318)],n=3),'#d79f43',3,shade=.3)
    F=ImageFont.truetype('C:/Windows/Fonts/YuGothB.ttc',96); im=Image.new('L',(p.W,p.H)); d=ImageDraw.Draw(im)
    for j,ch in enumerate('弁当'): d.text((x*2,(134+j*52)*2),ch,font=F,fill=255,anchor='mm')
    p.over(np.asarray(im,dtype='float32')/255*.94,np.array((74,30,22),'float32')/255)
    x=214; hook(p,x,22,14); p.line(cr([(x,36),(x-2,130),(x+1,250)],False),4,(196,160,104),1)                                             # garlic braid
    for i in range(5):
        for d in (-1,1): a,b=x+d*17,74+i*40+(d>0)*18; lay(p,cr([(a,b-23),(a+6,b-12),(a+20,b+2),(a+15,b+18),(a,b+22),(a-15,b+18),(a-20,b+2),(a-6,b-12)]),'#f1e4cc',3.2,shade=.24,depth=8); p.line(cr([(a,b-14),(a-7,b+2),(a-4,b+18)],False),1.6,(190,150,130),.7); p.line(cr([(a,b-14),(a+7,b+2),(a+4,b+18)],False),1.6,(190,150,130),.7)
    x=294; hook(p,x,22,14); p.line([(x,36),(x,190)],3.4,(196,160,104),1)                                                                    # dried chilies
    for i in range(9):
        a=(-1)**i*(.5+.1*(i%3)); b=58+i*17; lay(p,turn(cr([(-5,0),(5,0),(8,20),(5,42),(-2,56),(-3,38),(-8,18)]),x,b,-a),'#bf3a2b',2.8,shade=.34,depth=5); p.thing(turn(rr(-4,-6,8,9,3),x,b,-a),'#6f9a4a',2,.2)
    p.save(str(OUT/'lantern.webp'),84)
ALL=dict(wall=wall,rail=rail,pans=pans,lantern=lantern)
if __name__=='__main__':
    OUT.mkdir(exist_ok=True)
    for name in sys.argv[1:] or ALL: ALL[name]()
