---
title: "LeanFrontier: field note 31 — the corpus moves to Mathlib v4.37.1, which contains a theorem accepted here in September"
date: 2026-12-22
tags: [lean4, math]
---

[Field Note 31](https://carlok.github.io/LeanFrontier/notes/field-note-31.html), of 22 December, records the corpus moving to Mathlib v4.37.1 and the first upstream collision it ever met: the scheduled upgrade built the corpus and passed the kernel recheck, then stopped with `MATHLIB_UPSTREAM_COLLISION` because Mathlib v4.37.0 contains Euler's quadrilateral theorem — the statement [qazW12345](https://github.com/qazW12345) had submitted on 27 September and the receiver accepted against v4.34, while [mathlib4#43745](https://github.com/leanprover-community/mathlib4/pull/43745) had been opened on 12 September and merged on 17 November.

The contract forbade altering or removing an accepted theorem to get past it and said nothing about what to do next; the decision, [PR #585](https://github.com/carlok/LeanFrontier/pull/585), keeps both and says so in public. A new `policy/now-in-mathlib.json` lists accepted theorems that Mathlib gained later, with Mathlib's own name for each; the theorem, its claim and its receiver report stay as they were and the catalogue card now says that Mathlib has it too. Being on the list is not enough for the upgrade to continue — Lean must also confirm that the named Mathlib theorem proves exactly this statement, and an unrecorded match still stops everything.

Three changes that had been waiting for v4.37 landed the same day: five uses of names Mathlib now deprecates are replaced ([#589](https://github.com/carlok/LeanFrontier/pull/589)), the weekly comparator audit announced in note 30 begins, checking inside Lean that each statement the receiver reads is the theorem that was accepted ([#590](https://github.com/carlok/LeanFrontier/pull/590), [#592](https://github.com/carlok/LeanFrontier/pull/592), which compares the 18 modules `lake comparator` cannot judge against the definitions they were compiled with), and the kernel recheck is reworked to replay from an export once Lean is 4.38 ([#593](https://github.com/carlok/LeanFrontier/pull/593)).
