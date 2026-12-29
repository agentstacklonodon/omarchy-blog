---
title: What Omarchy is, and why people are suddenly excited about it
description: Omarchy is DHH's omakase Linux desktop — Arch, Hyprland, and Quickshell, with defaults that look finished and a system you can still reshape.
pubDate: 2026-12-12
tags:
  - Omarchy
  - Hyprland
  - Linux
category: Orientation
---

Omarchy is easy to misread from a screenshot. The windows tile. The bar is thin. The terminal is never far away. It looks like the sort of Linux setup someone spent a winter assembling, and then it turns out the installer can finish in a couple of minutes. That combination — a desktop with taste, and a path that does not begin with a weekend of decisions — is why the project has travelled so far beyond the usual Arch circles.

This note is the orientation I wish I had before the first install. It sticks to what the project itself says, on [omarchy.org](https://omarchy.org) and in the [Omarchy manual](https://omarchy.org/manual/).

## An omakase desktop, not a blank Arch install

The name is the clue. *Oma* is for omakase: chef's choice. David Heinemeier Hansson, who created Omarchy, describes the bargain plainly. Linux used to be a chore to set up, difficult to debug, and full of confusing upfront choices. Omarchy answers that with a fast installation, strong defaults, and a finished desktop. You can still change everything. The point is that you do not have to, on day one.

The manual is just as direct about the ingredients. Omarchy is an omakase Linux distribution based on Arch, the tiling window manager Hyprland, and the desktop construction kit Quickshell. It ships with the things a modern computer user needs to be productive immediately: a browser, an editor, office tools, notes, and a pile of smaller utilities. The claim is not that every package on earth is present. The claim is that the set is chosen, and that the pieces are meant to work together.

That is a different product from "Arch, plus a wiki page." A blank Arch install asks you to pick a bootloader, a filesystem layout, a desktop, a terminal, a bar, fonts, and a hundred smaller defaults. Omarchy makes those choices, writes them down as ordinary config, and hands you a machine that already looks like someone lives there.

## What you actually sit in front of

The first screen is not a pile of desktop icons. The manual's navigation chapter says the quiet part out loud: everything in Omarchy happens via the keyboard. You can click the dock, or the Omarchy logo in the top bar, but the fast path is `Super + Space`. That opens the Omarchy menu, which launches apps, changes settings, installs software, and reaches almost everything else.

`Super` is the Windows key on a PC keyboard, and the Command key on a Mac keyboard. Nearly every hotkey hangs off it. The terminal is `Super + Return`. The browser is `Super + Shift + Return`. If you forget a binding, `Super + K` shows the list. That one shortcut is the one the "coming from Mac or Windows" chapter says you actually have to memorise.

> **Remember.** `Super + K` is the binding to learn first. The rest of the map can be looked up from there.

The same controls are available from a terminal, which is useful once you start changing the machine rather than only using it:

```bash
omarchy              # list the command groups
omarchy theme list   # the themes currently available
omarchy update       # update Omarchy and system packages
```

Windows do not pile up. Open one window and it takes the workspace. Open a second and they split. You move focus with `Super` and an arrow, send a window to another workspace with `Super + Shift` and a number, and close it with `Super + W` or `Super + Q`. The default layout is dwindle, which keeps every window on the workspace visible. A workspace can also be floating, like a traditional desktop, or scrolling, with windows lined up past the edge of the screen. `Super + L` cycles those layouts for the workspace you are on.

The look is part of the product, not a theme pack you hunt down later. A theme restyles the desktop, the terminal, Neovim, the activity screen, supported Chromium browsers, and the Omarchy shell: top bar, menu, notifications, on-screen display, and lock screen. As of the current themes chapter, Omarchy ships twenty-three of them, from Tokyo Night and Catppuccin to Flexoki Light, White, and Starship.

## Why the excitement is not only aesthetic

Plenty of Linux desktops can be made beautiful. The current wave of interest is about the rest of the machine.

Installation is the first surprise. The project says a typical machine is up in less than two minutes, and the fastest ones in seconds. You write an ISO to a USB stick, answer a short set of questions, and choose a full-disk install or a free-space install beside another operating system. The install is always encrypted. There is also a live session: on the installer's welcome screen, `Space` tries the full desktop without touching the disks.

The second surprise is that the system is meant to be edited. Config lives in plain files under `~/.config`. The Omarchy menu can drop you into the important ones and restart whatever needs restarting when you close the editor. The `omarchy` command exposes the same controls from a terminal, which matters if you want a script — or an agent — to do the work with you.

That last point is now part of the official pitch. The site calls Omarchy the malleable OS for the age of agents. On first boot it invites you to set up a default agent. A crash notification can hand the problem to that agent. Themes, plugins, and small tools are things you can ask for, try, and share. Whether or not you want an agent in the loop, the underlying design helps either way: a system made of text files is a system a person, or a tool, can inspect.

There is also a practical escape hatch for people who are not ready to leave every Windows or Mac habit behind. Omarchy can run a Windows 11 virtual machine for Office and other Windows-only work apps. The manual is clear about the limit: that setup has no GPU acceleration or passthrough, so it is for documents and work apps, not for gaming. Gaming itself is a separate story, with Steam, RetroArch, and other launchers available from the Omarchy menus once you want them.

## Who it is for, and who should wait

Omarchy is a good fit if you want a keyboard-first desktop, you are willing to learn a handful of bindings, and you like the idea that settings are files. It is also a reasonable fit if you have bounced off Linux before because the first hour was a catalogue of choices. The defaults are opinionated on purpose.

It is a poorer fit if you need a desktop that behaves like Windows or macOS on day one, or if you cannot spare a machine — or a dual-boot — for the experiment. The manual does not pretend the tiling model is instant. "It takes a little while to get used to navigating your desktop like this," it says, "but once you do, it'll be hard to go back."

Hardware matters too. Current ISOs cover x86 PCs, a set of ARM machines including the Raspberry Pi 4 and certain NVIDIA Spark systems, and Snapdragon laptops. Apple Silicon is a different installer, run from macOS, and it is on its own version line. Check [omarchy.org](https://omarchy.org) for the build that matches the computer in front of you, rather than assuming one ISO fits every machine.

## Where to read next

If this is the first time the name has made sense, the next useful pages are the official ones:

- [Getting started](https://omarchy.org/manual/getting-started/) for the installer, encryption, and the live session
- [Navigation](https://omarchy.org/manual/navigation/) for the first hour with windows and workspaces
- [Hotkeys](https://omarchy.org/manual/hotkeys/) for the full map
- [Themes](https://omarchy.org/manual/themes/) and [Dotfiles](https://omarchy.org/manual/dotfiles/) for making the machine yours

The source lives at [github.com/omacom/omarchy](https://github.com/omacom/omarchy). Older links to `basecamp/omarchy` now resolve to that repository. The manual in that repository is the authoritative source for the chapters published on the site.

Omarchy is not magic, and it is not finished in the sense that a locked-down consumer OS is finished. It is a chosen set of defaults on top of a system you are allowed to open. That is the part people are responding to: a Linux desktop that looks decided, installs quickly, and still expects you to become the sort of person who can change it.
