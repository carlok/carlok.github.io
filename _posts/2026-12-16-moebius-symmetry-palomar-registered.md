---
title: "The sharp 4n bound registered with Palomar: PALOMAR-2026-12-16-000041"
date: 2026-12-16
tags: [math, lean4]
---

[moebius-symmetry-curves-lean](https://github.com/carlok/moebius-symmetry-curves-lean) was accepted into the Palomar registry on 16 December as [PALOMAR-2026-12-16-000041](https://palomar-registry.org/entry?id=PALOMAR-2026-12-16-000041&version=1), version 1 at commit `91ebdf5`, theorem `MoebiusSymmetry.Main.sharp_four_n_bound`, Mathlib only and trust level high. The statement: for an irreducible curve of bidegree (n, n), n ≥ 2, in P¹ × P¹ over the complex numbers whose real points lie on a sphere, a finite group of Möbius and anti-Möbius maps preserving it with cyclic or dihedral holomorphic part has order at most 4n, and if N is the largest order of a holomorphic element then \|F\| ≤ 4N when N ≤ n, while for N > n the order N is even, N ≤ 2n − 2 and \|F\| ≤ 2N; the bound is sharp in every degree, asserted as existence only, so that the explicit family XⁿYⁿ − 2(Xⁿ + Yⁿ) + 1 stays a separate result of the library, in which parts of the note's later theorems are proved with cited facts as explicit hypotheses and none of those is part of the compared statement.

The [package described on 13 December](/blog/2026/12/13/moebius-symmetry-curves-palomar-package/) had been waiting for the go-ahead, and the registry now keeps its copy at `PalomarArchive/carlok--moebius-symmetry-curves-lean--ce94adcf1cd0`. The MIT licence covers the Lean formalization and everything outside `paper/`, the draft note in `paper/` is under CC BY 4.0, and the dependency [curve-symmetry-lean](https://github.com/carlok/curve-symmetry-lean) is Apache-2.0.
