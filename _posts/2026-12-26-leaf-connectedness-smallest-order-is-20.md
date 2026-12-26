---
title: "leaf-connectedness: the smallest order is 20"
date: 2026-12-26
tags: [math, research]
---

The question in [leaf-connectedness](https://github.com/carlok/leaf-connectedness) is answered: the smallest graph that is 3-leaf-connected but not Hamilton-connected has 20 vertices, so the example of De Azevedo, Colucci and Wakabayashi ([arXiv:2612.38278](https://arxiv.org/abs/2612.38278)) is the smallest possible. The independent re-checks finished for order 18 and then for order 19, the latter covering about 41.8 million clauses and 765 million lemmas ([139b633](https://github.com/carlok/leaf-connectedness/commit/139b633), [2df689e](https://github.com/carlok/leaf-connectedness/commit/2df689e)).

The lower bound depends on a structure theorem proved by hand that has not been peer reviewed. It completes the [24 December post](/blog/2026/12/24/leaf-connectedness-public/), where orders 18 and 19 were still open.
