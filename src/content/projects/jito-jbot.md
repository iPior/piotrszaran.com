---
title: "J-Bot"
date: 2026-08-27
category: "work"
description: "A staff search assistant on staging. I use 155 test questions to check what it finds and when it should stay quiet."
stack: ["TypeScript", "Node.js", "Hono", "SQLite", "Ollama", "WordPress", "PHP"]
hidden: false
status: "in-progress"
progress:
  focus: "Testing when the assistant should decline a question because the guidance has no answer."
  updated: 2026-12-10
  milestones:
    - {label: "Local index and search", done: true}
    - {label: "Semantic retrieval", done: true}
    - {label: "Short grounded answers", done: true}
    - {label: "WordPress chat widget", done: true}
    - {label: "Staging deployment", done: true}
    - {label: "Evaluating retrieval and unanswered questions", done: false}
    - {label: "Production deployment", done: false}
featured: true
featuredOrder: 3
---

## A search problem I could measure

I built a WordPress assistant to help staff find the right page in a collection of internal guides. A local service indexes sections of each page, combines keyword and semantic search, and uses the retrieved text to write a short answer with a link to the source.

I split my evaluation into 112 questions with a known source and 43 that the guides couldn't answer. For the first group I checked where the expected page ranked. For the second I checked whether the assistant declined to give an answer.

## The ranking fell without a code change

On one snapshot, the right guide came first for 104 of the 112 answerable questions. After I refreshed the index, that fell to 91. The search code hadn't changed.

Three new pages repeated large portions of existing guides. Copies of the same text were competing for the top spots. I excluded those pages from the index and ran the same questions again. The expected guide came first 101 times and appeared in the top three 107 times.

## Where it still struggles

On that same run, the assistant correctly declined only 6 of the 43 questions without an answer. A related guide can still be a poor answer to a question about someone's individual request. That's the gap I'm working on in staging. These are retrieval tests, and I haven't measured production use.
