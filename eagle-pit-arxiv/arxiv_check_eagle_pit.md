# Pre-arXiv check: "Does the Eagle Know What Is in the Pit?"

Checked 21 December 2026, against the submitted PDF (PHTE-D-26-02692, 47 pp.).

**What I checked against**

- The code archive `honami/eagle-mole-mathematics`. I ran all of it from a fresh copy, with a SHA256SUMS check first.
- Essay 1 on Zenodo, *The Eagle, the Mole and the Journey to B*, doi:10.5281/zenodo.25388808. I used the PDF from `drafts/blake-200`.
- The Substack version of Essay 1. Its README says it is the Zenodo essay word for word, so the Essay 1 comparison covers it.
- Essay 2 on Zenodo, *How the Mole Became the Eagle*, doi:10.5281/zenodo.25421250.
- The memory record in `Phoenix-1-/CONVERSATIONS/2026-12-19_mole_becomes_eagle` and `honami/mole-becomes-eagle`, including `CHECK_BEFORE_SUBMITTING.md`.

## Verdict

The mathematics and the numbers hold up. Every number in the paper that the code produces came out matching, apart from the small items in section B below. I also recounted Table 2 and Fig. 3 independently, with my own code in exact fraction arithmetic, and got the same values. The proofs of Lemmas A1–A11 and Corollaries 1–2 read correctly; I checked the algebra of A8, A9 and A10, and the A8 derivative numerically. Before posting, fix the items in section A. They concern what arXiv will actually host.

## A. Must fix before arXiv

1. **The code bundle that Appendix C describes does not exist yet.** None of `code/checks_layers.py`, `code/reproduce_essay1.py`, `code/make_figs.py`, `results_layers.json`, `results_essay1.json` or an `october_study/` folder appears in any repository or zip. The code that exists does the same jobs under other names:

   | Appendix C says | It actually lives in |
   |---|---|
   | `code/surplus_lab.py` | `essay2/code/surplus_lab.py` |
   | `code/reproduce.py` | `essay2/code/reproduce.py`. It also draws the figures, so there is no `make_figs.py`. |
   | `code/checks_layers.py` → `results_layers.json` | `extra/extra_checks.py` → `extra_results.json` |
   | `code/reproduce_essay1.py` → `results_essay1.json` | `essay1/reproduce.py` → `essay1/results.json` |
   | `october_study/` (PREREG, runner, scorer, controls, checks) | `essay1/original/` |
   | `data/raw_*.json` | present, in three places, byte-identical copies |
   | Fig. 1 (Surplus of 2413) | `fig_surplus.pdf` exists only in the Essay 2 Zenodo zip. Nothing in the archive draws it. |

   You can either rename and assemble an `anc/` tree that matches Appendix C, or rewrite Appendix C to match the archive. `drafts/blake-200/make_arxiv.sh` already shows the pattern: the TeX at the top level, `anc/` for code and data.
2. **The TeX source for this version is not in any repository.** arXiv wants source, and the PDF is the Editorial Manager copy with the journal manuscript number. Build from your local `.tex`.
3. **Typo on p. 12 (§3.6): "Appendix Appendix C".** This is a doubled `\ref` or `\autoref` label.
4. **Lemma labels in the code don't match the paper.** The code uses the numbering of the earlier essays:
   - `reproduce.py` names `A3_route_counts`, `A6_symmetry`, `A7_A8_tracker`. In the paper these are A4, A7, and A8/A9.
   - `surplus_lab.py` calls the averaging lemma "A4" and `extra_checks.py` calls it "Lemma 2". The paper calls it A5.

   A reviewer who runs the code will be confused. Relabel the keys and comments.

## B. Small factual corrections

5. **p. 13: "mean Surplus of 0, 1.00, 2.62, …".** The exact value is 2.61458, which rounds to **2.61**. Appendix C1 correctly gives 2.615. The same slip is in Essay 2, so fix it in both if you revise the Zenodo version.
6. **p. 38 (after Lemma A11): "simulation over 4×10⁵ steps agrees with the formula to within 0.2% for echoes of 0 to 95%."** The code does not support this.
   - It simulates echoes of 0, 50, 70 and 90% only. There is no 95% run.
   - The worst deviation is **0.37%**: 0.6157 against 0.6180 at 0% echo. At 90% the deviation is 0.25%.

   Say "within 0.4% for echoes of 0 to 90%", or add a 95% run and restate the figure.
7. **The README promise "stops with an error if an exact claim fails" is only partly true.**
   - `essay2/code/reproduce.py` writes the lemma checks as `True`/`False` into `results.json` and does not assert on them.
   - The equal-weight census in `surplus_lab.py` uses floats with a 1e-9 tolerance, so it is not done in "integer or fraction arithmetic".

   The results are right, because my exact recount agrees with them. Still, either add asserts and Fractions or soften the README wording.

## C. Substance a referee may press

8. **The 20%-against-61% contrast conflicts with your own §5.6.**
   - The abstract and §11.1 say the score "can move in the opposite direction from the behaviour it is taken to measure, rising by 20% while backward steps fall by 61%".
   - But §5.6 and Table 3 show that backward steps *per move* are flat (0.254 → 0.249), and that the 61% fall "came from the fall in work". Essay 2 says the same thing, more strongly ("came entirely").
   - So the behaviour, read as a rate, did not fall. The run got shorter.

   §12 labels the comparison as exploratory, but the abstract and §11.1 state it without that label. A stronger and cleaner case for "opposite direction" is the within-condition correlation in the textbook sorts: r(score, rises) runs from −0.40 to −0.92. My suggestion is to lead with that, and to describe the 20%/61% pair as falls in total counts caused by shorter runs.
9. **"The results first appeared in two essays deposited on Zenodo" (§1.4) is not quite accurate.** Several results here appear in neither essay:
   - the random-scheduler census (R2, including the 1/27 at n = 5);
   - the pair-chain half of R3;
   - Corollary 2 (Bradley–Terry);
   - Lemmas A10–A11 (drift and echo, and the 38%/8%/1% thresholds).

   They come from `extra/extra_checks.py`, which the archive README ties to a third piece, *Meeting at the Edges*, and that piece is not cited. Either say these results are new here, or cite the archive or the third piece.
10. **The paper's framing of novelty differs from Essay 2's.**
    - Essay 2's abstract says the joining "has not, as far as I can find, been shown before".
    - The paper is more careful: no mathematical novelty, the novelty is in the joining, and C1 is the only unsourced statement.

    The paper's version is the right one. Your memory note still asks you to consult a random-sorting-network specialist (the Dauvergne or Gorin–Rahman line of work) before calling C1 new. arXiv is a good place to invite that.

## D. Consistency with Essays 1 and 2 (Zenodo and Substack)

All the shared numbers agree with Essays 1 and 2:

- 0.393 → 0.391 and 0.387 → 0.465;
- 626 → 243;
- 2,466 → 975;
- 3,052,978 swaps;
- the 0.39 vs 0.24 discrepancy;
- three choosers on 2,490 moves (337/0.070, 628/0.378, 323/0.414);
- 92% → 25%;
- 292,864, 2,320, 5,117 and 577;
- 75/51/32/19% and 2,410 of 2,603;
- Table 3, row by row against Essay 2's table;
- the R4 coefficients of variation and shares.

Wording has changed in ways you've already decided on: "stuck/pushable" replaces "immovable/movable", and "Mole steps back at nearly the same rate" replaces "the same rate". The abstract still says "immovable cells" once. Make it "stuck cells" to match Table 1.

**AI disclosure.** Essay 1 says "Fable 5.2 and OpenAI's GPT 6.3 Astra". Essay 2 names Claude only. The paper names both models and says that Claude Fable 5.2 wrote the code. That is consistent, but the sentence "The author ran the sorting algorithms with both models" reads oddly. Perhaps: "Both models were used to run the sorting experiments, to process the records and to help compile and draft the text."

## E. Still open from your memory note (`CHECK_BEFORE_SUBMITTING.md`)

- **Ingold, *The Rise and Fall of Generation Now*:** sources give both 2023 and 2024. The paper says 2023.
- **N. Bateson, "Aphanipoiesis" (2022):** "the coalescing of unseen factors toward vitality" was taken from search summaries. The paper now uses it unquoted, but check it against the article.
- **Weil (2002, p. 145) and Winnicott (1971, p. 12):** check the page numbers against your copies.
- **Footnote 1 (Kerr; metameditations; craftlinks audit):** check that the URLs and dates are live before posting.
- **The Reynolds quotation ("To Generalize is to be an Idiot"):** Erdman has no full stop after "Idiot". It is fine as cited in the paper.

The other references I could check (about 60) carry correct journals, volumes, pages and DOIs as far as I know. I cannot confirm items dated after mid-2026, such as Banu arXiv:2612.11091, Rangel Teixeira 2026, Haverkamp et al. 2026, Pattison 2026 and Levin 2026a/b, so check those links yourself.

## F. arXiv practicalities

- Springer (*Philosophy & Technology*) allows posting a preprint of a manuscript under review. In the arXiv comments field you could write "Under review at Philosophy & Technology", and leave off the manuscript ID.
- Suggested categories: primary **cs.CY** or **physics.hist-ph** for the philosophy of science, with cross-lists to **cs.AI** and **math.CO**, because of the sorting-network conjecture.
- The 0.39 vs 0.24 gap with the published level is stated honestly and left open. That is good: keep it.

## How the code was run

All commands ran on a fresh copy in the scratchpad.

```
bash run_all.sh                    # essay1 hash matches 4b28311b…; extra checks ~5 s
python3 essay2/code/reproduce.py   # 1 min 41 s; results.json identical to the archived one
python3 -I exact_census.py 7       # my independent Fraction recount: Table 2 matches exactly
```

`essay2/code/reproduce.py` needs `matplotlib`. Your README says so, but Appendix C only says "the figures need matplotlib", although the script imports it unconditionally.
