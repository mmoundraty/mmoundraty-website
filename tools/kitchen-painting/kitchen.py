"""Paints the kitchen behind the About section.

    python -m pip install pillow numpy
    python tools/kitchen-painting/kitchen.py            all four pictures
    python tools/kitchen-painting/kitchen.py counter    only one: wall, left, right or counter

Pictures are saved over the ones in assets/kitchen/. Positions are in the pixels of a
1920-wide screen. The menu strips need a Japanese font that comes with Windows.
"""
import sys, math, numpy as np
from pathlib import Path
from PIL import ImageFont
from brush import *
LAYERS=sys.argv[1:] or ['wall','left','right','counter']
OUT=str(Path(__file__).resolve().parents[2]/'assets'/'kitchen')
WOOD='#8a5230'; DARK='#5b2f20'; BEAM='#4a281b'
def lamp(p,cx,top,y):
    p.glow(cx,y+150,222,330,(255,226,160),.62,1.9,64); p.glow(cx,y+92,120,80,(255,240,196),.6,1.6); p.line([(cx,top),(cx,y+12)],5,(40,22,18),1,.3); p.thing(rr(cx-15,top-6,30,13,5),'#a4653a',3,.4,shade=.3)
    p.thing(ell(cx,y+84,92,13),'#f3e2b8',3,.6,shade=.1)
    b=p.thing(ell(cx,y+89,25,15),'#fff6d6',0,.4,shade=.03,mottle=.02)
    m=p.thing(cr([(cx-20,y+30),(cx+20,y+30),(cx+54,y+52),(cx+93,y+80),(cx+90,y+87),(cx+45,y+78),(cx,y+75),(cx-45,y+78),(cx-90,y+87),(cx-93,y+80),(cx-54,y+52)]),'#3c7350',4.2,.8,shade=.42,depth=20,brush=p.strokeV,brushamt=.05)
    p.line(cr([(cx-88,y+82),(cx-45,y+73),(cx,y+70),(cx+45,y+73),(cx+88,y+82)],False),3.4,(244,228,188),.95,.3)
    p.shine(cr([(cx-22,y+40),(cx-44,y+54),(cx-64,y+67)],False),6,.28,(214,236,200))
    p.thing(rr(cx-21,y+20,42,14,5),'#d79f43',3.2,.6,shade=.3); p.thing(rr(cx-13,y+7,26,14,5),'#3c7350',3.2,.5,shade=.3)
def shelf(p,x0,x1,y,br):
    for b in br:
        p.thing([(b-7,y+14),(b+7,y+14),(b+7,y+52),(b-3,y+58),(b-7,y+50)],'#6b3a25',3,.8,shade=.3)
    q=p.mask(rr(x0,y,x1-x0,17,4)); p.shadow(q,6,20,11,.38); 
    p.thing(rr(x0,y,x1-x0,17,4),'#a4653a',3.6,.8,shade=.26,brush=p.strokeH,brushamt=.22); p.line([(x0+8,y+5),(x1-12,y+5)],1.8,(222,165,108),.55)
def steam(p,x,y,h=80):
    for dx,s in ((-20,.85),(16,1.15)):
        q=cr([(x+dx,y),(x+dx-6,y-h*.33*s),(x+dx+6,y-h*.7*s),(x+dx+1,y-h*1.05*s)],False); P=p.wob(q,.1,False); n=len(P)
        L=[(a-3-5*math.sin(math.pi*i/n),b) for i,(a,b) in enumerate(P)]; R=[(a+3+5*math.sin(math.pi*i/n),b) for i,(a,b) in enumerate(P)]
        p.over(p.mask(L+R[::-1],5)*.5,np.array([1,.97,.9],'float32'))
# ---------------------------------------------------------------- wall
if 'wall' in LAYERS:
    p=Paint(1920,1700,1.25,3,'#d8b68a'); Y,X=np.mgrid[0:p.H,0:p.W].astype('float32'); X/=p.W; Y/=p.H
    sweep=p.noise(260,46,4); big=p.noise(620,480,3); v=1+big*.11+p.mott*.05+sweep*.045+p.fine*.018
    lit=np.exp(-(((X-.5)/.42)**2+((Y-.2)/.34)**2)); v+=lit*.13-.10*np.clip(np.abs(X-.5)*2,0,1)**2-.05*Y
    p.rgb*=v[...,None]; p.rgb+=lit[...,None]*np.array([.03,.022,.0],'float32')+p.warm[...,None]*np.array([.016,0,-.018],'float32')
    r=p.R                                                              # trowel marks in the plaster
    for _ in range(150):
        x,y=r.uniform(0,1920),r.uniform(70,1690); l=r.uniform(50,170); c=r.uniform(-16,16)
        m=p.mask(p.wob(cr([(x,y),(x+l/2,y+c-5),(x+l,y),(x+l/2,y+c+9)],n=5),1.5),2.2); t=r.random()<.55
        p.over(m*r.uniform(.05,.12),np.array((1,.9,.7) if t else (.5,.3,.16),'float32'))
    beam=p.mask([(0,0),(1920,0),(1920,58),(0,58)]); p.shadow(beam,0,20,16,.42)
    p.thing(p.wob([(-20,-20),(1940,-20),(1940,58),(-20,58)],1.4,wave=90),BEAM,4.4,.5,shade=.12,mottle=.12,brush=p.strokeH,brushamt=.42)
    for y in (13,27,43):
        for _ in range(5): x=r.uniform(0,1800); p.line(cr([(x,y+r.normal(0,3)),(x+70,y+r.normal(0,2)),(x+r.uniform(140,300),y+r.normal(0,3))],False),1.5,(38,18,12),.5)
    p.line([(-10,52),(1930,52)],2.2,(150,92,58),.5); top=np.clip(1-Y*p.H/(30*p.k),0,1); p.over(top*.55,np.array([.10,.05,.04],'float32'))
    p.save(OUT+'/painted-wall.webp',74,True)
# ---------------------------------------------------------------- sides
if 'left' in LAYERS:
    p=Paint(480,720,2,5); lamp(p,232,30,96); shelf(p,8,322,452,(60,262))
    daruma(p,214,452,.98); bowl(p,120,452,82,30,'#8c3528','#e8c98e'); bowl(p,120,428,72,26,'#ecdcbc','#5d7f96'); plant(p,283,452)
    p.thing(cr([(20,452),(10,428),(18,398),(30,386),(30,372),(48,372),(48,386),(60,398),(68,428),(58,452)]),'#7fa06a',3.6,.7,shade=.36)
    p.line(cr([(38,374),(34,336),(46,300)],False),3,(96,56,40)); 
    for x,y in ((34,338),(45,318),(33,318),(48,300),(40,352)): p.thing(ell(x,y,5.6,5.6),'#cf4a38',2.2,.3,shade=.3)
    p.save(OUT+'/painted-shelf-left.webp',84)
if 'right' in LAYERS:
    p=Paint(480,720,2,8); D=120
    F=ImageFont.truetype('C:/Windows/Fonts/YuGothB.ttc',19*2)
    for i,(t,tilt) in enumerate((('おにぎり',1.5),('からあげ',-1),('みそしる',2))):
        x=246+D+i*39; q=[(x,150),(x+31,150+tilt),(x+31-tilt*.6,272),(x+1,271)]; p.shadow(p.mask(q),3,5,4,.3); m=p.thing(q,'#f7e9ca',2.8,.8,shade=.12)
        p.thing([(x,150),(x+31,150+tilt),(x+31,166),(x,165)],'#c04a36',2,.4,shade=.2)
        im=Image.new('L',(p.W,p.H)); d=ImageDraw.Draw(im)
        for j,ch in enumerate(t): d.text(((x+15.5)*2,(181+j*23)*2),ch,font=F,fill=255,anchor='mm')
        p.over(np.asarray(im,dtype='float32')/255*.9,np.array(INK,'float32')/255)
    lamp(p,248,30,96); shelf(p,158,472,452,(218,420))
    x=92+D; p.line(cr([(x-24,404),(x-18,372),(x+18,372),(x+24,404)],False),5.5,(108,62,38),1,.4)     # teapot
    p.thing(cr([(x+28,430),(x+46,418),(x+54,404),(x+62,407),(x+54,428),(x+32,444)]),'#4f7690',3.4,.5,shade=.3)
    p.thing(cr([(x-26,404),(x+26,404),(x+38,426),(x+28,450),(x-28,450),(x-38,426)]),'#4f7690',3.8,.6,shade=.38); p.thing(cr([(x-25,405),(x,394),(x+25,405),(x,409)]),'#6b92a8',3,.4,shade=.25); p.thing(ell(x,393,6,5),'#d79f43',2.6,.3)
    p.shine(cr([(x-26,420),(x-24,412),(x-18,409)],False),4,.5)
    for x,c,l,h in ((186+D,'#c9833d','#efe0bd',56),(230+D,'#a63c2b','#efe0bd',50),(274+D,'#7d9a55','#efe0bd',58),(320+D,'#d8a84a','#efe0bd',48)):
        p.thing(rr(x-20,452-h,40,h,9),c,3.4,.6,shade=.34); p.thing(rr(x-17,452-h-12,34,14,4),'#a4653a',3.2,.5,shade=.25); p.thing(rr(x-12,452-h*.62,24,18,3),l,2.2,.4,shade=.1); p.shine([(x-14,452-h+9),(x-14,452-h*.7)],3,.5)
    p.save(OUT+'/painted-shelf-right.webp',84)
# ---------------------------------------------------------------- counter
if 'counter' in LAYERS:
    p=Paint(1920,560,1.5,12,DARK); r=p.R; C=404
    p.a[:]=0; body=p.mask([(-10,14),(1930,14),(1930,570),(-10,570)]); p.fill(body,DARK,shade=.06,mottle=.12,brush=p.strokeV,brushamt=.15)
    for x in range(-14,1930,86):                                          # boards behind the counter
        t=r.normal(0,.055); m=p.mask([(x,40),(x+86,40),(x+86,430),(x,430)]); p.over(m*abs(t)*1.5,np.array((.9,.55,.35) if t>0 else (.1,.03,.02),'float32'))
        p.line([(x,40),(x+r.normal(0,1),424)],3,(48,21,15),.85,.7); p.line([(x+4,44),(x+4,420)],1.6,(150,88,60),.35,.5)
    rail=p.wob([(-20,3),(1940,3),(1940,34),(-20,34)],1.2,wave=80); p.shadow(p.mask(rail),0,9,7,.45); p.fill(p.mask(rail),'#7d4830',shade=.16,brush=p.strokeH,brushamt=.32); p.ink(rail,4); p.line([(-10,10),(1930,10)],2.2,(206,146,98),.5)
    for x in (288,960,1636): p.glow(x,C-60,430,260,(255,190,110),.17,1.5)
    front=[(-20,C+30),(1940,C+30),(1940,580),(-20,580)]; p.fill(p.mask(front),'#4c2519',shade=.1,mottle=.1)
    for x in range(-6,1930,27): p.thing(rr(x,C+40,17,150,3),'#6a3a25',2.4,.7,shade=.22,mottle=.07,depth=6,brush=p.strokeV,brushamt=.09)
    p.thing([(-20,520),(1940,520),(1940,537),(-20,537)],'#a9693f',3.6,.9,shade=.18,brush=p.strokeH,brushamt=.25)
    lip=[(-20,C),(1940,C),(1940,C+38),(-20,C+38)]; lm=p.mask(lip); p.shadow(lm,0,20,10,.6); 
    top=p.wob([(-20,C-22),(1940,C-22),(1940,C+14),(-20,C+14)],.9,wave=90); p.shadow(p.mask(top),0,-8,8,.35)
    p.fill(p.mask(top),'#c1834e',shade=.12,mottle=.1,brush=p.strokeH,brushamt=.26); p.thing([(-20,C+12),(1940,C+12),(1940,C+38),(-20,C+38)],'#96582f',4,.9,shade=.22,brush=p.strokeH,brushamt=.34); p.ink(top,4)
    p.line([(-10,C+17),(1930,C+17)],2.2,(232,176,116),.6)
    B=C+2
    def sit(x,w,op=.42): p.shadow(p.mask(ell(x+5,B+1,w,7)),0,0,4,op)
    # rice cooker
    x=288; sit(x,104); steam(p,x,B-196,74)
    p.thing(cr([(x-88,B-50),(x-82,B-12),(x-62,B),(x+62,B),(x+82,B-12),(x+88,B-50)]),'#5a5247',4.4,.8,shade=.34)
    for d in (-1,1): p.thing(cr([(x+d*94,B-112),(x+d*113,B-108),(x+d*112,B-90),(x+d*92,B-92)]),'#5a5247',3.4,.5)
    p.thing(cr([(x-97,B-132),(x-99,B-90),(x-88,B-48),(x-50,B-41),(x,B-39),(x+50,B-41),(x+88,B-48),(x+99,B-90),(x+97,B-132)]),'#eee4d0',4.6,.9,shade=.36,depth=26,mottle=.05)
    p.thing(cr([(x-100,B-134),(x-78,B-162),(x-34,B-178),(x+34,B-178),(x+78,B-162),(x+100,B-134),(x+60,B-124),(x,B-120),(x-60,B-124)]),'#f8f0dc',4.4,.8,shade=.2,depth=16,mottle=.05)
    p.line(cr([(x-26,B-176),(x-22,B-194),(x+22,B-194),(x+26,B-176)],False),9,(78,48,38),1,.4); p.thing(rr(x-29,B-34,58,25,7),'#d9cfbd',3,.5,shade=.2); p.thing(ell(x-12,B-22,6,6),'#c5442f',2.2,.2); p.thing(ell(x+12,B-22,6,6),'#e3b04f',2.2,.2)
    p.shine(cr([(x-76,B-116),(x-78,B-92),(x-72,B-72)],False),7,.55)
    # bowls, far left
    x=108; sit(x,56)
    for i,(c,b) in enumerate((('#8c3528','#e8c98e'),('#e9dcc0','#5d7f96'),('#5d7f96','#e9dcc0'))): bowl(p,x+(-1)**i*2,B-i*25,106-i*6,38,c,b)
    # chopping board with a carrot
    x=590; sit(x,98); p.thing([(x-104,B-8),(x-74,B-27),(x+94,B-27),(x+74,B-8)],'#e2b06c',3.8,.8,shade=.14,brush=p.strokeH,brushamt=.18); p.thing([(x-104,B-8),(x+74,B-8),(x+94,B-27),(x+94,B-17),(x+75,B+4),(x-104,B+4)],'#b67a40',3.4,.6,shade=.2)
    p.thing(cr([(x-58,B-24),(x-20,B-36),(x+6,B-34),(x+8,B-20),(x-16,B-16)]),'#e08338',3.4,.5,shade=.3)
    for a in (-.5,-.1,.35): leaf(p,x+6,B-27,a,26,'#74a35a')
    for i in range(3): p.thing(ell(x-44+i*19,B-13+i%2,9,6),'#ee9a4a',2.6,.4,shade=.15)
    # onigiri on a plate
    x=790; sit(x,70); onigiri(p,x+24,B-12,.95,False); onigiri(p,x-20,B-9,1.12); p.thing(cr([(x-78,B-15),(x,B-9),(x+78,B-15),(x+46,B+1),(x,B+3),(x-46,B+1)]),'#6f97a6',3.8,.6,shade=.28); p.line(cr([(x-60,B-9),(x,B-4),(x+60,B-9)],False),2,(236,226,200),.7,.2)
    # open bento
    x=1000; sit(x,112); T=B-66
    p.thing([(x-92,T),(x+92,T),(x+112,B-22),(x-112,B-22)],'#f0dfbb',4.2,.8,shade=.06)
    p.thing([(x-84,T+5),(x-6,T+5),(x-7,B-29),(x-101,B-29)],'#fbf5e4',2.6,1.2,shade=.12,mottle=.08)
    for _ in range(34): a,b=r.uniform(x-88,x-14),r.uniform(T+10,B-34); p.line([(a,b),(a+4,b+r.normal(0,1.5))],1.7,(214,198,164),.7,.1)
    p.thing(ell(x-51,T+20,10,7.5),'#c43f35',2.8,.4,shade=.3)
    p.thing([(x+4,T+5),(x+44,T+5),(x+47,T+22),(x+4,T+22)],'#7fae5d',2.6,.8,shade=.2)
    for a,b in ((13,8),(25,5),(37,9),(19,15),(32,15)): p.thing(ell(x+a,T+b+1,7.5,6.5),'#5f944c',2.2,.8,shade=.3)
    for i in range(2): p.thing(rr(x+53+i*18,T+4,17,19,4),'#f2c450',2.6,.5,shade=.22); p.line(ell(x+61+i*18,T+13,4,5,0,300),1.6,(188,128,44),.8,.2)
    p.thing([(x+4,T+27),(x+93,T+27),(x+99,B-28),(x+4,B-28)],'#e98a62',2.8,.9,shade=.22)
    for i in range(4): p.line(cr([(x+16+i*21,T+29),(x+22+i*21,T+34),(x+17+i*21,B-30)],False),2.2,(250,205,172),.85,.3)
    p.thing([(x-112,B-22),(x+112,B-22),(x+105,B+3),(x-105,B+3)],'#b8452f',4.2,.7,shade=.26); p.line([(x-100,B-15),(x+100,B-15)],2.4,(236,150,112),.6)
    # tea
    x=1218; sit(x,36); steam(p,x,B-62,40); p.thing(cr([(x-29,B-56),(x-27,B-18),(x-17,B),(x+17,B),(x+27,B-18),(x+29,B-56),(x,B-51)]),'#7d9a6a',3.8,.6,shade=.36); p.thing(ell(x,B-56,29,7),'#b8c98a',3.2,.4,shade=.08)
    p.line(cr([(x-25,B-34),(x,B-29),(x+25,B-34)],False),3,(232,222,190),.8,.4)
    x=1352; sit(x,44); 
    for i in range(3): p.thing(rr(x-44+i,B-21-i*20,88-i*2,21,8),('#c5654a','#efdcb8','#c5654a')[i],3.2,.8,shade=.22,mottle=.16)   # folded cloths
    # bamboo steamers
    x=1636; sit(x,108); steam(p,x,B-176,70)
    for i in range(2):
        y=B-62-i*58; p.thing([(x-101,y),(x+101,y),(x+101,y+56),(x+60,y+61),(x-60,y+61),(x-101,y+56)],'#d9a860',4.2,.9,shade=.3,depth=22,brush=p.strokeV,brushamt=.2)
        for z in (12,46): p.line(cr([(x-99,y+z),(x,y+z+5),(x+99,y+z)],False),4,(156,98,52),.85,.4)
    y=B-122; p.thing(cr([(x-105,y+4),(x-70,y-26),(x,y-38),(x+70,y-26),(x+105,y+4),(x,y+12)]),'#e6bd78',4.4,.9,shade=.24,brush=p.strokeH,brushamt=.16)
    for z in (9,20): p.line(cr([(x-88+z,y-z*.6),(x,y-z*.6-3+8),(x+88-z,y-z*.6)],False),2,(176,118,62),.6,.4)
    p.thing(rr(x-15,y-48,30,13,5),'#a4653a',3.4,.5,shade=.25)
    # chopsticks, far right
    x=1806; sit(x,34)
    for a,c in ((-16,'#8c3528'),(-7,'#a4653a'),(3,'#5b2f20'),(12,'#c9833d'),(19,'#8c3528')): p.thing([(x+a*.7-3,B-40),(x+a*.7+3,B-40),(x+a*1.5+2.4,B-138+abs(a)),(x+a*1.5-2.4,B-138+abs(a))],c,2.6,.4,shade=.2)
    p.thing(cr([(x-30,B-74),(x-28,B-6),(x-20,B),(x+20,B),(x+28,B-6),(x+30,B-70),(x+22,B-75),(x-22,B-75)]),'#e9dcc0',3.8,.6,shade=.32); p.line([(x-28,B-52),(x+28,B-52)],4,(93,127,150),.8,.5); p.line([(x-28,B-44),(x+28,B-44)],2,(93,127,150),.8,.5)
    p.save(OUT+'/painted-counter.webp',80)
