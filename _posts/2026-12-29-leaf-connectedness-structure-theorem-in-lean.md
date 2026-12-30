---
title: "leaf-connectedness: the structure theorem is proved in Lean, with every extremal graph of order 20"
date: 2026-12-29
tags: [math, lean4, research]
---

The hand-proved theorem behind [smallest order 20](/blog/2026/12/26/leaf-connectedness-smallest-order-is-20/) is now proved in Lean in [leaf-connectedness](https://github.com/carlok/leaf-connectedness), for every k of at least 3 ([#1](https://github.com/carlok/leaf-connectedness/pull/1)). Lean also checks orders up to 12 and lists the graphs on 20 vertices in which some pair lacks the required path and cycles: up to isomorphism there are 64,756, a count made outside Lean, so the paper's graph is not the only one ([48966a6](https://github.com/carlok/leaf-connectedness/commit/48966a6), [255f29d](https://github.com/carlok/leaf-connectedness/commit/255f29d), [f474c58](https://github.com/carlok/leaf-connectedness/commit/f474c58)).

The SAT outcome for orders 13 to 19 is still outside Lean, as is one direction of the description for k of 4 or more. The sharpness construction for general k comes from the paper, [arXiv:2612.38278](https://arxiv.org/abs/2612.38278), now credited ([70297b4](https://github.com/carlok/leaf-connectedness/commit/70297b4)).
