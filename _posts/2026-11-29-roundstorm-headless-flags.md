---
title: "roundstorm: --data, --only, --turn-timeout and --max-cost let a script drive one run"
date: 2026-11-29
tags: [tool, project]
---

[Roundstorm](https://github.com/carlok/roundstorm)'s headless entry point grew the four flags a script needs to drive one run: keep the store in a named directory instead of `ROUNDSTORM_DATA`, run a single line of a `.jsonl` batch, set the turn timeout, and cap the bill ([#113](https://github.com/carlok/roundstorm/pull/113), [047f6b1](https://github.com/carlok/roundstorm/commit/047f6b1)).

Three of them existed to avoid a lie. `--data` is applied in `server/src/headless/env-args.ts`, imported first by `cli.ts`, because `db.ts` resolves `DATA_DIR` and opens the database at module load — parsing argv inside `main()` would have written to the default store while printing that it honoured the flag. `--only` past the end of a file is a usage error naming how many entries the file has, rather than a silent no-op or a run of everything. `--turn-timeout` refuses anything below 1000 ms because the scheduler's own `parseTurnTimeout` would discard it and fall back to six minutes, so accepting the flag would look like it had been honoured when it had not.

`--max-cost` stops spending rather than reporting it afterwards: a watcher polls the running deliberation and aborts the moment priced turns pass the limit, a batch stops before starting an experiment whose predecessors already cost more than it, and a turn that reports no cost stays *unknown* rather than zero, so the limit binds only on brains that price themselves — said plainly in `--help`. The 12 new tests never touch a real brain, and the suite reads 381 tests, 377 pass, 0 fail, 4 skipped.
