---
icon: lucide/terminal
title: Command line
description: The Bitferry commands, the global options, the task matching and the exit statuses, as reported by the built-in help.
---

# Command line

The full documentation resides in the built-in command line help: run `bitferry --help` and drill down into the subcommand help screens (e.g. `bitferry create task --help`) for the complete reference of the volume and task management options. What follows is the overview it gives.

## Usage

```text
Usage: bitferry [-hnqvV] [--debug] [--force] [COMMAND]
```

## Commands

| Command | Alias | Purpose |
| ------- | ----- | ------- |
| `info` | `i` | Print information on available volumes and tasks. |
| `create` | `c` | Create volume/task entity. |
| `delete` | `d` | Delete volume/task entities. |
| `modify` | `m` | Modify volume/task entities. |
| `execute` | `x` | Execute tasks matched by specified (partial) tags. |
| `serve` | `s` | Perform service tasks (integrity check, retention, pruning) on matched tasks or repositories. |
| `repair` | | Execute backend repair operations on the matched tasks (e.g. removing the stale repository locks). |

## Options

| Option | Purpose |
| ------ | ------- |
| `--debug` | Be extra verbose (produce the most output including exception traces). |
| `--force` | Allow potentially dangerous operations. |
| `-h`, `--help` | Show this help message and exit. |
| `-n`, `--dry-run` | Make no on-disk changes (simulation mode). |
| `-q`, `--quiet` | Be quiet (produce the least output). |
| `-v`, `--verbose` | Be verbose (produce more output). |
| `-V`, `--version` | Print version information and exit. |

## Matching by tags

The commands that operate on tasks and repositories match them by tags, and the tags may be partial: `bitferry execute -vn 807` addresses the task tagged `80709087` (see the [Quick start](get-started.md)). Run without tags, `bitferry execute` processes all the intact tasks in sequence.

## Exit status

The commands exit with:

| Status | Meaning |
| ------ | ------- |
| `0` | Success |
| `2` | A usage error |
| `3` | Some of the matched tasks completed with tolerated warnings (`execute` and `serve`) |
| `1` | A failure - including a volume that could not be restored and a storage that could not be committed after the run |
