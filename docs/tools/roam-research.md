---
title: Roam Research
description: What Roam Research shipped in 2026 according to third-party newsletters, why no official source could be read, and how to treat those claims
---

# Roam Research

Roam Research popularized bidirectional links and block references for personal note-taking. Every bullet in Roam is a block with its own identity, so a block can appear in many places while staying one block. For a PKG builder this makes Roam the closest of the three tools to a graph of small statements, not a graph of documents.

!!! warning "Sourcing limit"
    Roam's website and help pages returned only a page title when they were fetched on December 15, 2026, because the application renders in the browser. No official changelog, price or user count could be read. Everything below comes from two issues of a third-party newsletter, "Roam 'n' Around" by William Njau, and is graded **secondary**. Nothing here is Roam's own statement.

## 2026 Developments Reported by the Newsletter

| Newsletter issue | Item reported | Notes |
|---|---|---|
| May 2026 (dated May 31) | An experimental search that indexes the text of resolved blocks, and semantic search that finds blocks by meaning | Folded into a redesign of the search bar |
| May 2026 | Users complained about the search redesign, and the classic inline search box was restored | Advanced search stayed in the search bar |
| May 2026 | Table sorting added | |
| May 2026 | Roam MCP at version 0.6.5, with remote MCP described as "coming soon" | MCP is the open protocol described on the [trends page](../trends/index.md) |
| July 2026 (dated August 2) | Roam MCP "officially out", connecting to Claude and ChatGPT so an agent can read and write the graph | The newsletter cites an announcement post on X dated July 28, 2026, which was not read |
| July 2026 | Local MCP 0.9.0 fixed block corruption during agent edits; 0.9.1 added a link-suggestion tool | Corruption during agent edits is a useful warning for any tool that lets an agent write |
| July 2026 | Roam version 0.13.12 | |

The newsletter also lists community extensions, such as a tool that transfers pages between graphs. These are third-party add-ons, not Roam features.

## Why the Corruption Report Matters

A block-based graph is easy for an agent to damage, because one wrong edit can break references from many places at once. The 0.9.0 note shows the vendor ecosystem found and fixed this kind of fault within weeks of opening agent access. The lesson for any PKG is to give agents write access in small, reversible steps and to keep a backup first.

## What Could Not Be Checked

- Pricing and plans
- Official user numbers
- Whether the semantic search shipped to all users or stayed experimental
- Features reported in earlier 2026 newsletter issues, which were not read in this edition

## Questions for Students

1. Why is a block, not a page, the unit that matters when an agent edits a Roam graph?
2. What would you need to see from Roam before treating a newsletter's feature list as established?
3. The search redesign was partly reversed after complaints. What does that suggest about how a PKG tool changes in response to its users?
