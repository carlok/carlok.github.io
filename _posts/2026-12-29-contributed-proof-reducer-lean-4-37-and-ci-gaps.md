---
title: "Contributed to obartra/proof-reducer: Lean 4.37 support and two fixes"
date: 2026-12-29
tags: [contribution, lean4]
---

I contributed three pull requests to [obartra/proof-reducer](https://github.com/obartra/proof-reducer), [Oscar Bartra](https://github.com/obartra)'s tool that prunes Lean sources to what a target theorem needs, all merged. They fix a rebuild step that failed with a Lean error ([#97](https://github.com/obartra/proof-reducer/pull/97)), add support for Lean 4.37.0 and 4.37.1 ([#98](https://github.com/obartra/proof-reducer/pull/98)) and make CI run nine native tests that no job was selecting; all nine pass ([#100](https://github.com/obartra/proof-reducer/pull/100)).

The changes were prepared with Claude, which also ran the checks.
