---
title: "labzero 0.8.0: about 166 Elo stronger, with a page that follows the live game"
date: 2026-12-29
tags: [rust, games, bot, labzero]
---

[LabZero 0.8.0](https://github.com/carlok/labzero/releases/tag/v0.8.0) is about 166 Elo stronger than 0.7.0 (95% range 150 to 184, 1,000 games), with a 512-neuron network trained from random weights, a faster search and new Windows downloads. It scored 74% in 160 games against Stockfish limited to 3190; the estimate of about 3550 on the CCRL Blitz scale comes from our own 440 games, and CCRL has not tested it ([4e348ee](https://github.com/carlok/labzero/commit/4e348ee), [e8f5ff7](https://github.com/carlok/labzero/commit/e8f5ff7)).

The engine also has a [project page](https://carlok.github.io/labzero/) that shows its live Lichess game on a 3D or 2D board, with a robot that reacts to the result ([ab378e9](https://github.com/carlok/labzero/commit/ab378e9), [f74a4a9](https://github.com/carlok/labzero/commit/f74a4a9), [8618ca0](https://github.com/carlok/labzero/commit/8618ca0), [0b9b598](https://github.com/carlok/labzero/commit/0b9b598)).
