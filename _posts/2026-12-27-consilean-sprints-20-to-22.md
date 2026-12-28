---
title: "consilean: Sprints 20 to 22, more hits but no new theorem"
date: 2026-12-27
tags: [lean4, research]
---

In [consilean](https://github.com/carlok/consilean), [Sprint 20](https://github.com/carlok/consilean/blob/main/docs/sprint-20.md) found that drawing from much used theorems proves more of what Mathlib later added: 22 against 7 in a million draws each, after a first count of 70 was corrected because a one-step test had accepted proofs the kernel refuses.

[Sprint 21](https://github.com/carlok/consilean/blob/main/docs/sprint-21.md) searched for unstated theorems and ended at its pilot, with 41 of 60 seeds reading as ordinary lemmas where 45 were asked ([90671c9](https://github.com/carlok/consilean/commit/90671c9)). [Sprint 22](https://github.com/carlok/consilean/blob/main/docs/sprint-22.md) joined theorems through a rare notion that disappears: 4 of 80 level-2 statements were worth stating where 8 were needed, so this way of combining is dropped ([f4644da](https://github.com/carlok/consilean/commit/f4644da)). No new mathematics came out.
