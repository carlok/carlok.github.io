---
title: "engine-ready: check a chess engine before asking a rating list to test it"
date: 2026-12-30
tags: [games, tool, project]
---

[engine-ready](https://github.com/carlok/engine-ready) is a new public repository for chess engine authors: it looks for the problems that testers of a rating list often write back about, such as a wrong version number, losses on time, illegal moves or processes left running, and prepares the test request. It is [on PyPI](https://pypi.org/project/engine-ready/), so `uvx engine-ready my-engine` is enough to run it ([v1.0.2](https://github.com/carlok/engine-ready/releases/tag/v1.0.2)).

It is not an official CCRL tool, it does not measure strength, and passing does not mean anyone will test the engine. The checks of options, promotions, networks, FEN positions and expected lines were suggested by [Jeff (jromang)](https://github.com/jromang); Claude wrote the code under my direction.
