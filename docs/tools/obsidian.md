---
title: Obsidian
description: Recent Obsidian releases 1.14 through 1.16, the file-based data model, and what is and is not known about how many people use it, as of December 15, 2026
---

# Obsidian

Obsidian is a note-taking application that stores each note as a Markdown file in a folder on the user's own computer. Links between notes are written as `[[wiki links]]`, and the application builds a graph view from them. Because the files are plain text, other programs, including AI agents, can read and write the same notes.

## Background

| Fact | Detail | Source grade |
|---|---|---|
| First beta | March 30, 2020 | Secondary (Wikipedia) |
| Version 1.0 | October 13, 2022 | Secondary (Wikipedia) |
| Co-founders | Shida Li and Erica Xu | Secondary (Wikipedia) |
| CEO since | February 6, 2023, Steph Ango | Secondary (Wikipedia) |
| License | Proprietary; free for personal and commercial use; paid Sync and Publish services | Secondary (Wikipedia, citing the vendor's license page) |

## Recent Releases

The entries below were read from the official changelog on December 15, 2026. "Public" and "early access" are the vendor's own labels. The changelog marks early-access builds with the tag "catalyst", which links to its pricing page.

| Version | Date | Status | Headline changes |
|---|---|---|---|
| 1.14 (desktop) | October 5, 2026 | Public | Open individual Markdown files from outside a vault; a kanban view for Bases; highlight colors |
| 1.15 (desktop) | November 2, 2026 | Public | Mermaid diagrams drawn by a new library that follows the theme; reorderable filters in Bases; URI and command-line commands that append or prepend text under a heading |
| 1.16.0 (desktop) | December 2, 2026 | Early access | Date and time picker with format settings; a default template for new notes; tag renaming; faster startup |
| 1.16.1 (desktop) | December 9, 2026 | Early access | Reorganized file and link menus; searchable file menus in the Quick switcher |

Version 1.15.1 was the stable release on November 12, 2026, according to Wikipedia's infobox.

### What these releases mean for a PKG

- **Structure is moving into the note.** Bases show notes as rows in a table, or as cards on a kanban board, filtered by their metadata properties. A vault with consistent properties starts to behave like a small database, without leaving Markdown.
- **Templates and tag management reduce drift.** A default template for new notes and tag renaming help a vault stay consistent. Consistency is what makes retrieval work, as the [evidence page](../evidence/index.md) explains.
- **Command-line and URI commands make notes scriptable.** The 1.15 commands let a script or agent add text under a named heading, which is the operation an agent needs to file a result into an existing note.

## Agents and Obsidian

A repository named `obsidian-skills` is public on GitHub. Its description says it teaches an agent to use Obsidian and open formats including Markdown, Bases and JSON Canvas, and it lists seven skills. A third-party article credits Obsidian's CEO with publishing it in January 2026, but the repository page read for this edition shows no creation date, so the date is **unverified**.

Andrej Karpathy's April 2026 "LLM Wiki" gist describes using Obsidian as the viewer for a Markdown wiki that an AI agent maintains. The [trends page](../trends/index.md) covers that pattern. The gist is a primary source for the pattern; it is not evidence of how many people follow it.

## How Many People Use Obsidian?

No reliable count exists. The numbers in circulation are:

- About one million users in 2023, an estimate that a Fast Company article attributes to Obsidian, based on download counts from GitHub and community sizes. *Secondary.*
- Five to ten million, a figure that third-party blogs attribute to the CEO's informal post on Mastodon in July 2025. The post itself was not read for this edition. *Secondary, unverified.*

The 1.14 changelog invites readers to take a "State of Obsidian 2026" survey. Results were not found when this edition was prepared. If the vendor publishes them, they would be a first-party source on how its own users work, with the usual limit that respondents are self-selected.

## Questions for Students

1. Which Obsidian features make a vault more like a typed graph, and which leave it untyped?
2. The 1.15 command-line commands change who can safely write into a vault. What could go wrong if an agent appends text under the wrong heading?
3. Why does a user count based on download numbers say little about daily use?
