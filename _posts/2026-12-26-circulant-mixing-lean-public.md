---
title: "circulant-mixing-lean: which circulant graphs have instantaneous uniform mixing, in Lean"
date: 2026-12-26
tags: [math, lean4, research]
---

[circulant-mixing-lean](https://github.com/carlok/circulant-mixing-lean) is a new public repository with a Lean 4 proof of Cao and Luo's classification ([arXiv:2612.38598](https://arxiv.org/abs/2612.38598)): a circulant graph has instantaneous uniform mixing exactly when it is complete on at most four vertices or is the 4-cycle ([800dd6f](https://github.com/carlok/circulant-mixing-lean/commit/800dd6f), [0b62011](https://github.com/carlok/circulant-mixing-lean/commit/0b62011)). The theorem and its proof are theirs; Claude wrote the Lean under my direction, and no person has reviewed it line by line.

The main files assume Schanuel's conjecture. One more file removes the hypothesis using the [port of OpenAI's proof](https://github.com/carlok/openai-math-v436-four-exp); it was compiled against files of the port built earlier, not built from source in this repository ([1f8a577](https://github.com/carlok/circulant-mixing-lean/commit/1f8a577)).
