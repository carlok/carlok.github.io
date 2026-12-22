---
title: "oeis: Wang and Dong prove one-point lists are always worst, and the empty-set orbit gives a(n) up to n = 28000"
date: 2026-12-21
tags: [math, project]
---

In a [reply on dongxuelian2/oeis-papers#36](https://github.com/dongxuelian2/oeis-papers/issues/36#issuecomment-7904528645) on 21 December, Qichao Wang and Daoyu Dong proved the pattern the [oeis](https://github.com/carlok/oeis) repository had only recorded up to n = 17: a one-point starting list is always a worst case for Layman's sieve, and they plan to add it to the next revision of their paper. Ordering sets by their counts on initial intervals, one sieve pass reverses the order, so every orbit at round r lies between the empty set's iterates at rounds r and r + 1 and a(n) is exactly the first round at which the empty-set orbit agrees with the triangular numbers on [1, T(n)].

That makes the terms computable rather than searchable: `search/empty_orbit.cpp` iterates the empty set alone, and `results/empty_orbit.txt` lists the jumps up to n = 28000 (about 5 s and 1.2 GB). It agrees with the exhaustive searches to n = 18, the one-point scan to n = 1125 and the three jumps the authors' reply adds — 23 at n = 2462, 25 at 5385, 27 at 11740 — and finds one more, a(n) = 29 from n = 25526 ([ad98251](https://github.com/carlok/oeis/commit/ad98251)). The README now cites the proof with a link to the reply and keeps the open list: logarithmic growth, and the constant in it.
