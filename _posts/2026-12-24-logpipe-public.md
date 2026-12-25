---
title: "logpipe: a local filter for logs, so a model reads only a masked digest of what changed"
date: 2026-12-24
tags: [tool, rust, project]
---

[logpipe](https://github.com/carlok/logpipe) is a new public repository for problems that alerts and error trackers miss, such as a page getting slower every day. A Rust filter reduces the logs to a digest of what changed on the last day, with personal data masked; a language model without tools reads only that, code checks its answer, and a person decides. The first day's work also tells log sources apart, explains errors on request, reads the macOS system log and accepts any server with OpenAI's chat API, local ones included ([c6bd2a1](https://github.com/carlok/logpipe/commit/c6bd2a1), [104e587](https://github.com/carlok/logpipe/commit/104e587), [00f9f5c](https://github.com/carlok/logpipe/commit/00f9f5c), [9dbabd7](https://github.com/carlok/logpipe/commit/9dbabd7)).

It is work in progress, not yet run day by day on a live service. I also opened [an issue on zazzati/sendmanta-feedback](https://github.com/zazzati/sendmanta-feedback/issues/4) proposing a trial on SendManta's beta environment.
