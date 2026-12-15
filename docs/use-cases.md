---
icon: lucide/workflow
title: Use cases
description: Air-gapped two-way synchronization via an encrypted portable drive and incremental backups mirrored across multiple offsite drives.
---

# Use cases

Bitferry is built around position-independent volumes and encrypted task routes, making offline ("air-gapped") synchronization and multi-offsite backup workflows practical without manual scripting or cloud dependencies.

* Maintain an update-only files copy in a separate location on the same site
* Maintain offline, client-side encrypted two-way file synchronization between two offsites
* Maintain an incremental backup on a portable medium with multiple offsite copies of the repository

## 1. Air-gapped two-way sync via a portable drive carrying encrypted data

Keep two disconnected computers (**Site A** and **Site B**) in two-way sync using a portable drive (USB flash, external SSD, whatever) as a physical "ferry" which is used as both an extra copy of the data and a means of data propagation. Neither computer ever connects to the internet or a cloud server, and the portable drive holds encrypted data and encrypted filenames only—decryption keys and sync state stay on the host machines.

```mermaid
flowchart LR
    subgraph A["Site A (air-gapped)"]
        direction TB
        A_DATA["Plaintext files<br>/data"]
        A_KEY["Keyring / local vault<br>& bisync state"]
        A_DATA -.- A_KEY
    end

    subgraph B["Site B (air-gapped)"]
        direction TB
        B_DATA["Plaintext files<br>/data"]
        B_KEY["Keyring / local vault<br>& bisync state"]
        B_DATA -.- B_KEY
    end

    subgraph F["Portable ferry drive"]
        F_CRYPT["Encrypted Rclone crypt<br>:ferry:sync<br>(ciphertext only, no keys)"]
    end

    A_DATA <-- "equalize <br>(Rclone)" --> F_CRYPT
    B_DATA <-- "equalize <br>(Rclone)" --> F_CRYPT
```

### How it works in practice

1. **Initialize volumes on Site A and the ferry drive:**

    ```shell
    bitferry create volume /data
    bitferry create volume /mnt/ferry
    ```

2. **Create an encrypted two-way `equalize` task on Site A:**

    The `-e` flag encrypts files and filenames written to the portable drive while keeping the password vault and the `bisync` baseline state on the unencrypted `/data` volume.

    ```shell
    bitferry create task equalize -e /data /mnt/ferry/sync
    bitferry execute -v
    ```

3. **Carry the drive offline to Site B** (even if it mounts under a different path like `/media/usb` or a Windows drive letter like `E:\`). Initialize Site B's local volume and create the matching decrypting task with the same password:

    ```shell
    bitferry create volume /data
    bitferry create task equalize -d /media/usb/sync /data
    bitferry execute -v
    ```

    Bitferry verifies the password against the existing encrypted files on the portable drive before committing the task, and keeps Site B's vault and `bisync` state locally on Site B.

4. **Ongoing ferry runs:** Whenever you plug the drive into either computer, run `bitferry execute` (or click execute in the GUI). Each host automatically sees only its own intact task, reconciles creations, edits, and deletions in both directions, and leaves no keys or plaintext filenames on the portable drive.

!!! note "Lost or seized ferry drive"
    If the portable drive is lost in transit, anyone inspecting it sees only Rclone encrypted data and filenames in case the encryption is enabled. Because the vault lives on the unencrypted host volumes (or in each OS keyring), no keys travel on the drive.
    The same applies to the Restic backups which are always encrypted.

---

## 2. Backup to a portable drive with multiple offsite mirrors

Maintain a deduplicated, encrypted incremental [Restic](https://restic.net) backup on a portable drive, and mirror that repository onto multiple separate offsite drives stored in different physical locations (*Ein Backup ist kein Backup*, mind you).

```mermaid
flowchart TB
    subgraph P["Primary workstation"]
        direction LR
        P_DATA["Source files<br>/data"]
        P_KEY["Keyring / local vault<br>(repository password)"]
        P_DATA -.- P_KEY
    end

    subgraph U["Portable backup drive"]
        U_REPO["Encrypted Restic repo<br>:usb:repo (snapshots & retention)"]
    end

    subgraph O1["Offsite Mirror 1 (home safe)"]
        M1_REPO["Exact repo mirror<br>:offsite1:repo"]
    end

    subgraph O2["Offsite Mirror 2 (office / vault)"]
        M2_REPO["Exact repo mirror<br>:offsite2:repo"]
    end

    P_DATA -- "backup (Restic)" --> U_REPO
    U_REPO -- "replicate (Rclone)" --> M1_REPO
    U_REPO -- "replicate (Rclone)" --> M2_REPO
```

### How it works in practice

1. **Create volumes and the primary incremental backup task:**

    ```shell
    bitferry create volume /data
    bitferry create volume /mnt/backup-usb
    bitferry create task backup /data /mnt/backup-usb/repo
    bitferry execute -v
    ```

    Bitferry initializes an encrypted Restic repository on `/mnt/backup-usb/repo` while storing the repository password in the OS keyring or in `/data`'s local vault.

2. **Attach each offsite mirror drive and create a `replicate` task:**

    Because the Restic repository is already encrypted at rest, mirroring it to offsite drives uses one-way `replicate` without extra encryption layers—keeping snapshot history, retention, and pruning identical across every copy:

    ```shell
    bitferry create volume /mnt/offsite-1
    bitferry create task replicate /mnt/backup-usb/repo /mnt/offsite-1/repo
    ```

    Repeat for a second offsite drive (`/mnt/offsite-2`):

    ```shell
    bitferry create volume /mnt/offsite-2
    bitferry create task replicate /mnt/backup-usb/repo /mnt/offsite-2/repo
    ```

3. **Routine backups, maintenance, and partial availability:**
   - **At the workstation:** Plug in the portable backup drive and run `bitferry execute` to append a new incremental snapshot. Periodically run `bitferry serve` to check repository integrity, apply retention policies, and prune obsolete data.
   - **When rotating offsite mirrors:** Plug in the portable backup drive alongside whichever offsite mirror is currently on hand and run `bitferry execute`. Bitferry executes only the tasks whose volumes are mounted and safely skips unplugged offsite drives.
   - **Restoring from any mirror:** If the primary workstation and the portable drive are both lost, any surviving offsite mirror holds a complete, self-contained encrypted Restic repository that can be restored with `bitferry create task restore` (or directly with standalone `restic`).

## Where to go from here

* [Quick start](get-started.md) — walk through your first setup in the GUI or CLI
* [Task operations](tasks.md) — compare `copy`, `update`, `replicate`, `equalize`, `backup`, and `restore`
* [How it works](why-bitferry.md#how-it-works) — understand volumes, tags, and encryption vaults
