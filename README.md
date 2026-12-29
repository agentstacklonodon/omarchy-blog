# Superkey

Notes on [Omarchy](https://omarchy.org), the opinionated Arch Linux and Hyprland desktop by DHH.

This is an independent journal by Richard Franklin. It is not affiliated with Omarchy, DHH, or the Omacom Foundation.

## Stack

- [Astro](https://astro.build) with Markdown posts in `src/content/blog`
- Tailwind CSS for the layout system, with the journal's own visual design on top
- RSS at `/rss.xml`
- Sitemap at `/sitemap-index.xml`

## Local development

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## How to add a post

1. Create a Markdown file in `src/content/blog`. The filename becomes the URL, so `my-new-note.md` is published at `/posts/my-new-note`.
2. Start the file with this frontmatter, then write the article in Markdown underneath:

```md
---
title: A clear title
description: One or two sentences for the card, the RSS feed, and search results.
pubDate: 2026-12-29
tags:
  - Omarchy
  - Hyprland
category: Workflow
---

Open with the point of the note, then use `##` headings for the sections.
```

3. Optional: add `updatedDate: 2026-12-30` if you revise the post later.
4. Run `npm run build` and check `/posts/my-new-note`.

Each published post has cover art in `src/components/PostCover.astro`. A new slug gets a simple fallback cover until you add artwork there.

## Posts

- What Omarchy is, and why people are suddenly excited about it
- Installing Omarchy, step by step
- Essential Hyprland keybindings and a daily workflow in Omarchy
- Customising themes and dotfiles in Omarchy
- Omarchy on Apple Silicon: which Macs work now
- The best Omarchy plugins from the second plugin competition
- How to install Omarchy on a Raspberry Pi 5
- Share one local AI model across your Omarchy machines with Tailscale

Facts in the posts were checked against the [Omarchy manual](https://omarchy.org/manual/) and the source at [github.com/omacom/omarchy](https://github.com/omacom/omarchy).
