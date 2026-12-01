# riff-mods

Claude Code mods for working with Riff. This repo is a plugin marketplace: add it once, then install any mod in it by name.

Needs Claude Code v2.1.287 or later (`claude --version`).

## Mods

| Mod | What it does |
| --- | --- |
| `riff-pulse` | Counts Claude's tool calls, shows the count beside the spinner, and adds a `/pulse` command |

## Install

In a Claude Code session:

```
/plugin marketplace add ElleNealAI/riff-mods
/plugin install riff-pulse@riff-mods
```

Or in your shell:

```
claude plugin marketplace add ElleNealAI/riff-mods
claude plugin install riff-pulse@riff-mods
```

In the Claude desktop app (Code tab, local session): Plugins › Add › Add marketplace, paste the repo URL, Sync, then Install.

Check it loaded: run `/plugin`. The line under the tabs should say `1 mod active · riff-pulse`.

## Before you install

A mod runs with your permissions. To see what it does without running it:

```
claude plugin validate ./plugins/riff-pulse
```

## Develop

```
claude --plugin-dir ./plugins/riff-pulse      # load for one session, hot-reloads on save
cd plugins/riff-pulse && claude plugin test   # run the tests
```

Tested with Claude Code 2.1.287+.
