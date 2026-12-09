---
title: "alien-hunt registered its pre-registration: does the combined score pick better hunts than coherence alone — fixed before any paid call"
date: 2026-12-09
tags: [research, tool]
---

The [pre-registration](https://github.com/carlok/alien-hunt/commit/ce29c89) for alien-hunt's held-out arms test was registered on 8 December by committing and pushing `PLAN.md` and stamping it with OpenTimestamps, with no paid call made before that; it was drafted on 5 December, and everything in it is fixed at registration, with later changes allowed only in a *Deviations* section carrying a date and a reason. The [earlier post](/blog/2026/12/05/alien-hunt-container-runner-stage-cache-heldout/) left it as a draft on a branch.

The question is the one the README leaves open: on `--arms`, does choosing hunts with the combined score (β = 0.7) find more than coherence alone, or at random, under the same number of hunts? The 12 cases are the held-out advisories published and first fixed after the model's 30 June 2026 cut-off, ordered by shuffling the sorted ids with `random.Random(20261205)`, each conditioned on the pool reaching a function the fix changed — so the test asks which rule picks well among reachable candidates, not whether the pool reaches the fix at all.

Model and settings are pinned with it: `claude-sonnet-5-5` through Anthropic's OpenAI-compatible endpoint, `text-embedding-3-small` at OpenAI for embeddings because Anthropic's API has no embeddings endpoint, two Anthropic keys so the runs and the blind labelling sessions can be told apart, the config file's SHA-256, and the alien-hunt commit `6f7ce06`, run through the container runner with `--cache`. Two passes, one per seed, ten hunts per rule and a budget of four.
