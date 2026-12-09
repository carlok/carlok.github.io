---
title: "uncut: sound starts before the picture, so every time now counts from the first frame — and a compressed segment is degraded, not failed"
date: 2026-12-09
tags: [tool, project]
---

ffmpeg counts `-ss` and filter timestamps from the start of the file, and AAC priming means sound often starts before the picture: uncut's seeks and sample times counted from the picture while scene cuts, subtitles and verify counted from the file. Every time now counts from the first picture frame ([7152f9b](https://github.com/carlok/uncut/commit/7152f9b)), and the exports carry it through — each rush's start timecode reaches the EDL and the OTIO, drop-frame included ([de43001](https://github.com/carlok/uncut/commit/de43001)), and an OTIO `source_range` duration is the time on the track rather than the source consumed ([446dc7f](https://github.com/carlok/uncut/commit/446dc7f)).

`verify` now separates "compressed but correct" from "wrong": segments that fall below the threshold because of compression or an on-screen overlay are reported as degraded, and only low ones fail, with `--strict` failing both ([ea06368](https://github.com/carlok/uncut/commit/ea06368)). Render drifted by half a frame over five minutes of 24 fps cuts, because Matroska parts round to the millisecond and MOV parts do not, and it dropped the first frame of a segment whose `src_in` sat just after a frame; both made verify fail segments that had been traced correctly, so verify now seeks to each window instead of decoding from the start, and `tests/make_hard.py` builds the footage that shows it ([825212f](https://github.com/carlok/uncut/commit/825212f), [71a4913](https://github.com/carlok/uncut/commit/71a4913)).
