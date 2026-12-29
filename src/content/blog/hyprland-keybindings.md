---
title: Essential Hyprland keybindings and a daily workflow in Omarchy
description: The Super-key map, the three workspace layouts, and a practical daily loop for driving Omarchy without reaching for the mouse.
pubDate: 2026-12-22
tags:
  - Omarchy
  - Hyprland
  - Keybindings
category: Workflow
---

Omarchy's speed is not a secret animation setting. It is a small set of keys, used until they stop feeling like shortcuts and start feeling like the way the desk works. The window manager underneath is Hyprland. The bindings, the menu, and the habits around them are Omarchy's.

This note follows the official [Navigation](https://omarchy.org/manual/navigation/) and [Hotkeys](https://omarchy.org/manual/hotkeys/) chapters. Bindings can change between releases. On the machine itself, `Super + K` is the live list.

> **If you blank.** Press `Super + K`. The list on the machine beats any written note, including this one.

## Learn the planes before the individual keys

`Super` is the centre of the map: the Windows key on a PC, the Command key on a Mac. Omarchy groups hotkeys by modifier, and each group has a job. Once you know the planes, you can often guess where a command lives.

| Plane | Job | Examples |
| --- | --- | --- |
| `Super + key` | The system: windows, workspaces, layouts, core menus | `Super + Space` menu, `Super + W` close, `Super + F` full screen |
| `Super + Shift + key` | Apps | `Super + Shift + B` browser, `Super + Shift + N` editor |
| `Super + Ctrl + key` | Panels and system menus | `Super + Ctrl + A` audio, `Super + Ctrl + N` network |
| `Super + Ctrl + Alt + key` | Quick actions and notices | `Super + Ctrl + Alt + C` screenshot, `Super + Ctrl + Alt + T` time |

Adding `Alt` usually means a variant of the same action, not a different one. `Super + Shift + B` opens the browser. `Super + Shift + Alt + B` opens a private window. `Super + F` goes full screen. `Super + Alt + F` goes full width and keeps the top bar.

A few bindings break the pattern because they are convenient: arrows and Tab with Shift move or reverse, and keys such as Print, Alt + Tab, and Ctrl + Alt + Delete behave the way they do elsewhere. The manual calls those exceptions, not a second system to learn.

## The first ten minutes

Start with an empty workspace, the top bar, and the dock. Then do this, in order:

1. `Super + Space` opens the Omarchy menu. Start typing to filter.
2. `Super + Return` opens a terminal.
3. `Super + Shift + Return` opens a browser. Watch the two windows tile.
4. `Super + J` stacks them, then puts them side by side again.
5. `Super + Shift + Arrow` swaps the focused window with its neighbour.
6. `Super + Arrow` moves focus, and carries on to the next monitor at the edge of the screen.
7. `Super + W` or `Super + Q` closes the focused window.

That loop is the whole tiling idea in miniature. You do not drag windows into halves. You open them, and the layout makes room. If you need a window to float, `Super + T` toggles tiling and floating. A floating window gets a titlebar with buttons to minimise, maximise, tile, and close. `Super + M` minimises to the dock.

`Super + Shift + T` opens the activity monitor, which arrives as a floating window. `Super + Shift + F` opens the file manager. Those two, plus a terminal and a browser, are enough to feel a four-way layout without memorising the rest of the app keys.

## Workspaces are the other half of the workflow

Workspaces are numbered, and they are cheap. `Super + 1` through `Super + 9` jump to a workspace on the focused monitor. `Super + 0` is workspace 10. `Super + Tab` goes to the next workspace, `Super + Shift + Tab` to the previous one, and `Super + Ctrl + Tab` to the one you were on before.

To take a window with you, add Shift: `Super + Shift + 2` moves the focused window to workspace 2 and follows it. `Super + Shift + Alt + 2` moves the window and leaves you where you are.

On more than one monitor, each monitor has its own workspaces 1 through 10. `Super + Shift + Ctrl + Arrows` moves the window to the monitor in that direction. `Super + Shift + Alt + Arrows` moves the whole workspace.

A daily pattern that stays out of the way:

- Workspace 1 for the browser and whatever you are reading
- Workspace 2 for the terminal and the editor
- Workspace 3 for chat, music, or a reference window
- The scratchpad, `Super + S`, for a terminal you want over the current workspace without leaving it

Send windows with `Super + Shift` and the number. Come back with `Super` and the number. The top bar shows the workspaces on the monitor you are using.

## Layouts: dwindle, floating, scrolling

Omarchy's default layout is dwindle. Every window on the workspace stays visible, even if the tiles have to shrink.

`Super + L` changes the current workspace. The manual describes the cycle as floating, then scrolling, then back to dwindle, with `Super + Alt + L` going the other way. The top bar marks the layout: a square for dwindle, a triangle for floating, a circle for scrolling. The choice is per workspace, and it sticks across a restart. Workspace 1 can stay on dwindle for browsing while workspace 2 uses scrolling for code.

A floating workspace behaves like a traditional desktop: windows overlap, and you place them yourself. A scrolling workspace lines windows up side by side, past the visible edge of the display.

If you want scrolling as the default for new workspaces, the navigation chapter shows the override in `~/.config/hypr/looknfeel.lua`:

```lua
hl.config({
  general = {
    layout = "scrolling",
  },
})
```

You can also set the default from the menu under Appearance > Workspace Layout, or with `omarchy hyprland workspace layout default scrolling`.

Two other places are worth knowing once the main workspaces feel natural. `Super + O` pops a window out so it floats and follows you across workspaces, which suits a video. `Super + S` toggles the full scratchpad, and `Super + Alt + S` sends a window there. The Quake console is the key above Tab — grave on a US layout — held with Super. The first time it opens, it starts your default agent, or asks you to pick one.

## Apps, clipboard, and capture

The app plane is `Super + Shift` plus a letter. A few you will use constantly:

| Hotkey | Opens |
| --- | --- |
| `Super + Return` | Terminal |
| `Super + Shift + Return` or `Super + Shift + B` | Browser |
| `Super + Shift + F` | File manager |
| `Super + Shift + N` | Editor — Plain, or the default you chose |
| `Super + Shift + T` | Activity monitor |
| `Super + Alt + Space` | App grid |
| `Super + Escape` | System menu |

Copy and paste are unified. `Super + C`, `Super + X`, and `Super + V` work in the terminal and everywhere else. `Super + Ctrl + V` opens clipboard history. On ordinary Linux you often need `Ctrl + Shift + C` in a terminal and `Ctrl + C` everywhere else. Omarchy removes that split. `Super + X` does not cut inside the terminal.

For screenshots, `Print Screen` works, and `Super + Ctrl + Alt + C` takes the same shot on keyboards without that key. `Super + Ctrl + C` opens the capture menu. Saved screenshots go to `~/Pictures/Screenshots` by default.

System panels sit on `Super + Ctrl`: audio, Bluetooth, network, display, power, and the agents panel on `Super + Ctrl + X`. `Super + Ctrl + L` locks the computer.

## Make the bindings yours, carefully

If a default does not suit you, rebind it in `~/.config/hypr/bindings.lua`. The menu path is Setup > Keyboard > Keybindings. Do not edit the copies under `/usr/share/omarchy`. Those files belong to the Omarchy package and are overwritten on update.

The dotfiles chapter shows a replacement binding like this:

```lua
o.rebind("SUPER + SHIFT + O", "Joplin", "joplin-desktop")
```

`o.rebind` removes the existing binding before adding the replacement. Use `o.bind` to add a binding, or `hl.unbind` to remove one without replacing it. The hotkeys chapter's advice for adding a binding is the right discipline: pick the plane from what the action does, do not move an existing hotkey to make room, and use `Alt` only for a variant.

When you blank, press `Super + K`. Tmux bindings are on `Super + Alt + K`, and Herdr bindings on `Super + Ctrl + K`. The manual's own advice for people arriving from a Mac or Windows is the right place to stop: skim the hotkeys chapter once, and use `Super + K` whenever you forget. The rest becomes muscle memory because the planes stay consistent.
