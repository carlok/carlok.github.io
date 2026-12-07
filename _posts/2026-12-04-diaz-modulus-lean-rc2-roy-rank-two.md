---
title: "diaz-modulus-lean: an RC2 report on Roy's Corollary 1 at rank two, a paper result and deliberately not a formalisation"
date: 2026-12-04
tags: [math, research]
---

[diaz-modulus-lean](https://github.com/carlok/diaz-modulus-lean) gained a report rather than a theorem on 4 December: [`reports/rc2-rank-two-collapse-2026-12/`](https://github.com/carlok/diaz-modulus-lean/tree/main/reports/rc2-rank-two-collapse-2026-12) works the rank-two case of the project's own subject and concludes that no matrix of rank ≤ 2 over a configuration-free five-dimensional `W` in Q̄(T) fails Roy's Corollary 1, for every field K over Q̄ in the sense of Stacks 0G4F ([e624124](https://github.com/carlok/diaz-modulus-lean/commit/e624124)).

It is filed as a paper result and not as formalised work: the directory holds the README with the statement, outline and status, the integrator's memo, the base reductions, both blind referee reports verbatim and every exact check with its output, and `docs/companion-note.md` points to it as the rank-two counterpart of `diaz-roy-rank-three.tex`. Claude agents wrote it, 32 of them in about an hour, and the two referees — independent agents, not shown each other — called it correct and routine and neither found it in the sources read. It was not added to chapter 14, which lists formalised results only, so the count of 739 results is untouched by it.
