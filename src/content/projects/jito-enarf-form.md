---
title: "eNARF: Network Access Requests"
date: 2026-10-30
category: "work"
description: "A WordPress plugin for the Judiciary of Ontario that turns a manager's network access request into a structured, verified service desk ticket."
stack: ["PHP", "WordPress", "MariaDB", "JavaScript", "HTML", "CSS", "Microsoft 365 MSAL", "TCPDF", "Playwright"]
glance:
  role: "Solo: requirements, design, code, database, deployment and support"
  users: "Court managers, IT support officers and the service desk"
  timeline: "Started February 2026, live since October 30, 2026"
  outcome: "In use by a first group of managers, with a Judiciary-wide rollout underway"
hidden: false
featured: true
featuredOrder: 2
---

## What used to arrive by email

Every court division asked for network access its own way. One manager might send an outdated Word form. Another might send a single sentence saying someone starts Monday. My team had to work out what access the person needed and chase the manager for whatever was missing, and some of that work never made it into the ticket queue.

Managers new to the role had it hardest. They were hiring, but didn't know which folders, mailboxes or security groups a new employee would need.

I gathered requirements from managers and from the support staff who do the work, then built a WordPress plugin for the site they already used. My job isn't a development role. I made this part of it because the need was there.

## What a manager fills in

The form starts with the kind of change: a new user, a transfer, an access change, enabling or disabling an account, or removing staff. Organization choices narrow from ministry to division, branch and section, and each branch has its own checklist of shared folders, distribution lists, security groups, mailboxes and applications.

A manager picks the employee's role and the form fills in that role's usual access. Branch defaults sit underneath every role template, so items everyone in the branch needs are always included. The manager adjusts anything that doesn't fit, reviews the whole request and submits. Their name and email come from their Microsoft 365 sign-in.

The service desk receives a structured email and assigns it to the right support officer. The manager can download a PDF for their records.

## What happens if you submit twice?

A request can reach the server even if the confirmation never reaches the browser. A manager who tries again should get the original confirmation, not a second request.

Each submission is saved as a durable operation record. When a retry matches a completed operation, the plugin replays the saved result. A scheduled job reconciles anything left unfinished.

The server also re-checks what the browser shows. It validates the reviewed request again, verifies the submitter's identity instead of trusting the auto-filled fields, and only accepts submissions from people on an administrator-managed list. That check fails closed: if the plugin can't confirm someone is approved, the submission is refused.

## Keeping the original request intact

An employee can transfer between teams several times. Editing their current profile shouldn't change what a manager originally asked for. I model requests, employee profiles and current access separately. Profiles move from pending to active to closed, and edits to an active profile are recorded, so staff can see both what was requested and what is true now.

## One plugin, many branches

Version 1.1.0 prepared eNARF for use beyond the first group of managers. A branch administrator sees and manages only their own branch: its templates, access catalog, submissions and employees. Every list, detail view, export, print view and form handler checks that scope on the server, so a hidden menu item is never the only thing keeping someone out of another branch's records.

That isolation is what lets the rollout expand branch by branch across the Judiciary without one branch's setup affecting another.

## Built to run without me

The hardest part wasn't any single feature. It was making a tool that keeps working after I move on, for a team that doesn't have a developer.

- Everyday settings live in the dashboard: email recipients, templates, access catalogs and the approved submitter list.
- Managers and branch administrators maintain the role templates, not me.
- The plugin ships as a single zip. Its versioned installer creates and upgrades its own database tables, so an update is an upload.
- A README, a changelog and an AGENTS.md file document the code for the next person, or the next AI agent, who works on it.

Releases move from development to staging to production by uploading that zip. Verification scripts and a Playwright pass over the public form run before each release.

## What else I built

- Configurable notification emails with placeholders, sender and Reply-To settings, test sends and an optional PDF attachment
- Requester PDF downloads behind a short-lived link tied to the person who submitted
- CSV export that guards against spreadsheet formula injection
- Print and save-as-PDF views for administrators
- Searchable submission and employee records with expandable profile history
- Shared folder access levels, including requests that only change read or write access
- Nested distribution lists on the public form
