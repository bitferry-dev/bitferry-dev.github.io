---
icon: lucide/package-plus
description: Install Bitferry on Linux, Windows, macOS, or from the platform-neutral portable archives.
---

# Installation

Bitferry releases binary [packages](https://github.com/bitferry-dev/bitferry/releases/latest) for a number of platforms. The primary development platforms are `linux-x64` and `windows-x64` for which the extensive manual testing is performed on a regular basis. The rest (notably macOS) are still built but not tested beyond the automatic smoke tests on CI builds.

=== ":material-linux: Linux"

    The Linux distributions `bitferry-*-linux-*.AppImage` are released in the [AppImage](https://appimage.org/) format.
    The packages are completely self-contained: they bundle the required Java(FX) runtimes as well as Rclone and Restic executables.

    Once downloaded the AppImage files require execution privileges to be usable

    ```shell
    chmod +x bitferry-*-linux-*.AppImage
    ```

    After making file executable the AppImage can be used as both command line and graphical application.
    The GUI is invoked by `*.AppImage -g` or `*.AppImage --gui`; other command line options route to the CLI.

    ```shell
    ./*.AppImage -Vv
    ```

    For the Linux distributions complying to the [FreeDesktop's XDG](https://specifications.freedesktop.org/basedir) specifications the per user installation is possible

    ```shell
    ./*.AppImage --install
    ```

    which copies the AppImage into a predefined location, creates a desktop shortcut and arranges the PATH for CLI executable lookup.

    Conversely, the uninstallation is also possible

    ```shell
    ./*.AppImage --uninstall
    ```

    !!! warning "Linux FUSE issue"
        Certain modern Linux distributions (notably Ubuntu) ship the incompatible FUSE driver prerequisite: AppImage requires FUSE-2 whereas such systems have FUSE-3 installed by default precluding intended operation of AppImage applications.
        Consult the distribution documentation on how to enable the FUSE-2 support.

        If it is not an option, Bitferry can still be run from unpacked file tree. Unpack the AppImage payload

        ```shell
        ./*.AppImage --appimage-extract
        ```

        to the `squashfs-root` directory and start the driver with the above command line options

        ```shell
        squashfs-root/AppRun -Vv
        ```

        The extracted package retains the relocatability of the original AppImage.

=== ":material-microsoft-windows: Windows"

    Download and run the Windows MSI installer package `bitferry-*-windows-x64.msi`.
    This installs or upgrades the already installed Bitferry per-user installation.
    The package is completely self-contained: it bundles the required Java(FX) runtimes as well as Rclone and Restic executables.

    The command-line frontend `bitferry` and graphical frontend `bitferry-gui` are reachable through PATH.
    The GUI shortcut is additionally installed into the Windows menu.

    The smoke test of the CLI can be performed with

    ```powershell
    bitferry -Vv
    ```

=== ":material-apple: macOS"

    Download the macOS DMG image `bitferry-*-macos-*.dmg` and install Bitferry from it in a usual way.

    !!! note "Gatekeeper & unsigned application"
        The Bitferry applications are not digitally signed and hence might require approval through Privacy & Security or Terminal.

=== ":material-package-variant-closed: Archive"

    The supplementary `.tar.gz` and `.zip` archives contain platform-neutral JARs & startup scripts.
    In order to run Bitferry from them the platform-specific Java 25+ & JavaFX 27+ runtimes as well as Rclone and Restic executables are required (the rest 3rd party dependencies are bundled).

    _These archives are primarily intended for distribution packagers._
