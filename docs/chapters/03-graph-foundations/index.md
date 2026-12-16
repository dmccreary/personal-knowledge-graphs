---
title: "Graph Foundations for Linked Notes"
description: "Graphs, vertices, edges, paths and neighborhoods, the graph view of a vault, and the entity, relationship and attribute vocabulary"
generated_by: claude skill chapter-content-generator
date: "2026-12-15 16:52:23"
version: 1.11
---

# Graph Foundations for Linked Notes

## Summary

This chapter introduces the graph ideas needed to see a set of linked notes as a graph: vertices, edges, direction, labels, paths and subgraphs. It then adds the entity, relationship and attribute vocabulary used to describe what a graph stores. After it, students can read a graph view and identify hubs, orphans and connected components.

## Concepts Covered

This chapter covers the following 23 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Graph | 327 |
| Vertex | 52 |
| Edge | 185 |
| Directed Edge | 5 |
| Undirected Edge | 1 |
| Edge Label | 55 |
| Path | 26 |
| Neighbor | 25 |
| Degree | 4 |
| Subgraph | 2 |
| Connected Component | 1 |
| Directed Acyclic Graph | 1 |
| Hierarchy | 3 |
| Network | 3 |
| Graph View | 13 |
| Orphan Note | 2 |
| Hub Note | 1 |
| Entity | 353 |
| Relationship | 72 |
| Attribute | 73 |
| Entity Type | 65 |
| Instance | 1 |
| Class | 2 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Foundations of Personal Knowledge Management](../01-foundations-of-pkm/index.md)
- [Chapter 2: Note-Taking Methods and Linked Notes](../02-note-taking-methods/index.md)

---

!!! mascot-welcome "Everything is connected, some of it on purpose"
    ![Zettel waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Whooo's linked to whom? This chapter gives you the vocabulary to answer that precisely, which is handy, because "it's sort of connected to the other thing" does not run as a query. By the end you will read a graph view and name what is healthy and what is stranded in it.

Chapter 2 showed that links turn notes into a network. Mathematics has studied networks for a long time under the name of graph theory, and its vocabulary is small, exact and reusable. The same words describe road maps, family trees, course prerequisites and your notes. This chapter introduces them one at a time on a single running example, then adds the vocabulary for saying *what* the things in a graph are.

## Graphs, Vertices and Edges

A **graph** is a set of things together with a set of connections between pairs of those things. "Graph" here does not mean a chart with axes. It means dots and lines, where the positions of the dots carry no meaning on their own. Only *which dots are joined* matters.

A **vertex** (plural *vertices*, also called a *node*) is one of the things. In a personal knowledge graph a vertex is usually a note, standing for a person, a concept, a project or a source. An **edge** is one of the connections. It joins exactly two vertices and records that they are related. In a note tool, an edge usually comes from a link written in one note to another.

Our running example is five notes from a small design project:

```text
Vertices: Sam, Order API, Reporting job, Orders table, Read replica
Edges:    Sam        owns        Order API
          Order API  reads       Orders table
          Reporting job  reads   Orders table
          Read replica   copies  Orders table
```

Five vertices and four edges make up the whole graph. Notice that the list *is* the graph. A drawing is one way to look at it, and two drawings that place the dots differently show the same graph if they join the same pairs.

Why represent knowledge this way and not as a document? A document puts items in one order, so each item has one neighbor before and one after. A graph lets any item connect to any number of others, which matches how project facts behave. The orders table is relevant to the API, to the report and to the replica all at once.

## Direction

A **directed edge** points from one vertex to another, so it has a start and an end. "Sam owns Order API" is directed: reversing it would claim that the API owns Sam. A wiki link is directed too, because it is written in one note and points at another, although the tool's backlinks let you walk it in reverse.

An **undirected edge** has no start or end. It records a symmetric relationship, such as "Ana and Sam work together." The difference affects what a question means. "Which things does the reporting job read?" follows edges forward. "Which things read the orders table?" follows the same edges backward. If your graph loses direction, you can no longer tell those two questions apart.

## Edge Labels

An **edge label** is a name attached to an edge that says what kind of connection it is: `owns`, `reads`, `copies`. Without labels, the running example collapses into "these things are related," which is true and nearly useless.

Compare the answers available in each case. Suppose you must take the orders table offline and need to know what will be affected.

| Question | Unlabeled graph | Labeled graph |
|---|---|---|
| What touches the orders table? | Order API, Reporting job, Read replica | Order API, Reporting job, Read replica |
| What will fail if it goes offline? | Cannot tell | Order API and Reporting job, which *read* it |
| What could stand in for it? | Cannot tell | Read replica, which *copies* it |

The first row needs only connections. The other two need to know what the connections mean. This is the main argument of the whole book in small form, and [Chapter 4](../04-knowledge-graphs/index.md) returns to it as typed links.

Labels carry a cost. Each link now requires a choice of word, and inconsistent words (`reads`, `queries`, `uses`) split one relationship into three. A short agreed list of labels, written down where you can see it, avoids most of that.

!!! mascot-thinking "The line knows something too"
    ![Zettel pondering with one wing on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    It is tempting to think the knowledge lives in the notes and the lines are just wiring. Look at the table again: two of the three answers came entirely from the words on the edges.

## Paths, Neighbors and Degree

A **path** is a sequence of vertices in which each consecutive pair is joined by an edge. In the running example, `Sam → Order API → Orders table` is a path of length 2, where length counts edges. Paths are how a graph answers indirect questions. No edge says that Sam is concerned with the orders table, but the path shows that an API Sam owns depends on it.

A **neighbor** of a vertex is any vertex joined to it by a single edge. The neighbors of the orders table are the order API, the reporting job and the read replica. The set of neighbors is often called the *neighborhood*, and it is what a tool shows when you ask for a note's local graph. Vertices "two links away" are neighbors of neighbors: from Sam, the orders table is two links away.

The **degree** of a vertex is the number of edges that touch it. In the example the orders table has degree 3 and the read replica has degree 1. In a directed graph you can split this into *in-degree*, edges arriving, and *out-degree*, edges leaving. The orders table has in-degree 3 and out-degree 0: everything points to it and it points to nothing. High in-degree often marks a thing that many others depend on, which is a good reason to document it well.

## Subgraphs and Connected Components

A **subgraph** is a graph made of some of the vertices and edges of a larger one. "The notes tagged `#billing` and the links among them" is a subgraph. Sharing part of your notes with a team, a recurring theme later in the book, is a matter of choosing a subgraph and deciding what happens to edges that cross its boundary.

A **connected component** is a group of vertices in which every vertex can be reached from every other by some path, ignoring direction, and which is connected to nothing outside the group. A vault with one large component and fifty tiny ones has fifty islands of notes that no amount of link-following will reach from the main body.

## Hierarchies, Networks and Acyclic Graphs

A **hierarchy** is an arrangement in which each item except the top one sits under exactly one parent. A folder tree is a hierarchy, and so is an organization chart without dotted lines. In graph terms it is a restricted graph: follow the parent edges from anywhere and you reach the single root by exactly one path.

A **network** is the general case, where any vertex may connect to any other, with no root and no single parent. A person who reports to one manager but works with four teams lives in a hierarchy on paper and a network in practice. Linked notes form a network, which is why they can express things folders cannot.

Between the two sits the **directed acyclic graph** (DAG): a graph whose edges are directed and contain no *cycle*, meaning no path leads from a vertex back to itself. Course prerequisites form a DAG, since a course cannot require itself through a chain of others. So does a history of decisions in which each one builds on earlier ones. This book's own concept list is a DAG, which is why the chapters can be ordered so that nothing is used before it is introduced.

| Structure | Parents per vertex | Cycles allowed? | Example |
|---|---|---|---|
| Hierarchy | At most one | No | Folder tree |
| Directed acyclic graph | Any number | No | Prerequisites, decision dependencies |
| Network | Any number | Yes | Linked notes |

## The Graph View

A **graph view** is a picture that a note tool draws from your links, with notes as dots and links as lines. It is a helpful way to see shape: clusters, bridges and stragglers. It is a weak way to answer precise questions, because positions come from a layout algorithm and can change when you add a note. Two dots drawn close together are not necessarily related. Read the lines, not the distances.

Two patterns are worth recognizing at a glance. An **orphan note** is a note with degree 0, with no links in or out. It is reachable only by search or by browsing to its location. Orphans are not always mistakes, since a recipe may need no links, but a permanent note that is an orphan has probably been written and forgotten. A **hub note** is a note with unusually high degree. Hubs are often index notes, maps of content, central projects or key people. A hub is a good starting point for exploration, and an overloaded one, with hundreds of links of different kinds, is a sign that it should be split.

Use the explorer below to practice reading these features.

#### Diagram: Linked Notes Graph Explorer

<iframe src="../../sims/linked-notes-graph-explorer/main.html" width="100%" height="760px"></iframe>

[Run Linked Notes Graph Explorer Fullscreen](../../sims/linked-notes-graph-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Linked Notes Graph Explorer</summary>
Type: graph-model
**sim-id:** linked-notes-graph-explorer<br/>
**Library:** vis-network<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>
**Learning Objective:** The learner will examine a small vault graph and correctly identify its hub, its orphan, its number of connected components and the neighbors two links from a given note.

**Prerequisites:** vertex, edge, neighbor, degree, orphan note, hub note, connected component (sections above).

**Template:** https://github.com/dmccreary/learning-graphs/tree/main/docs/sims/orphan-disconnected-explorer

**Evidence of Mastery:** Four answers submitted by selecting notes or entering a number, checked against the table. Mastery is 4 of 4 within two attempts each.

**Misconceptions:** (1) Notes drawn near each other are related. (2) Direction of a link matters when counting connected components.

**Instructional Rationale:** Answering from the edges, on a layout where distance is deliberately misleading, makes the learner analyze structure and not appearance.

**Content:**

Vertices (12): Project Atlas, Sam, Ana, Order API, Orders table, Reporting job, Read replica, Vendor B, EU residency, Recipe: dal, Book list, Reading notes.

Directed edges (label in parentheses):
Sam to Order API (owns); Sam to Project Atlas (works on); Ana to Project Atlas (works on); Project Atlas to Order API (includes); Project Atlas to Reporting job (includes); Project Atlas to Read replica (includes); Project Atlas to Vendor B (rejected); Order API to Orders table (reads); Reporting job to Orders table (reads); Read replica to Orders table (copies); Vendor B to EU residency (fails); Book list to Reading notes (lists).

"Recipe: dal" has no edges.

| Question | Answer | Why (shown as feedback) |
|---|---|---|
| Which note is the hub? | Project Atlas | Degree 6, the highest |
| Which note is an orphan? | Recipe: dal | Degree 0 |
| How many connected components are there? | 3 | The project group, Book list with Reading notes, and the recipe |
| Which notes are exactly two links from Sam, ignoring direction? | Ana, Reporting job, Read replica, Vendor B, Orders table | Each is reached by two edges and not by one |

**Provenance:** Synthetic project vault; labeled "illustrative".

**Rules:** Degree counts edges in both directions. Components and "links from" ignore direction. A multi-note answer is correct only when the selected set matches exactly. The starting layout places Recipe: dal next to Project Atlas.

**Learner Activity:**

1. The learner reads each note's edges by selecting it.
2. The learner answers the four questions in order.
3. After the answers, the learner can remove Project Atlas and see how the number of components changes.

**Feedback:** Two attempts per question. A wrong answer to the two-links question names the notes that are only one link away if any were selected. After the second attempt the answer and reason are shown.

**Starting State:** The full graph with the question "Which note would you read first to understand this project?"

**Chapter Anchors:** An orphan has degree 0; a hub has unusually high degree; a component ignores direction.
</details>

## Entities and Relationships

So far a vertex has been "a thing." To describe what a graph *stores*, data modelers use a second vocabulary, developed largely for database design.

An **entity** is a distinct thing that you want to record information about, one that can be told apart from other things: a particular person, a particular server, a particular decision. The test is identity. "Ana Silva" is an entity; "politeness" usually is not, unless you write notes about it as a topic. In a linked-note vault, a good rule of thumb is one entity, one note.

Entities are not the same as words. The notes may mention "Ana," "A. Silva" and "our data lead," and all three refer to one entity. A graph that creates three vertices for them will give three partial answers to any question about her. Recognizing that different mentions refer to the same entity is a problem that returns when notes are imported and merged.

A **relationship** is a meaningful connection between entities, such as *Ana manages the data platform*. It is what an edge represents. A good relationship reads as a short sentence: subject, verb phrase, object. If you cannot say the sentence, you probably do not yet know why you made the link.

Worked example: turn a meeting sentence into entities and relationships.

> "Ana said the read replica will be owned by the platform team, and it copies the orders table nightly."

| Entities found | Relationships found |
|---|---|
| Ana Silva, Read replica, Platform team, Orders table | Platform team *owns* Read replica; Read replica *copies* Orders table |

Two things are left over. "Said" records who made the claim, and "nightly" describes how the copying happens. Neither is an entity. The first is about where the knowledge came from, and the second belongs to the next idea.

## Attributes

An **attribute** is a named value that describes an entity or a relationship. A person has a `name` and a `role`; a server has a `region`; the *copies* relationship has a `frequency` of nightly. An attribute differs from a relationship in that its value is just a value, not another thing you would want to open and explore.

The choice between the two is a real design decision. Should a person's city be an attribute, `city: London`, or a relationship to a London note? Make it a relationship if you will ask questions that start from the city, such as "whom do I know in London?", or if the city has facts of its own that you care about. Keep it an attribute if it is only something you read while looking at the person.

In Markdown-based tools, attributes are often written in a block at the top of the note:

```markdown
---
role: Data lead
started: 2024-02-01
city: London
---
# Ana Silva
```

## Entity Types, Instances and Classes

An **entity type** is the category that a set of entities shares: Person, System, Decision, Meeting. A type says what you expect to know about its members. Every System should have an owner; every Decision should have a date. That expectation is what makes it possible to ask questions across many notes at once, such as "which systems have no owner?" The question is meaningless until the tool knows which notes are systems.

An **instance** is a particular entity that belongs to a type. `Order API` is an instance of System; `Ana Silva` is an instance of Person. The type is the mould and the instances are what you actually have notes about.

A **class** is the term used in object-oriented programming and in ontology languages for the same idea as a type, often with the addition that classes can be arranged under one another. A *Service* class can be a subclass of *System*, so that every service is also a system. This book says *type* in most places and *class* when discussing formal vocabularies.

Here is the running example with types and attributes added, which is close to what a property graph stores:

| Instance | Entity type | Attributes | Relationships |
|---|---|---|---|
| Sam Rivera | Person | role: Solution architect | owns Order API |
| Order API | System | tier: 1 | reads Orders table |
| Reporting job | System | schedule: 02:00 | reads Orders table |
| Orders table | Data store | rows: about 4 million | none outgoing |
| Read replica | Data store | status: proposed | copies Orders table |

With types in place, you can now ask "which systems read a data store that has no copy?" and expect an answer from the structure alone, without reading any note bodies. The values in this table are illustrative.

!!! mascot-tip "Name the type before the second note"
    ![Zettel holding up a glowing lightbulb](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    When you create your second note of the same sort, such as a second person or system, stop and give both a `type` field. Doing it at two notes takes seconds; doing it at two hundred takes a weekend.

#### Diagram: Entity and Relationship Extractor

<iframe src="../../sims/entity-relationship-extractor/main.html" width="100%" height="646px"></iframe>

[Run Entity and Relationship Extractor Fullscreen](../../sims/entity-relationship-extractor/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Entity and Relationship Extractor</summary>
Type: microsim
**sim-id:** entity-relationship-extractor<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** use<br/>
**Learning Objective:** The learner will use the entity, attribute and relationship distinctions to label each highlighted phrase in two meeting sentences correctly.

**Prerequisites:** entity, relationship, attribute, entity type (sections above).

**Evidence of Mastery:** The learner labels eight phrases as Entity, Relationship or Attribute. A label is correct when it matches the table. Mastery is 7 of 8.

**Misconceptions:** (1) Every noun is an entity. (2) An attribute and a relationship are interchangeable.

**Instructional Rationale:** Labeling phrases in running text is the step a learner must perform when turning notes into a graph.

**Content:**

Sentence 1: "Ana Silva manages the platform team, which was formed in 2025."
Sentence 2: "The read replica copies the orders table nightly and runs in the Dublin region."

| # | Phrase | Label | Why (shown as feedback) |
|---|---|---|---|
| 1 | Ana Silva | Entity | A distinct person you would keep a note about |
| 2 | manages | Relationship | Connects two entities |
| 3 | platform team | Entity | A distinct group with facts of its own |
| 4 | formed in 2025 | Attribute | A value that describes the team |
| 5 | read replica | Entity | A distinct system |
| 6 | copies | Relationship | Connects the replica to the table |
| 7 | nightly | Attribute | Describes the copying relationship |
| 8 | Dublin region | Attribute | A value here; it would become an entity if you asked questions that start from regions |

**Provenance:** Illustrative sentences written for this chapter.

**Rules:** Phrases are offered in order. One attempt each. Item 8 also accepts Entity, with the same explanation.

**Learner Activity:**

1. The learner reads a sentence with one phrase highlighted and chooses a label.
2. The sim explains and adds the phrase to a small graph as a vertex, edge or property.
3. After eight phrases the learner sees the finished graph.

**Feedback:** Correct: "Yes: " plus the reason. Incorrect: the label and the reason. Final score "n of 8".

**Starting State:** Sentence 1 with "Ana Silva" highlighted and the question "Thing, link or detail?"

**Chapter Anchors:** An attribute's value is just a value; a relationship connects two entities.
</details>

## Worked Example: One Question, Start to Finish

The terms above are easiest to keep straight when you use all of them on one question. Sam asks: *"If I change the layout of the orders table, whom do I need to tell?"* We will answer it using only the graph, one step at a time.

### Step 1: Write the graph down

A graph can be written as an **edge list**, one edge per line, with the source, the label and the target. The edge list is how graphs are usually stored in files, and it is easy to check by eye. We add one more person and one more system so that the answer is not obvious.

```text
source          label     target
Sam             owns      Order API
Order API       reads     Orders table
Reporting job   reads     Orders table
Read replica    copies    Orders table
Ana             owns      Reporting job
Finance report  uses      Reporting job
```

The vertex set is every name that appears in the first or third column: Sam, Ana, Order API, Reporting job, Orders table, Read replica and Finance report. That is seven vertices and six edges.

### Step 2: Find the neighbors of the thing that changes

Scan the list for every edge that mentions the orders table. Three do, and all three *arrive* there. The orders table therefore has in-degree 3, out-degree 0 and three neighbors: Order API, Reporting job and Read replica. These are the things directly affected.

### Step 3: Use the labels to decide what each effect is

The three neighbors are not affected in the same way. Order API and Reporting job *read* the table, so a layout change can break them. Read replica *copies* it, so the copy process must be checked. A graph without labels would give the same three names and no guidance about what to do with them.

### Step 4: Follow paths to the people

The question was about people, and no person is a neighbor of the orders table. We need paths of length 2, walking the arrows backward:

| Path, written from the table outward | Length | Person to tell |
|---|---|---|
| Orders table ← reads ← Order API ← owns ← Sam | 2 | Sam |
| Orders table ← reads ← Reporting job ← owns ← Ana | 2 | Ana |
| Orders table ← copies ← Read replica | 1, then stops | Nobody is recorded |
| Orders table ← reads ← Reporting job ← uses ← Finance report | 2 | No person; a consumer to warn |

### Step 5: Read the gaps

The third row is as useful as the first two. The replica has no incoming `owns` edge, so the graph is telling us that nobody has been recorded as responsible for it. That is either a fact about the organization or a missing note, and both are worth knowing. A query for "systems with no owner" would have found it before anyone needed it.

The same five steps work on a graph of any size: list the edges, take the neighbors, read the labels, extend the paths and notice what is absent. Software does the walking for you, as [Chapter 5](../05-property-graphs-queries/index.md) shows, but it can only walk edges that someone recorded.

## Getting Vertices Right

Most problems in a personal graph are not about graph theory. They are about deciding what counts as one vertex. Three cases come up repeatedly.

**One thing, several names.** A vault contains links to `[[Ana]]`, `[[Ana Silva]]` and `[[Silva, Ana]]`. The graph now holds three vertices, and the degree of each understates how connected Ana is. A query for everything linked to `Ana Silva` misses the rest without any error message. The fix is to pick one title and record the other forms as alternative names.

**Several things, one name.** A note titled `[[Mercury]]` collects links about a project code name and about a metric for a chemistry hobby. The single vertex now creates paths between things that have nothing to do with each other. The fix is to split it into two notes with more specific titles.

**A thing hiding inside another note.** A meeting note mentions the finance report in passing, five times across five meetings. Because there is no vertex for the report, none of those mentions is connected to the others. The fix is to create the note and link to it.

The first two faults are opposites, and both come from treating a name as if it were the thing. Later chapters call the work of repairing them *entity resolution*.

## Choosing Relationships and Attributes

The next worked example records the same facts two ways. The difference shows up only when a question is asked.

```yaml
# Version 1: everything is an attribute
name: Order API
owner: Sam Rivera
reads: Orders table
tier: 1
```

```yaml
# Version 2: connections are links, plain values stay plain
name: Order API
owner: "[[Sam Rivera]]"
reads: "[[Orders table]]"
tier: 1
```

In version 1, `Sam Rivera` is only a string of characters. You can find the note by searching for that string, but opening Sam's note shows nothing about the API, and a spelling difference silently breaks the match. In version 2 the double brackets make `owner` and `reads` into labeled edges, so both targets are vertices with their own backlinks. `tier` stays an attribute, because you read it and filter by it but have no reason to visit a note called "1".

Relationships also differ in how many partners each side may have, which data modelers call **cardinality**. A system usually has one owner, while a person may own many systems (one-to-many). A meeting has many attendees and each person attends many meetings (many-to-many). Noticing cardinality tells you where to record the link. For a one-to-many relationship, record it once on the "many" side, as `owner` on each system, and let backlinks produce the list on Sam's note. Recording it in both places creates two copies that will eventually disagree.

## What a Type Promises

Suppose you decide that every note of type *System* carries the fields below. This small agreement is the whole of what a type needs in order to be useful.

| Field | Kind | Required? | Example value |
|---|---|---|---|
| type | Attribute | Yes | System |
| owner | Relationship to a Person | Yes | Sam Rivera |
| reads | Relationship to a Data store | No, may be many | Orders table |
| tier | Attribute, 1 to 3 | No | 1 |

Because `owner` is required, its absence is a defect that can be listed. Because `tier` is limited to 1, 2 or 3, a value of `high` can be flagged. A note with no type is not wrong, but no rule can be checked against it and no question about "all systems" will include it. Keep required fields few, and add one only when you have a question that needs it.

## Key Takeaways

- A graph is vertices plus edges; positions in a drawing carry no meaning.
- Direction and labels decide which questions a graph can answer.
- Paths answer indirect questions; degree shows what is central and what is isolated.
- A folder tree is a hierarchy, linked notes are a network, and a DAG has direction but no cycles.
- Orphans have no links and hubs have many; both are worth a look.
- Entities are things, relationships connect them, attributes describe them, and types say what to expect.

!!! mascot-celebration "You read graphs now"
    ![Zettel celebrating with raised wings and sparkles](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now spot hubs, orphans and separate components, and turn a sentence into entities, relationships and attributes. Those are the node of the matter for everything that follows.

[See Annotated References](./references.md)
