---
title: "curve-symmetry-lean moves to Lean and Mathlib v4.36.0, and its first CI run on v4.36 arrives with lean-proof-guard 0.2.2"
date: 2026-12-17
tags: [lean4, math]
---

[curve-symmetry-lean](https://github.com/carlok/curve-symmetry-lean) is on Lean and Mathlib v4.36.0 now, the commit that [moebius-symmetry-curves-lean and its Palomar entry](/blog/2026/12/16/moebius-symmetry-palomar-registered/) already depended on, and its two guard workflows move to lean-proof-guard 0.2.2 ([dcc0b75](https://github.com/carlok/curve-symmetry-lean/commit/dcc0b75), [2544eb0](https://github.com/carlok/curve-symmetry-lean/commit/2544eb0), [#4](https://github.com/carlok/curve-symmetry-lean/pull/4)).

The library has no inductive type with several constructors, so the guard bump is for consistency with the downstream repository, the pull request says. The v4.36 commit had not been through this repository's CI before the merge, because the workflows run only on `main` commits; the 0.2.2 pin and the v4.36 bump are the two commits that were waiting.
