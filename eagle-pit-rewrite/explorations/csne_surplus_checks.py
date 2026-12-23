# Toy re-creations of the structure of six cs.NE papers (17-23 Dec 2026), checked with the paper's tools:
# two rulers on one record, Surplus = travel beyond the direct line, pooling across runs, and what is made vs found.
# These are NOT audits of the papers: their data and code were not used.
import numpy as np
rng=np.random.default_rng(7)
def surplus(x): x=np.asarray(x,float); return np.abs(np.diff(x)).sum()-abs(x[-1]-x[0])
def report(name,runs):
    runs=np.asarray(runs,float); m=runs.mean(0)
    S=np.array([surplus(r) for r in runs]); Sm=surplus(m)
    print(f"  {name}: mean Surplus of runs {S.mean():.3f} | Surplus of pooled curve {Sm:.3f} | runs smoother than the pool {np.mean(S<Sm-1e-12):.1%} | runs that never step back {np.mean(S<1e-12):.1%}")

print("A. Lempel-Ziv complexity and neuron order (cf. 2612.27438)")
def lz76(s):  # Lempel-Ziv phrase count (LZ78 parsing), a standard compressibility count
    seen=set(); w=''; c=0
    for ch in s:
        w+=ch
        if w not in seen: seen.add(w); c+=1; w=''
    return c+(1 if w else 0)
N,T=60,80
X=np.zeros((N,T),int); X[:,0]=rng.random(N)<0.3
for t in range(1,T):  # ring-lattice spreading: each neuron copies a near neighbour with noise
    nb=(np.arange(N)+rng.integers(-1,2,N))%N; X[:,t]=np.where(rng.random(N)<0.9,X[nb,t-1],rng.random(N)<0.3)
c0=lz76(''.join(map(str,X.T.flatten())))  # read time step by time step, all neurons at each step
cr=[lz76(''.join(map(str,X[rng.permutation(N)].T.flatten()))) for _ in range(200)]
print(f"  same activity, neurons in lattice order: LZ = {c0} | random relabellings: median {np.median(cr):.0f}, range {min(cr)}-{max(cr)}")
print("  The data are fixed; the score moves with the order of rows alone (made: the order; found: its consequence).")

print("B. Decodable vs clusterable (cf. 2612.25262)")
def probe(Z,y):
    A=np.c_[Z,np.ones(len(Z))]; W=np.linalg.lstsq(A,np.eye(y.max()+1)[y],rcond=None)[0]; return (A@W).argmax(1).__eq__(y).mean()
def kmeans_acc(Z,y,k,it=50):
    best=0
    for _ in range(10):
        C=Z[rng.choice(len(Z),k,replace=False)]
        for _ in range(it):
            lab=((Z[:,None]-C[None])**2).sum(2).argmin(1)
            C=np.array([Z[lab==j].mean(0) if (lab==j).any() else C[j] for j in range(k)])
        acc=sum(np.bincount(y[lab==j],minlength=k).max() for j in range(k) if (lab==j).any())/len(y); best=max(best,acc)
    return best
k,n=4,200; y=np.repeat(np.arange(k),n)
Z1=np.eye(k)[y]*3+rng.normal(0,0.6,(k*n,k))                       # tight blobs
Z2=np.eye(k)[y]*3+rng.normal(0,0.6,(k*n,k)); Z2[:,0]+=rng.normal(0,25,k*n)  # same classes, one huge nuisance axis
print(f"  representation 1: probe {probe(Z1,y):.2f}, clustering {kmeans_acc(Z1,y,k):.2f}")
print(f"  representation 2: probe {probe(Z2,y):.2f}, clustering {kmeans_acc(Z2,y,k):.2f}")
print("  One object per representation, two rulers; the rulers disagree about which is better.")

print("C. Epistatic search: one ruler monotone, another wanders (cf. 2612.35760)")
Nn,K=24,3; tab=rng.random((Nn,2**(K+1))); nbr=[rng.choice([j for j in range(Nn) if j!=i],K,replace=False) for i in range(Nn)]
def contrib(g): return np.array([tab[i,int(''.join(map(str,[g[i],*g[nbr[i]]])),2)] for i in range(Nn)])
runsF,runsG=[],[]
for r in range(300):
    g=rng.integers(0,2,Nn); c=contrib(g); F=[c.mean()]; G=[c[:8].mean()]
    for s in range(150):
        h=g.copy(); h[rng.integers(Nn)]^=1; ch=contrib(h)
        if ch.mean()>=c.mean(): g,c=h,ch
        F.append(c.mean()); G.append(c[:8].mean())
    runsF.append(F); runsG.append(G)
report("global ruler (total fitness, accept-if-better)",runsF); report("local ruler (fitness of the first 8 loci)",runsG)
print("  On the ruler the search accepts on, nothing goes back; on a part-ruler, moves step back and later pay off.")

print("D. Pattern repair after perturbation (cf. 2612.36814)")
runs=[]
for r in range(500):
    th=rng.uniform(0,2*np.pi); w=rng.uniform(0.25,0.6); z=np.exp(1j*th)*1.0; d=[abs(z-0.3)]
    for t in range(60): z=0.3+(z-0.3)*0.9*np.exp(1j*w)+0.02*(rng.normal()+1j*rng.normal()); d.append(abs(z))
    runs.append(d)
report("distance from target pattern",runs)
print("  Each repair overshoots and swings back; the pooled repair curve swings far less than any run.")

print("E. Swarm optimisation curves (cf. 2612.36591)")
def rastrigin(x): return 10*x.shape[-1]+(x**2-10*np.cos(2*np.pi*x)).sum(-1)
best,cur=[],[]
for r in range(100):
    P=rng.uniform(-5,5,(30,5)); V=np.zeros_like(P); pb=P.copy(); pf=rastrigin(P); gb=pb[pf.argmin()]; B=[pf.min()]; C=[rastrigin(P).mean()]
    for t in range(100):
        V=0.7*V+1.5*rng.random(P.shape)*(pb-P)+1.5*rng.random(P.shape)*(gb-P); P=P+V; f=rastrigin(P)
        u=f<pf; pb[u]=P[u]; pf[u]=f[u]; gb=pb[pf.argmin()]; B.append(pf.min()); C.append(f.mean())
    best.append(B); cur.append(C)
report("best-so-far fitness (the usual plotted curve)",best); report("current swarm mean fitness",cur)
print("  The usual curve has zero Surplus by construction: a ruler that cannot show a setback.")

print("F. Learning curves pooled over runs (cf. 2612.37237; Estes, 1956)")
runs=[]
for r in range(400):
    t0=rng.integers(10,50); c=np.where(np.arange(60)<t0,0.1,0.6)+rng.normal(0,0.04,60); runs.append(c)
runs=np.array(runs); m=runs.mean(0); jumps=np.array([np.abs(np.diff(r)).max() for r in runs])
report("gaze-on-target per trial",runs)
print(f"  every run learns in one jump of about {np.median(jumps):.2f}; the pooled curve's largest step is {np.abs(np.diff(m)).max():.3f}, a gradual rise no run shows")
