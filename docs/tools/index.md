---
title: Personal Knowledge Graph Tools in December 2026
description: How Obsidian, Roam Research and Notion compare as personal knowledge graph tools, with release information checked against each vendor's own pages as of December 15, 2026
---

# Personal Knowledge Graph Tools in December 2026

Most people build a personal knowledge graph inside a note-taking tool. This section covers three that were popular in 2022, plus a page on newer tools that add AI. Each page lists what the vendor shipped recently, what the data model means for a PKG, and how well each claim could be checked.

!!! note "Reading the release notes"
    A release note is evidence that a vendor *shipped or announced* a feature. It is not evidence that anyone uses it. Claims about speed, cost or capability in a release note are the vendor's own, and this book repeats them only as claims. The three-grade scheme is described on the [evidence page](../evidence/index.md).

## The Three Tools at a Glance

| | Obsidian | Roam Research | Notion |
|---|---|---|---|
| Storage model | Plain Markdown files in a local folder (a "vault") | Hosted graph of blocks | Hosted workspace of pages and databases |
| Link model | Wiki links between notes; metadata properties | Bidirectional links and block references | Page mentions, relations between databases |
| Structure beyond links | Properties, plus Bases for database-style views | Attributes and queries | Typed database properties and relations |
| License and price | Proprietary; free for personal and commercial use, paid Sync and Publish services | Not verified in this edition | Freemium |
| Agent access | Command-line and URI commands; community agent skills | Roam MCP, announced July 2026 | MCP connections, agents, skills export |
| Best checked source | The official changelog | No official source could be read | The official release notes |

!!! warning "Roam gap"
    Roam's own site is a client-side application that could not be read by the tools used to prepare this edition. Every Roam item in this book comes from a third-party newsletter and is graded *secondary*. Readers who depend on a Roam detail should confirm it in the application.

## Pages in This Section

- [Obsidian](obsidian.md): releases 1.14 through 1.16 and the open-file approach
- [Roam Research](roam-research.md): MCP, search changes and the sourcing gap
- [Notion](notion.md): agents, MCP, skills and databases
- [Newer and AI-Native Tools](newer-tools.md): Tana, Capacities, Heptabase, Anytype, Logseq, Reflect, NotebookLM, Granola, agent memory graphs, and the Mem shutdown

!!! note "Beyond the three"
    Obsidian, Roam Research and Notion were chosen because they were the popular tools in 2022. Several newer tools add typed objects, source-grounded chat or agent memory. They are covered on the [newer tools page](newer-tools.md).

## What the Three Have in Common

All three now let a software agent act on the graph. They differ in where the graph lives. In Obsidian the notes are files on the reader's disk, so any program that reads Markdown can use them. In Roam and Notion the graph lives on the vendor's servers, so access is through the vendor's own interface, such as MCP. That difference decides who controls the data, which is the question that the enterprise chapter on ownership and access control comes back to.

## How This Section Was Prepared

The checks were made on December 15, 2026. Obsidian and Notion pages were read from the vendors' own sites. Wikipedia was used for founding dates and for user-count claims that it attributes to named news sources. The [references page](../references.md) lists each source.
