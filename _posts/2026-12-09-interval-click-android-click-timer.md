---
title: "interval-click is public: a click every N seconds, counted in audio frames, with the screen off"
date: 2026-12-09
tags: [tool, project]
---

[interval-click](https://github.com/carlok/interval-click) is now public: a native Android app that plays a loud click every 1 s to 15 min, for hours, with the screen off. Android's own timers either need the screen on, get killed in the background or drift over an hour; this one counts audio frames rather than milliseconds, so the spacing is exact and stays exact, and it runs under a foreground service with a partial wake lock — start and stop from the notification, the lock screen or a Bluetooth headset's play/pause button.

The click is synthesised in code, so the repository holds no audio asset; an optional double click 120 ms apart makes an interval boundary unmistakable, and auto-stop is counted in frames too. Kotlin and Compose on Material 3 with dynamic colour from Android 12, everything set is persisted and restored, and the build compiles against API 37.1 because Compose 1.13 requires it ([9fd65aa](https://github.com/carlok/interval-click/commit/9fd65aa)).

GPL-3.0-or-later, no Play Store: [Releases](https://github.com/carlok/interval-click/releases/latest) publishes the APK as a pre-release when a `v*` tag is pushed, and that workflow can also be started by hand and create its own tag ([a9bdcdc](https://github.com/carlok/interval-click/commit/a9bdcdc), [f62e506](https://github.com/carlok/interval-click/commit/f62e506)).
