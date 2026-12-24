---
title: gERP
slug: gerp
description: gERP is a generated ERP built around the way a business works. Describe how it runs and an AI agent sets up the lists, workflows and reports for you.
seoTitle: gERP, a generated ERP built around your business
stack: typescript | react | node | postgres | stripe | posthog
thumbnail: gerp-home
gallery: gerp-batches-board, gerp-batch, gerp-change, gerp-mobile
sequence: -1
---

[gERP](https://www.getgerp.com) stands for generated [ERP](https://www.getgerp.com/what-is-an-erp), and the name is a bit of a play on the gRPC protocol's style of acronym. It is an ERP that gets built around the way a business already works. You describe how your business runs and an agent sets up the lists, workflows, reports and team roles for you to approve. When something about the business changes, you describe the change and the system gets updated. A lot of it comes out of earlier projects. I built ERP software for craft producers at [Ekos](/projects/ekos-boost), and the core idea comes from [TakeShape](/projects/takeshape), where a schema is interpreted at runtime instead of generating code.

gERP is my bet on what the future of software will look like. Vibe coding is a mess, and most users don't know what they should really be asking the agents for. Purpose built software is too rigid, and a product team decides what you need. gERP sits in the middle. It provides the rules and structure and abstracts away the technical problems, so what you get is a fully custom system that is governed by tested math and efficient queries. That used to take months of implementation with a traditional ERP.

Everything about a business's system is described in a single schema. It covers the records a business keeps, the workflows those records move through, the accounting behind them, the automations, and who is allowed to see and do what. The common ERP mechanisms like inventory, invoicing, purchasing and production are shared building blocks that have already been tested, and each business adds whatever is specific to them on top. We decided not to ship industry templates, so a brewery and a bike shop start from the same mechanisms.

One engine runs every business from its schema, so no application code is generated for anyone. A schema gets checked before it ever goes live, and the engine enforces the same rules for everyone, whether the request comes from a person, an API key or an AI assistant like Claude. The parts that have to be right, like the ledger and stock, are handled by the engine and are never left up to an agent. The API, the web app and the tools an agent uses all come from that same schema. It is TypeScript from end to end, with a [Hono](https://hono.dev) API, a [TanStack Start](https://tanstack.com/start) web app and Postgres.

The planner is what sets all of this up. Setup is a conversation where you describe the business, add your website or spreadsheets if you have them, and answer a handful of questions. What the owner approves is a plan written in plain words, and they never have to look at the schema. The agents only ever propose changes to the schema, never code, and every proposal gets checked before it is published.

Changing a system that is already live turned out to be the hard part. During our own testing, a small change to how orders were structured published cleanly, and afterwards every existing order showed a total of $0.00 because the old data had not been carried over. Now every change is tried against the real records first. Simple additions go live right away, and anything that could lose or reshape data waits for the owner to approve it.

I also write about how gERP gets built. The first post is about [how I use Claude and Linear for self-driving bug fixes](/blog/find-and-fix-bugs-with-claude-and-linear).
