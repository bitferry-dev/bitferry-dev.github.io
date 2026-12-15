---
icon: lucide/list-checks
title: Task operations
description: The copy, update, replicate, equalize, backup and restore operations a Bitferry task performs on top of Rclone and Restic, along with encryption and the service operations.
---

# Task operations

A task applies a single operation to a source and a destination endpoint. The operations come in two families: the copy, update, replicate (one way synchronization) and equalize (two way synchronization) ones on top of Rclone, and the incremental backup and restore ones on top of Restic. The operation is a part of the task definition, e.g. the `replicate` one in `bitferry create task replicate /data /mnt/usb-drive/backup` - see the [Quick start](get-started.md).

## Operations

The quick reference of the task operations (the short aliases in parentheses):

| Operation | Backend | Direction | Extraneous files in destination | Typical use case |
| ---------- | ------- | --------- | ------------------------------- | ---------------- |
| `copy` (`c`) | Rclone | one way | left as is | Copy changed files, overwriting the existing destination ones unconditionally |
| `update` (`u`) | Rclone | one way | left as is | Copy new and modified files only, keeping the untouched destination files intact |
| `replicate` (`s`) | Rclone | one way | deleted (destination is made an exact mirror of the source) | Maintain the identical 1-way replica of the source |
| `equalize` (`e`) | Rclone | two way | synchronized in both directions | Reconcile the changes made on either side between the two offsites |
| `backup` (`b`) | Restic | one way, into the repository | managed through the snapshots and the retention policy | Deduplicated incremental backup with the point-in-time recovery |
| `restore` (`r`) | Restic | out of the repository | not applicable | Extract the snapshots (or their subsets) back to the filesystem |

!!! note "Changed files"
    The changed files differ in size *or* modification date. The source need not to be necessarily newer than destination.

## Encryption

Passing the `-e`/`--encrypt` flag encrypts the destination with the password prompted interactively, providing the file/repository password-based end-to-end encryption needed once the storage leaves the site. The passwords are kept in the operating system keyring or in the vault of the volume hosting the unencrypted end, so portable or remote encrypted storage never carries the key.

## Service operations

Beyond the execution of the tasks themselves, the `bitferry serve` command performs the service operations on the matched tasks and repositories - the integrity checks, the snapshot retention and the repository pruning - while the `bitferry repair` one remedies the occasional backend inconsistencies, e.g. removes the stale Restic repository locks.

The commands are listed in the [Command line](command-line.md) reference.
