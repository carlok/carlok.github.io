---
title: "consculpta: save the current sculpture as a closed STL or OBJ model, meshed in the browser"
date: 2026-12-19
tags: [project, tool]
---

[consculpta](https://github.com/carlok/consculpta) grew a 3D model sheet that saves the current shape as a closed triangle mesh in binary STL or OBJ, with a choice of detail, longest side in millimetres (100 by default), the largest piece only or all of them, and the format ([db31218](https://github.com/carlok/consculpta/commit/db31218), on the `feat/mesh-export` branch). The mesh is z-up and in millimetres, for 3D printing or CAD; colours are not exported, an OBJ file carries the genome code in its comments, and the sheet says how many loose pieces and sealed hollows it found and warns about meshes above 200,000 triangles. The mesher is marching tetrahedra in `src/engine/mesh.js` with no new dependency — closed and manifold by construction — run in 20 ms slices on the main thread with no worker, so it also works from `file://`.

The commit adds the engine module and its unit tests, extends the end-to-end suite, and records the choices in `docs/DECISIONS.md`, including that the mesh can show more material than the live view, which stops after 120 ray steps.
