---
title: "Contributed to wrong-nebula/sculta: cut() with a box fails on remeshed meshes at some heights, where bisect() at the same plane works"
date: 2026-12-19
tags: [contribution, rust]
---

Opened [wrong-nebula/sculta#805](https://github.com/wrong-nebula/sculta/issues/805) against sculta, a 1.2 MB pure-Rust 3D modeling engine for AI agents — B-rep modeling, a CLI and an MCP server, an independent alternative to headless Blender — which has over 33,000 stars. On a torus of radius 15 and 5 remeshed at `voxel_size=1`, `cut(box(100, 100, 100, at=(0, 0, z)))` returns `non-manifold result` at two of nine box heights and `SCULTA_BOOLEAN_APPROXIMATE` at two more, on version 0.4.8-dev (`bdf8553`, bundled WASM, Node 22 on Linux), while `bisect()` at the same plane succeeds at all nine.

The report checks the exported STL with Manifold (manifold3d), which makes all nine cuts with volumes matching `cut` and `bisect` to 0.001 mm³, and finds the same on imported organic triangle meshes of 2k to 85k faces: 49 of 240 flat box cuts refused, and `bisect` handled all 49. It offers `bisect()` as the workaround for flat cuts and says the cause is not found; the issue is open.
