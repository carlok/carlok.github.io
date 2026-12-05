---
title: "Baker's theorem is registered with Palomar: PALOMAR-2026-12-04-000041"
date: 2026-12-04
tags: [lean4, math]
---

The README of [diaz-modulus-lean](https://github.com/carlok/diaz-modulus-lean) now records a third registry entry: [baker-linear-forms-lean](https://github.com/carlok/baker-linear-forms-lean) was accepted on 4 December as [PALOMAR-2026-12-04-000041](https://palomar-registry.org/entry?id=PALOMAR-2026-12-04-000041&version=1), version 1, at commit `8b89043` ([98df502](https://github.com/carlok/diaz-modulus-lean/commit/98df502)). The entry pins the thirty-five-module import closure of `Transcendence.baker_linear_forms_in_logarithms` at `ab0da60` — the extract [described when it went public](/blog/2026/11/29/baker-linear-forms-lean-public/) — with no proof changes.

It joins the six exponentials (PALOMAR-2026-11-22-000020) and the transcendence-degree-one four exponentials (PALOMAR-2026-11-28-000054) as the three entries living in their own extract repositories, since each carries its own `Challenge.lean`, `Solution.lean`, `comparator.json` and `formalization.yaml` rather than borrowing the library's. The same commit dropped the running count from the README and from the CI comment, which had said "two entries" and would have gone stale at the fourth.
