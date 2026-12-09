---
title: "LeanFrontier: an rc2 dry run broke the cyclotomic classification, and a release-candidate upgrade now opens a draft instead of merging itself"
date: 2026-12-09
tags: [lean4, math]
---

The Mathlib v4.37.0-rc2 dry run failed `BUILD_FAILED` on `CyclotomicEightQuadraticClassification`: `rw [fixingSubgroup_fixedField]` finds no occurrence because rc2 checks the goal at implicit transparency, and there `H : IndexTwoSubgroups GalEight` — a def around a subtype — does not type the coercion. The same lemma applied by `congrArg` elaborates at default transparency on v4.36 and on rc2 alike, so the corpus now states that calc step by `congrArg`, with no statement touched ([543efa0](https://github.com/carlok/LeanFrontier/commit/543efa0), [#584](https://github.com/carlok/LeanFrontier/pull/584)).

The upgrade workflow had armed auto-merge on every pull request it opened, release candidates included: earlier rc dry runs failed their audit and opened nothing, but an rc that passed would have merged into `main` by itself. An rc tag now opens a draft titled as a dry run, with no auto-merge ([fe1840c](https://github.com/carlok/LeanFrontier/commit/fe1840c), [#583](https://github.com/carlok/LeanFrontier/pull/583)).
