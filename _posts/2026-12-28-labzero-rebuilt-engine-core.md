---
title: "labzero: a rebuilt engine core with its own network, and a busier Lichess bot"
date: 2026-12-28
tags: [rust, games, bot, labzero]
---

[labzero](https://github.com/carlok/labzero), my UCI chess engine in Rust, got a rebuilt core ([PR #2](https://github.com/carlok/labzero/pull/2)): new principal variation search, corrected exchange evaluation, and an embedded 256-wide network that started from random weights and was trained on public Stockfish-evaluated positions plus 13 million self-play positions, with new tools for matches, tuning, data generation and training. A later change makes it take 18% less time on an M3 Pro for the same moves, depth and node counts in 176 test positions ([5caa6d3](https://github.com/carlok/labzero/commit/5caa6d3)).

The Lichess bot now thinks on the opponent's time ([d1c737d](https://github.com/carlok/labzero/commit/d1c737d)) and no longer abandons a game when the engine answers late, after it had lost one on time with nine seconds left ([904b472](https://github.com/carlok/labzero/commit/904b472)).
