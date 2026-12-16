---
title: "Obsidian, Roam Research, Notion and Tool Releases"
description: "Obsidian, Roam Research and Notion compared by data model and openness, their releases as of December 2026, and how to read a release note"
generated_by: claude skill chapter-content-generator
date: "2026-12-15 16:56:23"
version: 1.11
---

# Obsidian, Roam Research, Notion and Tool Releases

## Summary

This chapter compares three tools that were popular in 2022 and reports their recent releases as of December 2026. It covers Bases and kanban views, Notion databases and relations, license and pricing terms, and how to read a changelog. After it, students can compare tools by their data model and openness, and judge what a release note shows.

## Concepts Covered

This chapter covers the following 16 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Obsidian | 9 |
| Roam Research | 5 |
| Notion | 7 |
| Bases | 2 |
| Release Note | 6 |
| Early Access Release | 1 |
| Changelog | 2 |
| Notion Database | 2 |
| Notion Relation | 1 |
| Tool Comparison | 4 |
| Freemium | 1 |
| Default Note Template | 1 |
| Tag Renaming | 1 |
| Kanban View | 1 |
| Tool Release Cadence | 1 |
| Source-Available License | 4 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Foundations of Personal Knowledge Management](../01-foundations-of-pkm/index.md)
- [Chapter 2: Note-Taking Methods and Linked Notes](../02-note-taking-methods/index.md)
- [Chapter 3: Graph Foundations for Linked Notes](../03-graph-foundations/index.md)
- [Chapter 6: Open Formats and Local-First Storage](../06-open-formats-storage/index.md)
- [Chapter 7: Links, Blocks, Properties and Canvases](../07-links-blocks-properties/index.md)

---

!!! mascot-welcome "Three tools walk into a textbook"
    ![Zettel waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Whooo's linked to whom, and in which app? Tool news ages faster than an owl ages an index card, so the goal here is not to memorize features. By the end you will compare tools by data model and openness, and read a release note without being swept away by it.

This chapter reports what Obsidian, Roam Research and Notion offer **as of December 15, 2026**. These three were popular in 2022. Newer tools are covered on the [newer tools page](../../tools/newer-tools.md). Nothing here is a recommendation; the tools are case material for the ideas of the previous chapters.

## Release Notes, Changelogs and Early Access

A **release note** is a vendor's description of what changed in one version or on one date. A **changelog** is the cumulative, dated list of those notes. Together they are the best first-hand record of what a tool can do and when it gained the ability.

Read them with care. A release note is evidence that a vendor *shipped or announced* something. It is not evidence that anyone uses it, that it works well for your case, or that claims about speed and cost are true. Sort each sentence into one of three kinds:

| Kind | Example wording | What it supports |
|---|---|---|
| Feature | "Adds a kanban view" | The feature exists in that version |
| Claim | "Similar results at about 90 percent lower cost" | The vendor says so |
| Plan | "Remote access coming soon" | An intention, which may change |

An **early access release** is a version offered to some users before general availability, often to paying supporters or volunteers. Obsidian's changelog labels these builds. A feature in early access may change or be withdrawn, so do not design a team process around it.

**Tool release cadence** is how often a tool ships. It signals activity and affects you directly: frequent releases bring fixes and features, and also more change to learn and more chances for something to break. Cadence says nothing about quality by itself.

## Obsidian

**Obsidian** stores each note as a Markdown file in a local vault. Links are wiki links, the application computes backlinks and draws a graph view, and properties live in frontmatter. It is proprietary software, free for personal and commercial use, with paid Sync and Publish services. Version 1.0 was released in October 2022, according to Wikipedia.

**Bases** are Obsidian's database views. They show notes as rows of a table or cards on a board, filtered by their properties. The data stays in the Markdown files; the Base describes how to view them.

The entries below were read from the official changelog on December 15, 2026.

| Version | Date | Status | Headline changes |
|---|---|---|---|
| 1.14 (desktop) | October 5, 2026 | Public | Open Markdown files from outside a vault; kanban view for Bases; highlight colors |
| 1.15 (desktop) | November 2, 2026 | Public | New Mermaid drawing library; reorderable filters in Bases; URI and command-line commands to add text under a heading |
| 1.16.0 (desktop) | December 2, 2026 | Early access | Date and time picker; default template for new notes; tag renaming; faster startup |
| 1.16.1 (desktop) | December 9, 2026 | Early access | Reorganized file and link menus; searchable file menus |

Three of these features deserve a definition. A **kanban view** shows records as cards in columns, one column per value of a property such as status; moving a card changes the value. A **default note template** is a template applied automatically to every new note, so that consistency no longer depends on remembering to insert one. **Tag renaming** changes a tag everywhere at once, which is the practical tool for repairing the `#meeting` and `#meetings` drift of Chapter 4.

What the releases mean for a PKG: structure is moving into the note (Bases, kanban), consistency is getting tool support (templates, renaming) and notes are becoming scriptable (command-line and URI commands).

## Roam Research

**Roam Research** is a hosted tool built on a block-based graph. It popularized bidirectional links and block references, and it offers attributes and queries.

This book has a gap here. Roam's own site could not be read with the tools used to prepare this edition, so every Roam development below comes from a third-party newsletter, "Roam 'n' Around" by William Njau, and is graded **secondary**.

- May 2026: experimental search over the text of resolved blocks, and semantic search; a search redesign drew complaints and the classic inline search was restored; table sorting added.
- July 2026: an official connection for AI agents to read and write the graph, reported as announced on July 28; a local version 0.9.0 fixed block corruption during agent edits.

Price, plan terms and user numbers were not verified.

## Notion

**Notion** is a hosted workspace that combines documents and databases. Its license model is **freemium**: a basic tier costs nothing and further features or capacity are paid. Freemium lowers the cost of starting and says nothing about the cost of leaving.

A **Notion database** is a collection of pages that share a set of typed properties, shown through views. Each row is itself a page with its own body. A **Notion relation** is a property type that links rows in one database to rows in another: a *Project* relation on a Task database connects each task to its project, and the project page can show all its tasks. A relation is a typed link, since the property name says what the connection means. That makes a Notion workspace closer to a labeled property graph than to a wiki.

| Date | Release | Headline changes |
|---|---|---|
| September 15, 2026 | Notion 3.7 | A skills library for agents with export to coding assistants; agents that call other agents; an agent SDK in public beta |
| October 13, 2026 | Notion 3.8 | Connections to more than 150 outside tools with admin revocation; column-level permissions in databases; version history for databases |
| October 19, 2026 | Agents rebuilt | New agent harness; a review mode; long-running tasks; an automatic model router |
| December 1, 2026 | Notion Notetaker | Meeting transcripts, summaries and action items |

The October 19 note says its model router gives results similar to two named models at about 90 percent lower average cost. That is Notion's own benchmark claim and was not independently checked.

#### Diagram: Tool Release Timeline

<iframe src="../../sims/tool-release-timeline/main.html" width="100%" height="820px"></iframe>

[Run Tool Release Timeline Fullscreen](../../sims/tool-release-timeline/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Tool Release Timeline</summary>
Type: timeline
**sim-id:** tool-release-timeline<br/>
**Library:** vis-timeline<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>
**Learning Objective:** The learner will examine dated releases to identify which events are early access, which rest on secondary sources and which gave agents access to notes.

**Prerequisites:** release note, early access release, source grade (this chapter).

**Evidence of Mastery:** For three prompts the learner selects all matching events. A selection is correct when it equals the set marked in the table. Mastery is 3 of 3 within two attempts each.

**Misconceptions:** All items on a changelog are equally available and equally well sourced.

**Instructional Rationale:** Selecting events by property requires relating dates, status and source across tools.

**Content:**

| Date | Tool | Event text | Early access | Secondary source | Agent access |
|---|---|---|---|---|---|
| 2026-07-28 | Roam | Roam announces agent connection (MCP) | no | yes | yes |
| 2026-09-15 | Notion | Notion 3.7: skills library and agent SDK beta | no | no | yes |
| 2026-10-05 | Obsidian | 1.14: kanban view for Bases | no | no | no |
| 2026-10-13 | Notion | 3.8: outside connections and column permissions | no | no | yes |
| 2026-11-02 | Obsidian | 1.15: commands to add text under a heading | no | no | yes |
| 2026-12-01 | Notion | Notion Notetaker | no | no | no |
| 2026-12-02 | Obsidian | 1.16.0: default template and tag renaming | yes | no | no |
| 2026-12-09 | Obsidian | 1.16.1: reorganized menus | yes | no | no |

Each event's detail names its source: Obsidian changelog, Notion release notes, or the Roam 'n' Around newsletter.

**Provenance:** The Obsidian, Notion and Roam tables in this chapter.

**Rules:** Prompts in order: "Which are early access?", "Which rest on a secondary source?", "Which opened a path for agents?"

**Learner Activity:**

1. The learner reveals the detail of each event.
2. The learner answers each prompt by selecting events.
3. The sim marks missed and wrong selections.

**Feedback:** Two attempts per prompt, then the correct set is shown with "Check the status and source on each event." Score "n of 3".

**Starting State:** All events on a timeline from July to December 2026, with the first prompt.

**Chapter Anchors:** Dates and versions exactly as in the chapter tables; 1.16.0 and 1.16.1 are early access; Roam items are secondary.
</details>

## Source-Available Licenses

A **source-available license** lets you read the source code but restricts what you may do with it, for example forbidding commercial use or offering it as a service. It is not the same as **open source**, which in the Open Source Initiative's definition grants the rights to use, modify and redistribute for any purpose. Anytype's client is under its "Any Source Available License 1.0", which is source-available. Logseq is under the AGPL, an open-source license. Obsidian is proprietary, and its *file format* is open.

That last sentence shows why two questions must be kept apart: who may reuse the program, and who can read your data.

## Tool Comparison

A useful **tool comparison** uses criteria that follow from your needs, not a feature count. These criteria come from the earlier chapters.

| Criterion | Obsidian | Roam Research | Notion |
|---|---|---|---|
| Unit of the graph | Note (file), with block links | Block | Page and database row |
| Typed connections | Link-valued properties | Attributes | Relations |
| Where data lives | Local files | Vendor's servers | Vendor's servers |
| Openness of format | Markdown and JSON Canvas | Not verified here | Export required |
| Sharing | Paid services or file sharing | Hosted | Built in, with permissions |
| Agent access | Files, command line and URI commands | Agent connection (secondary source) | Agent connections and agents |

!!! mascot-tip "Test with your own ten notes"
    ![Zettel holding up a glowing lightbulb](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Before comparing feature lists, put ten real notes into each candidate, including one image, one link and one property, then export them. An hour of this reveals more than a week of reading launch posts.

#### Diagram: Release Note Claim Sorter

<iframe src="../../sims/release-note-claim-sorter/main.html" width="100%" height="636px"></iframe>

[Run Release Note Claim Sorter Fullscreen](../../sims/release-note-claim-sorter/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Release Note Claim Sorter</summary>
Type: microsim
**sim-id:** release-note-claim-sorter<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** differentiate<br/>
**Learning Objective:** The learner will differentiate statements in release announcements as feature, claim or plan, getting at least six of eight correct.

**Prerequisites:** release note, feature, claim, plan (section "Release Notes, Changelogs and Early Access").

**Template:** https://github.com/dmccreary/unicorns/tree/main/docs/sims/claim-verification-tree

**Evidence of Mastery:** The learner sorts eight sentences. Correct answers are in the table. Mastery is 6 of 8 on first attempt.

**Misconceptions:** (1) Anything printed by the vendor is a fact about performance. (2) "Coming soon" describes a current feature.

**Instructional Rationale:** Breaking an announcement into statements of different kinds is the analysis a reader must perform.

**Content:**

| # | Statement | Kind | Why (shown as feedback) |
|---|---|---|---|
| 1 | Version 1.14 adds a kanban view to Bases | Feature | A specific capability in a named version |
| 2 | The new harness is our most reliable yet | Claim | A judgment with no measurement shown |
| 3 | Remote agent access is coming soon | Plan | It does not exist yet |
| 4 | Tags can now be renamed | Feature | Checkable in the product |
| 5 | Results match leading models at about 90 percent lower cost | Claim | The vendor's own benchmark |
| 6 | Bring-your-own AI will open to more customers later | Plan | A future intention |
| 7 | Startup is now dramatically faster | Claim | No figure or test is given |
| 8 | Admins can revoke a connection | Feature | A control you can try |

**Provenance:** Statements 1, 4, 5 and 8 paraphrase items reported in this chapter or its source pages; statements 2, 3, 6 and 7 are illustrative wording and are labeled as such.

**Rules:** One attempt per statement; order shuffled.

**Learner Activity:**

1. The learner reads a statement and picks Feature, Claim or Plan.
2. The sim explains and, for claims, asks what evidence would test it (not scored).
3. A summary lists the sentences the learner treated as facts that were claims.

**Feedback:** Correct or incorrect with the reason. Score "n of 8".

**Starting State:** The first statement with "What does this sentence let you conclude?"

**Chapter Anchors:** The three kinds are feature, claim and plan.
</details>

## Key Takeaways

- A release note shows what a vendor shipped or announced, not what people use.
- Obsidian is local Markdown files; Roam is a hosted block graph; Notion is hosted pages and databases with typed relations.
- Early access features are provisional, and Roam details here rest on secondary sources.
- Source-available is not open source, and an open data format is a separate question from the software license.
- Compare tools by unit, link types, data location, format, sharing and agent access.

!!! mascot-celebration "You read the fine print"
    ![Zettel celebrating with raised wings and sparkles](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now compare three tools by their data models and sort an announcement into features, claims and plans. That skill will outlast every version number in this chapter.

[See Annotated References](./references.md)
