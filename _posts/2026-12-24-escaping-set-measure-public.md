---
title: "escaping-set-measure: the escaping set of a Zorich map has measure zero"
date: 2026-12-24
tags: [math, lean4, research]
---

[escaping-set-measure](https://github.com/carlok/escaping-set-measure) is a new public repository on how large the set of points escaping to infinity is. Its main theorem answers Question 10.4 of the Bergweiler–Rempe survey ([arXiv:2507.11370](https://arxiv.org/abs/2507.11370)): the escaping set of a Zorich map has measure zero. For sums of exponentials it shows the same for the fast escaping set, part of Question 9.17, and for the whole escaping set under extra conditions on the critical values ([a9f9b64](https://github.com/carlok/escaping-set-measure/commit/a9f9b64), [f4242a8](https://github.com/carlok/escaping-set-measure/commit/f4242a8)).

A second note goes the other way: a slowly growing entire function has an escaping set of positive area, proved in Lean also for the fast escaping set ([ba2dd6d](https://github.com/carlok/escaping-set-measure/commit/ba2dd6d), [e1c1022](https://github.com/carlok/escaping-set-measure/commit/e1c1022)). Claude produced the mathematics, text and Lean files in a session I directed; no human expert has checked the paper.
