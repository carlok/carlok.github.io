---
title: "duet: the pre-registered Deep run decides 75 of the 152 open items, one short of D1, and FIN axioms put 36 more out of finite reach"
date: 2026-12-15
tags: [math, research]
---

The overnight Deep run [preregistered the day before](/blog/2026/12/15/duet-census-in-the-paper-and-deep-preregistration/) finished all six stages in 7.2 hours ([4320d1c](https://github.com/carlok/duet/commit/4320d1c)): 70 of the census's 152 undecided items were refuted — 42 by linear models, 25 by certified E saturations and 3 by Vampire's finite-model builder — 5 were proved (Twee 4, E 1) and 77 stayed open. D1, which predicted at least 76 decided, fails by one item; D2 holds. `REPORT.md`, `docs/open-problems.md`, the README and `CLAUDE.md` carry the result; the paper is unchanged.

The run's second half made the 6 December finiteness test mechanical. `notes/deep_fin.py` lets E prove 36 of the 77 open items from the pair plus FIN axioms, with soundness 35 of 35 on the run's own finite models, and 8 of those 36 also have an uncertified E saturation — so they probably hold in every finite model and fail in an infinite one. The script and its output sit beside the census scripts in [`notes/`](https://github.com/carlok/duet/tree/main/notes).
