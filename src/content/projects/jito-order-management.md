---
title: "Order Management"
date: 2026-02-20
category: "work"
description: "A replacement for spreadsheet tracking that follows each piece of hardware from purchase through deployment and return."
stack: ["Vite", "React", "PM2", "Docker", "GitHub Actions", "Tailwind CSS", "TypeScript", "Node.js"]
hidden: false
---

## Tracking individual units

Our team used Excel to track hardware orders. A single line on an order might represent several devices, each of which could arrive, go out to a user or come back on a different day.

I led a rewrite of an earlier application. I designed the database around individual units so staff could record each transition and still see a summary of the order. The Service Delivery team now uses the app in place of the spreadsheet.

## Handing it over

I chose PM2 to keep the deployment manageable for the people who would support it. I set up CI, worked with a student to decide which workflows needed tests and reviewed their pull requests as they added coverage.
