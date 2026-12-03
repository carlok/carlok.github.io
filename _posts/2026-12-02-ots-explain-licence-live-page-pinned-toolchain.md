---
title: "ots-explain: Apache-2.0 written out in full, the live page linked from the README, and a test that keeps its toolchain pinned"
date: 2026-12-02
tags: [tool, github]
---

[ots-explain](https://github.com/carlok/ots-explain) was public without a licence file; `LICENSE` now carries the canonical Apache-2.0 text rather than a pointer to it ([3cc4674](https://github.com/carlok/ots-explain/commit/3cc4674)), and the README links the page it describes, live at [carlok.github.io/ots-explain](https://carlok.github.io/ots-explain/) ([ad17775](https://github.com/carlok/ots-explain/commit/ad17775)).

The build also got the kind of pinning the checker's own reports depend on: esbuild 0.28.2, `codeql-action` 4.39.5 and a CI image tag for Playwright 1.65.1, with the rebuilt bundle in `dist/` and a new `test/test_pins.py` that fails when a declared version and the built artefact drift apart ([e77da91](https://github.com/carlok/ots-explain/commit/e77da91)).
