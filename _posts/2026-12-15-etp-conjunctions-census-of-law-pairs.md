---
title: "etp-conjunctions is public: what every pair of ETP laws implies together, on magmas of order at most 4"
date: 2026-12-15
tags: [math, research]
---

[etp-conjunctions](https://github.com/carlok/etp-conjunctions) is public, Apache-2.0: a brute-force census of what pairs of laws from the Equational Theories Project imply together, with prover results for parts of it ([afd5c6a](https://github.com/carlok/etp-conjunctions/commit/afd5c6a)). The 4,694 ETP laws were evaluated on every magma of order 2, 3 and 4 — 4,294,967,296 tables at order 4, in a 98 s kernel on one RTX 4090 — and a CPU sweep over the isomorphism classes gives byte-identical law vectors. For each of the 971,963 incomparable pairs of law classes the census takes the laws that hold on every magma satisfying both, giving 4,407,711 strongest guesses `A ∧ B ⊨ C`, of which 325,082 are collapses (`A ∧ B ⊨ x = y`).

E, Vampire, Mace4 and affine countermodel families settle most of the collapses — 286,452 proved, 5,290 refuted — and every guess between laws of order at most 2. Two collapse guesses with both laws of order 3 are still open, `E73 ∧ E124` and `E206 ∧ E274`: Mace4 finds no nontrivial model up to size 16 and E and Vampire find no proof in 60 s. A later commit adds the two-axiom theories of arXiv:2612.19017 to the census, the 37 of A.7 (561 guesses, 472 proved, 89 refuted) and all 373 selected ([4afa34a](https://github.com/carlok/etp-conjunctions/commit/4afa34a), [afb4182](https://github.com/carlok/etp-conjunctions/commit/afb4182)). The repository holds the write-up, every command with its output and timing, the data release with `SHA256SUMS`, the CUDA and CPU sources, the Runpod scripts (the API key read from `RUNPOD_API_KEY`, never stored) and the tests.
