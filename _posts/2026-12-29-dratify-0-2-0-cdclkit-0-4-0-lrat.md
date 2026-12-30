---
title: "dratify 0.2.0 and cdclkit 0.4.0: LRAT certificates for a verified checker"
date: 2026-12-29
tags: [tool, research, lean4]
---

[dratify 0.2.0](https://github.com/carlok/dratify/releases/tag/v0.2.0) can write an LRAT certificate while it checks a proof, so that a checker which is itself verified can confirm an UNSAT answer without trusting the package ([#18](https://github.com/carlok/dratify/pull/18), [#19](https://github.com/carlok/dratify/pull/19)). Lean's checker accepted all 2,364 refutations in a campaign of 6,000 instances; cake_lpr has not been tried.

[cdclkit 0.4.0](https://github.com/carlok/cdclkit/releases/tag/v0.4.0) brings the same to the command line with `solve --lrat` and `check --lrat`, on both the Python and the Rust engine ([#21](https://github.com/carlok/cdclkit/pull/21)).
