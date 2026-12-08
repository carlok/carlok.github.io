---
title: "forgepulse: sqlx 0.9.1 takes rsa out of the lockfile, where nothing in the server ever used it"
date: 2026-12-08
tags: [security, rust]
---

[forgepulse](https://github.com/carlok/forgepulse) closed Dependabot alert GHSA-c38w-74pg-36hr — the Marvin attack on `rsa` 0.9.10, medium at CVSS 5.9 — by removing the crate from the dependency graph rather than patching it ([#9](https://github.com/carlok/forgepulse/pull/9)). Nothing in the server does RSA: the crate arrived only through `sqlx-mysql`, an optional driver the build never enables since the features are `sqlite` only, but Cargo locks every optional dependency of a package, so it sat in `Cargo.lock` unbuilt and unprunable, and sqlx 0.8's `sqlx-mysql` requires `rsa` ^0.9 with no patch inside that line.

sqlx 0.9 makes `rsa` optional behind a `mysql-rsa` feature, so the upgrade to 0.9.1 deletes it outright — `Cargo.lock` loses 398 lines and gains 108 — at the price of one-for-one feature renames, including `runtime-tokio-rustls`, which 0.8.6 defined as exactly `[runtime-tokio, tls-…]` and 0.9 splits into its parts.
