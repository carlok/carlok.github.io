---
title: "portcullis: AIDE, rkhunter and logwatch mail that a relay accepts and a person reads"
date: 2026-12-15
tags: [security, tool]
---

The cron lines in [portcullis](https://github.com/carlok/portcullis) that piped whole AIDE and rkhunter reports into mail were producing 27–232 MB messages a day, which the SMTP relay refused, and logwatch sent from a sender without a domain ([57876ac](https://github.com/carlok/portcullis/commit/57876ac)). AIDE now uses the package's own daily timer instead of a portcullis cron line, with `QUIETREPORTS`, `LINES=200`, `TRUNCATEDETAILS`, `COMMAND=update` and `COPYNEWDB=yes` in `/etc/default/aide`: a change is mailed once and becomes the baseline, so a lost mail is a lost alert, which the commit records as an accepted trade. `FILTERUPDATES` and `FILTERINSTALLATIONS` stay off because on AIDE 0.19.2 the package's filter does not parse AIDE's output and reports "no changes" on any day with a package change; the database is given to `_aide`, the user the daily job runs as, since a root-owned `aide.db.new` makes every run fail, and the timer starts only after the baseline exists.

rkhunter is wrapped in `/usr/local/sbin/portcullis-rkhunter`, which mails only a capped diff of the `Warning:` lines, keeps the full output in `/var/log/portcullis-rkhunter.log` and retries the next night if mail fails, with `APT_AUTOGEN="true"` so the package refreshes file properties after apt runs. logwatch's sender is `SMTP_FROM` or a full address and its recipient is `ALERT_EMAIL` when set. The phase-2 tests and `verify.sh` cover the new paths.
