---
title: "Contributed to LeanPool/lean-pool: the moebius-symmetry card now carries the Palomar announcement"
date: 2026-12-17
tags: [contribution, lean4]
---

[LeanPool/lean-pool#1405](https://github.com/LeanPool/lean-pool/pull/1405), opened on 17 December and still open, adds the [Palomar registration](https://palomar-registry.org/entry.html?id=PALOMAR-2026-12-16-000041&version=1) to the `moebius-symmetry-curves` project card that merged in [#1346](/blog/2026/12/15/leanpool-moebius-symmetry-sharp-4n-bound/): `source.announcement_url` in the `entry.html?id=…&version=1` form the other cards use, and `source.announcement_date` set to `2026-12-16`. The statement was registered on 16 December at commit `91ebdf5`, which differs from the `94c90e7` the card imports only in the move to Lean and Mathlib v4.36.0, so `source.commit` and `formalization.yaml` stay where they are.

The change is two lines in one YAML file, and the branch was checked with `lean_pool.quality --static-only` and `lean_pool.formalization`.
