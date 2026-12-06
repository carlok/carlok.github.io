---
title: "Baker's theorem merged into LeanPool, and note v2.2 cites part III (1967) for the constant term — after LeanPool's review said so"
date: 2026-12-05
tags: [lean4, math, contribution]
---

[Baker's theorem on linear forms in logarithms](https://github.com/carlok/baker-linear-forms-lean) is now part of LeanPool: [LeanPool/lean-pool#1185](https://github.com/LeanPool/lean-pool/pull/1185) merged `LeanPool/BakerLinearForms` with `baker_linear_forms_in_logarithms_theorem`, `baker_number_field_basis` (Waldschmidt 2000, Theorem 4.5) and `schneider_lang_cartesian` (Corollary 4.2 with d₀ ≤ 1), proved by the Bertrand–Masser route of Chapter 4 rather than by Baker's own argument.

LeanPool's review found a citation defect in the source note, and [note v2.2](https://github.com/carlok/diaz-modulus-lean/releases/tag/note-v2.2) fixes it: Baker is now cited as parts I and III of the series (*Mathematika* 13 (1966) 204–216 and 14 (1967) 220–228), where part I treats linear forms without a constant term and part III supplies the β₀ the note actually uses. No statement or proof changed — the correction is in the blueprint reference `Bak67`, `docs/classical-theorems.md`, the research notes `diaz-theorem-c.tex` and `diaz-roy-rank-three.tex`, the Prove2Me pages of the eight nodes that cite Baker ([9d88277](https://github.com/carlok/prove2me-logs/commit/9d88277)), and the Lean and extract repositories themselves ([e96ab62](https://github.com/carlok/baker-linear-forms-lean/commit/e96ab62), [0772b04](https://github.com/carlok/baker-linear-forms-palomar/commit/0772b04)).

The registry entry [recorded the day before](/blog/2026/12/04/baker-linear-forms-lean-palomar-registered/) pinned commit `ab0da60` and is untouched. The same README pass also gives Cauchy–Liouville and the Schwarz lemma their roles in §4.6 ([7094a1d](https://github.com/carlok/baker-linear-forms-lean/commit/7094a1d)).
