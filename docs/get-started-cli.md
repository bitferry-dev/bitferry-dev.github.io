---
icon: lucide/terminal
title: Command line
description: Walk through the first Bitferry replication task on the command line, from creating the volumes to observing the result.
---

# Command line

The examples below assume the `bitferry` launcher is accessible through `PATH` (see [Installation](installation.md)).

## Replicate a directory to a portable storage

The steps below maintain an identical one way replica of a directory on a USB drive: the `/data` directory goes to the `backup` directory on the drive. The rest of the task family is described in [Task operations](tasks.md).

### Prepare the source volume

=== ":lucide-terminal: UNIX"

    ```shell
    bitferry create volume /data
    ```

=== ":material-microsoft-windows: Windows"

    ```shell
    bitferry create volume D:\data
    ```

### Prepare the destination volume

The destination volume lives on the mounted portable storage, which is just another drive letter on Windows.

=== ":lucide-terminal: UNIX"

    ```shell
    bitferry create volume /mnt/usb-drive
    ```

=== ":material-microsoft-windows: Windows"

    ```shell
    bitferry create volume E:\
    ```

The volumes are discovered automatically upon the start at the mounted filesystem roots, in the user's home directory and in the additional locations maintained through the GUI or the `BITFERRY_PATH` environment variable.

### Ensure the volumes are intact

```shell
bitferry
```

```text
# Intact volumes
  71410d3d    /data
  db43d979    /mnt/usb-drive
```

### Create a replication task

=== ":lucide-terminal: UNIX"

    ```shell
    bitferry create task replicate /data /mnt/usb-drive/backup
    ```

=== ":material-microsoft-windows: Windows"

    ```shell
    bitferry create task replicate D:\data E:\backup
    ```

### Review the changes

```shell
bitferry
```

```text
# Intact volumes
  71410d3d    /data
  db43d979    /mnt/usb-drive

# Intact tasks
  80709087    replicate :71410d3d: --> :db43d979:backup
```

### Perform a dry run of the task

```shell
bitferry execute -vn 807
```

Here `-n` requests the dry run (make no on-disk changes) and `-v` produces the verbose output; `807` is the partial task tag matched against the full `80709087` one.

??? example "Output"

    ```text
    [1/1] 80709087  replicate :71410d3d: --> :db43d979:backup
    rclone sync --filter "- .bitferry*" --filter "- .bitferry*/**" --config /dev/null --verbose --progress --dry-run --metadata /data /mnt/usb-drive/backup
    2026/11/22 10:55:23 NOTICE: LICENSE: Skipped copy as --dry-run is set (size 14)
    2026/11/22 10:55:23 NOTICE: NOTES.txt: Skipped copy as --dry-run is set (size 15)
    2026/11/22 10:55:23 NOTICE: README.md: Skipped copy as --dry-run is set (size 30)
    Transferred:            3 / 3, 100%
    Elapsed time:         0.0s

        ok success

    All 1 task(s) executed successfully.
    ```

### Process all intact tasks in sequence

```shell
bitferry execute -v
```

??? example "Output"

    ```text
    [1/1] 80709087  replicate :71410d3d: --> :db43d979:backup
    rclone sync --filter "- .bitferry*" --filter "- .bitferry*/**" --config /dev/null --verbose --progress --metadata /data /mnt/usb-drive/backup
    2026/11/22 10:55:26 INFO  : LICENSE: Copied (new)
    2026/11/22 10:55:26 INFO  : NOTES.txt: Copied (new)
    2026/11/22 10:55:26 INFO  : README.md: Copied (new)
    Transferred:            3 / 3, 100%
    Elapsed time:         0.0s

        ok success

    All 1 task(s) executed successfully.
    ```

### Observe the result

=== ":lucide-terminal: UNIX"

    ```shell
    ls -l /mnt/usb-drive/backup
    ```

=== ":material-microsoft-windows: Windows"

    ```shell
    dir E:\backup
    ```

```text
-rw-r--r-- 1 user user 14 nov 22 10:55 LICENSE
-rw-r--r-- 1 user user 15 nov 22 10:55 NOTES.txt
-rw-r--r-- 1 user user 30 nov 22 10:55 README.md
```

## Where to go from here

* [GUI quick start](get-started-gui.md) - launch and use the graphical frontend
* [Task operations](tasks.md) - the copy, update, replicate, equalize, backup and restore operations
* [Command line reference](command-line.md) - the commands, the options and the exit statuses
* [How it works](why-bitferry.md#how-it-works) - the volumes, the tasks and the backend tools
