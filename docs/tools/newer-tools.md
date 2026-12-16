---
title: Newer and AI-Native Tools
description: AI-integrated note-taking and memory tools beyond Obsidian, Roam Research and Notion, with dated features, source grades and a case of a service shutting down, as of December 15, 2026
---

# Newer and AI-Native Tools

Obsidian, Roam Research and Notion were the popular choices in 2022. Since then a second group of tools has appeared, or added AI features that change how a personal knowledge graph is built and used. This page covers the ones with features relevant to this book. The products were checked against each vendor's own pages on December 15, 2026, except where a grade says otherwise.

!!! note "How to read this page"
    "First-party" means the vendor's own site, documentation or changelog. "Press" means a news article. Product comparison blogs were not used, because many are written by competing vendors. No adoption or usage numbers were found for any tool below, so none are given. Pricing changes often and is mentioned only where it shows how a product is positioned.

## Four Patterns

| Pattern | What it adds to a PKG | Tools on this page |
|---|---|---|
| Typed objects | Each note has a type with defined properties, so it can be queried as data | Tana, Capacities, Anytype, Heptabase |
| Source-grounded chat | An AI answers only from sources the user supplies, with citations | NotebookLM (Gemini Notebook) |
| Meeting capture | Speech becomes notes, action items and context for agents | Granola, Tana |
| Agent memory graphs | A software library builds a graph from text so an agent can remember | Graphiti, Mem0, Cognee, chat assistants |

## Typed-Object Note Tools

### Tana

Tana is now two products from the same company. The newer one is described on its homepage as an agentic meeting platform: users bring their own Claude or ChatGPT, no bot joins the call, and every AI change is a proposal the user approves. Documents have a **Type** that gives them a defined set of fields, such as Person, Company or Decision. The older note-taking product is now called Tana Outliner. Its blog says supertags are now called Types.

- **MCP.** The homepage describes an inbound MCP server so that Claude, Claude Code, ChatGPT and Cursor can read meetings and documents and propose changes. Tana Outliner has a hosted MCP server in beta.
- **Access.** The Outliner blog calls the new Tana a community launch, not a public launch. A TechCrunch article of February 3, 2025 reported a $25 million raise in two rounds and a waitlist of more than 160,000 people. Whether sign-up is open now was not stated on the pages read.
- **Inconsistency.** The blog says "Attributes" and the product page says "fields", and the blog is undated. Treat the terminology as unsettled.

*Grade: first-party for features; press for the funding and waitlist.*

### Capacities

Capacities stores notes as typed objects such as people, books and meetings, with properties, daily notes, backlinks and queries. Custom object types are on the free plan. Paid plans add an AI assistant and AI chat connectors for ChatGPT, Claude and Cursor. The homepage says data is hosted in EU data centers and promises export of everything in open formats.

No changelog could be read, and the pricing page showed two inconsistent sets of prices. *Grade: first-party; undated.*

### Heptabase

Heptabase organizes cards on whiteboards, including nested whiteboards, with tags that carry properties. Its homepage shows an MCP endpoint labeled "65 tools" and a command-line tool, and its AI agent can use several model providers. The latest release found was v1.119.3 on December 10, 2026; in early December, v1.119.0 let MCP and the command line tag whiteboards. *Grade: first-party. Part of the older changelog was read only as a summary.*

### Anytype

Anytype is local-first and end-to-end encrypted. Every object has exactly one Type, and Types carry properties, views and templates. Data is stored on the user's device first and then synced. A local API runs on the user's own computer and is protected by a key the user generates; its documentation warns about granting vault access and lists an MCP server among early ecosystem tools. The repository README mentions AI agents.

The client's licence is the "Any Source Available License 1.0", which is source-available and not an OSI-approved open-source licence. The latest build found, v0.57.14-beta, is marked beta, and its date is shown without a year. *Grade: first-party.*

### Logseq and Reflect

- **Logseq** is an AGPL-licensed outliner. Its newer database version, 2.0.4 on December 4, 2026, is labeled beta, and its README warns that data loss is possible. Recent releases add a REST API with access tokens. No AI feature or MCP server was found. *Grade: first-party.*
- **Reflect Open** is an open-source note app that stores plain Markdown files in a folder. Its optional AI assistant uses the user's own API key and, according to the homepage, sends requests directly to the user's chosen provider; notes marked private are excluded. *Grade: first-party; undated.*

## Source-Grounded Chat

### NotebookLM, also shown as Gemini Notebook

NotebookLM answers from sources the user adds to a notebook. Google describes its outputs as generated from user-provided sources and instructions, with sources clearly attributed. Dated changes from Google's own posts:

| Date | Change | Who gets it |
|---|---|---|
| January 27, 2026 | A notebook can be added as a source in the Gemini app | Workspace and personal accounts |
| March 20, 2026 | Slide revisions, new infographic styles, saved chat history that is private to the user, EPUB upload | Most accounts; some features limited by plan and age |
| June 8, 2026 | Agentic chat that suggests web sources, runs code in a cloud computer, and exports more formats | Google AI Ultra and Workspace business customers with AI Expanded Access |

Press reported on April 8, 2026 that the Gemini app launched "notebooks", described as personal knowledge bases shared across Google products. A June help page now uses the name Gemini Notebook. None of the six pages read says whether user content is used to train models, and the help page defers to a privacy page that was not read. *Grade: first-party, except the April launch, which is press.*

Source-grounded chat is the closest commercial form of the "grounding" concept in this book: the answer is tied to a list of sources the user chose.

## Meeting Capture

**Granola** takes meeting notes without a bot, using the device's audio, and merges the user's rough notes with the transcript. It has an MCP server with connectors listed for Claude, ChatGPT, Gemini, Cursor and Perplexity. Its write tools are limited to adding agendas, applying templates and filing into folders, only when asked, and transcripts are never edited. Enterprise administrators can switch the write tools off. No dated changelog was found. *Grade: first-party.*

Notion's Notetaker and Tana's meeting product, covered above, work the same way. Capture is becoming automatic, which shifts the work to organizing and retrieving.

## Agent Memory Graphs

These are software libraries and papers, not note apps. They matter here because they build graphs from a person's own text, which is the research meaning of a PKG.

| Project | What it does | Licence | Evidence |
|---|---|---|---|
| Graphiti, from Zep | Builds a temporal knowledge graph in which facts carry validity windows; a reference MCP server has no authentication | Apache-2.0 | arXiv 2501.13956 (January 2025) reports 94.8% against 93.4% for MemGPT on one benchmark; the authors' own result |
| Mem0 | Extracts and retrieves memories from conversations; the paper also describes a graph-memory variant | Apache-2.0 | arXiv 2504.19413 (April 2025); reported gains are the authors' own |
| Cognee | Turns documents, code and conversations into a self-hosted knowledge graph, with an MCP server | Apache-2.0 | The README reports self-measured benchmark scores; latest release found v1.6.12 on December 4, 2026 |

Chat assistants have added memory too. Anthropic's memory launched on September 11, 2025 for Team and Enterprise and reached Pro and Max on October 23, 2025. It keeps a summary the user can view and edit, separates memory by project, offers incognito chats, and links to an export option. OpenAI's ChatGPT memory dates to February 2024, with later updates, and offers controls to view, delete or turn it off. The page read did not mention export. *Grade: first-party for both.*

!!! warning "Benchmark numbers"
    The figures above come from the projects' own papers and READMEs. No independent comparison was found, and the benchmarks measure conversation recall, not how well a person's notes are organized.

## A Service That Shut Down

**Mem** was an AI note app that relaunched in October 2025 as Mem 2.0. Its own blog says Mem is shutting down on **January 15, 2027**. Notes become read-only on December 18, 2026, and can be read and exported until the shutdown. Its history lists an MCP connector in April 2026 and an agent across messaging apps in July 2026, so the shutdown followed AI features, not a lack of them. *Grade: first-party.*

The lesson for a personal knowledge graph is practical. A graph you cannot export is a graph you may lose. Open formats such as Markdown, regular exports and a recent backup are the defense, and they are why this book gives space to the integration chapters.

## Questions for Students

1. For each of Tana, Capacities and Anytype, what does a "Type" give you that a Markdown tag does not?
2. Why is a source-grounded answer easier to check than an answer from a general chat assistant?
3. Graphiti and Cognee build graphs from text. How is that different from a person linking their own notes, and what does each approach lose?
4. Mem's shutdown gave users about two months. What would you want in place before a tool you depend on announces that?
