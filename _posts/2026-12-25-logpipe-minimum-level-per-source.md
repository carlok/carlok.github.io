---
title: "logpipe: a minimum level per source"
date: 2026-12-25
tags: [tool, rust]
---

[logpipe](https://github.com/carlok/logpipe) can now leave out what one source says below a minimum level, for example `--min-level engine=WARNING`. The filter applies when days are compared rather than while logs are read, so it works on existing history, and errors, requests and stack traces stay ([95f0d83](https://github.com/carlok/logpipe/commit/95f0d83)).

It follows fixes to the [first version](/blog/2026/12/24/logpipe-public/): a noisy source no longer crowds the others out of the digest, UUIDs are masked, and a finding is no longer dropped because the model added remarks beside its pattern id ([cdd4a77](https://github.com/carlok/logpipe/commit/cdd4a77), [b8b923f](https://github.com/carlok/logpipe/commit/b8b923f), [2c0bcb4](https://github.com/carlok/logpipe/commit/2c0bcb4)).
