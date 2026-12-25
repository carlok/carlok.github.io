---
title: "leaf-connectedness: the smallest 3-leaf-connected, not Hamilton-connected graph has at least 18 vertices"
date: 2026-12-24
tags: [math, research]
---

[leaf-connectedness](https://github.com/carlok/leaf-connectedness) is a new public repository asking how small a graph can be if it is 3-leaf-connected but not Hamilton-connected. De Azevedo, Colucci and Wakabayashi ([arXiv:2612.38278](https://arxiv.org/abs/2612.38278)) gave an example on 20 vertices; no smaller one was found, and orders up to 17 are now excluded by enumeration and a certified SAT search ([7332eaa](https://github.com/carlok/leaf-connectedness/commit/7332eaa)). Order 18 was searched too but its independent re-check is not finished, and 19 is open ([7ca6ac4](https://github.com/carlok/leaf-connectedness/commit/7ca6ac4)).

The bounds rest on a structure theorem proved without a computer and not yet peer reviewed. Code, proofs and documents were written with Claude under my direction.
