---
title: "pacenotch: the tray icon can be hidden, and the update notice and a port that will not open now reach the window"
date: 2026-12-02
tags: [tool, project]
---

[pacenotch](https://github.com/carlok/pacenotch) 0.4.0's December round closes two ways of missing what the app was saying. Settings gained *Show the icon in the menu bar or tray* (on by default) and the GUI `--no-tray` for one session; Fyne cannot remove a tray icon while the app runs, so with the icon off none is created and closing the window quits pacenotch — on macOS the Dock icon then stays on so the app remains reachable, and a second launch still raises its window through the single-instance socket ([#12](https://github.com/carlok/pacenotch/pull/12)). The "Update available" line, until now only in the tray menu and About, also appears in the main window, and a local port that is on but cannot be opened explains itself there instead of only on stderr, which an app bundle never shows; the GUI also stops silently ignoring `--json` and `--refresh-token`.

Before that, [#11](https://github.com/carlok/pacenotch/pull/11) was the documentation half: the README's coverage table now lists every package including `report` and `serve`, with `update` at 100% after covering the fallback to the machine's own OS and architecture, agent recipes for `room_left` with its three outcomes and a status command that works without a five-hour window, plus `SECURITY.md`, `CONTRIBUTING.md`, a PR template, a bug-report template that asks for `--json` without `raw`, and grouped weekly Dependabot PRs that ignore the vendored `fyne.io/systray`.
