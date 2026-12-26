---
title: "lean-janitor: checking Lean statements before anybody proves them"
date: 2026-12-25
tags: [lean4, tool, project]
---

[lean-janitor](https://github.com/carlok/lean-janitor) is a new public repository that checks Lean 4 statements before anybody works on them: does the file compile, did Lean silently turn an undefined name into a variable, is the theorem false in a small case such as n = 0, do its hypotheses contradict each other ([d3e6959](https://github.com/carlok/lean-janitor/commit/d3e6959)). Every refutation is proved again as an ordinary Lean theorem, and it runs from the command line or as a read-only GitHub workflow ([3b48956](https://github.com/carlok/lean-janitor/commit/3b48956), [69df9e8](https://github.com/carlok/lean-janitor/commit/69df9e8)).

On 124 [Prove2Me](https://prove2.me) statements marked Disproved and not used while writing the search, it found 16 false (13%), against 9 for Mathlib's `plausible` with default settings, and none of 45 proved ones; the README calls this a rough figure, and silence does not mean a statement is right. A [branch of escaping-set-measure](https://github.com/carlok/escaping-set-measure/tree/lean-janitor) already runs it as a check.
