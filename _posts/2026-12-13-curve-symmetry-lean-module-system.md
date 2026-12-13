---
title: "curve-symmetry-lean: all 109 library files are Lean modules now, so a submission's module code can import them"
date: 2026-12-13
tags: [lean4, math]
---

[curve-symmetry-lean](https://github.com/carlok/curve-symmetry-lean) converted its whole `lean/` directory to Lean's module system: every one of the 109 files now starts with `module`, imports with `public import` and wraps its contents in `@[expose] public section`, so a `module` file in another project — a Palomar submission, for instance — can import the library at all ([ad8d394](https://github.com/carlok/curve-symmetry-lean/commit/ad8d394), merged as [#3](https://github.com/carlok/curve-symmetry-lean/pull/3)).

Nothing else moved: the toolchain stays at v4.35.0 and Mathlib at `56a0058`, and no statement, definition body or proof changed. Four helpers lost their `private` — `homogeneousSwap` and `homogeneousSwap_injective`, `dilationMatrix` and `inversionMatrix` — because a module may not reference a private declaration in an exposed body, and `scripts/check_sources.py` now accepts `public import` and requires each library file to be a module. The Podman check rebuilt from a clean `.lake/build`: `lake build` passed 3,825 jobs with no warnings under `warningAsError`, and all 332 `#print axioms` gave the three standard axioms ([0c83604](https://github.com/carlok/curve-symmetry-lean/commit/0c83604)).
