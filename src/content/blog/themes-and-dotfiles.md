---
title: Customising themes and dotfiles in Omarchy
description: How Omarchy themes restyle the whole desktop, which files in ~/.config are yours, and how to change a binding or a theme without fighting the next update.
pubDate: 2026-12-28
tags:
  - Omarchy
  - Themes
  - Dotfiles
category: Customising
---

Omarchy is opinionated, and it is also meant to be changed. The safe way to change it is narrower than "edit whatever you find." Your changes belong in `~/.config`. The files under `/usr/share/omarchy` belong to Omarchy, and an update will put them back. Once that split is clear, themes, keybindings, and small personal scripts stop feeling risky.

> **Keep your edits in `~/.config`.** Files under `/usr/share/omarchy` belong to the package, and an update will restore them.

This note follows the official chapters on [Themes](https://omarchy.org/manual/themes/), [Making your own theme](https://omarchy.org/manual/making-your-own-theme/), and [Dotfiles](https://omarchy.org/manual/dotfiles/).

## A theme changes the whole desk

Omarchy ships with twenty-three themes. Open the picker with `Super + Ctrl + T`, or from Appearance > Theme in the Omarchy menu. The built-in set, as listed in the current themes chapter, is:

Tokyo Night, Catppuccin, Lumon, Ethereal, Everforest, Gruvbox, Miasma, Hackerman, Jade Horse, Kanagawa, Nord, Matte Black, Vantablack, Ristretto, Retro 82, Flexoki Light, Rose Pine, Catppuccin Latte, White, Last Horizon, Lupine, Solitude, and Starship.

A theme is not a wallpaper with a matching terminal colour. It styles the desktop, terminal, Neovim, the activity screen, supported Chromium browsers — Chrome, Chromium, Edge, or Brave — and the Omarchy shell: top bar, menu, notifications, on-screen display, and lock screen. Obsidian is the exception the manual calls out: you select the Omarchy theme yourself under Appearance > Themes inside that app.

Each theme also has a set of backgrounds. `Super + Ctrl + W` picks among them. Extra backgrounds for a theme live in `~/.config/omarchy/backgrounds/<theme name>`, and you can also reach them from Install > Style > Background.

The boot password screen and the login screen follow the theme too, picking up its background, text, accent, and red. On Apple Silicon Macs, the drive password screen keeps Omarchy's default look whatever the theme.

## Icons are a separate choice

App icons in the launcher and dock take the theme's colours, but the icon set is chosen separately under Appearance > Icons.

- **Papercraft** is the default. Apps known by their logo keep the shape and take the theme's colours.
- **Arcade** draws the same apps as 8-bit pixel art.
- **Original** shows each app with the icon its maker gave it.

You can install someone else's icon set with Install > Style > Icons, or `omarchy icons install <git url>`, and remove it under Remove > Icons. A personal set lives in `~/.config/omarchy/icons/<name>/`. To change a single icon from the default set, put your version in `~/.config/omarchy/icons/papercraft/`.

## More themes, without handing a stranger your login session

The built-in themes are the start. The [Omarchy Theme Marketplace](https://themes.omarchy.org/) lists community themes, and the manual also points at extra themes and at making your own.

From a terminal, a theme installs from a public git repository:

```bash
omarchy theme install https://github.com/<artist>/<repository>
omarchy theme update
omarchy theme remove <name>
```

The menu path is Install > Style > Theme. Switch to another theme before you remove the one you are using. Update > Extra Themes refreshes installed extras.

There is a security rule worth knowing before you install a theme from the internet. A theme you write yourself in `~/.config/omarchy/themes` can contain whatever you like. A theme installed with `omarchy theme install` keeps colour, wallpapers, and previews, and drops the files that would run code: any `.lua` file, the terminal configs, and `vscode.json`. Installing someone else's theme should change what the desktop looks like, not what it runs. Omarchy tells the two kinds apart by whether the theme has its own git repository inside it, which is what the install command leaves behind.

The marketplace also has a plugin that can search, preview, install, update, and remove themes from inside Omarchy. Its own guide says it needs Omarchy 4.6 or newer.

## The files that are yours

The dotfiles chapter draws the line clearly. Config you are meant to change lives in `~/.config`. If you need a different value from something in `/usr/share/omarchy`, override it in `~/.config` instead of editing the package files.

The key files:

| File | What it controls |
| --- | --- |
| `~/.config/hypr/hyprland.lua` | The main Hyprland config, loading Omarchy defaults and your overrides |
| `~/.config/hypr/bindings.lua` | Your keybindings and overrides |
| `~/.config/hypr/monitors.lua` | Monitor settings the panel does not cover |
| `~/.config/hypr/input.lua` | Keyboard layout, mouse, and trackpad |
| `~/.config/hypr/looknfeel.lua` | Gaps, borders, animations, and the rest of the look |
| `~/.config/hypr/autostart.lua` | Extra processes started with the session |
| `~/.config/omarchy/shell.json` | Bar, layout, widgets, screensaver, lock, and idle timings |
| `~/.config/foot/foot.ini` | The default terminal, Foot |
| `~/.XCompose` | Quick emoji and name or email completions |

The Omarchy menu can open the important ones directly, including Setup > Keyboard > Keybindings and Setup > Config. When you edit that way, processes that need a restart are restarted after you close the editor. On new installs the default editor is Plain. Machines installed before 4.6 used Neovim. You can change the default under Setup > Defaults > Editor.

Foot is the default terminal, but Alacritty, Ghostty, and Kitty are integrated too. If you switch the default terminal, the manual says the same keyboard shortcuts keep working. Edit the config file that matches the terminal you actually use.

To start something at login, add it to `~/.config/hypr/autostart.lua`:

```lua
o.launch_on_start("my-service")
```

Personal aliases, functions, and exports belong in `~/.bashrc`, which updates do not overwrite. Desktop session environment variables belong in `~/.config/uwsm/env.d/`. Those files run before the desktop starts, so keep a working terminal open while you edit them. A mistake there can send you back to the login screen.

## A small, reversible change

Suppose the Obsidian binding should open something else. Install the replacement, then rebind:

```lua
o.rebind("SUPER + SHIFT + O", "Joplin", "joplin-desktop")
```

That line lives in `~/.config/hypr/bindings.lua`. It does not require touching Omarchy's own files. If the experiment goes badly, Update > Config in the menu, or `omarchy reinstall configs`, puts the default configs back. That reset is broader than one file, so copy anything you want to keep before you use it. The dotfiles chapter suggests Stow if you start keeping a real collection of personal config.

Hooks are the other tidy extension point. Scripts in `~/.config/omarchy/hooks/<event>.d/` run on events such as `post-boot`, `post-update`, `theme-set`, and `font-set`. Each directory already has a `.sample` file. Remove the `.sample` suffix to enable a hook, or install one with `omarchy hook install post-boot ~/my-hook`.

You can also add rows to the Omarchy menu in `~/.config/omarchy/extensions/omarchy-menu.jsonc`. An id such as `personal.notes` places the entry inside `personal`.

## Making a theme of your own

Copy an existing theme from `/usr/share/omarchy/themes` into `~/.config/omarchy/themes`, then edit it. As long as it sits in that folder, it appears in the theme picker. The main file is `colors.toml`. Omarchy uses that palette to generate config for the terminals, btop, Chromium browsers, Hyprland, several editors, and the shell.

For a light theme, set `mode = "light"` at the top of `colors.toml`. The older method, an empty `light.mode` file in the theme root, still works.

If you want a graphical starting point, the manual says to open Aether from the app grid on `Super + Alt + Space` and play with colours and backgrounds there.

To share a theme, put it on a public git server and follow the naming convention `omarchy-[themename]-theme`. The installed name has to be safe as a directory name: it must start with a letter, a digit, or an underscore, and the rest may use letters, digits, `.`, `_`, `+`, and `-`. Because a theme installed from a repository loses its Lua, terminal configs, and `vscode.json`, do not build the theme around those files.

If you want to theme an app Omarchy does not already cover, drop a template in `~/.config/omarchy/themed/`, named after the config it generates plus `.tpl`. Placeholders such as `{{ background }}`, `{{ foreground }}`, and `{{ accent }}` are filled in whenever the theme changes. A commented `alacritty.toml.tpl.sample` in that folder lists the variables.

## The habit that keeps updates boring

Change the desk from `~/.config`, keep a copy of anything you would hate to lose, and update with `omarchy update` rather than a raw package upgrade. If you truly want to work on Omarchy itself, the dev channel links the system to a git checkout in `~/omarchy`. That is a development setup, not a customisation tip.

The pleasant part of Omarchy's defaults is that they are written down. A theme is a palette and a folder. A keybinding is a line in `bindings.lua`. Once you know which files are yours, making the machine personal is ordinary editing, and the next update does not have to be a negotiation.
