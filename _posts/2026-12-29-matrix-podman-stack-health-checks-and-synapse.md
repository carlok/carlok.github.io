---
title: "matrix-podman-stack: health checks that can pass, and Synapse 1.167.1"
date: 2026-12-29
tags: [podman, security]
---

[matrix-podman-stack](https://github.com/carlok/matrix-podman-stack) now keeps image versions in compose.yaml only, and replaces health checks for Garage and Ollama that could never pass because those images have no wget; Qdrant's container check is replaced by a wait at bootstrap ([#83](https://github.com/carlok/matrix-podman-stack/pull/83)).

Synapse moves to v1.167.1, which Dependabot had not been able to propose because of a YAML alias ([#85](https://github.com/carlok/matrix-podman-stack/pull/85)). The release fixes security issues that a default install, with federation and SSO off, is not exposed to; back up Postgres before upgrading.
