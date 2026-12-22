# Notes: social scaffolds, slow structures and the vine outgrowing the trellis

*22 December 2026. Thinking notes, not text for the paper. Written after the voice call, from your points and from the results already proved in the rewrite (Lemmas A8 to A11, Results R3 and R5).*

## 1. The picture in your words

- **Slow structures shape the movement of fast ones.** A policy, a curriculum, a constitution or a family routine changes slowly, and it sets how the faster parts move within it, for example the people inside an organisation. The slow structure is the trellis and the fast activity is the vine.
- **The slow structures between people are holding structures.** In your CRR picture they are the circles, and discrete action through time is the line. Winnicott's holding is the developmental version: a slower, steadier person gives a faster-changing one a range within which their own gestures can be tried and met.
- **The fastest structures right now** are not only our technologies. They are our children growing up. They are the layer that most needs a trellis, and they are growing up beside technologies that change faster than any trellis we have built.
- **Ontologies need both.** A research ontology has to be anchored and held steady, or nothing stays coherent. Ontogenesis, in Ingold's sense, says the ways of being and knowing are themselves growing and changing. The task is to hold the anchor steadily *and* revise it deliberately at the pace of development, not at the pace of the newest device.

## 2. What the mathematics already gives you

The tracker results in the paper are, read this way, a model of a trellis. They are proved (Appendix A, Lemmas A8 to A11).

**The gain is a read and write ratio.** At each step the slow layer moves a fraction K of the way towards what it has just read. So K is the share of each new reading that it writes into itself, and 1 − K is the share of its past that it keeps. I'm not aware that "read/write ratio" is a Friston term, so treat it as yours. It maps cleanly onto the active-inference picture, where the balance between prior and new evidence is set by their relative precision. The Kalman gain is the simplest exact case of that balance, and Friston's hierarchical models give slower levels the job of setting the context for faster ones (Kiebel, Daunizeau and Friston, 2008).

**The best trellis grows exactly as fast as the vine.** At the best gain, and only there, the layer's own steps have the same variance as the world's steps (Lemma A9).
- A trellis that holds too hard takes smaller steps than the world. It becomes a cage that pulls every learner back to a pattern no one can walk.
- A trellis that holds too lightly takes larger steps than the world, and holds nothing.
- When drift equals noise, the best gain is the golden ratio, about 0.618, so the best trellis keeps about 38% of its past at each step.

So the golden ratio isn't the only ratio here. It is the special case of a general rule: match your own travel to the travel of what you hold.

**Breakout speed.** As the world speeds up relative to the noise (ρ, drift over noise), the best trellis keeps less and less of its past (Lemma A10):

| Drift relative to noise (ρ) | Share of the past the best trellis keeps |
|---|---|
| 1 | 38% |
| 10 | 8% |
| 100 | 1% |

A trellis that is only rebuilt once every *m* steps is in the same position as one facing *m* times the drift. A policy revised once a decade, holding a practice that changes every month, is in a very fast world from the policy's point of view. In that limit, the best trellis copies the vine. It hasn't broken; it has stopped being a trellis.

**The vine writing back into the trellis.** Now suppose part of what the trellis reads is its own echo: the culture reading texts made by systems trained on that culture, or children's worlds filled with content tuned to what they already clicked. Lemma A11 says that once that echoed share passes 1 − K\*, no adjustment of the gain recovers the best setting.

**Putting the two together.** As far as I can see, this is the ratio you were reaching for. The trellis can still hold only while

> **echo share < the weight the best trellis can give its past, that is, a < 1 − K\*(m·ρ).**

- The left side is how much of what the slow layer reads is the fast layer's echo of the slow layer.
- The right side falls roughly as 1/(m·ρ) as the world speeds up or the trellis updates more rarely.
- When drift equals noise and the trellis keeps pace, the limit is 38%. When drift is ten times the noise, it is 8%.

**The vine outgrows the trellis** when the fast layer moves so quickly, relative to how often the slow layer is renewed, that the echo it returns exceeds the small share of the past the slow layer can still afford to keep. This combines two results already in the paper, so it would need no new proof. It would need one paragraph.

## 3. Where the Eagle and Mole come in

- **What a trellis should store.** A slow layer that stores only means can give back only the averaged journey, which no one can walk (Result R5). A slow layer that stores whole routes, as stories, apprenticeships and community archives do, can give back the order of moves that made each route a route (Result R3).
- **What only the routes carry.** In long journeys, about a seventh to a quarter of what separates one journey from another is the order of events (Result R4). A trellis built from means can never return that part.
- **So the trellis has to be social.** Shared scaffolds of meaning (community centres, arts centres, schools, rituals, the conversations between generations) are the places where whole routes are kept and re-grown, not averaged. Aesthetics is one way meaning crosses time without being flattened, since a work of art is a route kept whole.
- **Committees.** The committees result says these scaffolds work best as many overlapping holding structures, each able to hold a coherent view, meeting at their edges. One global trellis would be one pool.

## 4. Cautions

- The tracker is a model of one drifting quantity seen through noise. Applying it to policy, culture or children is a reading, not a theorem, and should be marked as one.
- "Read/write ratio" and "breakout speed" are your terms. If they go into a paper, define them through K and the condition above, so a reader can check them.
- Children as the fastest layer is a strong and humane point, but it's empirical and political as much as mathematical. One sentence, not a section.
- Your notes had already planned the trellis as the seed of a third essay. Spending it here gives this paper a better ending to §7. Saving it gives the third essay its spine. Either works.

## 5. If it goes into the rewrite

It would fit in §7.5, "Averaging fed back, and the slow layers", in about the space of the paragraph on Brand and Holling, which it could absorb:

> A policy, a curriculum or a constitution is a trellis, a slow structure that shapes how the faster life within it moves. The gain is its read and write ratio, the share of each new reading it writes into itself, and the best trellis grows exactly as fast as the vine. The vine outgrows the trellis when the echo it returns exceeds the share of the past that the best trellis can still keep, $a > 1-K^{*}(m\rho)$, and the fastest growth under way is not our technology but our children growing up beside it. A trellis that keeps whole routes, as communities, schools and arts centres do, can give back what a trellis of averages cannot.

That's about 120 words, and could replace about the same amount of the current §7.5.
