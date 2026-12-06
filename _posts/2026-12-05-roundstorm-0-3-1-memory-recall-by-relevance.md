---
title: "roundstorm 0.3.1: past 25 memory cards, the ones nearest the room's question reach the agent, and each turn says which were used"
date: 2026-12-05
tags: [tool, project]
---

The memory [roundstorm](https://github.com/carlok/roundstorm) handed an agent each turn was the 25 newest kept cards, so a project that had kept more than that lost everything older no matter how closely it bore on the question in front of the room. Past 25 cards the ones nearest the question now go in, ranked by the local embedder already configured for search, with card vectors cached; at 25 or fewer nothing changes and the embedder is not asked, and if it is not running or takes longer than 10 s the newest 25 go in as before ([#122](https://github.com/carlok/roundstorm/pull/122)).

The choice is visible rather than implied: the turn log records `{ recalled, of, by }`, *What did &lt;agent&gt; see?* reads *Recalled 25 of 31 kept cards, nearest the question* or says the embedder did not answer, the Memory tab marks each card *recalled 3 h ago* or *not recalled yet*, and the `last_used` column — present since the start, written by nothing — is finally written. The inspector also reloads memory when a run starts or ends, including a run that opened no new position.

[0.3.1](https://github.com/carlok/roundstorm/releases/tag/v0.3.1) carries the two prompt fixes [#121](https://github.com/carlok/roundstorm/pull/121) shipped with [0.3.0](/blog/2026/12/02/roundstorm-0-3-0-windows-side-room-citations-settings/), and nothing else: no new dependency, no new network call, the same requirements, and the Windows installer is still marked experimental and untested here.
