---
title: "pickmydegree: save to file and load from file on every screen, and a save that recorded the wrong screen"
date: 2026-12-06
tags: [games, tool]
---

The save and load that [arrived on 3 December](/blog/2026/12/03/pickmydegree-resume-and-save-files/) lived on the Welcome screen, so a game already in progress had to be abandoned to reach them; both now sit in the hamburger menu on every screen, with *Save to file* disabled until there is a game to save and *Load from file* always available but asking before it replaces a game in progress ([a341044](https://github.com/carlok/pickmydegree/commit/a341044)). The file logic moved out of the Welcome screen into one `useSaveFile` composable that the menu and the Welcome screen share, so the two entry points cannot drift.

The commit also fixes a defect in the resume behaviour it builds on: a game saved while still on a game screen was recorded by its contents instead of by that screen, so a Phase 1 game with nothing removed yet came back as the categories screen. Tests cover the menu entries and the corrected screen record.
