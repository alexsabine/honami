# Minimal edits for arXiv: "Does the Eagle Know What Is in the Pit?"

21 December 2026. This document combines four sets of comments:

- **R0**: my first check of this session (`arxiv_check_eagle_pit.md`).
- **R1**: LLM 1 (GPT 6.3 Astra), pasted into your message.
- **R2**: LLM 2 (anonymous GPT 6.3 Astra), sent as `arxiv_pre_submission_review.md` and `check_reversed_routes.py`.
- **Your header request.**

These are all the outside reviews: the message held two (LLM 1 pasted, LLM 2 in the zip).

Page numbers refer to the 47-page PDF (PHTE-D-26-02692). In each edit, the "old" text is copied from that PDF.

---

## 0. Method: Eagle and Mole for the reviews

The paper's method is applied to the reviews themselves. Each reviewer is a **Mole**: a local reading from one standpoint. Where Moles disagree, they are not averaged, since averaging cancels exactly the points in dispute (Lemma A5). Each disagreement is settled on an **Eagle** ruler, meaning one that no reviewer chose:

- the primary source (Zhang et al. 2025, the arXiv PDF);
- an exact recount, run on two independent codes;
- the archived per-run records;
- your own memory record.

Where every Mole agrees, the point is adopted, but only once it has been checked against the Eagle as well. Agreement alone is not enough, because three models that read the same PDF are not independent.

### Conflicts, and how the Eagle settles them

| # | Point | What the Moles say | Eagle reading (checked here) | Verdict |
|---|---|---|---|---|
| C1 | Which frozen cells produced the published DG table | R2: Zhang et al.'s Fig. 7 caption "explicitly identifies stuck frozen cells". Your Oct. memory note (`NOTE.md`): the paper defines both kinds, so the kind used "can't be determined". | Primary source: the Glossary defines **both** movable and immovable frozen cells. The Fig. 7 caption and the DG section (p. 12 of their arXiv PDF) say only "Frozen Cells", "broken cells" and "defective cells". **Neither says movable or immovable.** | R2's factual claim is **wrong**. R2's underlying worry is fair: a referee may say the stuck condition is the faithful one. Edit E6 fixes this with one sentence. |
| C2 | Why backward steps fall by 61% | R0: per move it is flat. R1: "largely because the journeys shorten". R2: "per-move nearly constant". Essay 2: "came **entirely** from the fall in work". | Records: 626 → 243 is a ratio of 0.388. Moves 2,466 → 975 is a ratio of 0.395. Rises per move 0.254 → 0.249 is a ratio of 0.981. On a log scale, **98%** of the fall comes from the shorter walk and 2% from the rate. | All agree in substance. "Entirely" (Essay 2) slightly overstates it, and "largely" understates it. Use **"almost entirely"**. |
| C3 | Abstract length | R1: about 2,182 characters. R2: about 2,180. R0: not checked. | Extracted: **2,186** characters, against arXiv's metadata limit of **1,920**. | All agree. Use a shorter *metadata* abstract (E1). The PDF abstract can stay as it is. |
| C4 | Whether averaging extends to n = 9 | R2: computed, and suggests extending once validated. | Recomputed here two ways: R2's script, and your own `surplus_lab.averaged_journey`. Both give 29,258,366,996,258,488,320 routes, mean route Surplus 15.2113, averaged Surplus **0**, and **0** rises. | Confirmed. This is optional: adding it means shipping the check in `anc/` (§3). |
| C5 | "Adding routes … can never add Surplus" (p. 20) | R2: false, with a counterexample. R0 and R1 missed it. | Recomputed. The route (2,1,1,1,0) has Surplus 0. Adding (2,1,2,1,0) gives the average (2,1,1.5,1,0), which has Surplus **1**. The lemma bounds the average by the *mean of its members*; it does not bound it by the old average. | **R2 is right; I missed this.** It must be fixed (E7). |
| C6 | "The inequality alone does not need the common endpoints" (p. 35) | R2: clarify that this means the travel inequality. | (0,2,2) and (0,0,−2) each have Surplus 0, but their average (0,1,0) has Surplus 2. | R2 is right. Fix the parenthesis (E11) and p. 21 (E9). |
| C7 | "Every route must stumble, and the average does not" (p. 16) | R1 and R2: soften it. | Table 2 says the average is smoother than the *smoothest* route. It does not say the average has zero Surplus. | Both are right. Fix it (E5). |
| C8 | arXiv primary category | R0: cs.CY or physics.hist-ph. R2: cs.NE, to follow Zhang et al. | Zhang et al. is filed under cs.NE (confirmed on the abs page). Your paper is mostly philosophy of technology. | This is your call. See §4. |
| C9 | Whether to cite Snowden (R1 only) | R1 offers a quotation and says it is verified. | Not verified here. A new citation is not needed to fix any error. | Optional. Verify the quotation at the source before using it. |
| C10 | Lemma A10 square root, and the absolute-value signs on p. 29 | R2 raised both, then withdrew them. | Both are typeset correctly. | No change. |

---

## 1. Required edits (minimal set)

### Header: your request

**E0. Title block (p. 1).** Old:

```
Alexander Sabine
Active Inference Institute (Board of Directors); Honami, Isle of Wight, United Kingdom
alexander@activeinference.institute   ORCID 0000-0001-8462-2656
21 December 2026
```

New:

```
Alexander Sabine
alexander@activeinference.institute
```

In LaTeX this is likely `\author{Alexander Sabine\\ \texttt{alexander@activeinference.institute}}` together with `\date{}`. I can't see your `.tex`, so match your own macro names. If you want to keep the date, keep `\date{21 December 2026}`; you asked only for the name and the email.

### Submission mechanics

**E1. arXiv metadata abstract (1,920-character limit).** Paste the text below into the arXiv form; the PDF can keep its longer abstract. It is 1,823 characters. It carries the qualifications from C2, C3 and C7, and the n ≤ 8 range.

> Zhang, Goldstein and Levin reported that self-sorting arrays show delayed gratification: they step away from the sorted state to gain later, and more so when frozen cells are added. I show that the backward steps exist on one ruler and not on another. On the global count of inversions every move goes forward; on the local count of descents, used for the published score, moves can go back. A pre-registered reproduction on the authors' code finds that the published rise with frozen cells does not reproduce as the code is published. In an exploratory comparison with stuck cells, the score rises by 20% while backward steps fall by 61%, almost entirely because the walks shorten; reordering the same moves changes the score sixfold. I argue that the reading lies in the choice of ruler. I then ask what happens when local journeys are pooled. A short lemma shows that averaging routes with a common start and end never gives more Surplus, the distance travelled beyond the direct line, than the routes have on average, and removes it exactly where routes disagree in sign. Exact counts up to eight elements show that the equal-weight average of every local journey from a reversed line never steps back. For seven elements, in 93% of starts where every route must step back, the average is smoother than any route that can be walked. The result depends on the weighting: under a random scheduler it rises once at five elements. The averaged journey is both made and found, in Winnicott's sense: an exact example of a Platonic-looking form produced downstream of histories. I draw consequences for emergence, preference aggregation in AI alignment, model collapse and education, state predictions that could fail, and grade every claim as proved, counted, sampled, exploratory or interpretive. Code and data are provided.

**E2. p. 12, §3.6.** Old: `(Appendix Appendix C)`. New: `(Appendix C)`. This is a doubled `\ref` prefix: write `\ref{...}` after the word "Appendix", or use `\autoref` alone.

**E3. Appendix C file names.** They must match the bundle you actually upload. See §3.

### Factual fixes

**E4. Abstract, line 4 (PDF).** Old: `when immovable cells are added`. New: `when stuck cells are added`. This matches Table 1 and §3.4.

**E5. p. 16, §5.3.** Old:

> Every route must stumble, and the average does not, because the routes stumble at different moments.

New:

> Every route must stumble, and the average stumbles less than any of them, because the routes stumble at different moments.

**E6. p. 9, §3.4.** After the sentence ending `I call these *pushable* and *stuck* frozen cells.`, add:

> The original paper defines both kinds of frozen cell but does not say which produced its delayed-gratification table (Zhang et al., 2025, Glossary and Fig. 7).

**E7. p. 20, "Widening the light cone".** Old:

> The lemma says what that does under averaging: adding routes to an average can never add Surplus, and adds smoothness wherever the new routes stumble at different moments from the old.

New:

> The lemma says what that does under averaging: whatever routes are added, the average never has more Surplus than its routes have on average, and it gains smoothness wherever the new routes stumble at different moments from the old.

**E8. p. 11, §3.5.** Old:

> The global ruler misses nothing about the moves. It registers every exchange, and it does so exactly.

New:

> The global ruler misses no exchange. It registers every one, exactly, as a fall of one; what it does not record is which pair was exchanged.

This matches your own p. 9: "It cannot tell one route from another".

**E9. p. 21, §8.1.** Old:

> Merged copies do not share an end point, so there is no Surplus to compare, but the step-by-step fact

New:

> Merged copies do not share an end point, so the Surplus identity of the lemma does not apply, but the step-by-step fact

**E10. p. 17, §5.5.** Old: `In a line of a hundred, whatever the order, the Surplus lands within about 3% of the same value`. New: `In a line of a hundred, across the sampled orders, the Surplus typically lands within about 3% of the same value`. A coefficient of variation is not a bound.

**E11. p. 35, after Lemma A5.** Old: `(The inequality alone does not need the common endpoints.)` New:

> (The inequality for travel, Σ_k |𝔼Δ_k| ≤ Σ_k 𝔼|Δ_k|, does not need common endpoints; the statement about Surplus does.)

**E12. p. 13, §5.1.** Old: `0, 1.00, 2.62, 4.84, 7.68 and 11.13`. New: `0, 1.00, 2.61, 4.84, 7.68 and 11.13`. The exact value is 2.6146.

**E13. p. 38, after Lemma A11.** Old: `agrees with the formula to within 0.2% for echoes of 0 to 95%.` New: `agrees with the formula to within 0.4% for echoes of 0 to 90%.` The code simulates echoes of 0, 50, 70 and 90%; the worst deviation is 0.37%.

**E14. §1.4 (p. 4).** Old: `The results first appeared in two essays deposited on Zenodo (Sabine, 2026a,b);`. New:

> Most of the results first appeared in two essays deposited on Zenodo (Sabine, 2026a,b); the random-scheduler census, Result R3's pair chain, Corollary 2 and Lemmas A10–A11 are new here;

**E15. p. 29, §11.2.** Old: `and it is largest when the weight is evenly split.` New: `and it is largest when the mean rise equals the mean fall (for the Mole's unit steps, when the weight is evenly split between rising and falling).`

**E16. Footnote 5 (p. 25).** Old: `An ordinary memory chip stores each bit as a leaking charge`. New: `A DRAM chip stores each bit as a leaking charge`.

**E17. §3.6 AI statement (p. 12).** Old: `The author ran the sorting algorithms with both models, which were also used to process the records and to help compile and draft the text.` New: `Both models were used to run the sorting experiments, to process the records, and to help compile and draft the text.` The meaning is the same; the new wording is clearer.

---

## 2. Optional: recommended but not required

| | Edit | Source |
|---|---|---|
| O1 | p. 6, §2.5. Change `No work states, for trajectories, that averaging cancels …` to `I have not found a statement, for trajectories, that averaging cancels …`. | R2 and your memory note |
| O2 | Abstract and §1.4: the 20%/61% comparison is already labelled exploratory in §12. If you keep the PDF abstract long, insert `in an exploratory comparison,` before `the score rises by 20%`. | R1 and R2 |
| O3 | Conjecture C1. Change `Verified exactly for n = 3, …, 8` to `n = 3, …, 9` (n = 9: 2.93 × 10¹⁹ routes, mean route Surplus 15.211). Do this **only** if you ship the n = 9 check in `anc/`. | R2, verified here |
| O4 | Table 3 column header `r(score, rises)` → `r(score, rises per move)`. This is what the code computes (`br = B/swaps`). | R2, verified in the code |
| O5 | p. 29. Change `the only evidence that anyone learned anything` to `the only record of how anyone learned`. | R2 |
| O6 | Add Snowden (SenseMaker) after "Adding variety at each step is not the same thing." **Verify the quotation and URL first**; R1's version is not checked here. | R1 |
| O7 | R2's further softenings (pp. 15, 32–33) and new title subtitle. These are stylistic, not errors. | R2 |

Your memory note still lists four reference items to check: the Ingold year (2023 or 2024), the Bateson phrase, the Weil and Winnicott page numbers, and the footnote-1 URLs.

---

## 3. Code needed for the submission

Your public archive `eagle-mole-mathematics` is **byte-identical** on honami.co.uk and temporalgrammar.ai, and its zip matches the folder. It runs cleanly and reproduces every archived result. What it does not contain is what Appendix C promises:

| Appendix C names | What exists (honami.co.uk = temporalgrammar.ai) | Status |
|---|---|---|
| `code/surplus_lab.py` | `essay2/code/surplus_lab.py` | **present**, needs renaming or moving |
| `code/reproduce.py` | `essay2/code/reproduce.py` | **present**. Its lemma labels use the old numbering (A3, A6, A7/A8 should be A4, A7, A8/A9). |
| `code/checks_layers.py` → `results_layers.json` | `extra/extra_checks.py` → `extra_results.json` | **present** under another name |
| `code/reproduce_essay1.py` → `results_essay1.json` | `essay1/reproduce.py` → `essay1/results.json` | **present** under another name |
| `code/make_figs.py` (draws Figs. 1–4) | — | **MISSING.** The archive draws the Essay 2 versions of Figs. 2–4 ("children in the line"), not this paper's ("number of elements", new legends). Nothing draws this paper's Fig. 1. The older 3-D `fig_surplus` comes from `temporalgrammar/drafts/blake-200/figures3d.py`. |
| `data/raw_*.json` | `essay1/data`, `essay2/data` (identical) | **present** |
| `october_study/` (PREREG, runner, scorer, controls, two checks) | `essay1/original/` | **present**. The frozen-study extras (`FREEZE.json`, `HASHES.sha256`, `run_provenance.json`) are only in `honami/eagle-mole/DG_ruler_note_final_4_1.zip`. |
| The paper's LaTeX source, `.bib` and figure files | — | **MISSING from every repo.** arXiv needs it. |
| An n = 9 check (only if O3 is adopted) | — | **MISSING.** It is three lines added to `reproduce.py`, which already computes it in seconds. |

The smallest route forward: build `anc/` from the archive and edit Appendix C so its paths match. Only `make_figs.py` and the TeX source are genuinely missing; everything else is a rename. `temporalgrammar/drafts/blake-200/make_arxiv.sh` is the template: TeX at the top level, figures in `figs/`, and the archive unzipped into `anc/`.

---

## 4. Category (C8): your decision

- **Option A.** Primary **cs.CY** (Computers and Society), cross-listed to cs.NE, cs.AI and math.CO. This fits the paper's centre of gravity and is the least likely to be reclassified.
- **Option B.** Primary **cs.NE**, cross-listed to cs.AI, cs.CY and math.CO. This puts the paper next to Zhang et al. (cs.NE), where its target readers are, but a 47-page philosophy paper there risks being moved.

## Verification done for this document

- **Zhang et al. (arXiv:2401.05375):** text extracted from the PDF, then read the Glossary, the DG section and the Fig. 7 caption.
- **n = 9:** checked by R2's script and by your `surplus_lab.py`, and the two agree.
- **C5 and C6:** counterexamples recomputed.
- **C2:** decomposition computed from Table 3 and the records.
- **Abstract:** length measured from the PDF text.
- **Code:** the honami.co.uk and temporalgrammar.ai copies diffed against each other and against the zip.
