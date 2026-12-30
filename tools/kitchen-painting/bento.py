"""Paints the bento box, its six dishes and the table in the skills section.

    python tools/kitchen-painting/bento.py              everything
    python tools/kitchen-painting/bento.py box salmon   only the ones named

Pictures are saved in assets/bento/. The compartments in the box line up with the
grid in styles/components/bento-box.css, so change both together.
"""
import sys, math, numpy as np
from pathlib import Path
from brush import *
OUT=Path(__file__).resolve().parents[2]/'assets'/'bento'
SMALL=(152,143); BIG=(314,297)

def grains(p,box,n,c=(214,198,164)):
    x0,y0,x1,y1=box
    for _ in range(n):
        a,b,t=p.R.uniform(x0,x1),p.R.uniform(y0,y1),p.R.uniform(0,3.1); p.line([(a,b),(a+6*math.cos(t),b+6*math.sin(t))],2,c,.6,.1)
def leaf(p,cx,cy,rx,ry,c,n=9,ink=3):
    """a frilly lettuce leaf"""
    q=[(cx+rx*(1+.07*(-1)**i)*math.cos(math.tau*i/(2*n)),cy+ry*(1+.07*(-1)**i)*math.sin(math.tau*i/(2*n))) for i in range(2*n)]
    p.shadow(p.mask(cr(q,n=5)),2,5,5,.4); p.thing(cr(q,n=5),c,ink,1.2,shade=.26)
    for i in range(0,2*n,3): p.line([(cx+rx*.25*math.cos(math.tau*i/(2*n)),cy+ry*.25*math.sin(math.tau*i/(2*n))),(cx+rx*.85*math.cos(math.tau*i/(2*n)),cy+ry*.85*math.sin(math.tau*i/(2*n)))],1.8,(214,232,170),.5)
def lay(p,q,c,ink=3.6,**kw): p.shadow(p.mask(q),3,5,4,.38); return p.thing(q,c,ink,.9,**kw)
def turn(q,cx,cy,a): c,s=math.cos(a),math.sin(a); return [(cx+x*c-y*s,cy+x*s+y*c) for x,y in q]

def table():
    p=Paint(1920,1400,1,21,'#d9a872'); r=p.R; one=M(np.ones_like(p.a),0,0); y=0; i=0
    while y<1400:                                                   # wide boards, brushed along the grain
        h=[172,196,158,184,206][i%5]; t=r.normal(0,.05); m=p.mask([(-9,y),(1929,y),(1929,y+h),(-9,y+h)])
        p.fill(m,tuple(int(v*(1+t)) for v in (219,168,113)),shade=.05,mottle=.07,brush=p.noise(300,11,3),brushamt=.13,depth=8)
        p.line([(-9,y),(1929,y)],4.5,(92,50,30),.85,1.2); p.line([(-9,y+4),(1929,y+4)],2,(232,184,128),.45,1.2)
        for _ in range(7): a=r.uniform(-60,1700); b=y+r.uniform(20,h-20); l=r.uniform(160,420); p.line(cr([(a,b),(a+l*.5,b+r.normal(0,5)),(a+l,b+r.normal(0,4))],False),1.8,(128,78,46),.38)
        if i%2: a,b=r.uniform(120,1800),y+h*.5; [p.line(ell(a,b,13+7*z,5+3.4*z),1.7,(116,68,40),.45,1) for z in range(3)]
        y+=h; i+=1
    p.glow(960,520,1300,900,(255,222,160),.26,1.3); p.save(str(OUT/'table.webp'),70,True)
def box():
    p=Paint(540,560,2,4); x0,y0,w,h=10,8,520,494
    p.shadow(p.mask(rr(x0,y0+14,w,h+24,32)),1,9,4.5,.5)
    p.thing(rr(x0,y0+24,w,h+8,32),'#2b1a1c',5,.8,shade=.3); p.thing(rr(x0,y0,w,h,32),'#4a2a2a',5,.8,shade=.3,depth=20,mottle=.08)
    p.ink(p.wob(rr(x0+9,y0+9,w-18,h-18,25),.4),3,(222,166,78),.9); p.shine([(x0+40,y0+5),(x0+210,y0+4)],4,.35)
    cw,ch=152,143.33; X=lambda c:x0+22+c*(cw+10); Y=lambda r:y0+22+r*(ch+10)
    for c,r,s in ((0,0,2),(2,0,1),(2,1,1),(0,2,1),(1,2,1),(2,2,1)):
        W,H=cw*s+10*(s-1),ch*s+10*(s-1); q=rr(X(c),Y(r),W,H,15); m=p.mask(q); p.fill(m,'#b2422f',shade=.1,mottle=.1)
        d=np.clip(m.a-np.roll(blur(m.a,9*p.k),(int(11*p.k),int(4*p.k)),(0,1)),0,1); p.over(M(d*.62,m.y,m.x),np.array((.24,.05,.04),'float32')); p.ink(q,3.6)
    p.save(str(OUT/'box.webp'),84)
def onigiris():
    p=Paint(*BIG,2,7); leaf(p,157,168,142,112,'#7fae5d',13,3.4)
    for x,y,s,f in ((98,166,1.5,False),(222,168,1.5,False)): p.shadow(p.mask(ell(x,y-30,56,48)),4,9,8,.35); onigiri(p,x,y,s,f)
    p.thing(ell(98,112,11,9),'#c43f35',2.8,.4,shade=.3)
    for a,b in ((210,104),(222,97),(233,106),(217,112)): p.line([(a,b),(a+3,b+3)],3.4,INK,.95,.1)
    p.shadow(p.mask(ell(160,212,76,62)),4,10,9,.4); onigiri(p,160,256,2.0,True)
    for i in range(3): x=50+i*21; lay(p,ell(x,242-i*3,21,19),'#f0c443',3.2,shade=.18); p.line(ell(x,242-i*3,14,12,20,320),1.7,(204,150,44),.7,.3)
    for x,y in ((262,232),(282,214)): lay(p,ell(x,y,17,17),'#cf4532',3.2,shade=.36); p.shine([(x-7,y-7),(x-3,y-10)],4,.7); p.thing(cr([(x-7,y-13),(x,y-10),(x+8,y-14),(x+3,y-18),(x-3,y-18)]),'#5f944c',2,.4)
    return p
def egg():
    p=Paint(*SMALL,2,9)
    q=[(12,100)]+[(12+i*8,(74 if i%2 else 90)) for i in range(17)]+[(140,100),(140,126),(12,126)]; lay(p,q,'#6fa050',3,shade=.2)
    for x,y,a in ((50,48,-.12),(102,50,.1),(76,90,-.03)):
        lay(p,turn(rr(-27,-21,54,43,11),x,y,a),'#f4c653',3.8,shade=.24,depth=10); p.thing(turn(rr(-20,-15,40,31,9),x,y,a),'#f9dc82',0,.8,shade=.1)
        p.line(turn(cr([(15,-9),(-13,-10),(-15,8),(9,10),(10,-3),(-6,-4),(-7,3),(3,4)],False),x,y,a),2.6,(201,138,48),.85,.5)
    return p
def octopus():
    p=Paint(*SMALL,2,13); leaf(p,76,82,62,48,'#7fae5d',10)
    for x,y,s in ((48,50,1),(103,62,1.05)):
        for i in (-2,-1,0,1,2): lay(p,cr([(x+i*9*s-5,y+14),(x+i*13*s-7,y+38*s),(x+i*17*s,y+(44-abs(i)*3)*s),(x+i*14*s+6,y+34*s),(x+i*9*s+5,y+14)]),'#cf5138',2.8,shade=.3,depth=7)
        lay(p,cr([(x-25*s,y+18),(x-26*s,y-8),(x-13*s,y-29*s),(x+13*s,y-29*s),(x+26*s,y-8),(x+25*s,y+18),(x,y+24)]),'#dd6648',3.8,shade=.32); p.shine(cr([(x-17*s,y-4),(x-14*s,y-15),(x-7*s,y-21)],False),5,.45)
        for d in (-1,1): p.thing(ell(x+d*9,y+1,2.9,3.4),'#4a2318',0,.05,shade=0)
        p.line(cr([(x-4,y+8),(x,y+11),(x+4,y+8)],False),2.2,INK,.95,.1)
    return p
def salmon():
    p=Paint(*SMALL,2,17); leaf(p,76,80,64,50,'#6fa050',10)
    q=cr([(14,74),(34,42),(84,26),(132,32),(140,52),(116,84),(66,104),(24,102)]); lay(p,q,'#e8835c',4,shade=.26)
    p.thing(cr([(14,76),(24,102),(66,104),(116,84),(140,53),(138,62),(118,94),(66,115),(22,110)]),'#9c8d80',3,.6,shade=.25)
    for i in range(5): x=36+i*21; y=54-i*5; p.line(cr([(x+8,y-10),(x-3,y+12),(x+10,y+42-i*2)],False),3.6,(252,208,172),.8,.6)
    for a,b in ((52,62),(76,54),(98,46),(70,80),(110,60)): p.line([(a,b),(a+12,b-3)],2.4,(168,84,44),.4)
    x,y=112,100; lay(p,ell(x,y,23,22),'#f3cf4e',3.4,shade=.14); p.thing(ell(x,y,17,16),'#fbeea6',0,.4,shade=.05); [p.line([(x,y),(x+15*math.cos(a),y+14*math.sin(a))],2,(238,196,74),.9,.2) for a in np.arange(0,6.2,1.047)]
    return p
def broccoli():
    p=Paint(*SMALL,2,19)
    for x,y,s in ((46,48,1.05),(102,44,1)):
        lay(p,cr([(x-10*s,y+8),(x-8*s,y+44*s),(x+9*s,y+44*s),(x+11*s,y+8)]),'#a9c874',3.2,shade=.26)
        blobs=[(-21,6,15),(20,6,15),(-13,-13,16),(12,-14,16),(0,5,17)]
        for a,b,r in blobs: lay(p,ell(x+a*s,y+b*s,r*s,r*.92*s),'#5c9148',3.2,shade=.34)
        for a,b,r in blobs:
            for _ in range(5): u,v=p.R.normal(0,r*.36,2); p.over(p.mask(ell(x+a*s+u,y+b*s+v,2.6,2.2),.4)*.6,np.array((.62,.78,.42),'float32'))
    for x,y,r in ((36,108,19),(76,104,20),(117,107,20)):
        lay(p,ell(x,y,r,r*.95),'#d04a35',3.6,shade=.36); p.shine(cr([(x-11,y-3),(x-8,y-10),(x-2,y-13)],False),4.5,.65); q=[(x+(9 if i%2 else 3.4)*math.cos(i*math.pi/5),y-r*.72+(5.5 if i%2 else 2)*math.sin(i*math.pi/5)) for i in range(10)]; p.thing(q,'#5f944c',2,.3)
    return p
def katsu():
    p=Paint(*SMALL,2,23); leaf(p,76,86,64,46,'#a9cc78',11)
    for _ in range(26): a,b=p.R.uniform(22,120),p.R.uniform(82,118); p.line(cr([(a,b),(a+8,b-4),(a+17,b+2)],False),2.6,(226,238,186),.8,.3)
    for i in range(4):
        x,y=30+i*30,70-i*3; q=turn(rr(-15,-42,30,84,12),x,y,.2); lay(p,q,'#c98539',3.8,shade=.3,depth=9)
        for _ in range(16): u,v=p.R.uniform(-12,12),p.R.uniform(-38,38); p.line(turn([(u,v),(u+3,v+1)],x,y,.2),2.4,(240,190,108) if p.R.random()<.6 else (142,82,36),.65,.1)
        p.thing(turn(rr(-8,-33,17,66,8),x+1,y,.2),'#f3d3b0',2.2,.6,shade=.14)
    p.thing(cr([(18,62),(46,54),(74,60),(102,48),(136,50),(134,60),(104,60),(78,72),(48,66),(22,74)]),'#7a3822',2.8,.8,shade=.3); p.shine(cr([(40,58),(60,59),(76,63)],False),2.6,.4)
    return p
def chopsticks():
    p=Paint(440,92,2,29); lay(p,rr(58,20,34,58,12),'#e9dcc0',3.6,shade=.3); p.line([(66,38),(84,38)],3,(93,127,150),.8); p.line([(66,58),(84,58)],3,(93,127,150),.8)
    for y0,y1 in ((34,26),(60,54)):
        q=[(16,y0-3),(424,y1-8),(428,y1),(424,y1+8),(16,y0+3)]; p.shadow(p.mask(q),4,9,4,.42); p.thing(q,'#a03a2a',3.6,.7,shade=.3,depth=5); p.thing([(338,y1-6),(358,y1-6.6),(358,y1+7.6),(338,y1+7)],'#e0a94c',2.6,.3); p.shine([(40,y0-1),(326,y1-3)],2,.3)
    p.save(str(OUT/'chopsticks.webp'),84)
def round_dish(name,seed,rim,inside,extra):
    p=Paint(260,260,2,seed); c=130; p.shadow(p.mask(ell(c,c,98,98)),8,16,12,.5); p.thing(ell(c,c,98,97),rim,5,1.2,shade=.34,depth=22)
    p.thing(ell(c,c,82,81),'#f1e4c8',3,.9,shade=.2); m=p.mask(ell(c,c+2,74,72)); p.fill(m,inside,shade=.1,mottle=.14); d=np.clip(m.a-np.roll(blur(m.a,8*p.k),(int(9*p.k),int(4*p.k)),(0,1)),0,1); p.over(M(d*.5,m.y,m.x),np.array((.25,.14,.05),'float32')); p.ink(ell(c,c+2,74,72),2.8)
    extra(p,c); p.shine(cr([(c-86,c-26),(c-72,c-56),(c-46,c-78)],False),6,.45); p.save(str(OUT/f'{name}.webp'),82)
def tea_bits(p,c):
    p.shine(cr([(c-46,c-22),(c-30,c-42),(c-6,c-52)],False),7,.35)
    p.thing(cr([(c+14,c+18),(c+24,c+4),(c+44,c+4),(c+36,c+20)]),'#6f9a4a',2.4,.4,shade=.2); p.line([(c+14,c+18),(c+40,c+7)],1.4,(60,90,40),.6)
def miso_bits(p,c):
    for a,b in ((-30,-18),(16,-30),(34,14),(-8,24)): lay(p,turn(rr(-12,-11,24,22,4),c+a,c+b,a*.02),'#fbf2dc',3,shade=.16)
    for a,b in ((-8,-6),(-42,14),(10,2),(44,-14),(18,40),(-26,42),(-6,-46),(30,-10)): p.thing(ell(c+a,c+b,7,6),'#86b065',2.2,.4,shade=.2); p.thing(ell(c+a,c+b,2.8,2.4),'#e6edc0',0,.1,shade=0)
    p.thing(cr([(c-54,c-8),(c-40,c-30),(c-30,c-36),(c-40,c-16),(c-46,c+4)]),'#3f5a44',2.4,.6)
DISHES=dict(onigiri=onigiris,egg=egg,octopus=octopus,salmon=salmon,broccoli=broccoli,katsu=katsu)
REST=dict(table=table,box=box,chopsticks=chopsticks,tea=lambda:round_dish('tea',31,'#7d9a6a','#b4bf6c',tea_bits),miso=lambda:round_dish('miso',37,'#8c3528','#c98f4b',miso_bits))
if __name__=='__main__':
    OUT.mkdir(exist_ok=True)
    for name in sys.argv[1:] or [*DISHES,*REST]:
        if name in REST: REST[name]()
        else: DISHES[name]().save(str(OUT/f'{name}.webp'),84)
