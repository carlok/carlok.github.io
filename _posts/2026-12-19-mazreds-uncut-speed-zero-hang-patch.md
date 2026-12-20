---
title: "mazreds starred uncut and sent the fix: a render no longer hangs on a speed of zero"
date: 2026-12-19
tags: [github, tool]
---

[uncut](https://github.com/carlok/uncut) took its fourth star on 19 December from [mazreds](https://github.com/mazreds), and the same day the same account sent the patch that became [pull request #2](https://github.com/carlok/uncut/pull/2). Massimo Rossi's commit is the first change to the tool written by someone other than its author, and it landed unchanged: applied with `git am`, authorship kept, commit `c106736a9`.

A segment fitted on a near-static shot can come out with a speed of zero or below (seen: −0.036× on a 9 s stretch where little moves). `atempo_chain` then never left its `while a < 0.5` loop, appending to a list until the process died with a MemoryError, so `uncut render` failed on the whole edit because of one such segment.

The patch makes `atempo_chain` raise `ValueError` for a rate that is not a positive finite number, and makes `render` play such a segment at 1× and say so in its log instead of aborting. `tests.test_units` covers the normal chain and the refused rates; the change is 17 added lines in two files, five of them in `uncut/core.py`.

Checked before the merge: `tests.test_units` (18 tests), the container suite (23 tests, 87% coverage) and a render of the real `v2` edit with one segment set to speed −0.036 — it logs "segment 4: speed -0.036x cannot be rendered, using 1x" and writes the full 44.5 s video.

Not covered by the patch: the bad speed stays in `edit.json`, so `uncut export` still writes it into the EDL `M2` line and the OTIO time scalar. Where the fit produces such a speed (`source_range` and `snap_speed`) is a separate fix.
