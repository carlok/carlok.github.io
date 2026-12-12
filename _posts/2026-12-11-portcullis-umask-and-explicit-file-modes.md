---
title: "portcullis: a 027 umask that made root's files unreadable, and a /etc/login.defs edit that changed nothing and reported success"
date: 2026-12-11
tags: [security, tool]
---

[portcullis](https://github.com/carlok/portcullis) had been appending `umask 027` to `/etc/bash.bashrc`, which meant anything a root shell created was unreadable to everyone else — including an apt source, which non-root tools then skip, so pending updates went unreported. Both scripts now run under `umask 022`, `/etc/login.defs` gets `UMASK 022` and `HOME_MODE 0750`, and every drop-in file is given an explicit mode rather than inheriting one ([9cbf855](https://github.com/carlok/portcullis/commit/9cbf855)). The `login.defs` change was itself a bug being fixed: the old `sed` matched nothing, because Ubuntu 26.04 ships the file without a `UMASK` line, and reported success anyway — the same silent-pass pattern the previous day's pass had found elsewhere.

`/etc/msmtprc` is now created with its final mode before the SMTP password is written into it, instead of being tightened afterwards, `verify.sh` gains six health checks, and the README records the deviation from CIS 5.4 explicitly so the next reader does not read it as an oversight. Tests cover the new phase-2 behaviour.
