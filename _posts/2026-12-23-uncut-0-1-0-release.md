---
title: "uncut 0.1.0: first tagged release"
date: 2026-12-23
tags: [tool, github]
---

[uncut v0.1.0](https://github.com/carlok/uncut/releases/tag/v0.1.0) is the first tagged release of the tool that traces a finished video back to its rushes, with cuts, in and out points, speed changes, EDL and OpenTimelineIO export, rebuild and per-segment check ([f24726a](https://github.com/carlok/uncut/commit/f24726a)). It installs with `pipx install git+https://github.com/carlok/uncut@v0.1.0` and needs Python 3.10+ and ffmpeg.

The release notes state the limits: audio is not used to match, camera originals and an EDL opened in a real editor have not been tested, and segments shorter than about 2.8 s cannot be checked for a 2 s offset.
