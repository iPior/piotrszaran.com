---
title: "eNARF"
date: 2026-10-25
category: "work"
description: "A guided WordPress form that turns a manager’s network access request into a structured service desk email."
stack: ["HTML", "CSS", "JavaScript", "PHP", "MariaDB", "WordPress"]
hidden: false
featured: true
featuredOrder: 2
---

## What used to arrive by email

One manager might send a Word document. Another might send a single sentence asking for access for a new employee. Our team had to chase down missing details, and some requests never made it into the ticket queue.

I gathered requirements from managers and support staff and built a WordPress plugin for the site they already used. A manager picks the type of change, starts with the access template for that role and reviews the request before submitting it. The service desk gets a structured email and the manager can download a PDF.

## What happens if you submit twice?

A request can reach the server even if the confirmation never reaches the browser. A manager who tries again should get the original confirmation.

I made the server validate the review and keep a durable record of each submission. When a retry matches a completed operation, the plugin returns the saved result. A scheduled job reconciles unfinished operations.

## Keeping the original request intact

An employee can transfer between teams several times. Editing their current profile shouldn't change what a manager originally requested. I store the request history separately from the editable profile so staff can look up both.

The plugin went live with a group of managers in October 2026. Administrators can change role templates and notification recipients themselves as the rollout expands.
