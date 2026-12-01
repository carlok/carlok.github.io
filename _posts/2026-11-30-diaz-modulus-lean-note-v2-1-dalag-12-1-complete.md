---
title: "diaz-modulus-lean: DALAG §12.1 is complete, and note 2.1 stops saying it is not"
date: 2026-11-30
tags: [lean4, math, prove2me]
---

Six nodes were accepted on Prove2Me on 30 November and ported to `Diaz/Mirror` with no patch — `dalag_lemma_12_3`, `dalag_prop_12_4` and its induction step, the second proof of Proposition 12.2, the remark of p. 424 and `dalag_lemma_12_11` over any commutative ring — taking [diaz-modulus-lean](https://github.com/carlok/diaz-modulus-lean) from 733 to 739 results, all on Lean's three standard axioms ([3fc8382](https://github.com/carlok/diaz-modulus-lean/commit/3fc8382)). [Note v2.1](https://github.com/carlok/diaz-modulus-lean/releases/tag/note-v2.1) is 57 pages and can now say what v2.0 had to withdraw: every numbered statement of Waldschmidt's §12.1 that has a printed proof is formalised, Lemma 12.12 as Mathlib's `Matrix.det_fromBlocks_one₁₁` with C = −A and D = 0, together with the boxed statement of p. 427 and the proofs of Proposition 12.2 on pp. 420–422 and p. 424.

Three things are still open in that section and the note names them: the deduction of Proposition 12.2 from 12.4 on p. 422, Proposition 12.4 without the linear independence of the xᵢ (checked by hand only), and the first sentence of the p. 427 remark as a result of its own; the starred Lemmas 12.15* and 12.16* stay exercises. The audit now covers 309 theorems and the blueprint stands at 526 results. `ERRATA.md` gained formal versions for B11 and C11–C15, and one new notational slip as C17: p. 419 speaks of an automorphism of k^ℓ mapping basis vectors into Y ∩ S ⊂ K^d, though the conclusion that follows is right.

The board entry for the day is [prove2me-logs 0c19953](https://github.com/carlok/prove2me-logs/commit/0c19953), which lists the numbered statements with a printed proof as now carried. This is the other half of [the previous note](/blog/2026/11/29/diaz-modulus-lean-note-v2-0-module-library/), which went out two days earlier with the module conversion and the admission that §12.1 was not finished.
