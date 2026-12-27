---
title: "etp-conjunctions: infinite models refute 3,201 open facts, and two collapses true in every finite magma fail in general"
date: 2026-12-26
tags: [math, research, lean4]
---

[etp-conjunctions](https://github.com/carlok/etp-conjunctions) now has infinite models for part of what the census left open ([f9477f5](https://github.com/carlok/etp-conjunctions/commit/f9477f5)). This answers part of the question left by the [finite-magma collapses](/blog/2026/12/16/etp-conjunctions-finite-magma-collapses/): 17 of those 53 pairs have an infinite model, 13 of them among the 49 that collapse in every finite magma, and for E73 ∧ E124 and its dual E206 ∧ E274 both halves are proved in Lean.

With a second pass of finite translation-invariant models, 3,201 of the 7,228 open facts are refuted and 4,027 stay open ([47367e1](https://github.com/carlok/etp-conjunctions/commit/47367e1)). A third pass is a simulation and counts as evidence only; no result table changes ([57a8ae6](https://github.com/carlok/etp-conjunctions/commit/57a8ae6)). Claude did the work unattended, and no human has reviewed it yet.
