---
title: "Knowledge Graphs and Knowledge Representation"
description: "Knowledge graphs and the two meanings of PKG, registries and repositories, metadata, identifiers, typed links, schemas and vocabularies"
generated_by: claude skill chapter-content-generator
date: "2026-12-15 16:53:36"
version: 1.11
---

# Knowledge Graphs and Knowledge Representation

## Summary

This chapter defines knowledge graphs, knowledge bases, registries and repositories, and separates the research meaning of a personal knowledge graph from the note-taking meaning. It covers metadata, typed links, schemas, taxonomies, controlled vocabularies and ontologies. After it, students can explain how a PKG differs from other knowledge graphs and what makes a link typed.

## Concepts Covered

This chapter covers the following 25 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Knowledge Graph | 59 |
| Personal Knowledge Graph | 31 |
| Enterprise Knowledge Graph | 19 |
| Knowledge Base | 5 |
| Knowledge Repository | 2 |
| Data Model | 20 |
| Metadata | 31 |
| Knowledge Registry | 2 |
| Registry Versus Repository | 1 |
| Property | 52 |
| Typed Link | 22 |
| Untyped Link | 1 |
| Identifier | 47 |
| Provenance | 5 |
| Schema | 5 |
| Taxonomy | 2 |
| Controlled Vocabulary | 6 |
| Thesaurus | 2 |
| Ontology | 1 |
| Vocabulary Reuse | 2 |
| Schema.org | 1 |
| Wikidata | 1 |
| Two Meanings of PKG | 1 |
| Spiderweb Shape | 2 |
| User-Centered Graph | 1 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Foundations of Personal Knowledge Management](../01-foundations-of-pkm/index.md)
- [Chapter 2: Note-Taking Methods and Linked Notes](../02-note-taking-methods/index.md)
- [Chapter 3: Graph Foundations for Linked Notes](../03-graph-foundations/index.md)

---

!!! mascot-welcome "One name, two animals"
    ![Zettel waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Whooo's linked to whom? Researchers and note-takers both say "personal knowledge graph," and they do not always mean the same beast. By the end of this chapter you will tell them apart and explain what turns a plain link into a typed one.

Chapter 3 gave you graphs, entities, relationships and types. This chapter puts them together into the structure the book is named after, then adds the supporting machinery that keeps a graph usable as it grows: metadata, identifiers, provenance and agreed vocabularies.

## Knowledge Graphs

A **knowledge graph** is a graph in which the vertices stand for entities, the edges stand for meaningful relationships between them, and both carry enough description (names, types, attributes) for a person or program to interpret them. Three things separate it from an arbitrary graph:

1. The vertices refer to things in some world: people, systems, ideas, sources.
2. The edges say something that can be true or false, such as *Sam owns the order API*.
3. The meaning is recorded in the data, not only in the reader's head.

The third point is the one that matters most. A drawing of boxes and arrows from a whiteboard is a graph, and on the day it was drawn everyone knew what the arrows meant. A month later it is a puzzle. A knowledge graph writes the meaning down.

Worked example. Sam's notes contain these statements about a project:

```text
(Sam Rivera: Person)  -[owns]->     (Order API: System)
(Order API: System)   -[reads]->    (Orders table: Data store)
(Vendor B: Vendor)    -[fails]->    (EU data residency: Requirement)
(Project Atlas)       -[rejected]-> (Vendor B: Vendor)
```

From these four statements a program can answer questions that no single statement contains. *Why was Vendor B rejected?* Follow Vendor B to the requirement it fails. *Which requirements have affected Project Atlas?* Follow rejections to vendors, then failures to requirements. The answers come from combining statements, which is what a graph is for. The notation above is informal; [Chapter 5](../05-property-graphs-queries/index.md) introduces real query languages.

Knowledge graphs range from very small to very large, and the same structure serves them all. What changes with size is who curates them, how strict the rules are and what goes wrong.

## Knowledge Bases, Repositories and Registries

Four related terms are often used loosely. It is worth keeping them apart.

A **knowledge base** is any organized collection of knowledge that is meant to be queried: help articles, a wiki, a set of rules, a vault of notes. It need not be a graph. Its defining feature is that you can ask it something and get back what is relevant. A folder of scanned pages with no text and no index holds information but is a poor knowledge base, because nothing can be retrieved from it except by reading.

A **knowledge repository** is the storage side: the place where the items themselves are kept, such as documents, notes or records. A shared drive is a repository. It may or may not be organized well enough to deserve the name knowledge base.

A **knowledge registry** stores descriptions *about* items and not the items: their names, definitions, types, owners and locations. A company glossary with a named steward for each term is a registry. So is a catalog of datasets.

## Registry Versus Repository

The distinction is between *the thing* and *the record that tells you the thing exists and what it means*.

| | Registry | Repository |
|---|---|---|
| Holds | Metadata: names, definitions, types, locations | The content itself |
| Answers | "What does this term mean, and where is it?" | "What does this note say?" |
| Typical size | Small and curated | Large and constantly changing |
| Who changes it | A few stewards, through review | Many authors, freely |
| Example | A business glossary | A folder of Markdown notes |

A library shows the difference plainly: the catalog is a registry and the shelves are a repository. You can search the catalog without touching a book, and the catalog entry survives when a book moves to another shelf. The metadata registry model is standardized in ISO/IEC 11179, which also gives rules for writing good definitions. See [Registry vs. Repository](../../concepts/registry-vs-repository.md) for how this applies to sharing notes across an organization.

## Personal and Enterprise Knowledge Graphs

A **personal knowledge graph** (PKG) is a knowledge graph that records what matters to one person and is controlled by that person. In everyday use it usually means a linked-note collection, the personal knowledge base of Chapter 1 with its connections treated as data.

An **enterprise knowledge graph** (EKG) records what matters to a whole organization: its customers, products, systems, people and terms. It draws on many sources, is governed by named people and feeds applications such as search and reporting. The two differ less in structure than in the rules around them.

| Aspect | Personal knowledge graph | Enterprise knowledge graph |
|---|---|---|
| Who decides what goes in | One person | A team, under policy |
| Cost of an inconsistency | The author is briefly confused | Many systems give wrong answers |
| Rules | Few, optional | Many, enforced |
| Speed of adding knowledge | Seconds | Often a review process |
| Access | Private by default | Role-based, by policy |

Connecting the two without destroying the speed of the first or the consistency of the second is the subject of [Chapter 19](../19-enterprise-integration/index.md).

## Two Meanings of PKG

The phrase has two lineages, and this book keeps them apart. The **two meanings of PKG** are these.

In **information-retrieval research**, Balog and Kenter proposed in a 2019 position paper that a personal knowledge graph is a resource of structured information about entities personally related to its user, such as their family, their devices or their regular restaurant. It exists mainly so that an assistant or service can personalize what it does. A 2024 survey in the journal *AI Open* emphasizes two points in its definition: one individual owns the data, and the main purpose is to deliver personalized services.

In **note-taking practice**, "PKG" describes the linked-note vaults that people build by hand in tools such as Obsidian, Roam Research and Notion, often called a second brain. Its purpose is to help the author think, remember and write.

| Question | Research meaning | Note-taking meaning |
|---|---|---|
| What are the vertices? | Entities in the user's life | Notes and concepts |
| Who builds it? | Mostly software, from data sources | Mostly the person |
| Who reads it? | An assistant or application | The person, and increasingly agents |
| Typical question | "Book my usual table" | "What did I decide about caching?" |

The two have met less than you might expect. A text search of the 2024 survey found no mention of Obsidian or Roam. AI agents that read note vaults are now bringing the two closer, since a hand-built vault becomes a data source for a personalized service.

## Spiderweb Shape and the User-Centered Graph

The research definition has a distinctive **spiderweb shape**: the user sits at the center, and entities connect outward from the user in threads, with links onward to external sources. A **user-centered graph** is one organized this way, with the person as the anchor that gives everything else its relevance. "My dentist" is meaningful only relative to *my*.

A note vault does not usually look like this. You rarely write a note about yourself and link every other note to it, because the authorship is implied. The shape becomes explicit when an agent must reason about "my manager" or "my last meeting with the vendor," and needs a vertex that stands for you.

!!! mascot-thinking "You are the node nobody drew"
    ![Zettel pondering with one wing on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Every link in your vault has a silent beginning: "I think that..." or "I met...". Software cannot see that silent part, so write it down when it matters who said or decided something.

## Data Models, Properties and Metadata

A **data model** is a description of what kinds of things are stored and how they may be connected. "Notes, folders and links" is a data model. So is "vertices with labels and properties, joined by typed edges." Choosing a tool means accepting its data model, which limits what you can record and therefore what you can ask. A table can hold a list of meetings easily and a chain of dependencies only awkwardly. A graph handles the chain naturally.

A **property** is a named value attached to a vertex or an edge, such as `status: proposed` or `since: 2025-03-01`. It is the data-model counterpart of the attribute from Chapter 3: *attribute* describes the thing in the world, and *property* is how a particular system stores it. Each property has a name, a value and a value type, such as text, number, date, yes-or-no or list.

Value types matter more than they appear to. Compare:

```yaml
due: next Friday
due: 2026-12-18
```

The first is readable but cannot be sorted or compared, and it changes meaning every week. The second can answer "what is overdue?" When you invent a property, decide its type and stick to it. Properties on *edges* are just as useful. On the edge *Sam owns Order API* you might record `since: 2025-03-01`, which lets you ask who owned the system when an incident happened.

**Metadata** is data about data. The body of a note is its content; its creation date, author, tags and type are metadata. Metadata is what lets software filter and sort notes without understanding their prose. The line between content and metadata depends on use: a meeting's date is metadata about the note and also a fact about the meeting. Do not spend effort on the philosophy. Ask whether you will ever want to filter by it.

## Identifiers

An **identifier** is a value that picks out exactly one item and keeps doing so. People identify notes by title, which is convenient and fragile. Titles get renamed, two notes may deserve the same title, and a title that is unique in your vault will collide with someone else's when vaults are merged.

A good identifier is:

- **Unique.** No two items share it.
- **Stable.** It does not change when the item is renamed or moved.
- **Opaque enough.** It does not encode facts that might change, such as the current team.

Worked example. A note titled "Order API" is linked from forty places. The team renames the system "Order Service." If links are stored by title, every one must be rewritten, and copies of notes held outside the tool will now point nowhere. If each note also has a stable identifier, the title is just a label that can change freely:

```yaml
id: sys-0042
title: Order Service
aliases: [Order API]
```

Note tools vary in how they handle this. Some rewrite links for you when you rename a note inside the tool. That works until the rename happens outside the tool, or the link lives in a system the tool does not control. When knowledge leaves one vault, identifiers are what allow it to be matched up again, which is why they carry so much weight in the chapters on import and integration. On the web, the same role is played by the URI, covered in Chapter 5.

## Provenance

**Provenance** is the record of where a piece of knowledge came from: who asserted it, when, from which source and by what process. "Vendor B cannot keep data in the EU" means something different if it came from the vendor's contract, from a colleague's recollection or from an AI summary of a meeting.

Provenance matters for three practical acts: checking a claim, deciding between two claims that disagree and knowing what else to re-examine when a source turns out to be wrong. It can be as light as one line:

```yaml
source: "[[2026-06-09 Incident review]]"
asserted_by: "[[Ana Silva]]"
asserted_on: 2026-06-09
method: meeting
```

As AI tools write more into people's notes, one extra piece of provenance becomes valuable: whether a person or a model wrote the statement, and whether a person has checked it.

## Typed Links and Untyped Links

An **untyped link** records that two notes are connected and nothing more. A standard wiki link is untyped: `[[EU data residency]]`. The surrounding sentence may explain the connection to a human reader, but the link itself carries no machine-readable meaning.

A **typed link** records what kind of connection it is. Many Markdown tools express this through a named property whose value is a link:

```yaml
type: Vendor
fails: "[[EU data residency]]"
assessed_by: "[[Sam Rivera]]"
```

Now `fails` and `assessed_by` are relationship types, and each link can be queried by kind. The difference shows in what you can ask.

| Question | Untyped links | Typed links |
|---|---|---|
| Which notes mention EU data residency? | Yes | Yes |
| Which vendors *fail* it? | Only by reading each note | Yes, directly |
| Which requirements has each vendor failed? | No | Yes |
| What did Sam assess, as opposed to merely mention? | No | Yes |

The cost is that someone must choose the type. Untyped links are faster to write and never wrong about the kind of relationship, because they claim nothing. A sensible practice is to link freely while capturing and to add types for the few relationships you actually query.

#### Diagram: Typed Versus Untyped Links

<iframe src="../../sims/typed-versus-untyped-links/main.html" width="100%" height="774px"></iframe>

[Run Typed Versus Untyped Links Fullscreen](../../sims/typed-versus-untyped-links/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Typed Versus Untyped Links</summary>
Type: graph-model
**sim-id:** typed-versus-untyped-links<br/>
**Library:** vis-network<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** differentiate<br/>
**Learning Objective:** The learner will differentiate questions that untyped links can answer from questions that require typed links, for six questions about one small graph.

**Prerequisites:** typed link, untyped link, entity type, edge label (section above and Chapter 3).

**Evidence of Mastery:** For each question the learner predicts "untyped is enough" or "needs types" before seeing the graph queried. Correct answers are in the table. Mastery is 5 of 6.

**Misconceptions:** (1) A well-written sentence around a link lets software know the relationship. (2) Typed links are needed for every question.

**Instructional Rationale:** Predicting before the graph is switched between the two forms makes the learner identify which information each question depends on.

**Content:**

Vertices: Vendor A, Vendor B, Vendor C (Vendor); EU residency, Single sign-on (Requirement); Sam (Person).

Typed edges: Vendor A meets EU residency; Vendor B fails EU residency; Vendor C meets EU residency; Vendor C fails Single sign-on; Sam assessed Vendor B; Sam recommended Vendor A. In the untyped view, every edge reads "links to" with the same direction.

| # | Question | Correct answer | Why (shown as feedback) |
|---|---|---|---|
| 1 | Which vendors are connected to EU residency? | Untyped is enough | Any connection counts |
| 2 | Which vendors fail EU residency? | Needs types | Meets and fails look identical untyped |
| 3 | What is connected to Sam? | Untyped is enough | No kind of connection is asked for |
| 4 | Which vendor did Sam recommend? | Needs types | Assessed and recommended differ only by type |
| 5 | Is Vendor C connected to single sign-on? | Untyped is enough | Existence of a link answers it |
| 6 | Which vendors meet every listed requirement they have been checked against? | Needs types | The outcome of each check is in the edge type |

**Provenance:** Synthetic vendor assessment; labeled "illustrative".

**Rules:** One prediction per question. The typed answers are: question 2, Vendor B; question 4, Vendor A; question 6, Vendor A.

**Learner Activity:**

1. The learner reads a question and predicts.
2. The sim shows the answer obtainable from the chosen view, highlighting the edges used.
3. The learner can switch between the typed and untyped views of the same graph at any time after predicting.

**Feedback:** Correct: "Yes: " plus the reason. Incorrect: the correct category and reason. Score "n of 6".

**Starting State:** The untyped view with question 1 and "Can you answer this from lines alone?"

**Chapter Anchors:** An untyped link records only that two notes are connected; a typed link records what kind of connection.
</details>

## Schemas, Controlled Vocabularies and Thesauri

A **schema** is a stated set of rules about what a data model may contain in a particular case: which types exist, which properties each has, which values are allowed and which relationships may join which types. "Every Decision has a date and an owner; `status` is one of proposed, accepted or superseded" is a small schema. A data model says what *kind* of structure is possible; a schema says what *your* structure should look like.

A schema can be enforced, so that bad data is rejected, or merely documented, so that violations can be found later. Personal graphs usually do best with the second, because rejecting input at capture time is how people stop capturing.

A **controlled vocabulary** is an agreed list of terms to be used for some purpose, in place of whatever word comes to mind. Without one, tags drift:

```text
Before:  #meeting  #meetings  #mtg  #sync  #standup
After:   #meeting  (with "standup" recorded as a kind of meeting)
```

Five tags that each find a fraction of your meetings become one tag that finds all of them. Keep the list short, keep it somewhere visible and prune it at your weekly review. A controlled vocabulary for metadata values, such as the three allowed statuses above, pays off even more than one for tags, because queries depend on exact values.

A **thesaurus** is a controlled vocabulary with relationships among its terms: this term is *preferred* over that synonym, this one is *broader* than that one, these two are *related*. A thesaurus lets a search for "database" also find notes filed under "data store."

## Taxonomies and Ontologies

A **taxonomy** is a controlled vocabulary arranged as a hierarchy from general to specific: *System* contains *Service*, which contains *API*. It lets you ask a broad question and include the narrow cases.

An **ontology** goes further. It defines the classes of things, the relationships that may hold between them and logical rules about both, precisely enough that software can draw conclusions that were never stated. An ontology might say that whatever *reads* something *depends on* it, so that a dependency query includes all readers without anyone recording a dependency.

Each step along this line adds meaning and adds maintenance:

| Structure | Adds | Personal use |
|---|---|---|
| Controlled vocabulary | Agreed terms | Recommended |
| Taxonomy | Broader and narrower | Useful for a few areas |
| Thesaurus | Synonyms and related terms | Occasionally |
| Ontology | Typed relationships and inference rules | Rarely needed |

This book does not teach formal ontology engineering. Recognize the term, and reach for the lightest structure that answers your questions.

!!! mascot-warning "Ontology before notes"
    ![Zettel raising a wing in caution](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A common trap is designing a beautiful type system before writing fifty notes, then finding that real notes do not fit it. Start with two or three types drawn from notes you already have, and add more when a question demands it.

## Reusing Vocabularies

**Vocabulary reuse** means adopting terms that others have already defined instead of inventing your own. If two systems both use the same name for "a person's employer," combining their data needs no translation. Reuse also saves you from design mistakes that others have already made and fixed.

**Schema.org** is a widely used shared vocabulary, launched in 2011 by major search engine companies, for describing things such as people, organizations, events and creative works. Web pages embed it so that search engines can understand them. In a vault you can borrow its names: use `Person`, `Event` and `jobTitle` rather than private inventions.

**Wikidata** is a free, collaboratively edited knowledge graph run within the Wikimedia movement. Each item has a stable identifier beginning with Q, such as Q84 for London. Adding `wikidata: Q84` to your note on London says precisely which London you mean, and lets software match your note with other data about the same city.

## Key Takeaways

- A knowledge graph records entities, relationships and their meaning as data.
- A registry describes items; a repository holds them; a knowledge base is organized for asking questions.
- "PKG" means a structured resource about one person's world in research, and a linked-note vault in practice.
- Properties, metadata, identifiers and provenance are what keep a graph queryable and trustworthy.
- Untyped links claim only connection; typed links let you ask about the kind of connection.
- Vocabularies range from a short tag list to an ontology; use the lightest one that answers your questions.

!!! mascot-celebration "Both owls accounted for"
    ![Zettel celebrating with raised wings and sparkles](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now separate the two meanings of PKG, tell a registry from a repository and say exactly what a typed link buys you. Hoot-hoot, that's a keeper!

[See Annotated References](./references.md)
