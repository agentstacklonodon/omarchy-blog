---
title: Share one local AI model across your Omarchy machines with Tailscale
description: How Omarchy 4.6 shares a local model over Tailscale, so a stronger machine can serve coding agents on lighter laptops on the same tailnet.
pubDate: 2026-12-29
tags:
  - Omarchy
  - Tailscale
  - AI
category: Workflow
---

A light laptop can run Omarchy perfectly well and still be the wrong machine for a local coding model. The model wants memory. The laptop wants battery, a quiet fan, and enough RAM left for the browser. Omarchy 4.6’s answer is to run the model on the stronger machine and share it over Tailscale, so the other Omarchy machines on the same tailnet can use it as if it were local.

This note follows the [Omarchy 4.6 release notes](https://omarchy.org/news/2026/12/omarchy-4-6/), the [AI](https://omarchy.org/manual/ai/) chapter, and the [Networking](https://omarchy.org/manual/networking/) chapter. I have not set this up across a pair of machines for the piece. The commands and menu paths below are the ones those pages document.

## What “share a model” means here

Omarchy’s local models are for coding agents. The manual says the prompts and the code stay on the machine, and that nothing sent to the model leaves it. A shared model stretches that sentence across your own machines. The model still runs on one computer. The other computers send it work over the tailnet.

The 4.6 notes describe the shape of it. Open the agents panel with `Super + Ctrl + X`, choose +, and look under Use a local model. Omarchy lists the open models that fit that machine and marks the one it recommends. Once a model is running, it has a line in the panel. The Tailscale mark on that line shares it while it runs. Every other Omarchy machine on the tailnet then offers it under + > Use a network model.

That is a narrower feature than “any device can call this model.” The documented clients are other Omarchy machines. The manual also says a paired model shows up in pi’s model picker, and that an OpenAI-compatible client can use a model’s local address and key. Those local details are for the machine that is running the model. I would not assume a phone, or a non-Omarchy laptop, gets the same agents-panel flow.

## Start with the machine that will hold the model

Pick the computer with the memory and the GPU, not the one you carry. The manual is direct about the cost: expect a download of tens of gigabytes, and expect most of the machine’s memory to be in use while the model runs. One example it gives is Flash Next, at about 100 GiB with its full 256K context. If there is not enough free memory, the model is set up stopped, ready to start once you stop something else. The model stops at logout. Stop it yourself when you need the memory back.

The quickest documented start is:

```bash
omarchy models use best text
```

That sets up the best text model for that machine. `omarchy models list` shows the options and says why some do not fit. `omarchy models use <recipe>` sets up a specific one. The recommendations depend on the hardware. The manual says Inkling 2 Mini is the recommendation on most machines, with different recipes for 32 GB laptops, 64 GB and 128 GB Strix Halo machines, and NVIDIA RTX Spark laptops or the DGX Spark. Those names change as packages update. Trust `omarchy models list` on the machine in front of you.

Podman, which runs the models, comes with Omarchy. On an NVIDIA machine, NVIDIA’s container toolkit comes with it too, so the model can use the GPU. If either is missing, the first setup installs it.

You can do the same job from the agents panel. The + button, under Use a local model, lists the coding models that fit, with the recommended one first. A model you set up from a terminal waits under + until you add it.

## Put both machines on the same tailnet

Tailscale is not installed just because Omarchy can share a model. The networking chapter says to install it with Install > Service > Tailscale. That adds a Tailscale panel in the bar. The panel connects and disconnects the tailnet, switches accounts, and picks an exit node. Your own machines show up there, and so do Mullvad regions if you use them.

Both the model machine and the laptop need to be on the same tailnet, and the model machine needs to stay reachable. A laptop that is asleep cannot serve a model. A desktop that logs out stops the model, because the manual says the model stops at logout. For a home setup, that means the stronger machine stays on, stays logged in, and stays connected to Tailscale while the lighter machines are using it.

The firewall is on by default and blocks incoming traffic, with a documented exception for LocalSend. The model-sharing docs do not ask you to open a port by hand. They ask you to share the model from its line in the agents panel, and to pair from the other machine. I would not add firewall rules the manual does not mention.

> **Share only while the model is running.** The manual says the Tailscale mark shares the model with the other machines on the tailnet while it runs. If you stop the model to free memory, the other machines lose that running model until you start it again.

## Share it, then pair from the laptop

On the machine running the model, find its line in the agents panel. The manual lists the controls on that line: play to start it, pause to stop it and free the memory, the Tailscale mark to share it while it runs, and the terminal button to open an agent on it. The line also shows a download, a load, or a stop as it happens, and it says when there is not enough free memory.

On the lighter machine, open the same panel, choose +, and look under Use a network model. Pick the shared model. Omarchy pairs with the other machine and uses the model as if it were local. The terminal equivalents are:

```bash
omarchy models network
omarchy models pair <host>
```

`omarchy models network` lists what is shared. `omarchy models pair` pairs with a host from the terminal. After pairing, pi lists models on machines you have paired with, so plain `pi` can reach them too.

To make the shared model the thing the agent hotkey opens, the manual’s local-model path is to star a running model in the agents panel, or to run `omarchy default agent local`. `Super + Shift + Ctrl + A` launches the default agent. Agents launched that way run in their don’t-stop-to-ask modes, so a shared model does not make the agent cautious. Be ready for it to act.

## What this is good for, and what it is not

The good case is the one the 4.6 notes describe: one beefy machine and a few lighter ones. The desktop or the DGX Spark holds the model. The laptop keeps its memory for the editor, the browser, and the terminal. The 4.6 notes even describe a local model on a DGX Spark, reached across the tailnet, building a small game while the studio counts the time. That is the intended shape.

It is a poor fit if the strong machine is a laptop you close, or if the only network between the machines is a guest Wi-Fi that will not carry the tailnet. It is also a poor fit if you wanted the model available when the host is logged out. The documented behaviour is that the model stops at logout, and that sharing lasts while the model runs.

Omarchy can run more than one model when they fit in memory together. Sharing does not change the memory maths on the host. A model that barely fits on the strong machine will still barely fit when a second laptop starts sending it work. Watch the host, not the laptop.

There is a separate contest plugin, Local AI, which can also talk about models and other machines. On a current Omarchy install I would start with the built-in agents panel. It is the path the manual documents, and it does not depend on a third-party plugin.

## A short checklist

1. On the strong machine, install Tailscale from Install > Service > Tailscale and join the tailnet.
2. Set up a text model that fits that machine, with `omarchy models use best text` or the agents panel.
3. Start the model, then use the Tailscale mark on its line to share it.
4. On the laptop, install Tailscale, join the same tailnet, and choose the model under + > Use a network model. Or run `omarchy models network` and `omarchy models pair <host>`.
5. Leave the host awake, logged in, and running the model while the laptop is using it.
6. Stop the model on the host when you need the memory back, and expect the laptop to lose it until the model is running and shared again.

The source for these commands is the [AI chapter](https://omarchy.org/manual/ai/). Tailscale’s own panel, Taildrop, and exit nodes are in the [Networking chapter](https://omarchy.org/manual/networking/). If a button label has moved since 4.6, trust the panel on the machine rather than this note.
