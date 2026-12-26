---
title: "LeanFrontier now tries small cases when refuting a conjecture"
date: 2026-12-25
tags: [lean4, math, project]
---

A conjecture that is false only at 0 or on the empty type could pass [LeanFrontier](https://github.com/carlok/LeanFrontier), because none of the tactics the receiver tries on its negation picks a value. It now also tries a few small cases, and one counts only when Lean accepts it as a plain proof of the negation ([#594](https://github.com/carlok/LeanFrontier/pull/594), [c1814eb](https://github.com/carlok/LeanFrontier/commit/c1814eb), [5d7fa86](https://github.com/carlok/LeanFrontier/commit/5d7fa86)).

Theorems are not affected, and a conjecture that names definitions from its own submission still cannot be tried. The search file is shared with [lean-janitor](https://github.com/carlok/lean-janitor).
