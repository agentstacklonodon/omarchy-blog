---
title: Installing Omarchy, step by step
description: A careful walk through the current Omarchy installer — which image to download, what to change in firmware, full-disk versus dual boot, and what to do on first boot.
pubDate: 2026-12-18
tags:
  - Omarchy
  - Install
  - Dual boot
category: Setup
---

Installing Omarchy is short. Preparing for it is the part worth doing slowly. A full-disk install wipes the drive you select, every install is encrypted, and a Bluetooth keyboard cannot type the disk password at boot. None of that is hidden in the manual. It is just easy to skim when the download page promises a finished desktop in a couple of minutes.

This walkthrough follows the official [Getting Started](https://omarchy.org/manual/getting-started/) and [Dual Boot Install](https://omarchy.org/manual/dual-boot-install/) chapters, checked against [omarchy.org](https://omarchy.org) in late December 2026. Omarchy moves quickly. If a version number or a menu label has changed, trust the live site.

> **Before you confirm a disk.** A full-disk install wipes the drive you select, and every install is encrypted. Read the getting-started chapter before you continue.

## 1. Decide which computer this is for

Omarchy is not one download. Pick the image for the machine:

- **x86** for PCs with an Intel or AMD processor. This is the usual laptop or desktop case.
- **ARM** for the NVIDIA DGX Spark, RTX Spark laptops from ASUS and Dell, and the Raspberry Pi 4.
- **Snapdragon** for laptops with a Qualcomm Snapdragon processor. The site lists machines such as the ASUS Zenbook A14 and A16, the Lenovo Yoga Slim 7x, and Surface Laptop models, and asks you to check your machine.
- **Apple Silicon** is separate. On M1, M2, M3, and Neo Macs, the Omarchy M installer runs from macOS. There is no ISO and no USB stick. That installer has its own version number, currently on a different line from the PC ISOs.

At the time of writing, the site lists Omarchy 4.6.3 for the x86, ARM, and Snapdragon ISOs, and Omarchy M 2.4.2 for Apple Silicon. Download from [omarchy.org](https://omarchy.org), and check the published SHA-256 if you want to verify the file. In mainland China, the manual says to use the China edition's ISOs from [omarchy.cn](https://omarchy.cn) instead.

If you are not ready to install, the PC installer can run a live session, and the site also offers ways to try Omarchy from a Mac, from Windows, or in a browser.

## 2. Back up, then choose full disk or free space

A full-disk install takes over the entire drive. The manual is blunt: it will wipe the selected drive, so take a backup before using an existing one.

A free-space install puts Omarchy in unallocated space. That is how you dual boot beside Windows or another OS. The Omarchy partition is still encrypted with LUKS. Free space has to exist before you start. On Windows, turn BitLocker off first — suspending it is not enough — then shrink the volume in Disk Management. The space you free is the size of the future Omarchy install, including its boot partition.

The installer stops if the disk still uses BitLocker. Wait until decryption has finished before you shrink anything.

## 3. Write the ISO, and use the right keyboard

Put the ISO on a USB stick. The manual's suggestions are Rufus on Windows, balenaEtcher on a Mac, or caligula on Linux. The stick will be overwritten.

Have a wired keyboard, or one with a 2.4 GHz dongle, ready for the machine you are installing. Full-disk encryption will not accept the boot password from a Bluetooth keyboard, in the same way a Bluetooth keyboard often cannot enter firmware setup. You can pair Bluetooth later. You cannot use it to unlock the disk on the way in.

## 4. Firmware: Secure Boot off for the stick, TPM left on

Omarchy supports Secure Boot, and you set it up after Omarchy is installed. The USB stick itself cannot start with Secure Boot on yet. Turn Secure Boot off in UEFI settings before you boot the stick, and leave TPM 2.0 on.

That TPM detail is easy to get wrong if you are following an older guide. Current getting-started notes say to leave TPM on. Older releases asked for it to be turned off. Follow the manual that matches the ISO you downloaded.

The exact firmware screens differ by manufacturer. Look for Secure Boot under Security or Boot, disable it, save, and use the boot menu — often F11 or F12 — to start from the USB stick.

## 5. Try it, or answer the questions

On the installer's welcome screen, `Space` tries the full Omarchy desktop without touching your disks. Hardware and drivers are set up for the session, so you can test Wi-Fi, sound, themes, and apps for real. Nothing is installed until you leave that path and continue.

If you are setting the machine up for someone else, do not answer their personal questions for them. The manual says to press `Ctrl + C` on the first installer screen, the keyboard selection. Omarchy then offers to prepare the machine for another owner. The system installs, and keyboard layout, username, and password wait until that person boots it for the first time. The drive is still encrypted, and the password they choose becomes the encryption password too.

Otherwise, answer the configuration questions, confirm them, and select a drive. For a dual boot, choose the free-space install after you select the disk, so the installer does not wipe the whole drive. Then wait. The manual says the install can finish in under a minute on the fastest modern machines, and should not take more than about five minutes even on an older computer.

There is also an unattended path, where the ISO installs from configuration handed to it on a second drive. That is for VMs and fleets, not for a first personal install. The chapter is [Unattended Installs](https://omarchy.org/manual/unattended-installs/).

## 6. First boot

After the install, reboot and remove the USB stick when the machine is no longer starting from it. You will need the disk password. Use the wired or dongle keyboard.

A few first-boot facts from the manual are worth knowing before you start rearranging things:

- The desktop is keyboard-first. `Super + Space` opens the Omarchy menu. `Super + Return` opens a terminal. `Super + K` lists hotkeys.
- Encryption is the default, and the manual treats it as the responsible choice for any computer that can be lost or stolen. For a machine that must boot with nobody there to type the password, such as a remote machine, the getting-started chapter points to passwordless login instead.
- Language can be changed later. Omarchy speaks a large set of languages, English by default. Use Setup > Region > Language in the Omarchy menu, or `omarchy language <code>`. `omarchy language list` shows the codes.
- If you dual boot, learn how your boot menu shows Windows. These commands are the ones the dual-boot chapter names:

```bash
omarchy-boot-backend   # systemd-boot or limine
limine-scan            # add Windows to a Limine menu
omarchy windows key    # print the firmware Windows key, if this machine has one
```

On systemd-boot, Windows should appear by itself; if the menu does not appear, hold `Space` while the computer starts. On Limine, `limine-scan` adds Windows, and any key opens the menu as Limine starts.

If the computer shipped with Windows, the product key is stored in firmware. `omarchy windows key` prints it, which matters if you ever reinstall Windows on that machine.

## 7. Update the Omarchy way

Once you are in, do not treat this like a stock Arch box and run `pacman -Syu` out of habit. Omarchy and your packages are updated with Update > Omarchy in the Omarchy menu, or from a terminal:

```bash
omarchy update
omarchy channel current
```

The first command updates Omarchy and system packages. The second tells you which release channel the machine is on. That path updates Omarchy, runs pending migrations, and updates system packages. A direct system upgrade skips the snapshot, migrations, and configuration updates that belong with it, which is why Omarchy stops a plain `pacman -Syu` and points you back to `omarchy update`.

New installations start on the stable channel, except on Apple Silicon, where new installs start on edge and you can pick stable under Update > Channel. Stable tracks official releases and an Omarchy Arch mirror that runs about a month behind, so incompatibilities can be caught before they land on everyone. Edge, RC, and dev exist for people who want to help test, or who are working on Omarchy itself. The [Updates](https://omarchy.org/manual/updates/) chapter is the one to read before you change channel.

If an update goes wrong, Omarchy takes snapshots. On new installs, System > Snapshots in the menu, or holding `Space` while the machine starts, is the way back to the snapshot from before the update.

## 8. Where to get unstuck

The official help channel named in the manual is `#omarchy-help` on the community Discord. For a broken config rather than a broken install, Update > Config in the menu, or `omarchy reinstall configs`, resets configuration to the defaults. A full `omarchy reinstall` is heavier: it reinstalls default packages and resets configuration, and it overwrites your changes to the Omarchy defaults.

The install itself is the short part. Choose the right image, the right disk, and a keyboard that can unlock the machine, then let the installer be as quick as the project says it is.
