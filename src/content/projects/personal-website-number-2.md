---
title: "Remaking my Personal Site with Astro"
date: 2026-04-15
category: "personal"
description: "A rebuilt personal portfolio using Astro, MDX, and Tailwind."
stack: ["Astro", "MDX", "Tailwind CSS", "Preact", "Vercel"]
liveUrl: "https://v2.piotrszaran.com"
githubUrl: "https://github.com/iPior/v2.piotrszaran.com"
blogSlug: "why-i-rebuilt-my-portfolio"
featured: false
archived: true
hidden: false
---

## Overview

This repo is the second full rebuild of my portfolio, rewritten as a content-first Astro site with MDX files stored directly in the codebase. I replaced a heavier Next.js + CMS setup with a static architecture that is faster to ship, easier to maintain, and better aligned with the actual needs of the site: publishing projects, blog posts, and a small amount of client-side interactivity.

This rebuild was driven by scope discipline as much as technology preference. The previous stack was more dynamic than the site needed, so this version intentionally optimizes for low operational overhead, fast builds, and content living directly alongside the code that renders it.

## What I Built

- The Astro site structure for the homepage, projects index, blog index, RSS output, and dynamic detail pages for both projects and blog posts.
- The MDX content model, typed schemas, and rendering flow that powers related project/blog linking without a CMS or database.
- The small Preact-based project filtering interface and the shared layout/component system that keeps the site polished while remaining mostly static.

## How It Works

- Projects and blog posts are authored as MDX content collections, with Astro validating frontmatter through Zod schemas before build output is generated.
- The homepage, projects index, blog index, and individual content pages are all rendered from repository content at build time, with no CMS, database, or runtime API dependency.
- The only hydrated UI in the repo is a small Preact project filter on the projects listing, so the rest of the site ships as static HTML and CSS by default.

## Technical Highlights

- **Typed content collections**: Astro content collections with Zod schemas validate project and blog frontmatter at build time, which keeps entries consistent and catches content errors before deployment.
- **Static-first architecture with one island**: The site renders almost entirely as static pages, with Preact used only for the category-based project filter so interactivity stays targeted instead of becoming a client-rendered dependency everywhere.
- **MDX-driven publishing workflow**: New projects and blog posts are added as files in the repo, which keeps content version-controlled, editor-friendly, and easy to connect through shared fields like `blogSlug` and `projectSlug`.
