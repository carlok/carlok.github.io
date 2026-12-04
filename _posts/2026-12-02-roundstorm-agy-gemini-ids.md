---
title: "roundstorm: the examples were naming a Gemini model that no longer exists, and a signed-in agy said which ids do"
date: 2026-12-02
tags: [tool, project]
---

The examples in [roundstorm](https://github.com/carlok/roundstorm) shipped the model id `gemini-3.5-flash-low`, which a signed-in `agy` now refuses — *"model gemini-3.5-flash-low is not recognized as a known model"* — while it lists `gemini-4-hydrogen-{low,medium,high,xhigh}` ([#117](https://github.com/carlok/roundstorm/pull/117)). `examples/conclave.jsonc`, `examples/personas.jsonl` and the README now use `gemini-4-hydrogen-low`, and `AGY_KNOWN_MODELS` in `agy.ts` carries the confirmed ids, which also replaces the picker's fallback for an `agy models` that lists nothing: it was a retired `gemini-3.1-pro-high`.

The new test requires every agy model named in the examples, the README and the manual to be in `AGY_KNOWN_MODELS`, and it was mutation-checked — putting the old id back fails it and names the file. `docs/design.md` keeps its 3.x list, as a design record rather than instructions.
