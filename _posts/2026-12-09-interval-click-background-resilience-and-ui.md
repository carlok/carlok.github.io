---
title: "interval-click: the click outlives a dead audio track or a killed process, and Settings and About move behind a menu"
date: 2026-12-09
tags: [tool, project]
---

[interval-click](https://github.com/carlok/interval-click) merged [PR #1](https://github.com/carlok/interval-click/pull/1) the day it went public: a refused audio write — an audio server restart, a Bluetooth or route change — now rebuilds the audio track and playback continues, where clicks had been stopping silently after a while with the screen off. If the system kills the app while clicking, the service restarts and resumes from the saved settings, while a stop pressed by the user is never resumed, and restarting playback while it runs no longer leaves two audio threads; auto-stop had also been lasting minutes multiplied by the interval and now lasts exactly the minutes set ([60c7009](https://github.com/carlok/interval-click/commit/60c7009)). That commit cut beta 0.1.1-beta.1, and a tag with a suffix now publishes as a pre-release rather than as latest.

The UI was brought to match the web version in the same day's pass: the countdown reads whole seconds as `0:59` instead of `33,2` and no longer depends on the device locale, the five presets share one row without wrapping, Stop turns red while running, and the screen blinks at each click — a setting, on by default ([da1e727](https://github.com/carlok/interval-click/commit/da1e727)). Settings and About moved behind a hamburger menu ([9c6d0b7](https://github.com/carlok/interval-click/commit/9c6d0b7)), and Settings gained a button to the system battery settings with a note on vendor power managers.
