---
title: "Self-Hosted Dev Box"
date: 2026-10-21
category: "personal"
description: "One persistent Debian workspace across devices, with a disposable VM to test that I can rebuild it."
stack: ["Debian", "KVM/QEMU", "libvirt", "Tailscale", "Cloudflare", "code-server", "ttyd", "Bash", "Terraform", "Ansible"]
hidden: false
featured: true
featuredOrder: 6
---

## Picking up where I left off

Each device had its own set of repositories, tools and shell configuration. I moved my working environment into a Debian VM on the media server in my [homelab](/projects/homelab). Now I can leave a session running in tmux and pick it up on another machine.

I usually connect over SSH. From a browser I can use code-server or a terminal through Cloudflare Access. A small Bash CLI controls the VM and its individual services, so I can turn off browser access while keeping the workspace running.

## Could I build a second one?

I had a working machine before I had a reproducible setup. I used Terraform to describe the VM and Ansible to configure the software inside it. Testing those instructions against the existing machine would have let me miss anything I'd already installed by hand.

I created a disposable VM alongside it, applied the configuration and rebooted. The services came back, and a second Terraform plan showed no changes. I removed the test VM and kept working in the original one.
