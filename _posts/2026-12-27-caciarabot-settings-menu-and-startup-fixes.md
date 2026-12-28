---
title: "caciarabot: a /settings menu, translations and reboot fixed"
date: 2026-12-27
tags: [bot, telegram]
---

[caciarabot](https://github.com/carlok/caciarabot) now has a `/settings` button menu for the owner and the admins of listed chats; choices are stored in SQLite over the environment, and only an allow-list of fields and values can be changed from Telegram ([#17](https://github.com/carlok/caciarabot/pull/17)).

Two faults are fixed: the runtime image had lost its working directory, so no translations loaded and every command reply failed ([#18](https://github.com/carlok/caciarabot/pull/18)), and the bot stayed down after a host reboot because of its restart policy ([#19](https://github.com/carlok/caciarabot/pull/19)).
