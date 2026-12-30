"""Brushes for the hand-painted look: mottled fills, soft light and uneven ink outlines."""
import math, zlib, numpy as np
from PIL import Image, ImageDraw, ImageFilter
INK=(84,40,29)
def hexc(c): return tuple(int(c[i:i+2],16) for i in (1,3,5)) if isinstance(c,str) else c
def blur(a,r):
    if r<.3: return a
    return np.asarray(Image.fromarray((np.clip(a,0,1)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(r)),dtype='float32')/255
class M:
    """a mask that only covers its own corner of the picture"""
    def __init__(s,a,y,x): s.a=a; s.y=y; s.x=x
    def box(s,H,W):
        h,w=s.a.shape; y0,x0=max(0,s.y),max(0,s.x); y1,x1=min(H,s.y+h),min(W,s.x+w)
        return None if y1<=y0 or x1<=x0 else ((slice(y0,y1),slice(x0,x1)),s.a[y0-s.y:y1-s.y,x0-s.x:x1-s.x])
    def grow(s,n): return M(np.pad(s.a,n),s.y-n,s.x-n)
    def __mul__(s,k): return M(s.a*k,s.y,s.x)
class Paint:
    def __init__(s,w,h,k,seed=1,bg=None):
        s.k=k; s.W=int(w*k); s.H=int(h*k); s.R=np.random.default_rng(seed)
        s.rgb=np.zeros((s.H,s.W,3),'float32'); s.a=np.zeros((s.H,s.W),'float32')
        s.fine=s.noise(3*k,3*k,2); s.mott=s.noise(38*k,30*k,4); s.warm=s.noise(70*k,60*k,3); s.strokeH=s.noise(60*k,2.6*k,3); s.strokeV=s.noise(2.6*k,60*k,3)
        if bg: s.rgb[:]=np.array(hexc(bg),'float32')/255; s.a[:]=1
    def noise(s,sx,sy,oct=3):
        out=np.zeros((s.H,s.W),'float32'); amp=1; t=0
        for _ in range(oct):
            gw,gh=max(2,int(s.W/max(sx,1))+2),max(2,int(s.H/max(sy,1))+2)
            g=Image.fromarray(s.R.random((gh,gw)).astype('float32')*2-1).resize((s.W,s.H),Image.BICUBIC)
            out+=np.asarray(g)*amp; t+=amp; amp*=.55; sx/=2; sy/=2
        return out/t
    # ---------- paths, in drawing units
    def wob(s,p,amp=1.0,closed=True,step=3,wave=34):
        p=np.array(p,float); q=np.vstack([p,p[:1]]) if closed else p
        d=np.hypot(*np.diff(q,axis=0).T); c=np.r_[0,np.cumsum(d)]; L=c[-1]; n=max(8,int(L/step)); t=np.linspace(0,L,n,endpoint=not closed)
        x=np.interp(t,c,q[:,0]); y=np.interp(t,c,q[:,1])
        def nz():
            m=max(3,int(L/wave)); v=s.R.normal(0,.6,m+ (0 if closed else 1)); 
            if closed: v=np.r_[v,v[:1]]
            u=np.linspace(0,len(v)-1,n,endpoint=not closed); i=np.minimum(u.astype(int),len(v)-2); f=u-i; f=f*f*(3-2*f); return v[i]*(1-f)+v[i+1]*f
        return np.c_[x+nz()*amp,y+nz()*amp]
    def raster(s,P,pad,draw):
        P=np.array(P)*s.k; x0,y0=(np.floor(P.min(0))-pad).astype(int); x1,y1=(np.ceil(P.max(0))+pad).astype(int)
        x0=max(x0,-60); y0=max(y0,-60); x1=min(x1,s.W+60); y1=min(y1,s.H+60)
        if x1<=x0 or y1<=y0: return M(np.zeros((1,1),'float32'),0,0)
        im=Image.new('L',((x1-x0)*3,(y1-y0)*3)); draw(ImageDraw.Draw(im),(P-(x0,y0))*3)
        return M(np.asarray(im.resize((x1-x0,y1-y0),Image.BOX),dtype='float32')/255,y0,x0)
    def mask(s,p,soft=0):
        m=s.raster(p,int(4+soft*3*s.k),lambda d,P:d.polygon([tuple(q) for q in P],fill=255))
        if soft: m.a=blur(m.a,soft*s.k)
        return m
    def over(s,m,col):
        """lay colour (array or tuple 0..1) over the picture through a mask"""
        c=np.asarray(col,'float32')
        if isinstance(m,M):
            b=m.box(s.H,s.W)
            if b is None: return
            sl,m0=b
            if c.ndim==3 and c.shape[:2]!=m0.shape: c=c[sl]
        else: sl,m0=(slice(None),slice(None)),m
        m0=np.clip(m0,0,1); a=s.a[sl]; na=m0+a*(1-m0); d=np.maximum(na,1e-5)[...,None]
        s.rgb[sl]=(c*m0[...,None]+s.rgb[sl]*(a*(1-m0))[...,None])/d; s.a[sl]=na
    def fill(s,m,color,shade=.22,mottle=.10,brush=None,brushamt=.10,depth=14,light=(-.5,-1)):
        dp=depth*s.k; m=m.grow(int(dp*1.3)); A=m.a; b=m.box(s.H,s.W)
        ys,xs=np.where(A>.02)
        if b is None or not len(ys): return
        h,w=A.shape; c=np.array(hexc(color),'float32')/255
        gy=((np.arange(h)-ys.min())/max(1,np.ptp(ys))*2-1).astype('float32')[:,None]; gx=((np.arange(w)-xs.min())/max(1,np.ptp(xs))*2-1).astype('float32')[None]
        g=-np.clip(gy*.67+gx*.33,-1,1); bl=blur(A,dp*.6); ox,oy=int(-light[0]*dp*.5),int(-light[1]*dp*.5)
        edge=np.clip(A-np.roll(bl,(-oy,-ox),(0,1)),0,1); rim=np.clip(A-np.roll(bl,(oy,ox),(0,1)),0,1)   # shadow side, lit side
        v=1+g*shade*.55-edge*shade*1.15+rim*shade*.55; sl,a=b; v=v[sl[0].start-m.y:sl[0].stop-m.y,sl[1].start-m.x:sl[1].stop-m.x]
        v=v+s.mott[sl]*mottle+s.fine[sl]*mottle*.28
        if brush is not None: v=v+brush[sl]*brushamt
        col=c*v[...,None]+np.clip(1-v,0,.6)[...,None]*np.array([.12,.0,-.05],'float32')*c.mean()*1.2+np.clip(v-1,0,.4)[...,None]*np.array([.10,.05,-.10],'float32')   # shadows go warm, not grey
        col=col+s.warm[sl][...,None]*np.array([.020,.002,-.022],'float32')
        s.over(M(a,sl[0].start,sl[1].start),np.clip(col,0,1))
    def ink(s,p,w=3.2,color=INK,op=.96,closed=True,vary=.38):
        P=s.wob(p,.25,closed,1.1/max(.6,1)); n=len(P); m=max(4,int(n/22)); v=s.R.random(m+1); v[-1]=v[0] if closed else v[-1]
        u=np.linspace(0,m-1e-3,n); i=u.astype(int); f=u-i; r=(v[i]*(1-f)+v[i+1]*f)*2-1; rad=w/2*(1+vary*r)
        if not closed:
            e=np.minimum(np.arange(n),np.arange(n)[::-1])/max(1,min(n*.22,16)); rad=rad*np.clip(.35+.65*e,0,1)
        def dots(d,Q):
            for (X,Y),r in zip(Q,rad*s.k*3): d.ellipse((X-r,Y-r,X+r,Y+r),fill=255)
        m=s.raster(P,int(w*s.k)+4,dots); b=m.box(s.H,s.W)
        if b is None: return
        sl,a=b; s.over(M(a*np.clip(op+s.fine[sl]*.16,0,1),sl[0].start,sl[1].start),np.array(hexc(color),'float32')/255*(1+s.mott[sl][...,None]*.18))
    def shadow(s,m,dx=0,dy=6,soft=8,op=.35,color=(58,24,14)):
        n=m.grow(int(soft*3*s.k)); s.over(M(blur(n.a,soft*s.k)*op,n.y+int(dy*s.k),n.x+int(dx*s.k)),np.array(color,'float32')/255)
    def thing(s,p,color,ink=3.4,amp=1.0,clip=None,**kw):
        q=s.wob(p,amp); m=s.mask(q); s.fill(m,color,**kw)
        if ink: s.ink(q,ink)
        return m
    def line(s,p,w=2,color=INK,op=.85,amp=.6): s.ink(s.wob(p,amp,False),w,color,op,False)
    def glow(s,cx,cy,rx,ry,color=(255,222,150),op=.5,power=2.0,top=-60):
        Y,X=np.mgrid[0:s.H,0:s.W].astype('float32'); r=np.hypot((X-cx*s.k)/(rx*s.k),(Y-cy*s.k)/(ry*s.k)); s.over(np.clip(1-r,0,1)**power*op*np.clip((Y/s.k-top)/50,0,1),np.array(color,'float32')/255)
    def shine(s,p,w=4,op=.6,color=(255,250,234)): s.ink(s.wob(p,.4,False),w,color,op,False)
    def save(s,name,q=82,opaque=False):
        a=np.clip(s.rgb,0,1)*255; a+=s.R.normal(0,1.2,a.shape[:2])[...,None]; a=np.clip(a,0,255).astype('uint8')
        im=Image.fromarray(a) if opaque else Image.fromarray(np.dstack([a,(np.clip(s.a,0,1)*255).astype('uint8')]))
        im.save(name,quality=q,method=6)
        import os; print(name.split('/')[-1],im.size,os.path.getsize(name)//1024,'KB')
# ---------- shapes
def rr(x,y,w,h,r=6,n=6):
    o=[]
    for cx,cy,a in ((x+w-r,y+r,-90),(x+w-r,y+h-r,0),(x+r,y+h-r,90),(x+r,y+r,180)): o+=[(cx+r*math.cos(math.radians(a+90*i/n)),cy+r*math.sin(math.radians(a+90*i/n))) for i in range(n+1)]
    return o
def ell(cx,cy,rx,ry,a0=0,a1=360,n=48): return [(cx+rx*math.cos(math.radians(a0+(a1-a0)*i/n)),cy+ry*math.sin(math.radians(a0+(a1-a0)*i/n))) for i in range(n+(a1-a0<360))]
def cr(P,closed=True,n=8):
    P=[tuple(p) for p in P]; o=[]; N=len(P); g=(lambda i:P[i%N]) if closed else (lambda i:P[min(max(i,0),N-1)])
    for i in range(N if closed else N-1):
        a,b,c,d=map(np.array,(g(i-1),g(i),g(i+1),g(i+2)))
        for j in range(n): t=j/n; o.append(tuple(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3)))
    return o if closed else o+[P[-1]]
# ---------- things that appear in more than one painting
def onigiri(p,x,y,s=1,face=True):
    f=lambda pts:[(x+a*s,y+b*s) for a,b in pts]
    p.thing(f(cr([(0,-68),(13,-60),(27,-36),(38,-12),(31,-1),(0,0),(-31,-1),(-38,-12),(-27,-36),(-13,-60)])),'#fbf4e2',3.8,.7,shade=.16,depth=12)
    p.thing(f(rr(-13,-25,26,25,3)),'#3b4a3a',2.8,.5,shade=.3)
    if face:
        for d in (-1,1): p.thing(f(ell(d*11,-37,2.3,2.8)),'#4a2318',0,.05,shade=0); p.over(p.mask(f(ell(d*19,-31,5,3)),1)*.6,np.array([.95,.62,.52],'float32'))
        p.line(f(cr([(-4,-34),(0,-31.5),(4,-34)],False)),1.8,INK,.9,.05)
def bowl(p,x,y,w,h,c,band=None):
    f=cr([(x-w/2,y-h),(x-w*.44,y-h*.45),(x-w*.2,y-3),(x,y),(x+w*.2,y-3),(x+w*.44,y-h*.45),(x+w/2,y-h),(x,y-h+2)]); m=p.thing(f,c,3.2,.6,shade=.34)
    if band: p.line(cr([(x-w*.46,y-h*.66),(x,y-h*.56),(x+w*.46,y-h*.66)],False),3.2,hexc(band),.85,.3)
def leaf(p,x,y,a,l,c):
    ca,sa=math.cos(a),math.sin(a); f=lambda u,v:(x+u*ca-v*sa,y+u*sa+v*ca)
    p.thing(cr([f(0,0),f(l*.35,-l*.3),f(l*.75,-l*.22),f(l,0),f(l*.72,l*.24),f(l*.32,l*.28)],n=5),c,2.3,.4,shade=.3); p.line([f(l*.1,0),f(l*.8,0)],1.2,(38,66,38),.5,.2)
def plant(p,x,y):
    G=['#5f8f4d','#74a35a','#4d7c45','#86b065']; r=p.R
    for vx,vy,n in ((34,96,8),(52,58,6),(-30,40,4)):
        path=cr([(x+vx*.3,y-50),(x+vx*.8,y-46),(x+vx,y-10),(x+vx+4,y+vy*.5),(x+vx-3,y+vy)],False); p.line(path,2.4,(62,92,52),.95)
        for i in range(n):
            q=path[int((i+2)/(n+2)*(len(path)-1))]; leaf(p,q[0],q[1],(.5 if i%2 else 2.5)+r.normal(0,.2),21-i*.9,G[i%4])
    for a,l in ((-2.9,34),(-2.5,40),(-2.0,42),(-1.55,46),(-1.1,42),(-.65,40),(-.2,34),(-2.25,28),(-.9,28)): leaf(p,x+a*2,y-50,a,l,G[int(l)%4])
    p.thing(cr([(x-31,y-49),(x-29,y-22),(x-19,y-1),(x+19,y-1),(x+29,y-22),(x+31,y-49)]),'#5d7f96',3.6,.7,shade=.36); p.thing(rr(x-34,y-55,68,13,5),'#e9dcc0',3.4,.6,shade=.2)
def daruma(p,x,y,s=1):
    f=lambda pts:[(x+a*s,y+b*s) for a,b in pts]
    p.thing(f(cr([(0,-82),(28,-74),(39,-46),(35,-14),(20,-1),(-20,-1),(-35,-14),(-39,-46),(-28,-74)])),'#c5442f',3.8,.7,shade=.4,depth=18)
    p.thing(f(cr([(0,-62),(22,-66),(28,-46),(16,-30),(0,-33),(-16,-30),(-28,-46),(-22,-66)])),'#f6e4c3',2.6,.4,shade=.14)
    for d in (-1,1):
        p.line(f(cr([(d*4,-55),(d*13,-60),(d*21,-56)],False)),4,INK,.95,.2); p.thing(f(ell(d*11,-46,4,4.6)),'#4a2318',0,.1,shade=0)
    p.line(f(cr([(-5,-38),(0,-35),(5,-38)],False)),2.2,INK,.9,.1)
    for d in (-1,1): p.line(f(cr([(d*9,-22),(d*20,-18),(d*17,-8)],False)),3,(236,186,92),.95,.3)
    p.line(f([(0,-24),(0,-8)]),3,(236,186,92),.95,.3)
