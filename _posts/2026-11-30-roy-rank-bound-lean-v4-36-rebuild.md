---
title: "strong-six-exponentials-palomar becomes roy-rank-bound-lean, rebuilt on Mathlib v4.36"
date: 2026-11-30
tags: [lean4, math]
---

The Palomar extract that carried Roy's strong six exponentials theorem is now [roy-rank-bound-lean](https://github.com/carlok/roy-rank-bound-lean), renamed because the theorem the submission turns on is Roy's rank bound and the exponentials are corollaries of it. It was rebuilt on Lean and Mathlib v4.36.0 from the import closure of three theorems of [diaz-modulus-lean](https://github.com/carlok/diaz-modulus-lean) at `3fc8382`: 146 modules, 131 of them mirror modules and 15 from the library, 21,929 lines in the original, with the import paths rewritten under `RoyRankBound/Basic` and the namespaces `Diaz` and `Transcendence` renamed to `RoyRankBound` and `RoyRankBound.Transcendence` ([47278ce](https://github.com/carlok/roy-rank-bound-lean/commit/47278ce)).

Three statements are compared by the Comparator, as before: `roy_rank_bound_theorem` (Roy 1992, Corollary 1), `strong_six_exponentials_theorem` (Roy 1992, Corollary 2) and `five_exponentials_theorem` (Waldschmidt 1988, Corollary 2.2). Baker's theorem is inside the closure and deliberately not compared, since it is its own submission. The README and `formalization.yaml` now give why the results matter, the route and the related work with dates — Krisman's earlier strong six, Karatarakis's baker branch, the library's other records — and the layout, scripts and CI follow [baker-linear-forms-lean](https://github.com/carlok/baker-linear-forms-lean), so the five extracts share one shape.
