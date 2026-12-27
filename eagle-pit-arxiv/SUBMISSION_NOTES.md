# arXiv submission: *A Path No One Walks: Does the Eagle Know What Is in the Pit?*

21 December 2026. Everything here was built from the 47-page PDF (PHTE-D-26-02692), rebuilt as LaTeX, with the agreed edits applied.

## Files

| File | What it is |
|---|---|
| `arxiv_submission.tar.gz` | **Upload this.** It contains `main.tex`, `figs/` (Figs. 1–4 as PDF) and `anc/` (code and data). It compiles with pdflatex alone, with no BibTeX step. |
| `Sabine_2026_Does_the_Eagle_Know_arXiv.pdf` | The compiled paper, 39 pages. It is shorter than the 47-page original only because of tighter layout (25 mm margins, 11 pt type, floats placed by LaTeX). No text was removed. |
| `source/` | The same files unpacked, for editing. |

## Header (as you asked)

    Alexander Sabine   ORCID 0000-0001-8462-2656     (linked to orcid.org)
    alexander@activeinference.institute               (mailto link)
    21 December 2026

The affiliation line has been removed. The date is fixed with `\date`-style text, not `\today`, so it will not change when arXiv recompiles.

## How others format arXiv papers, and what this follows

- **Title block.** Most single-author arXiv preprints use title, then name, then contact (affiliation or email), sometimes with an ORCID link. Many leave out the date, because arXiv stamps v1/v2 dates itself. A fixed date like yours is fine and common for philosophy and position papers.
- **Metadata is separate from the PDF.** The arXiv form asks again for title, authors and abstract. Enter the author as `Alexander Sabine`. Do not paste an email into the author field.
- **Abstract.** The form allows at most 1,920 characters, plain text. The PDF keeps its full abstract; the form gets the shorter one below.
- **Source, not PDF.** arXiv prefers TeX source and compiles it itself (TeX Live 2025, pdflatex). This source uses only standard packages (lmodern, amsmath, graphicx, booktabs, caption, xurl, hyperref). It does not use `cleveref`, which is broken on TeX Live 2025, and it has no line numbers or referee mode.
- **Ancillary files.** `anc/` sits at the top of the tar and contains no `.tex` files. arXiv lists it on the abstract page as "Ancillary files".

## Form fields

- **Title:** A Path No One Walks: Does the Eagle Know What Is in the Pit?
  (The PDF also carries the subtitle "Rulers, averaged journeys and the view from nowhere in a self-sorting array". Leave it out of the form title; the form abstract carries the technical keywords.)
- **Authors:** Alexander Sabine
- **Abstract (1870 characters, ASCII; paste as is):**

> Zhang, Goldstein and Levin reported that self-sorting arrays show delayed gratification, in that they step away from the sorted state to gain later, and more so when frozen cells are added. I show that the backward steps exist on one ruler and not on another. On the global count of inversions every move goes forward; on the local count of descents, used for the published score, moves can go back. A pre-registered reproduction on the authors' code finds that the published rise with frozen cells does not reproduce as the code is published. In an exploratory comparison with stuck cells, the score rises by 20% while backward steps fall by 61%, almost entirely because the walks shorten; reordering the same moves changes the score sixfold. I argue that the reading lies in the choice of ruler. I then ask what happens when local journeys are pooled. A short lemma shows that averaging routes with a common start and end never gives more Surplus, the distance travelled beyond the direct line, than the routes have on average, and removes it exactly where routes disagree in sign. Exact counts up to eight elements show that the equal-weight average of every local journey from a reversed line never steps back. For seven elements, in 93% of starts where every route must step back, the average is smoother than any route that can be walked. The result depends on how routes are weighted. Under a random scheduler, the averaged journey for five elements steps back once. The averaged journey is both made and found, in Winnicott's sense, and an exact example of a Platonic-looking form produced downstream of histories. I draw consequences for emergence, preference aggregation in AI alignment, model collapse and education, state predictions that could fail, and grade every claim as proved, counted, sampled, exploratory or interpretive. Code and data are provided.

- **Comments:** `40 pages, 4 figures, 3 tables. Code and data in ancillary files.`
- **Category:** primary **cs.NE** (Neural and Evolutionary Computing), which is where Zhang et al. is filed. Cross-list to **cs.AI**, **cs.CY** and **math.CO**. Moderators can move a mainly philosophical paper to another category; the cs.CY cross-list makes that less likely to cause trouble.
- **Licence:** CC BY 4.0 matches `anc/LICENSE` (text and data CC BY 4.0, code MIT).

## Edits applied in the PDF (from arxiv_minimal_edits.md)

- **E0.** Header, in your new format.
- **E2.** "(Appendix Appendix C)" changed to "(Appendix C)".
- **E3.** Appendix C now matches `anc/` exactly.
- **E4.** "immovable cells" changed to "stuck cells" in the abstract, and once more on p. 9 for consistency with Table 1.
- **E5.** "the average stumbles less than any of them".
- **E6.** New sentence on the Zhang et al. Glossary and Fig. 7.
- **E7.** The "adding routes" sentence corrected.
- **E8.** The global ruler "misses no exchange … what it does not record is which pair was exchanged".
- **E9.** "the Surplus identity of the lemma does not apply".
- **E10.** "across the sampled orders, the Surplus typically lands".
- **E11.** The A5 note now says the inequality for travel needs no common endpoints, and the Surplus statement does.
- **E12.** 2.62 changed to 2.61.
- **E13.** "within 0.4% for echoes of 0 to 90%".
- **E14.** "Most of the results first appeared …; the random-scheduler census, the pair chain of Result R3, Corollary 2 and Lemmas A10–A11 are new here".
- **E15.** Corollary 1 wording on p. 25, about where the loss is largest.
- **E16.** "A DRAM chip".
- **E17.** The AI-use sentence.
- **Blake and Bateson additions (agreed 21 December).**
  - §10.2: the Printing house in Hell sentence (*Marriage of Heaven and Hell*, plate 15), plus a gloss on the six chambers and the Eagle.
  - §10.3: "teaching is translation running both ways", in the author's own voice and not attributed to Bateson.
  - Conclusion: now names Los's Halls.
  - Check the plate 15 wording and page (believed E40) against Erdman before submitting.
- **Style pass (21 December).**
  - Every colon in the prose is gone. Two stay because they belong to quoted text: "Ecclesiastes 12:6" and Blake's own colon in Thel's Motto.
  - No sentence now starts with "And" or "But".
  - A few connectives in the manner of Friston and Levin were used in places ("Put simply", "Crucially", "In other words", "In a similar vein", "namely").
  - §5.4 is retitled "The Eagle made by weighting, and random sorting networks".
- **Lane / Xavier pass (21 December).**
  - §3.3 adds "This is not a trivial point…".
  - §3.4 adds "The score rose, in other words, just as the backward steps it is supposed to measure fell away."
  - §10.2 adds "A tradition… is less a thing than a process…", citing Xavier et al. (2020). This is a new reference written from memory, so check the DOI.
  - No sentence now starts with "Because".
  - "Forcing starts" is replaced by "starts that force a step back".
  - The abstract's "it rises once" is clarified in both the PDF and the form abstract.
  - "toward" is changed to "towards".
- **O4.** The Table 3 column is now headed "r(score, rises per move)".
- **Two small timing and typo fixes.** Appendix C now says `checks_layers.py` takes "a few seconds" (it ran in 5 s, not about fifteen). "ex-ploratory", "maximumlikelihood" and "Harper- One" are fixed.

- **Wylie and the Waterboys (22 December).**
  - §1.1 has a new footnote after "back to the vales of Har.". It separates Wylie's "The Eagle and the Mole" (1921), an ethic of withdrawal, from Blake's pair, and draws on Winnicott (1958) on the capacity to be alone. The Wylie quotations were checked against the poem's text.
  - §6 has a new passage after "(Result R1).". It reads "The Whole of the Moon" (1985) through Haraway, Thel and priors and quotes two short lyric fragments.
  - Three new references: The Waterboys (1985), Winnicott (1958) and Wylie (1921). The paper is now 40 pages.

## Code checks (run from a fresh copy of the tarball)

- `code/reproduce.py` ran in 98 s. `results.json` is identical to the Zenodo archive apart from the renamed lemma keys (A3 changed to A4, and so on), which now follow the paper's numbering.
- `code/checks_layers.py` ran in 5 s. `results_layers.json` is identical to `extra_results.json`.
- `code/reproduce_essay1.py` ran in 22 s. Its SHA-256 is `4b28311b…064f5`, the published hash.
- `code/make_figs.py` is new and redraws Figs. 1–4 in the paper's style.
- Running the three scripts again inside the extracted tarball gave byte-identical results files.

## Still open (your call; not changed)

- **References not checked against sources.** The Ingold year, the Bateson phrase, the Weil and Winnicott page numbers, and the footnote-1 URLs.
- **New references (22 December).** Check that Ensign is the right label for *This is the sea* and that the 1921 edition is the one you want cited.
- **Snowden quotation.** Optional; not added.
- **n ≤ 9 extension (O3).** Verified, but not added to the text.
- **"Under review" companion manuscript (p. 4).** This is fine on arXiv. If the journal version appears, add its DOI in the arXiv "Journal-ref" field later.
- **Source rebuilt from the PDF.** The LaTeX was reconstructed from the PDF and checked against it word by word. Every remaining difference is one of the edits above, a figure label, or a float that moved. The appendix maths was retyped by hand. Please read the PDF once before you submit.
