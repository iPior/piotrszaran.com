---
title: "Pior Labs"
date: 2026-08-09
category: "personal"
description: "A finance tracker grew into a home for the apps my wife and I use, with one login and independent releases."
stack: ["TypeScript", "React", "Hono", "PostgreSQL", "Drizzle", "Better Auth", "Docker", "Caddy", "Tailscale"]
githubUrl: "https://github.com/pior-labs"
blogSlug: "pior-labs"
hidden: false
featured: true
featuredOrder: 1
---

## The second app

I built [FinLens](/projects/finance-tracker) to get our finances out of Excel. By the time I wanted to build a [cookbook](/projects/piorlabs-cookbook), I already had a working login, database, deployment process and a set of UI components. How much of that would I have to do twice?

I pulled the shared pieces into Pior Labs. Today we can open the dashboard, check our spending, plan meals and manage tasks with the same account. The apps run on a repurposed desktop in my [homelab](/projects/homelab).

## Where the platform stops

Caddy routes each hostname to its own service. Split DNS lets us use the same addresses at home and over Tailscale. A central OpenID Connect service handles sign-in, and each app decides what the signed-in user can do.

I drew a similar line at the database. The platform provisions a PostgreSQL database and credentials for each app. The app owns its tables and migrations. Changing how we store recipes has no bearing on when I can release a change to FinLens.

## Which build actually shipped?

Rebuilding on the server gave me two builds of the same commit. Even when CI passed, I couldn't be sure the server would produce the same image.

I tried a different release process on Cookbook first. CI builds the container and records its digest. The server pulls that exact image by digest. Once the first deployment worked, I rolled the process out across the other repositories. Static builds use a checksum for the same reason.

## What I got to reuse

Cookbook took roughly two weeks to get into production. FinLens took about six weeks to reach its first deployment. They're different apps, so the useful comparison for me is what I could skip the second time. I could start on serving sizes and grocery lists with sign-in, database provisioning and deployment already figured out.
