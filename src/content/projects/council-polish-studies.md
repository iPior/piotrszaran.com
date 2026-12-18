---
title: "Council of Support for Polish Studies for the University of Toronto"
date: 2025-09-09
category: "freelance"
description: "A bilingual English and Polish site with a Sanity workspace the council runs themselves, from page copy to translations."
stack: ["TypeScript", "Next.js", "Tailwind", "Sanity", "GROQ", "next-intl", "Resend", "Vercel"]
liveUrl: "https://www.polishstudiesuoft.org/en"
blogSlug: "first-freelance-project"
featured: false
hidden: false
---

## Overview

Council of Support for Polish Studies is a bilingual English and Polish website for the University of Toronto backed group that funds Polish language, literature, and community programming. I built the Next.js site and the Sanity Studio behind it, launched it in 2025, and came back in late 2026 to turn the Studio into a workspace the council runs without calling me: page copy, translations, and the order of every list are now theirs to edit.

## What I Built

- The responsive Next.js site, with listing and detail pages for professors, courses, events, news, supporters, the gallery, and current and past council members.
- The Sanity Studio: schemas for all 8 content types plus page documents and site settings, split into pages, content, and settings in the sidebar, with drag-and-drop ordering for council members, past chairs, professors, donors, and the gallery.
- Field-level English and Polish translations on all 8 content types, and the migration that backfilled the English fields and removed 63 legacy values from 27 documents in both the development and production datasets.
- Editable page copy and site settings, including contact details, social links, and donation instructions, with bundled fallback text and a seed script so a fresh dataset starts complete.
- A gallery of captioned album slideshows with justified photo rows and a full-screen viewer, news images editors can size and position, and a contact form that validates input, drops bot submissions with a honeypot, and emails the council through Resend.

## How It Works

- Visitors get prerendered English and Polish pages with localized routes and slugs from `next-intl`. Each query asks for the visitor's language and falls back to English, so a missing translation shows English text instead of an empty field.
- Editors publish in a hosted Sanity Studio that always deploys against production, while a separate development dataset carries schema changes and migrations until they are ready. Publishing triggers a signed Sanity webhook that refreshes the site's content.
- The site runs on Next.js 16 and Vercel. GROQ queries run on the server only, images load straight from Sanity's CDN at the size each layout needs, and canonical URLs, `hreflang` alternates, and the sitemap are built through `next-intl` so both languages stay indexable.

## Technical Highlights

- **A workspace the council runs themselves**: Page copy, site settings, translations, list order, and article images all live in Sanity, so routine changes no longer go through a developer.
- **Translations moved into the CMS on live data**: Translations that used to be emailed to me became English and Polish fields on every content type, with the backfill and legacy cleanup proven on the development dataset before running on production.
- **Static pages that refresh on publish**: Every page is prerendered and cached under one tag that the webhook expires, so an editor sees their change on the next reload, a daily refetch covers missed deliveries, and visitors' browsers never connect to Sanity.
