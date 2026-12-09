---
title: "consilean: Sprint 3's plan for the first model calls, and untrusted Lean compiled in a locked-down Podman container"
date: 2026-12-09
tags: [lean4, research]
---

[consilean](https://github.com/carlok/consilean) wrote Sprint 3's plan — the first model calls — as a plan only: no model call, no token spend, read against `main` at `ea090c1` ([8a7739c](https://github.com/carlok/consilean/commit/8a7739c)). Recomputing the Sprint 1 buckets from the pinned checkout with the repository's own `_pairs` and `undirected_distances` reproduced the committed top 10 and found that the resolvable controls sit in the no-import-path bucket rather than at finite distance ≥ 4, so they cannot be the matched pairs H1 needs.

The plan's core is the bridge. Every endpoint is a closed, proved theorem, so `A ↔ B` holds by `⟨fun _ => B, fun _ => A⟩` and a bridge has to say more; the rules are mechanical, a trusted checker extracts facts from the compiled environment and a pure Python function applies them, with a kernel replay in a fresh process, an axiom allowlist and an endpoint-free test. Model-written Lean is now compiled in a locked-down Podman container ([c013a53](https://github.com/carlok/consilean/commit/c013a53)), the pinned LeanFrontier oleans are built inside it ([b1c4f40](https://github.com/carlok/consilean/commit/b1c4f40)), and the checker landed as WIP with its fixtures — not yet run end to end ([0564c57](https://github.com/carlok/consilean/commit/0564c57)).
