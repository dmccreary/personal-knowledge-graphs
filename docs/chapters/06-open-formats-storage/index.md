---
title: "Open Formats and Local-First Storage"
description: "Plain text, Markdown, frontmatter and open formats, and the trade-offs among local storage, cloud storage and local-first software"
generated_by: claude skill chapter-content-generator
date: "2026-12-15 16:55:49"
version: 1.11
---

# Open Formats and Local-First Storage

## Summary

This chapter covers the file formats and storage choices under a PKG: plain text, Markdown, YAML, JSON and frontmatter, and the trade-offs between local and cloud storage. It introduces open formats, local-first software and vendor lock-in. After it, students can judge how easily a note collection could be moved to another tool.

## Concepts Covered

This chapter covers the following 17 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Plain Text | 132 |
| Markdown | 101 |
| Frontmatter | 17 |
| YAML | 1 |
| JSON | 2 |
| Heading | 2 |
| Callout | 1 |
| Attachment | 1 |
| Open Format | 11 |
| Web Clipper | 1 |
| Version History | 10 |
| Proprietary Software | 10 |
| Vendor Lock-In | 4 |
| Cloud Storage | 19 |
| Sync | 1 |
| Local Storage | 6 |
| Local-First Software | 1 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Foundations of Personal Knowledge Management](../01-foundations-of-pkm/index.md)
- [Chapter 4: Knowledge Graphs and Knowledge Representation](../04-knowledge-graphs/index.md)

---

!!! mascot-welcome "Will your notes outlive the app?"
    ![Zettel waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Whooo's linked to whom, and will they still be linked after you switch tools? This chapter is about the humble files and storage choices that decide the answer. By the end you will judge how easily a note collection could move somewhere else.

Chapters 1 to 5 treated notes as ideas and graphs. A note also has to be stored as bytes, somewhere, in some format. Those choices are easy to ignore on the day you pick a tool and hard to change three years and two thousand notes later.

## Plain Text

**Plain text** is a file that contains only characters, with no hidden formatting or application-specific structure. You can open it in any text editor on any operating system, today or decades from now. The character encoding in common use is UTF-8, which covers the writing systems you are likely to need.

The value of plain text comes from what it does not require. No particular vendor has to stay in business, no license has to be renewed and no converter has to be written. A wide range of existing software already works with it: search tools find words in it, version-control systems show exactly which lines changed, scripts can rewrite it and language models can read it directly.

Plain text has limits. It cannot by itself hold an image, a table with formulas or a database relation. It holds *references* to such things. It also has no built-in structure, so a program cannot tell a title from a sentence unless some convention says how to mark one.

Worked example. Sam has the same meeting record in two forms:

| Operation | Application-specific binary file | Plain text file |
|---|---|---|
| Open on a computer without the application | Not possible | Any editor |
| Find every mention of "residency" in 500 files | Only inside the application | Any search tool |
| See what changed since last week | If the application keeps history | Line-by-line comparison |
| Let a script add a tag to every file | Needs the application's interface | A few lines of code |

## Markdown

**Markdown** is a lightweight convention for adding structure to plain text with ordinary punctuation. John Gruber introduced it in 2004. The marks are chosen so that the raw file is still readable:

```markdown
# Incident review

## Cause
The nightly report **locks** the orders table.

- Move the report to a read replica
- Add an alert on lock duration

See [the runbook](runbooks/reporting.md).
```

A **heading** is a line marked with one or more `#` characters; the number of marks gives the level. Headings are more than decoration. They divide a note into addressable sections, so that a link can point to a section, an outline can be generated and a script can add text "under Cause."

Markdown is the native or export format of many note tools, but it is not one single standard. A core syntax is shared, and each tool adds *extensions*: task checkboxes, tables, wiki links, callouts and embedded queries. CommonMark is a careful specification of the core. The extensions are where portability is lost, because a second tool may show them as literal punctuation or drop their meaning.

A **callout** is a highlighted block for a warning, tip or summary. Several tools write it as a quotation with a tag:

```markdown
> [!warning]
> Take a backup before renaming folders.
```

A tool that does not know the convention shows an ordinary quotation containing the text `[!warning]`. The words survive; the highlighting does not. That is a mild loss. A lost query or database view is a serious one.

An **attachment** is a non-text file, such as an image, PDF or recording, stored alongside notes and referred to from them. Attachments are the part of a vault most often broken by a move, because the reference is a file path. Keep them in one predictable folder, use relative paths and give them meaningful names.

!!! mascot-thinking "The file is the contract"
    ![Zettel pondering with one wing on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    An application shows you a lovely page, but what you actually own is what would remain if the application vanished. Open one of your notes in a bare text editor now and then; what you see there is the real thing.

## Frontmatter, YAML and JSON

**Frontmatter** is a block of metadata at the very top of a text file, separated from the body by a line of three hyphens before and after. It is where a Markdown note keeps the properties of Chapter 4.

```markdown
---
type: decision
status: accepted
date: 2026-06-12
owner: "[[Ana Silva]]"
tags: [database, incident]
---
# Move reporting to a read replica
```

Frontmatter turns a page of prose into something that also behaves like a record. A script or a database view can list every accepted decision, sorted by date, without understanding a word of the body.

The block is usually written in **YAML**, a data format designed to be read and written by people. It uses `key: value` lines, indentation for nesting and hyphens or brackets for lists. YAML is convenient and has sharp edges. A value containing a colon must be quoted, or the block fails to parse. A link such as `[[Ana Silva]]` must also be quoted, because brackets mean "list" to YAML.

**JSON** is a data format that uses braces, brackets and quoted keys. It is stricter and noisier than YAML, which makes it a better choice for programs to exchange data and a worse one for hand editing. The same record in JSON:

```json
{ "type": "decision", "status": "accepted", "date": "2026-06-12",
  "owner": "Ana Silva", "tags": ["database", "incident"] }
```

!!! mascot-tip "Quote it and move on"
    ![Zettel holding up a glowing lightbulb](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    If a frontmatter value has a colon, a bracket or a leading special character, put double quotes around it. One pair of quotes is cheaper than an afternoon spent wondering why a note lost all its properties.

## Open Formats

An **open format** is a file format whose specification is published and which anyone may implement without permission or fee. Plain text, Markdown, JSON, CSV, PNG and PDF are examples. A closed format is defined by one vendor's software and may be readable only by it.

Openness of format is not the same as openness of software. A proprietary application can store open formats, and an open-source application can store data in a layout that only it understands. Ask two separate questions:

1. Can another program read my files and get the *content*?
2. Can another program also get the *structure*, meaning links, properties and relationships?

A tool can answer yes to the first and no to the second. An export that produces one Markdown file per page, but turns every database relation into plain text, has preserved your words and discarded your graph.

A **web clipper** is a browser extension that saves a web page, or a selection, into your notes. A good one saves Markdown with the source address and the date clipped, which gives you an open copy that survives the page being changed or removed. A clip is a literature note's raw material and not the note itself; it still needs a sentence saying why you kept it. Respect the copyright of what you save, and keep clips for your own use.

## Version History

**Version history** is a record of earlier states of a file or note, so that you can see what changed and restore an older one. It protects against a slip of the hand, a bad bulk edit and, increasingly, an AI agent that rewrites more than it was asked to.

It comes in several strengths. An editor's undo lasts until you close the file. A sync service may keep old versions for a limited period that depends on your plan. A version-control system such as Git keeps every committed state, with a message saying why, for as long as you keep the repository. For plain-text vaults Git is a strong option:

```bash
git init
```

```bash
git add . && git commit -m "Vault before renaming project folders"
```

Making a commit before any risky operation turns a potential disaster into a one-line restore. Version history is not a backup if it lives only on the same disk as the files.

## Proprietary Software and Vendor Lock-In

**Proprietary software** is software whose source code and reuse rights are held by its owner, who sets the terms of use. Much excellent note software is proprietary. It is a fact to plan around and not a defect.

**Vendor lock-in** is the condition in which leaving a product costs so much that you stay even when you would rather not. Lock-in comes from any of these:

- data stored only on the vendor's servers
- export that loses structure
- features with no equivalent elsewhere, on which your habits depend
- shared links and integrations that others rely on

Worked example. Sam estimates the cost of leaving two tools, each holding 2,000 notes. In the first, notes are Markdown files with wiki links and frontmatter. Another editor opens them on the first day; only embedded queries must be rewritten. In the second, notes live on a server and export as pages in which relations between databases become plain names. Rebuilding the relations for even 300 records, at three minutes each, is 15 hours of work. The numbers are illustrative, but the method is not: list what would not survive, and price the repair.

This is not only theoretical. The AI note app Mem announced in November 2026 that it will shut down on January 15, 2027. When a service closes, the quality of its export decides what users keep.

#### Diagram: Note Portability Checker

<iframe src="../../sims/note-portability-checker/main.html" width="100%" height="656px"></iframe>

[Run Note Portability Checker Fullscreen](../../sims/note-portability-checker/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Note Portability Checker</summary>
Type: microsim
**sim-id:** note-portability-checker<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge whether each of eight features of a note survives a move to a plain Markdown editor fully, partly or not at all.

**Prerequisites:** plain text, Markdown, extension, frontmatter, attachment, open format (sections above).

**Evidence of Mastery:** The learner rates each of eight features. A rating is correct when it matches the table. Mastery is 6 of 8.

**Misconceptions:** (1) If the file opens, nothing was lost. (2) Every Markdown feature is standard.

**Instructional Rationale:** Judging features one at a time makes the learner apply the difference between keeping content and keeping behavior.

**Content:**

The receiving editor reads UTF-8 text and core Markdown, shows relative images, and knows nothing about wiki links, callouts or queries.

| # | Feature | Rating | Why (shown as feedback) |
|---|---|---|---|
| 1 | Headings written with # | Survives | Core Markdown |
| 2 | Paragraphs and bulleted lists | Survives | Core Markdown |
| 3 | Frontmatter properties | Partly | The text is kept but the editor does not treat it as properties |
| 4 | A wiki link in double brackets | Partly | The title is readable but not clickable |
| 5 | A warning callout | Partly | Shown as an ordinary quotation |
| 6 | An image with a relative path, copied with the note | Survives | The path still resolves |
| 7 | An image referenced by an address on the old vendor's server, after the account closes | Lost | The file is no longer reachable |
| 8 | A live query that lists open tasks | Lost | Only the query text remains; no list is produced |

**Provenance:** Constructed from the chapter's description of core Markdown and extensions; the receiving editor is hypothetical and labeled "illustrative".

**Rules:** Ratings are Survives, Partly or Lost. One attempt per feature.

**Learner Activity:**

1. The learner sees a feature in the original tool and predicts its rating.
2. The sim shows how the receiving editor displays it.
3. After eight features, the sim lists what would need repair.

**Feedback:** Correct: "Yes: " plus the reason. Incorrect: the rating and the reason. Score "n of 8".

**Starting State:** The first feature with the question "What will the new editor show?"

**Chapter Anchors:** A tool can preserve content while discarding structure.
</details>

## Local Storage, Cloud Storage and Sync

**Local storage** means the authoritative copy of your files is on a device you control. You can read them without a network, and nobody can withdraw your access. You are also responsible for backups and for getting files between devices.

**Cloud storage** means the authoritative copy is on a provider's servers, reached over the network. You get access from anywhere, easier sharing and backups run by someone else. In exchange, the provider's availability, terms, pricing and security practices become yours.

**Sync** is the process that keeps copies on several devices consistent. Sync is not the same as backup. A sync service faithfully copies a deletion or a corrupted file to every device. When two devices edit the same note while disconnected, sync must either merge the changes or keep a conflicting copy, so check periodically for files marked as conflicts.

| Question | Local storage | Cloud storage |
|---|---|---|
| Works offline | Yes | Often limited |
| Sharing with others | Extra setup | Built in |
| Who can read the data | Whoever has the device | Also the provider, unless end-to-end encrypted |
| If the company closes | Files remain | Access ends, after whatever notice is given |
| Backup | Your job | Partly the provider's |

## Local-First Software

**Local-first software** is designed so that the primary copy of your data lives on your devices, the application works fully offline, and syncing and collaboration are added on top. The term was popularized by a 2019 essay from the research lab Ink & Switch. It tries to keep the ownership of local files with the convenience of cloud services.

Among the tools in this book, Anytype describes itself as local-first and end-to-end encrypted: data is stored on the device and then synced. Obsidian stores notes as local Markdown files and offers a paid sync service. *Local-first* describes where the data lives and *open format* describes whether something else can read it, so check both.

## Key Takeaways

- Plain text is readable by almost any software; Markdown adds readable structure to it.
- Tool-specific extensions are where content survives a move but behavior does not.
- Frontmatter, usually YAML, gives a note queryable properties; JSON suits program-to-program exchange.
- An open format must preserve structure, not only words, to protect you.
- Sync is not backup, and version history on one disk is not backup either.
- Judge lock-in by listing what would not survive and estimating the repair.

!!! mascot-celebration "Built to last"
    ![Zettel celebrating with raised wings and sparkles](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now read frontmatter, spot the features that would not survive a move and tell sync from backup. Hoot-hoot, that's a keeper, in an open format.

[See Annotated References](./references.md)
