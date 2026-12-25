---
title: "lean-proof-guard: theorem names with an apostrophe no longer fail the gate"
date: 2026-12-24
tags: [lean4, tool]
---

[lean-proof-guard](https://github.com/carlok/lean-proof-guard) failed any declaration named with a prime, such as `theorem_D'`, with `NO_AXIOM_REPORT`, because the pattern reading Lean's axiom report stopped at the first quote. The fix, with tests for a primed and a plain name, is merged in [#5](https://github.com/carlok/lean-proof-guard/pull/5) ([d319757](https://github.com/carlok/lean-proof-guard/commit/d319757)). It turned up while checking [escaping-set-measure](https://github.com/carlok/escaping-set-measure), where the theorem had been renamed as a workaround.
