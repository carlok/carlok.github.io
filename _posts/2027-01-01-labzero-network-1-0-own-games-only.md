---
title: "labzero: work starts on a 1.0 network that begins from random numbers"
date: 2027-01-01
tags: [rust, games, bot, labzero]
---

A [commit](https://github.com/carlok/labzero/commit/2e8b18c) on the `network-1.0` branch of [labzero](https://github.com/carlok/labzero) sets up training for version 1.0: the network starts from random numbers and learns only from games LabZero plays against itself. This is preparation, not a release.

Whole games are now stored, at 7 to 8 bytes per training position instead of 68, each file naming the generation and network that played it, and the trainer refuses any other file, so positions evaluated by another engine cannot get in. The converter for evaluated positions is gone, and the search is unchanged.
