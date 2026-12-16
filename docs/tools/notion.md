---
title: Notion
description: Notion releases from September to December 2026, covering agents, MCP, skills and databases, with a note on which claims are the vendor's own
---

# Notion

Notion combines documents and databases in one workspace. Where Obsidian and Roam are built around links, Notion is built around typed database properties and relations between databases, which makes it the most structured of the three. In the language of this book, a Notion workspace is closer to a labeled property graph than a wiki.

## Background

| Fact | Detail | Source grade |
|---|---|---|
| Company founded | 2013 | Secondary (Wikipedia) |
| Notion 1.0 | August 2016 | Secondary (Wikipedia) |
| Notion AI chatbot | February 2023 | Secondary (Wikipedia) |
| Version 3.0 with an AI agent | September 2025 | Secondary (Wikipedia, citing CNBC) |
| License | Freemium | Secondary (Wikipedia infobox) |
| Users | 20 million at an October 2021 funding round | Secondary (Wikipedia, citing Forbes) |

The 2021 user figure is five years old and counts accounts, not active use.

## Recent Releases

The entries below come from Notion's own release notes, read on December 15, 2026.

| Date | Release | Headline changes |
|---|---|---|
| September 15, 2026 | Notion 3.7 | A skills library for agents, with export to coding assistants such as Claude Code and Codex; agents that call other agents; an agent SDK in public beta for Business and Enterprise plans |
| October 13, 2026 | Notion 3.8 | MCP connections to more than 150 tools, with admin controls to revoke them; a Skills API; column-level permissions in databases; rebuilt synced databases for GitHub, Jira and Salesforce; version history that covers databases |
| October 19, 2026 | Agents rebuilt | A rebuilt agent harness; a "Review for me" mode; tasks that run up to 24 hours; an automatic model router; bring-your-own AI in private alpha for Enterprise; a single credit system for AI use |
| December 1, 2026 | Notion Notetaker | A built-in meeting notetaker with transcripts, summaries and action items, whose context connected agents can use |

!!! warning "Vendor claims"
    The October 19 note says the model router gives results similar to two named frontier models at about 90 percent lower average cost on more than 20 tasks. That is Notion's own benchmark claim and was not independently checked.

Wikipedia also reports, citing TechCrunch, that Notion said users had built over one million Custom Agents since February 2026. That is a vendor-reported figure relayed by a news site.

### What these releases mean for a PKG

- **Column-level permissions are finer access control.** A PKG that holds personal and shared data in one database needs this. It is the feature most relevant to the enterprise integration chapter.
- **MCP connections run in both directions.** Notion connects to outside tools, and outside agents connect to Notion. Each connection is a path along which private notes can leave, so the revoke control matters.
- **Skills make instructions portable.** A skill is a packaged set of instructions for an agent. Exporting them from Notion to other assistants means the way a person works with their notes can travel, even when the notes cannot.
- **Meeting capture feeds the graph automatically.** The Notetaker turns speech into notes with action items. That raises the volume of captured material, and with it the work of keeping it linked and findable.

## Questions for Students

1. Which Notion features give typed relations, and how does that differ from an Obsidian wiki link?
2. Which of the October 2026 changes widen the paths by which data can leave a workspace, and which narrow them?
3. A vendor says a cheaper model matches a stronger one. What evidence would you ask for?
