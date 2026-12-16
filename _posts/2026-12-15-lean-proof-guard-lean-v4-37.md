---
title: "lean-proof-guard: the test projects move to Lean v4.37.0, and 0.2.0 finally gets its changelog entry"
date: 2026-12-15
tags: [lean4, tool]
---

[lean-proof-guard](https://github.com/carlok/lean-proof-guard)'s test projects, `tests/fixture` and `tests/pathdep`, now pin Lean v4.37.0, so the reusable workflow runs on the new version in this repo's own CI, sandbox included, while the unit tests run on both v4.36.0 and v4.37.0 ([62b5363](https://github.com/carlok/lean-proof-guard/commit/62b5363), [#3](https://github.com/carlok/lean-proof-guard/pull/3)). Locally on 4.37 the gate, the unit tests, the environment audit and its self-test, the comparator and the lake check all pass with no code change.

The same commit adds the changelog entry 0.2.0 had shipped without: path dependencies in the sandbox, and jobs that run only on changes.
