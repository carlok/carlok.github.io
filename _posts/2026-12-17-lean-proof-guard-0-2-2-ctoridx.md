---
title: "lean-proof-guard 0.2.2 accepts the constructor-index helpers Lean v4.36 generates, so enumerations stop failing the audit"
date: 2026-12-17
tags: [lean4, tool]
---

[lean-proof-guard](https://github.com/carlok/lean-proof-guard) 0.2.2 stops the environment audit reporting `I.ctorIdx` and its `@[implemented_by I.ctorIdx._impl]` helper, which Lean v4.36 generates for every inductive type with several constructors and which made any project with an enumeration fail the audit ([6e391d7](https://github.com/carlok/lean-proof-guard/commit/6e391d7), [#4](https://github.com/carlok/lean-proof-guard/pull/4), [v0.2.2](https://github.com/carlok/lean-proof-guard/releases/tag/v0.2.2)). The pair is accepted only in the shape Lean writes — `I` an inductive type of the same module, `_impl` exactly `getObjTagNat x` — and is listed under `compiler_ctor_idx_auxiliaries` in the JSON report, while a forged pair with the same names is still reported and the self-test plants one on a `Prop` inductive; the fixture library gains a real enumeration to match.

The release notes record that the test projects on Lean v4.37.0 need no code change, and that Lake 4.37's `--json` flag for `lake check` and `lake comparator` is not read yet — the guard still parses their text output ([62b5363](https://github.com/carlok/lean-proof-guard/commit/62b5363)). 0.2.2 is the release that [moebius-symmetry-curves-lean](/blog/2026/12/17/moebius-symmetry-curves-lean-guard-0-2-2-and-palomar-links/) was waiting for, and [curve-symmetry-lean](/blog/2026/12/17/curve-symmetry-lean-v4-36-and-guard-0-2-2/) picked up the same day.
