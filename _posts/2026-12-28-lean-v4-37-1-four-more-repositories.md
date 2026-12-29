---
title: "Four more repositories move to Lean and Mathlib v4.37.1"
date: 2026-12-28
tags: [lean4, math]
---

Four repositories moved from Lean v4.33.1 to Lean and Mathlib v4.37.1: [escaping-set-measure](https://github.com/carlok/escaping-set-measure/pull/2), [exponential-escape-speed](https://github.com/carlok/exponential-escape-speed/pull/1), [lspace-det-sigma](https://github.com/carlok/lspace-det-sigma/pull/1) and the test project of [lean-janitor](https://github.com/carlok/lean-janitor/pull/1).

The first two needed proof fixes, partly because `Set` is now a structure, with no statement or axiom changes; lspace-det-sigma needed no Lean source change. The audited theorems and statement checks pass as before.
