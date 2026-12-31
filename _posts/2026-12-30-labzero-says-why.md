---
title: "labzero says why it moved, with each reason tested"
date: 2026-12-30
tags: [rust, games, bot, labzero]
---

[labzero](https://github.com/carlok/labzero) can now explain a move: each reason is an experiment on the board, such as letting a side pass or taking a piece off, and comes with the probability that it is true, with nothing said below 80% and no language model involved. Stockfish confirmed 95.5% of 1,386 reasons on 1,000 unseen positions ([the method and its limits](https://github.com/carlok/labzero/blob/main/docs/why.md), [0cc2b02](https://github.com/carlok/labzero/commit/0cc2b02), [852d7d2](https://github.com/carlok/labzero/commit/852d7d2), [37e6ce1](https://github.com/carlok/labzero/commit/37e6ce1), [88faa79](https://github.com/carlok/labzero/commit/88faa79)). The [project page](https://carlok.github.io/labzero/) shows the reasons for the last move and reviews your own game in the browser, and `labzero mcp` offers them to AI assistants ([5124ebf](https://github.com/carlok/labzero/commit/5124ebf)).

The page also charts the Lichess rating one game at a time and the bot's Telegram messages are clearer ([026adbd](https://github.com/carlok/labzero/commit/026adbd), [d01e591](https://github.com/carlok/labzero/commit/d01e591), [03dfb54](https://github.com/carlok/labzero/commit/03dfb54)); a game ended in a way the bot did not know no longer leaves it stuck for hours ([7da5259](https://github.com/carlok/labzero/commit/7da5259)). Releases are now published only if [engine-ready](https://github.com/carlok/engine-ready) finds nothing to fix in them ([#3](https://github.com/carlok/labzero/pull/3)).
