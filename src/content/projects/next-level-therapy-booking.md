---
title: "Next Level Therapy Booking and Waitlist"
date: 2026-11-27
category: "freelance"
description: "On-site booking and a waitlist that texts clients when a slot opens, built on the clinic's existing Setmore account."
stack: ["TypeScript", "Next.js", "Supabase", "Setmore API", "Twilio", "Resend", "Vercel"]
liveUrl: "https://www.nextlvltherapy.com/"
featured: true
featuredOrder: 3
hidden: false
status: "shipped"
---

## Overview

This is a booking and waitlist system for [Next Level Therapy](/projects/next-level-therapy), a Mississauga clinic whose clients kept asking for a waitlist that Setmore, their booking platform, doesn't offer. Clients now book massage appointments without leaving the clinic's website, and anyone who can't find a time joins a waitlist that texts and emails them when a matching slot opens. I built it on top of the clinic's existing Setmore account and API rather than replacing it, designed the product and its safety rules, and directed AI coding agents through the build. It went live in December 2026, the clinic's busiest month, and filled its first booking from the waitlist while the practitioner was booked every day for a month straight.

## What I Built

- An on-site booking modal for 30, 45, 60, and 90 minute massage appointments that reads live availability from Setmore and books through its API, with a bot check, per-IP limits, and an optional reminder text.
- A waitlist where clients pick their days, two-hour start blocks, and how soon they need a visit. A slot watcher checks Setmore every 5 minutes from 6 AM to 10 PM, sends one text and one email per person when a matching slot opens, and links straight back into the booking modal.
- Customer matching against a nightly, hashed index of the clinic's Setmore clients, so returning clients book into their existing record instead of creating duplicates.
- A production safety layer for a live account with no sandbox: one write gateway, a staff and service allowlist that kept writes on a TEST practitioner until go-live, idempotency keys, a slot re-check before every booking, an append-only audit log, and kill switches for writes, the watcher, texts, and email.
- The operations around it: nightly reconciliation with Setmore, waitlist expiry, STOP and START handling for texts, a daily summary, and alerts for Setmore errors, token failures, and booking error rates.

## How It Works

- Clients book and join the waitlist inside the site's existing booking modal. The browser only talks to the site's own API routes, never to Setmore.
- Server routes on Vercel call Setmore through one rate-limited client. Serverless instances share no memory, so the access token is cached in Supabase behind a short refresh lease. Supabase Cron runs the watcher every 5 minutes and Vercel's daily cron runs reconciliation and expiry, all on free tiers.
- Setmore stays the single source of truth: bookings land in the clinic's calendar, sync to the practitioner's Google Calendar, and get Setmore's usual reminders. Supabase holds only the waitlist, booking records, customer index, and audit log.

## Technical Highlights

- **Built on the clinic's existing setup**: Instead of replacing Setmore, the system extends it through its API, so the calendar, Google Calendar sync, and reminders the practitioner relies on keep working while clients get a better way to book.
- **A waitlist Setmore doesn't offer**: Cancellations in a fully booked December now reach the people who want them, through matching by day and time, grouped texts and emails, and a link that opens the booking modal ready to book.
- **Shipping on a live account with no sandbox**: Every write passed through one guarded gateway limited to a TEST practitioner until go-live, backed by dry runs, kill switches, a Vercel Preview staging environment on real Setmore reads, and tests against a mock Setmore server, pgTAP database tests, and Playwright end-to-end runs.
