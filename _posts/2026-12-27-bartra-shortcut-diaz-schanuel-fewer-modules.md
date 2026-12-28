---
title: "Diaz's conjecture from 800 modules instead of 4,806, by Oscar Bartra's shortcut"
date: 2026-12-27
tags: [lean4, math]
---

[Oscar Bartra](https://github.com/obartra) saw that one import serving a short step pulled about 4,000 unneeded modules into the four exponentials route. With [his shortcut](https://gist.github.com/obartra/a2bdf4de217270dd7434cbbea6e8fea7), Diaz's modulus conjecture needs 800 of OpenAI's modules rather than 4,806, and a direct proof needs 798 ([68ad327](https://github.com/carlok/openai-math-v436-four-exp/commit/68ad327), [diaz-modulus-lean docs](https://github.com/carlok/diaz-modulus-lean/commit/aa04c95)).

The same idea takes Schanuel from 5,984 modules to 2,077, with the largest file down from 167 GB to 11.2 GB in the port's record ([99d5a45](https://github.com/carlok/openai-math-v436-four-exp/commit/99d5a45)). Bartra's own better split, 1,710 modules on this port, compiled from source in an 8 GiB container ([a51c8b0](https://github.com/carlok/openai-math-v436-four-exp/commit/a51c8b0)). [lab-output-engineering](https://github.com/carlok/lab-output-engineering/commit/e297499) now says to measure what a theorem really uses first, and has a tool for it.
