import numpy as np
P={'Mercury':(0.3871,0.24085),'Venus':(0.7233,0.61520),'Mars':(1.5237,1.88085),'Jupiter':(5.2026,11.862),'Saturn':(9.5549,29.457)}
def geo(r,T,t,phi):
    th=2*np.pi*t/T+phi; te=2*np.pi*t
    return np.unwrap(np.arctan2(r*np.sin(th)-np.sin(te), r*np.cos(th)-np.cos(te)))
res={}
for name,(r,T) in P.items():
    syn=1/abs(1/T-1)
    t=np.linspace(0,syn,20001)
    lam=geo(r,T,t,0.0)
    d=np.diff(lam)
    retro=(d<0).mean()
    travel=np.abs(d).sum(); net=abs(lam[-1]-lam[0]); S=travel-net
    # averaging over epochs: uniform phases phi
    phis=np.linspace(0,2*np.pi,720,endpoint=False)
    L=np.array([geo(r,T,t,p)-geo(r,T,t,p)[0] for p in phis])
    m=L.mean(0); dm=np.diff(m)
    Sm=np.abs(dm).sum()-abs(m[-1]-m[0])
    Smean=np.mean([np.abs(np.diff(x)).sum()-abs(x[-1]-x[0]) for x in L])
    lin=np.max(np.abs(m-(m[-1]-m[0])*t/syn))
    res[name]=(syn,retro,np.degrees(S),np.degrees(Smean),np.degrees(Sm),(dm<0).sum(),np.degrees(lin),np.degrees(net))
    print(f"{name:8s} synodic {syn:6.3f} yr | retro share {retro:5.1%} | Surplus one cycle {np.degrees(S):6.1f} deg (net {np.degrees(net):6.1f}) | mean Surplus over epochs {np.degrees(Smean):6.1f} | Surplus of mean {np.degrees(Sm):.4f} | mean backward steps {(dm<0).sum()} | max dev of mean from straight line {np.degrees(lin):.4f} deg")
