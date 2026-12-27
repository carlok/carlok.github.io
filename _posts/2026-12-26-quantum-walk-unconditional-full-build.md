---
title: "quantum-walk-unconditional: built from source in full, with uniform mixing on cycles only for three and four vertices"
date: 2026-12-26
tags: [math, lean4]
---

[quantum-walk-unconditional](https://github.com/carlok/quantum-walk-unconditional), [published on 23 December](/blog/2026/12/23/quantum-walk-unconditional/) with its OpenAI part taken from compiled files, has now been built from source on a 256 GB machine, all 5,984 modules of the port included, with only the three standard axioms in every theorem checked ([3876eb9](https://github.com/carlok/quantum-walk-unconditional/commit/3876eb9)). The logs and the script are in the repository.

It also joins Zhaoting Ye's development, which turns the result into a characterization: for n ≥ 3, the cycle C_n has uniform mixing exactly when n is 3 or 4 ([1ea9347](https://github.com/carlok/quantum-walk-unconditional/commit/1ea9347)).
