---
title: "lab-output-engineering is public: a methods note on turning lab-scale Lean output into a library, worked through openai/math and Diaz's conjecture"
date: 2026-12-15
tags: [lean4, research]
---

[lab-output-engineering](https://github.com/carlok/lab-output-engineering) went public on 15 December as a methods note: how to turn a large, pinned Lean development published by a lab into something an existing library can import, with openai/math → [diaz-modulus-lean](https://github.com/carlok/diaz-modulus-lean) as the worked example ([1ca3743](https://github.com/carlok/lab-output-engineering/commit/1ca3743)). The README calls it a draft and says it was written by Claude agents (Anthropic) under Carlo Perassi's direction.

The source is [`note.md`](https://github.com/carlok/lab-output-engineering/blob/main/note.md), with mermaid diagrams that GitHub renders; `note.tex` and `note.pdf` are built from it in CI with pandoc, mermaid-cli and xelatex and committed back on every change, so the three stay in sync, and commits to `note.md` arrive with a rebuild beside them. The status section tracks the worked example through the port: M1 closed at 4,806 of 4,806 modules unconditional on standard axioms, with the heavy files needing a 256 GB machine ([dec5fbf](https://github.com/carlok/lab-output-engineering/commit/dec5fbf)); 441 patched files, where forced statement changes are spelling only ([ecd1e70](https://github.com/carlok/lab-output-engineering/commit/ecd1e70)); and, in the last entry, the second kernels and the con-leche version lesson, linking the published code in [openai-math-v436-four-exp](https://github.com/carlok/openai-math-v436-four-exp) ([2ddd246](https://github.com/carlok/lab-output-engineering/commit/2ddd246)).
