---
title: The best Omarchy plugins from the second plugin competition
description: The ten plugins the community voted into the second Omarchy plugin competition, and which of them are actually useful on an ordinary day.
pubDate: 2026-12-27
tags:
  - Omarchy
  - Plugins
  - Workflow
category: Customising
---

Omarchy already has a menu, a bar, and a lock screen. The interesting plugins are the ones that change a daily habit rather than adding another panel you open once. The second plugin competition is a decent map of what people actually wanted. The community did the judging: [575 votes on 100 plugins](https://contest.omarchy.org/plugins-2026-autumn/), one vote per person, with voting closed on 27 November 2026. The [winners’ note](https://omarchy.org/news/2026/12/the-second-plugin-competition-winners/) says the top ten share $10,000.

This is not a claim that I have lived with all ten. I checked the official results, the contest vote counts, and each project’s own install notes. A plugin runs as unsandboxed code inside the Omarchy shell. The [Shell Plugins](https://omarchy.org/manual/shell-plugins/) chapter says that plainly, and `omarchy plugin add` shows the repository and asks you to confirm. Read the code, or at least the README, before you enable anything here.

> **Plugins are not sandboxed.** Only add a repository you are willing to run as your user. The shell’s third-party interface is limited, but the process still has what your account can reach.

## How a plugin gets onto the machine

A third-party plugin is a git repository with a `manifest.json` at its root. The usual install is:

```bash
omarchy plugin add https://github.com/example/plugin.git --enable
```

Without `--enable`, the command asks whether to turn it on, so you can read the checkout first. Updates are a fast-forward pull, and the command shows the diff before it applies. Removal disables the plugin and then deletes a git checkout. Built-in plugins live under the Omarchy package. Your own plugins live in `~/.config/omarchy/plugins/`.

The contest ranking is a popularity result, not a review score. Station took 121 of the 575 votes. Tenth place, Lock Screen Explorer, took 11. A small vote count can still be the right tool for one desk. The notes below follow the official order, then say which ones I would actually keep installed.

## The ten winners

**1. [Station](https://github.com/Yakumy/Station), by Yakumy.** 121 votes, $3,000. Station is a multi-monitor manager. Its README says it arranges up to four displays, assigns workspaces, gives each monitor its own bar, and can span one wallpaper across the desk. Layout changes open a short Keep or Revert preview. It is the most useful plugin on this list if you work across more than one screen, and mostly irrelevant if you do not. The project says not to run it beside another monitor manager, or beside a personal `workspaces.lua` that already binds `Super + 1` through `Super + 0`.

```bash
omarchy plugin add https://github.com/Yakumy/Station.git --enable
```

**2. [Glance Face Unlock](https://github.com/ayandexyz/omarchy-glance), by Ayan De.** 88 votes, $1,500. The contest entry is a bar panel for face unlock with liveness detection. The plugin README is careful about the split: the bar widget only talks to the `glanced` daemon, and adding the plugin does not install that daemon. The [project site](https://www.glancelinux.website/) says the liveness checks are meant to defeat a printed photo and a photo on a phone, and that they do not reliably defeat a video of you. It calls Glance a convenience feature, not a security upgrade. I would not treat second place as a reason to put a camera on the unlock path unless you have read that limit and still want it.

**3. [Omalauncher](https://github.com/SimonSchubert/omalauncher-omarchy-plugin), by Simon Schubert.** 46 votes, $1,000. On the desktop this is a bar panel for a board of widgets, plus a store of reviewed widgets and a way to ask an agent for a new one. The widgets are written in OWL and live in `~/.config/omarchy-widgets`. The same store is shared with Omalauncher’s Android app. It is pleasant if you want small live tiles. It is not a replacement for the Omarchy menu.

```bash
omarchy plugin add https://github.com/SimonSchubert/omalauncher-omarchy-plugin.git --enable
```

**4. [omacast](https://github.com/typecraft-dev/oma-cast), by typecraft.** 25 votes, $750. This is the one I would install on a single-monitor machine before any of the decorative winners. It is a Raycast-style launcher for apps and Omarchy actions, running inside the shell. The README says `Super + Space` stays the Omarchy menu, and omacast is meant to open with `Alt + Space` after its own setup step. It searches apps, menu actions, a calculator, and clipboard history, and it can focus a window that is already open instead of starting another copy.

```bash
omarchy plugin add https://github.com/typecraft-dev/oma-cast --enable
```

The README then links the `omacast` command and runs `omacast setup hyprland`, which lists the Hyprland changes and asks before it writes them. Read that prompt. Do not assume `Alt + Space` exists until setup has run.

**5. [Omastorm](https://github.com/wesleygrimes/omastorm), by Wes Grimes.** 22 votes, $700. Live weather radar in the bar: NOAA NEXRAD and the MRMS mosaic for the United States, and the EUMETNET OPERA mosaic for Europe. The project is explicit that coverage depends on radar range, and that a city appearing in search does not guarantee radar data. For someone in the UK, the useful claim is the European mosaic, not the American station view. It is a daily tool only if you actually look at rain before you leave the house.

```bash
omarchy plugin add https://github.com/wesleygrimes/omastorm.git --enable
```

**6. [Plume](https://github.com/qempexe/omarchy-plume), by qempexe.** 20 votes, $650. Plume designs a cursor and draws matching cursors for the hand, the text beam, the busy state, and the resize arrows. It can also draw trails and halos on a layer that takes no clicks. This is the delightful-unnecessary end of the contest. Install it if the pointer is part of how you like the desk to feel. Skip it if you want the competition’s practical half.

```bash
omarchy plugin add https://github.com/qempexe/omarchy-plume.git --enable
```

**7. [Infomarchy](https://github.com/nixfred/infomarchy), by Fred Nix and Larry.** 17 votes, $650. The wallpaper becomes a live desk: cards for running agents, usage meters, repository activity, and machine stats. The project says agents are detected from the process list, with no agent-side hooks. It needs `bun`, which the project says Omarchy does not ship. After you add the shortcuts the README documents, `Super + I` hides the cards if you want the wallpaper back. This earns its place on a machine that runs several coding agents at once. On a quiet laptop it is a dashboard looking for work.

```bash
sudo pacman -S --needed bun
omarchy plugin add https://github.com/nixfred/infomarchy.git --enable
```

**8. [Local AI](https://github.com/0xSero/omarchy-local-ai), by 0xSero.** 14 votes, $600. At contest time the official description was a plugin that picks a model tested on your GPU or CPU, starts it, and opens a coding agent on it. The project has since changed shape. The current README says the plugin is a bar panel for the separate Local AI app, and that the plugin itself installs nothing. Omarchy 4.6 also ships its own local-model flow in the agents panel, which is the route I would try first on a current machine. The plugin is still the contest winner. Adding it is still one command. Running a model now needs the separate Local AI app, and Omarchy 4.6 already has its own local-model flow.

**9. [omalt-tab](https://github.com/Codesmith28/omalt-tab), by Sarthak Siddhpura.** 12 votes, $600. An Alt+Tab switcher with home-row workspace jumps and miniature workspace previews. The project describes focus as atomic: cycling does not move focus until you release Alt or press Enter. That is a real improvement if you miss a conventional window switcher. Omarchy’s own model is workspaces and `Super` plus arrows, so this is optional rather than missing. The README lists `omarchy plugin add https://github.com/codesmith28/omalt-tab.git --enable`, and it also labels that native plugin-manager install as upcoming. It asks you to load the plugin’s keybindings from `bindings.lua`. Read the repository on the day you install, and do not assume the hotkey is wired until that loader is in place.

**10. [Lock Screen Explorer](https://github.com/SirJul1337/omarchy-lock-explorer), by SirJul1337.** 11 votes, $550. Lock screen designs, a picker, and a designer for your own layout. It replaces the built-in lock service, and the README says going back is not always automatic. Unlock can use a password, a security key, a fingerprint, or a face, depending on what you have set up. This is worth installing if the stock lock screen bothers you every time the machine sleeps. It is not worth installing just because it placed.

```bash
omarchy plugin add https://github.com/SirJul1337/omarchy-lock-explorer.git --enable
omarchy-shell lock explore
```

## Which ones are useful day to day

If I were setting up one machine after reading the results, I would separate the list into three piles.

The daily pile is small. **omacast** helps if you want one search for apps and Omarchy actions. **Station** helps if the desk has two or more monitors. **Omastorm** helps if weather radar is part of the day, with the coverage caveat above. Those three change what you do with the keyboard or the bar.

The situational pile is **Infomarchy**, if several agents are running and you want them on the wallpaper, and **omalt-tab**, if Alt+Tab is a habit you are not ready to drop. **Local AI** belongs here only if you specifically want that app’s panel. On Omarchy 4.6, start with the built-in local models before adding another model manager.

The optional pile is **Plume**, **Omalauncher**, and **Lock Screen Explorer**. They are well placed because people liked them, not because the desktop is incomplete without them. **Glance** is the one I would slow down on. Face unlock with a webcam is a convenience, the project says so itself, and the plugin is only the panel. The daemon, the camera, and the lock screen wiring are a separate decision.

## What the vote does not tell you

The winners’ note does not publish a security review, and a contest place is not one. Plugins also keep moving after the vote. Station’s December releases say it follows Omarchy’s stable channel only. The current Local AI README says the panel is a window onto a separate app. Check the repository on the day you install, not the contest page alone.

The competition is also not the whole catalogue. [omarchy.org](https://omarchy.org) says thousands of community plugins are available, and [plugins.omarchy.org](https://plugins.omarchy.org) is the marketplace the manual points to. The second competition is a short list of what 575 people voted for. That is a good starting shelf. It is not a ranking of what your machine needs.

If you only remember one rule from the manual, remember the confirmation prompt. A plugin that wins a vote still runs as you.
