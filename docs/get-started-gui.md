---
icon: lucide/app-window
title: Graphical interface
description: Launch the Bitferry graphical frontend and manage volumes and tasks visually.
---

# Graphical interface

Download the release package for your platform from the [releases](https://github.com/bitferry-dev/bitferry/releases) page and install it as described in [Installation](installation.md).

## Launch the GUI

=== ":material-linux: Linux"

    Launch the `Bitferry` desktop menu entry (created by the AppImage `--install`), run the AppImage with the `--gui` argument, or run `bitferry --gui` from the command line.

=== ":material-microsoft-windows: Windows"

    Launch the `Bitferry` Start Menu shortcut, or run `bitferry-gui` from the command line.

=== ":material-apple: macOS"

    Launch `bitferry` from the Applications folder (opening the bundle starts the graphical frontend).

<figure class="bf-shot" markdown>
[![Bitferry GUI: the task management view](tasks.png){ width="1254" height="770" }](tasks.png){ .bf-shot__zoom title="Click to view full size" }
<figcaption>The Bitferry GUI — the task management view. Click the picture to view it full size.</figcaption>
</figure>

## Working with volumes and tasks

1. **Discover volumes**: Bitferry automatically scans mounted filesystem roots and your home directory on startup; you can add extra search locations directly in the GUI (or via the `BITFERRY_PATH` environment variable).
2. **Create volumes**: Initialize a source volume (for example, your local data directory) and a destination volume (for example, your portable USB drive).
3. **Create a task**: Define an operation (`replicate`, `copy`, `update`, `equalize`, `backup`, or `restore`) connecting the source and destination endpoints.
4. **Dry-run and execute**: Preview changes with a dry run before running the task to apply them.

## Where to go from here

* [CLI quick start](get-started-cli.md) - walk through the same workflow from the command line
* [Task operations](tasks.md) - the copy, update, replicate, equalize, backup and restore operations
* [How it works](why-bitferry.md#how-it-works) - the volumes, the tasks and the backend tools
