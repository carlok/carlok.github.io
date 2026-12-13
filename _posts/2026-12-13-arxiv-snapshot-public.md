---
title: "arxiv-snapshot is public: a rolling three-week arXiv metadata snapshot, one gzipped file and a manifest that fingerprints it"
date: 2026-12-13
tags: [research, tool]
---

[arxiv-snapshot](https://github.com/carlok/arxiv-snapshot) went public on 12 December, and it holds two files rather than a program: `entries.jsonl.gz` and the `manifest.json` that describes it. The manifest from the 13 December run records a 21-day window, `created_from` 2026-11-22, 2,989 entries sorted by arXiv id from `2611.00138` to `2612.17338`, the two sets it covers (math and cs) with their collection dates, and the SHA-256 of the gzipped file so a consumer can check the copy it has ([f52cb69](https://github.com/carlok/arxiv-snapshot/commit/f52cb69)).

Two of its own notes are the useful part. `created` can be a later version's date rather than the original submission, and ids older than the month of `created_from` are excluded, so the snapshot is a window over metadata as arXiv reports it, not over first appearances. The repository has no README and no licence file yet — what exists is the data and the manifest that makes it checkable.
