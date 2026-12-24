---
title: "exponential-escape-speed: how fast 0 must escape for λe^z to be ergodic"
date: 2026-12-23
tags: [math, lean4, research]
---

[exponential-escape-speed](https://github.com/carlok/exponential-escape-speed) is a new public repository about f(z) = λeᶻ when the singular value 0 escapes to infinity: the paper ([hexagon:2612.06509](https://hexagonmath.org/2612.06509v1)) places the critical speed slightly above log n, shows that fast regular escape gives non-ergodic maps, and gets an ergodic, non-recurrent map, which answers Question 2 of Cui, Huang and Wang ([arXiv:2609.03610](https://arxiv.org/abs/2609.03610)). The mathematics, the text and the Lean files were produced by Claude in sessions I directed; no human expert has checked the paper.

Theorems A to D and Corollaries 1.1 and 1.2 were proved in Lean after the paper came out, partly by different arguments, on the standard axioms ([19acafd](https://github.com/carlok/exponential-escape-speed/commit/19acafd), [a9d5950](https://github.com/carlok/exponential-escape-speed/commit/a9d5950), [db54ec5](https://github.com/carlok/exponential-escape-speed/commit/db54ec5)); only Theorem A is proved for heights other than the iterated logarithm. The statements, except that extension, are accepted in a [Prove2Me mission](https://prove2.me/missions/Escape_speed_and_ergodicity_of_the_exponential_family), with one journal entry each in [prove2me-logs](https://github.com/carlok/prove2me-logs).
