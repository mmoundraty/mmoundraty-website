"""Paints the cookbook corner behind the projects: wall, bookcases, lantern and counter.

    python tools/kitchen-painting/bookshelves.py            everything
    python tools/kitchen-painting/bookshelves.py wall left  only the ones named

Pictures are saved in assets/work/.
"""
import sys, math, numpy as np
from pathlib import Path
from brush import *
OUT=Path(__file__).resolve().parents[2]/'assets'/'work'
WOOD='#8a5230'; LIGHT='#a8693f'; BACK='#4f2c1d'
RED,GREEN,GOLD,CREAM,BROWN,SLATE='#b04632','#6b8a55','#d2a04a','#eadbb8','#8f5a3a','#6d8489'
FLOORS=(232,446,660,862)                                             # where things stand in a bookcase
def lay(p,q,c,ink=3.6,**kw): p.shadow(p.mask(q),4,4,5,.4); return p.thing(q,c,ink,.8,**kw)
def turn(q,cx,cy,a): c,s=math.cos(a),math.sin(a); return [(cx+x*c-y*s,cy+x*s+y*c) for x,y in q]

def wall():
    p=Paint(1920,1300,1,83,'#6c6c48'); Y,X=np.mgrid[0:p.H,0:p.W].astype('float32'); X/=p.W; Y/=p.H; r=p.R
    v=1+p.noise(620,480,3)*.10+p.mott*.045+p.noise(260,46,4)*.05+p.fine*.02-.16*np.clip(np.abs(X-.5)*2,0,1)**2-.08*Y; p.rgb*=v[...,None]
    p.rgb+=p.warm[...,None]*np.array([.012,.004,-.006],'float32')
    for _ in range(120):                                             # trowel marks in the plaster
        x,y=r.uniform(0,1920),r.uniform(20,1290); l=r.uniform(50,170); c=r.uniform(-16,16); t=r.random()<.5
        p.over(p.mask(p.wob(cr([(x,y),(x+l/2,y+c-5),(x+l,y),(x+l/2,y+c+9)],n=5),1.5),2.2)*r.uniform(.05,.11),np.array((.80,.76,.54) if t else (.22,.20,.11),'float32'))
    p.glow(1200,170,620,420,(255,206,120),.26,1.6); p.save(str(OUT/'wall.webp'),90,True)
def counter():
    p=Paint(1920,120,1.5,89); top=p.wob([(-20,12),(1940,12),(1940,50),(-20,50)],.8,wave=90); front=[(-20,46),(1940,46),(1940,140),(-20,140)]
    p.shadow(p.mask(top),0,-4,4,.35); p.fill(p.mask(front),'#6b3d28',shade=.12,mottle=.1,brush=p.strokeH,brushamt=.22)
    for x in range(-60,1930,240): p.line([(x,76),(x+p.R.normal(0,1),130)],3.4,(56,28,19),.8,.5); p.line([(x+4,78),(x+4,130)],1.6,(150,92,62),.4,.5)
    p.shadow(p.mask([(-20,50),(1940,50),(1940,74),(-20,74)]),0,9,6,.5); p.fill(p.mask(top),'#c1834e',shade=.12,mottle=.1,brush=p.strokeH,brushamt=.2); p.ink(top,3.8)
    p.thing([(-20,49),(1940,49),(1940,74),(-20,74)],'#96582f',3.8,.8,shade=.2,brush=p.strokeH,brushamt=.26); p.line([(-10,54),(1930,54)],2.2,(228,172,112),.55); p.save(str(OUT/'counter.webp'),80)
def book(p,x,y,w,h,c,style=0,a=0):
    q=turn(rr(-w/2,-h,w,h,5),x+w/2,y,a); f=lambda pts:turn(pts,x+w/2,y,a); lay(p,q,c,3.4,shade=.34,depth=8); trim=(226,180,98) if c not in (CREAM,GOLD) else (150,72,48)
    for d in ((12,18) if style%2 else (14,)): p.line(f([(-w/2+4,-h+d),(w/2-4,-h+d)]),2.4,trim,.85,.3); p.line(f([(-w/2+4,-d),(w/2-4,-d)]),2.4,trim,.85,.3)
    if style in (1,2) and w>27: p.thing(f(rr(-w/2+6,-h*.76,w-12,h*.34,3)),'#f3e6c8' if c!=CREAM else '#b04632',2,.4,shade=.1); [p.line(f([(-w/2+11,-h*.76+z),(w/2-11,-h*.76+z)]),1.8,(120,72,52) if c!=CREAM else (244,226,190),.7,.2) for z in (12,20,28)]
    elif style==3: p.thing(f(ell(0,-h*.56,w*.24,w*.24)),'#f3e6c8',2,.3,shade=.1)
    p.line(f([(-w/2+5,-h+8),(-w/2+5,-10)]),2,(255,240,214),.3,.3)
def row(p,x,y,books,gap=1):
    for w,h,c,s in books: book(p,x,y,w,h,c,s); x+=w+gap
    return x
def cat(p,x,y,s=1):
    f=lambda pts:[(x+a*s,y+b*s) for a,b in pts]; W='#f6eeda'
    lay(p,f(cr([(-34,-2),(-40,-34),(-28,-62),(28,-62),(40,-34),(34,-2)])),W,3.8,shade=.24,depth=14); p.thing(f(cr([(28,-56),(38,-74),(38,-112),(52,-116),(58,-102),(54,-68),(42,-44)])),W,3.6,.6,shade=.2)
    p.thing(f(cr([(-32,-78),(-36,-112),(-32,-132),(-16,-120),(16,-120),(32,-132),(36,-112),(32,-78),(0,-64)])),W,3.8,.7,shade=.18,depth=12)
    for d in (-1,1):
        p.thing(f([(d*28,-124),(d*18,-116),(d*30,-110)]),'#d9705a',0,.3,shade=.1); p.line(f(cr([(d*8,-98),(d*14,-103),(d*20,-98)],False)),2.8,INK,.95,.2)
        [p.line(f([(d*22,-90+z),(d*33,-92+z*1.6)]),1.7,INK,.6,.2) for z in (0,5)]; p.thing(f(ell(d*13,-6,11,7)),W,3,.4,shade=.14)
    p.thing(f(ell(0,-91,3.4,2.6)),'#c0452f',1.6,.2); p.line(f(cr([(-7,-85),(-3,-82),(0,-86),(3,-82),(7,-85)],False)),2,INK,.9,.1)
    p.thing(f(cr([(-29,-70),(0,-60),(29,-70),(28,-61),(0,-51),(-28,-61)])),'#c0452f',3,.4,shade=.26); p.thing(f(ell(0,-49,8,8)),'#dca544',2.8,.3,shade=.3); p.thing(f(cr([(-14,-42),(14,-42),(15,-18),(0,-10),(-15,-18)],n=4)),'#e6b654',3,.4,shade=.22)
def basket(p,x,y,w,h):
    lay(p,[(x-w/2,y-h),(x+w/2,y-h),(x+w*.44,y),(x-w*.44,y)],'#c7944f',3.8,shade=.3,brush=p.strokeH,brushamt=.14)
    for i in range(1,4): p.line([(x-w*.48,y-h+h*i/4),(x+w*.48,y-h+h*i/4)],2.4,(138,88,44),.6,.6)
    for i in range(1,8): p.line([(x-w/2+w*i/8,y-h+5),(x-w*.44+w*.88*i/8,y-3)],2,(138,88,44),.45,.5)
    p.thing(rr(x-w/2-5,y-h-7,w+10,14,6),'#d9a860',3.6,.6,shade=.24)
def teapot(p,x,y):
    p.line(cr([(x-26,y-52),(x-20,y-86),(x+20,y-86),(x+26,y-52)],False),6,(108,62,38),1,.4); p.thing(cr([(x+30,y-24),(x+50,y-38),(x+58,y-54),(x+67,y-50),(x+58,y-26),(x+36,y-8)]),'#b04632',3.4,.5,shade=.3)
    lay(p,cr([(x-29,y-52),(x+29,y-52),(x+42,y-28),(x+31,y-1),(x-31,y-1),(x-42,y-28)]),'#b04632',3.8,shade=.38); p.thing(cr([(x-28,y-51),(x,y-63),(x+28,y-51),(x,y-46)]),'#c9604a',3,.4,shade=.2); p.thing(ell(x,y-65,6,5),'#d79f43',2.6,.3); p.shine(cr([(x-29,y-32),(x-27,y-42),(x-20,y-46)],False),4,.5)
def jar(p,x,y,c,h=74):
    lay(p,rr(x-23,y-h,46,h,10),c,3.4,shade=.34); p.thing(rr(x-19,y-h-13,38,15,4),LIGHT,3.2,.5,shade=.25); p.thing(rr(x-14,y-h*.64,28,22,3),'#efe0bd',2.2,.4,shade=.1); p.shine([(x-16,y-h+11),(x-16,y-h*.7)],3,.5)
def boxes(p,x,y):
    for i,(c,w) in enumerate((('#8c3528',118),('#4a2a2a',118),('#8c3528',118))): yy=y-(i+1)*33; lay(p,rr(x-w/2,yy,w,34,6),c,3.6,shade=.28); p.line([(x-w/2+8,yy+11),(x+w/2-8,yy+11)],2.2,(222,166,78),.8)
    p.thing(cr([(x-12,y-101),(x-30,y-120),(x-14,y-124),(x,y-106),(x+14,y-124),(x+30,y-120),(x+12,y-101)]),'#d2a04a',3,.5,shade=.26)
def case(name,seed,things):
    p=Paint(340,900,2,seed); p.shadow(p.mask([(12,34),(328,34),(328,900),(12,900)]),0,6,8,.4)
    p.thing([(20,34),(320,34),(320,900),(20,900)],BACK,4,.6,shade=.12,mottle=.12,brush=p.strokeV,brushamt=.16); [p.line([(x,40),(x,896)],2.4,(48,24,16),.6,.6) for x in (95,170,245)]
    for y in FLOORS:                                                  # soft shade under each board
        t=36 if y==FLOORS[0] else FLOORS[FLOORS.index(y)-1]+16; p.over(p.mask([(26,t),(314,t),(314,t+34),(26,t+34)],7)*.5,np.array((.12,.05,.03),'float32'))
    for y in FLOORS: p.thing([(26,y),(314,y),(314,y+17),(26,y+17)],LIGHT,3.6,.7,shade=.24,brush=p.strokeH,brushamt=.18); p.line([(32,y+5),(308,y+5)],1.8,(222,165,108),.5)
    things(p)
    for x in (12,306): p.thing([(x,30),(x+22,30),(x+22,910),(x,910)],WOOD,4,.8,shade=.26,brush=p.strokeV,brushamt=.2)
    p.thing(rr(3,18,334,22,5),LIGHT,4.2,.8,shade=.26,brush=p.strokeH,brushamt=.2); p.line([(12,24),(326,24)],2,(226,170,112),.55); p.save(str(OUT/f'{name}.webp'),82)
def left(p):
    a,b,c,d=FLOORS; row(p,40,a,((34,146,RED,1),(27,130,CREAM,0),(38,152,GREEN,2),(30,138,GOLD,3))); plant(p,236,a)
    cat(p,92,b,1.02); row(p,166,b,((36,148,SLATE,2),(28,134,RED,0),(34,144,CREAM,1),(29,126,BROWN,3)))
    x=row(p,40,c,((36,140,GOLD,2),(30,150,BROWN,0),(38,132,GREEN,1))); bowl(p,x+76,c,104,38,RED,CREAM); bowl(p,x+77,c-26,96,36,CREAM,SLATE); bowl(p,x+75,c-51,88,34,'#7d9a6a',CREAM)
    basket(p,108,d,122,84); x=row(p,186,d,((36,150,RED,1),(30,136,CREAM,3))); book(p,x+20,d,34,146,GREEN,2,-.16)
def right(p):
    a,b,c,d=FLOORS; teapot(p,96,a); row(p,176,a,((32,140,GREEN,3),(38,152,RED,2),(28,132,GOLD,0),(24,144,CREAM,0)))
    x=row(p,40,b,((38,146,BROWN,2),(28,134,CREAM,0),(35,152,RED,1))); jar(p,x+30,b,'#c9833d'); jar(p,x+80,b,'#7d9a55',84); daruma(p,x+132,b,.64)
    boxes(p,110,c); row(p,190,c,((34,150,GOLD,1),(30,138,GREEN,0),(36,146,SLATE,2)))
    x=row(p,40,d,((36,148,GREEN,2),(29,134,RED,3),(33,144,CREAM,1))); basket(p,x+84,d,120,74)
def lantern():
    p=Paint(220,330,2,97); x=110; p.line([(x,-4),(x,62)],4.5,(52,30,22),1,.4); p.glow(x,178,108,140,(255,214,130),.55,1.7)
    lay(p,cr([(x-26,80),(x+26,80),(x+62,112),(x+78,168),(x+62,226),(x+26,258),(x-26,258),(x-62,226),(x-78,168),(x-62,112)]),'#f6e3b4',4.4,shade=.2,depth=24); p.glow(x,174,66,82,(255,240,190),.75,1.3)
    for y,w in ((98,46),(118,63),(142,73),(168,77),(194,73),(218,63),(238,46)): p.line(cr([(x-w,y),(x,y+7),(x+w,y)],False),2,(176,122,66),.6,.4)
    for y in (62,250): lay(p,rr(x-28,y,56,18,6),'#5b2f20',3.6,shade=.3)
    p.line([(x,268),(x,286)],3,(200,80,56),1); p.thing(cr([(x-6,284),(x+6,284),(x+8,318),(x-8,318)],n=3),'#b04632',3,.4,shade=.3); p.save(str(OUT/'lantern.webp'),84)
ALL=dict(wall=wall,counter=counter,left=lambda:case('shelf-left',101,left),right=lambda:case('shelf-right',103,right),lantern=lantern)
if __name__=='__main__':
    OUT.mkdir(exist_ok=True)
    for name in sys.argv[1:] or ALL: ALL[name]()
