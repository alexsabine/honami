# The paper's tools on the primes: the actual primes as one walk, Cramer's random model as the pool.
import numpy as np
X=10**7
s=np.ones(X+1,bool); s[:2]=False
for p in range(2,int(X**.5)+1):
    if s[p]: s[p*p::p]=False
n=np.arange(X+1); pi=np.cumsum(s)
# Mobius function by sieve
mu=np.ones(X+1,np.int8); mu[0]=0
for p in np.nonzero(s)[0]:
    mu[p::p]*=-1; 
    if p*p<=X: mu[p*p::p*p]=0
M=np.cumsum(mu.astype(np.int64))
dens=np.zeros(X+1); dens[3:]=1/np.log(n[3:]); Li=np.cumsum(dens)   # Cramer mean = sum 1/log n
err=pi-Li; xs=np.unique(np.logspace(2,7,400).astype(int))
print("Pooled journey (Cramer mean) steps back:", (np.diff(Li)<0).sum())
print("pi(x) never steps back either; error pi - Cramer mean at 10^7:", round(err[X],1))
rng=np.random.default_rng(0); R=200; ce=[]
for _ in range(R):
    c=rng.random(X+1)<dens; ce.append(np.max(np.abs(np.cumsum(c)-Li)[xs[xs>1000]]/np.sqrt(xs[xs>1000])))
print("Max |error|/sqrt(x): real primes", round(np.max(np.abs(err[xs[xs>1000]])/np.sqrt(xs[xs>1000])),3), "| Cramer samples median", round(np.median(ce),3), "| real below share of samples", np.mean(np.array(ce)>np.max(np.abs(err[xs[xs>1000]])/np.sqrt(xs[xs>1000]))))
# Mertens walk: steps of +1/-1 on squarefree n. Surplus = travel beyond net.
st=mu[1:].astype(int); travel=np.abs(st).sum(); print("Mertens walk: steps",travel,"net",M[X],"Surplus",travel-abs(M[X]),"share of steps that go back",round((st==-1).sum()/travel,4) if M[X]>0 else round((st==1).sum()/travel,4))
print("Max |M(x)|/sqrt(x) for x in [100,1e7]:", round(np.max(np.abs(M[100:])/np.sqrt(n[100:])),3))
rw=[]; 
for _ in range(R):
    p=rng.permutation(st); W=np.cumsum(p); rw.append(np.max(np.abs(W[99:])/np.sqrt(n[100:])))
print("Same steps shuffled: median max |W|/sqrt(x)", round(np.median(rw),3), "| share of shuffles wilder than Mertens", np.mean(np.array(rw)>np.max(np.abs(M[100:])/np.sqrt(n[100:]))))
