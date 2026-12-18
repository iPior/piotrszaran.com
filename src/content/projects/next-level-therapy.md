---
title: "Next Level Therapy"
date: 2026-02-18
category: "freelance"
description: "A Squarespace-to-Next.js rebuild for a Mississauga chiropractic, massage therapy, and orthotics clinic, redesigned mobile first in December 2026."
stack: ["TypeScript", "Next.js", "Tailwind", "Resend", "Google Places API", "Vercel", "Bun"]
liveUrl: "https://www.nextlvltherapy.com/"
blogSlug: "next-level-therapy"
featured: false
hidden: false
---

## Overview

This is a production website for a Mississauga clinic offering chiropractic care, registered massage therapy, and orthotics. I moved it off Squarespace in early 2026, building the Next.js app structure, UI, booking entry point, SEO, and the integration layer for reviews and inquiries, then redesigned it mobile first in December 2026 alongside the clinic's new [booking and waitlist system](/projects/next-level-therapy-booking).

## What I Built

- The full frontend build, including the homepage, practitioner pages, service pages, contact page, and join-the-team/rental flow.
- The booking system UX, including the modal state flow, service catalogs, and Setmore/Square integration points.
- The supporting backend layer for reviews, contact submissions, rental inquiries, and SEO infrastructure, including Google reviews cached for a day and a Leave a review button that sends clients straight to Google.
- A December 2026 redesign with a rounded sheet that slides over a pinned hero, navy type, and a Google rating pill, carried through every page and the booking modal.

## How It Works

- The public site is organized around service pages, practitioner profiles, contact flows, and a hiring/rental page, built on the Next.js App Router with a shared layout and reusable section components.
- A global booking modal routes users into the correct scheduling path, using Setmore for massage bookings and Square for chiropractic and orthotics, with dedicated service mappings and a separate `/book` route for embedded booking flows.
- Server routes handle Google Places review retrieval and form submissions, while metadata, JSON-LD, `robots`, and `sitemap` generation support local search visibility and indexable content.

## Technical Highlights

- **Squarespace migration to a code-owned stack:** Rebuilt the site outside of Squarespace to reduce recurring platform costs while giving the client more control over performance, layout, SEO structure, and future extensibility.
- **AI-assisted design exploration with Anthropic Skills:** Once the layout and content were in place, I used Anthropic’s frontend design skill to generate distinct visual directions for the client to choose from, first for the launch theme and again for 10 mobile-first homepage mockups in the December redesign.
- **Multi-provider booking orchestration**: The site presents one booking entry point while branching into different third-party schedulers by service type, keeping the UX consistent without forcing the clinic into a single platform.
