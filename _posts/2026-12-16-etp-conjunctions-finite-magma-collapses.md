---
title: "etp-conjunctions: 49 of 53 open collapses hold for all finite magmas — the infinite case stays open"
date: 2026-12-16
tags: [math, research]
---

The 53 open collapses that Mace4 had exhausted at sizes 9 to 16 in the [etp-conjunctions census](/blog/2026/12/15/etp-conjunctions-census-of-law-pairs/) were given to the provers again, this time with axioms that hold in every finite magma: a map from a finite set to itself is injective if and only if surjective, for the two translations and the squaring map, and in the full set also for x ↦ x◇(x◇x) and x ↦ (x◇x)◇x ([`src/finite_probe.py`](https://github.com/carlok/etp-conjunctions/blob/main/src/finite_probe.py), [e618b29](https://github.com/carlok/etp-conjunctions/commit/e618b29)).

49 of the 53 are then proved for all finite magmas — Vampire with the first set, Vampire with the full set and E with the first set each return the same 49 at 300 s, including `E73 ∧ E124` and `E206 ∧ E274`, the two that had resisted both provers at 60 s and Mace4 up to size 16. The controls behave: with the finite axioms 38 of 40 Austin-type implications that ETP lists as finite-only are proved and none without them, and none of 40 collapses with a known finite countermodel is proved. Without the finiteness axioms Vampire proves none of the 53 in 1,800 s and its satisfiability schedule finds no model, so whether the 49 also collapse in infinite magmas is still open, and four pairs — (1486, 3549), (1519, 3918), (2126, 3917) and (2128, 3512) — have no result of either kind.
