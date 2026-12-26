---
title: "autoImplicit turned off in eleven Lean repositories"
date: 2026-12-25
tags: [lean4, math]
---

By default Lean turns an undefined name in a statement into a new variable: without `open Real`, `theorem t : Real.sin π = 0` compiles and says that the sine of every number is 0. With `autoImplicit = false` it is an error, and that is now set in [baker-linear-forms-lean](https://github.com/carlok/baker-linear-forms-lean/pull/4), [curve-symmetry-lean](https://github.com/carlok/curve-symmetry-lean/pull/7), [diaz-modulus-lean](https://github.com/carlok/diaz-modulus-lean/pull/12), [exp-dust](https://github.com/carlok/exp-dust/pull/1), [four-exponentials-trdeg-one-lean](https://github.com/carlok/four-exponentials-trdeg-one-lean/pull/4), [magma-1518-obstruction-lean](https://github.com/carlok/magma-1518-obstruction-lean/pull/5), [moebius-symmetry-curves-lean](https://github.com/carlok/moebius-symmetry-curves-lean/pull/1), [roy-rank-bound-lean](https://github.com/carlok/roy-rank-bound-lean/pull/5), [sharp-symmetry-bounds-lean](https://github.com/carlok/sharp-symmetry-bounds-lean/pull/1), [six-exponentials-lean](https://github.com/carlok/six-exponentials-lean/pull/4) and [small-square-configurations-palomar](https://github.com/carlok/small-square-configurations-palomar/pull/5).

This is prevention: the change is to the build configuration, not to any Lean file, and a check of the pinned statement files on 25 December found no such name.
