---
title: "Months on Diaz's conjecture, and then OpenAI published Schanuel's"
date: 2026-12-13
tags: [human, lean4, math]
---

I spent months of free time on Diaz's conjecture, a question from 2004 about logarithms of algebraic numbers: if u ≠ 0 has algebraic modulus, is e^u always transcendental? Working with Claude agents, I formalized almost 800 results around it in Lean, in [diaz-modulus-lean](https://github.com/carlok/diaz-modulus-lean). Many of them prove that some method could not work.

On 12 December OpenAI published another avalanche of theorems in [openai/math](https://github.com/openai/math/). One of them is [Schanuel's conjecture](https://github.com/openai/math/tree/main/preprints/Schanuels-conjecture-December-11-2026), open since the 1960s, with a [Lean statement](https://github.com/openai/math/blob/main/lean/ComparatorChallenges/Schanuel.lean) and 1.4 million lines of proof behind it. If it holds, Diaz's conjecture falls out of it in about a page: that page is [`diaz_of_schanuel`](https://github.com/carlok/diaz-modulus-lean/blob/master/Diaz/Mirror/diaz_of_schanuel.lean), and it was already in a drawer.

So that's that.

In fairness to me, they forgot to mention a few immediate consequences. I looked for them in the twelve papers of that day and in the list of Lean statements, and couldn't find them. Here they are, in [a few hundred lines](https://github.com/carlok/diaz-modulus-lean/blob/master/Diaz/SchanuelConsequences.lean), each with Schanuel's conjecture as an explicit hypothesis:

- Diaz's conjecture.
- Gel'fond's conjecture on powers: log α, α^β, α^(β²), … are algebraically independent.
- π and e^(π²) are algebraically independent.

None of this is deep once Schanuel is granted, and specialists have known for decades that the conjecture has consequences like these. What is mine is the luck, and a margin of minutes.

**Update, 13 December, afternoon: it compiles.** The laptop built 5,922 of the files, in a container without network, with no errors and no `sorry`. The last 62 went to a rented server with 256 GB of memory, because one 105-line file needed 177 GB on its own. All of them build, from the same commit and the same Mathlib as OpenAI's. Then a short file imports their theorem and my `diaz_of_schanuel`, and states Diaz's conjecture with nothing assumed. Lean accepts it, and it depends only on the three standard axioms. So in Lean, Diaz's conjecture is now a theorem. What we checked, and how, is on [After Schanuel](https://github.com/carlok/diaz-modulus-lean/blob/master/docs/after-schanuel.md), and the scripts and full logs are in [openai-schanuel-build-check](https://github.com/carlok/openai-schanuel-build-check).

A Lean check is still not a review, and mathematicians still have to read the paper.

While the build ran, the agents and I looked at what Schanuel says about iterating the exponential. [This page](https://github.com/carlok/diaz-modulus-lean/blob/master/docs/schanuel-consequences.md) has the list, again in Lean and again with the conjecture as a hypothesis:

- e, e^e, e^(e^e), … are algebraically independent, and so is the tower above any algebraic x ≠ 0. This one is known: it is Corollary 4 of [arXiv:0804.3550](https://arxiv.org/abs/0804.3550).
- For any complex x whose orbit under exp has no linear relation over ℚ, the orbit has infinite transcendence degree.
- Let the tree fork: give each node v the two children e^v and e^(iv). All the nodes above an algebraic root are algebraically independent.
- The points of any finite union of cycles of exp are algebraically independent. For fixed points this is a remark of Pellarin ([arXiv:1610.04048](https://arxiv.org/abs/1610.04048)), from Marker's 2006 theorem; "closed under exp" would not be enough.

These are routine once Schanuel is granted, and I didn't find the general forms in the 25 papers and notes we read, which is not the same as nobody having written them down.

The other results are still true. The classical theorems keep their own proofs, and three of them are in the Palomar registry: [six exponentials](https://palomar-registry.org/entry?id=PALOMAR-2026-11-22-000020&version=1), [four exponentials in transcendence degree one](https://palomar-registry.org/entry?id=PALOMAR-2026-11-28-000054&version=1) and [Baker's theorem](https://palomar-registry.org/entry?id=PALOMAR-2026-12-04-000041&version=1). Some of the others now describe, with great precision, numbers that do not exist.

Thank you to Michel Waldschmidt, whose books taught me the problem.
