---
title: "forgepulse: CSV export for the traffic charts, scoped to the series the legend shows"
date: 2026-12-10
tags: [tool]
---

The dashboard and repository charts in [forgepulse](https://github.com/carlok/forgepulse) now carry a CSV button. The file has one row per day and one column per series currently shown in the chart legend — all of them if every series is hidden — and it is built from the same data the chart draws, so it follows the search filter and the Skip archived checkbox rather than re-querying ([b96bbbc](https://github.com/carlok/forgepulse/commit/b96bbbc)).
