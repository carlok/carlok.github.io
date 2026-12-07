---
title: "duet, after the close: S11 holds in every finite model too, and the conjecture narrows to finite countermodels"
date: 2026-12-06
tags: [math, research]
---

[duet](https://github.com/carlok/duet) closed on 1 December, but the survivors file kept its open claims, and a post-close pass ([af40da8](https://github.com/carlok/duet/commit/af40da8)) settled the largest of them without a countermodel search: S11's three claims — `x·x = x`, `x∘x = x`, `x·x = x∘x` — hold in *every* finite model. The argument is a permutation one: `x ↦ x·x` is a permutation `p`, the laws give `z·p^k(z) = p^k(z)` for every `k` by induction, and a permutation of a finite set has finite order, so the identification `x·x = x` follows ([`notes/survivors_s11.py`](https://github.com/carlok/duet/blob/main/notes/survivors_s11.py), 9 of 10 goals closed).

That left the conjecture the project had actually been testing, and it now reads: every claim duet refuted only by an infinite model holds in every finite model — seven cases of seven so far, with S1 and S9 still to state and then S7. S12's last claim was demoted from conjecture to question, because 16 of the 32 survivor claims fell to models of 5 to 13 elements and its sibling claim fell to a 10-element one ([6356538](https://github.com/carlok/duet/commit/6356538), which also identified 71fd2cc6, 48c8f156 and 6c18738a as, without twins, a semilattice, a Steiner loop and a 2-semilattice with the two operations equal, and showed `1d0a5211` holds in every finite model by pigeonhole while failing over the rationals).

Both commits are post hoc and the second is not preregistered, which the log says in its own first line rather than in a footnote. The funnel, the ledger, the families and the seven-page paper are unchanged.
