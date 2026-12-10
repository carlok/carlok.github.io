---
title: "uncut: verify now looks up to two seconds away from a cut, and each rush's fingerprints survive between runs"
date: 2026-12-09
tags: [tool, project]
---

The [timecode post](/blog/2026/12/09/uncut-timecode-and-degraded-verdict/) ended with verify seeking each window instead of decoding from the start; the same day it learned to look in the neighbourhood. On a segment that is not `ok`, [uncut](https://github.com/carlok/uncut) now tries offsets of 12, 25 and 50 frames, on windows cut down to stay inside the segment, so a v2 segment two seconds late that read *degraded* is now named `low` rather than accepted — and segments shorter than the offset plus ten frames cannot be checked this way at all ([9fa98f1](https://github.com/carlok/uncut/commit/9fa98f1)).

Two accounting fixes came with it. The speed on the EDL's M2 line was written at the export's frame rate while the source timecode on the same line uses the rush's, so the two disagreed on anything shot at a different rate; it is now stated in source frames. And `analyze` keeps each rush's fingerprints in `$XDG_CACHE_HOME/uncut`, skipped with `--no-cache`, where the cache changes the time spent and not the edit — the same result with and without it ([32ec2e9](https://github.com/carlok/uncut/commit/32ec2e9)).
