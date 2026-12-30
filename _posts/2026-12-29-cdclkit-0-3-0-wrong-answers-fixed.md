---
title: "cdclkit 0.3.0 and 0.3.1: fixes for wrong answers in the modelling layer and encodings"
date: 2026-12-29
tags: [tool, security]
---

[cdclkit 0.3.0](https://github.com/carlok/cdclkit/releases/tag/v0.3.0) fixes wrong answers that every earlier release could give without any sign: combining IntVar comparisons, constraints over another constraint's variables, and clauses lost by the preprocessor under freeze ([advisory GHSA-98hm-j294-5xcq](https://github.com/carlok/cdclkit/security/advisories/GHSA-98hm-j294-5xcq), [#19](https://github.com/carlok/cdclkit/pull/19)). Some code that used to run now raises, mostly code that was getting a wrong answer.

Version 0.3.1 closes an upgrade trap: an older native engine left installed was still used, so cdclkit now accepts only an engine of its own version and otherwise warns and falls back to Python ([#20](https://github.com/carlok/cdclkit/pull/20)). Upgrade with `pip install -U "cdclkit[native]"`.
