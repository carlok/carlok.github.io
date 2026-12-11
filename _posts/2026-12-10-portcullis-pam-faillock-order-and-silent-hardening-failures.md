---
title: "portcullis: a PAM order that locked out cron and password logins, and hardening steps that failed silently"
date: 2026-12-10
tags: [security, tool]
---

[portcullis](https://github.com/carlok/portcullis) Phase 2 inserted both `pam_faillock` lines above `pam_unix`, and `authfail` carries `[default=die]`, so the auth stack failed on every password login and cron could not run a single job — including the AIDE and rkhunter scans Phase 2 had just installed; SSH key logins were unaffected, which is why it went unnoticed ([71475a1](https://github.com/carlok/portcullis/commit/71475a1)). The fix puts `preauth` above `pam_unix` and `authfail` below it with `success=2`, is safe to re-run, repairs an already broken order, backs up the original and leaves an unrecognised layout alone, and `verify.sh` now checks both lines and rejects empty passwords.

A second pass fixed the hardening steps that had been failing without saying so ([9e7ac85](https://github.com/carlok/portcullis/commit/9e7ac85)): auditd suspends instead of halting the server when the disk fills, fail2ban bans the port sshd actually listens on rather than 22, mail for root is aliased to `ALERT_EMAIL` so the relay accepts it, `ip_forward=0` is no longer persisted (it cut containers off on a sysctl reload), AIDE runs from cron and mails its report because `aide.wrapper` no longer exists, the 14-character rule comes from a `pwquality` drop-in, `pam_pwhistory` runs before `pam_unix` so `passwd` stops reporting failure after it has already changed the password, the file-integrity baselines are built after the last package install, and Podman's AppArmor profile stays enabled — without it the first Podman command after each boot failed with "failed to reexec: Permission denied".
