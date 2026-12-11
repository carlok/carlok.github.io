---
title: "uncut: the test container prints a coverage report, and uncut itself stays stdlib-only"
date: 2026-12-10
tags: [tool]
---

The [uncut](https://github.com/carlok/uncut) test image now installs `coverage.py` and prints a coverage report from the test run ([7ab4cd4](https://github.com/carlok/uncut/commit/7ab4cd4)). The dependency lives in the test image only, so the tool keeps its stdlib-only footing and no minimum coverage is enforced yet.
