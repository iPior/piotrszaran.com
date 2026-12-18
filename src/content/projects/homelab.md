---
title: "Homelab"
date: 2026-10-02
category: "personal"
description: "How a Raspberry Pi running Jellyfin grew into two Debian servers for household apps, media and virtual machines."
featured: true
featuredOrder: 5
stack: ["Raspberry Pi", "Debian", "Docker", "Tailscale", "Caddy", "KVM", "Jellyfin", "Grafana"]
---

## December 2025 · A Raspberry Pi

I started with [Jellyfin on a Raspberry Pi 4](/projects/raspberrypi-jellyfin). SD card wear caused failures, so I split the workload between the card and a USB drive. That little media server was my introduction to keeping a service running at home.

## May 2026 · A home for my apps

I had a [decade-old Dell OptiPlex](/projects/optiplex-home-server) available. I installed headless Debian and set up Docker, Caddy and PostgreSQL. That machine now hosts [Pior Labs](/projects/pior-labs), including the finance tracker and cookbook my wife and I use.

## October 2026 · Moving the media stack

I moved the [media services to a second OptiPlex](/projects/expanding-media-server) with room for more storage and memory. I added photo management, a dashboard and monitoring. Tailscale lets me use the same service addresses away from home.

The second machine also runs virtual machines through KVM and libvirt. One of those became my [development workspace](/projects/dev-env), which I can rebuild independently of the media services.
