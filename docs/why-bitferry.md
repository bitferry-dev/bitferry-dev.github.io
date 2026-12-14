---
icon: lucide/circle-help
title: Why Bitferry?
description: The problem Bitferry solves - keeping the data routes that involve portable storage running when mount points and drive letters keep changing.
---

# Why Bitferry?

[Bitferry](https://bitferry.org) is a task-based file synchronization and backup automation tool built on top of [Rclone](https://rclone.org) and [Restic](https://restic.net) utilities.

What makes Bitferry different from just running the backend tools directly is the way it tracks the data locations.

The core idea that drives Bitferry is the conversion of the full (absolute) endpoints' paths into volume-relative ones, where the volume is a data file which is put along the endpoint's data and denotes the root of the directory hierarchy. This makes the data position-independent which means that Bitferry is then able to restore the tasks' source-destination endpoint connections in spite of the volume location changes, which is a likely scenario in case of portable storage (different UNIX mount points, Windows drives etc.). See [How it works](how-it-works.md) for the details.

## The purpose

Suppose you have a (large amount of) data which needs to be either distributed across many storages or simply backed up. For example, consider a terabyte private media archive one can not afford to lose.

As the data gets periodically updated, there is a need for regular synchronization. When the use of online cloud storage is not an option due to storage space or security reasons, the good ol' offline backing up comes back into play.

A sane backup strategy mandates the data copies to be physically separated - be it a next room (building, city or planet) computer or just an external drive. Or, even better, the two computers' storages - a primary, where all activity takes place, a mirror storage which holds the backup, and a portable storage (USB flash drive, external HDD or SSD - whatever) which serves as both an intermediate storage and a means of propagating the changes between the primary and the mirror.

In a more complex scenario there may be multiple one-way or two-way point-to-point data transfer routes between the storages, employing the portable storage as a "shuttle" or a "ferry" - which is exactly where the Bitferry name comes from.

This time-honored practice of moving data by physically carrying it around is affectionately known as the [sneakernet](https://en.wikipedia.org/wiki/Sneakernet). Its most cinematic incarnation is perhaps the 1995 cyberpunk movie *[Johnny Mnemonic](https://en.wikipedia.org/wiki/Johnny_Mnemonic_(film))*, where the protagonist is a human data courier carrying sensitive information in his head - well, Bitferry does essentially the same, except it is a file on a USB stick rather than an overloaded brain.

## What gets in the way

All in all, every such data route boils down to copying or synchronizing the contents of two local directories or maintaining an incremental backup of them. However, since the portable storage is involved, the actual file paths may change between the runs as a storage can be mounted under different mount points on *NIX systems or change the disk drive on Windows systems. Besides, the portable storage may be compromised while carrying confidential data which calls for the end-to-end encryption on the data routes.

While the [Rclone](https://rclone.org) and [Restic](https://restic.net) themselves are great tools for local file synchronization and backup, typing the command lines to be executed in this case becomes tedious and error prone where the possible cost of error is a backup corruption due to wrong paths or misspelled flags.

## What Bitferry adds

This is where [Bitferry](https://bitferry.org) comes in.
It is designed to orchestrate Rclone and Restic operations by memorizing the task definitions and detecting the proper source and destination locations wherever they are, regardless of where the involved storages appear the next time.

## Use cases

* Maintain an update-only files copy in a separate location on the same site

* Maintain offline secure two way file synchronization between two offsites

* Maintain an incremental files backup on a portable medium with multiple offsite copies of the repository

The [Quick start](get-started.md) builds the simplest of such routes - a one way replica of a directory kept on a portable storage - in a few commands.
