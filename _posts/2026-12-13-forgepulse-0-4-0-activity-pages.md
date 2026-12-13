---
title: "forgepulse v0.4.0: Activity pages that show when you work, and a sync that no longer stops at GitHub's first 100 repositories"
date: 2026-12-13
tags: [tool, github]
---

[forgepulse v0.4.0](https://github.com/carlok/forgepulse/releases/tag/v0.4.0) adds Activity pages: `/activity` covers every public repository that is neither a fork nor archived, `/activity/owner/name` covers one, and each opens with an activity matrix of one row per repository followed by density curves, time of day, estimated hours, lines added and removed, code-size candles and comparisons ([b216fef](https://github.com/carlok/forgepulse/commit/b216fef)). Range, grouping, measure and the switches live in the URL, every chart saves as a PNG, and the commits export as CSV; the API gains `GET /api/v1/activity` with an optional `repository` parameter.

Whose work counts is a switch rather than an assumption: the account's own commits from those agents and bots that commit for it are two groups with two toggles, other people's commits are never returned, and `FORGEPULSE_MY_AUTHORS=repo:Name` picks up commits made under a name GitHub cannot link to the account ([2191efe](https://github.com/carlok/forgepulse/commit/2191efe), [01471ce](https://github.com/carlok/forgepulse/commit/01471ce)). The sync was the bug behind the feature: earlier versions read only GitHub's first hundred repositories, and since GitHub keeps 14 days of traffic, days already missed for the rest can never be recovered — every public repository is now synced, with commit history read over GraphQL in full on the first sync after upgrading and afterwards only for repositories with new commits ([e64331f](https://github.com/carlok/forgepulse/commit/e64331f)).

The dashboard gains a Skip forks checkbox beside Skip archived, both ticked by default and remembered per browser, and the API gains `include_forks` with its defaults unchanged ([b1e9d04](https://github.com/carlok/forgepulse/commit/b1e9d04), [4e0b7cf](https://github.com/carlok/forgepulse/commit/4e0b7cf)). The database migrates itself on first start, and the migration only adds tables and columns.
