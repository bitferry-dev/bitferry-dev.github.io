---
icon: lucide/info
title: How it works
description: Volumes, tasks and the backend tools behind Bitferry, along with what the binary packages are made of.
---

# How it works

Bitferry orchestrates [Rclone](https://rclone.org) and [Restic](https://restic.net) operations by memorizing the task definitions and detecting the proper source and destination locations wherever they are, regardless of where the involved storages appear the next time. Two kinds of entities make this possible: volumes and tasks.

## Volumes

The volume is a data file which is put along the endpoint's data and denotes the root of the directory hierarchy. Bitferry converts the full (absolute) endpoints' paths into the volume-relative ones, which makes the data position-independent: wherever the storage is mounted the next time, the relative paths inside the volume stay the same.

A volume is created at the root of its directory hierarchy with

=== ":lucide-terminal: UNIX"

    ```shell
    bitferry create volume /data
    ```

=== ":material-microsoft-windows: Windows"

    ```shell
    bitferry create volume D:\data
    ```

The volumes are discovered automatically upon the start at the mounted filesystem roots, in the user's home directory and in the additional locations maintained through the GUI or the `BITFERRY_PATH` environment variable. The intact ones are listed by the bare `bitferry` command along with their tags

```text
# Intact volumes
  71410d3d    /data
  db43d979    /mnt/usb-drive
```

## Tasks

A task remembers the connection between a source and a destination endpoint. The endpoints are written as the volume tag followed by the path relative to the volume root, so a task survives the volume location changes - in the listing below the destination is the `backup` directory inside the volume tagged `db43d979`, wherever that volume happens to be mounted

```text
# Intact tasks
  80709087    replicate :71410d3d: --> :db43d979:backup
```

The task family offers the copy, update, replicate (one way synchronization) and equalize (two way synchronization) operations on top of Rclone along with the incremental backup and restore ones on top of Restic - see [Task operations](tasks.md) for the complete list. Passing the `-e`/`--encrypt` flag encrypts the destination with the password prompted interactively; the passwords are kept in the operating system keyring or in the per-volume vault.

The intact tasks are processed with `bitferry execute`, the tasks to process being matched by their (partial) tags, while `bitferry serve` and `bitferry repair` take care of the service and repair operations - see [Command line](command-line.md).
