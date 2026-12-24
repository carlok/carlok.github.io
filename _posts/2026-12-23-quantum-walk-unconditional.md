---
title: "quantum-walk-unconditional: no uniform mixing on cycles, with no hypothesis left"
date: 2026-12-23
tags: [math, lean4, contribution]
---

[quantum-walk-unconditional](https://github.com/carlok/quantum-walk-unconditional) is a new public repository: for n ≥ 5 the continuous-time quantum walk on the cycle C_n never reaches the uniform distribution. It compiles together Rohan Balani's [conditional proof](https://github.com/rohanbalani/quantum-walk-mixing) from Schanuel's conjecture and my [port of OpenAI's proof of it](https://github.com/carlok/openai-math-v436-four-exp), adding one file ([f5b7e46](https://github.com/carlok/quantum-walk-unconditional/commit/f5b7e46)). The OpenAI part was not built from source for this check; it uses compiled files from an earlier build.

Zhaoting Ye had proved the conditional implication independently and earlier, and I opened [an issue on his repository](https://github.com/LingyeNBird/cycle-quantum-walk-uniform-mixing/issues/2) to say what was combined. The port's README also had its memory figures corrected: five modules beyond the two already named need more than 15 GB to build ([78d7298](https://github.com/carlok/openai-math-v436-four-exp/commit/78d7298)).
