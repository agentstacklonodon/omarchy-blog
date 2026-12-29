---
title: How to install Omarchy on a Raspberry Pi 5
description: A careful guide to the documented Raspberry Pi 5 setups, including the 4.6.1 live-image fix, and why this is not yet an official Omarchy install.
pubDate: 2026-12-28
tags:
  - Omarchy
  - Raspberry Pi
  - Install
category: Setup
---

People search for how to install Omarchy on a Raspberry Pi 5 because the Pi 4 is on the official list and the Pi 5 is the board sitting on the desk. Those are not the same statement. As of late December 2026, [omarchy.org](https://omarchy.org) and the [Omarchy on…](https://omarchy.org/manual/omarchy-on/) chapter list the Raspberry Pi 4 Model B for the ARM ISO. They do not list the Pi 5. A Pi 5 install is possible in the reports I could verify, and it is still a community path with open issues.

I have not tested this on Pi 5 hardware. What follows is a reading of the public record: the [4.6.1 release](https://github.com/omacom/omarchy/releases/tag/v4.6.1), the later [4.6.2](https://github.com/omacom/omarchy/releases/tag/v4.6.2) and [4.6.3](https://github.com/omacom/omarchy/releases/tag/v4.6.3) notes, the field report in [issue 22876](https://github.com/omacom/omarchy/issues/22876), and the still-open pull request [22893](https://github.com/omacom/omarchy/pull/22893). If a step is only in one person’s report, I say so. If a later release note does not mention the Pi 5, I do not pretend it fixed the board.

> **This is not an official install.** Omarchy’s own hardware list names the Raspberry Pi 4, not the Pi 5. The steps below come from documented setups. They can leave a board that boots to a desktop and still lacks Bluetooth, HDMI sound, or a reliable firmware menu.

## What the official releases actually changed

Omarchy 4.6.1, published on 10 December 2026, includes one Pi 5 line in the release notes: find the Raspberry Pi 5 USB ports, and include `pwrseq-pcie-m2` in the aarch64 live initramfs. That work is credited to hegjon and birkskyum in the ISO repository. It is a live-image fix. It is not a statement that the Pi 5 is supported.

The current ARM image is newer. The site lists Omarchy 4.6.3 for the ARM ISO, and the 4.6.3 release publishes `omarchy-4.6.3-aarch64.iso`. The 4.6.2 notes add `linux-omarchy-dtbs` on aarch64, along with support for other ARM boards. Neither the 4.6.2 notes nor the 4.6.3 notes mention the Raspberry Pi 5. Use the current ISO if you experiment, and check the published SHA-256, but do not read the version number as Pi 5 support.

The official ARM ISO is also aimed at other machines: the NVIDIA DGX Spark and RTX Spark laptops, as well as the Pi 4. A Pi 5 does not boot that ISO the way a PC boots a USB stick. The reports that got as far as the installer used Raspberry Pi UEFI firmware on the card, because the Pi bootloader does not start the ISO by itself.

## The board revision matters

The most detailed public setup is the 8 GB Pi 5 report in issue 22876. That board used the older BCM2712 C1 stepping, revision code `d04170`. The same report says the 2 GB board, and every revision 1.1 board, uses the D0 stepping, and that the two steppings need different device trees. A D0 tree on that C1 board still reached a desktop, Ethernet, and the GPU, while Wi-Fi and Bluetooth failed. The reporter did not have a D0 board, so the D0 half of the boot-partition idea was untested there.

A later comment on the same issue describes a Compute Module 5 laptop with D0 silicon. That machine was not installed from the ISO. It used a hand-built SD image, a custom device tree, and extra modules. It is evidence that D0 hardware can run Omarchy packages. It is not a second copy of the Pi 5 installer path.

Before you copy anyone’s device tree, identify the board. The field report says the revision code distinguishes the steppings, and that the UEFI firmware publishes that code as the DMI product version. Do not assume an 8 GB board and a 2 GB board want the same tree.

## The documented C1 path, in the order the report used

This is the clean install the same reporter repeated on a second card, on 12 and 13 December 2026, with Omarchy 4.6.1. I am describing it so you can see what the working setup required. I am not offering it as a supported procedure.

1. **Put UEFI firmware on the card.** The report used three files on the firmware card: `RPI_EFI.fd`, `config.txt`, and the kernel’s C1 device tree under the name the Pi bootloader already looks for, `bcm2712-rpi-5-b.dtb`. The ISO itself went on a USB stick. An earlier community note in the [ARM discussion](https://github.com/omacom/omarchy/discussions/15702) used a published Pi 5 UEFI build and `os_check=0` in `config.txt` to reach the installer on an edge ISO. That note is a different setup from the later C1 report. Those firmware files are not part of the Omarchy ISO.

2. **Switch the firmware to Device Tree mode.** The firmware’s default is ACPI mode. In ACPI mode, the report says this kernel has no Ethernet and no GPU driver. Device Tree mode is a setting in the firmware menu. The same report also says the menu is unreliable: opening the mode list sometimes ended in an exception, and pressing Escape after a cold power-on sometimes produced a black screen. Starts that left the menu alone were normal in those tests. If the menu freezes, the reporter’s way out was to replace `RPI_EFI.fd`, because the firmware keeps its settings inside that file and a fresh copy returns to ACPI.

3. **Run the installer from the live image.** With the firmware handing over a device tree, the 4.6.1 installer ran on the C1 board: USB keyboard, Ethernet, the card, and the GPU. There was no Wi-Fi in the installer, because the live system had no Broadcom Wi-Fi firmware. The install itself does not need the network.

4. **Expect the installer to erase the firmware files.** The installer takes the whole card. Afterwards the Pi looped with no bootable partition until the firmware files were copied back onto the new EFI partition, next to `EFI/`. This is the step most likely to strand a board. Have another computer ready, and keep a copy of the firmware files before you start the installer.

5. **Put the device tree back, and do not stay in ACPI mode.** After the install, ACPI mode could unlock the disk and still have no Ethernet, Wi-Fi, Bluetooth, or brightness control. The working desktop in the report used Device Tree mode and the kernel’s own tree.

6. **USB at the disk-unlock prompt is a separate fix.** On Device Tree mode, the report says a USB keyboard at the unlock prompt needs early drivers that the stock installed image did not load. That is the subject of pull request 22893. When I checked, that pull request was still open. The 4.6.1 live image finding the USB ports does not mean the installed system will do the same.

## What worked, and what did not

On the reported C1 board, after those extra steps, the machine reached a desktop with a USB keyboard at unlock, Ethernet, Wi-Fi on 2.4 and 5 GHz, HDMI, and Hyprland on the V3D GPU. The first report also got Bluetooth scanning, pairing, and playback, but the later clean-install note says Bluetooth was still missing on a stock install, and points at the packaging issue for the Pi 5 Bluetooth pieces. I would treat Bluetooth as unfinished unless your own install shows otherwise.

Several gaps are still documented:

- **HDMI sound.** With the mainline device tree, the report found no HDMI audio. The missing pieces were described as a mainline kernel gap, not an Omarchy setting.
- **Brightness keys.** The report points at a separate pull request for the permission error behind those keys.
- **Vulkan.** Adding Mesa’s Broadcom Vulkan driver made GTK 4 apps crash at start on that board, because the display buffers ran out of contiguous memory. The report recommends leaving that driver uninstalled on a Pi 5 for now.
- **Graphics memory.** The mainline tree reserved 64 MiB. The reporter thought a monitor above 1080p would probably need more, and had not tested that.
- **Firmware timeouts.** Some boots logged firmware clock timeouts. A later bootloader update made requests faster and did not end the timeouts. This is a rough edge, not a solved one.

The maintainers’ own comments on the issue say they had no Pi 5 available to reproduce the boot, and that device-tree packaging was still waiting on a decision. That was still the state of the issue when I read it. An open compatibility issue is not a hidden support promise.

## A sensible order if you still want to try

Use a spare card. Keep the Pi 4 instructions, or another computer, available for recovery. Download the current ARM ISO from [omarchy.org](https://omarchy.org) and verify the checksum. Read issue 22876 and pull request 22893 before you write anything to the card, because the details that matter are the firmware mode, the board stepping, and the files the installer deletes.

Do not follow a Pi 4 guide and hope. The official Pi 4 note says that board runs from the ARM ISO, with Bluetooth and displays up to 1440p. The Pi 5 reports describe a different boot chain.

If the goal is a small Omarchy machine you can rely on, the documented choice today is the Raspberry Pi 4, or another ARM machine on the official list. If the goal is to help the Pi 5 become that machine, the useful contribution is a careful report on your exact board revision, against the current ISO, saying what you changed and what still failed. That is how the C1 report became usable at all.

The source lives at [github.com/omacom/omarchy](https://github.com/omacom/omarchy). For this board, the issue tracker is currently more informative than the manual, and that is itself the status of Pi 5 support.
