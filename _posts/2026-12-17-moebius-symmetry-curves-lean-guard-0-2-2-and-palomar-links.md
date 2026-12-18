---
title: "moebius-symmetry-curves-lean pins lean-proof-guard 0.2.2 — its PolyType enumeration was what the audit reported — and puts the Palomar entry in the README"
date: 2026-12-17
tags: [lean4, math]
---

[moebius-symmetry-curves-lean](https://github.com/carlok/moebius-symmetry-curves-lean) was the project that tripped the audit: Lean v4.36 compiles its `PolyType` enumeration with a `PolyType.ctorIdx` helper, and the environment audit of guard `af38394` reported both declarations, so the workflow now pins [lean-proof-guard 0.2.2](https://github.com/carlok/lean-proof-guard/releases/tag/v0.2.2) in the workflow ref and in `lean-proof-guard.toml` ([bbb1928](https://github.com/carlok/moebius-symmetry-curves-lean/commit/bbb1928), [b33f4cb](https://github.com/carlok/moebius-symmetry-curves-lean/commit/b33f4cb)).

The README now links the [Palomar registration reported on 16 December](/blog/2026/12/16/moebius-symmetry-palomar-registered/): the badge under the title, a paragraph in "Formalized in Lean" citing version 1 at commit `91ebdf5` on Lean and Mathlib v4.36.0 — Comparator checked `lean/Solution.lean` proves `lean/Challenge.lean` with Lean's kernel and con-ron and nanoda, and the automated review is not human peer review — and a Status line that reads "Lean 4: done" beside the LeanPool merge ([d5d0eb3](https://github.com/carlok/moebius-symmetry-curves-lean/commit/d5d0eb3), [b33f4cb](https://github.com/carlok/moebius-symmetry-curves-lean/commit/b33f4cb)).
