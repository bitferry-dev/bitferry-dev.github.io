---
# The browser tab title and the link preview title; the page header shows the short navigation title
headline: Bitferry — file synchronization & backup automation
description: Bitferry is a task-based file synchronization and backup automation tool built on top of Rclone and Restic. It memorizes the tasks and finds the data wherever the storages appear the next time.
hide:
  - toc
  - path
---

<p class="bf-motto"><em>Ein Backup ist kein Backup</em></p>

<section class="bf-hero" markdown>

<div class="bf-hero__brand">
  <img class="bf-hero__logo" src="bitferry.svg" alt="Bitferry">
  <h1 class="bf-hero__title">Bitferry</h1>
</div>

**File synchronization &amp; backup automation**
{ .bf-hero__tagline }

<div class="bf-hero__lead" markdown>

Bitferry is a task-based file synchronization and backup automation tool built on top of [Rclone](https://rclone.org) and [Restic](https://restic.net). It memorizes the tasks and detects the proper source and destination locations wherever they are, so the tasks keep working no matter where the portable storage appears the next time - a different UNIX mount point or a different Windows drive letter.

</div>

<div class="bf-hero__actions" markdown>

[:lucide-rocket: Get started](get-started.md){ .md-button .md-button--primary }
[:lucide-download: Download](https://github.com/bitferry-dev/bitferry/releases/latest){ .md-button data-release-download }
[:lucide-image: Screenshot](tasks.png){ .md-button .bf-shot__zoom data-alt="Bitferry GUI - the task management view" }
[:lucide-heart: Support Bitferry](support.md){ .md-button data-donate }

</div>

<aside class="bf-release" aria-label="Latest release">
  <a class="bf-release__badge" href="https://github.com/bitferry-dev/bitferry/releases/latest" data-release-tag>Releases</a>
  <span class="bf-release__meta" data-release-meta>Prebuilt packages for Windows, Linux &amp; macOS</span>
  <a class="bf-release__notes" href="https://github.com/bitferry-dev/bitferry/releases/latest" data-release-notes>All releases</a>
</aside>

</section>

## Features

<div class="grid cards" markdown>

-   :lucide-list-checks:{ .lg .middle } **Task-based automation**

    ---

    Memorize a task once; Bitferry keeps running it with the proper source and destination locations, wherever the storages appear the next time.

-   :lucide-arrow-left-right:{ .lg .middle } **One way / two way synchronization**

    ---

    Recursive directory copy, update, replicate and equalize operations on top of Rclone.

    [:lucide-arrow-right: Task operations](tasks.md)

-   :lucide-history:{ .lg .middle } **Incremental backup**

    ---

    Directory backup with snapshotting and retention on top of Restic.

-   :lucide-lock:{ .lg .middle } **End-to-end encryption**

    ---

    File/repository password-based encryption, with the passwords kept in the operating system keyring or in the per-volume vault.

-   :lucide-usb:{ .lg .middle } **Offline portable storage relay**

    ---

    USB flash drives, HDDs, SSDs etc. with the automatic media change detection.

-   :lucide-cloud:{ .lg .middle } **Online cloud storage relay**

    ---

    An online cloud storage serving as a relay between the storages.

-   :lucide-terminal:{ .lg .middle } **Command line and graphical frontends**

    ---

    Two frontends over the same core library.

-   :lucide-monitor-smartphone:{ .lg .middle } **Multiplatform operation**

    ---

    Windows and UNIX, with the installers carrying their own Java runtime along with Rclone and Restic.

    [:lucide-arrow-right: Installation](installation.md)

</div>

## What makes it different

What makes Bitferry different from just running the backend tools directly is the way it tracks the data locations. Bitferry converts the full (absolute) endpoints' paths into volume-relative ones, which makes the data position-independent: the tasks keep working in spite of the volume location changes, a likely scenario with portable storage.

[:lucide-circle-help: Why Bitferry?](why-bitferry.md){ .md-button }
[:lucide-info: How it works](how-it-works.md){ .md-button }

## Use cases

* Maintain an update-only files copy in a separate location on the same site

* Maintain offline secure two way file synchronization between two offsites

* Maintain an incremental files backup on a portable medium with multiple offsite copies of the repository

## Quick start

```shell
bitferry create volume /data
bitferry create volume /mnt/usb-drive
bitferry create task replicate /data /mnt/usb-drive/backup
bitferry execute -v
```

[:lucide-rocket: Read the Quick start](get-started.md){ .md-button }

## Documentation

<div class="grid cards" markdown>

-   :lucide-rocket:{ .lg .middle } **Get started**

    ---

    Install the package, run the GUI and walk through the first task.

    [Quick start](get-started.md) · [Installation](installation.md)

-   :lucide-info:{ .lg .middle } **Learn how it works**

    ---

    The purpose, the volumes and the tasks behind Bitferry.

    [Why Bitferry?](why-bitferry.md) · [How it works](how-it-works.md)

-   :lucide-list-checks:{ .lg .middle } **Reference**

    ---

    The task operations and the command line.

    [Task operations](tasks.md) · [Command line](command-line.md)

-   :lucide-heart:{ .lg .middle } **Support**

    ---

    Donate, report a bug, read the license.

    [Support Bitferry](support.md) · [License](license.md)

</div>

## Support Bitferry

Bitferry is free and open source. If it is useful to you, please consider supporting its development with a donation.

<div class="bf-donate-triggers" data-donate-triggers></div>

<noscript>
  <p>The donation methods are displayed with JavaScript, which seems to be disabled in your browser.</p>
</noscript>

[:lucide-arrow-right: All the ways to support](support.md){ .md-button }
