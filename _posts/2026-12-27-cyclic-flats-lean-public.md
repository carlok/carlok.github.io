---
title: "cyclic-flats-lean: the interval [0,1] is a lattice of cyclic flats"
date: 2026-12-27
tags: [lean4, math, project]
---

[cyclic-flats-lean](https://github.com/carlok/cyclic-flats-lean) is a new public repository with a Lean 4 proof that there is a matroid on a countable set whose lattice of cyclic flats is the real interval [0,1] ([8d93393](https://github.com/carlok/cyclic-flats-lean/commit/8d93393)). This is one case of Question 16 in [E-JC 33(2) #P2.16](https://doi.org/10.37236/14517) and shows false a conjecture of Nathan Bowler reported there; the question for all complete lattices stays open.

Claude wrote the proof, the text and the Lean under my direction, using ideas from OpenAI's proof on self-dual uniform matroids, and no mathematician has reviewed it yet. There is an 11-page [paper proof](https://github.com/carlok/cyclic-flats-lean/blob/main/paper/cyclic-flats.pdf), a [Prove2Me entry](https://prove2.me/theorems/5ebaa442-d07c-54ff-a917-f74a28797a54), and a note in [prove2me-logs](https://github.com/carlok/prove2me-logs/commit/8d259d7).
