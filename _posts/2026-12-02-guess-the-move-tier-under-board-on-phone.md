---
title: "guess-the-move: on a phone, the tier and its scale sit under the board instead of 250 px below the fold"
date: 2026-12-02
tags: [games, tool]
---

On a 390×844 phone the [guess-the-move](https://github.com/carlok/guess-the-move) comparison box started about 250 px below the bottom of the screen, so after a move only the sentence ("gave up 22.4 win-% points") and the arrow legend were readable and the tier badge and the coloured scale were not ([#52](https://github.com/carlok/guess-the-move/pull/52)). A new row under the board now shows your move's tier and the same scale built from the same segments as the full bar, below 900 px where the panel sits under the board, and is `aria-hidden` because the result box says the same in words and carries the key.

The page also scrolls up just enough to clear the sticky Next bar — 10 px short at 390×844, about 180 px at 375×667 — never past the top of the board, smoothly unless reduced motion is on, and Next returns to the top only if the page was moved for this. The change adds 0.64 KB gzipped and the size budget went 74 → 75 KB; unit, jsdom and browser tests were red before the code, and the browser test fails again if the scroll call is removed.
