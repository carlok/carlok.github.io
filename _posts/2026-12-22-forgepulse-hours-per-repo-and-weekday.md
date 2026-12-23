---
title: "forgepulse: a donut of where the estimated hours went, and average hours by weekday"
date: 2026-12-22
tags: [tool]
---

The Activity overview in [forgepulse](https://github.com/carlok/forgepulse) gains two charts ([9785639](https://github.com/carlok/forgepulse/commit/9785639)): **Where your time went**, a donut of estimated hours per repository with the top 12 named and the rest folded into one slice, and **Hours by weekday**, the average estimated hours per calendar weekday, so weekdays and weekend days compare on the same footing. The 24-hour curve was corrected with them: it now shows commits in an hour on an average day of each kind, dividing by the number of weekdays and weekend days in range, instead of a share that made both curves enclose the same area.
