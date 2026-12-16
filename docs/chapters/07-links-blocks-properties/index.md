---
title: "Links, Blocks, Properties and Canvases"
description: "Wiki links and aliases, blocks and transclusion, properties and database views, canvases, vaults and workspaces, and typed objects"
generated_by: claude skill chapter-content-generator
date: "2026-12-15 16:55:49"
version: 1.11
---

# Links, Blocks, Properties and Canvases

## Summary

This chapter covers how modern tools structure notes: wiki links and aliases, blocks and block references, properties and database views, canvases, vaults and workspaces. It also introduces types and object-based notes. After it, students can describe how a tool stores a link and which structure it allows beyond the link.

## Concepts Covered

This chapter covers the following 18 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Wiki Link | 23 |
| Alias | 1 |
| Block | 20 |
| Transclusion | 1 |
| Block Reference | 7 |
| Outline | 1 |
| Property Field | 16 |
| Database View | 11 |
| Canvas | 3 |
| JSON Canvas | 1 |
| Query Block | 1 |
| Vault | 13 |
| Workspace | 8 |
| Block-Based Graph | 6 |
| Bidirectional Link | 6 |
| Type | 2 |
| Object-Based Notes | 1 |
| Whiteboard Canvas | 1 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Foundations of Personal Knowledge Management](../01-foundations-of-pkm/index.md)
- [Chapter 2: Note-Taking Methods and Linked Notes](../02-note-taking-methods/index.md)
- [Chapter 3: Graph Foundations for Linked Notes](../03-graph-foundations/index.md)
- [Chapter 4: Knowledge Graphs and Knowledge Representation](../04-knowledge-graphs/index.md)
- [Chapter 5: Property Graphs, Cypher and GQL, and the Legacy Semantic Web](../05-property-graphs-queries/index.md)
- [Chapter 6: Open Formats and Local-First Storage](../06-open-formats-storage/index.md)

---

!!! mascot-welcome "Small pieces, loosely hooted"
    ![Zettel waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Whooo's linked to whom, and at what size? Modern tools let you link a page, a paragraph or a single bullet, and then show the same notes as a table or a board. By the end of this chapter you will say how a tool stores a link and what structure it allows beyond the link.

Chapter 6 showed what is in a file. This chapter looks at the structures that current tools build inside and on top of files. The names vary by product, so each idea is defined first and the products come in Chapter 8.

## Wiki Links and Aliases

A **wiki link** is a link written by putting a note's title in double square brackets, as in `[[Order API]]`. The convention comes from wikis, where it let authors link pages without typing addresses. Two refinements are common. `[[Order API|the orders service]]` displays different text while pointing at the same note. `[[Order API#Failure modes]]` points at a heading inside the note.

Typing `[[` usually opens a list of existing titles. That list is more important than it looks: it is the moment when you find out that the note already exists and link to it instead of creating a near duplicate.

An **alias** is an alternative name by which a note can be found and linked. In several tools it is declared as a property:

```yaml
---
aliases: [Orders service, order-api]
---
```

Aliases let one vertex answer to many names, which repairs the "one thing, several names" problem of Chapter 3. Add an alias when you notice yourself typing a second name for something.

## Bidirectional Links

A **bidirectional link** is a link that the tool makes navigable from both ends: you write it once, and it appears as a backlink on the target without further work. The stored information is still directed, because one note contains the text and the other does not. The bidirectionality is something the software computes by indexing all notes.

That difference matters when notes leave the tool. The `[[link]]` travels inside the text. The backlink list does not exist in any file, and the receiving tool must compute it again or go without.

## Blocks, Block References and Transclusion

A **block** is a unit of content smaller than a page that the tool treats as an object: a paragraph, a list item, a heading or a code sample. In an **outline** editor, everything is a bulleted item that can be indented under another, folded, moved and addressed. An outline is a tree of blocks inside a page, and indentation carries meaning: a bullet under "Risks" is understood to be a risk.

A **block reference** is a link to one particular block and not to a whole page. For it to keep working, the block needs its own identifier, which the tool generates. In Markdown-file tools the identifier is often written at the end of the line:

```markdown
Reports must not run on the primary database. ^rule-reporting
```

Elsewhere, `[[Database rules#^rule-reporting]]` points at exactly that sentence.

**Transclusion** is displaying the content of one note or block *inside* another, by reference and without copying. Several tools write it as a link with a leading exclamation mark, `![[Database rules#^rule-reporting]]`. Edit the source and every place that transcludes it updates.

Worked example. Sam's reporting rule appears in a design document, an onboarding note and an incident review. Compare the two approaches.

| Event | Three copies | One block, transcluded twice |
|---|---|---|
| The rule changes | Edit three places; one is usually missed | Edit the source once |
| "Where is this rule used?" | Search for the wording | Read the block's references |
| The note is exported to a tool without transclusion | Text is complete | Readers may see only the link syntax |

The last row is the catch. Transclusion buys consistency and spends portability.

!!! mascot-thinking "An address for a sentence"
    ![Zettel pondering with one wing on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Once a single sentence has its own identifier, it can be a vertex in its own right. The graph stops being a graph of documents and starts being a graph of statements.

## Block-Based Graphs

A **block-based graph** is one in which blocks, and not only pages, are the vertices that can be referenced and queried. Roam Research popularized the design: every bullet is a block with its own identity, so a block can appear in many places while remaining one block.

The finer grain gives precision. "What have I said about caching?" can return the eleven relevant bullets and not eleven long pages. It also raises the stakes of editing, since one wrong change to a block affects every place that refers to it. A third-party newsletter reported that Roam fixed block corruption during agent edits in mid-2026, a report graded *secondary* in this book.

## Property Fields and Database Views

A **property field** is a named, typed slot for a value on a note, such as *status* or *due date*, shown by the tool as a form field and stored as metadata. It is the user-interface face of the properties from Chapters 4 and 6.

A **database view** is a presentation of many notes as records: a table, a list, a calendar or a board, filtered and sorted by their property fields. The view stores the *question* (which notes, which columns, what order) and not a copy of the data. Obsidian calls its version Bases; Notion is built around databases.

Suppose three decision notes have these properties:

| Note | status | owner | date |
|---|---|---|---|
| Use read replica | accepted | Ana | 2026-06-12 |
| Reject vendor B | accepted | Sam | 2026-03-04 |
| Nightly batch at 02:00 | superseded | Sam | 2025-11-20 |

A view with the filter `status = accepted`, sorted by date, shows the first two rows. Add a fourth note with `status: accepted` and it appears without anyone editing the view. Change one note to `status: Accepted` and, depending on the tool, it may silently drop out. Views reward consistent values, which is what templates and controlled vocabularies provide.

A **query block** is a query written inside a note whose results are displayed in place. It might list all unfinished tasks that mention a project, or all meeting notes from the last week. It is a saved question living next to the prose that explains why you ask it. Query syntax is specific to each tool, so query blocks rarely survive a move.

#### Diagram: Link and Block Structure Explorer

<iframe src="../../sims/link-block-structure-explorer/main.html" width="100%" height="716px"></iframe>

[Run Link and Block Structure Explorer Fullscreen](../../sims/link-block-structure-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Link and Block Structure Explorer</summary>
Type: microsim
**sim-id:** link-block-structure-explorer<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** infer<br/>
**Learning Objective:** The learner will infer what each note displays after an edit to a source block, for wiki links, block references, transclusions and copies.

**Prerequisites:** wiki link, block, block reference, transclusion (sections above).

**Evidence of Mastery:** For four edits the learner predicts which of three notes change what they display. A prediction is correct when the selected set matches the table. Mastery is 3 of 4.

**Misconceptions:** (1) A block reference copies the text. (2) A link shows the target's content.

**Instructional Rationale:** Predicting the effect of an edit reveals whether the learner knows what is stored in each note.

**Content:**

Source note "Database rules" holds block R: "Reports must not run on the primary database."
Note A contains a transclusion of R. Note B contains a plain copy of R's sentence. Note C contains a wiki link to "Database rules".

| # | Edit | Notes whose displayed text changes | Why (shown as feedback) |
|---|---|---|---|
| 1 | Change "must not" to "should not" in R | A | Only the transclusion reads the source |
| 2 | Delete block R | A | The transclusion loses its content; the copy and link are unaffected |
| 3 | Add a second rule below R | none | Only block R is transcluded, and a link shows only the title |
| 4 | Rename the note to "Data platform rules" in a tool that updates links on rename | C | The link's visible title changes; A shows the same block text |

**Provenance:** Synthetic notes; labeled "illustrative". Behavior follows the definitions in this chapter.

**Rules:** Displayed text means what a reader sees in the note, not the stored source. The tool updates links on rename.

**Learner Activity:**

1. The learner reads the three notes and the source.
2. The learner predicts which notes change, then applies the edit.
3. The learner can reveal the stored text of each note to see why.

**Feedback:** One attempt per edit. Correct or incorrect with the reason. Score "n of 4".

**Starting State:** The source and three notes, with the question "Which of these three actually holds the sentence?"

**Chapter Anchors:** Transclusion displays content by reference; a copy does not update.
</details>

## Canvases

A **canvas** is a two-dimensional surface on which you place cards, notes and images and draw connections between them. Where a graph view is computed for you, a canvas is arranged by you, and position carries meaning because you chose it. A **whiteboard canvas** is the freeform variant, used for sketching and group thinking, with shapes, drawings and grouping. Heptabase is organized around whiteboards of cards.

**JSON Canvas** is an open file format for canvases, published by the Obsidian team. A canvas is stored as a list of nodes, each with a position and size, and a list of edges joining them:

```json
{
  "nodes": [
    {"id": "n1", "type": "file", "file": "Order API.md", "x": 0,   "y": 0, "width": 240, "height": 80},
    {"id": "n2", "type": "text", "text": "Locks at 02:00", "x": 360, "y": 0, "width": 240, "height": 80}
  ],
  "edges": [
    {"id": "e1", "fromNode": "n2", "toNode": "n1", "label": "affects"}
  ]
}
```

Notice that this is a small graph with layout attached. The edge has a label, so a canvas can record a typed relationship that the underlying notes do not. It records it *in the canvas file*, so a query over the notes will not find it.

!!! mascot-warning "Meaning hiding in the arrows"
    ![Zettel raising a wing in caution](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A canvas invites you to express relationships that exist nowhere else. If an arrow states something you will want to query or keep, also write it into one of the notes as a link or property.

## Vaults and Workspaces

A **vault** is a folder of notes and attachments that a tool treats as one graph. Links, search, backlinks and settings operate within it. The word is Obsidian's, and it is useful generally. A **workspace** is the corresponding unit in a hosted tool: a space on the vendor's server, with members and permissions, holding pages and databases.

The boundary matters because links generally do not cross it. A person who keeps one vault for work, one for study and one for home has three graphs and no edges between them. The case study of Obsidian users noted that a folder structure that works for one vault becomes confusing across three. Separate when access or ownership differs, such as employer and personal material, and otherwise prefer one.

## Types and Object-Based Notes

A **type** is a declared category of note that defines which properties its instances have. **Object-based notes** are a design in which every item is an object of some type: a Person, a Book, a Meeting, a Decision. Creating a Person gives you the person fields at once, and every Person can be listed and queried.

Tana, Capacities, Anytype and Heptabase offer typed objects or typed tags. In Anytype every object has exactly one Type. The difference from a tagged Markdown note is where the rule lives.

| | Tagged Markdown note | Typed object |
|---|---|---|
| Declaring the kind | Write `#person` or a property | Choose the type |
| Expected fields | By convention or template | Defined by the type |
| A missing field | Invisible unless you look | Shown as an empty slot |
| Portability | Plain text travels | Type definitions may not |

A typed object is the closest note-taking equivalent of the labeled vertex in Chapter 5. It makes queries dependable and ties the meaning of your notes more closely to one product.

## Key Takeaways

- A wiki link travels in the text; its backlink is computed by the tool.
- Block references and transclusion give sentences identities, trading portability for consistency.
- Property fields plus database views turn notes into queryable records.
- A canvas stores a hand-arranged graph; relationships drawn there are not in the notes.
- Vaults and workspaces are boundaries that links usually do not cross.
- Typed objects move the schema from your habits into the tool.

!!! mascot-celebration "Blocks and tackled"
    ![Zettel celebrating with raised wings and sparkles](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now tell a link from a transclusion, read a JSON Canvas file and explain what a type adds that a tag does not. That is the structure layer handled.

[See Annotated References](./references.md)
