---
title: "roundstorm: macOS CI moves to Intel runners for now"
date: 2026-12-23
tags: [tool]
---

[roundstorm](https://github.com/carlok/roundstorm) moved its three macOS CI jobs to `macos-26-intel` because jobs waiting for an arm64 Mac were being cancelled without running a step, turning whole runs red ([020d31f](https://github.com/carlok/roundstorm/commit/020d31f), [#131](https://github.com/carlok/roundstorm/pull/131)).

The cost is that CI no longer runs on Apple silicon, which is what the app ships for, so the change is meant to be reverted once the shortage is over.
