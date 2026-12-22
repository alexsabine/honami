# Ancillary files: *Does the Eagle Know What Is in the Pit?*

Alexander Sabine, 21 December 2026. Code and data for every computed number and figure
in the paper (see its Appendix C). Lemma, result and table numbers below are the paper's.

## Layout

| Path | What it is |
|---|---|
| `code/surplus_lab.py` | The two rulers (inversions, descents), enumeration of routes, exact averaging over all routes by dynamic programming (Lemma A6), smallest and largest Surplus of a start, the random scheduler. |
| `code/reproduce.py` | Checks Lemmas A1–A9 (A8–A9 by simulation) and Conjecture C1 for n ≤ 8; recomputes Result R1 (Table 2), Result R4 and the October summaries (Table 3). Writes `results.json`. About two minutes. |
| `code/checks_layers.py` | Result R2 (random scheduler, every start of 4–7), Result R3 (spread of moments vs. routes vs. pair chain), Corollaries 1–2, Lemmas A10–A11. Writes `results_layers.json`. |
| `code/checks_seat.py` | Result R5 (no route walks its averaged journey wherever routes differ, every start of 3–7). Writes `results_seat.json`. |
| `code/reproduce_essay1.py` | The pipeline of Sabine (2026a): the three choosers and the "never worse" shares of Section 3.4. Writes `results_essay1.json`. |
| `code/make_figs.py` | Draws Figs. 1–4 into `figs/` from `surplus_lab.py` and `results.json` (needs matplotlib). |
| `data/raw_*.json` | Per-run records of the October 2026 study: 1,600 runs in four files (cell-view `cv` or textbook `cl` sort; pushable `movable` or stuck `immovable` frozen cells). |
| `october_study/` | The study's protocol (`PREREG.md`), runner, scorer, controls and two checks, as they stood when the protocol was fixed. The runner imports the original authors' code from a separate clone of https://github.com/Zhangtaining/cell_research at commit `1fd2bd5`, not redistributed here. |
| `results*.json`, `figs/` | The outputs, as produced by running the scripts from a fresh copy of this folder. |

## Reproduce

From this folder, with Python 3.10 or later:

    python3 code/reproduce.py
    python3 code/checks_layers.py
    python3 code/checks_seat.py
    python3 code/reproduce_essay1.py
    python3 code/make_figs.py

Only `make_figs.py` needs anything beyond the standard library (matplotlib). Every random
component uses a fixed seed. `reproduce_essay1.py` prints the SHA-256 of its output; it
should be `4b28311b9684ea540969e7701bd79f899a4bb34e7264b1fe646265bd522064f5`, the hash
published with Sabine (2026a).

## Provenance

The code was first published with two essays on Zenodo: Sabine (2026a),
doi:10.5281/zenodo.25388808, and Sabine (2026b), doi:10.5281/zenodo.25421250.
For this bundle the files were renamed, their paths moved to this layout, their lemma
labels renumbered to match the paper, and the figure code moved from `reproduce.py`
to `make_figs.py`. The computations are unchanged.

## Licence

Text, data and figures: CC BY 4.0. Code: MIT. See `LICENSE`.
