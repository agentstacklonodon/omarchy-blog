---
title: "Omarchy on Apple Silicon: which Macs work now"
description: Which Macs the official Omarchy installer supports, how that differs from the Aurora beta, and what still does not work if you want to install Omarchy on a Mac.
pubDate: 2026-12-26
tags:
  - Omarchy
  - Apple Silicon
  - Install
category: Setup
---

If you want to install Omarchy on a Mac, the first question is not which ISO to download. Apple Silicon Macs do not use the USB installer at all. The official route is a macOS app that puts Omarchy beside the macOS you already have. A separate project, Aurora Silicon, is running a public beta that reaches further up the chip list. Those two paths are easy to mix up, and mixing them up is how people end up on a Mac the official installer will refuse.

This note follows the [Mac support](https://omarchy.org/manual/mac-support/) chapter, the download list on [omarchy.org](https://omarchy.org), the [Omarchy 4.6 release notes](https://omarchy.org/news/2026/12/omarchy-4-6/), and Aurora’s own [beta announcement](https://aurorasilicon.org/blog/aurora-beta/) and [installer notes](https://github.com/aurora-silicon/aurora-installer/releases/tag/v0.2.0-beta.4.1). I have not installed either path on a Mac for this piece. Where a model is missing from the official table, I leave it out rather than guess.

## Two installers, and they are no longer the same app

Omarchy for Apple Silicon is the official Omacom route. The manual says it first shipped with Omarchy 4.5, installs next to macOS, and lets you choose between the two when the Mac starts. The site currently lists that installer as Omarchy M 2.4.2, for M1, M2, M3, and Neo Macs. You get it with Homebrew, or by downloading the installer from the site:

```sh
brew install omacom/mac/omarchy
```

Aurora Silicon is the independent project underneath a lot of this work. DHH’s [sponsorship note](https://omarchy.org/news/2026/11/omacom-foundation-to-sponsor-aurora-silicon/) says Aurora works on the kernel, the graphics drivers, and the boot chain, and that Omarchy is its flagship distribution. Aurora’s [beta post](https://aurorasilicon.org/blog/aurora-beta/), published on 22 December 2026, says the beta runs on most Macs with M1 through M6 chips and on the MacBook Neo, and that it needs macOS 27.2 or later.

The split that matters for a new install is in Aurora’s installer notes. [Beta 4](https://github.com/aurora-silicon/aurora-installer/releases/tag/v0.2.0-beta.4), and the later [Beta 4.1](https://github.com/aurora-silicon/aurora-installer/releases/tag/v0.2.0-beta.4.1) installer, say Omarchy now has its own installer. The Aurora app’s Omarchy tile opens omarchy.org and no longer installs Omarchy itself. If you already installed Omarchy with the Aurora app, those notes say the install keeps getting updates and can still be removed there. For a new Omarchy install, start from omarchy.org, not from the Aurora app.

> **Check the Mac before you shrink anything.** The official installer checks the machine before it changes the disk. A backup still comes first: the install resizes the macOS partition, and the Omarchy disk is encrypted with a password that has no recovery key.

## Which Macs the official installer supports

The manual’s table is the list to trust for the official installer. M4 and newer Macs are not supported yet. The same chapter says M4 support is in testing on the edge channel and comes next.

| Mac | Official chips |
| --- | --- |
| MacBook Air | M1, M2, M3 |
| MacBook Pro | M1, M1 Pro, M1 Max, M2, M2 Pro, M2 Max, M3, M3 Pro, M3 Max |
| MacBook Neo | A18 Pro |
| Mac mini | M1, M2, M2 Pro |
| Mac Studio | M1 Max, M1 Ultra, M2 Max, M2 Ultra |
| iMac | M1, M3 |
| Mac Pro | M2 Ultra |

A few gaps in that table are worth reading as gaps, not as hidden support. There is no M2 iMac, no M3 Mac mini, and no M3 Mac Studio on the official list. If your Mac is not in the table, the installer is supposed to stop before it changes anything. On any Apple Silicon Mac, including M4 and newer, the manual says you can still run Omarchy in a virtual machine with Try Omarchy. That is a taste of the desktop, not a native install.

The official requirements are narrower than Aurora’s beta requirements. You need macOS 15 Sequoia or later, an administrator account, free disk space, a backup, power, and an internet connection. The install downloads several gigabytes. There is no ISO and no USB stick.

## What the official install actually does

The installer checks the Mac, shows the plan, and makes room by shrinking the macOS partition. macOS stays on the disk. When the first stage finishes, the manual says to finish setup in macOS Recovery: shut down, hold the power button until “Loading startup options” appears, choose Omarchy, and follow the steps.

On first boot, Omarchy asks for the password that encrypts its disk. The manual is blunt about the limit: there is no recovery key. If you forget that password, the Omarchy files cannot be recovered. Switching back to macOS later is the same startup-options gesture, not a menu inside either system.

If you are coming from the older Omarchy Mac install, there is no in-place upgrade. The manual’s path is to back up off the Mac, start macOS, install the current installer, remove the old install from Installation > Remove Omarchy, install fresh, and restore files a piece at a time. Removing the old install erases it, and macOS cannot read the Omarchy disk. Do not delete partitions by hand.

## What Omarchy 4.6 says already works

The [4.6 notes](https://omarchy.org/news/2026/12/omarchy-4-6/) are the best official statement of what a supported Apple Silicon Mac should do after that install. They say every M1, M2, and M3 Mac, and the MacBook Neo, is tested with native display and GPU support on by default. Steam and x86 apps run directly, with no virtual machine to start first. Wide-gamut screens such as the Pro Display XDR and the MacBook’s Liquid Retina XDR are meant to show colour as intended. The bar clears the notch on the 14-inch and 16-inch MacBook Pro, and external displays work from the first boot. Touch ID re-arms after a password prompt, in the terminal, in system prompts, and on the login screen. Headset microphones work on supported MacBooks. `btop` shows GPU usage and temperatures.

That is a strong list. It is also a list for the machines the official installer accepts. It is not a promise about an M4 MacBook Air, or about a feature the notes do not mention.

## What still does not work, or is not promised

The official gaps I can point at are specific.

- **M4 and newer are outside the supported installer.** Edge-channel testing is not the same thing as a supported install. Aurora’s Beta 4 notes tell an M4 owner who wants Omarchy to choose Omarchy’s edge version on omarchy.org, and say M5 and M6 are still being added there. The Omarchy manual itself still says M4 and newer are not supported yet.
- **Hibernation is not available on Apple Silicon Macs.** The [system sleep](https://omarchy.org/manual/system-sleep/) chapter says so directly. Ordinary suspend is a separate question, and the Mac chapter only adds that M1 and M2 MacBooks wake from sleep by opening the lid or pressing the power button.
- **Screen recording falls back.** The [screenshots and recording](https://omarchy.org/manual/screenshots-recording/) chapter says `gpu-screen-recorder` does not support Apple Silicon’s GPU, so Omarchy records with `wf-recorder` instead.
- **The MacBook Neo needs a second look.** The official table includes it. Aurora’s 27 December installer notes say a Neo startup problem was fixed for new Aurora installs, and that Omarchy from omarchy.org did not have that fix yet, so Neo owners should wait. If you have a Neo, read both pages on the day you install rather than treating either sentence as permanent.
- **The encryption password has no recovery key.** That is not a missing driver. It is part of the install, and it is easy to skim.

Aurora’s [support records](https://aurorasilicon.org/docs/hardware/) and [device page](https://aurorasilicon.org/devices/) are per machine. An untested feature means nobody has reported it, not that it is broken. Those records describe Aurora builds, which are not automatically the same as the Omarchy M installer on a given day.

## Where the Aurora beta is a different decision

Use Aurora’s beta when the official installer will not take the Mac, and you accept a beta. The beta announcement is clear about the cost: bugs, quirks, regressions, and in rare cases a Mac that has trouble starting Linux. Features may be missing if the Mac is not marked on the validation board. Aurora says it can fully support only the Macs its team has, plus the ones the community helps test.

The beta is also not an Omarchy-only product. The same installer sets up Fedora, Arch Linux ARM, Debian, NixOS, and an Ubuntu-based edition, with GNOME, KDE Plasma, or a minimal shell depending on the distribution. Omarchy is the flagship, with Hyprland. All of them share one kernel, which is why Aurora can talk about Mac hardware once rather than once per distribution.

A few current installer limits are worth knowing even if you only care about Omarchy’s neighbours. Beta 4.1 says new installations are not offered on the Mac mini with M4 Pro until a picture fix lands. The same notes say the MacBook Neo is offered again for Aurora installs, with the Omarchy caveat above. Aurora’s [troubleshooting page](https://aurorasilicon.org/docs/troubleshooting/) still describes model-specific problems, such as a Neo that does not charge from some monitors or docks. That page is labelled for Beta 3, so treat it as a lead and check the notes for the build you are about to install.

[Aurora Omarchy vs macOS on the same M1 Pro](https://www.ovuan.com/aurora-omarchy-vs-macos/) measured one 16-inch M1 Pro MacBook Pro on 26 December 2026. On that machine, macOS was ahead on GPU work and on local models run on the GPU, while CPU token generation was essentially a tie. Developer timings split. The author treats it as one chip and one beta build, not a verdict on every Mac.

## A practical way to choose

If the Mac is in the official table, and it is not a Neo caught by the current startup note, the official installer is the path the Omarchy manual documents. Back up, confirm macOS 15 or later, and install from omarchy.org or Homebrew.

If the Mac is M4 or newer, the official manual says to wait, with edge-channel testing as the only Omarchy-side exception it names. Aurora’s beta is the project that currently claims M4, M5, and M6, and it asks for macOS 27.2 or later. Read the validation board for that exact model before you repartition.

If you only want to see the desktop, Try Omarchy runs it in a virtual machine on any Apple Silicon Mac with macOS 15 or newer, with nothing partitioned.

Intel Macs are a different chapter: the ordinary ISO, a wiped drive, and no dual boot. That is not this install.

The source is [github.com/omacom/omarchy](https://github.com/omacom/omarchy). Older `basecamp/omarchy` links now resolve there. If a model or a version has moved since late December 2026, trust the manual and the installer notes over this summary.
