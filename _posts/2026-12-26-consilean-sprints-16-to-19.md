---
title: "consilean Sprints 16 to 19: a score finds later Mathlib theorems better than chance, but a dull rule does better"
date: 2026-12-26
tags: [lean4, research]
---

[consilean](https://github.com/carlok/consilean) asked whether a score can pick out, among generated seeds, the theorems Mathlib later added. Sprint 16 rebuilt too few planted theorems to pass its gate and Sprint 17 too few of the old hidden ones ([415559f](https://github.com/carlok/consilean/commit/415559f), [3ad227c](https://github.com/carlok/consilean/commit/3ad227c)); Sprint 18 had enough hits but stopped because the kernel refused 2 of 6,091 seeds ([614700e](https://github.com/carlok/consilean/commit/614700e)).

[Sprint 19](https://github.com/carlok/consilean/blob/main/docs/sprint-19.md) is the first of these to reach its test, and the pre-registered hypothesis H20 does not hold: the score puts 0.51 of the hits above nine tenths of the random seeds, where chance gives 0.10, but just counting how many proofs already use the parents puts 0.66 there ([bf8a6c5](https://github.com/carlok/consilean/commit/bf8a6c5)). The score is dropped. The write-up warns that this rule may partly reflect how the hits were found.
