---
title: "duet: both theories left at level 8 have classical models, so the level is empty — and one law they share turned into a theorem about graphs"
date: 2026-12-13
tags: [math, research]
---

The [duet](https://github.com/carlok/duet) project closed in December with two theories still at level 8, `1d0a5211` and `71fd2cc6`, and the second look asked whether they share a signature that hints at something unknown. The question was pre-registered before the scan — S, W10 and W01, three laws of one operation read as "x∘y is the new state of y after it meets x" ([74863a3](https://github.com/carlok/duet/commit/74863a3)) — and the answer is no: each has a natural classical model the project had missed, and they are not alike ([265c817](https://github.com/carlok/duet/commit/265c817)). `1d0a5211` is nearest-point projection onto x + y ≥ 0, with x·y = max(x, −y) and x∘y = max(y, (y − x)/2), which holds in every abelian lattice-ordered group with halves; `71fd2cc6` is one region written twice, x·y = □◊x ∧ □◊y and x∘y = ◊(x·y), as a regular open set and as a regular closed one, in interior algebras ([notes/settle.md](https://github.com/carlok/duet/blob/main/notes/settle.md)).

Level 8 is therefore 0: the last two theories are fragments of named classes, ledger rows 25 and 26 ([9b7c8ff](https://github.com/carlok/duet/commit/9b7c8ff)). The one law in common is S, `(x∘y)∘(y∘x) = y∘x` — one meeting settles a pair — which holds in some orientation in 113 of the 3,401 structured theories (3.3%) and in 9 of the 78 theories that reached level 7, and S with W10 and W01 together turn out to be exactly "one sweep of pairwise updates settles every finite graph": brute force over all 16 groupoids on two elements gives 5 that satisfy the three laws, and all of them settle each graph tried, and over all 19,683 on three elements, 229.

That leaves the question the equivalence opens rather than closes: does the variety of groupoids satisfying S, W10 and W01 have a name? The funnel, the ledger, the families and the paper are unchanged by this post-close pass.
