---
# The browser tab title and the link preview title; the page header shows the short navigation title
headline: Bitferry — file synchronization & backup automation
description: Keep your files backed up and in sync across your own drives—encrypted, offline-first, and without trusting a cloud provider.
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

Keep your files backed up and in sync across your own drives—encrypted, offline-first, and without trusting a cloud provider.

</div>

<div class="bf-hero__actions" markdown>

[:lucide-circle-help: Why bother?](why-bitferry.md){ .md-button .md-button }
[:lucide-rocket: Get started](get-started.md){ .md-button .md-button--primary }
[:lucide-image: Screenshot](tasks.png){ .md-button .bf-shot__zoom data-alt="Bitferry GUI - the task management view" }
[:lucide-heart: Support Bitferry](support.md){ .md-button data-donate }

</div>

<aside class="bf-release" aria-label="Latest release">
  <span class="bf-release__info">
    <a class="bf-release__badge" href="https://github.com/bitferry-dev/bitferry/releases/latest" data-release-tag>Releases</a>
    <span class="bf-release__meta" data-release-meta>Prebuilt packages for Windows, Linux &amp; macOS</span>
  </span>
  <span class="bf-release__actions">
    <a class="bf-release__notes" href="https://github.com/bitferry-dev/bitferry/releases/latest" data-release-notes>All releases</a>
    <a class="md-button md-button--primary" href="https://github.com/bitferry-dev/bitferry/releases/latest" data-release-download>Download</a>
  </span>
</aside>

</section>

## Features

<div class="grid cards" markdown>

-   :lucide-list-checks:{ .lg .middle } **Task-based automation**

    ---

    Define a task once; Bitferry memorizes the route and finds the right source and destination wherever your drives are mounted next.

-   :lucide-arrow-left-right:{ .lg .middle } **One way / two way file synchronization**

    ---

    Recursive directory copy, update, replicate and equalize operations orchestrated on top of [Rclone](https://rclone.org).

    [:lucide-arrow-right: Task operations](tasks.md)

-   :lucide-history:{ .lg .middle } **Incremental file backup**

    ---

    Deduplicated directory backups with point-in-time snapshots and retention orchestrated on top of [Restic](https://restic.net).

-   :lucide-lock:{ .lg .middle } **End-to-end encryption**

    ---

    Client-side password encryption with keys kept in the OS keyring or your local unencrypted volume's vault—never on the portable drive.

-   :lucide-usb:{ .lg .middle } **Offline-first portable relay**

    ---

    USB flash drives, HDDs, SSDs, and air-gapped disks with automatic media change detection. No cloud required.

-   :lucide-cloud:{ .lg .middle } **Encrypted cloud relay**

    ---

    Optional online cloud storage serving as a relay—client-side encrypted if you ever use one.

-   :lucide-terminal:{ .lg .middle } **Command line and graphical frontends**

    ---

    Two frontends over the same core library.

-   :lucide-monitor-smartphone:{ .lg .middle } **Multiplatform operation**

    ---

    Windows and UNIX, with the installers carrying their own Java runtime along with Rclone and Restic.

    [:lucide-arrow-right: Installation](installation.md)

</div>

## What makes it different

* **Position-independent routes:** Unlike raw Rclone or Restic scripts tied to fixed paths, Bitferry converts absolute endpoint paths into volume-relative ones—so tasks keep working across changing UNIX mount points and Windows drive letters.
* **Offline-first, zero telemetry:** No accounts, no servers, and no background network calls. It works completely air-gapped, and supports client-side encryption if you ever add a cloud relay.
* **Open formats & zero lock-in:** Because Bitferry orchestrates standard [Restic](https://restic.net) repositories and [Rclone](https://rclone.org) `crypt` directories with BSD-licensed source code, your data stays recoverable with stock tools even without Bitferry.

[:lucide-circle-help: Why Bitferry?](why-bitferry.md){ .md-button }
[:lucide-info: How it works](why-bitferry.md#how-it-works){ .md-button }

## Use cases

* Maintain an update-only files copy in a separate location on the same site

* Maintain offline, client-side encrypted two-way file synchronization between two offsites via a portable drive

* Maintain an incremental backup on a portable medium with multiple offsite mirrors

[:lucide-workflow: Explore detailed use cases & diagrams](use-cases.md){ .md-button }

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

    The purpose, volumes, tasks, and real-world workflows behind Bitferry.

    [Why Bitferry?](why-bitferry.md) · [How it works](why-bitferry.md#how-it-works) · [Use cases](use-cases.md)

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
