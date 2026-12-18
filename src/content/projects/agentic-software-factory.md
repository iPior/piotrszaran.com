---
title: "Agentic Software Factory"
date: 2026-11-09
category: "personal"
description: "A coding workflow that takes an agreed plan through implementation, independent review and a pull request."
stack: ["Git", "GitHub Actions", "Node.js", "Git worktrees", "Agent skills"]
githubUrl: "https://github.com/iPior/my-agent-context"
featured: true
featuredOrder: 3
---

## The handoffs I kept doing myself

I'd work out a plan, start a coding agent, then start a fresh reviewer and carry its feedback back to the coder. I drew out the sequence and had agents turn each role into a reusable skill.

I still agree on the plan up front and review the pull request at the end. In between, an orchestrator hands off the work. A fresh reviewer can send it back for changes, with a limit of three revision rounds. A passing review sends it on to the agent that opens the PR.

## Four fixes for one bug

On a shared list feature, the agents spent four repair rounds chasing related cases of a focus bug after a refresh. One repair introduced a regression. The reviewer kept finding a slightly different way to trigger the same problem.

I changed the review instructions to check related interactions together. The builder gets the whole set of cases. I also capped retries per finding so repeated failures come back to me for a different approach.

## Was the right server running?

Another run reported that a preview was ready because an old server was still answering on the same port. I moved server management into a Node.js helper. It checks for a busy port, tracks the process it started and waits for the service to respond.

After a merge, I use notes from the run to improve the skills and helpers. The most useful changes so far have come from watching where an agent confidently reported success and checking what it actually verified.
