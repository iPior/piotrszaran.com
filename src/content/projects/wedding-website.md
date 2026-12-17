---
title: "Wedding Website"
date: 2026-03-17
category: "personal"
description: "A mobile RSVP flow for our wedding, where one person could respond for an entire household."
stack: ["Next.js", "TypeScript", "Supabase", "Prisma", "Resend", "i18n"]
blogSlug: "wedding-website"
hidden: false
featured: true
featuredOrder: 6
---

## One invitation, several answers

My wife and I invited roughly 270 people to our wedding. One invitation could cover a family, but we still needed an answer for each guest. I grouped guests by household so one person could look up the invitation and respond for everyone on it.

I used fuzzy name matching to make the lookup more forgiving on a phone. There was a trade-off. The lookup relied on guests responding for their own household. I wouldn't use that approach for a service that needed to verify someone's identity.

## The part we used ourselves

Behind the public site, I built a dashboard to import the guest list, correct entries and see who still needed to respond. Counting invitations separately from individual guests made it possible to see both how many households we needed to follow up with and how many people were attending.

I used coding agents for design exploration and implementation, then reviewed the results and tested the flows with Vitest and Playwright. We had no reported incidents during the RSVP period. One feature I could have skipped was the broadcast email tool. We never sent a single broadcast.
