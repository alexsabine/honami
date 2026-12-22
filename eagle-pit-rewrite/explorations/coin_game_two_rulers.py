# Peters' multiplicative coin game under the paper's tools: two rulers, pooling, Surplus.
import numpy as np
rng=np.random.default_rng(1); N=200000; T=40
f=np.where(rng.random((N,T))<0.5,1.5,0.6)
W=np.hstack([np.ones((N,1)),np.cumprod(f,1)])
def surplus(x): return np.abs(np.diff(x,axis=-1)).sum(-1)-np.abs(x[...,-1]-x[...,0])
m=W.mean(0); L=np.log(W); ml=L.mean(0)
print("Exact mean wealth after 40 rounds 1.05^40 =",round(1.05**40,2), "| simulated", round(m[-1],2))
print("Mean wealth path steps back:",(np.diff(m)<0).sum(),"of",T)
print("Mean log-wealth path steps back:",(np.diff(ml)<0).sum(),"of",T,"| exact drift per round",round(0.5*np.log(1.5*0.6),4))
print("Share of players who ever step back:",(np.diff(W,axis=1)<0).any(1).mean())
print("Share ending below where they started:",round((W[:,-1]<1).mean(),3))
print("Share ending above the mean:",round((W[:,-1]>m[-1]).mean(),4))
print("Median final wealth:",round(np.median(W[:,-1]),3))
print("Mean Surplus (wealth ruler):",round(surplus(W).mean(),2),"| Surplus of mean path:",round(surplus(m),4))
print("Mean Surplus (log ruler):",round(surplus(L).mean(),2),"| Surplus of mean log path:",round(surplus(ml),4))
top=np.sort(W[:,-1])[::-1]; print("Share of total final wealth held by top 1%:",round(top[:N//100].sum()/top.sum(),3))
