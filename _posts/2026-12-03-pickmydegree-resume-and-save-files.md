---
title: "pickmydegree: a game left at the title, Home or Donate can be resumed, and saved to a file it can be loaded back from"
date: 2026-12-03
tags: [games, tool]
---

Leaving a [pickmydegree](https://github.com/carlok/pickmydegree) game through the title, Home or Donate used to switch screens without remembering where the game was, and nothing led back to it — not even a finished result. The engine now records the screen being left, the Welcome screen offers *Resume game*, and saves stranded by the old behaviour have their screen worked out from their contents ([f9d950c](https://github.com/carlok/pickmydegree/commit/f9d950c)).

The same commit adds *Save game to a file* — a small JSON of ids and counters, no prose — and *Load a saved game*, which asks before replacing a game in progress and changes nothing when the file is bad or belongs to something else. Saved state is now bounded on the way in: out-of-range counters fall back, because a huge `bracketTotal` would have hung the page, and duplicate ids are dropped. The Phase 0 tests mock the Bootstrap modal so they no longer depend on the page's dialog wiring ([a6edc08](https://github.com/carlok/pickmydegree/commit/a6edc08)).
