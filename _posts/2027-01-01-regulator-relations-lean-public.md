---
title: "regulator-relations-lean is public: a companion note on relations among regulators of number fields"
date: 2027-01-01
tags: [lean4, math]
---

[regulator-relations-lean](https://github.com/carlok/regulator-relations-lean) is a companion note to Iizuka and Konomi's [arXiv:2611.41051](https://arxiv.org/abs/2611.41051), with Lean 4 files and PARI/GP computations ([37b93ce](https://github.com/carlok/regulator-relations-lean/commit/37b93ce)). Assuming the weak Schanuel conjecture, it gives a criterion in zeta functions for when the regulators of finitely many number fields are algebraically dependent, and it also proves two theorems on regulator ratios with no conjecture.

The Lean files use only the standard axioms but do not cover everything: the factorisation of the regulator into Galois-module pieces enters as a hypothesis, and Artin L-functions and the unit and lattice part of one theorem are not formalised. The note and code were prepared with extensive use of Claude and checked by independent AI referee passes; the [README](https://github.com/carlok/regulator-relations-lean#readme) says which parts are classical.
