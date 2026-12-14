---
icon: lucide/circle-help
title: Why Bitferry?
description: Keep your files backed up and in sync across your own drives—encrypted, offline-first, and without trusting a cloud provider.
---

# Why Bitferry?

Keep your files backed up and in sync across your own drives—encrypted, offline-first, and without trusting a cloud provider.
No cloud required (and client-side encrypted if you ever use one).

## Why keep data off the cloud?

Suppose you have photos, private archives, or work files you cannot afford to lose—and you do not want to hand them over to a third-party cloud because of privacy, compliance, storage cost, or the risk of account lockouts, breaches, or provider shutdowns.

A sane backup strategy mandates physically separated copies: a primary machine where work happens, an offsite mirror or backup drive stored elsewhere, and portable media (USB flash drives, external HDDs or SSDs) acting as a shuttle (or a "ferry") between them.

This time-honored practice of moving data by physically carrying it around is affectionately known as the [sneakernet](https://en.wikipedia.org/wiki/Sneakernet). Its most cinematic incarnation is perhaps the 1995 cyberpunk movie *[Johnny Mnemonic](https://en.wikipedia.org/wiki/Johnny_Mnemonic_(film))*, where the protagonist is a human data courier carrying sensitive information in his head. Bitferry does essentially the same, except it is an encrypted volume on a USB stick rather than an overloaded brain.

## How it works

=== ":lucide-user: Simply put"

    1. **Define your tasks once:** Choose which folders to copy, synchronize, or incrementally back up.
    2. **Plug in your drives anywhere:** Connect a USB drive or external disk at home, at the office, or on another computer. Bitferry recognizes your volumes automatically and knows what goes where.
    3. **Stay offline and encrypted:** No accounts, no servers, and no internet required. Your portable drives store encrypted data while your decryption keys stay on your trusted machine.

=== ":lucide-shield-check: In greater detail"

    [Bitferry](https://bitferry.org) is a task-based file synchronization and backup automation tool that orchestrates [Rclone](https://rclone.org) and [Restic](https://restic.net) across changing local and portable storage.

    **What gets in the way of manual scripts**

    While Rclone and Restic are great tools on their own, running them across portable media introduces friction and risk:

    * **Moving paths:** Removable drives mount under different paths on UNIX systems or receive different drive letters on Windows, breaking hardcoded scripts.
    * **Human error:** Typing or updating command lines by hand risks backup corruption or data loss from a wrong path or a misplaced flag.
    * **Exposed media:** Portable drives can be lost, stolen, or inspected while moving between sites, requiring client-side encryption without leaving decryption keys on the portable medium itself.

    **What Bitferry guarantees**

    * **Position-independent routes:** Bitferry converts absolute endpoint paths into volume-relative ones anchored by a volume file at each storage root, so tasks reconnect automatically regardless of where the volume mounts next.
    * **Keys stay off the portable drive:** When encryption is enabled (`-e`/`--encrypt`), passwords are kept in the operating system keyring or in the vault of the volume hosting the unencrypted end—never on the encrypted portable drive or cloud mirror.
    * **Open formats & zero lock-in:** Backups are standard Restic repositories and encrypted syncs use standard Rclone `crypt`, so your files remain inspectable and recoverable with stock `restic` and `rclone` even without Bitferry.
    * **Offline-first, optional cloud relay:** Bitferry requires no accounts and makes no network calls of its own—and if you ever choose to use cloud storage as a relay, the same client-side encryption applies.

    **Volumes**

    A volume is a data file placed alongside an endpoint's data to mark the root of its directory hierarchy. Wherever a storage device mounts next time, relative paths inside the volume stay the same.

    ```shell
    bitferry create volume /data        # UNIX
    bitferry create volume D:\data      # Windows
    ```

    Volumes are discovered automatically on startup at mounted filesystem roots, in the user's home directory, and in additional locations configured through the GUI or the `BITFERRY_PATH` environment variable. Running bare `bitferry` lists all intact volumes along with their tags:

    ```text
    # Intact volumes
      71410d3d    /data
      db43d979    /mnt/usb-drive
    ```

    **Tasks**

    A task stores a connection between a source and a destination endpoint as `<volume-tag>:<relative-path>`. In the example below, the destination is the `backup` directory inside the volume tagged `db43d979`, wherever that volume is currently mounted:

    ```text
    # Intact tasks
      80709087    replicate :71410d3d: --> :db43d979:backup
    ```

    The task family covers `copy`, `update`, `replicate` (one-way sync), and `equalize` (two-way sync) on top of Rclone, plus incremental `backup` and `restore` on top of Restic—see [Task operations](tasks.md). Intact tasks are executed with `bitferry execute` (matched by partial tags, or all intact tasks when omitted), while `bitferry serve` handles integrity checks, snapshot retention, and pruning, and `bitferry repair` cleans up backend issues such as stale Restic locks—see [Command line](command-line.md).


See [Use cases](use-cases.md) for step-by-step walkthroughs and architecture diagrams, or jump into the [Quick start](get-started.md) for the GUI or CLI.
