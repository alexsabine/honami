# "Pooling turns Time into Space": split each route's Surplus into a Space part (forced by the range of
# levels it visits) and a Time part (back-and-forth inside that range, which exists only in the order).
#   S = 2[(max - max(a,b)) + (min(a,b) - min)]  +  S_time,   S_time >= 0.
from itertools import permutations
from functools import lru_cache
import sys
def des(p): return sum(p[i]>p[i+1] for i in range(len(p)-1))
def routes(p):
    out=[]; 
    def go(q,tr):
        moves=[i for i in range(len(q)-1) if q[i]>q[i+1]]
        if not moves: out.append(tr); return
        for i in moves:
            r=list(q); r[i],r[i+1]=r[i+1],r[i]; r=tuple(r); go(r,tr+[des(r)])
    go(p,[des(p)]); return out
def split(t):
    a,b=t[0],t[-1]; C=sum(abs(t[k+1]-t[k]) for k in range(len(t)-1)); S=C-abs(b-a)
    Ssp=2*((max(t)-max(a,b))+(min(a,b)-min(t))); return S,Ssp,S-Ssp
for n in (4,5,6):
    tot=[0,0,0]; mtot=[0,0,0]; starts=0; spaced=0; nroutes=0
    for p in permutations(range(1,n+1)):
        R=routes(p)
        if len(R)<2: continue
        L=len(R[0]); m=[sum(r[k] for r in R)/len(R) for k in range(L)]
        for r in R:
            s=split(r); nroutes+=1
            for i in range(3): tot[i]+=s[i]/len(R)
        ms=split(m)
        for i in range(3): mtot[i]+=ms[i]
        starts+=1
    print(f"n={n}: {starts} starts with >1 route | routes: mean Surplus per start {tot[0]/starts:.3f} = Space {tot[1]/starts:.3f} + Time {tot[2]/starts:.3f}"
          f" | pooled journey: Surplus {mtot[0]/starts:.3f} = Space {mtot[1]/starts:.3f} + Time {mtot[2]/starts:.3f}")
    sys.stdout.flush()
R=routes(tuple(range(6,0,-1))); 
sp=sum(split(r)[1] for r in R); print("Reversed line of six:",len(R),"routes; total Space part",sp,"(all Surplus is Time)")
